/* Film · The Only Opposite · 唯一的对立 (book omega-xuanxue, chapter 1).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes:
     AtomicNegation X: a map neg with  y ≠ x ⇔ y = neg x  for all x, y
       (D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.lean);
     PropFlip J P: P (J x) ⇔ ¬ P x;  OrbitTransversal J S: J x ∈ S ⇔ x ∉ S;  xorObservable P Q x = Xor (P x) (Q x)
       (…/InvolutionLogic/BooleanInvolutionObservables.lean, …/InvolutionTransversal.lean).
   The worked example is the chapter's: the four images F₂² = {00, 01, 10, 11} with J(x) = x ⊕ 11, the readings
   P₁ = "line 1 is yang", P₂ = "line 2 is yang". On load, FILM.init brute-forces the axiom over every map of a set
   with 1 … 4 points, all 16 subsets of F₂² for the transversal law, and the flip / invariance of P₁, P₂, P₁ ⊕ P₂;
   any disagreement with the numbers drawn below is a page error, which stops the render. The traditional names
   (太阴, 少阳, …) are the book's MODEL reading and are drawn in the argued colour. */
'use strict';

const OO = (() => {
  /* every map f : n → n, as arrays */
  function maps(n) {
    const out = [], f = new Array(n).fill(0);
    const rec = i => { if (i === n) { out.push(f.slice()); return; } for (let v = 0; v < n; v++) { f[i] = v; rec(i + 1); } };
    rec(0);
    return out;
  }
  const axiom = f => f.every((fx, x) => f.every((_, y) => (y !== x) === (y === fx)));
  const fixedPoints = f => f.map((fx, x) => (fx === x ? x : -1)).filter(x => x >= 0);
  const others = (n, x) => [...Array(n).keys()].filter(y => y !== x);
  /* the four images: [x1, x2], x1 the bottom line */
  const STATES = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const key = s => s.join('');
  const J = s => s.map(b => 1 - b);
  const P1 = s => s[0] === 1, P2 = s => s[1] === 1, XOR = s => P1(s) !== P2(s);
  const isFlip = P => STATES.every(s => P(J(s)) === !P(s));
  const isInvariant = P => STATES.every(s => P(J(s)) === P(s));
  const transversal = set => STATES.every(s => set.has(key(J(s))) === !set.has(key(s)));
  const subsets = [];
  for (let m = 0; m < 16; m++) subsets.push(STATES.filter((_, i) => (m >> i) & 1).map(key));
  const transversals = subsets.filter(sub => transversal(new Set(sub)));
  const orbits = [];
  STATES.forEach(s => { if (!orbits.some(o => o.includes(key(s)))) orbits.push([key(s), key(J(s))]); });
  return { maps, axiom, fixedPoints, others, STATES, key, J, P1, P2, XOR, isFlip, isInvariant, subsets, transversals, orbits };
})();

/* the four maps of {0, 1}, in the order the table shows them */
const MAPS2 = [['const 0', [0, 0]], ['const 1', [1, 1]], ['id', [0, 1]], ['flip', [1, 0]]];
const COUNTS = [1, 2, 3, 4].map(n => { const all = OO.maps(n); return { n, total: all.length, ok: all.filter(OO.axiom).length }; });
const ORDER = ['00', '11', '01', '10'];  // grouped by orbit, as the table and the cards show them
const NAME = { '00': '太阴', '01': '少阳', '10': '少阴', '11': '太阳' };  // the chapter's labels (MODEL)
const bits = k => k.split('').map(Number);

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (COUNTS.map(c => c.ok).join() !== '0,1,0,0') E.push(`axiom count changed: ${COUNTS.map(c => c.ok)}`);
  if (COUNTS.map(c => c.total).join() !== '1,4,27,256') E.push('map count changed');
  if (OO.others(3, 0).join() !== '1,2') E.push('complement of 0 in {0,1,2} changed');
  const ok2 = MAPS2.filter(([, f]) => OO.axiom(f)).map(([n]) => n);
  if (ok2.join() !== 'flip') E.push(`two-point maps: ${ok2}`);
  if (OO.transversals.length !== 4) E.push(`transversals: ${OO.transversals.length}`);
  const want = ['10,11', '01,11', '00,01', '00,10'].map(s => s.split(',').sort().join()).sort().join('|');
  if (OO.transversals.map(t => t.slice().sort().join()).sort().join('|') !== want) E.push('transversal list changed');
  if (!OO.isFlip(OO.P1) || !OO.isFlip(OO.P2) || !OO.isInvariant(OO.XOR) || OO.isFlip(OO.XOR)) E.push('flip / invariance changed');
  if (OO.orbits.map(o => o.join()).join('|') !== '00,11|01,10') E.push(`orbits: ${OO.orbits.map(o => o.join())}`);
  ['const 0', 'const 1', 'id', 'flip'].forEach(n => { if (!MAPS2.find(m => m[0] === n)) E.push('map table'); });
  for (const gid of Object.values(GID)) { const r = leanCite(gid); if (!r || r.kind !== 'theorem') E.push(`film.json does not cite the theorem ${gid}`); }
});
Object.assign(FILM.speed, { open: 0.02, axiom: 0.016, bool: 0.016, four: 0.018, xor: 0.02, model: 0.012, close: 0.025 });

/* ---------- helpers ---------- */
const GID = {
  inv: 'D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.involutive',
  bool: 'D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.nonempty_iff_equiv_bool',
  flip: 'D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.propFlip_iff_orbitTransversal',
  xor: 'D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips'
};
const fit = (s, size, fam, w, maxW, ls = 0) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
/* one Lean citation by its whole GID: the LEAN ✓ block and the short name, the label (Lean name or GID) beneath */
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0.003) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', size = o.size || 26, maxW = o.maxW || 760;
  const wh = tw(head, 18, F.mono, 700, 1) + 20, wn = tw(r.short, size, F.mono, 700);
  const ls = fit(r.label, 15, F.mono, 400, maxW);
  const total = Math.max(wh + 14 + wn, tw(r.label, ls, F.mono, 400));
  const x0 = o.align === 'center' ? x - total / 2 : x;
  fillBox(x0, y - 24, wh, 32, C.lean, a);
  txt(head, x0 + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x0 + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  txt(r.label, x0, y + 30, { size: ls, fam: F.mono, c: C.lean, a: a * 0.72 });
}
/* one line of a figure: yang (1) solid, yin (0) broken */
function yao(cx, y, w, bit, a, col, h = 14) {
  if (a <= 0.003) return;
  if (bit) fillBox(cx - w / 2, y - h / 2, w, h, col, a);
  else { const g = w * 0.2; fillBox(cx - w / 2, y - h / 2, (w - g) / 2, h, col, a); fillBox(cx + g / 2, y - h / 2, (w - g) / 2, h, col, a); }
}
/* a figure of stacked lines, bottom line first */
function figure(bs, cx, cy, w, a, col, gap = 30, h = 14) {
  const n = bs.length;
  bs.forEach((b, i) => yao(cx, cy + ((n - 1) / 2 - i) * gap, w, b, a, col, h));
}
function titleCard(u, ta) {
  const p = clamp(u / 1.3), en = DATA.film.title.toUpperCase();
  txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(en, p, 5), W / 2, 600, { size: fit(en, 56, F.orb, 900, 1500, 10), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 10, ab: 2 });
}
const fade = (S, k = 0.6) => clamp((S.d - S.u) / k);

/* ---------- 1 · the Great Ultimate and the two modes ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fade(S);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.3) / 0.6));
  if (ta > 0) titleCard(u, ta);
  badge(Q(S, 0, 'Great Ultimate', 0.5) * (1 - at(S, 1, 0.5)) * out, 'argued');
  const qa = Q(S, 0, 'Great Ultimate', 0.8) * out;
  txt('易有太极，是生两仪', W / 2, 330, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a: qa, ab: 2 });
  txt('Xici · the Great Ultimate gives birth to the two modes', W / 2, 392, { size: 26, fam: F.disp, w: 700, align: 'center', c: C.argued, a: qa, ls: 1 });
  fillBox(W / 2 - 320, 414, 640, 3, C.argued, qa * 0.8);
  /* one point splits into two, joined by the negation */
  const sp = ease(Q(S, 0, 'two modes', 1.4)), cy = 600, dx = 230 * sp;
  if (qa > 0) {
    dot(W / 2 - dx, cy, 30, 'c', qa);
    dot(W / 2 + dx, cy, 30, sp > 0.02 ? 'm' : 'c', qa * clamp(sp * 4));
    if (sp > 0.6) {
      const k = clamp((sp - 0.6) / 0.4) * qa;
      arrow(W / 2 - dx + 48, cy - 26, W / 2 + dx - 48, cy - 26, C.cyan, k, 2.5);
      arrow(W / 2 + dx - 48, cy + 26, W / 2 - dx + 48, cy + 26, C.cyan, k, 2.5);
      txt('neg', W / 2, cy - 44, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: k });
      txt('0', W / 2 - dx, cy + 82, { size: 38, fam: F.mono, w: 700, align: 'center', c: C.white, a: k });
      txt('1', W / 2 + dx, cy + 82, { size: 38, fam: F.mono, w: 700, align: 'center', c: C.white, a: k });
    }
  }
  const qq = Q(S, 1, 'why exactly two', 0.6) * out;
  txt('why exactly two?   |X| = 2 ?', W / 2, 790, { size: 54, fam: F.math, w: 700, align: 'center', c: C.now, a: qq, ab: 2 });
};

/* ---------- 2 · the axiom, and three states ---------- */
SCENES.axiom = S => {
  const out = fade(S), a0 = at(S, 0, 0.6) * out;
  panel(330, 190, 1260, 160, a0, C.cyan, 'AXIOM · ATOMIC NEGATION · 原子否定');
  const f = Q(S, 1, 'In symbols', 0.6);
  txt('every state has exactly one other state: its opposite', W / 2, 290, { size: 34, fam: F.disp, w: 700, align: 'center', c: C.white, a: a0 * (1 - f) });
  txt('∀ x y,   y ≠ x   ⇔   y = neg(x)', W / 2, 296, { size: 56, fam: F.math, w: 700, align: 'center', c: C.white, a: a0 * f, ab: 2 });
  /* three states */
  badge(at(S, 2, 0.5) * out, 'computed');
  const a2 = at(S, 2, 0.6) * out, oth = OO.others(3, 0);
  const P = [[560, 470], [400, 720], [720, 720]];
  const hot = Q(S, 2, 'other than zero', 0.5);
  P.forEach(([x, y], i) => {
    dot(x, y, 26, 'c', a2);
    if (i === 0) ring(x, y, 36, C.now, a2 * hot, 3);
    txt(String(i), x, y + (i === 0 ? -42 : 68), { size: 40, fam: F.mono, w: 700, align: 'center', c: i === 0 ? mix(C.white, C.now, hot) : C.white, a: a2 });
  });
  if (hot > 0) {
    ctx.save(); ctx.setLineDash([10, 9]); ctx.globalAlpha = a2 * hot; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(560, 730, 250, 82, 0, 0, TAU); ctx.stroke(); ctx.restore();
    txt('y ≠ 0', 830, 800, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: a2 * hot });
  }
  const q3 = at(S, 3, 0.6) * out;
  if (q3 > 0) {
    arrow(545, 498, 418, 690, C.mag, q3, 3); arrow(575, 498, 702, 690, C.mag, q3, 3);
    txt('neg(0)?', 410, 580, { size: 24, fam: F.mono, w: 700, align: 'right', c: C.mag, a: q3 });
    txt('neg(0)?', 712, 580, { size: 24, fam: F.mono, w: 700, c: C.mag, a: q3 });
  }
  /* the computation */
  panel(980, 420, 800, 380, a2, C.cyan, 'X = {0, 1, 2} · COMPUTED');
  txt(`{ y ∈ X | y ≠ 0 }  =  {${oth.join(', ')}}`, 1020, 510, { size: 36, fam: F.math, w: 700, c: C.white, a: a2 * hot });
  txt(`two points, one opposite allowed`, 1020, 556, { size: 22, fam: F.mono, c: C.dim, a: a2 * hot });
  txt(`neg(0) = ${oth[0]}   and   neg(0) = ${oth[1]}`, 1020, 640, { size: 36, fam: F.math, w: 700, c: C.white, a: q3 });
  const qi = Q(S, 3, 'impossible', 0.4);
  txt(`⇒   ${oth[0]} = ${oth[1]}`, 1020, 742, { size: 52, fam: F.math, w: 700, c: C.mag, a: qi * out, ab: 2 });
  stamp('NO SUCH NEG', 1530, 730, qi * out, C.mag, 26, -0.05);
};

/* ---------- 3 · two states: the four maps, and what Lean proves ---------- */
const TCOL = { name: 200, f0: 470, f1: 580, fix: 740, ax: 920 };
SCENES.bool = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a0 = at(S, 0, 0.6, -0.3) * out;
  panel(150, 190, 880, 530, a0, C.cyan, 'ALL MAPS f : {0, 1} → {0, 1}');
  const hy = 262;
  [['f', TCOL.name, 'left'], ['f(0)', TCOL.f0, 'center'], ['f(1)', TCOL.f1, 'center'], ['fixed pts', TCOL.fix, 'center'], ['axiom', TCOL.ax, 'center']]
    .forEach(([s, x, al]) => txt(s, x, hy, { size: 22, fam: F.mono, w: 700, align: al, c: C.dim, a: a0 }));
  const verdictBad = Q(S, 1, 'The two constants and the identity fail', 0.5), verdictGood = Q(S, 1, 'Only the flip', 0.5);
  const beat = Math.max(0.3, (L0.e - L0.s - 0.4) / 4);
  MAPS2.forEach(([name, f], i) => {
    const y = 336 + i * 86, p = clamp((u - L0.s - 0.3 - beat * i) / 0.4) * out;
    if (p <= 0) return;
    const ok = OO.axiom(f), fx = OO.fixedPoints(f);
    if (ok && verdictGood > 0) box(TCOL.name - 30, y - 44, 840, 66, C.now, p * verdictGood, 2, rgba(C.now, 0.08 * verdictGood));
    txt(name, TCOL.name, y, { size: 30, fam: F.mono, w: 700, c: ok ? mix(C.white, C.now, verdictGood) : C.white, a: p * (ok ? 1 : 1 - 0.35 * verdictBad) });
    txt(String(f[0]), TCOL.f0, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
    txt(String(f[1]), TCOL.f1, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
    txt(fx.length ? `{${fx.join(', ')}}` : '∅', TCOL.fix, y, { size: 30, fam: F.math, w: 700, align: 'center', c: fx.length ? C.mag : C.cyan, a: p });
    const v = ok ? verdictGood : verdictBad;
    txt(ok ? '✓' : '✗', TCOL.ax, y + 2, { size: 40, fam: F.math, w: 700, align: 'center', c: ok ? C.now : C.mag, a: p * v });
  });
  const cs = Q(S, 1, 'Only the flip', 0.6, 1.2) * out;
  txt(`every map of |X| = 1, 2, 3, 4 points: ${COUNTS.map(c => c.total).join(', ')}`, 190, 662, { size: 20, fam: F.mono, c: C.dim, a: cs });
  txt(`obeying the axiom: ${COUNTS.map(c => c.ok).join(', ')}`, 190, 694, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: cs });
  /* the Lean statements, for every type X */
  const l2 = at(S, 2, 0.6) * out;
  txt('neg (neg x) = x', 1110, 300, { size: 58, fam: F.math, w: 700, c: C.white, a: l2, ab: 2 });
  txt('not assumed by the axiom · it follows', 1112, 346, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 2, 'undoes itself', 0.6) * out });
  leanChip(1110, 412, GID.inv, Q(S, 2, 'never asked', 0.5) * out, { maxW: 620 });
  const l3 = at(S, 3, 0.6) * out;
  txt('Nonempty (AtomicNegation X)', 1110, 548, { size: 34, fam: F.mono, w: 700, c: C.white, a: l3 });
  txt('⇔  Nonempty (X ≃ Bool)', 1110, 600, { size: 34, fam: F.mono, w: 700, c: C.white, a: Q(S, 3, 'exactly when', 0.6) * out });
  leanChip(1110, 666, GID.bool, Q(S, 3, 'copy of the Booleans', 0.5) * out, { maxW: 620 });
};

/* ---------- 4 · the four images, two orbits, four transversals ---------- */
const XS = [330, 750, 1170, 1590];
function cardX(k, g) {  // lexicographic slot → orbit slot as g goes 0 → 1
  const from = XS[['00', '01', '10', '11'].indexOf(k)], to = XS[ORDER.indexOf(k)];
  return lerp(from, to, ease(g));
}
function card(k, x, a, o = {}) {
  if (a <= 0.003) return;
  const on = o.hot || 0;
  box(x - 110, 300, 220, 190, on > 0 ? C.now : C.cyan, a * (0.55 + 0.45 * on), on > 0 ? 2.5 : 1.4, on > 0 ? rgba(C.now, 0.1 * on) : 'rgba(4,10,24,0.6)');
  figure(bits(k), x, 395, 140, a, mix(C.white, C.now, on), 46, 18);
  txt(k, x, 548, { size: 40, fam: F.mono, w: 700, align: 'center', c: mix(C.white, C.now, on), a });
  txt(NAME[k], x, 590, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.argued, a: a * (o.names == null ? 1 : o.names) });
}
SCENES.four = S => {
  const u = S.u, out = fade(S), L4 = lineAt(S, 4);
  badgeQ(S, [[0, null, 'computed'], [3, 'exactly when', 'lean'], [4, null, 'computed']]);
  const a0 = at(S, 0, 0.6) * out, g = Q(S, 2, 'Two orbits', 1.0);
  const jf = at(S, 1, 0.6) * out;
  txt('J(x) = x ⊕ 11  ·  flip both lines', W / 2, 238, { size: 34, fam: F.math, w: 700, align: 'center', c: C.cyan, a: jf });
  /* during line 4 the four transversals take turns; the chosen ends glow */
  const tsel = u >= L4.s + 0.3 ? Math.min(3, Math.floor((u - L4.s - 0.3) / Math.max(0.5, (L4.e - L4.s) / 4))) : -1;
  const chosen = tsel >= 0 ? new Set(OO.transversals[tsel]) : null;
  const appear = [Q(S, 0, 'zero zero', 0.4), Q(S, 0, 'zero one', 0.4), Q(S, 0, 'one zero', 0.4), Q(S, 0, 'one one', 0.4)];
  ['00', '01', '10', '11'].forEach((k, i) => {
    const p = appear[i] * out;
    card(k, cardX(k, g), p, { hot: chosen && chosen.has(k) ? 1 : 0 });
    /* its image under J, before the regrouping */
    const img = OO.key(OO.J(bits(k)));
    txt(`J ↦ ${img}`, cardX(k, g), 282, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: jf * (1 - g) * p });
  });
  /* orbit brackets */
  const ob = clamp(g * 1.4 - 0.4) * out;
  OO.orbits.forEach((o, i) => {
    const x1 = XS[ORDER.indexOf(o[0])], x2 = XS[ORDER.indexOf(o[1])], y = 622;
    line(x1, y, x2, y, C.cyan, ob, 2); line(x1, y - 12, x1, y, C.cyan, ob, 2); line(x2, y - 12, x2, y, C.cyan, ob, 2);
    arrow((x1 + x2) / 2 - 60, y - 24, (x1 + x2) / 2 + 60, y - 24, C.cyan, ob * 0.8, 2);
    arrow((x1 + x2) / 2 + 60, y - 10, (x1 + x2) / 2 - 60, y - 10, C.cyan, ob * 0.8, 2);
    txt(`O${'₁₂'[i]} = {${o.join(', ')}}`, (x1 + x2) / 2, y + 42, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: ob });
  });
  /* the transversal law (Lean) and the count (computed) */
  const l3 = at(S, 3, 0.6) * out * (1 - at(S, 4, 0.5));
  txt('P flips under J   ⇔   { x | P x } takes one end of every pair', W / 2, 726, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a: l3 });
  leanChip(W / 2, 782, GID.flip, Q(S, 3, 'exactly when', 0.5) * out * (1 - at(S, 4, 0.5)), { align: 'center', maxW: 900 });
  const l4 = at(S, 4, 0.5) * out;
  txt(`16 subsets tested · ${OO.transversals.length} transversals = 2 × 2`, W / 2, 716, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: l4 });
  OO.transversals.forEach((t, i) => {
    const x = W / 2 + (i - 1.5) * 300, on = i === tsel;
    chip(x, 780, 230, 54, `{${t.join(', ')}}`, on ? C.now : C.cyan, l4 * clamp((u - L4.s - 0.3 - 0.25 * i) / 0.3), 26);
  });
};

/* ---------- 5 · two flips, one invariant ---------- */
const XC = { x: 300, jx: 520, p1: 790, p2: 1120, xr: 1490 };
SCENES.xor = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a0 = at(S, 0, 0.6, -0.3) * out;
  panel(170, 190, 1580, 470, a0, C.cyan, 'J(x) = x ⊕ 11 · EVERY STATE · COMPUTED');
  const hp1 = Q(S, 0, 'first line yang', 0.5), hp2 = Q(S, 0, 'second line yang', 0.5), hx = Q(S, 1, 'exclusive or', 0.5);
  const heads = [['x', XC.x, a0], ['J(x)', XC.jx, a0], ['P₁ : line 1 yang', XC.p1, a0 * hp1], ['P₂ : line 2 yang', XC.p2, a0 * hp2], ['P₁ ⊕ P₂', XC.xr, a0 * hx]];
  heads.forEach(([s, x, a]) => txt(s, x, 262, { size: 24, fam: x > 700 ? F.math : F.mono, w: 700, align: 'center', c: C.dim, a }));
  const flipShow = Q(S, 1, 'Both flip', 0.5), keep = Q(S, 2, 'Two flips cancel', 0.5);
  if (keep > 0) box(XC.xr - 150, 288, 300, 350, C.now, keep * out, 2, rgba(C.now, 0.06 * keep));
  ORDER.forEach((k, i) => {
    const y = 340 + i * 88, s = bits(k), js = OO.J(s), p = clamp((u - L0.s - 0.2 - 0.25 * i) / 0.4) * out;
    if (p <= 0) return;
    figure(s, XC.x - 90, y - 12, 50, p, C.white, 18, 7);
    txt(k, XC.x + 10, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
    txt(OO.key(js), XC.jx, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: p });
    const cell = (P, x, a, col) => txt(`${+P(s)} → ${+P(js)}`, x, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: col, a });
    cell(OO.P1, XC.p1, p * hp1, flipShow > 0 ? mix(C.white, C.mag, flipShow) : C.white);
    cell(OO.P2, XC.p2, p * hp2, flipShow > 0 ? mix(C.white, C.mag, flipShow) : C.white);
    cell(OO.XOR, XC.xr, p * hx, keep > 0 ? mix(C.white, C.now, keep) : C.white);
  });
  txt('flips', XC.p1, 630, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: flipShow * out });
  txt('flips', XC.p2, 630, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: flipShow * out });
  txt('kept', XC.xr, 630, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: keep * out });
  const l2 = Q(S, 2, 'Lean proves', 0.6) * out;
  txt('PropFlip J P  ∧  PropFlip J Q   ⇒   PropInvariant J (P xor Q)', W / 2, 722, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a: l2 });
  leanChip(W / 2, 778, GID.xor, Q(S, 2, 'any two flipping readings', 0.5) * out, { align: 'center', maxW: 900 });
};

/* ---------- 6 · the reading and the algebra ---------- */
const MODEL_ROWS = [
  ['两仪', 'the two modes', 'Bool = {0, 1}'],
  ['四象', 'the four images', 'F₂²  with  J(x) = x ⊕ 11'],
  ['分阴分阳', 'dividing yin and yang', 'an orbit transversal of J'],
  ['同气 · 异气', 'like · unlike', 'P₁ ⊕ P₂, invariant under J']
];
SCENES.model = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'argued'], [1, 'kernel checks', 'lean']]);
  const a0 = at(S, 0, 0.6, -0.3) * out, k1 = at(S, 1, 0.6);
  panel(200, 190, 1520, 410, a0, C.argued, 'MODEL · A READING OF THE TEXT · 诠释');
  MODEL_ROWS.forEach(([zh, en, math], i) => {
    const y = 270 + i * 86, p = clamp((u - L0.s - 0.2 - 0.5 * i) / 0.4) * out;
    txt(zh, 250, y, { size: 36, fam: F.zh, w: 900, c: C.argued, a: p });
    txt(en, 250 + tw(zh, 36, F.zh, 900) + 20, y - 2, { size: 24, fam: F.disp, w: 700, c: C.argued, a: p * 0.85 });
    txt('↔', 880, y, { size: 34, fam: F.math, w: 700, align: 'center', c: C.dim, a: p });
    txt(math, 940, y, { size: 34, fam: F.math, w: 700, c: mix(C.white, C.cyan, k1), a: p });
  });
  txt('names: argued  ·  structures: computed and proved', W / 2, 580, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a0 * Q(S, 0, 'not a theorem', 0.6) });
  leanList(W / 2, 668, k1 * out, { align: 'center', size: 20, gap: 40 });
};

/* ---------- 7 · close ---------- */
/* end card: the engine's closingCard, with the long book titles fitted to the frame and the chapter named */
function endCard(S, chapter) {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 330, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 236, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 318, { size: fit(b.title.zh, 66, F.zh, 900, 1440), fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, 374, { size: fit(b.title.en, 34, F.disp, 700, 1440, 1), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(chapter, cx, 446, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()} · ${f.title_zh}`, cx, 496, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  const p3 = clamp((S.u - 1.7) / 0.8) * a;
  const y = leanList(cx, 578, p3, { align: 'center', size: 19, gap: 40 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 14, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  endCard(S, '第一章 太极与两仪 · Chapter 1 · Taiji and the Two Modes');
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 20;
  background(t, TL.scenes[3], 3, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1300, cy: 430, camZ: 7, lw: 1.4, dots: false });
  ORDER.forEach((k, i) => {
    const x = 220 + (i % 2) * 330, y = 330 + Math.floor(i / 2) * 330;
    box(x - 120, y - 120, 240, 220, C.cyan, 0.7, 1.4, 'rgba(4,10,24,0.6)');
    figure(bits(k), x, y - 20, 150, 1, C.white, 50, 18);
    txt(k, x, y + 78, { size: 38, fam: F.mono, w: 700, align: 'center', c: C.white });
  });
  [290, 620].forEach(y => { arrow(350, y, 430, y, C.cyan, 0.9, 2.5); arrow(430, y + 30, 350, y + 30, C.cyan, 0.9, 2.5); });
  txt('J(x) = x ⊕ 11', 385, 890, { size: 34, fam: F.math, w: 700, align: 'center', c: C.cyan });
  txt(DATA.film.title_zh, 1300, 360, { size: 132, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1300, 460, { size: 58, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 4, ls: 8 });
  txt('y ≠ x  ⇔  y = neg(x)   ⟹   X ≃ Bool', 1300, 590, { size: 50, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1300, 680, 1, { align: 'center', size: 17, gap: 38 });
  txt(`${DATA.book.code} · FILM`, 1300, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1300, 930, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 600, 3, TL.scenes[3]);
  post(3);
};
