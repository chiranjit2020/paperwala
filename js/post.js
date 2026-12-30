// Mixed Post: the names on Gopal's letters cannot be read. A few clues tell which letter belongs to which house.
// Same shape as the other puzzles: mount(el, puzzle, { onStep, onDone }) returns { reset, hint }.
import { rng } from './paint.js';

const COLOURS = [['red', '#d9695a'], ['blue', '#7fa9cf'], ['yellow', '#efc75a'], ['green', '#8fb878'], ['white', '#fffaf0'], ['pink', '#eda3b4']];
const STAMPS = {
  bird: '<path d="M3 12c4 1 5-5 9-5 3 0 4 2 7 2-2 1-2 3-3 5-2 4-8 4-10 1z"/><path d="M10 16l-1 4m4-4v4"/>', flower: '<circle cx="12" cy="6.5" r="3.2"/><circle cx="17" cy="10.5" r="3.2"/><circle cx="15" cy="16" r="3.2"/><circle cx="9" cy="16" r="3.2"/><circle cx="7" cy="10.5" r="3.2"/><circle cx="12" cy="12" r="2.2" fill="#fff"/>',
  boat: '<path d="M2 15h20l-4 5H6z"/><path d="M12 13V3l7 10z"/>', fish: '<path d="M2 12c4-6 10-6 14 0-4 6-10 6-14 0z"/><path d="M15 12l6-5v10z"/><circle cx="6" cy="11" r="1" fill="#fff"/>',
  bell: '<path d="M5 17c2-2 1-5 2-8 1-5 9-5 10 0 1 3 0 6 2 8z"/><circle cx="12" cy="20" r="2"/>', leaf: '<path d="M4 20C3 9 9 4 20 4c0 11-5 17-16 16z"/><path d="M4 20L14 10" stroke="#fff"/>',
};
const shuffle = (a, R) => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const orders = n => { const out = [], go = (a, left) => { if (!left.length) return out.push(a); left.forEach((v, i) => go([...a, v], left.filter((_, k) => k !== i))); }; go([], [...Array(n).keys()]); return out; };

// houses: their names from the first to the last stop. T: the wording of the clues.
// A clue is { fits(at), text }, where at[letter] is the number of the house it lies at.
export function makePost(seed, houses, T) {
  const R = rng(seed), n = houses.length, colours = shuffle(COLOURS, R).slice(0, n), stamps = shuffle(Object.keys(STAMPS), R).slice(0, n), letters = colours.map(([name, col], i) => ({ name, col, stamp: stamps[i] })), at = shuffle([...Array(n).keys()], R), all = orders(n);
  const name = i => (houses[i] || '').replace(' ', '\u00a0'); let turn = 0; const call = i => (turn++ % 2 ? `the letter with the ${letters[i].stamp} stamp` : `the ${letters[i].name} letter`), pick = l => l[Math.floor(R() * l.length)];
  const make = (kind, fits, a, b, h, g) => ({ kind, fits, write() { const A = call(a), B = b === undefined ? '' : call(b); return pick(T[kind]).replace('{Aa}', A[0].toUpperCase() + A.slice(1)).replace('{A}', A).replace('{B}', B).replace('{H}', name(h)).replace('{G}', name(g)).replace(/^./, c => c.toUpperCase()); } });
  const pool = [];
  for (let a = 0; a < n; a++) {
    const h = at[a]; pool.push(make('is', p => p[a] === h, a, undefined, h));
    for (let x = 0; x < n; x++) if (x !== h) { pool.push(make('not', p => p[a] !== x, a, undefined, x)); const [p1, p2] = R() < 0.5 ? [h, x] : [x, h]; pool.push(make('or', p => p[a] === h || p[a] === x, a, undefined, p1, p2)); if (Math.abs(x - h) === 1) pool.push(make('next', p => Math.abs(p[a] - x) === 1, a, undefined, x)); }
    for (let b = 0; b < n; b++) if (b !== a && at[a] < at[b]) pool.push(make('before', p => p[a] < p[b], a, b));
    if (h === 0 || h === n - 1) pool.push(make('first', p => p[a] === 0 || p[a] === n - 1, a));
  }
  // At most one clue gives a letter away. Each clue taken must rule something out, and no kind is used more than twice.
  let best = null;
  for (let go = 0; go < 60; go++) {
    let left = all; const got = [], used = {};
    for (const c of shuffle(pool, R)) { if ((used[c.kind] || 0) >= (c.kind === 'is' ? 1 : 2)) continue; const next = left.filter(c.fits); if (next.length === left.length || (c.kind === 'not' && next.length > left.length * 0.8)) continue; got.push(c); used[c.kind] = (used[c.kind] || 0) + 1; left = next; if (left.length === 1) break; }
    if (left.length > 1) continue; for (let i = got.length; i--;) { const rest = got.filter((_, k) => k !== i); if (all.filter(p => rest.every(c => c.fits(p))).length === 1) got.splice(i, 1); }
    const kinds = new Set(got.map(c => c.kind)).size, score = Math.abs(got.length - (n - 1)) * 2 - kinds; if (!best || score < best.score) best = { score, got };
  }
  return { houses, letters, at, clues: best.got.map(c => ({ fits: c.fits, text: c.write() })) };
}

export function mount(stage, { houses, letters, at, clues }, { onStep, onDone }) {
  const el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (tag === 'button') e.type = 'button'; if (text) e.textContent = text; return e; }, n = houses.length;
  let lies = letters.map(() => -1), picked = -1, held = null, done = false, skip = false; const sure = new Set(); // lies[letter]: the house it is at, or -1
  stage.replaceChildren(); stage.classList.remove('won');
  const list = el('ol', 'clue-list'), rows = el('div', 'doors'), tray = el('div', 'tray'), lines = clues.map(c => { const l = el('li', '', c.text); list.append(l); return l; });
  const doors = houses.map((h, i) => { const b = el('button', 'door'); b.append(el('i', '', String(i + 1)), el('span', '', h[0].toUpperCase() + h.slice(1)), el('b', 'slot')); b.onclick = () => { if (done) return; const here = lies.indexOf(i); if (picked >= 0) put(picked, i); else if (here >= 0 && !sure.has(here)) { picked = here; draw(); } }; rows.append(b); return b; });
  const envelopes = letters.map((l, i) => {
    const b = el('button', 'letter'); b.style.setProperty('--env', l.col); b.innerHTML = `<svg viewBox="0 0 56 36" aria-hidden="true"><path class="env" d="M2 3h52v30H2z"/><path class="fold" d="M2 4l26 15L54 4"/><path class="stamp" d="M36 5h15v17H36z"/><svg x="37" y="7" width="13" height="13" viewBox="0 0 24 24">${STAMPS[l.stamp]}</svg></svg>`;
    b.onclick = e => { e.stopPropagation(); if (skip) { skip = false; return; } take(i); }; return b;
  });
  stage.append(list, rows, tray);
  function take(i) { if (done || sure.has(i)) return; if (picked >= 0 && picked !== i && lies[i] >= 0) return put(picked, lies[i]); picked = picked === i ? -1 : i; draw(); }
  function put(i, house) { // whoever was there goes back to where this letter came from
    const j = lies.indexOf(house); if (j === i || (j >= 0 && sure.has(j))) { picked = -1; return draw(); } if (j >= 0) lies[j] = lies[i]; lies[i] = house; picked = -1; draw(); tell(true);
  }
  const full = () => lies.every(v => v >= 0);
  function tell(moved) {
    const wrong = full() ? clues.map((c, i) => (c.fits(lies) ? -1 : i)).filter(i => i >= 0) : []; lines.forEach((l, i) => l.classList.toggle('no', wrong.includes(i)));
    if (full() && !wrong.length) { done = true; stage.classList.add('won'); draw(); onStep(n, n, moved, false); return onDone(); }
    onStep(lies.filter(v => v >= 0).length, n, moved, wrong.length > 0);
  }
  function draw() {
    envelopes.forEach((b, i) => { const box = lies[i] < 0 ? tray : doors[lies[i]].querySelector('.slot'), focus = document.activeElement === b; if (b.parentNode !== box) box.append(b); if (focus) b.focus(); b.classList.toggle('picked', picked === i); b.classList.toggle('sure', sure.has(i)); b.style.translate = ''; b.setAttribute('aria-label', `${letters[i].name} letter, ${letters[i].stamp} stamp${lies[i] < 0 ? '' : `, at ${houses[lies[i]]}`}`); b.setAttribute('aria-pressed', picked === i); });
    stage.classList.toggle('picking', picked >= 0);
  }
  // Dragging works as well as tapping.
  stage.onpointerdown = e => { const b = e.target.closest?.('.letter'), i = envelopes.indexOf(b); if (done || held || i < 0 || sure.has(i)) return; skip = false; held = { i, id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }; };
  stage.onpointermove = e => { if (!held || held.id !== e.pointerId) return; const dx = e.clientX - held.x, dy = e.clientY - held.y; if (!held.moved && Math.hypot(dx, dy) < 7) return; if (!held.moved) { held.moved = true; try { stage.setPointerCapture(e.pointerId); } catch {} } const b = envelopes[held.i]; b.classList.add('held'); b.style.translate = `${dx}px ${dy}px`; };
  stage.onpointerup = stage.onpointercancel = e => {
    if (!held || held.id !== e.pointerId) return; const { i, moved } = held; held = null; const b = envelopes[i]; b.classList.remove('held'); if (!moved) return; skip = true; setTimeout(() => { skip = false; }, 0);
    const k = e.type === 'pointercancel' ? -1 : doors.findIndex(d => { const r = d.getBoundingClientRect(); return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom; }); if (k >= 0) put(i, k); else draw();
  };
  draw(); onStep(0, n, false, false);
  return {
    reset() { if (done) return; lies = letters.map((_, i) => (sure.has(i) ? lies[i] : -1)); picked = -1; draw(); tell(false); },
    hint() { if (done) return; const i = letters.findIndex((_, k) => lies[k] !== at[k]); if (i < 0) return; const j = lies.indexOf(at[i]); if (j >= 0) lies[j] = -1; lies[i] = at[i]; sure.add(i); picked = -1; draw(); tell(true); },
  };
}
