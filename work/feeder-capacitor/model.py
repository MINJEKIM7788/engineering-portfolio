"""Distribution feeder: voltage drop and capacitor placement on an 11 kV line."""
from math import *


def solve(v):
    """Return end voltages, line losses and the best capacitor position."""
    vn = 11.0  # line-to-line voltage, kV
    r = 0.25   # ohm/km per phase
    x = 0.35   # ohm/km per phase

    p = float(v["P"])                  # MW
    pf = float(v["pf"])
    length = float(v["L"])             # km
    qc = float(v["Qc"]) / 1000.0       # Mvar
    a = float(v["a"]) / 100.0          # fraction of length

    q = p * tan(acos(pf))              # Mvar
    res = r * length                   # total ohm
    rea = x * length                   # total ohm

    # Uniform load: the integral of the remaining flow (1 - s) over 0..1 is 1/2.
    v0 = 100.0 * (1.0 - (res * p + rea * q) / (2.0 * vn ** 2))

    # The capacitor offsets reactive flow only between the substation and a.
    v1 = v0 + 100.0 * rea * a * qc / vn ** 2

    # Loss = R / Vn^2 * integral of (P(s)^2 + Q(s)^2) ds, in MW.
    k = 1000.0 * res / vn ** 2         # kW per MVA^2
    loss_base = k * (p ** 2 + q ** 2) / 3.0
    # Integral of q^2 (1-s)^2 - (q (1-s) - qc)^2 over 0..a
    save = k * (2.0 * q * qc * (a - a ** 2 / 2.0) - a * qc ** 2)
    loss = loss_base - save

    # d(save)/da = 0 gives q (1 - a) = qc / 2, limited to the feeder.
    if q > 0:
        best = min(1.0, max(0.0, 1.0 - qc / (2.0 * q)))
    else:
        best = 0.0

    return {
        "V0": v0,
        "V1": v1,
        "save": save,
        "loss": loss,
        "best": 100.0 * best,
    }
