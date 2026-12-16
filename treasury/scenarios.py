"""Seeded portfolio and measured scenario assumptions."""

from random import Random

from treasury.risk import D, ONE, Line, Position, Quote, Scenario


BASE = {"WETH": D("3000"), "WBTC": D("60000"), "USDC": ONE}
TARGET_EXPOSED_DEBT_PCT = D("15")


def position_book(seed=419):
    random = Random(seed)
    groups = (
        ("ETH collateral", 75),
        ("BTC collateral", 65),
        ("Mixed collateral", 65),
        ("Stablecoin collateral", 35),
    )
    positions = []
    for group, count in groups:
        for _ in range(count):
            if group == "ETH collateral":
                collateral = (Line("WETH", D(random.randint(15, 280)) / 10),)
                borrowed = "USDC"
            elif group == "BTC collateral":
                collateral = (Line("WBTC", D(random.randint(10, 125)) / 100),)
                borrowed = "USDC"
            elif group == "Mixed collateral":
                collateral = (Line("WETH", D(random.randint(18, 210)) / 10),
                              Line("WBTC", D(random.randint(5, 60)) / 100))
                borrowed = ("USDC", "WETH")[random.randrange(2)]
            else:
                collateral = (Line("USDC", D(random.randrange(7500, 65000, 250))),)
                borrowed = ("WETH", "WBTC")[random.randrange(2)]
            initial_value = sum(line.units * BASE[line.asset] for line in collateral)
            borrowed_units = initial_value * D(random.randint(410, 735)) / 1000 / BASE[borrowed]
            debt = () if len(positions) % 29 == 0 else (Line(borrowed, borrowed_units),)
            positions.append(Position(f"P-{len(positions) + 1:03}", group, collateral, debt))
    return positions


def from_factors(key, title, rationale, factors, *, capacity=D("4000000"), haircut=D(".08"),
                 debt_multipliers=None):
    marks = {asset: price * factors.get(asset, ONE) for asset, price in BASE.items()}
    return Scenario(key, title, rationale, {asset: Quote(price, price, 60) for asset, price in marks.items()},
                    debt_multipliers or {}, capacity, haircut)


def standard_scenarios():
    oracle = Scenario("oracle", "Oracle quality incident",
                      "USDC is stale and WBTC differs from its reference by 250 basis points.",
                      {"WETH": Quote(D("3000"), D("3000"), 45),
                       "WBTC": Quote(D("58500"), D("60000"), 60),
                       "USDC": Quote(ONE, ONE, 1440)}, {}, D("4000000"), D(".08"))
    return [
        from_factors("base", "Base marks", "Configured marks and illustrative collateral thresholds.", {}),
        from_factors("drawdown", "Correlated selloff", "WETH −35%, WBTC −22%, USDC −1%.",
                     {"WETH": D(".65"), "WBTC": D(".78"), "USDC": D(".99")}),
        from_factors("depeg", "Stablecoin depeg", "USDC −15%; each asset is repriced on both sides of the book.",
                     {"USDC": D(".85"), "WETH": D(".95")}),
        from_factors("liquidity", "Reduced liquidation capacity",
                     "WETH −25%, WBTC −15%, with $400k modelled close capacity and 14% exit haircut.",
                     {"WETH": D(".75"), "WBTC": D(".85")}, capacity=D("400000"), haircut=D(".14")),
        from_factors("debt", "Debt growth stress", "USDC debt units +15%, WETH debt units +8%, marks unchanged.",
                     {}, debt_multipliers={"USDC": D("1.15"), "WETH": D("1.08")}),
        oracle,
    ]
