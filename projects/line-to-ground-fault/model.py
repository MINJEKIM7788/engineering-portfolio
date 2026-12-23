"""Single line-to-ground fault current using symmetrical components."""

from math import *


def solve(v):
    """Return single line-to-ground and three-phase fault currents."""
    x1 = float(v["X1"])
    x2 = float(v["X2"])
    x0 = float(v["X0"])
    xf = float(v["Xf"])
    vb_kv = float(v["Vb"])

    v_pre = 1.0
    s_base_va = 100e6

    # Phase a to ground through Xf: Ib = Ic = 0 gives I0 = I1 = I2,
    # and Va = j*Xf*Ia = 3*j*Xf*I0 puts the three networks in series.
    x_series = x1 + x2 + x0 + 3.0 * xf
    i_seq = v_pre / x_series
    i_fault_pu = 3.0 * i_seq

    i_base_a = s_base_va / (sqrt(3.0) * vb_kv * 1e3)
    i_fault_ka = i_fault_pu * i_base_a / 1e3

    # Solid three-phase fault involves only the positive-sequence network.
    i_three_pu = v_pre / x1

    return {
        "Xs": x_series,
        "I1": i_seq,
        "Ifp": i_fault_pu,
        "Ib": i_base_a,
        "If": i_fault_ka,
        "I3": i_three_pu,
    }
