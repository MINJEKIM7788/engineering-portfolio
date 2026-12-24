"""Generator short circuit: subtransient, transient and steady AC fault current.

Unloaded generator at 1 pu voltage with a three-phase terminal fault. The AC
rms current is the steady part plus two decaying parts. The rated current is
taken as the stated 24 kA (the exact value for 1000 MVA at 24 kV is about
24.06 kA).
"""
from math import *


def solve(v):
    """Return the fault currents in kA and the ratio to rated current."""
    x_sub = float(v["Xd2"])
    x_trans = float(v["Xd1"])
    x_sync = float(v["Xd"])
    t_trans = float(v["Td1"])
    t = float(v["ts"])

    rated = 24.0
    t_sub = 0.035
    emf = 1.0

    # Current levels of the three equivalent circuits, in per unit
    i_sub = emf / x_sub
    i_trans = emf / x_trans
    i_sync = emf / x_sync

    damper = (i_sub - i_trans) * exp(-t / t_sub)
    field = (i_trans - i_sync) * exp(-t / t_trans)
    ratio = damper + field + i_sync

    return {
        "I0": rated * i_sub,
        "It": rated * ratio,
        "Is": rated * i_sync,
        "m": ratio,
    }
