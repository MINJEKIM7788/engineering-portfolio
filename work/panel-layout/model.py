"""Industrial control panel: I/O rail usage and sealed cabinet temperature rise."""
from math import *


def solve(v):
    """Return rail usage, internal heat, cooling area, temperature rise and inside temperature."""
    modules = float(v["M"])
    load = float(v["I"])
    width = float(v["W"])
    height = float(v["H"])
    room = float(v["Ta"])

    depth = 0.25  # m
    k = 5.5  # W/m^2K
    efficiency = 0.9

    # Rail: required width over free length, both in mm
    used_mm = 100.0 + 25.0 * modules
    free_mm = 1000.0 * width - 100.0
    usage = used_mm / free_mm * 100.0

    # Heat: supply loss is input power minus output power
    output_power = 24.0 * load
    supply_loss = output_power / efficiency - output_power
    heat = 3.0 * modules + 10.0 + 15.0 + supply_loss

    # IEC 60890 style effective area, single wall-mounted enclosure
    area = 1.4 * width * (height + depth) + 1.8 * depth * height

    # Steady state: heat generated equals k * A * dT
    rise = heat / (k * area)

    return {
        "U": usage,
        "Q": heat,
        "A": area,
        "dT": rise,
        "Ti": room + rise,
    }
