"""Pelton wheel: bucket speed, jet speed, water flow, net head and gain at best speed."""
from math import *


def solve(v):
    """Return u (m/s), v1 (m/s), Q (m^3/s), H (m) and gain (%) for the inputs v."""
    D = float(v["D"])          # pitch circle diameter, m
    N = float(v["N"])          # wheel speed, rpm
    ratio = float(v["ratio"])  # jet speed / bucket speed
    P = float(v["P"]) * 1000.0  # shaft power, W

    theta = radians(168.0)
    Cv = 0.97
    eta_m = 0.94
    rho = 1000.0
    g = 9.81

    u = (N * 2.0 * pi / 60.0) * (D / 2.0)
    v1 = ratio * u

    # Momentum change in the bucket frame (no bucket friction): the relative
    # speed w = v1 - u is turned through theta.
    w = v1 - u
    delta_whirl = w - w * cos(theta)
    shaft_per_flow = eta_m * rho * u * delta_whirl  # W per m^3/s
    Q = P / shaft_per_flow

    # Nozzle: v1 = Cv * sqrt(2 g H)
    H = (v1 / Cv) ** 2 / (2.0 * g)

    # Same jet (same Q and v1), buckets at the optimum speed v1/2
    u_best = v1 / 2.0
    P_best = eta_m * rho * Q * u_best * (v1 - u_best) * (1.0 - cos(theta))
    gain = (P_best / P - 1.0) * 100.0

    return {"u": u, "v1": v1, "Q": Q, "H": H, "gain": gain}
