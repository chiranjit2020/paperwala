// Watercolor toolkit. Everything in the game is painted by code, so there are no image files to download.
export const PAPER = '#f6efe0', INK = '#4a3b32';
export const H = 800, G = 600; // world height, ground line
// Where each house stands. The gaps are about 800 wide on purpose: a new house fits in the middle of any of them.
export const AT = { master: 460, doctor: 1260, tea: 2060, mashi: 2880, lock: 3700 };
export const W = AT.lock + 440, POND = 2475, PUMP = 1530, LAMP = AT.tea + 262, GOAT = AT.mashi - 176;

const M = new Date().getMonth();
export const SEASON = M > 9 || M < 2 ? 'winter' : M < 5 ? 'summer' : M < 8 ? 'monsoon' : 'autumn';

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
let R = rng(7);
export const reseed = s => { R = rng(s); };
const jit = n => (R() - 0.5) * 2 * n;

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const rgba = (h, a) => `rgba(${rgb(h).join(',')},${a})`;
export const shade = (h, f) => '#' + rgb(h).map(v =>
  Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))).toString(16).padStart(2, '0')).join('');

export function trace(c, p, close = true) {
  c.beginPath();
  p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
}
function rough(pts, amt, depth) {
  let p = pts;
  for (let d = 0; d < depth; d++) {
    const out = [];
    p.forEach((a, i) => {
      const b = p[(i + 1) % p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.min(len * amt, 5);
      out.push(a, [(a[0] + b[0]) / 2 + jit(k), (a[1] + b[1]) / 2 + jit(k)]);
    });
    p = out;
  }
  return p;
}
export const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export function ell(cx, cy, rx, ry, n = 14) {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });
}
export function curve(a, q, b, n = 10) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, u = 1 - t;
    return [u * u * a[0] + 2 * u * t * q[0] + t * t * b[0], u * u * a[1] + 2 * u * t * q[1] + t * t * b[1]];
  });
}

// One wash of paint: base coat, uneven layers, blooms, and the dark rim where pigment dries.
export function wash(c, pts, color, { a = 0.72, amt = 0.045, depth = 3, under = true, blooms = 4, rim = 0.4 } = {}) {
  const base = rough(pts, amt, depth);
  c.save();
  if (under) { trace(c, base); c.fillStyle = PAPER; c.fill(); }
  trace(c, base); c.fillStyle = rgba(color, a); c.fill();
  for (let i = 0; i < 2; i++) { trace(c, rough(pts, amt * 2, depth)); c.fillStyle = rgba(color, 0.12); c.fill(); }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, h = Math.max(...ys) - y0;
  c.save(); trace(c, base); c.clip();
  for (let i = 0; i < blooms; i++) {
    const x = x0 + R() * w, y = y0 + R() * h, r = Math.min(Math.max(w, h), 300) * (0.2 + R() * 0.35), g = c.createRadialGradient(x, y, 0, x, y, r);
    const tone = i % 2 ? '#fffaf0' : shade(color, -0.35), k = i % 2 ? (w > 900 ? 0.16 : 0.27) : 0.2;
    g.addColorStop(0, rgba(tone, k)); g.addColorStop(0.8, rgba(tone, k * 0.6)); g.addColorStop(1, rgba(tone, 0));
    c.fillStyle = g; c.fillRect(x0 - 5, y0 - 5, w + 10, h + 10);
  }
  if (w > 26 && h > 14 && w < 900) { // one sun, low and to the right; cool violet shade on the left and below
    const l = c.createLinearGradient(x0, y0 + h, x0 + w, y0);
    l.addColorStop(0, 'rgba(84,62,112,.26)'); l.addColorStop(0.5, 'rgba(84,62,112,.04)'); l.addColorStop(1, 'rgba(255,214,140,.3)');
    c.fillStyle = l; c.fillRect(x0 - 5, y0 - 5, w + 10, h + 10);
    if (rim) for (const [q, k] of [[9, 0.07], [4, 0.12]]) { trace(c, base); c.strokeStyle = rgba(shade(color, -0.45), k); c.lineWidth = q; c.stroke(); }
  }
  c.restore();
  if (rim) { trace(c, base); c.strokeStyle = rgba(shade(color, -0.4), rim); c.lineWidth = 1.5; c.lineJoin = 'round'; c.stroke(); }
  c.restore();
}
export function ink(c, pts, w = 1.4, a = 0.55, color = INK) {
  trace(c, pts.map(([x, y]) => [x + jit(0.8), y + jit(0.8)]), false);
  c.strokeStyle = rgba(color, a); c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.stroke();
}
// Pigment settling into paper: soft and low-contrast, never speckled.
let tile;
export function grain(c, w, h) {
  if (!tile) {
    const N = 256, Z = rng(8); tile = document.createElement('canvas'); tile.width = tile.height = N; const x = tile.getContext('2d');
    for (let i = 0; i < 260; i++) { const r = 5 + Z() * 16; x.fillStyle = Z() > 0.5 ? 'rgba(255,248,230,.035)' : 'rgba(70,46,80,.022)'; x.beginPath(); x.ellipse(Z() * N, Z() * N, r, r * 0.6, Z() * 3, 0, 7); x.fill(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = Z() > 0.5 ? 'rgba(255,250,236,.085)' : 'rgba(70,46,60,.055)'; x.fillRect(Z() * N, Z() * N, 1 + Z() * 2, 1 + Z()); }
  }
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalCompositeOperation = 'source-atop'; c.fillStyle = c.createPattern(tile, 'repeat'); c.fillRect(0, 0, w, h); c.restore();
}
export function paintSky(c, w, h, stops, clouds) {
  const g = c.createLinearGradient(0, 0, 0, h); stops.forEach((k, i) => g.addColorStop(i / (stops.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { // wet-in-wet blooms
    const x = R() * w, y = Math.pow(R(), 0.8) * h, r = 30 + R() * 90, k = clouds[i % clouds.length], q = c.createRadialGradient(0, 0, 0, 0, 0, r);
    q.addColorStop(0, rgba(k, 0.2)); q.addColorStop(0.7, rgba(k, 0.13)); q.addColorStop(0.86, rgba(k, 0.17)); q.addColorStop(1, rgba(k, 0));
    c.save(); c.translate(x, y); c.scale(1.9, 0.42 + R() * 0.3); c.fillStyle = q; c.fillRect(-r, -r, r * 2, r * 2); c.restore();
  }
  grain(c, w, h);
}

/* ---------- plants and props ---------- */
export function palm(c, x, g, h, lean = 20, s = 1) {
  const top = [x + lean, g - h];
  const l = curve([x - 7 * s, g], [x - 4, g - h * 0.5], [top[0] - 4 * s, top[1]]), r = curve([top[0] + 4 * s, top[1]], [x + 6, g - h * 0.5], [x + 9 * s, g]);
  wash(c, [...l, ...r], '#a08a6c', { amt: 0.02, depth: 1 });
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI * (0.02 + i * 0.12), L = (78 + R() * 22) * s;
    const end = [top[0] + Math.cos(a) * L, top[1] + Math.sin(a) * L * 0.55 + 34 * s], mid = [top[0] + Math.cos(a) * L * 0.55, top[1] + Math.sin(a) * L * 0.9 - 14 * s];
    wash(c, [...curve(top, mid, end), ...curve(end, [mid[0], mid[1] + 24 * s], top)], i % 2 ? '#6f8f5a' : '#5a7d57', { depth: 2, blooms: 2, amt: 0.09, under: false });
  }
  for (let i = 0; i < 3; i++) wash(c, ell(top[0] - 8 + i * 8, top[1] + 9, 6 * s, 7 * s, 8), '#a9793f', { depth: 1, blooms: 1 });
}
export function banana(c, x, g, s = 1) {
  wash(c, [[x - 8 * s, g], [x - 5 * s, g - 70 * s], [x + 5 * s, g - 70 * s], [x + 9 * s, g]], '#a9b574', { depth: 2 });
  for (const [dx, dy, qx, qy] of [[-72, -80, -40, -150], [70, -86, 40, -155], [-40, -140, -24, -165], [44, -142, 20, -170], [4, -168, -8, -120]]) {
    const a = [x, g - 66 * s], b = [x + dx * s, g + dy * s], q = [x + qx * s, g + qy * s];
    wash(c, [...curve(a, q, b), ...curve(b, [q[0] + 20 * s, q[1] + 38 * s], a)], R() > 0.5 ? '#86a95c' : '#729a58', { depth: 2, under: false, amt: 0.05 });
    ink(c, curve(a, [q[0] + 7, q[1] + 16], b), 1, 0.3);
  }
}
export function tree(c, x, g, s = 1, col = '#6d8c58') {
  wash(c, [[x - 11 * s, g], [x - 7 * s, g - 90 * s], [x + 7 * s, g - 90 * s], [x + 13 * s, g]], '#8d7458', { depth: 2 });
  for (const [dx, dy, r] of [[-44, -118, 46], [42, -122, 48], [0, -168, 56], [-6, -112, 48]])
    wash(c, ell(x + dx * s, g + dy * s, r * s * 1.1, r * s * 0.9), shade(col, R() * 0.2 - 0.05), { a: 0.6, amt: 0.2, depth: 3, rim: 0.22 });
}
function tuft(c, x, y, s, col = '#6f8f55') {
  for (let i = -2; i <= 2; i++) ink(c, curve([x + i * 2, y], [x + i * 3 * s, y - 9 * s], [x + i * 6 * s, y - 15 * s], 4), 1.7, 0.7, col);
}
function haystack(c, x, g, s = 1) {
  wash(c, [[x - 46 * s, g], ...curve([x - 50 * s, g - 34 * s], [x - 30 * s, g - 92 * s], [x, g - 112 * s]), ...curve([x, g - 112 * s], [x + 30 * s, g - 92 * s], [x + 50 * s, g - 34 * s]), [x + 46 * s, g]], '#d9b566');
  for (let i = 0; i < 22; i++) { const a = x + jit(40 * s), y = g - R() * 62 * s; ink(c, [[a, y], [a + jit(5), y + 14]], 1, 0.3, '#8a6426'); }
}

// Small things that keep the open stretches alive.
function fence(c, a, b, g) {
  for (let x = a; x <= b; x += 25) wash(c, rect(x - 2.5, g - 36 + jit(4), 5, 37), '#b08a52', { depth: 1, blooms: 1 });
  for (const y of [28, 13]) ink(c, [[a - 8, g - y], [(a + b) / 2, g - y + 2], [b + 8, g - y - 1]], 3.4, 0.75, '#9a7440');
}
function milestone(c, x, g) {
  wash(c, [[x - 19, g], [x - 19, g - 32], ...curve([x - 19, g - 32], [x, g - 60], [x + 19, g - 32]), [x + 19, g]], '#f2ead8', { depth: 2 });
  wash(c, [[x - 19, g - 31], ...curve([x - 19, g - 32], [x, g - 60], [x + 19, g - 32]), [x + 19, g - 31]], '#e6b437', { depth: 1, blooms: 2, under: false });
  c.fillStyle = '#4a3b32'; c.font = 'bold 7px Georgia,serif'; c.textAlign = 'center'; c.fillText('Shiulipur', x, g - 18); c.fillText('1 km', x, g - 7);
}
function pump(c, x, g) { // the tubewell
  wash(c, [[x - 52, g], [x - 46, g - 9], [x + 44, g - 9], [x + 52, g]], '#b7afa2'); wash(c, rect(x - 6, g - 62, 12, 54), '#3f7a68', { depth: 1, blooms: 2 }); wash(c, rect(x - 9, g - 70, 18, 10), '#3f7a68', { depth: 1, blooms: 1 });
  ink(c, curve([x - 4, g - 44], [x - 22, g - 46], [x - 24, g - 32], 6), 6, 0.9, '#35695a'); ink(c, curve([x + 3, g - 70], [x + 26, g - 82], [x + 46, g - 50], 7), 4, 0.9, '#35695a');
  wash(c, [[x - 35, g - 9], [x - 37, g - 27], [x - 15, g - 27], [x - 18, g - 9]], '#c9803f', { depth: 1, blooms: 2 });
}
function scarecrow(c, x, g) { // kaktarua: old shirt, clay-pot head
  wash(c, rect(x - 3, g - 112, 6, 112), '#8b6a48', { depth: 1, blooms: 1 }); ink(c, [[x - 48, g - 82], [x + 48, g - 86]], 5, 0.9, '#8b6a48');
  wash(c, [[x - 42, g - 92], [x + 42, g - 95], [x + 44, g - 74], [x + 20, g - 72], [x + 24, g - 30], [x + 10, g - 36], [x, g - 28], [x - 12, g - 36], [x - 22, g - 30], [x - 18, g - 71], [x - 42, g - 70]], '#c86a48', { blooms: 5 });
  wash(c, ell(x, g - 114, 16, 15, 12), '#4d4442', { blooms: 3 }); c.fillStyle = c.strokeStyle = '#f7efe0'; c.lineWidth = 1.8; c.beginPath(); c.arc(x - 6, g - 117, 2.6, 0, 7); c.arc(x + 6, g - 117, 2.6, 0, 7); c.fill(); c.beginPath(); c.arc(x, g - 111, 6, 0.3, 2.8); c.stroke();
}
function egret(c, x, g) {
  ink(c, [[x - 2, g], [x - 2, g - 20]], 1.6, 0.9); ink(c, [[x + 4, g], [x + 3, g - 20]], 1.6, 0.9);
  wash(c, [[x - 20, g - 19], [x - 6, g - 33], [x + 9, g - 29], [x + 8, g - 20], [x - 4, g - 16]], '#fbf7ec', { depth: 2, blooms: 2 }); ink(c, curve([x + 6, g - 28], [x + 20, g - 42], [x + 8, g - 54], 7), 4.4, 1, '#f4eee0'); wash(c, ell(x + 9, g - 56, 5, 4, 8), '#fbf7ec', { depth: 1, blooms: 0 }); ink(c, [[x + 13, g - 56], [x + 25, g - 53]], 2.2, 0.9, '#d99a2e');
}

/* ---------- the five houses ---------- */
function window_(c, x, y, w, h, frame) {
  wash(c, rect(x, y, w, h), '#5b5148', { depth: 1, blooms: 1 });
  wash(c, rect(x - w * 0.42, y - 1, w * 0.4, h + 2), frame, { depth: 1, blooms: 2 });
  wash(c, rect(x + w * 1.02, y - 1, w * 0.4, h + 2), frame, { depth: 1, blooms: 2 });
  for (let i = 1; i < 6; i++) for (const q of [x - w * 0.42, x + w * 1.02]) ink(c, [[q + 2, y + (h * i) / 6], [q + w * 0.36, y + (h * i) / 6]], 0.8, 0.4);
  for (let i = 1; i < 3; i++) ink(c, [[x + (w * i) / 3, y], [x + (w * i) / 3, y + h]], 1.2, 0.6, '#d9cdb5');
}
function hut(c, x, g) {
  wash(c, rect(x - 128, g - 14, 256, 20), '#b98a62');
  wash(c, rect(x - 112, g - 118, 224, 106), '#dcb482');
  wash(c, rect(x - 112, g - 42, 224, 30), '#b5684a', { a: 0.6 });
  wash(c, rect(x - 24, g - 96, 48, 84), '#6e4c38'); ink(c, [[x, g - 95], [x, g - 13]], 1.4, 0.6);
  window_(c, x - 82, g - 92, 24, 32, '#7d6a4b');
  // alpona
  for (let i = -5; i <= 5; i++) { c.fillStyle = 'rgba(255,252,244,.85)'; c.beginPath(); c.arc(x + 70 + i * 5.5, g - 27 - Math.abs(i % 2) * 5, 1.9, 0, 7); c.fill(); }
  // curved do-chala thatch
  wash(c, [...curve([x - 154, g - 88], [x - 120, g - 176], [x - 66, g - 214]), ...curve([x - 66, g - 214], [x, g - 246], [x + 66, g - 214]),
    ...curve([x + 66, g - 214], [x + 120, g - 176], [x + 154, g - 88]), ...curve([x + 154, g - 88], [x, g - 146], [x - 154, g - 88])], '#c69c58', { blooms: 7 });
  for (let i = 0; i < 46; i++) { const t = i / 45 * 2 - 1, y0 = g - 218 + t * t * 34 + R() * 34; ink(c, [[x + t * 78, y0], [x + t * 104, y0 + 36 + R() * 22]], 1, 0.28, '#76511f'); }
  for (const px of [-104, 104]) wash(c, rect(x + px - 4, g - 106, 8, 94), '#8b6a48', { depth: 1, blooms: 1 });
}
function doctor(c, x, g) {
  wash(c, rect(x - 118, g - 12, 236, 18), '#a8655a');
  wash(c, rect(x - 106, g - 252, 212, 242), '#ecc873', { blooms: 8 });
  wash(c, rect(x - 116, g - 268, 232, 20), '#e6d6b4'); wash(c, rect(x - 112, g - 138, 224, 12), '#b5574a');
  for (let i = 0; i < 9; i++) wash(c, rect(x - 106 + i * 25, g - 288, 9, 20), '#e6d6b4', { depth: 1, blooms: 1 });
  window_(c, x - 74, g - 228, 30, 52, '#4f8468'); window_(c, x + 44, g - 228, 30, 52, '#4f8468'); window_(c, x - 74, g - 106, 30, 48, '#4f8468');
  wash(c, rect(x + 16, g - 104, 54, 94), '#4f7f66'); ink(c, [[x + 43, g - 103], [x + 43, g - 11]], 1.4);
  wash(c, rect(x - 21, g - 234, 40, 96), '#5d4a3e', { depth: 1, blooms: 2 }); // balcony door
  for (let i = 0; i < 8; i++) ink(c, [[x - 30 + i * 8, g - 138], [x - 30 + i * 8, g - 172]], 1.6, 0.6); ink(c, [[x - 32, g - 172], [x + 28, g - 172]], 2.4, 0.7);
  wash(c, rect(x - 28, g - 122, 70, 17), '#fbf5e6', { depth: 1, blooms: 1 });
  c.fillStyle = '#8c3a30'; c.font = 'bold 12px Georgia,serif'; c.textAlign = 'center'; c.fillText('Dr. SEN', x + 7, g - 109);
}
function tea(c, x, g) {
  wash(c, rect(x - 96, g - 128, 192, 124), '#8f7a62', { a: 0.55 });
  for (const s of [-1, 1]) wash(c, rect(x + s * 102 - 4, g - 150, 8, 150), '#a98a56', { depth: 1, blooms: 2 });
  wash(c, [[x - 134, g - 134], [x - 108, g - 188], [x + 112, g - 188], [x + 138, g - 134]], '#8fa3a3', { blooms: 6 });
  for (let i = 0; i < 17; i++) ink(c, [[x - 104 + i * 13, g - 186], [x - 126 + i * 16, g - 136]], 1, 0.35);
  wash(c, [[x + 30, g - 162], [x + 84, g - 172], [x + 88, g - 150], [x + 34, g - 146]], '#b5654a', { a: 0.4, under: false });
  ink(c, [[x - 88, g - 98], [x + 88, g - 98]], 3, 0.6);
  ['#c98b4a', '#e2c26a', '#b9604a', '#d9b98a', '#8aa07a'].forEach((k, i) => { wash(c, rect(x - 80 + i * 23, g - 121, 15, 22), k, { depth: 1, blooms: 1 }); wash(c, rect(x - 81 + i * 23, g - 126, 17, 6), '#a8433a', { depth: 1, blooms: 0 }); });
  wash(c, rect(x - 98, g - 62, 150, 62), '#b9764e'); wash(c, rect(x - 104, g - 70, 162, 11), '#d8b47e');
  wash(c, [[x + 62, g], [x + 60, g - 48], [x + 96, g - 48], [x + 98, g]], '#a9674a');
  wash(c, ell(x + 78, g - 60, 20, 14), '#6f7478'); ink(c, curve([x + 60, g - 64], [x + 78, g - 92], [x + 96, g - 64]), 2.4, 0.7); ink(c, [[x + 96, g - 60], [x + 110, g - 70]], 4, 0.7, '#6f7478');
  for (let i = 0; i < 4; i++) wash(c, [[x - 66 + i * 16, g - 82], [x - 56 + i * 16, g - 82], [x - 58 + i * 16, g - 70], [x - 64 + i * 16, g - 70]], '#c0714c', { depth: 1, blooms: 1 });
  // tarpaulin awning and the long bench where the regulars sit
  for (const q of [-330, -226]) wash(c, rect(x + q, g - 136, 7, 146), '#a98a56', { depth: 1, blooms: 2 });
  wash(c, [[x - 344, g - 118], [x - 336, g - 136], [x - 124, g - 158], [x - 126, g - 132], ...[-162, -198, -234, -270, -306].flatMap((q, i) => [[x + q + 18, g - 129 + i * 2.4], [x + q, g - 124 + i * 2.4]])], '#4f8a94', { blooms: 5 });
  for (let i = 0; i < 6; i++) ink(c, [[x - 318 + i * 36, g - 137 + -i * 3.6], [x - 324 + i * 36, g - 121 - i * 2]], 5, 0.28, '#f3ead6');
  c.save(); c.globalAlpha = 0.2; c.fillStyle = '#4a4a58'; trace(c, ell(x - 226, g + 12, 108, 6)); c.fill(); c.restore();
  wash(c, rect(x - 326, g - 26, 200, 9), '#a98359', { depth: 2 }); for (const q of [-316, -228, -142]) wash(c, rect(x + q, g - 18, 7, 29), '#8d6b48', { depth: 1, blooms: 1 });
  wash(c, rect(x - 62, g - 156, 86, 20), '#f3e6c4', { depth: 1, blooms: 1 });
  c.fillStyle = '#8c3a30'; c.font = 'bold 13px Georgia,serif'; c.textAlign = 'center'; c.fillText("HARU'S TEA", x - 19, g - 141);
}
function mashima(c, x, g) {
  wash(c, rect(x - 132, g - 12, 264, 18), '#9c5b4c');
  wash(c, rect(x - 118, g - 158, 236, 148), '#e0a294', { blooms: 7 });
  wash(c, rect(x - 128, g - 172, 256, 17), '#f0ddc4');
  for (const d of [-78, 0, 78]) {
    wash(c, [[x + d - 25, g - 12], [x + d - 25, g - 92], ...curve([x + d - 25, g - 92], [x + d, g - 140], [x + d + 25, g - 92]), [x + d + 25, g - 12]], d ? '#8a5f5a' : '#5f7d86', { blooms: 3 });
    if (!d) ink(c, [[x, g - 114], [x, g - 13]], 1.4, 0.7);
    else for (let i = -2; i <= 2; i++) ink(c, [[x + d + i * 9, g - 50], [x + d + i * 9, g - 13]], 1.5, 0.6, '#f0ddc4');
  }
  // sarees drying on the roof
  for (const q of [-104, 88]) ink(c, [[x + q, g - 170], [x + q, g - 246]], 2.6, 0.7);
  ink(c, curve([x - 104, g - 242], [x - 8, g - 226], [x + 88, g - 242]), 1.2, 0.7);
  // tulsi plant
  wash(c, [[x + 142, g + 4], [x + 146, g - 34], [x + 138, g - 40], [x + 184, g - 40], [x + 176, g - 34], [x + 180, g + 4]], '#eadcc2');
  for (let i = 0; i < 6; i++) wash(c, ell(x + 161 + jit(13), g - 56 - R() * 24, 11, 9, 8), '#64864f', { a: 0.55, depth: 2, under: false });
}
function locked(c, x, g) {
  wash(c, rect(x - 122, g - 12, 244, 18), '#8b7768');
  wash(c, [[x - 110, g - 10], [x - 110, g - 262], [x + 40, g - 262], [x + 56, g - 244], [x + 110, g - 240], [x + 110, g - 10]], '#b9a48e', { blooms: 11 });
  for (const [a, b, w, h] of [[-104, -92, 38, 44], [58, -226, 44, 40], [66, -66, 38, 34], [-14, -256, 34, 22]]) {
    wash(c, ell(x + a + w / 2, g + b + h / 2, w * 0.6, h * 0.6, 9), '#b0674e', { a: 0.55, amt: 0.2, under: false });
    for (let r = 0; r < 4; r++) ink(c, [[x + a, g + b + (r * h) / 4 + 5], [x + a + w, g + b + (r * h) / 4 + 5]], 0.9, 0.3, '#f0ddc4');
  }
  wash(c, rect(x - 118, g - 142, 236, 10), '#93806e'); wash(c, rect(x - 116, g - 270, 156, 12), '#93806e');
  window_(c, x - 80, g - 226, 28, 54, '#5d7472'); window_(c, x + 12, g - 226, 28, 54, '#5d7472');
  wash(c, [[x - 32, g - 11], [x - 32, g - 90], ...curve([x - 32, g - 90], [x, g - 136], [x + 32, g - 90]), [x + 32, g - 11]], '#54655f'); ink(c, [[x, g - 112], [x, g - 12]], 1.6, 0.8);
  wash(c, rect(x - 7, g - 62, 14, 13), '#c69a3f', { depth: 1, blooms: 1 }); ink(c, curve([x - 5, g - 62], [x, g - 77], [x + 5, g - 62]), 2, 0.8);
  // creeper
  let p = [x + 104, g - 8];
  for (let i = 0; i < 40; i++) {
    const q = [Math.min(x + 116, p[0] + jit(8) - 0.7), p[1] - 6.4]; ink(c, [p, q], 2, 0.5, '#5b6b40'); p = q;
    wash(c, ell(p[0] + jit(16), p[1] + jit(6), 7 + R() * 5, 6, 7), i % 3 ? '#6f8c55' : '#8aa05f', { a: 0.55, depth: 2, blooms: 0, under: false, rim: 0.3 });
  }
  wash(c, ell(x - 104, g - 268, 20, 14, 9), '#7c955c', { a: 0.6, amt: 0.2 });
}

export const HOUSES = [
  { x: AT.master, name: 'Mastermoshai', draw: hut, roof: 246 },
  { x: AT.doctor, name: 'Dr. Sen', draw: doctor, roof: 292 },
  { x: AT.tea, name: 'Haru-da', draw: tea, roof: 192 },
  { x: AT.mashi, name: 'Mashima', draw: mashima, roof: 250 },
  { x: AT.lock, name: 'The locked house', draw: locked, roof: 274 },
];

export const CLOTHS = [[-86, 52, 54, '#c8402f'], [-26, 44, 48, '#f3ead6'], [26, 46, 52, '#3f8f86']];
export function cloth(c, [, w, h, k]) {
  wash(c, [[0, 2], [w, 3], [w + 1, h], [w * 0.5, h + 3], [-1, h - 1]], k, { depth: 2, blooms: 5, amt: 0.03 });
  for (const q of [0.22, 0.5, 0.78]) ink(c, [[w * q, 5], [w * q, h - 4]], 2.4, 0.13);
  ink(c, [[0, h - 8], [w, h - 7]], 4, 0.75, k === '#f3ead6' ? '#c2453d' : '#ecc75c');
}

// Plants are sprites behind the houses, so the wind can move them. sp: which sprite to use.
export const SPRITES = {
  palm: [300, 440, c => palm(c, 140, 434, 335, 24)], palm2: [300, 440, c => palm(c, 165, 434, 350, -22)],
  tree: [300, 310, c => tree(c, 150, 304, 1.28, '#5d8a55')], tree2: [300, 310, c => tree(c, 150, 304, 1.28, '#86a04e')], banana: [180, 200, c => banana(c, 90, 194, 1.02)],
};
export const PLANTS = [['palm', 170, 1], ['tree', AT.master + 236, 1], ['banana', AT.master + 316, 0.9], ['tree2', AT.doctor - 226, 0.8], ['palm', AT.doctor + 196, 1.02], ['banana', AT.doctor + 160, 0.85],
  ['palm2', AT.tea - 306, 1.02], ['banana', AT.tea + 186, 0.95], ['palm', POND + 150, 0.86], ['palm2', POND + 196, 0.72], ['tree', AT.mashi + 236, 1.06], ['tree2', AT.lock - 236, 0.9], ['banana', AT.lock + 154, 1.05], ['palm', AT.lock + 226, 1]]
  .map(([sp, x, k], i) => ({ sp, x, k, ph: i * 1.7, kick: 0 }));

/* ---------- layers, each painted once and then only slid sideways ---------- */
export function paintFar(c) {
  reseed(21);
  for (let i = 0; i < 8; i++) wash(c, ell(i * 230 + 40, G - 30, 190, 74 + R() * 40), '#7f9fb0', { a: 0.4, amt: 0.14, under: false, rim: 0.1 });
  for (let i = 0; i < 9; i++) palmFar(c, 70 + i * 190 + jit(50), G - 50, 130 + R() * 60);
  if (SEASON === 'winter') { // mustard in flower
    wash(c, [[-20, G - 58], [400, G - 66], [900, G - 56], [1780, G - 64], [1780, G], [-20, G]], '#e3bd3c', { a: 0.75, blooms: 12, under: false, rim: 0.15 });
    for (let i = 0; i < 260; i++) { c.fillStyle = i % 3 ? 'rgba(250,214,74,.7)' : 'rgba(122,140,60,.4)'; c.fillRect(R() * 1760, G - 56 + R() * 40, 3 + R() * 5, 2); }
  } else wash(c, [[-20, G - 52], [900, G - 58], [1780, G - 52], [1780, G], [-20, G]], '#9dbb6a', { a: 0.6, blooms: 10, under: false, rim: 0.15 });
  // small terracotta temple
  const x = 760, g = G - 44;
  wash(c, rect(x - 40, g - 60, 80, 62), '#c28a72', { a: 0.6 });
  // at-chala: two wide curved roofs, one above the other, and a small flag
  const roof = (y, w, h, t) => wash(c, [...curve([x - w, y + 8], [x, y - 12], [x + w, y + 8]), ...curve([x + w, y + 8], [x + w * 0.72, y - h * 0.8], [x + t, y - h]), ...curve([x - t, y - h], [x - w * 0.72, y - h * 0.8], [x - w, y + 8])], '#b97b66', { a: 0.7 });
  roof(g - 56, 60, 30, 30); wash(c, rect(x - 27, g - 101, 54, 18), '#c28a72', { a: 0.65 }); roof(g - 98, 42, 26, 5);
  ink(c, [[x, g - 123], [x, g - 146]], 1.8, 0.7, '#80564c'); wash(c, [[x + 1, g - 146], [x + 18, g - 141], [x + 1, g - 135]], '#c8402f', { a: 0.75, depth: 1, blooms: 0 });
  wash(c, [[x - 9, g], [x - 9, g - 30], [x, g - 40], [x + 9, g - 30], [x + 9, g]], '#80564c', { a: 0.6 });
}
// The middle distance: pale trees, paddy banks and far huts, between the hills and the houses.
export const MID_W = 2800;
export function paintMid(c) {
  reseed(43); const leaf = SEASON === 'monsoon' ? '#7fa878' : '#93a986';
  for (let i = 0; i < 30; i++) { const x = i * 98 + jit(34), r = 26 + R() * 26; if (i % 7 === 3) continue; wash(c, ell(x, G - 46 - r * 0.7, r * 1.25, r, 11), shade(leaf, R() * 0.18), { a: 0.7, amt: 0.2, depth: 2, blooms: 2, rim: 0.16 }); }
  for (const x of [330, 1010, 1700, 2390]) { wash(c, rect(x - 30, G - 78, 60, 40), '#d6b48e', { a: 0.75, blooms: 2, rim: 0.2 }); wash(c, [[x - 42, G - 74], [x - 20, G - 108], [x + 20, G - 108], [x + 42, G - 74]], '#bd9c6c', { a: 0.8, blooms: 2, rim: 0.2 }); wash(c, rect(x - 7, G - 64, 13, 26), '#7d6654', { a: 0.7, blooms: 0, rim: 0.1 }); }
  wash(c, [...Array.from({ length: 15 }, (_, i) => [i * 210 - 40, G - 48 + jit(5)]), [MID_W + 60, G + 10], [-40, G + 10]], SEASON === 'winter' ? '#c9bd5c' : '#a3b96e', { a: 0.85, blooms: 26, rim: 0.12 });
  for (let i = 0; i < 26; i++) { const x = R() * MID_W, y = G - 42 + R() * 14; ink(c, [[x, y], [x + 60 + R() * 90, y + jit(1.5)]], 1.6, 0.2, '#6c7a42'); }
}
// A trunk so close to the eye that it is only a soft shape.
export function nearTrunk(c) { reseed(71); wash(c, [[22, -10], [60, -10], [66, 400], [78, 830], [8, 830], [20, 400]], '#4d4a4c', { a: 0.9, blooms: 6, rim: 0 }); }
function palmFar(c, x, g, h) {
  ink(c, curve([x, g], [x + 3, g - h / 2], [x + 12, g - h], 6), 4, 0.45, '#7f9590');
  for (let i = 0; i < 8; i++) { const a = -Math.PI * (i / 7); ink(c, curve([x + 12, g - h], [x + 12 + Math.cos(a) * 26, g - h + Math.sin(a) * 26 - 6], [x + 12 + Math.cos(a) * 46, g - h + Math.sin(a) * 18 + 14], 6), 4.5, 0.42, '#7f9a8c'); }
}
export function paintLane(c, day) {
  reseed(99);
  // field and ground
  wash(c, [...Array.from({ length: 9 }, (_, i) => [-30 + (i * (W + 60)) / 8, G - 29 + (i % 2 ? -5 : 4)]), [W + 30, H + 30], [-30, H + 30]], SEASON === 'monsoon' ? '#7fae5c' : '#9db25a', { blooms: 80, a: 0.86 });
  haystack(c, 224, G + 4); haystack(c, 1630, G + 4, 1.0); haystack(c, 1694, G + 10, 0.66);
  fence(c, 800, 1000, G + 22); milestone(c, 912, G + 34); pump(c, PUMP, G + 18); scarecrow(c, 3292, G + 8); fence(c, 3170, 3250, G + 24); fence(c, 3336, 3420, G + 24);
  // pond
  wash(c, ell(POND, G + 14, 118, 18, 22), '#7fa9ae', { blooms: 6 });
  for (const [x, y] of [[-56, 10], [-16, 19], [44, 9], [64, 18]]) wash(c, ell(POND + x, G + y, 11, 3.6, 9), '#6d9560', { depth: 1, blooms: 1 });
  for (const [x, y] of [[-12, 8], [50, 4]]) wash(c, ell(POND + x, G + y, 5, 5, 7), '#d98aa0', { depth: 1, blooms: 1 });
  egret(c, POND - 92, G + 22);
  HOUSES.forEach(h => {
    c.save(); c.globalAlpha = 0.2; c.fillStyle = '#4a4a58'; trace(c, ell(h.x + 10, G + 6, 150, 10)); c.fill(); c.restore();
    h.draw(c, h.x, G);
  });
  // the lane itself
  const top = [], bot = [];
  for (let x = -40; x <= W + 150; x += 110) { top.push([x, G + 46 + jit(5)]); bot.unshift([x, G + 138 + jit(7)]); }
  wash(c, [...top, ...bot], '#cf7d50', { blooms: 90, amt: 0.05, a: 0.86 }); // laterite: the red earth of Birbhum
  for (const q of [70, 112]) for (const z of [9, 4]) ink(c, Array.from({ length: Math.ceil(W / 46) + 2 }, (_, i) => [i * 46 - 20, G + q + Math.sin(i * 0.7 + q) * 2.5]), z, 0.11, '#7a3522'); // cycle ruts
  for (let i = 0; i < 140; i++) wash(c, ell(R() * W, G + 56 + R() * 74, 2 + R() * 4, 1.4 + R() * 2, 7), i % 2 ? '#a85436' : '#edc29a', { depth: 1, blooms: 0, rim: 0.2, under: false });
  for (let i = 0; i < 110; i++) { const x = R() * W, y = G + 60 + R() * 66; ink(c, [[x, y], [x + 20 + R() * 46, y + jit(1.5)]], 1.6, 0.16, '#7a3522'); }
  for (let i = 0; i < 200; i++) { const x = R() * W; if (R() > 0.45) tuft(c, x, G + 42 + jit(5), 0.7 + R() * 0.7); }
  // things that appear as the days pass
  if (day >= 2) { // lamp post
    wash(c, rect(LAMP - 39, G - 176, 8, 210), '#6b5a4c', { depth: 2 }); ink(c, curve([LAMP - 35, G - 174], [LAMP - 19, G - 198], [LAMP - 1, G - 180]), 4, 0.8); wash(c, ell(LAMP, G - 171, 12, 10, 9), '#f0cf7a', { depth: 1 });
  }
  if (day >= 3) for (let i = 0; i < 4; i++) { // marigold pots
    const x = AT.mashi - 118 + i * 26 + (i > 1 ? 160 : 0); wash(c, [[x - 10, G - 6], [x + 10, G - 6], [x + 7, G + 14], [x - 7, G + 14]], '#b4623f', { depth: 1 });
    for (let k = 0; k < 5; k++) wash(c, ell(x + jit(10), G - 14 - R() * 13, 5.5, 5.5, 7), '#eb9a2f', { depth: 1, blooms: 1 });
  }
  if (day >= 6) for (let k = 0; k < 12; k++) { // alpona at the locked door
    const a = k / 12 * Math.PI * 2; ink(c, curve([AT.lock + Math.cos(a) * 9, G + 26 + Math.sin(a) * 3], [AT.lock + Math.cos(a + 0.4) * 30, G + 26 + Math.sin(a + 0.4) * 8], [AT.lock + Math.cos(a) * 48, G + 26 + Math.sin(a) * 12]), 2.2, 0.9, '#fffaf0');
  }
  if (day >= 7) { // bunting across the lane
    ink(c, curve([AT.tea - 306, G - 226], [AT.tea - 200, G - 150], [AT.tea - 104, G - 186], 14), 1.4, 0.7);
    curve([AT.tea - 306, G - 226], [AT.tea - 200, G - 150], [AT.tea - 104, G - 186], 12).slice(1, -1).forEach(([x, y], i) => wash(c, [[x - 9, y], [x + 9, y + 1], [x, y + 21]], ['#c2453d', '#e2b04a', '#5f9a92'][i % 3], { depth: 1, blooms: 1 }));
  }
}
export function goat(c, x, g, asleep) {
  if (asleep) { g += 16; wash(c, [[x - 44, g - 26], [x + 50, g - 26], [x + 56, g - 15], [x - 50, g - 15]], '#c2453d', { depth: 2 }); }
  else for (const d of [-20, -12, 12, 19]) ink(c, [[x + d, g - 22], [x + d + 1, g]], 4, 0.9, '#d8cbb8');
  wash(c, ell(x, g - 32, 28, 15), '#efe5d4'); wash(c, [[x + 16, g - 40], [x + 28, g - 62], [x + 50, g - 52], [x + 48, g - 45], [x + 34, g - 44], [x + 26, g - 30]], '#efe5d4');
  wash(c, ell(x - 6, g - 36, 12, 8, 9), '#8a6248', { under: false }); wash(c, [[x + 28, g - 58], [x + 16, g - 54], [x + 25, g - 51]], '#8a6248', { depth: 1 });
  ink(c, curve([x + 32, g - 62], [x + 28, g - 74], [x + 20, g - 76]), 2.6, 0.8); ink(c, [[x - 27, g - 40], [x - 35, g - 46]], 4, 0.8, '#d8cbb8');
  if (asleep) return ink(c, curve([x + 34, g - 54], [x + 37, g - 51], [x + 40, g - 54], 4), 1.4, 0.9);
  c.fillStyle = INK; c.beginPath(); c.arc(x + 37, g - 53, 1.7, 0, 7); c.fill();
}

export const tuftSprite = c => { tuft(c, 20, 26, 1.2); };
// Out-of-focus grass that slides past close to the eye.
export function clump(c) {
  reseed(61);
  for (let i = 0; i < 34; i++) { const x = 40 + R() * 200, h = 50 + R() * 78, q = jit(38); ink(c, curve([x, 150], [x + q * 0.2, 150 - h * 0.6], [x + q, 150 - h], 7), 3 + R() * 4, 0.62, ['#3f6b48', '#5b8450', '#2f5a4a'][i % 3]);
    if (i % 3 === 0 && SEASON !== 'monsoon') for (let k = 0; k < 6; k++) wash(c, ell(x + q + jit(7), 150 - h + jit(8), 3.4, 3.2, 6), SEASON === 'autumn' ? '#f4eee2' : '#eec13c', { depth: 1, blooms: 0, rim: 0.25, under: false }); }
}
