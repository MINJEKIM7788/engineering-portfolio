// Draws the pictures, plays the sounds and connects the controls. The maths is in signal.js.
import { WAVES, parts, fold, sampled, value } from './signal.js';
const $ = id => document.getElementById(id), s = { wave: 'Sine', tone: 7000, rate: 8000, filter: false };
const num = x => Math.round(x).toLocaleString('en-CA'), Q = location.search;
const cases = [['Good sampling', { wave: 'Sine', tone: 1000, rate: 8000, filter: false }], ['Too slow', { wave: 'Sine', tone: 7000, rate: 8000, filter: false }], ['Filter on', { wave: 'Sine', tone: 7000, rate: 8000, filter: true }], ['Square wave', { wave: 'Square', tone: 900, rate: 8000, filter: false }]];
WAVES.forEach(w => $('wave').add(new Option(w, w)));

// ---------- pictures ----------
const css = n => getComputedStyle(document.body).getPropertyValue(n).trim();
// light-dark() colours must be read from a real element
const probe = document.createElement('i'); probe.hidden = true; document.body.append(probe);
const ink = n => { probe.style.color = 'var(' + n + ')'; return getComputedStyle(probe).color };
function sheet(id, W) {
  const c = $(id), small = c.clientWidth < 520, w = small ? 560 : W, h = w * (id === 'wheels' ? .5 : small ? .7 : id === 'spec' ? .33 : .5); c.style.aspectRatio = w + '/' + h;
  c.width = w * 2; c.height = h * 2; const x = c.getContext('2d'); x.scale(2, 2); x.font = '600 ' + (small ? 19 : 16) + 'px Barlow,sans-serif'; x.lineCap = x.lineJoin = 'round'; return [x, w, h];
}
const line = (x, pts, col, wide) => { x.strokeStyle = col; x.lineWidth = wide; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke() };
const real = () => parts(s.wave, s.tone), got = () => sampled(real(), s.rate, s.filter);

function drawTime() {
  const [x, w, h] = sheet('time', 860), n = 20, T = n / s.rate, X = t => 16 + t / T * (w - 32), Y = v => h / 2 + 8 - v * h * .3, a = real(), b = got();
  line(x, [[16, Y(0)], [w - 16, Y(0)]], ink('--line'), 1.5);
  const curve = l => { const p = []; for (let i = 0; i <= 900; i++) p.push([X(T * i / 900), Y(value(l, T * i / 900))]); return p };
  x.globalAlpha = .75; line(x, curve(a), ink('--mut'), 2); x.globalAlpha = 1; line(x, curve(b), ink('--hot'), 3.5);
  for (let i = 0; i <= n; i++) { const t = i / s.rate; x.fillStyle = ink('--blue'); x.beginPath(); x.arc(X(t), Y(value(b, t)), 6.5, 0, 7); x.fill(); x.strokeStyle = ink('--panel'); x.lineWidth = 2; x.stroke() }
  x.fillStyle = ink('--ink'); x.fillText(n + ' samples, ' + (T * 1000).toFixed(1) + ' milliseconds', 16, 24);
}
function drawSpec() {
  const [x, w, h] = sheet('spec', 1240), top = 16000, X = f => 20 + f / top * (w - 40), base = h - 44, Y = a => base - Math.min(1, Math.abs(a) / 1.3) * (h - 110), half = s.rate / 2;
  x.fillStyle = ink('--sky'); x.globalAlpha = .7; x.fillRect(X(0), 44, X(half) - X(0), base - 44); x.globalAlpha = 1;
  line(x, [[20, base], [w - 20, base]], ink('--ink'), 2);
  x.textAlign = 'center'; for (let f = 0; f <= top; f += w < 700 ? 4000 : 2000) { x.fillStyle = ink('--mut'); x.fillText(f ? num(f) : '0', Math.min(w - 40, Math.max(26, X(f))), base + 24) }
  x.setLineDash([8, 6]); line(x, [[X(half), 44], [X(half), base]], ink('--ink'), 2); x.setLineDash([]);
  x.fillStyle = ink('--ink'); x.textAlign = X(half) > w * .6 ? 'right' : 'left'; x.fillText('Half the sample rate: ' + num(half) + ' Hz', X(half) + (x.textAlign === 'left' ? 8 : -8), 30); x.textAlign = 'left';
  x.fillStyle = ink('--mut'); x.textAlign = 'right'; if (X(half) < w * .6) x.fillText('Tone in hertz', w - 20, base - 12); x.textAlign = 'left';
  const stick = (f, a, col, wide, dx) => { if (Math.abs(a) < .008 || f > top) return; line(x, [[X(f) + dx, base], [X(f) + dx, Y(a)]], col, wide); x.fillStyle = col; x.beginPath(); x.arc(X(f) + dx, Y(a), wide + 2, 0, 7); x.fill() };
  real().forEach(p => stick(p.f, p.a, ink('--mut'), 3, -4));
  got().forEach(p => stick(Math.abs(p.f), p.a, ink(p.from > half ? '--hot' : '--blue'), 4, 4));
}
let turn = 0;
function drawWheels(dt) {
  const [x, w, h] = sheet('wheels', 760), step = s.tone / s.rate; turn += dt * 6;                       // six camera pictures each second
  const seen = Math.floor(turn) * step, r = h * .34;
  [[w * .27, turn * step, 'Real wheel'], [w * .73, seen, 'What the camera shows']].forEach(([cx, a, name], n) => {
    const cy = h * .45; x.fillStyle = ink('--ink'); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = ink('--panel'); x.beginPath(); x.arc(cx, cy, r * .8, 0, 7); x.fill();
    for (let i = 0; i < 5; i++) { const q = 2 * Math.PI * (a + i / 5) - Math.PI / 2; line(x, [[cx, cy], [cx + r * .8 * Math.cos(q), cy + r * .8 * Math.sin(q)]], i ? ink('--mut') : ink('--hot'), i ? 7 : 12) }
    x.fillStyle = ink('--ink'); x.beginPath(); x.arc(cx, cy, r * .16, 0, 7); x.fill(); x.textAlign = 'center'; x.fillText(name, cx, h - 16); x.textAlign = 'left';
  });
}

// ---------- sound: one small oscillator for each tone ----------
let ctx, gain, bank = [], playing = null, sliding = null;
function sound() {
  bank.forEach(o => o.stop()); bank = []; if (!playing) return;
  if (!ctx) { ctx = new AudioContext(); gain = ctx.createGain(); gain.gain.value = .09; gain.connect(ctx.destination) }
  ctx.resume();
  const list = (playing === 'real' ? real() : got()).map(p => ({ f: Math.abs(p.f), a: p.a })).filter(p => p.f > 20 && Math.abs(p.a) > .01).slice(0, 40);
  bank = list.map(p => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = p.f; g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(p.a, ctx.currentTime + .03); o.connect(g).connect(gain); o.start(); return o });
}
// While the slider moves, a sine only needs a new pitch and volume, so there are no clicks.
function retune() { if (playing && bank.length === 1 && s.wave === 'Sine') { const p = playing === 'real' ? real()[0] : got()[0]; if (Math.abs(p.a) > .01 && Math.abs(p.f) > 20) { bank[0].frequency.setTargetAtTime(Math.abs(p.f), ctx.currentTime, .02); if (!s.filter || playing === 'real') return } } sound() }
function buttons() { $('real').setAttribute('aria-pressed', playing === 'real'); $('real').textContent = playing === 'real' ? 'Stop' : 'Play the real sound'; $('copy').setAttribute('aria-pressed', playing === 'copy' && !sliding); $('copy').textContent = playing === 'copy' && !sliding ? 'Stop' : 'Play the sampled sound'; $('sweep').setAttribute('aria-pressed', !!sliding); $('sweep').textContent = sliding ? 'Stop' : 'Slide the tone up' }
const stopSlide = () => { clearInterval(sliding); sliding = null };
for (const k of ['real', 'copy']) $(k).onclick = () => { const on = playing === k && !sliding; stopSlide(); playing = on ? null : k; sound(); buttons() };
$('sweep').onclick = () => {
  if (sliding) { stopSlide(); playing = null; sound(); return buttons() }
  Object.assign(s, { wave: 'Sine', filter: false, rate: 8000, tone: 200 }); playing = 'copy'; sync(); sound();
  sliding = setInterval(() => { s.tone += 50; if (s.tone >= 7800) { stopSlide(); playing = null; sound(); buttons() } sync(); retune() }, 60); buttons();
};

// ---------- words and controls ----------
function sync() {
  for (const k of ['wave', 'tone', 'rate']) $(k).value = s[k]; $('filter').checked = s.filter;
  $('tone-o').textContent = num(s.tone) + ' Hz'; $('rate-o').textContent = num(s.rate);
  const half = s.rate / 2, f = fold(s.tone, s.rate), g = got(), loud = g.filter(p => Math.abs(p.a) > .05), bad = loud.filter(p => p.from > half), first = g[0], m = $('msg');
  const edge = s.wave === 'Sine' && s.tone === half, gone = !loud.length;
  m.className = bad.length || edge ? 'bad' : 'ok';
  m.textContent = edge ? 'Exactly half the sample rate. Every sample lands on zero, so the tone disappears.' : gone ? 'The filter removed the tone before sampling. Silence is better than a wrong answer.' : !bad.length ? (s.filter && s.wave !== 'Sine' ? 'The filter removed the high tones, so nothing false comes back. The corners become round.' : 'Fast enough. The rebuilt wave matches the real one.') : s.wave === 'Sine' ? 'Too slow. A ' + num(s.tone) + ' Hz tone comes back as ' + num(Math.abs(f)) + ' Hz.' : 'Some high tones inside this wave fold back and make false tones.';
  const box = (n, u, l) => '<div><b class="num">' + n + ' <small>' + u + '</small></b><span>' + l + '</span></div>';
  $('out').innerHTML = box(num(s.tone), 'Hz', 'Real tone') + box(num(half), 'Hz', 'Half the sample rate') + box(gone || edge ? 'None' : num(Math.abs(first.f)), gone || edge ? '' : 'Hz', 'Main tone after sampling') + box(bad.length, '', 'False tones') + box((s.rate / s.tone).toFixed(1), '', 'Samples in each wave');
  const one = ((s.tone / s.rate) % 1 + 1) % 1; $('wheel-p').textContent = 'The wheel makes ' + (s.tone / s.rate).toFixed(2) + ' turns between two pictures. ' + (one === 0 ? 'The camera shows it standing still.' : one === .5 ? 'The camera cannot tell which way it turns.' : one > .5 ? 'The camera shows it turning backwards.' : s.tone > s.rate ? 'The camera shows it turning too slowly.' : 'The camera shows the right direction.');
  document.querySelectorAll('#cases button').forEach((b, i) => b.setAttribute('aria-pressed', Object.entries(cases[i][1]).every(([k, v]) => s[k] === v)));
  drawTime(); drawSpec();
}
cases.forEach(([name, set]) => { const b = document.createElement('button'); b.textContent = name; b.onclick = () => { if (sliding) { stopSlide(); buttons() } Object.assign(s, set); sync(); sound() }; $('cases').append(b) });
$('wave').onchange = e => { s.wave = e.target.value; sync(); sound() };
$('filter').onchange = e => { s.filter = e.target.checked; sync(); sound() };
for (const k of ['tone', 'rate']) $(k).oninput = e => { if (sliding) { stopSlide(); buttons() } s[k] = +e.target.value; sync(); retune() };
document.addEventListener('visibilitychange', () => { if (document.hidden && playing) { stopSlide(); playing = null; sound(); buttons() } });
addEventListener('resize', () => { drawTime(); drawSpec() }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', sync); addEventListener('look', sync); document.fonts?.ready.then(sync);

if (Q.includes('hero')) { document.body.append($('time')); [...document.body.children].forEach(e => { if (e !== $('time') && e !== probe) e.style.display = 'none' }) }
sync(); drawWheels(.3);
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { let last = 0; const loop = t => { const r = $('wheels').getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) drawWheels(Math.min(.05, (t - last) / 1000)); last = t; requestAnimationFrame(loop) }; requestAnimationFrame(loop) }
if (Q.includes('test')) document.body.setAttribute('data-test', Math.abs(fold(7000, 8000)) === 1000 && $('out').children.length === 5 ? 'PASS' : 'FAIL');
