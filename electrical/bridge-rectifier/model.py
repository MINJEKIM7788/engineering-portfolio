"""Bridge rectifier with capacitor smoothing: peak, ripple, average voltage and load current."""
from math import *


def solve(v):
    """Return peak voltage, ripple, average DC voltage, load current and ripple ratio."""
    v_rms = float(v["Vs"])
    freq = float(v["f"])
    res = float(v["R"])
    cap = float(v["C"]) * 1e-6

    diode_drop = 0.7
    # Two diodes are in series with the load on each half cycle.
    v_peak = max(sqrt(2.0) * v_rms - 2.0 * diode_drop, 0.0)

    # Full-wave rectification recharges the capacitor every half period.
    t_discharge = 1.0 / (2.0 * freq)
    # Steady discharge at the peak load current: dV = I * t / C.
    ripple = (v_peak / res) * t_discharge / cap

    # Linear sawtooth: the mean lies midway between the peak and the trough.
    v_dc = v_peak - ripple / 2.0
    i_dc = v_dc / res * 1000.0
    ratio = ripple / v_dc * 100.0 if v_dc != 0 else 0.0

    return {"Vp": v_peak, "Vr": ripple, "Vdc": v_dc, "Idc": i_dc, "rp": ratio}
