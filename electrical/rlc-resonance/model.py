"""Series RLC circuit: reactance, impedance, current, phase angle and resonance."""
from math import *


def solve(v):
    """Phasor solution of a series RLC circuit driven by a sinusoidal source."""
    volts = float(v["V"])
    res = float(v["R"])
    ind = float(v["L"]) * 1e-3
    cap = float(v["C"]) * 1e-6
    freq = float(v["f"])

    omega = 2.0 * pi * freq
    z = complex(res, omega * ind - 1.0 / (omega * cap))
    reactance = z.imag
    magnitude = abs(z)
    current = volts / magnitude
    phase = degrees(atan2(z.imag, z.real))
    resonance = 1.0 / (2.0 * pi * sqrt(ind * cap))

    return {
        "X": reactance,
        "Z": magnitude,
        "I": current,
        "phi": phase,
        "f0": resonance,
    }
