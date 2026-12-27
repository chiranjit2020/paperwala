// All sound is synthesised, so there are no audio files.
let ac, rainGain; export const audio = { on: true };
const allowed = () => navigator.userActivation?.hasBeenActive ?? true; // before the first tap, browsers would only queue the sounds up
function ready() { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); return ac; }
export function tone(f, len = 0.5, vol = 0.07, delay = 0, type = 'sine', to = f) {
  if (!audio.on || (!ac && !allowed())) return;
  try {
    ready(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + delay;
    o.type = type; o.frequency.setValueAtTime(f, t); if (to !== f) o.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch {}
}
export const bell = () => [0, 0.13].forEach(d => { tone(2093, 0.8, 0.045, d); tone(3520, 0.45, 0.018, d); });
export const thud = () => tone(150, 0.16, 0.16, 0, 'triangle', 80);
export const bleat = () => [0, 0.09, 0.18, 0.27].forEach(d => tone(430, 0.11, 0.035, d, 'sawtooth', 380));
export const bark = () => [0, 0.2].forEach(d => tone(310, 0.12, 0.06, d, 'square', 170));
export const meow = () => { tone(620, 0.22, 0.035, 0, 'triangle', 880); tone(880, 0.35, 0.03, 0.2, 'triangle', 520); };
// the paper leaves his hand, and lands: a little whoop, then pip-pop
export const whoop = () => { tone(392, 0.24, 0.045, 0, 'sine', 988); tone(784, 0.16, 0.012, 0.05, 'triangle', 1568); };
export const pip = () => { tone(784, 0.13, 0.06, 0, 'sine', 659); tone(1175, 0.22, 0.045, 0.09, 'sine', 1047); };
export const moo = (k = 1) => { tone(150 * k, 1.1, 0.05, 0, 'triangle', 118 * k); tone(300 * k, 0.9, 0.018, 0.04, 'sawtooth', 236 * k); };
export const kring = () => { for (let i = 0; i < 5; i++) { tone(2100, 0.14, 0.02, i * 0.07); tone(2650, 0.1, 0.012, i * 0.07 + 0.02); } };
export const caw = n => { for (let i = 0; i < n; i++) { const d = i * 0.27 + Math.random() * 0.05; tone(560, 0.17, 0.022, d, 'sawtooth', 430); tone(840, 0.15, 0.01, d, 'triangle', 640); } };
// hukka-hua: what a Bengali fox says, and then what all the others say
export const howl = (n = 3, k = 1) => { for (let i = 0; i < n; i++) { const d = i * 0.62 + Math.random() * 0.15, f = k * (430 + (i * 71) % 160), v = i ? 0.014 : 0.026; tone(f, 0.12, v, d, 'triangle', f * 1.1); tone(f * 1.1, 0.1, v, d + 0.15, 'triangle', f); tone(f, 0.55, v, d + 0.3, 'triangle', f * 1.75); tone(f * 1.75, 0.7, v, d + 0.78, 'triangle', f * 1.1); } };
export const hoot = () => [0, 0.42, 0.62].forEach((d, i) => tone(330, i ? 0.22 : 0.34, 0.04, d, 'sine', 285));
export const whistle = (k = 1) => [523, 622, 740].forEach(f => { tone(f, 0.5, 0.012 * k, 0, 'triangle'); tone(f, 1.5, 0.012 * k, 0.6, 'triangle', f * 0.97); });
export const plop = () => tone(320, 0.2, 0.09, 0, 'sine', 760);
export const rustle = () => noise(0.5, 0.035, 2600);
export const pour = () => { noise(1.1, 0.03, 900); tone(420, 1.1, 0.018, 0, 'sine', 980); };
export const smash = () => { noise(0.18, 0.09, 3400); tone(900, 0.09, 0.05, 0.02, 'triangle', 300); };
export const knock = () => [0, 0.22, 0.44].forEach(d => tone(190, 0.1, 0.17, d, 'triangle', 110));
export const tap = () => tone(620, 0.08, 0.03);
function noise(len, vol, freq, loop) {
  if (!audio.on || (!ac && !allowed())) return; ready();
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
  if (night) [0, 0.07, 0.14].forEach(d => tone(4300, 0.05, 0.006, d)); // crickets
  else { const f = 1900 + Math.random() * 1300; for (let i = 0; i < 2 + Math.random() * 3; i++) tone(f, 0.1, 0.009, i * 0.14, 'sine', f * 1.35); }
}
