// The mango grove between Mastermoshai's house and the clinic, and the four children who play in it.
// In the three weeks before Saraswati Pujo they stop the paperwala and ask for chanda. It is pretend money: nothing is ever paid.
import { G, PLANTS } from './paint.js';
import { cast, swinging } from './town.js';

// Vasant Panchami in West Bengal. Add more years here; without a date the children only play.
const PUJO = ['2027-02-11', '2028-01-31', '2029-01-19', '2030-02-07'], WEEKS = 21, AGAIN = 3;
const ask = new URLSearchParams(location.search).get('pujo'); // ?pujo=ask, ?pujo=again or ?pujo=last shows them on any day
const noon = k => new Date(`${k}T12:00`), gap = (a, b) => Math.round((noon(b) - noon(a)) / 864e5);
export const preview = !!ask;
// today: the paper's date as a key. Returns null, or { pujo, year, days, again }
export function chanda(save, today) {
  const pujo = PUJO.find(d => d > today); if (!pujo) return null; const days = ask === 'last' ? 1 : gap(today, pujo), year = +pujo.slice(0, 4), was = save.chanda?.year === year ? save.chanda : null;
  if (ask) return { pujo, year, days, again: ask === 'again' }; if (days > WEEKS || was?.sum) return null;
  return was?.no && (was.no === today || (days > 1 && gap(was.no, today) < AGAIN)) ? null : { pujo, year, days, again: !!was?.no };
}
export const dateOf = pujo => noon(pujo).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });

const kid = (key, x, y) => ({ key, x, y, dir: 1, step: 0, walk: 0, hi: 0, tag: 0, on: false, talk: 0 });
const montu = kid('montu', 800, G + 12), phuli = kid('phuli', 900, G + 12), jhumpa = kid('jhumpa', 930, G + 14), laltu = kid('laltu', 1004, G + 13), KIDS = [montu, phuli, jhumpa, laltu];
const HOME = 910, WIDE = 142, STAND = [[montu, 96, 66], [laltu, 131, 80], [phuli, 166, 64], [jhumpa, 204, 74]], tree = PLANTS.find(p => p.swing);
let fresh = true, u = 0, rest = 0, turn = 1, stop = null, swing = 0, mounted = false, waved = false;
const mix = (a, b, k) => a + (b - a) * k;
function go(k, x, y, v, dt) { // true once there
  const d = x - k.x, far = Math.hypot(d, y - k.y), m = Math.min(1, (v * dt) / (far || 1)); if (Math.abs(d) > 1) k.dir = Math.sign(d); k.x += d * m; k.y = mix(k.y, y, m); if (m < 1) { k.walk = Math.min(1, k.walk + dt * 6); k.step += v * dt * 0.21; return false; } k.walk = 0; return true;
}
// they run up to him, and back again
export function call(x) { stop = x; waved = true; }
export const ready = () => STAND.every(([k, d, y]) => k.on && Math.abs(k.x - stop - d) < 1 && Math.abs(k.y - G - y) < 1);
export const cheer = () => { for (const k of KIDS) k.hi = 1; };
export const letGo = () => { stop = null; };
export const where = key => KIDS.find(k => k.key === key).x;
// w: { cam, vw, play, me, riding, calm }  play: it is a dry day and the sun is up
export function stepGrove(dt, w) {
  const L = w.cam - 60, R = w.cam + w.vw + 60, seen = R > 690 && L < 1130; swing += dt;
  for (const k of KIDS) { k.hi = Math.max(0, k.hi - dt * 0.7); k.tag = Math.max(0, k.tag - dt * 0.45); }
  if (!w.play && stop === null) { mounted = false; for (const k of KIDS) if (k.on && (go(k, k.x > (L + R) / 2 ? R + 40 : L - 40, G + 58, 120, dt) || k.x < L || k.x > R)) k.on = false; return; } // home, out of the rain or before dark
  KIDS.forEach((k, i) => { if (!k.on) { k.on = true; if (seen && !fresh) { k.x = (HOME > (L + R) / 2 ? R : L) + (HOME > (L + R) / 2 ? i : -i) * 30; k.y = G + 50; } else mounted = k === jhumpa || mounted; } }); fresh = false;
  if (stop !== null) { mounted = false; for (const [k, d, y] of STAND) if (go(k, stop + d, G + y, 190, dt)) k.dir = -1; return; }
  if (!waved && w.riding && Math.abs(w.me - HOME) < 210) { waved = true; for (const k of KIDS) k.hi = 1; } if (Math.abs(w.me - HOME) > 700) waved = false;
  // Montu and Phuli play tag, round and round. Every now and then the other one is "it".
  rest -= dt; if (rest < -8) { rest = 2.4; turn *= -1; montu.hi = phuli.hi = 0.8; }
  if (rest <= 0 && !w.calm) u += dt * 0.62 * turn;
  [[phuli, 0.62 * turn], [montu, 0]].forEach(([k, o]) => { const a = u + o, x = HOME + Math.cos(a) * WIDE, y = G + 13 + Math.sin(a) * 8; if (Math.hypot(k.x - x, (k.y - y) * 3) > 26) return void go(k, x, y, 150, dt); const was = k.x; k.x = x; k.y = y; if (rest > 0 || w.calm) { k.walk = Math.max(0, k.walk - dt * 6); return; } const v = Math.abs(x - was) / dt; if (v > 4) k.dir = Math.sign(x - was); k.walk = 1; k.step += Math.max(50, v) * dt * 0.21; });
  if (!mounted && go(jhumpa, seat() - 6, G + 14, 130, dt)) mounted = true;
  if (go(laltu, 1004, G + 13, 120, dt)) laltu.dir = -1; if (Math.sin(swing * 0.35) > 0.985 && !laltu.hi) laltu.hi = 1;
}
// The swing hangs from the big tree, which slides a little as the view moves.
let hang = tree.x + tree.swing[0]; const seat = () => hang, ROPE = 131;
export function drawGrove(c, t, L, R, treeX, calm) {
  hang = treeX + tree.swing[0]; if (R < 640 || L > 1200) { if (!KIDS.some(k => k.on && k.x > L - 60 && k.x < R + 60)) return; }
  const sits = mounted && jhumpa.on, a = calm ? 0.1 : Math.sin(swing * 1.75) * (sits ? 0.36 : 0.03); if (sits) { jhumpa.x = hang - Math.sin(a) * ROPE; jhumpa.y = G + 12; }
  swinging(c, sits ? jhumpa : null, hang, G - 6 - tree.swing[1], ROPE, a, t);
}
// back: the ones behind the fence. Otherwise those who have come out on to the lane.
export function drawKids(c, t, L, R, back, talking) {
  for (const k of [...KIDS].sort((a, b) => a.y - b.y)) if (k.on && !(k === jhumpa && mounted) && k.y < G + 24 === back && k.x > L - 60 && k.x < R + 60) cast(c, { ...k, talk: talking === k.key ? 1 : 0, book: k === montu && stop !== null }, t);
}
// returns the child who was touched
export function kidAt(x, y) { const k = [...KIDS].sort((a, b) => b.y - a.y).find(k => k.on && Math.abs(x - k.x) < 24 && y < k.y + 4 && y > k.y - 104); if (!k) return null; k.hi = k.tag = 1; return k.key; }
