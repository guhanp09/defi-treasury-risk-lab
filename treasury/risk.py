"""Exact marking, health factors, scenario limits and price-quality gates."""

from dataclasses import dataclass
from decimal import Decimal, ROUND_HALF_UP


D = Decimal
ZERO = D("0")
ONE = D("1")
BPS = D("10000")
LIMITS = {"WETH": D(".825"), "WBTC": D(".78"), "USDC": D(".80")}
MAX_PRICE_AGE_SECONDS = 900
MAX_SPREAD_BPS = D("100")
DOLLAR = D(".01")
HEALTH_DISPLAY = D(".00001")
BANDS = ("Liquidation eligible", "Watch", "Healthy", "Unlevered", "Unpriced")


def decimal(value):
    if isinstance(value, (float, bool)):
        raise ValueError("Use explicit decimal values")
    result = D(value)
    if not result.is_finite():
        raise ValueError("A non-finite input cannot be priced")
    return result


def positive(value):
    result = decimal(value)
    if result <= 0:
        raise ValueError("Only positive quantities are supported")
    return result


def money(value):
    return str(value.quantize(DOLLAR, rounding=ROUND_HALF_UP))


@dataclass(frozen=True)
class Line:
    asset: str
    units: Decimal

    def __post_init__(self):
        if self.asset not in LIMITS:
            raise ValueError("Unknown asset")
        positive(self.units)


@dataclass(frozen=True)
class Position:
    key: str
    cohort: str
    collateral: tuple[Line, ...]
    debt: tuple[Line, ...]

    def __post_init__(self):
        if not self.key or not self.cohort or not self.collateral:
            raise ValueError("Position key, cohort, and collateral are required")
        for side in (self.collateral, self.debt):
            if len({line.asset for line in side}) != len(side):
                raise ValueError("Repeated assets must be consolidated by side")


@dataclass(frozen=True)
class Quote:
    price: Decimal
    reference: Decimal
    age_seconds: int

    def quality(self):
        if not self.price.is_finite() or not self.reference.is_finite() or self.price <= 0 or self.reference <= 0:
            return "Invalid mark"
        if type(self.age_seconds) is not int or not 0 <= self.age_seconds <= MAX_PRICE_AGE_SECONDS:
            return "Stale mark"
        if abs(self.price - self.reference) * BPS / self.reference > MAX_SPREAD_BPS:
            return "Divergent mark"
        return "Accepted"


@dataclass(frozen=True)
class Scenario:
    key: str
    name: str
    rationale: str
    quotes: dict[str, Quote]
    debt_multipliers: dict[str, Decimal]
    capacity: Decimal
    collateral_haircut: Decimal

    def __post_init__(self):
        if decimal(self.capacity) < 0 or not ZERO <= decimal(self.collateral_haircut) < ONE:
            raise ValueError("Invalid liquidity capacity or liquidation-cost assumption")
        if set(self.quotes) - LIMITS.keys() or set(self.debt_multipliers) - LIMITS.keys():
            raise ValueError("Scenario references an unknown asset")
        for value in self.debt_multipliers.values():
            positive(value)


@dataclass(frozen=True)
class Risk:
    key: str
    cohort: str
    state: str
    collateral: Decimal | None
    weighted: Decimal | None
    debt: Decimal | None
    health: Decimal | None
    uncovered: Decimal
    reasons: tuple[str, ...]

    def display(self):
        return {
            "position": self.key, "cohort": self.cohort, "state": self.state,
            "collateral_usd": money(self.collateral) if self.collateral is not None else None,
            "weighted_usd": money(self.weighted) if self.weighted is not None else None,
            "debt_usd": money(self.debt) if self.debt is not None else None,
            "health": str(self.health.quantize(HEALTH_DISPLAY)) if self.health is not None else None,
            "uncovered_usd": money(self.uncovered), "price_warnings": self.reasons,
        }


def health_state(health):
    if health < ONE:
        return "Liquidation eligible"
    if health < D("1.15"):
        return "Watch"
    return "Healthy"


def mark(position, scenario, quality):
    required = {line.asset for line in position.collateral + position.debt}
    warnings = tuple(
        f'{asset}: {quality.get(asset, "Missing mark")}'
        for asset in sorted(required)
        if quality.get(asset) != "Accepted"
    )
    if warnings:
        return Risk(position.key, position.cohort, "Unpriced", None, None, None, None, ZERO, warnings)

    collateral_marks = [(line.asset, line.units * scenario.quotes[line.asset].price)
                        for line in position.collateral]
    collateral = sum((mark for _, mark in collateral_marks), ZERO)
    weighted = sum((value * LIMITS[asset] for asset, value in collateral_marks), ZERO)
    debt = sum((line.units * scenario.quotes[line.asset].price * scenario.debt_multipliers.get(line.asset, ONE)
                for line in position.debt), ZERO)
    health = weighted / debt if debt else None
    # Cross-multiply for the eligibility decision to avoid a rounded division at the threshold.
    if debt:
        risk_state = "Liquidation eligible" if weighted < debt else health_state(max(health, ONE))
    else:
        risk_state = "Unlevered"
    uncovered = max(ZERO, debt - collateral * (ONE - scenario.collateral_haircut))
    return Risk(position.key, position.cohort, risk_state, collateral, weighted, debt, health, uncovered, ())


def assess(portfolio, scenario):
    quality = {asset: quote.quality() for asset, quote in scenario.quotes.items()}
    results = [mark(position, scenario, quality) for position in portfolio]
    if len({item.key for item in results}) != len(results):
        raise ValueError("Keys must uniquely identify portfolio positions")
    known = [item for item in results if item.debt is not None]
    eligible = [item for item in known if item.state == "Liquidation eligible"]
    total_debt = sum((item.debt for item in known), ZERO)
    exposed = sum((item.debt for item in eligible), ZERO)
    debt_share = exposed / total_debt * 100 if total_debt else ZERO
    eligible_count = len(eligible)
    valuation_complete = len(known) == len(results)
    report = {
        "id": scenario.key, "name": scenario.name, "rationale": scenario.rationale,
        "status": "Complete pricing" if valuation_complete else "Partial pricing",
        "positions": len(results), "valued_positions": len(known), "unpriced": len(results) - len(known),
        "eligible_count": eligible_count,
        "known_debt_usd": money(total_debt), "eligible_debt_usd": money(exposed),
        "eligible_debt_pct": str(debt_share.quantize(D(".01"))),
        "hypothetical_capacity_usd": money(scenario.capacity),
        "beyond_capacity_usd": money(max(ZERO, exposed - scenario.capacity)),
        "shortfall_usd": money(sum((item.uncovered for item in eligible), ZERO)),
        "bands": {band: sum(item.state == band for item in results) for band in BANDS},
        "cohorts": cohort_totals(results),
        "quotes": [
            {"asset": asset, "status": quality.get(asset, "Missing mark"),
             "mark_usd": money(scenario.quotes[asset].price) if asset in scenario.quotes
                         and scenario.quotes[asset].price.is_finite() else None}
            for asset in LIMITS
        ],
    }
    return report, results


def cohort_totals(results):
    buckets = {}
    for result in results:
        bucket = buckets.setdefault(result.cohort, {"positions": 0, "eligible": 0, "unpriced": 0, "debt": ZERO})
        bucket["positions"] += 1
        bucket["eligible"] += result.state == "Liquidation eligible"
        bucket["unpriced"] += result.state == "Unpriced"
        bucket["debt"] += result.debt if result.debt is not None else ZERO
    return [{"cohort": name, "positions": values["positions"], "eligible": values["eligible"],
             "unpriced": values["unpriced"], "known_debt_usd": money(values["debt"])}
            for name, values in buckets.items()]
