// The brick house between Mashima's and the locked house. It grows a little with every delivered day, from Day 38.
// 38 the plot is marked and the bricks come, 39 the foundation is dug, 40 walls to the knee, 41 walls to the windows and a bamboo scaffold,
// 42 door and window frames, 43 the roof, 44 plaster, paint and an old TV antenna. From 45 somebody lives there.
import { G, wash, ink, ell, curve, rect, rng } from './paint.js';
import { cast } from './town.js';

export const START = 38, SITE = { x: 4118, l: 4010, r: 4226 };
const BACK = G - 8, FRONT = G + 25, IN = 9; // the plot lies on the ground: its far side is a little shorter
const BRICK = ['#b5533a', '#c2634a', '#a84a35', '#bd5a3f'], one = { depth: 1, blooms: 0 };
const VAN = 3962, STACK = 4270, LAST = START + 6, ROOF = G - 131, MAST = [4192, ROOF]; // LAST: the workers' last day
const ROW = 7, DOOR = [4100, 4138], WINDOWS = [[4040, 4076], [4162, 4198]], SILL = 8, PLANK = G - 66; // SILL: courses below a window

/* ---------- painted into the lane ---------- */
function bricks(c, x, y, cols, rows, seed = 1) { // a neat stack, ends and sides showing
  const r = rng(seed); wash(c, ell(x, y + 1, cols * 7.5, 4, 14), '#5a4a48', { a: 0.25, depth: 1, blooms: 0, rim: 0 });
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols - (j === rows - 1 ? 1 : 0); i++) { const w = 13, a = x - (cols * w) / 2 + i * w + (j % 2 ? 3 : 0) + r() * 1.2, b = y - (j + 1) * 7; wash(c, rect(a, b, w - 1.2, 6.3), BRICK[Math.floor(r() * 4)], { ...one, amt: 0.03, rim: 0.6 }); }
}
function heap(c, x, y, w, h, col, speck) {
  wash(c, [...curve([x - w, y], [x - w * 0.35, y - h * 1.25], [x + w * 0.05, y - h]), ...curve([x + w * 0.05, y - h], [x + w * 0.5, y - h * 0.8], [x + w, y])], col, { depth: 3, blooms: 4, amt: 0.05 });
  const r = rng(Math.round(x)); for (let i = 0; i < 34; i++) { const u = r() * 2 - 1, v = r() * (1 - Math.abs(u)) * 0.85, s = speck === 'stone' ? 2.6 + r() * 2.4 : 1; wash(c, ell(x + u * w * 0.86, y - 2 - v * h, s, s * 0.8, 6), speck === 'stone' ? ['#8d8a8a', '#a9a5a0', '#76747a'][i % 3] : '#b98d50', { ...one, rim: speck === 'stone' ? 0.6 : 0.1, a: speck === 'stone' ? 0.8 : 0.4 }); }
}
function van(c, x, y) { // a flat cycle van, the kind that carries everything in a village
  for (const [q, r] of [[-26, 15], [58, 14]]) { c.strokeStyle = '#3b3636'; c.lineWidth = 3; c.beginPath(); c.arc(x + q, y - r, r, 0, 7); c.stroke(); c.strokeStyle = 'rgba(70,64,62,.55)'; c.lineWidth = 0.8; c.beginPath(); for (let i = 0; i < 10; i++) { c.moveTo(x + q, y - r); c.lineTo(x + q + Math.cos(i * 0.628) * r, y - r + Math.sin(i * 0.628) * r); } c.stroke(); }
  wash(c, rect(x - 52, y - 33, 74, 6), '#a97f4a', { depth: 2, blooms: 2 }); ink(c, [[x - 50, y - 27], [x + 20, y - 27]], 2, 0.6);
  ink(c, [[x + 20, y - 30], [x + 34, y - 18], [x + 40, y - 40]], 3, 0.9, '#2f6f7c'); ink(c, [[x + 58, y - 14], [x + 52, y - 48], [x + 44, y - 52]], 3, 0.9, '#2f6f7c'); ink(c, [[x + 38, y - 40], [x + 53, y - 40]], 3, 0.9, '#2f6f7c'); ink(c, [[x + 33, y - 42], [x + 46, y - 42]], 5, 0.95, '#4a3026');
}
const peg = (c, x, y, h = 17) => { wash(c, rect(x - 2.2, y - h, 4.4, h + 2), '#a98656', one); wash(c, rect(x - 2.8, y - h - 2, 5.6, 4), '#d8402f', one); };
function trench(c) {
  const l = SITE.l, r = SITE.r, w = 15, d = 8; // outer edge, then the island of grass that is left in the middle
  const outer = [[l + IN, BACK], [r - IN, BACK], [r, FRONT], [l, FRONT]], inner = [[l + IN + w, BACK + d], [r - IN - w, BACK + d], [r - w - 3, FRONT - d], [l + w + 3, FRONT - d]];
  wash(c, outer, '#6e3f2c', { a: 0.95, depth: 3, blooms: 6 }); wash(c, [[l + IN, BACK], [r - IN, BACK], [r - IN - 2, BACK + 4], [l + IN + 2, BACK + 4]], '#b06a46', { ...one, under: false }); // the cut earth of the far wall
  wash(c, inner, '#a3a45c', { a: 0.98, depth: 3, blooms: 5 }); wash(c, [inner[3], inner[2], [inner[2][0], inner[2][1] + 4], [inner[3][0], inner[3][1] + 4]], '#b06a46', { ...one, under: false });
  const q = rng(7); for (let i = 0; i < 26; i++) { const side = i % 2; wash(c, ell((side ? r + 4 : l - 6) + (q() - 0.5) * 20, G + q() * 26, 2 + q() * 3, 1.6 + q() * 2, 7), '#96563a', { ...one, rim: 0.4 }); }
}
// One wall of bricks seen from the front. gaps: [from, to, first course left open, course that closes it again]. done: the top course is finished
function wall(c, l, r, y, rows, gaps, seed, dim = 0, done = dim) {
  const q = rng(seed); wash(c, rect(l, y - rows * ROW + 3, r - l, rows * ROW - 3), '#cdbfae', { ...one, a: 0.95 }); // mortar
  for (const [a, b, from, to = 99] of gaps) if (from < rows) wash(c, rect(a, y - Math.min(to, rows) * ROW - 1, b - a, (Math.min(to, rows) - from) * ROW + 1), dim ? '#9a5a45' : '#7d5545', { ...one, a: 0.95, under: false });
  for (let j = 0; j < rows; j++) for (let x = l - (j % 2) * 7; x < r - 2; x += 14) {
    let a = Math.max(l, x), b = Math.min(r, x + 13); if (j === rows - 1 && (x - l) / (r - l) > 0.62 && !done) continue; // the top course is still being laid
    for (const [m, n, from, to = 99] of gaps) if (j >= from && j < to) { if (a >= m && b <= n) b = a; else if (a < m && b > m) b = m; else if (a < n && b > n) a = n; }
    if (b - a > 2) wash(c, rect(a, y - (j + 1) * ROW, b - a, 6), dim ? ['#8f4635', '#9a4f3c'][Math.floor(q() * 2)] : BRICK[Math.floor(q() * 4)], { ...one, amt: 0.03, rim: 0.5, under: false });
  }
}
function walls(c, day) {
  const { l, r } = SITE, rows = [5, 14, 18, 20][day - START - 2], gaps = [[...DOOR, 0, 13], ...WINDOWS.map(w => [...w, SILL, 14])], h = rows * ROW;
  wash(c, [[l + IN, BACK], [r - IN, BACK], [r, FRONT], [l, FRONT]], '#b98a66', { depth: 2, blooms: 4 }); // the floor, beaten flat
  wall(c, l + IN, r - IN, BACK, rows, [], 31, 1);
  for (const [a, b] of [[l, l + IN], [r, r - IN]]) wash(c, [[a, FRONT - h], [b, BACK - h], [b, BACK], [a, FRONT]], '#a5513d', { ...one, under: false });
  wall(c, l, r, FRONT, rows, gaps, 17, 0, day > START + 3);
  if (day >= START + 4) frames(c, '#b98a52', '#8f6a3c');
  if (day >= START + 5) { roof(c, '#a9a7a2'); step(c); }
  if (day >= START + 3) scaffold(c);
  if (day >= START + 5) { for (const q of [-6, 6]) ink(c, [[SITE.r + 20 + q, FRONT + 8], [SITE.r + q, ROOF - 12]], 4, 0.95, '#b3924e'); for (let i = 1; i < 12; i++) { const k = i / 12, x = SITE.r + 20 - k * 20, y = FRONT + 8 + (ROOF - 20 - FRONT) * k; ink(c, [[x - 6, y], [x + 6, y]], 2.6, 0.9, '#c3a25c'); } } // a ladder to the roof
}
const SY = FRONT - 14 * ROW, SH = (14 - SILL) * ROW, DY = FRONT - 13 * ROW; // the top of the windows, their height, the top of the door
function frames(c, wood, dark) {
  for (const [a, b] of WINDOWS) { for (const p of [rect(a - 3, SY - 3, b - a + 6, 5), rect(a - 5, SY + SH - 2, b - a + 10, 5), rect(a - 3, SY, 5, SH), rect(b - 2, SY, 5, SH), rect((a + b) / 2 - 1.5, SY, 3, SH)]) wash(c, p, wood, { ...one, under: false, a: 0.95 }); ink(c, [[a, SY + SH / 2], [b, SY + SH / 2]], 2, 0.8, dark); }
  for (const p of [rect(DOOR[0] - 4, DY - 4, DOOR[1] - DOOR[0] + 8, 7), rect(DOOR[0] - 4, DY, 6, 13 * ROW), rect(DOOR[1] - 2, DY, 6, 13 * ROW)]) wash(c, p, wood, { ...one, under: false, a: 0.95 });
}
const roof = (c, col) => wash(c, rect(SITE.l - 14, ROOF, SITE.r - SITE.l + 28, 17), col, { depth: 2, blooms: 5 });
export const HOOFS = [4119, FRONT + 6];
function step(c) { // cement at the door, and Mishti has already been there
  wash(c, [[DOOR[0] - 12, FRONT - 1], [DOOR[1] + 12, FRONT - 1], [DOOR[1] + 18, FRONT + 13], [DOOR[0] - 18, FRONT + 13]], '#b9b6af', { depth: 2, blooms: 3 });
  c.save(); c.fillStyle = 'rgba(70,62,64,.75)'; for (const [x, y, a] of [[4096, 9, 0.2], [4107, 4, 0.1], [4119, 9, 0.15], [4131, 4, 0], [4143, 8, 0.2]]) { c.save(); c.translate(x, FRONT + y); c.rotate(1.3 + a); for (const q of [-1.6, 1.6]) { c.beginPath(); c.ellipse(q, 0, 1.2, 2.7, q * 0.1, 0, 7); c.fill(); } c.restore(); } c.restore();
}
// Plastered and painted, with its bricks still showing along the foot of the wall and round the corners.
function finished(c, lived) {
  const { l, r } = SITE; wash(c, rect(l, ROOF + 12, r - l, FRONT - ROOF - 12), '#a4d0c6', { blooms: 8 });
  wall(c, l, r, FRONT, 4, [[...DOOR, 0]], 17, 0, 1); for (const [a, b] of [[l, l + 13], [r - 13, r]]) for (let j = 4; j < 20; j += 2) wash(c, rect(j % 4 ? a : a === l ? a : a - 6, FRONT - (j + 1) * ROW - 5, b - a + (j % 4 ? 0 : 6), 10), BRICK[(j / 2) % 4], { ...one, under: false, rim: 0.4 });
  for (const [a, b] of WINDOWS) {
    wash(c, rect(a, SY, b - a, SH), '#54636c', { ...one, under: false, a: 0.95 }); if (lived) for (const [p, q] of [[a, a + 11], [b - 11, b]]) wash(c, [[p, SY], [q, SY], [p === a ? q - 4 : q, SY + SH], [p === a ? p : p + 4, SY + SH]], '#e8b04a', { ...one, under: false, a: 0.9 });
    for (const [p, w] of [[a - 17, 14], [b + 3, 14]]) { wash(c, rect(p, SY - 1, w, SH + 2), '#b5533a', { ...one, under: false, a: 0.95 }); for (let i = 1; i < 6; i++) ink(c, [[p + 2, SY + (SH * i) / 6], [p + w - 2, SY + (SH * i) / 6]], 0.9, 0.4); }
    wash(c, [[a - 9, SY - 13], [b + 9, SY - 13], [b + 13, SY - 6], [a - 13, SY - 6]], '#f3e6c8', { ...one, under: false, a: 1 });
  }
  wash(c, rect(DOOR[0], DY, DOOR[1] - DOOR[0], 13 * ROW), '#8c4a36', { ...one, under: false, a: 0.95 }); ink(c, [[4119, DY + 2], [4119, FRONT - 1]], 1.6, 0.6); for (const x of [4104, 4122]) for (const y of [10, 48]) ink(c, [[x, DY + y], [x + 11, DY + y], [x + 11, DY + y + 30], [x, DY + y + 30], [x, DY + y]], 1.1, 0.45); wash(c, ell(4114, DY + 45, 2, 2, 8), '#e0b04a', one);
  frames(c, '#f6ecd4', '#cdbb94'); step(c); roof(c, '#f0e2c2');
  for (let i = 0; i < 17; i++) wash(c, rect(l - 8 + i * 13.7, ROOF - 17, 5, 18), '#e6d4ae', { ...one }); wash(c, rect(l - 12, ROOF - 23, r - l + 24, 7), '#f0e2c2', { depth: 2, blooms: 2 }); // the railing on the roof
  if (lived) for (const x of [4084, 4156]) { wash(c, [[x - 8, FRONT - 6], [x + 8, FRONT - 6], [x + 6, FRONT + 9], [x - 6, FRONT + 9]], '#b9633f', { depth: 1, blooms: 1 }); for (const [a, b] of [[-7, -11], [0, -17], [7, -11], [-3, -9], [4, -8]]) { wash(c, ell(x + a, FRONT + b + 1, 5, 4, 8), '#6f9a4a', one); wash(c, ell(x + a, FRONT + b - 2, 3.4, 3.2, 8), '#f0a030', one); } }
}
function scaffold(c) { // bamboo poles tied with rope, and planks to stand on
  const xs = [SITE.l - 8, 4085, 4152, SITE.r + 8], pole = (a, b, w = 5) => { ink(c, [a, b], w + 1.6, 0.75, '#6d5530'); ink(c, [a, b], w, 1, '#c3a25c'); };
  xs.forEach((x, i) => pole([x, FRONT + 9], [x + (i % 2 ? 3 : -2), G - 176])); pole([SITE.l - 22, PLANK + 7], [SITE.r + 22, PLANK + 5], 4); pole([SITE.l - 18, G - 158], [SITE.r + 18, G - 161], 4);
  wash(c, rect(SITE.l - 18, PLANK - 2, SITE.r - SITE.l + 36, 7), '#a97f4a', { depth: 2, blooms: 2 });
  for (const x of xs) for (const y of [PLANK + 6, G - 159]) { ink(c, [[x - 4, y - 4], [x + 5, y + 4]], 2, 0.9, '#efe0b8'); ink(c, [[x - 4, y + 4], [x + 5, y - 4]], 2, 0.9, '#efe0b8'); }
}
export function paintSite(c, day) {
  if (day < START) return; const { l, r } = SITE;
  wash(c, ell(SITE.x, G + 12, 168, 27, 26), '#c89a68', { a: 0.4, blooms: 9, under: false, rim: 0.1 }); // trodden earth
  if (day >= LAST) { finished(c, day > LAST); if (day === LAST) { van(c, VAN, G + 40); for (let i = 0; i < 4; i++) ink(c, [[VAN - 66, G + 3 - i * 5], [VAN + 56, G - 1 - i * 5]], 4.4, 0.95, i % 2 ? '#c3a25c' : '#b3924e'); bricks(c, STACK, G + 34, 3, 2, 9); } return; }
  if (day >= START + 2) walls(c, day); else if (day === START + 1) trench(c);
  else { c.save(); c.strokeStyle = 'rgba(255,252,240,.85)'; c.lineWidth = 3; c.lineJoin = 'round'; c.beginPath(); c.moveTo(l + IN, BACK); c.lineTo(r - IN, BACK); c.lineTo(r, FRONT); c.lineTo(l, FRONT); c.closePath(); c.stroke(); c.lineWidth = 2; c.beginPath(); c.moveTo(4142, BACK); c.lineTo(4146, FRONT); c.stroke(); c.restore(); } // lime powder on the grass: two rooms
  if (day < START + 2) { for (const [x, y] of [[l + IN - 3, BACK], [r - IN + 3, BACK]]) peg(c, x, y, 15); ink(c, [[l + IN - 3, BACK - 12], [r - IN + 3, BACK - 12]], 1.3, 0.9, '#fbf5e6'); }
  if (day === START) { van(c, VAN, G + 40); bricks(c, VAN - 16, G + 7, 5, 3, 5); bricks(c, STACK, G + 36, 4, 4, 9); return; }
  if (day >= START + 2) wash(c, ell(3988, G + 38, 24, 6, 16), '#8f9092', { depth: 2, blooms: 2, under: false }); // cement being mixed
  const left = 1 - Math.max(0, day - START - 3) * 0.24; if (day < START + 5) bricks(c, STACK - 6, G + 20, 5, Math.max(3, 9 - (day - START - 1) * 2), 9); bricks(c, STACK + 6, G + 37, 4, day < START + 5 ? 4 : 3, 12);
  heap(c, 3962, G + 22, 40 * left, 34 * left, '#dcb878'); heap(c, 3950, G + 40, 30 * left, 19 * left, '#9a9692', 'stone'); // sand and stone chips
  for (const [x, y, k] of [[3906, 30, 0], [3910, 20, 1]]) { wash(c, [[x - 17, G + y], [x - 18, G + y - 9], [x + 16, G + y - 11], [x + 18, G + y - 1]], k ? '#c9c5b8' : '#bdb9ae', { depth: 2, blooms: 1 }); ink(c, [[x - 9, G + y - 5], [x + 9, G + y - 6]], 2, 0.6, '#4f7f94'); } // cement
}
// A blue sheet keeps the cement dry when it rains.
export function drawCover(c, day) {
  if (day <= START || day >= LAST) return; c.save(); c.fillStyle = '#4f86a8'; c.strokeStyle = 'rgba(40,60,80,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(3880, G + 34); c.quadraticCurveTo(3890, G + 5, 3908, G + 4); c.quadraticCurveTo(3926, G + 5, 3936, G + 33); c.quadraticCurveTo(3922, G + 29, 3908, G + 34); c.quadraticCurveTo(3894, G + 30, 3880, G + 34); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(3906, G + 5); c.lineTo(3899, G + 28); c.moveTo(3912, G + 5); c.lineTo(3921, G + 27); c.stroke(); for (const x of [3886, 3930]) { c.fillStyle = '#b5533a'; c.fillRect(x - 7, G + 30, 14, 6); c.strokeRect(x - 7, G + 30, 14, 6); } c.restore();
}
// The string in front is painted live, so it stands before the workers.
export function drawFront(c, day, t, L, R) {
  if (day < START || day > START + 1 || SITE.r < L - 60 || SITE.l > R + 60) return; const { l, r } = SITE; c.save(); c.lineCap = 'round';
  for (const x of [l - 3, r + 3]) { c.strokeStyle = 'rgba(70,48,34,.6)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, FRONT + 2); c.lineTo(x, FRONT - 15); c.stroke(); c.strokeStyle = '#b89460'; c.lineWidth = 4.4; c.stroke(); c.strokeStyle = '#d8402f'; c.beginPath(); c.moveTo(x, FRONT - 14); c.lineTo(x, FRONT - 16); c.stroke(); }
  c.strokeStyle = '#fff8e6'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(l - 3, FRONT - 11); c.quadraticCurveTo(SITE.x, FRONT - 9 + Math.sin(t * 1.6) * 0.8, r + 3, FRONT - 11); c.stroke(); c.restore();
}

/* ---------- the finished house, painted live ---------- */
let turn = 0.5, to = 0.5, clear = false;
export function drawAntenna(c, day, t, wind, L, R) {
  if (day < LAST || MAST[0] < L - 80 || MAST[0] > R + 80) return; turn += (to - turn) * 0.06; const [x, y] = MAST, w = Math.cos(turn); c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2.2) * 0.012 + Math.sin(t * 9) * 0.02 * wind); c.lineCap = 'round';
  for (const [col, k] of [['rgba(60,48,44,.5)', 1.6], ['#8b8f92', 0]]) { c.strokeStyle = col; c.lineWidth = 3.4 + k; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -84); c.stroke(); c.lineWidth = 2.4 + k; c.beginPath(); c.moveTo(-34 * w, -78 + 5 * Math.sin(turn)); c.lineTo(34 * w, -78 - 5 * Math.sin(turn)); c.stroke(); c.lineWidth = 1.8 + k; for (let i = -3; i <= 3; i++) { const h = 9 + Math.abs(i - 3) * 1.4, q = i * 10.5 * w, r = -78 - (i * 10.5 / 34) * 5 * Math.sin(turn); c.beginPath(); c.moveTo(q - 3 * Math.sin(turn), r - h); c.lineTo(q + 3 * Math.sin(turn), r + h); c.stroke(); } }
  c.strokeStyle = 'rgba(50,44,46,.7)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(0, -70); c.quadraticCurveTo(-9, -30, -14, 4); c.stroke(); c.restore();
}
// Returns 'antenna', 'hoof', 'door' or null. Each turn of the antenna makes the picture better or worse.
export function houseAt(x, y, day) {
  if (day >= LAST && Math.abs(x - MAST[0]) < 42 && y < MAST[1] - 24 && y > MAST[1] - 104) { to += 0.7 + Math.random() * 0.8; clear = !clear; return 'antenna'; }
  if (day >= START + 5 && Math.abs(x - HOOFS[0]) < 36 && y > FRONT - 2 && y < FRONT + 18) return 'hoof'; if (day > LAST && x > SITE.l && x < SITE.r && y > ROOF - 20 && y < FRONT) return 'door'; return null;
}
export const picture = () => (clear ? 'good' : 'bad');
// The windows in the evening: a lamp in one, and the changing blue of the television in the other, until half past eleven.
export function houseLight(c, day, cam, t, a, h) {
  if (day <= LAST || a < 0.02 || (h > 23.5 || h < 5)) return; const flick = 0.55 + 0.2 * Math.sin(t * 2.3) + 0.12 * Math.sin(t * 7.1) + (Math.sin(t * 0.9) > 0.8 ? 0.15 : 0);
  WINDOWS.forEach(([p, q], i) => { const col = i ? '255,206,120' : '120,176,255', k = a * (i ? 0.62 : flick * 0.8), mx = (p + q) / 2 - cam, my = SY + SH / 2; c.save(); c.fillStyle = `rgba(${col},${k})`; c.fillRect(p - cam + 1, SY + 1, q - p - 2, SH - 2); const g = c.createRadialGradient(mx, my, 6, mx, my, 74); g.addColorStop(0, `rgba(${col},${k * 0.45})`); g.addColorStop(1, `rgba(${col},0)`); c.fillStyle = g; c.fillRect(mx - 74, my - 74, 148, 148); c.restore(); });
}
export const windows = WINDOWS.map(([p, q]) => [(p + q) / 2, SY + SH / 2]);

/* ---------- the workers ---------- */
const hand = (key, x, y, dir = 1) => ({ key, x, y, dir, step: 0, walk: 0, hi: 0, tag: 0, load: '', rest: 0, way: 1 });
const karim = hand('karim', 4176, G + 42, -1), shibu = hand('shibu', 4060, G + 40), moyna = hand('moyna', 4140, G + 35), lakhan = hand('lakhan', 4004, G + 30), TEAM = [karim, shibu, moyna, lakhan];
let on = false, clock = 0;
// Carries something from a to b, puts it down, and comes back for more.
function carry(k, a, b, what, dt) {
  if (k.rest > 0) { k.rest -= dt; k.walk = Math.max(0, k.walk - dt * 6); if (k.rest <= 0) { k.way *= -1; k.load = k.way > 0 ? what : ''; } return; }
  const to = k.way > 0 ? b : a, d = to - k.x, v = (k.way > 0 ? 34 : 46) * dt; k.dir = Math.sign(d) || k.dir; k.walk = Math.min(1, k.walk + dt * 5); k.step += v * 0.17; if (Math.abs(d) <= v) { k.x = to; k.rest = 1.3; } else k.x += k.dir * v;
}
// w: { day, work, calm }  work: it is light and dry
export function stepSite(dt, w) {
  const was = on; on = w.day >= START && w.day <= LAST && w.work; for (const k of TEAM) { k.hi = Math.max(0, k.hi - dt * 0.7); k.tag = Math.max(0, k.tag - dt * 0.45); } if (!on) return; if (w.calm) dt = 0; clock += dt; for (const k of TEAM) k.act = '';
  if (!was) { Object.assign(shibu, { load: 'bricks', way: 1, rest: 0 }); Object.assign(moyna, { load: w.day === START ? 'bricks' : w.day === START + 1 ? 'earth' : 'mortar', way: 1, rest: 0 }); }
  if (w.day === START) { carry(shibu, 4002, 4236, 'bricks', dt); carry(moyna, 4006, 4238, 'bricks', dt); Object.assign(lakhan, { x: 4024, y: G + 12, dir: 1, act: 'hammer' }); Object.assign(karim, { x: 4196, y: G + 14, dir: -1 }); }
  else if (w.day === START + 4) { // the frames: Lakhan hammers, Shibu holds, Moyna brings cement, Karim-mistri looks along the top
    Object.assign(lakhan, { x: 4222, y: G + 42, dir: -1, act: 'hammer' }); Object.assign(shibu, { x: 4151, y: G + 40, dir: 1, load: '', walk: 0 }); carry(moyna, 3984, 4022, 'mortar', dt); moyna.y = G + 44; Object.assign(karim, { x: 4182, y: PLANK, dir: -1 });
  }
  else if (w.day === START + 5) { // the roof
    Object.assign(lakhan, { x: 3962, y: G + 40, dir: 1, act: 'dig' }); carry(moyna, 4016, 4214, 'mortar', dt); moyna.y = G + 44; Object.assign(karim, { x: 4168, y: ROOF + 3, dir: -1 }); Object.assign(shibu, { x: 4058, y: ROOF + 3, dir: 1, act: 'dig', load: '', walk: 0 });
  }
  else if (w.day === LAST) { Object.assign(lakhan, { x: 4166, y: ROOF - 2, dir: 1, act: 'hammer' }); Object.assign(karim, { x: 4020, y: G + 44, dir: 1 }); Object.assign(moyna, { x: 4228, y: G + 42, dir: -1, load: '', walk: 0 }); Object.assign(shibu, { x: 3930, y: G + 44, dir: 1, load: '', walk: 0 }); }
  else if (w.day >= START + 2) { // Lakhan mixes, Moyna and Shibu carry, Karim-mistri lays the bricks
    Object.assign(lakhan, { x: 3962, y: G + 40, dir: 1, act: 'dig' }); carry(moyna, 4016, 4092, 'mortar', dt); moyna.y = G + 44; carry(shibu, 4252, 4186, 'bricks', dt); shibu.y = G + 42;
    Object.assign(karim, w.day === START + 2 ? { x: 4136, y: G + 36, dir: 1 } : { x: 4122, y: PLANK, dir: 1 });
  }
  else { Object.assign(lakhan, { x: 4046, y: G + 30, dir: 1, act: 'dig' }); Object.assign(shibu, { x: 4186, y: G + 30, dir: -1, act: 'dig', load: '', walk: 0 }); carry(moyna, 4116, 3996, 'earth', dt); moyna.y = G + 38; Object.assign(karim, { x: 4112, y: G + 9, dir: 1 }); }
}
export function drawWorkers(c, day, t, L, R, front) {
  if (!on) return; for (const k of [...TEAM].sort((a, b) => a.y - b.y)) {
    if (k.x < L - 60 || k.x > R + 60 || k.y > FRONT - 4 !== front) continue; const deep = day === START + 1 && (k === lakhan || k === shibu); c.save();
    if (deep) { c.beginPath(); c.rect(k.x - 80, G - 170, 160, 170 + FRONT - 6 - G); c.clip(); } // standing in the trench
    cast(c, { ...k, dig: k.act === 'dig' ? clock * (k === shibu ? 2.1 : 2.3) + (k === shibu ? 1.6 : 0) + 0.01 : 0, hammer: k.act === 'hammer' ? clock + 0.01 : 0 }, t); c.restore();
  }
}
export const WHO = { karim: 'Karim-mistri', lakhan: 'Lakhan', shibu: 'Shibu', moyna: 'Moyna' }, phase = day => ['plot', 'plot', 'walls', 'walls', 'frames', 'roof', 'paint'][day - START];
export function workerAt(x, y) { if (!on) return null; const k = [...TEAM].sort((a, b) => b.y - a.y).find(k => Math.abs(x - k.x) < 24 && y < k.y + 4 && y > k.y - 135); if (k) k.hi = k.tag = 1; return k ? k.key : null; }
