// A picnic far away in the fields, on the last two nights of the year: dark little figures round a bonfire.
// They dance round it to a big music box, beside their tent. On 31 December there are sparklers too, until the new year comes. (?newyear=picnic and ?newyear=eve preview the two)
import { G } from './paint.js';

export const CAMP = 1350, BOX = { w: 300, h: 196, y: G - 226 }, SEEN_FROM = 2415; // where it stands among the far trees, the picture around it, and the part of the lane that looks out on it
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), HUES = ['#ff5a4a', '#ffc53d', '#5fd08a', '#58b7ff', '#ff8fc4'], Y = G - 37;
// h: the hour, dusk: when the sun sets. Returns null when nobody is there.
export function picnic(fest, party, h, dusk) {
  if (fest !== 'eve') return null; const at = h < 6 ? h + 24 : h, end = 29; if (at < 10) return null; // the whole night, and embers until 6
  return { party, late: at >= 24, people: at < end, fire: clamp((at - dusk + 0.6) * 3) * (at > end ? clamp(1 - at - end) * 0.45 : 1), cheer: party && at >= 24 && at < 24.75 };
}

const stroke = (c, w, ...p) => { c.lineWidth = w; c.beginPath(); p.forEach(q => c.lineTo(...q)); c.stroke(); };
// Little people in one dark colour, with big round heads. x, y: the ground under them. d: which way they face.
function body(c, x, y, k, d, pose, t, n) {
  c.save(); c.translate(x, y); c.scale(d * k, k); c.lineCap = c.lineJoin = 'round'; const br = Math.sin(t * 1.7 + n) * 0.4, head = (a, b) => { c.beginPath(); c.arc(a, b, 5.4, 0, 7); c.fill(); };
  if (pose === 'sit' || pose === 'eat') { // on a mat, knees up
    stroke(c, 9, [-1, -5], [1, -13 + br]); stroke(c, 4.4, [-2, -3], [8, -8], [11, -1]); head(2 + Math.sin(t * 0.8 + n) * 0.6, -22 + br);
    if (pose === 'eat') { const u = Math.max(0, Math.sin(t * 1.1 + n)); stroke(c, 3, [1, -15], [8, -11], [7 - u * 2, -12 - u * 6]); c.beginPath(); c.ellipse(11, -10, 5, 1.6, 0, 0, 7); c.fill(); }
    else { const w = Math.max(0, Math.sin(t * 0.6 + n * 2) - 0.7) * 3; stroke(c, 3, [1, -15], [8, -13 - w * 5], [13, -13 - w * 10]); }
  } else {
    const beat = t * BEAT * Math.PI, dance = pose === 'dance', move = n % 4, hop = dance ? Math.abs(Math.sin(beat / 2 + n)) * (move === 0 ? 5 : 3) : 0, a = dance ? Math.sin(beat / 2 + n) : Math.sin(t * 1.2 + n) * 0.15;
    if (dance) { c.translate(Math.sin(beat / 4 + n) * 4, -hop); if (move === 3) c.scale(Math.cos(beat / 8 + n) > 0 ? 1 : -1, 1); } c.rotate(a * (dance ? 0.16 : 0.1));
    stroke(c, 4, [-1, -13], [-4 - a * 3, -7], [-5 - a * 2, a > 0 && dance ? -4 : hop * 0.5]); stroke(c, 4, [1, -13], [5 - a * 3, -7], [5 + a * 1.5, a < 0 && dance ? -4 : hop * 0.5]);
    if (n % 2) { c.beginPath(); c.moveTo(-3, -22); c.lineTo(3, -22); c.lineTo(7.5, -7); c.lineTo(-7.5, -7); c.fill(); } stroke(c, 8, [0, -15], [0, -21 + br]); head(1, -30.5 + br);
    if (n % 2) { c.beginPath(); c.arc(-5, -30 + br, 2.8, 0, 7); c.fill(); }
    if (pose === 'stir') { const s = Math.sin(t * 2.2) * 3; stroke(c, 3, [1, -22], [8, -18], [13 + s, -17]); stroke(c, 1.7, [13 + s, -22], [17 + s * 0.6, -8]); }
    else if (dance) { // four ways to dance: both arms up, one arm and then the other, clapping overhead, arms out and turning
      const arm = (...p) => stroke(c, 3, [0, -22], ...p); if (move === 0) { arm([-8, -27 + a * 3], [-10 - a * 2, -37 + a * 3]); arm([8, -27 - a * 3], [11 - a * 2, -37 - a * 3]); }
      else if (move === 1) { arm([-8, a > 0 ? -27 : -18], [-11, a > 0 ? -37 : -22]); arm([8, a > 0 ? -18 : -27], [11, a > 0 ? -22 : -37]); } else if (move === 2) { const k = 2 + Math.abs(a) * 7; arm([-8, -30], [-k, -41]); arm([8, -30], [k, -41]); } else { arm([-8, -23 + a * 4], [-14, -27 + a * 6]); arm([8, -23 - a * 4], [14, -27 - a * 6]); }
    }
    else { stroke(c, 3, [0, -22], [6, -18], [11, -21]); stroke(c, 3, [0, -21], [-5, -16], [-3, -12]); }
  } c.restore();
}
// [x, size, facing, pose, number]
const QUIET = [[-46, 1, 1, 'stir', 1], [-98, 0.98, 1, 'dance', 4], [-74, 0.7, 1, 'dance', 5], [17, 0.7, -1, 'dance', 7], [35, 1, -1, 'dance', 6]];
const DANCE = [[-46, 1, 1, 'stir', 1], [-102, 0.98, 1, 'dance', 5], [-80, 1, 1, 'dance', 4], [-64, 0.66, 1, 'dance', 8], [17, 0.7, -1, 'dance', 7], [35, 1, -1, 'dance', 6], [-120, 0.7, 1, 'dance', 3]];
const DAY = [[-46, 1, 1, 'stir', 1], [-16, 0.95, 1, 'stand', 2], [24, 0.95, -1, 'eat', 4], [42, 0.72, -1, 'dance', 3]];
const STICKS = [[-80, 13], [35, 12], [17, -10]]; // who holds a sparkler, and which side of them it is
const TENT = -88, MUSIC = 75, POT = -28, BEAT = 148 / 60; // the song has 148 beats in a minute
const wire = i => { const k = i / 13; return [-114 + k * 228, Y - 70 + Math.sin(k * Math.PI) * 17]; };

function flames(c, x, t, f, wind) {
  for (const [w, h, col] of [[17, 46, '#e2491c'], [12, 34, '#ff8a22'], [6.5, 21, '#ffe27a']]) for (const o of [-0.55, 0.5, 0]) {
    const tall = h * f * (o ? 0.68 : 1) * (0.88 + Math.sin(t * 9 + o * 7 + w) * 0.12), bx = x + o * w, tip = bx + Math.sin(t * 5 + o * 9 + w) * 3.5 - wind * 12; c.fillStyle = col; c.beginPath(); c.moveTo(bx - w * 0.6, Y - 3); c.bezierCurveTo(bx - w * 0.85, Y - tall * 0.45, tip - 2, Y - tall * 0.6, tip, Y - tall); c.bezierCurveTo(tip + 3, Y - tall * 0.6, bx + w * 0.85, Y - tall * 0.4, bx + w * 0.6, Y - 3); c.closePath(); c.fill();
  }
}
function tent(c, x, night, f) { // striped cloth on a pole, lit from inside after dark
  const y = Y + 1, top = y - 62, w = 37, cols = night > 0.5 ? ['#d9803a', '#f0b765'] : ['#c8604a', '#f1e2c2'];
  for (let i = 0; i < 6; i++) { const a = -1 + i / 3, b = a + 1 / 3; c.fillStyle = cols[i % 2]; c.beginPath(); c.moveTo(x, top); c.quadraticCurveTo(x + a * w * 0.42, y - 26, x + a * w, y); c.lineTo(x + b * w, y); c.quadraticCurveTo(x + b * w * 0.42, y - 26, x, top); c.fill(); }
  c.fillStyle = night > 0.5 ? '#ffdf96' : '#6b4a44'; c.beginPath(); c.moveTo(x, top + 20); c.quadraticCurveTo(x - 4, y - 18, x - 11, y); c.lineTo(x + 11, y); c.quadraticCurveTo(x + 4, y - 18, x, top + 20); c.fill();
  c.strokeStyle = 'rgba(50,28,30,.75)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x - w * 0.42, y - 26, x, top); c.quadraticCurveTo(x + w * 0.42, y - 26, x + w, y); c.stroke(); stroke(c, 1.6, [x, top], [x, top - 11]); c.fillStyle = '#d8402f'; c.beginPath(); c.moveTo(x, top - 11); c.lineTo(x + 11, top - 8); c.lineTo(x, top - 4); c.fill();
}
function musicBox(c, x, t, on) { // taller than the children
  const y = Y + 1, k = on ? Math.max(0, Math.cos(t * BEAT * Math.PI * 2)) ** 3 : 0; c.save(); c.translate(x, y); c.scale(1 + k * 0.025, 1 + k * 0.035); c.lineJoin = 'round';
  c.strokeStyle = '#2b2028'; c.lineWidth = 2.6; c.beginPath(); c.roundRect(-14, -46, 28, 12, 4); c.stroke(); c.lineWidth = 1.2; c.beginPath(); c.moveTo(22, -38); c.lineTo(31, -61); c.stroke(); c.fillStyle = '#33262f'; c.beginPath(); c.roundRect(-30, -39, 60, 39, 5); c.fill(); c.strokeStyle = '#e0a03e'; c.lineWidth = 1.5; c.stroke();
  for (const q of [-17, 17]) for (const [r, col] of [[11 + k * 1.2, '#e0a03e'], [9, '#1b1319'], [5 + k * 1.6, '#b8482f'], [2, '#1b1319']]) { c.fillStyle = col; c.beginPath(); c.arc(q, -15, r, 0, 7); c.fill(); }
  c.fillStyle = '#f3d9a0'; c.fillRect(-11, -34, 22, 6); for (let i = 0; i < 5; i++) { c.fillStyle = HUES[i]; const h = on ? 1.5 + Math.abs(Math.sin(t * (7 + i * 1.7) + i)) * 4 : 1.2; c.fillRect(-9.5 + i * 4, -28.5 - h, 2.8, h); } c.restore();
  if (on) for (let i = 0; i < 4; i++) { const u = (t * 0.3 + i / 4) % 1; c.save(); c.globalAlpha = Math.sin(u * Math.PI); c.fillStyle = HUES[(i + 1) % 5]; c.font = `${13 + (i % 2) * 4}px Georgia,serif`; c.fillText(i % 2 ? '\u266a' : '\u266b', x - 26 + i * 13 + Math.sin(u * 7 + i) * 5, y - 48 - u * 44); c.restore(); }
}
// Painted before the houses, which then stand in front of it. x: the middle on the screen
export function drawPicnic(c, x, p, t, dark, wind) {
  const night = clamp(dark * 1.5), f = p.fire, ink = night > 0.5 ? '#23161f' : '#5d5163';
  if (f > 0.02) { const r = 128 + Math.sin(t * 8) * 3, g = c.createRadialGradient(x, Y - 22, 4, x, Y - 22, r); g.addColorStop(0, `rgba(255,190,92,${0.92 * f})`); g.addColorStop(0.35, `rgba(244,128,50,${0.6 * f * (0.4 + night * 0.6)})`); g.addColorStop(1, 'rgba(226,92,40,0)'); c.fillStyle = g; c.fillRect(x - 150, BOX.y, 300, BOX.h); }
  for (let i = 0; i < 7; i++) { const k = (t * 0.09 + i / 7) % 1, from = f > 0.05 ? 0 : POT; c.fillStyle = `rgba(${night > 0.5 ? '150,112,104' : '236,230,222'},${0.26 * (1 - k) * Math.min(1, k * 6)})`; c.beginPath(); c.arc(x + from + Math.sin(k * 5 + i) * 5 - wind * k * 60, Y - (from ? 14 : 34 * f) - k * 122, (from ? 3 : 6) + k * 13, 0, 7); c.fill(); }
  c.fillStyle = c.strokeStyle = ink; c.lineCap = 'round'; c.globalAlpha = night > 0.5 ? 1 : 0.86;
  if (p.people) {
    if (p.party) { for (const q of [-114, 114]) stroke(c, 2.4, [x + q, Y + 1], [x + q, Y - 72]); stroke(c, 1, ...Array.from({ length: 14 }, (_, i) => { const [a, b] = wire(i); return [x + a, b]; })); }
    c.globalAlpha = 1; tent(c, x + TENT, night, f); musicBox(c, x + MUSIC, t, f > 0.5); c.globalAlpha = night > 0.5 ? 1 : 0.86; c.fillStyle = c.strokeStyle = ink; c.lineCap = 'round';
    { const px = x + POT; c.beginPath(); c.ellipse(px, Y - 7, 9.5, 7, 0, 0, Math.PI); c.fill(); c.fillRect(px - 10.5, Y - 9, 21, 2.6); for (const q of [-7, 7]) c.fillRect(px + q - 2, Y - 3, 4, 4); if (f > 0.05) { c.fillStyle = '#ff8a2a'; c.beginPath(); c.ellipse(px, Y, 4, 2.2, 0, 0, 7); c.fill(); c.fillStyle = ink; } }
    for (const [q, k, d, pose, n] of night > 0.3 || f > 0.5 ? (p.party ? DANCE : QUIET) : DAY) body(c, x + q, Y + 1 - (p.cheer ? Math.abs(Math.sin(t * 5 + n)) * 5 : 0), k, d, p.cheer ? 'dance' : pose, t, n);
  }
  for (const [a, b] of f > 0.05 ? [[[-15, 1], [11, -5]], [[15, 1], [-11, -5]], [[-9, 2], [10, 1]]] : [[[-14, 1], [2, -27]], [[14, 1], [-2, -27]], [[-7, 2], [1, -29]], [[8, 2], [-1, -28]]]) stroke(c, 4.2, [x + a[0], Y + a[1]], [x + b[0], Y + b[1]]);
  c.globalAlpha = 1; if (f > 0.02) flames(c, x, t, f, wind);
}
// After the dark sheet is laid, drawn with 'lighter': sparks, the string of bulbs, the sparklers.
export function shinePicnic(c, x, p, t, a, wind) {
  if (a < 0.02) return; c.lineCap = 'round';
  if (p.fire > 0.05) for (let i = 0; i < 14; i++) { const k = (t * (0.22 + (i % 5) * 0.035) + i * 0.137) % 1; c.fillStyle = i % 3 ? '#ffb04a' : '#ffe39a'; c.globalAlpha = a * p.fire * (1 - k) * 0.9; c.beginPath(); c.arc(x + Math.sin(i * 2.4 + k * 5) * (5 + k * 17) - wind * k * 50, Y - 26 - k * (62 + (i * 13) % 40), 1.2, 0, 7); c.fill(); }
  if (p.party && p.people) {
    for (let i = 1; i < 13; i++) { const [q, y] = wire(i); c.fillStyle = HUES[i % 5]; c.globalAlpha = a * (0.65 + Math.sin(t * 2 + i * 1.9) * 0.35); c.beginPath(); c.arc(x + q, y + 3, 1.9, 0, 7); c.fill(); c.globalAlpha *= 0.22; c.beginPath(); c.arc(x + q, y + 3, 6, 0, 7); c.fill(); }
    STICKS.forEach(([q, d], n) => { const sx = x + q + d, sy = Y - 31 + Math.sin(t * 4.2 + n) * 3; c.strokeStyle = '#ffe9b0'; c.lineWidth = 0.9; for (let i = 0; i < 9; i++) { const u = i * 0.7 + Math.floor(t * 14) * 1.3, r = 3 + ((i * 7 + Math.floor(t * 14) * 5) % 7); c.globalAlpha = a * 0.85; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(u) * r, sy + Math.sin(u) * r); c.stroke(); } c.fillStyle = '#ffd98a'; c.globalAlpha = a * 0.16; c.beginPath(); c.arc(sx, sy, 15, 0, 7); c.fill(); });
  } c.globalAlpha = 1;
}
// x is measured from the middle of the picnic
export const picnicAt = (x, y) => Math.abs(x) < 122 && y > Y - 96 && y < Y + 8;
