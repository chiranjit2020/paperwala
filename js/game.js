import { W, H, G, AT, POND, PUMP, LAMP, GOAT, HOUSES, PLANTS, SPRITES, CLOTHS, SEASON, cloth, clump, rng, reseed, rgba, grain, wash, ell, paintSky, paintFar, paintLane, goat } from './paint.js';
import { buildPeople, rider, neighbour, sitter, onFoot, BENCH, SEAT } from './people.js';
import { DAYS, QUIET, QUIET_PAPER, FIRST_PAPER, CLASSIFIEDS, TEA_OFFERS, BENCH_TALK } from './content.js';
import { makePuzzle, mount } from './puzzle.js';
import { requestHint, between, setup } from './earn.js';
import { WORDS, WRONG, RIGHT } from './words.js';
import { sky, hour, refresh, useMyPlace } from './weather.js';
import { edge, paper } from './edges.js';
import { today } from './news.js';
import { audio, tone, bell, thud, bleat, plop, rustle, tap, pour, smash, knock, rainSound, ambient } from './sound.js';

const $ = id => document.getElementById(id), cv = $('scene'), ctx = cv.getContext('2d', { alpha: false });
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, DPR = () => Math.min(devicePixelRatio || 1, 2);
const pad = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mix = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), buzz = n => { try { navigator.vibrate?.(n); } catch {} };

/* ---------- save ---------- */
const KEY = 'paperwala.v1';
let save = { done: 0, last: '', paper: FIRST_PAPER, sound: true };
try { save = { ...save, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
const keep = () => { if (!test) try { localStorage.setItem(KEY, JSON.stringify(save)); } catch {} };
// ?day=4 previews any day without touching the save
const test = Math.max(0, parseInt(new URLSearchParams(location.search).get('day')) || 0);
if (test) { const o = DAYS[test - 2]?.talk.flatMap(t => t.o || []).find(o => o.h); save = { ...save, done: test - 1, last: '', paper: test === 1 ? FIRST_PAPER : o || QUIET_PAPER }; }
save.words ||= {};
if (test) save.words = Object.fromEntries(Array.from({ length: Math.min(test - 1, WORDS.length) }, (_, i) => [i, 1]));
audio.on = save.sound;
const opened = key(new Date()), finished = () => save.last === key(new Date());
let day = save.done + (finished() ? 0 : 1);

/* ---------- painted sprites ---------- */
let s = 1, vw = W, cam = 0, L = null, S = null;
const FAR_Y = 350, LANE_Y = 285;
function sprite(w, h, q, paint) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q);
  const x = c.getContext('2d'); x.scale(q, q); paint(x); grain(x, c.width, c.height); return { c, w, h };
}
function build() {
  const q = Math.min(s * DPR(), 1.5), at = (y, fn) => c => { c.translate(0, -y); fn(c); };
  L = { far: sprite(1760, 290, q, at(FAR_Y, paintFar)), lane: sprite(W, H - LANE_Y, q, at(LANE_Y, c => paintLane(c, day))) };
  reseed(17); S = {};
  for (const k in SPRITES) S[k] = sprite(...SPRITES[k].slice(0, 2), q, SPRITES[k][2]);
  S.cloth = CLOTHS.map(k => sprite(k[1] + 8, k[2] + 8, 2, c => { c.translate(4, 1); cloth(c, k); }));
  S.goat = sprite(110, 90, 2, c => goat(c, 48, 84)); S.goatZ = sprite(120, 84, 2, c => goat(c, 54, 78, true)); S.clump = sprite(290, 160, 1, clump);
  S.sun = sprite(120, 120, 2, c => wash(c, ell(60, 60, 34, 34, 20), '#f2904a', { under: false, a: 0.85, blooms: 3, rim: 0.25, amt: 0.05 }));
  const paintedSky = (stops, clouds) => { const c = document.createElement('canvas'); c.width = 560; c.height = 480; paintSky(c.getContext('2d'), 560, 480, stops, clouds); return c; };
  S.sky = {
    night: paintedSky(['#3d4d78', '#566892', '#7c86a8', '#a197a8'], ['#4b5b88', '#6a789c', '#36456e']),
    dawn: paintedSky(['#8fb0c6', '#c4cbcf', '#f2d3b0', '#f5ab7c'], ['#f7dcc0', '#e9a894', '#a8bfd0']),
    day: paintedSky(['#8fc0d2', '#b4d6da', '#dfe9dc', '#f5e8c8'], ['#f8f4e8', '#a4cdd8', '#fbf6ea']),
    dusk: paintedSky(['#7d86b4', '#c295ac', '#ee9f7c', '#f7bd72'], ['#e58a7c', '#f4c49a', '#8a7fae']),
    grey: paintedSky(['#93a1ac', '#aab4ba', '#c3c8c6', '#d6d2c6'], ['#7f8d9a', '#c9cdcb', '#96a2ab']),
  };
  buildPeople();
}
function size() {
  const d = DPR(); cv.width = innerWidth * d; cv.height = innerHeight * d;
  const old = s; s = Math.max(innerHeight / H, innerWidth / W); vw = innerWidth / s;
  if (!L || Math.abs(old - s) > 0.15) build();
  if (bub) place();
}

/* ---------- light: device clock, real sunrise and sunset ---------- */
const TINT = { night: ['#5a6aa4', 0.62, 1], dawn: ['#a9aecb', 0.26, 0.45], day: ['#ffffff', 0, 0], dusk: ['#eba486', 0.34, 0.5] };
let env = null, rideShift = 0;
function light() {
  let h = hour() + rideShift; const r = sky.sunrise, z = sky.sunset;
  const K = [[-9, 'night'], [r - 1.4, 'night'], [r, 'dawn'], [r + 1.7, 'day'], [z - 1.7, 'day'], [z, 'dusk'], [z + 1.2, 'night'], [40, 'night']];
  const i = K.findIndex(k => h < k[0]), a = K[i - 1], b = K[i], k = clamp((h - a[0]) / (b[0] - a[0])), A = TINT[a[1]], B = TINT[b[1]];
  const p = (h - r) / (z - r);
  env = { a: a[1], b: b[1], k, tints: [[A[0], A[1] * (1 - k)], [B[0], B[1] * k]], dark: mix(A[2], B[2], k), sun: p > -0.06 && p < 1.06 ? p : null, h };
  document.body.classList.toggle('night', env.dark > 0.62);
}

/* ---------- live state ---------- */
const me = { x: 130, v: 0, roll: 0, pedal: 0.6, papers: 5, stop: 1, toss: 0, ring: 0, wave: 0, look: 0, umb: 0, read: 0 };
const folk = HOUSES.map(() => ({ k: 0, to: 0, greet: 0 })), throws = [], bits = [], rings = [];
let tea = null, teaCam = 0, haruGo = 0, goatWalk = false, plate = ''; const benchGreet = [0, 0, 0];
let mode = 'idle', target = 0, goatAt = false, goatHop = 0, curtain = 0, gust = 0, lampOn = true, scatter = 0, flash = 0, talkEnd = 0, clock = 0;
const Z = rng(5), birds = Array.from({ length: 5 }, (_, i) => ({ x: Z() * 900, y: 170 + Z() * 90, p: i * 1.3 })), drops = Array.from({ length: 110 }, () => [Z(), Z(), Z()]);
const stars = Array.from({ length: 46 }, () => [Z(), Z() * 380, 0.7 + Z() * 1.3, Z() * 6]), flies = Array.from({ length: 26 }, () => [Z() * W, G - 90 + Z() * 150, Z() * 6]);
function puff(kind, x, y, n, spread = 20) {
  for (let i = 0; i < n && bits.length < 90; i++) bits.push({ kind, x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread * 0.4, vx: (Math.random() - 0.5) * 40 + (kind === 'leaf' ? -20 : 0), vy: kind === 'dust' ? -14 - Math.random() * 18 : kind === 'steam' ? -40 : 12 + Math.random() * 24, r: Math.random() * 6, age: 0, life: kind === 'leaf' ? 3 : 0.9 });
}
const wind = () => sky.wind * (0.8 + 0.2 * Math.sin(clock * 0.37)) + gust;

function frame() {
  const t = calm ? 0 : clock, c = ctx, d = DPR() * s; c.setTransform(d, 0, 0, d, 0, 0); c.globalAlpha = 1;
  const paintSkyIn = (k, a) => { if (a > 0.01) { c.globalAlpha = a; c.drawImage(S.sky[k], 0, 0, vw, G + 40); } };
  paintSkyIn(env.a, 1); paintSkyIn(env.b, env.k); paintSkyIn('grey', clamp(sky.cloud - 0.15) * 0.9 * (1 - env.dark * 0.55)); c.globalAlpha = 1;
  const clear = 1 - sky.cloud * 0.85;
  if (env.dark > 0.55) { // stars and moon
    const a = clamp((env.dark - 0.55) * 2.6) * clear;
    c.fillStyle = '#fff6dc'; for (const [x, y, r, p] of stars) { c.globalAlpha = a * (0.55 + 0.45 * Math.sin(t * 1.3 + p)); c.beginPath(); c.arc(x * vw, y, r, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  let sx = 0, sy = 0;
  if (env.sun !== null) {
    sx = vw * mix(0.8, 0.22, env.sun); sy = 418 - Math.sin(clamp(env.sun) * Math.PI) * 168; const a = 0.25 + clear * 0.75, g = c.createRadialGradient(sx, sy, 10, sx, sy, 190);
    g.addColorStop(0, `rgba(255,214,140,${0.6 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(sx - 190, sy - 190, 380, 380); c.globalAlpha = clamp(1.15 - sky.cloud - sky.rain) * mix(1, 0.6, Math.sin(clamp(env.sun) * Math.PI)); c.drawImage(S.sun.c, sx - 60, sy - 60, 120, 120); c.globalAlpha = 1;
  }
  if (sky.rain < 0.2 && env.dark < 0.75) {
    c.strokeStyle = 'rgba(66,52,62,.65)'; c.lineWidth = 1.7; c.lineCap = 'round';
    for (const b of birds) { const x = (b.x + t * 15 + scatter * 160) % (vw + 100) - 50, y = b.y - scatter * 60 + Math.sin(t * 0.7 + b.p) * 6, gl = Math.sin(t * 0.8 + b.p) > 0.2 ? 1 : 0.25, f = Math.sin(t * 8 + b.p) * 4.5 * gl; c.beginPath(); c.moveTo(x - 10, y - f); c.quadraticCurveTo(x - 4, y - 4 - f * 0.4, x, y); c.quadraticCurveTo(x + 4, y - 4 - f * 0.4, x + 10, y - f); c.stroke(); }
  }
  const far = L.far, room = clamp(cam / Math.max(1, W - vw)); c.drawImage(far.c, -room * Math.max(0, far.w - vw), FAR_Y, Math.max(far.w, vw), far.h);
  const mist = Math.max(sky.fog, SEASON === 'winter' ? clamp(env.dark * 1.2) * 0.45 + 0.08 : 0); if (mist > 0.03) fog(t, mist * 0.75, G - 80);

  c.save(); c.translate(-cam, 0);
  const wd = calm ? 0 : wind();
  for (const p of PLANTS) { // plants lean from the root
    const q = S[p.sp], w = q.w * p.k, h = q.h * p.k; if (p.x + w / 2 < cam || p.x - w / 2 > cam + vw) continue;
    const lean = Math.sin(t * 1.1 + p.ph) * 0.012 * (0.5 + wd * 2.4) + wd * 0.02 + Math.sin(t * 15) * p.kick * 0.045;
    c.save(); c.translate(p.x, G - 6); c.transform(1, 0, -lean, 1, 0, 0); c.drawImage(q.c, -w / 2, -h, w, h); c.restore();
  }
  c.drawImage(L.lane.c, 0, LANE_Y, W, L.lane.h);
  // sarees on the line
  CLOTHS.forEach(([q], i) => { const im = S.cloth[i], n = 9; for (let r = 0; r < n; r++) { const k = r / n, dx = (Math.sin(t * (1.6 + wd * 2) - k * 2.4 + i) * 3 - 5 * wd) * k * (0.5 + wd * 2.4); c.drawImage(im.c, 0, im.c.height * k, im.c.width, im.c.height / n + 1, AT.mashi + q - 4 + dx, G - 237 + im.h * k, im.w, im.h / n + 0.6); } });
  // the curtain upstairs
  c.save(); c.beginPath(); c.rect(AT.lock + 13, G - 225, 26, 52); c.clip(); c.fillStyle = '#d9c7a2'; const cw = 24 - Math.sin(curtain * Math.PI) * 15; c.fillRect(AT.lock + 13, G - 225, cw + Math.sin(t) * 0.7, 54); c.strokeStyle = 'rgba(110,80,60,.4)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(AT.lock + 13 + cw * i / 4, G - 225); c.lineTo(AT.lock + 13 + cw * i / 4 + 1, G - 171); c.stroke(); } c.restore();
  // steam from the kettle
  for (let i = 0; i < 6; i++) { const a = (t * 0.14 + i / 6) % 1; c.fillStyle = `rgba(250,245,236,${0.4 * (1 - a) * Math.min(1, a * 6)})`; c.beginPath(); c.arc(AT.tea + 78 - wd * a * 60 + Math.sin(a * 6 + i) * 9 * a, G - 78 - a * 130, 5 + a * 19, 0, 7); c.fill(); }
  for (const r of rings) { c.strokeStyle = `rgba(250,250,244,${0.8 * (1 - r.a)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(r.x, r.y, 6 + r.a * 50, 2 + r.a * 10, 0, 0, 7); c.stroke(); }
  if (goatAt) { const b = 1 + Math.sin(t * 1.7) * 0.02; c.drawImage(S.goatZ.c, AT.lock + 20, G + 28 - 84 * b, 120, 84 * b); c.fillStyle = 'rgba(74,59,50,.7)'; c.font = '15px Vesper,serif'; const z = (t * 0.4) % 1; c.globalAlpha = 1 - z; c.fillText('z', AT.lock + 110 + z * 10, G - 46 - z * 22); c.globalAlpha = 1; }
  else if (goatWalk) { const j = Math.abs(Math.sin(me.roll * 1.5)) * 5 * clamp(me.v / 80) + Math.abs(Math.sin(goatHop * Math.PI * 2)) * 24 * goatHop; c.save(); c.translate(Math.min(AT.lock + 80 + (me.x - AT.lock + 46) * 0.9, W - 40), G + 40 - j); c.rotate(Math.sin(me.roll * 1.5) * 0.04); c.drawImage(S.goat.c, -48, -84, 110, 90); c.restore(); }
  else if (day >= 5) { const j = Math.abs(Math.sin(goatHop * Math.PI * 2)) * 24 * goatHop; c.save(); c.translate(GOAT, G + 34 - j); c.rotate(Math.sin(t * 0.9) * 0.012 - goatHop * 0.12); c.drawImage(S.goat.c, -48, -84, 110, 90); c.restore(); }
  const talk = performance.now() < talkEnd ? 1 : 0;
  if (plate && me.x > AT.lock - 60 && !me.toss) { c.save(); c.translate(AT.lock + 28, G - 14); c.fillStyle = '#c9ced0'; c.strokeStyle = 'rgba(60,60,70,.7)'; c.lineWidth = 1.1; c.beginPath(); c.ellipse(0, 0, 21, 5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f2e3c0'; for (const z of [-10, 0, 10]) { c.beginPath(); c.ellipse(z, -4, 6, 4, 0.2, 0, 7); c.fill(); c.stroke(); } if (plate === 'note') { c.rotate(-0.15); c.fillStyle = '#fffaf0'; c.fillRect(20, -19, 22, 17); c.strokeRect(20, -19, 22, 17); c.beginPath(); c.moveTo(24, -13); c.lineTo(38, -13); c.moveTo(24, -8); c.lineTo(34, -8); c.stroke(); } c.restore(); }
  BENCH.forEach((b, i) => sitter(c, i, AT.tea + b.x, G + 12, t, { talk: bub?.w === i ? talk : 0, greet: benchGreet[i], blink: (t + i * 1.3) % 4.3 < 0.13 }));
  if (tea && (tea.sit > 0 || tea.y < 60)) walker(c, t);
  folk.forEach((f, i) => { if (f.k > 0) neighbour(c, i, HOUSES[i].x + mix(6, 90, f.k) - (i === 2 ? haruGo * 196 : 0), G + mix(2, 20, f.k) - (i === 2 && haruGo > 0 && haruGo < 1 ? Math.abs(Math.sin(haruGo * 20)) * 3 : 0), f.k, t, bub?.s === i && bub.w === undefined ? talk : 0, (t + i) % 3.7 < 0.13, f.greet); });
  for (const p of throws) { const e = Math.min(1, p.t), x = mix(p.a, p.b, e), y = mix(G - 62, G + 4, e) - Math.sin(e * Math.PI) * 62; c.save(); c.translate(x, y); c.rotate(e < 1 ? e * 11 : 0.06); c.scale(1, e < 1 ? 1 : 1 - Math.sin(clamp(p.t - 1, 0, 0.3) * 10.5) * 0.35); c.fillStyle = '#fbf4e2'; c.strokeStyle = 'rgba(74,59,50,.75)'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(-15, -4, 30, 8, 3); c.fill(); c.stroke(); c.fillStyle = '#c8402f'; c.fillRect(-1.5, -4, 3, 8); c.restore(); }
  rider(c, me.x, G + 106, { ...me, off: !!tea, move: clamp(me.v / 120), blink: t % 4.1 < 0.12 || (t % 4.1 > 0.3 && t % 4.1 < 0.38), wind: clamp(me.v / 150 + wd * 0.5, 0, 1.3) }, t);
  if (tea && !(tea.sit > 0 || tea.y < 60)) walker(c, t);
  for (const b of bits) { const a = 1 - b.age / b.life; if (b.kind === 'leaf') { c.save(); c.translate(b.x + Math.sin(b.age * 4 + b.r) * 10, b.y); c.rotate(b.age * 3 + b.r); c.fillStyle = rgba(b.r > 3 ? '#86a04e' : '#d9a23e', a); c.beginPath(); c.ellipse(0, 0, 6, 2.6, 0, 0, 7); c.fill(); c.restore(); } else { c.fillStyle = b.kind === 'dust' ? `rgba(214,150,108,${a * 0.42})` : `rgba(252,248,240,${a * 0.6})`; c.beginPath(); c.arc(b.x, b.y, 4 + b.age * 15, 0, 7); c.fill(); } }
  c.restore();
  // close grass sliding past
  for (let i = 0; i < 14; i++) { const x = i * 470 + 330 - cam * 1.45; if (x > -290 && x < vw) { c.save(); c.translate(x, H + 34); c.transform(1, 0, -(Math.sin(t * 1.3 + i) * 0.03 + wd * 0.05), 1, 0, 0); c.drawImage(S.clump.c, 0, -160, 290, 160); c.restore(); } }
  if (mist > 0.03) fog(t + 40, mist * 0.42, G + 30);
  if (sky.rain) { c.fillStyle = `rgba(96,116,138,${0.14 * sky.rain})`; c.fillRect(0, 0, vw, H); }
  c.globalCompositeOperation = 'multiply'; for (const [col, a] of env.tints) if (a > 0.01) { c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, vw, H); } c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
  if (env.sun !== null && clear > 0.4) { const g = c.createRadialGradient(sx, sy, 0, sx, sy, 520); g.addColorStop(0, `rgba(255,206,120,${0.2 * clear})`); g.addColorStop(1, 'rgba(255,206,120,0)'); c.fillStyle = g; c.fillRect(0, 0, vw, H); }
  if (env.dark > 0.55) {
    const a = clamp((env.dark - 0.55) * 2.6) * clear, x = vw * 0.8, y = 178, g = c.createRadialGradient(x, y, 8, x, y, 90); g.addColorStop(0, `rgba(255,240,200,${0.34 * a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(x - 90, y - 90, 180, 180);
    c.fillStyle = `rgba(255,244,214,${a})`; c.beginPath(); c.arc(x, y, 23, -1.25, 2.35); c.arc(x - 9, y - 4, 20.5, 2.05, -0.95, true); c.fill();
  }
  if (env.dark > 0.15) { const f = clamp(env.dark * 1.3) * (0.92 + Math.sin(t * 9) * 0.03); glow(AT.master - 70, G - 76, 80, f); glow(AT.tea - 40, G - 104, 120, f); glow(AT.tea + 78, G - 40, 50, f); glow(AT.lock + 26, G - 198, 62, f * (0.8 + curtain * 0.5)); glow(AT.doctor - 59, G - 200, 60, f * 0.8); glow(AT.mashi + 78, G - 60, 50, f * 0.6); if (day >= 2 && lampOn) glow(LAMP, G - 171, 130, f); glow(me.x + 48, G + 12, 60, f * 0.9); }
  if (env.dark > 0.5 && sky.rain < 0.2) for (const [x, y, p] of flies) { const a = Math.max(0, Math.sin(t * 1.4 + p * 3)) * (env.dark - 0.4), X = x - cam + Math.sin(t * 0.5 + p) * 26, Y = y + Math.cos(t * 0.7 + p) * 14; if (a > 0.05 && X > -10 && X < vw + 10) { c.fillStyle = `rgba(236,246,140,${a * 0.3})`; c.beginPath(); c.arc(X, Y, 8, 0, 7); c.fill(); c.fillStyle = `rgba(250,252,190,${a})`; c.beginPath(); c.arc(X, Y, 2, 0, 7); c.fill(); } }
  if (sky.rain) rain(t);
  if (flash > 0) { c.fillStyle = `rgba(236,238,255,${flash * 0.22})`; c.fillRect(0, 0, vw, H); }
}
const walker = (c, t) => onFoot(c, tea.x, G + tea.y, { ...tea, blink: t % 4.1 < 0.12 }, t);
function rain(t) {
  const n = Math.floor(drops.length * sky.rain), sl = 5 + sky.wind * 16; ctx.strokeStyle = 'rgba(238,244,248,.62)'; ctx.lineWidth = 1.3; ctx.beginPath();
  for (let i = 0; i < n; i++) { const [a, b, q] = drops[i], y = ((b + t * (1 + q * 0.5)) % 1) * (H + 60) - 30, x = (a * 1.3 * vw - y * sl / 40 + vw * 2) % (vw * 1.3); ctx.moveTo(x, y); ctx.lineTo(x - sl * 0.5, y + 15 + q * 9); } ctx.stroke();
  ctx.lineWidth = 1.1; for (let i = 0; i < n / 3; i++) { const [a, b, q] = drops[i], k = (t * 1.6 + q * 7 + b) % 1, j = Math.floor(t * 1.6 + q * 7 + b); ctx.strokeStyle = `rgba(244,248,250,${0.6 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(((a + j * 0.37) % 1) * vw, G + 52 + ((b + j * 0.61) % 1) * 130, 2 + k * 9, 0.8 + k * 2.6, 0, 0, 7); ctx.stroke(); }
}
function fog(t, a, y) {
  for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * (6 + sky.wind * 14)) % (vw + 700)) - 350, g = ctx.createRadialGradient(0, 0, 0, 0, 0, 330); g.addColorStop(0, `rgba(244,240,232,${a})`); g.addColorStop(1, 'rgba(244,240,232,0)'); ctx.save(); ctx.translate(x, y + (i % 2) * 34); ctx.scale(1, 0.24); ctx.fillStyle = g; ctx.fillRect(-330, -330, 660, 660); ctx.restore(); }
}
function glow(x, y, r, a) { x -= cam; if (x < -r || x > vw + r) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,206,112,${0.62 * a})`); g.addColorStop(0.4, `rgba(255,190,96,${0.24 * a})`); g.addColorStop(1, 'rgba(255,190,96,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); }

/* ---------- touch anything ---------- */
function bloom(x, y) { const b = document.createElement('i'); b.className = 'bloom'; b.style.left = x + 'px'; b.style.top = y + 'px'; document.body.append(b); setTimeout(() => b.remove(), 900); }
cv.addEventListener('pointerdown', e => {
  const x = e.clientX / s + cam, y = e.clientY / s, near = (a, b, r) => Math.hypot(x - a, y - b) < r; bloom(e.clientX, e.clientY);
  if (Math.abs(x - me.x) < 85 && y > G - 110 && y < G + 120) { me.ring = 1; bell(); buzz([12, 60, 12]); scatter = 1; return; }
  if (goatAt && near(AT.lock + 80, G - 8, 60)) { tone(300, 0.5, 0.03, 0, 'sine', 220); return; }
  if (!goatAt && day >= 5 && near(GOAT, G, 58)) { goatHop = 1; bleat(); buzz(10); return; }
  if (day >= 2 && near(LAMP, G - 171, 42)) { lampOn = !lampOn; tap(); return; }
  if (Math.abs(x - POND) < 110 && Math.abs(y - G - 14) < 30) { rings.push({ x, y: G + 14, a: 0 }, { x, y: G + 14, a: -0.25 }); plop(); return; }
  if (near(PUMP, G - 25, 48)) { puff('steam', PUMP - 26, G - 6, 8, 12); plop(); setTimeout(plop, 180); return; }
  { const i = BENCH.findIndex(b => near(AT.tea + b.x + b.face * 8, G - 45, 34) || near(AT.tea + b.x, G - 75, 26)); if (i >= 0) { benchGreet[i] = 1; buzz(8); if (i) tone(1250, 0.25, 0.03); else rustle(); return; } }
  if (near(AT.tea + 78, G - 50, 50)) { puff('steam', AT.tea + 78, G - 80, 12); tone(1500, 0.6, 0.02, 0, 'sine', 2300); return; }
  if (Math.abs(x - AT.mashi) < 110 && y > G - 250 && y < G - 170) { gust = 1; rustle(); return; }
  if (Math.abs(x - AT.lock) < 115 && y > G - 265 && y < G) { curtain = 1; thud(); buzz(10); return; }
  const i = folk.findIndex((f, j) => f.k > 0.9 && near(HOUSES[j].x + 90, G - 50, 60)); if (i >= 0) { folk[i].greet = 1; tap(); return; }
  const p = PLANTS.findLast(q => { const h = S[q.sp].h * q.k; return Math.abs(x - q.x) < 75 && y > G - h && y < G; });
  if (p) { p.kick = 1; scatter = 1; rustle(); buzz(8); puff('leaf', p.x, G - S[p.sp].h * p.k * 0.72, 9, 100); }
});
function soundIcon() {
  $('sound').setAttribute('aria-label', save.sound ? 'Turn sound off' : 'Turn sound on');
  $('sound').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/>${save.sound ? '<path d="M15.500 9.500a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10"/>' : '<path d="M16 10l4 4M20 10l-4 4"/>'}</svg>`;
}
$('sound').onclick = () => { audio.on = save.sound = !save.sound; soundIcon(); keep(); if (save.sound) bell(); rainSound(sky.rain); };

/* ---------- bubbles ---------- */
let bub = null, bubAt = 0;
function place() {
  const h = HOUSES[bub.s], who = bub.s < 4, b = $('bubble'), w = b.offsetWidth, x = ((bub.at ?? h.x + (who ? 90 : 0)) - cam) * s, left = clamp(x - w * (who ? 0.62 : 0.5), 16, innerWidth - w - 16);
  b.style.left = left + 'px'; b.style.bottom = Math.min(innerHeight - (G - (who ? 146 : h.roof + 4)) * s, innerHeight - b.offsetHeight - 70) + 'px';
  b.style.setProperty('--tail', clamp(x - left, 30, w - 30) + 'px'); edge(b);
}
function say(t, done) {
  bub = t; bubAt = performance.now(); if (t.goat) goatAt = true; if (t.s === 4) curtain = 1;
  const words = t.t.split(' '), b = $('bubble'); $('who').textContent = t.by ?? HOUSES[t.s].name;
  $('say').replaceChildren(...words.flatMap((w, i) => { const e = document.createElement('span'); e.textContent = w; e.style.animationDelay = i * 60 + 'ms'; return [e, ' ']; }));
  talkEnd = bubAt + words.length * 60 + 250; $('opts').style.animationDelay = Math.min(900, words.length * 40) + 'ms';
  $('opts').replaceChildren(); b.hidden = false; for (const e of [b, $('opts')]) { e.style.animationName = 'none'; void e.offsetWidth; e.style.animationName = ''; } tone(523, 0.35, 0.035); tone(659, 0.4, 0.03, 0.09);
  const close = cb => { b.onclick = null; b.classList.add('out'); setTimeout(() => { b.classList.remove('out'); b.hidden = true; bub = null; cb(); }, 170); };
  const add = (label, fn) => { const k = document.createElement('button'); k.className = 'btn quiet'; k.type = 'button'; k.textContent = label; k.onclick = e => { e.stopPropagation(); if (b.classList.contains('out')) return; tap(); buzz(8); fn(); }; $('opts').append(k); paper(k); };
  if (t.o) { b.onclick = null; for (const o of t.o) add(o.l, () => { if (o.next) return close(o.next); if (o.h) tomorrow = { h: o.h, b: o.b }; close(() => { act(o.act); say({ s: t.s, by: t.by, t: o.r, go: o.act === 'tea' ? 'Take a seat' : undefined }, o.act === 'tea' ? () => sitForTea(done) : done); }); }); }
  else { add(t.go || 'Ride on', () => close(done)); b.onclick = () => { if (performance.now() - bubAt > 450 && !b.classList.contains('out')) close(done); }; }
  place();
}

/* ---------- a word a day ---------- */
const wordNo = () => (day - 1) % WORDS.length;
function speak(w) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = 'en-IN'; u.rate = 0.85; speechSynthesis.speak(u); } catch {} }
// who: the bubble fields of the person asking
function quiz(i, who, lead, done) {
  const w = WORDS[i], r = rng(day * 91 + i), list = [[w.en, 1], [w.no[0], 0], [w.no[1], 0]].map(o => [r(), o]).sort((a, b) => a[0] - b[0]).map(o => o[1]);
  say({ ...who, t: lead(w.w), o: list.map(([l, ok]) => ({ l, next: () => {
    save.words[i] = Math.max(save.words[i] || 0, ok ? 2 : 1); keep(); if (ok) [659, 784, 1047].forEach((f, k) => tone(f, 0.6, 0.04, k * 0.09)); else tone(220, 0.4, 0.05, 0, 'triangle', 190);
    say({ ...who, t: `${ok ? RIGHT[day % RIGHT.length] : WRONG[day % WRONG.length]} ${w.w[0].toUpperCase() + w.w.slice(1)}: ${w.en}, ${w.bn}.`, go: 'I will remember' }, done);
  } })) }, done);
}
const teacher = done => quiz(wordNo(), { s: 0 }, w => `Now, today's word in the Patrika: "${w}". What does it mean?`, done);
function book() {
  const got = Object.keys(save.words).map(Number).filter(i => WORDS[i]).sort((a, b) => b - a);
  $('bcount').textContent = got.length ? `${got.length} ${got.length === 1 ? 'word' : 'words'} so far. Tap one to hear it.` : 'Empty for now. Mastermoshai will give you the first word on your round.';
  $('blist').replaceChildren(...got.map(i => { const w = WORDS[i], li = document.createElement('li'), b = document.createElement('button'), put = (n, t, k) => { const e = document.createElement(n); e.textContent = t; if (k) e.lang = k; b.append(e, ' '); };
    b.type = 'button'; b.onclick = () => { speak(w.w); buzz(8); }; put('b', w.w); put('i', w.p); put('span', w.en); put('span', w.bn, 'bn'); put('small', w.note.replace(/[[\]]/g, '')); li.append(b); return li; }));
  show('book');
}
$('notebook').onclick = () => { if (mode !== 'idle' || document.querySelector('.veil:not([hidden])')) return; tap(); $('go').hidden = true; book(); };
$('bclose').onclick = () => { tap(); show(null); $('go').hidden = false; };

/* ---------- choices that play out on screen ---------- */
function act(a) {
  if (a === 'read') me.read = 0.001;
  if (a === 'goat') { goatAt = false; goatWalk = true; goatHop = 1; bleat(); }
  if (a === 'knock') { knock(); setTimeout(() => { curtain = 1; }, 1100); }
  if (a === 'plate' || a === 'note') plate = a;
  if (a === 'bell') { bell(); me.ring = 1; setTimeout(() => { curtain = 1; [0, 0.16].forEach(d => tone(1568, 1.1, 0.02, d)); }, 1500); }
}
const seated = (ph, done) => ({ ph, done, x: AT.tea + SEAT, y: 14, dir: 1, step: 0, walk: 0, sit: 1, cup: true, sip: 0, t: 0 });
function sitForTea(done) { mode = 'tea'; tea = { ...seated('walk', done), x: me.x - 8, y: 104, dir: -1, sit: 0, cup: false }; }
function stepTea(dt) {
  const T = tea; T.t += dt; const to = (x, y) => { const d = x - T.x, m = 100 * dt, k = Math.min(1, m / (Math.abs(d) || 1)); T.x += d * k; T.y = mix(T.y, y, k); T.step += dt * 8.5; T.walk = Math.min(1, T.walk + dt * 5); return k === 1; };
  haruGo = clamp(haruGo + (['walk', 'sit', 'pour', 'drink'].includes(T.ph) && T.done ? dt : -dt) * 0.65);
  T.sip = T.ph === 'drink' || T.ph === 'stay' ? clamp(((T.t * 0.2) % 1 - 0.3) / 0.36) : 0;
  const next = ph => { T.ph = ph; T.t = 0; };
  if (T.ph === 'walk' && to(AT.tea + SEAT, 14)) { T.dir = 1; T.walk = 0; next('sit'); }
  else if (T.ph === 'sit') { T.sit = clamp(T.sit + dt * 2.2); if (T.sit === 1 && haruGo === 1) { next('pour'); pour(); } }
  else if (T.ph === 'pour' && T.t > 1.2) { T.cup = true; tone(1250, 0.3, 0.04); buzz(10); next('drink'); }
  else if (T.ph === 'drink' && !T.said && T.t > 3.4 && teaCam === 1) { T.said = true; const known = Object.keys(save.words).map(Number).filter(i => i < wordNo()); if (day % 2 === 0 && known.length > 1) { benchGreet[2] = 1; quiz(known[(day * 5) % known.length], { s: 2, w: 2, by: 'Rini', at: AT.tea + BENCH[2].x }, w => `Quick, before my exam! What does "${w}" mean?`, () => next('last')); return; } const b = BENCH_TALK[(day - 1) % BENCH_TALK.length]; benchGreet[b.w] = 1; say({ s: 2, w: b.w, by: BENCH[b.w].name, at: AT.tea + BENCH[b.w].x, t: b.t, go: 'Finish the tea' }, () => next('last')); }
  else if (T.ph === 'last') { T.sip = clamp(T.t / 1.3); if (T.t > 1.4) { T.cup = false; T.sip = 0; smash(); buzz([6, 20, 6]); puff('dust', T.x + 30, G + 14, 6, 14); next('rise'); } }
  else if (T.ph === 'rise') { T.sit = clamp(T.sit - dt * 2.2); if (!T.sit) next('back'); }
  else if (T.ph === 'back' && to(me.x - 8, 104)) { const d = T.done; tea = null; mode = 'stop'; d(); }
}

/* ---------- the morning ---------- */
let tomorrow = null, script = [], play = null, extra = 0;
const show = id => { for (const v of ['paper', 'puzzle', 'end', 'book']) $(v).hidden = v !== id; if (id) $(id).focus({ preventScroll: true }); };
const seedOf = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const report = () => `${sky.label}${sky.temp === null ? '' : `, ${sky.temp}°`}`;
function home() {
  $('when').textContent = `Day ${day}, ${new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}`;
  $('air').textContent = `${report()} ${sky.place?.mine ? 'where you are' : 'in the village'}`; $('mine').hidden = !!sky.place?.mine;
  $('go').hidden = false; $('go').textContent = finished() ? 'Another puzzle' : 'Open the bundle';
}
const newSky = () => { light(); $('air').textContent = `${report()} ${sky.place?.mine ? 'where you are' : 'in the village'}`; $('mine').hidden = !!sky.place?.mine; $('pair').textContent = report(); rainSound(sky.rain); };
$('mine').onclick = () => { $('mine').textContent = 'Asking the sky...'; useMyPlace(newSky, () => { $('mine').textContent = 'Location is off. Keeping village weather.'; }); };
$('go').onclick = () => {
  bell(); buzz(10); me.ring = 1; rainSound(sky.rain); $('go').hidden = true; if (finished()) return openPuzzle();
  $('pdate').textContent = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); $('pno').textContent = `No. ${day}`; $('pair').textContent = report();
  $('phead').textContent = save.paper.h; $('pbody').textContent = save.paper.b;
  const c = CLASSIFIEDS[(day - 1) % CLASSIFIEDS.length]; $('cad').textContent = c.t; $('cadb').textContent = c.b; $('cadl').hidden = !c.url;
  if (c.url) { $('cadl').href = c.url; $('cadl').textContent = 'Advertisement'; }
  const [n0, nw, n1] = WORDS[wordNo()].note.split(/[[\]]/), wb = document.createElement('button'); wb.type = 'button'; wb.className = 'word'; wb.textContent = nw; wb.setAttribute('aria-label', `${nw}, word of the day. Tap to hear it.`); wb.onclick = () => { speak(nw); buzz(8); }; $('note').replaceChildren(n0, wb, n1); show('paper'); setTimeout(thud, 330); setTimeout(rustle, 480);
};
// real headlines, printed under the village news once they arrive
today().then(n => {
  if (!n) return; $('wkind').textContent = n.kind;
  $('witems').replaceChildren(...n.items.map(i => { const l = document.createElement('li'), a = document.createElement('a'); a.href = i.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = i.text; if (i.source) { const b = document.createElement('small'); b.textContent = i.source; a.append(' ', b); } l.append(a); return l; }));
  $('wsrc').hidden = !n.wiki;
  $('world').hidden = false;
});
$('start').onclick = () => { tap(); openPuzzle(); };
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
function openPuzzle() {
  const free = finished(), p = (hints = 0, makePuzzle(seedOf(new Date()) + day * 7 + extra * 7919, Math.min(13, 6 + Math.floor((day + extra) / 2)))); let last = 0;
  show('puzzle');
  play = mount($('map'), p, {
    onStep(n, of, stuck) { $('status').textContent = stuck ? 'No way on from here. Tap an earlier house to go back.' : n ? `${n} of ${of} houses` : 'Draw with your finger, or tap house by house.'; if (n > last) { tone(SCALE[n], 0.5, 0.06); buzz(8); } last = n; },
    onDone() { $('status').textContent = 'That is the round.'; buzz([10, 50, 10, 50, 20]); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.9, 0.045, 0.2 + i * 0.12)); extra++; setTimeout(() => free ? finish(true) : ride(), 1500); },
  });
}
$('reset').onclick = () => { tap(); play.reset(); };
let hints = 0, asking = false;
$('hint').onclick = async () => { if (asking) return; asking = true; const p = play; try { if (await requestHint(hints) && p === play) { hints++; p.hint(); } } finally { asking = false; } };
setup(() => { audio.on = false; rainSound(0); }, () => { audio.on = save.sound; rainSound(sky.rain); });

function ride() {
  show(null); document.body.classList.add('riding'); bell(); me.ring = 1;
  const d = DAYS[day - 1]; script = d ? d.talk : [0, 2].map(k => QUIET[(day + k) % QUIET.length]).sort((a, b) => a.s - b.s);
  if (!script.some(t => t.s === 2)) script = [...script, TEA_OFFERS[day % TEA_OFFERS.length]];
  if (!script.some(t => t.s === 0)) script = [...script, { s: 0 }]; // the teacher always comes out with the word
  tea = null; teaCam = haruGo = 0; goatWalk = false; plate = '';
  goatAt = script.some(t => t.goat); Object.assign(me, { x: 130, papers: 5, v: 0 }); throws.length = 0; target = 0; mode = 'ride';
}
function step(dt) {
  clock += dt; const fade = (o, k, r) => { o[k] = Math.max(0, o[k] - dt * r); };
  for (const p of throws) { const was = p.t; p.t += dt * 1.9; if (was < 1 && p.t >= 1) { thud(); buzz(12); puff('dust', p.b, G + 8, 6, 30); } }
  if (tea) stepTea(dt); else haruGo = clamp(haruGo - dt * 0.65);
  teaCam = clamp(teaCam + (tea && !['rise', 'back'].includes(tea.ph) ? dt : -dt) * 0.7);
  if (me.read > 0) { me.read += dt * 0.3; if (me.read >= 1) me.read = 0; }
  benchGreet.forEach((v, i) => { benchGreet[i] = Math.max(0, v - dt * 0.6); });
  fade(me, 'ring', 1.1); fade(me, 'wave', 0.7); for (const p of PLANTS) fade(p, 'kick', 0.8);
  goatHop = Math.max(0, goatHop - dt * 1.3); curtain = Math.max(0, curtain - dt * 0.5); gust = Math.max(0, gust - dt * 0.5); scatter = Math.max(0, scatter - dt * 0.22); flash = Math.max(0, flash - dt * 1.6);
  for (const f of folk) { f.k = clamp(f.k + Math.sign(f.to - f.k) * Math.min(dt * 1.5, Math.abs(f.to - f.k))); fade(f, 'greet', 0.6); }
  for (let i = rings.length; i--;) if ((rings[i].a += dt * 0.8) > 1) rings.splice(i, 1); 
  for (let i = bits.length; i--;) { const b = bits[i]; b.age += dt; b.x += b.vx * dt; b.y += b.vy * dt; if (b.kind === 'leaf' && b.y > G + 30) b.vy = 0; if (b.age > b.life) bits.splice(i, 1); }
  me.umb = clamp(me.umb + (sky.rain > 0.2 ? dt : -dt) * 2); me.stop = clamp(me.stop + (mode === 'ride' ? -dt * 3 : dt * 2.4)); me.look = mix(me.look, mode === 'stop' ? 1 : 0, dt * 4);
  if (me.toss > 0 || me.throwTo !== undefined) {
    const was = me.toss; me.toss = Math.min(1, me.toss + dt * 1.05);
    if (was < 0.3 && me.toss >= 0.3) me.papers--;
    if (was < 0.64 && me.toss >= 0.64) { throws.push({ a: me.x + 58, b: me.throwTo, t: 0 }); rustle(); }
    if (me.toss >= 1) { me.toss = 0; delete me.throwTo; }
  }
  if (sky.storm && !calm && Math.random() < dt * 0.07) { flash = 1; tone(62, 2.6, 0.12, 0.7, 'triangle', 38); }
  if (Math.random() < dt * 0.22) ambient(env.dark > 0.6, sky.rain);
  if (mode !== 'ride') { me.v = 0; return; }
  const h = HOUSES[target], stop = h ? h.x - 46 : W - 150, left = stop - me.x, want = clamp(left * 1.6, 22, 240); me.v += (want - me.v) * Math.min(1, dt * (want > me.v ? 1.7 : 7));
  const v = Math.min(left, me.v * dt); me.x += v; me.roll += v / 34; if (left > 95) me.pedal += v / 34 * 0.5; rideShift = clamp((me.x - 130) / (W - 300)) * 0.7;
  if (Math.random() < dt * me.v * 0.04 && !sky.rain) puff('dust', me.x - 52, G + 104, 1, 8);
  const t = h && script.find(q => q.s === target); if (t && target < 4 && left < 230 && !folk[target].to) { folk[target].to = 1; folk[target].greet = 1; }
  if (left > 1) return;
  if (!h) { mode = 'done'; between().then(() => { mode = 'idle'; finish(false); }); return; }
  mode = 'stop'; me.toss = 0.001; me.throwTo = h.x + (goatAt && target === 4 ? 8 : 60); const here = target;
  const go = () => { folk[here].to = 0; folk[here].greet = 1; if (t) { me.wave = 1; } target++; mode = 'ride'; };
  const then = here === 0 ? () => teacher(go) : go; setTimeout(() => (t?.t ? say(t, then) : then()), 1500);
}
function finish(freePlay) {
  const d = DAYS[day - 1];
  if (!freePlay) { save.done = day; save.last = key(new Date()); save.paper = tomorrow || QUIET_PAPER; keep(); }
  $('eline').textContent = freePlay ? 'Nicely ridden.' : d?.end || 'Every house has its paper.'; $('egrow').textContent = freePlay ? '' : d?.grow || '';
  { const w = WORDS[wordNo()]; $('eword').hidden = !!freePlay; $('eword').textContent = `Today's word: "${w.w}" means ${w.en} (${w.bn})`; }
  $('stamp').hidden = !!freePlay; $('sday').textContent = `Day ${day}`; show('end'); if (!freePlay) setTimeout(() => { thud(); buzz(25); }, 780);
}
$('again').onclick = async () => { tap(); show(null); await between(); openPuzzle(); };
// round done: he is back on Haru's bench with a cup
function rest() { me.x = AT.tea - 46; me.papers = 0; throws.length = 0; goatWalk = false; tea = seated('stay'); teaCam = 1; }
$('close').onclick = () => { tap(); show(null); if (finished()) rest(); document.body.classList.remove('riding'); home(); };

/* ---------- loop ---------- */
let prev = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const covered = !!document.querySelector('.veil:not([hidden])');
  if (now - prev < (mode !== 'idle' ? 15 : covered ? 90 : 31)) return; // slower behind a sheet, to save battery
  const dt = Math.min(0.05, (now - prev) / 1000); prev = now; step(dt); light();
  const e = teaCam * teaCam * (3 - 2 * teaCam); cam = mix(clamp(me.x - vw * 0.36, 0, W - vw), clamp(AT.tea - 185 - vw / 2, 0, W - vw), e); frame();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) return; if (key(new Date()) !== opened && mode === 'idle') location.reload(); else refresh(newSky); });
setInterval(() => { if (!document.hidden) refresh(newSky); }, 10 * 60e3);
addEventListener('resize', size);
if (finished()) rest();
soundIcon(); size(); light(); home(); refresh(newSky); requestAnimationFrame(loop);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
