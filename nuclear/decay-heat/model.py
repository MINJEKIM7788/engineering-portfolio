"""Decay heat of a reactor after shutdown (Way-Wigner approximation)."""
from math import *


def solve(v):
    """Return decay heat share, power, boil-off rate and kettle equivalent."""
    P0 = float(v["P0"])
    T = float(v["run"]) * 86400.0
    t = float(v["after"]) * 3600.0
    Tw = float(v["Tw"])

    # Integrating the fission-product decay rate over the operating period
    fraction = 0.066 * (t ** -0.2 - (t + T) ** -0.2)
    Pd = fraction * P0

    # Energy per kg: sensible heating to 100 degC plus latent heat (kJ/kg)
    energy_per_kg = 4.19 * (100.0 - Tw) + 2257.0
    mass_rate = Pd * 1000.0 / energy_per_kg  # kg/s
    boil = mass_rate * 3600.0 / 1000.0  # t/h

    kettle_count = Pd * 1000.0 / 2.0
    kettles = kettle_count / 1000.0

    return {
        "pct": 100.0 * fraction,
        "Pd": Pd,
        "boil": boil,
        "kettles": kettles,
    }
