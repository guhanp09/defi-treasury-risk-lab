"""Generate liquidation, shared-liquidity and operational-stress evidence."""

import argparse
import json
from pathlib import Path

from treasury.execution import ExecutionLimits, Pool, amount_out, clear_wave
from treasury.liquidation import RESERVES, USD, account_for, human_usd, token_units
from treasury.reserve_config import validated_reserves
from treasury.risk import D
from treasury.scenarios import from_factors, position_book, standard_scenarios


ROOT = Path(__file__).resolve().parent
LIQUIDATION_REFERENCE = "5431379f8beb4d7128c84a81ced3917d856efa84"


def sequencer_gate(*, status, since, now, grace):
    if any(type(value) is not int or value < 0 for value in (status, since, now, grace)) or since > now or not since:
        return "sequencer_evidence_invalid"
    if status != 0:
        return "sequencer_down"
    if now - since <= grace:
        return "sequencer_grace_period"
    return None


def price_vector(scenario):
    return {asset: int(quote.price * USD) for asset, quote in scenario.quotes.items() if quote.quality() == "Accepted"}


def hypothetical_venues(prices, stake_usd):
    return [Pool(asset, "USDC", token_units(stake_usd * USD, asset, prices),
                 token_units(stake_usd * USD, "USDC", prices))
            for asset in ("WETH", "WBTC")]


def check_witness(witness):
    if witness is None:
        return None
    reserve0, reserve1 = int(witness["reserve0_usdc_units"]), int(witness["reserve1_weth_units"])
    directions = {"USDC": (reserve0, reserve1), "WETH": (reserve1, reserve0)}
    expected_sizes = {"USDC": {n * 10**6 for n in (1, 10, 100, 1_000, 10_000, 100_000)},
                      "WETH": {n * 10**15 for n in (1, 10, 100, 1_000, 10_000, 100_000)}}
    for vector in witness["vectors"]:
        asset = vector["in_asset"]
        amount, r_in, r_out = [int(vector[key]) for key in ("in_units", "reserve_in", "reserve_out")]
        if (r_in, r_out) != directions[asset] or amount not in expected_sizes[asset]:
            raise ValueError("Router witness contains a duplicated size or inconsistent reserve orientation")
        expected_sizes[asset].remove(amount)
        actual = amount_out(*[int(vector[key]) for key in ("in_units", "reserve_in", "reserve_out")])
        if actual != int(vector["router_out_units"]):
            raise ValueError("Committed Uniswap quote evidence failed to reproduce")
    if any(expected_sizes.values()):
        raise ValueError("Router witness does not cover the complete size grid")
    return {key: witness[key] for key in ("height", "block_hash", "pair", "router", "source")} | {
        "verified_quotes": len(witness["vectors"]), "scope": witness["scope"],
    }


def book_accounts(book, scenario):
    return [account_for(pos, scenario) for pos in book]


def venue_from_record(records):
    return [Pool(row["base"], row["quote"], int(row["base_units"]), int(row["quote_units"])) for row in records]


def consecutive_waves(accounts, prices, start, limits, *, replenish):
    market, results = start, []
    for wave in range(1, 4):
        report, accounts = clear_wave(accounts, prices, market, limits)
        report["wave"] = wave
        results.append({key: report[key] for key in ("wave", "eligible", "closed_or_partially_filled", "repaid_usd",
                                                     "remaining_eligible_debt_usd", "deficit_usd")})
        market = start if replenish else venue_from_record(report["end_pools"])
    return results


def build(witness=None, reserve_witness=None):
    if witness and reserve_witness and witness["block_hash"] != reserve_witness["block_hash"]:
        raise ValueError("Separate Ethereum witnesses must be pinned to the same block")
    book = position_book()
    drawdown = next(scenario for scenario in standard_scenarios() if scenario.key == "drawdown")
    cliff = from_factors("cliff", "Price cliff", "Severe synthetic stress", {"WETH": D(".30"), "WBTC": D(".40")})
    prices = price_vector(drawdown)
    accounts = book_accounts(book, drawdown)
    limits = ExecutionLimits(70 * USD, 5, 3_000_000 * USD, 2 * USD)
    cases = [
        ("deep", "Deep liquidity", "The comparison starts with $7 million on each side of each synthetic venue.",
         drawdown, 7_000_000, "risk_first", None),
        ("thin", "Thin liquidity", "Same accounts, oracle marks, costs and budget. Starting venues have $280,000 per side.",
         drawdown, 280_000, "risk_first", None),
        ("largest", "Thin liquidity · largest first", "Only the queue order changes. Earlier sales consume the liquidity later accounts need.",
         drawdown, 280_000, "largest_first", None),
        ("grace", "Sequencer grace period", "A confirmed recovery is still within the operator's one-hour grace window.",
         drawdown, 7_000_000, "risk_first", sequencer_gate(status=0, since=1200, now=2100, grace=3600)),
        ("deficit", "Collateral exhaustion", "A deeper price cliff leaves some debt after the last collateral is consumed.",
         cliff, 7_000_000, "risk_first", None),
    ]
    results = []
    for key, title, description, scen, stake, order, gate in cases:
        marks = price_vector(scen)
        report, _ = clear_wave(book_accounts(book, scen), marks, hypothetical_venues(marks, stake),
                               limits, order=order, oracle_gate=gate)
        results.append({"id": key, "title": title, "description": description,
                        "venue_depth_per_side_usd": stake, "oracle_gate": gate, **report})
    if reserve_witness:
        rules = validated_reserves(reserve_witness)
        report, _ = clear_wave(accounts, prices, hypothetical_venues(prices, 7_000_000), limits, rules=rules)
        results.append({"id": "observed", "title": "Observed reserve settings",
                        "description": "Same synthetic book, selloff prices, deep pools and budget. Only the three reserve thresholds, bonuses and fees use the pinned Ethereum snapshot.",
                        "venue_depth_per_side_usd": 7_000_000, "oracle_gate": None, **report})
    grid = []
    for change in (25, 70, 180):
        for depth in (150_000, 280_000, 750_000, 2_500_000, 7_000_000):
            assumptions = ExecutionLimits(change * USD, limits.funding_bps, limits.wave_budget_usd8,
                                          limits.require_margin_usd8)
            report, _ = clear_wave(accounts, prices, hypothetical_venues(prices, depth), assumptions)
            grid.append({"gas_usd": change, "venue_depth_per_side_usd": depth,
                         "executed_positions": report["closed_or_partially_filled"], "repaid_usd": report["repaid_usd"],
                         "still_eligible_debt_usd": report["remaining_eligible_debt_usd"]})
    initial_venue = hypothetical_venues(prices, 280_000)
    return {"positions": len(book), "cases": results, "sensitivity": grid,
            "three_waves": {
                "carry": consecutive_waves(accounts, prices, initial_venue, limits, replenish=False),
                "reset": consecutive_waves(accounts, prices, initial_venue, limits, replenish=True),
            },
            "settings": {"funding_bps": limits.funding_bps, "cost_usd": human_usd(limits.gas_usd8),
                         "wave_principal_budget_usd": human_usd(limits.wave_budget_usd8), "min_margin_usd": human_usd(limits.require_margin_usd8),
                         "sizing_steps": limits.sizing_steps, "reserves": {
                             asset: {"decimals": reserve.decimals, "threshold_bps": reserve.threshold_bps,
                                     "bonus_bps": reserve.bonus_bps, "fee_bps": reserve.fee_bps}
                             for asset, reserve in RESERVES.items()}},
            "sources": {"aave_v3_3_commit": LIQUIDATION_REFERENCE, "aave_reserves": reserve_witness,
                        "uniswap": check_witness(witness)}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=ROOT / "docs")
    args = parser.parse_args()
    source = ROOT / "evidence" / "uniswap-v2-quotes.json"
    reserve_source = ROOT / "evidence" / "aave-reserve-word.json"
    summary = build(json.loads(source.read_text()), json.loads(reserve_source.read_text()))
    serial = json.dumps(summary, sort_keys=True, indent=2)
    args.out.mkdir(parents=True, exist_ok=True)
    (args.out / "execution-evidence.json").write_text(serial + "\n")
    (args.out / "execution-evidence.js").write_text(f"const EXECUTION_EVIDENCE = {serial};\n")
    for case in summary["cases"]:
        print(case["id"], case["eligible"], case["closed_or_partially_filled"], case["repaid_usd"], case["deficit_usd"])


if __name__ == "__main__":
    main()
