/* Film · Two Reckless Drivers: Moral Luck and the Fair Quotient · 两个鲁莽司机：道德运气与公正商
   (book western-philosophy, chapter 6). Scenes for theme/film/engine.js.
   Everything on screen is computed here, exactly, from the definitions that trureturing formalizes
   (D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.lean and MaximalControlCompatibleEvaluation.lean):
     ControlPrinciple(c, e)  :⇔ ∃ g : B → L, e = g ∘ c;
     MoralLuckWitness(c, e)  :⇔ ∃ x y, c x = c y ∧ e x ≠ e y;
     Refines(k, q)           :⇔ ∃ f, k = f ∘ q;
     fair(e, c)              = the quotient of X by the equivalence closure of (e x = e y ∨ c x = c y).
   The three drivers of the chapter's worked example: control c = Reckless, Reckless, Careful and
   verdict e = MinorFault, SevereGuilt, Blameless. FILM.init re-derives the witness (A, B) and the two fair
   classes {A, B}, {C}; it then checks, over all 2³ · 3³ = 216 tables on three cases, that the control principle
   holds exactly when there is no witness, and that the fair quotient refines both readouts and is refined by
   every candidate k : X → 3 that refines both, each existence by enumerating every factor map. Any
   disagreement is a page error, which stops the render. */
'use strict';

/* ---------- the worked example and the definitions ---------- */
const XS = ['A', 'B', 'C'];
const CV = ['Reckless', 'Careful'];                   // control values B
const LV = ['MinorFault', 'SevereGuilt', 'Blameless']; // verdict values L
const ZH = { Reckless: '鲁莽', Careful: '谨慎', MinorFault: '小过', SevereGuilt: '重罪', Blameless: '无责' };
const C0 = [0, 0, 1], E0 = [0, 1, 2];
const ctrlCol = b => (b === 0 ? C.mag : C.cyan);
const verdCol = l => [C.white, C.mag, C.cyan][l];

/* every map {0..n-1} → {0..k-1}, as arrays */
function tuples(n, k) {
  const out = [], pre = [];
  const rec = () => { if (pre.length === n) { out.push(pre.slice()); return; } for (let v = 0; v < k; v++) { pre.push(v); rec(); pre.pop(); } };
  rec(); return out;
}
/* ∃ g : B → L, e = g ∘ c — by trying every g */
const controlPrinciple = (c, e, nB, nL) => tuples(nB, nL).some(g => c.every((b, i) => g[b] === e[i]));
/* the unordered witness pairs {x, y}: same control, different verdict */
function witnessPairs(c, e) {
  const ps = [];
  for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) if (c[i] === c[j] && e[i] !== e[j]) ps.push([i, j]);
  return ps;
}
/* ∃ f, k = f ∘ q — by trying every f */
const refines = (k, q, nQ, nK) => tuples(nQ, nK).some(f => k.every((v, i) => f[q[i]] === v));
/* the fair quotient: the equivalence closure of "same verdict or same control" (union–find), labelled 0, 1, … in
   order of first appearance */
function fairLabels(c, e) {
  const n = c.length, par = [...Array(n).keys()];
  const find = i => (par[i] === i ? i : (par[i] = find(par[i])));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (e[i] === e[j] || c[i] === c[j]) par[find(i)] = find(j);
  const lab = new Map();
  return c.map((_, i) => { const r = find(i); if (!lab.has(r)) lab.set(r, lab.size); return lab.get(r); });
}
const FAIR0 = fairLabels(C0, E0);
const NCLASS = new Set(FAIR0).size;
const WIT0 = witnessPairs(C0, E0);
const BF = { tables: 0, obey: 0, witness: 0, agree: 0 };

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  /* the example */
  if (WIT0.length !== 1 || WIT0[0][0] !== 0 || WIT0[0][1] !== 1) E.push('the only witness pair should be (A, B)');
  if (controlPrinciple(C0, E0, 2, 3)) E.push('the example should violate the control principle');
  if (NCLASS !== 2 || FAIR0[0] !== FAIR0[1] || FAIR0[0] === FAIR0[2]) E.push(`fair classes ${FAIR0} should be {A, B}, {C}`);
  if (!refines(FAIR0, E0, 3, 3) || !refines(FAIR0, C0, 2, 3)) E.push('fair should be read from e and from c');
  /* every table on three cases with two control values and three verdicts */
  const cands = tuples(3, 3);
  for (const c of tuples(3, 2)) for (const e of tuples(3, 3)) {
    BF.tables++;
    const cp = controlPrinciple(c, e, 2, 3), w = witnessPairs(c, e).length > 0;
    if (cp) BF.obey++;
    if (w) BF.witness++;
    if (cp === !w) BF.agree++; else E.push(`descent fails at c = ${c}, e = ${e}`);
    const fair = fairLabels(c, e);
    if (!refines(fair, e, 3, 3) || !refines(fair, c, 2, 3)) E.push(`fair is not read from e and c at ${c} / ${e}`);
    for (const k of cands) if (refines(k, e, 3, 3) && refines(k, c, 2, 3) && !refines(k, fair, 3, 3)) E.push(`candidate ${k} escapes fair at ${c} / ${e}`);
  }
  if (BF.tables !== 216 || BF.agree !== 216 || BF.obey + BF.witness !== 216) E.push(`brute force ${JSON.stringify(BF)}`);
});
Object.assign(FILM.speed, { open: 0.03, drivers: 0.02, witness: 0.016, descent: 0.02, fair: 0.014, close: 0.025 });

/* the largest size ≤ size at which s fits in maxW */
function fit(s, maxW, size, fam, w = 700, ls = 0) { while (size > 10 && tw(s, size, fam, w, ls) > maxW) size -= 1; return size; }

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
  descent: 'D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff',
  fair: 'D5/S3/ConceptDynamics/MoralLuck/MaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation'
};

/* ---------- 1 · good will against moral luck ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.5);
  if (u >= phraseAt(S, 0, 'Kant')) badgeQ(S, [[0, 'Kant', 'argued']]);
  /* opening title, decoding in during the lead */
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4), en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 480, { size: fit(DATA.film.title_zh, 1480, 96, F.zh, 900), fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 3), W / 2, 580, { size: fit(en, 1500, 44, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 4, ab: 2 });
  }
  /* Kant: the control principle */
  const ka = at(S, 0, 0.7, 0.3) * out;
  if (ka > 0) {
    const x = 180, y = 250;
    panel(x, y, 720, 470, ka, C.cyan, 'KANT · GROUNDWORK · 1785');
    txt('GOOD WILL', x + 40, y + 110, { size: 44, fam: F.orb, w: 900, c: C.white, a: ka, ls: 3 });
    txt('善良意志', x + 40, y + 160, { size: 30, fam: F.zh, w: 700, c: C.cyan, a: ka });
    txt('good through its willing alone,', x + 40, y + 232, { size: 30, fam: F.disp, w: 600, c: C.white, a: ka * Q(S, 0, 'through its willing alone', 0.6) });
    txt('not through what it brings about', x + 40, y + 276, { size: 30, fam: F.disp, w: 600, c: C.dim, a: ka * Q(S, 0, 'not through what', 0.6) });
    const q = Q(S, 0, 'bring about', 0.6, 0.3);
    txt('verdict = g(control)', x + 40, y + 372, { size: 44, fam: F.math, w: 700, c: C.cyan, a: ka * q });
    txt('CONTROL PRINCIPLE · 控制原则', x + 40, y + 420, { size: 22, fam: F.zh, w: 700, c: C.cyan, a: ka * q, ls: 2 });
  }
  /* Williams and Nagel: the verdict follows luck */
  const na = at(S, 1, 0.7, 0.2) * out;
  if (na > 0) {
    const x = 1010, y = 250;
    panel(x, y, 720, 470, na, C.mag, 'WILLIAMS · NAGEL · 1976');
    txt('MORAL LUCK', x + 40, y + 110, { size: 44, fam: F.orb, w: 900, c: C.white, a: na, ls: 3 });
    txt('道德运气', x + 40, y + 160, { size: 30, fam: F.zh, w: 700, c: C.mag, a: na });
    const q = Q(S, 1, 'our actual verdicts', 0.6);
    txt('same choice, different outcome,', x + 40, y + 232, { size: 30, fam: F.disp, w: 600, c: C.white, a: na * q });
    txt('different verdict', x + 40, y + 276, { size: 30, fam: F.disp, w: 600, c: C.dim, a: na * q });
    const q2 = Q(S, 1, 'follow luck', 0.6);
    txt('verdict = g(control) ?', x + 40, y + 372, { size: 44, fam: F.math, w: 700, c: C.mag, a: na * q2 });
    txt('LUCK ENTERS THE VERDICT · 运气进入评价', x + 40, y + 420, { size: 22, fam: F.zh, w: 700, c: C.mag, a: na * q2, ls: 2 });
  }
};

/* ---------- 2 · three drivers ---------- */
const DRV = [
  { id: 'A', brake: 'SKIPPED', outEn: 'home safe', outZh: '平安到家' },
  { id: 'B', brake: 'SKIPPED', outEn: 'pedestrian hit', outZh: '撞上行人' },
  { id: 'C', brake: 'DONE', outEn: 'home safe', outZh: '平安到家' }
];
const CARD_X = [180, 710, 1240], CW = 470, CY0 = 220, CH = 560;
function car(x, y, col, a) {
  if (a <= 0) return;
  fillBox(x - 44, y - 34, 88, 48, C.bg, a * 0.9);
  box(x - 44, y - 16, 88, 30, col, a, 2, rgba(col, 0.22));
  box(x - 24, y - 34, 44, 18, col, a, 1.6, rgba(col, 0.12));
  dot(x + 46, y - 2, 9, 'w', a * 0.9);
}
function road(x0, y, a) {
  line(x0 + 30, y - 40, x0 + CW - 30, y - 40, C.dim, a * 0.8, 2);
  line(x0 + 30, y + 40, x0 + CW - 30, y + 40, C.dim, a * 0.8, 2);
  dashed(x0 + 40, y, x0 + CW - 40, y, C.dim, a * 0.5, 1.5);
}
SCENES.drivers = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'argued']]);
  const show = [Q(S, 0, 'A and B', 0.5), Q(S, 0, 'A and B', 0.5, 0.2), Q(S, 0, 'C checks', 0.5)];
  const ctrl = [Q(S, 0, 'drive recklessly', 0.5), Q(S, 0, 'drive recklessly', 0.5, 0.15), Q(S, 0, 'with care', 0.5)];
  /* line 1: the drives */
  const drive = [Q(S, 1, 'A gets home', 2.2), Q(S, 1, 'in front of B', 1.0), Q(S, 1, 'C also gets', 2.0)];
  const ped = Q(S, 1, 'A pedestrian steps out', 1.0), hit = Q(S, 1, 'B hits them', 0.4);
  const outA = [clamp((drive[0] - 0.85) / 0.15), hit, clamp((drive[2] - 0.85) / 0.15)];
  const verdict = [Q(S, 2, 'a minor fault for A', 0.5), Q(S, 2, 'severe guilt for B', 0.5), Q(S, 2, 'no blame at all', 0.5)];
  DRV.forEach((d, i) => {
    const a = show[i] * out, x0 = CARD_X[i], cx = x0 + CW / 2;
    if (a <= 0) return;
    panel(x0, CY0, CW, CH, a, ctrlCol(C0[i]), `DRIVER ${d.id} · 司机 ${d.id}`);
    txt('BRAKES · 刹车', x0 + 30, CY0 + 92, { size: 22, fam: F.zh, w: 700, c: C.dim, a });
    chip(x0 + CW - 100, CY0 + 85, 150, 44, d.brake, ctrlCol(C0[i]), a * ctrl[i], 22);
    const cv = CV[C0[i]];
    chip(cx, CY0 + 160, 300, 54, `${cv.toUpperCase()} · ${ZH[cv]}`, ctrlCol(C0[i]), a * ctrl[i], 26, F.zh);
    const ry = CY0 + 300;
    road(x0, ry, a);
    const xs = x0 + 90, xe = i === 1 ? x0 + 250 : x0 + CW - 90;
    car(xs + (xe - xs) * ease(drive[i]), ry + 6, ctrlCol(C0[i]), a);
    if (i === 1) {
      const px = x0 + 330, py = ry - 90 + 90 * eo(ped);
      dot(px, py, 13, 'w', a * clamp(ped * 3));
      if (hit > 0) { ring(px - 30, ry, 16 + 44 * eo(hit), C.mag, a * (1 - hit * 0.6), 3); }
    }
    txt(`${d.outEn} · ${d.outZh}`, cx, CY0 + 410, { size: 26, fam: F.zh, w: 700, align: 'center', c: i === 1 ? C.mag : C.cyan, a: a * outA[i] });
    const v = LV[E0[i]];
    chip(cx, CY0 + 485, 390, 60, `${v.replace(/([a-z])([A-Z])/, '$1 $2').toUpperCase()} · ${ZH[v]}`, verdCol(E0[i]), a * verdict[i], 28, F.zh);
  });
};

/* ---------- 3 · two readouts and the witness ---------- */
const TB = { x: 180, w: 880, cols: [250, 470, 790], head: 300, rows: [400, 490, 580] };
function readoutTable(a, o = {}) {
  if (a <= 0) return;
  const { cols, rows } = TB, x = o.x || TB.x, dx = x - TB.x, show = o.show || [[1, 1, 1], [1, 1, 1]];
  txt('x', cols[0] + dx, TB.head, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('control c(x) · 控制', cols[1] + dx - 60, TB.head, { size: 24, fam: F.zh, w: 700, c: C.cyan, a });
  txt('verdict e(x) · 评价', cols[2] + dx - 60, TB.head, { size: 24, fam: F.zh, w: 700, c: C.cyan, a });
  line(x, TB.head + 30, x + TB.w, TB.head + 30, C.dim, a * 0.7, 1.5);
  XS.forEach((id, i) => {
    const y = rows[i];
    txt(id, cols[0] + dx, y, { size: 38, fam: F.orb, w: 900, align: 'center', c: C.white, a });
    const cv = CV[C0[i]], v = LV[E0[i]], ac = a * show[0][i], av = a * show[1][i];
    txt(cv, cols[1] + dx - 60, y, { size: 30, fam: F.mono, w: 700, c: ctrlCol(C0[i]), a: ac });
    txt(ZH[cv], cols[1] + dx - 60 + tw(cv, 30, F.mono, 700) + 14, y, { size: 22, fam: F.zh, w: 700, c: C.dim, a: ac });
    txt(v, cols[2] + dx - 60, y, { size: 30, fam: F.mono, w: 700, c: verdCol(E0[i]), a: av });
    txt(ZH[v], cols[2] + dx - 60 + tw(v, 30, F.mono, 700) + 14, y, { size: 22, fam: F.zh, w: 700, c: C.dim, a: av });
  });
}
SCENES.witness = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  const ta = clamp(u / 0.5) * out;
  const show = [
    [Q(S, 0, 'reckless, reckless', 0.4), Q(S, 0, 'reckless, careful', 0.4), Q(S, 0, 'careful.', 0.4)],
    [Q(S, 1, 'minor fault', 0.4), Q(S, 1, 'severe guilt', 0.4), Q(S, 1, 'blameless', 0.4)]
  ];
  readoutTable(ta, { show });
  /* line 2: the witness pair */
  const h = Q(S, 2, 'A and B', 0.5) * out;
  if (h > 0) {
    box(TB.x + 10, TB.rows[0] - 50, TB.w - 20, TB.rows[1] - TB.rows[0] + 80, C.now, h, 2.5, rgba(C.now, 0.06));
    const ym = (TB.rows[0] + TB.rows[1]) / 2 + 8;
    txt('=', TB.cols[1] - 60 + tw(CV[0], 30, F.mono, 700) / 2, ym, { size: 36, fam: F.math, w: 700, align: 'center', c: C.now, a: h });
    txt('≠', TB.cols[2] - 60 + tw(LV[1], 30, F.mono, 700) / 2, ym, { size: 36, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 2, 'different verdicts', 0.5) * out });
  }
  const pa = Q(S, 2, 'same control', 0.6) * out;
  if (pa > 0) {
    const x = 1130, y = 250;
    panel(x, y, 590, 380, pa, C.now, 'MORAL LUCK WITNESS · 道德运气见证');
    txt(`c(A) = c(B) = ${CV[C0[0]]}`, x + 30, y + 100, { size: 30, fam: F.math, w: 700, c: C.white, a: pa });
    const pb = Q(S, 2, 'different verdicts', 0.6) * out;
    txt(`e(A) = ${LV[E0[0]]}`, x + 30, y + 170, { size: 30, fam: F.math, w: 700, c: C.white, a: pb });
    txt(`e(B) = ${LV[E0[1]]}`, x + 30, y + 220, { size: 30, fam: F.math, w: 700, c: C.mag, a: pb });
    txt('e(A) ≠ e(B)', x + 30, y + 290, { size: 34, fam: F.math, w: 700, c: C.now, a: pb });
    txt(`witness pairs among ${XS.length} cases: ${WIT0.length} · ${WIT0.map(([i, j]) => `(${XS[i]}, ${XS[j]})`).join(', ')}`, x + 30, y + 345, { size: 20, fam: F.mono, w: 700, c: C.dim, a: pb });
  }
  stamp('LUCK WITNESS', 1425, 760, Q(S, 2, 'moral luck witness', 0.4) * out, C.now, 46, -0.05);
};

/* ---------- 4 · descent: no rule g, and the Lean criterion ---------- */
const GN = { cx: 300, lx: 870, cy: [420, 640], ly: [340, 500, 660] };
SCENES.descent = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean'], [3, 'Checking all', 'computed']]);
  const a = clamp(u / 0.5) * out;
  txt('g : control → verdict', 180, 268, { size: 30, fam: F.math, w: 700, c: C.cyan, a });
  txt('e = g ∘ c ?', 560, 268, { size: 30, fam: F.math, w: 700, c: C.white, a: a * Q(S, 0, 'computes the verdict', 0.5) });
  CV.forEach((v, i) => chip(GN.cx, GN.cy[i], 250, 62, v, ctrlCol(i), a, 28));
  LV.forEach((v, i) => chip(GN.lx, GN.ly[i], 290, 62, v, verdCol(i), a, 28));
  /* C: Careful → Blameless, fine */
  const g0 = Q(S, 0, 'from control alone', 0.6) * out;
  arrow(GN.cx + 130, GN.cy[1], GN.lx - 150, GN.ly[2], C.cyan, g0, 2.5);
  txt('C', (GN.cx + GN.lx) / 2, (GN.cy[1] + GN.ly[2]) / 2 + 36, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: g0 });
  /* A and B pull g(Reckless) two ways */
  const gA = Q(S, 1, 'minor fault for A', 0.6) * out, gB = Q(S, 1, 'severe guilt for B', 0.6) * out;
  const bad = Q(S, 1, 'No such rule exists', 0.4) * out;
  arrow(GN.cx + 130, GN.cy[0] - 8, GN.lx - 150, GN.ly[0], bad > 0.5 ? C.now : C.white, gA, 2.5);
  txt('from A', (GN.cx + GN.lx) / 2, (GN.cy[0] + GN.ly[0]) / 2 - 22, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.white, a: gA });
  arrow(GN.cx + 130, GN.cy[0] + 8, GN.lx - 150, GN.ly[1], bad > 0.5 ? C.now : C.mag, gB, 2.5);
  txt('from B', (GN.cx + GN.lx) / 2, (GN.cy[0] + GN.ly[1]) / 2 + 42, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: gB });
  if (bad > 0) box(GN.cx - 132, GN.cy[0] - 38, 264, 76, C.now, bad, 3);
  txt('g(Reckless) would need two values', 180, 770, { size: 26, fam: F.mono, w: 700, c: C.now, a: bad });
  stamp('NO SUCH RULE', 600, 840, Q(S, 1, 'No such rule exists', 0.4, 0.3) * out, C.mag, 40, -0.05);
  /* line 2: the criterion */
  const pa = at(S, 2, 0.6) * out;
  if (pa > 0) {
    const x = 1130, y = 250;
    panel(x, y, 590, 300, pa, C.cyan, 'DESCENT · 下降判据');
    txt('X finite, nonempty', x + 30, y + 90, { size: 24, fam: F.mono, w: 700, c: C.dim, a: pa * Q(S, 2, 'finite, nonempty', 0.5) });
    txt('ControlPrinciple(c, e)', x + 30, y + 160, { size: 34, fam: F.math, w: 700, c: C.white, a: pa * Q(S, 2, 'the control principle holds', 0.5) });
    txt('⇔ ¬ MoralLuckWitness(c, e)', x + 30, y + 220, { size: 34, fam: F.math, w: 700, c: C.cyan, a: pa * Q(S, 2, 'exactly when', 0.5) });
  }
  leanChip(1130, 610, GID.descent, Q(S, 2, 'Lean proves', 0.5, 0.4) * out);
  /* line 3: brute force on every small table */
  const bf = at(S, 3, 0.6) * out;
  if (bf > 0) {
    const s1 = `|X| = 3, |B| = 2, |L| = 3:  2³ · 3³ = ${BF.tables} tables`;
    txt(s1, 1130, 720, { size: fit(s1, 590, 26, F.math, 700), fam: F.math, w: 700, c: C.white, a: bf });
    const b2 = Q(S, 3, 'gives the same answer', 0.5) * out;
    const s2 = `${BF.obey} obey · ${BF.witness} have a witness · ${BF.agree} / ${BF.tables} agree`;
    txt(s2, 1130, 770, { size: fit(s2, 590, 24, F.mono, 700), fam: F.mono, w: 700, c: C.cyan, a: b2 });
  }
};

/* ---------- 5 · the fair quotient ---------- */
const NODE = { x: [340, 640, 940], y: 420, r: 46 };
SCENES.fair = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean'], [3, 'Reading it as', 'argued']]);
  const a = clamp(u / 0.5) * out;
  /* the three cases */
  XS.forEach((id, i) => {
    const x = NODE.x[i];
    ring(x, NODE.y, NODE.r, C.white, a * 0.9, 2.5);
    txt(id, x, NODE.y + 15, { size: 42, fam: F.orb, w: 900, align: 'center', c: C.white, a });
    txt(CV[C0[i]], x, NODE.y + 90, { size: 20, fam: F.mono, w: 700, align: 'center', c: ctrlCol(C0[i]), a });
    txt(LV[E0[i]], x, NODE.y + 118, { size: 20, fam: F.mono, w: 700, align: 'center', c: verdCol(E0[i]), a });
  });
  /* line 0: join on same verdict or same control */
  const j = Q(S, 0, 'share a control', 0.6) * out;
  const pairs = [[0, 1], [1, 2], [0, 2]];
  const joined = pairs.map(([p, q]) => E0[p] === E0[q] || C0[p] === C0[q]);
  pairs.forEach(([p, q], k) => {
    if (k === 2) return;   /* A–C is drawn as an arc */
    const x1 = NODE.x[p] + NODE.r + 8, x2 = NODE.x[q] - NODE.r - 8;
    if (joined[k]) line(x1, NODE.y, x2, NODE.y, C.mag, j, 4);
    else dashed(x1, NODE.y, x2, NODE.y, C.dim, j * 0.8 * (1 - 0.7 * Q(S, 1, 'C stays alone', 0.6)), 1.5);
  });
  const sameC = Q(S, 0, 'share a control', 0.6) * out;
  txt('same control', (NODE.x[0] + NODE.x[1]) / 2, NODE.y - 22, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: sameC });
  txt('no shared value', (NODE.x[1] + NODE.x[2]) / 2, NODE.y - 22, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: sameC * (1 - Q(S, 1, 'C stays alone', 0.6)) });
  /* line 1: the two classes */
  const h1 = Q(S, 1, 'A and B fall', 0.6) * out, h2 = Q(S, 1, 'C stays alone', 0.6) * out;
  if (h1 > 0) box(NODE.x[0] - 110, NODE.y - 80, NODE.x[1] - NODE.x[0] + 220, 230, C.mag, h1, 2.5, rgba(C.mag, 0.05));
  if (h2 > 0) box(NODE.x[2] - 90, NODE.y - 80, 180, 230, C.cyan, h2, 2.5, rgba(C.cyan, 0.05));
  const fa = XS.filter((_, i) => FAIR0[i] === FAIR0[0]), fc = XS.filter((_, i) => FAIR0[i] === FAIR0[2]);
  txt(`{${fa.join(', ')}} · ${CV[C0[0]]}`, (NODE.x[0] + NODE.x[1]) / 2, NODE.y + 196, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag, a: h1 });
  txt(`{${fc.join(', ')}} · ${CV[C0[2]]}`, NODE.x[2], NODE.y + 196, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: h2 });
  txt(`${NCLASS} classes from ${XS.length} cases`, 180, 668, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 1, 'Two classes are left', 0.5) * out });
  /* right: the relation, pair by pair */
  const ra = at(S, 0, 0.6, 0.2) * out;
  if (ra > 0) {
    const x = 1130, y = 250;
    panel(x, y, 590, 250, ra, C.cyan, 'SAME e OR SAME c · 同评价或同控制');
    pairs.forEach(([p, q], k) => {
      const yy = y + 92 + k * 52, se = E0[p] === E0[q], sc = C0[p] === C0[q];
      const rk = ra * Q(S, 0, 'share a verdict', 0.4, 0.25 * k);
      txt(`${XS[p]}, ${XS[q]}`, x + 30, yy, { size: 26, fam: F.mono, w: 700, c: C.white, a: rk });
      txt(`e ${se ? '=' : '≠'}`, x + 150, yy, { size: 26, fam: F.mono, w: 700, c: se ? C.mag : C.dim, a: rk });
      txt(`c ${sc ? '=' : '≠'}`, x + 280, yy, { size: 26, fam: F.mono, w: 700, c: sc ? C.mag : C.dim, a: rk });
      txt(joined[k] ? 'joined' : '—', x + 420, yy, { size: 26, fam: F.mono, w: 700, c: joined[k] ? C.mag : C.dim, a: rk });
    });
  }
  /* line 2: the Lean theorem */
  const ta = at(S, 2, 0.6) * out;
  if (ta > 0) {
    const x = 1130, y = 530;
    panel(x, y, 590, 230, ta, C.lean, 'FAIR QUOTIENT · 公正商');
    txt('fair = h ∘ e  and  fair = r ∘ c', x + 30, y + 84, { size: 28, fam: F.math, w: 700, c: C.white, a: ta * Q(S, 2, 'this quotient', 0.5) });
    txt(`r(${CV[0]}) = {${fa.join(', ')}} · r(${CV[1]}) = {${fc.join(', ')}}`, x + 30, y + 124, { size: 20, fam: F.mono, w: 700, c: C.dim, a: ta * Q(S, 2, 'this quotient', 0.5) });
    txt("k = h′ ∘ e,  k = r′ ∘ c  ⇒  k = f ∘ fair", x + 30, y + 186, { size: 26, fam: F.math, w: 700, c: C.lean, a: ta * Q(S, 2, 'the finest coarsening', 0.5) });
  }
  leanChip(180, 850, GID.fair, Q(S, 2, 'Lean proves', 0.5, 0.4) * out);
  /* line 3: the Kantian reading is ours */
  const ma = Q(S, 3, 'Reading it as', 0.6) * out;
  txt('MODEL · blame the reckless will, not the outcome', 180, 736, { size: 26, fam: F.mono, w: 700, c: C.argued, a: ma });
  txt('模型诠释 · 追究鲁莽意愿本身，而非结果', 180, 776, { size: 24, fam: F.zh, w: 700, c: C.argued, a: ma });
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
  closeCard(S, '第六章 · CHAPTER 6');
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const si = 4, t = TL.scenes[si].start + 2;
  background(t, TL.scenes[si], si, 6);
  readoutTable(1, { x: 120 });
  box(130, TB.rows[0] - 50, TB.w - 20, TB.rows[1] - TB.rows[0] + 80, C.mag, 0.9, 2.5, rgba(C.mag, 0.05));
  const fa = XS.filter((_, i) => FAIR0[i] === FAIR0[0]), fc = XS.filter((_, i) => FAIR0[i] === FAIR0[2]);
  txt(`fair classes: {${fa.join(', ')}} · {${fc.join(', ')}}`, 130, 690, { size: 30, fam: F.mono, w: 700, c: C.white });
  txt(`witness (A, B) · ${NCLASS} fair classes · computed`, 130, 740, { size: 24, fam: F.mono, w: 700, c: C.cyan });
  const tz = DATA.film.title_zh.split('：'), te = DATA.film.title.split(': ');
  txt(tz[0], 1400, 330, { size: 88, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(tz[1] || '', 1400, 420, { size: 52, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 2 });
  txt(te[0].toUpperCase(), 1400, 510, { size: fit(te[0].toUpperCase(), 640, 46, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt((te[1] || '').toUpperCase(), 1400, 560, { size: fit((te[1] || '').toUpperCase(), 640, 30, F.orb, 900, 3), fam: F.orb, w: 900, align: 'center', c: C.cyan, ls: 3 });
  txt('ControlPrinciple ⇔ ¬ Witness', 1400, 650, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, ab: 2 });
  txt('the fair quotient is the finest that obeys it', 1400, 700, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1400, 800, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt('《形式化西方哲学》· 第六章', 1400, 850, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1560, si, TL.scenes[si]);
  post(3);
};
