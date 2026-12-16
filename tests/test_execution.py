import json
from pathlib import Path
from random import Random
import unittest

from execution_replay import build, check_witness, sequencer_gate
from treasury.execution import ExecutionLimits, Pool, amount_out, clear_wave, quote_route
from treasury.liquidation import Account, FULL_CLOSE_HF, USD, WAD, close_ceiling, mark, settle_lot, size_lot
from treasury.reserve_config import validated_reserves


WETH = 10**18
USDC = 10**6
MARKS = {"USDC": USD, "WETH": 2000 * USD, "WBTC": 40_000 * USD}


class LiquidationArithmeticTests(unittest.TestCase):
    def test_full_close_boundary_is_inclusive(self):
        for health, expected in ((FULL_CLOSE_HF, 10_000), (FULL_CLOSE_HF + 1, 5_000)):
            with self.subTest(health=health):
                ceiling, _ = close_ceiling(10_000*USDC, 12_000*USD, health, 10_000*USD, "USDC", MARKS)
                self.assertEqual(ceiling, expected * USDC)

    def test_selected_reserve_threshold_is_strictly_below_2000(self):
        for value, expected in ((1999, 1999), (2000, 1000)):
            with self.subTest(value=value):
                ceiling, _ = close_ceiling(value*USDC, 3000*USD, FULL_CLOSE_HF+1, value*USD, "USDC", MARKS)
                self.assertEqual(ceiling, expected * USDC)

    def test_multi_debt_close_factor_uses_total_account(self):
        account = Account("split", {"WETH": 10*WETH}, {"USDC": 6000*USDC, "WETH": 11*WETH//2})
        lot, reason = size_lot(account, MARKS, "WETH", "USDC", 6000*USDC)
        self.assertIsNone(reason)
        self.assertEqual(lot.close_rule, "selected_debt_fits_portfolio_half")
        self.assertEqual(lot.repaid, 6000 * USDC)
        self.assertEqual(lot.seized, 315 * WETH // 100)
        self.assertEqual(lot.protocol_fee, 15 * WETH // 1000)
        self.assertEqual(lot.liquidator_collateral, 3135 * WETH // 1000)

    def test_exact_healthy_boundary_cannot_close(self):
        account = Account("boundary", {"WETH": WETH}, {"USDC": 1650*USDC})
        self.assertEqual(mark(account, MARKS).health, WAD)
        self.assertEqual(size_lot(account, MARKS, "WETH", "USDC", USDC), (None, "healthy_or_no_debt"))

    def test_dust_rejection_and_full_repayment(self):
        account = Account("dust", {"WETH": 10*WETH}, {"USDC": 18_000*USDC})
        self.assertEqual(size_lot(account, MARKS, "WETH", "USDC", 17_500*USDC), (None, "must_not_leave_dust"))
        lot, _ = size_lot(account, MARKS, "WETH", "USDC", 18_000*USDC)
        self.assertEqual(lot.repaid, 18_000*USDC)

    def test_exhausted_collateral_creates_token_denom_deficit(self):
        account = Account("exhausted", {"WETH": WETH}, {"USDC": 2500*USDC})
        lot, _ = size_lot(account, MARKS, "WETH", "USDC", 2500*USDC)
        ending, writeoff = settle_lot(account, lot, MARKS)
        self.assertEqual(lot.seized, WETH)
        self.assertEqual(lot.repaid, 1_904_761_905)
        self.assertEqual(writeoff, {"USDC": 595_238_095})
        self.assertFalse(ending.collateral)
        self.assertFalse(ending.debt)

    def test_no_deficit_when_other_collateral_remains(self):
        account = Account("other", {"WETH": WETH, "WBTC": 10**7}, {"USDC": 7500*USDC})
        lot, _ = size_lot(account, MARKS, "WETH", "USDC", 7500*USDC)
        ending, deficit = settle_lot(account, lot, MARKS)
        self.assertEqual(deficit, {})
        self.assertEqual(ending.collateral, {"WBTC": 10**7})
        self.assertGreater(ending.debt["USDC"], 0)

    def test_writeoff_uses_marked_collateral_and_preserves_unmarked_token_dust(self):
        # The one wei of ETH rounds to zero base-currency units.
        account = Account("dust-wei", {"WBTC": 10**7, "WETH": 1}, {"USDC": 6000*USDC})
        lot, _ = size_lot(account, MARKS, "WBTC", "USDC", 6000*USDC)
        ending, deficit = settle_lot(account, lot, MARKS)
        self.assertEqual(ending.collateral, {"WETH": 1})
        self.assertGreater(deficit["USDC"], 0)


class VenueExecutionTests(unittest.TestCase):
    def test_ethereum_router_parity_on_both_trade_directions(self):
        path = Path(__file__).resolve().parents[1] / "evidence" / "uniswap-v2-quotes.json"
        evidence = json.loads(path.read_text())
        self.assertEqual(check_witness(evidence)["verified_quotes"], 12)
        self.assertEqual({row["in_asset"] for row in evidence["vectors"]}, {"USDC", "WETH"})

    def test_pinned_configuration_changes_results_under_same_synthetic_marks(self):
        root = Path(__file__).resolve().parents[1] / "evidence"
        reserve = json.loads((root / "aave-reserve-word.json").read_text())
        router = json.loads((root / "uniswap-v2-quotes.json").read_text())
        self.assertEqual(reserve["block_hash"], router["block_hash"])
        self.assertEqual(validated_reserves(reserve)["WETH"].decimals, 18)
        result = build(router, reserve)
        observed = next(case for case in result["cases"] if case["id"] == "observed")
        self.assertEqual((observed["eligible"], observed["closed_or_partially_filled"]), (68, 13))

    def test_constant_product_is_monotone_for_256_reproducible_trades(self):
        random = Random(412)
        pool = Pool("WETH", "USDC", 753*WETH, 1_500_000*USDC)
        for _ in range(256):
            asset, quantity = random.choice((("WETH", WETH), ("USDC", 2500*USDC)))
            output, updated = pool.swap(asset, quantity)
            self.assertGreater(output, 0)
            self.assertGreaterEqual(updated.base_units * updated.quote_units, pool.base_units * pool.quote_units)
            pool = updated

    def test_cross_asset_sale_exhausts_two_pools_atomically(self):
        pairs = {frozenset((p.base, p.quote)): p for p in [
            Pool("WETH", "USDC", 100*WETH, 200_000*USDC),
            Pool("WBTC", "USDC", 10**9, 400_000*USDC),
        ]}
        amount, updated, route = quote_route(pairs, "WBTC", "WETH", 10**8)
        self.assertGreater(amount, 0)
        self.assertEqual(route, ("WBTC", "USDC", "WETH"))
        self.assertTrue(all(updated[key] != pairs[key] for key in pairs))
        self.assertEqual(amount_out(1, 1000, 1000), 0)

    def test_unpriced_and_fenced_books_cannot_settle(self):
        account = Account("close", {"WETH": WETH}, {"USDC": 2000*USDC})
        limits = ExecutionLimits(1*USD, 5, 10_000*USD)
        pools = [Pool("WETH", "USDC", 1000*WETH, 2_000_000*USDC)]
        unpriced, _ = clear_wave([account], {"USDC": USD}, pools, limits)
        self.assertEqual(unpriced["unpriced"], 1)
        fenced, after = clear_wave([account], MARKS, pools, limits, oracle_gate="blocked")
        self.assertEqual(fenced["eligible"], 1)
        self.assertFalse(fenced["repaid_units"])
        self.assertEqual(after, [account])

    def test_cost_budget_and_fee_prevent_false_fills(self):
        account = Account("close", {"WETH": 10*WETH}, {"USDC": 17500*USDC})
        venue = [Pool("WETH", "USDC", 100*WETH, 200_000*USDC)]
        funded, _ = clear_wave([account], MARKS, venue, ExecutionLimits(5000*USD, 5, 40000*USD))
        self.assertEqual(funded["attempts"][0]["status"], "margin_after_costs")
        self.assertEqual(funded["start_pools"], funded["end_pools"])
        empty, _ = clear_wave([account], MARKS, venue, ExecutionLimits(1*USD, 5, 0))
        self.assertEqual(empty["attempts"][0]["status"], "capital_budget")

    def test_chainlink_style_gate_fails_closed_through_boundary(self):
        self.assertEqual(sequencer_gate(status=1, since=8, now=5000, grace=3600), "sequencer_down")
        self.assertEqual(sequencer_gate(status=0, since=10, now=3610, grace=3600), "sequencer_grace_period")
        self.assertIsNone(sequencer_gate(status=0, since=10, now=3611, grace=3600))
        self.assertEqual(sequencer_gate(status=0, since=0, now=2, grace=3600), "sequencer_evidence_invalid")

    def test_portfolio_depth_order_and_replenishment_are_counterfactuals(self):
        output = build()
        cases = {case["id"]: case for case in output["cases"]}
        for case in ("deep", "thin", "largest", "grace"):
            self.assertEqual(cases[case]["eligible"], 85)
        self.assertGreater(float(cases["deep"]["repaid_usd"]), 10 * float(cases["thin"]["repaid_usd"]))
        self.assertNotEqual(cases["thin"]["repaid_units"], cases["largest"]["repaid_units"])
        self.assertEqual(cases["grace"]["closed_or_partially_filled"], 0)
        self.assertTrue(cases["deficit"]["deficit_units"])
        self.assertEqual(len(output["sensitivity"]), 15)
        self.assertNotEqual(output["three_waves"]["carry"], output["three_waves"]["reset"])
