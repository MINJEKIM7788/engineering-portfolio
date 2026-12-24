"""Nuclear power unit: from fission to the grid (independent check)."""
from math import *


def solve(v):
    """Return power, fission rate, fuel use and heat rejection for one unit."""
    thermal_W = v["Q"] * 1.0e6
    energy_per_fission_J = 3.2e-11
    seconds_per_day = 86400.0
    joules_per_MWd = 1.0e6 * seconds_per_day

    gross_W = thermal_W * v["eta"] / 100.0
    net_W = gross_W - v["Ps"] * 1.0e6
    fissions_per_s = thermal_W / energy_per_fission_J
    heat_per_day_MWd = thermal_W * seconds_per_day / joules_per_MWd
    fuel_kg_per_day = heat_per_day_MWd / v["B"]
    rejected_W = thermal_W - gross_W

    return {
        "Pg": gross_W / 1.0e6,
        "Pn": net_W / 1.0e6,
        "F": fissions_per_s / 1.0e18,
        "U": fuel_kg_per_day,
        "Qc": rejected_W / 1.0e6,
    }
