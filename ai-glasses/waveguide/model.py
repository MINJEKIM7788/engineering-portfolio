"""See-through display: waveguide total internal reflection, field of view and grating period."""
from math import *


def solve(v):
    n = float(v["n"])
    lam = float(v["lam"])  # nm
    largest = radians(float(v["A"]))
    d = float(v["d"])  # mm

    # Critical angle for glass to air
    tc = asin(1.0 / n)

    # Guided tangential index n*sin(theta) spans from 1 (critical) to n*sin(A).
    low = 1.0
    high = n * sin(largest)

    # Grating: n*sin(theta_glass) = sin(theta_air) + lam/period.
    # The air angles +/-half map onto [low, high].
    shift = (high + low) / 2.0  # lam / period
    sin_half = (high - low) / 2.0
    fov = 2.0 * asin(min(1.0, sin_half))
    per = lam / shift

    # Picture centre enters at normal incidence
    tm = asin(shift / n)

    # Same-face bounce spacing: down and back up across the plate
    hop = 2.0 * d * tan(tm)

    return {
        "tc": degrees(tc),
        "fov": degrees(fov),
        "per": per,
        "tm": degrees(tm),
        "hop": hop,
    }
