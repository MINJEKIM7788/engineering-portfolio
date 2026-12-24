# A second version of the closing calculation, written separately. It uses complex numbers and a different solver (RK4).
# Run: python3 check.py
import cmath, math

F0, H, D, DROOP = 60.0, 3.5, 22.0, 0.05
X = 0.20 + 0.10 + 0.05


def current(v, angle):
    """Size of the first current: the voltage across the open breaker divided by the reactance."""
    return abs((cmath.rect(v, angle) - 1) / (1j * X))


def power(v, angle):
    """Real power into the grid, from S = V times the complex conjugate of I."""
    i = (cmath.rect(v, angle) - 1) / (1j * X)
    return (1 * i.conjugate()).real


def swing(v, degrees, slip, fset, seconds=5.0, dt=1e-4):
    y = [math.radians(degrees), slip, 0.0]                  # angle, slip in Hz, turbine power
    top_i, top_p = current(v, y[0]), abs(power(v, y[0]))

    def rate(y):
        pm = min(1.0, max(0.0, (fset - F0 - y[1]) / (DROOP * F0)))
        return [2 * math.pi * y[1], F0 / (2 * H) * (y[2] - power(v, y[0]) - D * y[1] / F0), (pm - y[2]) / 0.7]

    for _ in range(int(seconds / dt)):
        a = rate(y)
        b = rate([q + dt / 2 * k for q, k in zip(y, a)])
        c = rate([q + dt / 2 * k for q, k in zip(y, b)])
        d = rate([q + dt * k for q, k in zip(y, c)])
        y = [q + dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4) for q, k1, k2, k3, k4 in zip(y, a, b, c, d)]
        y[0] = (y[0] + math.pi) % (2 * math.pi) - math.pi
        top_i, top_p = max(top_i, current(v, y[0])), max(top_p, abs(power(v, y[0])))
    return current(v, math.radians(degrees)), top_i, top_p, math.degrees(y[0])


if __name__ == "__main__":
    print("angle  slip   voltage  first current  highest current  highest torque  angle after 5 s")
    for angle, slip, v in ((5, 0.05, 1.01), (30, 0.05, 1.0), (63, 0.3, 1.02), (120, 0.1, 1.0), (170, -0.2, 0.97)):
        print("%5.0f  %5.2f  %6.2f  %12.3f  %14.3f  %14.3f  %14.2f" % ((angle, slip, v) + swing(v, angle, slip, F0 + slip)))
