"""Motor load test in star and delta: values between the real readings."""
from math import *

STAR = ([0, 0.1, 0.3, 0.5, 0.7, 0.9], [1763, 1748, 1713, 1669, 1609, 1504], [0.26, 0.30, 0.39, 0.51, 0.67, 0.90])
DELTA = ([0, 0.5, 1.0, 1.5, 2.0, 2.5], [1793, 1764, 1734, 1700, 1652, 1584], [0.72, 0.82, 1.03, 1.28, 1.66, 2.16])


def between(x, xs, ys):
    """Go straight between the two nearest readings."""
    for x1, x2, y1, y2 in zip(xs, xs[1:], ys, ys[1:]):
        if x1 <= x <= x2 + 1e-9:
            return y1 + (y2 - y1) * (x - x1) / (x2 - x1)
    return nan


def solve(v):
    torque, speed, current = DELTA if v["con"] else STAR
    n = between(v["T"], torque, speed)
    return {"n": n, "slip": (1800 - n) / 1800 * 100, "I": between(v["T"], torque, current),
            "P": v["T"] * 2 * pi * n / 60, "left": torque[-1] - v["T"]}
