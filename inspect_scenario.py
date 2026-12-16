"""Apply custom, fictional mark shocks to the shipped portfolio."""

import argparse
import json
from pathlib import Path

from treasury.risk import D, LIMITS, assess
from treasury.scenarios import from_factors, position_book


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("configuration", type=Path)
    args = parser.parse_args()
    config = json.loads(args.configuration.read_text(), parse_float=D)
    allowed = {"name", "change_pct", "capacity_usd", "liquidation_haircut_pct"}
    if set(config) != allowed or set(config["change_pct"]) - LIMITS.keys():
        raise ValueError("Configuration needs an explicit name, known asset shocks, capacity and haircut")
    factors = {asset: 1 + D(str(pct)) / 100 for asset, pct in config["change_pct"].items()}
    if any(not factor.is_finite() or not D("0") < factor <= D("10") for factor in factors.values()):
        raise ValueError("Price factors must be positive and at most 10×")
    scenario = from_factors("custom", config["name"], "User-defined fictional price changes", factors,
                            capacity=D(str(config["capacity_usd"])),
                            haircut=D(str(config["liquidation_haircut_pct"])) / 100)
    report, positions = assess(position_book(), scenario)
    severe = [item.display() for item in positions if item.state == "Liquidation eligible"]
    print(json.dumps(report | {"eligible_positions": severe}, indent=2))


if __name__ == "__main__":
    main()
