# Checks the network a second time, in plain Python without numpy. Only loops, so you can follow every number.
# Run: python3 check.py      It reads weights.bin, samples.pics and samples.json from this folder.
import json
import math
import struct
from pathlib import Path

HERE = Path(__file__).parent
LAYERS = [(5, 2, 1, 12), (3, 2, 12, 24), (3, 2, 24, 32), (3, 1, 32, 32)]    # filter size, step, inputs, filters
DENSE = [(512, 64), (64, 2)]

raw = (HERE / "weights.bin").read_bytes()
numbers = struct.unpack("<%df" % (len(raw) // 4), raw)
at = 0


def take(n):
    global at
    at += n
    return numbers[at - n:at]


conv = [(k, s, c, f, take(k * k * c * f), take(f)) for k, s, c, f in LAYERS]
dense = [(n, m, take(n * m), take(m)) for n, m in DENSE]
assert at == len(numbers), "the weight file has the wrong size"


def level(p):
    """Same average and same contrast for every picture."""
    mean = sum(p) / len(p)
    spread = math.sqrt(sum((v - mean) ** 2 for v in p) / len(p)) + 4
    return [(v - mean) / spread for v in p]


def read(picture):
    x, side = level(picture), 64
    for k, step, c, f, w, b in conv:
        out = (side - k) // step + 1
        y = []
        for row in range(out):
            for col in range(out):
                total = list(b)
                for i in range(k):
                    for j in range(k):
                        p = ((row * step + i) * side + col * step + j) * c
                        for d in range(c):
                            v = x[p + d]
                            if v:
                                q = ((i * k + j) * c + d) * f
                                for e in range(f):
                                    total[e] += v * w[q + e]
                y += [t if t > 0 else 0.0 for t in total]          # ReLU: keep only positive answers
        x, side = y, out
    for n, m, w, b in dense:
        y = [b[j] + sum(x[i] * w[i * m + j] for i in range(n)) for j in range(m)]
        x = y if m == 2 else [max(0.0, t) for t in y]
    return math.degrees(math.atan2(x[1], x[0])) / 270 + 0.5        # the point on the circle becomes a reading from 0 to 1


if __name__ == "__main__":
    pictures = (HERE / "samples.pics").read_bytes()
    samples = json.loads((HERE / "samples.json").read_text())
    worst, errors = 0, []
    for i, s in enumerate(samples):
        r = read(pictures[i * 4096:(i + 1) * 4096])
        worst = max(worst, abs(r - s["read"]))
        errors.append(abs(r - s["true"]) * 100)
    print("%d pictures. Largest difference between the two programs: %.5f%% of the scale" % (len(samples), worst * 100))
    print("Average error compared with the true value: %.2f%% of the scale" % (sum(errors) / len(errors)))
    assert worst < 1e-4, "the two programs do not agree"
    print("PASS")
