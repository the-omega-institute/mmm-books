/* Film · Letter, Spirit, and the Chain of Witness · 仪文、心印与见证链 (book omega-religion, chapter 5).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes (D5/S3/ConceptDynamics/Contracts/ContractRefinement.lean,
   …/Contracts/VerificationCollisionContractIncompleteness.lean, …/Trust/TypedTrustComposition.lean):
     a contract (A, G) for f : I → O holds when f(i) ∈ G for every i ∈ A; the worked refinement uses
     I = {1, …, 6}, O = {0, 1, 2, 3}, A = {1, 2} ⊆ A′ = {1, 2, 3, 4}, G′ = {3} ⊆ G = {2, 3};
     the four states of ex-relig-ch05-letter-vs-spirit-and-testimony-chain: X = Bool × Bool, a point (a, b),
     the ritual interface q = reportC = Prod.fst, the sincerity target = Prod.snd, scope = Prod.fst, reportB = id;
     a contract on the interface is any c : Bool → Bool (four of them).
   On load, FILM.init recomputes every number on screen and reports any disagreement as a page error.
   Lean-verified (film.json "lean"): strong_contract_refines_weak, verification_collision_contract_incomplete,
   typed_trust_composes_iff_interfaces_align. The religious reading (covenant, letter and spirit, the raft) is argued
   (MODEL), not proved. */
'use strict';

const LW = (() => {
  /* contract refinement on a finite example */
  const I = [1, 2, 3, 4, 5, 6], O = [0, 1, 2, 3];
  const A = [1, 2], A2 = [1, 2, 3, 4], G = [2, 3], G2 = [3];
  const f = { 1: 3, 2: 3, 3: 3, 4: 3, 5: 0, 6: 1 };
  const holds = (fn, As, Gs) => As.every(i => Gs.includes(fn[i]));
  let all = 0, strong = 0, strongAndWeak = 0;
  for (let code = 0; code < 4096; code++) {
    const g = {}; I.forEach((i, k) => { g[i] = O[(code >> (2 * k)) & 3]; });
    all++;
    if (holds(g, A2, G2)) { strong++; if (holds(g, A, G)) strongAndWeak++; }
  }
  /* four states and the ritual interface */
  const X = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const q = s => s[0], target = s => s[1], scope = s => s[0];
  const CONTRACTS = [
    { n: 'c ≡ 0', f: () => 0 }, { n: 'c ≡ 1', f: () => 1 }, { n: 'c(a) = a', f: a => a }, { n: 'c(a) = ¬a', f: a => 1 - a }
  ];
  CONTRACTS.forEach(c => { c.ok = X.map(s => c.f(q(s)) === target(s)); c.errors = c.ok.filter(v => !v).length; });
  const implementing = CONTRACTS.filter(c => c.errors === 0).length;
  /* maps g : Bool → Bool with scope = g ∘ reportC, target = g ∘ reportC */
  const maps = [[0, 0], [1, 1], [0, 1], [1, 0]];   // g as [g(0), g(1)]
  const through = fn => maps.filter(g => X.every(s => g[q(s)] === fn(s))).length;
  const fibers = [0, 1].map(v => X.filter(s => q(s) === v));
  const constOn = (fn, fib) => fib.every(s => fn(s) === fn(fib[0]));
  return { I, O, A, A2, G, G2, f, holds, all, strong, strongAndWeak, X, q, target, scope, CONTRACTS, implementing, through, fibers, constOn };
})();
const key = s => `(${s[0]}, ${s[1]})`;

FILM.init.push(() => {
  const E = window.FILM_ERRORS, ok = (c, m) => { if (!c) E.push('letter-and-witness: ' + m); };
  ok(LW.A.every(i => LW.A2.includes(i)) && LW.G2.every(o => LW.G.includes(o)), 'the worked contracts are not a refinement');
  ok(LW.holds(LW.f, LW.A2, LW.G2) && LW.holds(LW.f, LW.A, LW.G), 'the worked implementation');
  ok(LW.all === 4096 && LW.strong === 16 && LW.strongAndWeak === 16, `exhaustive refinement ${LW.all} ${LW.strong} ${LW.strongAndWeak}`);
  ok(LW.CONTRACTS.every(c => c.errors === 2) && LW.implementing === 0, 'contract errors');
  ok(LW.CONTRACTS.every(c => c.ok[2] !== c.ok[3]), 'a contract is right on both colliding states');
  ok(LW.q([1, 1]) === LW.q([1, 0]) && LW.target([1, 1]) !== LW.target([1, 0]), 'the collision pair');
  ok(LW.through(LW.scope) === 1 && LW.through(LW.target) === 0, 'factor counts through the summary');
  ok(LW.fibers.every(fb => LW.constOn(LW.scope, fb) && !LW.constOn(LW.target, fb)), 'fiber alignment');
});
Object.assign(FILM.speed, { open: 0.03, vow: 0.015, states: 0.015, contracts: 0.02, chain: 0.02, reading: 0.012, close: 0.025 });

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
  zh.forEach((s, i) => txt(s, x + 24, y + 126 + i * 46, { size: 30, fam: F.zh, w: 700, c: C.white, a }));
  en.forEach((s, i) => txt(s, x + 24, y + 126 + zh.length * 46 + 26 + i * 32, { size: 23, fam: F.disp, c: C.white, a: a * 0.85 }));
}

/* ---------- 1 · title and the traditions ---------- */
const OPEN_CARDS = [
  ['HEBREW BIBLE', 'Jeremiah 31:33', ['我要将我的律法放在他们里面，', '写在他们心上。'], ['I will put my law within them,', 'and write it on their hearts.'], 'Jeremiah'],
  ['THOMAS AQUINAS', 'Summa Theologiae II-II q. 88 a. 2', ['誓愿是向神所作、', '关乎更善之事的许诺。'], ['A vow is a promise made to God', 'concerning a better good.'], 'Aquinas'],
  ['MAHĀYĀNA', 'The four great vows', ['众生无边誓愿度。'], ['Beings are numberless;', 'I vow to free them all.'], 'endless vow']
];
SCENES.open = S => {
  const u = S.u, L1 = lineAt(S, 1);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L1.s + 0.3) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 108, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 44, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  }
  const out = clamp((S.d - u) / 0.5);
  badge(at(S, 1, 0.5) * out, 'argued');
  OPEN_CARDS.forEach(([who, src, zh, en, cue], k) => {
    quoteCard(140 + k * 545, 250, 510, 360, Q(S, 1, cue, 0.6) * out, who, src, zh, en);
  });
};

/* ---------- 2 · a vow as a contract, and refinement ---------- */
const VX = i => 470 + (i - 1) * 110;
SCENES.vow = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean proves', 'lean']]);
  const ra = a * at(S, 0, 0.6);
  txt('i', 300, 250, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a: ra });
  txt('f(i)', 300, 330, { size: 28, fam: F.math, w: 700, align: 'right', c: C.white, a: ra });
  LW.I.forEach(i => {
    txt(String(i), VX(i), 250, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ra });
    txt(String(LW.f[i]), VX(i), 330, { size: 36, fam: F.mono, w: 700, align: 'center', c: C.white, a: ra * Q(S, 0, 'the deed', 0.5) });
  });
  /* weak contract (A, G) and strong contract (A′, G′) as brackets over the situations */
  const wa = a * Q(S, 0, 'whenever its assumption holds', 0.6), sa = a * Q(S, 1, 'Widen the assumption', 0.6);
  box(VX(1) - 46, 200, VX(2) - VX(1) + 92, 160, C.cyan, wa, 2);
  txt('A', VX(1) - 30, 384, { size: 24, fam: F.math, w: 700, c: C.cyan, a: wa });
  box(VX(1) - 56, 190, VX(4) - VX(1) + 112, 180, C.now, sa, 2);
  txt('A′', VX(4) + 20, 394, { size: 24, fam: F.math, w: 700, c: C.now, a: sa });
  /* the two checks, row by row */
  const rowY = [470, 540];
  txt('strong:  i ∈ A′ ⇒ f(i) ∈ G′', 120, rowY[0], { size: 22, fam: F.mono, w: 700, c: C.now, a: sa });
  txt('weak:  i ∈ A ⇒ f(i) ∈ G', 120, rowY[1], { size: 22, fam: F.mono, w: 700, c: C.cyan, a: wa * Q(S, 0, 'inside its guarantee', 0.5) });
  LW.I.forEach((i, k) => {
    const inA2 = LW.A2.includes(i), inA = LW.A.includes(i);
    const s1 = sa * clamp((S.u - phraseAt(S, 1, 'Widen the assumption') - 0.4 - 0.15 * k) / 0.3);
    if (inA2) mark(LW.G2.includes(LW.f[i]), VX(i) + 140, rowY[0], s1); else txt('·', VX(i) + 140, rowY[0], { size: 30, fam: F.mono, align: 'center', c: C.dim, a: s1 });
    const s0 = wa * Q(S, 0, 'inside its guarantee', 0.5, 0.15 * k);
    if (inA) mark(LW.G.includes(LW.f[i]), VX(i) + 140, rowY[1], s0); else txt('·', VX(i) + 140, rowY[1], { size: 30, fam: F.mono, align: 'center', c: C.dim, a: s0 });
  });
  /* right panel: the sets and the exhaustive count */
  const px = 1240, py = 200;
  panel(px, py, 500, 400, ra, C.cyan, 'CONTRACTS · 契约');
  txt('A = {1, 2}', px + 30, py + 90, { size: 30, fam: F.math, w: 700, c: C.cyan, a: wa });
  txt('G = {2, 3}', px + 270, py + 90, { size: 30, fam: F.math, w: 700, c: C.cyan, a: wa });
  txt('A′ = {1, 2, 3, 4}', px + 30, py + 150, { size: 30, fam: F.math, w: 700, c: C.now, a: sa });
  txt('G′ = {3}', px + 330, py + 150, { size: 30, fam: F.math, w: 700, c: C.now, a: sa });
  txt('A ⊆ A′,  G′ ⊆ G', px + 30, py + 215, { size: 30, fam: F.math, w: 700, c: C.white, a: sa * Q(S, 1, 'tighten the guarantee', 0.5) });
  const ea = sa * Q(S, 1, 'the stronger vow', 0.6);
  txt(`all ${LW.all.toLocaleString('en-US')} maps f : I → O`, px + 30, py + 280, { size: 20, fam: F.mono, c: C.white, a: ea });
  txt(`${LW.strong} keep the strong vow`, px + 30, py + 314, { size: 20, fam: F.mono, c: C.now, a: ea });
  txt(`${LW.strongAndWeak} of those ${LW.strong} keep the weak one`, px + 30, py + 348, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: ea });
  leanChip(120, 660, 'D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak', a * Q(S, 1, 'Lean proves', 0.6));
  txt('A ⊆ A′  ∧  G′ ⊆ G  ∧  (∀ i ∈ A′, f i ∈ G′)   ⇒   ∀ i ∈ A, f i ∈ G', 120, 750, { size: 26, fam: F.math, w: 700, c: C.lean, a: a * Q(S, 1, 'keeps every promise', 0.6) });
};

/* ---------- 3 · four states and the ritual interface ---------- */
const GX = a => 430 + a * 360, GY = b => (b ? 380 : 640);
function grid2(a, o = {}) {
  if (a <= 0.003) return;
  txt('rite  a = 0', GX(0), 250, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  txt('rite  a = 1', GX(1), 250, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  txt('sincere b = 1', 250, GY(1) + 8, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.mag, a });
  txt('b = 0', 250, GY(0) + 8, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.mag, a });
  const fa = o.fiber || 0;
  [0, 1].forEach(v => {
    dashed(GX(v) - 120, GY(1) - 80, GX(v) + 120, GY(1) - 80, C.cyan, a * fa, 2);
    dashed(GX(v) - 120, GY(0) + 80, GX(v) + 120, GY(0) + 80, C.cyan, a * fa, 2);
    dashed(GX(v) - 120, GY(1) - 80, GX(v) - 120, GY(0) + 80, C.cyan, a * fa, 2);
    dashed(GX(v) + 120, GY(1) - 80, GX(v) + 120, GY(0) + 80, C.cyan, a * fa, 2);
    txt(`q = ${v}`, GX(v), GY(0) + 118, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: a * fa });
  });
  LW.X.forEach(s => {
    const hot = o.hot && s[0] === 1;
    node(GX(s[0]), GY(s[1]), key(s), a, { w: 170, h: 90, size: 34, col: hot ? C.now : C.cyan, fill: hot ? rgba(C.now, 0.12) : null });
  });
}
SCENES.states = S => {
  const a = fade(S);
  badge(a, 'computed');
  const fa = Q(S, 1, 'reads only the first coordinate', 0.6), hot = Q(S, 1, 'look the same', 0.6);
  grid2(a, { fiber: fa, hot: hot > 0.5 });
  const px = 1000, py = 200;
  panel(px, py, 740, 600, a, C.cyan, 'RITE AND SINCERITY · 礼仪与诚意');
  txt('X = Bool × Bool', px + 36, py + 92, { size: 36, fam: F.math, w: 700, c: C.white, a });
  txt('scope(a, b) = a     outward rite', px + 36, py + 160, { size: 26, fam: F.mono, w: 700, c: C.white, a: a * Q(S, 0, 'outward conformity', 0.5) });
  txt('target(a, b) = b    inner sincerity', px + 36, py + 205, { size: 26, fam: F.mono, w: 700, c: C.mag, a: a * Q(S, 0, 'inward sincerity', 0.5) });
  txt('q(a, b) = a         the ritual interface', px + 36, py + 270, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: a * fa });
  const ca = a * hot;
  txt(`q(1, 1) = ${LW.q([1, 1])} = q(1, 0)`, px + 36, py + 370, { size: 32, fam: F.math, w: 700, c: C.now, a: ca });
  txt(`target(1, 1) = ${LW.target([1, 1])}  ≠  ${LW.target([1, 0])} = target(1, 0)`, px + 36, py + 425, { size: 28, fam: F.math, w: 700, c: C.now, a: ca });
  txt('same rite, different sincerity', px + 36, py + 490, { size: 22, fam: F.mono, c: C.dim, a: ca });
};

/* ---------- 4 · every contract on the rite fails ---------- */
SCENES.contracts = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const x0 = 200, colX = k => 560 + k * 210, y0 = 250, rh = 80;
  txt('contract on the rite', x0, y0, { size: 22, fam: F.mono, w: 700, c: C.cyan, a });
  LW.X.forEach((s, k) => {
    txt(key(s), colX(k), y0, { size: 28, fam: F.mono, w: 700, align: 'center', c: s[0] === 1 ? C.now : C.white, a });
    txt(`b = ${s[1]}`, colX(k), y0 + 32, { size: 18, fam: F.mono, align: 'center', c: C.mag, a: a * 0.9 });
  });
  txt('errors', colX(4) - 30, y0, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  line(x0, y0 + 50, colX(4) + 20, y0 + 50, C.dim, a, 1.4);
  box(colX(2) - 92, y0 - 40, colX(3) - colX(2) + 184, 4 * rh + 100, C.now, a * Q(S, 1, "misjudges someone's sincerity", 0.6), 2);
  LW.CONTRACTS.forEach((c, r) => {
    const y = y0 + 100 + r * rh, ra = a * Q(S, 0, 'exactly four', 0.5, 0.3 * r);
    txt(c.n, x0, y, { size: 30, fam: F.math, w: 700, c: C.white, a: ra });
    c.ok.forEach((v, k) => {
      const ca = a * Q(S, 1, 'Check them', 0.4, 0.25 * r + 0.08 * k);
      txt(`c = ${c.f(LW.q(LW.X[k]))}`, colX(k) - 26, y, { size: 22, fam: F.mono, align: 'center', c: C.dim, a: ca });
      mark(v, colX(k) + 44, y + 2, ca, 30);
    });
    txt(String(c.errors), colX(4) - 30, y, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.mag, a: a * Q(S, 1, "misjudges someone's sincerity", 0.5, 0.2 * r) });
  });
  const sa = a * Q(S, 1, "misjudges someone's sincerity", 0.6, 0.8);
  txt(`contracts that implement the target: ${LW.implementing} of ${LW.CONTRACTS.length}  ·  on the colliding pair each c is wrong exactly once`, x0, y0 + 100 + 4 * rh - 6, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: sa });
  leanChip(x0, 730, 'D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete', a * Q(S, 2, 'Lean proves', 0.6));
  txt('verification x = verification y  ∧  obligation x ≠ obligation y   ⇒   ¬∃ contract, obligation = contract ∘ verification', x0, 806, { size: 21, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, 'no contract on the verification', 0.6) });
};

/* ---------- 5 · a chain of witness keeps the scope and loses the target ---------- */
SCENES.chain = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const ny = 270, nx = [330, 860, 1390];
  const NODES = [['SOURCE', '(a, b)', 'the state itself'], ['RECORD', 'reportB = id', 'keeps (a, b)'], ['SUMMARY', 'reportC(a, b) = a', 'keeps the rite']];
  NODES.forEach(([h, f, d], k) => {
    const na = a * (k === 0 ? at(S, 0, 0.5) : k === 1 ? Q(S, 0, 'The first record', 0.5) : Q(S, 0, 'the later summary', 0.5));
    panel(nx[k] - 200, ny - 70, 400, 150, na, k === 2 ? C.now : C.cyan, h);
    txt(f, nx[k], ny + 18, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: na });
    txt(d, nx[k], ny + 58, { size: 19, fam: F.mono, align: 'center', c: C.dim, a: na });
    if (k) arrow(nx[k - 1] + 205, ny + 5, nx[k] - 210, ny + 5, C.cyan, na, 2.5);
  });
  /* the two fibers of the summary: scope constant, target not */
  const fa = a * Q(S, 1, 'The scope', 0.6), ta = a * Q(S, 1, 'The target', 0.6);
  LW.fibers.forEach((fib, v) => {
    const fx = 150 + v * 440, fy = 430;
    box(fx, fy, 400, 230, C.now, fa * 0.9, 1.6, 'rgba(4,10,24,0.55)');
    txt(`fiber reportC = ${v}`, fx + 20, fy + 34, { size: 20, fam: F.mono, w: 700, c: C.now, a: fa });
    txt('state', fx + 20, fy + 80, { size: 18, fam: F.mono, c: C.dim, a: fa });
    txt('scope', fx + 200, fy + 80, { size: 18, fam: F.mono, align: 'center', c: C.cyan, a: fa });
    txt('target', fx + 320, fy + 80, { size: 18, fam: F.mono, align: 'center', c: C.mag, a: ta });
    fib.forEach((s, k) => {
      const y = fy + 128 + k * 46;
      txt(key(s), fx + 20, y, { size: 26, fam: F.mono, w: 700, c: C.white, a: fa });
      txt(String(LW.scope(s)), fx + 200, y, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: fa });
      txt(String(LW.target(s)), fx + 320, y, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ta });
    });
    mark(LW.constOn(LW.scope, fib), fx + 200, fy + 218, fa, 26);
    mark(LW.constOn(LW.target, fib), fx + 320, fy + 218, ta, 26);
  });
  const rx = 1050, ry = 430;
  txt(`maps g : Bool → Bool with  scope = g ∘ reportC :  ${LW.through(LW.scope)}`, rx, ry + 30, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: fa });
  txt(`maps g : Bool → Bool with target = g ∘ reportC :  ${LW.through(LW.target)}`, rx, ry + 70, { size: 20, fam: F.mono, w: 700, c: C.mag, a: ta });
  txt('target = Prod.snd ∘ reportB  ✓', rx, ry + 110, { size: 20, fam: F.mono, w: 700, c: C.white, a: ta * Q(S, 1, 'does not', 0.5) });
  leanChip(rx, ry + 180, 'D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align', a * Q(S, 2, 'Lean proves', 0.6), 22);
  txt('for nonempty Target:', rx, ry + 240, { size: 16, fam: F.mono, c: C.lean, a: a * Q(S, 2, 'exactly when', 0.6) * 0.8 });
  txt('Refines target report  ↔  InterfacesAlign report target', rx, ry + 272, { size: 18, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, 'exactly when', 0.6) });
  txt('Bool × Bool:  Refines target reportB  ∧  Refines scope reportC', rx, ry + 306, { size: 18, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, "constant on the report's fibers", 0.6) });
  txt('∧  ¬ Refines target reportC', rx + 146, ry + 336, { size: 18, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, "constant on the report's fibers", 0.6, 0.3) });
};

/* ---------- 6 · the reading (MODEL) ---------- */
SCENES.reading = S => {
  const a = fade(S);
  badge(a, 'argued');
  quoteCard(160, 200, 760, 300, a * Q(S, 0, "Paul's letter", 0.6), 'PAUL', '2 Corinthians 3:6', ['字句是叫人死，精意是叫人活。'], ['The letter kills,', 'but the Spirit gives life.']);
  quoteCard(980, 200, 760, 300, a * Q(S, 0, "the Buddha's raft", 0.6), 'DIAMOND SUTRA', 'cf. Majjhima Nikāya 22, the simile of the raft', ['知我说法，如筏喻者；', '法尚应舍，何况非法。'], ['The teaching is like a raft:', 'for crossing over, not for holding on.']);
  const ma = a * at(S, 1, 0.6);
  panel(160, 560, 1580, 200, ma, C.argued, 'MODEL · 诠释，不是定理');
  [['q = the letter, the rite', '字句、礼仪'], ['target = the spirit, the inner seal', '精意、心印'], ['reportC = the summary passed on', '代代转述的简报']].forEach(([en, zh], k) => {
    const mx = 200 + k * 520;
    txt(en, mx, 640, { size: 22, fam: F.mono, w: 700, c: C.white, a: ma });
    txt(zh, mx, 688, { size: 24, fam: F.zh, w: 700, c: C.white, a: ma * 0.85 });
  });
  txt('an interpretation, not a theorem', 200, 738, { size: 20, fam: F.mono, c: C.argued, a: ma * Q(S, 1, 'That reading is ours', 0.6) });
};

/* ---------- 7 · closing card ---------- */
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { from: 0.1, y: 300, chapter: '第五章 · CHAPTER 5', leanSize: 20 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 70.0;
  background(t, TL.scenes[3], 3, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.28, cx: 1180, cy: 430, camZ: 7, lw: 1.4, dots: false });
  const gx = a => 200 + a * 280, gy = b => (b ? 360 : 600);
  [0, 1].forEach(v => {
    dashed(gx(v) - 105, gy(1) - 70, gx(v) + 105, gy(1) - 70, C.cyan, 0.9, 2); dashed(gx(v) - 105, gy(0) + 70, gx(v) + 105, gy(0) + 70, C.cyan, 0.9, 2);
    dashed(gx(v) - 105, gy(1) - 70, gx(v) - 105, gy(0) + 70, C.cyan, 0.9, 2); dashed(gx(v) + 105, gy(1) - 70, gx(v) + 105, gy(0) + 70, C.cyan, 0.9, 2);
    txt(`q = ${v}`, gx(v), gy(0) + 108, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan });
  });
  LW.X.forEach(s => node(gx(s[0]), gy(s[1]), key(s), 1, { w: 160, h: 84, size: 32, col: s[0] ? C.now : C.cyan, fill: s[0] ? rgba(C.now, 0.12) : null }));
  txt('same rite · different sincerity', 340, 770, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now });
  txt(DATA.film.title_zh, 1180, 330, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1180, 420, { size: 34, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 3 });
  txt('¬∃ contract,  target = contract ∘ q', 1180, 545, { size: 48, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1180, 640, 1, { align: 'center', size: 14, gap: 36 });
  txt(`${DATA.book.code} · FILM`, 1180, 840, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1180, 892, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 2100, 3, TL.scenes[3]);
  post(3);
};
