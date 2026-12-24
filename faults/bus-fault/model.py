"""Three-phase bus fault fed by the grid through a transformer and by a local generator."""
from math import *


def solve(v):
    S = float(v["S"])
    T = float(v["T"])
    X = float(v["X"])
    G = float(v["G"])
    V = float(v["V"])

    base = 100.0
    i_base = base / (sqrt(3.0) * V)  # kA, since MVA / kV = kA

    x_grid = base / S
    x_tx = (X / 100.0) * (base / T)
    x_gen = 0.18 * (base / G)

    i_grid = i_base / (x_grid + x_tx)
    i_gen = i_base / x_gen
    i_tot = i_grid + i_gen
    mva = sqrt(3.0) * V * i_tot

    return {
        "Igrid": i_grid,
        "Igen": i_gen,
        "Itot": i_tot,
        "MVA": mva,
    }
