/* Film · Evidence Fibers and the Order of Revision · 证据纤维与修正次序 (book western-philosophy, chapter 2).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes:
     D5/S3/ConceptDynamics/Epistemic/GettierWitness.lean — gettier P e belief justified admissible x₀ :=
       P x₀ ∧ belief e P x₀ ∧ justified (e x₀) P ∧ ∃ w, admissible w ∧ e w = e x₀ ∧ ¬ P w;
       its example: P n := n = 0, e n := 7, belief at 0, justified v := v = 7, admissible n := n = 1 (anchor 0);
     D5/S3/ConceptDynamics/EpistemicOperators/FiberModalOperatorLaws.lean — K_q(P) = {a | ∀ x, q x = q a → x ∈ P};
     D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.lean — revision P A = A ∩ P if nonempty, else P,
       on Fin 3 with A = {0}, P = {1, 2}, Q = {0, 1}.
   The six-world partition of the knowledge scene is an illustration computed here (readout 7 | 8 | 9).
   On load, FILM.init rechecks the Gettier example (and that belief at 1 is not Gettier at 0), the fiber-knowledge
   laws for all 64 subsets and 4096 pairs of the six worlds, and both revision orders; any disagreement is a page
   error, which stops the render. */
'use strict';

/* ---------- the exact computations ---------- */
const EP = (() => {
  /* Gettier on worlds 0 … 9 of ℕ (the evidence is constant, so any finite window shows the witness) */
  const N = 10;
  const P = n => n === 0, e = () => 7, justified = v => v === 7, admissible = n => n === 1;
  const gettier = (belief, x0) => P(x0) && belief(x0) && justified(e(x0)) &&
    Array.from({ length: N }, (_, w) => w).some(w => admissible(w) && e(w) === e(x0) && !P(w));
  /* fiber knowledge on six worlds with readout q */
  const Q6 = [7, 7, 8, 8, 8, 9];
  const W6 = [0, 1, 2, 3, 4, 5];
  const K = S => W6.filter(a => W6.every(x => Q6[x] !== Q6[a] || S.includes(x)));
  const M = S => W6.filter(a => W6.some(x => Q6[x] === Q6[a] && S.includes(x)));
  const PK = [0, 2, 3, 4];
  /* revision on Fin 3 */
  const inter = (A, B) => A.filter(x => B.includes(x));
  const revision = (Pv, A) => { const m = inter(A, Pv); return m.length ? m : Pv.slice(); };
  return { P, e, gettier, Q6, W6, K, M, PK, inter, revision };
})();
const same = (A, B) => A.length === B.length && A.every(x => B.includes(x));
const fmtSet = S => (S.length ? `{${S.slice().sort((a, b) => a - b).join(', ')}}` : '∅');
const RA = [0], RP = [1, 2], RQ = [0, 1];
const PATH_PQ = [RA, EP.revision(RP, RA), EP.revision(RQ, EP.revision(RP, RA))];   // {0} → {1,2} → {1}
const PATH_QP = [RA, EP.revision(RQ, RA), EP.revision(RP, EP.revision(RQ, RA))];   // {0} → {0} → {1,2}
const KP = EP.K(EP.PK);
let LAW_SETS = 0, LAW_PAIRS = 0;

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (!EP.gettier(n => n === 0, 0)) E.push('Gettier example: belief at 0 should be a Gettier witness');
  if (EP.gettier(n => n === 1, 0)) E.push('Gettier example: belief at 1 should not be Gettier at 0');
  if (!same(KP, [2, 3, 4]) || KP.includes(0)) E.push('fiber knowledge: K(P) should be {2, 3, 4}');
  const subsets = [];
  for (let m = 0; m < 64; m++) subsets.push(EP.W6.filter(i => m & (1 << i)));
  subsets.forEach(S => {
    const k = EP.K(S), comp = EP.W6.filter(x => !S.includes(x));
    const dual = EP.W6.filter(x => !EP.M(comp).includes(x));
    if (k.every(x => S.includes(x)) && same(EP.K(k), k) && same(k, dual)) LAW_SETS++;
    subsets.forEach(T => { if (same(EP.K(EP.inter(S, T)), EP.inter(k, EP.K(T)))) LAW_PAIRS++; });
  });
  if (LAW_SETS !== 64 || LAW_PAIRS !== 4096) E.push(`fiber laws: ${LAW_SETS}/64 sets, ${LAW_PAIRS}/4096 pairs`);
  if (!same(PATH_PQ[1], [1, 2]) || !same(PATH_PQ[2], [1]) || !same(PATH_QP[1], [0]) || !same(PATH_QP[2], [1, 2]))
    E.push('revision paths changed');
});
Object.assign(FILM.speed, { open: 0.03, fiber: 0.015, jtb: 0.02, knows: 0.016, revise: 0.014, order: 0.02, close: 0.025 });

/* ---------- helpers ---------- */
const fitSize = (s, size, fam, w, ls, maxW) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
const outOf = S => clamp((S.d - S.u) / 0.6);
const SUBN = '₀₁₂₃₄₅₆₇₈₉';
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
    txt(lab, x, y + 30, { size: fitSize(lab, 15, F.mono, 400, 0, maxW), fam: F.mono, c: C.dim, a: a * 0.9 });
  }
}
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
function tick(x, y, ok, a, size = 30) {
  txt(ok ? '✓' : '✗', x, y, { size, fam: F.math, w: 700, align: 'right', c: ok ? C.cyan : C.mag, a });
}

/* ---------- the two Gettier worlds ---------- */
const WORLDS = [
  { x: 160, head: 'WORLD 0', tag: 'actual · 现实', story: 'Smith gets the job · ten coins', zh: '史密斯得职 · 口袋有十枚硬币' },
  { x: 630, head: 'WORLD 1', tag: 'admissible · 容许', story: 'Jones gets the job · three coins', zh: '琼斯得职 · 口袋只有三枚硬币' }
];
function worlds(S, a, o = {}) {
  if (a <= 0.003) return;
  WORLDS.forEach((wd, i) => {
    const ca = a * (o.cards ? o.cards[i] : 1), x = wd.x, y = 222, w = 430, h = 254;
    if (ca <= 0.003) return;
    const hot = o.hot === i;
    box(x, y, w, h, hot ? C.now : C.cyan, ca * (hot ? 1 : 0.6), hot ? 2.4 : 1.3, 'rgba(4,10,24,0.62)');
    txt(wd.head, x + 22, y + 44, { size: 28, fam: F.orb, w: 700, c: C.white, a: ca });
    txt(wd.tag, x + w - 20, y + 42, { size: 18, fam: F.zh, w: 700, align: 'right', c: C.dim, a: ca });
    txt(wd.story, x + 22, y + 86, { size: 19, fam: F.mono, w: 700, c: C.argued, a: ca * 0.95 });
    txt(wd.zh, x + 22, y + 114, { size: 19, fam: F.zh, w: 700, c: C.argued, a: ca * 0.95 });
    txt('MODEL', x + w - 20, y + 114, { size: 14, fam: F.mono, w: 700, align: 'right', c: C.argued, a: ca * 0.8, ls: 2 });
    const pv = EP.P(i);
    txt(`P(${i}) = ${pv ? 'T' : 'F'}`, x + 22, y + 178, { size: 44, fam: F.math, w: 700, c: pv ? C.cyan : C.mag, a: ca * (o.pA == null ? 1 : o.pA) });
    txt(`e(${i}) = ${EP.e(i)}`, x + 22, y + 228, { size: 30, fam: F.mono, w: 700, c: C.white, a: ca * (o.eA == null ? 1 : o.eA) });
  });
  /* the fiber bracket under both cards */
  const fa = a * (o.fiber == null ? 1 : o.fiber);
  if (fa > 0.003) {
    const col = o.fiberHot ? C.now : C.cyan;
    line(180, 510, 1040, 510, col, fa, 2);
    line(180, 496, 180, 510, col, fa, 2); line(1040, 496, 1040, 510, col, fa, 2);
    line(610, 510, 610, 526, col, fa, 2);
    txt('one evidence fiber  e⁻¹(7) ∋ 0, 1', 610, 562, { size: 28, fam: F.math, w: 700, align: 'center', c: col, a: fa });
  }
}

/* ---------- scenes ---------- */
SCENES.open = S => {
  const u = S.u, out = outOf(S);
  const tA = clamp(u / 0.6) * (1 - at(S, 0, 0.7, 0.8)) * out;
  if (tA > 0) {
    const p = clamp(u / 1.4), en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: tA, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 470, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, a: tA * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 3), W / 2, 566, { size: fitSize(en, 46, F.orb, 900, 5, 1560), fam: F.orb, w: 900, align: 'center', c: C.white, a: tA, ls: 5, ab: 2 });
  }
  const ba = at(S, 0, 0.5, 0.9) * out;
  badge(ba, 'argued');
  /* the JTB formula, then Gettier's crack through it */
  const qa = Q(S, 0, 'justified true belief', 0.6) * out;
  txt('MENO 97a · THEAETETUS 201d', W / 2, 300, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.argued, a: at(S, 0, 0.6, 1.2) * out, ls: 4 });
  txt('knowledge  =  justified  +  true  +  belief ?', W / 2, 430, { size: 60, fam: F.math, w: 700, align: 'center', c: C.white, a: qa, ab: 2 });
  txt('知识 = 得到辩护的 + 真的 + 信念？', W / 2, 500, { size: 34, fam: F.zh, w: 700, align: 'center', c: C.dim, a: qa });
  const qg = Q(S, 1, 'Gettier', 0.5) * out;
  if (qg > 0) {
    const k = ease(Q(S, 1, 'broke that answer', 0.8));
    ctx.save(); ctx.globalAlpha = qg; ctx.strokeStyle = C.mag; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(560, 360); ctx.lineTo(560 + 260 * k, 400 + 30 * k); ctx.lineTo(560 + 520 * k, 380 + 70 * k); ctx.lineTo(560 + 800 * k, 460 + 20 * k); ctx.stroke();
    ctx.restore();
    txt('GETTIER 1963 · 3 PAGES', W / 2, 620, { size: 30, fam: F.orb, w: 700, align: 'center', c: C.mag, a: qg, ls: 3 });
  }
  txt('an exact finite shape →', W / 2, 700, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'exact finite shape', 0.5) * out });
};

SCENES.fiber = S => {
  const out = outOf(S);
  badgeQ(S, [[0, null, 'computed']]);
  worlds(S, out, {
    cards: [Q(S, 0, 'world zero', 0.5), Q(S, 0, 'world one', 0.5)],
    pA: 1, eA: Q(S, 1, 'the same evidence', 0.5), fiber: Q(S, 1, 'one evidence fiber', 0.6), fiberHot: true
  });
  const ra = at(S, 0, 0.6, 0.4) * out;
  panel(1120, 222, 600, 340, ra, C.cyan, 'SETUP · 设定');
  const rows = [['P(n)  :=  n = 0', 'the proposition', 'Take two worlds'], ['e(n)  :=  7', 'the evidence, for every n', 'the same evidence'], ['q(x) = q(y)  ⟹  same fiber', 'indistinguishable', 'one evidence fiber']];
  rows.forEach(([m, l, ph], k) => {
    const a = ra * Q(S, k === 0 ? 0 : 1, ph, 0.5, 0.2);
    txt(m, 1150, 300 + k * 86, { size: 32, fam: F.math, w: 700, c: C.white, a });
    txt(l, 1150, 334 + k * 86, { size: 18, fam: F.mono, c: C.dim, a });
  });
  txt('worlds are states of ℕ · evidence is constant', 1120, 610, { size: 20, fam: F.mono, c: C.dim, a: Q(S, 1, 'one evidence fiber', 0.6, 0.6) * out });
};

SCENES.jtb = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const wit = Q(S, 1, 'Yet world one', 0.5);
  worlds(S, clamp(u / 0.4) * out, { hot: wit > 0 ? 1 : 0, fiber: 1, fiberHot: Q(S, 1, 'the same evidence', 0.5) > 0 });
  /* the checklist at the anchor */
  const pa = clamp(u / 0.5) * out;
  panel(1120, 222, 600, 560, pa, C.cyan, 'AT WORLD 0 · 锚点');
  const rows = [
    ['P(0)', 'true', Q(S, 0, 'P is true', 0.4)],
    ['belief(e, P, 0)', 'believed', Q(S, 0, 'believed', 0.4)],
    ['justified(e(0) = 7, P)', 'justified', Q(S, 0, 'justified by the evidence', 0.4)]
  ];
  rows.forEach(([m, l, q], k) => {
    const a = pa * q, y = 300 + k * 66;
    txt(m, 1150, y, { size: 30, fam: F.math, w: 700, c: C.white, a });
    tick(1690, y, true, a);
  });
  txt('JTB holds · 三条件成立', 1150, 498, { size: 22, fam: F.zh, w: 700, c: C.cyan, a: pa * Q(S, 0, 'All three classic conditions', 0.5) });
  line(1150, 524, 1690, 524, C.dim, pa * wit, 1.2);
  txt('∃ w,  admissible(w)', 1150, 572, { size: 30, fam: F.math, w: 700, c: C.white, a: pa * Q(S, 1, 'is admissible', 0.4) });
  txt('∧ e(w) = e(0) ∧ ¬P(w)', 1150, 620, { size: 30, fam: F.math, w: 700, c: C.white, a: pa * Q(S, 1, 'makes P false', 0.4) });
  tick(1690, 620, true, pa * Q(S, 1, 'makes P false', 0.4));
  txt('w = 1', 1150, 668, { size: 30, fam: F.math, w: 700, c: C.now, a: pa * Q(S, 1, 'makes P false', 0.4, 0.3) });
  stamp('GETTIER', 1440, 728, Q(S, 1, 'exactly a Gettier witness', 0.45) * out, C.now, 40, -0.05);
  /* Lean: the definition and the concrete example */
  const la = at(S, 2, 0.6) * out;
  leanChip(180, 680, 'D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_iff', la, { size: 24, maxW: 880 });
  leanChip(180, 770, 'D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_concrete_examples', at(S, 2, 0.6, 0.5) * out, { size: 24, maxW: 880 });
  txt('belief at 1 instead: not Gettier at 0', 640, 680, { size: 18, fam: F.mono, c: C.dim, a: at(S, 2, 0.6, 1.0) * out });
};

/* six worlds in three fibers */
const FIB = [[0, 1], [2, 3, 4], [5]];
const FX = [[300, 450], [780, 930, 1080], [1460]];
SCENES.knows = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const pa = clamp(u / 0.5) * out;
  const pIn = Q(S, 1, 'P holds at four', 0.5), kOn = Q(S, 1, 'only the three-world fiber', 0.5), zero = Q(S, 1, 'World zero is true', 0.5);
  FIB.forEach((fb, j) => {
    const xs = FX[j], x0 = xs[0] - 80, x1 = xs[xs.length - 1] + 80, known = fb.every(w => EP.PK.includes(w));
    const hot = known && kOn > 0;
    box(x0, 236, x1 - x0, 196, hot ? C.now : C.cyan, pa * (hot ? 1 : 0.5), hot ? 2.6 : 1.2, hot ? rgba(C.now, 0.07) : 'rgba(4,10,24,0.55)');
    txt(`q = ${EP.Q6[fb[0]]}`, (x0 + x1) / 2, 270, { size: 22, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : C.dim, a: pa });
    fb.forEach((w, i) => {
      const x = xs[i], y = 350, inP = EP.PK.includes(w);
      const fillA = pIn * (inP ? 0.85 : 0);
      ctx.save(); ctx.globalAlpha = pa;
      ctx.beginPath(); ctx.arc(x, y, 50, 0, TAU);
      ctx.fillStyle = rgba(inP ? C.cyan : C.mag, 0.12 + 0.25 * fillA); ctx.fill();
      ctx.lineWidth = 2.4; ctx.strokeStyle = pIn > 0 ? (inP ? C.cyan : C.mag) : C.dim; ctx.stroke();
      ctx.restore();
      txt(String(w), x, y + 16, { size: 46, fam: F.orb, w: 700, align: 'center', c: C.white, a: pa });
      if (w === 0 && zero > 0) ring(x, y, 62, C.now, pa * zero, 3);
    });
  });
  txt('P  =  {0, 2, 3, 4}', 160, 520, { size: 36, fam: F.math, w: 700, c: C.cyan, a: pIn * out });
  txt('K(P)  =  { a  |  every x with q(x) = q(a) lies in P }', 160, 584, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 0, 'whole evidence fiber', 0.5) * out });
  txt(`=  ${fmtSet(KP)}`, 1000, 640, { size: 40, fam: F.math, w: 700, c: C.now, a: kOn * out });
  txt('0 ∈ P  but  0 ∉ K(P) : world 1 shares its fiber', 160, 640, { size: 26, fam: F.mono, w: 700, c: C.white, a: zero * out });
  /* the laws, checked here on every subset, then the Lean theorem */
  const la = at(S, 2, 0.5) * out;
  txt('K(P) ⊆ P      K(K(P)) = K(P)      K(P ∩ Q) = K(P) ∩ K(Q)', 160, 712, { size: 32, fam: F.math, w: 700, c: C.white, a: la });
  txt(`checked here on all ${LAW_SETS} subsets and ${LAW_PAIRS} pairs of these six worlds`, 1170, 712, { size: 16, fam: F.mono, c: C.dim, a: la });
  leanChip(160, 784, 'D5/S3/ConceptDynamics/EpistemicOperators/FiberModalOperatorLaws.fiber_knowledge_and_possibility_operator_laws', Q(S, 2, 'Lean proves', 0.6, 0.3) * out, { size: 22, maxW: 1500 });
};

/* revision on three worlds */
function strip(x, y, set, a, o = {}) {
  if (a <= 0.003) return;
  const cw = o.cw || 74, ch = o.ch || 62, col = o.col || C.cyan;
  for (let i = 0; i < 3; i++) {
    const on = set.includes(i), cx = x + i * (cw + 8);
    box(cx, y - ch / 2, cw, ch, on ? col : C.dim, a * (on ? 1 : 0.5), on ? 2.2 : 1, on ? rgba(col, 0.18) : 'rgba(4,10,24,0.5)');
    txt(String(i), cx + cw / 2, y + 13, { size: 34, fam: F.orb, w: 700, align: 'center', c: on ? C.white : C.dim, a });
  }
}
SCENES.revise = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed']]);
  const ra = at(S, 0, 0.6) * out;
  panel(160, 222, 1560, 260, ra, C.cyan, 'RESET-ON-CONFLICT REVISION · 冲突重置修正');
  txt('revision(P, A)  =', 200, 330, { size: 44, fam: F.math, w: 700, c: C.white, a: ra });
  txt('A ∩ P     if  A ∩ P ≠ ∅', 640, 310, { size: 38, fam: F.math, w: 700, c: C.cyan, a: ra * Q(S, 0, 'keeps the overlap', 0.5) });
  txt('P           if  A ∩ P = ∅', 640, 376, { size: 38, fam: F.math, w: 700, c: C.mag, a: ra * Q(S, 0, 'resets to the evidence', 0.5) });
  txt('keep the overlap · 相容取交', 1220, 310, { size: 22, fam: F.zh, w: 700, c: C.dim, a: ra * Q(S, 0, 'keeps the overlap', 0.5) });
  txt('conflict resets · 冲突重置', 1220, 376, { size: 22, fam: F.zh, w: 700, c: C.dim, a: ra * Q(S, 0, 'resets to the evidence', 0.5) });
  txt('worlds  Fin 3 = {0, 1, 2}', 200, 450, { size: 24, fam: F.mono, w: 700, c: C.dim, a: ra });
  /* the start and the two reports */
  const rows = [['A', 'belief', RA, C.now, Q(S, 1, 'Start from belief', 0.5)], ['P', 'report', RP, C.cyan, Q(S, 1, 'P says', 0.5)], ['Q', 'report', RQ, C.cyan, Q(S, 1, 'Q says', 0.5)]];
  rows.forEach(([n, l, set, col, q], k) => {
    const y = 560 + k * 92, a = q * out;
    txt(n, 600, y + 14, { size: 44, fam: F.math, w: 700, align: 'center', c: col, a });
    txt(l, 600, y + 42, { size: 16, fam: F.mono, align: 'center', c: C.dim, a });
    strip(680, y, set, a, { col });
    txt(`= ${fmtSet(set)}`, 960, y + 14, { size: 36, fam: F.math, w: 700, c: C.white, a });
  });
};

function pathPanel(x, title, steps, labels, S, qs, out) {
  const a = qs[0] * out;
  panel(x, 206, 740, 470, a, C.cyan, title);
  steps.forEach((set, k) => {
    const y = 290 + k * 128, q = qs[k] * out;
    txt(labels[k][0], x + 30, y + 12, { size: 30, fam: F.math, w: 700, c: C.white, a: q });
    txt(labels[k][1], x + 30, y + 46, { size: 18, fam: F.mono, c: labels[k][2] ? C.mag : C.dim, a: q });
    strip(x + 430, y, set, q, { col: k === steps.length - 1 ? C.now : C.cyan, cw: 66, ch: 56 });
  });
}
SCENES.order = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean']]);
  pathPanel(160, 'P FIRST, THEN Q · 先 P 后 Q', PATH_PQ, [
    ['start  A', 'belief in world 0', false],
    ['+ P = {1, 2}', 'A ∩ P = ∅ · conflict, reset to P', true],
    ['+ Q = {0, 1}', '{1, 2} ∩ {0, 1} = {1}', false]
  ], S, [at(S, 0, 0.5), Q(S, 0, 'it conflicts', 0.5), Q(S, 0, 'Then Q narrows', 0.5)], out);
  pathPanel(980, 'Q FIRST, THEN P · 先 Q 后 P', PATH_QP, [
    ['start  A', 'belief in world 0', false],
    ['+ Q = {0, 1}', '{0} ∩ {0, 1} = {0} · agrees', false],
    ['+ P = {1, 2}', '{0} ∩ {1, 2} = ∅ · reset to P', true]
  ], S, [at(S, 1, 0.5), Q(S, 1, 'it agrees', 0.5), Q(S, 1, 'Then P conflicts', 0.5)], out);
  const fa = at(S, 2, 0.6) * out;
  txt(`${fmtSet(PATH_PQ[2])}   ≠   ${fmtSet(PATH_QP[2])}`, W / 2, 746, { size: 54, fam: F.math, w: 700, align: 'center', c: C.now, a: fa, ab: 2 });
  leanChip(560, 816, 'D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation', Q(S, 2, 'Lean checks', 0.6) * out, { size: 22, maxW: 860, full: false });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { zh: '第二章 知识论与信念修正', en: 'Chapter 2 · Epistemology and Belief Revision' });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 70.0;
  background(t, TL.scenes[5], 5, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1370, cy: 430, camZ: 7, lw: 1.4, dots: false });
  [['P THEN Q', PATH_PQ, ['start', '+ P', '+ Q'], 110], ['Q THEN P', PATH_QP, ['start', '+ Q', '+ P'], 450]].forEach(([head, path, labs, x]) => {
    txt(head, x, 250, { size: 24, fam: F.mono, w: 700, c: C.cyan, ls: 3 });
    path.forEach((set, k) => {
      txt(labs[k], x, 332 + k * 100, { size: 28, fam: F.math, w: 700, c: C.white });
      strip(x + 120, 320 + k * 100, set, 1, { col: k === 2 ? C.now : C.cyan, cw: 54, ch: 50 });
    });
  });
  txt('{1}  ≠  {1, 2}', 430, 660, { size: 60, fam: F.math, w: 700, align: 'center', c: C.now, ab: 2 });
  txt(DATA.film.title_zh, 1370, 380, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  const en = DATA.film.title.toUpperCase();
  txt(en, 1370, 470, { size: fitSize(en, 40, F.orb, 900, 4, 840), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('K(P) = { a | fiber(a) ⊆ P }', 1370, 590, { size: 46, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1370, 740, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh.split('：')[0]} · 第二章`, 1370, 790, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 2100, 5, TL.scenes[5]);
  post(3);
};
