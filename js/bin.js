// The dustbin between the tea stall and the bajar. Now and then something lies on the lane near it: tap it, and it flies in.
import { G, LAMP, wash, ink, ell, rect } from './paint.js';
import { part, put } from './people.js';

export const BIN = LAMP + 108, BIN_Y = G + 34;
const KINDS = ['wrapper', 'peel', 'cup'], soft = { depth: 2, blooms: 2, rim: 0.5 }, one = { depth: 1, blooms: 0 };
let A = null, lid = 0, hop = 0, away = false, bit = null, next = 2, n = Math.floor(Math.random() * 3);
export function buildBin() {
  A = {
    body: part(56, 66, 28, 60, x => {
      wash(x, [[-19, -44], [19, -44], [16, -1], [-16, -1]], '#4f9a6a', { ...soft, blooms: 4 }); for (const q of [-12, 12]) ink(x, [[q * 1.1, -40], [q * 0.9, -4]], 1.1, 0.3, '#1f4a34');
      wash(x, rect(-15, -16, 30, 11), '#fbf5e6', one); x.fillStyle = '#2f6b4a'; x.font = 'bold 6.6px Georgia,serif'; x.textAlign = 'center'; x.fillText('USE ME', 0, -8.2);
      for (const q of [-6.5, 6.5]) { x.fillStyle = '#2b1b16'; x.beginPath(); x.ellipse(q, -32, 2.4, 3.1, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(q + 0.8, -33.2, 1, 0, 7); x.fill(); wash(x, ell(q * 1.75, -27, 2.8, 1.9, 8), '#e0604a', { a: 0.4, under: false, rim: 0, ...one }); }
      x.strokeStyle = '#2b1b16'; x.lineWidth = 1.5; x.lineCap = 'round'; x.beginPath(); x.moveTo(-4, -27.5); x.quadraticCurveTo(0, -23, 4, -27.5); x.stroke();
    }),
    lid: part(56, 24, 7, 18, x => { wash(x, [[-1, 0], [1, -6], [12, -10], [30, -10], [41, -6], [43, 0]], '#3f8458', soft); wash(x, rect(17, -14, 9, 5), '#2f6b4a', one); }),
    wrapper: part(26, 18, 13, 12, x => { wash(x, [[-9, -5], [-6, -7], [7, -6], [9, -3], [7, 2], [-7, 2], [-10, -1]], '#d8432f', one); ink(x, [[-4, -5], [-3, 1]], 1.6, 0.9, '#f2c94a'); ink(x, [[3, -5], [4, 1]], 1.6, 0.9, '#f2c94a'); }),
    peel: part(30, 22, 15, 16, x => { for (const p of [[[-1, -9], [-7, -5], [-12, 2], [-5, -1], [1, -4]], [[-1, -9], [3, -9], [9, -4], [12, 2], [5, -1]], [[-2, -8], [3, -8], [3, 3], [0, 5], [-2, 2]]]) wash(x, p, '#e9bf3a', one); wash(x, rect(-1, -12, 3, 4), '#7a5a2a', one); }),
    cup: part(26, 18, 13, 12, x => { wash(x, [[-9, -6], [6, -8], [7, 2], [-8, 1]], '#fbf5e6', one); wash(x, ell(7, -3, 2.6, 5, 9), '#d9c9a8', one); ink(x, [[-3, -7], [-2, 1]], 2, 0.8, '#4f94a8'); }),
  };
}

export function stepBin(dt, w) {
  hop = Math.max(0, hop - dt * 1.4); const open = bit?.fly !== undefined || hop > 0.55; lid += ((open ? 1 : 0) - lid) * Math.min(1, dt * 12);
  if (bit?.fly !== undefined) { bit.fly += dt * 1.7; if (bit.fly >= 1) { bit = null; hop = 1; next = 40 + Math.random() * 50; w.landed(); } return; }
  if (!bit && !w.night && w.idle && (next -= dt) <= 0) { bit = { kind: KINDS[n++ % 3], x: BIN + (Math.random() < 0.5 ? -62 - Math.random() * 14 : 52 + Math.random() * 10), y: G + 62 }; }
}
// The scene in the lane opens it too.
export const binOpen = () => { hop = 1; };
export const drawWrapper = (c, x, y, r = 0) => { if (A) put(c, A.wrapper, x, y, r); };
export function drawBin(c, t, L, R, busy) { // busy: a scene is using the bin, so other litter waits
  away = busy;
  if (!A || BIN < L - 120 || BIN > R + 120) return; const j = hop > 0 ? Math.abs(Math.sin(hop * 9)) * 4 * hop : 0;
  c.save(); c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(BIN + 1, BIN_Y, 22, 4.5, 0, 0, 7); c.fill(); c.restore();
  if (bit && !busy && bit.fly === undefined) { c.save(); c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(bit.x, bit.y + 2, 11, 2.6, 0, 0, 7); c.fill(); c.restore(); put(c, A[bit.kind], bit.x, bit.y, Math.sin(t * 1.4) * 0.05); }
  put(c, A.body, BIN, BIN_Y - j); put(c, A.lid, BIN - 21, BIN_Y - 44 - j, -lid * 1.15);
  if (bit?.fly !== undefined) { const k = Math.min(1, bit.fly); put(c, A[bit.kind], bit.x + (BIN - bit.x) * k, bit.y + (BIN_Y - 40 - bit.y) * k - Math.sin(k * Math.PI) * 62, k * 7, 1 - k * 0.3, 1 - k * 0.3); }
}
// Returns 'bin', or the kind of litter that was picked up.
export function binAt(x, y) {
  if (bit && !away && bit.fly === undefined && Math.hypot(x - bit.x, y - bit.y + 4) < 26) { bit.fly = 0; return bit.kind; }
  if (Math.abs(x - BIN) < 26 && y < BIN_Y + 6 && y > BIN_Y - 66) { hop = 1; return 'bin'; } return null;
}
