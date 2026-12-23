"""Wind statistics: from Weibull wind speed to yearly power density."""
from math import *


def solve(v):
    """Return mean speed, mean power density, yearly energy, power at mean speed and EPF."""
    k = float(v["k"])
    c = float(v["c"])
    rho = float(v["rho"])

    # For a Weibull distribution the n-th raw moment is c^n * Gamma(1 + n/k).
    vm = c * exp(lgamma(1.0 + 1.0 / k))
    mean_cube = c ** 3 * exp(lgamma(1.0 + 3.0 / k))

    # Kinetic energy flux per unit area is 0.5 * rho * speed^3.
    Pd = 0.5 * rho * mean_cube
    E = Pd * 8760.0 / 1000.0
    Pv = 0.5 * rho * vm ** 3
    epf = Pd / Pv

    return {"vm": vm, "Pd": Pd, "E": E, "Pv": Pv, "epf": epf}
