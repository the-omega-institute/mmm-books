/* Film · Pentagon and Pentagram · 五边形与五角星 (book omega-xuanxue, chapter 3).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, in ℤ/n written additively:
     the five phases are numbered 0..4 in the order of feeding (a MODEL choice, argued colour);
     feeding g(x) = x + 1, overcoming k(x) = x + 2, the relabelling A(x) = 2x with inverse 3x (mod 5);
     the order of a step s in ℤ/n is the least t > 0 with t · s ≡ 0;
     stripFactor and stripFactors exactly as trureturing defines them
     (D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.lean): while 1 < p, 0 < m, p ∣ m and x^(m/p) = 1, replace m by m/p;
     run over the list P in order.
   On load, FILM.init checks A ∘ g ∘ A⁻¹ = k on all five residues, the two cycles and the relabelled pentagon, the edge
   split of K₅ into 5 + 5 pairs, the orders of every step mod 5 and of step 2 mod 6, the fixed points of x ↦ ax mod 5
   and of x ↦ 5x mod 6, and the peeling trace of 12 in ℤ/60 against the order computed directly; any disagreement with
   what is drawn is a page error, which stops the render. */
'use strict';

const FV = (() => {
  const mod = (a, n) => ((a % n) + n) % n;
  const g = x => mod(x + 1, 5), k = x => mod(x + 2, 5), A = x => mod(2 * x, 5), Ai = x => mod(3 * x, 5);
  const walk = (s, n) => { const out = [0]; let x = mod(s, n); while (x !== 0 && out.length <= n) { out.push(x); x = mod(x + s, n); } return out; };
  const order = (s, n) => { for (let t = 1; t <= n; t++) if (mod(t * s, n) === 0) return t; return 0; };
  const fixed = (a, n) => [...Array(n).keys()].filter(x => mod(a * x, n) === x);
  const primes = m => { const out = []; let r = m; for (let p = 2; p <= r; p++) if (r % p === 0) { out.push(p); while (r % p === 0) r /= p; } return out; };
  /* the trace of stripFactors x P m in ℤ/n: each power test, in order */
  function strip(x, P, m, n) {
    const tests = [];
    for (const p of P) {
      for (;;) {
        if (!(1 < p && 0 < m && m % p === 0)) break;
        const ok = mod(x * (m / p), n) === 0;
        tests.push({ p, from: m, to: m / p, ok });
        if (!ok) break;
        m = m / p;
      }
    }
    return { M: m, tests };
  }
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  return { mod, g, k, A, Ai, walk, order, fixed, primes, strip, gcd };
})();

const PH = [['木', 'Wood'], ['火', 'Fire'], ['土', 'Earth'], ['金', 'Metal'], ['水', 'Water']];
const FIVE = [0, 1, 2, 3, 4];
const GW = FV.walk(1, 5), KW = FV.walk(2, 5), RELAB = FIVE.map(FV.A);
const CONJ = FIVE.map(x => ({ x, y: FV.Ai(x), y1: FV.g(FV.Ai(x)), out: FV.A(FV.g(FV.Ai(x))), k: FV.k(x) }));
const PAIRS = (() => {
  const side = [], diag = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) { const d = FV.mod(j - i, 5); (d === 1 || d === 4 ? side : diag).push([i, j]); }
  return { side, diag };
})();
const ORDERS = [1, 2, 3, 4].map(s => ({ s, walk: FV.walk(s, 5), order: FV.order(s, 5) }));
const DOUBLING = (() => { const out = [1]; let x = FV.A(1); while (x !== 1) { out.push(x); x = FV.A(x); } out.push(1); return out; })();
const SIX = { walk: FV.walk(2, 6), order: FV.order(2, 6) };
const FIX = [2, 3, 4].map(a => ({ a, n: 5, img: FIVE.map(x => FV.mod(a * x, 5)), fixed: FV.fixed(a, 5) }));
const FIX6 = { a: 5, n: 6, img: [0, 1, 2, 3, 4, 5].map(x => FV.mod(5 * x, 6)), fixed: FV.fixed(5, 6) };
const PEEL = (() => { const x = 12, m = 60, P = FV.primes(m); return { x, m, P, ...FV.strip(x, P, m, m), direct: FV.order(x, m), viaGcd: m / FV.gcd(x, m) }; })();

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (CONJ.some(r => r.out !== r.k)) E.push(`A ∘ g ∘ A⁻¹ ≠ k: ${JSON.stringify(CONJ)}`);
  if (FIVE.some(x => FV.A(FV.Ai(x)) !== x)) E.push('3x is not the inverse of 2x mod 5');
  if (GW.join() !== '0,1,2,3,4' || KW.join() !== '0,2,4,1,3') E.push(`cycles changed: ${GW} / ${KW}`);
  if (RELAB.join() !== KW.join()) E.push(`relabelled pentagon ${RELAB} is not the star ${KW}`);
  if (PAIRS.side.length !== 5 || PAIRS.diag.length !== 5) E.push('K5 split changed');
  if (ORDERS.some(o => o.order !== 5 || o.walk.length !== 5)) E.push(`orders mod 5: ${ORDERS.map(o => o.order)}`);
  if (DOUBLING.join() !== '1,2,4,3,1') E.push(`doubling chain: ${DOUBLING}`);
  if (SIX.walk.join() !== '0,2,4' || SIX.order !== 3) E.push(`step 2 mod 6: ${SIX.walk}`);
  if (FIX.some(f => f.fixed.join() !== '0')) E.push('a nontrivial x ↦ ax mod 5 fixes a nonzero phase');
  if (FIX6.fixed.join() !== '0,3') E.push(`fixed points of 5x mod 6: ${FIX6.fixed}`);
  const t = PEEL.tests.map(z => `${z.p}:${z.from}>${z.to}:${z.ok ? 1 : 0}`).join(' ');
  if (PEEL.P.join() !== '2,3,5' || t !== '2:60>30:1 2:30>15:1 3:15>5:1 5:5>1:0' || PEEL.M !== 5 || PEEL.direct !== 5 || PEEL.viaGcd !== 5) E.push(`peeling trace: ${t} → ${PEEL.M}`);
  for (const gid of Object.values(GID)) { const r = leanCite(gid); if (!r || r.kind !== 'theorem') E.push(`film.json does not cite the theorem ${gid}`); }
});
Object.assign(FILM.speed, { open: 0.02, cycles: 0.018, relabel: 0.018, order: 0.02, fixed: 0.02, strip: 0.02, model: 0.012, close: 0.025 });

/* ---------- helpers ---------- */
const GID = {
  gen: 'D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_generates',
  order: 'D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_order',
  fpf: 'D5/S3/FiniteGroups/CyclicPrimePowerAction.prime_automorphism_fixedPointFree',
  strip: 'D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct'
};
const fit = (s, size, fam, w, maxW, ls = 0) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
const fade = (S, k = 0.6) => clamp((S.d - S.u) / k);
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
const cpos = (i, cx, cy, r, n = 5) => [cx + r * Math.sin(TAU * i / n), cy - r * Math.cos(TAU * i / n)];
/* a residue on the circle: ring, number, and (argued colour) the phase it stands for */
function node(i, cx, cy, r, a, o = {}) {
  if (a <= 0.003) return;
  const n = o.n || 5, [x, y] = cpos(i, cx, cy, r, n), rr = o.rr || 46, hot = o.hot || 0;
  ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  ring(x, y, rr, hot > 0 ? mix(C.cyan, C.now, hot) : (o.ring || C.cyan), a * (o.dim ? 0.4 : 1), hot > 0 ? 3 : 2);
  const label = o.label == null ? String(i) : String(o.label);
  if (o.num !== false) txt(label, x, y + rr * 0.36, { size: rr * 0.95, fam: F.mono, w: 700, align: 'center', c: hot > 0 ? mix(C.white, C.now, hot) : C.white, a: a * (o.dim ? 0.4 : 1) * (o.numA == null ? 1 : o.numA) });
  if (o.name) {
    const [nx0, ny] = cpos(i, cx, cy, r + rr + 44, n), s = `${PH[i][0]} ${PH[i][1]}`;
    const nx = nx0 + Math.sin(TAU * i / n) * tw(s, o.nameSize || 24, F.zh, 700) * 0.45;
    txt(s, nx, ny + 9, { size: o.nameSize || 24, fam: F.zh, w: 700, align: 'center', c: C.argued, a: a * (o.nameA == null ? 1 : o.nameA) });
  }
}
function chord(i, j, cx, cy, r, col, a, o = {}) {
  if (a <= 0.003) return;
  const n = o.n || 5, [x1, y1] = cpos(i, cx, cy, r, n), [x2, y2] = cpos(j, cx, cy, r, n), L = Math.hypot(x2 - x1, y2 - y1), sh = o.shrink || 56;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, p = o.p == null ? 1 : o.p;
  const ex = x1 + ux * sh + (L - 2 * sh) * p * ux, ey = y1 + uy * sh + (L - 2 * sh) * p * uy;
  if (o.plain) line(x1 + ux * sh, y1 + uy * sh, ex, ey, col, a, o.w || 2.5);
  else arrow(x1 + ux * sh, y1 + uy * sh, ex, ey, col, a, o.w || 2.5);
}
function titleCard(u, ta) {
  const p = clamp(u / 1.3), en = DATA.film.title.toUpperCase();
  txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(en, p, 5), W / 2, 600, { size: fit(en, 56, F.orb, 900, 1500, 10), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 10, ab: 2 });
}
function endCard(S, chapter) {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 330, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 236, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 318, { size: fit(b.title.zh, 66, F.zh, 900, 1440), fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, 374, { size: fit(b.title.en, 34, F.disp, 700, 1440, 1), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(chapter, cx, 446, { size: fit(chapter, 30, F.zh, 700, 1500), fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()} · ${f.title_zh}`, cx, 496, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  const p3 = clamp((S.u - 1.7) / 0.8) * a;
  const y = leanList(cx, 578, p3, { align: 'center', size: 19, gap: 40 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 14, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}

/* ---------- 1 · five phases, five residues ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fade(S);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.3) / 0.6));
  if (ta > 0) titleCard(u, ta);
  badgeQ(S, [[0, null, 'argued']]);
  const cx = 960, cy = 520, r = 210;
  const names = ['wood', 'fire', 'earth', 'metal', 'water'];
  const num = Q(S, 1, 'zero to four', 0.6) * out;
  FIVE.forEach(i => {
    const p = Q(S, 0, names[i], 0.4) * out;
    node(i, cx, cy, r, p, { name: true, numA: num, nameSize: 28 });
  });
  const feeds = Q(S, 0, 'one feeds', 0.6) * out * (1 - 0.6 * num), beats = Q(S, 0, 'one overcomes', 0.6) * out * (1 - 0.6 * num);
  FIVE.forEach(i => { chord(i, FV.g(i), cx, cy, r, C.cyan, feeds * 0.7, { w: 2 }); chord(i, FV.k(i), cx, cy, r, C.mag, beats * 0.7, { w: 2 }); });
  txt('feeds', 1400, 380, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: feeds });
  txt('overcomes', 1400, 420, { size: 26, fam: F.mono, w: 700, c: C.mag, a: beats });
  const a1 = Q(S, 1, 'arithmetic mod five', 0.6) * out;
  txt('ℤ/5 = {0, 1, 2, 3, 4}', 1400, 600, { size: 40, fam: F.math, w: 700, c: C.white, a: a1 });
  txt('numbered in the order of feeding:', 1400, 650, { size: 22, fam: F.mono, w: 700, c: C.argued, a: num });
  txt('a choice of labels', 1400, 680, { size: 22, fam: F.mono, w: 700, c: C.argued, a: num });
};

/* ---------- 2 · feeding is +1, overcoming is +2 ---------- */
SCENES.cycles = S => {
  const u = S.u, out = fade(S);
  badge(clamp(u / 0.5) * out, 'computed');
  const cx = 600, cy = 520, r = 225;
  const a0 = clamp(u / 0.5) * out;
  FIVE.forEach(i => node(i, cx, cy, r, a0, { name: true }));
  const s0 = phraseAt(S, 0, 'adds one'), s1 = phraseAt(S, 1, 'adds two');
  FIVE.forEach(i => {
    chord(GW[i], FV.g(GW[i]), cx, cy, r, C.cyan, out * clamp((u - s0) / 0.3), { p: clamp((u - s0 - 0.45 * i) / 0.45) });
    chord(KW[i], FV.k(KW[i]), cx, cy, r, C.mag, out * clamp((u - s1) / 0.3), { p: clamp((u - s1 - 0.45 * i) / 0.45) });
  });
  const x = 1080;
  const q0 = Q(S, 0, 'adds one', 0.5) * out, q1 = Q(S, 1, 'adds two', 0.5) * out;
  txt('g(x) = x + 1  (mod 5)', x, 280, { size: 40, fam: F.math, w: 700, c: C.cyan, a: q0 });
  txt(GW.concat([0]).join(' → '), x, 330, { size: 28, fam: F.mono, w: 700, c: C.white, a: q0 });
  txt(GW.map(i => `${PH[i][0]}生${PH[FV.g(i)][0]}`).join(' · '), x, 374, { size: 24, fam: F.zh, w: 700, c: C.argued, a: Q(S, 0, 'wood feeds fire', 0.5) * out });
  txt('k(x) = x + 2  (mod 5)', x, 470, { size: 40, fam: F.math, w: 700, c: C.mag, a: q1 });
  txt(KW.concat([0]).join(' → '), x, 520, { size: 28, fam: F.mono, w: 700, c: C.white, a: q1 });
  txt(KW.map(i => `${PH[i][0]}克${PH[FV.k(i)][0]}`).join(' · '), x, 564, { size: 24, fam: F.zh, w: 700, c: C.argued, a: Q(S, 1, 'wood overcomes earth', 0.5) * out });
  const q2 = at(S, 2, 0.6) * out;
  txt(`${PAIRS.side.length} sides + ${PAIRS.diag.length} diagonals = ${PAIRS.side.length + PAIRS.diag.length} = C(5, 2)`, x, 670, { size: 34, fam: F.math, w: 700, c: C.white, a: q2 });
  txt('each pair of phases: exactly one of the two', x, 712, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 2, 'exactly once', 0.5) * out });
};

/* ---------- 3 · relabel by doubling ---------- */
SCENES.relabel = S => {
  const u = S.u, out = fade(S);
  badge(clamp(u / 0.5) * out, 'computed');
  const cx = 500, cy = 470, r = 220;
  const mph = Q(S, 0, 'doubling', 0.9) * out, rd = phraseAt(S, 1, 'runs zero');
  FIVE.forEach(i => chord(i, FV.g(i), cx, cy, r, C.cyan, clamp(u / 0.5) * out));
  FIVE.forEach(i => {
    const [x, y] = cpos(i, cx, cy, r), step = Math.floor((u - rd) / 0.55), on = u > rd && step >= 0 && step < 6 && step % 5 === i ? 1 : 0;
    node(i, cx, cy, r, clamp(u / 0.5) * out, { label: mph < 0.5 ? i : RELAB[i], numA: Math.abs(1 - 2 * mph), hot: on });
    txt(`was ${i}`, x, y + 74, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: clamp(mph * 2 - 1) * out });
  });
  const seq = Q(S, 1, 'runs zero', 0.5) * out;
  txt(`pentagon, new labels:  ${RELAB.concat([RELAB[0]]).join(' → ')}`, 130, 790, { size: 26, fam: F.mono, w: 700, c: C.white, a: seq });
  txt(`= the star k: ${KW.concat([0]).join(' → ')}`, 130, 830, { size: 26, fam: F.mono, w: 700, c: C.mag, a: Q(S, 1, 'exactly the star', 0.5) * out });
  /* the relabelling and its inverse */
  const x = 990, q0 = Q(S, 0, 'doubling', 0.6) * out;
  txt('A(x) = 2x  (mod 5)', x, 250, { size: 38, fam: F.math, w: 700, c: C.white, a: q0 });
  txt('A⁻¹(x) = 3x,  since 2 · 3 = 6 ≡ 1', x, 292, { size: 24, fam: F.math, w: 700, c: C.cyan, a: Q(S, 0, 'mod five', 0.5) * out });
  /* the table, row by row */
  const cols = [1020, 1170, 1330, 1500, 1680], heads = ['x', 'A⁻¹x = 3x', '+ 1', 'A(·) = 2(·)', 'x + 2'];
  const t0 = phraseAt(S, 2, 'undo the doubling'), th = Q(S, 2, 'In symbols', 0.5) * out;
  heads.forEach((h, j) => txt(h, cols[j], 370, { size: 22, fam: F.math, w: 700, align: 'center', c: j === 4 ? C.mag : C.dim, a: th }));
  line(960, 384, 1760, 384, C.dim, th * 0.6, 1);
  CONJ.forEach((row, i) => {
    const p = clamp((u - t0 - 0.35 * i) / 0.4) * out, y = 426 + 50 * i;
    [row.x, row.y, row.y1, row.out, row.k].forEach((v, j) => txt(String(v), cols[j], y, { size: 30, fam: F.mono, w: 700, align: 'center', c: j === 3 ? C.now : j === 4 ? C.mag : C.white, a: p }));
    txt(row.out === row.k ? '✓' : '✗', 1752, y, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: p });
  });
  const qc = Q(S, 2, 'added two', 0.6) * out;
  txt('A ∘ g ∘ A⁻¹ = k', 1360, 720, { size: 50, fam: F.math, w: 700, align: 'center', c: C.white, a: qc, ab: 2 });
  txt('2(3x + 1) = 6x + 2 ≡ x + 2', 1360, 770, { size: 26, fam: F.math, w: 700, align: 'center', c: C.cyan, a: qc });
};

/* ---------- 4 · order five ---------- */
SCENES.order = S => {
  const u = S.u, out = fade(S);
  badgeQ(S, [[0, null, 'computed'], [0, 'Lean proves', 'lean'], [1, null, 'computed']]);
  const cx = 430, cy = 440, r = 190;
  const a0 = clamp(u / 0.5) * out, w0 = phraseAt(S, 0, 'reaches every phase'), w1 = phraseAt(S, 1, 'Doubling carries');
  const two = u >= w1, W0 = two ? w1 : w0, walkL = two ? KW : GW, col = two ? C.mag : C.cyan;
  const n = clamp((u - W0) / 0.55, 0, 5), done = Math.floor(n);
  FIVE.forEach(i => chord(walkL[i], walkL[(i + 1) % 5], cx, cy, r, col, a0 * (i < done ? 1 : 0), { w: 2.2 }));
  FIVE.forEach(i => node(i, cx, cy, r, a0, { rr: 40, hot: u > W0 && walkL[done % 5] === i ? 1 : 0 }));
  txt(`step ${two ? 2 : 1}: ${walkL.slice(0, Math.min(5, done + 1)).concat(done >= 5 ? [0] : []).join(', ')}`, cx, 720, { size: 28, fam: F.mono, w: 700, align: 'center', c: col, a: a0 * clamp((u - w0) / 0.3) });
  if (done >= 5) txt('back at 0 after 5 steps', cx, 760, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a0 });
  /* right: what Lean proves, then the table */
  const x = 900, k0 = out * (1 - at(S, 1, 0.5));
  const ql = Q(S, 0, 'Lean proves', 0.5) * k0;
  txt('in ℤ/m:  every x is a multiple of 1', x, 280, { size: 30, fam: F.math, w: 700, c: C.white, a: ql });
  leanChip(x, 330, GID.gen, ql, { maxW: 860, size: 24 });
  txt('orderOf 1 = m', x, 450, { size: 36, fam: F.math, w: 700, c: C.white, a: ql });
  leanChip(x, 500, GID.order, Q(S, 0, 'both facts', 0.5) * k0, { maxW: 860, size: 24 });
  const q1 = at(S, 1, 0.5) * out;
  if (q1 > 0) {
    txt('step s', x, 260, { size: 22, fam: F.mono, w: 700, c: C.dim, a: q1 });
    txt('s, 2s, 3s, 4s, 5s  (mod 5)', x + 160, 260, { size: 22, fam: F.mono, w: 700, c: C.dim, a: q1 });
    txt('order', x + 640, 260, { size: 22, fam: F.mono, w: 700, c: C.dim, a: q1 });
    ORDERS.forEach((o, i) => {
      const y = 310 + 52 * i, p = clamp((u - lineAt(S, 1).s - 0.3 * i) / 0.4) * out;
      const mult = [1, 2, 3, 4, 5].map(t => FV.mod(t * o.s, 5));
      txt(String(o.s), x + 40, y, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
      txt(mult.join(', '), x + 160, y, { size: 30, fam: F.mono, w: 700, c: C.white, a: p });
      txt(String(o.order), x + 670, y, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: p });
    });
    txt(`×2 carries step 1 to  ${DOUBLING.join(' → ')}`, x, 540, { size: 28, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'then four, then three', 0.5) * out });
    txt('an automorphism keeps every order', x, 580, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 1, 'every nonzero step', 0.5) * out });
  }
  /* mod six: step two misses the odd residues */
  const q2 = at(S, 2, 0.5) * out;
  if (q2 > 0) {
    const hx = 1010, hy = 735, hr = 78;
    [0, 1, 2, 3, 4, 5].forEach(i => { if (SIX.walk.includes(i)) chord(i, (i + 2) % 6, hx, hy, hr, C.now, q2 * clamp((u - lineAt(S, 2).s - 0.4 * (i / 2)) / 0.4), { n: 6, shrink: 24, w: 2 }); });
    [0, 1, 2, 3, 4, 5].forEach(i => node(i, hx, hy, hr, q2, { n: 6, rr: 22, dim: !SIX.walk.includes(i) }));
    txt(`ℤ/6, step 2:  ${SIX.walk.concat([0]).join(' → ')}`, 1140, 712, { size: 28, fam: F.mono, w: 700, c: C.white, a: q2 });
    const odd = [0, 1, 2, 3, 4, 5].filter(i => !SIX.walk.includes(i));
    txt(`order ${SIX.order}; never reaches ${odd.join(', ')}`, 1140, 758, { size: 24, fam: F.mono, w: 700, c: C.now, a: Q(S, 2, 'never reaches', 0.5) * out });
  }
};

/* ---------- 5 · no fixed phase ---------- */
function mapRow(f, x0, y, a, cw) {
  if (a <= 0.003) return;
  txt(`×${f.a}`, x0 - 30, y + 10, { size: 32, fam: F.math, w: 700, align: 'right', c: C.white, a });
  f.img.forEach((v, x) => {
    const fx = f.fixed.includes(x), bx = x0 + x * (cw + 10);
    box(bx, y - 28, cw, 56, fx ? C.now : C.cyan, a * (fx ? 1 : 0.6), fx ? 2.4 : 1.3, fx ? rgba(C.now, 0.12) : 'rgba(4,10,24,0.66)');
    txt(`${x} ↦ ${v}`, bx + cw / 2, y + 9, { size: 24, fam: F.mono, w: 700, align: 'center', c: fx ? C.now : C.white, a });
  });
  txt(`fixed: {${f.fixed.join(', ')}}`, x0 + f.img.length * (cw + 10) + 14, y + 9, { size: 24, fam: F.mono, w: 700, c: C.now, a });
}
SCENES.fixed = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean proves', 'lean'], [2, null, 'computed']]);
  txt('ℤ/5', 140, 250, { size: 30, fam: F.math, w: 700, c: C.cyan, a: clamp(u / 0.5) * out });
  FIX.forEach((f, i) => mapRow(f, 250, 320 + 96 * i, clamp((u - L0.s - 0.2 - 0.5 * i) / 0.4) * out, 106));
  const q2 = at(S, 2, 0.5) * out;
  txt('ℤ/6', 140, 640, { size: 30, fam: F.math, w: 700, c: C.cyan, a: q2 });
  mapRow(FIX6, 250, 710, q2, 106);
  txt('6 = 2 · 3 is not prime', 250, 790, { size: 22, fam: F.mono, w: 700, c: C.dim, a: Q(S, 2, 'not prime', 0.5) * out });
  /* the general rule */
  const q1 = at(S, 1, 0.6) * out, x = 1160;
  if (q1 > 0) {
    panel(x - 30, 250, 700, 330, q1, C.lean, 'ANY GROUP OF PRIME ORDER');
    txt('|N| prime,  α an automorphism,  α ≠ 1', x, 320, { size: fit('|N| prime,  α an automorphism,  α ≠ 1', 28, F.math, 700, 640), fam: F.math, w: 700, c: C.white, a: q1 });
    txt('α x = x  →  x = 1', x, 380, { size: 38, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'fixes only', 0.5) * out });
    txt('in ℤ/5, written with +, the identity is 0', x, 424, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 1, 'fixes only', 0.5, 0.4) * out });
    leanChip(x, 500, GID.fpf, Q(S, 1, 'Lean proves', 0.5, 0.3) * out, { maxW: 650, size: 22 });
  }
};

/* ---------- 6 · peel the primes ---------- */
SCENES.strip = S => {
  const u = S.u, out = fade(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const q0 = clamp(u / 0.5) * out;
  txt('for each prime p in the list P:', 160, 236, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: q0 });
  txt('while  p ∣ m  and  (m / p) · x ≡ 0,   m ← m / p', 160, 284, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 0, 'divide out a prime', 0.6) * out });
  const L1 = lineAt(S, 1), q1 = at(S, 1, 0.5) * out;
  txt(`x = ${PEEL.x} in ℤ/${PEEL.m}   ·   P = [${PEEL.P.join(', ')}], the primes of ${PEEL.m}`, 160, 360, { size: 24, fam: F.mono, w: 700, c: C.dim, a: q1 });
  const vals = [PEEL.m].concat(PEEL.tests.map(z => z.to)), xs = vals.map((_, i) => 260 + i * 340), y = 450;
  const s0 = phraseAt(S, 1, 'Sixty, thirty');
  vals.forEach((v, i) => {
    const p = clamp((u - (i ? s0 + 0.55 * i : L1.s + 0.3)) / 0.4) * out, z = PEEL.tests[i - 1], bad = z && !z.ok, fin = v === PEEL.M && !bad;
    if (p <= 0) return;
    const hot = fin ? Q(S, 1, 'its order is five', 0.5) : 0;
    if (bad) { const x0 = xs[i] - 70, y0 = y - 48; dashed(x0, y0, x0 + 140, y0, C.dim, p); dashed(x0 + 140, y0, x0 + 140, y0 + 96, C.dim, p); dashed(x0 + 140, y0 + 96, x0, y0 + 96, C.dim, p); dashed(x0, y0 + 96, x0, y0, C.dim, p); }
    else box(xs[i] - 70, y - 48, 140, 96, hot > 0 ? C.now : C.cyan, p, hot > 0 ? 2.6 : 1.4, hot > 0 ? rgba(C.now, 0.12 * hot) : 'rgba(4,10,24,0.66)');
    txt(String(v), xs[i], y + 18, { size: 50, fam: F.mono, w: 700, align: 'center', c: bad ? C.dim : hot > 0 ? C.now : C.white, a: p });
    if (z) {
      arrow(xs[i - 1] + 78, y, xs[i] - 78, y, bad ? C.dim : C.cyan, p, 2.5);
      txt(`÷${z.p}`, (xs[i - 1] + xs[i]) / 2, y - 16, { size: 26, fam: F.math, w: 700, align: 'center', c: bad ? C.dim : C.cyan, a: p });
      const prod = PEEL.x * z.to, r = FV.mod(prod, PEEL.m);
      txt(`${PEEL.x} · ${z.to} = ${prod} ${z.ok ? '≡' : '≢'} 0  ${z.ok ? '✓' : '✗'}`, xs[i], y + 86, { size: 20, fam: F.mono, w: 700, align: 'center', c: z.ok ? C.cyan : C.dim, a: p });
      if (!z.ok && r === 0) window.FILM_ERRORS.push('peel test drawn wrongly');
    }
  });
  const qr = Q(S, 1, 'its order is five', 0.5) * out;
  txt(`orderOf ${PEEL.x} = ${PEEL.M}`, 160, 618, { size: 38, fam: F.math, w: 700, c: C.now, a: qr });
  txt(`check: ${PEEL.m} / gcd(${PEEL.x}, ${PEEL.m}) = ${PEEL.viaGcd}`, 560, 618, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: qr });
  const q2 = at(S, 2, 0.6) * out;
  if (q2 > 0) {
    fillBox(140, 662, 1660, 178, 'rgba(4,10,24,0.9)', q2);
    const f = '0 < m,  xᵐ = 1,  P ⊇ primes of m   ⇒   M = stripFactors x P m:   0 < M,  M ∣ m,  xᴹ = 1,  M = orderOf x';
    txt(f, 160, 712, { size: fit(f, 30, F.math, 700, 1620), fam: F.math, w: 700, c: C.white, a: q2 });
    leanChip(160, 778, GID.strip, Q(S, 2, 'Lean proves', 0.5, 0.3) * out, { maxW: 900, size: 24 });
  }
};

/* ---------- 7 · the reading and the arithmetic ---------- */
const MODEL_ROWS = [
  ['五行', 'the five phases', 'ℤ/5 = {0, 1, 2, 3, 4}, labels chosen'],
  ['相生', 'feeding', 'g(x) = x + 1'],
  ['相克', 'overcoming', 'k(x) = x + 2'],
  ['比相生而间相胜', 'neighbours feed, alternates overcome', 'A ∘ g ∘ A⁻¹ = k,  A(x) = 2x']
];
SCENES.model = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'argued'], [1, 'What is proved', 'lean']]);
  const a0 = at(S, 0, 0.6, -0.3) * out, k1 = at(S, 1, 0.6);
  panel(200, 190, 1520, 450, a0, C.argued, 'MODEL · A READING OF THE TRADITION · 诠释');
  MODEL_ROWS.forEach(([zh, en, math], i) => {
    const y = 268 + i * 92, p = clamp((u - L0.s - 0.2 - 0.5 * i) / 0.4) * out;
    txt(zh, 250, y, { size: 34, fam: F.zh, w: 900, c: C.argued, a: p });
    txt(en, 250, y + 30, { size: 20, fam: F.disp, w: 700, c: C.argued, a: p * 0.85 });
    txt('↔', 900, y, { size: 34, fam: F.math, w: 700, align: 'center', c: C.dim, a: p });
    txt(math, 960, y, { size: fit(math, 32, F.math, 700, 730), fam: F.math, w: 700, c: mix(C.white, C.cyan, k1), a: p });
  });
  txt('names and meanings: argued  ·  arithmetic: computed and proved', W / 2, 622, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a0 * Q(S, 0, 'not to the theorems', 0.6) });
  leanList(W / 2, 700, k1 * out, { align: 'center', size: 20, gap: 40 });
};

/* ---------- 8 · close ---------- */
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  endCard(S, '第三章 五行生克与循环群代数 · Chapter 3 · Five Phases Generation-Overcoming and Cyclic Group Algebra');
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 30;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.22, cx: 1320, cy: 430, camZ: 7, lw: 1.4, dots: false });
  const cx = 500, cy = 560, r = 220;
  FIVE.forEach(i => { chord(i, FV.g(i), cx, cy, r, C.cyan, 1, { w: 3 }); chord(i, FV.k(i), cx, cy, r, C.mag, 1, { w: 3 }); });
  FIVE.forEach(i => node(i, cx, cy, r, 1, { name: true, nameSize: 26, rr: 46 }));
  txt(DATA.film.title_zh, 1320, 360, { size: fit(DATA.film.title_zh, 112, F.zh, 900, 800), fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  const en = DATA.film.title.toUpperCase();
  txt(en, 1320, 460, { size: fit(en, 54, F.orb, 900, 800, 6), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 4, ls: 6 });
  txt('A ∘ g ∘ A⁻¹ = k', 1320, 590, { size: 56, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1320, 680, 1, { align: 'center', size: 16, gap: 36 });
  txt(`${DATA.book.code} · FILM`, 1320, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1320, 930, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 900, 2, TL.scenes[2]);
  post(2);
};
