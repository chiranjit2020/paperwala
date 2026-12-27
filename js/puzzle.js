import { rng } from './paint.js';
import { outline, noise } from './edges.js';
// One Round: begin at the depot, pass every house exactly once.
export function solve(adj, path, n, stats) {
  if (path.length === n) { if (stats) { stats.sol++; stats.first ??= [...path]; } return stats ? null : [...path]; }
  let moved = false;
  for (const v of adj[path[path.length - 1]]) {
    if (path.includes(v)) continue;
    moved = true; path.push(v);
    const r = solve(adj, path, n, stats); path.pop();
    if (r) return r;
    if (stats && stats.sol > 4) return null;
  }
  if (!moved && stats) stats.dead++;
  return null;
}
export function makePuzzle(seed, stops) {
  const R = rng(seed), COLS = 4, ROWS = stops > 9 ? 4 : 3, n = stops + 1;
  let best = null;
  for (let t = 0; t < 500; t++) {
    let cell = Math.floor(R() * COLS * ROWS); const cells = [cell];
    while (cells.length < n) {
      const nb = around(cell, COLS, ROWS).filter(k => !cells.includes(k));
      if (!nb.length) break;
      cell = nb[Math.floor(R() * nb.length)]; cells.push(cell);
    }
    if (cells.length < n) continue;
    const adj = cells.map(() => []);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++)
      if (around(cells[i], COLS, ROWS).includes(cells[j]) && (j === i + 1 || R() < 0.8)) { adj[i].push(j); adj[j].push(i); }
    const st = { sol: 0, dead: 0 }; solve(adj, [0], n, st);
    if (st.sol > 4) continue;
    const score = st.dead / st.sol;
    if (!best || score > best.score) best = { score, cells, adj };
  }
  // trim empty columns and rows, then shuffle labels so the answer is not the node order (0 stays the depot)
  const cx = best.cells.map(k => k % COLS), cy = best.cells.map(k => Math.floor(k / COLS)), x0 = Math.min(...cx), y0 = Math.min(...cy);
  const pos = best.cells.map(k => [(k % COLS - x0) * 84 + 54 + (R() - 0.5) * 22, (Math.floor(k / COLS) - y0) * 92 + 58 + (R() - 0.5) * 24]);
  const o = best.cells.map((_, i) => i).slice(1).sort((a, b) => best.cells[a] - best.cells[b]); o.unshift(0);
  const at = o.reduce((m, v, i) => ((m[v] = i), m), []);
  return { n, w: (Math.max(...cx) - x0 + 1) * 84 + 24, h: (Math.max(...cy) - y0 + 1) * 92 + 24, pos: o.map(i => pos[i]), adj: o.map(i => best.adj[i].map(j => at[j])) };
}
function around(k, C, Rw) {
  const x = k % C, y = Math.floor(k / C), r = [];
  if (x) r.push(k - 1); if (x < C - 1) r.push(k + 1); if (y) r.push(k - C); if (y < Rw - 1) r.push(k + C);
  return r;
}

const NS = 'http://www.w3.org/2000/svg';
const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
const ROOFS = ['#b5574a', '#c69c58', '#4f8468', '#7391a8', '#cf8577'];

export function mount(svg, p, { onStep, onDone }) {
  svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${p.w} ${p.h}`);
  const R = rng(p.n * 31 + p.w), path = [0]; let done = false, drag = false;
  const defs = el('defs', {}, svg); defs.innerHTML = '<filter id="wc" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.5"/></filter>';
  const mw = p.w - 8, mh = p.h - 8, wob = noise(R, 2 * (mw + mh), 38);
  el('path', { d: outline(mw, mh, 12, 3, (q, s) => wob(s) * 1.6), transform: 'translate(4 4)', style: 'fill:var(--field,#c6cf9c)', stroke: '#8c9a5c', 'stroke-opacity': 0.55, 'stroke-width': 1.4 }, svg);
  const bg = el('g', { filter: 'url(#wc)' }, svg);
  for (let i = 0; i < 12; i++) el('ellipse', { cx: 52 + R() * (p.w - 104), cy: 42 + R() * (p.h - 84), rx: 16 + R() * 24, ry: 12 + R() * 18, style: `fill:${i % 3 ? 'var(--glade,#8fa766)' : '#e6dfae'}`, opacity: 0.32 }, bg);
  const road = (a, b, at, g) => el('line', { x1: p.pos[a][0], y1: p.pos[a][1], x2: p.pos[b][0], y2: p.pos[b][1], 'stroke-linecap': 'round', ...at }, g);
  p.adj.forEach((l, a) => l.forEach(b => a < b && road(a, b, { stroke: '#a37a4d', 'stroke-width': 17, opacity: 0.55 }, bg)));
  p.adj.forEach((l, a) => l.forEach(b => a < b && road(a, b, { stroke: '#ecd3a6', 'stroke-width': 13 }, bg)));
  const trail = el('polyline', { fill: 'none', style: 'stroke:var(--red)', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '1 9' }, svg);
  const rubber = el('line', { style: 'stroke:var(--red)', 'stroke-width': 4, 'stroke-linecap': 'round', opacity: 0 }, svg);
  const nodes = p.pos.map(([x, y], i) => {
    let g = el('g', { transform: `translate(${x} ${y})`, class: 'node', role: 'button', tabindex: 0 }, svg);
    el('circle', { r: 27, fill: 'transparent' }, g);
    const o = g; g = el('g', { class: 'h', style: `--i:${i}` }, o);
    if (i) {
      el('ellipse', { cy: 13, rx: 21, ry: 6, fill: '#4a3b32', opacity: 0.18 }, g);
      el('path', { d: 'M-15-3h30v16h-30z', fill: '#f6ead2', stroke: '#4a3b32', 'stroke-opacity': 0.5 }, g);
      el('path', { d: 'M-20-2Q-13-18 0-19Q13-18 20-2Q0-8-20-2z', fill: ROOFS[i % 5], stroke: '#4a3b32', 'stroke-opacity': 0.5 }, g);
      el('path', { d: 'M-4 1h8v12h-8z', class: 'door' }, g);
      const m = el('g', { class: 'mail' }, g); el('path', { d: 'M8 3l15-4 2 10-15 4z', fill: '#fffdf5', stroke: '#4a3b32' }, m); el('path', { d: 'M11 6l10-2.6M12 9l10-2.6', stroke: '#4a3b32', 'stroke-width': 0.9 }, m);
    } else {
      el('circle', { r: 19, fill: '#b23c28' }, g); el('path', { d: 'M-10-6h20v13h-20zM-7-2h9M-7 2h14', fill: '#fffdf5', stroke: '#4a3b32', 'stroke-width': 1.1 }, g);
    }
    g = o; g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); visit(i); } });
    return g;
  });
  // a tiny paperwala who rides the route as you draw it
  const token = el('g', { class: 'token' }, svg), flip = el('g', { class: 'flip' }, token);
  flip.innerHTML = '<circle r="15" cy="-2" fill="#fffaf0" stroke="#4a3b32" stroke-opacity=".5"/><g fill="none" stroke="#3b3636" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="-6" cy="4" r="4"/><circle cx="6" cy="4" r="4"/><path d="M-6 4l3-6h7l2 6M-3-2l3 6 4-6" stroke="#23746c"/><path d="M-3-4l3-5 5 5" stroke="#d59b38" stroke-width="3"/><circle cx="1" cy="-12" r="2.4" fill="#8e3b46" stroke="#8e3b46"/></g>';
  function shake(i) { const h = nodes[i].querySelector('.h'); h.classList.remove('no'); void h.getBoundingClientRect(); h.classList.add('no'); }
  function draw() {
    const cur = path[path.length - 1], was = path[path.length - 2], [cx, cy] = p.pos[cur];
    token.style.transform = `translate(${cx}px,${cy - 27}px)`; if (was !== undefined && Math.abs(p.pos[was][0] - cx) > 20) flip.style.transform = p.pos[was][0] > cx ? 'scaleX(-1)' : '';
    svg.classList.toggle('won', done); rubber.setAttribute('opacity', 0);
    trail.setAttribute('points', path.map(i => p.pos[i].join(',')).join(' '));
    nodes.forEach((g, i) => {
      g.classList.toggle('on', path.includes(i)); g.classList.toggle('here', i === cur && !done); g.classList.toggle('next', !done && !path.includes(i) && p.adj[cur].includes(i));
      g.setAttribute('aria-label', `${i ? 'House ' + i : 'Paper depot'}${path.includes(i) ? ', done' : p.adj[cur].includes(i) ? ', reachable' : ''}`);
    });
    onStep(path.length - 1, p.n - 1, !done && path.length < p.n && !p.adj[cur].some(v => !path.includes(v)));
  }
  function visit(i) {
    if (done) return;
    const k = path.indexOf(i);
    if (k >= 0) { if (k < path.length - 1) { path.length = k + 1; draw(); } return; }
    if (!p.adj[path[path.length - 1]].includes(i)) { if (!drag) shake(i); return; }
    path.push(i); if (path.length === p.n) done = true;
    draw(); if (done) onDone();
  }
  const hit = e => {
    const m = svg.getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d;
    return p.pos.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 28);
  };
  svg.onpointerdown = e => { const i = hit(e); if (i >= 0) visit(i); drag = true; try { svg.setPointerCapture(e.pointerId); } catch {} };
  svg.onpointermove = e => { if (!drag || done) return; const i = hit(e); if (i >= 0) return visit(i);
    const m = svg.getScreenCTM(), [a, b] = p.pos[path[path.length - 1]]; let dx = (e.clientX - m.e) / m.a - a, dy = (e.clientY - m.f) / m.d - b; const k = Math.min(1, 62 / (Math.hypot(dx, dy) || 1));
    for (const [n, v] of [['x1', a], ['y1', b], ['x2', a + dx * k], ['y2', b + dy * k], ['opacity', 0.45]]) rubber.setAttribute(n, v); };
  svg.onpointerup = svg.onpointercancel = () => { drag = false; rubber.setAttribute('opacity', 0); };
  draw();
  return {
    reset() { if (!done) { path.length = 1; draw(); } },
    // Rewinds to the last point that can still work, then takes one correct step.
    hint() {
      if (done) return;
      let s; while (!(s = solve(p.adj, [...path], p.n))) path.pop();
      visit(s[path.length]);
    },
  };
}
