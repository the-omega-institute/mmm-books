/* NAMING//LOOP · 名字沿路走: three scenes of one shape, every step makes sense, yet the loop does not close.
     lift       the double cover p(z) = z² of the circle: a base path w(t) of appearances, the two individuals named at
                t = 0 and followed by continuation (each small step keeps the square root nearer the last point), and a
                snapshot rule s(w) that names from the current appearance alone, with its naming of the covering circle
     tolerance  S₃ acting on the six orders of the words a, b, c by act(p, s) = s ∘ p⁻¹: the tolerance set of a base
                sentence, two permutations applied one after the other, and their composite
     narrative  three chapters with transitions t₁₂, t₂₃, t₁₃ ∈ {+1, −1} on their overlaps: a reading passed round the
                triangle by g_i = t_ij · g_j, and every reading g and every family of units u enumerated
   Every number on the stage is computed here. Colours: cyan = Alpha, within tolerance, a literal reading (+1); violet =
   Beta, an ironic reading (−1); magenta = a jump, a misnaming, an escape or a contradiction; amber = now (the
   appearance at time t, the sentence on the move, the reading being passed on). Read-only probe for the browser suite:
   NL_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const TW = 2 * Math.PI, DEG = 180 / Math.PI;
  const rng = TRV.mulberry32(20261203);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = (n) => String(n).split('').map((d) => SUBS[+d]).join('');

  /* ---------- state ---------- */
  const M_LEAN = [0, 0, 1, 0, 0, 0];   // the meaning of the Lean example: 1 at cab only
  const S = {
    scene: 'lift', wind: '1', mode: 'history', cut: 180,
    base: 0, p1: 'L', p2: 'F', eps: 0, m: M_LEAN.slice(),
    tr: { 12: -1, 23: -1, 13: 1 }
  };
  let geo = {};

  /* ---------- scene: lifting on the double cover ---------- */
  const LIFT_N = 720, RING_M = 720;
  const WINDS = { 1: 1, 2: 2, '-1': -1 };
  /** The angle of the appearance w(t) = e^{i·angle}. It is carried as an angle, so w(1) = w(0) holds exactly. */
  function baseAngle(t, wind = S.wind) {
    if (wind === 'back') return 1.5 * Math.PI * (1 - Math.abs(1 - 2 * t));
    return TW * WINDS[wind] * t;
  }
  const pt = (a) => [Math.cos(a), Math.sin(a)];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const neg = (z) => [-z[0], -z[1]];
  const square = (z) => [z[0] * z[0] - z[1] * z[1], 2 * z[0] * z[1]];
  /** The principal square root of x + iy, with √−1 = i. */
  const csqrt = (x, y) => { const r = Math.hypot(x, y); return [Math.sqrt(Math.max(0, (r + x) / 2)), (y < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (r - x) / 2))]; };
  /** Of the two square roots of the appearance at angle a, the one nearer `prev`, with both distances. */
  function nearRoot(a, prev) {
    const w = pt(a), r = csqrt(w[0], w[1]), q = neg(r), dr = dist(r, prev), dq = dist(q, prev);
    return dr <= dq ? { z: r, near: dr, far: dq } : { z: q, near: dq, far: dr };
  }
  const liftCache = {};
  /** The lifts from the anchors +1 (Alpha) and −1 (Beta), continued sample by sample, with the checks of every step. */
  function lifts(wind = S.wind) {
    if (liftCache[wind]) return liftCache[wind];
    const out = { plus: [[1, 0]], minus: [[-1, 0]], near: 0, far: Infinity, sqErr: 0 };
    for (let j = 1; j <= LIFT_N; j++) {
      const a = baseAngle(j / LIFT_N, wind);
      for (const arr of [out.plus, out.minus]) { const r = nearRoot(a, arr[j - 1]); arr.push(r.z); out.near = Math.max(out.near, r.near); out.far = Math.min(out.far, r.far); }
    }
    for (let j = 0; j <= LIFT_N; j++) { const w = pt(baseAngle(j / LIFT_N, wind)); for (const z of [out.plus[j], out.minus[j]]) out.sqErr = Math.max(out.sqErr, dist(square(z), w)); }
    return (liftCache[wind] = out);
  }
  /** A lift at any time: the sample itself, or the square root of w(t) nearer the sample just before t. */
  function liftAt(arr, t, wind = S.wind) {
    const u = t * LIFT_N, j = Math.min(LIFT_N, Math.floor(u + 1e-9));
    return Math.abs(u - j) < 1e-9 ? arr[j] : nearRoot(baseAngle(t, wind), arr[j]).z;
  }
  /** The snapshot rule with its cut at `cut` degrees: the square root of w whose angle lies in [cut/2 − 180°, cut/2). */
  function snap(a, cut = S.cut) {
    const c = cut / DEG; let u = ((a % TW) + TW) % TW;
    if (u >= c) u -= TW;
    return pt(u / 2);
  }
  /** Which individual (by history) the snapshot rule names Alpha at time t. */
  const pickAt = (t) => { const Lf = lifts(), s = snap(baseAngle(t)); return dist(s, liftAt(Lf.plus, t)) < dist(s, liftAt(Lf.minus, t)) ? 'alpha' : 'beta'; };
  /** The times on the 720-step grid at which the snapshot rule switches from one individual to the other. */
  function switchTimes() {
    const out = []; let last = pickAt(0);
    for (let j = 1; j <= LIFT_N; j++) { const p = pickAt(j / LIFT_N); if (p !== last) out.push(j / LIFT_N); last = p; }
    return out;
  }
  /** The naming of the covering circle by the current rule, at 720 sample points: 0 = Alpha, 1 = Beta. */
  function ringNames(mode = S.mode, cut = S.cut) {
    const names = [];
    for (let m = 0; m < RING_M; m++) { const phi = TW * (m + 0.5) / RING_M; names.push(mode === 'constant' ? 0 : dist(snap(2 * phi, cut), pt(phi)) < 1e-6 ? 0 : 1); }
    const jumps = [];
    for (let m = 0; m < RING_M; m++) if (names[m] !== names[(m + RING_M - 1) % RING_M]) jumps.push((360 * m) / RING_M);
    return { names, jumps, values: new Set(names).size };
  }
  /** The jump of the snapshot rule across its cut: |s(just before) − s(just after)|. */
  const cutGap = () => { const c = S.cut / DEG; return dist(snap(c - 1e-6), snap(c + 1e-6)); };
  function liftNow(t) {
    const Lf = lifts(), a = baseAngle(t);
    return { Lf, a, w: pt(a), A: liftAt(Lf.plus, t), B: liftAt(Lf.minus, t), s: snap(a), pick: S.mode === 'snapshot' ? pickAt(t) : null };
  }

  /* ---------- scene: tolerance in S₃ ---------- */
  const SENT = [[0, 1, 2], [0, 2, 1], [2, 0, 1], [2, 1, 0], [1, 2, 0], [1, 0, 2]];   // abc, acb, cab, cba, bca, bac: round the hexagon
  const word3 = (s) => s.map((i) => 'abc'[i]).join('');
  const PERMS = { id: [0, 1, 2], F: [1, 0, 2], L: [0, 2, 1], O: [2, 1, 0], C: [1, 2, 0], D: [2, 0, 1] };   // p[i] = p(i)
  const PKEYS = ['id', 'F', 'L', 'O', 'C', 'D'];
  const PNAME = { id: '1', F: '(0 1)', L: '(1 2)', O: '(0 2)', C: '(0 1 2)', D: '(0 2 1)' };
  const inv = (p) => { const q = []; p.forEach((v, i) => { q[v] = i; }); return q; };
  const mul = (a, b) => b.map((v) => a[v]);          // (a · b)(i) = a(b(i)): b acts first
  const act = (p, s) => inv(p).map((j) => s[j]);     // act(p, s) = s ∘ p⁻¹
  const sIndex = (s) => SENT.findIndex((x) => x.join('') === s.join(''));
  const pKey = (p) => PKEYS.find((k) => PERMS[k].join('') === p.join(''));
  const fmtM = (v) => (v === 0.5 ? '0.5' : String(v));
  function tol() {
    const s0 = SENT[S.base], m = (s) => S.m[sIndex(s)], d = (a, b) => Math.abs(m(a) - m(b)), eps = S.eps;
    const moved = (k) => act(PERMS[k], s0), inT = (k) => d(moved(k), s0) <= eps;
    const T = PKEYS.filter(inT);
    const s1 = moved(S.p1), s2 = act(PERMS[S.p2], s1), comp = pKey(mul(PERMS[S.p2], PERMS[S.p1])), sc = moved(comp), bm = moved(S.p2);
    const failures = [];
    for (const a of T) for (const b of T) if (!inT(pKey(mul(PERMS[b], PERMS[a])))) failures.push([a, b]);
    return { s0, s1, s2, sc, bm, comp, T, m, inT, in1: inT(S.p1), in2: inT(S.p2), inC: inT(comp), d1: d(s1, s0), d2b: d(bm, s0), d21: d(s2, s1), d20: d(s2, s0), failures,
      same: sIndex(sc) === sIndex(s2), lean: S.base === 0 && S.p1 === 'L' && S.p2 === 'F' && eps === 0 && S.m.every((v, i) => v === M_LEAN[i]) };
  }

  /* ---------- scene: gluing three chapters ---------- */
  const EDGES = [['12', 0, 1], ['23', 1, 2], ['13', 0, 2]];
  const ginv = (x) => 1 / x;   // in {+1, −1} each element is its own inverse; written out to follow g_i = t_ij · g_j
  const ALL3 = [1, -1].flatMap((a) => [1, -1].flatMap((b) => [1, -1].map((c) => [a, b, c])));
  const sgn = (v) => (v > 0 ? '+1' : '−1');
  const fmtG = (g) => `(${g.map(sgn).join(', ')})`;
  function glue() {
    const t = S.tr;
    const eqs = (g) => EDGES.map(([k, i, j]) => g[i] === t[k] * g[j]);
    const frames = ALL3.filter((g) => eqs(g).every(Boolean));
    const units = ALL3.filter((u) => EDGES.every(([k, i, j]) => t[k] === ginv(u[i]) * u[j]));
    const g1 = 1, g2 = ginv(t[12]) * g1, g3 = ginv(t[23]) * g2, back = t[13] * g3;
    const book = t[12] === -1 && t[23] === -1 ? (t[13] === 1 ? 'coboundary' : 'frustrated') : null;
    return { frames, units, eqs, loop: t[12] * t[23] * ginv(t[13]), walk: [g1, g2, g3, back], ok: back === g1, book };
  }

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  const fontOf = (o) => `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`;
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = fontOf(o); ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const measure = (ctx, str, o) => { ctx.font = fontOf(o || {}); return ctx.measureText(str).width; };
  /** Text kept inside the box b: the anchor slides until the whole label fits. */
  function label(ctx, str, x, y, color, o, b) {
    o = o || {};
    const size = o.size || 11, w = measure(ctx, str, o), al = o.align || 'center';
    const left = clamp(al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, b.x + 2, b.x + b.w - w - 2);
    text(ctx, str, left, clamp(y, b.y + size * 0.65 + 1, b.y + b.h - size * 0.65 - 1), color, Object.assign({}, o, { align: 'left', base: 'middle' }));
  }
  const thick = () => (TRV.thumbMode ? 2.2 : 1);
  function ring(ctx, x, y, r, color, width, dash) {
    ctx.strokeStyle = color; ctx.lineWidth = width * thick(); if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU); ctx.stroke(); ctx.setLineDash([]);
  }
  const disc = (ctx, x, y, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU); ctx.fill(); };
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function arrow(ctx, x1, y1, x2, y2, color, width, dash) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 6 + 2 * thick();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width * thick(); if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.6, y2 - Math.sin(a) * h * 0.6); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)); ctx.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
  }
  const lerp = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
  const NAMES = () => [L('甲', 'Alpha'), L('乙', 'Beta')];
  const degOf = (z) => { const d = Math.round(((Math.atan2(z[1], z[0]) * DEG) + 360) % 360) % 360; return `${d}°`; };
  const num = (v) => (Math.abs(v) < 5e-4 ? '0.000' : `${v < 0 ? '−' : ''}${Math.abs(v).toFixed(3)}`);
  const fmtC = (z) => `${num(z[0])} ${z[1] < -5e-4 ? '−' : '+'} ${Math.abs(z[1]) < 5e-4 ? '0.000' : Math.abs(z[1]).toFixed(3)}i`;
  /** The progress of a rail with `last` whole steps: steps done k, and the fraction of the step under way. */
  const progress = (t, last) => { const k = Math.min(last, Math.floor(t + 1e-9)); return { k, fr: k < last ? clamp(t - k, 0, 1) : 0 }; };

  /* ---------- scene drawing: lifting ---------- */
  function liftLayout(bx) {
    const rw = Math.min(bx.h / 2 - 36, bx.w * 0.19), rs = Math.min(bx.w / 2 - 44, bx.h / 4 - 26);
    if (rw >= rs) { const cy = bx.y + bx.h / 2 + 4; return { wide: true, R: Math.max(16, rw), c1: [bx.x + bx.w * 0.27, cy], c2: [bx.x + bx.w * 0.73, cy] }; }
    const cx = bx.x + bx.w / 2;
    return { wide: false, R: Math.max(16, rs), c1: [cx, bx.y + bx.h * 0.25 + 8], c2: [cx, bx.y + bx.h * 0.75] };
  }
  function drawLift(ctx, bx, t, words) {
    const N = liftNow(t), Lf = N.Lf, lay = liftLayout(bx), R = lay.R, c1 = lay.c1, c2 = lay.c2;
    const at = (c, z, r = R) => [c[0] + r * z[0], c[1] - r * z[1]];
    const snapMode = S.mode === 'snapshot', named = S.mode !== 'history', nm = NAMES();
    const j = Math.min(LIFT_N, Math.floor(t * LIFT_N + 1e-9));
    // the covering circle; under a naming rule, an outer band coloured by the name of each point, with the jumps marked
    ring(ctx, c1[0], c1[1], R, TRV.alpha(P.ink, 0.32), 1.2);
    const band = R + 9;
    if (named) {
      const rn = ringNames();
      ctx.lineWidth = 5 * thick(); ctx.lineCap = 'butt';
      let m0 = 0;
      for (let m = 1; m <= RING_M; m++) {
        if (m < RING_M && rn.names[m] === rn.names[m0]) continue;
        ctx.strokeStyle = TRV.alpha(rn.names[m0] ? P.violet : P.cyan, 0.6);
        ctx.beginPath(); ctx.arc(c1[0], c1[1], band, -(TW * m0) / RING_M, -(TW * m) / RING_M, true); ctx.stroke();
        m0 = m;
      }
      for (const d of rn.jumps) {
        const z = pt(d / DEG), a = at(c1, z, band - 8), b = at(c1, z, band + 8);
        ctx.strokeStyle = P.magenta; ctx.lineWidth = 2.4 * thick(); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }
    ring(ctx, c2[0], c2[1], R, TRV.alpha(P.ink, 0.32), 1.2);
    if (snapMode) {   // the cut of the snapshot rule on the base circle
      const z = pt(S.cut / DEG), a = at(c2, z, R * 0.55), b = at(c2, z, R + 12);
      ctx.strokeStyle = TRV.alpha(P.magenta, 0.85); ctx.lineWidth = 1.6 * thick(); ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
      // the label sits just below the cut line, inside the circle
      if (words && R >= 50) { const p = at(c2, z, R * 0.42); label(ctx, L(`切口 ${S.cut}°`, `cut ${S.cut}°`), p[0] - z[1] * 12, p[1] + z[0] * 12, P.magenta, { size: 10 }, bx); }
    }
    // the path of the appearance so far, drawn as a ribbon that moves outward with time, so that loops stay apart
    ctx.strokeStyle = TRV.alpha(P.ink, 0.5); ctx.lineWidth = 1.6 * thick(); ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i <= j; i++) { const p = at(c2, pt(baseAngle(i / LIFT_N)), R + 5 + 9 * (i / LIFT_N)); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
    { const p = at(c2, N.w, R + 5 + 9 * t); ctx.lineTo(p[0], p[1]); }
    ctx.stroke();
    // the two lifts so far
    for (const [arr, col] of [[Lf.plus, P.cyan], [Lf.minus, P.violet]]) {
      ctx.strokeStyle = TRV.alpha(col, 0.85); ctx.lineWidth = 3 * thick(); ctx.beginPath();
      for (let i = 0; i <= j; i++) { const p = at(c1, arr[i]); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      const p = at(c1, liftAt(arr, t)); ctx.lineTo(p[0], p[1]); ctx.stroke();
    }
    // the fiber over w(t): the two individuals with the same appearance
    { const a = at(c1, N.A), b = at(c1, N.B); ctx.strokeStyle = TRV.alpha(P.ink, 0.28); ctx.lineWidth = 1 * thick(); ctx.setLineDash([3, 4]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]); }
    // the anchors ±1 of the baptism and the base point 1
    for (const z of [[1, 0], [-1, 0]]) { const a = at(c1, z, R - 5), b = at(c1, z, R + 5); ctx.strokeStyle = TRV.alpha(P.ink, 0.6); ctx.lineWidth = 1.4 * thick(); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    if (words && R >= 70) {   // the anchors and the base point 1, just below the horizontal diameter
      for (const [z, s] of [[[1, 0], '+1'], [[-1, 0], '−1']]) { const p = at(c1, z, R * 0.8); label(ctx, s, p[0], p[1] + 13, P.dim, { size: 10 }, bx); }
      const p = at(c2, [1, 0], R * 0.8); label(ctx, '1', p[0], p[1] + 13, P.dim, { size: 10 }, bx);
    }
    // the snapshot rule's choice now, labelled beside the circle (along the tangent) to keep clear of the names
    if (snapMode) {
      const p = at(c1, N.s), bad = N.pick === 'beta';
      ring(ctx, p[0], p[1], 12, bad ? P.magenta : TRV.alpha(P.ink, 0.85), 2);
      if (words) { const q = at(c1, N.s, R - 10); label(ctx, 's(w)', q[0] - N.s[1] * 24, q[1] - N.s[0] * 24, bad ? P.magenta : P.ink, { size: 11, weight: 600 }, bx); }
    }
    // the individuals and the appearance now
    // names go outside the circle, or just inside it when the frame leaves no margin beside the circles
    const lbl = S.mode === 'constant' ? [nm[0], nm[0]] : nm, roomy = c1[0] - bx.x >= R + (named ? 28 : 19) + 30, out = roomy ? (named ? R + 28 : R + 19) : R - 22;
    [[N.A, P.cyan, lbl[0]], [N.B, P.violet, lbl[1]]].forEach(([z, col, s]) => {
      const p = at(c1, z); disc(ctx, p[0], p[1], 6.5 * Math.sqrt(thick()), col); ring(ctx, p[0], p[1], 6.5 * Math.sqrt(thick()), P.stage, 1.2);
      if (words) { const q = at(c1, z, out); label(ctx, s, q[0], q[1], col, { size: 12, weight: 700, face: 'body' }, bx); }
    });
    { const p = at(c2, N.w); disc(ctx, p[0], p[1], 6.5 * Math.sqrt(thick()), P.amber); if (words) { const q = at(c2, N.w, roomy ? R + 26 : R - 24); label(ctx, 'w(t)', q[0], q[1], P.amber, { size: 11, weight: 600 }, bx); } }
    // p : z ↦ z², from the cover to the base, below the diameters where the names of ±1 sit
    if (lay.wide) {
      const y = c1[1] + R * 0.62, x1 = c1[0] + R * 0.785 + 12, x2 = c2[0] - R * 0.785 - 12;
      if (x2 - x1 > 16) { arrow(ctx, x1, y, x2, y, TRV.alpha(P.ink, 0.55), 1.3); if (words) label(ctx, 'z ↦ z²', (x1 + x2) / 2, y + 13, P.dim, { size: 11 }, bx); }
    } else {
      const y1 = c1[1] + R + 14, y2 = c2[1] - R - 14, x = c1[0];
      if (y2 - y1 > 16) { arrow(ctx, x, y1, x, y2, TRV.alpha(P.ink, 0.55), 1.3); if (words) label(ctx, 'z ↦ z²', x + 10, (y1 + y2) / 2, P.dim, { size: 11, align: 'left' }, bx); }
    }
    if (words) {   // titles, shortened when the stage is narrow
      const room = lay.wide ? bx.w * 0.44 : bx.w, opts = [[L('个体 z · 覆叠', 'individuals z · cover'), L('外貌 w = z² · 基', 'appearance w = z² · base')], [L('个体 z', 'individuals z'), L('外貌 w = z²', 'appearance w = z²')], ['z', 'w = z²']];
      const [t1, t2] = opts.find(([a, b]) => Math.max(measure(ctx, a, { size: 11 }), measure(ctx, b, { size: 11 })) <= room) || opts[2];
      if (lay.wide) { label(ctx, t1, c1[0], c1[1] - R - 22, P.dim, { size: 11 }, bx); label(ctx, t2, c2[0], c2[1] - R - 22, P.dim, { size: 11 }, bx); }
      else { label(ctx, t1, bx.x, bx.y + 8, P.dim, { size: 11, align: 'left' }, bx); label(ctx, t2, bx.x, bx.y + bx.h / 2 + 8, P.dim, { size: 11, align: 'left' }, bx); }
    }
    geo.lift = { c1, c2, R };
  }

  /* ---------- scene drawing: tolerance ---------- */
  function drawTol(ctx, bx, t, words) {
    const D = tol(), G = progress(t, 2), table = words && bx.w >= 620;
    const hw = table ? bx.w * 0.58 : bx.w, cx = bx.x + hw / 2, cy = bx.y + bx.h / 2;
    // the hexagon may be wider than tall, so that a short frame still has room for six readable sentences
    const nw = clamp(Math.min(hw, bx.h * 1.6) * 0.16, 40, 72), nh = clamp(nw * 0.68, 28, 46);
    const Ry = Math.max(24, bx.h / 2 - nh / 2 - 4), Rx = Math.max(30, Math.min(hw / 2 - nw / 2 - 8, Ry * 1.6)), R = Math.min(Rx, Ry);
    const pos = (i) => [cx + Rx * Math.cos(-Math.PI / 2 + (i * Math.PI) / 3), cy + Ry * Math.sin(-Math.PI / 2 + (i * Math.PI) / 3)];
    const i0 = sIndex(D.s0), i1 = sIndex(D.s1), i2 = sIndex(D.s2), ib = sIndex(D.bm);
    const within = (i) => Math.abs(S.m[i] - S.m[i0]) <= S.eps;
    // the hexagon of swaps of neighbouring positions
    for (let i = 0; i < 6; i++) {
      const a = pos(i), b = pos((i + 1) % 6);
      ctx.strokeStyle = TRV.alpha(P.ink, 0.22); ctx.lineWidth = 1.2 * thick(); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (words && R > 80) { const mid = lerp(a, b, 0.5), o = lerp([cx, cy], mid, 1.22); label(ctx, i % 2 ? '(0 1)' : '(1 2)', o[0], o[1], P.faint, { size: 10 }, bx); }
    }
    // arrows end at the edge of the boxes
    const trim = (a, b, ra, rb) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; return [[a[0] + u[0] * ra, a[1] + u[1] * ra], [b[0] - u[0] * rb, b[1] - u[1] * rb]]; };
    const rr = Math.min(nw, nh) / 2 + 5;
    const loopAt = (i, color, dash) => { const p = pos(i), o = lerp([cx, cy], p, 1 + (nh * 0.9) / Math.hypot(p[0] - cx, p[1] - cy)); ctx.strokeStyle = color; ctx.lineWidth = 1.8 * thick(); if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(o[0], o[1], nh * 0.32, 0, kit.TAU); ctx.stroke(); ctx.setLineDash([]); };
    const go = (ia, ib2, u, color, width, dash, tag) => {
      if (ia === ib2) { loopAt(ia, color, dash); return; }
      const [a, b] = trim(pos(ia), pos(ib2), rr, rr), e = lerp(a, b, u);
      if (u >= 0.999) arrow(ctx, a[0], a[1], b[0], b[1], color, width, dash);
      else { ctx.strokeStyle = color; ctx.lineWidth = width * thick(); if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); ctx.setLineDash([]); }
      if (words && tag && u > 0.4) { const m = lerp(a, b, 0.5), n = [-(b[1] - a[1]), b[0] - a[0]], nl = Math.hypot(n[0], n[1]) || 1; label(ctx, tag, m[0] + (n[0] / nl) * 11, m[1] + (n[1] / nl) * 11, color, { size: 10.5, weight: 600 }, bx); }
    };
    const okC = (b) => (b ? P.cyan : P.magenta);
    go(i0, ib, 1, TRV.alpha(okC(D.in2), 0.7), 1.4, [4, 4], L('p₂ 在 s₀', 'p₂ at s₀'));
    go(i0, i1, G.k >= 1 ? 1 : G.fr, okC(D.in1), 2.2, null, 'p₁');
    if (G.k >= 1) go(i1, i2, G.k >= 2 ? 1 : G.fr, TRV.alpha(P.ink, 0.85), 2.2, null, 'p₂');
    if (G.k >= 2) go(i0, i2, 1, okC(D.inC), 3, [9, 5], 'p₂p₁');
    // the six sentences
    const tok = G.k >= 2 ? pos(i2) : G.k === 1 ? lerp(pos(i1), pos(i2), G.fr) : lerp(pos(i0), pos(i1), G.fr);
    const hereIdx = G.fr > 0 ? -1 : G.k >= 2 ? i2 : G.k === 1 ? i1 : i0;
    const nodes = [];
    for (let i = 0; i < 6; i++) {
      const [x, y] = pos(i), ins = within(i), escaped = G.k >= 2 && i === i2 && !D.inC;
      roundRect(ctx, x - nw / 2, y - nh / 2, nw, nh, 7);
      ctx.fillStyle = P.stage; ctx.fill();
      ctx.fillStyle = ins ? TRV.alpha(P.cyan, 0.2) : TRV.alpha(P.ink, 0.04); ctx.fill();
      ctx.strokeStyle = escaped ? P.magenta : i === hereIdx ? P.amber : i === i0 ? P.ink : ins ? TRV.alpha(P.cyan, 0.8) : TRV.alpha(P.ink, 0.3);
      ctx.lineWidth = (i === i0 || escaped || i === hereIdx ? 2.4 : 1.3) * thick(); ctx.stroke();
      if (words) {
        const big = clamp(nh * 0.4, 11, 17), two = nh >= 34;
        text(ctx, word3(SENT[i]), x, y - (two ? nh * 0.14 : 0), P.ink, { align: 'center', size: big, weight: 600 });
        if (two) text(ctx, `m = ${fmtM(S.m[i])}`, x, y + nh * 0.24, S.m[i] ? P.violet : P.dim, { align: 'center', size: 10 });
        if (i === i0) label(ctx, 's₀', x - nw / 2 - 10, y - nh / 2 + 2, P.ink, { size: 11, weight: 700 }, bx);
      }
      nodes.push([x, y]);
    }
    if (G.fr > 0) disc(ctx, tok[0], tok[1], 5.5 * Math.sqrt(thick()), P.amber);   // at rest, the amber frame marks the sentence instead
    geo.tol = { nodes, nw, nh };
    // the six permutations at s₀
    if (table) {
      const x0 = bx.x + hw + 8, w = bx.w - hw - 8, rh = Math.min(24, (bx.h - 34) / 7), y0 = bx.y + Math.max(6, (bx.h - rh * 7 - 18) / 2);
      const cols = [x0 + 4, x0 + w * 0.3, x0 + w * 0.55, x0 + w * 0.73];
      label(ctx, L(`在 s₀ = ${word3(D.s0)} 处`, `at s₀ = ${word3(D.s0)}`), x0 + 4, y0 + 6, P.dim, { size: 11, align: 'left' }, bx);
      ['p', 'p s₀', 'm', 'T'].forEach((h, c) => label(ctx, h, cols[c], y0 + 6 + rh, P.faint, { size: 10, align: 'left' }, bx));
      PKEYS.forEach((k, r) => {
        const y = y0 + 6 + rh * (r + 2), inT = D.inT(k), s = act(PERMS[k], D.s0);
        const tags = [k === S.p1 ? 'p₁' : '', k === S.p2 ? 'p₂' : '', G.k >= 2 && k === D.comp ? 'p₂p₁' : ''].filter(Boolean).join(' ');
        if (tags) { ctx.fillStyle = TRV.alpha(G.k >= 2 && k === D.comp && !inT ? P.magenta : P.ink, 0.08); ctx.fillRect(x0, y - rh / 2 + 1, w, rh - 2); }
        label(ctx, PNAME[k], cols[0], y, P.ink, { size: 11, align: 'left' }, bx);
        label(ctx, word3(s), cols[1], y, P.ink, { size: 11, align: 'left' }, bx);
        label(ctx, fmtM(D.m(s)), cols[2], y, D.m(s) ? P.violet : P.dim, { size: 11, align: 'left' }, bx);
        label(ctx, inT ? '✓' : '✗', cols[3], y, inT ? P.cyan : P.magenta, { size: 11, align: 'left', weight: 700 }, bx);
        if (tags) label(ctx, tags, x0 + w - 4, y, P.dim, { size: 10, align: 'right' }, bx);
      });
    }
  }

  /* ---------- scene drawing: gluing ---------- */
  function drawGlue(ctx, bx, t, words) {
    const G = glue(), Pg = progress(t, 3), table = words && bx.w >= 620;
    const hw = table ? bx.w * 0.6 : bx.w, cx = bx.x + hw / 2;
    // an isosceles triangle that fills the frame: equilateral when there is room, flatter in a short frame
    const nr = clamp(Math.min(hw, bx.h) * 0.08, 14, 26), topY = bx.y + nr + 20, botY = bx.y + bx.h - nr - 20, ht = Math.max(20, botY - topY);
    const halfW = Math.max(40, Math.min(hw / 2 - nr - 56, Math.max(ht * 0.58, Math.min(ht * 1.2, hw / 2 - nr - 56))));
    const pos = [[cx, topY], [cx + halfW, botY], [cx - halfW, botY]], cy = (topY + 2 * botY) / 3;
    const val = (i) => (i === 0 ? G.walk[0] : Pg.k >= i ? G.walk[i] : null);
    const chap = (i) => L(`第 ${i + 1} 章`, `Ch. ${i + 1}`);
    const pills = {};
    // the overlaps and their transitions
    for (const [k, i, j] of EDGES) {
      const a = pos[i], b = pos[j], v = S.tr[k], col = v > 0 ? P.cyan : P.violet;
      ctx.strokeStyle = TRV.alpha(col, 0.75); ctx.lineWidth = 2.2 * thick(); if (v < 0) ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]);
      const mid = lerp(a, b, 0.5), cen = [cx, cy], d = Math.hypot(mid[0] - cen[0], mid[1] - cen[1]) || 1, o = [mid[0] + ((mid[0] - cen[0]) / d) * 20, mid[1] + ((mid[1] - cen[1]) / d) * 20];
      if (words) {
        const s = `t${sub(k[0])}${sub(k[1])} = ${sgn(v)}`, w = measure(ctx, s, { size: 11, weight: 600 }) + 14, h = 20;
        const x = clamp(o[0] - w / 2, bx.x + 2, bx.x + bx.w - w - 2), y = clamp(o[1] - h / 2, bx.y + 2, bx.y + bx.h - h - 2);
        roundRect(ctx, x, y, w, h, 9); ctx.fillStyle = P.stage; ctx.fill(); ctx.fillStyle = TRV.alpha(col, 0.16); ctx.fill(); ctx.strokeStyle = TRV.alpha(col, 0.85); ctx.lineWidth = 1.2 * thick(); ctx.stroke();
        text(ctx, s, x + w / 2, y + h / 2 + 0.5, P.ink, { align: 'center', size: 11, weight: 600 });
        pills[k] = [x, y, w, h];
      }
    }
    // the walk 1 → 2 → 3 → 1
    const legs = [[0, 1], [1, 2], [2, 0]];
    for (let s = 0; s < 3; s++) {
      if (Pg.k < s || (Pg.k === s && Pg.fr === 0)) break;
      const u = Pg.k > s ? 1 : Pg.fr, [a, b] = [pos[legs[s][0]], pos[legs[s][1]]], dd = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / dd, uy = (b[1] - a[1]) / dd;
      const off = [-uy * 9, ux * 9], A0 = [a[0] + ux * (nr + 4) + off[0], a[1] + uy * (nr + 4) + off[1]], B0 = [b[0] - ux * (nr + 4) + off[0], b[1] - uy * (nr + 4) + off[1]], E = lerp(A0, B0, u);
      if (u >= 0.999) arrow(ctx, A0[0], A0[1], B0[0], B0[1], TRV.alpha(P.amber, 0.85), 1.6);
      else { ctx.strokeStyle = TRV.alpha(P.amber, 0.85); ctx.lineWidth = 1.6 * thick(); ctx.beginPath(); ctx.moveTo(A0[0], A0[1]); ctx.lineTo(E[0], E[1]); ctx.stroke(); disc(ctx, E[0], E[1], 5 * Math.sqrt(thick()), P.amber); }
    }
    // the chapters with their readings
    const clash = Pg.k >= 3 && !G.ok;
    pos.forEach(([x, y], i) => {
      const v = val(i);
      disc(ctx, x, y, nr, P.stage);
      if (v != null) disc(ctx, x, y, nr, TRV.alpha(v > 0 ? P.cyan : P.violet, 0.28));
      ring(ctx, x, y, nr, i === 0 && clash ? P.magenta : v == null ? TRV.alpha(P.ink, 0.4) : v > 0 ? P.cyan : P.violet, i === 0 && clash ? 2.6 : 1.6);
      if (words) text(ctx, v == null ? '?' : sgn(v), x, y + 0.5, v == null ? P.dim : P.ink, { align: 'center', size: clamp(nr * 0.62, 11, 16), weight: 700 });
      // back at chapter 1, its label also says what the loop requires there
      const back = i === 0 && Pg.k >= 3, req = G.walk[3];
      const s = back ? `${chap(0)} · ${clash ? L(`要求 ${sgn(req)} ≠ ${sgn(G.walk[0])}`, `requires ${sgn(req)} ≠ ${sgn(G.walk[0])}`) : L(`要求 ${sgn(req)} ✓`, `requires ${sgn(req)} ✓`)}` : chap(i);
      if (words) label(ctx, s, x, i === 0 ? y - nr - 13 : y + nr + 13, back ? (clash ? P.magenta : P.cyan) : P.dim, { size: 11, weight: back ? 600 : 400 }, bx);
    });
    if (Pg.k >= 3) ring(ctx, pos[0][0], pos[0][1], nr + 6, clash ? P.magenta : TRV.alpha(P.cyan, 0.7), clash ? 2 : 1.2, [4, 3]);
    geo.glue = { pills, pos, nr };
    // all eight readings, checked equation by equation
    if (table) {
      const x0 = bx.x + hw + 8, w = bx.w - hw - 8, rh = Math.min(24, (bx.h - 30) / 9.2), y0 = bx.y + Math.max(6, (bx.h - rh * 9 - 10) / 2);
      label(ctx, L('八种读法 g = (g₁, g₂, g₃)', 'The eight readings g = (g₁, g₂, g₃)'), x0 + 4, y0 + 6, P.dim, { size: 11, align: 'left' }, bx);
      ALL3.forEach((g, r) => {
        const y = y0 + 6 + rh * (r + 1.2), e = G.eqs(g), all = e.every(Boolean);
        if (all) { ctx.fillStyle = TRV.alpha(P.cyan, 0.1); ctx.fillRect(x0, y - rh / 2 + 1, w, rh - 2); }
        label(ctx, fmtG(g), x0 + 4, y, all ? P.ink : P.dim, { size: 11, align: 'left' }, bx);
        label(ctx, EDGES.map(([k], q) => `${k}${e[q] ? '✓' : '✗'}`).join(' '), x0 + w - 4, y, all ? P.cyan : P.dim, { size: 10.5, align: 'right' }, bx);
      });
    }
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: the two individuals after one loop, under a naming that must jump
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, W * 0.55);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.07)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawLift(ctx, { x: W * 0.05, y: H * 0.06, w: W * 0.9, h: H * 0.88 }, clock.t, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 22);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'lift') drawLift(ctx, bx, clock.t, true);
    else if (S.scene === 'tolerance') drawTol(ctx, bx, clock.t, true);
    else drawGlue(ctx, bx, clock.t, true);
  }

  /* ---------- the strip ---------- */
  /** Unwrapped angles (in units of π) of a sampled path on the circle. */
  const unwrap = (arr) => { const out = [Math.atan2(arr[0][1], arr[0][0])]; for (let i = 1; i < arr.length; i++) { let d = Math.atan2(arr[i][1], arr[i][0]) - Math.atan2(arr[i - 1][1], arr[i - 1][0]); while (d > Math.PI) d -= TW; while (d < -Math.PI) d += TW; out.push(out[i - 1] + d); } return out.map((v) => v / Math.PI); };
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'lift') {
      const Lf = lifts(), ua = unwrap(Lf.plus), ub = unwrap(Lf.minus), lo = Math.floor(Math.min(...ua, ...ub)) - 0.2, hi = Math.ceil(Math.max(...ua, ...ub)) + 0.2;
      const g = kit.plot(cv, { x: [0, 1], y: [lo, hi], pad: [34, 12, 8, 20] }), j = Math.min(LIFT_N, Math.floor(clock.t * LIFT_N + 1e-9));
      const ticks = []; for (let v = Math.ceil(lo); v <= Math.floor(hi); v++) ticks.push([v, v === 0 ? '0' : v === 1 ? 'π' : v === -1 ? '−π' : `${v < 0 ? '−' : ''}${Math.abs(v)}π`]);
      g.axes({ yTicks: ticks, xTicks: [0, 0.25, 0.5, 0.75, 1] });
      const series = (u) => u.slice(0, j + 1).map((v, i) => [i / LIFT_N, v]);
      g.line(series(ua), P.cyan, { width: 2 }); g.line(series(ub), P.violet, { width: 2 });
      const items = [[P.cyan, L('甲（历史）', 'Alpha (history)')], [P.violet, L('乙（历史）', 'Beta (history)')]];
      if (S.mode === 'snapshot') {
        const pts = []; let last = null;
        for (let i = 0; i <= j; i++) { const p = pickAt(i / LIFT_N); if (last && p !== last) pts.push(null); pts.push([i / LIFT_N, (p === 'alpha' ? ua : ub)[i] + 0.07]); last = p; }   // drawn just above the line it follows
        g.line(pts, P.magenta, { width: 2.4, dash: [5, 4] }); items.push([P.magenta, L('快照规则指的', 'picked by the snapshot rule'), 'dash']);
      }
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      g.legend(items, { bottom: ua[LIFT_N] > (lo + hi) / 2, right: false });
      $('plotTitle').textContent = L('两个个体的辐角，连续追踪', 'Angles of the two individuals, followed continuously');
      $('plotMeta').textContent = `${L('甲', 'Alpha')} ${degOf(Lf.plus[LIFT_N])} @ t = 1`;
    } else if (S.scene === 'tolerance') {
      const D = tol(), G = progress(clock.t, 2), g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 1.2], pad: [34, 12, 8, 20] });
      g.axes({ yTicks: [0, 0.5, 1], xTicks: [] });
      const bars = [[D.d1, 'd(s_{1}, s_{0})', true], [D.d2b, 'd(p_{2}s_{0}, s_{0})', true], [D.d21, 'd(s_{2}, s_{1})', G.k >= 2], [D.d20, 'd(s_{2}, s_{0})', G.k >= 2]];
      bars.forEach(([v, lab, show], i) => {
        if (show) g.rect(i - 0.3, 0, i + 0.3, Math.max(v, 0.012), v <= S.eps ? P.cyan : P.magenta, { alpha: 0.75 });
        g.text(i, 0, lab, show ? P.dim : P.faint, { align: 'center', base: 'top', dy: 4, size: 10 });
      });
      g.hline(S.eps, P.ink, { alpha: 0.7, dash: [4, 3] });
      if (G.k >= 2 && D.in1 && D.in2) g.line([[2.65, D.d21 + S.eps], [3.35, D.d21 + S.eps]], P.ink, { width: 2 });
      g.legend([[P.ink, L('ε；短横：d(s₂, s₁) + ε', 'ε; short bar: d(s₂, s₁) + ε'), 'dash']], { right: false });
      $('plotTitle').textContent = L('每一步的意义变化', 'Change of meaning at each step');
      $('plotMeta').textContent = `ε = ${fmtM(S.eps)}`;
    } else {
      const Gl = glue(), Pg = progress(clock.t, 3), g = kit.plot(cv, { x: [-0.3, 3.3], y: [-1.6, 1.6], pad: [34, 12, 8, 20] });
      g.axes({ yTicks: [[-1, '−1'], [1, '+1']], xTicks: [[0, '1'], [1, '2'], [2, '3'], [3, '1']] });
      const pts = Gl.walk.slice(0, Pg.k + 1).map((v, i) => [i, v]);
      g.line(pts, P.amber, { width: 2 }); pts.forEach(([x, v]) => g.dot(x, v, v > 0 ? P.cyan : P.violet, 4));
      if (Pg.k >= 3) g.dot(3, Gl.walk[0], Gl.ok ? P.cyan : P.magenta, 7, { ring: true, width: 2 });
      $('plotTitle').textContent = L('沿 1 → 2 → 3 → 1 传下去的读法', 'The reading passed along 1 → 2 → 3 → 1');
      $('plotMeta').textContent = `t₁₂ t₂₃ t₁₃⁻¹ = ${sgn(Gl.loop)}`;
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    history: [['cy', '甲的历史', 'Alpha\'s history'], ['vi', '乙的历史', 'Beta\'s history'], ['am', '此刻的外貌 w(t)', 'the appearance w(t) now']],
    snapshot: [['cy box', '规则叫它甲', 'the rule says Alpha'], ['vi box', '规则叫它乙', 'the rule says Beta'], ['mg', '跳变或认错', 'a jump or a misnaming'], ['am', 'w(t)', 'w(t)']],
    constant: [['cy box', '一律叫甲', 'all called Alpha'], ['cy', '甲的历史', 'Alpha\'s history'], ['vi', '乙的历史', 'Beta\'s history'], ['am', 'w(t)', 'w(t)']],
    tolerance: [['cy box', '在 s₀ 的容差内', 'within tolerance of s₀'], ['mg', '出界', 'escapes'], ['am', '正在移动的句子', 'the sentence on the move']],
    narrative: [['cy box', '+1 字面', '+1 literal'], ['vi box', '−1 反讽', '−1 ironic'], ['mg', '矛盾', 'contradiction'], ['am', '正在传递', 'being passed on']]
  };
  const view = () => (S.scene === 'lift' ? S.mode : S.scene);
  const setRow = (id, title, value, show = true) => { $(id).hidden = !show; $(id + 'T').textContent = title; $(id + 'V').innerHTML = value; };
  const yes = (b) => (b ? '✓' : '✗');
  const mark = (s) => `<span class="nummark">${s}</span>`;
  const WIND_BIG = () => ({ 1: L('绕一圈', 'one loop'), 2: L('绕两圈', 'two loops'), '-1': L('反向一圈', 'one loop backwards'), back: L('走 3/4 圈再退回', '3/4 out and back') })[S.wind];
  const setOf = (ks) => `{${ks.map((k) => PNAME[k]).join(', ')}}`;

  function drawText() {
    let big = '', hud = '', note = '', verdict = '', pa = ['w', '—'], pb = ['z', '—'];
    const nm = NAMES(), t = clock.t;
    if (S.scene === 'lift') {
      const N = liftNow(t), Lf = N.Lf, atEnd = t >= clock.max - 1e-9, swapped = dist(Lf.plus[LIFT_N], [-1, 0]) < 1e-6;
      big = L(`双覆叠 z ↦ z² · ${WIND_BIG()}`, `The double cover z ↦ z² · ${WIND_BIG()}`);
      const where = L(`外貌 w 在 ${degOf(N.w)}，甲在 ${degOf(N.A)}，乙在 ${degOf(N.B)}`, `the appearance w is at ${degOf(N.w)}, Alpha at ${degOf(N.A)}, Beta at ${degOf(N.B)}`);
      if (S.mode === 'history') {
        hud = atEnd ? (swapped ? L('外貌回到 w = 1，甲却在 −1、乙在 +1：两人换了边', 'the appearance is back at w = 1, yet Alpha is at −1 and Beta at +1: they have swapped sides')
          : L('外貌回到 w = 1，甲也回到 +1', 'the appearance is back at w = 1, and Alpha is back at +1')) : `t = ${t.toFixed(2)}: ${where}`;
        verdict = atEnd ? (swapped ? L('换边', 'SWAPPED') : L('回原处', 'RETURNED')) : '…';
        $('kT').textContent = L('沿历史追踪，甲此刻在', 'Followed through its history, Alpha is now at');
        $('kV').innerHTML = `${fmtC(N.A)} ${mark(degOf(N.A))}`;
        $('kS').textContent = atEnd && S.wind === '1' ? L('与 Lean 的满圈例子相同：γ̃(1) = −1', 'the Lean full-turn example: γ̃(1) = −1') : `t = ${t.toFixed(2)}`;
        setRow('r1', L('外貌 w(t)', 'Appearance w(t)'), fmtC(N.w));
        setRow('r2', L('乙此刻在', 'Beta is now at'), fmtC(N.B));
        setRow('r3', L('z² = w 的最大误差（720 步）', 'Largest error of z² = w (720 steps)'), `${Lf.sqErr.toExponential(1)} ${mark('✓')}`);
        setRow('r4', L('每一步为什么只有一种延续', 'Why each step has one continuation'), L(`近的根离上一点 ≤ ${Lf.near.toFixed(4)}，另一根 ≥ ${Lf.far.toFixed(3)}`, `the nearer root lies within ${Lf.near.toFixed(4)} of the last point, the other at least ${Lf.far.toFixed(3)} away`));
        note = swapped ? L('外貌回到原处不等于个体回到原处：外貌走了一整圈，甲只走了半圈。', 'The appearance coming back does not bring the individual back: the appearance made a whole turn, Alpha only half of one.')
          : L('外貌走的圈数是偶数（或退回原路），甲也回到起点：终点取决于整条历史，不只取决于终点的外貌。', 'The appearance went round an even number of times (or retraced its path), and Alpha is back at the start: the end depends on the whole history, not on the final appearance alone.');
      } else if (S.mode === 'snapshot') {
        const bad = N.pick === 'beta', sw = switchTimes(), rn = ringNames();
        hud = bad ? L(`t = ${t.toFixed(2)}：快照规则指的是乙，却叫它甲`, `t = ${t.toFixed(2)}: the snapshot rule points at Beta and calls it Alpha`) : L(`t = ${t.toFixed(2)}：快照规则指的是甲，与历史一致`, `t = ${t.toFixed(2)}: the snapshot rule points at Alpha, as the history does`);
        if (atEnd && bad) hud = L('t = 1：外貌与 t = 0 相同，规则仍指 +1，可那里现在是乙', 't = 1: the appearance is as at t = 0, the rule still points at +1, but Beta is there now');
        verdict = bad ? L('认错', 'MISNAMED') : L('一致', 'AGREES');
        $('kT').textContent = L('快照规则此刻叫作甲的是', 'The snapshot rule now calls Alpha');
        $('kV').innerHTML = bad ? L(`乙 ${mark('✗ 认错')}`, `Beta ${mark('✗ misnamed')}`) : L(`甲 ${mark('✓ 与历史一致')}`, `Alpha ${mark('✓ as the history says')}`);
        $('kS').textContent = `t = ${t.toFixed(2)}`;
        setRow('r1', L('外貌 w(t)', 'Appearance w(t)'), fmtC(N.w));
        setRow('r2', L('沿路径换人的时刻', 'Times at which the rule switches individuals'), sw.length ? sw.map((x) => `t = ${x.toFixed(3)}`).join(' · ') : L('无', 'none'));
        setRow('r3', L('覆叠圆周上的命名', 'The naming of the covering circle'), L(`取 ${rn.values} 个值，720 个采样点间 ${rn.jumps.length} 处跳变 ${mark('✗ 不连续')}`, `${rn.values} values, ${rn.jumps.length} jumps between the 720 sample points ${mark('✗ not continuous')}`));
        setRow('r4', L('规则 s 在切口两侧', 'The rule s on the two sides of its cut'), `|s(w⁻) − s(w⁺)| = ${cutGap().toFixed(3)} ${mark(L('✗ 不连续', '✗ not continuous'))}`);
        note = L('换一个切口，跳变只是挪了位置：给两个个体起不同名字的规则，在连通的圆周上必然有断点。', 'Move the cut and the jump only moves: a rule that gives the two individuals different names must break somewhere on the connected circle.');
      } else {
        const rn = ringNames();
        hud = L('两个个体都叫甲：命名连续，却分不开甲和乙', 'both individuals are called Alpha: the naming is continuous but cannot tell Alpha from Beta');
        verdict = L('分不开', 'NO DISTINCTION');
        $('kT').textContent = L('一律叫甲的命名', 'The naming that calls everything Alpha');
        $('kV').innerHTML = L(`连续 ${mark('✓ 0 处跳变')}`, `continuous ${mark('✓ no jump')}`);
        $('kS').textContent = `t = ${t.toFixed(2)}`;
        setRow('r1', L('外貌 w(t)', 'Appearance w(t)'), fmtC(N.w));
        setRow('r2', L('两个个体的名字', 'Names of the two individuals'), `${nm[0]}, ${nm[0]}`);
        setRow('r3', L('覆叠圆周上的命名', 'The naming of the covering circle'), L(`取 ${rn.values} 个值，${rn.jumps.length} 处跳变`, `${rn.values} value, ${rn.jumps.length} jumps`));
        setRow('r4', L('代价', 'The price'), L('甲与乙同名：这个命名分不开两个个体', 'Alpha and Beta share one name: this naming cannot tell the two apart'));
        note = L('连通圆周上的连续命名只能取一个值：要么连续而分不开，要么分得开而有断点。', 'A continuous naming of the connected circle takes one value only: either continuous and unable to tell them apart, or able to tell them apart and broken somewhere.');
      }
      pa = ['w', degOf(N.w)]; pb = [nm[0], degOf(N.A)];
    } else if (S.scene === 'tolerance') {
      const D = tol(), G = progress(t, 2), w0 = word3(D.s0), w1 = word3(D.s1), w2 = word3(D.s2);
      big = L(`S₃ 重排三个词 · s₀ = ${w0} · ε = ${fmtM(S.eps)}`, `S₃ reorders three words · s₀ = ${w0} · ε = ${fmtM(S.eps)}`);
      if (G.k === 0 && G.fr === 0) hud = L(`两张通行证都在 ${w0} 处签发：p₁ ${yes(D.in1)}，p₂ ${yes(D.in2)}`, `both tickets are issued at ${w0}: p₁ ${yes(D.in1)}, p₂ ${yes(D.in2)}`);
      else if (G.k === 0) hud = L(`p₁ = ${PNAME[S.p1]}：${w0} → ${w1}，意义 ${fmtM(D.m(D.s0))} → ${fmtM(D.m(D.s1))}`, `p₁ = ${PNAME[S.p1]}: ${w0} → ${w1}, meaning ${fmtM(D.m(D.s0))} → ${fmtM(D.m(D.s1))}`);
      else if (G.k === 1) hud = L(`p₂ = ${PNAME[S.p2]} 用在 ${w1} 上：→ ${w2}，意义 → ${fmtM(D.m(D.s2))}`, `p₂ = ${PNAME[S.p2]} is used at ${w1}: → ${w2}, meaning → ${fmtM(D.m(D.s2))}`);
      else hud = D.inC ? L(`p₂p₁ = ${PNAME[D.comp]} 把 ${w0} 送到 ${w2}：仍在容差内`, `p₂p₁ = ${PNAME[D.comp]} takes ${w0} to ${w2}: still within tolerance`)
        : L(`p₂p₁ = ${PNAME[D.comp]} 把 ${w0} 送到 ${w2}：意义变了 ${fmtM(D.d20)} > ε = ${fmtM(S.eps)}，出界`, `p₂p₁ = ${PNAME[D.comp]} takes ${w0} to ${w2}: the meaning changes by ${fmtM(D.d20)} > ε = ${fmtM(S.eps)}, it escapes`);
      verdict = G.k < 2 ? '…' : D.inC ? L('在界内', 'WITHIN') : L('出界', 'ESCAPES');
      pa = ['s₁', w1]; pb = ['s₂', G.k >= 2 ? w2 : '…'];
      $('kT').textContent = L('p₂p₁ 在 s₀ 的容差集里吗？', 'Is p₂p₁ in the tolerance set of s₀?');
      $('kV').innerHTML = D.inC ? L(`在 ${mark(`✓ d = ${fmtM(D.d20)} ≤ ε`)}`, `Yes ${mark(`✓ d = ${fmtM(D.d20)} ≤ ε`)}`) : L(`不在 ${mark(`✗ d = ${fmtM(D.d20)} > ε = ${fmtM(S.eps)}`)}`, `No ${mark(`✗ d = ${fmtM(D.d20)} > ε = ${fmtM(S.eps)}`)}`);
      $('kS').textContent = D.lean ? L('与 Lean 的例子相同', 'the Lean example') : L('页面上改过的例子', 'an example changed on the page');
      setRow('r1', 's₁ = p₁ · s₀', `${w1} ${mark(`m = ${fmtM(D.m(D.s1))}`)}`);
      setRow('r2', 's₂ = p₂ · s₁', `${w2} ${mark(`m = ${fmtM(D.m(D.s2))} · (p₂p₁) · s₀ = ${word3(D.sc)} ${yes(D.same)}`)}`);
      setRow('r3', L('容差集 T_ε(s₀)', 'Tolerance set T_ε(s₀)'), `${setOf(D.T)} ${mark(`${D.T.length} / 6`)}<br>${L('其中复合出界的有序对', 'ordered pairs in it whose composite escapes')}: ${D.failures.length} / ${D.T.length * D.T.length}${D.failures.length ? ` ${mark(D.failures.slice(0, 4).map(([a, b]) => `${PNAME[b]}·${PNAME[a]}`).join(', ') + (D.failures.length > 4 ? ' …' : ''))}` : ''}`);
      setRow('r4', L('三角不等式', 'Triangle inequality'), D.in1 && D.in2 ? `d(s₂, s₀) = ${fmtM(D.d20)} ≤ d(s₂, s₁) + ε = ${fmtM(D.d21 + S.eps)} ${mark(yes(D.d20 <= D.d21 + S.eps))}` : L('p₁ 或 p₂ 不在容差集里：前提不成立', 'p₁ or p₂ is outside the tolerance set: the hypothesis fails'));
      note = L('p₂ 在 s₀ 处的零误差管不到它在 s₁ 处的效果：两张通行证都是在 s₀ 签的，而 p₂ 是在挪动之后才用。', 'The zero error of p₂ at s₀ says nothing about its effect at s₁: both tickets were issued at s₀, and p₂ is used only after the move.');
    } else {
      const G = glue(), Pg = progress(t, 3);
      big = L('三章两两重叠 · 转换取 ±1', 'Three chapters overlapping in pairs · transitions ±1');
      const legs = [['12', 1, 2], ['23', 2, 3], ['13', 3, 1]];
      if (Pg.k === 0 && Pg.fr === 0) hud = L('第 1 章读作 +1，准备沿 1 → 2 → 3 → 1 传下去', 'chapter 1 is read as +1; ready to pass the reading along 1 → 2 → 3 → 1');
      else if (Pg.k < 3) {
        const s = Pg.fr > 0 ? Pg.k : Pg.k - 1, [k, a, b] = legs[s];
        hud = s < 2 ? L(`沿重叠 ${a}–${b} 传：g${sub(b)} = t${sub(k[0])}${sub(k[1])}⁻¹ · g${sub(a)} = ${sgn(G.walk[b - 1])}`, `along the overlap ${a}–${b}: g${sub(b)} = t${sub(k[0])}${sub(k[1])}⁻¹ · g${sub(a)} = ${sgn(G.walk[b - 1])}`)
          : L('沿重叠 3–1 回到第 1 章：g₁ 应等于 t₁₃ · g₃', 'back along the overlap 3–1: g₁ should equal t₁₃ · g₃');
      } else hud = G.ok ? L(`回到第 1 章：要求 ${sgn(G.walk[3])}，与出发时相同，读法拼得起来`, `back at chapter 1: it requires ${sgn(G.walk[3])}, as at the start; the readings glue`)
        : L(`回到第 1 章：要求 ${sgn(G.walk[3])}，可出发时是 ${sgn(G.walk[0])}：矛盾`, `back at chapter 1: it requires ${sgn(G.walk[3])}, but it started as ${sgn(G.walk[0])}: a contradiction`);
      verdict = Pg.k < 3 ? '…' : G.ok ? L('拼得起来', 'GLUES') : L('阻挫', 'FRUSTRATED');
      pa = ['∏ t', sgn(G.loop)]; pb = [L('标架', 'frames'), `${G.frames.length} / 8`];
      $('kT').textContent = L('存在全局一致的读法 g 吗？', 'Is there a globally consistent reading g?');
      $('kV').innerHTML = G.frames.length ? L(`存在 ${mark(`✓ g = ${G.frames.map(fmtG).join(' 或 ')}`)}`, `Yes ${mark(`✓ g = ${G.frames.map(fmtG).join(' or ')}`)}`) : L(`不存在 ${mark('✗ 八种读法都不行')}`, `No ${mark('✗ none of the eight')}`);
      $('kS').textContent = G.book ? L('书中算例三的数据', 'the data of Calculation 3 in the book') : L('页面上改过的数据', 'data changed on the page');
      setRow('r1', L('绕环乘积 t₁₂ t₂₃ t₁₃⁻¹', 'Product round the loop t₁₂ t₂₃ t₁₃⁻¹'), sgn(G.loop));
      setRow('r2', L('满足三个方程的 g', 'Readings g satisfying all three equations'), `${G.frames.length} / 8`);
      setRow('r3', L('上边缘单位 u（t_ij = u_i⁻¹ u_j）', 'Coboundary units u (t_ij = u_i⁻¹ u_j)'), `${G.units.length} / 8${G.units.length ? ` ${mark(G.units.map(fmtG).join(' · '))}` : ''}`);
      setRow('r4', L('沿环传递', 'Passed round the loop'), `g₁ = ${sgn(G.walk[0])} → g₂ = ${sgn(G.walk[1])} → g₃ = ${sgn(G.walk[2])} → ${L('回到 1 要求', 'back at 1 requires')} ${sgn(G.walk[3])} ${mark(yes(G.ok))}`);
      note = G.loop > 0 ? L('乘积为 +1：从第 1 章传一圈回到原读法；每个 g 对应 u = g⁻¹，两边各有两种（整体翻转一次）。', 'The product is +1: passed round the loop, the reading of chapter 1 comes back unchanged; each g gives u = g⁻¹, and each side has two (one global flip).')
        : L('乘积为 −1：绕一圈读法被翻转，从哪一章出发都自相矛盾，所以没有 g，也没有 u。', 'The product is −1: one round flips the reading, so every start contradicts itself; there is no g, and no u either.');
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    const leg = LEGEND[view()].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillAk').textContent = pa[0]; $('pillA').querySelector('strong').textContent = pa[1];
    $('pillBk').textContent = pb[0]; $('pillB').querySelector('strong').textContent = pb[1];
    $('pillV').querySelector('strong').textContent = verdict;
    $('roAside').textContent = S.scene === 'lift' ? 'p(z) = z²' : S.scene === 'tolerance' ? 'act(p, s) = s ∘ p⁻¹' : 'g_i = t_ij · g_j';
    const v = view();
    document.querySelectorAll('[data-views]').forEach((el) => { el.hidden = !el.dataset.views.split(' ').includes(v); });
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(S.scene); });
    document.querySelectorAll('[data-modes]').forEach((el) => { el.hidden = !el.dataset.modes.split(' ').includes(S.mode); });
    windChips.set(S.wind, true); modeChips.set(S.mode, true); cutChips.set(String(S.cut), true);
    baseChips.set(String(S.base), true); p1Chips.set(S.p1, true); p2Chips.set(S.p2, true); epsChips.set(String(S.eps), true);
    t12Chips.set(String(S.tr[12]), true); t23Chips.set(String(S.tr[23]), true); t13Chips.set(String(S.tr[13]), true);
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail and the scenes ---------- */
  const SC = { lift: { max: 1, rate: 0.22, step: 0.25 }, tolerance: { max: 2, rate: 0.7, step: 1 }, narrative: { max: 3, rate: 0.8, step: 1 } };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, rate: 0.22, step: 0.25, t: 1,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => (S.scene === 'lift' ? `t = ${t.toFixed(2)} <small>/ ${max}</small>`
      : `${L('第 ', 'STEP ')}${Math.min(max, Math.floor(t + 1e-9))}${L(' 步', '')} <small>/ ${max}</small>`),
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate; clock.step = sc.step; clock.setMax(sc.max, true); clock.set(t == null ? clock.max : t);
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); fitClock(t); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const windChips = kit.chips($('windChips'), 'wind', (v) => { leave(); S.wind = v; setScene('lift'); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); S.mode = v; setScene('lift'); });
  const cutChips = kit.chips($('cutChips'), 'cut', (v) => { leave(); S.cut = Number(v); S.mode = 'snapshot'; setScene('lift'); });
  const baseChips = kit.chips($('baseChips'), 'base', (v) => { leave(); S.base = Number(v); setScene('tolerance'); });
  const p1Chips = kit.chips($('p1Chips'), 'p1', (v) => { leave(); S.p1 = v; setScene('tolerance'); });
  const p2Chips = kit.chips($('p2Chips'), 'p2', (v) => { leave(); S.p2 = v; setScene('tolerance'); });
  const epsChips = kit.chips($('epsChips'), 'eps', (v) => { leave(); S.eps = Number(v); setScene('tolerance'); });
  const trChips = (k) => kit.chips($(`t${k}Chips`), `t${k}`, (v) => { leave(); S.tr[k] = Number(v); setScene('narrative'); });
  const t12Chips = trChips(12), t23Chips = trChips(23), t13Chips = trChips(13);
  function random() {
    leave();
    const any = (xs) => xs[Math.floor(rng() * xs.length)];
    if (S.scene === 'lift') { S.wind = any(['1', '2', '-1', 'back']); S.mode = any(['history', 'snapshot', 'constant']); S.cut = any([90, 180, 270, 360]); }
    else if (S.scene === 'tolerance') { S.m = S.m.map(() => any([0, 0, 0.5, 1])); S.p1 = any(PKEYS); S.p2 = any(PKEYS); }
    else for (const k of [12, 23, 13]) S.tr[k] = any([1, -1]);
    fitClock();
  }
  $('random').addEventListener('click', random);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('lift'); }, 2: () => { leave(); setScene('tolerance'); }, 3: () => { leave(); setScene('narrative'); }, r: random });

  /* ---------- direct manipulation ---------- */
  function hit(x, y) {
    if (S.scene === 'tolerance' && geo.tol) {
      const g = geo.tol, i = g.nodes.findIndex(([nx, ny]) => Math.abs(x - nx) <= g.nw / 2 && Math.abs(y - ny) <= g.nh / 2);
      return i >= 0 ? { kind: 'meaning', i } : null;
    }
    if (S.scene === 'narrative' && geo.glue) {
      const k = Object.keys(geo.glue.pills).find((key) => { const [px, py, w, h] = geo.glue.pills[key]; return x >= px - 4 && x <= px + w + 4 && y >= py - 4 && y <= py + h + 4; });
      return k ? { kind: 'transition', k } : null;
    }
    return null;
  }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), h = hit(ev.clientX - b.left, ev.clientY - b.top);
    if (!h) return;
    leave();
    if (h.kind === 'meaning') S.m[h.i] = S.m[h.i] === 0 ? 0.5 : S.m[h.i] === 0.5 ? 1 : 0;
    else S.tr[h.k] = -S.tr[h.k];
    fitClock();
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    monodromy: { scene: 'lift', wind: '1', mode: 'history', play: true, still: 'end' },
    snapshot: { scene: 'lift', wind: '1', mode: 'snapshot', cut: 360, play: true, still: 'end' },
    namecut: { scene: 'lift', wind: '1', mode: 'snapshot', cut: 180, play: true, still: 'end' },
    tolerance: { scene: 'tolerance', base: 0, p1: 'L', p2: 'F', eps: 0, m: M_LEAN, play: true, still: 'end' },
    coboundary: { scene: 'narrative', tr: { 12: -1, 23: -1, 13: 1 }, play: true, still: 'end' },
    frustrated: { scene: 'narrative', tr: { 12: -1, 23: -1, 13: -1 }, play: true, still: 'end' }
  };
  const NOTES = {
    monodromy: ['t = 0 时把 +1 叫甲、−1 叫乙。外貌 w = z² 绕一整圈回到 1；页面每走一小步都取离上一点近的平方根，甲因此只走了半圈，停在 −1，乙到了 +1。外貌回到原处，个体却换了边。', 'At t = 0, +1 is named Alpha and −1 Beta. The appearance w = z² goes once round back to 1; at each small step the page takes the square root nearer the last point, so Alpha makes only half a turn and stops at −1, while Beta reaches +1. The appearance is back; the individuals have swapped sides.'],
    snapshot: ['快照规则只看外貌：在 w 的两个平方根里取辐角在 [0°, 180°) 的那个，叫它甲。t < 1 时它恰好跟着甲；t = 1 时外貌与 t = 0 相同，它仍指 +1，可那里现在是乙。', 'The snapshot rule looks only at the appearance: of the two square roots of w it takes the one with angle in [0°, 180°) and calls it Alpha. For t < 1 it happens to follow Alpha; at t = 1 the appearance is as at t = 0, so it still points at +1, but Beta is there now.'],
    namecut: ['把切口放在 180°：规则把覆叠圆周的右半边叫甲、左半边叫乙，在 90° 与 270° 处跳变。甲沿历史走到 90° 时跨过跳变点，规则从此把乙叫作甲。', 'Put the cut at 180°: the rule calls the right half of the covering circle Alpha and the left half Beta, jumping at 90° and 270°. When Alpha, followed through its history, crosses 90°, the rule starts calling Beta Alpha.'],
    tolerance: ['意义只在 cab 处为 1。在 abc 处，(1 2) 得 acb、(0 1) 得 bac，意义都是 0，两者都在零容差集里。先 (1 2) 到 acb，再在 acb 上做 (0 1)，得到 cab：意义变了 1，复合出界。', 'Meaning is 1 at cab only. At abc, (1 2) gives acb and (0 1) gives bac, both of meaning 0, so both lie in the zero-tolerance set. First (1 2) to acb, then (0 1) at acb, gives cab: the meaning changes by 1 and the composite escapes.'],
    coboundary: ['t₁₂ = −1、t₂₃ = −1、t₁₃ = +1。第 1 章读作 +1，传到第 2 章是 −1、第 3 章是 +1，回到第 1 章要求 +1，与出发时相同。u = (+1, −1, +1) 满足 t_ij = u_i⁻¹ u_j。', 't₁₂ = −1, t₂₃ = −1, t₁₃ = +1. Chapter 1 is read as +1; passed on, chapter 2 is −1 and chapter 3 is +1; back at chapter 1 it requires +1, as at the start. u = (+1, −1, +1) satisfies t_ij = u_i⁻¹ u_j.'],
    frustrated: ['三处都是反讽翻转。从 +1 出发，第 2 章 −1、第 3 章 +1，回到第 1 章要求 −1：矛盾。绕环乘积 (−1)³ = −1，而任何上边缘绕环乘积都是 +1，八种读法无一相容。', 'An ironic flip on all three overlaps. Starting from +1, chapter 2 is −1 and chapter 3 is +1, and back at chapter 1 the loop requires −1: a contradiction. The product round the loop is (−1)³ = −1, while every coboundary gives +1, and none of the eight readings fits.']
  };
  const FIGURE_NOTES = {
    monodromy: ['外貌回到 1，甲却在 −1、乙在 +1。', 'The appearance is back at 1; Alpha is at −1, Beta at +1.'],
    snapshot: ['t = 1 时快照规则仍指 +1，那里是乙。', 'At t = 1 the snapshot rule still points at +1, where Beta is.'],
    namecut: ['两个名字，两处跳变：90° 与 270°。', 'Two names, two jumps: at 90° and 270°.'],
    tolerance: ['abc → acb → cab：两步各零误差，合起来意义变了 1。', 'abc → acb → cab: each step has zero error, together the meaning changes by 1.'],
    coboundary: ['读法 (+1, −1, +1) 满足三处转换。', 'The reading (+1, −1, +1) fits all three transitions.'],
    frustrated: ['乘积 −1：回到第 1 章要求 −1，与 +1 矛盾。', 'Product −1: back at chapter 1 it requires −1, against +1.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.wind) { S.wind = p.wind; S.mode = p.mode; if (p.cut) S.cut = p.cut; }
    if (p.p1) { S.base = p.base; S.p1 = p.p1; S.p2 = p.p2; S.eps = p.eps; S.m = p.m.slice(); }
    if (p.tr) S.tr = Object.assign({}, p.tr);
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the finished frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换路径、换认名方式与切口，点句子改写意义，点转换翻转它，拖时间轴。随时可以再选一张卡。', 'Free play: change the path, the way names are given and the cut, click a sentence to rewrite its meaning, click a transition to flip it, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const atV = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.NL_DEBUG = {
    get state() {
      const t = clock.t, N = liftNow(t), Lf = N.Lf, rn = ringNames(), D = tol(), G = glue();
      return { scene: S.scene, t, max: clock.max, playing: clock.playing, preset: cards.current,
        lift: { wind: S.wind, mode: S.mode, cut: S.cut, alpha: N.A, beta: N.B, w: N.w, endAlpha: Lf.plus[LIFT_N], endBeta: Lf.minus[LIFT_N], sqErr: Lf.sqErr, near: Lf.near, far: Lf.far,
          pick: N.pick, snap: N.s, switches: S.mode === 'snapshot' ? switchTimes() : [], ringValues: rn.values, ringJumps: rn.jumps, cutGap: cutGap() },
        tol: { base: word3(D.s0), p1: S.p1, p2: S.p2, eps: S.eps, m: S.m.slice(), s1: word3(D.s1), s2: word3(D.s2), sc: word3(D.sc), bm: word3(D.bm), comp: D.comp, T: D.T.slice(),
          in1: D.in1, in2: D.in2, inC: D.inC, d1: D.d1, d2b: D.d2b, d21: D.d21, d20: D.d20, failures: D.failures.map(([a, b]) => `${a}>${b}`), same: D.same, lean: D.lean, step: progress(t, 2).k },
        glue: { tr: Object.assign({}, S.tr), loop: G.loop, frames: G.frames.map(fmtG), units: G.units.map(fmtG), walk: G.walk.slice(), ok: G.ok, book: G.book, step: progress(t, 3).k },
        hud: [$('hudBig').textContent, $('hudSub').textContent] };
    },
    set: (o) => {
      if (o.wind) S.wind = o.wind; if (o.mode) S.mode = o.mode; if (o.cut) S.cut = o.cut;
      if (o.base != null) S.base = o.base; if (o.p1) S.p1 = o.p1; if (o.p2) S.p2 = o.p2; if (o.eps != null) S.eps = o.eps; if (o.m) S.m = o.m.slice();
      if (o.tr) S.tr = Object.assign({}, S.tr, o.tr);
      setScene(o.scene || S.scene);
    },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates for pointer tests: a sentence of the hexagon, the label of a transition. */
    point: {
      node: (i) => (geo.tol ? atV(geo.tol.nodes[i][0], geo.tol.nodes[i][1]) : null),
      edge: (k) => (geo.glue && geo.glue.pills[k] ? atV(geo.glue.pills[k][0] + geo.glue.pills[k][2] / 2, geo.glue.pills[k][1] + geo.glue.pills[k][3] / 2) : null)
    }
  };
  /** Cover: one loop under the snapshot rule with its cut at 180°, the individuals at the end. */
  window.TRV_THUMB = () => { S.wind = '1'; S.mode = 'snapshot'; S.cut = 180; setScene('lift'); clock.set(1); paint.now(); };
  cards.pick(cards.initial('monodromy'));   // a chapter may cite another card: ::: {.viz src="naming-loop" preset="tolerance"}
  booting = false;
  paint();
})();
