const RISK_SNAPSHOT = {
  "portfolio_size": 240,
  "scenarios": [
    {
      "id": "base",
      "name": "Base marks",
      "rationale": "Configured marks and illustrative collateral thresholds.",
      "status": "Complete pricing",
      "positions": 240,
      "valued_positions": 240,
      "unpriced": 0,
      "eligible_count": 0,
      "known_debt_usd": "5690559.35",
      "eligible_debt_usd": "0.00",
      "eligible_debt_pct": "0.00",
      "hypothetical_capacity_usd": "4000000.00",
      "beyond_capacity_usd": "0.00",
      "shortfall_usd": "0.00",
      "bands": {
        "Liquidation eligible": 0,
        "Watch": 24,
        "Healthy": 207,
        "Unlevered": 9,
        "Unpriced": 0
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1736956.50"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1463564.40"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1808188.20"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "681850.25"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "3000.00"
        },
        {
          "asset": "WBTC",
          "status": "Accepted",
          "mark_usd": "60000.00"
        },
        {
          "asset": "USDC",
          "status": "Accepted",
          "mark_usd": "1.00"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "23700.00",
          "weighted_usd": "19552.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "47700.00",
          "weighted_usd": "39352.50",
          "debt_usd": "28381.50",
          "health": "1.38655",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "83700.00",
          "weighted_usd": "69052.50",
          "debt_usd": "37748.70",
          "health": "1.82927",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6600.00",
          "weighted_usd": "5445.00",
          "debt_usd": "4461.60",
          "health": "1.22041",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "30300.00",
          "weighted_usd": "24997.50",
          "debt_usd": "13513.80",
          "health": "1.84978",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "75600.00",
          "weighted_usd": "62370.00",
          "debt_usd": "41277.60",
          "health": "1.51099",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9600.00",
          "weighted_usd": "7920.00",
          "debt_usd": "3984.00",
          "health": "1.98795",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "44302.50",
          "debt_usd": "23789.10",
          "health": "1.86230",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "59895.00",
          "debt_usd": "40583.40",
          "health": "1.47585",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "69000.00",
          "weighted_usd": "56925.00",
          "debt_usd": "45816.00",
          "health": "1.24247",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "21300.00",
          "weighted_usd": "17572.50",
          "debt_usd": "12417.90",
          "health": "1.41509",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "44302.50",
          "debt_usd": "27172.20",
          "health": "1.63043",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5700.00",
          "weighted_usd": "4702.50",
          "debt_usd": "2929.80",
          "health": "1.60506",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "48300.00",
          "weighted_usd": "39847.50",
          "debt_usd": "22749.30",
          "health": "1.75159",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "79200.00",
          "weighted_usd": "65340.00",
          "debt_usd": "49658.40",
          "health": "1.31579",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "12300.00",
          "weighted_usd": "10147.50",
          "debt_usd": "5129.10",
          "health": "1.97842",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6600.00",
          "weighted_usd": "5445.00",
          "debt_usd": "4435.20",
          "health": "1.22768",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49500.00",
          "weighted_usd": "40837.50",
          "debt_usd": "30343.50",
          "health": "1.34584",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "54600.00",
          "weighted_usd": "45045.00",
          "debt_usd": "38165.40",
          "health": "1.18026",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "80100.00",
          "weighted_usd": "66082.50",
          "debt_usd": "56710.80",
          "health": "1.16525",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45600.00",
          "weighted_usd": "37620.00",
          "debt_usd": "26904.00",
          "health": "1.39831",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "8700.00",
          "weighted_usd": "7177.50",
          "debt_usd": "4524.00",
          "health": "1.58654",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76800.00",
          "weighted_usd": "63360.00",
          "debt_usd": "35481.60",
          "health": "1.78571",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "42600.00",
          "weighted_usd": "35145.00",
          "debt_usd": "19809.00",
          "health": "1.77419",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "70200.00",
          "weighted_usd": "57915.00",
          "debt_usd": "33064.20",
          "health": "1.75159",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76800.00",
          "weighted_usd": "63360.00",
          "debt_usd": "33561.60",
          "health": "1.88787",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "26700.00",
          "weighted_usd": "22027.50",
          "debt_usd": "12869.40",
          "health": "1.71162",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "78900.00",
          "weighted_usd": "65092.50",
          "debt_usd": "51127.20",
          "health": "1.27315",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "32100.00",
          "weighted_usd": "26482.50",
          "debt_usd": "22758.90",
          "health": "1.16361",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "6900.00",
          "weighted_usd": "5692.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "78000.00",
          "weighted_usd": "64350.00",
          "debt_usd": "34476.00",
          "health": "1.86652",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "39600.00",
          "debt_usd": "32112.00",
          "health": "1.23318",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5100.00",
          "weighted_usd": "4207.50",
          "debt_usd": "2152.20",
          "health": "1.95498",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "60900.00",
          "weighted_usd": "50242.50",
          "debt_usd": "43543.50",
          "health": "1.15385",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "37500.00",
          "weighted_usd": "30937.50",
          "debt_usd": "27525.00",
          "health": "1.12398",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "24900.00",
          "weighted_usd": "20542.50",
          "debt_usd": "16483.80",
          "health": "1.24622",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "14700.00",
          "weighted_usd": "12127.50",
          "debt_usd": "6232.80",
          "health": "1.94575",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "33000.00",
          "weighted_usd": "27225.00",
          "debt_usd": "19503.00",
          "health": "1.39594",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "17100.00",
          "weighted_usd": "14107.50",
          "debt_usd": "8755.20",
          "health": "1.61133",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "29100.00",
          "weighted_usd": "24007.50",
          "debt_usd": "13822.50",
          "health": "1.73684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "25200.00",
          "weighted_usd": "20790.00",
          "debt_usd": "17211.60",
          "health": "1.20791",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "10800.00",
          "weighted_usd": "8910.00",
          "debt_usd": "5292.00",
          "health": "1.68367",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "13800.00",
          "weighted_usd": "11385.00",
          "debt_usd": "7976.40",
          "health": "1.42734",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "34200.00",
          "weighted_usd": "28215.00",
          "debt_usd": "18912.60",
          "health": "1.49186",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "35700.00",
          "weighted_usd": "29452.50",
          "debt_usd": "19456.50",
          "health": "1.51376",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "25500.00",
          "weighted_usd": "21037.50",
          "debt_usd": "18003.00",
          "health": "1.16856",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "83700.00",
          "weighted_usd": "69052.50",
          "debt_usd": "42603.30",
          "health": "1.62083",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "39300.00",
          "weighted_usd": "32422.50",
          "debt_usd": "21536.40",
          "health": "1.50547",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9900.00",
          "weighted_usd": "8167.50",
          "debt_usd": "6147.90",
          "health": "1.32850",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "19500.00",
          "weighted_usd": "16087.50",
          "debt_usd": "10413.00",
          "health": "1.54494",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "74400.00",
          "weighted_usd": "61380.00",
          "debt_usd": "47839.20",
          "health": "1.28305",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "56400.00",
          "weighted_usd": "46530.00",
          "debt_usd": "24308.40",
          "health": "1.91415",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "5700.00",
          "weighted_usd": "4702.50",
          "debt_usd": "4104.00",
          "health": "1.14583",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "80400.00",
          "weighted_usd": "66330.00",
          "debt_usd": "48561.60",
          "health": "1.36589",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "22200.00",
          "weighted_usd": "18315.00",
          "debt_usd": "10744.80",
          "health": "1.70455",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "8100.00",
          "weighted_usd": "6682.50",
          "debt_usd": "5386.50",
          "health": "1.24060",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "47700.00",
          "weighted_usd": "39352.50",
          "debt_usd": "22657.50",
          "health": "1.73684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "69300.00",
          "weighted_usd": "57172.50",
          "debt_usd": "31739.40",
          "health": "1.80131",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "19500.00",
          "weighted_usd": "16087.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "34800.00",
          "weighted_usd": "28710.00",
          "debt_usd": "19592.40",
          "health": "1.46536",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "40500.00",
          "weighted_usd": "33412.50",
          "debt_usd": "17374.50",
          "health": "1.92308",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "77400.00",
          "weighted_usd": "63855.00",
          "debt_usd": "45975.60",
          "health": "1.38889",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "22500.00",
          "weighted_usd": "18562.50",
          "debt_usd": "11902.50",
          "health": "1.55955",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45600.00",
          "weighted_usd": "37620.00",
          "debt_usd": "32102.40",
          "health": "1.17188",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "33900.00",
          "weighted_usd": "27967.50",
          "debt_usd": "23289.30",
          "health": "1.20087",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "24900.00",
          "weighted_usd": "20542.50",
          "debt_usd": "16185.00",
          "health": "1.26923",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51900.00",
          "weighted_usd": "42817.50",
          "debt_usd": "36589.50",
          "health": "1.17021",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51600.00",
          "weighted_usd": "42570.00",
          "debt_usd": "24561.60",
          "health": "1.73319",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "26100.00",
          "weighted_usd": "21532.50",
          "debt_usd": "11457.90",
          "health": "1.87927",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5400.00",
          "weighted_usd": "4455.00",
          "debt_usd": "3148.20",
          "health": "1.41509",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "73200.00",
          "weighted_usd": "60390.00",
          "debt_usd": "51898.80",
          "health": "1.16361",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "55800.00",
          "weighted_usd": "46035.00",
          "debt_usd": "34205.40",
          "health": "1.34584",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "68400.00",
          "weighted_usd": "56430.00",
          "debt_usd": "48564.00",
          "health": "1.16197",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "62400.00",
          "weighted_usd": "51480.00",
          "debt_usd": "33009.60",
          "health": "1.55955",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "43500.00",
          "weighted_usd": "35887.50",
          "debt_usd": "30232.50",
          "health": "1.18705",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "11658.00",
          "health": "1.16418",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "52200.00",
          "weighted_usd": "40716.00",
          "debt_usd": "33094.80",
          "health": "1.23028",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "16800.00",
          "weighted_usd": "13104.00",
          "debt_usd": "10701.60",
          "health": "1.22449",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "54000.00",
          "weighted_usd": "42120.00",
          "debt_usd": "24678.00",
          "health": "1.70678",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "28800.00",
          "weighted_usd": "22464.00",
          "debt_usd": "15667.20",
          "health": "1.43382",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "49200.00",
          "weighted_usd": "38376.00",
          "debt_usd": "29421.60",
          "health": "1.30435",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "25920.00",
          "health": "1.08333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "47152.80",
          "health": "1.17117",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "14400.00",
          "weighted_usd": "11232.00",
          "debt_usd": "6177.60",
          "health": "1.81818",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "12000.00",
          "weighted_usd": "9360.00",
          "debt_usd": "7392.00",
          "health": "1.26623",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "41400.00",
          "weighted_usd": "32292.00",
          "debt_usd": "18919.80",
          "health": "1.70678",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "26644.80",
          "health": "1.07143",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "13200.00",
          "weighted_usd": "10296.00",
          "debt_usd": "9556.80",
          "health": "1.07735",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "29400.00",
          "weighted_usd": "22932.00",
          "debt_usd": "20785.80",
          "health": "1.10325",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "33566.40",
          "health": "1.54762",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "15600.00",
          "weighted_usd": "12168.00",
          "debt_usd": "10764.00",
          "health": "1.13043",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "10800.00",
          "weighted_usd": "8424.00",
          "debt_usd": "6318.00",
          "health": "1.33333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24600.00",
          "weighted_usd": "19188.00",
          "debt_usd": "16186.80",
          "health": "1.18541",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "34344.00",
          "health": "1.63522",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "73800.00",
          "weighted_usd": "57564.00",
          "debt_usd": "43911.00",
          "health": "1.31092",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "52800.00",
          "weighted_usd": "41184.00",
          "debt_usd": "36484.80",
          "health": "1.12880",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "32400.00",
          "weighted_usd": "25272.00",
          "debt_usd": "16135.20",
          "health": "1.56627",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "47223.60",
          "health": "1.16942",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "3452.40",
          "health": "1.89781",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "15456.00",
          "health": "1.69565",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58200.00",
          "weighted_usd": "45396.00",
          "debt_usd": "25491.60",
          "health": "1.78082",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "40200.00",
          "weighted_usd": "31356.00",
          "debt_usd": "21225.60",
          "health": "1.47727",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "11136.00",
          "health": "1.21875",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "20052.00",
          "health": "1.40036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24000.00",
          "weighted_usd": "18720.00",
          "debt_usd": "12288.00",
          "health": "1.52344",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "64800.00",
          "weighted_usd": "50544.00",
          "debt_usd": "40564.80",
          "health": "1.24601",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "64200.00",
          "weighted_usd": "50076.00",
          "debt_usd": "32164.20",
          "health": "1.55689",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "51000.00",
          "weighted_usd": "39780.00",
          "debt_usd": "33456.00",
          "health": "1.18902",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "68400.00",
          "weighted_usd": "53352.00",
          "debt_usd": "49863.60",
          "health": "1.06996",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "11400.00",
          "weighted_usd": "8892.00",
          "debt_usd": "5198.40",
          "health": "1.71053",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30600.00",
          "weighted_usd": "23868.00",
          "debt_usd": "19859.40",
          "health": "1.20185",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "15042.60",
          "health": "1.89781",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58800.00",
          "weighted_usd": "45864.00",
          "debt_usd": "32046.00",
          "health": "1.43119",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "6600.00",
          "weighted_usd": "5148.00",
          "debt_usd": "4098.60",
          "health": "1.25604",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "24375.60",
          "health": "1.17117",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "47400.00",
          "weighted_usd": "36972.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "35067.60",
          "health": "1.36126",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "50400.00",
          "weighted_usd": "39312.00",
          "debt_usd": "29484.00",
          "health": "1.33333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30000.00",
          "weighted_usd": "23400.00",
          "debt_usd": "16380.00",
          "health": "1.42857",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "33831.60",
          "health": "1.67382",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "67800.00",
          "weighted_usd": "52884.00",
          "debt_usd": "28137.00",
          "health": "1.87952",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "25200.00",
          "weighted_usd": "19656.00",
          "debt_usd": "15472.80",
          "health": "1.27036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "21000.00",
          "weighted_usd": "16380.00",
          "debt_usd": "12075.00",
          "health": "1.35652",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "55200.00",
          "weighted_usd": "43056.00",
          "debt_usd": "22687.20",
          "health": "1.89781",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "59400.00",
          "weighted_usd": "46332.00",
          "debt_usd": "42233.40",
          "health": "1.09705",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "75000.00",
          "weighted_usd": "58500.00",
          "debt_usd": "51150.00",
          "health": "1.14370",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "42350.40",
          "health": "1.12717",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "42840.00",
          "health": "1.31092",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "16200.00",
          "weighted_usd": "12636.00",
          "debt_usd": "7290.00",
          "health": "1.73333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "4124.40",
          "health": "1.58859",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "4678.80",
          "health": "1.40036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "35400.00",
          "weighted_usd": "27612.00",
          "debt_usd": "22939.20",
          "health": "1.20370",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "63000.00",
          "weighted_usd": "49140.00",
          "debt_usd": "37107.00",
          "health": "1.32428",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "39857.40",
          "health": "1.42077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "14274.00",
          "health": "1.27869",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "9600.00",
          "weighted_usd": "7488.00",
          "debt_usd": "4454.40",
          "health": "1.68103",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "27505.80",
          "health": "1.88862",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "31800.00",
          "weighted_usd": "24804.00",
          "debt_usd": "21274.20",
          "health": "1.16592",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "9874.80",
          "health": "1.84834",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "12300.00",
          "weighted_usd": "10012.50",
          "debt_usd": "6125.40",
          "health": "1.63459",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28800.00",
          "weighted_usd": "22788.00",
          "debt_usd": "19641.60",
          "health": "1.16019",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "54900.00",
          "weighted_usd": "44347.50",
          "debt_usd": "30853.80",
          "health": "1.43734",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "67500.00",
          "weighted_usd": "54121.50",
          "debt_usd": "46642.50",
          "health": "1.16035",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "44400.00",
          "weighted_usd": "35820.00",
          "debt_usd": "30325.20",
          "health": "1.18120",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "74700.00",
          "weighted_usd": "60709.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "74400.00",
          "weighted_usd": "59922.00",
          "debt_usd": "31396.80",
          "health": "1.90854",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37500.00",
          "weighted_usd": "30397.50",
          "debt_usd": "25650.00",
          "health": "1.18509",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "44100.00",
          "weighted_usd": "34924.50",
          "debt_usd": "31311.00",
          "health": "1.11541",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "57978.00",
          "debt_usd": "43258.80",
          "health": "1.34026",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "29400.00",
          "weighted_usd": "24120.00",
          "debt_usd": "20991.60",
          "health": "1.14903",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "29439.00",
          "debt_usd": "20239.80",
          "health": "1.45451",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56400.00",
          "weighted_usd": "45045.00",
          "debt_usd": "28876.80",
          "health": "1.55990",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28200.00",
          "weighted_usd": "22671.00",
          "debt_usd": "11674.80",
          "health": "1.94187",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "42600.00",
          "weighted_usd": "34443.00",
          "debt_usd": "31140.60",
          "health": "1.10605",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "54300.00",
          "weighted_usd": "43204.50",
          "debt_usd": "39856.20",
          "health": "1.08401",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "86400.00",
          "weighted_usd": "69795.00",
          "debt_usd": "42508.80",
          "health": "1.64190",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "74100.00",
          "weighted_usd": "59566.50",
          "debt_usd": "53870.70",
          "health": "1.10573",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64800.00",
          "weighted_usd": "52002.00",
          "debt_usd": "36741.60",
          "health": "1.41534",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56700.00",
          "weighted_usd": "45913.50",
          "debt_usd": "24551.10",
          "health": "1.87012",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "38400.00",
          "weighted_usd": "30357.00",
          "debt_usd": "27379.20",
          "health": "1.10876",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "24300.00",
          "weighted_usd": "19264.50",
          "debt_usd": "16232.40",
          "health": "1.18679",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "38100.00",
          "weighted_usd": "30244.50",
          "debt_usd": "27813.00",
          "health": "1.08742",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "38385.00",
          "debt_usd": "29040.00",
          "health": "1.32180",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55500.00",
          "weighted_usd": "44842.50",
          "debt_usd": "25918.50",
          "health": "1.73013",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "32100.00",
          "weighted_usd": "25834.50",
          "debt_usd": "21988.50",
          "health": "1.17491",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "38100.00",
          "weighted_usd": "30136.50",
          "debt_usd": "19011.90",
          "health": "1.58514",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64500.00",
          "weighted_usd": "51727.50",
          "debt_usd": "29412.00",
          "health": "1.75872",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66900.00",
          "weighted_usd": "54382.50",
          "debt_usd": "34921.80",
          "health": "1.55727",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "36900.00",
          "weighted_usd": "29227.50",
          "debt_usd": "25461.00",
          "health": "1.14793",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55200.00",
          "weighted_usd": "45270.00",
          "debt_usd": "25833.60",
          "health": "1.75237",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63300.00",
          "weighted_usd": "51331.50",
          "debt_usd": "41778.00",
          "health": "1.22867",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "85200.00",
          "weighted_usd": "69021.00",
          "debt_usd": "45922.80",
          "health": "1.50298",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "42736.50",
          "debt_usd": "25668.60",
          "health": "1.66493",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "19800.00",
          "weighted_usd": "15930.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39900.00",
          "weighted_usd": "31675.50",
          "debt_usd": "18393.90",
          "health": "1.72207",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30000.00",
          "weighted_usd": "24237.00",
          "debt_usd": "17400.00",
          "health": "1.39293",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63900.00",
          "weighted_usd": "52555.50",
          "debt_usd": "41662.80",
          "health": "1.26145",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53100.00",
          "weighted_usd": "43321.50",
          "debt_usd": "32284.80",
          "health": "1.34185",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "41700.00",
          "weighted_usd": "33268.50",
          "debt_usd": "27438.60",
          "health": "1.21247",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "40200.00",
          "weighted_usd": "32193.00",
          "debt_usd": "28823.40",
          "health": "1.11691",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29100.00",
          "weighted_usd": "23278.50",
          "debt_usd": "14171.70",
          "health": "1.64260",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64500.00",
          "weighted_usd": "52321.50",
          "debt_usd": "35733.00",
          "health": "1.46423",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "22500.00",
          "weighted_usd": "18265.50",
          "debt_usd": "14917.50",
          "health": "1.22443",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "50400.00",
          "weighted_usd": "41391.00",
          "debt_usd": "32054.40",
          "health": "1.29127",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "48900.00",
          "weighted_usd": "39478.50",
          "debt_usd": "31980.60",
          "health": "1.23445",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63600.00",
          "weighted_usd": "51309.00",
          "debt_usd": "33390.00",
          "health": "1.53666",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66000.00",
          "weighted_usd": "53343.00",
          "debt_usd": "43164.00",
          "health": "1.23582",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29700.00",
          "weighted_usd": "24151.50",
          "debt_usd": "18295.20",
          "health": "1.32010",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "62700.00",
          "weighted_usd": "51592.50",
          "debt_usd": "42071.70",
          "health": "1.22630",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "76200.00",
          "weighted_usd": "61947.00",
          "debt_usd": "37566.60",
          "health": "1.64899",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30600.00",
          "weighted_usd": "24435.00",
          "debt_usd": "13464.00",
          "health": "1.81484",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59700.00",
          "weighted_usd": "47902.50",
          "debt_usd": "31282.80",
          "health": "1.53127",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66300.00",
          "weighted_usd": "53293.50",
          "debt_usd": "33680.40",
          "health": "1.58233",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37800.00",
          "weighted_usd": "29754.00",
          "debt_usd": "20752.20",
          "health": "1.43378",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "38700.00",
          "weighted_usd": "31603.50",
          "debt_usd": "26973.90",
          "health": "1.17163",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64200.00",
          "weighted_usd": "52425.00",
          "debt_usd": "36465.60",
          "health": "1.43766",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56700.00",
          "weighted_usd": "45994.50",
          "debt_usd": "30051.00",
          "health": "1.53055",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "68700.00",
          "weighted_usd": "55111.50",
          "debt_usd": "34487.40",
          "health": "1.59802",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "43500.00",
          "weighted_usd": "35239.50",
          "debt_usd": "31537.50",
          "health": "1.11738",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39000.00",
          "weighted_usd": "31689.00",
          "debt_usd": "16770.00",
          "health": "1.88962",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "40800.00",
          "weighted_usd": "32202.00",
          "debt_usd": "19747.20",
          "health": "1.63071",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "41100.00",
          "weighted_usd": "33664.50",
          "debt_usd": "20056.80",
          "health": "1.67846",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "57300.00",
          "weighted_usd": "45733.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "76800.00",
          "weighted_usd": "62631.00",
          "debt_usd": "51532.80",
          "health": "1.21536",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "26750.00",
          "weighted_usd": "21400.00",
          "debt_usd": "13776.25",
          "health": "1.55340",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "12750.00",
          "weighted_usd": "10200.00",
          "debt_usd": "6744.75",
          "health": "1.51229",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "25758.00",
          "health": "1.64609",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "23750.00",
          "weighted_usd": "19000.00",
          "debt_usd": "15485.00",
          "health": "1.22699",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35000.00",
          "weighted_usd": "28000.00",
          "debt_usd": "20755.00",
          "health": "1.34907",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48250.00",
          "weighted_usd": "38600.00",
          "debt_usd": "30735.25",
          "health": "1.25589",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "13500.00",
          "weighted_usd": "10800.00",
          "debt_usd": "5980.50",
          "health": "1.80587",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "5066.25",
          "health": "1.38169",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "38400.00",
          "debt_usd": "23424.00",
          "health": "1.63934",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "4068.75",
          "health": "1.72043",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "62250.00",
          "weighted_usd": "49800.00",
          "debt_usd": "42890.25",
          "health": "1.16110",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35500.00",
          "weighted_usd": "28400.00",
          "debt_usd": "18566.50",
          "health": "1.52964",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "37852.50",
          "health": "1.29450",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "16000.00",
          "weighted_usd": "12800.00",
          "debt_usd": "10592.00",
          "health": "1.20846",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8000.00",
          "weighted_usd": "6400.00",
          "debt_usd": "3536.00",
          "health": "1.80995",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "41500.00",
          "weighted_usd": "33200.00",
          "debt_usd": "18011.00",
          "health": "1.84332",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "63500.00",
          "weighted_usd": "50800.00",
          "debt_usd": "45339.00",
          "health": "1.12045",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "31788.75",
          "health": "1.54143",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "51250.00",
          "weighted_usd": "41000.00",
          "debt_usd": "30750.00",
          "health": "1.33333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "28750.00",
          "weighted_usd": "23000.00",
          "debt_usd": "16157.50",
          "health": "1.42349",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24250.00",
          "weighted_usd": "19400.00",
          "debt_usd": "10330.50",
          "health": "1.87793",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "49250.00",
          "weighted_usd": "39400.00",
          "debt_usd": "22655.00",
          "health": "1.73913",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24750.00",
          "weighted_usd": "19800.00",
          "debt_usd": "16929.00",
          "health": "1.16959",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "42500.00",
          "weighted_usd": "34000.00",
          "debt_usd": "23247.50",
          "health": "1.46252",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "25000.00",
          "weighted_usd": "20000.00",
          "debt_usd": "16425.00",
          "health": "1.21766",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24500.00",
          "weighted_usd": "19600.00",
          "debt_usd": "10363.50",
          "health": "1.89125",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53500.00",
          "weighted_usd": "42800.00",
          "debt_usd": "31190.50",
          "health": "1.37221",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unlevered",
          "collateral_usd": "21750.00",
          "weighted_usd": "17400.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "39000.00",
          "weighted_usd": "31200.00",
          "debt_usd": "16185.00",
          "health": "1.92771",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "30952.00",
          "health": "1.36986",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "10750.00",
          "weighted_usd": "8600.00",
          "debt_usd": "6912.25",
          "health": "1.24417",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "32000.00",
          "weighted_usd": "25600.00",
          "debt_usd": "22720.00",
          "health": "1.12676",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "54250.00",
          "weighted_usd": "43400.00",
          "debt_usd": "24629.50",
          "health": "1.76211",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "57750.00",
          "weighted_usd": "46200.00",
          "debt_usd": "29106.00",
          "health": "1.58730",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "22250.00",
          "weighted_usd": "17800.00",
          "debt_usd": "12927.25",
          "health": "1.37694",
          "uncovered_usd": "0.00",
          "price_warnings": []
        }
      ]
    },
    {
      "id": "drawdown",
      "name": "Correlated selloff",
      "rationale": "WETH \u221235%, WBTC \u221222%, USDC \u22121%.",
      "status": "Complete pricing",
      "positions": 240,
      "valued_positions": 240,
      "unpriced": 0,
      "eligible_count": 85,
      "known_debt_usd": "5130058.31",
      "eligible_debt_usd": "2374696.17",
      "eligible_debt_pct": "46.29",
      "hypothetical_capacity_usd": "4000000.00",
      "beyond_capacity_usd": "0.00",
      "shortfall_usd": "111611.69",
      "bands": {
        "Liquidation eligible": 85,
        "Watch": 35,
        "Healthy": 111,
        "Unlevered": 9,
        "Unpriced": 0
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 41,
          "unpriced": 0,
          "known_debt_usd": "1719586.94"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 25,
          "unpriced": 0,
          "known_debt_usd": "1448928.76"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 19,
          "unpriced": 0,
          "known_debt_usd": "1478870.56"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "482672.06"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "1950.00"
        },
        {
          "asset": "WBTC",
          "status": "Accepted",
          "mark_usd": "46800.00"
        },
        {
          "asset": "USDC",
          "status": "Accepted",
          "mark_usd": "0.99"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "15405.00",
          "weighted_usd": "12709.13",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31005.00",
          "weighted_usd": "25579.13",
          "debt_usd": "28097.69",
          "health": "0.91036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "54405.00",
          "weighted_usd": "44884.13",
          "debt_usd": "37371.21",
          "health": "1.20103",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "4290.00",
          "weighted_usd": "3539.25",
          "debt_usd": "4416.98",
          "health": "0.80128",
          "uncovered_usd": "470.18",
          "price_warnings": []
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "19695.00",
          "weighted_usd": "16248.38",
          "debt_usd": "13378.66",
          "health": "1.21450",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "49140.00",
          "weighted_usd": "40540.50",
          "debt_usd": "40864.82",
          "health": "0.99206",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6240.00",
          "weighted_usd": "5148.00",
          "debt_usd": "3944.16",
          "health": "1.30522",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "34905.00",
          "weighted_usd": "28796.63",
          "debt_usd": "23551.21",
          "health": "1.22272",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "47190.00",
          "weighted_usd": "38931.75",
          "debt_usd": "40177.57",
          "health": "0.96899",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "44850.00",
          "weighted_usd": "37001.25",
          "debt_usd": "45357.84",
          "health": "0.81576",
          "uncovered_usd": "4095.84",
          "price_warnings": []
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13845.00",
          "weighted_usd": "11422.13",
          "debt_usd": "12293.72",
          "health": "0.92910",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "34905.00",
          "weighted_usd": "28796.63",
          "debt_usd": "26900.48",
          "health": "1.07049",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "3705.00",
          "weighted_usd": "3056.63",
          "debt_usd": "2900.50",
          "health": "1.05383",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "31395.00",
          "weighted_usd": "25900.88",
          "debt_usd": "22521.81",
          "health": "1.15004",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "51480.00",
          "weighted_usd": "42471.00",
          "debt_usd": "49161.82",
          "health": "0.86390",
          "uncovered_usd": "1800.22",
          "price_warnings": []
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "7995.00",
          "weighted_usd": "6595.88",
          "debt_usd": "5077.81",
          "health": "1.29896",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "4290.00",
          "weighted_usd": "3539.25",
          "debt_usd": "4390.85",
          "health": "0.80605",
          "uncovered_usd": "444.05",
          "price_warnings": []
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "32175.00",
          "weighted_usd": "26544.38",
          "debt_usd": "30040.07",
          "health": "0.88363",
          "uncovered_usd": "439.07",
          "price_warnings": []
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "35490.00",
          "weighted_usd": "29279.25",
          "debt_usd": "37783.75",
          "health": "0.77492",
          "uncovered_usd": "5132.95",
          "price_warnings": []
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52065.00",
          "weighted_usd": "42953.63",
          "debt_usd": "56143.69",
          "health": "0.76507",
          "uncovered_usd": "8243.89",
          "price_warnings": []
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "29640.00",
          "weighted_usd": "24453.00",
          "debt_usd": "26634.96",
          "health": "0.91808",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "5655.00",
          "weighted_usd": "4665.38",
          "debt_usd": "4478.76",
          "health": "1.04167",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49920.00",
          "weighted_usd": "41184.00",
          "debt_usd": "35126.78",
          "health": "1.17244",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "27690.00",
          "weighted_usd": "22844.25",
          "debt_usd": "19610.91",
          "health": "1.16487",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45630.00",
          "weighted_usd": "37644.75",
          "debt_usd": "32733.56",
          "health": "1.15004",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49920.00",
          "weighted_usd": "41184.00",
          "debt_usd": "33225.98",
          "health": "1.23951",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "17355.00",
          "weighted_usd": "14317.88",
          "debt_usd": "12740.71",
          "health": "1.12379",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "51285.00",
          "weighted_usd": "42310.13",
          "debt_usd": "50615.93",
          "health": "0.83591",
          "uncovered_usd": "3433.73",
          "price_warnings": []
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "20865.00",
          "weighted_usd": "17213.63",
          "debt_usd": "22531.31",
          "health": "0.76399",
          "uncovered_usd": "3335.51",
          "price_warnings": []
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "4485.00",
          "weighted_usd": "3700.13",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "50700.00",
          "weighted_usd": "41827.50",
          "debt_usd": "34131.24",
          "health": "1.22549",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31200.00",
          "weighted_usd": "25740.00",
          "debt_usd": "31790.88",
          "health": "0.80967",
          "uncovered_usd": "3086.88",
          "price_warnings": []
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "3315.00",
          "weighted_usd": "2734.88",
          "debt_usd": "2130.68",
          "health": "1.28357",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "39585.00",
          "weighted_usd": "32657.63",
          "debt_usd": "43108.07",
          "health": "0.75758",
          "uncovered_usd": "6689.87",
          "price_warnings": []
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "24375.00",
          "weighted_usd": "20109.38",
          "debt_usd": "27249.75",
          "health": "0.73797",
          "uncovered_usd": "4824.75",
          "price_warnings": []
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "16185.00",
          "weighted_usd": "13352.63",
          "debt_usd": "16318.96",
          "health": "0.81823",
          "uncovered_usd": "1428.76",
          "price_warnings": []
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9555.00",
          "weighted_usd": "7882.88",
          "debt_usd": "6170.47",
          "health": "1.27752",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "21450.00",
          "weighted_usd": "17696.25",
          "debt_usd": "19307.97",
          "health": "0.91653",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "11115.00",
          "weighted_usd": "9169.88",
          "debt_usd": "8667.65",
          "health": "1.05794",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "18915.00",
          "weighted_usd": "15604.88",
          "debt_usd": "13684.28",
          "health": "1.14035",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "16380.00",
          "weighted_usd": "13513.50",
          "debt_usd": "17039.48",
          "health": "0.79307",
          "uncovered_usd": "1969.88",
          "price_warnings": []
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "7020.00",
          "weighted_usd": "5791.50",
          "debt_usd": "5239.08",
          "health": "1.10544",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "8970.00",
          "weighted_usd": "7400.25",
          "debt_usd": "7896.64",
          "health": "0.93714",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "22230.00",
          "weighted_usd": "18339.75",
          "debt_usd": "18723.47",
          "health": "0.97951",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "23205.00",
          "weighted_usd": "19144.13",
          "debt_usd": "19261.94",
          "health": "0.99388",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "16575.00",
          "weighted_usd": "13674.38",
          "debt_usd": "17822.97",
          "health": "0.76723",
          "uncovered_usd": "2573.97",
          "price_warnings": []
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "54405.00",
          "weighted_usd": "44884.13",
          "debt_usd": "42177.27",
          "health": "1.06418",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "25545.00",
          "weighted_usd": "21074.63",
          "debt_usd": "21321.04",
          "health": "0.98844",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "6435.00",
          "weighted_usd": "5308.88",
          "debt_usd": "6086.42",
          "health": "0.87225",
          "uncovered_usd": "166.22",
          "price_warnings": []
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "12675.00",
          "weighted_usd": "10456.88",
          "debt_usd": "10308.87",
          "health": "1.01436",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "48360.00",
          "weighted_usd": "39897.00",
          "debt_usd": "47360.81",
          "health": "0.84241",
          "uncovered_usd": "2869.61",
          "price_warnings": []
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "36660.00",
          "weighted_usd": "30244.50",
          "debt_usd": "24065.32",
          "health": "1.25677",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "3705.00",
          "weighted_usd": "3056.63",
          "debt_usd": "4062.96",
          "health": "0.75231",
          "uncovered_usd": "654.36",
          "price_warnings": []
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52260.00",
          "weighted_usd": "43114.50",
          "debt_usd": "48075.98",
          "health": "0.89680",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "14430.00",
          "weighted_usd": "11904.75",
          "debt_usd": "10637.35",
          "health": "1.11915",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "5265.00",
          "weighted_usd": "4343.63",
          "debt_usd": "5332.64",
          "health": "0.81454",
          "uncovered_usd": "488.84",
          "price_warnings": []
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "31005.00",
          "weighted_usd": "25579.13",
          "debt_usd": "22430.93",
          "health": "1.14035",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45045.00",
          "weighted_usd": "37162.13",
          "debt_usd": "31422.01",
          "health": "1.18268",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "12675.00",
          "weighted_usd": "10456.88",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "22620.00",
          "weighted_usd": "18661.50",
          "debt_usd": "19396.48",
          "health": "0.96211",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "26325.00",
          "weighted_usd": "21718.13",
          "debt_usd": "17200.76",
          "health": "1.26263",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "50310.00",
          "weighted_usd": "41505.75",
          "debt_usd": "45515.84",
          "health": "0.91190",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "14625.00",
          "weighted_usd": "12065.63",
          "debt_usd": "11783.48",
          "health": "1.02394",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "29640.00",
          "weighted_usd": "24453.00",
          "debt_usd": "31781.38",
          "health": "0.76941",
          "uncovered_usd": "4512.58",
          "price_warnings": []
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "22035.00",
          "weighted_usd": "18178.88",
          "debt_usd": "23056.41",
          "health": "0.78845",
          "uncovered_usd": "2784.21",
          "price_warnings": []
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "16185.00",
          "weighted_usd": "13352.63",
          "debt_usd": "16023.15",
          "health": "0.83333",
          "uncovered_usd": "1132.95",
          "price_warnings": []
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "33735.00",
          "weighted_usd": "27831.38",
          "debt_usd": "36223.61",
          "health": "0.76832",
          "uncovered_usd": "5187.41",
          "price_warnings": []
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "33540.00",
          "weighted_usd": "27670.50",
          "debt_usd": "24315.98",
          "health": "1.13796",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "16965.00",
          "weighted_usd": "13996.13",
          "debt_usd": "11343.32",
          "health": "1.23386",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "3510.00",
          "weighted_usd": "2895.75",
          "debt_usd": "3116.72",
          "health": "0.92910",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "47580.00",
          "weighted_usd": "39253.50",
          "debt_usd": "51379.81",
          "health": "0.76399",
          "uncovered_usd": "7606.21",
          "price_warnings": []
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "36270.00",
          "weighted_usd": "29922.75",
          "debt_usd": "33863.35",
          "health": "0.88363",
          "uncovered_usd": "494.95",
          "price_warnings": []
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "44460.00",
          "weighted_usd": "36679.50",
          "debt_usd": "48078.36",
          "health": "0.76291",
          "uncovered_usd": "7175.16",
          "price_warnings": []
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "40560.00",
          "weighted_usd": "33462.00",
          "debt_usd": "32679.50",
          "health": "1.02394",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28275.00",
          "weighted_usd": "23326.88",
          "debt_usd": "29930.18",
          "health": "0.77938",
          "uncovered_usd": "3917.18",
          "price_warnings": []
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13572.00",
          "weighted_usd": "10586.16",
          "debt_usd": "11541.42",
          "health": "0.91723",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "40716.00",
          "weighted_usd": "31758.48",
          "debt_usd": "32763.85",
          "health": "0.96931",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13104.00",
          "weighted_usd": "10221.12",
          "debt_usd": "10594.58",
          "health": "0.96475",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "42120.00",
          "weighted_usd": "32853.60",
          "debt_usd": "24431.22",
          "health": "1.34474",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "22464.00",
          "weighted_usd": "17521.92",
          "debt_usd": "15510.53",
          "health": "1.12968",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "38376.00",
          "weighted_usd": "29933.28",
          "debt_usd": "29127.38",
          "health": "1.02767",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28080.00",
          "weighted_usd": "21902.40",
          "debt_usd": "25660.80",
          "health": "0.85354",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "55224.00",
          "weighted_usd": "43074.72",
          "debt_usd": "46681.27",
          "health": "0.92274",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "11232.00",
          "weighted_usd": "8760.96",
          "debt_usd": "6115.82",
          "health": "1.43251",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "9360.00",
          "weighted_usd": "7300.80",
          "debt_usd": "7318.08",
          "health": "0.99764",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "32292.00",
          "weighted_usd": "25187.76",
          "debt_usd": "18730.60",
          "health": "1.34474",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28548.00",
          "weighted_usd": "22267.44",
          "debt_usd": "26378.35",
          "health": "0.84416",
          "uncovered_usd": "114.19",
          "price_warnings": []
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "26208.00",
          "weighted_usd": "20442.24",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "10296.00",
          "weighted_usd": "8030.88",
          "debt_usd": "9461.23",
          "health": "0.84882",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "22932.00",
          "weighted_usd": "17886.96",
          "debt_usd": "20577.94",
          "health": "0.86923",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "51948.00",
          "weighted_usd": "40519.44",
          "debt_usd": "33230.74",
          "health": "1.21934",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "12168.00",
          "weighted_usd": "9491.04",
          "debt_usd": "10656.36",
          "health": "0.89065",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "8424.00",
          "weighted_usd": "6570.72",
          "debt_usd": "6254.82",
          "health": "1.05051",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "19188.00",
          "weighted_usd": "14966.64",
          "debt_usd": "16024.93",
          "health": "0.93396",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "56160.00",
          "weighted_usd": "43804.80",
          "debt_usd": "34000.56",
          "health": "1.28836",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "57564.00",
          "weighted_usd": "44899.92",
          "debt_usd": "43471.89",
          "health": "1.03285",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "41184.00",
          "weighted_usd": "32123.52",
          "debt_usd": "36119.95",
          "health": "0.88936",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "25272.00",
          "weighted_usd": "19712.16",
          "debt_usd": "15973.85",
          "health": "1.23403",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "55224.00",
          "weighted_usd": "43074.72",
          "debt_usd": "46751.36",
          "health": "0.92136",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "6552.00",
          "weighted_usd": "5110.56",
          "debt_usd": "3417.88",
          "health": "1.49524",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "26208.00",
          "weighted_usd": "20442.24",
          "debt_usd": "15301.44",
          "health": "1.33597",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "45396.00",
          "weighted_usd": "35408.88",
          "debt_usd": "25236.68",
          "health": "1.40307",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "31356.00",
          "weighted_usd": "24457.68",
          "debt_usd": "21013.34",
          "health": "1.16391",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13572.00",
          "weighted_usd": "10586.16",
          "debt_usd": "11024.64",
          "health": "0.96023",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "28080.00",
          "weighted_usd": "21902.40",
          "debt_usd": "19851.48",
          "health": "1.10331",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "18720.00",
          "weighted_usd": "14601.60",
          "debt_usd": "12165.12",
          "health": "1.20028",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "50544.00",
          "weighted_usd": "39424.32",
          "debt_usd": "40159.15",
          "health": "0.98170",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "50076.00",
          "weighted_usd": "39059.28",
          "debt_usd": "31842.56",
          "health": "1.22664",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "39780.00",
          "weighted_usd": "31028.40",
          "debt_usd": "33121.44",
          "health": "0.93681",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "53352.00",
          "weighted_usd": "41614.56",
          "debt_usd": "49364.96",
          "health": "0.84300",
          "uncovered_usd": "281.12",
          "price_warnings": []
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8892.00",
          "weighted_usd": "6935.76",
          "debt_usd": "5146.42",
          "health": "1.34769",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "23868.00",
          "weighted_usd": "18617.04",
          "debt_usd": "19660.81",
          "health": "0.94691",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "28548.00",
          "weighted_usd": "22267.44",
          "debt_usd": "14892.17",
          "health": "1.49524",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "45864.00",
          "weighted_usd": "35773.92",
          "debt_usd": "31725.54",
          "health": "1.12761",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "5148.00",
          "weighted_usd": "4015.44",
          "debt_usd": "4057.61",
          "health": "0.98961",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28548.00",
          "weighted_usd": "22267.44",
          "debt_usd": "24131.84",
          "health": "0.92274",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "36972.00",
          "weighted_usd": "28838.16",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "47736.00",
          "weighted_usd": "37234.08",
          "debt_usd": "34716.92",
          "health": "1.07251",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "39312.00",
          "weighted_usd": "30663.36",
          "debt_usd": "29189.16",
          "health": "1.05051",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "16216.20",
          "health": "1.12554",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "56628.00",
          "weighted_usd": "44169.84",
          "debt_usd": "33493.28",
          "health": "1.31877",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "52884.00",
          "weighted_usd": "41249.52",
          "debt_usd": "27855.63",
          "health": "1.48083",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "19656.00",
          "weighted_usd": "15331.68",
          "debt_usd": "15318.07",
          "health": "1.00089",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "16380.00",
          "weighted_usd": "12776.40",
          "debt_usd": "11954.25",
          "health": "1.06877",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "43056.00",
          "weighted_usd": "33583.68",
          "debt_usd": "22460.33",
          "health": "1.49524",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "46332.00",
          "weighted_usd": "36138.96",
          "debt_usd": "41811.07",
          "health": "0.86434",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "58500.00",
          "weighted_usd": "45630.00",
          "debt_usd": "50638.50",
          "health": "0.90109",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "47736.00",
          "weighted_usd": "37234.08",
          "debt_usd": "41926.90",
          "health": "0.88807",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "56160.00",
          "weighted_usd": "43804.80",
          "debt_usd": "42411.60",
          "health": "1.03285",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "12636.00",
          "weighted_usd": "9856.08",
          "debt_usd": "7217.10",
          "health": "1.36566",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "6552.00",
          "weighted_usd": "5110.56",
          "debt_usd": "4083.16",
          "health": "1.25162",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "6552.00",
          "weighted_usd": "5110.56",
          "debt_usd": "4632.01",
          "health": "1.10331",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "27612.00",
          "weighted_usd": "21537.36",
          "debt_usd": "22709.81",
          "health": "0.94837",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "49140.00",
          "weighted_usd": "38329.20",
          "debt_usd": "36735.93",
          "health": "1.04337",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "56628.00",
          "weighted_usd": "44169.84",
          "debt_usd": "39458.83",
          "health": "1.11939",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "18252.00",
          "weighted_usd": "14236.56",
          "debt_usd": "14131.26",
          "health": "1.00745",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "7488.00",
          "weighted_usd": "5840.64",
          "debt_usd": "4409.86",
          "health": "1.32445",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "51948.00",
          "weighted_usd": "40519.44",
          "debt_usd": "27230.74",
          "health": "1.48800",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "24804.00",
          "weighted_usd": "19347.12",
          "debt_usd": "21061.46",
          "health": "0.91860",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "18252.00",
          "weighted_usd": "14236.56",
          "debt_usd": "9776.05",
          "health": "1.45627",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "8385.00",
          "weighted_usd": "6812.33",
          "debt_usd": "3981.51",
          "health": "1.71099",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "21528.00",
          "weighted_usd": "17002.44",
          "debt_usd": "19445.18",
          "health": "0.87438",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "38415.00",
          "weighted_usd": "30955.28",
          "debt_usd": "30545.26",
          "health": "1.01342",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "48399.00",
          "weighted_usd": "38707.70",
          "debt_usd": "46176.08",
          "health": "0.83826",
          "uncovered_usd": "1649.00",
          "price_warnings": []
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31200.00",
          "weighted_usd": "25108.20",
          "debt_usd": "30021.95",
          "health": "0.83633",
          "uncovered_usd": "1317.95",
          "price_warnings": []
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "51207.00",
          "weighted_usd": "41529.74",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52572.00",
          "weighted_usd": "42234.66",
          "debt_usd": "20407.92",
          "health": "2.06952",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "25935.00",
          "weighted_usd": "20975.18",
          "debt_usd": "16672.50",
          "health": "1.25807",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "32877.00",
          "weighted_usd": "25986.29",
          "debt_usd": "30997.89",
          "health": "0.83832",
          "uncovered_usd": "751.05",
          "price_warnings": []
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "47268.00",
          "weighted_usd": "38659.14",
          "debt_usd": "28118.22",
          "health": "1.37488",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "19500.00",
          "weighted_usd": "15982.20",
          "debt_usd": "13644.54",
          "health": "1.17133",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "25974.00",
          "weighted_usd": "20838.87",
          "debt_usd": "20037.40",
          "health": "1.04000",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "40950.00",
          "weighted_usd": "32625.45",
          "debt_usd": "28588.03",
          "health": "1.14123",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "20046.00",
          "weighted_usd": "16074.63",
          "debt_usd": "11558.05",
          "health": "1.39077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "29718.00",
          "weighted_usd": "23969.79",
          "debt_usd": "30829.19",
          "health": "0.77750",
          "uncovered_usd": "3488.63",
          "price_warnings": []
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "39897.00",
          "weighted_usd": "31672.49",
          "debt_usd": "39457.64",
          "health": "0.80270",
          "uncovered_usd": "2752.40",
          "price_warnings": []
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "60450.00",
          "weighted_usd": "48712.95",
          "debt_usd": "27630.72",
          "health": "1.76300",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52689.00",
          "weighted_usd": "42246.95",
          "debt_usd": "35015.96",
          "health": "1.20651",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "46332.00",
          "weighted_usd": "37086.66",
          "debt_usd": "23882.04",
          "health": "1.55291",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39351.00",
          "weighted_usd": "31790.66",
          "debt_usd": "24305.59",
          "health": "1.30796",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28782.00",
          "weighted_usd": "22713.21",
          "debt_usd": "27105.41",
          "health": "0.83796",
          "uncovered_usd": "625.97",
          "price_warnings": []
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "18057.00",
          "weighted_usd": "14286.29",
          "debt_usd": "16070.08",
          "health": "0.88900",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28197.00",
          "weighted_usd": "22335.89",
          "debt_usd": "18078.45",
          "health": "1.23550",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "34710.00",
          "weighted_usd": "27688.05",
          "debt_usd": "18876.00",
          "health": "1.46684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "38805.00",
          "weighted_usd": "31277.03",
          "debt_usd": "16847.03",
          "health": "1.85653",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "22737.00",
          "weighted_usd": "18252.59",
          "debt_usd": "21768.62",
          "health": "0.83848",
          "uncovered_usd": "850.58",
          "price_warnings": []
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28509.00",
          "weighted_usd": "22509.05",
          "debt_usd": "18821.78",
          "health": "1.19590",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "46215.00",
          "weighted_usd": "36969.08",
          "debt_usd": "29117.88",
          "health": "1.26963",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "45825.00",
          "weighted_usd": "37173.83",
          "debt_usd": "22699.17",
          "health": "1.63767",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "27495.00",
          "weighted_usd": "21735.68",
          "debt_usd": "16549.65",
          "health": "1.31336",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "36660.00",
          "weighted_usd": "30033.90",
          "debt_usd": "16791.84",
          "health": "1.78860",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "43719.00",
          "weighted_usd": "35373.20",
          "debt_usd": "41360.22",
          "health": "0.85525",
          "uncovered_usd": "1138.74",
          "price_warnings": []
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59046.00",
          "weighted_usd": "47723.13",
          "debt_usd": "29849.82",
          "health": "1.59877",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39429.00",
          "weighted_usd": "31307.45",
          "debt_usd": "16684.59",
          "health": "1.87643",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "14040.00",
          "weighted_usd": "11267.10",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29523.00",
          "weighted_usd": "23387.72",
          "debt_usd": "18209.96",
          "health": "1.28434",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "20982.00",
          "weighted_usd": "16910.01",
          "debt_usd": "11310.00",
          "health": "1.49514",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "42003.00",
          "weighted_usd": "34526.12",
          "debt_usd": "41246.17",
          "health": "0.83707",
          "uncovered_usd": "2603.41",
          "price_warnings": []
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "35919.00",
          "weighted_usd": "29254.10",
          "debt_usd": "20985.12",
          "health": "1.39404",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "30381.00",
          "weighted_usd": "24179.81",
          "debt_usd": "27164.21",
          "health": "0.89013",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28938.00",
          "weighted_usd": "23115.69",
          "debt_usd": "18735.21",
          "health": "1.23381",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "21021.00",
          "weighted_usd": "16773.71",
          "debt_usd": "14029.98",
          "health": "1.19556",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "44499.00",
          "weighted_usd": "36016.70",
          "debt_usd": "23226.45",
          "health": "1.55068",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "15483.00",
          "weighted_usd": "12541.82",
          "debt_usd": "14768.33",
          "health": "0.84924",
          "uncovered_usd": "523.97",
          "price_warnings": []
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "33306.00",
          "weighted_usd": "27330.03",
          "debt_usd": "31733.86",
          "health": "0.86123",
          "uncovered_usd": "1092.34",
          "price_warnings": []
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "34281.00",
          "weighted_usd": "27607.91",
          "debt_usd": "31660.79",
          "health": "0.87199",
          "uncovered_usd": "122.27",
          "price_warnings": []
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "44694.00",
          "weighted_usd": "35966.97",
          "debt_usd": "21703.50",
          "health": "1.65720",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "46098.00",
          "weighted_usd": "37167.39",
          "debt_usd": "28056.60",
          "health": "1.32473",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "20319.00",
          "weighted_usd": "16489.40",
          "debt_usd": "18112.25",
          "health": "0.91040",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "41145.00",
          "weighted_usd": "33839.33",
          "debt_usd": "27346.61",
          "health": "1.23742",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52182.00",
          "weighted_usd": "42334.11",
          "debt_usd": "24418.29",
          "health": "1.73370",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "22230.00",
          "weighted_usd": "17707.95",
          "debt_usd": "13329.36",
          "health": "1.32849",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "42705.00",
          "weighted_usd": "34178.63",
          "debt_usd": "30969.97",
          "health": "1.10361",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "47151.00",
          "weighted_usd": "37804.46",
          "debt_usd": "33343.60",
          "health": "1.13378",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28704.00",
          "weighted_usd": "22564.62",
          "debt_usd": "13488.93",
          "health": "1.67283",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "26091.00",
          "weighted_usd": "21272.36",
          "debt_usd": "26704.16",
          "health": "0.79659",
          "uncovered_usd": "2700.44",
          "price_warnings": []
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "43290.00",
          "weighted_usd": "35293.05",
          "debt_usd": "23702.64",
          "health": "1.48899",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39117.00",
          "weighted_usd": "31660.79",
          "debt_usd": "19533.15",
          "health": "1.62087",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "49179.00",
          "weighted_usd": "39351.20",
          "debt_usd": "34142.53",
          "health": "1.15256",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "30147.00",
          "weighted_usd": "24365.84",
          "debt_usd": "31222.13",
          "health": "0.78040",
          "uncovered_usd": "3486.89",
          "price_warnings": []
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "26754.00",
          "weighted_usd": "21692.97",
          "debt_usd": "10900.50",
          "health": "1.99009",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30732.00",
          "weighted_usd": "24216.66",
          "debt_usd": "12835.68",
          "health": "1.88667",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "27417.00",
          "weighted_usd": "22429.49",
          "debt_usd": "13036.92",
          "health": "1.72046",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "41691.00",
          "weighted_usd": "33194.66",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52026.00",
          "weighted_usd": "42352.83",
          "debt_usd": "51017.47",
          "health": "0.83016",
          "uncovered_usd": "3153.55",
          "price_warnings": []
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "26482.50",
          "weighted_usd": "21186.00",
          "debt_usd": "8954.56",
          "health": "2.36594",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "12622.50",
          "weighted_usd": "10098.00",
          "debt_usd": "5260.91",
          "health": "1.91944",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "52470.00",
          "weighted_usd": "41976.00",
          "debt_usd": "16742.70",
          "health": "2.50712",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "23512.50",
          "weighted_usd": "18810.00",
          "debt_usd": "12078.30",
          "health": "1.55734",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "34650.00",
          "weighted_usd": "27720.00",
          "debt_usd": "16188.90",
          "health": "1.71228",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "47767.50",
          "weighted_usd": "38214.00",
          "debt_usd": "23973.50",
          "health": "1.59401",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "13365.00",
          "weighted_usd": "10692.00",
          "debt_usd": "3887.33",
          "health": "2.75048",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8662.50",
          "weighted_usd": "6930.00",
          "debt_usd": "3293.06",
          "health": "2.10442",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "47520.00",
          "weighted_usd": "38016.00",
          "debt_usd": "15225.60",
          "health": "2.49685",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8662.50",
          "weighted_usd": "6930.00",
          "debt_usd": "3173.63",
          "health": "2.18362",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61627.50",
          "weighted_usd": "49302.00",
          "debt_usd": "33454.40",
          "health": "1.47371",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35145.00",
          "weighted_usd": "28116.00",
          "debt_usd": "12068.23",
          "health": "2.32975",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "60637.50",
          "weighted_usd": "48510.00",
          "debt_usd": "24604.13",
          "health": "1.97162",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "15840.00",
          "weighted_usd": "12672.00",
          "debt_usd": "6884.80",
          "health": "1.84058",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "7920.00",
          "weighted_usd": "6336.00",
          "debt_usd": "2758.08",
          "health": "2.29725",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "41085.00",
          "weighted_usd": "32868.00",
          "debt_usd": "14048.58",
          "health": "2.33960",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "62865.00",
          "weighted_usd": "50292.00",
          "debt_usd": "35364.42",
          "health": "1.42211",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "60637.50",
          "weighted_usd": "48510.00",
          "debt_usd": "20662.69",
          "health": "2.34771",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "50737.50",
          "weighted_usd": "40590.00",
          "debt_usd": "19987.50",
          "health": "2.03077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "28462.50",
          "weighted_usd": "22770.00",
          "debt_usd": "10502.38",
          "health": "2.16808",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24007.50",
          "weighted_usd": "19206.00",
          "debt_usd": "6714.83",
          "health": "2.86024",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48757.50",
          "weighted_usd": "39006.00",
          "debt_usd": "17670.90",
          "health": "2.20736",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24502.50",
          "weighted_usd": "19602.00",
          "debt_usd": "13204.62",
          "health": "1.48448",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "42075.00",
          "weighted_usd": "33660.00",
          "debt_usd": "15110.88",
          "health": "2.22753",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24750.00",
          "weighted_usd": "19800.00",
          "debt_usd": "10676.25",
          "health": "1.85458",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24255.00",
          "weighted_usd": "19404.00",
          "debt_usd": "6736.28",
          "health": "2.88052",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "52965.00",
          "weighted_usd": "42372.00",
          "debt_usd": "20273.82",
          "health": "2.08999",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unlevered",
          "collateral_usd": "21532.50",
          "weighted_usd": "17226.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "38610.00",
          "weighted_usd": "30888.00",
          "debt_usd": "12624.30",
          "health": "2.44671",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "52470.00",
          "weighted_usd": "41976.00",
          "debt_usd": "20118.80",
          "health": "2.08641",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "10642.50",
          "weighted_usd": "8514.00",
          "debt_usd": "4492.96",
          "health": "1.89496",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "31680.00",
          "weighted_usd": "25344.00",
          "debt_usd": "17721.60",
          "health": "1.43012",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53707.50",
          "weighted_usd": "42966.00",
          "debt_usd": "19211.01",
          "health": "2.23653",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "57172.50",
          "weighted_usd": "45738.00",
          "debt_usd": "18918.90",
          "health": "2.41758",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "22027.50",
          "weighted_usd": "17622.00",
          "debt_usd": "10083.26",
          "health": "1.74765",
          "uncovered_usd": "0.00",
          "price_warnings": []
        }
      ]
    },
    {
      "id": "depeg",
      "name": "Stablecoin depeg",
      "rationale": "USDC \u221215%; each asset is repriced on both sides of the book.",
      "status": "Complete pricing",
      "positions": 240,
      "valued_positions": 240,
      "unpriced": 0,
      "eligible_count": 4,
      "known_debt_usd": "5011880.94",
      "eligible_debt_usd": "127878.25",
      "eligible_debt_pct": "2.55",
      "hypothetical_capacity_usd": "4000000.00",
      "beyond_capacity_usd": "0.00",
      "shortfall_usd": "0.00",
      "bands": {
        "Liquidation eligible": 4,
        "Watch": 9,
        "Healthy": 218,
        "Unlevered": 9,
        "Unpriced": 0
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1476413.03"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1244029.74"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "1628499.90"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 4,
          "unpriced": 0,
          "known_debt_usd": "662938.28"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "2850.00"
        },
        {
          "asset": "WBTC",
          "status": "Accepted",
          "mark_usd": "60000.00"
        },
        {
          "asset": "USDC",
          "status": "Accepted",
          "mark_usd": "0.85"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "22515.00",
          "weighted_usd": "18574.88",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45315.00",
          "weighted_usd": "37384.88",
          "debt_usd": "24124.28",
          "health": "1.54968",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "79515.00",
          "weighted_usd": "65599.88",
          "debt_usd": "32086.40",
          "health": "2.04448",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6270.00",
          "weighted_usd": "5172.75",
          "debt_usd": "3792.36",
          "health": "1.36399",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "28785.00",
          "weighted_usd": "23747.63",
          "debt_usd": "11486.73",
          "health": "2.06740",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "71820.00",
          "weighted_usd": "59251.50",
          "debt_usd": "35085.96",
          "health": "1.68875",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9120.00",
          "weighted_usd": "7524.00",
          "debt_usd": "3386.40",
          "health": "2.22183",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51015.00",
          "weighted_usd": "42087.38",
          "debt_usd": "20220.74",
          "health": "2.08140",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "68970.00",
          "weighted_usd": "56900.25",
          "debt_usd": "34495.89",
          "health": "1.64948",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "65550.00",
          "weighted_usd": "54078.75",
          "debt_usd": "38943.60",
          "health": "1.38864",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "20235.00",
          "weighted_usd": "16693.88",
          "debt_usd": "10555.22",
          "health": "1.58158",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51015.00",
          "weighted_usd": "42087.38",
          "debt_usd": "23096.37",
          "health": "1.82225",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5415.00",
          "weighted_usd": "4467.38",
          "debt_usd": "2490.33",
          "health": "1.79389",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45885.00",
          "weighted_usd": "37855.13",
          "debt_usd": "19336.91",
          "health": "1.95766",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "75240.00",
          "weighted_usd": "62073.00",
          "debt_usd": "42209.64",
          "health": "1.47059",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "11685.00",
          "weighted_usd": "9640.13",
          "debt_usd": "4359.74",
          "health": "2.21117",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6270.00",
          "weighted_usd": "5172.75",
          "debt_usd": "3769.92",
          "health": "1.37211",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "47025.00",
          "weighted_usd": "38795.63",
          "debt_usd": "25791.98",
          "health": "1.50417",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51870.00",
          "weighted_usd": "42792.75",
          "debt_usd": "32440.59",
          "health": "1.31911",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76095.00",
          "weighted_usd": "62778.38",
          "debt_usd": "48204.18",
          "health": "1.30234",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "43320.00",
          "weighted_usd": "35739.00",
          "debt_usd": "22868.40",
          "health": "1.56281",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "8265.00",
          "weighted_usd": "6818.63",
          "debt_usd": "3845.40",
          "health": "1.77319",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "72960.00",
          "weighted_usd": "60192.00",
          "debt_usd": "30159.36",
          "health": "1.99580",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "40470.00",
          "weighted_usd": "33387.75",
          "debt_usd": "16837.65",
          "health": "1.98292",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "66690.00",
          "weighted_usd": "55019.25",
          "debt_usd": "28104.57",
          "health": "1.95766",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "72960.00",
          "weighted_usd": "60192.00",
          "debt_usd": "28527.36",
          "health": "2.10997",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "25365.00",
          "weighted_usd": "20926.13",
          "debt_usd": "10938.99",
          "health": "1.91299",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "74955.00",
          "weighted_usd": "61837.88",
          "debt_usd": "43458.12",
          "health": "1.42293",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "30495.00",
          "weighted_usd": "25158.38",
          "debt_usd": "19345.07",
          "health": "1.30051",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "6555.00",
          "weighted_usd": "5407.88",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "74100.00",
          "weighted_usd": "61132.50",
          "debt_usd": "29304.60",
          "health": "2.08611",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45600.00",
          "weighted_usd": "37620.00",
          "debt_usd": "27295.20",
          "health": "1.37826",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "4845.00",
          "weighted_usd": "3997.13",
          "debt_usd": "1829.37",
          "health": "2.18497",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "57855.00",
          "weighted_usd": "47730.38",
          "debt_usd": "37011.98",
          "health": "1.28959",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "35625.00",
          "weighted_usd": "29390.63",
          "debt_usd": "23396.25",
          "health": "1.25621",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "23655.00",
          "weighted_usd": "19515.38",
          "debt_usd": "14011.23",
          "health": "1.39284",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "13965.00",
          "weighted_usd": "11521.13",
          "debt_usd": "5297.88",
          "health": "2.17467",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "31350.00",
          "weighted_usd": "25863.75",
          "debt_usd": "16577.55",
          "health": "1.56017",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "16245.00",
          "weighted_usd": "13402.13",
          "debt_usd": "7441.92",
          "health": "1.80090",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "27645.00",
          "weighted_usd": "22807.13",
          "debt_usd": "11749.13",
          "health": "1.94118",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "23940.00",
          "weighted_usd": "19750.50",
          "debt_usd": "14629.86",
          "health": "1.35001",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "10260.00",
          "weighted_usd": "8464.50",
          "debt_usd": "4498.20",
          "health": "1.88175",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "13110.00",
          "weighted_usd": "10815.75",
          "debt_usd": "6779.94",
          "health": "1.59526",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "32490.00",
          "weighted_usd": "26804.25",
          "debt_usd": "16075.71",
          "health": "1.66738",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "33915.00",
          "weighted_usd": "27979.88",
          "debt_usd": "16538.03",
          "health": "1.69185",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "24225.00",
          "weighted_usd": "19985.63",
          "debt_usd": "15302.55",
          "health": "1.30603",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "79515.00",
          "weighted_usd": "65599.88",
          "debt_usd": "36212.81",
          "health": "1.81151",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "37335.00",
          "weighted_usd": "30801.38",
          "debt_usd": "18305.94",
          "health": "1.68259",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9405.00",
          "weighted_usd": "7759.13",
          "debt_usd": "5225.72",
          "health": "1.48480",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "18525.00",
          "weighted_usd": "15283.13",
          "debt_usd": "8851.05",
          "health": "1.72670",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "70680.00",
          "weighted_usd": "58311.00",
          "debt_usd": "40663.32",
          "health": "1.43400",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53580.00",
          "weighted_usd": "44203.50",
          "debt_usd": "20662.14",
          "health": "2.13935",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5415.00",
          "weighted_usd": "4467.38",
          "debt_usd": "3488.40",
          "health": "1.28064",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76380.00",
          "weighted_usd": "63013.50",
          "debt_usd": "41277.36",
          "health": "1.52659",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "21090.00",
          "weighted_usd": "17399.25",
          "debt_usd": "9133.08",
          "health": "1.90508",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "7695.00",
          "weighted_usd": "6348.38",
          "debt_usd": "4578.53",
          "health": "1.38655",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45315.00",
          "weighted_usd": "37384.88",
          "debt_usd": "19258.88",
          "health": "1.94118",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "65835.00",
          "weighted_usd": "54313.88",
          "debt_usd": "26978.49",
          "health": "2.01323",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "18525.00",
          "weighted_usd": "15283.13",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "33060.00",
          "weighted_usd": "27274.50",
          "debt_usd": "16653.54",
          "health": "1.63776",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "38475.00",
          "weighted_usd": "31741.88",
          "debt_usd": "14768.33",
          "health": "2.14932",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "73530.00",
          "weighted_usd": "60662.25",
          "debt_usd": "39079.26",
          "health": "1.55229",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "21375.00",
          "weighted_usd": "17634.38",
          "debt_usd": "10117.13",
          "health": "1.74302",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "43320.00",
          "weighted_usd": "35739.00",
          "debt_usd": "27287.04",
          "health": "1.30974",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "32205.00",
          "weighted_usd": "26569.13",
          "debt_usd": "19795.91",
          "health": "1.34215",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "23655.00",
          "weighted_usd": "19515.38",
          "debt_usd": "13757.25",
          "health": "1.41855",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49305.00",
          "weighted_usd": "40676.63",
          "debt_usd": "31101.08",
          "health": "1.30788",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49020.00",
          "weighted_usd": "40441.50",
          "debt_usd": "20877.36",
          "health": "1.93710",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "24795.00",
          "weighted_usd": "20455.88",
          "debt_usd": "9739.22",
          "health": "2.10036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5130.00",
          "weighted_usd": "4232.25",
          "debt_usd": "2675.97",
          "health": "1.58158",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "69540.00",
          "weighted_usd": "57370.50",
          "debt_usd": "44113.98",
          "health": "1.30051",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53010.00",
          "weighted_usd": "43733.25",
          "debt_usd": "29074.59",
          "health": "1.50417",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "64980.00",
          "weighted_usd": "53608.50",
          "debt_usd": "41279.40",
          "health": "1.29867",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "59280.00",
          "weighted_usd": "48906.00",
          "debt_usd": "28058.16",
          "health": "1.74302",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "41325.00",
          "weighted_usd": "34093.13",
          "debt_usd": "25697.63",
          "health": "1.32670",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "9909.30",
          "health": "1.36962",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "52200.00",
          "weighted_usd": "40716.00",
          "debt_usd": "28130.58",
          "health": "1.44739",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "16800.00",
          "weighted_usd": "13104.00",
          "debt_usd": "9096.36",
          "health": "1.44058",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "54000.00",
          "weighted_usd": "42120.00",
          "debt_usd": "20976.30",
          "health": "2.00798",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "28800.00",
          "weighted_usd": "22464.00",
          "debt_usd": "13317.12",
          "health": "1.68685",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "49200.00",
          "weighted_usd": "38376.00",
          "debt_usd": "25008.36",
          "health": "1.53453",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "22032.00",
          "health": "1.27451",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "40079.88",
          "health": "1.37785",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "14400.00",
          "weighted_usd": "11232.00",
          "debt_usd": "5250.96",
          "health": "2.13904",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "12000.00",
          "weighted_usd": "9360.00",
          "debt_usd": "6283.20",
          "health": "1.48969",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "41400.00",
          "weighted_usd": "32292.00",
          "debt_usd": "16081.83",
          "health": "2.00798",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "22648.08",
          "health": "1.26050",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "13200.00",
          "weighted_usd": "10296.00",
          "debt_usd": "8123.28",
          "health": "1.26747",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "29400.00",
          "weighted_usd": "22932.00",
          "debt_usd": "17667.93",
          "health": "1.29794",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "28531.44",
          "health": "1.82073",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "15600.00",
          "weighted_usd": "12168.00",
          "debt_usd": "9149.40",
          "health": "1.32992",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "10800.00",
          "weighted_usd": "8424.00",
          "debt_usd": "5370.30",
          "health": "1.56863",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24600.00",
          "weighted_usd": "19188.00",
          "debt_usd": "13758.78",
          "health": "1.39460",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "29192.40",
          "health": "1.92379",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "73800.00",
          "weighted_usd": "57564.00",
          "debt_usd": "37324.35",
          "health": "1.54226",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "52800.00",
          "weighted_usd": "41184.00",
          "debt_usd": "31012.08",
          "health": "1.32800",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "32400.00",
          "weighted_usd": "25272.00",
          "debt_usd": "13714.92",
          "health": "1.84266",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "40140.06",
          "health": "1.37578",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "2934.54",
          "health": "2.23272",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "13137.60",
          "health": "1.99488",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58200.00",
          "weighted_usd": "45396.00",
          "debt_usd": "21667.86",
          "health": "2.09508",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "40200.00",
          "weighted_usd": "31356.00",
          "debt_usd": "18041.76",
          "health": "1.73797",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "9465.60",
          "health": "1.43382",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "17044.20",
          "health": "1.64748",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24000.00",
          "weighted_usd": "18720.00",
          "debt_usd": "10444.80",
          "health": "1.79228",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "64800.00",
          "weighted_usd": "50544.00",
          "debt_usd": "34480.08",
          "health": "1.46589",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "64200.00",
          "weighted_usd": "50076.00",
          "debt_usd": "27339.57",
          "health": "1.83163",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "51000.00",
          "weighted_usd": "39780.00",
          "debt_usd": "28437.60",
          "health": "1.39885",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "68400.00",
          "weighted_usd": "53352.00",
          "debt_usd": "42384.06",
          "health": "1.25878",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "11400.00",
          "weighted_usd": "8892.00",
          "debt_usd": "4418.64",
          "health": "2.01238",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30600.00",
          "weighted_usd": "23868.00",
          "debt_usd": "16880.49",
          "health": "1.41394",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "12786.21",
          "health": "2.23272",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58800.00",
          "weighted_usd": "45864.00",
          "debt_usd": "27239.10",
          "health": "1.68376",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "6600.00",
          "weighted_usd": "5148.00",
          "debt_usd": "3483.81",
          "health": "1.47769",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "20719.26",
          "health": "1.37785",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "47400.00",
          "weighted_usd": "36972.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "29807.46",
          "health": "1.60148",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "50400.00",
          "weighted_usd": "39312.00",
          "debt_usd": "25061.40",
          "health": "1.56863",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30000.00",
          "weighted_usd": "23400.00",
          "debt_usd": "13923.00",
          "health": "1.68067",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "28756.86",
          "health": "1.96920",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "67800.00",
          "weighted_usd": "52884.00",
          "debt_usd": "23916.45",
          "health": "2.21120",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "25200.00",
          "weighted_usd": "19656.00",
          "debt_usd": "13151.88",
          "health": "1.49454",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "21000.00",
          "weighted_usd": "16380.00",
          "debt_usd": "10263.75",
          "health": "1.59591",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "55200.00",
          "weighted_usd": "43056.00",
          "debt_usd": "19284.12",
          "health": "2.23272",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "59400.00",
          "weighted_usd": "46332.00",
          "debt_usd": "35898.39",
          "health": "1.29064",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "75000.00",
          "weighted_usd": "58500.00",
          "debt_usd": "43477.50",
          "health": "1.34552",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "35997.84",
          "health": "1.32608",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "36414.00",
          "health": "1.54226",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "16200.00",
          "weighted_usd": "12636.00",
          "debt_usd": "6196.50",
          "health": "2.03922",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "3505.74",
          "health": "1.86893",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "3976.98",
          "health": "1.64748",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "35400.00",
          "weighted_usd": "27612.00",
          "debt_usd": "19498.32",
          "health": "1.41612",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "63000.00",
          "weighted_usd": "49140.00",
          "debt_usd": "31540.95",
          "health": "1.55797",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "33878.79",
          "health": "1.67149",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "12132.90",
          "health": "1.50434",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "9600.00",
          "weighted_usd": "7488.00",
          "debt_usd": "3786.24",
          "health": "1.97769",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "23379.93",
          "health": "2.22191",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "31800.00",
          "weighted_usd": "24804.00",
          "debt_usd": "18083.07",
          "health": "1.37167",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "8393.58",
          "health": "2.17452",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "11835.00",
          "weighted_usd": "9628.88",
          "debt_usd": "5819.13",
          "health": "1.65469",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28440.00",
          "weighted_usd": "22491.00",
          "debt_usd": "16695.36",
          "health": "1.34714",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53205.00",
          "weighted_usd": "42949.13",
          "debt_usd": "26225.73",
          "health": "1.63767",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "65865.00",
          "weighted_usd": "52772.63",
          "debt_usd": "39646.13",
          "health": "1.33109",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "43080.00",
          "weighted_usd": "34731.00",
          "debt_usd": "25776.42",
          "health": "1.34739",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "71985.00",
          "weighted_usd": "58469.63",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "72300.00",
          "weighted_usd": "58189.50",
          "debt_usd": "29826.96",
          "health": "1.95090",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "36225.00",
          "weighted_usd": "29345.63",
          "debt_usd": "24367.50",
          "health": "1.20429",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "43515.00",
          "weighted_usd": "34441.88",
          "debt_usd": "26614.35",
          "health": "1.29411",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "67740.00",
          "weighted_usd": "55453.50",
          "debt_usd": "41095.86",
          "health": "1.34937",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28080.00",
          "weighted_usd": "23031.00",
          "debt_usd": "19942.02",
          "health": "1.15490",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "35610.00",
          "weighted_usd": "28622.25",
          "debt_usd": "17203.83",
          "health": "1.66371",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55230.00",
          "weighted_usd": "44079.75",
          "debt_usd": "24545.28",
          "health": "1.79585",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "27450.00",
          "weighted_usd": "22052.25",
          "debt_usd": "9923.58",
          "health": "2.22221",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "41250.00",
          "weighted_usd": "33329.25",
          "debt_usd": "26469.51",
          "health": "1.25916",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53355.00",
          "weighted_usd": "42424.88",
          "debt_usd": "33877.77",
          "health": "1.25229",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "83730.00",
          "weighted_usd": "67592.25",
          "debt_usd": "40383.36",
          "health": "1.67376",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "72135.00",
          "weighted_usd": "57945.38",
          "debt_usd": "51177.17",
          "health": "1.13225",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63180.00",
          "weighted_usd": "50665.50",
          "debt_usd": "34904.52",
          "health": "1.45155",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "54825.00",
          "weighted_usd": "44366.63",
          "debt_usd": "20868.44",
          "health": "2.12602",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37950.00",
          "weighted_usd": "29985.75",
          "debt_usd": "23272.32",
          "health": "1.28847",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "23955.00",
          "weighted_usd": "18979.88",
          "debt_usd": "13797.54",
          "health": "1.37560",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "37515.00",
          "weighted_usd": "29761.88",
          "debt_usd": "26422.35",
          "health": "1.12639",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "46950.00",
          "weighted_usd": "37518.75",
          "debt_usd": "27588.00",
          "health": "1.35997",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53775.00",
          "weighted_usd": "43419.38",
          "debt_usd": "24622.58",
          "health": "1.76340",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "31215.00",
          "weighted_usd": "25104.38",
          "debt_usd": "18690.23",
          "health": "1.34318",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37635.00",
          "weighted_usd": "29752.88",
          "debt_usd": "16160.12",
          "health": "1.84113",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "62925.00",
          "weighted_usd": "50428.13",
          "debt_usd": "25000.20",
          "health": "2.01711",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64455.00",
          "weighted_usd": "52365.38",
          "debt_usd": "33175.71",
          "health": "1.57843",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "36405.00",
          "weighted_usd": "28819.13",
          "debt_usd": "24187.95",
          "health": "1.19147",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52740.00",
          "weighted_usd": "43240.50",
          "debt_usd": "24541.92",
          "health": "1.76190",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "61125.00",
          "weighted_usd": "49537.13",
          "debt_usd": "35511.30",
          "health": "1.39497",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "82350.00",
          "weighted_usd": "66669.75",
          "debt_usd": "43626.66",
          "health": "1.52819",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52755.00",
          "weighted_usd": "41956.88",
          "debt_usd": "24385.17",
          "health": "1.72059",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "19260.00",
          "weighted_usd": "15484.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39285.00",
          "weighted_usd": "31168.13",
          "debt_usd": "15634.82",
          "health": "1.99351",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29070.00",
          "weighted_usd": "23469.75",
          "debt_usd": "16530.00",
          "health": "1.41983",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "60885.00",
          "weighted_usd": "50068.13",
          "debt_usd": "35413.38",
          "health": "1.41382",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "50985.00",
          "weighted_usd": "41576.63",
          "debt_usd": "30670.56",
          "health": "1.35559",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "40875.00",
          "weighted_usd": "32587.88",
          "debt_usd": "23322.81",
          "health": "1.39725",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "39270.00",
          "weighted_usd": "31425.75",
          "debt_usd": "27382.23",
          "health": "1.14767",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28455.00",
          "weighted_usd": "22746.38",
          "debt_usd": "12045.95",
          "health": "1.88830",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "62265.00",
          "weighted_usd": "50477.63",
          "debt_usd": "33946.35",
          "health": "1.48698",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "21705.00",
          "weighted_usd": "17609.63",
          "debt_usd": "12679.88",
          "health": "1.38879",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "48090.00",
          "weighted_usd": "39485.25",
          "debt_usd": "27246.24",
          "health": "1.44920",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "47415.00",
          "weighted_usd": "38253.38",
          "debt_usd": "27183.51",
          "health": "1.40723",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "61710.00",
          "weighted_usd": "49749.75",
          "debt_usd": "31720.50",
          "health": "1.56838",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63930.00",
          "weighted_usd": "51635.25",
          "debt_usd": "41005.80",
          "health": "1.25922",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28605.00",
          "weighted_usd": "23248.13",
          "debt_usd": "15550.92",
          "health": "1.49497",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59715.00",
          "weighted_usd": "49129.88",
          "debt_usd": "39968.12",
          "health": "1.22923",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "73410.00",
          "weighted_usd": "59645.25",
          "debt_usd": "35688.27",
          "health": "1.67128",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29970.00",
          "weighted_usd": "23915.25",
          "debt_usd": "11444.40",
          "health": "2.08969",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "58215.00",
          "weighted_usd": "46677.38",
          "debt_usd": "26590.38",
          "health": "1.75542",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64545.00",
          "weighted_usd": "51845.63",
          "debt_usd": "28628.34",
          "health": "1.81099",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37500.00",
          "weighted_usd": "29506.50",
          "debt_usd": "19714.59",
          "health": "1.49668",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37125.00",
          "weighted_usd": "30304.13",
          "debt_usd": "22927.82",
          "health": "1.32172",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "61590.00",
          "weighted_usd": "50271.75",
          "debt_usd": "34642.32",
          "health": "1.45117",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "54735.00",
          "weighted_usd": "44373.38",
          "debt_usd": "28548.45",
          "health": "1.55432",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "67005.00",
          "weighted_usd": "53713.13",
          "debt_usd": "29314.29",
          "health": "1.83232",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "42045.00",
          "weighted_usd": "34039.13",
          "debt_usd": "26806.88",
          "health": "1.26979",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37590.00",
          "weighted_usd": "30525.75",
          "debt_usd": "15931.50",
          "health": "1.91606",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "40380.00",
          "weighted_usd": "31855.50",
          "debt_usd": "18759.84",
          "health": "1.69807",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39315.00",
          "weighted_usd": "32191.88",
          "debt_usd": "19053.96",
          "health": "1.68951",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "56145.00",
          "weighted_usd": "44780.63",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "73770.00",
          "weighted_usd": "60131.25",
          "debt_usd": "43802.88",
          "health": "1.37277",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "22737.50",
          "weighted_usd": "18190.00",
          "debt_usd": "13087.44",
          "health": "1.38988",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "10837.50",
          "weighted_usd": "8670.00",
          "debt_usd": "6744.75",
          "health": "1.28544",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "45050.00",
          "weighted_usd": "36040.00",
          "debt_usd": "24470.10",
          "health": "1.47282",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "20187.50",
          "weighted_usd": "16150.00",
          "debt_usd": "15485.00",
          "health": "1.04294",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "29750.00",
          "weighted_usd": "23800.00",
          "debt_usd": "20755.00",
          "health": "1.14671",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "41012.50",
          "weighted_usd": "32810.00",
          "debt_usd": "30735.25",
          "health": "1.06750",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "11475.00",
          "weighted_usd": "9180.00",
          "debt_usd": "5681.48",
          "health": "1.61578",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "7437.50",
          "weighted_usd": "5950.00",
          "debt_usd": "4812.94",
          "health": "1.23625",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "40800.00",
          "weighted_usd": "32640.00",
          "debt_usd": "22252.80",
          "health": "1.46678",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "7437.50",
          "weighted_usd": "5950.00",
          "debt_usd": "4068.75",
          "health": "1.46237",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52912.50",
          "weighted_usd": "42330.00",
          "debt_usd": "42890.25",
          "health": "0.98694",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "30175.00",
          "weighted_usd": "24140.00",
          "debt_usd": "17638.18",
          "health": "1.36862",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "52062.50",
          "weighted_usd": "41650.00",
          "debt_usd": "35959.88",
          "health": "1.15824",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "13600.00",
          "weighted_usd": "10880.00",
          "debt_usd": "10062.40",
          "health": "1.08125",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "6800.00",
          "weighted_usd": "5440.00",
          "debt_usd": "3536.00",
          "health": "1.53846",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35275.00",
          "weighted_usd": "28220.00",
          "debt_usd": "18011.00",
          "health": "1.56682",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "53975.00",
          "weighted_usd": "43180.00",
          "debt_usd": "45339.00",
          "health": "0.95238",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "52062.50",
          "weighted_usd": "41650.00",
          "debt_usd": "30199.31",
          "health": "1.37917",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "43562.50",
          "weighted_usd": "34850.00",
          "debt_usd": "29212.50",
          "health": "1.19298",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24437.50",
          "weighted_usd": "19550.00",
          "debt_usd": "15349.63",
          "health": "1.27365",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "20612.50",
          "weighted_usd": "16490.00",
          "debt_usd": "9813.98",
          "health": "1.68026",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "41862.50",
          "weighted_usd": "33490.00",
          "debt_usd": "22655.00",
          "health": "1.47826",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "21037.50",
          "weighted_usd": "16830.00",
          "debt_usd": "16929.00",
          "health": "0.99415",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "36125.00",
          "weighted_usd": "28900.00",
          "debt_usd": "22085.13",
          "health": "1.30857",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "21250.00",
          "weighted_usd": "17000.00",
          "debt_usd": "15603.75",
          "health": "1.08948",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "20825.00",
          "weighted_usd": "16660.00",
          "debt_usd": "9845.33",
          "health": "1.69217",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "45475.00",
          "weighted_usd": "36380.00",
          "debt_usd": "29630.97",
          "health": "1.22777",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unlevered",
          "collateral_usd": "18487.50",
          "weighted_usd": "14790.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "33150.00",
          "weighted_usd": "26520.00",
          "debt_usd": "16185.00",
          "health": "1.63855",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "45050.00",
          "weighted_usd": "36040.00",
          "debt_usd": "29404.40",
          "health": "1.22567",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "9137.50",
          "weighted_usd": "7310.00",
          "debt_usd": "6566.64",
          "health": "1.11320",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "27200.00",
          "weighted_usd": "21760.00",
          "debt_usd": "22720.00",
          "health": "0.95775",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "46112.50",
          "weighted_usd": "36890.00",
          "debt_usd": "24629.50",
          "health": "1.49780",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "49087.50",
          "weighted_usd": "39270.00",
          "debt_usd": "27650.70",
          "health": "1.42022",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "18912.50",
          "weighted_usd": "15130.00",
          "debt_usd": "12927.25",
          "health": "1.17040",
          "uncovered_usd": "0.00",
          "price_warnings": []
        }
      ]
    },
    {
      "id": "liquidity",
      "name": "Reduced liquidation capacity",
      "rationale": "WETH \u221225%, WBTC \u221215%, with $400k modelled close capacity and 14% exit haircut.",
      "status": "Complete pricing",
      "positions": 240,
      "valued_positions": 240,
      "unpriced": 0,
      "eligible_count": 58,
      "known_debt_usd": "5321608.04",
      "eligible_debt_usd": "1762182.60",
      "eligible_debt_pct": "33.11",
      "hypothetical_capacity_usd": "400000.00",
      "beyond_capacity_usd": "1362182.60",
      "shortfall_usd": "51862.80",
      "bands": {
        "Liquidation eligible": 58,
        "Watch": 36,
        "Healthy": 137,
        "Unlevered": 9,
        "Unpriced": 0
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 25,
          "unpriced": 0,
          "known_debt_usd": "1736956.50"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 15,
          "unpriced": 0,
          "known_debt_usd": "1463564.40"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 18,
          "unpriced": 0,
          "known_debt_usd": "1579338.38"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "541748.76"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "2250.00"
        },
        {
          "asset": "WBTC",
          "status": "Accepted",
          "mark_usd": "51000.00"
        },
        {
          "asset": "USDC",
          "status": "Accepted",
          "mark_usd": "1.00"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "17775.00",
          "weighted_usd": "14664.38",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "35775.00",
          "weighted_usd": "29514.38",
          "debt_usd": "28381.50",
          "health": "1.03992",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "62775.00",
          "weighted_usd": "51789.38",
          "debt_usd": "37748.70",
          "health": "1.37195",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "4950.00",
          "weighted_usd": "4083.75",
          "debt_usd": "4461.60",
          "health": "0.91531",
          "uncovered_usd": "204.60",
          "price_warnings": []
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "22725.00",
          "weighted_usd": "18748.13",
          "debt_usd": "13513.80",
          "health": "1.38733",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "56700.00",
          "weighted_usd": "46777.50",
          "debt_usd": "41277.60",
          "health": "1.13324",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "7200.00",
          "weighted_usd": "5940.00",
          "debt_usd": "3984.00",
          "health": "1.49096",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "40275.00",
          "weighted_usd": "33226.88",
          "debt_usd": "23789.10",
          "health": "1.39673",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "54450.00",
          "weighted_usd": "44921.25",
          "debt_usd": "40583.40",
          "health": "1.10689",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "51750.00",
          "weighted_usd": "42693.75",
          "debt_usd": "45816.00",
          "health": "0.93185",
          "uncovered_usd": "1311.00",
          "price_warnings": []
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "15975.00",
          "weighted_usd": "13179.38",
          "debt_usd": "12417.90",
          "health": "1.06132",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "40275.00",
          "weighted_usd": "33226.88",
          "debt_usd": "27172.20",
          "health": "1.22283",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "4275.00",
          "weighted_usd": "3526.88",
          "debt_usd": "2929.80",
          "health": "1.20379",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "36225.00",
          "weighted_usd": "29885.63",
          "debt_usd": "22749.30",
          "health": "1.31369",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "59400.00",
          "weighted_usd": "49005.00",
          "debt_usd": "49658.40",
          "health": "0.98684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9225.00",
          "weighted_usd": "7610.63",
          "debt_usd": "5129.10",
          "health": "1.48381",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "4950.00",
          "weighted_usd": "4083.75",
          "debt_usd": "4435.20",
          "health": "0.92076",
          "uncovered_usd": "178.20",
          "price_warnings": []
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "37125.00",
          "weighted_usd": "30628.13",
          "debt_usd": "30343.50",
          "health": "1.00938",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "40950.00",
          "weighted_usd": "33783.75",
          "debt_usd": "38165.40",
          "health": "0.88519",
          "uncovered_usd": "2948.40",
          "price_warnings": []
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "60075.00",
          "weighted_usd": "49561.88",
          "debt_usd": "56710.80",
          "health": "0.87394",
          "uncovered_usd": "5046.30",
          "price_warnings": []
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "34200.00",
          "weighted_usd": "28215.00",
          "debt_usd": "26904.00",
          "health": "1.04873",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "6525.00",
          "weighted_usd": "5383.13",
          "debt_usd": "4524.00",
          "health": "1.18990",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "57600.00",
          "weighted_usd": "47520.00",
          "debt_usd": "35481.60",
          "health": "1.33929",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "31950.00",
          "weighted_usd": "26358.75",
          "debt_usd": "19809.00",
          "health": "1.33065",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "52650.00",
          "weighted_usd": "43436.25",
          "debt_usd": "33064.20",
          "health": "1.31369",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "57600.00",
          "weighted_usd": "47520.00",
          "debt_usd": "33561.60",
          "health": "1.41590",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "20025.00",
          "weighted_usd": "16520.63",
          "debt_usd": "12869.40",
          "health": "1.28371",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "59175.00",
          "weighted_usd": "48819.38",
          "debt_usd": "51127.20",
          "health": "0.95486",
          "uncovered_usd": "236.70",
          "price_warnings": []
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "24075.00",
          "weighted_usd": "19861.88",
          "debt_usd": "22758.90",
          "health": "0.87271",
          "uncovered_usd": "2054.40",
          "price_warnings": []
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "5175.00",
          "weighted_usd": "4269.38",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "58500.00",
          "weighted_usd": "48262.50",
          "debt_usd": "34476.00",
          "health": "1.39989",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "36000.00",
          "weighted_usd": "29700.00",
          "debt_usd": "32112.00",
          "health": "0.92489",
          "uncovered_usd": "1152.00",
          "price_warnings": []
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "3825.00",
          "weighted_usd": "3155.63",
          "debt_usd": "2152.20",
          "health": "1.46623",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "45675.00",
          "weighted_usd": "37681.88",
          "debt_usd": "43543.50",
          "health": "0.86538",
          "uncovered_usd": "4263.00",
          "price_warnings": []
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "28125.00",
          "weighted_usd": "23203.13",
          "debt_usd": "27525.00",
          "health": "0.84298",
          "uncovered_usd": "3337.50",
          "price_warnings": []
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "18675.00",
          "weighted_usd": "15406.88",
          "debt_usd": "16483.80",
          "health": "0.93467",
          "uncovered_usd": "423.30",
          "price_warnings": []
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "11025.00",
          "weighted_usd": "9095.63",
          "debt_usd": "6232.80",
          "health": "1.45932",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "24750.00",
          "weighted_usd": "20418.75",
          "debt_usd": "19503.00",
          "health": "1.04695",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "12825.00",
          "weighted_usd": "10580.63",
          "debt_usd": "8755.20",
          "health": "1.20850",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "21825.00",
          "weighted_usd": "18005.63",
          "debt_usd": "13822.50",
          "health": "1.30263",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "18900.00",
          "weighted_usd": "15592.50",
          "debt_usd": "17211.60",
          "health": "0.90593",
          "uncovered_usd": "957.60",
          "price_warnings": []
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "8100.00",
          "weighted_usd": "6682.50",
          "debt_usd": "5292.00",
          "health": "1.26276",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "10350.00",
          "weighted_usd": "8538.75",
          "debt_usd": "7976.40",
          "health": "1.07050",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "25650.00",
          "weighted_usd": "21161.25",
          "debt_usd": "18912.60",
          "health": "1.11890",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "26775.00",
          "weighted_usd": "22089.38",
          "debt_usd": "19456.50",
          "health": "1.13532",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "19125.00",
          "weighted_usd": "15778.13",
          "debt_usd": "18003.00",
          "health": "0.87642",
          "uncovered_usd": "1555.50",
          "price_warnings": []
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "62775.00",
          "weighted_usd": "51789.38",
          "debt_usd": "42603.30",
          "health": "1.21562",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "29475.00",
          "weighted_usd": "24316.88",
          "debt_usd": "21536.40",
          "health": "1.12911",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "7425.00",
          "weighted_usd": "6125.63",
          "debt_usd": "6147.90",
          "health": "0.99638",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "14625.00",
          "weighted_usd": "12065.63",
          "debt_usd": "10413.00",
          "health": "1.15871",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "55800.00",
          "weighted_usd": "46035.00",
          "debt_usd": "47839.20",
          "health": "0.96229",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "42300.00",
          "weighted_usd": "34897.50",
          "debt_usd": "24308.40",
          "health": "1.43561",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "4275.00",
          "weighted_usd": "3526.88",
          "debt_usd": "4104.00",
          "health": "0.85938",
          "uncovered_usd": "427.50",
          "price_warnings": []
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "60300.00",
          "weighted_usd": "49747.50",
          "debt_usd": "48561.60",
          "health": "1.02442",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "16650.00",
          "weighted_usd": "13736.25",
          "debt_usd": "10744.80",
          "health": "1.27841",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "6075.00",
          "weighted_usd": "5011.88",
          "debt_usd": "5386.50",
          "health": "0.93045",
          "uncovered_usd": "162.00",
          "price_warnings": []
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "35775.00",
          "weighted_usd": "29514.38",
          "debt_usd": "22657.50",
          "health": "1.30263",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51975.00",
          "weighted_usd": "42879.38",
          "debt_usd": "31739.40",
          "health": "1.35098",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "14625.00",
          "weighted_usd": "12065.63",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "26100.00",
          "weighted_usd": "21532.50",
          "debt_usd": "19592.40",
          "health": "1.09902",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "30375.00",
          "weighted_usd": "25059.38",
          "debt_usd": "17374.50",
          "health": "1.44231",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "58050.00",
          "weighted_usd": "47891.25",
          "debt_usd": "45975.60",
          "health": "1.04167",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "16875.00",
          "weighted_usd": "13921.88",
          "debt_usd": "11902.50",
          "health": "1.16966",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "34200.00",
          "weighted_usd": "28215.00",
          "debt_usd": "32102.40",
          "health": "0.87891",
          "uncovered_usd": "2690.40",
          "price_warnings": []
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "25425.00",
          "weighted_usd": "20975.63",
          "debt_usd": "23289.30",
          "health": "0.90066",
          "uncovered_usd": "1423.80",
          "price_warnings": []
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "18675.00",
          "weighted_usd": "15406.88",
          "debt_usd": "16185.00",
          "health": "0.95192",
          "uncovered_usd": "124.50",
          "price_warnings": []
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "38925.00",
          "weighted_usd": "32113.13",
          "debt_usd": "36589.50",
          "health": "0.87766",
          "uncovered_usd": "3114.00",
          "price_warnings": []
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "38700.00",
          "weighted_usd": "31927.50",
          "debt_usd": "24561.60",
          "health": "1.29989",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "19575.00",
          "weighted_usd": "16149.38",
          "debt_usd": "11457.90",
          "health": "1.40945",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "4050.00",
          "weighted_usd": "3341.25",
          "debt_usd": "3148.20",
          "health": "1.06132",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "54900.00",
          "weighted_usd": "45292.50",
          "debt_usd": "51898.80",
          "health": "0.87271",
          "uncovered_usd": "4684.80",
          "price_warnings": []
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "41850.00",
          "weighted_usd": "34526.25",
          "debt_usd": "34205.40",
          "health": "1.00938",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "51300.00",
          "weighted_usd": "42322.50",
          "debt_usd": "48564.00",
          "health": "0.87148",
          "uncovered_usd": "4446.00",
          "price_warnings": []
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "46800.00",
          "weighted_usd": "38610.00",
          "debt_usd": "33009.60",
          "health": "1.16966",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "32625.00",
          "weighted_usd": "26915.63",
          "debt_usd": "30232.50",
          "health": "0.89029",
          "uncovered_usd": "2175.00",
          "price_warnings": []
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "14790.00",
          "weighted_usd": "11536.20",
          "debt_usd": "11658.00",
          "health": "0.98955",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "44370.00",
          "weighted_usd": "34608.60",
          "debt_usd": "33094.80",
          "health": "1.04574",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "14280.00",
          "weighted_usd": "11138.40",
          "debt_usd": "10701.60",
          "health": "1.04082",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "45900.00",
          "weighted_usd": "35802.00",
          "debt_usd": "24678.00",
          "health": "1.45077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24480.00",
          "weighted_usd": "19094.40",
          "debt_usd": "15667.20",
          "health": "1.21875",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "41820.00",
          "weighted_usd": "32619.60",
          "debt_usd": "29421.60",
          "health": "1.10870",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "30600.00",
          "weighted_usd": "23868.00",
          "debt_usd": "25920.00",
          "health": "0.92083",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "60180.00",
          "weighted_usd": "46940.40",
          "debt_usd": "47152.80",
          "health": "0.99550",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "12240.00",
          "weighted_usd": "9547.20",
          "debt_usd": "6177.60",
          "health": "1.54545",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "10200.00",
          "weighted_usd": "7956.00",
          "debt_usd": "7392.00",
          "health": "1.07630",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "35190.00",
          "weighted_usd": "27448.20",
          "debt_usd": "18919.80",
          "health": "1.45077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31110.00",
          "weighted_usd": "24265.80",
          "debt_usd": "26644.80",
          "health": "0.91071",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "28560.00",
          "weighted_usd": "22276.80",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "11220.00",
          "weighted_usd": "8751.60",
          "debt_usd": "9556.80",
          "health": "0.91575",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "24990.00",
          "weighted_usd": "19492.20",
          "debt_usd": "20785.80",
          "health": "0.93777",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "56610.00",
          "weighted_usd": "44155.80",
          "debt_usd": "33566.40",
          "health": "1.31548",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13260.00",
          "weighted_usd": "10342.80",
          "debt_usd": "10764.00",
          "health": "0.96087",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "9180.00",
          "weighted_usd": "7160.40",
          "debt_usd": "6318.00",
          "health": "1.13333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "20910.00",
          "weighted_usd": "16309.80",
          "debt_usd": "16186.80",
          "health": "1.00760",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "34344.00",
          "health": "1.38994",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "62730.00",
          "weighted_usd": "48929.40",
          "debt_usd": "43911.00",
          "health": "1.11429",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "44880.00",
          "weighted_usd": "35006.40",
          "debt_usd": "36484.80",
          "health": "0.95948",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "27540.00",
          "weighted_usd": "21481.20",
          "debt_usd": "16135.20",
          "health": "1.33133",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "60180.00",
          "weighted_usd": "46940.40",
          "debt_usd": "47223.60",
          "health": "0.99400",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "7140.00",
          "weighted_usd": "5569.20",
          "debt_usd": "3452.40",
          "health": "1.61314",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "28560.00",
          "weighted_usd": "22276.80",
          "debt_usd": "15456.00",
          "health": "1.44130",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "49470.00",
          "weighted_usd": "38586.60",
          "debt_usd": "25491.60",
          "health": "1.51370",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "34170.00",
          "weighted_usd": "26652.60",
          "debt_usd": "21225.60",
          "health": "1.25568",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "14790.00",
          "weighted_usd": "11536.20",
          "debt_usd": "11136.00",
          "health": "1.03594",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30600.00",
          "weighted_usd": "23868.00",
          "debt_usd": "20052.00",
          "health": "1.19031",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "20400.00",
          "weighted_usd": "15912.00",
          "debt_usd": "12288.00",
          "health": "1.29492",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "55080.00",
          "weighted_usd": "42962.40",
          "debt_usd": "40564.80",
          "health": "1.05911",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "54570.00",
          "weighted_usd": "42564.60",
          "debt_usd": "32164.20",
          "health": "1.32335",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "43350.00",
          "weighted_usd": "33813.00",
          "debt_usd": "33456.00",
          "health": "1.01067",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "58140.00",
          "weighted_usd": "45349.20",
          "debt_usd": "49863.60",
          "health": "0.90947",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "9690.00",
          "weighted_usd": "7558.20",
          "debt_usd": "5198.40",
          "health": "1.45395",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "26010.00",
          "weighted_usd": "20287.80",
          "debt_usd": "19859.40",
          "health": "1.02157",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "31110.00",
          "weighted_usd": "24265.80",
          "debt_usd": "15042.60",
          "health": "1.61314",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "49980.00",
          "weighted_usd": "38984.40",
          "debt_usd": "32046.00",
          "health": "1.21651",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "5610.00",
          "weighted_usd": "4375.80",
          "debt_usd": "4098.60",
          "health": "1.06763",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31110.00",
          "weighted_usd": "24265.80",
          "debt_usd": "24375.60",
          "health": "0.99550",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "40290.00",
          "weighted_usd": "31426.20",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "52020.00",
          "weighted_usd": "40575.60",
          "debt_usd": "35067.60",
          "health": "1.15707",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "42840.00",
          "weighted_usd": "33415.20",
          "debt_usd": "29484.00",
          "health": "1.13333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "25500.00",
          "weighted_usd": "19890.00",
          "debt_usd": "16380.00",
          "health": "1.21429",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61710.00",
          "weighted_usd": "48133.80",
          "debt_usd": "33831.60",
          "health": "1.42275",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "57630.00",
          "weighted_usd": "44951.40",
          "debt_usd": "28137.00",
          "health": "1.59759",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "21420.00",
          "weighted_usd": "16707.60",
          "debt_usd": "15472.80",
          "health": "1.07980",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "17850.00",
          "weighted_usd": "13923.00",
          "debt_usd": "12075.00",
          "health": "1.15304",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "46920.00",
          "weighted_usd": "36597.60",
          "debt_usd": "22687.20",
          "health": "1.61314",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "50490.00",
          "weighted_usd": "39382.20",
          "debt_usd": "42233.40",
          "health": "0.93249",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "63750.00",
          "weighted_usd": "49725.00",
          "debt_usd": "51150.00",
          "health": "0.97214",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52020.00",
          "weighted_usd": "40575.60",
          "debt_usd": "42350.40",
          "health": "0.95809",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "42840.00",
          "health": "1.11429",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "13770.00",
          "weighted_usd": "10740.60",
          "debt_usd": "7290.00",
          "health": "1.47333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "7140.00",
          "weighted_usd": "5569.20",
          "debt_usd": "4124.40",
          "health": "1.35031",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "7140.00",
          "weighted_usd": "5569.20",
          "debt_usd": "4678.80",
          "health": "1.19031",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "30090.00",
          "weighted_usd": "23470.20",
          "debt_usd": "22939.20",
          "health": "1.02315",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "53550.00",
          "weighted_usd": "41769.00",
          "debt_usd": "37107.00",
          "health": "1.12564",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61710.00",
          "weighted_usd": "48133.80",
          "debt_usd": "39857.40",
          "health": "1.20765",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "19890.00",
          "weighted_usd": "15514.20",
          "debt_usd": "14274.00",
          "health": "1.08689",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8160.00",
          "weighted_usd": "6364.80",
          "debt_usd": "4454.40",
          "health": "1.42888",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "56610.00",
          "weighted_usd": "44155.80",
          "debt_usd": "27505.80",
          "health": "1.60533",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "27030.00",
          "weighted_usd": "21083.40",
          "debt_usd": "21274.20",
          "health": "0.99103",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "19890.00",
          "weighted_usd": "15514.20",
          "debt_usd": "9874.80",
          "health": "1.57109",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "9525.00",
          "weighted_usd": "7743.38",
          "debt_usd": "4594.05",
          "health": "1.68552",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "23760.00",
          "weighted_usd": "18775.80",
          "debt_usd": "19641.60",
          "health": "0.95592",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "43275.00",
          "weighted_usd": "34898.63",
          "debt_usd": "30853.80",
          "health": "1.13110",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "54105.00",
          "weighted_usd": "43305.53",
          "debt_usd": "46642.50",
          "health": "0.92846",
          "uncovered_usd": "112.20",
          "price_warnings": []
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "35100.00",
          "weighted_usd": "28269.00",
          "debt_usd": "30325.20",
          "health": "0.93220",
          "uncovered_usd": "139.20",
          "price_warnings": []
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "58065.00",
          "weighted_usd": "47123.33",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59040.00",
          "weighted_usd": "47468.70",
          "debt_usd": "23547.60",
          "health": "2.01586",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29325.00",
          "weighted_usd": "23734.13",
          "debt_usd": "19237.50",
          "health": "1.23374",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "36315.00",
          "weighted_usd": "28720.58",
          "debt_usd": "31311.00",
          "health": "0.91727",
          "uncovered_usd": "80.10",
          "price_warnings": []
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "54060.00",
          "weighted_usd": "44232.30",
          "debt_usd": "32444.10",
          "health": "1.36334",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "22350.00",
          "weighted_usd": "18324.00",
          "debt_usd": "15743.70",
          "health": "1.16389",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29130.00",
          "weighted_usd": "23389.65",
          "debt_usd": "20239.80",
          "health": "1.15563",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "45600.00",
          "weighted_usd": "36357.75",
          "debt_usd": "28876.80",
          "health": "1.25906",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "22470.00",
          "weighted_usd": "18032.85",
          "debt_usd": "11674.80",
          "health": "1.54460",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "33510.00",
          "weighted_usd": "27049.05",
          "debt_usd": "31140.60",
          "health": "0.86861",
          "uncovered_usd": "2322.00",
          "price_warnings": []
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "44265.00",
          "weighted_usd": "35164.58",
          "debt_usd": "39856.20",
          "health": "0.88229",
          "uncovered_usd": "1788.30",
          "price_warnings": []
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "68100.00",
          "weighted_usd": "54920.25",
          "debt_usd": "31881.60",
          "health": "1.72263",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59055.00",
          "weighted_usd": "47389.28",
          "debt_usd": "40403.03",
          "health": "1.17291",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "51840.00",
          "weighted_usd": "41528.70",
          "debt_usd": "27556.20",
          "health": "1.50705",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "44445.00",
          "weighted_usd": "35932.73",
          "debt_usd": "24551.10",
          "health": "1.46359",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "31740.00",
          "weighted_usd": "25060.95",
          "debt_usd": "27379.20",
          "health": "0.91533",
          "uncovered_usd": "82.80",
          "price_warnings": []
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "19965.00",
          "weighted_usd": "15805.58",
          "debt_usd": "16232.40",
          "health": "0.97371",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "31215.00",
          "weighted_usd": "24742.58",
          "debt_usd": "20859.75",
          "health": "1.18614",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "38700.00",
          "weighted_usd": "30894.75",
          "debt_usd": "21780.00",
          "health": "1.41849",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "43725.00",
          "weighted_usd": "35269.88",
          "debt_usd": "19438.88",
          "health": "1.81440",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "25515.00",
          "weighted_usd": "20499.08",
          "debt_usd": "21988.50",
          "health": "0.93226",
          "uncovered_usd": "45.60",
          "price_warnings": []
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "31455.00",
          "weighted_usd": "24848.78",
          "debt_usd": "19011.90",
          "health": "1.30701",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "51675.00",
          "weighted_usd": "41369.63",
          "debt_usd": "29412.00",
          "health": "1.40656",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "51975.00",
          "weighted_usd": "42190.88",
          "debt_usd": "26191.35",
          "health": "1.61087",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30375.00",
          "weighted_usd": "24026.63",
          "debt_usd": "19095.75",
          "health": "1.25822",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "42000.00",
          "weighted_usd": "34420.50",
          "debt_usd": "19375.20",
          "health": "1.77652",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "49455.00",
          "weighted_usd": "40043.03",
          "debt_usd": "41778.00",
          "health": "0.95847",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66720.00",
          "weighted_usd": "53965.35",
          "debt_usd": "34442.10",
          "health": "1.56684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "43755.00",
          "weighted_usd": "34766.78",
          "debt_usd": "19251.45",
          "health": "1.80593",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "15750.00",
          "weighted_usd": "12649.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "32685.00",
          "weighted_usd": "25909.43",
          "debt_usd": "18393.90",
          "health": "1.40859",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "23640.00",
          "weighted_usd": "19066.95",
          "debt_usd": "13050.00",
          "health": "1.46107",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "48285.00",
          "weighted_usd": "39697.43",
          "debt_usd": "41662.80",
          "health": "0.95283",
          "uncovered_usd": "137.70",
          "price_warnings": []
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "40905.00",
          "weighted_usd": "33333.53",
          "debt_usd": "24213.60",
          "health": "1.37664",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "33795.00",
          "weighted_usd": "26916.98",
          "debt_usd": "27438.60",
          "health": "0.98099",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "32310.00",
          "weighted_usd": "25829.55",
          "debt_usd": "21617.55",
          "health": "1.19484",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "23445.00",
          "weighted_usd": "18722.48",
          "debt_usd": "14171.70",
          "health": "1.32112",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "50355.00",
          "weighted_usd": "40785.53",
          "debt_usd": "26799.75",
          "health": "1.52186",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "17535.00",
          "weighted_usd": "14213.93",
          "debt_usd": "14917.50",
          "health": "0.95284",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "38220.00",
          "weighted_usd": "31370.85",
          "debt_usd": "32054.40",
          "health": "0.97868",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "38595.00",
          "weighted_usd": "31106.48",
          "debt_usd": "31980.60",
          "health": "0.97267",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "50280.00",
          "weighted_usd": "40494.15",
          "debt_usd": "25042.50",
          "health": "1.61702",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "51960.00",
          "weighted_usd": "41926.05",
          "debt_usd": "32373.00",
          "health": "1.29509",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "23055.00",
          "weighted_usd": "18722.03",
          "debt_usd": "18295.20",
          "health": "1.02333",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "47325.00",
          "weighted_usd": "38928.38",
          "debt_usd": "31553.78",
          "health": "1.23372",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59190.00",
          "weighted_usd": "48051.45",
          "debt_usd": "28174.95",
          "health": "1.70547",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "24750.00",
          "weighted_usd": "19730.25",
          "debt_usd": "13464.00",
          "health": "1.46541",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "47775.00",
          "weighted_usd": "38266.88",
          "debt_usd": "31282.80",
          "health": "1.22326",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "52845.00",
          "weighted_usd": "42403.73",
          "debt_usd": "33680.40",
          "health": "1.25900",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "31530.00",
          "weighted_usd": "24795.90",
          "debt_usd": "15564.15",
          "health": "1.59314",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "29745.00",
          "weighted_usd": "24264.23",
          "debt_usd": "26973.90",
          "health": "0.89954",
          "uncovered_usd": "1393.20",
          "price_warnings": []
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "49350.00",
          "weighted_usd": "40254.75",
          "debt_usd": "27349.20",
          "health": "1.47188",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "44265.00",
          "weighted_usd": "35853.08",
          "debt_usd": "22538.25",
          "health": "1.59077",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55005.00",
          "weighted_usd": "44048.03",
          "debt_usd": "34487.40",
          "health": "1.27722",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "34065.00",
          "weighted_usd": "27552.83",
          "debt_usd": "31537.50",
          "health": "0.87365",
          "uncovered_usd": "2241.60",
          "price_warnings": []
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30330.00",
          "weighted_usd": "24609.15",
          "debt_usd": "12577.50",
          "health": "1.95660",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "33840.00",
          "weighted_usd": "26678.70",
          "debt_usd": "14810.40",
          "health": "1.80135",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "31365.00",
          "weighted_usd": "25669.58",
          "debt_usd": "15042.60",
          "health": "1.70646",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "46395.00",
          "weighted_usd": "36967.73",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "59220.00",
          "weighted_usd": "48236.85",
          "debt_usd": "51532.80",
          "health": "0.93604",
          "uncovered_usd": "603.60",
          "price_warnings": []
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "26750.00",
          "weighted_usd": "21400.00",
          "debt_usd": "10332.19",
          "health": "2.07120",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "12750.00",
          "weighted_usd": "10200.00",
          "debt_usd": "5733.04",
          "health": "1.77916",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "19318.50",
          "health": "2.19479",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "23750.00",
          "weighted_usd": "19000.00",
          "debt_usd": "13162.25",
          "health": "1.44352",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35000.00",
          "weighted_usd": "28000.00",
          "debt_usd": "17641.75",
          "health": "1.58714",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48250.00",
          "weighted_usd": "38600.00",
          "debt_usd": "26124.96",
          "health": "1.47751",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "13500.00",
          "weighted_usd": "10800.00",
          "debt_usd": "4485.38",
          "health": "2.40783",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "3799.69",
          "health": "1.84226",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "38400.00",
          "debt_usd": "17568.00",
          "health": "2.18579",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "3458.44",
          "health": "2.02404",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "62250.00",
          "weighted_usd": "49800.00",
          "debt_usd": "36456.71",
          "health": "1.36600",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35500.00",
          "weighted_usd": "28400.00",
          "debt_usd": "13924.88",
          "health": "2.03952",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "28389.38",
          "health": "1.72600",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "16000.00",
          "weighted_usd": "12800.00",
          "debt_usd": "7944.00",
          "health": "1.61128",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8000.00",
          "weighted_usd": "6400.00",
          "debt_usd": "3005.60",
          "health": "2.12936",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "41500.00",
          "weighted_usd": "33200.00",
          "debt_usd": "15309.35",
          "health": "2.16861",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "63500.00",
          "weighted_usd": "50800.00",
          "debt_usd": "38538.15",
          "health": "1.31817",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "23841.56",
          "health": "2.05523",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "51250.00",
          "weighted_usd": "41000.00",
          "debt_usd": "23062.50",
          "health": "1.77778",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "28750.00",
          "weighted_usd": "23000.00",
          "debt_usd": "12118.13",
          "health": "1.89798",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24250.00",
          "weighted_usd": "19400.00",
          "debt_usd": "7747.88",
          "health": "2.50391",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "49250.00",
          "weighted_usd": "39400.00",
          "debt_usd": "19256.75",
          "health": "2.04604",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24750.00",
          "weighted_usd": "19800.00",
          "debt_usd": "14389.65",
          "health": "1.37599",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "42500.00",
          "weighted_usd": "34000.00",
          "debt_usd": "17435.63",
          "health": "1.95003",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "25000.00",
          "weighted_usd": "20000.00",
          "debt_usd": "12318.75",
          "health": "1.62354",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24500.00",
          "weighted_usd": "19600.00",
          "debt_usd": "7772.63",
          "health": "2.52167",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53500.00",
          "weighted_usd": "42800.00",
          "debt_usd": "23392.87",
          "health": "1.82962",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unlevered",
          "collateral_usd": "21750.00",
          "weighted_usd": "17400.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "39000.00",
          "weighted_usd": "31200.00",
          "debt_usd": "13757.25",
          "health": "2.26790",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "23214.00",
          "health": "1.82648",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "10750.00",
          "weighted_usd": "8600.00",
          "debt_usd": "5184.19",
          "health": "1.65889",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "32000.00",
          "weighted_usd": "25600.00",
          "debt_usd": "19312.00",
          "health": "1.32560",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "54250.00",
          "weighted_usd": "43400.00",
          "debt_usd": "20935.08",
          "health": "2.07308",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "57750.00",
          "weighted_usd": "46200.00",
          "debt_usd": "21829.50",
          "health": "2.11640",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "22250.00",
          "weighted_usd": "17800.00",
          "debt_usd": "10988.16",
          "health": "1.61993",
          "uncovered_usd": "0.00",
          "price_warnings": []
        }
      ]
    },
    {
      "id": "debt",
      "name": "Debt growth stress",
      "rationale": "USDC debt units +15%, WETH debt units +8%, marks unchanged.",
      "status": "Complete pricing",
      "positions": 240,
      "valued_positions": 240,
      "unpriced": 0,
      "eligible_count": 17,
      "known_debt_usd": "6408046.92",
      "eligible_debt_usd": "584898.17",
      "eligible_debt_pct": "9.13",
      "hypothetical_capacity_usd": "4000000.00",
      "beyond_capacity_usd": "0.00",
      "shortfall_usd": "0.00",
      "bands": {
        "Liquidation eligible": 17,
        "Watch": 68,
        "Healthy": 146,
        "Unlevered": 9,
        "Unpriced": 0
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 2,
          "unpriced": 0,
          "known_debt_usd": "1997499.98"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 10,
          "unpriced": 0,
          "known_debt_usd": "1683099.06"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 5,
          "unpriced": 0,
          "known_debt_usd": "2015338.48"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 0,
          "unpriced": 0,
          "known_debt_usd": "712109.41"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "3000.00"
        },
        {
          "asset": "WBTC",
          "status": "Accepted",
          "mark_usd": "60000.00"
        },
        {
          "asset": "USDC",
          "status": "Accepted",
          "mark_usd": "1.00"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "23700.00",
          "weighted_usd": "19552.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "47700.00",
          "weighted_usd": "39352.50",
          "debt_usd": "32638.73",
          "health": "1.20570",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "83700.00",
          "weighted_usd": "69052.50",
          "debt_usd": "43411.01",
          "health": "1.59067",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "6600.00",
          "weighted_usd": "5445.00",
          "debt_usd": "5130.84",
          "health": "1.06123",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "30300.00",
          "weighted_usd": "24997.50",
          "debt_usd": "15540.87",
          "health": "1.60850",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "75600.00",
          "weighted_usd": "62370.00",
          "debt_usd": "47469.24",
          "health": "1.31390",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9600.00",
          "weighted_usd": "7920.00",
          "debt_usd": "4581.60",
          "health": "1.72865",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "44302.50",
          "debt_usd": "27357.47",
          "health": "1.61939",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "59895.00",
          "debt_usd": "46670.91",
          "health": "1.28335",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "69000.00",
          "weighted_usd": "56925.00",
          "debt_usd": "52688.40",
          "health": "1.08041",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "21300.00",
          "weighted_usd": "17572.50",
          "debt_usd": "14280.59",
          "health": "1.23052",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "44302.50",
          "debt_usd": "31248.03",
          "health": "1.41777",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5700.00",
          "weighted_usd": "4702.50",
          "debt_usd": "3369.27",
          "health": "1.39570",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "48300.00",
          "weighted_usd": "39847.50",
          "debt_usd": "26161.70",
          "health": "1.52312",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "79200.00",
          "weighted_usd": "65340.00",
          "debt_usd": "57107.16",
          "health": "1.14416",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "12300.00",
          "weighted_usd": "10147.50",
          "debt_usd": "5898.47",
          "health": "1.72036",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "6600.00",
          "weighted_usd": "5445.00",
          "debt_usd": "5100.48",
          "health": "1.06755",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "49500.00",
          "weighted_usd": "40837.50",
          "debt_usd": "34895.03",
          "health": "1.17030",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "54600.00",
          "weighted_usd": "45045.00",
          "debt_usd": "43890.21",
          "health": "1.02631",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "80100.00",
          "weighted_usd": "66082.50",
          "debt_usd": "65217.42",
          "health": "1.01326",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "45600.00",
          "weighted_usd": "37620.00",
          "debt_usd": "30939.60",
          "health": "1.21592",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "8700.00",
          "weighted_usd": "7177.50",
          "debt_usd": "5202.60",
          "health": "1.37960",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76800.00",
          "weighted_usd": "63360.00",
          "debt_usd": "40803.84",
          "health": "1.55280",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "42600.00",
          "weighted_usd": "35145.00",
          "debt_usd": "22780.35",
          "health": "1.54278",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "70200.00",
          "weighted_usd": "57915.00",
          "debt_usd": "38023.83",
          "health": "1.52312",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "76800.00",
          "weighted_usd": "63360.00",
          "debt_usd": "38595.84",
          "health": "1.64163",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "26700.00",
          "weighted_usd": "22027.50",
          "debt_usd": "14799.81",
          "health": "1.48836",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "78900.00",
          "weighted_usd": "65092.50",
          "debt_usd": "58796.28",
          "health": "1.10709",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "32100.00",
          "weighted_usd": "26482.50",
          "debt_usd": "26172.74",
          "health": "1.01184",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "6900.00",
          "weighted_usd": "5692.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "78000.00",
          "weighted_usd": "64350.00",
          "debt_usd": "39647.40",
          "health": "1.62306",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "48000.00",
          "weighted_usd": "39600.00",
          "debt_usd": "36928.80",
          "health": "1.07233",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5100.00",
          "weighted_usd": "4207.50",
          "debt_usd": "2475.03",
          "health": "1.69998",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "60900.00",
          "weighted_usd": "50242.50",
          "debt_usd": "50075.03",
          "health": "1.00334",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "37500.00",
          "weighted_usd": "30937.50",
          "debt_usd": "31653.75",
          "health": "0.97737",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "24900.00",
          "weighted_usd": "20542.50",
          "debt_usd": "18956.37",
          "health": "1.08367",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "14700.00",
          "weighted_usd": "12127.50",
          "debt_usd": "7167.72",
          "health": "1.69196",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "33000.00",
          "weighted_usd": "27225.00",
          "debt_usd": "22428.45",
          "health": "1.21386",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "17100.00",
          "weighted_usd": "14107.50",
          "debt_usd": "10068.48",
          "health": "1.40115",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "29100.00",
          "weighted_usd": "24007.50",
          "debt_usd": "15895.88",
          "health": "1.51030",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "25200.00",
          "weighted_usd": "20790.00",
          "debt_usd": "19793.34",
          "health": "1.05035",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "10800.00",
          "weighted_usd": "8910.00",
          "debt_usd": "6085.80",
          "health": "1.46406",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "13800.00",
          "weighted_usd": "11385.00",
          "debt_usd": "9172.86",
          "health": "1.24116",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "34200.00",
          "weighted_usd": "28215.00",
          "debt_usd": "21749.49",
          "health": "1.29727",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "35700.00",
          "weighted_usd": "29452.50",
          "debt_usd": "22374.98",
          "health": "1.31631",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "25500.00",
          "weighted_usd": "21037.50",
          "debt_usd": "20703.45",
          "health": "1.01613",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "83700.00",
          "weighted_usd": "69052.50",
          "debt_usd": "48993.80",
          "health": "1.40941",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "39300.00",
          "weighted_usd": "32422.50",
          "debt_usd": "24766.86",
          "health": "1.30911",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "9900.00",
          "weighted_usd": "8167.50",
          "debt_usd": "7070.09",
          "health": "1.15522",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "19500.00",
          "weighted_usd": "16087.50",
          "debt_usd": "11974.95",
          "health": "1.34343",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "74400.00",
          "weighted_usd": "61380.00",
          "debt_usd": "55015.08",
          "health": "1.11569",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "56400.00",
          "weighted_usd": "46530.00",
          "debt_usd": "27954.66",
          "health": "1.66448",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "5700.00",
          "weighted_usd": "4702.50",
          "debt_usd": "4719.60",
          "health": "0.99638",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "80400.00",
          "weighted_usd": "66330.00",
          "debt_usd": "55845.84",
          "health": "1.18773",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "22200.00",
          "weighted_usd": "18315.00",
          "debt_usd": "12356.52",
          "health": "1.48221",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "8100.00",
          "weighted_usd": "6682.50",
          "debt_usd": "6194.48",
          "health": "1.07878",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "47700.00",
          "weighted_usd": "39352.50",
          "debt_usd": "26056.13",
          "health": "1.51030",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "69300.00",
          "weighted_usd": "57172.50",
          "debt_usd": "36500.31",
          "health": "1.56636",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "19500.00",
          "weighted_usd": "16087.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "34800.00",
          "weighted_usd": "28710.00",
          "debt_usd": "22531.26",
          "health": "1.27423",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "40500.00",
          "weighted_usd": "33412.50",
          "debt_usd": "19980.68",
          "health": "1.67224",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "77400.00",
          "weighted_usd": "63855.00",
          "debt_usd": "52871.94",
          "health": "1.20773",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "22500.00",
          "weighted_usd": "18562.50",
          "debt_usd": "13687.88",
          "health": "1.35613",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "45600.00",
          "weighted_usd": "37620.00",
          "debt_usd": "36917.76",
          "health": "1.01902",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "33900.00",
          "weighted_usd": "27967.50",
          "debt_usd": "26782.70",
          "health": "1.04424",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "24900.00",
          "weighted_usd": "20542.50",
          "debt_usd": "18612.75",
          "health": "1.10368",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "51900.00",
          "weighted_usd": "42817.50",
          "debt_usd": "42077.93",
          "health": "1.01758",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "51600.00",
          "weighted_usd": "42570.00",
          "debt_usd": "28245.84",
          "health": "1.50712",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "26100.00",
          "weighted_usd": "21532.50",
          "debt_usd": "13176.59",
          "health": "1.63415",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "5400.00",
          "weighted_usd": "4455.00",
          "debt_usd": "3620.43",
          "health": "1.23052",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "73200.00",
          "weighted_usd": "60390.00",
          "debt_usd": "59683.62",
          "health": "1.01184",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "55800.00",
          "weighted_usd": "46035.00",
          "debt_usd": "39336.21",
          "health": "1.17030",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "68400.00",
          "weighted_usd": "56430.00",
          "debt_usd": "55848.60",
          "health": "1.01041",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Healthy",
          "collateral_usd": "62400.00",
          "weighted_usd": "51480.00",
          "debt_usd": "37961.04",
          "health": "1.35613",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Watch",
          "collateral_usd": "43500.00",
          "weighted_usd": "35887.50",
          "debt_usd": "34767.38",
          "health": "1.03222",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "13406.70",
          "health": "1.01233",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "52200.00",
          "weighted_usd": "40716.00",
          "debt_usd": "38059.02",
          "health": "1.06981",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "16800.00",
          "weighted_usd": "13104.00",
          "debt_usd": "12306.84",
          "health": "1.06477",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "54000.00",
          "weighted_usd": "42120.00",
          "debt_usd": "28379.70",
          "health": "1.48416",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "28800.00",
          "weighted_usd": "22464.00",
          "debt_usd": "18017.28",
          "health": "1.24680",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "49200.00",
          "weighted_usd": "38376.00",
          "debt_usd": "33834.84",
          "health": "1.13422",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "29808.00",
          "health": "0.94203",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "54225.72",
          "health": "1.01841",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "14400.00",
          "weighted_usd": "11232.00",
          "debt_usd": "7104.24",
          "health": "1.58103",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "12000.00",
          "weighted_usd": "9360.00",
          "debt_usd": "8500.80",
          "health": "1.10107",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "41400.00",
          "weighted_usd": "32292.00",
          "debt_usd": "21757.77",
          "health": "1.48416",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "30641.52",
          "health": "0.93168",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "13200.00",
          "weighted_usd": "10296.00",
          "debt_usd": "10990.32",
          "health": "0.93682",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "29400.00",
          "weighted_usd": "22932.00",
          "debt_usd": "23903.67",
          "health": "0.95935",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "38601.36",
          "health": "1.34576",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "15600.00",
          "weighted_usd": "12168.00",
          "debt_usd": "12378.60",
          "health": "0.98299",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "10800.00",
          "weighted_usd": "8424.00",
          "debt_usd": "7265.70",
          "health": "1.15942",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "24600.00",
          "weighted_usd": "19188.00",
          "debt_usd": "18614.82",
          "health": "1.03079",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "39495.60",
          "health": "1.42193",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "73800.00",
          "weighted_usd": "57564.00",
          "debt_usd": "50497.65",
          "health": "1.13993",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "52800.00",
          "weighted_usd": "41184.00",
          "debt_usd": "41957.52",
          "health": "0.98156",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "32400.00",
          "weighted_usd": "25272.00",
          "debt_usd": "18555.48",
          "health": "1.36197",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "70800.00",
          "weighted_usd": "55224.00",
          "debt_usd": "54307.14",
          "health": "1.01688",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "3970.26",
          "health": "1.65027",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "33600.00",
          "weighted_usd": "26208.00",
          "debt_usd": "17774.40",
          "health": "1.47448",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58200.00",
          "weighted_usd": "45396.00",
          "debt_usd": "29315.34",
          "health": "1.54854",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "40200.00",
          "weighted_usd": "31356.00",
          "debt_usd": "24409.44",
          "health": "1.28458",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "17400.00",
          "weighted_usd": "13572.00",
          "debt_usd": "12806.40",
          "health": "1.05978",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36000.00",
          "weighted_usd": "28080.00",
          "debt_usd": "23059.80",
          "health": "1.21770",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "24000.00",
          "weighted_usd": "18720.00",
          "debt_usd": "14131.20",
          "health": "1.32473",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "64800.00",
          "weighted_usd": "50544.00",
          "debt_usd": "46649.52",
          "health": "1.08348",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "64200.00",
          "weighted_usd": "50076.00",
          "debt_usd": "36988.83",
          "health": "1.35381",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "51000.00",
          "weighted_usd": "39780.00",
          "debt_usd": "38474.40",
          "health": "1.03393",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "68400.00",
          "weighted_usd": "53352.00",
          "debt_usd": "57343.14",
          "health": "0.93040",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "11400.00",
          "weighted_usd": "8892.00",
          "debt_usd": "5978.16",
          "health": "1.48741",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "30600.00",
          "weighted_usd": "23868.00",
          "debt_usd": "22838.31",
          "health": "1.04509",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "17298.99",
          "health": "1.65027",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "58800.00",
          "weighted_usd": "45864.00",
          "debt_usd": "36852.90",
          "health": "1.24452",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "6600.00",
          "weighted_usd": "5148.00",
          "debt_usd": "4713.39",
          "health": "1.09221",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "36600.00",
          "weighted_usd": "28548.00",
          "debt_usd": "28031.94",
          "health": "1.01841",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unlevered",
          "collateral_usd": "47400.00",
          "weighted_usd": "36972.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "40327.74",
          "health": "1.18370",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "50400.00",
          "weighted_usd": "39312.00",
          "debt_usd": "33906.60",
          "health": "1.15942",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "30000.00",
          "weighted_usd": "23400.00",
          "debt_usd": "18837.00",
          "health": "1.24224",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "38906.34",
          "health": "1.45550",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "67800.00",
          "weighted_usd": "52884.00",
          "debt_usd": "32357.55",
          "health": "1.63436",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "25200.00",
          "weighted_usd": "19656.00",
          "debt_usd": "17793.72",
          "health": "1.10466",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "21000.00",
          "weighted_usd": "16380.00",
          "debt_usd": "13886.25",
          "health": "1.17958",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "55200.00",
          "weighted_usd": "43056.00",
          "debt_usd": "26090.28",
          "health": "1.65027",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "59400.00",
          "weighted_usd": "46332.00",
          "debt_usd": "48568.41",
          "health": "0.95395",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "75000.00",
          "weighted_usd": "58500.00",
          "debt_usd": "58822.50",
          "health": "0.99452",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "61200.00",
          "weighted_usd": "47736.00",
          "debt_usd": "48702.96",
          "health": "0.98015",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "72000.00",
          "weighted_usd": "56160.00",
          "debt_usd": "49266.00",
          "health": "1.13993",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "16200.00",
          "weighted_usd": "12636.00",
          "debt_usd": "8383.50",
          "health": "1.50725",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "4743.06",
          "health": "1.38139",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "8400.00",
          "weighted_usd": "6552.00",
          "debt_usd": "5380.62",
          "health": "1.21770",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "35400.00",
          "weighted_usd": "27612.00",
          "debt_usd": "26380.08",
          "health": "1.04670",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "63000.00",
          "weighted_usd": "49140.00",
          "debt_usd": "42673.05",
          "health": "1.15155",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "72600.00",
          "weighted_usd": "56628.00",
          "debt_usd": "45836.01",
          "health": "1.23545",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "16415.10",
          "health": "1.11190",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "9600.00",
          "weighted_usd": "7488.00",
          "debt_usd": "5122.56",
          "health": "1.46177",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "66600.00",
          "weighted_usd": "51948.00",
          "debt_usd": "31631.67",
          "health": "1.64228",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Watch",
          "collateral_usd": "31800.00",
          "weighted_usd": "24804.00",
          "debt_usd": "24465.33",
          "health": "1.01384",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Healthy",
          "collateral_usd": "23400.00",
          "weighted_usd": "18252.00",
          "debt_usd": "11356.02",
          "health": "1.60725",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "12300.00",
          "weighted_usd": "10012.50",
          "debt_usd": "6615.43",
          "health": "1.51351",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "28800.00",
          "weighted_usd": "22788.00",
          "debt_usd": "22587.84",
          "health": "1.00886",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "54900.00",
          "weighted_usd": "44347.50",
          "debt_usd": "35481.87",
          "health": "1.24986",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "67500.00",
          "weighted_usd": "54121.50",
          "debt_usd": "53638.88",
          "health": "1.00900",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "44400.00",
          "weighted_usd": "35820.00",
          "debt_usd": "34873.98",
          "health": "1.02713",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "74700.00",
          "weighted_usd": "60709.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "74400.00",
          "weighted_usd": "59922.00",
          "debt_usd": "33908.54",
          "health": "1.76717",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "37500.00",
          "weighted_usd": "30397.50",
          "debt_usd": "27702.00",
          "health": "1.09730",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "44100.00",
          "weighted_usd": "34924.50",
          "debt_usd": "36007.65",
          "health": "0.96992",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "70800.00",
          "weighted_usd": "57978.00",
          "debt_usd": "46719.50",
          "health": "1.24098",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "29400.00",
          "weighted_usd": "24120.00",
          "debt_usd": "22670.93",
          "health": "1.06392",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "36600.00",
          "weighted_usd": "29439.00",
          "debt_usd": "23275.77",
          "health": "1.26479",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56400.00",
          "weighted_usd": "45045.00",
          "debt_usd": "33208.32",
          "health": "1.35644",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "28200.00",
          "weighted_usd": "22671.00",
          "debt_usd": "13426.02",
          "health": "1.68859",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "42600.00",
          "weighted_usd": "34443.00",
          "debt_usd": "35811.69",
          "health": "0.96178",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "54300.00",
          "weighted_usd": "43204.50",
          "debt_usd": "45834.63",
          "health": "0.94262",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "86400.00",
          "weighted_usd": "69795.00",
          "debt_usd": "45909.50",
          "health": "1.52027",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "74100.00",
          "weighted_usd": "59566.50",
          "debt_usd": "58180.36",
          "health": "1.02382",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64800.00",
          "weighted_usd": "52002.00",
          "debt_usd": "39680.93",
          "health": "1.31050",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56700.00",
          "weighted_usd": "45913.50",
          "debt_usd": "28233.77",
          "health": "1.62619",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "38400.00",
          "weighted_usd": "30357.00",
          "debt_usd": "31486.08",
          "health": "0.96414",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "24300.00",
          "weighted_usd": "19264.50",
          "debt_usd": "18667.26",
          "health": "1.03199",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "38100.00",
          "weighted_usd": "30244.50",
          "debt_usd": "30038.04",
          "health": "1.00687",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "38385.00",
          "debt_usd": "31363.20",
          "health": "1.22389",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55500.00",
          "weighted_usd": "44842.50",
          "debt_usd": "27991.98",
          "health": "1.60198",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "32100.00",
          "weighted_usd": "25834.50",
          "debt_usd": "25286.78",
          "health": "1.02166",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "38100.00",
          "weighted_usd": "30136.50",
          "debt_usd": "21863.69",
          "health": "1.37838",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64500.00",
          "weighted_usd": "51727.50",
          "debt_usd": "33823.80",
          "health": "1.52932",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66900.00",
          "weighted_usd": "54382.50",
          "debt_usd": "37715.54",
          "health": "1.44191",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "36900.00",
          "weighted_usd": "29227.50",
          "debt_usd": "27497.88",
          "health": "1.06290",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "55200.00",
          "weighted_usd": "45270.00",
          "debt_usd": "27900.29",
          "health": "1.62256",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "63300.00",
          "weighted_usd": "51331.50",
          "debt_usd": "48044.70",
          "health": "1.06841",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "85200.00",
          "weighted_usd": "69021.00",
          "debt_usd": "49596.62",
          "health": "1.39165",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53700.00",
          "weighted_usd": "42736.50",
          "debt_usd": "27722.09",
          "health": "1.54160",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "19800.00",
          "weighted_usd": "15930.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39900.00",
          "weighted_usd": "31675.50",
          "debt_usd": "21152.99",
          "health": "1.49745",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30000.00",
          "weighted_usd": "24237.00",
          "debt_usd": "18792.00",
          "health": "1.28975",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "63900.00",
          "weighted_usd": "52555.50",
          "debt_usd": "47912.22",
          "health": "1.09691",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "53100.00",
          "weighted_usd": "43321.50",
          "debt_usd": "34867.58",
          "health": "1.24246",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "41700.00",
          "weighted_usd": "33268.50",
          "debt_usd": "31554.39",
          "health": "1.05432",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "40200.00",
          "weighted_usd": "32193.00",
          "debt_usd": "31129.27",
          "health": "1.03417",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "29100.00",
          "weighted_usd": "23278.50",
          "debt_usd": "16297.46",
          "health": "1.42835",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64500.00",
          "weighted_usd": "52321.50",
          "debt_usd": "38591.64",
          "health": "1.35577",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "22500.00",
          "weighted_usd": "18265.50",
          "debt_usd": "17155.13",
          "health": "1.06473",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "50400.00",
          "weighted_usd": "41391.00",
          "debt_usd": "36862.56",
          "health": "1.12285",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "48900.00",
          "weighted_usd": "39478.50",
          "debt_usd": "36777.69",
          "health": "1.07344",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "63600.00",
          "weighted_usd": "51309.00",
          "debt_usd": "36061.20",
          "health": "1.42283",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "66000.00",
          "weighted_usd": "53343.00",
          "debt_usd": "46617.12",
          "health": "1.14428",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "29700.00",
          "weighted_usd": "24151.50",
          "debt_usd": "21039.48",
          "health": "1.14791",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "62700.00",
          "weighted_usd": "51592.50",
          "debt_usd": "45437.44",
          "health": "1.13546",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "76200.00",
          "weighted_usd": "61947.00",
          "debt_usd": "40571.93",
          "health": "1.52684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "30600.00",
          "weighted_usd": "24435.00",
          "debt_usd": "15483.60",
          "health": "1.57812",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "59700.00",
          "weighted_usd": "47902.50",
          "debt_usd": "35975.22",
          "health": "1.33154",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "66300.00",
          "weighted_usd": "53293.50",
          "debt_usd": "38732.46",
          "health": "1.37594",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "37800.00",
          "weighted_usd": "29754.00",
          "debt_usd": "22412.38",
          "health": "1.32757",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "38700.00",
          "weighted_usd": "31603.50",
          "debt_usd": "31019.99",
          "health": "1.01881",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "64200.00",
          "weighted_usd": "52425.00",
          "debt_usd": "39382.85",
          "health": "1.33116",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "56700.00",
          "weighted_usd": "45994.50",
          "debt_usd": "32455.08",
          "health": "1.41717",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "68700.00",
          "weighted_usd": "55111.50",
          "debt_usd": "39660.51",
          "health": "1.38958",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Liquidation eligible",
          "collateral_usd": "43500.00",
          "weighted_usd": "35239.50",
          "debt_usd": "36268.13",
          "health": "0.97164",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "39000.00",
          "weighted_usd": "31689.00",
          "debt_usd": "18111.60",
          "health": "1.74965",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "40800.00",
          "weighted_usd": "32202.00",
          "debt_usd": "21326.98",
          "health": "1.50992",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Healthy",
          "collateral_usd": "41100.00",
          "weighted_usd": "33664.50",
          "debt_usd": "21661.34",
          "health": "1.55413",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unlevered",
          "collateral_usd": "57300.00",
          "weighted_usd": "45733.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Watch",
          "collateral_usd": "76800.00",
          "weighted_usd": "62631.00",
          "debt_usd": "59262.72",
          "health": "1.05684",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "26750.00",
          "weighted_usd": "21400.00",
          "debt_usd": "14878.35",
          "health": "1.43833",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "12750.00",
          "weighted_usd": "10200.00",
          "debt_usd": "6744.75",
          "health": "1.51229",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "27818.64",
          "health": "1.52416",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "23750.00",
          "weighted_usd": "19000.00",
          "debt_usd": "15485.00",
          "health": "1.22699",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35000.00",
          "weighted_usd": "28000.00",
          "debt_usd": "20755.00",
          "health": "1.34907",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48250.00",
          "weighted_usd": "38600.00",
          "debt_usd": "30735.25",
          "health": "1.25589",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "13500.00",
          "weighted_usd": "10800.00",
          "debt_usd": "6458.94",
          "health": "1.67210",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "5471.55",
          "health": "1.27934",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "48000.00",
          "weighted_usd": "38400.00",
          "debt_usd": "25297.92",
          "health": "1.51791",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8750.00",
          "weighted_usd": "7000.00",
          "debt_usd": "4068.75",
          "health": "1.72043",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "62250.00",
          "weighted_usd": "49800.00",
          "debt_usd": "42890.25",
          "health": "1.16110",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "35500.00",
          "weighted_usd": "28400.00",
          "debt_usd": "20051.82",
          "health": "1.41633",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "40880.70",
          "health": "1.19861",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "16000.00",
          "weighted_usd": "12800.00",
          "debt_usd": "11439.36",
          "health": "1.11894",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "8000.00",
          "weighted_usd": "6400.00",
          "debt_usd": "3536.00",
          "health": "1.80995",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "41500.00",
          "weighted_usd": "33200.00",
          "debt_usd": "18011.00",
          "health": "1.84332",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "63500.00",
          "weighted_usd": "50800.00",
          "debt_usd": "45339.00",
          "health": "1.12045",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "61250.00",
          "weighted_usd": "49000.00",
          "debt_usd": "34331.85",
          "health": "1.42725",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "51250.00",
          "weighted_usd": "41000.00",
          "debt_usd": "33210.00",
          "health": "1.23457",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "28750.00",
          "weighted_usd": "23000.00",
          "debt_usd": "17450.10",
          "health": "1.31804",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24250.00",
          "weighted_usd": "19400.00",
          "debt_usd": "11156.94",
          "health": "1.73883",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "49250.00",
          "weighted_usd": "39400.00",
          "debt_usd": "22655.00",
          "health": "1.73913",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24750.00",
          "weighted_usd": "19800.00",
          "debt_usd": "16929.00",
          "health": "1.16959",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "42500.00",
          "weighted_usd": "34000.00",
          "debt_usd": "25107.30",
          "health": "1.35419",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "25000.00",
          "weighted_usd": "20000.00",
          "debt_usd": "17739.00",
          "health": "1.12746",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "24500.00",
          "weighted_usd": "19600.00",
          "debt_usd": "11192.58",
          "health": "1.75116",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53500.00",
          "weighted_usd": "42800.00",
          "debt_usd": "33685.74",
          "health": "1.27057",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unlevered",
          "collateral_usd": "21750.00",
          "weighted_usd": "17400.00",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "39000.00",
          "weighted_usd": "31200.00",
          "debt_usd": "16185.00",
          "health": "1.92771",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "53000.00",
          "weighted_usd": "42400.00",
          "debt_usd": "33428.16",
          "health": "1.26839",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "10750.00",
          "weighted_usd": "8600.00",
          "debt_usd": "7465.23",
          "health": "1.15201",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Watch",
          "collateral_usd": "32000.00",
          "weighted_usd": "25600.00",
          "debt_usd": "22720.00",
          "health": "1.12676",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "54250.00",
          "weighted_usd": "43400.00",
          "debt_usd": "24629.50",
          "health": "1.76211",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "57750.00",
          "weighted_usd": "46200.00",
          "debt_usd": "31434.48",
          "health": "1.46972",
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Healthy",
          "collateral_usd": "22250.00",
          "weighted_usd": "17800.00",
          "debt_usd": "12927.25",
          "health": "1.37694",
          "uncovered_usd": "0.00",
          "price_warnings": []
        }
      ]
    },
    {
      "id": "oracle",
      "name": "Oracle quality incident",
      "rationale": "USDC is stale and WBTC differs from its reference by 250 basis points.",
      "status": "Partial pricing",
      "positions": 240,
      "valued_positions": 3,
      "unpriced": 237,
      "eligible_count": 0,
      "known_debt_usd": "0.00",
      "eligible_debt_usd": "0.00",
      "eligible_debt_pct": "0.00",
      "hypothetical_capacity_usd": "4000000.00",
      "beyond_capacity_usd": "0.00",
      "shortfall_usd": "0.00",
      "bands": {
        "Liquidation eligible": 0,
        "Watch": 0,
        "Healthy": 0,
        "Unlevered": 3,
        "Unpriced": 237
      },
      "cohorts": [
        {
          "cohort": "ETH collateral",
          "positions": 75,
          "eligible": 0,
          "unpriced": 72,
          "known_debt_usd": "0.00"
        },
        {
          "cohort": "BTC collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 65,
          "known_debt_usd": "0.00"
        },
        {
          "cohort": "Mixed collateral",
          "positions": 65,
          "eligible": 0,
          "unpriced": 65,
          "known_debt_usd": "0.00"
        },
        {
          "cohort": "Stablecoin collateral",
          "positions": 35,
          "eligible": 0,
          "unpriced": 35,
          "known_debt_usd": "0.00"
        }
      ],
      "quotes": [
        {
          "asset": "WETH",
          "status": "Accepted",
          "mark_usd": "3000.00"
        },
        {
          "asset": "WBTC",
          "status": "Divergent mark",
          "mark_usd": "58500.00"
        },
        {
          "asset": "USDC",
          "status": "Stale mark",
          "mark_usd": "1.00"
        }
      ],
      "position_details": [
        {
          "position": "P-001",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "23700.00",
          "weighted_usd": "19552.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-002",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-003",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-004",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-005",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-006",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-007",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-008",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-009",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-010",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-011",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-012",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-013",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-014",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-015",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-016",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-017",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-018",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-019",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-020",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-021",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-022",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-023",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-024",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-025",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-026",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-027",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-028",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-029",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-030",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "6900.00",
          "weighted_usd": "5692.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-031",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-032",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-033",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-034",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-035",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-036",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-037",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-038",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-039",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-040",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-041",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-042",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-043",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-044",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-045",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-046",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-047",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-048",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-049",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-050",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-051",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-052",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-053",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-054",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-055",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-056",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-057",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-058",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-059",
          "cohort": "ETH collateral",
          "state": "Unlevered",
          "collateral_usd": "19500.00",
          "weighted_usd": "16087.50",
          "debt_usd": "0.00",
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": []
        },
        {
          "position": "P-060",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-061",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-062",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-063",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-064",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-065",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-066",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-067",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-068",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-069",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-070",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-071",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-072",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-073",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-074",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-075",
          "cohort": "ETH collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-076",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-077",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-078",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-079",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-080",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-081",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-082",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-083",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-084",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-085",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-086",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-087",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-088",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-089",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-090",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-091",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-092",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-093",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-094",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-095",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-096",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-097",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-098",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-099",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-100",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-101",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-102",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-103",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-104",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-105",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-106",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-107",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-108",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-109",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-110",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-111",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-112",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-113",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-114",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-115",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-116",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-117",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-118",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-119",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-120",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-121",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-122",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-123",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-124",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-125",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-126",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-127",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-128",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-129",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-130",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-131",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-132",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-133",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-134",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-135",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-136",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-137",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-138",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-139",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-140",
          "cohort": "BTC collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-141",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-142",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-143",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-144",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-145",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-146",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-147",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-148",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-149",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-150",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-151",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-152",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-153",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-154",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-155",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-156",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-157",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-158",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-159",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-160",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-161",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-162",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-163",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-164",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-165",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-166",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-167",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-168",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-169",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-170",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-171",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-172",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-173",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-174",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-175",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-176",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-177",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-178",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-179",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-180",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-181",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-182",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-183",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-184",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-185",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-186",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-187",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-188",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-189",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-190",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-191",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-192",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-193",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-194",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-195",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-196",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-197",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-198",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-199",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-200",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-201",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-202",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-203",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-204",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-205",
          "cohort": "Mixed collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-206",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-207",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-208",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-209",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-210",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-211",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-212",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-213",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-214",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-215",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-216",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-217",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-218",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-219",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-220",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-221",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-222",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-223",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-224",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-225",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-226",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-227",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-228",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-229",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-230",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-231",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-232",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-233",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-234",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-235",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-236",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-237",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-238",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        },
        {
          "position": "P-239",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark"
          ]
        },
        {
          "position": "P-240",
          "cohort": "Stablecoin collateral",
          "state": "Unpriced",
          "collateral_usd": null,
          "weighted_usd": null,
          "debt_usd": null,
          "health": null,
          "uncovered_usd": "0.00",
          "price_warnings": [
            "USDC: Stale mark",
            "WBTC: Divergent mark"
          ]
        }
      ]
    }
  ],
  "history": [
    {
      "name": "November 2022 window",
      "points": [
        {
          "date": "2022-11-01",
          "weth_factor": "1.000000000",
          "wbtc_factor": "1.000000000",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-02",
          "weth_factor": "0.961856245",
          "wbtc_factor": "0.983972855",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-03",
          "weth_factor": "0.969947536",
          "wbtc_factor": "0.986681888",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-04",
          "weth_factor": "1.042053173",
          "wbtc_factor": "1.032450293",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-05",
          "weth_factor": "1.030895174",
          "wbtc_factor": "1.040079826",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-06",
          "weth_factor": "0.993727190",
          "wbtc_factor": "1.020974012",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-07",
          "weth_factor": "0.993727190",
          "wbtc_factor": "1.005559671",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2022-11-08",
          "weth_factor": "0.845403741",
          "wbtc_factor": "0.905790290",
          "eligible_count": 22,
          "eligible_debt_usd": "716194.20",
          "eligible_debt_pct": "13.11"
        },
        {
          "date": "2022-11-09",
          "weth_factor": "0.696915552",
          "wbtc_factor": "0.775988629",
          "eligible_count": 81,
          "eligible_debt_usd": "2267070.90",
          "eligible_debt_pct": "43.34"
        },
        {
          "date": "2022-11-10",
          "weth_factor": "0.820762368",
          "wbtc_factor": "0.857139021",
          "eligible_count": 36,
          "eligible_debt_usd": "1106180.70",
          "eligible_debt_pct": "20.43"
        },
        {
          "date": "2022-11-11",
          "weth_factor": "0.814381843",
          "wbtc_factor": "0.830758173",
          "eligible_count": 48,
          "eligible_debt_usd": "1421474.70",
          "eligible_debt_pct": "26.33"
        },
        {
          "date": "2022-11-12",
          "weth_factor": "0.795278285",
          "wbtc_factor": "0.819513341",
          "eligible_count": 56,
          "eligible_debt_usd": "1621085.10",
          "eligible_debt_pct": "30.18"
        },
        {
          "date": "2022-11-13",
          "weth_factor": "0.772651815",
          "wbtc_factor": "0.795980689",
          "eligible_count": 64,
          "eligible_debt_usd": "1866359.10",
          "eligible_debt_pct": "34.99"
        },
        {
          "date": "2022-11-14",
          "weth_factor": "0.786673763",
          "wbtc_factor": "0.810108874",
          "eligible_count": 60,
          "eligible_debt_usd": "1722729.30",
          "eligible_debt_pct": "32.16"
        }
      ],
      "peak": {
        "date": "2022-11-09",
        "weth_factor": "0.696915552",
        "wbtc_factor": "0.775988629",
        "eligible_count": 81,
        "eligible_debt_usd": "2267070.90",
        "eligible_debt_pct": "43.34"
      }
    },
    {
      "name": "July\u2013August 2024 window",
      "points": [
        {
          "date": "2024-07-29",
          "weth_factor": "1.000000000",
          "wbtc_factor": "1.000000000",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2024-07-30",
          "weth_factor": "0.988159937",
          "wbtc_factor": "0.990987615",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2024-07-31",
          "weth_factor": "0.974155627",
          "wbtc_factor": "0.967623438",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2024-08-01",
          "weth_factor": "0.964729997",
          "wbtc_factor": "0.977785865",
          "eligible_count": 0,
          "eligible_debt_usd": "0.00",
          "eligible_debt_pct": "0.00"
        },
        {
          "date": "2024-08-02",
          "weth_factor": "0.900013564",
          "wbtc_factor": "0.919825165",
          "eligible_count": 5,
          "eligible_debt_usd": "151841.40",
          "eligible_debt_pct": "2.74"
        },
        {
          "date": "2024-08-03",
          "weth_factor": "0.874657503",
          "wbtc_factor": "0.908695708",
          "eligible_count": 10,
          "eligible_debt_usd": "311657.10",
          "eligible_debt_pct": "5.67"
        },
        {
          "date": "2024-08-04",
          "weth_factor": "0.810329912",
          "wbtc_factor": "0.870595891",
          "eligible_count": 38,
          "eligible_debt_usd": "1165790.10",
          "eligible_debt_pct": "21.57"
        },
        {
          "date": "2024-08-05",
          "weth_factor": "0.729565493",
          "wbtc_factor": "0.809164995",
          "eligible_count": 69,
          "eligible_debt_usd": "2040962.10",
          "eligible_debt_pct": "38.63"
        },
        {
          "date": "2024-08-06",
          "weth_factor": "0.742270652",
          "wbtc_factor": "0.839401870",
          "eligible_count": 62,
          "eligible_debt_usd": "1876374.30",
          "eligible_debt_pct": "35.35"
        },
        {
          "date": "2024-08-07",
          "weth_factor": "0.706443008",
          "wbtc_factor": "0.825923355",
          "eligible_count": 72,
          "eligible_debt_usd": "2122359.90",
          "eligible_debt_pct": "40.36"
        },
        {
          "date": "2024-08-08",
          "weth_factor": "0.808907175",
          "wbtc_factor": "0.924131197",
          "eligible_count": 26,
          "eligible_debt_usd": "765971.10",
          "eligible_debt_pct": "14.13"
        },
        {
          "date": "2024-08-09",
          "weth_factor": "0.783692785",
          "wbtc_factor": "0.911499301",
          "eligible_count": 38,
          "eligible_debt_usd": "1161274.80",
          "eligible_debt_pct": "21.57"
        },
        {
          "date": "2024-08-10",
          "weth_factor": "0.786933128",
          "wbtc_factor": "0.912590935",
          "eligible_count": 35,
          "eligible_debt_usd": "1026251.40",
          "eligible_debt_pct": "19.05"
        },
        {
          "date": "2024-08-11",
          "weth_factor": "0.770321472",
          "wbtc_factor": "0.879455066",
          "eligible_count": 46,
          "eligible_debt_usd": "1395836.10",
          "eligible_debt_pct": "26.06"
        }
      ],
      "peak": {
        "date": "2024-08-07",
        "weth_factor": "0.706443008",
        "wbtc_factor": "0.825923355",
        "eligible_count": 72,
        "eligible_debt_usd": "2122359.90",
        "eligible_debt_pct": "40.36"
      }
    }
  ],
  "frontier": {
    "watch_limit_pct": "15",
    "first_grid_breach": {
      "weth_drawdown_pct": 18,
      "eligible_count": 32,
      "eligible_debt_pct": "18.49",
      "limit_breached": true
    },
    "points": [
      {
        "weth_drawdown_pct": 0,
        "eligible_count": 0,
        "eligible_debt_pct": "0.00",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 2,
        "eligible_count": 0,
        "eligible_debt_pct": "0.00",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 4,
        "eligible_count": 0,
        "eligible_debt_pct": "0.00",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 6,
        "eligible_count": 0,
        "eligible_debt_pct": "0.00",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 8,
        "eligible_count": 0,
        "eligible_debt_pct": "0.00",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 10,
        "eligible_count": 1,
        "eligible_debt_pct": "0.72",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 12,
        "eligible_count": 8,
        "eligible_debt_pct": "4.39",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 14,
        "eligible_count": 14,
        "eligible_debt_pct": "8.01",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 16,
        "eligible_count": 24,
        "eligible_debt_pct": "14.19",
        "limit_breached": false
      },
      {
        "weth_drawdown_pct": 18,
        "eligible_count": 32,
        "eligible_debt_pct": "18.49",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 20,
        "eligible_count": 41,
        "eligible_debt_pct": "22.87",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 22,
        "eligible_count": 50,
        "eligible_debt_pct": "27.60",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 24,
        "eligible_count": 56,
        "eligible_debt_pct": "32.00",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 26,
        "eligible_count": 63,
        "eligible_debt_pct": "35.76",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 28,
        "eligible_count": 68,
        "eligible_debt_pct": "38.41",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 30,
        "eligible_count": 76,
        "eligible_debt_pct": "41.68",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 32,
        "eligible_count": 79,
        "eligible_debt_pct": "43.15",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 34,
        "eligible_count": 87,
        "eligible_debt_pct": "46.85",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 36,
        "eligible_count": 92,
        "eligible_debt_pct": "49.36",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 38,
        "eligible_count": 99,
        "eligible_debt_pct": "52.78",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 40,
        "eligible_count": 103,
        "eligible_debt_pct": "55.16",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 42,
        "eligible_count": 109,
        "eligible_debt_pct": "57.60",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 44,
        "eligible_count": 118,
        "eligible_debt_pct": "61.82",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 46,
        "eligible_count": 125,
        "eligible_debt_pct": "66.62",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 48,
        "eligible_count": 133,
        "eligible_debt_pct": "70.87",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 50,
        "eligible_count": 141,
        "eligible_debt_pct": "73.10",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 52,
        "eligible_count": 141,
        "eligible_debt_pct": "73.55",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 54,
        "eligible_count": 144,
        "eligible_debt_pct": "75.35",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 56,
        "eligible_count": 148,
        "eligible_debt_pct": "77.88",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 58,
        "eligible_count": 151,
        "eligible_debt_pct": "78.97",
        "limit_breached": true
      },
      {
        "weth_drawdown_pct": 60,
        "eligible_count": 152,
        "eligible_debt_pct": "80.17",
        "limit_breached": true
      }
    ]
  }
};
