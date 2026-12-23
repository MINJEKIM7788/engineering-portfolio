"""Second version of the 500 kV study. Newton-Raphson again, but the slopes are measured with small steps instead of formulas."""
import cmath
import math

NORTH = [(0, 1, 0.00172, 0.0208, 1.9668), (1, 2, 0.00228, 0.02761, 2.61835)]


def admittance(v, lost):
    lines = list(NORTH)
    lines += [(2, 3, 0.0036, 0.0373 * (1 - v["comp"] / 100), 3.44)] * int(v["ckt"] - (lost == 1))
    lines += [(3, 4, 0.00093, 0.00912, 0.85443)] * (2 - (lost == 2))
    y = [[0j] * 5 for _ in range(5)]
    for a, b, r, x, c in lines:
        s = 1 / complex(r, x)
        y[a][a] += s + 0.5j * c
        y[b][b] += s + 0.5j * c
        y[a][b] -= s
        y[b][a] -= s
    return y


def error(u, y, p, q):
    """u holds four angles and three voltages. The result is how far each station is from its power balance."""
    e = [cmath.rect(m, a) for m, a in ((1.02, 0), (u[4], u[0]), (1.0, u[1]), (u[5], u[2]), (u[6], u[3]))]
    s = [e[i] * sum(y[i][k] * e[k] for k in range(5)).conjugate() for i in range(5)]
    return [s[i].real - p[i] for i in (1, 2, 3, 4)] + [s[i].imag - q[i] for i in (1, 3, 4)]


def gauss(a, b):
    n = len(b)
    m = [r[:] + [z] for r, z in zip(a, b)]
    for i in range(n):
        j = max(range(i, n), key=lambda r: abs(m[r][i]))
        m[i], m[j] = m[j], m[i]
        if abs(m[i][i]) < 1e-10:
            return None
        for r in range(n):
            if r != i:
                f = m[r][i] / m[i][i]
                m[r] = [x - f * z for x, z in zip(m[r], m[i])]
    return [m[i][n] / m[i][i] for i in range(n)]


class Network:
    def __init__(self, v, lost):
        self.y, self.sup = admittance(v, lost), v["sup"] / 100
        self.start = 15.3 if v["ckt"] == 3 else 15.1
        self.points, x, h, u = [], 0.0, 40.0, None
        while h > 0.05 and x <= 2500:
            r = self.point(x, u)
            if r is None or (u and u[6] - r[6] > 0.12):
                if u is None:
                    break
                x -= h
                h /= 2
                x += h
                continue
            u = r
            self.points.append((x, u))
            x += h
        self.nose = self.points[-1][0] if self.points else float("nan")

    def point(self, mw, u=None):
        d = mw / 100
        p, q = [0, 0, 6 + d / 2, 0, -self.start - d], [0, 0, 0, 0, self.sup * (1 + d / self.start)]
        u = list(u or [0, 0, 0, 0, 1, 1, 1])
        for _ in range(30):
            f = error(u, self.y, p, q)
            if max(map(abs, f)) < 1e-7:
                return u
            cols = []
            for k in range(7):
                w = u[:]
                w[k] += 1e-6
                cols.append([(a - b) / 1e-6 for a, b in zip(error(w, self.y, p, q), f)])
            step = gauss([[cols[k][i] for k in range(7)] for i in range(7)], f)
            if step is None:
                return None
            u = [a - b for a, b in zip(u, step)]
            if not all(0.3 < z < 2 for z in u[4:]):
                return None
        return None

    def volts(self, mw):
        if not self.points or mw > self.nose:
            return None
        near = [u for x, u in self.points if x <= mw][-1]
        u = self.point(mw, near)
        return u and [1.02, u[4], 1.0, u[5], u[6]]


def last_good(top, bad):
    if not top > 0 or bad(0):
        return 0
    x = 0
    while x < top and not bad(min(top, x + 40)):
        x += 40
    if x >= top:
        return top
    a, b = x, min(top, x + 40)
    for _ in range(12):
        m = (a + b) / 2
        a, b = (a, m) if bad(m) else (m, b)
    return a


def solve(v):
    nets = [Network(v, k) for k in range(3)]
    full, start, nan = nets[0], nets[0].start * 100, float("nan")

    def outside(x):
        r = full.volts(x)
        return r is None or min(r) < 0.98 or max(r) > 1.1
    keep = last_good(full.nose, outside)

    def limit(k):
        n = nets[k]
        if not n.points:
            return 0
        best = min(keep, max(0, 0.9 * (start + n.nose) - start))
        if k:
            def deep(x):
                a, b = full.volts(x), n.volts(x)
                return a is None or b is None or any((p - q) / p > 0.05 for p, q in zip(a, b))
            best = min(best, last_good(n.nose, deep))
        return best
    k = int(v["out"])
    a, b = full.volts(v["extra"]), nets[k].volts(v["extra"])
    return {"Va": a[4] * 500 if a else nan, "Vb": b[4] * 500 if b else nan,
            "drop": max((p - q) / p * 100 for p, q in zip(a, b)) if a and b else nan,
            "nose": nets[k].nose if nets[k].points else 0, "safe": limit(k), "worst": min(limit(1), limit(2))}
