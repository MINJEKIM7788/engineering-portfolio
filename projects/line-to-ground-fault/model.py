"""Single line-to-ground fault current on a three-phase system (symmetrical components)."""
from math import *


def solve(v):
    X1 = float(v["X1"])
    X2 = float(v["X2"])
    X0 = float(v["X0"])
    Xf = float(v["Xf"])
    Vb = float(v["Vb"])

    S_base = 100e6      # VA, three-phase
    V_pre = 1.0         # pu

    # Boundary conditions Ib = Ic = 0 and Va = Zf*Ia put the three sequence
    # networks in series with 3*Xf.
    Xs = X1 + X2 + X0 + 3.0 * Xf
    I1 = V_pre / Xs

    # S = sqrt(3) * V_line * I_line
    Ibase = S_base / (sqrt(3.0) * Vb * 1e3)

    # Ia = I0 + I1 + I2 = 3*I1
    If = 3.0 * I1 * Ibase / 1e3

    # Balanced fault: positive sequence network only, Xf in each phase.
    I3 = V_pre / (X1 + Xf) * Ibase / 1e3

    return {
        "Xs": Xs,
        "I1": I1,
        "Ib": Ibase,
        "If": If,
        "I3": I3,
    }
