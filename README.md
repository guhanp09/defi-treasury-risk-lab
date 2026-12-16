# DeFi Treasury Risk Lab

**85 positions are eligible. How many can actually clear?** Follow integer Aave V3.3 lot sizing through collateral bonuses, protocol fees, shared AMM liquidity and explicit reserve deficits.

[Compare execution cases](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=thin) · [Sizing and execution model](EXECUTION.md) · [Verification runs](https://github.com/guhanp09/defi-treasury-risk-lab/actions/workflows/verify.yml)

| Investigation | Evidence to inspect |
|---|---|
| [Thin vs deep liquidity](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=thin) | Same synthetic book, marks, costs and principal budget. Modeled repayment moves from **$362,108.68 across 17 positions** in deep venues to **$20,024.43 across two** in thin venues. Inspect individual lots and the 15-cell sensitivity grid. |
| [Collateral exhaustion](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=deficit) | Follow seized collateral, the fee on the liquidation bonus, debt repayment and a separately recorded reserve deficit. |
| [Public Ethereum witnesses](EXECUTION.md#experiments-and-interpretation) | Reproduce **12** pinned Uniswap V2 contract quote comparisons. Inspect the captured Aave reserve parameters and rerun the same synthetic book with the observed configuration. |

[![Execution lab comparing eligible debt with actual simulated repayment and showing the evidence for one lot](docs/execution-preview.png)](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=thin)

## Marking and historical replay

[Open the scenario workspace](https://guhanp09.github.io/defi-treasury-risk-lab/) · [Model and assumptions](DESIGN.md) · [Source and tests](#technical-evidence)

| Start here | What to inspect |
|---|---|
| [Correlated selloff](https://guhanp09.github.io/defi-treasury-risk-lab/?scenario=drawdown) | Of **240 synthetic positions**, **85** cross the health-factor threshold. They carry **46.29% of priced debt** in that scenario. Select a position to see the weighted collateral and debt. |
| [Oracle quality incident](https://guhanp09.github.io/defi-treasury-risk-lab/?scenario=oracle) | An expired USDC mark and divergent WBTC reference leave **237 positions unpriced**. The interface flags incomplete coverage. |
| [Market replay](https://guhanp09.github.io/defi-treasury-risk-lab/?view=history) | **56 observed daily closes** from two public Coinbase Exchange windows yield **28 day-by-day repricings** of the same fixed book. Inspect the [pinned inputs](evidence/market-multipliers.json) or try the [31-step synthetic stress frontier](https://guhanp09.github.io/defi-treasury-risk-lab/?view=frontier). |

## Technical evidence

- **Collateral and liabilities.** A Decimal engine calculates the weighted collateral numerator and reprices each debt asset independently. The eligibility boundary compares weighted collateral and debt before display rounding. [Risk engine](treasury/risk.py)
- **Quote quality.** Freshness and reference divergence are evaluated before valuing a position. Partial coverage remains explicit in scenario results and ratio denominators. [27 unit tests](tests/test_risk.py)
- **Conditional stress.** Compare price selloff, stablecoin depeg, liquidity contraction, debt growth and oracle interruption with baseline. An illustrative exit-capacity budget and collateral haircut are separately reported. [Scenario inputs](treasury/scenarios.py)
- **Historical and synthetic paths.** The replay uses pinned, aligned UTC windows and normalised ETH and BTC closes. A 31-step synthetic frontier compares priced eligible debt with a configured 15% limit using full-precision totals. [Capture script](market_capture.py) · [Replayer](run.py)
- **Local evaluation benchmark.** The measured run reprices 240 positions in six scenarios, twenty times, for **28,800 evaluations**. [Benchmark evidence](evidence/benchmark.json) · [Browser acceptance](tests/dashboard.cjs)
- **Protocol and execution.** Health-factor and close-factor boundaries, integer dust checks, bonus-only fees, loss allocation and token-unit conservation. Account balances carry across liquidation waves. [Sizing kernel](treasury/liquidation.py) · [Execution engine](treasury/execution.py) · [Execution checks](tests/test_execution.py)

## Run it

The model and its tests use Python 3.10 or later and the standard library. The committed market fixture lets you run the lab offline.

```sh
python3 -m unittest discover -s tests -v
python3 run.py
python3 execution_replay.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open `http://127.0.0.1:8000`. Other entry points let you examine reproducibility and try a custom, fictional scenario:

```sh
python3 inspect_scenario.py evidence/user-scenario.json
python3 market_capture.py --out /tmp/market-multipliers.json
python3 benchmark.py
```

For the browser acceptance suite, run `npm ci`, `npx playwright install chromium` and `npm run test:browser`.

## Scope

Book balances, thresholds, quote freshness policies, liquidity budgets and scenario shocks are model inputs. Historical prices repriced a static simulated book. The reported eligibility, shortfall and capacity gaps are separate modelling outputs. [Design and rollout](DESIGN.md) explains oracle and protocol limitations. This is an AI-assisted portfolio project. MIT licensed.
