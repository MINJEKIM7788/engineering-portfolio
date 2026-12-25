"""Forced vibration of a damped mass-spring system: steady-state response and resonance."""
from math import *


def solve(v):
    m = float(v["m"])
    k = float(v["k"]) * 1000.0
    c = float(v["c"])
    F0 = float(v["F0"])
    f = float(v["f"])

    # Equation of motion: m x'' + c x' + k x = F0 sin(w t)
    wn = sqrt(k / m)
    w = 2.0 * pi * f

    fn = wn / (2.0 * pi)
    zeta = c / (2.0 * sqrt(k * m))

    # Steady-state complex amplitude: (k - m w^2 + i c w) X = F0
    re = k - m * w * w
    im = c * w
    amplitude = F0 / hypot(re, im)

    M = amplitude * k / F0
    X = amplitude * 1000.0
    phi = degrees(atan2(im, re))

    return {"fn": fn, "zeta": zeta, "M": M, "X": X, "phi": phi}
