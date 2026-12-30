// What the story of Days 38 to 60 brings to the lane: visitors at the tea stall, a letter box, a welcome arch, and a table for the lane's book.
import { G, AT, LAMP, wash, ink, ell, curve, rect } from './paint.js';
import { part, put } from './people.js';
import { cast, cyclist } from './town.js';

const one = { depth: 1, blooms: 0 }, two = { depth: 2, blooms: 2 }, ARCH = 1612, HALF = 104, TABLE = 2366, SPOT = AT.tea + 92;
let A = null;
export function buildStory() {
  const marigold = (x, a, b, n) => { for (let i = 0; i <= n; i++) { const k = i / n; wash(x, ell(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + Math.sin(k * Math.PI) * 9, 4.4, 4.2, 8), i % 2 ? '#f0a030' : '#e8742e', one); } };
  A = {
    box: part(40, 46, 20, 44, x => { wash(x, [[-13, -30], [0, -40], [13, -30]], '#35607e', one); wash(x, rect(-12, -31, 24, 30), '#4f86a8', two); wash(x, rect(-8, -25, 16, 3.4), '#23323c', one); wash(x, rect(-7, -17, 14, 10), '#fbf5e6', one); for (const q of [-14, -11]) ink(x, [[-4, q], [4, q]], 0.9, 0.6); }),
    pole: part(20, 212, 10, 204, x => { wash(x, rect(-4, -200, 8, 202), '#c3a25c', two); for (let i = 1; i < 7; i++) ink(x, [[-4, -i * 29], [4, -i * 29]], 1.4, 0.5); }),
    top: part(262, 92, 131, 80, x => {
      wash(x, [...curve([-HALF - 10, 0], [0, -62], [HALF + 10, 0], 18), ...curve([HALF - 4, 2], [0, -48], [-HALF + 4, 2], 18)], '#d8523f', two);
      for (let i = 0; i < 13; i++) { const k = i / 12, a = -HALF + 2 * HALF * k, b = -Math.sin(k * Math.PI) * 27 - 3; wash(x, ell(a, b, 6, 5.6, 9), i % 2 ? '#f0a030' : '#f6d04e', one); }
    }),
    cloth: part(222, 52, 111, 6, x => { wash(x, rect(-HALF, 0, HALF * 2, 34), '#fbf0d2', two); ink(x, [[-HALF + 4, 4], [HALF - 4, 4]], 1.6, 0.7, '#c8553c'); ink(x, [[-HALF + 4, 30], [HALF - 4, 30]], 1.6, 0.7, '#c8553c'); marigold(x, [-HALF, 35], [0, 35], 11); marigold(x, [0, 35], [HALF, 35], 11); }),
    table: part(96, 60, 48, 52, x => { for (const q of [-34, 29]) wash(x, rect(q, -36, 5, 38), '#7a5636', one); wash(x, rect(-41, -41, 82, 7), '#b08250', two); wash(x, [[-30, -41], [30, -41], [27, -24], [-27, -24]], '#e9dcc0', one); ink(x, [[-27, -28], [27, -28]], 1.4, 0.7, '#c8553c'); }),
    book: part(54, 26, 27, 20, x => { wash(x, [[-22, 0], [22, 0], [20, -5], [-20, -5]], '#8c3a30', one); wash(x, [...curve([-20, -4], [-10, -11], [0, -5], 7), ...curve([0, -5], [10, -11], [20, -4], 7)], '#fffaf0', one); ink(x, [[0, -6], [0, -1]], 1.2, 0.7); for (const q of [-14, 6]) for (const r of [-7, -5]) ink(x, [[q, r], [q + 8, r]], 0.8, 0.5); }),
    shut: part(54, 26, 27, 20, x => { wash(x, rect(-18, -9, 36, 9), '#8c3a30', two); wash(x, rect(-17, -7, 35, 4), '#fffaf0', one); ink(x, [[2, -9], [2, 0]], 2, 0.8, '#4f86a8'); }),
    art: part(64, 58, 32, 54, x => { // the two paperwalas
      wash(x, rect(-27, -48, 54, 48), '#8a6242', two); wash(x, rect(-23, -44, 46, 40), '#fffaf0', one); wash(x, rect(-22, -43, 44, 22), '#a9cbd6', one); wash(x, rect(-22, -21, 44, 16), '#cf8a5c', one);
      for (const [q, k, h] of [[-10, '#f1e8d4', '#f0ebe0'], [11, '#d59b38', '#2b1b16']]) { for (const w of [-6, 7]) ink(x, ell(q + w, -11, 4.6, 4.6, 10), 1.1, 0.9, '#23746c'); ink(x, [[q - 6, -11], [q, -17], [q + 7, -11]], 1.1, 0.9, '#23746c'); ink(x, [[q, -26], [q - 1, -18]], 4, 0.95, k); wash(x, ell(q, -30, 4, 4.2, 9), '#96613f', one); wash(x, ell(q - 0.6, -32.6, 4, 2.4, 9), h, one); }
    }),
  };
}
// Where somebody stands when the story brings them to the tea stall. Rini is already on her bench, and on Day 51 Subal is on his bicycle.
export const beside = 156;
export const guestAt = (day, g) => (!g ? {} : g === 'rini' ? { w: 2, at: AT.tea - 146 } : day === 51 ? { at: AT.tea - 46 - beside, up: 60 } : { at: SPOT });
const friend = (key, x, dir = -1) => ({ key, x, y: G + 44, dir, step: 0, walk: 0, hi: 0, tag: 0 });
export function drawSubal(c, day, me, t, talk) { cyclist(c, 'subal', me.x - beside, G + 88, { roll: me.roll, ped: me.pedal, talk }, t); }
// w: { L, R, guest, talk, arch, night }
export function drawStory(c, day, t, w) {
  if (!A) return; const seen = (x, m) => x > w.L - m && x < w.R + m;
  if (day > 47 && day < 52 && seen(ARCH, 160)) {
    const y = G + 36; for (const q of [-HALF, HALF]) { c.save(); c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(ARCH + q + 2, y + 2, 12, 3, 0, 0, 7); c.fill(); c.restore(); put(c, A.pole, ARCH + q, y); }
    if (day > 48) { put(c, A.top, ARCH, y - 196); put(c, A.cloth, ARCH, y - 196, Math.sin(t * 1.3) * 0.004); c.save(); c.fillStyle = '#a8332a'; c.textAlign = 'center'; c.font = 'bold 21px Georgia,serif'; c.fillText(w.arch === 'home' ? 'WELCOME HOME' : 'WELCOME, SUBAL', ARCH, y - 172, 196); c.restore(); }
  }
  if (day > 40 && seen(LAMP - 35, 60)) put(c, A.box, LAMP - 35, G - 48);
  if (day > 56 && seen(TABLE, 90)) {
    const y = G + 38; c.save(); c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(TABLE, y + 1, 44, 5, 0, 0, 7); c.fill(); c.restore(); put(c, A.table, TABLE, y); if (day > 60) put(c, A.art, TABLE + 14, y - 40); put(c, w.night ? A.shut : A.book, TABLE - (day > 60 ? 20 : 4), y - 40);
  }
  if (w.guest && day !== 51) { const talk = w.talk === w.guest ? 1 : 0; if (w.guest === 'subal') cast(c, friend('malati', SPOT + 50), t); cast(c, { ...friend(w.guest, SPOT), talk }, t); }
}
// Returns what was tapped, or null.
export function storyAt(x, y, day) { return day > 56 && Math.abs(x - TABLE) < 44 && y > G - 50 && y < G + 42 ? 'book' : day > 40 && Math.abs(x - LAMP + 35) < 18 && y > G - 92 && y < G - 44 ? 'box' : null; }
