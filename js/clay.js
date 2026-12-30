// Clay, a trial: ?clay=rini for Rini alone, ?clay=all for everybody. Each piece is puffed up into a real 3D shape and lit once, then posed like a stop-motion puppet.
import { ell, curve, freeze, rng, trace, kiln } from './paint.js';
import { BENCH, bend, line, put, smooth } from './people.js';

const Q = 4, FPS = 12, HEAD = 1.32, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const SKIN = '#c98a60', HAIR = '#3a2a2a', TEAL = '#2f9a8f', MUSTARD = '#e8ab3c', CREAM = '#f0e0c4', RED = '#d8432f';
let Z = rng(5), P = null;

/* ---------- modelling ---------- */
// Puffs a flat outline into a rounded lump: solves for a stretched skin over the shape, coarse first, then fine.
function puff(mask, w, h) {
  let u = null, pw = 0, ph = 0;
  for (const s of [8, 4, 2, 1]) {
    const W = Math.ceil(w / s) + 2, H = Math.ceil(h / s) + 2, m = new Uint8Array(W * H), v = new Float32Array(W * H);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const px = Math.min(w - 1, ((x - 0.5) * s) | 0), py = Math.min(h - 1, ((y - 0.5) * s) | 0);
      if (mask[(py * w + px) * 4 + 3] < 110) continue;
      m[y * W + x] = 1; if (u) v[y * W + x] = u[Math.min(ph - 1, (y + 1) >> 1) * pw + Math.min(pw - 1, (x + 1) >> 1)];
    }
    for (let n = s === 8 ? 60 : s === 1 ? 14 : 24; n--;) for (let y = 1; y < H - 1; y++) for (let x = 1, i = y * W + 1; x < W - 1; x++, i++) if (m[i]) v[i] += 1.5 * ((v[i - 1] + v[i + 1] + v[i - W] + v[i + W] + s * s) / 4 - v[i]);
    u = v; pw = W; ph = H;
  }
  return { u, W: pw };
}
// One lump of clay. o: cuts (lines pressed in with a tool), flat (how thin), gloss, rot (the angle it is usually held at, so its light stays overhead)
function lump(x, pts, col, { cuts = [], cut = 1.1, flat = 0.85, gloss = 0.1, rot = 0, print = 1, solid = 1 } = {}) {
  const m = x.getTransform(), at2 = pts.map(([a, b]) => [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]), xs = at2.map(p => p[0]), ys = at2.map(p => p[1]), x0 = Math.max(0, Math.floor(Math.min(...xs) - 4)), y0 = Math.max(0, Math.floor(Math.min(...ys) - 4));
  const w = Math.min(x.canvas.width, Math.ceil(Math.max(...xs) + 4)) - x0, h = Math.min(x.canvas.height, Math.ceil(Math.max(...ys) + 4)) - y0; if (w < 2 || h < 2) return;
  const sheet = () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.setTransform(m.a, m.b, m.c, m.d, m.e - x0, m.f - y0); g.lineCap = g.lineJoin = 'round'; return g; };
  const g = sheet(); trace(g, pts); g.fillStyle = '#fff'; g.fill();
  const im = g.getImageData(0, 0, w, h), d = im.data, { u, W } = puff(d, w, h), z = new Float32Array(w * h);
  let press = null; if (cuts.length) { const k = sheet(); for (const [lw, a] of [[cut * 2, 0.3], [cut * 1.3, 0.4], [cut * 0.6, 0.6]]) for (const p of cuts) { trace(k, p, false); k.lineWidth = lw; k.strokeStyle = `rgba(255,255,255,${a})`; k.stroke(); } press = k.getImageData(0, 0, w, h).data; }
  // thumb dents everywhere, and a fingerprint or two
  const dents = Array.from({ length: 4 }, () => [(Z() - 0.5) * 0.09, (Z() - 0.5) * 0.09, Z() * 6]), prints = Array.from({ length: w * h > 9000 ? 2 : 1 }, () => [w * (0.2 + Z() * 0.6), h * (0.2 + Z() * 0.6), 22 + Z() * 12, Z() * 3]);
  for (let y = 0, i = 0; y < h; y++) for (let q = 0; q < w; q++, i++) {
    if (!d[i * 4 + 3]) continue;
    let k = Math.sqrt(2.4 * Math.max(0, u[(y + 1) * W + q + 1])) * flat;
    if (print) {
      for (const [a, b, c] of dents) k += Math.sin(q * a + y * b + c) * 0.7 * print;
      for (const [a, b, r, turn] of prints) { const dx = q - a, dy = y - b, D = (dx * dx + dy * dy) / (r * r); if (D < 4) k += Math.sin(Math.hypot(dx * 1.3 + 14 + turn * 5, dy * 0.8 + turn * 6) * 0.95) * 0.13 * print * Math.exp(-D * 1.4); }
    }
    z[i] = k - (press ? press[i * 4 + 3] / 255 * 4.5 : 0);
  }
  const base = rgb(col), c = Math.cos(-rot), s = Math.sin(-rot), lx = 0.42 * c + 0.62 * s, ly = 0.42 * s - 0.62 * c, lz = 0.66, hx = lx / 1.82, hy = ly / 1.82, hz = (lz + 1) / 1.82;
  const at = (q, y, own) => (q < 0 || y < 0 || q >= w || y >= h || d[(y * w + q) * 4 + 3] < 60 ? own - 1.6 : z[y * w + q]);
  const out = new Uint8ClampedArray(d.length);
  for (let y = 0, i = 0; y < h; y++) for (let q = 0; q < w; q++, i++) {
    const a = d[i * 4 + 3]; if (!a) continue;
    const o = z[i], nx = (at(q - 1, y, o) - at(q + 1, y, o)) / 2, ny = (at(q, y - 1, o) - at(q, y + 1, o)) / 2, n = 1 / Math.sqrt(nx * nx + ny * ny + 1);
    const dif = clamp(((nx * lx + ny * ly + lz) * n + 0.35) / 1.35), sp = Math.max(0, (nx * hx + ny * hy + hz) * n), shine = (Math.pow(sp, 14) * 0.45 + Math.pow(sp, 60)) * gloss * 255, light = 0.42 + dif * 0.74;
    out[i * 4] = base[0] * (light + 0.035) + shine; out[i * 4 + 1] = base[1] * light + shine * 0.96; out[i * 4 + 2] = base[2] * (light + (1 - dif) * 0.1) + shine * 0.88; out[i * 4 + 3] = a;
  }
  g.putImageData(new ImageData(out, w, h), 0, 0);
  x.save(); x.setTransform(1, 0, 0, 1, 0, 0); if (solid < 1) { x.globalAlpha = solid; x.globalCompositeOperation = 'source-atop'; x.drawImage(g.canvas, x0, y0); return x.restore(); }
  x.globalCompositeOperation = 'source-atop'; x.shadowColor = 'rgba(48,20,34,.5)'; x.shadowBlur = 7; x.shadowOffsetX = -2; x.shadowOffsetY = 4; x.drawImage(g.canvas, x0, y0); // it presses a soft shadow onto the clay below
  x.globalCompositeOperation = 'source-over'; x.shadowColor = 'transparent'; x.drawImage(g.canvas, x0, y0); x.restore();
}
function model(w, h, ax, ay, lumps) {
  const c = document.createElement('canvas'); c.width = w * Q; c.height = h * Q; const x = c.getContext('2d'); x.setTransform(Q, 0, 0, Q, ax * Q, ay * Q);
  for (const [pts, col, o] of lumps) lump(x, pts, col, o);
  return { c: freeze(c), w, h, ax, ay };
}
const ball = (x, y, rx, ry = rx) => ell(x, y, rx, ry, 40), sausage = (len, a, b) => smooth([[-a * 0.9, 0], [-a * 0.5, -a * 0.85], [len * 0.3, -a], [len, -b], [len + b * 0.9, 0], [len, b], [len * 0.3, a], [-a * 0.5, a * 0.85]], 6);

/* ---------- everybody else: the painter's own strokes, pressed out of clay ---------- */
const hex = v => '#' + v.map(q => Math.round(clamp(q, 0, 255)).toString(16).padStart(2, '0')).join('');
const softer = (col, k) => { const c = rgb(col), p = [246, 239, 224]; return hex(c.map((v, i) => v + (p[i] - v) * k)); }; // clay keeps a little of the paper's colour, so it belongs to the village
function round(p, n = 2) { for (; n--;) p = p.flatMap((a, i) => { const b = p[(i + 1) % p.length]; return [[a[0] * 0.82 + b[0] * 0.18, a[1] * 0.82 + b[1] * 0.18], [a[0] * 0.18 + b[0] * 0.82, a[1] * 0.18 + b[1] * 0.82]]; }); return p; }
const full = c => (c.length === 4 ? '#' + [...c.slice(1)].map(q => q + q).join('') : c);
kiln.lump = (c, pts, color, { a, under }) => lump(c, pts.length < 30 ? round(pts) : pts, softer(full(color), under ? (1 - a) * 0.5 : 0), { solid: under ? 1 : Math.min(1, a * 1.15), flat: 0.72, gloss: 0.09, print: 0.8 });
kiln.press = (c, pts, w, a, color) => { // a thin roll of clay, or a line pressed in with a tool
  c.save(); c.lineCap = c.lineJoin = 'round'; trace(c, pts.map(([x, y]) => [x + 0.35, y + 0.5]), false); c.lineWidth = w; c.strokeStyle = w > 2 ? 'rgba(48,20,34,.35)' : 'rgba(255,246,228,.35)'; c.stroke(); trace(c, pts, false); c.globalAlpha = Math.min(1, a * 1.25); c.strokeStyle = color; c.lineWidth = w; c.stroke(); if (w > 2) { trace(c, pts.map(([x, y]) => [x + 0.2, y - w * 0.2]), false); c.globalAlpha = 0.3; c.strokeStyle = '#fff3dc'; c.lineWidth = w * 0.35; c.stroke(); } c.restore();
};
// Bead eyes and a pressed smile for everybody. Eyes sit where the painter puts them, so spectacles still fit.
kiln.face = (c, { blink, mouth, brow, lash }) => {
  if (!P) return; for (const [i, q, w] of [[0, 4, 1], [1, 13.5, 0.88]]) {
    if (blink) { line(c, curve([q - 3 * w, -14.4], [q, -11.6], [q + 3 * w, -14.4], 7), 1.5, '#2a1a18'); }
    else { put(c, P.eyes[i], q, -14); c.fillStyle = '#fff'; c.beginPath(); c.arc(q + 1.1 * w, -15.7, 1.2, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(q - 1.1 * w, -12.3, 0.6, 0, 7); c.fill(); }
    if (lash) { const d = i ? 1 : -1; line(c, [[q + d * 2.7 * w, -16.2], [q + d * 4.6 * w, -17.8]], 1.1, '#2a1a18'); }
    line(c, curve([q - 2.7 * w, -19.6], [q, -21.6], [q + 2.7 * w, -19.8], 6), 2, 'rgba(48,20,34,.25)'); line(c, curve([q - 2.7 * w, -19.9], [q, -21.9], [q + 2.7 * w, -20.1], 6), 1.7, brow);
  }
  line(c, curve([8.2, -10], [9.8, -8.6], [11.2, -10.2], 6), 1.3, 'rgba(92,40,24,.6)');
  if (mouth > 0.15) put(c, P.mouths[Math.min(2, Math.floor(mouth * 3))], 9.4, -4.4, 0, 0.9, 0.9); else line(c, curve([6, -5.8], [9.4, -2.3], [12.8, -5.8], 8), 1.5, '#6b2a20');
};
export const fire = build => { Z = rng(11); kiln.on = kiln.live = true; try { build(); } finally { kiln.on = false; } };

export function buildClay() {
  Z = rng(5);
  const lid = q => model(14, 14, 7, 7, [[ball(0, 0, 3.9 * q, 4.3), SKIN, { flat: 0.6, print: 0, cuts: [curve([-3.2 * q, 0.8], [0, 3.2], [3.2 * q, 0.8], 8)], cut: 0.8 }]]);
  const bead = q => model(14, 14, 7, 7, [[ball(0, 0, 3.3 * q, 4.1), '#2a1a18', { gloss: 0.5, print: 0 }]]);
  P = {
    head: model(80, 84, 40, 60, [
      [smooth([[-6, 9], [-6, -3], [5, -3], [5, 9]], 6), SKIN],
      [smooth([[-9, -1], [-17, -9], [-18, -20], [-12, -31], [1, -35], [13, -31], [19, -21], [19.5, -10], [14, -1.5], [3, 1.5]], 8), SKIN, { flat: 0.8 }],
      [ball(-2, -7, 3.6, 2.7), '#e58269', { flat: 0.3, print: 0, gloss: 0.05 }], [ball(16, -7, 2.7, 2.5), '#e58269', { flat: 0.3, print: 0, gloss: 0.05 }],
      [ball(9.8, -10.3, 2.3, 2), '#d59468', { print: 0 }],
      [smooth([[19, -20], [15, -24], [10, -21.5], [4, -24], [-1, -20], [-7, -17], [-9, -8], [-14, -4], [-19, -9], [-21, -22], [-13, -35], [1, -39.5], [14, -35.5], [20, -27]], 8), HAIR, { flat: 0.6, gloss: 0.26, cuts: [curve([5, -38], [-4, -32], [-7, -20], 9), curve([6, -38], [6, -32], [4, -26], 8), curve([7, -38], [15, -33], [17, -25], 8), curve([1, -38.5], [-13, -31], [-15, -10], 10)] }],
      [ball(-11.5, -11, 3.3, 4.2), SKIN, { cuts: [curve([-12.8, -13], [-9.6, -11.5], [-11.8, -9], 6)], cut: 0.7, print: 0 }], [ball(-11.5, -5.6, 1.7), '#f0c048', { gloss: 0.5, print: 0 }],
      [ball(-9.5, -27.5, 4, 2.6), MUSTARD, { print: 0 }],
    ]),
    eyes: [bead(1), bead(0.88)], lids: [lid(1), lid(0.88)], brow: model(12, 8, 6, 4, [[smooth([[-2.7, 0.3], [-1.2, -0.8], [1.2, -0.9], [2.7, 0], [2.6, 1], [1, 0.4], [-1, 0.5], [-2.6, 1.3]], 5), HAIR, { print: 0 }]]),
    plait: model(20, 40, 10, 6, [[ball(0, 27, 3.6, 5), HAIR, { cuts: [[[-1, 24], [-1.6, 31]], [[1.2, 24], [1.4, 31]]], cut: 0.6 }], ...[18, 11.5, 5, -0.5].map((y, i) => [ball(i % 2 ? 0.9 : -0.9, y, 5.2 + i * 0.35, 4.7), HAIR, { gloss: 0.26, cuts: [curve([-4, y - 1.5], [0, y + 1], [4, y - 1.5], 6)], cut: 0.7 }]), [ball(0, 22.6, 4.3, 2.6), RED]]),
    body: model(56, 68, 27, 56, [
      [smooth([[-13, 8], [-16, -8], [-12, -30], [-6, -43], [7, -44], [13, -31], [16, -8], [15, 8]], 8), TEAL, { cuts: [curve([-11, -2], [-3, 1], [1, 5], 7), curve([12, -4], [6, 0], [4, 4], 7)] }],
      [smooth([[-10, -35], [-4, -45], [8, -45], [13, -35], [10, -29], [1, -31], [-6, -27], [-9, -8], [-17, -7], [-16, -24]], 8), MUSTARD, { flat: 0.7, cuts: [curve([-7, -39], [2, -34], [11, -38], 8), curve([-9, -33], [-13, -22], [-12.5, -9], 8)] }],
    ]),
    up: model(42, 24, 10, 12, [[sausage(20, 6.6, 5.6), TEAL, { rot: 0.9 }], [smooth([[17, -5.8], [21, -5.6], [21, 5.6], [17, 5.8]], 6), TEAL, { rot: 0.9, flat: 0.6, print: 0 }]]),
    fo: model(40, 20, 9, 10, [[sausage(20, 4.7, 4), SKIN, { rot: -0.3 }]]),
    hand: model(20, 20, 9, 10, [[smooth([[-4.5, -3.5], [2, -5.2], [7, -2.5], [7, 3], [2, 5], [-4.5, 3.5]], 7), SKIN, { cuts: [[[3.5, -1.6], [7, -1.6]], [[3.5, 1.4], [7, 1.4]]], cut: 0.6, print: 0.5 }], [ball(1.2, -4.4, 2.2, 3), SKIN, { print: 0 }]]),
    th: model(50, 28, 11, 14, [[sausage(28, 8.4, 6.8), CREAM]]), sh: model(52, 24, 10, 12, [[sausage(28, 6.6, 5.4), CREAM, { rot: 1.4, cuts: [[[24, -5], [24, 5]]], cut: 0.7 }]]),
    shoe: model(34, 22, 12, 12, [[smooth([[-8, 4], [-8, -4], [-1, -6.5], [8, -4], [15, 0], [15, 4]], 7), '#80503a', { cuts: [curve([0, -6], [3, -2], [1, 3], 6)], cut: 0.7 }]]),
    cup: model(20, 22, 10, 11, [[smooth([[-6.4, -6], [6.4, -6], [4.6, 7], [-4.6, 7]], 5), '#c4714a', { cuts: [curve([-5.5, -1], [0, 1], [5.5, -1], 6)], cut: 0.6 }], [ball(0, -6, 5.6, 1.9), '#7a4526', { flat: 0.3, print: 0, gloss: 0.4 }]]),
    book: model(40, 38, 22, 18, [[[[-15, -14], [-9, -12], [-9, 11], [-15, 8]], '#fbf3e0', { flat: 0.25 }], [[[-10, -13.5], [10, -13.5], [10, 12], [-10, 12]], '#b8452f', { flat: 0.3 }], [[[-4, -8], [6, -8], [6, -2], [-4, -2]], '#f3d27a', { flat: 0.3, print: 0 }]]),
    notes: model(42, 18, 20, 9, [[[[-16, -1], [14, -3.5], [17, 4], [-14, 6.5]], '#b8452f', { flat: 0.3 }], [[[-15, -3], [13, -5], [16, 1.5], [-13, 4]], '#fbf3e0', { flat: 0.25 }]]),
    mouths: [ // swapped one for another while she talks, as clay animators do
      [1.7, 2], [2.7, 1.5], [3.4, 2.9],
    ].map(([rx, ry]) => model(12, 12, 6, 6, [[ball(0, 0, rx + 0.8, ry + 0.8), '#b9674e', { print: 0, flat: 0.5 }], [ball(0, 0, rx, ry), '#5c1c1c', { print: 0, flat: 0.1, gloss: 0 }], ...(ry > 2.5 ? [[ball(0, 1.4, 2, 1.2), '#e2705f', { print: 0 }]] : []), ...(rx > 2.5 ? [[smooth([[-1.9, -ry + 0.2], [1.9, -ry + 0.2], [1.6, -ry + 1.4], [-1.6, -ry + 1.4]], 4), '#fff6e6', { print: 0, flat: 0.4 }]] : [])])),
  };
}

/* ---------- posing, twelve times a second ---------- */
const ease = k => k * k * (3 - 2 * k), mix2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const chance = (n, k) => { const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
const held = { n: -1, s: null };
export function clayRini(c, x, y, now, live) {
  if (!P) return;
  const n = Math.floor(now * FPS); if (!now || n !== held.n) { held.n = n; held.s = { ...live }; }
  const s = held.s, t = n / FPS, off = (k, a) => (chance(n, k) - 0.5) * a; // off: nobody puts a puppet back in exactly the same place
  const br = Math.sin(t * 1.7 + 4) * 0.7, hip = [0, -37], busy = s.act === 'read' || s.act === 'write', k = (t * 0.13 + 0.82) % 1;
  const sip = busy ? 0 : ease(clamp(Math.min((k - 0.55) / 0.25 * 6, (1 - (k - 0.55) / 0.25) * 6))), g = s.greet > 0 ? ease(Math.min(1, s.greet * 4, (1 - s.greet) * 4)) : 0;
  const neck = [1 + off(1, 0.35), -78 - br + off(2, 0.35)], nod = (s.talk ? Math.sin(t * 9) * 0.05 : 0) + Math.sin(t * 0.8 + 6) * 0.05 - sip * 0.16 + (busy ? 0.1 * (1 - g) : 0) - g * 0.1 + off(3, 0.016);
  c.save(); c.translate(x, y);
  for (const [q, w, a] of [[-21, 30, 0.12], [-21, 21, 0.16]]) { c.fillStyle = `rgba(52,30,54,${a})`; c.beginPath(); c.ellipse(q, 1, w, w * 0.17, 0, 0, 7); c.fill(); }
  c.scale(BENCH[2].face * 1.06, 1.06); c.lineCap = c.lineJoin = 'round';
  c.fillStyle = 'rgba(52,30,54,.28)'; c.beginPath(); c.ellipse(0, -28, 19, 3.2, 0, 0, 7); c.fill();
  for (const [q, o] of [[25, 1], [17, 0]]) { const tap = o ? Math.max(0, Math.sin(t * 3)) * 2 : 0, l = bend([hip[0] + o * 2, hip[1]], [q, -7 - tap], 28, 31, -1); put(c, P.sh, ...l.m, l.a2); put(c, P.th, hip[0] + o * 2, hip[1], l.a1); put(c, P.shoe, q, -4 - tap, off(4 + o, 0.03), 0.95, 0.95); }
  const r = (p, a) => [neck[0] + (p[0] * Math.cos(a) - p[1] * Math.sin(a)) * HEAD, neck[1] + (p[0] * Math.sin(a) + p[1] * Math.cos(a)) * HEAD];
  put(c, P.plait, ...r([-16, -7], nod), 0.12 + Math.sin(t * 1.3) * 0.05 - nod * 0.6 + off(6, 0.03), 1.12, 1.12);
  put(c, P.body, ...hip, -0.02 + off(7, 0.006), 1, 1 + br * 0.008);
  put(c, P.head, ...neck, nod, HEAD, HEAD);
  c.save(); c.translate(...neck); c.rotate(nod); c.scale(HEAD, HEAD);
  for (const [i, q, w] of [[0, 3.8, 1], [1, 14.2, 0.88]]) {
    if (s.blink || sip > 0.9) put(c, P.lids[i], q, -14.2);
    else { const look = busy && !g ? 0.6 : 0; put(c, P.eyes[i], q, -14.2 + look * 0.5); c.fillStyle = '#fff'; c.beginPath(); c.arc(q + 1.1 * w, -15.9 + look, 1.25, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.arc(q - 1.1 * w, -12.5 + look, 0.6, 0, 7); c.fill(); }
    const d = i ? 1 : -1; line(c, [[q + d * 2.7 * w, -16.4], [q + d * 4.7 * w, -18]], 1.1, '#2a1a18');
    put(c, P.brow, q, -20.7 - g * 1.2, 0, w, 1);
  }
  if (s.talk) { const m = Math.floor(chance(n >> 1, 9) * 4); if (m < 3) put(c, P.mouths[m], 9.4, -4.6); else line(c, curve([6.8, -5], [9.4, -3.6], [12, -5], 6), 1.4, '#7c2f24'); }
  else line(c, curve([5.9, -5.7], [9.4, -1.9], [12.9, -5.7], 8), 1.5, '#7c2f24');
  c.restore();
  const sh = [0, -69 - br]; let h = busy ? (s.act === 'write' ? [22 + Math.sin(t * 5) * 2.5, -47 + Math.sin(t * 9)] : [24, -54]) : mix2([23, -50], [18, -80], sip); h = mix2(h, [39 + (g > 0.6 ? Math.sin(t * 12) * 2 : 0), -84], g);
  if (busy) put(c, s.act === 'write' ? P.notes : P.book, s.act === 'write' ? 24 : 30, s.act === 'write' ? -40 : -58, (s.act === 'write' ? 0.05 : 0.2) + off(8, 0.015));
  const b = bend(sh, h, 21, 22, 1), [ex, ey] = b.end; put(c, P.up, ...sh, b.a1);
  if (s.act === 'write') { line(c, [[ex + 2, ey + 5], [ex - 3, ey - 11]], 3.4, '#a8621c'); line(c, [[ex + 2.4, ey + 4], [ex - 2.4, ey - 11]], 1.7, '#f0ac48'); }
  put(c, P.fo, ...b.m, b.a2);
  if (!busy) { for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; c.fillStyle = `rgba(250,246,238,${0.6 * (1 - q)})`; c.beginPath(); c.arc(ex + 4 + Math.sin(q * 6 + i) * 2.5, ey - 10 - q * 17, 1.8 + q * 3.4, 0, 7); c.fill(); } put(c, P.cup, ex + 4, ey - 3, off(9, 0.03)); }
  put(c, P.hand, ex, ey, b.a2 * 0.5); c.restore();
}
