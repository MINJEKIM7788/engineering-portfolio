"""Doubly fed induction generator: real power flow through stator and rotor."""
from math import *


def solve(v):
    """Return slip (%), air-gap, stator, rotor and net grid power (kW)."""
    frequency = 50.0
    poles = 4
    windage_friction = 38.0

    sync_speed = 120.0 * frequency / poles
    slip = (sync_speed - v["n"]) / sync_speed

    # Mechanical power converted in the rotor equals (1 - s) * air-gap power.
    mechanical = v["Pt"] - windage_friction
    air_gap = mechanical / (1.0 - slip)

    stator = air_gap - v["Ls"]
    # Rotor circuit balance: electrical output = mechanical - air gap - losses.
    rotor = mechanical - air_gap - v["Lr"]
    net = stator + rotor

    return {
        "s": slip * 100.0,
        "Pag": air_gap,
        "Ps": stator,
        "Pr": rotor,
        "Pn": net,
    }
