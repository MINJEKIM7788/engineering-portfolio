"""Non-inverting op-amp amplifier for a small sensor voltage with single-supply clipping."""
from math import *


def solve(v):
    """Return gain, ideal and real output, clipping input limit and range use."""
    vin = float(v["Vin"]) / 1000.0
    rf = float(v["Rf"]) * 1000.0
    r1 = float(v["R1"]) * 1000.0
    vs = float(v["Vs"])

    # Ideal op-amp: the inverting input equals vin, and the divider
    # current gives vin / r1 = vo / (r1 + rf).
    gain = (r1 + rf) / r1
    ideal = gain * vin

    # The output swings from 0 V to 1.5 V below the supply.
    vmax = vs - 1.5
    vout = max(0.0, min(ideal, vmax))

    vin_max_mv = vmax / gain * 1000.0
    use = ideal / vmax * 100.0

    return {"G": gain, "Vi": ideal, "Vo": vout, "Vm": vin_max_mv, "use": use}
