// The Wednesday crossword. Its words are the ones the player has already learnt, with easy village words to join them.
// Same shape as puzzle.js: mount(el, cross, { onStep, onDone }) returns { reset, hint }.
import { rng } from './paint.js';
export const VILLAGE = [
  { w: 'tea', en: 'a drink brewed from leaves', bn: 'চা' },
  { w: 'goat', en: 'an animal whose young are called kids', bn: 'ছাগল' },
  { w: 'lamp', en: 'it gives light when it is dark', bn: 'বাতি' },
  { w: 'pond', en: 'a small still body of water', bn: 'পুকুর' },
  { w: 'bell', en: 'a metal cup that rings when struck', bn: 'ঘণ্টা' },
  { w: 'paper', en: 'you write or print on it', bn: 'কাগজ' },
  { w: 'rice', en: 'the grain we get from paddy', bn: 'চাল' },
  { w: 'fish', en: 'an animal with fins and gills', bn: 'মাছ' },
  { w: 'crow', en: 'a black bird that caws', bn: 'কাক' },
  { w: 'cow', en: 'a farm animal that moos', bn: 'গরু' },
  { w: 'dog', en: 'a pet that barks', bn: 'কুকুর' },
  { w: 'cat', en: 'a pet that mews', bn: 'বিড়াল' },
  { w: 'milk', en: 'the white liquid cows give their calves', bn: 'দুধ' },
  { w: 'rain', en: 'water falling from clouds in drops', bn: 'বৃষ্টি' },
  { w: 'moon', en: 'it goes round the earth', bn: 'চাঁদ' },
  { w: 'star', en: 'a tiny point of light at night', bn: 'তারা' },
  { w: 'lane', en: 'a narrow road between houses', bn: 'গলি' },
  { w: 'house', en: 'a building where a family lives', bn: 'বাড়ি' },
  { w: 'door', en: 'you open it to enter a room', bn: 'দরজা' },
  { w: 'kite', en: 'a toy flown on a string', bn: 'ঘুড়ি' },
  { w: 'boat', en: 'a small vessel you can row', bn: 'নৌকা' },
  { w: 'mango', en: 'a summer fruit with varieties like Himsagar', bn: 'আম' },
  { w: 'banana', en: 'a curved fruit with a thick peel', bn: 'কলা' },
  { w: 'bicycle', en: 'a vehicle with two wheels and pedals', bn: 'সাইকেল' },
  { w: 'basket', en: 'you carry vegetables in it', bn: 'ঝুড়ি' },
  { w: 'doctor', en: 'someone who treats sick people', bn: 'ডাক্তার' },
  { w: 'teacher', en: 'someone who gives lessons at school', bn: 'শিক্ষক' },
  { w: 'letter', en: 'a written message sent in an envelope', bn: 'চিঠি' },
  { w: 'postman', en: 'someone who delivers letters to homes', bn: 'ডাকপিয়ন' },
  { w: 'flower', en: 'the part of a plant with petals', bn: 'ফুল' },
  { w: 'sugar', en: 'sweet crystals made from cane juice', bn: 'চিনি' },
  { w: 'umbrella', en: 'a folding cover held overhead in rain', bn: 'ছাতা' },
  { w: 'market', en: 'a place with stalls selling goods', bn: 'বাজার' },
  { w: 'bridge', en: 'a structure carrying a road across water', bn: 'সেতু' },
  { w: 'school', en: 'a place where children attend classes', bn: 'স্কুল' },
  { w: 'village', en: 'a rural settlement smaller than a town', bn: 'গ্রাম' },
  { w: 'winter', en: 'the coldest season of the year', bn: 'শীত' },
  { w: 'morning', en: 'the part of the day before noon', bn: 'সকাল' },
  { w: 'evening', en: 'the time between afternoon and night', bn: 'সন্ধ্যা' },
  { w: 'train', en: 'a line of coaches running on rails', bn: 'ট্রেন' },
  { w: 'field', en: 'a piece of land for growing crops', bn: 'মাঠ' },
  { w: 'farmer', en: 'someone who grows crops for a living', bn: 'চাষি' },
  { w: 'window', en: 'an opening in a wall for daylight', bn: 'জানালা' },
  { w: 'pencil', en: 'a writing tool with a graphite core', bn: 'পেনসিল' },
  { w: 'ginger', en: 'a knobbly spice grated into tea', bn: 'আদা' },
  { w: 'clock', en: 'it hangs on a wall and shows the time', bn: 'ঘড়ি' },
  { w: 'owl', en: 'a bird that hoots at night', bn: 'পেঁচা' },
  { w: 'egg', en: 'what a chick hatches from', bn: 'ডিম' },
  { w: 'tree', en: 'a tall plant with a woody trunk', bn: 'গাছ' },
  { w: 'nest', en: 'a home birds build for their young', bn: 'বাসা' },
];
const MAX = 8; // squares each way: the most that stays easy to tap on a small phone

// Tries many layouts and keeps the best one. pool: [{ w, en, bn, old }], old marks a learnt word.
export function makeCross(seed, learnt, count = 7) {
  const R = rng(seed), mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fits = w => w.length <= MAX && /^[a-z]+$/.test(w), old = learnt.filter(k => fits(k.w)).map(k => ({ ...k, old: true }));
  let best = null;
  for (let t = 0; t < 90; t++) {
    const pool = [...mix(old).slice(0, 9), ...mix(VILLAGE)], at = new Map(), used = new Set(), put = [], key = (x, y) => x * 100 + y; let x0 = 0, x1 = -1, y0 = 0, y1 = -1;
    const get = (x, y) => at.get(key(x, y)), lay = (k, x, y, down) => {
      put.push({ ...k, x, y, down }); [...k.w].forEach((c, i) => { const q = key(x + (down ? 0 : i), y + (down ? i : 0)); at.set(q, c); used.add(q + (down ? 'd' : 'a')); }); const ex = x + (down ? 0 : k.w.length - 1), ey = y + (down ? k.w.length - 1 : 0);
      if (x1 < x0) { x0 = x; x1 = ex; y0 = y; y1 = ey; } else { x0 = Math.min(x0, x); x1 = Math.max(x1, ex); y0 = Math.min(y0, y); y1 = Math.max(y1, ey); }
    };
    // How many letters are shared if the word goes here; 0 if it cannot.
    const test = (w, x, y, down) => {
      const n = w.length, dx = down ? 0 : 1, dy = down ? 1 : 0; if (get(x - dx, y - dy) || get(x + dx * n, y + dy * n)) return 0;
      if (Math.max(x1, x + dx * (n - 1)) - Math.min(x0, x) >= MAX || Math.max(y1, y + dy * (n - 1)) - Math.min(y0, y) >= MAX) return 0;
      let hit = 0; for (let i = 0; i < n; i++) { const X = x + dx * i, Y = y + dy * i, c = get(X, Y); if (c) { if (c !== w[i] || used.has(key(X, Y) + (down ? 'd' : 'a'))) return 0; hit++; } else if (get(X + dy, Y + dx) || get(X - dy, Y - dx)) return 0; }
      return hit < n ? hit : 0;
    };
    lay(pool.shift(), 50, 50, R() < 0.5);
    for (const k of pool) {
      if (put.length === count) break; let top = null;
      for (const p of put) [...p.w].forEach((c, i) => [...k.w].forEach((d, j) => { if (c !== d) return; const down = !p.down, x = p.x + (p.down ? 0 : i) - (down ? 0 : j), y = p.y + (p.down ? i : 0) - (down ? j : 0), hit = test(k.w, x, y, down); if (hit && (!top || hit > top.hit)) top = { hit, x, y, down }; }));
      if (top) lay(k, top.x, top.y, top.down);
    }
    const score = put.length * 12 + put.filter(p => p.old).length * 5 + (put.reduce((s, p) => s + p.w.length, 0) - at.size) * 3 - Math.abs(x1 - x0 - y1 + y0);
    if (!best || score > best.score) best = { score, put, x0, y0, cols: x1 - x0 + 1, rows: y1 - y0 + 1 };
  }
  const words = best.put.map(p => ({ w: p.w, en: p.en, bn: p.bn, old: !!p.old, down: p.down, cells: [...p.w].map((_, i) => (p.y - best.y0 + (p.down ? i : 0)) * best.cols + p.x - best.x0 + (p.down ? 0 : i)) }));
  const starts = [...new Set(words.map(p => p.cells[0]))].sort((a, b) => a - b); for (const p of words) p.no = starts.indexOf(p.cells[0]) + 1;
  words.sort((a, b) => a.down - b.down || a.no - b.no); const letters = {}; for (const p of words) p.cells.forEach((c, i) => { letters[c] = p.w[i]; });
  return { cols: best.cols, rows: best.rows, words, letters };
}

export function mount(board, side, { cols, rows, words, letters }, { onStep, onDone }) {
  const typed = {}, fixed = new Set(), solved = new Set(), square = {}, el = (tag, cls, text) => { const e = document.createElement(tag); e.className = cls; if (tag === 'button') e.type = 'button'; if (text) e.textContent = text; return e; };
  let now = 0, spot = 0, done = false, help = false; const cur = () => words[now], cell = () => cur().cells[spot], place = p => `${p.no} ${p.down ? 'down' : 'across'}`;
  board.replaceChildren(); board.classList.remove('won'); board.style.setProperty('--c', cols); board.style.setProperty('--r', rows);
  for (const c of Object.keys(letters).map(Number)) {
    const b = el('button', 'sq'), first = words.find(p => p.cells[0] === c), own = words.filter(p => p.cells.includes(c)); b.style.gridArea = `${Math.floor(c / cols) + 1}/${(c % cols) + 1}`; if (first) b.append(el('i', '', String(first.no))); b.append(el('b', ''));
    b.dataset.at = own.map(place).join(', '); b.tabIndex = -1;
    b.onclick = () => { if (done) return; const here = words.map((p, i) => i).filter(i => words[i].cells.includes(c)); if (!(c === cell() && here.length < 2)) now = c === cell() ? here.find(i => i !== now) : here.includes(now) ? now : here.find(i => !solved.has(i)) ?? here[0]; spot = cur().cells.indexOf(c); help = false; draw(); };
    square[c] = b; board.append(b);
  }
  const clue = el('button', 'clue'), before = el('button', 'turn', '‹'), next = el('button', 'turn', '›'), bar = el('div', 'clues'), keys = el('div', 'keys'); before.setAttribute('aria-label', 'Previous clue'); next.setAttribute('aria-label', 'Next clue'); bar.append(before, clue, next);
  for (const line of ['qwertyuiop', 'asdfghjkl', 'zxcvbnm<']) { const r = el('div', ''); for (const k of line) { const b = el('button', 'key', k === '<' ? '⌫' : k); if (k === '<') { b.classList.add('wide'); b.setAttribute('aria-label', 'Delete'); } b.onclick = () => (k === '<' ? rub() : type(k)); r.append(b); } keys.append(r); }
  side.replaceChildren(bar, keys); clue.onclick = () => { help = !help; draw(); };
  const start = i => { now = i; const k = cur().cells.findIndex(c => !typed[c] || typed[c] !== letters[c]); spot = Math.max(0, k); help = false; };
  const step = d => { if (done) return; let i = now; do { i = (i + d + words.length) % words.length; } while (solved.has(i) && i !== now); start(i); draw(); };
  before.onclick = () => step(-1); next.onclick = () => step(1);
  function draw() {
    for (const [c, b] of Object.entries(square)) { const n = +c, t = typed[n]; b.lastChild.textContent = t || ''; b.classList.toggle('in', !done && cur().cells.includes(n)); b.classList.toggle('at', !done && n === cell()); b.classList.toggle('ok', fixed.has(n)); if (!t || fixed.has(n)) b.classList.remove('bad'); b.setAttribute('aria-label', `${b.dataset.at}: ${t || 'empty'}`); }
    const p = cur(); clue.replaceChildren(el('b', '', `${p.no} ${p.down ? 'Down' : 'Across'}`), ` ${p.en} (${p.w.length})`); const h = el('span', help ? 'bn' : 'more', help ? p.bn : 'Tap for Bengali'); if (help) h.lang = 'bn'; clue.append(h);
  }
  // Every full word is looked at: a right one is inked in, a wrong one shows which letters do not belong.
  function check() {
    let fresh = false; words.forEach((p, i) => { if (solved.has(i) || !p.cells.every(c => typed[c])) return; if (p.cells.every(c => typed[c] === letters[c])) { solved.add(i); fresh = true; p.cells.forEach(c => fixed.add(c)); } else p.cells.forEach(c => square[c].classList.toggle('bad', typed[c] !== letters[c])); });
    if (solved.size === words.length) { done = true; board.classList.add('won'); draw(); onStep(solved.size, words.length); onDone(); return; }
    if (fresh) onStep(solved.size, words.length); if (solved.has(now)) step(1);
  }
  function type(k) {
    if (done) return; if (!fixed.has(cell())) { typed[cell()] = k; square[cell()].classList.remove('bad'); }
    const was = now, free = cur().cells.findIndex((c, i) => i > spot && !fixed.has(c)); if (free > 0) spot = free; else { const gap = cur().cells.findIndex(c => !typed[c]); if (gap >= 0) spot = gap; }
    check(); if (!done && now === was) draw();
  }
  function rub() { if (done) return; if (!typed[cell()] || fixed.has(cell())) { let k = spot - 1; while (k >= 0 && fixed.has(cur().cells[k])) k--; if (k < 0) return; spot = k; } delete typed[cell()]; square[cell()].classList.remove('bad'); draw(); }
  const wide = e => { // a real keyboard works too
    if (!clue.isConnected) return removeEventListener('keydown', wide); if (done || !clue.offsetParent || e.ctrlKey || e.metaKey || e.altKey) return; const c = cell(), go = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
    if (/^[a-z]$/i.test(e.key)) type(e.key.toLowerCase()); else if (e.key === 'Backspace') rub(); else if (go) { const to = c + go; if (letters[to] && (Math.abs(go) > 1 || Math.floor(to / cols) === Math.floor(c / cols))) square[to].onclick(); } else return; e.preventDefault();
  };
  addEventListener('keydown', wide);
  start(0); draw(); onStep(0, words.length);
  return {
    reset() { if (done) return; for (const c in typed) delete typed[c]; fixed.clear(); solved.clear(); for (const b of Object.values(square)) b.classList.remove('bad'); start(0); draw(); onStep(0, words.length); },
    hint() { if (done) return; if (typed[cell()] === letters[cell()]) spot = cur().cells.findIndex(c => typed[c] !== letters[c]); type(letters[cell()]); },
  };
}
