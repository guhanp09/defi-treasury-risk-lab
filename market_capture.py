"""Fetch pinned public daily closes and retain normalised, attributable inputs."""

from datetime import datetime, timedelta, timezone
from decimal import Decimal
from hashlib import sha256
import json
from pathlib import Path
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen


ENDPOINT = "https://api.exchange.coinbase.com/products"
WINDOWS = (
    ("November 2022 window", "2022-11-01", "2022-11-15"),
    ("July–August 2024 window", "2024-07-29", "2024-08-12"),
)


def read_candles(request):
    for attempt in range(3):
        try:
            with urlopen(request, timeout=12) as response:
                return json.load(response, parse_float=Decimal)
        except HTTPError as error:
            if error.code not in {429, 500, 502, 503, 504} or attempt == 2:
                raise
        except (URLError, TimeoutError):
            if attempt == 2:
                raise
        sleep(0.6 * (attempt + 1))
    raise RuntimeError("Market data is unavailable")


def capture_pair(pair, start, end):
    start_dt = datetime.fromisoformat(start).replace(tzinfo=timezone.utc)
    end_dt = datetime.fromisoformat(end).replace(tzinfo=timezone.utc)
    params = urlencode({"start": start + "T00:00:00Z", "end": end + "T00:00:00Z", "granularity": 86400})
    request = Request(f"{ENDPOINT}/{pair}/candles?{params}",
                      headers={"User-Agent": "DeFiTreasuryRiskLab/1.0"})
    candles = read_candles(request)
    day_count = (end_dt - start_dt).days
    expected = {int((start_dt + timedelta(days=day)).timestamp()) for day in range(day_count)}
    closes = {}
    for row in candles:
        stamp, close = row[0], Decimal(row[4])
        if stamp in expected:
            if stamp in closes or not close.is_finite() or close <= 0:
                raise ValueError(f"Conflicting or invalid close for {pair}")
            closes[stamp] = close
    if set(closes) != expected:
        raise ValueError(f"Missing UTC daily observations for {pair}")
    first = closes[min(closes)]
    return {
        "pair": pair,
        "source": request.full_url,
        "selected_close_hash": sha256(json.dumps(
            [(stamp, str(closes[stamp])) for stamp in sorted(expected)], separators=(",", ":")
        ).encode()).hexdigest(),
        "normalised_closes": [
            {"date": datetime.fromtimestamp(stamp, timezone.utc).date().isoformat(),
             "multiplier": str((closes[stamp] / first).quantize(Decimal(".000000001")))}
            for stamp in sorted(expected)
        ],
    }


def capture():
    return {
        "method": "Daily close divided by the first daily close in each UTC window",
        "windows": [
            {"name": name, "start": start, "excluded_end": end,
             "markets": {asset: capture_pair(pair, start, end)
                         for asset, pair in (("WETH", "ETH-USD"), ("WBTC", "BTC-USD"))}}
            for name, start, end in WINDOWS
        ],
    }


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=Path("evidence/market-multipliers.json"))
    args = parser.parse_args()
    result = capture()
    args.out.write_text(json.dumps(result, indent=2) + "\n")
    observations = sum(len(market["normalised_closes"]) for window in result["windows"]
                       for market in window["markets"].values())
    print(f"Validated {observations} daily close observations across two pairs and two pinned windows.")
