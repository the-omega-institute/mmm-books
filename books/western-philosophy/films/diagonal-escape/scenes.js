/* Film · Diagonal Escape: From Cantor to Lawvere · 对角线逃逸：从康托尔到拉维尔 (book western-philosophy, chapter 1).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes (D5/S0/Diagonal/EscapeCount.lean, D5/S0/Diagonal/Lawvere/QualitativeEscape.lean,
   D5/S3/ConceptDynamics/Representation/DiagonalEscapeNeedsTypeExtension.lean):
     a listing g : A → A → Y, a twist f : Y → Y, the twisted diagonal d(a) = f(g(a, a)); g escapes when d is no row of g.
   The worked example is the chapter's 2 × 2 table (rows a₀ = (T, F), a₁ = (T, T), f = ¬, so d = (F, F)).
   On load, FILM.init enumerates all 16 Boolean listings on two addresses (every one escapes under ¬; under the
   identity some row lands), the one-row listing of QualitativeEscape.exists_captured_listing_of_fixedPoint
   (f = id, g = const true), and all 16 evaluators E : Bool → (Bool → Bool) (each misses its flipped diagonal,
   so none is surjective); any disagreement is reported as a page error, which stops the render. */
'use strict';

const DG = (() => {
  const not = v => !v;
  const id = v => v;
  /* a listing on n addresses as rows[a][b] (booleans) */
  const diag = (f, rows) => rows.map((r, a) => f(r[a]));
  const sameRow = (r, s) => r.length === s.length && r.every((v, i) => v === s[i]);
  const escapes = (f, rows) => { const d = diag(f, rows); return !rows.some(r => sameRow(r, d)); };
  /* all 16 Boolean listings on two addresses, bit k of m is g(⌊k/2⌋, k mod 2) */
  const ALL = [];
  for (let m = 0; m < 16; m++) ALL.push([[!!(m & 1), !!(m & 2)], [!!(m & 4), !!(m & 8)]]);
  /* the four Boolean endomaps δ₀ … δ₃, as (δ(F), δ(T)) */
  const MAPS = [[false, false], [false, true], [true, false], [true, true]];
  const mapIndex = pair => MAPS.findIndex(p => sameRow(p, pair));
  /* an evaluator E : Bool → (Bool → Bool) is a pair of map indices (E(F), E(T)); its flipped diagonal d(b) = ¬E(b)(b) */
  const evalDiag = (eF, eT) => mapIndex([!MAPS[eF][0], !MAPS[eT][1]]);
  return { not, id, diag, escapes, sameRow, ALL, MAPS, mapIndex, evalDiag };
})();

const EX = [[true, false], [true, true]];          // the chapter's table: g(a₀) = (T, F), g(a₁) = (T, T)
const EX_D = DG.diag(DG.not, EX);                   // (F, F)
const EVAL = [1, 3];                                // E(F) = δ₁ (identity), E(T) = δ₃ (constant true)
const EVAL_D = DG.evalDiag(EVAL[0], EVAL[1]);       // δ₂ (negation)
const ESC = DG.ALL.map(g => DG.escapes(DG.not, g));
let EVAL_MISS = 0;

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (!DG.sameRow(EX_D, [false, false]) || !DG.escapes(DG.not, EX)) E.push('worked example: d should be (F, F) and escape');
  if (ESC.some(v => !v)) E.push('a two-address listing failed to escape under negation');
  if (!DG.ALL.some(g => !DG.escapes(DG.id, g))) E.push('no two-address listing lands under the identity');
  /* QualitativeEscape.exists_captured_listing_of_fixedPoint: f = id, g : Unit → Unit → Bool, g = const true */
  if (DG.escapes(DG.id, [[true]])) E.push('the one-row listing of true should capture its diagonal under id');
  /* diagonal_landing_fixed on every listing and twist over Bool on two addresses */
  [DG.not, DG.id, () => true, () => false].forEach(f => DG.ALL.forEach(g => {
    const d = DG.diag(f, g);
    g.forEach((r, a) => { if (DG.sameRow(r, d) && f(r[a]) !== r[a]) E.push('a landing row without a fixed point'); });
  }));
  /* every evaluator E : Bool → (Bool → Bool) misses its flipped diagonal */
  for (let eF = 0; eF < 4; eF++) for (let eT = 0; eT < 4; eT++) {
    const d = DG.evalDiag(eF, eT);
    if (d !== eF && d !== eT) EVAL_MISS++;
  }
  if (EVAL_MISS !== 16) E.push(`evaluators missing their diagonal: ${EVAL_MISS} of 16`);
  if (EVAL_D !== 2) E.push('worked evaluator: d should be δ₂');
});
Object.assign(FILM.speed, { open: 0.03, catalog: 0.015, twist: 0.02, every: 0.02, landing: 0.014, maps: 0.018, close: 0.025 });

/* ---------- helpers ---------- */
const TF = v => (v ? 'T' : 'F');
const TFC = v => (v ? C.cyan : C.mag);
const SUBS_N = '₀₁₂₃';
const fitSize = (s, size, fam, w, ls, maxW) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
const outOf = S => clamp((S.d - S.u) / 0.6);
/* one Lean citation, by its whole GID: LEAN ✓ block, the short name, and the full name below it */
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const size = o.size || 26, head = STR.en.lean || 'LEAN ✓', wh = tw(head, 17, F.mono, 700, 1) + 20;
  fillBox(x, y - 25, wh, 32, C.lean, a);
  txt(head, x + 10, y - 3, { size: 17, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short || r.name, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  if (o.full !== false) {
    const lab = r.label || r.name, maxW = o.maxW || 1500;
    txt(lab, x, y + 32, { size: fitSize(lab, 15, F.mono, 400, 0, maxW), fam: F.mono, c: C.dim, a: a * 0.9 });
  }
}
/* the closing card, sized for this book's long titles (split at the colon) */
function closeCard(S, chapter) {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  const zh = b.title.zh.split('：'), en = b.title.en.split(': ');
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 214, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(zh[0], cx, 306, { size: 76, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  if (zh[1]) txt(zh[1], cx, 362, { size: fitSize(zh[1], 34, F.zh, 700, 0, 1500), fam: F.zh, w: 700, align: 'center', c: C.white, a: a * 0.88 });
  txt(en[0], cx, 428, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  if (en[1]) txt(en[1], cx, 470, { size: fitSize(en[1], 26, F.disp, 700, 1, 1500), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.8, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(`${chapter.zh} · ${chapter.en}`, cx, 532, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
  const ft = `FILM · ${f.title.toUpperCase()}`;
  txt(ft, cx, 580, { size: fitSize(ft, 22, F.mono, 700, 3, 1500), fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, 616, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - 1.7) / 0.8) * a;
  const y = leanList(cx, 676, p3, { align: 'center', size: 18, gap: 34 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 12, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}

/* ---------- the 2 × 2 board: header row, two rows, optional diagonal / twist columns and the d row ---------- */
const BX = [785, 975], BY = [345, 465], CW = 190, CH = 120, RLX = 630;
function cell(x, y, w, h, v, a, o = {}) {
  if (a <= 0.003) return;
  const col = o.col || (v == null ? C.dim : TFC(v));
  box(x - w / 2, y - h / 2, w, h, o.edge || C.cyan, a * (o.edgeA || 0.5), o.lw || 1.2, o.fill || 'rgba(4,10,24,0.6)');
  if (v != null) txt(TF(v), x, y + (o.size || 60) * 0.36, { size: o.size || 60, fam: F.mono, w: 700, align: 'center', c: col, a: a * (o.va == null ? 1 : o.va) });
}
function boardFrame(a, rowsA, valsA) {
  if (a <= 0.003) return;
  txt('b →', RLX, 272, { size: 22, fam: F.mono, align: 'center', c: C.dim, a: a * 0.8 });
  ['a₀', 'a₁'].forEach((s, j) => txt(s, BX[j], 274, { size: 36, fam: F.math, w: 700, align: 'center', c: C.cyan, a }));
  [0, 1].forEach(i => {
    txt(`g(a${SUBS_N[i]})`, RLX, BY[i] + 12, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: a * rowsA[i] });
    [0, 1].forEach(j => cell(BX[j], BY[i], CW, CH, valsA[i] > 0 ? EX[i][j] : null, a * rowsA[i], { va: valsA[i] }));
  });
}

/* ---------- scenes ---------- */
SCENES.open = S => {
  const u = S.u, out = outOf(S);
  const tA = clamp(u / 0.6) * (1 - at(S, 1, 0.7)) * out;
  if (tA > 0) {
    const p = clamp(u / 1.4), en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 300, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: tA, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 438, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, a: tA * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 3), W / 2, 530, { size: fitSize(en, 46, F.orb, 900, 5, 1560), fam: F.orb, w: 900, align: 'center', c: C.white, a: tA, ls: 5, ab: 2 });
  }
  badge(at(S, 0, 0.5) * out, 'argued');
  /* the four names, then they rise and point at Lawvere's one pattern */
  const NAMES = [['CANTOR 1891', '幂集', 'Cantor'], ['RUSSELL 1901', '罗素类', 'Russell'], ['GÖDEL 1931', '不完全性', 'Gödel'], ['TARSKI 1933', '真之不可定义', 'Tarski']];
  const rise = ease(at(S, 1, 0.9));
  const cy = 690 + (300 - 690) * rise;
  NAMES.forEach(([s, zh, ph], i) => {
    const x = W / 2 + (i - 1.5) * 360, a = Q(S, 0, ph, 0.5) * out;
    chip(x, cy, 300, 62, s, C.argued, a, 24, F.orb);
    txt(zh, x, cy + 66, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.dim, a });
    arrow(x, cy + 92, W / 2 + (i - 1.5) * 90, 470, C.argued, a * Q(S, 1, 'Lawvere', 0.6) * 0.7, 2);
  });
  const fa = Q(S, 1, 'Lawvere', 0.6) * out;
  txt('LAWVERE 1969 · ONE PATTERN', W / 2, 520, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: fa, ls: 4 });
  txt('d(a)  =  f( g(a, a) )', W / 2, 615, { size: 76, fam: F.math, w: 700, align: 'center', c: C.white, a: fa, ab: 2 });
  txt('check it on a 2 × 2 table →', W / 2, 720, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'two-by-two table', 0.5) * out });
};

SCENES.catalog = S => {
  const out = outOf(S);
  const fa = Q(S, 0, 'Take two addresses', 0.6) * out;
  const rowsA = [Q(S, 0, 'Each address names a row', 0.6), Q(S, 0, 'a function', 0.6)];
  const valsA = [Q(S, 1, 'row zero reads', 0.5), Q(S, 1, 'row one reads', 0.5)];
  boardFrame(fa, rowsA, valsA);
  /* definitions panel on the right */
  const pa = at(S, 0, 0.7, 0.3) * out;
  panel(1190, 230, 530, 330, pa, C.cyan, 'LISTING · 目录');
  const rows = [
    ['A = { a₀, a₁ }', 'addresses · 地址', 'Take two addresses'],
    ['Y = { F, T }', 'truth values · 真值', 'Take two addresses'],
    ['g : A → A → Y', 'the listing · 目录', 'Each address names a row'],
    ['g(a) : A → Y', 'a row · 一行', 'a function']
  ];
  rows.forEach(([m, l, ph], k) => {
    const a = pa * Q(S, 0, ph, 0.5, 0.2);
    txt(m, 1220, 306 + k * 66, { size: 32, fam: F.math, w: 700, c: C.white, a });
    txt(l, 1690, 306 + k * 66, { size: 20, fam: F.zh, w: 700, align: 'right', c: C.dim, a });
  });
  const ra = Q(S, 1, 'row one reads', 0.6, 1.0) * out;
  txt('g(a₀) = (T, F)      g(a₁) = (T, T)', 880, 660, { size: 40, fam: F.math, w: 700, align: 'center', c: C.now, a: ra });
  txt('each row is one function A → Y', 880, 712, { size: 22, fam: F.mono, align: 'center', c: C.dim, a: ra });
};

SCENES.twist = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed']]);
  boardFrame(clamp(u / 0.4) * out, [1, 1], [1, 1]);
  /* the diagonal */
  const qd = Q(S, 0, 'read down the diagonal', 0.6) * out;
  const qf = Q(S, 0, 'flip every entry', 0.6) * out;
  dashed(BX[0] - CW / 2 + 10, BY[0] - CH / 2 + 10, BX[1] + CW / 2 - 10, BY[1] + CH / 2 - 10, C.now, qd * 0.6, 2);
  [0, 1].forEach(i => box(BX[i] - CW / 2 + 6, BY[i] - CH / 2 + 6, CW - 12, CH - 12, C.now, qd, 2.5, rgba(C.now, 0.08)));
  const DX = 1225, TX = 1475;
  txt('g(a, a)', DX, 274, { size: 30, fam: F.math, w: 700, align: 'center', c: C.now, a: qd });
  txt('d(a) = ¬g(a, a)', TX, 274, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: qf });
  [0, 1].forEach(i => {
    const v = EX[i][i];
    cell(DX, BY[i], 150, CH, v, qd * Q(S, 0, 'diagonal', 0.5, 0.3 + 0.25 * i), { edge: C.now, size: 54 });
    arrow(DX + 82, BY[i], TX - 82, BY[i], C.dim, qf, 2);
    txt('¬', (DX + TX) / 2, BY[i] - 14, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: qf });
    cell(TX, BY[i], 150, CH, EX_D[i], qf * clamp((u - phraseAt(S, 0, 'flip every entry') - 0.25 * i) / 0.4), { edge: C.white, size: 54 });
  });
  /* the new row d under the table */
  const qr = Q(S, 1, 'The new row d', 0.6) * out;
  line(RLX - 90, 540, BX[1] + CW / 2, 540, C.dim, qr, 1.5);
  txt('d', RLX, 618, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: qr });
  const c0 = Q(S, 1, 'differs from row zero', 0.5) * out, c1 = Q(S, 1, 'from row one in', 0.5) * out;
  [0, 1].forEach(j => cell(BX[j], 606, CW, 110, EX_D[j], qr, { edge: (j ? c1 : c0) > 0 ? C.now : C.white, edgeA: 0.9, lw: (j ? c1 : c0) > 0 ? 2.5 : 1.2 }));
  [c0, c1].forEach((c, i) => {
    if (c <= 0) return;
    box(BX[i] - CW / 2 + 6, BY[i] - CH / 2 + 6, CW - 12, CH - 12, C.now, c, 3.5);
    txt(`column a${SUBS_N[i]} :  d = ${TF(EX_D[i])}  ≠  ${TF(EX[i][i])} = g(a${SUBS_N[i]}, a${SUBS_N[i]})`, 560, 720 + 50 * i, { size: 30, fam: F.math, w: 700, c: C.white, a: c });
  });
  /* not in the list */
  const qn = at(S, 2, 0.6) * out;
  txt('d  ∉  { g(a₀), g(a₁) }', 1400, 626, { size: 44, fam: F.math, w: 700, align: 'center', c: C.white, a: qn, ab: 2 });
  stamp('ESCAPED', 1430, 752, at(S, 2, 0.45, 0.5) * out, C.now, 48, -0.06);
};

/* the sixteen listings */
function mini(x, y, g, a, hot) {
  if (a <= 0.003) return;
  const d = DG.diag(DG.not, g), esc = DG.escapes(DG.not, g);
  box(x, y, 200, 138, hot ? C.now : C.cyan, a * (hot ? 1 : 0.45), hot ? 2.2 : 1.1, 'rgba(4,10,24,0.55)');
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
    const cx = x + 32 + j * 38, cy = y + 40 + i * 36;
    if (i === j) fillBox(cx - 17, cy - 16, 34, 32, rgba(C.now, 0.18), a);
    txt(TF(g[i][j]), cx, cy + 8, { size: 22, fam: F.mono, w: 700, align: 'center', c: TFC(g[i][j]), a });
  }
  txt('→', x + 112, y + 66, { size: 20, fam: F.math, align: 'center', c: C.dim, a });
  for (let j = 0; j < 2; j++) {
    box(x + 128 + j * 34, y + 42, 30, 34, C.white, a * 0.5, 1);
    txt(TF(d[j]), x + 143 + j * 34, y + 66, { size: 20, fam: F.mono, w: 700, align: 'center', c: TFC(d[j]), a });
  }
  txt('d', x + 160, y + 34, { size: 16, fam: F.math, align: 'center', c: C.dim, a });
  txt(esc ? 'd ∉ rows' : 'LANDED', x + 100, y + 124, { size: 18, fam: F.mono, w: 700, align: 'center', c: esc ? C.cyan : C.now, a });
}
SCENES.every = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean proves', 'lean']]);
  const t0 = phraseAt(S, 0, 'Try all sixteen'), t1 = Math.max(t0 + 1.5, lineAt(S, 0).e);
  let shown = 0;
  DG.ALL.forEach((g, k) => {
    const ts = t0 + (t1 - t0) * k / 16, a = clamp((u - ts) / 0.35) * out;
    if (a > 0) shown = k + 1;
    const x = 160 + (k % 4) * 214, y = 206 + Math.floor(k / 4) * 152;
    mini(x, y, g, a * clamp(u / 0.4), u >= ts && u < ts + (t1 - t0) / 16 + 0.2);
  });
  /* the counter and the law */
  const ca = at(S, 0, 0.5, 0.6) * out;
  panel(1100, 206, 620, 220, ca, C.cyan, 'ALL 2 × 2 LISTINGS · f = ¬');
  const esc = ESC.slice(0, shown).filter(Boolean).length;
  txt(`${esc} / 16`, 1410, 352, { size: 96, fam: F.orb, w: 900, align: 'center', c: C.white, a: ca, ab: 2 });
  txt('twisted diagonals escaped', 1410, 400, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ca });
  const la = at(S, 1, 0.6) * out;
  panel(1100, 460, 620, 368, la, C.lean, 'THE GENERAL LAW · 一般定律');
  txt('∀ y,  f(y) ≠ y', 1130, 548, { size: 40, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'no fixed point', 0.5) * out });
  txt('⟹  ∀ g : A → A → Y,', 1130, 610, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'the diagonal escapes', 0.5) * out });
  txt('d ∉ range(g)', 1190, 664, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'the diagonal escapes', 0.5, 0.3) * out });
  txt('A, Y any types · no finiteness', 1130, 712, { size: 20, fam: F.mono, c: C.dim, a: Q(S, 1, 'of any size', 0.5) * out });
  leanChip(1130, 768, 'D5/S0/Diagonal/Lawvere/QualitativeEscape.escaped_of_fixedPointFree', Q(S, 1, 'Lean proves', 0.6, 0.4) * out, { size: 22, maxW: 570 });
};

SCENES.landing = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'lean'], [2, null, 'computed']]);
  /* left: the landing law */
  const la = at(S, 0, 0.6) * out;
  panel(150, 206, 760, 620, la, C.lean, 'LANDING LAW · 着陆律');
  txt('g(a₀)  =  d', 190, 312, { size: 48, fam: F.math, w: 700, c: C.white, a: Q(S, 0, 'landed on the twisted diagonal', 0.5) * out });
  txt('⟹  g(a₀, a₀) = d(a₀) = f( g(a₀, a₀) )', 190, 392, { size: fitSize('⟹  g(a₀, a₀) = d(a₀) = f( g(a₀, a₀) )', 34, F.math, 700, 0, 690), fam: F.math, w: 700, c: C.white, a: Q(S, 0, 'its diagonal entry', 0.5) * out });
  txt('the diagonal entry is a fixed point of f', 190, 448, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 0, 'a fixed point of the twist', 0.5) * out });
  leanChip(190, 520, 'D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed', Q(S, 0, 'a fixed point of the twist', 0.6, 0.3) * out, { size: 24, maxW: 680 });
  /* left, below: negation has no fixed point */
  const qn = at(S, 2, 0.5) * out;
  line(190, 610, 870, 610, C.dim, qn, 1.2);
  txt('¬T = F ≠ T', 190, 672, { size: 38, fam: F.math, w: 700, c: C.white, a: qn });
  txt('¬F = T ≠ F', 540, 672, { size: 38, fam: F.math, w: 700, c: C.white, a: qn });
  txt('f = ¬ has no fixed point · no row can land', 190, 736, { size: 24, fam: F.mono, w: 700, c: C.now, a: Q(S, 2, 'nothing can land', 0.5) * out });
  /* right: the identity twist captures a one-row listing */
  const ra = at(S, 1, 0.6) * out;
  panel(990, 206, 730, 620, ra, C.lean, 'A FIXED POINT LETS IT LAND');
  txt('f = id ,   A = { ★ } ,   g(★, ★) = T', 1020, 290, { size: 30, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'the identity', 0.5) * out });
  const qc = Q(S, 1, 'one row reading true', 0.5) * out;
  txt('★', 1220, 360, { size: 34, fam: F.math, w: 700, align: 'center', c: C.cyan, a: qc });
  txt('g(★)', 1080, 438, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: qc });
  cell(1220, 426, 170, 110, true, qc);
  txt('d(★) = id(T) = T', 1500, 438, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: Q(S, 1, 'captures its own diagonal', 0.5) * out });
  txt('g(★) = d  ·  not escaped', 1355, 540, { size: 30, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'captures its own diagonal', 0.5, 0.4) * out });
  stamp('CAPTURED', 1355, 640, Q(S, 1, 'captures its own diagonal', 0.4, 0.7) * out, C.now, 40, -0.05);
  leanChip(1020, 748, 'D5/S0/Diagonal/Lawvere/QualitativeEscape.exists_captured_listing_of_fixedPoint', Q(S, 1, 'captures its own diagonal', 0.6, 1.0) * out, { size: 22, maxW: 670 });
};

/* the four Boolean endomaps and an evaluator */
const MAP_NAMES = [['const F', '常假'], ['identity', '恒等'], ['negation', '取反'], ['const T', '常真']];
const MX = [390, 770, 1150, 1530];
SCENES.maps = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'perfectly faithful', 'lean']]);
  const named = Q(S, 1, 'names at most two', 0.5), missed = Q(S, 1, 'always picks one it missed', 0.5);
  DG.MAPS.forEach((m, k) => {
    const a = Q(S, 0, 'exactly four maps', 0.5, 0.15 * k) * out;
    const isNamed = EVAL.includes(k), isD = k === EVAL_D;
    const col = isD && missed > 0 ? C.now : isNamed && named > 0 ? C.cyan : C.dim;
    const x = MX[k] - 160, y = 206;
    box(x, y, 320, 180, col, a * (col === C.dim ? 0.5 : 1), col === C.dim ? 1.2 : 2.4, 'rgba(4,10,24,0.6)');
    txt(`δ${SUBS_N[k]}`, x + 22, y + 46, { size: 36, fam: F.math, w: 700, c: C.white, a });
    txt(MAP_NAMES[k][0], x + 298, y + 40, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a });
    txt(MAP_NAMES[k][1], x + 298, y + 66, { size: 20, fam: F.zh, w: 700, align: 'right', c: C.dim, a });
    [0, 1].forEach(i => {
      txt(`${TF(!!i)} ↦`, x + 28, y + 112 + i * 44, { size: 30, fam: F.mono, w: 700, c: C.white, a });
      txt(TF(m[i]), x + 100, y + 112 + i * 44, { size: 30, fam: F.mono, w: 700, c: TFC(m[i]), a });
    });
    if (isNamed) txt(`= E(${TF(k === EVAL[1])})`, x + 298, y + 156, { size: 24, fam: F.math, w: 700, align: 'right', c: C.cyan, a: a * named });
    if (isD) txt('= d · MISSED', x + 298, y + 156, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.now, a: a * missed });
  });
  /* the evaluator and its flipped diagonal */
  const ea = Q(S, 1, 'An evaluator', 0.5) * out;
  panel(230, 430, 560, 220, ea, C.cyan, 'EVALUATOR · 求值器');
  txt('E : Bool → (Bool → Bool)', 260, 508, { size: 32, fam: F.math, w: 700, c: C.white, a: ea });
  txt('E(F) = δ₁     E(T) = δ₃', 260, 572, { size: 34, fam: F.math, w: 700, c: C.cyan, a: ea * named });
  txt('names 2 of the 4 maps', 260, 620, { size: 20, fam: F.mono, c: C.dim, a: ea * named });
  const da = Q(S, 1, 'flipped diagonal', 0.5) * out;
  panel(830, 430, 860, 220, da, C.now, 'FLIPPED DIAGONAL · d(b) = ¬E(b)(b)');
  txt('d(F) = ¬E(F)(F) = ¬δ₁(F) = ¬F = T', 860, 508, { size: 32, fam: F.math, w: 700, c: C.white, a: da });
  txt('d(T) = ¬E(T)(T) = ¬δ₃(T) = ¬T = F', 860, 562, { size: 32, fam: F.math, w: 700, c: C.white, a: da * Q(S, 1, 'flipped diagonal', 0.5, 0.5) });
  txt('d = δ₂  ∉  { δ₁, δ₃ }', 860, 622, { size: 34, fam: F.math, w: 700, c: C.now, a: da * missed });
  /* all sixteen evaluators, and the Lean theorem */
  const ca = Q(S, 1, 'always picks one it missed', 0.5, 0.8) * out;
  txt(`all ${EVAL_MISS} / 16 evaluators miss their flipped diagonal`, 230, 704, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: ca });
  const qa = at(S, 2, 0.6) * out;
  txt('id : Bool → Bool injective   ∧   ¬ ∃ E : Bool → Bool → Bool, E surjective', 230, 750, { size: fitSize('id : Bool → Bool injective   ∧   ¬ ∃ E : Bool → Bool → Bool, E surjective', 28, F.math, 700, 0, 1460), fam: F.math, w: 700, c: C.white, a: qa });
  leanChip(230, 800, 'D5/S3/ConceptDynamics/Representation/DiagonalEscapeNeedsTypeExtension.state_faithfulness_not_self_description_closure', Q(S, 2, 'cannot encode', 0.6) * out, { size: 22, maxW: 1460 });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { zh: '第一章 逻辑与基础', en: 'Chapter 1 · Logic and Foundations' });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1320, cy: 420, camZ: 7, lw: 1.4, dots: false });
  /* the worked table with its flipped diagonal */
  const ox = -380, oy = 60;
  ctx.save(); ctx.translate(ox, oy);
  boardFrame(1, [1, 1], [1, 1]);
  [0, 1].forEach(i => box(BX[i] - CW / 2 + 6, BY[i] - CH / 2 + 6, CW - 12, CH - 12, C.now, 1, 2.5, rgba(C.now, 0.08)));
  dashed(BX[0] - CW / 2 + 10, BY[0] - CH / 2 + 10, BX[1] + CW / 2 - 10, BY[1] + CH / 2 - 10, C.now, 0.6, 2);
  txt('d', RLX, 618, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white });
  [0, 1].forEach(j => cell(BX[j], 606, CW, 110, EX_D[j], 1, { edge: C.now, edgeA: 0.9, lw: 2.5 }));
  ctx.restore();
  txt('d = ¬ diag  ∉  rows', 600, 820, { size: 40, fam: F.math, w: 700, align: 'center', c: C.now, ab: 2 });
  txt(DATA.film.title_zh.split('：')[0], 1320, 360, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title_zh.split('：')[1] || '', 1320, 440, { size: 44, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  const en = DATA.film.title.toUpperCase();
  txt(en, 1320, 530, { size: fitSize(en, 40, F.orb, 900, 4, 980), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('d(a) = f( g(a, a) )', 1320, 640, { size: 56, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1320, 760, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh.split('：')[0]} · 第一章`, 1320, 810, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1200, 2, TL.scenes[2]);
  post(3);
};
