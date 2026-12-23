"""Equal area criterion: critical clearing angle and time for a single machine on an infinite bus."""

from math import *


def solve(v):
    """Return rotor angles (degrees), critical clearing time (s) and spare time (ms)."""
    Pm = float(v["Pm"])
    P1 = float(v["P1"])
    P3 = float(v["P3"])
    H = float(v["H"])
    tc = float(v["tc"])
    f = 60.0

    # Pre-fault equilibrium: Pm = P1 sin(d0)
    d0 = asin(Pm / P1)
    # Unstable equilibrium of the post-fault network
    dm = pi - asin(Pm / P3)

    # Equal areas with zero electrical power during the fault:
    # Pm (dcr - d0) = P3 (cos dcr - cos dm) - Pm (dm - dcr)
    c = (Pm * (dm - d0) + P3 * cos(dm)) / P3
    dcr = acos(c)

    # Swing equation (2H / ws) d'' = Pm, starting at rest from d0
    ws = 2.0 * pi * f
    tcr = sqrt(4.0 * H * (dcr - d0) / (ws * Pm))

    return {
        "d0": degrees(d0),
        "dm": degrees(dm),
        "dcr": degrees(dcr),
        "tcr": tcr,
        "margin": 1000.0 * (tcr - tc),
    }
