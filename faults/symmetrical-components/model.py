"""Symmetrical components of three phase currents."""
from math import *
import cmath


def solve(v):
    """Return sequence current magnitudes, neutral current and unbalance."""
    ia = complex(v["Ia"], 0.0)
    ib = cmath.rect(v["Ib"], radians(v["angB"]))
    ic = cmath.rect(v["Ic"], radians(v["angC"]))
    a = cmath.rect(1.0, 2.0 * pi / 3.0)
    a2 = a.conjugate()

    i0 = abs(ia + ib + ic) / 3.0
    i1 = abs(ia + a * ib + a2 * ic) / 3.0
    i2 = abs(ia + a2 * ib + a * ic) / 3.0

    return {
        "I0": i0,
        "I1": i1,
        "I2": i2,
        "In": 3.0 * i0,
        "unb": 100.0 * i2 / i1,
    }
