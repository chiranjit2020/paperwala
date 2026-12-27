// Real clock + real weather. Defaults to Santiniketan; the player's own place is used only if they ask for it.
const q = new URLSearchParams(location.search), KEY = 'paperwala.weather', HOME = { lat: 23.7, lon: 87.7, mine: false };
const TYPES = {
  clear: { label: 'Clear', cloud: 0.05, rain: 0, fog: 0, wind: 0.25 }, cloudy: { label: 'Cloudy', cloud: 0.8, rain: 0, fog: 0, wind: 0.35 },
  fog: { label: 'Foggy', cloud: 0.5, rain: 0, fog: 1, wind: 0.1 }, rain: { label: 'Rain', cloud: 0.85, rain: 0.7, fog: 0.15, wind: 0.5 }, storm: { label: 'Thunderstorm', cloud: 1, rain: 1, fog: 0.1, wind: 0.9, storm: true },
  // only for previews
  hot: { label: 'Clear', cloud: 0.05, rain: 0, fog: 0, wind: 0.15, temp: 39 }, cold: { label: 'Clear', cloud: 0.1, rain: 0, fog: 0.1, wind: 0.15, temp: 8 }, rainbow: { label: 'Clear', cloud: 0.35, rain: 0, fog: 0, wind: 0.3, wetAt: Date.now() },
};
const base = { ...TYPES.clear, temp: null, sunrise: 6, sunset: 17.7, place: HOME };
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
export const sky = { ...base, ...(saved?.sky || {}) };
if (TYPES[q.get('weather')]) Object.assign(sky, { storm: false, temp: null, wetAt: 0 }, TYPES[q.get('weather')]);

// Preview any moment with ?time=19.5&weather=rain
export function hour() {
  const t = parseFloat(q.get('time')); if (t >= 0 && t < 24) return t;
  const d = new Date(); return d.getHours() + d.getMinutes() / 60;
}
const type = c => (c >= 95 ? 'storm' : c === 45 || c === 48 ? 'fog' : (c >= 51 && c <= 67) || (c >= 80 && c <= 82) ? 'rain' : c >= 3 ? 'cloudy' : 'clear');
const clock = s => { const [h, m] = s.slice(11, 16).split(':'); return +h + m / 60; };

export async function refresh(onChange, force) {
  if (q.get('weather') || (!force && saved && Date.now() - saved.at < 30 * 60e3)) return;
  const p = sky.place || HOME;
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.lat}&longitude=${p.lon}&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m&daily=sunrise,sunset&timezone=auto&forecast_days=1`, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return;
    const { current: c, daily: d } = await r.json(), k = TYPES[type(c.weather_code)], wetAt = k.rain ? 0 : sky.rain && saved && Date.now() - saved.at < 90 * 60e3 ? Date.now() : sky.wetAt || 0;
    Object.assign(sky, { storm: false }, k, { wetAt,  temp: Math.round(c.temperature_2m), wind: Math.max(0.12, Math.min(1, c.wind_speed_10m / 35)), sunrise: clock(d.sunrise[0]), sunset: clock(d.sunset[0]), place: p });
    sky.cloud = Math.max(k.rain || k.fog ? k.cloud : 0, c.cloud_cover / 100); if (k.rain) sky.rain = Math.min(1, 0.4 + c.precipitation / 6);
    saved = { at: Date.now(), sky: { ...sky } }; localStorage.setItem(KEY, JSON.stringify(saved)); onChange();
  } catch {} // offline: keep the last known sky
}
export function useMyPlace(onChange, onFail) {
  if (!navigator.geolocation) return onFail();
  // one decimal place is about 10 km: enough for weather, not enough to find anyone
  navigator.geolocation.getCurrentPosition(g => { sky.place = { lat: +g.coords.latitude.toFixed(1), lon: +g.coords.longitude.toFixed(1), mine: true }; refresh(onChange, true); }, onFail, { timeout: 10000, maximumAge: 36e5 });
}
