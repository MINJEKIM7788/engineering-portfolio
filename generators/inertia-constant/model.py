"""Inertia constant H of a turbine generator shaft line."""
from math import *


def solve(v):
    P = float(v["P"])
    pf = float(v["pf"])
    poles = float(v["poles"])
    f = float(v["f"])
    J = float(v["J"])

    # Apparent power from real power and power factor (MVA)
    S = P / pf

    # Electrical angular frequency divided by the number of pole pairs
    pole_pairs = poles / 2.0
    w = 2.0 * pi * f / pole_pairs

    # Rotational kinetic energy, J to MJ
    W = 0.5 * J * w * w / 1.0e6

    # Seconds of rated apparent power held in the rotor (MJ / MVA)
    H = W / S

    # Angular momentum at synchronous mechanical speed (MJ*s)
    M = J * w / 1.0e6

    return {"S": S, "w": w, "W": W, "H": H, "M": M}
