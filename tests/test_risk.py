from dataclasses import replace
from decimal import Decimal as D
import json
from pathlib import Path
import unittest

from run import build, frontier, historical
from treasury.risk import Line, Position, Quote, Scenario, assess
from treasury.scenarios import BASE, from_factors, position_book, standard_scenarios


def loan(eth="1", usdc="1000"):
    return Position("test", "sample", (Line("WETH", D(eth)),), (Line("USDC", D(usdc)),))


class RiskTest(unittest.TestCase):
    def setUp(self):
        self.base, self.drawdown, self.depeg, self.liquidity, self.debt, self.oracle = standard_scenarios()
        self.book = position_book()

    def test_weighted_health_factor_uses_debt_value(self):
        _, results = assess([loan()], self.base)
        self.assertEqual(results[0].health, D("2.475"))
        self.assertEqual(results[0].weighted, D("2475"))

    def test_exact_value_at_threshold_is_not_eligible(self):
        _, result = assess([loan(usdc="2475")], self.base)
        self.assertEqual((result[0].health, result[0].state), (D("1"), "Watch"))

    def test_marginal_loss_triggers_eligibility_before_display_rounding(self):
        _, result = assess([loan(usdc="2475.0001")], self.base)
        self.assertEqual(result[0].state, "Liquidation eligible")
        self.assertEqual(result[0].display()["health"], "1.00000")

    def test_mixed_collateral_weights_add_by_asset(self):
        mix = Position("mix", "sample", (Line("WETH", D("1")), Line("WBTC", D(".1"))),
                       (Line("USDC", D("4000")),))
        _, results = assess([mix], self.base)
        self.assertEqual(results[0].weighted, D("7155"))
        self.assertEqual(results[0].health, D("1.78875"))

    def test_zero_debt_has_no_health_factor(self):
        empty = replace(loan(), debt=())
        _, results = assess([empty], self.base)
        self.assertIsNone(results[0].health)
        self.assertEqual(results[0].state, "Unlevered")

    def test_duplicate_asset_input_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "consolidated"):
            replace(loan(), collateral=(Line("WETH", D(1)), Line("WETH", D(2))))

    def test_unknown_asset_is_rejected(self):
        with self.assertRaises(ValueError):
            Line("OTHER", D("1"))

    def test_nonfinite_or_negative_amount_is_rejected(self):
        for amount in (D("NaN"), D("Infinity"), D("0"), D("-1")):
            with self.subTest(amount=amount):
                with self.assertRaises(ValueError):
                    Line("USDC", amount)

    def test_missing_mark_excludes_position_and_debt(self):
        missing = replace(self.base, quotes={"WETH": self.base.quotes["WETH"]})
        report, result = assess([loan()], missing)
        self.assertEqual(report["status"], "Partial pricing")
        self.assertEqual((report["unpriced"], report["known_debt_usd"]), (1, "0.00"))
        self.assertIsNone(result[0].debt)

    def test_stale_quotes_are_not_used(self):
        _, result = assess([loan()], self.oracle)
        self.assertEqual(result[0].state, "Unpriced")
        self.assertIn("USDC: Stale mark", result[0].reasons)

    def test_disagreeing_quotes_are_not_used(self):
        position = Position("btc", "sample", (Line("WBTC", D(".1")),), (Line("WETH", D("1")),))
        _, result = assess([position], self.oracle)
        self.assertIn("WBTC: Divergent mark", result[0].reasons)

    def test_spread_boundary(self):
        self.assertEqual(Quote(D("101"), D("100"), 60).quality(), "Accepted")
        self.assertEqual(Quote(D("101.01"), D("100"), 60).quality(), "Divergent mark")

    def test_negative_and_infinite_marks_are_invalid(self):
        self.assertEqual(Quote(D("-1"), D("1"), 1).quality(), "Invalid mark")
        self.assertEqual(Quote(D("Infinity"), D("1"), 1).quality(), "Invalid mark")

    def test_depeg_reprices_usdc_on_debt_side(self):
        position = loan()
        _, base = assess([position], self.base)
        _, stressed = assess([position], self.depeg)
        self.assertEqual(stressed[0].debt, D("850"))
        self.assertGreater(stressed[0].health, base[0].health)

    def test_depeg_reprices_usdc_collateral_separately(self):
        position = Position("cash", "sample", (Line("USDC", D("5000")),), (Line("WBTC", D(".05")),))
        _, base = assess([position], self.base)
        _, stressed = assess([position], self.depeg)
        self.assertLess(stressed[0].health, base[0].health)

    def test_liquidity_changes_capacity_independently_of_valuation(self):
        report, _ = assess(self.book, self.liquidity)
        alternate, _ = assess(self.book, replace(self.liquidity, capacity=D("0")))
        self.assertEqual(report["eligible_debt_usd"], alternate["eligible_debt_usd"])
        self.assertEqual(alternate["beyond_capacity_usd"], report["eligible_debt_usd"])

    def test_cohort_counts_conserve_portfolio_size(self):
        report, _ = assess(self.book, self.drawdown)
        self.assertEqual(sum(report["bands"].values()), 240)
        self.assertEqual(sum(cohort["positions"] for cohort in report["cohorts"]), 240)
        self.assertEqual(sum(cohort["eligible"] for cohort in report["cohorts"]), report["eligible_count"])

    def test_base_and_stress_use_same_book(self):
        first, _ = assess(self.book, self.base)
        second, _ = assess(self.book, self.drawdown)
        self.assertEqual(first["positions"], second["positions"])
        self.assertEqual(first["eligible_count"], 0)
        self.assertEqual(second["eligible_count"], 85)

    def test_partial_scenario_reports_no_priced_debt(self):
        report, _ = assess(self.book, self.oracle)
        self.assertEqual(report["unpriced"], 237)
        self.assertEqual(report["known_debt_usd"], "0.00")

    def test_seeded_portfolio_is_repeatable(self):
        self.assertEqual(position_book(), position_book())
        self.assertNotEqual(position_book(), position_book(seed=420))

    def test_duplicate_position_ids_fail_closed(self):
        with self.assertRaisesRegex(ValueError, "uniquely"):
            assess([loan(), loan()], self.base)

    def test_lower_collateral_price_cannot_improve_stable_debt_health(self):
        position = loan()
        values = []
        for percentage in ("1", ".9", ".7"):
            scenario = from_factors("trial", "Trial", "Fixture", {"WETH": D(percentage)})
            _, result = assess([position], scenario)
            values.append(result[0].health)
        self.assertEqual(values, sorted(values, reverse=True))

    def test_frontier_uses_threshold_before_display(self):
        curve = frontier(self.book)
        self.assertEqual(len(curve["points"]), 31)
        first = curve["first_grid_breach"]
        self.assertEqual(first["weth_drawdown_pct"], 18)
        self.assertFalse(curve["points"][8]["limit_breached"])

    def test_public_replay_has_28_aligned_days(self):
        archive = json.loads(Path("evidence/market-multipliers.json").read_text())
        windows = historical(self.book, archive)
        self.assertEqual([len(window["points"]) for window in windows], [14, 14])
        for window in windows:
            self.assertEqual(D(window["points"][0]["weth_factor"]), D("1"))
            self.assertEqual(D(window["points"][0]["wbtc_factor"]), D("1"))

    def test_historical_missing_day_fails(self):
        archive = json.loads(Path("evidence/market-multipliers.json").read_text())
        archive["windows"][0]["markets"]["WBTC"]["normalised_closes"].pop()
        with self.assertRaisesRegex(ValueError, "align"):
            historical(self.book, archive)

    def test_output_is_deterministic(self):
        archive = json.loads(Path("evidence/market-multipliers.json").read_text())
        self.assertEqual(build(archive), build(archive))

    def test_invalid_capacity_or_estimated_cost_rejects(self):
        with self.assertRaises(ValueError):
            replace(self.base, capacity=D("-1"))
        with self.assertRaises(ValueError):
            replace(self.base, collateral_haircut=D("1"))


if __name__ == "__main__":
    unittest.main()
