"""Delay-and-sum microphone array: response of a uniform line array to off-axis sound."""
from math import *
import cmath


def solve(v):
    """Return phase step, side noise level, reduction, random noise gain and fmax."""
    c = 343.0
    n = int(round(v["N"]))
    d = v["d"] / 100.0
    f = v["f"]
    a = radians(v["a"])

    delay = d * sin(a) / c
    p = 2.0 * pi * f * delay

    total = sum(cmath.exp(1j * k * p) for k in range(n))
    ratio = abs(total) / n

    floor_db = -60.0
    if ratio > 10.0 ** (floor_db / 20.0):
        level = 20.0 * log10(ratio)
    else:
        level = floor_db

    cut = 100.0 * (1.0 - 10.0 ** (level / 20.0))
    gain = 10.0 * log10(n)
    fmax = c / (2.0 * d)

    return {
        "ph": degrees(p),
        "L": level,
        "cut": cut,
        "G": gain,
        "fmax": fmax,
    }
