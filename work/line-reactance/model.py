"""Reactance of a three-phase overhead line with three wires in a flat row."""
from math import *


def solve(v):
    dm = (v["s"] * v["s"] * 2 * v["s"]) ** (1 / 3)     # inches
    henry = 2e-7 * log(dm / v["r"])                    # per metre
    ohm = 2 * pi * v["f"] * henry                      # per metre
    return {"X": ohm * 1609.344, "Xk": ohm * 1000, "Dm": dm, "L": henry * 1e6}
