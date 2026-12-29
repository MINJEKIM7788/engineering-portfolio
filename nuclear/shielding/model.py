"""Gamma radiation shielding: inverse-square distance law and half-value layers."""
from math import *


def solve(v):
    """Return half-value layer count, shield factor, dose rate and time to 1 mSv.

    Point source: dose rate falls as (1 m / d)^2. Narrow-beam attenuation:
    I/I0 = exp(-mu*x), with mu = ln(2)/HVL. Buildup is neglected.
    Units: D1 in mSv/h, d in m, x in cm, dose in µSv/h, T1 in h.
    """
    # Half-value layers in cm, keyed by (source, material).
    hvl_table = {
        (1, 1): 0.7, (1, 2): 1.6, (1, 3): 4.8,
        (2, 1): 1.2, (2, 2): 2.1, (2, 3): 6.6,
    }
    hvl = hvl_table[(int(round(v["src"])), int(round(v["mat"])))]

    mu = log(2.0) / hvl  # linear attenuation coefficient, 1/cm
    n = v["x"] / hvl
    weak = exp(mu * v["x"])

    unshielded = v["D1"] * 1000.0 * (1.0 / v["d"]) ** 2  # µSv/h
    dose = unshielded * exp(-mu * v["x"])

    target = 1.0 * 1000.0  # 1 mSv expressed in µSv
    T1 = target / dose

    return {"n": n, "weak": weak, "dose": dose, "T1": T1}
