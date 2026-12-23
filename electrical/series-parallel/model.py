"""Two lamps in parallel fed through one series resistor (DC circuit)."""
from math import *


def solve(v):
    """Return total resistance, currents and lamp voltage using nodal analysis."""
    V = float(v["V"])
    Rs = float(v["Rs"])
    R1 = float(v["R1"])
    R2 = float(v["R2"])

    # Parallel lamps: conductances add.
    G = 1.0 / R1 + 1.0 / R2
    # Node equation (V - VL) / Rs = VL * G, rearranged so that Rs = 0 is valid.
    VL = V / (1.0 + Rs * G)
    I1 = VL / R1
    I2 = VL / R2
    I = I1 + I2
    Rt = Rs + 1.0 / G

    return {"Rt": Rt, "I": I, "VL": VL, "I1": I1, "I2": I2}
