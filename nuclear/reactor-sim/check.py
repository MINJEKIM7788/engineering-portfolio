# A second version of the reactor model, written separately and solved in a slower but more exact way.
# It keeps the prompt neutrons (the page uses the prompt-jump shortcut) and steps xenon with small time steps.
# Run: python3 check.py
import math

BETA = [0.000215, 0.001424, 0.001274, 0.002568, 0.000748, 0.000273]
LAM = [0.0124, 0.0305, 0.111, 0.301, 1.14, 3.01]
LIFE = 0.0009
TEMP, TAU = -0.003, 8.0
DECAY = 0.065


def rise(step_mk, p0=0.5, seconds=20.0, dt=5e-4):
    """Power after a small rod movement, with the fuel getting hotter. Fourth-order Runge-Kutta."""
    beta = sum(BETA)
    y = [p0] + [b / LIFE / l * p0 for b, l in zip(BETA, LAM)] + [p0]
    rods = -TEMP * p0 + step_mk / 1000

    def rate(y):
        n, c, fuel = y[0], y[1:7], y[7]
        rho = rods + TEMP * fuel
        heat = n * (1 - DECAY) + DECAY * p0
        return ([(rho - beta) / LIFE * n + sum(l * q for l, q in zip(LAM, c))]
                + [b / LIFE * n - l * q for b, l, q in zip(BETA, LAM, c)] + [(heat - fuel) / TAU])

    out, t, marks = [], 0.0, [5, 10, 20]
    while marks:
        a = rate(y)
        b = rate([q + dt / 2 * k for q, k in zip(y, a)])
        c = rate([q + dt / 2 * k for q, k in zip(y, b)])
        d = rate([q + dt * k for q, k in zip(y, c)])
        y = [q + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4) for q, k1, k2, k3, k4 in zip(y, a, b, c, d)]
        t += dt
        if t >= marks[0] - dt / 2:
            out.append(y[0])
            marks.pop(0)
    return out


def xenon(p=1.0, dt=2.0):
    """Xenon in mk after a shutdown from power p."""
    li, lx = math.log(2) / 6.585 / 3600, math.log(2) / 9.169 / 3600
    burn = 14 * lx * p
    x = x0 = 30 * burn / (burn + lx)
    i = 0.955 * 30 * burn / li
    t, peak, when, back = 0.0, x, 0.0, None
    while back is None:
        i, x = i - li * i * dt, x + (li * i - lx * x) * dt
        t += dt
        if x > peak:
            peak, when = x, t
        if x - x0 < 15 and t > 7200 * 2:
            back = t
    return x0, peak, when / 3600, back / 3600


def decay_heat(hours, days=365):
    t, run = hours * 3600, days * 86400
    return 0.066 * (t ** -0.2 - (t + run) ** -0.2) * 100


if __name__ == "__main__":
    for mk in (0.2, 0.5, -1.0):
        print("rods %+.1f mk from 50%%: power after 5, 10, 20 s =" % mk, "  ".join("%.2f%%" % (100 * n) for n in rise(mk)))
    print("xenon: %.1f mk at the start, highest %.1f mk after %.1f h, 15 mk of reserve is enough again after %.1f h" % xenon())
    print("decay heat after 1 h, 24 h, 168 h: " + "  ".join("%.2f%%" % decay_heat(h) for h in (1, 24, 168)))
