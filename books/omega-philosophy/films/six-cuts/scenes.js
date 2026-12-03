/* Film · Six Cuts of an Observer · 观察者的六道切分 (book omega-philosophy, chapters 1–6).
   Scenes for theme/film/engine.js. One scene per main chapter: one Lean theorem of that chapter (film.json "lean",
   each cited by the chapter with lean="…") and the finite example the chapter works by hand. Every number and set on
   screen is computed below from the example's data; FILM.init re-checks each against its definition and reports any
   mismatch as a page error, which stops the render.
     ch1  Z acts on Z by translation; the pair (2, 1) shifted by 3 keeps x − y = 1
          (no_absolute_origin_reconstruction);
     ch2  X = {s1, s2, s3, s4}, P = {s1}, U = {s1, s2, s3} ⊆ U' = X: U' \ P = (U \ P) ∪ (U' \ U)
          (concept_boundary_iff_nonempty_remainder, relative_complement_expansion);
     ch3  F: 0 ↦ 1, 1 ↦ 2, 2 ↦ 2, q = (A, A, B): the only carry witness is (0, 1); the join (q, q ∘ F) is injective
          (minimal_dialectical_repair);
     ch4  four states, public (ff, ff, tt, tt), inner (0, 1, 0, 1), probe 0 ↦ 0, 1 ↦ 3, 2 ↦ 0, 3 ↦ 3: (s0, s1) is a
          zombie pair whose public readouts differ after the probe (supervenience_xor_zombie_witness,
          public_causal_activity_excludes_dynamic_equivalence);
     ch5  F: 0 ↦ 0, 1 ↦ 2, 2 ↦ 2, q = (A, A, B): the itineraries of 0 and 1 first differ at step 1, the example that
          EarliestFutureWitness.lean checks itself (memory_is_earliest_future_witness);
     ch6  I = {1, 2, 3}: the swaps (1 2), (2 3) generate all 6 permutations, I × I splits into orbits of sizes 3 and 6,
          and the rule "i = 1" is not swap-invariant (role_swap_full_invariance_orbit_factorization).
   The philosophical readings (Leibniz–Clarke, Laozi, Hegel, Zhuangzi–Huizi, Locke, Confucius–Mozi) are models: the
   narration says so and the frame tags them MODEL in violet, apart from the green LEAN ✓ of the theorems. */
'use strict';

const G = {
  origin: 'D5/S3/Observer/Naturality/InvariantOriginRecoveryObstruction.no_absolute_origin_reconstruction',
  boundary: 'D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.concept_boundary_iff_nonempty_remainder',
  expansion: 'D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion',
  repair: 'D5/S3/ConceptDynamics/Dialectics/MinimalDialecticalRepair.minimal_dialectical_repair',
  zombie: 'D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness',
  active: 'D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence',
  memory: 'D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness',
  roles: 'D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization'
};

/* ---------- the six examples, computed exactly ---------- */
const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const sb = n => String(n).split('').map(c => SUBD[+c]).join('');
const minus = (a, b) => a.filter(x => !b.includes(x));
const union = (a, b) => [...new Set([...a, ...b])].sort((x, y) => x - y);
const sameSet = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const sset = xs => '{' + xs.map(i => 's' + sb(i)).join(', ') + '}';

/* ch1: translation c on Z, the pair (x, y) = (2, 1) */
const ORIGIN = { x: 2, y: 1, c: 3 };
ORIGIN.gap0 = ORIGIN.x - ORIGIN.y;
ORIGIN.gap1 = (ORIGIN.x + ORIGIN.c) - (ORIGIN.y + ORIGIN.c);

/* ch2: X = {s1..s4}, the old horizon U = {s1, s2, s3}, the name P = {s1} */
const DAO = { X: [1, 2, 3, 4], U: [1, 2, 3], P: [1] };
DAO.negU = minus(DAO.U, DAO.P);
DAO.negX = minus(DAO.X, DAO.P);
DAO.added = minus(DAO.X, DAO.U);

/* ch3: F = 0 ↦ 1, 1 ↦ 2, 2 ↦ 2 and the concept q = (A, A, B) */
const REP = { F: [1, 2, 2], q: ['A', 'A', 'B'] };
REP.next = REP.F.map(y => REP.q[y]);
REP.syn = REP.q.map((v, x) => [v, REP.next[x]]);
REP.carry = [];
for (let x = 0; x < 3; x++) for (let y = x + 1; y < 3; y++) {
  if (REP.q[x] === REP.q[y] && REP.next[x] !== REP.next[y]) REP.carry.push([x, y]);
}

/* ch4: the Hao River four-state table */
const MIND = { pub: [[0, 0], [0, 0], [1, 1], [1, 1]], phen: [0, 1, 0, 1], probe: [0, 3, 0, 3] };
MIND.after = MIND.probe.map(y => MIND.pub[y]);
const pubStr = p => '(' + p.map(b => (b ? 'T' : 'F')).join(', ') + ')';
const samePub = (a, b) => a[0] === b[0] && a[1] === b[1];

/* ch5: F = 0 ↦ 0, 1 ↦ 2, 2 ↦ 2, q = (A, A, B), itineraries for k = 0..4 */
const MEM = { F: [0, 2, 2], q: ['A', 'A', 'B'], K: 5 };
MEM.itin = [0, 1, 2].map(x => { const r = []; let s = x; for (let k = 0; k < MEM.K; k++) { r.push(MEM.q[s]); s = MEM.F[s]; } return r; });
MEM.first = (x, y) => { for (let k = 0; k < MEM.K; k++) if (MEM.itin[x][k] !== MEM.itin[y][k]) return k; return null; };

/* ch6: three roles, permutations as arrays p with p[i - 1] = σ(i) */
const ROLE = (() => {
  const I = [1, 2, 3];
  const swap = (a, b) => I.map(i => (i === a ? b : i === b ? a : i));
  const comp = (p, q) => I.map(i => p[q[i - 1] - 1]);
  const key = p => p.join('');
  const gens = [swap(1, 2), swap(2, 3)];
  const group = new Map([[key(I), I.slice()]]);
  for (let grew = true; grew;) {
    grew = false;
    for (const p of [...group.values()]) for (const g of gens) {
      const r = comp(g, p);
      if (!group.has(key(r))) { group.set(key(r), r); grew = true; }
    }
  }
  const perms = [...group.values()];
  const pairs = [];
  for (const i of I) for (const j of I) pairs.push([i, j]);
  const orbitKey = ([i, j]) => [...new Set(perms.map(p => `${p[i - 1]},${p[j - 1]}`))].sort().join(' ');
  const orbits = [...new Set(pairs.map(orbitKey))].map(s => s.split(' '));
  const ego = (i, j) => i === 1;
  const s12 = swap(1, 2);
  const egoBreaks = ego(1, 2) !== ego(s12[0], s12[1]);
  return { I, perms, pairs, orbits, ego, egoBreaks, orbitOf: (i, j) => orbits.findIndex(o => o.includes(`${i},${j}`)) };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (ORIGIN.gap0 !== 1 || ORIGIN.gap1 !== 1) E.push('ch1: x − y changed under the shift');
  if (!sameSet(DAO.negU, [2, 3]) || !sameSet(DAO.negX, [2, 3, 4]) || !sameSet(DAO.added, [4])) E.push('ch2: relative negations changed');
  if (!sameSet(DAO.negX, union(DAO.negU, DAO.added))) E.push('ch2: U\' \\ P ≠ (U \\ P) ∪ (U\' \\ U)');
  if (!(DAO.P.every(x => DAO.U.includes(x)) && DAO.negU.length > 0)) E.push('ch2: P is not a proper part of U');
  if (REP.carry.length !== 1 || REP.carry[0][0] !== 0 || REP.carry[0][1] !== 1) E.push('ch3: the carry witnesses changed');
  if (new Set(REP.syn.map(v => v.join())).size !== 3) E.push('ch3: the joint readout does not separate the three states');
  if (!(samePub(MIND.pub[0], MIND.pub[1]) && MIND.phen[0] !== MIND.phen[1])) E.push('ch4: (s0, s1) is not a zombie pair');
  if (samePub(MIND.after[0], MIND.after[1])) E.push('ch4: the probe does not separate s0 and s1');
  if (MEM.q[0] !== MEM.q[1] || MEM.first(0, 1) !== 1 || MEM.itin[0].join('') !== 'AAAAA' || MEM.itin[1].join('') !== 'ABBBB') E.push('ch5: the earliest mismatch changed');
  const sizes = ROLE.orbits.map(o => o.length).sort((a, b) => a - b).join();
  if (ROLE.perms.length !== 6 || sizes !== '3,6' || !ROLE.egoBreaks) E.push('ch6: the role orbits changed');
  for (const gid of Object.values(G)) { const r = leanCite(gid); if (!r || r.kind !== 'theorem') E.push(`film.json does not cite the theorem ${gid}`); }
});
Object.assign(FILM.speed, { open: 0.03, origin: 0.014, dao: 0.016, dialectic: 0.02, minds: 0.016, memory: 0.014, reciprocity: 0.02, close: 0.025 });

/* ---------- shared pieces ---------- */
const fin = S => clamp((S.d - S.u) / 0.6);
const CN = '一二三四五六';
/* chapter heading, top left */
function head(S, n, zh, en) {
  const a = clamp((S.u - 0.1) / 0.5) * fin(S);
  if (a <= 0) return;
  txt(`CHAPTER ${n}`, 140, 212, { size: 20, fam: F.mono, w: 700, c: C.cyan, a, ls: 4 });
  txt(`第${CN[n - 1]}章`, 140 + tw(`CHAPTER ${n}`, 20, F.mono, 700, 4) + 18, 213, { size: 20, fam: F.zh, w: 700, c: C.cyan, a });
  txt(zh, 140, 262, { size: 40, fam: F.zh, w: 900, c: C.white, a });
  txt(en, 140, 300, { size: 23, fam: F.disp, w: 600, c: mix(C.cyan, C.white, 0.5), a: a * 0.9, ls: 1 });
}
/* the interpretive model of the chapter, top right, in violet: argued, not kernel-checked */
function modelTag(S, who, dim = 0) {
  const a = clamp((S.u - 0.2) / 0.6) * fin(S) * (1 - 0.45 * dim);
  if (a <= 0) return;
  const x1 = 1780, t1 = 'MODEL · ' + who, w1 = tw(t1, 18, F.mono, 700, 2) + 30;
  box(x1 - w1, 194, w1, 42, C.argued, a, 1.5, rgba(C.argued, 0.12));
  txt(t1, x1 - w1 + 15, 222, { size: 18, fam: F.mono, w: 700, c: C.argued, a, ls: 2 });
  txt('模型诠释 · 不是定理', x1, 268, { size: 20, fam: F.zh, w: 700, align: 'right', c: C.argued, a: a * 0.85 });
}
/* one Lean citation by its whole GID: LEAN ✓ chip, the declaration's name, its namespace underneath */
function leanTag(x, y, gid, a, size = 22) {
  if (a <= 0.003) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') return;
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 16, F.mono, 700, 1) + 20;
  fillBox(x, y - 22, wh, 30, C.lean, a);
  txt(head, x + 10, y - 1, { size: 16, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  const label = r.label || r.name, k = label.lastIndexOf('.');
  txt(label.slice(k + 1), x + wh + 12, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  txt(label.slice(0, k), x + wh + 12, y + 24, { size: 14, fam: F.mono, c: C.lean, a: a * 0.7 });
}
/* a quotation card that shrinks to a margin note when the theorem arrives */
function quote(S, zh, en, a, toSmall) {
  const big = a * (1 - toSmall);
  if (big > 0.003) {
    txt(zh, W / 2, 520, { size: 64, fam: F.zh, w: 900, align: 'center', c: C.white, a: big, ab: 2 });
    txt(en, W / 2, 584, { size: 26, fam: F.disp, w: 600, align: 'center', c: C.argued, a: big * 0.95 });
  }
  if (toSmall > 0) txt(zh, 140, 350, { size: 24, fam: F.zh, w: 700, c: C.argued, a: toSmall * fin(S) * 0.9 });
}
/* a node of a little state diagram */
function node(x, y, label, a, col = C.white, r = 30) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, r, col, a, 2.5);
  txt(label, x, y + 11, { size: 30, fam: F.mono, w: 700, align: 'center', c: col, a });
}
function loopArrow(x, y, a, col = C.white, r = 30) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y - r - 22, 22, Math.PI * 0.85, Math.PI * 2.15); ctx.stroke(); ctx.restore();
  const ex = x + 22 * Math.cos(Math.PI * 2.15), ey = y - r - 22 + 22 * Math.sin(Math.PI * 2.15);
  arrow(ex - 6, ey - 8, ex, ey, col, a, 2.5);
}
function hop(x1, x2, y, a, col = C.white, r = 30) { arrow(x1 + r + 6, y, x2 - r - 8, y, col, a, 2.5); }
/* the three tiers of evidence, as a legend row */
function tiers(cx, y, a, o = {}) {
  if (a <= 0.003) return;
  const items = [[C.lean, STR.en.lean || 'LEAN ✓', o.lean || 'theorem checked by Lean', '定理'],
    [C.cyan, 'NUM', o.num || 'computed on screen', '计算'], [C.argued, 'MODEL', o.model || 'philosophical reading', '诠释']];
  const ws = items.map(([, h, en, zh]) => tw(h, 16, F.mono, 700, 1) + 20 + 12 + tw(en, 20, F.mono, 700) + 10 + tw(zh, 20, F.zh, 700));
  const gap = 56, total = ws.reduce((s, w) => s + w, 0) + gap * 2;
  let x = cx - total / 2;
  items.forEach(([col, h, en, zh], i) => {
    const wh = tw(h, 16, F.mono, 700, 1) + 20;
    fillBox(x, y - 22, wh, 30, col, a);
    txt(h, x + 10, y - 1, { size: 16, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
    txt(en, x + wh + 12, y, { size: 20, fam: F.mono, w: 700, c: col, a });
    txt(zh, x + wh + 12 + tw(en, 20, F.mono, 700) + 10, y + 1, { size: 20, fam: F.zh, w: 700, c: col, a });
    x += ws[i] + gap;
  });
}

const CHAPTERS = [
  ['NO ORIGIN', '无绝对原点'], ['DAO · NAME', '道名边界'], ['REPAIR', '辩证修复'],
  ['OTHER MINDS', '他心'], ['MEMORY', '记忆'], ['RECIPROCITY', '恕与兼爱']
];
function chapterChips(y, p, a) {
  const w = 250, gap = 20, x0 = W / 2 - (6 * w + 5 * gap) / 2;
  CHAPTERS.forEach(([en, zh], i) => {
    const b = a * clamp(p * 6 - i * 0.7);
    if (b <= 0.003) return;
    const x = x0 + i * (w + gap);
    panel(x, y - 46, w, 92, b, C.cyan);
    txt(`CH ${i + 1}`, x + 18, y - 16, { size: 16, fam: F.mono, w: 700, c: C.cyan, a: b, ls: 2 });
    txt(en, x + 18, y + 14, { size: 22, fam: F.disp, w: 700, c: C.white, a: b });
    txt(zh, x + w - 16, y + 34, { size: 20, fam: F.zh, w: 700, align: 'right', c: mix(C.cyan, C.white, 0.4), a: b });
  });
}

/* ---------- OPEN: an observer cuts the world into fibers ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, 'Six chapters', 'lean'], [2, null, 'argued']]);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.2) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 600, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
    txt(DATA.book.title.zh, W / 2, 668, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: ta * 0.9 });
    txt(DATA.book.title.en, W / 2, 708, { size: 22, fam: F.disp, w: 600, align: 'center', c: C.cyan, a: ta * 0.8 });
  }
  /* a state space X of 24 points; the readout q sorts them into six fibers */
  const g = at(S, 0, 0.8, 0.6) * out;
  if (g > 0) {
    const cols = 6, rows = 4, dx = 150, dy = 58, x0 = W / 2 - 2.5 * dx, y0 = 270;
    const cut = Q(S, 0, 'cut it into fibers', 1.2);
    for (let c = 0; c < cols; c++) {
      const col = c % 2 ? C.mag : C.cyan;
      box(x0 + c * dx - 40, y0 - 34, 80, (rows - 1) * dy + 68, col, g * ease(cut) * 0.85, 1.2, rgba(col, 0.06 * cut));
      txt('b' + sb(c + 1), x0 + c * dx, y0 + (rows - 1) * dy + 76, { size: 24, fam: F.math, w: 700, align: 'center', c: col, a: g * ease(cut) });
      for (let r = 0; r < rows; r++) {
        const jx = (rnd(c, r) - 0.5) * 120 * (1 - ease(cut)), jy = (rnd(r + 9, c) - 0.5) * 50 * (1 - ease(cut));
        dot(x0 + c * dx + jx, y0 + r * dy + jy, 9, cut > 0.5 ? (c % 2 ? 'm' : 'c') : 'w', g);
      }
    }
    txt('X', x0 - 110, y0 + 1.5 * dy + 12, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: g });
    txt('q : X → B', x0 + 5 * dx + 110, y0 + 1.5 * dy - 4, { size: 28, fam: F.math, w: 700, c: C.white, a: g * ease(cut) });
    txt('fiber q⁻¹(b)', x0 + 5 * dx + 110, y0 + 1.5 * dy + 34, { size: 22, fam: F.mono, c: C.cyan, a: g * ease(cut) });
  }
  chapterChips(640, Q(S, 1, 'six cuts', 2.0), out);
  tiers(W / 2, 790, at(S, 2, 0.6) * out);
};

/* ---------- CH 1: no absolute origin, differences survive ---------- */
SCENES.origin = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'lean'], [2, null, 'computed']]);
  head(S, 1, '参照、比较与概念切分', 'Reference, Comparison, and Conceptual Cuts');
  modelTag(S, 'LEIBNIZ–CLARKE', at(S, 1, 0.6));
  const a0 = clamp((u - 0.2) / 0.6) * out, ly = 490;
  const NX = k => 300 + 112 * k;
  line(NX(-0.6), ly, NX(10.6), ly, C.dim, a0, 2);
  for (let k = 0; k <= 10; k++) {
    line(NX(k), ly - 9, NX(k), ly + 9, C.dim, a0, 2);
    txt(String(k), NX(k), ly + 40, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: a0 });
  }
  txt('absolute positions:', 1530, ly - 6, { size: 17, fam: F.mono, c: C.dim, a: a0 });
  txt('not visible inside', 1530, ly + 20, { size: 17, fam: F.mono, c: C.dim, a: a0 });
  /* the shift: 0 → 3 as the world moves, back while the theorem is stated, 0 → 3 again for the example */
  const s = 3 * (ease(Q(S, 0, 'shifted the whole world', 1.6)) - ease(at(S, 1, 1.6, 0.3)) + ease(Q(S, 2, 'shift two and one by three', 1.6)));
  const px = NX(ORIGIN.x + s), py = NX(ORIGIN.y + s);
  if (s > 0.02) {
    ring(NX(ORIGIN.x), ly, 12, C.dim, a0 * 0.7 * clamp(s), 1.5);
    ring(NX(ORIGIN.y), ly, 12, C.dim, a0 * 0.7 * clamp(s), 1.5);
  }
  dot(px, ly, 18, 'c', a0); dot(py, ly, 18, 'm', a0);
  txt('x', px, ly - 28, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a: a0 });
  txt('y', py, ly - 28, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a: a0 });
  txt(`shift c = +${s.toFixed(2)}`, 1530, ly - 70, { size: 22, fam: F.mono, w: 700, c: C.white, a: a0 * clamp(s * 4) });
  /* the gap x − y: the focus of line 2 */
  const gp = Q(S, 2, 'Differences survive', 0.6) * out;
  if (gp > 0) {
    const by = ly - 74;
    line(py, by, px, by, C.now, gp, 3); line(py, by - 10, py, by + 10, C.now, gp, 3); line(px, by - 10, px, by + 10, C.now, gp, 3);
    txt('x − y', (px + py) / 2, by - 14, { size: 22, fam: F.math, w: 700, align: 'center', c: C.now, a: gp });
  }
  const cp = Q(S, 2, 'five minus four', 0.6) * out;
  txt(`(${ORIGIN.x}, ${ORIGIN.y})  +  ${ORIGIN.c}  =  (${ORIGIN.x + ORIGIN.c}, ${ORIGIN.y + ORIGIN.c})        ${ORIGIN.x} − ${ORIGIN.y}  =  ${ORIGIN.gap0}  =  ${ORIGIN.x + ORIGIN.c} − ${ORIGIN.y + ORIGIN.c}`,
    W / 2, 360, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: cp });
  /* the theorem */
  const tp = at(S, 1, 0.6) * out;
  if (tp > 0) {
    panel(200, 590, 1520, 222, tp, C.lean, 'INVARIANT ORIGIN · 原点重构障碍');
    txt('G acts pretransitively on the origins A,  A nontrivial,  readout (g • a) = readout a', 240, 662, { size: 26, fam: F.math, c: C.white, a: tp * Q(S, 1, 'if shifts move any origin', 0.5) });
    txt('⟹   ∀ a b,  readout a = readout b', 240, 716, { size: 38, fam: F.math, w: 700, c: C.white, a: tp * Q(S, 1, 'is constant', 0.5), ab: 1 });
    txt('(so no decoder Y → A, no duplicator)', 990, 716, { size: 20, fam: F.mono, c: C.dim, a: tp * Q(S, 1, 'is constant', 0.5, 0.4) });
    leanTag(240, 768, G.origin, tp * Q(S, 1, 'Lean proves', 0.5, 0.3));
  }
};

/* ---------- CH 2: the Dao-name boundary and relative negation ---------- */
SCENES.dao = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'lean'], [2, null, 'computed']]);
  head(S, 2, '道可道与名可名', 'The Dao That Can Be Named');
  modelTag(S, 'LAOZI · CHAPTER 1', at(S, 1, 0.6));
  quote(S, '道可道，非常道；名可名，非常名。', 'The Dao that can be told is not the constant Dao; the name that can be named is not the constant name.',
    clamp((u - 0.3) / 0.6) * out, at(S, 1, 0.6));
  /* four states; the horizon U = {s1, s2, s3} widens to U' = X when the fourth is admitted */
  const ca = at(S, 1, 0.6, 0.2) * out;
  if (ca > 0) {
    const cx = k => 250 + (k - 1) * 170, cy = 560, cw = 130, ch = 96;
    const grow = ease(Q(S, 2, 'Admit a fourth', 1.0));
    const named = Q(S, 2, 'Name one of three states', 0.5);
    const hx0 = cx(1) - cw / 2 - 18, hx1 = lerp(cx(3), cx(4), grow) + cw / 2 + 18;
    ctx.save(); ctx.setLineDash([12, 8]); box(hx0, cy - ch / 2 - 18, hx1 - hx0, ch + 36, C.cyan, ca, 2); ctx.restore();
    txt(grow < 0.5 ? 'horizon H = U = {s₁, s₂, s₃}' : "horizon U′ = U ∪ {s₄}", hx0, cy - ch / 2 - 32, { size: 22, fam: F.math, w: 700, c: C.cyan, a: ca });
    for (let k = 1; k <= 4; k++) {
      const inP = DAO.P.includes(k), inU = DAO.U.includes(k);
      const inside = inU || grow > 0.5;
      const col = inP ? C.cyan : inside ? C.mag : C.dim;
      box(cx(k) - cw / 2, cy - ch / 2, cw, ch, col, ca * (inside ? 1 : 0.6), inP ? 2.5 : 1.6, inP ? rgba(C.cyan, 0.16) : 'rgba(4,10,24,0.6)');
      txt('s' + sb(k), cx(k), cy + 14, { size: 38, fam: F.math, w: 700, align: 'center', c: inP ? C.white : col, a: ca * (inside ? 1 : 0.6) });
    }
    txt('C = P', cx(1), cy + ch / 2 + 44, { size: 24, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ca * (1 - named) });
    txt('P', cx(1), cy + ch / 2 + 44, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ca * named });
    /* the remainder, then not-P */
    const rx1 = lerp(cx(3), cx(4), grow) + cw / 2;
    line(cx(2) - cw / 2, cy + ch / 2 + 22, rx1, cy + ch / 2 + 22, C.mag, ca, 2.5);
    txt('H ∖ C ≠ ∅', (cx(2) + cx(3)) / 2, cy + ch / 2 + 54, { size: 24, fam: F.math, w: 700, align: 'center', c: C.mag, a: ca * (1 - named) });
    txt('not-P', (cx(2) - cw / 2 + rx1) / 2, cy + ch / 2 + 54, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ca * named });
  }
  /* the theorems, right column */
  const t1 = at(S, 1, 0.6) * out;
  txt('C ⊂ H  ⟺  C ⊆ H  ∧  (H ∖ C) ≠ ∅', 980, 470, { size: 40, fam: F.math, w: 700, c: C.white, a: t1 * Q(S, 1, 'a concept inside its horizon', 0.5), ab: 1 });
  leanTag(980, 530, G.boundary, t1 * Q(S, 1, 'nonempty remainder', 0.5));
  const t2 = Q(S, 2, 'not-P is the other two', 0.5) * out, t3 = Q(S, 2, 'grows by exactly', 0.5) * out;
  txt(`U ∖ P  =  ${sset(DAO.negU)}`, 980, 640, { size: 32, fam: F.math, w: 700, c: C.white, a: t2 });
  txt("U′ ∖ P  =  (U ∖ P) ∪ (U′ ∖ U)", 980, 692, { size: 32, fam: F.math, w: 700, c: C.white, a: t3 });
  txt(`=  ${sset(DAO.negU)} ∪ ${sset(DAO.added)}  =  ${sset(DAO.negX)}`, 1102, 740, { size: 30, fam: F.math, w: 700, c: C.now, a: Q(S, 2, 'that state', 0.5) * out });
  leanTag(980, 794, G.expansion, t3);
};

/* ---------- CH 3: carry witness and minimal dialectical repair ---------- */
SCENES.dialectic = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'computed'], [3, null, 'lean']]);
  head(S, 3, '自指、不动点与辩证最小修复', 'Self-Reference, Fixed Points, and Minimal Dialectical Repair');
  modelTag(S, 'HEGEL · DETERMINATE NEGATION', at(S, 1, 0.6));
  const d0 = at(S, 1, 0.6) * out;
  const NXs = [250, 450, 650], ny = 520;
  /* the old cut A = {0, 1}, B = {2}; the repair splits A into (A, A) and (A, B) */
  const split = ease(Q(S, 3, 'joint readout', 1.0));
  if (d0 > 0) {
    const fy = ny - 62, fh = 124;
    box(NXs[0] - 56, fy, lerp(NXs[1] - NXs[0] + 112, 112, split), fh, C.cyan, d0, 1.6, rgba(C.cyan, 0.06));
    if (split > 0) box(NXs[1] - 56, fy, 112, fh, C.cyan, d0 * split, 1.6, rgba(C.cyan, 0.06));
    box(NXs[2] - 56, fy, 112, fh, C.mag, d0, 1.6, rgba(C.mag, 0.06));
    txt(split > 0.5 ? '(A, A)' : 'A', lerp((NXs[0] + NXs[1]) / 2, NXs[0], split), fy - 14, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: d0 });
    txt('(A, B)', NXs[1], fy - 14, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: d0 * split });
    txt(split > 0.5 ? '(B, B)' : 'B', NXs[2], fy - 14, { size: 26, fam: F.math, w: 700, align: 'center', c: C.mag, a: d0 });
    const ap = Q(S, 1, 'Zero goes to one', 0.6) * out;
    hop(NXs[0], NXs[1], ny, ap * Q(S, 1, 'Zero goes to one', 0.4));
    hop(NXs[1], NXs[2], ny, ap * Q(S, 1, 'one to two', 0.4));
    loopArrow(NXs[2], ny + 8, ap * Q(S, 1, 'two stays', 0.4), C.white);
    for (let x = 0; x < 3; x++) node(NXs[x], ny, String(x), d0, C.white);
    txt('F : 0 ↦ 1,  1 ↦ 2,  2 ↦ 2', 160, ny + 110, { size: 24, fam: F.math, w: 700, c: C.white, a: ap });
    txt('q = (A, A, B)', 160, ny + 148, { size: 24, fam: F.math, w: 700, c: C.white, a: ap * Q(S, 1, 'two reads B', 0.5) });
  }
  /* the table */
  const cols = [['x', 870], ['F x', 990], ['q x', 1120], ['q (F x)', 1280], ['(q x, q (F x))', 1530]];
  const show = [d0, d0, Q(S, 1, 'zero and one read A', 0.5) * out, Q(S, 2, 'one step later', 0.5) * out, Q(S, 3, 'joint readout', 0.5) * out];
  const ty = 420, rh = 64;
  cols.forEach(([h, x], c) => txt(h, x, ty, { size: 22, fam: F.math, w: 700, align: 'center', c: c === 4 ? C.lean : C.cyan, a: show[c] }));
  line(820, ty + 18, 1700, ty + 18, C.dim, d0, 1.2);
  const cw = Q(S, 2, 'a carry witness', 0.5) * out * (1 - 0.4 * at(S, 3, 0.6));
  if (cw > 0) box(1280 - 70, ty + 26, 140, 2 * rh, C.now, cw, 2, rgba(C.now, 0.08));
  for (let x = 0; x < 3; x++) {
    const y = ty + 18 + rh * (x + 0.5) + 10;
    const vals = [String(x), String(REP.F[x]), REP.q[x], REP.next[x], `(${REP.syn[x].join(', ')})`];
    vals.forEach((v, c) => {
      const hot = c === 3 && x < 2 && cw > 0.5;
      const col = c === 4 ? C.lean : hot ? (REP.next[x] === 'B' ? C.mag : C.now) : C.white;
      txt(v, cols[c][1], y, { size: c === 4 ? 28 : 30, fam: F.math, w: 700, align: 'center', c: col, a: show[c] });
    });
  }
  txt('carry witness (0, 1):  q 0 = q 1,  q (F 0) ≠ q (F 1)', 870, 650, { size: 24, fam: F.math, w: 700, c: C.now, a: cw });
  /* the theorem */
  const tp = at(S, 3, 0.6) * out;
  txt('carry witness  ⟹  ¬ Refines (q ∘ F) q', 870, 702, { size: 24, fam: F.math, w: 700, c: C.white, a: tp * Q(S, 3, 'keeping the old cut', 0.5) });
  txt('synthesis  =  conceptJoin (q, q ∘ F)', 870, 746, { size: 24, fam: F.math, w: 700, c: C.white, a: tp * Q(S, 3, 'least repair', 0.5) });
  txt('least common refinement', 1410, 744, { size: 18, fam: F.mono, w: 700, c: C.cyan, a: tp * Q(S, 3, 'least repair', 0.5, 0.3) });
  txt('here: 3 states, 3 classes', 1410, 804, { size: 18, fam: F.mono, w: 700, c: C.cyan, a: tp * Q(S, 3, 'now and next', 0.5) });
  leanTag(870, 804, G.repair, tp * Q(S, 3, 'Lean proves', 0.5, 0.3));
};

/* ---------- CH 4: zombie pairs and public causal activity ---------- */
SCENES.minds = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'lean'], [2, null, 'computed'], [3, 'the pair is not', 'lean']]);
  head(S, 4, '第一人称、感受质与他心问题', 'The First Person, Qualia, and Other Minds');
  modelTag(S, 'ZHUANGZI–HUIZI · HAO RIVER', at(S, 1, 0.6));
  quote(S, '子非鱼，安知鱼之乐？', 'You are not a fish; how do you know the joy of fish?', clamp((u - 0.3) / 0.6) * out, at(S, 1, 0.6));
  /* the theorem of line 1 */
  const t1 = at(S, 1, 0.6) * out;
  txt('inner = f ∘ public for some f   ⟺   ¬ ∃ x y,  public x = public y  ∧  inner x ≠ inner y', 160, 430, { size: 28, fam: F.math, w: 700, c: C.white, a: t1 * Q(S, 1, 'the inner readout', 0.5) });
  txt('(no zombie pair; X nonempty)', 160, 468, { size: 20, fam: F.mono, c: C.dim, a: t1 * Q(S, 1, 'no zombie pair', 0.5) });
  leanTag(560, 470, G.zombie, t1 * Q(S, 1, 'exactly when', 0.5));
  /* the four-state table */
  const ta = at(S, 2, 0.6) * out;
  const cols = [['state', 220], ['public', 400], ['inner', 570], ['probe', 740], ['public after', 940]];
  const show = [ta, ta, ta, Q(S, 3, 'A probe sends', 0.5) * out, Q(S, 3, 'the public readouts split', 0.5) * out];
  const ty = 580, rh = 46;
  cols.forEach(([h, x], c) => txt(h, x, ty, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: show[c] }));
  line(150, ty + 14, 1060, ty + 14, C.dim, ta, 1.2);
  const zp = Q(S, 2, 'share a public record', 0.5) * out;
  if (zp > 0) box(150, ty + 22, 910, 2 * rh, C.now, zp, 2, rgba(C.now, 0.07));
  for (let s = 0; s < 4; s++) {
    const y = ty + 14 + rh * (s + 0.5) + 10, pair = s < 2 && zp > 0.5;
    const vals = ['s' + sb(s), pubStr(MIND.pub[s]), MIND.phen[s] ? '1 joy' : '0 distress', `s${sb(MIND.probe[s])}`, pubStr(MIND.after[s])];
    vals.forEach((v, c) => {
      let col = C.white;
      if (pair && c === 2) col = MIND.phen[s] ? C.mag : C.cyan;
      if (pair && c === 4) col = s === 1 ? C.mag : C.cyan;
      txt(v, cols[c][1], y, { size: 24, fam: c === 2 ? F.mono : F.math, w: 700, align: 'center', c: col, a: show[c] });
    });
  }
  /* the right column: zombie pair, then the probe */
  const rx = 1110;
  txt('zombie pair (s₀, s₁)', rx, 620, { size: 28, fam: F.math, w: 700, c: C.now, a: zp });
  txt(`public:  ${pubStr(MIND.pub[0])} = ${pubStr(MIND.pub[1])}`, rx, 660, { size: 22, fam: F.math, c: C.white, a: zp * Q(S, 2, 'one is in distress', 0.5) });
  txt(`inner:  ${MIND.phen[0]} ≠ ${MIND.phen[1]}`, rx, 694, { size: 22, fam: F.math, c: C.white, a: zp * Q(S, 2, 'one in joy', 0.5) });
  const pp = Q(S, 3, 'the public readouts split', 0.5) * out;
  txt(`after the probe:  ${pubStr(MIND.after[0])} ≠ ${pubStr(MIND.after[1])}`, rx, 740, { size: 22, fam: F.math, w: 700, c: C.mag, a: pp });
  txt('causally active  ⟹  not dynamically equivalent', rx, 776, { size: 22, fam: F.math, w: 700, c: C.white, a: Q(S, 3, 'not dynamically equivalent', 0.5) * out });
  leanTag(rx - 20, 818, G.active, Q(S, 3, 'not dynamically equivalent', 0.5, 0.3) * out, 18);
};

/* ---------- CH 5: memory is the earliest future witness ---------- */
SCENES.memory = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'computed'], [3, null, 'lean']]);
  head(S, 5, '记忆、遗忘与经验时间', 'Memory, Forgetting, and Experienced Time');
  modelTag(S, 'LOCKE · ESSAY II.XXVII', at(S, 1, 0.6));
  const d0 = at(S, 1, 0.6) * out;
  const NXs = [250, 450, 650], ny = 520;
  if (d0 > 0) {
    const fy = ny - 62, fh = 124;
    box(NXs[0] - 56, fy, NXs[1] - NXs[0] + 112, fh, C.cyan, d0, 1.6, rgba(C.cyan, 0.06));
    box(NXs[2] - 56, fy, 112, fh, C.mag, d0, 1.6, rgba(C.mag, 0.06));
    txt('A', (NXs[0] + NXs[1]) / 2, fy - 14, { size: 28, fam: F.math, w: 700, align: 'center', c: C.cyan, a: d0 * Q(S, 1, 'both read A', 0.5) });
    txt('B', NXs[2], fy - 14, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a: d0 * Q(S, 1, 'both read A', 0.5) });
    loopArrow(NXs[0], ny + 8, d0 * Q(S, 1, 'Zero stays', 0.4));
    hop(NXs[1], NXs[2], ny, d0 * Q(S, 1, 'one moves to two', 0.4));
    loopArrow(NXs[2], ny + 8, d0 * Q(S, 1, 'two stays', 0.4));
    for (let x = 0; x < 3; x++) node(NXs[x], ny, String(x), d0);
    txt('F : 0 ↦ 0,  1 ↦ 2,  2 ↦ 2      q = (A, A, B)', 160, ny + 110, { size: 24, fam: F.math, w: 700, c: C.white, a: d0 * Q(S, 1, 'both read A', 0.5) });
  }
  /* itineraries q (F^k x), k = 0..4, revealed step by step during line 2 */
  const ga = at(S, 2, 0.5) * out, kx = k => 1050 + 128 * k, ry = x => 470 + 66 * x;
  txt('k =', 900, 420, { size: 22, fam: F.math, w: 700, c: C.cyan, a: ga });
  for (let k = 0; k < MEM.K; k++) txt(String(k), kx(k), 420, { size: 22, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ga });
  const L2 = lineAt(S, 2), reveal = clamp((u - L2.s) / Math.max(0.5, phraseAt(S, 2, 'so they first differ') - L2.s));
  const hit = Q(S, 2, 'first differ at step one', 0.4) * out;
  for (let x = 0; x < 3; x++) {
    txt(`x = ${x}`, 900, ry(x) + 10, { size: 22, fam: F.math, w: 700, c: x < 2 ? C.white : C.dim, a: ga });
    for (let k = 0; k < MEM.K; k++) {
      const p = ga * clamp(reveal * MEM.K * 1.2 - k);
      const v = MEM.itin[x][k], hot = hit > 0 && x < 2 && k === MEM.first(0, 1);
      box(kx(k) - 46, ry(x) - 26, 92, 52, hot ? C.now : v === 'A' ? C.cyan : C.mag, p * (x < 2 ? 1 : 0.55), hot ? 2.5 : 1.2, hot ? rgba(C.now, 0.14) : 'rgba(4,10,24,0.6)');
      txt(v, kx(k), ry(x) + 11, { size: 28, fam: F.math, w: 700, align: 'center', c: hot ? C.now : C.white, a: p * (x < 2 ? 1 : 0.55) });
    }
  }
  txt('first mismatch of 0 and 1:  k = ' + MEM.first(0, 1), 900, 690, { size: 26, fam: F.math, w: 700, c: C.now, a: hit });
  /* the theorem */
  const tp = at(S, 3, 0.6) * out;
  txt('q x = q y  ⟹  ( dist x y = some d  ⟺  0 < d  ∧  itin x d ≠ itin y d  ∧  ∀ j < d,  itin x j = itin y j )',
    160, 742, { size: 25, fam: F.math, w: 700, c: C.white, a: tp * Q(S, 3, 'the memory distance', 0.5) });
  txt('dist = shortestDistance,  itin = completeItinerary          here:  dist 0 1 = some 1', 160, 776, { size: 19, fam: F.mono, c: C.dim, a: tp * Q(S, 3, 'earliest future mismatch', 0.5) });
  leanTag(160, 828, G.memory, tp * Q(S, 3, 'Lean proves', 0.5, 0.3), 20);
};

/* ---------- CH 6: role swaps, permutations and role orbits ---------- */
SCENES.reciprocity = S => {
  const u = S.u, out = fin(S);
  badgeQ(S, [[0, null, 'argued'], [1, null, 'lean'], [2, null, 'computed']]);
  head(S, 6, '恕道、墨家兼爱与跨传统普遍价值', 'Confucian Reciprocity, Mohist Impartial Care, and Universal Values');
  modelTag(S, 'CONFUCIUS · MOZI', at(S, 1, 0.6));
  /* the 3 × 3 grid of (actor i, recipient j), coloured by orbit from line 2 */
  const ga = at(S, 0, 0.6, 0.6) * out, oa = Q(S, 2, 'form two orbits', 0.6) * out, ra = Q(S, 3, 'only role one may demand', 0.5) * out;
  const gx = j => 300 + (j - 1) * 130, gy = i => 450 + (i - 1) * 110;
  txt('recipient j →', gx(1) - 20, 350, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: ga });
  txt('actor i ↓', 140, 350, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: ga });
  for (const i of ROLE.I) {
    txt(String(i), 200, gy(i) + 10, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ga });
    txt(String(i), gx(i), 392, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ga });
    for (const j of ROLE.I) {
      const o = ROLE.orbitOf(i, j), col = o === ROLE.orbitOf(1, 1) ? C.cyan : C.mag;
      const c = oa > 0 ? col : C.dim;
      box(gx(j) - 56, gy(i) - 46, 112, 92, c, ga, oa > 0 ? 2 : 1.2, rgba(c, 0.08 * oa));
      txt(`(${i}, ${j})`, gx(j), gy(i) - (ra > 0 ? 6 : -8), { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: ga });
      if (ra > 0) {
        const v = ROLE.ego(i, j);
        txt(v ? 'T' : 'F', gx(j), gy(i) + 30, { size: 24, fam: F.mono, w: 700, align: 'center', c: v ? C.now : C.dim, a: ra });
      }
    }
  }
  /* the swap (1 2) sends (1, 2) to (2, 1): the rule "i = 1" changes value */
  const sw = Q(S, 3, 'swap one and two', 0.5) * out;
  if (sw > 0) {
    box(gx(2) - 62, gy(1) - 52, 124, 104, C.now, sw, 3);
    box(gx(1) - 62, gy(2) - 52, 124, 104, C.now, sw, 3);
    txt('τ₁₂ :  (1, 2)  ↔  (2, 1)', 140, gy(3) + 96, { size: 24, fam: F.math, w: 700, c: C.now, a: sw });
  }
  /* the theorem, right column */
  const tx = 780, t1 = at(S, 1, 0.6) * out;
  txt('∀ i j,  rule invariant under the swap (i j)', tx, 440, { size: 28, fam: F.math, w: 700, c: C.white, a: t1 * Q(S, 1, 'swap invariance', 0.5) });
  txt('⟺  ∀ σ ∈ Perm I,  rule invariant under σ', tx, 490, { size: 28, fam: F.math, w: 700, c: C.white, a: t1 * Q(S, 1, 'full permutation invariance', 0.5) });
  txt('⟺  rule factors through the role-orbit quotient', tx, 540, { size: 28, fam: F.math, w: 700, c: C.white, a: t1 * Q(S, 1, 'orbit factorization', 0.5) });
  txt('(I finite)', tx + 700, 440, { size: 20, fam: F.mono, c: C.dim, a: t1 * Q(S, 1, 'finitely many roles', 0.5) });
  leanTag(tx, 598, G.roles, t1 * Q(S, 1, 'are equivalent', 0.5));
  const sizes = ROLE.orbits.map(o => o.length).sort((a, b) => a - b);
  txt(`τ₁₂, τ₂₃ generate all ${ROLE.perms.length} permutations;   ${ROLE.pairs.length} pairs  =  ${sizes[0]} (self)  +  ${sizes[1]} (others)`,
    tx, 680, { size: 24, fam: F.math, w: 700, c: C.cyan, a: oa });
  txt(`R (i, j) := i = 1:    R (1, 2) = ${ROLE.ego(1, 2) ? 'T' : 'F'}   ≠   ${ROLE.ego(2, 1) ? 'T' : 'F'} = R (2, 1)   ⟹   not swap-invariant`,
    tx, 740, { size: 24, fam: F.math, w: 700, c: C.now, a: Q(S, 3, 'true becomes false', 0.5) * out });
};

/* ---------- CLOSE: the ledger ---------- */
SCENES.close = S => {
  const u = S.u, a = clamp((u - 0.1) / 0.9) * clamp((S.d - u) / 1.2);
  badgeQ(S, [[0, null, 'lean']]);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.25 * a, cx: W / 2, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, W / 2, 200, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, W / 2, 282, { size: 62, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, W / 2, 336, { size: 32, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((u - 0.9) / 0.8) * a;
  txt(`FILM · ${f.title.toUpperCase()}`, W / 2, 392, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, W / 2, 428, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  tiers(W / 2, 486, p2, { lean: '8 theorems', num: '6 examples', model: '6 readings' });
  const p3 = clamp((u - 1.6) / 0.8) * a;
  const y = leanList(W / 2, 546, p3, { align: 'center', size: 17, gap: 33 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, W / 2, y + 6, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE5, [[0, 4, t * 0.21], [1, 3, t * 0.17], [2, 4, t * 0.13], [3, 4, t * 0.19], [0, 2, t * 0.07]], { scale: 1.9, rx: 0.3, ry: t * 0.05, a: 0.32, lw: 1.3, camZ: 7, cy: 380 });
  txt(`${DATA.book.code} · FILM`, W / 2, 210, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 360, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), W / 2, 456, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 520, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.cyan });
  bloom(0.55);
  chapterChips(650, 1, 1);
  tiers(W / 2, 790, 1, { lean: '8 theorems', num: '6 examples', model: '6 readings' });
  hud(t, 1200, 2, TL.scenes[2]);
  post(3);
};
