"""Render the reproducible scenario and historical-replay data pack."""

import argparse
import json
from pathlib import Path

from treasury.risk import D, ONE, assess
from treasury.scenarios import TARGET_EXPOSED_DEBT_PCT, from_factors, position_book, standard_scenarios


ROOT = Path(__file__).resolve().parent


def historical(book, evidence):
    windows = []
    for window in evidence["windows"]:
        pairs = {asset: {row["date"]: D(row["multiplier"]) for row in market["normalised_closes"]}
                 for asset, market in window["markets"].items()}
        dates = sorted(pairs["WETH"])
        if not dates or set(dates) != set(pairs["WBTC"]):
            raise ValueError("Daily market indices do not align")
        points = []
        for date in dates:
            factors = {asset: prices[date] for asset, prices in pairs.items()}
            scenario = from_factors("historical", date, "Observed relative daily price moves", factors)
            report, _ = assess(book, scenario)
            points.append({
                "date": date, "weth_factor": str(factors["WETH"]), "wbtc_factor": str(factors["WBTC"]),
                "eligible_count": report["eligible_count"], "eligible_debt_usd": report["eligible_debt_usd"],
                "eligible_debt_pct": report["eligible_debt_pct"],
            })
        windows.append({"name": window["name"], "points": points,
                        "peak": max(points, key=lambda point: D(point["eligible_debt_usd"]))})
    return windows


def frontier(book):
    curve = []
    for shock_pct in range(0, 61, 2):
        shock = D(shock_pct) / 100
        scenario = from_factors(
            "frontier", str(shock_pct), "Configured collateral shock path",
            {"WETH": ONE - shock, "WBTC": ONE - D(".65") * shock},
        )
        report, risks = assess(book, scenario)
        debt = sum((result.debt for result in risks if result.debt is not None), D("0"))
        exposed = sum((result.debt for result in risks if result.state == "Liquidation eligible"), D("0"))
        breached = bool(debt and exposed * 100 >= debt * TARGET_EXPOSED_DEBT_PCT)
        curve.append({"weth_drawdown_pct": shock_pct, "eligible_count": report["eligible_count"],
                      "eligible_debt_pct": report["eligible_debt_pct"], "limit_breached": breached})
    first = next((point for point in curve if point["limit_breached"]), None)
    return {"watch_limit_pct": str(TARGET_EXPOSED_DEBT_PCT), "first_grid_breach": first, "points": curve}


def build(evidence):
    book = position_book()
    scenarios = []
    for scenario in standard_scenarios():
        report, results = assess(book, scenario)
        scenarios.append(report | {"position_details": [item.display() for item in results]})
    return {
        "portfolio_size": len(book), "scenarios": scenarios,
        "history": historical(book, evidence), "frontier": frontier(book),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=ROOT / "docs")
    args = parser.parse_args()
    evidence = json.loads((ROOT / "evidence/market-multipliers.json").read_text())
    data = build(evidence)
    args.out.mkdir(parents=True, exist_ok=True)
    serial = json.dumps(data, indent=2)
    (args.out / "snapshot.json").write_text(serial + "\n")
    (args.out / "snapshot.js").write_text(f"const RISK_SNAPSHOT = {serial};\n")
    summary = {
        "synthetic_positions": data["portfolio_size"],
        "price_scenarios": len(data["scenarios"]),
        "daily_replays": sum(len(window["points"]) for window in data["history"]),
        "frontier_steps": len(data["frontier"]["points"]),
        "first_grid_breach": data["frontier"]["first_grid_breach"],
        "scenarios": [
            {key: case[key] for key in ("id", "unpriced", "eligible_count", "eligible_debt_usd", "eligible_debt_pct")}
            for case in data["scenarios"]
        ],
    }
    print(json.dumps(summary, indent=2))


if __name__ == "__main__":
    main()
