// The maths of sampling. A repeating wave is a sum of sines, so each sine can be followed on its own.
export const WAVES = ['Sine', 'Square', 'Triangle', 'Sawtooth'];

// The sines inside a wave, up to "top" hertz. Each one has a frequency f, a height a and a sign inside a.
export function parts(wave, tone, top = 20000) {
  const out = [];
  for (let n = 1; n * tone <= top && n <= 199; n++) {
    let a = 0;
    if (wave === 'Sine') a = n === 1 ? 1 : 0;
    else if (wave === 'Square') a = n % 2 ? 4 / (Math.PI * n) : 0;
    else if (wave === 'Triangle') a = n % 2 ? 8 / (Math.PI * n) ** 2 * (n % 4 === 1 ? 1 : -1) : 0;
    else a = 2 / (Math.PI * n) * (n % 2 ? 1 : -1);
    if (a) out.push({ f: n * tone, a });
  }
  return out;
}

// Sampling cannot tell f from f minus the sample rate. The copy nearest to zero is the one you get back.
// A negative answer means the wave runs backwards.
export const fold = (f, rate) => f - rate * Math.round(f / rate);

// Low-pass filter in front of the sampler: how much of a sine at f gets through (Butterworth, 8th order).
export const pass = (f, cut) => 1 / Math.sqrt(1 + (f / cut) ** 16);

// Everything after the sampler. The filter cuts at 40% of the sample rate, a little below half.
export function sampled(list, rate, filter) {
  return list.map(p => ({ from: p.f, f: fold(p.f, rate), a: p.a * (filter ? pass(p.f, .4 * rate) : 1) }));
}

export const value = (list, t) => list.reduce((s, p) => s + p.a * Math.sin(2 * Math.PI * p.f * t), 0);
