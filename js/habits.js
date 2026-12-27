// Small everyday habits of the lane. None of them changes the round, the score or the save.
import { AT, G } from './paint.js';
import { SEAT } from './people.js';
import { ASIDES } from './content.js';

export const tune = { odds: null }; // fixed odds, for checking
const roll = p => (tune.odds ?? Math.random()) < p;
// the same answer all day long
const daily = (key, salt) => { if (tune.odds !== null) return tune.odds; let h = 2166136261; for (const c of key + salt) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };

const st = { key: '', plain: -1, cup: false, wick: -1, porch: false, near: null, sit: 0, wag: 0 };
export function newDay(key) { if (st.key === key) return; Object.assign(st, { key, plain: daily(key, 'a') < 0.35 ? [0, 2, 3][Math.floor(daily(key, 'b') * 2.99)] : -1, cup: daily(key, 'c') < 0.5, wick: daily(key, 'd') < 0.45 ? [0, 1, 3][Math.floor(daily(key, 'e') * 2.99)] : -1 }); }
export const casts = i => i !== st.plain;
export const wick = (i, t, ahead) => i === st.wick && ahead ? 0.13 + Math.sin(t * 7) * 0.03 + Math.sin(t * 17) * 0.02 : 0;
export const other = n => ASIDES[n] && roll(0.25) ? ASIDES[n] : '';
export const warm = night => night && st.cup;
export const plate = day => roll(0.4) ? ASIDES.plate[day % ASIDES.plate.length] : '';

// w: { night, free, day, soon, cam, vw, lure, pets, still }. Returns { porch, talk }.
export function stepHabits(dt, w) {
  const due = w.soon < 4.5; if (due && !st.near) st.near = { go: roll(0.55) }; if (!due && st.near) st.near = null;
  const seat = AT.tea + SEAT, seen = seat > w.cam + 30 && seat < w.cam + w.vw - 30;
  if (st.sit > 0) { st.sit -= dt; if (!w.night || !w.free) st.sit = 0; }
  else if (w.night && w.free && seen && w.day >= 2 && !w.still && w.lure.t <= 0 && roll(dt / 75)) { st.sit = 11; Object.assign(w.lure, { x: seat, y: G - 62, to: 1, t: 9 }); }
  for (const p of w.pets) if (p.who !== 'putu') {
    if (p.seen > 0) { p.seen -= dt; if (p.ph === 'sit') p.hi = Math.max(p.hi, 0.18); }
    else if (p.on && !p.act && p.ph === 'sit' && roll(dt / 70)) { p.seen = 3.2; p.dir = -p.dir; }
  }
  return { porch: !!st.near?.go && !w.night, talk: st.sit > 1.5 };
}
export function drawCup(c, t) {
  const x = AT.tea + SEAT + 22, y = G - 27; c.save(); c.translate(x, y); c.fillStyle = '#b5683f'; c.strokeStyle = 'rgba(74,40,26,.8)'; c.lineWidth = 1.1; c.beginPath(); c.moveTo(-5, -11); c.lineTo(5, -11); c.lineTo(3.4, 0); c.lineTo(-3.4, 0); c.closePath(); c.fill(); c.stroke();
  for (let i = 0; i < 3; i++) { const a = (t * 0.22 + i / 3) % 1; c.fillStyle = `rgba(250,245,236,${0.5 * (1 - a) * Math.min(1, a * 5)})`; c.beginPath(); c.arc(Math.sin(a * 6 + i) * 3, -14 - a * 26, 2 + a * 4.5, 0, 7); c.fill(); } c.restore();
}
// does the cat walk around this time?
export const around = () => !roll(0.14);
// wet ground holds a little colour of whoever stands beside it
const COATS = { bhulu: '#c88d50', soshi: '#f1ece2' };
export function shine(c, x, y, rx, a, pets) { for (const p of pets) if (p.on && COATS[p.who] && Math.abs(p.x - x) < rx + 10) { c.save(); c.clip(); c.globalAlpha = a * 0.55; c.fillStyle = COATS[p.who]; c.beginPath(); c.ellipse(p.x, y - 1, 24, 4.5, 0, 0, 7); c.fill(); c.restore(); } }
