/* Film · Calculemus: Six Chapters, Six Hand Checks · 让我们算一算：六章六例 (book western-philosophy).
   Scenes for theme/film/engine.js. One scene per main chapter: the chapter's core result as a Lean citation of
   film.json "lean", and one finite example computed here, exactly, from the definitions trureturing formalizes:
     I    D5/S0/Diagonal/Lawvere/QualitativeEscape: d a = f (g a a) with f = not escapes the 2×2 table of §4 of ch01;
     II   D5/S3/ConceptDynamics/Epistemic/GettierWitness: P n := n = 0, e n := 7, admissible n := n = 1, anchor 0;
     III  D5/S0/Naming/ToleranceNonGroup: sentences Fin 3 → Fin 3, act p s = s ∘ p⁻¹, meaning 1 only at CAB;
     IV   D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation: Y = u versus Y = if x then ¬u else u,
          Int counts over the two units, CF u x x' = Y u x';
     V    D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign: changeX m = (m = 1), changeY m = (m = 2);
     VI   D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent: ControlPrinciple c e := ∃ g, e = g ∘ c, witness pairs.
   FILM.init recomputes every example and reports any disagreement as a page error, which stops the render.
   The drivers of VI, the worlds of II and the translation reading of III are model readings, labelled MODEL. */
'use strict';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const CHAPTERS = [
  { en: 'LOGIC', zh: '逻辑', topic: 'diagonal escape' },
  { en: 'KNOWLEDGE', zh: '知识', topic: 'a Gettier case' },
  { en: 'LANGUAGE', zh: '语言', topic: 'tolerance drift' },
  { en: 'METAPHYSICS', zh: '形而上学', topic: "Pearl's ladder" },
  { en: 'SCIENCE', zh: '科学', topic: 'a crucial pair cover' },
  { en: 'ETHICS', zh: '伦理', topic: 'moral luck' }
];
const GID = {
  escape: 'D5/S0/Diagonal/Lawvere/QualitativeEscape.escaped_of_fixedPointFree',
  gettierIff: 'D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_iff',
  gettierEx: 'D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_concrete_examples',
  tolerance: 'D5/S0/Naming/ToleranceNonGroup.tolerance_non_group',
  chain: 'D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain',
  separation: 'D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation.intervention_strictly_weaker_than_counterfactual',
  design: 'D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign.static_exact_design',
  luck: 'D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff'
};
const LEDGER = [[GID.escape], [GID.gettierIff, GID.gettierEx], [GID.tolerance], [GID.chain, GID.separation], [GID.design], [GID.luck]];
const TF = b => (b ? 'T' : 'F');
const TFC = b => (b ? C.cyan : C.mag);
const RIGHT = 1740;  // right edge of scene content, clear of the HUD's digest column

/* ---------- the six examples, computed exactly ---------- */
/* I · a 2×2 table over Y = Bool, the twist f = not (no fixed point), the twisted diagonal d a = f (g a a) */
const DIAG = (() => {
  const g = [[true, false], [true, true]];
  const f = b => !b;
  const d = g.map((row, a) => f(row[a]));
  const misses = g.map((row, a) => row[a] !== d[a]);
  const outside = g.every(row => row.some((v, j) => v !== d[j]));
  return { g, d, misses, outside, fixfree: [false, true].every(y => f(y) !== y) };
})();
/* II · the Lean example: P n := n = 0, constant evidence 7, belief at 0, justified when the evidence is 7 */
const GET = (() => {
  const P = n => n === 0, e = () => 7, admissible = n => n === 1, belief = n => n === 0, justified = v => v === 7;
  const anchor = 0, witness = 1;
  const jtb = [P(anchor), belief(anchor), justified(e(anchor))];
  const counter = admissible(witness) && e(witness) === e(anchor) && !P(witness);
  return { P, e, admissible, anchor, witness, jtb, counter, gettier: jtb.every(Boolean) && counter };
})();
/* III · sentences are maps Fin 3 → Fin 3 (position ↦ word), act p s = s ∘ p⁻¹, meaning 1 only at CAB */
const TOL = (() => {
  const inv = p => { const q = [0, 0, 0]; p.forEach((v, i) => { q[v] = i; }); return q; };
  const act = (p, s) => { const q = inv(p); return [0, 1, 2].map(i => s[q[i]]); };
  const name = s => s.map(i => 'ABC'[i]).join('');
  const meaning = s => (name(s) === 'CAB' ? 1 : 0);
  const abc = [0, 1, 2], swapLast = [0, 2, 1], swapFirst = [1, 0, 2];
  const acb = act(swapLast, abc), bac = act(swapFirst, abc), cab = act(swapFirst, acb);
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  return { act, name, meaning, abc, acb, bac, cab, swapLast, swapFirst, perms };
})();
/* IV · two deterministic Boolean SCMs over the units u ∈ {F, T} */
const SCM = (() => {
  const models = { no: (u, x) => u, flip: (u, x) => (x ? !u : u) };
  const Int = M => [false, true].map(x => [false, true].map(y => (M(false, x) === y ? 1 : 0) + (M(true, x) === y ? 1 : 0)));
  const CF = (M, u, factual, alternate) => M(u, alternate);
  return { models, Int, CF };
})();
/* V · three models, two change experiments */
const DES = (() => {
  const tests = { X: m => m === 1, Y: m => m === 2 };
  const pairs = [[0, 1], [0, 2], [1, 2]];
  const split = (keys, [i, j]) => keys.some(k => tests[k](i) !== tests[k](j));
  const tied = keys => pairs.filter(pr => !split(keys, pr));
  return { tests, pairs, split, tied };
})();
/* VI · three drivers: control readout c and outcome verdict e (the book's ch06 example) */
const LUCK = (() => {
  const drivers = [
    { id: 'A', choice: 'reckless', outcome: 'home safe', c: 'reckless', e: 'minor fault' },
    { id: 'B', choice: 'reckless', outcome: 'hits a pedestrian', c: 'reckless', e: 'severe guilt' },
    { id: 'C', choice: 'careful', outcome: 'home safe', c: 'careful', e: 'blameless' }
  ];
  const witnesses = [];
  drivers.forEach((x, i) => drivers.forEach((y, j) => { if (i < j && x.c === y.c && x.e !== y.e) witnesses.push([i, j]); }));
  /* try to build g with e = g ∘ c: it exists exactly when no control fiber carries two verdicts */
  const g = {}; let factor = true;
  drivers.forEach(x => { if (x.c in g && g[x.c] !== x.e) factor = false; else g[x.c] = x.e; });
  return { drivers, witnesses, factor };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (!DIAG.fixfree || TF(DIAG.d[0]) + TF(DIAG.d[1]) !== 'FF' || !DIAG.misses.every(Boolean) || !DIAG.outside) E.push('I: the diagonal example changed');
  if (!GET.gettier || GET.P(GET.witness)) E.push('II: the Gettier example changed');
  if (TOL.name(TOL.acb) !== 'ACB' || TOL.name(TOL.bac) !== 'BAC' || TOL.name(TOL.cab) !== 'CAB') E.push('III: the swaps changed');
  if (TOL.meaning(TOL.abc) !== 0 || TOL.meaning(TOL.acb) !== 0 || TOL.meaning(TOL.bac) !== 0 || TOL.meaning(TOL.cab) !== 1) E.push('III: the meanings changed');
  if (TOL.perms.filter(s => TOL.meaning(s) === 1).length !== 1) E.push('III: CAB is not the only order with meaning 1');
  const a = SCM.Int(SCM.models.no), b = SCM.Int(SCM.models.flip);
  if (JSON.stringify(a) !== JSON.stringify(b) || a.flat().some(v => v !== 1)) E.push('IV: the interventional counts differ');
  if (SCM.CF(SCM.models.no, false, false, true) !== false || SCM.CF(SCM.models.flip, false, false, true) !== true) E.push('IV: the counterfactuals changed');
  const tx = DES.tied(['X']), ty = DES.tied(['Y']), txy = DES.tied(['X', 'Y']);
  if (tx.length !== 1 || tx[0].join() !== '0,2' || ty.length !== 1 || ty[0].join() !== '0,1' || txy.length !== 0) E.push('V: the pair cover changed');
  if (LUCK.witnesses.length !== 1 || LUCK.witnesses[0].join() !== '0,1' || LUCK.factor) E.push('VI: the moral-luck example changed');
});
Object.assign(FILM.speed, { open: 0.02, logic: 0.016, knowledge: 0.014, language: 0.018, causation: 0.016, science: 0.02, ethics: 0.014, close: 0.024 });

/* ---------- shared pieces ---------- */
const fade = S => clamp(S.u / 0.5) * clamp((S.d - S.u) / 0.5);
function disc(x, y, r, col, a) {
  if (a <= 0.003) return;
  ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
}
/* the six chapters as a track: done cyan, current amber, to come dim */
function spine(k, a, o = {}) {
  if (a <= 0.003) return;
  const x0 = o.x0 || 1140, step = o.step || 116, y = o.y || 206;
  line(x0, y, x0 + step * 5, y, C.dim, a * 0.5, 1.5);
  if (k > 0) line(x0, y, x0 + step * Math.min(k, 5), y, C.cyan, a * 0.8, 2.5);
  for (let i = 0; i < 6; i++) {
    const x = x0 + step * i, col = i === k ? C.now : i < k ? C.cyan : C.dim;
    disc(x, y, i === k ? 8 : 6, col, a);
    if (i === k) ring(x, y, 15, C.now, a, 2);
    txt(ROMAN[i], x, y + 34, { size: 15, fam: F.mono, w: 700, align: 'center', c: col, a });
  }
}
function chapterHead(k, a) {
  if (a <= 0.003) return;
  txt(`CHAPTER ${String(k + 1).padStart(2, '0')}`, 140, 190, { size: 18, fam: F.mono, w: 700, c: C.cyan, a, ls: 4 });
  txt(CHAPTERS[k].en, 140, 240, { size: 40, fam: F.orb, w: 900, c: C.white, a, ls: 4, ab: 1.5 });
  const w = tw(CHAPTERS[k].en, 40, F.orb, 900, 4);
  txt(CHAPTERS[k].zh, 140 + w + 24, 238, { size: 32, fam: F.zh, w: 700, c: C.white, a: a * 0.85 });
  spine(k, a);
}
/* one Lean citation by its whole GID: LEAN ✓ block + the declaration's label; returns its width */
function leanChip(x, y, gid, a, size = 20) {
  if (a <= 0.003) return 0;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return 0; }
  const head = STR.en.lean || 'LEAN ✓', hs = Math.round(size * 0.8), wh = tw(head, hs, F.mono, 700, 1) + 18;
  fillBox(x, y - size * 0.98, wh, size * 1.3, C.lean, a * 0.95);
  txt(head, x + 9, y - size * 0.12, { size: hs, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.label, x + wh + 12, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  return wh + 12 + tw(r.label, size, F.mono, 700);
}
/* a model reading: violet head block, then the lines in violet */
function modelTag(x, y, lines, a, size = 17) {
  if (a <= 0.003) return;
  const head = 'MODEL', wh = tw(head, 15, F.mono, 700, 2) + 18;
  fillBox(x, y - 18, wh, 24, C.argued, a);
  txt(head, x + 9, y - 1, { size: 15, fam: F.mono, w: 700, c: C.bg, a, ls: 2 });
  txt('模型诠释', x + wh + 10, y, { size: 17, fam: F.zh, w: 700, c: C.argued, a });
  lines.forEach((s, i) => txt(s, x, y + 30 + i * (size + 8), { size, fam: F.mono, w: 700, c: C.argued, a }));
}
function tick(ok, x, y, a, size = 30) {
  txt(ok ? '✓' : '✗', x, y, { size, fam: F.math, w: 700, align: 'center', c: ok ? C.cyan : C.now, a });
}

/* ======================= OPEN · CALCULEMUS ======================= */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.5);
  /* the title decodes in during the lead */
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.2) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 340, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 480, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 570, { size: 36, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  }
  /* Leibniz's motto */
  const qa = at(S, 0, 0.6, 0.3) * (1 - at(S, 1, 0.5, -0.2));
  if (qa > 0) {
    txt('CALCULEMUS!', W / 2, 470, { size: 120, fam: F.orb, w: 900, align: 'center', c: C.white, a: qa, ls: 10, ab: 3 });
    txt('— G. W. Leibniz', W / 2, 548, { size: 30, fam: F.disp, w: 700, align: 'center', c: C.cyan, a: qa });
    txt('让我们算一算！', W / 2, 632, { size: 44, fam: F.zh, w: 700, align: 'center', c: C.white, a: qa * Q(S, 0, 'let us calculate', 0.6) });
  }
  /* six chapters, each with a theorem and a hand check */
  const ca = at(S, 1, 0.5) * out;
  if (ca > 0) {
    const q = phraseAt(S, 1, 'six chapters'), cw = 240, gap = 18, x0 = W / 2 - (6 * cw + 5 * gap) / 2, y0 = 300, ch = 270;
    CHAPTERS.forEach((c, i) => {
      const p = clamp((u - q - 0.14 * i) / 0.4) * out;
      if (p <= 0.003) return;
      const x = x0 + i * (cw + gap), y = y0 + 24 * (1 - eo(p));
      panel(x, y, cw, ch, p, C.cyan, `CHAPTER ${String(i + 1).padStart(2, '0')}`);
      txt(ROMAN[i], x + cw / 2, y + 116, { size: 58, fam: F.orb, w: 900, align: 'center', c: C.cyan, a: p, ab: 1.5 });
      txt(c.en, x + cw / 2, y + 166, { size: 20, fam: F.orb, w: 700, align: 'center', c: C.white, a: p, ls: 2 });
      txt(c.zh, x + cw / 2, y + 208, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: p * 0.9 });
      txt(c.topic, x + cw / 2, y + 246, { size: 16, fam: F.mono, w: 700, align: 'center', c: C.dim, a: p });
    });
    /* the three grounds the film keeps apart */
    const items = [
      [C.lean, 'theorem checked by the Lean kernel', '内核检验定理', Q(S, 1, 'a theorem checked by Lean', 0.5)],
      [C.cyan, 'hand check, computed on screen', '屏幕上的手算', Q(S, 1, 'check by hand', 0.5)],
      [C.argued, 'model reading', '模型诠释', Q(S, 1, 'check by hand', 0.5, 0.5)]
    ];
    const ws = items.map(([, en, zh]) => 34 + tw(en, 20, F.mono, 700) + 12 + tw(zh, 20, F.zh, 700));
    let x = W / 2 - (ws.reduce((s, v) => s + v, 0) + 60 * 2) / 2;
    items.forEach(([col, en, zh, p], i) => {
      const a = p * out;
      fillBox(x, 668, 22, 22, col, a);
      txt(en, x + 34, 687, { size: 20, fam: F.mono, w: 700, c: C.white, a });
      txt(zh, x + 34 + tw(en, 20, F.mono, 700) + 12, 687, { size: 20, fam: F.zh, w: 700, c: col, a });
      x += ws[i] + 60;
    });
  }
};

/* ======================= I · LOGIC · the diagonal ======================= */
const DG = { cx: [470, 610], ry: [410, 510], dy: 650, cw: 120, chh: 80 };
function boolCell(v, x, y, a, o = {}) {
  if (a <= 0.003) return;
  box(x - DG.cw / 2, y - DG.chh / 2, DG.cw, DG.chh, o.col || C.cyan, a * (o.hot ? 1 : 0.5), o.hot ? 2.4 : 1.2,
    o.hot ? rgba(o.col || C.now, 0.16) : 'rgba(4,10,24,0.55)');
  txt(TF(v), x, y + 17, { size: 48, fam: F.orb, w: 900, align: 'center', c: TFC(v), a });
}
SCENES.logic = S => {
  const u = S.u, A = fade(S);
  chapterHead(0, A);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  /* the table g : A → A → Y */
  const ta = at(S, 0, 0.6, 0.4) * A;
  txt('g : A → A → Bool', 240, 318, { size: 22, fam: F.math, w: 700, c: C.dim, a: ta });
  ['a₀', 'a₁'].forEach((s, j) => txt(s, DG.cx[j], 352, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: ta }));
  const diag = Q(S, 0, 'read its diagonal', 0.5), flip = Q(S, 0, 'flip it', 0.6);
  const m0 = Q(S, 1, 'row one', 0.5), m1 = Q(S, 1, 'row two', 0.5);
  DIAG.g.forEach((row, i) => {
    txt(['a₀', 'a₁'][i], 330, DG.ry[i] + 10, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: ta });
    row.forEach((v, j) => {
      const p = clamp((u - lineAt(S, 0).s - 0.5 - 0.22 * (2 * i + j)) / 0.35) * A;
      const hot = i === j && diag > 0;
      const rowHot = (i === 0 ? m0 * (1 - m1) : m1) > 0 && i === j;
      boolCell(v, DG.cx[j], DG.ry[i], p, { hot: hot || rowHot, col: C.now });
    });
  });
  /* the diagonal line, then each diagonal entry drops and flips into d */
  if (diag > 0) {
    ctx.save(); ctx.setLineDash([8, 8]);
    line(DG.cx[0] - 70, DG.ry[0] - 50, DG.cx[1] + 70, DG.ry[1] + 50, C.now, diag * A * 0.8, 2);
    ctx.restore();
  }
  txt('d = f ∘ diag', 392, DG.dy + 10, { size: 24, fam: F.math, w: 700, align: 'right', c: C.white, a: flip * A });
  [0, 1].forEach(j => {
    const p = clamp((u - phraseAt(S, 0, 'flip it') - 0.25 * j) / 0.7);
    if (p <= 0) return;
    const y = lerp(DG.ry[j], DG.dy, ease(p)), v = p < 0.55 ? DIAG.g[j][j] : DIAG.d[j];
    boolCell(v, DG.cx[j], y, A * clamp(p * 3), { hot: true, col: C.now });
  });
  txt('f = not : f(T) = F, f(F) = T · no fixed point', 240, DG.dy + 82, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: flip * A });
  /* d misses row i at column i */
  const cmpX = 740;
  [[0, m0], [1, m1]].forEach(([i, p]) => {
    if (p <= 0) return;
    const s = `d(a${'₀₁'[i]}) = ${TF(DIAG.d[i])}  ≠  ${TF(DIAG.g[i][i])} = g(a${'₀₁'[i]}, a${'₀₁'[i]})`;
    txt(s, cmpX, DG.ry[i] + 10, { size: 28, fam: F.math, w: 700, c: C.white, a: p * A });
    arrow(cmpX - 14, DG.ry[i] + 1, DG.cx[1] + 72, DG.ry[i] + 1, C.now, p * A * 0.8, 2);
  });
  const outA = Q(S, 1, 'row two', 0.6, 0.9) * A;
  txt('⟹  d ∉ { g a₀ , g a₁ }', cmpX, DG.dy + 10, { size: 30, fam: F.math, w: 700, c: C.cyan, a: outA, ab: 1.5 });
  /* the general law */
  const la = Q(S, 2, 'Lean proves', 0.6) * A, px = 1340, pw = RIGHT - px;
  if (la > 0) {
    panel(px, 290, pw, 420, la, C.lean, 'LAWVERE');
    txt('对角线逃逸', px + pw - 18, 312, { size: 17, fam: F.zh, w: 700, align: 'right', c: C.lean, a: la });
    const rows = ['f : Y → Y', '∀ y,  f y ≠ y', 'd a := f (g a a)', '⟹  ∀ a,  g a ≠ d'];
    rows.forEach((s, i) => txt(s, px + 28, 376 + i * 58, { size: 30, fam: F.math, w: 700, c: i === 3 ? C.lean : C.white, a: la * Q(S, 2, 'Lean proves', 0.5, 0.25 * i) }));
    txt('any A, any Y · no finiteness needed', px + 28, 612, { size: 16, fam: F.mono, w: 700, c: C.cyan, a: la });
    txt('Literature, not formalized here:', px + 28, 652, { size: 15, fam: F.mono, c: C.dim, a: la });
    txt('Cantor and Russell share this shape.', px + 28, 676, { size: 15, fam: F.mono, c: C.dim, a: la });
  }
  leanChip(140, 800, GID.escape, Q(S, 2, 'the general law', 0.5) * A);
};

/* ======================= II · KNOWLEDGE · a Gettier case ======================= */
SCENES.knowledge = S => {
  const A = fade(S);
  chapterHead(1, A);
  badgeQ(S, [[0, null, 'computed'], [2, "the book's model", 'argued'], [2, 'Lean checks', 'lean']]);
  const da = at(S, 0, 0.6, 0.3) * A;
  txt('P n := (n = 0)    e n := 7    admissible n := (n = 1)', 160, 306, { size: 24, fam: F.math, w: 700, c: C.dim, a: da });
  /* the two worlds */
  const same = Q(S, 0, 'the same evidence', 0.5);
  [[0, 160], [1, 640]].forEach(([n, x]) => {
    const p = clamp((S.u - lineAt(S, 0).s - 0.8 - 0.4 * n) / 0.5) * A;
    if (p <= 0.003) return;
    const y = 336, w = 420, h = 250, hot = n === 0 ? at(S, 1, 0.5) : Q(S, 1, 'yet world one', 0.5);
    panel(x, y, w, h, p, hot > 0 ? C.now : C.cyan, `WORLD ${n}`);
    txt(`世界 ${n}`, x + w - 18, y + 22, { size: 17, fam: F.zh, w: 700, align: 'right', c: hot > 0 ? C.now : C.cyan, a: p });
    txt(`P(${n})`, x + 34, y + 112, { size: 34, fam: F.math, w: 700, c: C.white, a: p });
    txt(GET.P(n) ? 'true' : 'false', x + 160, y + 114, { size: 46, fam: F.orb, w: 900, c: TFC(GET.P(n)), a: p, ab: 1.5 });
    txt(`e(${n}) = ${GET.e(n)}`, x + 34, y + 186, { size: 38, fam: F.math, w: 700, c: C.now, a: p * Math.max(0.55, same) });
    txt(n === GET.anchor ? 'actual world · anchor' : `admissible(${n}) ✓`, x + 34, y + 230, { size: 18, fam: F.mono, w: 700, c: C.dim, a: p });
  });
  /* the evidence fiber holds both worlds */
  if (same > 0) {
    const y = 618, a = same * A;
    line(160, y, 1060, y, C.now, a, 2);
    line(160, y - 14, 160, y, C.now, a, 2); line(1060, y - 14, 1060, y, C.now, a, 2);
    txt('same evidence:  {0, 1} ⊆ e⁻¹(7)', 160, y + 36, { size: 24, fam: F.math, w: 700, c: C.now, a });
  }
  /* the checklist at world 0 */
  const cx = 1140, cw = RIGHT - cx, ca = at(S, 1, 0.5) * A;
  if (ca > 0) {
    panel(cx, 336, cw, 300, ca, C.cyan, 'AT WORLD 0');
    txt('在世界 0', cx + cw - 18, 358, { size: 17, fam: F.zh, w: 700, align: 'right', c: C.cyan, a: ca });
    const items = [
      ['true', 'P(0)', GET.jtb[0], Q(S, 1, 'P is true', 0.4)],
      ['believed', 'belief(0)', GET.jtb[1], Q(S, 1, 'believed', 0.4)],
      ['justified', 'e(0) = 7', GET.jtb[2], Q(S, 1, 'justified', 0.4)]
    ];
    items.forEach(([k, f, ok, p], i) => {
      const y = 416 + i * 54;
      tick(ok, cx + 36, y, p * A);
      txt(k, cx + 64, y, { size: 26, fam: F.orb, w: 700, c: C.white, a: p * A });
      txt(f, cx + cw - 28, y, { size: 24, fam: F.math, w: 700, align: 'right', c: C.cyan, a: p * A });
    });
    const q = Q(S, 1, 'yet world one', 0.5) * A;
    line(cx + 24, 566, cx + cw - 24, 566, C.dim, q, 1);
    txt('∃ w = 1 : admissible,', cx + 28, 598, { size: 22, fam: F.math, w: 700, c: C.now, a: q });
    txt(`e(1) = e(0),  ¬P(1)`, cx + 28, 624, { size: 22, fam: F.math, w: 700, c: C.now, a: q });
  }
  /* a Gettier case: the book's model, checked by Lean on this example */
  const ma = Q(S, 2, "the book's model", 0.5) * A;
  txt('gettier := JTB at the anchor  ∧  a same-evidence admissible counterexample', 160, 704, { size: 22, fam: F.math, w: 700, c: C.white, a: ma });
  modelTag(1140, 690, ["Smith's ten coins as worlds 0, 1"], ma);
  stamp('GETTIER', 1590, 772, Q(S, 2, 'Lean checks', 0.4, 0.3), C.lean, 34, -0.06);
  leanChip(140, 760, GID.gettierIff, Q(S, 2, 'Lean checks', 0.5) * A);
  leanChip(140, 800, GID.gettierEx, Q(S, 2, 'this very example', 0.5) * A);
};

/* ======================= III · LANGUAGE · tolerance ======================= */
const TILE = 58, TGAP = 8;
function sentence(s, x, y, a, o = {}) {
  if (a <= 0.003) return;
  /* o.from: the order the letters come from; o.p: progress of the move */
  const p = o.p == null ? 1 : ease(o.p), from = o.from || s;
  [0, 1, 2].forEach(word => {
    const i0 = from.indexOf(word), i1 = s.indexOf(word);
    const xx = x + lerp(i0, i1, p) * (TILE + TGAP), yy = y - Math.sin(Math.PI * p) * 34 * Math.sign(i1 - i0);
    const col = o.col || C.cyan;
    box(xx, yy - TILE / 2, TILE, TILE, col, a * 0.9, 1.6, 'rgba(4,10,24,0.7)');
    txt('ABC'[word], xx + TILE / 2, yy + 14, { size: 38, fam: F.orb, w: 900, align: 'center', c: C.white, a });
  });
}
const SW = 3 * TILE + 2 * TGAP;
SCENES.language = S => {
  const u = S.u, A = fade(S);
  chapterHead(2, A);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean'], [3, 'reading it as', 'argued']]);
  const ta = at(S, 0, 0.6, 0.3) * A;
  txt('Tol₀(s) := { p  |  dist(m(p · s), m(s)) ≤ 0 } ,   p · s := s ∘ p⁻¹', 160, 300, { size: 22, fam: F.math, w: 700, c: C.dim, a: ta });
  /* the meaning of every order */
  const mx = 1400, mw = RIGHT - mx, ma = at(S, 0, 0.6, 0.6) * A, jump = Q(S, 2, 'The meaning jumps', 0.5);
  if (ma > 0) {
    panel(mx, 296, mw, 296, ma, C.cyan, 'MEANING m(s)');
    TOL.perms.forEach((s, k) => {
      const y = 356 + k * 42, m = TOL.meaning(s), hot = m === 1;
      const p = clamp((u - lineAt(S, 0).s - 0.8 - 0.12 * k) / 0.3) * A;
      if (hot && jump > 0) fillBox(mx + 14, y - 30, mw - 28, 40, rgba(C.now, 0.16), p * jump);
      txt(TOL.name(s), mx + 36, y, { size: 28, fam: F.orb, w: 700, c: hot ? C.now : C.white, a: p });
      txt(String(m), mx + mw - 40, y, { size: 30, fam: F.math, w: 700, align: 'right', c: hot ? C.now : C.dim, a: p });
    });
  }
  /* three rows: p₁ alone, p₂ alone, p₂ · p₁ */
  const x0 = 240, x1 = 600, x2 = 960, rx = 1180;
  const r1 = Q(S, 1, 'Swap the last two', 0.9), r2 = Q(S, 1, 'or the first two', 0.9), ok = Q(S, 1, 'the meaning stays put', 0.5);
  const rows = [
    ['p₁ · swap the last two', 380, r1, [[TOL.abc, TOL.acb, r1]]],
    ['p₂ · swap the first two', 506, r2, [[TOL.abc, TOL.bac, r2]]]
  ];
  rows.forEach(([label, y, p, moves]) => {
    const a = clamp(p * 3) * A;
    if (a <= 0.003) return;
    txt(label, x0, y - 46, { size: 18, fam: F.mono, w: 700, c: C.cyan, a });
    sentence(TOL.abc, x0, y, a);
    arrow(x0 + SW + 18, y, x1 - 18, y, C.dim, a, 2);
    const [from, to, pm] = moves[0];
    sentence(to, x1, y, a, { from, p: pm });
    txt(`m: ${TOL.meaning(from)} → ${TOL.meaning(to)}`, x1 + SW + 40, y + 10, { size: 26, fam: F.math, w: 700, c: C.white, a: a * ok });
    tick(true, rx, y + 12, a * ok, 34);
    txt('|Δ| = 0', rx + 30, y + 10, { size: 24, fam: F.math, w: 700, c: C.cyan, a: a * ok });
  });
  /* both swaps in turn */
  const r3 = Q(S, 2, 'Do both swaps in turn', 0.6);
  if (r3 > 0) {
    const y = 652, a = r3 * A, s0 = phraseAt(S, 2, 'Do both swaps in turn'), half = Math.max(0.6, (phraseAt(S, 2, 'you reach') - s0));
    const pA = clamp((u - s0 - 0.2) / 0.8), pB = clamp((u - s0 - 0.2 - half) / 0.8);
    txt('p₂ · p₁ · the last two, then the first two', x0, y - 46, { size: 18, fam: F.mono, w: 700, c: C.now, a });
    sentence(TOL.abc, x0, y, a);
    arrow(x0 + SW + 18, y, x1 - 18, y, C.dim, a, 2);
    sentence(TOL.acb, x1, y, a, { from: TOL.abc, p: pA });
    arrow(x1 + SW + 18, y, x2 - 18, y, C.dim, a * clamp(pB * 3), 2);
    if (pB > 0) sentence(TOL.cab, x2, y, a * clamp(pB * 3), { from: TOL.acb, p: pB, col: C.now });
    txt(`m: 0 → 1`, x2 + SW + 30, y + 10, { size: 26, fam: F.math, w: 700, c: C.now, a: a * jump });
    tick(false, rx + 150, y + 12, a * jump, 34);
    txt('|Δ| = 1 > 0', rx + 182, y + 10, { size: 24, fam: F.math, w: 700, c: C.now, a: a * jump });
  }
  /* the law and the reading */
  const la = Q(S, 3, 'Lean proves', 0.5) * A;
  txt('p₁ , p₂ ∈ Tol₀(ABC)    but    p₂ · p₁ ∉ Tol₀(ABC)', 160, 742, { size: 28, fam: F.math, w: 700, c: C.lean, a: la, ab: 1 });
  modelTag(1400, 706, ['translation drift', '(Quine, Wittgenstein)'], Q(S, 3, 'reading it as', 0.5) * A, 16);
  leanChip(140, 800, GID.tolerance, Q(S, 3, 'not closed under composition', 0.5) * A);
};

/* ======================= IV · METAPHYSICS · Pearl's ladder ======================= */
SCENES.causation = S => {
  const u = S.u, A = fade(S);
  chapterHead(3, A);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  /* the ladder */
  const rungs = [['SEEING', 'Obs', '观察', 640, 'seeing'], ['DOING', 'Int', '干预', 500, 'doing'], ['IMAGINING', 'CF', '想象', 360, 'imagining']];
  const la = at(S, 0, 0.5, 0.2) * A;
  line(180, 310, 180, 690, C.dim, la, 3); line(540, 310, 540, 690, C.dim, la, 3);
  rungs.forEach(([en, sym, zh, y, ph]) => {
    const p = Q(S, 0, ph, 0.5) * A;
    line(180, y, 540, y, C.cyan, p, 4);
    txt(en, 360, y - 16, { size: 24, fam: F.orb, w: 900, align: 'center', c: C.white, a: p, ls: 2 });
    txt(`${sym} · `, 330, y + 38, { size: 22, fam: F.math, w: 700, align: 'right', c: C.cyan, a: p });
    txt(zh, 334, y + 38, { size: 22, fam: F.zh, w: 700, c: C.cyan, a: p });
  });
  /* the chain, proved: agreement up forces agreement down, never the reverse */
  const ch = Q(S, 3, 'agreement higher up', 0.5) * A, nv = Q(S, 3, 'never the reverse', 0.5) * A;
  [[360, 500, 'CF = ⇒ Int ='], [500, 640, 'Int = ⇒ Obs =']].forEach(([y0, y1, s]) => {
    arrow(600, y0 + 22, 600, y1 - 22, C.lean, ch, 3);
    txt(s, 616, (y0 + y1) / 2 + 8, { size: 18, fam: F.math, w: 700, c: C.lean, a: ch });
    txt('converse fails', 616, (y0 + y1) / 2 + 32, { size: 15, fam: F.mono, w: 700, c: C.now, a: nv });
  });
  /* the two models over the units u = F, T */
  const tx = 800, cols = [1240, 1350, 1530, 1640], ta = at(S, 1, 0.5) * A;
  if (ta > 0) {
    txt('do(x = F)', (cols[0] + cols[1]) / 2, 330, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: ta });
    txt('do(x = T)', (cols[2] + cols[3]) / 2, 330, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: ta });
    cols.forEach((x, k) => txt(`u = ${'FT'[k % 2]}`, x, 370, { size: 20, fam: F.math, w: 700, align: 'center', c: C.dim, a: ta }));
    line(tx, 388, RIGHT, 388, C.dim, ta, 1);
  }
  const cfA = Q(S, 2, 'had the first unit been treated', 0.5);
  [['M_no', 'Y = u', SCM.models.no, 450, Q(S, 1, 'does nothing', 0.5)],
   ['M_flip', 'Y = x ? ¬u : u', SCM.models.flip, 530, Q(S, 1, 'it flips', 0.5)]].forEach(([name, rule, M, y, p]) => {
    const a = p * A;
    if (a <= 0.003) return;
    txt(name, tx, y + 10, { size: 28, fam: F.orb, w: 700, c: C.white, a });
    txt(rule, tx + 150, y + 10, { size: 24, fam: F.math, w: 700, c: C.cyan, a });
    [false, true].forEach((x, xi) => [false, true].forEach((uu, ui) => {
      const cx = cols[xi * 2 + ui], v = M(uu, x), hot = x && !uu && cfA > 0;
      if (hot) box(cx - 36, y - 30, 72, 60, C.now, cfA * A, 2.4, rgba(C.now, 0.16));
      txt(TF(v), cx, y + 14, { size: 40, fam: F.orb, w: 900, align: 'center', c: TFC(v), a });
    }));
  });
  /* the interventional counts agree, cell by cell */
  const ia = Q(S, 1, 'Every interventional count agrees', 0.5) * A;
  if (ia > 0) {
    line(tx, 570, RIGHT, 570, C.dim, ia, 1);
    const I0 = SCM.Int(SCM.models.no), I1 = SCM.Int(SCM.models.flip);
    txt('#T, #F in each model', tx, 610, { size: 20, fam: F.mono, w: 700, c: C.dim, a: ia });
    [0, 1].forEach(x => {
      const same = I0[x][1] === I1[x][1] && I0[x][0] === I1[x][0];
      txt(`${I0[x][1]}, ${I0[x][0]}  =  ${I1[x][1]}, ${I1[x][0]}`, (cols[2 * x] + cols[2 * x + 1]) / 2, 612, { size: 26, fam: F.math, w: 700, align: 'center', c: same ? C.cyan : C.now, a: ia });
    });
    txt('⟹  Int(M_no) = Int(M_flip)', tx, 656, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ia });
  }
  /* yet one unit's counterfactual differs */
  if (cfA > 0) {
    const a = cfA * A, v0 = SCM.CF(SCM.models.no, false, false, true), v1 = SCM.CF(SCM.models.flip, false, false, true);
    txt(`CF(u = F, had x = T):  M_no ↦ ${TF(v0)},  M_flip ↦ ${TF(v1)}   ⟹  CF differ`, tx, 704, { size: 24, fam: F.math, w: 700, c: C.now, a });
  }
  leanChip(140, 760, GID.chain, Q(S, 3, 'Lean proves the ladder', 0.5) * A, 18);
  leanChip(140, 800, GID.separation, Q(S, 3, 'never the reverse', 0.5) * A, 18);
};

/* ======================= V · SCIENCE · a crucial pair cover ======================= */
function triangle(cx, keys, a, o = {}) {
  if (a <= 0.003) return;
  const P = [[cx, 360], [cx - 130, 580], [cx + 130, 580]];
  const ep = o.edges == null ? 1 : o.edges;
  DES.pairs.forEach(pr => {
    const [i, j] = pr, sp = keys.length && DES.split(keys, pr);
    const [x1, y1] = P[i], [x2, y2] = P[j];
    if (!keys.length) { line(x1, y1, x2, y2, C.dim, a * 0.5, 1.5); return; }
    if (sp) {
      const col = keys.length > 1 ? C.white : keys[0] === 'X' ? C.cyan : C.mag;
      line(x1, y1, x2, y2, col, a * ep, 3.5);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      txt('split', mx + (i === 0 ? (j === 1 ? -50 : 50) : 0), my + (i === 0 ? 0 : 30), { size: 15, fam: F.mono, w: 700, align: 'center', c: col, a: a * ep });
    } else {
      ctx.save(); ctx.setLineDash([9, 8]); line(x1, y1, x2, y2, C.now, a * ep, 3); ctx.restore();
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      txt('tied', mx + (i === 0 ? (j === 1 ? -46 : 46) : 0), my + (i === 0 ? 0 : 30), { size: 17, fam: F.mono, w: 700, align: 'center', c: C.now, a: a * ep });
    }
  });
  P.forEach(([x, y], m) => {
    disc(x, y, 30, C.bg, a); ring(x, y, 30, C.cyan, a, 2.5);
    txt(String(m), x, y + 12, { size: 32, fam: F.math, w: 700, align: 'center', c: C.white, a });
  });
}
SCENES.science = S => {
  const A = fade(S);
  chapterHead(4, A);
  badgeQ(S, [[0, null, 'computed'], [1, "the book's model", 'argued'], [1, 'Together', 'computed'], [2, 'Lean proves', 'lean']]);
  /* the response table */
  const px = 1330, pw = RIGHT - px, ra = at(S, 0, 0.5, 0.3) * A;
  if (ra > 0) {
    panel(px, 296, pw, 300, ra, C.cyan, 'RESPONSES');
    txt('响应表', px + pw - 18, 318, { size: 17, fam: F.zh, w: 700, align: 'right', c: C.cyan, a: ra });
    const qx = Q(S, 0, 'test X', 0.5), qy = Q(S, 0, 'test Y', 0.5), cx = [px + 70, px + 190, px + 310];
    txt('m', cx[0], 370, { size: 26, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
    txt('X', cx[1], 370, { size: 26, fam: F.orb, w: 900, align: 'center', c: C.cyan, a: ra * qx });
    txt('Y', cx[2], 370, { size: 26, fam: F.orb, w: 900, align: 'center', c: C.mag, a: ra * qy });
    line(px + 24, 386, px + pw - 24, 386, C.dim, ra, 1);
    [0, 1, 2].forEach(m => {
      const y = 434 + m * 50;
      txt(String(m), cx[0], y, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: ra });
      const vx = DES.tests.X(m), vy = DES.tests.Y(m);
      txt(TF(vx), cx[1], y, { size: 30, fam: F.orb, w: 900, align: 'center', c: TFC(vx), a: ra * qx });
      txt(TF(vy), cx[2], y, { size: 30, fam: F.orb, w: 900, align: 'center', c: TFC(vy), a: ra * qy });
    });
    txt('X m := (m = 1)    Y m := (m = 2)', px + 24, 576, { size: 18, fam: F.math, w: 700, c: C.dim, a: ra });
  }
  /* three rival models; each test alone ties one pair; together they split all three */
  const na = at(S, 0, 0.5, 0.2) * A, alone = Q(S, 1, 'Alone', 0.6), both = Q(S, 1, 'Together', 0.6);
  const tri = [[300, ['X'], 'X alone', alone, C.cyan], [700, ['Y'], 'Y alone', Q(S, 1, 'leaves one pair', 0.6), C.mag], [1100, ['X', 'Y'], 'X + Y', both, C.white]];
  tri.forEach(([cx, keys, cap, p, col]) => {
    const a = Math.max(na * 0.35, p * A);
    triangle(cx, p > 0 ? keys : [], a, { edges: p });
    txt(cap, cx, 648, { size: 24, fam: F.orb, w: 900, align: 'center', c: col, a: p * A });
    const nt = DES.tied(keys).length;
    txt(nt ? `${nt} pair tied` : '0 tied · all 3 split', cx, 680, { size: 18, fam: F.mono, w: 700, align: 'center', c: nt ? C.now : C.cyan, a: p * A });
  });
  modelTag(1330, 652, ['tied pair = underdetermination', '(Duhem–Quine)'], Q(S, 1, "the book's model", 0.5) * A, 16);
  const la = Q(S, 2, 'Lean proves', 0.5) * A;
  txt('selected ⊆ {X, Y} exact   ⟹   selected = {X, Y}', 160, 742, { size: 28, fam: F.math, w: 700, c: C.lean, a: la, ab: 1 });
  leanChip(140, 800, GID.design, Q(S, 2, 'every exact fixed design', 0.5) * A);
};

/* ======================= VI · ETHICS · moral luck ======================= */
SCENES.ethics = S => {
  const u = S.u, A = fade(S);
  chapterHead(5, A);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean'], [2, 'Casting the drivers', 'argued']]);
  const x0 = 330, cw = 300, gap = 30, y0 = 300, chh = 200;
  const cxs = LUCK.drivers.map((_, i) => x0 + i * (cw + gap) + cw / 2);
  const wit = Q(S, 1, 'Same control', 0.5), verd = Q(S, 1, 'different verdicts', 0.5), wn = Q(S, 1, 'moral-luck witness', 0.5);
  LUCK.drivers.forEach((d, i) => {
    const p = clamp((u - lineAt(S, 0).s - 0.6 - 0.35 * i) / 0.5) * A;
    if (p <= 0.003) return;
    const x = x0 + i * (cw + gap), inW = LUCK.witnesses.some(w => w.includes(i)) && wn > 0;
    panel(x, y0, cw, chh, p, inW ? C.now : C.cyan, `DRIVER ${d.id}`);
    txt(`司机 ${d.id}`, x + cw - 18, y0 + 22, { size: 17, fam: F.zh, w: 700, align: 'right', c: inW ? C.now : C.cyan, a: p });
    txt('choice', x + 24, y0 + 84, { size: 16, fam: F.mono, w: 700, c: C.dim, a: p });
    txt(d.choice, x + 24, y0 + 114, { size: 28, fam: F.orb, w: 900, c: C.white, a: p });
    txt('outcome', x + 24, y0 + 150, { size: 16, fam: F.mono, w: 700, c: C.dim, a: p });
    txt(d.outcome, x + 24, y0 + 180, { size: 22, fam: F.disp, w: 700, c: C.white, a: p });
  });
  /* the two readouts */
  const rows = [['c · control', 'c', 562, Math.max(wit, at(S, 0, 0.5, 2.0))], ['e · verdict', 'e', 626, Math.max(verd, at(S, 0, 0.5, 2.4))]];
  rows.forEach(([label, key, y, p]) => {
    const a = p * A;
    txt(label, 140, y + 8, { size: 20, fam: F.mono, w: 700, c: key === 'c' ? C.cyan : C.mag, a });
    LUCK.drivers.forEach((d, i) => txt(d[key], cxs[i], y + 8, { size: 26, fam: F.math, w: 700, align: 'center', c: key === 'c' ? C.cyan : C.mag, a }));
  });
  /* the witness pair A, B */
  if (wit > 0) {
    const [i, j] = LUCK.witnesses[0], a = wit * A;
    box(cxs[i] - 140, 528, cxs[j] - cxs[i] + 280, 128, C.now, a, 2.2);
    txt(`c(A) = c(B)   ∧   e(A) ≠ e(B)`, cxs[i] - 140, 700, { size: 26, fam: F.math, w: 700, c: C.now, a: wn * A });
    txt('⟹ MoralLuckWitness(c, e) · no g with e = g ∘ c', cxs[i] - 140, 738, { size: 22, fam: F.math, w: 700, c: C.now, a: Q(S, 1, 'moral-luck witness', 0.5, 0.6) * A });
  }
  /* the definitions and the law */
  const dx = 1350, dw = RIGHT - dx, da = at(S, 1, 0.5, 0.2) * A;
  if (da > 0) {
    panel(dx, 300, dw, 290, da, C.cyan, 'DEFINITIONS');
    const defs = [['ControlPrinciple(c, e)', C.white], [':⟺  ∃ g,  e = g ∘ c', C.cyan], ['MoralLuckWitness(c, e)', C.white], [':⟺  ∃ x y,  c x = c y', C.cyan], ['           ∧  e x ≠ e y', C.cyan]];
    defs.forEach(([s, col], k) => txt(s, dx + 22, 360 + k * 44, { size: 21, fam: F.math, w: 700, c: col, a: da }));
  }
  const la = Q(S, 2, 'Lean proves', 0.5) * A;
  if (la > 0) {
    txt('ControlPrinciple(c, e)', dx, 626, { size: 21, fam: F.math, w: 700, c: C.lean, a: la, ab: 1 });
    txt('⟺  ¬ MoralLuckWitness(c, e)', dx, 656, { size: 21, fam: F.math, w: 700, c: C.lean, a: la, ab: 1 });
    txt('finite, nonempty X', dx, 684, { size: 15, fam: F.mono, w: 700, c: C.dim, a: la });
  }
  modelTag(dx, 716, ["Nagel's drivers as states"], Q(S, 2, 'Casting the drivers', 0.5) * A, 16);
  leanChip(140, 800, GID.luck, Q(S, 2, 'exactly when no such witness exists', 0.5) * A);
};

/* ======================= CLOSE · the ledger ======================= */
function ledger(x, y, a, o = {}) {
  const gap = o.gap || 36, size = o.size || 18;
  let k = 0;
  LEDGER.forEach((gids, i) => {
    gids.forEach((gid, j) => {
      const p = o.stagger ? clamp(a - 0.0 - 0.06 * k) : a, yy = y + k * gap;
      if (j === 0) {
        txt(ROMAN[i], x, yy, { size: 20, fam: F.orb, w: 900, c: C.cyan, a: p });
        txt(CHAPTERS[i].en, x + 52, yy, { size: 16, fam: F.mono, w: 700, c: C.dim, a: p, ls: 1 });
      }
      leanChip(x + 190, yy, gid, p, size);
      k++;
    });
  });
  return y + k * gap;
}
SCENES.close = S => {
  const u = S.u, a = clamp(u / 0.8) * clamp((S.d - u) / 1.2), b = DATA.book, f = DATA.film;
  badgeQ(S, [[0, null, 'lean']]);
  spine(6, a, { x0: W / 2 - 290, step: 116, y: 184 });
  txt(b.code, W / 2, 268, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, W / 2, 330, { size: 48, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 2 });
  txt(b.title.en, W / 2, 376, { size: 24, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.9, ls: 1 });
  const p2 = clamp((u - 0.6) / 0.8) * a;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, W / 2, 432, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, W / 2, 468, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((u - 1.0) / 1.2) * a;
  const y = ledger(170, 530, p3, { stagger: false, size: 17 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, W / 2, y + 8, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[0], 1, 4);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.6, a: 0.22, cx: W / 2, cy: 360, camZ: 7, lw: 1.4, dots: false });
  txt(`${DATA.book.code} · FILM`, W / 2, 200, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 10 });
  txt('CALCULEMUS!', W / 2, 330, { size: 116, fam: F.orb, w: 900, align: 'center', c: C.white, ls: 10, ab: 4 });
  txt(DATA.film.title_zh, W / 2, 430, { size: 64, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 2 });
  txt('SIX CHAPTERS · SIX HAND CHECKS', W / 2, 492, { size: 30, fam: F.orb, w: 900, align: 'center', c: C.cyan, ls: 6 });
  bloom(0.55);
  const keys = ['d ∉ rows of g', 'e(0) = e(1) = 7', 'ABC → ACB → CAB', 'Int equal · CF differ', '{X, Y} exact', 'c(A) = c(B), e(A) ≠ e(B)'];
  const cw = 270, gap = 14, x0 = W / 2 - (6 * cw + 5 * gap) / 2, y0 = 560, ch = 210;
  CHAPTERS.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    panel(x, y0, cw, ch, 1, C.cyan, `CHAPTER ${String(i + 1).padStart(2, '0')}`);
    txt(ROMAN[i], x + cw / 2, y0 + 96, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.cyan, ab: 1 });
    txt(`${c.en}`, x + cw / 2, y0 + 136, { size: 18, fam: F.orb, w: 700, align: 'center', c: C.white, ls: 2 });
    txt(c.zh, x + cw / 2, y0 + 168, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.white });
    txt(keys[i], x + cw / 2, y0 + 196, { size: 16, fam: F.math, w: 700, align: 'center', c: C.now });
  });
  const pin = DATA.pin || {};
  txt(`${DATA.lean.length} theorems checked by the Lean kernel · trureturing @ ${(pin.commit || '').slice(0, 8)}`, W / 2, 836, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.lean, ls: 1 });
  txt(`${DATA.book.title.zh}`, W / 2, 900, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.92 });
  txt(`${DATA.book.title.en}`, W / 2, 944, { size: 22, fam: F.disp, w: 700, align: 'center', c: C.white, a: 0.85 });
  hud(t, 1200, 0, TL.scenes[0]);
  post(3);
};
