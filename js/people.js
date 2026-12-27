// Painted puppets. Every limb is painted once as a small watercolor sprite, then posed each frame.
import { wash, ink, ell, curve, rect, rng, reseed, grain, SEASON, trace, PAPER } from './paint.js';

const Q = 3;
function part(w, h, ax, ay, fn) {
  const c = document.createElement('canvas'); c.width = w * Q; c.height = h * Q;
  const x = c.getContext('2d'); x.scale(Q, Q); x.translate(ax, ay); fn(x); grain(x, c.width, c.height);
  return { c, w, h, ax, ay };
}
function put(c, p, x, y, rot = 0, sx = 1, sy = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.drawImage(p.c, -p.ax, -p.ay, p.w, p.h); c.restore();
}
const soft = { amt: 0.03, depth: 2, blooms: 2, rim: 0.5, a: 0.82 };
const limb = (len, w0, w1, col) => part(len + 16, 24, 8, 12, x => wash(x, [[-3, -w0 / 2], [len * 0.45, -w0 * 0.56], [len + 2, -w1 / 2], [len + 3, w1 / 2], [len * 0.45, w0 * 0.5], [-3, w0 / 2]], col, soft));

// Head in profile, facing right. The neck is the origin.
const FACE = [[-6, 7], [-8, -5], [-11, -15], [-7, -25], [3, -28], [10, -23], [11.5, -17], [15.4, -11.2], [12.8, -9.2], [13.4, -6.5], [11.8, -4.6], [10, 0], [4, 1.5], [4, 7]];
function head(skin, dress) {
  return part(48, 58, 22, 42, x => {
    wash(x, FACE, skin, soft);
    wash(x, ell(7, -7, 4, 3, 8), '#c9604a', { a: 0.28, under: false, rim: 0, blooms: 0, depth: 1 });
    dress(x);
  });
}
const ear = (x, skin) => { wash(x, ell(-2.5, -12, 2.8, 4, 8), skin, { ...soft, blooms: 0 }); };
const hair = (x, col) => wash(x, [[10, -23], [4, -21], [0, -16], [-3, -17], [-6, -8], [-10, -5], [-14, -16], [-10, -28], [0, -33], [9, -30]], col, { ...soft, a: 0.92 });

let P = null;
export function buildPeople() {
  reseed(314);
  const skin = '#96613f', skinB = '#84543a', cold = SEASON === 'winter';
  const lungi = document.createElement('canvas'); lungi.width = lungi.height = 36;
  const l = lungi.getContext('2d'); l.fillStyle = '#6d8eab'; l.fillRect(0, 0, 36, 36);
  for (const [k, w, a] of [[3, 5, 0.32], [15, 2, 0.5], [22, 7, 0.2]]) { l.fillStyle = `rgba(38,62,96,${a})`; l.fillRect(k, 0, w, 36); l.fillRect(0, k, 36, w); }
  l.fillStyle = 'rgba(250,240,220,.5)'; l.fillRect(30, 0, 1.5, 36); l.fillRect(0, 30, 36, 1.5); grain(l, 36, 36);
  P = {
    lungi,
    head: head(skin, x => {
      if (cold) { // the monkey cap: no Bengal winter without one
        wash(x, [[8, -28], [3.5, -22], [1.5, -13], [3, -4], [8.5, 2.5], [8, 10], [-9, 10], [-12, 0], [-14, -13], [-11, -25], [-2, -32]], '#8e3b46', { ...soft, a: 0.9, blooms: 4 });
        for (let i = 0; i < 6; i++) ink(x, curve([-12 + i, -22 + i * 5], [-5, -24 + i * 5.4], [2, -20 + i * 5], 4), 0.8, 0.35, '#f0c8b8');
        wash(x, [[8.5, -28.5], [3, -23], [0, -26], [-1, -33]], '#d9a23e', { ...soft, blooms: 0 });
        wash(x, ell(-5, -34, 4.4, 4.2, 9), '#d9a23e', { ...soft, amt: 0.2 });
      } else { hair(x, '#2f2624'); wash(x, [[9, -30], [15, -28], [10, -23], [4, -24]], '#2f2624', { ...soft, blooms: 0 }); ear(x, skin); }
    }),
    torso: part(62, 70, 20, 58, x => {
      wash(x, [[-11, 5], [-10, -13], [-5, -31], [7, -45], [17, -47], [25, -42], [25, -31], [18, -12], [12, 5]], cold ? '#d59b38' : '#f1e6cf', { ...soft, blooms: 5 });
      if (cold) { for (let i = 0; i < 5; i++) ink(x, curve([-10 + i * 2.4, -4 - i * 8], [4 + i * 2, 0 - i * 8], [15 + i * 2.2, -5 - i * 8], 5), 1.1, 0.35, '#8c4b1f'); ink(x, [[-11, 3], [12, 3]], 3, 0.5, '#8c4b1f'); }
      else for (let i = 0; i < 3; i++) ink(x, [[20 - i * 3, -36 + i * 10], [21 - i * 3, -35 + i * 10]], 1.8, 0.7);
    }),
    sleeve: limb(24, 11, 9.5, '#f3ead6'), sleeveB: limb(24, 10, 9, '#d9ccb4'),
    fore: limb(26, 7.5, 6, skin), foreB: limb(26, 7, 5.5, skinB),
    thigh: limb(35, 13, 9.5, skin), shin: limb(35, 9, 6.5, skin), thighB: limb(35, 12, 9, skinB), shinB: limb(35, 8.5, 6, skinB),
    shoe: part(26, 14, 8, 7, x => { wash(x, [[-5, -4], [3, -4], [12, 0], [12, 3.5], [-5, 3.5]], '#6b3d2a', soft); }),
    hand: part(14, 14, 7, 7, x => wash(x, ell(0, 0, 4.2, 3.8, 9), skin, soft)),
    scarf: part(30, 22, 12, 12, x => { wash(x, [[-9, -5], [8, -7], [12, 0], [9, 5], [-8, 6], [-11, 0]], '#c8402f', { ...soft, a: 0.9 }); for (let i = 0; i < 4; i++) ink(x, [[-7 + i * 5, -5], [-8 + i * 5, 5]], 1.1, 0.6, '#f7dfc4'); }),
    wheel: part(64, 64, 32, 32, x => {
      x.lineWidth = 0.8; x.strokeStyle = 'rgba(70,64,62,.6)';
      for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; x.beginPath(); x.moveTo(Math.cos(a + 0.5) * 3, Math.sin(a + 0.5) * 3); x.lineTo(Math.cos(a) * 27, Math.sin(a) * 27); x.stroke(); }
      for (const [r, w, a, k] of [[28, 3.6, 0.85, '#3b3636'], [26, 1.3, 0.8, '#b9b2a4'], [28.8, 1.4, 0.4, '#1f1c1f']]) { x.globalAlpha = a; x.lineWidth = w; x.strokeStyle = k; trace(x, ell(0, 0, r, r, 40)); x.stroke(); }
      x.globalAlpha = 1; wash(x, ell(0, 0, 3.6, 3.6, 8), '#5a5552', soft);
      x.fillStyle = '#c8402f'; x.fillRect(14, -1.6, 5, 3.2); // reflector, so you can see it turn
    }),
    paper: part(48, 14, 24, 7, x => { wash(x, rect(-19, -3, 38, 6), '#f0e7d2', soft); ink(x, [[-17, 0], [16, 0.4]], 0.8, 0.45); ink(x, curve([19, -3], [22, 0], [19, 3], 4), 1, 0.5); }),
    bag: part(44, 40, 22, 6, x => { wash(x, [[-15, 0], [15, 0], [17, 24], [10, 30], [-12, 30], [-17, 24]], '#b98d55', { ...soft, blooms: 4 }); ink(x, curve([-15, 6], [0, 16], [15, 6], 6), 1.2, 0.5); ink(x, [[-3, 12], [3, 12]], 2, 0.7, '#c8402f'); }),
    folk: folk(),
  };
}

function folk() {
  const arm = (a, b) => ({ up: limb(22, 10, 8, a), fo: limb(22, 6.5, 5, b) });
  const body = fn => part(110, 130, 55, 122, fn);
  const feet = (x, k = '#6b4a38') => { for (const q of [-8, 6]) wash(x, [[q - 4, -5], [q + 4, -5], [q + 10, -1], [q + 9, 1], [q - 4, 1]], k, soft); };
  return [
    { // Mastermoshai: dhoti, shawl, stick
      body: body(x => {
        feet(x); wash(x, [[-15, -56], [14, -56], [17, -6], [4, -4], [1, -30], [-3, -4], [-17, -6]], '#f3ecdc', { ...soft, blooms: 5 });
        for (let i = 0; i < 5; i++) ink(x, curve([-10 + i * 5, -52], [-13 + i * 6, -30], [-11 + i * 6, -8], 5), 0.9, 0.3);
        wash(x, [[-14, -48], [-16, -78], [-9, -96], [9, -97], [15, -80], [15, -48]], '#e4d3b0', { ...soft, blooms: 4 });
        wash(x, [[-17, -62], [-16, -88], [-6, -99], [8, -98], [10, -90], [-4, -74], [-6, -46], [-15, -44]], '#8a5444', { ...soft, blooms: 4 });
        for (let i = 0; i < 4; i++) ink(x, [[-15 + i * 2.6, -45], [-15 + i * 2.6, -39]], 1, 0.7, '#8a5444');
      }), head: head('#b07d58', x => { hair(x, '#ece6da'); ear(x, '#b07d58'); wash(x, [[12, -8.5], [14.5, -6], [7, -5.6], [6.5, -8]], '#ece6da', { ...soft, blooms: 0 }); x.strokeStyle = '#3d302b'; x.lineWidth = 1.3; x.beginPath(); x.arc(9, -15, 3.8, 0, 7); x.moveTo(5, -15.4); x.lineTo(-2, -14.5); x.stroke(); }),
      arm: arm('#e4d3b0', '#b07d58'), hy: -96, prop: 'stick', rest: [23, -56],
    },
    { // Dr. Sen: ironed shirt, stethoscope, bag
      body: body(x => {
        feet(x, '#3b3433'); wash(x, [[-13, -54], [13, -54], [14, -5], [3, -5], [0, -40], [-3, -5], [-14, -5]], '#6f6a72', { ...soft, blooms: 4 });
        wash(x, [[-15, -50], [-16, -80], [-9, -97], [9, -98], [16, -80], [15, -50]], '#a9c6cf', { ...soft, blooms: 5 });
        ink(x, [[8, -95], [10, -52]], 1.2, 0.4); ink(x, [[-15, -51], [15, -51]], 3, 0.7, '#5b3a2a');
        ink(x, curve([-5, -97], [12, -70], [13, -76], 8), 1.8, 0.85, '#3b3433'); wash(x, ell(13, -73, 3.4, 3.4, 8), '#8f8a86', soft);
        wash(x, [[-34, -44], [-15, -44], [-13, -24], [-36, -24]], '#6b3d2a', soft); ink(x, curve([-30, -44], [-25, -54], [-19, -44], 6), 1.8, 0.8);
      }), head: head('#a87350', x => { hair(x, '#4a403d'); ear(x, '#a87350'); wash(x, [[13, -8.6], [14.6, -7], [7.5, -6.4], [8, -8.6]], '#4a403d', { ...soft, blooms: 0 }); }),
      arm: arm('#a9c6cf', '#a87350'), hy: -97, rest: [18, -60],
    },
    { // Haru-da: vest, belly, gamcha, kettle
      body: body(x => {
        feet(x); wash(x, [[-17, -54], [17, -54], [18, -8], [-18, -8]], '#6f9170', { ...soft, blooms: 5 });
        for (let i = 0; i < 6; i++) ink(x, [[-15 + i * 6, -52], [-16 + i * 6.4, -9]], 1.6, 0.3, '#2f4f3a'); for (let i = 0; i < 4; i++) ink(x, [[-17, -46 + i * 11], [17, -46 + i * 11]], 1.6, 0.3, '#2f4f3a');
        wash(x, ell(-1, -82, 16, 14, 12), '#8d5a3e', soft); wash(x, [[-15, -48], [-17, -72], [-8, -94], [-2, -86], [5, -94], [12, -84], [21, -66], [17, -48]], '#f5efe2', { ...soft, blooms: 4 });
        wash(x, [[-12, -97], [-3, -96], [-6, -66], [-15, -66]], '#c8402f', soft); for (let i = 0; i < 4; i++) ink(x, [[-13, -90 + i * 7], [-5, -89 + i * 7]], 1.1, 0.6, '#f7dfc4');
      }), head: head('#8d5a3e', x => { hair(x, '#2f2624'); ear(x, '#8d5a3e'); wash(x, [[13, -9], [16, -6], [12, -6.4], [6.5, -5], [7.5, -8.8]], '#2f2624', { ...soft, blooms: 0 }); }),
      arm: arm('#8d5a3e', '#8d5a3e'), hy: -95, prop: 'kettle', rest: [25, -66],
    },
    { // Mashima: white sari, red border
      body: body(x => {
        feet(x); wash(x, [[-13, -58], [12, -58], [19, -4], [-19, -4]], '#f6efe2', { ...soft, blooms: 6 });
        wash(x, [[-20, -10], [19.5, -10], [20, -3], [-20, -3]], '#c23b30', soft);
        for (let i = 0; i < 4; i++) ink(x, curve([-2 + i * 3, -56], [-2 + i * 5, -34], [-4 + i * 6, -11], 5), 0.9, 0.3);
        wash(x, [[-13, -52], [-15, -78], [-8, -94], [8, -95], [14, -80], [13, -52]], '#c23b30', soft);
        wash(x, [[-20, -40], [-17, -84], [-7, -99], [5, -97], [15, -66], [15, -54], [-2, -72], [-7, -38]], '#f6efe2', { ...soft, blooms: 4 });
        ink(x, curve([4, -96], [8, -78], [15, -60], 6), 3, 0.85, '#c23b30'); ink(x, [[-20, -40], [-7, -38]], 3.4, 0.85, '#c23b30');
      }), head: head('#b98660', x => {
        wash(x, [[9, -24], [3, -20], [0, -12], [-9, -6], [-13, -18], [-7, -29], [4, -31]], '#8d8580', soft);
        wash(x, [[5, -30], [-1, -20], [-3, -9], [-1, 9], [-14, 11], [-17, -8], [-15, -25], [-5, -35]], '#f6efe2', { ...soft, blooms: 3 });
        ink(x, curve([5, -30], [-5, -14], [-1, 9], 7), 2.4, 0.9, '#c23b30'); x.fillStyle = '#c8281f'; x.beginPath(); x.arc(9.6, -20.5, 1.7, 0, 7); x.fill();
      }), arm: arm('#c23b30', '#b98660'), hy: -96, rest: [19, -62],
    },
  ];
}

/* ---------- posing ---------- */
const mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), v2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
function keys(t, list) {
  for (let i = 1; i < list.length; i++) if (t <= list[i][0]) return v2(list[i - 1][1], list[i][1], ease((t - list[i - 1][0]) / (list[i][0] - list[i - 1][0])));
  return list.at(-1)[1];
}
function bend(a, b, l1, l2, dir) { // two-bone reach
  const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, l1 + l2 - 0.2), t = Math.atan2(dy, dx);
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * dir, m = [a[0] + Math.cos(t + k) * l1, a[1] + Math.sin(t + k) * l1];
  return { m, a1: t + k, a2: Math.atan2(a[1] + Math.sin(t) * d - m[1], a[0] + Math.cos(t) * d - m[0]), end: [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d] };
}
function face(c, x, y, rot, { blink, mouth, sx = 1 }) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, 1); c.fillStyle = c.strokeStyle = '#2b1f1c'; c.lineCap = 'round';
  c.lineWidth = 1.3; c.beginPath();
  if (blink) { c.moveTo(7.4, -14.6); c.lineTo(10.6, -14.4); c.stroke(); } else { c.ellipse(9, -14.8, 1.25, 1.75, 0, 0, 7); c.fill(); }
  c.lineWidth = 1.2; c.beginPath(); c.moveTo(6.4, -19); c.quadraticCurveTo(9, -20.4, 11, -18.8); c.stroke();
  c.beginPath();
  if (mouth > 0.15) { c.ellipse(10, -4.8, 1.9, 0.6 + mouth * 1.7, 0.1, 0, 7); c.fillStyle = '#5d211c'; c.fill(); } else { c.moveTo(7.6, -4.6); c.quadraticCurveTo(9.6, -2.4, 12, -5.2); c.stroke(); }
  c.restore();
}
const line = (c, p, w, col) => { trace(c, p, false); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
const tube = (c, p, w, col, hi) => { line(c, p, w + 1.1, 'rgba(24,42,42,.75)'); line(c, p, w, col); line(c, p.map(([x, y]) => [x + 0.5, y - 0.6]), w * 0.28, hi); };

// a: { roll, pedal, move 0-1, stop 0-1, toss 0-1, ring 0-1, wave 0-1, look, blink, papers, wind }
export function rider(c, x, y, a, t) {
  c.save(); c.translate(x, y); c.scale(1.2, 1.2); c.lineCap = c.lineJoin = 'round';
  c.fillStyle = 'rgba(66,44,70,.24)'; c.beginPath(); c.ellipse(-12, 1, 80, 5.5, 0, 0, 7); c.fill();
  const st = ease(a.stop), breath = Math.sin(t * 2.1) * (1 - a.move) * 0.7, bob = Math.sin(a.pedal * 2) * 1.3 * a.move;
  const shake = a.ring > 0 ? Math.sin(a.ring * 40) * a.ring * 0.03 : 0;
  c.rotate(-0.035 * st + shake * 0.4); c.translate(0, a.move * Math.sin(x / 13) * 0.5);
  const cr = [0, -28], hip = [mix(-15, -5, st), mix(-81, -73, st) + bob * 0.5], fs = s => [cr[0] + Math.cos(a.pedal + s) * 11, cr[1] + Math.sin(a.pedal + s) * 11];
  const tilt = mix(0.04, -0.3, st) + Math.sin(a.pedal * 2) * 0.018 * a.move + (a.toss > 0 ? Math.sin(a.toss * Math.PI * 2) * -0.16 : 0);
  const rot2 = (p, o, r) => [o[0] + p[0] * Math.cos(r) - p[1] * Math.sin(r), o[1] + p[0] * Math.sin(r) + p[1] * Math.cos(r)];
  const sh = rot2([15, -39 + breath], hip, tilt), neck = rot2([18, -47 + breath], hip, tilt), grip = [38, -87];
  // far arm and leg
  const fb = v2(fs(Math.PI), [8, -30], 0), lb = bend(hip, [fb[0] - 1, fb[1] - 5], 35, 35, -1);
  put(c, P.thighB, ...hip, lb.a1); put(c, P.shinB, ...lb.m, lb.a2); put(c, P.shoe, fb[0], fb[1] - 2, 0.1);
  if (a.umb > 0) { // a black umbrella, as every Bengali owns
    const o = [neck[0] + 6 + Math.sin(t * 2) * 1.2, neck[1] - 44], u = ease(a.umb), W2 = 50 * u, H2 = 27 * u; c.save(); c.translate(...o); c.rotate(0.1 + Math.sin(t * 2.6) * 0.03 * (1 + a.wind));
    line(c, [[0, -H2], [2, 50]], 2, '#4a3426'); c.fillStyle = '#3a3a46'; c.strokeStyle = 'rgba(20,18,26,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-W2, 6); c.bezierCurveTo(-W2 * 0.8, -H2 * 1.25, W2 * 0.8, -H2 * 1.25, W2, 6);
    for (let i = 0; i < 4; i++) c.quadraticCurveTo(W2 - W2 * (i + 0.5) / 2, -2, W2 - W2 * (i + 1) / 2, 6); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(210,216,236,.3)'; for (const q of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(0, -H2 * 0.92); c.quadraticCurveTo(W2 * q * 1.2, -H2 * 0.6, W2 * q, 5); c.stroke(); } c.restore();
  }
  const far = a.umb > 0.2 ? [neck[0] + 8, neck[1] - 1] : [grip[0] + 3, grip[1] - 1];
  const ab = bend([sh[0] + 3, sh[1]], far, 24, 26, 1); put(c, P.sleeveB, sh[0] + 3, sh[1], ab.a1); put(c, P.foreB, ...ab.m, ab.a2);
  // bicycle
  for (const wx of [-42, 44]) put(c, P.wheel, wx, -29, a.roll);
  const g = '#23746c', hi = 'rgba(190,232,214,.7)';
  c.lineWidth = 3; c.strokeStyle = g; c.beginPath(); c.arc(-42, -29, 32, -2.75, -0.55); c.stroke(); c.beginPath(); c.arc(44, -29, 32, -2.3, -0.5); c.stroke();
  tube(c, [[-42, -29], cr], 2.6, g, hi); tube(c, [[-42, -29], [-15, -70]], 2.2, g, hi); tube(c, [cr, [-16, -75]], 3, g, hi); tube(c, [cr, [31, -68]], 3, g, hi); tube(c, [[-14, -68], [31, -74]], 3, g, hi); tube(c, [[44, -29], [31, -80]], 3, g, hi);
  c.save(); c.translate(32, -80); c.rotate(shake * 3); tube(c, [[0, 0], [1, -8], [10, -7]], 2.6, '#8f8b86', '#f4efe4');
  c.fillStyle = '#e0b04a'; c.strokeStyle = '#6b4a1c'; c.lineWidth = 0.9; c.beginPath(); c.arc(3, -11, 4, Math.PI, 0); c.fill(); c.stroke(); // bell
  c.fillStyle = '#d8d2c4'; c.beginPath(); c.ellipse(8, 5, 5, 4.4, 0, 0, 7); c.fill(); c.stroke(); c.restore();
  line(c, [[-62, -62], [-20, -62]], 2.6, '#4c4643'); line(c, [[-42, -30], [-56, -61]], 1.7, '#4c4643'); line(c, [[-26, -78], [-3, -77]], 6, '#5a3323');
  put(c, P.bag, -44, -62, Math.sin(a.roll * 0.5) * 0.03 * a.move, 0.86, 0.86);
  for (let i = 0; i < a.papers; i++) put(c, P.paper, -42 + (i % 2) * 2, -66 - i * 5.4 - Math.abs(Math.sin(a.roll * 0.5 + i)) * 0.7 * a.move);
  if (a.papers && a.umb > 0.3) { const y = -66 - a.papers * 5.4; trace(c, [[-63, -61], [-64, y + 5], [-58, y], [-26, y], [-20, y + 5], [-21, -61]]); c.fillStyle = 'rgba(62,124,170,.72)'; c.fill(); c.strokeStyle = 'rgba(24,60,92,.6)'; c.lineWidth = 1; c.stroke(); } // plastic sheet
  if (a.papers) line(c, [[-42, -63], [-42, -64 - a.papers * 5.4]], 1.4, '#c8402f');
  line(c, [fs(0), fs(Math.PI)], 3, '#4c4643'); c.fillStyle = '#4c4643'; c.beginPath(); c.arc(0, -28, 6, 0, 7); c.fill();
  c.strokeStyle = '#c9c2b4'; c.lineWidth = 1; c.beginPath(); c.arc(0, -28, 4, 0, 7); c.stroke();
  // near leg: on the pedal, or planted on the ground when stopped
  const ped = fs(0), ft = v2(ped, [6, -2], st); ft[1] -= Math.sin(st * Math.PI) * 5;
  const lf = bend(hip, [ft[0] - 1, ft[1] - 5], 35, 35, -1); put(c, P.thigh, ...hip, lf.a1); put(c, P.shin, ...lf.m, lf.a2); put(c, P.shoe, ft[0], ft[1] - 2, st < 0.5 ? Math.sin(a.pedal) * 0.15 : 0);
  // lungi, with a hem that catches the wind
  const kn = lf.m, fl = Math.sin(t * 7) * (1.2 + a.wind * 3), pt = c.createPattern(P.lungi, 'repeat');
  const L = [[hip[0] - 12, hip[1] - 4], [hip[0] + 11, hip[1] - 9], [hip[0] + 20, hip[1] - 2], [kn[0] + 6, kn[1] - 6], [kn[0] + 3, kn[1] + 10 + fl * 0.4], [kn[0] - 9, kn[1] + 11 + fl], [hip[0] + 2, hip[1] + 17 + fl * 0.5], [hip[0] - 11, hip[1] + 10]];
  trace(c, L); c.fillStyle = PAPER; c.fill(); pt.setTransform(new DOMMatrix().translate(hip[0], hip[1]).rotate(lf.a1 * 57.3).scale(0.7)); c.fillStyle = pt; c.fill(); c.strokeStyle = 'rgba(30,48,78,.5)'; c.lineWidth = 1.2; c.stroke();
  // torso, scarf tails streaming behind, head
  put(c, P.torso, ...hip, tilt, 1, 1 + breath * 0.008);
  const w = 0.25 + a.wind;
  for (const [o, len, ph] of [[2, 30, 0], [6, 24, 1.3]]) {
    const pts = Array.from({ length: 7 }, (_, i) => { const k = i / 6; return [neck[0] - 7 - k * len * (0.25 + w * 0.8), neck[1] + o + k * len * (1 - w * 0.75) + Math.sin(t * (3 + w * 6) - k * 5 + ph) * k * (1.5 + w * 4)]; });
    line(c, pts, 8.4, 'rgba(110,28,24,.55)'); line(c, pts, 7.2, '#d24a38'); for (const i of [2, 4, 6]) { const [px, py] = pts[i], [qx, qy] = pts[i - 1], n = Math.hypot(px - qx, py - qy) || 1; line(c, [[px + (py - qy) / n * 3, py - (px - qx) / n * 3], [px - (py - qy) / n * 3, py + (px - qx) / n * 3]], 1.2, '#f7dfc4'); }
  }
  const hr = tilt * 0.3 + a.look * -0.16 + Math.sin(t * 1.3) * 0.02 + (a.ring > 0 ? Math.sin(a.ring * 12) * 0.05 : 0);
  put(c, P.head, neck[0], neck[1] - 1, hr, 1.06, 1.06); face(c, neck[0], neck[1] - 1, hr, { blink: a.blink, mouth: a.toss > 0.4 || a.ring > 0.4 ? 0.5 : 0, sx: 1.06 });
  put(c, P.scarf, neck[0] - 1, neck[1] + 4, tilt * 0.4);
  // near arm: grip, throw, or wave
  let h = grip;
  if (a.toss > 0) h = keys(a.toss, [[0, grip], [0.3, [-30, -80]], [0.52, [-26, -140]], [0.68, [50, -140]], [0.8, [54, -112]], [1, grip]]);
  else if (a.wave > 0) h = v2(grip, [34 + Math.sin(t * 13) * 8, -158], ease(Math.min(1, a.wave * 4, (1 - a.wave) * 4)));
  else if (a.ring > 0) h = [grip[0] - 1, grip[1] - 3 + Math.sin(a.ring * 30) * 2];
  const an = bend(sh, h, 24, 27, 1); put(c, P.sleeve, ...sh, an.a1); put(c, P.fore, ...an.m, an.a2); put(c, P.hand, ...an.end);
  if (a.toss > 0.28 && a.toss < 0.64) put(c, P.paper, an.end[0], an.end[1], an.a2 + 1.2, 0.8, 1);
  if (a.ring > 0) for (let i = 0; i < 3; i++) { c.globalAlpha = a.ring; c.lineWidth = 1.6; c.strokeStyle = '#a86a1c'; c.beginPath(); c.arc(35, -92, 9 + i * 6 + (1 - a.ring) * 10, -1.3, -0.3); c.stroke(); c.globalAlpha = 1; }
  c.restore();
}

// k: how far out of the door (0-1). Neighbours face left, towards him.
export function neighbour(c, i, x, y, k, t, talk, blink, greet) {
  const f = P.folk[i]; if (!f || k <= 0) return;
  const e = ease(k), walk = k < 1 ? Math.abs(Math.sin(k * 14)) * 2.5 : 0, br = Math.sin(t * 1.8 + i) * 0.6;
  c.save(); c.globalAlpha = Math.min(1, k * 2.5); c.translate(x, y - walk);
  c.fillStyle = 'rgba(66,44,70,.22)'; c.beginPath(); c.ellipse(8, 2 + walk, 27, 4.5, 0, 0, 7); c.fill();
  c.scale(-(0.94 + e * 0.12), 0.94 + e * 0.12); c.rotate(k < 1 ? Math.sin(k * 14) * 0.035 : Math.sin(t * 1.1) * 0.008);
  c.drawImage(f.body.c, -f.body.ax, -f.body.ay - br * 0.5, f.body.w, f.body.h + br * 0.5);
  const nod = Math.sin(t * 9) * 0.035 * (talk > 0 ? 1 : 0) + Math.sin(t * 0.9 + i) * 0.03;
  put(c, f.head, 1, f.hy - br, nod); face(c, 1, f.hy - br, nod, { blink, mouth: talk > 0 ? Math.abs(Math.sin(t * 11)) : 0 });
  const s = [3, f.hy + 11 - br], r = f.prop === 'kettle' ? [f.rest[0], f.rest[1] + Math.sin(t * 2) * 1.5] : f.rest;
  const g = greet > 0 && !f.prop ? ease(Math.min(1, greet * 4, (1 - greet) * 4)) : 0, h = v2(r, [27 + Math.sin(t * 12) * 6, f.hy - 26], g), hand = talk > 0 && !g && !f.prop ? [h[0] + Math.sin(t * 5) * 4, h[1] - 6 + Math.cos(t * 4) * 4] : h;
  const b = bend(s, hand, 22, 24, 1);
  if (f.prop === 'stick') line(c, [[b.end[0], b.end[1] - 4], [b.end[0] + 5, 0]], 3, '#6b4527');
  put(c, f.arm.up, ...s, b.a1); put(c, f.arm.fo, ...b.m, b.a2);
  if (f.prop === 'kettle') { c.save(); c.translate(b.end[0] + 1, b.end[1] + 3); c.rotate(Math.sin(t * 2) * 0.07); c.fillStyle = '#8b9296'; c.strokeStyle = '#4c4f54'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -1, 8, Math.PI, 0); c.stroke(); c.beginPath(); c.ellipse(0, 7, 10, 8, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(8, 6); c.lineTo(17, 0); c.lineTo(15, -2); c.lineTo(7, 2); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-3, 4, 2.4, 3.4, 0.5, 0, 7); c.fill(); c.restore(); }
  c.restore();
}
