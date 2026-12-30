// New Year in the lane: from 30 December to 3 January, every year. (?newyear=eve, ?newyear=new or ?newyear=picnic, the evening before the eve, shows it on any day)
import { wash, ink, ell, rect, curve, trace, G, AT, BAJAR, LAMP } from './paint.js';
const ask = new URLSearchParams(location.search).get('newyear'), clamp = v => Math.max(0, Math.min(1, v));
// day: the paper's date, which runs from 6 to 6
export function festival(day) { const m = day.getMonth(), d = day.getDate(); return ask ? (ask === 'new' ? 'new' : 'eve') : m === 11 && d >= 30 ? 'eve' : m === 0 && d <= 3 ? 'new' : ''; }
export const lastNight = day => (ask ? ask === 'eve' : day.getMonth() === 11 && day.getDate() === 31); // the paper's date again
export const yearOf = day => day.getFullYear() + (day.getMonth() === 11 ? 1 : 0);

// The lane is decorated bit by bit. Each thing goes up so many hours after 6 am on 30 December: 0 is that morning, 24 the next, and by 35 (5 pm on the 31st) all is ready.
// The neighbours talk about the banner, the balcony lights, the stars, the cake and Mashima's garland on the first morning, so those come first.
const UP = { wires: [4, 4, 12, 12, 0, 0, 12, 35, 9, 9, 12, 28, 28, 35, 35, 30, 30, 35], stars: [0, 0, 4, 9, 9, 26, 26, 30, 30, 0], garlands: { master: 4, doctor: 4, tea: 9, bajar: 26, mashi: 0 }, balloons: 32, art: 34 };
let since = 99; // hours gone by
export const progress = (kind, last, h) => { since = kind === 'new' ? 99 : ((h + 18) % 24) + (last ? 24 : 0); }, painted = () => [...Object.values(UP.garlands), UP.art].filter(v => since >= v).length; // painted: how many of the things painted into the lane are up
const HUES = ['#ff5a4a', '#ffc53d', '#5fd08a', '#58b7ff', '#ff8fc4'], POST = x => x - 35;
// Fairy lights: from, to, and how much the wire hangs.
const WIRES = [
  [348, -124, 462, -124, 16], [462, -124, 574, -124, 16], [574, -124, POST(860), -178, 40, 1], [POST(860), -178, 1148, -262, 34, 1], [1148, -262, 1260, -262, 16], [1260, -262, 1372, -262, 16], [1372, -262, POST(1470), -178, 18, 1],
  [POST(1470), -178, 1733, -138, 44, 1], [1733, -138, 1950, -178, 26], [1950, -178, 2170, -178, 8], [2170, -178, POST(LAMP), -178, 14, 1], [POST(LAMP), -178, BAJAR - 80, -240, 52, 1], [BAJAR - 80, -240, BAJAR + 76, -240, 3],
  [BAJAR + 76, -240, POST(3085), -178, 34, 1], [POST(3085), -178, 3554, -170, 60, 1], [3554, -170, 3680, -170, 16], [3680, -170, 3806, -170, 16], [3806, -170, POST(4345), -178, 62, 1],
].map(([a, b, x, y, sag, post], n) => { const at = k => [a + (x - a) * k, G + b + (y - b) * k + Math.sin(k * Math.PI) * sag], m = Math.round(Math.hypot(x - a, y - b) / 23); return { a, x, post, n, line: Array.from({ length: 17 }, (_, i) => at(i / 16)), bulbs: Array.from({ length: m }, (_, i) => at((i + 0.5) / m)) }; });
const STARS = [[336, -122, 0], [586, -122, 3], [1146, -138, 1], [1944, -128, 4], [2176, -128, 0], [BAJAR - 158, -128, 1], [BAJAR + 160, -128, 2], [3566, -140, 3], [3800, -140, 1], [AT.lock - 66, -212, 0]]; // the closed house has one too
const BUNCHES = [[2176, -40, 0], [BAJAR + 262, -34, 2], [3545, -36, 1]];

/* ---------- painted once, with the lane ---------- */
function garland(c, x, y, x1, sag, n = 1) { // marigolds on a thread, with tails between the loops
  const w = (x1 - x) / n; for (let i = 0; i < n; i++) { const m = Math.round(w / 7); for (let k = 0; k <= m; k++) flower(c, x + w * i + (w * k) / m, y + Math.sin((k / m) * Math.PI) * sag, k); }
  for (let i = 0; i <= n; i++) for (let k = 1; k < 5; k++) flower(c, x + w * i, y + k * 6.5, k);
}
const flower = (c, x, y, k) => wash(c, ell(x, y, 4.4, 4.1, 7), k % 4 === 3 ? '#e2602c' : '#f2a02e', { depth: 1, blooms: 0, rim: 0.5 });
export function paintDecor(c, year) {
  const U = UP.garlands; if (since >= U.master) garland(c, 352, G - 106, 568, 15, 3); if (since >= U.doctor) garland(c, AT.doctor - 100, G - 244, AT.doctor + 100, 12, 3); if (since >= U.tea) garland(c, AT.tea - 92, G - 131, AT.tea + 92, 8, 3); if (since >= U.bajar) garland(c, BAJAR - 88, G - 200, BAJAR + 88, 10, 3); if (since >= U.mashi) garland(c, AT.mashi - 112, G - 150, AT.mashi + 112, 14, 4);
  { // the cloth banner between two bamboo poles
    const a = 46, b = 312, y = G - 246, m = (a + b) / 2; for (const x of [a, b]) { wash(c, rect(x - 4, y - 14, 8, 268), '#a98a56', { depth: 2, blooms: 2 }); for (let i = 0; i < 5; i++) ink(c, [[x - 4, y + 30 + i * 46], [x + 4, y + 30 + i * 46]], 1.4, 0.5); }
    const hem = [...curve([a, y], [m, y + 14], [b, y], 12), ...curve([b, y + 72], [m, y + 88], [a, y + 72], 12)]; wash(c, hem, '#b8322a', { depth: 3, blooms: 5, a: 0.86, amt: 0.01 }); for (const d of [6, 66]) ink(c, curve([a + 5, y + d], [m, y + d + 15], [b - 5, y + d], 14), 2.4, 0.9, '#f3cf6a');
    c.save(); c.textAlign = 'center'; c.fillStyle = '#fff6dd'; c.font = 'bold 25px Rozha,Georgia,serif'; c.fillText('HAPPY NEW YEAR', m, y + 40); c.fillStyle = '#f8d678'; c.font = 'bold 27px Rozha,Georgia,serif'; c.fillText(String(year), m, y + 67); c.restore();
    for (const x of [a, b]) for (const q of [y + 2, y + 70]) flower(c, x, q, 1);
  }
  if (since >= UP.art) for (const x of [382, BAJAR + 6]) { // rice-paste art on the lane
    c.save(); c.translate(x, G + 93); c.scale(1, 0.42); c.fillStyle = c.strokeStyle = 'rgba(255,251,240,.94)'; c.lineCap = 'round'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = 'bold 62px Georgia,serif'; c.fillText(String(year), 0, 3);
    c.lineWidth = 3.4; c.beginPath(); c.ellipse(0, 0, 98, 58, 0, 0, 7); c.stroke(); for (let i = 0; i < 22; i++) { const u = (i / 22) * Math.PI * 2; c.save(); c.translate(Math.cos(u) * 109, Math.sin(u) * 69); c.rotate(Math.atan2(Math.sin(u) * 69, Math.cos(u) * 109)); c.beginPath(); c.ellipse(6, 0, 11, 5.5, 0, 0, 7); c.stroke(); c.restore(); }
    for (const q of [-1, 1]) for (let i = 0; i < 6; i++) { const u = i * 1.047; c.beginPath(); c.ellipse(q * 146 + Math.cos(u) * 11, Math.sin(u) * 11, 7, 4.5, u, 0, 7); c.fill(); } c.restore();
  }
  { // Haru-da's fruit cake on the counter
    const x = AT.tea + 26, y = G - 71; wash(c, ell(x, y, 21, 3.4, 12), '#e9e2d2', { depth: 1, blooms: 0 }); wash(c, [[x - 15, y - 2], [x - 15, y - 14], [x + 15, y - 14], [x + 15, y - 2]], '#9a5a34', { depth: 2, blooms: 1 }); wash(c, ell(x, y - 14, 15.5, 4, 12), '#f7eedb', { depth: 1, blooms: 0 }); for (const [d, k] of [[-8, '#d8402f'], [0, '#6d9a55'], [8, '#d8402f']]) wash(c, ell(x + d, y - 16, 2.4, 2.2, 7), k, { depth: 1, blooms: 0 });
  }
}

/* ---------- moving parts, drawn in the lane's own places ---------- */
const lit = (n, i, t, calm) => calm || Math.sin(t * 1.9 + i * 1.3 + n) > -0.45;
let hue = 0; const bob = {};
export function drawDecor(c, t, L, R, { calm, wind }) {
  c.save(); c.lineCap = c.lineJoin = 'round'; const sway = (x, k = 1) => (calm ? 0 : Math.sin(t * 1.2 + x) * (0.05 + wind * 0.12) * k);
  for (const w of WIRES) { if (since < UP.wires[w.n] || w.x < L || w.a > R) continue; c.strokeStyle = 'rgba(52,48,44,.75)'; c.lineWidth = 1.2; c.beginPath(); w.line.forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); w.bulbs.forEach(([x, y], i) => { if (x < L || x > R) return; c.fillStyle = HUES[(i + hue) % 5]; c.beginPath(); c.ellipse(x, y + 4, 2.7, 3.8, 0, 0, 7); c.fill(); }); }
  STARS.forEach(([x, y, k], i) => { if (since < UP.stars[i] || x < L - 30 || x > R + 30) return; c.save(); c.translate(x, G + y - 14); c.rotate(sway(x)); c.strokeStyle = 'rgba(60,46,40,.8)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 10); c.stroke(); c.translate(0, 27); star(c, 17, HUES[(k + hue) % 5]); c.strokeStyle = HUES[(k + 1 + hue) % 5]; c.lineWidth = 2.2; for (const d of [-7, 0, 7]) { c.beginPath(); c.moveTo(d, 14); c.quadraticCurveTo(d + 3, 22, d - 1 + sway(x + d, 20), 31); c.stroke(); } c.restore(); });
  BUNCHES.forEach(([x, y, k], n) => { if (since < UP.balloons || x < L - 60 || x > R + 60) return; [[-20, -58], [16, -66], [-3, -88], [24, -96]].forEach(([dx, dy], i) => {
    const up = bob[n * 4 + i] || 0, bx = x + dx + sway(x + i * 2, 90), by = G + y + dy - Math.abs(Math.sin(up * 7)) * 11 * up + (calm ? 0 : Math.sin(t * 1.4 + i * 2 + n) * 3); c.strokeStyle = 'rgba(80,66,60,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, G + y); c.quadraticCurveTo(x + dx * 0.4, by + 44, bx, by + 17); c.stroke();
    c.fillStyle = HUES[(i + k) % 5]; c.globalAlpha = 0.9; c.beginPath(); c.ellipse(bx, by, 13, 16, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(bx - 3.5, by + 19); c.lineTo(bx, by + 14); c.lineTo(bx + 3.5, by + 19); c.fill(); c.globalAlpha = 1; c.strokeStyle = 'rgba(74,40,40,.35)'; c.beginPath(); c.ellipse(bx, by, 13, 16, 0, 0, 7); c.stroke(); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(bx - 4.5, by - 6, 2.6, 4.6, 0.5, 0, 7); c.fill(); }); });
  c.restore();
}
function star(c, r, col) {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * 0.6283, q = i % 2 ? r * 0.46 : r; return [Math.cos(a) * q, Math.sin(a) * q]; }); c.fillStyle = col; c.strokeStyle = 'rgba(80,44,34,.6)'; c.lineWidth = 1.2; c.beginPath(); p.forEach(q => c.lineTo(...q)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(255,250,230,.7)'; c.beginPath(); for (let i = 0; i < 10; i += 2) { c.moveTo(0, 0); c.lineTo(...p[i]); } c.stroke();
}
// After the dark sheet is laid: the same lights again, now shining. Drawn with 'lighter'.
export function shineDecor(c, t, L, R, { calm, dark }) {
  for (const w of WIRES) { if (since < UP.wires[w.n] || w.x < L || w.a > R) continue; w.bulbs.forEach(([x, y], i) => { if (x < L || x > R || !lit(w.n, i, t, calm)) return; c.fillStyle = HUES[(i + hue) % 5]; c.globalAlpha = 0.2 * dark; c.beginPath(); c.arc(x, y + 4, 8.5, 0, 7); c.fill(); c.globalAlpha = 0.95 * dark; c.beginPath(); c.ellipse(x, y + 4, 2.7, 3.8, 0, 0, 7); c.fill(); }); }
  for (const [x, y, k] of STARS.filter((_, i) => since >= UP.stars[i])) { if (x < L - 40 || x > R + 40) continue; c.save(); c.translate(x, G + y + 13); c.fillStyle = HUES[(k + hue) % 5]; for (const [r, a] of [[36, 0.1], [24, 0.14]]) { c.globalAlpha = a * dark; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); } c.globalAlpha = 0.5 * dark; star(c, 16, HUES[(k + hue) % 5]); c.restore(); }
  c.globalAlpha = 1;
}
export const decorLights = () => STARS.filter((_, i) => since >= UP.stars[i]).map(([x, y]) => [x, G + y + 14]);
export function stepDecor(dt) { for (const k in bob) bob[k] = Math.max(0, bob[k] - dt * 0.8); }
// returns what was touched
export function decorAt(x, y) {
  if (x > 46 && x < 312 && y > G - 250 && y < G - 156) return 'banner'; if (STARS.some(([a, b], i) => since >= UP.stars[i] && Math.hypot(x - a, y - G - b - 13) < 24)) { hue++; return 'star'; }
  if (since >= UP.balloons) for (const [n, [a, b]] of BUNCHES.entries()) { const i = [[-20, -58], [16, -66], [-3, -88], [24, -96]].findIndex(([dx, dy], i) => Math.hypot(x - a - dx, y - G - b - dy) < 19); if (i >= 0) { bob[n * 4 + i] = 1; return 'balloon'; } } return null;
}

/* ---------- fireworks, in the sky of the screen ---------- */
let bursts = [], next = 1;
// How busy the sky is: 0 none, 1 at midnight. h: the hour, now: the real date.
export function party(kind, h, now) { if (!kind) return 0; const eve = ask ? ask === 'eve' : now.getMonth() === 11 && now.getDate() === 31, first = ask ? ask === 'eve' : now.getMonth() === 0 && now.getDate() === 1; return (eve && h >= 23.9) || (first && h < 0.75) ? 1 : (eve && h >= 20) || ((ask ? ask === 'new' : first) && h >= 19 && h < 22) ? 0.25 : 0; }
export function stepSky(dt, busy, vw, onBurst) {
  if (busy) { next -= dt; if (next <= 0) { next = busy === 1 ? 0.35 + Math.random() * 0.8 : 4 + Math.random() * 7; bursts.push({ x: vw * (0.12 + Math.random() * 0.76), y: 70 + Math.random() * 190, a: 0, r: 52 + Math.random() * 46, k: Math.floor(Math.random() * 5), n: 22 + Math.floor(Math.random() * 12), s: Math.random() * 6 }); } }
  for (const b of bursts) { const was = b.a; b.a += dt; if (was < 0.75 && b.a >= 0.75) onBurst(busy); } if (bursts.length && bursts[0].a > 2.9) bursts.shift();
}
export function drawSky(c, dark) {
  if (!bursts.length || dark < 0.3) return; c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
  for (const b of bursts) {
    if (b.a < 0.75) { const k = b.a / 0.75, y = 470 + (b.y - 470) * (1 - (1 - k) ** 2); c.strokeStyle = '#ffd98a'; c.globalAlpha = 0.7 * (1 - k * 0.5); c.lineWidth = 2; c.beginPath(); c.moveTo(b.x, y + 20 * (1 - k)); c.lineTo(b.x, y); c.stroke(); continue; }
    const q = clamp((b.a - 0.75) / 2.1), out = 1 - (1 - q) ** 3, fade = (1 - q) ** 1.3; if (q < 0.12) { c.globalAlpha = 0.3 * (1 - q / 0.12); c.fillStyle = '#fff2cc'; c.beginPath(); c.arc(b.x, b.y, 34, 0, 7); c.fill(); }
    for (let i = 0; i < b.n; i++) { const a = b.s + (i / b.n) * Math.PI * 2, r = b.r * out * (i % 2 ? 1 : 0.62), dx = Math.cos(a), dy = Math.sin(a), fall = q * q * 34; c.strokeStyle = HUES[(b.k + (i % 2)) % 5]; c.globalAlpha = fade * 0.95; c.lineWidth = 2.3; c.beginPath(); c.moveTo(b.x + dx * r * 0.82, b.y + dy * r * 0.82 + fall * 0.8); c.lineTo(b.x + dx * r, b.y + dy * r + fall); c.stroke(); }
  } c.restore();
}
