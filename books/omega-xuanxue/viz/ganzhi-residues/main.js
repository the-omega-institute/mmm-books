/* GANZHI//RESIDUE · 干支余数: the board of ten stems by twelve branches, in three scenes.
   · orbit    the joint step (a, b) → (a + 1, b + 1) from Jiǎ Zǐ, iterated: it returns after 60 steps and visits the
              60 cells of equal parity only; the orbit from Jiǎ Chǒu covers the other 60;
   · xun      the six decades of the orbit: each leaves two branches void, and together they void every branch once;
   · residue  the day t as the code word (t mod 3, t mod 4, t mod 5) or with t mod 7; erase channels and sieve the
              60 days for the candidates that agree with what is left.
   Every number on the page is computed here: the orbits by iteration, the period also by the skew-product formula,
   the candidates by sieving all 60 days and again by the Chinese remainder formula, the minimum distance and the
   blind count by exhaustive search. Colours: cyan the orbit or the candidates, magenta the second orbit or the void
   branches, amber the current step or the true day. Read-only probe for the browser suite: GZ_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const prodOf = (arr) => arr.reduce((p, m) => p * m, 1);
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);

  /* ---------- the board ---------- */
  const NA = 10, NB = 12, K = 60;
  const STEM = { zh: [...'甲乙丙丁戊己庚辛壬癸'], en: ['Jiǎ', 'Yǐ', 'Bǐng', 'Dīng', 'Wù', 'Jǐ', 'Gēng', 'Xīn', 'Rén', 'Guǐ'] };
  const BRANCH = { zh: [...'子丑寅卯辰巳午未申酉戌亥'], en: ['Zǐ', 'Chǒu', 'Yín', 'Mǎo', 'Chén', 'Sì', 'Wǔ', 'Wèi', 'Shēn', 'Yǒu', 'Xū', 'Hài'] };
  const stemName = (a) => L(STEM.zh[a], STEM.en[a]), branchName = (b) => L(BRANCH.zh[b], BRANCH.en[b]);
  const pairName = (a, b) => L(STEM.zh[a] + BRANCH.zh[b], `${STEM.en[a]} ${BRANCH.en[b]}`);

  /* ---------- the joint step, iterated ---------- */
  const step = ([a, b]) => [(a + 1) % NA, (b + 1) % NB];
  function orbitFrom(s0) {
    const out = [s0]; let s = step(s0);
    while (!(s[0] === s0[0] && s[1] === s0[1]) && out.length <= NA * NB) { out.push(s); s = step(s); }
    return out;
  }
  const ORB = [orbitFrom([0, 0]), orbitFrom([0, 1])];            // from Jiǎ Zǐ and from Jiǎ Chǒu
  const ORD = ORB.map((o) => { const m = Array.from({ length: NA }, () => new Array(NB).fill(-1)); o.forEach(([a, b], i) => { m[a][b] = i; }); return m; });
  const PERIOD = ORB.map((o) => o.length);
  const SHARED = ORB[0].filter(([a, b]) => ORD[1][a][b] >= 0).length;
  /** Order of 1 in ℤ_m, by adding 1 until the sum is 0 again. */
  const orderOfOne = (m) => { let x = 1 % m, k = 1; while (x !== 0) { x = (x + 1) % m; k++; } return k; };
  const ORDER = { stem: orderOfOne(NA), branch: orderOfOne(NB) };
  // the skew-product formula: base f = +1 on ℤ₁₀ (minimal period p), c ≡ 1 into ℤ₁₂, S = the sum of c along one base period
  const BASE_P = ORDER.stem;
  const BIRKHOFF = (() => { let s = 0; for (let j = 0; j < BASE_P; j++) s = (s + 1) % NB; return s; })();
  const FORMULA = BASE_P * (NB / gcd(NB, BIRKHOFF));

  /* ---------- the six decades and their void branches ---------- */
  const XUN = Array.from({ length: Math.round(PERIOD[0] / BASE_P) }, (_, u) => {
    const cells = ORB[0].slice(u * BASE_P, (u + 1) * BASE_P), used = new Set(cells.map((c) => c[1]));
    return { u, head: cells[0], tail: cells[cells.length - 1], cells, void: [...Array(NB).keys()].filter((b) => !used.has(b)) };
  });
  const VOID_BY = Array.from({ length: NB }, (_, b) => XUN.filter((x) => x.void.includes(b)).map((x) => x.u));

  /* ---------- residue channels ---------- */
  const CODES = { 345: [3, 4, 5], 3457: [3, 4, 5, 7] };
  const S = { scene: 'orbit', second: false, code: '345', erased: new Set() };
  const mods = () => CODES[S.code];
  const kept = () => mods().map((_, i) => i).filter((i) => !S.erased.has(i));
  const wordOf = (t, ms) => (ms || mods()).map((m) => t % m);
  /** The candidates by sieving: every day x < 60 whose kept residues agree with those of t. */
  function sieve(t) { const ms = mods(), ks = kept(), out = []; for (let x = 0; x < K; x++) if (ks.every((i) => x % ms[i] === t % ms[i])) out.push(x); return out; }
  const invMod = (a, m) => { for (let x = 0; x < m; x++) if ((a * x) % m === 1 % m) return x; return null; };
  /** The same candidates by the Chinese remainder formula over the kept channels: x ≡ Σ eᵢ rᵢ (mod P), then x + kP < 60. */
  function crt(t) {
    const ms = kept().map((i) => mods()[i]), Pk = prodOf(ms);
    const es = ms.map((m) => (Pk / m) * invMod((Pk / m) % m, m)), rs = ms.map((m) => t % m);
    const x = es.reduce((s, e, j) => s + e * rs[j], 0) % Pk;
    const list = []; for (let y = x; y < K; y += Pk) list.push(y);
    return { ms, P: Pk, es, rs, x, list };
  }
  /** Minimum Hamming distance over all pairs below K, the largest blind set (product < K), the smallest kept product
      after s erasures (over all kept sets of size n − s) and the product of the n − s smallest moduli. */
  function distanceStats(ms) {
    const n = ms.length; let d = Infinity, blind = 0;
    for (let x = 0; x < K; x++) for (let y = x + 1; y < K; y++) { let h = 0; for (const m of ms) if (x % m !== y % m) h++; d = Math.min(d, h); }
    const worst = new Array(n + 1).fill(Infinity);
    for (let mask = 0; mask < 1 << n; mask++) {
      let p = 1, c = 0; for (let i = 0; i < n; i++) if ((mask >> i) & 1) { p *= ms[i]; c++; }
      if (p < K) blind = Math.max(blind, c);
      worst[n - c] = Math.min(worst[n - c], p);
    }
    const sorted = [...ms].sort((a, b) => a - b), prefix = worst.map((_, s) => prodOf(sorted.slice(0, n - s)));
    const tolerate = worst.reduce((best, w, s) => (w >= K ? s : best), -1);
    return { n, d, blind, worst, prefix, tolerate };
  }
  const DIST = { 345: distanceStats(CODES[345]), 3457: distanceStats(CODES[3457]) };

  /* ---------- the rail ---------- */
  const k = () => clamp(Math.floor(clock.t + 1e-9), 0, S.scene === 'residue' ? K - 1 : PERIOD[0]);
  const xunNow = () => clamp(Math.floor(k() / BASE_P), 0, XUN.length - 1);

  /* ---------- canvas helpers ---------- */
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const widest = (ctx, list, size, f) => { ctx.font = `${size}px ${face(f)}`; return Math.max(...list.map((s) => ctx.measureText(s).width)); };
  /** Font size at most `size` that fits every string of the list into `room` pixels (never below `min`). */
  const fitSize = (ctx, list, size, room, min, f) => { const w = widest(ctx, list, size, f); return clamp(w > room ? size * room / w : size, min, size); };

  /* ---------- the stage: the board ---------- */
  let geo = null;
  function board(W, box, words) {
    const res = S.scene === 'residue', xun = S.scene === 'xun';
    const topRows = (words ? 0.62 : 0) + (res && words ? 1.0 : 0) + (xun && words ? 0.62 : 0), leftCols = (words ? 1.3 : 0) + (res && words ? 0.8 : 0);
    const s = Math.min(64, box.w / (NB + leftCols), box.h / (NA + topRows));
    const gw = s * NB, gh = s * NA, tw = gw + leftCols * s, th = gh + topRows * s;
    const ox = box.x + (box.w - tw) / 2 + leftCols * s, oy = box.y + Math.max(0, (box.h - th) / 2) + topRows * s;
    return { s, ox, oy, gw, gh, leftCols, topRows, res, xun, cx: (b) => ox + (b + 0.5) * s, cy: (a) => oy + (a + 0.5) * s };
  }
  function cellRect(ctx, g, a, b, fill, stroke, lw) {
    const gap = Math.max(1, g.s * 0.06), x = g.ox + b * g.s + gap / 2, y = g.oy + a * g.s + gap / 2, w = g.s - gap;
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, w); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, w - 1); }
  }
  function ring(ctx, g, a, b, color, lw) {
    const x = g.ox + b * g.s, y = g.oy + a * g.s;
    ctx.save(); ctx.shadowColor = color; ctx.shadowBlur = 12; ctx.strokeStyle = color; ctx.lineWidth = lw || 2.6;
    ctx.strokeRect(x + 1.5, y + 1.5, g.s - 3, g.s - 3); ctx.restore();
  }
  /** One step of an orbit drawn on the torus: a straight segment, or two stubs leaving and re-entering at the edges. */
  function hop(ctx, g, from, to, color, alpha) {
    const [a0, b0] = from, [a1, b1] = to, x0 = g.cx(b0), y0 = g.cy(a0);
    ctx.strokeStyle = TRV.alpha(color, alpha); ctx.lineWidth = Math.max(1.2, g.s * 0.06); ctx.beginPath();
    if (a1 === a0 + 1 && b1 === b0 + 1) { ctx.moveTo(x0, y0); ctx.lineTo(g.cx(b1), g.cy(a1)); }
    else {   // leave through the edge it wraps across, come back in on the opposite one
      const dx = g.s, dy = g.s;
      ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx * 0.5, y0 + dy * 0.5);
      const x1 = g.cx(b1), y1 = g.cy(a1); ctx.moveTo(x1 - dx * 0.5, y1 - dy * 0.5); ctx.lineTo(x1, y1);
    }
    ctx.stroke();
  }
  function headers(ctx, g, opt) {
    const s = g.s, hs = fitSize(ctx, BRANCH[TRV.lang()].concat(STEM[TRV.lang()]), clamp(s * 0.36, 9, 15), s * 0.92, 7, 'body');
    const nameY = g.oy - (g.topRows - 0.31) * s + (opt.ribbon ? 0.62 * s : 0) + (g.res ? 0 : 0);
    for (let b = 0; b < NB; b++) text(ctx, branchName(b), g.cx(b), nameY, opt.colColor ? opt.colColor(b) : P.dim, { size: hs, face: 'body' });
    const stemW = g.leftCols * s - (g.res ? 0.8 * s : 0), sx = g.ox - (g.res ? 0.8 * s : 0) - stemW / 2;
    const ss = fitSize(ctx, STEM[TRV.lang()], clamp(s * 0.36, 9, 15), stemW - 6, 7, 'body');
    for (let a = 0; a < NA; a++) text(ctx, stemName(a), sx, g.cy(a), opt.rowColor ? opt.rowColor(a) : P.dim, { size: ss, face: 'body' });
  }

  function drawOrbit(ctx, g, words) {
    const kk = k(), show = [true, S.second];
    // the 120 cells: equal parity (reachable from Jiǎ Zǐ) outlined, mixed parity dark
    for (let a = 0; a < NA; a++) for (let b = 0; b < NB; b++) {
      const even = (a - b) % 2 === 0;
      cellRect(ctx, g, a, b, even ? null : TRV.alpha(P.faint, 0.14), TRV.alpha(even ? P.lineHot : P.faint, even ? 0.7 : 0.35));
    }
    const colors = [P.cyan, P.magenta];
    for (let o = 0; o < 2; o++) {
      if (!show[o]) continue;
      const path = ORB[o], last = Math.min(kk, PERIOD[o]);
      for (let i = 0; i <= Math.min(last, PERIOD[o] - 1); i++) { const [a, b] = path[i]; cellRect(ctx, g, a, b, TRV.alpha(colors[o], i === last % PERIOD[o] ? 0.18 : 0.3)); }
      for (let i = 0; i < last; i++) hop(ctx, g, path[i], path[(i + 1) % PERIOD[o]], colors[o], 0.55);
      if (words) {
        const fs = clamp(g.s * 0.34, 8, 15);
        for (let i = 0; i <= Math.min(last, PERIOD[o] - 1); i++) { const [a, b] = path[i]; text(ctx, String(i + 1), g.cx(b), g.cy(a), P.ink, { size: fs, alpha: 0.92 }); }
      }
    }
    for (let o = 0; o < 2; o++) if (show[o]) { const [a, b] = ORB[o][kk % PERIOD[o]]; ring(ctx, g, a, b, P.amber); }
    if (words) headers(ctx, g, {});
  }

  function drawXun(ctx, g, words) {
    const kk = k(), u = xunNow(), X = XUN[u], s = g.s;
    // the void branches of the current decade: whole columns
    for (const b of X.void) { ctx.fillStyle = TRV.alpha(P.magenta, 0.13); ctx.fillRect(g.ox + b * s, g.oy, s, g.gh); }
    for (let a = 0; a < NA; a++) for (let b = 0; b < NB; b++) {
      const even = (a - b) % 2 === 0;
      cellRect(ctx, g, a, b, even ? null : TRV.alpha(P.faint, 0.14), TRV.alpha(even ? P.lineHot : P.faint, even ? 0.6 : 0.3));
    }
    const last = Math.min(kk, PERIOD[0] - 1);
    for (let i = 0; i <= last; i++) {
      const [a, b] = ORB[0][i], mine = Math.floor(i / BASE_P) === u;
      cellRect(ctx, g, a, b, TRV.alpha(P.cyan, mine ? 0.36 : 0.1));
      if (words) text(ctx, String(i + 1), g.cx(b), g.cy(a), P.ink, { size: clamp(s * 0.34, 8, 15), alpha: mine ? 0.95 : 0.45 });
    }
    for (const b of X.void) { ctx.strokeStyle = TRV.alpha(P.magenta, 0.85); ctx.lineWidth = 1.6; ctx.strokeRect(g.ox + b * s + 1, g.oy + 1, s - 2, g.gh - 2); }
    const [ha, hb] = ORB[0][Math.min(kk, PERIOD[0]) % PERIOD[0]]; ring(ctx, g, ha, hb, P.amber);
    if (words) {
      headers(ctx, g, { ribbon: true, colColor: (b) => (X.void.includes(b) ? P.magenta : P.dim) });
      // the ribbon: which decade voided each branch (shown once that decade has started)
      const ry = g.oy - (g.topRows - 0.31) * s, fs = clamp(s * 0.3, 8, 13);
      for (let b = 0; b < NB; b++) {
        const v = VOID_BY[b].filter((w) => w <= u);
        if (!v.length) { text(ctx, '·', g.cx(b), ry, P.faint, { size: fs }); continue; }
        text(ctx, v.map((w) => w + 1).join(','), g.cx(b), ry, v.includes(u) ? P.magenta : P.dim, { size: fs, weight: v.includes(u) ? 600 : 400 });
      }
    } else {
      for (let w = 0; w <= u; w++) for (const b of XUN[w].void) { ctx.fillStyle = TRV.alpha(P.magenta, w === u ? 0.9 : 0.4); ctx.fillRect(g.ox + b * s + s * 0.2, g.oy - s * 0.32, s * 0.6, s * 0.14); }
    }
  }

  function drawResidue(ctx, g, words) {
    const t = k(), ms = mods(), ks = kept(), cand = new Set(sieve(t)), s = g.s;
    const keptCh = (m) => { const i = ms.indexOf(m); return i >= 0 && ks.includes(i); };
    // the sieve: every kept channel lights its matching columns (mod 3, mod 4: the branch) or rows (mod 5: the stem)
    for (const m of [3, 4]) if (keptCh(m)) for (let b = 0; b < NB; b++) if (b % m === t % m) { ctx.fillStyle = TRV.alpha(P.sigma, 0.06); ctx.fillRect(g.ox + b * s, g.oy, s, g.gh); }
    if (keptCh(5)) for (let a = 0; a < NA; a++) if (a % 5 === t % 5) { ctx.fillStyle = TRV.alpha(P.sigma, 0.06); ctx.fillRect(g.ox, g.oy + a * s, g.gw, s); }
    for (let a = 0; a < NA; a++) for (let b = 0; b < NB; b++) {
      const i = ORD[0][a][b];
      if (i < 0) { cellRect(ctx, g, a, b, TRV.alpha(P.faint, 0.1)); continue; }
      cellRect(ctx, g, a, b, cand.has(i) ? TRV.alpha(P.cyan, 0.4) : null, TRV.alpha(P.lineHot, cand.has(i) ? 0.9 : 0.45));
      if (words) {
        text(ctx, String(i + 1), g.cx(b), g.cy(a) + (ms.includes(7) && s >= 30 ? s * 0.05 : 0), cand.has(i) ? P.ink : P.dim, { size: clamp(s * 0.32, 8, 15), alpha: cand.has(i) ? 1 : 0.55 });
        if (ms.includes(7) && s >= 30) text(ctx, String(i % 7), g.ox + (b + 0.9) * s, g.oy + (a + 0.2) * s, keptCh(7) ? (i % 7 === t % 7 ? P.cyan : P.dim) : P.faint, { size: clamp(s * 0.2, 7, 11), align: 'right' });
      }
    }
    const [ta, tb] = ORB[0][t]; ring(ctx, g, ta, tb, P.amber);
    if (!words) return;
    headers(ctx, g, {});
    // the residue rows above the board (mod 3, mod 4 of the branch) and the column left of it (mod 5 of the stem)
    const fs = clamp(s * 0.3, 8, 13), lab = clamp(s * 0.26, 7, 12);
    [3, 4].forEach((m, j) => {
      const y = g.oy - (1.0 - j * 0.5 - 0.25) * s, on = keptCh(m);
      for (let b = 0; b < NB; b++) text(ctx, String(b % m), g.cx(b), y, on ? (b % m === t % m ? P.cyan : P.faint) : P.faint, { size: fs, weight: on && b % m === t % m ? 600 : 400, alpha: on ? 1 : 0.6 });
      const lx = g.ox - 0.8 * s - 6;
      text(ctx, `mod ${m}`, lx, y, on ? P.dim : P.faint, { size: lab, align: 'right' });
      if (!on) { ctx.strokeStyle = TRV.alpha(P.faint, 0.9); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(g.ox + 2, y); ctx.lineTo(g.ox + g.gw - 2, y); ctx.stroke(); }
    });
    const on5 = keptCh(5), x5 = g.ox - 0.4 * s;
    for (let a = 0; a < NA; a++) text(ctx, String(a % 5), x5, g.cy(a), on5 ? (a % 5 === t % 5 ? P.cyan : P.faint) : P.faint, { size: fs, weight: on5 && a % 5 === t % 5 ? 600 : 400, alpha: on5 ? 1 : 0.6 });
    text(ctx, 'mod 5', x5, g.oy - (g.topRows - 0.31) * s, on5 ? P.dim : P.faint, { size: lab });
    if (!on5) { ctx.strokeStyle = TRV.alpha(P.faint, 0.9); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x5, g.oy + 2); ctx.lineTo(x5, g.oy + g.gh - 2); ctx.stroke(); }
  }

  function drawStage() {
    const g0 = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g0.ctx, W = g0.W, H = g0.H;
    if (TRV.thumbMode) {   // the cover is wordless: both orbits, complete, on the torus of 120 cells
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.08)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      geo = board(W, { x: W * 0.06, y: H * 0.08, w: W * 0.88, h: H * 0.84 }, false);
      drawOrbit(ctx, geo, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(16, $('legend').offsetHeight + 18);
    geo = board(W, { x: 14, y: top, w: W - 28, h: Math.max(80, H - top - bottom) }, true);
    if (S.scene === 'orbit') drawOrbit(ctx, geo, true);
    else if (S.scene === 'xun') drawXun(ctx, geo, true);
    else drawResidue(ctx, geo, true);
  }

  /* ---------- the strip ---------- */
  function plotCounters(cv) {
    const kk = k(), g = kit.plot(cv, { x: [0, PERIOD[0]], y: [-0.5, 12.5], pad: [30, 12, 10, 22] });
    g.axes({ yTicks: [0, 5, 10], xTicks: [0, 10, 20, 30, 40, 50, 60].map((v) => [v, String(v)]) });
    for (let t = 0; t <= PERIOD[0]; t++) { g.dot(t, t % NA, P.cyan, t % NA === 0 ? 3.6 : 1.8); g.dot(t, t % NB, P.sigma, t % NB === 0 ? 3.6 : 1.8); }
    for (let t = 0; t <= PERIOD[0]; t += 1) if (t % NA === 0 && t % NB === 0) g.dot(t, 0, P.ink, 5.5);
    g.vline(kk, P.amber, { alpha: 0.75 });
    g.legend([[P.cyan, L('天干 a = t mod 10', 'stem a = t mod 10')], [P.sigma, L('地支 b = t mod 12', 'branch b = t mod 12')], [P.ink, L('同时为 0', 'both 0')], [P.amber, L('当前一步', 'this step')]]);
    $('pTitle').textContent = L('两个计数器：各自归零，一起归零', 'Two counters: each returns to 0, both together');
    $('pMeta').textContent = `lcm(10, 12) = ${PERIOD[0]}`;
  }
  function plotXunTable(cv) {
    const u = xunNow(), g = kit.plot(cv, { x: [0, NB], y: [0, XUN.length], pad: [30, 12, 8, 20] }), ctx = g.ctx;
    for (const X of XUN) for (let b = 0; b < NB; b++) {
      if (X.u > u) { g.rect(b + 0.06, XUN.length - X.u - 0.94, b + 0.94, XUN.length - X.u - 0.06, P.faint, { alpha: 0.12 }); continue; }
      const v = X.void.includes(b);
      g.rect(b + 0.06, XUN.length - X.u - 0.94, b + 0.94, XUN.length - X.u - 0.06, v ? P.magenta : P.cyan, { alpha: v ? 0.75 : (X.u === u ? 0.35 : 0.16) });
    }
    ctx.strokeStyle = P.amber; ctx.lineWidth = 1.6; ctx.strokeRect(g.X(0) + 0.5, g.Y(XUN.length - u), g.X(NB) - g.X(0) - 1, g.Y(XUN.length - u - 1) - g.Y(XUN.length - u));
    for (const X of XUN) text(ctx, String(X.u + 1), g.X(0) - 12, g.Y(XUN.length - X.u - 0.5), X.u === u ? P.amber : P.dim, { size: 10 });
    const fs = fitSize(ctx, BRANCH[TRV.lang()], 10, g.X(1) - g.X(0) - 2, 6, 'body');
    for (let b = 0; b < NB; b++) text(ctx, branchName(b), g.X(b + 0.5), g.Y(0) + 10, P.dim, { size: fs, face: 'body' });
    $('pTitle').textContent = L('六旬 × 十二支：每列恰有一格品红', 'Six decades × twelve branches: one magenta cell per column');
    $('pMeta').textContent = L(`每支空 ${[...new Set(VOID_BY.map((v) => v.length))].join('/')} 次`, `each branch void ${[...new Set(VOID_BY.map((v) => v.length))].join('/')}×`);
  }
  function plotWords(cv) {
    const t = k(), ms = mods(), ks = kept(), cand = new Set(sieve(t)), n = ms.length;
    const g = kit.plot(cv, { x: [0, K], y: [0, n + 0.8], pad: [44, 10, 6, 18] }), ctx = g.ctx;
    for (let x = 0; x < K; x++) {
      if (cand.has(x)) g.rect(x + 0.08, n + 0.15, x + 0.92, n + 0.7, x === t ? P.amber : P.cyan, { alpha: 0.9 });
      for (let i = 0; i < n; i++) {
        const y0 = n - 1 - i, on = ks.includes(i), same = x % ms[i] === t % ms[i];
        g.rect(x + 0.08, y0 + 0.1, x + 0.92, y0 + 0.9, !on ? P.faint : same ? P.cyan : P.lineHot, { alpha: !on ? 0.12 : same ? 0.55 : 0.3 });
      }
    }
    ctx.strokeStyle = P.amber; ctx.lineWidth = 1.4; ctx.strokeRect(g.X(t) + 0.5, g.Y(n + 0.7), g.X(t + 1) - g.X(t) - 1, g.Y(0) - g.Y(n + 0.7));
    for (let i = 0; i < n; i++) text(ctx, `mod ${ms[i]}`, g.X(0) - 6, g.Y(n - 1 - i + 0.5), ks.includes(i) ? P.dim : P.faint, { size: 10, align: 'right' });
    for (const x of [0, 10, 20, 30, 40, 50, 59]) text(ctx, String(x), g.X(x + 0.5), g.Y(0) + 9, P.faint, { size: 9 });
    $('pTitle').textContent = L('全部 60 个码字：青色是与真实日子一致的余数', 'All 60 code words: cyan where a residue agrees with the true day');
    $('pMeta').textContent = L(`${cand.size} 个候选`, `${cand.size} candidate${cand.size === 1 ? '' : 's'}`);
  }
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    if (S.scene === 'orbit') plotCounters($('plot')); else if (S.scene === 'xun') plotXunTable($('plot')); else plotWords($('plot'));
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  const LEGEND = {
    orbit: [['cy', '甲子出发的轨道', 'the orbit from Jiǎ Zǐ'], ['mg', '甲丑出发的轨道', 'the orbit from Jiǎ Chǒu'], ['dm', '暗格：a − b 为奇数', 'dark cells: a − b odd'], ['am', '当前一步', 'the current step']],
    xun: [['cy', '本旬的十天', 'the ten days of this decade'], ['mg', '本旬空出的两支', 'the two void branches of this decade'], ['am', '当前一步', 'the current step']],
    residue: [['cy', '候选：保留的余数都一致', 'candidates: every kept residue agrees'], ['am', '真实的日子', 'the true day'], ['dm', '被某个保留通道排除', 'ruled out by a kept channel']]
  };
  const fmtWord = (t) => `(${wordOf(t).map((r, i) => (S.erased.has(i) ? '?' : String(r))).join(', ')})`;
  const listNames = (xs) => xs.map((x) => pairName(ORB[0][x][0], ORB[0][x][1])).join(L('、', ', '));
  function row(cls, dt, dd) { return `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`; }
  function drawText() {
    const kk = k(); let big = '', sub = '', ro = '', note = '';
    if (S.scene === 'orbit') {
      const [a, b] = ORB[0][kk % PERIOD[0]], seen = Math.min(kk + 1, PERIOD[0]) + (S.second ? Math.min(kk + 1, PERIOD[1]) : 0);
      big = kk >= PERIOD[0] ? L(`t = ${kk}：回到甲子`, `t = ${kk}: back at Jiǎ Zǐ`) : `t = ${kk} · ${pairName(a, b)}`;
      sub = L(`(a, b) = (${a}, ${b}) · 已走过 ${seen} / 120 格`, `(a, b) = (${a}, ${b}) · ${seen} of 120 cells visited`);
      ro += row('key', L('最小周期：一步步走，第一次回到甲子', 'Minimal period: stepping until Jiǎ Zǐ comes back'),
        `<b>${PERIOD[0]}</b>${L(`公式 p · q / gcd(q, S) = ${BASE_P} · ${NB} / gcd(${NB}, ${BIRKHOFF}) = ${FORMULA}`, `formula p · q / gcd(q, S) = ${BASE_P} · ${NB} / gcd(${NB}, ${BIRKHOFF}) = ${FORMULA}`)}`);
      ro += row('c', L('这一步的干支', 'This step'), `${pairName(a, b)} · (${a}, ${b})`);
      ro += row('', L('一步的阶：天干 · 地支', 'Order of one step: stem · branch'), `${ORDER.stem} · ${ORDER.branch}`);
      ro += row('', L('a − b 的奇偶', 'Parity of a − b'), S.second ? L('青色恒为偶，品红恒为奇', 'always even on cyan, always odd on magenta') : L('恒为偶', 'always even'));
      if (S.second) ro += row('m wide', L('甲丑出发的轨道：周期 · 与甲子轨道的公共格', 'Orbit from Jiǎ Chǒu: period · cells shared with the first'), `${PERIOD[1]} · ${SHARED} ${L('（两条合起来正好 120 格）', `(together exactly ${PERIOD[0] + PERIOD[1]} cells)`)}`);
      note = kk >= PERIOD[0] ? L(`走了 ${PERIOD[0]} 步才第一次回到甲子，只走过 120 格中同奇偶的 ${PERIOD[0]} 格。`, `It takes ${PERIOD[0]} steps to see Jiǎ Zǐ again, and only the ${PERIOD[0]} cells of equal parity out of 120 are visited.`)
        : L('天干每 10 步归零，地支每 12 步归零；两个同时归零要等到它们的最小公倍数。', 'The stem returns to 0 every 10 steps and the branch every 12; both return together only at their least common multiple.');
    } else if (S.scene === 'xun') {
      const u = xunNow(), X = XUN[u], voided = new Set(XUN.filter((w) => w.u <= u).flatMap((w) => w.void));
      big = L(`第 ${u + 1} 旬 · 空 ${X.void.map(branchName).join('')}`, `Decade ${u + 1} · void ${X.void.map(branchName).join(', ')}`);
      sub = L(`旬首 ${pairName(...X.head)} · t = ${u * BASE_P} … ${u * BASE_P + BASE_P - 1}`, `starts at ${pairName(...X.head)} · t = ${u * BASE_P} … ${u * BASE_P + BASE_P - 1}`);
      ro += row('key', L('本旬空出的两支', 'The two void branches of this decade'), `<b>${X.void.map(branchName).join(L(' ', ', '))}</b>${L(`b = ${X.void.join(', ')}：这一旬十天里没有出现的地支`, `b = ${X.void.join(', ')}: the branches that do not occur in these ten days`)}`);
      ro += row('c', L('六个旬首', 'The six decade heads'), XUN.map((w) => (w.u === u ? `<b class="c-am">${pairName(...w.head)}</b>` : pairName(...w.head))).join(' → '));
      ro += row('', L('已空过的地支', 'Branches void so far'), `${voided.size} / ${NB}`);
      ro += row('', L('六旬后每支空过几次', 'Times each branch is void in six decades'), [...new Set(VOID_BY.map((v) => v.length))].join(' / '));
      note = L(`十天配十二支，每旬必剩 ${NB - BASE_P} 支；下一旬从空出的第一支接着走，所以空支每旬退两位，六旬恰好轮完。`, `Ten days against twelve branches leave ${NB - BASE_P} over each decade; the next decade starts from the first void branch, so the void pair moves back two places each time and six decades go round exactly once.`);
    } else {
      const t = kk, cand = sieve(t), C = crt(t), D = DIST[S.code], ms = mods(), s = S.erased.size;
      big = L(`码字 ${fmtWord(t)} → ${cand.length} 个候选`, `word ${fmtWord(t)} → ${cand.length} candidate${cand.length === 1 ? '' : 's'}`);
      sub = L(`真实的日子 t = ${t} · ${pairName(...ORB[0][t])} · 保留积 P = ${C.P}`, `true day t = ${t} · ${pairName(...ORB[0][t])} · kept product P = ${C.P}`);
      ro += row('key', L('与保留余数一致的日子', 'Days that agree with the kept residues'), `<b>${cand.length === 1 ? listNames(cand) : cand.length <= 6 ? listNames(cand) : `${cand.length}`}</b>${cand.length === 1 ? L('唯一，就是真实的日子', 'unique: the true day') : L(`${cand.length} 个：t = ${cand.join(', ')}`, `${cand.length} of them: t = ${cand.join(', ')}`)}`);
      ro += row('c', L('保留积 P 与 K = 60', 'Kept product P and K = 60'), `${C.ms.length ? C.ms.join(' · ') : '1'} = ${C.P} ${C.P >= K ? '≥' : '<'} 60`);
      ro += row('', L('中国剩余公式', 'Chinese remainder formula'), C.ms.length ? `x ≡ ${C.es.map((e, j) => `${e}·${C.rs[j]}`).join(' + ')} ≡ ${C.x} (mod ${C.P})` : L('没有保留的通道', 'no channel kept'));
      ro += row('', L('候选之间的间隔', 'Spacing of the candidates'), cand.length > 1 ? L(`相差 P = ${C.P} 的倍数`, `multiples of P = ${C.P}`) : '—');
      ro += row('wide', L(`码 (${ms.join(', ')})：最小距离 d · n − 盲坐标数`, `Code (${ms.join(', ')}): minimum distance d · n − blind count`), `d = ${D.d} = ${D.n} − ${D.blind}`);
      ro += row('wide', L('抹去任意 s 个后最小的保留积', 'Smallest kept product after any s erasures'), D.worst.slice(0, D.n).map((w, j) => `s = ${j}: ${w}${w >= K ? ' ≥ 60' : ' < 60'}`).join(' · '));
      note = cand.length === 1 ? (s ? L(`抹去了 ${s} 个通道，保留积 ${C.P} 仍不小于 60，所以还是唯一。`, `${s} channel${s === 1 ? '' : 's'} erased, but the kept product ${C.P} is still at least 60, so the day is still unique.`) : L('三个余数合在一起，60 个日子各有各的码字。', 'Together the residues give each of the 60 days its own code word.'))
        : L(`保留积 ${C.P} < 60：真实的日子与相差 ${C.P} 的倍数的日子码字相同，分不开。`, `Kept product ${C.P} < 60: the true day shares its code word with every day a multiple of ${C.P} away, and they cannot be told apart.`);
    }
    $('hudBig').textContent = big; $('hudSub').textContent = sub;
    if ($('ro')._h !== ro) { $('ro').innerHTML = ro; $('ro')._h = ro; }
    $('roNote').textContent = note;
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    const t = S.scene === 'residue' ? kk : kk % PERIOD[0], [a, b] = ORB[0][t];
    $('pillT').querySelector('strong').textContent = String(kk);
    $('pillName').querySelector('strong').textContent = pairName(a, b);
    $('pillCount').querySelector('strong').textContent = S.scene === 'residue' ? String(sieve(kk).length) : '—';
    // the channel chips follow the code
    const chans = mods().map((m, i) => `<button class="chip ch" data-ch="${i}" aria-pressed="${!S.erased.has(i)}">mod ${m}</button>`).join('');
    if ($('chanChips')._h !== chans) { $('chanChips').innerHTML = chans; $('chanChips')._h = chans; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- rail, scenes, controls ---------- */
  const SC = { orbit: { max: () => PERIOD[0], rate: 6 }, xun: { max: () => PERIOD[0], rate: 6 }, residue: { max: () => K - 1, rate: 2.5 } };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 60, rate: 6, step: 1,
    format: (t, max) => {
      const kk = Math.floor(t + 1e-9);
      if (S.scene === 'residue') { const d = clamp(kk, 0, K - 1); return `t = ${d} · ${pairName(...ORB[0][d])} <small>/ ${K - 1}</small>`; }
      return `${L('第 ', 'STEP ')}${kk}${L(' 步', '')} <small>/ ${Math.round(max)}</small>`;
    },
    onChange: () => paint()
  });
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    clock.pause(); clock.rate = SC[sc].rate; clock.setMax(SC[sc].max(), true); clock.set(t == null ? 0 : t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v, S.scene === 'residue' || v === 'residue' ? 0 : clock.t); });
  const codeChips = kit.chips($('codeChips'), 'code', (v) => { leave(); S.code = v; S.erased = new Set([...S.erased].filter((i) => i < CODES[v].length)); paint(); });
  function setSecond(on) { S.second = on; $('second').setAttribute('aria-pressed', String(on)); paint(); }
  $('second').addEventListener('click', () => { leave(); setSecond(!S.second); });
  $('chanChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ch]'); if (!b) return;
    const i = Number(b.dataset.ch); leave();
    if (S.erased.has(i)) S.erased.delete(i); else S.erased.add(i);
    paint();
  });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('orbit', clock.t); }, 2: () => { leave(); setScene('xun', S.scene === 'residue' ? 0 : clock.t); }, 3: () => { leave(); setScene('residue', 0); }, o: () => { if (S.scene !== 'residue') { leave(); setSecond(!S.second); } } });

  /* ---------- direct manipulation: click a cell ---------- */
  const cellAt = (ev) => {
    if (!geo) return null;
    const r = $('cv').getBoundingClientRect(), x = ev.clientX - r.left - geo.ox, y = ev.clientY - r.top - geo.oy;
    const b = Math.floor(x / geo.s), a = Math.floor(y / geo.s);
    return a >= 0 && a < NA && b >= 0 && b < NB ? [a, b] : null;
  };
  $('cv').addEventListener('click', (ev) => {
    const c = cellAt(ev); if (!c) return;
    const [a, b] = c, i0 = ORD[0][a][b], i1 = ORD[1][a][b];
    leave(); clock.pause();
    if (i0 >= 0) { clock.set(i0); return; }
    if (S.scene === 'orbit') { setSecond(true); clock.set(i1); return; }
    TRV.toast($('toast'), L(`${pairName(a, b)}：a − b 为奇数，甲子出发永远走不到这里。`, `${pairName(a, b)}: a − b is odd, so the orbit from Jiǎ Zǐ never gets here.`), 2600);
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    orbit: { scene: 'orbit', second: false, play: true, still: 'end' },
    cosets: { scene: 'orbit', second: true, play: true, still: 'end' },
    xun: { scene: 'xun', second: false, play: true, still: 'end' },
    sieve: { scene: 'residue', code: '345', erased: [], at: 4 },
    lose: { scene: 'residue', code: '345', erased: [0], at: 0 },
    seven: { scene: 'residue', code: '3457', erased: [2], at: 51 }
  };
  const NOTES = {
    orbit: ['从甲子 (0, 0) 出发，天干与地支每天各进一格。第 60 步第一次回到甲子：一步步数出来是 60，斜积公式 10 · 12 / gcd(12, 10) 也是 60。走过的 60 格全是 a − b 为偶数的格子，暗格一个也没碰到。', 'From Jiǎ Zǐ (0, 0) the stem and the branch each move one place a day. Step 60 is the first return to Jiǎ Zǐ: counting steps gives 60, and so does the skew-product formula 10 · 12 / gcd(12, 10). The 60 cells visited all have a − b even; not one dark cell is touched.'],
    cosets: ['再从甲丑 (0, 1) 出发：这条轨道同样 60 步一圈，走的恰好是另外 60 个暗格。两条轨道没有公共格，合起来铺满 120 格。', 'Start again from Jiǎ Chǒu (0, 1): this orbit also closes after 60 steps, and it visits exactly the other 60 cells. The two orbits share no cell, and together they cover all 120.'],
    xun: ['每十天（一旬）天干走一圈，地支只走过十支，剩下两支空着；下一旬从空出的第一支接着走。六旬依次空出戌亥、申酉、午未、辰巳、寅卯、子丑：十二支各空一次。', 'Every ten days (a decade) the stems go round once while the branches pass through ten places only, leaving two void; the next decade carries on from the first void one. The six decades void Xū Hài, Shēn Yǒu, Wǔ Wèi, Chén Sì, Yín Mǎo, Zǐ Chǒu in turn: each branch is void once.'],
    sieve: ['戊辰是 t = 4，码字 (t mod 3, t mod 4, t mod 5) = (1, 0, 4)。三个通道都保留时，保留积 3 · 4 · 5 = 60，60 个日子里只有戊辰与这三个余数都一致；中国剩余公式 40 · 1 + 45 · 0 + 36 · 4 = 184 ≡ 4 (mod 60) 给出同一个答案。', 'Wù Chén is t = 4, with code word (t mod 3, t mod 4, t mod 5) = (1, 0, 4). With all three channels kept the product is 3 · 4 · 5 = 60, and of the 60 days only Wù Chén agrees with all three residues; the Chinese remainder formula 40 · 1 + 45 · 0 + 36 · 4 = 184 ≡ 4 (mod 60) gives the same answer.'],
    lose: ['甲子 t = 0，抹去 mod 3 后只剩 (?, 0, 0)。保留积 4 · 5 = 20 < 60，甲子、甲申、甲辰（t = 0、20、40）的余数完全相同：三个候选，相差 20 的倍数。', 'Jiǎ Zǐ is t = 0; with mod 3 erased only (?, 0, 0) is left. The kept product is 4 · 5 = 20 < 60, and Jiǎ Zǐ, Jiǎ Shēn and Jiǎ Chén (t = 0, 20, 40) have identical residues: three candidates, multiples of 20 apart.'],
    seven: ['乙卯 t = 51，四通道码字 (0, 3, 1, 2)。抹去 mod 5：mod 3 与 mod 4 先把候选缩到 t ≡ 3 (mod 12) 的五天 3、15、27、39、51（卯这一列），它们的 mod 7 余数是 3、1、6、4、2，只有 51 是 2。保留积 3 · 4 · 7 = 84 ≥ 60，所以唯一。', 'Yǐ Mǎo is t = 51, with four-channel word (0, 3, 1, 2). Erase mod 5: mod 3 and mod 4 narrow the days to t ≡ 3 (mod 12), the five days 3, 15, 27, 39, 51 (the Mǎo column), whose residues mod 7 are 3, 1, 6, 4, 2; only 51 has 2. The kept product 3 · 4 · 7 = 84 ≥ 60, so the day is unique.']
  };
  // a cited figure keeps one sentence next to ◀ ▶; the full lab keeps the details above
  const FIGURE_NOTES = {
    orbit: ['同步走 60 步回到甲子，只走同奇偶的 60 格。', 'Stepping together returns after 60 steps, through the 60 cells of equal parity.'],
    cosets: ['甲丑出发的轨道走遍另外 60 格，两轨不相交。', 'The orbit from Jiǎ Chǒu covers the other 60 cells; the two never meet.'],
    xun: ['每旬空两支，六旬把十二支各空一次。', 'Each decade voids two branches; six decades void each branch once.'],
    sieve: ['三个余数 (1, 0, 4) 只留下戊辰。', 'The three residues (1, 0, 4) leave only Wù Chén.'],
    lose: ['抹去 mod 3：保留积 20 < 60，剩三个候选。', 'Erase mod 3: kept product 20 < 60, three candidates.'],
    seven: ['加上 mod 7 后，抹去 mod 5 仍只剩乙卯。', 'With mod 7 added, erasing mod 5 still leaves only Yǐ Mǎo.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.code) { S.code = p.code; codeChips.set(p.code, true); }
    S.erased = new Set(p.erased || []);
    S.second = !!p.second; $('second').setAttribute('aria-pressed', String(S.second));
    setScene(p.scene, p.at || 0);
    if (p.still != null && (TRV.still || (booting && !TRV.embed))) { clock.set(p.still === 'end' ? clock.max : p.still); return; }
    if (!p.play || TRV.still) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、点棋盘上的格子、抹去或恢复通道、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, click cells of the board, erase or restore channels, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.GZ_DEBUG = {
    get state() {
      const kk = k(), D = DIST[S.code], C = crt(kk);
      return { scene: S.scene, t: clock.t, k: kk, max: clock.max, playing: clock.playing, preset: cards.current, second: S.second, code: S.code, moduli: mods().slice(), erased: [...S.erased].sort(),
        period: PERIOD.slice(), formula: FORMULA, birkhoff: BIRKHOFF, orders: { ...ORDER }, shared: SHARED,
        xun: xunNow(), voids: XUN.map((x) => x.void.slice()), heads: XUN.map((x) => x.head.slice()), voidBy: VOID_BY.map((v) => v.slice()),
        word: wordOf(kk), candidates: sieve(kk), crt: { P: C.P, x: C.x, list: C.list, weights: C.es.slice() }, d: D.d, blind: D.blind, worst: D.worst.slice(), prefix: D.prefix.slice(), tolerate: D.tolerate,
        hud: $('hudBig').textContent };
    },
    orbit: (o) => ORB[o].map((c) => c.slice()),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates of the centre of cell (a, b) of the stage board. */
    cell: (a, b) => { const r = $('cv').getBoundingClientRect(); return geo ? { x: r.left + geo.cx(b), y: r.top + geo.cy(a) } : null; }
  };
  /** Cover: both orbits complete, wordless. */
  window.TRV_THUMB = () => { S.second = true; setScene('orbit', PERIOD[0]); paint.now(); };
  cards.pick(cards.initial('orbit'));   // a chapter may cite another card: ::: {.viz src="ganzhi-residues" preset="seven"}
  booting = false;
  paint();
})();
