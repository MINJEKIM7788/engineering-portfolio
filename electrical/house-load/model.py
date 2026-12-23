"""House service size: calculated load and minimum service current for a single dwelling (Canadian code method)."""
from math import *


def solve(v):
    area = float(v["A"])
    range_kw = float(v["R"])
    ac_w = 1000.0 * float(v["ac"])
    ev_w = 1000.0 * float(v["ev"])
    other_w = 1000.0 * float(v["oth"])

    # 5000 W covers the first 90 m2; each further 90 m2 or portion adds 1000 W.
    extra_blocks = max(0, int(ceil((area - 90.0) / 90.0 - 1e-9)))
    basic = 5000.0 + 1000.0 * extra_blocks

    # Single range: 6000 W plus 40% of the rating above 12 kW.
    range_load = 6000.0 + 0.40 * 1000.0 * max(0.0, range_kw - 12.0)

    # Other loads at 25% because an electric range is present.
    other_load = 0.25 * other_w

    # The minimum depends on the floor area excluding the basement.
    minimum = 24000.0 if area >= 80.0 else 14400.0
    total = max(basic + range_load + ac_w + ev_w + other_load, minimum)

    return {
        "Pb": basic,
        "Pr": range_load,
        "Po": other_load,
        "P": total,
        "I": total / 240.0,
    }
