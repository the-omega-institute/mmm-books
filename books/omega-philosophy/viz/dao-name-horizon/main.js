/* DAO//HORIZON · 道名视界: four states s₁ … s₄ in three scenes on one rail.
     horizon  the name P = {s₁} in a horizon U that grows from {s₁} to X (rail = |U| − 1): the remainder U \ P is the
              relative negation, empty when U = P, and each step adds exactly the newly admitted state
     readout  f = (this, mix, mix, that); the rail runs through the 16 subsets A of X (bit i ↔ s_{i+1}); the page
              compares f(Aᶜ) with (f(A))ᶜ and marks A saturated when A = f⁻¹(f(A))
     define   q = (0, 0, 0, 1) with the definitions d₁ = (0, 1, 1, 1), d₂ = (1, 0, 0, 0) joined one at a time (rail =
              definitions joined); pairs in one class of the extended readout with different targets are the residual
   Every set is enumerated. Colours: cyan for P, A and the classes of a readout; magenta for the negation, Aᶜ and the
   residual; violet for the newly admitted region; amber only for the current position in the strip.
   Read-only probe for the browser suite: DN_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const NAMES = ['s₁', 's₂', 's₃', 's₄'];
  const set = (idx) => `{${idx.map((i) => NAMES[i]).join(', ')}}`;
  const empty = '∅';
  const setOr = (idx) => (idx.length ? set(idx) : empty);

  /* ---------- the finite models ---------- */
  const LABELS = ['this', 'mix', 'that'], F = [0, 1, 1, 2];
  const Q = [0, 0, 0, 1], DEFS = [[0, 1, 1, 1], [1, 0, 0, 0]], TARGETS = { vis: [0, 1, 1, 2], esc: [0, 1, 2, 3] };
  const horizonAt = (k) => [0, 1, 2, 3].slice(0, Math.min(4, k + 1));
  const members = (mask) => [0, 1, 2, 3].filter((i) => (mask >> i) & 1);
  function images(mask) {
    const A = members(mask), Ac = [0, 1, 2, 3].filter((i) => !A.includes(i));
    const fA = [...new Set(A.map((i) => F[i]))].sort(), fAc = [...new Set(Ac.map((i) => F[i]))].sort();
    const compl = [0, 1, 2].filter((b) => !fA.includes(b)), sat = [0, 1, 2, 3].filter((i) => fA.includes(F[i]));
    const saturated = sat.length === A.length;
    return { A, Ac, fA, fAc, compl, sat, saturated, equal: fAc.join() === compl.join() };
  }
  const extKey = (n, i) => [Q[i], ...DEFS.slice(0, n).map((d) => d[i])].join('');
  function residual(n, target) {
    const T = TARGETS[target], out = [];
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (x !== y && extKey(n, x) === extKey(n, y) && T[x] !== T[y]) out.push([x, y]);
    return out;
  }
  function classes(n) {
    const out = [];
    for (let i = 0; i < 4; i++) { const c = out.find((g) => extKey(n, g[0]) === extKey(n, i)); if (c) c.push(i); else out.push([i]); }
    return out;
  }

  /* ---------- state ---------- */
  const S = { scene: 'horizon', base: null, target: 'vis' };
  const step = () => Math.floor(clock.t + 1e-9);
  const frac = () => (clock.t >= clock.max - 1e-9 ? 0 : clock.t - step());
  const level = () => Math.min(S.scene === 'readout' ? 15 : S.scene === 'define' ? 2 : 3, step());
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
  function box(ctx, x0, y0, x1, y1, r, col, o) {
    o = o || {};
    const x = Math.min(x0, x1), y = Math.min(y0, y1), w = Math.abs(x1 - x0), h = Math.abs(y1 - y0); r = Math.min(r, w / 2, h / 2);
    ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (o.fill) { ctx.fillStyle = TRV.alpha(col, o.fill); ctx.fill(); }
    if (o.width !== 0) { if (o.dash) ctx.setLineDash(o.dash); if (o.glow) { ctx.shadowColor = col; ctx.shadowBlur = o.glow; } ctx.strokeStyle = col; ctx.lineWidth = o.width || 1.5; ctx.stroke(); }
    ctx.restore();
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
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = o.width || 1.6; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); }
    ctx.restore();
  }
  const rowX = (bx, left) => { const w = bx.w - left, st = Math.min(w / 4, bx.h * 0.42); return [0, 1, 2, 3].map((i) => bx.x + left + w / 2 + (i - 1.5) * st); };

  /* ---------- scene: horizon ---------- */
  function drawHorizon(ctx, bx, thumb) {
    const k = level(), f = frac(), xs = rowX(bx, 0), st = xs[1] - xs[0], y = bx.y + bx.h * (thumb ? 0.5 : 0.36);
    const rn = thumb ? st * 0.15 : clamp(st * 0.17, 9, 26), lw = thumb ? 4 : 1.6, fs = clamp(rn * 0.7, 9.5, 14);
    const padX = rn + clamp(st * 0.3, 10, 34), padU = rn + clamp(st * 0.18, 7, 20), padP = rn + 5;
    // X, the horizon U (its right edge slides toward the next state while it is being admitted), P and U \ P
    box(ctx, xs[0] - padX, y - padX, xs[3] + padX, y + padX, padX * 0.5, P.faint, { dash: [5, 5], width: lw * 0.8 });
    if (!thumb) text(ctx, 'X', xs[0] - padX + 2, y - padX - 10, P.dim, { size: fs + 1, weight: 600 });
    const n = horizonAt(k).length, right = xs[n - 1] + (n < 4 ? (xs[n] - xs[n - 1]) * f : 0);
    if (S.base != null && clock.t > S.base + 1e-9) {
      const nb = horizonAt(S.base).length;
      box(ctx, xs[0] - padU + 5, y - padU + 5, xs[nb - 1] + padU - 5, y + padU - 5, padU * 0.45, P.ink, { dash: [3, 4], width: lw * 0.8, alpha: 0.7 });
      for (let i = nb; i < 4; i++) if (xs[i] <= right + 1) disc(ctx, xs[i], y, rn + 7, TRV.alpha(P.violet, 0.18), P.violet, { width: lw + 0.6, glow: 10 });
    } else if (f > 0 && n < 4) disc(ctx, xs[n], y, rn + 7, TRV.alpha(P.violet, 0.12 * f + 0.04), P.violet, { width: lw, alpha: 0.4 + 0.6 * f });
    box(ctx, xs[0] - padU, y - padU, right + padU, y + padU, padU * 0.55, P.ink, { width: lw + 0.4, glow: 6 });
    if (!thumb) text(ctx, 'U', right + padU, y - padU - 10, P.ink, { size: fs + 1, weight: 700, align: 'right' });
    if (right > xs[0] + 4) box(ctx, xs[1] - padP, y - padP, right + padP, y + padP, padP * 0.6, P.magenta, { fill: 0.14, width: lw, alpha: Math.min(1, (right - xs[0]) / st) });
    box(ctx, xs[0] - padP, y - padP, xs[0] + padP, y + padP, padP * 0.6, P.cyan, { fill: 0.2, width: lw + 0.4, glow: 10 });
    xs.forEach((x, i) => {
      const inU = x <= right + 1;
      disc(ctx, x, y, rn, P.stage, inU ? P.ink : P.dim, { width: lw, alpha: inU ? 1 : 0.6 });
      if (!thumb) text(ctx, NAMES[i], x, y + 0.5, inU ? P.ink : P.dim, { align: 'center', size: fs, weight: 600 });
    });
    if (!thumb) {
      const ly = y + padX + 16;
      text(ctx, 'P', xs[0], ly, P.cyan, { align: 'center', size: fs + 1, weight: 700 });
      if (right > xs[0] + 4) text(ctx, 'U \\ P', (xs[1] + Math.max(xs[1], right)) / 2, ly, P.magenta, { align: 'center', size: fs + 1, weight: 700 });
      // the set equations of the frame: the negation, and once the horizon has grown past the card's old one, the increment
      const U = horizonAt(k), neg = U.filter((i) => i !== 0), eq = Math.min(bx.h * 0.2, 46), fe = clamp(st * 0.1, 11, 16);
      let ey = Math.min(bx.y + bx.h - eq * 0.6, ly + eq);
      text(ctx, `U \\ P = ${setOr(neg)}`, bx.x + bx.w / 2, ey, P.magenta, { align: 'center', size: fe, weight: 600 });
      if (S.base != null && clock.t > S.base + 1e-9) {
        const old = horizonAt(S.base).filter((i) => i !== 0), add = U.filter((i) => !horizonAt(S.base).includes(i));
        ey += fe * 1.9;
        const l1 = `(U_new \\ P) \\ (U_old \\ P) = ${setOr(neg.filter((i) => !old.includes(i)))}`, l2 = `U_new \\ U_old = ${setOr(add)}`;
        ctx.font = `600 ${fe}px ${TRV.fonts.data}`;
        if (ctx.measureText(`${l1} = ${l2}`).width <= bx.w - 8) text(ctx, `${l1} = ${l2}`, bx.x + bx.w / 2, ey, P.violet, { align: 'center', size: fe, weight: 600 });
        else { text(ctx, `${l1} =`, bx.x + bx.w / 2, ey, P.violet, { align: 'center', size: fe, weight: 600 }); text(ctx, l2, bx.x + bx.w / 2, ey + fe * 1.5, P.violet, { align: 'center', size: fe, weight: 600 }); }
      }
    }
    geo.nodes = xs.map((x) => ({ x, y, r: rn + 4 }));
  }

  /* ---------- scene: readout ---------- */
  function drawReadout(ctx, bx, thumb) {
    const I = images(level()), xs = rowX(bx, 0), st = xs[1] - xs[0], y1 = bx.y + bx.h * 0.22, y2 = bx.y + bx.h * 0.78;
    const rn = thumb ? st * 0.15 : clamp(st * 0.17, 9, 22), lw = thumb ? 4 : 1.6, fs = clamp(rn * 0.8, 9.5, 13);
    const lx = [xs[0], (xs[1] + xs[2]) / 2, xs[3]], lr = thumb ? st * 0.2 : clamp(st * 0.24, 16, 34);
    // the fibers of f as boxes over the states
    [[0], [1, 2], [3]].forEach((g) => box(ctx, xs[g[0]] - rn - 7, y1 - rn - 7, xs[g[g.length - 1]] + rn + 7, y1 + rn + 7, rn + 7, P.dim, { width: lw * 0.8, alpha: 0.7 }));
    // the arrows of f
    for (let i = 0; i < 4; i++) {
      const inA = I.A.includes(i);
      seg(ctx, xs[i], y1 + rn + 3, lx[F[i]], y2 - lr * 0.62, inA ? P.cyan : P.magenta, lw, { alpha: 0.75 });
    }
    // the labels: cyan ring when in f(A), magenta ring when in f(Aᶜ), both when they collide
    for (let b = 0; b < 3; b++) {
      const inF = I.fA.includes(b), inC = I.fAc.includes(b), w = lr * 1.25, h = lr * 0.62;
      box(ctx, lx[b] - w, y2 - h, lx[b] + w, y2 + h, h, P.stage, { fill: 1, width: 0 });
      if (inC) box(ctx, lx[b] - w - (inF ? 5 : 0), y2 - h - (inF ? 5 : 0), lx[b] + w + (inF ? 5 : 0), y2 + h + (inF ? 5 : 0), h + (inF ? 5 : 0), P.magenta, { width: lw + 0.6, glow: inF ? 12 : 4 });
      if (inF) box(ctx, lx[b] - w, y2 - h, lx[b] + w, y2 + h, h, P.cyan, { width: lw + 0.6, glow: 4 });
      if (!thumb) text(ctx, LABELS[b], lx[b], y2 + 0.5, P.ink, { align: 'center', size: fs, weight: 600 });
    }
    // the states: filled cyan in A, magenta ring in Aᶜ; a dashed cyan ring where saturation would pull a state in
    xs.forEach((x, i) => {
      const inA = I.A.includes(i);
      disc(ctx, x, y1, rn, inA ? TRV.alpha(P.cyan, 0.85) : P.stage, inA ? P.cyan : P.magenta, { width: lw + 0.4, glow: inA ? 8 : 0 });
      if (!inA && I.sat.includes(i)) disc(ctx, x, y1, rn + 5, null, P.cyan, { width: lw, dash: [3, 3] });
      if (!thumb) text(ctx, NAMES[i], x, y1 + 0.5, inA ? P.stage : P.ink, { align: 'center', size: fs, weight: 700 });
    });
    if (!thumb) text(ctx, 'f', bx.x + 4, (y1 + y2) / 2, P.dim, { size: fs + 2, weight: 600, face: 'display' });
    geo.nodes = xs.map((x) => ({ x, y: y1, r: rn + 4 }));
  }

  /* ---------- scene: define ---------- */
  function drawDefine(ctx, bx, thumb) {
    const n = level(), f = frac(), T = TARGETS[S.target], left = thumb ? 0 : clamp(bx.w * 0.1, 34, 60), xs = rowX(bx, left), st = xs[1] - xs[0];
    const rows = [['q', Q], ['d₁', DEFS[0]], ['d₂', DEFS[1]], ['T', T]];
    const top = bx.y + bx.h * 0.2, rowH = Math.min(bx.h * 0.15, st * 0.55), rn = clamp(Math.min(st * 0.16, rowH * 0.42), 9, 20) * (thumb ? 1.15 : 1);
    const lw = thumb ? 2.6 : 1.6, fs = clamp(rowH * 0.36, 10, 14);
    // the classes of the extended readout (q joined with the first n definitions), the next one fading in
    for (const g of classes(n)) box(ctx, xs[g[0]] - rn - 8, top - rn - 8, xs[g[g.length - 1]] + rn + 8, top + rn + 8, rn + 8, P.cyan, { fill: 0.08, width: lw, glow: 6 });
    if (f > 0) for (const g of classes(n + 1)) box(ctx, xs[g[0]] - rn - 3, top - rn - 3, xs[g[g.length - 1]] + rn + 3, top + rn + 3, rn + 3, P.cyan, { width: lw * 0.8, dash: [4, 4], alpha: f });
    // the residual: same class, different target
    for (const [x, y] of residual(n, S.target)) {
      if (x > y) continue;
      const mx = (xs[x] + xs[y]) / 2, h = Math.min(rowH * 0.9, 12 + (xs[y] - xs[x]) * 0.18);
      ctx.save(); ctx.strokeStyle = P.magenta; ctx.lineWidth = lw + 0.6; ctx.shadowColor = P.magenta; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.moveTo(xs[x], top - rn - 10); ctx.quadraticCurveTo(mx, top - rn - 10 - h * 2, xs[y], top - rn - 10); ctx.stroke(); ctx.restore();
    }
    xs.forEach((x, i) => {
      disc(ctx, x, top, rn, P.stage, P.ink, { width: lw });
      if (!thumb) text(ctx, NAMES[i], x, top + 0.5, P.ink, { align: 'center', size: fs - 1, weight: 600 });
    });
    // the table: rows q, d₁, d₂ (bright once joined) and the target
    rows.forEach(([name, vals], r) => {
      const y = top + rn + 14 + (r + 0.5) * rowH, joined = r === 0 || r === 3 || r <= n, entering = r === n + 1 && f > 0 && r < 3;
      const col = r === 3 ? P.ink : joined ? P.cyan : P.dim, a = joined ? 1 : entering ? 0.45 + 0.55 * f : 0.45;
      if (r === 3) seg(ctx, xs[0] - st * 0.4, y - rowH / 2, xs[3] + st * 0.4, y - rowH / 2, P.faint, 1);
      if (!thumb) text(ctx, name, xs[0] - st * 0.5 - 6, y, col, { align: 'right', size: fs, weight: 600, alpha: a });
      const hit = r === 3 ? new Set(residual(n, S.target).flat()) : null;
      vals.forEach((v, i) => {
        const c = hit && hit.has(i) ? P.magenta : col;
        if (thumb) { box(ctx, xs[i] - rowH * 0.32, y - rowH * 0.32, xs[i] + rowH * 0.32, y + rowH * 0.32, 4, col, { fill: 0.12 + 0.18 * v, width: lw * 0.6, alpha: a }); return; }
        text(ctx, String(v), xs[i], y, c, { align: 'center', size: fs + 1, weight: hit && hit.has(i) ? 700 : 600, alpha: a });
      });
    });
    geo.nodes = xs.map((x) => ({ x, y: top, r: rn + 4 }));
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: the mixed fiber, cut by A, colliding under f
      drawReadout(ctx, { x: W * 0.08, y: H * 0.1, w: W * 0.84, h: H * 0.8 }, true);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(90, H - top - bottom) };
    if (S.scene === 'horizon') drawHorizon(ctx, bx, false);
    else if (S.scene === 'readout') drawReadout(ctx, bx, false);
    else drawDefine(ctx, bx, false);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'horizon') {
      const g = kit.plot(cv, { x: [0, 3], y: [0, 4.6], pad: [30, 12, 10, 22] }), u = [], ng = [];
      for (let k = 0; k <= 3; k++) { u.push([k, k + 1]); ng.push([k, k]); }
      g.axes({ yTicks: [0, 1, 2, 3, 4], xTicks: [[0, '{s₁}'], [1, '+s₂'], [2, '+s₃'], [3, '+s₄']] });
      g.line(u, P.ink, { width: 2 }); g.line(ng, P.magenta, { width: 2 }); u.forEach(([k, v]) => g.dot(k, v, P.ink, 3.5)); ng.forEach(([k, v]) => g.dot(k, v, P.magenta, 3.5));
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      g.legend([[P.ink, '|U|'], [P.magenta, '|U \\ P|']], { right: false });
      $('plotTitle').textContent = L('视域每扩一格，相对否定多一格', 'Each state the horizon admits joins the negation');
      $('plotMeta').textContent = `|U \\ P| = |U| − 1`;
    } else if (S.scene === 'readout') {
      const g = kit.plot(cv, { x: [-0.5, 15.5], y: [0, 1.25], pad: [30, 12, 10, 22] }), m = level();
      g.axes({ yTicks: [], xTicks: [[0, '0'], [3, '3'], [7, '7'], [15, '15']], xLabel: L('子集编号', 'subset number') });
      let n = 0;
      for (let k = 0; k < 16; k++) { const sat = images(k).saturated; if (sat && k <= m) n++; g.rect(k - 0.36, 0, k + 0.36, sat ? 1 : 0.35, sat ? P.cyan : P.dim, { alpha: k <= m ? 0.85 : 0.25 }); }
      g.vline(m, P.amber, { alpha: 0.9 });
      $('plotTitle').textContent = L('16 个子集：高柱是纤维饱和的', '16 subsets: tall bars are saturated');
      $('plotMeta').textContent = L(`饱和 ${n} / ${m + 1}`, `saturated ${n} / ${m + 1}`);
    } else {
      const g = kit.plot(cv, { x: [0, 2], y: [0, 7], pad: [30, 12, 10, 22] }), v = [], e = [];
      for (let k = 0; k <= 2; k++) { v.push([k, residual(k, 'vis').length]); e.push([k, residual(k, 'esc').length]); }
      g.axes({ yTicks: [0, 2, 4, 6], xTicks: [[0, 'q'], [1, '+d₁'], [2, '+d₂']] });
      g.line(v, P.cyan, { width: S.target === 'vis' ? 2.4 : 1.2 }); g.line(e, P.magenta, { width: S.target === 'esc' ? 2.4 : 1.2 });
      v.forEach(([k, y]) => g.dot(k, y, P.cyan, 3.5)); e.forEach(([k, y]) => g.dot(k, y, P.magenta, 3.5));
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      g.legend([[P.cyan, 'T_vis'], [P.magenta, 'T_esc']]);
      $('plotTitle').textContent = L('余量中的有序对个数', 'Ordered pairs in the residual');
      $('plotMeta').textContent = `T_vis ${v.map((p) => p[1]).join(' → ')} · T_esc ${e.map((p) => p[1]).join(' → ')}`;
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    horizon: [['cy box', '名 P', 'the name P'], ['mg box', '相对否定 U \\ P', 'relative negation U \\ P'], ['vi', '新纳入的区域', 'newly admitted region'], ['ik', '视域 U', 'horizon U']],
    readout: [['cy', 'A 与 f(A)', 'A and f(A)'], ['mg', 'Aᶜ 与 f(Aᶜ)', 'Aᶜ and f(Aᶜ)'], ['dm', 'f 的纤维', 'fibers of f']],
    define: [['cy box', '扩张读出的类', 'classes of the extended readout'], ['mg', '盲核余量', 'blind residual'], ['dm', '尚未并入的定义', 'definitions not yet joined']]
  };
  const SCENE_NAME = { horizon: ['视域', 'HORIZON'], readout: ['读出', 'READOUT'], define: ['定义', 'DEFINE'] };
  const lbl = (bs) => (bs.length ? `{${bs.map((b) => LABELS[b]).join(', ')}}` : empty);
  const ro = (id, pair) => { const s = L(...pair); if ($(id)._s !== s) { $(id).textContent = s; $(id)._s = s; } };
  function drawText() {
    let big, hud, note, aside, keyName, key, keySub = '', a, b, c, pill;
    const k = level();
    if (S.scene === 'horizon') {
      const U = horizonAt(k), neg = U.filter((i) => i !== 0), proper = neg.length > 0;
      big = `U = ${set(U)}`;
      hud = L(`P = {s₁} · U \\ P = ${setOr(neg)} · ${proper ? 'P 是 U 的真部分' : 'P = U，没有余量'}`, `P = {s₁} · U \\ P = ${setOr(neg)} · ${proper ? 'P is a proper part of U' : 'P = U, no remainder'}`);
      note = proper ? L('相对否定就是视域里名没有占到的那块余量；它非空，名就是视域的真部分。', 'The relative negation is the part of the horizon the name does not cover; while it is nonempty, the name is a proper part of the horizon.')
        : L('名占满了视域：U \\ U = ∅，没有任何余量留给“非”。', 'The name fills the horizon: U \\ U = ∅, and nothing is left for "not".');
      aside = 'U \\ P'; keyName = ['相对否定 U \\ P', 'relative negation U \\ P']; key = setOr(neg); pill = String(neg.length);
      keySub = L(` · ${neg.length} 个状态`, ` · ${neg.length} state${neg.length === 1 ? '' : 's'}`);
      a = [['真部分？', 'proper part?'], proper ? `P ⊂ U <span class="nummark">✓</span>` : `P = U <span class="nummark">${L('余量为空', 'empty remainder')}</span>`];
      b = [['视域 U', 'horizon U'], `${set(U)} <small>|U| = ${U.length}</small>`];
      if (S.base != null && clock.t > S.base + 1e-9) {
        const Uo = horizonAt(S.base), no = Uo.filter((i) => i !== 0), added = U.filter((i) => !Uo.includes(i)), diff = neg.filter((i) => !no.includes(i));
        const ok = diff.join() === added.join() && neg.join() === [...no, ...added].join();
        c = [['新否定 \\ 旧否定 = U_new \\ U_old', 'new negation \\ old = U_new \\ U_old'], `${setOr(diff)} = ${setOr(added)} <span class="nummark">${ok ? '✓' : '✗'}</span>`];
      } else c = [['名 P', 'the name P'], L('{s₁}，始终不变', '{s₁}, never changed')];
    } else if (S.scene === 'readout') {
      const I = images(k);
      let satN = 0; for (let m = 0; m <= k; m++) if (images(m).saturated) satN++;
      big = `A = ${setOr(I.A)}`;
      hud = I.equal ? `f(Aᶜ) = ${lbl(I.fAc)} = (f(A))ᶜ` : `f(Aᶜ) = ${lbl(I.fAc)} ≠ ${lbl(I.compl)} = (f(A))ᶜ`;
      hud += L(I.saturated ? ' · 饱和' : ' · 不饱和', I.saturated ? ' · saturated' : ' · not saturated');
      note = I.saturated ? L('A 由整根纤维组成，补的像正好是像的补。', 'A is made of whole fibers, so the image of the complement is the complement of the image.')
        : L('A 只取了混合纤维的一半：同一个标签既是 A 的像又是 Aᶜ 的像，补的像比像的补多。', 'A takes only part of a fiber: one label is an image of both A and Aᶜ, so the image of the complement is larger than the complement of the image.');
      aside = 'f : X → B'; keyName = ['f(Aᶜ) = (f(A))ᶜ ？', 'f(Aᶜ) = (f(A))ᶜ ?'];
      key = I.equal ? `${L('是', 'yes')} <span class="nummark">✓</span>` : `${L('否', 'no')} <span class="nummark">✗</span>`; pill = I.equal ? '=' : '≠';
      keySub = L(I.saturated ? ' · A = f⁻¹(f(A))' : ` · f⁻¹(f(A)) = ${set(I.sat)}`, I.saturated ? ' · A = f⁻¹(f(A))' : ` · f⁻¹(f(A)) = ${set(I.sat)}`);
      a = [['f(A) 与 f(Aᶜ)', 'f(A) and f(Aᶜ)'], `<span class="c-cy">${lbl(I.fA)}</span> · <span class="c-mg">${lbl(I.fAc)}</span>`];
      const both = I.fA.filter((x) => I.fAc.includes(x));
      b = [['相撞的标签 f(A) ∩ f(Aᶜ)', 'colliding labels f(A) ∩ f(Aᶜ)'], lbl(both)];
      c = [['至此的饱和子集', 'saturated subsets so far'], L(`${satN} / ${k + 1}（16 个中共 8 个 = 2³）`, `${satN} / ${k + 1} (8 = 2³ of all 16)`)];
    } else {
      const res = residual(k, S.target), cls = classes(k), rec = res.length === 0, T = TARGETS[S.target];
      big = `${S.target === 'vis' ? 'T_vis' : 'T_esc'} = (${T.join(', ')}) · ${k === 0 ? 'q' : k === 1 ? '(q, d₁)' : '(q, d₁, d₂)'}`;
      const pairs = res.filter(([x, y]) => x < y).map(([x, y]) => `(${NAMES[x]}, ${NAMES[y]})`).join(' ');
      hud = rec ? L(`余量为空：目标可由 ${k === 0 ? 'q' : k === 1 ? '(q, d₁)' : '(q, d₁, d₂)'} 恢复`, `empty residual: the target is recovered from ${k === 0 ? 'q' : k === 1 ? '(q, d₁)' : '(q, d₁, d₂)'}`)
        : L(`余量 ${res.length} 对：${pairs} 及其反向`, `residual of ${res.length} pairs: ${pairs} and reverse`);
      note = rec ? L('同一类里的状态目标都相同，目标经扩张读出分解。', 'Every class holds one target value, so the target factors through the extended readout.')
        : S.target === 'esc' && k === 2 ? L('s₂ 与 s₃ 在 q、d₁、d₂ 下读出都是 (0, 1, 0)，目标却不同：定义库里没有任何组合能把它们分开。', 's₂ and s₃ read (0, 1, 0) under q, d₁ and d₂ but have different targets: no combination from the package can separate them.')
          : L('品红弧连接同一类中目标不同的状态；再并入一条定义看看能否拆开。', 'Magenta arcs join states of one class with different targets; join another definition and see whether it splits them.');
      aside = 'blindResidual'; keyName = ['盲核余量（有序对）', 'blind residual (ordered pairs)']; key = String(res.length); pill = String(res.length);
      keySub = rec ? L(' · 可恢复', ' · recoverable') : L(' · 不可恢复', ' · not recoverable');
      a = [['扩张读出的类', 'classes of the extended readout'], cls.map((g) => set(g)).join(' ')];
      b = [['q 的缺陷对（只用 q）', 'defect pairs of q (q alone)'], String(residual(0, S.target).length)];
      const full = residual(2, S.target).length;
      c = [['整个定义库 Γ = {d₁, d₂} 的余量', 'residual of the whole package Γ = {d₁, d₂}'], full ? L(`${full} 对：任何有限挑选都恢复不了`, `${full} pairs: no finite selection recovers it`) : L('空：目标可恢复', 'empty: the target is recoverable')];
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    ro('roKeyName', keyName); $('roKey').innerHTML = key; $('roKeySub').textContent = keySub;
    ro('roAName', a[0]); $('roA').innerHTML = a[1]; ro('roBName', b[0]); $('roB').innerHTML = b[1]; ro('roCName', c[0]); $('roC').innerHTML = c[1];
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = L(...SCENE_NAME[S.scene]);
    $('pillKeyName').textContent = L(...[['余量', 'REMAINDER'], ['补的像', 'IMAGE'], ['盲核', 'BLIND']][['horizon', 'readout', 'define'].indexOf(S.scene)]);
    $('pillKey').querySelector('strong').textContent = pill;
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail, scenes, controls ---------- */
  const RAIL = { horizon: { max: 3, rate: 0.6 }, readout: { max: 15, rate: 2.2 }, define: { max: 2, rate: 0.55 } };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 3, rate: 0.6, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and S, never the clock itself)
    format: (t) => {
      const k = Math.floor(t + 1e-9);
      if (S.scene === 'readout') return `A #${Math.min(15, k)} <small>/ 15</small>`;
      if (S.scene === 'define') return `${L('定义 ', 'DEFS ')}${Math.min(2, k)} <small>/ 2</small>`;
      return `|U| = ${Math.min(4, k + 1)} <small>/ 4</small>`;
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
  function setTarget(v) { S.target = v; targetChips.set(v, true); paint(); }
  const leave = () => { cards.mark(null); S.base = null; };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const targetChips = kit.chips($('targetChips'), 'target', (v) => { leave(); setTarget(v); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('horizon'); }, 2: () => { leave(); setScene('readout'); }, 3: () => { leave(); setScene('define'); } });

  // direct manipulation: in the readout scene a click on a state puts it in A or takes it out (the rail follows)
  $('cv').addEventListener('pointerdown', (ev) => {
    const b = $('cv').getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    const i = (geo.nodes || []).findIndex((q) => Math.hypot(q.x - px, q.y - py) <= q.r);
    if (i < 0) return;
    if (S.scene === 'readout') { leave(); clock.pause(); clock.set(level() ^ (1 << i)); }
    else if (S.scene === 'horizon') { leave(); clock.pause(); clock.set(i); }   // a click on s_k makes U = {s₁ … s_k}
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    whole: { scene: 'horizon', at: 0 },
    name: { scene: 'horizon', at: 2 },
    expand: { scene: 'horizon', at: 2, base: 2, play: true, still: 3 },
    saturated: { scene: 'readout', at: 7 },
    mixed: { scene: 'readout', at: 3 },
    events: { scene: 'readout', at: 0, play: true, still: 15 },
    recover: { scene: 'define', target: 'vis', at: 0, play: true, still: 1 },
    escape: { scene: 'define', target: 'esc', at: 0, play: true, still: 2 }
  };
  const NOTES = {
    whole: ['视域缩到 U = {s₁} = P：名占满了视域，U \\ P = ∅，没有余量，P 也就不是 U 的真部分。', 'Shrink the horizon to U = {s₁} = P: the name fills the horizon, U \\ P = ∅, nothing remains, and P is not a proper part of U.'],
    name: ['在旧视域 U = {s₁, s₂, s₃} 里命名 P = {s₁}：余量 U \\ P = {s₂, s₃} 非空，所以 P 是 U 的真部分；它的相对否定就是这块余量。', 'Name P = {s₁} in the old horizon U = {s₁, s₂, s₃}: the remainder U \\ P = {s₂, s₃} is nonempty, so P is a proper part of U, and its relative negation is that remainder.'],
    expand: ['P 一字未改，视域从 {s₁, s₂, s₃} 扩到 X：相对否定从 {s₂, s₃} 变成 {s₂, s₃, s₄}，多出来的恰好是新纳入的 {s₄}。', 'P is untouched while the horizon grows from {s₁, s₂, s₃} to X: the relative negation goes from {s₂, s₃} to {s₂, s₃, s₄}, and what it gains is exactly the newly admitted {s₄}.'],
    saturated: ['A = {s₁, s₂, s₃} 由整根纤维组成：f(Aᶜ) = f({s₄}) = {that} = (f(A))ᶜ。', 'A = {s₁, s₂, s₃} is made of whole fibers: f(Aᶜ) = f({s₄}) = {that} = (f(A))ᶜ.'],
    mixed: ['A = {s₁, s₂} 切开了混合纤维 {s₂, s₃}：f(A) = {this, mix} 与 f(Aᶜ) = {mix, that} 在 mix 上相撞，f(Aᶜ) ≠ {that} = (f(A))ᶜ。', 'A = {s₁, s₂} cuts the mixed fiber {s₂, s₃}: f(A) = {this, mix} and f(Aᶜ) = {mix, that} collide on mix, so f(Aᶜ) ≠ {that} = (f(A))ᶜ.'],
    events: ['时间轴走过 X 的全部 16 个子集：恰有 8 个纤维饱和（s₂ 与 s₃ 同进同出），与标签集 {this, mix, that} 的 2³ = 8 个子集一一对应。', 'The rail runs through all 16 subsets of X: exactly 8 are saturated (s₂ and s₃ in or out together), one for each of the 2³ = 8 subsets of the labels {this, mix, that}.'],
    recover: ['可见目标 T_vis = (0, 1, 1, 2)。只用 q 时 s₁ 与 s₂、s₃ 同类而目标不同；并入 d₁ 后余量为空，(q, d₁) 已经能恢复 T_vis。', 'The visible target T_vis = (0, 1, 1, 2). With q alone, s₁ shares a class with s₂ and s₃ but not their target; once d₁ is joined the residual is empty and (q, d₁) recovers T_vis.'],
    escape: ['逃逸目标 T_esc = (0, 1, 2, 3)。d₁ 把 s₁ 分出去，d₂ 没有多分任何一对：s₂ 与 s₃ 在全部定义下都读作 (0, 1, 0)，目标却是 1 与 2。盲核余量 {(s₂, s₃), (s₃, s₂)} 留到最后。', 'The escaping target T_esc = (0, 1, 2, 3). d₁ splits off s₁ and d₂ splits no further pair: s₂ and s₃ both read (0, 1, 0) under every definition, yet their targets are 1 and 2. The blind residual {(s₂, s₃), (s₃, s₂)} survives to the end.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed explanations above.
  const FIGURE_NOTES = {
    whole: ['P = U：没有余量。', 'P = U: no remainder.'],
    name: ['余量 {s₂, s₃} 非空：P 是 U 的真部分。', 'The remainder {s₂, s₃} is nonempty: P is a proper part of U.'],
    expand: ['视域纳入 s₄，否定恰好多出 {s₄}。', 'The horizon admits s₄; the negation gains exactly {s₄}.'],
    saturated: ['整根纤维：补的像 = 像的补。', 'Whole fibers: image of complement = complement of image.'],
    mixed: ['切开混合纤维：this 与 that 在 mix 上相撞。', 'A cut mixed fiber: this and that collide on mix.'],
    events: ['16 个子集中 8 个饱和，即 2³。', '8 of 16 subsets are saturated: 2³.'],
    recover: ['并入 d₁ 后余量为空，T_vis 可恢复。', 'After d₁ the residual is empty: T_vis is recovered.'],
    escape: ['s₂、s₃ 的余量任何组合都消不掉。', 'No combination removes the residual on s₂, s₃.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    S.base = p.base == null ? null : p.base;
    if (p.target) { S.target = p.target; targetChips.set(p.target, true); }
    setScene(p.scene, p.at);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (TRV.still || (booting && !TRV.embed)) { if (p.still != null) clock.set(p.still); return; }
    if (!p.play) return;
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、拖时间轴，或在舞台上点状态。随时可以再选一张卡。', 'Free play: switch scenes, scrub the rail, or click states on the stage. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return [b.left + x, b.top + y]; };
  window.DN_DEBUG = {
    get state() {
      const k = level(), U = horizonAt(Math.min(3, k)), I = images(Math.min(15, k));
      return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, step: k, base: S.base, target: S.target,
        U, neg: U.filter((i) => i !== 0), mask: Math.min(15, k), A: I.A, fA: I.fA, fAc: I.fAc, compl: I.compl, saturated: I.saturated, equal: I.equal,
        residual: residual(Math.min(2, k), S.target), classes: classes(Math.min(2, k)) };
    },
    /** The page's verdicts for all 16 subsets: [mask, saturated, f(Aᶜ) = (f(A))ᶜ]. */
    subsets: () => Array.from({ length: 16 }, (_, m) => { const I = images(m); return [m, I.saturated, I.equal]; }),
    residualOf: (n, target) => residual(n, target),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    point: { node: (i) => (geo.nodes ? at(geo.nodes[i].x, geo.nodes[i].y) : null) }
  };
  /** Cover: the mixed subset A = {s₁, s₂}, whose image and complement image collide on mix. */
  window.TRV_THUMB = () => { setScene('readout', 3); paint.now(); };
  cards.pick(cards.initial('mixed'));   // a chapter may cite another card: ::: {.viz src="dao-name-horizon" preset="escape"}
  booting = false;
  paint();
})();
