"""IEEE 14-bus power flow in Python, written separately from the web version.

It uses complex numbers and a numerical Jacobian (small steps), so a mistake in the
hand-written derivatives of solver.js would show up as a different answer.
Run: python3 model.py
"""
import re
import numpy as np
from pathlib import Path

text = (Path(__file__).parent / "solver.js").read_text()
table = lambda name: np.array(eval(re.search(name + r"=(\[\[.*?\]\]);", text, re.S).group(1), {}))
bus, branch = table("BUS"), table("BRANCH")          # same input data, different method


def solve(scale=1.0, opened=()):
    n = len(bus)
    Y = np.diag(1j * bus[:, 3] / 100)
    for i, (f, t, r, x, b, a) in enumerate(branch):
        if i in opened:
            continue
        f, t, y, a = int(f) - 1, int(t) - 1, 1 / complex(r, x), a or 1
        Y[f, f] += (y + 1j * b / 2) / a ** 2
        Y[t, t] += y + 1j * b / 2
        Y[f, t] -= y / a
        Y[t, f] -= y / a
    want = ((bus[:, 4] - bus[:, 1] * scale) - 1j * bus[:, 2] * scale) / 100
    pa, pv = np.where(bus[:, 0] != 3)[0], np.where(bus[:, 0] == 1)[0]
    x = np.concatenate([np.zeros(len(pa)), np.ones(len(pv))])

    def state(x):
        ang, mag = np.zeros(n), bus[:, 5].copy()
        ang[pa], mag[pv] = x[:len(pa)], x[len(pa):]
        return mag * np.exp(1j * ang)

    def miss(x):
        v = state(x)
        d = want - v * np.conj(Y @ v)
        return np.concatenate([d.real[pa], d.imag[pv]])

    for _ in range(20):
        m = miss(x)
        if abs(m).max() < 1e-9:
            break
        J = np.column_stack([(miss(x + h) - miss(x - h)) / 2e-6 for h in np.eye(len(x)) * 1e-6])
        x = x - np.linalg.solve(J, m)
    v = state(x)
    return abs(v), np.degrees(np.angle(v)), (v * np.conj(Y @ v)).real.sum() * 100


if __name__ == "__main__":
    mag, ang, loss = solve()
    print("bus  V here  V published  angle here  angle published")
    for i in range(len(bus)):
        print("%3d  %.4f  %11.3f  %10.2f  %15.2f" % (i + 1, mag[i], bus[i, 6], ang[i], bus[i, 7]))
    print("largest difference: %.4f per unit, %.3f degrees" % (abs(mag - bus[:, 6]).max(), abs(ang - bus[:, 7]).max()))
    print("total loss: %.3f MW" % loss)
