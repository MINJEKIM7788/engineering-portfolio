"""Xenon-135 transient after an instant reactor shutdown: xenon load, peak and restart margin."""
from math import *


def solve(v):
    p = v["p"] / 100.0
    t = float(v["h"])
    reserve = float(v["R"])

    lam_i = log(2.0) / 6.585
    lam_x = log(2.0) / 9.169
    burn = 14.0 * lam_x * p
    scale = 30.0
    iodine_share = 0.955

    # Steady state before shutdown (concentrations expressed in mk of xenon)
    production = scale * burn
    x0 = production / (lam_x + burn)
    i0 = iodine_share * production / lam_i

    def xenon(time):
        decayed_start = x0 * exp(-lam_x * time)
        from_iodine = lam_i * i0 / (lam_x - lam_i) * (exp(-lam_i * time) - exp(-lam_x * time))
        return decayed_start + from_iodine

    x_now = xenon(t)
    extra = x_now - x0

    # Peak: dX/dt = 0. If xenon only falls after shutdown, the maximum is at t = 0.
    if lam_i * i0 > lam_x * x0:
        arg = (lam_x / lam_i) * (1.0 - x0 * (lam_x - lam_i) / (i0 * lam_i))
        t_peak = log(arg) / (lam_x - lam_i)
    else:
        t_peak = 0.0

    return {
        "X": x_now,
        "extra": extra,
        "tp": t_peak,
        "Xpk": xenon(t_peak),
        "margin": reserve - extra,
    }
