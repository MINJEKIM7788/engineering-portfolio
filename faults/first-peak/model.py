"""First peak and DC offset of an asymmetrical short-circuit fault current (60 Hz)."""
from math import *


def solve(v):
    I = float(v["I"])
    xr = float(v["XR"])
    n = float(v["n"])
    s = float(v["s"]) / 100.0

    f = 60.0
    omega = 2.0 * pi * f
    # Series R-L circuit: the DC offset decays with T = L/R = (X/R)/omega.
    T = xr / omega

    # First peak, taken half a cycle after fault inception:
    # AC crest sqrt(2)*I plus the DC offset remaining at that instant.
    t_peak = 0.5 / f
    crest = sqrt(2.0) * I
    Ip = crest + s * crest * exp(-t_peak / T)
    kf = Ip / I

    # DC component at contact parting, as a fraction of sqrt(2)*I.
    t_open = n / f
    dc_frac = s * exp(-t_open / T)

    # RMS of orthogonal components: AC rms and the DC value.
    Itot = hypot(I, dc_frac * crest)

    return {"Ip": Ip, "kf": kf, "dc": 100.0 * dc_frac, "Itot": Itot}
