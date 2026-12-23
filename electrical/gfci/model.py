"""GFCI ground fault: body current, neutral current and longest allowed trip time."""

from math import *


def solve(v):
    """Return body current (mA), neutral current (A), ratio to 6 mA and trip time (s).

    T is None below 6 mA, where no trip time applies.
    """
    voltage = float(v["V"])
    r_body = float(v["Rb"])
    r_series = float(v["Rs"])
    i_hot = float(v["Ih"])

    # Ohm's law through the series path: body plus shoes and floor.
    i_fault = voltage / (r_body + r_series)  # A
    i_ma = 1000.0 * i_fault

    # Kirchhoff's current law: resistive load, so the currents are in phase.
    i_neutral = i_hot - i_fault

    ratio = i_ma / 6.0

    # Small tolerance so that rounding does not move boundary values.
    tol = 1e-9
    if i_ma < 6.0 - tol:
        trip_time = None
    elif i_ma <= 260.0 + tol:
        trip_time = (20.0 / i_ma) ** 1.43
    else:
        trip_time = 0.025

    return {"I": i_ma, "In": i_neutral, "M": ratio, "T": trip_time}
