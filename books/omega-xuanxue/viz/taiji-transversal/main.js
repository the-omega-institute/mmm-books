/* TAIJI//TRANSVERSAL · 太极横截: chapter 1 of OMEGA//XUAN in three scenes that share one rail.
     atom    the points of a universe Ω on a circle and the arrows from a base point t to everything that is not t;
             the rail adds points one by one: with two points the opposite is unique, with three it splits;
     orbit   the vertices of 𝔽₂ⁿ (n = 1, 2, 3) drawn as lines, the orbits {x, J x} of J x = x ⊕ 1…1, a truth set S;
             the rail applies J (tokens carry the colour of the vertex they left): flip, invariant or neither;
     descent the trigrams read through c : 𝔽₂³ → 𝔽₂²; the rail applies J on the left and the descended T̄ on the right.
   Every number is enumerated on the page; window.TAIJI_DEBUG lets the browser suite read the state. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette, TAU = kit.TAU;
  const $ = (id) => document.getElementById(id);
  /** T with a bar drawn by CSS (a combining macron is lost in some fonts). */
  const tb = (str) => String(str).replace(/T̄/g, '<span class="ov">T</span>');

  /* ---------- finite combinatorics (bit i of an integer is x_(i+1); x₁ is the bottom line) ---------- */
  const bit = (x, i) => (x >> i) & 1;
  const pop = (x) => { let c = 0; for (; x; x >>= 1) c += x & 1; return c; };
  const full = (n) => (1 << n) - 1;
  const Jn = (x, n) => x ^ full(n);
  const word = (x, n) => Array.from({ length: n }, (_, i) => bit(x, i)).join('');          // x₁x₂…xₙ, as the text writes it
  const has = (mask, x) => (mask >> x) & 1;
  const setStr = (arr) => `{${arr.join(', ')}}`;
  /** The orbits {x, J x}, each led by the end with fewer yang lines (ties: the word that sorts first), as in the text. */
  function orbitsOf(n) {
    const out = [];
    for (let x = 0; x <= full(n); x++) {
      const y = Jn(x, n), lead = pop(x) < pop(y) || (pop(x) === pop(y) && word(x, n) < word(y, n));
      if (lead) out.push([x, y]);
    }
    return out;
  }
  const OBS = {
    x1: { need: 1, f: (x) => bit(x, 0), name: 'x₁' },
    x2: { need: 2, f: (x) => bit(x, 1), name: 'x₂' },
    x3: { need: 3, f: (x) => bit(x, 2), name: 'x₃' },
    x12: { need: 2, f: (x) => bit(x, 0) ^ bit(x, 1), name: 'x₁ ⊕ x₂', parts: ['x1', 'x2'] },
    x123: { need: 3, f: (x) => bit(x, 0) ^ bit(x, 1) ^ bit(x, 2), name: 'x₁ ⊕ x₂ ⊕ x₃', parts: ['x1', 'x2', 'x3'] },
    and: { need: 2, f: (x) => bit(x, 0) & bit(x, 1), name: 'x₁ ∧ x₂' }
  };
  const maskOf = (f, n) => { let m = 0; for (let x = 0; x <= full(n); x++) if (f(x)) m |= 1 << x; return m; };
  /** How a truth set behaves under J: 'flip' (an orbit transversal), 'inv' (invariant) or 'none'. */
  function verdictOf(mask, n) {
    let same = 0, diff = 0;
    for (let x = 0; x <= full(n); x++) { if (has(mask, x) === has(mask, Jn(x, n))) same++; else diff++; }
    return { same, diff, kind: diff === 0 ? 'inv' : same === 0 ? 'flip' : 'none' };
  }
  /** All transversals of 𝔽₂ⁿ under J, and those unchanged by every permutation of the n lines. */
  function transversals(n) {
    const all = [];
    for (let m = 0; m < 1 << (1 << n); m++) if (verdictOf(m, n).kind === 'flip') all.push(m);
    const out = [];
    const permute = (arr) => (arr.length <= 1 ? [arr] : arr.flatMap((a, i) => permute(arr.filter((_, j) => j !== i)).map((r) => [a, ...r])));
    const ps = permute(Array.from({ length: n }, (_, i) => i));
    const apply = (x, p) => p.reduce((y, to, from) => y | (bit(x, from) << to), 0);
    for (const m of all) if (ps.every((p) => { for (let x = 0; x <= full(n); x++) if (has(m, x) !== has(m, apply(x, p))) return false; return true; })) out.push(m);
    return { all, symmetric: out };
  }
  const TRANS = { 1: transversals(1), 2: transversals(2), 3: transversals(3) };
  /** The two readouts of the text, 𝔽₂³ → 𝔽₂² (bit 0 = y₁). */
  const READ = {
    1: (x) => bit(x, 0) | (bit(x, 1) << 1),
    2: (x) => (bit(x, 0) ^ bit(x, 1)) | ((bit(x, 1) ^ bit(x, 2)) << 1)
  };
  /** The descended map T̄ with T̄ ∘ c = c ∘ J, from one preimage of each value, and the checks that it is well defined. */
  function descend(r) {
    const c = READ[r], T = new Array(4).fill(-1);
    for (let x = 0; x < 8; x++) if (T[c(x)] < 0) T[c(x)] = c(Jn(x, 3));
    let commute = 0; for (let x = 0; x < 8; x++) if (T[c(x)] === c(Jn(x, 3))) commute++;
    const fixed = [0, 1, 2, 3].filter((y) => T[y] === y), involutive = [0, 1, 2, 3].every((y) => T[T[y]] === y);
    const surjective = new Set(Array.from({ length: 8 }, (_, x) => c(x))).size === 4;
    const apart = Array.from({ length: 8 }, (_, x) => c(Jn(x, 3)) !== c(x)).filter(Boolean).length;
    return { c, T, fixed, involutive, commute, surjective, apart };
  }

  /* ---------- names (the book's reading of the Yijing) ---------- */
  const NAMES = {
    1: { 0: ['阴', 'yin'], 1: ['阳', 'yang'] },
    2: { '00': ['太阴', 'old yin'], '01': ['少阳', 'young yang'], '10': ['少阴', 'young yin'], '11': ['太阳', 'old yang'] },
    3: { '000': ['坤', 'Kūn'], '100': ['震', 'Zhèn'], '010': ['坎', 'Kǎn'], '001': ['艮', 'Gèn'], '011': ['巽', 'Xùn'], '101': ['离', 'Lí'], '110': ['兑', 'Duì'], '111': ['乾', 'Qián'] }
  };
  const nameOf = (x, n) => { const w = word(x, n), e = n === 1 ? NAMES[1][x] : NAMES[n][w]; return L(e[0], e[1]); };

  /* ---------- state ---------- */
  const S = { scene: 'atom', base: 0, n: 2, obs: 'x1', mask: maskOf(OBS.x1.f, 2), read: 1, pick: null };
  const MAXPTS = 5;
  const kOf = (t) => 2 + Math.floor(t + 1e-9);                // points fully present in the atom scene
  const presence = (j, t) => (j < 2 ? 1 : clamp(t - (j - 2), 0, 1));

  /* the atom scene: Ω = {0, …, k − 1}, Ω_old = {0, 1}, the base point t */
  function atomInfo(t) {
    const k = kOf(t), base = Math.min(S.base, k - 1), omega = Array.from({ length: k }, (_, j) => j);
    const comp = omega.filter((j) => j !== base), oldPart = [0, 1].filter((j) => j !== base), newPart = omega.filter((j) => j >= 2);
    const union = [...new Set([...oldPart, ...newPart])].sort((a, b) => a - b);
    const hyp = base < 2, holds = union.length === comp.length && union.every((v, i) => v === comp[i]);
    return { k, base, omega, comp, oldPart, newPart, union, hyp, holds, unique: comp.length === 1 };
  }

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** The lines of a figure, bottom line first: yang a solid bar, yin a broken one. */
  function glyph(ctx, cx, cy, bits, w, color, alpha) {
    const n = bits.length, th = Math.max(2, w * 0.16), gap = th * 1.1, h = n * th + (n - 1) * gap;
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = color;
    for (let i = 0; i < n; i++) {
      const y = cy + h / 2 - (i + 1) * th - i * gap;
      if (bits[i]) ctx.fillRect(cx - w / 2, y, w, th);
      else { const b = w * 0.38; ctx.fillRect(cx - w / 2, y, b, th); ctx.fillRect(cx + w / 2 - b, y, b, th); }
    }
    ctx.globalAlpha = 1;
  }
  const bitsOf = (x, n) => Array.from({ length: n }, (_, i) => bit(x, i));
  /** A ring with the lines of x inside: the vertex of a state. */
  function plate(ctx, px, py, x, n, ring, o) {
    o = o || {};
    const r = o.r || 16;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = ring; ctx.lineWidth = o.width || 2.4; if (o.glow) { ctx.shadowColor = ring; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    glyph(ctx, px, py, bitsOf(x, n), r * 1.15, P.ink, o.alpha);
  }
  function token(ctx, px, py, color, r, alpha) {
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.fillStyle = color; ctx.shadowColor = color; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = P.stage; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
  }
  /** A gently curved arrow from a to b (screen pixels), bending to the left of its direction by `bend` pixels. */
  function curved(ctx, a, b, color, o) {
    o = o || {};
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
    if (len < 4) return;
    const ux = dx / len, uy = dy / len, trimA = o.trimA || 0, trimB = o.trimB || 0;
    const A = [a[0] + ux * trimA, a[1] + uy * trimA], B = [b[0] - ux * trimB, b[1] - uy * trimB];
    const bend = o.bend == null ? 0.12 * len : o.bend, C = [(A[0] + B[0]) / 2 - uy * bend, (A[1] + B[1]) / 2 + ux * bend];
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = o.width || 2.2;
    ctx.setLineDash(o.dash || []); ctx.lineCap = 'round';
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(C[0], C[1], B[0], B[1]); ctx.stroke(); ctx.setLineDash([]);
    const tx = B[0] - C[0], ty = B[1] - C[1], tl = Math.hypot(tx, ty) || 1, hx = tx / tl, hy = ty / tl, h = o.head || 10;
    ctx.beginPath(); ctx.moveTo(B[0], B[1]); ctx.lineTo(B[0] - hx * h - hy * h * 0.45, B[1] - hy * h + hx * h * 0.45); ctx.lineTo(B[0] - hx * h + hy * h * 0.45, B[1] - hy * h - hx * h * 0.45); ctx.closePath(); ctx.fill();
    ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    return [(A[0] + 2 * C[0] + B[0]) / 4, (A[1] + 2 * C[1] + B[1]) / 4];
  }

  /* ---------- the stage ---------- */
  let geo = {};
  const camOpts = { canvas: null, rotate: true, wheel: false, cx: 0.5, cy: 0.5, radius: 0.3, yaw: 0, pitch: 0 };
  const stageBox = () => {
    const stEl = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - stEl.top : 0);
    TRV.hudFit();
    const W = stEl.width, H = stEl.height;
    if (TRV.thumbMode) return { x: W * 0.06, y: H * 0.06, w: W * 0.88, h: H * 0.88, W, H };
    const top = Math.max(40, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(18, $('legend').offsetHeight + 18);
    return { x: 14, y: top, w: W - 28, h: Math.max(80, H - top - bottom), W, H };
  };

  /* scene: the two modes */
  function drawAtom(bx, t) {
    st.begin(); st.end();
    const pad = [bx.x, bx.W - bx.x - bx.w, bx.y, bx.H - bx.y - bx.h];
    const g = kit.plot($('cv'), { x: [-1.5, 1.5], y: [-1.35, 1.35], pad, equal: true, minHeight: 80 }), ctx = g.ctx;
    const A = atomInfo(t), ke = 2 + t, pts = [];
    for (let j = 0; j < MAXPTS; j++) {
      const pr = presence(j, t); if (pr <= 0) continue;
      const a = Math.PI + TAU * j / ke;
      pts.push({ j, pr, x: g.X(Math.cos(a)), y: g.Y(Math.sin(a)), ux: Math.cos(a), uy: -Math.sin(a) });
    }
    geo.atom = pts.filter((p) => p.pr >= 1);
    const lw = TRV.thumbMode ? 2 : 1;
    // the universe: a faint circle; the old universe {0, 1}: a soft band between its two points
    ctx.strokeStyle = P.faint; ctx.globalAlpha = 0.7; ctx.lineWidth = lw; ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.arc(g.X(0), g.Y(0), g.X(1) - g.X(0), 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
    const p0 = pts[0], p1 = pts[1];
    ctx.strokeStyle = TRV.alpha(P.cyan, 0.13); ctx.lineWidth = 40; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
    // arrows from the base point to everything that is not it
    const b = pts.find((p) => p.j === A.base), others = pts.filter((p) => p.j !== A.base);
    const single = others.filter((q) => q.pr >= 1).length === 1, arriving = Math.max(0, ...others.filter((q) => q.pr < 1).map((q) => q.pr));
    let mid = null;
    for (const q of others) {
      const col = single && q.pr >= 1 ? P.cyan : P.warn;
      const m = curved(ctx, [b.x, b.y], [q.x, q.y], col, { alpha: q.pr, trimA: 16, trimB: 16, width: 2.4 * lw, glow: 8, head: 11 });
      if (!mid) mid = m;
    }
    const only = others.find((q) => q.pr >= 1);
    if (single && only) curved(ctx, [only.x, only.y], [b.x, b.y], P.cyan, { alpha: 0.55 * (1 - arriving), trimA: 16, trimB: 16, width: 1.6 * lw, dash: [5, 4], head: 9 });
    // the points
    for (const p of pts) {
      const isBase = p.j === A.base, col = isBase ? P.amber : p.j < 2 ? P.cyan : P.magenta;
      ctx.globalAlpha = p.pr; ctx.fillStyle = TRV.alpha(col, 0.22); ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, TAU); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = (isBase ? 3 : 2) * lw; if (isBase) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
      ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      if (!TRV.thumbMode) text(ctx, String(p.j), p.x, p.y + 0.5, isBase ? P.amber : P.ink, { size: 13, weight: 600, alpha: p.pr });
    }
    if (!TRV.thumbMode) {
      // the label of the old universe sits at the end of its band, beyond the old point that is not the base
      const [from, to] = A.base === 1 ? [p1, p0] : [p0, p1], bl = Math.hypot(to.x - from.x, to.y - from.y) || 1;
      st.tag('old', [to.x + (to.x - from.x) / bl * 40, to.y + (to.y - from.y) / bl * 40], 'Ω<sub>old</sub>', 'num c-cy', { screen: true });
      if (mid) st.tag('neg', mid, single && !arriving ? `neg ${A.base}` : `neg ${A.base} = ?`, single && !arriving ? 'num c-cy backed' : 'num c-wn backed', { screen: true });
    }
    st.end();
  }

  /* scene: the orbits of J on 𝔽₂ⁿ */
  const WS3 = [[1.2247, -1.2247, 0], [0.8686, 0.5322, 1.4008], [-0.9884, -1.3701, -0.3817], [0.5408, -0.8613, 1.4021]];   // chosen so that no two tokens meet
  const D3 = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1]];
  const sgn = (b) => 2 * b - 1;
  function vtx(x, n) {
    if (n === 1) return [sgn(bit(x, 0)), 0, 0];
    if (n === 2) return [sgn(bit(x, 0)), 0, sgn(bit(x, 1))];
    return [sgn(bit(x, 0)), sgn(bit(x, 1)), sgn(bit(x, 2))];
  }
  /** The arc a token follows from x to J x: cos(πs)·v + sin(πs)·w with w ⟂ v and w(J x) = −w(x). */
  function wOf(v, n) {
    if (n < 3) return [-v[2], 0, v[0]];
    for (let i = 0; i < 4; i++) {
      const d = D3[i], same = d.every((c, k) => c === v[k]), opp = d.every((c, k) => c === -v[k]);
      if (same) return WS3[i]; if (opp) return WS3[i].map((c) => -c);
    }
    return [0, 0, 0];
  }
  const along = (v, w, s) => { const c = Math.cos(Math.PI * s), sn = Math.sin(Math.PI * s); return [c * v[0] + sn * w[0], c * v[1] + sn * w[1], c * v[2] + sn * w[2]]; };
  function drawOrbit(bx, s) {
    const n = S.n, N = full(n), ctx = st.begin();
    const rad = Math.sqrt(n), mx = TRV.thumbMode ? 20 : 70, my = TRV.thumbMode ? 20 : 42;
    st.cx = bx.x + bx.w / 2; st.cy = bx.y + bx.h / 2;
    st.unit = Math.max(20, Math.min((bx.w / 2 - mx) / rad, (bx.h / 2 - my) / rad)) * st.cam.zoom;
    const lw = TRV.thumbMode ? 1.8 : 1, R = clamp(st.unit * (n === 3 ? 0.17 : 0.13), 13, 22) * (TRV.thumbMode ? 1.25 : 1), verts = [];
    for (let x = 0; x <= N; x++) { const v = vtx(x, n), q = st.p(v); verts.push({ x, v, q }); }
    geo.orbit = verts;
    // where a token rests beside its vertex: on the side towards the centre of the figure
    const rest = verts.map((p) => { let dx = st.cx - p.q[0], dy = st.cy - p.q[1]; const d = Math.hypot(dx, dy); if (d < 1) { dx = 1; dy = 1; } else { dx /= d; dy /= d; } return [dx * (R + 9), dy * (R + 9)]; });
    // cube edges, then the orbit diagonals
    for (let x = 0; x <= N; x++) for (let i = 0; i < n; i++) { const y = x ^ (1 << i); if (y > x) st.line(verts[x].v, verts[y].v, { color: P.lineHot, width: 1.2, alpha: 0.75 }); }
    for (const [a] of orbitsOf(n)) st.line(verts[a].v, verts[Jn(a, n)].v, { color: P.dim, width: 1, alpha: 0.6, dash: [4, 5] });
    // vertices, back to front
    const order = verts.slice().sort((a, b) => a.q[2] - b.q[2]);
    for (const p of order) {
      const back = p.q[2] < -0.05 && n === 3;
      plate(ctx, p.q[0], p.q[1], p.x, n, has(S.mask, p.x) ? P.cyan : P.magenta, { r: R, alpha: back ? 0.8 : 1, width: 2.4 * lw });
    }
    // tokens: each carries the colour of the vertex it left
    const e = TRV.smooth ? TRV.smooth(s) : s;
    const toks = verts.map((p) => {
      const w = wOf(p.v, n), q = st.p(along(p.v, w, s)), a = rest[p.x], b = rest[Jn(p.x, n)];
      return { x: p.x, q, ox: a[0] + (b[0] - a[0]) * e, oy: a[1] + (b[1] - a[1]) * e };
    }).sort((a, b) => a.q[2] - b.q[2]);
    for (const tk of toks) token(ctx, tk.q[0] + tk.ox, tk.q[1] + tk.oy, has(S.mask, tk.x) ? P.cyan : P.magenta, Math.max(6, R * 0.42) * lw);
    if (!TRV.thumbMode) for (const p of verts) {
      let dx = p.q[0] - st.cx, dy = p.q[1] - st.cy; const d = Math.hypot(dx, dy);
      if (d < 1) { dx = 0; dy = -1; } else { dx /= d; dy /= d; }
      st.tag(`v${p.x}`, p.v, `${nameOf(p.x, n)} <small>${word(p.x, n)}</small>`, 'raw', { dx: dx * (R + 30), dy: dy * (R + 14), fade: n < 3 ? false : undefined });
    }
    st.end();
  }

  /* scene: descent through a readout c : 𝔽₂³ → 𝔽₂² */
  const LEFT = (i, row) => [i * 1.15, row];                                 // orbit i, row 1 = the leading end
  const RIGHT = (y) => [5.6 + bit(y, 0) * 1.2, 0.5 + (bit(y, 1) - 0.5) * 1.2]; // the four images, y₁ across, y₂ up
  function drawDescent(bx, s) {
    st.begin(); st.end();
    const pad = [bx.x, bx.W - bx.x - bx.w, bx.y, bx.H - bx.y - bx.h];
    // the axes need not be equal (the turns are pictures of J and T̄); the vertical stretch is capped at 1.6
    const xr = [-0.55, 7.35], iw = Math.max(1, bx.w), ih = Math.max(1, bx.h), sxu = iw / (xr[1] - xr[0]), half = Math.max(1.12, ih / (1.6 * sxu)) / 2;
    const g = kit.plot($('cv'), { x: xr, y: [0.5 - half, 0.5 + half], pad, minHeight: 80 }), ctx = g.ctx;
    const D = descend(S.read), orbs = orbitsOf(3), lw = TRV.thumbMode ? 2 : 1, e = TRV.smooth ? TRV.smooth(s) : s;
    const ang = Math.PI * e, unitPx = g.X(1) - g.X(0), unitPy = g.Y(0) - g.Y(1), r = clamp(Math.min(unitPx, unitPy) * 0.24, 11, 19);
    // where each trigram is while J acts: the two ends of an orbit turn half a circle about the middle of their column
    const posL = {};
    orbs.forEach(([a, b], i) => {
      const c = [i * 1.15, 0.5];
      posL[a] = [c[0] - Math.sin(ang) * 0.5, c[1] + Math.cos(ang) * 0.5];
      posL[b] = [c[0] + Math.sin(ang) * 0.5, c[1] - Math.cos(ang) * 0.5];
    });
    // where each image is while T̄ acts: a swap turns about the centre of the square, a fixed point stays
    const ctr = [6.2, 0.5], posR = {};
    for (let y = 0; y < 4; y++) {
      const p = RIGHT(y), q = RIGHT(D.T[y]);
      if (D.T[y] === y) posR[y] = p;
      else { const vx = p[0] - ctr[0], vy = p[1] - ctr[1], cs = Math.cos(ang), sn = Math.sin(ang); posR[y] = [ctr[0] + cs * vx - sn * vy, ctr[1] + sn * vx + cs * vy]; void q; }
    }
    const sx = (p) => [g.X(p[0]), g.Y(p[1])];
    // the readout: a line from every trigram to its image
    for (let x = 0; x < 8; x++) {
      const kept = D.c(Jn(x, 3)) !== D.c(x), a = sx(posL[x]), b = sx(posR[D.c(x)]);
      const hot = S.pick != null && (x === S.pick || x === Jn(S.pick, 3));
      ctx.strokeStyle = hot ? P.amber : kept ? P.cyan : P.magenta; ctx.globalAlpha = hot ? 0.95 : 0.45; ctx.lineWidth = (hot ? 2.2 : 1.4) * lw;
      ctx.beginPath(); ctx.moveTo(a[0] + r, a[1]); ctx.bezierCurveTo(a[0] + unitPx * 1.2, a[1], b[0] - unitPx * 1.2, b[1], b[0] - r, b[1]); ctx.stroke(); ctx.globalAlpha = 1;
    }
    // orbit columns (dashed) and the trigrams
    orbs.forEach(([a], i) => {
      const c = sx([i * 1.15, 0.5]);
      ctx.strokeStyle = P.dim; ctx.globalAlpha = 0.55; ctx.setLineDash([3, 4]); ctx.lineWidth = lw;
      ctx.beginPath(); ctx.ellipse(c[0], c[1], unitPx * 0.5, unitPy * 0.5, 0, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; void a;
    });
    geo.desc = [];
    for (let x = 0; x < 8; x++) {
      const p = sx(posL[x]), kept = D.c(Jn(x, 3)) !== D.c(x), hot = S.pick === x;
      plate(ctx, p[0], p[1], x, 3, hot ? P.amber : kept ? P.cyan : P.magenta, { r, glow: hot ? 10 : 0, width: (hot ? 3 : 2.2) * lw });
      geo.desc.push({ x, px: p[0], py: p[1] });
    }
    for (let y = 0; y < 4; y++) {
      const p = sx(posR[y]), fixed = D.T[y] === y;
      if (fixed) { ctx.strokeStyle = P.magenta; ctx.globalAlpha = 0.5 + 0.4 * Math.sin(Math.PI * e); ctx.lineWidth = 1.5 * lw; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.arc(p[0], p[1], r + 7, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; }
      plate(ctx, p[0], p[1], y, 2, fixed ? P.magenta : P.cyan, { r, width: 2.2 * lw });
    }
    if (!TRV.thumbMode) {
      const top = g.Y(1.1) - r - 18;
      st.tag('dl', [sx([1.725, 0])[0], top], L('八卦 𝔽₂³ 与 J', 'trigrams 𝔽₂³ and J'), 'ink', { screen: true });
      st.tag('dr', [sx(ctr)[0], top], tb(L('四象 𝔽₂² 与 T̄', 'four images 𝔽₂² and T̄')), 'ink', { screen: true });
      for (let y = 0; y < 4; y++) { const p = sx(RIGHT(y)); st.tag(`y${y}`, [p[0] + (bit(y, 0) ? r + 22 : -r - 22), p[1]], word(y, 2), 'num', { screen: true }); }
    }
    st.end();
    return D;
  }

  function drawStage() {
    geo = {};
    const bx = stageBox();
    if (S.scene === 'atom') drawAtom(bx, clock.t);
    else if (S.scene === 'orbit') drawOrbit(bx, clock.t);
    else drawDescent(bx, clock.t);
  }

  /* ---------- the strip: one small plot per scene ---------- */
  function drawStrip() {
    const cv = $('plot');
    if (S.scene === 'atom') {
      const A = atomInfo(clock.t), g = kit.plot(cv, { x: [1.4, 5.6], y: [0, 4.6], pad: [34, 12, 10, 22] });
      g.axes({ yTicks: [0, 1, 2, 3, 4], xTicks: [[2, '|Ω| = 2'], [3, '3'], [4, '4'], [5, '5']] });
      g.hline(1, P.cyan, { dash: [4, 3], alpha: 0.8 });
      for (let k = 2; k <= 5; k++) g.rect(k - 0.28, 0, k + 0.28, k - 1, k === 2 ? P.cyan : P.warn, { alpha: 0.35, stroke: k === A.k ? P.amber : null, width: 2 });
      g.text(2.5, 1, L('恰好一个点', 'exactly one point'), P.cyan, { align: 'center', base: 'bottom', dy: -3, size: 10.5 });
      $('stripTitle').innerHTML = L('非我有几个点：|Ω ∖ {t}| = |Ω| − 1', 'How many points are not t: |Ω ∖ {t}| = |Ω| − 1');
      $('stripMeta').textContent = `${A.k} − 1 = ${A.k - 1}`;
      return;
    }
    const g = kit.plot(cv, { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    if (S.scene === 'orbit') {
      const n = S.n, orbs = orbitsOf(n), rows = [];
      const ob = OBS[S.obs];
      if (ob && ob.parts) for (const k of ob.parts) rows.push({ name: OBS[k].name, f: OBS[k].f });
      rows.push({ name: ob ? ob.name : 'S', f: (x) => has(S.mask, x), main: true });
      const left = 118, right = 84, headH = 32, rh = Math.min(28, (H - headH - 6) / rows.length), colW = (W - left - right) / orbs.length, off = clamp(colW * 0.2, 13, 24);
      orbs.forEach(([a, b], i) => {
        const cx = left + colW * (i + 0.5);
        glyph(ctx, cx - off, headH / 2 + 2, bitsOf(a, n), 18, P.dim); glyph(ctx, cx + off, headH / 2 + 2, bitsOf(b, n), 18, P.dim);
        text(ctx, '↔', cx, headH / 2 + 2, P.faint, { size: 11 });
      });
      rows.forEach((row, r) => {
        const cy = headH + rh * (r + 0.5) + 2;
        text(ctx, row.name, left - 10, cy, row.main ? P.ink : P.dim, { align: 'right', size: 11.5 });
        let flips = 0, keeps = 0;
        orbs.forEach(([a, b], i) => {
          const cx = left + colW * (i + 0.5), va = row.f(a) ? 1 : 0, vb = row.f(b) ? 1 : 0, sq = Math.min(18, rh - 6);
          for (const [v, ox] of [[va, -off], [vb, off]]) {
            ctx.fillStyle = TRV.alpha(v ? P.cyan : P.magenta, row.main ? 0.85 : 0.5); ctx.fillRect(cx + ox - sq / 2, cy - sq / 2, sq, sq);
            text(ctx, String(v), cx + ox, cy + 0.5, P.stage, { size: 10, weight: 600 });
          }
          text(ctx, va !== vb ? '≠' : '=', cx, cy, va !== vb ? P.ink : P.faint, { size: 12 });
          if (va !== vb) flips++; else keeps++;
        });
        const kind = keeps === 0 ? L('翻转', 'flips') : flips === 0 ? L('不变', 'invariant') : L('都不是', 'neither');
        text(ctx, kind, W - right + 8, cy, keeps === 0 ? P.cyan : flips === 0 ? P.ink : P.warn, { align: 'left', size: 11, face: 'body' });
      });
      $('stripTitle').innerHTML = L('每条轨道 {x, J x} 上：J 前后的值', 'On every orbit {x, J x}: the value before and after J');
      $('stripMeta').textContent = `${orbs.length} ${L('条轨道', orbs.length === 1 ? 'orbit' : 'orbits')}`;
      return;
    }
    const orbs = orbitsOf(3), left = 92, right = 96, headH = 30, rh = Math.min(30, (H - headH - 6) / 2), colW = (W - left - right) / orbs.length;
    orbs.forEach(([a, b], i) => {
      const cx = left + colW * (i + 0.5);
      glyph(ctx, cx - 16, headH / 2 + 2, bitsOf(a, 3), 15, P.dim); glyph(ctx, cx + 16, headH / 2 + 2, bitsOf(b, 3), 15, P.dim);
      text(ctx, '↔', cx, headH / 2 + 2, P.faint, { size: 11 });
    });
    [1, 2].forEach((rd, r) => {
      const D = descend(rd), cy = headH + rh * (r + 0.5) + 2, cur = rd === S.read;
      if (cur) { ctx.fillStyle = P.amber; ctx.fillRect(4, cy - rh / 2 + 4, 3, rh - 8); }
      text(ctx, rd === 1 ? 'c₁' : 'c₂', left - 12, cy, cur ? P.ink : P.dim, { align: 'right', size: 12 });
      orbs.forEach(([a, b], i) => {
        const cx = left + colW * (i + 0.5), ya = D.c(a), yb = D.c(b), apart = ya !== yb;
        text(ctx, word(ya, 2), cx - 17, cy, apart ? P.cyan : P.magenta, { size: 11.5, alpha: cur ? 1 : 0.6 });
        text(ctx, word(yb, 2), cx + 17, cy, apart ? P.cyan : P.magenta, { size: 11.5, alpha: cur ? 1 : 0.6 });
        text(ctx, apart ? '≠' : '=', cx, cy, apart ? P.ink : P.faint, { size: 12, alpha: cur ? 1 : 0.6 });
      });
      text(ctx, L(`${D.fixed.length} 个不动点`, `${D.fixed.length} fixed point${D.fixed.length === 1 ? '' : 's'}`), W - right + 8, cy, D.fixed.length ? P.magenta : P.cyan, { align: 'left', size: 11, face: 'body', alpha: cur ? 1 : 0.6 });
    });
    $('stripTitle').innerHTML = L('读数分不分得清每一对 x、J x', 'Does the readout tell each pair x, J x apart');
    $('stripMeta').textContent = 'c(x) · c(J x)';
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  const LEGEND = {
    atom: [['am', '基点 t', 'base point t'], ['cy', '旧论域 Ω<sub>old</sub> = {0, 1}', 'old universe Ω<sub>old</sub> = {0, 1}'], ['mg', '新加入的点', 'new points'], ['wn', 'neg t 的候选不止一个', 'more than one candidate for neg t']],
    orbit: [['cy', '真值集 S（判词为真）', 'truth set S (verdict true)'], ['mg', 'S 之外', 'outside S'], ['dm', '虚线：一条轨道 {x, J x}', 'dashed: an orbit {x, J x}'], ['ik', '小圆点：筹码，带着出发处的颜色', 'small discs: tokens, in the colour they left']],
    descent: [['cy', '分得清的一对', 'a pair told apart'], ['mg', '读成同一个值的一对；不动点', 'a pair read as one value; a fixed point'], ['am', '选中的卦与它的对立面', 'the selected trigram and its opposite']]
  };
  const DIMNAME = { 1: ['两仪', 'Two modes'], 2: ['四象', 'Four images'], 3: ['八卦', 'Trigrams'] };
  const KIND = { flip: ['翻转', 'flips'], inv: ['不变', 'invariant'], none: ['既不翻转也不变', 'neither flips nor is invariant'] };
  const rows = (pairs) => pairs.forEach(([id, zh, en]) => { $(id).innerHTML = tb(L(zh, en)); });
  function drawText() {
    let big, sub, note;
    if (S.scene === 'atom') {
      const A = atomInfo(clock.t);
      big = L(`两仪 · |Ω| = ${A.k}`, `Two modes · |Ω| = ${A.k}`);
      sub = A.unique ? L(`Ω ∖ {${A.base}} = {${A.comp[0]}}：非我只有一个，neg ${A.base} = ${A.comp[0]}，再走一次回到 ${A.base}`, `Ω ∖ {${A.base}} = {${A.comp[0]}}: a single opposite, neg ${A.base} = ${A.comp[0]}, and going again returns to ${A.base}`)
        : L(`Ω ∖ {${A.base}} = ${setStr(A.comp)}：neg ${A.base} 不能同时是 ${A.comp.join('、')}`, `Ω ∖ {${A.base}} = ${setStr(A.comp)}: neg ${A.base} cannot be ${A.comp.join(' and ')} at once`);
      rows([['roAside', 'Ω ∖ {t}', 'Ω ∖ {t}'], ['roKeyT', `t = ${A.base} 的非我 Ω ∖ {t}`, `What is not t = ${A.base}: Ω ∖ {t}`], ['roAT', '论域 Ω', 'Universe Ω'],
        ['roBT', '旧论域里的否定 Ω<sub>old</sub> ∖ {t}', 'Negation in the old universe Ω<sub>old</sub> ∖ {t}'], ['roCT', '新加入的点 Ω ∖ Ω<sub>old</sub>', 'New points Ω ∖ Ω<sub>old</sub>'], ['roDT', '扩张公式：两者之并', 'Expansion: the union of the two']]);
      $('roKey').innerHTML = `<span class="${A.unique ? 'c-cy' : 'c-wn'}">${setStr(A.comp)}</span>`;
      $('roKeySub').innerHTML = A.unique ? L(' 恰好一个点 <span class="nummark">✓</span>', ' exactly one point <span class="nummark">✓</span>') : L(` ${A.comp.length} 个点：没有单一的 neg t`, ` ${A.comp.length} points: no single neg t`);
      $('roA').textContent = `${setStr(A.omega)} · |Ω| = ${A.k}`;
      $('roB').textContent = setStr(A.oldPart.length ? A.oldPart : ['∅']).replace('{∅}', '∅');
      $('roC').textContent = A.newPart.length ? setStr(A.newPart) : '∅';
      $('roD').innerHTML = A.hyp ? `${A.oldPart.length ? setStr(A.oldPart) : '∅'} ∪ ${A.newPart.length ? setStr(A.newPart) : '∅'} = ${setStr(A.union)} <span class="nummark">${A.holds ? '= Ω ∖ {t} ✓' : '≠ Ω ∖ {t} ✗'}</span>`
        : L(`前提 {t} ⊆ Ω<sub>old</sub> 不成立：并集 ${setStr(A.union)} <span class="nummark">≠ Ω ∖ {t}</span>`, `the hypothesis {t} ⊆ Ω<sub>old</sub> fails: the union ${setStr(A.union)} <span class="nummark">≠ Ω ∖ {t}</span>`);
      note = A.unique ? L('只有两点时，“异于 t 的”就是唯一的一点：它就是 neg t，而 neg 再作用一次回到 t。拖动时间轴加入第三个点。', 'With two points, “different from t” is a single point: that point is neg t, and neg applied again returns to t. Drag the rail to add a third point.')
        : L('多出的点全被“非我”吸收：旧论域里的否定之外，再并上新加入的点。只要有三个不同的点，就没有映射能把每个 {x}ᶜ 都写成单点。', 'The extra points are all absorbed by “not t”: the negation in the old universe, together with the new points. As soon as there are three distinct points, no map can write every {x}ᶜ as a single point.');
      $('pillSize').querySelector('strong').textContent = `|Ω| ${A.k}`;
      $('pillVerdict').querySelector('strong').textContent = A.unique ? 'neg ✓' : L('neg 不唯一', 'neg not unique');
    } else if (S.scene === 'orbit') {
      const n = S.n, V = verdictOf(S.mask, n), m = orbitsOf(n).length, T = TRANS[n], ob = OBS[S.obs], s = clock.t, done = s >= 1 - 1e-6;
      const isT = V.kind === 'flip', symm = n === 3 && T.symmetric.includes(S.mask);
      big = L(`${DIMNAME[n][0]} · P = ${ob ? ob.name : 'S'}`, `${DIMNAME[n][1]} · P = ${ob ? ob.name : 'S'}`);
      sub = !done ? L('J 作用中：每个筹码带着出发处的颜色走向对面的顶点', 'J at work: every token carries the colour it left towards the opposite vertex')
        : V.kind === 'flip' ? L(`J 之后：${2 ** n} 个筹码全都落在相反颜色的环下 → P 翻转，S 是轨道横截`, `after J: all ${2 ** n} tokens sit under a ring of the other colour → P flips, S is an orbit transversal`)
          : V.kind === 'inv' ? L(`J 之后：${2 ** n} 个筹码全都落在同色的环下 → P 不变`, `after J: all ${2 ** n} tokens sit under a ring of their own colour → P is invariant`)
            : L(`J 之后：${V.diff} 个颜色相反，${V.same} 个颜色相同 → P 既不翻转也不变`, `after J: ${V.diff} tokens under the other colour, ${V.same} under their own → P neither flips nor is invariant`);
      rows([['roAside', 'J x = x ⊕ 1…1', 'J x = x ⊕ 1…1'], ['roKeyT', '判词 P 在 J 下', 'The verdict P under J'], ['roAT', '顶点 2ⁿ · 轨道 m', 'Vertices 2ⁿ · orbits m'],
        ['roBT', '轨道横截的个数 2ᵐ', 'Number of orbit transversals 2ᵐ'], ['roCT', 'S 与 J(S)', 'S and J(S)'], ['roDT', n === 3 ? '三爻任意置换下不变？' : '逐条轨道：相同或相反', n === 3 ? 'Unchanged by every permutation of the three lines?' : 'Orbit by orbit: the same or opposite']]);
      $('roKey').innerHTML = `<span class="${isT ? 'c-cy' : V.kind === 'inv' ? '' : 'c-wn'}">${L(KIND[V.kind][0], KIND[V.kind][1])}</span>`;
      $('roKeySub').innerHTML = L(` · J 后 ${V.diff}/${2 ** n} 个顶点与原判词相反`, ` · after J, ${V.diff} of ${2 ** n} vertices disagree with their verdict`);
      $('roA').textContent = `${2 ** n} · ${m}`;
      $('roB').innerHTML = `2<sup>${m}</sup> = ${T.all.length} <span class="nummark">${T.all.length === 2 ** m ? '✓' : '✗'}</span>`;
      let img = 0; for (let x = 0; x <= full(n); x++) if (has(S.mask, x)) img |= 1 << Jn(x, n);
      const disjoint = (img & S.mask) === 0, cover = (img | S.mask) === (1 << (1 << n)) - 1;
      $('roC').innerHTML = disjoint && cover ? L('不交，并为全体 <span class="nummark">✓</span>', 'disjoint, union is everything <span class="nummark">✓</span>') : L(`${disjoint ? '不交' : '相交'}，${cover ? '并为全体' : '并不是全体'}`, `${disjoint ? 'disjoint' : 'overlapping'}, ${cover ? 'union is everything' : 'union is not everything'}`);
      $('roD').innerHTML = n === 3 ? (symm ? L(`是 · 这样的横截共 ${T.symmetric.length} 个`, `yes · there are ${T.symmetric.length} such transversals`) : L(`否 · 这样的横截共 ${T.symmetric.length} 个`, `no · there are ${T.symmetric.length} such transversals`))
        : orbitsOf(n).map(([a, b]) => (has(S.mask, a) === has(S.mask, b) ? L('同', 'same') : L('反', 'opp.'))).join(' · ');
      note = isT ? L(`在每条轨道里恰好选了一端：S 与 J(S) 把全体分成不交的两半。${m} 条轨道各选一端，共 ${2 ** m} 种选法。`, `Exactly one end of every orbit is chosen: S and J(S) split the whole space into two disjoint halves. One end from each of ${m} orbits: ${2 ** m} choices in all.`)
        : V.kind === 'inv' ? L('每条轨道两端的值相同：J 换了位置，判词却不变。两个翻转判词的异或就是这样。', 'Both ends of every orbit have the same value: J moves the states but the verdict stays. The XOR of two flipping verdicts behaves like this.')
          : L('有的轨道两端相同，有的相反：这个判词既不翻转也不变。点顶点改一改，让每条轨道恰好选一端。', 'Some orbits have equal ends, some opposite ones: this verdict neither flips nor is invariant. Click vertices to make every orbit choose exactly one end.');
      $('pillSize').querySelector('strong').textContent = `2ⁿ ${2 ** n}`;
      $('pillVerdict').querySelector('strong').textContent = L(KIND[V.kind][0], KIND[V.kind][1]);
    } else {
      const D = descend(S.read), nf = D.fixed.length;
      big = L(`下沉 · ${S.read === 1 ? 'c₁ = (x₁, x₂)' : 'c₂ = (x₁ ⊕ x₂, x₂ ⊕ x₃)'}`, `Descent · ${S.read === 1 ? 'c₁ = (x₁, x₂)' : 'c₂ = (x₁ ⊕ x₂, x₂ ⊕ x₃)'}`);
      sub = nf === 0 ? L('c 分得清每一对 x、J x → T̄ 把四象两两对调，没有不动点', 'c tells every pair x, J x apart → T̄ swaps the four images in pairs, with no fixed point')
        : L(`c 把每一对读成同一个值 → T̄ 是恒等，${nf} 个点全是不动点`, `c reads both ends of every pair as one value → T̄ is the identity, and all ${nf} points are fixed`);
      rows([['roAside', 'T̄ ∘ c = c ∘ J', 'T̄ ∘ c = c ∘ J'], ['roKeyT', 'T̄ 的不动点', 'Fixed points of T̄'], ['roAT', 'c 分得清的对 x、J x', 'Pairs x, J x that c tells apart'],
        ['roBT', '下沉的 T̄', 'The descended T̄'], ['roCT', 'T̄ ∘ T̄ = 恒等', 'T̄ ∘ T̄ = identity'], ['roDT', 'T̄ ∘ c = c ∘ J（8 个卦逐一核对）', 'T̄ ∘ c = c ∘ J (checked on all 8 trigrams)']]);
      $('roKey').innerHTML = `<span class="${nf ? 'c-mg' : 'c-cy'}">${nf}</span>`;
      $('roKeySub').textContent = nf ? ` {${D.fixed.map((y) => word(y, 2)).join(', ')}}` : L(' 没有', ' none');
      $('roA').textContent = `${D.apart / 2} / 4`;
      $('roB').textContent = nf === 4 ? L('恒等 y ↦ y', 'identity y ↦ y') : [0, 1, 2, 3].filter((y) => y < D.T[y]).map((y) => `${word(y, 2)} ↔ ${word(D.T[y], 2)}`).join(' · ');
      $('roC').innerHTML = D.involutive ? '<span class="nummark">✓</span>' : '✗';
      $('roD').innerHTML = `${D.commute}/8 <span class="nummark">${D.commute === 8 ? '✓' : '✗'}</span>`;
      note = nf === 0 ? L('c₁ 读下两爻：J 把每一爻都换了，读数也跟着全换，所以下沉的 T̄ 也是无不动点的对合。', 'c₁ reads the two lower lines: J changes every line, so the reading changes completely too, and the descended T̄ is again an involution with no fixed point.')
        : L('c₂ 只读相邻两爻是否相异：J 同时翻转两爻，异同不变，所以每一对的两端读数相同，T̄ 只能停在原地。点一个卦看它与对面的卦落在哪里。', 'c₂ only reads whether neighbouring lines differ: J flips both lines at once and the difference stays, so both ends of every pair read the same and T̄ can only stay put. Click a trigram to see where it and its opposite land.');
      $('pillSize').querySelector('strong').textContent = '8 → 4';
      $('pillVerdict').querySelector('strong').textContent = L(`${nf} 个不动点`, `${nf} fixed`);
    }
    $('hudBig').textContent = big; $('hudSub').innerHTML = tb(sub); $('roNote').innerHTML = tb(note);
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    for (const b of $('baseChips').querySelectorAll('[data-base]')) b.disabled = Number(b.dataset.base) >= kOf(clock.t);
    const shown = String(atomInfo(clock.t).base); if (baseChips.value !== shown) baseChips.set(shown, true);
    for (const b of $('obsChips').querySelectorAll('[data-obs]')) b.disabled = OBS[b.dataset.obs].need > S.n;
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawStrip(); }, [$('stage'), $('plot')]);
  camOpts.canvas = $('cv'); camOpts.onChange = () => paint();
  camOpts.onPick = (ev, s3) => pickAt(ev, s3);
  const st = kit.stage3($('stage'), camOpts);

  /* ---------- the rail and the scenes ---------- */
  const SC = { atom: { max: 3, rate: 0.7, step: 1 }, orbit: { max: 1, rate: 0.42, step: 1 }, descent: { max: 1, rate: 0.42, step: 1 } };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 3, rate: 0.7, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and the page state, never the clock)
    format: (t) => (S.scene === 'atom' ? `|Ω| = ${kOf(t)} <small>/ ${MAXPTS}</small>` : `${L('J 作用', 'J')} ${Math.round(t * 100)}% <small>/ 100%</small>`),
    onChange: () => paint()
  });
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    $('stage').classList.toggle('still', sc !== 'orbit');
    const c = SC[sc];
    clock.pause(); clock.rate = c.rate; clock.step = c.step; clock.setMax(c.max, true); clock.set(t == null ? 0 : t);
    if (sc === 'orbit') st.view(S.n === 3 ? [-0.52, 0.36] : [0, 0], booting || TRV.still ? 0 : 500);
  }
  function setDim(n) {
    S.n = n; dimChips.set(String(n), true);
    if (OBS[S.obs] && OBS[S.obs].need > n) S.obs = 'x1';
    S.mask = OBS[S.obs] ? maskOf(OBS[S.obs].f, n) : S.mask & ((1 << (1 << n)) - 1);
    obsChips.set(OBS[S.obs] ? S.obs : null, true);
    if (S.scene === 'orbit') st.view(n === 3 ? [-0.52, 0.36] : [0, 0], booting || TRV.still ? 0 : 500);
  }
  function setObs(id) { S.obs = id; S.mask = maskOf(OBS[id].f, S.n); obsChips.set(id, true); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); paint(); });
  const dimChips = kit.chips($('dimChips'), 'dim', (v) => { leave(); setDim(Number(v)); clock.pause(); clock.set(0); paint(); });
  const obsChips = kit.chips($('obsChips'), 'obs', (v) => { leave(); setObs(v); clock.pause(); clock.set(0); paint(); });
  const readChips = kit.chips($('readChips'), 'read', (v) => { leave(); S.read = Number(v); clock.pause(); clock.set(0); paint(); });
  const baseChips = kit.chips($('baseChips'), 'base', (v) => { leave(); S.base = Number(v); paint(); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('atom'); paint(); }, 2: () => { leave(); setScene('orbit'); paint(); }, 3: () => { leave(); setScene('descent'); paint(); } });

  /** Pointer on the stage: a point of the universe, a vertex (toggle it in S) or a trigram. Returning false lets the
      orbit scene turn the camera; the flat scenes always keep the pointer. */
  function pickAt(ev, s3) {
    const b = $('cv').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    if (S.scene === 'atom') {
      const hit = (geo.atom || []).find((p) => Math.hypot(p.x - x, p.y - y) <= 22);
      if (hit) { leave(); S.base = hit.j; baseChips.set(String(hit.j), true); paint(); }
      return true;
    }
    if (S.scene === 'orbit') {
      let best = null, bd = 22;
      for (const p of geo.orbit || []) { const d = s3.near(ev, p.v); if (d < bd) { bd = d; best = p; } }
      if (!best) return false;
      leave(); S.mask ^= 1 << best.x; S.obs = null; obsChips.set(null, true);
      for (const [k, o] of Object.entries(OBS)) if (o.need <= S.n && maskOf(o.f, S.n) === S.mask) { S.obs = k; obsChips.set(k, true); }
      clock.pause(); clock.set(0); paint();
      return true;
    }
    const hit = (geo.desc || []).find((p) => Math.hypot(p.px - x, p.py - y) <= 20);
    S.pick = hit ? (S.pick === hit.x ? null : hit.x) : null; paint();
    return true;
  }

  /* ---------- experiment cards ---------- */
  // a card that plays declares its still: the frame of the cover and of the figure a chapter cites
  const PRESETS = {
    two: { scene: 'atom', base: 0, at: 0 },
    three: { scene: 'atom', base: 0, play: true, still: 1 },
    square: { scene: 'orbit', n: 2, obs: 'x1', play: true, still: 1 },
    xor: { scene: 'orbit', n: 2, obs: 'x12', play: true, still: 1 },
    cube: { scene: 'orbit', n: 3, obs: 'x1', play: true, still: 1 },
    sons: { scene: 'orbit', n: 3, obs: 'x123', play: true, still: 1 },
    keep: { scene: 'descent', read: 1, play: true, still: 1 },
    blur: { scene: 'descent', read: 2, play: true, still: 1 }
  };
  const NOTES = {
    two: ['论域只有 0 与 1：从基点 0 出发只有一支青色箭头，它就是 neg 0 = 1；虚线箭头再走一次回到 0。点 1 当基点，结论对称。', 'The universe is just 0 and 1: from the base point 0 a single cyan arrow leaves, and it is neg 0 = 1; the dashed arrow goes once more and returns to 0. Take 1 as the base point and the picture is symmetric.'],
    three: ['第三个点 2 一加入，Ω ∖ {0} = {1} ∪ {2} 就有两个点：两支红色箭头都要当 neg 0，neg 0 不能同时是 1 和 2。时间轴继续加点，非我只会越来越大。', 'As soon as a third point 2 joins, Ω ∖ {0} = {1} ∪ {2} has two points: both red arrows claim to be neg 0, and neg 0 cannot be 1 and 2 at once. Further along the rail more points join, and “not t” only grows.'],
    square: ['四象两爻：J 把两爻都换了，配成太阴↔太阳、少阳↔少阴两条轨道。判词“初爻为阳”在每条轨道里恰好选一端：J 之后每个筹码都落在相反颜色的环下。', 'The four images, two lines each: J changes both lines and pairs old yin with old yang and young yang with young yin. The verdict “the bottom line is yang” picks exactly one end of each orbit: after J every token sits under a ring of the other colour.'],
    xor: ['x₁ 与 x₂ 都在 J 下翻转，它们的异或 x₁ ⊕ x₂ 却不变：太阴、太阳两爻相同，少阳、少阴两爻相异，J 之后每个筹码都落在同色的环下。条带小图逐条轨道列出三者。', 'x₁ and x₂ both flip under J, yet their XOR x₁ ⊕ x₂ stays: old yin and old yang have equal lines, young yang and young yin unequal ones, and after J every token sits under a ring of its own colour. The strip lists all three orbit by orbit.'],
    cube: ['八卦三爻：J 把立方体的每个顶点送到对顶点，配成 4 条轨道。“初爻为阳”的四卦震、兑、离、乾在每条轨道里各占一端：这是 2⁴ = 16 个横截之一。', 'The trigrams, three lines each: J sends every vertex of the cube to the opposite one, making 4 orbits. The four trigrams with a yang bottom line, Zhèn, Duì, Lí and Qián, take one end of each orbit: one of the 2⁴ = 16 transversals.'],
    sons: ['奇数个阳爻的四卦：乾与震、坎、艮三男。J 改变三条爻，阳爻个数的奇偶跟着翻转，所以它也是横截；它在三爻任意置换下不变。', 'The four trigrams with an odd number of yang lines: Qián and the three sons Zhèn, Kǎn and Gèn. J changes three lines, so the parity of the yang lines flips and this is a transversal too; it is unchanged by any permutation of the three lines.'],
    keep: ['读数 c₁ 只看下两爻。J 把三爻全换，下两爻的读数也全换：每一对 x、J x 读数不同，下沉的 T̄ 把四象两两对调，没有不动点。', 'The readout c₁ looks only at the two lower lines. J changes all three lines, so the reading of the two lower lines changes completely: every pair x, J x reads differently, and the descended T̄ swaps the four images in pairs with no fixed point.'],
    blur: ['读数 c₂ 只看相邻两爻是否相异。J 同时翻转相邻两爻，异同不变：每一对 x、J x 读成同一个值，左边在换位，右边的四个点一动不动，全是不动点。', 'The readout c₂ looks only at whether neighbouring lines differ. J flips both at once, so the difference stays: both ends of every pair read as one value, and while the left side swaps, the four points on the right do not move: all are fixed.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above.
  const FIGURE_NOTES = {
    two: ['两点论域：非我只有一个，neg 0 = 1，再走一次回到 0。', 'Two points: one opposite, neg 0 = 1, and going again returns to 0.'],
    three: ['第三点加入后非我有两个点，neg 0 无从选定。', 'With a third point “not 0” has two points, and neg 0 cannot be chosen.'],
    square: ['“初爻为阳”在两条轨道里各选一端：J 后颜色全部相反。', '“Bottom line yang” picks one end of each orbit: after J every colour is reversed.'],
    xor: ['两个翻转判词的异或 x₁ ⊕ x₂：J 后颜色全部不变。', 'The XOR x₁ ⊕ x₂ of two flipping verdicts: after J every colour stays.'],
    cube: ['八卦的 4 条轨道，“初爻为阳”各选一端。', 'The 4 orbits of the trigrams; “bottom line yang” picks one end of each.'],
    sons: ['乾与三男：奇数个阳爻，J 后颜色全部相反。', 'Qián and the three sons: an odd number of yang lines, every colour reversed after J.'],
    keep: ['c₁ 分得清每一对：T̄ 两两对调，没有不动点。', 'c₁ tells every pair apart: T̄ swaps in pairs, with no fixed point.'],
    blur: ['c₂ 把每一对读成同一值：T̄ 不动，四个不动点。', 'c₂ reads each pair as one value: T̄ stays put, four fixed points.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.base != null) { S.base = p.base; baseChips.set(String(p.base), true); }
    if (p.n) { S.n = p.n; dimChips.set(String(p.n), true); setObs(p.obs); }
    if (p.read) { S.read = p.read; readChips.set(String(p.read), true); }
    S.pick = null;
    setScene(p.scene, p.at || 0);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play) { paint(); return; }
    if (TRV.still || (booting && !TRV.embed)) { clock.set(p.still === 'end' ? clock.max : p.still); paint(); return; }
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  for (const tbl of [NOTES, FIGURE_NOTES]) for (const k of Object.keys(tbl)) tbl[k] = tbl[k].map(tb);
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换判词、点顶点、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, change the verdict, click vertices, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.TAIJI_DEBUG = {
    get state() {
      const base = { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current };
      if (S.scene === 'atom') { const A = atomInfo(clock.t); return { ...base, k: A.k, base: A.base, omega: A.omega, comp: A.comp, oldPart: A.oldPart, newPart: A.newPart, union: A.union, hyp: A.hyp, holds: A.holds }; }
      if (S.scene === 'orbit') {
        const V = verdictOf(S.mask, S.n), T = TRANS[S.n];
        return { ...base, n: S.n, obs: S.obs, mask: S.mask, kind: V.kind, diff: V.diff, same: V.same, orbits: orbitsOf(S.n), transversals: T.all.slice(), symmetric: T.symmetric.slice() };
      }
      const D = descend(S.read);
      return { ...base, read: S.read, T: D.T.slice(), fixed: D.fixed.slice(), involutive: D.involutive, commute: D.commute, surjective: D.surjective, apart: D.apart, pick: S.pick };
    },
    seek: (t) => { clock.pause(); clock.set(t); },
    scene: (sc, t) => { setScene(sc, t); paint(); },
    /** Viewport coordinates for pointer tests: a point of the universe, a vertex of the cube, a trigram of the descent. */
    point: {
      atom: (j) => { const p = (geo.atom || []).find((q) => q.j === j); return p ? at(p.x, p.y) : null; },
      vertex: (x) => { const p = (geo.orbit || []).find((q) => q.x === x); return p ? at(p.q[0], p.q[1]) : null; },
      trigram: (x) => { const p = (geo.desc || []).find((q) => q.x === x); return p ? at(p.px, p.py) : null; }
    }
  };
  /** Cover: the cube of the trigrams with Qián and the three sons, the tokens a third of the way through J. */
  window.TRV_THUMB = () => { clock.pause(); S.n = 3; setObs('x123'); setScene('orbit', 0.32); st.cam.yaw = -0.52; st.cam.pitch = 0.36; paint.now(); };
  cards.pick(cards.initial('square'));   // a chapter may cite another card: ::: {.viz src="taiji-transversal" preset="three"}
  booting = false;
  paint();
})();
