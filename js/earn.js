// Everything about money lives here.
// 1. Get an AdSense account approved for H5 Games Ads.  2. Put your publisher id below.  Ads then switch on by themselves.
export const ADS = {
  client: '',        // for example 'ca-pub-1234567890123456'
  freeHints: 1,      // hints per puzzle before an ad is offered
  gapSeconds: 180,   // shortest time between two full-screen ads
};
// Players include school students, so every request is marked child-treated: no personalised ads. Do not remove.
const preview = new URLSearchParams(location.search).get('ads') === 'test'; // ?ads=test shows where ads will appear
let last = -1e9, hold = () => {}, free = () => {};
const push = o => (window.adsbygoogle = window.adsbygoogle || []).push(o), $ = id => document.getElementById(id);

export function setup(onPause, onResume) {
  hold = onPause; free = onResume; if (!ADS.client || preview) return;
  window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.requestNonPersonalizedAds = 1;
  const s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous'; s.dataset.tagForChildDirectedTreatment = '1'; s.dataset.tagForAgeTreatment = '1'; s.dataset.adFrequencyHint = ADS.gapSeconds + 's';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADS.client); document.head.append(s);
  push({ preloadAdBreaks: 'on', sound: 'off' });
}
function ask() { // the player always chooses to watch
  return new Promise(res => { $('offer').hidden = false; $('offer').focus(); const end = v => { $('offer').hidden = true; res(v); }; $('watch').onclick = () => end(true); $('nowatch').onclick = () => end(false); });
}
function mock(name) {
  return new Promise(res => { const d = document.createElement('div'); d.className = 'mockad'; d.innerHTML = '<p>Advertisement</p><b></b><span>Preview only. A real ad plays here.</span>'; d.querySelector('b').textContent = name; document.body.append(d); hold(); setTimeout(() => { d.remove(); free(); res(true); }, 2500); });
}
export async function requestHint(used) {
  if (used < ADS.freeHints) return true;
  if (preview) return (await ask()) && mock('Hint reward ad');
  if (!ADS.client || !window.adsbygoogle?.loaded) return true; // no ad available: never block the player
  return new Promise(res => {
    let offered = false;
    push({ type: 'reward', name: 'hint', beforeAd: hold, afterAd: free, beforeReward: async show => { offered = true; if (await ask()) show(); else res(false); }, adViewed: () => res(true), adDismissed: () => res(false), adBreakDone: () => { if (!offered) res(true); } });
  });
}
export async function between() { // full-screen ad at a natural pause
  const now = performance.now(); if (now - last < ADS.gapSeconds * 1000) return;
  if (preview) { last = now; await mock('Between-rounds ad'); return; }
  if (!ADS.client || !window.adsbygoogle?.loaded) return;
  await new Promise(res => {
    const bail = setTimeout(res, 2500); // if nothing answers, carry on
    push({ type: 'next', name: 'round-finished', beforeAd: () => { clearTimeout(bail); last = now; hold(); }, afterAd: free, adBreakDone: () => { clearTimeout(bail); res(); } });
  });
}
