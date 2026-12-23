"""Unbalance of three phase voltages and three phase currents."""
from statistics import mean


def unbalance(values):
    """Largest gap from the average, in percent of the average."""
    middle = mean(values)
    return max(max(values) - middle, middle - min(values)) / middle * 100


def solve(v):
    volts, amps = [v["Va"], v["Vb"], v["Vc"]], [v["Ia"], v["Ib"], v["Ic"]]
    u = unbalance(volts)
    return {"Vm": mean(volts), "Vu": u, "Im": mean(amps), "Iu": unbalance(amps), "heat": 2 * u * u}
