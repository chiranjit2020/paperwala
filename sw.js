// Works offline: serve from cache, refresh the copy in the background.
const C = 'paperwala-77';
const FILES = ['./', 'index.html', 'style.css', 'page.css', 'about.html', 'privacy.html', 'manifest.webmanifest', 'js/game.js', 'js/paint.js', 'js/content.js', 'js/puzzle.js', 'js/torn.js', 'js/cross.js', 'js/post.js', 'js/noon.js', 'js/ghat.js', 'js/festival.js', 'js/picnic.js', 'js/grove.js', 'js/house.js', 'js/bag.js', 'js/bin.js', 'js/story.js', 'js/earn.js', 'js/count.js', 'js/store.js', 'js/protest.js', 'js/words.js', 'js/people.js', 'js/pets.js', 'js/habits.js', 'js/town.js', 'js/cinema.js', 'js/edges.js', 'js/news.js', 'js/grim.js', 'js/weather.js', 'js/mood.js', 'js/sound.js', 'fonts/rozha-400.woff2', 'fonts/vesper-400.woff2', 'fonts/vesper-700.woff2', 'icons/icon-192.png', 'icons/icon-512.png', 'sounds/cat-1.mp3', 'sounds/cat-2.mp3', 'sounds/cat-3.mp3', 'sounds/dog-1.mp3', 'sounds/dog-2.mp3', 'sounds/owl-1.mp3', 'sounds/owl-2.mp3', 'sounds/fox-1.mp3', 'sounds/fox-2.mp3', 'sounds/cricket-1.mp3', 'sounds/cricket-2.mp3'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('paperwala-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.endsWith('/news.json')) return; // always fresh; the game keeps the day's copy itself
  const fresh = fetch(e.request, { cache: 'no-cache' }).then(async r => { if (r.ok) await (await caches.open(C)).put(e.request, r.clone()); return r; });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fresh));
});
