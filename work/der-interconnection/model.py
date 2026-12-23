"""Voltage rise from a solar and battery system on a single-phase supply.

Sign convention: P is positive when exported from the site to the grid.
Q is the reactive power absorbed by the inverter (load power factor is 1).
The series voltage drop along the line, projected on the source voltage
phasor, gives dV = (P*R - Q*X) / Vs, where R and X include both the outgoing
and return conductors. This is the usual small-angle approximation.
The breaker current is 1.25 times the inverter apparent power divided by the
nominal voltage, with no rounding to a standard size.
"""
from math import *


def solve(v):
    """Return net export, voltage rise, site voltage, percent rise and breaker current."""
    vs = 240.0
    r_per_km = 0.64
    x_per_km = 0.08
    margin = 1.25

    p_inv = (float(v["Ppv"]) + float(v["Pb"])) * 1000.0
    p_load = float(v["PL"]) * 1000.0
    length_km = float(v["L"]) / 1000.0
    pf = float(v["pf"])

    p_net = p_inv - p_load
    resistance = 2.0 * r_per_km * length_km
    reactance = 2.0 * x_per_km * length_km
    q_abs = abs(p_inv) * tan(acos(pf))

    dv = (p_net * resistance - q_abs * reactance) / vs
    i_inv = abs(p_inv) / (vs * pf)

    return {
        "Pnet": p_net / 1000.0,
        "dV": dv,
        "V": vs + dv,
        "pct": dv / vs * 100.0,
        "Ib": margin * i_inv,
    }
