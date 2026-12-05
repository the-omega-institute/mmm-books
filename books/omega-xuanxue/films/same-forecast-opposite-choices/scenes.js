/* Film · Same Forecast, Opposite Choices · 同占异断 (book omega-xuanxue, chapter 6).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     one forecast with weights 2 (good year) and 1 (hard year); the first person's losses are hold (1, 1), expand (0, 5),
     so E(hold) = 3 < E(expand) = 5; the second's are hold (4, 1), expand (0, 2), so E(expand) = 2 < E(hold) = 9;
     for any forecast the loss 1[expand] has the unique minimiser hold and 1[hold] the unique minimiser expand
     (arbitrary_prediction_opposite_unique_optima);
     safe actions Legal(s1) = {advance, hold}, Legal(s2) = {retreat, hold}, Legal(s3) = {advance, retreat}: a sign
     covering {s1, s2} leaves {hold}, one covering all three leaves nothing, and a safe sign-only rule exists exactly when
     every sign leaves some action (deterministic_safe_policy_exists_iff, checked here over every rule);
     four histories (conduct c, luck w): fortune +10, −5, +8, −10 has the witness pair (h11, h10), the conduct score
     1, 1, 0, 0 factors through c, and a score factors through c exactly when no witness pair exists
     (moral_luck_descent_iff, checked here over every score with values in {−1, 0, 1} on the four histories).
   Reading the last result as Mencius on what lies within us is an interpretation (MODEL), shown in violet as argued.
   On load, FILM.init recomputes every number by brute force and reports a disagreement as a page error. */
'use strict';

const DEC = (() => {
  const W = [2, 1];                                   /* forecast weights: good year, hard year */
  const LOSS = { A: { hold: [1, 1], expand: [0, 5] }, B: { hold: [4, 1], expand: [0, 2] } };
  const E = (w, l) => w[0] * l[0] + w[1] * l[1];
  const best = (w, L) => { const h = E(w, L.hold), x = E(w, L.expand); return h < x ? ['hold'] : x < h ? ['expand'] : ['hold', 'expand']; };
  const ACT = ['进', '退', '守'], ACT_EN = { 进: 'advance', 退: 'retreat', 守: 'hold' };
  const LEGAL = [['进', '守'], ['退', '守'], ['进', '退']];
  const common = states => ACT.filter(a => states.every(s => LEGAL[s].includes(a)));
  /* all sign-only rules for a partition of the states into signs: the safe ones */
  function safeRules(signs) {
    const out = [], n = signs.length;
    for (let k = 0; k < Math.pow(3, n); k++) {
      const pi = []; let x = k; for (let i = 0; i < n; i++) { pi.push(ACT[x % 3]); x = Math.floor(x / 3); }
      if (signs.every((sg, i) => sg.every(s => LEGAL[s].includes(pi[i])))) out.push(pi);
    }
    return out;
  }
  const H = [['h₁₁', 1, 1], ['h₁₀', 1, 0], ['h₀₁', 0, 1], ['h₀₀', 0, 0]];   /* [name, conduct c, luck w] */
  const FORTUNE = [10, -5, 8, -10], CONDUCT = [1, 1, 0, 0];
  const witness = e => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (H[i][1] === H[j][1] && e[i] !== e[j]) return [i, j]; return null; };
  /* e factors through c: some ē on {0, 1} with e = ē ∘ c (searched over the values e takes) */
  function factors(e) {
    const vals = [...new Set(e)];
    for (const a of vals) for (const b of vals) if (H.every(([, c], i) => (c ? b : a) === e[i])) return true;
    return false;
  }
  return { W, LOSS, E, best, ACT, ACT_EN, LEGAL, common, safeRules, H, FORTUNE, CONDUCT, witness, factors };
})();
const sgn = v => (v > 0 ? '+' + v : v < 0 ? '−' + -v : '0');

FILM.init.push(() => {
  const Er = window.FILM_ERRORS, err = s => Er.push('same-forecast-opposite-choices: ' + s);
  const { W, LOSS, E } = DEC;
  if (E(W, LOSS.A.hold) !== 3 || E(W, LOSS.A.expand) !== 5 || E(W, LOSS.B.hold) !== 9 || E(W, LOSS.B.expand) !== 2) err('expected losses changed');
  if (DEC.best(W, LOSS.A).join() !== 'hold' || DEC.best(W, LOSS.B).join() !== 'expand') err('the unique best choices changed');
  /* the Lean pair of losses: whatever the weights, 1[expand] picks hold and 1[hold] picks expand, uniquely */
  for (let a = 0; a <= 6; a++) for (let b = 0; b <= 6; b++) {
    if (a + b === 0) continue;
    const w = [a, b];
    if (DEC.best(w, { hold: [0, 0], expand: [1, 1] }).join() !== 'hold' || DEC.best(w, { hold: [1, 1], expand: [0, 0] }).join() !== 'expand') err(`0-1 losses fail for weights ${w}`);
  }
  if (DEC.common([0, 1]).join() !== '守' || DEC.common([0, 1, 2]).length !== 0 || DEC.common([2]).join() !== '进,退') err('common safe actions changed');
  const r2 = DEC.safeRules([[0, 1], [2]]), r1 = DEC.safeRules([[0, 1, 2]]);
  if (!r2.some(p => p.join() === '守,进') || r2.length !== 2 || r1.length !== 0) err(`safe rules: ${r2.length} and ${r1.length}`);
  /* the criterion, both ways, for every partition of the three states into signs */
  const parts = [[[0], [1], [2]], [[0, 1], [2]], [[0, 2], [1]], [[1, 2], [0]], [[0, 1, 2]]];
  for (const P of parts) {
    const rule = DEC.safeRules(P).length > 0, fibres = P.every(sg => DEC.common(sg).length > 0);
    if (rule !== fibres) err(`criterion fails for signs ${JSON.stringify(P)}`);
  }
  const wf = DEC.witness(DEC.FORTUNE);
  if (!wf || wf.join() !== '0,1' || DEC.factors(DEC.FORTUNE)) err('the fortune witness changed');
  if (DEC.witness(DEC.CONDUCT) || !DEC.factors(DEC.CONDUCT)) err('the conduct score does not factor');
  /* every score with values in {−1, 0, 1}: factors through c exactly when there is no witness */
  for (let k = 0; k < 81; k++) {
    const e = []; let x = k; for (let i = 0; i < 4; i++) { e.push((x % 3) - 1); x = Math.floor(x / 3); }
    if (DEC.factors(e) === !!DEC.witness(e)) err(`descent criterion fails for ${e}`);
  }
});
Object.assign(FILM.speed, { open: 0.03, losses: 0.014, signs: 0.016, luck: 0.016, close: 0.025 });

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
const GID = {
  opt: 'D5/S3/ConceptDynamics/Decision/ArbitraryPredictionOppositeOptima.arbitrary_prediction_opposite_unique_optima',
  safe: 'D5/S3/ConceptDynamics/Agency/DeterministicSafePolicyExistence.deterministic_safe_policy_exists_iff',
  luck: 'D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff'
};

/* ---------- the forecast: two weighted futures ---------- */
function forecastBars(x, y, a, o = {}) {
  if (a <= 0.003) return;
  const unit = o.unit || 180, rows = [['good year · 丰', DEC.W[0]], ['hard year · 荒', DEC.W[1]]];
  rows.forEach(([lab, w], i) => {
    const yy = y + i * (o.gap || 86), grow = o.grow == null ? 1 : clamp(o.grow * 2 - i * 0.5);
    txt(lab, x, yy, { size: o.size || 28, fam: F.zh, w: 700, c: C.white, a });
    fillBox(x + (o.off || 230), yy - 28, unit * w * grow, 34, rgba(C.cyan, 0.55), a);
    box(x + (o.off || 230), yy - 28, unit * w, 34, C.cyan, a * 0.8, 1.5);
    txt(`× ${w}`, x + (o.off || 230) + unit * w + 18, yy, { size: o.size || 28, fam: F.math, w: 700, c: C.cyan, a });
  });
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const ga = at(S, 0, 0.8, 0.3) * fadeOut(S);
  if (ga <= 0) return;
  panel(220, 330, 820, 300, ga, C.cyan, 'ONE FORECAST · 同一份预测');
  forecastBars(260, 440, ga, { grow: Q(S, 0, 'good year', 0.8) });
  /* line 1: two people, the same forecast, a question */
  const qa = ga * at(S, 1, 0.6);
  [['A · 甲', 400], ['B · 乙', 560]].forEach(([s, y], i) => {
    const a = qa * clamp((u - lineAt(S, 1).s - 0.3 * i) / 0.5);
    arrow(1060, 480, 1300, y, C.cyan, a * 0.8, 2.5);
    chip(1400, y, 180, 64, s, C.white, a, 28, F.zh);
  });
  txt('same choice?', 1400, 700, { size: 46, fam: F.orb, w: 900, align: 'center', c: C.now, a: ga * Q(S, 1, 'the same choice', 0.6), ab: 2 });
};

/* ---------- two loss tables under the same forecast ---------- */
function lossTable(x, y, who, a, o = {}) {
  if (a <= 0.003) return;
  const L = DEC.LOSS[who], cw = 150, rh = 58;
  txt('good ×2', x + 190 + cw / 2, y, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  txt('hard ×1', x + 190 + cw * 1.5, y, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  [['hold · 守', 'hold'], ['expand · 进', 'expand']].forEach(([lab, k], r) => {
    const yy = y + 50 + r * rh, ra = a * (o.rows == null ? 1 : clamp(o.rows - r));
    const win = o.best === k;
    if (win) fillBox(x - 12, yy - 38, 190 + 2 * cw + 24, rh - 6, rgba(C.now, 0.18), ra);
    txt(lab, x, yy, { size: 26, fam: F.zh, w: 700, c: win ? C.now : C.white, a: ra });
    L[k].forEach((v, c) => {
      box(x + 190 + c * cw + 10, yy - 36, cw - 20, rh - 12, C.dim, ra * 0.6, 1);
      txt(String(v), x + 190 + c * cw + cw / 2, yy, { size: 30, fam: F.math, w: 700, align: 'center', c: win ? C.now : C.white, a: ra });
    });
  });
}
SCENES.losses = S => {
  const u = S.u, out = fadeOut(S, 0.7);
  badgeQ(S, [[0, null, 'computed'], [5, 'Lean proves', 'lean']]);
  const ga = clamp(u / 0.5) * out;
  forecastBars(700, 236, ga * 0.9, { unit: 90, size: 22, gap: 44, off: 190 });
  const people = [
    { who: 'A', x: 230, name: 'A · 甲', l: 1, e: 2, be: 'hold', calc: [['hold', 1], ['expand', 1]] },
    { who: 'B', x: 1070, name: 'B · 乙', l: 3, e: 4, be: 'expand', calc: [['hold', 3], ['expand', 3]] }
  ];
  people.forEach(P => {
    const pa = ga * at(S, 0, 0.6, P.who === 'A' ? 0.3 : 1.2);
    panel(P.x - 40, 330, 680, 400, pa, P.who === 'A' ? C.cyan : C.mag, P.name);
    const ta = ga * at(S, P.l, 0.6);
    const rows = P.who === 'A' ? 0.6 + Q(S, 1, 'expanding into', 1) : 0.6 + Q(S, 3, 'two by expanding', 1);
    const bestA = Q(S, P.e, P.who === 'A' ? 'so the first' : 'so the second', 0.4);
    lossTable(P.x, 400, P.who, ta, { rows, best: bestA > 0.5 ? P.be : null });
    /* expected losses */
    const ea = ga * at(S, P.e, 0.6);
    const L = DEC.LOSS[P.who];
    ['hold', 'expand'].forEach((k, i) => {
      const v = DEC.E(DEC.W, L[k]), win = k === P.be;
      const s = `E(${k}) = 2·${L[k][0]} + 1·${L[k][1]} = ${v}`;
      txt(s, P.x, 570 + i * 48, { size: 28, fam: F.math, w: 700, c: win && bestA > 0.5 ? C.now : C.white, a: ea * clamp((u - lineAt(S, P.e).s - i * 0.9) / 0.5) });
    });
    txt(`unique best: ${P.be}`, P.x, 690, { size: 30, fam: F.orb, w: 700, c: C.now, a: ga * bestA, ab: 1 });
  });
  /* line 5: the general fact */
  const la = ga * Q(S, 5, 'Lean proves', 0.6);
  leanChip(190, 780, GID.opt, la, 1540);
  txt('any forecast p:  loss 1[expand] → argmin {hold}  ·  loss 1[hold] → argmin {expand}', 190, 824, { size: 24, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 5, 'for any forecast', 0.6) });
};

/* ---------- signs: safe rules on observation fibres ---------- */
const ST = [300, 560, 820], SY = 500;
function actChip(x, y, act, a, col) {
  if (a <= 0.003) return;
  box(x - 74, y - 24, 148, 44, col, a, 1.6, 'rgba(0,0,0,0.5)');
  txt(act, x - 46, y + 9, { size: 26, fam: F.zh, w: 700, align: 'center', c: col, a });
  txt(DEC.ACT_EN[act], x + 18, y + 6, { size: 18, fam: F.mono, w: 700, align: 'center', c: col, a });
}
function bracket(x1, x2, y, label, col, a) {
  if (a <= 0.003) return;
  line(x1, y + 16, x1, y, col, a, 3); line(x1, y, x2, y, col, a, 3); line(x2, y, x2, y + 16, col, a, 3);
  txt(label, (x1 + x2) / 2, y - 12, { size: 26, fam: F.math, w: 700, align: 'center', c: col, a });
}
SCENES.signs = S => {
  const u = S.u, out = fadeOut(S, 0.7);
  badgeQ(S, [[0, null, 'computed'], [4, 'Lean proves', 'lean']]);
  const ga = clamp(u / 0.5) * out;
  const two = at(S, 2, 0.6) * (1 - at(S, 3, 0.5)), all = at(S, 3, 0.6);
  /* the hidden states and their safe actions */
  ST.forEach((x, s) => {
    const a = ga * clamp((u - 0.3 - s * 0.25) / 0.5);
    ring(x, SY, 46, C.white, a, 2.5);
    txt(`s${'₁₂₃'[s]}`, x, SY + 14, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a });
    const la = ga * Q(S, 1, ['advance or hold', 'retreat or hold', 'and advance or retreat'][s], 0.5);
    DEC.LEGAL[s].forEach((act, k) => {
      const hit = (two > 0.5 && s < 2 && act === '守');
      actChip(x, SY + 96 + k * 58, act, la, hit ? C.now : all > 0.5 ? C.mag : C.cyan);
    });
  });
  txt('hidden states · 隐态', ST[0] - 60, SY - 110, { size: 22, fam: F.mono, w: 700, c: C.dim, a: ga * (1 - Math.max(two, all)) });
  /* line 2: one sign for s1, s2 and another for s3; line 3: one sign for all three */
  bracket(ST[0] - 60, ST[1] + 60, SY - 86, 'sign o₁', C.now, ga * two);
  bracket(ST[2] - 60, ST[2] + 60, SY - 86, 'sign o₂', C.cyan, ga * two);
  bracket(ST[0] - 60, ST[2] + 60, SY - 86, 'one sign o*', C.mag, ga * all);
  /* formulas */
  const x = 1060;
  panel(x - 40, 250, 740, 430, ga * at(S, 0, 0.6, 0.5), C.cyan, 'SAFE RULES · 安全策略');
  DEC.LEGAL.forEach((L, s) => txt(`Legal(s${'₁₂₃'[s]}) = {${L.join(', ')}}`, x, 320 + s * 46, { size: 30, fam: F.math, w: 700, c: C.white, a: ga * Q(S, 1, ['advance or hold', 'retreat or hold', 'and advance or retreat'][s], 0.5) }));
  const q2 = ga * at(S, 2, 0.6);
  txt(`o₁: {进, 守} ∩ {退, 守} = {${DEC.common([0, 1]).join(', ')}}`, x, 486, { size: 28, fam: F.math, w: 700, c: C.now, a: q2 });
  txt('π(o₁) = 守 hold · π(o₂) = 进 advance  ✓', x, 530, { size: 26, fam: F.math, w: 700, c: C.white, a: ga * Q(S, 2, 'a safe rule exists', 0.5) });
  const q3 = ga * at(S, 3, 0.6);
  txt('o*: {进, 守} ∩ {退, 守} ∩ {进, 退} = ∅', x, 600, { size: 28, fam: F.math, w: 700, c: C.mag, a: q3 });
  txt('all 3 rules π(o*) fail somewhere  ✗', x, 644, { size: 26, fam: F.math, w: 700, c: C.mag, a: ga * Q(S, 3, 'no rule can be safe', 0.5) });
  const la = ga * Q(S, 4, 'Lean proves', 0.6);
  leanChip(180, 744, GID.safe, la, 1560);
  txt('∃ π : range q → A, ∀ x, π(q x) ∈ legal x', 180, 798, { size: 28, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 4, 'if and only if', 0.6) });
  txt('⟺  ∀ z ∈ range q,  ⋂ { legal x | q x = z } ≠ ∅', 900, 798, { size: 28, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 4, 'every sign', 0.6) });
};

/* ---------- control and luck: four histories ---------- */
const TB = { x: 170, y: 330, rh: 60, cols: [0, 150, 290, 430, 640] };
SCENES.luck = S => {
  const u = S.u, out = fadeOut(S, 0.8);
  badgeQ(S, [[0, null, 'computed'], [4, 'Lean proves', 'lean'], [5, null, 'argued']]);
  const ga = clamp(u / 0.5) * out;
  const w1 = Q(S, 1, 'plus ten', 0.5), w2 = at(S, 2, 0.6), cd = at(S, 3, 0.6);
  const heads = [['history', C.dim], ['conduct c', C.cyan], ['luck ω', C.dim], ['fortune 禄', C.white], ['conduct 义', C.cyan]];
  const ha = ga * at(S, 0, 0.6, 0.2);
  heads.forEach(([h, col], i) => {
    const a = i === 4 ? ga * cd : i === 3 ? ga * at(S, 1, 0.6) : ha;
    txt(h, TB.x + TB.cols[i], TB.y, { size: 22, fam: i >= 3 ? F.zh : F.mono, w: 700, c: col, a });
  });
  DEC.H.forEach(([name, c, w], r) => {
    const y = TB.y + 60 + r * TB.rh, ra = ga * clamp((u - lineAt(S, 0).s - 0.6 - 0.25 * r) / 0.4);
    const wit = r < 2 && w1 > 0;
    if (wit) fillBox(TB.x - 14, y - 38, 820, TB.rh - 8, rgba(C.mag, 0.16), ga * w1);
    if (cd > 0) fillBox(TB.x + TB.cols[4] - 12, y - 38, 150, TB.rh - 8, rgba(c ? C.cyan : C.white, c ? 0.16 : 0.06), ga * cd);
    txt(name, TB.x, y, { size: 30, fam: F.math, w: 700, c: C.white, a: ra });
    txt(String(c), TB.x + TB.cols[1] + 40, y, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ra });
    txt(String(w), TB.x + TB.cols[2] + 40, y, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a: ra });
    txt(sgn(DEC.FORTUNE[r]), TB.x + TB.cols[3] + 60, y, { size: 30, fam: F.math, w: 700, align: 'center', c: wit ? C.mag : C.white, a: ga * at(S, 1, 0.6) * clamp((u - lineAt(S, 1).s - 0.2 * r) / 0.4) });
    txt(String(DEC.CONDUCT[r]), TB.x + TB.cols[4] + 60, y, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ga * cd });
  });
  /* the witness pair and the two control fibres */
  const sa = ga * w2;
  txt('c(h₁₁) = c(h₁₀) = 1 but +10 ≠ −5', TB.x, 680, { size: 28, fam: F.math, w: 700, c: C.mag, a: sa });
  stamp('MORAL-LUCK WITNESS', 560, 730, ga * Q(S, 2, 'moral-luck witness', 0.5) * (1 - at(S, 3, 0.5)), C.mag, 30, -0.04);
  txt('fibres c = 1: {1, 1} · c = 0: {0, 0} → constant', TB.x, 740, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ga * Q(S, 3, 'equal values', 0.6) });
  /* formulas */
  const x = 1100;
  panel(x - 40, 250, 700, 410, ga * at(S, 0, 0.6, 0.5), C.cyan, 'CONTROL · 控制读出');
  txt('e factors through c:', x, 318, { size: 26, fam: F.mono, w: 700, c: C.white, a: ga * at(S, 0, 0.6, 0.8) });
  txt('∃ ē,  e = ē ∘ c', x, 362, { size: 32, fam: F.math, w: 700, c: C.white, a: ga * at(S, 0, 0.6, 0.8) });
  txt('fortune: no ē exists  ✗', x, 432, { size: 28, fam: F.math, w: 700, c: C.mag, a: ga * Q(S, 2, 'not a function', 0.6) });
  txt('conduct: ē(1) = 1, ē(0) = 0  ✓', x, 478, { size: 28, fam: F.math, w: 700, c: C.cyan, a: ga * Q(S, 3, 'factors through control', 0.6) });
  const la = ga * Q(S, 4, 'Lean proves', 0.6);
  leanChip(TB.x, 800, GID.luck, la, 860);
  txt('[Fintype X, B, L] [Nonempty X]', x, 568, { size: 22, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 4, 'exactly the condition', 0.6) });
  txt('ControlPrinciple c e ⟺ ¬ MoralLuckWitness c e', x, 610, { size: 24, fam: F.math, w: 700, c: C.lean, a: ga * Q(S, 4, 'exactly the condition', 0.6, 0.3) });
  /* line 5: the Mencian reading, an interpretation */
  const ma = ga * at(S, 5, 0.6);
  if (ma > 0) {
    panel(x - 40, 690, 700, 150, ma, C.argued, '孟子 MENCIUS 7A3 · MODEL');
    txt('求在我者 within us ↔ c', x, 756, { size: 28, fam: F.zh, w: 700, c: C.argued, a: ma });
    txt('求在外者 beyond us ↔ ω', x, 802, { size: 28, fam: F.zh, w: 700, c: C.argued, a: ma });
    txt('an interpretation', x + 400, 826, { size: 18, fam: F.mono, c: C.dim, a: ma });
  }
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
  const t = 21.0, si = 1;
  background(t, TL.scenes[si], si, 4);
  const cx = W / 2;
  txt(DATA.film.title_zh, cx, 250, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), cx, 340, { size: 48, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  forecastBars(cx - 330, 440, 1, { unit: 110, size: 26, gap: 56, off: 220 });
  txt('A · 甲:  E(hold) = 3  <  E(expand) = 5', cx - 440, 600, { size: 34, fam: F.math, w: 700, c: C.cyan, ab: 1 });
  txt('B · 乙:  E(expand) = 2  <  E(hold) = 9', cx - 440, 654, { size: 34, fam: F.math, w: 700, c: C.now, ab: 1 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, cx, 720, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  leanList(cx, 790, 1, { align: 'center', size: 20, gap: 40 });
  hud(t, 630, si, TL.scenes[si]);
  post(3);
};
