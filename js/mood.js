// One living theme. There is no light mode or dark mode: the clock picks the colours, and the weather bends them.
import { sky, hour } from './weather.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const hex = v => '#' + v.map(x => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, '0')).join('');
export const blend = (a, b, k) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * k)); };
const lum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const readable = (c, on, min) => { for (let i = 0; i < 30 && contrast(c, on) < min; i++) c = blend(c, '#0c0814', 0.08); return c; };
export const CREAM = '#fff8ea';

// Ten moments of a day. sky: top to horizon. puff: clouds. tint: colour laid over the scene, its strength, how dark it is. ui: paper, ink, accent.
export const MOMENTS = {
  night: { sky: ['#3d4d78', '#566892', '#7c86a8', '#a197a8'], wet: ['#4b5b88', '#6a789c', '#36456e'], puff: '#7683ac', tint: ['#5a6aa4', 0.62, 1], ui: ['#ead5aa', '#2e2746', '#8c3350'] },
  predawn: { sky: ['#5a6796', '#8d8bb0', '#c79fae', '#eab09a'], wet: ['#a990b4', '#6f7ba6', '#e0a8a4'], puff: '#b7a0be', tint: ['#7f88ba', 0.46, 0.78], ui: ['#e2d6de', '#3a3150', '#8e3b5c'] },
  dawn: { sky: ['#8fb0c6', '#cfc6cf', '#f5c9ae', '#f79f78'], wet: ['#f9d2bc', '#ec9c94', '#a8bfd0'], puff: '#fad3c2', tint: ['#c9b0c4', 0.24, 0.45], ui: ['#fbe2d2', '#4c3038', '#b03d3a'] },
  morning: { sky: ['#8dc3d6', '#bfdcd8', '#f3e6c0', '#fbd38c'], wet: ['#fff0cc', '#a9d3da', '#fbdca4'], puff: '#fff3da', tint: ['#ffdca4', 0.2, 0.06], ui: ['#fcedcc', '#4a3526', '#a8452a'] },
  day: { sky: ['#8fc0d2', '#b4d6da', '#dfe9dc', '#f5e8c8'], wet: ['#f8f4e8', '#a4cdd8', '#fbf6ea'], puff: '#fdfaf0', tint: ['#ffffff', 0, 0], ui: ['#f8f2e4', '#4a3b32', '#a8432f'] },
  noon: { sky: ['#6fb4d2', '#9bcfdd', '#cfe8e4', '#eef0dc'], wet: ['#ffffff', '#8cc6dc', '#e4f4f0'], puff: '#ffffff', tint: ['#ffffff', 0, 0], ui: ['#f5f6e8', '#36403a', '#b0432a'] },
  amber: { sky: ['#8fb3c6', '#d9cfae', '#f8cf86', '#f8a85a'], wet: ['#ffe2a4', '#f4b274', '#b9c8c8'], puff: '#ffe0aa', tint: ['#ffc184', 0.32, 0.16], ui: ['#fce0ae', '#4d2f22', '#a33c1c'] },
  dusk: { sky: ['#6f75ac', '#bd86a8', '#f0906f', '#fbb75f'], wet: ['#ea7f78', '#f8c08e', '#8a78b0'], puff: '#f3a49a', tint: ['#ea9c86', 0.36, 0.5], ui: ['#f6d2c6', '#47284a', '#9c314b'] },
  blue: { sky: ['#46558e', '#6d73aa', '#a88fb6', '#d9a3a4'], wet: ['#8d83b6', '#5a699e', '#c897ae'], puff: '#9a8fbe', tint: ['#737cba', 0.52, 0.82], ui: ['#d8d6ea', '#2b2c52', '#7c3468'] },
};
// Skies the weather brings, laid over the hour's own sky.
export const WEATHERS = {
  grey: { sky: ['#93a1ac', '#aab4ba', '#c3c8c6', '#d6d2c6'], wet: ['#7f8d9a', '#c9cdcb', '#96a2ab'] },
  storm: { sky: ['#3f4a62', '#59667a', '#7c8a8a', '#b3ae8e'], wet: ['#343d56', '#6d7a86', '#4d566e'] },
  mist: { sky: ['#d3d8d8', '#dfe0da', '#e9e6dc', '#efe9dc'], wet: ['#f2f0e8', '#cfd6d6', '#ebe8de'] },
  heat: { sky: ['#a8c4c2', '#d8d8b4', '#f3dfa0', '#f8cc82'], wet: ['#fbeebc', '#e8d49a', '#fff2cc'] },
};
const WET = { cloud: [['#e6e8e2', '#3d4547', '#86493f'], 0.42], cold: [['#e2ebf0', '#2f3f4d', '#80405a'], 0.4], hot: [['#fdf0bc', '#53371a', '#b0440f'], 0.6], fog: [['#ebebe4', '#474e50', '#6c5852'], 0.62], rain: [['#d2dfde', '#23404a', '#1d6070'], 0.72], storm: [['#c6cbdb', '#25284a', '#4c3a7c'], 0.8] };

export function moment(h, r, z) {
  const K = [[-9, 'night'], [r - 1.6, 'night'], [r - 0.75, 'predawn'], [r, 'dawn'], [r + 1.1, 'morning'], [r + 2.8, 'day'], [(r + z) / 2, 'noon'], [z - 2.4, 'day'], [z - 0.9, 'amber'], [z, 'dusk'], [z + 0.55, 'blue'], [z + 1.25, 'night'], [40, 'night']];
  const i = K.findIndex(k => h < k[0]), a = K[i - 1], b = K[i]; return { a: a[1], b: b[1], k: clamp((h - a[0]) / (b[0] - a[0])) };
}
export const heat = s => s.temp == null ? 0 : clamp((s.temp - 32) / 6), chill = s => s.temp == null ? 0 : clamp((15 - s.temp) / 6);
// w: how much of each weather is in the air, 0 to 1.
export function palette({ a, b, k }, w) {
  let ui = MOMENTS[a].ui.map((c, i) => blend(c, MOMENTS[b].ui[i], k));
  for (const n in WET) { const v = clamp(w[n] || 0) * WET[n][1]; if (v > 0.01) ui = ui.map((c, i) => blend(c, WET[n][0][i], i === 2 ? 1 - (1 - v) ** 3 : v)); } // the accent turns early, so red never lingers as grey on its way to teal
  const [paper, i0, a0] = ui, deep = blend(paper, '#a8702c', 0.2), ink = readable(i0, deep, 7); let accent = readable(a0, deep, 4.6); accent = readable(accent, CREAM, 5);
  return { paper, ink, accent, deep, field: blend('#c6cf9c', paper, 0.42), glade: blend('#8fa766', a0, 0.12) };
}
let worn = '';
export function wear(p) { // true when the colours really changed
  const steps = Object.values(p).map(c => hex(rgb(c).map(v => Math.round(v / 3) * 3))).join(); if (steps === worn) return false; worn = steps;
  const st = document.documentElement.style, [r, g, b] = rgb(p.ink); for (const n of ['paper', 'ink', 'deep', 'field', 'glade']) st.setProperty('--' + n, p[n]);
  st.setProperty('--red', p.accent); st.setProperty('--veil', `rgba(${r},${g},${b},.36)`); st.setProperty('--hair', `rgba(${r},${g},${b},.3)`); return true;
}
// Words painted straight on the sky: pale or deep, whichever reads better there.
let pale = null;
export function over(back, p) {
  const light = blend(CREAM, p.paper, 0.2), dark = blend(p.ink, '#0c0814', 0.62), x = contrast(light, back), y = contrast(dark, back), next = pale === null ? x > y : pale ? x * 1.12 > y : x > y * 1.12;
  if (next === pale && over.was === light + dark) return; pale = next; over.was = light + dark; const st = document.documentElement.style; st.setProperty('--over', pale ? light : dark); st.setProperty('--halo', pale ? dark : light);
}
// The About and Privacy pages wear the same colours.
export function dressPage() {
  const go = () => { const p = palette(moment(hour(), sky.sunrise, sky.sunset), { cloud: sky.cloud, rain: sky.rain, fog: sky.fog, storm: sky.storm ? 1 : 0, hot: heat(sky), cold: chill(sky) }); wear(p); document.querySelector('meta[name=theme-color]').content = p.paper; };
  go(); setInterval(go, 60e3);
}
