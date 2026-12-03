/* DIAGONAL//ESCAPE · 对角线逃逸: the twisted diagonal d(a) = f(g(a, a)) of a catalog g : A → A → Bool, in three scenes.
     table   one catalog read row by row: row i is read at column i (or, for the four decoders δ₀ … δ₃, at its latent
             coordinate L(δ)), the value is rewritten by the twist f and written into d; beside it, all 2ⁿ possible rows
     census  every n × n Boolean catalog (n ≤ 3), checked one by one for a row equal to its own d
     flip    four states, the involution f = (x₀ x₁)(x₂ x₃), and the predicates P, Q, P ⊕ Q carried across f
   Every value on the stage is computed here, cell by cell. Colours: cyan = a T cell (and the predicate P), magenta =
   the twisted diagonal and the cells where it differs (and the predicate Q), violet = a row that lists d, amber = the
   cell or catalog being read now. Read-only probe for the browser suite: DE_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = (n) => String(n).split('').map((d) => SUBS[+d]).join('');
  const TF = (b) => (b ? 'T' : 'F');
  const parse = (s) => s.split('').map((c) => c === 'T');
  const word = (bits) => bits.map(TF).join('');
  const tuple = (bits) => `(${bits.map(TF).join(', ')})`;
  const TWIST = { not: (y) => !y, id: (y) => y };
  const fixedOf = (tw) => [false, true].filter((y) => TWIST[tw](y) === y);
  /** The four decoders C → Bool on C = {F, T}, written (δ(F), δ(T)). */
  const DEC = [[false, false], [false, true], [true, false], [true, true]];
  /** The involution of the flip scene: x₀ ↔ x₁, x₂ ↔ x₃. Its orbits are the columns of each panel. */
  const FLIP = [1, 0, 3, 2];
  const rng = TRV.mulberry32(20261203);

  /* ---------- state ---------- */
  const S = { scene: 'table', mode: 'diag', n: 2, rows: [parse('TF'), parse('TT')], twist: 'not', labels: 'plain', ellipsis: false,
    L: parse('FTFT'), P: parse('TFTF'), Q: parse('TFFT'), pred: 'P' };
  let geo = {};

  /** The catalog on the stage: its diagonal (or latent-coordinate) reading, d, and what the page checks about it. */
  function table() {
    const f = TWIST[S.twist];
    if (S.mode === 'pointer') {
      const col = S.L.map((b) => (b ? 1 : 0)), d = DEC.map((r, i) => f(r[col[i]]));
      const fibers = [false, true].map((c) => {
        const at = S.L.map((x, i) => (x === c ? i : -1)).filter((i) => i >= 0), vals = at.map((i) => d[i]);
        return { c, at, vals, mixed: vals.includes(true) && vals.includes(false) };
      });
      // the questions L answers are the preimages L⁻¹(B), B ⊆ {F, T}; d answers one of them iff it is constant on each fiber
      const questions = [[], [false], [true], [false, true]].map((B) => S.L.map((x) => B.includes(x)));
      const answerable = questions.some((q) => q.every((v, i) => v === d[i]));
      return { pointer: true, rows: DEC, nr: 4, nc: 2, col, d, fibers, questions, answerable };
    }
    const n = S.n, rows = S.rows, d = rows.map((r, i) => f(r[i]));
    const equal = rows.map((r) => r.every((v, j) => v === d[j]));
    const captured = equal.map((e, i) => (e ? i : -1)).filter((i) => i >= 0);
    const differ = rows.map((r, i) => r[i] !== d[i]);                                       // row i differs from d at column i
    const hamming = rows.map((r) => r.reduce((s, v, j) => s + (v !== d[j] ? 1 : 0), 0));
    const landing = captured.every((i) => f(rows[i][i]) === rows[i][i]);                    // a listing row sits on a fixed point
    return { pointer: false, rows, nr: n, nc: n, col: rows.map((_, i) => i), d, equal, captured, differ, hamming, landing };
  }

  /** Every n × n catalog (n ≤ 3): k encodes g(i, j) as bit i·n + j. cap[k] = the first row equal to d, or −1. */
  const censusCache = {};
  const catalogOf = (n, k) => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => ((k >> (i * n + j)) & 1) === 1));
  function census() {
    const n = Math.min(3, S.n), key = `${n}.${S.twist}`;
    if (censusCache[key]) return censusCache[key];
    const N = 1 << (n * n), f = TWIST[S.twist], cap = new Int8Array(N), cum = new Int32Array(N + 1);
    for (let k = 0; k < N; k++) {
      const g = catalogOf(n, k), d = g.map((r, i) => f(r[i]));
      cap[k] = g.findIndex((r) => r.every((v, j) => v === d[j]));
      cum[k + 1] = cum[k] + (cap[k] >= 0 ? 1 : 0);
    }
    return (censusCache[key] = { n, N, cap, cum });
  }

  /** P, Q and P ⊕ Q under the involution: flip, orbit transversal, image, complement, invariance. */
  function flip() {
    const one = (X) => {
      const set = new Set(X.map((v, i) => (v ? i : -1)).filter((i) => i >= 0));
      const propFlip = X.every((v, x) => X[FLIP[x]] === !v);                                  // P(f x) ↔ ¬P(x)
      const transversal = [0, 1, 2, 3].every((x) => set.has(FLIP[x]) === !set.has(x));        // f x ∈ S ↔ x ∉ S
      const image = new Set([...set].map((x) => FLIP[x])), compl = [0, 1, 2, 3].filter((x) => !set.has(x));
      return { set: [...set].sort(), image: [...image].sort(), compl, propFlip, transversal, imageIsCompl: image.size === compl.length && compl.every((x) => image.has(x)) };
    };
    const xor = S.P.map((p, i) => p !== S.Q[i]);
    return { P: one(S.P), Q: one(S.Q), xor, xorInvariant: xor.every((v, x) => xor[FLIP[x]] === v) };
  }

  /* ---------- canvas text ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const measure = (ctx, str, size, f) => { ctx.font = `${size}px ${face(f)}`; return ctx.measureText(str).width; };
  const thick = () => (TRV.thumbMode ? 2.2 : 1);

  /** One truth cell. o: tone ('cy' | 'mg' | 'ik'), alpha, text (false: no letter). */
  function cell(ctx, x, y, s, v, o) {
    o = o || {};
    const pad = Math.max(1.5, s * 0.07), w = s - 2 * pad, a = o.alpha == null ? 1 : o.alpha;
    const col = o.tone === 'mg' ? P.magenta : o.tone === 'ik' ? P.ink : P.cyan;
    ctx.globalAlpha = a;
    ctx.fillStyle = v ? TRV.alpha(col, o.tone === 'ik' ? 0.22 : 0.3) : TRV.alpha(P.ink, 0.035); ctx.fillRect(x + pad, y + pad, w, w);
    ctx.strokeStyle = v ? TRV.alpha(col, 0.9) : TRV.alpha(o.tone === 'mg' ? P.magenta : P.ink, o.tone === 'mg' ? 0.75 : 0.25);
    ctx.lineWidth = 1.2 * thick(); ctx.strokeRect(x + pad + 0.5, y + pad + 0.5, w - 1, w - 1);
    ctx.globalAlpha = 1;
    if (o.text !== false && s >= 15 && !TRV.thumbMode) text(ctx, TF(v), x + s / 2, y + s / 2 + 0.5, v ? col : o.tone === 'mg' ? P.magenta : P.dim, { align: 'center', size: Math.min(19, s * 0.36), weight: 600, alpha: a });
  }
  const frame = (ctx, x, y, w, h, color, width, glow) => {
    ctx.strokeStyle = color; ctx.lineWidth = width * thick();
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = 10; }
    ctx.strokeRect(x, y, w, h); ctx.shadowBlur = 0;
  };

  /* ---------- labels of a catalog ---------- */
  function labelsOf(n) {
    if (S.labels === 'stream' && n === 3) return { row: [0, 1, 2].map((h) => `h = ${h}`), col: [0, 1, 2].map((t) => `t = ${t}`), d: 'D' };
    if (S.labels === 'eval' && n === 2) return { row: ['E(F)', 'E(T)'], col: ['F', 'T'], d: 'd' };
    return { row: Array.from({ length: n }, (_, i) => `a${sub(i)}`), col: Array.from({ length: n }, (_, j) => `a${sub(j)}`), d: 'd' };
  }
  /** Possible row m of length n, column j read from the high bit: m = 0 … 2ⁿ − 1 runs (F…F) … (T…T). */
  const rowOf = (n, m) => Array.from({ length: n }, (_, j) => ((m >> (n - 1 - j)) & 1) === 1);

  /* ---------- scene: one catalog ---------- */
  function drawTable(ctx, bx, t, words) {
    const D = table();
    if (D.pointer) return drawDecoders(ctx, bx, t, words, D);
    const n = D.nr, k = Math.min(n, Math.floor(t + 1e-9)), fr = k < n ? clamp(t - k, 0, 1) : 0, e = TRV.smooth(fr);
    const labs = labelsOf(n), side = n <= 3, ell = S.ellipsis ? 1 : 0;
    const labW = words ? Math.max(24, ...labs.row.map((s) => measure(ctx, s, 12))) + 12 : 4;
    const headH = words ? 22 : 4, footH = words ? 22 : 4, sideTag = words ? 50 : 8;
    const wUnits = n + ell * 0.6 + (side ? 0.8 + 0.42 * n : 0), hUnits = n + ell * 0.5 + 0.45 + 1;
    const cs = Math.max(14, Math.min(words ? 82 : 92, (bx.w - labW - (side ? sideTag : 0)) / wUnits, (bx.h - headH - footH) / hUnits));
    const gridW = (n + ell * 0.6) * cs, totalW = labW + gridW + (side ? (0.8 + 0.42 * n) * cs + sideTag : 0), totalH = headH + hUnits * cs + footH;
    const x0 = bx.x + Math.max(0, (bx.w - totalW) / 2) + labW, y0 = bx.y + Math.max(0, (bx.h - totalH) / 2) + headH;
    const X = (j) => x0 + j * cs, Y = (i) => y0 + i * cs, dy = y0 + (n + ell * 0.5 + 0.45) * cs;
    geo.table = { x0, y0, cs, n, nc: n };
    // the diagonal: a faint band under the cells it reads
    ctx.strokeStyle = TRV.alpha(P.ink, 0.1); ctx.lineWidth = cs * 0.62; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(X(0) + cs / 2, Y(0) + cs / 2); ctx.lineTo(X(n - 1) + cs / 2, Y(n - 1) + cs / 2); ctx.stroke(); ctx.lineCap = 'butt';
    if (words) {
      labs.col.forEach((s, j) => text(ctx, s, X(j) + cs / 2, y0 - 11, P.dim, { align: 'center', size: 11.5 }));
      labs.row.forEach((s, i) => text(ctx, s, x0 - 8, Y(i) + cs / 2, P.dim, { align: 'right', size: 12 }));
      text(ctx, labs.d, x0 - 8, dy + cs / 2, P.magenta, { align: 'right', size: 13, weight: 600 });
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cell(ctx, X(j), Y(i), cs, D.rows[i][j], {});
    if (ell) {   // the catalog goes on: more columns and more rows
      const es = clamp(cs * 0.34, 12, 26);
      for (let i = 0; i < n; i++) text(ctx, '…', X(n) + cs * 0.3, Y(i) + cs / 2, P.dim, { align: 'center', size: es });
      for (let j = 0; j < n; j++) text(ctx, '⋮', X(j) + cs / 2, Y(n) + cs * 0.22, P.dim, { align: 'center', size: es });
      text(ctx, '⋱', X(n) + cs * 0.3, Y(n) + cs * 0.22, P.dim, { align: 'center', size: es });
    }
    for (let i = 0; i < n; i++) frame(ctx, X(i) + 1.5, Y(i) + 1.5, cs - 3, cs - 3, TRV.alpha(P.ink, 0.7), 1.4);   // the diagonal cells
    // the d row: written cell by cell as the rows are read
    for (let j = 0; j < n; j++) {
      if (j < k) cell(ctx, X(j), dy, cs, D.d[j], { tone: 'mg' });
      else if (j === k && e > 0) cell(ctx, X(j), dy, cs, D.d[j], { tone: 'mg', alpha: e });
      else { ctx.setLineDash([3, 3]); frame(ctx, X(j) + 3, dy + 3, cs - 6, cs - 6, TRV.alpha(P.magenta, 0.4), 1); ctx.setLineDash([]); }
    }
    // rows already read: the mark where row i and d differ (at column i), or agree
    for (let i = 0; i < Math.min(k, n); i++) {
      const cx = X(i) + cs, cy = Y(i);
      if (D.differ[i]) {
        ctx.fillStyle = P.magenta; ctx.beginPath(); ctx.moveTo(cx - 2, cy + 2); ctx.lineTo(cx - 2 - cs * 0.26, cy + 2); ctx.lineTo(cx - 2, cy + 2 + cs * 0.26); ctx.closePath(); ctx.fill();
        if (words) text(ctx, `≠ ${labs.row[i]}`, X(i) + cs / 2, dy + cs + 11, P.magenta, { align: 'center', size: 10.5 });
      } else if (words) text(ctx, `= ${labs.row[i]}`, X(i) + cs / 2, dy + cs + 11, P.dim, { align: 'center', size: 10.5 });
    }
    // the row being read now: its diagonal cell, and its value falling into d through f
    if (k < n && e > 0) {
      frame(ctx, X(k) + 1, Y(k) + 1, cs - 2, cs - 2, P.amber, 2.2, true);
      const ya = Y(k) + cs / 2, yb = dy + cs / 2, y = ya + (yb - ya) * e, xm = X(k) + cs / 2;
      ctx.strokeStyle = TRV.alpha(P.amber, 0.55); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(xm, ya + cs * 0.3); ctx.lineTo(xm, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = P.amber; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(xm, y, Math.max(3.5, cs * 0.09), 0, kit.TAU); ctx.fill(); ctx.shadowBlur = 0;
      if (words) text(ctx, 'f', xm + 7, dy - cs * 0.2, P.amber, { size: 13, weight: 600, halo: true });
    }
    // finished: the rows that list d
    if (k >= n) for (const i of D.captured) {
      frame(ctx, X(0) - 3, Y(i) - 1, n * cs + 6, cs + 2, P.violet, 2.2, true);
      frame(ctx, X(0) - 3, dy - 1, n * cs + 6, cs + 2, P.violet, 1.4);
    }
    if (k >= n && !D.captured.length) { ctx.setLineDash([5, 4]); frame(ctx, X(0) - 3, dy - 3, n * cs + 6, cs + 6, P.magenta, 1.4); ctx.setLineDash([]); }
    // all 2ⁿ possible rows: the catalog lists n of them; d is one the catalog leaves out
    if (side) {
      const ms = cs * 0.42, gap = ms * 0.24, m = 1 << n, sx = x0 + gridW + 0.8 * cs, listH = m * ms + (m - 1) * gap;
      const top = Y(0) + Math.max(0, (dy + cs - Y(0) - listH) / 2), done = k >= n;
      if (words) text(ctx, L(`全部 ${m} 种行`, `all ${m} rows`), sx, top - 11, P.dim, { size: 10.5, face: 'body' });
      for (let q = 0; q < m; q++) {
        const r = rowOf(n, q), yq = top + q * (ms + gap), listed = D.rows.map((row, i) => (word(row) === word(r) ? i : -1)).filter((i) => i >= 0);
        const isD = done && word(r) === word(D.d), a = listed.length || isD ? 1 : 0.32;
        r.forEach((v, j) => cell(ctx, sx + j * ms, yq, ms, v, { alpha: a, text: false }));
        if (isD) frame(ctx, sx - 2.5, yq - 2, n * ms + 5, ms + 4, P.magenta, 1.6);
        if (!words) continue;
        const tags = S.labels === 'eval' && n === 2 ? [[`δ${sub(q)}`, listed.length || isD ? P.ink : P.faint]] : [];
        listed.forEach((i) => tags.push([labs.row[i], P.ink]));
        if (isD) tags.push([labs.d, P.magenta]);
        let tx = sx + n * ms + 7;
        for (const [s, c] of tags) { text(ctx, s, tx, yq + ms / 2, c, { size: 10.5 }); tx += measure(ctx, s, 10.5) + 6; }
      }
    }
  }

  /* the four decoders, each read at its latent coordinate L(δ) */
  function drawDecoders(ctx, bx, t, words, D) {
    const k = Math.min(4, Math.floor(t + 1e-9)), fr = k < 4 ? clamp(t - k, 0, 1) : 0, e = TRV.smooth(fr);
    const labW = words ? 30 : 4, headH = words ? 24 : 4, brW = words ? 96 : 30;
    const cs = Math.max(16, Math.min(words ? 76 : 86, (bx.w - labW - brW) / 4.9, (bx.h - headH - 6) / 4.2));
    const totalW = labW + 4.9 * cs + brW, x0 = bx.x + Math.max(0, (bx.w - totalW) / 2) + labW, y0 = bx.y + Math.max(0, (bx.h - headH - 4.2 * cs) / 2) + headH;
    const X = (j) => x0 + j * cs, Y = (i) => y0 + i * cs, xL = X(2) + 0.45 * cs, xD = xL + 1.45 * cs, xB = xD + cs + 14;
    geo.table = { x0, y0, cs, n: 4, nc: 2, xL };
    if (words) {
      [['δ(F)', X(0)], ['δ(T)', X(1)], ['L(δ)', xL]].forEach(([s, x]) => text(ctx, s, x + cs / 2, y0 - 12, P.dim, { align: 'center', size: 11.5 }));
      text(ctx, '¬δ(L(δ))', xD + cs / 2, y0 - 12, P.magenta, { align: 'center', size: 11.5 });
      D.rows.forEach((_, i) => text(ctx, `δ${sub(i)}`, x0 - 8, Y(i) + cs / 2, P.dim, { align: 'right', size: 12 }));
    }
    for (let i = 0; i < 4; i++) {
      D.rows[i].forEach((v, j) => cell(ctx, X(j), Y(i), cs, v, {}));
      frame(ctx, X(D.col[i]) + 1.5, Y(i) + 1.5, cs - 3, cs - 3, TRV.alpha(P.ink, 0.7), 1.4);     // the cell L(δ) points at
      cell(ctx, xL, Y(i), cs, S.L[i], { tone: 'ik' });
      if (i < k) cell(ctx, xD, Y(i), cs, D.d[i], { tone: 'mg' });
      else if (i === k && e > 0) cell(ctx, xD, Y(i), cs, D.d[i], { tone: 'mg', alpha: e });
      else { ctx.setLineDash([3, 3]); frame(ctx, xD + 3, Y(i) + 3, cs - 6, cs - 6, TRV.alpha(P.magenta, 0.4), 1); ctx.setLineDash([]); }
    }
    if (k < 4 && e > 0) {
      const j = D.col[k], xa = X(j) + cs / 2, xb = xD + cs / 2, x = xa + (xb - xa) * e, y = Y(k) + cs / 2;
      frame(ctx, X(j) + 1, Y(k) + 1, cs - 2, cs - 2, P.amber, 2.2, true);
      ctx.strokeStyle = TRV.alpha(P.amber, 0.55); ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(xa + cs * 0.3, y); ctx.lineTo(x, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = P.amber; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, Math.max(3.5, cs * 0.09), 0, kit.TAU); ctx.fill(); ctx.shadowBlur = 0;
    }
    // the fibers of L: a bracket for each value, ticks at its rows; magenta once both T and F have appeared in it
    D.fibers.forEach((fb, q) => {
      if (!fb.at.length) return;
      const x = xB + q * (words ? 44 : 14), seen = fb.at.filter((i) => i < k), vals = seen.map((i) => D.d[i]);
      const mixed = vals.includes(true) && vals.includes(false), col = mixed ? P.magenta : TRV.alpha(P.ink, 0.55);
      const ya = Y(fb.at[0]) + cs / 2, yb = Y(fb.at[fb.at.length - 1]) + cs / 2;
      ctx.strokeStyle = col; ctx.lineWidth = (mixed ? 2 : 1.3) * thick(); ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, yb); ctx.stroke();
      for (const i of fb.at) { ctx.beginPath(); ctx.moveTo(x - 7, Y(i) + cs / 2); ctx.lineTo(x, Y(i) + cs / 2); ctx.stroke(); }
      if (words) {
        text(ctx, `L = ${TF(fb.c)}`, x + 4, ya - cs * 0.34, col, { size: 10.5, align: 'center' });
        if (k >= 4) text(ctx, mixed ? L('混合', 'mixed') : L('一致', 'constant'), x + 4, yb + cs * 0.36, col, { size: 10.5, align: 'center', face: 'body' });
      }
    });
  }

  /* ---------- scene: the census ---------- */
  function drawCensus(ctx, bx, t, words) {
    const C = census(), n = C.n, k = Math.min(C.N, Math.floor(t + 1e-9)), f = TWIST[S.twist];
    const aspect = (n + 1.5) / n;   // a tile: the n × n table, a gap, and its d row
    let best = { s: 0 };
    for (let cols = 1; cols <= C.N; cols++) {
      const rows = Math.ceil(C.N / cols), s = Math.min(bx.w / cols, bx.h / rows / aspect) * 0.86;
      if (s > best.s) best = { s, cols, rows };
    }
    const { s, cols, rows } = best, pitchX = bx.w / cols, pitchY = Math.min(bx.h / rows, s * aspect / 0.86);
    const gx = bx.x + (bx.w - cols * pitchX) / 2, gy = bx.y + (bx.h - rows * pitchY) / 2, c = s / n;
    geo.census = { gx, gy, pitchX, pitchY, cols, N: C.N, n, s };
    for (let q = 0; q < C.N; q++) {
      const tx = gx + (q % cols) * pitchX + (pitchX - s) / 2, ty = gy + Math.floor(q / cols) * pitchY + (pitchY - s * aspect) / 2;
      const checked = q < k, a = checked ? 1 : 0.28, g = catalogOf(n, q), d = g.map((r, i) => f(r[i]));
      if (c >= 4) {
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) cell(ctx, tx + j * c, ty + i * c, c, g[i][j], { alpha: a, text: words && c >= 22 });
        for (let j = 0; j < n; j++) cell(ctx, tx + j * c, ty + (n + 0.5) * c, c, d[j], { tone: 'mg', alpha: a, text: words && c >= 22 });
      } else {
        ctx.globalAlpha = a; ctx.fillStyle = TRV.alpha(P.ink, 0.2); ctx.fillRect(tx, ty, s, s * aspect); ctx.globalAlpha = 1;
      }
      if (!checked) continue;
      const lists = g.map((r, i) => (r.every((v, j) => v === d[j]) ? i : -1)).filter((i) => i >= 0);
      if (lists.length) { if (c >= 4) for (const i of lists) frame(ctx, tx - 1, ty + i * c - 0.5, s + 2, c + 1, P.violet, c >= 10 ? 1.8 : 1.2); else { ctx.fillStyle = TRV.alpha(P.violet, 0.8); ctx.fillRect(tx, ty, s, s * aspect); } }
      else frame(ctx, tx - 2.5, ty - 2.5, s + 5, s * aspect + 5, TRV.alpha(P.magenta, 0.7), c >= 10 ? 1.4 : 1);
    }
    if (k > 0 && k <= C.N && clock.t < C.N) {
      const q = k - 1, tx = gx + (q % cols) * pitchX + (pitchX - s) / 2, ty = gy + Math.floor(q / cols) * pitchY + (pitchY - s * aspect) / 2;
      frame(ctx, tx - 4, ty - 4, s + 8, s * aspect + 8, P.amber, 2, true);
    }
  }

  /* ---------- scene: the flip ---------- */
  function drawFlip(ctx, bx, t, words) {
    const F = flip(), e = TRV.smooth(clamp(t, 0, 1)), done = t >= 1 - 1e-9;
    const lanes = [{ key: 'P', vals: S.P, col: P.cyan, tone: 'cy', res: F.P }, { key: 'Q', vals: S.Q, col: P.magenta, tone: 'mg', res: F.Q }, { key: 'X', vals: F.xor, col: P.ink, tone: 'ik' }];
    const headH = words ? 40 : 6, footH = words ? 40 : 6, gapX = words ? 26 : 16;
    const laneW = (bx.w - 2 * gapX) / 3, cs = Math.max(18, Math.min(words ? 74 : 96, laneW / 2.7, (bx.h - headH - footH) / 2.15));
    const laneTotal = 2.7 * cs, ox = bx.x + (bx.w - 3 * laneTotal - 2 * gapX) / 2, oy = bx.y + headH + Math.max(0, (bx.h - headH - footH - 2.15 * cs) / 2);
    const pos = (lx, x) => ({ x: lx + 0.35 * cs + (x >> 1) * cs * 1.0 + (x >> 1) * 0.0, y: oy + (x & 1) * cs * 1.15 });
    geo.flip = { lanes: [], cs };
    lanes.forEach((ln, li) => {
      const lx = ox + li * (laneTotal + gapX);
      geo.flip.lanes.push({ key: ln.key, lx, pos: (x) => pos(lx, x) });
      if (words) {
        text(ctx, ln.key === 'X' ? 'P ⊕ Q' : ln.key, lx + laneTotal / 2, oy - 28, ln.col, { align: 'center', size: 13, weight: 600 });
        ['O₁', 'O₂'].forEach((s, c) => text(ctx, s, pos(lx, 2 * c).x + cs / 2, oy - 10, P.dim, { align: 'center', size: 10.5 }));
      }
      // the arrows of f inside each orbit (a column)
      for (const c of [0, 1]) {
        const a = pos(lx, 2 * c), b = pos(lx, 2 * c + 1), xe = c ? a.x + cs + 6 : a.x - 6, mid = (a.y + cs / 2 + b.y + cs / 2) / 2, bend = c ? 12 : -12;
        ctx.strokeStyle = TRV.alpha(P.ink, 0.5); ctx.lineWidth = 1.2 * thick(); ctx.beginPath(); ctx.moveTo(xe, a.y + cs * 0.3); ctx.quadraticCurveTo(xe + bend, mid, xe, b.y + cs * 0.7); ctx.stroke();
        for (const [yy, dir] of [[a.y + cs * 0.3, -1], [b.y + cs * 0.7, 1]]) { ctx.beginPath(); ctx.moveTo(xe, yy); ctx.lineTo(xe + bend * 0.35 - 2, yy - dir * 6); ctx.moveTo(xe, yy); ctx.lineTo(xe + bend * 0.35 + 2, yy - dir * 6); ctx.stroke(); }
        if (words && cs >= 44) text(ctx, 'f', xe + bend * 1.05, mid, P.dim, { align: 'center', size: 11.5 });
      }
      // the frames of the four states stay; the values travel along f
      for (let x = 0; x < 4; x++) {
        const p = pos(lx, x);
        ctx.strokeStyle = TRV.alpha(P.ink, 0.3); ctx.lineWidth = 1 * thick(); ctx.strokeRect(p.x + 0.5, p.y + 0.5, cs - 1, cs - 1);
        if (e > 0 && ln.vals[x]) { ctx.setLineDash([3, 3]); ctx.strokeStyle = TRV.alpha(ln.col, 0.55); ctx.strokeRect(p.x + 5, p.y + 5, cs - 10, cs - 10); ctx.setLineDash([]); }   // before the move
      }
      for (let x = 0; x < 4; x++) {
        if (!ln.vals[x]) continue;
        const a = pos(lx, x), b = pos(lx, FLIP[x]), px = a.x + (b.x - a.x) * e, py = a.y + (b.y - a.y) * e, inset = cs * 0.12;
        ctx.fillStyle = TRV.alpha(ln.col, ln.tone === 'ik' ? 0.3 : 0.36); ctx.fillRect(px + inset, py + inset, cs - 2 * inset, cs - 2 * inset);
        ctx.strokeStyle = ln.col; ctx.lineWidth = 1.4 * thick(); ctx.strokeRect(px + inset, py + inset, cs - 2 * inset, cs - 2 * inset);
      }
      if (words) for (let x = 0; x < 4; x++) { const p = pos(lx, x); text(ctx, `x${sub(x)}`, p.x + cs / 2, p.y + cs / 2, P.ink, { align: 'center', size: Math.min(13, cs * 0.24), halo: true }); }
      if (words && done) {
        const ok = ln.key === 'X' ? F.xorInvariant : ln.res.imageIsCompl, y = oy + 2.15 * cs + 10;
        const s = ln.key === 'X' ? (ok ? L('搬完不变 ✓', 'unchanged ✓') : L('搬完变了 ✗', 'changed ✗')) : (ok ? 'f(S) = Sᶜ ✓' : 'f(S) ≠ Sᶜ ✗');
        text(ctx, s, lx + laneTotal / 2, y, ok ? ln.col : P.warn, { align: 'center', size: 12, weight: 600 });
        const why = ln.key === 'X' ? '' : ln.res.transversal ? L('横截集：每条轨道取一个', 'transversal: one per orbit') : L('不是横截集', 'not a transversal');
        if (why && measure(ctx, why, 10.5, 'body') <= laneTotal + gapX - 6) text(ctx, why, lx + laneTotal / 2, y + 16, P.dim, { align: 'center', size: 10.5, face: 'body' });
      }
    });
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: Cantor's three histories with their anti-stream, all 2³ rows beside
      const glow = ctx.createRadialGradient(W * 0.42, H * 0.5, 0, W * 0.42, H * 0.5, W * 0.5);
      glow.addColorStop(0, TRV.alpha(P.magenta, 0.08)); glow.addColorStop(1, TRV.alpha(P.magenta, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawTable(ctx, { x: W * 0.12, y: H * 0.08, w: W * 0.76, h: H * 0.84 }, table().nr, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'table') drawTable(ctx, bx, clock.t, true);
    else if (S.scene === 'census') drawCensus(ctx, bx, clock.t, true);
    else drawFlip(ctx, bx, clock.t, true);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'table' && S.mode === 'diag') {
      const D = table(), n = D.nr, g = kit.plot(cv, { x: [-0.5, n - 0.5], y: [0, n + 0.4], pad: [30, 12, 8, 20] });
      const ticks = []; for (let u = 0; u <= n; u++) ticks.push(u);
      g.axes({ yTicks: ticks, xTicks: [] });
      const labs = labelsOf(n);
      D.hamming.forEach((h, i) => { g.rect(i - 0.3, 0, i + 0.3, h, h ? P.magenta : P.violet, { alpha: 0.75 }); g.text(i, 0, labs.row[i], P.dim, { align: 'center', base: 'top', dy: 4, size: 10 }); });
      $('plotTitle').textContent = L('d 与每一行相差几格', 'How many cells d differs from each row');
      $('plotMeta').textContent = L(`最少 ${Math.min(...D.hamming)} 格`, `at least ${Math.min(...D.hamming)}`);
    } else if (S.scene === 'table') {
      const D = table(), g = kit.plot(cv, { x: [-0.6, 1.6], y: [0, 4.4], pad: [30, 12, 8, 20] });
      g.axes({ yTicks: [0, 1, 2, 3, 4], xTicks: [] });
      D.fibers.forEach((fb, q) => {
        const nT = fb.vals.filter(Boolean).length, nF = fb.vals.length - nT;
        g.rect(q - 0.34, 0, q - 0.02, nT, P.cyan, { alpha: 0.75 }); g.rect(q + 0.02, 0, q + 0.34, nF, P.magenta, { alpha: 0.75 });
        g.text(q, 0, `L = ${TF(fb.c)}`, P.dim, { align: 'center', base: 'top', dy: 4, size: 10 });
      });
      g.legend([[P.cyan, L('取 T 的个数', 'how many give T')], [P.magenta, L('取 F 的个数', 'how many give F')]]);
      $('plotTitle').textContent = L('每条纤维里 ¬δ(L(δ)) 的取值', 'The values of ¬δ(L(δ)) in each fiber');
      $('plotMeta').textContent = D.answerable ? L('每条纤维一致', 'constant on each fiber') : L('有一条纤维混合', 'one fiber is mixed');
    } else if (S.scene === 'census') {
      const C = census(), k = Math.min(C.N, Math.floor(clock.t + 1e-9)), g = kit.plot(cv, { x: [0, C.N], y: [0, Math.max(1, C.cum[C.N]) * 1.15], pad: [34, 12, 8, 20] });
      g.axes({ yTicks: [0, C.cum[C.N]].filter((v, i, a) => a.indexOf(v) === i), xTicks: [0, C.N] });
      const pts = []; for (let q = 0; q <= k; q++) pts.push([q, C.cum[q]]);
      g.line(pts, C.cum[C.N] ? P.violet : P.magenta, { width: 2 }); g.vline(k, P.amber, { alpha: 0.8 });
      $('plotTitle').textContent = L('已查目录中列出 d 的个数', 'Catalogs checked so far that list d');
      $('plotMeta').textContent = `${C.cum[k]} / ${k}`;
    } else {
      const F = flip(), g = kit.plot(cv, { x: [-0.5, 3.5], y: [-0.2, 2.2], pad: [42, 12, 8, 20] });
      for (let x = 0; x < 4; x++) {
        [[F.xor[x], 1.55], [F.xor[FLIP[x]], 0.45]].forEach(([v, y]) => g.rect(x - 0.3, y - 0.35, x + 0.3, y + 0.35, P.ink, { alpha: v ? 0.55 : 0.08 }));
        g.text(x, -0.2, `x${sub(x)}`, P.dim, { align: 'center', base: 'top', dy: 2, size: 10 });
      }
      g.text(-0.5, 1.55, 'x', P.dim, { align: 'right', dx: -4, size: 10 }); g.text(-0.5, 0.45, 'f(x)', P.dim, { align: 'right', dx: -4, size: 10 });
      $('plotTitle').textContent = L('P ⊕ Q 在 x 与 f(x) 上', 'P ⊕ Q at x and at f(x)');
      $('plotMeta').textContent = F.xorInvariant ? L('两行相同', 'the two rows agree') : L('两行不同', 'the two rows differ');
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    diag: [['cy box', 'T 格', 'a T cell'], ['mg', '扭转对角线 d，三角标出它与该行不同的格', 'the twisted diagonal d; a triangle marks where it differs from the row'], ['vi', '列出 d 的行', 'a row that lists d'], ['am', '正在读的格', 'the cell being read']],
    pointer: [['cy box', 'T 格', 'a T cell'], ['mg', '¬δ(L(δ)) 与混合的纤维', '¬δ(L(δ)) and a mixed fiber'], ['am', '正在读的格', 'the cell being read']],
    census: [['mg', 'd 没被列出', 'd is not listed'], ['vi', '列出 d 的行', 'a row that lists d'], ['am', '刚查过的目录', 'the catalog just checked']],
    flip: [['cy box', 'P 的真值集', 'the truth set of P'], ['mg box', 'Q 的真值集', 'the truth set of Q'], ['ik box', 'P ⊕ Q', 'P ⊕ Q'], ['dm', '虚框：搬运之前', 'dashed: before the move']]
  };
  const twistName = () => (S.twist === 'not' ? '¬' : 'id');
  const fixedText = () => { const fp = fixedOf(S.twist); return fp.length ? fp.map(TF).join(L('、', ', ')) : L('无', 'none'); };
  const view = () => (S.scene === 'table' ? S.mode : S.scene);
  const setRow = (id, title, value, show = true) => { $(id).hidden = !show; $(id + 'T').textContent = title; $(id + 'V').innerHTML = value; };
  const setsText = (xs) => (xs.length ? `{${xs.map((x) => `x${sub(x)}`).join(', ')}}` : '∅');
  function drawText() {
    let big = '', hud = '', note = '', verdict = '';
    if (S.scene === 'table' && S.mode === 'diag') {
      const D = table(), n = D.nr, k = Math.min(n, Math.floor(clock.t + 1e-9)), labs = labelsOf(n), r = Math.min(k, n - 1), f = TWIST[S.twist];
      big = L(`${n} × ${n} 目录 · f = ${twistName()}`, `${n} × ${n} catalog · f = ${twistName()}`);
      if (k < n) hud = L(`读第 ${labs.row[r]} 行的第 ${labs.col[r]} 格：${TF(D.rows[r][r])}，经 f 写成 ${labs.d}(${labs.col[r]}) = ${TF(f(D.rows[r][r]))}`, `row ${labs.row[r]} read at column ${labs.col[r]}: ${TF(D.rows[r][r])}, written by f as ${labs.d}(${labs.col[r]}) = ${TF(f(D.rows[r][r]))}`);
      else if (D.captured.length) hud = L(`${labs.d} = ${tuple(D.d)} 等于第 ${D.captured.map((i) => labs.row[i]).join('、')} 行：它的对角格是 f 的不动点`, `${labs.d} = ${tuple(D.d)} equals row ${D.captured.map((i) => labs.row[i]).join(', ')}: its diagonal cell is a fixed point of f`);
      else hud = L(`${labs.d} = ${tuple(D.d)} 与每一行都在对角格上不同：目录里没有 ${labs.d}`, `${labs.d} = ${tuple(D.d)} differs from every row on the diagonal: the catalog does not list ${labs.d}`);
      verdict = k < n ? '…' : D.captured.length ? L('列出', 'LISTED') : L('逃逸', 'ESCAPES');
      const minH = Math.min(...D.hamming), listedRows = new Set(D.rows.map(word)).size;
      $('kT').textContent = L(`${labs.d} 在目录里吗？`, `Is ${labs.d} in the catalog?`);
      $('kV').innerHTML = D.captured.length ? L(`在：${labs.d} = 第 ${D.captured.map((i) => labs.row[i]).join('、')} 行`, `Yes: ${labs.d} = row ${D.captured.map((i) => labs.row[i]).join(', ')}`) : L(`不在 <span class="nummark">✓ 每行都差一格以上</span>`, `No <span class="nummark">✓ every row differs somewhere</span>`);
      $('kS').textContent = D.captured.length ? L(`着陆格 g(a, a) = ${TF(D.rows[D.captured[0]][D.captured[0]])}，f 保持它不变`, `landing cell g(a, a) = ${TF(D.rows[D.captured[0]][D.captured[0]])}, kept by f`) : '';
      setRow('r1', L('扭转对角线', 'The twisted diagonal'), `${labs.d} = ${tuple(D.d)}`);
      setRow('r2', L('f 的不动点', 'Fixed points of f'), fixedText());
      setRow('r3', L('d 与各行的最少不同格数', 'Fewest cells by which d differs from a row'), `${minH} <span class="nummark">${D.captured.length ? '= 0' : '≥ 1 ✓'}</span>`);
      setRow('r4', L('目录列出的行 / 可能的行', 'Rows listed / rows possible'), `${listedRows} / ${1 << n}`);
      note = S.twist === 'not' ? L('否定没有不动点：读出的每一格都被翻转，d 在第 i 格上一定和第 i 行不同。', 'Negation has no fixed point: every value read is flipped, so d must differ from row i at column i.')
        : L('恒等扭转把读出的值原样写下：只要某一行恰好等于对角线，它就列出了 d。', 'The identity twist writes the values down unchanged: a row equal to the diagonal itself lists d.');
    } else if (S.scene === 'table') {
      const D = table(), k = Math.min(4, Math.floor(clock.t + 1e-9)), r = Math.min(k, 3), f = TWIST[S.twist], mixed = D.fibers.find((fb) => fb.mixed);
      big = L(`四个解码器 · L = ${word(S.L)}`, `Four decoders · L = ${word(S.L)}`);
      if (k < 4) hud = L(`δ${sub(r)}：L(δ${sub(r)}) = ${TF(S.L[r])}，δ${sub(r)}(${TF(S.L[r])}) = ${TF(DEC[r][D.col[r]])}，写成 ${TF(f(DEC[r][D.col[r]]))}`, `δ${sub(r)}: L(δ${sub(r)}) = ${TF(S.L[r])}, δ${sub(r)}(${TF(S.L[r])}) = ${TF(DEC[r][D.col[r]])}, written as ${TF(f(DEC[r][D.col[r]]))}`);
      else hud = mixed ? L(`纤维 L = ${TF(mixed.c)} 里既有 T 又有 F：只看 L(δ) 回答不了 ¬δ(L(δ))`, `the fiber L = ${TF(mixed.c)} holds both T and F: L(δ) alone cannot answer ¬δ(L(δ))`)
        : L('每条纤维上取值一致：这一次 L 能回答', 'constant on every fiber: this time L can answer');
      verdict = k < 4 ? '…' : D.answerable ? L('可回答', 'ANSWERS') : L('回答不了', 'NO ANSWER');
      $('kT').textContent = L('¬δ(L(δ)) 能否只凭 L(δ) 回答？', 'Can L(δ) alone answer ¬δ(L(δ))?');
      $('kV').innerHTML = D.answerable ? L('能', 'Yes') : L('不能 <span class="nummark">✓ 有一条纤维混合</span>', 'No <span class="nummark">✓ one fiber is mixed</span>');
      $('kS').textContent = '';
      setRow('r1', '¬δ(L(δ))', `${tuple(D.d)}`);
      setRow('r2', L('f 的不动点', 'Fixed points of f'), fixedText());
      setRow('r3', L('L 的两条纤维', 'The two fibers of L'), D.fibers.map((fb) => `L = ${TF(fb.c)}: {${fb.at.map((i) => `δ${sub(i)}`).join(', ')}}`).join(' · '));
      setRow('r4', L('L 能回答的问题', 'The questions L answers'), D.questions.map((q) => { const m = q.map((v, i) => (v ? `δ${sub(i)}` : '')).filter(Boolean); return m.length ? `{${m.join(', ')}}` : '∅'; }).join(' · '));
      note = L('L 能回答的问题只有四个：每条纤维要么整条在里面，要么整条不在。', 'L answers only four questions: each fiber is either wholly inside or wholly outside.');
    } else if (S.scene === 'census') {
      const C = census(), k = Math.min(C.N, Math.floor(clock.t + 1e-9));
      big = L(`全部 ${C.N} 个 ${C.n} × ${C.n} 目录 · f = ${twistName()}`, `All ${C.N} catalogs of size ${C.n} · f = ${twistName()}`);
      hud = L(`已查 ${k} 个，其中列出自己的 d 的有 ${C.cum[k]} 个`, `${k} checked; ${C.cum[k]} of them list their own d`);
      verdict = `${C.cum[k]} / ${k}`;
      $('kT').textContent = L('列出自己的 d 的目录', 'Catalogs that list their own d');
      $('kV').innerHTML = `${C.cum[k]} / ${k} ${k === C.N && S.twist === 'not' ? `<span class="nummark">${C.cum[k] === 0 ? '= 0 ✓' : '✗'}</span>` : ''}`;
      $('kS').textContent = S.n > 3 ? L('普查只列到 n = 3', 'the census stops at n = 3') : '';
      setRow('r1', L('已检查', 'Checked'), `${k} / ${C.N}`);
      setRow('r2', L('f 的不动点', 'Fixed points of f'), fixedText());
      setRow('r3', L('全部目录中列出 d 的', 'Of all catalogs, those that list d'), `${C.cum[C.N]} / ${C.N}`);
      setRow('r4', '', '', false);
      note = S.twist === 'not' ? L('f 是否定：一张也没有，与目录长什么样无关。', 'With negation: not one, whatever the catalog looks like.') : L('f 有不动点：很多目录都能列出自己的对角线。', 'With fixed points: many catalogs list their own diagonal.');
    } else {
      const F = flip(), done = clock.t >= 1 - 1e-9;
      big = L('四个状态 · f 交换 x₀ ↔ x₁、x₂ ↔ x₃', 'Four states · f swaps x₀ ↔ x₁, x₂ ↔ x₃');
      hud = !done ? L(`把每个值沿 f 搬到对面 · ${Math.round(clock.t * 100)}%`, `carrying every value across f · ${Math.round(clock.t * 100)}%`)
        : `P: ${F.P.imageIsCompl ? 'f(S) = Sᶜ ✓' : 'f(S) ≠ Sᶜ ✗'} · Q: ${F.Q.imageIsCompl ? 'f(S) = Sᶜ ✓' : 'f(S) ≠ Sᶜ ✗'} · P ⊕ Q ${F.xorInvariant ? L('不变 ✓', 'unchanged ✓') : L('变了 ✗', 'changed ✗')}`;
      verdict = F.xorInvariant ? L('异或不变', 'XOR KEPT') : L('异或变了', 'XOR MOVED');
      $('kT').textContent = L('P 与 Q 都沿 f 翻转吗？', 'Do P and Q both flip along f?');
      $('kV').innerHTML = F.P.propFlip && F.Q.propFlip ? L('都翻转 <span class="nummark">✓ 两个都是横截集</span>', 'Both flip <span class="nummark">✓ both are transversals</span>') : L('没有都翻转', 'Not both');
      $('kS').textContent = '';
      setRow('r1', L('S_P 与 f(S_P)', 'S_P and f(S_P)'), `${setsText(F.P.set)} → ${setsText(F.P.image)}`);
      setRow('r2', L('S_Q 与 f(S_Q)', 'S_Q and f(S_Q)'), `${setsText(F.Q.set)} → ${setsText(F.Q.image)}`);
      setRow('r3', L('P ⊕ Q 为 T 的状态', 'States where P ⊕ Q is T'), `${setsText(F.xor.map((v, i) => (v ? i : -1)).filter((i) => i >= 0))} <span class="nummark">${F.xorInvariant ? L('f 下不变 ✓', 'invariant under f ✓') : L('f 下改变', 'moved by f')}</span>`);
      setRow('r4', L('f 的两条轨道', 'The two orbits of f'), '{x₀, x₁} · {x₂, x₃}');
      note = L('横截集从每条轨道里恰好取一个状态；搬过 f 之后它正好落在补集上。', 'A transversal takes exactly one state from each orbit; carried across f it lands exactly on its complement.');
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    const leg = LEGEND[view()].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillF').querySelector('strong').textContent = S.scene === 'flip' ? 'x₀↔x₁' : twistName();
    $('pillDk').textContent = S.scene === 'table' ? 'd' : S.scene === 'census' ? 'n' : 'P⊕Q';
    $('pillD').querySelector('strong').textContent = S.scene === 'table' ? word(table().d) : S.scene === 'census' ? `${census().n} × ${census().n}` : word(flip().xor);
    $('pillV').querySelector('strong').textContent = verdict;
    const v = view();
    document.querySelectorAll('[data-views]').forEach((el) => { el.hidden = !el.dataset.views.split(' ').includes(v); });
    sizeChips.set(String(S.n), true); twistChips.set(S.twist, true); modeChips.set(S.mode, true); predChips.set(S.pred, true);
    document.querySelectorAll('#sizeChips [data-size]').forEach((b) => { b.disabled = S.mode === 'pointer' || (S.scene === 'census' && b.dataset.size === '4'); });
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail and the scenes ---------- */
  const SC = {
    table: { max: () => table().nr, rate: () => 1.1, step: () => 1 },
    census: { max: () => census().N, rate: () => census().N / 5, step: () => Math.max(1, census().N / 32) },
    flip: { max: () => 1, rate: () => 0.45, step: () => 0.25 }
  };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 1.1, step: 1, t: 2,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => (S.scene === 'table' ? `${S.mode === 'pointer' ? 'δ ' : L('第 ', 'ROW ')}${Math.min(max, Math.floor(t + 1e-9))}${S.mode === 'pointer' ? '' : L(' 行', '')} <small>/ ${max}</small>`
      : S.scene === 'census' ? `${Math.min(max, Math.floor(t + 1e-9))} <small>/ ${max}</small>` : `${Math.round(t * 100)}% <small>f</small>`),
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = sc.step(); clock.setMax(sc.max(), true); clock.set(t == null ? clock.max : t);
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); if (sc === 'census' && S.n > 3) S.n = 3; fitClock(t); }
  const leave = () => cards.mark(null);
  /** Resize the catalog: keep the cells that stay, fill the new ones at random. */
  function resize(n) {
    S.rows = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (S.rows[i] && S.rows[i][j] != null ? S.rows[i][j] : rng() < 0.5)));
    S.n = n; S.labels = 'plain'; S.ellipsis = false;
  }
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const sizeChips = kit.chips($('sizeChips'), 'size', (v) => { leave(); resize(Number(v)); fitClock(); });
  const twistChips = kit.chips($('twistChips'), 'twist', (v) => { leave(); S.twist = v; fitClock(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); S.mode = v; if (S.scene !== 'table') S.scene = 'table'; sceneChips.set('table', true); fitClock(); });
  const predChips = kit.chips($('predChips'), 'pred', (v) => { S.pred = v; if (S.scene !== 'flip') { leave(); setScene('flip'); } else paint(); });
  function random() {
    leave();
    if (S.scene === 'flip') { S.P = S.P.map(() => rng() < 0.5); S.Q = S.Q.map(() => rng() < 0.5); }
    else if (S.mode === 'pointer' && S.scene === 'table') S.L = S.L.map(() => rng() < 0.5);
    else { S.rows = S.rows.map((r) => r.map(() => rng() < 0.5)); S.labels = S.labels === 'eval' ? 'eval' : 'plain'; S.ellipsis = false; if (S.scene === 'census') S.scene = 'table'; sceneChips.set(S.scene, true); }
    fitClock();
  }
  $('random').addEventListener('click', random);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('table'); }, 2: () => { leave(); setScene('census'); }, 3: () => { leave(); setScene('flip'); }, r: random });

  /* ---------- direct manipulation ---------- */
  function hit(x, y) {
    if (S.scene === 'table' && geo.table) {
      const g = geo.table, i = Math.floor((y - g.y0) / g.cs);
      if (S.mode === 'pointer') { if (i >= 0 && i < 4 && x >= g.xL && x < g.xL + g.cs) return { kind: 'L', i }; return null; }
      const j = Math.floor((x - g.x0) / g.cs);
      return i >= 0 && j >= 0 && i < g.n && j < g.n ? { kind: 'cell', i, j } : null;
    }
    if (S.scene === 'census' && geo.census) {
      const g = geo.census, c = Math.floor((x - g.gx) / g.pitchX), r = Math.floor((y - g.gy) / g.pitchY), q = r * g.cols + c;
      return c >= 0 && c < g.cols && r >= 0 && q < g.N ? { kind: 'tile', q } : null;
    }
    if (S.scene === 'flip' && geo.flip) {
      for (const ln of geo.flip.lanes) for (let s = 0; s < 4; s++) { const p = ln.pos(s); if (x >= p.x && x < p.x + geo.flip.cs && y >= p.y && y < p.y + geo.flip.cs) return { kind: 'state', lane: ln.key, x: s }; }
    }
    return null;
  }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), h = hit(ev.clientX - b.left, ev.clientY - b.top);
    if (!h) return;
    leave();
    if (h.kind === 'cell') { S.rows[h.i][h.j] = !S.rows[h.i][h.j]; S.ellipsis = false; fitClock(); }
    else if (h.kind === 'L') { S.L[h.i] = !S.L[h.i]; fitClock(); }
    else if (h.kind === 'tile') { const n = geo.census.n; S.rows = catalogOf(n, h.q); S.n = n; S.mode = 'diag'; S.labels = 'plain'; S.ellipsis = false; setScene('table'); }
    else if (h.kind === 'state' && h.lane !== 'X') { S.pred = h.lane; S[h.lane][h.x] = !S[h.lane][h.x]; fitClock(); }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    table2: { scene: 'table', mode: 'diag', rows: ['TF', 'TT'], twist: 'not', play: true, still: 'end' },
    census: { scene: 'census', mode: 'diag', n: 2, twist: 'not', play: true, still: 'end' },
    fixed: { scene: 'census', mode: 'diag', n: 2, twist: 'id', play: true, still: 'end' },
    landing: { scene: 'table', mode: 'diag', rows: ['TF', 'FF'], twist: 'id', play: true, still: 'end' },
    cantor3: { scene: 'table', mode: 'diag', rows: ['TFT', 'FFT', 'TTT'], twist: 'not', labels: 'stream', ellipsis: true, play: true, still: 'end' },
    evaluator: { scene: 'table', mode: 'diag', rows: ['FT', 'TT'], twist: 'not', labels: 'eval', play: true, still: 'end' },
    tarski: { scene: 'table', mode: 'pointer', L: 'FTFT', twist: 'not', play: true, still: 'end' },
    orbits: { scene: 'flip', P: 'TFTF', Q: 'TFFT', pred: 'P', play: true, still: 'end' },
    notflip: { scene: 'flip', P: 'TTFF', Q: 'TFFT', pred: 'P', play: true, still: 'end' }
  };
  const NOTES = {
    table2: ['两行 (T, F)、(T, T)，对角格都是 T。否定把它们翻成 F，得到 d = (F, F)：它在第 a₀ 格与第 a₀ 行不同，在第 a₁ 格与第 a₁ 行不同，所以不在目录里。', 'Rows (T, F) and (T, T); both diagonal cells are T. Negation flips them to F, so d = (F, F): it differs from row a₀ at column a₀ and from row a₁ at column a₁, so the catalog does not list it.'],
    census: ['把 16 张 2 × 2 布尔目录逐张检查：f 是否定时，没有一张目录的某一行等于它自己的 d。计数从头到尾都是 0。', 'Check the 16 Boolean catalogs of size 2 one by one: with negation, no catalog has a row equal to its own d. The count stays at 0 from start to finish.'],
    fixed: ['同样 16 张目录，扭转换成有不动点的恒等：有 12 张的某一行等于 d。去掉“无不动点”，逃逸就不再必然。', 'The same 16 catalogs with the identity, which has fixed points: 12 of them have a row equal to d. Without "no fixed point", escape is no longer forced.'],
    landing: ['f = id，两行 (T, F)、(F, F)：对角线是 (T, F)，正是第 a₀ 行。列出 d 的这一行，对角格 g(a₀, a₀) = T 被 f 保持不变：着陆发生在不动点上。', 'f = id with rows (T, F) and (F, F): the diagonal is (T, F), which is row a₀. The row that lists d has its diagonal cell g(a₀, a₀) = T kept by f: the landing happens at a fixed point.'],
    cantor3: ['三条历史 TFT、FFT、TTT 的前三步。对角读出 T、F、T，取反得到反历史流的前缀 F、T、F：它在第 h 步与第 h 条历史不同。目录往右往下都还在延续，每一步都一样。', 'The first three steps of the histories TFT, FFT, TTT. The diagonal reads T, F, T, and negation gives the anti-stream prefix F, T, F: at step h it differs from history h. The catalog goes on to the right and downward, and every step works the same way.'],
    evaluator: ['E(F) = δ₁ = (F, T)，E(T) = δ₃ = (T, T)。对角线 d(b) = ¬E(b)(b) = (T, F) = δ₂，不在 {δ₁, δ₃} 里。右侧四种行里目录只列出两种：两个求值器盖不住四个自映射。', 'E(F) = δ₁ = (F, T) and E(T) = δ₃ = (T, T). The diagonal d(b) = ¬E(b)(b) = (T, F) = δ₂ is not in {δ₁, δ₃}. Of the four rows on the right the catalog lists two: two evaluators cannot cover four endomaps.'],
    tarski: ['L(δ) = δ(T)：δ₀、δ₂ 的坐标都是 F，可 ¬δ(L(δ)) 在 δ₀ 是 T、在 δ₂ 是 F。同一条纤维里取值不同，没有函数 k 能让 ¬δ(L(δ)) = k(L(δ))。', 'L(δ) = δ(T): δ₀ and δ₂ both get the coordinate F, yet ¬δ(L(δ)) is T at δ₀ and F at δ₂. Two values in one fiber, so no function k gives ¬δ(L(δ)) = k(L(δ)).'],
    orbits: ['S_P = {x₀, x₂}、S_Q = {x₀, x₃} 都从每条轨道里取一个状态。沿 f 搬过去，P 与 Q 各自变成补集，P ⊕ Q（在 O₁ 上是 F，在 O₂ 上是 T）搬完不变。', 'S_P = {x₀, x₂} and S_Q = {x₀, x₃} each take one state from each orbit. Carried across f, P and Q each become their complements, while P ⊕ Q (F on O₁, T on O₂) is unchanged.'],
    notflip: ['S_P = {x₀, x₁} 把整条轨道 O₁ 都选了：搬过 f 它还是自己，不是补集，P 不翻转。前提一不成立，P ⊕ Q 搬完也变了。', 'S_P = {x₀, x₁} takes the whole orbit O₁: carried across f it is itself again, not its complement, so P does not flip. With that hypothesis gone, P ⊕ Q changes too.']
  };
  const FIGURE_NOTES = {
    table2: ['d = (F, F) 在每个对角格上都与那一行不同。', 'd = (F, F) differs from each row on its diagonal cell.'],
    census: ['16 张目录逐张查过，列出 d 的一张也没有。', 'All 16 catalogs checked: not one lists its d.'],
    fixed: ['换成恒等扭转，16 张里有 12 张列出 d。', 'With the identity twist, 12 of 16 list d.'],
    landing: ['列出 d 的第 a₀ 行，对角格 T 是 f 的不动点。', 'Row a₀ lists d; its diagonal cell T is a fixed point of f.'],
    cantor3: ['反历史流 F, T, F 在第 h 步与第 h 条历史不同。', 'The anti-stream F, T, F differs from history h at step h.'],
    evaluator: ['d = δ₂ 不在两个求值器 {δ₁, δ₃} 之中。', 'd = δ₂ is not among the two evaluators {δ₁, δ₃}.'],
    tarski: ['纤维 L = F 里 ¬δ(L(δ)) 取 T 也取 F。', 'In the fiber L = F, ¬δ(L(δ)) takes both T and F.'],
    orbits: ['横截集搬过 f 成补集，P ⊕ Q 不变。', 'Transversals cross f onto their complements; P ⊕ Q stays.'],
    notflip: ['整条轨道搬过 f 还是自己：不翻转。', 'A whole orbit crosses f onto itself: no flip.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.rows) { S.rows = p.rows.map(parse); S.n = S.rows.length; }
    if (p.n) { S.n = p.n; if (S.rows.length !== p.n) resize(p.n); }
    if (p.mode) S.mode = p.mode;
    if (p.twist) S.twist = p.twist;
    S.labels = p.labels || 'plain'; S.ellipsis = !!p.ellipsis;
    if (p.L) S.L = parse(p.L);
    if (p.P) { S.P = parse(p.P); S.Q = parse(p.Q); S.pred = p.pred; }
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the finished frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(p.from || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：点格子改写目录、换扭转、换场景、拖时间轴。随时可以再选一张卡。', 'Free play: click cells to rewrite the catalog, change the twist, switch scenes, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.DE_DEBUG = {
    get state() {
      const D = table(), C = census(), F = flip(), k = Math.min(C.N, Math.floor(clock.t + 1e-9));
      return { scene: S.scene, mode: S.mode, n: S.n, twist: S.twist, labels: S.labels, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        rows: S.mode === 'pointer' ? DEC.map(word) : S.rows.map(word), d: word(D.d), captured: D.captured || null, differ: D.differ || null, hamming: D.hamming || null, landing: D.landing,
        L: word(S.L), fibers: D.fibers ? D.fibers.map((fb) => ({ c: TF(fb.c), at: fb.at, vals: word(fb.vals), mixed: fb.mixed })) : null, answerable: D.answerable,
        census: { n: C.n, N: C.N, checked: k, listed: C.cum[k], total: C.cum[C.N] },
        flip: { P: word(S.P), Q: word(S.Q), xor: word(F.xor), pFlip: F.P.propFlip, pTransversal: F.P.transversal, pImage: F.P.image, pImageIsCompl: F.P.imageIsCompl,
          qFlip: F.Q.propFlip, qTransversal: F.Q.transversal, qImage: F.Q.image, qImageIsCompl: F.Q.imageIsCompl, xorInvariant: F.xorInvariant },
        hud: [$('hudBig').textContent, $('hudSub').textContent] };
    },
    /** The census as the page computed it: one entry per catalog, −1 or the first row that lists d. */
    censusList: () => Array.from(census().cap),
    set: (o) => { if (o.rows) { S.rows = o.rows.map(parse); S.n = S.rows.length; } if (o.twist) S.twist = o.twist; if (o.mode) S.mode = o.mode; if (o.L) S.L = parse(o.L); if (o.P) S.P = parse(o.P); if (o.Q) S.Q = parse(o.Q); if (o.n) { S.n = o.n; } fitClock(); },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates for pointer tests: a cell of the catalog, a cell of the column L(δ), a census tile, a state of a flip panel. */
    point: {
      cell: (i, j) => (geo.table ? at(geo.table.x0 + (j + 0.5) * geo.table.cs, geo.table.y0 + (i + 0.5) * geo.table.cs) : null),
      L: (i) => (geo.table && geo.table.xL ? at(geo.table.xL + geo.table.cs / 2, geo.table.y0 + (i + 0.5) * geo.table.cs) : null),
      tile: (q) => (geo.census ? at(geo.census.gx + (q % geo.census.cols + 0.5) * geo.census.pitchX, geo.census.gy + (Math.floor(q / geo.census.cols) + 0.5) * geo.census.pitchY) : null),
      state: (lane, x) => { const ln = geo.flip && geo.flip.lanes.find((l) => l.key === lane); if (!ln) return null; const p = ln.pos(x); return at(p.x + geo.flip.cs / 2, p.y + geo.flip.cs / 2); }
    }
  };
  /** Cover: Cantor's three histories, finished, with all eight possible rows beside them. */
  window.TRV_THUMB = () => { S.rows = PRESETS.cantor3.rows.map(parse); S.n = 3; S.mode = 'diag'; S.twist = 'not'; S.labels = 'stream'; S.ellipsis = true; setScene('table'); paint.now(); };
  cards.pick(cards.initial('table2'));   // a chapter may cite another card: ::: {.viz src="diagonal-escape" preset="cantor3"}
  booting = false;
  paint();
})();
