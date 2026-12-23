"""Ideal Rankine cycle: enthalpy-based efficiency and net power."""
from math import *


def solve(v):
    h3 = float(v["h3"])
    h4 = float(v["h4"])
    h1 = float(v["h1"])
    wp = float(v["wp"])
    m = float(v["m"])

    # Pump: steady-flow energy balance, adiabatic
    h2 = h1 + wp
    # Boiler: heat added at constant pressure
    qin = h3 - h2
    # Condenser heat rejection; net work from the cycle energy balance
    qout = h4 - h1
    wnet = qin - qout
    eta = wnet / qin * 100.0 if qin != 0 else float("nan")
    # kg/s * kJ/kg = kW; divide by 1000 for MW
    P = m * wnet / 1000.0

    return {"h2": h2, "qin": qin, "wnet": wnet, "eta": eta, "P": P}
