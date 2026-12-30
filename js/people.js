// Painted puppets. Every limb is painted once as a small watercolor sprite, then posed each frame.
import { wash, ink, ell, curve, rect, rng, reseed, grain, freeze, SEASON, trace, kiln, beat, stride } from './paint.js';

const Q = 3;
export function part(w, h, ax, ay, fn) {
  const c = document.createElement('canvas'); c.width = w * Q; c.height = h * Q;
  const x = c.getContext('2d'); x.scale(Q, Q); x.translate(ax, ay); x.clay = kiln.on && w < 125; fn(x); if (!x.clay) grain(x, c.width, c.height);
  return { c: freeze(c), w, h, ax, ay };
}
export function put(c, p, x, y, rot = 0, sx = 1, sy = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.drawImage(p.c, -p.ax, -p.ay, p.w, p.h); c.restore();
}
export const soft = { amt: 0.03, depth: 2, blooms: 2, rim: 0.5, a: 0.82 };
export const limb = (len, w0, w1, col) => part(len + 16, 24, 8, 12, x => wash(x, [[-3, -w0 / 2], [len * 0.45, -w0 * 0.56], [len + 2, -w1 / 2], [len + 3, w1 / 2], [len * 0.45, w0 * 0.5], [-3, w0 / 2]], col, soft));

// Rounds a rough polygon into a soft closed curve.
export function smooth(p, k = 4) {
  const n = p.length, out = [];
  for (let i = 0; i < n; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(q => p[(i + q + n) % n]);
    for (let j = 0; j < k; j++) { const t = j / k, f = q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); out.push([f(0), f(1)]); } }
  return out;
}
// Lower leg of a full trouser, with a pressed crease and a turned cuff at the ankle.
const trouser = col => part(52, 26, 8, 13, x => { wash(x, [[-3, -6.500], [16, -6.2], [33, -5.800], [34, 5.800], [16, 6.2], [-3, 6.500]], col, soft); ink(x, [[2, -1], [30, -1]], 0.9, 0.28, '#1f2a3c'); wash(x, [[30, -6.2], [35, -6.2], [35, 6.2], [30, 6.2]], col, { ...soft, a: 0.95, blooms: 0 }); });
// Round, three-quarter heads, facing right. The neck is the origin; eyes, brows and mouth are drawn live in face().
const SKULL = [[-6, 9], [-6, -1], [-13, -5], [-16, -15], [-13, -26], [-3, -32], [8, -31], [16, -24], [18, -14], [16, -6], [10, -0.6], [5, 0.4], [5, 9]];
export function head(skin, dress) {
  return part(74, 78, 37, 56, x => {
    wash(x, smooth(SKULL), skin, soft);
    for (const [q, w] of [[-1.500, 4.200], [15, 2.800]]) wash(x, ell(q, -7.500, w, 2.900, 10), '#e0604a', { a: 0.36, under: false, rim: 0, blooms: 0, depth: 1 });
    dress(x);
  });
}
export const ear = (x, skin) => { wash(x, ell(-10.500, -12, 3.200, 4.200, 9), skin, { ...soft, blooms: 0 }); ink(x, curve([-11.500, -14], [-9, -12.500], [-10.500, -10], 4), 0.8, 0.35, '#5a2c1c'); };
export const hair = (x, col) => wash(x, smooth([[16.500, -23], [10, -24], [4, -22], [-2, -23], [-6, -16], [-10, -16], [-12, -7], [-16.500, -10], [-18, -22], [-11, -33], [2, -37], [13, -33]]), col, { ...soft, a: 0.92 });
export const tache = (x, col, w = 1) => wash(x, smooth([[9.500, -9], [13, -8.800], [9.500 + 6 * w, -6.200], [10, -6.800], [9.500 - 6 * w, -6], [6, -8.800]], 3), col, { ...soft, blooms: 0, a: 0.92 });
export const specs = x => { x.strokeStyle = '#4a3830'; x.lineWidth = 1.1; x.beginPath(); x.arc(4, -14, 5, 0, 7); x.moveTo(17.800, -14); x.arc(13.500, -14, 4.300, 0, 7); x.moveTo(-1, -14.500); x.lineTo(-9, -14); x.stroke(); x.fillStyle = 'rgba(255,255,255,.2)'; x.beginPath(); x.arc(4, -14, 4.500, 0, 7); x.fill(); x.beginPath(); x.arc(13.500, -14, 3.800, 0, 7); x.fill(); };

let P = null;
export function buildPeople() {
  reseed(314);
  const skin = '#96613f', skinB = '#84543a', cold = SEASON === 'winter';
  const pants = '#41638d', pantsB = '#354f75';
  P = {
    head: head(skin, x => {
      ear(x, skin);
      // neat side-parted hair with a soft fringe
      wash(x, smooth([[17, -22], [12, -25], [6, -21], [2, -23], [-3, -19.500], [-7, -15], [-10, -16], [-12, -5], [-16.500, -8], [-18, -21], [-11, -33], [2, -37.500], [14, -33]]), '#2f2422', { ...soft, a: 0.94 });
      if (cold) { // a woollen cap his mother knitted, with a bobble
        wash(x, ell(-3, -41, 5, 4.800, 10), '#e0ae4a', { ...soft, amt: 0.09 });
        wash(x, smooth([[17, -25], [6, -26], [-6, -23], [-17, -17], [-18, -26], [-11, -36], [0, -40], [12, -36]]), '#b03e50', { ...soft, a: 0.92, blooms: 4 });
        for (let i = 0; i < 6; i++) ink(x, curve([-13 + i * 5.200, -21 - i * 0.9], [-11 + i * 4.600, -31 - i * 0.6], [-5 + i * 2.200, -37.500], 5), 0.9, 0.3, '#f3c9bd');
        wash(x, smooth([[18, -28], [18, -22], [6, -23], [-6, -19], [-17, -12], [-19, -18], [-8, -26], [5, -29]]), '#e0ae4a', { ...soft, blooms: 2 });
        for (let i = 0; i < 9; i++) ink(x, [[-15.500 + i * 4, -18 - i * 1.250], [-14.800 + i * 4, -14.500 - i * 1.200]], 0.8, 0.35, '#7c4a16');
      } else wash(x, smooth([[17, -23], [20, -28], [14, -35], [5, -35], [7, -27]]), '#2f2422', { ...soft, blooms: 0 });
    }),
    torso: part(62, 70, 20, 58, x => {
      wash(x, [[-11, 5], [-10, -13], [-5, -31], [7, -45], [17, -47], [25, -42], [25, -31], [18, -12], [12, 5]], cold ? '#e19f31' : '#f9e7c2', { ...soft, blooms: 5 });
      if (cold) { for (let i = 0; i < 5; i++) ink(x, curve([-10 + i * 2.4, -4 - i * 8], [4 + i * 2, 0 - i * 8], [15 + i * 2.2, -5 - i * 8], 5), 1.1, 0.35, '#8c4b1f'); ink(x, [[-11, 3], [12, 3]], 3, 0.5, '#8c4b1f'); }
      wash(x, [[8, -47], [19, -48], [22, -40], [15, -42]], '#fbf5e8', { ...soft, blooms: 0 });
      if (!cold) for (let i = 0; i < 3; i++) ink(x, [[20 - i * 3, -36 + i * 10], [21 - i * 3, -35 + i * 10]], 1.8, 0.7);
    }),
    sleeve: limb(24, 11, 9.5, '#fbeaca'), sleeveB: limb(24, 10, 9, '#dfcca8'),
    fore: limb(26, 7.5, 6, skin), foreB: limb(26, 7, 5.5, skinB),
    thigh: limb(35, 17, 13, pants), shin: trouser(pants), thighB: limb(35, 16, 12.5, pantsB), shinB: trouser(pantsB),
    seat: part(34, 28, 17, 13, x => wash(x, smooth([[-13, -9], [11, -10], [13, 0], [8, 9], [-7, 9], [-14, 2]]), pants, soft)), knee: part(18, 18, 9, 9, x => wash(x, ell(0, 0, 6.6, 6.4, 10), pants, { ...soft, rim: 0 })),
    shoe: part(26, 14, 8, 7, x => { wash(x, [[-5, -4], [3, -4], [12, 0], [12, 3.5], [-5, 3.5]], '#6b3d2a', soft); }),
    hand: part(14, 14, 7, 7, x => wash(x, ell(0, 0, 4.2, 3.8, 9), skin, soft)),
    scarf: part(30, 22, 12, 12, x => { wash(x, [[-9, -5], [8, -7], [12, 0], [9, 5], [-8, 6], [-11, 0]], '#db392b', { ...soft, a: 0.9 }); for (let i = 0; i < 4; i++) ink(x, [[-7 + i * 5, -5], [-8 + i * 5, 5]], 1.1, 0.6, '#f7dfc4'); }),
    wheel: part(64, 64, 32, 32, x => {
      x.lineWidth = 0.8; x.strokeStyle = 'rgba(70,64,62,.6)';
      for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; x.beginPath(); x.moveTo(Math.cos(a + 0.5) * 3, Math.sin(a + 0.5) * 3); x.lineTo(Math.cos(a) * 27, Math.sin(a) * 27); x.stroke(); }
      for (const [r, w, a, k] of [[28, 3.6, 0.85, '#3b3636'], [26, 1.3, 0.8, '#b9b2a4'], [28.8, 1.4, 0.4, '#1f1c1f']]) { x.globalAlpha = a; x.lineWidth = w; x.strokeStyle = k; trace(x, ell(0, 0, r, r, 40)); x.stroke(); }
      x.globalAlpha = 1; wash(x, ell(0, 0, 3.6, 3.6, 8), '#5a5552', soft);
      x.fillStyle = '#c8402f'; x.fillRect(14, -1.6, 5, 3.2); // reflector, so you can see it turn
    }),
    paper: part(48, 14, 24, 7, x => { wash(x, rect(-19, -3, 38, 6), '#f0e7d2', soft); ink(x, [[-17, 0], [16, 0.4]], 0.8, 0.45); ink(x, curve([19, -3], [22, 0], [19, 3], 4), 1, 0.5); }),
    bag: part(44, 40, 22, 6, x => { wash(x, [[-15, 0], [15, 0], [17, 24], [10, 30], [-12, 30], [-17, 24]], '#c99046', { ...soft, blooms: 4 }); ink(x, curve([-15, 6], [0, 16], [15, 6], 6), 1.2, 0.5); ink(x, [[-3, 12], [3, 12]], 2, 0.7, '#c8402f'); }),
    sheet: part(50, 44, 25, 24, x => { // an open newspaper
      wash(x, [[-20, -17], [0, -14], [20, -17], [20, 14], [0, 17], [-20, 14]], '#f3ead4', soft); ink(x, [[0, -14], [0, 17]], 1, 0.5);
      for (const q of [-17, 3]) { ink(x, [[q, -9], [q + 13, -8.6]], 2.4, 0.6); for (let i = 0; i < 5; i++) ink(x, [[q, -4 + i * 3.6], [q + 13, -4 + i * 3.6]], 0.8, 0.4); }
    }),
    folk: folk(), bench: regulars(),
  };
}

export const palm = skin => part(14, 14, 7, 7, x => wash(x, ell(0, 0, 4.4, 4, 9), skin, soft));
function folk() {
  const arm = (a, b) => ({ up: limb(22, 10, 8, a), fo: limb(22, 6.5, 5, b), ha: palm(b) });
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
      }), head: head('#b07d58', x => { ear(x, '#b07d58'); wash(x, smooth([[-4, -24], [-7, -15], [-9, -17], [-11, -6], [-17, -7], [-20, -16], [-17, -27], [-8, -33]]), '#f0eadf', { ...soft, amt: 0.07 }); wash(x, smooth([[-10, -30], [0, -36], [10, -33], [3, -30], [-3, -26]]), '#f0eadf', { ...soft, blooms: 0 }); tache(x, '#f0eadf', 1.150); specs(x); }), brow: '#e6dfd2',
      arm: arm('#e4d3b0', '#b07d58'), hy: -96, prop: 'stick', rest: [23, -56],
    },
    { // Dr. Sen: ironed shirt, stethoscope, bag
      body: body(x => {
        feet(x, '#3b3433'); wash(x, [[-13, -54], [13, -54], [14, -5], [3, -5], [0, -40], [-3, -5], [-14, -5]], '#6f6a72', { ...soft, blooms: 4 });
        wash(x, [[-15, -50], [-16, -80], [-9, -97], [9, -98], [16, -80], [15, -50]], '#a9c6cf', { ...soft, blooms: 5 });
        ink(x, [[8, -95], [10, -52]], 1.2, 0.4); ink(x, [[-15, -51], [15, -51]], 3, 0.7, '#5b3a2a');
        ink(x, curve([-5, -97], [12, -70], [13, -76], 8), 1.8, 0.85, '#3b3433'); wash(x, ell(13, -73, 3.4, 3.4, 8), '#8f8a86', soft);
        wash(x, [[-34, -44], [-15, -44], [-13, -24], [-36, -24]], '#6b3d2a', soft); ink(x, curve([-30, -44], [-25, -54], [-19, -44], 6), 1.8, 0.8);
      }), head: head('#a87350', x => { ear(x, '#a87350'); hair(x, '#4a403d'); wash(x, smooth([[-11, -17], [-12, -6], [-16.500, -9], [-17, -18]]), '#b9b0a8', { ...soft, blooms: 0 }); tache(x, '#4a403d', 0.8); }),
      arm: arm('#a9c6cf', '#a87350'), hy: -97, rest: [18, -60],
    },
    { // Haru-da: vest, belly, gamcha, kettle
      body: body(x => {
        feet(x); wash(x, [[-17, -54], [17, -54], [18, -8], [-18, -8]], '#6f9170', { ...soft, blooms: 5 });
        for (let i = 0; i < 6; i++) ink(x, [[-15 + i * 6, -52], [-16 + i * 6.4, -9]], 1.6, 0.3, '#2f4f3a'); for (let i = 0; i < 4; i++) ink(x, [[-17, -46 + i * 11], [17, -46 + i * 11]], 1.6, 0.3, '#2f4f3a');
        wash(x, ell(-1, -82, 16, 14, 12), '#8d5a3e', soft); wash(x, [[-15, -48], [-17, -72], [-8, -94], [-2, -86], [5, -94], [12, -84], [21, -66], [17, -48]], '#f5efe2', { ...soft, blooms: 4 });
        wash(x, [[-12, -97], [-3, -96], [-6, -66], [-15, -66]], '#c8402f', soft); for (let i = 0; i < 4; i++) ink(x, [[-13, -90 + i * 7], [-5, -89 + i * 7]], 1.1, 0.6, '#f7dfc4');
      }), head: head('#8d5a3e', x => { ear(x, '#8d5a3e'); hair(x, '#2f2624'); wash(x, smooth([[2, -34], [6, -41], [9, -36], [14, -38], [13, -31]]), '#2f2624', { ...soft, blooms: 0 }); tache(x, '#2f2624', 1.250); }),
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
        wash(x, smooth([[17, -21], [10, -29], [3, -23], [-5, -18], [-9, -8], [-15, -12], [-13, -28], [0, -35], [13, -31]]), '#8d8580', soft);
        wash(x, smooth([[13, -33], [4, -31], [-5, -25], [-9, -14], [-9, 0], [-5, 11], [-19, 13], [-22, -6], [-20, -25], [-10, -37], [4, -39]]), '#f6efe2', { ...soft, blooms: 3 });
        ink(x, curve([13, -33.500], [-13, -26], [-6, 11], 9), 2.6, 0.9, '#c23b30'); x.fillStyle = '#c8281f'; x.beginPath(); x.arc(9.500, -20.500, 1.900, 0, 7); x.fill();
      }), lash: true, brow: '#6f6560', arm: arm('#c23b30', '#b98660'), hy: -96, rest: [19, -62],
    },
  ];
}

// The three who are always on Haru's bench.
export const BENCH = [{ name: 'Bishu-kaka', x: -312, face: 1 }, { name: 'Gopal the postman', x: -266, face: 1 }, { name: 'Rini', x: -146, face: -1 }], SEAT = -214;
function regulars() {
  const make = (skin, cloth, legs, torso, dress, look = {}) => ({ ...look,
    body: part(50, 64, 24, 54, x => { wash(x, [[-12, 6], [-14, -18], [-9, -40], [8, -43], [14, -28], [13, 6]], cloth, { ...soft, blooms: 4 }); torso(x); }), head: head(skin, dress),
    up: limb(21, 10, 8, cloth), fo: limb(21, 6.5, 5, skin), ha: palm(skin), th: limb(29, 14, 10, legs), sh: limb(32, 9.5, 7, legs),
  });
  return [
    make('#a87350', '#ded0b0', '#f0e8d6', x => { wash(x, [[-15, 4], [-16, -28], [-8, -43], [5, -42], [-2, -22], [-4, 5]], '#6d7a4c', { ...soft, blooms: 3 }); }, x => { ear(x, '#a87350'); hair(x, '#e4ded2'); tache(x, '#e4ded2', 1.300); specs(x); }, { brow: '#d8d0c2' }),
    make('#8d5a3e', '#b99a62', '#a58750', x => { ink(x, [[8, -40], [10, 3]], 1.2, 0.4); ink(x, curve([-9, -40], [6, -20], [12, 0], 6), 4, 0.8, '#6b3d2a'); }, x => { ear(x, '#8d5a3e'); hair(x, '#2f2624'); tache(x, '#2f2624', 0.9); wash(x, smooth([[-18, -20], [-16, -31], [-3, -39], [12, -35], [17, -26], [4, -28]]), '#b08c4e', { ...soft, a: 0.95 }); wash(x, smooth([[4, -28], [17, -27], [23, -22], [14, -23], [3, -24]]), '#8a6632', { ...soft, blooms: 0 }); ink(x, curve([-18, -20.500], [-4, -28], [16, -26.500], 6), 2.4, 0.8, '#8c3a30'); }),
    make('#b07a55', '#2f8f86', '#ecdcc0', x => { wash(x, [[-13, -36], [-4, -44], [8, -42], [12, -26], [6, -30], [-6, -34], [-14, -10], [-18, -12]], '#e2a63a', { ...soft, blooms: 3 }); }, x => {
      wash(x, smooth([[-12, -14], [-19, -14], [-23, -2], [-20, 12], [-16, 16], [-14, 4]]), '#2f2422', soft); wash(x, ell(-17.500, 11, 4, 2.800, 9), '#d8432f', { ...soft, blooms: 0 }); ear(x, '#b07a55');
      wash(x, smooth([[18, -19], [13, -22], [9, -19.500], [4, -22], [-1, -18.500], [-6, -17], [-9, -8], [-16, -8], [-18.500, -21], [-11, -34], [2, -37.500], [14, -33]]), '#2f2422', { ...soft, a: 0.93 });
      wash(x, ell(-9, -27, 3.400, 2.200, 8), '#e2a63a', { ...soft, blooms: 0 }); x.fillStyle = '#e2b04a'; x.beginPath(); x.arc(-10.500, -6.500, 1.700, 0, 7); x.fill();
    }, { lash: true }),
  ];
}

/* ---------- posing ---------- */
const mix = (a, b, k) => a + (b - a) * k, ease = k => k * k * (3 - 2 * k), v2 = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
function keys(t, list) {
  for (let i = 1; i < list.length; i++) if (t <= list[i][0]) return v2(list[i - 1][1], list[i][1], ease((t - list[i - 1][0]) / (list[i][0] - list[i - 1][0])));
  return list.at(-1)[1];
}
export function bend(a, b, l1, l2, dir) { // two-bone reach
  const dx = b[0] - a[0], dy = b[1] - a[1], D = Math.hypot(dx, dy) || 1, d = Math.min(D, l1 + l2 - 0.2), t = Math.atan2(dy, dx);
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * dir, m = [a[0] + Math.cos(t + k) * l1, a[1] + Math.sin(t + k) * l1];
  return { m, a1: t + k, a2: Math.atan2(a[1] + Math.sin(t) * d - m[1], a[0] + Math.cos(t) * d - m[0]), end: [a[0] + Math.cos(t) * d, a[1] + Math.sin(t) * d] };
}
// Big shiny eyes, a button nose and a small smile, shared by everyone.
export const HEAD = 1.22;
export function face(c, x, y, rot, { blink, mouth, brow = '#33241f', lash }) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(HEAD, HEAD); c.lineCap = 'round';
  if (kiln.live && kiln.face) { kiln.face(c, { blink, mouth, brow, lash }); return c.restore(); }
  for (const [q, k] of [[4, 1], [13.500, 0.86]]) {
    c.strokeStyle = '#2b1b16';
    if (blink) { c.lineWidth = 1.4; c.beginPath(); c.arc(q, -14.6, 2.7 * k, 0.25, 2.9); c.stroke(); }
    else {
      c.fillStyle = '#2b1b16'; c.beginPath(); c.ellipse(q, -13.8, 2.5 * k, 3.3, 0, 0, 7); c.fill();
      c.fillStyle = 'rgba(150,84,48,.75)'; c.beginPath(); c.ellipse(q, -12.3, 1.6 * k, 1.4, 0, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(q + 0.8 * k, -15.2, 1.05, 0, 7); c.fill(); c.beginPath(); c.arc(q - 0.9 * k, -12.4, 0.5, 0, 7); c.fill();
    }
    if (lash) { const d = q < 9 ? -1 : 1; c.lineWidth = 1; c.beginPath(); c.moveTo(q + d * 2 * k, -15.8); c.lineTo(q + d * 4 * k, -17.2); c.stroke(); }
    c.strokeStyle = brow; c.lineWidth = 1.5; c.beginPath(); c.moveTo(q - 2.5 * k, -19); c.quadraticCurveTo(q, -20.7, q + 2.5 * k, -19.3); c.stroke();
  }
  c.strokeStyle = 'rgba(92,40,24,.75)'; c.lineWidth = 1.2; c.beginPath(); c.arc(9.7, -10.9, 1.3, 0.2, 2.7); c.stroke();
  if (mouth > 0.15) { c.fillStyle = '#6b231d'; c.beginPath(); c.moveTo(6.3, -6); c.quadraticCurveTo(9.3, -5.2, 12.3, -6); c.quadraticCurveTo(9.6, -3.6 + mouth * 3, 6.3, -6); c.fill(); }
  else { c.strokeStyle = '#6b2a20'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(6.2, -5.8); c.quadraticCurveTo(9.3, -2.7, 12.4, -5.8); c.stroke(); }
  c.restore();
}
export const line = (c, p, w, col) => { trace(c, p, false); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
const tube = (c, p, w, col, hi) => { line(c, p, w + 1.1, 'rgba(24,42,42,.75)'); line(c, p, w, col); line(c, p.map(([x, y]) => [x + 0.5, y - 0.6]), w * 0.28, hi); };

// a: { roll, pedal, move 0-1, stop 0-1, toss 0-1, ring 0-1, wave 0-1, look, blink, papers, wind }
export function rider(c, x, y, a, t) {
  c.save(); c.translate(x, y); c.scale(1.02, 1.02); c.lineCap = c.lineJoin = 'round';
  c.fillStyle = 'rgba(66,44,70,.24)'; c.beginPath(); c.ellipse(-12, 1, 80, 5.5, 0, 0, 7); c.fill();
  const st = ease(a.stop), breath = Math.sin(t * 2.1) * (1 - a.move) * 0.7, bob = Math.sin(a.pedal * 2) * 1.3 * a.move;
  const shake = a.ring > 0 ? Math.sin(a.ring * 40) * a.ring * 0.03 : 0;
  c.rotate(-0.035 * st + shake * 0.4); c.translate(0, a.move * Math.sin(x / 13) * 0.5);
  const cr = [0, -28], hip = [mix(-15, -5, st), mix(-81, -73, st) + bob * 0.5], fs = s => [cr[0] + Math.cos(a.pedal + s) * 11, cr[1] + Math.sin(a.pedal + s) * 11];
  const tilt = mix(0.04, -0.3, st) + Math.sin(a.pedal * 2) * 0.018 * a.move + (a.toss > 0 ? Math.sin(a.toss * Math.PI * 2) * -0.16 : 0);
  const rot2 = (p, o, r) => [o[0] + p[0] * Math.cos(r) - p[1] * Math.sin(r), o[1] + p[0] * Math.sin(r) + p[1] * Math.cos(r)];
  const sh = rot2([15, -39 + breath], hip, tilt), neck = rot2([18, -47 + breath], hip, tilt), grip = [38, -87];
  // far arm and leg
  if (!a.off) {
  const fb = v2(fs(Math.PI), [8, -30], 0), lb = bend(hip, [fb[0] - 1, fb[1] - 5], 35, 35, -1);
  put(c, P.thighB, ...hip, lb.a1); put(c, P.shinB, ...lb.m, lb.a2); put(c, P.shoe, fb[0], fb[1] - 2, 0.1);
  if (a.umb > 0) { // a black umbrella, as every Bengali owns
    const o = [neck[0] + 6 + Math.sin(t * 2) * 1.2, neck[1] - 57], u = ease(a.umb), W2 = 50 * u, H2 = 27 * u; c.save(); c.translate(...o); c.rotate(0.1 + Math.sin(t * 2.6) * 0.03 * (1 + a.wind));
    line(c, [[0, -H2], [2, 63]], 2, '#4a3426'); c.fillStyle = '#3a3a46'; c.strokeStyle = 'rgba(20,18,26,.7)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-W2, 6); c.bezierCurveTo(-W2 * 0.8, -H2 * 1.25, W2 * 0.8, -H2 * 1.25, W2, 6);
    for (let i = 0; i < 4; i++) c.quadraticCurveTo(W2 - W2 * (i + 0.5) / 2, -2, W2 - W2 * (i + 1) / 2, 6); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(210,216,236,.3)'; for (const q of [-0.5, 0, 0.5]) { c.beginPath(); c.moveTo(0, -H2 * 0.92); c.quadraticCurveTo(W2 * q * 1.2, -H2 * 0.6, W2 * q, 5); c.stroke(); } c.restore();
  }
  const far = a.umb > 0.2 ? [neck[0] + 8, neck[1] - 1] : [grip[0] + 3, grip[1] - 1];
  const ab = bend([sh[0] + 3, sh[1]], far, 24, 26, 1); put(c, P.sleeveB, sh[0] + 3, sh[1], ab.a1); put(c, P.foreB, ...ab.m, ab.a2);
  }
  // bicycle
  for (const wx of [-42, 44]) put(c, P.wheel, wx, -29, a.roll);
  const g = '#168279', hi = 'rgba(190,232,214,.7)';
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
  if (a.off) { line(c, [[-30, -28], [-24, 0]], 3, '#4c4643'); c.restore(); return; } // parked on its stand
  // near leg: on the pedal, or planted on the ground when stopped
  const ped = fs(0), ft = v2(ped, [6, -2], st); ft[1] -= Math.sin(st * Math.PI) * 5;
  const lf = bend(hip, [ft[0] - 1, ft[1] - 5], 35, 35, -1); put(c, P.knee, ...lf.m); put(c, P.thigh, ...hip, lf.a1); put(c, P.shin, ...lf.m, lf.a2); put(c, P.shoe, ft[0], ft[1] - 2, st < 0.5 ? Math.sin(a.pedal) * 0.15 : 0);
  put(c, P.seat, hip[0] + 1, hip[1] + 1, lf.a1 * 0.25);
  // torso, scarf tails streaming behind, head
  put(c, P.torso, ...hip, tilt, 1, 1 + breath * 0.008);
  const w = 0.25 + a.wind;
  for (const [o, len, ph] of [[2, 30, 0], [6, 24, 1.3]]) {
    const pts = Array.from({ length: 7 }, (_, i) => { const k = i / 6; return [neck[0] - 7 - k * len * (0.25 + w * 0.8), neck[1] + o + k * len * (1 - w * 0.75) + Math.sin(t * (3 + w * 6) - k * 5 + ph) * k * (1.5 + w * 4)]; });
    line(c, pts, 8.4, 'rgba(110,28,24,.55)'); line(c, pts, 7.2, '#e34331'); for (const i of [2, 4, 6]) { const [px, py] = pts[i], [qx, qy] = pts[i - 1], n = Math.hypot(px - qx, py - qy) || 1; line(c, [[px + (py - qy) / n * 3, py - (px - qx) / n * 3], [px - (py - qy) / n * 3, py + (px - qx) / n * 3]], 1.2, '#f7dfc4'); }
  }
  const hr = tilt * 0.3 + a.look * -0.16 + Math.sin(t * 1.3) * 0.02 + (a.ring > 0 ? Math.sin(a.ring * 12) * 0.05 : 0);
  put(c, P.head, neck[0], neck[1] - 1, hr, HEAD, HEAD); face(c, neck[0], neck[1] - 1, hr, { blink: a.blink, mouth: a.toss > 0.4 || a.ring > 0.4 ? 0.5 : 0 });
  put(c, P.scarf, neck[0] - 1, neck[1] + 4, tilt * 0.4);
  // near arm: grip, throw, or wave
  let h = grip;
  if (a.toss > 0) h = keys(a.toss, [[0, grip], [0.3, [-30, -80]], [0.52, [-26, -140]], [0.68, [50, -140]], [0.8, [54, -112]], [1, grip]]);
  else if (a.wave > 0) h = v2(grip, [34 + Math.sin(t * 13) * 8, -158], ease(Math.min(1, a.wave * 4, (1 - a.wave) * 4)));
  else if (a.read > 0) h = v2(grip, [40, -112], ease(Math.min(1, a.read * 5, (1 - a.read) * 5)));
  else if (a.ring > 0) h = [grip[0] - 1, grip[1] - 3 + Math.sin(a.ring * 30) * 2];
  const an = bend(sh, h, 24, 27, 1); put(c, P.sleeve, ...sh, an.a1); put(c, P.fore, ...an.m, an.a2); put(c, P.hand, ...an.end);
  if (a.read > 0.1 && a.read < 0.9) put(c, P.sheet, an.end[0] + 4, an.end[1] - 2, -0.12 + Math.sin(t * 2) * 0.03);
  if (a.toss > 0.28 && a.toss < 0.64) put(c, P.paper, an.end[0], an.end[1], an.a2 + 1.2, 0.8, 1);
  if (a.ring > 0) for (let i = 0; i < 3; i++) { c.globalAlpha = a.ring; c.lineWidth = 1.6; c.strokeStyle = '#a86a1c'; c.beginPath(); c.arc(35, -92, 9 + i * 6 + (1 - a.ring) * 10, -1.3, -0.3); c.stroke(); c.globalAlpha = 1; }
  c.restore();
}

// k: how far out of the door (0-1). Neighbours face left, towards him.
export function neighbour(c, i, x, y, k, t, talk, blink, greet) {
  t = beat(t);
  const f = P.folk[i]; if (!f || k <= 0) return;
  const e = ease(k), walk = k < 1 ? Math.abs(Math.sin(k * 14)) * 2.5 : 0, br = Math.sin(t * 1.8 + i) * 0.6;
  c.save(); c.globalAlpha = Math.min(1, k * 2.5); c.translate(x, y - walk);
  c.fillStyle = 'rgba(66,44,70,.22)'; c.beginPath(); c.ellipse(8, 2 + walk, 27, 4.5, 0, 0, 7); c.fill();
  c.scale(-(0.94 + e * 0.12), 0.94 + e * 0.12); c.rotate(k < 1 ? Math.sin(k * 14) * 0.035 : Math.sin(t * 1.1) * 0.008);
  c.drawImage(f.body.c, -f.body.ax, -f.body.ay - br * 0.5, f.body.w, f.body.h + br * 0.5);
  const nod = Math.sin(t * 9) * 0.035 * (talk > 0 ? 1 : 0) + Math.sin(t * 0.9 + i) * 0.03;
  put(c, f.head, 1, f.hy - br, nod, HEAD, HEAD); face(c, 1, f.hy - br, nod, { brow: f.brow, lash: f.lash, blink, mouth: talk > 0 ? Math.abs(Math.sin(t * 11)) : 0 });
  const s = [3, f.hy + 11 - br], r = f.prop === 'kettle' ? [f.rest[0], f.rest[1] + Math.sin(t * 2) * 1.5] : f.rest;
  const g = greet > 0 && !f.prop ? ease(Math.min(1, greet * 4, (1 - greet) * 4)) : 0, h = v2(r, [27 + Math.sin(t * 12) * 6, f.hy - 26], g), hand = talk > 0 && !g && !f.prop ? [h[0] + Math.sin(t * 5) * 4, h[1] - 6 + Math.cos(t * 4) * 4] : h;
  const b = bend(s, hand, 22, 24, 1);
  if (f.prop === 'stick') line(c, [[b.end[0], b.end[1] - 4], [b.end[0] + 5, 0]], 3, '#6b4527');
  put(c, f.arm.up, ...s, b.a1); put(c, f.arm.fo, ...b.m, b.a2); put(c, f.arm.ha, ...b.end);
  if (f.prop === 'kettle') { c.save(); c.translate(b.end[0] + 1, b.end[1] + 3); c.rotate(Math.sin(t * 2) * 0.07); c.fillStyle = '#8b9296'; c.strokeStyle = '#4c4f54'; c.lineWidth = 1.2; c.beginPath(); c.arc(0, -1, 8, Math.PI, 0); c.stroke(); c.beginPath(); c.ellipse(0, 7, 10, 8, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(8, 6); c.lineTo(17, 0); c.lineTo(15, -2); c.lineTo(7, 2); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-3, 4, 2.4, 3.4, 0.5, 0, 7); c.fill(); c.restore(); }
  c.restore();
}

// A clay cup, a bhar, with steam.
function cup(c, x, y, t) {
  for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; c.fillStyle = `rgba(250,246,238,${0.5 * (1 - k)})`; c.beginPath(); c.arc(x + Math.sin(k * 6 + i) * 2.5, y - 7 - k * 17, 1.6 + k * 3.4, 0, 7); c.fill(); }
  trace(c, [[x - 5, y - 6], [x + 5, y - 6], [x + 3.4, y + 5], [x - 3.4, y + 5]]); c.fillStyle = '#bd6a42'; c.fill(); c.strokeStyle = 'rgba(80,38,24,.7)'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#7a4526'; c.beginPath(); c.ellipse(x, y - 6, 4.6, 1.3, 0, 0, 7); c.fill();
}
const sipping = k => ease(Math.max(0, Math.min(1, k * 6, (1 - k) * 6)));

// her school book held open, or the notebook on her knees
function book(c, x, y, act, t) {
  c.save(); c.translate(x, y); c.rotate(act === 'write' ? 0.05 : 0.22); c.lineWidth = 1.1; c.strokeStyle = 'rgba(74,48,34,.7)'; c.lineJoin = 'round';
  if (act === 'write') { c.fillStyle = '#fbf5e6'; c.beginPath(); c.moveTo(-15, -2); c.lineTo(13, -4); c.lineTo(16, 3); c.lineTo(-13, 5); c.closePath(); c.fill(); c.stroke(); }
  else { c.fillStyle = '#a8432f'; c.beginPath(); c.moveTo(-9, -13); c.lineTo(9, -13); c.lineTo(9, 11); c.lineTo(-9, 11); c.closePath(); c.fill(); c.stroke(); const flip = (t * 0.11) % 1, w = flip > 0.94 ? Math.cos((flip - 0.94) * 52) : 1; c.fillStyle = '#fbf5e6'; c.beginPath(); c.moveTo(-9, -12); c.lineTo(-9 - 6 * w, -15); c.lineTo(-9 - 6 * w, 8); c.lineTo(-9, 11); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#f3d27a'; c.fillRect(-3, -7, 8, 5); }
  c.restore();
}
// s: { talk, greet, blink, act } act is only for Rini: tea, read or write
export function sitter(c, i, x, y, t, s) {
  t = beat(t);
  const f = P.bench[i], face1 = BENCH[i].face, br = Math.sin(t * 1.7 + i * 2) * 0.6, hip = [0, -37], neck = [1, -79 - br];
  c.save(); c.translate(x, y); c.scale(face1 * 1.06, 1.06); c.lineCap = c.lineJoin = 'round';
  for (const [q, o] of [[17, 0], [25, 1]]) { const tap = i === 2 && o ? Math.max(0, Math.sin(t * 3)) * 2 : 0, l = bend([hip[0] + o * 2, hip[1]], [q, -6 - tap], 28, 31, -1); put(c, f.th, hip[0] + o * 2, hip[1], l.a1); put(c, f.sh, ...l.m, l.a2); put(c, P.shoe, q, -3 - tap, 0, 0.9, 0.9); }
  put(c, f.body, ...hip, -0.02, 1, 1 + br * 0.008);
  const busy = s.act === 'read' || s.act === 'write', k = (t * 0.13 + i * 0.41) % 1, sip = i && !busy ? sipping((k - 0.55) / 0.25) : 0, g = s.greet > 0 ? ease(Math.min(1, s.greet * 4, (1 - s.greet) * 4)) : 0;
  const nod = (s.talk ? Math.sin(t * 9) * 0.04 : 0) + Math.sin(t * 0.8 + i * 3) * 0.04 - sip * 0.16 + (i && !busy ? 0 : 0.1 * (1 - g)) - g * 0.08;
  put(c, f.head, ...neck, nod, HEAD, HEAD); face(c, ...neck, nod, { brow: f.brow, lash: f.lash, blink: s.blink, mouth: s.talk ? Math.abs(Math.sin(t * 11)) : 0 });
  const sh = [1, -71 - br]; let h = busy ? (s.act === 'write' ? [22 + Math.sin(t * 5) * 2.5, -47 + Math.sin(t * 9)] : [24, -54]) : i ? v2([23, -50], [17, -83], sip) : [25, -56]; h = v2(h, [27, -94], i ? g : g * 0.4);
  if (busy) book(c, s.act === 'write' ? 24 : 30, s.act === 'write' ? -41 : -60, s.act, t);
  const b = bend(sh, h, 21, 22, 1); put(c, f.up, ...sh, b.a1); if (s.act === 'write') line(c, [[b.end[0] + 2, b.end[1] + 4], [b.end[0] - 3, b.end[1] - 9]], 2.2, '#d9902f');
  if (busy) ; else if (i) cup(c, b.end[0] + 3, b.end[1] - 2, t); else { const turn = (t * 0.15) % 1, w = turn > 0.9 ? Math.abs(Math.cos((turn - 0.9) * 31.4)) * 0.5 + 0.5 : 1; put(c, P.sheet, b.end[0] + 5, b.end[1] - 6, 0.1 + Math.sin(t * 1.1) * 0.02, w, 1); }
  put(c, f.fo, ...b.m, b.a2); put(c, f.ha, ...b.end); c.restore();
}

// The paperwala off his bicycle: walking, sitting, drinking. a: { dir, step, sit, cup, sip, walk, blink }
export function onFoot(c, x, y, a, t) {
  t = beat(t); a = { ...a, step: stride(a.step) };
  c.save(); c.translate(x, y); c.fillStyle = 'rgba(66,44,70,.22)'; c.beginPath(); c.ellipse(4, 1, 28, 4.5, 0, 0, 7); c.fill(); const z = mix(0.9 + Math.min(1, Math.max(0, (y - 614) / 90)) * 0.1, 1.02, ease(a.sit)); c.scale(z * a.dir, z); c.lineCap = c.lineJoin = 'round';
  const s = ease(a.sit), w = a.walk, br = Math.sin(t * 2) * 0.6, hip = [-2, mix(-73.5 + Math.abs(Math.sin(a.step)) * 3 * w, -36, s)], tilt = mix(-0.32 + w * 0.05, -0.35, s);
  const rot2 = (p, o, r) => [o[0] + p[0] * Math.cos(r) - p[1] * Math.sin(r), o[1] + p[0] * Math.sin(r) + p[1] * Math.cos(r)], sh = rot2([15, -39 + br], hip, tilt), neck = rot2([18, -47 + br], hip, tilt);
  const foot = (ph, q) => v2([Math.sin(ph) * 17 * w, -4 - Math.max(0, Math.cos(ph)) * 7 * w], [q, -4], s), f1 = foot(a.step, 27), f2 = foot(a.step + Math.PI, 20);
  const swing = Math.sin(a.step) * 16 * w, b2 = bend([sh[0] + 3, sh[1]], v2([sh[0] + 6 + swing, sh[1] + 45], [hip[0] + 28, hip[1] - 6], s), 24, 26, 1);
  put(c, P.sleeveB, sh[0] + 3, sh[1], b2.a1); put(c, P.foreB, ...b2.m, b2.a2);
  const l2 = bend(hip, f2, 35, 35, -1), l1 = bend(hip, f1, 35, 35, -1);
  put(c, P.thighB, ...hip, l2.a1); put(c, P.shinB, ...l2.m, l2.a2); put(c, P.shoe, f2[0], f2[1] + 1); put(c, P.knee, ...l1.m); put(c, P.thigh, ...hip, l1.a1); put(c, P.shin, ...l1.m, l1.a2); put(c, P.shoe, f1[0], f1[1] + 1);
  put(c, P.seat, hip[0], hip[1] + 1, l1.a1 * 0.2 - 0.2);
  put(c, P.torso, ...hip, tilt, 1, 1 + br * 0.008);
  for (const o of [0, 5]) { const p = Array.from({ length: 6 }, (_, i) => [neck[0] - 9 + o - i * 1.2 + Math.sin(t * 2 - i * 0.6 + o) * i * 0.4 - swing * 0.03 * i, neck[1] + 4 + i * 5.4]); line(c, p, 8.2, 'rgba(110,28,24,.55)'); line(c, p, 7, '#e34331'); for (const i of [2, 4]) line(c, [[p[i][0] - 3, p[i][1]], [p[i][0] + 3, p[i][1]]], 1.2, '#f7dfc4'); }
  const sip = sipping(a.sip), hr = -0.04 - sip * 0.2 + Math.sin(t * 1.2) * 0.03;
  put(c, P.head, neck[0], neck[1] - 1, hr, HEAD, HEAD); face(c, neck[0], neck[1] - 1, hr, { blink: a.blink || sip > 0.8, mouth: 0 }); put(c, P.scarf, neck[0] - 1, neck[1] + 4, tilt * 0.4);
  const rest = v2([sh[0] - 2 - swing, sh[1] + 46], a.cup ? [hip[0] + 30, hip[1] - 20] : [hip[0] + 28, hip[1] - 8], s), b = bend(sh, a.cup ? v2(rest, [neck[0] + 17, neck[1] - 3], sip) : a.hold ? v2(rest, a.pot ? [neck[0] + 28, neck[1] + 6] : [neck[0] + 22, neck[1] + 16], ease(a.hold)) : rest, 24, 27, 1);
  put(c, P.sleeve, ...sh, b.a1); if (a.cup) cup(c, b.end[0] + 3, b.end[1] - 3, t); put(c, P.fore, ...b.m, b.a2); put(c, P.hand, ...b.end);
  if (a.hold > 0.3 && !a.pot) put(c, P.sheet, b.end[0] + 5, b.end[1] - 4, -0.08 + Math.sin(t * 1.4) * 0.03);
  if (a.pot) { // a brass lota
    c.save(); c.translate(b.end[0] + 3, b.end[1]); c.rotate(ease(a.hold) * 0.95); c.fillStyle = '#d6a03c'; c.strokeStyle = '#7a5416'; c.lineWidth = 1.1; c.beginPath(); c.ellipse(0, 3, 8, 7, 0, 0, 7); c.fill(); c.stroke(); c.fillRect(-5, -7, 10, 5); c.strokeRect(-5, -7, 10, 5); c.restore();
    if (a.hold > 0.9) { c.strokeStyle = 'rgba(150,200,220,.9)'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { const k = (t * 2.2 + i / 3) % 1; c.beginPath(); c.moveTo(b.end[0] + 10 + k * 5, b.end[1] + 2 + k * 34); c.lineTo(b.end[0] + 11 + k * 5, b.end[1] + 9 + k * 34); c.stroke(); } }
  }
  c.restore();
}
