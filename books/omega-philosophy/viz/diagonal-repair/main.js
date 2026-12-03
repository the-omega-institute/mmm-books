/* DIAGONAL//REPAIR · 对角逃逸与辩证修复: three finite scenes on one rail.
     diagonal  a catalog g : A → A → Y on A = Y = {0, 1} (a 2 × 2 matrix; row a is b ↦ g(a, b)); the rail walks the
               construction: the catalog, its main diagonal, the twisted diagonal d(a) = f(g(a, a)), the comparison of d
               with row 0, then with row 1; a cell click flips g(a, b), so all 16 catalogs are reachable
     repair    F: s₀ → s₁ → s₂ ↺ with the thesis q = (A, A, B) (or the constant observer); the rail: the current
               readout, its next step q ∘ F with the carry witnesses, the synthesis (q, q ∘ F)
     window    F: s₀ → s₁ → s₂ → s₃ ↺ with q₀ = (0, 0, 0, 1); the rail n joins q₀ ∘ F, …, q₀ ∘ Fⁿ (the window W_n)
   Every verdict is enumerated. Colours: cyan for catalog rows, readouts and their classes; violet for the main
   diagonal; magenta for the twisted diagonal and the carry witnesses; amber only for the current position in the strip.
   Read-only probe for the browser suite: DR_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const SUB = ['₀', '₁', '₂', '₃', '₄'];
  const sName = (i) => `s${SUB[i]}`;

  /* ---------- the finite models ---------- */
  const TWISTS = { not: (y) => 1 - y, id: (y) => y };
  const CATS = { rows: [[0, 0], [1, 1]], zero: [[0, 0], [0, 0]], endo: [[0, 0], [0, 1]] };
  const fnName = (r) => `f${SUB[r[0]]}${SUB[r[1]]}`;
  const catIndex = (g) => g[0][0] * 8 + g[0][1] * 4 + g[1][0] * 2 + g[1][1];
  const catOf = (k) => [[(k >> 3) & 1, (k >> 2) & 1], [(k >> 1) & 1, k & 1]];
  function diagonal(g, tw) {
    const f = TWISTS[tw], diag = [g[0][0], g[1][1]], d = diag.map(f);
    const rowsEq = [0, 1].filter((a) => g[a][0] === d[0] && g[a][1] === d[1]);
    const diff = [0, 1].map((a) => [0, 1].filter((b) => g[a][b] !== d[b]));
    return { diag, d, rowsEq, diff, escaped: rowsEq.length === 0, fixed: rowsEq.map((a) => f(g[a][a]) === g[a][a]) };
  }
  const allCats = (tw) => Array.from({ length: 16 }, (_, k) => { const D = diagonal(catOf(k), tw); return [k, D.escaped, D.rowsEq]; });

  const F3 = [1, 2, 2], Q3 = { q: ['A', 'A', 'B'], const: ['()', '()', '()'] };
  const F4 = [1, 2, 3, 3], Q4 = [0, 0, 0, 1];
  function classesOf(keys) {
    const out = [];
    keys.forEach((k, i) => { const c = out.find((g) => keys[g[0]] === k); if (c) c.push(i); else out.push([i]); });
    return out;
  }
  const carriesOf = (read, F) => { const out = []; read.forEach((r, x) => read.forEach((s, y) => { if (x < y && r === s && read[F[x]] !== read[F[y]]) out.push([x, y]); })); return out; };
  function repairOf(obs) {
    const q = Q3[obs], qF = q.map((_, x) => q[F3[x]]), syn = q.map((v, x) => `(${v}, ${qF[x]})`);
    const synF = syn.map((_, x) => syn[F3[x]]), law = [...new Set(syn.map((v, x) => `${v} → ${synF[x]}`))];
    // the target q separates s₀ and s₂; pairs the current readout cannot separate but the target does
    const blind = []; for (let x = 0; x < 3; x++) for (let y = x + 1; y < 3; y++) if (q[x] === q[y] && Q3.q[x] !== Q3.q[y]) blind.push([x, y]);
    return { q, qF, syn, classes: classesOf(q), carries: carriesOf(q, F3), synClasses: classesOf(syn), synCarries: carriesOf(syn, F3), law, blind };
  }
  const windowRead = (n) => [0, 1, 2, 3].map((x) => { const r = []; let y = x; for (let i = 0; i <= n; i++) { r.push(Q4[y]); y = F4[y]; } return r.join(''); });
  const windowOf = (n) => { const W = windowRead(n); return { W, classes: classesOf(W), carries: carriesOf(W, F4) }; };
  const strictUpTo = (n) => { let k = 0; for (let i = 0; i < n; i++) if (windowOf(i + 1).classes.length !== windowOf(i).classes.length) k++; return k; };

  /* ---------- state ---------- */
  const S = { scene: 'diagonal', twist: 'not', cat: 'rows', g: CATS.rows.map((r) => r.slice()), obs: 'q' };
  const step = () => Math.floor(clock.t + 1e-9);
  const frac = () => (clock.t >= clock.max - 1e-9 ? 0 : clock.t - step());
  const level = () => Math.min(clock.max, step());
  let geo = {};

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  function box(ctx, x0, y0, x1, y1, r, col, o) {
    o = o || {};
    const x = Math.min(x0, x1), y = Math.min(y0, y1), w = Math.abs(x1 - x0), h = Math.abs(y1 - y0); r = Math.min(r, w / 2, h / 2);
    ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (o.fill) { ctx.fillStyle = TRV.alpha(col, o.fill); ctx.fill(); }
    if (o.width !== 0) { if (o.dash) ctx.setLineDash(o.dash); if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; } ctx.strokeStyle = col; ctx.lineWidth = o.width || 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function disc(ctx, x, y, r, fill, stroke, o) {
    o = o || {};
    ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.glow) { ctx.shadowColor = stroke || fill; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = o.width || 1.6; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); }
    ctx.restore();
  }
  function arc(ctx, x0, x1, y, h, col, w, o) {
    o = o || {};
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.dash) ctx.setLineDash(o.dash); if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y - h * 2, x1, y); ctx.stroke(); ctx.restore();
  }
  function arrow(ctx, x0, y0, x1, y1, col, w, o) {
    o = o || {};
    const a = Math.atan2(y1 - y0, x1 - x0), hd = 6 + w * 1.5;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hd * 0.6, y1 - Math.sin(a) * hd * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - hd * Math.cos(a - 0.45), y1 - hd * Math.sin(a - 0.45)); ctx.lineTo(x1 - hd * Math.cos(a + 0.45), y1 - hd * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function curvedArrow(ctx, x0, x1, y, lift, col, w, o) {   // an arc above the row from x0 to x1 with a head at x1
    o = o || {};
    const mx = (x0 + x1) / 2, cy = y - lift * 2;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(mx, cy, x1, y); ctx.stroke(); ctx.restore();
    const tx = x1 - (x1 - mx) * 0.12, ty = y - (y - cy) * 0.22;   // a point just before the end, along the curve
    arrow(ctx, tx, ty, x1, y, col, w, { alpha: o.alpha });
  }
  function loop(ctx, x, y, r, col, w, o) {
    o = o || {};
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y - r * 1.9, r * 0.8, Math.PI * 0.72, Math.PI * 2.28); ctx.stroke(); ctx.restore();
    const ex = x + Math.cos(Math.PI * 2.28) * r * 0.8, ey = y - r * 1.9 + Math.sin(Math.PI * 2.28) * r * 0.8;
    arrow(ctx, ex + 2, ey - 3, ex - 1, ey + 2, col, w, { alpha: o.alpha });
  }

  /* ---------- scene: diagonal ---------- */
  function drawDiagonal(ctx, bx, thumb) {
    const k = level(), f = frac(), g = S.g, D = diagonal(g, S.twist), at = (s) => (k > s ? 1 : k === s ? 1 : k === s - 1 ? f : 0);
    const wide = bx.w >= bx.h * 1.25, leftW = thumb ? bx.w * 0.6 : wide ? bx.w * 0.62 : bx.w;
    const c = Math.min((bx.h - 8) / (wide || thumb ? 6.0 : 7.6), (leftW - 8) / (thumb ? 2.8 : 3.7), thumb ? 140 : 66);
    const gap = c * 1.22, lw = thumb ? 3.5 : 1.6, fs = clamp(c * 0.36, 11, 20);
    const labW = thumb ? 0 : c * 1.15, x0 = bx.x + (leftW - labW - 2 * gap) / 2 + labW, top = bx.y + (thumb ? (bx.h - 4.9 * gap) / 2 : c * 0.35);
    const cx = (b) => x0 + b * gap + c / 2, rowY = (a) => top + c * 0.55 + a * gap + c / 2, diagY = rowY(1) + gap * 1.3, dY = diagY + gap;
    const cell = (x, y, v, col, o) => {
      o = o || {};
      box(ctx, x - c / 2, y - c / 2, x + c / 2, y + c / 2, 6, col, { fill: o.fill == null ? 0.1 + 0.35 * v : o.fill, width: o.width || lw, alpha: o.alpha, glow: o.glow });
      if (!thumb) text(ctx, String(v), x, y + 0.5, o.ink || P.ink, { align: 'center', size: fs + 2, weight: 700, alpha: o.alpha });
    };
    if (!thumb) {
      text(ctx, 'b', x0 - c * 0.2, top + c * 0.12, P.dim, { align: 'right', size: fs - 2 });
      text(ctx, '0', cx(0), top + c * 0.12, P.dim, { align: 'center', size: fs - 2 });
      text(ctx, '1', cx(1), top + c * 0.12, P.dim, { align: 'center', size: fs - 2 });
    }
    geo.cells = [];
    for (let a = 0; a < 2; a++) {
      if (!thumb) text(ctx, `g(${a}, ·)`, x0 - c * 0.2, rowY(a), P.cyan, { align: 'right', size: fs - 1, weight: 600 });
      geo.cells.push([]);
      for (let b = 0; b < 2; b++) {
        cell(cx(b), rowY(a), g[a][b], P.cyan);
        geo.cells[a].push({ x: cx(b), y: rowY(a), r: c / 2 });
      }
    }
    // step 1: the main diagonal (violet), copied down
    const a1 = at(1);
    if (a1 > 0) {
      for (let a = 0; a < 2; a++) box(ctx, cx(a) - c / 2 - 7, rowY(a) - c / 2 - 7, cx(a) + c / 2 + 7, rowY(a) + c / 2 + 7, 10, P.violet, { width: lw + 0.8, glow: 10, alpha: a1 });
      if (!thumb) text(ctx, 'g(a, a)', x0 - c * 0.2, diagY, P.violet, { align: 'right', size: fs - 1, weight: 600, alpha: a1 });
      for (let a = 0; a < 2; a++) cell(cx(a), diagY, D.diag[a], P.violet, { alpha: a1 });
    }
    // step 2: the twist
    const a2 = at(2);
    if (a2 > 0) {
      if (!thumb) text(ctx, `${S.twist === 'not' ? '¬' : 'id'}(g(a, a))`, x0 - c * 0.2, dY, P.magenta, { align: 'right', size: fs - 1, weight: 600, alpha: a2 });
      for (let a = 0; a < 2; a++) {
        if (!thumb) arrow(ctx, cx(a), diagY + c / 2 + 1, cx(a), dY - c / 2 - 2, P.dim, 1.2, { alpha: a2 });
        cell(cx(a), dY, D.d[a], P.magenta, { alpha: a2, glow: 8 });
      }
    }
    // steps 3, 4: compare d with row 0, then row 1
    for (let a = 0; a < 2; a++) {
      const al = at(3 + a);
      if (al <= 0) continue;
      const eq = D.rowsEq.includes(a), xr = cx(1) + c / 2 + 10;
      if (eq) {
        box(ctx, cx(0) - c / 2 - 10, rowY(a) - c / 2 - 10, cx(1) + c / 2 + 10, rowY(a) + c / 2 + 10, 12, P.cyan, { width: lw + 1, glow: 14, alpha: al });
        if (!thumb) text(ctx, '= d', xr + 4, rowY(a), P.cyan, { size: fs, weight: 700, alpha: al });
      } else {
        for (const b of D.diff[a]) box(ctx, cx(b) - c / 2 - 2.5, rowY(a) - c / 2 - 2.5, cx(b) + c / 2 + 2.5, rowY(a) + c / 2 + 2.5, 7, P.magenta, { width: lw + 1.2, glow: 10, alpha: al });
        if (!thumb) text(ctx, '≠ d', xr + 4, rowY(a), P.magenta, { size: fs, weight: 700, alpha: al });
      }
    }
    // the four functions Bool → Bool: which are rows, which is d
    // the four functions Bool → Bool: which are rows, which is d (a column on the right, or a row underneath)
    const FN = [[0, 0], [0, 1], [1, 0], [1, 1]], side = wide || thumb;
    const pc = side ? Math.min(c * 0.62, (bx.w - leftW) * 0.2) : Math.min(c * 0.5, bx.w / 14), ph = side ? Math.min(gap * 0.95, (bx.h - 20) / 4.6) : 0;
    const px = side ? bx.x + leftW + (bx.w - leftW) * 0.5 : 0, rowYb = dY + c / 2 + pc * 1.6, colW = bx.w / 4;
    const pos = (i) => (side ? [px, top + c * 0.55 + i * ph + ph / 2] : [bx.x + colW * (i + 0.5) + pc * 0.5, rowYb]);
    if (!thumb && side) text(ctx, 'Bool → Bool', px, top + c * 0.12, P.dim, { align: 'center', size: fs - 2 });
    FN.forEach((r, i) => {
      const [x, y] = pos(i), isRow = [0, 1].filter((a) => g[a][0] === r[0] && g[a][1] === r[1]), isD = a2 > 0 && D.d[0] === r[0] && D.d[1] === r[1];
      const col = isRow.length ? P.cyan : P.faint;
      box(ctx, x - pc * 1.3, y - pc * 0.62, x + pc * 1.3, y + pc * 0.62, 6, col, { fill: isRow.length ? 0.1 : 0, width: lw * (isRow.length ? 1 : 0.7) });
      if (isD) box(ctx, x - pc * 1.3 - 5, y - pc * 0.62 - 5, x + pc * 1.3 + 5, y + pc * 0.62 + 5, 9, P.magenta, { width: lw + 0.8, glow: 10, alpha: a2 });
      r.forEach((v, j) => {
        const xx = x + (j - 0.5) * pc * 1.15;
        box(ctx, xx - pc * 0.42, y - pc * 0.42, xx + pc * 0.42, y + pc * 0.42, 3, isRow.length ? P.cyan : P.dim, { fill: 0.08 + 0.3 * v, width: 1 });
        if (!thumb) text(ctx, String(v), xx, y + 0.5, P.ink, { align: 'center', size: clamp(pc * 0.6, 9, fs - 2), weight: 600 });
      });
      if (!thumb) {
        text(ctx, fnName(r), x - pc * 1.3 - 5, y, isRow.length ? P.cyan : P.dim, { align: 'right', size: clamp(pc * 0.62, 9, fs - 2), weight: 600 });
        if (isRow.length && side) text(ctx, isRow.map((a) => `g(${a})`).join(' '), x + pc * 1.3 + 8, y, P.cyan, { size: fs - 3 });
      }
    });
  }

  /* ---------- scene: repair ---------- */
  function drawRepair(ctx, bx, thumb) {
    const k = level(), f = frac(), R = repairOf(S.obs), xsW = Math.min(bx.w / 3, bx.h * 0.55), lab = thumb ? 0 : clamp(bx.w * 0.14, 50, 110);
    const xs = [0, 1, 2].map((i) => bx.x + lab + (bx.w - lab) / 2 + (i - 1) * Math.min(xsW, (bx.w - lab) / 3));
    const st = xs[1] - xs[0], rn = thumb ? st * 0.14 : clamp(st * 0.14, 12, 24), lw = thumb ? 4 : 1.6, fs = clamp(rn * 0.75, 10, 14);
    const y = bx.y + bx.h * (thumb ? 0.36 : 0.3), rowH = Math.min(bx.h * 0.13, 34), r0 = y + rn + 12 + rowH * 0.6;
    const synth = k >= 2, cls = synth ? R.synClasses : R.classes;
    // F above the row
    const fy = y - rn - 12, lift = Math.max(st * 0.1, 10);
    curvedArrow(ctx, xs[0] + rn * 0.4, xs[1] - rn * 0.4, fy, lift, P.dim, lw * 0.8);
    curvedArrow(ctx, xs[1] + rn * 0.4, xs[2] - rn * 0.4, fy, lift, P.dim, lw * 0.8);
    loop(ctx, xs[2], fy + rn * 0.9, rn, P.dim, lw * 0.8);
    if (!thumb) text(ctx, 'F', (xs[0] + xs[1]) / 2, fy - lift - 10, P.dim, { align: 'center', size: fs, weight: 600, face: 'display' });
    // classes of the current readout (dashed preview of the synthesis while it arrives)
    for (const c of cls) box(ctx, xs[c[0]] - rn - 8, y - rn - 8, xs[c[c.length - 1]] + rn + 8, y + rn + 8, rn + 8, P.cyan, { fill: 0.07, width: lw, glow: 6 });
    if (k === 1 && f > 0) for (const c of R.synClasses) box(ctx, xs[c[0]] - rn - 3, y - rn - 3, xs[c[c.length - 1]] + rn + 3, y + rn + 3, rn + 3, P.cyan, { width: lw * 0.8, dash: [4, 4], alpha: f });
    // carry witnesses: same current class, different next step
    if (k >= 1) for (const [a, b] of R.carries) arc(ctx, xs[a], xs[b], y + rn + 10, -Math.min(14, st * 0.1), P.magenta, lw + 0.6, { glow: synth ? 0 : 10, dash: synth ? [4, 4] : null, alpha: synth ? 0.7 : 1 });
    xs.forEach((x, i) => {
      disc(ctx, x, y, rn, P.stage, P.ink, { width: lw });
      if (!thumb) text(ctx, sName(i), x, y + 0.5, P.ink, { align: 'center', size: fs, weight: 600 });
    });
    if (thumb) return;
    // the rows: the current readout, its next step, the synthesis, and for the constant observer the target q
    const rows = [[S.obs === 'q' ? 'q' : 'q_const', R.q, P.cyan, 0], ['q ∘ F', R.qF, P.ink, 1], ['(q, q ∘ F)', R.syn, P.cyan, 2]];
    if (S.obs === 'const') rows.push([L('目标 q', 'target q'), Q3.q, P.dim, 0]);
    rows.forEach(([name, vals, col, from], r) => {
      const ry = r0 + r * rowH + rowH / 2, a = k > from ? 1 : k === from ? 1 : k === from - 1 ? f : 0;
      if (a <= 0) return;
      text(ctx, name, xs[0] - st * 0.5, ry, col, { align: 'right', size: fs, weight: 600, alpha: a });
      vals.forEach((v, i) => {
        const hot = from === 1 && R.carries.some(([p, q]) => p === i || q === i);
        text(ctx, v, xs[i], ry, hot ? P.magenta : col, { align: 'center', size: fs + 1, weight: hot ? 700 : 600, alpha: a });
      });
      if (r === 3) for (const [p, q] of R.blind) arc(ctx, xs[p], xs[q], ry + fs * 0.9, -Math.min(10, st * 0.07), P.magenta, 1.2, { dash: [3, 4], alpha: 0.8 });
    });
    if (synth) {
      const ly = r0 + rows.length * rowH + rowH * 0.6;
      text(ctx, R.law.join('   '), (xs[0] + xs[2]) / 2, Math.min(ly, bx.y + bx.h - 6), P.cyan, { align: 'center', size: fs, weight: 600 });
    }
    geo.nodes = xs.map((x) => ({ x, y, r: rn + 4 }));
  }

  /* ---------- scene: window ---------- */
  function drawWindow(ctx, bx, thumb) {
    const n = level(), f = frac(), Wn = windowOf(n), lab = thumb ? 0 : clamp(bx.w * 0.12, 46, 90);
    const xs = [0, 1, 2, 3].map((i) => bx.x + lab + (bx.w - lab) / 2 + (i - 1.5) * Math.min((bx.w - lab) / 4, bx.h * 0.42));
    const st = xs[1] - xs[0], rn = thumb ? st * 0.15 : clamp(st * 0.15, 11, 22), lw = thumb ? 4 : 1.6, fs = clamp(rn * 0.75, 10, 14);
    const y = bx.y + bx.h * (thumb ? 0.4 : 0.3), rowH = Math.min(bx.h * 0.13, 30), r0 = y + rn + 14;
    const fy = y - rn - 12, lift = Math.max(st * 0.08, 8);
    for (let i = 0; i < 3; i++) curvedArrow(ctx, xs[i] + rn * 0.4, xs[i + 1] - rn * 0.4, fy, lift, P.dim, lw * 0.8);
    loop(ctx, xs[3], fy + rn * 0.9, rn, P.dim, lw * 0.8);
    for (const c of Wn.classes) box(ctx, xs[c[0]] - rn - 8, y - rn - 8, xs[c[c.length - 1]] + rn + 8, y + rn + 8, rn + 8, P.cyan, { fill: 0.07, width: lw, glow: 6 });
    if (f > 0 && n < 3) for (const c of windowOf(n + 1).classes) box(ctx, xs[c[0]] - rn - 3, y - rn - 3, xs[c[c.length - 1]] + rn + 3, y + rn + 3, rn + 3, P.cyan, { width: lw * 0.8, dash: [4, 4], alpha: f });
    for (const [a, b] of Wn.carries) arc(ctx, xs[a], xs[b], y + rn + 10, -Math.min(12 + (b - a) * 4, st * 0.14), P.magenta, lw + 0.6, { glow: 10 });
    xs.forEach((x, i) => {
      disc(ctx, x, y, rn, P.stage, P.ink, { width: lw });
      if (!thumb) text(ctx, sName(i), x, y + 0.5, P.ink, { align: 'center', size: fs, weight: 600 });
    });
    if (thumb) return;
    // rows q₀ ∘ Fⁱ, i = 0 … 3: bright once joined into W_n
    for (let i = 0; i <= 3; i++) {
      const ry = r0 + rowH * 0.9 + i * rowH, joined = i <= n, entering = i === n + 1 && f > 0, a = joined ? 1 : entering ? 0.4 + 0.6 * f : 0.35;
      text(ctx, i === 0 ? 'q₀' : `q₀∘F${i === 1 ? '' : ['', '', '²', '³'][i]}`, xs[0] - st * 0.5, ry, joined ? P.cyan : P.dim, { align: 'right', size: fs, weight: 600, alpha: a });
      [0, 1, 2, 3].forEach((x) => { let y2 = x; for (let j = 0; j < i; j++) y2 = F4[y2]; text(ctx, String(Q4[y2]), xs[x], ry, joined ? P.cyan : P.dim, { align: 'center', size: fs + 1, weight: 600, alpha: a }); });
    }
    geo.nodes = xs.map((x) => ({ x, y, r: rn + 4 }));
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: a catalog, its diagonal and the twisted row that matches no row
      drawDiagonal(ctx, { x: W * 0.06, y: H * 0.08, w: W * 0.88, h: H * 0.84 }, true);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(90, H - top - bottom) };
    if (S.scene === 'diagonal') drawDiagonal(ctx, bx, false);
    else if (S.scene === 'repair') drawRepair(ctx, bx, false);
    else drawWindow(ctx, bx, false);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'diagonal') {
      const all = allCats(S.twist), cur = catIndex(S.g), esc = all.filter((r) => r[1]).length;
      const g = kit.plot(cv, { x: [-0.5, 15.5], y: [0, 1.25], pad: [30, 12, 10, 22] });
      g.axes({ yTicks: [], xTicks: [[0, '0'], [5, '5'], [10, '10'], [15, '15']], xLabel: L('目录编号 g₀₀g₀₁g₁₀g₁₁（二进制）', 'catalog number g₀₀g₀₁g₁₀g₁₁ (binary)') });
      all.forEach(([kk, e]) => g.rect(kk - 0.36, 0, kk + 0.36, e ? 1 : 0.4, e ? P.magenta : P.cyan, { alpha: kk === cur ? 0.95 : 0.55 }));
      g.vline(cur, P.amber, { alpha: 0.9 });
      $('plotTitle').textContent = L('16 张目录：高柱逃逸，矮柱被捕获', '16 catalogs: tall bars escape, short bars are captured');
      $('plotMeta').textContent = `f = ${S.twist === 'not' ? '¬' : 'id'} · ${L(`逃逸 ${esc} / 16`, `escape ${esc} / 16`)}`;
    } else if (S.scene === 'repair') {
      const g = kit.plot(cv, { x: [0, 2], y: [0, 3.6], pad: [30, 12, 10, 22] }), q = [], c = [];
      for (let s = 0; s <= 2; s++) { const Rq = repairOf('q'), Rc = repairOf('const'); q.push([s, (s >= 2 ? Rq.synClasses : Rq.classes).length]); c.push([s, (s >= 2 ? Rc.synClasses : Rc.classes).length]); }
      g.axes({ yTicks: [0, 1, 2, 3], xTicks: [[0, L('读出', 'readout')], [1, 'q ∘ F'], [2, L('合题', 'synthesis')]] });
      g.line(q, P.cyan, { width: S.obs === 'q' ? 2.4 : 1.2 }); g.line(c, P.dim, { width: S.obs === 'const' ? 2.4 : 1.2 });
      q.forEach(([s, v]) => g.dot(s, v, P.cyan, 3.5)); c.forEach(([s, v]) => g.dot(s, v, P.dim, 3.5));
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      g.legend([[P.cyan, 'q'], [P.dim, 'q_const']], { right: false });
      $('plotTitle').textContent = L('读出的类数', 'Classes of the readout');
      $('plotMeta').textContent = `q ${q.map((p) => p[1]).join(' → ')} · q_const ${c.map((p) => p[1]).join(' → ')}`;
    } else {
      const g = kit.plot(cv, { x: [0, 3], y: [0, 4.8], pad: [30, 12, 10, 22] }), b = [];
      for (let n = 0; n <= 3; n++) b.push([n, windowOf(n).classes.length]);
      g.axes({ yTicks: [0, 1, 2, 3, 4], xTicks: [[0, 'W₀'], [1, 'W₁'], [2, 'W₂'], [3, 'W₃']] });
      g.hline(4, P.faint, { dash: [4, 4] });
      g.line(b, P.cyan, { width: 2.2 }); b.forEach(([n, v]) => g.dot(n, v, P.cyan, 3.5));
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      g.legend([[P.cyan, L('ker W_n 的块数', 'blocks of ker W_n')], [P.faint, '|X| = 4']]);
      $('plotTitle').textContent = L('时间窗的块数', 'Blocks of the window kernel');
      $('plotMeta').textContent = L(`严格修复 ${strictUpTo(3)} 次 ≤ |X| − |B₀| = 2`, `strict repairs ${strictUpTo(3)} ≤ |X| − |B₀| = 2`);
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    diagonal: [['cy box', '目录的行', 'rows of the catalog'], ['vi', '主对角线 g(a, a)', 'main diagonal g(a, a)'], ['mg box', '扭转对角线 d 与它的差异', 'twisted diagonal d and where it differs']],
    repair: [['cy box', '当前读出的类', 'classes of the current readout'], ['mg', '进位见证', 'carry witness'], ['dm', '演化 F', 'evolution F']],
    window: [['cy box', 'ker W_n 的块', 'blocks of ker W_n'], ['mg', 'W_n 的进位见证', 'carry witnesses of W_n'], ['dm', '演化 F', 'evolution F']]
  };
  const SCENE_NAME = { diagonal: ['对角', 'DIAGONAL'], repair: ['修复', 'REPAIR'], window: ['时间窗', 'WINDOW'] };
  const vec = (v) => `(${v.join(', ')})`;
  const pairs = (ps) => (ps.length ? ps.map(([a, b]) => `(${sName(a)}, ${sName(b)})`).join(' ') : '∅');
  const ro = (id, pair) => { const s = L(...pair); if ($(id)._s !== s) { $(id).textContent = s; $(id)._s = s; } };
  function drawText() {
    let big, hud, note, aside, keyName, key, keySub = '', a, b, c, pill;
    const k = level();
    if (S.scene === 'diagonal') {
      const g = S.g, D = diagonal(g, S.twist), fn = S.twist === 'not' ? '¬' : 'id', all = allCats(S.twist), esc = all.filter((r) => r[1]).length;
      big = `g(0) = ${vec(g[0])} · g(1) = ${vec(g[1])} · f = ${fn}`;
      const verdict = D.escaped ? L(`d = ${vec(D.d)} 不是任何一行：逃逸`, `d = ${vec(D.d)} is no row: it escapes`)
        : L(`d = ${vec(D.d)} = 第 ${D.rowsEq.join('、')} 行：着陆，f(g(${D.rowsEq[0]}, ${D.rowsEq[0]})) = g(${D.rowsEq[0]}, ${D.rowsEq[0]}) = ${g[D.rowsEq[0]][D.rowsEq[0]]}`,
          `d = ${vec(D.d)} = row ${D.rowsEq.join(' and ')}: it lands, f(g(${D.rowsEq[0]}, ${D.rowsEq[0]})) = g(${D.rowsEq[0]}, ${D.rowsEq[0]}) = ${g[D.rowsEq[0]][D.rowsEq[0]]}`);
      const cmp = (r) => (D.rowsEq.includes(r) ? L(`d = 第 ${r} 行`, `d = row ${r}`) : L(`d 与第 ${r} 行在 b = ${D.diff[r].join(', ')} 处不同`, `d differs from row ${r} at b = ${D.diff[r].join(', ')}`));
      hud = [L('目录的两行', 'the two rows of the catalog'), L(`主对角线 (g(0, 0), g(1, 1)) = ${vec(D.diag)}`, `main diagonal (g(0, 0), g(1, 1)) = ${vec(D.diag)}`),
        `d = ${fn}${vec(D.diag)} = ${vec(D.d)}`, cmp(0), verdict][k];
      note = D.escaped ? (S.twist === 'not' ? L('¬ 没有不动点：d 在第 a 行的对角格上总与该行相反，所以没有一行等于 d。', '¬ has no fixed point: on the diagonal cell of row a, d always disagrees with that row, so no row equals d.')
        : L('恒等扭转有不动点，但这张目录的两行都不等于对角线：16 张目录中只有 4 张如此。', 'The identity twist has fixed points, yet neither row of this catalog equals the diagonal: only 4 of the 16 catalogs are like this.'))
        : L('d 落在目录里：捕获它的那一行在自己的对角格上给出 f 的不动点。', 'd lies in the catalog: the row that captures it gives a fixed point of f on its own diagonal cell.');
      aside = 'IsEscaped f g'; keyName = ['扭转对角线 d', 'twisted diagonal d']; key = vec(D.d); pill = D.escaped ? L('逃逸', 'ESC') : L('着陆', 'LAND');
      keySub = D.escaped ? L(' · 不是任何一行', ' · no row') : L(` · = 第 ${D.rowsEq.join('、')} 行`, ` · = row ${D.rowsEq.join(', ')}`);
      a = [['目录的行', 'rows of the catalog'], `${fnName(g[0])} · ${fnName(g[1])}`];
      b = [['Bool → Bool 中列出的函数', 'functions Bool → Bool listed'], L(`${new Set([fnName(g[0]), fnName(g[1])]).size} / 4，d = ${fnName(D.d)}`, `${new Set([fnName(g[0]), fnName(g[1])]).size} / 4, d = ${fnName(D.d)}`)];
      c = [['16 张目录在 f 下', 'all 16 catalogs under f'], L(`逃逸 ${esc}，捕获 ${16 - esc}`, `${esc} escape, ${16 - esc} captured`)];
    } else if (S.scene === 'repair') {
      const R = repairOf(S.obs), synth = k >= 2, cls = synth ? R.synClasses : R.classes;
      big = S.obs === 'q' ? 'q = (A, A, B) · F = (s₁, s₂, s₂)' : 'q_const = ((), (), ()) · F = (s₁, s₂, s₂)';
      const cl = cls.map((g) => `{${g.map(sName).join(', ')}}`).join(' ');
      hud = [L(`当前读出的类 ${cl}`, `classes of the current readout ${cl}`),
        R.carries.length ? L(`进位见证 ${pairs(R.carries)}：同类，一步后读数不同`, `carry witness ${pairs(R.carries)}: one class, different readings one step later`)
          : L('没有进位见证：同类的状态一步后读数仍相同', 'no carry witness: states in one class still read the same one step later'),
        L(`合题的类 ${cl} · 进位见证 ${pairs(R.synCarries)}`, `classes of the synthesis ${cl} · carry witnesses ${pairs(R.synCarries)}`)][k];
      note = S.obs === 'q' ? (k < 2 ? L('s₀ 与 s₁ 同在纤维 A，可一步之后一个读 A、一个读 B：q 单独决定不了下一步。', 's₀ and s₁ share the fiber A, yet one step later one reads A and the other B: q alone cannot determine the next step.')
        : L('并入 q ∘ F 后进位对被拆开，F 在合题上有确定的下降律，再没有进位见证。', 'Once q ∘ F is joined the carry pair is split, F has a definite descent law on the synthesis, and no carry witness remains.'))
        : L('常值观察者从不进位，可它分不开 s₀ 与 s₂：目标 q 在这两个状态上不同，却不经它分解。', 'The constant observer never carries, yet it cannot separate s₀ from s₂: the target q differs there and does not factor through it.');
      aside = 'IsCarryWitness'; keyName = ['进位见证（当前读出）', 'carry witnesses (current readout)']; key = String((synth ? R.synCarries : R.carries).length); pill = key;
      keySub = L(` · 类 ${cls.length} 个`, ` · ${cls.length} class${cls.length === 1 ? '' : 'es'}`);
      a = [['q ∘ F', 'q ∘ F'], vec(R.qF)];
      b = [['合题 (q, q ∘ F)', 'synthesis (q, q ∘ F)'], R.syn.join(' ')];
      c = S.obs === 'q' ? [['合题上的下降律', 'descent law on the synthesis'], R.law.join(' · ')]
        : [['目标 q 分不开的对', 'pairs the target q separates'], `${pairs(R.blind)} ${L('：q_const 无法区分', ': q_const cannot tell them apart')}`];
    } else {
      const Wn = windowOf(k), next = windowOf(Math.min(3, k + 1)), stable = Wn.classes.length === next.classes.length;
      big = `W${SUB[k]} · ${Wn.W.map((w, i) => `${sName(i)} ${w}`).join(' · ')}`;
      hud = Wn.carries.length ? L(`ker W${SUB[k]} 有 ${Wn.classes.length} 块 · 进位见证 ${pairs(Wn.carries)}`, `ker W${SUB[k]} has ${Wn.classes.length} blocks · carry witnesses ${pairs(Wn.carries)}`)
        : L(`ker W${SUB[k]} 有 ${Wn.classes.length} 块 · 没有进位见证，ker W${SUB[k]} = ker W${SUB[k + 1]}`, `ker W${SUB[k]} has ${Wn.classes.length} blocks · no carry witness, ker W${SUB[k]} = ker W${SUB[k + 1]}`);
      note = Wn.carries.length ? L('同块的两个状态一步后落进不同的块：再并入一行读数，块就分开。', 'Two states in one block land in different blocks one step later: joining one more row of readings splits the block.')
        : L('每块都是单点，再并入读数也不再分开：核稳定、接口同余、有效下降同时成立。', 'Every block is a single state and further readings split nothing: kernel stability, interface congruence and effective descent hold together.');
      aside = 'finiteWindow q₀ F n'; keyName = ['ker W_n 的块数', 'blocks of ker W_n']; key = String(Wn.classes.length); pill = String(Wn.classes.length);
      keySub = stable ? L(' · 已稳定', ' · stable') : L(' · 下一阶还会细分', ' · the next order splits further');
      a = [['进位见证', 'carry witnesses'], pairs(Wn.carries)];
      b = [['块', 'blocks'], Wn.classes.map((g) => `{${g.map(sName).join(', ')}}`).join(' ')];
      c = [['严格修复次数', 'strict repairs'], L(`至 W${SUB[k]} 为 ${strictUpTo(k)} · 上界 |X| − |B₀| = 4 − 2 = 2`, `${strictUpTo(k)} up to W${SUB[k]} · bound |X| − |B₀| = 4 − 2 = 2`)];
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    ro('roKeyName', keyName); $('roKey').textContent = key; $('roKeySub').textContent = keySub;
    ro('roAName', a[0]); $('roA').textContent = a[1]; ro('roBName', b[0]); $('roB').textContent = b[1]; ro('roCName', c[0]); $('roC').textContent = c[1];
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = L(...SCENE_NAME[S.scene]);
    $('pillKeyName').textContent = L(...[['对角线', 'DIAGONAL'], ['进位', 'CARRY'], ['块数', 'BLOCKS']][['diagonal', 'repair', 'window'].indexOf(S.scene)]);
    $('pillKey').querySelector('strong').textContent = pill;
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail, scenes, controls ---------- */
  const RAIL = { diagonal: { max: 4, rate: 0.8 }, repair: { max: 2, rate: 0.55 }, window: { max: 3, rate: 0.55 } };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 4, rate: 0.8, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and S, never the clock itself)
    format: (t) => {
      const k = Math.floor(t + 1e-9);
      if (S.scene === 'repair') return `${L('步骤 ', 'STEP ')}${Math.min(2, k)} <small>/ 2</small>`;
      if (S.scene === 'window') return `n = ${Math.min(3, k)} <small>/ 3</small>`;
      return `${L('构造 ', 'BUILD ')}${Math.min(4, k)} <small>/ 4</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const r = RAIL[S.scene];
    clock.pause(); clock.rate = r.rate; clock.step = 1; clock.setMax(r.max, true); clock.set(t == null ? 0 : clamp(t, 0, r.max));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    fitClock(t);
  }
  function setCat(v) { S.cat = v; S.g = CATS[v].map((r) => r.slice()); catChips.set(v, true); paint(); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const twistChips = kit.chips($('twistChips'), 'twist', (v) => { leave(); S.twist = v; paint(); });
  const catChips = kit.chips($('catChips'), 'cat', (v) => { leave(); setCat(v); });
  const obsChips = kit.chips($('obsChips'), 'obs', (v) => { leave(); S.obs = v; paint(); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('diagonal'); }, 2: () => { leave(); setScene('repair'); }, 3: () => { leave(); setScene('window'); } });

  // direct manipulation: a click on a cell of the catalog flips g(a, b) and shows the whole construction for it
  $('cv').addEventListener('pointerdown', (ev) => {
    if (S.scene !== 'diagonal' || !geo.cells) return;
    const bb = $('cv').getBoundingClientRect(), px = ev.clientX - bb.left, py = ev.clientY - bb.top;
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
      const q = geo.cells[a][b];
      if (Math.abs(px - q.x) <= q.r && Math.abs(py - q.y) <= q.r) {
        leave(); S.g[a][b] = 1 - S.g[a][b]; S.cat = null; catChips.set(null, true); clock.pause(); clock.set(clock.max); paint(); return;
      }
    }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    escape: { scene: 'diagonal', twist: 'not', cat: 'rows', at: 0, play: true, still: 4 },
    land: { scene: 'diagonal', twist: 'id', cat: 'zero', at: 0, play: true, still: 4 },
    endomap: { scene: 'diagonal', twist: 'not', cat: 'endo', at: 0, play: true, still: 4 },
    carry: { scene: 'repair', obs: 'q', at: 0, play: true, still: 1 },
    synthesis: { scene: 'repair', obs: 'q', at: 1, play: true, still: 2 },
    blind: { scene: 'repair', obs: 'const', at: 0, play: true, still: 2 },
    window: { scene: 'window', at: 0, play: true, still: 3 }
  };
  const NOTES = {
    escape: ['目录 g(0) = (0, 0)、g(1) = (1, 1)，主对角线 (0, 1)。用 ¬ 扭转得 d = (1, 0)：它与第 0 行在 b = 0 处不同，与第 1 行在 b = 1 处不同，不是任何一行。', 'The catalog g(0) = (0, 0), g(1) = (1, 1) has the main diagonal (0, 1). Twisting it by ¬ gives d = (1, 0): it differs from row 0 at b = 0 and from row 1 at b = 1, so it is no row.'],
    land: ['常零目录与恒等扭转：d = (0, 0) 正是第 0 行（也是第 1 行），着陆处 f(g(0, 0)) = g(0, 0) = 0 是不动点。16 张目录里有 12 张在 id 下捕获对角线。', 'The all-zero catalog with the identity twist: d = (0, 0) is row 0 (and row 1), and where it lands f(g(0, 0)) = g(0, 0) = 0 is a fixed point. Under id, 12 of the 16 catalogs capture the diagonal.'],
    endomap: ['以 Bool 自身为索引的目录只有两行，这里取 f₀₀ 与 f₀₁。对角取反得 q_diag = (1, 0) = f₁₀，在目录之外；Bool → Bool 共 4 个函数，两行总列不全。', 'A catalog indexed by Bool itself has two rows, here f₀₀ and f₀₁. Negating the diagonal gives q_diag = (1, 0) = f₁₀, outside the catalog; there are 4 functions Bool → Bool and two rows never list them all.'],
    carry: ['正题 q = (A, A, B)。s₀ 与 s₁ 同在纤维 A，一步后 q(F(s₀)) = A、q(F(s₁)) = B：(s₀, s₁) 是进位见证，q ∘ F 不经 q 分解。', 'The thesis q = (A, A, B). s₀ and s₁ share the fiber A, and one step later q(F(s₀)) = A while q(F(s₁)) = B: (s₀, s₁) is a carry witness, and q ∘ F does not factor through q.'],
    synthesis: ['合题 (q, q ∘ F) 读作 (A, A)、(A, B)、(B, B)：进位对被拆开，类从 2 个变 3 个，F 的下降律 (A, A) → (A, B) → (B, B) → (B, B) 是确定的。', 'The synthesis (q, q ∘ F) reads (A, A), (A, B), (B, B): the carry pair is split, the classes go from 2 to 3, and F has the definite descent law (A, A) → (A, B) → (B, B) → (B, B).'],
    blind: ['常值观察者把三个状态放在一类：一步后读数仍全同，没有进位见证，可目标 q 区分的 (s₀, s₂) 与 (s₁, s₂) 它一对也分不开。', 'The constant observer puts all three states in one class: one step later they still read the same and there is no carry witness, yet it cannot separate (s₀, s₂) or (s₁, s₂), which the target q separates.'],
    window: ['q₀ = (0, 0, 0, 1)。W₀ 有 2 块，进位见证 (s₀, s₂)、(s₁, s₂)；W₁ 有 3 块，进位见证 (s₀, s₁)；W₂ 有 4 块，ker W₂ = ker W₃。严格修复 2 次 = |X| − |B₀|。', 'q₀ = (0, 0, 0, 1). W₀ has 2 blocks with carry witnesses (s₀, s₂) and (s₁, s₂); W₁ has 3 blocks with the carry witness (s₀, s₁); W₂ has 4 blocks and ker W₂ = ker W₃. Two strict repairs = |X| − |B₀|.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed explanations above.
  const FIGURE_NOTES = {
    escape: ['¬ 扭转的对角线 (1, 0) 不是任何一行。', 'The ¬-twisted diagonal (1, 0) is no row.'],
    land: ['恒等扭转：d 着陆在第 0 行，对角格是不动点。', 'The identity twist: d lands on row 0, its diagonal cell a fixed point.'],
    endomap: ['两行列不全 4 个自映射：q_diag = f₁₀ 逃逸。', 'Two rows cannot list four endomaps: q_diag = f₁₀ escapes.'],
    carry: ['s₀、s₁ 同类，一步后读数不同。', 's₀ and s₁ share a class but read differently one step later.'],
    synthesis: ['合题拆开进位对，下降律确定。', 'The synthesis splits the carry pair; the descent law is definite.'],
    blind: ['常值观察者：无进位，也分不开任何一对。', 'A constant observer: no carry, and no pair separated.'],
    window: ['块数 2 → 3 → 4 → 4：两次严格修复后稳定。', 'Blocks 2 → 3 → 4 → 4: stable after two strict repairs.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.twist) { S.twist = p.twist; twistChips.set(p.twist, true); }
    if (p.cat) { S.cat = p.cat; S.g = CATS[p.cat].map((r) => r.slice()); catChips.set(p.cat, true); }
    if (p.obs) { S.obs = p.obs; obsChips.set(p.obs, true); }
    setScene(p.scene, p.at);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (TRV.still || (booting && !TRV.embed)) { if (p.still != null) clock.set(p.still); return; }
    if (!p.play) return;
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换扭转或目录、点矩阵格子、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, twists or catalogs, click the cells of the matrix, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const bb = $('cv').getBoundingClientRect(); return [bb.left + x, bb.top + y]; };
  window.DR_DEBUG = {
    get state() {
      const k = level(), D = diagonal(S.g, S.twist), R = repairOf(S.obs), Wn = windowOf(Math.min(3, k));
      return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, step: k, twist: S.twist, cat: S.cat,
        g: S.g.map((r) => r.slice()), diag: D.diag, d: D.d, rowsEq: D.rowsEq, escaped: D.escaped, escCount: allCats(S.twist).filter((r) => r[1]).length,
        obs: S.obs, carries: k >= 2 ? R.synCarries : R.carries, classes: (k >= 2 ? R.synClasses : R.classes), syn: R.syn,
        window: { W: Wn.W, classes: Wn.classes, carries: Wn.carries, strict: strictUpTo(Math.min(3, k)) } };
    },
    /** The page's verdicts for all 16 catalogs under a twist: [number, escaped, rows equal to d]. */
    catalogs: (tw) => allCats(tw),
    repairOf: (obs) => { const R = repairOf(obs); return { q: R.q, qF: R.qF, syn: R.syn, classes: R.classes, carries: R.carries, synClasses: R.synClasses, synCarries: R.synCarries, law: R.law, blind: R.blind }; },
    windowOf: (n) => windowOf(n),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    point: { cell: (a, b) => (geo.cells ? at(geo.cells[a][b].x, geo.cells[a][b].y) : null) }
  };
  /** Cover: the catalog with an all-0 and an all-1 row, its diagonal and the ¬-twisted row that matches no row. */
  window.TRV_THUMB = () => { S.twist = 'not'; S.g = CATS.rows.map((r) => r.slice()); setScene('diagonal', 4); paint.now(); };
  cards.pick(cards.initial('escape'));   // a chapter may cite another card: ::: {.viz src="diagonal-repair" preset="window"}
  booting = false;
  paint();
})();
