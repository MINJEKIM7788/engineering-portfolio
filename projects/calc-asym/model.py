"""Asymmetrical fault current: symmetrical AC component plus decaying DC offset."""
from math import *


def solve(v):
    X = float(v["X"])
    XR = float(v["XR"])
    n = float(v["n"])
    S = float(v["S"])
    V = float(v["V"])

    f = 60.0
    omega = 2.0 * pi * f

    # Three-phase base current: MVA / kV gives kA
    Ib = S / (sqrt(3.0) * V)

    # Bolted three-phase fault with 1.0 pu prefault voltage
    Iac = (1.0 / X) * Ib

    # DC offset from the series R-L circuit: time constant L/R = (X/R)/omega.
    # The maximum initial offset equals the peak of the AC wave.
    t = n / f
    tau = XR / omega
    Idc = sqrt(2.0) * Iac * exp(-t / tau)

    # RMS of the AC sinusoid combined with the DC value at time t
    Ia = hypot(Iac, Idc)
    K = Ia / Iac

    return {"Ib": Ib, "Iac": Iac, "Idc": Idc, "K": K, "Ia": Ia}
