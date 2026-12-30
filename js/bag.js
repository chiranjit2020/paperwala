// The bag under the lamp post: a story of nine mornings that begins after the thief runs away from Bhulu, and ends with a repair shop beside the tea stall.
// It moves on by one step with each round, whatever the day number is. save.bag = { n: the last step told, on: that paper's date, who, note, news }
import { G, AT, LAMP, wash, ink, ell, curve, rect } from './paint.js';
import { cast } from './town.js';

export const ask = Math.max(0, Math.min(10, parseInt(new URLSearchParams(location.search).get('bag')) || 0)); // ?bag=1 to 10 previews one morning without saving it
export const BAG_STOP = AT.tea + 35, SPOT = [LAMP - 64, G + 66], SHOP = AT.tea + 190, OPEN = 9;
export const seenThief = save => !!save.films?.includes('chor');
// It waits for day 3, so that Mishti the goat is home again when Mashima talks about her gate.
// 0 not begun, 1 to 9 the morning that is told today, 10 the shop is simply there
export function stageOf(save, today, done, day) {
  if (ask) return ask; const b = save.bag; if (b) return b.on === today ? b.n : Math.min(10, b.n + 1);
  return !done && day > 2 && (seenThief(save) || day >= 6) ? 1 : 0;
}

/* ---------- the shop, painted into the lane ---------- */
const one = { depth: 1, blooms: 0 };
export function paintShop(c, stage, post) {
  if (stage < OPEN - 1) return; const x = SHOP, g = G + 4, open = stage >= OPEN;
  wash(c, ell(x, g + 4, 62, 9, 18), '#5a4a48', { a: 0.22, depth: 1, blooms: 0, rim: 0 });
  if (open) { // a woven mat for a wall, a shelf, and things waiting to be mended
    wash(c, rect(x - 46, g - 134, 92, 132), '#cdb07a', { a: 0.95, blooms: 4 }); for (let i = 0; i < 8; i++) ink(c, [[x - 45, g - 122 + i * 15], [x + 45, g - 122 + i * 15]], 1, 0.28); for (let i = 0; i < 7; i++) ink(c, [[x - 38 + i * 13, g - 133], [x - 38 + i * 13, g - 4]], 1, 0.2);
    wash(c, rect(x - 42, g - 103, 84, 5), '#8d6b48', { ...one, under: false });
    wash(c, ell(x - 31, g - 114, 9, 9, 14), '#f7efdc', { ...one, under: false }); ink(c, [[x - 31, g - 120], [x - 31, g - 114], [x - 27, g - 112]], 1.6, 0.9); // a clock
    wash(c, rect(x + 6, g - 120, 27, 17), '#a8433a', { ...one, under: false }); wash(c, ell(x + 14, g - 111, 5, 5, 10), '#e8d9b4', { ...one, under: false }); ink(c, [[x + 28, g - 120], [x + 36, g - 132]], 1.4, 0.8); // a radio
  }
  for (const q of [-49, 45]) { wash(c, rect(x + q, g - 142, 6, 146), '#c3a25c', { depth: 2, blooms: 1 }); for (let i = 1; i < 5; i++) ink(c, [[x + q, g - i * 28], [x + q + 6, g - i * 28]], 1.4, 0.5); }
  wash(c, [[x - 60, g - 134], [x - 50, g - 160], [x + 50, g - 160], [x + 62, g - 134]], '#b5694c', { blooms: 5 }); for (let i = 0; i < 9; i++) ink(c, [[x - 44 + i * 11, g - 159], [x - 52 + i * 13, g - 135]], 1, 0.35);
  if (open) {
    wash(c, rect(x - 46, g - 164, 70, 29), '#f3e6c4', { ...one, under: false }); c.save(); c.fillStyle = '#35606c'; c.font = 'bold 11px Georgia,serif'; c.textAlign = 'center'; c.fillText("KHOKON'S", x - 11, g - 151.5); c.fillText('REPAIRS', x - 11, g - 140); c.restore();
    c.save(); c.lineWidth = 3; for (const [a, b, r, k] of [[-39, -78, 10, '#3b3636'], [-37, -72, 10, '#6a5a50']]) { c.strokeStyle = k; c.beginPath(); c.ellipse(x + a, g + b, r * 0.7, r * 1.3, 0.1, 0, 7); c.stroke(); } c.restore(); // cycle tubes on a nail
    for (const q of [-38, 32]) wash(c, rect(x + q, g - 44, 6, 46), '#8d6b48', one); wash(c, rect(x - 46, g - 52, 92, 9), '#b08250', { depth: 2, blooms: 2, under: false });
    wash(c, rect(x - 28, g - 34, 34, 34), '#a97f4a', { depth: 2, blooms: 2 }); ink(c, [[x - 28, g - 23], [x + 6, g - 23]], 1.4, 0.5); ink(c, [[x - 28, g - 12], [x + 6, g - 12]], 1.4, 0.5); // a crate
  } else { for (let i = 0; i < 3; i++) ink(c, [[x - 40, g + 9 - i * 4], [x + 34, g + 6 - i * 4]], 5, 0.95, i % 2 ? '#c3a25c' : '#b3924e'); }
  if (post) wash(c, rect(LAMP - 39, G - 176, 8, 210), '#6b5a4c', { depth: 2, blooms: 1 }); // the lamp post stands in front
}

/* ---------- what lies under the lamp ---------- */
function plate(c, x, y, full) {
  c.save(); c.translate(x, y); c.strokeStyle = 'rgba(60,60,70,.75)'; c.lineWidth = 1.2; c.fillStyle = '#c9ced0'; c.beginPath(); c.ellipse(0, 0, 25, 6, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#e2e6e6'; c.beginPath(); c.ellipse(0, -1, 18, 3.8, 0, 0, 7); c.fill();
  if (full) { // rice and vegetables, half under a banana leaf
    c.fillStyle = '#fffaf0'; c.beginPath(); c.moveTo(-18, -2); c.quadraticCurveTo(-12, -13, -1, -12); c.quadraticCurveTo(8, -11, 12, -2); c.fill(); c.stroke(); for (const [q, r, k] of [[8, 4, '#d98a2e'], [14, 3.4, '#c8402f'], [11, 3, '#e2b04a']]) { c.fillStyle = k; c.beginPath(); c.arc(q, -5, r, 0, 7); c.fill(); }
    c.fillStyle = '#6f9a4a'; c.strokeStyle = 'rgba(50,80,40,.8)'; c.beginPath(); c.moveTo(-30, -4); c.quadraticCurveTo(-20, -20, 6, -15); c.quadraticCurveTo(-4, -4, -30, -4); c.fill(); c.stroke(); c.strokeStyle = '#a9c47a'; c.beginPath(); c.moveTo(-28, -5); c.quadraticCurveTo(-14, -12, 4, -14); c.stroke();
  }
  c.restore();
}
function note(c, x, y) { c.save(); c.translate(x, y); c.rotate(-0.12); c.fillStyle = '#fffaf0'; c.strokeStyle = 'rgba(74,59,50,.7)'; c.lineWidth = 1.1; c.beginPath(); c.rect(-11, -8, 22, 14); c.fill(); c.stroke(); c.lineWidth = 1; for (const q of [-4, -0.5, 3]) { c.beginPath(); c.moveTo(-7, q); c.lineTo(q > 2 ? 2 : 7, q); c.stroke(); } c.restore(); }
function mendedThings(c, x, y) { // on a cloth: a lamp, a pencil box, spectacles
  c.save(); c.translate(x, y); c.lineWidth = 1.2; c.strokeStyle = 'rgba(74,48,34,.7)'; c.fillStyle = '#c8553c'; c.beginPath(); c.moveTo(-46, 6); c.lineTo(-38, -7); c.lineTo(42, -7); c.lineTo(50, 6); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.arc(-26, -29, 7, Math.PI, 0); c.stroke(); c.fillStyle = '#ffe6a0'; c.beginPath(); c.ellipse(-26, -15, 6, 9, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5b6b66'; c.fillRect(-33, -7, 14, 5); c.fillRect(-31, -27, 10, 4);
  c.fillStyle = '#4f86a8'; c.beginPath(); c.roundRect(-10, -9, 28, 9, 2); c.fill(); c.stroke(); c.fillStyle = '#f2c94a'; c.fillRect(-5, -7, 18, 2);
  c.strokeStyle = '#3b3030'; c.lineWidth = 1.8; for (const q of [27, 38]) { c.beginPath(); c.arc(q, -3, 4.6, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(31.6, -3); c.lineTo(33.4, -3); c.stroke(); c.restore();
}

/* ---------- who is there ---------- */
const guy = (key, x, y, dir) => ({ key, x, y, dir, step: 0, walk: 0, hi: 0, tag: 0, talk: 0 });
const khokon = guy('khokon', SHOP, G, -1), nitai = guy('nitai', LAMP - 88, G + 52, 1), poltu = guy('poltu', LAMP - 28, G + 56, -1);
let there = [];
export function stepBag(dt) { for (const k of [khokon, nitai, poltu]) { k.hi = Math.max(0, k.hi - dt * 0.7); k.tag = Math.max(0, k.tag - dt * 0.45); } }
export const where = key => ({ khokon, nitai, poltu })[key], greet = key => { where(key).hi = 1; };
// w: { stage, told, left, riding, awake, open: the bag has been opened, stage actors away, sack(x, y) }
export function drawBag(c, t, w, L, R) {
  there = []; if (LAMP < L - 80 || AT.tea > R + 80) return; const [x, y] = SPOT, s = w.stage;
  if (w.left || (s === 1 && !w.told)) w.sack(x, y);
  if (s === 2 && !w.told) { w.sack(x - 14, G + 36); if (w.open) mendedThings(c, x + 50, G + 46); }
  if (s === 5) { plate(c, x, y, true); if (w.note) note(c, x + 34, y); } if (s === 6) { plate(c, x, y, false); note(c, x + 34, y); }
  if (!w.awake) return; const add = (k, o) => { Object.assign(k, o); there.push(k); };
  if (s === 4 && w.riding) { add(nitai, {}); add(poltu, {}); }
  if (s === 7 && (w.riding || w.told)) add(khokon, { x: x + 6, y: G + 56, dir: -1, hammer: 0 });
  if (s === 8) add(khokon, { x: SHOP - 8, y: G + 34, dir: 1, hammer: w.talk ? 0 : t % 9 < 6 ? t : 0 });
  if (s >= OPEN && !w.away) add(khokon, { x: SHOP - 6, y: G - 2, dir: w.talk ? -1 : 1, hammer: w.talk ? 0 : t % 11 < 7 ? t : 0 });
  for (const k of there) { k.talk = w.talk === k.key ? 1 : 0; c.save(); if (k === khokon && s >= OPEN) { c.beginPath(); c.rect(SHOP - 70, G - 220, 140, 172); c.clip(); } cast(c, k, t); c.restore(); } // in the shop he stands behind his table
}
export function bagFolkAt(x, y) { const k = there.find(k => Math.abs(x - k.x) < 24 && y < k.y + 4 && y > k.y - 135); if (k) k.hi = k.tag = 1; return k ? k.key : null; }
export const mendersLamp = [SHOP + 38, G - 112];
export function drawMendersLamp(c) { const [x, y] = mendersLamp; c.save(); c.strokeStyle = '#4a3f3a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x, y - 20); c.lineTo(x, y - 12); c.arc(x, y - 6, 6, -Math.PI / 2, Math.PI * 1.5); c.stroke(); c.fillStyle = '#ffe6a0'; c.beginPath(); c.ellipse(x, y + 4, 5, 7, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5b6b66'; c.fillRect(x - 6, y + 10, 12, 4); c.restore(); }
