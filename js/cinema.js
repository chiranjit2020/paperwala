// Something is always happening in the lane. Short scenes, staged like a film: a title, a few lines, and people who come and go.
import { G, AT, POND, BAJAR, STALLS, LAMP, W, wash, ink, ell, curve, rect, reseed } from './paint.js';
import { part, put, neighbour, line } from './people.js';
import { pets, fox } from './pets.js';
import { cast, cattle, rickshaw, resident, passing, rickAt, isWaiting } from './town.js';
import { SEEN_FROM } from './picnic.js';
import { BIN, BIN_Y, binOpen, drawWrapper } from './bin.js';
import { BAG, DUSTBIN, PICNIC } from './content.js';
import { tone, rustle, crackle, hears, bark, meow, moo, kring, pip, plop, thud, whoop, smash, howl, hoot, whistle } from './sound.js';

export const POSTS = [860, 1470, 3085, 4345], LIGHTS = [LAMP, ...POSTS]; // every bulb hangs at G - 171
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), rand = (a, b) => a + Math.random() * (b - a);
const bhulu = pets[0], putu = pets[1];
const cry = (p, w, f) => { p.word = w; p.tag = 1; f(); }, woof = () => cry(bhulu, 'Bhou! Bhou!', bark), mew = () => cry(putu, 'Meow.', meow);
export const bench = [0, 0, 0], porch = [0, 0, 0, 0]; // who is talking on the bench, who is called to the door
export const night = { open: 0, hush: 0, train: null }; // the jungle's eyes, and the last train

/* ---------- painting ---------- */
const wheels = (x, w) => { for (const q of [10, 19, w - 19, w - 10]) wash(x, ell(q, 0.5, 3.4, 3.4, 8), '#4b4450', { depth: 1, blooms: 0 }); };
let A = null; const soft = { depth: 2, blooms: 2, rim: 0.5 };
export function buildCinema() {
  reseed(909);
  A = {
    post: part(80, 226, 50, 200, x => { wash(x, rect(-39, -176, 8, 210), '#6b5a4c', { depth: 2 }); ink(x, curve([-35, -174], [-19, -198], [-1, -180]), 4, 0.8); wash(x, ell(0, -171, 12, 10, 9), '#f0cf7a', { depth: 1 }); }),
    shut: part(210, 86, 102, 134, x => { wash(x, rect(-97, -131, 196, 70), '#c3a26a', { blooms: 8 }); for (let i = 0; i < 11; i++) ink(x, [[-96, -127 + i * 6.300], [98, -127 + i * 6.300]], 1.300, 0.32); for (const q of [-60, 0, 62]) ink(x, [[q, -131], [q, -61]], 3, 0.4); wash(x, rect(-46, -112, 92, 27), '#f3e6c4', { depth: 1, blooms: 1 }); x.fillStyle = '#8c3a30'; x.font = 'italic 14px Georgia,serif'; x.textAlign = 'center'; x.fillText('Come tomorrow', 0, -94); }),
    owl: part(40, 50, 20, 46, x => { wash(x, ell(0, -15, 11, 15, 12), '#e9dcc0', soft); wash(x, [[-11, -22], [-12, -6], [-5, 1], [-4, -14]], '#b98d58', { ...soft, under: false }); wash(x, [[11, -22], [12, -6], [5, 1], [4, -14]], '#b98d58', { ...soft, under: false }); for (let i = 0; i < 6; i++) ink(x, [[-3 + (i % 3) * 3, -12 + (i > 2 ? 5 : 0)], [-3 + (i % 3) * 3, -10 + (i > 2 ? 5 : 0)]], 1.200, 0.6, '#8a6238'); }),
    face: part(34, 30, 17, 16, x => { wash(x, ell(0, 0, 12, 11, 12), '#c99f68', soft); wash(x, ell(-4.500, 0, 6.500, 7.500, 10), '#fbf4e2', { ...soft, under: false }); wash(x, ell(4.500, 0, 6.500, 7.500, 10), '#fbf4e2', { ...soft, under: false }); x.fillStyle = '#2b1f1c'; for (const q of [-4.500, 4.500]) { x.beginPath(); x.arc(q, -0.500, 2.500, 0, 7); x.fill(); } x.fillStyle = '#fff'; for (const q of [-3.700, 5.300]) { x.beginPath(); x.arc(q, -1.400, 0.8, 0, 7); x.fill(); } x.fillStyle = '#d98f4a'; x.beginPath(); x.moveTo(-1.500, 2); x.lineTo(1.500, 2); x.lineTo(0, 6); x.fill(); }),
    kite: ['#d9472f', '#3f8fa8'].map(k => part(56, 62, 28, 30, x => { wash(x, [[0, -26], [23, 0], [0, 24], [-23, 0]], k, { depth: 2, blooms: 3, rim: 0.6 }); wash(x, [[0, -26], [23, 0], [0, 0]], '#f3d27a', { depth: 1, blooms: 1, under: false }); ink(x, [[0, -26], [0, 24]], 1.200, 0.6); ink(x, curve([-23, 0], [0, -17], [23, 0], 8), 1.200, 0.6); wash(x, [[0, 21], [6, 30], [-6, 30]], '#fbf5e6', { depth: 1, blooms: 0 }); })),
    leaf: part(96, 64, 48, 50, x => { wash(x, [[-42, -10], [-28, -32], [0, -44], [28, -34], [43, -10], [20, -16], [0, -9], [-20, -16]], '#5f9a58', { depth: 3, blooms: 4 }); for (const q of [-30, -12, 12, 30]) ink(x, [[0, -40], [q, -16]], 1.300, 0.4, '#33603a'); }),
    branch: part(110, 130, 55, 118, x => { ink(x, [[0, 0], [2, -58], [-3, -96]], 4, 0.9, '#6b4a30'); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 9 + (i % 5) * 7; wash(x, ell(Math.cos(a) * r, -72 + Math.sin(a) * r * 0.9, 12, 8, 9), i % 3 ? '#6d9a55' : '#86a04e', { depth: 1, blooms: 1 }); } }),
    sack: part(50, 50, 25, 44, x => { wash(x, [[-15, 0], [-19, -14], [-9, -28], [8, -28], [19, -13], [15, 1]], '#c9aa74', { depth: 3, blooms: 3 }); wash(x, [[-8, -28], [-11, -36], [10, -37], [7, -28]], '#c9aa74', { depth: 1, blooms: 0 }); ink(x, [[-9, -28], [8, -28]], 2.400, 0.9, '#8c3a30'); wash(x, ell(3, -38, 6, 8, 9), '#a5c37a', { depth: 1, blooms: 0 }); }),
    engine: part(72, 42, 4, 34, x => { wheels(x, 60); wash(x, [[1, 0], [1, -12], [5, -23], [14, -27], [60, -27], [60, 0]], '#a8685a', { depth: 2, blooms: 3 }); wash(x, [[7, -15], [10, -22], [20, -22], [20, -15]], '#e6cf9c', { depth: 1, blooms: 0 }); ink(x, [[3, -8], [59, -8]], 2, 0.4, '#e6cf9c'); }),
    coach: ['#7f93a0', '#8a9684'].map(k => part(82, 42, 4, 34, x => { wheels(x, 70); wash(x, rect(1, -25, 68, 25), k, { depth: 2, blooms: 4 }); ink(x, [[1, -26], [69, -26]], 2.2, 0.35); ink(x, [[2, -6], [68, -6]], 1.6, 0.4, '#e8dcc0'); for (let i = 0; i < 5; i++) wash(x, rect(8 + i * 11.6, -19, 7.4, 8), '#d8c08c', { depth: 1, blooms: 0, under: false }); })),
  };
}
export function drawPosts(c, L, R) { if (A) for (const x of POSTS) if (x > L - 60 && x < R + 60) put(c, A.post, x, G); }
export const drawSack = (c, x, y) => { if (A) put(c, A.sack, x, y); };
export function drawShutter(c) { if (A) put(c, A.shut, AT.tea, G); }

/* ---------- the director ---------- */
const STAGES = [705, 1580, 3070, 4170]; // open stretches of lane, for scenes that can happen anywhere
const aired = {}; // scenes that belong to a season: shown first once, and never counted among the others
let run = null, nextIn = 0, shown = null, ui = null, first = true;
export const showing = id => run?.sc.id === id, playing = () => !!run, setStage = u => { ui = u; };
const DEAD = new Promise(() => {}); // a scene that was cut short simply never goes on
function api(sc, w, x0) {
  const T = { dead: false, jobs: [] }, S = {
    T, x0, view: w, actors: [], props: [], act: null,
    job(fn) { return T.dead ? DEAD : new Promise(r => T.jobs.push({ fn, r })); },
    wait(s) { return S.job(dt => (s -= dt) <= 0); },
    tween(o, to, s) { const from = {}, k0 = s; for (const k in to) from[k] = o[k]; let t = 0; return S.job(dt => { t = Math.min(1, t + dt / k0); for (const k in to) o[k] = mix(from[k], to[k], ease(t)); return t === 1; }); },
    add(key, x, y = G + 66, dir = 1, o = {}) { const a = { key, x, y, dir, step: 0, walk: 0, hi: 0, tag: 0, talk: 0, ...o }; S.actors.push(a); return a; },
    prop(y, draw, o = {}) { const p = { y, draw, ...o }; S.props.push(p); return p; },
    pet(p, x, y, dir = 1, ph = 'walk') { Object.assign(p, { act: true, on: true, x, y, dir, ph, v: 0, out: false, t: 0, hi: 0 }); S.used.add(p); return p; }, used: new Set(),
    walk(a, x, v = 48, y = a.y) {
      const pet = a.who; a.dir = x < a.x ? -1 : 1; if (pet) a.ph = 'walk';
      return S.job(dt => { const d = x - a.x, m = v * dt, k = Math.min(1, m / (Math.abs(d) || 1)); a.x += d * k; a.y = mix(a.y, y, k); if (pet) { a.v = v; a.step += m * (a.who === 'putu' ? 0.2 : 0.15); } else { a.walk = Math.min(1, a.walk + dt * 5); a.step += m * 0.17; } if (k < 1) return false; a.walk = 0; a.v = 0; return true; });
    },
    out(a, side, v) { return S.walk(a, side < 0 ? w.L - 90 : w.R + 90, v); },
    async say(a, text, name) { if (a) a.talk = 1; ui.sub(name ?? NAMES[a?.key] ?? a?.name ?? '', text); await S.wait(Math.min(1.5, text.length * 0.045)); if (a) a.talk = 0; await S.wait(1 + text.length * 0.026); ui.sub(); await S.wait(0.25); },
    tell(text) { return S.say(null, text, ''); },
  };
  return S;
}
const NAMES = { kamala: 'Kamala-di', nimai: 'Nimai', rahim: 'Rahim-chacha', lady: 'Bula-pishi', babu: 'Haripada-babu', shefali: 'Shefali', tuktuki: 'Tuktuki', bablu: 'Bablu', baul: 'Gour, the Baul', madan: 'Madan', rider: 'Mithu-di', chor: 'The thief', haru: 'Haru-da', rini: 'Rini', sen: 'Dr. Sen', poltu: 'Poltu', nitai: 'Nitai-dadu', khokon: 'Khokon' };
export const onStage = key => !!run?.S.actors.some(a => a.key === key); // so nobody is in two places at once

export function stopScene() { if (!run) return; run.S.T.dead = true; for (const p of run.S.used) { p.act = false; if (p === fox) p.on = false; } bench.fill(0); porch.fill(0); for (const k of ['lady', 'babu', 'kamala', 'nimai', 'rahim', 'poltu', 'nitai']) resident(k).talk = 0; night.train = null; run = null; ui.sub(); ui.focus(null); }
export const pauseScenes = s => { stopScene(); nextIn = Math.max(nextIn, s); };
// w: { L, R, mid, night, h, rain, wind, idle, user, seen: [ids], mark(id), folk }
export function stepScene(dt, w) {
  night.open = clamp(night.open + (w.night && !night.hush ? dt * 0.12 : -dt * (night.hush ? 3 : 0.3))); night.hush = Math.max(0, night.hush - dt);
  if (night.train !== null) night.train += dt;
  if (!w.idle) { if (run) stopScene(); nextIn = Math.max(nextIn, 3); return; }
  if (run && w.user && (run.S.x0 < w.L - 90 || run.S.x0 > w.R + 90)) { stopScene(); nextIn = 3; } // you have wandered off; something will happen where you are
  if (run) {
    const S = run.S; Object.assign(S.view, w); if (!w.user) { const half = (w.R - w.L) / 2; S.view.L = S.x0 - half; S.view.R = S.x0 + half; } for (const a of S.actors) { a.hi = Math.max(0, a.hi - dt * 0.7); a.tag = Math.max(0, a.tag - dt * 0.45); }
    for (const j of [...S.T.jobs]) if (j.fn(dt)) { S.T.jobs.splice(S.T.jobs.indexOf(j), 1); j.r(); } return;
  }
  if ((nextIn -= dt) > 0) return;
  const near = x => x > w.L + 40 && x < w.R - 40, fits = SCENES.filter(q => q.when(w) && !(q.cast || []).some(passing) && !(q.id === 'jam' && rickAt() !== null) && (!w.user || q.at === undefined || near(q.at)));
  const want = asked && SCENES.find(q => q.id === asked); if (!fits.length && !want) { nextIn = 6; return; }
  const sc = want || fits.map(q => [(q.season ? (aired[q.id] ? 60 : -9) : w.seen.lastIndexOf(q.id)) + (q.id === shown ? 99 : 0) + Math.random() * 0.9, q]).sort((a, b) => a[0] - b[0])[0][1]; // the one not seen for longest
  asked = null; shown = sc.id; const free = STAGES.filter(x => Math.abs(x - w.me) > 330), x0 = sc.at ?? (w.user ? clamp(w.mid, 260, W - 260) : free[Math.floor(Math.random() * free.length)]), S = api(sc, { ...w }, x0); if (!w.user) { const half = (w.R - w.L) / 2; S.view.L = x0 - half; S.view.R = x0 + half; }
  run = { sc, S }; if (sc.season) aired[sc.id] = true; else w.mark(sc.id); if (!w.user) ui.focus(x0, first); first = false; ui.card(sc.bn, sc.en);
  (async () => { await S.wait(0.9); await sc.play(S, x0); await S.wait(0.5); if (!S.T.dead) { stopScene(); nextIn = rand(16, 30); ui.done(); } })();
}
let asked = new URLSearchParams(location.search).get('scene'); // ?scene=kite previews one
export function drawScene(c, t) {
  if (!run || !A) return; const S = run.S, all = [...S.actors.map(a => [a.y, () => (a.key === 'haru' ? neighbour(c, 2, a.x, a.y - Math.abs(Math.sin(a.step)) * 3 * a.walk, 1, t, a.talk, t % 3.7 < 0.13, a.hi) : a.key === 'sen' ? (c.translate(a.x, 0), c.scale(-a.dir, 1), neighbour(c, 1, 0, a.y - Math.abs(Math.sin(a.step)) * 3 * a.walk, a.k ?? 1, t, a.talk, t % 3.9 < 0.13, a.hi)) : a.cow ? cattle(c, a.cow, a.x, a.y, a, t) : a.key === 'cycle' ? rickshaw(c, a.x, a.y, a, t) : cast(c, a, t))]), ...S.props.filter(p => !p.gone).map(p => [p.y, () => p.draw(c, t, p)])];
  for (const [, f] of all.sort((a, b) => a[0] - b[0])) { c.save(); f(); c.restore(); }
}
export function actorAt(x, y) { const a = run?.S.actors.find(a => Math.abs(x - a.x) < 30 && y < a.y + 6 && y > a.y - 140); if (a) { a.hi = 1; a.tag = 1; } return a; }
// lamps people carry
export function sceneLights() { return run ? run.S.actors.filter(a => a.lantern).map(a => [a.x + a.dir * 20, a.y - 34]) : []; }
const lantern = (c, x, y) => { c.strokeStyle = '#4a3f3a'; c.lineWidth = 1.4; c.beginPath(); c.arc(x, y - 6, 6, 0, 7); c.stroke(); c.fillStyle = '#ffe6a0'; c.beginPath(); c.ellipse(x, y + 4, 5, 7, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5b6b66'; c.fillRect(x - 6, y + 10, 12, 4); };

/* ---------- far away, at night ---------- */
const EYES = Array.from({ length: 22 }, (_, i) => ({ x: 60 + i * 128 + ((i * 53) % 70), y: G - 58 - ((i * 37) % 34), at: ((i * 7) % 22) / 24, ph: i * 1.7, k: i % 3 ? '255,214,96' : '190,240,130' }));
// The last train: a small painted engine and seven coaches, far behind the village. It crosses any screen in the same time.
const COACH = 72, TRAIN = 7 * COACH + 62, trainX = vw => vw + 40 - night.train * (vw + TRAIN + 40) / 13.5, away = (x, w, vw) => x > vw + 4 || x < -w - 4;
export function drawRails(c, vw, slide, y) { c.fillStyle = 'rgba(104,88,92,.5)'; c.fillRect(0, y + 2, vw, 1.3); c.fillStyle = 'rgba(92,76,80,.42)'; for (let x = (slide % 15) - 15; x < vw; x += 15) c.fillRect(x, y + 3.3, 5, 1.6); }
export function drawTrain(c, vw, y) { const x = trainX(vw); if (!away(x, 62, vw)) put(c, A.engine, x, y); for (let i = 0; i < 7; i++) { const q = x + 62 + i * COACH; if (!away(q, COACH, vw)) put(c, A.coach[i % 2], q, y); } }
// what shines on it: the windows, and a small headlamp
export function drawTrainLight(c, vw, y) {
  const x = trainX(vw); c.fillStyle = 'rgba(255,222,160,.85)'; for (let i = 0; i < 7; i++) for (let k = 0; k < 5; k++) if ((i * 5 + k * 3) % 11 && !away(x + 62 + i * COACH + 8 + k * 11.6, 10, vw)) c.fillRect(x + 62 + i * COACH + 8 + k * 11.6, y - 19, 7.4, 8);
  const g = c.createRadialGradient(x + 2, y - 9, 1, x + 2, y - 9, 30); g.addColorStop(0, 'rgba(255,228,170,.9)'); g.addColorStop(0.3, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(255,220,150,0)'); c.fillStyle = g; c.fillRect(x - 30, y - 40, 62, 60);
}
// place(x) turns a far x into the screen; hid(x) says how much a house covers it
export function drawFar(c, t, place, hid, vw) {
  if (night.open > 0.01) for (const e of EYES) {
    const k = clamp((night.open - e.at) * 7), x = place(e.x), a = k * hid(x); if (a < 0.03 || x < -20 || x > vw + 20) continue;
    const cyc = (t * 0.21 + e.ph) % 1, lid = cyc < 0.025 ? 0.08 : 1, look = Math.sin(t * 0.4 + e.ph) * 1.2;
    for (const d of [-4.6, 4.6]) { c.fillStyle = `rgba(${e.k},${a * 0.22})`; c.beginPath(); c.arc(x + d + look, e.y, 6, 0, 7); c.fill(); c.fillStyle = `rgba(${e.k},${a})`; c.beginPath(); c.ellipse(x + d + look, e.y, 2.1, 2.3 * lid * k, 0, 0, 7); c.fill(); }
  }
}
export function hushEyes(x, y, place) { if (night.open < 0.2 || y < G - 105 || y > G - 45 || !EYES.some(e => Math.abs(place(e.x) - x) < 34)) return false; night.hush = 2.6; return true; }

/* ---------- the scenes ---------- */
const day = w => !w.night && w.h > 5 && w.h < 20, dry = w => w.rain < 0.15, dark = w => w.night || w.h < 4.6;
const lit = (S, a) => { a.lantern = true; S.prop(a.y + 0.1, c => lantern(c, a.x + a.dir * 20, a.y - 42 + Math.sin(a.step) * 2)); return a; };
export const SCENES = [
  { id: 'kite', bn: 'ভো-কাট্টা!', en: 'The Kite', cast: ['bablu', 'tuktuki'], when: w => day(w) && dry(w), async play(S, x) {
    const b = S.add('bablu', S.view.L - 60, G + 70), k = { x: S.view.L - 90, y: G - 170, r: 0 }, k2 = { x: S.view.R + 90, y: G - 330, r: 0 }; let cut = false, u = null;
    S.prop(G + 69, (c, t) => { const fly = (q, art, who, s) => { const sway = Math.sin(t * 1.9 + s) * 9; if (who) { c.strokeStyle = 'rgba(74,59,50,.6)'; c.lineWidth = 1; c.beginPath(); c.moveTo(who.x + who.dir * 14, who.y - 62); c.quadraticCurveTo((who.x + q.x) / 2, q.y + 130, q.x + sway, q.y + 8); c.stroke(); } put(c, art, q.x + sway, q.y, q.r + Math.sin(t * 2.3 + s) * 0.16); }; fly(k, A.kite[0], cut ? null : b, 0); if (u) fly(k2, A.kite[1], u, 2); });
    S.tween(k, { x: x - 30, y: G - 300 }, 3.4); await S.walk(b, x - 95, 78); await S.say(b, 'Look how high my kite is flying!');
    u = S.add('tuktuki', S.view.R + 50, G + 74, -1); S.tween(k2, { x: x + 34, y: G - 316 }, 2.6); await S.walk(u, x + 100, 66); b.dir = 1; await S.say(u, 'Watch out! Our strings are crossing!');
    await Promise.all([S.tween(k2, { x: x - 44, y: G - 292, r: -0.5 }, 0.9), S.tween(k, { x: x + 6 }, 0.9)]); cut = true; tone(1900, 0.1, 0.03); S.tween(k, { x: S.view.R + 220, y: G - 470, r: 1.6 }, 6);
    u.hi = 1; whoop(); await S.say(u, 'BHO-KATTA! I cut your kite string!'); await S.say(b, 'Oh no, that was my last kite.'); await S.wait(0.5); await S.walk(u, x - 48, 46); await S.say(u, 'Here, take mine. We can fly it together.'); b.hi = 1; pip(); await S.wait(0.9);
    await Promise.all([S.out(b, -1, 70), S.out(u, -1, 66), S.tween(k2, { x: S.view.L - 170 }, 3.6)]);
  } },
  { id: 'dustbin', bn: 'নতুন ডাস্টবিন', en: 'The New Dustbin', at: BIN - 30, cast: ['bablu', 'tuktuki'], when: w => day(w) && dry(w), async play(S) {
    const D = DUSTBIN.scene, b = S.add('bablu', S.view.L - 50, G + 70), u = S.add('tuktuki', S.view.L - 120, G + 76), f = { on: false, x: 0, y: 0, r: 0 }; S.prop(G + 71, c => { if (f.on) drawWrapper(c, f.x, f.y, f.r); });
    S.walk(u, BIN - 150, 60); await S.walk(b, BIN - 84, 60); await S.say(b, D.bablu1); Object.assign(f, { on: true, x: b.x + 14, y: b.y - 44 }); await S.tween(f, { x: b.x + 22, y: G + 74, r: 2 }, 0.6); rustle(); await S.walk(b, BIN - 34, 44); await S.tell(D.tell1);
    await S.walk(u, BIN - 116, 50); await S.say(u, D.tuktuki1); b.dir = -1; await S.say(b, D.bablu2); await S.walk(b, f.x + 12, 50); await S.tween(f, { x: b.x + 10, y: b.y - 46 }, 0.4); b.dir = 1; S.tween(f, { x: BIN - 24, y: G + 26 }, 0.9); await S.walk(b, BIN - 38, 50);
    binOpen(); await S.tween(f, { x: BIN, y: BIN_Y - 62, r: 6 }, 0.35); f.on = false; binOpen(); plop(); b.hi = 0.6; await S.tell(D.tell2); u.hi = 0.6; await S.say(u, D.tuktuki2); b.dir = -1; await S.say(b, D.bablu3); await Promise.all([S.out(b, 1, 62), S.out(u, 1, 60)]);
  } },
  { id: 'cricket', bn: 'শেষ ওভার', en: 'The Last Over', at: AT.doctor + 6, cast: ['bablu', 'tuktuki'], when: w => day(w) && dry(w), async play(S, x) {
    const b = S.add('bablu', x + 118, G + 72, -1), u = S.add('tuktuki', S.view.L - 40, G + 70), ball = { x: 0, y: 0 }; let bat = 0.5, on = false;
    S.prop(G + 73, c => { c.save(); c.translate(b.x - 12, b.y - 44); c.rotate(bat); line(c, [[0, 0], [0, 14]], 4, '#5a3a28'); line(c, [[0, 14], [0, 40]], 8, '#d8b47e'); c.restore(); for (const q of [0, 6, 12]) line(c, [[x + 142 + q, G + 74], [x + 142 + q, G + 38]], 2.6, '#b98d58'); if (on) { c.fillStyle = '#c8402f'; c.strokeStyle = '#7a2018'; c.lineWidth = 1; c.beginPath(); c.arc(ball.x, ball.y, 4.6, 0, 7); c.fill(); c.stroke(); } });
    await S.walk(u, x - 118, 54); await S.say(u, 'Last ball! You need a six to win.'); await S.say(b, 'Watch me hit it over the roof!'); await S.walk(u, x - 84, 96); u.hi = 0.5; ball.x = u.x + 12; ball.y = G - 14; on = true; await S.tween(ball, { x: b.x - 26, y: G + 44 }, 0.55);
    S.tween({ get v() { return bat; }, set v(q) { bat = q; } }, { v: 2.3 }, 0.18); tone(300, 0.1, 0.12, 0, 'triangle', 160); await S.tween(ball, { x: x - 6, y: G - 158 }, 0.6); on = false; smash(); porch[1] = 1; await S.wait(0.7); b.dir = u.dir = 1; await S.say(b, 'Oh no! I hit it towards the balcony!'); await S.say(u, 'Did Dr. Sen catch it?');
    await S.wait(0.5); await S.say(null, 'Caught it! You\'re out!', 'Dr. Sen, from the balcony'); on = true; ball.x = x; ball.y = G - 160; await S.tween(ball, { x: x + 40, y: G + 70 }, 0.7); plop(); u.hi = b.hi = 1; await S.say(b, 'Doctor, will you play on Sunday?'); await S.say(null, 'Yes, I\'ll be there at ten past six.', 'Dr. Sen'); on = false; await Promise.all([S.out(b, 1, 64), S.out(u, 1, 60)]);
  } },
  { id: 'brinjal', bn: 'বেগুনের দাম', en: 'The Price of a Brinjal', at: STALLS[0] + 40, when: w => day(w) && !w.lunch, async play(S) {
    const a = resident('lady'), k = resident('kamala'); await S.say(a, 'Forty rupees? For one brinjal?'); await S.say(k, 'I picked it fresh this morning.'); await S.say(a, 'I\'ll give you twenty.'); k.hi = 1; await S.say(k, 'Make it thirty-eight. Did you hear about Haripada-babu\'s umbrella?'); await S.wait(0.8); await S.say(a, 'What happened? Tell me first.'); await S.say(k, 'First tell me how many brinjals you want.'); a.hi = 1; pip(); await S.say(a, 'I\'ll take two.');
  } },
  { id: 'fish', bn: 'মাছচোর', en: 'The Fish Thief', at: STALLS[1], when: w => day(w) && dry(w) && !w.lunch, async play(S, x) {
    const n = resident('nimai'), r = resident('rahim'), p = S.pet(putu, S.view.L - 50, G + 46); let fish = false; S.prop(G + 90, c => { if (!fish) return; c.translate(p.x + p.dir * 27, p.y - 26); c.scale(p.dir, 1); c.fillStyle = '#c3ccd2'; c.strokeStyle = '#5f6a72'; c.lineWidth = 1; c.beginPath(); c.ellipse(0, 0, 13, 4.500, 0.1, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-11, 0); c.lineTo(-19, -6); c.lineTo(-18, 6); c.closePath(); c.fill(); c.stroke(); });
    await S.walk(p, x - 84, 40); p.ph = 'sit'; await S.tell('Putu sits near Nimai\'s fish stall.'); await S.tell('She\'s getting closer to the fish.'); await S.walk(p, x - 24, 24); await S.tween(p, { y: G - 22 }, 0.25); fish = true; mew(); n.hi = 1; S.tween(p, { y: G + 60 }, 0.3); S.walk(p, x + 96, 250, G + 60); await S.say(n, 'Putu! Leave that fish alone!');
    p.ph = 'sit'; p.dir = -1; r.hi = 1; await S.say(r, 'At least she took the small one!'); await S.say(n, 'That\'s the second fish she\'s taken since Tuesday!'); await S.out(p, 1, 90);
  } },
  { id: 'hilsa', bn: 'ইলিশ না চিংড়ি', en: 'Hilsa or Prawn', at: AT.tea - 235, when: w => w.rini && day(w), async play(S) {
    const say = async (i, t) => { bench[i] = 1; await S.say(null, t, ['Bishu-kaka', 'Gopal the postman', 'Rini'][i]); bench[i] = 0; };
    await say(1, 'I like hilsa best.'); await say(0, 'I prefer prawns.'); await say(1, 'A prawn is not even a fish!'); await say(0, 'I know. I still like prawns better!'); await S.wait(0.7); await say(2, 'Mashima is cooking both today.'); await S.wait(0.9); await say(1, 'Then I\'ll have some prawns too.'); await say(0, 'Save me a piece of hilsa!');
  } },
  { id: 'jam', bn: 'যানজট', en: 'Traffic Jam', cast: ['tuktuki'], when: w => day(w) && dry(w), async play(S, x) {
    const cow = S.add('cow', x - 36, G + 88, 1, { cow: 'brown', z: 0.92, bell: true, x: S.view.L - 90, graze: 0 }), r = S.add('cycle', S.view.R + 130, G + 78, -1, { roll: 0, ped: 0 });
    await S.walk(cow, x - 62, 46); S.tween(cow, { graze: 1 }, 0.8); const ride = async (to, v) => { let done = false; S.job(dt => { r.roll += v * dt / 27; r.ped += v * dt / 30; return done; }); await S.walk(r, to, v); done = true; }; await ride(x + 92, 84); kring(); await S.wait(0.6); await S.say(null, 'Please move a little, didi. We need to get past.', 'Madan'); S.tween(cow, { graze: 0 }, 0.5); moo(); await S.wait(1); kring(); await S.say(null, 'My train is at eleven.', 'Mithu-di'); await S.say(null, 'I keep ringing my bell, but the cow won\'t move.', 'Madan');
    const u = S.add('tuktuki', S.view.L - 40, G + 62); S.prop(G + 62.5, c => { c.lineCap = 'round'; for (const [w, k] of [[6, '#a57c22'], [4, '#f0c840']]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.arc(u.x + u.dir * 15, u.y - 46, 9, 0.4, 2.4); c.stroke(); } }); await S.walk(u, x - 118, 54); await S.say(u, 'Let me try. She\'ll follow me if I show her this banana.'); cow.dir = -1; S.out(u, -1, 52); await S.wait(0.5); S.out(cow, -1, 50); await S.wait(2.2); kring(); await S.say(null, 'In eleven years of driving a rickshaw, I never thought of trying a banana!', 'Madan'); await ride(S.view.L - 140, 92);
  } },
  { id: 'baul', bn: 'পথের গান', en: 'A Song for the Road', cast: ['baul', 'shefali'], when: w => day(w) && dry(w), async play(S, x) {
    const g = S.add('baul', S.view.L - 50, G + 66), s = S.add('shefali', S.view.R + 60, G + 72, -1), song = [392, 440, 523, 587, 523, 440, 392, 330, 392]; S.walk(s, x + 74, 40); await S.walk(g, x - 52, 46); song.forEach((f, i) => tone(f, 0.6, 0.045, i * 0.3, 'triangle')); await S.say(g, 'I walk from village to village, brother.'); await S.say(g, 'I sing for the people I meet.'); await S.wait(0.6); await S.say(s, 'I stopped to listen and now I\'m late fetching water!'); await S.say(g, 'Go ahead, didi. I\'ll sing as we walk.'); s.hi = 1; pip(); await S.wait(1); await Promise.all([S.out(g, 1, 46), S.out(s, -1, 44)]);
  } },
  { id: 'leaf', bn: 'এক পাতা, দুই মাথা', en: 'Sharing a Leaf', cast: ['bablu', 'tuktuki'], when: w => day(w) && w.rain >= 0.15, async play(S, x) {
    const b = S.add('bablu', S.view.L - 90, G + 70), u = S.add('tuktuki', S.view.L - 46, G + 70), p = { q: 0 }; S.prop(G + 71, (c, t) => { const X = mix(u.x, (u.x + b.x) / 2, p.q), y = G - 40 + Math.sin(t * 7) * 1.2; line(c, [[u.x + 8, G + 14], [X, y - 8]], 2.6, '#6d8c55'); put(c, A.leaf, X, y, 0, 1.1); });
    S.walk(b, x - 34, 58); await S.walk(u, x + 12, 58); u.dir = -1; await S.say(b, 'Can you hold the leaf over me too?'); await S.say(u, 'But I found it!'); await S.say(b, 'Please? I\'m getting wet!'); await S.wait(0.7); await S.tween(p, { q: 1 }, 0.8); pip(); await S.say(u, 'Come closer, then. Walk fast!'); const d = S.pet(bhulu, S.view.L - 70, G + 78); S.walk(d, x - 74, 190); b.dir = u.dir = 1; await S.wait(1.7); await S.say(b, 'Look, Bhulu wants to get under it too!'); await Promise.all([S.out(b, 1, 74), S.out(u, 1, 74), S.out(d, 1, 78)]);
  } },
  { id: 'home', bn: 'বাড়ি ফেরা', en: 'Going Home', at: AT.tea - 30, cast: [], when: w => w.night && w.h > 12 && w.h < 21.7, async play(S, x) {
    const h = lit(S, S.add('haru', x + 96, G + 24, -1)), r = lit(S, S.add('rahim', S.view.R + 70, G + 70, -1)); thud(); await S.say(h, 'Time to close the stall and go home.'); S.walk(r, x + 74, 44); await S.walk(h, x - 20, 36, G + 60); await S.say(r, 'Any tea left, Haru?'); await S.say(h, 'No tea left, but I\'ve got one biscuit.'); await S.say(r, 'Shall we share it?'); h.hi = 1; await S.say(h, 'Of course. Here\'s your half.'); await Promise.all([S.out(h, -1, 44), S.out(r, -1, 42)]); await S.tell('Only the animals are left in the lane.');
  } },
  { id: 'chor', bn: 'চোর ও ভুলু', en: 'The Thief and the Dog', at: LAMP + 10, when: w => dark(w) && !w.bag, async play(S, x) {
    const d = S.pet(bhulu, x + 74, G + 72, -1, 'sleep'), a = S.add('chor', S.view.L - 50, G + 64), sack = { on: true }; let tree = 0; S.prop(G + 63, c => { if (sack.on) put(c, A.sack, a.x - a.dir * 19, a.y - 58, -0.15 * a.dir); }); S.prop(G + 65, (c, t) => { if (tree > 0.02) { c.globalAlpha = tree; put(c, A.branch, a.x + a.dir * 12, a.y - 26, Math.sin(t * 1.4) * 0.03, 1.1, mix(0.5, 1.1, tree)); } });
    const tip = async to => { const st = Math.max(26, Math.abs(a.x - to) / 7); while (Math.abs(a.x - to) > 2) { tone(190, 0.05, 0.03); await S.walk(a, a.x + clamp(to - a.x, -st, st), st * 1.6); await S.wait(0.22); } }; await S.tell('The thief looks around. Everyone seems to be asleep.'); await tip(x - 52); d.ph = 'sit'; d.t = 0; await S.wait(0.7); const T = { get v() { return tree; }, set v(q) { tree = q; } }; await S.tween(T, { v: 1 }, 0.3); await S.walk(d, x + 6, 60); d.ph = 'sit'; await S.wait(0.8); await S.say(a, 'Maybe Bhulu won\'t see me behind this branch.'); woof(); d.hi = 1; await S.wait(0.7); await S.say(a, 'Quiet, Bhulu. Please don\'t bark!'); d.ph = 'sleep'; await S.wait(0.6); await S.tell('Bhulu settles down beside the thief.'); await S.wait(0.5); await S.say(a, 'My arms hurt. I can\'t hold this branch up much longer!'); await S.wait(1); await S.tween(T, { v: 0 }, 0.4); sack.on = false; const g = S.prop(G + 60, c => put(c, A.sack, x - 74, G + 66)); plop(); await S.say(a, 'Keep the gourd. Good dog. Good night.'); d.ph = 'sit'; d.hi = 1; woof(); await S.out(a, -1, 128); woof(); await S.wait(0.6); g.gone = false; await S.tell(BAG.oldEnd);
  } },
  { id: 'watch', bn: 'রাতের পাহারা', en: 'The Night Watch', at: LAMP - 30, when: w => dark(w) && w.shop, async play(S, x) {
    const k = lit(S, S.add('khokon', S.view.L - 40, G + 62)), d = S.pet(bhulu, S.view.L - 100, G + 74), N = BAG.night; await Promise.all([S.walk(k, x - 40, 58), S.walk(d, x - 98, 58)]); d.ph = 'sit'; await S.tell(N.tell1); await S.say(k, N.say1); woof(); d.hi = 1; await S.wait(0.8);
    await S.walk(k, x + 34, 46); await S.tell(N.tell2); tone(300, 0.12, 0.04); await S.walk(k, x - 30, 46); k.hi = 0.6; await S.say(k, N.say2); d.hi = 1; await S.wait(0.9); k.dir = 1; await S.tell(N.tell3); await Promise.all([S.out(k, 1, 62), S.out(d, 1, 66)]);
  } },
  { id: 'fox', bn: 'শেয়াল পণ্ডিত', en: 'Bhulu and the Fox', at: LAMP - 6, when: w => dark(w), async play(S, x) {
    const f = S.pet(fox, S.view.R + 70, G + 62, -1); await S.walk(f, x + 34, 62); f.ph = 'sit'; await S.tell('A fox has wandered into the lane.'); await S.walk(f, x - 22, 38); f.ph = 'sit'; await S.wait(0.5); const d = S.pet(bhulu, S.view.L - 60, G + 72); await S.walk(d, x - 116, 90); d.ph = 'sit'; await S.wait(0.9); await S.tell('Bhulu has spotted the fox!'); woof(); d.hi = 1; f.hi = 0.6; S.walk(d, x + 20, 210); await S.walk(f, S.view.R + 120, 330); d.ph = 'sit'; woof(); d.hi = 1; await S.tell('Bhulu chases the fox away.'); await S.wait(0.4); howl(4); night.open = 1; await S.wait(3); await S.tell('More foxes howl from the trees.'); d.dir = 1; await S.wait(0.4); await S.out(d, -1, 260); await S.tell('Bhulu turns and runs home.');
  } },
  { id: 'concert', bn: 'রাতের জলসা', en: 'The Midnight Concert', at: AT.master + 30, when: w => dark(w), async play(S, x) {
    const d = S.pet(bhulu, S.view.L - 50, G + 70); await S.walk(d, x + 10, 62); d.ph = 'sit'; await S.wait(0.5); howl(3); await S.wait(3); d.hi = 1; await S.tell('The foxes start howling.'); howl(1, 0.72); d.hi = 1; await S.wait(1.7); await S.tell('Bhulu howls back.'); howl(4); d.hi = 1; await S.wait(3); thud(); await S.say(null, 'Please be quiet! We\'re trying to sleep!', 'Mastermoshai, from inside'); await S.wait(0.8); howl(1, 0.6); await S.say(null, 'That\'s better. Good night.', 'Mastermoshai'); d.ph = 'sleep'; await S.wait(1);
  } },
  { id: 'train', bn: 'শেষ ট্রেন', en: 'The Last Train', at: AT.lock - 170, when: w => dark(w), async play(S, x) {
    const p = S.pet(putu, x - 20, G + 46, 1, 'sit'); whistle(1.3); await S.wait(1.4); night.train = 0; await S.tell('The last train passes without stopping here.'); for (let i = 0; i < 20; i++) [0, 0.13].forEach(q => tone(120, 0.06, 0.028, i * 0.62 + q, 'triangle', 90)); await S.wait(2.4); await S.tell('Putu watches four bright windows go by.'); await S.wait(2.6); whistle(0.6); await S.tell('After the train passes, you can hear frogs by the pond.'); p.ph = 'sleep'; await S.wait(1);
  } },
  { id: 'owl', bn: 'পেঁচা ও পুটু', en: 'The Owl and the Cat', at: LAMP - 4, when: w => dark(w) && dry(w), async play(S, x) {
    const o = { x: LAMP - 35, y: G - 176, turn: 0, fly: 0 }, p = S.pet(putu, S.view.R + 50, G + 58, -1); S.prop(G + 40, (c, t) => { const f = o.fly > 0 ? Math.sin(t * 15) : 0; c.translate(o.x, o.y); if (o.fly) for (const d of [-1, 1]) { c.fillStyle = '#d8bd90'; c.beginPath(); c.moveTo(d * 5, -20); c.quadraticCurveTo(d * 26, -30 - f * 16, d * 42, -14 - f * 26); c.quadraticCurveTo(d * 20, -8 - f * 6, d * 5, -8); c.fill(); } put(c, A.owl, 0, 0); put(c, A.face, Math.sin(o.turn) * 4, -31, Math.sin(t * 0.7) * 0.12 + o.turn * 0.25); });
    hoot(); await S.walk(p, x + 58, 52); p.ph = 'sit'; await S.tell('Putu has been watching the owl for one hour.'); await S.tween(o, { turn: 1 }, 0.8); hoot(); await S.tell('The owl has been watching Putu for two hours.'); await S.tween(o, { turn: -1 }, 1.2); p.hi = 1; mew(); await S.wait(0.8); await S.tell('Both of them are looking for mice.'); o.fly = 1; await S.tween(o, { x: S.view.L - 120, y: G - 420 }, 2.6); await S.out(p, 1, 60);
  } },
  // The last two nights of the year: a bonfire far away in the fields
  { id: 'picnic', season: true, bn: 'পৌষের বনভোজন', en: 'The Winter Picnic', at: SEEN_FROM, when: w => !!w.picnic, async play(S) {
    const [a, b, d, e] = PICNIC.scene[S.view.picnic], fast = S.view.picnic === 'party', strum = (n, v = 0.02) => { if (hears('picnic')) return; for (let i = 0; i < n; i++) [[262, 330, 392], [220, 262, 330], [175, 262, 349], [196, 294, 392]][i % 4].forEach((f, k) => tone(f, 0.9, v, i * (fast ? 0.42 : 0.7) + k * 0.035, 'triangle')); };
    crackle(); await S.wait(0.5); await S.tell(a); strum(fast ? 16 : 10); await S.tell(b); crackle(); await S.tell(d); strum(8); await S.tell(e); crackle(); await S.wait(1.4);
  } },
  // Rini's own stories
  { id: 'onecup', bn: 'আর এক কাপ?', en: 'One More Cup?', at: AT.tea - 40, when: w => w.rini && day(w), async play(S, x) {
    const rini = async s => { bench[2] = 1; await S.say(null, s, 'Rini'); bench[2] = 0; }, haru = s => S.say(null, s, 'Haru-da'), fruit = []; porch[2] = 1;
    S.prop(G + 90, c => { for (const f of fruit) { c.fillStyle = '#a9c65a'; c.strokeStyle = '#5f7a34'; c.lineWidth = 1.2; c.beginPath(); c.arc(f.x, f.y, 6, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5b4a30'; c.fillRect(f.x - 1, f.y - 8, 2, 3); } });
    const give = async () => { const f = { x: AT.tea + 74, y: G - 46 }; fruit.push(f); await Promise.all([S.tween(f, { x: AT.tea - 172 + fruit.length * 11 }, 0.8), (async () => { await S.tween(f, { y: G - 118 }, 0.4); await S.tween(f, { y: G - 50 }, 0.4); })()]); plop(); };
    await S.wait(0.6); await haru('Rini, will you have another cup of tea?'); await rini('Yes, please, Haru-da. I\'ve got so much to study!'); const d = S.add('sen', S.view.L - 60, G + 62); await S.walk(d, x - 40, 62); d.dir = -1; await S.say(d, 'Rini, how many cups have you had today?'); await rini('One, two, three... This will be my fourth.'); await S.wait(0.4); await S.say(d, 'One cup a day is enough, dear. Have some water now.');
    await haru('I\'ll give you a guava instead, Rini.'); await give(); await rini('Oh, good! Haru-da, may I have two?'); pip(); await give(); await S.out(d, -1, 56);
  } },
  { id: 'boat', bn: 'কাগজের নৌকো', en: 'The Paper Boat', at: POND - 60, cast: ['tuktuki'], when: w => w.rini && day(w) && dry(w), async play(S, x) {
    const r = S.add('rini', S.view.L - 50, G + 70), u = S.add('tuktuki', S.view.L - 100, G + 74), b = { x: 0, y: 0, on: 0 };
    S.prop(G + 69, (c, t) => { if (!b.on) { b.x = r.x + r.dir * 24; b.y = G + 18; } c.translate(b.x, b.y + (b.on ? Math.sin(t * 2) * 1.2 : 0)); c.rotate(b.on ? Math.sin(t * 1.6) * 0.06 : 0); c.fillStyle = '#fffaf0'; c.strokeStyle = 'rgba(74,59,50,.75)'; c.lineWidth = 1.2; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-8, -3); c.lineTo(0, -15); c.lineTo(8, -3); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-17, -6); c.lineTo(17, -6); c.lineTo(9, 4); c.lineTo(-9, 4); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#c8402f'; c.beginPath(); c.moveTo(-6, -2); c.lineTo(5, -2); c.stroke(); });
    S.walk(u, x - 92, 62); await S.walk(r, x - 24, 62); r.dir = -1; await S.say(r, 'Look, Tuktuki! I made a paper boat.'); await S.say(u, 'What paper did you use, Didi?'); await S.say(r, 'My old maths test paper. I got very low marks in that one.'); r.dir = 1; b.on = 1; await S.tween(b, { x: POND - 44, y: G + 34 }, 0.9); plop(); S.tween(b, { x: POND + 78 }, 9); u.hi = 1; await S.say(u, 'Look how well it floats!'); r.dir = -1; await S.say(r, 'I got better marks in the next test. I\'m keeping that paper!'); r.hi = 1; await S.wait(0.8);
    await Promise.all([S.out(r, -1, 60), S.out(u, -1, 56)]);
  } },
  { id: 'bush', bn: 'স্কুলের নাটক', en: 'The School Play', when: w => w.rini && day(w) && dry(w), async play(S, x) {
    const r = S.add('rini', S.view.L - 50, G + 66); S.prop(G + 66.5, (c, t) => put(c, A.branch, r.x + r.dir * 23, G + 36, Math.sin(t * 1.4) * 0.03 + Math.sin(r.step) * 0.05 * r.walk, 0.8, 0.8));
    await S.walk(r, x - 20, 52); await S.say(r, 'I\'m a bush in our school play. I have to stand very still.'); const d = S.pet(bhulu, S.view.R + 60, G + 74, -1); await S.walk(d, x + 58, 70); await S.tell('Bhulu comes up and sniffs the leafy branch in Rini\'s hand.'); await S.say(r, 'Arre, Bhulu! I\'m not a real bush.'); d.ph = 'sit'; d.t = 0; woof(); await S.wait(0.8); await S.tell('Bhulu sits down beside Rini and won\'t budge.'); r.hi = 1; await S.say(r, 'All right, Bhulu. You can be in the play too!'); d.hi = 1; await Promise.all([S.out(r, -1, 50), (async () => { await S.wait(0.6); await S.out(d, -1, 56); })()]);
  } },
  { id: 'class', bn: 'রিনির ক্লাস', en: 'Rini\'s Class', cast: ['bablu', 'tuktuki'], when: w => w.rini && day(w) && dry(w), async play(S, x) {
    const r = S.add('rini', S.view.L - 50, G + 64), b = S.add('bablu', S.view.R + 50, G + 70, -1), u = S.add('tuktuki', S.view.R + 100, G + 74, -1); let sum = '7 x 8';
    S.prop(G + 64.5, c => { c.translate(r.x + r.dir * 27, G + 4); c.fillStyle = '#8a5f38'; c.beginPath(); c.roundRect(-21, -15, 42, 30, 3); c.fill(); c.fillStyle = '#34423f'; c.fillRect(-17, -11, 34, 22); c.fillStyle = '#f6efdc'; c.font = '700 13px Vesper,serif'; c.textAlign = 'center'; c.fillText(sum, 0, 5); });
    S.walk(b, x + 34, 60); S.walk(u, x + 92, 60); await S.walk(r, x - 72, 56); await S.wait(0.8); await S.say(r, 'Bablu, Tuktuki, class has started! Bablu, what\'s seven times eight?'); await S.say(b, 'Is it... fifty-four?'); u.hi = 1; await S.say(u, 'Fifty-six, Didi!'); pip(); sum = '2 x 2'; await S.say(r, 'Very good, Tuktuki! Bablu, try an easier one. What\'s two times two?'); b.hi = 1; await S.say(b, 'Four! I know that one!'); r.hi = 1; await S.say(r, 'Class is over. You\'ve all passed!'); await Promise.all([S.out(b, 1, 78), S.out(u, 1, 74), S.out(r, -1, 56)]);
  } },
  { id: 'guava', bn: 'পল্টুর জন্য একটা পেয়ারা', en: 'A Guava for Poltu', at: AT.doctor + 10, when: w => day(w) && isWaiting('poltu') && isWaiting('nitai'), async play(S, x) {
    const p = resident('poltu'), n = resident('nitai'), f = { on: false, x: 0, y: 0 }; S.prop(G + 90, c => { if (!f.on) return; c.fillStyle = '#a9c65a'; c.strokeStyle = '#5f7a34'; c.lineWidth = 1.2; c.beginPath(); c.arc(f.x, f.y, 6, 0, 7); c.fill(); c.stroke(); });
    await S.say(p, 'Nitai-dadu, I fell off a guava tree.'); await S.say(n, 'Does it hurt, son?'); await S.say(p, 'No, Dadu. But I dropped all the guavas!'); const d = S.add('sen', x + 44, G + 26, -1, { k: 0.02 }); await S.tween(d, { k: 1 }, 0.9); await S.say(d, 'Who\'s next?'); p.hi = 1; await S.say(p, 'Please let Nitai-dadu go first.');
    Object.assign(f, { on: true, x: n.x + 16, y: n.y - 50 }); await Promise.all([S.say(n, 'Thank you, son. Here, this guava is for you.'), S.tween(f, { x: p.x + 16, y: p.y - 44 }, 1.4)]); pip(); p.hi = 1; await S.say(d, 'Poltu, stand on the ground and eat it this time.'); await S.tween(d, { k: 0 }, 0.8);
  } },
];

/* ---------- what is on their minds ---------- */
export const THOUGHTS = {
  Montu: 'is running after Phuli. He hasn\'t caught her yet.', Jhumpa: 'is on the rope swing. She wants to go higher.', Phuli: 'is racing Montu to the last mango tree. She\'s already halfway there.', Laltu: 'is waiting for his turn on the swing.',
  'Kamala-di': 'is piling up her tomatoes to catch the buyers\' eye.', Nimai: 'is counting his fish. One is missing. Where\'s Putu?', 'Rahim-chacha': 'is keeping his sweetest orange aside for a shy customer.', 'Bula-pishi': 'came for salt two hours ago and stayed to chat.', 'Haripada-babu': 'is trying to remember what he came to buy.',
  Shefali: 'is humming a song to herself.', Tuktuki: 'is playing a game. She can only step in the wheel marks on the road.', Bablu: 'has a little frog in his school bag.', 'Gour, the Baul': 'plays a one-stringed instrument as he sings.', 'Kartik the farmer': 'is calling to his bullocks as he walks.', 'Bapi\'s toto': 'makes a soft humming sound as it goes by.', 'Madan\'s rickshaw': 'has a peacock painted on the hood. Madan\'s brother-in-law had planned to paint a tiger.',
  'A stranger': 'has come to ask about a bucket. Bhulu is barking at him.',
  'Gobinda': 'has his arm in a sling. He slipped in his field and lost a slipper too.', 'Minoti-di': 'has a toothache. Her little girl tied the cloth round her face.', 'Poltu': 'wants to see the plaster on his forehead. Has anyone got a mirror?', 'Nitai-dadu': 'has a cough. His granddaughter knitted that long muffler for him.', 'Bimal': 'is showing everyone how big the fish was, bandaged hand and all.',
  Lokkhi: 'is looking for fresh grass.', 'Lokkhi\'s calf': 'is looking for its mother.', Raja: 'is resting beside the plough.', Badshah: 'is still chewing yesterday\'s grass.', 'Kalu, on holiday': 'has been resting in the same spot since Monday.',
  Bhulu: 'can smell someone cooking lunch nearby.', Soshi: 'is looking for her friend Bhulu.', Putu: 'goes from house to house looking for fish.', 'Bishu-kaka': 'has read the page about sweets four times.', 'Gopal the postman': 'has one letter left to deliver. He\'s resting his feet first.', Rini: { tea: 'is taking small sips of her one cup of tea for the day.', read: 'is reading a book with one finger under each word.', write: 'is working out a long sum in her notebook.' },
  Mastermoshai: 'is correcting the newspaper in red ink.', 'Dr. Sen': 'is checking how long Haru-da takes to boil water.', 'Haru-da': 'has made nine hundred cups of tea this month. He checks the smell of every cup.', Mashima: 'lives alone but cooks for six. Neighbours often join her for lunch.', 'The thief': 'waits until ten o\'clock to sneak out.', Fox: 'is hiding near the trees.', 'The locked house': 'has gone quiet upstairs.',
};
export const DREAMS = ['Mastermoshai dreams that every pupil has finished the homework.', 'Dr. Sen dreams that every clock shows the same time.', 'Haru-da dreams that someone else is making tea for him at home.', 'Mashima dreams that guests are sitting in all six chairs at her table.', 'Someone upstairs is still awake.'];
