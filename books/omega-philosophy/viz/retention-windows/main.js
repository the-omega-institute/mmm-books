/* RETENTION//WINDOW · 滞留窗口
   One row per state of a finite deterministic system (X, F, q). Left: the arrows of F and the state law p_t = F^t_* p
   as discs on the nodes. Middle: the row's future readings q(F^k(x)), k = 0 … 5. The rail is clock time t; the
   retention window W_t = (q_0, …, q_t) covers the first t + 1 cells, and rows with identical windows are one block
   (violet brackets). Rows are sorted by their complete itineraries, so every block is a run of adjacent rows. A violet
   +1 marks the steps at which the window really cuts; their number is the refinement depth. The amber pair shows its
   earliest future witness k*. Footer rows: blocks, the entropy of the next reading given the window, the entropy of
   the state law. Right: the prior p(x) and the entropy forgotten by keeping only the window.
   Helpers: TRV (theme/viz/shell.js) and TRV.kit (theme/viz/kit.js). Method: skills/book-viz/SKILL.md. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const MAXT = 5, AHEAD = 24;   // columns on the stage; steps looked ahead for the complete itinerary

  /* ---------- the three systems of the chapter and its two sections ---------- */
  const MODELS = {
    three: { name: ['三态过程', 'Three states'], names: ['0', '1', '2'], F: [0, 2, 2], q: ['A', 'A', 'B'], p: [1 / 4, 1 / 4, 1 / 2], pair: [0, 1] },
    pulse: { name: ['延迟脉冲 m = 2', 'Delayed pulse m = 2'], names: ['s₀', 's₁', 's₂', 's₃'], F: [1, 2, 3, 3], q: ['0', '0', '1', '0'], p: [1 / 4, 1 / 4, 1 / 4, 1 / 4], pair: [0, 3] },
    zuowang: { name: ['四态坐忘', 'Four-state zuowang'], names: ['x₀', 'x₁', 'x₂', 'x₃'], F: [0, 0, 3, 3], q: ['A', 'A', 'A', 'B'], p: [1 / 4, 1 / 4, 1 / 4, 1 / 4], pair: [0, 1] }
  };
  const SCENES = Object.keys(MODELS);

  /* ---------- computations, all from (F, q, p) ---------- */
  const iterate = (F, x, k) => { for (let i = 0; i < k; i++) x = F[x]; return x; };
  /** Shannon entropy (nats) of a weight vector, normalized. */
  function entropy(ws) {
    const s = ws.reduce((a, b) => a + b, 0); let h = 0;
    for (const w of ws) if (w > 0) h -= (w / s) * Math.log(w / s);
    return h;
  }
  /** H(B | A) = Σ_a P(a) H(B | A = a) under the weights p, for labelings keyA, keyB of the states. */
  function condEntropy(p, keyA, keyB) {
    const groups = new Map();
    p.forEach((w, x) => { const a = keyA[x]; if (!groups.has(a)) groups.set(a, new Map()); const g = groups.get(a); g.set(keyB[x], (g.get(keyB[x]) || 0) + w); });
    const tot = p.reduce((a, b) => a + b, 0); let h = 0;
    for (const g of groups.values()) { const ws = [...g.values()], pa = ws.reduce((a, b) => a + b, 0); h += (pa / tot) * entropy(ws); }
    return h;
  }
  function analyse(m) {
    const n = m.F.length, X = [...Array(n).keys()];
    const itin = X.map((x) => Array.from({ length: AHEAD + 1 }, (_, k) => m.q[iterate(m.F, x, k)]));
    const word = (x, t) => itin[x].slice(0, t + 1).join('');
    const full = X.map((x) => itin[x].join(''));
    const order = X.slice().sort((a, b) => (full[a] < full[b] ? -1 : full[a] > full[b] ? 1 : a - b));
    const steps = Array.from({ length: MAXT + 1 }, (_, t) => {
      const keys = X.map((x) => word(x, t)), blocks = new Set(keys).size;
      const law = X.map(() => 0); X.forEach((x) => { law[iterate(m.F, x, t)] += m.p[x]; });
      const next = X.map(() => 0); X.forEach((x) => { next[iterate(m.F, x, t + 1)] += m.p[x]; });
      const support = X.filter((y) => law[y] > 0), images = support.map((y) => m.F[y]);
      return {
        keys, blocks, law,
        hNext: condEntropy(m.p, keys, X.map((x) => itin[x][t + 1])),
        hForget: condEntropy(m.p, keys, X),
        hState: entropy(law), drop: entropy(law) - entropy(next),
        injective: new Set(images).size === images.length
      };
    });
    steps.forEach((s, t) => { s.cut = t > 0 && s.blocks > steps[t - 1].blocks; s.depth = steps.slice(1, t + 1).filter((u) => u.cut).length; });
    const fullBlocks = new Set(full).size;
    let completion = 0; while (new Set(X.map((x) => word(x, completion))).size < fullBlocks) completion++;
    /** Earliest future witness: 0 if the current readings differ, null if the complete itineraries agree. */
    const kstar = (a, b) => { for (let k = 0; k <= AHEAD; k++) if (itin[a][k] !== itin[b][k]) return k; return null; };
    /** First clock time at which F^t sends a and b to one state (null within the look-ahead). */
    const meet = (a, b) => { for (let k = 0; k <= AHEAD; k++) if (iterate(m.F, a, k) === iterate(m.F, b, k)) return k; return null; };
    return { n, itin, order, steps, completion, kstar, meet, hX: entropy(m.p), hQ: condEntropy(m.p, X.map(() => 0), m.q) };
  }
  const DATA = Object.fromEntries(SCENES.map((sc) => [sc, analyse(MODELS[sc])]));

  /* ---------- formatting: fractions and closed forms a ln 2 + b ln 3 ---------- */
  function frac(v) {
    for (let d = 1; d <= 16; d++) { const k = Math.round(v * d); if (Math.abs(v * d - k) < 1e-9) return k === 0 ? '0' : d === 1 ? String(k) : `${k}/${d}`; }
    return v.toFixed(3);
  }
  function coef(c) {
    const s = frac(c); if (s === '1') return ''; if (s === '1/2') return '½ '; if (s === '1/4') return '¼ '; if (s === '3/4') return '¾ '; return `${s} `;
  }
  /** The closed form of an entropy as a ln 2 + b ln 3 with quarter coefficients, or null. */
  function closed(v) {
    if (Math.abs(v) < 1e-12) return '0';
    let best = null;
    for (let i = -12; i <= 12; i++) for (let j = -12; j <= 12; j++) {
      const a = i / 4, b = j / 4;
      if (Math.abs(a * Math.LN2 + b * Math.log(3) - v) < 1e-12 && (!best || Math.abs(i) + Math.abs(j) < best[2])) best = [a, b, Math.abs(i) + Math.abs(j)];
    }
    if (!best) return null;
    const terms = [];
    if (best[1]) terms.push([best[1], 'ln 3']);
    if (best[0]) terms.push([best[0], 'ln 2']);
    return terms.map(([c, t], i) => (i === 0 ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + ') + coef(Math.abs(c)) + t).join('');
  }
  const num = (v) => (Math.abs(v) < 1e-12 ? '0' : v.toFixed(3));
  const nats = (v) => { const c = closed(v); return c && c !== '0' ? `${c} ≈ ${num(v)}` : num(v); };
  const sub = (k) => String(k).split('').map((d) => '₀₁₂₃₄₅₆₇₈₉'[+d]).join('');

  /* ---------- state ---------- */
  const S = { scene: 'three', pair: [0, 1] };
  const M = () => MODELS[S.scene], D = () => DATA[S.scene];
  const step = () => clamp(Math.floor(clock.t + 1e-9), 0, MAXT);
  const ease = (u) => u * u * (3 - 2 * u);
  const symColor = (s) => (s === 'A' || s === '0' ? P.cyan : P.magenta);

  /* ---------- canvas helpers ---------- */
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
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function arrowHead(ctx, x, y, ang, color, size) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.45), y - size * Math.sin(ang - 0.45)); ctx.lineTo(x - size * Math.cos(ang + 0.45), y - size * Math.sin(ang + 0.45));
    ctx.closePath(); ctx.fill();
  }

  /* ---------- the stage ---------- */
  let geo = { rows: [] };
  function drawSystem(ctx, b, words) {
    const m = M(), d = D(), r = step(), f = clock.t - r, n = d.n, st = d.steps[r];
    const graphW = words ? clamp(b.w * 0.19, 62, 150) : b.w * 0.2, massW = words ? clamp(b.w * 0.19, 66, 150) : b.w * 0.14, brW = words ? 30 : 18;
    const head = words ? 40 : 10, footH = words ? clamp(b.h * 0.06, 15, 22) : 0, footAll = words ? 18 + 3 * footH : 6;
    const rowH = Math.min(words ? 62 : 112, (b.h - head - footAll) / n);
    const y0 = b.y + head + Math.max(0, (b.h - head - footAll - n * rowH) / 2), hy1 = y0 - 27, hy2 = y0 - 11;
    const tableX = b.x + graphW, tableW = b.w - graphW - brW - massW, colW = tableW / (MAXT + 1);
    const pos = []; d.order.forEach((x, i) => { pos[x] = i; });
    const rowY = (x) => y0 + pos[x] * rowH, midY = (x) => rowY(x) + rowH / 2, colX = (k) => tableX + k * colW;
    const tableBottom = y0 + n * rowH;
    geo.rows = []; for (let x = 0; x < n; x++) geo.rows[x] = { x0: b.x, x1: b.x + b.w, y0: rowY(x), y1: rowY(x) + rowH };
    const [pa, pb] = S.pair, inPair = (x) => words && (x === pa || x === pb);

    // the retention window W_r: a band over columns 0 … r, growing into column r + 1 while the clock moves
    const bandTop = y0 - head + 2, grow = ease(clamp(f, 0, 1)) * (r < MAXT ? 1 : 0);
    rrect(ctx, colX(0) - 3, bandTop, colW * (r + 1) + 6, tableBottom - bandTop + 4, 8);
    ctx.fillStyle = TRV.alpha(P.violet, 0.09); ctx.fill(); ctx.strokeStyle = TRV.alpha(P.violet, 0.85); ctx.lineWidth = 1.6; ctx.stroke();
    if (grow > 0.01) {
      ctx.setLineDash([4, 4]); rrect(ctx, colX(r + 1) - 3, bandTop, colW * grow + 3, tableBottom - bandTop + 4, 6);
      ctx.strokeStyle = TRV.alpha(P.violet, 0.6 * grow); ctx.stroke(); ctx.setLineDash([]);
    }
    if (words) text(ctx, `W${sub(r)}`, colX(0) + 5, hy1, P.violet, { size: 11.5, weight: 600 });

    // headers: q_k, the current column in amber, a violet +1 where the window cut a new block
    if (words) {
      text(ctx, 'F', b.x + graphW * 0.62, hy2, P.dim, { align: 'center', size: 11 });
      for (let k = 0; k <= MAXT; k++) {
        const cx = colX(k) + colW / 2, now = k === r;
        text(ctx, `q${sub(k)}`, cx, hy2, now ? P.amber : k < r ? P.ink : P.dim, { align: 'center', size: Math.min(12, colW / 2.6), weight: now ? 600 : 400 });
        if (d.steps[k].cut && k <= r) text(ctx, '+1', cx, hy1, P.violet, { align: 'center', size: Math.min(11, colW / 3), weight: 600 });
      }
      text(ctx, 'p(x)', b.x + b.w - massW + 4, hy2, P.dim, { size: 11 });
    }

    // the cells: the complete itinerary, retained inside the window, still to come outside it
    const ks = d.kstar(pa, pb);
    for (let x = 0; x < n; x++) {
      const y = rowY(x);
      for (let k = 0; k <= MAXT; k++) {
        const v = d.itin[x][k], cx = colX(k) + 3, cw = colW - 6, cy = y + 4, ch = rowH - 8, inside = k <= r;
        rrect(ctx, cx, cy, cw, ch, 5);
        ctx.fillStyle = TRV.alpha(symColor(v), inside ? 0.24 : 0.08); ctx.fill();
        ctx.strokeStyle = TRV.alpha(symColor(v), inside ? 0.7 : 0.25); ctx.lineWidth = 1.2; ctx.stroke();
        if (words) text(ctx, v, cx + cw / 2, cy + ch / 2 + 0.5, inside ? P.ink : P.dim, { align: 'center', size: Math.min(14, ch * 0.42, cw * 0.45), weight: 600, alpha: inside ? 1 : 0.7 });
        if (inPair(x) && ks != null && ks > 0 && k === ks) {
          rrect(ctx, cx - 3, cy - 3, cw + 6, ch + 6, 7); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4;
          if (k > r) ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
        }
      }
    }
    if (words && ks != null && ks > 0 && ks <= MAXT) {
      const cx = colX(ks) + colW / 2;
      text(ctx, `k* = ${ks}`, cx, tableBottom + 7, P.amber, { align: 'center', size: Math.min(11, colW / 3.6), halo: true, base: 'top' });
    }

    // blocks of the window: violet brackets on the right; a block holding the pair is the memory relation M
    const brX = tableX + tableW + 6;
    let i = 0;
    while (i < n) {
      let j = i; const key = st.keys[d.order[i]];
      while (j + 1 < n && st.keys[d.order[j + 1]] === key) j++;
      const ya = y0 + i * rowH + 6, yb = y0 + (j + 1) * rowH - 6;
      ctx.strokeStyle = P.violet; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(brX, ya); ctx.lineTo(brX + 7, ya); ctx.lineTo(brX + 7, yb); ctx.lineTo(brX, yb); ctx.stroke();
      const members = d.order.slice(i, j + 1);
      if (words && members.length > 1 && members.includes(pa) && members.includes(pb)) text(ctx, 'M', brX + 12, (ya + yb) / 2, P.violet, { size: 12, weight: 600 });
      i = j + 1;
    }

    // the prior p(x) on the right
    const mx = b.x + b.w - massW + 4, barMax = massW - (words ? 40 : 8);
    for (let x = 0; x < n; x++) {
      const y = midY(x), w = barMax * m.p[x] / Math.max(...m.p);
      rrect(ctx, mx, y - Math.min(9, rowH * 0.18), Math.max(2, w), 2 * Math.min(9, rowH * 0.18), 3);
      ctx.fillStyle = TRV.alpha(P.ink, 0.22); ctx.fill();
      if (words) text(ctx, frac(m.p[x]), mx + w + 5, y, P.dim, { size: 11 });
    }

    // the arrows of F on the left; the law p_r sits on the nodes and flows along the arrows while the clock moves
    const gx = b.x + graphW * (words ? 0.62 : 0.6), R = Math.min(words ? 15 : 34, rowH * 0.3);
    for (let x = 0; x < n; x++) {
      const y = midY(x), fx = m.F[x], col = inPair(x) ? P.amber : TRV.alpha(P.ink, 0.5);
      ctx.strokeStyle = col; ctx.lineWidth = inPair(x) ? 2 : 1.4;
      if (fx === x) {
        ctx.beginPath(); ctx.arc(gx - R - 7, y, 8, 0.35 * Math.PI, 1.65 * Math.PI, false); ctx.stroke();
        arrowHead(ctx, gx - R - 1, y + 4, 0.15 * Math.PI, col, 7);
      } else {
        const y2 = midY(fx), bend = 14 + 13 * Math.abs(pos[fx] - pos[x]), sx = gx - R * 0.8, sy = y + Math.sign(y2 - y) * R * 0.6, ex = gx - R * 0.8, ey = y2 - Math.sign(y2 - y) * R * 0.6;
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(gx - R - bend, (y + y2) / 2, ex, ey); ctx.stroke();
        arrowHead(ctx, ex, ey, Math.atan2(ey - (y + y2) / 2, ex - (gx - R - bend)), col, 7);
      }
    }
    const moving = f > 0.02 && r < MAXT;
    for (let x = 0; x < n; x++) {
      const y = midY(x);
      ctx.beginPath(); ctx.arc(gx, y, R, 0, Math.PI * 2); ctx.fillStyle = P.stage; ctx.fill();
      ctx.strokeStyle = inPair(x) ? P.amber : TRV.alpha(P.ink, 0.6); ctx.lineWidth = inPair(x) ? 2.4 : 1.4; ctx.stroke();
      if (!moving && st.law[x] > 0) { ctx.beginPath(); ctx.arc(gx, y, R * Math.sqrt(st.law[x]) * 0.95, 0, Math.PI * 2); ctx.fillStyle = TRV.alpha(P.ink, 0.32); ctx.fill(); }
      if (words) {
        text(ctx, m.names[x], gx, y + 0.5, P.ink, { align: 'center', size: Math.min(12.5, R * 0.85), weight: 600, halo: true });
        if (!moving && graphW >= 90) text(ctx, frac(st.law[x]), gx + R + 5, y, st.law[x] > 0 ? P.ink : P.faint, { size: 10.5 });
      }
    }
    if (moving) {   // each initial state's mass travels from F^r(x) to F^{r+1}(x)
      const u = ease(clamp(f, 0, 1));
      for (let x = 0; x < n; x++) {
        const a = iterate(m.F, x, r), c = m.F[a], ya = midY(a), yc = midY(c), bend = a === c ? 0 : (14 + 13 * Math.abs(pos[c] - pos[a])) * 4 * u * (1 - u);
        ctx.beginPath(); ctx.arc(gx - bend, ya + (yc - ya) * u, R * Math.sqrt(m.p[x]) * 0.95, 0, Math.PI * 2); ctx.fillStyle = TRV.alpha(P.ink, 0.32); ctx.fill();
      }
    }

    // footer rows: blocks of W_k, H(q_{k+1} | W_k), H(p_k)
    if (words) {
      const dg = colW < 46 ? 2 : 3, short = (v) => (Math.abs(v) < 1e-12 ? '0' : v.toFixed(dg));
      const rowsF = [[L('块', 'blocks'), (k) => String(d.steps[k].blocks), P.violet], [L('H(下一读数)', 'H(next)'), (k) => short(d.steps[k].hNext), P.warn], ['H(pₖ)', (k) => short(d.steps[k].hState), P.ink]];
      rowsF.forEach(([lab, val, color], j) => {
        const y = tableBottom + 18 + j * footH + footH / 2;
        text(ctx, lab, tableX - 8, y, color, { align: 'right', size: Math.min(10.5, footH * 0.62) });
        for (let k = 0; k <= MAXT; k++) text(ctx, val(k), colX(k) + colW / 2, y, k <= r ? color : P.faint, { align: 'center', size: Math.min(10.5, footH * 0.62, colW / 3.3), weight: k === r ? 600 : 400 });
      });
      const y = tableBottom + 18 + footH / 2;
      text(ctx, 'H(X | W)', mx, y, P.dim, { size: Math.min(10.5, footH * 0.62) });
      text(ctx, closed(st.hForget) || num(st.hForget), mx, y + footH, P.ink, { size: Math.min(11.5, footH * 0.7), weight: 600 });
      text(ctx, closed(st.hForget) && st.hForget > 1e-12 ? `≈ ${num(st.hForget)}` : '', mx, y + 2 * footH, P.dim, { size: Math.min(10.5, footH * 0.62) });
    }
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    if (TRV.thumbMode) {   // the cover is wordless: the window over the pulse after its second cut
      const glow = ctx.createRadialGradient(W * 0.45, H * 0.5, 0, W * 0.45, H * 0.5, W * 0.55);
      glow.addColorStop(0, TRV.alpha(P.violet, 0.1)); glow.addColorStop(1, TRV.alpha(P.violet, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawSystem(ctx, { x: W * 0.05, y: H * 0.08, w: W * 0.9, h: H * 0.84 }, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 6, bottom = Math.max(16, $('legend').offsetHeight + 18);
    drawSystem(ctx, { x: 14, y: top, w: W - 28, h: Math.max(120, H - top - bottom) }, true);
  }

  /* ---------- the strip ---------- */
  function stepPts(vals) { const pts = []; vals.forEach((v, k) => { pts.push([k, v]); pts.push([Math.min(MAXT, k + 1), v]); }); return pts; }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const xt = [0, 1, 2, 3, 4, 5], r = step();
    let g = kit.plot($('plotA'), { x: [0, MAXT], y: [0, 3.4], pad: [26, 10, 8, 20] });
    g.axes({ yTicks: [0, 1, 2, 3], xTicks: xt });
    for (const sc of SCENES) if (sc !== S.scene) g.line(stepPts(DATA[sc].steps.map((s) => s.depth)), P.dim, { dash: [4, 3], width: 1.3 });
    g.line(stepPts(D().steps.map((s) => s.depth)), P.violet, { width: 2.2 });
    g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend([[P.violet, L(`${M().name[0]}：精化深度`, `${M().name[1]}: refinement depth`)], [P.dim, L('另外两个模型', 'the other two models'), 'dash']]);
    $('pAMeta').textContent = L(`t = ${r} · 深度 ${D().steps[r].depth}`, `t = ${r} · depth ${D().steps[r].depth}`);
    const top = Math.max(1.2, ...D().steps.map((s) => Math.max(s.hNext, s.hForget))) * 1.35;
    g = kit.plot($('plotB'), { x: [0, MAXT], y: [0, top], pad: [30, 10, 8, 20] });
    g.axes({ yTicks: [0, 0.5, 1], xTicks: xt });
    g.line(stepPts(D().steps.map((s) => s.hForget)), P.cyan, { width: 1.6, dash: [4, 3] });
    g.line(stepPts(D().steps.map((s) => s.hNext)), P.warn, { width: 2.2 });
    g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend([[P.warn, 'H(q_{t+1} | W_t)'], [P.cyan, 'H(X | W_t)', 'dash']]);
    $('pBMeta').textContent = `${num(D().steps[r].hNext)} nats`;
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  function pairWords() {
    const m = M(), d = D(), r = step(), [a, b] = S.pair, ks = d.kstar(a, b), A = m.names[a], B = m.names[b];
    if (ks === 0) return [`${A} 与 ${B} 当下读数就不同`, `${A} and ${B} already read differently now`];
    if (ks == null) return [`${A} 与 ${B} 的完整轨迹相同：窗口多长都分不开`, `${A} and ${B} have the same complete itinerary: no window separates them`];
    return r >= ks ? [`k*(${A}, ${B}) = ${ks}：窗口已到第 ${ks} 格，两者分开`, `k*(${A}, ${B}) = ${ks}: the window has reached cell ${ks} and the two are apart`]
      : [`k*(${A}, ${B}) = ${ks}：窗口未到第 ${ks} 格，两者同在一块（M）`, `k*(${A}, ${B}) = ${ks}: the window has not reached cell ${ks}, so the two share a block (M)`];
  }
  function legendItems() {
    const small = $('stage').clientWidth < 520, items = [['cy', ...(S.scene === 'pulse' ? ['读数 0', 'reading 0'] : ['读数 A', 'reading A'])], ['mg', ...(S.scene === 'pulse' ? ['读数 1', 'reading 1'] : ['读数 B', 'reading B'])]];
    items.push(['vi box', small ? '窗口与块' : '滞留窗口与它分出的块', small ? 'window, blocks' : 'retention window and its blocks']);
    if (!small) items.push(['ik', '圆盘：当前状态分布 pₜ', 'discs: current state law pₜ']);
    items.push(['am', small ? '选中的一对' : '选中的一对与 k*', small ? 'selected pair' : 'selected pair and k*']);
    return items;
  }
  function drawText() {
    const m = M(), d = D(), r = step(), st = d.steps[r], [a, b] = S.pair, stable = r >= d.completion;
    $('hudBig').textContent = L(`${m.name[0]} · 钟表 t = ${r}`, `${m.name[1]} · clock t = ${r}`);
    const ks0 = d.kstar(a, b), mt = d.meet(a, b), merged = a !== b && (ks0 == null || ks0 === 0) && mt != null && mt >= 1 && r >= mt;
    const pw = pairWords();
    const sup = mt > 1 ? String(mt).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('') : '';
    const mergeW = merged ? [`F${sup} 把 ${m.names[a]}、${m.names[b]} 送到同一状态 ${m.names[iterate(m.F, a, mt)]}`, `F${sup} sends ${m.names[a]} and ${m.names[b]} to one state ${m.names[iterate(m.F, a, mt)]}`] : null;
    const winW = [`W${sub(r)} 分出 ${st.blocks} 块，精化深度 ${st.depth}${stable ? '，此后不再变细' : ''}`, `W${sub(r)} has ${st.blocks} blocks, refinement depth ${st.depth}${stable ? ', and no further cuts' : ''}`];
    $('hudSub').textContent = L([pw[0], mergeW && mergeW[0], winW[0]].filter(Boolean).join('；'), [pw[1], mergeW && mergeW[1], winW[1]].filter(Boolean).join('; '));
    const leg = legendItems().map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }

    const blocks = []; { let i = 0; while (i < d.n) { let j = i; while (j + 1 < d.n && st.keys[d.order[j + 1]] === st.keys[d.order[i]]) j++; blocks.push(d.order.slice(i, j + 1)); i = j + 1; } }
    $('roBlocks').textContent = String(st.blocks);
    $('roBlocksSub').textContent = ' · ' + blocks.map((bl) => `{${bl.map((x) => m.names[x]).join(', ')}}`).join(' ');
    const ks = d.kstar(a, b);
    $('roWitness').textContent = ks === 0 ? L(`${m.names[a]}、${m.names[b]}：当下已不同`, `${m.names[a]}, ${m.names[b]}: already different now`)
      : ks == null ? L(`${m.names[a]}、${m.names[b]}：无（完整轨迹相同）`, `${m.names[a]}, ${m.names[b]}: none (equal complete itineraries)`)
        : `k*(${m.names[a]}, ${m.names[b]}) = ${ks} · ${d.itin[a][ks]} ≠ ${d.itin[b][ks]}`;
    $('roDepth').textContent = L(`t = ${r} · 深度 ${st.depth} · 稳定深度 ${d.completion}`, `t = ${r} · depth ${st.depth} · stable depth ${d.completion}`);
    $('roForget').textContent = nats(st.hForget);
    $('roNext').textContent = nats(st.hNext);
    $('roStep').textContent = `${nats(st.drop)} · ${st.injective ? L('F 在支撑上单射', 'F injective on the support') : L('F 在支撑上合并状态', 'F merges states on the support')}`;
    const zero = st.hNext < 1e-12;
    const extra = {
      three: [`H(X) = ${closed(d.hX)}，H(q) = ${closed(d.hQ)}，差 ${closed(d.hX - d.hQ)}：只留当下读数忘掉的熵。`, `H(X) = ${closed(d.hX)}, H(q) = ${closed(d.hQ)}, difference ${closed(d.hX - d.hQ)}: the entropy forgotten by keeping only the current reading.`],
      pulse: [`块数 ${st.blocks} = min(${r}, 2) + 2；全部 4 块要等到 t = 2。`, `${st.blocks} blocks = min(${r}, 2) + 2; all 4 blocks need t = 2.`],
      zuowang: [`x₀ 与 x₁ 永不分开：H(X | W_t) 停在 ${closed(d.steps[MAXT].hForget)}，这份区分对预测无用。`, `x₀ and x₁ never separate: H(X | W_t) stays at ${closed(d.steps[MAXT].hForget)}, a distinction of no use for prediction.`]
    }[S.scene];
    $('roNote').textContent = L(`${zero ? '每一块里下一步读数都已确定，切分停在这里。' : '有一块里下一步读数还会分岔，窗口还会变细。'}${extra[0]}`,
      `${zero ? 'Within every block the next reading is fixed, so the cuts stop here. ' : 'In some block the next reading still branches, so the window will cut again. '}${extra[1]}`);
    $('pairNote').textContent = pw[0] && L(pw[0] + '。', pw[1] + '.');
    $('pillClock').querySelector('strong').textContent = `${r} / ${MAXT}`;
    $('pillBlocks').querySelector('strong').textContent = String(st.blocks);
    $('pillDepth').querySelector('strong').textContent = String(st.depth);
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail and the scene ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: MAXT, rate: 0.8, step: 1,
    format: (t) => `${L('钟表 t = ', 't = ')}${clamp(Math.floor(t + 1e-9), 0, MAXT)} <small>/ ${MAXT}</small>`,
    onChange: () => paint()
  });
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  function setScene(sc, pair) {
    S.scene = sc; S.pair = (pair || MODELS[sc].pair).slice(); sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    paint();
  }
  const leave = () => cards.mark(null);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('three'); }, 2: () => { leave(); setScene('pulse'); }, 3: () => { leave(); setScene('zuowang'); } });

  /* ---------- direct manipulation: click a row; it pairs with the row clicked before ---------- */
  function choose(x) { if (x === S.pair[1]) return; S.pair = [S.pair[1], x]; paint(); }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    const hit = geo.rows.findIndex((rw) => rw && px >= rw.x0 && px <= rw.x1 && py >= rw.y0 && py <= rw.y1);
    if (hit >= 0) { leave(); choose(hit); }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    witness: { scene: 'three', pair: [0, 1], at: 1 },
    clock: { scene: 'three', pair: [0, 1], play: true, still: 'end' },
    entropy: { scene: 'three', pair: [0, 1], at: 0 },
    pulse: { scene: 'pulse', pair: [0, 3], play: true, still: 'end' },
    branch: { scene: 'pulse', pair: [3, 0], at: 1 },
    merge: { scene: 'zuowang', pair: [1, 0], at: 1 },
    zuowang: { scene: 'zuowang', pair: [0, 1], play: true, still: 'end' }
  };
  const NOTES = {
    witness: ['三态过程 0 ↦ 0、1 ↦ 2、2 ↦ 2，读数 q(0) = q(1) = A、q(2) = B。0 与 1 当下读数相同，到第 1 格才分岔（A 对 B）：最早未来见证 k* = 1。同一根 A 纤维走向两根不同的纤维，所以没有宏观过程 F̄ 使 q ∘ F = F̄ ∘ q；一步窗口 W₁ 把三个状态全部分开。',
      'The three-state process 0 ↦ 0, 1 ↦ 2, 2 ↦ 2 with q(0) = q(1) = A and q(2) = B. States 0 and 1 read alike now and first differ in cell 1 (A against B): the earliest future witness is k* = 1. One A-fiber goes to two different fibers, so no macro process F̄ satisfies q ∘ F = F̄ ∘ q; the one-step window W₁ separates all three states.'],
    clock: ['让钟表走 5 步：窗口只在第 1 步切出新块（紫色 +1），之后块数停在 3。钟表时间是 5，精化深度是 1；换到延迟脉冲，同样 5 步，深度是 2。',
      'Run the clock for 5 steps: the window cuts a new block only at step 1 (the violet +1), and the block count then stays at 3. Clock time is 5 and refinement depth is 1; in the delayed pulse the same 5 steps give depth 2.'],
    entropy: ['先验 p = (1/4, 1/4, 1/2)。只留当下读数 q 就把 {0, 1} 并成 A：H(X) = 3/2 ln 2，H(q) = ln 2，忘掉的正是 H(X | W₀) = ½ ln 2（A 纤维内 ln 2，权重 ½）。F 走一步把 1 送到 2，状态分布的熵降 ¾ ln 3 − ½ ln 2 ≈ 0.477。',
      'Prior p = (1/4, 1/4, 1/2). Keeping only the current reading q merges {0, 1} into A: H(X) = 3/2 ln 2 and H(q) = ln 2, and what is forgotten is exactly H(X | W₀) = ½ ln 2 (ln 2 inside the A-fiber, weight ½). One step of F sends 1 to 2, and the entropy of the state law drops by ¾ ln 3 − ½ ln 2 ≈ 0.477.'],
    pulse: ['延迟脉冲 m = 2：s₀ → s₁ → s₂ → s₃ ↺，只有 s₂ 读出 1。窗口块数 2 → 3 → 4；第 3 步不再变细，于是永远不再变细：精化深度 2。最难分的一对 s₀、s₃ 要等到 k* = 2。',
      'The delayed pulse with m = 2: s₀ → s₁ → s₂ → s₃ ↺, and only s₂ reads 1. The window has 2 → 3 → 4 blocks; step 3 cuts nothing, so no later step does: refinement depth 2. The hardest pair, s₀ and s₃, waits until k* = 2.'],
    branch: ['只留一步窗口 W₁：s₃ 与 s₀ 的窗口都是 (0, 0)。把“窗口相同”读作记忆继承 M，则 M(s₃, s₀) 与 M(s₃, s₃) 同时成立，而 s₀ ≠ s₃：M 分岔，不是数值同一。要到第 2 格（k* = 2）才把它们分开。',
      'Keep only the one-step window W₁: s₃ and s₀ both have the window (0, 0). Read "same window" as memory inheritance M; then M(s₃, s₀) and M(s₃, s₃) both hold while s₀ ≠ s₃: M branches and is not numerical identity. Only cell 2 (k* = 2) separates them.'],
    merge: ['四态坐忘：F(x₀) = F(x₁) = x₀。t = 0 时 x₀ 与 x₁ 是两个状态；走一步后它们是同一个状态，事件 E =（起点是 x₁）在 t = 1 的同一根纤维里取两个值：它在 t = 0 与 t = 1 之间被遗忘。状态分布的熵降 ln 2。',
      'The four-state zuowang model: F(x₀) = F(x₁) = x₀. At t = 0, x₀ and x₁ are two states; after one step they are one state, and the event E = (the start was x₁) takes two values inside one fiber at t = 1: it is forgotten between t = 0 and t = 1. The entropy of the state law drops by ln 2.'],
    zuowang: ['x₀ 与 x₁ 的轨迹永远相同，没有见证。H(q_{t+1} | W_t) 在 t = 0 是 ¾ ln 3 − ½ ln 2，t = 1 归零：稳定深度 1。此后 H(X | W_t) 停在 ½ ln 2：记住 x₀ 与 x₁ 之别要多背 ½ ln 2，对预测毫无用处。',
      'The itineraries of x₀ and x₁ agree forever: there is no witness. H(q_{t+1} | W_t) is ¾ ln 3 − ½ ln 2 at t = 0 and zero from t = 1: stable depth 1. From then on H(X | W_t) stays at ½ ln 2: remembering the difference between x₀ and x₁ costs ½ ln 2 and is of no use for prediction.']
  };
  // a cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above
  const FIGURE_NOTES = {
    witness: ['0 与 1 当下同读 A，第 1 格才分岔：k* = 1。', '0 and 1 both read A now and split in cell 1: k* = 1.'],
    clock: ['钟表走 5 步，窗口只切一次：精化深度 1。', 'Five clock steps, one cut: refinement depth 1.'],
    entropy: ['只留当下读数，忘掉 H(X | W₀) = ½ ln 2。', 'Keeping only the current reading forgets H(X | W₀) = ½ ln 2.'],
    pulse: ['块数 2 → 3 → 4 后停下：精化深度 2，永久稳定。', 'Blocks 2 → 3 → 4, then no more cuts: depth 2, stable for good.'],
    branch: ['一步窗口下 s₃ 同时继承到 s₀ 与 s₃：记忆分岔。', 'With a one-step window s₃ inherits both s₀ and s₃: memory branches.'],
    merge: ['F 把 x₀、x₁ 并到 x₀：起点之别在 t = 1 被遗忘。', 'F merges x₀ and x₁ into x₀: where it started is forgotten at t = 1.'],
    zuowang: ['稳定深度 1；多记的 ½ ln 2 对预测无用。', 'Stable depth 1; the extra ½ ln 2 is of no use for prediction.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    clock.pause();
    setScene(p.scene, p.pair);
    clock.set(p.at != null ? p.at : p.play ? MAXT : 0);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、拖时间轴，或在舞台上点两行组成一对。随时可以再选一张卡。', 'Free play: switch scenes, scrub the rail, or click two rows on the stage to form a pair. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.RW_DEBUG = {
    get state() {
      const d = D(), r = step(), st = d.steps[r], [a, b] = S.pair;
      return { scene: S.scene, pair: S.pair.slice(), t: clock.t, max: clock.max, step: r, playing: clock.playing, preset: cards.current,
        blocks: st.blocks, depth: st.depth, completion: d.completion, kstar: d.kstar(a, b), keys: st.keys.slice(), law: st.law.slice(),
        hNext: st.hNext, hForget: st.hForget, hState: st.hState, drop: st.drop, injective: st.injective, order: d.order.slice() };
    },
    /** The system of the current scene as the page holds it. */
    model: () => { const m = M(); return { names: m.names.slice(), F: m.F.slice(), q: m.q.slice(), p: m.p.slice() }; },
    /** Per-step numbers of a scene, t = 0 … 5. */
    steps: (sc) => DATA[sc].steps.map((s) => ({ blocks: s.blocks, depth: s.depth, hNext: s.hNext, hForget: s.hForget, hState: s.hState, drop: s.drop, injective: s.injective, keys: s.keys.slice(), law: s.law.slice() })),
    kstar: (sc, a, b) => DATA[sc].kstar(a, b),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc),
    /** Viewport coordinates of the middle of state x's row (for pointer tests). */
    at: (x) => { const b = $('cv').getBoundingClientRect(), rw = geo.rows[x]; return [b.left + (rw.x0 + rw.x1) / 2, b.top + (rw.y0 + rw.y1) / 2]; }
  };
  window.TRV_THUMB = () => { clock.pause(); setScene('pulse', [0, 3]); clock.set(2); paint.now(); };
  cards.pick(cards.initial('pulse'));
  booting = false;
  paint();
})();
