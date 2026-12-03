/* SEED//ITINERARY · 种子行程: the same appearance now, different futures, in three scenes.
     bits      X = 𝔽₂ × 𝔽₂ with q(s, e) = e, under the perfuming map F(s, e) = (s ⊕ e, s) or the absorbing map
               F̃(s, e) = (0, s): the state graph with one token per starting state, and the itinerary q(Fᵏx) of each
               starting state; the rail is the horizon n, and cells framed together still share their prefix
     quarters  V = ℝ⁴ with C x = x₁ and T x = (x₂, x₃, x₂, −x₄): the registers the N-step window sees, the readout words
               of u = (0, 1, 2, 9) and v = (0, 1, 5, −4), and ker_N; the quotient view removes hidden = span{e₄}
     alaya     Y = {y₁, y₂, y₃, c₀, c₁, c₂}: six tokens drain into the periodic core (iterated images), or two histories
               end at c₀ with different append-only ledgers
   Every number is computed here (itineraries, prefix classes, predecessor chains, rational Gaussian elimination,
   iterated images, all 64 state readouts). Colours: cyan periodic / seen / separated, magenta transient / hidden,
   dashed ink frames for rows that still agree, amber only for what is current (the tokens and the current column).
   Read-only probe for the browser suite: SI_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  /** Canvas text. o: size, face, weight, align, base, alpha. */
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** The largest font size from `sizes` at which str fits in w (0 if none). */
  function fit(ctx, str, w, sizes, f, weight) {
    for (const s of sizes) { ctx.font = `${weight ? weight + ' ' : ''}${s}px ${face(f)}`; if (ctx.measureText(str).width <= w) return s; }
    return 0;
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function head(ctx, x, y, ux, uy, h, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - ux * h - uy * h * 0.45, y - uy * h + ux * h * 0.45); ctx.lineTo(x - ux * h + uy * h * 0.45, y - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill();
  }
  function arrow(ctx, x0, y0, x1, y1, color, o) {
    o = o || {};
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1;
    ctx.strokeStyle = color; ctx.lineWidth = o.width || 1.6; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.setLineDash(o.dash || []);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
    head(ctx, x1, y1, dx / len, dy / len, Math.min(o.head || 8, len * 0.35), color); ctx.globalAlpha = 1;
  }

  /* ---------- finite maps ---------- */
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const iterate = (f, x, k) => { for (let i = 0; i < k; i++) x = f[x]; return x; };
  /** Least m ≥ 1 with fᵐ(x) = x, or 0 if x is not periodic (forward test). */
  function periodOf(f, x) { let y = f[x]; for (let m = 1; m <= f.length; m++) { if (y === x) return m; y = f[y]; } return 0; }
  const preimages = (f, y) => range(f.length).filter((z) => f[z] === y);
  /** Longest chain of predecessors ending at x, by a backward search; Infinity as soon as a backward path repeats a state. */
  function backDepth(f, x) {
    let inf = false;
    const go = (y, path) => {
      let best = 0;
      for (const z of preimages(f, y)) {
        if (path.has(z)) { inf = true; return 0; }
        path.add(z); best = Math.max(best, 1 + go(z, path)); path.delete(z);
        if (inf) return 0;
      }
      return best;
    };
    const d = go(x, new Set([x]));
    return inf ? Infinity : d;
  }
  /** Backward chains x = z₀ ← z₁ ← … ← z_K (f(z_{i+1}) = z_i) that extend at least `more` steps further back:
      how many, and whether every coordinate of them is periodic. */
  function backChains(f, x, K, more, periodic) {
    const prefixes = new Set();
    const walk = (y, k, path) => {
      path.push(y);
      if (k === K + more) prefixes.add(path.slice(0, K + 1).join());
      else for (const z of preimages(f, y)) walk(z, k + 1, path);
      path.pop();
    };
    walk(x, 0, []);
    return { count: prefixes.size, allPeriodic: [...prefixes].every((c) => c.split(',').every((s) => periodic[+s])) };
  }
  /** Labels of the classes of a key function, numbered by first appearance. */
  function classes(keys) { const seen = new Map(); return keys.map((k) => { if (!seen.has(k)) seen.set(k, seen.size); return seen.get(k); }); }
  const blocksOf = (lab) => { const by = new Map(); lab.forEach((c, x) => { if (!by.has(c)) by.set(c, []); by.get(c).push(x); }); return [...by.values()]; };
  const pairsOf = (lab) => { const out = []; for (let x = 0; x < lab.length; x++) for (let y = x + 1; y < lab.length; y++) if (lab[x] === lab[y]) out.push(`${x}-${y}`); return out; };
  const depthStr = (d) => (d === Infinity ? '∞' : String(d));

  /* ---------- scene 1: the two-bit perfuming system (chapter 3, worked example) ---------- */
  const BS = [[0, 0], [0, 1], [1, 0], [1, 1]];          // state index = 2s + e
  const bid = (s, e) => 2 * s + e;
  const BNAME = BS.map(([s, e]) => `(${s},${e})`);
  const qB = (x) => BS[x][1];
  const KB = 6, KCHK = 24;                              // the horizon of the rail; the length of the checks
  const ROWS = [0, 2, 1, 3];                            // tape rows (0,0), (1,0), (0,1), (1,1): the classes of q are contiguous
  const MAPS = {
    perfume: { sym: 'F', name: ['熏习', 'Perfuming'], formula: 'F(s, e) = (s ⊕ e, s)', f: BS.map(([s, e]) => bid(s ^ e, s)) },
    absorb: { sym: 'F̃', name: ['吸收', 'Absorbing'], formula: 'F̃(s, e) = (0, s)', f: BS.map(([s]) => bid(0, s)) }
  };
  function analyzeBits(Mo) {
    const f = Mo.f, n = f.length, xs = range(n);
    const itin = xs.map((x) => range(KCHK + 1).map((k) => qB(iterate(f, x, k))));
    const labAt = (N) => classes(xs.map((x) => itin[x].slice(0, N + 1).join('')));
    const lab = range(KB + 1).map(labAt), blocks = lab.map(blocksOf), pairs = lab.map(pairsOf);
    // pulled-back kernels (Fⁿ × Fⁿ)⁻¹ ker q and their running intersection
    const pull = range(KCHK + 1).map((N) => pairsOf(xs.map((x) => qB(iterate(f, x, N)))));
    let meet = pairsOf(xs.map(() => 0)), meetOk = 0;
    for (let N = 0; N <= KB; N++) { meet = meet.filter((p) => pull[N].includes(p)); if (meet.join() === pairsOf(labAt(N)).join()) meetOk++; }
    // the completion kernel, decided on the orbit of each pair under F × F (it repeats within |X|² steps)
    const completion = [];
    for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) {
      const seen = new Set(); let a = x, b = y, same = true;
      while (!seen.has(`${a},${b}`)) { seen.add(`${a},${b}`); if (qB(a) !== qB(b)) { same = false; break; } a = f[a]; b = f[b]; }
      if (same) completion.push(`${x}-${y}`);
    }
    let meetAll = pairsOf(xs.map(() => 0)); for (let N = 0; N <= n * n; N++) meetAll = meetAll.filter((p) => pull[N].includes(p));
    let shiftOk = 0; xs.forEach((x) => { for (let k = 0; k < KCHK; k++) if (itin[f[x]][k] === itin[x][k + 1]) shiftOk++; });
    const headOk = xs.every((x) => itin[x][0] === qB(x));
    const period = xs.map((x) => periodOf(f, x)), depth = xs.map((x) => backDepth(f, x));
    const contiguous = lab.every((l) => blocksOf(l).every((b) => { const r = b.map((x) => ROWS.indexOf(x)).sort((u, v) => u - v); return r[r.length - 1] - r[0] === r.length - 1; }));
    return { n, itin, lab, blocks, pairs, total: n * (n - 1) / 2, meetOk, completion, completionEq: meetAll.join() === completion.join(), shiftOk, shiftOf: n * KCHK, headOk,
      period, depth, agree: xs.every((x) => (depth[x] === Infinity) === (period[x] > 0)), contiguous };
  }
  Object.values(MAPS).forEach((Mo) => { Mo.A = analyzeBits(Mo); });

  /* ---------- scene 2: the four quarters on ℝ⁴ (section 3.1, worked example) ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Q = (n, d) => { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const qadd = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), qmul = (a, b) => Q(a[0] * b[0], a[1] * b[1]), qdiv = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
  /** Reduced row echelon form over the rationals: the nonzero rows and the pivot columns. */
  function rref(rows, n) {
    const M = rows.map((r) => r.map((v) => Q(v))), m = M.length, piv = [];
    let r = 0;
    for (let c = 0; c < n && r < m; c++) {
      let p = r; while (p < m && M[p][c][0] === 0) p++;
      if (p === m) continue;
      [M[r], M[p]] = [M[p], M[r]];
      const inv = M[r][c]; M[r] = M[r].map((v) => qdiv(v, inv));
      for (let i = 0; i < m; i++) if (i !== r && M[i][c][0] !== 0) { const k = M[i][c]; M[i] = M[i].map((v, j) => qadd(v, qmul(Q(-k[0], k[1]), M[r][j]))); }
      piv.push(c); r++;
    }
    return { R: M.slice(0, r), piv };
  }
  const rank = (rows, n) => rref(rows, n).piv.length;
  function nullspace(rows, n) {
    const { R, piv } = rref(rows, n);
    return range(n).filter((c) => !piv.includes(c)).map((fc) => {
      const v = range(n).map(() => 0); v[fc] = 1;
      R.forEach((row, i) => { v[piv[i]] = -row[fc][0] / row[fc][1]; });
      return v;
    });
  }
  const DIM = 4;
  const TM = [[0, 1, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, -1]];   // (T x)_i = Σ_j TM[i][j] x_j
  const CM = [1, 0, 0, 0];
  const applyT = (M, x) => M.map((row) => row.reduce((s, a, j) => s + a * x[j], 0));
  const rowT = (r) => range(DIM).map((j) => r.reduce((s, a, i) => s + a * TM[i][j], 0));
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  const U = [0, 1, 2, 9], V = [0, 1, 5, -4];
  const KQ = 4, NCHK = 8;
  const REG = [['醒 · 当下', 'waking · now'], ['梦 · 一步之后', 'dream · one step on'], ['熟睡 · 种子', 'deep sleep · seed'], ['噪声', 'noise']];
  const SUB = ['₁', '₂', '₃', '₄'], SUP = ['⁰', '¹', '²', '³', '⁴', '⁵', '⁶'];
  const QA = (() => {
    const rows = [CM.slice()]; for (let k = 1; k <= NCHK; k++) rows.push(rowT(rows[k - 1]));   // C Tᵏ as row vectors
    const W = (N) => rows.slice(0, N + 1);
    const ranks = range(NCHK + 1).map((N) => rank(W(N), DIM)), dims = ranks.map((r) => DIM - r);
    const unit = (i) => range(DIM).map((j) => (j === i ? 1 : 0));
    const seen = range(NCHK + 1).map((N) => range(DIM).map((i) => rank([...W(N), unit(i)], DIM) === ranks[N]));
    const word = (x, N) => { const out = []; let y = x.slice(); for (let k = 0; k <= N; k++) { out.push(dot(CM, y)); y = applyT(TM, y); } return out; };
    const wordU = word(U, NCHK), wordV = word(V, NCHK);
    let sepAt = -1; for (let k = 0; k <= NCHK; k++) if (wordU[k] !== wordV[k]) { sepAt = k; break; }
    const diff = U.map((u, i) => u - V[i]), diffIn = range(NCHK + 1).map((N) => W(N).every((r) => dot(r, diff) === 0));
    const rowsAgree = [U, V, ...range(DIM).map(unit)].every((x) => range(NCHK + 1).every((k) => dot(rows[k], x) === word(x, NCHK)[k]));
    let restrictOk = true;
    for (const x of [U, V]) for (let M = 0; M <= KQ; M++) for (let N = 0; N <= M; N++) if (word(x, M).slice(0, N + 1).join() !== word(x, N).join()) restrictOk = false;
    const antitone = range(NCHK).every((N) => dims[N + 1] <= dims[N] && rank([...W(N), ...W(N + 1)], DIM) === ranks[N + 1]);
    const refinesSteps = range(NCHK + 1).every((N) => range(N + 1).every((i) => rank([...W(N), rows[i]], DIM) === ranks[N]));
    const stepDims = rows.map((r) => DIM - rank([r], DIM));
    let stableAt = -1; for (let m = 0; m < NCHK; m++) if (ranks[m] === ranks[m + 1]) { stableAt = m; break; }
    const staysStable = stableAt >= 0 && range(NCHK + 1).every((N) => N < stableAt || dims[N] === dims[stableAt]);
    const hidden = nullspace(W(NCHK), DIM);
    const invariant = hidden.every((h) => W(NCHK).every((r) => dot(r, applyT(TM, h)) === 0));
    // the quotient: hidden = span{e₄}, so V/hidden has the coordinates (x₁, x₂, x₃); T descends iff its first three
    // outputs ignore x₄, and then T̃ is the upper-left 3 × 3 block
    const hiddenIsE4 = hidden.length === 1 && hidden[0].every((v, i) => (i === 3 ? v !== 0 : v === 0));
    const descends = range(3).every((i) => TM[i][3] === 0);
    const TQ = range(3).map((i) => range(3).map((j) => TM[i][j]));
    const proj = (x) => x.slice(0, 3);
    const wordQ = (x, N) => { const out = []; let y = proj(x); for (let k = 0; k <= N; k++) { out.push(y[0]); y = applyT(TQ, y); } return out; };
    const factorOk = [U, V, ...range(DIM).map(unit)].every((x) => wordQ(x, NCHK).join() === word(x, NCHK).join());
    const kerDesc = range(NCHK + 1).map((N) => {
      const { R } = rref(W(N), DIM);
      const units = R.every((row) => row.filter((v) => v[0] !== 0).length === 1);
      return units ? R.map((row) => `x${SUB[row.findIndex((v) => v[0] !== 0)]}`).join(' = ') + ' = 0' : '';
    });
    return { rows, ranks, dims, seen, wordU, wordV, sepAt, diff, diffIn, rowsAgree, restrictOk, antitone, refinesSteps, stepDims, stableAt, staysStable,
      hidden, invariant, hiddenIsE4, descends, TQ, factorOk, kerDesc, wordQU: wordQ(U, KQ), wordQV: wordQ(V, KQ) };
  })();

  /* ---------- scene 3: the six-state storehouse (section 3.2, worked example) ---------- */
  const YN = ['y₁', 'y₂', 'y₃', 'c₀', 'c₁', 'c₂'];
  const FY = [1, 2, 3, 4, 5, 3];
  const KA = 6, KCH = 12;
  const H1 = [0, 1, 2, 3], H2 = [3, 4, 5, 3];          // y₁ → y₂ → y₃ → c₀ and c₀ → c₁ → c₂ → c₀
  const AA = (() => {
    const n = FY.length, xs = range(n);
    const ranges = range(KCH + 1).map((t) => [...new Set(xs.map((x) => iterate(FY, x, t)))].sort((a, b) => a - b));
    const cards = ranges.map((r) => r.length);
    const period = xs.map((x) => periodOf(FY, x)), periodic = period.map((p) => p > 0), core = xs.filter((x) => periodic[x]);
    const isCore = (r) => r.join() === core.join();
    let firstCore = -1; for (let t = 0; t <= KCH; t++) if (isCore(ranges[t])) { firstCore = t; break; }
    const antitone = range(KCH).every((t) => cards[t + 1] <= cards[t] && ranges[t + 1].every((y) => ranges[t].includes(y)));
    const stableOk = range(KCH + 1).every((t) => t < n || isCore(ranges[t]));
    const depth = xs.map((x) => backDepth(FY, x));
    const chains = xs.map((x) => backChains(FY, x, KCH, n, periodic));
    const validHist = [H1, H2].every((H) => range(H.length - 1).every((t) => FY[H[t]] === H[t + 1]));
    const ledger = (H, t) => H.slice(0, t);
    const prefixOk = [H1, H2].every((H) => range(H.length - 1).every((t) => ledger(H, t).every((s, i) => ledger(H, t + 1)[i] === s)));
    const readouts = range(1 << n);                     // every map Y → Bool, as a bit mask
    const sepCount = range(H1.length).map((t) => readouts.filter((m) => (m >> H1[t] & 1) !== (m >> H2[t] & 1)).length);
    const q2 = (lam) => lam.includes(0);
    const q2s = range(H1.length).map((t) => [q2(ledger(H1, t)), q2(ledger(H2, t))]);
    return { n, ranges, cards, period, periodic, core, firstCore, antitone, stableOk, depth, chains, agree: xs.every((x) => (depth[x] === Infinity) === periodic[x]),
      validHist, prefixOk, readouts: readouts.length, sepCount, q2s, ledgers: range(H1.length).map((t) => [ledger(H1, t), ledger(H2, t)]) };
  })();

  /* ---------- state of the page ---------- */
  const S = { scene: 'bits', map: 'perfume', view: 'full', mode: 'core' };
  let geo = {};
  const step = () => Math.floor(clock.t + 1e-9);
  const variant = () => (S.scene === 'bits' ? S.map : S.scene === 'quarters' ? S.view : S.mode);
  const SC = {
    bits: { max: () => KB, rate: () => 1.1, start: () => 0 },
    quarters: { max: () => KQ, rate: () => 0.8, start: () => 0 },
    alaya: { max: () => (S.mode === 'core' ? KA : H1.length - 1), rate: () => (S.mode === 'core' ? 1 : 0.8), start: () => 0 }
  };

  /* ---------- drawing helpers: state graph, tokens, tapes ---------- */
  function loop(ctx, x, y, nr, color, dash, w) {
    const lr = nr * 0.62, cx = x, cy = y - nr - lr * 0.72, a0 = Math.PI * 0.72, a1 = Math.PI * 2.28;
    ctx.strokeStyle = color; ctx.lineWidth = w || 1.6; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.arc(cx, cy, lr, a0, a1); ctx.stroke(); ctx.setLineDash([]);
    head(ctx, cx + lr * Math.cos(a1), cy + lr * Math.sin(a1), -Math.sin(a1), Math.cos(a1), 4 + 2 * (w || 1.6), color);
  }
  /** A functional graph: edges x → f(x) (cyan from periodic states, dashed magenta from transient ones), then the nodes. */
  function drawGraph(ctx, G, f, periodic, o) {
    o = o || {};
    const lw = o.width || 1.6, z = o.z || 1;
    f.forEach((y, x) => {
      const c = periodic[x] ? P.cyan : P.magenta, dash = periodic[x] ? [] : [5 * lw / 1.6, 4 * lw / 1.6], [x0, y0] = G.pos[x], [x1, y1] = G.pos[y];
      if (y === x) { loop(ctx, x0, y0, G.nr, c, dash, lw); return; }
      const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
      arrow(ctx, x0 + ux * (G.nr + 2), y0 + uy * (G.nr + 2), x1 - ux * (G.nr + 4), y1 - uy * (G.nr + 4), c, { dash, width: lw, head: 5 + 2 * lw });
    });
    f.forEach((_, x) => {
      const [px, py] = G.pos[x], c = periodic[x] ? P.cyan : P.magenta, a = o.occupied && !o.occupied.has(x) ? 0.38 : 1;
      ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(px, py, G.nr, 0, kit.TAU); ctx.fillStyle = P.stage; ctx.fill();
      ctx.fillStyle = TRV.alpha(c, 0.1); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = lw + 0.2; ctx.setLineDash(periodic[x] ? [] : [4 * lw / 1.6, 3 * lw / 1.6]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      if (o.labels) { const s = fit(ctx, o.labels[x], G.nr * 2 - 4, [17, 16, 15, 14, 13, 12, 11, 10, 9].filter((v) => v <= 13 * z + 0.5), 'data', 600); if (s) text(ctx, o.labels[x], px, py + 0.5, P.ink, { size: s, weight: 600, align: 'center', alpha: a }); }
      if (o.depth) {
        const side = G.side && G.side[x], str = `←${depthStr(o.depth[x])}`, size = Math.round(12 * z), al = { size, weight: 600, alpha: Math.max(a, 0.75) };
        if (side === 'right') text(ctx, str, px + G.nr + 12 * z, py, c, { ...al, align: 'left' });
        else if (side === 'left') text(ctx, str, px - G.nr - 6 * z, py, c, { ...al, align: 'right' });
        else text(ctx, str, px, py + G.nr + 11 * z, c, { ...al, align: 'center' });
      }
    });
  }
  /** Token of start x at rail time t: on the rim of the node Fᵏ(x), at an angle fixed by the start, sliding to Fᵏ⁺¹(x). */
  function tokenAt(G, f, x, t, n) {
    const k = Math.floor(t + 1e-9), fr = TRV.still ? 0 : TRV.smooth(clamp(t - k, 0, 1)), a = iterate(f, x, k), b = f[a];
    const ang = -Math.PI / 2 + (x + 0.5) * kit.TAU / n, rim = (s) => [G.pos[s][0] + Math.cos(ang) * G.nr, G.pos[s][1] + Math.sin(ang) * G.nr];
    const A = rim(a), B = rim(b);
    return [A[0] + (B[0] - A[0]) * fr, A[1] + (B[1] - A[1]) * fr];
  }
  function drawToken(ctx, p, r) {
    ctx.save(); ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.fillStyle = P.amber;
    ctx.beginPath(); ctx.arc(p[0], p[1], r || 4.5, 0, kit.TAU); ctx.fill(); ctx.restore();
  }
  /** A tape: rows of cells. spec: rows [{label, cells: [{v, kind, color, fill, stroke, dash}]}] with kind one/zero/num/name/none;
      cur (column); joins [{col, r0, r1}]; split [{col, row}] (cyan: separated in this column); head (column labels), headH and
      headColor (column → colour); gap (between cells); gapAt (extra space before that column). */
  function drawTape(ctx, A, spec) {
    const cols = spec.rows[0].cells.length, rowsN = spec.rows.length, headH = spec.head ? spec.headH || 22 : 0, gap = spec.gap || 6, gapX = spec.gapAt != null ? 14 : 0;
    ctx.font = `600 12px ${face('data')}`;
    const lw = Math.max(...spec.rows.map((r) => ctx.measureText(r.label).width)) + 12;
    const cw = Math.max(12, Math.min(spec.maxW || 46, (A.w - lw - gapX - (cols - 1) * gap) / cols));
    const ch = Math.max(12, Math.min(spec.maxH || 40, (A.h - headH - (rowsN - 1) * gap) / rowsN));
    const used = lw + gapX + cols * cw + (cols - 1) * gap, x0 = A.x + Math.max(0, (A.w - used) / 2), y0 = A.y + headH + Math.max(0, (A.h - headH - rowsN * ch - (rowsN - 1) * gap) / 2);
    const cx = (c) => x0 + lw + c * (cw + gap) + (spec.gapAt != null && c >= spec.gapAt ? gapX : 0), ry = (r) => y0 + r * (ch + gap);
    const size = Math.max(9, Math.min(spec.font || 14, ch * 0.42, cw * 0.4));
    if (spec.head) spec.head.forEach((h, c) => { if (h) { const s = fit(ctx, h, cw + gap, [10, 9, 8], 'data') || 8; text(ctx, h, cx(c) + cw / 2, y0 - headH * 0.68, (spec.headColor && spec.headColor(c)) || P.dim, { size: s, align: 'center' }); } });
    spec.rows.forEach((row, r) => {
      text(ctx, row.label, x0 + lw - 10, ry(r) + ch / 2, row.color || P.ink, { size: Math.min(12, size), weight: 600, align: 'right' });
      row.cells.forEach((cell, c) => {
        const x = cx(c), y = ry(r);
        rrect(ctx, x, y, cw, ch, 4);
        if (cell.kind === 'none') { ctx.strokeStyle = cell.stroke || P.faint; ctx.setLineDash([3, 3]); ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]); return; }
        if (cell.kind === 'one') { ctx.fillStyle = TRV.alpha(P.sigma, 0.85); ctx.fill(); text(ctx, cell.v, x + cw / 2, y + ch / 2 + 0.5, P.stage, { size, weight: 700, align: 'center' }); return; }
        ctx.fillStyle = cell.fill || TRV.alpha(P.lineHot, 0.25); ctx.fill(); ctx.strokeStyle = cell.stroke || P.lineHot; ctx.lineWidth = cell.stroke ? 1.4 : 1; ctx.setLineDash(cell.dash ? [4, 3] : []); ctx.stroke(); ctx.setLineDash([]);
        const s = fit(ctx, cell.v, cw - 4, [size, size - 1, size - 2, 9, 8], 'data', 600);
        if (s) text(ctx, cell.v, x + cw / 2, y + ch / 2 + 0.5, cell.color || P.ink, { size: s, weight: 600, align: 'center' });
      });
    });
    (spec.split || []).forEach(({ col, row }) => { rrect(ctx, cx(col) - 1.5, ry(row) - 1.5, cw + 3, ch + 3, 5); ctx.strokeStyle = P.cyan; ctx.lineWidth = 2; ctx.stroke(); });
    (spec.joins || []).forEach(({ col, r0, r1 }) => {
      rrect(ctx, cx(col) - 3.5, ry(r0) - 3.5, cw + 7, ry(r1) + ch - ry(r0) + 7, 6); ctx.strokeStyle = P.ink; ctx.globalAlpha = 0.9; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    });
    if (spec.cur != null && spec.cur >= 0) { rrect(ctx, cx(spec.cur) - 6, y0 - 6, cw + 12, rowsN * ch + (rowsN - 1) * gap + 12, 8); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke(); }
    return { x0, y0, cw, ch, lw, cx, ry, bottom: ry(rowsN - 1) + ch, right: cx(cols - 1) + cw };
  }
  /** Joins (rows that still share a prefix up to each column) and splits (rows that became alone in that column). */
  function joinsOf(labsByCol, order) {
    const joins = [], split = [];
    labsByCol.forEach((lab, col) => {
      const groups = new Map(); order.forEach((x, r) => { const c = lab[x]; if (!groups.has(c)) groups.set(c, []); groups.get(c).push(r); });
      groups.forEach((rs) => { if (rs.length > 1) joins.push({ col, r0: Math.min(...rs), r1: Math.max(...rs) }); });
      if (col > 0) {
        const prev = labsByCol[col - 1];
        order.forEach((x, r) => { const now = order.filter((y) => lab[y] === lab[x]).length, before = order.filter((y) => prev[y] === prev[x]).length; if (now === 1 && before > 1) split.push({ col, row: r }); });
      }
    });
    return { joins, split };
  }
  const wideLayout = (area) => area.w >= 500;
  /** Larger marks on a large stage. */
  const zoomOf = (area) => clamp(Math.min(area.w / 560, area.h / 300), 1, 1.6);
  function splitArea(area, frac, gapX, gapY) {
    if (wideLayout(area)) { const w1 = area.w * frac; return [{ x: area.x, y: area.y, w: w1, h: area.h }, { x: area.x + w1 + gapX, y: area.y, w: area.w - w1 - gapX, h: area.h }]; }
    const h1 = area.h * 0.5; return [{ x: area.x, y: area.y, w: area.w, h: h1 }, { x: area.x, y: area.y + h1 + gapY, w: area.w, h: area.h - h1 - gapY }];
  }

  /* ---------- scene 1: drawing ---------- */
  function bitsGraph(map, g, z) {
    const nr = clamp(Math.min(g.w * 0.1, g.h * 0.16), 14, 25 * z), y0 = g.y, h = g.h - 18 * z;
    if (map === 'perfume') {
      const R = Math.min(g.w * 0.23, h * 0.34), cx = g.x + g.w * 0.66, cy = y0 + h * 0.56;
      const at = (deg) => [cx + R * Math.cos(deg * Math.PI / 180), cy + R * Math.sin(deg * Math.PI / 180)];
      return { nr, pos: { 0: [g.x + Math.max(nr + 8, g.w * 0.14), cy], 1: at(-90), 2: at(30), 3: at(150) } };
    }
    return { nr, pos: { 2: [g.x + Math.max(nr + 6, g.w * 0.12), y0 + h * 0.26], 3: [g.x + Math.max(nr + 6, g.w * 0.12), y0 + h * 0.84], 1: [g.x + g.w * 0.5, y0 + h * 0.56], 0: [g.x + g.w - Math.max(nr + 8, g.w * 0.13), y0 + h * 0.56] } };
  }
  /** A narrow stage: the graph lies flat in a band about 74 px high, the depth badges beside the nodes where below has no room. */
  function bitsGraphNarrow(map, g) {
    const nr = 17, cy = g.y + g.h / 2, d = Math.max(nr + 4, g.h / 2 - nr - 2), x = (f) => g.x + g.w * f;
    if (map === 'perfume') return { nr, side: { 1: 'left', 2: 'right', 3: 'right' }, pos: { 0: [g.x + nr + 6, cy], 1: [x(0.42), cy - d], 2: [x(0.86), cy - d], 3: [x(0.64), cy + d] } };
    return { nr, side: { 2: 'left', 3: 'left' }, pos: { 2: [g.x + nr + 26, cy - d], 3: [g.x + nr + 26, cy + d], 1: [x(0.5), cy], 0: [x(0.84), cy] } };
  }
  function drawBits(ctx, area, words, t) {
    const Mo = MAPS[S.map], A = Mo.A, k = clamp(Math.floor(t + 1e-9), 0, KB);
    const z = zoomOf(area), wide = wideLayout(area);
    // narrow: the tape takes what the graph band leaves, and drops its column heads when four rows would not fit under them
    const th = clamp(area.h - 80, 60, 108), heads = wide || th >= 16 + 4 * 12 + 12;
    const [gA, tA] = wide ? splitArea(area, 0.4, 26, 12) : [{ x: area.x, y: area.y, w: area.w, h: area.h - th - 6 }, { x: area.x, y: area.y + area.h - th, w: area.w, h: th }];
    const G = wide ? bitsGraph(S.map, gA, z) : bitsGraphNarrow(S.map, gA);
    drawGraph(ctx, G, Mo.f, A.period.map((p) => p > 0), { labels: BNAME, depth: words ? A.depth : null, z, width: 1.6 * Math.sqrt(z) });
    const toks = range(A.n).map((x) => tokenAt(G, Mo.f, x, t, A.n));
    toks.forEach((p) => drawToken(ctx, p, 4.5 * Math.sqrt(z)));
    const { joins, split } = joinsOf(A.lab.slice(0, k + 1), ROWS);
    const head = range(KB + 1).map((c) => `k=${c}`);
    const tape = drawTape(ctx, tA, {
      rows: ROWS.map((x) => ({ label: BNAME[x], cells: range(KB + 1).map((c) => (c > k ? { kind: 'none' } : { v: String(A.itin[x][c]), kind: A.itin[x][c] ? 'one' : 'zero' })) })),
      cur: k, joins, split, head: words && heads ? head : null, headH: wide ? 22 : 16, gap: wide ? 6 : 4, maxW: 40 * z, maxH: wide ? 36 * z : 20, font: 14 * z
    });
    return { G, toks, tape: { x0: tape.x0, y0: tape.y0, cw: tape.cw, ch: tape.ch }, k };
  }

  /* ---------- scene 2: drawing ---------- */
  /** The kernel of the window and its dimension history, under the tape, as far as the area has room. */
  function kernelLines(ctx, A, N, y, maxY, z) {
    const dims = QA.dims.slice(0, N + 1).map((d, i) => (i ? (d < QA.dims[i - 1] ? ' ⊋ ' : ' = ') : '') + d).join('');
    const l1 = `ker${['₀', '₁', '₂', '₃', '₄'][N]} = {${QA.kerDesc[N]}} · dim ${QA.dims[N]}`, l2 = L(`维数 ${dims}`, `dim ${dims}`);
    const s1 = fit(ctx, l1, A.w - 4, [14, 13, 12, 11, 10, 9].filter((v) => v <= 12 * z), 'data'), s2 = fit(ctx, l2, A.w - 4, [13, 12, 11, 10, 9].filter((v) => v <= 11 * z), 'data');
    if (s1 && y + 20 + s1 / 2 <= maxY) text(ctx, l1, A.x + A.w / 2, y + 20, P.magenta, { size: s1, align: 'center' });
    if (s1 && s2 && y + 39 + s2 / 2 <= maxY) text(ctx, l2, A.x + A.w / 2, y + 39, P.dim, { size: s2, align: 'center' });
  }
  /** A narrow stage: one table. The registers x₁ … x₄ of u and v (cyan: seen by the window, dashed magenta: not yet seen),
      then, after a gap, the readout words C Tᵏ of u and v. The formula of T above it carries the wiring. */
  function drawQuartersNarrow(ctx, area, N, quot) {
    const seen = QA.seen[N], off = 4, maxY = area.y + area.h + 8;
    let y = area.y + Math.max(0, (area.h - 160) * 0.4);   // a tall narrow stage (a phone) keeps the table near the middle
    const f = quot ? 'V/hidden ≅ ℝ³ · T̃(x₁, x₂, x₃) = (x₂, x₃, x₂)' : 'T x = (x₂, x₃, x₂, −x₄) · C x = x₁', s = fit(ctx, f, area.w - 4, [12, 11, 10, 9], 'data');
    if (s) { text(ctx, f, area.x + 2, y + 7, P.sigma, { size: s }); y += 18; }
    const labs = range(KQ + 1).map((c) => classes([QA.wordU.slice(0, c + 1).join(), QA.wordV.slice(0, c + 1).join()]));
    const { joins, split } = joinsOf(labs.slice(0, N + 1), [0, 1]), shift = (o) => ({ ...o, col: o.col + off });
    const reg = (x, i) => {
      const c = seen[i] ? P.cyan : P.magenta, differ = U[i] !== V[i];
      if (quot && i === 3) return { kind: 'none', stroke: P.magenta };
      return { v: String(x[i]), kind: 'num', color: differ ? c : null, fill: differ ? TRV.alpha(c, 0.18) : null, stroke: c, dash: !seen[i] };
    };
    const rows = [[quot ? '[u]' : 'u', U, QA.wordU], [quot ? '[v]' : 'v', V, QA.wordV]].map(([label, x, w]) => ({
      label, cells: [...range(4).map((i) => reg(x, i)), ...range(KQ + 1).map((c) => (c > N ? { kind: 'none' } : { v: String(w[c]), kind: 'num' }))]
    }));
    const head = [...range(4).map((i) => (quot && i === 3 ? 'e₄' : `x${SUB[i]}`)), 'C', 'CT', 'CT²', 'CT³', 'CT⁴'];
    const tape = drawTape(ctx, { x: area.x, y, w: area.w, h: clamp(area.y + area.h - y - 40, 60, 88) }, {
      rows, head, headColor: (c) => (c < off ? (seen[c] ? P.cyan : P.magenta) : null), gapAt: off,
      cur: N + off, joins: joins.map(shift), split: split.map(shift), maxW: 34, maxH: 30, font: 13
    });
    kernelLines(ctx, area, N, tape.bottom, maxY, 1);
    return { N, tape: { x0: tape.x0, y0: tape.y0, cw: tape.cw, ch: tape.ch } };
  }
  function drawQuarters(ctx, area, words, t) {
    const N = clamp(Math.floor(t + 1e-9), 0, KQ), quot = S.view === 'quot';
    if (!wideLayout(area)) return drawQuartersNarrow(ctx, area, N, quot);
    const [rA, tA] = splitArea(area, 0.5, 28, 14);
    const z = zoomOf(area), nReg = quot ? 3 : 4, headH = words ? 40 : 0, arrowM = 44;
    const rh = Math.min(48 * z, (rA.h - headH - (nReg - 1) * 8 - (quot ? 30 : 0)) / nReg), bx = rA.x + arrowM, bw = Math.min(rA.w - arrowM - 40, 300 * z);
    const by = (i) => rA.y + headH + i * (rh + 8);
    if (words) {
      const f = quot ? 'V/hidden ≅ ℝ³ · T̃(x₁, x₂, x₃) = (x₂, x₃, x₂)' : 'T x = (x₂, x₃, x₂, −x₄) · C x = x₁';
      const s = fit(ctx, f, rA.w - 4, [13, 12, 11, 10, 9].filter((v) => v <= 12 * z), 'data');
      if (s) text(ctx, f, rA.x + 2, rA.y + 8, P.sigma, { size: s });
    }
    // the wiring of T on the left margin: x₂ → x₁, x₃ → x₂, x₂ → x₃, x₄ → −x₄
    const wire = (from, to, bulge) => {
      const y0 = by(from) + rh / 2, y1 = by(to) + rh / 2, xL = bx - 2;
      ctx.strokeStyle = P.dim; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(xL, y0); ctx.bezierCurveTo(xL - bulge, y0, xL - bulge, y1, xL - 4, y1); ctx.stroke();
      head(ctx, xL, y1, 1, 0, 6, P.dim);
    };
    const bulge = arrowM - 8;
    wire(1, 0, bulge * 0.55); wire(2, 1, bulge * 0.55); wire(1, 2, bulge);
    const seen = QA.seen[N], valW = Math.min(34 * z, bw * 0.16);
    range(nReg).forEach((i) => {
      const y = by(i), ok = seen[i], c = ok ? P.cyan : P.magenta, differ = U[i] !== V[i];
      rrect(ctx, bx, y, bw, rh, 7); ctx.fillStyle = TRV.alpha(c, 0.07); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.setLineDash(ok ? [] : [6, 4]); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, `x${SUB[i]}`, bx + 10, y + rh / 2, c, { size: Math.min(16, rh * 0.42), weight: 700, face: 'display' });
      if (words) { const g = L(...REG[i]), s = fit(ctx, g, bw - 2 * valW - 40 * z - 16, [13, 12, 11, 10, 9].filter((v) => v <= 11 * z), 'body'); if (s) text(ctx, g, bx + 40 * z, y + rh / 2, P.dim, { size: s, face: 'body' }); }
      [U[i], V[i]].forEach((v, j) => {
        const vx = bx + bw - (2 - j) * (valW + 4) - 2, vh = Math.min(26 * z, rh - 10);
        rrect(ctx, vx, y + (rh - vh) / 2, valW, vh, 4); ctx.fillStyle = differ ? TRV.alpha(c, 0.18) : TRV.alpha(P.lineHot, 0.3); ctx.fill();
        text(ctx, String(v), vx + valW / 2, y + rh / 2 + 0.5, differ ? c : P.ink, { size: Math.min(12 * z, rh * 0.34), weight: 600, align: 'center' });
      });
    });
    if (words) ['u', 'v'].forEach((s, j) => text(ctx, quot ? `[${s}]` : s, bx + bw - (2 - j) * (valW + 4) - 2 + valW / 2, by(0) - 8, P.dim, { size: 11, align: 'center' }));
    if (!quot) { // x₄ → −x₄
      const y = by(3) + rh / 2, xL = bx - 2;
      ctx.strokeStyle = P.dim; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(xL, y - 7); ctx.bezierCurveTo(xL - bulge * 0.7, y - 16, xL - bulge * 0.7, y + 16, xL - 4, y + 7); ctx.stroke();
      head(ctx, xL, y + 7, 1, 0, 6, P.dim);
      text(ctx, '−', xL - bulge * 0.55 - 6, y, P.dim, { size: 12, align: 'center', weight: 700 });
    } else {
      const y = by(3) - 2, s = 'hidden = span{e₄}';
      rrect(ctx, bx, y, bw, 24, 6); ctx.strokeStyle = P.magenta; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.4; ctx.stroke(); ctx.setLineDash([]);
      text(ctx, s, bx + bw / 2, y + 12.5, P.magenta, { size: 11, align: 'center', weight: 600 });
    }
    if (words) { const y = by(0) + rh / 2; arrow(ctx, bx + bw + 6, y, tA.x - 8, y, P.dim, { width: 1.3 }); text(ctx, 'C', (bx + bw + tA.x) / 2, y - 9, P.dim, { size: 11, align: 'center', weight: 600 }); }
    // the readout words of u and v
    const labs = range(KQ + 1).map((c) => classes([QA.wordU.slice(0, c + 1).join(), QA.wordV.slice(0, c + 1).join()]));
    const { joins, split } = joinsOf(labs.slice(0, N + 1), [0, 1]);
    const textH = words ? 50 : 0, tapeA = { x: tA.x, y: Math.max(tA.y, by(0) + rh / 2 - 50 * z), w: tA.w, h: Math.min(tA.h - textH, 120 * z) };
    const tape = drawTape(ctx, tapeA, {
      rows: [[quot ? '[u]' : 'u', QA.wordU], [quot ? '[v]' : 'v', QA.wordV]].map(([label, w]) => ({ label, cells: range(KQ + 1).map((c) => (c > N ? { kind: 'none' } : { v: String(w[c]), kind: 'num' })) })),
      cur: N, joins, split, head: words ? ['C', 'CT', 'CT²', 'CT³', 'CT⁴'] : null, maxW: 44 * z, maxH: 36 * z, font: 14 * z
    });
    if (words) kernelLines(ctx, tA, N, tape.bottom, area.y + area.h + 8, z);
    return { N, tape: { x0: tape.x0, y0: tape.y0, cw: tape.cw, ch: tape.ch } };
  }

  /* ---------- scene 3: drawing ---------- */
  function alayaGraph(g, maxR) {
    const nr = clamp(Math.min(g.w * 0.045, g.h * 0.15), 12, maxR), cy = g.y + g.h * 0.5, dy = Math.min(g.h * 0.36, g.w * 0.13);
    const x = (f) => g.x + nr + 4 + f * (g.w - 2 * nr - 8);
    return { nr, side: { 4: 'right', 5: 'right' }, pos: { 0: [x(0), cy], 1: [x(0.2), cy], 2: [x(0.4), cy], 3: [x(0.62), cy], 4: [x(0.94), cy - dy], 5: [x(0.94), cy + dy] } };
  }
  function drawAlaya(ctx, area, words, t) {
    const ledger = S.mode === 'ledger' && words, k = clamp(Math.floor(t + 1e-9), 0, ledger ? H1.length - 1 : KA);
    const z = words ? zoomOf(area) : 1.9, gH = ledger ? area.h * 0.52 : area.h * (words ? 0.7 : 1), g = { x: area.x, y: area.y, w: area.w, h: gH - (words ? 14 : 0) }, G = alayaGraph(g, 24 * z);
    const fr = TRV.still ? 0 : clamp(t - k, 0, 1), shown = fr > 0.5 ? Math.min(k + 1, ledger ? H1.length - 1 : KCH) : k;
    const occupied = ledger ? null : new Set(AA.ranges[shown]);
    drawGraph(ctx, G, FY, AA.periodic, { labels: words ? YN : null, depth: words && !ledger ? AA.depth : null, occupied, z, width: words ? 1.6 * Math.sqrt(z) : 3 });
    let toks;
    if (!ledger) { toks = range(AA.n).map((x) => tokenAt(G, FY, x, t, AA.n)); toks.forEach((p) => drawToken(ctx, p, words ? 4.5 * Math.sqrt(z) : 9)); }
    else {
      const at = (H, side) => {
        const kk = clamp(Math.floor(t + 1e-9), 0, H.length - 1), f2 = TRV.still ? 0 : TRV.smooth(clamp(t - kk, 0, 1)), a = H[kk], b = H[Math.min(kk + 1, H.length - 1)];
        const off = (s) => [G.pos[s][0] + side * G.nr * 0.75, G.pos[s][1] - G.nr * 0.75];
        const A = off(a), B = off(b); return [A[0] + (B[0] - A[0]) * f2, A[1] + (B[1] - A[1]) * f2];
      };
      toks = [at(H1, -1), at(H2, 1)];
      toks.forEach((p, j) => { drawToken(ctx, p, 4.5 * Math.sqrt(z)); text(ctx, j ? 'λ′' : 'λ', p[0] + (j ? 7 : -7), p[1] - 10, P.amber, { size: Math.round(12 * z), weight: 700, align: j ? 'left' : 'right' }); });
    }
    if (!words) return { G, toks };
    const below = { x: area.x, y: area.y + gH + 2, w: area.w, h: area.h - gH - 2 };
    if (!ledger) {
      const cells = range(KA + 1).map((s) => ({ v: String(AA.cards[s]), kind: s > k ? 'none' : 'num', color: AA.ranges[s].join() === AA.core.join() ? P.cyan : P.ink }));
      drawTape(ctx, below, { rows: [{ label: '|range Fᵗ|', cells }], cur: k, head: range(KA + 1).map((s) => `t=${s}`), maxW: 40 * z, maxH: 30 * z, font: 14 * z });
      return { G, toks, k };
    }
    const [l1, l2] = AA.ledgers[k], same = H1[k] === H2[k], q = AA.q2s[k], yes = (b) => L(b ? '是' : '否', b ? 'yes' : 'no');
    const row = (lam, H) => [0, 1, 2].map((i) => (i < lam.length ? { v: YN[lam[i]], kind: 'name' } : { kind: 'none' })).concat([{ v: YN[H[k]], kind: 'name' }]);
    const cellsQ = q.map((b) => ({ v: yes(b), kind: 'name', color: q[0] !== q[1] ? P.cyan : P.ink }));
    const tape = drawTape(ctx, below, {
      rows: [{ label: 'λ', cells: row(l1, H1).concat([cellsQ[0]]) }, { label: 'λ′', cells: row(l2, H2).concat([cellsQ[1]]) }],
      cur: 3, gapAt: 3, joins: same ? [{ col: 3, r0: 0, r1: 1 }] : [], split: q[0] !== q[1] ? [{ col: 4, row: 0 }, { col: 4, row: 1 }] : [],
      head: ['1', '2', '3', L('端点', 'end'), L('含 y₁', 'has y₁')], maxW: 52 * z, maxH: 32 * z, font: 14 * z
    });
    return { G, toks, k, tape: { x0: tape.x0, y0: tape.y0, cw: tape.cw, ch: tape.ch } };
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: six tokens draining into the periodic core of the storehouse
      const keep = S.mode; S.mode = 'core';
      drawAlaya(ctx, { x: W * 0.07, y: H * 0.16, w: W * 0.86, h: H * 0.68 }, false, 2);
      S.mode = keep;
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 12, bottom = Math.max(18, $('legend').offsetHeight + 22);
    const bx = { x: 20, y: top, w: W - 40, h: Math.max(90, H - top - bottom) };
    if (S.scene === 'bits') geo.bits = drawBits(ctx, bx, true, clock.t);
    else if (S.scene === 'quarters') geo.quarters = drawQuarters(ctx, bx, true, clock.t);
    else geo.alaya = drawAlaya(ctx, bx, true, clock.t);
    geo.area = bx;
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot'), k = step();
    if (S.scene === 'bits') {
      const A = MAPS[S.map].A, g = kit.plot(cv, { x: [0, KB + 1], y: [0, A.n + 0.9], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: [0, 2, 4], xTicks: range(KB + 1).map((n) => [n + 0.5, String(n)]) });
      g.hline(A.n, P.dim, { dash: [3, 3] });
      range(KB + 1).forEach((n) => { const v = A.blocks[n].length; g.rect(n + 0.22, 0, n + 0.78, v, P.cyan, { alpha: 0.85 }); });
      g.rect(k + 0.1, 0, k + 0.9, A.n + 0.5, P.amber, { fill: false, stroke: P.amber, width: 2 });
      $('pTitle').textContent = L('前 n + 1 项读出分出的类', 'Classes of the first n + 1 readouts'); $('pMeta').textContent = `|X| = ${A.n}`;
    } else if (S.scene === 'quarters') {
      const g = kit.plot(cv, { x: [0, KQ + 1], y: [0, DIM + 1.8], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: [0, 2, 4], xTicks: range(KQ + 1).map((n) => [n + 0.5, String(n)]) });
      range(KQ + 1).forEach((n) => { g.rect(n + 0.22, 0, n + 0.78, QA.ranks[n], P.cyan, { alpha: 0.85 }); g.rect(n + 0.22, QA.ranks[n], n + 0.78, DIM, P.magenta, { alpha: 0.5 }); });
      g.rect(k + 0.1, 0, k + 0.9, DIM + 0.3, P.amber, { fill: false, stroke: P.amber, width: 2 });
      g.legend([[P.cyan, L('秩：看得见的', 'rank: seen')], [P.magenta, 'dim ker']], { right: true });
      $('pTitle').textContent = L('视界 N 的秩与核维数', 'Rank and kernel dimension at horizon N'); $('pMeta').textContent = L(`从 m = ${QA.stableAt} 起稳定`, `stable from m = ${QA.stableAt}`);
    } else if (S.mode === 'core') {
      const g = kit.plot(cv, { x: [0, KA + 1], y: [0, AA.n + 0.9], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: [0, 3, 6], xTicks: range(KA + 1).map((s) => [s + 0.5, String(s)]) });
      g.hline(AA.core.length, P.cyan, { dash: [3, 3] });
      range(KA + 1).forEach((s) => { const onCore = AA.ranges[s].join() === AA.core.join(); g.rect(s + 0.22, 0, s + 0.78, AA.cards[s], onCore ? P.cyan : P.dim, { alpha: 0.85 }); });
      g.rect(k + 0.1, 0, k + 0.9, AA.n + 0.5, P.amber, { fill: false, stroke: P.amber, width: 2 });
      $('pTitle').textContent = L('迭代像的大小 |range Fᵗ|', 'Size of the iterated image |range Fᵗ|'); $('pMeta').textContent = L(`周期核 ${AA.core.length} 个`, `periodic core: ${AA.core.length}`);
    } else {
      const g = kit.plot(cv, { x: [0, H1.length], y: [0, 1.6], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: [[0, '0'], [0.5, '½'], [1, '1']], xTicks: range(H1.length).map((s) => [s + 0.5, String(s)]) });
      range(H1.length).forEach((s) => {
        g.rect(s + 0.16, 0, s + 0.48, AA.sepCount[s] / AA.readouts, P.dim, { alpha: 0.85 });
        const q = AA.q2s[s][0] !== AA.q2s[s][1] ? 1 : 0; g.rect(s + 0.52, 0, s + 0.84, Math.max(q, 0.02), P.cyan, { alpha: 0.85 });
      });
      g.rect(k + 0.08, 0, k + 0.92, 1.1, P.amber, { fill: false, stroke: P.amber, width: 2 });
      g.legend([[P.dim, L('只读状态（64 个中的比例）', 'state readouts (share of 64)')], [P.cyan, L('账本读出 q₂', 'ledger readout q₂')]], { right: true });
      $('pTitle').textContent = L('哪些读出分得开两段历史', 'Which readouts tell the two histories apart'); $('pMeta').textContent = 'q₂ = y₁ ∈ λ';
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    bits: [['cy', '周期态与环上的边', 'periodic states, edges on a cycle'], ['mg', '暂态', 'transient states'], ['ik box', '前缀仍相同', 'prefix still shared'], ['am', '此刻的位置与列', 'current positions and column']],
    quarters: [['cy box', '窗口看得见', 'seen by the window'], ['mg box', '在核里，看不见', 'in the kernel, unseen'], ['ik box', '读出词仍相同', 'words still equal'], ['am', '当前视界', 'current horizon']],
    alaya: [['cy', '周期核', 'periodic core'], ['mg', '暂态支流', 'transient tributary'], ['am', '此刻的位置', 'current positions']]
  };
  const mark = (ok) => `<span class="nummark">${ok ? '✓' : '✗'}</span>`;
  const setStr = (xs, names) => `{${xs.map((x) => names[x]).join(', ')}}`;
  function drawText() {
    let big, hud, note, rows, focus, verdict, aside;
    if (S.scene === 'bits') {
      const Mo = MAPS[S.map], A = Mo.A, k = clamp(step(), 0, KB), nb = A.blocks[k].length, np = A.pairs[k].length, nper = A.period.filter((p) => p > 0).length;
      big = L(`${Mo.name[0]} ${Mo.sym} · 视界 n = ${k}`, `${Mo.name[1]} ${Mo.sym} · horizon n = ${k}`);
      hud = L(`${nb} 类前缀 · ${A.total} 对中 ${np} 对分不开 · 周期点 ${nper}/${A.n}`, `${nb} prefix classes · ${np} of ${A.total} pairs unseparated · ${nper} of ${A.n} states periodic`);
      rows = [['key', L(`前 ${k + 1} 项读出的类`, `classes of the first ${k + 1} readouts`), A.blocks[k].map((b) => setStr(b, BNAME)).join(' ')],
        [np ? 'm' : 'c', L('分不开的对', 'unseparated pairs'), `<span class="${np ? 'c-mg' : 'c-cy'}">${np}/${A.total}</span>`],
        ['wide', L(`前缀核 = ⋂ⱼ≤ₙ (Fʲ×Fʲ)⁻¹ ker q（n = 0 … ${KB}）· 完备核（逐对轨道判定）`, `prefix kernel = ⋂ⱼ≤ₙ (Fʲ×Fʲ)⁻¹ ker q (n = 0 … ${KB}) · completion kernel (decided on pair orbits)`), `${A.meetOk}/${KB + 1} · ${A.completion.length} ${L('对', 'pairs')} ` + mark(A.meetOk === KB + 1 && A.completionEq)],
        ['wide', L(`行程 F(x) = tail(行程 x)（${A.shiftOf} 项）· 首项 = q(x)`, `itinerary of F(x) = tail of the itinerary of x (${A.shiftOf} entries) · head = q(x)`), `${A.shiftOk}/${A.shiftOf} ` + mark(A.shiftOk === A.shiftOf && A.headOk)],
        ['wide', L('最长前驱链 ←（向后搜索）· 周期 p（向前检验）', 'longest predecessor chain ← (backward search) · period p (forward test)'), ROWS.map((x) => `${BNAME[x]} ←${depthStr(A.depth[x])} p${A.period[x] || '–'}`).join('  ') + ' ' + mark(A.agree)]];
      note = S.map === 'perfume'
        ? L('(0,1) 与 (1,1) 此刻都显现 1，种子不同，下一步一个变 0、一个仍是 1；(0,0) 与 (1,0) 都静，下一步一个仍静、一个现起。ker q 与一次拉回之交已是 Id。', '(0,1) and (1,1) both show 1 now; their seeds differ, and one step later one shows 0 and the other 1. (0,0) and (1,0) are both quiet; one step later one stays quiet and the other erupts. ker q meets one pullback in Id.')
        : L('吸收映射把一切送向 (0,0)：只有它在环上（自环），前驱链无穷；(0,1) 往回只能走 1 步，(1,0) 与 (1,1) 没有前驱。', 'The absorbing map sends everything to (0,0): only it lies on a cycle (a self-loop) and has an infinite chain; (0,1) goes back only 1 step, and (1,0) and (1,1) have no predecessor.');
      focus = ['n', String(k)]; verdict = [L('类', 'CLASSES'), String(nb)]; aside = Mo.formula;
    } else if (S.scene === 'quarters') {
      const N = clamp(step(), 0, KQ), sub = ['₀', '₁', '₂', '₃', '₄'][N], wu = QA.wordU.slice(0, N + 1).join(', '), wv = QA.wordV.slice(0, N + 1).join(', '), apart = QA.sepAt <= N;
      big = L(`四相模型 · 视界 N = ${N}`, `Four quarters · horizon N = ${N}`) + (S.view === 'quot' ? ' · V/hidden' : '');
      hud = L(`dim ker${sub} = ${QA.dims[N]} · u 与 v ${apart ? `在 N = ${QA.sepAt} 分开` : '读出词仍相同'}`, `dim ker${sub} = ${QA.dims[N]} · u and v ${apart ? `separate at N = ${QA.sepAt}` : 'still have equal words'}`);
      rows = [['key', `ker${sub}`, `{${QA.kerDesc[N]}} · dim ${QA.dims[N]}`],
        [apart ? 'c' : 'm', L('读出词 u · v', 'readout words u · v'), `(${wu}) · (${wv})`],
        ['wide', `u − v = (${QA.diff.join(', ')}) ∈ ker${sub}`, `<span class="${QA.diffIn[N] ? 'c-mg' : 'c-cy'}">${QA.diffIn[N] ? L('是', 'yes') : L('否', 'no')}</span>`],
        ['wide', L(`dim ker_N，N = 0 … ${NCHK}：反单调；截断长词 = 短词`, `dim ker_N, N = 0 … ${NCHK}: antitone; truncated long word = short word`), `${QA.dims.join(', ')} ` + mark(QA.antitone && QA.restrictOk && QA.rowsAgree)],
        ['wide', L('窗口精化每一步 C Tⁱ（i ≤ N）；ker_N 是这些单步核之交', 'the window refines each step C Tⁱ (i ≤ N); ker_N is the meet of these single-step kernels'), `dim ker(C Tⁱ) = ${QA.stepDims[0]} ` + mark(QA.refinesSteps && QA.stepDims.every((d) => d === DIM - 1))],
        ['wide', L(`rank W${['₀', '₁', '₂', '₃'][QA.stableAt]} = rank W${['₁', '₂', '₃', '₄'][QA.stableAt]}：删去末位是双射，此后不再变`, `rank W${['₀', '₁', '₂', '₃'][QA.stableAt]} = rank W${['₁', '₂', '₃', '₄'][QA.stableAt]}: dropping the last entry is a bijection, and nothing changes after`), `m = ${QA.stableAt} ` + mark(QA.staysStable)],
        ['wide', L('hidden = span{e₄}，T 不变；T̃ = (x₂, x₃, x₂)，C̃ T̃ᵏ [x] = C Tᵏ x（6 个向量，k ≤ 8）', 'hidden = span{e₄}, T-invariant; T̃ = (x₂, x₃, x₂), C̃ T̃ᵏ [x] = C Tᵏ x (6 vectors, k ≤ 8)'), mark(QA.hiddenIsE4 && QA.invariant && QA.descends && QA.factorOk)]];
      note = S.view === 'quot'
        ? L('x₄ 只在自己身上变号，从不流进 x₁：它在每一步的核里。商掉 hidden = span{e₄}，剩下三维的 T̃，全部未来读出照旧；id 这样更细的概括也唯一地经投影 (x₁, x₂, x₃, x₄) ↦ (x₁, x₂, x₃) 到达这个商。', 'x₄ only flips its own sign and never flows into x₁: it lies in every kernel. Quotienting by hidden = span{e₄} leaves the three-dimensional T̃ with all future readouts intact; a finer summary such as id reaches this quotient uniquely through the projection (x₁, x₂, x₃, x₄) ↦ (x₁, x₂, x₃).')
        : L('u 与 v 当下都静，一步之后都是 1；种子 x₃ 不同（2 与 5），要到 N = 2 才读得出来。噪声 x₄（9 与 −4）永远读不出。', 'u and v are both quiet now and both read 1 one step on; their seeds x₃ differ (2 and 5) and show only at N = 2. The noise x₄ (9 and −4) never shows.');
      focus = ['N', String(N)]; verdict = ['dim ker', String(QA.dims[N])]; aside = 'V = ℝ⁴';
    } else if (S.mode === 'core') {
      const k = clamp(step(), 0, KA), R = AA.ranges[k], onCore = R.join() === AA.core.join();
      big = L(`迭代像 · t = ${k}`, `Iterated images · t = ${k}`);
      hud = L(`|range F${SUP[k]}| = ${R.length}${onCore ? ' = 周期核' : ''} · ${AA.cards.slice(0, KA + 1).join(' → ')}`, `|range F${SUP[k]}| = ${R.length}${onCore ? ' = periodic core' : ''} · ${AA.cards.slice(0, KA + 1).join(' → ')}`);
      rows = [['key', `range F${SUP[k]}`, setStr(R, YN)],
        [onCore ? 'c' : 'm', L('等于周期点集', 'equals the periodic points'), `<span class="${onCore ? 'c-cy' : 'c-mg'}">${onCore ? L('是', 'yes') : L('否', 'no')}</span>`],
        ['wide', L(`|range Fᵗ|，t = 0 … ${KCH}：反单调；t ≥ |Y| = ${AA.n} 时等于周期核（实际从 t = ${AA.firstCore} 起）`, `|range Fᵗ|, t = 0 … ${KCH}: antitone; equal to the periodic core for t ≥ |Y| = ${AA.n} (in fact from t = ${AA.firstCore})`), `${AA.cards.slice(0, 8).join(', ')} … ` + mark(AA.antitone && AA.stableOk)],
        ['wide', L('最长前驱链 ←（向后搜索）· 周期 p（向前检验）', 'longest predecessor chain ← (backward search) · period p (forward test)'), range(AA.n).map((x) => `${YN[x]} ←${depthStr(AA.depth[x])} p${AA.period[x] || '–'}`).join('  ') + ' ' + mark(AA.agree)],
        ['wide', L(`长 ${KCH} 且还能再往回走 ${AA.n} 步的后向链：条数，链上各项都是周期点`, `backward chains of length ${KCH} that go ${AA.n} steps further back: how many, every coordinate periodic`), range(AA.n).map((x) => `${YN[x]} ${AA.chains[x].count}`).join('  ') + ' ' + mark(AA.chains.every((c, x) => (AA.periodic[x] ? c.count === 1 : c.count === 0) && c.allPeriodic))]];
      note = L('新熏的支流 y₁ → y₂ → y₃ 每步少一个，三步之后全部汇入 c₀ → c₁ → c₂ 的环；环上每个状态往回都能无限地走下去，c₀ 往回走进支流的那条路三步就断了。', 'The newly perfumed tributary y₁ → y₂ → y₃ loses one state per step and after three steps has drained into the cycle c₀ → c₁ → c₂; every state of the cycle can go back forever, while the path from c₀ back into the tributary breaks off after three steps.');
      focus = ['t', String(k)]; verdict = ['|range|', String(R.length)]; aside = 'Y = {y₁, y₂, y₃, c₀, c₁, c₂}';
    } else {
      const k = clamp(step(), 0, H1.length - 1), [l1, l2] = AA.ledgers[k], same = H1[k] === H2[k], q = AA.q2s[k], apart = q[0] !== q[1];
      const list = (l) => `[${l.map((s) => YN[s]).join(', ')}]`;
      big = L(`两段历史 · t = ${k}`, `Two histories · t = ${k}`);
      hud = L(`端点 ${YN[H1[k]]}${same ? ' = ' : ' ≠ '}${YN[H2[k]]} · ${AA.sepCount[k]}/${AA.readouts} 个只读状态的读出分得开 · 账本${apart ? '分得开' : '还分不开'}`,
        `endpoints ${YN[H1[k]]}${same ? ' = ' : ' ≠ '}${YN[H2[k]]} · ${AA.sepCount[k]} of ${AA.readouts} state readouts separate · the ledgers ${apart ? 'separate' : 'do not yet'}`);
      rows = [['key', 'λ · λ′', `${list(l1)} · ${list(l2)}`],
        [same ? 'm' : 'c', L('端点', 'endpoints'), `${YN[H1[k]]} · ${YN[H2[k]]}`],
        ['wide', L(`${AA.readouts} 个只读状态的读出 Y → Bool 中分得开的`, `of the ${AA.readouts} state readouts Y → Bool, those that separate`), `<span class="${AA.sepCount[k] ? 'c-cy' : 'c-mg'}">${AA.sepCount[k]}</span>`],
        ['wide', L('q₂ = 账本含 y₁', 'q₂ = the ledger contains y₁'), `${q[0] ? L('是', 'yes') : L('否', 'no')} ${apart ? '≠' : '='} ${q[1] ? L('是', 'yes') : L('否', 'no')}`],
        ['wide', L('两段都是 F 的轨道；账本只追加（每步是下一步的前缀）', 'both are orbits of F; the ledgers are append-only (each a prefix of the next)'), mark(AA.validHist && AA.prefixOk)]];
      note = L('两段历史都停在 c₀：只看当下状态的读出，无论哪一个，都给两者同一个值。账本记着来路，“含不含 y₁”一问就分开。', 'Both histories stop at c₀: every readout of the present state, whichever it is, gives both the same value. The ledger keeps the road travelled, and asking whether it contains y₁ separates them.');
      focus = ['t', String(k)]; verdict = [L('账本', 'LEDGER'), apart ? L('分开', 'APART') : L('同', 'SAME')]; aside = 'q₂(λ) ≠ q₂(λ′)';
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    const html = rows.map(([cls, dt, dd]) => `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`).join('');
    if ($('roList')._h !== html) { $('roList').innerHTML = html; $('roList')._h = html; }
    const items = LEGEND[S.scene].filter(([cl]) => !(S.scene === 'alaya' && S.mode === 'ledger' && cl === 'ik box'));
    if (S.scene === 'alaya' && S.mode === 'ledger') items.splice(2, 0, ['ik box', '端点相同', 'same endpoint']);
    const leg = items.map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillFocus').innerHTML = `${focus[0]} <strong>${TRV.esc(focus[1])}</strong>`;
    $('pillVerdict').innerHTML = `${verdict[0]} <strong>${verdict[1]}</strong>`;
  }

  /* ---------- controls ---------- */
  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: KB, t: 0, rate: 1.1, step: 1,
    format: (t, max) => {
      const k = Math.floor(t + 1e-9), m = Math.round(max);
      if (S.scene === 'bits') return `n = ${k} <small>/ ${m}</small>`;
      if (S.scene === 'quarters') return `N = ${k} <small>/ ${m}</small>`;
      return `t = ${k} <small>/ ${m}</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start() : t);
  }
  function showFor() {
    const v = variant();
    document.querySelectorAll('[data-scenes]').forEach((el) => {
      const vars = el.dataset.vars;
      el.hidden = !el.dataset.scenes.split(' ').includes(S.scene) || (!!vars && !vars.split(' ').includes(v));
    });
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); showFor(); fitClock(t); }
  function setVariant(key, val, scene, t) {
    S[key] = val; ({ map: mapChips, view: viewChips, mode: modeChips })[key].set(val, true);
    if (S.scene !== scene) setScene(scene, t); else { showFor(); fitClock(t == null ? (key === 'mode' ? 0 : clock.t) : t); }
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const mapChips = kit.chips($('mapChips'), 'map', (v) => { leave(); setVariant('map', v, 'bits'); });
  const viewChips = kit.chips($('viewChips'), 'view', (v) => { leave(); setVariant('view', v, 'quarters'); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); setVariant('mode', v, 'alaya'); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('bits'); }, 2: () => { leave(); setScene('quarters'); }, 3: () => { leave(); setScene('alaya'); } });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    split: { scene: 'bits', map: 'perfume', at: 1 },
    cycle: { scene: 'bits', map: 'perfume', play: true, still: 3 },
    transient: { scene: 'bits', map: 'absorb', play: true, still: 'end' },
    horizon: { scene: 'quarters', view: 'full', play: true, still: 2 },
    turiya: { scene: 'quarters', view: 'quot', at: 3 },
    core: { scene: 'alaya', mode: 'core', play: true, still: 'end' },
    ledger: { scene: 'alaya', mode: 'ledger', play: true, still: 'end' }
  };
  const NOTES = {
    split: ['n = 0 时只看当下：(0,0) 与 (1,0) 都静，(0,1) 与 (1,1) 都动，各自框在一起。读到 n = 1，种子显出来，四行全部分开：ker q 与 (F×F)⁻¹ ker q 之交已是 Id，完备核就是相等。', 'At n = 0 only the present counts: (0,0) and (1,0) are both quiet, (0,1) and (1,1) both active, and each pair is framed together. Read on to n = 1 and the seeds show: all four rows separate. ker q meets (F×F)⁻¹ ker q in Id, so the completion kernel is equality.'],
    cycle: ['熏习映射 F 是双射：(0,0) 自成不动点，其余三个状态绕成 3-周期，三步之后每枚记号回到起点。四个状态都是周期点，往回的前驱链都无穷；每一行的行程都是下一个状态行程的“前一项 + 它”。', 'The perfuming map F is a bijection: (0,0) is a fixed point and the other three states form a 3-cycle, so after three steps every token is back where it started. All four states are periodic and every chain of predecessors is infinite; each itinerary is one entry followed by the itinerary of the next state.'],
    transient: ['吸收映射 F̃(s, e) = (0, s)：两步之后所有记号都落在 (0,0)。只有 (0,0) 是周期点（自环），前驱链无穷；(0,1) 往回只能走 1 步，(1,0) 与 (1,1) 没有前驱。向后搜索与向前的周期检验给出同一个答案。', 'The absorbing map F̃(s, e) = (0, s): after two steps every token sits at (0,0). Only (0,0) is periodic (a self-loop) with an infinite chain of predecessors; (0,1) goes back only 1 step, and (1,0) and (1,1) have none. The backward search and the forward test of periodicity agree.'],
    horizon: ['视界 N 从 0 加到 2，读出词能看到的寄存器依次是 x₁、x₂、x₃，核的维数 3 → 2 → 1。u 与 v 的读出词 (0, 1) 相同，到 N = 2 才读出种子 2 与 5 的差别。', 'As the horizon N grows from 0 to 2, the readout word comes to see x₁, then x₂, then x₃, and the kernel dimension goes 3 → 2 → 1. u and v share the word (0, 1) and separate only at N = 2, where their seeds 2 and 5 show.'],
    turiya: ['N = 3 时核不再缩小：ker₂ = ker₃ = hidden = span{e₄}。商掉 x₄，剩下 ℝ³ 上唯一的诱导动力学 T̃(x₁, x₂, x₃) = (x₂, x₃, x₂)，u、v 的全部未来读出不变。', 'At N = 3 the kernel stops shrinking: ker₂ = ker₃ = hidden = span{e₄}. Quotienting out x₄ leaves the unique induced dynamics T̃(x₁, x₂, x₃) = (x₂, x₃, x₂) on ℝ³, and all future readouts of u and v are unchanged.'],
    core: ['每个状态放一枚记号，每步前进一格：占着的格子就是 range Fᵗ，个数 6 → 5 → 4 → 3，从 t = 3 起等于周期核 {c₀, c₁, c₂}，t ≥ |Y| = 6 时定理保证如此。环上的状态前驱链无穷，支流上的 y₁、y₂、y₃ 往回只能走 0、1、2 步。', 'One token per state, one step per tick: the occupied nodes are range Fᵗ, of sizes 6 → 5 → 4 → 3, equal to the periodic core {c₀, c₁, c₂} from t = 3 on, as the theorem guarantees for t ≥ |Y| = 6. States on the cycle have infinite chains of predecessors; y₁, y₂, y₃ on the tributary go back only 0, 1, 2 steps.'],
    ledger: ['支流历史 y₁ → y₂ → y₃ → c₀ 与环上历史 c₀ → c₁ → c₂ → c₀ 都在 t = 3 停在 c₀。64 个只读状态的读出里没有一个分得开它们；账本 [y₁, y₂, y₃] 与 [c₀, c₁, c₂] 不同，q₂ = “含 y₁”给出是与否。', 'The tributary history y₁ → y₂ → y₃ → c₀ and the cyclic history c₀ → c₁ → c₂ → c₀ both stop at c₀ at t = 3. None of the 64 readouts of the state alone separates them; the ledgers [y₁, y₂, y₃] and [c₀, c₁, c₂] differ, and q₂ = "contains y₁" answers yes and no.']
  };
  const FIGURE_NOTES = {
    split: ['此刻同一表相，下一步全部分开。', 'Same appearance now, all apart one step later.'],
    cycle: ['熏习环上，每个状态都有无始的前驱。', 'On the perfuming cycle every state has a beginningless past.'],
    transient: ['吸收映射下，只有不动点有无穷前驱链。', 'Under the absorbing map only the fixed point has an infinite chain.'],
    horizon: ['视界加长，核收缩，u 与 v 在 N = 2 分开。', 'A longer horizon shrinks the kernel; u and v separate at N = 2.'],
    turiya: ['稳定之后，商掉看不见的 x₄。', 'After stabilization, the unseen x₄ is quotiented out.'],
    core: ['六枚记号汇入周期核。', 'Six tokens drain into the periodic core.'],
    ledger: ['同一端点，账本分开两段历史。', 'Same endpoint; the ledgers tell the histories apart.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.map) { S.map = p.map; mapChips.set(p.map, true); }
    if (p.view) { S.view = p.view; viewChips.set(p.view, true); }
    if (p.mode) { S.mode = p.mode; modeChips.set(p.mode, true); }
    setScene(p.scene, p.at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) { if (p.play && !TRV.still) clock.set(p.still === 'end' || p.still == null ? clock.max : p.still); return; }
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换映射或视图，或拖时间轴。随时可以再选一张卡。', 'Free play: change the scene, the map or the view, or scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.SI_DEBUG = {
    get state() {
      const k = step(), Mo = MAPS[S.map], A = Mo.A, kb = clamp(k, 0, KB), kq = clamp(k, 0, KQ), ka = clamp(k, 0, S.mode === 'core' ? KA : H1.length - 1);
      return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, map: S.map, view: S.view, mode: S.mode, step: k,
        bits: { blocks: A.blocks[kb].map((b) => b.slice()), pairs: A.pairs[kb].slice(), positions: range(A.n).map((x) => iterate(Mo.f, x, kb)) },
        quarters: { N: kq, dim: QA.dims[kq], seen: QA.seen[kq].slice(), wordU: QA.wordU.slice(0, kq + 1), wordV: QA.wordV.slice(0, kq + 1), diffIn: QA.diffIn[kq] },
        alaya: S.mode === 'core' ? { range: AA.ranges[ka].slice(), positions: range(AA.n).map((x) => iterate(FY, x, ka)) }
          : { endpoints: [H1[ka], H2[ka]], ledgers: AA.ledgers[ka].map((l) => l.slice()), sepCount: AA.sepCount[ka], q2: AA.q2s[ka].slice() } };
    },
    info: () => ({
      bits: Object.fromEntries(Object.entries(MAPS).map(([id, Mo]) => { const A = Mo.A; return [id, { f: Mo.f.slice(), itin: A.itin.map((r) => r.slice(0, KB + 1)), blocks: A.blocks.map((bs) => bs.map((b) => b.slice())),
        pairs: A.pairs.map((p) => p.slice()), meetOk: A.meetOk, completion: A.completion.slice(), completionEq: A.completionEq, shiftOk: A.shiftOk, shiftOf: A.shiftOf, headOk: A.headOk,
        period: A.period.slice(), depth: A.depth.map(depthStr), agree: A.agree, contiguous: A.contiguous }]; })),
      quarters: { rows: QA.rows.map((r) => r.slice()), ranks: QA.ranks.slice(), dims: QA.dims.slice(), seen: QA.seen.map((s) => s.slice()), wordU: QA.wordU.slice(), wordV: QA.wordV.slice(), sepAt: QA.sepAt,
        diffIn: QA.diffIn.slice(), rowsAgree: QA.rowsAgree, restrictOk: QA.restrictOk, antitone: QA.antitone, refinesSteps: QA.refinesSteps, stepDims: QA.stepDims.slice(), stableAt: QA.stableAt,
        staysStable: QA.staysStable, hidden: QA.hidden.map((h) => h.slice()), invariant: QA.invariant, descends: QA.descends, TQ: QA.TQ.map((r) => r.slice()), factorOk: QA.factorOk, kerDesc: QA.kerDesc.slice(),
        wordQU: QA.wordQU.slice(), wordQV: QA.wordQV.slice() },
      alaya: { f: FY.slice(), ranges: AA.ranges.map((r) => r.slice()), cards: AA.cards.slice(), period: AA.period.slice(), core: AA.core.slice(), firstCore: AA.firstCore, antitone: AA.antitone, stableOk: AA.stableOk,
        depth: AA.depth.map(depthStr), chains: AA.chains.map((c) => ({ ...c })), agree: AA.agree, validHist: AA.validHist, prefixOk: AA.prefixOk, readouts: AA.readouts, sepCount: AA.sepCount.slice(),
        q2s: AA.q2s.map((q) => q.slice()), ledgers: AA.ledgers.map((p) => p.map((l) => l.slice())) }
    }),
    scene: (sc, t) => { leave(); setScene(sc, t); },
    map: (m, t) => { leave(); setVariant('map', m, 'bits', t); },
    view: (v, t) => { leave(); setVariant('view', v, 'quarters', t); },
    mode: (m, t) => { leave(); setVariant('mode', m, 'alaya', t); },
    seek: (t) => { clock.pause(); clock.set(t); },
    /** The drawn geometry of the stage, in canvas pixels. */
    geo: () => JSON.parse(JSON.stringify({ ...geo, W: $('cv').clientWidth, H: $('cv').clientHeight }))
  };
  /** Cover: six tokens draining from the tributary into the periodic core of the six-state storehouse. */
  window.TRV_THUMB = () => { S.mode = 'core'; setScene('alaya', 2); paint.now(); };
  cards.pick(cards.initial('split'));   // a chapter may cite another card: ::: {.viz src="seed-itineraries" preset="core"}
  booting = false;
  paint();
})();
