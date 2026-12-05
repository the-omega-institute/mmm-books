/* Film · Orbits of Seed Perfuming · 种子熏习的轨道 (book omega-religion, chapter 3).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the chapter's hand example
   (ex-relig-ch03-two-bit-seed-perfuming-and-periodic-cycle): X = F2 × F2, a state (s, e) is a hidden seed s and a
   surface e; the readout q(s, e) = e and the update F(s, e) = (s ⊕ e, s).
     the four itineraries n ↦ q(Fⁿ x) and the shift itin (F x) = tail (itin x) (future_itinerary_shift);
     ker q, its pullback (F × F)⁻¹ ker q and their intersection, already the identity, equal to the kernel of the whole
     itinerary (completion_kernel_eq_iterated_pullback_intersection);
     F³ = id, so every state is periodic and has an endless predecessor chain (infinite_backward_chain_iff_periodic);
     the forgetful rule G(s, e) = (0, s): only (0, 0) is periodic, (1, 1) has no predecessor, and the 2-step predecessor
     layer of (0, 1) is empty (backward_chain_and_layer_iff_periodic).
   The readings of the Mandukya Upanishad and of Yogacara are the book's MODEL, labelled ARGUED.
   FILM.init checks every number shown and reports a disagreement as a page error, which stops the render. */
'use strict';

/* ---------- the two-bit model ---------- */
const SP = (() => {
  const X = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const key = ([s, e]) => `${s}${e}`;
  const byKey = k => X.find(x => key(x) === k);
  const q = ([, e]) => e;
  const F = ([s, e]) => [s ^ e, s];
  const G = ([s]) => [0, s];
  const iter = (f, x, n) => { let y = x; for (let i = 0; i < n; i++) y = f(y); return y; };
  const N = 9;
  const itin = x => Array.from({ length: N }, (_, n) => q(iter(F, x, n)));
  const classes = f => { const m = new Map(); X.forEach(x => { const k = String(f(x)); if (!m.has(k)) m.set(k, []); m.get(k).push(key(x)); }); return [...m.values()]; };
  const ker0 = classes(q), ker1 = classes(x => q(F(x))), ker01 = classes(x => [q(x), q(F(x))]);
  const kerItin = classes(x => itin(x).join(''));
  /* on four states a period is at most 4 */
  const periodic = f => X.filter(x => [1, 2, 3, 4].some(m => key(iter(f, x, m)) === key(x))).map(key);
  const layer = (f, y, k) => X.filter(x => key(iter(f, x, k)) === key(y)).map(key);
  return { X, key, byKey, q, F, G, iter, N, itin, ker0, ker1, ker01, kerItin, periodic, layer };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b), X = SP.X, key = SP.key;
  const want = { '00': '000000000', '01': '101101101', '10': '011011011', '11': '110110110' };
  X.forEach(x => { if (SP.itin(x).join('') !== want[key(x)]) E.push(`itinerary of ${key(x)} changed`); });
  X.forEach(x => {
    const a = SP.itin(x), b = SP.itin(SP.F(x));
    if (a[0] !== SP.q(x)) E.push(`head of itin ${key(x)} is not q`);
    for (let n = 0; n + 1 < SP.N; n++) if (b[n] !== a[n + 1]) E.push(`shift fails at ${key(x)}, n = ${n}`);
    if (key(SP.iter(SP.F, x, 3)) !== key(x)) E.push(`F³ ≠ id at ${key(x)}`);
  });
  if (!eq(SP.ker0, [['00', '10'], ['01', '11']])) E.push('ker q changed');
  if (!eq(SP.ker1, [['00', '01'], ['10', '11']])) E.push('(F × F)⁻¹ ker q changed');
  if (!eq(SP.ker01, [['00'], ['01'], ['10'], ['11']]) || !eq(SP.kerItin, SP.ker01)) E.push('two kernels no longer give the itinerary kernel');
  /* the itinerary kernel is the intersection of the pulled-back kernels, pair by pair */
  X.forEach(x => X.forEach(y => {
    const same = SP.itin(x).join('') === SP.itin(y).join('');
    const all = Array.from({ length: SP.N }, (_, n) => SP.q(SP.iter(SP.F, x, n)) === SP.q(SP.iter(SP.F, y, n))).every(Boolean);
    if (same !== all) E.push(`kernel intersection fails at ${key(x)}, ${key(y)}`);
  }));
  if (!eq(SP.periodic(SP.F), ['00', '01', '10', '11'])) E.push('F: not every state is periodic');
  if (!eq(SP.periodic(SP.G), ['00'])) E.push('G: periodic points changed');
  if (!eq(SP.layer(SP.G, [0, 1], 1), ['10', '11']) || SP.layer(SP.G, [0, 1], 2).length || SP.layer(SP.G, [1, 1], 1).length) E.push('G: predecessor layers changed');
  /* every predecessor layer nonempty ⇔ periodic (k up to |X| suffices on a finite set) */
  [SP.F, SP.G].forEach(f => X.forEach(y => {
    const all = [0, 1, 2, 3, 4].every(k => SP.layer(f, y, k).length > 0);
    if (all !== SP.periodic(f).includes(key(y))) E.push(`layer criterion fails at ${key(y)}`);
  }));
  /* the backward chain shown: (0,1) ← (1,1) ← (1,0) ← (0,1) */
  if (!(key(SP.F([1, 1])) === '01' && key(SP.F([1, 0])) === '11' && key(SP.F([0, 1])) === '10')) E.push('the backward chain of (0,1) changed');
});
Object.assign(FILM.speed, { open: 0.012, model: 0.012, itinerary: 0.012, kernel: 0.012, cycle: 0.014, reading: 0.01, close: 0.02 });

const fadeOut = (S, k = 0.6) => clamp((S.d - S.u) / k);
/* a run of [text, family] parts on one baseline: Latin with diacritics in F.math, Chinese in F.zh */
function runs(parts, x, y, o) {
  const ws = parts.map(([s, fam]) => tw(s, o.size, fam, o.w || 700));
  let px = o.align === 'center' ? x - ws.reduce((a, b) => a + b, 0) / 2 : x;
  parts.forEach(([s, fam], k) => { txt(s, px, y, { size: o.size, fam, w: o.w || 700, c: o.c, a: o.a }); px += ws[k]; });
}
const GID = {
  shift: 'D5/S3/ObserverMemory/Trajectories/FutureItineraryShift.future_itinerary_shift',
  kernel: 'D5/S3/ObserverMemory/Trajectories/CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection',
  chain: 'D5/S3/ObserverMemory/BackwardChains/BackwardChainPeriodicity.infinite_backward_chain_iff_periodic',
  layer: 'D5/S3/ObserverMemory/BackwardChains/BackwardChainLayerPeriodicity.backward_chain_and_layer_iff_periodic'
};
/* one Lean citation, looked up by its whole GID: LEAN ✓ chip and the declaration's short name */
function leanChip(x, y, gid, a, size = 22) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}

/* ---------- drawing helpers ---------- */
/* a state (s, e): the seed in magenta, the surface in cyan */
function stLabel(x, cx, cy, size, a, o = {}) {
  if (a <= 0.003) return;
  const parts = [['(', C.white], [String(x[0]), o.plain ? C.white : C.mag], [',', C.white], [String(x[1]), o.plain ? C.white : C.cyan], [')', C.white]];
  const ws = parts.map(([s]) => tw(s, size, F.mono, 700));
  let px = o.left ? cx : cx - ws.reduce((p, w) => p + w, 0) / 2;
  parts.forEach(([s, c], k) => { txt(s, px, cy, { size, fam: F.mono, w: 700, c, a }); px += ws[k]; });
}
const R = 50;
function node(x, cx, cy, a, col = C.white, o = {}) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = o.fill || 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill(); ctx.restore();
  ring(cx, cy, R, col, a, o.hot ? 3.5 : 2);
  stLabel(x, cx, cy + 10, 27, a);
}
function stroke(pts, col, a, lw) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
function head(x, y, an, col, a, lw) {
  const H = 16;
  line(x, y, x - H * Math.cos(an - 0.4), y - H * Math.sin(an - 0.4), col, a, lw);
  line(x, y, x - H * Math.cos(an + 0.4), y - H * Math.sin(an + 0.4), col, a, lw);
}
/* an update arrow between two node centres, bent sideways by `bend` px, drawn up to the fraction p */
function link(x1, y1, x2, y2, bend, col, a, p = 1, lw = 2.5) {
  if (a <= 0.003 || p <= 0) return;
  const L = Math.hypot(x2 - x1, y2 - y1), mx = (x1 + x2) / 2 - (y2 - y1) / L * bend, my = (y1 + y2) / 2 + (x2 - x1) / L * bend;
  const P = t => [(1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2, (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2];
  const t0 = (R + 6) / L, t1 = t0 + (1 - 2 * t0) * p, pts = [];
  for (let i = 0; i <= 40; i++) pts.push(P(t0 + (t1 - t0) * i / 40));
  stroke(pts, col, a, lw);
  const [ax, ay] = pts[40], [bx, by] = pts[38];
  head(ax, ay, Math.atan2(ay - by, ax - bx), col, a, lw);
}
/* F(x) = x: a loop over the node */
function selfLoop(cx, cy, col, a, lw = 2.5) {
  if (a <= 0.003) return;
  const r = 30, ly = cy - R - r + 14;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(cx, ly, r, Math.PI * 0.72, Math.PI * 2.28); ctx.stroke(); ctx.restore();
  const th = Math.PI * 0.28;
  head(cx + r * Math.cos(th), ly + r * Math.sin(th), th + Math.PI / 2, col, a, lw);
}
/* one cell of an itinerary: 1 lit in cyan, 0 dim */
const CW = 62;
function cell(cx, cy, v, a, o = {}) {
  if (a <= 0.003) return;
  const col = o.col || (v ? C.cyan : C.dim), w = o.w || CW;
  box(cx - w / 2 + 4, cy - w / 2 + 4, w - 8, w - 8, col, a * (v || o.col ? 1 : 0.5), o.col ? 2.5 : 1.5, v ? rgba(o.col || C.cyan, 0.2) : null);
  txt(String(v), cx, cy + 10 * w / CW, { size: 26 * w / CW, fam: F.mono, w: 700, align: 'center', c: v ? C.white : C.dim, a });
}
/* a partition of the four states as a row of boxes; classes joined by a bracket */
const STRIP = { x0: 700, w: 200, gap: 26 };
function strip(y, classes, a, label, sub, o = {}) {
  if (a <= 0.003) return;
  txt(label, 150, y + 6, { size: 26, fam: F.math, w: 700, c: o.col || C.white, a });
  txt(sub, 150, y + 40, { size: 19, fam: F.zh, w: 700, c: C.dim, a });
  const order = ['00', '10', '01', '11'], cols = [C.cyan, C.mag, C.white, C.cyan];
  const pos = k => STRIP.x0 + order.indexOf(k) * (STRIP.w + STRIP.gap);
  classes.forEach((cl, ci) => {
    const col = o.single ? C.cyan : cols[ci % cols.length];
    cl.forEach(k => {
      box(pos(k), y - 30, STRIP.w, 56, col, a, 2, rgba(col, 0.1));
      stLabel(SP.byKey(k), pos(k) + STRIP.w / 2, y + 8, 26, a);
    });
    if (cl.length > 1) {
      const xs = cl.map(k => pos(k) + STRIP.w / 2), yb = y + 40 + 12 * ci;
      line(Math.min(...xs), yb, Math.max(...xs), yb, col, a, 3);
      xs.forEach(px => line(px, y + 26, px, yb, col, a, 3));
    }
  });
}

/* ---------- opening: same surface tonight, different tomorrow ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fadeOut(S);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 350, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 100, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 7), W / 2, 600, { size: 54, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  badgeQ(S, [[0, 'the same surface', 'computed'], [1, null, 'argued']]);
  const a0 = at(S, 0, 0.8, 0.6) * out, same = Q(S, 0, 'the same surface', 0.5) * out, next = Q(S, 0, 'different days', 0.5) * out;
  [[0, 1], [1, 1]].forEach((x, k) => {
    const cx = k ? 1300 : 620, y = 300;
    box(cx - 200, y, 400, 250, C.cyan, a0 * 0.6, 1.2, 'rgba(4,10,24,0.66)');
    txt(k ? '心识 B · mind B' : '心识 A · mind A', cx, y + 44, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.white, a: a0 });
    /* the seed is hidden: a dashed box with a question mark */
    ctx.save(); ctx.setLineDash([8, 7]); box(cx - 170, y + 80, 140, 120, C.mag, a0 * 0.8, 1.5); ctx.restore();
    txt('?', cx - 100, y + 160, { size: 54, fam: F.mono, w: 700, align: 'center', c: C.mag, a: a0 });
    txt('seed · 种子', cx - 100, y + 228, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.mag, a: a0 });
    box(cx + 30, y + 80, 140, 120, C.cyan, same, 2.5, rgba(C.cyan, 0.15));
    txt(String(x[1]), cx + 100, y + 162, { size: 60, fam: F.mono, w: 700, align: 'center', c: C.white, a: same });
    txt('surface · 现行', cx + 100, y + 228, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: same });
    arrow(cx + 100, y + 262, cx + 100, y + 330, C.white, next * 0.8, 2.5);
    const nx = SP.q(SP.F(x));
    chip(cx + 100, y + 370, 190, 60, `next: ${nx}`, nx ? C.cyan : C.white, next, 26);
  });
  txt('≠', 960, 690, { size: 54, fam: F.math, w: 700, align: 'center', c: C.mag, a: next });
  const b = Q(S, 1, 'Mandukya Upanishad', 0.6) * out;
  runs([['Māṇḍūkya: jāgrat · svapna · suṣupti   ', F.math], ['醒 · 梦 · 熟睡', F.zh]], W / 2, 790, { size: 24, align: 'center', c: C.argued, a: b });
  runs([['Yogācāra: bīja   ', F.math], ['唯识 · 种子', F.zh]], W / 2, 836, { size: 24, align: 'center', c: C.argued, a: Q(S, 1, 'Yogacara explains', 0.6) * out });
};

/* ---------- the model: seed gives rise to surface, both perfume the seed ---------- */
SCENES.model = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, "In the book's reading", 'argued']]);
  const a0 = clamp(u / 0.6) * out;
  const X0 = 330, X1 = 560, T0 = 360, T1 = 640;
  txt('t', 200, T0 + 10, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 });
  txt('t + 1', 200, T1 + 10, { size: 30, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 });
  const hs = Q(S, 0, 'hidden seed s', 0.5) * out, ve = Q(S, 0, 'visible surface e', 0.5) * out;
  ctx.save(); ctx.setLineDash([8, 7]); box(X0 - 55, T0 - 50, 110, 100, C.mag, hs, 2); ctx.restore();
  txt('s', X0, T0 + 14, { size: 44, fam: F.math, w: 700, align: 'center', c: C.mag, a: hs });
  txt('seed · 种子 · hidden', X0, T0 - 64, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.mag, a: hs });
  box(X1 - 55, T0 - 50, 110, 100, C.cyan, ve, 2, rgba(C.cyan, 0.12));
  txt('e', X1, T0 + 14, { size: 44, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ve });
  txt('surface · 现行 · read', X1, T0 - 64, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: ve });
  const rd = Q(S, 0, 'visible surface e', 0.5, 0.6) * out;
  txt('q(s, e) = e', 700, T0 + 12, { size: 34, fam: F.math, w: 700, c: C.cyan, a: rd });
  /* next step: e′ = s (gives rise), s′ = s ⊕ e (perfumes) */
  const g = Q(S, 1, 'brings forth', 0.6) * out, pf = Q(S, 1, 'perfume the next seed', 0.6) * out;
  ctx.save(); ctx.setLineDash([8, 7]); box(X0 - 55, T1 - 50, 110, 100, C.mag, pf, 2); ctx.restore();
  txt('s′', X0, T1 + 14, { size: 40, fam: F.math, w: 700, align: 'center', c: C.mag, a: pf });
  box(X1 - 55, T1 - 50, 110, 100, C.cyan, g, 2, rgba(C.cyan, 0.12));
  txt('e′', X1, T1 + 14, { size: 40, fam: F.math, w: 700, align: 'center', c: C.cyan, a: g });
  arrow(X0 + 40, T0 + 56, X1 - 40, T1 - 56, C.white, g, 2.5);
  txt('生起 · gives rise', X1 + 20, T1 - 84, { size: 18, fam: F.zh, w: 700, c: C.white, a: g });
  arrow(X0, T0 + 56, X0, T1 - 92, C.mag, pf, 2.5);
  arrow(X1 - 30, T0 + 56, X0 + 22, T1 - 92, C.mag, pf * 0.8, 2);
  ring(X0, T1 - 74, 16, C.mag, pf, 2);
  txt('⊕', X0, T1 - 66, { size: 24, fam: F.math, w: 700, align: 'center', c: C.mag, a: pf });
  txt('熏习 · perfumes', X0 - 24, T1 - 110, { size: 18, fam: F.zh, w: 700, align: 'right', c: C.mag, a: pf });
  txt('F(s, e) = (s ⊕ e, s)', 700, T1 + 12, { size: 34, fam: F.math, w: 700, c: C.white, a: pf });
  /* the update table, computed */
  const x = 1100, tb = Q(S, 1, 'perfume the next seed', 0.6, 0.6) * out;
  panel(x, 230, 640, 470, tb, C.cyan, 'UPDATE TABLE · 更新表');
  txt('x', x + 90, 310, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: tb });
  txt('q(x)', x + 250, 310, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: tb });
  txt('F(x)', x + 420, 310, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: tb });
  txt('q(F x)', x + 560, 310, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: tb });
  SP.X.forEach((s, k) => {
    const y = 380 + k * 80, r = Q(S, 1, 'perfume the next seed', 0.4, 0.8 + 0.35 * k) * out;
    stLabel(s, x + 90, y, 28, r);
    txt(String(SP.q(s)), x + 250, y, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: r });
    arrow(x + 300, y - 9, x + 350, y - 9, C.dim, r, 2);
    stLabel(SP.F(s), x + 420, y, 28, r);
    txt(String(SP.q(SP.F(s))), x + 560, y, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: r });
  });
  const m = Q(S, 2, "In the book's reading", 0.6) * out;
  txt('种子生现行，现行熏种子', 180, 800, { size: 32, fam: F.zh, w: 700, c: C.argued, a: m });
  runs([['bīja → samudācāra · vāsanā   ', F.math], ['· 论证，非 Lean 结果', F.zh]], 180, 846, { size: 20, c: C.argued, a: m });
};

/* ---------- itineraries and the shift ---------- */
SCENES.itinerary = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  const a0 = clamp(u / 0.6) * out, x0 = 330, y0 = 320, dy = 84;
  txt('n', 220, y0 - 50, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 });
  txt('itin x (n) = q(Fⁿ x)', x0 - 30, 212, { size: 26, fam: F.math, w: 700, c: C.white, a: a0 });
  for (let n = 0; n < SP.N; n++) txt(String(n), x0 + n * CW, y0 - 50, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a0 });
  const focus = Q(S, 1, 'one, one, zero', 0.5) * out, shift = Q(S, 2, 'Step once first', 0.5) * out;
  SP.X.forEach((x, k) => {
    const y = y0 + k * dy, it = SP.itin(x), hot = SP.key(x) === '11' ? focus : SP.key(x) === '01' ? shift : 0;
    stLabel(x, 220, y + 10, 26, a0);
    it.forEach((v, n) => cell(x0 + n * CW, y, v, at(S, 0, 0.3, 0.6 + 0.12 * n) * out));
    if (hot > 0) box(x0 - CW / 2 - 6, y - CW / 2 - 4, SP.N * CW + 12, CW + 8, C.now, hot, 2.5);
  });
  txt('period 3 · F³ = id · computed here', x0 - 30, y0 + 4 * dy + 4, { size: 20, fam: F.mono, w: 700, c: C.dim, a: focus });
  /* the shift, cell by cell */
  const px = 1080, pa = shift;
  panel(px, 230, 660, 420, pa, C.cyan, 'SHIFT · 移位');
  const c0 = px + 210, sw = 56, it11 = SP.itin([1, 1]), it01 = SP.itin([0, 1]), rm = Q(S, 2, 'minus its first entry', 0.5) * out;
  txt('itin (1,1)', px + 24, 328, { size: 20, fam: F.mono, w: 700, c: C.white, a: pa });
  it11.slice(0, 8).forEach((v, n) => cell(c0 + n * sw, 320, v, pa, n === 0 && rm > 0 ? { col: C.mag, w: 52 } : { w: 52 }));
  if (rm > 0) { line(c0 - 18, 302, c0 + 18, 338, C.mag, rm, 3); line(c0 - 18, 338, c0 + 18, 302, C.mag, rm, 3); }
  txt('tail', px + 24, 433, { size: 20, fam: F.mono, w: 700, c: C.mag, a: rm });
  it11.slice(1, 8).forEach((v, n) => cell(c0 + n * sw, 425, v, rm, { w: 52 }));
  txt('itin F(1,1)', px + 24, 528, { size: 20, fam: F.mono, w: 700, c: C.white, a: rm });
  txt('= itin (0,1)', px + 24, 556, { size: 18, fam: F.mono, w: 700, c: C.dim, a: rm });
  it01.slice(0, 7).forEach((v, n) => cell(c0 + n * sw, 530, v, rm, { w: 52 }));
  const ok = at(S, 2, 0.5, 1.6) * out;
  txt('equal entry by entry · computed here', px + 24, 616, { size: 18, fam: F.mono, w: 700, c: C.cyan, a: ok });
  const l = at(S, 3, 0.5) * out;
  txt('itin (F x) = tail (itin x)', px, 740, { size: 30, fam: F.math, w: 700, c: C.white, a: l });
  leanChip(px, 800, GID.shift, Q(S, 3, 'Lean proves', 0.5, 0.2) * out, 22);
};

/* ---------- the hidden seed: kernels and their intersection ---------- */
SCENES.kernel = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  const a0 = clamp(u / 0.6) * out, x0 = 360, ys = [250, 334];
  [[0, 1], [1, 1]].forEach((x, k) => {
    stLabel(x, 220, ys[k] + 10, 26, a0);
    SP.itin(x).slice(0, 6).forEach((v, n) => cell(x0 + n * CW, ys[k], v, a0));
  });
  const now = Q(S, 0, 'right now both surfaces', 0.5) * out, part = Q(S, 1, 'they part', 0.5) * out;
  box(x0 - CW / 2, ys[0] - CW / 2 - 6, CW, ys[1] - ys[0] + CW + 12, C.now, now, 2.5);
  txt('same now', x0 - CW / 2, ys[1] + 66, { size: 18, fam: F.mono, w: 700, c: C.now, a: now });
  box(x0 + CW / 2, ys[0] - CW / 2 - 6, CW, ys[1] - ys[0] + CW + 12, C.mag, part, 2.5);
  txt('part', x0 + CW, ys[0] - 46, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.mag, a: part });
  const sd = Q(S, 1, 'Only the hidden seed', 0.5) * out;
  txt('seed 0  vs  seed 1 · 种子不同', x0 + 6 * CW - 8, (ys[0] + ys[1]) / 2 + 7, { size: 18, fam: F.zh, w: 700, c: C.mag, a: sd });
  /* the partitions */
  strip(470, SP.ker0, Q(S, 2, 'The surface kernel', 0.5) * out, 'ker q', '此刻 · now');
  strip(580, SP.ker1, Q(S, 2, 'pulled back one step', 0.5) * out, '(F × F)⁻¹ ker q', '下一刻 · next');
  const both = Q(S, 4, 'split all four', 0.5) * out;
  if (both > 0) line(150, 650, 1600, 650, C.dim, both, 1.5);
  strip(710, SP.ker01, both, 'both · 两核之交', 'ker q ∩ (F × F)⁻¹ ker q', { single: true });
  txt(`${SP.ker01.length} classes of 1 · computed here`, 1600, 800, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: both });
  /* the theorem */
  const l = at(S, 3, 0.5) * out;
  txt('ker (itin) = ⋂ₙ (Fⁿ × Fⁿ)⁻¹ ker q', 1012, 270, { size: 30, fam: F.math, w: 700, c: C.white, a: l });
  leanChip(1012, 336, GID.kernel, Q(S, 3, 'Lean proves', 0.5, 0.2) * out, 19);
};

/* ---------- no beginning: periodic points and predecessor chains ---------- */
const FPOS = { '00': [300, 500], '01': [650, 330], '10': [800, 600], '11': [500, 600] };
const GPOS = { '10': [1150, 360], '11': [1150, 600], '01': [1410, 480], '00': [1660, 480] };
SCENES.cycle = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a0 = clamp(u / 0.6) * out;
  txt('F(s, e) = (s ⊕ e, s)', 180, 236, { size: 28, fam: F.math, w: 700, c: C.white, a: a0 });
  const rest = Q(S, 0, 'rests on itself', 0.5) * out, cyc = Q(S, 0, 'cycle of three', 0.8) * out;
  SP.X.forEach(x => {
    const k = SP.key(x), [cx, cy] = FPOS[k], [tx, ty] = FPOS[SP.key(SP.F(x))];
    if (k === '00') selfLoop(cx, cy, C.cyan, rest);
    else link(cx, cy, tx, ty, -40, C.cyan, a0, cyc);
  });
  SP.X.forEach(x => node(x, ...FPOS[SP.key(x)], a0, C.white));
  const back = Q(S, 1, 'traced back forever', 0.6) * out;
  runs([['(0,1) ← (1,1) ← (1,0) ← (0,1) ← (1,1) ← ⋯', F.math]], 180, 716, { size: 26, c: C.white, a: back });
  txt(`periodic: ${SP.periodic(SP.F).length} of 4 · computed here`, 180, 756, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: back });
  const l = Q(S, 2, 'exactly when it is periodic', 0.5) * out;
  txt('endless predecessor chain  ⇔  periodic   (finite space)', 180, 802, { size: 24, fam: F.math, w: 700, c: C.white, a: l });
  leanChip(180, 852, GID.chain, Q(S, 2, 'Lean proves', 0.5, 0.2) * out, 20);
  /* the forgetful rule */
  const g = Q(S, 3, 'forgetful rule', 0.6) * out;
  if (g > 0) line(980, 260, 980, 840, C.dim, g * 0.6, 1.5);
  txt('G(s, e) = (0, s) · 会遗忘的规则', 1060, 236, { size: 28, fam: F.zh, w: 700, c: C.white, a: g });
  SP.X.forEach(x => {
    const k = SP.key(x), [cx, cy] = GPOS[k], [tx, ty] = GPOS[SP.key(SP.G(x))];
    if (k === '00') selfLoop(cx, cy, C.cyan, g);
    else link(cx, cy, tx, ty, 0, C.cyan, g, g);
  });
  const np = Q(S, 3, 'no predecessor', 0.5) * out;
  SP.X.forEach(x => node(x, ...GPOS[SP.key(x)], g, SP.key(x) === '11' ? C.mag : C.white, { hot: SP.key(x) === '11' && np > 0 }));
  txt('no predecessor', 1150, 684, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: np });
  const br = Q(S, 4, 'breaks after one step', 0.5) * out;
  runs([['layer 1 of (0,1) = {(1,0), (1,1)}', F.math]], 1060, 732, { size: 22, c: C.white, a: br });
  runs([['layer 2 of (0,1) = ∅', F.math]], 1060, 768, { size: 22, c: C.mag, a: br });
  const np2 = Q(S, 4, 'Neither is periodic', 0.5) * out;
  txt(`periodic: only (0,0) · computed here`, 1060, 804, { size: 20, fam: F.mono, w: 700, c: C.cyan, a: np2 });
  leanChip(1060, 852, GID.layer, np2, 20);
};

/* ---------- the reading: argued ---------- */
SCENES.reading = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'argued']]);
  const a0 = clamp(u / 0.6) * out, x = 1060, w = 680;
  /* correspondence table, the book's MODEL */
  panel(x, 230, w, 470, a0, C.argued, 'MODEL · 模型诠释');
  const rows = [
    [0, 'seed s', [['种子 · ', F.zh], ['bīja, held in ālaya', F.math]]],
    [0, 'surface e', [['现行 · ', F.zh], ['samudācāra', F.math]]],
    [0, 'update F', [['熏习 · ', F.zh], ['vāsanā', F.math]]],
    [1, 'cycle', [['无始相续 · ', F.zh], ['anādi', F.math]]],
    [2, 'change the rule', [['转依 · ', F.zh], ['āśraya-parāvṛtti', F.math]]]
  ];
  const ph = ['store consciousness', 'means periodic', 'changes the rule'];
  rows.forEach(([k, l, r], i) => {
    const y = 310 + i * 76, ra = Q(S, k, ph[k], 0.5, 0.2 * i) * out;
    txt(l, x + 26, y, { size: 22, fam: F.mono, w: 700, c: C.white, a: ra });
    txt('↔', x + 250, y, { size: 22, fam: F.math, w: 700, c: C.dim, a: ra });
    runs(r, x + 290, y, { size: 22, c: C.argued, a: ra });
  });
  /* reprise: the surface kernel is coarser than the itinerary kernel; the gap is the seed */
  const rp = clamp(u / 0.6) * (1 - at(S, 1, 0.5)) * out;
  txt(`ker q: ${SP.ker0.length} classes`, 180, 320, { size: 30, fam: F.math, w: 700, c: C.cyan, a: rp });
  txt(`ker (itin): ${SP.kerItin.length} classes`, 180, 376, { size: 30, fam: F.math, w: 700, c: C.white, a: rp });
  txt('computed here', 180, 414, { size: 18, fam: F.mono, w: 700, c: C.dim, a: rp });
  runs([['the gap is the seed · 差别在种子 · ', F.zh], ['ālaya', F.math]], 180, 490, { size: 26, c: C.argued, a: Q(S, 0, 'store consciousness', 0.5) * (1 - at(S, 1, 0.5)) * out });
  /* the verse */
  const v = Q(S, 1, 'realm without beginning', 0.6) * out;
  panel(180, 230, 760, 330, v, C.argued, 'QUOTED BY ASAṄGA · 无著《摄大乘论》引');
  txt('无始时来界，一切法等依，', 210, 316, { size: 30, fam: F.zh, w: 700, c: C.white, a: v });
  txt('由此有诸趣，及涅槃证得。', 210, 366, { size: 30, fam: F.zh, w: 700, c: C.white, a: v });
  txt('the realm without beginning, support of all things;', 210, 430, { size: 19, fam: F.mono, c: C.dim, a: v });
  txt('by it the paths of rebirth, and nirvana attained.', 210, 460, { size: 19, fam: F.mono, c: C.dim, a: v });
  runs([['《阿毗达磨大乘经》偈 · ', F.zh], ['Abhidharma-mahāyāna-sūtra', F.math]], 210, 520, { size: 19, w: 400, c: C.dim, a: v });
  const t = Q(S, 2, 'of the basis', 0.6) * out;
  txt('转依：改变规则 F，而非倒带过去', 180, 640, { size: 28, fam: F.zh, w: 700, c: C.argued, a: t });
  txt('change the rule F, not rewind the states', 180, 684, { size: 20, fam: F.mono, w: 700, c: C.argued, a: t });
  txt('argued in the text, not a Lean result', 180, 790, { size: 22, fam: F.mono, w: 700, c: C.argued, a: Q(S, 3, 'argued, not proved', 0.5) * out });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  ctx.save(); ctx.translate(W / 2, 520); ctx.scale(0.9, 0.9); ctx.translate(-W / 2, -520);
  closingCard(S, { from: 0.2, y: 280 });
  ctx.restore();
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 60.0;
  background(t, TL.scenes[4], 4, 6);
  ctx.save(); ctx.translate(-20, 40);
  SP.X.forEach(x => {
    const k = SP.key(x), [cx, cy] = FPOS[k], [tx, ty] = FPOS[SP.key(SP.F(x))];
    if (k === '00') selfLoop(cx, cy, C.cyan, 1);
    else link(cx, cy, tx, ty, -40, C.cyan, 1, 1);
  });
  SP.X.forEach(x => node(x, ...FPOS[SP.key(x)], 1, C.white));
  ctx.restore();
  txt('F(s, e) = (s ⊕ e, s)', 540, 820, { size: 32, fam: F.math, w: 700, align: 'center', c: C.white });
  txt(DATA.film.title_zh, 1340, 380, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1340, 470, { size: 48, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 5 });
  txt('itin (F x) = tail (itin x)', 1340, 590, { size: 36, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.55);
  txt(`${DATA.book.code} · FILM`, 1340, 790, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1340, 846, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  txt(DATA.book.title.en, 1340, 890, { size: 22, fam: F.disp, w: 700, align: 'center', c: C.white, a: 0.8 });
  hud(t, 1800, 4, TL.scenes[4]);
  post(3);
};
