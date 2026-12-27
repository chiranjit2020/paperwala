// Draws real paper edges as crisp vector shapes behind each card, bubble and button.
import { rng, shade } from './paint.js';
import { blend } from './mood.js';
// the colours the hour and the weather have chosen
let P, D, I, A;
function look() {
  const style = getComputedStyle(document.documentElement);
  [P, D, I, A] = ['--paper', '--deep', '--ink', '--red'].map(name => style.getPropertyValue(name).trim());
}
const B = 20; // bleed around the element
export function noise(R, len, step) { // smooth closed 1-D noise, -1..1
  const n = Math.max(4, Math.round(len / step)), v = Array.from({ length: n }, () => R() * 2 - 1);
  return s => { const x = (s / len) * n, i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return v[i % n] * (1 - k) + v[(i + 1) % n] * k; };
}
// Walk a rounded rectangle; off(side, s, x, y) pushes each point outwards (+) or inwards (-).
export function outline(w, h, r, step, off) {
  const P = [], sides = [[r, 0, 1, 0, w - 2 * r, 't'], [w, r, 0, 1, h - 2 * r, 'r'], [w - r, h, -1, 0, w - 2 * r, 'b'], [0, h - r, 0, -1, h - 2 * r, 'l']]; let s = 0;
  sides.forEach(([x, y, dx, dy, len, side], i) => {
    const n = Math.max(1, Math.round(len / step));
    for (let k = 0; k < n; k++) { const d = (k / n) * len, X = x + dx * d, Y = y + dy * d, o = off(side, s + d, X, Y); P.push([X + dy * o, Y - dx * o]); }
    s += len;
    const cx = [w - r, w - r, r, r][i], cy = [r, h - r, h - r, r][i], a0 = -Math.PI / 2 + (i * Math.PI) / 2, m = Math.max(2, Math.round((r * 1.57) / step));
    for (let k = 0; k < m; k++) { const a = a0 + ((k / m) * Math.PI) / 2, o = off('c', s + (k / m) * r * 1.57, 0, 0); P.push([cx + Math.cos(a) * (r + o), cy + Math.sin(a) * (r + o)]); }
    s += r * 1.57;
  });
  return 'M' + P.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
}
const SHADE = '<filter id="s" x="-10%" y="-10%" width="120%" height="125%"><feGaussianBlur stdDeviation="2.2"/></filter>';

const KINDS = {
  // Note paper: cut on three sides, torn along the bottom so the pale fibre core shows.
  sheet(w, h, R) {
    const L = 2 * (w + h), a = noise(R, L, 46), b = noise(R, L, 13), c = noise(R, L, 4), d = noise(R, L, 9), e = noise(R, L, 30);
    const core = (side, s) => (side === 'b' ? a(s) * 3.4 + b(s) * 1.7 + c(s) * 0.7 : a(s) * 0.5);
    const face = (side, s) => (side === 'b' ? core(side, s) - 2.6 - Math.max(0, e(s)) * 4.5 - d(s) * 1.1 : core(side, s));
    return { r: 3, step: 2, core, face, paint: P, rim: shade(P, 0.75), hi: shade(P, 0.35), lo: blend(P, D, 0.7) };
  },
  // Newsprint: straight sides, tiny pinked teeth top and bottom from the press cutter.
  news(w, h, R) {
    const a = noise(R, 2 * (w + h), 90), T = 5;
    const f = (side, s) => a(s) * 0.5 + (side === 't' || side === 'b' ? (Math.abs(((s / T) % 1) - 0.5) * 2 - 0.5) * 2 : 0);
    return { r: 0.5, step: 2.5, face: f, paint: blend(P, D, 0.3), hi: shade(P, 0.12), lo: D, fold: true };
  },
  // Speech bubble: one smooth scissor cut, with the tail part of the same piece.
  bubble(w, h, R, el) {
    const a = noise(R, 2 * (w + h), 60), t = parseFloat(el.style.getPropertyValue('--tail')) || w / 2;
    const f = (side, s, x) => { const k = side === 'b' ? Math.max(0, 1 - Math.abs(x - t) / 9) : 0; return a(s) * 0.7 + k * 11; };
    return { r: 12, step: 2, face: f, paint: P, hi: shade(P, 0.4), lo: blend(P, D, 0.5) };
  },
  btn(w, h, R) { const a = noise(R, 2 * (w + h), 44); return { r: 8, step: 3, face: (q, s) => a(s) * 1, paint: A, hi: A, lo: blend(A, I, 0.12), flat: true }; },
  quiet(w, h, R) { const a = noise(R, 2 * (w + h), 44); return { r: 8, step: 3, face: (q, s) => a(s) * 1, paint: blend(P, D, 0.6), hi: blend(P, D, 0.25), lo: D, line: blend(D, I, 0.42), flat: true }; },
};
export function edge(el) {
  const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return; look();
  const kind = el.classList.contains('quiet') ? 'quiet' : el.classList.contains('btn') ? 'btn' : el.classList.contains('news') ? 'news' : el.id === 'bubble' ? 'bubble' : 'sheet';
  const k = KINDS[kind](w, h, rng(w * 7 + h * 3 + (el.textContent.length || 1)), el), face = outline(w, h, k.r, k.step, k.face), core = k.core && outline(w, h, k.r, k.step, k.core);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-B} ${-B} ${w + 2 * B} ${h + 2 * B}"><defs>${SHADE}<linearGradient id="g" x1="1" y1="0" x2="0" y2="1"><stop stop-color="${k.hi}"/><stop offset=".5" stop-color="${k.paint}"/><stop offset="1" stop-color="${k.lo}"/></linearGradient></defs>`
    + (k.flat ? '' : `<path d="${core || face}" transform="translate(0 3)" fill="${I}" opacity=".3" filter="url(#s)"/>`)
    + (core ? `<path d="${core}" fill="${k.rim}"/>` : '')
    + `<path d="${face}" fill="url(#g)"${k.line ? ` stroke="${k.line}" stroke-width="1.3"` : core ? ' stroke="' + blend(D, I, 0.3) + '" stroke-opacity=".35" stroke-width=".7"' : ''}/>`
    + (k.fold ? `<path d="M0 ${h / 2}H${w}" stroke="${I}" stroke-opacity=".07"/>` : '') + '</svg>';
  el.style.setProperty('--edge', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
}
// Redraws whenever a surface appears or changes size, before it is painted.
const watch = new ResizeObserver(list => list.forEach(e => edge(e.target)));
export const paper = el => watch.observe(el);
if (typeof document !== 'undefined') document.querySelectorAll('.sheet,.news,.btn,#bubble').forEach(paper);
