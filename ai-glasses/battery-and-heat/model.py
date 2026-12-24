"""AI glasses: battery life and arm temperature."""

from math import *


def solve(v):
    """Return battery energy, average power, run time and arm surface temperature."""
    cell_voltage = 3.85        # V
    usable_fraction = 0.9      # share of stored energy that can be used
    ambient = 25.0             # °C, still air
    h = 10.0                   # W/(m²·K), combined convection and radiation

    capacity_ah = v["cap"] / 1000.0
    active_w = v["Pa"]
    standby_w = v["Ps"] / 1000.0
    duty = v["duty"] / 100.0
    area_m2 = v["A"] * 1.0e-4

    # Stored energy: charge (Ah) times cell voltage (V) gives Wh
    energy_wh = capacity_ah * cell_voltage

    # Time-weighted average of the two power states
    average_w = duty * active_w + (1.0 - duty) * standby_w

    # Usable energy divided by average draw
    run_h = usable_fraction * energy_wh / average_w

    # Steady heat balance: P_active = h * A * (T_surface - T_ambient)
    surface_c = ambient + active_w / (h * area_m2)

    return {
        "E": energy_wh,
        "Pavg": average_w,
        "trun": run_h,
        "Ts": surface_c,
    }
