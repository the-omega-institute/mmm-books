/* Film · The Lo Shu on a Torus · 洛书与环面 (book omega-xuanxue, chapter 5).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     the Lo Shu L = 4 9 2 / 3 5 7 / 8 1 6 has 8 lines (3 rows, 3 columns, 2 diagonals) summing to 15, and
     L(r, c) + L(2 − r, 2 − c) = 10; with i = r − 1, j = c − 1 it splits as L − 1 = 3A + B, A = (1 − i + j) mod 3,
     B = (1 − i − j) mod 3, two Latin squares whose 8 lines each sum to 3, so every line sums to 3 · 3 + 3 + 3 = 15;
     on the torus ℤ/3 × ℤ/3 there are 12 lines of three, and the 4 wrapped diagonals sum to 6, 24, 12 and 18;
     among all 9! orderings of 1 … 9 exactly 8 are magic, the images of L under the 8 symmetries of the square
     (a computation; the book records the uniqueness as a literature result, not a Lean theorem);
     a plane pattern with periods (10, 0) and (0, 12) that satisfies F(y, x) = ρ(F(x, y)) also has periods (0, 10) and
     (12, 0), hence (2, 0) and (0, 2), gcd(10, 12) = 2 (rectangular_torus_gcd_descent states the general case).
   The palace directions and trigram names are a cultural reading (MODEL), shown in violet as argued.
   On load, FILM.init recomputes every number by brute force and reports a disagreement as a page error. */
'use strict';

const LS = (() => {
  const L = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  const mod = (x, m) => ((x % m) + m) % m;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  /* i = r − 1 (top row −1), j = c − 1 (left column −1) */
  const A = (r, c) => mod(1 - (r - 1) + (c - 1), 3), B = (r, c) => mod(1 - (r - 1) - (c - 1), 3);
  const LINES = [
    ['row 1', [[0, 0], [0, 1], [0, 2]]], ['row 2', [[1, 0], [1, 1], [1, 2]]], ['row 3', [[2, 0], [2, 1], [2, 2]]],
    ['col 1', [[0, 0], [1, 0], [2, 0]]], ['col 2', [[0, 1], [1, 1], [2, 1]]], ['col 3', [[0, 2], [1, 2], [2, 2]]],
    ['diag ↘', [[0, 0], [1, 1], [2, 2]]], ['diag ↙', [[0, 2], [1, 1], [2, 0]]]
  ];
  /* the wrapped diagonals, as three consecutive cells (R, C) of the 9 × 9 tiling (copy (1, 1) is rows and columns
     3 … 5) and the straight line of the tiling they lie on: dir 1 is C − R = k, dir −1 is C + R = k */
  const WRAP = [
    { sum: 6, dir: 1, k: 2, cells: [[3, 5], [4, 6], [5, 7]] },
    { sum: 24, dir: 1, k: 1, cells: [[3, 4], [4, 5], [5, 6]] },
    { sum: 12, dir: -1, k: 6, cells: [[3, 3], [4, 2], [5, 1]] },
    { sum: 18, dir: -1, k: 7, cells: [[3, 4], [4, 3], [5, 2]] }
  ];
  const at = (R, C) => L[mod(R, 3)][mod(C, 3)];
  const lineSum = cells => cells.reduce((s, [r, c]) => s + at(r, c), 0);
  /* the 8 symmetries of the square applied to a 3 × 3 array */
  const rot = M => M.map((row, r) => row.map((_, c) => M[2 - c][r]));
  const flip = M => M.map(row => row.slice().reverse());
  function d4(M) { const out = []; let X = M; for (let k = 0; k < 4; k++) { out.push(X, flip(X)); X = rot(X); } return out; }
  /* every ordering of 1 … 9 whose 3 rows, 3 columns and 2 diagonals sum to 15 */
  function magicSquares() {
    const found = [], p = [], used = new Array(10).fill(false);
    const ok = M => LINES.every(([, cells]) => cells.reduce((s, [r, c]) => s + M[r][c], 0) === 15);
    (function go() {
      if (p.length === 9) { const M = [p.slice(0, 3), p.slice(3, 6), p.slice(6, 9)]; if (ok(M)) found.push(M); return; }
      for (let v = 1; v <= 9; v++) if (!used[v]) { used[v] = true; p.push(v); go(); p.pop(); used[v] = false; }
    })();
    return found;
  }
  /* the plane pattern of the descent scene: a 2 × 2 block H, and ρ swapping its two off-diagonal colours */
  const H = [[0, 2], [1, 0]];           /* H[x mod 2][y mod 2]: 0 cyan, 1 magenta, 2 white */
  const rho = k => [0, 2, 1][k];
  const F = (x, y) => H[mod(x, 2)][mod(y, 2)];
  return { L, mod, gcd, A, B, LINES, WRAP, at, lineSum, rot, flip, d4, magicSquares, H, rho, F };
})();
const key = M => M.map(r => r.join('')).join('/');
const SQUARES = LS.d4(LS.L);

FILM.init.push(() => {
  const E = window.FILM_ERRORS, err = s => E.push('luoshu-torus: ' + s);
  const { L, A, B } = LS;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    if (L[r][c] !== 3 * A(r, c) + B(r, c) + 1) err(`L(${r}, ${c}) is not 3A + B + 1`);
    if (L[r][c] + L[2 - r][2 - c] !== 10) err(`cells (${r}, ${c}) and their opposite do not sum to 10`);
  }
  if (new Set(L.flat()).size !== 9 || L.flat().some(v => v < 1 || v > 9)) err('L is not an ordering of 1 … 9');
  if (LS.LINES.some(([, cells]) => LS.lineSum(cells) !== 15)) err('a line of the Lo Shu does not sum to 15');
  for (const [name, cells] of LS.LINES) {
    const a = cells.map(([r, c]) => A(r, c)), b = cells.map(([r, c]) => B(r, c));
    if (a.reduce((x, y) => x + y) !== 3 || b.reduce((x, y) => x + y) !== 3) err(`${name}: the digit sums are not 3`);
    if (name.startsWith('row') || name.startsWith('col')) {
      if (new Set(a).size !== 3 || new Set(b).size !== 3) err(`${name}: a digit square is not Latin`);
    }
  }
  if ([0, 1, 2].some(k => A(k, k) !== 1) || [0, 1, 2].some(k => B(k, 2 - k) !== 1)) err('constant diagonals changed');
  if ([0, 1, 2].map(k => A(0, k)).join() !== '1,2,0' || [0, 1, 2].map(k => B(0, k)).join() !== '0,2,1') err('digit rows changed');
  /* the lines of the torus ℤ/3 × ℤ/3: {p, p + d, p + 2d} for d ≠ 0 */
  const lines = new Map();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, 2]]) {
    const cells = [0, 1, 2].map(k => [LS.mod(r + k * dr, 3), LS.mod(c + k * dc, 3)]);
    lines.set(cells.map(([x, y]) => 3 * x + y).sort().join(), cells);
  }
  if (lines.size !== 12) err(`${lines.size} lines on the torus, not 12`);
  const sums = [...lines.values()].map(cells => cells.reduce((s, [r, c]) => s + L[r][c], 0));
  if (sums.filter(s => s === 15).length !== 8) err('the torus does not have exactly 8 lines summing to 15');
  const off = sums.filter(s => s !== 15).sort((x, y) => x - y).join();
  if (off !== '6,12,18,24') err('the wrapped diagonals sum to ' + off);
  for (const w of LS.WRAP) {
    if (LS.lineSum(w.cells) !== w.sum) err(`wrapped diagonal ${w.sum}: the tiling cells sum to ${LS.lineSum(w.cells)}`);
    if (w.cells.some(([R, C]) => (w.dir > 0 ? C - R : C + R) !== w.k)) err(`wrapped diagonal ${w.sum} is off its line`);
  }
  /* all 9! orderings */
  const ms = LS.magicSquares(), images = new Set(SQUARES.map(key));
  if (ms.length !== 8 || images.size !== 8 || ms.some(M => !images.has(key(M)))) err(`${ms.length} magic squares, not the 8 images of the Lo Shu`);
  if (45 / 3 !== 15) err('45 / 3');
  /* the descent example: periods 10 and 12, the swap symmetry, and period 2 */
  if (LS.gcd(10, 12) !== 2 || 12 - 10 !== 2 || LS.gcd(5, 3) !== 1) err('gcd values changed');
  for (let x = -12; x < 24; x++) for (let y = -12; y < 24; y++) {
    const v = LS.F(x, y);
    if (LS.F(x + 10, y) !== v || LS.F(x, y + 12) !== v) err(`F has no period 10 or 12 at (${x}, ${y})`);
    if (LS.F(y, x) !== LS.rho(v)) err(`F(y, x) ≠ ρ(F(x, y)) at (${x}, ${y})`);
    if (LS.F(x, y + 10) !== v || LS.F(x + 12, y) !== v || LS.F(x + 2, y) !== v || LS.F(x, y + 2) !== v) err(`transported periods fail at (${x}, ${y})`);
  }
  if ([0, 1, 2].some(k => LS.rho(LS.rho(k)) !== k)) err('ρ is not an involution');
});
Object.assign(FILM.speed, { open: 0.03, pairs: 0.016, latin: 0.014, torus: 0.016, descent: 0.018, close: 0.025 });

/* one Lean citation, by its GID: LEAN ✓ chip + the declaration's name, shrunk to fit maxW */
function leanChip(x, y, gid, a, maxW = 1560) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  let size = 24;
  while (size > 15 && wh + 14 + tw(r.label, size, F.mono, 700) > maxW) size -= 1;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.label, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
function fadeOut(S, lead = 0.6) { return clamp((S.d - S.u) / lead); }
const GID = 'D5/S3/Combinatorics/TorusTilings/KageyKeehnRectangularTorus.rectangular_torus_gcd_descent';

/* ---------- the Lo Shu square ---------- */
const LG = { x: 330, y: 280, cs: 160 };
/* o: shown (values ≤ shown appear, fractional = popping), fill(r, c) → colour | null, col(r, c) → text colour,
   label(r, c) → string, fam, size */
function luoGrid(g, a, o = {}) {
  if (a <= 0.003) return;
  const { x, y, cs } = g;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const cx = x + c * cs, cy = y + r * cs, v = LS.L[r][c];
    box(cx + 3, cy + 3, cs - 6, cs - 6, C.cyan, a * 0.5, 1.5);
    const fc = o.fill && o.fill(r, c);
    if (fc) fillBox(cx + 6, cy + 6, cs - 12, cs - 12, rgba(fc, 0.24), a);
    const show = o.shown == null ? 1 : clamp(o.shown - v + 1);
    if (show <= 0) continue;
    const s = o.label ? o.label(r, c) : String(v), size = o.size || Math.round(cs * 0.5);
    txt(s, cx + cs / 2, cy + cs / 2 + size * 0.36, { size: Math.round(size * (1.4 - 0.4 * show)), fam: o.fam || F.orb, w: 900, align: 'center', c: (o.col && o.col(r, c)) || C.white, a: a * show, ab: 2 });
  }
}
const inLine = (cells, r, c) => cells.some(([x, y]) => x === r && y === c);

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  /* opening title, decoding in during the lead */
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const ga = at(S, 0, 0.8, 0.3) * fadeOut(S);
  if (ga <= 0) return;
  /* line 0: the numbers 1 … 9 drop in, in order; line 1: the eight lines, one per beat */
  const shown = 0.5 + clamp((u - L0.s - 0.6) / Math.max(1, (L0.e - L0.s) * 0.9)) * 9;
  const L1 = lineAt(S, 1), b0 = L1.s + 0.2, beat = Math.max(0.4, (L1.e - L1.s - 0.2) / 8);
  const k = u < b0 ? -1 : Math.min(8, Math.floor((u - b0) / beat));
  const cur = k >= 0 && k < 8 ? LS.LINES[k][1] : null;
  luoGrid(LG, ga, { shown, fill: (r, c) => (cur && inLine(cur, r, c) ? C.now : null), col: (r, c) => (cur && inLine(cur, r, c) ? C.now : C.white) });
  const x = 1040, pa = ga * at(S, 0, 0.6, 1.2);
  panel(x - 40, 250, 740, 570, pa, C.cyan, 'EIGHT LINES · 八线');
  txt('1 + 2 + … + 9 = 45 = 3 × 15', x, 318, { size: 30, fam: F.math, w: 700, c: C.cyan, a: pa });
  LS.LINES.forEach(([name, cells], i) => {
    const a = ga * clamp((u - b0 - i * beat) / 0.3), y = 380 + i * 52, vs = cells.map(([r, c]) => LS.L[r][c]);
    txt(name, x, y, { size: 24, fam: F.mono, w: 700, c: i === k ? C.now : C.dim, a });
    txt(`${vs.join(' + ')} = 15`, x + 170, y, { size: 32, fam: F.math, w: 700, c: i === k ? C.now : C.white, a });
  });
};

/* ---------- centre and opposite pairs ---------- */
const DIRS = [
  /* [r, c, palace label]: the later-heaven trigram of each cell and its direction (south at the top) */
  [0, 0, '巽 SE'], [0, 1, '离 S'], [0, 2, '坤 SW'], [1, 0, '震 E'], [1, 2, '兑 W'], [2, 0, '艮 NE'], [2, 1, '坎 N'], [2, 2, '乾 NW']
];
SCENES.pairs = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'argued']]);
  const ga = clamp(u / 0.5) * out, { x: gx, y: gy, cs } = LG;
  /* line 0: the four opposite pairs, one per beat; line 1: the deviations L − 5 */
  const L0 = lineAt(S, 0), b0 = phraseAt(S, 0, 'any two cells'), beat = Math.max(0.5, (L0.e - b0) / 4);
  const pairs = [[[0, 0], [2, 2]], [[0, 1], [2, 1]], [[0, 2], [2, 0]], [[1, 0], [1, 2]]];
  const dev = at(S, 1, 0.8, 0.4);
  const cen = (r, c) => [gx + c * cs + cs / 2, gy + r * cs + cs / 2];
  luoGrid(LG, ga, {
    fill: (r, c) => (r === 1 && c === 1 ? C.now : null),
    col: (r, c) => (dev > 0.5 ? (LS.L[r][c] > 5 ? C.cyan : LS.L[r][c] < 5 ? C.mag : C.now) : r === 1 && c === 1 ? C.now : C.white),
    label: (r, c) => { const d = LS.L[r][c] - 5; return dev > 0.5 ? (d > 0 ? '+' + d : d < 0 ? '−' + -d : '0') : String(LS.L[r][c]); },
    fam: dev > 0.5 ? F.math : F.orb
  });
  pairs.forEach(([p, q], i) => {
    const a = ga * clamp((u - b0 - i * beat) / 0.4) * (1 - 0.6 * at(S, 2, 0.6));
    /* from each cell to the edge of the centre cell, so the line never crosses the 5 */
    const [x1, y1] = cen(...p), [x2, y2] = cen(...q), [xc, yc] = cen(1, 1), dx = x2 - x1, dy = y2 - y1, n = Math.hypot(dx, dy);
    const ux = dx / n, uy = dy / n, e = (cs / 2) / Math.max(Math.abs(ux), Math.abs(uy)) + 4;
    line(x1 + ux * 44, y1 + uy * 44, xc - ux * e, yc - uy * e, C.now, a * 0.8, 2.5);
    line(xc + ux * e, yc + uy * e, x2 - ux * 44, y2 - uy * 44, C.now, a * 0.8, 2.5);
  });
  /* the palace directions: a cultural reading, around the grid in violet */
  const ma = ga * at(S, 2, 0.6);
  if (ma > 0) {
    DIRS.forEach(([r, c, s]) => {
      const [x0, y0] = cen(r, c), dx = c - 1, dy = r - 1;
      const lx = x0 + dx * (cs / 2 + (dx ? 62 : 0)), ly = y0 + dy * (cs / 2 + 26) + (dy ? 0 : 8) + (dy > 0 ? 18 : 0);
      txt(s, lx, ly, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.argued, a: ma });
    });
  }
  const x = 1040;
  panel(x - 40, 250, 740, 400, ga * at(S, 0, 0.6, 0.6), C.cyan, 'CENTRE · 中五');
  txt('L(i, j) + L(−i, −j) = 10', x, 320, { size: 34, fam: F.math, w: 700, c: C.white, a: ga * Q(S, 0, 'any two cells', 0.6) });
  pairs.forEach(([p, q], i) => {
    const a = ga * clamp((u - b0 - i * beat) / 0.4);
    txt(`${LS.L[p[0]][p[1]]} + ${LS.L[q[0]][q[1]]} = 10`, x + (i % 2) * 330, 382 + Math.floor(i / 2) * 50, { size: 32, fam: F.math, w: 700, c: C.now, a });
  });
  const da = ga * at(S, 1, 0.6, 0.4);
  txt('ΔL = L − 5', x, 520, { size: 32, fam: F.math, w: 700, c: C.white, a: da });
  txt('ΔL(−i, −j) = −ΔL(i, j)', x, 572, { size: 32, fam: F.math, w: 700, c: C.cyan, a: ga * Q(S, 1, 'its own negative', 0.6) });
  txt('i, j ∈ {−1, 0, 1} measured from the centre', x, 614, { size: 20, fam: F.mono, c: C.dim, a: da });
  if (ma > 0) {
    panel(x - 40, 680, 740, 130, ma, C.argued, '九宫方位 PALACE DIRECTIONS · MODEL');
    txt('坎一 north · 离九 south · 震三 east · 兑七 west', x, 744, { size: 26, fam: F.zh, w: 700, c: C.argued, a: ma });
    txt('a cultural reading of the square, not a theorem', x, 784, { size: 20, fam: F.mono, c: C.dim, a: ma });
  }
};

/* ---------- two base-three digits ---------- */
const DG = [{ x: 170, y: 330, cs: 120 }, { x: 700, y: 330, cs: 120 }, { x: 1230, y: 330, cs: 120 }];
SCENES.latin = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed']]);
  const ga = clamp(u / 0.5) * out;
  const L1 = lineAt(S, 1), b0 = phraseAt(S, 1, 'in each of them'), beat = Math.max(0.35, (L1.e - b0) / 8);
  const k = u < b0 ? -1 : Math.min(7, Math.floor((u - b0) / beat));
  const L2 = lineAt(S, 2), k2 = u >= L2.s - 0.3 ? 0 : k;   /* line 2 settles on row 1 for the worked sum */
  const cur = k2 >= 0 ? LS.LINES[k2][1] : null, hi = (r, c) => cur && inLine(cur, r, c);
  /* L − 1 with its base-three digits */
  const da = at(S, 0, 0.6, 0.3), bd = Q(S, 0, 'base three', 0.6);
  const titles = ['L − 1 · base 3', 'A · high digit', 'B · low digit'];
  DG.forEach((g, i) => {
    const a = ga * (i === 0 ? da : bd);
    txt(titles[i], g.x, g.y - 22, { size: 24, fam: F.mono, w: 700, c: i === 1 ? C.cyan : C.white, a });
  });
  luoGrid(DG[0], ga * da, {
    label: (r, c) => String(LS.L[r][c] - 1), size: 50, fill: (r, c) => (hi(r, c) ? C.now : null),
    col: (r, c) => (hi(r, c) ? C.now : C.white)
  });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    const g = DG[0], cx = g.x + c * g.cs + g.cs / 2, cy = g.y + r * g.cs + g.cs - 14;
    txt(String(LS.A(r, c)), cx - 9, cy, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ga * bd });
    txt(String(LS.B(r, c)), cx + 9, cy, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.white, a: ga * bd });
  }
  [LS.A, LS.B].forEach((fn, i) => luoGrid(DG[i + 1], ga * bd, {
    label: (r, c) => String(fn(r, c)), size: 54, fill: (r, c) => (hi(r, c) ? C.now : null),
    col: (r, c) => (hi(r, c) ? C.now : i === 0 ? C.cyan : C.white)
  }));
  txt('=  3 ×', DG[0].x + 390, DG[0].y + 196, { size: 34, fam: F.math, w: 700, c: C.white, a: ga * bd });
  txt('+', DG[1].x + 390, DG[1].y + 196, { size: 40, fam: F.math, w: 700, c: C.white, a: ga * bd });
  /* formulas under the digit squares */
  txt('A = (1 − i + j) mod 3', DG[1].x, 730, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ga * at(S, 1, 0.6) });
  txt('B = (1 − i − j) mod 3', DG[2].x, 730, { size: 26, fam: F.math, w: 700, c: C.white, a: ga * at(S, 1, 0.6) });
  txt('L = 3A + B + 1', DG[0].x, 730, { size: 26, fam: F.math, w: 700, c: C.white, a: ga * bd });
  if (cur) {
    const name = LS.LINES[k2][0], sa = cur.map(([r, c]) => LS.A(r, c)), sb = cur.map(([r, c]) => LS.B(r, c));
    const a = ga * clamp((u - b0) / 0.4);
    txt(`${name}: ${sa.join(' + ')} = 3`, DG[1].x, 780, { size: 28, fam: F.math, w: 700, c: C.now, a });
    txt(`${name}: ${sb.join(' + ')} = 3`, DG[2].x, 780, { size: 28, fam: F.math, w: 700, c: C.now, a });
  }
  /* line 2: the worked sum */
  const qa = ga * at(S, 2, 0.6);
  txt('4 + 9 + 2  =  3 · (1 + 2 + 0) + (0 + 2 + 1) + 3  =  3 · 3 + 3 + 3  =  15', W / 2, 846, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: qa * Q(S, 2, 'three times three', 0.6), ab: 1 });
  txt('the same for all 8 lines', DG[0].x, 780, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: ga * Q(S, 2, 'fifteen', 0.6) });
};

/* ---------- the torus: the square tiled ---------- */
const TT = { x: 170, y: 270, cs: 58 };
const tcen = (R, C) => [TT.x + C * TT.cs + TT.cs / 2, TT.y + R * TT.cs + TT.cs / 2];
function torusTiles(a, ghost, hiCells, hiCol) {
  if (a <= 0.003) return;
  const cs = TT.cs;
  for (let R = 0; R < 9; R++) for (let C2 = 0; C2 < 9; C2++) {
    const central = R >= 3 && R < 6 && C2 >= 3 && C2 < 6, ca = central ? a : a * ghost * 0.5;
    if (ca <= 0.003) continue;
    const x = TT.x + C2 * cs, y = TT.y + R * cs, h = hiCells && inLine(hiCells, R, C2);
    box(x + 2, y + 2, cs - 4, cs - 4, C.cyan, ca * 0.4, 1);
    if (h) fillBox(x + 4, y + 4, cs - 8, cs - 8, rgba(hiCol, 0.3), a);
    txt(String(LS.at(R, C2)), x + cs / 2, y + cs / 2 + 11, { size: 30, fam: F.orb, w: 900, align: 'center', c: h ? hiCol : C.white, a: h ? a : ca });
  }
  box(TT.x + 3 * cs, TT.y + 3 * cs, 3 * cs, 3 * cs, C.cyan, a, 3);
  for (let k = 0; k <= 9; k += 3) {
    dashed(TT.x + k * cs, TT.y, TT.x + k * cs, TT.y + 9 * cs, C.cyan, a * ghost * 0.5, 1.2);
    dashed(TT.x, TT.y + k * cs, TT.x + 9 * cs, TT.y + k * cs, C.cyan, a * ghost * 0.5, 1.2);
  }
}
function miniSquare(x, y, cs, M, a, col) {
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    box(x + c * cs, y + r * cs, cs, cs, col, a * 0.5, 1);
    txt(String(M[r][c]), x + c * cs + cs / 2, y + r * cs + cs / 2 + 7, { size: 19, fam: F.mono, w: 700, align: 'center', c: M[r][c] === 5 ? C.now : C.white, a });
  }
}
SCENES.torus = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed']]);
  const ga = clamp(u / 0.5) * out, ghost = Q(S, 0, 'Glue opposite edges', 1.2);
  /* line 1: the four wrapped diagonals, one at a time as they are named */
  const names = ['six', 'twenty-four', 'twelve', 'eighteen'];
  const ts = names.map(n => phraseAt(S, 1, n));
  let w = -1; ts.forEach((t0, i) => { if (u >= t0 - 0.3) w = i; });
  if (u >= lineAt(S, 2).s - 0.2) w = -1;
  const W0 = w >= 0 ? LS.WRAP[w] : null;
  torusTiles(ga, ghost, W0 && W0.cells, C.mag);
  if (W0) {
    /* the whole straight line of the tiling through the three cells, then the three cells themselves */
    const col = R => (W0.dir > 0 ? R + W0.k : W0.k - R);
    const Rs = W0.dir > 0 ? [0, 8 - W0.k] : [Math.max(0, W0.k - 8), Math.min(8, W0.k)];
    const [xa, ya] = tcen(Rs[0], col(Rs[0])), [xb, yb] = tcen(Rs[1], col(Rs[1]));
    line(xa, ya, xb, yb, C.mag, ga * 0.35, 2);
    const [p, q] = [tcen(...W0.cells[0]), tcen(...W0.cells[2])];
    line(p[0], p[1], q[0], q[1], C.mag, ga * 0.9, 3);
  }
  const x = 870;
  panel(x - 40, 250, 900, 560, ga * at(S, 0, 0.6, 0.6), C.cyan, 'TORUS ℤ/3 × ℤ/3 · 环面');
  txt('9 points · 12 lines of three', x, 318, { size: 34, fam: F.math, w: 700, c: C.white, a: ga * Q(S, 0, 'twelve lines', 0.6) });
  txt('3 rows + 3 columns + 3 ↘ + 3 ↙', x, 362, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ga * Q(S, 0, 'twelve lines', 0.6, 0.4) });
  LS.WRAP.forEach((wr, i) => {
    const a = ga * clamp((u - ts[i] + 0.3) / 0.4), vs = wr.cells.map(([R, C2]) => LS.at(R, C2));
    txt(`${vs.join(' + ')} = ${wr.sum}`, x + (i % 2) * 430, 436 + Math.floor(i / 2) * 50, { size: 32, fam: F.math, w: 700, c: i === w ? C.mag : C.white, a });
    txt('≠ 15', x + (i % 2) * 430 + 300, 436 + Math.floor(i / 2) * 50, { size: 28, fam: F.math, w: 700, c: C.mag, a });
  });
  txt('only the 8 lines of the flat square are magic', x, 562, { size: 22, fam: F.mono, w: 700, c: C.dim, a: ga * at(S, 1, 0.6, 3) });
  /* line 2: every ordering checked, the eight magic squares */
  const qa = ga * at(S, 2, 0.6);
  txt('9! = 362 880 orderings checked here', x, 618, { size: 26, fam: F.mono, w: 700, c: C.white, a: qa });
  SQUARES.forEach((M, i) => miniSquare(x + i * 108, 650, 27, M, ga * Q(S, 2, 'exactly eight', 0.4, i * 0.12), C.cyan));
  txt('4 turns × 2 flips', x, 784, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: ga * Q(S, 2, 'turned and flipped', 0.6) });
  stamp('EXACTLY 8', 1430, 784, ga * Q(S, 2, 'exactly eight', 0.5, 0.6), C.now, 34, -0.05);
};

/* ---------- gcd descent: periods 10 and 12 under an axis swap ---------- */
const PD = { x: 230, y: 740, c: 36 };            /* origin at the bottom-left corner, y up */
const pX = x => PD.x + x * PD.c, pY = y => PD.y - y * PD.c;
const PCOL = () => [C.cyan, C.mag, C.white];
SCENES.descent = S => {
  const u = S.u, out = fadeOut(S, 0.8);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  const ga = clamp(u / 0.5) * out;
  const fill = Q(S, 2, 'repeat every two steps', 0.8), sw = Q(S, 1, 'swapping the two axes', 0.6);
  const cols = PCOL();
  /* the 10 × 12 fundamental domain: unknown cells, then the forced 2 × 2 pattern */
  for (let x = 0; x < 10; x++) for (let y = 0; y < 12; y++) {
    const X = pX(x), Y = pY(y + 1);
    box(X + 1, Y + 1, PD.c - 2, PD.c - 2, C.cyan, ga * 0.35, 1);
    if (fill > 0) fillBox(X + 3, Y + 3, PD.c - 6, PD.c - 6, rgba(cols[LS.F(x, y)], 0.5), ga * fill);
    txt('?', X + PD.c / 2, Y + PD.c / 2 + 6, { size: 16, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ga * 0.6 * (1 - fill) });
  }
  const ha = ga * Q(S, 2, 'repeat every two steps', 0.6, 0.6);
  box(pX(0) - 2, pY(2) - 2, 2 * PD.c + 4, 2 * PD.c + 4, C.now, ha, 3);
  txt('H', pX(0) - 18, pY(1) + 10, { size: 28, fam: F.math, w: 700, align: 'right', c: C.now, a: ha });
  /* periods along the axes */
  const p0 = ga * at(S, 0, 0.6, 0.6);
  arrow(pX(0), PD.y + 24, pX(10), PD.y + 24, C.cyan, p0, 2.5);
  txt('10', pX(5), PD.y + 58, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a: p0 });
  arrow(PD.x - 24, pY(0), PD.x - 24, pY(12), C.cyan, ga * Q(S, 0, 'twelve steps up', 0.6), 2.5);
  txt('12', PD.x - 34, pY(6) + 10, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a: ga * Q(S, 0, 'twelve steps up', 0.6) });
  /* the swap: the diagonal mirror, period 10 now vertical, period 12 now horizontal */
  dashed(pX(0), pY(0), pX(12), pY(12), C.now, ga * sw * 0.8, 2);
  const v10 = ga * Q(S, 1, 'period ten moves', 0.6), h12 = ga * Q(S, 1, 'period twelve onto', 0.6);
  arrow(pX(10) + 24, pY(0), pX(10) + 24, pY(10), C.now, v10, 2.5);
  txt('10', pX(10) + 36, pY(5) + 10, { size: 28, fam: F.math, w: 700, c: C.now, a: v10 });
  arrow(pX(0), pY(12) - 24, pX(12), pY(12) - 24, C.now, h12, 2.5);
  txt('12', pX(6), pY(12) - 36, { size: 28, fam: F.math, w: 700, align: 'center', c: C.now, a: h12 });
  /* line 2: the differences, 12 − 10 = 2 on each axis */
  const d2 = ga * Q(S, 2, 'Twelve minus ten', 0.6) * (1 - 0.7 * at(S, 3, 0.6));
  line(pX(10), pY(12) - 24, pX(12), pY(12) - 24, C.mag, d2, 6);
  txt('2', pX(11), pY(12) - 36, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a: d2 });
  line(pX(10) + 24, pY(10), pX(10) + 24, pY(12), C.mag, d2, 6);
  txt('2', pX(10) + 36, pY(11) + 10, { size: 28, fam: F.math, w: 700, c: C.mag, a: d2 });
  /* formulas */
  const x = 800;
  panel(x - 40, 250, 980, 560, ga * at(S, 0, 0.6, 0.3), C.cyan, 'PERIODS · 周期');
  txt('F(x + 10, y) = F(x, y)   F(x, y + 12) = F(x, y)', x, 316, { size: 28, fam: F.math, w: 700, c: C.white, a: p0 });
  txt('F(y, x) = ρ(F(x, y))', x, 386, { size: 32, fam: F.math, w: 700, c: C.now, a: ga * sw });
  txt('⇒  F(x, y + 10) = F(x, y)   F(x + 12, y) = F(x, y)', x, 434, { size: 28, fam: F.math, w: 700, c: C.white, a: ga * Q(S, 1, 'period ten moves', 0.6) });
  txt('12 − 10 = 2  ⇒  F(x + 2, y) = F(x, y + 2) = F(x, y)', x, 504, { size: 28, fam: F.math, w: 700, c: C.mag, a: ga * Q(S, 2, 'Twelve minus ten', 0.6) });
  txt('gcd(10, 12) = 2: one 2 × 2 block H fixes all of F', x, 550, { size: 26, fam: F.math, w: 700, c: C.white, a: ha });
  txt('in this example ρ swaps white and magenta', x, 586, { size: 20, fam: F.mono, c: C.dim, a: ha });
  /* line 3: the general theorem */
  const la = ga * Q(S, 3, 'Lean proves', 0.6);
  leanChip(PD.x, 846, GID, la, 1480);
  txt('a ∈ {r, r3, rf, r3f},  F(a(z + shift) + center) = ρ(F z)  ⟹', x, 666, { size: 26, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 3, 'in general', 0.6) });
  txt('F = PlaneLift H,  H : ZMod g → ZMod g → T,  g = gcd(n, m)', x, 712, { size: 26, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 3, 'square torus', 0.6) });
  txt('n, m > 0 · e.g. 5 × 3 has gcd 1: a single colour', x, 760, { size: 22, fam: F.mono, c: C.dim, a: ga * Q(S, 3, 'the two periods', 0.6) });
};

/* the end card of closingCard, with the long book title and the Lean names sized to stay inside the safe area */
function fitSize(strs, maxW, size, fam, w = 700, min = 14) {
  while (size > min && strs.some(s => tw(s, size, fam, w) > maxW)) size -= 1;
  return size;
}
function endCard(S, from = 0.1) {
  const a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2, cy = 290;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: cy - 30, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, cy - 70, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, cy + 14, { size: fitSize([b.title.zh], 1500, 72, F.zh, 900), fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, cy + 74, { size: fitSize([b.title.en], 1500, 40, F.disp, 700), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92 });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, cy + 146, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, cy + 186, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  const names = DATA.lean.filter(z => z.kind === 'theorem').map(z => z.label || z.name);
  const size = fitSize(names, 1440, 24, F.mono);
  const y = leanList(cx, cy + 266, p3, { align: 'center', size, gap: Math.round(size * 1.9) });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 16, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  endCard(S, 0.1);
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 21.0, si = 3;
  background(t, TL.scenes[si], si, 4);
  ctx.save(); ctx.translate(-20, 20); ctx.scale(1.05, 1.05);
  torusTiles(1, 1, LS.WRAP[1].cells, C.mag);
  ctx.restore();
  const cx = 1300;
  txt(DATA.film.title_zh, cx, 330, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), cx, 420, { size: 44, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('4 9 2 · 3 5 7 · 8 1 6', cx, 530, { size: 44, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  txt('L = 3A + B + 1 · gcd(10, 12) = 2', cx, 600, { size: 40, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, cx, 680, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  leanList(W / 2, 930, 1, { align: 'center', size: 20, gap: 40 });
  hud(t, 630, si, TL.scenes[si]);
  post(3);
};
