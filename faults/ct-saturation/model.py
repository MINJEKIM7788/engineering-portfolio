"""Current transformer saturation check for a class C CT with full DC offset."""
from math import *


def solve(v):
    fault_a = 1000.0 * float(v["IF"])
    primary_a = float(v["Ip"])
    x_over_r = float(v["XR"])
    burden = float(v["ZB"])
    cls = int(round(float(v["cls"])))

    rated_secondary = 5.0
    class_voltage = {1: 100.0, 2: 200.0, 3: 400.0, 4: 800.0}[cls]
    # Class voltage is developed at 20 times rated secondary current.
    limit_multiple = 20.0
    z_std = class_voltage / (limit_multiple * rated_secondary)

    multiple = fault_a / primary_a
    i_sec = rated_secondary * multiple

    # Peak flux with full DC offset scales as (1 + X/R) times the
    # symmetrical secondary voltage I_s * Z_B.
    offset = 1.0 + x_over_r
    n_sat = offset * multiple * (burden / z_std)

    share = 100.0 * n_sat / limit_multiple
    z_max = limit_multiple * z_std / (offset * multiple)
    i_max_ka = limit_multiple * primary_a * z_std / (offset * burden) / 1000.0

    return {
        "Is": i_sec,
        "Ns": n_sat,
        "share": share,
        "Zmax": z_max,
        "Imax": i_max_ka,
    }
