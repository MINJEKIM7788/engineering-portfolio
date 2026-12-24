"""Nameplate reading with camera glasses: pixel density, letter size, motion blur, reading distance."""

from math import *


def solve(v):
    """Return pixels per degree, letter height, blur and maximum reading distance."""
    d = float(v["d"])                # m
    h = float(v["h"]) / 1000.0       # mm -> m
    width = float(v["px"])           # pixels
    fov = radians(float(v["fov"]))   # horizontal field of view
    spin = radians(float(v["spin"])) # rad/s

    # Pinhole (rectilinear) camera: half the width subtends half the field of view
    f = (width / 2.0) / tan(fov / 2.0)

    # At the image centre, x = f*tan(theta), so dx/dtheta = f per radian
    ppd = f * pi / 180.0

    # Plate facing the camera near the centre: similar triangles
    hp = f * h / d

    # Camera rotation by angle a moves a central point by f*tan(a) pixels
    t_exp = 1.0 / 120.0
    blur = f * tan(spin * t_exp)

    # Distance at which the letter height equals 16 pixels
    dmax = f * h / 16.0

    return {"ppd": ppd, "hp": hp, "blur": blur, "dmax": dmax}
