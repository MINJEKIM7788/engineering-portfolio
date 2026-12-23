"""RC circuit: charging a capacitor to set a delay."""
from math import *


def solve(v):
    """Return time constant, initial current, threshold voltage and delay."""
    resistance = v["R"] * 1e3  # ohm
    capacitance = v["C"] * 1e-6  # F
    supply = v["Vs"]  # V
    share = v["p"] / 100.0

    # KVL: Vs = R*C*dVc/dt + Vc, with Vc(0) = 0
    # gives Vc(t) = Vs*(1 - exp(-t/(R*C))).
    tau = resistance * capacitance
    start_current = supply / resistance  # A
    threshold = share * supply
    delay = -tau * log1p(-share)

    return {
        "tau": tau,
        "I0": start_current * 1e6,
        "Vth": threshold,
        "td": delay,
    }
