"""Aave V3.3 liquidation arithmetic for ordinary variable-debt reserves.

Balances and quotes are already resolved at the observation block. This module
models the sizing kernel from v3.3.0, without pretending to emulate the Pool.
"""

from dataclasses import dataclass
from decimal import Decimal

from .risk import LIMITS, ONE


USD = 10**8
WAD = 10**18
BPS = 10_000
FULL_CLOSE_HF = 95 * WAD // 100
SMALL_RESERVE = 2_000 * USD
MIN_LEFTOVER = 1_000 * USD


@dataclass(frozen=True)
class Reserve:
    decimals: int
    threshold_bps: int
    bonus_bps: int
    fee_bps: int

    @property
    def unit(self):
        return 10**self.decimals


RESERVES = {
    "USDC": Reserve(6, int(LIMITS["USDC"] * BPS), 10_500, 1_000),
    "WETH": Reserve(18, int(LIMITS["WETH"] * BPS), 10_500, 1_000),
    "WBTC": Reserve(8, int(LIMITS["WBTC"] * BPS), 10_750, 1_000),
}


@dataclass(frozen=True)
class Account:
    key: str
    collateral: dict[str, int]
    debt: dict[str, int]

    def __post_init__(self):
        for balances in (self.collateral, self.debt):
            if any(asset not in RESERVES or type(amount) is not int or amount <= 0
                   for asset, amount in balances.items()):
                raise ValueError("Supply and borrow balances must be positive integer token units")


@dataclass(frozen=True)
class Mark:
    collateral: int
    debt: int
    threshold_bps: int
    health: int | None


@dataclass(frozen=True)
class Lot:
    collateral_asset: str
    debt_asset: str
    repaid: int
    seized: int
    protocol_fee: int
    close_ceiling: int
    close_rule: str

    @property
    def liquidator_collateral(self):
        return self.seized - self.protocol_fee


def half_up(numerator, denominator):
    return (numerator + denominator // 2) // denominator


def usd8(amount, asset, prices):
    return amount * prices[asset] // RESERVES[asset].unit


def token_units(value, asset, prices):
    return value * RESERVES[asset].unit // prices[asset]


def human_usd(value):
    return f"{Decimal(value) / USD:.2f}"


def account_for(position, scenario):
    return Account(position.key,
                   {line.asset: int(line.units * RESERVES[line.asset].unit) for line in position.collateral},
                   {line.asset: int(line.units * scenario.debt_multipliers.get(line.asset, ONE) * RESERVES[line.asset].unit)
                    for line in position.debt})


def mark(account, prices, *, rules=RESERVES):
    collateral = {asset: usd8(amount, asset, prices) for asset, amount in account.collateral.items()}
    total_collateral = sum(collateral.values())
    debt = sum(usd8(amount, asset, prices) for asset, amount in account.debt.items())
    threshold = (sum(value * rules[asset].threshold_bps for asset, value in collateral.items())
                 // total_collateral if total_collateral else 0)
    weighted = half_up(total_collateral * threshold, BPS)
    return Mark(total_collateral, debt, threshold, half_up(weighted * WAD, debt) if debt else None)


def close_ceiling(debt, collateral, health, total_debt, debt_asset, prices):
    if health <= FULL_CLOSE_HF:
        return debt, "health_factor_at_or_below_0.95"
    selected_debt = usd8(debt, debt_asset, prices)
    if min(collateral, selected_debt) < SMALL_RESERVE:
        return debt, "small_selected_reserve"
    portfolio_cap = half_up(total_debt * 5_000, BPS)
    if selected_debt <= portfolio_cap:
        return debt, "selected_debt_fits_portfolio_half"
    return token_units(portfolio_cap, debt_asset, prices), "half_of_whole_account_debt"


def size_lot(account, prices, collateral_asset, debt_asset, requested, *, marked=None, enforce_dust=True, rules=RESERVES):
    if type(requested) is not int or requested <= 0:
        raise ValueError("A liquidation request must specify positive integer debt units")
    mark_at_round = marked if marked is not None else mark(account, prices, rules=rules)
    if mark_at_round.health is None or mark_at_round.health >= WAD:
        return None, "healthy_or_no_debt"
    collateral = account.collateral.get(collateral_asset, 0)
    debt = account.debt.get(debt_asset, 0)
    if not collateral or not debt:
        return None, "reserve_not_held"
    ceiling, rule = close_ceiling(debt, usd8(collateral, collateral_asset, prices),
                                  mark_at_round.health, mark_at_round.debt, debt_asset, prices)
    repay = min(requested, ceiling)
    col, loan = rules[collateral_asset], rules[debt_asset]
    c_price, d_price = prices[collateral_asset], prices[debt_asset]
    par = d_price * repay * col.unit // (c_price * loan.unit)
    seized = half_up(par * col.bonus_bps, BPS)
    if seized > collateral:
        seized = collateral
        debt_out = c_price * seized * loan.unit // (d_price * col.unit)
        repay = half_up(debt_out * BPS, col.bonus_bps)
    if not repay or not seized:
        return None, "below_token_precision"
    left_debt, left_collateral = debt - repay, collateral - seized
    if enforce_dust and left_debt > 0 and left_collateral > 0 and min(
            usd8(left_debt, debt_asset, prices), usd8(left_collateral, collateral_asset, prices)) < MIN_LEFTOVER:
        return None, "must_not_leave_dust"
    bonus = seized - half_up(seized * BPS, col.bonus_bps)
    fee = half_up(bonus * col.fee_bps, BPS)
    return Lot(collateral_asset, debt_asset, repay, seized, fee, ceiling, rule), None


def settle_lot(account, lot, prices):
    supply, remaining_debt = dict(account.collateral), dict(account.debt)
    supply[lot.collateral_asset] -= lot.seized
    remaining_debt[lot.debt_asset] -= lot.repaid
    supply = {asset: balance for asset, balance in supply.items() if balance}
    remaining_debt = {asset: balance for asset, balance in remaining_debt.items() if balance}
    # The pinned implementation compares collateral in base-currency atoms.
    # A positive raw balance can mark to zero when the last unit is too small.
    total_before = sum(usd8(quantity, asset, prices) for asset, quantity in account.collateral.items())
    depleted = total_before == usd8(lot.seized, lot.collateral_asset, prices)
    deficit = remaining_debt if depleted else {}
    return Account(account.key, supply, {} if depleted else remaining_debt), deficit
