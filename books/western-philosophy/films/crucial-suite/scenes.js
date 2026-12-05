/* Film · The Crucial Suite: Two Tests, Three Models · 关键实验套件：两项测试裁决三个模型
   (book western-philosophy, chapter 5). Scenes for theme/film/engine.js.
   Everything on screen is computed here, exactly, from the objects trureturing formalizes:
     D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign.lean — models Fin 3 = {0, 1, 2},
       changeX(m) = decide (m = 1), changeY(m) = decide (m = 2); either test alone is not injective, the joint
       readout is, and every exact static selection is {X, Y};
     D5/S3/ConceptDynamics/Experiment/FiniteExperimentCoverCriterion.lean — a selection identifies the target
       relative to the baseline exactly when its separated pairs cover every pair the baseline leaves
       unresolved and the target distinguishes;
     D5/S3/ConceptDynamics/ExperimentDesign/ThreeStateAdaptiveEarlyStopping.lean — states none, some false,
       some true (the book's 0, 1, 2) with prior 1 − 2ε, ε, ε; first readout isNone, second "is some true";
       static length 2, adaptive expected length 1 + 2ε < 2 for 0 < ε < 1/2.
   FILM.init re-derives the pair sets, checks the cover criterion against brute force for every selection,
   and checks the expected lengths in exact rational arithmetic for several ε; any disagreement is a page
   error, which stops the render. */
'use strict';

const MODELS = [0, 1, 2];
const TESTS = {
  X: { id: 'X', q: 'm = 1 ?', f: m => m === 1, col: () => C.cyan },
  Y: { id: 'Y', q: 'm = 2 ?', f: m => m === 2, col: () => C.mag }
};
const PAIRS = [[0, 1], [0, 2], [1, 2]];
const key = (i, j) => `${Math.min(i, j)}${Math.max(i, j)}`;
const FT = b => (b ? 'T' : 'F');
const baseline = () => 'same';          // the baseline evidence does not tell the three models apart
const target = m => m;                  // the question: which model is it?
/* the unresolved pairs U and the separated pairs Sep(e) of each test */
const UNRESOLVED = PAIRS.filter(([i, j]) => baseline(i) === baseline(j) && target(i) !== target(j)).map(p => key(...p));
const SEP = {};
Object.values(TESTS).forEach(t => { SEP[t.id] = UNRESOLVED.filter(k => t.f(+k[0]) !== t.f(+k[1])); });
/* exact rationals [n, d] */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const rat = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const radd = (p, q) => rat(p[0] * q[1] + q[0] * p[1], p[1] * q[1]);
const rmul = (p, q) => rat(p[0] * q[0], p[1] * q[1]);
/* the three-state early-stopping design (the book's 0, 1, 2 = none, some false, some true) */
const first = m => m === 0;             // isNone
const second = m => m === 2;            // "is some true"
const staticTranscript = m => [first(m), second(m)];
const adaptiveTranscript = m => (first(m) ? [true] : [false, second(m)]);
const prior = (m, eps) => (m === 0 ? radd([1, 1], rmul([-2, 1], eps)) : eps);
const expected = (tr, eps) => MODELS.reduce((s, m) => radd(s, rmul(prior(m, eps), [tr(m).length, 1])), [0, 1]);
const EPS = [1, 10];
const E_ADAPT = expected(adaptiveTranscript, EPS), E_STATIC = expected(staticTranscript, EPS);

FILM.init.push(() => {
  const E = window.FILM_ERRORS, injective = f => new Set(MODELS.map(m => JSON.stringify(f(m)))).size === MODELS.length;
  if (UNRESOLVED.join() !== '01,02,12') E.push('unresolved pairs changed');
  if (SEP.X.join() !== '01,12' || SEP.Y.join() !== '02,12') E.push('separated pairs changed');
  if (injective(TESTS.X.f) || injective(TESTS.Y.f)) E.push('a single test is injective');
  if (!injective(m => [TESTS.X.f(m), TESTS.Y.f(m)])) E.push('the joint readout is not injective');
  /* every selection: identifies (brute force) ⇔ its separated pairs cover U; exact only for {X, Y} */
  [[], ['X'], ['Y'], ['X', 'Y']].forEach(sel => {
    const read = m => [baseline(m), ...sel.map(t => TESTS[t].f(m))];
    const identifies = MODELS.every(i => MODELS.every(j => JSON.stringify(read(i)) !== JSON.stringify(read(j)) || target(i) === target(j)));
    const cover = new Set(sel.flatMap(t => SEP[t]));
    const covers = UNRESOLVED.every(k => cover.has(k));
    if (identifies !== covers) E.push(`cover criterion fails for {${sel}}`);
    if (identifies !== (sel.length === 2)) E.push(`exact selection {${sel}}`);
  });
  if (!injective(staticTranscript) || !injective(adaptiveTranscript)) E.push('a transcript is not injective');
  [[1, 10], [1, 4], [1, 3], [49, 100]].forEach(eps => {
    const a = expected(adaptiveTranscript, eps), s = expected(staticTranscript, eps), want = radd([1, 1], rmul([2, 1], eps));
    if (s.join() !== '2,1' || a.join() !== want.join() || !(a[0] * s[1] < s[0] * a[1])) E.push(`expected lengths at ε = ${eps.join('/')}`);
  });
  if (E_ADAPT.join() !== '6,5') E.push('1 + 2ε at ε = 1/10 is not 6/5');
});
Object.assign(FILM.speed, { open: 0.03, models: 0.016, single: 0.02, suite: 0.02, adaptive: 0.014, close: 0.025 });

/* the largest size ≤ size at which s fits in maxW */
function fit(s, maxW, size, fam, w = 700, ls = 0) { while (size > 10 && tw(s, size, fam, w, ls) > maxW) size -= 1; return size; }
function disc(x, y, r, col, a, fill = 'rgba(4,10,24,0.92)') {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, r, col, a, 2.5);
}

/* ---------- the triangle of rival models: nodes 0, 1, 2 and the three pairs ----------
   edges: { '01': { cols: [colour, …], a, dash, hot }, … } */
function triangle(cx, cy, w, h, r, a, edges = {}, o = {}) {
  if (a <= 0.003) return;
  const P = [[cx, cy - h / 2], [cx - w / 2, cy + h / 2], [cx + w / 2, cy + h / 2]];
  PAIRS.forEach(([i, j]) => {
    const e = edges[key(i, j)] || {}, ea = a * (e.a == null ? 1 : e.a);
    if (ea <= 0.003) return;
    const [x1, y1] = P[i], [x2, y2] = P[j], L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    const cols = e.cols || [C.dim];
    if (e.hot) line(x1, y1, x2, y2, rgba(C.now, 0.35), ea * e.hot, 16);
    cols.forEach((c, k) => {
      const off = (k - (cols.length - 1) / 2) * 7;
      (e.dash ? dashed : line)(x1 + nx * off, y1 + ny * off, x2 + nx * off, y2 + ny * off, c, ea, e.dash ? 2 : 4);
    });
    if (e.label) {
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, s = my < cy + h / 2 - 2 ? (mx < cx ? -1 : 1) : 0;
      txt(e.label, mx + s * 52, my + (s ? -6 : 46), { size: o.lsize || 22, fam: F.mono, w: 700, align: 'center', c: e.lc || C.white, a: ea });
    }
  });
  P.forEach(([x, y], m) => {
    disc(x, y, r, o.nodeCol ? o.nodeCol(m) : C.cyan, a);
    txt(String(m), x, y + r * 0.42, { size: r * 1.15, fam: F.orb, w: 900, align: 'center', c: C.white, a });
  });
}
const pairText = k => `{${k[0]}, ${k[1]}}`;

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  if (u >= phraseAt(S, 0, 'Bacon')) badgeQ(S, [[0, 'Bacon', 'argued']]);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4), en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 480, { size: fit(DATA.film.title_zh, 1480, 96, F.zh, 900), fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 5), W / 2, 580, { size: fit(en, 1500, 46, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 4, ab: 2 });
  }
  /* Bacon: one test, one verdict */
  const ba = at(S, 0, 0.7, 0.3) * (1 - at(S, 1, 0.6, 0.0) * 0.75);
  if (ba > 0) {
    txt('EXPERIMENTUM CRUCIS · 关键实验', W / 2, 260, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ba, ls: 3 });
    chip(560, 430, 300, 90, 'THEORY T₁', C.cyan, ba, 32, F.orb);
    chip(1360, 430, 300, 90, 'THEORY T₂', C.mag, ba, 32, F.orb);
    const q = Q(S, 0, 'a single test', 0.6);
    chip(960, 430, 220, 76, 'ONE TEST', C.now, ba * q, 28, F.orb);
    arrow(850, 430, 720, 430, C.dim, ba * q, 2.5); arrow(1070, 430, 1200, 430, C.dim, ba * q, 2.5);
  }
  /* Duhem–Quine: every test carries auxiliaries */
  const da = at(S, 1, 0.6, 0.2);
  if (da > 0) {
    const q = Q(S, 1, 'auxiliary assumptions', 0.6), q2 = Q(S, 1, 'can survive it', 0.6);
    [['A₁', 560], ['A₂', 1360]].forEach(([s, x]) => chip(x, 560, 300, 64, `+ auxiliary ${s}`, C.white, da * q, 26));
    txt('both bundles can fit the same reading', W / 2, 700, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.now, a: da * q2 });
  }
};

/* the right-hand triangle, shared by the scenes that follow */
const TRI = { cx: 1420, cy: 470, w: 460, h: 340, r: 44 };

SCENES.models = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  const a0 = at(S, 0, 0.6) * out;
  /* the baseline readings: one reading for all three models */
  if (a0 > 0) {
    txt('BASELINE EVIDENCE · 基线证据', 200, 270, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: a0, ls: 2 });
    MODELS.forEach((m, i) => {
      const y = 360 + i * 100, p = a0 * Q(S, 0, ['zero', 'one and two', 'one and two'][i], 0.5, i === 2 ? 0.3 : 0);
      chip(280, y, 110, 70, `m = ${m}`, C.cyan, p, 26);
      arrow(345, y, 470, y, C.dim, p, 2);
      chip(600, y, 220, 70, 'reading r', C.white, p, 26);
    });
    txt('same reading → baseline cannot tell 0, 1, 2 apart', 200, 700, { size: 24, fam: F.mono, w: 700, c: C.now, a: a0 * Q(S, 0, 'cannot tell apart', 0.5) });
  }
  /* the three unresolved pairs */
  const a1 = at(S, 1, 0.6, -0.4) * out;
  const ks = ['01', '02', '12'], phr = ['zero and one', 'zero and two', 'one and two'];
  const edges = {};
  ks.forEach((k, i) => { edges[k] = { cols: [C.now], dash: true, a: Q(S, 1, phr[i], 0.5), label: pairText(k), lc: C.now }; });
  triangle(TRI.cx, TRI.cy, TRI.w, TRI.h, TRI.r, Math.max(a1, a0 * 0.9) * out, a1 > 0 ? edges : {});
  txt(`U = { ${ks.map(pairText).join(', ')} }`, TRI.cx, 760, { size: 32, fam: F.math, w: 700, align: 'center', c: C.white, a: a1 * Q(S, 1, 'one and two', 0.5, 0.4) });
  txt('unresolved pairs · 未决模型对', TRI.cx, 806, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.dim, a: a1 * Q(S, 1, 'one and two', 0.5, 0.4) });
};

/* ---------- the response table ---------- */
const TB = { x: 170, y: 250, cols: [250, 450, 650, 880], rows: [370, 450, 530] };
function table(a, o = {}) {
  if (a <= 0.003) return;
  const heads = ['m', 'X: m = 1 ?', 'Y: m = 2 ?', '(X, Y)'], hc = [C.dim, C.cyan, C.mag, C.white];
  const show = [1, o.x == null ? 1 : o.x, o.y == null ? 1 : o.y, o.joint || 0];
  heads.forEach((h, c) => txt(h, TB.cols[c], TB.y + 50, { size: 24, fam: F.mono, w: 700, align: 'center', c: hc[c], a: a * show[c] }));
  line(TB.x, TB.y + 76, 1000, TB.y + 76, C.dim, a * 0.7, 1.2);
  MODELS.forEach((m, i) => {
    const y = TB.rows[i], hot = o.hot && o.hot.includes(m);
    if (hot) fillBox(TB.x, y - 40, 830, 58, rgba(C.now, 0.12), a);
    txt(String(m), TB.cols[0], y, { size: 34, fam: F.orb, w: 900, align: 'center', c: C.white, a });
    const vx = TESTS.X.f(m), vy = TESTS.Y.f(m);
    txt(FT(vx), TB.cols[1], y, { size: 34, fam: F.mono, w: 700, align: 'center', c: vx ? C.cyan : C.dim, a: a * show[1] });
    txt(FT(vy), TB.cols[2], y, { size: 34, fam: F.mono, w: 700, align: 'center', c: vy ? C.mag : C.dim, a: a * show[2] });
    txt(`(${FT(vx)}, ${FT(vy)})`, TB.cols[3], y, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: a * show[3] });
  });
}
/* one test's triangle: its separated pairs coloured, the pair it misses amber */
function testTriangle(t, cx, a, hotMiss) {
  const edges = {};
  UNRESOLVED.forEach(k => {
    const sep = SEP[t.id].includes(k);
    edges[k] = sep ? { cols: [t.col()] } : { cols: [C.now], dash: true, hot: hotMiss, label: 'tied', lc: C.now };
  });
  triangle(cx, 470, 280, 230, 32, a, edges, { lsize: 20 });
  txt(`TEST ${t.id}`, cx, 300, { size: 26, fam: F.orb, w: 900, align: 'center', c: t.col(), a });
  txt(`Sep(${t.id}) = { ${SEP[t.id].map(pairText).join(', ')} }`, cx, 660, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a });
  const miss = UNRESOLVED.filter(k => !SEP[t.id].includes(k));
  txt(`misses ${miss.map(pairText).join(', ')}`, cx, 700, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: a * hotMiss });
}
SCENES.single = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  const ax = at(S, 0, 0.6) * out, ay = at(S, 1, 0.6) * out;
  table(at(S, 0, 0.6) * out, { x: 1, y: at(S, 1, 0.6), joint: 0 });
  testTriangle(TESTS.X, 1220, ax, Q(S, 0, 'but not zero from two', 0.5));
  testTriangle(TESTS.Y, 1620, ay, Q(S, 1, 'but misses zero and one', 0.5));
  const a2 = at(S, 2, 0.6) * out;
  txt('each test alone: 2 of 3 pairs · not injective', 1420, 790, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: a2 });
  txt('no single crucial test', 585, 680, { size: 34, fam: F.orb, w: 900, align: 'center', c: C.white, a: a2 * Q(S, 2, 'neither test alone', 0.5) });
  txt('单独一项都不是关键实验', 585, 730, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.dim, a: a2 * Q(S, 2, 'neither test alone', 0.5) });
};

/* ---------- the union covers U ---------- */
/* one Lean citation, by its whole GID: LEAN ✓ chip, the theorem's name, and its namespace below */
function leanChip(x, y, gid, a) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  const cut = r.label.lastIndexOf('.'), short = r.label.slice(cut + 1), ns = r.label.slice(0, cut);
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(short, x + wh + 14, y, { size: 26, fam: F.mono, w: 700, c: C.lean, a });
  txt(ns, x + wh + 14, y + 26, { size: 16, fam: F.mono, c: C.dim, a });
}
const GID = {
  cover: 'D5/S3/ConceptDynamics/Experiment/FiniteExperimentCoverCriterion.finite_experiment_cover_criterion',
  exact: 'D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign.static_exact_design',
  adapt: 'D5/S3/ConceptDynamics/ExperimentDesign/ThreeStateAdaptiveEarlyStopping.three_state_adaptive_early_stopping_strict_advantage'
};
SCENES.suite = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [1, 'In general', 'lean']]);
  /* line 0: the joint column, all three rows distinct */
  const tOut = 1 - at(S, 1, 0.6, -0.2);
  const joint = Q(S, 0, 'Every model gets', 0.6);
  table(clamp(u / 0.5) * tOut * out, { joint, hot: joint > 0.5 ? [0, 1, 2] : [] });
  txt('three distinct answers → the joint readout is injective', 170, 640, { size: 24, fam: F.mono, w: 700, c: C.now, a: joint * tOut * out });
  /* the union triangle */
  const cov = Q(S, 0, 'cover all three', 0.6);
  const edges = {};
  UNRESOLVED.forEach(k => {
    const cols = ['X', 'Y'].filter(t => SEP[t].includes(k)).map(t => TESTS[t].col());
    edges[k] = { cols, label: pairText(k), lc: C.white };
  });
  triangle(TRI.cx, 450, TRI.w, TRI.h, TRI.r, clamp(u / 0.5) * out, cov > 0 ? edges : {});
  txt('Sep(X) ∪ Sep(Y) = U', TRI.cx, 720, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: cov * out, ab: 2 });
  txt('cyan: X  ·  magenta: Y', TRI.cx, 766, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: cov * out });
  /* lines 1–2: the criterion and the minimal suite */
  const g = at(S, 1, 0.6, 0.1) * out;
  if (g > 0) {
    panel(150, 250, 880, 330, g, C.cyan, 'PAIR COVER · 成对覆盖');
    txt('U = { {i, j} : base(i) = base(j), target(i) ≠ target(j) }', 180, 330, { size: 26, fam: F.math, w: 700, c: C.white, a: g });
    txt('Sep(e) = the pairs of U that test e separates', 180, 382, { size: 26, fam: F.math, w: 700, c: C.white, a: g });
    txt('suite identifies the target  ⇔  U = ⋃ Sep(e)', 180, 450, { size: 32, fam: F.math, w: 700, c: C.cyan, a: g * Q(S, 1, 'exactly when', 0.5) });
    const m2 = Q(S, 2, 'no smaller suite', 0.5);
    txt('drop X → {0, 1} stays tied', 180, 516, { size: 24, fam: F.mono, w: 700, c: C.now, a: g * m2 });
    txt('drop Y → {0, 2} stays tied', 600, 516, { size: 24, fam: F.mono, w: 700, c: C.now, a: g * m2 });
  }
  leanChip(170, 660, GID.cover, Q(S, 1, 'separated pairs cover', 0.5) * out);
  leanChip(170, 760, GID.exact, Q(S, 2, 'must contain both tests', 0.5) * out);
};

/* ---------- early stopping ---------- */
const fr = p => (p[1] === 1 ? String(p[0]) : `${p[0]}/${p[1]}`);
SCENES.adaptive = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'strictly below two', 'lean']]);
  /* priors */
  const a0 = at(S, 0, 0.6, 0.6) * out;
  const pr = Q(S, 0, 'Suppose model zero is likely', 0.6);
  /* the tree */
  const root = [520, 280], no = [760, 470], leaves = { 0: [290, 470], 2: [640, 640], 1: [880, 640] };
  const t1 = Q(S, 1, 'First ask', 0.6), stop = Q(S, 1, 'stop after a single test', 0.6), t2 = Q(S, 1, 'stop after a single test', 0.6, 0.6);
  chip(root[0], root[1], 300, 70, 'Z: m = 0 ?', C.now, a0 * Math.max(0.35, t1), 28);
  arrow(root[0] - 90, root[1] + 36, leaves[0][0] + 20, leaves[0][1] - 44, C.cyan, a0 * stop, 2.5);
  txt('yes', 340, 362, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: a0 * stop });
  arrow(root[0] + 90, root[1] + 36, no[0] - 20, no[1] - 40, C.dim, a0 * t2, 2.5);
  txt('no', 712, 362, { size: 22, fam: F.mono, w: 700, c: C.dim, a: a0 * t2 });
  chip(no[0], no[1], 280, 70, 'Y: m = 2 ?', C.mag, a0 * t2, 28);
  arrow(no[0] - 60, no[1] + 36, leaves[2][0] + 10, leaves[2][1] - 40, C.dim, a0 * t2, 2);
  arrow(no[0] + 60, no[1] + 36, leaves[1][0] - 10, leaves[1][1] - 40, C.dim, a0 * t2, 2);
  [[0, stop, '1 test', '1 − 2ε'], [2, t2, '2 tests', 'ε'], [1, t2, '2 tests', 'ε']].forEach(([m, p, n, w]) => {
    const [x, y] = leaves[m];
    disc(x, y, 36, C.cyan, a0 * p);
    txt(String(m), x, y + 15, { size: 40, fam: F.orb, w: 900, align: 'center', c: C.white, a: a0 * p });
    txt(n, x, y + 74, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.white, a: a0 * p });
    txt(`prior ${w}`, x, y + 104, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 * p * pr });
  });
  /* the prior, before the expectation replaces it */
  const pa0 = a0 * pr * (1 - at(S, 2, 0.5, -0.3));
  if (pa0 > 0) {
    const x = 1080, y = 250;
    panel(x, y, 680, 330, pa0, C.cyan, 'PRIOR · 先验  (bars at ε = 1/10)');
    [[0, radd([1, 1], rmul([-2, 1], EPS)), '1 − 2ε'], [1, EPS, 'ε'], [2, EPS, 'ε']].forEach(([m, p, l], i) => {
      const yy = y + 100 + i * 76, wv = 400 * p[0] / p[1];
      txt(`m = ${m}`, x + 30, yy + 8, { size: 26, fam: F.mono, w: 700, c: C.white, a: pa0 });
      fillBox(x + 150, yy - 18, wv, 30, m === 0 ? C.cyan : C.mag, pa0 * 0.85);
      txt(`${l} = ${fr(p)}`, x + 150 + wv + 16, yy + 8, { size: 24, fam: F.math, w: 700, c: C.white, a: pa0 });
    });
  }
  /* the expectation, exact */
  const e1 = at(S, 2, 0.6) * out;
  if (e1 > 0) {
    const x = 1080, y = 250;
    panel(x, y, 680, 450, e1, C.cyan, 'EXPECTED NUMBER OF TESTS · 期望测试次数');
    txt('static, always both:  E = 2', x + 30, y + 88, { size: 28, fam: F.math, w: 700, c: C.white, a: e1 });
    txt('adaptive:  (1 − 2ε)·1 + ε·2 + ε·2', x + 30, y + 146, { size: 28, fam: F.math, w: 700, c: C.white, a: e1 * Q(S, 2, 'one plus two epsilon', 0.5) });
    txt('= 1 + 2ε  <  2   for 0 < ε < 1/2', x + 30, y + 198, { size: 30, fam: F.math, w: 700, c: C.cyan, a: e1 * Q(S, 2, 'strictly below two', 0.5) });
    /* E(ε) on 0 < ε < 1/2: adaptive rises from 1 to 2, static flat at 2 */
    const px = x + 70, py = y + 400, pw = 520, ph = 150, X = e => px + pw * e * 2, Y = v => py - ph * (v - 1);
    const pa = e1 * Q(S, 2, 'strictly below two', 0.6, 0.3);
    line(px, py, px + pw, py, C.dim, pa, 1.2); line(px, py, px, py - ph - 14, C.dim, pa, 1.2);
    txt('ε', px + pw + 14, py + 6, { size: 22, fam: F.math, c: C.dim, a: pa });
    txt('1/2', px + pw, py + 28, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: pa });
    txt('1', px - 12, py + 6, { size: 18, fam: F.mono, align: 'right', c: C.dim, a: pa });
    txt('2', px - 12, Y(2) + 6, { size: 18, fam: F.mono, align: 'right', c: C.dim, a: pa });
    line(X(0), Y(2), X(0.5), Y(2), C.mag, pa, 3);
    line(X(0), Y(1), X(0.5), Y(2), C.cyan, pa, 3);
    txt('static', X(0.5), Y(2) - 12, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.mag, a: pa });
    txt('adaptive', X(0.5) - 20, Y(1.8) + 16, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: pa });
    const tenth = Q(S, 2, 'one tenth', 0.5);
    const ev = E_ADAPT[0] / E_ADAPT[1];
    dot(X(EPS[0] / EPS[1]), Y(ev), 9, 'o', pa * tenth);
    line(X(EPS[0] / EPS[1]), Y(ev) - 10, px + 40, Y(2) + 50, C.now, pa * tenth * 0.8, 1.2);
    txt(`ε = ${fr(EPS)} → ${fr(E_ADAPT)} < ${fr(E_STATIC)}`, px + 24, Y(2) + 44, { size: 24, fam: F.math, w: 700, c: C.now, a: pa * tenth });
  }
  leanChip(170, 810, GID.adapt, Q(S, 2, 'strictly below two', 0.5, 0.4) * out);
};

/* ---------- closing card ---------- */
function closeCard(S, chapter, o = {}) {
  const from = o.from || 0.1, a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  const [zh1, zh2] = b.title.zh.split('：'), [en1, en2] = b.title.en.split(': ');
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 220, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(zh1, cx, 320, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(zh2 || '', cx, 376, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: a * 0.85 });
  txt(en1, cx, 436, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  txt(en2 || '', cx, 474, { size: fit(en2 || '', 1500, 24, F.disp, 600), fam: F.disp, w: 600, align: 'center', c: C.dim, a });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  txt(chapter, cx, 540, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  txt(f.title_zh, cx, 590, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.9 });
  txt(f.title.toUpperCase(), cx, 630, { size: fit(f.title.toUpperCase(), 1500, 22, F.mono, 700, 3), fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  const yEnd = leanList(cx, 700, p3, { align: 'center', size: o.leanSize || 18, gap: 36 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, yEnd + 8, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, '第五章 · CHAPTER 5', { leanSize: 16 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 64.0, si = 3;
  background(t, TL.scenes[si], si, 6);
  const edges = {};
  UNRESOLVED.forEach(k => { edges[k] = { cols: ['X', 'Y'].filter(tt => SEP[tt].includes(k)).map(tt => TESTS[tt].col()), label: pairText(k) }; });
  triangle(470, 500, 500, 380, 54, 1, edges, { lsize: 26 });
  txt('Sep(X) ∪ Sep(Y) = U', 470, 820, { size: 44, fam: F.math, w: 700, align: 'center', c: C.white, ab: 2 });
  const tz = DATA.film.title_zh.split('：'), te = DATA.film.title.split(': ');
  txt(tz[0], 1290, 330, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(tz[1] || '', 1290, 420, { size: 50, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 2 });
  txt(te[0].toUpperCase(), 1290, 510, { size: fit(te[0].toUpperCase(), 900, 54, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt((te[1] || '').toUpperCase(), 1290, 562, { size: fit((te[1] || '').toUpperCase(), 900, 32, F.orb, 900, 3), fam: F.orb, w: 900, align: 'center', c: C.cyan, ls: 3 });
  txt('E[tests] = 1 + 2ε < 2', 1290, 660, { size: 46, fam: F.math, w: 700, align: 'center', c: C.white, ab: 2 });
  txt('no single test is crucial · the pair is exact', 1290, 712, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1290, 800, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt('《形式化西方哲学》· 第五章', 1290, 850, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1920, si, TL.scenes[si]);
  post(3);
};
