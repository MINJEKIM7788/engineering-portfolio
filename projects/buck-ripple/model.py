"""Buck converter: inductor current ripple (ideal, steady state, synchronous)."""
from math import *


def solve(v):
    """Compute output voltage and inductor current ripple quantities.

    Volt-second balance on the inductor over one period:
    (Vin - Vout) * D * T = Vout * (1 - D) * T, so Vout = D * Vin.
    During the off time the current falls by Vout * (1 - D) * T / L.
    The average inductor current equals the load current, and the waveform
    is triangular, so the peak and valley are Io +/- dI/2.
    """
    vin = float(v["Vin"])
    d = float(v["D"]) / 100.0
    inductance = float(v["L"]) * 1e-6
    fs = float(v["fs"]) * 1e3
    io = float(v["Io"])

    period = 1.0 / fs
    vout = d * vin
    t_off = (1.0 - d) * period
    di = vout / inductance * t_off

    return {
        "Vout": vout,
        "dI": di,
        "Ipk": io + di / 2.0,
        "Imin": io - di / 2.0,
        "r": di / io * 100.0,
    }
