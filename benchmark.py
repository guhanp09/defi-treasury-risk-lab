"""Measure pure Decimal repricing on the checked-in synthetic book."""

import argparse
import json
from pathlib import Path
import platform
from statistics import median
from time import perf_counter

from treasury.risk import assess
from treasury.scenarios import position_book, standard_scenarios


def benchmark():
    portfolio = position_book()
    scenarios = standard_scenarios()
    seconds = []
    for _ in range(20):
        start = perf_counter()
        results = [assess(portfolio, scenario)[0] for scenario in scenarios]
        seconds.append(perf_counter() - start)
        assert results[1]["eligible_count"] == 85 and results[-1]["unpriced"] == 237
    ordered = sorted(seconds)
    return {
        "scope": "In-process Decimal valuation across six predefined scenarios per run",
        "runtime": f"Python {platform.python_version()} on {platform.machine()}",
        "portfolio_size": len(portfolio), "scenarios_per_run": len(scenarios), "runs": len(seconds),
        "evaluations": len(portfolio) * len(scenarios) * len(seconds),
        "six_scenario_ms_p50": round(1000 * median(seconds), 3),
        "six_scenario_ms_p95": round(1000 * ordered[int((len(ordered) - 1) * .95)], 3),
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--out", type=Path)
    args = parser.parse_args()
    result = json.dumps(benchmark(), indent=2) + "\n"
    if args.out:
        args.out.write_text(result)
    print(result, end="")
