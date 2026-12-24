"""AI glasses outdoors: readability of see-through display text (contrast and power)."""
from math import *


def solve(v):
    Lb = float(v["Lb"])
    Ld = float(v["Ld"])
    T = float(v["T"]) / 100.0
    A = float(v["A"]) / 100.0
    Pw = float(v["Pw"])

    # Background luminance seen through the lens
    Leye = Lb * T
    # Lit pixel = background + display; clear pixel = background only
    CR = (Leye + Ld) / Leye
    # Solve (Leye + L) / Leye = 4.5 for L
    Lneed = (4.5 - 1.0) * Leye
    # Power proportional to lit area and luminance (6000 cd/m^2 is full scale), in mW
    P = 1000.0 * Pw * A * (Ld / 6000.0)

    return {"CR": CR, "Lneed": Lneed, "Leye": Leye, "P": P}
