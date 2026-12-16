"""Parse the selected Aave V3 reserve fields from a uint256 bit map."""

from .liquidation import RESERVES, Reserve


def decode_configuration(word):
    if type(word) is not int or not 0 <= word < 2**256:
        raise ValueError("Reserve configuration is one ABI word")

    def bits(offset, width):
        return (word >> offset) & ((1 << width) - 1)

    return {
        "ltv_bps": bits(0, 16),
        "threshold_bps": bits(16, 16),
        "bonus_bps": bits(32, 16),
        "decimals": bits(48, 8),
        "active": bool(bits(56, 1)),
        "frozen": bool(bits(57, 1)),
        "borrowing": bool(bits(58, 1)),
        "paused": bool(bits(60, 1)),
        "protocol_fee_bps": bits(152, 16),
    }


def validated_reserves(witness):
    if witness["oracle_unit"] != 10**8 or set(witness["assets"]) != RESERVES.keys():
        raise ValueError("Expected USD8 marks and the three supported reserves")
    config = {}
    for asset, record in witness["assets"].items():
        actual = decode_configuration(int(record["configuration_word"], 16))
        if actual != record["decoded"] or not actual["active"] or actual["paused"]:
            raise ValueError("Decoded reserve witness or activity flags do not agree")
        if (actual["decimals"] != RESERVES[asset].decimals or not 0 < actual["threshold_bps"] <= 10_000
                or not 10_000 <= actual["bonus_bps"] <= 20_000 or not 0 <= actual["protocol_fee_bps"] <= 10_000):
            raise ValueError("Observed reserve parameters are outside the supported policy")
        if (int(record["oracle_price"]) <= 0 or min(int(record["normalized_income_ray"]),
                                                   int(record["normalized_debt_ray"])) < 10**27):
            raise ValueError("Reserve snapshot contains an unusable mark or index")
        config[asset] = Reserve(actual["decimals"], actual["threshold_bps"], actual["bonus_bps"], actual["protocol_fee_bps"])
    return config
