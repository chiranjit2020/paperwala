// The lunch hour. At one the bajar shuts, the women go home to cook, and smoke rises from the chimneys. The bajar opens again at four.
import { G, AT, HUTS, CHIMNEY } from './paint.js';
import { cast, resident } from './town.js';
import { neighbour } from './people.js';

export const isLunch = h => h >= 13 && h < 16;
const clamp = v => Math.max(0, Math.min(1, v)), COOKS = [['kamala', HUTS[2]], ['lady', HUTS[3]]], SMALL = 0.4, KITCHEN = AT.mashi - 78;
let fire = 0; // 0 cold, 1 cooking. The food is ready by three.
export function stepNoon(dt, h, shut) { const to = shut && h < 15 ? 1 : 0; fire = dt ? fire + (to - fire) * Math.min(1, dt * 0.5) : to; if (Math.abs(to - fire) < 0.01) fire = to; }

let soft = null;
function blob() { if (soft) return soft; soft = document.createElement('canvas'); soft.width = soft.height = 64; const x = soft.getContext('2d'), g = x.createRadialGradient(32, 32, 2, 32, 32, 32); g.addColorStop(0, 'rgba(112,108,118,.85)'); g.addColorStop(0.55, 'rgba(140,136,140,.45)'); g.addColorStop(1, 'rgba(150,146,150,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return soft; }
function smoke(c, x, y, t, s, wind, a = 1) {
  for (let i = 0; i < 9; i++) { const k = (t * 0.085 + i / 9 + x * 0.001) % 1, r = (9 + k * 27) * s, px = x + (Math.sin(k * 5 + i + t * 0.3) * 7 + k * k * (22 + wind * 90)) * s, py = y - k * 165 * s; c.globalAlpha = Math.sin(Math.PI * Math.min(1, k * 1.05 + 0.05)) * 0.95 * a * fire; c.drawImage(blob(), px - r, py - r, r * 2, r * 2); }
  c.globalAlpha = 1;
}
function stove(c, x, y, t, s) { // a clay stove with a pot on it
  c.save(); c.translate(x, y); c.scale(s, s); c.lineWidth = 2; c.strokeStyle = 'rgba(66,48,40,.7)';
  c.fillStyle = '#b5704a'; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(-24, -28, -15, -28); c.lineTo(15, -28); c.quadraticCurveTo(24, -28, 26, 0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#4a2f28'; c.beginPath(); c.ellipse(0, -5, 12, 11, 0, Math.PI, 0); c.fill(); for (let i = -1; i < 2; i++) { c.fillStyle = i ? '#ef8a2c' : '#ffd35c'; c.beginPath(); c.ellipse(i * 5, -7, 3.4, 6 + Math.sin(t * 9 + i * 2) * 1.8, 0, 0, 7); c.fill(); }
  c.fillStyle = '#6d6a70'; c.beginPath(); c.ellipse(0, -41, 23, 16, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#8d8a90'; c.beginPath(); c.ellipse(0, -53, 17, 5, 0, 0, 7); c.fill(); c.stroke(); c.restore();
}
// Far behind the lane, in the coordinates of the screen. farX: where a place in the distance is seen.
export function drawFarKitchens(c, t, farX, vw, wind) {
  if (fire < 0.02) return;
  for (const x of HUTS) { const q = farX(x); if (q > -90 && q < vw + 90) smoke(c, q + CHIMNEY[0], G - CHIMNEY[1], t, 0.9, wind); }
  for (const [k, x] of COOKS) { const q = farX(x); if (q < -80 || q > vw + 80) continue; const a = resident(k); c.save(); c.globalAlpha = fire; stove(c, q - 78, G - 33, t, 0.42); c.translate(q - 54, G - 32); c.scale(SMALL, SMALL); cast(c, { ...a, x: 0, y: 0, dir: -1, walk: 0, talk: 0, tag: 0, hold: false }, t); c.restore(); smoke(c, q - 78, G - 60, t, 0.4, wind, 0.8); }
}
// Mashima in her kitchen, seen through the arch on the left.
export function drawKitchen(c, t, wind, greet = 0) {
  if (fire < 0.02) return; const x = KITCHEN; c.save(); c.globalAlpha = fire;
  c.beginPath(); c.moveTo(x - 24, G - 51); c.lineTo(x - 24, G - 92); c.quadraticCurveTo(x, G - 140, x + 24, G - 92); c.lineTo(x + 24, G - 51); c.closePath(); c.clip();
  const g = c.createRadialGradient(x - 14, G - 52, 4, x - 14, G - 52, 70); g.addColorStop(0, `rgba(255,186,92,${0.75 + Math.sin(t * 7) * 0.08})`); g.addColorStop(1, 'rgba(120,70,58,.2)'); c.fillStyle = g; c.fillRect(x - 30, G - 145, 60, 100);
  c.save(); c.translate(x + 5, G + 2); c.scale(0.72, 0.72); neighbour(c, 3, 0, 0, fire, t, 0, (t + 3) % 3.7 < 0.13, greet); c.restore(); stove(c, x - 14, G - 40, t, 0.46); c.restore();
  smoke(c, AT.mashi + 112, G - 212, t, 0.85, wind);
}
// Who was touched: 'kamala' or 'lady' at her hut, 'mashi' in her kitchen. px, py are on the screen, wx is in the lane.
export function cookAt(px, wx, y, farX) {
  if (fire < 0.5) return ''; if (Math.abs(wx - KITCHEN) < 27 && y > G - 135 && y < G - 30) return 'mashi';
  return COOKS.find(([, x]) => Math.abs(px - farX(x) + 60) < 40 && y > G - 96 && y < G - 24)?.[0] || '';
}
