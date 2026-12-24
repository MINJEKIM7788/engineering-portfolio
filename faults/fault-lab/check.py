# A second solution of the fault lab, with a different method.
# The page uses symmetrical components. This script never does: it builds the full three-phase network
# (15 wires, real star-delta transformer windings), adds the fault as a very small resistance, and solves it.
# Run: python3 check.py            prints the fault current of every bus and fault type in kA
import cmath, json, math, sys

BASE = 100.0
KV = [13.8, 115.0, 115.0, 115.0, 13.8]
SHIFT = [-30, 0, 0, 0, -30]
a = cmath.rect(1, 2 * math.pi / 3)


def inv(m):
    n = len(m)
    w = [list(map(complex, r)) + [1 + 0j if i == j else 0j for j in range(n)] for i, r in enumerate(m)]
    for c in range(n):
        p = max(range(c, n), key=lambda r: abs(w[r][c]))
        w[c], w[p] = w[p], w[c]
        d = w[c][c]
        w[c] = [x / d for x in w[c]]
        for r in range(n):
            if r != c and w[r][c]:
                f = w[r][c]
                w[r] = [x - f * y for x, y in zip(w[r], w[c])]
    return [r[n:] for r in w]


def coupled(z1, z0):
    """3 x 3 impedance of a balanced element: self and mutual values."""
    s, m = (z0 + 2 * z1) / 3, (z0 - z1) / 3
    return [[s if i == j else m for j in range(3)] for i in range(3)]


def solve(bus, kind, ohm):
    n = 15
    Y, I = [[0j] * n for _ in range(n)], [0j] * n

    def shunt(b, y3, e=None):
        for i in range(3):
            for j in range(3):
                Y[3 * b + i][3 * b + j] += y3[i][j]
                if e:
                    I[3 * b + i] += y3[i][j] * e[j]

    def emf(b):
        return [cmath.rect(1, math.radians(SHIFT[b] - 120 * i)) for i in range(3)]

    zn = 3 * (13800 / math.sqrt(3) / 10) / (13.8 ** 2 / BASE)
    shunt(0, inv(coupled(0.0034 + 0.17j, zn + 0.05j)), emf(0))
    shunt(3, inv(coupled(0.0017 + 0.025j, 0.003 + 0.03j)), emf(3))
    ym = 1 / (0.05 + 1j)                                         # motors: star without neutral
    shunt(4, [[ym * (2 / 3 if i == j else -1 / 3) for j in range(3)] for i in range(3)], emf(4))

    zb = 115.0 ** 2 / BASE
    for f, t, km in ((1, 2, 40), (2, 3, 50), (3, 1, 60)):
        y = inv(coupled((0.12 + 0.47j) * km / zb, (0.35 + 1.4j) * km / zb))
        for i in range(3):
            for j in range(3):
                Y[3 * f + i][3 * f + j] += y[i][j]
                Y[3 * t + i][3 * t + j] += y[i][j]
                Y[3 * f + i][3 * t + j] -= y[i][j]
                Y[3 * t + i][3 * f + j] -= y[i][j]

    def star_delta(star, delta, pairs, z):
        """Three single-phase transformers. Star winding i sits between phase i and ground, delta winding between two phases."""
        y = 1 / z
        for i, (p, q) in enumerate(pairs):
            k = {3 * star + i: 1.0, 3 * delta + p: -1 / math.sqrt(3), 3 * delta + q: 1 / math.sqrt(3)}
            for r, cr in k.items():
                for c, cc in k.items():
                    Y[r][c] += y * cr * cc

    star_delta(1, 0, [(0, 1), (1, 2), (2, 0)], 0.003 + 0.08j)    # the 115 kV side leads by 30 degrees
    star_delta(4, 2, [(0, 2), (1, 0), (2, 1)], 0.006 + 0.15j)

    r = ohm / (KV[bus] ** 2 / BASE)
    tiny = 1e-7
    k = 3 * bus

    def link(i, j, g):
        Y[k + i][k + i] += g
        if j is not None:
            Y[k + j][k + j] += g
            Y[k + i][k + j] -= g
            Y[k + j][k + i] -= g

    ends = {"LLL": [(0, None, 1 / (r + tiny)), (1, None, 1 / (r + tiny)), (2, None, 1 / (r + tiny))],
            "LG": [(0, None, 1 / (r + tiny))], "LL": [(1, 2, 1 / (r + tiny))]}
    if kind != "LLG":
        for e in ends[kind]:
            link(*e)
        Z = inv(Y)
        V = [sum(Z[i][j] * I[j] for j in range(n)) for i in range(n)]
        amps = [0j, 0j, 0j]
        for i, j, g in ends[kind]:
            c = g * (V[k + i] - (V[k + j] if j is not None else 0))
            amps[i] += c
            if j is not None:
                amps[j] -= c
    else:                                                        # B and C meet at one point, then r to ground
        big, gg = 1 / tiny, 1 / (r + tiny)
        for i in range(n):
            Y[i].append(0j)
        Y.append([0j] * (n + 1))
        I.append(0j)
        for i in (1, 2):
            Y[k + i][k + i] += big
            Y[n][n] += big
            Y[k + i][n] -= big
            Y[n][k + i] -= big
        Y[n][n] += gg
        Z = inv(Y)
        V = [sum(Z[i][j] * I[j] for j in range(n + 1)) for i in range(n + 1)]
        amps = [0j, big * (V[k + 1] - V[n]), big * (V[k + 2] - V[n])]
    ib = BASE / (math.sqrt(3) * KV[bus])
    return [abs(x) * ib for x in amps], [abs(v) for v in V[:15]]


if __name__ == "__main__":
    kinds = ("LLL", "LG", "LL", "LLG")
    if "json" in sys.argv:
        print(json.dumps([[[solve(b, t, r) for t in kinds] for b in range(5)] for r in (0, 5)]))
        sys.exit()
    print("Fault current in kA (largest phase), solid fault")
    print("bus        three-phase  line-ground  line-line  two lines-ground")
    for b, name in enumerate(("Generator", "North", "East", "Grid", "Factory")):
        print("%-10s" % name + "".join("%12.3f" % max(solve(b, t, 0)[0]) for t in kinds))
