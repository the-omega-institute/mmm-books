/* Film · From Taiji to Agency: Six Chapters, Six Checks · 从太极到立命：六章六算 (book omega-xuanxue).
   One scene per main chapter, each with one core result and one example that can be checked by hand.
   Every number on screen is computed below, exactly, and FILM.init checks it on load (a mismatch is a page error,
   which stops the render). Sources in the book:
     ch01 §1.3  four images x1x2 (x1 the bottom line), J(x) = x ⊕ 11, P1 = line 1 yang, P2 = line 2 yang;
     ch02 §2.3  hexagrams as F2^6, Hamming shells from Qian (1, 6, 15, 20, 15, 6, 1);
     ch03 §3.4  Z5 with 0 Wood … 4 Water, g(x) = x + 1, k(x) = x + 2, A(x) = 2x, A⁻¹(x) = 3x;
     ch04 §4.1  stems Z10 and branches Z12 stepped together, period 10 · 12 / gcd(12, 10) = 60, CRT Z60 ≅ Z5 × Z12;
     ch05 §5.4  Lo Shu 4 9 2 / 3 5 7 / 8 1 6, L − 1 = 3A + B, broken diagonals 24, 6, 18, 12;
     ch06 §6.3  one forecast (weights 2, 1), a cautious and a bold loss, expected losses 3 < 5 and 2 < 9.
   LEAN ✓ goes only to the theorems listed in film.json "lean" (leanChip refuses anything else); the arithmetic on
   screen carries the COMPUTED badge, and every symbol-to-structure match is tagged MODEL (an interpretation). */
'use strict';

/* ---------- exact data ---------- */
const XU = (() => {
  /* ch01: the four images; a state is the string x1x2 with x1 the bottom line */
  const IMG = ['00', '11', '01', '10'];                       // grouped by orbit: {00, 11}, {01, 10}
  const IMG_NAME = { '00': ['太阴', 'Tàiyīn'], '01': ['少阳', 'Shàoyáng'], '10': ['少阴', 'Shàoyīn'], '11': ['太阳', 'Tàiyáng'] };
  const J = s => s.split('').map(c => (c === '0' ? '1' : '0')).join('');
  const P1 = s => +s[0], P2 = s => +s[1];
  const bits2 = s => (+s[0]) | ((+s[1]) << 1);

  /* ch02: a hexagram is v in 0..63, bit i is line i + 1 (bit 0 the bottom line), 1 = yang; Qian = 63 */
  const pop = v => { let c = 0; for (let i = 0; i < 6; i++) c += (v >> i) & 1; return c; };
  const shells = Array.from({ length: 7 }, () => []);
  for (let v = 63; v >= 0; v--) shells[6 - pop(v)].push(v);  // k = lines that differ from Qian = yin lines
  const where = {};
  shells.forEach((sh, k) => sh.forEach((v, i) => { where[v] = [k, i]; }));
  const edges = [];
  for (let v = 0; v < 64; v++) for (let i = 0; i < 6; i++) { const w = v ^ (1 << i); if (w > v) edges.push([v, w]); }
  const binom = k => { let r = 1; for (let i = 0; i < k; i++) r = r * (6 - i) / (i + 1); return r; };

  /* ch03: Z5 */
  const g = x => (x + 1) % 5, k = x => (x + 2) % 5, A = x => (2 * x) % 5, Ai = x => (3 * x) % 5;
  const PHASE = [['木', 'Wood'], ['火', 'Fire'], ['土', 'Earth'], ['金', 'Metal'], ['水', 'Water']];

  /* ch04: stems and branches */
  const STEM = [['甲', 'Jiǎ'], ['乙', 'Yǐ'], ['丙', 'Bǐng'], ['丁', 'Dīng'], ['戊', 'Wù'], ['己', 'Jǐ'], ['庚', 'Gēng'],
    ['辛', 'Xīn'], ['壬', 'Rén'], ['癸', 'Guǐ']];
  const BRANCH = [['子', 'Zǐ'], ['丑', 'Chǒu'], ['寅', 'Yín'], ['卯', 'Mǎo'], ['辰', 'Chén'], ['巳', 'Sì'], ['午', 'Wǔ'],
    ['未', 'Wèi'], ['申', 'Shēn'], ['酉', 'Yǒu'], ['戌', 'Xū'], ['亥', 'Hài']];
  let period = 0;
  { let a = 0, b = 0; do { a = (a + 1) % 10; b = (b + 1) % 12; period++; } while (a || b); }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);

  /* ch05: Lo Shu, rows top to bottom */
  const LS = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  const LINES = [
    [[0, 0], [0, 1], [0, 2]], [[1, 0], [1, 1], [1, 2]], [[2, 0], [2, 1], [2, 2]],
    [[0, 0], [1, 0], [2, 0]], [[0, 1], [1, 1], [2, 1]], [[0, 2], [1, 2], [2, 2]],
    [[0, 0], [1, 1], [2, 2]], [[0, 2], [1, 1], [2, 0]]
  ];
  const BROKEN = [[[0, 1], [1, 2], [2, 0]], [[1, 0], [2, 1], [0, 2]], [[0, 1], [1, 0], [2, 2]], [[1, 2], [2, 1], [0, 0]]];
  const HI = LS.map(r => r.map(v => Math.floor((v - 1) / 3))), LO = LS.map(r => r.map(v => (v - 1) % 3));
  const sumOf = (M, line) => line.reduce((s, [r, c]) => s + M[r][c], 0);
  /* the eight symmetries of the square, as maps of (row, column) */
  const D4 = [
    (r, c) => [r, c], (r, c) => [c, 2 - r], (r, c) => [2 - r, 2 - c], (r, c) => [2 - c, r],
    (r, c) => [r, 2 - c], (r, c) => [2 - r, c], (r, c) => [c, r], (r, c) => [2 - c, 2 - r]
  ];
  const image = T => { const M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const [r2, c2] = T(r, c); M[r2][c2] = LS[r][c]; } return M; };
  const SQUARES = D4.map(image);

  /* ch06: one forecast, two losses (rows: hold, expand; columns: good year, bad year) */
  const WEIGHT = [2, 1];
  const LOSS = { cautious: { hold: [1, 1], expand: [0, 5] }, bold: { hold: [4, 1], expand: [0, 2] } };
  const E = (L, act) => WEIGHT[0] * L[act][0] + WEIGHT[1] * L[act][1];

  return { IMG, IMG_NAME, J, P1, P2, bits2, pop, shells, where, edges, binom, g, k, A, Ai, PHASE, STEM, BRANCH, period, gcd,
    LS, LINES, BROKEN, HI, LO, sumOf, SQUARES, WEIGHT, LOSS, E };
})();

const LEAN = {
  bool: 'D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.nonempty_iff_equiv_bool',
  xor: 'D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips',
  cube: 'D5/S3/Combinatorics/Graph/Hypercube.hypercube_regular',
  aut: 'D5/S3/FiniteGroups/CyclicPrimePowerAction.prime_automorphism_fixedPointFree',
  skew: 'D5/S1/Dynamics/PeriodicOrbits/SkewZModOrder.skew_minimalPeriod_zmod',
  crt: 'D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective',
  fate: 'D5/S3/ConceptDynamics/Decision/SamePredictionOppositeOptima.same_prediction_opposite_unique_optima'
};

/* every number the film shows, recomputed and checked */
FILM.init.push(() => {
  const E = window.FILM_ERRORS, X = XU;
  /* ch01: P1, P2 flip under J; their exclusive or does not */
  for (const s of X.IMG) {
    const j = X.J(s);
    if (X.P1(j) !== 1 - X.P1(s) || X.P2(j) !== 1 - X.P2(s)) E.push(`four images: J does not flip both lines at ${s}`);
    if ((X.P1(j) ^ X.P2(j)) !== (X.P1(s) ^ X.P2(s))) E.push(`four images: xor changes at ${s}`);
  }
  /* ch02 */
  const sizes = X.shells.map(s => s.length).join(',');
  if (sizes !== '1,6,15,20,15,6,1') E.push(`hexagram shells ${sizes}`);
  if (X.shells.some((s, k) => s.length !== X.binom(k))) E.push('hexagram shells differ from C(6, k)');
  if (X.edges.length !== 192) E.push(`hypercube edges ${X.edges.length}`);
  const deg = new Array(64).fill(0); X.edges.forEach(([a, b]) => { deg[a]++; deg[b]++; });
  if (deg.some(d => d !== 6)) E.push('a hexagram without six neighbours');
  if (X.edges.some(([a, b]) => Math.abs(X.pop(a) - X.pop(b)) !== 1)) E.push('an edge inside a shell');
  /* ch03 */
  for (let x = 0; x < 5; x++) {
    if (X.A(X.Ai(x)) !== x) E.push('A⁻¹ is not the inverse of A');
    if (X.A(X.g(X.Ai(x))) !== X.k(x)) E.push(`A ∘ g ∘ A⁻¹ ≠ k at ${x}`);
    if (X.A(x) === x && x !== 0) E.push(`A fixes ${x}`);
  }
  const pairs = new Set();
  for (let x = 0; x < 5; x++) for (const y of [X.g(x), X.k(x)]) pairs.add([Math.min(x, y), Math.max(x, y)].join());
  if (pairs.size !== 10) E.push(`pentagon and pentagram cover ${pairs.size} pairs, not 10`);
  /* ch04 */
  if (X.period !== 60 || 10 * 12 / X.gcd(12, 10) !== 60) E.push(`stem-branch period ${X.period}`);
  const seen = new Set(), crt = new Set();
  for (let t = 0; t < 60; t++) {
    const a = t % 10, b = t % 12;
    if ((a - b) % 2) E.push(`day ${t}: stem and branch of different parity`);
    seen.add(a * 12 + b); crt.add((t % 5) * 12 + (t % 12));
  }
  if (seen.size !== 60 || crt.size !== 60) E.push('the sixty days do not give sixty distinct pairs');
  if (seen.has(0 * 12 + 1)) E.push('Jia-Chou occurs');
  if (59 % 10 !== 9 || 59 % 12 !== 11 || 59 % 5 !== 4) E.push('day 59 is not Gui-Hai (4, 11)');
  /* ch05 */
  if (X.LINES.some(l => X.sumOf(X.LS, l) !== 15)) E.push('a Lo Shu line does not sum to 15');
  if (X.LINES.some(l => X.sumOf(X.HI, l) !== 3 || X.sumOf(X.LO, l) !== 3)) E.push('a Lo Shu digit line does not sum to 3');
  const broken = X.BROKEN.map(l => X.sumOf(X.LS, l)).join(',');
  if (broken !== '24,6,18,12') E.push(`broken diagonals ${broken}`);
  if (X.BROKEN.some(l => ![0, 6].includes(X.sumOf(X.HI, l)) && ![0, 6].includes(X.sumOf(X.LO, l)))) E.push('a broken diagonal without a digit sum of 0 or 6');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (3 * X.HI[r][c] + X.LO[r][c] + 1 !== X.LS[r][c]) E.push('L ≠ 3A + B + 1');
  const magic = M => X.LINES.every(l => X.sumOf(M, l) === 15);
  if (!X.SQUARES.every(magic) || new Set(X.SQUARES.map(m => m.flat().join())).size !== 8) E.push('the eight symmetric squares are not eight magic squares');
  let count = 0;
  const cell = new Array(9), used = new Array(10).fill(false);
  (function fill(i) {
    if (i === 9) { if (magic([cell.slice(0, 3), cell.slice(3, 6), cell.slice(6, 9)])) count++; return; }
    for (let v = 1; v <= 9; v++) {
      if (used[v]) continue;
      cell[i] = v;
      if (i % 3 === 2 && cell[i - 2] + cell[i - 1] + v !== 15) continue;
      used[v] = true; fill(i + 1); used[v] = false;
    }
  })(0);
  if (count !== 8) E.push(`${count} magic fillings of the grid, not 8`);
  /* ch06 */
  const c = X.LOSS.cautious, b = X.LOSS.bold;
  if (X.E(c, 'hold') !== 3 || X.E(c, 'expand') !== 5 || X.E(b, 'hold') !== 9 || X.E(b, 'expand') !== 2) E.push('expected losses changed');
  /* the citations: theorems listed in film.json */
  for (const gid of Object.values(LEAN)) { const r = leanCite(gid); if (!r || r.kind !== 'theorem') E.push(`film.json does not cite the theorem ${gid}`); }
});
Object.assign(FILM.speed, { open: 0.03, taiji: 0.012, cube: 0.016, wuxing: 0.014, ganzhi: 0.018, luoshu: 0.012, ming: 0.012, close: 0.025 });

/* ---------- drawing helpers ---------- */
const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(ch => SUBD[+ch]).join('');
function fadeIO(S, i = 0.5, o = 0.5) { return clamp(S.u / i) * clamp((S.d - S.u) / o); }
/* LEAN ✓ chip for one cited theorem, by its whole GID: short name large, the displayed label (Lean name or GID) small */
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0.003) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const size = o.size || 24, head = STR.en.lean || 'LEAN ✓', hs = Math.round(size * 0.72), wh = tw(head, hs, F.mono, 700, 1) + 18;
  fillBox(x, y - size * 0.95, wh, size * 1.25, C.lean, a);
  txt(head, x + 9, y - size * 0.12, { size: hs, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x + wh + 12, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  if (o.full !== false) {
    const maxW = o.maxW || 760;
    let fs = 15;
    while (fs > 10 && tw(r.label, fs, F.mono) > maxW) fs -= 0.5;
    txt(r.label, x, y + 26, { size: fs, fam: F.mono, c: C.lean, a: a * 0.72 });
  }
}
/* MODEL tag: the match of a classical symbol to a structure is an interpretation */
function modelTag(s, x, y, a, o = {}) {
  if (a <= 0.003) return;
  const head = 'MODEL · 模型诠释', hs = 15, sz = o.size || 18;
  const wh = tw(head, hs, F.zh, 700, 1) + 20, ws = tw(s, sz, F.zh, 400);
  const x0 = o.align === 'center' ? x - (wh + 12 + ws) / 2 : x;
  ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = rgba(C.argued, 0.9); ctx.fillRect(x0, y - 20, wh, 28);
  ctx.restore();
  txt(head, x0 + 10, y - 1, { size: hs, fam: F.zh, w: 700, c: C.white, a, ls: 1 });
  txt(s, x0 + wh + 12, y, { size: sz, fam: F.zh, c: C.white, a: a * 0.88 });
}
/* one line of a hexagram: yang solid, yin broken */
function yao(x, y, w, h, yang, col, a) {
  if (a <= 0.003) return;
  if (yang) fillBox(x, y, w, h, col, a);
  else { const gp = w * 0.22, s = (w - gp) / 2; fillBox(x, y, s, h, col, a); fillBox(x + s + gp, y, s, h, col, a); }
}
/* n stacked lines, bit i (from the bottom) yang when set; (x, y) the top left; o.hot: index of a highlighted line */
function hexStack(bits, n, x, y, w, o = {}) {
  const h = o.h || Math.max(4, Math.round(w * 0.13)), gp = o.gap || Math.round(h * 0.8), a = o.a == null ? 1 : o.a;
  for (let i = 0; i < n; i++) yao(x, y + (n - 1 - i) * (h + gp), w, h, (bits >> i) & 1, o.hot === i ? C.now : (o.c || C.white), a);
  return n * h + (n - 1) * gp;
}
function shortArrow(x1, y1, x2, y2, r1, r2, col, a, w = 2.5) {
  const d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d;
  arrow(x1 + ux * r1, y1 + uy * r1, x2 - ux * r2, y2 - uy * r2, col, a, w);
}
function disc(x, y, r, col, a, fill = 'rgba(4,10,24,0.85)', lw = 2) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.restore();
}
function cross(x, y, s, col, a, w = 3) { line(x - s, y - s, x + s, y + s, col, a, w); line(x - s, y + s, x + s, y - s, col, a, w); }

/* ---------- small icons for the six chapters (opening and poster) ---------- */
function icon(i, cx, cy, a) {
  if (a <= 0.003) return;
  if (i === 0) {        /* two poles and negation */
    disc(cx - 52, cy, 28, C.cyan, a); disc(cx + 52, cy, 28, C.mag, a);
    txt('0', cx - 52, cy + 10, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
    txt('1', cx + 52, cy + 10, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a });
    shortArrow(cx - 52, cy - 6, cx + 52, cy - 6, 30, 30, C.white, a * 0.8, 2); shortArrow(cx + 52, cy + 6, cx - 52, cy + 6, 30, 30, C.white, a * 0.8, 2);
  } else if (i === 1) { /* a hexagram (Tai: three yang lines below) */
    hexStack(7, 6, cx - 50, cy - 52, 100, { h: 11, gap: 7, a });
  } else if (i === 2) { /* pentagon and pentagram */
    const P = z => [cx + 56 * Math.cos(-Math.PI / 2 + z * TAU / 5), cy + 4 + 56 * Math.sin(-Math.PI / 2 + z * TAU / 5)];
    for (let z = 0; z < 5; z++) { const p = P(z), q = P(z + 1), s = P(z + 2); line(p[0], p[1], q[0], q[1], C.cyan, a, 2.5); line(p[0], p[1], s[0], s[1], C.mag, a * 0.9, 2); }
    for (let z = 0; z < 5; z++) { const p = P(z); dot(p[0], p[1], 9, 'w', a); }
  } else if (i === 3) { /* the stem-branch grid: only same-parity cells are ever visited */
    const s = 9;
    for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) fillBox(cx - 54 + c * s, cy - 45 + r * s, s - 1.5, s - 1.5, (r - c) % 2 ? C.dim : C.cyan, a * ((r - c) % 2 ? 0.18 : 0.75));
  } else if (i === 4) { /* the Lo Shu */
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      box(cx - 51 + c * 34, cy - 51 + r * 34, 34, 34, C.cyan, a * 0.5, 1);
      txt(String(XU.LS[r][c]), cx - 34 + c * 34, cy - 26 + r * 34, { size: 20, fam: F.mono, w: 700, align: 'center', c: XU.LS[r][c] === 5 ? C.now : C.white, a });
    }
  } else {              /* one forecast, two actions */
    dot(cx - 56, cy, 12, 'w', a);
    shortArrow(cx - 56, cy, cx + 50, cy - 40, 12, 4, C.cyan, a, 2.5); shortArrow(cx - 56, cy, cx + 50, cy + 40, 12, 4, C.mag, a, 2.5);
    txt('A', cx + 64, cy - 32, { size: 22, fam: F.mono, w: 700, c: C.cyan, a }); txt('B', cx + 64, cy + 50, { size: 22, fam: F.mono, w: 700, c: C.mag, a });
  }
}
const TILES = [
  ['01', 'TAIJI', '太极两仪', 'Yin and yang'],
  ['02', 'HEXAGRAMS', '六十四卦', 'the hexagrams'],
  ['03', 'FIVE PHASES', '五行生克', 'the five phases'],
  ['04', 'STEMS · BRANCHES', '天干地支', 'a sixty-day cycle'],
  ['05', 'LO SHU', '九宫洛书', 'a magic square'],
  ['06', 'FATE · AGENCY', '知命立命', 'and fate']
];
function tile(i, x, y, w, h, a, hot = 0) {
  if (a <= 0.003) return;
  const [n, en, zh] = TILES[i];
  panel(x, y, w, h, a, hot > 0 ? C.now : C.cyan, null);
  txt(n, x + 16, y + 34, { size: 22, fam: F.orb, w: 900, c: hot > 0 ? C.now : C.cyan, a });
  txt(en, x + 58, y + 32, { size: 15, fam: F.mono, w: 700, c: C.white, a: a * 0.85, ls: 1 });
  icon(i, x + w / 2, y + h / 2 + 4, a);
  txt(zh, x + w / 2, y + h - 22, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a });
}

/* ---------- OPEN: six systems ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.5);
  const up = ease(clamp((u - L0.s + 0.3) / 0.9));
  const ta = clamp(u / 0.5) * out, p = clamp(u / 1.4);
  const ty = lerp(470, 248, up), sc = lerp(1, 0.6, up);
  txt(`${DATA.book.code} · FILM`, W / 2, ty - 118 * sc, { size: 26 * lerp(1, 0.8, up), fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, ty, { size: 104 * sc, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 * sc });
  txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, ty + 78 * sc, { size: 40 * sc, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6 * sc, ab: 2 });
  /* the six chapters, each as it is named */
  const tw0 = 240, gap = 18, x0 = W / 2 - (6 * tw0 + 5 * gap) / 2;
  TILES.forEach((t, i) => {
    const q = Q(S, 0, t[3], 0.5);
    tile(i, x0 + i * (tw0 + gap), 380, tw0, 270, q * out, Q(S, 0, t[3], 0.3) * (1 - Q(S, 0, t[3], 0.6, 1.0)));
  });
  /* finite algebra; the match is a model */
  const f = Q(S, 1, 'finite algebra', 0.6) * out;
  txt('FINITE ALGEBRA · 有限代数 · CHECKABLE BY HAND · 可手算核验', W / 2, 722, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: f, ls: 2 });
  modelTag('symbol ↔ structure · 象数 ↔ 结构 · never a forecast · 不作占验', W / 2, 790, Q(S, 1, 'a model', 0.6) * out, { align: 'center', size: 20 });
};

/* ---------- TAIJI: atomic negation, the four images ---------- */
const IMG_Y = { '00': 352, '11': 424, '01': 540, '10': 612 };
SCENES.taiji = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [0, 'Lean proves', 'lean'], [1, null, 'computed'], [1, 'Lean proves that too', 'lean']]);
  modelTag('太极两仪 ↔ two-point negation · 二元否定', 140, 196, at(S, 0, 0.6, 0.6) * out);
  /* left: atomic negation */
  const la = clamp(u / 0.5) * out;
  panel(140, 228, 780, 590, la, C.cyan, 'ATOMIC NEGATION · 原子否定');
  txt('∀ x y,   y ≠ x  ↔  y = neg x', 530, 318, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: la, ab: 1 });
  txt('every state has exactly one other state', 530, 356, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: la });
  /* three states: a has two others, so no atomic negation (computed) */
  const t3 = Q(S, 0, 'exactly one other state', 0.6, 0.3) * out;
  if (t3 > 0) {
    const cx = 330, cy = 500, pa = [cx, cy - 70], pb = [cx - 80, cy + 60], pc = [cx + 80, cy + 60];
    shortArrow(pa[0], pa[1], pb[0], pb[1], 24, 24, C.mag, t3, 2.2); shortArrow(pa[0], pa[1], pc[0], pc[1], 24, 24, C.mag, t3, 2.2);
    [[pa, 'a'], [pb, 'b'], [pc, 'c']].forEach(([p, s]) => { disc(p[0], p[1], 22, C.dim, t3); txt(s, p[0], p[1] + 8, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.white, a: t3 }); });
    cross(cx, cy + 5, 22, C.mag, t3 * Q(S, 0, 'exactly one other state', 0.4, 1.0), 4);
    txt('3 states: a has two others', cx, 640, { size: 19, fam: F.mono, align: 'center', c: C.dim, a: t3 });
    txt('no atomic negation · computed', cx, 666, { size: 17, fam: F.mono, align: 'center', c: C.dim, a: t3 * 0.8 });
  }
  /* two poles: the Booleans */
  const t2 = Q(S, 0, 'Lean proves', 0.6) * out;
  if (t2 > 0) {
    const cx = 720, cy = 500, xa = cx - 90, xb = cx + 90;
    disc(xa, cy, 40, C.cyan, t2, 'rgba(4,10,24,0.85)', 3); disc(xb, cy, 40, C.mag, t2, 'rgba(4,10,24,0.85)', 3);
    txt('false', xa, cy + 7, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: t2 });
    txt('true', xb, cy + 7, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: t2 });
    txt('阴 yīn', xa, cy + 72, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: t2 });
    txt('阳 yáng', xb, cy + 72, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: t2 });
    shortArrow(xa, cy - 12, xb, cy - 12, 42, 42, C.white, t2, 2.4); shortArrow(xb, cy + 12, xa, cy + 12, 42, 42, C.white, t2, 2.4);
    txt('neg', cx, cy - 26, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.white, a: t2 });
    txt('X ≃ Bool', cx, 650, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: Q(S, 0, 'copy of the Booleans', 0.6) * out, ab: 2 });
  }
  leanChip(170, 740, LEAN.bool, Q(S, 0, 'Lean proves', 0.6, 0.4) * out, { size: 22, maxW: 720 });
  /* right: the four images under J(x) = x ⊕ 11 */
  const ra = at(S, 0, 0.6, 0.2) * out;
  panel(980, 228, 800, 590, ra, C.cyan, 'FOUR IMAGES · 四象 · J(x) = x ⊕ 11');
  const qJ = Q(S, 1, 'Flip both lines', 0.6), qP = Q(S, 1, 'Each line flips', 0.6), qX = Q(S, 1, 'exclusive or', 0.6);
  const cols = { g: 1006, x: 1080, nm: 1150, j: 1310, p1: 1460, p2: 1560, x2: 1670 };
  txt('x', cols.x, 290, { size: 20, fam: F.mono, w: 700, c: C.dim, a: ra });
  txt('J(x)', cols.j, 290, { size: 20, fam: F.mono, w: 700, c: C.dim, a: ra * qJ });
  txt('P₁', cols.p1, 290, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
  txt('P₂', cols.p2, 290, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
  txt('P₁ ⊕ P₂', cols.x2, 290, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
  line(1000, 306, 1760, 306, C.dim, ra * 0.6, 1);
  line(1000, 482, 1760, 482, C.dim, ra * 0.35, 1);
  XU.IMG.forEach((s, i) => {
    const y = IMG_Y[s], ri = ra * clamp((u - lineAt(S, 0).s - 0.4 - 0.25 * i) / 0.5), j = XU.J(s);
    if (ri <= 0) return;
    hexStack(XU.bits2(s), 2, cols.g, y - 26, 46, { h: 8, gap: 9, a: ri });
    txt(s, cols.x, y, { size: 30, fam: F.mono, w: 700, c: C.white, a: ri });
    txt(XU.IMG_NAME[s][0], cols.nm, y - 2, { size: 26, fam: F.zh, w: 700, c: C.white, a: ri });
    txt(XU.IMG_NAME[s][1], cols.nm + 62, y - 2, { size: 17, fam: F.mono, c: C.dim, a: ri });
    if (qJ > 0) {
      hexStack(XU.bits2(j), 2, cols.j, y - 26, 46, { h: 8, gap: 9, a: ri * qJ, c: C.cyan });
      txt(j, cols.j + 60, y, { size: 30, fam: F.mono, w: 700, c: C.cyan, a: ri * qJ });
    }
    const pv = (f, x) => {
      const v = f(s), w = f(j);
      txt(qP > 0 ? `${v} → ${w}` : String(v), x, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: qP > 0 ? C.mag : C.white, a: ri });
    };
    pv(XU.P1, cols.p1); pv(XU.P2, cols.p2);
    const xv = XU.P1(s) ^ XU.P2(s), xj = XU.P1(j) ^ XU.P2(j);
    if (qX > 0) fillBox(cols.x2 - 54, y - 30, 108, 42, rgba(C.now, 0.14), ri * qX);
    txt(qX > 0 ? `${xv} → ${xj}` : String(xv), cols.x2, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: qX > 0 ? C.now : C.white, a: ri });
  });
  txt('orbit {00, 11}', 1006, 466, { size: 15, fam: F.mono, c: C.dim, a: ra * qJ });
  txt('orbit {01, 10}', 1006, 652, { size: 15, fam: F.mono, c: C.dim, a: ra * qJ });
  txt('P₁: line 1 yang · P₂: line 2 yang · both flip, their xor does not', 1006, 694, { size: 18, fam: F.math, c: C.dim, a: ra * qP });
  leanChip(1006, 752, LEAN.xor, Q(S, 1, 'Lean proves that too', 0.6) * out, { size: 22, maxW: 740 });
};

/* ---------- CUBE: hexagrams as the corners of the 6-cube ---------- */
const CUBE = { x0: 196, dx: 142, cy: 500, dy: 26 };
const cubePos = v => { const [k, i] = XU.where[v], n = XU.shells[k].length; return [CUBE.x0 + k * CUBE.dx, CUBE.cy + (i - (n - 1) / 2) * CUBE.dy]; };
const HEX_NAME = { 63: ['乾', 'Qián'], 62: ['姤', 'Gòu'], 0: ['坤', 'Kūn'], 21: ['既济', 'Jìjì'] };
SCENES.cube = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [1, null, 'lean'], [2, null, 'computed']]);
  modelTag('六十四卦 ↔ 𝔽₂⁶ · yang = 1, yin = 0', 140, 196, at(S, 0, 0.6, 0.6) * out);
  /* vertices appear shell by shell, then the edges */
  const t0 = phraseAt(S, 0, 'Six lines'), t1 = phraseAt(S, 0, 'six-dimensional cube');
  const shellA = k => clamp((u - t0 - (t1 - t0) * k / 7) / 0.5) * out;
  const ea = clamp((u - t1) / 1.0) * out;
  /* focus: Qian, then two more corners, during line 1 */
  const L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  const f1 = at(S, 1, 0.5) * (1 - at(S, 2, 0.5, 0.3));
  const seq = [63, 21, 0], fi = Math.min(2, Math.max(0, Math.floor((u - L1.s - 1.6) / ((L1.e - L1.s - 1.6) / 3 + 0.3))));
  const focus = u < L1.s + 1.6 ? 63 : seq[fi];
  const nb = new Set(); for (let i = 0; i < 6; i++) nb.add(focus ^ (1 << i));
  /* shell highlight during line 2: the counts are read one by one */
  const c0 = phraseAt(S, 2, 'gives one'), c1 = phraseAt(S, 2, 'Sixty-four in all');
  const kk = u >= c0 ? Math.min(6, Math.floor((u - c0) / ((c1 - c0) / 7))) : -1;
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (const [a, b] of XU.edges) {
    const p = cubePos(a), q = cubePos(b), hot = f1 > 0 && (a === focus || b === focus);
    line(p[0], p[1], q[0], q[1], hot ? C.now : C.cyan, ea * (hot ? 0.25 + 0.75 * f1 : 0.16 * (1 - 0.5 * f1)), hot ? 2.6 : 1);
  }
  ctx.restore();
  for (let v = 0; v < 64; v++) {
    const [k] = XU.where[v], p = cubePos(v), a = shellA(k);
    const hot = f1 > 0 && (v === focus || nb.has(v)), lit = kk === k;
    dot(p[0], p[1], hot || lit ? 9 : 6.5, hot ? 'g' : lit ? 'c' : 'w', a * (hot || lit ? 1 : 0.75));
  }
  for (let k = 0; k < 7; k++) {
    txt(`k=${k}`, CUBE.x0 + k * CUBE.dx, 226, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: shellA(k) });
    const qa = u >= c0 + (c1 - c0) * k / 7 ? clamp((u - c0 - (c1 - c0) * k / 7) / 0.35) : 0;
    txt(String(XU.shells[k].length), CUBE.x0 + k * CUBE.dx, 808, { size: 38, fam: F.math, w: 700, align: 'center', c: kk === k ? C.now : C.white, a: qa * out });
  }
  /* labels of the focus corner */
  if (f1 > 0) {
    const p = cubePos(focus), nm = HEX_NAME[focus], right = XU.where[focus][0] === 6;
    const lw = tw(`${nm[0]} ${nm[1]}`, 22, F.zh, 700) + 16, lx = right ? p[0] - 8 - lw : p[0] + 8;
    fillBox(lx, p[1] - 40, lw, 34, C.bg, 0.8 * f1 * out);
    txt(`${nm[0]} ${nm[1]}`, p[0] + (XU.where[focus][0] === 6 ? -16 : 16), p[1] - 14, { size: 22, fam: F.zh, w: 700, align: XU.where[focus][0] === 6 ? 'right' : 'left', c: C.now, a: f1 * out });
  }
  /* right panel */
  const ra = at(S, 0, 0.6, 1.0) * out, px = 1250;
  panel(px, 228, 540, 590, ra, C.cyan, 'HEXAGRAM = CORNER · 卦即顶点');
  /* Qian → Gou: one changed line */
  hexStack(63, 6, px + 60, 290, 110, { h: 14, gap: 10, a: ra });
  txt('乾 Qián', px + 115, 460, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: ra });
  txt('111111', px + 115, 490, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: ra });
  const g1 = Q(S, 1, 'exactly six neighbours', 0.6) * out;
  arrow(px + 200, 360, px + 300, 360, C.now, g1, 3);
  txt('line 1', px + 250, 345, { size: 16, fam: F.mono, align: 'center', c: C.now, a: g1 });
  hexStack(62, 6, px + 330, 290, 110, { h: 14, gap: 10, a: g1, hot: 0 });
  txt('姤 Gòu', px + 385, 460, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: g1 });
  txt('011111', px + 385, 490, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: g1 });
  txt('every corner: degree 6', px + 30, 548, { size: 22, fam: F.mono, w: 700, c: C.white, a: g1 });
  leanChip(px + 30, 600, LEAN.cube, Q(S, 1, 'exactly six neighbours', 0.6, 0.2) * out, { size: 22, maxW: 480 });
  const g2 = at(S, 2, 0.6) * out;
  txt('C(6, k) = 1 · 6 · 15 · 20 · 15 · 6 · 1', px + 30, 690, { size: 22, fam: F.math, w: 700, c: C.white, a: g2 });
  txt('Σ = 64 = 2⁶ · edges = 64 · 6 / 2 = 192', px + 30, 730, { size: 22, fam: F.math, w: 700, c: C.cyan, a: Q(S, 2, 'Sixty-four in all', 0.6) * out });
  txt('counted here, corner by corner', px + 30, 768, { size: 16, fam: F.mono, c: C.dim, a: g2 });
};

/* ---------- WUXING: Z5, generation and overcoming, A(x) = 2x ---------- */
const WX = { cx: 520, cy: 536, R: 205 };
const wxAng = z => -Math.PI / 2 + z * TAU / 5;
const wxPos = (ang, r = WX.R) => [WX.cx + r * Math.cos(ang), WX.cy + r * Math.sin(ang)];
SCENES.wuxing = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves why', 'lean']]);
  modelTag('五行 ↔ ℤ₅ · 0 木 Wood … 4 水 Water', 140, 196, at(S, 0, 0.6, 0.6) * out);
  const na = clamp(u / 0.6) * out;
  const qg = Q(S, 0, 'Generation adds one', 0.8) * out, qk = Q(S, 0, 'overcoming adds two', 0.8) * out;
  const m = ease(Q(S, 1, 'Relabel by doubling', 2.6, 0.2));
  const morphOn = u >= phraseAt(S, 1, 'Relabel by doubling');
  /* fixed phase labels */
  for (let z = 0; z < 5; z++) {
    const [x, y] = wxPos(wxAng(z)), cs = Math.cos(wxAng(z));
    const al = cs > 0.3 ? 'left' : cs < -0.3 ? 'right' : 'center', lx = x + (al === 'left' ? 40 : al === 'right' ? -40 : 0);
    const ly = al === 'center' ? y - 70 : y + 4;
    txt(XU.PHASE[z][0], lx, ly, { size: 40, fam: F.zh, w: 900, align: al, c: C.white, a: na });
    txt(`${z} · ${XU.PHASE[z][1]}`, lx, ly + 28, { size: 16, fam: F.mono, w: 700, align: al, c: C.dim, a: na });
  }
  /* overcoming: the pentagram x → x + 2 (magenta) */
  for (let z = 0; z < 5; z++) {
    const p = wxPos(wxAng(z)), q = wxPos(wxAng(XU.k(z)));
    shortArrow(p[0], p[1], q[0], q[1], 26, 30, C.mag, qk * (morphOn ? 0.55 : 0.9), 2.4);
  }
  /* generation: the pentagon x → x + 1 (cyan), drawn on tokens that move under the relabelling x ↦ 2x */
  const tok = y => wxPos(wxAng(y) + m * y * TAU / 5);
  for (let y = 0; y < 5; y++) {
    const p = tok(y), q = tok(XU.g(y));
    shortArrow(p[0], p[1], q[0], q[1], 26, 30, C.cyan, qg, 3);
  }
  for (let z = 0; z < 5; z++) {
    const p = wxPos(wxAng(z));
    disc(p[0], p[1], 24, C.dim, na * (morphOn ? 0.5 : 1));
  }
  for (let y = 0; y < 5; y++) {
    const p = tok(y);
    disc(p[0], p[1], 24, m > 0 ? C.now : C.cyan, na, 'rgba(4,10,24,0.9)', 2.5);
    txt(String(m > 0.5 ? XU.A(y) : y), p[0], p[1] + 9, { size: 26, fam: F.math, w: 700, align: 'center', c: m > 0 ? C.now : C.white, a: na });
  }
  /* right panel: K5 split, the conjugation table, the fixed point */
  const px = 1010, ra = at(S, 0, 0.6, 0.6) * out;
  panel(px, 228, 780, 590, ra, C.cyan, 'A(x) = 2x · A ∘ g ∘ A⁻¹ = k');
  txt('g(x) = x + 1', px + 30, 290, { size: 26, fam: F.math, w: 700, c: C.cyan, a: qg });
  txt('k(x) = x + 2', px + 250, 290, { size: 26, fam: F.math, w: 700, c: C.mag, a: qk });
  txt('K₅: 10 pairs = 5 + 5', px + 480, 290, { size: 20, fam: F.math, w: 700, c: C.white, a: qk * Q(S, 0, 'overcoming adds two', 0.6, 0.8) });
  const ta = at(S, 1, 0.6, 0.3) * out;
  const tc = [px + 50, px + 170, px + 330, px + 490, px + 640];
  ['x', 'A⁻¹x = 3x', '+ 1', 'A(·) = 2·', 'k(x)'].forEach((h, i) => txt(h, tc[i], 350, { size: 20, fam: F.math, w: 700, align: 'center', c: C.dim, a: ta }));
  line(px + 20, 366, px + 740, 366, C.dim, ta * 0.6, 1);
  const L1 = lineAt(S, 1);
  for (let x = 0; x < 5; x++) {
    const y = 408 + x * 50, rx = ta * clamp((u - L1.s - 0.5 - 0.45 * x) / 0.4);
    const v1 = XU.Ai(x), v2 = XU.g(v1), v3 = XU.A(v2);
    [[x, C.white], [v1, C.white], [v2, C.white], [v3, C.now], [XU.k(x), C.mag]].forEach(([v, c], i) =>
      txt(`${v} ${XU.PHASE[v][0]}`, tc[i], y, { size: 24, fam: F.zh, w: 700, align: 'center', c, a: rx }));
    txt('✓', px + 720, y, { size: 22, fam: F.math, w: 700, align: 'right', c: C.cyan, a: rx });
  }
  /* A fixes only 0 */
  const fa = Q(S, 2, 'fixes only zero', 0.6) * out;
  txt('A:', px + 30, 680, { size: 24, fam: F.math, w: 700, c: C.white, a: fa });
  [0, 1, 2, 3, 4].forEach((x, i) => txt(`${x}↦${XU.A(x)}`, px + 90 + i * 92, 680, { size: 24, fam: F.math, w: 700, c: x === 0 ? C.now : C.white, a: fa }));
  txt('only 0 is fixed', px + 550, 680, { size: 20, fam: F.mono, w: 700, c: C.now, a: fa });
  leanChip(px + 30, 742, LEAN.aut, Q(S, 2, 'Lean proves why', 0.6, 0.2) * out, { size: 22, maxW: 720 });
};

/* ---------- GANZHI: stems and branches, period 60, CRT ---------- */
const GZ = { x0: 250, y0: 290, s: 44 };
SCENES.ganzhi = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [1, null, 'lean'], [1, 'only sixty', 'computed'], [2, 'also checked in Lean', 'lean']]);
  modelTag('天干地支 ↔ ℤ₁₀ × ℤ₁₂ · step (a, b) ↦ (a + 1, b + 1)', 140, 196, at(S, 0, 0.6, 0.6) * out);
  const ga = clamp(u / 0.6) * out, { x0, y0, s } = GZ, jc0 = Q(S, 1, 'only sixty', 0.6);
  /* headers */
  XU.BRANCH.forEach((b, c) => txt(b[0], x0 + c * s + s / 2, y0 - 12, { size: 22, fam: F.zh, w: 700, align: 'center', c: c === 1 && jc0 > 0 ? C.mag : C.white, a: ga * Q(S, 0, 'twelve branches', 0.5) }));
  XU.STEM.forEach((st, r) => txt(st[0], x0 - 14, y0 + r * s + s / 2 + 8, { size: 22, fam: F.zh, w: 700, align: 'right', c: r === 0 && jc0 > 0 ? C.mag : C.white, a: ga * Q(S, 0, 'ten stems', 0.5) }));
  /* the walk: day t lights (t mod 10, t mod 12) */
  const w0 = phraseAt(S, 0, 'one place a day'), w1 = phraseAt(S, 1, 'sixty days');
  const tf = 60 * clamp((u - w0) / Math.max(1, w1 - w0));
  const tn = Math.min(59, Math.floor(tf)), walking = u >= w0 && tf < 60;
  const ex = at(S, 2, 0.6, 1.0);
  for (let r = 0; r < 10; r++) for (let c = 0; c < 12; c++) {
    const x = x0 + c * s, y = y0 + r * s, same = (r - c) % 2 === 0;
    if (!same) { fillBox(x + 2, y + 2, s - 4, s - 4, C.dim, ga * 0.1); continue; }
    box(x + 2, y + 2, s - 4, s - 4, C.cyan, ga * 0.35, 1);
  }
  for (let t = 0; t < 60 && t <= tf; t++) {
    const r = t % 10, c = t % 12, x = x0 + c * s, y = y0 + r * s;
    const cur = walking && t === tn;
    fillBox(x + 3, y + 3, s - 6, s - 6, cur ? C.now : C.cyan, ga * (cur ? 0.95 : 0.42));
  }
  /* day 59: Gui-Hai, during line 2 */
  if (ex > 0) { const x = x0 + 11 * s, y = y0 + 9 * s; box(x - 2, y - 2, s + 4, s + 4, C.now, ex * out, 3); }
  /* Jia-Chou never occurs */
  const jc = Q(S, 1, 'only sixty', 0.6) * out;
  if (jc > 0) {
    const x = x0 + 1 * s + s / 2, y = y0 + s / 2;
    cross(x, y, 13, C.mag, jc, 3.5);
    txt('甲丑 Jiǎ-Chǒu (0, 1) · never occurs', x0 + 2 * s, y0 - 46, { size: 20, fam: F.zh, w: 700, c: C.mag, a: jc });
  }
  /* readout under the grid */
  const ro = clamp((u - w0) / 0.4) * out;
  const td = tf >= 60 ? (ex > 0 ? 59 : 59) : tn;
  const [sc, sp] = XU.STEM[td % 10], [bc, bp] = XU.BRANCH[td % 12];
  txt(`t = ${String(td).padStart(2, ' ')}`, x0, y0 + 10 * s + 44, { size: 26, fam: F.mono, w: 700, c: C.now, a: ro });
  txt(`${sc}${bc}`, x0 + 150, y0 + 10 * s + 46, { size: 30, fam: F.zh, w: 900, c: C.white, a: ro });
  txt(`${sp}-${bp} · (${td % 10}, ${td % 12})`, x0 + 220, y0 + 10 * s + 44, { size: 22, fam: F.mono, w: 700, c: C.white, a: ro });
  txt('60 of 120 pairs · stem ≡ branch (mod 2)', x0, y0 + 10 * s + 84, { size: 20, fam: F.mono, c: C.cyan, a: jc });
  /* right: skew period, then CRT */
  const px = 900, pa = at(S, 1, 0.6, -0.2) * out;
  panel(px, 228, 890, 286, pa, C.cyan, 'SKEW PERIOD · 斜积周期');
  txt('period = p · (q / gcd(q, S))', px + 30, 300, { size: 28, fam: F.math, w: 700, c: C.white, a: pa });
  txt('p = 10 (stem period) · q = 12 branches · S = 10 branch steps per stem round', px + 30, 336, { size: 17, fam: F.mono, c: C.dim, a: pa });
  txt('10 · (12 / gcd(12, 10)) = 10 · 6 = 60', px + 30, 392, { size: 34, fam: F.math, w: 700, c: C.now, a: Q(S, 1, 'ten times twelve', 0.6) * out, ab: 1 });
  leanChip(px + 30, 450, LEAN.skew, Q(S, 1, 'skew period theorem', 0.6, 0.2) * out, { size: 22, maxW: 820 });
  const ca = at(S, 2, 0.6, -0.2) * out;
  panel(px, 534, 890, 284, ca, C.cyan, 'CHINESE REMAINDER · 中国剩余');
  txt('ℤ/60 → ℤ/5 × ℤ/12 is a bijection · gcd(5, 12) = 1', px + 30, 600, { size: 26, fam: F.math, w: 700, c: C.white, a: ca });
  txt('癸亥 Guǐ-Hài: t = 59 ↦ (59 mod 5, 59 mod 12) = (4, 11)', px + 30, 652, { size: 24, fam: F.zh, w: 700, c: C.now, a: Q(S, 2, 'residue pairs', 0.6) * out });
  txt('stem 9 ≡ 4 (mod 5) and ≡ 11 (mod 2) · one day ↔ one residue pair', px + 30, 688, { size: 17, fam: F.mono, c: C.dim, a: Q(S, 2, 'residue pairs', 0.6, 0.5) * out });
  leanChip(px + 30, 750, LEAN.crt, Q(S, 2, 'also checked in Lean', 0.6) * out, { size: 22, maxW: 820 });
};

/* ---------- LUOSHU: eight lines of fifteen, base three, eight symmetries ---------- */
const LSG = { x0: 230, y0: 268, s: 140 };
function lsCell(r, c) { return [LSG.x0 + c * LSG.s + LSG.s / 2, LSG.y0 + r * LSG.s + LSG.s / 2]; }
function lineLabel(i) {
  /* where the sum of line i is written: right of rows, below columns, at the corners for diagonals */
  const { x0, y0, s } = LSG;
  if (i < 3) return [x0 + 3 * s + 34, y0 + i * s + s / 2 + 12, 'left'];
  if (i < 6) return [x0 + (i - 3) * s + s / 2, y0 + 3 * s + 44, 'center'];
  if (i === 6) return [x0 + 3 * s + 34, y0 + 3 * s + 44, 'left'];
  return [x0 - 30, y0 + 3 * s + 44, 'right'];
}
function miniGrid(M, x, y, cs, a, o = {}) {
  if (a <= 0.003) return;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const hot = o.hot && o.hot.some(([hr, hc]) => hr === r && hc === c);
    if (hot) fillBox(x + c * cs, y + r * cs, cs, cs, rgba(o.hc || C.now, 0.22), a);
    box(x + c * cs, y + r * cs, cs, cs, hot ? (o.hc || C.now) : C.cyan, a * (hot ? 0.9 : 0.4), 1);
    txt(String(M[r][c]), x + c * cs + cs / 2, y + r * cs + cs / 2 + cs * 0.17, { size: cs * 0.46, fam: F.mono, w: 700, align: 'center', c: hot ? (o.hc || C.now) : (o.c || C.white), a });
  }
}
SCENES.luoshu = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  modelTag('洛书九宫 Lo Shu ↔ a 3 × 3 array of 1 … 9', 140, 196, at(S, 0, 0.6, 0.6) * out);
  const ga = clamp(u / 0.6) * out, { x0, y0, s } = LSG;
  /* the eight lines, one after another, during line 0 */
  const l0 = phraseAt(S, 0, 'all eight lines'), step = 0.42;
  const cur = u >= l0 ? Math.floor((u - l0) / step) : -1;
  const L1 = lineAt(S, 1), L2 = lineAt(S, 2);
  /* during line 1 the focus line cycles through the eight lines */
  const c0 = phraseAt(S, 1, 'on every line'), cyc = u >= c0 && u < L2.s ? Math.floor((u - c0) / 0.9) % 8 : -1;
  const hotLine = cur >= 0 && cur < 8 ? cur : cyc;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const x = x0 + c * s, y = y0 + r * s;
    box(x + 4, y + 4, s - 8, s - 8, C.cyan, ga * 0.6, 1.5, 'rgba(4,10,24,0.6)');
  }
  if (hotLine >= 0) {
    const l = XU.LINES[hotLine], p = lsCell(...l[0]), q = lsCell(...l[2]);
    line(p[0], p[1], q[0], q[1], C.now, ga * 0.5, 34);
  }
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const [x, y] = lsCell(r, c), v = XU.LS[r][c];
    txt(String(v), x, y + 24, { size: 68, fam: F.orb, w: 900, align: 'center', c: v === 5 ? C.now : C.white, a: ga });
  }
  /* sums of the lines */
  XU.LINES.forEach((l, i) => {
    const a = (cur >= i ? clamp((u - l0 - i * step) / 0.3) : 0) * out * (1 - at(S, 2, 0.6, 0.2) * 0.6);
    const [x, y, al] = lineLabel(i);
    txt(i === 6 ? '15 ↘' : i === 7 ? '↙ 15' : '15', x, y, { size: 30, fam: F.orb, w: 900, align: al, c: hotLine === i ? C.now : C.cyan, a });
  });
  /* right: L − 1 = 3A + B */
  const px = 830, ra = at(S, 1, 0.6, -0.2) * out;
  panel(px, 228, 960, 590, ra, C.cyan, 'BASE THREE · 三进制 · L − 1 = 3A + B');
  const M1 = XU.LS.map(r => r.map(v => v - 1)), hl = cyc >= 0 ? XU.LINES[cyc] : null;
  const gx = [px + 50, px + 360, px + 640], gy = 320, cs = 62;
  txt('L − 1', gx[0] + 93, gy - 16, { size: 22, fam: F.math, w: 700, align: 'center', c: C.white, a: ra });
  txt('A = high digit', gx[1] + 93, gy - 16, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.white, a: ra * Q(S, 1, 'base three', 0.6) });
  txt('B = low digit', gx[2] + 93, gy - 16, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.white, a: ra * Q(S, 1, 'base three', 0.6) });
  miniGrid(M1, gx[0], gy, cs, ra, { hot: hl });
  txt('= 3 ·', gx[1] - 72, gy + 104, { size: 26, fam: F.math, w: 700, c: C.white, a: ra * Q(S, 1, 'base three', 0.6) });
  miniGrid(XU.HI, gx[1], gy, cs, ra * Q(S, 1, 'base three', 0.6), { hot: hl });
  txt('+', gx[2] - 46, gy + 104, { size: 30, fam: F.math, w: 700, c: C.white, a: ra * Q(S, 1, 'base three', 0.6) });
  miniGrid(XU.LO, gx[2], gy, cs, ra * Q(S, 1, 'base three', 0.6), { hot: hl });
  /* the current line, digit sums */
  const da = Q(S, 1, 'adds up to three', 0.6) * (1 - at(S, 2, 0.5)) * out;
  if (hl && da > 0) {
    const vs = M => hl.map(([r, c]) => M[r][c]);
    txt(`A: ${vs(XU.HI).join(' + ')} = 3     B: ${vs(XU.LO).join(' + ')} = 3`, px + 50, 590, { size: 28, fam: F.math, w: 700, c: C.now, a: da });
    txt(`line: ${hl.map(([r, c]) => XU.LS[r][c]).join(' + ')} = 3 · 3 + 3 + 3 · 1 = 15`, px + 50, 640, { size: 28, fam: F.math, w: 700, c: C.white, a: da * Q(S, 1, 'nine plus three', 0.6) });
  }
  /* line 2: the broken diagonals fail, and only eight fillings are magic */
  const ba = at(S, 2, 0.5) * out;
  if (ba > 0) {
    const b0 = phraseAt(S, 2, 'wrap-around diagonals'), bi = Math.min(3, Math.max(0, Math.floor((u - b0) / 0.8)));
    const bl = XU.BROKEN[bi], aMag = ba * (1 - Q(S, 3, 'Only eight fillings', 0.6) * 0.7);
    bl.forEach(([r, c]) => { const x = x0 + c * s, y = y0 + r * s; box(x + 10, y + 10, s - 20, s - 20, C.mag, aMag, 3); });
    const vals = bl.map(([r, c]) => XU.LS[r][c]), sum = vals.reduce((p, q) => p + q, 0);
    const hs = bl.map(([r, c]) => XU.HI[r][c]), ls = bl.map(([r, c]) => XU.LO[r][c]);
    const hS = hs.reduce((p, q) => p + q, 0), lS = ls.reduce((p, q) => p + q, 0);
    txt(`wrap-around: ${vals.join(' + ')} = ${sum} ≠ 15`, px + 50, 590, { size: 28, fam: F.math, w: 700, c: C.mag, a: ba });
    txt(`A: ${hs.join(' + ')} = ${hS}     B: ${ls.join(' + ')} = ${lS}`, px + 50, 632, { size: 24, fam: F.math, w: 700, c: C.white, a: ba * Q(S, 2, 'six or zero', 0.5) });
    /* the eight magic fillings: this square turned and flipped */
    const ea = Q(S, 3, 'Only eight fillings', 0.6) * out;
    XU.SQUARES.forEach((M, i) => miniGrid(M, px + 40 + i * 113, 676, 28, ea * clamp((u - phraseAt(S, 3, 'Only eight fillings') - 0.15 * i) / 0.4), { c: C.white }));
    txt('8 of 9! = 362 880 fillings are magic · all checked here', px + 40, 806, { size: 17, fam: F.mono, c: C.dim, a: ea });
  }
};

/* ---------- MING: one forecast, two losses ---------- */
function lossPanel(x, y, w, title, L, a, qa, qe, best) {
  panel(x, y, w, 440, a, C.cyan, title);
  if (a <= 0.003) return;
  const c1 = x + 210, c2 = x + 330;
  txt('good ×2', c1, y + 78, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a * qa });
  txt('bad ×1', c2, y + 78, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a * qa });
  [['hold', '守'], ['expand', '进']].forEach(([act, zh], i) => {
    const yy = y + 128 + i * 52;
    txt(`${zh} ${act}`, x + 30, yy, { size: 24, fam: F.zh, w: 700, c: C.white, a: a * qa });
    txt(String(L[act][0]), c1, yy, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: a * qa });
    txt(String(L[act][1]), c2, yy, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: a * qa });
  });
  txt('expected loss', x + 30, y + 250, { size: 17, fam: F.mono, c: C.dim, a: a * qe });
  [['hold', '守'], ['expand', '进']].forEach(([act, zh], i) => {
    const yy = y + 300 + i * 56, e = XU.E(L, act), win = act === best;
    txt(`E(${act}) = 2·${L[act][0]} + 1·${L[act][1]} = ${e}`, x + 30, yy, { size: 22, fam: F.math, w: 700, c: win ? C.now : C.white, a: a * qe });
    fillBox(x + 370, yy - 20, e * 16, 22, win ? C.now : C.dim, a * qe * (win ? 0.85 : 0.6));
  });
  const wa = a * qe;
  txt(`best: ${best === 'hold' ? '守 hold' : '进 expand'} · unique`, x + 30, y + 418, { size: 22, fam: F.zh, w: 700, c: C.now, a: wa });
}
SCENES.ming = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean'], [3, 'As a model of Mencius', 'argued']]);
  const fa = clamp(u / 0.6) * out;
  /* the forecast */
  panel(140, 228, 470, 330, fa, C.cyan, 'ONE FORECAST · 同一预测');
  const fb = Q(S, 0, 'a forecast', 0.6) * out;
  txt('丰年 good year', 170, 320, { size: 24, fam: F.zh, w: 700, c: C.white, a: fb });
  fillBox(170, 340, 2 * 110, 26, C.cyan, fb * 0.8); txt('2', 170 + 2 * 110 + 14, 362, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: fb });
  txt('荒年 bad year', 170, 430, { size: 24, fam: F.zh, w: 700, c: C.white, a: fb });
  fillBox(170, 450, 1 * 110, 26, C.cyan, fb * 0.8); txt('1', 170 + 110 + 14, 472, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: fb });
  txt('weights · same for both', 170, 530, { size: 17, fam: F.mono, c: C.dim, a: fb });
  /* the two losses */
  const qc = Q(S, 1, 'cautious loss', 0.6) * out, qc2 = Q(S, 1, 'three against five', 0.6) * out;
  const qb = Q(S, 1, 'bold loss', 0.6) * out, qb2 = Q(S, 1, 'two against nine', 0.6) * out;
  const fl = Q(S, 1, 'one forecast', 0.6) * out;
  arrow(612, 330, 656, 330, C.cyan, fl, 2.5);
  lossPanel(660, 228, 545, 'CAUTIOUS LOSS · 谨慎', XU.LOSS.cautious, fl, qc, qc2, 'hold');
  lossPanel(1245, 228, 545, 'BOLD LOSS · 进取', XU.LOSS.bold, fl, qb, qb2, 'expand');
  /* Lean: one prediction, opposite unique optima */
  const la = Q(S, 2, 'Lean proves', 0.6) * out;
  txt('∃ one prediction, two losses: optimal actions {false} and {true}', 660, 712, { size: 24, fam: F.math, w: 700, c: C.white, a: la });
  leanChip(660, 762, LEAN.fate, Q(S, 2, 'opposite unique optima', 0.6) * out, { size: 22, maxW: 1100 });
  const ma = Q(S, 3, 'As a model of Mencius', 0.6) * out;
  modelTag('孟子 Mencius · 知命 立命', 140, 616, ma, { size: 20 });
  txt('knowing fate, the choice stays with the agent', 140, 658, { size: 20, fam: F.zh, c: C.white, a: ma * 0.9 });
  txt('a reading, not a theorem', 140, 692, { size: 16, fam: F.mono, c: C.argued, a: Q(S, 3, 'As a model of Mencius', 0.6, 0.4) * out });
};

/* ---------- CLOSE ---------- */
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  const a = clamp((S.u - 0.2) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  txt(b.code, cx, 214, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 296, { size: 60, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  let ts = 30; while (ts > 18 && tw(b.title.en, ts, F.disp, 700, 1) > 1640) ts -= 1;
  txt(b.title.en, cx, 350, { size: ts, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, 414, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, 452, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - 1.6) / 0.8) * a;
  const y = leanList(cx, 520, p3, { align: 'center', size: 20, gap: 37 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 8, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 47.0;
  background(t, TL.scenes[2], 2, 6);
  /* the six chapters, two rows of three tiles */
  for (let i = 0; i < 6; i++) tile(i, 110 + (i % 3) * 272, 250 + Math.floor(i / 3) * 300, 252, 270, 1, 0);
  txt(DATA.film.title_zh, 1395, 380, { size: 86, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt('FROM TAIJI TO AGENCY', 1395, 470, { size: 46, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('SIX CHAPTERS · SIX CHECKS', 1395, 530, { size: 32, fam: F.orb, w: 700, align: 'center', c: C.cyan, ls: 4 });
  bloom(0.6);
  txt('one result per chapter · one example you can check by hand', 1395, 610, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.white });
  txt('seven Lean theorems · every number computed on screen', 1395, 646, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.lean });
  txt(`${DATA.book.code} · FILM`, 1395, 790, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1395, 840, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1410, 2, TL.scenes[2]);
  post(3);
};
