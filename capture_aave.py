"""Capture a pinned Aave V3 market-configuration witness using only eth_call."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path

from capture_amm import HEIGHT, RPC, USDC, WETH, anchored_reader
from treasury.reserve_config import decode_configuration, validated_reserves


POOL = "0x87870bca3f3fd6335c3f4ce8392d69350b4fa4e2"
ORACLE = "0x54586be62e3c3580375ae3723c145253060ca0c2"
TOKENS = {"USDC": USDC, "WETH": WETH, "WBTC": "0x2260fac5e5542a773aa44fbcfedf7c193bc2c599"}


def capture(url, height):
    block, call = anchored_reader(url, height)
    oracle_unit = call(ORACLE, "0x8c89b64f", 1)[0]  # BASE_CURRENCY_UNIT()

    def observe(item):
        asset, address = item
        parameter = address[2:].zfill(64)
        word = call(POOL, "0xc44b11f7" + parameter, 1)[0]  # getConfiguration(address)
        return asset, {
            "address": address, "configuration_word": f"0x{word:064x}", "decoded": decode_configuration(word),
            "normalized_income_ray": str(call(POOL, "0xd15e0053" + parameter, 1)[0]),
            "normalized_debt_ray": str(call(POOL, "0x386497fd" + parameter, 1)[0]),
            "oracle_price": str(call(ORACLE, "0xb3596f07" + parameter, 1)[0]),
        }

    with ThreadPoolExecutor(max_workers=3) as executor:
        assets = dict(executor.map(observe, TOKENS.items()))
    result = {"network": "Ethereum mainnet", "height": height, "block_hash": block["hash"], "source": url,
              "pool": POOL, "oracle": ORACLE, "oracle_unit": oracle_unit, "assets": assets}
    validated_reserves(result)
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--rpc", default=RPC)
    parser.add_argument("--height", type=int, default=HEIGHT)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    witness = capture(args.rpc, args.height)
    if args.rpc != RPC:
        witness["source"] = "Operator-supplied Ethereum RPC"
    args.out.write_text(json.dumps(witness, indent=2) + "\n")
    print(f"Validated {len(witness['assets'])} Aave V3 reserve configurations at block {args.height}")
