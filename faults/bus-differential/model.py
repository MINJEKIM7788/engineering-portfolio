"""Bus differential protection (87B): independent check of operate and restraint quantities."""
from math import *


def solve(v):
    """Return measured feeder current, operate and restraint currents, ratio and slope margin."""
    i1 = float(v["I1"])
    i2 = float(v["I2"])
    i_fault = float(v["If"])
    error = float(v["e"]) / 100.0
    slope = float(v["s"])

    # Kirchhoff's current law at the bus: what enters leaves by the feeder or the fault.
    incoming = i1 + i2
    fault = min(max(i_fault, 0.0), incoming)
    feeder_true = max(incoming - fault, 0.0)
    measured = feeder_true * (1.0 - error)

    # Signed sum (into the bus positive) and sum of magnitudes.
    currents = (i1, i2, -measured)
    operate = abs(fsum(currents))
    restraint = fsum(abs(current) for current in currents)

    ratio = 100.0 * operate / restraint if restraint > 0.0 else 0.0

    return {
        "Im": measured,
        "Iop": operate,
        "Ires": restraint,
        "ratio": ratio,
        "margin": ratio - slope,
    }
