/* RESTORATION//ASYMMETRY · 复原的不对称: four finite models of chapter 6 of OMEGA//RELIG.
     harm      X = Bool, identity = id, value = (fun _ => ()) : Bool → Unit, harm = ¬; repair = id (compensate) or ¬
               (restore). The rail walks x → harm(x) → repair(harm(x)) on both points
     rollback  X = {0, 1} × {A, B}, U(w, c) = w, L = 0 (coarse ledger) or L = c (book of remembrance). The rail writes
               the four states as joint records (U, L)(x) and counts the rollback maps R : Y × M → X still consistent
     scale     two doctrines of weight 1/2, utility α at (true, true) and β at (false, false), 0 elsewhere; the rail moves
               (α, β) from (2, 1) to (1, 2) in steps of 0.1
     fixed     Φ(S) = Sᶜ, ∅ or S ∪ ∅ on 𝒫(Unit), and S ∩ {false} on 𝒫(Bool); the rail checks Φ(S) = S subset by subset
   Every set, count and verdict on the page is enumerated from these tables, in exact integers (tenths and twentieths
   for the scale). Colours: cyan = the same individual, a record that separates, a preference, a fixed point;
   magenta = the other individual, a collision; violet = value, Job's path, weights, the map S → Φ(S); amber = the step
   in view or the chosen action. Probe: RA_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const yn = (b) => (b ? '✓' : '✗');

  /* ---------- compensation and restoration on Bool ---------- */
  const BN = ['false', 'true'];
  const harm = (x) => 1 - x;
  const REPAIR = { comp: { f: (x) => x, code: 'id' }, rest: { f: (x) => 1 - x, code: '¬' } };
  const identity = (x) => x, value = () => '()';
  const traj = (x, r) => [x, harm(x), REPAIR[r].f(harm(x))];
  const valueBack = (r) => range(2).map((x) => value(REPAIR[r].f(harm(x))) === value(x));
  const idBack = (r) => range(2).map((x) => identity(REPAIR[r].f(harm(x))) === identity(x));
  /** defectRelation(process, target) on a finite carrier: ordered pairs with equal process and different target. */
  const defect = (X, proc, tgt) => { const out = []; for (const x of X) for (const y of X) if (JSON.stringify(proc(x)) === JSON.stringify(proc(y)) && tgt(x) !== tgt(y)) out.push([x, y]); return out; };
  /** Every map recover from the readings of proc to `values`: how many satisfy tgt = recover ∘ proc. */
  function recoverMaps(X, proc, tgt, values) {
    const dom = [...new Set(X.map((x) => JSON.stringify(proc(x))))], total = values.length ** dom.length;
    let works = 0;
    for (let c = 0; c < total; c++) {
      let rest = c; const g = {};
      for (const d of dom) { g[d] = values[rest % values.length]; rest = Math.floor(rest / values.length); }
      if (X.every((x) => g[JSON.stringify(proc(x))] === tgt(x))) works++;
    }
    return { works, total };
  }
  const HM = () => ({
    defectValue: defect([0, 1], value, identity), recoverValue: recoverMaps([0, 1], value, identity, [0, 1]),
    defectClosure: defect([0, 1], (x) => [value(x), identity(x)], identity), recoverClosure: recoverMaps([0, 1], (x) => [value(x), identity(x)], identity, [0, 1])
  });

  /* ---------- the joint record on Job's four states ---------- */
  const RX = [[0, 'A'], [0, 'B'], [1, 'A'], [1, 'B']], RN = RX.map(([w, c]) => `(${w}, ${c})`);
  const U = (i) => RX[i][0];
  const LOG = { coarse: { f: () => 0, M: [0], code: 'L = 0' }, sacred: { f: (i) => RX[i][1], M: ['A', 'B'], code: 'L = c' } };
  const rec = (i, log) => [U(i), LOG[log].f(i)];
  const recName = (r) => `(${r[0]}, ${r[1]})`;
  const JOB = [2, 0, 3];                                   // (1, A) → harm (0, A) → repair (1, B)
  /** Rollback maps R : Y × M → X with R(rec(x)) = x for the first k states: all |X|^|Y × M| maps tried. */
  function rollbackCount(log, k) {
    const cod = [];
    for (const y of [0, 1]) for (const m of LOG[log].M) cod.push([y, m]);
    const total = 4 ** cod.length;
    let works = 0;
    for (let c = 0; c < total; c++) {
      let rest = c; const R = {};
      for (const r of cod) { R[recName(r)] = rest % 4; rest = Math.floor(rest / 4); }
      if (range(k).every((i) => R[recName(rec(i, log))] === i)) works++;
    }
    return { works, total };
  }
  const collisions = (log, k) => defect(range(k), (i) => rec(i, log), (i) => i);

  /* ---------- the two-doctrine scale ---------- */
  const scaleAt = (k) => ({ a10: 20 - k, b10: 10 + k });           // α = a10 / 10, β = b10 / 10
  const util10 = (s, d, a) => (d && a ? s.a10 : !d && !a ? s.b10 : 0);
  const E20 = (s, a) => util10(s, true, a) + util10(s, false, a);    // E(a) = (½ u(true, a) + ½ u(false, a)), in twentieths
  const prefers = (s, d) => [true, false].filter((a) => [true, false].every((b) => b === a || util10(s, d, a) > util10(s, d, b)));
  const winner = (s) => { const t = E20(s, true), f = E20(s, false); return t > f ? 'true' : f > t ? 'false' : 'tie'; };
  const ranksSame = (s, s0) => [true, false].every((d) => [true, false].every((l) => [true, false].every((r) => (util10(s, d, l) > util10(s, d, r)) === (util10(s0, d, l) > util10(s0, d, r)))));
  const dec = (n, den) => (n / den).toFixed(den === 20 ? 2 : 1);

  /* ---------- powerset maps ---------- */
  const OPS = {
    compl: { carrier: ['()'], phi: (S, n) => ((1 << n) - 1) & ~S, code: 'Φ(S) = Sᶜ', actual: null },
    empty: { carrier: ['()'], phi: () => 0, code: 'Φ(S) = ∅', actual: [1], lean: true },
    meet: { carrier: ['false', 'true'], phi: (S) => S & 1, code: 'Φ(S) = S ∩ {false}', actual: [3], lean: false },
    union: { carrier: ['()'], phi: (S) => S | 0, code: 'Φ(S) = S ∪ ∅', actual: null }
  };
  const OPN = ['compl', 'empty', 'meet', 'union'];
  const subName = (op, S) => { const C = OPS[op].carrier, m = C.filter((_, i) => (S >> i) & 1); return m.length ? `{${m.join(', ')}}` : '∅'; };
  const carrierName = (op) => (OPS[op].carrier.length === 1 ? '𝒫(Unit)' : '𝒫(Bool)');
  const nSub = (op) => 1 << OPS[op].carrier.length;
  const phiOf = (op, S) => OPS[op].phi(S, OPS[op].carrier.length);
  const fixedUpTo = (op, k) => range(Math.min(k, nSub(op))).filter((S) => phiOf(op, S) === S);
  const fixedAll = (op) => fixedUpTo(op, nSub(op));

  /* ---------- state and rail ---------- */
  const S = { scene: 'harm', repair: 'comp', log: 'coarse', op: 'meet' };
  const SC = {
    harm: { max: () => 2, rate: 0.8, start: 2 },
    rollback: { max: () => 4, rate: 1, start: 4 },
    scale: { max: () => 10, rate: 3, start: 0 },
    fixed: { max: () => nSub(S.op), rate: 1, start: () => nSub(S.op) }
  };
  const stepOf = (t, max) => clamp(Math.floor(t + 1e-9), 0, Math.floor(max + 1e-9));
  const step = () => stepOf(clock.t, clock.max);
  const fracOf = (t, max) => { const k = stepOf(t, max); return k < Math.floor(max + 1e-9) ? clamp(t - k, 0, 1) : 0; };

  /* ---------- canvas helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.within) { const w = ctx.measureText(str).width, a = o.align || 'left', lo = o.within[0] + (a === 'center' ? w / 2 : a === 'right' ? w : 0), hi = o.within[1] - (a === 'center' ? w / 2 : a === 'left' ? w : 0); x = clamp(x, lo, Math.max(lo, hi)); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const width = (ctx, str, size, f) => { ctx.font = `${size}px ${face(f)}`; return ctx.measureText(str).width; };
  /** Text shrunk to fit a width (never below `min`). */
  const fit = (ctx, str, size, w, f, min) => { const tw = width(ctx, str, size, f); return tw > w ? Math.max(min || 8, size * w / tw) : size; };
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function token(ctx, x, y, r, o) {
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    ctx.fillStyle = o.fill || P.stage; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = o.stroke || (o.fill ? o.fill : TRV.alpha(P.ink, 0.75)); if (o.dash) ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 2; ctx.shadowColor = o.ring; ctx.shadowBlur = 10; if (o.ringDash) ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(x, y, r + (o.ringGap || 4.5), 0, kit.TAU); ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0; }
    ctx.globalAlpha = 1;
  }
  function frame(ctx, x, y, w, h, o) {
    o = o || {};
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    rrect(ctx, x, y, w, h, o.r == null ? 7 : o.r); ctx.fillStyle = TRV.alpha(o.fill || P.lineHot, o.fillAlpha == null ? 0.1 : o.fillAlpha); ctx.fill();
    ctx.strokeStyle = o.stroke || P.lineHot; ctx.lineWidth = o.lw || 1.2; if (o.dash) ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  function arrow(ctx, x1, y1, x2, y2, color, o) {
    o = o || {};
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = o.width || 1.4;
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    if (o.dash) ctx.setLineDash(o.dash);
    const bend = o.ctrl ? 1 : o.bend || 0, mx = o.ctrl ? o.ctrl[0] : (x1 + x2) / 2 - (y2 - y1) * bend, my = o.ctrl ? o.ctrl[1] : (y1 + y2) / 2 + (x2 - x1) * bend;
    ctx.beginPath(); ctx.moveTo(x1, y1); if (bend) ctx.quadraticCurveTo(mx, my, x2, y2); else ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
    if (o.head !== false) { const a = bend ? Math.atan2(y2 - my, x2 - mx) : Math.atan2(y2 - y1, x2 - x1), s = 7; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  const toward = (x1, y1, x2, y2, d) => { const L0 = Math.hypot(x2 - x1, y2 - y1) || 1; return [x1 + (x2 - x1) * d / L0, y1 + (y2 - y1) * d / L0]; };

  /* ---------- the scenes ---------- */
  function drawHarm(ctx, bx, t, words, rep) {
    rep = rep || S.repair;
    const k = stepOf(t, 2), e = TRV.smooth(fracOf(t, 2));
    const labW = words ? clamp(bx.w * 0.13, 56, 120) : 0, chkW = words ? clamp(bx.w * 0.2, 84, 210) : 0, colW = (bx.w - labW - chkW) / 3;
    const headH = words ? 40 : 0, ys = [bx.y + headH + (bx.h - headH) * 0.3, bx.y + headH + (bx.h - headH) * 0.72];
    const r = clamp(Math.min(colW * 0.17, (ys[1] - ys[0]) * 0.24), 10, 34), cx = (j) => bx.x + labW + (j + 0.5) * colW;
    const narrow = bx.w < 600, heads = narrow ? ['x', 'harm(x)', 'repair(·)'] : ['x', 'harm(x) = ¬x', `repair(harm(x)), repair = ${REPAIR[rep].code}`];
    if (words) heads.forEach((h, j) => { const s = fit(ctx, h, 12, colW - 8); text(ctx, h, cx(j), Math.max(bx.y + 10, ys[0] - r - 40), j === k ? P.amber : P.dim, { align: 'center', size: s }); });
    // the column in view
    if (!TRV.thumbMode) frame(ctx, cx(k) - colW / 2 + 8, ys[0] - r - (words ? 24 : 12), colW - 16, ys[1] - ys[0] + 2 * r + (words ? 52 : 24), { stroke: P.amber, fill: P.amber, fillAlpha: 0.04, lw: 1.4 });
    range(2).forEach((x) => {
      const y = ys[x], tr = traj(x, rep);
      if (words) text(ctx, `x = ${BN[x]}`, bx.x + labW - 12, y, P.ink, { align: 'right', size: fit(ctx, `x = ${BN[x]}`, 12.5, labW - 14), weight: 600 });
      range(3).forEach((j) => {
        const vis = j <= k ? 1 : j === k + 1 ? 0.12 + 0.88 * e : 0.12, same = tr[j] === x;
        if (j > 0) { const [ax, ay] = toward(cx(j - 1), y, cx(j), y, r + 5), [bx2, by2] = toward(cx(j), y, cx(j - 1), y, r + 7); arrow(ctx, ax, ay, bx2, by2, TRV.alpha(P.ink, 0.55), { width: 1.2, alpha: vis }); }
        token(ctx, cx(j), y, r, { fill: same ? P.cyan : P.magenta, alpha: vis });
        if (words) {
          text(ctx, BN[tr[j]], cx(j), y - r - 10, same ? P.ink : P.magenta, { align: 'center', size: clamp(r * 0.55, 10.5, 14), alpha: vis });
          text(ctx, narrow ? value(tr[j]) : `value = ${value(tr[j])}`, cx(j), y + r + 12, P.violet, { align: 'center', size: clamp(r * 0.45, 9.5, 12), alpha: vis });
        }
      });
      if (words) {
        const x0 = bx.x + bx.w - chkW + 14, done = k === 2, vb = valueBack(rep)[x], ib = idBack(rep)[x], s = fit(ctx, 'identity ✗', 12.5, chkW - 20);
        text(ctx, `value ${done ? yn(vb) : '…'}`, x0, y - 10, done ? P.violet : P.faint, { size: s });
        text(ctx, `identity ${done ? yn(ib) : '…'}`, x0, y + 10, done ? (ib ? P.cyan : P.magenta) : P.faint, { size: s, weight: 600 });
      }
    });
  }

  function drawRollback(ctx, bx, t, words, lg) {
    lg = lg || S.log;
    const k = stepOf(t, 4), e = TRV.smooth(fracOf(t, 4));
    const gW = bx.w * (words ? (bx.w < 600 ? 0.56 : 0.42) : 0.46), cell = Math.min(gW / 2.4, bx.h / 2.6), gx = bx.x + (gW - 2 * cell) / 2 + (words ? 20 : 0), gy = bx.y + (bx.h - 2 * cell) / 2;
    const pos = RX.map(([w, c]) => [gx + (c === 'A' ? 0.5 : 1.5) * cell, gy + (w ? 0.5 : 1.5) * cell]), r = clamp(cell * 0.17, 9, 26);
    if (words) {
      text(ctx, 'A', pos[0][0], gy - 12, P.dim, { align: 'center', size: 12 }); text(ctx, 'B', pos[1][0], gy - 12, P.dim, { align: 'center', size: 12 });
      text(ctx, 'w = 1', gx - 10, pos[2][1], P.dim, { align: 'right', size: 11.5 }); text(ctx, 'w = 0', gx - 10, pos[0][1], P.dim, { align: 'right', size: 11.5 });
    }
    // the records: one box per value of (U, L), in a column beside the grid; a coarse record sits level with its row of w,
    // the two records of a row in the book of remembrance sit just outside (c = A, on the side its arch comes from) and inside (c = B) it
    const recs = []; RX.forEach((_, i) => { const n = recName(rec(i, lg)); if (!recs.includes(n)) recs.push(n); });
    const rx0 = bx.x + bx.w * (words ? (bx.w < 600 ? 0.66 : 0.62) : 0.66), rW = bx.x + bx.w - rx0 - 6, sacred = LOG[lg].M.length > 1;
    const boxW = Math.min(rW - 10, 150), boxH = sacred ? clamp(cell * 0.3, 22, 46) : clamp(cell * 0.42, 26, 54), boxX = rx0 + rW / 2;
    const boxAt = (n) => { const [w, m] = n.slice(1, -1).split(', '), y = w === '1' ? pos[2][1] : pos[0][1]; return [boxX, sacred ? y + (m === 'A' ? -1 : 1) * (w === '1' ? 1 : -1) * (boxH / 2 + 5) : y]; };
    const members = (n, upto) => range(upto).filter((i) => recName(rec(i, lg)) === n);
    recs.forEach((n) => {
      const [x, y] = boxAt(n), m = members(n, k), col = m.length > 1 ? P.magenta : m.length ? P.cyan : P.lineHot;
      frame(ctx, x - boxW / 2, y - boxH / 2, boxW, boxH, { stroke: col, fill: col, fillAlpha: m.length ? 0.1 : 0.03, lw: m.length > 1 ? 2 : 1.3 });
      if (words) text(ctx, n, x, y, m.length ? P.ink : P.faint, { align: 'center', size: fit(ctx, n, 13, boxW - 10) });
    });
    // the scanned states and their arrows into the records: from column B straight across, from column A arched over
    // (w = 1) or under (w = 0) the B state of the same row
    RX.forEach((_, i) => {
      const n = recName(rec(i, lg)), [x2, y2] = boxAt(n), scanned = i < k, scanning = i === k && e > 0, alpha = scanned ? 1 : scanning ? e : 0;
      if (!(alpha > 0)) return;
      const col = members(n, Math.max(k, i + 1)).length > 1 ? P.magenta : P.cyan, isA = RX[i][1] === 'A', [px, py] = pos[i];
      const ey = y2 + (sacred ? 0 : (isA ? -0.22 : 0.22) * (RX[i][0] ? 1 : -1) * boxH), ex = x2 - boxW / 2 - 3;
      if (!isA) { const [ax, ay] = toward(px, py, ex, ey, r + 4); arrow(ctx, ax, ay, ex, ey, col, { width: 1.4, alpha: alpha * 0.85 }); return; }
      const ctrl = [px + (ex - px) * 0.45, py + (RX[i][0] ? -1 : 1) * cell * 0.8], [ax, ay] = toward(px, py, ctrl[0], ctrl[1], r + 4);
      arrow(ctx, ax, ay, ex, ey, col, { width: 1.4, alpha: alpha * 0.85, ctrl });
    });
    // Job's path (1, A) → (0, A) → (1, B)
    const jp = JOB.map((i) => pos[i]);
    arrow(ctx, jp[0][0] - r - 3, jp[0][1] + r * 0.35, jp[1][0] - r - 4, jp[1][1] - r * 0.45, P.violet, { width: 1.6, dash: [5, 4], bend: 0.3 });
    { const [a1, b1] = toward(jp[1][0], jp[1][1], jp[2][0], jp[2][1], r + 5), [a2, b2] = toward(jp[2][0], jp[2][1], jp[1][0], jp[1][1], r + 8); arrow(ctx, a1, b1, a2, b2, P.violet, { width: 1.6 }); }
    RX.forEach((_, i) => {
      const scanned = i < k, coll = scanned && members(recName(rec(i, lg)), k).length > 1, just = i === k - 1;
      token(ctx, pos[i][0], pos[i][1], r, { fill: scanned ? (coll ? P.magenta : P.cyan) : null, stroke: scanned ? null : TRV.alpha(P.ink, 0.55), ring: just && !TRV.thumbMode ? P.amber : null });
      if (words) text(ctx, RN[i], pos[i][0], pos[i][1] + r + 12, P.ink, { align: 'center', size: clamp(r * 0.5, 10, 12.5) });
    });
    if (words) {
      if (cell >= 110) {
        text(ctx, 'harm', jp[0][0] - r - 10 - cell * 0.15, (jp[0][1] + jp[1][1]) / 2, P.violet, { align: 'right', size: 11 });
        text(ctx, 'repair', (jp[1][0] + jp[2][0]) / 2 + 10, (jp[1][1] + jp[2][1]) / 2 + 12, P.violet, { size: 11 });
      }
      text(ctx, `(U, L)(w, c) = (w, ${lg === 'coarse' ? '0' : 'c'})`, rx0 + rW / 2, gy - 12, P.dim, { align: 'center', size: fit(ctx, '(U, L)(w, c) = (w, 0)', 12, rW), within: [rx0 - 30, bx.x + bx.w] });
    }
  }

  function drawScale(ctx, bx, t, words) {
    const tt = clamp(t, 0, 10), k = stepOf(t, 10), s = { a10: 20 - tt, b10: 10 + tt }, sk = scaleAt(k);
    // wide: three columns (two doctrines, then the aggregate); narrow: the two doctrines above the aggregate
    const narrow = words && bx.w < 600, gap = words && !narrow ? 26 : 14;
    let R;
    if (narrow) { const pw = (bx.w - gap) / 2, h1 = (bx.h - gap) / 2; R = [{ x: bx.x, y: bx.y, w: pw, h: h1 }, { x: bx.x + pw + gap, y: bx.y, w: pw, h: h1 }, { x: bx.x, y: bx.y + h1 + gap, w: bx.w, h: bx.h - h1 - gap }]; }
    else { const pw = (bx.w - 2 * gap) / 3.3, ax = bx.x + 2 * (pw + gap) + gap * 0.5; R = [{ x: bx.x, y: bx.y, w: pw, h: bx.h }, { x: bx.x + pw + gap, y: bx.y, w: pw, h: bx.h }, { x: ax, y: bx.y, w: bx.x + bx.w - ax, h: bx.h }]; }
    // top of the bar area, the base line, the tallest bar (utility 2), and where the title sits
    const pad = !words ? [6, 10, 6] : narrow ? [26, 24, 16] : [34, 46, 44];
    const geo = (r) => { const top = r.y + pad[0], base = r.y + r.h - pad[1]; return { top, base, hMax: base - top - pad[2], title: narrow ? r.y + 11 : top + 6 }; };
    const baseLine = (x0, x1, y) => { ctx.strokeStyle = TRV.alpha(P.ink, 0.4); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); };
    // the two doctrines: bars for a = true and a = false, scale 0 … 2
    [true, false].forEach((d, q) => {
      const r = R[q], g = geo(r), bw = Math.min(r.w * 0.3, 70), xs = [r.x + r.w * 0.3, r.x + r.w * 0.7];
      if (narrow) frame(ctx, r.x, r.y, r.w, r.h, { fillAlpha: 0.03 }); else frame(ctx, r.x, g.top - 8, r.w, g.base - g.top + (words ? 52 : 16), { fillAlpha: 0.03 });
      if (words) text(ctx, `d = ${d}  ·  p = 1/2`, r.x + r.w / 2, g.title, P.ink, { align: 'center', size: fit(ctx, `d = false  ·  p = 1/2`, 12.5, r.w - 12, null, 9), weight: 600 });
      [true, false].forEach((a, j) => {
        const v = util10(s, d, a), y = g.base - g.hMax * v / 20, pref = prefers(sk, d).includes(a);
        ctx.fillStyle = TRV.alpha(pref ? P.cyan : P.ink, pref ? 0.8 : 0.25); ctx.fillRect(xs[j] - bw / 2, y, bw, g.base - y);
        if (words) {
          text(ctx, `a = ${a}`, xs[j], g.base + 13, P.dim, { align: 'center', size: fit(ctx, 'a = false', 11, r.w * 0.38, null, 8.5) });
          text(ctx, v ? dec(util10(sk, d, a), 10) : '0', xs[j], y - 10, pref ? P.cyan : P.dim, { align: 'center', size: 12 });
        }
      });
      if (words && !narrow) text(ctx, `${prefers(sk, d)[0]} ≻ ${!prefers(sk, d)[0]}`, r.x + r.w / 2, g.base + 31, P.cyan, { align: 'center', size: 12 });
      baseLine(r.x + 8, r.x + r.w - 8, g.base);
    });
    // the aggregate: E(a) = ½ u(true, a) + ½ u(false, a), on the same scale as the utilities
    const r = R[2], g = geo(r), win = winner(sk), bw = Math.min(r.w * 0.28, 80), xs = [r.x + r.w * 0.3, r.x + r.w * 0.72];
    if (words) text(ctx, 'E(a) = ½ u(true, a) + ½ u(false, a)', r.x + r.w / 2, g.title, P.ink, { align: 'center', size: fit(ctx, 'E(a) = ½ u(true, a) + ½ u(false, a)', 12.5, r.w - 6, null, 9), weight: 600 });
    [true, false].forEach((a, j) => {
      const v = E20(s, a), y = g.base - g.hMax * v / 20, isBest = win === String(a) || win === 'tie';
      ctx.fillStyle = TRV.alpha(P.violet, 0.55); ctx.fillRect(xs[j] - bw / 2, y, bw, g.base - y);
      if (isBest) { ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 8; ctx.strokeRect(xs[j] - bw / 2 - 3, y - 3, bw + 6, g.base - y + 3); ctx.shadowBlur = 0; }
      if (words) {
        text(ctx, `E(${a})`, xs[j], g.base + 13, isBest ? P.amber : P.dim, { align: 'center', size: 11.5 });
        text(ctx, dec(E20(sk, a), 20), xs[j], y - 12, isBest ? P.amber : P.ink, { align: 'center', size: 13, weight: 600 });
      }
    });
    baseLine(r.x, r.x + r.w, g.base);
    if (words && !narrow) text(ctx, `(α, β) = (${dec(sk.a10, 10)}, ${dec(sk.b10, 10)})`, r.x + r.w / 2, g.base + 31, P.amber, { align: 'center', size: 12.5 });
  }

  function drawFixed(ctx, bx, t, words, op) {
    op = op || S.op;
    const n = nSub(op), k = stepOf(t, n), e = TRV.smooth(fracOf(t, n)), O = OPS[op];
    const fH = words ? 40 : 0, h = bx.h - fH, cx = bx.x + bx.w / 2, r = clamp(Math.min(bx.w, h) * 0.085, 14, 40);
    let pos;
    if (n === 2) pos = [[cx - Math.min(bx.w * 0.22, 220), bx.y + h * 0.56], [cx + Math.min(bx.w * 0.22, 220), bx.y + h * 0.56]];
    else { const dx = Math.min(bx.w * (bx.w < 600 ? 0.3 : 0.2), 200), dy = h * 0.3; pos = [[cx, bx.y + h * 0.5 + dy], [cx - dx, bx.y + h * 0.5], [cx + dx, bx.y + h * 0.5], [cx, bx.y + h * 0.5 - dy]]; }
    const act = O.actual || [];
    // the map S → Φ(S)
    range(n).forEach((Sx) => {
      const T = phiOf(op, Sx), checked = Sx < k, checking = Sx === k && e > 0, alpha = checked ? 1 : checking ? 0.2 + 0.8 * e : 0.18;
      if (T === Sx) {
        const [x, y] = pos[Sx];
        ctx.globalAlpha = alpha; ctx.strokeStyle = P.cyan; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y - r - r * 0.55, r * 0.55, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke();
        const ex = x + r * 0.55 * Math.cos(Math.PI * 0.25), ey = y - r - r * 0.55 + r * 0.55 * Math.sin(Math.PI * 0.25); ctx.fillStyle = P.cyan; ctx.beginPath(); ctx.moveTo(ex, ey + 2); ctx.lineTo(ex + 6, ey - 4); ctx.lineTo(ex - 3, ey - 5); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      } else {
        const [x1, y1] = toward(pos[Sx][0], pos[Sx][1], pos[T][0], pos[T][1], r + 4), [x2, y2] = toward(pos[T][0], pos[T][1], pos[Sx][0], pos[Sx][1], r + 7);
        arrow(ctx, x1, y1, x2, y2, P.violet, { width: 1.6, alpha, bend: phiOf(op, T) === Sx ? 0.18 : 0.08 });
      }
    });
    range(n).forEach((Sx) => {
      const checked = Sx < k, fixed = phiOf(op, Sx) === Sx, cur = Sx === k - 1 || (Sx === k && e > 0), inAct = act.includes(Sx);
      token(ctx, pos[Sx][0], pos[Sx][1], r, { fill: checked && fixed ? P.cyan : null, stroke: checked ? (fixed ? P.cyan : TRV.alpha(P.ink, 0.8)) : TRV.alpha(P.ink, 0.35), ring: cur ? P.amber : null });
      if (inAct) { ctx.strokeStyle = TRV.alpha(P.ink, 0.85); ctx.lineWidth = 1.4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(pos[Sx][0], pos[Sx][1], r + 11, 0, kit.TAU); ctx.stroke(); ctx.setLineDash([]); }
      if (words) {
        const nm = subName(op, Sx);
        text(ctx, nm, pos[Sx][0], pos[Sx][1] + r + (inAct ? 29 : 15), checked ? P.ink : P.dim, { align: 'center', size: clamp(r * 0.5, 11, 14) });
        if (inAct) text(ctx, 'actual', pos[Sx][0] + r + 16, pos[Sx][1] - r - 4, P.ink, { size: 11 });
      }
    });
    if (!words) return;
    const fx = fixedUpTo(op, k);
    text(ctx, `${O.code} ${L('作用在', 'on')} ${carrierName(op)} · ${L('不动点', 'fixed')}: ${fx.length ? fx.map((Sx) => subName(op, Sx)).join(', ') : '—'}${k < n ? ' …' : ''}`, cx, bx.y + h + 12, P.ink, { align: 'center', size: fit(ctx, `${O.code} on 𝒫(Bool) · fixed: ∅, {false}`, 13, bx.w - 10, null, 10), within: [bx.x, bx.x + bx.w] });
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    if (TRV.thumbMode) {   // the wordless cover: identities swapped by a paid-back ledger, and the records that bring them back
      const glow = ctx.createRadialGradient(W * 0.3, H * 0.5, 0, W * 0.3, H * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.magenta, 0.06)); glow.addColorStop(1, TRV.alpha(P.magenta, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawHarm(ctx, { x: W * 0.04, y: H * 0.16, w: W * 0.44, h: H * 0.68 }, 2, false, 'comp');
      drawRollback(ctx, { x: W * 0.52, y: H * 0.16, w: W * 0.44, h: H * 0.68 }, 4, false, 'sacred');
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'harm') drawHarm(ctx, bx, clock.t, true);
    else if (S.scene === 'rollback') drawRollback(ctx, bx, clock.t, true);
    else if (S.scene === 'scale') drawScale(ctx, bx, clock.t, true);
    else drawFixed(ctx, bx, clock.t, true);
  }

  /* ---------- the strip ---------- */
  function plotA(cv) {
    const k = step();
    if (S.scene === 'harm') {   // the two defect relations as 2 × 2 matrices of ordered pairs
      const g = kit.plot(cv, { x: [-1.2, 5.6], y: [-0.4, 2.9], pad: [4, 6, 4, 6] }), H = HM(), mats = [[0, H.defectValue, 'value'], [3.2, H.defectClosure, '(value, identity)']];
      mats.forEach(([x0, D, nm]) => {
        g.text(x0 + 1, 2.55, nm, P.dim, { align: 'center', size: 10.5 });
        range(2).forEach((i) => range(2).forEach((j) => {
          const hot = D.some(([a, b]) => a === i && b === j);
          g.rect(x0 + j + 0.06, 1 - i + 0.06, x0 + j + 0.94, 1 - i + 0.94, hot ? P.magenta : P.lineHot, { alpha: hot ? 0.55 : 0.14 });
          g.text(x0 + j + 0.5, 1 - i + 0.5, `${BN[i][0]},${BN[j][0]}`, hot ? P.ink : P.dim, { align: 'center', size: 10 });
        }));
      });
      $('pATitle').textContent = L('缺陷关系：同读数、异身份的有序对', 'Defect relation: ordered pairs, same reading, different identity');
      $('pAMeta').textContent = `${H.defectValue.length} · ${H.defectClosure.length}`;
      return;
    }
    if (S.scene === 'fixed') {   // fixed-point counts of the four maps
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [-0.3, 4.6], pad: [26, 8, 8, 20] });
      g.axes({ yTicks: [0, 1, 2, 4], xTicks: OPN.map((o, i) => [i, o === 'compl' ? 'Sᶜ' : o === 'empty' ? '∅' : o === 'meet' ? '∩{f}' : '∪∅']) });
      OPN.forEach((o, i) => { const c = fixedAll(o).length, cur = o === S.op; g.rect(i - 0.3, 0, i + 0.3, c, cur ? P.amber : P.cyan, { alpha: cur ? 0.7 : 0.4 }); g.text(i, c + 0.45, `${c}/${nSub(o)}`, cur ? P.amber : P.ink, { align: 'center', size: 10.5 }); });
      $('pATitle').textContent = L('四个算子的不动点个数 / 子集数', 'Fixed points of the four maps / subsets');
      $('pAMeta').textContent = OPN.map((o) => fixedAll(o).length).join(' · ');
      return;
    }
    let ys, lab, meta, ticks, yT, fmt = (v) => v;
    if (S.scene === 'rollback') {
      ys = range(5).map((j) => Math.log2(rollbackCount(S.log, j).works || 0.5)); yT = [[-1, '0'], [0, '1'], [2, '4'], [4, '16'], [6, '64'], [8, '256']].filter(([v]) => v <= Math.max(...ys) + 0.1);
      lab = L('与已写入记录相容的回滚映射数（对数轴）', 'Rollback maps consistent with the records so far (log axis)');
      meta = range(5).map((j) => rollbackCount(S.log, j).works).join(' → '); ticks = range(5).map((j) => [j, String(j)]);
      const g = kit.plot(cv, { x: [0, 4], y: [-1.4, Math.max(...ys) + 0.8], pad: [30, 14, 10, 20] });
      g.axes({ yTicks: yT, xTicks: ticks });
      ys.forEach((v, j) => { if (j) g.line([[j - 1, ys[j - 1]], [j, ys[j - 1]], [j, v]], P.dim, { width: 1.4 }); g.dot(j, v, P.ink, 3); });
      g.vline(clamp(clock.t, 0, 4), P.amber, { alpha: 0.8 }); g.dot(k, ys[k], P.amber, 4.5, { glow: 8 });
    } else {
      const g = kit.plot(cv, { x: [0, 10], y: [0, 1.1], pad: [30, 14, 10, 20] });
      g.axes({ yTicks: [0, 0.5, 1], xTicks: [[0, '(2, 1)'], [5, '(1.5, 1.5)'], [10, '(1, 2)']] });
      g.line(range(11).map((j) => [j, E20(scaleAt(j), true) / 20]), P.cyan, { width: 1.8 });
      g.line(range(11).map((j) => [j, E20(scaleAt(j), false) / 20]), P.violet, { width: 1.8 });
      g.text(0.3, E20(scaleAt(0), true) / 20 + 0.07, 'E(true)', P.cyan, { size: 10 }); g.text(0.3, E20(scaleAt(0), false) / 20 - 0.08, 'E(false)', P.violet, { size: 10 });
      g.vline(clamp(clock.t, 0, 10), P.amber, { alpha: 0.8 });
      lab = L('E(true) 与 E(false) 随标度变化', 'E(true) and E(false) along the scales'); meta = `${L('交点', 'cross')} (1.5, 1.5)`;
    }
    $('pATitle').textContent = lab; $('pAMeta').textContent = fmt(meta);
  }
  function plotB(cv) {
    let cols, rows, title;
    const k = step();
    if (S.scene === 'harm') {
      cols = ['harm(x)', 'repair', 'value', 'identity']; title = L(`逐点核对 · repair = ${REPAIR[S.repair].code}`, `Pointwise · repair = ${REPAIR[S.repair].code}`);
      rows = range(2).map((x) => { const tr = traj(x, S.repair); return { s: `x = ${BN[x]}`, v: [BN[tr[1]], BN[tr[2]], yn(valueBack(S.repair)[x]), yn(idBack(S.repair)[x])], hot: (j) => j === 3 && !idBack(S.repair)[x], cy: (j) => j === 3 && idBack(S.repair)[x] }; });
    } else if (S.scene === 'rollback') {
      cols = ['U', 'L', '(U, L)', L('碰撞', 'collides')]; title = L(`联合记录 · ${LOG[S.log].code}`, `Joint records · ${LOG[S.log].code}`);
      const C = collisions(S.log, 4);
      rows = range(4).map((i) => ({ s: RN[i], v: [String(U(i)), String(LOG[S.log].f(i)), recName(rec(i, S.log)), yn(C.some(([a]) => a === i)).replace('✓', L('是', 'yes')).replace('✗', L('否', 'no'))], used: i < k, hot: (j) => j === 3 && C.some(([a]) => a === i), cy: () => false }));
    } else if (S.scene === 'scale') {
      const s = scaleAt(k); cols = ['a = true', 'a = false']; title = L(`效用 u(d, a) · (α, β) = (${dec(s.a10, 10)}, ${dec(s.b10, 10)})`, `Utility u(d, a) · (α, β) = (${dec(s.a10, 10)}, ${dec(s.b10, 10)})`);
      rows = [true, false].map((d) => ({ s: `d = ${d}`, v: [true, false].map((a) => (util10(s, d, a) ? dec(util10(s, d, a), 10) : '0')), hot: () => false, cy: (j) => prefers(s, d)[0] === (j === 0) }));
      rows.push({ s: 'E(a)', v: [true, false].map((a) => dec(E20(s, a), 20)), hot: () => false, cy: () => false, am: (j) => winner(s) === String(j === 0) || winner(s) === 'tie' });
    } else {
      cols = ['Φ(S)', L('不动', 'fixed'), 'actual']; title = L(`${OPS[S.op].code} · ${carrierName(S.op)}`, `${OPS[S.op].code} · ${carrierName(S.op)}`);
      rows = range(nSub(S.op)).map((Sx) => { const fx = phiOf(S.op, Sx) === Sx, inA = (OPS[S.op].actual || []).includes(Sx); return { s: subName(S.op, Sx), v: [subName(S.op, phiOf(S.op, Sx)), yn(fx), OPS[S.op].actual ? yn(inA) : '—'], used: Sx < k, hot: () => false, cy: (j) => j === 1 && fx }; });
    }
    const n = cols.length, g = kit.plot(cv, { x: [-1.4, n], y: [0, rows.length + 1], pad: [8, 8, 6, 6] });
    cols.forEach((c, i) => g.text(i + 0.5, rows.length + 0.5, c, P.dim, { align: 'center', size: 10.5 }));
    rows.forEach((row, q) => {
      const y = rows.length - 1 - q, used = row.used !== false;
      g.text(-0.15, y + 0.5, row.s, used ? P.ink : P.faint, { align: 'right', size: 10.5 });
      row.v.forEach((v, i) => {
        const col = row.hot(i) ? P.magenta : row.cy(i) ? P.cyan : row.am && row.am(i) ? P.amber : P.lineHot, lit = col !== P.lineHot;
        g.rect(i + 0.06, y + 0.1, i + 0.94, y + 0.9, col, { alpha: used ? (lit ? 0.3 : 0.14) : 0.05 });
        g.text(i + 0.5, y + 0.5, v, used ? (lit ? col : P.ink) : P.faint, { align: 'center', size: 10.5 });
      });
    });
    $('pBTitle').textContent = title; $('pBMeta').textContent = '';
  }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    plotA($('plotA')); plotB($('plotB'));
  }

  /* ---------- words ---------- */
  const LEGEND = {
    harm: [['cy', '与起点相同的个体', 'the same individual as at the start'], ['mg', '换成了另一个个体', 'the other individual'], ['vi', '效用 value', 'value'], ['am', '正在看的一步', 'the step in view']],
    rollback: [['cy', '能区分状态的记录', 'a record that tells the state apart'], ['mg', '碰撞：两个状态，一条记录', 'collision: two states, one record'], ['vi', '约伯的轨迹', "Job's path"], ['am', '刚写入的状态', 'the state just recorded']],
    scale: [['cy', '维度内部的偏好', 'the preference within a doctrine'], ['vi', '权重 1/2 与期望效用', 'weight 1/2 and expected utility'], ['am', '期望效用较大的行动', 'the action with the larger expected utility']],
    fixed: [['cy', '不动点 Φ(S) = S', 'fixed point Φ(S) = S'], ['vi', 'S → Φ(S)', 'S → Φ(S)'], ['dm', '虚线圈：actual', 'dashed ring: actual'], ['am', '正在检查的子集', 'the subset being checked']]
  };
  function drawText() {
    const k = step();
    let big, hud, note, pm, ps;
    if (S.scene === 'harm') {
      const vb = valueBack(S.repair), ib = idBack(S.repair), H = HM(), done = k === 2, nv = vb.filter(Boolean).length, ni = ib.filter(Boolean).length;
      big = L(`修复 · repair = ${REPAIR[S.repair].code}`, `Repair · repair = ${REPAIR[S.repair].code}`);
      hud = k === 0 ? L('两个个体 false 与 true', 'two individuals, false and true') : k === 1 ? L('harm = ¬：两者对调', 'harm = ¬: the two are swapped')
        : L(`效用补回 ${nv}/2 · 身份复原 ${ni}/2`, `value paid back ${nv}/2 · identity restored ${ni}/2`);
      note = k < 2 ? L('创伤 harm = ¬ 把两个个体对调；value 把两者读成同一个 ()，所以看不出变化。', 'The harm ¬ swaps the two individuals; value reads both as the same (), so it sees no change.')
        : S.repair === 'comp' ? L('repair = id 什么也没做：每一点的效用都“补回”了，身份却都是另一个人。这就是定理的反例：补偿成立，复原不成立。', 'repair = id does nothing: at every point the value is "paid back", yet the identity is the other individual. This is the countermodel of the theorem: compensation holds, restoration fails.')
          : L('repair = ¬ 把两者换回来：身份复原，效用随之补回。复原蕴涵补偿，反过来不成立。', 'repair = ¬ swaps them back: identity is restored, and value follows. Restoration implies compensation, not the other way round.');
      pm = [L('效用补回', 'VALUE BACK'), done ? `${nv}/2` : '…']; ps = [L('身份复原', 'IDENTITY BACK'), done ? `${ni}/2` : '…'];
      $('roHmAll').textContent = done ? `value ${yn(nv === 2)} · identity ${yn(ni === 2)}` : '…';
      $('roHmAllSub').innerHTML = done ? ` <span class="nummark">${ni === 2 && nv !== 2 ? '✗' : L('复原 ⇒ 补偿 ✓', 'restore ⇒ compensate ✓')}</span>` : '';
      $('roHmPts').textContent = range(2).map((x) => traj(x, S.repair).slice(0, k + 1).map((v) => BN[v]).join(' → ')).join(' · ');
      $('roHmDefect').innerHTML = `{${H.defectValue.map(([a, b]) => `(${BN[a]}, ${BN[b]})`).join(', ')}} · recover: ${H.recoverValue.works} / ${H.recoverValue.total} <span class="nummark">${(H.recoverValue.works === 0) === (H.defectValue.length > 0) ? L('非空 ⇔ 不可恢复 ✓', 'nonempty ⇔ unrecoverable ✓') : '✗'}</span>`;
      $('roHmClosure').innerHTML = `${H.defectClosure.length ? '≠ ∅' : '∅'} · recover: ${H.recoverClosure.works} / ${H.recoverClosure.total} <span class="nummark">${(H.recoverClosure.works > 0) === (H.defectClosure.length === 0) ? L('空 ⇔ 可恢复 ✓', 'empty ⇔ recoverable ✓') : '✗'}</span>`;
    } else if (S.scene === 'rollback') {
      const C = collisions(S.log, k), RB = rollbackCount(S.log, k), CF = collisions(S.log, 4), RF = rollbackCount(S.log, 4);
      big = L(`回滚 · ${S.log === 'coarse' ? '粗略账本' : '纪念册'} ${LOG[S.log].code}`, `Rollback · ${S.log === 'coarse' ? 'coarse ledger' : 'book of remembrance'} ${LOG[S.log].code}`);
      hud = L(`已写入 ${k}/4 · 碰撞对 ${C.length} · 回滚映射 ${RB.works}/${RB.total}`, `recorded ${k}/4 · colliding pairs ${C.length} · rollback maps ${RB.works}/${RB.total}`);
      note = S.log === 'coarse' ? (k < 2 ? L('粗略账本只记下财富 w，忘了儿女 c。', 'The coarse ledger keeps the wealth w and forgets the children c.') : L('(0, A) 与 (0, B) 写成了同一条记录 (0, 0)：联合记录不是单射，没有一个回滚映射能把两者都找回。', '(0, A) and (0, B) are written as the same record (0, 0): the joint record is not injective, and no rollback map brings both back.'))
        : L('纪念册记下 c：四个状态写成四条不同的记录，联合记录单射，恰有一个回滚映射 R(w, c) = (w, c)。', 'The book of remembrance keeps c: the four states give four different records, the joint record is injective, and there is exactly one rollback map R(w, c) = (w, c).');
      pm = [L('单射', 'INJECTIVE'), yn(C.length === 0)]; ps = [L('回滚映射', 'ROLLBACK MAPS'), String(RB.works)];
      $('roRbInj').textContent = `${yn(C.length === 0)}${k < 4 ? ` (${k}/4)` : ''}`;
      $('roRbInjSub').innerHTML = C.length ? ` · ${C.map(([a, b]) => `${RN[a]}–${RN[b]}`).filter((_, i) => i % 2 === 0).join(' · ')}` : '';
      $('roRbRec').textContent = range(k).map((i) => `${RN[i]} ↦ ${recName(rec(i, S.log))}`).join(' · ') || '—';
      $('roRbR').innerHTML = `${RB.works} / ${RB.total} · ${L('全部写入时', 'with all four')} ${RF.works} <span class="nummark">${(RF.works > 0) === (CF.length === 0) ? L('有回滚 ⇔ 单射 ✓', 'rollback ⇔ injective ✓') : '✗'}</span>`;
      $('roRbJob').innerHTML = `value(1, B) = 1 = value(1, A) ${yn(U(3) === U(2))} · identity (1, B) ≠ (1, A) <span class="nummark">${L('补偿而未复原', 'compensated, not restored')}</span>`;
    } else if (S.scene === 'scale') {
      const s = scaleAt(k), w = winner(s), s0 = scaleAt(0), s10 = scaleAt(10);
      big = L(`标度 · (α, β) = (${dec(s.a10, 10)}, ${dec(s.b10, 10)})`, `Scale · (α, β) = (${dec(s.a10, 10)}, ${dec(s.b10, 10)})`);
      hud = `E(true) = ${dec(E20(s, true), 20)} · E(false) = ${dec(E20(s, false), 20)} · ${w === 'tie' ? L('持平', 'tie') : `${L('选', 'pick')} a = ${w}`}`;
      note = k < 5 ? L('维度 true 偏好 a = true，维度 false 偏好 a = false；α 较大时总评选 true。', 'The doctrine true prefers a = true and the doctrine false prefers a = false; while α is larger, the verdict is true.')
        : k === 5 ? L('α = β = 1.5：两个行动的期望效用相等。', 'α = β = 1.5: the two actions have equal expected utility.')
          : L('每个维度内部的偏好一点没变，只是标度换了：总评翻转为 false。', 'No preference within a doctrine has changed, only the scale: the verdict flips to false.');
      pm = [L('最优', 'OPTIMUM'), w === 'tie' ? L('持平', 'tie') : w]; ps = [L('标度', 'SCALE'), `(${dec(s.a10, 10)}, ${dec(s.b10, 10)})`];
      $('roScE').textContent = `${dec(E20(s, true), 20)} · ${dec(E20(s, false), 20)}`;
      $('roScESub').innerHTML = ` <span class="nummark">${w === 'tie' ? L('持平', 'tie') : `argmax a = ${w}`}</span>`;
      $('roScAB').textContent = `α = ${dec(s.a10, 10)} > 0 · β = ${dec(s.b10, 10)} > 0`;
      $('roScRank').innerHTML = `d = true: ${prefers(s, true)[0]} ≻ ${!prefers(s, true)[0]} · d = false: ${prefers(s, false)[0]} ≻ ${!prefers(s, false)[0]} <span class="nummark">${ranksSame(s, s0) ? L('相同 ✓', 'same ✓') : '✗'}</span>`;
      $('roScFlip').innerHTML = `(2, 1): ${winner(s0)} · (1, 2): ${winner(s10)} <span class="nummark">${winner(s0) !== winner(s10) ? L('相反 ✓', 'opposite ✓') : '✗'}</span>`;
    } else {
      const n = nSub(S.op), fx = fixedUpTo(S.op, k), all = fixedAll(S.op), act = OPS[S.op].actual;
      big = L(`不动点 · ${OPS[S.op].code}`, `Fixed points · ${OPS[S.op].code}`);
      hud = `${L('已检查', 'checked')} ${Math.min(k, n)}/${n} · ${L('不动点', 'fixed')} ${fx.length ? fx.map((Sx) => subName(S.op, Sx)).join(', ') : '—'}`;
      note = S.op === 'compl' ? L('补映射把 ∅ 与 {()} 互换：没有不动点，诠释在两者之间来回摆动。', 'The complement swaps ∅ and {()}: there is no fixed point, and the interpretation oscillates between them.')
        : S.op === 'empty' ? L('常值 ∅ 恰有一个不动点 ∅；而 actual = {{()}} 非空，∅ 不在其中。唯一的不动点也可以不是实在的。', 'The constant ∅ has exactly one fixed point, ∅; actual = {{()}} is nonempty and ∅ is not in it. A unique fixed point need not be actual.')
          : S.op === 'meet' ? L('S ∩ {false} 有两个不动点 ∅ 与 {false}：自洽不等于唯一。本书模型取 actual = {{false, true}}，两个不动点都不在其中。', 'S ∩ {false} has two fixed points, ∅ and {false}: being stable is not being unique. The book models actual as {{false, true}}, and neither fixed point lies in it.')
            : L('S ∪ ∅ = S：每个子集都是不动点。', 'S ∪ ∅ = S: every subset is a fixed point.');
      pm = [L('不动点', 'FIXED'), `${fx.length}${k < n ? '…' : ''}`]; ps = [L('命中实在', 'ACTUAL HIT'), act ? yn(all.some((Sx) => act.includes(Sx))) : '—'];
      $('roFxList').textContent = fx.length ? fx.map((Sx) => subName(S.op, Sx)).join(', ') : '—';
      $('roFxListSub').innerHTML = k >= n ? ` <span class="nummark">${all.length === 0 ? L('没有', 'none') : all.length === 1 ? L('唯一', 'unique') : all.length === n ? L('全部', 'all') : L('不唯一', 'not unique')}</span>` : '';
      $('roFxOp').textContent = `${OPS[S.op].code} · ${carrierName(S.op)} · ${L('子集', 'subsets')} ${n}`;
      $('roFxCount').innerHTML = OPN.map((o) => `${OPS[o].code.replace('Φ(S) = ', '')}: ${fixedAll(o).length}`).join(' · ');
      $('roFxActual').innerHTML = act ? `actual = {${act.map((Sx) => subName(S.op, Sx)).join(', ')}} · ${L('不动点在其中', 'a fixed point in it')} ${yn(all.some((Sx) => act.includes(Sx)))} <span class="nummark">${OPS[S.op].lean ? 'NUM' : 'MODEL'}</span>` : L('本例不设 actual', 'no actual set in this case');
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    $('pillMain').innerHTML = `${pm[0]} <strong>${pm[1]}</strong>`; $('pillSub').innerHTML = `${ps[0]} <strong>${ps[1]}</strong>`;
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail and the scenes ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 0.8, step: 1,
    format: (t, max) => {
      const k = stepOf(t, max);
      if (S.scene === 'harm') return `${['x', 'harm', 'repair'][k]} <small>${k + 1} / 3</small>`;
      if (S.scene === 'rollback') return `${L('已写入 ', 'RECORDED ')}${k} <small>/ 4</small>`;
      if (S.scene === 'scale') { const s = scaleAt(k); return `(${dec(s.a10, 10)}, ${dec(s.b10, 10)}) <small>${k} / 10</small>`; }
      return `${L('已检查 ', 'CHECKED ')}${k} <small>/ ${Math.floor(max + 1e-9)}</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene], st = typeof sc.start === 'function' ? sc.start() : sc.start;
    clock.pause(); clock.rate = sc.rate; clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? st : Math.min(t, clock.max));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    fitClock(t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const repairChips = kit.chips($('repairChips'), 'repair', (v) => { leave(); S.repair = v; paint(); });
  const logChips = kit.chips($('logChips'), 'log', (v) => { leave(); S.log = v; paint(); });
  const opChips = kit.chips($('opChips'), 'op', (v) => { leave(); S.op = v; fitClock(); });
  /** R: the next option of the scene in view (repair, log or map). */
  function cycle() {
    leave();
    if (S.scene === 'harm') { S.repair = S.repair === 'comp' ? 'rest' : 'comp'; repairChips.set(S.repair, true); paint(); }
    else if (S.scene === 'rollback') { S.log = S.log === 'coarse' ? 'sacred' : 'coarse'; logChips.set(S.log, true); paint(); }
    else if (S.scene === 'fixed') { S.op = OPN[(OPN.indexOf(S.op) + 1) % OPN.length]; opChips.set(S.op, true); fitClock(); }
  }
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('harm'); }, 2: () => { leave(); setScene('rollback'); }, 3: () => { leave(); setScene('scale'); }, 4: () => { leave(); setScene('fixed'); }, r: cycle });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    compensate: { scene: 'harm', repair: 'comp', at: 2, play: true, from: 0, still: 'end' },
    restore: { scene: 'harm', repair: 'rest', at: 2, play: true, from: 0, still: 'end' },
    job: { scene: 'rollback', log: 'coarse', at: 4, play: true, from: 0, still: 'end' },
    memorial: { scene: 'rollback', log: 'sacred', at: 4, play: true, from: 0, still: 'end' },
    scale: { scene: 'scale', at: 10, play: true, from: 0, still: 'end' },
    twofixed: { scene: 'fixed', op: 'meet', at: 4, play: true, from: 0, still: 'end' },
    gap: { scene: 'fixed', op: 'empty', at: 2, play: true, from: 0, still: 'end' }
  };
  const NOTES = {
    compensate: ['X = Bool 上两个不可互换的个体。harm = ¬ 把两者对调，repair = id 什么也不做。value 是到 Unit 的常值，每一点都“补回”了；identity 却在每一点都换成了另一个。这是定理里的反例。', 'Two individuals on X = Bool who cannot stand in for each other. harm = ¬ swaps them, and repair = id does nothing. value is constant into Unit, so at every point it is "paid back"; identity is the other individual at every point. This is the countermodel of the theorem.'],
    restore: ['同一个创伤，换成 repair = ¬：两个个体都换回来，身份复原，效用也随之补回。复原蕴涵补偿。', 'The same harm with repair = ¬: both individuals are swapped back, identity is restored, and value follows. Restoration implies compensation.'],
    job: ['约伯 (1, A) → (0, A) → (1, B)：财富 w 补回了，儿女 c 换了一代。粗略账本 L = 0 只记 w：(0, A) 与 (0, B)、(1, A) 与 (1, B) 写成同一条记录，4 个有序碰撞对，16 个候选回滚映射一个也不成立。', 'Job (1, A) → (0, A) → (1, B): the wealth w is paid back, the children c are a new generation. The coarse ledger L = 0 keeps only w: (0, A) and (0, B), and (1, A) and (1, B), get the same record; 4 ordered colliding pairs, and none of the 16 candidate rollback maps works.'],
    memorial: ['纪念册 L = c 记下儿女是哪一代：四个状态写成四条不同的记录，联合记录单射，256 个候选里恰有一个回滚映射。', 'The book of remembrance L = c keeps which generation the children are: the four states give four different records, the joint record is injective, and exactly one of the 256 candidate rollback maps works.'],
    scale: ['两个等权维度：true 维度偏好 a = true，false 维度偏好 a = false。标度从 (2, 1) 移到 (1, 2)，各维的偏好不变，期望效用的最优行动从 true 翻成 false，在 (1.5, 1.5) 处持平。', 'Two equally weighted doctrines: the doctrine true prefers a = true, the doctrine false prefers a = false. As the scale moves from (2, 1) to (1, 2), the preferences within each doctrine stay the same, while the action with the larger expected utility flips from true to false, with a tie at (1.5, 1.5).'],
    twofixed: ['𝒫(Bool) 上 Φ(S) = S ∩ {false}：逐个检查四个子集，∅ 与 {false} 都是不动点，{true} 与 {false, true} 被送到 ∅ 与 {false}。不动点存在但不唯一，也都不是本书模型取的 {false, true}。', 'Φ(S) = S ∩ {false} on 𝒫(Bool): checking the four subsets in turn, ∅ and {false} are both fixed, while {true} and {false, true} are sent to ∅ and {false}. Fixed points exist but are not unique, and neither is {false, true}, the set the book models as actual.'],
    gap: ['𝒫(Unit) 上的常值映射 Φ(S) = ∅：∅ 是唯一不动点，{()} 被送到 ∅。actual = {{()}} 非空，唯一的不动点 ∅ 不在其中。', 'The constant map Φ(S) = ∅ on 𝒫(Unit): ∅ is the unique fixed point, and {()} is sent to ∅. actual = {{()}} is nonempty, and the unique fixed point ∅ is not in it.']
  };
  const FIGURE_NOTES = {
    compensate: ['效用每一点都补回了，身份每一点都换了。', 'Value paid back at every point, identity swapped at every point.'],
    restore: ['repair = ¬：身份复原，效用随之补回。', 'repair = ¬: identity restored, and value follows.'],
    job: ['粗略账本：两对状态共用一条记录，无法回滚。', 'The coarse ledger: two pairs of states share a record, and there is no rollback.'],
    memorial: ['纪念册：四条记录各不相同，恰有一个回滚映射。', 'The book of remembrance: four different records, exactly one rollback map.'],
    scale: ['偏好不变，标度一换，最优行动翻转。', 'The same preferences, another scale, the opposite optimum.'],
    twofixed: ['S ∩ {false} 有两个不动点。', 'S ∩ {false} has two fixed points.'],
    gap: ['唯一的不动点 ∅ 不在 actual 中。', 'The unique fixed point ∅ is not in actual.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.repair) { S.repair = p.repair; repairChips.set(p.repair, true); }
    if (p.log) { S.log = p.log; logChips.set(p.log, true); }
    if (p.op) { S.op = p.op; opChips.set(p.op, true); }
    setScene(p.scene, p.at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(p.from || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、拖时间轴、换修复方案、记忆日志或算子。随时可以再选一张卡。', 'Free play: switch scenes, scrub the rail, change the repair, the memory log or the map. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.RA_DEBUG = {
    get state() { return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, step: step(), repair: S.repair, log: S.log, op: S.op }; },
    names: { bool: BN, rollback: RN, ops: OPN },
    harm: () => Object.assign({ traj: { comp: range(2).map((x) => traj(x, 'comp')), rest: range(2).map((x) => traj(x, 'rest')) }, valueBack: { comp: valueBack('comp'), rest: valueBack('rest') }, idBack: { comp: idBack('comp'), rest: idBack('rest') } }, HM()),
    rollback: () => Object.fromEntries(['coarse', 'sacred'].map((lg) => [lg, { records: range(4).map((i) => rec(i, lg)), collisions: collisions(lg, 4), counts: range(5).map((j) => rollbackCount(lg, j)) }])),
    scale: () => range(11).map((j) => { const s = scaleAt(j); return { a10: s.a10, b10: s.b10, Et20: E20(s, true), Ef20: E20(s, false), winner: winner(s), prefTrue: prefers(s, true), prefFalse: prefers(s, false), ranksSame: ranksSame(s, scaleAt(0)) }; }),
    fixed: () => Object.fromEntries(OPN.map((o) => [o, { carrier: OPS[o].carrier, phi: range(nSub(o)).map((Sx) => phiOf(o, Sx)), fixed: fixedAll(o), actual: OPS[o].actual, names: range(nSub(o)).map((Sx) => subName(o, Sx)) }])),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t)
  };
  window.TRV_THUMB = () => { setScene('harm', 2); paint.now(); };
  cards.pick(cards.initial('compensate'));
  booting = false;
  paint();
})();
