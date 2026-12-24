"""Synchronous generator on a strong grid: field current and reactive power.

Round rotor, no stator resistance, no saturation, per unit values.
The internal EMF E leads the grid voltage V by the rotor angle delta.
The stator current phasor is (E at angle delta - V) / (j Xs), and the complex
power delivered to the grid is S = V * conj(I) = P + jQ, which gives
P = E V sin(delta) / Xs and Q = (E V cos(delta) - V^2) / Xs.

If P Xs / (E V) exceeds 1 there is no steady operating point, and every
output is returned as NaN.
"""
from math import *


def solve(v):
    """Return rotor angle (deg), Q (pu), stator current (pu) and power factor."""
    P = float(v["P"])
    E = float(v["If"])  # 1 pu field current gives 1 pu no-load voltage
    Xs = float(v["Xs"])
    V = float(v["V"])

    sin_delta = P * Xs / (E * V)
    if sin_delta > 1.0 + 1e-12:
        return {"delta": float("nan"), "Q": float("nan"),
                "I": float("nan"), "pf": float("nan")}
    sin_delta = min(sin_delta, 1.0)

    delta = asin(sin_delta)  # stable branch, 0 to 90 degrees
    Q = (E * V * cos(delta) - V * V) / Xs
    S = hypot(P, Q)
    I = S / V
    pf = abs(P) / S if S > 1e-9 else 1.0

    return {"delta": degrees(delta), "Q": Q, "I": I, "pf": pf}
