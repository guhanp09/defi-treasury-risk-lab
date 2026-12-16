# Treasury risk model and launch decisions

## Product problem

An aggregate debt figure can hide the concentration of vulnerable positions or missing quotes. A risk operator needs to compare a base and stressed book, see which market marks were used, and identify which cohorts contribute to the result. The workspace serves these decisions through the scenario board, historical replay, stress frontier and position inspector.

## Model

1. For each asset, multiply exact units by an accepted price. Weight collateral by its configured liquidation threshold. Calculate debt using the applicable debt quantity multiplier and price for each borrowed asset.
2. The health factor is weighted collateral divided by debt, following the form documented by Aave. A position with no debt has no health factor. Compare weighted collateral and debt directly when deciding if it has crossed the eligibility boundary. Display rounded values after the decision.
3. Reprice an asset on both sides. A lower stablecoin mark reduces the value of stablecoin collateral and can also reduce the value of stablecoin debt. Each direction is tested.
4. Mark a quote as stale above 900 seconds and divergent above a 100-basis-point reference spread. An unpriced asset keeps the affected position out of trusted ratios. Counts and the incomplete denominator stay visible.
5. Eligibility debt, collateral shortfall after a configured haircut and value beyond a hypothetical exit budget are different amounts. The latter two are illustrative scenario outputs and depend on the assumptions in that scenario.

```mermaid
flowchart LR
    P[Synthetic positions] --> V[Exact token and debt marks]
    Q[Scenario or observed relative price paths] --> G[Price quality gate]
    G --> V
    V --> H[Health factor and eligibility]
    H --> C[Cohort and price coverage]
    H --> F[Liquidity and shortfall]
    C --> D[Risk workspace]
    F --> D
```

[Aave health factor](https://aave.com/docs/aave-v3/markets/health-factor) · [Coinbase Exchange candle documentation](https://docs.cdp.coinbase.com/api-reference/exchange-api/rest-api/products/get-product-candles)

## Evidence design

The deterministic position book has four collateral cohorts and uses synthetic threshold and debt assumptions. A configured selloff and oracle outage, a stablecoin depeg, a liquidity contraction and debt growth each test a distinct failure mode. The scenario measures are conditional consequences, with no probabilistic calibration.

The historic input is the normalised daily close for ETH-USD and BTC-USD from two pinned Coinbase Exchange UTC windows. Capture validates all expected days and stores source URLs, selected-close hashes and ratios to each window's first close. The same static book is revalued on those observed price moves. USDC stays at its configured mark in the historic replay. The WETH and WBTC series use their corresponding underlying market proxies. The replay gives comparative exposure and no claimed historical account performance.

The reverse-stress grid increments WETH drawdown by two percentage points while setting WBTC drawdown to 65% of that path. It reports the first sampled point where the **exact** share of eligible priced debt meets the configured limit. This grid can have nonmonotonic outcomes when a token is held on both sides. It is neither a prediction nor a search for a transaction to execute.

## Decisions and trade-offs

- Use configured Aave-shaped thresholds rather than pretending to reproduce every live market, interest-rate configuration, isolation mode, bundled action or on-chain parameters.
- Maintain both an observation and reference quote in the scenario model. The outage fixture records the stale or divergent asset, and the analyst sees partial rather than impossible coverage.
- Start with reproducible shocks and observed price paths. The known policy gives the team evidence to discuss before statistical calibration. Production would need verified oracle sources, deployment-specific collateral parameters, liquidation constraints and approval.
- Keep historical source acquisition independent of simulation. A capture can fail to verify a day without interrupting local replay of the pinned evidence.

## Launch plan

1. Agree definitions with risk, data and product stakeholders. Establish data freshness, reference disagreement, and a precise denominator for debt coverage. Review the dashboard with both a risk analyst and an operations owner.
2. Run a read-only pilot against an approved portfolio source. Validate mark lineage, state change accuracy, unusual concentration and the operational impact of missing marks. Track alert acknowledgement and false-safe findings.
3. Add change-controlled policy configurations, protocol-specific coverage and retained run evidence. Review the path of an eligibility change, revisit the heuristic exit budget and calibrate scenario assumptions before using results for governed decisions.

Suggested evidence includes price coverage, stale or divergent mark counts, eligible debt by collateral cohort, comparison against verified scenario expectations and investigation time per exception. A real rollout must name accountable policy owners and review boundaries.
