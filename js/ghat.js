// The river ghat: a place of its own, reached by the signpost past Nirupama's house from Day 61.
// It begins with the river, the steps and an old banyan, and something new comes every few days.
import { G, wash, ink, ell, curve, rect, reseed, shade, egret, rng } from './paint.js';
import { part, put } from './people.js';
import { cast } from './town.js';

export const FROM = 61, WIDE = 1560, SIGN = 4676; // the first day, how wide the place is, and where the signpost stands in the lane
const COMES = { boat: 64, nets: 70, lift: 76, kids: 82, lamps: 88 }, has = (k, day) => day >= COMES[k];
const FAR = G - 44, NEAR = G + 78, TREE = 250, STEPS = 640, MOOR = 930, NETS = 1190, LIFT = 1330, one = { depth: 1, blooms: 0 }, two = { depth: 2, blooms: 2 }, clamp = v => Math.max(0, Math.min(1, v)), ease = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k;
const majhi = { key: 'kanai', x: 0, y: 0, dir: -1, step: 0, walk: 0, hi: 0, tag: 0 }, kids = [{ key: 'tuktuki', x: STEPS - 46, y: G + 100, dir: 1 }, { key: 'bablu', x: STEPS + 6, y: G + 108, dir: 1 }].map(k => ({ step: 0, walk: 0, hi: 0, tag: 0, ...k }));
let art = null, paintedFor = '';

export function buildSign() {
  reseed(610); return part(120, 132, 40, 124, x => {
    wash(x, rect(-5, -104, 10, 106), '#8d6a48', two); wash(x, [[-30, -100], [48, -100], [66, -84], [48, -68], [-30, -68]], '#4f86a8', two); ink(x, [[-26, -96], [46, -96], [60, -84], [46, -72], [-26, -72], [-26, -96]], 1.2, 0.6, '#fbf5e6');
    x.fillStyle = '#fffaf0'; x.font = 'bold 12px Georgia,serif'; x.textAlign = 'center'; x.fillText('RIVER GHAT', 14, -80);
  });
}
export const signAt = (x, y, day) => day >= FROM && x > SIGN - 40 && x < SIGN + 74 && y > G - 90 && y < G + 32;
export const drawSign = (c, sign) => put(c, sign, SIGN, G + 24);

function banyan(c, x, g) {
  const bark = '#8a6f58';
  wash(c, ell(x, g + 6, 128, 15, 20), '#b0684c', two); wash(c, rect(x - 120, g - 16, 240, 22), '#b5684a', { depth: 2, blooms: 5 }); for (let i = 0; i < 9; i++) ink(c, [[x - 108 + i * 27, g - 14], [x - 108 + i * 27, g + 4]], 1.2, 0.35, '#f0ddc4'); wash(c, rect(x - 126, g - 23, 252, 9), '#d9bd96', two); // the brick seat
  wash(c, [[x - 58, g - 18], ...curve([x - 40, g - 60], [x - 34, g - 130], [x - 62, g - 190]), [x + 66, g - 196], ...curve([x + 36, g - 130], [x + 40, g - 70], [x + 62, g - 18])], bark, { depth: 3, blooms: 6 });
  for (const [a, b, u, v] of [[-40, -150, -150, -226], [36, -156, 156, -232], [-6, -170, -20, -290], [20, -160, 74, -270]]) wash(c, [...curve([x + a - 12, g + b], [x + (a + u) / 2, g + b - 20], [x + u, g + v]), ...curve([x + u, g + v - 9], [x + (a + u) / 2, g + b - 44], [x + a + 12, g + b - 26])], bark, two);
  for (let i = 0; i < 9; i++) ink(c, curve([x - 40 + i * 10, g - 22], [x - 30 + i * 7, g - 90], [x - 44 + i * 11, g - 170], 8), 1.8, 0.35, '#4b3a30');
  for (const [dx, dy, r, k] of [[-176, -214, 62, 0.12], [178, -220, 62, 0.1], [-104, -224, 70, 0.14], [106, -228, 70, 0.16], [0, -232, 74, 0.1], [-132, -286, 66, 0], [134, -290, 66, 0.02], [-50, -310, 74, -0.05], [56, -312, 74, -0.04]]) wash(c, ell(x + dx, g + dy, r * 1.12, r * 0.84, 18), shade('#5d8a54', k), { a: 0.7, amt: 0.14, depth: 3, rim: 0.22 });
  for (let i = 0; i < 120; i++) { const a = i * 2.399, r = Math.sqrt(i / 120), px = x + Math.cos(a) * r * 214, py = g - 256 + Math.sin(a) * r * 92; wash(c, [[px - 5, py], [px, py - 3.6], [px + 7, py], [px, py + 3.6]], i % 3 ? '#3f6b42' : '#a3bd6c', { ...one, rim: 0.2, under: false, a: 0.6 }); }
  for (const [q, h] of [[-176, 96], [-150, 124], [-112, 84], [-92, 128], [98, 118], [128, 90], [164, 130], [186, 80]]) for (let i = 0; i < 3; i++) ink(c, curve([x + q + i * 4, g - 206], [x + q + i * 5 - 4, g - 206 + h / 2], [x + q + i * 3, g - 206 + h], 7), 1.8, 0.5, '#7b604a'); // roots that hang from the branches
}
function steps(c) { // seen from above: the lowest ones are under the water
  for (let i = 0; i < 6; i++) { const y = G + 62 + i * 15, w = 106 + i * 11; wash(c, [[STEPS - w, y], [STEPS + w, y], [STEPS + w + 7, y + 10], [STEPS - w - 7, y + 10]], i < 2 ? '#a9b3a8' : '#d3c1a4', { depth: 2, blooms: 4, a: i < 1 ? 0.45 : 0.8 }); wash(c, rect(STEPS - w - 7, y + 9, 2 * w + 14, 6), i < 2 ? '#7e8f8c' : '#a58e74', { ...two, a: i < 1 ? 0.4 : 0.8 }); }
  for (const d of [-1, 1]) { const x = STEPS + d * 182; wash(c, rect(x - 15, G + 74, 30, 76), '#cdb595', { depth: 3, blooms: 4 }); wash(c, rect(x - 20, G + 67, 40, 10), '#e4d2b2', two); wash(c, ell(x, G + 61, 11, 8, 12), '#b5684a', two); } // a low pillar on either side
  for (const q of [0, 13]) { wash(c, ell(STEPS + 116 + q, G + 142, 5, 9, 9), '#4f7f8a', one); ink(c, [[STEPS + 112 + q, G + 140], [STEPS + 116 + q, G + 136], [STEPS + 120 + q, G + 140]], 1.6, 0.8, '#f0ddc4'); } // somebody's slippers
}
const mesh = (c, a, b, d, e, n, m, col, w = 0.9) => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); const at = (u, v) => [mix(mix(a[0], b[0], u), mix(e[0], d[0], u), v), mix(mix(a[1], b[1], u), mix(e[1], d[1], u), v) + Math.sin(u * Math.PI) * 9 * (1 - v * 0.3)]; for (let i = 0; i <= n; i++) for (let j = 0; j <= 6; j++) c[j ? 'lineTo' : 'moveTo'](...at(i / n, j / 6)); for (let j = 0; j <= m; j++) for (let i = 0; i <= 10; i++) c[i ? 'lineTo' : 'moveTo'](...at(i / 10, j / m)); c.stroke(); };
function nets(c) {
  for (const x of [NETS - 74, NETS + 74]) wash(c, rect(x - 3.5, G - 52, 7, 164), '#b7965a', two); wash(c, rect(NETS - 90, G - 46, 180, 6), '#c9a866', two);
  mesh(c, [NETS - 70, G - 42], [NETS + 12, G - 42], [NETS - 2, G + 74], [NETS - 60, G + 82], 15, 17, 'rgba(56,84,98,.62)'); mesh(c, [NETS - 6, G - 42], [NETS + 70, G - 42], [NETS + 60, G + 66], [NETS + 10, G + 78], 14, 16, 'rgba(120,66,48,.6)');
  for (let i = 0; i < 8; i++) wash(c, ell(NETS - 56 + i * 8, G + 85 - i * 1.1, 4, 3.4, 8), '#e2743a', one); wash(c, ell(NETS + 44, G + 10, 7, 6, 8), '#4f9a62', { ...one, a: 0.5 });
}
// The near bank, painted once.
function bank(c) {
  reseed(611); const edge = []; for (let i = 0; i <= 26; i++) { const x = -30 + i * 63, gap = Math.abs(x - STEPS) < 150 ? 30 : 0; edge.push([x, NEAR + Math.sin(i * 1.7) * 6 + gap]); }
  wash(c, [...edge, [WIDE + 30, 830], [-30, 830]], '#c08a5e', { blooms: 20, a: 0.9 }); wash(c, [...edge.map(([x, y]) => [x, y + 13]), [WIDE + 30, 830], [-30, 830]], '#9db25a', { blooms: 50, a: 0.88 });
  wash(c, [...curve([STEPS - 176, G + 152], [STEPS - 150, G + 190], [STEPS - 250, 830], 8), ...curve([STEPS + 300, 830], [STEPS + 190, G + 190], [STEPS + 176, G + 152], 8)], '#c98a62', { blooms: 12, a: 0.85 }); // the path that comes from the lane
  steps(c); banyan(c, TREE, G + 128);
  const R = rng(17); for (let i = 0; i < 70; i++) { const x = R() * WIDE, y = NEAR + 26 + R() * 110; if (Math.abs(x - STEPS) < 215 || Math.abs(x - TREE) < 140) continue; for (let k = -2; k < 3; k++) ink(c, curve([x + k * 3, y], [x + k * 4, y - 9], [x + k * 7, y - 15 - R() * 7], 4), 1.7, 0.55, R() < 0.5 ? '#5f8a45' : '#7fa352'); }
  for (let i = 0; i < 24; i++) { const x = 380 + (i % 12) * 5 + (i > 11 ? 1050 : 0) + R() * 18, y = NEAR + 14; ink(c, curve([x, y], [x + 2, y - 34], [x + R() * 16 - 6, y - 52 - R() * 28], 6), 2.4, 0.7, i % 2 ? '#5b8450' : '#86a35a'); } // reeds
}
function hull(c) {
  wash(c, [...curve([-112, -30], [0, -6], [112, -34], 12), ...curve([92, 4], [0, 20], [-90, 4], 12)], '#7d5638', { depth: 3, blooms: 4 }); ink(c, curve([-106, -25], [0, -1], [106, -29], 12), 2.4, 0.8, '#e9c98a'); for (const q of [6, 11]) ink(c, curve([-92 + q, -14 + q], [0, 1 + q], [92 - q, -17 + q], 10), 1.2, 0.4);
  c.fillStyle = '#7fb4cf'; c.font = 'bold 12px Georgia,serif'; c.textAlign = 'center'; c.fillText('SHIULI', 58, 2);
}
export function enter(day, sprite, q) { const id = `${q}`; if (art && paintedFor === id) return; leave(); paintedFor = id; art = { bank: sprite(WIDE, 800 - (G - 260), q, c => { c.translate(0, 260 - G); bank(c); }), hull: sprite(240, 70, q, c => { c.translate(120, 42); hull(c); }), nets: sprite(210, 190, q, c => { c.translate(105 - NETS, 60 - G); nets(c); }), egret: sprite(70, 80, q, c => { c.translate(28, 74); egret(c, 0, 0); }) }; }
export function leave() { if (!art) return; for (const k of Object.values(art)) k.c.close?.(); art = null; }

// The boat waits at the ghat, crosses, waits on the other side and comes back.
const ROUND = 96; const awake = h => h > 5 && h < 20.5; // Kanai-majhi goes home at night, and the boat stays tied
function boatAt(t, h) { const u = awake(h) ? t % ROUND : 0, k = u < 40 ? 0 : u < 54 ? ease((u - 40) / 14) : u < 72 ? 1 : u < 86 ? 1 - ease((u - 72) / 14) : 0; return { k, x: MOOR + k * 210, y: mix(G + 74, G - 26, k), z: mix(1, 0.46, k), moving: k > 0.01 && k < 0.99, dir: u < 63 ? 1 : -1 }; }
// w: { cam, vw, day, dark, h, wind, rain, back(c), glow(c, x, y, r, a) }
export function drawGhat(c, t, w) {
  if (!art) return; const { cam, vw, day } = w, L = cam - 130, R = cam + vw + 130, water = NEAR + 34;
  for (const a of [majhi, ...kids]) { a.hi = Math.max(0, a.hi - 0.02); a.tag = Math.max(0, a.tag - 0.012); }
  // the river holds the sky and the far bank upside down
  c.save(); c.beginPath(); c.rect(0, FAR, vw, water - FAR); c.clip(); c.save(); c.translate(0, 2 * FAR); c.scale(1, -1); w.back(c); c.restore();
  { const g = c.createLinearGradient(0, FAR, 0, water); g.addColorStop(0, 'rgba(150,186,190,.42)'); g.addColorStop(0.5, 'rgba(112,162,172,.6)'); g.addColorStop(1, 'rgba(92,140,148,.76)'); c.fillStyle = g; c.fillRect(0, FAR, vw, water - FAR); }
  c.lineCap = 'round'; for (let i = 0; i < 46; i++) { const p = (i * 0.618) % 1, y = FAR + 5 + p * p * (water - FAR - 8), sp = 5 + p * 16, len = 10 + p * 34, x = ((i * 137 + t * sp) % (vw + 140)) - 70 - (cam * p * 0.6) % 70, a = 0.16 + 0.3 * Math.abs(Math.sin(t * 0.8 + i)); c.strokeStyle = `rgba(250,250,240,${a})`; c.lineWidth = 0.9 + p * 1.3; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + len / 2, y - 1.6 - p * 2, x + len, y); c.stroke(); }
  c.strokeStyle = 'rgba(96,122,72,.75)'; c.lineWidth = 5; c.beginPath(); c.moveTo(-5, FAR); c.lineTo(vw + 5, FAR); c.stroke(); c.restore();
  c.save(); c.translate(-cam, 0);
  const b = has('boat', day) ? boatAt(t, w.h) : null, boat = () => {
    const y = b.y + Math.sin(t * 1.3) * 1.5; c.save(); c.translate(b.x, y); c.scale(b.z, b.z); c.rotate(Math.sin(t * 0.9) * 0.012); c.fillStyle = 'rgba(44,60,70,.24)'; c.beginPath(); c.ellipse(0, 13, 112, 9, 0, 0, 7); c.fill();
    majhi.dir = b.moving ? b.dir : -1; const px = -46 * (b.dir > 0 ? 1 : -1), dip = b.moving ? Math.sin(t * 2) * 9 : 0; c.save(); c.beginPath(); c.rect(-130, -230, 260, 226); c.clip(); if (awake(w.h)) cast(c, { ...majhi, x: px, y: 6, z: 1 }, t); c.restore(); majhi.x = b.x + px * b.z; majhi.y = y; majhi.z = b.z;
    if (awake(w.h)) { c.strokeStyle = '#8f6c3c'; c.lineWidth = 4.4; c.beginPath(); c.moveTo(px + 26 * majhi.dir + dip, -150); c.lineTo(px + 34 * majhi.dir - dip, 18); c.stroke(); } c.drawImage(art.hull.c, -120, -42, 240, 70); c.restore();
    if (b.k < 0.01) { c.strokeStyle = '#a98c5c'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(b.x - 104, y - 26); c.quadraticCurveTo(b.x - 124, y + 18, STEPS + 182, G + 78); c.stroke(); }
  };
  if (b && b.k > 0.35 && b.x > L && b.x < R) boat();
  if (has('lift', day) && LIFT + 120 > L && LIFT - 120 < R) { // the big net goes down, waits under the water, and comes up with a few fish
    const u = (t % 26) / 26, up = u < 0.42 ? 1 : u < 0.52 ? 1 - ease((u - 0.42) / 0.1) : u < 0.8 ? 0 : ease((u - 0.8) / 0.2), y = G + 22 - up * 62, x = LIFT, top = [x + 26, G - 150 - up * 16], q = [[x - 74, y], [x + 40, y - 13], [x + 84, y + 6], [x - 30, y + 20]];
    c.strokeStyle = '#a98a56'; c.lineWidth = 6; for (const f of [[x + 86, G + 84], [x + 132, G + 78]]) { c.beginPath(); c.moveTo(...f); c.lineTo(top[0] + (f[0] - x - 110) * 0.12, top[1]); c.stroke(); } c.lineWidth = 3; for (const p of q) { c.beginPath(); c.moveTo(...top); c.quadraticCurveTo((top[0] + p[0]) / 2, top[1] + 10, p[0], p[1]); c.stroke(); }
    if (up > 0.02) { c.globalAlpha = clamp(up * 2); mesh(c, q[0], q[1], q[2], q[3], 11, 8, 'rgba(66,88,92,.7)', 1); c.fillStyle = '#d5dde0'; for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(x - 10 + i * 15, y + 13 - Math.abs(Math.sin(t * 7 + i * 2)) * 4 * up, 6, 2.2, 0.3 * i, 0, 7); c.fill(); } c.globalAlpha = 1; } else { c.strokeStyle = 'rgba(248,250,246,.6)'; c.lineWidth = 1.4; for (const p of q) { c.beginPath(); c.ellipse(p[0], G + 22 + (p[1] - y), 9 + Math.sin(t * 2) * 2, 2.6, 0, 0, 7); c.stroke(); } }
  }
  c.drawImage(art.bank.c, 0, G - 260, WIDE, 800 - G + 260); { const e = 396 + Math.sin(t * 0.05) * 14; c.drawImage(art.egret.c, e - 28, NEAR - 66, 70, 80); }
  if (has('nets', day)) c.drawImage(art.nets.c, NETS - 105, G - 60, 210, 190);
  if (b && b.k <= 0.35 && b.x > L && b.x < R) boat();
  if (has('kids', day) && w.h > 6 && w.dark < 0.4 && w.rain < 0.15) {
    for (let i = 0; i < 3; i++) { const u = ((t + i * 13) % 39) / 39, x = STEPS + 30 + u * 330, y = G + 56 - u * 34 + Math.sin(t * 1.6 + i) * 1.4, z = 1 - u * 0.45; c.globalAlpha = Math.min(1, u * 12, (1 - u) * 5); c.save(); c.translate(x, y); c.scale(z, z); c.fillStyle = '#fffaf0'; c.strokeStyle = 'rgba(70,60,60,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-17, -5); c.lineTo(-6, -4); c.lineTo(0, -16); c.lineTo(6, -4); c.lineTo(17, -5); c.lineTo(10, 5); c.lineTo(-10, 5); c.closePath(); c.fill(); c.stroke(); if (i === 1) { c.fillStyle = '#d8432f'; c.beginPath(); c.moveTo(0, -16); c.lineTo(10, -20); c.lineTo(0, -24); c.closePath(); c.fill(); } c.restore(); } c.globalAlpha = 1;
    for (const k of kids) cast(c, k, t);
  }
  c.restore();
}
// Drawn after the dusk has been laid over the picture.
const lampsLit = w => has('lamps', w.day) && w.dark > 0.25 && w.h > 12 && w.h < 23 && w.rain < 0.15;
export function drawGhatLights(c, t, w) {
  if (!art || !lampsLit(w)) return; const k = clamp((w.dark - 0.25) * 4);
  for (let i = 0; i < 11; i++) { const u = ((t * 0.7 + i * 14.5) % 160) / 160, wx = STEPS - 40 + u * 480, x = wx - w.cam, y = mix(G + 56, G - 32 + ((i * 0.382) % 1) * 46, clamp(u * 3.4)) + Math.sin(t * 1.2 + i) * 1.6, z = 0.6 + (y - FAR) / 190, a = k * Math.min(1, u * 14, (1 - u) * 8) * (has('boat', w.day) && awake(w.h) ? clamp((Math.abs(wx - majhi.x) - 22) / 16) : 1); if (a < 0.02 || x < -60 || x > w.vw + 60) continue;
    c.globalAlpha = a; c.fillStyle = '#5d7a45'; c.beginPath(); c.ellipse(x, y, 11 * z, 4 * z, 0, 0, 7); c.fill(); c.fillStyle = '#a55a38'; c.beginPath(); c.ellipse(x, y - 2 * z, 6 * z, 3 * z, 0, 0, 7); c.fill(); w.glow(c, x, y - 7 * z, 46 * z, a * (0.85 + Math.sin(t * 7 + i * 3) * 0.12)); w.glow(c, x, y + 10 * z, 24 * z, a * 0.4); c.globalAlpha = a; c.fillStyle = '#ffe9a6'; c.beginPath(); c.ellipse(x, y - 8 * z, 2.2 * z, 4.6 * z + Math.sin(t * 9 + i) * 0.6, 0, 0, 7); c.fill(); }
  c.globalAlpha = 1;
}
// What was touched. x is in the picture of the ghat.
export function ghatAt(x, y, t, w) {
  const d = w.day, b = has('boat', d) && boatAt(t, w.h);
  if (has('kids', d) && w.h > 6 && w.dark < 0.4 && w.rain < 0.15) { const k = kids.find(k => Math.abs(x - k.x) < 24 && y > k.y - 105 && y < k.y + 6); if (k) { k.hi = k.tag = 1; return 'kids'; } }
  if (b) { if (b.k > 0.4) { if (Math.abs(x - b.x) < 70 && Math.abs(y - b.y + 24) < 50) return 'far'; } else { if (awake(w.h) && Math.abs(x - majhi.x) < 30 && y > majhi.y - 150 && y < majhi.y - 12) { majhi.hi = majhi.tag = 1; return 'majhi'; } if (Math.abs(x - b.x) < 115 && Math.abs(y - b.y) < 36) return 'boat'; } }
  if (Math.abs(x - 396) < 34 && y > NEAR - 66 && y < NEAR + 16) return 'egret';
  if (has('nets', d) && Math.abs(x - NETS) < 90 && y > G - 60 && y < G + 100) return 'nets'; if (has('lift', d) && Math.abs(x - LIFT - 20) < 110 && y > G - 170 && y < G + 60) return 'lift';
  if (Math.abs(x - TREE) < (y > G - 60 ? 130 : 240) && y > G - 250 && y < G + 140) return 'tree'; if (lampsLit(w) && y > FAR && y < NEAR) return 'lamps'; if (Math.abs(x - STEPS) < 200 && y > G + 56 && y < G + 154) return 'steps';
  return y > FAR && y < NEAR + 8 ? 'river' : '';
}
