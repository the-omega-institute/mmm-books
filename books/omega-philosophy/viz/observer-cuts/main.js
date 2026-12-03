/* OBSERVER//CUTS · 观察者切分: what an observer inside a system can and cannot read, in three scenes on one rail.
     origin  a pair (x, y) on the integer line, shifted by c ∈ [0, 3]: both positions move, x − y does not; the whole
             orbit of shifts lands on one readout value (no decoder back to the origin)
     cuts    four states cut into fibers by readouts, beside the kernel matrix (cell (x, y) coloured iff q x = q y):
               bits     X = {0,1}², knives q₁ = i then q₂ = j (the joint readout), rail = number of knives
               coarsen  the chain s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀ closed under transitivity, rail = links walked
               roles    the tower q₀ → q₁ = join(q₀, tar) → q₂ = join(q₁, flow) of the four-role example, with the
                        current-qualified four-bit signature of every ordered pair and its first separation level
     frames  three stations with transitions T(i, j) in ℤ/4; a value carried round 1 → 2 → 3 → 1, rail = edges walked
   Every number is enumerated on these finite models. Colours: cyan / magenta for the two readouts (or roles), violet
   for what transitivity adds, amber only for the current pair, readout or carried value.
   Read-only probe for the browser suite: OC_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { fix, clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const MINUS = '−';
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((d) => SUB[+d]).join('');
  const num = (v) => { const r = Math.round(v * 100) / 100, a = Math.abs(r); return (r < 0 ? MINUS : '') + (Number.isInteger(a) ? String(a) : a.toFixed(2)); };
  const mod4 = (v) => ((v % 4) + 4) % 4;
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = (n) => String(n).split('').map((d) => SUP[+d]).join('');

  /* ---------- the finite models ---------- */
  const MODES = {
    bits: { names: ['s₀₀', 's₀₁', 's₁₀', 's₁₁'], layout: 'grid', cuts: [[0, 0, 1, 1], [0, 1, 0, 1]], max: 2 },
    coarsen: { names: ['s₀₀', 's₀₁', 's₁₀', 's₁₁'], layout: 'grid', cuts: [[0, 0, 1, 1], [0, 1, 0, 1]], max: 3,
      chain: [[0, 1, 0], [1, 3, 1], [3, 2, 0]] },   // [a, b, kernel]: s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀
    roles: { names: ['s₀', 's₁', 's₂', 's₃'], layout: 'row', cuts: [[0, 0, 0, 1], [0, 0, 1, 1], [0, 1, 1, 1]], max: 2,
      roles: [[0, 0, 1, 1], [0, 1, 1, 1], [1, 1, 0, 0], [1, 0, 0, 0]] }   // CUT (tar), FLOW, ADMIT, ANCHOR at s₀
  };
  const ROLE_NAMES = ['CUT', 'FLOW', 'ADMIT', 'ANCHOR'];
  const ROLE_COL = () => [P.cyan, P.magenta, P.violet, P.ink];
  /** The readouts in force at level k: bits uses the first k knives, roles the first k + 1 (q₀ is level 0). */
  const cutsAt = (mode, k) => (mode === 'roles' ? MODES.roles.cuts.slice(0, k + 1) : MODES[mode].cuts.slice(0, k));
  const keyOf = (mode, k, x) => cutsAt(mode, k).map((c) => c[x]).join('');
  function uf(n, links) {
    const p = Array.from({ length: n }, (_, i) => i), f = (i) => (p[i] === i ? i : (p[i] = f(p[i])));
    for (const [a, b] of links) p[f(a)] = f(b);
    return f;
  }
  /** Same class at level k: same readout (bits, roles) or joined by the first k links (coarsen). */
  function sameAt(mode, k, x, y) {
    if (mode === 'coarsen') { const f = uf(4, MODES.coarsen.chain.slice(0, k)); return f(x) === f(y); }
    return keyOf(mode, k, x) === keyOf(mode, k, y);
  }
  function classesAt(mode, k) {
    const out = [];
    for (let x = 0; x < 4; x++) { const c = out.find((g) => sameAt(mode, k, g[0], x)); if (c) c.push(x); else out.push([x]); }
    return out;
  }
  const kernelSize = (mode, k) => { let m = 0; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (sameAt(mode, k, x, y)) m++; return m; };
  const inKer = (cut, x, y) => MODES.bits.cuts[cut][x] === MODES.bits.cuts[cut][y];
  /** Current-qualified four-bit signature of an ordered pair at level k of the roles tower. */
  const signature = (k, x, y) => MODES.roles.roles.map((r) => (x !== y && sameAt('roles', k, x, y) && r[x] !== r[y] ? 1 : 0));
  function histogram(k) {
    const h = {};
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (x !== y) { const s = signature(k, x, y).join(''); h[s] = (h[s] || 0) + 1; }
    return h;
  }
  /** The first level where a pair is separated (roles: 0, 1, 2; bits: 1, 2), or null. */
  function firstSplit(mode, x, y) {
    const lo = mode === 'roles' ? 0 : 1;
    for (let k = lo; k <= MODES[mode].max; k++) if (!sameAt(mode, k, x, y)) return k;
    return null;
  }
  const T12 = 1, T23 = 2;
  function frames(t13) {
    const sols = [];
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++)
      if (mod4(b - a) === T12 && mod4(c - b) === T23 && mod4(c - a) === t13) sols.push([a, b, c]);
    return { sols, loop: mod4(T12 + T23 - t13), carried: [0, T12, mod4(T12 + T23), mod4(T12 + T23 - t13)] };
  }

  /* ---------- state ---------- */
  const S = { scene: 'cuts', mode: 'bits', pair: [2, 1], t13: 3, pick: null };
  let half = null;   // the first state of a pair being picked on the stage
  const level = () => Math.min(MODES[S.mode].max, Math.floor(clock.t + 1e-9));
  const frac = () => (clock.t >= MODES[S.mode].max - 1e-9 ? 0 : clock.t - Math.floor(clock.t + 1e-9));
  let geo = {};

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function seg(ctx, x0, y0, x1, y1, col, w, o) {
    o = o || {};
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.dash) ctx.setLineDash(o.dash); if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
  }
  function disc(ctx, x, y, r, fill, stroke, o) {
    o = o || {};
    ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.glow) { ctx.shadowColor = stroke || fill; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.shadowBlur = o.glow || 0; ctx.strokeStyle = stroke; ctx.lineWidth = o.width || 1.6; ctx.stroke(); }
    ctx.restore();
  }

  /* ---------- scene: origin ---------- */
  function drawOrigin(ctx, bx, thumb) {
    const c = clock.t, [x0, y0] = S.pair, d = x0 - y0, lo = -1, hi = 9;
    const X = (v) => bx.x + 14 + ((v - lo) / (hi - lo)) * (bx.w - 28);
    const yA = bx.y + bx.h * 0.3, yB = bx.y + bx.h * 0.86, fs = clamp(bx.w / 48, 9.5, 12.5), r = clamp(bx.w / 70, 5, 9) * (thumb ? 1.3 : 1);
    const lw = thumb ? 2.6 : 1.4;
    seg(ctx, X(lo), yA, X(hi), yA, P.faint, lw);
    for (let v = lo; v <= hi; v++) {
      seg(ctx, X(v), yA - 4, X(v), yA + 4, P.faint, lw);
      if (!thumb) text(ctx, v < 0 ? MINUS + Math.abs(v) : String(v), X(v), yA + 15, P.dim, { align: 'center', size: fs - 1 });
    }
    // the readout line: differences −3 … 3, centred
    const RX = (v) => bx.x + bx.w / 2 + v * Math.min(bx.w * 0.12, 60);
    seg(ctx, RX(-3), yB, RX(3), yB, P.faint, lw);
    for (let v = -3; v <= 3; v++) { seg(ctx, RX(v), yB - 4, RX(v), yB + 4, P.faint, lw); if (!thumb) text(ctx, v < 0 ? MINUS + Math.abs(v) : String(v), RX(v), yB + 15, P.dim, { align: 'center', size: fs - 1 }); }
    if (!thumb) {
      text(ctx, L('绝对位置', 'absolute positions'), X(lo), yA - 30, P.dim, { size: fs, face: 'body' });
      text(ctx, L('内部读出 x − y', 'internal readout x − y'), RX(-3), yB - 18, P.dim, { size: fs, face: 'body' });
    }
    // the orbit: integer shifts 0 … 3, each pair sent down to the same readout value
    const fan = (s, col, w, a) => seg(ctx, (X(x0 + s) + X(y0 + s)) / 2, yA + 22, RX(d), yB - 8, col, w, { alpha: a });
    for (let s = 0; s <= 3; s++) {
      if (Math.abs(s - c) < 0.02) continue;
      fan(s, P.dim, lw, 0.45);
      disc(ctx, X(x0 + s), yA, r * 0.75, null, P.dim, { alpha: 0.7, width: lw });
      disc(ctx, X(y0 + s), yA, r * 0.75, null, P.dim, { alpha: 0.7, width: lw });
    }
    fan(c, P.amber, lw + 0.8, 0.9);
    // the difference bracket above the current pair
    const xa = X(x0 + c), ya = X(y0 + c), top = yA - clamp(bx.h * 0.13, 16, 34);
    seg(ctx, xa, yA - r - 3, xa, top, P.ink, lw, { alpha: 0.6 }); seg(ctx, ya, yA - r - 3, ya, top, P.ink, lw, { alpha: 0.6 });
    seg(ctx, Math.min(xa, ya), top, Math.max(xa, ya), top, P.ink, lw + 0.6);
    if (!thumb) text(ctx, `x − y = ${d < 0 ? MINUS + Math.abs(d) : d}`, (xa + ya) / 2, top - 10, P.ink, { align: 'center', size: fs + 1, weight: 600, halo: true });
    disc(ctx, ya, yA, r, P.magenta, P.magenta, { glow: 10 });
    disc(ctx, xa, yA, r, P.cyan, P.cyan, { glow: 10 });
    if (!thumb) {
      text(ctx, 'x', xa, yA + 30, P.cyan, { align: 'center', size: fs + 1, weight: 600 });
      text(ctx, 'y', ya, yA + 30, P.magenta, { align: 'center', size: fs + 1, weight: 600 });
    }
    disc(ctx, RX(d), yB, r + 1, P.amber, P.amber, { glow: 14 });
    geo.origin = { X, yA, lo, hi };
  }

  /* ---------- scene: cuts ---------- */
  function nodePos(mode, sx, sy, sw, sh) {
    if (MODES[mode].layout === 'row') {
      const step = Math.min(sw / 4, sh * 0.9);
      return [0, 1, 2, 3].map((i) => [sx + sw / 2 + (i - 1.5) * step, sy + sh / 2]);
    }
    const step = Math.min(sw, sh) * 0.46;
    return [0, 1, 2, 3].map((i) => [sx + sw / 2 + ((i & 1) - 0.5) * step, sy + sh / 2 + ((i >> 1) - 0.5) * step]);
  }
  function hull(ctx, pts, idx, pad, col, o) {
    const xs = idx.map((i) => pts[i][0]), ys = idx.map((i) => pts[i][1]);
    const x = Math.min(...xs) - pad, y = Math.min(...ys) - pad, w = Math.max(...xs) - Math.min(...xs) + 2 * pad, h = Math.max(...ys) - Math.min(...ys) + 2 * pad;
    ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; rrect(ctx, x, y, w, h, pad);
    if (o.fill) { ctx.fillStyle = TRV.alpha(col, o.fill); ctx.fill(); }
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.strokeStyle = col; ctx.lineWidth = o.width || 1.5; if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; } ctx.stroke(); ctx.restore();
  }
  function drawCuts(ctx, bx, thumb) {
    const mode = S.mode, M = MODES[mode], k = level(), f = frac(), side = bx.w >= bx.h * 1.25;
    const lab = thumb ? 0 : clamp(Math.min(bx.w, bx.h) * 0.07, 16, 26);
    let sr, mr;   // the states region and the matrix region
    if (side) { const w1 = bx.w * 0.5; sr = { x: bx.x, y: bx.y, w: w1, h: bx.h }; mr = { x: bx.x + w1 + 8, y: bx.y, w: bx.w - w1 - 8, h: bx.h }; }
    else { const h1 = bx.h * 0.46; sr = { x: bx.x, y: bx.y, w: bx.w, h: h1 }; mr = { x: bx.x, y: bx.y + h1 + 6, w: bx.w, h: bx.h - h1 - 6 }; }
    const pts = nodePos(mode, sr.x, sr.y, sr.w, sr.h);
    const rn = clamp(Math.min(sr.w, sr.h) * (M.layout === 'row' ? 0.06 : 0.075), 8, 20) * (thumb ? 1.15 : 1), lw = thumb ? 2.6 : 1.6;
    const fs = clamp(rn * 0.75, 9, 13);
    // fibers: every level so far as nested boxes, the current one bright; the next one fades in while its knife cuts
    if (mode !== 'coarsen') {
      for (let l = 0; l <= M.max; l++) {
        if (l > k + (f > 0 ? 1 : 0)) continue;
        const pad = rn + 6 + (M.max - l) * clamp(rn * 0.55, 5, 10);
        const now = l === k, next = l === k + 1;
        for (const g of classesAt(mode, l)) hull(ctx, pts, g, pad, now ? P.cyan : next ? P.magenta : P.dim,
          { alpha: next ? f : now ? 1 : 0.55, fill: now ? 0.08 : 0, width: now ? lw + 0.4 : lw * 0.8, dash: next ? [5, 4] : null, glow: now ? 8 : 0 });
      }
      // the knife of the next readout sweeps across while the rail moves between two levels
      if (f > 0) {
        const nextCut = mode === 'roles' ? k + 1 : k;   // index into M.cuts
        const knife = knifeOf(mode, nextCut, pts, rn);
        if (knife) { const [a, b] = knife; seg(ctx, a[0], a[1], a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, P.magenta, lw + 1, { glow: 12 }); }
      }
    } else {
      // the chain: the kernels of q₁ and q₂ as faint edges, the links walked so far bright, the class hull at the end
      const K = [[[0, 1], [2, 3]], [[0, 2], [1, 3]]];
      K.forEach((edges, kk) => edges.forEach(([a, b]) => seg(ctx, pts[a][0], pts[a][1], pts[b][0], pts[b][1], kk ? P.magenta : P.cyan, lw, { alpha: 0.28, dash: [4, 4] })));
      M.chain.forEach(([a, b, kk], i) => {
        const p = i < k ? 1 : i === k ? f : 0; if (p <= 0) return;
        const col = kk ? P.magenta : P.cyan;
        seg(ctx, pts[a][0], pts[a][1], pts[a][0] + (pts[b][0] - pts[a][0]) * p, pts[a][1] + (pts[b][1] - pts[a][1]) * p, col, lw + 2.2, { glow: 10 });
      });
      if (k >= 3) hull(ctx, pts, [0, 1, 2, 3], rn + 10, P.violet, { fill: 0.08, width: lw + 0.4, glow: 8 });
    }
    // the states
    pts.forEach(([x, y], i) => {
      const picked = S.pick && S.pick.includes(i);
      disc(ctx, x, y, rn, P.stage, picked ? P.amber : P.ink, { width: picked ? lw + 1.2 : lw, glow: picked ? 12 : 0 });
      if (!thumb) text(ctx, M.names[i], x, y + 0.5, picked ? P.amber : P.ink, { align: 'center', size: fs, weight: 600 });
    });
    geo.nodes = pts.map(([x, y]) => ({ x, y, r: rn + 4 }));
    // the kernel matrix
    const ms = Math.min(mr.w - lab, mr.h - lab) * 0.94, cs = ms / 4, ox = mr.x + (mr.w - lab - ms) / 2 + lab, oy = mr.y + (mr.h - lab - ms) / 2 + lab;
    geo.cell = { ox, oy, cs };
    const RC = ROLE_COL();
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      const cx = ox + y * cs, cy = oy + x * cs, inset = Math.max(1.5, cs * 0.06), same = sameAt(mode, k, x, y);
      const w = cs - 2 * inset;
      ctx.save();
      if (mode === 'bits') {
        const goes = f > 0 && same && !sameAt(mode, k + 1, x, y);
        if (same) { ctx.globalAlpha = goes ? 1 - 0.85 * f : 1; ctx.fillStyle = TRV.alpha(P.cyan, x === y ? 0.75 : 0.5); ctx.fillRect(cx + inset, cy + inset, w, w); }
        else { ctx.strokeStyle = TRV.alpha(P.faint, 0.9); ctx.lineWidth = 1; ctx.strokeRect(cx + inset + 0.5, cy + inset + 0.5, w - 1, w - 1); }
        if (!same && !thumb) { const ks = firstSplit('bits', x, y); text(ctx, `k*=${ks}`, cx + cs / 2, cy + cs / 2, P.dim, { align: 'center', size: clamp(cs * 0.2, 8.5, 11) }); }
      } else if (mode === 'coarsen') {
        const k1 = inKer(0, x, y), k2 = inKer(1, x, y), base = k1 || k2;
        if (same) { ctx.fillStyle = TRV.alpha(k1 ? P.cyan : k2 ? P.magenta : P.violet, x === y ? 0.7 : 0.55); ctx.fillRect(cx + inset, cy + inset, w, w); }
        ctx.strokeStyle = base ? TRV.alpha(k1 ? P.cyan : P.magenta, 0.75) : TRV.alpha(P.faint, 0.9); ctx.lineWidth = base ? 1.4 : 1;
        if (!base) ctx.setLineDash([3, 3]);
        ctx.strokeRect(cx + inset + 0.5, cy + inset + 0.5, w - 1, w - 1);
      } else {
        if (x === y) { ctx.fillStyle = TRV.alpha(P.ink, 0.22); ctx.fillRect(cx + inset, cy + inset, w, w); }
        else if (same) {
          ctx.strokeStyle = TRV.alpha(P.ink, 0.7); ctx.lineWidth = 1.2; ctx.strokeRect(cx + inset + 0.5, cy + inset + 0.5, w - 1, w - 1);
          const sig = signature(k, x, y), q = (w - 6) / 2;
          sig.forEach((b, r) => {
            const qx = cx + inset + 2 + (r & 1) * (q + 2), qy = cy + inset + 2 + (r >> 1) * (q + 2);
            ctx.fillStyle = b ? TRV.alpha(RC[r], 0.85) : TRV.alpha(P.faint, 0.35); ctx.fillRect(qx, qy, q, q);
          });
        } else {
          ctx.fillStyle = TRV.alpha(P.faint, 0.18); ctx.fillRect(cx + inset, cy + inset, w, w);
          if (!thumb) text(ctx, `k*=${firstSplit('roles', x, y)}`, cx + cs / 2, cy + cs / 2, P.dim, { align: 'center', size: clamp(cs * 0.2, 8.5, 11) });
        }
      }
      ctx.restore();
      if (S.pick && ((S.pick[0] === x && S.pick[1] === y) || (S.pick[0] === y && S.pick[1] === x))) {
        ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 8; ctx.strokeRect(cx + 1, cy + 1, cs - 2, cs - 2); ctx.restore();
      }
    }
    if (!thumb) for (let i = 0; i < 4; i++) {
      text(ctx, M.names[i], ox - 6, oy + (i + 0.5) * cs, P.dim, { align: 'right', size: clamp(cs * 0.22, 9, 12) });
      text(ctx, M.names[i], ox + (i + 0.5) * cs, oy - 9, P.dim, { align: 'center', size: clamp(cs * 0.22, 9, 12) });
    }
  }
  /** The knife of readout M.cuts[c]: a segment through the gaps it opens inside the current fibers. */
  function knifeOf(mode, c, pts, rn) {
    if (mode === 'bits') {
      if (c === 0) { const y = (pts[0][1] + pts[2][1]) / 2; return [[pts[0][0] - rn * 2.6, y], [pts[1][0] + rn * 2.6, y]]; }
      const x = (pts[0][0] + pts[1][0]) / 2; return [[x, pts[0][1] - rn * 2.6], [x, pts[2][1] + rn * 2.6]];
    }
    const gap = c === 1 ? [1, 2] : [0, 1], x = (pts[gap[0]][0] + pts[gap[1]][0]) / 2;
    return [[x, pts[0][1] - rn * 3.2], [x, pts[0][1] + rn * 3.2]];
  }

  /* ---------- scene: frames ---------- */
  function drawFrames(ctx, bx, thumb) {
    const F = frames(S.t13), t = clock.t, k = Math.min(3, Math.floor(t + 1e-9)), p = t >= 3 - 1e-9 ? 1 : t - k;
    const R = Math.min(bx.w * 0.34, bx.h * 0.42), cx = bx.x + bx.w / 2, cy = bx.y + bx.h * 0.54;
    const V = { 1: [cx + R * Math.cos(Math.PI * 5 / 6), cy + R * Math.sin(Math.PI * 5 / 6)], 2: [cx, cy - R], 3: [cx + R * Math.cos(Math.PI / 6), cy + R * Math.sin(Math.PI / 6)] };
    const rd = clamp(R * 0.2, 13, 30) * (thumb ? 1.15 : 1), lw = thumb ? 2.8 : 1.6, fs = clamp(R * 0.075, 9.5, 13);
    const coherent = F.sols.length > 0;
    const edges = [[1, 2, T12], [2, 3, T23], [1, 3, S.t13]];
    const walk = [[1, 2, +1], [2, 3, +1], [3, 1, -1]];
    edges.forEach(([i, j, v], e) => {
      const [x0, y0] = V[i], [x1, y1] = V[j], ux = x1 - x0, uy = y1 - y0, n = Math.hypot(ux, uy), ex = ux / n, ey = uy / n;
      const a = [x0 + ex * (rd + 4), y0 + ey * (rd + 4)], b = [x1 - ex * (rd + 4), y1 - ey * (rd + 4)];
      const hot = e === 2 && !coherent;
      seg(ctx, a[0], a[1], b[0], b[1], hot ? P.magenta : P.dim, lw, { alpha: hot ? 0.9 : 0.8 });
      // arrowhead i → j
      const ah = clamp(R * 0.06, 6, 10);
      ctx.save(); ctx.fillStyle = hot ? P.magenta : P.dim; ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] - ex * ah - ey * ah * 0.5, b[1] - ey * ah + ex * ah * 0.5); ctx.lineTo(b[0] - ex * ah + ey * ah * 0.5, b[1] - ey * ah - ex * ah * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
      if (!thumb) {
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = -ey, ny = ex, out = (mx - cx) * nx + (my - cy) * ny > 0 ? 1 : -1;
        const lx = mx + nx * out * 16, ly = my + ny * out * 16;
        text(ctx, `T(${i},${j}) = ${v}`, lx, ly, hot ? P.magenta : P.ink, { align: 'center', size: fs, weight: 600, halo: true });
        if (e === 2) geo.edge13 = { x: lx, y: ly, r: 30 };
      }
    });
    // the walked part of the loop, set inside the triangle so that the edges keep their colours
    const G = [(V[1][0] + V[2][0] + V[3][0]) / 3, (V[1][1] + V[2][1] + V[3][1]) / 3], tr = rd * 0.55;
    const leg = (i, j) => {
      const [x0, y0] = V[i], [x1, y1] = V[j], L0 = Math.hypot(x1 - x0, y1 - y0), ex = (x1 - x0) / L0, ey = (y1 - y0) / L0;
      let nx = -ey, ny = ex; if ((G[0] - (x0 + x1) / 2) * nx + (G[1] - (y0 + y1) / 2) * ny < 0) { nx = -nx; ny = -ny; }
      const off = clamp(rd * 0.6, 8, 16), d0 = rd + tr + 4;
      return [[x0 + ex * d0 + nx * off, y0 + ey * d0 + ny * off], [x1 - ex * d0 + nx * off, y1 - ey * d0 + ny * off]];
    };
    for (let s = 0; s < 3; s++) {
      const q = s < k ? 1 : s === k ? p : 0; if (q <= 0) continue;
      const [a, b] = leg(walk[s][0], walk[s][1]);
      seg(ctx, a[0], a[1], a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, P.amber, lw, { alpha: 0.7, dash: [5, 4] });
    }
    // the stations: a ℤ/4 dial each, with the frame u from the tree path 1 → 2 → 3 (and the direct value at 3)
    const tree = [0, T12, mod4(T12 + T23)];
    const needle = (x, y, r, v, col, w) => { const a = -Math.PI / 2 + v * Math.PI / 2; seg(ctx, x, y, x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, col, w, { glow: 6 }); };
    [1, 2, 3].forEach((i) => {
      const [x, y] = V[i];
      disc(ctx, x, y, rd, P.stage, P.ink, { width: lw });
      for (let v = 0; v < 4; v++) {
        const a = -Math.PI / 2 + v * Math.PI / 2;
        seg(ctx, x + Math.cos(a) * rd * 0.82, y + Math.sin(a) * rd * 0.82, x + Math.cos(a) * rd, y + Math.sin(a) * rd, P.dim, lw);
        if (!thumb && rd >= 16) text(ctx, String(v), x + Math.cos(a) * (rd + 9), y + Math.sin(a) * (rd + 9), P.dim, { align: 'center', size: fs - 2 });
      }
      needle(x, y, rd, tree[i - 1], P.cyan, lw + 1);
      if (i === 3 && !coherent) needle(x, y, rd, S.t13, P.magenta, lw + 1);
      if (!thumb) text(ctx, L(`站 ${i}`, `station ${i}`), x, y + rd + (rd >= 16 ? 22 : 12), P.ink, { align: 'center', size: fs, face: 'body' });
    });
    // the carried value: a small amber dial travelling along the loop, with its value beside it
    const [ta, tb] = leg(walk[Math.min(k, 2)][0], walk[Math.min(k, 2)][1]), q = k >= 3 ? 1 : p;
    const tx = ta[0] + (tb[0] - ta[0]) * q, ty = ta[1] + (tb[1] - ta[1]) * q, val = F.carried[k >= 3 ? 3 : k];
    disc(ctx, tx, ty, tr, P.stage, P.amber, { width: lw + 0.6, glow: 12 });
    needle(tx, ty, tr, val, P.amber, lw + 0.8);
    if (!thumb) text(ctx, String(val), tx + (tx < G[0] ? -1 : 1) * (tr + 9), ty, P.amber, { align: 'center', size: fs + 2, weight: 700, halo: true });
    geo.frames = { V, rd };
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: the four-role tower beside its kernel matrix
      drawCuts(ctx, { x: W * 0.04, y: H * 0.08, w: W * 0.92, h: H * 0.84 }, true);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(90, H - top - bottom) };
    if (S.scene === 'origin') drawOrigin(ctx, bx, false);
    else if (S.scene === 'cuts') drawCuts(ctx, bx, false);
    else drawFrames(ctx, bx, false);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'origin') {
      const [x0, y0] = S.pair, g = kit.plot(cv, { x: [0, 3], y: [-1, 6], pad: [30, 12, 10, 22] });
      g.axes({ yTicks: [0, 2, 4, 6], xTicks: [[0, '0'], [1, '1'], [2, '2'], [3, '3']], xLabel: 'c' });
      g.line([[0, x0], [3, x0 + 3]], P.cyan); g.line([[0, y0], [3, y0 + 3]], P.magenta); g.line([[0, x0 - y0], [3, x0 - y0]], P.ink, { width: 2 });
      g.vline(clock.t, P.amber, { alpha: 0.8 }); g.dot(clock.t, x0 - y0, P.amber, 4.5);
      g.legend([[P.cyan, 'x'], [P.magenta, 'y'], [P.ink, 'x − y']]);
      $('plotTitle').textContent = L('平移 c 下的位置与差', 'Positions and their difference under the shift c');
      $('plotMeta').textContent = `x − y = ${num(x0 - y0)}`;
    } else if (S.scene === 'cuts') {
      const mode = S.mode, M = MODES[mode], lo = 0, n = M.max;
      if (mode === 'roles') {
        const h = histogram(level()), keys = Object.keys(h).sort(), g = kit.plot(cv, { x: [-0.5, keys.length - 0.5], y: [0, 13], pad: [30, 12, 10, 22] });
        g.axes({ yTicks: [0, 4, 8, 12], xTicks: keys.map((s, i) => [i, s]) });
        keys.forEach((s, i) => g.rect(i - 0.3, 0, i + 0.3, h[s], s === '0000' ? P.dim : P.cyan, { alpha: 0.75 }));
        g.hline(12, P.amber, { dash: [4, 3] });
        $('plotTitle').textContent = L(`签名直方图（q${sub(level())}）`, `Signature histogram (q${sub(level())})`);
        $('plotMeta').textContent = `${keys.map((s) => h[s]).join(' + ')} = ${keys.reduce((a, s) => a + h[s], 0)}`;
      } else {
        const g = kit.plot(cv, { x: [lo, n], y: [0, 23], pad: [30, 12, 10, 22] }), ks = [], os = [];
        for (let l = lo; l <= n; l++) { ks.push([l, kernelSize(mode, l)]); os.push([l, mode === 'coarsen' ? null : 2 ** classesAt(mode, l).length]); }
        g.axes({ yTicks: [0, 4, 8, 12, 16], xTicks: ks.map(([l]) => [l, String(l)]), xLabel: mode === 'coarsen' ? L('链', 'links') : L('刀数', 'knives') });
        g.line(ks, P.cyan, { width: 2 }); ks.forEach(([l, v]) => g.dot(l, v, P.cyan, 3.5));
        if (mode !== 'coarsen') { g.line(os, P.magenta, { dash: [5, 3] }); os.forEach(([l, v]) => g.dot(l, v, P.magenta, 3.5)); }
        g.vline(clock.t, P.amber, { alpha: 0.8 });
        g.legend(mode === 'coarsen' ? [[P.cyan, L('闭包中的格数', 'cells in the closure')]] : [[P.cyan, L('核的格数', 'kernel cells')], [P.magenta, L('开集个数', 'open sets'), 'dash']]);
        $('plotTitle').textContent = mode === 'coarsen' ? L('共同粗化：格子只增不减', 'Common coarsening: cells only get added') : L('加一把刀：核只减不增', 'One more knife: the kernel only shrinks');
        $('plotMeta').textContent = ks.map(([, v]) => v).join(' → ');
      }
    } else {
      const F = frames(S.t13), g = kit.plot(cv, { x: [0, 3], y: [-0.5, 3.5], pad: [30, 12, 10, 22] });
      g.axes({ yTicks: [0, 1, 2, 3], xTicks: [[0, '1'], [1, '2'], [2, '3'], [3, '1']], xLabel: L('站', 'station') });
      for (let s = 0; s < 3; s++) { g.line([[s, F.carried[s]], [s + 1, F.carried[s]]], P.dim, { width: 1.6 }); g.line([[s + 1, F.carried[s]], [s + 1, F.carried[s + 1]]], s === 2 && F.loop ? P.magenta : P.cyan, { width: 2 }); }
      g.hline(0, P.ink, { dash: [4, 3], alpha: 0.6 });
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      $('plotTitle').textContent = L('携带值（模 4）', 'The carried value (mod 4)');
      $('plotMeta').textContent = F.carried.join(' → ');
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    origin: [['cy', 'x', 'x'], ['mg', 'y', 'y'], ['dm', '平移轨道上的其他对', 'other pairs on the orbit'], ['am', '当前读出', 'the current readout']],
    bits: [['cy box', '同一纤维（核内）', 'same fiber (in the kernel)'], ['mg', '正在下的刀', 'the knife being applied'], ['am', '选中的一对', 'the picked pair']],
    coarsen: [['cy box', 'ker q₁', 'ker q₁'], ['mg box', 'ker q₂', 'ker q₂'], ['vi box', '传递性补上的', 'added by transitivity'], ['am', '选中的一对', 'the picked pair']],
    roles: [['cy box', 'CUT', 'CUT'], ['mg box', 'FLOW', 'FLOW'], ['vi box', 'ADMIT', 'ADMIT'], ['ik box', 'ANCHOR', 'ANCHOR'], ['dm box', 'k*：首次切开的层级', 'k*: the level of the first cut'], ['am', '选中的一对', 'the picked pair']],
    frames: [['cy', '沿树路径的标架 u', 'the frame u along the tree path'], ['mg', '直接比对的 T(1, 3)', 'the direct T(1, 3)'], ['am', '携带的值', 'the carried value']]
  };
  const SCENE_NAME = { origin: ['原点', 'ORIGIN'], cuts: ['切分', 'CUTS'], frames: ['标架', 'FRAMES'] };
  const ro = (id, zh, en) => { const s = L(zh, en); if ($(id)._s !== s) { $(id).textContent = s; $(id)._s = s; } };
  function drawText() {
    let big, hud, note, aside, keyName, key, keySub = '', a, b, c;
    const k = level();
    if (S.scene === 'origin') {
      const [x0, y0] = S.pair, t = clock.t, d = x0 - y0;
      big = L(`平移 c = ${num(t)}`, `Shift c = ${num(t)}`);
      hud = L(`(${num(x0)}, ${num(y0)}) → (${num(x0 + t)}, ${num(y0 + t)}) · x − y = ${num(d)} 不变`, `(${num(x0)}, ${num(y0)}) → (${num(x0 + t)}, ${num(y0 + t)}) · x − y = ${num(d)} unchanged`);
      note = L('琥珀色的线把当前一对送到读出值；虚线把平移轨道上的其他对送到同一个值。一个读出值对应整条轨道，所以读出不能告诉你原点在哪。',
        'The amber line sends the current pair to its readout; the dim lines send the other pairs of the orbit to the same value. One readout covers the whole orbit, so the readout cannot tell where the origin is.');
      aside = 'x − y'; keyName = ['差 x − y', 'difference x − y']; key = `${num(d)} <span class="nummark">✓</span>`; keySub = L('平移不变', 'shift-invariant');
      a = [['x = x₀ + c', 'x = x₀ + c'], num(x0 + t)]; b = [['y = y₀ + c', 'y = y₀ + c'], num(y0 + t)];
      c = [['整数平移 c = 0 … 3 的读出', 'readout of the integer shifts c = 0 … 3'], `${[0, 1, 2, 3].map(() => num(d)).join(', ')} <small>${L('四个不同原点，一个读出', 'four origins, one readout')}</small>`];
    } else if (S.scene === 'cuts') {
      const mode = S.mode, cls = classesAt(mode, k), m = kernelSize(mode, k), M = MODES[mode];
      const pk = S.pick && S.pick.length === 2 ? S.pick : null;
      const pairTxt = pk ? `(${M.names[pk[0]]}, ${M.names[pk[1]]})` : '';
      if (mode === 'bits') {
        big = `{0,1}² · ${['', 'q₁', 'join(q₁, q₂)'][k] || ''}${k === 0 ? L('未切', 'uncut') : ''}`;
        hud = L(`${cls.length} 根纤维 · 核 ${m} 格 · 开集 ${2 ** cls.length} 个`, `${cls.length} fiber${cls.length > 1 ? 's' : ''} · kernel ${m} cells · ${2 ** cls.length} open sets`);
        note = L('加一把刀就是取联合读出：纤维只会被切细，核矩阵里的格子只减不增。', 'One more knife means taking the joint readout: fibers only split, and cells of the kernel matrix only disappear.');
        b = [['ker q₁ ⊓ ker q₂（逐格）', 'ker q₁ ⊓ ker q₂ (cell by cell)'], k === 2 ? `${m} <span class="nummark">= ${kernelSize('bits', 2)} ✓</span>` : L('两刀之后比较', 'compared after both knives')];
      } else if (mode === 'coarsen') {
        big = L(`共同粗化 · 第 ${k} 步`, `Common coarsening · link ${k}`);
        hud = L(`${cls.length} 类 · 闭包 ${m} 格`, `${cls.length} class${cls.length > 1 ? 'es' : ''} · closure ${m} cells`);
        note = L('共同粗化把 ker q₁ 与 ker q₂ 的并按传递性闭合：s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀ 三步就把四个状态连成一类。', 'The common coarsening closes the union of ker q₁ and ker q₂ under transitivity: three links s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀ join all four states into one class.');
        let tr = 0; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (sameAt('coarsen', k, x, y) && !inKer(0, x, y) && !inKer(1, x, y)) tr++;
        b = [['传递性补上的格', 'cells added by transitivity'], String(tr)];
      } else {
        const h = histogram(k), total = Object.values(h).reduce((s, v) => s + v, 0);
        big = `q${sub(k)}${k ? ` = join(q${sub(k - 1)}, ${k === 1 ? 'tar' : 'flow'})` : ' = (0, 0, 0, 1)'}`;
        hud = L(`${cls.length} 根纤维 · 开集 ${2 ** cls.length} 个 · 签名合计 ${total} = 4 × 3`, `${cls.length} fibers · ${2 ** cls.length} open sets · signatures total ${total} = 4 × 3`);
        note = L('核内（同一纤维）的每个有序对上画出四比特签名：某角色把这一对分开，那一格就亮。已分开的对标出它第一次被切开的层级 k*。', 'On each ordered pair inside the kernel (one fiber) the four-bit signature is drawn: a quarter lights up when that role separates the pair. Separated pairs show the level k* where they were first cut.');
        b = [['签名直方图之和', 'signature histogram total'], `${total} <span class="nummark">${total === 12 ? '= 4 × 3 ✓' : '✗'}</span>`];
      }
      aside = 'ker q';
      keyName = mode === 'coarsen' ? ['类的个数', 'classes'] : ['纤维个数', 'fibers'];
      key = String(cls.length); keySub = L(` · 核 ${m} 格`, ` · kernel ${m} cells`);
      a = mode === 'coarsen' ? [['闭包中的格', 'cells in the closure'], `${m} / 16`] : [['划分拓扑的开集', 'open sets of the partition topology'], `2${sup(cls.length)} = ${2 ** cls.length}`];
      if (pk) {
        const same = sameAt(mode, k, pk[0], pk[1]);
        let extra = '';
        if (mode === 'roles') extra = same ? L(` · 签名 ${signature(k, pk[0], pk[1]).join('')}`, ` · signature ${signature(k, pk[0], pk[1]).join('')}`) : ` · k* = ${firstSplit('roles', pk[0], pk[1])}`;
        if (mode === 'bits' && !same) extra = ` · k* = ${firstSplit('bits', pk[0], pk[1])}`;
        c = [['选中的一对', 'the picked pair'], `${pairTxt} ${same ? L('同一纤维', 'same fiber') : L('已分开', 'separated')}${extra}`];
      } else if (S.pick) c = [['选中的一对', 'the picked pair'], L(`${M.names[S.pick[0]]}，再点第二个状态`, `${M.names[S.pick[0]]}, now click a second state`)];
      else c = [['选中的一对', 'the picked pair'], L('点一个状态或一格', 'click a state or a cell')];
    } else {
      const F = frames(S.t13), t = clock.t, kk = Math.min(3, Math.floor(t + 1e-9));
      big = kk >= 3 ? L('回到站 1', 'Back at station 1') : L(`第 ${kk + 1} 条边：${['1 → 2', '2 → 3', '3 → 1'][kk]}`, `Edge ${kk + 1}: ${['1 → 2', '2 → 3', '3 → 1'][kk]}`);
      hud = L(`回路和 1 + 2 − ${S.t13} ≡ ${F.loop} (mod 4) · 全局标架 ${F.sols.length} 个`, `loop sum 1 + 2 − ${S.t13} ≡ ${F.loop} (mod 4) · ${F.sols.length} global frame${F.sols.length === 1 ? '' : 's'}`);
      note = F.sols.length ? L(`回路和为 0：沿树路径得到 u = (${F.sols[0].join(', ')})，闭路边也满足 T(1, 3) = u(3) − u(1)。`, `The loop sum is 0: the tree path gives u = (${F.sols[0].join(', ')}), and the closing edge also satisfies T(1, 3) = u(3) − u(1).`)
        : L(`回路和为 ${F.loop} ≠ 0：站 3 的两根指针不重合，没有一组 u 能同时满足三条边。`, `The loop sum is ${F.loop} ≠ 0: the two needles at station 3 disagree, and no u satisfies all three edges.`);
      aside = 'ℤ/4';
      keyName = ['回路和（模 4）', 'loop sum (mod 4)']; key = `${F.loop} <span class="nummark">${F.loop ? '≠ 0 ✗' : '= 0 ✓'}</span>`;
      a = [['64 个候选 u 中的全局标架', 'global frames among 64 candidates u'], String(F.sols.length)];
      b = [['当前携带的值', 'the value carried now'], String(F.carried[kk])];
      c = [['全局标架 u', 'global frames u'], F.sols.length ? F.sols.map((u) => `(${u.join(',')})`).join(' ') : L('无', 'none')];
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    ro('roKeyName', ...keyName); $('roKey').innerHTML = key; $('roKeySub').textContent = keySub;
    ro('roAName', ...a[0]); $('roA').innerHTML = a[1]; ro('roBName', ...b[0]); $('roB').innerHTML = b[1]; ro('roCName', ...c[0]); $('roC').innerHTML = c[1];
    const legKey = S.scene === 'cuts' ? S.mode : S.scene;
    const leg = LEGEND[legKey].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = L(...SCENE_NAME[S.scene]);
    $('pillKeyName').textContent = L(...keyName);
    $('pillKey').querySelector('strong').textContent = $('roKey').textContent.split(' ')[0];
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail, scenes, controls ---------- */
  const railMax = () => (S.scene === 'origin' ? 3 : S.scene === 'frames' ? 3 : MODES[S.mode].max);
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 0.5, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and S, never the clock itself)
    format: (t) => {
      const k = Math.floor(t + 1e-9);
      if (S.scene === 'origin') return `c = ${num(t)} <small>/ 3</small>`;
      if (S.scene === 'frames') return `${L('边 ', 'EDGE ')}${Math.min(3, k)} <small>/ 3</small>`;
      if (S.mode === 'roles') return `q${sub(Math.min(2, k))} <small>/ q₂</small>`;
      if (S.mode === 'coarsen') return `${L('链 ', 'LINK ')}${Math.min(3, k)} <small>/ 3</small>`;
      return `${L('刀 ', 'KNIFE ')}${Math.min(2, k)} <small>/ 2</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    clock.pause(); clock.rate = S.scene === 'origin' ? 0.75 : S.scene === 'frames' ? 0.6 : 0.55; clock.step = 1;
    clock.setMax(railMax(), true); clock.set(t == null ? 0 : clamp(t, 0, railMax()));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    fitClock(t);
  }
  function setMode(m, t) { S.mode = m; S.pick = null; modeChips.set(m, true); if (S.scene === 'cuts') fitClock(t); else paint(); }
  function setT13(v) { S.t13 = mod4(v); t13Chips.set(String(S.t13), true); paint(); }
  function setPair(p) { S.pair = p === '12' ? [1, 2] : [2, 1]; pairChips.set(p, true); paint(); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); setMode(v); });
  const t13Chips = kit.chips($('t13Chips'), 't13', (v) => { leave(); setT13(Number(v)); });
  const pairChips = kit.chips($('pairChips'), 'pair', (v) => { leave(); setPair(v); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('origin'); }, 2: () => { leave(); setScene('cuts'); }, 3: () => { leave(); setScene('frames'); } });

  // direct manipulation: drag the pair (origin), pick a pair of states (cuts), click the closing edge (frames)
  const local = (ev) => { const b = $('cv').getBoundingClientRect(); return [ev.clientX - b.left, ev.clientY - b.top]; };
  let drag = null;
  $('cv').addEventListener('pointerdown', (ev) => {
    const [px, py] = local(ev);
    if (S.scene === 'origin' && geo.origin) {
      const o = geo.origin, v = o.lo + ((px - o.X(o.lo)) / (o.X(o.hi) - o.X(o.lo))) * (o.hi - o.lo);
      drag = { v, c: clock.t }; try { $('cv').setPointerCapture(ev.pointerId); } catch (e) { /* synthetic events */ }
      leave(); clock.pause();
    } else if (S.scene === 'cuts') {
      // a state: the first click marks it, the second completes the pair; a cell of the matrix is a pair at once
      const n = (geo.nodes || []).findIndex((q) => Math.hypot(q.x - px, q.y - py) <= q.r), cl = geo.cell;
      if (n >= 0) { if (half == null) { half = n; S.pick = [n]; } else { S.pick = [half, n]; half = null; } }
      else if (cl) {
        const y = Math.floor((px - cl.ox) / cl.cs), x = Math.floor((py - cl.oy) / cl.cs);
        if (x >= 0 && x < 4 && y >= 0 && y < 4) { S.pick = [x, y]; half = null; }
      }
      paint();
    } else if (S.scene === 'frames' && geo.edge13) {
      if (Math.hypot(geo.edge13.x - px, geo.edge13.y - py) <= geo.edge13.r) { leave(); setT13(S.t13 + 1); }
    }
  });
  $('cv').addEventListener('pointermove', (ev) => {
    if (!drag || !geo.origin) return;
    const [px] = local(ev), o = geo.origin, v = o.lo + ((px - o.X(o.lo)) / (o.X(o.hi) - o.X(o.lo))) * (o.hi - o.lo);
    clock.set(clamp(drag.c + v - drag.v, 0, 3));
  });
  for (const type of ['pointerup', 'pointercancel']) $('cv').addEventListener(type, () => { drag = null; });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    shift: { scene: 'origin', pair: '21', at: 0, play: true, still: 3 },
    join: { scene: 'cuts', mode: 'bits', at: 0, play: true, still: 2 },
    coarsen: { scene: 'cuts', mode: 'coarsen', at: 0, play: true, still: 3 },
    roles: { scene: 'cuts', mode: 'roles', at: 0, pick: [1, 2] },
    tower: { scene: 'cuts', mode: 'roles', at: 0, play: true, still: 2 },
    coherent: { scene: 'frames', t13: 3, at: 0, play: true, still: 3 },
    frustrated: { scene: 'frames', t13: 0, at: 0, play: true, still: 3 }
  };
  const NOTES = {
    shift: ['整体平移三格：(2, 1) 走到 (5, 4)。两个绝对位置都变了，差 x − y = 1 始终不变；平移轨道上的每一对都给出同一个读出，所以读出还原不出原点。', 'Shift everything by three: (2, 1) moves to (5, 4). Both absolute positions change while the difference x − y = 1 stays put; every pair on the shift orbit gives the same readout, so the readout cannot recover the origin.'],
    join: ['X = {0,1}²。第一把刀 q₁ = i 把四个状态切成上下两根纤维，第二把刀 q₂ = j 再竖着切，联合读出的纤维全是单点。核矩阵从 16 格减到 8 格，再减到 4 格，正是 ker q₁ ⊓ ker q₂。', 'X = {0,1}². The first knife q₁ = i cuts the four states into a top and a bottom fiber, the second knife q₂ = j cuts across, and every fiber of the joint readout is a single state. The kernel matrix drops from 16 cells to 8 and then to 4: exactly ker q₁ ⊓ ker q₂.'],
    coarsen: ['共同粗化走另一个方向：s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀ 三步把四个状态连成一类。紫色的 4 格不在任何一个核里，是传递性补上的。', 'The common coarsening goes the other way: the three links s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀ join the four states into one class. The 4 violet cells lie in neither kernel; transitivity adds them.'],
    roles: ['四状态算例，当前核 q₀ = (0, 0, 0, 1)。纤维 {s₀, s₁, s₂} 内的 6 个有序对各带一个四比特签名：(s₁, s₂) 为 1010，(s₀, s₁) 为 0101，(s₀, s₂) 为 1111；跨纤维的 6 对为 0000。直方图合计 12 = 4 × 3。', 'The four-state example with current kernel q₀ = (0, 0, 0, 1). The 6 ordered pairs inside the fiber {s₀, s₁, s₂} each carry a four-bit signature: (s₁, s₂) is 1010, (s₀, s₁) is 0101, (s₀, s₂) is 1111; the 6 pairs across fibers have 0000. The histogram adds up to 12 = 4 × 3.'],
    tower: ['精化塔 q₀ → q₁ = join(q₀, tar) → q₂ = join(q₁, flow)：纤维从 2 根到 3 根再到 4 根，开集从 4 个到 8 个再到 16 个。每一格记下那一对第一次被切开的层级 k*，之后再也不会合上。', 'The tower q₀ → q₁ = join(q₀, tar) → q₂ = join(q₁, flow): fibers go from 2 to 3 to 4, open sets from 4 to 8 to 16. Each cell records the level k* where its pair was first separated; it never rejoins.'],
    coherent: ['三个观察站，T(1, 2) = 1，T(2, 3) = 2，T(1, 3) = 3。从站 1 带着 0 出发，绕 1 → 2 → 3 → 1 一圈回来仍是 0：存在全局标架 u = (0, 1, 3)，连同整体加一个常数共 4 个。', 'Three stations with T(1, 2) = 1, T(2, 3) = 2, T(1, 3) = 3. Carry 0 from station 1 round 1 → 2 → 3 → 1 and it comes back as 0: there is a global frame u = (0, 1, 3), four of them counting a common shift.'],
    frustrated: ['把直接比对的边改成 T(1, 3) = 0：绕一圈回来是 1 + 2 − 0 = 3 ≠ 0。64 个候选 u 没有一个同时满足三条边，不存在全局标架。', 'Change the direct edge to T(1, 3) = 0: round the loop the value comes back as 1 + 2 − 0 = 3 ≠ 0. None of the 64 candidates u satisfies all three edges, so there is no global frame.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed explanations above.
  const FIGURE_NOTES = {
    shift: ['平移三格，差 x − y = 1 不变。', 'Shifted by three, x − y = 1 stays.'],
    join: ['两把刀切出单点纤维，核 16 → 8 → 4。', 'Two knives leave single-state fibers; the kernel goes 16 → 8 → 4.'],
    coarsen: ['三步链把四个状态连成一类。', 'A chain of three links makes one class.'],
    roles: ['签名直方图合计 12 = 4 × 3。', 'The signature histogram adds up to 12 = 4 × 3.'],
    tower: ['纤维 2 → 3 → 4，分开的对不再合上。', 'Fibers 2 → 3 → 4; separated pairs never rejoin.'],
    coherent: ['绕一圈回到 0：存在全局标架。', 'Back to 0 round the loop: a global frame exists.'],
    frustrated: ['绕一圈差 3：不存在全局标架。', 'Off by 3 round the loop: no global frame.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.mode) { S.mode = p.mode; modeChips.set(p.mode, true); }
    if (p.t13 != null) { S.t13 = p.t13; t13Chips.set(String(p.t13), true); }
    if (p.pair) { S.pair = p.pair === '12' ? [1, 2] : [2, 1]; pairChips.set(p.pair, true); }
    S.pick = p.pick ? p.pick.slice() : null; half = null;
    setScene(p.scene, p.at);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (TRV.still || (booting && !TRV.embed)) { if (p.still != null) clock.set(p.still); return; }
    if (!p.play) return;
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换算例、拖时间轴，或在舞台上直接拖动和点选。随时可以再选一张卡。', 'Free play: switch scenes and examples, scrub the rail, or drag and click on the stage. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return [b.left + x, b.top + y]; };
  window.OC_DEBUG = {
    get state() {
      const k = level(), F = frames(S.t13), [x0, y0] = S.pair;
      return { scene: S.scene, mode: S.mode, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, level: k,
        pair: S.pair.slice(), x: x0 + clock.t, y: y0 + clock.t, d: x0 - y0, t13: S.t13, pick: S.pick ? S.pick.slice() : null,
        fibers: classesAt(S.mode, k), kernel: kernelSize(S.mode, k), loop: F.loop, frames: F.sols.length,
        carried: F.carried[Math.min(3, Math.floor(clock.t + 1e-9))] };
    },
    /** The page's own tables: same-class matrix at level k, signatures, first split levels, frame solutions. */
    info: (mode, k) => ({
      same: [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => sameAt(mode, k, x, y))),
      signatures: mode === 'roles' ? [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => signature(k, x, y).join(''))) : null,
      histogram: mode === 'roles' ? histogram(k) : null,
      kstar: [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => (x === y ? null : firstSplit(mode === 'coarsen' ? 'bits' : mode, x, y))))
    }),
    framesOf: (t13) => { const F = frames(t13); return { sols: F.sols, loop: F.loop, carried: F.carried }; },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t), mode: (m, t) => setMode(m, t),
    point: {
      node: (i) => (geo.nodes ? at(geo.nodes[i].x, geo.nodes[i].y) : null),
      cell: (x, y) => (geo.cell ? at(geo.cell.ox + (y + 0.5) * geo.cell.cs, geo.cell.oy + (x + 0.5) * geo.cell.cs) : null),
      edge13: () => (geo.edge13 ? at(geo.edge13.x, geo.edge13.y) : null),
      line: (v) => (geo.origin ? at(geo.origin.X(v), geo.origin.yA) : null)
    }
  };
  /** Cover: the four-role tower at q₀ while the knife of q_tar cuts, beside the kernel matrix with its signatures. */
  window.TRV_THUMB = () => { S.mode = 'roles'; S.pick = null; setScene('cuts', 0.55); paint.now(); };
  cards.pick(cards.initial('join'));   // a chapter may cite another card: ::: {.viz src="observer-cuts" preset="tower"}
  booting = false;
  paint();
})();
