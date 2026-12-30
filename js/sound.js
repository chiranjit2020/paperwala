// The bells, doors and rain are synthesised. The animals are real recordings, in sounds/ (credits on about.html).
let ac, rainGain, on = true; const live = new Set(); // recordings playing now
export const audio = { get on() { return on; }, set on(v) { on = v; if (!v) for (const s of live) s.stop(); } };
const allowed = () => ac?.state === 'running' || (navigator.userActivation?.hasBeenActive ?? true); // before the first tap, browsers would only queue the sounds up
function ready() { if (!ac) { ac = new AudioContext(); load(); } if (ac.state === 'suspended') ac.resume(); return ac; }
// Every clip is fetched once, after the first tap. Until it is here, or if it never comes, the old synthesised voice is used.
const CLIPS = { cat: 3, dog: 2, owl: 2, fox: 2, cricket: 2, cow: 1, goat: 3 }, clips = {};
const BEDS = { bajar: 15, chat: 13, night: 20, picnic: 38.01 }, LATER = { picnic: 1 }, beds = {}; // long recordings that go round and round, and how many seconds each round lasts
const loadBed = k => fetch(`sounds/${k}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).then(b => { clips[k] = b; }).catch(() => {});
function load() {
  for (const k in BEDS) if (!LATER[k]) loadBed(k); // the picnic song is fetched only when there is a picnic
  for (const [k, n] of Object.entries(CLIPS)) for (let i = 1; i <= n; i++) fetch(`sounds/${k}-${i}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).then(b => { clips[`${k}-${i}`] = b; }).catch(() => {});
}
function clip(name, vol, rate = 1) { // true if it could be played
  if (!on || !allowed()) return true;
  try {
    ready(); const b = clips[name]; if (!b) return false;
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(ac.destination);
    live.add(s); s.onended = () => live.delete(s); s.start(); return true;
  } catch { return false; }
}
// The murmur of the bajar, people chatting, crickets after dark. v: how loud it should be now.
export function bed(name, v) {
  if (!ac) return; if (!on) v = 0; let b = beds[name];
  if (!b) { if (v >= 0.003 && LATER[name]) { LATER[name] = 0; loadBed(name); } if (v < 0.003 || !clips[name]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = clips[name]; s.loop = true; s.loopStart = 0.2; s.loopEnd = 0.2 + BEDS[name]; g.gain.value = 0; s.connect(g).connect(ac.destination); s.start(0, 0.2 + (name === 'picnic' ? 0 : Math.random() * (BEDS[name] - 1))); b = beds[name] = { g, v: 0 }; }
  if (Math.abs(b.v - v) > 0.002 || (!v && b.v)) { b.v = v; b.g.gain.setTargetAtTime(v, ac.currentTime, v ? 0.9 : 0.25); }
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : on && ac.resume(); }); // silent while the page is out of sight
export const hears = name => !!beds[name]?.v;
// Sound starts by itself where the browser allows it. Everywhere else the first touch or key wakes it, whatever was touched.
export function wake() {
  const signs = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'], go = () => { if (!on) return; try { ready(); } catch {} }, stop = () => { if (ac?.state === 'running') signs.forEach(e => removeEventListener(e, go, true)); };
  signs.forEach(e => addEventListener(e, go, true)); go(); ac?.addEventListener('statechange', stop); stop();
}
// a soft, wordless voice. k: pitch
export function hum(k, words) {
  const n = Math.min(13, Math.max(3, Math.round(words * 1.3))); let d = 0.05;
  for (let i = 0; i < n; i++) { const f = k * (1 + Math.sin(i * 1.7) * 0.09 + (Math.random() - 0.5) * 0.08 - i / n * 0.1), l = 0.09 + Math.random() * 0.07; tone(f, l + 0.05, 0.034, d, 'triangle', f * (i % 3 ? 0.95 : 1.07)); tone(f * 3.1, l, 0.006, d, 'sine', f * 2.7); d += l + 0.03 + (i % 5 === 4 ? 0.13 : 0); }
}
const any = n => 1 + Math.floor(Math.random() * n), near = (k, w = 0.06) => k + (Math.random() - 0.5) * w; // no two calls are quite the same
export function tone(f, len = 0.5, vol = 0.07, delay = 0, type = 'sine', to = f) {
  if (!audio.on || !allowed()) return;
  try {
    ready(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch {}
}
export const bell = () => [0, 0.13].forEach(d => { tone(2093, 0.8, 0.045, d); tone(3520, 0.45, 0.018, d); });
export const thud = () => tone(150, 0.16, 0.16, 0, 'triangle', 80);
export const bleat = () => clip(`goat-${any(3)}`, 0.2, near(1.04)) || [0, 0.09, 0.18, 0.27].forEach(d => tone(430, 0.11, 0.035, d, 'sawtooth', 380));
export const bark = (k = 1) => clip(`dog-${any(2)}`, 0.22, near(k)) || [0, 0.2].forEach(d => tone(310, 0.12, 0.06, d, 'square', 170));
export const meow = () => { if (clip(`cat-${any(3)}`, 0.2, near(1.04))) return; tone(620, 0.22, 0.035, 0, 'triangle', 880); tone(880, 0.35, 0.03, 0.2, 'triangle', 520); };
// the paper leaves his hand, and lands: a little whoop, then pip-pop
export const whoop = () => { tone(392, 0.24, 0.045, 0, 'sine', 988); tone(784, 0.16, 0.012, 0.05, 'triangle', 1568); };
export const pip = () => { tone(784, 0.13, 0.06, 0, 'sine', 659); tone(1175, 0.22, 0.045, 0.09, 'sine', 1047); };
// k: 1 a cow, higher for the calf, lower for the buffalo
export const moo = (k = 1) => { if (clip('cow-1', 0.24, near(k > 1 ? 1.35 : k))) return; tone(150 * k, 1.1, 0.05, 0, 'triangle', 118 * k); tone(300 * k, 0.9, 0.018, 0.04, 'sawtooth', 236 * k); };
export const peep = () => [0, 0.17].forEach(d => { tone(740, 0.12, 0.035, d, 'triangle'); tone(932, 0.12, 0.022, d, 'triangle'); });
export const boom = k => { noise(0.5, 0.05 * k, 420); tone(95, 0.5, 0.07 * k, 0, 'sine', 48); noise(0.9, 0.012 * k, 5200); }; // a firework, far away
export const crackle = () => { for (let i = 0; i < 9; i++) setTimeout(() => noise(0.04 + Math.random() * 0.05, 0.02 + Math.random() * 0.03, 1400 + Math.random() * 2600), i * 130 + Math.random() * 160); }; // a wood fire
export const giggle = () => [0, 0.1, 0.2, 0.31].forEach((d, i) => tone(720 - i * 40 + Math.random() * 90, 0.11, 0.03, d, 'triangle', 880 - i * 50));
export const kring = () => { for (let i = 0; i < 5; i++) { tone(2100, 0.14, 0.02, i * 0.07); tone(2650, 0.1, 0.012, i * 0.07 + 0.02); } };
export const caw = n => { for (let i = 0; i < n; i++) { const d = i * 0.27 + Math.random() * 0.05; tone(560, 0.17, 0.022, d, 'sawtooth', 430); tone(840, 0.15, 0.01, d, 'triangle', 640); } };
// hukka-hua: what a Bengali fox says, and then what all the others say
let cried = -1e9; // foxes are heard at most once a minute, whatever asks for them
export const howl = (n = 3, k = 1) => { if (!on || !allowed() || performance.now() - cried < 6e4) return; cried = performance.now(); if (clip(n > 1 ? 'fox-2' : 'fox-1', n > 1 ? 0.2 : 0.22, k)) return; for (let i = 0; i < n; i++) { const d = i * 0.62 + Math.random() * 0.15, f = k * (430 + (i * 71) % 160), v = i ? 0.014 : 0.026; tone(f, 0.12, v, d, 'triangle', f * 1.1); tone(f * 1.1, 0.1, v, d + 0.15, 'triangle', f); tone(f, 0.55, v, d + 0.3, 'triangle', f * 1.75); tone(f * 1.75, 0.7, v, d + 0.78, 'triangle', f * 1.1); } };
export const hoot = () => clip(`owl-${any(2)}`, 0.2) || [0, 0.42, 0.62].forEach((d, i) => tone(330, i ? 0.22 : 0.34, 0.04, d, 'sine', 285));
export const whistle = (k = 1) => [523, 622, 740].forEach(f => { tone(f, 0.5, 0.012 * k, 0, 'triangle'); tone(f, 1.5, 0.012 * k, 0.6, 'triangle', f * 0.97); });
export const plop = () => tone(320, 0.2, 0.09, 0, 'sine', 760);
export const rustle = () => noise(0.5, 0.035, 2600);
export const pour = () => { noise(1.1, 0.03, 900); tone(420, 1.1, 0.018, 0, 'sine', 980); };
export const smash = () => { noise(0.18, 0.09, 3400); tone(900, 0.09, 0.05, 0.02, 'triangle', 300); };
export const knock = () => [0, 0.22, 0.44].forEach(d => tone(190, 0.1, 0.17, d, 'triangle', 110));
export const tap = () => tone(620, 0.08, 0.03);
function noise(len, vol, freq, loop) {
  if (!audio.on || !allowed()) return; ready();
  const b = ac.createBuffer(1, ac.sampleRate * len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; s.loop = !!loop; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 0.5;
  g.gain.setValueAtTime(vol, ac.currentTime); if (!loop) g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + len); s.connect(f).connect(g).connect(ac.destination); s.start(); return g;
}
export function rainSound(v) { // only starts after the first tap, as browsers require
  if (!ac) return; if (!rainGain && v > 0 && audio.on) rainGain = noise(3, 0.0001, 1500, true);
  rainGain?.gain.setTargetAtTime(audio.on ? v * 0.035 : 0, ac.currentTime, 0.6);
}
export function ambient(night, rain) {
  if (!ac || rain > 0.2) return;
  if (night) clip(`cricket-${any(2)}`, 0.05, near(1, 0.1)) || [0, 0.07, 0.14].forEach(d => tone(4300, 0.05, 0.006, d)); // crickets
  else { const f = 1900 + Math.random() * 1300; for (let i = 0; i < 2 + Math.random() * 3; i++) tone(f, 0.1, 0.009, i * 0.14, 'sine', f * 1.35); }
}
