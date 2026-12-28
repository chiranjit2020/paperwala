// The morning after missed papers or unlit lamps, the neighbours gather round the paperwala and complain.
import { G } from './paint.js';
import { neighbour } from './people.js';

const noon = k => new Date(`${k}T12:00`), gap = (a, b) => Math.round((noon(b) - noon(a)) / 864e5);
// One missed paper is enough. Lamps are forgiven until three nights in a row stay dark.
// save.last: the day of the last papers. save.night: the last night the lamps were lit. save.dark: the night the count starts from,
// for a player who has never lit them or has just been told. All are date keys.
const NIGHTS = 3;
export function missed(save, today, lastNight) {
  if (!save.done || !save.last || save.heard === today) return null;
  const papers = Math.max(0, gap(save.last, today) - 1), since = [save.night, save.dark].filter(Boolean).sort().at(-1), lamps = !!since && gap(since, lastNight) >= NIGHTS;
  return papers || lamps ? { papers, lamps } : null;
}

// who, where they stand, how far down the lane, and which way they look
const SPOTS = [[3, 58, 60, 1], [0, 242, 56, -1], [1, 306, 74, -1], [2, 372, 60, -1]];
const crowd = [];
let leaving = false;
export function gather(signs, still) {
  leaving = false; crowd.length = 0;
  SPOTS.forEach(([i, x, y, dir], n) => crowd.push({ i, x, y, dir, from: dir > 0 ? -190 : 330, k: still ? 1 : -n * 0.16, sign: n === 0 ? signs[0] : n === 2 ? signs[1] : '' }));
}
export const disperse = () => { leaving = true; };
export const spot = i => crowd.find(p => p.i === i);
export const settled = () => crowd.every(p => p.k >= 1);
export const gathered = () => crowd.length > 0;
export function stepCrowd(dt) {
  if (!crowd.length) return;
  for (const p of crowd) p.k = Math.min(1, p.k + (leaving ? -dt : dt) * 0.6);
  if (leaving && crowd.every(p => p.k <= 0)) crowd.length = 0;
}

function placard(c, x, y, text, t, n) {
  const words = text.split(' '), cut = Math.ceil(words.length / 2), rows = words.length > 1 ? [words.slice(0, cut).join(' '), words.slice(cut).join(' ')] : words;
  c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2.6 + n) * 0.07);
  c.lineCap = 'round'; c.strokeStyle = '#7a5330'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -36); c.lineTo(0, -164); c.stroke(); c.translate(0, -26);
  c.font = '700 13px Vesper,serif'; const w = Math.max(...rows.map(q => c.measureText(q).width)) + 18, h = rows.length * 15 + 11;
  c.fillStyle = '#f6ead0'; c.strokeStyle = 'rgba(86,56,40,.75)'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(-w / 2, -136 - h); c.lineTo(w / 2 + 1, -138 - h); c.lineTo(w / 2 - 1, -136); c.lineTo(-w / 2 + 1, -134); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#a8382a'; c.textAlign = 'center'; rows.forEach((q, i) => c.fillText(q, 0, -136 - h + 17 + i * 15)); c.restore();
}
// talking: the person whose bubble is open, or -1
export function drawCrowd(c, t, talking, calm) {
  for (const p of [...crowd].sort((a, b) => a.y - b.y)) {
    if (p.k <= 0) continue;
    const e = p.k * (2 - p.k), walk = p.k < 1, x = p.x + p.from * (1 - e), hop = calm ? 0 : walk ? Math.abs(Math.sin(t * 9 + p.i)) * 3 : leaving ? 0 : Math.max(0, Math.sin(t * 5 + p.i * 1.7)) * (talking === p.i ? 3 : 1.5);
    if (p.sign) placard(c, x - p.dir * 20, G + p.y - hop, p.sign, calm ? 0 : t, p.i);
    c.save(); c.translate(x, 0); c.scale((leaving ? -1 : 1) * -p.dir, 1); // drawn facing left; they turn to go home
    neighbour(c, p.i, 0, G + p.y - hop, 1, t, talking === p.i ? 1 : 0, (t + p.i) % 3.7 < 0.13, 0); c.restore();
  }
}
