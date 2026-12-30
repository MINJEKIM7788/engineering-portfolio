"""HVDC twelve-pulse thyristor converter: DC voltage, power, overlap angle and reactive power.

Derivation per six-pulse bridge:
  Ideal no-load voltage is (3*sqrt(2)/pi)*V, taken as 1.35*V as the stated
  assumptions specify.
  During commutation, two phase reactances carry the transfer of Id, so
  sqrt(2)*V*(cos(alpha) - cos(alpha+u)) = 2*Xc*Id.
  The lost volt-seconds give a mean voltage drop of (3/pi)*Xc*Id.
Two bridges are in series on the DC side. kV*kA = MW and ohm*kA = kV.
The equations are valid only for an overlap angle u below 60 degrees. Some
extreme input combinations exceed this, and their results are then only
extrapolations.
"""
from math import *


def solve(v):
    V = float(v["V"])
    alpha = radians(float(v["alpha"]))
    Xc = float(v["Xc"])
    Id = float(v["Id"])

    ideal_bridge = 1.35 * V
    bridge = ideal_bridge * cos(alpha) - (3.0 / pi) * Xc * Id
    Vd = 2.0 * bridge
    P = Vd * Id

    cos_end = cos(alpha) - 2.0 * Xc * Id / (sqrt(2.0) * V)
    cos_end = max(-1.0, min(1.0, cos_end))
    u = degrees(acos(cos_end) - alpha)

    pf = max(-1.0, min(1.0, bridge / ideal_bridge))
    # P*tan(acos(pf)), written so that it stays finite when Vd is zero
    Q = 2.0 * ideal_bridge * Id * sqrt(1.0 - pf * pf)

    return {"Vd": Vd, "P": P, "u": u, "Q": Q}
