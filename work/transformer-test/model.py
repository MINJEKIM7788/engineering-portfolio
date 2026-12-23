"""Transformer values from an open-circuit test and a short-circuit test."""
from math import *


def solve(v):
    q_open = sqrt(v["So"] ** 2 - v["Po"] ** 2)       # reactive power, open test
    q_short = sqrt(v["Ss"] ** 2 - v["Ps"] ** 2)      # reactive power, short test
    return {"Rc": v["Vo"] ** 2 / v["Po"], "Xm": v["Vo"] ** 2 / q_open,
            "Rq": v["Ps"] / v["Is"] ** 2, "Xq": q_short / v["Is"] ** 2, "pf": v["Po"] / v["So"]}
