"""Power factor correction with a star-connected capacitor bank."""
from math import *


def solve(v):
    """Return load and bank reactive power, per-phase capacitance and line currents."""
    P = v["P"] * 1000.0
    pf1 = v["pf1"]
    pf2 = v["pf2"]
    VLL = v["VLL"]
    f = v["f"]

    Q1 = P * sqrt(max(0.0, 1.0 - pf1 ** 2)) / pf1
    Q2 = P * sqrt(max(0.0, 1.0 - pf2 ** 2)) / pf2
    Qc = Q1 - Q2

    Vph = VLL / sqrt(3.0)
    omega = 2.0 * pi * f
    C = (Qc / 3.0) / (omega * Vph ** 2)

    I1 = hypot(P, Q1) / (sqrt(3.0) * VLL)
    I2 = hypot(P, Q1 - Qc) / (sqrt(3.0) * VLL)

    return {
        "Q1": Q1 / 1000.0,
        "Qc": Qc / 1000.0,
        "Cph": C * 1e6,
        "I1": I1,
        "I2": I2,
    }
