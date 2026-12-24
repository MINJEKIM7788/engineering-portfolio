"""Synchronous generator: rotating magnet to three-phase voltage."""
from math import *


def solve(v):
    """Return frequency (Hz), period (ms), phase and line RMS voltage (kV)."""
    poles = float(v["poles"])
    n = float(v["n"])
    turns = float(v["N"])
    phi = float(v["phi"])
    kw = float(v["kw"])

    # One electrical cycle per pole pair per mechanical revolution.
    f = (poles / 2.0) * (n / 60.0)
    T = 1000.0 / f

    # Flux linkage is N*kw*phi*cos(2*pi*f*t), so the peak EMF is
    # 2*pi*f*N*kw*phi and the RMS value is that divided by sqrt(2).
    # The coefficient pi*sqrt(2) = 4.4429 is taken as 4.44, as the
    # stated assumptions specify.
    coefficient = 4.44
    E = coefficient * f * turns * phi * kw / 1000.0

    # Star connection: difference of two phasors 120 degrees apart.
    VL = 2.0 * E * sin(pi / 3.0)

    return {"f": f, "T": T, "E": E, "VL": VL}
