"""Ground rod: resistance to earth, voltage rise and soil heating power."""
from math import *


def solve(v):
    """Compute K, R (ohm), V (volt) and P (kW) for a single driven rod.

    A rod in uniform soil is half of a thin conductor of length 2L and
    radius a = d/2 in an infinite medium (method of images). The average
    potential method gives R = rho/(2*pi*L) * (ln(4L/a) - 1), which equals
    ln(8L/d) - 1 in terms of the diameter.
    """
    rho = float(v["rho"])
    length = float(v["L"])
    diameter = float(v["d"]) / 1000.0
    current = float(v["I"])

    radius = diameter / 2.0
    shape = log(4.0 * length / radius) - 1.0
    resistance = rho * shape / (2.0 * pi * length)
    voltage = current * resistance
    power = current ** 2 * resistance / 1000.0

    return {"K": shape, "R": resistance, "V": voltage, "P": power}
