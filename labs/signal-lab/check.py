"""Independent check of signal.js: sample a sine for real, then look for its frequency with a Fourier sum."""
from math import sin, cos, pi, hypot


def heard(tone, rate, n=400):
    x = [sin(2 * pi * tone * k / rate) for k in range(n)]
    best = max(range(n // 2 + 1), key=lambda b: hypot(sum(x[k] * cos(2 * pi * b * k / n) for k in range(n)), sum(x[k] * sin(2 * pi * b * k / n) for k in range(n))))
    return best * rate / n


if __name__ == "__main__":
    for tone, rate in ((1000, 8000), (3500, 8000), (4500, 8000), (7000, 8000), (9000, 8000), (3000, 4000), (5200, 2000)):
        print("%d Hz sampled %d times a second sounds like %.0f Hz" % (tone, rate, heard(tone, rate)))
