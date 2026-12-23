"""Overhead line conductor: sag, length, support tension and ground clearance.

Parabolic model: level supports, load w uniform per unit horizontal length.
Moment balance on the half span about a support gives H*D = w*L**2/8.
The conductor length is the exact arc length of that parabola. The page's
L + 8*D**2/(3*L) is its two-term series, which differs by about 0.01 m
at the largest sag in the input ranges.
"""
from math import *


def solve(v):
    L = float(v["L"])
    w = float(v["w"])
    H = float(v["T"]) * 1000.0
    h = float(v["h"])

    D = w * L ** 2 / (8.0 * H)

    # Slope at the support: vertical reaction w*L/2 over horizontal tension H.
    a = w * L / (2.0 * H)

    # Arc length: integral of sqrt(1 + (w*x/H)**2) from -L/2 to L/2.
    S = 0.5 * L * (sqrt(1.0 + a ** 2) + asinh(a) / a) if a != 0 else L

    Ts = hypot(H, w * L / 2.0) / 1000.0
    G = h - D

    return {"D": D, "S": S, "Ts": Ts, "G": G}
