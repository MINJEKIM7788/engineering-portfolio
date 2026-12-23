"""Topic: IEEE very inverse time-overcurrent relay operating time with CT ratio and time dial."""
from math import *


def solve(v):
    fault = float(v["If"])
    ct_primary = float(v["CT"])
    pickup = float(v["Is"])
    dial = float(v["k"])

    alpha = 2.0
    beta = 19.61
    constant = 0.491
    secondary = 5.0

    ratio = ct_primary / secondary
    relay_current = fault / ratio
    multiple = relay_current / pickup

    # The relay operates only above pickup; otherwise it never trips.
    if multiple > 1.0:
        time = dial * (beta / (multiple ** alpha - 1.0) + constant)
    else:
        time = float("inf")

    return {
        "CTR": ratio,
        "Ir": relay_current,
        "M": multiple,
        "top": time,
    }
