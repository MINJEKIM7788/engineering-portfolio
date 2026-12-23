"""Voltage drop in a two-wire copper circuit."""
from math import *


def solve(v):
    awg = float(v["awg"])
    length = float(v["L"])
    current = float(v["I"])
    supply = float(v["Vs"])

    rho = 0.021  # ohm mm^2 / m, warm copper

    # AWG is a geometric series: #36 is 0.005 in diameter, #0000 is 0.46 in,
    # with 39 steps between them.
    diameter_mm = 0.127 * 92.0 ** ((36.0 - awg) / 39.0)
    area = pi * diameter_mm ** 2 / 4.0

    resistance = rho * (2.0 * length) / area
    drop = current * resistance
    percent = 100.0 * drop / supply
    loss = current ** 2 * resistance

    return {
        "A": area,
        "R": resistance,
        "Vd": drop,
        "pct": percent,
        "Ploss": loss,
    }
