"""Rotor angle swing of a synchronous generator during a three-phase terminal fault."""
from math import *


def solve(v):
    """Return clearing time (s), rotor acceleration (rad/s^2) and angle rise (deg)."""
    H = float(v["H"])
    Pm = float(v["Pm"])
    cyc = float(v["cyc"])
    f = float(v["f"])

    # Fault duration: each cycle lasts 1/f seconds.
    tc = cyc / f

    # Swing equation (2H/ws) d2(delta)/dt2 = Pm - Pe, with Pe = 0 during the fault.
    ws = 2.0 * pi * f
    Pe = 0.0
    acc = ws * (Pm - Pe) / (2.0 * H)

    # Constant acceleration from synchronous speed (zero initial relative speed).
    dd = degrees(0.5 * acc * tc ** 2)

    return {"tc": tc, "acc": acc, "dd": dd}
