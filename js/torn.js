// Torn Page: the front page has arrived in pieces. Slide them until the paper reads properly again.
// Same shape as puzzle.js: mount(el, page, { onStep, onDone }) returns { reset, hint }.
import { rng } from './paint.js';
import { noise } from './edges.js';
const S = 320, B = 14; // page size, and the room around each piece for torn edges and shadow
export const gridFor = n => (n < 9 ? [2, 3] : n < 17 ? [3, 3] : [3, 4]); // columns, rows

function wrap(c, text, w) {
  const out = []; let line = '';
  for (const t of text.split(' ')) { const next = line ? line + ' ' + t : t; if (line && c.measureText(next).width > w) { out.push(line); line = t; } else line = next; }
  return line ? [...out, line] : out;
}
// The whole page, painted once. photo(c, w, h) prints the picture.
function print(q, { h, b, strap, photo }) {
  const cv = document.createElement('canvas'); cv.width = cv.height = Math.round(S * q); const c = cv.getContext('2d'); c.scale(q, q);
  const g = c.createLinearGradient(S, 0, 0, S); g.addColorStop(0, '#f8f0dc'); g.addColorStop(0.5, '#f3e8cf'); g.addColorStop(1, '#e6d5b0'); c.fillStyle = g; c.fillRect(0, 0, S, S);
  const ink = '#4a3b32'; c.fillStyle = c.strokeStyle = ink; c.textBaseline = 'alphabetic'; c.textAlign = 'center'; c.font = '27px Rozha,Georgia,serif'; c.fillText('The Shiulipur Patrika', S / 2, 31, S - 24);
  c.lineWidth = 1.2; c.strokeRect(12, 40, S - 24, 0.01); c.strokeRect(12, 56, S - 24, 0.01); c.font = '11.5px Vesper,Georgia,serif'; c.textAlign = 'left'; c.fillText(strap[0], 13, 52); c.textAlign = 'right'; c.fillText(strap[1], S - 13, 52); c.textAlign = 'left';
  let f = 27, head; do { c.font = `${--f}px Rozha,Georgia,serif`; head = wrap(c, h, S - 26); } while (head.length > 3 && f > 18);
  let y = 60; for (const l of head) c.fillText(l, 13, (y += f * 1.03));
  c.font = '13px Vesper,Georgia,serif'; const body = wrap(c, b, S - 26); let by = S - 12 - (body.length - 1) * 16; const top = y + 9, tall = by - 16 - top;
  if (tall > 30) { c.save(); c.translate(13, top); c.beginPath(); c.rect(0, 0, S - 26, tall); c.clip(); photo(c, S - 26, tall); c.restore(); c.lineWidth = 1; c.strokeRect(13, top, S - 26, tall); }
  for (const l of body) { c.fillText(l, 13, by); by += 16; }
  return cv;
}
// Tear lines: one wandering line for every inner border, shared by the two pieces it separates.
function tear(R, C, N) {
  const w = S / C, h = S / N, at = Array.from({ length: N + 1 }, (_, y) => Array.from({ length: C + 1 }, (_, x) => [x * w + (x % C ? (R() - 0.5) * 22 : 0), y * h + (y % N ? (R() - 0.5) * 18 : 0)]));
  const line = (a, b, torn) => {
    if (!torn) return [a, b]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 2.4), big = noise(R, L * 2, 24), mid = noise(R, L * 2, 8), fine = noise(R, L * 2, 3), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L;
    return Array.from({ length: n + 1 }, (_, i) => { const k = i / n, o = Math.min(1, k * 7, (1 - k) * 7) * (big(k * L) * 5 + mid(k * L) * 2 + fine(k * L) * 0.8); return [a[0] + (b[0] - a[0]) * k + nx * o, a[1] + (b[1] - a[1]) * k + ny * o]; });
  };
  const across = at.map((r, y) => r.slice(0, -1).map((p, x) => line(p, r[x + 1], y % N))), down = at.slice(0, -1).map((r, y) => r.map((p, x) => line(p, at[y + 1][x], x % C)));
  const cut = []; for (let y = 0; y < N; y++) for (let x = 0; x < C; x++) cut.push({ x, y, sides: [[across[y][x], y > 0], [down[y][x + 1], x < C - 1], [[...across[y + 1][x]].reverse(), y < N - 1], [[...down[y][x]].reverse(), x > 0]] });
  return cut;
}
const run = (c, pts, move) => pts.forEach(([x, y], i) => (move && !i ? c.moveTo(x, y) : c.lineTo(x, y)));

export function mount(stage, page, { onStep, onDone }) {
  const [C, N] = page.grid, n = C * N, R = rng(page.seed), w = S / C, h = S / N, q = Math.min(2, devicePixelRatio || 1) * 1.1, cut = tear(R, C, N), pc = v => (v / S) * 100 + '%';
  stage.replaceChildren(); stage.classList.remove('won');
  // Shuffled so that nothing starts where it belongs.
  let first; do { first = cut.map((_, i) => i); for (let i = n - 1; i; i--) { const j = Math.floor(R() * (i + 1)); [first[i], first[j]] = [first[j], first[i]]; } } while (first.some((v, i) => v === i));
  let slot = [...first], done = false, held = null, picked = -1, whole = null, all = null; // slot[piece] = where it lies now
  const home = i => slot[i] === i, settled = () => slot.filter((v, i) => v === i).length;
  const els = cut.map((p, i) => {
    const e = document.createElement('button'), cv = document.createElement('canvas'); e.type = 'button'; e.className = 'piece'; e.style.width = pc(w + 2 * B); e.style.height = pc(h + 2 * B); e.style.setProperty('--r', `${((R() - 0.5) * 5).toFixed(1)}deg`);
    cv.width = Math.round((w + 2 * B) * q); cv.height = Math.round((h + 2 * B) * q); e.append(cv); e.onclick = ev => { if (!ev.detail) pick(i); }; stage.append(e); return e; // detail 0: keyboard or screen reader
  });
  function paint() {
    whole = print(q, page);
    cut.forEach((p, i) => {
      const c = els[i].firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 999, 999); c.setTransform(q, 0, 0, q, (B - p.x * w) * q, (B - p.y * h) * q);
      const shape = () => { c.beginPath(); p.sides.forEach(([s], k) => run(c, s, !k)); c.closePath(); };
      c.save(); c.shadowColor = 'rgba(58,42,48,.42)'; c.shadowBlur = 4 * q; c.shadowOffsetY = 1.6 * q; c.fillStyle = '#fffdf6'; shape(); c.fill(); c.restore();
      c.save(); shape(); c.clip(); c.drawImage(whole, 0, 0, S, S); c.lineJoin = 'round';
      for (const [s, torn] of p.sides) if (torn) { c.beginPath(); run(c, s, true); c.strokeStyle = 'rgba(150,120,80,.35)'; c.lineWidth = 6.4; c.stroke(); c.strokeStyle = '#fffdf6'; c.lineWidth = 4.8; c.stroke(); } // the pale fibre inside the paper
      c.restore();
    });
  }
  paint(); // painted again if the newspaper fonts were still on their way
  if (document.fonts && !['20px Rozha', '13px Vesper'].every(f => document.fonts.check(f))) Promise.all(['20px Rozha', '13px Vesper'].map(f => document.fonts.load(f))).then(() => { if (!done) paint(); }, () => {});

  function place() {
    els.forEach((e, i) => { const x = slot[i] % C, y = Math.floor(slot[i] / C); e.style.left = pc(x * w - B); e.style.top = pc(y * h - B); e.style.translate = ''; e.classList.toggle('home', home(i)); e.classList.toggle('picked', picked === i); e.setAttribute('aria-label', `Piece ${i + 1} of ${n}, row ${y + 1}, column ${x + 1}${home(i) ? ', in place' : picked === i ? ', picked up' : ''}`); if (home(i)) e.setAttribute('aria-disabled', 'true'); else e.removeAttribute('aria-disabled'); });
  }
  function tell(swapped) { onStep(settled(), n, swapped); }
  function swap(i, to) { // piece i goes to a place; whoever was there takes its old one
    const j = slot.indexOf(to); if (done || j === i || home(i) || home(j)) return place(); [slot[i], slot[j]] = [to, slot[i]]; picked = -1; place(); tell(true);
    if (settled() < n) return; done = true; all = document.createElement('canvas'); all.width = whole.width; all.height = whole.height; all.getContext('2d').drawImage(whole, 0, 0); all.className = 'whole'; stage.append(all); stage.classList.add('won'); onDone();
  }
  function pick(i) { if (done || home(i)) return; if (picked < 0) picked = i; else if (picked === i) picked = -1; else return swap(picked, slot[i]); place(); }
  const at = e => { const r = stage.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * S, ((e.clientY - r.top) / r.height) * S, S / r.width]; };
  const under = (x, y) => (x < 0 || y < 0 || x >= S || y >= S ? -1 : Math.floor(y / h) * C + Math.floor(x / w));
  stage.onpointerdown = e => { if (done || held) return; const [x, y] = at(e), i = slot.indexOf(under(x, y)); if (i < 0 || home(i)) return; held = { i, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }; try { stage.setPointerCapture(e.pointerId); } catch {} els[i].classList.add('held'); };
  stage.onpointermove = e => {
    if (!held || e.pointerId !== held.id) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; if (!held.moved && Math.hypot(dx, dy) < 7) return; held.moved = true; els[held.i].style.translate = `${dx}px ${dy}px`;
    const [x, y, k] = at(e), t = under(x, y), j = slot.indexOf(t); els.forEach((o, m) => o.classList.toggle('target', m === j && m !== held.i && !home(m)));
  };
  const drop = e => {
    if (!held || e.pointerId !== held.id) return; const { i, moved } = held; held = null; els.forEach(o => o.classList.remove('held', 'target')); if (e.type === 'pointercancel') return place();
    if (!moved) return pick(i); const [x, y] = at(e), t = under(x, y); picked = -1; if (t < 0) place(); else swap(i, t);
  };
  stage.onpointerup = stage.onpointercancel = drop;
  place(); tell(false);
  return {
    repaint() { paint(); if (all) all.getContext('2d').drawImage(whole, 0, 0); }, // after the browser has wiped the canvases
    reset() { if (done) return; slot = [...first]; picked = -1; place(); tell(false); },
    hint() { if (done) return; picked = -1; const i = slot.findIndex((v, k) => v !== k); swap(i, i); },
  };
}
