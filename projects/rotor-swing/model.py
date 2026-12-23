"""Rotor angle swing of a synchronous generator during a terminal three-phase fault."""
from math import *


def solve(v):
    """Integrate the swing equation with zero electrical power up to fault clearing."""
    H = float(v["H"])
    Pm = float(v["Pm"])
    f = float(v["f"])
    cycles = float(v["cyc"])
    d0 = float(v["d0"])

    Pe = 0.0
    ws = 2.0 * pi * f
    tf = cycles / f
    # Swing equation: (2H / ws) * d2(delta)/dt2 = Pm - Pe
    acc = ws * (Pm - Pe) / (2.0 * H)
    speed_gain = acc * tf
    dw = speed_gain / ws * 100.0
    dd = degrees(0.5 * acc * tf ** 2)
    d1 = d0 + dd

    return {"tf": tf, "acc": acc, "dw": dw, "dd": dd, "d1": d1}
