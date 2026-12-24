# Trains the small network that reads gauges. Only numpy: every step of the learning is written out below.
# Run: python3 train.py FOLDER     (FOLDER holds train.pics, train.truth, test.pics, test.truth, made by gauge.js)
import json
import sys
import time
from pathlib import Path

import numpy as np

np.seterr(all="ignore")          # numpy on a Mac prints false warnings for matrix products
SIDE, TURN = 64, 270             # picture size, and the angle that stands for the whole scale
rng = np.random.default_rng(1)


def load(folder, name):
    pics = np.fromfile(folder / (name + ".pics"), np.uint8).reshape(-1, SIDE, SIDE)
    truth = np.fromfile(folder / (name + ".truth"), np.float32)
    n = min(len(pics), len(truth))
    return pics[:n], truth[:n]


def level(pics):
    """Same average and same contrast for every picture, so light does not matter."""
    x = pics.reshape(len(pics), -1).astype(np.float32)
    x = (x - x.mean(1, keepdims=True)) / (x.std(1, keepdims=True) + 4)
    return x.reshape(-1, SIDE, SIDE, 1)


def target(f):
    """The needle as a point on a circle. The network learns the two numbers of this point."""
    a = np.radians((f - 0.5) * TURN)
    return np.stack([np.cos(a), np.sin(a)], 1).astype(np.float32)


class Conv:
    """Slides small filters over the picture. Each filter learns to find one kind of line or corner."""

    def __init__(self, size, step, before, after):
        self.size, self.step = size, step
        self.w = (rng.standard_normal((size * size * before, after)) * np.sqrt(2 / (size * size * before))).astype(np.float32)
        self.b = np.zeros(after, np.float32)

    def forward(self, x):
        k, s = self.size, self.step
        self.shape = x.shape
        win = np.lib.stride_tricks.sliding_window_view(x, (k, k), axis=(1, 2))[:, ::s, ::s]      # N,h,w,C,k,k
        self.h, self.v = win.shape[1:3]
        self.x = win.transpose(0, 1, 2, 4, 5, 3).reshape(-1, self.w.shape[0])
        y = self.x @ self.w + self.b
        self.on = y > 0                                                                          # ReLU: keep only positive answers
        return (y * self.on).reshape(len(x), self.h, self.v, -1)

    def backward(self, g):
        g = g.reshape(-1, self.w.shape[1]) * self.on
        self.dw, self.db = self.x.T @ g, g.sum(0)
        k, s, (n, _, _, c) = self.size, self.step, self.shape
        back = (g @ self.w.T).reshape(n, self.h, self.v, k, k, c)
        out = np.zeros(self.shape, np.float32)
        for i in range(k):
            for j in range(k):
                out[:, i:i + s * self.h:s, j:j + s * self.v:s] += back[:, :, :, i, j]
        return out


class Dense:
    """Every input is connected to every output."""

    def __init__(self, before, after, last=False):
        self.w = (rng.standard_normal((before, after)) * np.sqrt((1 if last else 2) / before)).astype(np.float32)
        self.b, self.last = np.zeros(after, np.float32), last

    def forward(self, x):
        self.shape = x.shape
        self.x = x.reshape(len(x), -1)
        y = self.x @ self.w + self.b
        self.on = np.ones_like(y, bool) if self.last else y > 0
        return y * self.on

    def backward(self, g):
        g = g * self.on
        self.dw, self.db = self.x.T @ g, g.sum(0)
        return (g @ self.w.T).reshape(self.shape)


NET = [Conv(5, 2, 1, 12), Conv(3, 2, 12, 24), Conv(3, 2, 24, 32), Conv(3, 1, 32, 32), Dense(512, 64), Dense(64, 2, last=True)]


def read(pics):
    out = []
    for i in range(0, len(pics), 256):
        x = level(pics[i:i + 256])
        for layer in NET:
            x = layer.forward(x)
        out.append(x)
    y = np.concatenate(out)
    return np.degrees(np.arctan2(y[:, 1], y[:, 0])) / TURN + 0.5, np.hypot(y[:, 0], y[:, 1])


def main():
    folder = Path(sys.argv[1])
    steps, batch = int(sys.argv[2]) if len(sys.argv) > 2 else 16000, 128
    pics, truth = load(folder, "train")
    tpics, ttruth = load(folder, "test")
    print(len(pics), "pictures to learn from,", len(tpics), "new pictures for the test,", sum(l.w.size + l.b.size for l in NET), "numbers to learn", flush=True)
    memory = [[np.zeros_like(p) for p in (l.w, l.b, l.w, l.b)] for l in NET]
    curve, start, loss = [], time.time(), 0
    for step in range(1, steps + 1):
        pick = rng.integers(0, len(pics), batch)
        x = level(pics[pick])
        for i in np.flatnonzero(rng.random(batch) < 0.15):                                       # cover a small part, like a hand or a pipe
            a, b, h, v = rng.integers(0, 52), rng.integers(0, 52), rng.integers(4, 14), rng.integers(4, 14)
            x[i, a:a + h, b:b + v] = rng.normal(0, 1)
        for layer in NET:
            x = layer.forward(x)
        miss = x - target(truth[pick])
        loss += float((miss ** 2).sum(1).mean())
        g = 2 * miss / batch
        for layer in reversed(NET):
            g = layer.backward(g)
        rate = 0.002 * min(1, step / 300) * (0.5 + 0.5 * np.cos(np.pi * step / steps)) + 1e-6    # big steps first, small steps at the end
        for layer, m in zip(NET, memory):                                                        # Adam
            for k, (p, d) in enumerate(((layer.w, layer.dw), (layer.b, layer.db))):
                m[k] += 0.1 * (d - m[k])
                m[k + 2] += 0.001 * (d * d - m[k + 2])
                p -= rate * (m[k] / (1 - 0.9 ** step)) / (np.sqrt(m[k + 2] / (1 - 0.999 ** step)) + 1e-8)
        if step % 500 == 0 or step in (1, 50, 100, 250):
            guess, sure = read(tpics[:2000])
            error = np.abs(guess - ttruth[:2000]) * 100
            curve.append([step, round(loss / (500 if step >= 500 else 1), 5), round(float(error.mean()), 3), round(float(np.median(error)), 3)])
            print("step", step, "average error %.2f%% of the scale, half are below %.2f%%, %.0f s" % (error.mean(), np.median(error), time.time() - start), flush=True)
            loss = 0
            np.concatenate([np.concatenate([l.w.ravel(), l.b]) for l in NET]).astype("<f4").tofile(folder / "weights.bin")
    guess, sure = read(tpics)
    error = np.abs(guess - ttruth) * 100
    result = {"pictures": len(pics), "test": len(tpics), "numbers": sum(l.w.size + l.b.size for l in NET), "steps": steps, "minutes": round((time.time() - start) / 60, 1),
              "mean": round(float(error.mean()), 3), "median": round(float(np.median(error)), 3), "within2": round(float((error < 2).mean() * 100), 1), "within5": round(float((error < 5).mean() * 100), 1),
              "sure": [round(float(error[sure > 0.9].mean()), 3), round(float((sure > 0.9).mean() * 100), 1)], "curve": curve}
    (folder / "training.json").write_text(json.dumps(result))
    print({k: v for k, v in result.items() if k != "curve"})


if __name__ == "__main__":
    main()
