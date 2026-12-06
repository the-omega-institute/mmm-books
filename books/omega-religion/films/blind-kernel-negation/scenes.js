/* Film · The Blind Kernel and the Negative Way · 盲核与否定之路 (book omega-religion, chapter 4).
   Scenes for theme/film/engine.js. The worked example is the four-state involution space of the chapter
   (ex-relig-ch04-apophatic-chain-and-blind-pair), computed here exactly from the definitions that trureturing
   formalizes (D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.lean, …/DefinitionKernelGalois.lean,
   …/Negation/InvolutiveBlindResidual.lean):
     X = {0, 1} × {+, −}, a point (a, b); tau(a, b) = (a, ¬b); the baseline q is constant;
     Gamma = {d0 = 0, d1 = 1, d2 = a, d3 = ¬a}; target(a, b) = b; candidate c(a, b) = a xor b;
     defectRelation(q, target) = pairs with q equal and target different;
     jointKernel(Gamma) = pairs on which every d in Gamma agrees;
     blindResidual = defectRelation ∩ jointKernel;
     SemanticClosure(Gamma) (Boolean readouts) = readouts constant on jointKernel(Gamma).
   On load, FILM.init recomputes every number on screen and reports any disagreement as a page error.
   Lean-verified (film.json "lean"): blind_kernel_obstruction and structured_negation_escape_chain. Everything else on
   screen is computed here; the reading of the vocabulary as affirmative theology is argued (MODEL), not proved. */
'use strict';

const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(c => SUBD[+c]).join('');

const BK = (() => {
  const X = [[0, 1], [0, 0], [1, 1], [1, 0]];               // s0+, s0−, s1+, s1−  (b = 1 is '+', b = 0 is '−')
  const name = s => 's' + sub(s[0]) + (s[1] ? '⁺' : '⁻');
  const sign = v => (v ? '+' : '−');
  const tau = s => [s[0], 1 - s[1]];
  const same = (s, t) => s[0] === t[0] && s[1] === t[1];
  const q = () => 0;                                        // the baseline readout: constant
  const GAMMA = [
    { n: 'd₀', def: '0', f: () => 0 },
    { n: 'd₁', def: '1', f: () => 1 },
    { n: 'd₂', def: 'a', f: s => s[0] },
    { n: 'd₃', def: '¬a', f: s => 1 - s[0] }
  ];
  const target = s => s[1];
  const cand = s => s[0] ^ s[1];
  const agree = (fam, x, y) => fam.every(d => d.f(x) === d.f(y));
  function classify(fam) {
    const pairs = [];
    X.forEach((x, i) => X.forEach((y, j) => {
      const defect = q(x) === q(y) && target(x) !== target(y), kernel = agree(fam, x, y);
      pairs.push({ i, j, x, y, defect, kernel, blind: defect && kernel });
    }));
    return pairs;
  }
  const pairs = classify(GAMMA);
  const withC = classify(GAMMA.concat([{ n: 'c', f: cand }]));
  /* decoders f : Bool⁴ → Bool (truth tables) with target = f ∘ (d0, d1, d2, d3) */
  const code = s => GAMMA.reduce((acc, d, k) => acc | (d.f(s) << k), 0);
  let decoders = 0;
  for (let f = 0; f < 65536; f++) if (X.every(s => ((f >> code(s)) & 1) === target(s))) decoders++;
  /* Boolean readouts on X (bit k = value on X[k]) that are constant on the joint kernel: the closure */
  const closure = [];
  for (let r = 0; r < 16; r++) {
    const val = s => (r >> X.findIndex(x => same(x, s))) & 1;
    if (pairs.every(p => !p.kernel || val(p.x) === val(p.y))) closure.push(r);
  }
  const bits = fn => X.reduce((acc, s, k) => acc | (fn(s) << k), 0);
  return { X, name, sign, tau, same, q, GAMMA, target, cand, pairs, withC, decoders, closure, bits };
})();

const COUNT = {
  defect: BK.pairs.filter(p => p.defect).length,
  kernel: BK.pairs.filter(p => p.kernel).length,
  blind: BK.pairs.filter(p => p.blind).length,
  blindC: BK.withC.filter(p => p.blind).length
};

FILM.init.push(() => {
  const E = window.FILM_ERRORS, X = BK.X;
  const ok = (cond, msg) => { if (!cond) E.push('blind-kernel-negation: ' + msg); };
  ok(X.every(s => BK.same(BK.tau(BK.tau(s)), s)), 'tau is not an involution');
  ok(X.every(s => !BK.same(BK.tau(s), s)), 'tau has a fixed point');
  ok(BK.GAMMA.every(d => X.every(s => d.f(BK.tau(s)) === d.f(s))), 'Gamma does not hide tau');
  ok(X.every(s => BK.q(BK.tau(s)) === BK.q(s)), 'the baseline does not hide tau');
  ok(X.every(s => BK.target(BK.tau(s)) === 1 - BK.target(s)), 'the target is not negating');
  ok(X.every(s => BK.cand(BK.tau(s)) === 1 - BK.cand(s)), 'the candidate is not negating');
  ok(COUNT.defect === 8 && COUNT.kernel === 8 && COUNT.blind === 4, `pair counts ${JSON.stringify(COUNT)}`);
  ok(BK.pairs.filter(p => p.blind).every(p => BK.same(p.y, BK.tau(p.x))), 'a blind pair is not a tau pair');
  ok(BK.decoders === 0, `decoders through Gamma: ${BK.decoders}`);
  ok(BK.closure.length === 4, `closure size ${BK.closure.length}`);
  ok(BK.closure.every(r => BK.closure.includes(r)) && !BK.closure.includes(BK.bits(BK.cand)), 'the candidate lies in the closure');
  ok(BK.closure.every(r => [0, 15, BK.bits(s => s[0]), BK.bits(s => 1 - s[0])].includes(r)), 'the closure is not {0, 1, a, ¬a}');
  ok(BK.pairs.filter(p => p.blind).every(p => BK.cand(p.x) !== BK.cand(p.y)), 'the candidate misses a blind pair');
  ok(COUNT.blindC === 0, 'blind residual after adding c is not empty');
  ok(X.every(s => (s[0] ^ BK.cand(s)) === BK.target(s)), 'b = a xor c fails');
});
Object.assign(FILM.speed, { open: 0.03, states: 0.015, lexicon: 0.015, residual: 0.02, escape: 0.02, reading: 0.012, close: 0.025 });

/* ---------- shared drawing ---------- */
/* one Lean citation, by its whole GID: LEAN ✓ chip, the theorem's name, and its namespace below in small type */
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
/* a state name s with its subscript a and superscript sign, drawn as one glyph group (o: size, c, a, align) */
function sName(s, x, y, o = {}) {
  const size = o.size || 40, a = o.a == null ? 1 : o.a, c = o.c || C.white;
  if (a <= 0.003) return;
  const sg = s[1] ? '+' : '−', ws = tw('s', size, F.mono, 700), wd = tw(String(s[0]), size * 0.62, F.mono, 700), wg = tw(sg, size * 0.66, F.math, 700);
  const total = ws + 2 + Math.max(wd, wg), x0 = o.align === 'right' ? x - total : o.align === 'left' ? x : x - total / 2;
  txt('s', x0, y, { size, fam: F.mono, w: 700, c, a });
  txt(String(s[0]), x0 + ws + 2, y + size * 0.2, { size: size * 0.62, fam: F.mono, w: 700, c, a });
  txt(sg, x0 + ws + 2, y - size * 0.42, { size: size * 0.66, fam: F.math, w: 700, c, a });
}
function fade(S, k = 0.5) { return clamp(S.u / k) * clamp((S.d - S.u) / 0.5); }
function node(x, y, label, a, o = {}) {
  if (a <= 0.003) return;
  const w = o.w || 150, h = o.h || 96, col = o.col || C.cyan;
  box(x - w / 2, y - h / 2, w, h, col, a, o.lw || 2, o.fill || 'rgba(4,10,24,0.7)');
  if (Array.isArray(label)) sName(label, x - 4, y + 14, { size: o.size || 42, c: o.tc || C.white, a });
  else txt(label, x, y + 15, { size: o.size || 42, fam: F.math, w: 700, align: 'center', c: o.tc || C.white, a });
}
function vArrow2(x, y1, y2, col, a) {
  if (a <= 0) return;
  arrow(x, (y1 + y2) / 2, x, y1, col, a, 2.5); arrow(x, (y1 + y2) / 2, x, y2, col, a, 2.5);
}

/* ---------- 1 · the problem of ineffability ---------- */
const CARDS = [
  ['PSEUDO-DIONYSIUS', 'Mystical Theology · V', ['它超越一切肯定，', '也超越一切否定。'], ['It is beyond every assertion', 'and beyond every denial.'], 'Dionysius'],
  ['NĀGĀRJUNA', 'Mūlamadhyamakakārikā 22.11', ['空则不可说，非空不可说，', '共不共叵说。'], ['Neither empty nor not empty,', 'nor both, nor neither, is asserted.'], 'Nagarjuna'],
  ['LAOZI', 'Daodejing · 1', ['道可道，非常道；', '名可名，非常名。'], ['The Dao that can be spoken', 'is not the constant Dao.'], 'Laozi']
];
SCENES.open = S => {
  const u = S.u, L1 = lineAt(S, 1);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L1.s + 0.3) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 116, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const out = clamp((S.d - u) / 0.5);
  badge(at(S, 1, 0.5) * out, 'argued');
  CARDS.forEach(([who, src, zh, en, cue], k) => {
    const a = Q(S, 1, cue, 0.6) * out * (1 - 0.35 * at(S, 2, 0.8));
    if (a <= 0) return;
    const x = 140 + k * 545, y = 210, w = 510, h = 330;
    panel(x, y, w, h, a, C.argued, who);
    txt(src, x + 24, y + 70, { size: 18, fam: F.mono, c: C.dim, a });
    zh.forEach((s, i) => txt(s, x + 24, y + 130 + i * 48, { size: 32, fam: F.zh, w: 700, c: C.white, a }));
    en.forEach((s, i) => txt(s, x + 24, y + 250 + i * 34, { size: 24, fam: F.disp, c: C.white, a: a * 0.85 }));
  });
  const qa = at(S, 2, 0.7) * out;
  if (qa > 0) {
    panel(240, 590, 1440, 200, qa, C.cyan, 'THE QUESTION · 本章的问题');
    txt('target  =  recover ∘ (q, d₁, …, dₙ)   with   d₁, …, dₙ ∈ Γ   ?', W / 2, 690, { size: 42, fam: F.math, w: 700, align: 'center', c: C.white, a: qa, ab: 1 });
    txt('Γ : a vocabulary of affirmations  ·  q : the baseline readout  ·  target : the distinction to be named', W / 2, 748, { size: 20, fam: F.mono, align: 'center', c: C.cyan, a: Q(S, 2, 'no list of affirmations', 0.6) * out });
  }
};

/* ---------- 2 · four states and a hidden involution ---------- */
const GX = a => 420 + a * 340, GY = b => (b ? 380 : 650);
function stateGrid(a, o = {}) {
  if (a <= 0.003) return;
  txt('a = 0', GX(0), 262, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
  txt('a = 1', GX(1), 262, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
  txt('visible form', (GX(0) + GX(1)) / 2, 222, { size: 18, fam: F.mono, align: 'center', c: C.dim, a });
  txt('b = +', 250, GY(1) + 10, { size: 28, fam: F.math, w: 700, align: 'right', c: C.mag, a });
  txt('b = −', 250, GY(0) + 10, { size: 28, fam: F.math, w: 700, align: 'right', c: C.mag, a });
  txt('hidden', 250, (GY(0) + GY(1)) / 2 + 6, { size: 18, fam: F.mono, align: 'right', c: C.dim, a });
  BK.X.forEach(s => {
    const tint = o.target ? (s[1] ? C.cyan : C.mag) : C.cyan;
    const val = o.value ? o.value(s) : null;
    node(GX(s[0]), GY(s[1]), s, a, { col: o.target ? mix(C.cyan, tint, o.target) : C.cyan, fill: o.target ? rgba(tint, 0.14 * o.target) : null });
    if (val != null) txt(val, GX(s[0]) + 92, GY(s[1]) + 12, { size: 30, fam: F.mono, w: 700, c: o.valCol ? o.valCol(s) : C.now, a: a * (o.valA == null ? 1 : o.valA) });
  });
  const ta = o.tau == null ? 0 : o.tau;
  [0, 1].forEach(c => {
    vArrow2(GX(c) - 0, GY(1) + 58, GY(0) - 58, C.now, a * ta);
    txt('τ', GX(c) + 22, (GY(0) + GY(1)) / 2 + 12, { size: 34, fam: F.math, w: 700, c: C.now, a: a * ta });
  });
}
SCENES.states = S => {
  const a = fade(S);
  badge(a, 'computed');
  const tauA = Q(S, 1, 'The involution tau', 0.6);
  const tg = Q(S, 2, 'The target', 0.8);
  stateGrid(a, { tau: tauA, target: tg });
  /* a bead hopping s → τ(s) → s while "applied twice" is spoken */
  const hop = Q(S, 1, 'applied twice', 0.01);
  if (hop > 0) {
    const k = clamp((S.u - phraseAt(S, 1, 'applied twice')) / 2.0), y = k < 0.5 ? mix01(GY(1), GY(0), ease(k * 2)) : mix01(GY(0), GY(1), ease(k * 2 - 1));
    dot(GX(0) - 28, y, 12, 'g', a * (1 - clamp((k - 0.95) / 0.05)) * (k < 1 ? 1 : 0));
  }
  const px = 990, py = 210;
  panel(px, py, 740, 600, a, C.cyan, 'INVOLUTION · 对合');
  txt('X = {0, 1} × {+, −}', px + 40, py + 100, { size: 38, fam: F.math, w: 700, c: C.white, a });
  txt('four states: the corners of the grid', px + 40, py + 145, { size: 22, fam: F.mono, c: C.dim, a });
  txt('τ(a, b) = (a, ¬b)', px + 40, py + 230, { size: 38, fam: F.math, w: 700, c: C.white, a: a * tauA });
  txt(`τ(τ(x)) = x     ${BK.X.filter(s => BK.same(BK.tau(BK.tau(s)), s)).length} / 4  ✓`, px + 40, py + 285, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: a * Q(S, 1, 'applied twice', 0.6) });
  txt(`τ(x) ≠ x        ${BK.X.filter(s => !BK.same(BK.tau(s), s)).length} / 4  ✓`, px + 40, py + 325, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: a * Q(S, 1, 'applied twice', 0.6, 0.6) });
  txt('target(a, b) = b', px + 40, py + 420, { size: 38, fam: F.math, w: 700, c: C.white, a: a * tg });
  txt('s₀⁺, s₁⁺  ↦  +        s₀⁻, s₁⁻  ↦  −', px + 40, py + 480, { size: 26, fam: F.math, c: C.white, a: a * Q(S, 2, 'the one distinction', 0.6) });
  txt('the distinction we want to name', px + 40, py + 530, { size: 20, fam: F.mono, c: C.dim, a: a * Q(S, 2, 'the one distinction', 0.6) });
};
function mix01(p, q, k) { return p + (q - p) * k; }

/* ---------- 3 · the affirmative vocabulary hides τ ---------- */
const TCOL = [270, 420, 530, 640, 750, 920];   // x, d0, d1, d2, d3, target
const TROW = r => 360 + r * 92;
SCENES.lexicon = S => {
  const a = fade(S);
  badge(a, 'computed');
  const head = ['x', 'd₀', 'd₁', 'd₂', 'd₃', 'target'];
  head.forEach((h, c) => txt(h, TCOL[c], 280, { size: 30, fam: F.math, w: 700, align: 'center', c: c === 5 ? C.mag : C.cyan, a }));
  line(200, 300, 1000, 300, C.dim, a, 1.5);
  const hl = Q(S, 1, 'the same answer', 0.6);
  BK.X.forEach((s, r) => {
    const y = TROW(r), ra = a * at(S, 0, 0.5, 0.3 + r * 0.35);
    sName(s, TCOL[0], y, { size: 36, a: ra });
    BK.GAMMA.forEach((d, k) => {
      const da = ra * Q(S, 0, 'four predicates', 0.5, 0.25 * k);
      txt(String(d.f(s)), TCOL[k + 1], y, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: da });
    });
    txt(BK.sign(BK.target(s)), TCOL[5], y, { size: 38, fam: F.math, w: 700, align: 'center', c: BK.target(s) ? C.cyan : C.mag, a: ra * Q(S, 0, 'visible layer a', 0.5) });
  });
  /* τ brackets joining x and τ(x), then the equal predicate block and the differing target */
  [0, 2].forEach(r => {
    const y1 = TROW(r) - 10, y2 = TROW(r + 1) - 10, ta = a * Q(S, 1, 'on tau of x', 0.5);
    line(196, y1, 176, y1, C.now, ta, 2); line(176, y1, 176, y2, C.now, ta, 2); line(176, y2, 196, y2, C.now, ta, 2);
    txt('τ', 150, (y1 + y2) / 2 + 10, { size: 28, fam: F.math, w: 700, align: 'center', c: C.now, a: ta });
    box(370, TROW(r) - 42, 430, 156, C.now, a * hl, 2, rgba(C.now, 0.07 * hl));
    box(870, TROW(r) - 42, 100, 156, C.mag, a * Q(S, 1, 'hides the involution', 0.6), 2);
  });
  txt('same on every d', 585, TROW(3) + 92, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.now, a: a * hl });
  txt('target ≠', 920, TROW(3) + 92, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: a * Q(S, 1, 'hides the involution', 0.6) });
  const px = 1080, py = 210;
  panel(px, py, 650, 600, a, C.cyan, 'Γ · AFFIRMATIVE VOCABULARY · 肯定词库');
  BK.GAMMA.forEach((d, k) => txt(`${d.n}(a, b) = ${d.def}`, px + 40, py + 95 + k * 58, { size: 34, fam: F.math, w: 700, c: C.white, a: a * Q(S, 0, 'four predicates', 0.5, 0.25 * k) }));
  txt('each reads only a', px + 40, py + 330, { size: 22, fam: F.mono, c: C.dim, a: a * Q(S, 0, 'visible layer a', 0.5) });
  const checks = BK.GAMMA.reduce((n, d) => n + BK.X.filter(s => d.f(BK.tau(s)) === d.f(s)).length, 0);
  txt('d(τ x) = d(x)   for every d ∈ Γ, x ∈ X', px + 40, py + 420, { size: 26, fam: F.math, w: 700, c: C.white, a: a * hl });
  txt(`${checks} / 16 checks  ✓`, px + 40, py + 470, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: a * Q(S, 1, 'the whole vocabulary', 0.6) });
  txt('FamilyHidden(τ, Γ)', px + 40, py + 540, { size: 30, fam: F.mono, w: 700, c: C.now, a: a * Q(S, 1, 'hides the involution', 0.6) });
};

/* ---------- 4 · sixteen ordered pairs, four blind ---------- */
const MX = 330, MY = 270, MC = 104;
SCENES.residual = S => {
  const a = fade(S), u = S.u, L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const ga = a * at(S, 0, 0.5, 0.1);
  BK.X.forEach((s, k) => {
    sName(s, MX - 30, MY + k * MC + MC / 2 + 12, { size: 32, align: 'right', a: ga });
    sName(s, MX + k * MC + MC / 2, MY - 18, { size: 32, a: ga });
  });
  txt('x ↓   y →', MX - 30, MY - 18, { size: 18, fam: F.mono, align: 'right', c: C.dim, a: ga });
  /* the sweep classifies the 16 cells while line 0 is spoken */
  const sweep0 = phraseAt(S, 0, 'sixteen ordered pairs'), sweep1 = Math.max(sweep0 + 1, phraseAt(S, 0, 'Four of them'));
  const four = Q(S, 0, 'Four of them', 0.6), cut = Q(S, 1, 'cut down', 0.6);
  BK.pairs.forEach((p, n) => {
    const x = MX + p.j * MC, y = MY + p.i * MC;
    const ca = a * clamp((u - sweep0 - (sweep1 - sweep0) * n / 16) / 0.3);
    box(x + 4, y + 4, MC - 8, MC - 8, p.kernel ? C.cyan : C.dim, ga * (p.kernel ? 0.9 : 0.45), p.kernel ? 1.6 : 1, p.kernel ? rgba(C.cyan, 0.10) : 'rgba(4,10,24,0.55)');
    if (ca <= 0) return;
    if (p.blind) fillBox(x + 6, y + 6, MC - 12, MC - 12, C.now, ca * (0.12 + 0.2 * four));
    txt(p.defect ? '≠' : '=', x + MC / 2, y + MC / 2 + 16, { size: 44, fam: F.math, w: 700, align: 'center', c: p.blind ? C.now : p.defect ? C.mag : C.dim, a: ca * (p.defect ? 1 : 0.6) });
    if (p.blind) box(x + 4, y + 4, MC - 8, MC - 8, C.now, ca * four, 3);
  });
  /* legend */
  const la = ga;
  fillBox(MX, MY + 4 * MC + 30, 26, 26, rgba(C.cyan, 0.3), la); box(MX, MY + 4 * MC + 30, 26, 26, C.cyan, la, 1.4);
  txt('same on every d ∈ Γ', MX + 38, MY + 4 * MC + 50, { size: 19, fam: F.mono, c: C.white, a: la });
  txt('≠', MX + 300, MY + 4 * MC + 52, { size: 28, fam: F.math, w: 700, c: C.mag, a: la });
  txt('target differs', MX + 330, MY + 4 * MC + 50, { size: 19, fam: F.mono, c: C.white, a: la });
  /* the count */
  const px = 850, py = 210, pa = a * at(S, 1, 0.6, -0.4);
  panel(px, py, 880, 610, pa, C.cyan, 'BLIND RESIDUAL · 盲残差');
  const row = (l, r, y, col, aa) => { txt(l, px + 40, y, { size: 28, fam: F.math, w: 700, c: col, a: aa }); txt(r, px + 840, y, { size: 28, fam: F.mono, w: 700, align: 'right', c: col, a: aa }); };
  row('defect(q, target)', `${COUNT.defect} pairs`, py + 92, C.mag, a * Q(S, 1, 'the defect of the baseline', 0.6));
  row('∩  jointKernel(Γ)', `${COUNT.kernel} pairs`, py + 142, C.cyan, a * cut);
  line(px + 40, py + 165, px + 840, py + 165, C.dim, a * cut, 1.2);
  row('=  blindResidual(Γ, q, target)', `${COUNT.blind} pairs`, py + 210, C.now, a * Q(S, 1, 'common kernel', 0.6));
  txt('= { (x, τ(x)) : x ∈ X }   the four τ-pairs', px + 40, py + 270, { size: 26, fam: F.math, w: 700, c: C.now, a: a * Q(S, 1, 'common kernel', 0.6, 0.4) });
  const da = a * at(S, 2, 0.6);
  txt('decoders  f : Bool⁴ → Bool  with  target = f ∘ (d₀, d₁, d₂, d₃)', px + 40, py + 368, { size: 22, fam: F.mono, c: C.white, a: da });
  txt(`${BK.decoders} of 65 536`, px + 40, py + 412, { size: 34, fam: F.mono, w: 700, c: C.cyan, a: da });
  txt('computed here', px + 300, py + 410, { size: 18, fam: F.mono, c: C.dim, a: da });
  leanChip(px + 40, py + 492, 'D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction', a * Q(S, 2, 'Lean proves', 0.6));
  txt('blindResidual ≠ ∅  ⇒  no d : Fin n → Γ, no Δ ⊆ Γ recovers target', px + 40, py + 576, { size: 20, fam: F.mono, c: C.lean, a: a * Q(S, 2, 'every finite selection', 0.6) });
};

/* ---------- 5 · a negation that breaks the hidden symmetry ---------- */
SCENES.escape = S => {
  const a = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'lean']]);
  /* left: the semantic closure of Γ */
  const lx = 140, ly = 190, la = a * at(S, 0, 0.6);
  panel(lx, ly, 780, 320, la, C.cyan, 'SEMANTIC CLOSURE OF Γ · 语义闭包');
  txt('Boolean readouts  r : X → Bool', lx + 36, ly + 86, { size: 24, fam: F.mono, c: C.white, a: la });
  txt('16', lx + 740, ly + 86, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.white, a: la });
  txt('constant on jointKernel(Γ)', lx + 36, ly + 132, { size: 24, fam: F.mono, c: C.white, a: la * Q(S, 0, 'in its closure', 0.5) });
  txt(String(BK.closure.length), lx + 740, ly + 132, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: la * Q(S, 0, 'in its closure', 0.5) });
  txt('0      1      a      ¬a', lx + 36, ly + 210, { size: 48, fam: F.math, w: 700, c: C.white, a: la * Q(S, 0, 'in its closure', 0.5, 0.3) });
  txt('r(τ x) = r(x) for all four  ·  still blind', lx + 36, ly + 284, { size: 22, fam: F.mono, w: 700, c: C.now, a: la * Q(S, 0, 'still hides tau', 0.5) });
  /* right: the candidate c = a ⊕ b on the four states */
  const rx = 970, ry = 190, ra = a * at(S, 1, 0.6);
  panel(rx, ry, 760, 320, ra, C.mag, 'CANDIDATE · 候选否定');
  txt('c(a, b) = a ⊕ b', rx + 36, ry + 92, { size: 38, fam: F.math, w: 700, c: C.white, a: ra });
  const cx0 = rx + 150, cx1 = rx + 470, cyP = ry + 165, cyM = ry + 280;
  const fl = Q(S, 1, 'tau flips', 0.6);
  BK.X.forEach(s => {
    const x = s[0] ? cx1 : cx0, y = s[1] ? cyP : cyM;
    node(x, y, s, ra, { w: 120, h: 70, size: 32, col: C.mag });
    txt('c = ' + BK.cand(s), x + 76, y + 10, { size: 26, fam: F.mono, w: 700, c: BK.cand(s) ? C.cyan : C.mag, a: ra * fl });
  });
  [cx0, cx1].forEach(x => { vArrow2(x - 78, cyP + 6, cyM - 6, C.now, ra * fl); txt('τ', x - 108, (cyP + cyM) / 2 + 10, { size: 26, fam: F.math, w: 700, c: C.now, a: ra * fl }); });
  /* computed results */
  const ya = a * Q(S, 1, 'such as a exclusive-or b', 0.6);
  const flips = BK.X.filter(s => BK.cand(BK.tau(s)) === 1 - BK.cand(s)).length;
  const blind = BK.pairs.filter(p => p.blind), sep = blind.filter(p => BK.cand(p.x) !== BK.cand(p.y)).length;
  txt(`c(τ x) = ¬c(x): ${flips} / 4   ·   c separates ${sep} / ${blind.length} blind pairs   ·   c ∉ closure`, 140, 562, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: ya });
  txt(`blindResidual(Γ ∪ {c}, q, target): ${COUNT.blindC} pairs   ·   b = a ⊕ c`, 140, 602, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: ya * Q(S, 1, 'such as a exclusive-or b', 0.6, 0.8) });
  leanChip(140, 684, 'D5/S3/ConceptDynamics/Negation/InvolutiveBlindResidual.structured_negation_escape_chain', a * Q(S, 2, 'Lean proves', 0.6));
  txt('blindResidual ≠ ∅  ∧  ProductiveSeparation  ∧  PrimitiveEscape', 900, 684, { size: 22, fam: F.mono, w: 700, c: C.lean, a: a * Q(S, 2, 'the blind residual is nonempty', 0.6) });
  txt('whenever q and Γ hide τ, and τ flips target and c', 900, 722, { size: 19, fam: F.mono, c: C.lean, a: a * Q(S, 2, 'the candidate separates it', 0.6) * 0.85 });
};

/* ---------- 6 · the reading (MODEL) ---------- */
const READING = [
  ['Γ', 'affirmative names: good, wise, being', '肯定名相：善、智、有'],
  ['τ', 'a symmetry hidden from every name', '对一切名相隐藏的对称'],
  ['blindResidual', 'the distinction no name reaches', '名言不及的区分'],
  ['c', 'a negation that breaks the symmetry', '打破对称的否定']
];
SCENES.reading = S => {
  const a = fade(S);
  badge(a, 'argued');
  const px = 200, py = 210, pw = 1520;
  panel(px, py, pw, 470, a, C.argued, 'MODEL · 比较神学诠释');
  READING.forEach(([sym, en, zh], k) => {
    const cue = k < 2 ? Q(S, 0, k ? 'a symmetry' : 'ineffability', 0.6) : Q(S, 1, k === 2 ? 'the negative way' : 'a new direction', 0.6);
    const y = py + 100 + k * 92, ra = a * cue;
    txt(sym, px + 50, y, { size: 36, fam: F.math, w: 700, c: C.white, a: ra });
    txt('↔', px + 380, y, { size: 32, fam: F.math, w: 700, c: C.argued, a: ra });
    txt(en, px + 440, y, { size: 28, fam: F.disp, w: 600, c: C.white, a: ra });
    txt(zh, px + 1110, y, { size: 30, fam: F.zh, w: 700, c: C.white, a: ra * 0.9 });
  });
  const ma = a * at(S, 2, 0.6);
  txt('an interpretation, not a theorem  ·  诠释，不是定理', W / 2, 760, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.argued, a: ma, ls: 2 });
};

/* ---------- 7 · closing card ---------- */
/* the end card of the shared engine, with the long book title set smaller so it clears the HUD, and the chapter */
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
  const y = leanList(cx, cy + 270, p3, { align: 'center', size: o.leanSize || 22, gap: 44 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 12, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { from: 0.1, y: 300, chapter: '第四章 · CHAPTER 4' });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[3], 3, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.28, cx: 1180, cy: 430, camZ: 7, lw: 1.4, dots: false });
  const x0 = 170, y0 = 300, c = 110;
  BK.X.forEach((s, k) => {
    sName(s, x0 - 24, y0 + k * c + c / 2 + 12, { size: 32, align: 'right' });
    sName(s, x0 + k * c + c / 2, y0 - 18, { size: 32 });
  });
  BK.pairs.forEach(p => {
    const x = x0 + p.j * c, y = y0 + p.i * c;
    box(x + 4, y + 4, c - 8, c - 8, p.blind ? C.now : p.kernel ? C.cyan : C.dim, p.kernel ? 1 : 0.5, p.blind ? 3 : 1.4, p.blind ? rgba(C.now, 0.3) : p.kernel ? rgba(C.cyan, 0.1) : 'rgba(4,10,24,0.55)');
    txt(p.defect ? '≠' : '=', x + c / 2, y + c / 2 + 16, { size: 44, fam: F.math, w: 700, align: 'center', c: p.blind ? C.now : p.defect ? C.mag : C.dim, a: p.defect ? 1 : 0.6 });
  });
  txt('blindResidual(Γ, q, target) = 4 pairs', x0, y0 + 4 * c + 60, { size: 24, fam: F.mono, w: 700, c: C.now });
  txt(DATA.film.title_zh, 1180, 360, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1180, 450, { size: 36, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 3 });
  txt('target  ≠  recover ∘ (q, d₁, …, dₙ)', 1180, 580, { size: 50, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1180, 680, 1, { align: 'center', size: 18, gap: 42 });
  txt(`${DATA.book.code} · FILM`, 1180, 840, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1180, 892, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1200, 3, TL.scenes[3]);
  post(3);
};
