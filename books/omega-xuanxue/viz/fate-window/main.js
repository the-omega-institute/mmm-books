/* FATE//WINDOW · 命理窗口: three questions of knowing one's lot, in three scenes.
   · window   four states in a cycle (old yin → young yang → old yang → young yin) with a 0/1 fortune readout q; the
              window W_n lists n + 1 beats from now. States with the same word form a fibre; the page checks whether
              the next beat is constant on every fibre and, if so, prints the decoding table;
   · decide   one prediction (hardship with chance p, the rail) and two loss tables: the expected losses as straight
              lines in p, the unique optimum of each decider, the switching points; or Lean's outcome-independent
              0–1 losses, whose optima are opposite for every p;
   · control  Mencius' four histories, conduct c × fortune ω, and an evaluation e: the rail checks the six pairs for a
              moral-luck witness while the page tries to build ē with e = ē ∘ c.
   Every number on the page is computed here. Colours: cyan the decider A, the fortunate reading or a fibre that
   decides; magenta the decider B or a fibre that splits, a witness; amber the window, the current p or the pair being
   checked. Read-only probe for the browser suite: FW_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const fitSize = (ctx, list, size, room, min, f) => {
    ctx.font = `${size}px ${face(f)}`; const w = Math.max(...list.map((s) => ctx.measureText(s).width));
    return clamp(w > room ? (size * room) / w : size, min, size);
  };
  const fmt = (x, d) => (Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : x.toFixed(d == null ? 2 : d));

  /* ---------- scene window: the four symbols and their future windows ---------- */
  const STATES = [['老阴', 'old yin', 's00'], ['少阳', 'young yang', 's01'], ['老阳', 'old yang', 's11'], ['少阴', 'young yin', 's10']];
  const Q0 = [0, 1, 1, 0], NX = 4, COLS = 8, NMAX = 3;
  const S = { scene: 'decide', q: Q0.slice(), loss: 'book', tables: null, ev: 'lu', values: null };
  const stateName = (x) => L(`${STATES[x][0]} ${STATES[x][2]}`, `${STATES[x][1]} ${STATES[x][2]}`);
  const F = (x) => (x + 1) % NX;
  const iter = (x, t) => { for (let i = 0; i < t; i++) x = F(x); return x; };
  const beat = (x, t) => S.q[iter(x, t)];
  const word = (x, n) => Array.from({ length: n + 1 }, (_, i) => beat(x, i));
  /** The fibres of W_n (states with equal words), each with the set of next beats q(F^(n+1) x) found on it. */
  function fibres(n) {
    const by = new Map();
    for (let x = 0; x < NX; x++) { const w = word(x, n).join(''); if (!by.has(w)) by.set(w, []); by.get(w).push(x); }
    return [...by.entries()].sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
      .map(([w, xs]) => ({ word: w, states: xs, next: [...new Set(xs.map((x) => beat(x, n + 1)))].sort() }));
  }
  const decides = (n) => fibres(n).every((f) => f.next.length === 1);
  const firstSeparating = () => { for (let n = 0; n < NX; n++) if (fibres(n).length === NX) return n; return null; };

  /* ---------- scene decide: one prediction, two loss tables ---------- */
  // a table: rows the action (0 false: hold back, 1 true: expand), columns the condition (0 fair, chance 1 − p; 1 hard, chance p)
  const LOSSES = { book: { A: [[1, 1], [0, 5]], B: [[4, 1], [0, 2]] }, lean: { A: [[0, 0], [1, 1]], B: [[1, 1], [0, 0]] } };
  const copyTables = (k) => ({ A: LOSSES[k].A.map((r) => r.slice()), B: LOSSES[k].B.map((r) => r.slice()) });
  S.tables = copyTables('book');
  const E = (T, a, p) => (1 - p) * T[a][0] + p * T[a][1];
  /** The set of optimal actions (indices) of a table at p: one action, or both on a tie. */
  const optimal = (T, p) => { const d = E(T, 0, p) - E(T, 1, p); return Math.abs(d) < 1e-12 ? [0, 1] : d < 0 ? [0] : [1]; };
  /** Where the two lines of a table cross inside [0, 1] (null if they do not, or coincide). */
  function switchPoint(T) {
    const a = T[0][0] - T[1][0], b = (T[0][1] - T[0][0]) - (T[1][1] - T[1][0]);
    if (Math.abs(b) < 1e-12) return null;
    const p = -a / b; return p > 1e-12 && p < 1 - 1e-12 ? p : null;
  }
  /** The parts of [0, 1] where both optima are unique and opposite, by exact breakpoints. */
  function oppositeIntervals() {
    const cuts = [0, 1, switchPoint(S.tables.A), switchPoint(S.tables.B)].filter((x) => x != null).sort((a, b) => a - b), out = [];
    for (let i = 0; i + 1 < cuts.length; i++) {
      const lo = cuts[i], hi = cuts[i + 1]; if (hi - lo < 1e-12) continue;
      const m = (lo + hi) / 2, a = optimal(S.tables.A, m), b = optimal(S.tables.B, m);
      if (a.length === 1 && b.length === 1 && a[0] !== b[0]) out.push([lo, hi]);   // an inner cut is a tie of one table, so parts never join
    }
    return out;
  }
  const oppositeAt = (p) => { const a = optimal(S.tables.A, p), b = optimal(S.tables.B, p); return a.length === 1 && b.length === 1 && a[0] !== b[0]; };
  /** An interval of opposite optima as text, closed at an end where the optima are still opposite. */
  const ivText = ([a, b]) => `${fmt(a, 3)} ${oppositeAt(a) ? '≤' : '<'} p ${oppositeAt(b) ? '≤' : '<'} ${fmt(b, 3)}`;
  const ACT = [['敛藏', 'hold back'], ['扩张', 'expand']];
  const actName = (a) => `${L(ACT[a][0], ACT[a][1])} ${a ? 'true' : 'false'}`;

  /* ---------- scene control: four histories ---------- */
  const H = [{ id: 'h11', c: 1, w: 1 }, { id: 'h10', c: 1, w: 0 }, { id: 'h01', c: 0, w: 1 }, { id: 'h00', c: 0, w: 0 }];
  const EVS = { lu: [10, -5, 8, -10], yi: [1, 1, 0, 0] };
  S.values = EVS.lu.slice();
  const PAIRS = [[0, 1], [2, 3], [0, 2], [0, 3], [1, 2], [1, 3]];
  const pairVerdict = ([i, j]) => ({ same: H[i].c === H[j].c, differ: S.values[i] !== S.values[j], witness: H[i].c === H[j].c && S.values[i] !== S.values[j] });
  /** Try to build ē : C → V from the fibres of c; null when some fibre carries two values. */
  function factor() {
    const f = new Map();
    for (let i = 0; i < H.length; i++) { const c = H[i].c; if (f.has(c) && f.get(c) !== S.values[i]) return null; f.set(c, S.values[i]); }
    return { 1: f.get(1), 0: f.get(0) };
  }
  const witnesses = () => PAIRS.filter((pr) => pairVerdict(pr).witness);
  const CON = [['舍义', 'abandons duty'], ['守义', 'keeps to duty']], LUCK = [['困顿', 'adversity'], ['亨通', 'favour']];
  const sgn = (v) => (v > 0 ? `+${v}` : String(v));

  /* ---------- the rail ---------- */
  const SC = { window: { max: () => NMAX, rate: 0.7, step: 1 }, decide: { max: () => 1, rate: 0.12, step: 0.05 }, control: { max: () => PAIRS.length, rate: 1.1, step: 1 } };
  const k = () => clamp(Math.floor(clock.t + 1e-9), 0, Math.round(clock.max));
  const pNow = () => clamp(clock.t, 0, 1);

  /* ---------- the stage ---------- */
  let geo = null;
  function drawWindow(ctx, box, words) {
    const n = k(), fs = fibres(n), order = fs.flatMap((f) => f.states), lw = words ? 128 : 0, rw = words ? Math.min(230, box.w * 0.3) : 0, top = words ? 40 : 0;
    const s = Math.min(64, (box.w - lw - rw) / COLS, (box.h - top) / NX), gw = s * COLS, ox = box.x + lw + (box.w - lw - rw - gw) / 2, oy = box.y + top + (box.h - top - s * NX) / 2;
    geo = { kind: 'window', s, ox, oy, order };
    const gap = Math.max(2, s * 0.07);
    // the window columns and the next beat
    ctx.fillStyle = TRV.alpha(P.amber, 0.06); ctx.fillRect(ox, oy, s * (n + 1), s * NX);
    order.forEach((x, r) => {
      for (let t = 0; t < COLS; t++) {
        const v = beat(x, t), cx = ox + t * s, cy = oy + r * s, inWin = t <= n;
        ctx.fillStyle = v ? TRV.alpha(P.cyan, inWin ? 0.62 : 0.28) : TRV.alpha(P.faint, inWin ? 0.22 : 0.1);
        ctx.fillRect(cx + gap / 2, cy + gap / 2, s - gap, s - gap);
        if (words) text(ctx, String(v), cx + s / 2, cy + s / 2, v ? P.ink : P.dim, { size: clamp(s * 0.34, 9, 17), alpha: inWin || t === n + 1 ? 1 : 0.5 });
      }
      if (words) text(ctx, stateName(x), ox - 10, oy + (r + 0.5) * s, P.dim, { size: fitSize(ctx, [0, 1, 2, 3].map(stateName), 12, lw - 14, 8, 'body'), align: 'right', face: 'body' });
    });
    ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.strokeRect(ox + 1, oy + 1, s * (n + 1) - 2, s * NX - 2); ctx.restore();
    ctx.save(); ctx.strokeStyle = TRV.alpha(P.ink, 0.8); ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.strokeRect(ox + s * (n + 1) + 2, oy + 2, s - 4, s * NX - 4); ctx.restore();
    // fibre separators across the grid
    let r0 = 0;
    for (const f of fs) {
      const r1 = r0 + f.states.length, ok = f.next.length === 1, col = ok ? P.cyan : P.magenta;
      if (r0 > 0) { ctx.strokeStyle = TRV.alpha(P.ink, 0.55); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(ox - 4, oy + r0 * s); ctx.lineTo(ox + gw + 4, oy + r0 * s); ctx.stroke(); }
      if (words) {   // the bracket: the word of the fibre and what it says about the next beat
        const bx = ox + gw + 12, y0 = oy + r0 * s + 5, y1 = oy + r1 * s - 5;
        ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, y0); ctx.lineTo(bx + 6, y0); ctx.moveTo(bx, y0); ctx.lineTo(bx, y1); ctx.lineTo(bx + 6, y1); ctx.stroke();
        const ym = (y0 + y1) / 2, fz = fitSize(ctx, ['(0, 0, 0, 0) → 0 / 1'], 12, rw - 26, 8, 'data');
        text(ctx, `(${f.word.split('').join(', ')})`, bx + 12, ym - (ok ? 0 : 8), P.ink, { size: fz, align: 'left' });
        text(ctx, ok ? `→ ${f.next[0]}` : L(`下一拍 ${f.next.join(' / ')}`, `next ${f.next.join(' / ')}`), bx + 12 + fz * 0.62 * (f.word.length * 3 + 1), ym - (ok ? 0 : 8), col, { size: fz, align: 'left', weight: 600 });
        if (!ok) text(ctx, L('纤维内分歧', 'the fibre splits'), bx + 12, ym + 9, P.magenta, { size: fz * 0.9, align: 'left', face: 'body' });
      }
      r0 = r1;
    }
    if (words) {
      for (let t = 0; t < COLS; t++) text(ctx, `t = ${t}`, ox + (t + 0.5) * s, oy - 10, t <= n ? P.amber : t === n + 1 ? P.ink : P.faint, { size: clamp(s * 0.2, 8, 11) });
      text(ctx, `W${'₀₁₂₃'[n]}`, ox + (n + 1) * s / 2, oy - 27, P.amber, { size: 13, weight: 600 });
      text(ctx, L('下一拍', 'next'), ox + (n + 1.5) * s, oy - 27, P.ink, { size: 11, face: 'body' });
    }
  }

  function drawDecide(ctx, box, words) {
    const p = pNow(), T = S.tables, side = box.w >= 1.3 * box.h, tw = words ? (side ? Math.min(300, box.w * 0.38) : box.w) : 0;
    const th = words ? (side ? box.h : Math.min(170, box.h * 0.42)) : 0;
    const pb = side || !words ? { x: box.x, y: box.y, w: box.w - (words ? tw + 18 : 0), h: box.h } : { x: box.x, y: box.y, w: box.w, h: box.h - th - 12 };
    const top = Math.max(1, ...['A', 'B'].flatMap((a) => T[a].flat())), ymax = top * 1.12, ymin = -top * 0.06;
    const g = { pl: pb.x + (words ? 38 : 8), pr: pb.x + pb.w - 8, pt: pb.y + (words ? 24 : 8), pb: pb.y + pb.h - (words ? 40 : 8) };
    const X = (x) => g.pl + x * (g.pr - g.pl), Y = (y) => g.pb - ((y - ymin) / (ymax - ymin)) * (g.pb - g.pt);
    geo = { kind: 'decide', X, Y, g, tables: null };
    const named = words && g.pr - g.pl >= 360;   // on a narrow plot the legend alone names the lines
    // where the optima are opposite
    for (const [lo, hi] of oppositeIntervals()) { ctx.fillStyle = TRV.alpha(P.ink, 0.07); ctx.fillRect(X(lo), g.pt, X(hi) - X(lo), g.pb - g.pt); if (words) text(ctx, L('最优相反', 'opposite optima'), (X(lo) + X(hi)) / 2, pb.y + 9, P.dim, { size: 11, face: 'body' }); }
    ctx.strokeStyle = TRV.alpha(P.lineHot, 0.9); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(g.pl, g.pt); ctx.lineTo(g.pl, g.pb); ctx.lineTo(g.pr, g.pb); ctx.stroke();
    if (words) {
      for (const v of [0, 0.2, 0.4, 0.6, 0.8, 1]) text(ctx, fmt(v, 1), X(v), g.pb + 12, P.dim, { size: 10 });
      for (let v = 0; v <= top; v += top > 6 ? 2 : 1) text(ctx, String(v), g.pl - 6, Y(v), P.dim, { size: 10, align: 'right' });
      text(ctx, L('险境概率 p →', 'chance of hardship p →'), g.pr, g.pb + 29, P.dim, { size: 10.5, align: 'right', face: 'body' });
      text(ctx, L('期望损失', 'expected loss'), g.pl - 30, pb.y + 2, P.dim, { size: 10.5, align: 'left', base: 'top', face: 'body' });
    }
    // the four lines: solid = hold back (false), dashed = expand (true)
    for (const a of [0, 1]) for (const [who, col] of [['A', P.cyan], ['B', P.magenta]]) {   // dashed on top, so equal lines still show both
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.setLineDash(a ? [7, 5] : []); ctx.beginPath(); ctx.moveTo(X(0), Y(E(T[who], a, 0))); ctx.lineTo(X(1), Y(E(T[who], a, 1))); ctx.stroke(); ctx.restore();
      const lp = a ? 0.98 : 0.02;   // a false line is named at its left end, a true line at its right end
      if (named) text(ctx, `${who} ${a ? 'true' : 'false'}`, X(lp), Y(E(T[who], a, lp)) - 10, col, { size: 10.5, weight: 600, align: a ? 'right' : 'left' });
    }
    // the current prediction, under the switching-point labels
    ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.shadowColor = P.amber; ctx.shadowBlur = 8; ctx.beginPath(); ctx.moveTo(X(p), g.pt); ctx.lineTo(X(p), g.pb); ctx.stroke(); ctx.restore();
    for (const who of ['A', 'B']) {   // a switching point: the dot where the two lines cross, dropped to the axis and named there
      const sp = switchPoint(T[who]); if (sp == null) continue;
      const col = who === 'A' ? P.cyan : P.magenta, y = Y(E(T[who], 0, sp));
      ctx.save(); ctx.strokeStyle = TRV.alpha(col, 0.55); ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(X(sp), y); ctx.lineTo(X(sp), g.pb); ctx.stroke(); ctx.restore();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(sp), y, 4, 0, Math.PI * 2); ctx.fill();
      if (named) {
        const lab = `p = ${fmt(sp, 3)}`; ctx.font = `10px ${TRV.fonts.data}`; const tw = ctx.measureText(lab).width;
        ctx.fillStyle = TRV.alpha(P.stage, 0.85); ctx.fillRect(X(sp) + 2, g.pb - 17, tw + 6, 16);
        text(ctx, lab, X(sp) + 5, g.pb - 9, col, { size: 10, align: 'left' });
      }
    }
    // the optima at the current prediction
    for (const [who, col] of [['A', P.cyan], ['B', P.magenta]]) for (const a of optimal(T[who], p)) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(p), Y(E(T[who], a, p)), 6, 0, Math.PI * 2); ctx.fill(); }
    if (!words) return;
    // the two loss tables
    const tb = side ? { x: box.x + box.w - tw, y: box.y, w: tw, h: box.h } : { x: box.x, y: box.y + box.h - th, w: box.w, h: th };
    const per = side ? { w: tb.w, h: Math.min(tb.h / 2, 150) } : { w: tb.w / 2 - 6, h: tb.h };
    geo.tables = [];
    ['A', 'B'].forEach((who, ti) => {
      const x0 = side ? tb.x : tb.x + ti * (per.w + 12), y0 = side ? tb.y + ti * (per.h + 6) + Math.max(0, (tb.h - 2 * per.h - 6) / 2) : tb.y, col = ti ? P.magenta : P.cyan;
      const cw = (per.w - 8) / 4, rh = Math.min(30, (per.h - 26) / 3), opt = optimal(T[who], p);
      text(ctx, who === 'A' ? L('A · 审慎者 L_A', 'A · the cautious, L_A') : L('B · 冒险者 L_B', 'B · the venturer, L_B'), x0, y0 + 9, col, { size: 12, align: 'left', weight: 600, face: 'body' });
      const hy = y0 + 22, heads = [L('行动', 'act'), L(`顺 ${fmt(1 - p)}`, `fair ${fmt(1 - p)}`), L(`险 ${fmt(p)}`, `hard ${fmt(p)}`), 'E'];
      heads.forEach((h, j) => text(ctx, h, x0 + (j + 0.5) * cw, hy + rh / 2, P.dim, { size: fitSize(ctx, heads, 10.5, cw - 4, 7, 'body'), face: 'body' }));
      for (const a of [0, 1]) {
        const yy = hy + (a + 1) * rh, best = opt.length === 1 && opt[0] === a;
        if (best) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.strokeRect(x0 + 1, yy + 1, per.w - 10, rh - 2); ctx.restore(); }
        text(ctx, L(ACT[a][0], ACT[a][1]), x0 + 0.5 * cw, yy + rh / 2, best ? P.ink : P.dim, { size: fitSize(ctx, [L(ACT[0][0], ACT[0][1]), L(ACT[1][0], ACT[1][1])], 11, cw - 4, 7, 'body'), face: 'body', weight: best ? 600 : 400 });
        for (const w of [0, 1]) {
          const cx = x0 + (w + 1) * cw; ctx.fillStyle = TRV.alpha(col, 0.08); ctx.fillRect(cx + 3, yy + 3, cw - 6, rh - 6);
          text(ctx, String(T[who][a][w]), cx + cw / 2, yy + rh / 2, P.ink, { size: 13 });
          geo.tables.push({ who, a, w, x: cx, y: yy, wd: cw, ht: rh });
        }
        text(ctx, fmt(E(T[who], a, p)), x0 + 3.5 * cw, yy + rh / 2, best ? col : P.dim, { size: 12, weight: best ? 600 : 400 });
      }
    });
  }

  function drawControl(ctx, box, words) {
    const kk = k(), lw = words ? 120 : 0, top = words ? 34 : 0, rw = words ? Math.min(240, box.w * 0.32) : 0;
    const cs = Math.min(150, (box.w - lw - rw - 20) / 2, (box.h - top) / 2), ox = box.x + lw + (box.w - lw - rw - 2 * cs) / 2, oy = box.y + top + (box.h - top - 2 * cs) / 2;
    const cell = (i) => { const h = H[i]; return { x: ox + (1 - h.w) * cs, y: oy + (1 - h.c) * cs }; };
    geo = { kind: 'control', cs, ox, oy, cell };
    const checked = PAIRS.slice(0, kk), cur = kk > 0 ? PAIRS[kk - 1] : null;
    H.forEach((h, i) => {
      const { x, y } = cell(i), v = S.values[i];
      ctx.fillStyle = TRV.alpha(h.c ? P.cyan : P.faint, h.c ? 0.08 : 0.12); ctx.fillRect(x + 4, y + 4, cs - 8, cs - 8);
      ctx.strokeStyle = TRV.alpha(P.lineHot, 0.7); ctx.lineWidth = 1; ctx.strokeRect(x + 4.5, y + 4.5, cs - 9, cs - 9);
      if (words) { text(ctx, h.id, x + 14, y + 18, P.dim, { size: 11, align: 'left' }); text(ctx, sgn(v), x + cs / 2, y + cs / 2 + 4, P.ink, { size: clamp(cs * 0.26, 14, 36), weight: 600 }); }
      else { ctx.fillStyle = TRV.alpha(v > 0 ? P.cyan : P.magenta, clamp(Math.abs(v) / 10, 0.2, 0.8)); ctx.fillRect(x + cs * 0.3, y + cs * 0.3, cs * 0.4, cs * 0.4); }
    });
    if (cur) for (const i of cur) { const { x, y } = cell(i); ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.strokeRect(x + 2, y + 2, cs - 4, cs - 4); ctx.restore(); }
    // the pairs checked so far: a link between the two cells; magenta for a witness, cyan for a same-conduct pair that agrees
    for (const pr of checked) {
      const v = pairVerdict(pr); if (!v.same) continue;
      const a = cell(pr[0]), b = cell(pr[1]);
      ctx.save(); ctx.strokeStyle = v.witness ? P.magenta : P.cyan; ctx.lineWidth = 3; if (v.witness) { ctx.shadowColor = P.magenta; ctx.shadowBlur = 8; }
      ctx.beginPath(); ctx.moveTo(a.x + cs * 0.72, a.y + cs * 0.8); ctx.lineTo(b.x + cs * 0.28, b.y + cs * 0.8); ctx.stroke(); ctx.restore();
      if (words) {   // the verdict under the middle of the link, on a backing so the cell edges do not cross it
        const lab = v.witness ? L('见证', 'witness') : '=', mx = (a.x + b.x + cs) / 2, my = a.y + cs * 0.8 + 14;
        ctx.font = `600 11px ${TRV.fonts.body}`; const tw = ctx.measureText(lab).width + 10;
        ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fillRect(mx - tw / 2, my - 8, tw, 16);
        text(ctx, lab, mx, my, v.witness ? P.magenta : P.cyan, { size: 11, face: 'body', weight: 600 });
      }
    }
    if (!words) return;
    for (const c of [1, 0]) text(ctx, `${L(CON[c][0], CON[c][1])}  c = ${c}`, ox - 10, oy + (1 - c + 0.5) * cs, c ? P.cyan : P.dim, { size: fitSize(ctx, [`${L(CON[1][0], CON[1][1])}  c = 1`], 12, lw - 12, 8, 'body'), align: 'right', face: 'body' });
    for (const w of [1, 0]) text(ctx, `${L(LUCK[w][0], LUCK[w][1])}  ω = ${w}`, ox + (1 - w + 0.5) * cs, oy - 12, P.dim, { size: 12, face: 'body' });
    // the factor ē, or why there is none
    const fx = ox + 2 * cs + 26, f = factor(), fw = rw - 10;
    text(ctx, L('按操行分解 e = ē ∘ c', 'Factor through conduct e = ē ∘ c'), fx, oy + 10, P.dim, { size: fitSize(ctx, [L('按操行分解 e = ē ∘ c', 'Factor through conduct e = ē ∘ c')], 12, fw, 8, 'body'), align: 'left', face: 'body' });
    for (const c of [1, 0]) {
      const vals = [...new Set(H.map((h, i) => (h.c === c ? S.values[i] : null)).filter((v) => v != null))], ok = vals.length === 1;
      text(ctx, `ē(${c}) = ${ok ? sgn(vals[0]) : vals.map(sgn).join(L(' 还是 ', ' or '))}`, fx, oy + (1 - c + 0.5) * cs, ok ? P.cyan : P.magenta, { size: fitSize(ctx, ['ē(1) = +10 or −5'], 15, fw, 9, 'data'), align: 'left', weight: 600 });
      if (!ok) text(ctx, L('同一操行，两个评价', 'one conduct, two values'), fx, oy + (1 - c + 0.5) * cs + 18, P.magenta, { size: 10.5, align: 'left', face: 'body' });
    }
    text(ctx, f ? L('ē 存在：评价下降到操行', 'ē exists: the value descends to conduct') : L('ē 不存在', 'no ē exists'), fx, oy + 2 * cs - 10, f ? P.cyan : P.magenta, { size: fitSize(ctx, [L('ē 存在：评价下降到操行', 'ē exists: the value descends to conduct')], 12, fw, 8, 'body'), align: 'left', face: 'body', weight: 600 });
  }

  function drawStage() {
    const g0 = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g0.ctx, W = g0.W, Hh = g0.H;
    if (TRV.thumbMode) {   // the cover is wordless: the two deciders' lines with the current prediction
      const glow = ctx.createRadialGradient(W * 0.5, Hh * 0.5, 0, W * 0.5, Hh * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.08)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, Hh);
      drawDecide(ctx, { x: W * 0.08, y: Hh * 0.1, w: W * 0.84, h: Hh * 0.8 }, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(16, $('legend').offsetHeight + 18);
    const box = { x: 14, y: top, w: W - 28, h: Math.max(80, Hh - top - bottom) };
    if (S.scene === 'window') drawWindow(ctx, box, true); else if (S.scene === 'decide') drawDecide(ctx, box, true); else drawControl(ctx, box, true);
  }

  /* ---------- the strip ---------- */
  function plotFibres(cv) {
    const n = k(), g = kit.plot(cv, { x: [-0.5, 6.5], y: [0, NX + 0.6], pad: [30, 10, 8, 20] }), ctx = g.ctx;
    g.axes({ yTicks: [1, 2, 3, 4], xTicks: [0, 1, 2, 3, 4, 5, 6].map((v) => [v, `n = ${v}`]) });
    for (let m = 0; m <= 6; m++) {
      const c = fibres(m).length, ok = decides(m);
      g.rect(m - 0.3, 0, m + 0.3, c, ok ? P.cyan : P.magenta, { alpha: 0.6, stroke: m === n ? P.amber : null, width: 1.8 });
      text(ctx, ok ? L('定', 'yes') : L('否', 'no'), g.X(m), g.Y(c) - 8, ok ? P.cyan : P.magenta, { size: 10, face: 'body' });
    }
    $('pTitle').textContent = L('W_n 的纤维数；能否决定下一拍', 'Fibres of W_n; does it decide the next beat');
    const fs = firstSeparating();
    $('pMeta').textContent = fs == null ? L('总有两态分不开', 'two states never separate') : L(`n = ${fs} 起四态分开`, `four states apart from n = ${fs}`);
  }
  function plotActs(cv) {
    const p = pNow(), g = kit.plot(cv, { x: [0, 1], y: [0, 3], pad: [64, 10, 6, 18] }), ctx = g.ctx, N = 200;
    const rows = [['A', P.cyan, 2], ['B', P.magenta, 1]];
    for (const [who, col, y0] of rows) {
      for (let i = 0; i < N; i++) {
        const q = (i + 0.5) / N, o = optimal(S.tables[who], q);
        g.rect(i / N, y0 + 0.15, (i + 1) / N, y0 + 0.85, col, { alpha: o.length > 1 ? 0.05 : o[0] ? 0.75 : 0.18 });
      }
      text(ctx, who === 'A' ? L('A 的最优', "A's optimum") : L('B 的最优', "B's optimum"), g.X(0) - 6, g.Y(y0 + 0.5), col, { size: 10, align: 'right', face: 'body' });
    }
    for (const [lo, hi] of oppositeIntervals()) g.rect(lo, 0.2, hi, 0.8, P.ink, { alpha: 0.45 });
    text(ctx, L('相反', 'opposite'), g.X(0) - 6, g.Y(0.5), P.dim, { size: 10, align: 'right', face: 'body' });
    for (const v of [0, 0.2, 0.4, 0.6, 0.8, 1]) text(ctx, fmt(v, 1), g.X(v), g.Y(0) + 9, P.dim, { size: 9 });
    g.vline(p, P.amber, { alpha: 0.9, width: 1.6 });
    $('pTitle').textContent = L('随 p 变化的最优行动：亮色扩张 true，暗色敛藏 false', 'Optimal act against p: bright expand, true; dim hold back, false');
    const iv = oppositeIntervals();
    $('pMeta').textContent = iv.length ? iv.map(ivText).join(' · ') : L('没有相反的区间', 'never opposite');
  }
  function plotPairs(cv) {
    const kk = k(), g = kit.plot(cv, { x: [0, PAIRS.length], y: [0, 3], pad: [70, 10, 6, 6] }), ctx = g.ctx;
    const rowsL = [[L('同操行', 'same conduct'), 'same'], [L('评价不同', 'values differ'), 'differ'], [L('见证', 'witness'), 'witness']];
    rowsL.forEach(([name, key], r) => {
      const y0 = 2 - r; text(ctx, name, g.X(0) - 6, g.Y(y0 + 0.5), P.dim, { size: 10, align: 'right', face: 'body' });
      PAIRS.forEach((pr, j) => {
        const on = j < kk, v = pairVerdict(pr)[key];
        g.rect(j + 0.08, y0 + 0.12, j + 0.92, y0 + 0.88, !on ? P.faint : key === 'witness' ? (v ? P.magenta : P.faint) : v ? P.cyan : P.faint, { alpha: !on ? 0.08 : v ? 0.6 : 0.15, stroke: j === kk - 1 ? P.amber : null, width: 1.6 });
        if (r === 0) text(ctx, `${H[pr[0]].id}·${H[pr[1]].id}`, g.X(j + 0.5), g.Y(y0 + 0.5), on ? P.ink : P.faint, { size: 10 });
        else if (on) text(ctx, v ? L('是', 'yes') : L('否', 'no'), g.X(j + 0.5), g.Y(y0 + 0.5), v ? P.ink : P.dim, { size: 10, face: 'body' });
      });
    });
    $('pTitle').textContent = L('六对历史逐一检查', 'The six pairs of histories, one by one');
    $('pMeta').textContent = L(`已查 ${kk} / 6 · 见证 ${PAIRS.slice(0, kk).filter((pr) => pairVerdict(pr).witness).length}`, `${kk} of 6 checked · ${PAIRS.slice(0, kk).filter((pr) => pairVerdict(pr).witness).length} witness(es)`);
  }
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    if (S.scene === 'window') plotFibres($('plot')); else if (S.scene === 'decide') plotActs($('plot')); else plotPairs($('plot'));
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  function row(cls, dt, dd) { return `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`; }
  const pill = (el, label, value) => { const h = `${label} <strong>${value}</strong>`; if (el._h !== h) { el.innerHTML = h; el._h = h; } };
  const LEGEND = {
    window: [['cy', '读出 1（吉）', 'reading 1 (fortunate)'], ['am', '窗口 W_n', 'the window W_n'], ['ik', '虚框：要预测的下一拍', 'dashed: the next beat to predict'], ['mg', '纤维内下一拍分歧', 'a fibre whose next beat splits']],
    decide: [['cy', 'A 的期望损失', "A's expected losses"], ['mg', 'B 的期望损失', "B's expected losses"], ['ik', '实线 false · 虚线 true', 'solid false · dashed true'], ['am', '当前预测 p', 'the current prediction p']],
    control: [['cy', '同操行同评价', 'same conduct, same value'], ['mg', '道德运气见证', 'moral-luck witness'], ['am', '正在检查的一对', 'the pair being checked']]
  };
  function drawText() {
    let big = '', sub = '', ro = '', note = '';
    if (S.scene === 'window') {
      const n = k(), fs = fibres(n), ok = decides(n), first = firstSeparating();
      big = L(`W${'₀₁₂₃'[n]}：${fs.length} 个纤维 · ${ok ? '决定下一拍' : '决定不了下一拍'}`, `W${'₀₁₂₃'[n]}: ${fs.length} fibre${fs.length === 1 ? '' : 's'} · ${ok ? 'decides the next beat' : 'does not decide the next beat'}`);
      sub = L(`读出 q = (${S.q.join(', ')})（老阴、少阳、老阳、少阴）· 窗口长 ${n + 1} 拍`, `readout q = (${S.q.join(', ')}) (old yin, young yang, old yang, young yin) · ${n + 1}-beat window`);
      ro += row('key', L(`W_${n} 的纤维`, `Fibres of W_${n}`), `<b>${fs.length} / 4</b>${fs.map((f) => `(${f.word.split('').join(',')}): ${f.states.map((x) => L(STATES[x][0], STATES[x][2])).join(L('、', ', '))}`).join(' · ')}`);
      const split = fs.filter((f) => f.next.length > 1).length;
      ro += row(`${ok ? 'c' : 'm'} wide`, L(`下一拍 q ∘ F^${n + 1} 在每个纤维上是常值`, `Next beat q ∘ F^${n + 1} constant on every fibre`), ok ? L('是', 'yes') : L(`否：${split} 个纤维分歧`, `no: ${split} fibre${split === 1 ? '' : 's'} split`));
      ro += row('wide', L('解码表 f：窗口词 → 下一拍', 'Decoding table f: window word → next beat'), ok ? fs.map((f) => `${f.word} → ${f.next[0]}`).join(' · ') : '—');
      ro += row('', L('每一拍 q ∘ Fⁱ（i ≤ n）由 W_n 读出', 'Beats q ∘ Fⁱ (i ≤ n) read off W_n'), `${n + 1} / ${n + 1}`);
      ro += row('', L('四态全部分开的最短窗口', 'Shortest window that separates all four'), first == null ? L('没有', 'none') : `W_${first}`);
      note = ok ? L('窗口相同的状态，下一拍也相同，所以从窗口词就能写出下一拍；这正是等价核包含 ker W_n ⊆ ker(下一拍)。', 'States with the same window also share the next beat, so the next beat can be written off the window word: this is the kernel inclusion ker W_n ⊆ ker(next beat).')
        : L('同一个窗口词背后有两个状态，它们的下一拍不同：只看这个窗口，信息上就分不开它们。', 'Two states share one window word but not the next beat: from this window alone they cannot be told apart.');
    } else if (S.scene === 'decide') {
      const p = pNow(), T = S.tables, oa = optimal(T.A, p), ob = optimal(T.B, p), opp = oa.length === 1 && ob.length === 1 && oa[0] !== ob[0], iv = oppositeIntervals();
      const optTxt = (o) => (o.length > 1 ? L('并列', 'a tie') : actName(o[0]));
      big = L(`p = ${fmt(p)} · A ${optTxt(oa)} · B ${optTxt(ob)}`, `p = ${fmt(p)} · A ${optTxt(oa)} · B ${optTxt(ob)}`);
      sub = opp ? L('同一份预测，相反的唯一最优', 'one prediction, opposite unique optima') : oa.length === 1 && ob.length === 1 ? L('两人的最优相同', 'both choose the same') : L('有一人两个行动并列', 'one decider has a tie');
      ro += row('key', L('同一预测下的唯一最优', 'Unique optima under one prediction'), `<b>${opp ? L('相反', 'opposite') : oa.length === 1 && ob.length === 1 ? L('相同', 'the same') : L('并列', 'tie')}</b>A ${optTxt(oa)} · B ${optTxt(ob)}`);
      ro += row('c', L('A 的期望损失 false · true', "A's expected loss false · true"), `${fmt(E(T.A, 0, p))} · ${fmt(E(T.A, 1, p))}`);
      ro += row('m', L('B 的期望损失 false · true', "B's expected loss false · true"), `${fmt(E(T.B, 0, p))} · ${fmt(E(T.B, 1, p))}`);
      ro += row('wide', L('最优相反的 p', 'Values of p with opposite optima'), iv.length ? iv.map(ivText).join(' · ') : L('没有', 'none'));
      if (Math.abs(p - 1 / 3) < 1e-9) ro += row('wide', L('按书中权重 (2, 1) 乘以 3', "Times 3, with the book's weights (2, 1)"), `A: ${fmt(3 * E(T.A, 0, p))} < ${fmt(3 * E(T.A, 1, p))} · B: ${fmt(3 * E(T.B, 1, p))} < ${fmt(3 * E(T.B, 0, p))}`);
      note = S.loss === 'lean' ? L('Lean 的两个损失与结果无关：期望损失是水平线 0 和 1，对任何预测都相反。', "Lean's two losses ignore the outcome: the expected losses are the flat lines 0 and 1, opposite under any prediction.")
        : opp ? L('预测完全相同，只因损失表不同，两人的唯一最优就相反。', 'The prediction is exactly the same; only the loss tables differ, and the unique optima are opposite.')
          : L('这两张表并非对每个 p 都相反：在切换点之外两人的最优一致。', 'These two tables are not opposite for every p: outside the switching points both choose the same.');
    } else {
      const kk = k(), f = factor(), wit = witnesses(), seen = PAIRS.slice(0, kk).filter((pr) => pairVerdict(pr).witness);
      big = f ? L('评价下降到操行：e = ē ∘ c', 'The value descends to conduct: e = ē ∘ c') : L(`道德运气：${wit.map(([i, j]) => `(${H[i].id}, ${H[j].id})`).join('、')}`, `Moral luck: ${wit.map(([i, j]) => `(${H[i].id}, ${H[j].id})`).join(', ')}`);
      sub = L(`评价 ${S.values.map(sgn).join(', ')}（h11, h10, h01, h00）· 已查 ${kk} / 6 对`, `values ${S.values.map(sgn).join(', ')} (h11, h10, h01, h00) · ${kk} of 6 pairs checked`);
      ro += row('key', L('控制原则：e 穿过 c 分解', 'Control principle: e factors through c'), `<b>${f ? L('成立', 'holds') : L('不成立', 'fails')}</b>${f ? `ē(1) = ${sgn(f[1])}, ē(0) = ${sgn(f[0])}` : L('某个操行纤维上有两个评价', 'some fibre of conduct carries two values')}`);
      ro += row(wit.length ? 'm' : 'c', L('道德运气见证对（全部六对）', 'Moral-luck witnesses (all six pairs)'), wit.length ? wit.map(([i, j]) => `(${H[i].id}, ${H[j].id})`).join(' · ') : L('没有', 'none'));
      ro += row('', L('已检查的对中的见证', 'Witnesses among the pairs checked'), `${seen.length} / ${kk}`);
      ro += row('', L('分解存在 ⇔ 没有见证', 'Factor exists ⇔ no witness'), (f != null) === (wit.length === 0) ? L('两边一致', 'both sides agree') : L('不一致', 'they disagree'));
      note = f ? L('每个操行纤维上评价都是常值：守义的两段历史同分，舍义的两段同分，时运不再起作用。', 'The value is constant on each fibre of conduct: both histories of duty score alike, both of its abandonment score alike, and fortune no longer counts.')
        : L('操行相同的两段历史得到不同评价，差别只来自时运：这样的评价不能只按操行给出。', 'Two histories with the same conduct get different values, the difference coming from fortune alone: such a value cannot be given by conduct.');
    }
    $('hudBig').textContent = big; $('hudSub').textContent = sub;
    if ($('ro')._h !== ro) { $('ro').innerHTML = ro; $('ro')._h = ro; }
    $('roNote').textContent = note;
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    if (S.scene === 'window') { pill($('pillA'), L('窗口', 'window'), `W${'₀₁₂₃'[k()]}`); pill($('pillB'), L('纤维', 'fibres'), `${fibres(k()).length}/4`); }
    else if (S.scene === 'decide') { pill($('pillA'), 'p', fmt(pNow())); pill($('pillB'), L('最优', 'optima'), `${optimal(S.tables.A, pNow()).map((a) => (a ? 'T' : 'F')).join('')}·${optimal(S.tables.B, pNow()).map((a) => (a ? 'T' : 'F')).join('')}`); }
    else { pill($('pillA'), 'ē', factor() ? L('存在', 'exists') : L('无', 'none')); pill($('pillB'), L('见证', 'witness'), `${witnesses().length}`); }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- rail, scenes, controls ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 1, rate: 0.12, step: 0.05, t: 1 / 3,
    format: (t, max) => {
      if (S.scene === 'decide') return `p = ${fmt(clamp(t, 0, 1))} <small>/ 1</small>`;
      const kk = Math.floor(t + 1e-9), M = Math.round(max);
      if (S.scene === 'window') return `n = ${kk} <small>/ ${M}</small>`;
      return `${kk} <small>/ ${M} ${L('对', 'pairs')}</small>`;
    },
    onChange: () => paint()
  });
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    clock.pause(); clock.rate = SC[sc].rate; clock.step = SC[sc].step; clock.setMax(SC[sc].max(), true); clock.set(t == null ? 0 : t);
  }
  const leave = () => cards.mark(null);
  const toStage = (ev) => { if (!(ev.detail > 0)) return; const st = $('stage'); if (!st.hasAttribute('tabindex')) st.setAttribute('tabindex', '-1'); st.focus({ preventScroll: true }); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v, v === 'window' ? 1 : v === 'decide' ? 1 / 3 : PAIRS.length); });
  const lossChips = kit.chips($('lossChips'), 'loss', (v) => { leave(); S.loss = v; S.tables = copyTables(v); paint(); });
  const evChips = kit.chips($('evChips'), 'ev', (v) => { leave(); S.ev = v; S.values = EVS[v].slice(); paint(); });
  $('qReset').addEventListener('click', (ev) => { leave(); S.q = Q0.slice(); paint(); toStage(ev); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('window', 1); }, 2: () => { leave(); setScene('decide', 1 / 3); }, 3: () => { leave(); setScene('control', PAIRS.length); } });

  /* ---------- direct manipulation ---------- */
  $('cv').addEventListener('click', (ev) => {
    if (!geo) return;
    const r = $('cv').getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top, d = ev.shiftKey ? -1 : 1;
    if (geo.kind === 'window') {   // flip the reading of the state a cell shows
      const t = Math.floor((x - geo.ox) / geo.s), rr = Math.floor((y - geo.oy) / geo.s);
      if (t < 0 || t >= COLS || rr < 0 || rr >= NX) return;
      const st = iter(geo.order[rr], t); leave(); S.q[st] = 1 - S.q[st]; paint();
      TRV.toast($('toast'), L(`${STATES[st][0]} 的读出改为 ${S.q[st]}`, `the reading of ${STATES[st][1]} is now ${S.q[st]}`), 1600);
    } else if (geo.kind === 'decide' && geo.tables) {
      const hit = geo.tables.find((c) => x >= c.x && x <= c.x + c.wd && y >= c.y && y <= c.y + c.ht); if (!hit) return;
      leave(); S.tables[hit.who][hit.a][hit.w] = clamp(S.tables[hit.who][hit.a][hit.w] + d, 0, 9); S.loss = null; lossChips.set(null, true); paint();
    } else if (geo.kind === 'control') {
      const i = H.findIndex((h, j) => { const c = geo.cell(j); return x >= c.x && x <= c.x + geo.cs && y >= c.y && y <= c.y + geo.cs; }); if (i < 0) return;
      leave(); S.values[i] = clamp(S.values[i] + d, -10, 10); S.ev = null; evChips.set(null, true); paint();
    }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    now: { scene: 'window', at: 0 },
    window: { scene: 'window', at: 1 },
    opposite: { scene: 'decide', loss: 'book', at: 1 / 3 },
    agree: { scene: 'decide', loss: 'book', at: 0.9 },
    any: { scene: 'decide', loss: 'lean', play: true, still: 'end' },
    luck: { scene: 'control', ev: 'lu', play: true, still: 'end' },
    yi: { scene: 'control', ev: 'yi', play: true, still: 'end' }
  };
  const NOTES = {
    now: ['只看当下 q：老阴与少阴都读 0，少阳与老阳都读 1。可下一拍里老阴变成 1、少阴变成 0：同一个纤维里下一拍分歧，所以当下读数决定不了下一拍。', 'Read the present q only: old yin and young yin both read 0, young yang and old yang both read 1. Yet one beat later old yin gives 1 and young yin 0: the next beat splits inside one fibre, so the present reading does not decide it.'],
    window: ['两拍窗口 W₁ = (q, q ∘ F)：四个状态得到四个不同的词 (0, 1)、(1, 1)、(1, 0)、(0, 0)，纤维都是单点。第三拍由解码 f(a, b) = 1 − a 读出：窗口就是够用的最小摘要。', 'The two-beat window W₁ = (q, q ∘ F) gives the four states four different words (0, 1), (1, 1), (1, 0), (0, 0), so every fibre is a single state. The third beat is read off by f(a, b) = 1 − a: the window is the smallest summary that suffices.'],
    opposite: ['险境概率 p = 1/3（书中权重 顺 2 : 险 1）。审慎者 A：敛藏 1 < 扩张 5/3；冒险者 B：扩张 2/3 < 敛藏 3。同一份预测，两人的唯一最优相反；乘以 3 就是书中的 3 < 5 与 2 < 9。', "The chance of hardship is p = 1/3 (the book's weights fair 2 : hard 1). The cautious A: hold back 1 < expand 5/3; the venturer B: expand 2/3 < hold back 3. One prediction, opposite unique optima; times 3 these are the book's 3 < 5 and 2 < 9."],
    agree: ['把险境概率推到 p = 0.9：A 敛藏 1 < 扩张 4.5，B 也是敛藏 1.3 < 扩张 1.8。这两张表只在 0.2 < p < 0.8 之间相反；Lean 定理断言的是存在相反的损失，不是任意两张表都相反。', 'Push the chance of hardship to p = 0.9: A holds back, 1 < 4.5, and so does B, 1.3 < 1.8. These two tables are opposite only for 0.2 < p < 0.8; the Lean theorem asserts that opposite losses exist, not that any two tables are opposite.'],
    any: ['换成 Lean 定理里的两个损失：lossFalse 只罚扩张，lossTrue 只罚敛藏，与结果无关。p 从 0 扫到 1，期望损失始终是 0 和 1 两条水平线：对任何预测，唯一最优都是 false 与 true。', 'Switch to the two losses of the Lean theorem: lossFalse punishes expanding only, lossTrue holding back only, whatever the outcome. As p sweeps from 0 to 1 the expected losses stay the flat lines 0 and 1: under any prediction the unique optima are false and true.'],
    luck: ['世俗禄命评价 +10、−5、+8、−10：守义的 h11 与 h10 操行相同，评价却是 +10 与 −5，差别全在时运。逐对检查六对历史，见证 (h11, h10) 与 (h01, h00)，所以不存在只看操行的 ē。', 'The worldly evaluation +10, −5, +8, −10: h11 and h10 both keep to duty, yet score +10 and −5, the difference all fortune. Checking the six pairs finds the witnesses (h11, h10) and (h01, h00), so no ē based on conduct alone exists.'],
    yi: ['君子立命评价 1、1、0、0：守义的两段历史都是 1，舍义的两段都是 0。六对里没有见证，ē(1) = 1、ē(0) = 0，评价恰好下降到操行这条控制边界。', 'The evaluation by righteousness 1, 1, 0, 0: both histories of duty score 1, both of its abandonment 0. None of the six pairs is a witness, ē(1) = 1 and ē(0) = 0, and the value descends exactly to the boundary of conduct.']
  };
  const FIGURE_NOTES = {
    now: ['只看当下：同读 0 的两态，下一拍一吉一平。', 'The present only: two states read 0, but their next beats differ.'],
    window: ['两拍窗口给四态四个词，第三拍 = 1 − 第一拍。', 'The two-beat window gives four words; the third beat is 1 − the first.'],
    opposite: ['p = 1/3：A 选敛藏，B 选扩张，预测完全相同。', 'p = 1/3: A holds back, B expands, under exactly the same prediction.'],
    agree: ['p = 0.9：两人都选敛藏，这两张表并非处处相反。', 'p = 0.9: both hold back; these two tables are not opposite everywhere.'],
    any: ['Lean 的 0–1 损失：对每个 p 都是 false 与 true。', "Lean's 0–1 losses: false and true for every p."],
    luck: ['世俗禄命：同操行异评价，ē 不存在。', 'Worldly outcome: same conduct, different values, no ē.'],
    yi: ['君子立命：没有见证，ē(1) = 1，ē(0) = 0。', 'Righteousness: no witness, ē(1) = 1, ē(0) = 0.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.loss) { S.loss = p.loss; S.tables = copyTables(p.loss); lossChips.set(p.loss, true); }
    if (p.ev) { S.ev = p.ev; S.values = EVS[p.ev].slice(); evChips.set(p.ev, true); }
    if (p.scene === 'window') S.q = Q0.slice();
    setScene(p.scene, p.at || 0);
    if (p.still != null && (TRV.still || (booting && !TRV.embed))) { clock.set(p.still === 'end' ? clock.max : p.still); return; }
    if (!p.play || TRV.still) return;
    clock.set(p.at || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、点表格翻转读出或改损失与评价、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, click the tables to flip readings or change losses and values, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.FW_DEBUG = {
    get state() {
      const p = pNow(), f = factor();
      return {
        scene: S.scene, t: clock.t, k: k(), p, max: clock.max, playing: clock.playing, preset: cards.current,
        q: S.q.slice(), fibres: fibres(k()).map((x) => ({ word: x.word, states: x.states.slice(), next: x.next.slice() })), decides: decides(k()), firstSeparating: firstSeparating(),
        windows: [0, 1, 2, 3].map((x) => word(x, 3)),
        loss: S.loss, tables: { A: S.tables.A.map((r) => r.slice()), B: S.tables.B.map((r) => r.slice()) },
        expected: { A: [E(S.tables.A, 0, p), E(S.tables.A, 1, p)], B: [E(S.tables.B, 0, p), E(S.tables.B, 1, p)] },
        optimal: { A: optimal(S.tables.A, p), B: optimal(S.tables.B, p) }, switches: { A: switchPoint(S.tables.A), B: switchPoint(S.tables.B) }, opposite: oppositeIntervals(),
        ev: S.ev, values: S.values.slice(), factor: f, witnesses: witnesses().map(([i, j]) => [H[i].id, H[j].id]),
        checked: PAIRS.slice(0, k()).map(([i, j]) => [H[i].id, H[j].id]), hud: $('hudBig').textContent
      };
    },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates of a cell: the window table (row r, beat t), a loss table entry (who, a, w) or a history i. */
    windowCell: (r, t) => { const b = $('cv').getBoundingClientRect(); return geo && geo.kind === 'window' ? { x: b.left + geo.ox + (t + 0.5) * geo.s, y: b.top + geo.oy + (r + 0.5) * geo.s } : null; },
    lossCell: (who, a, w) => { const b = $('cv').getBoundingClientRect(), c = geo && geo.tables && geo.tables.find((e) => e.who === who && e.a === a && e.w === w); return c ? { x: b.left + c.x + c.wd / 2, y: b.top + c.y + c.ht / 2 } : null; },
    history: (i) => { const b = $('cv').getBoundingClientRect(); if (!geo || geo.kind !== 'control') return null; const c = geo.cell(i); return { x: b.left + c.x + geo.cs / 2, y: b.top + c.y + geo.cs / 2 }; },
    order: () => (geo && geo.kind === 'window' ? geo.order.slice() : null)
  };
  /** Cover: the two deciders under the prediction p = 1/3, wordless. */
  window.TRV_THUMB = () => { S.tables = copyTables('book'); setScene('decide', 1 / 3); paint.now(); };
  cards.pick(cards.initial('opposite'));   // a chapter may cite another card: ::: {.viz src="fate-window" preset="luck"}
  booting = false;
  paint();
})();
