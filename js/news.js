// Real headlines beside the village news.
// First choice: news.json, one Bengal and one India headline, collected each morning by tools/news.mjs.
// Backup: Wikipedia's daily feed (no key needed, text is CC BY-SA 4.0).
import { GRIM } from './grim.js';
const KEY = 'paperwala.news.2';
const clean = html => { const d = new DOMParser().parseFromString(html, 'text/html'); return d.body.textContent.replace(/\s*\((?:[^)]*\s)?(?:pictured|shown)[^)]*\)/gi, '').replace(/\s+/g, ' ').trim(); };
const link = (html, links) => {
  const d = new DOMParser().parseFromString(html, 'text/html'), a = (d.querySelector('b a[href], a[href] b')?.closest('a') || d.querySelector('a[href]'))?.getAttribute('href') || links?.[0]?.content_urls?.desktop?.page;
  try { const u = new URL(a, 'https://en.wikipedia.org/wiki/'); return u.protocol === 'https:' && u.hostname === 'en.wikipedia.org' ? u.href : 'https://en.wikipedia.org/wiki/Portal:Current_events'; } catch { return 'https://en.wikipedia.org/wiki/Portal:Current_events'; }
};
const cap = s => s[0].toUpperCase() + s.slice(1);

async function local(day) {
  try {
    const r = await fetch('news.json', { cache: 'no-cache', signal: AbortSignal.timeout(8000) }); if (!r.ok) return null;
    const d = await r.json(); if (Date.now() - Date.parse(d.made) > 7 * 864e5) return null; // the job has stopped: do not print old news
    const turn = Math.floor(Date.now() / 864e5), pick = l => (l?.length ? [l[turn % l.length]] : []);
    const items = [...pick(d.bengal), ...pick(d.india)].filter(i => i.url?.startsWith('https://') && !GRIM.test(i.text));
    return items.length ? { day, kind: 'From Bengal and beyond', items } : null;
  } catch { return null; }
}
export async function today() {
  const day = new Date().toISOString().slice(0, 10); // the feed runs on UTC dates
  let old = null; try { old = JSON.parse(localStorage.getItem(KEY)); } catch {}
  if (old?.day === day) return old;
  const near = await local(day); if (near) { try { localStorage.setItem(KEY, JSON.stringify(near)); } catch {} return near; }
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/feed/featured/${day.replaceAll('-', '/')}`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return null;
    const d = await r.json(), ok = t => t.length > 20 && t.length < 230 && !GRIM.test(t);
    let kind = 'In the world today', items = (d.news || []).map(n => ({ text: clean(n.story || ''), url: link(n.story || '', n.links) })).filter(n => ok(n.text)).slice(0, 2);
    if (!items.length) { // a hard news day: print curiosities instead
      kind = 'Did you know?';
      items = (d.dyk || []).map(n => ({ text: cap(clean(n.html || '').replace(/^(\.\.\.|…)\s*(that\s+)?/i, '')).replace(/\?$/, '.'), url: link(n.html || '') })).filter(n => ok(n.text)).slice(0, 2);
    }
    if (!items.length) return null;
    const out = { day, kind, items, wiki: true }; try { localStorage.setItem(KEY, JSON.stringify(out)); } catch {} return out;
  } catch { return null; } // offline: the village news stands on its own
}
