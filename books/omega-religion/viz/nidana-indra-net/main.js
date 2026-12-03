/* NIDANA//INDRA · 缘起与帝网: cones, cuts and gluing obstructions, in three scenes.
     dag   the twelve links v₁ … v₁₂ as a directed chain plus the bypass v₇ → v₈′ → v₉ (aversive habit): for a link x the
           upset (cyan, everything x reaches) and the downset (magenta, everything that reaches x) unfold layer by layer;
           the page enumerates all 2¹³ subsets, keeps the open sets of the upper-set topology and checks that the open
           sets containing x meet in upset(x) and that the closure of {x} is downset(x)
     cut   the five removable conditions contact v₆, feeling v₇, craving v₈, aversion v₈′, clinging v₉; becoming v₁₀
           arises iff the remaining conditions keep a path from contact to becoming; the rail runs through the 32
           removal sets by size, and for each the page decides "cut?" and "hits every minimal support?"
     net   pearls (variables valued 0 / 1) and jewels (scopes with their allowed rows): the rail runs through all 2ⁿ
           global assignments; a jewel is satisfied or violated; a row of cells shows every assignment at once
   Every number is computed here by enumeration. Colours: cyan / magenta as in each legend, violet the second minimal
   support, amber only for what is current (the link x, the removal set R, the assignment g).
   Read-only probe for the browser suite: NI_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const SUB = '₀₁₂₃₄₅₆₇₈₉', sub = (n) => String(n).split('').map((d) => SUB[+d]).join('');
  const pop = (m) => { let c = 0; while (m) { c += m & 1; m >>>= 1; } return c; };
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  /** Canvas text. o: size, face, weight, align, base, alpha, halo. */
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function arrow(ctx, a, b, r, color, o) {
    o = o || {};
    const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const x0 = a.x + ux * (r + 2), y0 = a.y + uy * (r + 2), x1 = b.x - ux * (r + 3), y1 = b.y - uy * (r + 3);
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = o.width || 1.4; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.setLineDash(o.dash || []);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
    const h = Math.min(7, len * 0.3);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * h - uy * h * 0.45, y1 - uy * h + ux * h * 0.45); ctx.lineTo(x1 - ux * h + uy * h * 0.45, y1 - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* ---------- the twelve links and the bypass of aversion ---------- */
  const N = 13, BY = 12, RESULT = 9;
  const NAMES = [['无明', 'ignorance'], ['行', 'formations'], ['识', 'consciousness'], ['名色', 'name-and-form'], ['六入', 'six sense bases'], ['触', 'contact'],
    ['受', 'feeling'], ['爱', 'craving'], ['取', 'clinging'], ['有', 'becoming'], ['生', 'birth'], ['老死', 'aging-and-death'], ['嗔习', 'aversion']];
  const name = (i) => L(NAMES[i][0], NAMES[i][1]);
  const tag = (i) => (i === BY ? 'v₈′' : 'v' + sub(i + 1));
  const num = (i) => (i === BY ? '8′' : String(i + 1));
  const ORDER = [0, 1, 2, 3, 4, 5, 6, 7, BY, 8, 9, 10, 11];          // the slider runs v₁ … v₈, v₈′, v₉ … v₁₂
  const EDGES = [];
  for (let i = 0; i < 11; i++) EDGES.push([i, i + 1]);
  EDGES.push([6, BY], [BY, 8]);
  const OUT = Array.from({ length: N }, () => []);
  EDGES.forEach(([a, b]) => OUT[a].push(b));
  /** DIST[a][b]: length of the shortest directed path a → b (0 for a = b, −1 when b is not reachable). */
  const DIST = Array.from({ length: N }, (_, s) => {
    const d = new Array(N).fill(-1), q = [s]; d[s] = 0;
    while (q.length) { const u = q.shift(); for (const v of OUT[u]) if (d[v] < 0) { d[v] = d[u] + 1; q.push(v); } }
    return d;
  });
  const reach = (a, b) => DIST[a][b] >= 0;
  const bit = (i) => 1 << i, FULL = (1 << N) - 1;
  const maskOf = (pred) => { let m = 0; for (let i = 0; i < N; i++) if (pred(i)) m |= bit(i); return m; };
  const nodesOf = (m) => { const out = []; for (const i of ORDER) if (m & bit(i)) out.push(i); return out; };
  const UP = Array.from({ length: N }, (_, x) => maskOf((y) => reach(x, y)));
  const DOWN = Array.from({ length: N }, (_, x) => maskOf((y) => reach(y, x)));
  /* every open set of the upper-set topology: the subsets U with x ∈ U, x → y ⇒ y ∈ U */
  const OPEN = [];
  for (let m = 0; m <= FULL; m++) {
    let ok = true;
    for (let x = 0; x < N && ok; x++) if (m & bit(x)) for (let y = 0; y < N; y++) if (reach(x, y) && !(m & bit(y))) { ok = false; break; }
    if (ok) OPEN.push(m);
  }
  /** For each x: how many open sets contain it, their intersection, and the closure of {x} (the complement of the union
      of the open sets that miss x). */
  const TOPO = Array.from({ length: N }, (_, x) => {
    let meet = FULL, count = 0, away = 0;
    for (const m of OPEN) { if (m & bit(x)) { meet &= m; count++; } else away |= m; }
    return { count, meet, closure: FULL & ~away };
  });
  const ORDER_LAWS = (() => {
    let refl = true, trans = true, anti = true;
    for (let a = 0; a < N; a++) {
      if (!reach(a, a)) refl = false;
      for (let b = 0; b < N; b++) {
        if (a !== b && reach(a, b) && reach(b, a)) anti = false;
        for (let c = 0; c < N; c++) if (reach(a, b) && reach(b, c) && !reach(a, c)) trans = false;
      }
    }
    return { refl, trans, anti };
  })();
  const ecc = (x) => Math.max(1, ...DIST[x], ...DIST.map((d) => d[x]));

  /* ---------- cuts: five removable conditions, becoming as the result ---------- */
  const SRC = [5, 6, 7, BY, 8];   // contact, feeling, craving, aversion, clinging
  const ALL5 = 31, srcBit = (v) => 1 << SRC.indexOf(v);
  /** Becoming arises from the active conditions A iff a path runs from contact to becoming through them. */
  function provable(A) {
    if (!(A & srcBit(5))) return false;
    const ok = (v) => v === RESULT || (SRC.includes(v) && (A & srcBit(v)));
    const seen = new Set([5]), q = [5];
    while (q.length) { const u = q.shift(); if (u === RESULT) return true; for (const v of OUT[u]) if (!seen.has(v) && ok(v)) { seen.add(v); q.push(v); } }
    return false;
  }
  const PROV = Array.from({ length: 32 }, (_, A) => provable(A));
  const submasks = (A) => { const out = []; for (let s = A; ; s = (s - 1) & A) { out.push(s); if (!s) break; } return out; };
  const MINSUP = [], DELMIN = [];
  for (let A = 0; A < 32; A++) if (PROV[A]) {
    if (submasks(A).every((s) => s === A || !PROV[s])) MINSUP.push(A);
    if ([0, 1, 2, 3, 4].every((k) => !(A & (1 << k)) || !PROV[A & ~(1 << k)])) DELMIN.push(A);
  }
  const SETS = Array.from({ length: 32 }, (_, m) => m).sort((a, b) => pop(a) - pop(b) || a - b);
  const isCut = (R) => !PROV[ALL5 & ~R];
  const hitsAll = (R) => MINSUP.every((Sx) => (Sx & R) !== 0);
  const RESILIENCE = Math.min(...SETS.filter(isCut).map(pop)), MIN_HIT = Math.min(...SETS.filter(hitsAll).map(pop));
  const AGREE = SETS.filter((R) => isCut(R) === hitsAll(R)).length;
  const srcNodes = (A) => SRC.filter((v) => A & srcBit(v));
  const S1 = MINSUP[0], S2 = MINSUP[1];   // {contact, feeling, craving, clinging} and {contact, feeling, aversion, clinging}
  const setNames = (A) => `{${srcNodes(A).map(name).join(', ')}}`;

  /* ---------- the nets of jewels ---------- */
  const MODELS = {
    triangle: { name: ['三珠环', 'Three-jewel cycle'], pearls: ['x₁', 'x₂', 'x₃'], layout: 'ring',
      unit: [[0, -1], [0.866, 0.5], [-0.866, 0.5]],
      scopes: [{ label: 'sameLaw', vars: [0, 1], rows: ['00', '11'] }, { label: 'sameLaw', vars: [1, 2], rows: ['00', '11'] }, { label: 'differentLaw', vars: [0, 2], rows: ['01', '10'] }] },
    square: { name: ['四珠无弦环', 'Chordless four-cycle'], pearls: ['v₀', 'v₁', 'v₂', 'v₃'], layout: 'ring',
      unit: [[-0.707, -0.707], [0.707, -0.707], [0.707, 0.707], [-0.707, 0.707]],
      scopes: [{ label: 'e₀', vars: [0, 1], rows: ['00', '11'] }, { label: 'e₁', vars: [1, 2], rows: ['00', '11'] }, { label: 'e₂', vars: [2, 3], rows: ['00', '11'] }, { label: 'e₃', vars: [3, 0], rows: ['01', '10'] }] },
    clique: { name: ['三变量团', 'Three-variable clique'], pearls: ['v₀', 'v₁', 'v₂'], layout: 'ring',
      unit: [[0, -1], [0.866, 0.5], [-0.866, 0.5]],
      scopes: [{ label: 'e₀₁', vars: [0, 1], rows: ['01', '10'] }, { label: 'e₁₂', vars: [1, 2], rows: ['01', '10'] }, { label: 'e₀₂', vars: [0, 2], rows: ['01', '10'] }] },
    nori: { name: ['断流树', 'Tree without running intersection'], pearls: ['x₀', 'x₁'], layout: 'path', tree: [[0, 1], [1, 2]],
      scopes: [{ label: 'n₀', vars: [0], rows: ['0'] }, { label: 'n₁', vars: [1], rows: ['0'] }, { label: 'n₂', vars: [0], rows: ['1'] }] },
    ritree: { name: ['流交树', 'Running-intersection tree'], pearls: ['v₀', 'v₁', 'v₂', 'v₃'], layout: 'ring', tree: [[0, 1]], chord: [0, 2],
      unit: [[-0.707, -0.707], [0.707, -0.707], [0.707, 0.707], [-0.707, 0.707]],
      scopes: [{ label: 'n₁', vars: [0, 1, 2], rows: ['111'] }, { label: 'n₂', vars: [0, 2, 3], rows: ['110'] }] }
  };
  const MODEL_IDS = Object.keys(MODELS);
  const valOf = (n, g, i) => (g >> (n - 1 - i)) & 1;       // pearl 0 is the most significant digit of the index g
  const restrict = (n, g, vars) => vars.map((i) => valOf(n, g, i)).join('');
  for (const id of MODEL_IDS) {
    const M = MODELS[id], n = M.pearls.length, E = M.scopes.length;
    M.size = 1 << n;
    M.tally = Array.from({ length: M.size }, (_, g) => M.scopes.map((e) => e.rows.includes(restrict(n, g, e.vars))));
    M.globals = M.tally.map((s, g) => (s.every(Boolean) ? g : -1)).filter((g) => g >= 0);
    M.best = Math.max(...M.tally.map((s) => s.filter(Boolean).length));
    const proj = (e, I) => [...new Set(e.rows.map((r) => I.map((x) => r[e.vars.indexOf(x)]).join('')))].sort().join(',');
    const pairs = [];
    for (let a = 0; a < E; a++) for (let b = a + 1; b < E; b++) {
      const I = M.scopes[a].vars.filter((x) => M.scopes[b].vars.includes(x));
      const pa = proj(M.scopes[a], I), pb = proj(M.scopes[b], I);
      pairs.push({ a, b, I, pa, pb, equal: pa === pb, tree: !!(M.tree && M.tree.some(([p, q]) => (p === a && q === b) || (p === b && q === a))) });
    }
    M.pairs = pairs;
    M.checked = M.tree ? pairs.filter((p) => p.tree) : pairs;    // a tree checks its edges, a ring every pair
    // a ring of parity laws: each scope allows exactly {ab : a ⊕ b = p}; ω is the sum of the p around the ring
    M.parity = M.layout === 'ring' && !M.tree && M.scopes.every((e) => e.vars.length === 2 && e.rows.length === 2 && e.rows.every((r) => (+r[0] ^ +r[1]) === (+e.rows[0][0] ^ +e.rows[0][1])))
      ? M.scopes.reduce((s, e) => s + (+e.rows[0][0] ^ +e.rows[0][1]), 0) % 2 : null;
    if (id === 'ritree') {   // the decoder: each variable read from the first node whose scope holds it
      const dec = M.pearls.map((_, x) => { const k = M.scopes.findIndex((e) => e.vars.includes(x)); const e = M.scopes[k]; return +e.rows[0][e.vars.indexOf(x)]; });
      M.decoded = dec; M.decodedIndex = dec.reduce((s, v) => s * 2 + v, 0);
      M.decodeOk = M.scopes.every((e) => restrict(n, M.decodedIndex, e.vars) === e.rows[0]);
    }
  }

  /* ---------- state and what the rail means ---------- */
  const S = { scene: 'dag', x: 7, model: 'triangle' };
  let geo = {};
  const M = () => MODELS[S.model];
  const SC = {
    dag: { max: () => ecc(S.x), rate: () => 1.6, start: () => ecc(S.x) },
    cut: { max: () => 31, rate: () => 4, start: () => 0 },
    net: { max: () => M().size - 1, rate: () => Math.max(1.6, M().size / 6), start: () => 0 }
  };
  const step = () => Math.floor(clock.t + 1e-9);
  const curR = () => SETS[clamp(step(), 0, 31)];
  const curG = () => clamp(step(), 0, M().size - 1);
  const fmtG = (g) => `(${M().pearls.map((_, i) => valOf(M().pearls.length, g, i)).join(', ')})`;

  /* ---------- the graph of the links ---------- */
  function dagGeo(ctx, bx, words) {
    const rowH = Math.min(64, bx.h / 6), r = clamp(rowH * 0.3, 6, 13), gap = r + 7;
    let font = 0, wl = 0, wr = 0, wb = 0, d = 0;
    if (words) for (const f of [11, 10, 9]) {
      ctx.font = `${f}px ${face('body')}`;
      const w = (i) => ctx.measureText(name(i)).width;
      const l = Math.max(...[0, 1, 2, 3, 4, 5].map(w)), rr = Math.max(...[6, 7, 8, 9, 10, 11].map(w)), b = w(BY);
      const room = (bx.w - l - rr - 2 * gap) / 2, need = (5 * r + 12 + b) / 2;
      if (room >= need) { font = f; wl = l; wr = rr; wb = b; d = Math.min(room, Math.max(need, Math.min(180, bx.w * 0.2))); break; }
    }
    if (!font) d = Math.min(bx.w / 2 - r - 6, Math.max(3 * r, Math.min(170, bx.w * 0.22)));
    const total = (font ? wl + wr + 2 * gap : 0) + 2 * d, left = bx.x + (bx.w - total) / 2;
    const xl = left + (font ? wl + gap : 0), xr = xl + 2 * d;
    const y0 = bx.y + (bx.h - 6 * rowH) / 2 + rowH / 2, Y = (row) => y0 + row * rowH;
    const pos = new Array(N);
    for (let i = 0; i < 6; i++) pos[i] = { x: xl, y: Y(i), side: 'l' };
    for (let i = 6; i < 12; i++) pos[i] = { x: xr, y: Y(11 - i), side: 'r' };
    let xb = xr - Math.max(3 * r, 0.8 * d);
    if (font) xb = Math.max(xb, xl + 2 * r + 12 + wb);
    pos[BY] = { x: Math.min(xb, xr - 3 * r), y: Y(4), side: 'b' };
    return { r, font, pos };
  }
  function drawNode(ctx, G, i, s) {
    const p = G.pos[i], r = G.r;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, kit.TAU);
    if (s.glow) { ctx.shadowColor = s.glow; ctx.shadowBlur = 12; }
    ctx.fillStyle = s.fill || P.stage; ctx.fill(); ctx.shadowBlur = 0;
    ctx.setLineDash(s.dash || []); ctx.lineWidth = s.width || 1.4; ctx.strokeStyle = s.stroke || P.lineHot; ctx.stroke(); ctx.setLineDash([]);
    if (s.numbers && r >= 9) text(ctx, num(i), p.x, p.y + 0.5, s.numColor || P.dim, { align: 'center', size: i === BY ? 9 : 10, weight: 600 });
    if (G.font && s.label) {
      const lx = p.side === 'r' ? p.x + r + 7 : p.x - r - (p.side === 'b' ? 5 : 7);
      text(ctx, name(i), lx, p.y, s.labelColor || P.dim, { align: p.side === 'r' ? 'left' : 'right', size: G.font, face: 'body', weight: s.bold ? 600 : 0 });
    }
  }
  function drawDag(ctx, bx, words, t) {
    const G = dagGeo(ctx, bx, words), x = S.x, k = Math.floor(t + 1e-9);
    const inUp = (y) => DIST[x][y] >= 0 && DIST[x][y] <= k, inDown = (y) => DIST[y][x] >= 0 && DIST[y][x] <= k;
    for (const [a, b] of EDGES) {
      const up = inUp(a) && inUp(b), down = inDown(a) && inDown(b);
      arrow(ctx, G.pos[a], G.pos[b], G.r, up ? P.cyan : down ? P.magenta : P.lineHot, { width: up || down ? 2.2 : 1.2, alpha: up || down ? 1 : 0.8 });
    }
    for (let i = 0; i < N; i++) {
      const cur = i === x, up = inUp(i), down = inDown(i);
      drawNode(ctx, G, i, cur ? { fill: P.amber, stroke: P.amber, glow: P.amber, numColor: P.stage, numbers: words, label: words, labelColor: P.amber, bold: true }
        : up ? { fill: TRV.alpha(P.cyan, 0.22), stroke: P.cyan, width: 1.8, numColor: P.ink, numbers: words, label: words, labelColor: P.ink }
          : down ? { fill: TRV.alpha(P.magenta, 0.22), stroke: P.magenta, width: 1.8, numColor: P.ink, numbers: words, label: words, labelColor: P.ink }
            : { numbers: words, label: words });
    }
    return G;
  }
  function drawCut(ctx, bx, words, t) {
    const G = dagGeo(ctx, bx, words), R = SETS[clamp(Math.floor(t + 1e-9), 0, 31)], A = ALL5 & ~R, arises = PROV[A];
    const hit1 = (S1 & R) !== 0, hit2 = (S2 & R) !== 0;
    const only1 = [[6, 7], [7, 8]], only2 = [[6, BY], [BY, 8]], shared = [[5, 6], [8, RESULT]];
    const has = (list, a, b) => list.some(([p, q]) => p === a && q === b);
    for (const [a, b] of EDGES) {
      let color = P.lineHot, s = { width: 1.1, alpha: 0.5 };
      if (has(only1, a, b)) { color = hit1 ? P.dim : P.cyan; s = hit1 ? { width: 1.3, dash: [4, 4], alpha: 0.7 } : { width: 2.4 }; }
      else if (has(only2, a, b)) { color = hit2 ? P.dim : P.violet; s = hit2 ? { width: 1.3, dash: [4, 4], alpha: 0.7 } : { width: 2.4 }; }
      else if (has(shared, a, b)) { const dead = hit1 && hit2; color = dead ? P.dim : P.ink; s = dead ? { width: 1.3, dash: [4, 4], alpha: 0.7 } : { width: 2.4 }; }
      arrow(ctx, G.pos[a], G.pos[b], G.r, color, s);
    }
    for (let i = 0; i < N; i++) {
      if (SRC.includes(i)) {
        const removed = !!(R & srcBit(i)), tint = i === 7 ? P.cyan : i === BY ? P.violet : P.ink;
        drawNode(ctx, G, i, removed ? { stroke: P.amber, width: 2.2, numColor: P.amber, numbers: words, label: words, labelColor: P.dim }
          : { fill: TRV.alpha(tint, 0.16), stroke: tint, width: 1.8, numColor: P.ink, numbers: words, label: words, labelColor: P.ink });
        if (removed) {   // a cross through the removed condition
          const p = G.pos[i], q = G.r * 0.95;
          ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x - q, p.y - q); ctx.lineTo(p.x + q, p.y + q); ctx.moveTo(p.x + q, p.y - q); ctx.lineTo(p.x - q, p.y + q); ctx.stroke();
        }
      } else if (i === RESULT) {
        drawNode(ctx, G, i, arises ? { fill: TRV.alpha(P.cyan, 0.35), stroke: P.cyan, width: 2.4, glow: P.cyan, numColor: P.ink, numbers: words, label: words, labelColor: P.cyan, bold: true }
          : { stroke: P.magenta, width: 2.2, dash: [3, 3], numColor: P.magenta, numbers: words, label: words, labelColor: P.magenta, bold: true });
      } else drawNode(ctx, G, i, { stroke: P.faint, numColor: P.faint, numbers: words, label: words, labelColor: P.faint });
    }
    return G;
  }

  /* ---------- the net: pearls, jewels and the row of all assignments ---------- */
  function netGeo(ctx, area, words) {
    const Mo = M(), n = Mo.pearls.length, pr = words ? 15 : 12, compact = words && (area.w < 470 || area.h < 250);
    const boxes = Mo.scopes.map((e) => {
      if (!words) return { w: 22, h: 22 };
      ctx.font = `10px ${face()}`; const w1 = compact ? 0 : ctx.measureText(`${e.label} · ${e.vars.map((i) => Mo.pearls[i]).join('')}`).width;
      ctx.font = `600 11.5px ${face()}`; const w2 = ctx.measureText(`{${e.rows.join(', ')}}`).width;
      return { w: Math.ceil(Math.max(w1, w2 + 18)) + 18, h: compact ? 24 : 38, compact };
    });
    const cx = area.x + area.w / 2, cy = area.y + area.h / 2;
    if (Mo.layout === 'path') {
      const by = area.y + Math.max(boxes[0].h / 2 + 4, area.h * 0.26), py = area.y + area.h * 0.76;
      const fx = [1 / 6, 1 / 2, 5 / 6], room = area.w / 3;
      const bxs = boxes.map((b, k) => ({ ...b, w: Math.min(b.w, room - 8), cx: area.x + area.w * fx[k], cy: by }));
      return { pr, pearls: [{ x: area.x + area.w * 0.3, y: py, lx: 0, ly: 1 }, { x: area.x + area.w * 0.7, y: py, lx: 0, ly: 1 }], boxes: bxs };
    }
    const U = Mo.unit, dirs = Mo.scopes.map((e) => {
      const m = [0, 1].map((k) => e.vars.reduce((s, i) => s + U[i][k], 0) / e.vars.length), len = Math.hypot(m[0], m[1]) || 1;
      return { m, u: [m[0] / len, m[1] / len] };
    });
    const lay = (R) => {
      const pearls = U.map(([ux, uy]) => ({ x: ux * R, y: uy * R, lx: ux, ly: uy }));
      // a jewel sits just outside the middle of its pearls; if that covers a pearl (a small ring), it moves further out
      const near = (px, py, x, y, b, r) => Math.hypot(Math.max(Math.abs(px - x) - b.w / 2, 0), Math.max(Math.abs(py - y) - b.h / 2, 0)) < r;
      const hits = (x, y, b) => pearls.some((p) => near(p.x, p.y, x, y, b, pr + 6) || (words && near(p.x + p.lx * (pr + 13), p.y + p.ly * (pr + 11), x, y, b, 8)));
      const bxs = boxes.map((b, k) => {
        const { m, u } = dirs[k], ext = Math.abs(u[0]) * b.w / 2 + Math.abs(u[1]) * b.h / 2;
        let d = ext + 16;
        while (d < ext + 16 + 2 * R + 40 && hits(m[0] * R + u[0] * d, m[1] * R + u[1] * d, b)) d += 2;
        return { ...b, cx: m[0] * R + u[0] * d, cy: m[1] * R + u[1] * d };
      });
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of pearls) { const e = pr + (words ? 22 : 4); x0 = Math.min(x0, p.x - e); x1 = Math.max(x1, p.x + e); y0 = Math.min(y0, p.y - e); y1 = Math.max(y1, p.y + e); }
      for (const b of bxs) { x0 = Math.min(x0, b.cx - b.w / 2); x1 = Math.max(x1, b.cx + b.w / 2); y0 = Math.min(y0, b.cy - b.h / 2); y1 = Math.max(y1, b.cy + b.h / 2); }
      return { pearls, bxs, x0, x1, y0, y1 };
    };
    let lo = 12, hi = 220;
    for (let it = 0; it < 24; it++) { const mid = (lo + hi) / 2, l = lay(mid); if (l.x1 - l.x0 <= area.w && l.y1 - l.y0 <= area.h) lo = mid; else hi = mid; }
    const l = lay(lo), ox = cx - (l.x0 + l.x1) / 2, oy = cy - (l.y0 + l.y1) / 2;
    return { pr, R: lo, pearls: l.pearls.map((p) => ({ ...p, x: p.x + ox, y: p.y + oy })), boxes: l.bxs.map((b) => ({ ...b, cx: b.cx + ox, cy: b.cy + oy })) };
  }
  function drawNet(ctx, bx, words, t) {
    const Mo = M(), n = Mo.pearls.length, g = clamp(Math.floor(t + 1e-9), 0, Mo.size - 1), sat = Mo.tally[g];
    const tallyH = words ? 46 : 26, area = { x: bx.x, y: bx.y, w: bx.w, h: Math.max(60, bx.h - tallyH - 8) };
    const G = netGeo(ctx, area, words);
    const colorOf = (k) => (sat[k] ? P.cyan : P.magenta);
    if (Mo.tree) for (const [a, b] of Mo.tree) {   // the tree that joins the jewels
      const A = G.boxes[a], B = G.boxes[b];
      ctx.strokeStyle = P.lineHot; ctx.lineWidth = 3; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.moveTo(A.cx, A.cy); ctx.lineTo(B.cx, B.cy); ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (Mo.chord) {   // the separator of the two nodes of a running-intersection tree
      const p = G.pearls[Mo.chord[0]], q = G.pearls[Mo.chord[1]];
      ctx.strokeStyle = P.sigma; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.setLineDash([]);
      if (words) text(ctx, `{${Mo.chord.map((i) => Mo.pearls[i]).join(', ')}}`, (p.x + q.x) / 2 + 8, (p.y + q.y) / 2 - 10, P.sigma, { size: 10.5, halo: true });
    }
    Mo.scopes.forEach((e, k) => {   // spokes from each jewel to its pearls
      const b = G.boxes[k];
      for (const i of e.vars) { const p = G.pearls[i]; ctx.strokeStyle = TRV.alpha(colorOf(k), 0.6); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(b.cx, b.cy); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    });
    Mo.scopes.forEach((e, k) => {
      const b = G.boxes[k], x = b.cx - b.w / 2, y = b.cy - b.h / 2, c = colorOf(k);
      rrect(ctx, x, y, b.w, b.h, 6); ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fill(); ctx.fillStyle = TRV.alpha(c, 0.14); ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.stroke();
      if (words) {
        if (!b.compact) text(ctx, `${e.label} · ${e.vars.map((i) => Mo.pearls[i]).join('')}`, x + 9, y + 12, P.dim, { size: 10 });
        text(ctx, `{${e.rows.join(', ')}}`, x + 9, b.compact ? y + b.h / 2 + 0.5 : y + 27, P.ink, { size: 11.5, weight: 600 });
        text(ctx, sat[k] ? '✓' : '✗', x + b.w - 8, y + b.h / 2, c, { size: 13, weight: 700, align: 'right' });
      }
    });
    G.pearls.forEach((p, i) => {
      ctx.beginPath(); ctx.arc(p.x, p.y, G.pr, 0, kit.TAU); ctx.fillStyle = P.stage; ctx.fill();
      ctx.fillStyle = TRV.alpha(P.amber, 0.12); ctx.fill(); ctx.shadowColor = P.amber; ctx.shadowBlur = 8; ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke(); ctx.shadowBlur = 0;
      if (words) text(ctx, String(valOf(n, g, i)), p.x, p.y + 0.5, P.ink, { size: 14, weight: 700, align: 'center' });
      else { ctx.beginPath(); ctx.arc(p.x, p.y, 3.5, 0, kit.TAU); ctx.fillStyle = valOf(n, g, i) ? P.ink : P.dim; ctx.fill(); }
      if (words) text(ctx, Mo.pearls[i], p.x + p.lx * (G.pr + 13), p.y + p.ly * (G.pr + 11), P.dim, { size: 11.5, align: 'center' });
    });
    // every assignment at once: the height of a cell is the number of jewels it satisfies; a full cell is a global state
    const E = Mo.scopes.length, cw = Math.min(24, (bx.w - 8) / Mo.size), cells = cw * Mo.size, x0 = bx.x + (bx.w - cells) / 2;
    const top = bx.y + bx.h - tallyH + (words ? 4 : 2), ch = words ? 22 : 20;
    for (let k = 0; k < Mo.size; k++) {
      const s = Mo.tally[k].filter(Boolean).length, x = x0 + k * cw + 1, w = Math.max(1, cw - 2), h = ch * s / E;
      ctx.fillStyle = TRV.alpha(P.lineHot, 0.35); ctx.fillRect(x, top, w, ch);
      ctx.fillStyle = s === E ? P.cyan : TRV.alpha(P.dim, 0.75); ctx.fillRect(x, top + ch - h, w, h);
      if (k === g) { ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.strokeRect(x - 1.5, top - 1.5, w + 3, ch + 3); }
    }
    if (words) text(ctx, L(`${Mo.size} 个赋值 · 全局态 ${Mo.globals.length} 个`, `${Mo.size} assignments · global states: ${Mo.globals.length}`),
      bx.x + bx.w / 2, top + ch + 11, P.dim, { size: 10.5, align: 'center', face: 'body' });
    return G;
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: the cone of craving beside the four-cycle that cannot glue
      const keep = S.model; S.model = 'square';
      geo.dag = drawDag(ctx, { x: W * 0.04, y: H * 0.08, w: W * 0.5, h: H * 0.84 }, false, ecc(S.x));
      drawNet(ctx, { x: W * 0.56, y: H * 0.12, w: W * 0.4, h: H * 0.76 }, false, 15);
      S.model = keep;
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'dag') geo.dag = drawDag(ctx, bx, true, clock.t);
    else if (S.scene === 'cut') geo.dag = drawCut(ctx, bx, true, clock.t);
    else geo.net = drawNet(ctx, bx, true, clock.t);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'dag') {
      const mx = ecc(S.x), up = [], down = [];
      for (let k = 0; k <= mx; k++) { up.push([k, pop(maskOf((y) => DIST[S.x][y] >= 0 && DIST[S.x][y] <= k))]); down.push([k, pop(maskOf((y) => DIST[y][S.x] >= 0 && DIST[y][S.x] <= k))]); }
      const g = kit.plot(cv, { x: [0, mx], y: [0, N], pad: [30, 12, 10, 22] });
      g.axes({ yTicks: [0, 5, 10, 13], xTicks: Array.from({ length: mx + 1 }, (_, k) => k).filter((k) => mx <= 8 || k % 2 === 0 || k === mx), xLabel: L('层', 'layer') });
      const stair = (pts) => pts.flatMap(([k, v], j) => (j ? [[k, pts[j - 1][1]], [k, v]] : [[k, v]]));
      g.line(stair(up), P.cyan, { width: 2 }); g.line(stair(down), P.magenta, { width: 2 });
      g.vline(clamp(clock.t, 0, mx), P.amber, { alpha: 0.8 });
      g.legend([[P.cyan, `|upset(${tag(S.x)})|`], [P.magenta, `|downset(${tag(S.x)})|`]], { right: false });
      $('pTitle').textContent = L('一层层展开的上集与下集', 'Upset and downset, layer by layer'); $('pMeta').textContent = `${pop(UP[S.x])} · ${pop(DOWN[S.x])}`;
    } else if (S.scene === 'cut') {
      const g = kit.plot(cv, { x: [0, 32], y: [0, 2], pad: [86, 10, 8, 22] }), k = clamp(step(), 0, 31);
      SETS.forEach((R, j) => {
        g.rect(j + 0.08, 1.1, j + 0.92, 1.9, isCut(R) ? P.cyan : P.faint, { alpha: isCut(R) ? 0.9 : 0.5 });
        g.rect(j + 0.08, 0.1, j + 0.92, 0.9, hitsAll(R) ? P.cyan : P.faint, { alpha: hitsAll(R) ? 0.9 : 0.5 });
      });
      g.rect(k, 0, k + 1, 2, P.amber, { fill: false, stroke: P.amber, width: 2 });
      g.axes({ yTicks: [[1.5, L('截断', 'a cut')], [0.5, L('命中全部', 'hits all')]], xTicks: [[0.5, '0'], [3.5, '1'], [11, '2'], [21, '3'], [28.5, '4'], [31.5, '5']], frame: false });
      $('pTitle').textContent = L('32 个断除集按大小排开：两行处处一致', 'The 32 removal sets by size: the two rows agree everywhere'); $('pMeta').textContent = `|R| · ${AGREE}/32`;
    } else {
      const Mo = M(), E = Mo.scopes.length, gcur = curG(), g = kit.plot(cv, { x: [0, Mo.size], y: [0, E], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: Array.from({ length: E + 1 }, (_, k) => k), xTicks: Mo.size <= 8 ? Array.from({ length: Mo.size }, (_, k) => [k + 0.5, String(k)]) : [[0.5, '0'], [Mo.size - 0.5, String(Mo.size - 1)]], xLabel: Mo.size <= 8 ? 'g' : '' });
      Mo.tally.forEach((s, k) => { const c = s.filter(Boolean).length; g.rect(k + 0.1, 0, k + 0.9, c, c === E ? P.cyan : P.dim, { alpha: c === E ? 0.9 : 0.6 }); });
      g.hline(E, P.cyan, { dash: [4, 3], alpha: 0.7 });
      g.rect(gcur, 0, gcur + 1, E, P.amber, { fill: false, stroke: P.amber, width: 2 });
      $('pTitle').textContent = L('每个赋值满足几颗宝珠', 'How many jewels each assignment satisfies'); $('pMeta').textContent = L(`最多 ${Mo.best}/${E}`, `best ${Mo.best}/${E}`);
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    dag: [['cy', '上集 upset(x)：开集', 'upset(x): an open set'], ['mg', '下集 downset(x)：{x} 的闭包', 'downset(x): the closure of {x}'], ['am', '当前选中的 x', 'the current x']],
    cut: [['cy', 'S₁ 经过爱', 'S₁ through craving'], ['vi', 'S₂ 经过嗔习', 'S₂ through aversion'], ['am', '当前断除集 R', 'the current removal set R']],
    net: [['cy box', '宝珠满足', 'jewel satisfied'], ['mg box', '宝珠违反', 'jewel violated'], ['am', '当前赋值 g', 'the current assignment g']]
  };
  const mark = (ok) => `<span class="nummark">${ok ? '✓' : '✗'}</span>`;
  const list = (m) => `{${nodesOf(m).map(tag).join(', ')}}`;
  function drawText() {
    let big, hud, note, rows, focus, verdict, aside;
    if (S.scene === 'dag') {
      const x = S.x, mx = ecc(x), k = Math.min(mx, step()), T = TOPO[x], done = k >= mx;
      big = L(`${name(x)} ${tag(x)} 的上集与下集`, `Upset and downset of ${name(x)} ${tag(x)}`);
      hud = done ? L(`上集 ${pop(UP[x])} 个节点：含 ${tag(x)} 的最小开集 · 下集 ${pop(DOWN[x])} 个：{${tag(x)}} 的闭包`, `upset: ${pop(UP[x])} nodes, the least open set containing ${tag(x)} · downset: ${pop(DOWN[x])} nodes, the closure of {${tag(x)}}`)
        : L(`第 ${k} 层，共 ${mx} 层 · 向前 ${pop(maskOf((y) => DIST[x][y] >= 0 && DIST[x][y] <= k))} 个，向后 ${pop(maskOf((y) => DIST[y][x] >= 0 && DIST[y][x] <= k))} 个`, `layer ${k} of ${mx} · ${pop(maskOf((y) => DIST[x][y] >= 0 && DIST[x][y] <= k))} forward, ${pop(maskOf((y) => DIST[y][x] >= 0 && DIST[y][x] <= k))} backward`);
      rows = [
        ['key', L(`上集 upset(${tag(x)})：${tag(x)} 能到达的一切`, `upset(${tag(x)}): everything ${tag(x)} reaches`), `${list(UP[x])}`],
        ['m', L(`下集 downset(${tag(x)})：能到达 ${tag(x)} 的一切`, `downset(${tag(x)}): everything that reaches ${tag(x)}`), `${list(DOWN[x])}`],
        ['c wide', L(`含 ${tag(x)} 的开集（${OPEN.length} 个开集中）与它们的交`, `open sets containing ${tag(x)} (of ${OPEN.length} open sets) and their intersection`), L(`${T.count} 个，交 = upset(${tag(x)}) `, `${T.count}, meeting in upset(${tag(x)}) `) + mark(T.meet === UP[x])],
        ['wide', L(`{${tag(x)}} 的闭包（不含 ${tag(x)} 的开集之并的补）`, `closure of {${tag(x)}} (the complement of the open sets missing ${tag(x)})`), L('= downset ', '= downset ') + mark(T.closure === DOWN[x])],
        ['wide', L('可达关系：自反 · 传递 · 反对称', 'reachability: reflexive · transitive · antisymmetric'), `${mark(ORDER_LAWS.refl)} ${mark(ORDER_LAWS.trans)} ${mark(ORDER_LAWS.anti)}`]
      ];
      note = L('开集对向前传播封闭：一个条件在，它的后果都在。闭包向上游回溯：要有 x，它的一切前缘都得在。', 'Open sets are closed under forward propagation: where a condition is, all its consequences are. The closure goes upstream: for x to be, everything before it must be.');
      focus = [L('支', 'LINK'), `${tag(x)} ${name(x)}`]; verdict = [L('上 · 下', 'UP · DOWN'), `${pop(UP[x])} · ${pop(DOWN[x])}`]; aside = 'upperSetTopology';
    } else if (S.scene === 'cut') {
      const R = curR(), A = ALL5 & ~R, arises = PROV[A], h1 = (S1 & R) !== 0, h2 = (S2 & R) !== 0;
      big = R ? L(`断除 R = ${setNames(R)}`, `Remove R = ${setNames(R)}`) : L('不断除任何条件', 'Remove nothing');
      hud = arises ? L(`“有”仍生起：${!h1 ? 'S₁' : 'S₂'} 没有被命中`, `becoming still arises: ${!h1 ? 'S₁' : 'S₂'} is not hit`)
        : L(`“有”止息：R 命中 S₁ 与 S₂ · 最小截断的大小是 ${RESILIENCE}`, `becoming ceases: R hits S₁ and S₂ · the least cut has size ${RESILIENCE}`);
      rows = [
        ['key', L('断除 R 之后，“有”', 'After removing R, becoming'), `<span class="${arises ? 'c-cy' : 'c-mg'}">${arises ? L('仍生起', 'still arises') : L('止息', 'ceases')}</span> · ${L('是截断', 'a cut')} ${mark(!arises)}`],
        ['c', L('R 命中 S₁', 'R hits S₁'), mark(h1)], ['m', L('R 命中 S₂', 'R hits S₂'), mark(h2)],
        ['wide', L('极小支集（穷举 32 个子集；逐一删一个元素检查，得到同一族）', 'minimal supports (all 32 subsets; deleting one element at a time gives the same family)'),
          `S₁ = {${srcNodes(S1).map(tag).join(', ')}} · S₂ = {${srcNodes(S2).map(tag).join(', ')}} ` + mark(MINSUP.length === 2 && DELMIN.join() === MINSUP.join())],
        ['wide', L('32 个断除集：是截断 ⇔ 命中每个极小支集', 'all 32 removal sets: a cut ⇔ hits every minimal support'), `${AGREE}/32 ` + mark(AGREE === 32)],
        ['wide', L('最小截断 = 最小命中集', 'least cut = least hitting set'), `${RESILIENCE} = ${MIN_HIT} ` + mark(RESILIENCE === MIN_HIT)]
      ];
      note = L('S₁ 与 S₂ 的公共部分 {触, 受, 取} 里任取一个，就同时命中两条通路；只断爱或只断嗔习，另一条仍通。', 'Any one of the shared conditions {contact, feeling, clinging} hits both paths at once; removing craving alone or aversion alone leaves the other path open.');
      focus = ['R', R ? `{${srcNodes(R).map(tag).join(', ')}}` : '∅']; verdict = [L('有', 'BECOMING'), arises ? L('生起', 'ARISES') : L('止息', 'CEASES')]; aside = 'IsSourceCut ⇔ Hits';
    } else {
      const Mo = M(), n = Mo.pearls.length, E = Mo.scopes.length, g = curG(), s = Mo.tally[g].filter(Boolean).length, ok = Mo.checked.filter((p) => p.equal).length;
      big = L(Mo.name[0], Mo.name[1]);
      hud = L(`g = ${fmtG(g)}：满足 ${s}/${E} 颗宝珠 · ${Mo.size} 个赋值中全局态 ${Mo.globals.length} 个`, `g = ${fmtG(g)}: ${s}/${E} jewels · global states: ${Mo.globals.length} of ${Mo.size}`);
      const special = S.model === 'clique' ? [L('鸽笼：可取的值的个数 < 两两要不同的珠子数', 'pigeonhole: values available < pearls that must differ pairwise'), `2 < ${n} ` + mark(2 < n)]
        : S.model === 'nori' ? [L('x₀：n₀ 要的值，n₂ 要的值（中间的 n₁ 不含 x₀）', 'x₀: the value n₀ wants, the value n₂ wants (n₁ in between does not hold x₀)'), '0 ≠ 1']
          : S.model === 'ritree' ? [L('解码（每个变量取自第一个含它的节点），限制回 n₁、n₂ 恰为两行', 'decoded (each variable read from the first node that holds it); it restricts to the rows of n₁ and n₂'), `(${Mo.decoded.join(', ')}) ` + mark(Mo.decodeOk && Mo.globals.length === 1 && Mo.globals[0] === Mo.decodedIndex)]
            : [L('环路奇偶 ω（每颗“同”记 0，“异”记 1）', 'cycle parity ω (0 for each "same", 1 for each "different")'), `ω = ${Mo.parity} ≠ 0 ` + mark(Mo.parity === 1)];
      rows = [
        ['key', L(`全局态（${Mo.size} 个赋值逐一检查）`, `global states (all ${Mo.size} assignments checked)`), `<span class="${Mo.globals.length ? 'c-cy' : 'c-mg'}">${Mo.globals.length}</span>`],
        ['c wide', Mo.tree ? L('树边两端在交叠上的投影相同（n₀ 与 n₂ 不是树边）', 'tree edges whose two ends project equally on the overlap (n₀ and n₂ are not a tree edge)') : L('两两交叠上投影相同的宝珠对', 'pairs of jewels with equal projections on their overlap'),
          `${ok}/${Mo.checked.length} ` + mark(ok === Mo.checked.length)],
        ['wide', L('当前赋值 g 满足的宝珠 · 最好的赋值满足的宝珠', 'jewels the current g satisfies · jewels the best assignment satisfies'), `${s}/${E} · ${Mo.best}/${E}`],
        ['wide', special[0], special[1]]
      ];
      note = Mo.globals.length ? L('流交性质让局部证书一路传下去：解码出的全局态正是证书的两行。', 'Running intersection carries the local certificate along the tree: the decoded global state is exactly its two rows.')
        : L('局部处处相容，全局却没有一个赋值满足全部宝珠：相容是两两的，粘合是整体的。', 'Locally everything agrees, yet no assignment satisfies every jewel: agreement is pairwise, gluing is global.');
      focus = ['g', fmtG(g)]; verdict = [L('全局态', 'GLOBAL'), String(Mo.globals.length)]; aside = `2${String(n).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('')} = ${Mo.size}`;
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    const html = rows.map(([cls, dt, dd]) => `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`).join('');
    if ($('roList')._h !== html) { $('roList').innerHTML = html; $('roList')._h = html; }
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillFocus').innerHTML = `${focus[0]} <strong>${TRV.esc(focus[1])}</strong>`;
    $('pillVerdict').innerHTML = `${verdict[0]} <strong>${verdict[1]}</strong>`;
    fNode.set(ORDER.indexOf(S.x));
    srcButtons.forEach((b) => b.setAttribute('aria-pressed', String(S.scene === 'cut' && !!(curR() & srcBit(+b.dataset.src)))));
  }

  /* ---------- controls ---------- */
  const srcButtons = SRC.map((v) => {
    const b = document.createElement('button');
    b.className = 'chip'; b.dataset.src = String(v); b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<span class="zh">${NAMES[v][0]} ${tag(v)}</span><span class="en">${NAMES[v][1]} ${tag(v)}</span>`;
    $('srcChips').appendChild(b);
    return b;
  });
  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 7, t: 7, rate: 1.6, step: 1,
    format: (t, max) => {
      const k = Math.floor(t + 1e-9);
      return S.scene === 'dag' ? `${L('第 ', 'LAYER ')}${k}${L(' 层', '')} <small>/ ${Math.round(max)}</small>` : S.scene === 'cut' ? `R #${k} <small>/ 31</small>` : `g #${k} <small>/ ${Math.round(max)}</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start() : t);
  }
  function showFor() {
    document.querySelectorAll('[data-scenes]').forEach((el) => {
      const models = el.dataset.models;
      el.hidden = !el.dataset.scenes.split(' ').includes(S.scene) || (!!models && !models.split(' ').includes(S.model));
    });
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); showFor(); fitClock(t); }
  function setModel(m, t) { S.model = m; modelChips.set(m, true); showFor(); if (S.scene === 'net') fitClock(t); else paint(); }
  function pickNode(x) { S.x = x; if (S.scene !== 'dag') setScene('dag'); else fitClock(); }
  function setRemoved(R) { if (S.scene !== 'cut') setScene('cut', SETS.indexOf(R)); else { clock.pause(); clock.set(SETS.indexOf(R)); } }
  const leave = () => cards.mark(null);
  const handOff = (ev) => { if (!ev || !(ev.detail > 0)) return; const st = $('stage'); if (!st.hasAttribute('tabindex')) st.setAttribute('tabindex', '-1'); st.focus({ preventScroll: true }); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const modelChips = kit.chips($('modelChips'), 'model', (v) => { leave(); setModel(v); });
  const fNode = kit.field($('xNode'), { fmt: (v) => `${tag(ORDER[v])} ${name(ORDER[v])}`, onInput: (v) => { leave(); pickNode(ORDER[v]); } });
  srcButtons.forEach((b) => b.addEventListener('click', (ev) => { leave(); setRemoved((S.scene === 'cut' ? curR() : 0) ^ srcBit(+b.dataset.src)); handOff(ev); }));
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('dag'); }, 2: () => { leave(); setScene('cut'); }, 3: () => { leave(); setScene('net'); } });
  // direct manipulation: a node of the graph (pick it, or remove it), a pearl of the net (flip it)
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    if ((S.scene === 'dag' || S.scene === 'cut') && geo.dag) {
      let best = -1, bd = (geo.dag.r + 8) ** 2;
      geo.dag.pos.forEach((p, i) => { const d = (p.x - px) ** 2 + (p.y - py) ** 2; if (d < bd) { bd = d; best = i; } });
      if (best < 0) return;
      if (S.scene === 'dag') { leave(); pickNode(best); } else if (SRC.includes(best)) { leave(); setRemoved(curR() ^ srcBit(best)); }
    } else if (S.scene === 'net' && geo.net) {
      const Mo = M(), n = Mo.pearls.length;
      const i = geo.net.pearls.findIndex((p) => (p.x - px) ** 2 + (p.y - py) ** 2 <= (geo.net.pr + 8) ** 2);
      if (i >= 0) { leave(); clock.pause(); clock.set(curG() ^ (1 << (n - 1 - i))); }
    }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    cone: { scene: 'dag', x: 7, play: true, still: 'end' },
    craving: { scene: 'cut', R: [7] }, cut: { scene: 'cut', R: [6] },
    triangle: { scene: 'net', model: 'triangle', play: true, still: 'end' }, square: { scene: 'net', model: 'square', play: true, still: 'end' },
    clique: { scene: 'net', model: 'clique', play: true, still: 5 }, nori: { scene: 'net', model: 'nori', at: 0 }, ritree: { scene: 'net', model: 'ritree', at: 14 }
  };
  const NOTES = {
    cone: ['选“爱”v₈：青色的上集 {v₈ … v₁₂} 是它向前能到达的一切，也是含 v₈ 的最小开集；品红的下集 {v₁ … v₈} 是 {v₈} 的闭包：要有爱，上游的一切都得在。', 'Pick craving v₈: the cyan upset {v₈ … v₁₂} is everything it reaches and the least open set containing v₈; the magenta downset {v₁ … v₈} is the closure of {v₈}: craving needs everything upstream of it.'],
    craving: ['只断“爱”v₈：S₁ 断了，但 S₂ 经嗔习 v₈′ 仍从触通到有。R = {爱} 没有命中 S₂，所以不是截断。', 'Remove craving v₈ alone: S₁ breaks, but S₂ still runs from contact to becoming through aversion v₈′. R = {craving} misses S₂, so it is not a cut.'],
    cut: ['断“受”v₇：它同时在 S₁ 与 S₂ 里，一个条件就命中两个极小支集，“有”止息。最小截断的大小是 1，等于最小命中集的大小。', 'Remove feeling v₇: it lies in both S₁ and S₂, so one condition hits both minimal supports and becoming ceases. The least cut has size 1, and so has the least hitting set.'],
    triangle: ['三颗珠 x₁、x₂、x₃，两颗宝珠要求“相同”，一颗要求“不同”。每个交叠处的投影都是 {0, 1}，可是 8 个三元组逐一试过，最多满足两颗宝珠：没有全局态。', 'Three pearls x₁, x₂, x₃; two jewels demand "same" and one demands "different". Every overlap projects to {0, 1}, yet all 8 triples, tried one by one, satisfy at most two jewels: there is no global state.'],
    square: ['四颗珠围成无弦环，三颗宝珠只允许 {00, 11}，第四颗只允许 {01, 10}。6 对宝珠在完整交集上的投影都相同，16 个赋值却没有一个满足全部四颗。', 'Four pearls on a chordless cycle; three jewels allow only {00, 11} and the fourth only {01, 10}. All 6 pairs of jewels have equal projections on their full overlaps, yet none of the 16 assignments satisfies all four.'],
    clique: ['三颗珠两两同在一颗宝珠里，每颗宝珠都要求它的两颗珠取值不同，但值只有 0 与 1。投影处处相同，8 个赋值里却没有一个让三颗珠互不相同：鸽笼原理。', 'Every two of the three pearls share a jewel, and each jewel asks its two pearls to differ, but there are only the values 0 and 1. Projections agree everywhere, yet none of the 8 assignments makes the three pearls pairwise different: the pigeonhole principle.'],
    nori: ['三颗宝珠连成一棵树 n₀ — n₁ — n₂，n₀ 与 n₂ 都看 x₀，中间的 n₁ 却不看。两条树边的交叠是空集，边边相容；但 n₀ 要 x₀ = 0，n₂ 要 x₀ = 1，4 个赋值都不行。', 'Three jewels form a tree n₀ — n₁ — n₂; n₀ and n₂ both see x₀, but n₁ in the middle does not. Both tree edges have empty overlaps, so they match; but n₀ wants x₀ = 0 and n₂ wants x₀ = 1, and none of the 4 assignments works.'],
    ritree: ['用弦 v₀v₂ 把四珠环剖成两块：n₁ = {v₀, v₁, v₂}，n₂ = {v₀, v₂, v₃}，两行在分隔集 {v₀, v₂} 上一致。解码得到 g = (1, 1, 1, 0)，它是 16 个赋值中唯一的全局态，限制回去正是证书的两行。', 'Split the four-cycle with the chord v₀v₂: n₁ = {v₀, v₁, v₂} and n₂ = {v₀, v₂, v₃}, whose rows agree on the separator {v₀, v₂}. Decoding gives g = (1, 1, 1, 0), the only global state among the 16 assignments, and it restricts back to the two rows of the certificate.']
  };
  const FIGURE_NOTES = {
    cone: ['上集是含爱的最小开集，下集是它的闭包。', 'The upset is the least open set containing craving; the downset is its closure.'],
    craving: ['只断爱，嗔习一路仍通：不是截断。', 'Removing craving alone leaves the aversion path open: not a cut.'],
    cut: ['断受命中两个极小支集，一个就够。', 'Removing feeling hits both minimal supports: one is enough.'],
    triangle: ['投影处处相同，8 个三元组却无一满足。', 'Projections agree everywhere, yet none of the 8 triples works.'],
    square: ['6 对投影都相同，16 个赋值无一满足。', 'All 6 pairs agree, yet none of the 16 assignments works.'],
    clique: ['三颗珠两两不同，两个值不够。', 'Three pearls cannot differ pairwise with two values.'],
    nori: ['树边相容，但 x₀ 在中间断流，无解。', 'The tree edges match, but x₀ breaks in the middle: no solution.'],
    ritree: ['流交树上，证书解码为唯一的全局态。', 'On a running-intersection tree the certificate decodes to the one global state.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.x != null) S.x = p.x;
    if (p.model) { S.model = p.model; modelChips.set(p.model, true); }
    const at = p.R ? SETS.indexOf(p.R.reduce((m, v) => m | srcBit(v), 0)) : p.at;
    setScene(p.scene, at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：点节点、点条件、点珠子，或拖时间轴。随时可以再选一张卡。', 'Free play: click a node, a condition or a pearl, or scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.NI_DEBUG = {
    get state() {
      const Mo = M(), g = curG(), R = curR();
      return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        x: S.x, layer: Math.min(ecc(S.x), step()), up: nodesOf(UP[S.x]), down: nodesOf(DOWN[S.x]), openWithX: TOPO[S.x].count, meetIsUp: TOPO[S.x].meet === UP[S.x], closureIsDown: TOPO[S.x].closure === DOWN[S.x],
        removed: srcNodes(R), arises: PROV[ALL5 & ~R], hitsAll: hitsAll(R),
        model: S.model, g, values: Mo.pearls.map((_, i) => valOf(Mo.pearls.length, g, i)), satisfied: Mo.tally[g].slice(), globals: Mo.globals.slice() };
    },
    info: () => ({
      nodes: N, edges: EDGES.map((e) => e.slice()), open: OPEN.length, order: { ...ORDER_LAWS },
      topo: TOPO.map((T, x) => ({ x, count: T.count, meet: nodesOf(T.meet), closure: nodesOf(T.closure), up: nodesOf(UP[x]), down: nodesOf(DOWN[x]) })),
      sources: SRC.slice(), minimal: MINSUP.map(srcNodes), deletionMinimal: DELMIN.map(srcNodes), resilience: RESILIENCE, minHit: MIN_HIT, agree: AGREE,
      sets: SETS.map((R) => ({ removed: srcNodes(R), cut: isCut(R), hits: hitsAll(R) })),
      models: Object.fromEntries(MODEL_IDS.map((id) => { const Mo = MODELS[id]; return [id, { pearls: Mo.pearls.length, scopes: Mo.scopes.map((e) => ({ vars: e.vars.slice(), rows: e.rows.slice() })), globals: Mo.globals.slice(),
        pairs: Mo.pairs.map((p) => ({ a: p.a, b: p.b, equal: p.equal, tree: p.tree })), best: Mo.best, parity: Mo.parity, decoded: Mo.decoded ? Mo.decoded.slice() : null }]; }))
    }),
    pick: (x) => { leave(); pickNode(x); }, remove: (nodes) => { leave(); setRemoved(nodes.reduce((m, v) => m | srcBit(v), 0)); }, model: (m, t) => { leave(); setModel(m, t); },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates of node i of the graph, or of pearl i of the net. */
    node: (i) => (geo.dag ? at(geo.dag.pos[i].x, geo.dag.pos[i].y) : null),
    pearl: (i) => (geo.net ? at(geo.net.pearls[i].x, geo.net.pearls[i].y) : null)
  };
  /** Cover: the cone of craving beside the four-cycle of jewels that cannot glue. */
  window.TRV_THUMB = () => { S.x = 7; setScene('dag', ecc(7)); paint.now(); };
  cards.pick(cards.initial('cone'));   // a chapter may cite another card: ::: {.viz src="nidana-indra-net" preset="cut"}
  booting = false;
  paint();
})();
