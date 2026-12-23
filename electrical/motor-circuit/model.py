"""Three-phase motor circuit: full-load current, starting current and conductor rating."""
from math import *


def solve(v):
    """Return full-load current, starting current, minimum conductor rating and rating ratio."""
    shaft_w = v["Pm"] * 1000.0
    input_w = shaft_w / (v["eff"] / 100.0)
    # Balanced three-phase: P = 3 * V_phase * I_line * pf, with V_phase = V_LL / sqrt(3)
    v_phase = v["V"] / sqrt(3.0)
    current = input_w / (3.0 * v_phase * v["pf"])
    starting = 6.0 * current
    minimum = 1.25 * current
    ratio = v["Ic"] / current * 100.0
    return {"I": current, "Ist": starting, "Imin": minimum, "r": ratio}
