"""Reactor kinetics: why delayed neutrons make a reactor controllable.

One delayed group, step reactivity, 0 < rho < beta, prompt jump approximation.

Point kinetics:
    dn/dt = (rho - beta) n / Lambda + lambda C
    dC/dt = beta n / Lambda - lambda C
Starting from equilibrium, lambda C0 = beta n0 / Lambda.

Prompt jump: C cannot change instantly, and dn/dt is negligible on the
precursor time scale, so n = Lambda lambda C / (beta - rho).
This gives n1/n0 = beta / (beta - rho).

Substituting into the precursor equation gives
    dn/dt = n lambda rho / (beta - rho).

Without delayed neutrons, dn/dt = rho n / L, so the period is L / rho.
"""
from math import *


def solve(v):
    beta = 0.0065
    lam = 0.077
    rho = v["rho"] * 1e-3
    lifetime = v["L"] * 1e-3
    t = v["time"]

    jump = beta / (beta - rho)
    omega = lam * rho / (beta - rho)

    return {
        "jump": jump,
        "T": 1.0 / omega,
        "T0": lifetime / rho,
        "P": 100.0 * jump * exp(omega * t),
    }
