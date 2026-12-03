/* ROLE//ORBIT · 角色轨道
   The rail counts symmetry operations. In the role grid and the shares scene the swaps τ₁₂ and τ₂₃ alternate; the
   six permutations they reach are the vertices of the hexagon on the left (its edges are the two swaps), and after
   six steps the walk is back at the identity. The 3 × 3 grid holds a rule V(i, j) on (actor, recipient); a cell
   breaks at a step when V(σ·x) ≠ V(x). The shares scene holds two allocations of responsibility for an event in
   which the three roles take part alike, and the cooperative split of 6.1.4. The votes scene holds all 16 rules
   Bool × Bool → Bool and removes the ones that fail "swap the two votes" (τ) or "negate both votes" (¬).
   Helpers: TRV (theme/viz/shell.js) and TRV.kit (theme/viz/kit.js). Method: skills/book-viz/SKILL.md. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const MAXT = 6, N = 3, NAMES = ['1', '2', '3'];

  /* ---------- permutations of three roles: the alternating walk τ₁₂, τ₂₃, τ₁₂, … ---------- */
  const T12 = [1, 0, 2], T23 = [0, 2, 1], ID = [0, 1, 2];
  const compose = (g, s) => s.map((x) => g[x]);                 // (g ∘ s)(i) = g(s(i))
  const gen = (t) => (t % 2 ? T12 : T23);                         // the swap applied at step t ≥ 1
  const WALK = [ID]; for (let t = 1; t <= MAXT; t++) WALK.push(compose(gen(t), WALK[t - 1]));
  const key = (p) => p.join('');
  function cycles(p) {
    const seen = [], out = [];
    for (let i = 0; i < N; i++) {
      if (seen[i] || p[i] === i) continue;
      const c = []; let j = i; while (!seen[j]) { seen[j] = true; c.push(NAMES[j]); j = p[j]; }
      out.push(`(${c.join(' ')})`);
    }
    return out.length ? out.join('') : 'id';
  }
  const reached = (t) => new Set(WALK.slice(0, t + 1).map(key)).size;

  /* ---------- the role grid ---------- */
  const RULES = {
    rec: { name: ['互惠规则', 'reciprocity rule'], V: (i, j) => i !== j },
    ego: { name: ['特权规则', 'privilege rule'], V: (i) => i === 0 }
  };
  const CELLS = []; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) CELLS.push([i, j]);
  const act = (s, [i, j]) => [s[i], s[j]];
  const cellText = ([i, j]) => `(${NAMES[i]}, ${NAMES[j]})`;
  function breaksAt(rule, t) { const s = WALK[t], V = RULES[rule].V; return CELLS.filter((x) => V(...act(s, x)) !== V(...x)); }
  function orbitOf(x) { const seen = new Map(); for (const s of WALK) { const y = act(s, x); seen.set(y.join(), y); } return [...seen.values()]; }
  /** The orbits of the nine cells under the permutations the walk reaches: diagonal orbit first. */
  const ORBITS = (() => { const left = CELLS.slice(), out = []; while (left.length) { const o = orbitOf(left[0]); out.push(o); for (const y of o) left.splice(left.findIndex((z) => z.join() === y.join()), 1); } return out.sort((a, b) => a.length - b.length); })();
  const orbitSizes = () => ORBITS.map((o) => o.length);

  /* ---------- shares: a completely symmetric event and the two-person split of 6.1.4 ---------- */
  const ALLOC = { biased: [1 / 2, 1 / 3, 1 / 6], uniform: [1 / 3, 1 / 3, 1 / 3] };
  const mismatches = (w, t) => [0, 1, 2].filter((i) => Math.abs(w[WALK[t][i]] - w[i]) > 1e-12);
  const D1 = 0.2, D2 = 0.4, SURPLUS = 1 - D1 - D2, X1 = D1 + SURPLUS / 2, X2 = D2 + SURPLUS / 2, AVG = (X1 + (1 - X1)) / 2;

  /* ---------- votes: all rules Bool × Bool → Bool; profiles TT, TF, FT, FF ---------- */
  const PROF = ['TT', 'TF', 'FT', 'FF'], SWAP = [0, 2, 1, 3], NEG = [3, 2, 1, 0];
  const out = (r, k) => (r >> (3 - k)) & 1;
  const anonymous = (r) => PROF.every((_, k) => out(r, SWAP[k]) === out(r, k));
  const neutral = (r) => PROF.every((_, k) => out(r, NEG[k]) === 1 - out(r, k));
  const vop = (t) => (t % 2 ? 'swap' : 'neg');                    // the operation applied at step t ≥ 1
  /** The step at which rule r first fails the operation applied, or null if it survives all six. */
  const killedAt = (r) => { for (let t = 1; t <= MAXT; t++) if (!(vop(t) === 'swap' ? anonymous(r) : neutral(r))) return t; return null; };
  const KILL = Array.from({ length: 16 }, (_, r) => killedAt(r));
  const alive = (t) => KILL.map((k, r) => (k == null || k > t ? r : -1)).filter((r) => r >= 0);
  const RNAME = { 0: ['恒假', 'const F'], 15: ['恒真', 'const T'], 12: ['b₁', 'b₁'], 10: ['b₂', 'b₂'], 3: ['¬b₁', '¬b₁'], 5: ['¬b₂', '¬b₂'],
    8: ['与', 'AND'], 14: ['或', 'OR'], 6: ['异或', 'XOR'], 9: ['同或', 'XNOR'], 7: ['与非', 'NAND'], 1: ['或非', 'NOR'] };
  const rname = (r) => (RNAME[r] ? L(...RNAME[r]) : PROF.map((_, k) => (out(r, k) ? 'T' : 'F')).join(''));

  /* ---------- state ---------- */
  const S = { scene: 'roles', rule: 'rec', sel: [0, 1], vsel: 8 };
  const step = () => clamp(Math.floor(clock.t + 1e-9), 0, MAXT);
  const ease = (u) => u * u * (3 - 2 * u);

  /* ---------- canvas helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    let size = o.size || 11; const font = () => `${o.weight ? o.weight + ' ' : ''}${size}px ${face(o.face)}`;
    ctx.font = font(); if (o.max) while (size > 7 && ctx.measureText(str).width > o.max) { size -= 0.5; ctx.font = font(); }
    ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  function rrect(ctx, x, y, w, h, r) {
    ctx.beginPath(); if (!(w > 0 && h > 0)) return;
    r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const genColor = (t) => (t % 2 ? P.cyan : P.magenta);

  /* ---------- the hexagon of S₃ ---------- */
  function drawHexagon(ctx, b, words) {
    const r = step(), f = clock.t - r, cx = b.x + b.w / 2, cy = b.y + b.h / 2 + (words ? 6 : 0);
    const R = Math.min(b.w, b.h) * (words ? 0.36 : 0.38), rn = clamp(R * 0.24, 10, words ? 22 : 34), fs = clamp(rn * 0.56, 9, 12.5);
    const pos = (k) => { const a = -Math.PI / 2 + (k % 6) * Math.PI / 3; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
    for (let k = 0; k < 6; k++) {
      const [x0, y0] = pos(k), [x1, y1] = pos(k + 1), done = k < r, col = genColor(k + 1);
      ctx.strokeStyle = done ? col : TRV.alpha(col, 0.3); ctx.lineWidth = done ? 2.6 : 1.4; if (!done) ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
      if (words && R >= 80) {
        const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, nx = mx - cx, ny = my - cy, nl = Math.hypot(nx, ny) || 1;
        text(ctx, k % 2 ? 'τ₂₃' : 'τ₁₂', mx + (nx / nl) * 15, my + (ny / nl) * 15, done ? col : TRV.alpha(col, 0.6), { align: 'center', size: 11 });
      }
    }
    for (let k = 0; k < 6; k++) {
      const [x, y] = pos(k), visited = k <= r, now = k === r % 6, lab = cycles(WALK[k]);
      ctx.font = `600 ${fs}px ${TRV.fonts.data}`;
      const hw = words ? Math.max(rn, ctx.measureText(lab).width / 2 + 9) : rn;
      rrect(ctx, x - hw, y - rn, 2 * hw, 2 * rn, rn); ctx.fillStyle = P.stage; ctx.fill(); ctx.fillStyle = visited ? TRV.alpha(P.violet, 0.28) : P.stage; ctx.fill();
      ctx.strokeStyle = visited ? P.violet : TRV.alpha(P.ink, 0.35); ctx.lineWidth = 1.6; ctx.stroke();
      if (now) { rrect(ctx, x - hw - 5, y - rn - 5, 2 * hw + 10, 2 * rn + 10, rn + 5); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4; ctx.stroke(); }
      if (words) text(ctx, lab, x, y + 0.5, visited ? P.ink : P.dim, { align: 'center', size: fs, weight: 600 });
    }
    if (f > 0.02 && r < MAXT) {   // the walker on its way along the next edge
      const [x0, y0] = pos(r), [x1, y1] = pos(r + 1), u = ease(clamp(f, 0, 1));
      ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 5, 0, Math.PI * 2); ctx.fillStyle = P.amber; ctx.fill();
    }
    if (words) text(ctx, 'S₃', cx, cy, P.dim, { align: 'center', size: 13, weight: 600 });
  }

  /* ---------- the role grid ---------- */
  let geo = { cells: [], rules: [] };
  function drawGrid(ctx, b, words) {
    const r = step(), V = RULES[S.rule].V, s = WALK[r], broken = breaksAt(S.rule, r);
    const lab = words ? 26 : 4, head = words ? 40 : 4;
    const cs = Math.min((b.w - lab - 8) / N, (b.h - head - 6) / N), gx = b.x + lab + Math.max(0, (b.w - lab - N * cs) / 2), gy = b.y + head + Math.max(0, (b.h - head - N * cs) / 2);
    const cxy = ([i, j]) => [gx + (j + 0.5) * cs, gy + (i + 0.5) * cs], dot = ([i, j]) => [gx + (j + 0.5) * cs + cs * 0.27, gy + (i + 0.5) * cs + cs * 0.27];
    geo.cells = CELLS.map(([i, j]) => ({ i, j, x0: gx + j * cs, y0: gy + i * cs, x1: gx + (j + 1) * cs, y1: gy + (i + 1) * cs }));
    if (words) {
      for (let j = 0; j < N; j++) text(ctx, NAMES[j], gx + (j + 0.5) * cs, gy - 10, P.dim, { align: 'center', size: 11.5 });
      for (let i = 0; i < N; i++) text(ctx, NAMES[i], gx - 10, gy + (i + 0.5) * cs, P.dim, { align: 'center', size: 11.5 });
      text(ctx, L('行：施动者 i　列：受动者 j', 'rows: actor i   columns: recipient j'), gx - lab, gy - 28, P.dim, { size: 11, face: 'body', max: b.w });
    }
    for (const x of CELLS) {
      const [i, j] = x, x0 = gx + j * cs + 4, y0 = gy + i * cs + 4, w = cs - 8, v = V(i, j), diag = i === j;
      rrect(ctx, x0, y0, w, w, 8);
      ctx.fillStyle = v ? TRV.alpha(P.cyan, 0.22) : TRV.alpha(P.ink, 0.05); ctx.fill();
      ctx.strokeStyle = diag ? P.violet : TRV.alpha(P.ink, 0.22); ctx.lineWidth = diag ? 2 : 1.2; ctx.stroke();
      if (broken.some((y) => y[0] === i && y[1] === j)) {
        rrect(ctx, x0 + 3, y0 + 3, w - 6, w - 6, 6); ctx.strokeStyle = P.warn; ctx.lineWidth = 2.2; ctx.setLineDash([5, 3]); ctx.stroke(); ctx.setLineDash([]);
        if (words) text(ctx, '≠', x0 + w - 8, y0 + 10, P.warn, { align: 'right', size: Math.min(13, w * 0.2), weight: 600 });
      }
      if (words) text(ctx, v ? 'T' : 'F', x0 + w / 2, y0 + w / 2 + 0.5, v ? P.cyan : P.dim, { align: 'center', size: clamp(w * 0.3, 11, 22), weight: 600 });
    }
    // the selected cell: its trail σ₀·x, σ₁·x, …, σₜ·x
    if (S.sel) {
      const trail = WALK.slice(0, r + 1).map((p) => act(p, S.sel));
      ctx.strokeStyle = TRV.alpha(P.amber, 0.8); ctx.lineWidth = 1.8; ctx.setLineDash([3, 4]); ctx.beginPath();
      trail.forEach((y, k) => { const [px, py] = dot(y); if (k) ctx.lineTo(px, py); else ctx.moveTo(px, py); }); ctx.stroke(); ctx.setLineDash([]);
      const seen = new Set();
      for (const y of trail) { if (seen.has(y.join())) continue; seen.add(y.join()); const [px, py] = dot(y); ctx.beginPath(); ctx.arc(px, py, 4, 0, Math.PI * 2); ctx.fillStyle = P.amber; ctx.fill(); }
      const [sx, sy] = cxy(act(s, S.sel));
      rrect(ctx, sx - cs / 2 + 1, sy - cs / 2 + 1, cs - 2, cs - 2, 10); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.6; ctx.stroke();
    }
  }

  /* ---------- shares ---------- */
  function drawShares(ctx, b, words) {
    const r = step(), s = WALK[r], sf = S.focus === 'surplus', topH = b.h * (sf ? 0.44 : 0.58), groups = [['biased', L('偏置分配', 'biased allocation')], ['uniform', L('均匀分配', 'uniform allocation')]];
    const gw = (b.w - 16) / 2, bh = topH - (words ? 62 : 10), base = b.y + topH - (words ? 22 : 4), scale = bh / 0.55;
    groups.forEach(([id, name], gi) => {
      const w = ALLOC[id], x0 = b.x + gi * (gw + 16), bad = mismatches(w, r), ever = [...Array(r + 1).keys()].some((t) => mismatches(w, t).length);
      const bw = Math.min(46, gw / 4.2), gap = (gw - 3 * bw) / 4;
      if (words) {
        text(ctx, name, x0 + 6, b.y + 10, P.ink, { size: 12.5, weight: 600, face: 'body', max: gw - 12 });
        text(ctx, ever ? L('已破缺', 'broken') : L(`${r} 步未破缺`, `intact for ${r} step${r === 1 ? '' : 's'}`), x0 + 6, b.y + 27, ever ? P.warn : P.violet, { size: 11.5, face: 'body', max: gw - 12 });
      }
      for (let i = 0; i < 3; i++) {
        const bx = x0 + gap + i * (bw + gap), hv = w[i] * scale, ht = w[s[i]] * scale, wrong = bad.includes(i);
        rrect(ctx, bx, base - hv, bw, hv, 4); ctx.fillStyle = TRV.alpha(i === 0 ? P.cyan : i === 1 ? P.magenta : P.ink, 0.35); ctx.fill();
        rrect(ctx, bx - 3, base - ht, bw + 6, ht, 5); ctx.strokeStyle = wrong ? P.warn : P.violet; ctx.lineWidth = 2; if (wrong) ctx.setLineDash([5, 3]); ctx.stroke(); ctx.setLineDash([]);
        if (words) {
          text(ctx, NAMES[i], bx + bw / 2, base + 11, P.dim, { align: 'center', size: 11 });
          text(ctx, fracText(w[i]), bx + bw / 2, base - Math.max(hv, ht) - 9, wrong ? P.warn : P.ink, { align: 'center', size: 11 });
        }
      }
    });
    if (words) text(ctx, L('实心：w(i)　虚框：置换后的份额 w(σ(i))', 'fill: w(i)   outline: the share after the permutation, w(σ(i))'), b.x + b.w / 2, base + 27, P.dim, { align: 'center', size: 11.5, face: 'body', max: b.w - 8 });
    if (sf) { ctx.fillStyle = TRV.alpha(P.stage, 0.66); ctx.fillRect(b.x - 6, b.y - 4, b.w + 12, topH + 8); }
    // the two-person split of 6.1.4: baselines, the surplus above them split evenly, x₁ and x₂ = 1 − x₁
    const sz = Math.min(sf ? 13 : 11.5, b.w / 34), y = b.y + topH + (words ? 30 + 2 * sz : 12), h = clamp((b.h - topH) * 0.22, 14, sf ? 46 : 32);
    const x0 = b.x + (words ? 10 : 4), W = b.w - (words ? 20 : 8), X = (v) => x0 + v * W;
    const seg = (a, c, col, al) => { rrect(ctx, X(a) + 1, y, X(c) - X(a) - 2, h, 3); ctx.fillStyle = TRV.alpha(col, al); ctx.fill(); };
    seg(0, D1, P.cyan, 0.5); seg(D1, X1, P.violet, 0.42); seg(X1, 1 - D2, P.violet, 0.42); seg(1 - D2, 1, P.magenta, 0.5);
    ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(X1), y - 4); ctx.lineTo(X(X1), y + h + 4); ctx.stroke();
    const bracket = (a, c, col, label) => {
      const by = y - 8; ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(X(a) + 2, by + 4); ctx.lineTo(X(a) + 2, by); ctx.lineTo(X(c) - 2, by); ctx.lineTo(X(c) - 2, by + 4); ctx.stroke();
      if (words) text(ctx, label, (X(a) + X(c)) / 2, by - sz * 0.8, col, { align: 'center', size: sz + 0.5, weight: 600 });
    };
    bracket(0, X1, P.cyan, `x₁ = ${fix2(X1)}`); bracket(X1, 1, P.magenta, `x₂ = ${fix2(X2)}`);
    const ty = y + h + 6; ctx.fillStyle = P.dim; ctx.beginPath(); ctx.moveTo(X(AVG), ty); ctx.lineTo(X(AVG) - 5, ty + 7); ctx.lineTo(X(AVG) + 5, ty + 7); ctx.closePath(); ctx.fill();
    if (words) {
      text(ctx, `d₁ = ${D1}`, X(D1 / 2), y + h / 2, P.ink, { align: 'center', size: sz });
      text(ctx, `+${fix2(SURPLUS / 2)}`, X((D1 + X1) / 2), y + h / 2, P.ink, { align: 'center', size: sz });
      text(ctx, `+${fix2(SURPLUS / 2)}`, X((X1 + 1 - D2) / 2), y + h / 2, P.ink, { align: 'center', size: sz });
      text(ctx, `d₂ = ${D2}`, X(1 - D2 / 2), y + h / 2, P.ink, { align: 'center', size: sz });
      text(ctx, `(x₁ + (1 − x₁))/2 = ${fix2(AVG)}`, X(AVG), ty + 9 + sz * 0.7, P.dim, { align: 'center', size: sz });
      text(ctx, L('二人合作：基准线之上的剩余平分', 'two-person cooperation: the surplus above the baselines split evenly'), x0, ty + 18 + sz * 2, sf ? P.ink : P.dim, { size: sz + 0.5, face: 'body', max: W });
    }
  }
  const fix2 = (v) => (Math.round(v * 100) / 100).toString();
  const fracText = (v) => { for (let d = 1; d <= 12; d++) { const k = Math.round(v * d); if (Math.abs(v * d - k) < 1e-9) return d === 1 ? String(k) : `${k}/${d}`; } return v.toFixed(2); };

  /* ---------- votes ---------- */
  // the selected rule on the four profiles: τ asks f(TF) = f(FT); ¬ asks f(FF) ≠ f(TT) and f(FT) ≠ f(TF)
  function drawProfiles(ctx, b) {
    const r = step(), v = S.vsel, sz = Math.min(12, b.w / 26);
    text(ctx, L(`选中的规则：${rname(v)}`, `Selected rule: ${rname(v)}`), b.x, b.y + 8, P.ink, { size: sz + 1.5, weight: 600, face: 'body' });
    const top = b.y + 30, hgt = b.h - 30, nr = clamp(Math.min(b.w, hgt) * 0.1, 13, 24);
    ctx.font = `${sz}px ${TRV.fonts.data}`; const lw = ctx.measureText('(T, T)').width + 10;
    const X0 = b.x + nr + lw, X1 = b.x + b.w - nr - lw, Ya = top + hgt * 0.2, Yb = top + hgt * 0.62;
    const at = { 0: [X0, Ya], 3: [X1, Ya], 1: [X0, Yb], 2: [X1, Yb] };
    const tauOn = r >= 1, nuOn = r >= 2, tauOK = out(v, 1) === out(v, 2), nuTop = out(v, 0) !== out(v, 3), nuMid = out(v, 1) !== out(v, 2);
    const edge = (k1, k2, bow, col, on, ok, sym) => {
      const [x1, y1] = at[k1], [x2, y2] = at[k2], mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + bow, c = !on ? TRV.alpha(col, 0.3) : ok ? col : P.warn;
      ctx.strokeStyle = c; ctx.lineWidth = on ? 2.4 : 1.4; if (!on) ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x1 + nr, y1); ctx.quadraticCurveTo(mx, my, x2 - nr, y2); ctx.stroke(); ctx.setLineDash([]);
      const ly = (y1 + 2 * my + y2) / 4 + (bow > 0 ? 13 : -13);
      text(ctx, `${sym}${on && !ok ? ' ✕' : ''}`, mx, ly, c, { align: 'center', size: sz + 1, weight: 600, halo: true, face: 'body', max: x2 - x1 - 2 * nr });
    };
    edge(0, 3, 0, P.magenta, nuOn, nuTop, L('¬：要求不同', '¬: must differ'));
    edge(1, 2, -hgt * 0.16, P.cyan, tauOn, tauOK, L('τ：要求相同', 'τ: must agree'));
    edge(1, 2, hgt * 0.16, P.magenta, nuOn, nuMid, L('¬：要求不同', '¬: must differ'));
    for (let k = 0; k < 4; k++) {
      const [x, y] = at[k], val = out(v, k);
      ctx.beginPath(); ctx.arc(x, y, nr, 0, Math.PI * 2); ctx.fillStyle = P.stage; ctx.fill(); ctx.fillStyle = val ? TRV.alpha(P.cyan, 0.4) : TRV.alpha(P.ink, 0.06); ctx.fill();
      ctx.strokeStyle = k === 1 || k === 2 ? P.violet : TRV.alpha(P.ink, 0.4); ctx.lineWidth = k === 1 || k === 2 ? 2 : 1.4; ctx.stroke();
      text(ctx, val ? 'T' : 'F', x, y + 0.5, val ? P.ink : P.dim, { align: 'center', size: nr * 0.8, weight: 600 });
      text(ctx, `(${PROF[k][0]}, ${PROF[k][1]})`, x + (k === 0 || k === 1 ? -nr - 6 : nr + 6), y, P.dim, { align: k === 0 || k === 1 ? 'right' : 'left', size: sz });
    }
    text(ctx, L('紫圈：分裂票 (T, F)、(F, T)', 'violet rings: the split votes (T, F), (F, T)'), b.x, top + hgt * 0.9, P.dim, { size: sz + 0.5, face: 'body', max: b.w });
  }
  function drawVotes(ctx, b, words) {
    const r = step(), f = clock.t - r, live = new Set(alive(r)), wide = b.w >= 560;
    const lp = wide ? { x: b.x, y: b.y, w: Math.min(300, b.w * 0.4), h: b.h - 34 } : { x: b.x, y: b.y, w: b.w, h: b.h * 0.4 };
    const tp = wide ? { x: lp.x + lp.w + 18, y: b.y, w: b.w - lp.w - 18, h: b.h - 34 } : { x: b.x, y: b.y + lp.h + 34, w: b.w, h: b.h - lp.h - 34 };
    if (words) drawProfiles(ctx, lp);
    // the six operations along the rail, as one row of tags
    const oy = wide ? b.y + b.h - 14 : b.y + lp.h + 14, ow = Math.min(96, b.w / 6);
    for (let t = 1; t <= MAXT; t++) {
      const x = b.x + (t - 1) * ow, done = t <= r, killed = KILL.filter((k) => k === t).length, col = vop(t) === 'swap' ? P.cyan : P.magenta;
      if (t === r) { rrect(ctx, x, oy - 11, ow - 6, 22, 6); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(x + 10, oy, 4.5, 0, Math.PI * 2); ctx.fillStyle = done ? col : TRV.alpha(P.ink, 0.2); ctx.fill();
      if (words) text(ctx, `${t} ${vop(t) === 'swap' ? 'τ' : '¬'}${done && killed ? ` −${killed}` : ''}`, x + 19, oy, done ? P.ink : P.dim, { size: Math.min(11.5, ow / 6) });
    }
    // the sixteen rules
    geo.rules = [];
    const cell = Math.min(tp.w / 4, tp.h / 4), ox = tp.x + (tp.w - 4 * cell) / 2, oy0 = tp.y + (tp.h - 4 * cell) / 2;
    for (let rr = 0; rr < 16; rr++) {
      const x0 = ox + (rr & 3) * cell, y0 = oy0 + (rr >> 2) * cell, pad = Math.max(4, cell * 0.06), w = cell - 2 * pad, isLive = live.has(rr), dying = KILL[rr] === r + 1 && f > 0.02 && clock.playing;
      geo.rules[rr] = { x0, y0, x1: x0 + cell, y1: y0 + cell };
      const alpha = isLive ? (dying ? 1 - 0.7 * ease(clamp(f, 0, 1)) : 1) : 0.3;
      rrect(ctx, x0 + pad, y0 + pad, w, w, 6); ctx.fillStyle = TRV.alpha(P.ink, 0.035); ctx.fill(); ctx.strokeStyle = TRV.alpha(P.ink, 0.28 * alpha + 0.05); ctx.lineWidth = 1.2; ctx.stroke();
      const head = words ? clamp(w * 0.22, 12, 18) : 0, q = Math.min((w - 8) / 2, (w - head - 8) / 2), qx = x0 + pad + (w - 2 * q) / 2, qy = y0 + pad + head + 4;
      if (words) text(ctx, rname(rr), x0 + pad + 6, y0 + pad + head / 2 + 2, isLive ? P.ink : P.dim, { size: Math.min(11, head * 0.68), alpha: Math.max(alpha, 0.55), max: w - 12 - (KILL[rr] != null && KILL[rr] <= r ? Math.min(11, head * 0.7) * 2.6 : 0) });
      for (let k = 0; k < 4; k++) {
        const cx = qx + (k === 1 || k === 3 ? q : 0), cy = qy + (k >= 2 ? q : 0), v = out(rr, k);
        ctx.globalAlpha = alpha; rrect(ctx, cx + 1.5, cy + 1.5, q - 3, q - 3, 3); ctx.fillStyle = v ? TRV.alpha(P.cyan, 0.5) : TRV.alpha(P.ink, 0.07); ctx.fill();
        if (k === 1 || k === 2) { ctx.strokeStyle = P.violet; ctx.lineWidth = 1.2; ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (words && q > 15) text(ctx, v ? 'T' : 'F', cx + q / 2, cy + q / 2 + 0.5, v ? P.ink : P.dim, { align: 'center', size: Math.min(11, q * 0.45), alpha });
      }
      if (KILL[rr] != null && KILL[rr] <= r && words) {
        const tag = `✕ ${vop(KILL[rr]) === 'swap' ? 'τ' : '¬'}`;
        text(ctx, tag, x0 + pad + w - 5, y0 + pad + head / 2 + 2, P.warn, { align: 'right', size: Math.min(11, head * 0.7), weight: 600 });
      }
      if (words && rr === S.vsel) { rrect(ctx, x0 + pad - 3, y0 + pad - 3, w + 6, w + 6, 8); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4; ctx.stroke(); }
    }
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    if (TRV.thumbMode) {   // the cover is wordless: the hexagon walked round and the role grid with its two orbits
      const glow = ctx.createRadialGradient(W * 0.3, H * 0.5, 0, W * 0.3, H * 0.5, W * 0.45);
      glow.addColorStop(0, TRV.alpha(P.violet, 0.1)); glow.addColorStop(1, TRV.alpha(P.violet, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawHexagon(ctx, { x: W * 0.04, y: H * 0.08, w: W * 0.44, h: H * 0.84 }, false);
      drawGrid(ctx, { x: W * 0.52, y: H * 0.1, w: W * 0.42, h: H * 0.8 }, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(16, $('legend').offsetHeight + 18);
    const bx = { x: 16, y: top, w: W - 32, h: Math.max(140, H - top - bottom) };
    if (S.scene === 'votes') { drawVotes(ctx, bx, true); return; }
    const right = S.scene === 'roles' ? drawGrid : drawShares;
    if (bx.w >= 520) {
      const hw = Math.min(bx.w * 0.42, bx.h * 1.1);
      drawHexagon(ctx, { x: bx.x, y: bx.y, w: hw, h: bx.h }, true);
      if (S.scene === 'shares' && S.focus === 'surplus') { ctx.fillStyle = TRV.alpha(P.stage, 0.66); ctx.fillRect(bx.x, bx.y, hw, bx.h); }
      right(ctx, { x: bx.x + hw + 12, y: bx.y, w: bx.w - hw - 12, h: bx.h }, true);
    } else {
      const hh = bx.h * 0.42;
      drawHexagon(ctx, { x: bx.x, y: bx.y, w: bx.w, h: hh }, true);
      if (S.scene === 'shares' && S.focus === 'surplus') { ctx.fillStyle = TRV.alpha(P.stage, 0.66); ctx.fillRect(bx.x, bx.y, bx.w, hh); }
      right(ctx, { x: bx.x, y: bx.y + hh + 6, w: bx.w, h: bx.h - hh - 6 }, true);
    }
  }

  /* ---------- the strip ---------- */
  function stepPts(vals) { const pts = []; vals.forEach((v, k) => { pts.push([k, v]); pts.push([Math.min(MAXT, k + 1), v]); }); return pts; }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const xt = [0, 1, 2, 3, 4, 5, 6], ts = [...Array(MAXT + 1).keys()], r = step();
    let g;
    if (S.scene === 'votes') {
      g = kit.plot($('plotA'), { x: [0, MAXT], y: [0, 21], pad: [26, 10, 8, 20] }); g.axes({ yTicks: [0, 8, 16], xTicks: xt });
      g.line(stepPts(ts.map((t) => alive(t).length)), P.violet, { width: 2.2 }); g.vline(clock.t, P.amber, { alpha: 0.75 });
      g.legend([[P.violet, L('存活的规则', 'rules alive')]]);
      $('pAMeta').textContent = `${alive(r).length} / 16`;
      g = kit.plot($('plotB'), { x: [0, MAXT], y: [0, 10], pad: [26, 10, 8, 20] }); g.axes({ yTicks: [0, 4, 8], xTicks: xt });
      g.line(stepPts(ts.map((t) => KILL.filter((k) => k === t).length)), P.warn, { width: 2.2 }); g.vline(clock.t, P.amber, { alpha: 0.75 });
      g.legend([[P.warn, L('这一步淘汰的规则', 'rules removed at this step')]]);
      const gone = KILL.filter((k) => k === r).length; $('pBMeta').textContent = gone ? `−${gone}` : '0';
      return;
    }
    g = kit.plot($('plotA'), { x: [0, MAXT], y: [0, 8.6], pad: [26, 10, 8, 20] }); g.axes({ yTicks: [0, 3, 6], xTicks: xt });
    g.hline(6, P.faint, { dash: [2, 3] });
    g.line(stepPts(ts.map(reached)), P.violet, { width: 2.2 }); g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend([[P.violet, L('走到的置换', 'permutations reached')], [P.faint, '|S₃| = 6', 'dash']]);
    $('pAMeta').textContent = `${reached(r)} / 6`;
    const pairs = S.scene === 'roles' ? [['rec', P.violet], ['ego', P.warn]] : [['uniform', P.violet], ['biased', P.warn]];
    const series = (id) => ts.map((t) => (S.scene === 'roles' ? breaksAt(id, t).length : mismatches(ALLOC[id], t).length));
    g = kit.plot($('plotB'), { x: [0, MAXT], y: [0, S.scene === 'roles' ? 11 : 4.4], pad: [26, 10, 8, 20] }); g.axes({ yTicks: S.scene === 'roles' ? [0, 3, 6, 9] : [0, 1, 2, 3], xTicks: xt });
    for (const [id, col] of pairs) g.line(stepPts(series(id)), col, { width: 2, dash: id === 'rec' || id === 'uniform' ? null : [5, 3] });
    g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend(S.scene === 'roles' ? [[P.violet, L('互惠规则', 'reciprocity rule')], [P.warn, L('特权规则', 'privilege rule'), 'dash']] : [[P.violet, L('均匀分配', 'uniform allocation')], [P.warn, L('偏置分配', 'biased allocation'), 'dash']]);
    $('pBMeta').textContent = S.scene === 'roles' ? `${breaksAt(S.rule, r).length} / 9` : `${mismatches(ALLOC.biased, r).length} / 3`;
  }

  /* ---------- words ---------- */
  function legendItems() {
    const small = $('stage').clientWidth < 520;
    if (S.scene === 'votes') return [['cy', '输出 T', 'output T'], ['vi box', small ? '分裂票' : '分裂票 (T, F)、(F, T)', small ? 'split votes' : 'split votes (T, F), (F, T)'], ['wn', '已淘汰', 'removed'], ['am', small ? '当前 / 选中' : '当前一步与选中的规则', small ? 'now / selected' : 'current step and selected rule']];
    const items = [['cy', 'τ₁₂', 'τ₁₂'], ['mg', 'τ₂₃', 'τ₂₃'], ['vi box', small ? '走到的置换' : '已走到的置换', small ? 'reached' : 'permutations reached']];
    if (S.scene === 'roles') { items.push(['vi', small ? '对角轨道' : '对角轨道（3 格）', small ? 'diagonal orbit' : 'diagonal orbit (3 cells)']); items.push(['wn', '破缺', 'break']); }
    else items.push(['wn', small ? '破缺' : '等变要求不满足', small ? 'break' : 'equivariance fails']);
    items.push(['am', small ? '当前' : '当前置换与选中的格子', small ? 'now' : 'current permutation and selected cell']);
    return items;
  }
  function drawText() {
    const r = step(), s = WALK[r], cyc = cycles(s), sig = `σ${'₀₁₂₃₄₅₆'[r]} = ${cyc}`;
    let hud = ['', ''];
    if (S.scene === 'roles') {
      const b = breaksAt(S.rule, r), rn = RULES[S.rule].name, V = RULES[S.rule].V, tf = (x) => (x ? 'T' : 'F');
      hud = [`${sig}：已走到 ${reached(r)}/6 个置换；${rn[0]}这一步 ${b.length} 格破缺`, `${sig}: ${reached(r)}/6 permutations reached; the ${rn[1]} breaks in ${b.length} cell${b.length === 1 ? '' : 's'} at this step`];
      const moved = S.sel ? act(s, S.sel) : null;
      if (S.sel && V(...moved) !== V(...S.sel)) {
        hud = [hud[0] + `；它把 ${cellText(S.sel)} 送到 ${cellText(moved)}，取值由 ${tf(V(...S.sel))} 变 ${tf(V(...moved))}`, hud[1] + `; it sends ${cellText(S.sel)} to ${cellText(moved)}, whose value is ${tf(V(...moved))} instead of ${tf(V(...S.sel))}`];
      } else if (S.sel) {
        const orb = orbitOf(S.sel), trail = new Set(WALK.slice(0, r + 1).map((p) => act(p, S.sel).join())).size, sz = orbitSizes();
        hud = [hud[0] + `；${cellText(S.sel)} 已走过它所在轨道的 ${trail}/${orb.length} 格；${sz.length} 条轨道：${sz.join(' + ')} = ${CELLS.length}`,
          hud[1] + `; ${cellText(S.sel)} has visited ${trail}/${orb.length} cells of its orbit; ${sz.length} orbits: ${sz.join(' + ')} = ${CELLS.length}`];
      }
      const orb = S.sel ? orbitOf(S.sel) : null;
      $('roKeyLabel').innerHTML = L('<span>走到的置换</span>', '<span>Permutations reached</span>');
      $('roKey').textContent = `${reached(r)} / 6`;
      $('roKeySub').textContent = ` · ${WALK.slice(0, r + 1).map(cycles).filter((c, k, a) => a.indexOf(c) === k).join(' ')}`;
      $('roBreak').textContent = b.length ? `${b.length} · ${b.map(cellText).join(' ')}` : L('0 · 无', '0 · none');
      $('roALabel').textContent = L('选中格子的轨道', 'Orbit of the selected cell');
      $('roA').textContent = orb ? `${cellText(S.sel)} → ${orb.length} · ${orb.map(cellText).join(' ')}` : L('（点网格里的一格）', '(click a cell of the grid)');
      $('roBLabel').textContent = L('规则是否只看轨道', 'Does the rule see only orbits');
      const fails = CELLS.find((x) => WALK.some((p) => RULES[S.rule].V(...act(p, x)) !== RULES[S.rule].V(...x)));
      $('roB').textContent = !fails ? L('是：对角轨道取 F，人际轨道取 T', 'yes: F on the diagonal orbit, T on the interpersonal orbit')
        : L(`否：(1, 2) 与 (2, 1) 同在一条轨道，取值 ${RULES[S.rule].V(0, 1) ? 'T' : 'F'} 与 ${RULES[S.rule].V(1, 0) ? 'T' : 'F'}`, `no: (1, 2) and (2, 1) share an orbit but take ${RULES[S.rule].V(0, 1) ? 'T' : 'F'} and ${RULES[S.rule].V(1, 0) ? 'T' : 'F'}`);
      $('roNote').textContent = L('置换 σ 把格子 (i, j) 送到 (σ(i), σ(j))；若 V(σ·x) ≠ V(x)，这一格破缺。', 'A permutation σ sends cell (i, j) to (σ(i), σ(j)); the cell breaks if V(σ·x) ≠ V(x).');
      $('ruleNote').textContent = S.rule === 'rec' ? L('V(i, j) = T 当且仅当 i ≠ j：只看轨道。', 'V(i, j) = T if and only if i ≠ j: it sees only orbits.') : L('V(i, j) = T 当且仅当 i = 1：给角色 1 特权。', 'V(i, j) = T if and only if i = 1: a privilege for role 1.');
      $('pillMain').querySelector('strong').textContent = `${reached(r)}/6`; $('pillBreak').querySelector('strong').textContent = String(b.length);
      $('roSigmaLabel').textContent = L('当前置换 σₜ', 'Current permutation σₜ'); $('roSigma').textContent = cyc;
    } else if (S.scene === 'shares') {
      const mb = mismatches(ALLOC.biased, r), mu = mismatches(ALLOC.uniform, r), uOK = [...Array(r + 1).keys()].every((t) => !mismatches(ALLOC.uniform, t).length);
      const bSteps = [...Array(r + 1).keys()].filter((t) => mismatches(ALLOC.biased, t).length);
      if (S.focus === 'surplus') {
        hud = [`二人合作：基准线 (${D1}, ${D2})，剩余 1 − ${D1} − ${D2} = ${fix2(SURPLUS)} 平分，x = (${fix2(X1)}, ${fix2(X2)})，各得 ${fix2(SURPLUS / 2)}；${fix2(X1)} 与 ${fix2(X2)} 的平均是 ${fix2(AVG)}`,
          `two-person cooperation: baselines (${D1}, ${D2}), surplus 1 − ${D1} − ${D2} = ${fix2(SURPLUS)} split evenly, x = (${fix2(X1)}, ${fix2(X2)}), a gain of ${fix2(SURPLUS / 2)} each; the average of ${fix2(X1)} and ${fix2(X2)} is ${fix2(AVG)}`];
      } else if (!r) {
        hud = [`${sig}：还没有施加对换，两种分配都还没有受检`, `${sig}: no swap applied yet, neither allocation has been tested`];
      } else {
        hud = [`${sig}：偏置分配这一步 ${mb.length} 处破缺${bSteps.length && r >= 2 ? `，已在 ${bSteps.length}/${r} 步破缺（首次在第 ${bSteps[0]} 步）` : ''}；均匀 1/3 ${uOK ? `${r} 步 0 处破缺` : '破缺'}`,
          `${sig}: the biased allocation breaks in ${mb.length} place${mb.length === 1 ? '' : 's'} at this step${bSteps.length && r >= 2 ? `, at ${bSteps.length} of ${r} steps so far (first at step ${bSteps[0]})` : ''}; the uniform 1/3 ${uOK ? `has 0 breaks in ${r} step${r === 1 ? '' : 's'}` : 'breaks'}`];
      }
      $('roKeyLabel').innerHTML = L('<span>均匀分配 1/3 不破缺的步数</span>', '<span>Steps the uniform 1/3 stays intact</span>');
      $('roKey').textContent = `${uOK ? r : 0} / 6`;
      $('roKeySub').textContent = ` · ${L('偏置', 'biased')} (1/2, 1/3, 1/6)`;
      $('roBreak').textContent = L(`偏置 ${mb.length} · 均匀 ${mu.length}`, `biased ${mb.length} · uniform ${mu.length}`);
      $('roALabel').textContent = L('等变要求 w(σ(i)) = w(i)：偏置分配', 'Equivariance demands w(σ(i)) = w(i): the biased allocation');
      const wb = ALLOC.biased;
      $('roA').textContent = `w(σ(·)) = (${[0, 1, 2].map((i) => fracText(wb[s[i]])).join(', ')}) ${mb.length ? '≠' : '='} (${wb.map(fracText).join(', ')})`;
      $('roBLabel').textContent = L(`二人剩余平分，基准线 (d₁, d₂) = (${D1}, ${D2})`, `Two-person split, baselines (d₁, d₂) = (${D1}, ${D2})`);
      $('roB').textContent = L(`x = (${fix2(X1)}, ${fix2(X2)}) · 净收益各 ${fix2(SURPLUS / 2)} · 平均 ${fix2(AVG)}`, `x = (${fix2(X1)}, ${fix2(X2)}) · gain ${fix2(SURPLUS / 2)} each · average ${fix2(AVG)}`);
      $('roNote').textContent = L('三个角色同样参与的事件在每个置换下不动；等变的分配只能给每个角色同样的份额。', 'An event in which the three roles take part alike is fixed by every permutation; an equivariant allocation can only give every role the same share.');
      $('pillMain').querySelector('strong').textContent = `${reached(r)}/6`; $('pillBreak').querySelector('strong').textContent = String(mb.length);
      $('roSigmaLabel').textContent = L('当前置换 σₜ', 'Current permutation σₜ'); $('roSigma').textContent = cyc;
    } else {
      const live = alive(r), killedNow = KILL.filter((k) => k === r).length, op = r ? (vop(r) === 'swap' ? L('τ：交换两张选票', 'τ: swap the two votes') : L('¬：两张选票同时取反', '¬: negate both votes')) : L('尚未施加', 'none yet');
      hud = [`第 ${r} 步 ${r ? (vop(r) === 'swap' ? 'τ 交换' : '¬ 取反') : ''}：存活 ${live.length}/16 条规则${live.length ? '' : '；冲突在分裂票 (T, F)：交换与取反都把它送到 (F, T)'}`,
        `step ${r}${r ? (vop(r) === 'swap' ? ' τ swap' : ' ¬ negate') : ''}: ${live.length}/16 rules alive${live.length ? '' : '; the conflict is the split vote (T, F): swapping and negating both send it to (F, T)'}`];
      $('roKeyLabel').innerHTML = L('<span>存活的规则</span>', '<span>Rules alive</span>');
      $('roKey').textContent = `${live.length} / 16`;
      $('roKeySub').textContent = live.length && live.length < 16 ? ` · ${live.map(rname).join(' ')}` : '';
      $('roSigmaLabel').textContent = L('这一步的操作', 'Operation at this step'); $('roSigma').textContent = op;
      $('roBreak').textContent = L(`淘汰 ${killedNow} 条`, `${killedNow} removed`);
      $('roALabel').textContent = L('分别只看一种对称', 'One symmetry at a time');
      const an = [...Array(16).keys()].filter(anonymous).length, ne = [...Array(16).keys()].filter(neutral);
      $('roA').textContent = L(`只要匿名：${an} 条；只要中性：${ne.length} 条（${ne.map(rname).join('、')}）；两者兼得：${[...Array(16).keys()].filter((x) => anonymous(x) && neutral(x)).length} 条`,
        `anonymous only: ${an}; neutral only: ${ne.length} (${ne.map(rname).join(', ')}); both: ${[...Array(16).keys()].filter((x) => anonymous(x) && neutral(x)).length}`);
      const v = S.vsel, k = KILL[v];
      $('roBLabel').textContent = L('选中的规则', 'The selected rule');
      $('roB').textContent = `${rname(v)} · ${PROF.map((p, i) => `${p}→${out(v, i) ? 'T' : 'F'}`).join(' ')} · ${k ? L(`第 ${k} 步被 ${vop(k) === 'swap' ? 'τ' : '¬'} 淘汰`, `removed by ${vop(k) === 'swap' ? 'τ' : '¬'} at step ${k}`) : L('存活', 'alive')}`;
      $('roNote').textContent = L('匿名：f(b₂, b₁) = f(b₁, b₂)；中性：f(¬b₁, ¬b₂) = ¬f(b₁, b₂)。', 'Anonymity: f(b₂, b₁) = f(b₁, b₂); neutrality: f(¬b₁, ¬b₂) = ¬f(b₁, b₂).');
      $('pillMain').querySelector('strong').textContent = `${live.length}/16`; $('pillBreak').querySelector('strong').textContent = String(killedNow);
    }
    const names = { roles: ['施受网格', 'Role grid'], shares: ['份额', 'Shares'], votes: ['二人投票', 'Two voters'] }[S.scene];
    $('hudBig').textContent = L(`${names[0]} · 第 ${r} 步`, `${names[1]} · step ${r}`);
    $('hudSub').textContent = L(hud[0], hud[1]);
    $('pillStep').querySelector('strong').textContent = `${r} / ${MAXT}`;
    $('pillMain').querySelector('.lbl').textContent = S.scene === 'votes' ? L('规则', 'RULES') : L('置换', 'PERMS');
    $('pillBreak').querySelector('.lbl').textContent = S.scene === 'votes' ? L('淘汰', 'REMOVED') : L('破缺', 'BREAKS');
    const leg = legendItems().map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail, the scene, the rule ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: MAXT, rate: 0.8, step: 1,
    format: (t) => `${L('第 ', 'STEP ')}${clamp(Math.floor(t + 1e-9), 0, MAXT)}${L(' 步', '')} <small>/ ${MAXT}</small>`,
    onChange: () => paint()
  });
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const ruleChips = kit.chips($('ruleChips'), 'rule', (v) => { leave(); setRule(v); });
  function setScene(sc) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    paint();
  }
  function setRule(rule) { S.rule = rule; ruleChips.set(rule, true); paint(); }
  const leave = () => cards.mark(null);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('roles'); }, 2: () => { leave(); setScene('shares'); }, 3: () => { leave(); setScene('votes'); }, r: () => { leave(); setRule(S.rule === 'rec' ? 'ego' : 'rec'); } });

  /* ---------- direct manipulation: click a cell of the grid or a voting rule ---------- */
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top, inside = (c) => c && px >= c.x0 && px <= c.x1 && py >= c.y0 && py <= c.y1;
    if (S.scene === 'roles') { const c = geo.cells.find(inside); if (c) { leave(); S.sel = [c.i, c.j]; paint(); } }
    else if (S.scene === 'votes') { const k = geo.rules.findIndex(inside); if (k >= 0) { leave(); S.vsel = k; paint(); } }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    generate: { scene: 'roles', rule: 'rec', sel: null, play: true, still: 'end' },
    orbits: { scene: 'roles', rule: 'rec', sel: [0, 1], play: true, still: 'end' },
    privilege: { scene: 'roles', rule: 'ego', sel: [0, 1], at: 1 },
    uniform: { scene: 'shares', play: true, at: 1, still: 1 },
    surplus: { scene: 'shares', focus: 'surplus', at: 0 },
    tie: { scene: 'votes', vsel: 8, play: true, still: 'end' }
  };
  const NOTES = {
    generate: ['只用两个相邻对换 τ₁₂ 与 τ₂₃ 交替施加：六步绕六边形一圈，走遍 S₃ 的全部 6 个置换后回到恒等。只看 i = j 与否的互惠规则在每一步都 0 格破缺，所以它在整个 S₃ 下不变。',
      'Apply only the two adjacent swaps τ₁₂ and τ₂₃, in turn: six steps go once around the hexagon, reach all 6 permutations of S₃ and return to the identity. The reciprocity rule, which looks only at whether i = j, breaks in 0 cells at every step, so it is invariant under the whole of S₃.'],
    orbits: ['跟着格子 (1, 2) 走六步：它依次到过 6 个非对角格，而对角格 (i, i) 只在 3 个对角格之间移动。9 个角色对只分成两条轨道，3 + 6 = 9；在轨道上取常值的规则就是轨道商上的函数。',
      'Follow cell (1, 2) for six steps: it visits the 6 off-diagonal cells, while a diagonal cell (i, i) moves only among the 3 diagonal cells. The 9 role pairs fall into just two orbits, 3 + 6 = 9; a rule constant on orbits is a function on the orbit quotient.'],
    privilege: ['特权规则 R(i, j) = T 当且仅当 i = 1。第一次对换 τ₁₂ 把 (1, 2) 送到 (2, 1)：R(1, 2) = T，R(2, 1) = F，连同第 1、2 行共 6 格破缺。一次成对换位就足以判它不是普遍规则。',
      'The privilege rule R(i, j) = T if and only if i = 1. The first swap τ₁₂ sends (1, 2) to (2, 1): R(1, 2) = T while R(2, 1) = F, and with rows 1 and 2, 6 cells break. A single pairwise swap is enough to show it is not universal.'],
    uniform: ['三个角色同样参与的事件在每个置换下不动，等变要求 w(σ(i)) = w(i)。偏置分配 (1/2, 1/3, 1/6) 在第一步就有 2 个角色对不上；只有各 1/3 走完 6 步不破缺。',
      'An event in which the three roles take part alike is fixed by every permutation, and equivariance demands w(σ(i)) = w(i). The biased allocation (1/2, 1/3, 1/6) fails for 2 roles at the first step; only 1/3 each stays intact for all 6 steps.'],
    surplus: ['6.1.4 的交相利：甲的基准线 d₁ = 0.2，乙的 d₂ = 0.4，合作剩余 1 − 0.2 − 0.4 = 0.4。净收益相等的分法唯一：各得 0.2，x = (0.4, 0.6)；而 0.4 与 0.6 的平均是 0.5。',
      'Mutual benefit from 6.1.4: the baselines are d₁ = 0.2 and d₂ = 0.4, so cooperation leaves a surplus of 1 − 0.2 − 0.4 = 0.4. Only one split gives equal gains: 0.2 each, x = (0.4, 0.6); the average of 0.4 and 0.6 is 0.5.'],
    tie: ['二人二值投票共 16 条规则。第 1 步交换选票（匿名），淘汰 8 条；第 2 步同时取反（中性），剩下 8 条全被淘汰。冲突在分裂票 (T, F)：交换它与取反它都得到 (F, T)，结果却要既相同又相反。',
      'Two voters with two options have 16 rules. Step 1 swaps the votes (anonymity) and removes 8; step 2 negates both votes (neutrality) and removes the other 8. The conflict is the split vote (T, F): swapping it and negating it both give (F, T), yet the result must be both the same and the opposite.']
  };
  // a cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above
  const FIGURE_NOTES = {
    generate: ['τ₁₂、τ₂₃ 交替六步走遍 S₃；互惠规则 0 格破缺。', 'τ₁₂ and τ₂₃ in turn reach all of S₃; the reciprocity rule never breaks.'],
    orbits: ['(1, 2) 走遍 6 个非对角格：两条轨道，3 + 6 = 9。', '(1, 2) visits the 6 off-diagonal cells: two orbits, 3 + 6 = 9.'],
    privilege: ['一次对换 τ₁₂，特权规则就有 6 格破缺。', 'One swap τ₁₂ and the privilege rule breaks in 6 cells.'],
    uniform: ['偏置分配第一步破缺，只有各 1/3 不破缺。', 'The biased allocation breaks at once; only 1/3 each survives.'],
    surplus: ['剩余 0.4 平分：x = (0.4, 0.6)，各得 0.2。', 'The surplus 0.4 split evenly: x = (0.4, 0.6), 0.2 each.'],
    tie: ['交换淘汰 8 条，取反淘汰其余 8 条：0 条存活。', 'Swapping removes 8 rules, negating the other 8: none survives.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    clock.pause();
    if (p.rule) { S.rule = p.rule; ruleChips.set(p.rule, true); }
    if ('sel' in p) S.sel = p.sel ? p.sel.slice() : null;
    if (p.vsel != null) S.vsel = p.vsel;
    S.focus = p.focus || null;
    setScene(p.scene);
    clock.set(p.at != null ? p.at : p.play ? MAXT : 0);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换规则、拖时间轴，或点网格里的一格、一条投票规则。随时可以再选一张卡。', 'Free play: switch scenes or rules, scrub the rail, or click a cell of the grid or a voting rule. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.RO_DEBUG = {
    get state() {
      const r = step();
      return { scene: S.scene, rule: S.rule, sel: S.sel ? S.sel.slice() : null, vsel: S.vsel, focus: S.focus || null, t: clock.t, max: clock.max, step: r, playing: clock.playing, preset: cards.current,
        sigma: WALK[r].slice(), reached: reached(r), orbits: ORBITS.map((o) => o.map((x) => x.slice())), breaks: breaksAt(S.rule, r).map((x) => x.slice()), orbit: S.sel ? orbitOf(S.sel) : null,
        biased: mismatches(ALLOC.biased, r), uniform: mismatches(ALLOC.uniform, r), alive: alive(r), split: { d: [D1, D2], x: [X1, X2], gain: SURPLUS / 2, average: AVG } };
    },
    walk: () => WALK.map((p) => p.slice()),
    /** The rule values V(i, j) of a rule as a 3 × 3 table. */
    rule: (id) => [0, 1, 2].map((i) => [0, 1, 2].map((j) => RULES[id].V(i, j))),
    allocations: () => ({ biased: ALLOC.biased.slice(), uniform: ALLOC.uniform.slice() }),
    /** Outputs of rule r on TT, TF, FT, FF and the step that removes it. */
    vote: (r) => ({ out: PROF.map((_, k) => out(r, k)), killed: KILL[r] }),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc), setRule: (id) => setRule(id), select: (c) => { S.sel = c; paint(); },
    /** Viewport coordinates of grid cell (i, j) or of voting rule r (for pointer tests). */
    cell: (i, j) => { const b = $('cv').getBoundingClientRect(), c = geo.cells.find((g) => g.i === i && g.j === j); return [b.left + (c.x0 + c.x1) / 2, b.top + (c.y0 + c.y1) / 2]; },
    voteAt: (r) => { const b = $('cv').getBoundingClientRect(), c = geo.rules[r]; return [b.left + (c.x0 + c.x1) / 2, b.top + (c.y0 + c.y1) / 2]; }
  };
  window.TRV_THUMB = () => { clock.pause(); S.rule = 'rec'; ruleChips.set('rec', true); S.sel = [0, 1]; setScene('roles'); clock.set(MAXT); paint.now(); };
  cards.pick(cards.initial('orbits'));
  booting = false;
  paint();
})();
