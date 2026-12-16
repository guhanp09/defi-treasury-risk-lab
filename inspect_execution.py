"""Run a parameterized next-wave analysis on the seeded synthetic book."""

import argparse
import json

from execution_replay import ROOT, book_accounts, hypothetical_venues, price_vector
from treasury.execution import ExecutionLimits, clear_wave
from treasury.liquidation import RESERVES, USD
from treasury.reserve_config import validated_reserves
from treasury.scenarios import position_book, standard_scenarios


def main():
    scenarios = {scenario.key: scenario for scenario in standard_scenarios()}
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scenario", choices=scenarios, default="drawdown")
    parser.add_argument("--depth", type=int, default=280_000, help="Opening synthetic US dollars per pool side")
    parser.add_argument("--gas", type=int, default=70, help="Per-lot synthetic gas cost in US dollars")
    parser.add_argument("--budget", type=int, default=3_000_000, help="Gross repayment-principal budget per wave")
    parser.add_argument("--order", default="risk_first", choices=("risk_first", "largest_first"))
    parser.add_argument("--observed-parameters", action="store_true", help="Use the pinned Aave reserve settings")
    args = parser.parse_args()
    if args.depth <= 0 or min(args.gas, args.budget) < 0:
        parser.error("Depth must be positive. Gas and principal budget must be nonnegative.")
    model = scenarios[args.scenario]
    prices = price_vector(model)
    pools = hypothetical_venues(prices, args.depth) if prices.keys() == RESERVES.keys() else []
    accounts = book_accounts(position_book(), model)
    rules = validated_reserves(json.loads((ROOT / "evidence/aave-reserve-word.json").read_text())) if args.observed_parameters else RESERVES
    configuration = ExecutionLimits(args.gas * USD, 5, args.budget * USD, 2 * USD)
    result, _ = clear_wave(accounts, prices, pools, configuration, order=args.order, rules=rules)
    result["input"] = vars(args)
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
