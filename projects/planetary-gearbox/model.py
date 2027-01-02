"""Planetary gear stage of a wind turbine: ratio, speed, torques and tooth force."""
from math import *


def solve(v):
    """Return gear ratio, sun speed, torques and per-planet tangential tooth force.

    Ring fixed, carrier is input, sun is output, no losses, equal load sharing.
    """
    zs = float(v["Zs"])
    zr = float(v["Zr"])
    planets = float(v["np"])
    power_kw = float(v["P"])
    rotor_rpm = float(v["n"])
    module_m = 0.016

    # Willis equation with fixed ring: (ns - nc) / (0 - nc) = -Zr / Zs
    ratio = 1.0 + zr / zs
    sun_rpm = ratio * rotor_rpm

    # Torque = power / angular speed; kW divided by rad/s gives kNm
    omega_in = 2.0 * pi * rotor_rpm / 60.0
    torque_in = power_kw / omega_in
    torque_out = torque_in / ratio

    # Sun torque is shared by the planets at the sun pitch radius; kNm / m = kN
    sun_radius = module_m * zs / 2.0
    force = torque_out / (planets * sun_radius)

    return {
        "ratio": ratio,
        "ns": sun_rpm,
        "Tin": torque_in,
        "Tout": torque_out,
        "F": force,
    }
