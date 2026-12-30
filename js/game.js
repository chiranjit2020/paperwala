import { W, H, G, AT, POND, STALLS, BAJAR, PUMP, LAMP, GOAT, HOUSES, PLANTS, SHIULI, fallenShiuli, SPRITES, CLOTHS, SEASON, cloth, clump, rng, reseed, rgba, grain, dropGrain, freeze, wash, ell, paintSky, paintFar, paintMid, tuftSprite, MID_W, nearTrunk, paintLane, goat } from './paint.js';
import { buildPeople, rider, neighbour, sitter, onFoot, BENCH, SEAT } from './people.js';
import { DAYS, QUIET, QUIET_PAPER, TORN, FIRST_PAPER, CLASSIFIEDS, TEA_OFFERS, BENCH_TALK, DOOR, REPLY, LAMP_ASK, NIGHT, NIGHT_WORD, NIGHT_LOCK, NIGHT_FLOWER, LAMP_THANKS, ERRANDS, CROSS, CROSSWORD, NEW_YEAR, CHANDA, PICNIC, BAG, DUSTBIN, BUILD, KEEPSAKE, POST, QUIET_DAYS, SHIULI_TAP, LUNCH, GHAT } from './content.js';
import { buildPets, pets, stepPets, drawPets, petEyes, petAt, buildCrow, newPerch, stepCrows, drawCrows, scare } from './pets.js';
import { buildTown, stepTown, drawTown, drawTraffic, townAt, napAt, vendorGreets, drawLoad, rickAt, soon, drawNirupama, touched, strangerAt, headlamp, resident } from './town.js';
import { buildCinema, stepScene, drawScene, drawFar, drawRails, drawTrain, drawTrainLight, night, drawPosts, drawShutter, drawSack, sceneLights, hushEyes, actorAt, playing, showing, pauseScenes, setStage, SCENES, THOUGHTS, DREAMS, LIGHTS, bench, porch, onStage } from './cinema.js';
import { makePuzzle, mount } from './puzzle.js';
import { mount as mountTorn, gridFor } from './torn.js';
import { requestHint, between, setup } from './earn.js';
import { WORDS, WRONG, RIGHT } from './words.js';
import { sky, hour, refresh, useMyPlace } from './weather.js';
import { edge, paper } from './edges.js';
import { MOMENTS, WEATHERS, moment, palette, wear, over, blend, hex, heat, chill } from './mood.js';
import { today } from './news.js';
import * as counter from './count.js';
import { load, store } from './store.js';
import { missed, gather, disperse, spot, settled, gathered, stepCrowd, drawCrowd } from './protest.js';
import { audio, tone, bell, thud, bleat, plop, rustle, tap, pour, smash, knock, bark, meow, caw, moo, kring, whoop, pip, howl, rainSound, ambient, bed, hum, peep, boom, crackle, giggle, hears, wake } from './sound.js';
import { picnic, drawPicnic, shinePicnic, picnicAt, CAMP, BOX, SEEN_FROM } from './picnic.js';
import { buildBin, stepBin, drawBin, binAt } from './bin.js';
import { buildStory, drawStory, drawSubal, guestAt, beside, storyAt } from './story.js';
import { ask as askBag, BAG_STOP, SHOP, OPEN, seenThief, stageOf, paintShop, stepBag, where as bagWhere, greet as bagGreet, drawBag, bagFolkAt, mendersLamp, drawMendersLamp } from './bag.js';
import { paintSite, drawCover, drawFront, stepSite, drawWorkers, workerAt, WHO, phase as siteWork, drawAntenna, houseAt, picture, houseLight, windows as houseWindows, SITE } from './house.js';
import { chanda, dateOf, preview, call, ready, cheer, letGo, where, stepGrove, drawGrove, drawKids, kidAt } from './grove.js';
import { progress, painted, festival, lastNight as yearEnd, yearOf, paintDecor, drawDecor, shineDecor, decorLights, stepDecor, decorAt, party, stepSky, drawSky } from './festival.js';
import { makeCross, mount as mountCross } from './cross.js';
import { FROM as GHAT_FROM, WIDE, buildSign, drawSign, signAt, enter, leave as leaveGhat, drawGhat, drawGhatLights, ghatAt } from './ghat.js';
import { isLunch, stepNoon, drawFarKitchens, drawKitchen, cookAt } from './noon.js';
import { makePost, mount as mountPost } from './post.js';
import { stepHabits, newDay, casts, wick, other, warm, plate as keptPlate, drawCup, shine } from './habits.js';

let clay = null; if (new URLSearchParams(location.search).get('clay') === 'rini') import('./clay.js').then(m => { m.buildClay(); clay = m; }).catch(() => {}); // a trial: Rini in clay
const $ = id => document.getElementById(id), cv = $('scene'), main = cv.getContext('2d', { alpha: false }), back = document.createElement('canvas'); let ctx = main;
// Quality: the game times its own frames and paints fewer pixels on a phone that cannot keep up. Once a day it tries one step sharper again.
const QUALITY = [1, 0.8, 0.65, 0.5], QKEY = 'paperwala.q'; let qual = 0, slow = 0, timed = 0, spent = 0, half = false;
try { const q = JSON.parse(localStorage.getItem(QKEY)); if (q) qual = Math.max(0, Math.min(3, q.q - (q.d === new Date().toDateString() ? 0 : 1))); } catch {}
function pace(gap) {
  if (gap > 200) return; timed++; spent += gap; if (gap > (half ? 42 : 23)) slow++; if (timed < 24) return;
  const bad = slow / timed > 0.45, mean = spent / timed; timed = slow = spent = 0; if (!bad) return;
  if (qual < 3) { qual = Math.min(3, qual + (mean > 45 ? 2 : 1)); size(); try { localStorage.setItem(QKEY, JSON.stringify({ q: qual, d: new Date().toDateString() })); } catch {} } else half = true; // steady 30 looks calmer than an uneven 40
}
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, DPR = () => Math.min(devicePixelRatio || 1, 2) * QUALITY[qual];
const pad = n => String(n).padStart(2, '0'), key = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const mix = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), buzz = n => { try { navigator.vibrate?.(n); } catch {} };

/* ---------- save ---------- */
let save = { done: 0, last: '', paper: FIRST_PAPER, sound: true };
const keep = () => { if (!test) store(save); };
// ?day=4 previews any day without touching the save
const test = Math.max(0, parseInt(new URLSearchParams(location.search).get('day')) || 0);
save = { ...save, ...await load(!test) };
// The written story, and after it thirty quiet mornings that go round and round, never in quite the same order.
function storyOf(n) { if (n <= DAYS.length) return DAYS[n - 1]; const k = n - DAYS.length - 1, Q = QUIET_DAYS.length, turn = Math.floor(k / Q); return Q ? QUIET_DAYS[(((k % Q) * [1, 7, 11, 13][turn % 4]) + turn * 5) % Q] : undefined; }
if (test) { const o = storyOf(test - 1)?.talk.flatMap(t => t.o || []).find(o => o.h); save = { ...save, done: test - 1, last: '', paper: test === 1 ? FIRST_PAPER : o || QUIET_PAPER }; }
save.words ||= {};
if (test) save.words = Object.fromEntries(Array.from({ length: Math.min(test - 1, WORDS.length) }, (_, i) => [i, 1]));
audio.on = save.sound; wake();
// The paper reaches the village at 6 in the morning, so the paperwala's day runs from 6 to 6. Nothing is delivered before 6 or after noon.
const PRESS = 6, NOON = 12, paperDate = () => new Date(Date.now() - PRESS * 36e5), paperDay = () => key(paperDate());
const early = () => (test ? false : new Date().getHours() < PRESS) || (new URLSearchParams(location.search).has('time') && hour() < PRESS);
const fest = festival(paperDate()), opened = paperDay(), finished = () => save.last === paperDay();
// From noon it is too late for papers. A round that has begun may still be finished.
// Somebody new may deliver the very first paper at any hour, so there is a game to see. From day 2 the hours count.
const tooLate = () => (!test || new URLSearchParams(location.search).has('time')) && hour() >= NOON, shut = () => save.done > 0 && (early() || tooLate()), practice = () => finished() || shut();
let day = save.done + (finished() ? 0 : 1);
const posts = day >= 2 || !!fest; // the lamp posts come on day 2, or at New Year for everybody, because the lights hang from them

let bagTold = false, bagOpen = false; const bagStage = () => stageOf(save, paperDay(), finished(), day), told = () => askBag ? bagTold : save.bag?.on === paperDay(); // the story of the bag

/* ---------- painted sprites ---------- */
let stale = true, tick = 0, s = 1, vw = W, cam = 0, L = null, S = null;
const FAR_Y = 350, LANE_Y = 285;
function sprite(w, h, q, paint) {
  const c = document.createElement('canvas'); c.width = Math.ceil(w * q); c.height = Math.ceil(h * q);
  const x = c.getContext('2d'); x.scale(q, q); paint(x); grain(x, c.width, c.height); return { c: freeze(c), w, h };
}
function releaseSprites(group) {
  for (const item of Object.values(group)) {
    if (Array.isArray(item)) releaseSprites(item);
    else (item.c || item).close?.();
  }
}
// When a phone runs short of graphics memory, the browser wipes every finished painting and tells only the canvases. Then the village is painted again.
let mark = null, marked = false, wiped = 0, rescues = 0;
const intact = () => { const x = swatch; x.clearRect(0, 0, 1, 1); try { x.drawImage(mark, 0, 0, 1, 1, 0, 0, 1, 1); return x.getImageData(0, 0, 1, 1).data[3] > 0; } catch { return false; } };
function repaint() {
  wiped = 0; if (!L || main.isContextLost?.()) return;
  dropGrain(); river.sign = null; build(); bankFor = ''; stale = true; prev = 0; play?.repaint?.();
}
const wipe = () => { clearTimeout(wiped); wiped = setTimeout(repaint, 60); }; // the canvases come back one after another
// Not every browser tells, so a small painted mark is looked at now and then.
const checkMark = () => { if (marked && !wiped && rescues < 5 && !main.isContextLost?.() && !intact()) { rescues++; wipe(); } };
let hung = 0; const decorate = () => { if (fest) progress(fest, yearEnd(paperDate()), hour()); }; // how far the New Year decorating has got
function build() {
  decorate(); hung = painted();
  if (S) { releaseSprites(S.live); releaseSprites(S.skies); releaseSprites(S); releaseSprites(L); }
  const q = Math.min(s * DPR(), 1.5), at = (y, fn) => c => { c.translate(0, -y); fn(c); };
  L = { far: sprite(1760, 290, q, at(FAR_Y, paintFar)) };
  // Paint both layers together so the seeded brush strokes keep their order.
  const front = {}; L.fence = sprite(240, 90, q, f => { front.x = f; f.translate(-785, 40 - G); // the fence and milestone, in front of the mango grove
  L.surface = sprite(264, 112, q, surface => {
    surface.translate(132 - POND, 76 - G);
    L.lane = sprite(W, H - LANE_Y, q, at(LANE_Y, c => { paintLane(c, fest ? Math.max(day, 2) : day, surface, front.x); for (const p of PLANTS) if (p.sp === 'shiuli') fallenShiuli(c, p.x); paintShop(c, bagStage(), posts); paintSite(c, day); if (fest) paintDecor(c, yearOf(paperDate())); }));
  }); });
  L.mid = sprite(MID_W, 150, Math.min(q, 1), at(G - 140, paintMid)); // softer, because it is further away
  reseed(17); S = {};
  for (const k in SPRITES) S[k] = sprite(...SPRITES[k].slice(0, 2), q, SPRITES[k][2]);
  S.cloth = CLOTHS.map(k => sprite(k[1] + 8, k[2] + 8, 2, c => { c.translate(4, 1); cloth(c, k); }));
  S.goat = sprite(110, 90, 2, c => goat(c, 48, 84)); S.goatZ = sprite(120, 84, 2, c => goat(c, 54, 78, true)); S.clump = sprite(290, 160, 1, clump);
  S.sun = sprite(120, 120, 2, c => wash(c, ell(60, 60, 34, 34, 20), '#f2904a', { under: false, a: 0.85, blooms: 3, rim: 0.25, amt: 0.05 }));
  const paintedSky = (stops, clouds) => { const c = document.createElement('canvas'); c.width = 560; c.height = 480; paintSky(c.getContext('2d'), 560, 480, stops, clouds); return c; };
  S.live = {}; leafKey = ''; const skies = S.skies = {}, order = Object.keys({ ...MOMENTS, ...WEATHERS }); // each sky is painted the first time it is needed
  S.sky = k => skies[k] ||= (reseed(40 + order.indexOf(k)), (q => freeze(paintedSky(q.sky, q.wet)))(MOMENTS[k] || WEATHERS[k]));
  S.puff = [0, 1, 2].map(i => sprite(330, 120, 0.8, c => { for (let n = 0; n < 7; n++) wash(c, ell(56 + n * 36, 74 - Math.sin((n + 0.6) / 7 * Math.PI) * (20 + i * 9) + (n % 2) * 6, 42, 24 + ((n * 7 + i * 5) % 11), 14), '#ffffff', { a: 0.5, amt: 0.14, under: false, rim: 0, blooms: 2 }); }));
  const soft = (rgb, stops) => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [k, a] of stops) g.addColorStop(k, `rgba(${rgb},${a})`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return freeze(c); };
  S.glow = soft('255,200,106', [[0, 0.62], [0.4, 0.24], [1, 0]]); S.fly = soft('196,236,84', [[0, 0.95], [0.12, 0.5], [0.4, 0.15], [1, 0]]); S.fog = soft('244,240,232', [[0, 1], [1, 0]]); S.beam = soft('255,206,120', [[0, 1], [1, 0]]);
  S.light = soft('255,226,178', [[0, 1], [0.3, 0.72], [0.65, 0.24], [1, 0]]);
  S.cone = (() => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d'); for (let y = 0; y < 128; y++) { const w = 7 + y * 0.44, a = 0.95 - y * 0.0035, g = x.createLinearGradient(64 - w, 0, 64 + w, 0); for (const [k, v] of [[0, 0], [0.25, 0.55], [0.5, 1], [0.75, 0.55], [1, 0]]) g.addColorStop(k, `rgba(255,226,178,${a * v})`); x.fillStyle = g; x.fillRect(64 - w, y, w * 2, 1); } return freeze(c); })();
  S.tuft = [0, 1, 2].map(() => sprite(40, 30, 2, tuftSprite));
  S.trunk = sprite(90, H + 20, 0.16, nearTrunk); // painted tiny and stretched, so it is out of focus
  S.streak = sprite(96, 96, 0.36, x => { // painted small, so it stays soft when stretched
    const random = rng(73);
    for (let y = 0; y < 96; y += 9) {
      x.globalAlpha = 0.35 + random() * 0.65;
      x.drawImage(S.beam, random() * 14, y - 3, 82, 9 + random() * 6);
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in';
    x.drawImage(S.beam, 0, 0, 96, 96);
    x.globalCompositeOperation = 'source-over';
  });
  S.shafts = sprite(200, 180, 1, x => {
    const shaft = x.createLinearGradient(-1, 0, 1, 0); shaft.addColorStop(0, 'rgba(255,226,150,0)'); shaft.addColorStop(0.35, 'rgba(255,230,160,.8)'); shaft.addColorStop(0.65, 'rgba(255,230,160,.8)'); shaft.addColorStop(1, 'rgba(255,226,150,0)');
    for (const slope of [0.24, 0.55, 0.9]) {
      x.save(); x.transform(1, 0, slope, 1, 6, 0);
      for (let y = 0; y < 180; y++) {
        const w = 3 + y * 0.12;
        x.globalAlpha = Math.sin(Math.PI * y / 180);
        x.fillStyle = shaft; x.save(); x.scale(w, 1); x.fillRect(-1, y, 2, 1); x.restore();
      }
      x.restore();
    }
  });
  // A compressed, inverted impression of the tyres, trousers, jumper and scarf.
  S.passing = sprite(156, 48, 1, x => {
    x.scale(1, 0.3); x.lineWidth = 5; x.strokeStyle = '#493a39';
    for (const wheel of [36, 122]) {
      x.beginPath(); x.arc(wheel, 29, 29, 0, 7); x.stroke();
    }
    x.fillStyle = '#52617a'; x.fillRect(73, 8, 13, 61);
    x.fillStyle = '#c18e54'; x.fillRect(60, 66, 30, 48);
    x.fillStyle = '#bd4932'; x.fillRect(49, 109, 40, 10);
  });
  buildPeople(); clay?.buildClay(); buildPets(); buildCrow(); if (day >= 38) newPerch(); buildTown(); buildBin(); buildStory(); buildCinema();
  mark?.close?.(); { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 16, 16); mark = freeze(c); } marked = intact(); // a browser that hides pixels cannot be asked
}
for (const [x, k, from] of SHIULI) if (test || paperDate() >= new Date(from + 'T00:00')) PLANTS.push({ sp: 'shiuli', x, k, ph: x, kick: 0 });
let base = 1, out = 1, oy = 0, VH = H; // out < 1 shows more of the village, with more sky above and more grass below
function fit() { s = base * out; vw = innerWidth / s; VH = Math.max(H, innerHeight / s); oy = out < 1 ? Math.max(0, VH - H) * 0.7 : 0; }
function size() {
  const d = DPR(); cv.width = innerWidth * d; cv.height = innerHeight * d; stale = true;
  const old = base; base = s = Math.max(innerHeight / H, innerWidth / W); if (!L || Math.abs(old - base) > 0.15) build(); fit();
  if (bub) place();
}

/* ---------- light: device clock, real sunrise and sunset ---------- */
let env = null, rideShift = 0;
// What is in the air right now. It drifts towards the real weather, so rain rolls in instead of switching on.
const now0 = () => ({ cloud: sky.cloud, rain: sky.rain, fog: sky.fog, wind: sky.wind, storm: sky.storm ? 1 : 0, hot: heat(sky), cold: chill(sky), wet: sky.rain > 0 ? 1 : wetFor(100) ? 0.75 : 0, bow: 0 });
const wetFor = min => !!sky.wetAt && Date.now() - sky.wetAt < min * 6e4, air = now0();
function drift(dt) {
  const to = now0(); if (sky.rain < 0.1 && wetFor(45) && env?.sun > 0.02 && env.sun < 0.98) to.bow = 1;
  for (const k in to) { const d = to[k] - air[k], v = dt * (k === 'bow' ? 0.12 : 0.22); air[k] = Math.abs(d) <= v ? to[k] : air[k] + Math.sign(d) * v; }
}
const phase = (p => p >= 0 && p <= 1 ? p : ((((Date.now() / 864e5 - 10962.76) / 29.530588) % 1) + 1) % 1)(parseFloat(new URLSearchParams(location.search).get('moon'))), full = (1 - Math.cos(phase * 2 * Math.PI)) / 2; // tonight's real moon
function light() {
  const h = hour() + rideShift, r = sky.sunrise, z = sky.sunset, m = moment(h, r, z), A = MOMENTS[m.a].tint, B = MOMENTS[m.b].tint, p = (h - r) / (z - r), moonlit = t => t[1] - (t[2] === 1 ? full * 0.1 : 0);
  env = { ...m, tints: [[A[0], moonlit(A) * (1 - m.k)], [B[0], moonlit(B) * m.k]], dark: mix(A[2], B[2], m.k), sun: p > -0.06 && p < 1.06 ? p : null, h };
}
// Leaves and clouds are repainted by the weather: deep and shining in rain, slate in a storm, milky in fog, dusty in heat.
let leafKey = '';
function season() {
  const low = env.sun === null ? 0 : (1 - Math.sin(clamp(env.sun) * Math.PI)) * (1 - air.cloud * 0.8), key = [air.rain, air.storm, air.fog, air.hot, air.cold, air.cloud, low].map(v => Math.round(v * 6)).join('') + env.a + Math.round(env.k * 4) + (env.sun > 0.5); if (key === leafKey || !S.sky) return; leafKey = key;
  const dip = (im, washes) => { const w = im.width, h = im.height, o = document.createElement('canvas'); o.width = w; o.height = h; const x = o.getContext('2d'); x.drawImage(im, 0, 0); x.globalCompositeOperation = 'source-atop'; washes(x, w, h); return freeze(o); }, keep2 = (name, im) => { S.live[name]?.close?.(); S.live[name] = im; };
  const wet = (x, w, h, k) => {
    const lay = (c, a, a2 = a) => { if (a * k < 0.01 && a2 * k < 0.01) return; const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(${c},${a * k})`); g.addColorStop(1, `rgba(${c},${a2 * k})`); x.fillStyle = g; x.fillRect(0, 0, w, h); };
    lay('96,116,120', 0.2 * air.cloud); lay('16,84,62', 0.42 * air.rain); lay('226,246,238', 0.3 * air.rain, 0); lay('34,44,86', 0.4 * air.storm); lay('232,196,96', 0.42 * air.hot, 0.3 * air.hot); lay('196,214,224', 0.36 * air.cold, 0.1 * air.cold); lay('228,230,224', 0.62 * air.fog, 0.42 * air.fog);
    if (low > 0.08) { const L = env.sun > 0.5, g = x.createLinearGradient(L ? 0 : w, 0, L ? w * 0.75 : w * 0.25, h * 0.5); g.addColorStop(0, `rgba(255,158,70,${0.55 * low * k})`); g.addColorStop(1, 'rgba(255,158,70,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  };
  for (const k in SPRITES) keep2(k, dip(S[k].c, (x, w, h) => wet(x, w, h, 1))); keep2('mid', dip(L.mid.c, (x, w, h) => wet(x, w, h, 0.8)));
  let c = blend(MOMENTS[env.a].puff, MOMENTS[env.b].puff, env.k); c = blend(blend(c, '#aeb6bc', air.cloud * 0.5 * (1 - env.dark * 0.6)), '#454d66', Math.max(air.storm * 0.85, air.rain * 0.45));
  S.puff.forEach((q, i) => keep2('puff' + i, dip(q.c, (x, w, h) => { x.fillStyle = rgba(c, 0.9); x.fillRect(0, 0, w, h); const g = x.createLinearGradient(0, h * 0.2, 0, h); g.addColorStop(0, 'rgba(255,252,240,.35)'); g.addColorStop(1, `rgba(60,58,96,${0.2 + air.storm * 0.25})`); x.fillStyle = g; x.fillRect(0, 0, w, h); })));
  const water = i => blend(blend(MOMENTS[env.a].sky[i], MOMENTS[env.b].sky[i], env.k),
    blend(WEATHERS.grey.sky[i], WEATHERS.storm.sky[i], air.storm), clamp(air.cloud * 0.7 + air.rain * 0.25));
  S.water = rgba(water(1), 0.8);
  keep2('pond', sprite(240, 36, 1, x => {
    const sky = x.createLinearGradient(0, 0, 0, 36);
    sky.addColorStop(0, water(3)); sky.addColorStop(1, water(0));
    x.fillStyle = sky; x.fillRect(0, 0, 240, 36);
    x.translate(120, 0); x.scale(0.49, -0.084);
    x.drawImage(S.live.tree, -330, -350, 300, 350);
    x.drawImage(S.live.palm, 21, -378, 258, 378);
    x.drawImage(S.live.palm2, 88, -317, 216, 317);
  }).c);
  stale = true;
}

// Cards, buttons, ink and the phone's own bars all take their colours from the painting.
const swatch = document.createElement('canvas').getContext('2d', { willReadFrequently: true }); swatch.canvas.width = 8; swatch.canvas.height = 3;
let barsAt = 0, barsFor = '', easing = false;
function bars(now) {
  const veil = document.querySelector('.veil:not([hidden])'), state = `${!!veil}${mode}${env.a}${cv.height}`;
  if (now - barsAt < (state === barsFor && !easing ? 5000 : 400)) return; barsAt = now; barsFor = state; checkMark(); const to = now0(); easing = ['cloud', 'rain', 'fog', 'storm', 'hot', 'cold'].some(k => Math.abs(to[k] - air[k]) > 0.01);
  season(); const p = palette(env, air); if (wear(p)) document.querySelectorAll('.sheet,.news,.btn,#bubble').forEach(edge);
  const w = cv.width, h = cv.height, n = Math.max(2, Math.round(h * 0.012)); swatch.drawImage(cv, 0, 0, w, n, 0, 0, 8, 1); swatch.drawImage(cv, 0, h - n, w, n, 0, 1, 8, 1); swatch.drawImage(cv, 0, h * 0.02, Math.min(w, h * 0.3), h * 0.15, 0, 2, 8, 1);
  const d = swatch.getImageData(0, 0, 8, 3).data, row = (y, dim) => { const v = [0, 1, 2].map(k => { let q = 0; for (let x = 0; x < 8; x++) q += d[(y * 8 + x) * 4 + k] / 8; return q; }); return dim ? blend(hex(v), p.ink, 0.36) : hex(v); };
  document.querySelector('meta[name=theme-color]').content = row(0, veil); document.documentElement.style.background = document.body.style.background = row(1, veil); over(row(2), p);
}

/* ---------- live state ---------- */
const me = { x: 130, v: 0, roll: 0, pedal: 0.6, papers: 5, stop: 1, toss: 0, ring: 0, wave: 0, look: 0, umb: 0, read: 0 };
const folk = HOUSES.map(() => ({ k: 0, to: 0, greet: 0 })), throws = [], bits = [], rings = [];
let tea = null, teaCam = 0, haruGo = 0, goatWalk = false, plate = ''; const benchGreet = [0, 0, 0];
// one small choice at every door
const basket = { y: 0, to: 0, full: false, gift: false }; let visit = null, seeCam = 0, seeAt = 0, flower = false, sprout = 0;
// lamps: where each hangs. The locked house has none.
const LAMPS = [[AT.master + 122, G - 84], [AT.doctor + 88, G - 92], [AT.tea - 178, G - 120], [AT.mashi + 39, G - 100]], lit = [0, 0, 0, 0, 0], litTo = [0, 0, 0, 0, 0]; let nightRide = false;
const nightKey = () => key(new Date(Date.now() - 5 * 36e5)), late = () => env && (env.h > sky.sunset + 0.6 || env.h < 4);
const lampK = i => nightRide ? Math.max(lit[i], wick(i, clock, target === i)) : late() ? (save.night === nightKey() ? 1 : 0) : 1, asleep = () => late() && (nightRide || !document.body.classList.contains('riding'));
const errand = { done: false, load: '', job: ERRANDS[0] }; // something from the bajar for Mashima
let mode = 'idle', target = 0, goatAt = false, goatHop = 0, curtain = 0, gust = 0, lampOn = true, scatter = 0, flash = 0, bolt = null, talkEnd = 0, clock = 0;
const Z = rng(5), birds = Array.from({ length: 5 }, (_, i) => ({ x: Z() * 900, y: 170 + Z() * 90, p: i * 1.3 })), drops = Array.from({ length: 110 }, () => [Z(), Z(), Z()]);
const stars = Array.from({ length: 46 }, () => [Z(), Z() * 380, 0.7 + Z() * 1.3, Z() * 6]), flies = Array.from({ length: 74 }, () => [Z() * W, G - 90 + Z() * 150, Z() * 6]);
function puff(kind, x, y, n, spread = 20) {
  for (let i = 0; i < n && bits.length < 90; i++) bits.push({ kind, x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread * 0.4, vx: (Math.random() - 0.5) * 40 + (kind === 'leaf' ? -20 : 0), vy: kind === 'dust' ? -14 - Math.random() * 18 : kind === 'steam' ? -40 : 12 + Math.random() * 24, r: Math.random() * 6, age: 0, life: kind === 'leaf' ? 3 : kind === 'shiuli' ? 6 : 0.9 });
}
const wind = () => air.wind * (0.8 + 0.2 * Math.sin(clock * 0.37)) + gust;

/* ---------- depth: flat paintings standing at different distances ---------- */
const GY = G + 60, TRUNKS = [0, 1, 2, 3].map(i => i === 2 ? POND - 150 : (HOUSES[i].x + HOUSES[i + 1].x) / 2); const VERGE = (Q => Array.from({ length: 90 }, (_, i) => [Q() * W, Q(), i % 3]).sort((a, b) => a[1] - b[1]))(rng(31)); let lean = 0, zoom = 1, panTo = 0;
const nearer = p => p.x + (cam + vw / 2 - p.x) * 0.13; // things behind the houses slide a little less
function depth(c, k, fn) { const z = 1 + (zoom - 1) * k; c.save(); c.translate(vw / 2, GY); c.scale(z, z); c.translate(-vw / 2, -GY); fn(); c.restore(); }
// The sun stands behind the lane, so every shadow falls towards us.
function castShadow(c, x, y, w, len, a, sk) { const g = c.createLinearGradient(0, y, 0, y + len); g.addColorStop(0, `rgba(62,44,84,${a})`); g.addColorStop(1, 'rgba(62,44,84,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(x - w, y); c.lineTo(x + w, y); c.lineTo(x + w * 1.12 + sk * len, y + len); c.lineTo(x - w * 1.12 + sk * len, y + len); c.fill(); }
// Everything far away is painted at half size: cheaper, and softer like real distance.
function backdrop(t, clear, sx, sy, mist) {
  const c = ctx;
  const paintSkyIn = (k, a) => { if (a > 0.01) { c.globalAlpha = a; c.drawImage(S.sky(k), 0, -oy, vw, G + 40 + oy); } };
  paintSkyIn(env.a, 1); paintSkyIn(env.b, env.k); { const lit = 1 - env.dark * 0.55; paintSkyIn('grey', clamp(air.cloud - 0.3) * 1.05 * lit * (1 - air.storm)); paintSkyIn('heat', air.hot * 0.75 * lit * (1 - air.cloud)); paintSkyIn('storm', air.storm * 0.94 * lit); paintSkyIn('mist', air.fog * 0.8 * lit); } c.globalAlpha = 1;
  if (air.bow > 0.02) { const x = vw - sx, r = Math.min(vw * 0.82, 400); c.lineWidth = 8; ['#d9574a', '#ea9a4c', '#f2d469', '#7fb27a', '#6a9cc4', '#8b74b4'].forEach((k, i) => { c.strokeStyle = rgba(k, 0.42 * air.bow); c.beginPath(); c.arc(x, G + 10, r - i * 7.5, Math.PI, 0); c.stroke(); }); } // after the rain
  if (env.dark > 0.55) { // stars and moon
    const a = clamp((env.dark - 0.55) * 2.6) * clear;
    c.fillStyle = '#fff6dc'; for (const [x, y, r, p] of stars) { c.globalAlpha = a * (0.55 + 0.45 * Math.sin(t * 1.3 + p)); c.beginPath(); c.arc(x * vw, y * (380 + oy) / 380 - oy, r, 0, 7); c.fill(); }
    c.globalAlpha = 1;
  }
  if (env.sun !== null) {
    const a = 0.25 + clear * 0.75, g = c.createRadialGradient(sx, sy, 10, sx, sy, 190);
    g.addColorStop(0, `rgba(255,214,140,${0.6 * a})`); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(sx - 190, sy - 190, 380, 380); c.globalAlpha = clamp(1.15 - air.cloud - air.rain) * mix(1, 0.6, Math.sin(clamp(env.sun) * Math.PI)); { const q = 60 * (1 + air.hot * 0.35); c.drawImage(S.sun.c, sx - q, sy - q, q * 2, q * 2); }; c.globalAlpha = 1;
  }
  { const n = Math.min(9, 1 + Math.round(air.cloud * 8)), span = vw + 760; for (let i = 0; i < n; i++) { const im = S.live['puff' + i % 3]; if (!im) break; const z = 0.75 + (i * 5 % 7) * 0.13 + air.storm * 0.35, x = (i * 397 + t * (3 + air.wind * 20) * (0.7 + z * 0.4)) % span - 380; c.globalAlpha = clamp(0.5 + air.cloud * 0.4) * (1 - air.fog * 0.75); c.drawImage(im, x, 34 + (i * 83) % 250, 330 * z, 120 * z); } c.globalAlpha = 1; }
  if (bolt && flash > 0.45) for (const [q, a] of [[9, 0.25], [3, 0.95]]) { c.strokeStyle = `rgba(255,250,226,${a})`; c.lineWidth = q; c.lineJoin = 'round'; c.beginPath(); bolt.forEach(([x, y], i) => i ? c.lineTo(x * vw, y) : c.moveTo(x * vw, y)); c.stroke(); }
  if (air.rain < 0.2 && env.dark < 0.75) {
    c.strokeStyle = 'rgba(66,52,62,.65)'; c.lineWidth = 1.7; c.lineCap = 'round';
    for (const b of birds) { const x = (b.x + t * 15 + scatter * 160) % (vw + 100) - 50, y = b.y - scatter * 60 + Math.sin(t * 0.7 + b.p) * 6, gl = Math.sin(t * 0.8 + b.p) > 0.2 ? 1 : 0.25, f = Math.sin(t * 8 + b.p) * 4.5 * gl; c.beginPath(); c.moveTo(x - 10, y - f); c.quadraticCurveTo(x - 4, y - 4 - f * 0.4, x, y); c.quadraticCurveTo(x + 4, y - 4 - f * 0.4, x + 10, y - f); c.stroke(); }
  }
  const far = L.far, room = clamp(cam / Math.max(1, W - vw)); depth(c, 0.2, () => c.drawImage(far.c, -room * Math.max(0, far.w - vw), FAR_Y, Math.max(far.w, vw), far.h));
  depth(c, 0.5, () => { const mw = Math.max(MID_W, vw); c.globalAlpha = 1 - env.dark * 0.5; c.drawImage(S.live.mid || L.mid.c, -room * (mw - vw), G - 140, mw, 150); c.globalAlpha = 1; });
  { const g = c.createLinearGradient(0, G - 190, 0, G - 6), k = 0.34 * (1 - env.dark * 0.95); g.addColorStop(0, 'rgba(250,240,220,0)'); g.addColorStop(0.75, `rgba(250,240,220,${k})`); g.addColorStop(1, `rgba(250,240,220,${k * 0.5})`); c.fillStyle = g; c.fillRect(0, G - 190, vw, 184); } // morning haze
  if (mist > 0.03) fog(t, mist * 0.75, G - 80);
}
// Night is a dark sheet laid over the painting, and every lamp makes a hole in it: whatever stands in the light keeps its own colours.
const shade = document.createElement('canvas');
function nightfall(c, rgb) {
  const k = 1 / 3, w = Math.ceil(vw * k), h = Math.ceil((VH + 1) * k), x = shade.x ||= shade.getContext('2d', { alpha: false }); if (shade.width !== w || shade.height !== h) { shade.width = w; shade.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = `rgb(${rgb.map(Math.round)})`; x.fillRect(0, 0, w, h);
  const f = clamp((env.dark - 0.15) * 1.5) * (1 - air.fog * 0.3);
  if (f > 0.02) {
    x.setTransform(k * zoom, 0, 0, k * zoom, (vw / 2) * (1 - zoom) * k, (oy + GY * (1 - zoom)) * k); x.globalCompositeOperation = 'lighter';
    const pool = (px, y, rx, ry, a) => { px -= cam; if (a < 0.02 || px < -rx - 40 || px > vw + rx + 40) return; x.globalAlpha = Math.min(1, a * f); x.drawImage(S.light, px - rx, y - ry, rx * 2, ry * 2); };
    if (posts) for (const p of LIGHTS) if (p !== LAMP || lampOn) { if (p > cam - 220 && p < cam + vw + 220) { x.globalAlpha = f * 0.85; x.drawImage(S.cone, p - cam - 150, G - 176, 300, 262); } pool(p, G + 76, 215, 58, 0.8); pool(p, G - 150, 120, 110, 0.55); }
    if (night.train !== null) { x.globalAlpha = f * 0.62; x.drawImage(glim, 0, BANK, vw, 64); }
    if (away) pool(farX(CAMP) + cam, G - 74, 168, 104, away.fire * campSeen);
    LAMPS.forEach(([p, y], i) => { const v = lampK(i); pool(p, y + 26, 190, 150, 0.85 * v); pool(p, G + 70, 170, 46, 0.55 * v); });
    if (!asleep()) { pool(AT.tea - 20, G - 60, 230, 150, 0.8); pool(AT.tea - 20, G + 70, 200, 50, 0.5); } // the stall is open
    if (day > 44 && hour() < 23.5 && hour() > 5) for (const [p, y] of houseWindows) pool(p, y, 90, 80, 0.55);
    if (bagStage() >= OPEN) { pool(SHOP, G - 78, 105, 100, 0.75); pool(SHOP, G + 20, 100, 30, 0.4); }
    pool(AT.lock + 26, G - 198, 90, 90, 0.7 * (0.4 + 0.6 * lampK(4)));
    if (fest) for (const [p, y] of decorLights()) pool(p, y, 120, 105, 0.6); { const h = headlamp(); if (h) { pool(h[0] + h[1] * 40, G + 76, 90, 40, 0.8); pool(h[0] - h[1] * 90, G + 10, 130, 120, 0.4); } }
    for (const [p, y] of sceneLights()) { pool(p, y, 130, 120, 0.9); pool(p, G + 74, 120, 36, 0.5); }
    if (!gone()) { if (!tea && !visit) pool(me.x + 78, G + 88, 150, 62, 0.85); pool(me.x + 8, G + 40, 105, 120, 0.5); } // his own lamp, and enough light to see his face
  }
  c.globalCompositeOperation = 'multiply'; c.drawImage(shade, 0, -oy, w / k, h / k); c.globalCompositeOperation = 'source-over';
}
// The railway runs behind everything. The village is painted in thin colour, so its shapes are cut out of the train, or it would show through the walls.
const BANK = G - 92, bank = document.createElement('canvas'), glim = document.createElement('canvas'); let bankFor = '';
function plant(c, p, t, wd) { // plants lean from the root
  const q = S[p.sp], w = q.w * p.k, h = q.h * p.k, px = nearer(p); if (px + w / 2 < cam || px - w / 2 > cam + vw) return;
  const lean = Math.sin(t * 1.1 + p.ph) * 0.012 * (0.5 + wd * 2.4) + wd * 0.02 + air.storm * (0.075 + Math.sin(t * 3.1 + p.ph) * 0.02) * (calm ? 0 : 1) + Math.sin(t * 15) * p.kick * 0.045;
  c.save(); c.translate(px, G - 6); c.transform(1, 0, -lean, 1, 0, 0); c.drawImage(S.live[p.sp] || q.c, -w / 2, -h, w, h); c.restore();
}
function strip(o, t, wd, paint) {
  const q = Math.min(1.5, DPR() * s), w = Math.ceil(vw * q), h = Math.ceil(64 * q), x = o.x ||= o.getContext('2d'); if (o.width !== w || o.height !== h) { o.width = w; o.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, w, h); x.setTransform(w / vw, 0, 0, q, 0, -BANK * q); paint(x);
  x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; const im = L.lane.c, r = im.width / W;
  for (let i = 0; i < 4; i++) { x.drawImage(im, cam * r, (BANK - LANE_Y) * r, vw * r, 64 * r, 0, BANK, vw, 64); x.save(); x.translate(-cam, 0); for (const p of PLANTS) plant(x, p, t, wd); x.restore(); }
}
function railway(c, t) {
  const on = night.train !== null && env.dark > 0.5, y = G - 48, wd = calm ? 0 : wind(), now = [cam.toFixed(1), vw, s, qual, leafKey, day].join(); // without a train the picture is kept until the view moves
  if (on || now !== bankFor) { bankFor = on ? '' : now; strip(bank, t, wd, x => { drawRails(x, vw, farX(0), y); if (on) drawTrain(x, vw, y); }); if (on) strip(glim, t, wd, x => drawTrainLight(x, vw, y)); }
  c.drawImage(bank, 0, BANK, vw, 64);
}
// The picnic far away in the fields. The lane is cut out of its picture, the same way as the train.
const camp = document.createElement('canvas'); let away = null, campSeen = 0;
function drawCamp(c, t) {
  campSeen = 0; if (!away) return; const X = farX(CAMP), x0 = X - BOX.w / 2; if (x0 > vw + 40 || x0 + BOX.w < -40) return; campSeen = hid(X) * (1 - air.fog * 0.7);
  const q = Math.min(1.5, DPR() * s), w = Math.ceil(BOX.w * q), h = Math.ceil(BOX.h * q), x = camp.x ||= camp.getContext('2d'), wd = calm ? 0 : wind(); if (camp.width !== w || camp.height !== h) { camp.width = w; camp.height = h; }
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.clearRect(0, 0, w, h); x.setTransform(q, 0, 0, q, -x0 * q, -BOX.y * q); drawPicnic(x, X, away, t, env.dark, wd);
  x.globalCompositeOperation = 'destination-out'; x.globalAlpha = 1; x.translate(-cam, 0); const im = L.lane.c, r = im.width / W, a = Math.max(0, cam + x0), b = Math.min(W, cam + x0 + BOX.w);
  for (let i = 0; i < 4; i++) { x.drawImage(im, a * r, (BOX.y - LANE_Y) * r, (b - a) * r, BOX.h * r, a, BOX.y, b - a, BOX.h); for (const p of PLANTS) if (Math.abs(nearer(p) - cam - X) < 330) plant(x, p, t, wd); }
  c.globalAlpha = 1 - air.fog * 0.7; c.drawImage(camp, x0, BOX.y, BOX.w, BOX.h); c.globalAlpha = 1;
}
function spill(c, x, strength, width, cycle = false) {
  if (strength < 0.03 || x < cam - width || x > cam + vw + width) return;
  const wet = air.wet, y = G + (cycle ? 109 : 74), h = cycle ? 18 : 42;
  c.globalAlpha = strength * (0.62 - wet * 0.2);
  c.drawImage(S.glow, x - width, y - h, width * 2, h * 2);
  if (wet * strength > 0.04) {
    const sway = calm || qual > 1 ? 0 : Math.sin(clock * 1.7 + x * 0.01) * 3;
    const length = (cycle ? 64 : 136) * (0.65 + wet * 0.35);
    c.globalAlpha = Math.min(1, strength * wet * 0.62);
    c.drawImage(S.streak.c, x - width * 0.6 + sway, y - length * 0.42, width * 1.2, length);
  }
  c.globalAlpha = 1;
}
function pond(c, t) {
  if (POND < cam - 132 || POND > cam + vw + 132) return;
  if (S.live.pond) {
    c.save(); c.translate(POND, G + 14);
    c.beginPath(); c.ellipse(0, 0, 114, 16, 0, 0, 7); c.clip();
    c.globalAlpha = 0.86 - air.fog * 0.3;
    const step = calm || qual === 3 ? 36 : qual > 1 ? 9 : 4;
    for (let y = 0; y < 36; y += step) {
      const dx = step === 36 ? 0 : Math.sin(t * 1.6 + y * 0.47) * (1.3 + air.wind);
      c.drawImage(S.live.pond, 0, y, 240, step, dx - 120, y - 18, 240, step);
    }
    c.restore();
  }
  c.drawImage(L.surface.c, POND - 132, G - 76, 264, 112);
}
// rain, storm, fog, heat and the colour of the hour, laid over the finished picture
function veils(c, t, lamps) {
  if (air.rain) { c.fillStyle = `rgba(96,116,138,${0.14 * air.rain})`; c.fillRect(0, -oy, vw, VH + 1); }
  if (air.storm > 0.02) { c.fillStyle = `rgba(38,42,78,${0.24 * air.storm * (1 - env.dark * 0.8)})`; c.fillRect(0, -oy, vw, VH + 1); }
  if (air.fog > 0.02) { c.fillStyle = `rgba(232,232,226,${0.2 * air.fog * (1 - env.dark * 0.7)})`; c.fillRect(0, -oy, vw, VH + 1); }
  if (air.hot > 0.02 && env.dark < 0.4) { c.fillStyle = `rgba(255,206,110,${0.13 * air.hot})`; c.fillRect(0, -oy, vw, VH + 1); c.strokeStyle = `rgba(255,240,196,${0.11 * air.hot})`; c.lineWidth = 9; for (let j = 0; j < 3; j++) { c.beginPath(); for (let x = -10; x <= vw + 14; x += 14) c.lineTo(x, G + 44 - j * 26 + Math.sin(x * 0.045 + t * (2 + j * 0.5) + j) * 3.2); c.stroke(); } } // the air trembling
  { const rgb = [255, 255, 255]; for (const [col, a] of env.tints) for (let i = 0; i < 3; i++) rgb[i] *= 1 - a + a * parseInt(col.slice(1 + i * 2, 3 + i * 2), 16) / 255; // both tints in one pass
    if (lamps && env.dark > 0.15) nightfall(c, rgb); else if (Math.min(...rgb) < 253) { c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgb(${rgb.map(Math.round)})`; c.fillRect(0, -oy, vw, VH + 1); c.globalCompositeOperation = 'source-over'; } }
}
// The river ghat is drawn in place of the lane, with the same sky, weather and hour.
const river = { on: false, x: 0, v: 0, drag: null, sign: null }, riverView = () => ({ cam: river.x, vw, day, dark: env.dark, h: env.h, wind: air.wind, rain: air.rain, back: c => c.drawImage(back, 0, -back.oy, vw, back.height / back.k), glow(c, x, y, r, a) { c.globalAlpha = Math.min(1, a); c.drawImage(S.glow, x - r, y - r, r * 2, r * 2); } });
function drawRiver(c, t) {
  const w = riverView(); drawGhat(c, t, w); if (air.fog > 0.05) fog(t, air.fog * 0.5, G + 10); veils(c, t, false); drawGhatLights(c, t, w); if (air.rain > 0.02) rain(t);
}
function openRiver() {
  if (river.on || !idle()) return; pauseScenes(2); subtitle(); enter(day, sprite, Math.min(s * DPR(), 1.5)); river.on = true; river.x = clamp(640 - vw / 2, 0, WIDE - vw); river.v = 0; document.body.classList.add('river'); $('river').hidden = false; thud();
}
function closeRiver() { if (!river.on) return; river.on = false; subtitle(); $('river').hidden = true; document.body.classList.remove('river'); leaveGhat(); pauseScenes(4); stale = true; }
function touchRiver(e) {
  const x = e.clientX / s + river.x, y = e.clientY / s - oy, k = ghatAt(x, y, calm ? 0 : clock, riverView()); bloom(e.clientX, e.clientY); if (!k) return;
  buzz(8); if (k === 'kids') giggle(); else if (['river', 'boat', 'far', 'lift'].includes(k)) plop(); else if (k === 'majhi') tone(660, 0.18, 0.035, 0, 'sine', 780); else if (k === 'lamps') tone(1047, 0.9, 0.025); else rustle();
  subtitle(k === 'majhi' ? 'Kanai-majhi' : k === 'kids' ? 'Children' : '', turnOf(GHAT[k])); subAt = setTimeout(() => subtitle(), 4600);
}
{ const r = $('river');
  r.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; river.v = 0; river.drag = { id: e.pointerId, x: e.clientX, from: e.clientX, moved: false, t: e.timeStamp }; try { r.setPointerCapture(e.pointerId); } catch {} });
  r.addEventListener('pointermove', e => { const d = river.drag; if (!d || d.id !== e.pointerId || (!d.moved && Math.abs(e.clientX - d.from) < 9)) return; if (!d.moved) { d.moved = true; d.x = e.clientX; } const go = (d.x - e.clientX) / s; river.x = clamp(river.x + go, 0, Math.max(0, WIDE - vw)); river.v = mix(river.v, go / Math.max(8, e.timeStamp - d.t) * 1000, 0.5); d.x = e.clientX; d.t = e.timeStamp; busyAt = performance.now(); });
  const up = e => { const d = river.drag; river.drag = null; if (!d || d.moved) { if (d && e.timeStamp - d.t > 90) river.v = 0; return; } if (e.type === 'pointerup') touchRiver(e); }; r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up);
  r.addEventListener('wheel', e => { e.preventDefault(); river.x = clamp(river.x + (e.deltaX || e.deltaY) / s, 0, Math.max(0, WIDE - vw)); }, { passive: false });
  addEventListener('keydown', e => { if (!river.on) return; if (e.key === 'Escape') return closeRiver(); const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); river.v = clamp(river.v + d * 420, -900, 900); busyAt = performance.now(); } });
  $('leave').onclick = () => { tap(); closeRiver(); };
}
function stepRiver(dt) { if (!river.on) return; if (mode !== 'idle' || document.querySelector('.veil:not([hidden])') && !document.body.classList.contains('river')) return closeRiver(); pauseScenes(3); if (!river.drag && Math.abs(river.v) > 4) { river.x = clamp(river.x + river.v * dt, 0, Math.max(0, WIDE - vw)); river.v *= Math.exp(-dt * 3.2); busyAt = performance.now(); } }
function frame() {
  if (!S.live.pond) season();
  const t = calm ? 0 : clock, c = main, d = DPR() * s, clear = 1 - air.cloud * 0.85; let sx = 0, sy = 0;
  if (env.sun !== null) { sx = vw * mix(0.8, 0.22, env.sun); sy = 418 - Math.sin(clamp(env.sun) * Math.PI) * 168; }
  const mist = Math.max(air.fog, SEASON === 'winter' ? clamp(env.dark * 1.2) * 0.45 + 0.08 : 0);
  { // standing still, the distance needs repainting only now and then
    const k = Math.max(0.6, DPR() * base * 0.5) * out, bw = Math.ceil(innerWidth / base * k / out), bh = Math.ceil((G + 40) * k / out), rest = Math.abs(cam - back.cam) < 0.4 && zoom === back.zoom && out === back.out; if (back.width !== bw || back.height !== bh) { back.width = bw; back.height = bh; stale = true; }
    if (stale || out !== back.out || tick++ % (rest ? 4 : qual > 1 ? 2 : 1) === 0) { ctx = back.x ||= back.getContext('2d', { alpha: false }); back.k = k; ctx.setTransform(bw / vw, 0, 0, k, 0, oy * k); back.oy = oy; back.out = out; ctx.globalAlpha = 1; backdrop(t, clear, sx, sy, mist); ctx = main; back.cam = cam; back.zoom = zoom; stale = false; }
  }
  c.setTransform(d, 0, 0, d, 0, oy * d); c.globalAlpha = 1; c.drawImage(back, 0, -oy, vw, back.height / back.k);
  if (river.on) return drawRiver(c, t);

  c.save(); c.translate(vw / 2, GY); c.scale(zoom, zoom); c.translate(-vw / 2, -GY); railway(c, t); drawCamp(c, t); drawFarKitchens(c, t, farX, vw, calm ? 0 : wind()); c.translate(-cam, 0);
  const wd = calm ? 0 : wind();
  for (const p of PLANTS) plant(c, p, t, wd);
  { const im = L.lane.c, r = im.width / W, x0 = Math.max(0, Math.floor(cam) - 2), w = Math.min(W - x0, Math.ceil(vw) + 4), h = G + 144 - LANE_Y; c.drawImage(im, x0 * r, 0, w * r, h * r, x0, LANE_Y, w, h); }
  if (cam < AT.mashi + 260 && cam + vw > AT.mashi - 200) drawKitchen(c, t, wd, folk[3].greet);
  pond(c, t);
  if (env.sun > 0 && env.sun < 1 && air.rain < 0.05 && air.storm < 0.05 && air.cloud < 0.72) { // sunbeams through the mist
    const a = clamp((env.sun < 0.5 ? mist : air.fog) * 2.4) * clamp((sy - 285) / 50) * clamp((0.72 - air.cloud) * 4) * 0.8;
    if (a > 0.02) { c.save(); c.translate(sx + cam, sy - 40); c.scale(env.sun < 0.5 ? -1 : 1, 1); c.globalAlpha = a; c.drawImage(S.shafts.c, -30, 0, 470, 400); c.restore(); }
  }
  { // the near verge moves faster than the lane, row by row
    const im = L.lane.c, r = im.width / W, mid = cam + vw / 2; for (let y = G + 142, dy = qual > 1 ? 5 : 2; y < VH - oy; y += dy) { const h = dy + 0.6, n = (y - G - 142) % 112, f = 1 + Math.min(58, y - G - 142) * 0.0055, sw = vw / f, x0 = clamp(mid - sw / 2, 0, W - sw); c.drawImage(im, x0 * r, (G + 142 + (n < 56 ? n : 112 - n) - LANE_Y) * r, sw * r, h * r, cam, y, vw, h); }
    if (air.wet > 0.05 && S.water) { // wet earth, and puddles that hold the sky
      c.fillStyle = `rgba(52,40,66,${0.17 * air.wet})`; c.fillRect(cam, G + 76, vw, 64);
      for (let i = 0; i < 30; i++) { const x = 90 + i * 163 + (i * 71) % 90, y = G + (i % 2 ? 84 : 128) + (i * 37) % 9, rx = 24 + (i * 29) % 30; if (x < cam - 60 || x > cam + vw + 60) continue; c.globalAlpha = air.wet; c.fillStyle = S.water; c.beginPath(); c.ellipse(x, y, rx, rx * 0.17, 0, 0, 7); c.fill(); c.globalAlpha = 1;
        if (qual < 2) shine(c, x, y, rx, air.wet, pets);
        if (Math.abs(x - me.x) < rx + 74) {
          c.save(); c.clip(); c.globalAlpha = air.wet * 0.62;
          const dx = qual > 1 || calm ? 0 : Math.sin(t * 2 + i) * 1.4;
          c.drawImage(S.passing.c, 0, 0, 156, tea || visit ? 18 : 48, me.x - 78 + dx, y - 7, 156, tea || visit ? 6 : 16);
          c.restore();
        }
        c.strokeStyle = 'rgba(255,252,240,.5)'; c.globalAlpha = air.wet; c.lineWidth = 1.2; c.beginPath(); c.ellipse(x, y, rx * 0.8, rx * 0.11, 0, 3.4, 5.2); c.stroke(); c.globalAlpha = 1; } }
    for (const [x, d, n] of VERGE) { const y = G + 152 + d * 46, q = mid + (x - mid) * (1 + (y - G - 142) * 0.0055), z = 0.8 + d * 0.5; if (q > cam - 40 && q < cam + vw + 40) c.drawImage(S.tuft[n].c, q - 20 * z, y - 26 * z, 40 * z, 30 * z); }
    if (env.sun !== null) { const p = clamp(env.sun), low = 1 - Math.sin(p * Math.PI), a = 0.3 * clear * (1 - air.rain), sunX = sx + cam;
      if (a > 0.03) for (const o of HOUSES) if (o.x > cam - 420 && o.x < cam + vw + 420) castShadow(c, o.x, G + 5, o.x === AT.tea ? 100 : 118, 34 + low * 52, a, clamp((o.x - sunX) / 420, -1.1, 1.1));
      if (a > 0.03) { folk.forEach((f, i) => { if (f.k > 0.5 && i !== 1 && casts(i)) castShadow(c, HOUSES[i].x + 90, G + 21, 15, 20 + low * 34, a * 0.9, clamp((HOUSES[i].x + 90 - sunX) / 300, -1.1, 1.1)); }); if (visit) castShadow(c, visit.x, G + visit.y, 14, 20 + low * 34, a * 0.9, clamp((visit.x - sunX) / 300, -1.1, 1.1));
        const k = clamp((me.x - sunX) / 260, -1.1, 1.1); c.save(); c.translate(me.x, G + 106); c.transform(1, 0, -k * 0.6, -(0.2 + low * 0.24), 0, 0); c.strokeStyle = c.fillStyle = `rgba(62,44,84,${a})`; c.lineWidth = 4; for (const q of [-43, 45]) { c.beginPath(); c.arc(q, -29, 29, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(-43, -29); c.lineTo(-14, -72); c.lineTo(33, -74); c.lineTo(0, -28); c.closePath(); c.stroke(); if (!tea && !visit) { c.beginPath(); c.moveTo(-14, -66); c.lineTo(2, -4); c.lineTo(12, -4); c.lineTo(13, -70); c.lineTo(20, -112); c.lineTo(24, -140); c.quadraticCurveTo(12, -166, -2, -140); c.lineTo(-6, -112); c.closePath(); c.fill(); } c.restore(); } }
  }
  if (posts) drawPosts(c, cam, cam + vw); if (fest) drawDecor(c, t, cam - 20, cam + vw + 20, { calm, wind: wd }); if (asleep()) drawShutter(c); if (day >= 3 && warm(asleep() && !nightRide)) drawCup(c, t);
  // sarees on the line
  CLOTHS.forEach(([q], i) => { const im = S.cloth[i], n = 9; for (let r = 0; r < n; r++) { const k = r / n, dx = (Math.sin(t * (1.6 + wd * 2) - k * 2.4 + i) * 3 - 5 * wd) * k * (0.5 + wd * 2.4); c.drawImage(im.c, 0, im.c.height * k, im.c.width, im.c.height / n + 1, AT.mashi + q - 4 + dx, G - 237 + im.h * k, im.w, im.h / n + 0.6); } });
  // the curtain upstairs
  if (day >= 30 && !asleep()) drawNirupama(c, AT.lock + 26, G - 183, t, bub?.s === 4 && bub.by?.startsWith('Nirupama') && performance.now() < talkEnd ? 1 : 0); else { c.save(); c.beginPath(); c.rect(AT.lock + 13, G - 225, 26, 52); c.clip(); c.fillStyle = '#d9c7a2'; const cw = 24 - Math.sin(curtain * Math.PI) * 15; c.fillRect(AT.lock + 13, G - 225, cw + Math.sin(t) * 0.7, 54); c.strokeStyle = 'rgba(110,80,60,.4)'; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(AT.lock + 13 + cw * i / 4, G - 225); c.lineTo(AT.lock + 13 + cw * i / 4 + 1, G - 171); c.stroke(); } c.restore(); }
  // steam from the kettle
  if (!asleep()) for (let i = 0; i < 6; i++) { const a = (t * 0.14 + i / 6) % 1; c.fillStyle = `rgba(250,245,236,${0.4 * (1 - a) * Math.min(1, a * 6)})`; c.beginPath(); c.arc(AT.tea + 78 - wd * a * 60 + Math.sin(a * 6 + i) * 9 * a, G - 78 - a * 130, 5 + a * 19, 0, 7); c.fill(); }
  for (const r of rings) { c.strokeStyle = `rgba(250,250,244,${0.8 * (1 - r.a)})`; c.lineWidth = 1.6; c.beginPath(); c.ellipse(r.x, r.y, 6 + r.a * 50, 2 + r.a * 10, 0, 0, 7); c.stroke(); }
  if (goatAt) { const b = 1 + Math.sin(t * 1.7) * 0.02; c.drawImage(S.goatZ.c, AT.lock + 20, G + 28 - 84 * b, 120, 84 * b); c.fillStyle = 'rgba(74,59,50,.7)'; c.font = '15px Vesper,serif'; const z = (t * 0.4) % 1; c.globalAlpha = 1 - z; c.fillText('z', AT.lock + 110 + z * 10, G - 46 - z * 22); c.globalAlpha = 1; }
  else if (goatWalk) { const j = Math.abs(Math.sin(me.roll * 1.5)) * 5 * clamp(me.v / 80) + Math.abs(Math.sin(goatHop * Math.PI * 2)) * 24 * goatHop; c.save(); c.translate(Math.min(AT.lock + 80 + (me.x - AT.lock + 46) * 0.9, W - 40), G + 40 - j); c.rotate(Math.sin(me.roll * 1.5) * 0.04); c.drawImage(S.goat.c, -48, -84, 110, 90); c.restore(); }
  else if (day >= 5 && asleep()) { const b = 1 + Math.sin(t * 1.7) * 0.02; c.drawImage(S.goatZ.c, GOAT - 54, G + 34 - 84 * b, 120, 84 * b); }
  else if (day >= 5) { const j = Math.abs(Math.sin(goatHop * Math.PI * 2)) * 24 * goatHop; c.save(); c.translate(GOAT, G + 34 - j); c.rotate(Math.sin(t * 0.9) * 0.012 - goatHop * 0.12); c.drawImage(S.goat.c, -48, -84, 110, 90); c.restore(); }
  const talk = performance.now() < talkEnd ? 1 : 0;
  if (plate && me.x > AT.lock - 60 && !me.toss) { c.save(); c.translate(AT.lock + 28, G - 14); c.fillStyle = '#c9ced0'; c.strokeStyle = 'rgba(60,60,70,.7)'; c.lineWidth = 1.1; c.beginPath(); c.ellipse(0, 0, 21, 5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#f2e3c0'; for (const z of [-10, 0, 10]) { c.beginPath(); c.ellipse(z, -4, 6, 4, 0.2, 0, 7); c.fill(); c.stroke(); } if (plate === 'note') { c.rotate(-0.15); c.fillStyle = '#fffaf0'; c.fillRect(20, -19, 22, 17); c.strokeRect(20, -19, 22, 17); c.beginPath(); c.moveTo(24, -13); c.lineTo(38, -13); c.moveTo(24, -8); c.lineTo(34, -8); c.stroke(); } c.restore(); }
  props(c, t); { const kids = talk && bub?.kid; drawGrove(c, t, cam, cam + vw, nearer(PLANTS.find(p => p.swing)), calm); drawKids(c, t, cam, cam + vw, true, kids); c.drawImage(L.fence.c, 785, G - 40, 240, 90); }
  if (day >= GHAT_FROM) drawSign(c, river.sign ||= buildSign());
  { const g = guestOf(); drawStory(c, day, t, { L: cam, R: cam + vw, guest: g, talk: talk && bub?.guest, arch: save.chose?.arch, night: asleep() }); const b = resident('babu'); b.gone = g === 'babu'; }
  drawBin(c, t, cam, cam + vw, showing('dustbin'));
  drawBag(c, t, { stage: bagStage(), told: told(), left: !askBag && !save.bag && seenThief(save) && !bagStage() && !onStage('chor'), riding: mode !== 'idle' && !nightRide && me.x < LAMP + 800, awake: !asleep(), open: bagOpen, note: told() && (save.bag?.note || 'none') !== 'none', away: onStage('khokon') || guestOf() === 'khokon', talk: talk && bub?.bag, sack: (x, y) => drawSack(c, x, y) }, cam, cam + vw); if (bagStage() >= OPEN) drawMendersLamp(c);
  drawTown(c, t, cam, cam + vw, asleep(), bub?.w === 'bajar' ? errand.job.v : -1, talk, lunch);
  if (AT.tea > cam - 60 && AT.tea - 360 < cam + vw) BENCH.forEach((b, i) => !asleep() && !(i === 2 && (riniHome || onStage('rini'))) && (i === 2 && clay ? (c, i, ...a) => clay.clayRini(c, ...a) : sitter)(c, i, AT.tea + b.x, G + 12, t, { act: i === 2 ? riniDoes() : '', talk: bench[i] || (bub?.w === i ? talk : 0), greet: benchGreet[i], blink: (t + i * 1.3) % 4.3 < 0.13 }));
  if (tea && (tea.sit > 0 || tea.y < 60)) walker(c, t);
  if (visit && visit.y < 60) onFoot(c, visit.x, G + visit.y, { ...visit, blink: t % 4.1 < 0.12 }, t);
  folk.forEach((f, i) => { if (i === 1) return; if (f.k > 0) neighbour(c, i, HOUSES[i].x + mix(6, 90, f.k) - (i === 2 ? haruGo * 196 : 0), G + mix(2, 20, f.k) - (i === 2 && haruGo > 0 && haruGo < 1 ? Math.abs(Math.sin(haruGo * 20)) * 3 : 0), f.k, t, bub?.s === i && bub.w === undefined && !bub.crowd ? talk : 0, (t + i) % 3.7 < 0.13, f.greet); });
  drawAntenna(c, day, t, wd, cam, cam + vw); drawWorkers(c, day, t, cam, cam + vw, false); drawWorkers(c, day, t, cam, cam + vw, true); drawFront(c, day, t, cam, cam + vw); if (air.rain > 0.1) drawCover(c, day);
  if (guestOf() === 'subal' && day === 51) drawSubal(c, day, me, t, talk && bub?.guest === 'subal'); drawTraffic(c, t, cam, cam + vw); drawScene(c, t); drawPets(c, t); drawCrows(c, t, cam, cam + vw);
  for (const p of throws) { const e = Math.min(1, p.t), x = mix(p.a, p.b, e), y = mix(G - 36, p.y ?? G + 4, e) - Math.sin(e * Math.PI) * (p.y ? 26 : 62); c.save(); c.translate(x, y); c.rotate(e < 1 ? e * 11 : 0.06); c.scale(1, e < 1 ? 1 : 1 - Math.sin(clamp(p.t - 1, 0, 0.3) * 10.5) * 0.35); c.fillStyle = '#fbf4e2'; c.strokeStyle = 'rgba(74,59,50,.75)'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(-15, -4, 30, 8, 3); c.fill(); c.stroke(); c.fillStyle = '#c8402f'; c.fillRect(-1.5, -4, 3, 8); c.restore(); }
  drawKids(c, t, cam, cam + vw, false, talk && bub?.kid);
  drawCrowd(c, t, bub?.crowd ? talk && bub.s : -1, calm);
  if (!gone()) rider(c, me.x, G + 106, { ...me, off: !!tea || !!visit, move: clamp(me.v / 120), blink: t % 4.1 < 0.12 || (t % 4.1 > 0.3 && t % 4.1 < 0.38), wind: clamp(me.v / 150 + wd * 0.5, 0, 1.3) }, t);
  drawLoad(c, errand.load, me.x - 43, G + 40 - me.papers * 5.5, t);
  if (tea && !(tea.sit > 0 || tea.y < 60)) walker(c, t);
  if (visit && visit.y >= 60) onFoot(c, visit.x, G + visit.y, { ...visit, blink: t % 4.1 < 0.12 }, t);
  for (const b of bits) { const a = 1 - b.age / b.life; if (b.kind === 'shiuli') { c.save(); c.globalAlpha = Math.min(1, a * 4); c.translate(b.x + Math.sin(b.age * 2.4 + b.r) * (b.vy ? 7 : 0), b.y); c.rotate(b.r + (b.vy ? b.age * 2 : 0)); c.fillStyle = '#fffdf6'; for (let i = 0; i < 6; i++) { c.rotate(1.047); c.beginPath(); c.ellipse(3.2, 0, 2.7, 1.7, 0, 0, 7); c.fill(); } c.fillStyle = '#ee7b2c'; c.beginPath(); c.arc(0, 0, 1.6, 0, 7); c.fill(); c.restore(); } else if (b.kind === 'leaf') { c.save(); c.translate(b.x + Math.sin(b.age * 4 + b.r) * 10, b.y); c.rotate(b.age * 3 + b.r); c.fillStyle = rgba(b.r > 3 ? '#86a04e' : '#d9a23e', a); c.beginPath(); c.ellipse(0, 0, 6, 2.6, 0, 0, 7); c.fill(); c.restore(); } else { c.fillStyle = b.kind === 'dust' ? `rgba(214,150,108,${a * 0.42})` : `rgba(252,248,240,${a * 0.6})`; c.beginPath(); c.arc(b.x, b.y, 4 + b.age * 15, 0, 7); c.fill(); } }
  c.restore();
  // close grass sliding past
  depth(c, 1.8, () => { for (let i = 0; i < 17; i++) { const x = i * 470 + 330 - cam * 1.45; if (x > -290 && x < vw) { c.save(); c.translate(x, VH - oy + 34); c.transform(1, 0, -(Math.sin(t * 1.3 + i) * 0.03 + wd * 0.05), 1, 0, 0); c.drawImage(S.clump.c, 0, -160, 290, 160); c.restore(); } } });
  if (qual < 2 && !view.on) for (const m of TRUNKS) { const x = (m - cam - vw / 2) * 2.3 + vw / 2; if (x > -190 && x < vw + 100) { c.globalAlpha = 0.86; c.drawImage(S.trunk.c, x - 45, -10, 96, H + 20); c.globalAlpha = 1; } } // passes close to the eye
  if (mist * 0.42 > 0.05) fog(t + 40, mist * 0.42, G + 30);
  veils(c, t, true);
  if (env.sun !== null && clear > 0.4 && qual < 2) { c.globalAlpha = 0.2 * clear; c.drawImage(S.beam, sx - 520, sy - 520, 1040, 1040); c.globalAlpha = 1; }
  if (env.dark > 0.55) {
    const a = clamp((env.dark - 0.55) * 2.6) * clear, x = vw * 0.8, y = 178, g = c.createRadialGradient(x, y, 8, x, y, 90); g.addColorStop(0, `rgba(255,240,200,${0.34 * a})`); g.addColorStop(1, 'rgba(255,240,200,0)'); c.fillStyle = g; c.fillRect(x - 90, y - 90, 180, 180);
    const q = Math.cos(phase * 2 * Math.PI); c.save(); c.translate(x, y); c.rotate(0.35); if (phase > 0.5) c.scale(-1, 1); c.fillStyle = `rgba(255,244,214,${a * 0.13})`; c.beginPath(); c.arc(0, 0, 23, 0, 7); c.fill();
    c.fillStyle = `rgba(255,244,214,${a})`; c.beginPath(); c.arc(0, 0, 23, -Math.PI / 2, Math.PI / 2); c.ellipse(0, 0, Math.abs(q) * 23, 23, 0, Math.PI / 2, -Math.PI / 2, q > 0); c.fill(); c.fillStyle = `rgba(214,190,150,${a * 0.35 * full})`; for (const [u, v, w] of [[7, -7, 4.5], [11, 5, 3], [3, 9, 2.4]]) { c.beginPath(); c.arc(u, v, w, 0, 7); c.fill(); } c.restore();
  }
  c.save(); c.translate(vw / 2, GY); c.scale(zoom, zoom); c.translate(-vw / 2, -GY);
  if (env.dark > 0.5) drawFar(c, t, farX, q => away && Math.abs(q - farX(CAMP)) < 150 ? 0 : hid(q), vw);
  if (env.dark > 0.15) { // light on the ground
    const a = clamp((env.dark - 0.15) * 1.35) * (1 - air.fog * 0.45); c.save(); c.translate(-cam, 0); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < LAMPS.length; i++) spill(c, LAMPS[i][0], a * lampK(i) * 0.4, 96);
    if (!asleep()) spill(c, AT.tea - 12, a * 0.35, 120);
    if (posts) for (const x of LIGHTS) if (x !== LAMP || lampOn) spill(c, x, a * 0.4, 104);
    for (const [x] of sceneLights()) spill(c, x, a, 70);
    if (away) shinePicnic(c, farX(CAMP) + cam, away, t, clamp(env.dark * 1.4) * campSeen, wd);
    if (fest) shineDecor(c, t, cam - 20, cam + vw + 20, { calm, dark: clamp(env.dark * 1.4) }); { const h = headlamp(); if (h) spill(c, h[0] + h[1] * 40, a, 60, true); }
    if (!tea && !visit && !gone()) spill(c, me.x + 66, a, nightRide ? 85 : 58, true);
    c.restore();
  }
  if (env.dark > 0.15) { const f = clamp(env.dark * 1.3) * (0.92 + Math.sin(t * 9) * 0.03); const q = i => f * (0.4 + 0.6 * lampK(i)); glow(AT.master - 70, G - 76, 80, q(0)); if (bagStage() >= OPEN) glow(mendersLamp[0], mendersLamp[1] + 4, 52, f); if (!asleep()) { glow(AT.tea - 40, G - 104, 120, f); glow(AT.tea + 78, G - 40, 50, f); } if (asleep()) upstairs(c, t); houseLight(ctx, day, cam, t, f, hour()); glow(AT.lock + 26, G - 198, asleep() ? 100 : 62, q(4) * (0.8 + curtain * 0.5)); glow(AT.doctor - 59, G - 200, 60, q(1) * 0.8); glow(AT.mashi + 78, G - 60, 50, q(3) * 0.6); LAMPS.forEach(([x, y], i) => { const k = lampK(i); if (k > 0) { glow(x, y, 120 * k, f * k * 0.6); glow(x, y, 26, f * k * 1.5); } }); if (posts) for (const x of LIGHTS) if (x !== LAMP || lampOn) { glow(x, G - 171, 100, f * 0.6); glow(x, G - 171, 26, f * 1.5); } for (const [x, y] of sceneLights()) { glow(x, y, 110, f); glow(x, y, 24, f * 1.4); } petEyes(c, cam, env.dark); if (!tea && !visit && !gone()) glow(me.x + 42, G + 30, nightRide ? 110 : 60, f * 0.9); }
  if (env.dark > 0.5 && air.rain < 0.2) fireflies(c, t);
  c.restore();
  if (fest) drawSky(c, env.dark);
  if (air.rain) rain(t);
  if (flash > 0) { c.fillStyle = `rgba(236,238,255,${flash * 0.22})`; c.fillRect(0, -oy, vw, VH + 1); }
}
// the basket, the lamps, the tulsi and the marigold
function props(c, t) {
  for (const [x, y] of LAMPS) { // hurricane lanterns
    c.save(); c.translate(x, y - 14); c.rotate(Math.sin(t * 1.1 + x) * 0.04); c.strokeStyle = '#4a3f3a'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -10); c.lineTo(0, -2); c.arc(0, 6, 8, -Math.PI / 2, -Math.PI / 2 + 6.28); c.stroke();
    c.fillStyle = '#f6e3ae'; c.beginPath(); c.ellipse(0, 14, 5.5, 8, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5b6b66'; c.fillRect(-6.5, 20, 13, 5); c.fillRect(-4.5, 3, 9, 4); c.restore();
  }
  const n = Math.min(16, (save.tulsi || 0) - 1 + sprout); // every watering adds a pair of leaves, for good
  if (n > 0) { const x = AT.mashi + 161, h = 6 + n * 2.4, w = Math.sin(t * 1.2) * 1.6; c.strokeStyle = '#5d6b3c'; c.lineWidth = 2; for (const d of [-7, 1, 8]) { c.beginPath(); c.moveTo(x + d, G - 66); c.quadraticCurveTo(x + d * 1.2, G - 74, x + d * 1.5 + w, G - 72 - h * (d === 1 ? 1 : 0.75)); c.stroke(); }
    for (let i = 0; i < n * 3; i++) { const d = [-7, 1, 8][i % 3], k = (Math.floor(i / 3) + 1) / Math.ceil(n), y = G - 70 - h * k * (d === 1 ? 1 : 0.75), s1 = i % 2 ? 1 : -1; c.fillStyle = i % 4 ? 'rgba(98,140,76,.92)' : 'rgba(134,164,88,.92)'; c.beginPath(); c.ellipse(x + d * (1 + k * 0.5) + w * k + s1 * 5, y, 5.4, 3, s1 * -0.5, 0, 7); c.fill(); }
    if (n > 5) { c.fillStyle = '#9a6fa8'; for (const d of [-7, 1, 8]) for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x + d * 1.5 + w, G - 74 - i * 3.4 - h * (d === 1 ? 1 : 0.75), 1.9 - i * 0.3, 0, 7); c.fill(); } } }
  if (flower) { c.save(); c.translate(AT.lock - 6, G - 13); c.strokeStyle = '#5d7a3c'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(-17, 4); c.stroke(); c.fillStyle = '#ef9428'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(Math.cos(i * 0.785) * 4, Math.sin(i * 0.785) * 3.4, 3, 0, 7); c.fill(); } c.fillStyle = '#c96a1c'; c.beginPath(); c.arc(0, 0, 2.4, 0, 7); c.fill(); c.restore(); }
  // Dr. Sen comes out on his balcony, behind the railing
  const f = folk[1], X = AT.doctor, talk = bub?.s === 1 && bub.w === undefined && performance.now() < talkEnd ? 1 : 0;
  if (f.k > 0) { neighbour(c, 1, X + 2, G - 137, f.k, t, talk, (t + 1) % 3.7 < 0.13, f.greet); c.strokeStyle = 'rgba(74,59,50,.8)'; c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i < 8; i++) { c.moveTo(X - 30 + i * 8, G - 138); c.lineTo(X - 30 + i * 8, G - 172); } c.stroke(); c.lineWidth = 2.6; c.beginPath(); c.moveTo(X - 32, G - 172); c.lineTo(X + 34, G - 172); c.stroke(); }
  const y = mix(G - 160, G - 34, basket.y * basket.y * (3 - 2 * basket.y)), bx = X + 38 + Math.sin(t * 2.1) * 3 * basket.y;
  c.strokeStyle = '#8a6a3c'; c.lineWidth = 1.6; c.beginPath(); c.moveTo(X + 34, G - 172); c.lineTo(bx, y - 22); c.moveTo(bx - 14, y - 4); c.quadraticCurveTo(bx, y - 40, bx + 14, y - 4); c.stroke();
  if (basket.full) { c.save(); c.translate(bx, y - 6); c.rotate(-0.4); c.fillStyle = '#fbf4e2'; c.strokeStyle = 'rgba(74,59,50,.75)'; c.beginPath(); c.roundRect(-14, -4, 28, 8, 3); c.fill(); c.stroke(); c.fillStyle = '#c8402f'; c.fillRect(-1.5, -4, 3, 8); c.restore(); }
  if (basket.gift) { c.fillStyle = '#9dba58'; c.beginPath(); c.arc(bx - 2, y - 6, 5, 0, 7); c.fill(); }
  c.fillStyle = '#c4924e'; c.strokeStyle = '#71501f'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(bx - 16, y - 5); c.lineTo(bx + 16, y - 5); c.lineTo(bx + 11, y + 11); c.lineTo(bx - 11, y + 11); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = 'rgba(113,80,31,.6)'; c.beginPath(); for (const k of [0, 5]) { c.moveTo(bx - 14 + k * 0.4, y + k); c.lineTo(bx + 14 - k * 0.4, y + k); } for (let i = -2; i < 3; i++) { c.moveTo(bx + i * 6, y - 5); c.lineTo(bx + i * 4.4, y + 11); } c.stroke();
}
// after dark: a shadow on the curtain of the locked house, painting
function upstairs(c, t) {
  const k = nightRide ? lit[4] : 1; if (k <= 0.02) return; const x = AT.lock + 13 - cam, y = G - 225; c.save(); c.globalAlpha = k; c.beginPath(); c.rect(x, y, 27, 53); c.clip(); c.fillStyle = '#f0c878'; c.fillRect(x, y, 27, 53);
  const n = Math.sin(t * 0.7) * 1.2, a = Math.sin(t * 2.2) * 3; c.fillStyle = c.strokeStyle = 'rgba(74,50,60,.82)'; c.beginPath(); c.arc(x + 9 + n * 0.4, y + 20, 6, 0, 7); c.arc(x + 3 + n * 0.4, y + 17, 3.4, 0, 7); c.fill(); c.beginPath(); c.ellipse(x + 7, y + 44, 9, 18, 0, 0, 7); c.fill();
  c.lineWidth = 3; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + 11, y + 34); c.lineTo(x + 18, y + 37); c.lineTo(x + 21, y + 29 + a); c.stroke(); c.lineWidth = 1.1; c.beginPath(); c.moveTo(x + 21, y + 30 + a); c.lineTo(x + 25, y + 22 + a); c.stroke();
  c.strokeStyle = 'rgba(120,80,40,.5)'; for (const q of [9, 18]) { c.beginPath(); c.moveTo(x + q, y); c.lineTo(x + q, y + 53); c.stroke(); } c.restore();
  if (save.flower === nightKey()) { c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(200,226,232,.75)'; c.fillRect(x + 17, y + 44, 7, 9); c.fillStyle = '#f29a30'; c.beginPath(); c.arc(x + 20.5, y + 41, 4.6, 0, 7); c.fill(); c.restore(); }
}
const walker = (c, t) => onFoot(c, tea.x, G + tea.y, { ...tea, blink: t % 4.1 < 0.12 }, t);
function rain(t) {
  const n = Math.floor(drops.length * air.rain * (qual > 1 ? 0.6 : 1)), sl = 5 + air.wind * 16; ctx.strokeStyle = 'rgba(238,244,248,.62)'; ctx.lineWidth = 1.3; ctx.beginPath();
  for (let i = 0; i < n; i++) { const [a, b, q] = drops[i], y = ((b + t * (1 + q * 0.5)) % 1) * (VH + 60) - 30 - oy, x = (a * 1.3 * vw - y * sl / 40 + vw * 2) % (vw * 1.3); ctx.moveTo(x, y); ctx.lineTo(x - sl * 0.5, y + 15 + q * 9); } ctx.stroke();
  ctx.lineWidth = 1.1; for (let i = 0; i < n / 3; i++) { const [a, b, q] = drops[i], k = (t * 1.6 + q * 7 + b) % 1, j = Math.floor(t * 1.6 + q * 7 + b); ctx.strokeStyle = `rgba(244,248,250,${0.6 * (1 - k)})`; ctx.beginPath(); ctx.ellipse(((a + j * 0.37) % 1) * vw, G + 52 + ((b + j * 0.61) % 1) * 130, 2 + k * 9, 0.8 + k * 2.6, 0, 0, 7); ctx.stroke(); }
}
function fog(t, a, y) {
  ctx.globalAlpha = Math.min(1, a); for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * (6 + air.wind * 14)) % (vw + 700)) - 350; if (x > -330 && x < vw + 330) ctx.drawImage(S.fog, x - 330, y + (i % 2) * 34 - 79, 660, 158); } ctx.globalAlpha = 1;
}
// fireflies: a tiny beetle with blurred wings; the tail lights up quickly and fades slowly
function flyAt([x, y, p], t) {
  const near = lure.k * Math.max(0, 1 - Math.abs(x - lure.x) / 420);
  return [mix(x + Math.sin(t * 0.5 + p) * 26 + Math.sin(t * 1.3 + p * 4) * 7, lure.x + Math.cos(t * 1.3 + p * 5) * (16 + p * 6), near) - cam, mix(y + Math.cos(t * 0.7 + p) * 14 + Math.sin(t * 1.9 + p * 2) * 4, lure.y + Math.sin(t * 1.7 + p * 3) * (12 + p * 5), near)];
}
function fireflies(c, t) {
  const vis = clamp((env.dark - 0.4) * 1.8);
  for (const f of flies) {
    const [x, y] = flyAt(f, t); if (x < -40 || x > vw + 40) continue;
    const p = f[2], s = 0.27 + p * 0.025, b = (t * (0.24 + p * 0.012) + p * 2.7) % 1, lit = vis * (b < 0.1 ? b / 0.1 : b < 0.7 ? (1 - (b - 0.1) / 0.6) ** 1.6 : 0);
    const [ox, oy] = flyAt(f, t - 0.12), dir = x < ox ? -1 : 1;
    c.save(); c.translate(x, y); c.scale(dir * s, s); c.rotate(clamp((y - oy) / 12, -0.4, 0.4) - 0.35);
    if (lit > 0.03) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = lit; const r = 24 + lit * 10; c.drawImage(S.fly, -3 - r, 1 - r, r * 2, r * 2); c.globalCompositeOperation = 'source-over'; }
    c.globalAlpha = vis * (0.35 + lit * 0.5); const flap = Math.sin(t * 38 + p * 9) * 0.35;
    c.fillStyle = '#dfe6d2'; for (const a of [-2.2, -1.45]) { c.beginPath(); c.ellipse(Math.cos(a + flap) * 3.4, Math.sin(a + flap) * 3.4 - 1, 3.6, 1.4, a + flap, 0, 7); c.fill(); }
    c.globalAlpha = vis * (0.55 + lit * 0.45);
    c.fillStyle = '#3a2c2a'; c.beginPath(); c.ellipse(0.6, 0, 3, 1.5, 0, 0, 7); c.fill(); c.fillStyle = '#a8503a'; c.beginPath(); c.arc(3.6, 0, 1.3, 0, 7); c.fill();
    c.fillStyle = lit > 0.03 ? '#f2ffb0' : '#8c9358'; c.beginPath(); c.ellipse(-3, 0.5, 2.3, 1.6, 0, 0, 7); c.fill();
    c.restore();
  }
}
function glow(x, y, r, a) { x -= cam; if (x < -r || x > vw + r || a <= 0.01) return; ctx.globalAlpha = Math.min(1, a); ctx.drawImage(S.glow, x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; }

/* ---------- touch anything ---------- */
function bloom(x, y) { const b = document.createElement('i'); b.className = 'bloom'; b.style.left = x + 'px'; b.style.top = y + 'px'; document.body.append(b); setTimeout(() => b.remove(), 900); }
function touch(e) {
  const x = (e.clientX / s - vw / 2) / zoom + vw / 2 + cam, y = (e.clientY / s - oy - GY) / zoom + GY, near = (a, b, r) => Math.hypot(x - a, y - b) < r; bloom(e.clientX, e.clientY);
  { const i = LAMPS.findIndex(l => near(l[0], l[1], 46)); if (i >= 0 && nightRide && mode === 'stop' && bub?.go === LIGHT && target === i) return $('opts').firstChild.click(); if (i >= 0) { tone(1400, 0.4, 0.02); return; } }
  if (Math.abs(x - AT.doctor - 38) < 26 && y > G - 190 && y < G - 10 && mode !== 'stop') { basket.y = Math.min(1, basket.y + 0.4); tap(); return; }
  if (signAt(x, y, day)) { if (mode === 'idle') { tap(); if (!save.ghat) { save.ghat = 1; keep(); openRiver(); subtitle('', GHAT.sign[0]); subAt = setTimeout(() => subtitle(), 5200); } else openRiver(); } return; }
  if (scare(x, y, 46)) { caw(2); buzz(8); return; }
  if (fest) { const d = decorAt(x, y); if (d) { buzz(6); if (d === 'star') [784, 988, 1319].forEach((f, i) => tone(f, 0.7, 0.025, i * 0.08)); else if (d === 'balloon') tone(300, 0.16, 0.05, 0, 'sine', 420); else rustle(); if (mode === 'idle') aside('', NEW_YEAR.tap[d]); return; } }
  { const p = petAt(x, y); if (p) { voice(p.who); mind({ fox: 'Fox', putu: 'Putu', bhulu: 'Bhulu', soshi: 'Soshi' }[p.who]); buzz(10); return; } }
  { const k = kidAt(x, y); if (k) { giggle(); buzz(8); mind(k[0].toUpperCase() + k.slice(1)); return; } }
  { const k = storyAt(x, y, day); if (k) { buzz(8); rustle(); if (mode === 'idle') pauseScenes(7), aside('', turnOf(KEEPSAKE[k])); return; } }
  { const k = binAt(x, y); if (k) { buzz(8); if (k === 'bin') tone(240, 0.12, 0.05, 0, 'triangle', 180); else rustle(); if (mode === 'idle' && !showing('dustbin')) pauseScenes(7), aside('', turnOf(k === 'bin' ? DUSTBIN.tap : DUSTBIN.pick[k])); return; } }
  { const k = bagFolkAt(x, y); if (k) { tone(660, 0.18, 0.035, 0, 'sine', 780); buzz(8); if (mode === 'idle' && k === 'khokon' && bagStage() >= OPEN) aside('Khokon', BAG.tap[Math.floor(Math.random() * BAG.tap.length)]); return; } }
  { const k = workerAt(x, y); if (k) { tone(660, 0.18, 0.035, 0, 'sine', 780); buzz(8); if (mode === 'idle') pauseScenes(7), aside(WHO[k], BUILD[siteWork(day)][k]); return; } }
  { const k = houseAt(x, y, day); if (k) { buzz(8); if (k === 'antenna') { tone(520, 0.1, 0.03, 0, 'triangle', 380); tone(420, 0.1, 0.03, 0.14, 'triangle', 520); if (day > 44 && !asleep()) after(900, () => { if (mode === 'idle') pauseScenes(7), aside('From inside', turnOf(BUILD.antenna[picture()])); }); } else { tap(); if (mode === 'idle') pauseScenes(7), aside('', turnOf(BUILD[k])); } return; } }
  { const a = actorAt(x, y); if (a) { tone(660, 0.18, 0.035, 0, 'sine', 780); return; } }
  { const n = napAt(x, y); if (n) { buzz(6); if (mode === 'idle') aside(n, 'is fast asleep.'); return; } }
  if (away && campSeen > 0.5 && picnicAt(x - cam - farX(CAMP), y)) { if (away.fire > 0.1) { crackle(); if (!hears('picnic')) [262, 330, 392, 523].forEach((f, i) => tone(f, 0.9, 0.025, i * 0.09, 'triangle')); } else rustle(); buzz(6); if (mode === 'idle' && away.people && !away.cheer) aside('', away.fire > 0.5 ? turn(PICNIC.tap[away.party && !away.late ? 'party' : 'eve']) : PICNIC.day); return; }
  if (mode === 'idle' && asleep()) {
    if (hushEyes((x - cam - vw / 2) * zoom + vw / 2, y, q => farX(q))) { tone(240, 0.3, 0.03, 0, 'sine', 120); return; }
    const i = HOUSES.findIndex(h => Math.abs(x - h.x) < 120 && y > G - h.roof && y < G); if (i >= 0) { if (i === 4) curtain = 1; tone(392, 1.2, 0.025); tone(523, 1.4, 0.02, 0.25); aside('', i === 2 && day >= 3 && warm(true) ? other('stall') || DREAMS[i] : DREAMS[i]); return; }
    if (y > G - 130 && !near(LAMP, G - 171, 42)) { Object.assign(lure, { x, y: Math.min(y, G + 120), to: 1, t: 5 }); tone(1568, 0.7, 0.012, 0, 'sine', 2093); return; }
  }
  if (!gone() && Math.abs(x - me.x) < 75 && y > G - 110 && y < G + 120) { me.ring = 1; bell(); buzz([12, 60, 12]); scatter = 1; return; }
  if (lunch) {
    const k = cookAt(x - cam, x, y, farX); if (k) { tone(660, 0.18, 0.035, 0, 'sine', 780); buzz(8); if (k === 'mashi') folk[3].greet = 1; if (mode === 'idle') pauseScenes(6), aside({ kamala: 'Kamala-di', lady: 'Bula-pishi', mashi: 'Mashima' }[k], turnOf(LUNCH[k])); return; }
    if (STALLS.some(q => Math.abs(x - q) < 85) && y > G - 185 && y < G + 14) { rustle(); buzz(6); if (mode === 'idle') pauseScenes(6), aside('', turnOf(LUNCH.shut)); return; }
  }
  { const w = townAt(x, y, asleep(), lunch); if (w) { buzz(10); mind(touched); if (w === 'ring') kring(); else if (w === 'peep') peep(); else if (w === 'song') [392, 440, 523, 440, 587, 523, 440, 392].forEach((f, i) => tone(f, 0.5, 0.04, i * 0.22, 'triangle')); else if (w === 'moo') moo(); else if (w === 'low') moo(0.72); else if (w === 'calf') moo(1.7); else { tone(660, 0.18, 0.035, 0, 'sine', 780); tone(880, 0.22, 0.03, 0.13); } return; } }
  if (goatAt && near(AT.lock + 80, G - 8, 60)) { tone(300, 0.5, 0.03, 0, 'sine', 220); return; }
  if (!goatAt && day >= 5 && near(GOAT, G, 58)) { goatHop = 1; bleat(); buzz(10); return; }
  if (posts && near(LAMP, G - 171, 42)) { lampOn = !lampOn; tap(); return; }
  if (Math.abs(x - POND) < 110 && Math.abs(y - G - 14) < 30) { rings.push({ x, y: G + 14, a: 0 }, { x, y: G + 14, a: -0.25 }); plop(); return; }
  if (near(PUMP, G - 25, 48)) { puff('steam', PUMP - 26, G - 6, 8, 12); plop(); setTimeout(plop, 180); return; }
  { const i = BENCH.findIndex(b => near(AT.tea + b.x + b.face * 8, G - 45, 34) || near(AT.tea + b.x, G - 75, 26)); if (i >= 0 && !asleep() && !(i === 2 && (riniHome || onStage('rini')))) { benchGreet[i] = 1; mind(BENCH[i].name); buzz(8); if (i) tone(1250, 0.25, 0.03); else rustle(); return; } }
  if (near(AT.tea + 78, G - 50, 50)) { puff('steam', AT.tea + 78, G - 80, 12); tone(1500, 0.6, 0.02, 0, 'sine', 2300); return; }
  if (Math.abs(x - AT.mashi) < 110 && y > G - 250 && y < G - 170) { gust = 1; rustle(); return; }
  if (Math.abs(x - AT.lock) < 115 && y > G - 265 && y < G) { curtain = 1; mind('The locked house'); thud(); buzz(10); return; }
  const i = folk.findIndex((f, j) => f.k > 0.9 && (j === 1 ? near(AT.doctor + 2, G - 205, 55) : near(HOUSES[j].x + 90, G - 50, 60))); if (i >= 0) { folk[i].greet = 1; mind(HOUSES[i].name); tap(); return; }
  const p = PLANTS.findLast(q => { const h = S[q.sp].h * q.k; return Math.abs(x - nearer(q)) < 75 && y > G - h && y < G; });
  if (p) { p.kick = 1; scatter = 1; rustle(); buzz(8); if (p.sp === 'shiuli') { const n = bits.length; puff('shiuli', nearer(p), G - 130, 9, 110); for (const b of bits.slice(n)) { b.vy = 34 + Math.random() * 26; b.vx *= 0.4; } if (mode === 'idle') pauseScenes(6), aside('', turnOf(SHIULI_TAP)); } else puff('leaf', nearer(p), G - S[p.sp].h * p.k * 0.72, 9, 100); }
}

/* ---------- looking around: drag, pinch, wheel, arrow keys ---------- */
// on: the view has left the paperwala. user: by hand, not by the director. x: middle of the view. z: 1 is normal, less is further away.
const view = { on: false, user: false, x: 0, z: 1, tx: 0, tz: 1, k: 0, v: 0 }, fingers = new Map(), lure = { x: 0, y: 0, k: 0, to: 0, t: 0 }; let press = null, busyAt = 0;
const gone = () => mode === 'idle' && !nightRide && asleep() && save.night === nightKey(); // lamps lit, he has gone home to bed
const loading = () => document.body.classList.contains('loading'), FARMOST = () => clamp(innerWidth / base / 2600, 0.6, 1), idle = () => mode === 'idle' && !document.querySelector('.veil:not([hidden])') && !document.body.classList.contains('dim') && !loading();
const farX = x => x - clamp(cam / Math.max(1, W - vw)) * (Math.max(MID_W, vw) - vw), hid = q => { const x = (q - vw / 2) / zoom + vw / 2 + cam; let a = 1; for (const h of HOUSES) a = Math.min(a, clamp((Math.abs(x - h.x) - 122) / 18)); if (day >= 41) a = Math.min(a, clamp((Math.abs(x - SITE.x) - 116) / 14)); for (const g of STALLS) a = Math.min(a, clamp((Math.abs(x - g) - 82) / 12)); for (const p of PLANTS) if (p.sp.startsWith('tree') || p.sp === 'mango') a = Math.min(a, clamp((Math.abs(x - nearer(p)) - 104 * p.k) / 14)); return a; };
function steer() { // the hand takes over from the director
  if (view.user) return; Object.assign(view, { on: true, user: true, x: cam + vw / 2, z: zoom * out, k: 1 }); $('title').classList.add('away'); $('go').hidden = $('alt').hidden = true; $('back').hidden = false; if (!save.looked) { save.looked = 1; keep(); }
}
function lookBack() { view.user = view.on = false; view.tz = 1; view.v = 0; $('title').classList.remove('away'); $('back').hidden = true; if (mode === 'idle') home(); }
const bound = () => { view.z = clamp(view.z, FARMOST(), 1.9); const w = innerWidth / base / Math.min(1, view.z) / 2; view.x = clamp(view.x, w, Math.max(w, W - w)); };
function zoomAt(px, z) { const o = view.z; view.z = clamp(z, FARMOST(), 1.9); view.x += (px - innerWidth / 2) / base * (1 / o - 1 / view.z); bound(); }
cv.addEventListener('pointerdown', e => {
  if (!idle()) return touch(e); fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { cv.setPointerCapture(e.pointerId); } catch {}
  press = fingers.size === 1 ? { e, x: e.clientX, y: e.clientY } : null; view.v = 0; busyAt = performance.now();
});
cv.addEventListener('pointermove', e => {
  const f = fingers.get(e.pointerId); if (!f || !idle()) return; if (press && Math.hypot(e.clientX - press.x, e.clientY - press.y) < 9) return; press = null; steer(); busyAt = performance.now();
  if (fingers.size > 1) { const g = [...fingers.entries()].find(([k]) => k !== e.pointerId)[1], was = Math.hypot(f.x - g.x, f.y - g.y), now = Math.hypot(e.clientX - g.x, e.clientY - g.y); view.x -= (e.clientX - f.x) / 2 / base / view.z; if (was > 10) zoomAt((e.clientX + g.x) / 2, view.z * now / was); view.v = 0; }
  else { const d = (e.clientX - f.x) / base / view.z, ms = Math.max(8, e.timeStamp - (f.t || e.timeStamp - 16)); view.x -= d; view.v = mix(view.v, -d / ms * 1000, 0.5); }
  f.x = e.clientX; f.y = e.clientY; f.t = e.timeStamp; bound();
});
const lift = e => { const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (f?.t && e.timeStamp - f.t > 90) view.v = 0; if (press && e.type === 'pointerup' && idle()) touch(press.e); press = null; };
cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
cv.addEventListener('wheel', e => { if (!idle()) return; e.preventDefault(); steer(); busyAt = performance.now(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) view.x += e.deltaX / base / view.z; else zoomAt(e.clientX, view.z * Math.exp(-e.deltaY * 0.0014)); bound(); }, { passive: false });
addEventListener('keydown', e => {
  if (river.on || !idle() || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'Escape' && view.user) return lookBack(); const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], z = { '+': 1.15, '=': 1.15, '-': 1 / 1.15 }[e.key]; if (!d && !z) return;
  e.preventDefault(); steer(); busyAt = performance.now(); if (d) view.v = clamp(view.v + d * 420, -900, 900); else zoomAt(innerWidth / 2, view.z * z);
});
$('back').onclick = () => { tap(); lookBack(); };
function stepView(dt) {
  if (mode !== 'idle') { if (view.user) lookBack(); Object.assign(view, { on: false, k: 0, z: 1, tz: 1 }); }
  else if (view.user) { if (!fingers.size && Math.abs(view.v) > 4) { view.x += view.v * dt; view.v *= Math.exp(-dt * 3.2); busyAt = performance.now(); bound(); } }
  else { view.k = clamp(view.k + (view.on ? dt : -dt) * 0.55); if (view.on) { const d = view.tx - view.x; view.x += clamp(d * 1.6, -460, 460) * dt; } view.z = mix(view.z, view.on ? view.tz : 1, Math.min(1, dt * 1.5)); if (!view.on && Math.abs(view.z - 1) < 0.002) view.z = 1; }
  const o = clamp(view.z, 0.5, 1); if (o !== out) { out = o; fit(); }
  lure.t -= dt; if (lure.t < 0) lure.to = 0; lure.k = clamp(lure.k + Math.sign(lure.to - lure.k) * dt * 0.7);
}
/* ---------- subtitles and title cards ---------- */
let subAt = 0;
function subtitle(who, text) { clearTimeout(subAt); const e = $('sub'); if (!text) { e.classList.remove('on'); return; } $('subwho').textContent = who ? who + ': ' : ''; $('subsay').textContent = text; e.classList.toggle('told', !who); e.classList.add('on'); }
function aside(who, text) { if (playing()) return; subtitle(who, text); subAt = setTimeout(() => subtitle(), 2200 + text.length * 45); } // what somebody is thinking
const voice = who => who === 'fox' ? howl(1) : who === 'putu' ? meow() : bark(who === 'soshi' ? 1.22 : 1);
let lunch = false; // the bajar is shut from one till four, but never in the middle of a round or a scene
let riniHome = false; // she goes home at sunset. Settled before a ride begins, so she never leaves in the middle of a talk.
const riniDoes = () => env.h >= 5 && env.h < 7.5 ? 'tea' : Math.floor(clock / 45) % 2 ? 'write' : 'read'; // one cup in the morning, then her books
const mind = n => { if (mode === 'idle' && THOUGHTS[n]) aside(n, other(n) || (n === 'Rini' ? THOUGHTS.Rini[riniDoes()] : THOUGHTS[n])); };
setStage({
  sub: subtitle,
  card(bn, en) { const e = $('card'); $('cardbn').textContent = bn; $('carden').textContent = en; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); },
  focus(x, cut) { if (view.user) return; if (x === null) { view.on = false; return; } if (!view.on) { view.x = cut ? x : cam + vw / 2; if (cut) view.k = 1; } Object.assign(view, { on: true, tx: x, tz: calm ? 1 : 1.1 }); },
  done() { if (!save.looked) setTimeout(() => { if (!save.looked && idle()) aside('', 'Drag to look around. Pinch to zoom. Tap anyone.'); }, 900); },
});
let wasNight = null, murmurAt = 0;
function murmur(dt, n, talk) { // the bajar and the tea stall by day, crickets by night
  if ((murmurAt -= dt) > 0) return; murmurAt = 0.25;
  const x = cam + vw / 2, by = (a, r) => clamp(1 - Math.max(0, Math.abs(x - a) - vw * 0.2) / r), sheet = document.querySelector('.veil:not([hidden])') ? 0.35 : 1, dry = 1 - air.rain * 0.6, open = !n && env.h > 5.5 && env.h < sky.sunset + 0.8 ? 1 : 0;
  bed('bajar', (lunch ? 0 : 1) * open * sheet * dry * (0.05 + 0.23 * by(BAJAR, 850))); bed('chat', sheet * (open * dry * (0.03 + 0.17 * by(AT.tea - 200, 650)) + (talk ? 0.035 : 0)));
  bed('picnic', away?.people && away.fire > 0.5 && !document.body.classList.contains('loading') ? sheet * (0.05 + 0.17 * by(SEEN_FROM, 1100)) : 0); // their song, softly, from across the fields
  bed('night', sheet * (1 - air.rain * 0.75) * 0.17 * clamp((env.dark - 0.45) * 3));
}
function stepLife(dt) { // what goes on while nobody is delivering anything
  if (mode === 'idle' && !playing()) { const h = hour(); riniHome = h >= sky.sunset || h < 5; }
  const n = asleep(), free = mode === 'idle', fresh = wasNight === null; if (delivering || n) lunch = false; else if (free && !playing()) lunch = isLunch(env.h); stepNoon(fresh ? 0 : dt, env.h, lunch); if (n && free && tea) { tea = null; teaCam = 0; if (finished()) me.x = LAMP - 74; } if (!n && free && !tea && wasNight && finished()) rest(); wasNight = n;
  if (free) folk.forEach((f, i) => { const o = i < 4 && !n && !(i === 3 && lunch && env.h < 15) && !(i === 1 && onStage('sen')) && !(i === 1 && porch[1] === 0 && playing()) && (porch[i] || Math.sin(clock * 0.07 + i * 2.1) > -0.35 && env.h > 5) ? 1 : 0; if (o !== f.to) f.to = o; });
  newDay(paperDay()); const h = stepHabits(dt, { night: n, free, day, soon: soon(), cam, vw, lure, pets, still: playing() }); if (free && h.porch && !playing()) { if (!folk[1].to) folk[1].greet = 1; folk[1].to = 1; }
  murmur(dt, n, h.talk);
  stepScene(dt, { L: cam, R: cam + vw, mid: cam + vw / 2, night: n, lunch, h: env.h, rain: air.rain, wind: air.wind, idle: idle(), user: view.user, me: me.x, seen: save.films ||= [], bag: bagStage() > 0 || seenThief(save), shop: bagStage() >= OPEN, rini: !riniHome, picnic: away?.people && !away.cheer && away.fire > 0.9 && env.dark > 0.5 ? (away.late ? 'late' : away.party ? 'party' : 'eve') : '', mark(id) { save.films = [...save.films.filter(q => q !== id), id]; keep(); } });
  return { linger: free && n && !nightRide, lamp: posts ? LAMP : AT.tea, fresh };
}
function soundIcon() {
  $('sound').setAttribute('aria-label', save.sound ? 'Turn sound off' : 'Turn sound on');
  $('sound').innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/>${save.sound ? '<path d="M15.500 9.500a4 4 0 0 1 0 5M18 7a8 8 0 0 1 0 10"/>' : '<path d="M16 10l4 4M20 10l-4 4"/>'}</svg>`;
}
$('sound').onclick = () => { audio.on = save.sound = !save.sound; soundIcon(); keep(); if (save.sound) bell(); rainSound(sky.rain); };

/* ---------- bubbles ---------- */
let bub = null, bubAt = 0; const VOICE = [['Rini', 330], ['Nirupama', 262], ['You', 150], ['Montu', 430], ['Phuli', 520], ['Jhumpa', 480], ['Laltu', 580]];
function place(only) {
  const h = HOUSES[bub.s], who = bub.s < 4, b = $('bubble'), w = b.offsetWidth, x = (((bub.at ?? h.x + (bub.s === 1 ? 0 : who ? 90 : 0)) - cam - vw / 2) * zoom + vw / 2) * s, left = clamp(x - w * (who ? 0.62 : 0.5), 16, innerWidth - w - 16);
  b.style.left = left + 'px'; b.style.bottom = Math.min(innerHeight - (GY + (G - (bub.up ?? (bub.s === 1 ? 304 : who ? 154 : h.roof + 4)) - GY) * zoom) * s, innerHeight - b.offsetHeight - 70) + 'px';
  b.style.setProperty('--tail', clamp(x - left, 30, w - 30) + 'px'); if (only !== true) edge(b);
}
function say(t, done) {
  bub = t; bubAt = performance.now(); if (t.goat) goatAt = true; if (t.s === 4) curtain = 1;
  const words = t.t.split(' '), b = $('bubble'); $('who').textContent = t.by ?? HOUSES[t.s].name;
  $('say').replaceChildren(...words.flatMap((w, i) => { const e = document.createElement('span'); e.textContent = w; e.style.animationDelay = i * 60 + 'ms'; return [e, ' ']; }));
  document.getElementById('slip')?.remove(); if (t.money || t.slip) { const e = document.createElement('div'), row = (tag, text) => { const n = document.createElement(tag); n.textContent = text; e.append(n); }; e.id = 'slip'; if (t.slip) { const [name, thanks, from, sum, year] = t.slip; e.className = 'receipt'; row('b', `${name} ${year}`); row('span', thanks); row('strong', sum); row('small', from); } else row('small', t.money); $('say').after(e); } $('opts').classList.toggle('money', !!t.money);
  talkEnd = bubAt + words.length * 60 + 250; $('opts').style.animationDelay = Math.min(900, words.length * 40) + 'ms';
  $('opts').replaceChildren(); b.hidden = false; for (const e of [b, $('opts')]) { e.style.animationName = 'none'; void e.offsetWidth; e.style.animationName = ''; } { const k = VOICE.find(([w]) => $('who').textContent.startsWith(w)); if (k) hum(k[1], words.length); else { tone(523, 0.35, 0.035); tone(659, 0.4, 0.03, 0.09); } }
  const close = cb => { b.onclick = null; b.classList.add('out'); setTimeout(() => { b.classList.remove('out'); b.hidden = true; bub = null; cb(); }, 170); };
  const add = (label, fn) => { const k = document.createElement('button'); k.className = 'btn quiet'; k.type = 'button'; k.textContent = label; k.onclick = e => { e.stopPropagation(); if (b.classList.contains('out')) return; tap(); buzz(8); fn(); }; $('opts').append(k); paper(k); };
  if (t.o) { b.onclick = null; for (const o of t.o) add(o.l, () => { if (o.next) return close(o.next); if (o.h) tomorrow = { h: o.h, b: o.b }; if (o.m) { const [k, v] = o.m.split(':'); (save.chose ||= {})[k] = v; keep(); } close(() => { act(o.act); say({ s: t.s, by: t.by, at: t.at, up: t.up, w: t.w, guest: t.guest, t: o.r, go: o.act === 'tea' ? 'Take a seat' : undefined }, o.act === 'tea' ? () => sitForTea(done) : done); }); }); }
  else { add(t.go || 'Ride on', () => close(done)); b.onclick = () => { if (performance.now() - bubAt > 450 && !b.classList.contains('out')) close(done); }; }
  place();
}

/* ---------- a word a day ---------- */
const wordNo = () => (day - 1) % WORDS.length;
function speak(w) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(w); u.lang = 'en-IN'; u.rate = 0.85; speechSynthesis.speak(u); } catch {} }
// who: the bubble fields of the person asking
function quiz(i, who, lead, done) {
  const w = WORDS[i], r = rng(day * 91 + i), list = [[w.en, 1], [w.no[0], 0], [w.no[1], 0]].map(o => [r(), o]).sort((a, b) => a[0] - b[0]).map(o => o[1]);
  say({ ...who, t: lead(w.w), o: list.map(([l, ok]) => ({ l, next: () => {
    save.words[i] = Math.max(save.words[i] || 0, ok ? 2 : 1); keep(); if (ok) [659, 784, 1047].forEach((f, k) => tone(f, 0.6, 0.04, k * 0.09)); else tone(220, 0.4, 0.05, 0, 'triangle', 190);
    say({ ...who, t: `${ok ? RIGHT[day % RIGHT.length] : WRONG[day % WRONG.length]} ${w.w[0].toUpperCase() + w.w.slice(1)}: ${w.en}, ${w.bn}.`, go: 'I will remember' }, done);
  } })) }, done);
}
const teacher = done => quiz(wordNo(), { s: 0 }, w => `Today's word in the Patrika is "${w}". What does it mean?`, done);
function book() {
  const got = Object.keys(save.words).map(Number).filter(i => WORDS[i]).sort((a, b) => b - a);
  $('bcount').textContent = got.length ? `${got.length} ${got.length === 1 ? 'word' : 'words'} so far. Tap one to hear it.` : 'Empty for now. Mastermoshai will give you the first word on your round.'; $('films').textContent = save.films?.length ? `Scenes you have seen in the lane: ${save.films.length} of ${SCENES.filter(q => !q.season && !(q.id === 'watch' && bagStage() < OPEN) && !(q.id === 'chor' && bagStage() && !seenThief(save))).length}.` : '';
  $('blist').replaceChildren(...got.map(i => { const w = WORDS[i], li = document.createElement('li'), b = document.createElement('button'), put = (n, t, k) => { const e = document.createElement(n); e.textContent = t; if (k) e.lang = k; b.append(e, ' '); };
    b.type = 'button'; b.onclick = () => { speak(w.w); buzz(8); }; put('b', w.w); put('i', w.p); put('span', w.en); put('span', w.bn, 'bn'); put('small', w.note.replace(/[[\]]/g, '')); li.append(b); return li; }));
  show('book');
}
$('notebook').onclick = () => { if (mode !== 'idle' || document.querySelector('.veil:not([hidden])')) return; tap(); $('go').hidden = $('alt').hidden = true; book(); };
$('bclose').onclick = () => { tap(); show(null); home(); };

/* ---------- choices that play out on screen ---------- */
function act(a) {
  if (a === 'read') me.read = 0.001;
  if (a === 'goat') { goatAt = false; goatWalk = true; goatHop = 1; bleat(); }
  if (a === 'knock') { knock(); setTimeout(() => { curtain = 1; }, 1100); }
  if (a === 'plate' || a === 'note') plate = a;
  if (a === 'bell') { bell(); me.ring = 1; setTimeout(() => { curtain = 1; [0, 0.16].forEach(d => tone(1568, 1.1, 0.02, d)); }, 1500); }
}
const seated = (ph, done) => ({ ph, done, x: AT.tea + SEAT, y: 14, dir: 1, step: 0, walk: 0, sit: 1, cup: true, sip: 0, t: 0 });
function sitForTea(done) { mode = 'tea'; tea = { ...seated('walk', done), x: me.x - 8, y: 104, dir: -1, sit: 0, cup: false }; }
function stepTea(dt) {
  const T = tea; T.t += dt; const to = (x, y) => { const d = x - T.x, m = 100 * dt, k = Math.min(1, m / (Math.abs(d) || 1)); T.x += d * k; T.y = mix(T.y, y, k); T.step += dt * 8.5; T.walk = Math.min(1, T.walk + dt * 5); return k === 1; };
  haruGo = clamp(haruGo + (['walk', 'sit', 'pour', 'drink'].includes(T.ph) && T.done ? dt : -dt) * 0.65);
  T.sip = T.ph === 'drink' || T.ph === 'stay' ? clamp(((T.t * 0.2) % 1 - 0.3) / 0.36) : 0;
  const next = ph => { T.ph = ph; T.t = 0; };
  if (T.ph === 'walk' && to(AT.tea + SEAT, 14)) { T.dir = 1; T.walk = 0; next('sit'); }
  else if (T.ph === 'sit') { T.sit = clamp(T.sit + dt * 2.2); if (T.sit === 1 && haruGo === 1) { next('pour'); pour(); } }
  else if (T.ph === 'pour' && T.t > 1.2) { T.cup = true; tone(1250, 0.3, 0.04); buzz(10); next('drink'); }
  else if (T.ph === 'drink' && !T.said && T.t > 3.4 && teaCam === 1) { T.said = true; const known = Object.keys(save.words).map(Number).filter(i => i < wordNo()); if (!riniHome && day % 2 === 0 && known.length > 1) { benchGreet[2] = 1; quiz(known[(day * 5) % known.length], { s: 2, w: 2, by: 'Rini', at: AT.tea + BENCH[2].x }, w => `Quick, before my exam! What does "${w}" mean?`, () => next('last')); return; } let q = day < 9 ? day - 1 : 8 + ((day - 9) >> 1) % (BENCH_TALK.length - 8); while (riniHome && BENCH_TALK[q].w === 2) q--; const b = BENCH_TALK[q]; benchGreet[b.w] = 1; say({ s: 2, w: b.w, by: BENCH[b.w].name, at: AT.tea + BENCH[b.w].x, t: b.t, go: 'Finish the tea' }, () => next('last')); }
  else if (T.ph === 'last') { T.sip = clamp(T.t / 1.3); if (T.t > 1.4) { T.cup = false; T.sip = 0; smash(); buzz([6, 20, 6]); puff('dust', T.x + 30, G + 14, 6, 14); next('rise'); } }
  else if (T.ph === 'rise') { T.sit = clamp(T.sit - dt * 2.2); if (!T.sit) next('back'); }
  else if (T.ph === 'back' && to(me.x - 8, 104)) { const d = T.done; tea = null; mode = 'stop'; d(); }
}

/* ---------- one small choice at every door ---------- */
const turn = list => list[day % list.length], after = (ms, fn) => setTimeout(fn, ms);
// he leaves the bicycle, walks to (x, y), does something, and comes back
function goTo(x, y, dir, extra, arrive) { mode = 'visit'; seeAt = extra.see; visit = { ph: 'go', x: me.x - 8, y: 104, tx: x, ty: y, face: dir, dir: x > me.x ? 1 : -1, step: 0, walk: 0, sit: 0, cup: false, sip: 0, hold: 0, holdTo: 0, pot: !!extra.pot, arrive }; }
function goBack(done) { Object.assign(visit, { ph: 'back', tx: me.x - 8, ty: 104, holdTo: 0, dir: me.x - 8 > visit.x ? 1 : -1, arrive: done }); }
function stepVisit(dt) {
  const V = visit; V.hold = clamp(V.hold + Math.sign(V.holdTo - V.hold) * Math.min(dt * 2, Math.abs(V.holdTo - V.hold)));
  if (V.ph === 'here') { V.walk = Math.max(0, V.walk - dt * 6); if (V.arrive && seeCam === 1) { const f = V.arrive; V.arrive = null; f(); } return; }
  const d = V.tx - V.x, m = 135 * dt, k = Math.min(1, m / (Math.abs(d) || 1)); V.x += d * k; V.y = mix(V.y, V.ty, k); V.step += dt * 10; V.walk = Math.min(1, V.walk + dt * 5); if (k < 1) return;
  if (V.ph === 'go') { V.ph = 'here'; V.dir = V.face; } else if (seeCam === 0) { const f = V.arrive; visit = null; mode = 'stop'; f(); } else V.walk = 0;
}
function readTo(go) {
  goTo(AT.master + 12, 26, 1, { see: AT.master + 40 }, () => {
    visit.holdTo = 1; rustle(); after(600, () => say({ s: 0, by: 'You, reading aloud', at: AT.master + 16, up: 138, t: WORDS[wordNo()].note.replace(/[[\]]/g, ''), go: 'Fold the paper' }, () => { rustle(); visit.holdTo = 0; teacher(() => goBack(go)); }));
  });
}
function water(go) {
  goTo(AT.mashi + 214, 24, -1, { see: AT.mashi + 120, pot: true }, () => {
    visit.holdTo = 1; after(450, pour); after(900, () => { save.tulsi = (save.tulsi || 0) + 1; sprout = 0; keep(); }); after(2600, () => { visit.holdTo = 0; folk[3].greet = 1; say({ s: 3, t: turn(REPLY.water), go: 'Back to the cycle' }, () => goBack(go)); });
  });
}
function sendUp(byHand, go) {
  me.toss = 0.001; Object.assign(me, byHand ? { throwTo: AT.doctor - 8, throwY: G - 142 } : { throwTo: AT.doctor + 38, throwY: G - 42 }); if (byHand) basket.to = 0;
  const end = () => say({ s: 1, t: turn(byHand ? REPLY.throw : REPLY.basket) }, () => { basket.to = 0; basket.gift = false; go(); });
  if (byHand) return after(1900, () => { folk[1].greet = 1; end(); });
  after(1500, () => { basket.to = 0; }); after(2900, () => { basket.full = false; basket.gift = day % 4 === 2 || day % 4 === 0; basket.to = 1; }); after(4100, end);
}
function atDoor(i, t, go) { // t: what they say. If the story gives its own choice, that is today's choice.
  const own = t?.o, ask = (a, b) => ({ ...t, o: [a, b] });
  if (i === 0) return say(own ? t : ask({ l: 'Read to him', next: () => readTo(go) }, { l: 'Skip to the word quiz', next: () => teacher(go) }), () => teacher(go));
  if (i === 1) return say(own ? t : ask({ l: 'Use the basket', next: () => sendUp(false, go) }, { l: 'Toss the paper up', next: () => sendUp(true, go) }), () => sendUp(false, go));
  if (i === 3 && !own) return say(ask({ l: 'Water the tulsi', next: () => water(go) }, { l: 'Not today', next: () => say({ s: 3, t: turn(REPLY.dry) }, go) }), go);
  if (i === 4 && !own && day >= 3 && !plate) return say(ask({ l: 'Leave a marigold', next: () => { flower = true; save.flower = nightKey(); keep(); curtain = 1; tone(784, 0.8, 0.03); after(700, () => say({ s: 4, by: '', t: turn(REPLY.flower) }, go)); } }, { l: 'Just the paper', next: go }), go);
  return t?.t ? say(t, go) : go();
}

function atBajar(go) {
  const j = errand.job, by = { s: 3, w: 'bajar', by: ['Kamala-di', 'Nimai', 'Rahim-chacha'][j.v], at: STALLS[j.v] + 4, up: 150 };
  say({ ...by, t: j.t, o: [{ l: j.l, next: () => { errand.load = j.load; pip(); buzz(12); vendorGreets(j.v); me.wave = 1; after(900, go); } }, { l: 'Not today', next: () => say({ ...by, t: j.no }, go) }] }, go);
}

/* ---------- the night: no papers, only lamps ---------- */
const LIGHT = 'Light the lamp', nightNo = () => Math.max(0, (finished() ? day : day - 1) - 1);
function lightLamps() {
  $('go').hidden = $('alt').hidden = true; bell(); document.body.classList.add('dim');
  after(520, () => { document.body.classList.remove('dim'); document.body.classList.add('riding'); nightRide = true; for (const f of folk) f.k = f.to = 0; for (const p of pets) p.on = false; errand.load = ''; lit.fill(0); litTo.fill(0); tea = visit = null; teaCam = seeCam = haruGo = 0; script = []; goatAt = goatWalk = false; plate = ''; flower = false; throws.length = 0; Object.assign(me, { x: 130, papers: 0, v: 0, ring: 0 }); target = panTo = 0; mode = 'ride'; });
}
function atLamp(i, go) {
  const n = nightNo();
  if (i === 4) { litTo[4] = 1; return after(1300, () => { curtain = 0.6; say({ s: 4, by: '', t: save.flower === nightKey() && !save.seenFlower ? (save.seenFlower = 1, keep(), NIGHT_FLOWER) : NIGHT_LOCK[n < NIGHT_LOCK.length ? n : [1, 5, 6][n % 3]], go: 'Good night' }, go); }); }
  const [x, y] = LAMPS[i], ask = LAMP_ASK[i];
  after(0, () => say({ s: i, by: '', at: x, up: G - y + 34, t: ask[n % ask.length], go: LIGHT }, () => {
    litTo[i] = 1; buzz(14); noise1(); [0, 0.12].forEach(d => tone([392, 440, 523, 587][i], 1.6, 0.045, d));
    after(1200, () => {
      const who = { by: i === 2 ? '' : ['Mastermoshai', 'Dr. Sen', '', 'Mashima'][i] + ', from inside', at: x, up: G - y + 34 }; // nobody is at the stall
      if (i === 0 && finished() && save.words[wordNo()]) return quiz(wordNo(), { s: 0, ...who }, w => NIGHT_WORD.replace('{w}', w), go);
      say({ s: i, ...who, t: NIGHT[n % NIGHT.length][i], go: i === 2 ? 'Ride on' : 'Good night' }, go);
    });
  }));
}
const noise1 = () => tone(2600, 0.12, 0.02, 0, 'triangle', 900); // the match
function nightDone() {
  counter.count('night-round');
  save.night = save.lit = nightKey(); keep(); [523, 440, 392, 330].forEach((f, i) => tone(f, 1.4, 0.035, i * 0.3));
  $('eline').textContent = 'The lane is lit.'; $('egrow').textContent = 'Someone upstairs is still awake.'; $('eword').hidden = $('stamp').hidden = true;
  $('eback').textContent = nextBundle(); $('again').hidden = true; $('close').textContent = 'Good night'; show('end');
}

/* ---------- the neighbours are cross ---------- */
// ?missed=paper, ?missed=days, ?missed=lamps or ?missed=both previews it without touching the save
const lastNight = () => key(new Date(Date.now() - 29 * 36e5)); // nightKey, one night ago
function grievance() {
  const q = new URLSearchParams(location.search).get('missed'); if (late() || early()) return null;
  if (q) return { papers: q === 'lamps' ? 0 : q === 'days' ? 4 : 1, lamps: q === 'lamps' || q === 'both' };
  if (test) return null; if (save.done && !save.night && !save.dark) { save.dark = lastNight(); keep(); }
  return finished() ? null : missed(save, paperDay(), lastNight());
}
function protest(g) {
  const n = new Date().getDate(), pick = (l, k = 0) => l[(n + k) % l.length], paper = g.papers > 1 ? CROSS.days : CROSS.paper, S = CROSS.signs, lines = [];
  const add = (i, t) => lines.push([i, t]), who = [0, 1, 2], a = who[n % 3], b = who[(n + 1) % 3], d = who[(n + 2) % 3];
  if (g.papers) { add(a, pick(paper[a])); add(b, pick(paper[b])); if (!g.lamps) add(3, pick(paper[3])); } else add(a, CROSS.lamps[a][n % 2]);
  if (g.lamps) add(g.papers ? d : 3, CROSS.lamps[g.papers ? d : 3][2]);
  mode = 'stop'; $('go').hidden = $('alt').hidden = true; for (const f of folk) f.k = f.to = 0;
  gather(g.papers && g.lamps ? [pick(S.paper), pick(S.lamps)] : g.papers ? [pick(S.paper), pick(S.paper, 1)] : [pick(S.lamps), pick(S.lamps, 1)], calm);
  const tell = (i, t, more, done) => say({ s: i, by: HOUSES[i].name, crowd: true, at: spot(i).x, up: 150, t, ...more }, done);
  const leave = () => { disperse(); me.wave = 1; if (!new URLSearchParams(location.search).has('missed')) { save.heard = paperDay(); if (g.lamps) save.dark = lastNight(); keep(); } const w = setInterval(() => { if (gathered()) return; clearInterval(w); mode = 'idle'; home(); }, 100); };
  const next = k => { const [i, t] = lines[k]; if (k < lines.length - 1) return tell(i, t, { go: 'Listen' }, () => next(k + 1));
    tell(i, t, { o: [{ l: pick(CROSS.sorry), next: () => tell(3, pick(CROSS.forgive), { go: 'Thank you' }, leave) }, { l: pick(CROSS.unwell), next: () => tell(3, pick(CROSS.care), { go: 'Thank you' }, leave) }] }); };
  const w = setInterval(() => { if (loading() || !settled()) return; clearInterval(w); bell(); next(0); }, 100);
}

/* ---------- the morning ---------- */
let tomorrow = null, script = [], play = null, extra = 0, delivering = false, waiting = false; // delivering: from opening the bundle to the last house
const show = id => { for (const v of ['paper', 'puzzle', 'end', 'book']) $(v).hidden = v !== id; if (id) $(id).focus({ preventScroll: true }); };
const seedOf = d => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
const report = () => `${sky.label}${sky.temp === null ? '' : `, ${sky.temp}°`}`;
function home() {
  if (view.user) return;
  $('when').textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  $('air').textContent = `${report()} ${sky.place?.mine ? 'where you are' : 'in the village'}`; $('mine').hidden = !!sky.place?.mine;
  waiting = shut(); $('wait').hidden = !waiting; $('wait').textContent = early() ? 'Papers come at 6 am.' : 'Papers come tomorrow at 6 am.'; me.papers = waiting || finished() ? 0 : 5;
  const n = waiting && early() && !finished() ? day - 1 : day; $('days').hidden = !n; $('days').lastChild.textContent = n; $('days').setAttribute('aria-label', `Day ${n}`); // a new day starts only when its papers come
  const lamps = late() && save.night !== nightKey(), done = practice(), puzzle = finished() ? 'Another puzzle' : waiting ? 'Practice puzzle' : 'Open the bundle';
  $('go').hidden = false; $('go').textContent = lamps && done ? 'Light the lamps' : puzzle;
  $('alt').hidden = !lamps; $('alt').textContent = done ? puzzle : 'Light the lamps';
  $('go').onclick = lamps && done ? lightLamps : openBundle; $('alt').onclick = done ? openBundle : lightLamps;
}
const newSky = () => { light(); $('air').textContent = `${report()} ${sky.place?.mine ? 'where you are' : 'in the village'}`; $('mine').hidden = !!sky.place?.mine; $('pair').textContent = report(); rainSound(sky.rain); if (mode === 'idle' && !$('go').hidden) home(); };
$('mine').onclick = () => { $('mine').removeAttribute('aria-label'); $('mine').textContent = 'Checking the weather...'; useMyPlace(newSky, () => { $('mine').textContent = 'Location is off. Keeping village weather.'; }); };
const nextBundle = () => `The next papers come ${early() ? 'today' : 'tomorrow'} at 6 am.`;
function openBundle() {
  if (paperDay() !== opened) return location.reload(); // a new morning has come since the page was opened
  if (counter.opened(save, paperDay())) keep();
  bell(); buzz(10); me.ring = 1; rainSound(sky.rain); $('go').hidden = $('alt').hidden = true; if (practice()) return openPuzzle();
  extra = 0; delivering = true;
  $('pdate').textContent = paperDate().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); $('pno').textContent = `No. ${day}`; $('pair').textContent = report();
  $('phead').textContent = save.paper.h; $('pbody').textContent = save.paper.b;
  const c = bagNews() ? bagNews() : fest ? NEW_YEAR[fest].notice : save.lit && save.lit !== nightKey() ? LAMP_THANKS : CLASSIFIEDS[(day - 1) % CLASSIFIEDS.length]; $('cad').textContent = c.t; $('cadb').textContent = c.b; $('cadl').hidden = !c.url;
  if (c.url) { $('cadl').href = c.url; $('cadl').textContent = 'Advertisement'; }
  const [n0, nw, n1] = WORDS[wordNo()].note.split(/[[\]]/), wb = document.createElement('button'); wb.type = 'button'; wb.className = 'word'; wb.textContent = nw; wb.setAttribute('aria-label', `${nw}, word of the day. Tap to hear it.`); wb.onclick = () => { speak(nw); buzz(8); }; $('note').replaceChildren(n0, wb, n1); mended = false; $('start').textContent = isCross() ? 'Solve the crossword' : isPost() ? 'Sort the post' : 'Plan the round'; $('cross0').hidden = !isCross(); $('cross0').textContent = CROSSWORD.notice; if (isTorn()) return openPuzzle(); showPaper();
}
const showPaper = () => { show('paper'); setTimeout(thud, 330); setTimeout(rustle, 480); };
// real headlines, printed under the village news once they arrive
today().then(n => {
  if (!n) return; $('wkind').textContent = n.kind;
  $('witems').replaceChildren(...n.items.map(i => { const l = document.createElement('li'), a = document.createElement('a'); a.href = i.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = i.text; if (i.source) { const b = document.createElement('small'); b.textContent = i.source; a.append(' ', b); } l.append(a); return l; }));
  $('wsrc').hidden = !n.wiki;
  $('world').hidden = false;
});
$('start').onclick = () => { tap(); if (mended) ride(); else openPuzzle(); };
const SCALE = [262, 294, 330, 392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
// One Round and Torn Page take turns, from the third morning. A torn paper is mended first, and then read.
let mended = false; // Every Wednesday the paper carries a crossword instead. More puzzles on the same day are the usual ones. (?puzzle=crossword shows it on any day)
const wednesday = (paperDate().getDay() === 3 && new URLSearchParams(location.search).get('puzzle') !== 'post') || new URLSearchParams(location.search).get('puzzle') === 'crossword', isCross = () => wednesday && !extra;
const crossword = () => makeCross(seedOf(paperDate()), Object.keys(save.words).map(Number).filter(i => WORDS[i] && i < day - 1).sort((a, b) => a - b).map(i => WORDS[i]));
// From the eighth morning, when the red post box comes, every third puzzle is Gopal's mixed post. (?puzzle=post shows it on any day)
const isPost = () => !isCross() && (new URLSearchParams(location.search).get('puzzle') === 'post' ? !extra : day + extra > 7 && (day + extra) % 3 === 2);
const isTorn = () => !isCross() && !isPost() && day + extra > 2 && (day + extra) % 2 === 1;
// The picture on the page: a sepia print of the place the story is about.
const SPOTS = [[/goat|mishti/i, GOAT, 1], [/nirupama|locked|padlock|door\b|curtain|bell/i, AT.lock], [/letter|post|chair|exhibition|painting/i, LAMP + 60], [/doctor|clock|sen\b/i, AT.doctor], [/teacher|mastermoshai|school|book/i, AT.master], [/fish|fruit|banana|bajar/i, BAJAR], [/tea|haru|biscuit/i, AT.tea], [/pond|buffalo/i, POND], [/mashima|tulsi|rice/i, AT.mashi]];
function photo(text) {
  const [, x, g] = SPOTS.find(([re]) => re.test(text)) || [0, LAMP];
  return (c, w, h) => {
    const im = L.lane.c, r = im.width / W, tall = Math.min(290, Math.max(g ? 120 : 210, h * 1.5)), wide = (tall * w) / h, y = G + 48 - tall, x0 = clamp(x - wide / 2, 0, W - wide);
    const sky = c.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#c3c3c3'); sky.addColorStop(0.7, '#f4f4f4'); c.fillStyle = sky; c.fillRect(0, 0, w, h); c.strokeStyle = '#777'; c.lineWidth = 1.2; for (const [a, b, z] of [[0.1, 0.2, 5], [0.17, 0.32, 4], [0.83, 0.16, 5], [0.9, 0.3, 4]]) { c.beginPath(); c.moveTo(a * w - z, b * h - 2); c.quadraticCurveTo(a * w - z / 2, b * h - 4, a * w, b * h); c.quadraticCurveTo(a * w + z / 2, b * h - 4, a * w + z, b * h - 2); c.stroke(); }
    c.drawImage(im, x0 * r, Math.max(0, y - LANE_Y) * r, wide * r, tall * r, 0, 0, w, h);
    if (POND + 132 > x0 && POND - 132 < x0 + wide)
      c.drawImage(L.surface.c, (POND - 132 - x0) * w / wide, (G - 76 - y) * h / tall, 264 * w / wide, 112 * h / tall);
    if (g) { const k = h / tall; c.drawImage(S.goat.c, (GOAT - 48 - x0) * k, (G - 50 - y) * k, 110 * k, 90 * k); }
    c.globalCompositeOperation = 'color'; c.fillStyle = '#857361'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#f6ead0'; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'source-over';
  };
}
// Extra puzzles mend an old issue: the ones this player lived through, never a day still to come.
function oldPaper() {
  const d = 1 + ((extra * 5 + day * 3) % Math.max(1, day - 1)), o = storyOf(d - 1)?.talk.flatMap(t => t.o || []).find(q => q.h);
  return { d, ...(save.past?.[d] || (d === 1 ? FIRST_PAPER : o || QUIET_PAPER)) };
}
function openTorn(free) {
  const p = free ? oldPaper() : { d: day, ...save.paper }, size = gridFor(day); hints = 0; let last = 0;
  $('pname').textContent = 'Torn Page'; $('rule').textContent = free ? 'An old Patrika from Mastermoshai\'s shelf. Slide the pieces into place.' : `${TORN[Math.floor(day / 2) % TORN.length]} Slide the pieces into place.`;
  board('torn'); show('puzzle'); setTimeout(rustle, 200);
  play = mountTorn($('torn'), { h: p.h, b: p.b, grid: size, seed: seedOf(paperDate()) + day * 11 + extra * 7919, strap: [free ? 'From the shelf' : $('pdate').textContent, `No. ${p.d}`], photo: photo(`${p.h} ${p.b}`) }, {
    onStep(n, of, moved) { $('status').textContent = n ? `${n} of ${of} pieces in place` : 'Drag a piece on to another to swap them.'; if (n > last) { tone(SCALE[Math.min(n, SCALE.length - 1)], 0.5, 0.06); buzz(10); } else if (moved) { pip(); buzz(5); } last = n; },
    onDone() { $('status').textContent = 'You put the whole page back together!'; buzz([10, 50, 10, 50, 20]); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.9, 0.045, 0.2 + i * 0.12)); extra++;
      setTimeout(() => { if (free) return finish(true); mended = true; $('start').textContent = 'Start the round'; showPaper(); }, 1900); },
  });
}
const board = id => { for (const b of ['map', 'torn', 'cross', 'keys', 'post']) $(b).toggleAttribute('hidden', b !== id && !(id === 'cross' && b === 'keys')); };
function openCross(free) {
  hints = 0; let last = 0; $('pname').textContent = 'Wednesday Crossword'; $('rule').textContent = CROSSWORD.rule; board('cross'); show('puzzle'); setTimeout(rustle, 200);
  play = mountCross($('cross'), $('keys'), crossword(), {
    onStep(n, of) { $('status').textContent = n ? `${n} of ${of} words` : `${of} words to find`; if (n > last) { tone(SCALE[n + 3], 0.5, 0.06); buzz(10); } last = n; },
    onDone() { $('status').textContent = CROSSWORD.done; buzz([10, 50, 10, 50, 20]); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.9, 0.045, 0.2 + i * 0.12)); extra++; setTimeout(() => { if (!free) return ride(); finish(true); $('eline').textContent = CROSSWORD.done; }, 1700); },
  });
}
// The houses are listed in the order he rides past them. The post grows from four letters to six.
function openPost(free) {
  const names = ['Mastermoshai', 'Dr. Sen', 'Haru-da', 'Mashima', ...(day > 45 ? ['Haripada-babu'] : []), ...(day > 19 ? ['Nirupama'] : [])], n = day + extra; hints = 0; let last = 0;
  $('pname').textContent = 'Mixed Post'; $('rule').textContent = POST.why[Math.floor(n / 3) % POST.why.length]; board('post'); show('puzzle'); setTimeout(rustle, 200);
  play = mountPost($('post'), makePost(seedOf(paperDate()) + day * 13 + extra * 7919, names, POST), {
    onStep(k, of, moved, wrong) { $('status').textContent = wrong ? POST.wrong[n % POST.wrong.length] : k ? `${k} of ${of} letters placed` : POST.start; if (wrong) { tone(220, 0.4, 0.05, 0, 'triangle', 190); buzz([8, 40, 8]); } else if (k > last) { tone(SCALE[k + 2], 0.5, 0.06); buzz(8); } else if (moved) { pip(); buzz(5); } last = k; },
    onDone() { $('status').textContent = POST.done[n % POST.done.length]; buzz([10, 50, 10, 50, 20]); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.9, 0.045, 0.2 + i * 0.12)); extra++; setTimeout(() => { if (!free) return ride(); finish(true); $('eline').textContent = POST.done[n % POST.done.length]; }, 1700); },
  });
}
// One neighbour, who has no story to tell that morning, wants help with a clue.
function askClue(i) {
  const { words } = crossword(), R = rng(seedOf(paperDate()) + 5), k = Math.floor(R() * words.length), right = words[k].w, C = CROSSWORD, line = (l, w) => turn(l[i]).replace('{w}', `"${w}"`);
  const others = words.map(w => w.w).filter(w => w !== right).map(w => [R(), w]).sort((a, b) => a[0] - b[0]).slice(0, 2).map(o => o[1]);
  return { s: i, t: turn(C.ask[i]).replace('{c}', words[k].en), o: [right, ...others].map(w => [R(), w]).sort((a, b) => a[0] - b[0]).map(([, w]) => ({ l: w, r: line(w === right ? C.yes : C.no, right) })) };
}
function openPuzzle() {
  if (isCross()) return openCross(practice() && !delivering);
  if (isPost()) return openPost(practice() && !delivering);
  if (isTorn()) return openTorn(practice() && !delivering);
  $('pname').textContent = 'One Round'; $('rule').textContent = 'Start at the red depot. Pass every house once.'; board('map');
  const free = practice() && !delivering, p = (hints = 0, makePuzzle(seedOf(paperDate()) + day * 7 + extra * 7919, Math.min(13, 6 + Math.floor((day + extra) / 2)))); let last = 0;
  show('puzzle');
  play = mount($('map'), p, {
    onStep(n, of, stuck) { $('status').textContent = stuck ? 'You\'re at a dead end. Tap an earlier house to go back.' : n ? `${n} of ${of} houses` : 'Draw with your finger, or tap house by house.'; if (n > last) { tone(SCALE[n], 0.5, 0.06); buzz(8); } last = n; },
    onDone() { $('status').textContent = 'Your route is ready!'; buzz([10, 50, 10, 50, 20]); [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.9, 0.045, 0.2 + i * 0.12)); extra++; setTimeout(() => free ? finish(true) : ride(), 1500); },
  });
}
$('reset').onclick = () => { tap(); play.reset(); };
let hints = 0, asking = false;
$('hint').onclick = async () => { if (asking) return; asking = true; const p = play; try { if (await requestHint(hints) && p === play) { hints++; p.hint(); } } finally { asking = false; } };
setup(() => { audio.on = false; rainSound(0); }, () => { audio.on = save.sound; rainSound(sky.rain); });

function ride() {
  show(null); document.body.classList.add('riding'); bell(); me.ring = 1;
  const d = storyOf(day); script = d ? d.talk.map(t => ({ ...t, t: t.alt?.[save.chose?.[t.k]] || t.t, ...guestAt(day, t.guest) })) : [0, 2].map(k => QUIET[(day + k) % QUIET.length]).sort((a, b) => a.s - b.s);
  if (!script.some(t => t.s === 2)) script = [...script, fest ? NEW_YEAR[fest].tea : TEA_OFFERS[day % TEA_OFFERS.length]];
  if (wednesday) { const i = [1, 0, 3].find(i => !script.some(t => t.s === i)); if (i !== undefined) script = [...script, askClue(i)]; }
  for (const i of [0, 1, 3, 4]) if (!script.some(t => t.s === i)) script = [...script, { s: i, t: fest ? turn(NEW_YEAR[fest][i]) : (i === 3 && keptPlate(day)) || turn(DOOR[i]), ...(i === 4 ? { by: '' } : {}) }]; // everyone has something to say
  Object.assign(errand, { done: false, load: '', job: storyOf(day)?.job || ERRANDS[(day - 1) % ERRANDS.length] });
  coming = day > 1 ? chanda(save, paperDay()) : null; letGo();
  nightRide = flower = false; visit = null; seeCam = 0; Object.assign(basket, { y: 0, to: 0, full: false, gift: false });
  tea = null; teaCam = haruGo = 0; goatWalk = false; plate = '';
  goatAt = script.some(t => t.goat); Object.assign(me, { x: 130, papers: 5, v: 0 }); throws.length = 0; target = 0; mode = 'ride'; for (const f of folk) f.k = f.to = 0;
}
// the children play in the grove while it is light and dry
const sunny = () => !asleep() && env.h > sky.sunrise + 0.2 && env.h < sky.sunset - 0.2 && air.rain < 0.15, GROVE = 905; let coming = null;
// They run out and ask for chanda. What he gives is only pretend, and is remembered in the save.
function atGrove(go) {
  const A = coming, when = `on ${dateOf(A.pujo)}`, by = (key, more) => ({ s: 0, w: 'grove', kid: key, by: key[0].toUpperCase() + key.slice(1), at: where(key), up: key === 'laltu' ? 92 : 122, ...more }), note = o => { if (preview) return; save.chanda = { year: A.year, ...o }; keep(); };
  const leave = () => { cheer(); me.wave = 1; letGo(); go(); }, give = n => () => { const [key, lines] = CHANDA.thanks[n]; note({ sum: n }); cheer(); giggle(); buzz([10, 40, 10]); [659, 784, 988].forEach((f, i) => tone(f, 0.6, 0.04, 0.1 + i * 0.09));
    say(by(key, { t: turn(lines), go: 'Next' }), () => say(by('montu', { t: turn(CHANDA.receipt).replace('{sum}', `₹${n}`), slip: [...CHANDA.slip, `₹${n}`, A.year], go: CHANDA.go }), leave)); };
  say(by('montu', { t: turn(A.days === 1 ? CHANDA.last : A.again ? CHANDA.again : CHANDA.ask).replace('{when}', when), money: CHANDA.pretend, o: [...[20, 50, 100].map(n => ({ l: `₹${n}`, next: give(n) })), { l: CHANDA.no, next: () => { note({ no: paperDay() }); say(by('montu', { t: turn(CHANDA.reply), go: CHANDA.go }), leave); } }] }), leave);
}
// The bag under the lamp post: one step each morning, at the lamp or at the doors.
const bagNews = () => { const n = askBag ? { 5: BAG.m4.helperH && { t: BAG.m4.helperH, b: BAG.m4.helperB }, 8: { t: BAG.m7.newsH, b: BAG.m7.newsB }, 9: { t: BAG.m8.newsH, b: BAG.m8.newsB } }[askBag] : !told() && save.bag?.news; return n || null; };
function bagNote(n, o = {}) { bagTold = true; if (askBag) return; const { news, ...was } = save.bag || {}; save.bag = { ...was, ...o, n, on: paperDay() }; keep(); }
const bagTell = (t, done, more) => say({ s: 2, w: 'bag', by: '', at: LAMP - 64, up: 60, t, go: 'Next', ...more }, done), bagHaru = (t, done, more) => { folk[2].to = 1; say({ s: 2, t, go: 'Next', ...more }, done); };
const bagSay = (key, t, done, more) => { bagGreet(key); const k = bagWhere(key); say({ s: 2, w: 'bag', bag: key, by: { khokon: 'Khokon', nitai: 'Nitai-dadu', poltu: 'Poltu' }[key], at: k.x, up: G - k.y + 146, t, go: 'Next', ...more }, done); };
const bagStop = () => !nightRide && target === 3 && !told() && me.x <= BAG_STOP && ![0, 2, 3, 10].includes(bagStage());
function atBag(ride) {
  const n = bagStage(), B = BAG[`m${n}`], end = { go: 'Ride on' }, go = () => { folk[2].to = 0; me.wave = 1; ride(); }, wait = f => () => after(200, f);
  if (n === 1) return bagTell(B.narr, go, { o: [{ l: B.open, next: () => { bagNote(1); rustle(); bagTell(B.openR, go, end); } }, { l: B.keep, next: () => { bagNote(1); bagHaru(B.keepR, go, end); } }] });
  if (n === 4) return bagSay('nitai', B.nitai, () => bagSay('poltu', B.poltu, go, { o: ['thief', 'helper'].map(who => ({ l: B[who], next: () => { bagNote(4, { who, news: { t: B[who + 'H'], b: B[who + 'B'] } }); bagSay(who === 'thief' ? 'nitai' : 'poltu', B[who + 'R'], go, end); } })) }));
  if (n === 5) return bagTell(B.narr, go, { o: ['thank', 'name', 'none'].map(note => ({ l: B[note], next: () => { bagNote(5, { note }); if (note !== 'none') rustle(); bagTell(B[note + 'R'], go, end); } })) });
  if (n === 6) return bagTell(B.narr, () => { rustle(); bagTell(B[save.bag?.note || 'none'], () => { bagNote(6); bell(); me.ring = 1; bagTell(B.bell, go, end); }, { by: 'The note' }); });
  if (n === 7) { const offer = () => bagHaru(B.haru, () => { bagNote(7, { news: { t: B.newsH, b: B.newsB } }); bagSay('khokon', B.khokon2, go, end); });
    return bagSay('khokon', B.khokon1, () => bagSay('khokon', B[save.bag?.who || 'helper'], go, { o: ['why', 'bell'].map(q => ({ l: B[q], next: () => bagSay('khokon', B[q + 'R'], offer) })) })); }
  if (n === 8) return bagSay('khokon', B.khokon, () => { bagNote(8, { news: { t: B.newsH, b: B.newsB } }); bagHaru(B.haru, go, end); });
  bagSay('khokon', B.khokon, () => { bagNote(9); bagHaru(B.haru, go, end); });
}
// The second morning is told at the tea stall, and on the third the mended things go back to their owners.
function bagDoor(i, next) {
  const n = bagStage(), B = BAG[`m${n}`]; if (told() || (n !== 2 && n !== 3)) return next();
  if (n === 2) return i !== 2 ? next() : bagHaru(B.haru1, () => { bagOpen = true; plop(); bagHaru(B.haru2, () => bagHaru(B.haru3, () => { bagNote(2); next(); })); });
  if (i === 0) return say({ s: 0, t: B.master, go: 'Next' }, next); if (i === 3) return say({ s: 3, t: B.mashima, go: 'Next' }, () => { bagNote(3); next(); });
  if (i === 2 && !riniHome) { benchGreet[2] = 1; return say({ s: 2, w: 2, by: 'Rini', at: AT.tea + BENCH[2].x, t: B.rini, go: 'Next' }, next); } next();
}
// Bhulu sits beside the bag on the first morning.
const told2 = new Map(), turnOf = list => { const i = told2.get(list) ?? Math.floor(Math.random() * list.length); told2.set(list, i + 1); return list[i % list.length]; }; // the next line of a list each time
// who has come to the tea stall for today's story. They are there from the start of the round, and Subal stays for the day
const guestOf = () => { if (nightRide || asleep()) return ''; const g = storyOf(day)?.talk.find(t => t.guest)?.guest || ''; return g && g !== 'rini' && (mode !== 'idle' || (day === 50 && finished())) ? g : ''; };
let guarding = false, barked = false;
function stepGuard() { const d = pets[0], on = bagStage() === 1 && !told() && !nightRide && !playing(); if (on && !(d.act && d.on)) Object.assign(d, { act: true, on: true, x: LAMP - 6, y: G + 70, dir: -1, ph: 'sit', v: 0, out: false, t: 0, hi: 0 }); else if (!on && guarding && !playing()) d.act = false; guarding = on; }
let midnight = false;
function step(dt) {
  stepBag(dt); stepGuard(); stepBin(dt, { night: asleep(), idle: mode === 'idle' && !showing('dustbin'), landed: () => { plop(); buzz(12); tone(784, 0.4, 0.03, 0.05); tone(1047, 0.5, 0.03, 0.14); } });
  if (fest) { decorate(); stepDecor(dt); const p = calm || air.rain > 0.3 ? 0 : party(fest, hour(), new Date()); stepSky(dt, p, vw, k => boom(k === 1 ? 0.8 : 0.4)); if (p === 1 && !midnight && hour() < 1 && mode === 'idle' && !playing()) { midnight = true; aside('', NEW_YEAR.midnight); } }
  clock += dt; const fade = (o, k, r) => { o[k] = Math.max(0, o[k] - dt * r); };
  for (const p of throws) { const was = p.t; p.t += dt * 1.9; if (was < 1 && p.t >= 1) { pip(); buzz(12); if (!p.y) puff('dust', p.b, G + 8, 6, 30); else if (p.y > G - 100) { basket.full = true; p.gone = true; } } }
  if (throws.some(p => p.gone)) throws.splice(0, throws.length, ...throws.filter(p => !p.gone));
  stepCrows(dt, { cam, vw, night: asleep(), rain: air.rain }); if (mode === 'ride' && me.v > 20 && scare(me.x + 70, G + 70, 88)) caw(2); else if (!asleep() && air.rain < 0.3 && Math.random() < dt * 0.02) caw(1 + Math.floor(Math.random() * 2));
  { const x = rickAt(); if (x !== null && scare(x, G + 70, 75) && x > cam && x < cam + vw) caw(1); }
  away = fest && env ? picnic(fest, yearEnd(paperDate()), hour(), sky.sunset) : null; // in any weather
  stepGrove(dt, { cam, vw, me: me.x, riding: mode === 'ride' && !nightRide, calm, play: !!env && sunny() });
  stepSite(dt, { day, calm, work: !!env && sunny() && env.h > 7 });
  stepCrowd(dt); stepView(dt); const life = stepLife(dt);
  stepTown(dt, { day, cam, vw, dark: !!env && (env.h > sky.sunset + 0.6 || env.h < sky.sunrise - 0.3), night: asleep(), rain: air.rain, talking: ['stop', 'visit', 'tea'].includes(mode) || playing() });
  stepPets(dt, { cam, vw, me: me.x, riding: mode === 'ride', night: asleep(), rain: air.rain, ...life, stranger: strangerAt(), cry(who) { if (!document.querySelector('.veil:not([hidden])')) voice(who); } });
  lean = clamp(lean + (['stop', 'visit', 'tea'].includes(mode) ? dt : -dt) * 0.9);
  if (visit) stepVisit(dt); seeCam = clamp(seeCam + (panTo || (visit && visit.ph !== 'back') ? dt : -dt) * 1.1); sprout = Math.min(1, sprout + dt * 0.6);
  basket.y = clamp(basket.y + Math.sign(basket.to - basket.y) * Math.min(dt * 0.9, Math.abs(basket.to - basket.y))); lit.forEach((v, i) => { lit[i] = clamp(v + Math.sign(litTo[i] - v) * Math.min(dt * 1.1, Math.abs(litTo[i] - v))); });
  if (tea) stepTea(dt); else haruGo = clamp(haruGo - dt * 0.65);
  teaCam = clamp(teaCam + (tea && !['rise', 'back'].includes(tea.ph) ? dt : -dt) * 0.7);
  if (me.read > 0) { me.read += dt * 0.3; if (me.read >= 1) me.read = 0; }
  benchGreet.forEach((v, i) => { benchGreet[i] = Math.max(0, v - dt * 0.6); });
  fade(me, 'ring', 1.1); fade(me, 'wave', 0.7); for (const p of PLANTS) fade(p, 'kick', 0.8);
  goatHop = Math.max(0, goatHop - dt * 1.3); curtain = Math.max(0, curtain - dt * 0.5); gust = Math.max(0, gust - dt * 0.5); scatter = Math.max(0, scatter - dt * 0.22); flash = Math.max(0, flash - dt * 1.6);
  for (const f of folk) { f.k = clamp(f.k + Math.sign(f.to - f.k) * Math.min(dt * 1.5, Math.abs(f.to - f.k))); fade(f, 'greet', 0.6); }
  for (let i = rings.length; i--;) if ((rings[i].a += dt * 0.8) > 1) rings.splice(i, 1); 
  for (let i = bits.length; i--;) { const b = bits[i]; b.age += dt; b.x += b.vx * dt; b.y += b.vy * dt; if ((b.kind === 'leaf' && b.y > G + 30) || (b.kind === 'shiuli' && b.y > G + 4 + b.r * 4)) b.vx = b.vy = 0; if (b.age > b.life) bits.splice(i, 1); }
  me.umb = clamp(me.umb + (air.rain > 0.2 ? dt : -dt) * 2); me.stop = clamp(me.stop + (mode === 'ride' ? -dt * 3 : dt * 2.4)); me.look = mix(me.look, mode === 'stop' ? 1 : 0, dt * 4);
  if (me.toss > 0 || me.throwTo !== undefined) {
    const was = me.toss; me.toss = Math.min(1, me.toss + dt * 1.05);
    if (was < 0.3 && me.toss >= 0.3) me.papers--;
    if (was < 0.64 && me.toss >= 0.64) { throws.push({ a: me.x + 50, b: me.throwTo, y: me.throwY, t: 0 }); whoop(); }
    if (me.toss >= 1) { me.toss = 0; delete me.throwTo; delete me.throwY; }
  }
  drift(dt);
  // shiuli flowers fall through the night and the early morning
  if (!calm && (env.h > 21 || env.h < 9) && Math.random() < dt * 0.9) { const p = PLANTS.filter(p => p.sp === 'shiuli' && nearer(p) > cam - 60 && nearer(p) < cam + vw + 60)[0]; if (p) { puff('shiuli', nearer(p), G - 118, 1, 110); const b = bits.at(-1); if (b.kind === 'shiuli') { b.vy = 26 + Math.random() * 12; b.vx *= 0.3; } } }
  if (!calm && air.wind > 0.55 && Math.random() < dt * air.wind * 2.2) { const p = PLANTS[Math.floor(Math.random() * PLANTS.length)]; if (nearer(p) > cam - 60 && nearer(p) < cam + vw + 60) { puff('leaf', nearer(p), G - S[p.sp].h * p.k * 0.7, 2, 90); for (const b of bits.slice(-2)) b.vx = -90 - air.wind * 120; } }
  if (!calm && air.cold > 0.3 && !tea && !visit && Math.random() < dt * 0.4) puff('steam', me.x + 24, G - 27, 2, 5); // his breath in the cold
  if (sky.storm && !calm && Math.random() < dt * 0.07) { flash = 1; stale = true; { let x = 0.15 + Math.random() * 0.7; bolt = Array.from({ length: 9 }, (_, i) => [x += (Math.random() - 0.5) * 0.09, 20 + i * 58]); } tone(62, 2.6, 0.12, 0.7, 'triangle', 38); }
  if (Math.random() < dt * 0.22) ambient(env.dark > 0.6, air.rain);
  if (mode !== 'ride') { me.v = 0; return; }
  const sack = bagStop(), mart = !nightRide && target === 3 && !errand.done && !sack, kids = !nightRide && target === 1 && coming && me.x <= GROVE && sunny(), h = HOUSES[target], stop = kids ? GROVE : sack ? BAG_STOP : mart ? STALLS[errand.job.v] - 104 : h ? h.x - 46 : W - 150, left = stop - me.x, want = clamp(left * 1.6, 22, 240); me.v += (want - me.v) * Math.min(1, dt * (want > me.v ? 1.7 : 7));
  const v = Math.min(left, me.v * dt); me.x += v; me.roll += v / 29.5; if (left > 95) me.pedal += v / 29.5 * 0.5; rideShift = clamp((me.x - 130) / (W - 300)) * 0.7;
  if (Math.random() < dt * me.v * 0.04 && !air.rain) puff('dust', me.x - 44, G + 104, 1, 8);
  const t = h && script.find(q => q.s === target); if (kids && left < 230) call(GROVE); if (sack && left < 200 && bagStage() === 1 && !barked) { barked = true; bark(); pets[0].hi = 1; } if (t && !mart && !kids && !sack && target < 4 && !t.guest && left < 230 && !folk[target].to) { folk[target].to = 1; folk[target].greet = 1; if (target === 1) basket.to = 1; }
  if (left > 1) return;
  if (kids) { mode = 'stop'; const wait = setInterval(() => { if (!ready()) return; clearInterval(wait); atGrove(() => { coming = null; mode = 'ride'; }); }, 100); return; }
  if (sack) { mode = 'stop'; return after(450, () => atBag(() => { mode = 'ride'; })); }
  if (mart) { mode = 'stop'; errand.done = true; vendorGreets(errand.job.v); return after(450, () => atBajar(() => { mode = 'ride'; })); }
  if (!h && nightRide) { mode = 'idle'; return nightDone(); }
  if (!h) { mode = 'done'; between().then(() => { mode = 'idle'; finish(false); }); return; }
  if (nightRide) { mode = 'stop'; const i = target; return after(350, () => atLamp(i, () => { target++; mode = 'ride'; })); }
  mode = 'stop'; if (target !== 1) me.toss = 0.001; if (target !== 1) me.throwTo = h.x + (goatAt && target === 4 ? 8 : 60); const here = target;
  const go = () => { folk[here].to = 0; folk[here].greet = 1; if (t) { me.wave = 1; } target++; mode = 'ride'; };
  setTimeout(() => here === 3 && errand.load ? say({ s: 3, t: errand.job.thanks, go: 'Hand it over' }, () => { errand.load = ''; plop(); buzz(12); folk[3].greet = 1; after(500, () => bagDoor(here, () => atDoor(here, t, go))); }) : bagDoor(here, () => atDoor(here, t, go)), here === 1 ? 900 : 1500);
}
function finish(freePlay) {
  if (!freePlay) delivering = false;
  const d = storyOf(day);
  if (!freePlay) { save.done = day; save.last = opened; (save.past ||= {})[day] = { h: save.paper.h, b: save.paper.b }; counter.finishedDay(day); save.paper = tomorrow || QUIET_PAPER; if (save.lit !== nightKey()) save.lit = ''; keep(); }
  $('eback').textContent = nextBundle(); $('again').hidden = false; $('close').textContent = 'Sit down for tea';
  $('eline').textContent = freePlay ? 'You finished the round!' : d?.end || 'Every house has its paper.'; $('egrow').textContent = freePlay ? '' : d?.grow || '';
  { const w = WORDS[wordNo()]; $('eword').hidden = !!freePlay; $('eword').textContent = `Today's word: "${w.w}" means ${w.en} (${w.bn})`; }
  $('stamp').hidden = !!freePlay; $('sday').textContent = `Day ${day}`; show('end'); if (!freePlay) setTimeout(() => { thud(); buzz(25); }, 780);
}
$('again').onclick = async () => { tap(); show(null); await between(); openPuzzle(); };
// round done: he is back on Haru's bench with a cup
function rest() { me.papers = 0; throws.length = 0; goatWalk = false; if (late()) { me.x = LAMP - 74; tea = null; teaCam = 0; return; } me.x = AT.tea - 46; tea = seated('stay'); teaCam = 1; }
$('close').onclick = () => { tap(); show(null); if (paperDay() !== opened) return location.reload(); nightRide = false; if (finished()) rest(); else me.x = 130; document.body.classList.remove('riding'); home(); };

/* ---------- loop ---------- */
let prev = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const covered = !!document.querySelector('.veil:not([hidden])');
  if (now - prev < (covered ? 90 : (mode === 'idle' && now - busyAt > 1500 && !(view.on && Math.abs(view.tx - view.x) > 20)) || half ? 31 : 15)) return; // slower behind a sheet, to save battery
  if (mode !== 'idle' && !covered && prev) pace(now - prev);
  const dt = Math.min(0.05, (now - prev) / 1000); prev = now; step(dt); stepRiver(dt); light();
  const e = teaCam * teaCam * (3 - 2 * teaCam); cam = mix(clamp(me.x - vw * 0.36, 0, W - vw), clamp(AT.tea - 185 - vw / 2, 0, W - vw), e); if (seeCam) { const z = seeCam * seeCam * (3 - 2 * seeCam); cam = mix(cam, clamp(seeAt - vw / 2, 0, W - vw), z); }
  if (view.k > 0) { const q = view.k * view.k * (3 - 2 * view.k); cam = mix(cam, clamp(view.x - vw / 2, 0, W - vw), q); }
  const zz = Math.max(1, view.z) * (calm ? 1 : 1 + 0.085 * clamp(lean) * clamp(lean) * (3 - 2 * clamp(lean))), moved = Math.abs(zz - zoom) > 1e-5; zoom = zz; if (moved && bub) place(true);
  if (!calm) cam = clamp(cam + Math.sin(clock * 0.35) * 3 * (mode === 'idle' && !view.user ? 1 : 0), 0, W - vw); frame(); bars(now);
}
document.addEventListener('visibilitychange', () => { if (document.hidden) return; barsAt = 0; if (paperDay() !== opened && mode === 'idle' && !delivering) location.reload(); else { if (fest && mode === 'idle' && painted() !== hung) repaint(); refresh(newSky); } });
// a page left open notices midnight and 6 o'clock by itself
setInterval(() => { if (document.hidden || mode !== 'idle' || delivering || document.querySelector('.veil:not([hidden])')) return; if (paperDay() !== opened) location.reload(); else if (shut() !== waiting) home(); }, 15e3);
setInterval(() => { if (!document.hidden) refresh(newSky); }, 10 * 60e3);
addEventListener('resize', () => { closeRiver(); size(); });
for (const c of [cv, back, shade, bank, glim]) c.addEventListener('contextrestored', wipe);
await new Promise(r => { requestAnimationFrame(() => setTimeout(r)); setTimeout(r, 400); }); // let the loader appear before the painting starts
if (finished()) rest();
soundIcon(); size(); light(); home(); { const g = grievance(); if (g) protest(g); } refresh(newSky); requestAnimationFrame(loop);
requestAnimationFrame(() => requestAnimationFrame(() => { document.body.classList.remove('loading'); setTimeout(() => $('loader').remove(), 600); }));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
if (new URLSearchParams(location.search).has('ghat') && day >= GHAT_FROM) { const w = setInterval(() => { if (!idle()) return; clearInterval(w); openRiver(); }, 200); } // a preview
