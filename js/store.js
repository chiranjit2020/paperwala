// The player's progress is kept twice: localStorage is quick to read, IndexedDB is the second copy.
// If one is missing, damaged or behind, the other brings it back. Neither is ever sent anywhere.
const KEY = 'paperwala.v1', DB = 'paperwala', BOX = 'saves';
let db = null; // stays null when IndexedDB is blocked or too slow, and then localStorage works alone

const wait = (p, ms) => new Promise((ok, no) => { p.then(ok, no); setTimeout(() => no(new Error('slow')), ms); });
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open(DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(BOX);
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
const read = d => new Promise((ok, no) => { const r = d.transaction(BOX).objectStore(BOX).get(KEY); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const good = s => s && typeof s === 'object' && Number.isInteger(s.done) ? s : null;
// The copy with more days wins, then the one written last.
const better = (a, b) => !a || !b ? a || b : (b.done - a.done || (b.at || 0) - (a.at || 0)) > 0 ? b : a;

function put(text) {
  try { localStorage.setItem(KEY, text); } catch {}
  if (db) try { const t = db.transaction(BOX, 'readwrite'); t.onerror = t.onabort = e => e.preventDefault(); t.objectStore(BOX).put(JSON.parse(text), KEY); } catch {}
}
export const store = save => { save.at = Date.now(); put(JSON.stringify(save)); };
export async function load(write = true) {
  let near = null, far = null;
  try { near = good(JSON.parse(localStorage.getItem(KEY))); } catch {}
  try { // with nothing in localStorage it is worth waiting longer for the second copy
    const [d, s] = await wait(open().then(async d => [d, good(await read(d))]), near ? 800 : 3000);
    db = d; far = s; d.onversionchange = () => { d.close(); db = null; }; d.onclose = () => { db = null; };
  } catch {}
  const best = better(near, far); if (best && write) put(JSON.stringify(best)); // both copies agree again
  return best;
}
