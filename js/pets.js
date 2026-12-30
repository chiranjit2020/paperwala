// Bhulu and Soshi, two desi dogs, and Putu, a cat. They come and go as they please, and not often.
import { wash, ell, ink, reseed, grain, freeze, AT, G, BAJAR, kiln, beat } from './paint.js';
import { around } from './habits.js';

const Q = 3, soft = { amt: 0.04, depth: 2, blooms: 2, rim: 0.5, a: 0.9 };
function part(w, h, ax, ay, fn) { const c = document.createElement('canvas'); c.width = w * Q; c.height = h * Q; const x = c.getContext('2d'); x.scale(Q, Q); x.translate(ax, ay); x.clay = kiln.on && w < 125; fn(x); if (!x.clay) grain(x, c.width, c.height); return { c: freeze(c), w, h, ax, ay }; }
const put = (c, p, x, y, r = 0, k = 1) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(k, k); c.drawImage(p.c, -p.ax, -p.ay, p.w, p.h); c.restore(); };
let P = null;
export function buildPets() {
  reseed(77);
  const tan = '#c88d50', cream = '#f1e2c4', ginger = '#dd9447', white = '#f4ecdd';
  const rust = '#d0743a';
  P = {
    fox: { col: rust, dark: '#5a3a30', scale: 0.9, leg: 4.4, long: 21, tail: 11, name: 'A fox',
      body: part(70, 40, 35, 20, x => { wash(x, [[-25, -5], [-12, -9], [6, -8], [21, -11], [27, -3], [21, 7], [6, 5], [-12, 4], [-25, 6]], rust, soft); wash(x, [[10, 5], [21, 7], [26, 0], [19, -1], [12, 1]], cream, { ...soft, under: false, rim: 0 }); }),
      head: part(46, 44, 16, 26, x => { wash(x, [[-8, -8], [-7, -25], [2, -14]], rust, soft); wash(x, [[3, -14], [10, -26], [13, -10]], rust, soft); wash(x, [[-5, -12], [-5, -20], [0, -14]], '#4a2f2a', { ...soft, under: false }); wash(x, [[-9, 2], [-9, -8], [-1, -15], [9, -13], [14, -6], [27, -1], [26, 2], [12, 5], [1, 7]], rust, soft); wash(x, [[8, -1], [26, 0], [26, 2], [12, 5], [2, 7], [-5, 3]], cream, { ...soft, under: false, rim: 0.2 }); x.fillStyle = '#2b1f1c'; x.beginPath(); x.ellipse(26, -1, 2.2, 1.7, 0, 0, 7); x.fill(); }) },
    bhulu: { col: tan, dark: '#a06a36', scale: 1, leg: 5, long: 24, tail: 6, name: 'Bhulu',
      body: part(70, 40, 35, 20, x => { wash(x, [[-25, -6], [-14, -10], [6, -10], [22, -13], [27, -4], [22, 9], [8, 6], [-12, 5], [-24, 8], [-28, 1]], tan, soft); wash(x, [[8, 6], [22, 9], [26, 0], [20, -2], [12, 2]], cream, { ...soft, under: false, rim: 0 }); }),
      head: part(46, 44, 16, 26, x => { wash(x, [[-6, -8], [-9, -21], [1, -14]], '#a06a36', soft); wash(x, [[-8, 4], [-9, -8], [-1, -15], [9, -13], [13, -6], [23, -3], [23, 3], [11, 6], [2, 8]], tan, soft); wash(x, [[11, -3], [23, -3], [23, 3], [11, 6], [6, 3]], cream, { ...soft, under: false, rim: 0.2 }); wash(x, [[1, -13], [6, -23], [10, -20], [12, -14], [8, -11]], tan, soft); x.fillStyle = '#2b1f1c'; x.beginPath(); x.ellipse(23, -2.4, 2.4, 1.9, 0, 0, 7); x.fill(); }),
      curl: part(64, 34, 32, 26, x => { wash(x, ell(0, -8, 26, 13, 14), tan, soft); wash(x, ell(14, -5, 11, 8, 10), tan, soft); wash(x, ell(21, -3, 6, 4, 8), cream, soft); wash(x, [[8, -11], [7, -19], [15, -12]], '#a06a36', soft); ink(x, [[13, -7], [17, -6]], 1.3, 0.9); ink(x, [[-24, -4], [-10, 1], [8, 1]], 5, 0.8, '#a06a36'); }) },
    putu: { col: white, dark: ginger, scale: 0.72, leg: 4.6, long: 19, tail: 5, name: 'Putu',
      body: part(70, 40, 35, 20, x => { wash(x, [[-24, -5], [-10, -10], [8, -8], [21, -11], [26, -3], [21, 8], [4, 7], [-14, 7], [-26, 6]], white, soft); wash(x, ell(-9, -4, 11, 7, 9), ginger, { ...soft, under: false }); wash(x, ell(12, -5, 6, 4, 8), '#5a4b44', { ...soft, under: false }); }),
      head: part(46, 44, 16, 26, x => { wash(x, [[-7, -9], [-6, -23], [2, -14]], ginger, soft); wash(x, [[6, -14], [12, -23], [14, -9]], white, soft); wash(x, ell(4, -4, 13, 11.500, 12), white, soft); wash(x, [[-8, -8], [-2, -15], [5, -14], [3, -6], [-5, -2]], ginger, { ...soft, under: false, rim: 0.2 }); x.fillStyle = '#d9776c'; x.beginPath(); x.ellipse(15, -2, 1.8, 1.3, 0, 0, 7); x.fill(); x.strokeStyle = 'rgba(74,59,50,.6)'; x.lineWidth = 0.7; for (const q of [-1, 1.5, 4]) { x.beginPath(); x.moveTo(12, 0); x.lineTo(23, q - 1); x.stroke(); } }),
      curl: part(64, 34, 32, 26, x => { wash(x, ell(0, -8, 24, 12, 14), white, soft); wash(x, ell(-6, -10, 12, 8, 10), ginger, { ...soft, under: false }); wash(x, ell(14, -7, 9, 8, 10), white, soft); wash(x, [[7, -12], [8, -20], [14, -14]], ginger, soft); wash(x, [[15, -14], [20, -19], [21, -10]], white, soft); ink(x, [[14, -6], [18, -6]], 1.2, 0.9); ink(x, [[-22, -4], [-6, 2], [12, 0]], 5, 0.8, ginger); }) },
    soshi: { col: '#f6f1e6', dark: '#d9d0c2', scale: 0.92, leg: 4.6, long: 24, tail: 5.6, name: 'Soshi',
      body: part(70, 40, 35, 20, x => { wash(x, [[-25, -6], [-14, -10], [6, -10], [22, -13], [27, -4], [22, 9], [8, 6], [-12, 5], [-24, 8], [-28, 1]], '#f6f1e6', soft); for (const [a, b, r, q] of [[-17, -3, 7, 5], [1, -5, 5.5, 3.8], [12, 1, 3.4, 2.8], [-5, 3, 2.6, 2]]) wash(x, ell(a, b, r, q, 10), '#38323a', { ...soft, under: false, amt: 0.1 }); }),
      head: part(46, 44, 16, 26, x => { wash(x, [[-6, -8], [-9, -21], [1, -14]], '#38323a', soft); wash(x, [[-8, 4], [-9, -8], [-1, -15], [9, -13], [13, -6], [23, -3], [23, 3], [11, 6], [2, 8]], '#f6f1e6', soft); wash(x, [[-9, -7], [-2, -14], [3, -12], [2, -5], [-5, -2]], '#38323a', { ...soft, under: false, rim: 0.2 }); wash(x, [[1, -13], [6, -23], [10, -20], [12, -14], [8, -11]], '#f6f1e6', soft); wash(x, ell(11, 1, 3.4, 2.2, 8), '#ef9a92', { a: 0.4, under: false, rim: 0, blooms: 0, depth: 1 }); x.fillStyle = '#2b1f1c'; x.beginPath(); x.ellipse(23, -2.4, 2.4, 1.9, 0, 0, 7); x.fill(); ink(x, [[-7, 3], [-1, 7], [5, 8]], 3, 0.95, '#c8402f'); x.fillStyle = '#e0b04a'; x.beginPath(); x.arc(2, 10, 2.2, 0, 7); x.fill(); }),
      curl: part(64, 34, 32, 26, x => { wash(x, ell(0, -8, 26, 13, 14), '#f6f1e6', soft); for (const [a, b, r, q] of [[-12, -11, 8, 5], [0, -5, 4, 3], [-20, -3, 3, 2.4]]) wash(x, ell(a, b, r, q, 10), '#38323a', { ...soft, under: false, amt: 0.1 }); wash(x, ell(14, -5, 11, 8, 10), '#f6f1e6', soft); wash(x, ell(21, -3, 6, 4, 8), '#fbf7ee', soft); wash(x, [[8, -11], [7, -19], [15, -12]], '#38323a', soft); ink(x, [[13, -7], [17, -6]], 1.3, 0.9); ink(x, [[6, -1], [9, 1]], 3, 0.9, '#c8402f'); ink(x, [[-24, -4], [-10, 1], [8, 1]], 5, 0.8, '#d9d0c2'); }) },
  };
}
// Where Putu likes to sit: roofs, a wall, a step, the top of the straw.
const PERCH = [[AT.doctor - 82, G - 266], [AT.mashi - 112, G - 171], [AT.mashi + 112, G - 171], [AT.lock + 88, G - 240], [1630, G - 104], [AT.lock - 96, G - 11], [AT.master - 112, G - 13], [224, G - 104]];
const quick = new URLSearchParams(location.search).get('pets') === '1', wait = (a, b) => (quick ? 1.5 : a + Math.random() * (b - a));
export const fox = { who: 'fox', act: true, on: false, x: 0, y: 0, dir: 1, ph: 'walk', step: 0, t: 0, v: 0, hi: 0, tag: 0 };
export const pets = ['bhulu', 'putu', 'soshi'].map((who, i) => ({ who, on: false, next: i ? wait(22, 70) : wait(14, 50), x: 0, y: 0, dir: 1, ph: 'walk', step: 0, t: 0, v: 0, hi: 0, tag: 0 }));

// At night the lane is theirs: they sleep under one lamp, get up, and go and sleep under another.
const homes = [[58, G + 72], [108, G + 62], [196, G + 76]]; // how far from the lamp, and how near to us
function linger(p, n, dt, w) {
  const i = p.who === 'putu', [far, near] = homes[n];
  if (!p.on) { p.next = (p.next || 0) - dt; if (p.next > 0 && !w.fresh) return; const x = w.lamp + far; if (!w.fresh && x > w.cam - 40 && x < w.cam + w.vw + 40) Object.assign(p, { x: w.cam + w.vw + 60, ph: 'walk', to: x }); else Object.assign(p, { x, ph: i ? 'sit' : 'sleep' }); return Object.assign(p, { on: true, y: near, dir: -1, v: 0, t: 0, out: false, stay: 14 + Math.random() * 20 }); }
  p.t += dt; let want = 0; if (p.ph === 'perch' || p.ph === 'follow') { p.ph = 'walk'; p.to = w.lamp + far; p.y = near; }
  if (p.ph === 'walk') { p.out = false; const d = p.to - p.x; p.dir = d < 0 ? -1 : 1; want = i ? 44 : 62; if (Math.abs(d) < 4) { p.ph = Math.random() < 0.6 ? 'sleep' : 'sit'; p.t = 0; p.stay = 12 + Math.random() * 22; } }
  else if (p.t > p.stay) { if (p.ph === 'sleep') { p.ph = 'sit'; p.t = 0; p.stay = 3; } else { p.ph = 'walk'; p.t = 0; for (let k = 0; k < 9; k++) { p.to = w.lamp + far - 70 + (Math.random() - 0.5) * 300; if (!pets.some(o => o !== p && o.on && Math.abs(p.to - (o.ph === 'walk' ? o.to : o.x)) < 80)) break; } } }
  p.v += (want - p.v) * Math.min(1, dt * 6); p.x += p.v * p.dir * dt; p.step += p.v * dt * (i ? 0.2 : 0.15);
}
// Bhulu knows everybody in Shiulipur. Anybody else is told so, all the way down the lane.
const say = (p, word, w) => { p.word = word; p.tag = 1; w.cry(p.who); };
function guard(p, dt, w) {
  const s = w.stranger, seen = s && s.x > w.cam + 10 && s.x < w.cam + w.vw - 10;
  if (!seen) { if (p.ph === 'guard') { p.ph = 'sit'; p.t = 0; p.stay = 4; p.v = 0; s && say(p, 'Hmph.', { cry() {} }); } return false; }
  if (!p.on) Object.assign(p, { on: true, x: s.dir > 0 ? w.cam - 60 : w.cam + w.vw + 60, y: G + 72, v: 0, out: false }); // he comes running from behind
  if (p.ph !== 'guard') { p.ph = 'guard'; p.t = 0; p.y = Math.max(p.y, G + 66); p.next = 0.5; }
  p.t += dt; const spot = s.x - s.dir * 84, d = spot - p.x, far = Math.abs(d) > 14; p.dir = far ? Math.sign(d) : Math.sign(s.x - p.x) || 1; p.v += ((far ? Math.min(230, 50 + Math.abs(d) * 2) : 0) - p.v) * Math.min(1, dt * 7); p.x += p.v * p.dir * dt; p.step += p.v * dt * 0.15;
  if (Math.abs(s.x - p.x) < 170 && (p.next -= dt) < 0) { p.next = 1.5 + Math.random() * 1.6; p.hi = 0.7; say(p, Math.random() < 0.7 ? 'Bhou! Bhou!' : 'Bhou!', w); s.v = 62; } // the stranger walks a little faster
  return true;
}
let mew = 9;
// w: { cam, vw, me: bicycle x, riding, night, rain, linger, lamp, fresh, stranger, cry(who) }
export function stepPets(dt, w) {
  fox.t += dt; fox.hi = Math.max(0, fox.hi - dt * 0.7); fox.tag = Math.max(0, fox.tag - dt * 0.5);
  const cat = pets[1]; if ((mew -= dt) < 0) { mew = 14 + Math.random() * 24; if (cat.on && !cat.act && cat.ph !== 'sleep' && cat.x > w.cam && cat.x < w.cam + w.vw) { cat.hi = 0.4; say(cat, ['Meow.', 'Meow?', 'Mrrow.'][Math.floor(Math.random() * 3)], w); } else mew = 4; }
  for (const p of pets) {
    p.hi = Math.max(0, p.hi - dt * 0.7); p.tag = Math.max(0, p.tag - dt * 0.5);
    if (p.act) { p.t += dt; continue; } if (p.who === 'bhulu' && guard(p, dt, w)) continue; if (w.linger) { linger(p, pets.indexOf(p), dt, w); continue; }
    if (!p.on) { p.next -= dt; if (p.next <= 0 && (w.rain < 0.3 || quick)) arrive(p, w); continue; }
    p.t += dt; const L = w.cam - 90, R = w.cam + w.vw + 90;
    if (p.ph === 'perch') { if (p.x < L - 60 || p.x > R + 900 || (p.t > p.stay && (p.x < L || p.x > R))) leave(p); continue; }
    let want = 0;
    if (p.ph === 'walk') { const d = p.to - p.x; p.dir = d < 0 ? -1 : 1; want = p.who === 'putu' ? 46 : 78; if (Math.abs(d) < 4) { if (p.out) { leave(p); continue; } p.ph = Math.random() < 0.3 || w.night ? 'sleep' : 'sit'; p.t = 0; p.stay = 6 + Math.random() * 7; } }
    else if (p.ph === 'follow') { const d = w.me + p.side - p.x; p.dir = d < -6 ? -1 : 1; want = Math.abs(d) < 8 ? 0 : Math.min(290, Math.abs(d) * 2.4); if (p.t > p.stay) { p.ph = 'sit'; p.t = 0; p.stay = 5; } }
    else if (p.t > p.stay) { p.ph = 'walk'; p.out = true; p.to = Math.random() < 0.5 ? L - 20 : R + 20; }
    p.v += (want - p.v) * Math.min(1, dt * 6); p.x += p.v * p.dir * dt; p.step += p.v * dt * (p.who === 'putu' ? 0.2 : 0.15);
    if (p.ph !== 'follow' && (p.x < L - 40 || p.x > R + 40)) leave(p);
  }
  sidestep(dt);
}
// Two animals on the same path step around each other, and never lie down on the same spot.
function sidestep(dt) {
  for (const p of pets) {
    let to = 0; if (p.on && !p.act) for (const o of pets) if (o !== p && o.on && !o.act) {
      const dx = o.x - p.x, dy = p.y - o.y, close = Math.abs(dx); if (close > 130 || Math.abs(dy) > 17) continue;
      const cat = p.who === 'putu' ? p : o.who === 'putu' ? o : null; if (cat) { if (!cat.met) cat.met = { ok: around(), t: 4 }; if (!cat.met.ok) { if (close < 46) cat.thin = 1; continue; } }
      const front = dy > 0 || (!dy && pets.indexOf(p) > pets.indexOf(o)); if (p.v > 4 || o.v > 4) to = (front ? 1 : -1) * (20 - Math.abs(dy)) * (p.v > 4 && o.v > 4 ? 0.6 : p.v > 4 ? 1 : 0);
      else if (close < 58 && front && ['sit', 'sleep'].includes(p.ph)) Object.assign(p, { ph: 'walk', t: 0, out: false, to: p.x + (dx > 0 ? -1 : 1) * (72 - close) });
    }
    p.off = (p.off || 0) + Math.max(-dt * 34, Math.min(dt * 34, to - (p.off || 0))); if (p.met && (p.met.t -= dt) < 0) p.met = null; p.thin = Math.max(0, (p.thin || 0) - dt * 1.4);
  }
}
function leave(p) { p.on = false; p.next = wait(35, 110); }
function arrive(p, w) {
  const left = Math.random() < 0.5; Object.assign(p, { on: true, t: 0, out: false, v: 0, stay: 8, ph: 'walk', dir: left ? 1 : -1 });
  if (p.who === 'putu') {
    const spot = PERCH.filter(([x]) => x > w.cam + w.vw + 40 && x < w.cam + w.vw + 800); // never pops up in plain sight
    if (w.riding && spot.length) { const s = spot[Math.floor(Math.random() * spot.length)]; return Object.assign(p, { ph: 'perch', x: s[0], y: s[1], dir: -1, stay: 25 }); }
    p.y = G + 36;
  } else { p.y = G + 66; if (w.riding && Math.random() < 0.55) return Object.assign(p, { ph: 'follow', side: (o => o ? (o.side > 0 ? -108 : 128) : Math.random() < 0.5 ? -108 : 128)(pets.find(o => o !== p && o.on && o.ph === 'follow')), x: w.cam - 70, dir: 1, stay: 9 + Math.random() * 8 }); }
  p.x = left ? w.cam - 70 : w.cam + w.vw + 70; for (let i = 0; i < 9; i++) { p.to = w.cam + w.vw * (0.25 + Math.random() * 0.6); if (Math.abs(p.to - w.me) > 95 && !pets.some(o => o !== p && o.on && Math.abs(p.to - (o.to ?? o.x)) < 90)) break; }
}
export function petAt(x, y) { const p = [...pets, fox].find(q => q.on && Math.hypot(x - q.x, y - q.y - (q.off || 0) + 24) < 40); if (p) { p.hi = 1; p.tag = 1; p.word = ''; if (p.ph === 'sleep') { p.ph = 'sit'; p.t = 0; } } return p; }

export function drawPets(c, t) {
  t = beat(t);
  for (const p of [fox, ...pets].sort((a, b) => a.y + (a.off || 0) - b.y - (b.off || 0))) { // whoever is nearer to us is painted last
    if (!p.on || !P) continue; const f = P[p.who], cat = p.who === 'putu', sit = p.ph === 'sit' || p.ph === 'perch', go = Math.min(1, p.v / 40), hop = p.hi > 0 ? Math.abs(Math.sin(p.hi * 9)) * 5 * p.hi : 0;
    c.save(); c.translate(p.x, p.y + (p.off || 0)); const seen = 1 - (p.thin || 0) * 0.5; c.globalAlpha = seen; c.fillStyle = 'rgba(66,44,70,.2)'; if (p.ph !== 'perch') { c.beginPath(); c.ellipse(0, 1, 28 * f.scale, 4 * f.scale, 0, 0, 7); c.fill(); }
    if (p.tag > 0) { c.globalAlpha = Math.min(1, p.tag * 3); c.font = '15px Rozha,Georgia,serif'; c.textAlign = 'center'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = '#fbf5e6'; c.fillStyle = '#a8432f'; const y = -74 * f.scale - (1 - p.tag) * 8; c.strokeText(p.word || f.name, 0, y); c.fillText(p.word || f.name, 0, y); c.globalAlpha = seen; }
    c.scale(p.dir * f.scale, f.scale); c.translate(0, -hop); c.lineCap = c.lineJoin = 'round';
    if (p.ph === 'sleep') { const b = 1 + Math.sin(t * 1.6) * 0.025; c.save(); c.scale(1, b); c.drawImage(f.curl.c, -32, -26, 64, 34); c.restore(); c.restore(); continue; }
    const legs = (pts, w, col) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.strokeStyle = 'rgba(74,48,34,.45)'; c.lineWidth = w + 1.4; c.stroke(); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
    const wag = Math.sin(t * (cat ? 1.8 : 7 + p.hi * 9)) * (cat ? 5 : 3 + p.hi * 5), bob = Math.abs(Math.sin(p.step)) * 2 * go;
    const tail = (x, y) => { if (p.who === 'fox') { const run = Math.min(1, p.v / 200), tx = x - 30, ty = y + 10 - run * 14 + wag; c.beginPath(); c.moveTo(x + 4, y + 2); c.quadraticCurveTo(x - 14, y + 4 - run * 8, tx, ty); c.strokeStyle = 'rgba(74,48,34,.45)'; c.lineWidth = f.tail + 1.4; c.stroke(); c.strokeStyle = f.col; c.lineWidth = f.tail; c.stroke(); c.beginPath(); c.moveTo(tx + 5, ty - 1); c.lineTo(tx - 2, ty); c.strokeStyle = '#f6ead2'; c.lineWidth = f.tail - 1; c.stroke(); return; } c.beginPath(); c.moveTo(x, y); if (cat) c.bezierCurveTo(x - 16, y - 2, x - 14, y - 26, x - 20 + wag, y - 32); else c.bezierCurveTo(x - 14, y - 8, x - 12 + wag, y - 28, x + 2 + wag, y - 20); c.strokeStyle = 'rgba(74,48,34,.45)'; c.lineWidth = f.tail + 1.4; c.stroke(); c.strokeStyle = cat ? f.dark : f.col; c.lineWidth = f.tail; c.stroke(); };
    let hx, hy;
    if (sit) {
      tail(-15, -7); legs([[9, -26], [11, -1], [15, -1]], f.leg, cat ? '#e2d8c6' : f.dark);
      put(c, f.body, -1, -21, -0.82, 0.9); legs([[-13, -10], [-3, -3], [5, -2]], f.leg + 5, f.col); legs([[13, -24], [14, -1], [18, -1]], f.leg, f.col); hx = 15; hy = -45;
    } else {
      const y = -f.long - 6 - bob, leg = (x, ph, col) => { const s = Math.sin(p.step + ph) * 11 * go, up = Math.max(0, Math.cos(p.step + ph)) * 6 * go; legs([[x, y + 4], [x + s * 0.3 - 2, y + 4 + f.long / 2], [x + s, -2 - up]], f.leg, col); };
      tail(-25, y - 3); leg(-17, Math.PI, cat ? '#ddd2bf' : f.dark); leg(16, 0, cat ? '#ddd2bf' : f.dark); put(c, f.body, 0, y, Math.sin(p.step * 2) * 0.02 * go); leg(-20, 0.3, f.col); leg(19, Math.PI + 0.3, f.col); hx = 25; hy = y - 11;
    }
    const nod = Math.sin(t * 0.9 + (cat ? 2 : 0)) * 0.07 - p.hi * 0.16; put(c, f.head, hx, hy, nod);
    c.translate(hx, hy); c.rotate(nod); const shut = t % 3.9 < 0.14; c.strokeStyle = c.fillStyle = '#2b1f1c'; c.lineWidth = 1.2;
    if (shut || p.hi > 0.5) { c.beginPath(); c.arc(9, -5, 2, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else { c.beginPath(); c.ellipse(9, -5, cat ? 1.7 : 1.6, 2, 0, 0, 7); c.fill(); }
    if (p.who === 'soshi') { c.strokeStyle = '#2b1f1c'; c.lineWidth = 0.9; for (const [a, b] of [[7.4, 5.4], [8.8, 8], [10.4, 10.6]]) { c.beginPath(); c.moveTo(a, -6.8); c.lineTo(b, -9.2); c.stroke(); } } // eyelashes
    if (!cat && p.who !== 'fox' && (p.hi > 0 || p.ph === 'follow')) { c.fillStyle = '#d8685e'; c.beginPath(); c.ellipse(17, 6 + Math.sin(t * 9), 2.4, 4, 0.2, 0, 7); c.fill(); }
    c.restore();
  }
}
// two green sparks in the dark
export function petEyes(c, cam, dark) {
  const p = pets[1]; if (!p.on || dark < 0.6 || p.ph === 'sleep') return; const x = p.x - cam + p.dir * (p.ph === 'walk' ? 25 : 15) * 0.72 + p.dir * 6, y = p.y - (p.ph === 'walk' ? 41 : 50) * 0.72;
  c.fillStyle = 'rgba(206,240,120,.28)'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); c.fillStyle = '#e6f7a0'; c.beginPath(); c.arc(x, y, 1.5, 0, 7); c.fill();
}

/* ---------- crows: grey-necked house crows, gone before the bicycle arrives ---------- */
const SPOTS = [[690, G + 74], [724, G + 62], [756, G + 80], [AT.doctor + 84, G - 288], [AT.doctor - 92, G - 288], [1628, G - 109], [AT.tea + 48, G - 188], [AT.tea + 96, G - 187], [BAJAR + 54, G - 180], [BAJAR - 150, G - 180], [3490, G + 68], [3522, G + 78], [4054, G - 82], [4130, G - 86], [AT.lock - 40, G - 271], [AT.lock + 12, G - 270], [4360, G + 72]];
let C = null;
export function buildCrow() {
  reseed(83); C = part(46, 34, 20, 26, x => {
    wash(x, [[-9, -9], [-19, -4], [-18, -1], [-6, -3]], '#2c2d38', soft); wash(x, [[-11, -9], [-3, -14], [6, -14], [9, -8], [4, -3], [-6, -3]], '#32333f', soft);
    wash(x, ell(7, -15, 5, 5.500, 9), '#8b8790', { ...soft, rim: 0.2 }); wash(x, ell(10, -20, 5, 4.400, 10), '#2c2d38', soft); wash(x, [[14, -22], [21, -18.500], [14, -17.500]], '#24242c', { ...soft, blooms: 0 }); wash(x, [[-11, -9], [0, -12], [4, -8], [-5, -5]], '#23242e', { ...soft, under: false, blooms: 1 });
    x.fillStyle = '#f4ecdd'; x.beginPath(); x.arc(11.5, -21, 1, 0, 7); x.fill();
  });
}
// two of them lose their scarecrow and its fence when the brick house begins
export const newPerch = () => { [[3866, G + 72], [3894, G + 82]].forEach(([x, y], i) => { const k = crows[12 + i]; if (k.x0 !== x) Object.assign(k, { x0: x, y0: y, x, y }); }); };
const crows = SPOTS.map(([x, y], i) => ({ x0: x, y0: y, x, y, on: Math.random() < 0.6, fly: 0, dir: Math.random() < 0.5 ? 1 : -1, ph: i * 1.9, back: 0, vx: 0, vy: 0 }));
// scare(x, y, r): returns how many took off
export function scare(x, y, r) {
  let n = 0; for (const k of crows) if (k.on && !k.fly && !k.wait && Math.hypot(k.x - x, k.y - y) < r) { k.wait = 0.01 + Math.random() * 0.35; k.dir = Math.random() < 0.75 ? 1 : -1; n++; } return n;
}
export function stepCrows(dt, w) {
  for (const k of crows) {
    if (!k.on) { k.back -= dt; if (k.back <= 0) { k.back = 25 + Math.random() * 30; const away = k.x0 < w.cam - 80 || k.x0 > w.cam + w.vw + 80; if (away && !w.night && w.rain < 0.3 && Math.random() < 0.6) Object.assign(k, { on: true, fly: 0, wait: 0, x: k.x0, y: k.y0 }); } continue; }
    if (w.night && !k.fly && (k.x < w.cam - 60 || k.x > w.cam + w.vw + 60)) { k.on = false; continue; } // off to roost
    if (k.wait) { k.wait -= dt; if (k.wait <= 0) Object.assign(k, { wait: 0, fly: 0.01, vx: k.dir * (120 + Math.random() * 60), vy: -90 - Math.random() * 60 }); }
    if (k.fly) { k.fly += dt; k.vy -= dt * 26; k.x += k.vx * dt; k.y += k.vy * dt; if (k.y < 40 || k.fly > 6) { k.on = false; k.fly = 0; k.back = 20 + Math.random() * 25; } }
  }
}
export function drawCrows(c, t, L, R) {
  if (!C) return;
  for (const k of crows) {
    if (!k.on || k.x < L - 40 || k.x > R + 40) continue; c.save(); c.translate(k.x, k.y); c.scale(k.dir, 1); c.lineCap = 'round';
    if (!k.fly) {
      const q = (t * 0.23 + k.ph) % 1, peck = k.y0 > G && q < 0.3 ? Math.max(0, Math.sin(q * 42)) : 0, hop = q > 0.8 && q < 0.86 ? Math.sin((q - 0.8) * 52) * 5 : 0;
      c.strokeStyle = '#2a2a32'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-1, -4 - hop); c.lineTo(-1, -hop); c.moveTo(3, -4 - hop); c.lineTo(3, -hop); c.stroke(); c.translate(1, -hop); if (q > 0.45 && q < 0.6) c.rotate(-0.12); c.translate(0, -3); c.rotate(peck * 0.65); c.drawImage(C.c, -20, -23, 46, 34);
    } else {
      const f = Math.sin(k.fly * 17), wing = (s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(-6, -8); c.quadraticCurveTo(-8 * s - 4, -12 - f * 22, -19, -9 - f * 27); c.quadraticCurveTo(-2, -10 - f * 14, 7, -8); c.fill(); };
      c.rotate(-0.25); c.translate(0, 4); wing(1, '#4b4c5a'); c.drawImage(C.c, -20, -26, 46, 34); c.translate(3, 1); wing(-1, '#2a2b36');
    }
    c.restore();
  }
}
