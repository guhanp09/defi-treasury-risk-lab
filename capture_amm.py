"""Compare the integer AMM model with a pinned, read-only Uniswap V2 witness."""

import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
from urllib.request import Request, urlopen

from treasury.execution import amount_out


PAIR = "0xb4e16d0168e52d35cacd2c6185b44281ec28c9dc"
ROUTER = "0x7a250d5630b4cf539739df2c5dacb4c659f2488d"
USDC = "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"
WETH = "0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2"
RPC = "https://ethereum-rpc.publicnode.com"
HEIGHT = int("1969313", 16)


def words(result, count):
    if not isinstance(result, str) or not result.startswith("0x") or len(result) != 2 + count * 64:
        raise ValueError("Wrong ABI response length")
    return [int(result[2 + 64*i:2 + 64*(i + 1)], 16) for i in range(count)]


def anchored_reader(url, height):
    def rpc(method, params):
        body = json.dumps({"id": 1, "jsonrpc": "2.0", "method": method, "params": params}).encode()
        req = Request(url, body, {"Content-Type": "application/json", "User-Agent": "TreasuryEvidence/2.0"})
        with urlopen(req, timeout=20) as response:
            reply = json.load(response)
        if reply.get("id") != 1 or reply.get("result") is None:
            raise ValueError(f"Provider did not return an anchored {method} result")
        return reply["result"]

    if int(rpc("eth_chainId", []), 16) != 1:
        raise ValueError("RPC is not Ethereum mainnet")
    final = rpc("eth_getBlockByNumber", ["finalized", False])
    if int(final["number"], 16) < height:
        raise ValueError("The reserve snapshot has not finalized")
    block = rpc("eth_getBlockByNumber", [hex(height), False])
    if int(block["number"], 16) != height:
        raise ValueError("RPC returned a different block height")
    block_id = {"blockHash": block["hash"], "requireCanonical": True}

    def call(to, data, count):
        return words(rpc("eth_call", [{"to": to, "data": data}, block_id]), count)

    return block, call


def capture(url, height):
    block, call = anchored_reader(url, height)
    token0 = "0x" + format(call(PAIR, "0x0dfe1681", 1)[0], "040x")
    token1 = "0x" + format(call(PAIR, "0xd21220a7", 1)[0], "040x")
    if (token0, token1) != (USDC, WETH):
        raise ValueError("Unexpected pair token order")
    r0, r1, updated = call(PAIR, "0x0902f1ac", 3)
    cases = [
        ("USDC", n * 10**6, r0, r1) for n in (1, 10, 100, 1_000, 10_000, 100_000)
    ] + [
        ("WETH", n * 10**15, r1, r0) for n in (1, 10, 100, 1_000, 10_000, 100_000)
    ]

    def check(case):
        asset, amount, rin, rout = case
        calldata = "0x054d50d4" + "".join(format(value, "064x") for value in (amount, rin, rout))
        external = call(ROUTER, calldata, 1)[0]
        local = amount_out(amount, rin, rout)
        if external != local:
            raise ValueError("Router amountOut differs from the local integer kernel")
        return {"in_asset": asset, "in_units": str(amount), "reserve_in": str(rin), "reserve_out": str(rout),
                "router_out_units": str(external)}

    with ThreadPoolExecutor(max_workers=4) as executor:
        vectors = list(executor.map(check, cases))
    return {"network": "Ethereum mainnet", "height": height, "block_hash": block["hash"], "pair": PAIR,
            "router": ROUTER, "tokens": [token0, token1], "source": url,
            "reserve0_usdc_units": str(r0), "reserve1_weth_units": str(r1), "pair_last_update_u32": updated,
            "vectors": vectors, "scope": "Historical eth_call parity for the swap kernel using EIP-1898. No transactions submitted."}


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
    print(f"Validated {len(witness['vectors'])} anchored router quotes at block {args.height}")
