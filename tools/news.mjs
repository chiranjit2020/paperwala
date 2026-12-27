// Collects gentle headlines from Bengal and India into news.json. Run: node tools/news.mjs
// Only the headline, a link and the publisher's name are kept; readers go to the publisher for the story.
import { writeFile } from 'node:fs/promises';
import { GRIM } from '../js/grim.js';
const FEEDS = [
  { list: 'bengal', source: 'GetBengal', days: 60, url: 'https://www.getbengal.com/feed' },
  { list: 'bengal', source: 'The Hindu', days: 5, url: 'https://www.thehindu.com/news/cities/kolkata/feeder/default.rss' },
  { list: 'india', source: 'The Better India', days: 7, url: 'https://www.thebetterindia.com/rss' },
  { list: 'india', source: 'Mongabay India', days: 14, url: 'https://india.mongabay.com/feed/' },
];
const HARD = /\b(toll\b|search op|army|navy|diver|soldier|chinakuri|rubble|trapped|muted|bodies|mourn|grief|funeral|tragedy|accident|encounter|minister|police|cop[s]?\b|bjp|tmc|trinamool|congress|cpi|election|poll[s]?\b|assembly|party|cm\b|govt|government|parliament|madrasa|compensation|mine\b|mining|blast|accused|arrest|court|probe|tension|border|smuggl|abduct|assault|drug|fraud|scam|martyr|slam|communal|violen|fire\b|toxic|disease|chikungunya|dengue|virus|hasina|illegal|closure|crisis|threat|warn|fear|missing|stranded|loss|lost|pollut|commentary|refute|allege|row\b|ban\b|banned|rescue|hospital|pain)/i;
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', rdquo: '”', ldquo: '“', ndash: '-', mdash: '-', hellip: '...' };
const decode = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(/x/i.test(e[1]) ? parseInt(e.slice(2), 16) : +e.slice(1)) : NAMED[e] ?? m));
const field = (x, t) => decode((x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)) || [])[1]?.replace(/<!\[CDATA\[|\]\]>/g, '') || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

export function read(xml, f, now = Date.now()) {
  return [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/g)].map(([x]) => ({ text: field(x, 'title').replace(/\s*[-–]\s*GetBengal story$/i, '').replace(/^[‘“](?!.*[’”])/, ''), url: field(x, 'link'), source: f.source, at: Date.parse(field(x, 'pubDate')) }))
    .filter(i => i.text.length > 24 && i.text.length < 125 && i.url.startsWith('https://') && now - i.at < f.days * 864e5 && !GRIM.test(i.text) && !HARD.test(i.text));
}
async function main() {
  const got = await Promise.all(FEEDS.map(async f => {
    try {
      const r = await fetch(f.url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; village-news/1.0)' }, signal: AbortSignal.timeout(20000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`); const items = read(await r.text(), f); console.log(`${f.source}: ${items.length} kept`); return items;
    } catch (e) { console.log(`${f.source}: skipped (${e.message})`); return []; }
  }));
  const out = { made: new Date().toISOString(), bengal: [], india: [] };
  FEEDS.forEach((f, i) => out[f.list].push(...got[i].slice(0, 6).map(({ text, url, source }) => ({ text, url, source }))));
  if (!out.bengal.length && !out.india.length) { console.log('Nothing gentle today; keeping the old file.'); return; }
  await writeFile(new URL('../news.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
}
if (process.argv[1]?.endsWith('news.mjs')) await main();
