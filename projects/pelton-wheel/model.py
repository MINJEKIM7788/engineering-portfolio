"""Pelton wheel: bucket speed, jet flow, head, best speed and power."""
from math import *


def solve(v):
    """Return bucket speed, jet speed, flow, head, best speed and best power."""
    D = float(v["D"])
    N = float(v["N"])
    ratio = float(v["ratio"])
    P_shaft = float(v["Pout"]) * 1000.0
    theta = radians(float(v["th"]))
    Cv = float(v["Cv"])

    rho = 1000.0
    g = 9.81
    eta = 0.95

    # Speed of a point on the pitch circle
    u = pi * D * N / 60.0
    v1 = ratio * u

    # In the bucket frame the water arrives at (v1 - u) and is turned through
    # theta, so the tangential velocity change is (v1 - u)(1 - cos(theta)).
    turn = 1.0 - cos(theta)
    work_per_kg = u * (v1 - u) * turn
    Q = P_shaft / (eta * rho * work_per_kg)

    # Nozzle: v1 = Cv * sqrt(2 g H)
    H = (v1 / Cv) ** 2 / (2.0 * g)

    # Same jet (v1 and Q fixed): power peaks at u = v1 / 2
    u_opt = v1 / 2.0
    N_opt = 60.0 * u_opt / (pi * D)
    P_opt = eta * rho * Q * u_opt * (v1 - u_opt) * turn

    return {
        "u": u,
        "v1": v1,
        "Q": Q,
        "H": H,
        "Nopt": N_opt,
        "Popt": P_opt / 1000.0,
    }
