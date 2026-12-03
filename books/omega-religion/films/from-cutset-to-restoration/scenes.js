/* Film · From Cutset to Restoration · 从断集到复原 (book omega-religion, chapters 1–6).
   One scene per main chapter: a finite example small enough to check by hand, then the chapter's core theorem as
   frozen in trureturing (film.json "lean"). Every number on screen is computed here, exactly, by brute force over
   the finite carriers of the book's worked examples, and FILM.init re-checks each claim the narration makes (a
   failure is a page error, which stops the render):
     ch1  supports {c0,c1,c3}, {c0,c2,c3}; cut ⟺ hits every minimal support; least cut = least hitting set = 1
          (source_cutset_hitting_duality; example ex-relig-ch01-twelve-links-cutset-and-three-jewel-gluing)
     ch2  rope/snake/stick/stream under q_J (glance) and q_K (lamp); ker⟨q_J,q_K⟩ = ker q_J ⊓ ker q_K = Id
          (least_common_readout_refinement; ex-relig-ch02-rope-snake-and-two-tier-readout)
     ch3  F(s,e) = (s xor e, s), q(s,e) = e on Bool²; the completion kernel is ⋂ₙ of the pulled-back kernels
          (completion_kernel_eq_iterated_pullback_intersection; ex-relig-ch03-two-bit-seed-perfuming-and-periodic-cycle)
     ch4  Γ = the four Boolean functions of a, target b, involution (a,b) ↦ (a,¬b), candidate a xor b
          (structured_negation_escape_chain; ex-relig-ch04-apophatic-chain-and-blind-pair)
     ch5  check v(a,b) = a, obligation o(a,b) = b: all four maps Bool → Bool fail
          (verification_collision_contract_incomplete; ex-relig-ch05-letter-vs-spirit-and-testimony-chain)
     ch6  Bool, identity = id, value constant, harm = not, repair = id: the countermodel inside the Lean theorem
          (identity_restoration_implies_compensation_with_converse_countermodel; ex-relig-ch06-job-restoration-…)
   The religious labels (ignorance, seed, ritual, …) are the book's MODEL readings and are tagged so on screen. */
'use strict';

/* ---------- layout: left column for the worked example, right column for computed notes and the theorem ---------- */
const LX = 120, LW = 960, RX = 1120, RW = 640, YB = 840;

const GID = {
  cut: 'D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality',
  rope: 'D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement',
  seed: 'D5/S3/ObserverMemory/Trajectories/CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection',
  blind: 'D5/S3/ConceptDynamics/Negation/InvolutiveBlindResidual.structured_negation_escape_chain',
  letter: 'D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete',
  restore: 'D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel'
};

/* ---------- the six worked examples, computed exactly ---------- */
const EX = (() => {
  const range = n => Array.from({ length: n }, (_, i) => i);
  const subsets = n => range(1 << n).map(m => range(n).filter(i => (m >> i) & 1));
  const sub = (T, S) => T.every(i => S.includes(i));

  /* ch1 · sources c0 ignorance, c1 contact, c2 proliferation, c3 craving; provable = contains a listed support */
  const SUPPORTS = [[0, 1, 3], [0, 2, 3]];
  const provable = set => SUPPORTS.some(s => sub(s, set));
  const all4 = subsets(4);
  const minimal = all4.filter(S => provable(S) && all4.every(T => !(T.length < S.length && sub(T, S)) || !provable(T)));
  const isCut = R => !provable(range(4).filter(i => !R.includes(i)));
  const hits = (R, S) => S.some(i => R.includes(i));
  const hitsAll = R => minimal.every(S => hits(R, S));
  const cut = {
    supports: SUPPORTS, minimal, isCut, hits, hitsAll, all: all4,
    removals: [[1], [0], [3], [1, 2]],                      // in the order the narration names them
    resilience: Math.min(...all4.filter(isCut).map(R => R.length)),
    minHitting: Math.min(...all4.filter(hitsAll).map(R => R.length))
  };

  /* ch2 · the rope-and-snake readouts */
  const ker = f => range(f.length).map(i => range(f.length).map(j => f[i] === f[j]));
  const J = ['coiled', 'coiled', 'straight', 'coiled'], K = ['fiber', 'scales', 'fiber', 'sheen'];
  const rope = {
    states: ['rope', 'snake', 'stick', 'stream'], zh: ['绳', '蛇', '木棍', '溪流'], J, K,
    kJ: ker(J), kK: ker(K), kJK: ker(J.map((v, i) => v + '|' + K[i]))
  };

  /* ch3 · two-bit seed perfuming */
  const SE = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const Fm = ([s, e]) => [s ^ e, s], q3 = x => x[1];
  const iter = (x, n) => { let y = x; for (let k = 0; k < n; k++) y = Fm(y); return y; };
  const idx = x => SE.findIndex(y => y[0] === x[0] && y[1] === x[1]);
  const HOR = 24;
  const itin = SE.map(x => range(HOR).map(t => q3(iter(x, t))));
  const seed = {
    SE, Fm, q: q3, iter, idx, itin,
    k0: ker(SE.map(q3)), k1: ker(SE.map(x => q3(Fm(x)))),
    kC: range(4).map(i => range(4).map(j => itin[i].every((v, t) => v === itin[j][t])))
  };

  /* ch4 · four states (a, b), b = 1 is "+" */
  const AB = [[0, 1], [0, 0], [1, 1], [1, 0]];
  const GAMMA = [() => 0, () => 1, x => x[0], x => 1 - x[0]];
  const nu = ([a, b]) => [a, 1 - b], target = x => x[1], cand = x => x[0] ^ x[1], current = () => 0;
  const pairs = [];
  range(4).forEach(i => range(4).forEach(j => pairs.push([i, j])));
  const jointKer = ([i, j]) => GAMMA.every(d => d(AB[i]) === d(AB[j]));
  const residual = pairs.filter(([i, j]) => current(AB[i]) === current(AB[j]) && jointKer([i, j]) && target(AB[i]) !== target(AB[j]));
  const blind = { AB, GAMMA, nu, target, cand, current, residual, jointKer, pairs };

  /* ch5 · ritual check and obligation on Bool² */
  const V = x => x[0], O = x => x[1];
  const CONTRACTS = [['c ≡ 0', () => 0], ['c ≡ 1', () => 1], ['c = id', b => b], ['c = ¬', b => 1 - b]];
  const letter = {
    states: SE, V, O, CONTRACTS,
    fails: CONTRACTS.map(([, c]) => SE.filter(x => c(V(x)) !== O(x)).map(idx))
  };

  /* ch6 · the countermodel: identity = id, value constant, harm = not; repair id (A) or not (B) */
  const restore = {
    X: [false, true], harm: x => !x, repairA: x => x, repairB: x => !x, identity: x => x, value: () => '()'
  };
  return { cut, rope, seed, blind, letter, restore, range, idx };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS, bad = m => E.push('worked example: ' + m);
  /* ch1 */
  const c = EX.cut, same = (A, B) => A.length === B.length && A.every(i => B.includes(i));
  if (c.minimal.length !== 2 || !c.supports.every(s => c.minimal.some(m => same(m, s)))) bad('ch1 minimal supports changed');
  if (c.all.some(R => c.isCut(R) !== c.hitsAll(R))) bad('ch1 cut ⟺ hits every minimal support fails');
  if (c.resilience !== 1 || c.minHitting !== 1) bad('ch1 least cut is not 1');
  const expect1 = [false, true, true, true];
  c.removals.forEach((R, k) => { if (c.isCut(R) !== expect1[k]) bad(`ch1 removal ${R} misjudged`); });
  /* ch2 */
  const r = EX.rope, n = 4;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (r.kJK[i][j] !== (r.kJ[i][j] && r.kK[i][j])) bad('ch2 joint kernel is not the meet');
    if (r.kJK[i][j] !== (i === j)) bad('ch2 joint readout is not injective');
  }
  if (!(r.kJ[0][1] && r.kJ[1][3] && r.kK[0][2])) bad('ch2 fibres changed');
  /* ch3 */
  const s = EX.seed;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if (s.kC[i][j] !== (s.k0[i][j] && s.k1[i][j])) bad('ch3 completion kernel is not the two-step intersection');
    if (s.kC[i][j] !== (i === j)) bad('ch3 completion kernel is not the identity');
  }
  s.SE.forEach((x, i) => {
    const y = s.iter(x, 3);
    if (y[0] !== x[0] || y[1] !== x[1]) bad('ch3 F^3 is not the identity');
    const tail = s.itin[i].slice(1), next = s.itin[s.idx(s.Fm(x))];
    if (tail.some((v, t) => v !== next[t])) bad('ch3 itinerary shift fails');
  });
  if (s.q([0, 1]) !== s.q([1, 1]) || s.q(s.Fm([0, 1])) === s.q(s.Fm([1, 1]))) bad('ch3 divergence pair changed');
  /* ch4 */
  const b = EX.blind;
  b.AB.forEach(x => {
    const y = b.nu(x);
    if (b.GAMMA.some(d => d(y) !== d(x)) || b.current(y) !== b.current(x)) bad('ch4 vocabulary does not hide the involution');
    if (b.target(y) === b.target(x) || b.cand(y) === b.cand(x)) bad('ch4 target or candidate does not flip');
  });
  if (b.residual.length !== 4) bad('ch4 blind residual is not four ordered pairs');
  if (!b.residual.some(([i, j]) => b.cand(b.AB[i]) !== b.cand(b.AB[j]))) bad('ch4 no productive separation');
  if (!b.pairs.some(([i, j]) => b.jointKer([i, j]) && b.cand(b.AB[i]) !== b.cand(b.AB[j]))) bad('ch4 candidate inside the closure');
  /* ch5 */
  const l = EX.letter;
  if (l.fails.some(f => f.length === 0)) bad('ch5 some contract recovers the obligation');
  if (l.V([1, 0]) !== l.V([1, 1]) || l.O([1, 0]) === l.O([1, 1])) bad('ch5 collision pair changed');
  /* ch6 */
  const o = EX.restore;
  o.X.forEach(x => {
    if (o.value(o.repairA(o.harm(x))) !== o.value(x)) bad('ch6 compensation fails');
    if (o.identity(o.repairA(o.harm(x))) === o.identity(x)) bad('ch6 identity restored under repair = id');
    if (o.identity(o.repairB(o.harm(x))) !== o.identity(x)) bad('ch6 repair = not does not restore');
  });
});
Object.assign(FILM.speed, { open: 0.03, cut: 0.012, rope: 0.012, seed: 0.012, blind: 0.012, letter: 0.012, restore: 0.012, close: 0.025 });

/* ---------- text with one-level sub/superscripts: "q_J", "s_0^+", "F^{n}" ---------- */
function richParts(s) {
  const out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|_(\S)|\^(\S)|([^_^]+)/gu;
  let m;
  while ((m = re.exec(s))) {
    if (m[1] != null) out.push([m[1], 1]); else if (m[2] != null) out.push([m[2], -1]);
    else if (m[3] != null) out.push([m[3], 1]); else if (m[4] != null) out.push([m[4], -1]);
    else out.push([m[5], 0]);
  }
  return out;
}
function richW(s, size, fam = F.math, w = 400) {
  return richParts(s).reduce((acc, [t, k]) => acc + tw(t, k ? size * 0.64 : size, fam, w), 0);
}
function rich(s, x, y, o = {}) {
  const size = o.size || 28, fam = o.fam || F.math, w = o.w || 400;
  const parts = richParts(s), total = richW(s, size, fam, w);
  let cx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
  for (const [t, k] of parts) {
    const sz = k ? size * 0.64 : size;
    txt(t, cx, y + (k > 0 ? size * 0.2 : k < 0 ? -size * 0.4 : 0), Object.assign({}, o, { size: sz, fam, w, align: 'left' }));
    cx += tw(t, sz, fam, w);
  }
  return total;
}

/* ---------- shared pieces ---------- */
const OK = '✓', NO = '✗';
function sceneFade(S, inT = 0.6) { return clamp(S.u / inT) * clamp((S.d - S.u) / 0.5); }
function chapterHead(S, n, en, zh) {
  const a = sceneFade(S), lab = `CHAPTER ${n}`;
  txt(lab, LX, 200, { size: 22, fam: F.orb, w: 900, c: C.cyan, a, ls: 6 });
  txt(en, LX + tw(lab, 22, F.orb, 900, 6) + 26, 200, { size: 24, fam: F.disp, w: 700, c: C.white, a, ls: 1 });
  txt(zh, LX, 244, { size: 30, fam: F.zh, w: 700, c: C.white, a: a * 0.9 });
}
/* the book's interpretive mapping, always tagged as a model reading (violet) */
function modelLine(x, y, text, a) {
  if (a <= 0.003) return;
  const head = 'MODEL · 模型诠释', wh = tw(head, 15, F.zh, 700, 1) + 20;
  ctx.save(); ctx.globalAlpha = a; cutPath(x, y - 21, wh, 29, 8); ctx.fillStyle = C.argued; ctx.fill(); ctx.restore();
  txt(head, x + 10, y - 1, { size: 15, fam: F.zh, w: 700, c: C.bg, a, ls: 1 });
  txt(text, x + wh + 14, y, { size: 19, fam: F.math, w: 400, c: mix(C.argued, C.white, 0.6), a });
}
/* a panel of on-screen arithmetic (cyan) */
function numPanel(x, y, w, h, a, title) { panel(x, y, w, h, a, C.cyan, `${title} · COMPUTED HERE · 屏幕上的计算`); }
/* a Lean name broken at underscores to fit maxW */
function wrapName(name, size, maxW) {
  const parts = name.split('_'), out = [];
  let cur = '';
  parts.forEach((p, i) => {
    const piece = p + (i < parts.length - 1 ? '_' : '');
    if (cur && tw(cur + piece, size, F.mono, 700) > maxW) { out.push(cur); cur = piece; } else cur += piece;
  });
  if (cur) out.push(cur);
  return out;
}
/* the chapter's theorem, by full GID: the statement in the Lean signature's terms and a LEAN ✓ chip with its name;
   anchored to the bottom of the right column unless o.y is given */
function theoremPanel(gid, lines, a, o = {}) {
  if (a <= 0.003) return 0;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return 0; }
  const size = o.size || 24, lh = o.lh || 36, x = o.x || RX, w = o.w || RW;
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 16, F.mono, 700, 1) + 18;
  const names = wrapName(r.short, 19, w - 48 - wh - 12);
  const h = 50 + lines.length * lh + 14 + names.length * 26 + 30;
  const y = o.y || YB - h;
  panel(x, y, w, h, a, C.lean, 'THEOREM · 定理');
  lines.forEach((l, i) => rich(l, x + 24, y + 50 + 24 + i * lh, { size, fam: F.math, c: C.white, a: a * clamp((o.p == null ? 1 : o.p) * lines.length - i) }));
  const cy = y + 50 + lines.length * lh + 32;
  fillBox(x + 24, cy - 20, wh, 28, C.lean, a);
  txt(head, x + 33, cy, { size: 16, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  names.forEach((nm, i) => txt(nm, x + 24 + wh + 12, cy + i * 26, { size: 19, fam: F.mono, w: 700, c: C.lean, a }));
  txt(r.gid.split('.')[0], x + 24, cy + names.length * 26 + 2, { size: 12, fam: F.mono, c: C.dim, a });
  return y;
}
function mark(ok, x, y, a, size = 26) { txt(ok ? OK : NO, x, y, { size, fam: F.math, w: 700, align: 'center', c: ok ? C.cyan : C.mag, a }); }
/* a 4×4 kernel matrix: cell (i, j) lit when the pair lies in the kernel */
function kerMatrix(M, x, y, cell, a, col = C.cyan, lab = null) {
  if (a <= 0.003) return;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const cx = x + j * cell, cy = y + i * cell;
    if (M[i][j]) fillBox(cx + 3, cy + 3, cell - 6, cell - 6, col, a * 0.8);
    box(cx + 1, cy + 1, cell - 2, cell - 2, C.dim, a * 0.5, 1);
  }
  for (let k = 0; k < 4; k++) {
    txt(String(k + 1), x + k * cell + cell / 2, y - 8, { size: 14, fam: F.mono, align: 'center', c: C.dim, a });
    txt(String(k + 1), x - 10, y + k * cell + cell / 2 + 5, { size: 14, fam: F.mono, align: 'right', c: C.dim, a });
  }
  if (lab) rich(lab, x + 2 * cell, y + 4 * cell + 40, { size: 24, align: 'center', c: C.white, a });
}

/* ---------- the six chapters, as a strip (opening and poster) ---------- */
const CHAPTERS = [
  { zh: '缘起法界', en: 'DEPENDENT ORIGINATION', key: 'CUTSETS' },
  { zh: '中观二谛', en: 'TWO TRUTHS', key: 'ROPE AND SNAKE' },
  { zh: '唯识熏习', en: 'SEEDS', key: 'FUTURE ITINERARY' },
  { zh: '否定神学', en: 'APOPHATIC THEOLOGY', key: 'BLIND RESIDUAL' },
  { zh: '盟约誓愿', en: 'COVENANT', key: 'LETTER AND SPIRIT' },
  { zh: '神义复原', en: 'THEODICY', key: 'RESTORATION' }
];
const VOLS = [['VOL I', '缘起与二谛'], ['VOL II', '熏习与遮诠'], ['VOL III', '盟约与复原']];
const CW6 = 252, CG6 = 22, CX6 = (W - (6 * CW6 + 5 * CG6)) / 2;
function chapterStrip(y, a, marks = 1, each = () => 1) {
  if (a <= 0.003) return;
  for (let k = 0; k < 5; k++) { const gx = CX6 + (k + 1) * CW6 + k * CG6; line(gx, y + 100, gx + CG6, y + 100, C.cyan, a * 0.6, 2); }
  VOLS.forEach(([v, zh], k) => {
    const x0 = CX6 + 2 * k * (CW6 + CG6), x1 = x0 + 2 * CW6 + CG6;
    line(x0, y - 18, x1, y - 18, C.mag, a * 0.8, 2);
    txt(v, x0, y - 30, { size: 16, fam: F.orb, w: 700, c: C.mag, a, ls: 3 });
    txt(zh, x1, y - 30, { size: 18, fam: F.zh, w: 700, align: 'right', c: C.white, a: a * 0.85 });
  });
  CHAPTERS.forEach((ch, k) => {
    const b = a * each(k);
    if (b <= 0.003) return;
    const x = CX6 + k * (CW6 + CG6);
    panel(x, y, CW6, 200, b, C.cyan);
    txt(String(k + 1).padStart(2, '0'), x + 18, y + 58, { size: 44, fam: F.orb, w: 900, c: C.cyan, a: b });
    txt(ch.zh, x + 96, y + 52, { size: 30, fam: F.zh, w: 900, c: C.white, a: b });
    txt(ch.en, x + 18, y + 98, { size: 15, fam: F.mono, w: 700, c: C.white, a: b * 0.8, ls: 1 });
    txt(ch.key, x + 18, y + 128, { size: 17, fam: F.disp, w: 700, c: C.mag, a: b, ls: 1 });
    const m = b * clamp(marks * 6 - k);
    if (m > 0.003) {
      const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 14, F.mono, 700, 1) + 14;
      fillBox(x + 18, y + 152, wh, 26, C.lean, m);
      txt(head, x + 25, y + 170, { size: 14, fam: F.mono, w: 700, c: C.bg, a: m, ls: 1 });
      box(x + 30 + wh, y + 152, 64, 26, C.cyan, m, 1.4);
      txt('NUM', x + 30 + wh + 32, y + 170, { size: 14, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: m, ls: 1 });
    }
  });
}

/* ---------- open ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.6);
  const k = ease(at(S, 0, 1.2, 0.9));
  const ta = clamp(u / 0.5) * out, p = clamp(u / 1.4);
  txt(`${DATA.book.code} · FILM`, W / 2, lerp(330, 196, k), { size: lerp(28, 20, k), fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, lerp(480, 268, k), { size: lerp(116, 56, k), fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 - 2 * k });
  txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, lerp(580, 318, k), { size: lerp(54, 28, k), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: lerp(10, 6, k), ab: 2 - k });
  /* the six chapters */
  const sa = at(S, 0, 0.8, 1.6) * out;
  chapterStrip(420, sa, Q(S, 1, 'one Lean theorem', 2.6), i => clamp((u - L0.s - 1.6 - 0.18 * i) / 0.5));
  /* evidence legend */
  const la = at(S, 2, 0.6) * out;
  if (la > 0) {
    const y = 760, items = [
      ['LEAN ✓', C.lean, 'kernel-checked theorem · 内核检查的定理', Q(S, 2, 'kernel-checked', 0.5)],
      ['NUM', C.cyan, 'computed on screen · 屏幕上的计算', 1],
      ['MODEL', C.argued, 'a reading, not doctrine · 模型诠释', Q(S, 2, 'model readings', 0.5)]
    ];
    let x = 200;
    items.forEach(([h, col, t, q]) => {
      const a = la * (0.55 + 0.45 * q), wh = tw(h, 16, F.mono, 700, 2) + 22;
      fillBox(x, y - 22, wh, 30, col, a);
      txt(h, x + 11, y - 1, { size: 16, fam: F.mono, w: 700, c: C.bg, a, ls: 2 });
      txt(t, x + wh + 12, y, { size: 20, fam: F.zh, w: 700, c: col, a });
      x += wh + 12 + tw(t, 20, F.zh, 700) + 70;
    });
  }
};

/* ---------- ch1 · minimal supports and cuts ---------- */
const CUT_NODES = [
  { i: 1, x: 250, en: 'contact', zh: '外境触', sk: 'sparśa' },
  { i: 0, x: 470, en: 'ignorance', zh: '无明', sk: 'avidyā' },
  { i: 3, x: 690, en: 'craving', zh: '爱取', sk: 'taṇhā' },
  { i: 2, x: 910, en: 'proliferation', zh: '内妄想', sk: 'vikalpa' }
];
const SUBN = ['₀', '₁', '₂', '₃'];
const NODE_Y = 450, GATE_Y = 600, E_Y = 740, E_X = 580, NODE_R = 34;
const nodeX = i => CUT_NODES.find(n => n.i === i).x;
const gateX = k => EX.cut.supports[k].reduce((s, i) => s + nodeX(i), 0) / 3;
const setText = R => '{' + R.map(i => 'c' + SUBN[i]).join(', ') + '}';
SCENES.cut = S => {
  const u = S.u, c = EX.cut;
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  chapterHead(S, 1, 'DEPENDENT ORIGINATION · MINIMAL CUTSETS', '缘起法界：极小支集与断集对偶');
  const a = at(S, 0, 0.8, -0.4) * clamp((S.d - u) / 0.5);
  modelLine(LX, 300, 'c₀–c₃ read as links of dependent origination', a);
  /* which removal is on screen */
  const T = ['Removing contact alone fails', 'removing ignorance', 'or craving', 'or contact with proliferation'].map(p => phraseAt(S, 2, p));
  let R = [], ri = -1;
  T.forEach((t, k) => { if (u >= t) { R = c.removals[k]; ri = k; } });
  const pulse = ri >= 0 ? clamp((u - T[ri]) / 0.4) : 0;
  /* which support is named */
  const s1 = Q(S, 1, 'ignorance, contact and craving', 0.4), s2 = Q(S, 1, 'or ignorance, proliferation and craving', 0.4);
  const named = lineAt(S, 1).e + 0.4 > u ? (s2 > 0 ? 1 : s1 > 0 ? 0 : -1) : -1;
  const gateOn = c.supports.map(s => s.every(i => !R.includes(i)));
  const arises = gateOn.some(Boolean);
  /* edges */
  c.supports.forEach((s, k) => {
    const gx = gateX(k), hot = named === k;
    s.forEach(i => {
      const x = nodeX(i), gone = R.includes(i);
      const col = hot ? C.now : gateOn[k] ? C.cyan : C.dim;
      (gone ? dashed : line)(x, NODE_Y + NODE_R, gx, GATE_Y - 24, col, a * (gone ? 0.45 : hot ? 1 : 0.7), hot ? 3 : 2);
    });
    line(gx, GATE_Y + 24, E_X, E_Y - 26, gateOn[k] ? (hot ? C.now : C.cyan) : C.dim, a * (gateOn[k] ? 0.8 : 0.4), 2);
  });
  /* condition nodes */
  CUT_NODES.forEach(n => {
    const gone = R.includes(n.i), hot = named >= 0 && c.supports[named].includes(n.i);
    const col = gone ? C.mag : hot ? C.now : C.cyan, na = a * (gone ? 0.55 : 1);
    ctx.save(); ctx.globalAlpha = na; ctx.fillStyle = rgba(C.bg, 0.85); ctx.beginPath(); ctx.arc(n.x, NODE_Y, NODE_R, 0, TAU); ctx.fill(); ctx.restore();
    ring(n.x, NODE_Y, NODE_R, col, na, hot ? 3.5 : 2.5);
    txt('c' + SUBN[n.i], n.x, NODE_Y + 10, { size: 28, fam: F.math, w: 700, align: 'center', c: col, a: na });
    txt(n.en, n.x, NODE_Y - 82, { size: 19, fam: F.mono, w: 700, align: 'center', c: C.white, a: na });
    const lw = tw(n.zh, 19, F.zh, 500), sw = tw(n.sk, 17, F.mono, 400), lx = n.x - (lw + 12 + sw) / 2;
    txt(n.zh, lx, NODE_Y - 54, { size: 19, fam: F.zh, w: 500, c: mix(C.argued, C.white, 0.6), a: na });
    txt(n.sk, lx + lw + 12, NODE_Y - 54, { size: 17, fam: F.mono, w: 400, c: mix(C.argued, C.white, 0.6), a: na });
    if (gone) {
      const k = 18 * (0.6 + 0.4 * eo(pulse));
      line(n.x - k, NODE_Y - k, n.x + k, NODE_Y + k, C.mag, a, 4); line(n.x - k, NODE_Y + k, n.x + k, NODE_Y - k, C.mag, a, 4);
    }
  });
  /* the two supports */
  ['S¹', 'S²'].forEach((lab, k) => {
    const gx = gateX(k), on = gateOn[k], hot = named === k;
    const col = hot ? C.now : on ? C.cyan : C.dim;
    box(gx - 58, GATE_Y - 24, 116, 48, col, a, hot ? 2.5 : 1.8, on ? rgba(col, 0.14) : rgba(C.bg, 0.7));
    txt(lab, gx - (on ? 0 : 16), GATE_Y + 11, { size: 28, fam: F.math, w: 700, align: 'center', c: col, a });
    if (!on) txt(NO, gx + 26, GATE_Y + 11, { size: 26, fam: F.math, w: 700, align: 'center', c: C.mag, a });
  });
  txt('minimal supports', gateX(1) + 76, GATE_Y + 8, { size: 18, fam: F.mono, c: C.dim, a });
  /* the outcome */
  const ecol = arises ? C.white : C.mag;
  box(E_X - 150, E_Y - 26, 300, 54, ecol, a, 2.2, arises ? rgba(C.now, 0.12) : rgba(C.bg, 0.7));
  txt(arises ? 'E arises · 生起' : 'E blocked · 阻断', E_X, E_Y + 10, { size: 26, fam: F.zh, w: 700, align: 'center', c: arises ? C.now : C.mag, a, ab: arises ? 1 : 0 });
  /* the removals, as a table */
  const ta = Q(S, 2, 'Removing contact alone fails', 0.5) * clamp((S.d - u) / 0.5);
  const tx = RX, ty = 286;
  numPanel(tx, ty, RW, 300, ta, 'REMOVALS · 移除');
  txt('removed R', tx + 24, ty + 66, { size: 17, fam: F.mono, w: 700, c: C.dim, a: ta });
  txt('hits S¹', tx + 280, ty + 66, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ta });
  txt('hits S²', tx + 370, ty + 66, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ta });
  txt('cut?', tx + 440, ty + 66, { size: 17, fam: F.mono, w: 700, c: C.dim, a: ta });
  c.removals.forEach((Rk, k) => {
    const ra = clamp((u - T[k]) / 0.4) * ta;
    if (ra <= 0.003) return;
    const y = ty + 110 + k * 44, cutk = c.isCut(Rk), now = k === ri;
    if (now) fillBox(tx + 12, y - 30, RW - 24, 42, rgba(C.now, 0.1), 1);
    rich(setText(Rk), tx + 24, y, { size: 24, c: now ? C.now : C.white, a: ra });
    mark(c.hits(Rk, c.supports[0]), tx + 280, y, ra);
    mark(c.hits(Rk, c.supports[1]), tx + 370, y, ra);
    txt(cutk ? `yes · |R| = ${Rk.length}` : 'no · S² intact', tx + 440, y, { size: 20, fam: F.mono, w: 700, c: cutk ? C.cyan : C.mag, a: ra });
  });
  const fa = Q(S, 2, 'succeeds', 0.5, 0.3) * ta;
  txt(`least cut = least hitting set = ${c.resilience}`, tx + 24, ty + 282, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: fa });
  /* the theorem */
  theoremPanel(GID.cut, [
    'provable monotone, for every R ⊆ Source:',
    'cut(R)  ⟺  R ∩ S ≠ ∅ for each minimal S',
    'least |cut| = least |hitting set|'
  ], Q(S, 3, 'Lean proves', 0.6) * clamp((S.d - u) / 0.5), { p: Q(S, 3, 'Lean proves', 2.4) });
};

/* ---------- ch2 · rope and snake ---------- */
const RX2 = [470, 630, 790, 950];
SCENES.rope = S => {
  const u = S.u, r = EX.rope, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  chapterHead(S, 2, 'TWO TRUTHS · ROPE AND SNAKE', '中观二谛：概念读出与最小公共精化');
  const a = at(S, 0, 0.8, -0.4) * out;
  modelLine(LX, 300, 'rope and snake (rajju-sarpa): one coarse readout, superimposition (adhyāsa)', a);
  /* states and readouts */
  r.states.forEach((s, i) => {
    txt(`${i + 1} · ${s}`, RX2[i], 356, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.white, a });
    txt(r.zh[i], RX2[i], 386, { size: 20, fam: F.zh, w: 500, align: 'center', c: C.dim, a });
  });
  line(LX, 402, LX + LW - 20, 402, C.dim, a * 0.6, 1);
  const ja = Q(S, 0, 'a glance reads', 0.5) * out, ka = Q(S, 2, 'A lamp', 0.5) * out;
  const hotJ = Q(S, 1, 'all read coiled', 0.4) * (1 - Q(S, 2, 'A lamp', 0.6)), hotK = Q(S, 2, 'confuses rope with stick', 0.4) * (1 - Q(S, 2, 'together separate all four', 0.6));
  rich('glance q_J', LX + 10, 446, { size: 24, c: C.cyan, a: ja });
  rich('lamp q_K', LX + 10, 500, { size: 24, c: C.cyan, a: ka });
  r.states.forEach((_, i) => {
    const inJ = r.J[i] === 'coiled', inK = r.K[i] === 'fiber';
    if (inJ && hotJ > 0) box(RX2[i] - 66, 420, 132, 38, C.now, ja * hotJ, 2, rgba(C.now, 0.1));
    if (inK && hotK > 0) box(RX2[i] - 66, 474, 132, 38, C.now, ka * hotK, 2, rgba(C.now, 0.1));
    txt(r.J[i], RX2[i], 446, { size: 20, fam: F.mono, w: 700, align: 'center', c: inJ && hotJ > 0.5 ? C.now : C.white, a: ja });
    txt(r.K[i], RX2[i], 500, { size: 20, fam: F.mono, w: 700, align: 'center', c: inK && hotK > 0.5 ? C.now : C.white, a: ka });
  });
  /* the three kernels */
  const m1 = Q(S, 1, 'all read coiled', 0.6) * out, m2 = ka, m3 = Q(S, 2, 'together separate all four', 0.6) * out;
  const cell = 38, my = 568;
  kerMatrix(r.kJ, 210, my, cell, m1, C.cyan, 'ker q_J');
  txt('⊓', 437, my + 2 * cell + 16, { size: 48, fam: F.math, w: 700, align: 'center', c: C.white, a: m2 });
  kerMatrix(r.kK, 510, my, cell, m2, C.cyan, 'ker q_K');
  txt('=', 737, my + 2 * cell + 16, { size: 48, fam: F.math, w: 700, align: 'center', c: C.white, a: m3 });
  kerMatrix(r.kJK, 810, my, cell, m3, C.now, 'ker⟨q_J, q_K⟩');
  txt('pairs (i, j) with equal readouts', LX + 10, 538, { size: 16, fam: F.mono, c: C.dim, a: m1 });
  /* computed fibres */
  const na = Q(S, 1, 'three different things', 0.5) * out;
  numPanel(RX, 286, RW, 178, na, 'FIBERS · 纤维');
  rich('fiber(q_J, coiled) = {rope, snake, stream}', RX + 24, 350, { size: 21, fam: F.mono, c: C.white, a: na });
  rich('fiber(q_K, fiber) = {rope, stick}', RX + 24, 392, { size: 21, fam: F.mono, c: C.white, a: na * ka });
  rich('every fiber of ⟨q_J, q_K⟩ is a singleton', RX + 24, 434, { size: 21, fam: F.mono, c: C.now, a: na * m3 });
  theoremPanel(GID.rope, [
    'q_J and q_K both factor through ⟨q_J, q_K⟩,',
    'which factors through every common refinement;',
    'ker⟨q_J, q_K⟩ = ker q_J ⊓ ker q_K'
  ], Q(S, 3, 'Lean proves', 0.6) * out, { p: Q(S, 3, 'Lean proves', 2.4), size: 22 });
};

/* ---------- ch3 · seed and appearance ---------- */
const SE_POS = [[190, 630], [400, 360], [508, 550], [292, 550]];   // (0,0), (0,1), (1,0), (1,1)
const SE_R = 42;
function seLabel(x, s, e, cx, cy, size, a, cs = C.mag, ce = C.cyan) {
  const parts = [['(', C.white], [String(s), cs], [', ', C.white], [String(e), ce], [')', C.white]];
  const tot = parts.reduce((acc, [t]) => acc + tw(t, size, F.mono, 700), 0);
  let px = cx - tot / 2;
  parts.forEach(([t, col]) => { txt(t, px, cy, { size, fam: F.mono, w: 700, c: col, a }); px += tw(t, size, F.mono, 700); });
}
function edgeArrow(p, q, col, a, w = 2.5) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  arrow(p[0] + ux * (SE_R + 6), p[1] + uy * (SE_R + 6), q[0] - ux * (SE_R + 8), q[1] - uy * (SE_R + 8), col, a, w);
}
SCENES.seed = S => {
  const u = S.u, s = EX.seed, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  chapterHead(S, 3, 'SEEDS · FUTURE ITINERARIES', '唯识熏习：未来行程与完备核');
  const a = at(S, 0, 0.8, -0.4) * out;
  modelLine(LX, 300, 's ↔ seed (bīja), e ↔ manifest appearance, F ↔ one step of perfuming', a);
  /* the state graph of F */
  const ga = Q(S, 1, 'Each step', 0.8) * out;
  const look = Q(S, 2, 'look the same now', 0.4) * out, part = Q(S, 2, 'one step later', 0.4) * out;
  s.SE.forEach((x, i) => {
    const y = s.Fm(x), j = s.idx(y), hot = part > 0 && (i === 1 || i === 3);
    if (i === j) {   // the fixed point (0,0): a loop
      ctx.save(); ctx.globalAlpha = ga * 0.9; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(SE_POS[i][0] - 52, SE_POS[i][1] - 30, 28, -0.2, TAU - 1.4); ctx.stroke(); ctx.restore();
    } else edgeArrow(SE_POS[i], SE_POS[j], hot ? C.now : C.cyan, ga * (hot ? 1 : 0.8), hot ? 3.5 : 2.5);
  });
  s.SE.forEach((x, i) => {
    const [px, py] = SE_POS[i], hot = (i === 1 || i === 3) && look > 0;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = rgba(C.bg, 0.85); ctx.beginPath(); ctx.arc(px, py, SE_R, 0, TAU); ctx.fill(); ctx.restore();
    ring(px, py, SE_R, hot ? C.now : C.cyan, a, hot ? 3.5 : 2);
    seLabel(x, x[0], x[1], px, py + 8, 24, a);
    if (part > 0 && (i === 1 || i === 3)) {
      const nx = s.Fm(x);
      txt(`next e = ${nx[1]}`, i === 1 ? px + 54 : px, i === 1 ? py - 18 : py + 70, { size: 18, fam: F.mono, w: 700, align: i === 1 ? 'left' : 'center', c: C.now, a: part });
    }
  });
  rich('F(s, e) = (s ⊕ e, s)', 330, 708, { size: 28, align: 'center', c: C.white, a: Q(S, 1, 'Each step', 0.6) * out });
  rich('q(s, e) = e', 330, 746, { size: 26, align: 'center', c: C.cyan, a: Q(S, 0, 'visible appearance', 0.6) * out });
  txt('s seed · hidden', 160, 790, { size: 18, fam: F.mono, w: 700, c: C.mag, a });
  txt('e appearance · visible', 330, 790, { size: 18, fam: F.mono, w: 700, c: C.cyan, a });
  /* itineraries: q(Fᵗ x) for t = 0 … 5 */
  const tx = 620, cx0 = 800, dc = 46, ty = 356;
  const ia = Q(S, 1, 'Each step', 0.6) * out;
  txt('x = (s, e)', tx, ty, { size: 17, fam: F.mono, w: 700, c: C.dim, a: ia });
  for (let t = 0; t < 6; t++) txt(`t=${t}`, cx0 + t * dc, ty, { size: 15, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ia });
  s.SE.forEach((x, i) => {
    const y = ty + 46 + i * 44, hot = (i === 1 || i === 3) && look > 0;
    if (hot) fillBox(tx - 8, y - 28, 1080 - tx + 4, 40, rgba(C.now, 0.08), 1);
    seLabel(x, x[0], x[1], tx + 50, y, 20, ia);
    for (let t = 0; t < 6; t++) {
      const ca = clamp((u - phraseAt(S, 1, 'Each step') - 0.35 * t) / 0.3) * ia;
      const col = hot && t === 1 && part > 0 ? C.now : hot && t === 0 ? C.now : C.white;
      txt(String(s.itin[i][t]), cx0 + t * dc, y, { size: 22, fam: F.mono, w: 700, align: 'center', c: col, a: ca });
    }
    txt('…', cx0 + 6 * dc - 8, y, { size: 20, fam: F.mono, c: C.dim, a: ia });
  });
  if (part > 0) {
    [1, 3].forEach(i => box(cx0 + dc - 18, ty + 46 + i * 44 - 28, 36, 40, C.now, part, 2));
  }
  /* the kernels, n = 0 and n = 1, and their intersection */
  const k0 = Q(S, 2, 'look the same now', 0.5) * out, k1 = Q(S, 2, 'one step later', 0.5, 0.4) * out, k2 = Q(S, 3, 'Lean proves', 0.5) * out;
  const ky = 600, kx = 620, sx = 830;
  rich('ker q', kx, ky, { size: 22, c: C.white, a: k0 });
  txt('{00, 10}  {01, 11}', sx, ky, { size: 21, fam: F.mono, w: 700, c: C.white, a: k0 });
  rich('(F×F)^{−1} ker q', kx, ky + 42, { size: 22, c: C.white, a: k1 });
  txt('{00, 01}  {10, 11}', sx, ky + 42, { size: 21, fam: F.mono, w: 700, c: C.white, a: k1 });
  line(kx, ky + 60, 1070, ky + 60, C.dim, k2, 1.2);
  rich('∩ = completion kernel', kx, ky + 96, { size: 22, c: C.now, a: k2 });
  txt('{00} {01} {10} {11}', sx, ky + 132, { size: 21, fam: F.mono, w: 700, c: C.now, a: k2 });
  txt('states written se', kx, ky + 172, { size: 15, fam: F.mono, c: C.dim, a: k0 });
  /* right: the two itineraries, computed */
  const na = Q(S, 2, 'one step later', 0.5) * out;
  numPanel(RX, 286, RW, 176, na, 'ITINERARIES · 行程');
  const it = i => s.itin[i].slice(0, 6).join(' ') + ' …';
  txt('itin(0,1) = ' + it(1), RX + 24, 350, { size: 21, fam: F.mono, w: 700, c: C.white, a: na });
  txt('itin(1,1) = ' + it(3), RX + 24, 390, { size: 21, fam: F.mono, w: 700, c: C.white, a: na });
  txt('equal at t = 0, differ at t = 1', RX + 24, 432, { size: 20, fam: F.mono, w: 700, c: C.now, a: na });
  theoremPanel(GID.seed, [
    'ker(completeItinerary F q)',
    '   = ⋂ₙ (Fⁿ × Fⁿ)^{−1} (ker q)',
    'same future  ⟺  ∀ n, q(Fⁿ x) = q(Fⁿ y)'
  ], Q(S, 3, 'Lean proves', 0.6) * out, { p: Q(S, 3, 'Lean proves', 2.4) });
};

/* ---------- ch4 · the blind pair ---------- */
const BG = { x0: 200, cw: 280, gap: 36, y0: 356, ch: 148, vg: 26 };
const cellXY = (a, b) => [BG.x0 + a * (BG.cw + BG.gap), BG.y0 + (b ? 0 : BG.ch + BG.vg)];
const sName = ([a, b]) => `s_${a}^${b ? '+' : '−'}`;
SCENES.blind = S => {
  const u = S.u, B = EX.blind, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean checks', 'lean']]);
  chapterHead(S, 4, 'APOPHATIC THEOLOGY · BLIND RESIDUAL', '否定神学：盲残差与结构化否定');
  const a = at(S, 0, 0.8, -0.4) * out;
  modelLine(LX, 300, 'a ↔ a cataphatic attribute, b ↔ apophatic orientation (via negativa, catuṣkoṭi)', a);
  const ga = Q(S, 0, 'Every affirmative predicate', 0.6) * out;
  const bl = Q(S, 1, 'each column hides a pair', 0.5) * out, rs = Q(S, 1, 'the blind residual', 0.5) * out;
  const ca = Q(S, 2, 'flips under negation', 0.5) * out, sp = Q(S, 2, 'splits every such pair', 0.5) * out;
  [0, 1].forEach(av => txt(`a = ${av}`, cellXY(av, 1)[0] + BG.cw / 2, BG.y0 - 12, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a }));
  [1, 0].forEach(bv => txt(bv ? 'b = +' : 'b = −', BG.x0 - 16, cellXY(0, bv)[1] + BG.ch / 2 + 8, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.cyan, a }));
  B.AB.forEach(x => {
    const [px, py] = cellXY(x[0], x[1]);
    box(px, py, BG.cw, BG.ch, bl > 0 ? C.mag : C.cyan, a * (bl > 0 ? 0.9 : 0.6), bl > 0 ? 2 : 1.4, rgba(C.bg, 0.7));
    rich(sName(x), px + 20, py + 46, { size: 32, c: C.white, a });
    txt(`target ${x[1] ? '+' : '−'}`, px + BG.cw - 20, py + 42, { size: 20, fam: F.mono, w: 700, align: 'right', c: x[1] ? C.cyan : C.mag, a });
    txt('Γ ↦ (' + B.GAMMA.map(d => d(x)).join(', ') + ')', px + 20, py + 90, { size: 20, fam: F.mono, w: 700, c: C.white, a: ga });
    const cv = B.cand(x);
    txt(`a ⊕ b = ${cv}`, px + 20, py + 128, { size: 22, fam: F.mono, w: 700, c: C.now, a: ca });
  });
  /* the involution ν inside each column, and the blind pairs */
  [0, 1].forEach(av => {
    const [px, py] = cellXY(av, 1), xr = px + BG.cw + 14, y0 = py + 34, y1 = py + 2 * BG.ch + BG.vg - 34;
    if (bl > 0) {
      ctx.save(); ctx.globalAlpha = bl; ctx.strokeStyle = C.mag; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(xr - 4, y0); ctx.quadraticCurveTo(xr + 20, (y0 + y1) / 2, xr - 4, y1); ctx.stroke(); ctx.restore();
      txt('ν', xr + 12, (y0 + y1) / 2 + 8, { size: 24, fam: F.math, w: 700, c: C.mag, a: bl });
    }
    if (sp > 0) {
      const ym = py + BG.ch + BG.vg / 2;
      txt('1 ≠ 0', px + BG.cw / 2, ym + 7, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.now, a: sp });
    }
  });
  /* vocabulary legend */
  const lx = 880, ly = 380;
  ['d_0(a, b) = 0', 'd_1(a, b) = 1', 'd_2(a, b) = a', 'd_3(a, b) = ¬a'].forEach((t, k) => rich(t, lx, ly + k * 36, { size: 22, c: C.white, a: ga }));
  rich('ν(a, b) = (a, ¬b)', lx, ly + 4 * 36 + 10, { size: 22, c: C.mag, a: bl });
  rich('target = b', lx, ly + 5 * 36 + 10, { size: 22, c: C.white, a: bl });
  rich('cand = a ⊕ b', lx, ly + 6 * 36 + 10, { size: 22, c: C.now, a: ca });
  txt('Γ  (affirmative)', lx, ly - 38, { size: 17, fam: F.mono, w: 700, c: C.dim, a: ga });
  /* the residual, computed */
  const names = B.residual.map(([i, j]) => `(${sName(B.AB[i])}, ${sName(B.AB[j])})`);
  rich('blindResidual = {' + names.join(', ') + '}', BG.x0 - 60, 734, { size: 22, c: C.mag, a: rs });
  txt(`${B.residual.length} ordered pairs: same current readout, same Γ, different target`, BG.x0 - 60, 772, { size: 17, fam: F.mono, c: C.dim, a: rs });
  /* right: the closure, computed */
  const na = Q(S, 2, "lies outside the vocabulary's closure", 0.5) * out;
  numPanel(RX, 286, RW, 210, na, 'CLOSURE · 语义闭包');
  txt('closure(Γ) = readouts constant on ker Γ', RX + 24, 346, { size: 20, fam: F.mono, w: 700, c: C.white, a: na });
  txt('ker Γ = the two columns', RX + 24, 384, { size: 20, fam: F.mono, w: 700, c: C.white, a: na });
  txt('a ⊕ b takes 1 and 0 in a column', RX + 24, 422, { size: 20, fam: F.mono, w: 700, c: C.now, a: na });
  rich('⟹  a ⊕ b ∉ closure(Γ)', RX + 24, 462, { size: 22, c: C.now, a: na });
  theoremPanel(GID.blind, [
    'ν hides current and every d ∈ Γ,',
    'ν flips target and candidate  ⟹',
    'blindResidual ≠ ∅  ∧  ProductiveSeparation',
    '  ∧  PrimitiveEscape(Γ, candidate)'
  ], Q(S, 3, 'Lean checks', 0.6) * out, { p: Q(S, 3, 'Lean checks', 2.0), size: 23, lh: 34 });
};

/* ---------- ch5 · letter and spirit ---------- */
const L5 = { sx: 196, vx: 340, ox: 460, cx: [626, 752, 878, 1004], y0: 452, dy: 56 };
SCENES.letter = S => {
  const u = S.u, L = EX.letter, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  chapterHead(S, 5, 'COVENANT · LETTER AND SPIRIT', '盟约与誓愿：检验碰撞与契约不完备');
  const a = at(S, 0, 0.8, -0.4) * out;
  modelLine(LX, 300, 'a ↔ outward ritual (letter), b ↔ inner fidelity (spirit), after Jeremiah 31:31–34', a);
  const va = Q(S, 0, 'outward ritual', 0.5) * out, oa = Q(S, 0, 'inner fidelity', 0.5) * out;
  const coll = Q(S, 1, 'the same ritual check', 0.5) * out;
  txt('x = (a, b)', L5.sx, 372, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('check', L5.vx, 360, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a: va });
  rich('v = a', L5.vx, 392, { size: 22, align: 'center', c: C.cyan, a: va });
  txt('obligation', L5.ox, 360, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a: oa });
  rich('o = b', L5.ox, 392, { size: 22, align: 'center', c: C.cyan, a: oa });
  line(LX + 20, 408, 1070, 408, C.dim, a * 0.6, 1);
  /* collision box around (1,0) and (1,1) */
  if (coll > 0) box(L5.sx - 70, L5.y0 + 2 * L5.dy - 34, L5.ox - L5.sx + 130, 2 * L5.dy - 6, C.now, coll, 2.2, rgba(C.now, 0.08));
  L.states.forEach((x, i) => {
    const y = L5.y0 + i * L5.dy, hot = coll > 0 && i >= 2;
    txt(`(${x[0]}, ${x[1]})`, L5.sx, y, { size: 24, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : C.white, a });
    txt(String(L.V(x)), L5.vx, y, { size: 24, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : C.white, a: va });
    txt(String(L.O(x)), L5.ox, y, { size: 24, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : C.white, a: oa });
  });
  const lab = Q(S, 1, 'owe different obligations', 0.5) * out;
  txt('same check v = 1, obligations 0 ≠ 1', L5.sx - 70, L5.y0 + 4 * L5.dy + 10, { size: 18, fam: F.mono, w: 700, c: C.now, a: lab });
  /* the four contracts on the check, one by one */
  const c0 = phraseAt(S, 2, 'None of the four rules'), c1 = phraseAt(S, 2, 'recovers the obligation') + 0.6, beat = (c1 - c0) / 4;
  L.CONTRACTS.forEach(([name, c], k) => {
    const ka = clamp((u - c0 - beat * k) / 0.4) * out;
    if (ka <= 0.003) return;
    const x = L5.cx[k];
    rich(name, x, 392, { size: 22, align: 'center', c: C.white, a: ka });
    L.states.forEach((st, i) => {
      const y = L5.y0 + i * L5.dy, val = c(L.V(st)), ok = val === L.O(st);
      txt(String(val), x - 10, y, { size: 24, fam: F.mono, w: 700, align: 'center', c: ok ? C.white : C.mag, a: ka * (ok ? 0.7 : 1) });
      if (!ok) txt(NO, x + 20, y, { size: 20, fam: F.math, w: 700, align: 'center', c: C.mag, a: ka });
    });
    txt(`fails ×${L.fails[k].length}`, x, L5.y0 + 4 * L5.dy - 8, { size: 16, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ka });
  });
  txt('c(v(x))', L5.cx[0] - 40, 360, { size: 17, fam: F.mono, w: 700, c: C.dim, a: clamp((u - c0) / 0.4) * out });
  /* right: computed summary */
  const na = Q(S, 2, 'recovers the obligation', 0.5, 0.6) * out;
  numPanel(RX, 286, RW, 136, na, 'CONTRACTS · 契约');
  txt('all 4 maps c : Bool → Bool tried', RX + 24, 350, { size: 20, fam: F.mono, w: 700, c: C.white, a: na });
  txt('o = c ∘ v holds for none of them', RX + 24, 392, { size: 20, fam: F.mono, w: 700, c: C.mag, a: na });
  theoremPanel(GID.letter, [
    'verification x = verification y,',
    'obligation x ≠ obligation y  ⟹',
    '¬∃ contract : Verification → Obligation,',
    '    obligation = contract ∘ verification'
  ], Q(S, 3, 'Lean proves', 0.6) * out, { p: Q(S, 3, 'Lean proves', 2.4), size: 23, lh: 34 });
};

/* ---------- ch6 · restoration versus compensation ---------- */
const R6 = { cx: [230, 450, 670], y: [452, 612], r: 46, kx: 790 };
function token(v, x, y, a) {
  const col = v ? C.mag : C.cyan;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = rgba(col, 0.14); ctx.beginPath(); ctx.arc(x, y, R6.r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, R6.r, col, a, 2.5);
  txt(String(v), x, y + 7, { size: 20, fam: F.mono, w: 700, align: 'center', c: col, a });
}
SCENES.restore = S => {
  const u = S.u, O = EX.restore, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  chapterHead(S, 6, 'THEODICY · RESTORATION VS COMPENSATION', '神义论：同一性复原与功能补偿');
  const a = at(S, 0, 0.8, -0.4) * out;
  modelLine(LX, 300, 'identity ↔ the singular person, value ↔ a utility ledger (Job 42:10–17)', a);
  const ha = Q(S, 0, 'Harm swaps', 0.6) * out, ra = Q(S, 0, 'the repair leaves them swapped', 0.6) * out;
  const va = Q(S, 1, 'compensation holds', 0.4) * out, ia = Q(S, 1, 'both identities are lost', 0.4) * out;
  txt('x', R6.cx[0], 372, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('harm x = ¬x', R6.cx[1], 372, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ha });
  txt('repair = id', R6.cx[2], 372, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ra });
  O.X.forEach((x, i) => {
    const y = R6.y[i], h = O.harm(x), rp = O.repairA(h);
    token(x, R6.cx[0], y, a);
    arrow(R6.cx[0] + R6.r + 10, y, R6.cx[1] - R6.r - 12, y, C.mag, ha, 2.5);
    token(h, R6.cx[1], y, ha);
    arrow(R6.cx[1] + R6.r + 10, y, R6.cx[2] - R6.r - 12, y, C.cyan, ra, 2.5);
    token(rp, R6.cx[2], y, ra);
    txt(`value: ${O.value(rp)} = ${O.value(x)}`, R6.kx, y - 10, { size: 19, fam: F.mono, w: 700, c: C.cyan, a: va });
    mark(true, R6.kx + 272, y - 10, va, 24);
    txt(`identity: ${rp} ≠ ${x}`, R6.kx, y + 28, { size: 19, fam: F.mono, w: 700, c: C.mag, a: ia });
    mark(false, R6.kx + 272, y + 28, ia, 24);
  });
  const la = Q(S, 1, 'A constant ledger', 0.5) * out;
  txt('value : Bool → Unit is constant, so the ledger balances at both states', LX + 30, 716, { size: 18, fam: F.mono, w: 700, c: C.cyan, a: la });
  const pb = Q(S, 2, 'implies compensation', 0.5) * out;
  txt('repair = ¬ instead: identity restored at both, hence value too', LX + 30, 756, { size: 18, fam: F.mono, w: 700, c: C.white, a: pb * 0.85 });
  stamp('COUNTERMODEL', 860, 800, Q(S, 2, 'this exact countermodel', 0.5), C.now, 34, -0.05);
  /* right: computed summary */
  const na = Q(S, 1, 'both identities are lost', 0.5) * out;
  numPanel(RX, 286, RW, 136, na, 'TALLY · 核算');
  txt(`compensation  ${OK} at false, ${OK} at true`, RX + 24, 350, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: na });
  txt(`restoration   ${NO} at false, ${NO} at true`, RX + 24, 392, { size: 20, fam: F.mono, w: 700, c: C.mag, a: na });
  theoremPanel(GID.restore, [
    'value factors through identity  ⟹',
    '(∀x, identity(repair(harm x)) = identity x)',
    '   ⟹ (∀x, value(repair(harm x)) = value x);',
    'converse fails on Bool: identity = id,',
    'value constant, harm = ¬, repair = id'
  ], Q(S, 2, 'Lean proves', 0.6) * out, { p: Q(S, 2, 'Lean proves', 3.0), size: 22, lh: 33 });
};

/* ---------- close ---------- */
SCENES.close = S => {
  const u = S.u, a = clamp(u / 0.8) * clamp((S.d - u) / 1.2);
  badgeQ(S, [[0, null, 'lean']]);
  const b = DATA.book, f = DATA.film;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx: W / 2, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, W / 2, 220, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, W / 2, 300, { size: 58, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, W / 2, 352, { size: 28, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((u - 0.8) / 0.8) * a;
  txt(`FILM · ${f.title.toUpperCase()} · ${f.title_zh}`, W / 2, 404, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  const p3 = clamp((u - 1.4) / 0.8) * a;
  const y = leanList(W / 2, 470, p3, { align: 'center', size: 16, gap: 34 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, W / 2, y + 6, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
  const p4 = Q(S, 1, 'not verdicts', 0.6) * a;
  if (p4 > 0) {
    const t = 'religious readings are models, not verdicts on any doctrine · 宗教诠释是模型，不是教义裁决';
    const head = 'MODEL', wh = tw(head, 16, F.mono, 700, 2) + 22, wt = tw(t, 20, F.zh, 700), x = W / 2 - (wh + 12 + wt) / 2;
    fillBox(x, y + 44, wh, 30, C.argued, p4);
    txt(head, x + 11, y + 65, { size: 16, fam: F.mono, w: 700, c: C.bg, a: p4, ls: 2 });
    txt(t, x + wh + 12, y + 66, { size: 20, fam: F.zh, w: 700, c: mix(C.argued, C.white, 0.6), a: p4 });
  }
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 12.0, si = 0;
  background(t, TL.scenes[si], si, 6);
  drawHyper(CUBE5, [[0, 4, t * 0.21], [1, 3, t * 0.17], [2, 4, t * 0.13], [3, 4, t * 0.19]], { scale: 1.7, rx: 0.3, ry: t * 0.05, a: 0.32, lw: 1.3, camZ: 7, cy: 300 });
  txt(`${DATA.book.code} · FILM`, W / 2, 170, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 300, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), W / 2, 390, { size: 54, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 8 });
  bloom(0.55);
  chapterStrip(500, 1, 1);
  txt('six chapters · six theorems checked by the Lean kernel · six examples you can check by hand', W / 2, 770, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan });
  txt('religious readings are models, not verdicts on doctrine · 宗教诠释是模型，不是教义裁决', W / 2, 810, { size: 22, fam: F.zh, w: 700, align: 'center', c: mix(C.argued, C.white, 0.6) });
  txt(`${DATA.book.title.zh}`, W / 2, 920, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  txt(`${DATA.book.title.en}`, W / 2, 962, { size: 22, fam: F.disp, w: 700, align: 'center', c: C.white, a: 0.8 });
  hud(t, 360, si, TL.scenes[si]);
  post(3);
};
