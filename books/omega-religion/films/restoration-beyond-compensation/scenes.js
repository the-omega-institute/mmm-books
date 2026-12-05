/* Film · Restoration Beyond Compensation · 复原不止于补偿 (book omega-religion, chapter 6).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes (D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.lean,
   …/Restoration/TargetRecoveryCriterion.lean, …/Interpretation/FixedPointMultiplicity.lean), on the worked example
   ex-relig-ch06-job-restoration-and-doctrinal-fixed-points:
     X = Bool, identity = id, value = fun _ ↦ () : Bool → Unit, harm = Bool.not,
     plan A: repair = id (the countermodel of the Lean theorem), plan B: repair = Bool.not;
     defectRelation(value, identity) = { (x, y) | value x = value y ∧ identity x ≠ identity y };
     Φ(S) = S ∩ {false} on the four subsets of Bool, and the four operators of the Lean spectrum on Set Unit.
   On load, FILM.init recomputes every number on screen and reports any disagreement as a page error.
   Lean-verified (film.json "lean"): identity_restoration_implies_compensation_with_converse_countermodel,
   target_recovery_criterion, fixed_point_multiplicity_and_actuality_gap. The theological reading (theodicy,
   compensation, new creation, doctrine and actuality) is argued (MODEL), not proved. */
'use strict';

const RB = (() => {
  const X = [false, true];
  const identity = x => x, value = () => '()', harm = x => !x;
  const PLANS = [{ id: 'A', repairName: 'id', repair: x => x }, { id: 'B', repairName: '¬', repair: x => !x }];
  PLANS.forEach(p => {
    p.rows = X.map(x => {
      const y = p.repair(harm(x));
      return { x, h: harm(x), y, comp: value(y) === value(x), rest: identity(y) === identity(x) };
    });
    p.comp = p.rows.filter(r => r.comp).length;
    p.rest = p.rows.filter(r => r.rest).length;
  });
  /* every repair map Bool → Bool, written as [r(false), r(true)] */
  const REPAIRS = [[false, false], [true, true], [false, true], [true, false]].map(t => x => t[x ? 1 : 0]);   // all 2² maps
  const compensating = REPAIRS.filter(r => X.every(x => value(r(harm(x))) === value(x))).length;
  const restoring = REPAIRS.filter(r => X.every(x => identity(r(harm(x))) === identity(x))).length;
  const forward = REPAIRS.every(r => !X.every(x => identity(r(harm(x))) === identity(x)) || X.every(x => value(r(harm(x))) === value(x)));
  /* value factors through identity: value = (fun _ ↦ ()) ∘ identity */
  const refines = X.every(x => value(x) === (() => '()')(identity(x)));
  /* the defect relation of the ledger against identity */
  const pairs = [];
  X.forEach((x, i) => X.forEach((y, j) => pairs.push({ i, j, x, y, same: value(x) === value(y), differ: identity(x) !== identity(y) })));
  pairs.forEach(p => { p.defect = p.same && p.differ; });
  const merged = pairs.filter(p => p.same).length, defect = pairs.filter(p => p.defect);
  /* maps recover : Unit → Bool (one per value of the single point) with identity = recover ∘ value */
  const RECOVERS = [false, true];
  const recovering = RECOVERS.filter(c => X.every(x => identity(x) === c)).length;
  /* Φ(S) = S ∩ {false} on the subsets of Bool, a subset as [has false, has true] */
  const SUBS = [[0, 0], [1, 0], [0, 1], [1, 1]];
  const phi = s => [s[0], 0];
  const same = (s, t) => s[0] === t[0] && s[1] === t[1];
  const fixed = SUBS.filter(s => same(phi(s), s));
  const sName = s => (s[0] && s[1] ? '{false, true}' : s[0] ? '{false}' : s[1] ? '{true}' : '∅');
  /* the spectrum on Set Unit, a subset as [has ()] */
  const U = [[0], [1]];
  const fixU = f => U.filter(s => f(s)[0] === s[0]).length;
  const SPECTRUM = [
    { k: 'none', op: 'Set Unit,  S ↦ Sᶜ', n: fixU(s => [1 - s[0]]), of: U.length },
    { k: 'one', op: 'Set Unit,  S ↦ ∅', n: fixU(() => [0]), of: U.length },
    { k: 'many', op: 'Set Bool,  S ↦ S ∩ {false}', n: fixed.length, of: SUBS.length },
    { k: 'all', op: 'Set Unit,  S ↦ S ∪ ∅', n: fixU(s => [s[0]]), of: U.length }
  ];
  /* actuality gap on Set Unit: actual = {univ}; the fixed points of S ↦ ∅ all lie outside it */
  const gap = U.filter(s => s[0] === 0).every(s => s[0] !== 1);
  return { X, identity, value, harm, PLANS, compensating, restoring, forward, refines, pairs, merged, defect, RECOVERS, recovering, SUBS, phi, fixed, sName, SPECTRUM, gap };
})();
const bn = x => (x ? 'true' : 'false');

FILM.init.push(() => {
  const E = window.FILM_ERRORS, ok = (c, m) => { if (!c) E.push('restoration-beyond-compensation: ' + m); };
  const [A, B] = RB.PLANS;
  ok(A.comp === 2 && A.rest === 0, `plan A ${A.comp} ${A.rest}`);
  ok(B.comp === 2 && B.rest === 2, `plan B ${B.comp} ${B.rest}`);
  ok(RB.X.every(x => RB.harm(x) !== x && RB.harm(RB.harm(x)) === x), 'the harm is not a swap');
  ok(RB.refines, 'value does not factor through identity');
  ok(RB.compensating === 4 && RB.restoring === 1 && RB.forward, `repairs ${RB.compensating} ${RB.restoring} ${RB.forward}`);
  ok(RB.merged === 4 && RB.defect.length === 2 && RB.defect.every(p => p.x !== p.y), `defect ${RB.merged} ${RB.defect.length}`);
  ok(RB.RECOVERS.length === 2 && RB.recovering === 0, 'recovering maps');
  ok(RB.fixed.length === 2 && RB.fixed.some(s => RB.sName(s) === '∅') && RB.fixed.some(s => RB.sName(s) === '{false}'), 'fixed points of Φ');
  ok(RB.SPECTRUM.map(r => r.n).join() === '0,1,2,2' && RB.SPECTRUM[3].n === RB.SPECTRUM[3].of, 'the fixed-point spectrum');
  ok(RB.gap, 'the actuality gap');
});
Object.assign(FILM.speed, { open: 0.03, harm: 0.015, plans: 0.015, defect: 0.02, fixed: 0.02, reading: 0.012, close: 0.025 });

/* ---------- shared drawing ---------- */
function leanChip(x, y, gid, a, size = 26) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  const label = r.label || r.name, short = r.short;
  const ns = label.endsWith('.' + short) ? label.slice(0, label.length - short.length - 1) : '';
  txt(ns ? short : label, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  if (ns) txt(ns, x + wh + 14, y + 26, { size: 15, fam: F.mono, c: C.lean, a: a * 0.65 });
}
function fade(S, k = 0.5) { return clamp(S.u / k) * clamp((S.d - S.u) / 0.5); }
function node(x, y, label, a, o = {}) {
  if (a <= 0.003) return;
  const w = o.w || 150, h = o.h || 96, col = o.col || C.cyan;
  box(x - w / 2, y - h / 2, w, h, col, a, o.lw || 2, o.fill || 'rgba(4,10,24,0.7)');
  txt(label, x, y + (o.size || 40) * 0.36, { size: o.size || 40, fam: F.mono, w: 700, align: 'center', c: o.tc || C.white, a });
}
function mark(ok, x, y, a, size = 30) {
  txt(ok ? '✓' : '✗', x, y, { size, fam: F.math, w: 700, align: 'center', c: ok ? C.cyan : C.mag, a });
}
function closeCard(S, o = {}) {
  const from = o.from || 0, a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cy = o.y || 300, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: cy - 30, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, cy - 70, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, cy + 20, { size: 72, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, cy + 80, { size: 30, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, cy + 150, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(`${f.title_zh} · ${o.chapter || ''}`, cx, cy + 192, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  const y = leanList(cx, cy + 270, p3, { align: 'center', size: o.leanSize || 20, gap: 42 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 12, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
function quoteCard(x, y, w, h, a, who, src, zh, en) {
  if (a <= 0) return;
  panel(x, y, w, h, a, C.argued, who);
  txt(src, x + 24, y + 70, { size: 18, fam: F.mono, c: C.dim, a });
  zh.forEach((s, i) => txt(s, x + 24, y + 130 + i * 48, { size: 30, fam: F.zh, w: 700, c: C.white, a }));
  en.forEach((s, i) => txt(s, x + 24, y + 130 + zh.length * 48 + 22 + i * 32, { size: 23, fam: F.disp, c: C.white, a: a * 0.85 }));
}
/* the two persons, the ledger point and the swap */
function persons(a, o = {}) {
  if (a <= 0.003) return;
  const px = o.x || 300, yF = o.yF || 340, yT = o.yT || 600;
  node(px, yF, 'false', a, { w: 190, h: 84, size: 32 });
  node(px, yT, 'true', a, { w: 190, h: 84, size: 32 });
  const la = a * (o.ledger || 0);
  if (la > 0.003) {
    const lx = o.lx || 760, ly = (yF + yT) / 2;
    arrow(px + 100, yF + 10, lx - 80, ly - 14, C.now, la, 2.4);
    arrow(px + 100, yT - 10, lx - 80, ly + 14, C.now, la, 2.4);
    node(lx, ly, '()', la, { w: 140, h: 84, size: 34, col: C.now, tc: C.now, fill: rgba(C.now, 0.1) });
    txt('value', lx, ly - 64, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: la });
    txt('one point for both', lx, ly + 82, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: la });
  }
  const ha = a * (o.harm || 0);
  if (ha > 0.003) {
    arrow(px - 40, yF + 46, px - 40, yT - 48, C.mag, ha, 2.6);
    arrow(px + 40, yT - 46, px + 40, yF + 48, C.mag, ha, 2.6);
    txt('harm = ¬', px - 70, (yF + yT) / 2 + 8, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.mag, a: ha });
  }
}

/* ---------- 1 · title and the question of theodicy ---------- */
const OPEN_CARDS = [
  ['HEBREW BIBLE', 'Job 42:10', ['耶和华赐给约伯的，', '比他从前所有的加倍。'], ['The LORD gave Job twice', 'as much as he had before.'], 'the end of Job'],
  ['DOSTOEVSKY', 'The Brothers Karamazov, Book V, ch. 4', ['我只是恭恭敬敬地', '把入场券还给他。'], ['I most respectfully', 'return Him the ticket.'], 'Ivan Karamazov'],
  ['NEW TESTAMENT', 'Revelation 21:5', ['看哪，我将一切都更新了。'], ['Behold, I make all things new.'], 'Revelation promises']
];
SCENES.open = S => {
  const u = S.u, L1 = lineAt(S, 1);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L1.s + 0.3) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 116, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 48, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  }
  const out = clamp((S.d - u) / 0.5);
  badge(at(S, 1, 0.5) * out, 'argued');
  OPEN_CARDS.forEach(([who, src, zh, en, cue], k) => {
    quoteCard(140 + k * 545, 210, 510, 330, Q(S, 1, cue, 0.6) * out * (1 - 0.35 * at(S, 2, 0.8)), who, src, zh, en);
  });
  const qa = at(S, 2, 0.7) * out;
  if (qa > 0) {
    panel(240, 590, 1440, 200, qa, C.cyan, 'THE QUESTION · 本章的问题');
    txt('compensation   ⇒ ?   restoration', W / 2, 690, { size: 46, fam: F.math, w: 700, align: 'center', c: C.white, a: qa, ab: 1 });
    txt('compensation : value ∘ repair ∘ harm = value   ·   restoration : identity ∘ repair ∘ harm = identity', W / 2, 748, { size: 20, fam: F.mono, align: 'center', c: C.cyan, a: Q(S, 2, 'an equal value', 0.6) * out });
  }
};

/* ---------- 2 · two persons, one ledger, a swap ---------- */
SCENES.harm = S => {
  const a = fade(S);
  badge(a, 'computed');
  persons(a, { ledger: Q(S, 1, 'the ledger of value', 0.7), harm: Q(S, 2, 'The harm swaps them', 0.7) });
  txt('two persons', 300, 250, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  const px = 1000, py = 200, pa = a * at(S, 0, 0.6, 0.4);
  panel(px, py, 740, 560, pa, C.cyan, 'READOUTS · 读出');
  const cols = [['x', px + 60, C.white, pa], ['identity(x)', px + 250, C.cyan, pa * Q(S, 1, 'Identity reads', 0.5)],
    ['value(x)', px + 450, C.now, pa * Q(S, 1, 'the ledger of value', 0.5)], ['harm(x)', px + 630, C.mag, pa * Q(S, 2, 'The harm swaps them', 0.5)]];
  cols.forEach(([h, x, c, ca]) => txt(h, x, py + 100, { size: 20, fam: F.mono, w: 700, align: 'center', c, a: ca }));
  line(px + 30, py + 122, px + 710, py + 122, C.dim, pa, 1.2);
  RB.X.forEach((x, r) => {
    const y = py + 175 + r * 60;
    txt(bn(x), px + 60, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: pa });
    txt(bn(RB.identity(x)), px + 250, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: cols[1][3] });
    txt(RB.value(x), px + 450, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: cols[2][3] });
    txt(bn(RB.harm(x)), px + 630, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag, a: cols[3][3] });
  });
  const ra = pa * Q(S, 1, 'one single point', 0.6);
  txt('value = (fun _ ↦ ()) ∘ identity', px + 40, py + 330, { size: 24, fam: F.math, w: 700, c: C.now, a: ra });
  txt(`value(false) = ${RB.value(false)} = value(true)`, px + 40, py + 375, { size: 22, fam: F.mono, c: C.now, a: ra * 0.9 });
  const ha = pa * Q(S, 2, 'each state goes to the other', 0.6);
  txt(`harm(x) ≠ x for ${RB.X.filter(x => RB.harm(x) !== x).length} of 2 states`, px + 40, py + 450, { size: 22, fam: F.mono, w: 700, c: C.mag, a: ha });
  txt('harm ∘ harm = id', px + 40, py + 492, { size: 22, fam: F.mono, c: C.mag, a: ha * 0.85 });
};

/* ---------- 3 · two repairs: compensation against restoration ---------- */
const PX = { x: 230, h: 420, ra: 650, va: 830, ia: 980, rb: 1240, vb: 1420, ib: 1570 };
SCENES.plans = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const [A, B] = RB.PLANS, y0 = 230;
  const aA = a * Q(S, 0, 'Plan A', 0.5), aB = a * Q(S, 0, 'plan B undoes it', 0.5);
  txt('PLAN A · repair = id', (PX.ra + PX.ia) / 2, y0, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: aA, ls: 2 });
  txt('PLAN B · repair = ¬', (PX.rb + PX.ib) / 2, y0, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: aB, ls: 2 });
  dashed(1110, y0 - 30, 1110, y0 + 330, C.dim, a * 0.7, 1.4);
  const H = [['x', PX.x, a], ['harm(x)', PX.h, a], ['repair(harm x)', PX.ra, aA], ['value', PX.va, aA], ['identity', PX.ia, aA],
    ['repair(harm x)', PX.rb, aB], ['value', PX.vb, aB], ['identity', PX.ib, aB]];
  H.forEach(([h, x, ha]) => txt(h, x, y0 + 60, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ha }));
  line(150, y0 + 82, 1660, y0 + 82, C.dim, a, 1.2);
  const ca = k => a * Q(S, 1, 'the ledger balances', 0.4, 0.2 * k), ia = k => a * Q(S, 1, 'identity comes back', 0.4, 0.2 * k);
  RB.X.forEach((x, r) => {
    const y = y0 + 150 + r * 86, ra = A.rows[r], rb = B.rows[r];
    txt(bn(x), PX.x, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a });
    txt(bn(ra.h), PX.h, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag, a });
    txt(bn(ra.y), PX.ra, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: aA });
    txt(bn(rb.y), PX.rb, y, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: aB });
    mark(ra.comp, PX.va, y + 2, ca(r)); mark(rb.comp, PX.vb, y + 2, ca(r + 2));
    mark(ra.rest, PX.ia, y + 2, ia(r)); mark(rb.rest, PX.ib, y + 2, ia(r + 2));
  });
  box(PX.ia - 70, y0 + 100, 140, 200, C.mag, a * Q(S, 1, 'only under plan B', 0.6), 2);
  const sa = a * Q(S, 1, 'only under plan B', 0.6, 0.4);
  txt(`compensation ${A.comp}/2  ·  restoration ${A.rest}/2`, (PX.ra + PX.ia) / 2, y0 + 345, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.now, a: sa });
  txt(`compensation ${B.comp}/2  ·  restoration ${B.rest}/2`, (PX.rb + PX.ib) / 2, y0 + 345, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.now, a: sa });
  txt(`repair maps Bool → Bool : 4  ·  compensating : ${RB.compensating}  ·  restoring : ${RB.restoring}  (repair = ¬)`, 200, y0 + 395, { size: 20, fam: F.mono, c: C.cyan, a: sa * 0.9 });
  const la = a * Q(S, 2, 'Lean proves', 0.6);
  leanChip(200, 690, 'D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel', la, 24);
  txt('Refines value identity  ∧  ∀x, identity(repair(harm x)) = identity x   ⇒   ∀x, value(repair(harm x)) = value x', 200, 770, { size: 19, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, 'restoring identity restores value', 0.6) });
  txt('converse fails on Bool:  identity = id,  value = fun _ ↦ (),  harm = not,  repair = id   (plan A)', 200, 806, { size: 19, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, 'plan A is a countermodel', 0.6) });
};

/* ---------- 4 · the defect relation of the ledger ---------- */
SCENES.defect = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const MX = 330, MY = 300, CW = 190, CH = 120;
  RB.X.forEach((x, k) => {
    txt(`x = ${bn(x)}`, MX - 24, MY + k * CH + CH / 2 + 8, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.cyan, a });
    txt(`y = ${bn(x)}`, MX + k * CW + CW / 2, MY - 24, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  });
  RB.pairs.forEach((p, n) => {
    const x = MX + p.j * CW, y = MY + p.i * CH;
    const pa = a * Q(S, 0, 'List the ordered pairs', 0.4, 0.15 * n), da = a * Q(S, 1, 'Two of them differ', 0.5, 0.1 * n);
    box(x + 5, y + 5, CW - 10, CH - 10, p.defect ? C.mag : C.dim, pa * (p.defect ? 0.5 + 0.5 * da : 0.6), p.defect ? 1.4 + 1.4 * da : 1.2, p.defect && da > 0 ? rgba(C.mag, 0.16 * da) : 'rgba(4,10,24,0.55)');
    txt('value  () = ()', x + CW / 2, y + 40, { size: 17, fam: F.mono, align: 'center', c: C.now, a: pa });
    txt(p.differ ? 'identity ≠' : 'identity =', x + CW / 2, y + 86, { size: 22, fam: F.mono, w: 700, align: 'center', c: p.differ ? C.mag : C.dim, a: da });
  });
  const ra = a * Q(S, 1, 'the defect relation is nonempty', 0.6);
  txt('defectRelation(value, identity)', MX - 160, MY + 2 * CH + 70, { size: 22, fam: F.mono, w: 700, c: C.now, a: ra });
  txt(`= { ${RB.defect.map(p => `(${bn(p.x)}, ${bn(p.y)})`).join(', ')} }`, MX - 160, MY + 2 * CH + 112, { size: 24, fam: F.math, w: 700, c: C.mag, a: ra });
  const rx = 820;
  txt(`ordered pairs merged by value :  ${RB.merged} of ${RB.pairs.length}`, rx, 300, { size: 22, fam: F.mono, w: 700, c: C.now, a: a * Q(S, 0, 'it merges', 0.5) });
  txt(`of these, identity differs :  ${RB.defect.length}`, rx, 345, { size: 22, fam: F.mono, w: 700, c: C.mag, a: a * Q(S, 1, 'Two of them differ', 0.5) });
  const ma = a * Q(S, 1, 'neither map', 0.6);
  txt(`maps recover : Unit → Bool :  ${RB.RECOVERS.length}`, rx, 410, { size: 22, fam: F.mono, w: 700, c: C.white, a: ma });
  txt(`with identity = recover ∘ value :  ${RB.recovering}`, rx, 455, { size: 22, fam: F.mono, w: 700, c: C.mag, a: ma });
  const la = a * Q(S, 2, 'Lean proves', 0.6);
  leanChip(rx, 570, 'D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion', la);
  txt('for nonempty X:', rx, 640, { size: 17, fam: F.mono, c: C.lean, a: la * 0.8 });
  const sa = a * Q(S, 2, 'exactly when', 0.6);
  txt('(∃ recover, target = recover ∘ process)  ↔  defectRelation(process, target) = ∅', rx, 680, { size: 18, fam: F.mono, w: 700, c: C.lean, a: sa });
  txt('(¬∃ recover, target = recover ∘ process)  ↔  defectRelation(process, target).Nonempty', rx, 716, { size: 18, fam: F.mono, w: 700, c: C.lean, a: sa * Q(S, 2, 'is empty', 0.6) });
};

/* ---------- 5 · interpretation: fixed points and actuality ---------- */
SCENES.fixed = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const x0 = 170, y0 = 250, c1 = 300, c2 = 580, c3 = 810;
  const ta = a * Q(S, 0, 'let an operator keep only false', 0.5);
  txt('S ⊆ {false, true}', c1, y0, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  txt('Φ(S) = S ∩ {false}', c2, y0, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta });
  txt('Φ(S) = S ?', c3, y0, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta });
  line(x0, y0 + 24, 900, y0 + 24, C.dim, a, 1.2);
  RB.SUBS.forEach((s, r) => {
    const y = y0 + 80 + r * 74, isFix = RB.fixed.includes(s);
    const fa = a * Q(S, 1, 'Two subsets stay fixed', 0.5, 0.15 * r);
    if (isFix) box(x0 + 10, y - 44, 720, 66, C.now, fa, 2, rgba(C.now, 0.08 * fa));
    txt(RB.sName(s), c1, y, { size: 28, fam: F.math, w: 700, align: 'center', c: C.white, a: a * Q(S, 0, 'the four subsets', 0.4, 0.15 * r) });
    txt(RB.sName(RB.phi(s)), c2, y, { size: 28, fam: F.math, w: 700, align: 'center', c: isFix ? C.now : C.white, a: ta * Q(S, 0, 'keep only false', 0.4, 0.2 * r) });
    mark(isFix, c3, y, fa, 30);
  });
  const ea = a * Q(S, 1, 'a stable reading exists', 0.6);
  txt(`fixed points : ${RB.fixed.length}  —  ${RB.fixed.map(RB.sName).join('  and  ')}`, x0 + 10, y0 + 400, { size: 22, fam: F.mono, w: 700, c: C.now, a: ea });
  txt('exists  ✓      unique  ✗', x0 + 10, y0 + 444, { size: 22, fam: F.mono, w: 700, c: C.white, a: a * Q(S, 1, 'it is not unique', 0.6) });
  /* the Lean spectrum and the actuality gap */
  const px = 1000, py = 200, pa = a * Q(S, 2, 'Lean proves', 0.6);
  panel(px, py, 740, 460, pa, C.lean, 'FIXED-POINT SPECTRUM · 不动点谱系');
  RB.SPECTRUM.forEach((r, k) => {
    const y = py + 100 + k * 50, ra = pa * Q(S, 2, r.k === 'none' ? 'may be none' : r.k === 'one' ? 'none, one' : r.k === 'many' ? 'many' : 'or all', 0.4);
    txt(r.k, px + 36, y, { size: 22, fam: F.mono, w: 700, c: r.k === 'many' ? C.now : C.lean, a: ra });
    txt(r.op, px + 140, y, { size: 21, fam: F.mono, c: C.lean, a: ra });
    txt(`${r.n} of ${r.of}`, px + 700, y, { size: 21, fam: F.mono, w: 700, align: 'right', c: C.lean, a: ra });
  });
  const ga = pa * Q(S, 2, 'even a unique one', 0.6);
  txt('ACTUALITY GAP', px + 36, py + 330, { size: 18, fam: F.mono, w: 700, c: C.lean, a: ga, ls: 3 });
  txt('Set Unit:  actual = {univ} ≠ ∅,  S ↦ ∅ fixes only ∅', px + 36, py + 372, { size: 20, fam: F.mono, w: 700, c: C.lean, a: ga });
  txt('∅ ∉ actual :  the unique fixed point misses actuality', px + 36, py + 410, { size: 20, fam: F.mono, w: 700, c: C.lean, a: ga * Q(S, 2, 'can miss', 0.5) });
  leanChip(px + 10, 730, 'D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap', pa, 24);
};

/* ---------- 6 · the reading (MODEL) ---------- */
const READING = [
  ['identity', 'the person as such', '具体的人本身', 'a theodicy'],
  ['value', 'a ledger of utility', '功利账本', 'balances the ledger'],
  ['plan A', 'a ledger balanced by substitutes', '以替代品配平的账本', 'offers compensation'],
  ['plan B', 'the one who was lost, brought back', '失去的那一位被带回', 'asks for restoration'],
  ['fixed point ∉ actual', 'consistency is not actuality', '自洽不等于实在', "a doctrine's inner consistency"]
];
SCENES.reading = S => {
  const a = fade(S);
  badge(a, 'argued');
  const px = 160, py = 200;
  panel(px, py, 1580, 440, a, C.argued, 'MODEL · 诠释，不是定理');
  READING.forEach(([m, en, zh, cue], k) => {
    const y = py + 96 + k * 70, ra = a * Q(S, k < 4 ? 0 : 1, cue, 0.6);
    txt(m, px + 40, y, { size: 26, fam: F.math, w: 700, c: C.argued, a: ra });
    txt('→', px + 420, y, { size: 26, fam: F.math, w: 700, c: C.argued, a: ra });
    txt(en, px + 490, y, { size: 26, fam: F.disp, w: 600, c: C.white, a: ra });
    txt(zh, px + 1120, y, { size: 26, fam: F.zh, w: 700, c: C.white, a: ra * 0.9 });
  });
  const na = a * at(S, 2, 0.6);
  txt('an interpretation, not a theorem  ·  it never replaces real care for those who suffer', W / 2, 712, { size: 24, fam: F.disp, w: 600, align: 'center', c: C.argued, a: na });
  txt('这是诠释，不是定理；它绝不替代对受苦者的真实关怀', W / 2, 760, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.argued, a: na * 0.9 });
};

/* ---------- 7 · closing card ---------- */
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { from: 0.1, y: 300, chapter: '第六章 · CHAPTER 6', leanSize: 18 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 60.0;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.28, cx: 1180, cy: 430, camZ: 7, lw: 1.4, dots: false });
  persons(1, { x: 300, yF: 330, yT: 590, lx: 640, ledger: 1, harm: 1 });
  txt('compensation 2/2 · restoration 0/2', 400, 760, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now });
  txt(DATA.film.title_zh, 1220, 340, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1220, 430, { size: 36, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 3 });
  txt('value restored  ⇏  identity restored', 1220, 550, { size: 44, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1220, 640, 1, { align: 'center', size: 13, gap: 36 });
  txt(`${DATA.book.code} · FILM`, 1220, 840, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1220, 892, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1800, 2, TL.scenes[2]);
  post(2);
};
