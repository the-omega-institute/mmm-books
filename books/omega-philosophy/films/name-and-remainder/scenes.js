/* Film · The Name and Its Remainder · 名与余量 (book omega-philosophy, chapter 2).
   Scenes for the shared engine theme/film/engine.js. Everything on screen is computed here, exactly, from the
   worked example of the chapter (ex-phil-ch02-qiwulun-horizon-expansion-and-fiber-mix) on X = {s1, s2, s3, s4}:
     the horizon H = {s1, s2, s3} and its subsets C: C is a proper part of H iff C ⊆ H and H \ C is nonempty
       (concept_boundary_iff_nonempty_remainder);
     P = {s1} ⊆ U_old = {s1, s2, s3} ⊆ U_new = X: U_new \ P = (U_old \ P) ∪ (U_new \ U_old) = {s2, s3, s4}
       (relative_complement_expansion);
     the surjective readout f: s1 ↦ this, s2, s3 ↦ mix, s4 ↦ that; for A ⊆ X, f(Aᶜ) = (f A)ᶜ iff A = f⁻¹(f A)
       (image_complement_iff_saturated); A_mix = {s1, s2} collides at mix, A_sat = {s1, s2, s3} does not;
     the observable events of f are the 8 saturated subsets of X, one for each subset of B, by E ↦ f(E)
       (observable_event_algebra_representation).
   On load, FILM.init checks all of this exhaustively over the subsets of X and reports any disagreement as a page
   error, which stops the render. */
'use strict';

const NR = (() => {
  const X = [1, 2, 3, 4], B = ['this', 'mix', 'that'];
  const f = { 1: 'this', 2: 'mix', 3: 'mix', 4: 'that' };
  const has = (S, x) => S.includes(x);
  const minus = (U, P) => U.filter(x => !has(P, x));
  const union = (P, R) => P.concat(R.filter(x => !has(P, x))).sort();
  const subset = (P, R) => P.every(x => has(R, x));
  const eq = (P, R) => subset(P, R) && subset(R, P);
  const subsets = U => { const out = []; for (let m = 0; m < (1 << U.length); m++) out.push(U.filter((_, i) => (m >> i) & 1)); return out; };
  const img = A => B.filter(b => A.some(x => f[x] === b));
  const pre = Bs => X.filter(x => has(Bs, f[x]));
  const compl = A => minus(X, A), complB = Bs => minus(B, Bs);
  const saturated = A => eq(A, pre(img(A)));
  const H = [1, 2, 3];
  const proper = C => subset(C, H) && !eq(C, H);
  const EVENTS = subsets(X).filter(saturated);
  return { X, B, f, minus, union, subset, eq, subsets, img, pre, compl, complB, saturated, H, proper, EVENTS };
})();
const P = [1], U_OLD = [1, 2, 3], U_NEW = [1, 2, 3, 4];
const A_MIX = [1, 2], A_SAT = [1, 2, 3];
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SL = i => 's' + SUB[i];
const fmtS = S => (S.length ? '{' + S.map(SL).join(', ') + '}' : '∅');
const fmtB = S => (S.length ? '{' + S.map(b => 'b_' + b).join(', ') + '}' : '∅');

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  /* the boundary criterion, for every C ⊆ X against H */
  const subsH = NR.subsets(NR.X);
  if (subsH.some(C => NR.proper(C) !== (NR.subset(C, NR.H) && NR.minus(NR.H, C).length > 0))) E.push('boundary criterion fails on X');
  if (NR.subsets(NR.H).filter(NR.proper).length !== 7) E.push('H no longer has 7 proper parts');
  if (NR.minus(NR.H, NR.H).length !== 0 || NR.minus(NR.H, P).join() !== '2,3') E.push('remainders of H changed');
  /* the relative-negation split, for every P ⊆ U ⊆ V ⊆ X */
  let bad = 0;
  NR.subsets(NR.X).forEach(V => NR.subsets(V).forEach(U => NR.subsets(U).forEach(Q => {
    if (!NR.eq(NR.minus(V, Q), NR.union(NR.minus(U, Q), NR.minus(V, U)))) bad++;
  })));
  if (bad) E.push(`relative negation split fails ${bad} times`);
  if (NR.minus(U_NEW, P).join() !== '2,3,4' || NR.minus(U_OLD, P).join() !== '2,3' || NR.minus(U_NEW, U_OLD).join() !== '4') E.push('the worked horizon expansion changed');
  /* image of the complement vs complement of the image, for every A ⊆ X */
  if (NR.subsets(NR.X).some(A => NR.eq(NR.img(NR.compl(A)), NR.complB(NR.img(A))) !== NR.saturated(A))) E.push('saturation criterion fails on X');
  if (NR.saturated(A_MIX) || !NR.saturated(A_SAT)) E.push('A_mix / A_sat changed');
  const both = NR.img(A_MIX).filter(b => NR.img(NR.compl(A_MIX)).includes(b));
  if (both.join() !== 'mix') E.push('the collision is no longer at mix');
  /* observable events: 8 saturated sets, E ↦ f(E) a bijection onto the subsets of B */
  const imgs = NR.EVENTS.map(e => NR.img(e).join());
  if (NR.EVENTS.length !== 8 || new Set(imgs).size !== 8 || NR.subsets(NR.B).length !== 8) E.push('observable events are no longer 8 = 2^3');
  if (NR.EVENTS.some(e => !NR.eq(NR.pre(NR.img(e)), e))) E.push('an observable event is not the preimage of its image');
});
Object.assign(FILM.speed, { open: 0.03, boundary: 0.015, expand: 0.015, readout: 0.02, overlap: 0.02, events: 0.015, close: 0.025 });

/* one Lean citation, by its GID: LEAN ✓ chip + the declaration's short name */
function leanChip(x, y, gid, a, size = 24) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short || r.label, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
function outline(x, y, w, h, col, a, lw = 2.5, dash = null) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke(); ctx.restore();
}
/* a state box s_i centred at (x, y); o.on: fill with o.col (the focus colour) by o.on */
function sbox(i, x, y, a, o = {}) {
  if (a <= 0.003) return;
  const w = o.w || 140, h = o.h || 104, col = o.col || C.cyan, on = o.on || 0;
  box(x - w / 2, y - h / 2, w, h, on ? col : C.cyan, a * (0.7 + 0.3 * on), on ? 2.4 : 1.4, 'rgba(4,10,24,0.72)');
  if (on) fillBox(x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6, rgba(col, 0.2), a * on);
  txt(SL(i), x, y + (o.size || 44) * 0.36, { size: o.size || 44, fam: F.math, w: 700, align: 'center', c: on ? mix(C.white, col, 0.5 * on) : C.white, a });
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.6);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.4) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  /* the opening line of the Laozi, then the question */
  const q0 = clamp((u - L0.s - 0.9) / 0.8) * out, q1 = Q(S, 0, 'The name that can be named', 0.8) * out;
  txt('道可道，非常道', W / 2, 400, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, a: q0, ab: 3 });
  txt('名可名，非常名', W / 2, 540, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, a: q1, ab: 3 });
  txt('LAOZI · CHAPTER 1', W / 2, 620, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: q0, ls: 6 });
  const q2 = at(S, 1, 0.6) * out;
  txt('what does every name leave over?', W / 2, 740, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.now, a: q2 * Q(S, 1, 'must leave out', 0.6) });
};

/* ---------- the proper part and its remainder ---------- */
const HX = [300, 480, 660], HY = 450;
SCENES.boundary = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.6) * out;
  const pickC = Q(S, 0, 'pick out a concept', 0.6), rem = Q(S, 1, 'nonempty remainder', 0.6);
  const grow = ease(clamp((u - phraseAt(S, 2, 'swallows the whole horizon')) / 1.4));
  /* the horizon */
  outline(210, 372, 540, 156, C.cyan, a0, 3);
  txt('H = {s₁, s₂, s₃}', 210, 350, { size: 30, fam: F.math, w: 700, c: C.cyan, a: a0 });
  HX.forEach((x, k) => sbox(k + 1, x, HY, a0, { on: k === 0 ? pickC : grow, col: C.now, w: 140, h: 104 }));
  txt('C', HX[0], 560, { size: 34, fam: F.math, w: 700, align: 'center', c: C.now, a: a0 * pickC * (1 - grow) });
  txt('C = H', 480, 560, { size: 34, fam: F.math, w: 700, align: 'center', c: C.now, a: a0 * grow });
  /* the remainder H \ C */
  outline(394, 386, 352, 128, C.mag, a0 * rem * (1 - grow), 3, [12, 8]);
  txt('H \\ C', 570, 606, { size: 32, fam: F.math, w: 700, align: 'center', c: C.mag, a: a0 * rem * (1 - grow) });
  txt('H \\ C = ∅', 480, 640, { size: 32, fam: F.math, w: 700, align: 'center', c: C.mag, a: a0 * grow });
  /* the criterion and the two cases */
  const rx = 880;
  txt('C ⊂ H   ⟺   C ⊆ H  ∧  (H \\ C) ≠ ∅', rx, 300, { size: 40, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'exactly when', 0.6) * out, ab: 2 });
  txt(`C = {s₁} :  H \\ C = ${fmtS(NR.minus(NR.H, [1]))}  →  C ⊂ H`, rx, 400, { size: 32, fam: F.math, w: 700, c: C.now, a: rem * out });
  txt(`C = H :  H \\ C = ${fmtS(NR.minus(NR.H, NR.H))}  →  not C ⊂ H`, rx, 466, { size: 32, fam: F.math, w: 700, c: C.mag, a: Q(S, 2, 'leaves nothing over', 0.6) * out });
  const nProper = NR.subsets(NR.H).filter(NR.proper).length, nRem = NR.subsets(NR.H).filter(C => NR.minus(NR.H, C).length > 0).length;
  txt(`all 8 subsets C ⊆ H:  ${nProper} proper parts, ${nRem} with H \\ C ≠ ∅ · computed here`, rx, 540, { size: 21, fam: F.mono, c: C.dim, a: rem * out });
  leanChip(rx, 640, 'D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.concept_boundary_iff_nonempty_remainder', Q(S, 2, 'Lean has checked', 0.5) * out);
  stamp('EXCLUDES NOTHING', 480, 760, Q(S, 2, 'excludes nothing', 0.4) * out, C.mag, 30, -0.05);
};

/* ---------- widening the horizon ---------- */
const EXX = [560, 770, 980, 1190], EXY = 390;
SCENES.expand = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.6) * out;
  const neg0 = Q(S, 0, 'Its negation there', 0.6), adm = Q(S, 1, 'admit s four', 0.8), grow = Q(S, 1, 'its negation grows', 0.6);
  /* the horizons */
  outline(470, 316, 600, 148, C.cyan, a0, 3);
  txt('U_old', 428, 400, { size: 30, fam: F.math, w: 700, align: 'right', c: C.cyan, a: a0 });
  outline(450, 296, 850, 188, C.mag, a0 * adm, 3, [12, 8]);
  txt('U_new', 1322, 400, { size: 30, fam: F.math, w: 700, c: C.mag, a: a0 * adm });
  EXX.forEach((x, k) => {
    const i = k + 1, isP = NR.X[k] === 1;
    sbox(i, x, EXY, a0 * (i === 4 ? adm : 1), { on: isP ? Q(S, 0, 'P equals s one', 0.6) : 0, col: C.now, w: 150, h: 108 });
    const mark = i === 1 ? 'P' : '¬P', col = i === 1 ? C.now : i === 4 ? C.mag : C.cyan;
    const ma = i === 1 ? Q(S, 0, 'P equals s one', 0.6) : i === 4 ? grow : neg0;
    txt(mark, x, 530, { size: 32, fam: F.math, w: 700, align: 'center', c: col, a: a0 * ma });
  });
  const cx = W / 2;
  txt(`relNeg(U_old, P)  =  U_old \\ P  =  ${fmtS(NR.minus(U_OLD, P))}`, cx, 612, { size: 34, fam: F.math, w: 700, align: 'center', c: C.cyan, a: neg0 * out });
  txt(`relNeg(U_new, P)  =  U_new \\ P  =  ${fmtS(NR.minus(U_NEW, P))}`, cx, 668, { size: 34, fam: F.math, w: 700, align: 'center', c: C.mag, a: grow * out });
  txt(`=  (U_old \\ P)  ∪  (U_new \\ U_old)  =  ${fmtS(NR.minus(U_OLD, P))} ∪ ${fmtS(NR.minus(U_NEW, U_OLD))}`, cx, 728, { size: 34, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 2, 'together with the newly admitted region', 0.6) * out, ab: 1 });
  const lc = Q(S, 2, 'Lean has checked', 0.5) * out;
  leanChip(cx - 330, 800, 'D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion', lc);
  txt('for every P ⊆ U ⊆ V ⊆ X: checked here', cx + 330, 800, { size: 20, fam: F.mono, c: C.dim, a: neg0 * out * (1 - lc) });
};

/* ---------- the readout: three words for four states ---------- */
const WORDS = { this: 0, mix: 1, that: 2 };
function readoutDiagram(L, a, o = {}) {
  /* L = { xs: state x positions, y: state row, ly: label row, lx: label x per word, w, h, cw } */
  if (a <= 0.003) return;
  NR.X.forEach((i, k) => {
    const b = NR.f[i], x0 = L.xs[k], x1 = L.lx[WORDS[b]];
    const col = o.arrowCol ? o.arrowCol(i) : C.dim;
    arrow(x0, L.y + L.h / 2 + 6, x1 + (x0 - x1) * 0.12, L.ly - L.ch / 2 - 8, col, a * (o.arrowA ? o.arrowA(i) : 0.8), 2);
    sbox(i, x0, L.y, a, { w: L.w, h: L.h, size: L.size, on: o.on ? o.on(i) : 0, col: o.col ? o.col(i) : C.now });
  });
  NR.B.forEach(b => {
    const x = L.lx[WORDS[b]], col = o.wordCol ? o.wordCol(b) : C.cyan;
    chip(x, L.ly, L.cw, L.ch, 'b_' + b, col, a, L.csize || 26, F.math);
  });
}
const RD = { xs: [480, 760, 1040, 1320], y: 330, h: 108, w: 150, size: 44, ly: 620, lx: [480, 900, 1320], cw: 230, ch: 64, csize: 30 };
SCENES.readout = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed']]);
  const a0 = at(S, 0, 0.6) * out, fib = Q(S, 1, 'share one word', 0.6);
  txt('f : X = {s₁, s₂, s₃, s₄}  ↠  B = {b_this, b_mix, b_that}', W / 2, 220, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: a0 });
  readoutDiagram(RD, a0, {
    on: i => (i === 2 || i === 3 ? fib : 0),
    wordCol: b => (b === 'mix' && fib > 0.5 ? C.now : C.cyan),
    arrowCol: i => (i === 2 || i === 3) && fib > 0.5 ? C.now : C.dim
  });
  outline(RD.xs[1] - RD.w / 2 - 22, RD.y - RD.h / 2 - 22, RD.xs[2] - RD.xs[1] + RD.w + 44, RD.h + 44, C.now, fib * out, 3.5);
  txt(`f⁻¹(b_mix) = ${fmtS(NR.pre(['mix']))}`, W / 2, 740, { size: 38, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'a fiber holding two states', 0.6) * out });
  txt(`f⁻¹(b_this) = ${fmtS(NR.pre(['this']))}     f⁻¹(b_that) = ${fmtS(NR.pre(['that']))}`, W / 2, 800, { size: 26, fam: F.math, w: 700, align: 'center', c: C.dim, a: Q(S, 1, 'a fiber holding two states', 0.6, 0.5) * out });
};

/* ---------- this and that collide ---------- */
const OD = { xs: [300, 470, 640, 810], y: 300, h: 90, w: 130, size: 38, ly: 500, lx: [300, 555, 810], cw: 180, ch: 56, csize: 24 };
SCENES.overlap = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [3, null, 'lean'], [4, null, 'argued']]);
  const a0 = clamp(u / 0.5) * out;
  const pa = Q(S, 0, 'Take A', 0.6), pim = Q(S, 1, 'The words for A', 0.6), pic = Q(S, 1, 'its complement', 0.6);
  const hit = Q(S, 2, 'They collide', 0.5), zh = at(S, 4, 0.8);
  const inA = i => NR.X.includes(i) && A_MIX.includes(i);
  readoutDiagram(OD, a0, {
    on: i => pa,
    col: i => (inA(i) ? C.now : C.mag),
    arrowCol: i => (inA(i) ? (pim > 0 ? C.now : C.dim) : (pic > 0 ? C.mag : C.dim)),
    arrowA: i => 0.5 + 0.5 * (inA(i) ? pim : pic),
    wordCol: b => (b === 'mix' && hit > 0 ? C.now : b === 'this' && pim > 0 ? C.now : b === 'that' && pic > 0 ? C.mag : C.cyan)
  });
  txt('A', (OD.xs[0] + OD.xs[1]) / 2, OD.y - 66, { size: 32, fam: F.math, w: 700, align: 'center', c: C.now, a: a0 * pa });
  txt('Aᶜ', (OD.xs[2] + OD.xs[3]) / 2, OD.y - 66, { size: 32, fam: F.math, w: 700, align: 'center', c: C.mag, a: a0 * pa });
  /* the collision at b_mix */
  if (pim > 0 || pic > 0) {
    ring(OD.lx[1] - 8, OD.ly, 62, C.now, a0 * pim * 0.9, 3);
    ring(OD.lx[1] + 8, OD.ly, 62, C.mag, a0 * pic * 0.9, 3);
  }
  txt(`f(A) ∩ f(Aᶜ) = ${fmtB(NR.img(A_MIX).filter(b => NR.img(NR.compl(A_MIX)).includes(b)))}`, OD.lx[1], 600, { size: 30, fam: F.math, w: 700, align: 'center', c: C.now, a: hit * out * (1 - at(S, 3, 0.5)) });
  /* right: the computation (gives way to the Zhuangzi panel in line 4) */
  const rx = 1000, ra = out * (1 - zh);
  txt(`A = ${fmtS(A_MIX)}     Aᶜ = ${fmtS(NR.compl(A_MIX))}`, rx, 250, { size: 32, fam: F.math, w: 700, c: C.white, a: pa * ra });
  txt(`f(A) = ${fmtB(NR.img(A_MIX))}`, rx, 320, { size: 32, fam: F.math, w: 700, c: C.now, a: pim * ra });
  txt(`f(Aᶜ) = ${fmtB(NR.img(NR.compl(A_MIX)))}`, rx, 375, { size: 32, fam: F.math, w: 700, c: C.mag, a: pic * ra });
  txt(`(f A)ᶜ = ${fmtB(NR.complB(NR.img(A_MIX)))}  ⊊  f(Aᶜ)`, rx, 450, { size: 32, fam: F.math, w: 700, c: C.white, a: Q(S, 2, 'larger than', 0.6) * ra });
  /* the table: saturated vs mixed */
  const tb = at(S, 3, 0.7) * out;
  if (tb > 0) {
    const cols = [160, 470, 820, 1170, 1460], y0 = 660;
    ['A', 'f⁻¹(f A)', 'f(Aᶜ)', '(f A)ᶜ', 'f(Aᶜ) = (f A)ᶜ ?'].forEach((h, k) => txt(h, cols[k], y0, { size: 24, fam: F.math, w: 700, c: C.cyan, a: tb }));
    line(160, y0 + 14, 1780, y0 + 14, C.dim, tb, 1.2);
    [A_SAT, A_MIX].forEach((A, r) => {
      const y = y0 + 52 + r * 46, sat = NR.saturated(A), col = sat ? C.white : C.mag;
      const cells = [fmtS(A), fmtS(NR.pre(NR.img(A))) + (sat ? ' = A' : ' ≠ A'), fmtB(NR.img(NR.compl(A))), fmtB(NR.complB(NR.img(A))), sat ? 'yes · saturated' : 'no · mixed fiber'];
      cells.forEach((c, k) => txt(c, cols[k], y, { size: 24, fam: F.math, w: 700, c: k === 4 ? (sat ? C.cyan : C.mag) : col, a: tb }));
    });
    leanChip(160, 822, 'D5/S3/ConceptDynamics/Negation/DirectImageComplementSaturation.image_complement_iff_saturated', Q(S, 3, 'Lean has checked', 0.5) * out, 22);
    txt('f surjective:  f(Aᶜ) = (f A)ᶜ  ⟺  A = f⁻¹(f A)', 1000, 822, { size: 26, fam: F.math, w: 700, c: C.lean, a: Q(S, 3, 'union of whole fibers', 0.5) * out });
  }
  /* Zhuangzi: argued, not checked */
  const za = zh * out;
  if (za > 0) {
    panel(980, 200, 730, 300, za, C.argued, 'ZHUANGZI · QIWULUN · 齐物论');
    txt('彼亦一是非', 1345, 320, { size: 64, fam: F.zh, w: 900, align: 'center', c: C.argued, a: za });
    txt('此亦一是非', 1345, 410, { size: 64, fam: F.zh, w: 900, align: 'center', c: C.argued, a: za });
    txt('read as a mixed fiber under a coarse readout', 1345, 470, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.white, a: za * 0.9 });
  }
};

/* ---------- observable events: 8 of 16 ---------- */
const TILE = { x0: 150, y0: 240, w: 172, h: 82, gx: 18, gy: 22 };
function tile(S0, x, y, a, sat, hl) {
  const col = sat ? mix(C.cyan, C.now, hl) : C.dim;
  box(x, y, TILE.w, TILE.h, col, a * (sat ? 0.5 + 0.5 * hl : 0.5), sat && hl > 0.5 ? 2.4 : 1.2, 'rgba(4,10,24,0.7)');
  NR.X.forEach((i, k) => {
    const cx = x + 22 + k * 38, cy = y + 22, on = S0.includes(i);
    if (on) fillBox(cx, cy, 30, 30, sat ? col : C.white, a * (sat ? 0.85 : 0.55));
    box(cx, cy, 30, 30, C.dim, a * 0.7, 1);
    txt(String(i), cx + 15, cy + 50, { size: 13, fam: F.mono, align: 'center', c: C.dim, a: a * 0.8 });
  });
  if (!sat) line(x + 22 + 38 + 34, y + 14, x + 22 + 38 + 34, y + 60, C.mag, a * (0.4 + 0.6 * hl), 3);
}
SCENES.events = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean']]);
  const L0 = lineAt(S, 0), hl = Q(S, 0, 'exactly eight', 0.6);
  const all = NR.subsets(NR.X);
  all.forEach((A, n) => {
    const c = n % 4, r = Math.floor(n / 4), x = TILE.x0 + c * (TILE.w + TILE.gx), y = TILE.y0 + r * (TILE.h + TILE.gy);
    const ap = clamp((u - L0.s - 0.3 - 0.12 * n) / 0.4) * out;
    tile(A, x, y, ap, NR.saturated(A), hl);
  });
  const lx = TILE.x0;
  txt('16 subsets of {s₁, s₂, s₃, s₄}', lx, 690 + 2, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: at(S, 0, 0.6) * out });
  txt('▮ union of whole fibers     | cuts the fiber {s₂, s₃}', lx, 730, { size: 20, fam: F.mono, w: 700, c: C.dim, a: hl * out });
  const rx = 1010;
  txt('E observable  ⟺  E constant on every fiber', rx, 280, { size: 28, fam: F.math, w: 700, c: C.white, a: at(S, 0, 0.6, 0.6) * out });
  txt('⟺  (s₂ ∈ E  ⟺  s₃ ∈ E)', rx, 334, { size: 28, fam: F.math, w: 700, c: C.white, a: at(S, 0, 0.6, 1.2) * out });
  txt(`${all.length} subsets  ·  ${NR.EVENTS.length} observable`, rx, 414, { size: 44, fam: F.math, w: 700, c: C.now, a: hl * out, ab: 2 });
  const p1 = at(S, 1, 0.6) * out;
  txt(`${NR.EVENTS.length} = 2³ = number of subsets of B`, rx, 478, { size: 30, fam: F.math, w: 700, c: C.white, a: p1 });
  NR.EVENTS.forEach((e, k) => {
    const c = Math.floor(k / 4), r = k % 4;
    const fe = NR.img(e).map(b => b).join(', ');
    txt(`${fmtS(e)} ↦ {${fe}}`, rx + c * 400, 540 + r * 40, { size: 22, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'one event for every set of words', 0.4, 0.12 * k) * out });
  });
  leanChip(rx, 728, 'D5/S3/ConceptDynamics/RefinementAlgebra/ObservableEventAlgebraRepresentation.observable_event_algebra_representation', Q(S, 1, 'Lean has checked', 0.5) * out, 22);
  txt('a unique order isomorphism, E ↦ f(E)', rx, 780, { size: 24, fam: F.math, w: 700, c: C.lean, a: Q(S, 1, 'Lean has checked', 0.5, 0.4) * out });
  stamp('8 = 2³', 600, 800, Q(S, 1, 'this representation', 0.4) * out, C.lean, 34, -0.05);
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closingCard(S, { from: 0.1, y: 300 });
  const a = clamp((S.u - 2.2) / 0.8) * clamp((S.d - S.u) / 1.2);
  txt('第二章 · CHAPTER 2 · 道可道与名可名', W / 2, 836, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a, ls: 2 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 70.0, si = 4;
  background(t, TL.scenes[si], si, 6);
  const L = Object.assign({}, OD, { y: 330, ly: 540 });
  readoutDiagram(L, 1, {
    on: () => 1, col: i => (A_MIX.includes(i) ? C.now : C.mag),
    arrowCol: i => (A_MIX.includes(i) ? C.now : C.mag), arrowA: () => 1,
    wordCol: b => (b === 'that' ? C.mag : C.now)
  });
  ring(L.lx[1] - 8, L.ly, 62, C.now, 0.9, 3); ring(L.lx[1] + 8, L.ly, 62, C.mag, 0.9, 3);
  txt('A', (L.xs[0] + L.xs[1]) / 2, L.y - 66, { size: 32, fam: F.math, w: 700, align: 'center', c: C.now });
  txt('Aᶜ', (L.xs[2] + L.xs[3]) / 2, L.y - 66, { size: 32, fam: F.math, w: 700, align: 'center', c: C.mag });
  txt(DATA.film.title_zh, 1330, 340, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1330, 430, { size: 38, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('f(Aᶜ) = (f A)ᶜ  ⟺  A = f⁻¹(f A)', 1330, 540, { size: 42, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  txt(`${DATA.book.code} · FILM`, 1330, 630, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  bloom(0.55);
  leanList(W / 2, 760, 1, { align: 'center', size: 19, gap: 38 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 2100, si, TL.scenes[si]);
  post(3);
};
