// Everyone who does not live at a door: the bajar, the farmer, the cattle, the rickshaw and people passing by.
import { G, AT, POND, BAJAR, STALLS, wash, ink, ell, curve, rect, reseed, counter, covered } from './paint.js';
import { part, put, limb, head, ear, hair, tache, specs, palm, smooth, face, bend, line, soft, HEAD } from './people.js';

const mix = (a, b, k) => a + (b - a) * k, dark = '#2f2422', grey = '#e4ded2';
let P = null, K = null;

/* ---------- painting ---------- */
const bun = (x, col) => { wash(x, ell(-15, -24, 7, 6.500, 10), col, { ...soft, blooms: 0 }); hair(x, col); };
const veil = (x, col, edge) => {
  wash(x, smooth([[17, -21], [10, -28], [3, -23], [-5, -18], [-9, -8], [-15, -12], [-13, -28], [0, -35], [13, -31]]), dark, soft);
  wash(x, smooth([[12, -34], [3, -31], [-6, -25], [-10, -14], [-9, 0], [-5, 11], [-19, 13], [-22, -6], [-20, -25], [-10, -37], [4, -39]]), col, { ...soft, blooms: 3 }); ink(x, curve([12, -34], [-14, -26], [-6, 11], 9), 2.400, 0.9, edge);
};
const bindi = x => { x.fillStyle = '#c8281f'; x.beginPath(); x.arc(9.500, -20.500, 1.700, 0, 7); x.fill(); };
const turban = (x, col) => { wash(x, smooth([[17, -22], [6, -24], [-8, -20], [-18, -14], [-19, -26], [-10, -37], [4, -40], [16, -34]]), col, { ...soft, blooms: 3 }); for (const i of [0, 1, 2]) ink(x, curve([-17, -19 - i * 6], [0, -29 - i * 4], [17, -25 - i * 4], 6), 1.200, 0.4, '#7a2a20'); wash(x, [[-17, -20], [-25, -8], [-19, -7], [-13, -17]], col, soft); };
// f: { skin, top, low, wrap, dress, over, carry, z, name, lash, brow }
function make(f) {
  const torso = part(48, 62, 23, 52, x => { wash(x, smooth([[-13, 6], [-14, -14], [-12, -34], [-5, -43], [7, -43], [13, -34], [14, -14], [13, 6]], 3), f.top, { ...soft, blooms: 4 }); f.over?.(x); });
  const wrap = f.wrap && part(56, 56, 28, 8, x => { wash(x, f.frock ? [[-12, -5], [12, -5], [20, 17], [7, 20], [-7, 20], [-20, 17]] : [[-13, -4], [13, -4], [18, 36], [6, 39], [-6, 38], [-18, 36]], f.wrap, { ...soft, blooms: 4 }); f.weave?.(x); });
  return { ...f, z: f.z || 1, torso, wrapped: wrap, hd: head(f.skin, f.dress), up: limb(20, 10, 8, f.sleeve || f.top), fo: limb(21, 6.500, 5.200, f.skin), ha: palm(f.skin), th: limb(22, 12, 9, f.low || f.skin), sh: limb(22, 8.500, 6.500, f.shin || f.low || f.skin), shoe: part(24, 12, 7, 6, x => wash(x, smooth([[-5, -3.500], [4, -4], [11, 0], [11, 3], [-5, 3]], 3), f.shoe || '#7a4a30', soft)) };
}
const checks = col => x => { for (let i = 0; i < 5; i++) ink(x, [[-12 + i * 6, -3], [-15 + i * 7.500, 36]], 1.500, 0.3, col); for (let i = 0; i < 3; i++) ink(x, [[-16, 6 + i * 11], [16, 6 + i * 11]], 1.500, 0.3, col); };
const border = col => x => { wash(x, [[-17.500, 31], [17.500, 31], [18, 37], [-18, 37]], col, { ...soft, blooms: 0 }); for (let i = 0; i < 3; i++) ink(x, curve([-3 + i * 3, -2], [-3 + i * 5, 16], [-6 + i * 7, 31], 5), 0.9, 0.3); };
const pallu = (col, edge) => x => { wash(x, [[-13, 6], [-14, -30], [-5, -44], [5, -43], [14, -14], [13, -2], [-2, -20], [-5, 6]], col, { ...soft, blooms: 3 }); ink(x, curve([5, -43], [9, -28], [14, -10], 6), 2.400, 0.85, edge); };
const muffler = (a, b) => x => { wash(x, [[-10, -45], [9, -46], [11, -38], [4, -36], [6, -16], [-1, -16], [-2, -36], [-11, -37]], a, soft); for (let i = 0; i < 3; i++) ink(x, [[-1, -32 + i * 6], [5.500, -32 + i * 6]], 1.100, 0.7, b); };

export function buildTown() {
  reseed(515);
  P = {
    kamala: make({ name: 'Kamala-di', skin: '#a06a48', top: '#d9862f', wrap: '#4f8a6c', over: pallu('#4f8a6c', '#e2b04a'), lash: true, dress: x => { bun(x, dark); ear(x, '#a06a48'); bindi(x); wash(x, ell(-19, -29, 4, 3.500, 7), '#f4a63a', { ...soft, blooms: 0 }); } }),
    nimai: make({ name: 'Nimai', skin: '#8a583c', top: '#7fa6b8', wrap: '#7a5a86', weave: checks('#f0dcc0'), over: muffler('#c8402f', '#f7dfc4'), dress: x => { ear(x, '#8a583c'); hair(x, dark); tache(x, dark, 0.8); } }),
    rahim: make({ name: 'Rahim-chacha', skin: '#a9744f', top: '#f1e8d4', wrap: '#5a7f9a', weave: checks('#e8e2d0'), brow: '#d8d0c2', dress: x => { ear(x, '#a9744f'); hair(x, grey); wash(x, smooth([[-4, -4], [2, -6.500], [16, -6], [15, 1], [8, 6], [0, 3]]), grey, { ...soft, blooms: 2 }); wash(x, smooth([[16, -27], [2, -27], [-14, -22], [-15, -31], [-4, -39], [10, -38]]), '#fbf6ea', soft); } }),
    lady: make({ name: 'Bula-pishi', skin: '#b07c58', top: '#b8475c', wrap: '#f0dfb8', weave: border('#b8475c'), over: pallu('#f0dfb8', '#b8475c'), lash: true, carry: 'bag', dress: x => { bun(x, '#6a5f5a'); ear(x, '#b07c58'); bindi(x); specs(x); } }),
    babu: make({ name: 'Haripada-babu', skin: '#a87350', top: '#efe6d2', low: '#efe9da', over: x => { wash(x, [[-14, 5], [-14, -32], [-6, -43], [0, -42], [-1, -18], [-3, 5]], '#8a6a4c', soft); wash(x, [[13, 5], [13, -32], [8, -42], [7, -18], [8, 5]], '#8a6a4c', soft); }, carry: 'bag', dress: x => { ear(x, '#a87350'); wash(x, smooth([[-4, -22], [-9, -16], [-11, -6], [-17, -8], [-19, -18], [-13, -27]]), '#8f8781', soft); tache(x, '#8f8781', 0.9); } }),
    shefali: make({ name: 'Shefali', skin: '#9a6644', top: '#e2a63a', wrap: '#3f7f9a', weave: border('#e2a63a'), over: pallu('#3f7f9a', '#e2a63a'), lash: true, carry: 'pot', dress: x => { veil(x, '#3f7f9a', '#e2a63a'); bindi(x); } }),
    tuktuki: make({ name: 'Tuktuki', z: 0.74, skin: '#b07a55', top: '#fbf5e8', wrap: '#33507a', shoe: '#2f2a2c', lash: true, carry: 'school', over: x => ink(x, [[2, -42], [4, -6]], 3, 0.8, '#c8402f'), dress: x => { for (const [a, b] of [[-19, -16], [-14, -34]]) { wash(x, ell(a, b, 6, 7, 10), dark, { ...soft, blooms: 0 }); wash(x, ell(a + 4, b + 1, 3.500, 3, 8), '#d8432f', { ...soft, blooms: 0 }); } ear(x, '#b07a55'); hair(x, dark); } }),
    bablu: make({ name: 'Bablu', z: 0.7, skin: '#8d5a3e', top: '#fbf5e8', low: '#33507a', shoe: '#2f2a2c', carry: 'school', dress: x => { ear(x, '#8d5a3e'); hair(x, dark); wash(x, smooth([[-6, -33], [-9, -41], [-1, -37], [2, -43], [6, -36]]), dark, { ...soft, blooms: 0 }); } }),
    rini: make({ name: 'Rini', z: 0.92, skin: '#b07a55', top: '#2f8f86', low: '#ecdcc0', lash: true, over: x => wash(x, [[-13, -36], [-4, -44], [8, -42], [12, -26], [6, -30], [-6, -34], [-14, -10], [-18, -12]], '#e2a63a', { ...soft, blooms: 3 }), dress: x => {
      wash(x, smooth([[-12, -14], [-19, -14], [-23, -2], [-20, 12], [-16, 16], [-14, 4]]), dark, soft); wash(x, ell(-17.500, 11, 4, 2.800, 9), '#d8432f', { ...soft, blooms: 0 }); ear(x, '#b07a55'); hair(x, dark); wash(x, ell(-9, -27, 3.400, 2.200, 8), '#e2a63a', { ...soft, blooms: 0 }); } }),
    baul: make({ name: 'Gour, the Baul', skin: '#9a6644', top: '#e58a2c', wrap: '#e58a2c', carry: 'ektara', weave: x => { for (const [a, b, k] of [[-9, 8, '#c8402f'], [4, 18, '#f3d27a'], [-3, 27, '#4f8a94']]) wash(x, rect(a, b, 9, 8), k, { ...soft, blooms: 0, under: false }); }, over: x => { wash(x, rect(-8, -14, 9, 9), '#4f8a94', { ...soft, blooms: 0, under: false }); wash(x, rect(1, -28, 8, 8), '#f3d27a', { ...soft, blooms: 0, under: false }); }, dress: x => { wash(x, smooth([[-9, -14], [-17, -14], [-20, 2], [-13, 9], [-7, 2]]), dark, soft); ear(x, '#9a6644'); hair(x, dark); wash(x, ell(1, -40, 7, 6, 10), dark, { ...soft, blooms: 0 }); wash(x, smooth([[0, -3], [4, -5.500], [15, -5], [14, 1], [9, 6], [3, 3]]), dark, { ...soft, blooms: 1 }); wash(x, smooth([[17, -24], [2, -26], [-15, -20], [-15, -25], [2, -31], [17, -28]]), '#e58a2c', soft); } }),
    nirupama: make({ name: 'Nirupama', skin: '#b07c58', top: '#4f7fa8', lash: true, brow: '#7d746e', over: pallu('#f3ead6', '#4f7fa8'), dress: x => { wash(x, ell(-14, -31, 8, 7, 10), '#a9a19a', { ...soft, blooms: 0 }); ink(x, [[-24, -40], [-5, -23]], 2.200, 0.95, '#b5573f'); wash(x, ell(-25, -41, 2.600, 2, 7), '#4f8fc0', { ...soft, blooms: 0 }); hair(x, '#a9a19a'); wash(x, smooth([[6, -36], [13, -32], [16, -24], [9, -28]]), '#eee8dc', { ...soft, blooms: 0, under: false }); ear(x, '#b07c58'); wash(x, ell(1, -4.500, 2.400, 1.500, 7), '#4f8fc0', { ...soft, blooms: 0, under: false }); } }),
    kanai: make({ name: 'Kanai-majhi', skin: '#85543a', top: '#e8dcc0', wrap: '#4f7f9a', weave: checks('#e8e2d0'), over: muffler('#c8402f', '#f7dfc4'), dress: x => { ear(x, '#85543a'); hair(x, grey); tache(x, grey, 1); } }),
    kartik: make({ name: 'Kartik the farmer', skin: '#7f5036', top: '#efe3c8', wrap: '#6f8f5a', weave: checks('#f3e8c8'), carry: 'hoe', dress: x => { ear(x, '#7f5036'); hair(x, dark); tache(x, dark, 1); turban(x, '#d2503c'); } }),
    madan: make({ name: 'Madan', skin: '#8a583c', top: '#d8a23a', low: '#6a5a4c', over: muffler('#4f8a94', '#f3ead6'), dress: x => { ear(x, '#8a583c'); hair(x, dark); wash(x, smooth([[16, -25], [2, -27], [-15, -20], [-14, -31], [0, -37], [12, -34]]), '#b9553c', soft); } }),
    rider: make({ name: 'Mithu-di', skin: '#b98660', top: '#a04a78', low: '#f0e6d4', over: pallu('#f2c95c', '#a04a78'), lash: true, dress: x => { bun(x, dark); ear(x, '#b98660'); bindi(x); } }),
  };
  const beast = (col, patch, horn) => ({ col, leg: shadeLeg[col] || col, horn,
    body: part(112, 62, 56, 46, x => { wash(x, smooth([[-46, -26], [-30, -33], [-6, -30], [12, -32], [23, -42], [33, -34], [46, -28], [47, -8], [34, 5], [10, 9], [-18, 9], [-40, 5], [-49, -8]]), col, { ...soft, blooms: 6 }); for (const [a, b, r, q] of patch) wash(x, ell(a, b, r, r * 0.7, 10), q, { ...soft, under: false, amt: 0.14 }); }),
    head: part(58, 60, 17, 32, x => {
      wash(x, smooth([[-12, 14], [-10, -6], [2, -14], [12, -8], [10, 8], [0, 18]]), col, soft);
      ink(x, curve([4, -15], [-3, -24], [3, -29], 6), 4, 0.9, horn); ink(x, curve([14, -15], [20, -23], [16, -29], 6), 4, 0.9, horn);
      wash(x, smooth([[-2, -12], [-15, -14], [-13, -6], [-2, -6]], 3), col, soft); wash(x, smooth([[-1, -14], [8, -18], [17, -15], [22, -4], [31, 3], [31, 13], [20, 16], [9, 11], [0, 2]]), col, soft);
      wash(x, smooth([[23, 1], [32, 3], [33, 12], [22, 16], [17, 9]]), '#e2a898', { ...soft, under: false }); x.fillStyle = 'rgba(80,40,36,.75)'; for (const q of [25, 30]) { x.beginPath(); x.ellipse(q, 7, 1.200, 1.700, 0, 0, 7); x.fill(); }
      wash(x, ell(8, 6, 4, 2.800, 8), '#e0604a', { a: 0.25, under: false, rim: 0, blooms: 0, depth: 1 });
    }) });
  K = { white: beast('#efe6d6', [[-24, -14, 13, '#cfc4b4'], [8, -4, 10, '#d6ccbc']], '#8f8272'), brown: beast('#bd8152', [[-20, -10, 14, '#f0e4cf'], [16, -16, 8, '#f0e4cf']], '#6f5c4a'), buff: beast('#6a6270', [[-10, -12, 16, '#7d7482']], '#3f3a42') };
  P.stranger = make({ name: 'A stranger', skin: '#b07c58', top: '#5d6f86', low: '#8b7a62', shoe: '#2f2a2c', carry: 'case', over: x => { wash(x, [[2, -42], [7, -40], [6, -18], [3, -14], [0, -18]], '#c8553c', { ...soft, blooms: 0 }); }, dress: x => { ear(x, '#b07c58'); hair(x, dark); tache(x, dark, 0.6); specs(x); wash(x, smooth([[24, -23], [2, -27], [-23, -20], [-22, -24], [-13, -27], [-9, -40], [3, -42], [14, -38], [16, -28]]), '#a98a5c', { ...soft, blooms: 2 }); ink(x, curve([-13, -26], [2, -31], [16, -28], 6), 3, 0.8, '#5a3a28'); } });
  P.chor = make({ name: 'The thief', skin: '#8a583c', top: '#4b4f66', low: '#3d3a48', shoe: '#8a583c', over: x => { for (let i = 0; i < 4; i++) ink(x, [[-13, -34 + i * 10], [13, -34 + i * 10]], 3, 0.7, '#d9d2c0'); }, dress: x => { ear(x, '#8a583c'); hair(x, dark); wash(x, smooth([[17, -25], [2, -28], [-15, -22], [-15, -27], [2, -33], [17, -30]]), '#c8402f', { ...soft, blooms: 1 }); wash(x, [[-14, -26], [-25, -32], [-23, -24], [-15, -22]], '#c8402f', { ...soft, blooms: 0 }); tache(x, dark, 0.9); } });
  // Dr. Sen's patients
  P.gobinda = make({ name: 'Gobinda', skin: '#7f5036', top: '#c9a24e', wrap: '#7d9a86', weave: checks('#f3e8c8'), carry: 'sling', dress: x => { ear(x, '#7f5036'); hair(x, dark); tache(x, dark, 0.9); } });
  P.minoti = make({ name: 'Minoti-di', skin: '#a87350', top: '#6f5a9a', wrap: '#e8b9a0', weave: border('#6f5a9a'), over: pallu('#e8b9a0', '#6f5a9a'), lash: true, hold: true, dress: x => { bun(x, dark); ear(x, '#a87350'); bindi(x); const band = curve([1, -37], [-15, -16], [5, 6], 9); ink(x, band, 7, 0.9, '#b9a88c'); ink(x, band, 5.500, 1, '#fbf5e6'); for (const e of [-6, 8]) wash(x, [[1, -36], [e - 3, -45], [e + 3, -43]], '#fbf5e6', { ...soft, blooms: 0 }); } });
  P.poltu = make({ name: 'Poltu', z: 0.7, skin: '#9a6644', top: '#e07a4a', low: '#4f6f8a', shoe: '#2f2a2c', dress: x => { ear(x, '#9a6644'); hair(x, dark); for (const p of [[[4, -30], [14, -23]], [[13, -31], [5, -22]]]) { ink(x, p, 6, 0.8, '#b9a88c'); ink(x, p, 4.500, 1, '#fdf3dc'); } } });
  P.khokon = make({ name: 'Khokon', skin: '#8a583c', top: '#5f8fa0', low: '#6a5a48', shoe: '#8a583c', over: muffler('#c8402f', '#f7dfc4'), dress: x => { ear(x, '#8a583c'); hair(x, dark); tache(x, dark, 0.9); } }); // the thief, once everybody knows him
  P.nitai = make({ name: 'Nitai-dadu', skin: '#b07c58', top: '#8a7a68', wrap: '#efe6d2', brow: '#e6dfd2', carry: 'bag', over: muffler('#3f8f7a', '#f3ead6'), dress: x => { ear(x, '#b07c58'); hair(x, '#efe9dd'); tache(x, '#efe9dd', 1.200); specs(x); wash(x, smooth([[-14, 2], [0, 7], [14, 3], [15, 10], [0, 14], [-15, 9]]), '#3f8f7a', { ...soft, blooms: 1 }); } });
  P.bimal = make({ name: 'Bimal', skin: '#8a583c', top: '#5f8fa6', wrap: '#b8664a', weave: checks('#f0dcc0'), hold: true, dress: x => { ear(x, '#8a583c'); hair(x, dark); tache(x, dark, 0.7); } }); P.bimal.ha = part(18, 18, 9, 9, x => { wash(x, ell(0, 0, 6, 5.500, 10), '#fbf5e6', soft); ink(x, [[-4, -2], [4, 1]], 1, 0.6); ink(x, [[-4, 2], [3, 4]], 1, 0.6); });
  S = STALLS.map((_, i) => part(172, 100, 86, 88, x => counter(x, i))); cover = part(172, 80, 86, 68, covered);
  P.bapi = make({ name: 'Bapi', skin: '#8f5d40', top: '#4f7fa8', low: '#54606e', shoe: '#2f2a2c', over: muffler('#e2a63a', '#7a3a2c'), dress: x => { ear(x, '#8f5d40'); hair(x, dark); wash(x, smooth([[15, -24], [4, -29], [-8, -26], [-17, -17], [-16, -27], [-8, -36], [4, -37], [13, -32]]), dark, { ...soft, blooms: 0 }); } });
  // the four who play in the mango grove
  const knit = (a, b) => x => { for (let i = 0; i < 4; i++) ink(x, curve([-13, -35 + i * 10], [0, -32 + i * 10], [13, -35 + i * 10], 5), 4, 0.85, i % 2 ? b : a); }, frill = col => x => { ink(x, curve([-19, 16], [0, 20], [19, 16], 7), 3, 0.9, col); for (const [a, b] of [[-7, 5], [5, 3], [-1, 12], [11, 12], [-13, 13]]) wash(x, ell(a, b, 1.9, 1.9, 7), col, { ...soft, blooms: 0, under: false }); };
  P.montu = make({ name: 'Montu', z: 0.76, skin: '#96613f', top: '#3f7fa0', low: '#8a6a4c', shin: '#96613f', shoe: '#4a3a34', over: knit('#f0c65a', '#f3ead6'), dress: x => { ear(x, '#96613f'); hair(x, dark); wash(x, smooth([[-8, -32], [-10, -38], [-3, -37], [1, -42], [5, -37], [13, -38], [14, -30], [2, -32]]), dark, { ...soft, blooms: 0 }); } });
  P.jhumpa = make({ name: 'Jhumpa', z: 0.74, skin: '#a87350', top: '#d8504a', wrap: '#f0b83a', frock: true, weave: frill('#d8504a'), shoe: '#7a3a4c', lash: true, dress: x => { for (const [a, b] of [[-17, -6], [-19, 1], [-20, 8]]) wash(x, ell(a, b, 4.6, 4.6, 9), dark, { ...soft, blooms: 0 }); for (const d of [-4, 4]) wash(x, [[-20, 13], [-20 + d * 1.7, 8], [-20 + d * 1.9, 18]], '#e0453a', { ...soft, blooms: 0 }); ear(x, '#a87350'); hair(x, dark); for (const d of [-5, 5]) wash(x, ell(-12 + d * 0.8, -31 + d * 0.5, 4, 3.2, 8), '#e0453a', { ...soft, blooms: 0 }); } });
  P.phuli = make({ name: 'Phuli', z: 0.68, skin: '#b07a55', top: '#8a6ab0', wrap: '#ee8fa6', frock: true, weave: frill('#fbf5e6'), shoe: '#4f7f8a', lash: true, dress: x => { wash(x, smooth([[-7, -20], [-17, -18], [-19, -6], [-16, 1], [-9, 0], [-7, -8]]), dark, soft); hair(x, dark); ink(x, curve([-17, -22], [-4, -36], [14, -32], 8), 3.4, 0.95, '#f6d04e'); for (let i = 0; i < 5; i++) wash(x, ell(-9 + Math.cos(i * 1.257) * 3, -32 + Math.sin(i * 1.257) * 3, 2.3, 2.3, 7), '#fbf5e6', { ...soft, blooms: 0, under: false }); wash(x, ell(-9, -32, 1.7, 1.7, 7), '#ef9428', { ...soft, blooms: 0, under: false }); } });
  P.laltu = make({ name: 'Laltu', z: 0.58, skin: '#8d5a3e', top: '#5f9a5a', low: '#6a5a86', shoe: '#c8402f', over: knit('#f3ead6', '#f0c65a'), dress: x => { // every Bengali winter needs a monkey cap
    wash(x, ell(-3, -40, 5, 4.6, 10), '#f0c65a', { ...soft, amt: 0.09 }); wash(x, smooth([[17, -25], [7, -27], [-3, -23], [-7, -14], [-6, -4], [3, 0], [11, -1], [9, 7], [-8, 9], [-16, 0], [-19, -14], [-17, -27], [-9, -36], [3, -38], [14, -34]]), '#c23f4c', { ...soft, a: 0.95, blooms: 3 });
    ink(x, curve([-18, -18], [-5, -29], [17, -27], 7), 2.6, 0.9, '#f3ead6'); } });
  // the people who build the brick house
  P.karim = make({ name: 'Karim-mistri', skin: '#96613f', top: '#efe3c8', wrap: '#5a7f8a', weave: checks('#e8e2d0'), brow: '#8f8781', trowel: true, over: muffler('#c8402f', '#f7dfc4'), dress: x => { ear(x, '#96613f'); hair(x, '#8f8781'); tache(x, '#8f8781', 1.1); wash(x, smooth([[16, -27], [2, -28], [-14, -22], [-15, -31], [-4, -39], [10, -38]]), '#fbf6ea', soft); } });
  P.shibu = make({ name: 'Shibu', skin: '#7f5036', top: '#f3ead6', low: '#6a7a52', sleeve: '#7f5036', shin: '#7f5036', dress: x => { ear(x, '#7f5036'); hair(x, dark); wash(x, smooth([[17, -25], [2, -28], [-15, -21], [-15, -27], [2, -34], [17, -31]]), '#e2a63a', { ...soft, blooms: 1 }); wash(x, [[-14, -25], [-24, -30], [-22, -21], [-15, -21]], '#e2a63a', { ...soft, blooms: 0 }); } });
  P.moyna = make({ name: 'Moyna', skin: '#8a583c', top: '#e2a63a', wrap: '#b8475c', over: pallu('#b8475c', '#f0dfb8'), lash: true, dress: x => { bun(x, dark); ear(x, '#8a583c'); bindi(x); wash(x, ell(-19, -29, 3.6, 3.2, 7), '#fbf5e6', { ...soft, blooms: 0 }); } });
  P.lakhan = make({ name: 'Lakhan', skin: '#6f4630', top: '#5f8f7a', wrap: '#d8b47e', weave: checks('#8c3a30'), dress: x => { ear(x, '#6f4630'); hair(x, dark); tache(x, dark, 0.8); turban(x, '#4f7fa8'); } });
  P.subal = make({ name: 'Subal', skin: '#96613f', top: '#f1e8d4', wrap: '#7f97a6', weave: checks('#efe6d2'), brow: '#f3efe6', over: muffler('#4f7fa8', '#f3ead6'), dress: x => { ear(x, '#96613f'); hair(x, '#f0ebe0'); tache(x, '#f0ebe0', 1.2); } }); // the paperwala before him
  P.malati = make({ name: 'Malati', skin: '#a06a48', top: '#3f7f6a', wrap: '#e6b04a', weave: border('#3f7f6a'), over: pallu('#e6b04a', '#3f7f6a'), lash: true, carry: 'bag', dress: x => { bun(x, dark); ear(x, '#a06a48'); bindi(x); wash(x, ell(-19, -29, 3.6, 3.2, 7), '#f08a7a', { ...soft, blooms: 0 }); } });
  P.joba = make({ name: 'Joba', skin: '#a87350', top: '#3f8f7a', low: '#f0e6d4', over: pallu('#e88a9a', '#3f8f7a'), lash: true, dress: x => { bun(x, dark); ear(x, '#a87350'); bindi(x); } });
}
const shadeLeg = { '#efe6d6': '#ddd2c0', '#bd8152': '#a56d42', '#6a6270': '#575060' }; let S = null, cover = null;

/* ---------- posing ---------- */
const outline = (c, p, w, col) => { line(c, p, w + 1.4, 'rgba(74,48,34,.45)'); line(c, p, w, col); };
// o: { dir, step, walk, talk, blink, hi, hold }
function person(c, f, x, y, o, t) {
  const w = o.walk || 0, st = o.step || 0, hop = o.hi > 0 ? Math.abs(Math.sin(o.hi * 9)) * 5 * o.hi : 0, bob = Math.abs(Math.sin(st)) * 2.4 * w, br = Math.sin(t * 1.8 + x) * 0.5;
  c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(2, 1, 25 * f.z, 4 * f.z, 0, 0, 7); c.fill();
  c.scale((o.dir || 1) * f.z, f.z); c.translate(0, -hop); c.rotate(Math.sin(st) * 0.02 * w);
  const hip = [0, -45 - bob], neck = [1, -88 - bob - br], sh = [1, -80 - bob - br], leg = (p, q) => { const ft = [Math.sin(st + p) * 14 * w + q, -4 - Math.max(0, Math.cos(st + p)) * 6 * w], l = bend(hip, ft, 21, 21, -1); put(c, f.th, ...hip, l.a1); put(c, f.sh, ...l.m, l.a2); put(c, f.shoe, ft[0], ft[1]); };
  const arm = (h, d = 1) => { const b = bend(sh, h, 20, 21, d); put(c, f.up, ...sh, b.a1); put(c, f.fo, ...b.m, b.a2); put(c, f.ha, ...b.end); return b.end; }, sw = Math.sin(st) * 13 * w;
  if (f.carry === 'school') { c.fillStyle = '#c8553c'; c.strokeStyle = 'rgba(74,40,30,.6)'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(-25, -84 - bob, 18, 32, 6); c.fill(); c.stroke(); c.fillStyle = '#e2b04a'; c.fillRect(-25, -68 - bob, 11, 9); }
  arm([5 + sw, -44 - bob]); leg(Math.PI, 4); leg(0, -4);
  if (f.wrapped) put(c, f.wrapped, ...hip, 0, 1 + Math.abs(Math.sin(st)) * 0.1 * w, 1);
  put(c, f.torso, ...hip, 0, 1, 1 + br * 0.01);
  const nod = Math.sin(t * 0.9 + x) * 0.035 + (o.talk ? Math.sin(t * 9) * 0.04 : 0), hk = HEAD * (f.z < 0.8 ? 1.12 : 1);
  c.save(); c.translate(...neck); c.scale(hk / HEAD, hk / HEAD); put(c, f.hd, 0, 0, nod, HEAD, HEAD); face(c, 0, 0, nod, { blink: o.blink, brow: f.brow, lash: f.lash, mouth: o.talk ? Math.abs(Math.sin(t * 11)) : o.hi > 0 ? 0.6 : 0 }); c.restore();
  if (o.load) { // on the head, on a ring of cloth, with one hand up to steady it
    const y = neck[1] - 45; c.save(); c.translate(1, y); c.rotate(nod * 0.6); c.fillStyle = '#e8dcc0'; c.strokeStyle = 'rgba(74,48,34,.6)'; c.lineWidth = 1.1; c.beginPath(); c.ellipse(0, 1, 13, 3.6, 0, 0, 7); c.fill(); c.stroke();
    if (o.load === 'bricks') for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) { c.fillStyle = (i + j) % 2 ? '#c2634a' : '#ad4d37'; c.beginPath(); c.roundRect(-19 + i * 19 + (j % 2), -9 - j * 7.6, 18, 7, 1); c.fill(); c.stroke(); }
    else { c.fillStyle = o.load === 'mortar' ? '#a3a4a4' : '#8f5236'; c.beginPath(); c.ellipse(0, -9, 17, 8, 0, Math.PI, 0); c.fill(); c.fillStyle = '#6f757a'; c.beginPath(); c.moveTo(-21, -10); c.lineTo(21, -10); c.quadraticCurveTo(14, 1, 0, 1); c.quadraticCurveTo(-14, 1, -21, -10); c.fill(); c.stroke(); } c.restore();
    arm([-20, y + 2], -1);
  }
  else if (o.dig) { // a kodal, the short broad hoe: up in front of him, and down
    const k = (Math.sin(o.dig) + 1) / 2, u = 0.75 - k * 1.95, h = [21 - k * 2, -54 - k * 20 - bob], e = [h[0] + Math.cos(u) * 36, h[1] + Math.sin(u) * 36]; line(c, [[h[0] - Math.cos(u) * 12, h[1] - Math.sin(u) * 12], e], 3.6, '#8a5f38'); c.save(); c.translate(...e); c.rotate(u + 1.5); c.fillStyle = '#8d9296'; c.strokeStyle = '#4c4f54'; c.lineWidth = 1; c.beginPath(); c.moveTo(-4, -4); c.lineTo(5, -4); c.lineTo(8, 14); c.lineTo(-6, 14); c.closePath(); c.fill(); c.stroke(); c.restore(); arm(h);
  }
  else if (o.hammer) { const k = Math.abs(Math.sin(o.hammer * 3.2)), h = [19, -48 - k * 26 - bob]; line(c, [h, [h[0] + 15, h[1] + 7 - k * 16]], 3, '#8a5f38'); c.fillStyle = '#5f666c'; c.fillRect(h[0] + 11, h[1] + 3 - k * 16, 9, 12); arm(h); }
  else if (f.trowel) { const e = arm([19 + Math.sin(t * 1.3 + x) * 3, -66 + Math.cos(t * 1.7 + x) * 3 - bob]); line(c, [e, [e[0] + 6, e[1] - 5]], 3, '#8a5f38'); c.fillStyle = '#b9bfc2'; c.strokeStyle = '#4c4f54'; c.lineWidth = 1; c.beginPath(); c.moveTo(e[0] + 5, e[1] - 8); c.lineTo(e[0] + 22, e[1] - 13); c.lineTo(e[0] + 9, e[1] - 1); c.closePath(); c.fill(); c.stroke(); }
  else if (o.hi > 0) arm([37 + Math.sin(t * 13) * 3, -101 + Math.cos(t * 13) * 4]);
  else if (f.carry === 'pot') { c.fillStyle = '#d2a044'; c.strokeStyle = '#7a5416'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(15, -47 - bob, 13, 12, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.ellipse(15, -61 - bob, 7, 3, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(255,246,210,.6)'; c.beginPath(); c.ellipse(19, -51 - bob, 2.4, 4, 0.4, 0, 7); c.fill(); arm([19, -54 - bob]); }
  else if (f.carry === 'ektara') { // one string is enough
    const y0 = -60 - bob, tw = Math.sin(t * 14) * 0.8; line(c, [[15, y0], [20, y0 - 44]], 2.6, '#8a5a30'); line(c, [[27, y0], [20, y0 - 44]], 2.6, '#8a5a30'); line(c, [[21, y0 + 4], [20.500 + tw, y0 - 20], [20, y0 - 42]], 0.9, '#5b4a3c'); c.fillStyle = '#c98b4a'; c.strokeStyle = '#6b4422'; c.lineWidth = 1.2; c.beginPath(); c.ellipse(21, y0 + 8, 10, 11, 0, 0, 7); c.fill(); c.stroke(); arm([17, y0 - 8 + tw]);
    for (let i = 0; i < 2; i++) { const k = (t * 0.35 + i / 2) % 1; c.save(); c.globalAlpha *= Math.sin(k * Math.PI) * 0.8; c.translate(30 + k * 16 + Math.sin(k * 7) * 4, y0 - 50 - k * 34); c.scale(o.dir || 1, 1); c.fillStyle = '#8c3a30'; c.font = '17px Georgia,serif'; c.fillText(i ? '\u266a' : '\u266b', 0, 0); c.restore(); } }
  else if (f.carry === 'hoe') { const h = [15, -62 - bob]; line(c, [[24, -52 - bob], [-32, -104 - bob]], 3.4, '#7a5432'); c.fillStyle = '#8d9296'; c.strokeStyle = '#4c4f54'; c.lineWidth = 1; c.beginPath(); c.moveTo(-32, -106 - bob); c.lineTo(-44, -92 - bob); c.lineTo(-35, -88 - bob); c.lineTo(-27, -101 - bob); c.closePath(); c.fill(); c.stroke(); arm(h); }
  else if (o.book) { const e = arm([18, -58 - bob]); c.save(); c.translate(e[0] + 2, e[1] - 3); c.rotate(-0.16); c.fillStyle = '#f2c94a'; c.strokeStyle = 'rgba(90,60,24,.8)'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(-5, -9, 21, 15, 2); c.fill(); c.stroke(); c.fillStyle = '#fffaf0'; c.fillRect(-1, -6, 14, 8); c.fillStyle = '#c8402f'; c.fillRect(1, -4, 10, 1.6); c.fillRect(1, -1, 6, 1.4); c.restore(); }
  else if (f.carry === 'sling') { const b = [15, -60 - bob]; outline(c, [[-5, -84 - bob], [2, -56 - bob], [16, -56 - bob]], 6, '#fbf5e6'); arm(b); outline(c, [[6, -86 - bob], [12, -58 - bob]], 5, '#fbf5e6'); }
  else if (o.hold || f.hold) arm([22 + Math.sin(t * 2 + x) * 3, -62 + Math.cos(t * 2.3 + x) * 3]);
  else { const e = arm([-1 - sw * (f.carry === 'bag' || f.carry === 'case' ? 0.3 : 1), -43 - bob]); if (f.carry === 'case') { c.save(); c.translate(...e); c.rotate(Math.sin(t * 1.7 + st) * 0.05); c.fillStyle = '#8a4f34'; c.strokeStyle = 'rgba(60,34,24,.8)'; c.lineWidth = 1.3; c.beginPath(); c.arc(0, 5, 5, Math.PI, 0); c.stroke(); c.beginPath(); c.roundRect(-17, 5, 34, 23, 3); c.fill(); c.stroke(); c.fillStyle = '#d8a95a'; for (const q of [-11, 8]) c.fillRect(q, 5, 3, 23); c.restore(); } if (f.carry === 'bag') { c.save(); c.translate(...e); c.rotate(Math.sin(t * 1.7 + st) * 0.07); line(c, [[-5, 10], [0, 0], [6, 10]], 1.6, '#6b4a30'); c.fillStyle = '#c9a25c'; c.strokeStyle = 'rgba(74,48,34,.6)'; c.lineWidth = 1.2; c.beginPath(); c.moveTo(-9, 9); c.lineTo(10, 9); c.lineTo(12, 30); c.lineTo(-11, 30); c.closePath(); c.fill(); c.stroke(); c.strokeStyle = '#6d9a55'; c.lineWidth = 3; for (const q of [-4, 1, 6]) { c.beginPath(); c.moveTo(q, 9); c.lineTo(q * 1.6, 0); c.stroke(); } c.restore(); } }
  c.restore();
}
// o: { dir, step, walk, graze, z, hi, bell, lie: 0 standing, 1 lying down asleep }
export const cattle = (c, kind, x, y, o, t) => cow(c, K[kind] || kind, x, y, o, t);
function cow(c, f, x, y, o, t) {
  const w = o.walk || 0, st = o.step || 0, z = o.z || 1, lie = o.lie || 0, down = lie > 0.5, bob = Math.abs(Math.sin(st)) * 1.6 * w - lie * (31 - Math.sin(t * 1.5 + x) * 0.9);
  c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(0, 1, 50 * z, 5 * z, 0, 0, 7); c.fill(); c.scale(o.dir * z, z);
  const leg = (q, p, col) => { const s = Math.sin(st + p) * 9 * w, up = Math.max(0, Math.cos(st + p)) * 5 * w; outline(c, [[q, -36], [q + s * 0.3, -19], [q + s, -4 - up]], 9, col); line(c, [[q + s - 1, -2 - up], [q + s + 3, -2 - up]], 5, '#4f423c'); };
  if (!down) { leg(-28, Math.PI, f.leg); leg(29, 0, f.leg); }
  const sw = Math.sin(t * 1.9 + x) * 7 * (1 - lie); outline(c, [[-46, -62 - bob], [-54 - lie * 4, -48 + lie * 30], [-53 + sw * 0.6 - lie * 8, -30 + lie * 25]], 3, f.leg); c.fillStyle = '#4a3f3a'; c.beginPath(); c.ellipse(-53 + sw * 0.8 - lie * 14, -25 + lie * 21, 3.4, 7, sw * 0.03 + lie * 1.3, 0, 7); c.fill();
  put(c, f.body, 0, -40 - bob); if (down) for (const p of [[[-33, -13], [-15, -5], [-31, -3]], [[30, -13], [48, -5], [31, -3]]]) { outline(c, p, 8, f.col); line(c, [p[2], [p[2][0] - 4, -3]], 5, '#4f423c'); } else { leg(-37, 0.3, f.col); leg(37, Math.PI + 0.3, f.col); }
  const g = o.graze || 0, hr = g * 0.75 + Math.sin(t * (g > 0.5 ? 5 : 0.9) + x) * 0.04 - (o.hi || 0) * 0.2, hx = mix(mix(47, 50, g), 49, lie), hy = mix(mix(-68, -46, g) - bob, -23, lie);
  c.save(); c.translate(hx, hy); c.rotate(mix(hr, 0.3 + Math.sin(t * 1.5 + x) * 0.015 - (o.hi || 0) * 0.12, lie)); put(c, f.head, 0, 0); c.strokeStyle = c.fillStyle = '#2b1b16';
  if (down || t % 4.7 < 0.16 || o.hi > 0.4) { c.lineWidth = 1.5; c.beginPath(); c.arc(12, -4, 2.8, 0.2, 2.9); c.stroke(); } else { c.beginPath(); c.ellipse(12, -4, 2.5, 3.2, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(13, -5.300, 1.050, 0, 7); c.fill(); }
  if (o.bell) { line(c, [[-10, 6], [-2, 17], [8, 13]], 2.6, '#c8402f'); c.fillStyle = '#e0b04a'; c.strokeStyle = '#7a5416'; c.lineWidth = 1; c.beginPath(); c.arc(-1, 20, 4, 0, 7); c.fill(); c.stroke(); } c.restore(); c.restore();
  if (lie === 1) { const k = (t * 0.33 + x * 0.01) % 1; c.save(); c.globalAlpha *= 1 - k; c.fillStyle = '#efe6d2'; c.font = '16px Vesper,serif'; c.fillText('z', x + o.dir * 66 * z + k * 9, y - 44 * z - k * 24); c.restore(); }
}
export function rickshaw(c, x, y, o, t) {
  c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.22)'; c.beginPath(); c.ellipse(8, 1, 84, 5, 0, 0, 7); c.fill(); c.scale(o.dir * 0.96, 0.96);
  const wheel = (q, r) => { c.strokeStyle = 'rgba(70,64,62,.6)'; c.lineWidth = 0.9; c.beginPath(); for (let i = 0; i < 10; i++) { const a = o.roll + i * 0.628; c.moveTo(q, -r - 2); c.lineTo(q + Math.cos(a) * r, -r - 2 + Math.sin(a) * r); } c.stroke(); c.strokeStyle = '#3b3636'; c.lineWidth = 3.6; c.beginPath(); c.arc(q, -r - 2, r, 0, 7); c.stroke(); c.strokeStyle = '#b9b2a4'; c.lineWidth = 1.2; c.beginPath(); c.arc(q, -r - 2, r - 2.500, 0, 7); c.stroke(); };
  const j = Math.sin(x / 11) * 0.7, f = P.rider, m = P.madan, blink = t % 4.3 < 0.13; c.translate(0, j);
  // hood, painted like every rickshaw hood in Bengal
  c.fillStyle = '#2f6f8c'; c.strokeStyle = 'rgba(30,44,60,.7)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(-74, -50); c.bezierCurveTo(-92, -112, -76, -164, -30, -164); c.bezierCurveTo(-8, -164, 4, -154, 8, -142); c.bezierCurveTo(-20, -146, -44, -132, -46, -50); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(240,220,160,.75)'; c.lineWidth = 2; for (const q of [0.3, 0.62]) { c.beginPath(); c.moveTo(-60, -52); c.quadraticCurveTo(-86 + q * 30, -120 - q * 20, -40 + q * 34, -163 + q * 8); c.stroke(); }
  c.strokeStyle = '#e2b04a'; c.lineWidth = 3; c.beginPath(); c.moveTo(8, -142); c.bezierCurveTo(-20, -146, -44, -132, -46, -50); c.stroke(); for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? '#c8402f' : '#f3ead6'; c.beginPath(); c.arc(2 - i * 11, -141 + i * i * 2.500, 3, 0, 7); c.fill(); }
  { const hip = [-34, -54], neck = [-31, -96 + Math.sin(t * 1.7) * 0.5], n = Math.sin(t * 1.1) * 0.05; for (const q of [0, 5]) { const l = bend(hip, [-6 + q, -26], 21, 21, -1); put(c, f.th, ...hip, l.a1); put(c, f.sh, ...l.m, l.a2); put(c, f.shoe, -6 + q, -26); }
    put(c, f.torso, ...hip, 0.04); put(c, f.hd, ...neck, n, HEAD * 0.94, HEAD * 0.94); c.save(); c.translate(...neck); c.scale(0.94, 0.94); face(c, 0, 0, n, { blink, lash: true, mouth: o.hi > 0 ? 0.6 : 0 }); c.restore();
    const b = bend([-33, -88], o.hi > 0 ? [-8, -120 + Math.sin(t * 13) * 5] : [-14, -62], 20, 21, 1); put(c, f.up, -33, -88, b.a1); put(c, f.fo, ...b.m, b.a2); put(c, f.ha, ...b.end); }
  wheel(-42, 27); wheel(68, 25);
  c.fillStyle = '#c8402f'; c.strokeStyle = 'rgba(74,30,24,.7)'; c.lineWidth = 1.3; c.beginPath(); c.roundRect(-76, -56, 58, 22, 6); c.fill(); c.stroke(); c.fillStyle = '#f3d27a'; for (let i = 0; i < 4; i++) { const q = -67 + i * 13; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(q + Math.cos(k * 1.257) * 3, -45 + Math.sin(k * 1.257) * 3, 1.7, 0, 7); c.fill(); } } line(c, [[-22, -34], [2, -24], [10, -24]], 4, '#5a4a42');
  const fr = '#7a3a5c'; line(c, [[-42, -29], [26, -28]], 3, fr); line(c, [[26, -28], [15, -60]], 3, fr); line(c, [[26, -28], [57, -66]], 3, fr); line(c, [[16, -56], [57, -64]], 3, fr); line(c, [[68, -27], [56, -76], [62, -82], [52, -84]], 3, '#8f8b86'); line(c, [[6, -63], [24, -62]], 6, '#4a3026');
  const hip = [14, -65], ped = s => [26 + Math.cos(o.ped + s) * 9, -28 + Math.sin(o.ped + s) * 9], sh = [28, -99 + Math.abs(Math.sin(o.ped)) * 0.8], neck = [30, -107];
  for (const s of [Math.PI, 0]) { const p = ped(s), l = bend(hip, [p[0] - 1, p[1] - 4], 23, 23, -1); put(c, m.th, ...hip, l.a1, 1.08); put(c, m.sh, ...l.m, l.a2, 1.05); put(c, m.shoe, p[0], p[1] - 1); if (s) line(c, [ped(0), ped(Math.PI)], 2.6, '#4c4643'); }
  put(c, m.torso, ...hip, 0.36); const n = Math.sin(t * 1.3) * 0.03; put(c, m.hd, ...neck, n, HEAD, HEAD); face(c, ...neck, n, { blink: (t + 1) % 3.9 < 0.13, mouth: o.hi > 0 ? 0.6 : 0 });
  const b = bend(sh, [54, -84], 20, 21, 1); put(c, m.up, ...sh, b.a1); put(c, m.fo, ...b.m, b.a2); put(c, m.ha, ...b.end);
  c.restore();
}

// Somebody on a bicycle. o: { roll, ped, talk, hi }
export function cyclist(c, key, x, y, o, t) {
  if (!P) return; const m = P[key], fr = '#3f7f8c'; c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.2)'; c.beginPath(); c.ellipse(4, 1, 66, 5, 0, 0, 7); c.fill();
  for (const q of [-40, 44]) { c.strokeStyle = 'rgba(70,64,62,.6)'; c.lineWidth = 0.9; c.beginPath(); for (let i = 0; i < 10; i++) { const a = o.roll + i * 0.628; c.moveTo(q, -28); c.lineTo(q + Math.cos(a) * 26, -28 + Math.sin(a) * 26); } c.stroke(); c.strokeStyle = '#3b3636'; c.lineWidth = 3.4; c.beginPath(); c.arc(q, -28, 26, 0, 7); c.stroke(); }
  line(c, [[-40, -28], [2, -27]], 3, fr); line(c, [[2, -27], [-10, -62]], 3, fr); line(c, [[-40, -28], [-9, -58]], 2.6, fr); line(c, [[2, -27], [33, -64]], 3, fr); line(c, [[-9, -58], [32, -62]], 3, fr); line(c, [[44, -28], [31, -76], [38, -82], [28, -84]], 3, '#8f8b86'); line(c, [[-19, -64], [0, -63]], 6, '#4a3026');
  const hip = [-10, -67], ped = s => [2 + Math.cos(o.ped + s) * 9, -27 + Math.sin(o.ped + s) * 9], br = Math.sin(t * 1.8) * 0.5, sh = [3, -101 - br], neck = [5, -109 - br];
  for (const s of [Math.PI, 0]) { const p = ped(s), l = bend(hip, [p[0] - 1, p[1] - 4], 23, 23, -1); put(c, m.th, ...hip, l.a1, 1.08); put(c, m.sh, ...l.m, l.a2, 1.05); put(c, m.shoe, p[0], p[1] - 1); if (s) line(c, [ped(0), ped(Math.PI)], 2.6, '#4c4643'); }
  put(c, m.torso, ...hip, 0.3); const n = Math.sin(t * 1.1) * 0.03 + (o.talk ? Math.sin(t * 9) * 0.04 : 0); put(c, m.hd, ...neck, n, HEAD, HEAD); c.save(); c.translate(...neck); face(c, 0, 0, n, { blink: (t + 1) % 4.1 < 0.13, brow: m.brow, mouth: o.talk ? Math.abs(Math.sin(t * 11)) : 0.5 }); c.restore();
  const b = bend(sh, o.hi > 0 ? [34 + Math.sin(t * 13) * 3, -122] : [29, -84], 20, 21, 1); put(c, m.up, ...sh, b.a1); put(c, m.fo, ...b.m, b.a2); put(c, m.ha, ...b.end); c.restore();
}

// The rope swing in the mango grove. a: who sits on it, or null. (x, y): where the ropes are tied. r: how long, ang: how far it has swung
export function swinging(c, a, x, y, r, ang, t) {
  if (!P) return; c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.16)'; c.beginPath(); c.ellipse(-Math.sin(ang) * r, G + 13 - y, 21, 3.4, 0, 0, 7); c.fill(); c.rotate(ang);
  const rope = q => { line(c, [[q * 0.5, 0], [q, r]], 2.8, 'rgba(90,64,36,.9)'); line(c, [[q * 0.5, 0], [q, r]], 1.4, '#d2aa66'); }; rope(-7);
  if (a) {
    const f = P[a.key], z = f.z, k = ang; c.save(); c.translate(0, r - 3); c.scale(z, z); c.rotate(-ang * 0.35);
    const hip = [-3, -3], neck = [-2, -46], sh = [-1, -38], out = 0.5 - k * 1.5; for (const q of [3, 0]) { const ft = [22 + out * 15 + q, 18 - out * 13], l = bend(hip, ft, 21, 21, -1); put(c, f.th, ...hip, l.a1); put(c, f.sh, ...l.m, l.a2); put(c, f.shoe, ...ft, -out * 0.6); }
    put(c, f.torso, ...hip); if (f.wrapped) put(c, f.wrapped, hip[0] + 1, hip[1] - 1, -0.62, 0.96, 0.92); const hi = a.hi > 0, n = Math.sin(t * 0.9) * 0.05, hk = 1.12; c.save(); c.translate(...neck); c.scale(hk, hk); put(c, f.hd, 0, 0, n, HEAD, HEAD); face(c, 0, 0, n, { blink: t % 4.1 < 0.13, lash: f.lash, mouth: hi ? 0.8 : 0.4 }); c.restore();
    const h = hi ? [22 + Math.sin(t * 13) * 4, -72] : [7 / z + 1, -30], b = bend(sh, h, 20, 21, 1); put(c, f.up, ...sh, b.a1); put(c, f.fo, ...b.m, b.a2); put(c, f.ha, ...b.end); c.restore();
  }
  rope(7); line(c, [[-13, r], [13, r]], 6, 'rgba(74,48,34,.8)'); line(c, [[-13, r], [13, r]], 4, '#b98d58'); c.restore(); if (a) label(c, x - Math.sin(ang) * r, y + r - 100, a, P[a.key].name);
}
// A battery toto: three small wheels, a flat roof and two benches face to face.
function toto(c, x, y, o, t) {
  c.save(); c.translate(x, y); c.lineCap = c.lineJoin = 'round'; c.fillStyle = 'rgba(66,44,70,.22)'; c.beginPath(); c.ellipse(0, 1, 98, 5, 0, 0, 7); c.fill(); c.scale(o.dir, 1); c.translate(0, Math.sin(x / 13) * 0.6);
  const line2 = 'rgba(38,56,50,.7)', shape = (col, pts, w = 1.4) => { c.fillStyle = col; c.strokeStyle = line2; c.lineWidth = w; c.beginPath(); pts(); c.fill(); c.stroke(); };
  const wheel = q => { shape('#3b3636', () => c.arc(q, -15, 14.5, 0, 7)); c.fillStyle = '#c9c4b8'; c.beginPath(); c.arc(q, -15, 7.5, 0, 7); c.fill(); c.strokeStyle = '#6a6460'; c.lineWidth = 1.8; c.beginPath(); for (let i = 0; i < 5; i++) { const a = o.roll * 1.8 + i * 1.257; c.moveTo(q, -15); c.lineTo(q + Math.cos(a) * 7, -15 + Math.sin(a) * 7); } c.stroke(); };
  for (const q of [-78, 36]) line(c, [[q + 7, -30], [q + 7, -158]], 3, '#8d9a94'); // far posts
  shape('#a8483a', () => c.roundRect(-78, -96, 11, 44, 5)); shape('#c8584a', () => c.roundRect(-76, -58, 36, 11, 4)); shape('#c8584a', () => c.roundRect(-2, -58, 30, 11, 4));
  const sit = (f, hx, hand, foot, lean, blink, mouth) => {
    const hip = [hx, -62], neck = [hx + 2 + lean * 34, -105 + Math.sin(t * 1.7 + hx) * 0.5], sh = [hx + lean * 26, -97], n = Math.sin(t * 1.1 + hx) * 0.045; for (const q of [0, 6]) { const l = bend(hip, [foot + q, -27], 22, 22, -1); put(c, f.th, ...hip, l.a1); put(c, f.sh, ...l.m, l.a2); put(c, f.shoe, foot + q, -27); }
    put(c, f.torso, ...hip, lean); put(c, f.hd, ...neck, n, HEAD, HEAD); face(c, ...neck, n, { blink, lash: f.lash, mouth }); const b = bend(sh, hand, 20, 21, 1); put(c, f.up, ...sh, b.a1); put(c, f.fo, ...b.m, b.a2); put(c, f.ha, ...b.end);
  };
  const hi = o.hi > 0; sit(P.joba, -58, hi ? [-32, -128 + Math.sin(t * 13) * 5] : [-38, -72], -28, 0.02, (t + 2) % 4.4 < 0.13, hi ? 0.6 : 0);
  shape('#d8a95a', () => c.roundRect(-34, -34 - 15, 24, 15, 3)); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#ef9428' : '#f0b83a'; c.beginPath(); c.arc(-32 + i * 4, -51 - (i % 2) * 3, 4, 0, 7); c.fill(); } // a basket of marigolds for the bajar
  line(c, [[74, -24], [62, -72], [54, -84]], 3.2, '#8f8b86'); sit(P.bapi, 16, [54, -83], 42, 0.1, (t + 1) % 3.9 < 0.13, hi ? 0.6 : 0); line(c, [[50, -85], [59, -82]], 4.5, '#3b3636');
  wheel(-52); wheel(76);
  shape('#2f8f7a', () => { c.moveTo(-88, -26); c.lineTo(-88, -58); c.quadraticCurveTo(-86, -64, -78, -62); c.lineTo(-34, -46); c.lineTo(-30, -30); c.lineTo(46, -30); c.lineTo(50, -24); c.lineTo(-36, -22); c.arc(-52, -15, 17, -0.4, Math.PI + 0.4, true); c.closePath(); });
  shape('#2f8f7a', () => { c.moveTo(48, -28); c.quadraticCurveTo(56, -62, 64, -94); c.lineTo(70, -94); c.quadraticCurveTo(90, -72, 94, -36); c.quadraticCurveTo(84, -36, 78, -32); c.quadraticCurveTo(62, -34, 58, -24); c.closePath(); });
  c.strokeStyle = '#f0c14a'; c.lineWidth = 3; c.beginPath(); c.moveTo(-85, -34); c.lineTo(-32, -36); c.moveTo(-28, -27); c.lineTo(44, -27); c.stroke(); for (const [a, b, k] of [[-74, -46, '#f3d27a'], [-56, -44, '#f08a7a'], [70, -62, '#f3d27a']]) { c.fillStyle = k; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(a + Math.cos(i * 1.257) * 3.4, b + Math.sin(i * 1.257) * 3.4, 2.1, 0, 7); c.fill(); } }
  shape('#fff3c4', () => c.ellipse(88, -56, 4.5, 6.5, 0.15, 0, 7)); shape('#d8402f', () => c.rect(-91, -46, 4, 9), 1); c.fillStyle = 'rgba(214,236,240,.35)'; c.strokeStyle = '#7f8c88'; c.lineWidth = 2; c.beginPath(); c.moveTo(66, -94); c.lineTo(52, -154); c.lineTo(46, -154); c.lineTo(60, -94); c.closePath(); c.fill(); c.stroke();
  line(c, [[-84, -60], [-84, -158]], 3.4, '#a9b4ae'); line(c, [[34, -30], [34, -158]], 3, '#a9b4ae');
  shape('#c8402f', () => { c.moveTo(-98, -154); c.quadraticCurveTo(-96, -168, -80, -169); c.lineTo(46, -169); c.quadraticCurveTo(62, -167, 66, -154); c.closePath(); }); for (let i = 0; i < 16; i++) { c.fillStyle = i % 2 ? '#f3ead6' : '#e2b04a'; c.beginPath(); c.arc(-93 + i * 10.3, -154, 5, 0, Math.PI); c.fill(); }
  c.restore();
}

/* ---------- who is where ---------- */
const actor = (key, x, y, o = {}) => ({ key, x, y, dir: 1, step: 0, walk: 0, hi: 0, tag: 0, ...o });
const VENDORS = ['kamala', 'nimai', 'rahim'], vendors = VENDORS.map((k, i) => actor(k, STALLS[i] + 4, G + 6, { dir: i === 1 ? 1 : -1 }));
const shoppers = [actor('lady', STALLS[0] + 88, G + 30, { dir: -1 }), actor('babu', STALLS[2] - 78, G + 32)];
// Three patients wait at the clinic door while it is light, a different three each day.
const ILL = ['gobinda', 'minoti', 'poltu', 'nitai', 'bimal'], patients = ILL.map(k => actor(k, 0, G + 24)); let queue = [];
export const isWaiting = k => queue.some(p => p.key === k);
const cows = [actor('white', 812, G + 34, { name: 'Lokkhi', bell: true, ph: 0 }), actor('brown', 1016, G + 36, { name: 'Lokkhi\'s calf', z: 0.62, dir: -1, ph: 3 })]; cows.forEach((k, i) => { k.home = k.x; k.face = k.dir; k.bed = [950, 1078][i]; k.lie = 0; }); // the calf sleeps beside her mother
let A = AT.mashi + 230, B = AT.lock - 230; const herd = { x: A + 90, dir: 1, v: 0, step: 0, rest: 0, next: 5 }, farmer = actor('kartik', 0, G + 38), bulls = [actor('white', 0, G + 26, { name: 'Raja' }), actor('brown', 0, G + 40, { name: 'Badshah', bell: true })];
const buffalo = { x: POND + 26, home: POND + 26, bed: POND - 184, face: -1, dir: 1, step: 0, walk: 0, lie: 0, hi: 0, tag: 0 }; let settled = false; // at night he leaves the pond and sleeps on the bank
// Dusk: walk to bed, then lie down. Morning: get up, then walk back.
function bedtime(a, dt, dark) {
  const to = dark ? a.bed : a.home, d = to - a.x; if (!settled) { a.x = to; a.lie = dark ? 1 : 0; return; }
  if (Math.abs(d) > 0.5) { if (a.lie > 0) { a.lie = Math.max(0, a.lie - dt * 0.6); return; } a.dir = Math.sign(d); a.walk = Math.min(1, a.walk + dt * 3); a.x += Math.sign(d) * Math.min(Math.abs(d), 26 * dt); a.step += dt * 3.4; a.graze = 0; return; }
  a.x = to; a.walk = Math.max(0, a.walk - dt * 3); if (!a.walk) { a.dir = a.face; a.lie = Math.max(0, Math.min(1, a.lie + (dark ? dt : -dt) * 0.6)); }
}
const rick = { toto: Math.random() < 0.5, on: false, next: 9 + Math.random() * 14, x: 0, dir: 1, roll: 0, ped: 0, hi: 0, tag: 0 };
const TRIPS = [['stranger'], ['shefali'], ['tuktuki', 'bablu'], ['baul']]; let trip = Math.floor(Math.random() * TRIPS.length), passers = [], nextTrip = 5 + Math.random() * 8;
const busy = new URLSearchParams(location.search).get('town') === '1'; if (busy) { rick.next = 1; nextTrip = 1; }

// w: { cam, vw, night, rain, talking }
export function stepTown(dt, w) {
  const L = w.cam - 130, R = w.cam + w.vw + 130, all = [...vendors, ...shoppers, ...cows, farmer, ...bulls, buffalo, rick, ...passers, ...patients]; for (const a of all) { a.hi = Math.max(0, a.hi - dt * 0.7); a.tag = Math.max(0, a.tag - dt * 0.45); }
  queue = w.night || w.dark ? [] : [0, 1, 2].map(i => Object.assign(patients[(w.day + i) % 5], { x: AT.doctor - 4 - i * 46 }));
  // the farmer walks his bullocks along the field, and lets them stop to eat. When the brick house begins, they move to the grass near the pump
  if (w.day >= 38 && A > 3000) { A = 1385; B = 1765; herd.x = A + 150; }
  herd.next -= dt; if (herd.next <= 0) { herd.rest = herd.rest ? 0 : 1; herd.next = herd.rest ? 5 + Math.random() * 5 : 7 + Math.random() * 7; }
  herd.v = mix(herd.v, herd.rest ? 0 : 26, Math.min(1, dt * 3)); herd.x += herd.v * herd.dir * dt; herd.step += herd.v * dt * 0.13; if ((herd.dir > 0 && herd.x > B - 110) || (herd.dir < 0 && herd.x < A + 110)) { if (!herd.rest) { herd.rest = 1; herd.next = 3; herd.turn = true; } } if (herd.turn && !herd.rest) { herd.dir *= -1; herd.turn = false; herd.x += herd.dir * 6; }
  const wk = Math.min(1, herd.v / 24); Object.assign(farmer, { x: herd.x - herd.dir * 104, dir: herd.dir, step: herd.step * 1.35, walk: wk }); bulls.forEach((b, i) => Object.assign(b, { x: herd.x + herd.dir * (i ? 0 : 58), dir: herd.dir, step: herd.step + i * 1.3, walk: wk, graze: mix(b.graze || 0, herd.rest && !herd.turn ? 1 : 0, Math.min(1, dt * 1.6)) }));
  for (const a of [...cows, buffalo]) bedtime(a, dt, w.dark); settled = true;
  cows.forEach(k => { k.ph += dt; k.graze = mix(k.graze || 0, !w.dark && !k.walk && k.ph % 13 < 8 ? 1 : 0, Math.min(1, dt * 1.6)); });
  if (!rick.on) { if (!w.night && !w.talking) rick.next -= dt; if (rick.next <= 0) { const right = Math.random() < 0.35; Object.assign(rick, { on: true, toto: !rick.toto, dir: right ? 1 : -1, x: right ? L : R }); } }
  else { const v = (rick.toto ? 128 : 92) * dt; rick.x += v * rick.dir; rick.roll += v / 27; rick.ped += v / 27 * 0.9; if (rick.x < L - 20 || rick.x > R + 20) { rick.on = false; rick.next = busy ? 2 : 22 + Math.random() * 26; } }
  if (!passers.length) { if (!w.night && w.rain < 0.3 && !w.talking) nextTrip -= dt; if (nextTrip <= 0) { const right = Math.random() < 0.4; trip = (trip + 1) % TRIPS.length; passers = TRIPS[trip].map((k, i) => actor(k, (right ? L : R) - (right ? 1 : -1) * i * 46, G + 60 + i * 5, { dir: right ? 1 : -1, walk: 1, v: P[k].z < 0.8 ? 44 : 38, step: i * 2 })); } }
  else { for (const p of passers) { const still = p.hi > 0; p.walk = mix(p.walk, still ? 0 : 1, Math.min(1, dt * 6)); p.x += p.v * p.dir * dt * p.walk; p.step += p.v * dt * 0.17 / P[p.key].z * p.walk; } if (passers.every(p => p.x < L - 60 || p.x > R + 60)) { passers = []; nextTrip = busy ? 2 : 14 + Math.random() * 20; } }
}
const RESIDENT = { lady: shoppers[0], babu: shoppers[1], kamala: vendors[0], nimai: vendors[1], rahim: vendors[2], ...Object.fromEntries(patients.map(p => [p.key, p])) };
export const resident = k => RESIDENT[k], passing = k => passers.some(p => p.key === k), cast = (c, a, t) => show(c, a, t, {});
export const strangerAt = () => passers.find(p => p.key === 'stranger') || null; // somebody Bhulu has never smelled before
export let touched = '';
const inView = (x, L, R, m = 110) => x > L - m && x < R + m;
function label(c, x, y, a, name) { if (!(a.tag > 0)) return; c.save(); c.globalAlpha = Math.min(1, a.tag * 3); c.font = '15px Rozha,Georgia,serif'; c.textAlign = 'center'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = '#fbf5e6'; c.fillStyle = '#a8432f'; y -= (1 - a.tag) * 8; c.strokeText(name, x, y); c.fillText(name, x, y); c.restore(); }
const blinkOf = (t, x) => (t + x * 0.013) % 4.1 < 0.13;
const show = (c, a, t, o) => { person(c, P[a.key], a.x, a.y, { ...a, blink: blinkOf(t, a.x), ...o }, t); label(c, a.x, a.y - 144 * P[a.key].z, a, P[a.key].name); };

// behind the lane: bajar, field, pond. who: stall-keeper talking now (or -1)
export function drawTown(c, t, L, R, night, who, talk, lunch) {
  if (!P) return;
  STALLS.forEach((x, i) => { if (!inView(x, L, R)) return; if (night || lunch) return put(c, cover, x, G + 12); show(c, vendors[i], t, { hold: true, talk: vendors[i].talk || (who === i ? talk : 0) }); put(c, S[i], x, G + 12); });
  if (!night && !lunch) for (const a of shoppers) if (!a.gone && inView(a.x, L, R)) show(c, a, t, { talk: a.talk || who < 0 && Math.sin(t * 0.7 + a.x) > 0.55 ? 1 : 0 });
  for (const p of queue) if (inView(p.x, L, R)) show(c, p, t, {});
  for (const k of cows) if (inView(k.x, L, R)) { cattle(c, K[k.key], k.x, k.y, k, t); label(c, k.x, k.y - 104 * (k.z || 1), k, k.name); }
  if (buffalo.x !== buffalo.home && inView(buffalo.x, L, R)) { // on his way out of the water, or asleep on the bank
    const x = buffalo.x, wade = Math.max(0, Math.min(1, (122 - Math.abs(x - POND)) / 60)); c.save(); if (wade) { c.beginPath(); c.rect(x - 90, G - 110, 190, mix(148, 128, wade)); c.clip(); } cattle(c, K.buff, x, G + 36 + wade * 34, buffalo, t); c.restore(); label(c, x, G - 62, buffalo, 'Kalu');
  } else if (inView(buffalo.x, L, R)) { // only his back and his opinions are above the water
    const x = buffalo.x, y = G + 15, b = Math.sin(t * 0.9) * 1.2; c.save(); c.beginPath(); c.rect(x - 90, y - 90, 190, 90); c.clip(); put(c, K.buff.body, x, y + 16 + b, 0, 0.9, 0.9); c.translate(x + 40, y - 14 + b - buffalo.hi * 6); c.rotate(-0.12 + Math.sin(t * 0.8) * 0.05); put(c, K.buff.head, 0, 0, 0, 0.95, 0.95); c.fillStyle = c.strokeStyle = '#241a1c'; if (t % 5 < 1.4) { c.lineWidth = 1.5; c.beginPath(); c.arc(11, -4, 2.6, 0.2, 2.9); c.stroke(); } else { c.beginPath(); c.ellipse(11, -4, 2.4, 3, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(12, -5.2, 1, 0, 7); c.fill(); } c.restore();
    c.strokeStyle = 'rgba(244,250,250,.65)'; c.lineWidth = 1.4; for (const q of [0, 0.5]) { const k = (t * 0.3 + q) % 1; c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(x + 4, y, 50 + k * 14, 4 + k * 4, 0, 0, Math.PI); c.stroke(); } c.globalAlpha = 1; label(c, x + 20, y - 60, buffalo, 'Kalu, on holiday');
  }
  if (!night && inView(herd.x, L, R, 220)) { cattle(c, K.white, bulls[0].x, bulls[0].y, bulls[0], t); show(c, farmer, t); cattle(c, K.brown, bulls[1].x, bulls[1].y, bulls[1], t); bulls.forEach(b => label(c, b.x, b.y - 104, b, b.name)); }
}
// on the lane itself, behind the paperwala
export function drawTraffic(c, t, L, R) {
  if (!P) return; for (const p of passers) if (inView(p.x, L, R)) show(c, p, t);
  if (rick.on && inView(rick.x, L, R, 130)) { (rick.toto ? toto : rickshaw)(c, rick.x, G + 78, rick, t); label(c, rick.x, G - 100, rick, rickName()); }
}
// the name of the sleeping animal that was touched, if any
export function napAt(x, y) {
  const a = [...cows, buffalo].find(a => a.lie > 0.5 && Math.abs(x - a.x) < 66 * (a.z || 1) && y < G + 42 && y > G + 36 - 62 * (a.z || 1)); if (!a) return ''; a.hi = a.tag = 1; return a.name || 'Kalu';
}
// returns what was touched, so the game can make its sound
export function townAt(x, y, night, lunch) {
  const hit = (a, w, h, base = a.y) => Math.abs(x - a.x) < w && y < base + 6 && y > base - h, poke = (a, s) => { a.hi = a.tag = 1; touched = a.name || (a === rick ? rickName() : a === buffalo ? 'Kalu, on holiday' : P[a.key].name); return s; };
  if (rick.on && hit(rick, 85, 160, G + 78)) return poke(rick, rick.toto ? 'peep' : 'ring'); for (const p of passers) if (hit(p, 26, 135 * P[p.key].z)) return poke(p, p.key === 'baul' ? 'song' : 'hello');
  if (!night) { for (const a of [...queue, ...(lunch ? [] : shoppers), farmer]) if (hit(a, 24, 135 * P[a.key].z)) return poke(a, 'hello'); for (const b of bulls) if (hit(b, 48, 90)) return poke(b, 'moo'); if (!lunch) for (const v of vendors) if (hit(v, 60, 135)) return poke(v, 'hello'); }
  for (const k of cows) if (hit(k, 50 * (k.z || 1), 90 * (k.z || 1))) return poke(k, k.z ? 'calf' : 'moo'); if (hit(buffalo, 66, 60, G + 18)) return poke(buffalo, 'low'); return null;
}
// From the thirtieth morning she leans at her window, a brush still in her hair.
export function drawNirupama(c, x, y, t, talk) {
  if (!P) return; const f = P.nirupama, n = Math.sin(t * 0.9) * 0.04 + (talk ? Math.sin(t * 9) * 0.03 : 0); c.save(); c.beginPath(); c.rect(x - 45, y - 90, 90, 90); c.clip(); c.translate(x, y); c.scale(-0.8, 0.8); put(c, f.torso, 0, 22); put(c, f.hd, 1, -20, n, HEAD, HEAD); face(c, 1, -20, n, { blink: (t + 2) % 4.4 < 0.13, brow: f.brow, lash: true, mouth: talk ? Math.abs(Math.sin(t * 11)) : 0 }); c.restore();
}
export const soon = () => Math.min(rick.on ? 99 : rick.next, passers.length ? 99 : nextTrip); // seconds until somebody turns into the lane
const rickName = () => rick.toto ? 'Bapi\'s toto' : 'Madan\'s rickshaw';
export const headlamp = () => rick.on && rick.toto ? [rick.x + rick.dir * 96, rick.dir] : null;
export const rickAt = () => rick.on ? rick.x + rick.dir * 90 : null;
export const vendorGreets = i => { vendors[i].hi = 1; };
// what he carries on the back for somebody
export function drawLoad(c, kind, x, y, t) {
  if (!kind) return; c.save(); c.translate(x, y + Math.sin(t * 8) * 0.3); c.strokeStyle = 'rgba(60,50,40,.65)'; c.lineWidth = 1.2; const e = (a, b, r, q, col, z = 0) => { c.fillStyle = col; c.beginPath(); c.ellipse(a, b, r, q, z, 0, 7); c.fill(); c.stroke(); };
  if (kind === 'gourd') { e(5, -8, 17, 8, '#a5c37a'); e(-13, -8, 9, 6, '#b4cf8b'); line(c, [[-21, -9], [-27, -13]], 2.6, '#5d7a3c'); }
  if (kind === 'fish') { e(0, -5, 24, 5, '#6f9a58'); e(0, -9, 18, 6, '#c3ccd2'); c.fillStyle = '#a9b4bc'; c.beginPath(); c.moveTo(-16, -9); c.lineTo(-27, -16); c.lineTo(-25, -3); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#2b1f1c'; c.beginPath(); c.arc(11, -10, 1.4, 0, 7); c.fill(); }
  if (kind === 'banana') for (let i = 0; i < 5; i++) { c.lineWidth = 7; c.strokeStyle = '#a57c22'; c.beginPath(); c.arc(-10 + i * 5, -20, 16, 0.5, 1.7); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#f0c840'; c.beginPath(); c.arc(-10 + i * 5, -20, 16, 0.5, 1.7); c.stroke(); }
  c.restore();
}
