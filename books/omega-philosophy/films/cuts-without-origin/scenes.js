/* Film · Cuts Without an Origin · 无原点的切分 (book omega-philosophy, chapter 1).
   Scenes for the shared engine theme/film/engine.js. Everything on screen is computed here, exactly, from the
   worked example of the chapter (ex-phil-ch01-translation-invariance-and-four-state-cut):
     part 1: candidate origins A = Z under shifts c · a = a + c; any two origins a, b are one shift c = b - a apart,
       so a shift-invariant readout is constant (no_absolute_origin_reconstruction); pairs keep the difference
       q_diff(x, y) = x - y, whose fibers are the diagonals {(y + d, y)};
     part 2: X = {0, 1}^2 with the cuts q1(i, j) = i and q2(i, j) = j; their fibers (2 + 2 states), the joint cut
       (i, j) -> (i, j) with kernel ker q1 meet ker q2 (four singletons), and the common coarsening, the equivalence
       closure of ker q1 join ker q2, which the chain 00 ~1 01 ~2 11 ~1 10 makes a single class.
   On load, FILM.init recomputes the partitions, the refinement order, the chain, the shift invariance of x - y on
   a window of Z^2 and the count of shift-invariant readouts Z/6 -> {0, 1} (exactly the 2 constants), and reports
   any disagreement as a page error, which stops the render. */
'use strict';

const CO = (() => {
  const X = ['00', '01', '10', '11'];
  /* the kernel of a readout q on X, as its blocks in order of first appearance */
  const part = q => { const m = new Map(); X.forEach(s => { const k = q(s); if (!m.has(k)) m.set(k, []); m.get(k).push(s); }); return [...m.values()]; };
  const meet = (P, R) => { const out = []; P.forEach(b => R.forEach(c => { const i = b.filter(s => c.includes(s)); if (i.length) out.push(i); })); return out; };
  /* equivalence closure of the union of two partitions (union-find) */
  const closure = (P, R) => {
    const up = new Map(X.map(s => [s, s]));
    const find = s => (up.get(s) === s ? s : find(up.get(s)));
    [P, R].forEach(K => K.forEach(b => b.forEach(s => { const r0 = find(b[0]), r1 = find(s); if (r0 !== r1) up.set(r1, r0); })));
    return part(find);
  };
  const same = (P, R) => P.length === R.length && P.every(b => R.some(c => c.length === b.length && b.every(s => c.includes(s))));
  const refines = (fine, coarse) => fine.every(b => coarse.some(c => b.every(s => c.includes(s))));
  const sameBlock = (P, a, b) => P.some(c => c.includes(a) && c.includes(b));
  const q1 = s => s[0], q2 = s => s[1], q12 = s => s;
  const K1 = part(q1), K2 = part(q2), K12 = part(q12), MEET = meet(K1, K2), TOP = closure(K1, K2);
  /* brute force over all 2^n readouts Z/n -> {0, 1}: how many are invariant under every shift */
  function invariantReadouts(n) {
    let count = 0, constants = 0;
    for (let m = 0; m < (1 << n); m++) {
      const r = a => (m >> (((a % n) + n) % n)) & 1;
      let inv = true;
      for (let c = 0; c < n && inv; c++) for (let a = 0; a < n; a++) if (r(a + c) !== r(a)) { inv = false; break; }
      if (inv) { count++; if (m === 0 || m === (1 << n) - 1) constants++; }
    }
    return { total: 1 << n, count, constants };
  }
  return { X, part, same, refines, sameBlock, K1, K2, K12, MEET, TOP, INV6: invariantReadouts(6) };
})();
const WORLD = [0, 2, 3, 6];          // four things on a line; the shifted world is WORLD + SHIFT
const SHIFT = 3;
const PAIR = [2, 1], PAIR_C = 3;      // (2, 1) shifted by 3 is (5, 4)
const ORB = { a: -2, b: 3 };          // two candidate origins, one shift c = b - a apart
const CHAIN = [['00', '01', 1], ['01', '11', 2], ['11', '10', 1]];  // links of ker q1 (1) or ker q2 (2)
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(c => SUB[+c] || c).join('');
const fmtBlocks = P => P.map(b => '{' + b.join(' ') + '}').join(' ');

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (CO.K1.length !== 2 || CO.K2.length !== 2 || [CO.K1, CO.K2].some(K => K.reduce((s, b) => s + b.length, 0) !== 4 || K.some(b => b.length !== 2))) E.push('fiber decomposition 4 = 2 + 2 changed');
  if (!CO.same(CO.MEET, CO.K12) || CO.K12.length !== 4) E.push('the joint kernel is not the meet of the two kernels');
  if (CO.TOP.length !== 1 || CO.TOP[0].length !== 4) E.push('the common coarsening is not a single class');
  if (!CO.refines(CO.K12, CO.K1) || !CO.refines(CO.K12, CO.K2) || CO.refines(CO.K1, CO.K2) || CO.refines(CO.K2, CO.K1)) E.push('the refinement order changed');
  CHAIN.forEach(([a, b, k]) => { if (!CO.sameBlock(k === 1 ? CO.K1 : CO.K2, a, b)) E.push(`chain link ${a}-${b} is not in ker q${k}`); });
  if (CO.INV6.total !== 64 || CO.INV6.count !== 2 || CO.INV6.constants !== 2) E.push('shift-invariant readouts on Z/6 changed');
  for (let x = -6; x <= 6; x++) for (let y = -6; y <= 6; y++) for (let c = -6; c <= 6; c++) if ((x + c) - (y + c) !== x - y) E.push('x - y is not shift invariant');
  if (PAIR[0] + PAIR_C !== 5 || PAIR[1] + PAIR_C !== 4 || 5 - 4 !== PAIR[0] - PAIR[1]) E.push('the pair (2, 1) + 3 changed');
  if (ORB.a + (ORB.b - ORB.a) !== ORB.b || ORB.b - ORB.a !== 5) E.push('the shift between the two origins changed');
  const gaps = w => w.slice(1).map((p, i) => p - w[i]);
  if (gaps(WORLD).join() !== gaps(WORLD.map(p => p + SHIFT)).join() || gaps(WORLD).join() !== '2,1,3') E.push('distances of the shifted world changed');
});
Object.assign(FILM.speed, { open: 0.03, orbit: 0.015, diff: 0.015, cuts: 0.02, join: 0.02, coarse: 0.015, close: 0.025 });

/* one Lean citation, by its GID: LEAN ✓ chip + the declaration's label */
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

/* ---------- part 1: a line of things, shifted ---------- */
const AX = p => 410 + 100 * p;   // p in [-1, 12] → 310 … 1610
function axis(y, a, lo, hi) {
  if (a <= 0.003) return;
  line(AX(lo) - 30, y, AX(hi) + 30, y, C.dim, a * 0.8, 1.5);
  for (let p = lo; p <= hi; p++) {
    line(AX(p), y - 8, AX(p), y + 8, C.dim, a * 0.8, 1.5);
    txt(String(p), AX(p), y + 38, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: a * 0.8 });
  }
}
function world(y, shift, a, label, hot) {
  if (a <= 0.003) return;
  axis(y, a, -1, 12);
  txt(label, AX(-1) - 50, y + 8, { size: 22, fam: F.mono, w: 700, align: 'right', c: hot ? C.now : C.cyan, a, ls: 2 });
  const xs = WORLD.map(p => AX(p + shift)), pearls = ['c', 'm', 'w', 'c'];
  for (let i = 0; i + 1 < xs.length; i++) {
    const y1 = y - 56;
    line(xs[i] + 6, y1, xs[i + 1] - 6, y1, C.white, a * 0.6, 1.5);
    line(xs[i] + 6, y1 - 8, xs[i] + 6, y1 + 8, C.white, a * 0.6, 1.5);
    line(xs[i + 1] - 6, y1 - 8, xs[i + 1] - 6, y1 + 8, C.white, a * 0.6, 1.5);
    txt(String(WORLD[i + 1] - WORLD[i]), (xs[i] + xs[i + 1]) / 2, y1 - 14, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a });
  }
  xs.forEach((x, i) => dot(x, y, 18, pearls[i], a));
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.4) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 10, ab: 2 });
  }
  const out = clamp((S.d - u) / 0.6);
  const wa = clamp((u - L0.s - 0.8) / 0.6) * out;
  world(400, 0, wa, 'WORLD');
  const wb = clamp((u - L0.s - 1.6) / 0.6) * out;
  const s = SHIFT * ease(clamp((u - L0.s - 2.0) / 2.2));
  world(640, s, wb, s >= SHIFT - 1e-6 ? `+${SHIFT}` : `+${s.toFixed(1)}`, s > 0.01 && s < SHIFT - 1e-6);
  /* the question */
  const q = at(S, 1, 0.6) * out;
  txt('distances  2 · 1 · 3   =   2 · 1 · 3', W / 2, 510, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: wb * clamp((u - L0.s - 4.4) / 0.6) });
  txt('readout(WORLD)   ≟   readout(WORLD + 3)', W / 2, 800, { size: 44, fam: F.math, w: 700, align: 'center', c: C.white, a: q, ab: 2 * Q(S, 1, 'tell the two worlds apart', 0.6) });
};

/* ---------- the orbit of origins ---------- */
const AO = p => 960 + 105 * p;   // candidate origins -6 … 6 → 330 … 1590
SCENES.orbit = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.6) * out, y = 380;
  const pa = Q(S, 1, 'Any two origins', 0.5), pb = Q(S, 1, 'a readout that ignores shifts', 0.6);
  txt('candidate origins  A = ℤ     shift  c · a = a + c', 330, 250, { size: 28, fam: F.mono, w: 700, c: C.cyan, a: a0 * (1 - pa) });
  line(AO(-6) - 40, y, AO(6) + 40, y, C.dim, a0 * 0.8, 1.5);
  txt('…', AO(-6) - 70, y + 8, { size: 28, fam: F.mono, align: 'center', c: C.dim, a: a0 });
  txt('…', AO(6) + 70, y + 8, { size: 28, fam: F.mono, align: 'center', c: C.dim, a: a0 });
  /* every shift acts: the whole row slides by one step, again and again, while line 0 is spoken */
  const L0 = lineAt(S, 0), slide = u > L0.s + 1 && u < L0.e + 0.4 ? ((u - L0.s - 1) / 0.9) % 1 : 0;
  for (let p = -7; p <= 6; p++) {
    const hot = pa > 0 && (p === ORB.a || p === ORB.b), x = AO(p) + 105 * eo(slide);
    const edge = clamp((x - AO(-6) + 60) / 60) * clamp((AO(6) + 60 - x) / 60);
    dot(x, y, hot ? 15 : 11, hot ? 'w' : 'c', a0 * edge);
    if (p < -6) continue;
    if (hot) ring(AO(p), y, 26, C.now, a0 * pa, 2.5);
    txt(String(p), AO(p), y + 42, { size: 20, fam: F.mono, align: 'center', c: hot ? C.now : C.dim, a: a0 });
  }
  if (slide > 0) txt('c = +1, +1, +1, …', AO(6), y - 40, { size: 22, fam: F.math, w: 700, align: 'right', c: C.cyan, a: a0 });
  /* a and b, one shift apart */
  if (pa > 0) {
    const xa = AO(ORB.a), xb = AO(ORB.b), k = eo(pa);
    curve(t => { const x = lerp(xa, xb, t * k); return [x, y - 26 - 120 * Math.sin(Math.PI * t * k) * 1]; }, 48, C.now, a0, 2.5);
    if (pa > 0.95) arrow(xb - 30, y - 70, xb - 4, y - 28, C.now, a0, 2.5);
    txt(`c = b − a = ${ORB.b} − (${ORB.a}) = ${ORB.b - ORB.a}`, (xa + xb) / 2, y - 160, { size: 30, fam: F.math, w: 700, align: 'center', c: C.now, a: a0 * pa });
    txt('a', xa - 30, y - 22, { size: 26, fam: F.math, w: 700, align: 'right', c: C.now, a: a0 * pa });
    txt('b', xb + 30, y - 22, { size: 26, fam: F.math, w: 700, c: C.now, a: a0 * pa });
  }
  /* the invariant readout: one value under every origin */
  if (pb > 0) {
    for (let p = -6; p <= 6; p++) {
      const pp = clamp(pb * 1.6 - 0.04 * Math.abs(p - ORB.a));
      box(AO(p) - 34, 452, 68, 50, C.cyan, a0 * pp * 0.8, 1.2, 'rgba(4,10,24,0.7)');
      txt('y', AO(p) - 6, 486, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a: a0 * pp });
      txt('0', AO(p) + 9, 494, { size: 18, fam: F.math, w: 700, align: 'center', c: C.cyan, a: a0 * pp });
    }
    txt('readout', AO(-6) - 50, 486, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: a0 * pb });
    txt('readout(a)  =  readout(a + c)  =  readout(b)', W / 2, 574, { size: 38, fam: F.math, w: 700, align: 'center', c: C.white, a: a0 * Q(S, 1, 'the same value', 0.6) });
    txt(`check on ℤ/6: of the ${CO.INV6.total} readouts to {0, 1}, exactly ${CO.INV6.count} are shift-invariant, the two constants · computed here`, W / 2, 618, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: a0 * Q(S, 1, 'the same value', 0.6, 0.6) });
  }
  /* the four conclusions */
  const p2 = at(S, 2, 0.6) * out;
  if (p2 > 0) {
    panel(330, 650, 1260, 186, p2, C.lean, 'NO ABSOLUTE ORIGIN · 绝对原点不可重构');
    const items = [
      ['(i)', 'readout a = readout b   for all a, b', 0, null],
      ['(ii)', 'no decoder:  decoder ∘ readout ≠ id', 0, 'No decoder'],
      ['(iii)', 'no duplicate:  readout a ↦ (a, a)', 1, 'no process can copy it'],
      ['(iv)', 'some a ≠ b, readout a = readout b', 1, null]
    ];
    items.forEach(([n, s, col, ph], i) => {
      const x = 360 + col * 620, yy = 714 + (i % 2 === 0 ? 0 : 44) - 0;
      const r = ph ? Q(S, 2, ph, 0.5) : p2;
      txt(n, x, yy, { size: 22, fam: F.mono, w: 700, c: C.lean, a: p2 * r });
      txt(s, x + 84, yy, { size: 24, fam: F.math, w: 700, c: C.white, a: p2 * r });
    });
    leanChip(360, 812, 'D5/S3/Observer/Naturality/InvariantOriginRecoveryObstruction.no_absolute_origin_reconstruction', Q(S, 2, 'Lean has checked', 0.5) * out, 22);
  }
};

/* ---------- part 1, pairs: the difference survives ---------- */
const GP = { x0: 200, y0: 760, c: 72, nx: 8, ny: 6 };   // pair grid: x = 0..7 across, y = 0..5 up
const PX = (x, y) => [GP.x0 + GP.c * x + GP.c / 2, GP.y0 - GP.c * y - GP.c / 2];
SCENES.diff = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed']]);
  const a0 = clamp(u / 0.6) * out;
  const f1 = Q(S, 2, 'Each difference is a fiber', 0.6), f2 = Q(S, 2, 'differ only by a shift', 0.6);
  /* the diagonals d = x - y */
  for (let d = -(GP.ny - 1); d <= GP.nx - 1; d++) {
    const pts = [];
    for (let y = 0; y < GP.ny; y++) { const x = y + d; if (x >= 0 && x < GP.nx) pts.push(PX(x, y)); }
    if (pts.length < 2) continue;
    const hot = d === 1, neg = d === -1;
    const col = hot && f1 > 0 ? C.now : neg && f2 > 0 ? C.mag : C.dim;
    const al = hot ? 0.35 + 0.65 * f1 : neg ? 0.35 + 0.65 * f2 : 0.35;
    line(pts[0][0], pts[0][1], pts[pts.length - 1][0], pts[pts.length - 1][1], col, a0 * al, hot || neg ? 3 : 1.2);
  }
  for (let x = 0; x < GP.nx; x++) for (let y = 0; y < GP.ny; y++) {
    const [px, py] = PX(x, y), d = x - y;
    dot(px, py, 6, d === -1 && f2 > 0 ? 'm' : d === 1 && f1 > 0 ? 'w' : 'c', a0 * (d === 1 || d === -1 ? 1 : 0.7));
    if (d === 1) ring(px, py, 12, C.now, a0 * f1, 2);
  }
  for (let x = 0; x < GP.nx; x++) txt(String(x), PX(x, 0)[0], GP.y0 + 32, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: a0 });
  for (let y = 0; y < GP.ny; y++) txt(String(y), GP.x0 - 18, PX(0, y)[1] + 6, { size: 18, fam: F.mono, align: 'right', c: C.dim, a: a0 });
  txt('x →', GP.x0 + GP.c * GP.nx + 16, GP.y0 + 32, { size: 18, fam: F.mono, c: C.cyan, a: a0 });
  txt('y ↑', GP.x0 - 18, GP.y0 - GP.c * GP.ny - 14, { size: 18, fam: F.mono, align: 'right', c: C.cyan, a: a0 });
  /* the pair (2, 1) slides along its diagonal to (5, 4) */
  const s1 = Q(S, 1, 'by three', 0.5), c = PAIR_C * ease(clamp((u - phraseAt(S, 1, 'by three')) / 1.8));
  const pr = Q(S, 1, 'Shift the pair', 0.4);
  if (pr > 0) {
    const [x0, y0] = PX(PAIR[0], PAIR[1]), [x1, y1] = PX(PAIR[0] + c, PAIR[1] + c);
    ring(x0, y0, 20, C.white, a0 * pr * 0.7, 2);
    ring(x1, y1, 22, C.now, a0 * pr, 3);
    dot(x1, y1, 13, 'w', a0 * pr);
  }
  /* right: the formulas */
  const rx = 900;
  txt('q_diff(x, y)  =  x − y', rx, 300, { size: 52, fam: F.math, w: 700, c: C.white, a: at(S, 0, 0.6) * out, ab: 2 });
  txt('(x + c) − (y + c)  =  x − y', rx, 372, { size: 38, fam: F.math, w: 700, c: C.cyan, a: Q(S, 0, 'survives every shift', 0.6) * out });
  txt(`(2, 1)  + ${PAIR_C}  →  (5, 4)`, rx, 486, { size: 44, fam: F.math, w: 700, c: C.white, a: s1 * out });
  txt('5 − 4  =  1  =  2 − 1', rx, 552, { size: 44, fam: F.math, w: 700, c: C.now, a: Q(S, 1, 'still one', 0.6) * out });
  txt('fiber  d = 1 :  { (y + 1, y) : y ∈ ℤ }', rx, 660, { size: 36, fam: F.math, w: 700, c: C.now, a: f1 * out });
  txt('d = 1  and  d = −1 :  two fibers, cut apart', rx, 720, { size: 28, fam: F.mono, w: 700, c: C.mag, a: f2 * out });
  txt('pairs 0 ≤ x < 8, 0 ≤ y < 6 shown · computed here', rx, 790, { size: 18, fam: F.mono, c: C.dim, a: a0 });
};

/* ---------- part 2: four states, two cuts ---------- */
const GX = [420, 620], GY = [420, 620], GS = 136;
const POS = s => ({ x: GX[+s[1]], y: GY[+s[0]] });
function states(a, o = {}) {
  if (a <= 0.003) return;
  CO.X.forEach(s => {
    const p = POS(s), hot = o.hot && o.hot > 0;
    box(p.x - GS / 2, p.y - GS / 2, GS, GS, hot ? C.now : C.cyan, a * (hot ? 0.6 + 0.4 * o.hot : 0.7), hot ? 2.5 : 1.4, 'rgba(4,10,24,0.72)');
    txt(s, p.x, p.y + 18, { size: 60, fam: F.disp, w: 700, align: 'center', c: hot ? mix(C.white, C.now, o.hot) : C.white, a });
    txt('s' + sub(s[0]) + sub(s[1]), p.x, p.y + 52, { size: 20, fam: F.math, align: 'center', c: C.dim, a });
  });
}
const ROWBOX = i => [GX[0] - GS / 2 - 14, GY[i] - GS / 2 - 14, GX[1] - GX[0] + GS + 28, GS + 28];
const COLBOX = j => [GX[j] - GS / 2 - 26, GY[0] - GS / 2 - 26, GS + 52, GY[1] - GY[0] + GS + 52];
function rowFibers(a, labels = true) {
  for (let i = 0; i < 2; i++) {
    const [x, y, w, h] = ROWBOX(i);
    outline(x, y, w, h, C.cyan, a, 3);
    if (labels) txt(`q₁ = ${i}`, x - 24, y + h / 2 + 10, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a });
  }
}
function colFibers(a, labels = true) {
  for (let j = 0; j < 2; j++) {
    const [x, y, w, h] = COLBOX(j);
    outline(x, y, w, h, C.mag, a, 3, [12, 8]);
    if (labels) txt(`q₂ = ${j}`, x + w / 2, y - 16, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a });
  }
}
SCENES.cuts = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [3, 'every state lies in exactly one fiber', 'lean']]);
  const a0 = at(S, 0, 0.6) * out;
  txt('X = {0, 1}²', 160, 236, { size: 34, fam: F.math, w: 700, c: C.white, a: a0 });
  states(a0);
  const r = Q(S, 1, 'reads the first bit', 0.6) * out, c = Q(S, 2, 'reads the second bit', 0.6) * out;
  const third = Q(S, 3, 'Either way', 0.6);
  rowFibers(r * (1 - 0.6 * c * (1 - third)));
  colFibers(c);
  const rx = 900;
  txt('q₁(i, j) = i', rx, 290, { size: 44, fam: F.math, w: 700, c: C.cyan, a: r });
  txt(`fibers  ${fmtBlocks(CO.K1)}`, rx, 344, { size: 30, fam: F.mono, w: 700, c: C.white, a: Q(S, 1, 'two fibers of two', 0.6) * out });
  txt('q₂(i, j) = j', rx, 440, { size: 44, fam: F.math, w: 700, c: C.mag, a: c });
  txt(`fibers  ${fmtBlocks(CO.K2)}`, rx, 494, { size: 30, fam: F.mono, w: 700, c: C.white, a: Q(S, 2, 'the other way', 0.6) * out });
  const sizes = K => K.map(b => b.length).join(' + ');
  txt('X  ≃  Σ (b : B), ConceptFiber(q, b)', rx, 610, { size: 40, fam: F.math, w: 700, c: C.white, a: third * out, ab: 2 });
  txt(`4  =  ${sizes(CO.K1)}  =  ${sizes(CO.K2)}`, rx, 676, { size: 40, fam: F.math, w: 700, c: C.now, a: Q(S, 3, 'four is two plus two', 0.6) * out });
  leanChip(rx, 760, 'D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition', Q(S, 3, 'exactly one fiber', 0.6) * out);
};

/* ---------- the joint cut ---------- */
function miniPartition(x, y, P, col, a, label) {
  if (a <= 0.003) return;
  txt(label, x, y, { size: 26, fam: F.math, w: 700, c: col, a });
  let bx = x + 250;
  P.forEach(b => {
    const w = 26 + b.length * 64;
    outline(bx, y - 34, w, 46, col, a, 2);
    b.forEach((s, i) => txt(s, bx + 18 + 32 + i * 64, y - 2, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a }));
    bx += w + 14;
  });
}
SCENES.join = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'must refine the join', 'lean']]);
  const a0 = clamp(u / 0.6) * out;
  const one = Q(S, 1, 'four fibers of one', 0.6);
  txt('X = {0, 1}²', 160, 236, { size: 34, fam: F.math, w: 700, c: C.white, a: a0 });
  states(a0, { hot: one * out });
  rowFibers(a0 * 0.55, false);
  colFibers(a0 * 0.55, false);
  const rx = 880;
  txt('q₁₂ = conceptJoin(q₁, q₂) : (i, j) ↦ (i, j)', rx, 270, { size: 36, fam: F.math, w: 700, c: C.white, a: at(S, 0, 0.6) * out });
  miniPartition(rx, 360, CO.K1, C.cyan, Q(S, 0, 'keeps together only', 0.6) * out, 'ker q₁');
  miniPartition(rx, 430, CO.K2, C.mag, Q(S, 0, 'what both cuts keep together', 0.6) * out, 'ker q₂');
  miniPartition(rx, 520, CO.MEET, C.now, Q(S, 1, 'the intersection', 0.6) * out, 'ker q₁ ⊓ ker q₂');
  line(rx, 466, rx + 860, 466, C.dim, Q(S, 1, 'the intersection', 0.6) * out, 1.5);
  const p2 = at(S, 2, 0.6) * out;
  txt('q_E refines q₁  and  q_E refines q₂', rx, 630, { size: 32, fam: F.math, w: 700, c: C.white, a: p2 });
  txt('⟹  q_E refines conceptJoin(q₁, q₂)', rx, 680, { size: 32, fam: F.math, w: 700, c: C.white, a: Q(S, 2, 'must refine the join', 0.6) * out });
  leanChip(rx, 760, 'D5/S3/ConceptDynamics/ConceptJoinUniversal.concept_join_universal', Q(S, 2, 'least common refinement', 0.5) * out);
  stamp('LEAST COMMON REFINEMENT', 470, 790, Q(S, 2, 'least common refinement', 0.4, 0.3) * out, C.lean, 26, -0.05);
};

/* ---------- the common coarsening and the duality ---------- */
const HASSE = [
  { id: 'top', x: 1380, y: 290, label: 'q_⊤', P: () => CO.TOP, col: () => C.now },
  { id: 'q1', x: 1160, y: 440, label: 'q₁', P: () => CO.K1, col: () => C.cyan },
  { id: 'q2', x: 1600, y: 440, label: 'q₂', P: () => CO.K2, col: () => C.mag },
  { id: 'q12', x: 1380, y: 590, label: 'q₁₂', P: () => CO.K12, col: () => C.white }
];
function hasse(a, hot) {
  if (a <= 0.003) return;
  const N = Object.fromEntries(HASSE.map(n => [n.id, n]));
  [['top', 'q1'], ['top', 'q2'], ['q1', 'q12'], ['q2', 'q12']].forEach(([s, t]) => line(N[s].x, N[s].y + 36, N[t].x, N[t].y - 36, C.dim, a, 2));
  HASSE.forEach(n => {
    const k = n.P().length, col = n.id === 'top' ? mix(C.white, C.now, hot) : n.col();
    chip(n.x, n.y, 250, 64, `${n.label} · ${k} ${k === 1 ? 'class' : 'classes'}`, col, a, 26, F.math);
  });
  txt('finer cut', 985, 380, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a });
  arrow(1000, 340, 1000, 600, C.dim, a, 2);
  txt('smaller kernel', 985, 580, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a });
}
SCENES.coarse = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [2, 'Finer cuts mean smaller kernels', 'lean'], [3, null, 'argued']]);
  const a0 = clamp(u / 0.6) * out;
  const L1 = lineAt(S, 1);
  const all = clamp((u - phraseAt(S, 1, 'The chain catches all four')) / 0.6);
  txt('X = {0, 1}²', 160, 236, { size: 34, fam: F.math, w: 700, c: C.white, a: a0 });
  states(a0, { hot: all });
  rowFibers(a0 * 0.4 * at(S, 0, 0.6), false);
  colFibers(a0 * 0.4 * at(S, 0, 0.6), false);
  /* the chain, one link per beat while line 1 names it */
  const t0 = L1.s + 0.3, t1 = phraseAt(S, 1, 'The chain catches all four'), beat = (t1 - t0) / CHAIN.length;
  CHAIN.forEach(([s, t, k], i) => {
    const p = clamp((u - t0 - beat * i) / (beat * 0.7));
    if (p <= 0) return;
    const A = POS(s), B = POS(t), col = k === 1 ? C.cyan : C.mag;
    /* a link runs across the gap between the two boxes, from the edge of s to the edge of t */
    const dx = Math.sign(B.x - A.x), dy = Math.sign(B.y - A.y);
    const xs = A.x + dx * GS / 2, ys = A.y + dy * GS / 2, xe = B.x - dx * GS / 2, ye = B.y - dy * GS / 2;
    line(xs, ys, lerp(xs, xe, eo(p)), lerp(ys, ye, eo(p)), col, a0 * out, 8);
    ring(xs, ys, 7, col, a0 * out, 3); if (p > 0.95) ring(xe, ye, 7, col, a0 * out, 3);
    /* the label sits in the same gap: above a horizontal link, right of a vertical one */
    const lab = `~${k === 1 ? '₁' : '₂'}`;
    if (dx) txt(lab, (A.x + B.x) / 2, A.y - 22, { size: 30, fam: F.math, w: 700, align: 'center', c: col, a: a0 * out * p });
    else txt(lab, A.x + 16, (A.y + B.y) / 2 + 10, { size: 30, fam: F.math, w: 700, c: col, a: a0 * out * p });
  });
  if (all > 0) outline(GX[0] - GS / 2 - 40, GY[0] - GS / 2 - 40, GX[1] - GX[0] + GS + 80, GY[1] - GY[0] + GS + 80, C.now, all * out, 3.5);
  txt(`EqvGen(ker q₁ ∪ ker q₂) = ${fmtBlocks(CO.TOP)}`, 160, 790, { size: 26, fam: F.math, w: 700, c: C.now, a: all * out * (1 - at(S, 3, 0.5)) });
  /* the refinement lattice */
  const h = at(S, 2, 0.8) * out;
  hasse(h, Q(S, 2, 'sees no difference at all', 0.6));
  leanChip(1000, 700, 'D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.concept_kernel_order_duality', Q(S, 2, 'Lean has checked', 0.5) * out);
  txt('refines ⟺ smaller kernel · join ↦ ⊓ · coarsening ↦ EqvGen(∪)', 1000, 760, { size: 21, fam: F.math, w: 700, c: C.lean, a: Q(S, 2, 'Lean has checked', 0.5, 0.4) * out });
  /* the Mohist reading: argued, not checked */
  const m = at(S, 3, 0.6) * out;
  if (m > 0) {
    panel(140, 730, 760, 100, m, C.argued, 'MOHIST CANON · 墨经');
    txt('同异交得 · same / different, relative to a standard 法', 164, 800, { size: 26, fam: F.zh, w: 700, c: C.argued, a: m });
  }
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closingCard(S, { from: 0.1, y: 300 });
  const a = clamp((S.u - 2.2) / 0.8) * clamp((S.d - S.u) / 1.2);
  txt('第一章 · CHAPTER 1 · 参照、比较与概念切分', W / 2, 836, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a, ls: 2 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0, si = 4;
  background(t, TL.scenes[si], si, 6);
  states(1, { hot: 1 });
  rowFibers(0.55, true);
  colFibers(0.55, true);
  txt(DATA.film.title_zh, 1300, 340, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1300, 430, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 6 });
  txt('ker q₁ ⊓ ker q₂  =  {00} {01} {10} {11}', 1300, 540, { size: 40, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.55);
  txt(`${DATA.book.code} · FILM`, 1300, 640, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  leanList(W / 2, 790, 1, { align: 'center', size: 19, gap: 38 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 970, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1200, si, TL.scenes[si]);
  post(3);
};
