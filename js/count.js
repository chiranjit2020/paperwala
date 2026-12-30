// Counts how many people play, and how far they get. No names, no cookies, no player id.
// To switch it on: make a free account at https://www.goatcounter.com and put its code below.
// For the code "paperwala" the numbers are at https://paperwala.goatcounter.com
export const COUNTER = 'paperwala';

const OFF = 'paperwala.nocount'; // set by the button on privacy.html
const q = new URLSearchParams(location.search), preview = ['day', 'time', 'weather', 'pets', 'town', 'ads', 'missed', 'puzzle', 'newyear', 'clay', 'bag', 'ghat'].some(k => q.has(k));
export function allowed() {
  if (!COUNTER || preview || location.protocol !== 'https:' || navigator.webdriver || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return false;
  try { return !localStorage.getItem(OFF); } catch { return false; }
}
// ns: do not group visits, so a whole class on one school Wi-Fi is not counted as one player.
// Only the event's name is sent, never anything about the player. If it fails, the game does not notice.
export function count(name) {
  if (!allowed()) return;
  const p = new URLSearchParams({ p: name, e: 'true', ns: 'true', rnd: Math.random().toString(36).slice(2, 8) });
  try { fetch(`https://${COUNTER}.goatcounter.com/count?${p}`, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', keepalive: true }).catch(() => {}); } catch {}
}
// Which names to send. save.seen is the last date this device was counted, so one player is one a day.
export function opened(save, today) {
  if (save.seen === today) return false; if (!save.seen && !save.done) count('new-player'); count('played-today'); save.seen = today; return true;
}
export const finishedDay = d => count(d <= 30 ? `finished-day-${String(d).padStart(2, '0')}` : d % 10 ? 'finished-later-day' : `finished-day-${d}`);
