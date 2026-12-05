/* Film · Memory for the Future · 记忆为未来而存 (book omega-philosophy, chapter 5).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     the three-state process of chapter 5 (ex-phil-ch05-three-state-memory-and-forgetting-entropy), as frozen in
     MinimalMacroFactorizationCounterexample: F(0) = 0, F(1) = 2, F(2) = 2; readout q(0) = q(1) = A, q(2) = B;
     its itineraries q(F^k x) and the earliest future mismatch of 0 and 1 (k* = 1, EarliestFutureWitness);
     the clock witnesses of ClockTimeVersusRefinementDepth: a one-state system (depth 0 at every clock time) and the
     four-state cycle zero -> one -> two -> reveal -> zero, readout true only at reveal (first mismatch of zero and
     one at step 2, so completion depth >= 2);
     a forgetting step g(0) = g(1) = 0, g(2) = 2 on the law (1/4, 1/4, 1/2): H falls from 3/2 ln 2 to ln 2 and the
     drop is the reverse conditional entropy 1/2 ln 2 (DeterministicEntropyStep). Entropies of these dyadic laws are
     kept as exact rational multiples of ln 2.
   Lean (film.json "lean"): deterministic_three_state_process_has_no_macro_factorization,
   memory_is_earliest_future_witness, clock_time_does_not_determine_refinement_depth, deterministic_entropy_step.
   Locke, Husserl, Bergson and Zhuangzi's zuowang are the book's MODEL readings and carry the ARGUED badge. */
'use strict';

const MEM = (() => {
  const F = [0, 2, 2], q = ['A', 'A', 'B'];
  const iter = (x, k) => { for (let i = 0; i < k; i++) x = F[x]; return x; };
  const itin = (x, n) => Array.from({ length: n }, (_, k) => q[iter(x, k)]);
  const firstMismatch = (x, y, n = 8) => { for (let k = 0; k < n; k++) if (q[iter(x, k)] !== q[iter(y, k)]) return k; return null; };
  /* a macro rule Fbar on {A, B} must send q(x) to q(F x) for every x */
  const demands = [0, 1, 2].map(x => [q[x], q[F[x]], x]);
  const macroRules = [];
  for (const a of ['A', 'B']) for (const b of ['A', 'B']) macroRules.push({ A: a, B: b });
  const goodRules = macroRules.filter(r => demands.every(([from, to]) => r[from] === to));
  /* the clock: the delayed four-state cycle */
  const CYC = ['zero', 'one', 'two', 'reveal'], cyc = i => (i + 1) % 4, flash = i => (i === 3 ? 1 : 0);
  const cycItin = (x, n) => { const o = []; for (let k = 0; k < n; k++) { o.push(flash(x)); x = cyc(x); } return o; };
  const cycFirst = (x, y) => { for (let k = 0; k < 8; k++) if (cycItin(x, k + 1)[k] !== cycItin(y, k + 1)[k]) return k; return null; };
  /* forgetting: g merges 1 into 0; dyadic law, entropies as exact multiples of ln 2 (coefficient = sum p log2(1/p)) */
  const g = [0, 0, 2];
  const p = [[1, 4], [1, 4], [1, 2]];                         // [numerator, denominator]
  const add = (a, b) => { const n = a[0] * b[1] + b[0] * a[1], d = a[1] * b[1]; const k = gcd(n, d); return [n / k, d / k]; };
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; }
  const mul = (a, b) => { const n = a[0] * b[0], d = a[1] * b[1]; const k = gcd(n, d); return [n / k, d / k]; };
  const log2inv = r => { const v = r[1] / r[0]; const l = Math.log2(v); if (Math.abs(l - Math.round(l)) > 1e-12) throw new Error('not dyadic'); return Math.round(l); };
  const H = law => law.reduce((s, r) => (r[0] ? add(s, mul(r, [log2inv(r), 1])) : s), [0, 1]);
  const push = law => { const o = law.map(() => [0, 1]); law.forEach((r, x) => { o[g[x]] = add(o[g[x]], r); }); return o; };
  const after = push(p);
  /* reverse conditional entropy H(X_t | X_{t+1}) = sum_y P(y) H(X_t | X_{t+1} = y) */
  const condH = (() => {
    let s = [0, 1];
    after.forEach((py, y) => {
      if (!py[0]) return;
      const fiber = p.map((r, x) => (g[x] === y ? mul(r, [py[1], py[0]]) : null)).filter(Boolean);
      s = add(s, mul(py, H(fiber)));
    });
    return s;
  })();
  const Hnum = law => law.reduce((s, r) => { const v = r[0] / r[1]; return v > 0 ? s - v * Math.log(v) : s; }, 0);
  return { F, q, iter, itin, firstMismatch, demands, macroRules, goodRules, CYC, cyc, flash, cycItin, cycFirst, g, p, after, H, condH, Hnum };
})();
const frac = r => (r[1] === 1 ? String(r[0]) : `${r[0]}/${r[1]}`);
const lnCoef = r => (r[0] === 0 ? '0' : r[0] === r[1] ? 'ln 2' : `(${frac(r)}) ln 2`);

FILM.init.push(() => {
  const E = window.FILM_ERRORS, M = MEM;
  if (M.goodRules.length !== 0) E.push('a macro rule exists — the counterexample changed');
  if (M.firstMismatch(0, 1) !== 1) E.push('earliest future mismatch of 0 and 1 should be 1');
  if (M.itin(0, 4).join('') !== 'AAAA' || M.itin(1, 4).join('') !== 'ABBB' || M.itin(2, 4).join('') !== 'BBBB') E.push('itineraries changed');
  const pairs = [0, 1, 2].map(x => M.q[x] + M.q[M.F[x]]);
  if (new Set(pairs).size !== 3) E.push('the one-step memory pair should separate all three states');
  if (M.cycItin(0, 4).join('') !== '0001' || M.cycItin(1, 4).join('') !== '0010' || M.cycFirst(0, 1) !== 2) E.push('clock cycle changed');
  const h0 = M.H(M.p), h1 = M.H(M.after);
  if (frac(h0) !== '3/2' || frac(h1) !== '1' || frac(M.condH) !== '1/2') E.push(`entropy changed: ${frac(h0)} ${frac(h1)} ${frac(M.condH)}`);
  const lhs = M.Hnum(M.p) - M.Hnum(M.after), rhs = (M.condH[0] / M.condH[1]) * Math.LN2;
  if (Math.abs(lhs - rhs) > 1e-12 || Math.abs(M.Hnum(M.p) - 1.5 * Math.LN2) > 1e-12) E.push('entropy step identity fails numerically');
  if (M.after.map(frac).join() !== '1/2,0,1/2') E.push('pushed law changed');
});
Object.assign(FILM.speed, { open: 0.02, three: 0.012, witness: 0.012, clock: 0.02, forget: 0.012, zuowang: 0.016, close: 0.02 });

/* ---------- helpers ---------- */
function badgeFrom(S, seq) {
  let cur = null, st = 0;
  seq.forEach(e => { const s0 = phraseAt(S, e[0], e[1]); if (S.u >= s0) { cur = e; st = s0; } });
  if (cur) badge(clamp((S.u - st) / 0.5) * clamp((S.d - S.u) / 0.5), cur[2]);
}
/* one Lean citation by its whole GID: LEAN ✓ chip, the last name component, and the namespace below in small type */
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const size = o.size || 26, lbl = r.label || r.name, cut = lbl.lastIndexOf('.');
  const mod = lbl.slice(0, cut + 1), nm = lbl.slice(cut + 1);
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 17, F.mono, 700, 1) + 20, wn = tw(nm, size, F.mono, 700);
  const x0 = o.align === 'center' ? x - (wh + 14 + wn) / 2 : x;
  fillBox(x0, y - 23, wh, 31, C.lean, a);
  txt(head, x0 + 10, y - 2, { size: 17, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(nm, x0 + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  txt(mod, x0 + wh + 14, y + 25, { size: 15, fam: F.mono, c: C.lean, a: a * 0.6 });
}
/* closingCard (engine) with two-line citation chips so long Lean names stay in frame */
function endCard(S, o = {}) {
  const from = o.from || 0, a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cy = o.y || 270, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.3 * a, cx, cy: cy - 30, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, cy - 70, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, cy + 10, { size: 70, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, cy + 74, { size: 36, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  if (o.chapter) {
    txt(o.chapter[0], cx, cy + 126, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
    txt(o.chapter[1], cx, cy + 158, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: p2 * 0.8, ls: 2 });
  }
  const dy = o.chapter ? 70 : 0;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, cy + 140 + dy, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, cy + 178 + dy, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  let y = cy + 250 + dy;
  (DATA.lean || []).filter(r => r.kind === 'theorem').forEach(r => { leanChip(cx, y, r.gid, p3, { align: 'center', size: 24 }); y += 62; });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 6, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
const RCOL = v => (v === 'A' ? C.cyan : C.mag);
function node(x, y, label, a, col = C.white, r = 38, size = r) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, r, col, a, 2.5);
  txt(String(label), x, y + size * 0.34, { size, fam: F.mono, w: 700, align: 'center', c: col, a });
}
function cell(x, y, v, a, hot = false, w = 70, h = 56) {
  if (a <= 0.003) return;
  const col = RCOL(v);
  box(x - w / 2, y - h / 2, w, h, hot ? C.now : col, a * (hot ? 1 : 0.8), hot ? 2.5 : 1.4, rgba(hot ? C.now : col, hot ? 0.18 : 0.1));
  txt(v, x, y + 12, { size: 32, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : col, a });
}
/* a self-loop arc above a node */
function loop(x, y, r, col, a) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y - r - 26, 26, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke(); ctx.restore();
  const ex = x + 26 * Math.cos(Math.PI * 2.25), ey = y - r - 26 + 26 * Math.sin(Math.PI * 2.25);
  arrow(ex - 4, ey - 6, ex, ey, col, a, 2.5);
}
function arcArrow(x1, x2, y, h, col, a) {
  if (a <= 0.003) return;
  curve(t => [x1 + (x2 - x1) * t, y - h * Math.sin(Math.PI * t)], 40, col, a, 2.5);
  const t = 0.97, px = x1 + (x2 - x1) * t, py = y - h * Math.sin(Math.PI * t);
  arrow(px, py, x2, y, col, a, 2.5);
}

/* ---------- 1 · retention ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.2) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  badgeFrom(S, [[0, null, 'argued']]);
  const a = at(S, 0, 0.8, 0.3) * clamp((S.d - u) / 0.5);
  if (a <= 0) return;
  /* a timeline: past (retention), now, future (protention) */
  const y = 470, x0 = 260, x1 = 1660, xn = 960;
  line(x0, y, x1, y, C.dim, a, 2);
  for (let k = -5; k <= 5; k++) {
    const x = xn + k * 130, past = k < 0, fut = k > 0;
    const fade = past ? 1 - 0.15 * -k : fut ? 0.35 : 1;
    if (k === 0) { ring(x, y, 16, C.now, a, 3); dot(x, y, 9, 'w', a); } else dot(x, y, 7, past ? 'c' : 'm', a * fade);
  }
  txt('NOW', xn, y - 40, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.now, a });
  txt('RETENTION · 滞留', xn - 400, y + 70, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a });
  txt('PROTENTION · 前摄', xn + 400, y + 70, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: a * at(S, 1, 0.6) });
  txt('Locke · Essay II.xxvii', xn - 400, 300, { size: 26, fam: F.disp, w: 600, align: 'center', c: C.argued, a });
  txt('Husserl · inner time-consciousness', xn + 300, 300, { size: 26, fam: F.disp, w: 600, align: 'center', c: C.argued, a: a * Q(S, 0, 'Husserl', 0.6) });
  const qa = Q(S, 1, 'memory is kept for the future', 0.6) * a;
  arrow(xn - 380, y + 140, xn + 380, y + 140, C.now, qa, 3);
  txt('the past is kept for what it predicts · 过去为预测而存', xn, y + 200, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: qa });
};

/* ---------- 2 · three states, no macro rule ---------- */
const TX = [580, 880, 1180];
SCENES.three = S => {
  const u = S.u, M = MEM, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [3, 'Lean checks', 'lean']]);
  const a0 = at(S, 0, 0.6) * out, ny = 330;
  txt('x', 330, ny + 12, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 });
  for (let x = 0; x < 3; x++) node(TX[x], ny, x, a0, x < 2 && at(S, 2, 0.4) > 0 ? C.now : C.white);
  /* the process F */
  const fa = Q(S, 0, 'sends zero to itself', 0.6) * out;
  loop(TX[0], ny, 38, C.white, fa);
  const fb = Q(S, 0, 'sends both one and two', 0.6) * out;
  arcArrow(TX[1] + 30, TX[2] - 30, ny - 30, 60, C.white, fb);
  loop(TX[2], ny, 38, C.white, fb);
  txt('F', TX[0] - 70, ny - 80, { size: 30, fam: F.math, w: 700, c: C.white, a: fa });
  /* the readout q */
  const qa = at(S, 1, 0.6) * out, ry = 460;
  txt('q(x)', 330, ry + 12, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: qa });
  for (let x = 0; x < 3; x++) cell(TX[x], ry, M.q[x], qa);
  /* next readout */
  const na = at(S, 2, 0.6) * out, my = 580;
  txt('q(F x)', 330, my + 12, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: na });
  for (let x = 0; x < 3; x++) {
    const pa = na * clamp((u - phraseAt(S, 2, 'one step later') - 0.3 * x) / 0.4);
    cell(TX[x], my, M.q[M.F[x]], pa, x < 2);
    arrow(TX[x], ry + 32, TX[x], my - 32, C.dim, pa * 0.7, 1.6);
  }
  /* the macro rule demanded by each state */
  const ma = at(S, 3, 0.6) * out;
  panel(1330, 240, 400, 420, ma, C.mag, 'MACRO RULE  F̄ : {A, B} → {A, B}');
  M.demands.forEach(([from, to, x], k) => {
    const y = 320 + k * 80, clash = x < 2;
    txt(`from ${x}:`, 1360, y, { size: 24, fam: F.mono, w: 700, c: C.dim, a: ma });
    txt(`F̄(${from}) = ${to}`, 1490, y, { size: 30, fam: F.math, w: 700, c: clash ? C.now : C.white, a: ma });
  });
  txt('F̄(A) = A and F̄(A) = B', 1530, 580, { size: 24, fam: F.math, w: 700, align: 'center', c: C.now, a: ma * Q(S, 3, 'predicts the next reading', 0.5) });
  txt(`${M.goodRules.length} of ${M.macroRules.length} rules work`, 1530, 624, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ma * Q(S, 3, 'predicts the next reading', 0.5, 0.4) });
  leanChip(W / 2, 760, 'D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization', Q(S, 3, 'Lean checks', 0.6) * out, { align: 'center' });
};

/* ---------- 3 · the earliest future witness ---------- */
SCENES.witness = S => {
  const u = S.u, M = MEM, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a = at(S, 0, 0.6) * out, K = 6, gx = 560, gdx = 135, gy = 300, gdy = 100;
  for (let k = 0; k < K; k++) txt(`k = ${k}`, gx + k * gdx, gy - 60, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('q(Fᵏ x)', gx - 170, gy - 60, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a });
  const hot = Q(S, 1, 'first disagree at step one', 0.5);
  for (let x = 0; x < 3; x++) {
    const y = gy + x * gdy, ra = a * clamp((u - lineAt(S, 0).s - 0.6 - 1.4 * x) / 0.5);
    node(gx - 170, y, x, ra, x < 2 && hot > 0 ? C.now : C.white, 32);
    const it = M.itin(x, K);
    it.forEach((v, k) => cell(gx + k * gdx, y, v, ra * clamp((u - lineAt(S, 0).s - 0.6 - 1.4 * x - 0.12 * k) / 0.3), hot > 0 && x < 2 && k === M.firstMismatch(0, 1)));
  }
  /* the first mismatch column */
  const k1 = M.firstMismatch(0, 1), cx = gx + k1 * gdx;
  if (hot > 0) {
    box(cx - 52, gy - 40, 104, gdy + 80, C.now, hot * out, 2);
    txt(`k* = ${k1}`, cx, gy + 3 * gdy - 22, { size: 28, fam: F.math, w: 700, align: 'center', c: C.now, a: hot * out });
  }
  /* the one-step memory pair separates all three states */
  const pa = Q(S, 1, 'one step of memory', 0.6) * out;
  txt('(q(x), q(F x))', 1520, gy - 60, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: pa });
  for (let x = 0; x < 3; x++) txt(`(${M.q[x]}, ${M.q[M.F[x]]})`, 1520, gy + x * gdy + 12, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.white, a: pa });
  txt('3 distinct', 1520, gy + 3 * gdy - 22, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: pa });
  /* the law */
  const la = at(S, 2, 0.6) * out;
  txt('q(x) = q(y)  ⟹  ( dist(x, y) = some k  ⟺  0 < k  ∧  q(Fᵏ x) ≠ q(Fᵏ y)  ∧  ∀ j < k, q(Fʲ x) = q(Fʲ y) )', W / 2, 690, { size: 28, fam: F.math, w: 700, align: 'center', c: C.white, a: la });
  leanChip(W / 2, 770, 'D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness', Q(S, 2, 'the memory distance', 0.6) * out, { align: 'center' });
};

/* ---------- 4 · clock time and depth ---------- */
SCENES.clock = S => {
  const u = S.u, M = MEM, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'argued'], [0, 'A one-state system', 'computed'], [2, 'Lean proves', 'lean']]);
  const a = at(S, 0, 0.6) * out;
  txt('“Clock time is not lived time.” · Bergson', W / 2, 205, { size: 26, fam: F.disp, w: 600, align: 'center', c: C.argued, a: a * (1 - at(S, 1, 0.6)) });
  /* left: one state, ticking */
  const la = Q(S, 0, 'A one-state system', 0.6) * out;
  panel(160, 240, 640, 430, la, C.cyan, 'ONE STATE · 单态系统');
  node(480, 420, '•', la, C.white, 44);
  loop(480, 420, 44, C.cyan, la);
  const L0 = lineAt(S, 0), tick = Math.max(0, Math.min(100, Math.floor(100 * clamp((u - phraseAt(S, 0, 'can tick') - 0.2) / Math.max(1, L0.e - phraseAt(S, 0, 'can tick') - 0.6)))));
  txt(`clock t = ${tick}`, 480, 540, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: la });
  txt('depth = 0', 480, 610, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: la * Q(S, 0, 'its depth stays zero', 0.5) });
  /* right: the four-state cycle with one flash */
  const ra = at(S, 1, 0.6) * out;
  panel(860, 240, 860, 430, ra, C.mag, 'FOUR-STATE CYCLE · 四态循环');
  const cxs = [960, 1110, 1260, 1410], cy = 340;
  for (let i = 0; i < 4; i++) {
    node(cxs[i], cy, M.CYC[i], ra, i < 2 && Q(S, 1, 'its first two states', 0.4) > 0 ? C.now : M.flash(i) ? C.mag : C.white, 40, 17);
    if (i < 3) arrow(cxs[i] + 44, cy, cxs[i + 1] - 44, cy, C.dim, ra, 2);
  }
  /* wrap-around arrow reveal -> zero, below */
  curve(t => [1410 - 450 * t, cy + 40 + 30 * Math.sin(Math.PI * t)], 40, C.dim, ra * 0.8, 2);
  arrow(975, cy + 46, 962, cy + 36, C.dim, ra * 0.8, 2);
  txt('flash', 1410, cy - 52, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ra });
  /* itineraries of zero and one */
  const ia = Q(S, 1, 'agree for two steps', 0.6) * out;
  const f = M.cycFirst(0, 1);
  for (let k = 0; k < 5; k++) txt(`k=${k}`, 1105 + k * 120, 440, { size: 16, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ia });
  [0, 1].forEach((x, r) => {
    const y = 470 + r * 70, it = M.cycItin(x, 5);
    txt(M.CYC[x], 1000, y + 10, { size: 24, fam: F.mono, w: 700, align: 'right', c: C.now, a: ia });
    it.forEach((v, k) => {
      const hot = k === f, X = 1060 + k * 120;
      box(X, y - 24, 90, 46, hot ? C.now : v ? C.mag : C.dim, ia * (hot ? 1 : 0.7), hot ? 2.5 : 1.2, rgba(hot ? C.now : v ? C.mag : C.dim, v ? 0.25 : 0.06));
      txt(v ? 'flash' : '·', X + 45, y + 8, { size: v ? 20 : 30, fam: F.mono, w: 700, align: 'center', c: hot ? C.now : v ? C.mag : C.dim, a: ia });
    });
  });
  txt(`first split at step ${f}  ⟹  completion depth ≥ ${f}`, 1310, 640, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: ia * Q(S, 1, 'before they split', 0.5) });
  leanChip(W / 2, 760, 'D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth', Q(S, 2, 'Lean proves', 0.6, 0.4) * out, { align: 'center' });
};

/* ---------- 5 · forgetting and entropy ---------- */
SCENES.forget = S => {
  const u = S.u, M = MEM, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a = at(S, 0, 0.6) * out, xs = [360, 560, 760], y0 = 300, y1 = 560, BH = 150;
  txt('t', 220, y0 + 10, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a });
  txt('t + 1', 220, y1 + 10, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a });
  const pa = at(S, 1, 0.6) * out;
  for (let x = 0; x < 3; x++) {
    node(xs[x], y0, x, a, C.white, 34);
    const ga = a * clamp((u - lineAt(S, 0).s - 0.6 - 0.3 * x) / 0.5);
    arrow(xs[x] + (xs[M.g[x]] - xs[x]) * 0.06, y0 + 40, xs[M.g[x]] + (xs[x] - xs[M.g[x]]) * 0.1, y1 - 44, x === 1 ? C.now : C.dim, ga, x === 1 ? 3 : 2);
    node(xs[x], y1, x, a * (M.after[x][0] ? 1 : 0.3), C.white, 34);
    /* probability bars to the right of each node */
    const h0 = BH * M.p[x][0] / M.p[x][1], h1 = BH * M.after[x][0] / M.after[x][1];
    fillBox(xs[x] + 44, y0 + 34 - h0 * pa, 22, h0 * pa, C.cyan, pa * 0.85);
    txt(frac(M.p[x]), xs[x] + 55, y0 + 62, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: pa });
    const qa = Q(S, 1, 'The entropy falls', 0.5) * out;
    fillBox(xs[x] + 44, y1 + 34 - h1 * qa, 22, h1 * qa, C.mag, qa * 0.85);
    txt(frac(M.after[x]), xs[x] + 55, y1 + 62, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: qa });
  }
  txt('g : 1 ↦ 0', 560, 440, { size: 26, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 0, 'merges state one', 0.5) * out });
  /* the entropy ledger */
  panel(960, 240, 760, 430, pa, C.cyan, 'ENTROPY · 熵（nats）');
  const h0 = M.H(M.p), h1 = M.H(M.after);
  txt(`H(pₜ) = ${lnCoef(h0)} ≈ ${M.Hnum(M.p).toFixed(4)}`, 1000, 330, { size: 30, fam: F.math, w: 700, c: C.white, a: pa });
  const qa = Q(S, 1, 'to log two', 0.5) * out;
  txt(`H(pₜ₊₁) = ${lnCoef(h1)} ≈ ${M.Hnum(M.after).toFixed(4)}`, 1000, 400, { size: 30, fam: F.math, w: 700, c: C.white, a: qa });
  const ca = Q(S, 2, 'the entropy of the forgotten past', 0.6) * out;
  line(1000, 440, 1680, 440, C.dim, ca, 1.2);
  txt(`drop = ${lnCoef([h0[0] * h1[1] - h1[0] * h0[1], h0[1] * h1[1]])}`, 1000, 500, { size: 30, fam: F.math, w: 700, c: C.now, a: ca });
  txt(`H(Xₜ | Xₜ₊₁) = ½ · ln 2 + ½ · 0 = ${lnCoef(M.condH)}`, 1000, 560, { size: 28, fam: F.math, w: 700, c: C.now, a: ca });
  txt('zero ⟺ g injective on the support', 1000, 626, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 3, 'zero exactly when', 0.6) * out });
  leanChip(W / 2, 760, 'D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step', Q(S, 2, 'Lean proves', 0.6, 0.6) * out, { align: 'center' });
};

/* ---------- 6 · the price, and zuowang ---------- */
SCENES.zuowang = S => {
  const u = S.u, M = MEM, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [1, null, 'argued']]);
  const a = at(S, 0, 0.6) * out * (1 - at(S, 1, 0.6, -0.2) * 0.65);
  /* before forgetting: memory pairs of 0 and 1 differ; after: one merged state */
  node(560, 330, 0, a, C.white, 34); node(560, 470, 1, a, C.white, 34);
  txt(`(q(x), q(F x)) = (${M.q[0]}, ${M.q[M.F[0]]})`, 640, 342, { size: 28, fam: F.math, w: 700, c: C.cyan, a });
  txt(`(q(x), q(F x)) = (${M.q[1]}, ${M.q[M.F[1]]})`, 640, 482, { size: 28, fam: F.math, w: 700, c: C.mag, a });
  const ma = Q(S, 0, 'the merged state', 0.6) * out * (1 - at(S, 1, 0.6, -0.2) * 0.65);
  arrow(1010, 340, 1180, 395, C.now, ma, 2.5); arrow(1010, 470, 1180, 415, C.now, ma, 2.5);
  node(1260, 405, 'g', ma, C.now, 40);
  txt('next reading:  A ?  B ?', 1340, 418, { size: 30, fam: F.math, w: 700, c: C.now, a: ma });
  txt('g(0) = g(1), but (A, A) ≠ (A, B): no function of g(x) recovers the pair', W / 2, 590, { size: 26, fam: F.math, w: 700, align: 'center', c: C.white, a: ma * Q(S, 0, 'A or B', 0.5) });
  /* Zhuangzi */
  const za = at(S, 1, 0.6) * out;
  panel(260, 640, 1400, 190, za, C.argued, 'MODEL · 坐忘 ZUOWANG');
  txt('“堕肢体，黜聪明，离形去知，同于大通，此谓坐忘。”', W / 2, 718, { size: 36, fam: F.zh, w: 700, align: 'center', c: C.white, a: za });
  txt('“I let my limbs fall away, dismiss perception, leave form and knowing, and merge with the great pervader.”', W / 2, 770, { size: 21, fam: F.disp, w: 600, align: 'center', c: C.argued, a: za });
  txt('forgetting relieves the load · and costs a prediction', W / 2, 808, { size: 19, fam: F.mono, w: 700, align: 'center', c: C.argued, a: za * Q(S, 1, 'counts what each one costs', 0.6) });
};

/* ---------- 7 · ledger ---------- */
SCENES.close = S => {
  badgeFrom(S, [[0, null, 'lean']]);
  endCard(S, { from: 0.1, chapter: ['第五章 · 记忆、遗忘与经验时间', 'CHAPTER 5 · MEMORY, FORGETTING, AND EXPERIENCED TIME'] });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 50.0, M = MEM;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1320, cy: 420, camZ: 7, lw: 1.4, dots: false });
  panel(110, 200, 820, 520, 1, C.cyan, 'ITINERARIES · 未来读出');
  for (let x = 0; x < 3; x++) {
    const y = 330 + x * 120;
    node(200, y, x, 1, x < 2 ? C.now : C.white, 34);
    M.itin(x, 5).forEach((v, k) => cell(320 + k * 120, y, v, 1, x < 2 && k === 1));
  }
  for (let k = 0; k < 5; k++) txt(`k=${k}`, 320 + k * 120, 268, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim });
  txt('k* = 1', 440, 690, { size: 26, fam: F.math, w: 700, align: 'center', c: C.now });
  txt(DATA.film.title_zh, 1370, 360, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1370, 455, { size: 42, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('memory = the earliest future mismatch', 1370, 540, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan });
  bloom(0.6);
  (DATA.lean || []).forEach((r, k) => leanChip(1370, 615 + k * 54, r.gid, 1, { align: 'center', size: 19 }));
  txt(`${DATA.book.code} · FILM`, 1370, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, 960, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1500, 2, TL.scenes[2]);
  post(3);
};
