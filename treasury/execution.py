"""Conditional liquidation clearing against a shared constant-product venue."""

from collections import Counter
from dataclasses import dataclass, replace

from .liquidation import (
    BPS, MIN_LEFTOVER, RESERVES, WAD, Lot, human_usd, mark, settle_lot, size_lot, token_units, usd8,
)


def ceildiv(value, divisor):
    return (value + divisor - 1) // divisor


def amount_out(quantity, reserve_in, reserve_out, fee_bps=30):
    if (any(type(value) is not int or value <= 0 for value in (quantity, reserve_in, reserve_out))
            or type(fee_bps) is not int or not 0 <= fee_bps < BPS):
        raise ValueError("Invalid constant-product inputs")
    reduced = quantity * (BPS - fee_bps)
    return reduced * reserve_out // (reserve_in * BPS + reduced)


@dataclass(frozen=True)
class Pool:
    base: str
    quote: str
    base_units: int
    quote_units: int
    fee_bps: int = 30

    def __post_init__(self):
        if self.base not in RESERVES or self.quote not in RESERVES or self.base == self.quote:
            raise ValueError("Pair must contain two distinct known assets")
        if self.base_units <= 0 or self.quote_units <= 0:
            raise ValueError("A venue cannot have an empty reserve")

    def swap(self, asset, quantity):
        if asset == self.base:
            output = amount_out(quantity, self.base_units, self.quote_units, self.fee_bps)
            updated = replace(self, base_units=self.base_units + quantity, quote_units=self.quote_units - output)
        elif asset == self.quote:
            output = amount_out(quantity, self.quote_units, self.base_units, self.fee_bps)
            updated = replace(self, base_units=self.base_units - output, quote_units=self.quote_units + quantity)
        else:
            raise ValueError("Asset is outside the venue pair")
        if updated.base_units * updated.quote_units < self.base_units * self.quote_units:
            raise ValueError("Constant-product invariant regressed")
        return output, updated


def quote_route(pools, asset_in, asset_out, quantity):
    if asset_in == asset_out:
        return quantity, pools, (asset_in,)
    routes = [(asset_in, asset_out)]
    if "USDC" not in (asset_in, asset_out):
        routes.append((asset_in, "USDC", asset_out))
    results = []
    for path in routes:
        output, updated = quantity, pools.copy()
        for base, quote in zip(path, path[1:]):
            pair = frozenset((base, quote))
            if pair not in updated or not output:
                break
            output, updated[pair] = updated[pair].swap(base, output)
        else:
            results.append((output, updated, path))
    return max(results, key=lambda option: (option[0], -len(option[2]))) if results else (0, pools, ())


@dataclass(frozen=True)
class ExecutionLimits:
    gas_usd8: int
    funding_bps: int
    wave_budget_usd8: int
    require_margin_usd8: int = 0
    sizing_steps: int = 32

    def __post_init__(self):
        if (min(self.gas_usd8, self.wave_budget_usd8, self.require_margin_usd8) < 0
                or not 0 <= self.funding_bps < BPS or not 1 <= self.sizing_steps <= 128):
            raise ValueError("Invalid execution limits")


@dataclass(frozen=True)
class Proposal:
    lot: Lot
    proceeds: int
    gas: int
    funding: int
    margin_usd8: int
    route: tuple[str, ...]
    pools: dict


def size_grid(account, marked, maximum, collateral_asset, debt_asset, prices, steps, rules):
    cap, _ = size_lot(account, prices, collateral_asset, debt_asset, maximum, marked=marked, enforce_dust=False, rules=rules)
    cap_size = min(maximum, cap.repaid) if cap else maximum
    col, debt = rules[collateral_asset], rules[debt_asset]
    debt_edge = account.debt[debt_asset] - ceildiv(MIN_LEFTOVER * debt.unit, prices[debt_asset])
    collateral_left = ceildiv(MIN_LEFTOVER * col.unit, prices[collateral_asset])
    liquidation_limit = account.collateral[collateral_asset] - collateral_left
    # Invert the seizure rounding to include the last exact request that leaves
    # the collateral dust threshold. The original maximum covers exhaustion.
    par_limit = ((liquidation_limit + 1) * BPS - 1 - BPS // 2) // col.bonus_bps
    collateral_edge = ((par_limit + 1) * prices[collateral_asset] * debt.unit - 1) // (
        prices[debt_asset] * col.unit)
    samples = {cap_size * i // steps for i in range(1, steps + 1)}
    samples.update((maximum, debt_edge, collateral_edge))
    return sorted((value for value in samples if 0 < value <= maximum), reverse=True)


def proposal_for(account, marked, prices, pools, limits, budget, rules):
    viable, counts = [], Counter()
    for debt_asset, debt in sorted(account.debt.items()):
        max_requested = min(debt, token_units(budget, debt_asset, prices))
        for collateral_asset in sorted(account.collateral):
            if not max_requested:
                counts["budget"] += 1
                continue
            # The ceiling and collateral cap can collapse many requests to one lot.
            # Deduplicating after protocol sizing keeps the evaluated evidence exact.
            tested = set()
            for requested in size_grid(account, marked, max_requested, collateral_asset,
                                       debt_asset, prices, limits.sizing_steps, rules):
                lot, error = size_lot(account, prices, collateral_asset, debt_asset, requested, marked=marked, rules=rules)
                if error:
                    counts[error] += 1
                    continue
                if lot in tested:
                    continue
                tested.add(lot)
                counts["sized"] += 1
                proceeds, updated, path = quote_route(pools, collateral_asset, debt_asset, lot.liquidator_collateral)
                if not path:
                    counts["no_venue"] += 1
                    continue
                gas = ceildiv(limits.gas_usd8 * RESERVES[debt_asset].unit, prices[debt_asset])
                funding = ceildiv(lot.repaid * limits.funding_bps, BPS)
                margin = usd8(proceeds - lot.repaid - gas - funding, debt_asset, prices)
                if margin < limits.require_margin_usd8:
                    counts["net_negative"] += 1
                    continue
                viable.append(Proposal(lot, proceeds, gas, funding, margin, path, updated))
    choice = max(viable, key=lambda item: (usd8(item.lot.repaid, item.lot.debt_asset, prices), item.margin_usd8),
                 default=None)
    return choice, counts


def venue_state(pools):
    return [{"base": p.base, "quote": p.quote, "base_units": str(p.base_units), "quote_units": str(p.quote_units),
             "k": str(p.base_units * p.quote_units)} for _, p in sorted(pools.items(), key=lambda item: sorted(item[0]))]


def inventory(accounts, side):
    totals = Counter()
    for account in accounts:
        totals.update(getattr(account, side))
    return totals


def assert_conservation(initial, ending, allocations):
    for asset in RESERVES:
        if initial[asset] != ending[asset] + sum(group[asset] for group in allocations):
            raise ValueError(f"Token conservation failed for {asset}")


def clear_wave(accounts, prices, pools, limits, *, order="risk_first", oracle_gate=None, rules=RESERVES):
    if any(asset not in RESERVES or type(value) is not int or value <= 0 for asset, value in prices.items()):
        raise ValueError("Price vector must contain positive USD8 integer quotes")
    population = {account.key: account for account in accounts}
    if len(population) != len(accounts):
        raise ValueError("Account IDs must be unique")
    venues = {frozenset((pool.base, pool.quote)): pool for pool in pools}
    if len(venues) != len(pools):
        raise ValueError("Each venue pair must be unique")
    pools = venues
    starting_pools = venue_state(pools)
    # Omit the whole account from the pricing denominator if any required mark is missing.
    known = {account.key: mark(account, prices, rules=rules) for account in accounts
             if (account.debt.keys() | account.collateral.keys()) <= prices.keys()}
    eligible = [(key, info) for key, info in known.items() if info.health is not None and info.health < WAD]
    if order == "largest_first":
        eligible.sort(key=lambda row: (-row[1].debt, row[0]))
    elif order == "risk_first":
        eligible.sort(key=lambda row: (row[1].health, -row[1].debt, row[0]))
    else:
        raise ValueError("Unknown priority policy")
    attempts, candidate_counts, repaid, seized, fees, deficits = [], Counter(), Counter(), Counter(), Counter(), Counter()
    budget = limits.wave_budget_usd8
    for key, before in eligible:
        if oracle_gate:
            attempts.append({"account": key, "status": oracle_gate, "initial_debt_usd": human_usd(before.debt)})
            continue
        account = population[key]
        choice, counts = proposal_for(account, before, prices, pools, limits, budget, rules)
        candidate_counts.update(counts)
        if not choice:
            status = "capital_budget" if counts["budget"] and not counts["sized"] else (
                "margin_after_costs" if counts["net_negative"] else "protocol_or_route_constraints")
            attempts.append({"account": key, "status": status, "initial_debt_usd": human_usd(before.debt),
                             "evidence": dict(counts)})
            continue
        lot = choice.lot
        debt_asset, col_asset = lot.debt_asset, lot.collateral_asset
        after, writeoff = settle_lot(account, lot, prices)
        population[key], pools = after, choice.pools
        debit = usd8(lot.repaid, debt_asset, prices)
        budget -= debit
        if budget < 0:
            raise ValueError("A fill used more than the remaining wave budget")
        repaid[debt_asset] += lot.repaid
        seized[col_asset] += lot.liquidator_collateral
        fees[col_asset] += lot.protocol_fee
        deficits.update(writeoff)
        health_after = mark(after, prices, rules=rules).health
        attempts.append({"account": key, "status": "settled", "initial_debt_usd": human_usd(before.debt),
                         "health_before_wad": str(before.health),
                         "health_after_wad": str(health_after) if health_after is not None else None,
                         "debt_asset": debt_asset, "collateral_asset": col_asset,
                         "repaid_units": str(lot.repaid), "repaid_usd": human_usd(debit),
                         "collateral_seized_units": str(lot.seized), "protocol_fee_units": str(lot.protocol_fee),
                         "venue_proceeds_units": str(choice.proceeds), "gas_units": str(choice.gas),
                         "funding_units": str(choice.funding), "net_margin_usd": human_usd(choice.margin_usd8),
                         "close_ceiling_units": str(lot.close_ceiling), "close_rule": lot.close_rule,
                         "exit_route": choice.route, "writeoff_units": {a: str(n) for a, n in sorted(writeoff.items())}})
    end = list(population.values())
    assert_conservation(inventory(accounts, "debt"), inventory(end, "debt"), (repaid, deficits))
    assert_conservation(inventory(accounts, "collateral"), inventory(end, "collateral"), (seized, fees))
    remaining = [mark(population[key], prices, rules=rules) for key in known]
    closing_eligible = [info for info in remaining if info.health is not None and info.health < WAD]
    result = {
        "policy": order, "eligible": len(eligible), "unpriced": len(accounts) - len(known),
        "initial_eligible_debt_usd": human_usd(sum(info.debt for _, info in eligible)),
        "closed_or_partially_filled": sum(row["status"] == "settled" for row in attempts),
        "repaid_usd": human_usd(limits.wave_budget_usd8 - budget),
        "deficit_usd": human_usd(sum(usd8(value, asset, prices) for asset, value in deficits.items())),
        "remaining_eligible": len(closing_eligible),
        "remaining_eligible_debt_usd": human_usd(sum(info.debt for info in closing_eligible)),
        "principal_budget_left_usd": human_usd(budget),
        "repaid_units": {asset: str(value) for asset, value in sorted(repaid.items())},
        "deficit_units": {asset: str(value) for asset, value in sorted(deficits.items())},
        "protocol_fee_units": {asset: str(value) for asset, value in sorted(fees.items())},
        "start_pools": starting_pools, "end_pools": venue_state(pools),
        "attempts": attempts, "candidate_counts": dict(candidate_counts),
        "conservation": "initial debt = remaining debt + repayment + deficit; initial collateral = remaining + sold + fees",
    }
    return result, end
