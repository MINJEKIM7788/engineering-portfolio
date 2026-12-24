"""Generator capability curve: stator and field winding loading, rotor angle and reactive power limit."""
from math import *


def solve(v):
    """Return winding loadings (%), rotor angle (deg) and largest reactive power (Mvar)."""
    s = float(v["S"])
    p = v["P"] / 100.0
    q = v["Q"] / 100.0
    pf = float(v["pf"])
    xs = float(v["Xs"])

    # Terminal voltage is the 1 pu reference, so the current phasor is P - jQ
    current = complex(p, -q)
    emf = 1.0 + 1j * xs * current

    # Internal voltage at the rated point (overexcited, unit apparent power)
    q_rated = sqrt(1.0 - pf * pf)
    emf_max = abs(1.0 + 1j * xs * complex(pf, -q_rated))

    stator = abs(current) * 100.0
    field = abs(emf) / emf_max * 100.0
    delta = degrees(atan2(emf.imag, emf.real))

    # Upper reactive limits at this real power
    q_stator = sqrt(max(0.0, 1.0 - p * p))
    q_field = (sqrt(max(0.0, emf_max ** 2 - (p * xs) ** 2)) - 1.0) / xs
    q_max = s * min(q_stator, q_field)

    return {
        "stator": stator,
        "field": field,
        "delta": delta,
        "Qmax": q_max,
        "hot": max(stator, field),
    }
