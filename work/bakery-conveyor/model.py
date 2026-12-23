"""Bakery conveyor: belt pull, drive roller torque and motor power."""
from math import *


def solve(v):
    """Return tray rate, load per metre, belt pull, torque and motor power."""
    length = float(v["L"])
    tray_mass = float(v["m"])
    spacing = float(v["s"])
    belt_speed = float(v["vb"])  # m/min
    mu = float(v["mu"])

    g = 9.81  # m/s^2
    belt_mass = 1.2  # kg/m
    diameter = 0.080  # m
    efficiency = 0.70
    service_factor = 1.5

    # Trays passing a point per minute
    rate = belt_speed / spacing
    # Time-averaged tray mass per metre of belt
    load = tray_mass / spacing
    # Level slider bed: normal force equals the weight of trays and carry belt
    normal_force = (load + belt_mass) * length * g
    pull = mu * normal_force
    # Pull acts tangentially at the drive roller radius
    torque = pull * diameter / 2.0
    # Useful power with speed in m/s, then drive losses and service margin
    power = service_factor * pull * (belt_speed / 60.0) / efficiency

    return {"rate": rate, "w": load, "F": pull, "T": torque, "P": power}
