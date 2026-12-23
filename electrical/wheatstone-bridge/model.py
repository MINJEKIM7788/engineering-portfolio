"""Quarter Wheatstone bridge strain gauge on a steel bar in axial tension.

Linear elasticity is assumed, so results are physically valid only while the
stress is below the 250 MPa yield strength.
"""
from math import *


def solve(v):
    """Return stress (MPa), strain (um/m), resistance change (ohm), output (mV)."""
    E = 200e9  # Pa
    R = 350.0  # ohm

    force = v["F"] * 1e3  # N
    area = (v["w"] * 1e-3) * (v["d"] * 1e-3)  # m^2
    stress = force / area  # Pa
    strain = stress / E
    delta_r = R * v["GF"] * strain

    # Difference of two voltage dividers: active arm R + dR, the others R.
    active = (R + delta_r) / (R + (R + delta_r))
    reference = R / (R + R)
    output = v["Vs"] * (active - reference)  # V

    return {
        "sigma": stress / 1e6,
        "eps": strain * 1e6,
        "dR": delta_r,
        "Vo": output * 1e3,
    }
