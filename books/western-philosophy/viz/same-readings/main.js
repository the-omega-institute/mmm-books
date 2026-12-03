/* SAME//READINGS · 同样的读数: readings that all agree, in three scenes.
     identity  states, a family of readouts and its joint kernel (the pairs that read the same under every readout);
               the rail applies the readouts one at a time, in the order they were added
     gluing    three Boolean variables on a triangle, one piece of local data per edge (a law "=" / "≠", or a local
               section with values at both ends); the rail checks the 8 candidate global states one by one
     ladder    two deterministic Boolean causal models as 2 × 2 tables Y(u, x); the rail compares them rung by rung:
               Obs (counts of Y under x = F), Int (counts under each x), CF (the whole table)
   Definitions follow trureturing: Int M x y = #{u | M.outcome u x = y}, Obs M = Int M false, CF M u x x′ = M.outcome u x′,
   couplingAgreementProbability M = #{u | M.outcome u false = M.outcome u true} / 2.
   Colours: magenta = distinct but indiscernible / a broken edge / a rung that separates; cyan = told apart / passes /
   agrees; violet = an individual whose outcome flips; amber = the current step or pick. Read-only probe: SR_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const smooth = TRV.smooth;
  const TF = (b) => (b ? 'T' : 'F');

  /* ---------- identity: states and readouts ---------- */
  const WORLDS = {
    black: {
      states: ['a', 'b'],
      readouts: [
        { id: 'mass', short: ['质量', 'mass'], name: ['质量', 'mass'], val: ['1', '1'] },
        { id: 'shape', short: ['形状', 'shape'], name: ['形状', 'shape'], val: ['ball', 'ball'], show: () => L('球', 'ball') },
        { id: 'anchor', short: ['锚点', 'anchor'], name: ['位置锚点', 'position anchor'], val: ['0', '1'] }
      ]
    },
    four: {
      states: ['s₀₀', 's₀₁', 's₁₀', 's₁₁'],
      readouts: [
        { id: 'a1', short: ['a₁', 'a₁'], name: ['a₁ 读第一位', 'a₁ reads bit 1'], val: ['0', '0', '1', '1'] },
        { id: 'a1p', short: ['a₁′', 'a₁′'], name: ['a₁′ 是 a₁ 的新名字', 'a₁′ renames a₁'], val: ['0', '0', '1', '1'] },
        { id: 'a1pp', short: ['a₁″', 'a₁″'], name: ['a₁″ 又一个新名字', 'a₁″ renames a₁'], val: ['0', '0', '1', '1'] },
        { id: 'a2', short: ['a₂', 'a₂'], name: ['a₂ 读第二位', 'a₂ reads bit 2'], val: ['0', '1', '0', '1'] }
      ]
    }
  };
  /* ---------- gluing: the triangle ---------- */
  const EDGES = [[0, 1], [1, 2], [0, 2]], VN = ['a', 'b', 'c'], EN = ['a–b', 'b–c', 'a–c'];
  const CANDS = Array.from({ length: 8 }, (_, n) => [!!(n & 4), !!(n & 2), !!(n & 1)]);   // (a, b, c) from FFF to TTT
  const SECS = [[false, false], [false, true], [true, false], [true, true]];
  /* ---------- ladder: models as tables t[u][x] ---------- */
  const MODELS = {
    const: { name: ['常值', 'const'], form: 'Y ≡ F', t: [[false, false], [false, false]] },
    treat: { name: ['随处方', 'treat'], form: 'Y = x', t: [[false, true], [false, true]] },
    no: { name: ['无效应', 'no effect'], form: 'Y = u', t: [[false, false], [true, true]] },
    flip: { name: ['翻转', 'flip'], form: 'Y = u ⊕ x', t: [[false, true], [true, false]] }
  };
  const copyT = (t) => t.map((r) => r.slice());
  const RUNGS = ['Obs', 'Int', 'CF'];

  /* ---------- state ---------- */
  const S = {
    scene: 'identity', world: 'black', seq: ['mass', 'shape', 'anchor'], pick: null,
    mode: 'laws', laws: ['eq', 'eq', 'ne'], sec: [[true, false], [false, true], [true, true]],
    M: { key: 'const', t: copyT(MODELS.const.t) }, N: { key: 'treat', t: copyT(MODELS.treat.t) }
  };
  let geo = {};

  /* ---------- identity: kernel, classes ---------- */
  const W = () => WORLDS[S.world];
  const rdef = (id) => W().readouts.find((r) => r.id === id);
  const profile = (i, k) => S.seq.slice(0, k).map((id) => rdef(id).val[i]).join('|');
  function classesAt(k) {
    const map = new Map();
    W().states.forEach((_, i) => { const p = profile(i, k); if (!map.has(p)) map.set(p, []); map.get(p).push(i); });
    return [...map.entries()].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0)).map((e) => e[1]);
  }
  const inKernel = (i, j, k) => profile(i, k) === profile(j, k);
  function offPairs(k) { const n = W().states.length; let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && inKernel(i, j, k)) c++; return c; }
  /** The first applied readout that reads i and j differently, or null. */
  function separator(i, j, k) { for (const id of S.seq.slice(0, k)) if (rdef(id).val[i] !== rdef(id).val[j]) return rdef(id); return null; }
  const showVal = (r, i) => (r.show ? r.show(i) : r.val[i]);

  /* ---------- gluing: checks ---------- */
  function edgeOK(cand, e) {
    const [p, q] = EDGES[e];
    if (S.mode === 'laws') return S.laws[e] === 'eq' ? cand[p] === cand[q] : cand[p] !== cand[q];
    return cand[p] === S.sec[e][0] && cand[q] === S.sec[e][1];
  }
  const passes = (cand) => [0, 1, 2].every((e) => edgeOK(cand, e));
  const survivorsUpTo = (k) => CANDS.slice(0, k).filter(passes);
  const neCount = () => S.laws.filter((l) => l === 'ne').length;
  /** The values an edge allows at vertex v (its projection there). */
  function projection(e, v) {
    const [p, q] = EDGES[e], out = new Set();
    for (const u of [false, true]) for (const w of [false, true]) {
      const ok = S.mode === 'laws' ? (S.laws[e] === 'eq' ? u === w : u !== w) : (u === S.sec[e][0] && w === S.sec[e][1]);
      if (ok) out.add(v === p ? u : w);
    }
    return out;
  }
  const edgesAt = (v) => [0, 1, 2].filter((e) => EDGES[e].includes(v));
  const sameSet = (A, B) => A.size === B.size && [...A].every((x) => B.has(x));
  const marginalsAgree = () => [0, 1, 2].every((v) => { const [e, f] = edgesAt(v); return sameSet(projection(e, v), projection(f, v)); });
  const setStr = (A) => `{${[...A].sort().map(TF).join(', ')}}`;

  /* ---------- ladder: the three layers ---------- */
  const countT = (t, x) => (t[0][x] ? 1 : 0) + (t[1][x] ? 1 : 0);           // #{u | Y(u, x) = T}
  const obs = (t) => [2 - countT(t, 0), countT(t, 0)];                       // Obs y = Int false y, for y = F, T
  const intv = (t) => [obs(t), [2 - countT(t, 1), countT(t, 1)]];
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const layerEq = (r) => (r === 0 ? same(obs(S.M.t), obs(S.N.t)) : r === 1 ? same(intv(S.M.t), intv(S.N.t)) : same(S.M.t, S.N.t));
  const firstDiff = () => [0, 1, 2].find((r) => !layerEq(r));
  const agree = (t) => ((t[0][0] === t[0][1] ? 1 : 0) + (t[1][0] === t[1][1] ? 1 : 0)) / 2;
  const modelName = (m) => (m.key ? L(MODELS[m.key].name[0], MODELS[m.key].name[1]) : L('自定', 'custom'));
  const modelForm = (m) => (m.key ? MODELS[m.key].form : '');
  /* all 16 tables, for the strip */
  const ALL = Array.from({ length: 16 }, (_, n) => [[!!(n & 8), !!(n & 4)], [!!(n & 2), !!(n & 1)]]);
  function pairCounts() {
    let o = 0, i = 0, c = 0;
    for (const a of ALL) for (const b of ALL) { if (same(obs(a), obs(b))) o++; if (same(intv(a), intv(b))) i++; if (same(a, b)) c++; }
    return [o, i, c];
  }
  const PAIRS = pairCounts();

  /* ---------- the rail per scene ---------- */
  const SC = {
    identity: { max: () => Math.max(S.seq.length, 1e-9), rate: () => 1.1, start: () => S.seq.length },
    gluing: { max: () => 8, rate: () => 3.2, start: () => 8 },
    ladder: { max: () => 3, rate: () => 1.1, start: () => 3 }
  };
  const step = () => Math.floor(clock.t + 1e-9);
  const frac = () => clock.t - step();

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.plate) {
      const w = ctx.measureText(str).width + 12, h = (o.size || 11) + 8, px = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + 6 : x - 6;
      ctx.fillStyle = TRV.alpha(P.stage, 0.88); ctx.fillRect(px, y - h / 2, w, h); ctx.strokeStyle = TRV.alpha(color, 0.6); ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, y - h / 2 + 0.5, w - 1, h - 1);
    }
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** Canvas text with subscripts written as _{…} (set smaller and lowered); centred or left-aligned at (x, y). */
  function textS(ctx, str, x, y, color, o) {
    o = o || {};
    const size = o.size || 11, runs = str.split(/(_\{[^}]*\})/).filter(Boolean).map((t) => (t.startsWith('_{') ? { t: t.slice(2, -1), sub: true } : { t, sub: false }));
    const font = (r) => `${r.sub ? Math.round(size * 0.72) : size}px ${face(o.face)}`;
    let w = 0; for (const r of runs) { ctx.font = font(r); r.w = ctx.measureText(r.t).width; w += r.w; }
    let px = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    ctx.textAlign = 'left'; ctx.textBaseline = o.base || 'middle'; ctx.fillStyle = color;
    for (const r of runs) { ctx.font = font(r); ctx.fillText(r.t, px, y + (r.sub ? size * 0.3 : 0)); px += r.w; }
  }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function disc(ctx, x, y, r, on, o) {
    o = o || {};
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    if (on) { ctx.fillStyle = o.color || P.cyan; ctx.globalAlpha = o.alpha == null ? 0.9 : o.alpha; ctx.fill(); ctx.globalAlpha = 1; }
    else { ctx.fillStyle = TRV.alpha(P.stage, 0.9); ctx.fill(); ctx.strokeStyle = o.ring || P.ink; ctx.globalAlpha = o.alpha == null ? 0.85 : o.alpha; ctx.lineWidth = 1.6; ctx.stroke(); ctx.globalAlpha = 1; }
    if (o.amber) { ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, r + 4.5, 0, kit.TAU); ctx.stroke(); ctx.shadowBlur = 0; }
  }

  /* ---------- scene: identity ---------- */
  /** Horizontal positions (0 … 1) of the states when the first k readouts are applied: classes side by side, a gap between. */
  function layout(k) {
    const cls = classesAt(k), n = W().states.length, gap = 0.7, total = n + gap * (cls.length - 1), pos = new Array(n);
    let slot = 0;
    cls.forEach((c, ci) => { c.forEach((i) => { pos[i] = (slot + 0.5) / total; slot++; }); if (ci < cls.length - 1) slot += gap; });
    return pos;
  }
  function drawIdentity(ctx, bx, words) {
    const n = W().states.length, seq = S.seq, kmax = seq.length, k = Math.min(step(), kmax), f = k < kmax ? smooth(frac()) : 0;
    const wide = bx.w >= 560, mw = wide ? Math.min(bx.w * 0.36, bx.h * 0.95) : bx.w, lw = wide ? bx.w - mw - 24 : bx.w;
    const top = bx.y, rowsH = wide ? bx.h : bx.h * 0.56;
    // left: tokens, their readings, the class frames
    const labW = words ? Math.min(78, lw * 0.2) : 8, x0 = bx.x + labW, x1 = bx.x + lw - 6;
    const r = clamp(Math.min((x1 - x0) / (n * 3.2), 26, rowsH * 0.12), 9, 26), rowH = clamp((rowsH - 2 * r - 26) / Math.max(1, kmax), 16, 40);
    const hc = 2 * r + 18 + kmax * rowH, ty = top + Math.max(0, (rowsH - hc) / 2) + r + 8, firstRow = ty + r + 10 + rowH / 2;
    const A = layout(k), B = layout(Math.min(k + 1, kmax)), X = (i) => x0 + (x1 - x0) * (A[i] + (B[i] - A[i]) * f);
    const hulls = (cls, alpha, rows) => {
      if (alpha <= 0.01) return;
      for (const c of cls) {
        const xs = c.map(X), lo = Math.min(...xs) - r - 9, hi = Math.max(...xs) + r + 9, multi = c.length > 1, col = multi ? P.magenta : P.cyan;
        const bottom = rows ? firstRow + (rows - 0.5) * rowH + 4 : ty + r + 8;
        rrect(ctx, lo, ty - r - 8, hi - lo, Math.max(2 * r + 16, bottom - (ty - r - 8)), 12);
        ctx.fillStyle = TRV.alpha(col, (multi ? 0.12 : 0.07) * alpha); ctx.fill();
        ctx.strokeStyle = col; ctx.globalAlpha = 0.85 * alpha; ctx.lineWidth = multi ? 1.8 : 1.3; ctx.stroke(); ctx.globalAlpha = 1;
      }
    };
    hulls(classesAt(k), 1 - f, k); if (f > 0) hulls(classesAt(k + 1), f, k + 1);
    seq.forEach((id, j) => {
      const rd = rdef(id), y = firstRow + j * rowH, applied = j < k, now = j === k && f > 0;
      if (words) text(ctx, L(rd.short[0], rd.short[1]), bx.x + 2, y, now ? P.amber : applied ? P.ink : P.faint, { size: 11.5, face: 'body', weight: now ? 600 : 400 });
      if (now) { ctx.strokeStyle = P.amber; ctx.globalAlpha = 0.7; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]); ctx.strokeRect(bx.x, y - rowH / 2 + 2, lw - 4, rowH - 4); ctx.setLineDash([]); ctx.globalAlpha = 1; }
      for (let i = 0; i < n; i++) text(ctx, showVal(rd, i), X(i), y, now ? P.amber : applied ? P.sigma : P.faint, { align: 'center', size: 12, alpha: applied || now ? 1 : 0.8 });
    });
    for (let i = 0; i < n; i++) {
      const picked = S.pick && S.pick.includes(i);
      disc(ctx, X(i), ty, r, true, { color: P.sigma, alpha: 0.16, amber: picked });
      ctx.strokeStyle = P.sigma; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(X(i), ty, r, 0, kit.TAU); ctx.stroke();
      text(ctx, W().states[i], X(i), ty, P.ink, { align: 'center', size: clamp(r * 0.75, 10, 15), weight: 600 });
    }
    // right (or below): the joint kernel as an n × n matrix
    const mx = wide ? bx.x + lw + 24 : bx.x, my = wide ? top : top + rowsH + 6, mh = wide ? bx.h : bx.h - rowsH - 6;
    const lab = words ? 26 : 4, cs = Math.max(8, Math.min((mw - lab - 8) / n, (mh - lab - (words ? 26 : 6)) / n, 56));
    const gx = mx + lab + Math.max(0, (mw - lab - n * cs) / 2), gy = my + lab + Math.max(0, (mh - lab - (words ? 26 : 6) - n * cs) / 2);
    geo.matrix = { x: gx, y: gy, cs, n };
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = gx + j * cs, y = gy + i * cs, was = inKernel(i, j, k), will = inKernel(i, j, Math.min(k + 1, kmax)), a = was ? (will ? 1 : 1 - f) : 0;
      ctx.strokeStyle = TRV.alpha(P.lineHot, 0.9); ctx.lineWidth = 1; ctx.strokeRect(x + 1.5, y + 1.5, cs - 3, cs - 3);
      if (a > 0.01) { ctx.fillStyle = i === j ? P.cyan : P.magenta; ctx.globalAlpha = (i === j ? 0.55 : 0.75) * a; ctx.fillRect(x + 3, y + 3, cs - 6, cs - 6); ctx.globalAlpha = 1; }
    }
    if (S.pick) { const [i, j] = S.pick; ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.strokeRect(gx + j * cs + 0.5, gy + i * cs + 0.5, cs - 1, cs - 1); ctx.shadowBlur = 0; }
    if (words) {
      for (let i = 0; i < n; i++) {
        text(ctx, W().states[i], gx + i * cs + cs / 2, gy - 9, P.dim, { align: 'center', size: 11 });
        text(ctx, W().states[i], gx - 7, gy + i * cs + cs / 2, P.dim, { align: 'right', size: 11 });
      }
      const off = offPairs(k);
      text(ctx, off ? L(`联合核 ⊋ Δ：${off} 格品红`, `joint kernel ⊋ Δ: ${off} magenta`) : L('联合核 = Δ', 'joint kernel = Δ'), gx + n * cs / 2, gy + n * cs + 14, off ? P.magenta : P.cyan, { align: 'center', size: 11.5, face: 'body', weight: 600 });
    }
  }

  /* ---------- scene: gluing ---------- */
  function drawGluing(ctx, bx, words) {
    const k = Math.min(step(), 8), done = k >= 8, surv = survivorsUpTo(k), wide = bx.w >= 520;
    const tw = wide ? bx.w * 0.5 : bx.w, th = wide ? bx.h : bx.h * 0.55;
    const R = Math.max(30, Math.min(tw * 0.34, th * (words ? 0.36 : 0.5))), cx = bx.x + tw / 2, cy = bx.y + th * (words ? 0.58 : 0.6);
    const V = [[cx - R * 0.9, cy + R * 0.52], [cx, cy - R * 0.95], [cx + R * 0.9, cy + R * 0.52]];
    const shown = !done ? CANDS[k] : surv.length ? surv[0] : null;
    geo.edges = EDGES.map(([p, q]) => ({ x1: V[p][0], y1: V[p][1], x2: V[q][0], y2: V[q][1] }));
    EDGES.forEach(([p, q], e) => {
      const ok = shown ? edgeOK(shown, e) : null, col = ok == null ? P.ink : ok ? P.cyan : P.magenta;
      ctx.strokeStyle = col; ctx.lineWidth = ok === false ? 2.4 : 2; ctx.globalAlpha = ok == null ? 0.55 : 0.95; ctx.setLineDash(ok === false ? [7, 5] : []);
      ctx.beginPath(); ctx.moveTo(V[p][0], V[p][1]); ctx.lineTo(V[q][0], V[q][1]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      if (!words) return;
      const mxp = (V[p][0] + V[q][0]) / 2, myp = (V[p][1] + V[q][1]) / 2, ox = mxp - cx, oy = myp - cy, d = Math.hypot(ox, oy) || 1;
      if (S.mode === 'laws') text(ctx, S.laws[e] === 'eq' ? `${VN[p]} = ${VN[q]}` : `${VN[p]} ≠ ${VN[q]}`, mxp + ox / d * 20, myp + oy / d * 20, col, { align: 'center', size: 13, weight: 600, plate: true });
      else {
        for (const [end, s] of [[p, 0.27], [q, 0.73]]) {
          const ex = V[p][0] + (V[q][0] - V[p][0]) * s + ox / d * 17, ey = V[p][1] + (V[q][1] - V[p][1]) * s + oy / d * 17;
          text(ctx, TF(S.sec[e][end === p ? 0 : 1]), ex, ey, col, { align: 'center', size: 12.5, weight: 600, plate: true });
        }
      }
    });
    const vr = clamp(R * 0.2, 11, 20);
    V.forEach(([x, y], v) => {
      if (shown) { disc(ctx, x, y, vr, shown[v], { amber: !done }); text(ctx, TF(shown[v]), x, y, shown[v] ? P.stage : P.ink, { align: 'center', size: clamp(vr * 0.9, 10, 15), weight: 700 }); }
      else { disc(ctx, x, y, vr, false, { ring: P.magenta }); text(ctx, '?', x, y, P.magenta, { align: 'center', size: clamp(vr, 11, 16), weight: 700 }); }
      if (words) {
        const ox = x - cx, oy = y - cy, d = Math.hypot(ox, oy) || 1, lx = x + ox / d * (vr + 13), ly = y + oy / d * (vr + 13);
        text(ctx, VN[v], lx, ly, P.sigma, { align: 'center', size: 13, weight: 600, face: 'display', halo: true });
        const [e, f] = edgesAt(v), pa = projection(e, v), pb = projection(f, v);
        if (R > 60) text(ctx, `${setStr(pa)} ${sameSet(pa, pb) ? '=' : '≠'} ${setStr(pb)}`, lx, ly + (v === 1 ? -18 : 18), sameSet(pa, pb) ? P.dim : P.magenta, { align: 'center', size: 10.5, halo: true });
      }
    });
    // the 8 candidates
    const gx = wide ? bx.x + tw + 10 : bx.x, gy = wide ? bx.y : bx.y + th + 4, gw = wide ? bx.w - tw - 10 : bx.w, gh = wide ? bx.h : bx.h - th - 4;
    const cols = wide ? 1 : 2, per = 8 / cols, rh = clamp((gh - (words ? 18 : 2)) / per, 9, 30), cw = Math.min(gw / cols, 260), u = cw / 7.2;
    geo.cands = { x: gx, y: gy, rh, cw, cols, per };
    if (words) {
      for (let cI = 0; cI < cols; cI++) {
        const ox = gx + cI * cw;
        ['a', 'b', 'c'].forEach((s, j) => text(ctx, s, ox + u * (j + 0.6), gy + 7, P.dim, { align: 'center', size: 10.5 }));
        EN.forEach((s, j) => text(ctx, s, ox + u * (3.6 + j * 1.15), gy + 7, P.dim, { align: 'center', size: 10 }));
      }
    }
    const y0 = gy + (words ? 18 : 2);
    CANDS.forEach((cand, n) => {
      const cI = Math.floor(n / per), row = n % per, ox = gx + cI * cw, y = y0 + row * rh + rh / 2, checked = n < k, cur = n === k && !done, pass = checked && passes(cand);
      if (pass) { ctx.fillStyle = TRV.alpha(P.cyan, 0.13); ctx.fillRect(ox, y - rh / 2 + 1, u * 7, rh - 2); ctx.strokeStyle = TRV.alpha(P.cyan, 0.8); ctx.lineWidth = 1.2; ctx.strokeRect(ox + 0.5, y - rh / 2 + 1.5, u * 7 - 1, rh - 3); }
      if (cur) { ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.shadowColor = P.amber; ctx.shadowBlur = 8; ctx.strokeRect(ox + 0.5, y - rh / 2 + 1.5, u * 7 - 1, rh - 3); ctx.shadowBlur = 0; }
      const dr = clamp(rh * 0.26, 3, 8);
      cand.forEach((b, j) => disc(ctx, ox + u * (j + 0.6), y, dr, b, { alpha: checked || cur ? 0.9 : 0.35 }));
      if (checked) [0, 1, 2].forEach((e) => {
        const ok = edgeOK(cand, e), x = ox + u * (3.6 + e * 1.15);
        if (words) text(ctx, ok ? '✓' : '✗', x, y, ok ? P.cyan : P.magenta, { align: 'center', size: clamp(rh * 0.55, 9, 14), weight: 700 });
        else { ctx.fillStyle = ok ? P.cyan : P.magenta; ctx.fillRect(x - dr, y - dr, 2 * dr, 2 * dr); }
      });
    });
  }

  /* ---------- scene: ladder ---------- */
  function drawTable(ctx, m, box, which, words, focus) {
    const { x, y, w, h } = box, hd = words ? 34 : 4, cw = w / 2, ch = Math.min((h - hd - (words ? 38 : 4)) / 2, cw * 1.05), r = clamp(Math.min(cw, ch) * 0.26, 6, 20), gy = y + hd;
    geo.tables[which] = { x, y: gy, cw, ch };
    if (words) {
      text(ctx, `${which} · ${modelName(m)}`, x + w / 2, y + 2, P.sigma, { align: 'center', base: 'top', size: 12.5, weight: 600, face: 'display' });
      if (modelForm(m)) text(ctx, modelForm(m), x + w / 2, y + 19, P.dim, { align: 'center', base: 'top', size: 10.5 });
    }
    // what the current rung reads, outlined on the table
    if (focus) {
      ctx.strokeStyle = focus.color; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); ctx.globalAlpha = 0.95;
      if (focus.rung === 0) ctx.strokeRect(x + 3, gy + 3, cw - 6, 2 * ch - 6);
      else if (focus.rung === 1) { ctx.strokeRect(x + 3, gy + 3, cw - 6, 2 * ch - 6); ctx.strokeRect(x + cw + 3, gy + 3, cw - 6, 2 * ch - 6); }
      else { ctx.strokeRect(x + 3, gy + 3, w - 6, ch - 6); ctx.strokeRect(x + 3, gy + ch + 3, w - 6, ch - 6); }
      ctx.setLineDash([]); ctx.globalAlpha = 1;
    }
    for (let u = 0; u < 2; u++) {
      const cyy = gy + u * ch + ch / 2, a = x + cw / 2, b = x + cw * 1.5, flip = m.t[u][0] !== m.t[u][1];
      ctx.strokeStyle = flip ? P.violet : P.dim; ctx.lineWidth = flip ? 2.2 : 1.2; ctx.globalAlpha = flip ? 0.95 : 0.6;
      ctx.beginPath(); ctx.moveTo(a + r + 4, cyy); ctx.lineTo(b - r - 4, cyy); ctx.stroke(); ctx.globalAlpha = 1;
      if (flip && words) text(ctx, '⇄', (a + b) / 2, cyy - 9, P.violet, { align: 'center', size: 11 });
      for (let xx = 0; xx < 2; xx++) {
        const v = m.t[u][xx], px = x + cw * xx + cw / 2;
        disc(ctx, px, cyy, r, v, {});
        if (words) text(ctx, TF(v), px, cyy, v ? P.stage : P.ink, { align: 'center', size: clamp(r * 0.8, 9, 14), weight: 700 });
      }
      if (words) text(ctx, `u=${TF(u)}`, which === 'M' ? x - 5 : x + w + 5, cyy, P.dim, { align: which === 'M' ? 'right' : 'left', size: 10.5 });
    }
    if (words) {
      for (let xx = 0; xx < 2; xx++) text(ctx, `x=${TF(xx)}`, x + cw * xx + cw / 2, gy + 2 * ch + 4, P.dim, { align: 'center', base: 'top', size: 10.5 });
      textS(ctx, `P(Y_{F} = Y_{T}) = ${fmtP(agree(m.t))}`, x + w / 2, gy + 2 * ch + 19, P.ink, { align: 'center', base: 'top', size: 11.5 });
    }
  }
  const fmtP = (p) => (p === 0 ? '0' : p === 1 ? '1' : '1/2');
  function rungText(r, t) {
    if (r === 0) return `${obs(t)[1]}/2`;
    if (r === 1) return `${intv(t)[0][1]}/2 · ${intv(t)[1][1]}/2`;
    return t.map((row) => row.map(TF).join('')).join(' · ');
  }
  function drawLadder(ctx, bx, words) {
    const k = Math.min(step(), 3), done = k >= 3, fd = firstDiff(), narrow = bx.w < 520;
    const ml = words ? 30 : 4, mr = words ? 30 : 4, gapR = 8, mid = narrow ? bx.w * 0.3 : clamp(bx.w * 0.34, 170, 300), tw = (bx.w - mid - ml - mr - gapR) / 2, lx = bx.x + ml;
    const focusRung = !done ? (k < 3 ? k : null) : fd != null ? fd : null, focusCol = !done ? P.amber : P.magenta;
    const focus = focusRung == null ? null : { rung: focusRung, color: focusCol };
    geo.tables = {};
    const th = Math.min(bx.h, tw * 2.1 + 72);
    drawTable(ctx, S.M, { x: lx, y: bx.y + (bx.h - th) / 2, w: tw, h: th }, 'M', words, focus);
    drawTable(ctx, S.N, { x: lx + tw + mid + gapR, y: bx.y + (bx.h - th) / 2, w: tw, h: th }, 'N', words, focus);
    // the ladder: rungs Obs (bottom), Int, CF (top)
    const cx = lx + tw + mid / 2 + gapR / 2, rw = mid - 12, rh = Math.min(bx.h / 3.4, 70), y0 = bx.y + bx.h / 2 + rh * 1.15;
    ctx.strokeStyle = P.lineHot; ctx.lineWidth = 2;
    for (const sx of [cx - rw / 2, cx + rw / 2]) { ctx.beginPath(); ctx.moveTo(sx, y0 + rh * 0.45); ctx.lineTo(sx, y0 - rh * 2.75); ctx.stroke(); }
    for (let r = 0; r < 3; r++) {
      const y = y0 - r * rh * 1.15, shown = r < k, cur = r === k && !done, eq = layerEq(r), col = !shown ? P.faint : eq ? P.cyan : P.magenta;
      ctx.strokeStyle = cur ? P.amber : col; ctx.lineWidth = cur ? 2.6 : 2; if (cur) { ctx.shadowColor = P.amber; ctx.shadowBlur = 8; }
      ctx.beginPath(); ctx.moveTo(cx - rw / 2, y); ctx.lineTo(cx + rw / 2, y); ctx.stroke(); ctx.shadowBlur = 0;
      if (!words) { if (shown) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, y, 6, 0, kit.TAU); ctx.fill(); } continue; }
      text(ctx, RUNGS[r], cx, y - 20, cur ? P.amber : shown ? P.ink : P.dim, { align: 'center', size: 12, weight: 600, face: 'display' });
      if (shown) {
        text(ctx, eq ? '=' : '≠', cx, y + 1, col, { align: 'center', size: 15, weight: 700, plate: true });
        if (rw > 150) { text(ctx, rungText(r, S.M.t), cx - rw / 2 + 4, y + 13, P.dim, { size: 10, halo: true }); text(ctx, rungText(r, S.N.t), cx + rw / 2 - 4, y + 13, P.dim, { align: 'right', size: 10, halo: true }); }
      }
    }
  }

  /* ---------- the cover: wordless, thick strokes. The frustrated triangle (two edges hold, the third cannot) beside the
     joint kernel of four states read by a₁ alone (two magenta blocks of indiscernible pairs) ---------- */
  function drawThumb(ctx, Wd, H) {
    const glow = ctx.createRadialGradient(Wd * 0.3, H * 0.55, 0, Wd * 0.3, H * 0.55, Wd * 0.5);
    glow.addColorStop(0, TRV.alpha(P.magenta, 0.07)); glow.addColorStop(1, TRV.alpha(P.magenta, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, Wd, H);
    const R = H * 0.34, cx = Wd * 0.29, cy = H * 0.58, V = [[cx - R * 0.9, cy + R * 0.52], [cx, cy - R * 0.95], [cx + R * 0.9, cy + R * 0.52]];
    EDGES.forEach(([p, q], e) => {
      const bad = e === 2; ctx.strokeStyle = bad ? P.magenta : P.cyan; ctx.lineWidth = 6; ctx.setLineDash(bad ? [18, 12] : []);
      ctx.shadowColor = ctx.strokeStyle; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(V[p][0], V[p][1]); ctx.lineTo(V[q][0], V[q][1]); ctx.stroke(); ctx.shadowBlur = 0; ctx.setLineDash([]);
    });
    V.forEach(([x, y]) => disc(ctx, x, y, H * 0.055, true, { color: P.cyan, alpha: 1 }));
    const n = 4, cs = H * 0.15, gx = Wd * 0.6, gy = H * 0.5 - 2 * cs, b1 = [0, 0, 1, 1];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = gx + j * cs, y = gy + i * cs, ker = b1[i] === b1[j];
      ctx.strokeStyle = TRV.alpha(P.lineHot, 0.9); ctx.lineWidth = 2; ctx.strokeRect(x + 3, y + 3, cs - 6, cs - 6);
      if (ker) { ctx.fillStyle = i === j ? P.cyan : P.magenta; ctx.globalAlpha = i === j ? 0.7 : 0.85; ctx.fillRect(x + 6, y + 6, cs - 12, cs - 12); ctx.globalAlpha = 1; }
    }
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, Wd = g.W, H = g.H;
    geo = { tables: {} };
    if (TRV.thumbMode) { drawThumb(ctx, Wd, H); return; }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 22);
    const bx = { x: 18, y: top, w: Wd - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'identity') drawIdentity(ctx, bx, true);
    else if (S.scene === 'gluing') drawGluing(ctx, bx, true);
    else drawLadder(ctx, bx, true);
  }

  /* ---------- the strip ---------- */
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const A = $('plotA'), B = $('plotB');
    if (S.scene === 'identity') {
      const kmax = S.seq.length, bits = [], offs = [];
      for (let k = 0; k <= kmax; k++) { bits.push([k, Math.log2(classesAt(k).length)]); offs.push([k, offPairs(k)]); }
      const n = W().states.length, top = Math.log2(n);
      let g = kit.plot(A, { x: [0, Math.max(kmax, 1)], y: [0, top + 0.3], pad: [34, 12, 10, 20] });
      g.axes({ yTicks: [0, 1, 2].filter((v) => v <= top + 0.01).map((v) => [v, `${v} bit`]), xTicks: Array.from({ length: kmax + 1 }, (_, i) => i) });
      bits.forEach(([k, v], i) => { if (i) g.line([[k - 1, bits[i - 1][1]], [k - 1, v], [k, v]], P.cyan, { width: 2 }); g.dot(k, v, P.cyan, 3.5); });
      g.vline(clamp(clock.t, 0, Math.max(kmax, 1)), P.amber, { alpha: 0.8 });
      $('pATitle').textContent = L('每加一个读出，容量 log₂ |X/∼| 涨多少', 'What each added readout adds to log₂ |X/∼|');
      $('pAMeta').textContent = L(`${n} 个状态，上限 ${fmtBits(top)} bit`, `${n} states, at most ${fmtBits(top)} bit`);
      g = kit.plot(B, { x: [0, Math.max(kmax, 1)], y: [0, n * (n - 1) + 0.5], pad: [34, 12, 10, 20] });
      g.axes({ yTicks: [0, n * (n - 1)], xTicks: Array.from({ length: kmax + 1 }, (_, i) => i) });
      offs.forEach(([k, v], i) => { if (i) g.line([[k - 1, offs[i - 1][1]], [k - 1, v], [k, v]], P.magenta, { width: 2 }); g.dot(k, v, P.magenta, 3.5); });
      g.vline(clamp(clock.t, 0, Math.max(kmax, 1)), P.amber, { alpha: 0.8 });
      $('pBTitle').textContent = L('联合核里的非对角对', 'Off-diagonal pairs in the joint kernel');
      $('pBMeta').textContent = L('降到 0 时联合读出是单射', 'at 0 the joint readout is injective');
    } else if (S.scene === 'gluing') {
      const k = Math.min(step(), 8);
      let g = kit.plot(A, { x: [-0.5, 7.5], y: [0, 3.4], pad: [26, 10, 10, 20] });
      g.axes({ yTicks: [0, 1, 2, 3], xTicks: CANDS.map((c, i) => [i, c.map(TF).join('')]) });
      g.hline(3, P.cyan, { dash: [4, 3], alpha: 0.8 });
      CANDS.forEach((c, i) => { const m = [0, 1, 2].filter((e) => edgeOK(c, e)).length; g.rect(i - 0.32, 0, i + 0.32, m, m === 3 ? P.cyan : P.dim, { alpha: i < k ? 0.75 : 0.22 }); });
      if (k < 8) g.vline(k, P.amber, { alpha: 0.8 });
      $('pATitle').textContent = L('每个候选通过几条边（3 条才算全局状态）', 'Edges each candidate passes (3 makes a global state)');
      $('pAMeta').textContent = `${k} / 8`;
      g = kit.plot(B, { x: [-0.5, 3.5], y: [0, 2.6], pad: [26, 10, 10, 20] });
      if (S.mode === 'laws') {
        g.axes({ yTicks: [0, 1, 2], xTicks: [0, 1, 2, 3], xLabel: L('“≠” 边数', '# of “≠” edges') });
        for (let ne = 0; ne <= 3; ne++) { const s = survivorsByNe(ne); g.rect(ne - 0.3, 0, ne + 0.3, s, ne % 2 ? P.magenta : P.cyan, { alpha: ne === neCount() ? 0.85 : 0.3 }); }
        $('pBTitle').textContent = L('全局状态的个数只看“≠”边的奇偶', 'The number of global states depends only on the parity of “≠” edges');
        $('pBMeta').textContent = L('8 种规律组合穷举', 'all 8 choices of laws');
      } else {
        g.axes({ yTicks: [0, 1, 2], xTicks: [0, 1, 2, 3], xLabel: L('一致的重叠数', 'overlaps that agree') });
        const by = sectionsByAgree();
        by.forEach((s, a) => { if (s != null) g.rect(a - 0.3, 0, a + 0.3, s, a === 3 ? P.cyan : P.magenta, { alpha: a === overlapAgreeCount() ? 0.85 : 0.3 }); });
        $('pBTitle').textContent = L('截面族在三个重叠上都一致时，恰有一个全局状态', 'Exactly one global state when the sections agree on all three overlaps');
        $('pBMeta').textContent = L('64 个截面族穷举', 'all 64 families of sections');
      }
    } else {
      let g = kit.plot(A, { x: [-0.5, 2.5], y: [0, 110], pad: [30, 10, 10, 20] });
      g.axes({ yTicks: [0, 16, 36, 96], xTicks: RUNGS.map((s, i) => [i, s]) });
      PAIRS.forEach((v, i) => { g.rect(i - 0.3, 0, i + 0.3, v, P.cyan, { alpha: 0.55 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pATitle').textContent = L('256 对模型里，在各层相等的对数', 'Of 256 pairs of models, how many agree at each rung');
      $('pAMeta').textContent = '96 ⊇ 36 ⊇ 16';
      const fib = [0, 1, 2].map((r) => ALL.filter((t) => (r === 0 ? same(obs(t), obs(S.M.t)) : r === 1 ? same(intv(t), intv(S.M.t)) : same(t, S.M.t))).length);
      g = kit.plot(B, { x: [-0.5, 2.5], y: [0, 9.5], pad: [30, 10, 10, 20] });
      g.axes({ yTicks: [0, 1, 4, 8], xTicks: RUNGS.map((s, i) => [i, s]) });
      fib.forEach((v, i) => { g.rect(i - 0.3, 0, i + 0.3, v, P.violet, { alpha: 0.6 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pBTitle').textContent = L('16 个模型里，与 M 在各层读数相同的个数', 'Of 16 models, how many read like M at each rung');
      $('pBMeta').textContent = `M · ${modelName(S.M)}`;
    }
  }
  const fmtBits = (b) => (Number.isInteger(b) ? String(b) : b.toFixed(3));
  function survivorsByNe(ne) {   // global states for a choice of laws with ne "≠" edges (all such choices give the same count)
    const keep = S.laws, out = new Set();
    for (let m = 0; m < 8; m++) {
      const laws = [m & 1, m & 2, m & 4].map((b) => (b ? 'ne' : 'eq'));
      if (laws.filter((l) => l === 'ne').length !== ne) continue;
      S.laws = laws; out.add(CANDS.filter((c) => EDGES.every((_, e) => edgeOK(c, e))).length);
    }
    S.laws = keep;
    return out.size === 1 ? [...out][0] : NaN;
  }
  const overlapAgree = (sec) => [0, 1, 2].filter((v) => { const [e, f] = edgesAt(v); return sec[e][EDGES[e].indexOf(v)] === sec[f][EDGES[f].indexOf(v)]; }).length;
  const overlapAgreeCount = () => overlapAgree(S.sec);
  function sectionsByAgree() {
    const keep = S.sec, by = [null, null, null, null];
    for (let m = 0; m < 64; m++) {
      S.sec = [SECS[m & 3], SECS[(m >> 2) & 3], SECS[(m >> 4) & 3]];
      const a = overlapAgree(S.sec), s = CANDS.filter((c) => EDGES.every((_, e) => edgeOK(c, e))).length;
      by[a] = by[a] == null ? s : by[a] === s ? s : NaN;
    }
    S.sec = keep;
    return by;
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  const LEGEND = {
    identity: [['mg box', '读数全同却不相同', 'reads the same, not the same'], ['cy box', '已分开 / 对角线', 'told apart / the diagonal'], ['am', '正在加入的读出', 'the readout being added']],
    gluing: [['cy', '这条边通过', 'edge holds'], ['mg', '这条边不通过', 'edge broken'], ['am', '正在检查的候选', 'candidate being checked']],
    ladder: [['cy', 'T（空心为 F）', 'T (hollow: F)'], ['vi', '这个个体的结果翻转', 'this individual flips'], ['mg', '分开两个模型的层', 'rung that parts them'], ['am', '正在比较的层', 'rung being compared']]
  };
  const ROWS = {
    identity: [['联合核中读数相同却不相同的对', 'Pairs in the joint kernel that are not the same'], ['类数 |X/∼| · 容量 log₂ |X/∼|', 'Classes |X/∼| · capacity log₂ |X/∼|'], ['联合读出是单射吗', 'Is the joint readout injective'], ['已施加的读出', 'Readouts applied'], ['点中的一对', 'The pair you picked']],
    gluing: [['通过三条边的全局状态', 'Global states that pass all three edges'], ['已检查的候选', 'Candidates checked'], ['“≠” 边的条数', 'Number of “≠” edges'], ['每个顶点上两条边的投影', 'The two projections at each vertex'], ['当前候选 (a, b, c)', 'Current candidate (a, b, c)']],
    gluingS: [['通过三条边的全局状态', 'Global states that pass all three edges'], ['已检查的候选', 'Candidates checked'], ['三个重叠上截面一致吗', 'Do the sections agree on the three overlaps'], ['粘合出的全局截面', 'The glued global section'], ['当前候选 (a, b, c)', 'Current candidate (a, b, c)']],
    ladder: [['第一处分开 M 与 N 的层', 'First rung that parts M and N'], ['Obs：x = F 时 Y = T 的个数（M · N）', 'Obs: number of Y = T under x = F (M · N)'], ['Int：x = F、x = T 时 Y = T 的个数', 'Int: number of Y = T under x = F, x = T'], ['CF：两张表逐格相同吗', 'CF: are the tables equal cell by cell'], ['P(Y<sub>F</sub> = Y<sub>T</sub>)（M · N）', 'P(Y<sub>F</sub> = Y<sub>T</sub>) (M · N)']]
  };
  const yes = (b) => (b ? L('是', 'yes') : L('否', 'no'));
  const eqMark = (b) => `<span class="nummark">${b ? '= ✓' : '≠'}</span>`;
  function drawText() {
    const k = step(), sc = S.scene;
    let big, hud, note, ro = [];
    if (sc === 'identity') {
      const kk = Math.min(k, S.seq.length), cls = classesAt(kk), off = offPairs(kk), bits = Math.log2(cls.length), names = S.seq.slice(0, kk).map((id) => L(rdef(id).short[0], rdef(id).short[1]));
      const last = kk ? rdef(S.seq[kk - 1]) : null, prev = kk ? classesAt(kk - 1).length : null;
      big = L(`同一 · |X/∼| = ${cls.length}`, `Identity · |X/∼| = ${cls.length}`);
      hud = !kk ? L('还没有读出：所有状态读数相同，挤在一个框里', 'No readout yet: every state reads the same and all share one frame')
        : off ? L(`加入 ${L(last.short[0], last.short[1])}${prev === cls.length ? '：没有分开任何一对' : ''} · 仍有 ${off / 2} 对分不开`, `added ${L(last.short[0], last.short[1])}${prev === cls.length ? ': it parts no pair' : ''} · ${off / 2} pair${off === 2 ? '' : 's'} still not told apart`)
          : L(`加入 ${L(last.short[0], last.short[1])} · 联合核 = 对角线：任两个状态都分得开`, `added ${L(last.short[0], last.short[1])} · joint kernel = diagonal: every two states are told apart`);
      note = L('品红格是读数全同却不相同的一对；它们消失之时，就是联合读出成为单射之时。', 'A magenta cell is a pair that reads the same without being the same; when they are gone, the joint readout is injective.');
      let pick = '—';
      if (S.pick) {
        const [i, j] = S.pick, sep = separator(i, j, kk), nm = W().states;
        pick = i === j ? L(`(${nm[i]}, ${nm[i]})：同一个状态`, `(${nm[i]}, ${nm[i]}): one and the same state`)
          : sep ? L(`(${nm[i]}, ${nm[j]})：由 ${sep.short[0]} 分开`, `(${nm[i]}, ${nm[j]}): parted by ${sep.short[1]}`) : L(`(${nm[i]}, ${nm[j]})：在联合核里`, `(${nm[i]}, ${nm[j]}): in the joint kernel`);
      }
      ro = [`${off} <span class="nummark">${off ? '≠ Δ' : 'ker = Δ ✓'}</span>`, `${cls.length} · ${fmtBits(bits)} bit`, yes(off === 0), names.length ? names.join(', ') : '∅', pick];
      setKey(L('非对角对', 'OFF-DIAGONAL'), String(off));
    } else if (sc === 'gluing') {
      const kk = Math.min(k, 8), surv = survivorsUpTo(kk), total = survivorsUpTo(8).length, ne = neCount(), ma = marginalsAgree(), cur = kk < 8 ? CANDS[kk] : null;
      big = L(`粘合 · ${kk < 8 ? `已查 ${kk}/8` : `${total} 个全局状态`}`, `Gluing · ${kk < 8 ? `${kk}/8 checked` : `${total} global state${total === 1 ? '' : 's'}`}`);
      if (S.mode === 'laws') {
        hud = kk < 8 ? L(`检查 (${cur.map(TF).join(', ')})：${[0, 1, 2].filter((e) => !edgeOK(cur, e)).map((e) => EN[e]).join('、') || '三条边都通过'}${[0, 1, 2].some((e) => !edgeOK(cur, e)) ? ' 不通过' : ''}`, `checking (${cur.map(TF).join(', ')}): ${[0, 1, 2].filter((e) => !edgeOK(cur, e)).map((e) => EN[e]).join(', ') || 'all three edges hold'}${[0, 1, 2].some((e) => !edgeOK(cur, e)) ? ' broken' : ''}`)
          : total ? L(`${ne} 条“≠”边（偶数）：${total} 个全局状态`, `${ne} “≠” edge${ne === 1 ? '' : 's'} (even): ${total} global states`)
            : L(`${ne} 条“≠”边（奇数）：每个顶点上投影都相同，却没有全局状态`, `${ne} “≠” edge${ne === 1 ? '' : 's'} (odd): the projections agree at every vertex, yet there is no global state`);
        ro = [`${surv.length}${kk < 8 ? ` <small>${L('（还在查）', '(so far)')}</small>` : ''}`, `${kk} / 8`, `${ne} · ${ne % 2 ? L('奇', 'odd') : L('偶', 'even')}`, `{T, F} ×3 <span class="nummark">${ma ? '= ✓' : '≠'}</span>`, cur ? `(${cur.map(TF).join(', ')})` : '—'];
        note = L('局部规律只约束每一对变量；顶点上看不出冲突，冲突藏在绕三角形一圈的“≠”边数的奇偶里。', 'Local laws constrain each pair of variables only; no vertex shows the conflict, which hides in the parity of the “≠” edges around the triangle.');
      } else {
        const oa = overlapAgreeCount();
        hud = kk < 8 ? L(`检查 (${cur.map(TF).join(', ')})：${passes(cur) ? '限制到三条边都等于给定截面' : '与给定截面不符'}`, `checking (${cur.map(TF).join(', ')}): ${passes(cur) ? 'it restricts to the given section on every edge' : 'it does not match the given sections'}`)
          : total === 1 ? L(`三个重叠都一致：恰好粘合出 (${survivorsUpTo(8)[0].map(TF).join(', ')})`, `all three overlaps agree: exactly one glued state, (${survivorsUpTo(8)[0].map(TF).join(', ')})`)
            : L(`有 ${3 - oa} 个重叠不一致：没有全局截面`, `${3 - oa} overlap${3 - oa === 1 ? '' : 's'} disagree: no global section`);
        ro = [`${surv.length}${kk < 8 ? ` <small>${L('（还在查）', '(so far)')}</small>` : ''}`, `${kk} / 8`, `${oa} / 3 <span class="nummark">${oa === 3 ? '✓' : '✗'}</span>`, total === 1 && kk >= 8 ? `(${survivorsUpTo(8)[0].map(TF).join(', ')})` : '—', cur ? `(${cur.map(TF).join(', ')})` : '—'];
        note = L('局部截面给的是取值，不是关系：只要两两重叠上一致，就恰好有一个整体与它们吻合。', 'Local sections give values, not relations: once they agree on every pairwise overlap, exactly one whole matches them.');
      }
      setKey(L('全局状态', 'GLOBAL'), String(kk < 8 ? surv.length : total));
    } else {
      const kk = Math.min(k, 3), fd = firstDiff(), om = obs(S.M.t), on = obs(S.N.t), im = intv(S.M.t), inn = intv(S.N.t);
      big = L(`阶梯 · ${fd == null ? '三层都相同' : `在 ${RUNGS[fd]} 分开`}`, `Ladder · ${fd == null ? 'equal on all three rungs' : `parted at ${RUNGS[fd]}`}`);
      hud = kk < 3 ? L(`比较 ${RUNGS[kk]}：${layerEq(kk) ? '相同' : '不同'}`, `comparing ${RUNGS[kk]}: ${layerEq(kk) ? 'equal' : 'different'}`)
        : fd == null ? L('两张表逐格相同：是同一个模型', 'The two tables agree cell by cell: one and the same model')
          : fd === 0 ? L('只看 x = F 就已分开', 'Watching under x = F already parts them')
            : fd === 1 ? L('看见的一样；施加 do(x = T) 后分开', 'Same to watch; do(x = T) parts them')
              : L('每个处方下的计数都一样；只有逐个个体看才分开', 'The counts agree under each treatment; only individual by individual do they part');
      ro = [fd == null ? L('没有', 'none') : RUNGS[fd], `${om[1]} · ${on[1]} ${eqMark(layerEq(0))}`, `${im[0][1]}, ${im[1][1]} · ${inn[0][1]}, ${inn[1][1]} ${eqMark(layerEq(1))}`, `${yes(layerEq(2))} ${eqMark(layerEq(2))}`, `${fmtP(agree(S.M.t))} · ${fmtP(agree(S.N.t))}`];
      note = L('上一层相等推出下一层相等；反过来不行。紫色连线是结果在两个处方之间翻转的个体。', 'Equality at a higher rung gives equality below; not the other way round. A violet link is an individual whose outcome flips between the treatments.');
      setKey(L('分开于', 'PARTED AT'), fd == null ? '—' : RUNGS[fd]);
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    const rows = ROWS[sc === 'gluing' && S.mode === 'sections' ? 'gluingS' : sc];
    rows.forEach(([zh, en], i) => { const dt = $(`ro${i}t`), h = `<span class="zh">${zh}</span><span class="en">${en}</span>`; if (dt._h !== h) { dt.innerHTML = h; dt._h = h; } $(`ro${i}`).innerHTML = ro[i]; });
    $('roAside').textContent = sc === 'identity' ? 'ker = ∩ ker q_i' : sc === 'gluing' ? 'Bool³' : 'Obs ⇐ Int ⇐ CF';
    const leg = LEGEND[sc].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = sc === 'identity' ? L('同一', 'IDENTITY') : sc === 'gluing' ? L('粘合', 'GLUING') : L('阶梯', 'LADDER');
  }
  function setKey(name, v) { $('pillKeyName').textContent = name; $('pillKey').querySelector('strong').textContent = v; }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); syncControls(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- controls ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 3, rate: 1.1, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => {
      const k = Math.floor(t + 1e-9), m = Math.round(max);
      if (S.scene === 'identity') return `${Math.min(k, m)} <small>/ ${m} ${L('个读出', 'readouts')}</small>`;
      if (S.scene === 'gluing') return `${Math.min(k, 8)} <small>/ 8 ${L('个候选', 'candidates')}</small>`;
      return `${k >= 3 ? 'CF ✓' : RUNGS[Math.min(k, 2)]} <small>/ Obs · Int · CF</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start() : t);
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    fitClock(t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const worldChips = kit.chips($('worldChips'), 'world', (v) => { leave(); S.world = v; S.seq = W().readouts.map((r) => r.id); S.pick = null; buildReadoutChips(); fitClock(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); S.mode = v; fitClock(); });
  const mChips = kit.chips($('mChips'), 'm', (v) => { leave(); S.M = { key: v, t: copyT(MODELS[v].t) }; fitClock(); });
  const nChips = kit.chips($('nChips'), 'n', (v) => { leave(); S.N = { key: v, t: copyT(MODELS[v].t) }; fitClock(); });
  function buildReadoutChips() {
    $('readoutChips').innerHTML = W().readouts.map((r) => `<button class="chip" data-rd="${r.id}" aria-pressed="false"><span class="zh">${r.name[0]}</span><span class="en">${r.name[1]}</span></button>`).join('');
  }
  $('readoutChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-rd]'); if (!b) return;
    leave(); const id = b.dataset.rd;
    S.seq = S.seq.includes(id) ? S.seq.filter((x) => x !== id) : S.seq.concat(id);
    S.pick = null; fitClock();
  });
  function toggleEdge(e) {
    leave();
    if (S.mode === 'laws') S.laws[e] = S.laws[e] === 'eq' ? 'ne' : 'eq';
    else { const i = SECS.findIndex((s) => s[0] === S.sec[e][0] && s[1] === S.sec[e][1]); S.sec[e] = SECS[(i + 1) % 4].slice(); }
    fitClock();
  }
  $('edgeChips').addEventListener('click', (ev) => { const b = ev.target.closest('[data-edge]'); if (b) toggleEdge(+b.dataset.edge); });
  function syncControls() {
    worldChips.set(S.world, true); modeChips.set(S.mode, true); mChips.set(S.M.key, true); nChips.set(S.N.key, true);
    document.querySelectorAll('#readoutChips [data-rd]').forEach((b) => b.setAttribute('aria-pressed', String(S.seq.includes(b.dataset.rd))));
  }
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('identity'); }, 2: () => { leave(); setScene('gluing'); }, 3: () => { leave(); setScene('ladder'); } });

  /* ---------- direct manipulation: a kernel cell, an edge, a cell of a table ---------- */
  function hit(x, y) {
    if (S.scene === 'identity' && geo.matrix) {
      const g = geo.matrix, j = Math.floor((x - g.x) / g.cs), i = Math.floor((y - g.y) / g.cs);
      return i >= 0 && j >= 0 && i < g.n && j < g.n ? { kind: 'cell', i, j } : null;
    }
    if (S.scene === 'gluing' && geo.edges) {
      let best = null, bd = 16;
      geo.edges.forEach((s, e) => {
        const dx = s.x2 - s.x1, dy = s.y2 - s.y1, u = clamp(((x - s.x1) * dx + (y - s.y1) * dy) / (dx * dx + dy * dy), 0.15, 0.85);
        const d = Math.hypot(s.x1 + u * dx - x, s.y1 + u * dy - y); if (d < bd) { bd = d; best = e; }
      });
      return best == null ? null : { kind: 'edge', e: best };
    }
    if (S.scene === 'ladder') {
      for (const which of ['M', 'N']) {
        const g = geo.tables[which]; if (!g) continue;
        const xx = Math.floor((x - g.x) / g.cw), u = Math.floor((y - g.y) / g.ch);
        if (xx >= 0 && xx < 2 && u >= 0 && u < 2) return { kind: 'table', which, u, x: xx };
      }
    }
    return null;
  }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), h = hit(ev.clientX - b.left, ev.clientY - b.top);
    if (!h) return;
    if (h.kind === 'cell') { S.pick = [h.i, h.j]; paint(); }
    else if (h.kind === 'edge') toggleEdge(h.e);
    else { leave(); const m = S[h.which]; m.t[h.u][h.x] = !m.t[h.u][h.x]; m.key = Object.keys(MODELS).find((key) => same(MODELS[key].t, m.t)) || null; fitClock(); }
  });
  $('cv').addEventListener('pointermove', (ev) => { const b = $('cv').getBoundingClientRect(); $('cv').style.cursor = hit(ev.clientX - b.left, ev.clientY - b.top) ? 'pointer' : 'default'; });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    black: { scene: 'identity', world: 'black', seq: ['mass', 'shape', 'anchor'], play: true, still: 'end' },
    relabel: { scene: 'identity', world: 'four', seq: ['a1', 'a1p', 'a1pp', 'a2'], play: true, still: 'end' },
    sections: { scene: 'gluing', mode: 'sections', sec: [[true, false], [false, true], [true, true]], play: true, still: 'end' },
    frustrated: { scene: 'gluing', mode: 'laws', laws: ['eq', 'eq', 'ne'], play: true, still: 'end' },
    obsint: { scene: 'ladder', m: 'const', n: 'treat', play: true, still: 'end' },
    stableflip: { scene: 'ladder', m: 'no', n: 'flip', play: true, still: 'end' }
  };
  const NOTES = {
    black: ['布莱克的宇宙里只有两颗铁球 a、b。质量与形状给出相同读数：两点同在一个品红框里，矩阵的 (a, b)、(b, a) 两格是品红的。加入位置锚点后读数分开，联合核缩成对角线，联合读出成为单射。', "Black's universe holds just two iron spheres, a and b. Mass and shape give the same readings: both share one magenta frame, and the cells (a, b) and (b, a) of the matrix are magenta. Once the position anchor is added the readings part, the joint kernel shrinks to the diagonal, and the joint readout becomes injective."],
    relabel: ['四个状态 s₀₀ … s₁₁。a₁ 读第一位，分成 2 类（1 bit）；a₁′、a₁″ 只是 a₁ 的新名字，加进来后框一个也没变，仍是 2 类、1 bit；新动作 a₂ 读第二位，才分成 4 类、2 bit。', 'Four states s₀₀ … s₁₁. a₁ reads the first bit and makes 2 classes (1 bit); a₁′ and a₁″ are only new names for a₁, and adding them changes no frame: still 2 classes, 1 bit. The new action a₂ reads the second bit and makes 4 classes, 2 bits.'],
    sections: ['三条边上给的是取值：a–b 上 (T, F)，b–c 上 (F, T)，a–c 上 (T, T)。它们在三个重叠顶点上两两一致。8 个候选里恰好一个通过三条边：(a, b, c) = (T, F, T)。', 'The three edges carry values: (T, F) on a–b, (F, T) on b–c, (T, T) on a–c. They agree pairwise at the three overlapping vertices. Exactly one of the 8 candidates passes all three edges: (a, b, c) = (T, F, T).'],
    frustrated: ['三条边上给的是规律：a = b、b = c、a ≠ c。每条规律在两个端点上的投影都是 {F, T}，单看任一顶点都没有冲突。逐个检查 8 个候选：每一个都至少违反一条边，全局状态一个也没有。', 'The three edges carry laws: a = b, b = c, a ≠ c. Every law projects to {F, T} at both ends, so no single vertex shows a conflict. Check the 8 candidates one by one: each breaks at least one edge, and not one global state is left.'],
    obsint: ['M 的结果恒为 F，N 的结果跟着处方 x 走。只看 x = F 时两者都是两个 F：Obs 相同。施加 do(x = T) 后，M 仍是两个 F，N 变成两个 T：在 Int 这一层分开。', 'M always gives F; N follows the treatment x. Watching under x = F, both give two Fs: Obs is the same. Under do(x = T), M still gives two Fs while N gives two Ts: they part at the Int rung.'],
    stableflip: ['M 是无效应模型 Y = u，N 是翻转模型（x = T 时 Y = ¬u）。两种处方下两个模型的结果都是一个 T、一个 F：Obs 与 Int 全同。逐个个体看，M 的两个潜在结果相同（概率 1），N 的相反（概率 1）：在 CF 这一层分开。', "M is the no-effect model Y = u; N is the flip model (Y = ¬u under x = T). Under either treatment both models give one T and one F: Obs and Int agree throughout. Individual by individual, M's two potential outcomes agree (probability 1) and N's are opposite (probability 1): they part at the CF rung."]
  };
  const FIGURE_NOTES = {
    black: ['加入位置锚点后，联合核缩成对角线。', 'With the position anchor added, the joint kernel shrinks to the diagonal.'],
    relabel: ['两个新名字不改变任何一类；新动作 a₂ 才多 1 bit。', 'Two new names change no class; only the new action a₂ adds a bit.'],
    sections: ['两两相容的局部截面恰好粘合出一个全局状态。', 'Pairwise compatible local sections glue to exactly one global state.'],
    frustrated: ['每个顶点上投影都相同，8 个候选却没有一个通过。', 'The projections agree at every vertex, yet none of the 8 candidates passes.'],
    obsint: ['观察层相同，干预层分开。', 'Equal at the observational rung, apart at the interventional one.'],
    stableflip: ['干预层全同，个体反事实相反。', 'Identical interventions, opposite individual counterfactuals.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    S.pick = null;
    if (p.world) { S.world = p.world; S.seq = p.seq.slice(); buildReadoutChips(); }
    if (p.mode) S.mode = p.mode;
    if (p.laws) S.laws = p.laws.slice();
    if (p.sec) S.sec = p.sec.map((s) => s.slice());
    if (p.m) { S.M = { key: p.m, t: copyT(MODELS[p.m].t) }; S.N = { key: p.n, t: copyT(MODELS[p.n].t) }; }
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、改读出、点边或表格、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, change the readouts, click an edge or a table, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.SR_DEBUG = {
    get state() {
      const k = step(), kk = Math.min(k, S.seq.length), g8 = Math.min(k, 8);
      return {
        scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        world: S.world, seq: S.seq.slice(), k: kk, states: W().states.slice(), classes: classesAt(kk).map((c) => c.slice()), off: offPairs(kk), pick: S.pick && S.pick.slice(),
        mode: S.mode, laws: S.laws.slice(), sec: S.sec.map((s) => s.slice()), checked: g8, survivors: survivorsUpTo(g8).map((c) => c.slice()), total: survivorsUpTo(8).length, marginalsAgree: marginalsAgree(), overlaps: overlapAgreeCount(),
        M: { key: S.M.key, t: copyT(S.M.t) }, N: { key: S.N.key, t: copyT(S.N.t) }, eq: [0, 1, 2].map(layerEq), first: firstDiff() == null ? null : RUNGS[firstDiff()], agree: [agree(S.M.t), agree(S.N.t)], pairs: PAIRS.slice(),
        readouts: [0, 1, 2, 3, 4].map((i) => $(`ro${i}`).textContent)
      };
    },
    /** The values each readout of the current world gives, as the page holds them: { id: [value per state] }. */
    table: () => Object.fromEntries(W().readouts.map((r) => [r.id, r.val.slice()])),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc),
    point: {
      cell: (i, j) => (geo.matrix ? at(geo.matrix.x + (j + 0.5) * geo.matrix.cs, geo.matrix.y + (i + 0.5) * geo.matrix.cs) : null),
      edge: (e) => (geo.edges ? at((geo.edges[e].x1 + geo.edges[e].x2) / 2, (geo.edges[e].y1 + geo.edges[e].y2) / 2) : null),
      table: (which, u, x) => { const g = geo.tables[which]; return g ? at(g.x + (x + 0.5) * g.cw, g.y + (u + 0.5) * g.ch) : null; }
    }
  };
  /** Cover: the frustrated triangle (no candidate passes) beside the joint kernel of four states after a₁ alone. */
  window.TRV_THUMB = () => {
    S.mode = 'laws'; S.laws = ['eq', 'eq', 'ne']; S.world = 'four'; S.seq = ['a1']; S.scene = 'gluing';
    clock.setMax(8, true); clock.set(8, true); paint.now();
  };
  buildReadoutChips();
  cards.pick(cards.initial('stableflip'));   // a chapter may cite another card: ::: {.viz src="same-readings" preset="black"}
  booting = false;
  paint();
})();
