# Liquidation execution under shared liquidity

## The decision

How much distressed principal can actually clear at a given mark? A health factor establishes eligibility. The size of a legal lot, the collateral fee, routing depth, costs and operator controls determine whether a sampled action clears. Loan marks and venue execution prices are separate inputs.

## Protocol sizing

The integer kernel follows the ordinary-reserve arithmetic in Aave V3.3.0 at commit `5431379f8beb4d7128c84a81ced3917d856efa84`. It starts from resolved collateral and variable-debt balances. It uses the reserve decimals, USD8 quote units, average liquidation threshold, WAD health factor and half-up percentage math.

| Protocol question | Implemented calculation |
| --- | --- |
| Does the account qualify? | Rebuild marked debt and the weighted threshold, then compare the exact WAD health factor with 1 |
| How much of the selected debt may close? | Full selected debt at health factor ≤ 0.95 or when a selected reserve is below $2,000. Otherwise cap the chosen debt using half of **whole-account** debt |
| Does the chosen collateral cover the lot? | Apply the configured bonus in exact units and recalculate debt repayment when collateral exhausts |
| Would the lot strand dust? | A partial close of both sides must preserve the $1,000 marked minimum on both sides |
| Who receives the collateral? | The protocol fee comes out of the bonus. The rest goes into the simulated exit route |
| How does a reserve deficit appear? | If all collateral is consumed in base-currency terms, allocate remaining debt to the relevant reserve, including raw collateral that marks to zero |

This kernel covers the documented subset. Borrow caps, price-oracle sentinel overrides, eMode, isolated collateral, GHO discounts, aToken receipt options and the live reserve state machine are beyond this model. [Aave V3.3.0 sizing source](https://github.com/aave-dao/aave-v3-origin/blob/5431379f8beb4d7128c84a81ced3917d856efa84/src/contracts/protocol/libraries/logic/LiquidationLogic.sol) · [Account mark source](https://github.com/aave-dao/aave-v3-origin/blob/5431379f8beb4d7128c84a81ced3917d856efa84/src/contracts/protocol/libraries/logic/GenericLogic.sol)

## Exit, queue and reserve accounting

1. Try a bounded grid of integer loan amounts up to the protocol- and collateral-sized cap, including the analytical debt and collateral dust edges. Compare synthetically available direct and two-hop routes. A no-fill result means no sampled lot met the conditions.
2. Apply a constant-product swap with the 30-basis-point Uniswap V2 fee, integer output flooring and updated reserves. Later positions face the same stressed venue after earlier sales. The two-hop route applies separate curvature and fees at each step.
3. Require proceeds to cover repayment, funding, gas and a required margin. Cost and margin are economically separate from the gross repayment-principal budget, which limits cumulative processing capacity within a wave. The simulation does not estimate reusable flash capital.
4. On a fill, change borrower balances and both venue legs together. Check the token-unit identities for initial versus remaining debt plus repayment and write-off, and initial versus remaining collateral plus sold amount and protocol fee. Under a sequencer outage or grace period the operator policy withholds execution while retaining marked eligibility for investigation.

[Uniswap V2 pricing](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing) · [Sequencer uptime and grace pattern](https://docs.chain.link/data-feeds/l2-sequencer-feeds)

## Experiments and interpretation

The seeded 240-account book begins the selloff with 85 eligible positions. Under the stated cost, mark and budget inputs, the deep-venue case repays **$362,108.68** across 17 positions. The thin-venue case repays **$20,024.43** across two. Changing only thin-venue queue order changes the repaid principal to **$19,502.19**. A separate collateral-cliff scenario writes off **$246,872.89** of marked debt after consuming the affected collateral. These are controlled model outputs.

The **15-cell depth and cost sensitivity** holds the book and oracle marks fixed. The **three-wave replay** also compares consuming the same venue reserves against resetting them between waves while carrying borrower balances forward. It makes the assumed return of external liquidity explicit. Further use would need competing routes, reserve and quote histories, interval calibration and execution monitoring. The scenario engine makes no forecasts and submits no transactions.

The public witness reads the WETH/USDC pair's reserves and confirms **12 exact-input quotes in both directions** against the Uniswap V2 router at Ethereum block **26,645,267**, pinned by block hash. That confirms the single-pair integer pricing kernel on one real reserve snapshot. The execution cases use declared synthetic venues and normalized risk assumptions. [Pinned quote vectors](evidence/uniswap-v2-quotes.json) · [Uniswap deployment addresses](https://developers.uniswap.org/docs/protocols/v2/deployments)

At the same block, read the three Aave V3 reserve configuration words, oracle marks and RAY indices. The observed-parameter case substitutes the decoded liquidation thresholds, bonuses and fees into the same synthetic selloff with deep venues. Eligible positions fall from **85 to 68** and fills from **17 to 13**. The model preserves the original marks, venue reserves and cost inputs for that comparison. The capture is a configuration witness. The simulation still applies the declared V3.3.0 subset. [Captured configuration words](evidence/aave-reserve-word.json) · [Aave V3 Ethereum address book](https://github.com/bgd-labs/aave-address-book/blob/main/src/AaveV3Ethereum.sol)

```sh
python3 execution_replay.py --out /tmp/execution-evidence
python3 -m unittest discover -s tests -p test_execution.py -v
python3 capture_amm.py --out /tmp/uniswap-v2-quotes.json
python3 capture_aave.py --out /tmp/aave-reserve-word.json
python3 inspect_execution.py --depth 280000 --gas 70 --order largest_first
```

[Compare thin and deep liquidity](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=thin) · [Inspect a reserve deficit](https://guhanp09.github.io/defi-treasury-risk-lab/?view=execution&case=deficit) · [Execution tests](tests/test_execution.py)
