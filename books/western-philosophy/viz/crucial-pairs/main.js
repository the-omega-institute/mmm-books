/* CRUCIAL//PAIRS · 关键对子: which experiments settle a question, and how many tests it takes, in two scenes.
     pairs     candidate models as discs, the fibres of a baseline readout as shaded frames, and a line for every pair
               inside a frame whose targets differ (the pairs the baseline leaves open). The rail applies the selected
               experiments one at a time, in the order they were added; a line turns from dashed magenta (open) to solid
               cyan once some applied experiment reads its two ends differently. Three worlds from chapter 5: Fin 3 with
               changeX, changeY (§5.1–5.2), the four Duhem–Quine bundles (§5.1 example), the four clinical states (§5.2).
     adaptive  the three states none, some false, some true with the prior (1 − 2ε, ε, ε); the rail sends them through
               the early-stopping tree one by one and tallies prior-weighted numbers of tests against the static design.
   Definitions follow trureturing: unresolved pairs {i, j} with baseline i = baseline j and target i ≠ target j; the
   separation set of e is those pairs that e reads differently; defectRelation and Carry are the same pairs for the
   evidence q and the targets T or q ∘ do_X. Masses are exact integers in hundredths (ε = e / 100).
   Colours: magenta = an open pair (a Duhem–Quine witness, a transport defect, a carry pair); cyan = cut, told apart;
   violet = the micro intervention; amber = the current step or pick. Read-only probe: CP_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const smooth = TRV.smooth;

  /* ---------- the three worlds of the pair-cover scene ---------- */
  const WORLDS = {
    fin3: {
      states: ['0', '1', '2'], sub: [['无效应', 'no effect'], ['X 路径', 'X path'], ['Y 路径', 'Y path']],
      pos: [[0.5, 0], [0.08, 1], [0.92, 1]],
      baseline: { short: 'base', val: ['b₀', 'b₀', 'b₀'] },
      targets: { id: { short: 'm', name: ['模型本身 m', 'the model m'], val: ['0', '1', '2'], identity: true } },
      exps: [
        { id: 'cx', short: 'changeX', name: ['<span class="keepcase">changeX</span>：读 m = 1', '<span class="keepcase">changeX</span>: reads m = 1'], val: ['F', 'T', 'F'] },
        { id: 'cy', short: 'changeY', name: ['<span class="keepcase">changeY</span>：读 m = 2', '<span class="keepcase">changeY</span>: reads m = 2'], val: ['F', 'F', 'T'] }
      ],
      def: { target: 'id', sel: ['cx', 'cy'] }
    },
    bundle: {
      states: ['x₁', 'x₂', 'x₃', 'x₄'], sub: [['W · a₀', 'W · a₀'], ['W · a₁', 'W · a₁'], ['C · a₀', 'C · a₀'], ['C · a₁', 'C · a₁']],
      pos: [[0, 0], [1, 0], [0, 1], [1, 1]],
      baseline: { short: 'base', val: ['1', '1', '1', '1'] },
      targets: {
        h: { short: 'h', name: ['核心假说 h', 'core hypothesis h'], val: ['W', 'W', 'C', 'C'] },
        full: { short: 'x', name: ['整个捆绑', 'the whole bundle'], val: ['x₁', 'x₂', 'x₃', 'x₄'], identity: true }
      },
      exps: [
        { id: 'e1', short: 'e₁', name: ['<span class="keepcase">e₁</span> 水中光速', '<span class="keepcase">e₁</span> light in water'], val: ['1', '1', '0', '1'] },
        { id: 'e2', short: 'e₂', name: ['<span class="keepcase">e₂</span> 辅设校准', '<span class="keepcase">e₂</span> calibration'], val: ['0', '1', '0', '0'] },
        { id: 'e3', short: 'e₃', name: ['<span class="keepcase">e₃</span> 相位干涉', '<span class="keepcase">e₃</span> interference'], val: ['1', '1', '0', '0'] },
        { id: 'e2p', short: 'e₂′', name: ['<span class="keepcase">e₂′</span> 改后的校准', '<span class="keepcase">e₂′</span> revised calibration'], val: ['0', '1', '0', '1'] }
      ],
      def: { target: 'h', sel: ['e1', 'e2'] }
    },
    clinic: {
      states: ['s₁', 's₂', 's₃', 's₄'], sub: [['(0, 0)', '(0, 0)'], ['(0, 1)', '(0, 1)'], ['(1, 0)', '(1, 0)'], ['(1, 1)', '(1, 1)']],
      pos: [[0, 0], [1, 0], [0, 1], [1, 1]],
      baseline: { short: 'q', val: ['0', '0', '1', '1'] },
      targets: {
        dose: { short: 'T_{dose}', name: ['给药方向 <span class="keepcase">T<sub>dose</sub> = b</span>', 'dose <span class="keepcase">T<sub>dose</sub> = b</span>'], val: ['0', '0', '1', '1'] },
        eff: { short: 'T_{eff}', name: ['外部疗效 <span class="keepcase">T<sub>eff</sub> = b ⊕ u</span>', 'external effect <span class="keepcase">T<sub>eff</sub> = b ⊕ u</span>'], val: ['0', '1', '1', '0'] },
        carry: { short: 'q∘do_{X}', name: ['干预后读数 <span class="keepcase">q(do<sub>X</sub> s)</span>', 'reading after <span class="keepcase">do<sub>X</sub></span>, <span class="keepcase">q(do<sub>X</sub> s)</span>'], val: ['0', '1', '1', '1'] }
      },
      exps: [{ id: 'u', short: 'u', name: ['补测 u', 'also measure u'], val: ['0', '1', '0', '1'] }],
      doX: [0, 3, 2, 3],   // do_X(b, u) = (b ∨ u, u): s₂ = (0, 1) ↦ (1, 1) = s₄, the others stay
      def: { target: 'eff', sel: ['u'] }
    }
  };
  /* ---------- the adaptive scene: Option Bool in the order none, some false, some true ---------- */
  const ST = [
    { name: 'none', r1: true, r2: false },
    { name: 'some false', r1: false, r2: false },
    { name: 'some true', r1: false, r2: true }
  ];
  const TF = (b) => (b ? 'T' : 'F');
  const staticT = (s) => [s.r1, s.r2];
  const adaptT = (s) => (s.r1 ? [true] : [false, s.r2]);
  const showT = (tr) => `[${tr.map(TF).join(', ')}]`;

  /* ---------- state ---------- */
  const S = { scene: 'pairs', world: 'bundle', target: 'h', sel: ['e1', 'e2'], pick: null, eps: 10 };
  let geo = {};
  const W = () => WORLDS[S.world];
  const N = () => W().states.length;
  const edef = (id) => W().exps.find((e) => e.id === id);
  const base = (i) => W().baseline.val[i];
  const tgt = (i) => W().targets[S.target].val[i];
  const rd = (id, i) => edef(id).val[i];
  const PAIRS = () => { const out = [], n = N(); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j]); return out; };
  const isU = ([i, j]) => base(i) === base(j) && tgt(i) !== tgt(j);
  const U = () => PAIRS().filter(isU);
  /** The applied experiments (the first k of the selection) that read i and j differently. */
  const cutters = (i, j, k) => S.sel.slice(0, k).filter((id) => rd(id, i) !== rd(id, j));
  const openAt = (k) => U().filter(([i, j]) => cutters(i, j, k).length === 0);
  const sepSet = (id) => U().filter(([i, j]) => rd(id, i) !== rd(id, j));
  /** The left side of the criterion, by its definition: equal baseline and equal joint readout force equal targets. */
  function determines(k) {
    for (const [i, j] of PAIRS()) if (base(i) === base(j) && S.sel.slice(0, k).every((id) => rd(id, i) === rd(id, j)) && tgt(i) !== tgt(j)) return false;
    return true;
  }
  const joint = (i, k) => S.sel.slice(0, k).map((id) => rd(id, i));
  function capacity(k) {
    const n = N(), outs = new Set(W().states.map((_, i) => joint(i, k).join('|'))), prod = S.sel.slice(0, k).reduce((a, id) => a * new Set(edef(id).val).size, 1);
    let lb = 0; while (2 ** lb < n) lb++;
    return { n, distinct: outs.size, injective: outs.size === n, prod, lb, k };
  }
  const pairName = ([i, j]) => `{${W().states[i]}, ${W().states[j]}}`;
  const plain = (s) => s.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');

  /* ---------- adaptive: exact sums in hundredths ---------- */
  const masses = () => [100 - 2 * S.eps, S.eps, S.eps];
  const expH = (lenOf) => masses().reduce((a, m, s) => a + m * lenOf(ST[s]).length, 0);   // in hundredths
  const injective = (f) => new Set(ST.map((s) => showT(f(s)))).size === ST.length;
  const fmtH = (h) => (h % 100 === 0 ? String(h / 100) : h % 10 === 0 ? (h / 100).toFixed(1) : (h / 100).toFixed(2));

  /* ---------- the rail per scene ---------- */
  const SC = {
    pairs: { max: () => Math.max(S.sel.length, 1e-9), rate: () => 1.1, start: () => S.sel.length },
    adaptive: { max: () => 3, rate: () => 0.9, start: () => 3 }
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
      ctx.fillStyle = TRV.alpha(P.stage, 0.9); ctx.fillRect(px, y - h / 2, w, h); ctx.strokeStyle = TRV.alpha(color, 0.65); ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, y - h / 2 + 0.5, w - 1, h - 1);
    }
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** Canvas text with subscripts written as _{…}; centred, left- or right-aligned at (x, y). */
  function textS(ctx, str, x, y, color, o) {
    o = o || {};
    const size = o.size || 11, runs = str.split(/(_\{[^}]*\})/).filter(Boolean).map((t) => (t.startsWith('_{') ? { t: t.slice(2, -1), sub: true } : { t, sub: false }));
    const font = (r) => `${o.weight ? o.weight + ' ' : ''}${r.sub ? Math.round(size * 0.72) : size}px ${face(o.face)}`;
    let w = 0; for (const r of runs) { ctx.font = font(r); r.w = ctx.measureText(r.t).width; w += r.w; }
    let px = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    ctx.textAlign = 'left'; ctx.textBaseline = o.base || 'middle'; ctx.fillStyle = color; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    for (const r of runs) { ctx.font = font(r); ctx.fillText(r.t, px, y + (r.sub ? size * 0.3 : 0)); px += r.w; }
    ctx.globalAlpha = 1;
  }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function glowStroke(ctx, color, width, draw) {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.shadowColor = color; ctx.shadowBlur = 10; draw(); ctx.stroke(); ctx.shadowBlur = 0;
  }
  function arrowHead(ctx, x, y, ang, size, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.42), y - size * Math.sin(ang - 0.42)); ctx.lineTo(x - size * Math.cos(ang + 0.42), y - size * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
  }

  /* ---------- scene: pairs ---------- */
  /** Node centres in the graph box: rows at the top and the bottom, the width kept within 1.6 × the height. */
  function nodes(gb, r, words) {
    const yT = gb.y + r + (words ? 50 : 12), yB = gb.y + gb.h - r - (words ? 46 : 12), span = Math.max(40, yB - yT);
    const half = Math.min((gb.w - 2 * r - (words ? 70 : 20)) / 2, span * 0.8), cx = gb.x + gb.w / 2;
    return W().pos.map(([u, v]) => [cx + (u - 0.5) * 2 * half, yT + v * span]);
  }
  function drawGraph(ctx, gb, words, k, f) {
    const w = W(), n = N(), kmax = S.sel.length, stacked = new Set(w.baseline.val).size > 1;
    // two baseline fibres one above the other need room for both frames and their labels between the rows
    const r = clamp(Math.min(Math.min(gb.w, gb.h) * 0.068, words && stacked ? (gb.h - 186) / 4 : 99), 9, 27), V = nodes(gb, r, words);
    const cx = V.reduce((a, p) => a + p[0], 0) / n, cy = V.reduce((a, p) => a + p[1], 0) / n;
    geo.nodes = V; geo.edges = [];
    // the baseline fibres
    const fib = new Map(); w.states.forEach((_, i) => { const b = base(i); if (!fib.has(b)) fib.set(b, []); fib.get(b).push(i); });
    for (const [b, mem] of fib) {
      const xs = mem.map((i) => V[i][0]), ys = mem.map((i) => V[i][1]), padX = r + (words ? 30 : 10), top = Math.min(...ys) - r - (words ? 42 : 8), bot = Math.max(...ys) + r + (words ? 40 : 8);
      const lo = Math.min(...xs) - padX, hi = Math.max(...xs) + padX;
      rrect(ctx, lo, top, hi - lo, bot - top, 14); ctx.fillStyle = TRV.alpha(P.sigma, 0.06); ctx.fill(); ctx.strokeStyle = TRV.alpha(P.sigma, 0.45); ctx.lineWidth = 1.2; ctx.setLineDash([2, 4]); ctx.stroke(); ctx.setLineDash([]);
      if (words) text(ctx, fib.size > 1 ? `${w.baseline.short} = ${b}` : L(`基线全同 · ${w.baseline.short} = ${b}`, `one baseline reading · ${w.baseline.short} = ${b}`), lo + 16, top, P.dim, { size: 10.5, face: 'body', plate: true });
    }
    // the micro intervention (clinic, target q ∘ do_X)
    if (w.doX && S.target === 'carry') {
      w.doX.forEach((to, i) => {
        if (to === i) return;
        const [x1, y1] = V[i], [x2, y2] = V[to], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1;
        let nx = -dy / d, ny = dx / d; if ((mx - cx) * nx + (my - cy) * ny < 0) { nx = -nx; ny = -ny; }
        const bend = Math.min(34, d * 0.18), qx = mx + nx * bend, qy = my + ny * bend;
        const a0 = Math.atan2(qy - y1, qx - x1), a1 = Math.atan2(y2 - qy, x2 - qx);
        const sx = x1 + Math.cos(a0) * (r + 4), sy = y1 + Math.sin(a0) * (r + 4), ex = x2 - Math.cos(a1) * (r + 5), ey = y2 - Math.sin(a1) * (r + 5);
        ctx.strokeStyle = P.violet; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke(); ctx.globalAlpha = 1;
        arrowHead(ctx, ex, ey, a1, 11, P.violet);
        if (words) textS(ctx, 'do_{X}', mx - nx * 12, my - ny * 12, P.violet, { align: nx >= 0 ? 'right' : 'left', size: 12.5, weight: 600 });
      });
    }
    // the pairs inside each fibre
    const cur = k < kmax ? S.sel[k] : null;
    let through = 0;   // edges through the centre (the diagonals of a square) take their labels at alternate ends
    for (const [i, j] of PAIRS()) {
      if (base(i) !== base(j)) continue;
      const [x1, y1] = V[i], [x2, y2] = V[j], d = Math.hypot(x2 - x1, y2 - y1) || 1, ux = (x2 - x1) / d, uy = (y2 - y1) / d;
      const a = [x1 + ux * (r + 3), y1 + uy * (r + 3)], b = [x2 - ux * (r + 3), y2 - uy * (r + 3)];
      const line = () => { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); };
      const picked = S.pick && S.pick[0] === i && S.pick[1] === j;
      geo.edges.push({ i, j, x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
      if (picked) { glowStroke(ctx, P.amber, 7, line); }
      if (!isU([i, j])) {   // the same target: nothing to settle
        ctx.strokeStyle = P.dim; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.2; ctx.setLineDash([2, 5]); line(); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        continue;
      }
      const cut = cutters(i, j, k), now = cut.length === 0 && cur && rd(cur, i) !== rd(cur, j) ? f : 0;
      // label place: the midpoint pushed away from the centre, or a third of the way along an edge through the centre
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, off = Math.hypot(mx - cx, my - cy);
      const lam = off < 6 ? (through++ % 2 ? 0.73 : 0.27) : 0.5, lx0 = a[0] + (b[0] - a[0]) * lam, ly0 = a[1] + (b[1] - a[1]) * lam;
      const lx = off < 6 ? lx0 : lx0 + (mx - cx) / off * 16, ly = off < 6 ? ly0 : ly0 + (my - cy) / off * 16;
      if (cut.length) {
        ctx.strokeStyle = P.cyan; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.95; line(); ctx.stroke(); ctx.globalAlpha = 1;
        if (words) text(ctx, cut.map((id) => edef(id).short).join(' · '), lx, ly, P.cyan, { align: 'center', size: 11.5, weight: 600, plate: true });
      } else {
        ctx.strokeStyle = P.magenta; ctx.lineWidth = 2.6; ctx.globalAlpha = 0.95 * (1 - now); ctx.setLineDash([8, 6]); line(); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
        if (now > 0) { ctx.globalAlpha = now; glowStroke(ctx, P.amber, 2.8, line); ctx.globalAlpha = 1; }
        if (words) {
          if (now > 0.02) text(ctx, edef(cur).short, lx, ly, P.amber, { align: 'center', size: 11.5, weight: 600, plate: true });
          else text(ctx, L('未切开', 'open'), lx, ly, P.magenta, { align: 'center', size: 11, weight: 600, plate: true });
        }
      }
    }
    // the models
    const tdef = w.targets[S.target];
    V.forEach(([x, y], i) => {
      const picked = S.pick && S.pick.includes(i);
      ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU); ctx.fillStyle = TRV.alpha(P.sigma, 0.16); ctx.fill();
      ctx.strokeStyle = P.sigma; ctx.lineWidth = 1.8; ctx.stroke();
      if (picked) { ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, r + 5, 0, kit.TAU); ctx.stroke(); ctx.shadowBlur = 0; }
      if (!words) return;
      text(ctx, w.states[i], x, y, P.ink, { align: 'center', size: clamp(r * 0.72, 11, 17), weight: 600 });
      // labels go above a node of the top row and below one of the bottom row, away from the lines between the rows
      const up = w.pos[i][1] === 0, s1 = up ? -1 : 1;
      text(ctx, L(w.sub[i][0], w.sub[i][1]), x, y + s1 * (r + (up ? 26 : 11)), P.dim, { align: 'center', size: 10.5, face: 'body', halo: true });
      if (!tdef.identity) textS(ctx, `${tdef.short} = ${tdef.val[i]}`, x, y + s1 * (r + (up ? 11 : 26)), P.sigma, { align: 'center', size: 11.5, weight: 600 });
    });
  }
  function drawTable(ctx, tb, k, f) {
    const w = W(), n = N(), kmax = S.sel.length, tdef = w.targets[S.target], open = openAt(k), inOpen = new Set(open.flat());
    const cols = [{ kind: 'state', u: 0.8 }, { kind: 'target', u: 1.15 }, { kind: 'base', u: 0.9 }].concat(w.exps.map((e) => ({ kind: 'exp', e, u: e.short.length > 4 ? 1.45 : 0.85 }))).concat([{ kind: 'joint', u: 0.5 + 0.42 * Math.max(1, kmax) }]);
    const tu = cols.reduce((a, c) => a + c.u, 0), cw = Math.min(tb.w / tu, 70), hdr = 26, rh = clamp((tb.h - hdr - 8) / n, 16, 34);
    const tw = cw * tu, x0 = tb.x + Math.max(0, (tb.w - tw) / 2), y0 = tb.y + Math.max(0, (tb.h - hdr - n * rh) / 2), size = clamp(rh * 0.42, 10, 13);
    geo.table = { x: x0, y: y0 + hdr, rh, n };
    const pos = []; let acc = x0; for (const c of cols) { pos.push(acc + c.u * cw / 2); acc += c.u * cw; }
    const expState = (id) => { const o = S.sel.indexOf(id); return o < 0 ? 'off' : o < k ? 'on' : o === k && f > 0 ? 'now' : 'wait'; };
    const colColor = { on: P.ink, now: P.amber, wait: P.dim, off: P.faint };
    // header
    cols.forEach((c, ci) => {
      const x = pos[ci], y = y0 + hdr / 2;
      if (c.kind === 'target') textS(ctx, tdef.short, x, y, P.sigma, { align: 'center', size: 11.5, weight: 600 });
      else if (c.kind === 'base') text(ctx, w.baseline.short, x, y, P.dim, { align: 'center', size: 11.5 });
      else if (c.kind === 'exp') { const st = expState(c.e.id), o = S.sel.indexOf(c.e.id); text(ctx, c.e.short, x, y, colColor[st], { align: 'center', size: 11.5, weight: st === 'off' ? 400 : 600 }); if (o >= 0) text(ctx, String(o + 1), x, y - 11, colColor[st], { align: 'center', size: 8.5 }); }
      else if (c.kind === 'joint') text(ctx, L('联合读出', 'joint'), x, y, P.ink, { align: 'center', size: 11, face: 'body' });
    });
    ctx.strokeStyle = TRV.alpha(P.lineHot, 0.9); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, y0 + hdr); ctx.lineTo(x0 + tw, y0 + hdr); ctx.stroke();
    // the column of the experiment being added
    if (k < kmax && f > 0) {
      const ci = cols.findIndex((c) => c.kind === 'exp' && c.e.id === S.sel[k]);
      if (ci >= 0) { ctx.strokeStyle = P.amber; ctx.globalAlpha = 0.8; ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]); ctx.strokeRect(pos[ci] - cols[ci].u * cw / 2 + 2, y0 + 2, cols[ci].u * cw - 4, hdr + n * rh - 4); ctx.setLineDash([]); ctx.globalAlpha = 1; }
    }
    for (let i = 0; i < n; i++) {
      const y = y0 + hdr + i * rh + rh / 2, picked = S.pick && S.pick.includes(i);
      if (picked) { ctx.strokeStyle = P.amber; ctx.lineWidth = 1.4; ctx.strokeRect(x0 + 0.5, y - rh / 2 + 1.5, tw - 1, rh - 3); }
      cols.forEach((c, ci) => {
        const x = pos[ci];
        if (c.kind === 'state') text(ctx, w.states[i], x, y, P.ink, { align: 'center', size, weight: 600 });
        else if (c.kind === 'target') text(ctx, tdef.val[i], x, y, P.sigma, { align: 'center', size });
        else if (c.kind === 'base') text(ctx, base(i), x, y, P.dim, { align: 'center', size });
        else if (c.kind === 'exp') { const st = expState(c.e.id); text(ctx, c.e.val[i], x, y, colColor[st], { align: 'center', size, alpha: st === 'off' ? 0.7 : 1 }); }
        else { const jt = joint(i, k); text(ctx, jt.length ? `(${jt.join(', ')})` : '()', x, y, inOpen.has(i) ? P.magenta : P.cyan, { align: 'center', size, weight: 600 }); }
      });
    }
  }
  function drawPairs(ctx, bx, words) {
    const kmax = S.sel.length, k = Math.min(step(), kmax), f = k < kmax ? smooth(frac()) : 0, wide = bx.w >= 600;
    const gw = wide ? bx.w * 0.54 : bx.w, gh = wide ? bx.h : Math.max(120, bx.h * 0.6);
    drawGraph(ctx, { x: bx.x, y: bx.y, w: gw, h: gh }, words, k, f);
    geo.table = null;
    if (words) drawTable(ctx, wide ? { x: bx.x + gw + 20, y: bx.y, w: bx.w - gw - 20, h: bx.h } : { x: bx.x, y: bx.y + gh + 6, w: bx.w, h: bx.h - gh - 6 }, k, f);
  }

  /* ---------- scene: adaptive ---------- */
  const TREE = { R: [0.5, 0.1], A: [0.17, 0.62], B: [0.72, 0.42], C: [0.52, 0.9], D: [0.9, 0.9] };
  const PATH = [['R', 'A'], ['R', 'B', 'C'], ['R', 'B', 'D']];
  const LEAF = ['A', 'C', 'D'];
  function drawTree(ctx, tb, words, k, f) {
    const m = masses(), at = (key) => [tb.x + TREE[key][0] * tb.w, tb.y + TREE[key][1] * tb.h];
    const bw = clamp(tb.w * 0.31, 84, 160), bh = clamp(tb.h * 0.15, 28, 48);
    const mass = { RA: m[0], RB: m[1] + m[2], BC: m[1], BD: m[2] };
    const ans = { RA: 'T', RB: 'F', BC: 'F', BD: 'T' };
    const curPath = k < 3 ? PATH[k] : null, onCur = (p, q) => curPath && curPath.some((x, i) => x === p && curPath[i + 1] === q);
    for (const key of ['RA', 'RB', 'BC', 'BD']) {
      const [p, q] = [key[0], key[1]], [x1, y1] = at(p), [x2, y2] = at(q), wid = 1.5 + 15 * mass[key] / 100, hot = onCur(p, q);
      ctx.strokeStyle = hot ? P.amber : P.cyan; ctx.globalAlpha = hot ? 0.95 : 0.55; ctx.lineWidth = wid; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1 + bh / 2); ctx.lineTo(x2, y2 - bh / 2); ctx.stroke(); ctx.globalAlpha = 1; ctx.lineCap = 'butt';
      if (words) {
        const t1 = 0.22, ax = x1 + (x2 - x1) * t1, ay = y1 + bh / 2 + (y2 - bh / 2 - y1 - bh / 2) * t1;
        text(ctx, ans[key], ax + (x2 < x1 ? -12 : 12), ay, hot ? P.amber : P.ink, { align: 'center', size: 12, weight: 700, halo: true });
        const mx = (x1 + x2) / 2, my = (y1 + bh / 2 + y2 - bh / 2) / 2;
        text(ctx, fmtH(mass[key]), mx + (x2 < x1 ? -16 : 16), my, hot ? P.amber : P.dim, { align: x2 < x1 ? 'right' : 'left', size: 11.5, halo: true });
      }
    }
    geo.leaves = [];
    const box = (key, label, sub, color, hot, done) => {
      const [x, y] = at(key);
      rrect(ctx, x - bw / 2, y - bh / 2, bw, bh, 8); ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fill();
      ctx.strokeStyle = hot ? P.amber : color; ctx.lineWidth = hot ? 2.2 : 1.4; if (hot) { ctx.shadowColor = P.amber; ctx.shadowBlur = 10; } ctx.stroke(); ctx.shadowBlur = 0;
      if (words) {
        text(ctx, label, x, sub ? y - bh * 0.18 : y, hot ? P.amber : P.ink, { align: 'center', size: clamp(bh * 0.32, 10, 13), weight: 600, face: 'body' });
        if (sub) text(ctx, sub, x, y + bh * 0.24, done ? P.cyan : P.dim, { align: 'center', size: clamp(Math.min(bh * 0.26, bw / 13), 9, 11) });
      }
    };
    box('R', L('r₁：isNone？', 'r₁: isNone?'), null, P.sigma, k < 3 && f < 0.5, false);
    box('B', L('r₂：some true？', 'r₂: some true?'), null, P.sigma, k > 0 && k < 3 && f >= 0.5, false);
    LEAF.forEach((key, s) => {
      const tr = adaptT(ST[s]), done = s < k, hot = s === k && f > 0.92;
      box(key, ST[s].name, `${showT(tr)} · ${L(`${tr.length} 次`, `${tr.length} test${tr.length > 1 ? 's' : ''}`)}`, done ? P.cyan : P.lineHot, hot, done);
      const [x, y] = at(key); geo.leaves.push({ s, x: x - bw / 2, y: y - bh / 2, w: bw, h: bh });
    });
    if (curPath && f > 0) {   // the token runs along the current state's path
      const pts = curPath.map(at), segs = pts.length - 1, u = clamp(f * 1.08, 0, 1) * segs, si = Math.min(segs - 1, Math.floor(u)), v = u - si;
      const [x1, y1] = pts[si], [x2, y2] = pts[si + 1], x = x1 + (x2 - x1) * v, y = (y1 + bh / 2) + ((y2 - bh / 2) - (y1 + bh / 2)) * v;
      ctx.fillStyle = P.amber; ctx.shadowColor = P.amber; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(x, y, 6.5, 0, kit.TAU); ctx.fill(); ctx.shadowBlur = 0;
    }
  }
  function drawTally(ctx, tb, words, k) {
    const m = masses(), rows = [
      { key: 'static', name: L('静态：两项都做', 'static: both tests'), len: (s) => staticT(s).length, color: P.sigma },
      { key: 'adaptive', name: L('自适应：先问 isNone', 'adaptive: isNone first'), len: (s) => adaptT(s).length, color: P.cyan }
    ];
    const lab = words ? 22 : 4, barH = clamp(tb.h * 0.12, 14, 30), gap = words ? barH + 40 : barH + 16, x0 = tb.x + 4, scale = (tb.w - (words ? 60 : 12)) / 2;
    const top = tb.y + Math.max(0, (tb.h - (2 * gap + (words ? 110 : 0))) / 2);
    rows.forEach((row, ri) => {
      const y = top + ri * gap + lab;
      if (words) text(ctx, row.name, x0, y - 12, P.ink, { size: 11.5, face: 'body', weight: 600 });
      ctx.strokeStyle = TRV.alpha(P.lineHot, 0.9); ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y + 0.5, 2 * scale, barH);
      let acc = 0;
      ST.forEach((s, si) => {
        if (si >= k) return;
        const h = m[si] * row.len(s), wpx = h / 100 * scale;
        ctx.fillStyle = row.color; ctx.globalAlpha = si === 0 ? 0.75 : 0.45; ctx.fillRect(x0 + acc + 1, y + 2, Math.max(0, wpx - 2), barH - 3); ctx.globalAlpha = 1;
        if (words && wpx > 34) text(ctx, fmtH(h), x0 + acc + wpx / 2, y + barH / 2 + 0.5, P.stage, { align: 'center', size: 10.5, weight: 700 });
        acc += wpx;
      });
      const total = ST.reduce((a, s, si) => a + (si < k ? m[si] * row.len(s) : 0), 0);
      if (words) text(ctx, k ? fmtH(total) : '0', x0 + 2 * scale + 8, y + barH / 2, k >= 3 ? row.color : P.dim, { size: 13, weight: 700 });
    });
    // tick marks at 1 and 2 tests
    if (words) [1, 2].forEach((v) => { const x = x0 + v * scale; text(ctx, String(v), x, top + gap * 2 + lab - 8, P.faint, { align: 'center', size: 10 }); });
    if (!words) return;
    // the transcripts
    const ty = top + 2 * gap + lab + 10, rh = 18, cx = [x0, x0 + tb.w * 0.34, x0 + tb.w * 0.5, x0 + tb.w * 0.76];
    [L('状态', 'state'), 'π', L('静态记录', 'static'), L('自适应记录', 'adaptive')].forEach((h, i) => text(ctx, h, cx[i], ty, P.dim, { size: 10.5, face: 'body' }));
    ST.forEach((s, si) => {
      const y = ty + (si + 1) * rh, hot = si === k && k < 3, color = hot ? P.amber : si < k ? P.ink : P.dim;
      text(ctx, s.name, cx[0], y, color, { size: 11 });
      text(ctx, fmtH(m[si]), cx[1], y, color, { size: 11 });
      text(ctx, showT(staticT(s)), cx[2], y, color, { size: 11 });
      text(ctx, showT(adaptT(s)), cx[3], y, color, { size: 11 });
    });
  }
  function drawAdaptive(ctx, bx, words) {
    const k = Math.min(step(), 3), f = k < 3 ? smooth(frac()) : 0, wide = bx.w >= 560;
    const tw = wide ? bx.w * 0.56 : bx.w, th = wide ? bx.h : bx.h * 0.6;
    drawTree(ctx, { x: bx.x + 6, y: bx.y + 4, w: tw - 12, h: th - 8 }, words, k, f);
    drawTally(ctx, wide ? { x: bx.x + tw + 18, y: bx.y, w: bx.w - tw - 18, h: bx.h } : { x: bx.x, y: bx.y + th + 4, w: bx.w, h: bx.h - th - 4 }, words, k);
  }

  /** Cover: the four bundles after e₁ and e₂ (one magenta pair left) beside the two tallies. */
  function drawThumb(ctx, Wd, H) {
    drawGraph(ctx, { x: Wd * 0.04, y: H * 0.1, w: Wd * 0.5, h: H * 0.8 }, false, S.sel.length, 0);
    drawTally(ctx, { x: Wd * 0.6, y: H * 0.18, w: Wd * 0.34, h: H * 0.64 }, false, 3);
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, Wd = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) { drawThumb(ctx, Wd, H); return; }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(18, $('legend').offsetHeight + 22);
    const bx = { x: 18, y: top, w: Wd - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'pairs') drawPairs(ctx, bx, true); else drawAdaptive(ctx, bx, true);
  }

  /* ---------- the strip ---------- */
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const A = $('plotA'), B = $('plotB');
    if (S.scene === 'pairs') {
      const kmax = S.sel.length, u = U().length, pts = []; for (let k = 0; k <= kmax; k++) pts.push([k, openAt(k).length]);
      let g = kit.plot(A, { x: [0, Math.max(kmax, 1)], y: [0, Math.max(u, 1) + 0.4], pad: [30, 12, 10, 20] });
      g.axes({ yTicks: Array.from({ length: Math.max(u, 1) + 1 }, (_, i) => i), xTicks: Array.from({ length: kmax + 1 }, (_, i) => i) });
      pts.forEach(([k, v], i) => { if (i) g.line([[k - 1, pts[i - 1][1]], [k - 1, v], [k, v]], P.magenta, { width: 2 }); g.dot(k, v, P.magenta, 3.5); });
      g.vline(clamp(clock.t, 0, Math.max(kmax, 1)), P.amber, { alpha: 0.8 });
      $('pATitle').textContent = L('未切开的目标分歧对，随实验逐个加入', 'Open target pairs as the experiments come in');
      $('pAMeta').textContent = `|U| = ${u}`;
      const ex = W().exps;
      g = kit.plot(B, { x: [-0.5, ex.length - 0.5], y: [0, Math.max(u, 1) + 0.6], pad: [30, 12, 10, 20] });
      g.axes({ yTicks: Array.from({ length: Math.max(u, 1) + 1 }, (_, i) => i), xTicks: ex.map((e, i) => [i, e.short]) });
      g.hline(u, P.dim, { dash: [4, 3], alpha: 0.8 });
      ex.forEach((e, i) => { const v = sepSet(e.id).length, on = S.sel.includes(e.id); g.rect(i - 0.3, 0, i + 0.3, v, on ? P.cyan : P.dim, { alpha: on ? 0.75 : 0.3 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pBTitle').textContent = L('每项实验单独切开几对（青色：已选）', 'Pairs each experiment cuts on its own (cyan: selected)');
      $('pBMeta').textContent = L(`虚线：|U| = ${u}`, `dashed: |U| = ${u}`);
    } else {
      let g = kit.plot(A, { x: [0, 0.5], y: [0.9, 2.15], pad: [30, 12, 10, 20] });
      g.axes({ yTicks: [1, 1.5, 2], xTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5].map((v) => [v, String(v)]) });
      const line = []; for (let e = 1; e <= 49; e++) line.push([e / 100, (100 + 2 * e) / 100]);
      g.line([[0, 2], [0.5, 2]], P.sigma, { width: 2 });
      g.line(line, P.cyan, { width: 2 });
      g.vline(S.eps / 100, P.amber, { alpha: 0.8 }); g.dot(S.eps / 100, expH(adaptT) / 100, P.amber, 4.5);
      $('pATitle').textContent = L('期望测试次数随 ε 变化（青：自适应；静态恒为 2）', 'Expected tests against ε (cyan: adaptive; static stays at 2)');
      $('pAMeta').textContent = `ε = ${fmtH(S.eps)}`;
      const m = masses(), pA = [m[0], m[1] + m[2]];
      g = kit.plot(B, { x: [0.4, 2.6], y: [0, 1.1], pad: [30, 12, 10, 20] });
      g.axes({ yTicks: [0, 0.5, 1], xTicks: [[1, L('1 次', '1 test')], [2, L('2 次', '2 tests')]] });
      g.rect(0.62, 0, 0.98, pA[0] / 100, P.cyan, { alpha: 0.7 }); g.rect(1.62, 0, 1.98, pA[1] / 100, P.cyan, { alpha: 0.7 });
      g.rect(2.02, 0, 2.38, 1, P.sigma, { alpha: 0.55 });
      [[0.8, pA[0]], [1.8, pA[1]], [2.2, 100]].forEach(([x, v]) => g.text(x, v / 100, fmtH(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }));
      $('pBTitle').textContent = L('记录长度的分布（青：自适应；另一色：静态）', 'Distribution of transcript lengths (cyan: adaptive; the other: static)');
      $('pBMeta').textContent = L('概率', 'probability');
    }
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  const LEGEND = {
    pairs: [['mg', '未切开：基线相同、目标不同、读数全同', 'open: same baseline, different targets, same readings'], ['cy', '已被实验切开', 'cut by an experiment'], ['dm', '目标相同，不必分开', 'same target, no need to part'], ['am', '正在加入的实验', 'experiment being added']],
    pairsCarry: [['mg', '进位对', 'carry pair'], ['cy', '已被实验切开', 'cut by an experiment'], ['vi', '微观干预 do<sub>X</sub>', 'micro intervention do<sub>X</sub>'], ['dm', '目标相同', 'same target']],
    adaptive: [['cy', '分支（粗细 ∝ 概率）', 'branch (width ∝ probability)'], ['am', '正在走树的状态', 'state going through the tree']]
  };
  const ROWS = {
    pairs: [['未切开的目标分歧对', 'Open target pairs'], ['基线与联合读出决定目标吗', 'Do baseline and joint readout settle the target'], ['基线留下、目标不同的对 U', 'Pairs the baseline leaves open with different targets, U'], ['已施加的实验各切开的对', 'Pairs cut by each applied experiment'], ['联合读出的不同输出 · 容量', 'Distinct joint outputs · capacity'], ['点中的一对', 'The pair you picked']],
    adaptive: [['期望测试次数（自适应 · 静态）', 'Expected tests (adaptive · static)'], ['先验 (none, some false, some true)', 'Prior (none, some false, some true)'], ['记录是单射吗（静态 · 自适应）', 'Transcripts injective (static · adaptive)'], ['自适应记录的最长长度', 'Longest adaptive transcript'], ['省下的期望测试', 'Expected tests saved'], ['正在走树的状态', 'State going through the tree']]
  };
  const yes = (b) => (b ? L('是', 'yes') : L('否', 'no'));
  function drawText() {
    const sc = S.scene;
    let big, hud, note, ro = [];
    if (sc === 'pairs') {
      const kmax = S.sel.length, k = Math.min(step(), kmax), u = U(), open = openAt(k), det = determines(k), cov = open.length === 0, cap = capacity(k);
      const last = k ? edef(S.sel[k - 1]) : null, newly = k ? openAt(k - 1).length - open.length : 0;
      const carry = S.world === 'clinic' && S.target === 'carry', transport = S.world === 'clinic';
      big = L(`成对覆盖 · 未切开 ${open.length}/${u.length}`, `Pair cover · ${open.length}/${u.length} open`);
      if (!u.length) hud = transport ? L('q 对这个目标充分：缺陷关系为空，无须再做实验', 'q is sufficient for this target: the defect relation is empty, no experiment needed') : L('基线已经决定目标：没有要分开的对子', 'The baseline already settles the target: no pair needs parting');
      else if (!k) hud = carry ? L(`${open.map(pairName).join('、')} 在 q 下读数相同，施加 do_X 后不同：进位对`, `${open.map(pairName).join(', ')} read alike under q and differ after do_X: a carry pair`)
        : transport ? L(`只凭 q：缺陷关系有 ${u.length} 个无序对，迁移不了`, `q alone: the defect relation holds ${u.length} unordered pair${u.length > 1 ? 's' : ''}, nothing carries over`)
          : L(`还没有实验：基线留下 ${u.length} 对目标不同的模型`, `No experiment yet: the baseline leaves ${u.length} pair${u.length > 1 ? 's' : ''} with different targets`);
      else if (cov) hud = L(`加入 ${last.short}：盖满全部 ${u.length} 对，基线与联合读出决定目标`, `added ${last.short}: all ${u.length} pairs covered, baseline and joint readout settle the target`);
      else if (k === kmax) hud = L(`${open.map(pairName).join('、')} 在全部实验下读数相同，目标却不同`, `${open.map(pairName).join(', ')} read alike under every experiment, yet differ in target`);
      else hud = L(`加入 ${last.short}：新切开 ${newly} 对 · 还剩 ${open.length} 对`, `added ${last.short}: ${newly} more cut · ${open.length} left`);
      const cuts = S.sel.slice(0, k).map((id) => `${edef(id).short}: ${sepSet(id).length}`);
      ro = [
        `${open.length} / ${u.length}${cov ? ' <span class="nummark">✓</span>' : ''}`,
        `${yes(det)} · ${cov ? L('U 被盖满', 'U covered') : L('U 没有盖满', 'U not covered')}`,
        u.length ? `${u.map(pairName).join(' ')} <small>${L(`· 有序 ${2 * u.length} 对`, `· ${2 * u.length} ordered`)}</small>` : '∅',
        cuts.length ? cuts.join(' · ') : '∅',
        `${cap.distinct} / ${cap.n} · ∏ |range| = ${cap.prod}${cap.injective ? ` · ⌈log₂ ${cap.n}⌉ = ${cap.lb} ≤ ${k}` : L(' · 不是单射', ' · not injective')}`,
        pickText(k)
      ];
      note = carry ? L('进位对：宏观读数相同，干预后读数不同。只要有一对，do_X 就不能在 q 上写成宏观干预。', 'A carry pair reads alike on the macro level and differently after the intervention. One such pair is enough: do_X then has no macro intervention on q.')
        : transport ? L('在临床四态里，未切开的对就是迁移缺陷关系：证据相同、目标不同。它为空，目标才能从证据算出。', 'In the clinic, the open pairs are the defect relation of transport: equal evidence, different targets. Only when it is empty can the target be computed from the evidence.')
          : L('全部连线变青，恰好就是基线与联合读出决定目标；灰色点线的两端目标相同，不必分开。', 'Every line turning cyan is exactly the baseline and joint readout settling the target; the ends of a dotted grey line share their target and need not be parted.');
      note = note.replace(/do_X/g, 'do<sub>X</sub>');
      setKey(L('未切开', 'OPEN'), String(open.length));
    } else {
      const k = Math.min(step(), 3), m = masses(), EA = expH(adaptT), ES = expH(staticT), save = ES - EA, pct = save * 100 / ES;
      const maxA = Math.max(...ST.map((s) => adaptT(s).length)), argmax = ST.filter((s) => adaptT(s).length === maxA).map((s) => s.name);
      big = L(`自适应 · 期望 ${fmtH(EA)} 次`, `Adaptive · ${fmtH(EA)} tests expected`);
      if (k < 3) { const s = ST[k], tr = adaptT(s); hud = L(`送入 ${s.name}：自适应记录 ${showT(tr)}，做 ${tr.length} 次（先验 ${fmtH(m[k])}）`, `sending ${s.name}: adaptive transcript ${showT(tr)}, ${tr.length} test${tr.length > 1 ? 's' : ''} (prior ${fmtH(m[k])})`); }
      else hud = L(`静态恒为 ${fmtH(ES)} 次；自适应 1 + 2ε = ${fmtH(EA)} 次，省 ${fmtH(pct * 100)}%`, `static is always ${fmtH(ES)}; adaptive 1 + 2ε = ${fmtH(EA)}, a saving of ${fmtH(pct * 100)}%`);
      ro = [
        `${fmtH(EA)} ${EA < ES ? '<' : '≥'} ${fmtH(ES)}`,
        `(${m.map(fmtH).join(', ')}) <small>Σ = ${fmtH(m.reduce((a, b) => a + b, 0))}</small>`,
        `${yes(injective(staticT))} · ${yes(injective(adaptT))}`,
        `${maxA} <small>(${argmax.join(', ')})</small>`,
        `${fmtH(save)} <small>= 1 − 2ε · ${fmtH(pct * 100)}%</small>`,
        k < 3 ? `${ST[k].name}: ${showT(staticT(ST[k]))} · ${showT(adaptT(ST[k]))}` : L('三个都已走完', 'all three done')
      ];
      note = L('两种设计都把三个状态完全分开；自适应只在常见状态 none 上省掉第二项测试，所以 ε 越小省得越多。', 'Both designs tell the three states apart completely; the adaptive one only skips the second test on the common state none, so the smaller ε, the more it saves.');
      setKey(L('期望次数', 'E[TESTS]'), fmtH(EA));
    }
    $('hudBig').textContent = big; $('hudSub').innerHTML = hud.replace(/do_X/g, 'do<sub>X</sub>'); $('roNote').innerHTML = note;
    ROWS[sc].forEach(([zh, en], i) => { const dt = $(`ro${i}t`), h = `<span class="zh">${zh}</span><span class="en">${en}</span>`; if (dt._h !== h) { dt.innerHTML = h; dt._h = h; } $(`ro${i}`).innerHTML = ro[i]; });
    $('roAside').textContent = sc === 'pairs' ? 'U = ∪ S_e' : '1 + 2ε < 2';
    const lk = sc === 'adaptive' ? 'adaptive' : S.world === 'clinic' && S.target === 'carry' ? 'pairsCarry' : 'pairs';
    const leg = LEGEND[lk].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = sc === 'pairs' ? L('成对覆盖', 'PAIR COVER') : L('自适应', 'ADAPTIVE');
  }
  function pickText(k) {
    if (!S.pick) return '—';
    const [i, j] = S.pick, nm = pairName(S.pick);
    if (base(i) !== base(j)) return L(`${nm}：基线已分开`, `${nm}: parted by the baseline`);
    if (tgt(i) === tgt(j)) return L(`${nm}：目标相同，不必分开`, `${nm}: same target, no need to part`);
    const c = cutters(i, j, k);
    return c.length ? L(`${nm}：目标不同，被 ${c.map((id) => edef(id).short).join('、')} 切开`, `${nm}: different targets, cut by ${c.map((id) => edef(id).short).join(', ')}`)
      : L(`${nm}：目标不同，已施加的实验都读数相同`, `${nm}: different targets, read alike by every applied experiment`);
  }
  function setKey(name, v) { $('pillKeyName').textContent = name; $('pillKey').querySelector('strong').textContent = v; }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); syncControls(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- controls ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 1.1, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => {
      const k = Math.floor(t + 1e-9);
      if (S.scene === 'pairs') { const m = Math.round(max); return `${Math.min(k, m)} <small>/ ${m} ${L('项实验', m === 1 ? 'experiment' : 'experiments')}</small>`; }
      return `${k >= 3 ? '✓' : ST[k].name} <small>/ ${L('3 个状态', '3 states')}</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start() : t);
  }
  function showPanels() {
    document.querySelectorAll('[data-scenes]').forEach((el) => {
      if (el.closest('#allEvidence')) return;
      const inScene = el.dataset.scenes.split(' ').includes(S.scene), inWorld = !el.dataset.worlds || el.dataset.worlds.split(' ').includes(S.world);
      el.hidden = !(inScene && inWorld);
    });
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); showPanels(); fitClock(t); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  function setWorld(v) { S.world = v; S.target = W().def.target; S.sel = W().def.sel.slice(); S.pick = null; buildChips(); showPanels(); }
  const worldChips = kit.chips($('worldChips'), 'world', (v) => { leave(); setWorld(v); fitClock(); });
  function buildChips() {
    $('targetChips').innerHTML = Object.entries(W().targets).map(([id, t]) => `<button class="chip" data-target="${id}" aria-pressed="${id === S.target}"><span class="zh">${t.name[0]}</span><span class="en">${t.name[1]}</span></button>`).join('');
    $('expChips').innerHTML = W().exps.map((e) => `<button class="chip" data-ex="${e.id}" aria-pressed="false"><span class="zh">${e.name[0]}</span><span class="en">${e.name[1]}</span></button>`).join('');
  }
  $('targetChips').addEventListener('click', (ev) => { const b = ev.target.closest('[data-target]'); if (!b) return; leave(); S.target = b.dataset.target; S.pick = null; fitClock(); });
  $('expChips').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ex]'); if (!b) return;
    leave(); const id = b.dataset.ex;
    S.sel = S.sel.includes(id) ? S.sel.filter((x) => x !== id) : S.sel.concat(id);
    fitClock();
  });
  const eps = kit.field($('eps'), { out: $('epsOut'), fmt: (v) => `ε = ${fmtH(v)}`, onInput: (v) => { leave(); S.eps = v; paint(); } });
  function syncControls() {
    worldChips.set(S.world, true);
    document.querySelectorAll('#targetChips [data-target]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.target === S.target)));
    document.querySelectorAll('#expChips [data-ex]').forEach((b) => b.setAttribute('aria-pressed', String(S.sel.includes(b.dataset.ex))));
    if (eps.value !== S.eps) eps.set(S.eps);
  }
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('pairs'); }, 2: () => { leave(); setScene('adaptive'); } });

  /* ---------- direct manipulation: a line of the graph, a leaf of the tree ---------- */
  function hit(x, y) {
    if (S.scene === 'pairs' && geo.edges) {
      let best = null, bd = 14;
      geo.edges.forEach((s) => {
        const dx = s.x2 - s.x1, dy = s.y2 - s.y1, u = clamp(((x - s.x1) * dx + (y - s.y1) * dy) / (dx * dx + dy * dy || 1), 0, 1);
        const d = Math.hypot(s.x1 + u * dx - x, s.y1 + u * dy - y); if (d < bd) { bd = d; best = s; }
      });
      return best ? { kind: 'edge', i: best.i, j: best.j } : null;
    }
    if (S.scene === 'adaptive' && geo.leaves) {
      const l = geo.leaves.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
      return l ? { kind: 'leaf', s: l.s } : null;
    }
    return null;
  }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), h = hit(ev.clientX - b.left, ev.clientY - b.top);
    if (!h) return;
    if (h.kind === 'edge') { S.pick = [h.i, h.j]; paint(); }
    else { clock.pause(); clock.set(h.s + 0.999); }
  });
  $('cv').addEventListener('pointermove', (ev) => { const b = $('cv').getBoundingClientRect(); $('cv').style.cursor = hit(ev.clientX - b.left, ev.clientY - b.top) ? 'pointer' : 'default'; });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    paircover: { scene: 'pairs', world: 'fin3', target: 'id', sel: ['cx', 'cy'], play: true, still: 'end' },
    duhem: { scene: 'pairs', world: 'bundle', target: 'h', sel: ['e1', 'e2'], play: true, still: 'end' },
    crucial: { scene: 'pairs', world: 'bundle', target: 'h', sel: ['e3'], play: true, still: 'end' },
    fullid: { scene: 'pairs', world: 'bundle', target: 'full', sel: ['e2p', 'e3'], play: true, still: 'end' },
    adaptive: { scene: 'adaptive', eps: 10, play: true, still: 'end' },
    transport: { scene: 'pairs', world: 'clinic', target: 'eff', sel: ['u'], play: true, still: 'end' },
    carry: { scene: 'pairs', world: 'clinic', target: 'carry', sel: [], play: false, still: 'end' }
  };
  const NOTES = {
    paircover: ['三个竞争模型 0、1、2 的基线读数相同，目标是认出模型本身，所以三对都要分开。changeX 只在模型 1 上读 T，切开 {0, 1} 与 {1, 2}，留下 {0, 2}；再加 changeY，切开 {0, 2}。两项实验各留一对，合起来盖满全部三对，去掉任何一项都会漏一对。', 'Three rival models 0, 1, 2 share their baseline reading, and the target is the model itself, so all three pairs must be parted. changeX reads T on model 1 only: it cuts {0, 1} and {1, 2} and leaves {0, 2}; adding changeY cuts {0, 2}. Each experiment leaves one pair; together they cover all three, and dropping either one leaves a pair open.'],
    duhem: ['四个捆绑 x₁ … x₄ =（核心假说，辅助假说），目标是核心假说 h（W 或 C）；四个状态的基线都读 1，于是有四对要分开。e₁ 切开 {x₁, x₃} 与 {x₂, x₃}，e₂ 再切开 {x₂, x₄}。采用补偿辅设的微粒说 x₄ 与波动说 x₁ 在 e₁、e₂ 下都读 (1, 0)：这一对始终分不开，h 没有被决定。', 'Four bundles x₁ … x₄ = (core hypothesis, auxiliary hypothesis); the target is the core hypothesis h (W or C), and all four read 1 on the baseline, so four pairs must be parted. e₁ cuts {x₁, x₃} and {x₂, x₃}; e₂ then cuts {x₂, x₄}. The particle theory with the compensating auxiliary, x₄, and the wave theory x₁ both read (1, 0) under e₁ and e₂: that pair never parts, and h is not settled.'],
    crucial: ['同样四个捆绑，只做相位干涉实验 e₃ = (1, 1, 0, 0)：它在波动说的两个捆绑上读 1，在微粒说的两个捆绑上读 0，一项实验就切开全部四对。它分不开 x₁ 与 x₂（灰色点线），但这两个目标相同，不必分开。', 'The same four bundles, with the phase interference experiment e₃ = (1, 1, 0, 0) alone: it reads 1 on both wave bundles and 0 on both particle bundles, so a single experiment cuts all four pairs. It does not part x₁ from x₂ (dotted grey), but those two share their target and need not be parted.'],
    fullid: ['目标换成认全四个捆绑，要分开的对增加到 6 对。e₂′（e₂ 改为 e₂(x₄) = 1）切开 4 对，e₃ 切开其余 2 对。联合读出给出 (0, 1)、(1, 1)、(0, 0)、(1, 0) 四个不同输出，正好 2 × 2：两项布尔实验刚好够，⌈log₂ 4⌉ = 2。', 'Now the target is the whole bundle, so 6 pairs must be parted. e₂′ (e₂ with e₂(x₄) = 1) cuts 4 of them and e₃ the other 2. The joint readout gives four distinct outputs, (0, 1), (1, 1), (0, 0), (1, 0), exactly 2 × 2: two Boolean experiments are just enough, ⌈log₂ 4⌉ = 2.'],
    adaptive: ['ε = 0.1，先验 (0.8, 0.1, 0.1)。先问 isNone：答“是”（概率 0.8）就停，只做 1 次；答“否”（概率 0.2）再做第二项，共 2 次。期望 0.8 × 1 + 0.2 × 2 = 1.2 次，静态设计恒为 2 次，省 40%，三个状态照样完全分开。', 'ε = 0.1, so the prior is (0.8, 0.1, 0.1). Ask isNone first: on “yes” (probability 0.8) stop after 1 test; on “no” (probability 0.2) run the second test, 2 in all. The expectation is 0.8 × 1 + 0.2 × 2 = 1.2 tests against a constant 2 for the static design, a saving of 40%, and the three states are still told apart completely.'],
    transport: ['四个临床状态 s = (b, u)，源研究只有宏观摘要 q = b（两个底色框）。目标取外部疗效 T<sub>eff</sub> = b ⊕ u：每个框里两个状态的疗效相反，缺陷关系有 2 个无序对（4 个有序对），只凭 q 迁移不了。补测隐性修饰因子 u 之后，两对都被切开，缺陷关系变空。', 'Four clinical states s = (b, u); the source study has only the macro summary q = b (the two shaded frames). Take the external effect T<sub>eff</sub> = b ⊕ u as the target: in each frame the two states have opposite effects, the defect relation holds 2 unordered pairs (4 ordered ones), and q alone cannot carry the effect over. Once the hidden modifier u is also measured, both pairs are cut and the defect relation is empty.'],
    carry: ['同样四个状态，微观干预 do<sub>X</sub>(b, u) = (b ∨ u, u) 只把 s₂ 送到 s₄（紫色箭头），其余不动。目标取干预后的宏观读数 q(do<sub>X</sub> s)：s₁ 与 s₂ 在 q 下读数相同，干预后却是 0 与 1。这一对就是进位对，所以 do<sub>X</sub> 在 q 上没有良定义的宏观干预。', 'The same four states; the micro intervention do<sub>X</sub>(b, u) = (b ∨ u, u) sends s₂ to s₄ (violet arrow) and leaves the rest in place. Take the macro reading after the intervention, q(do<sub>X</sub> s), as the target: s₁ and s₂ read alike under q but give 0 and 1 afterwards. That pair is a carry pair, so do<sub>X</sub> has no well-defined macro intervention on q.']
  };
  const FIGURE_NOTES = {
    paircover: ['changeX、changeY 各留一对，合起来盖满三对。', 'changeX and changeY each leave a pair; together they cover all three.'],
    duhem: ['e₁、e₂ 之后，{x₁, x₄} 仍读数全同。', 'After e₁ and e₂, {x₁, x₄} still read alike.'],
    crucial: ['e₃ 一项就切开全部四对。', 'e₃ alone cuts all four pairs.'],
    fullid: ['两项布尔实验给出四个不同输出。', 'Two Boolean experiments give four distinct outputs.'],
    adaptive: ['ε = 0.1：自适应期望 1.2 次，静态 2 次。', 'ε = 0.1: 1.2 tests expected adaptively, 2 statically.'],
    transport: ['补测 u 之后，迁移缺陷关系变空。', 'With u measured, the defect relation of transport is empty.'],
    carry: ['{s₁, s₂} 是进位对。', '{s₁, s₂} is a carry pair.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    S.pick = null;
    if (p.world) { S.world = p.world; S.target = p.target; S.sel = p.sel.slice(); buildChips(); }
    if (p.eps != null) S.eps = p.eps;
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换模型空间、目标与实验，点舞台上的连线或叶子，拖时间轴。随时可以再选一张卡。', 'Free play: change the model space, the target and the experiments, click a line or a leaf on the stage, scrub the rail. Pick a card again at any time.'] });

  // the drawer repeats every evidence box of the page
  const all = $('allEvidence');
  document.querySelectorAll('#readouts .lean, #evidence .lean').forEach((el) => { const c = el.cloneNode(true); c.removeAttribute('data-scenes'); c.removeAttribute('data-worlds'); c.hidden = false; all.appendChild(c); });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.CP_DEBUG = {
    get state() {
      const kmax = S.sel.length, k = Math.min(step(), kmax), cap = capacity(k), ka = Math.min(step(), 3);
      return {
        scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        world: S.world, target: S.target, sel: S.sel.slice(), k, states: W().states.slice(),
        U: U().map((p) => p.slice()), open: openAt(k).map((p) => p.slice()), cut: U().map(([i, j]) => cutters(i, j, k)),
        sep: Object.fromEntries(W().exps.map((e) => [e.id, sepSet(e.id).map((p) => p.slice())])),
        determines: determines(k), covered: openAt(k).length === 0, distinct: cap.distinct, prod: cap.prod, injective: cap.injective, lb: cap.lb,
        pick: S.pick && S.pick.slice(), eps: S.eps, masses: masses(), steps: ka, EA: expH(adaptT), ES: expH(staticT),
        injS: injective(staticT), injA: injective(adaptT), maxA: Math.max(...ST.map((s) => adaptT(s).length)),
        transcripts: ST.map((s) => ({ name: s.name, static: staticT(s), adaptive: adaptT(s) })),
        readouts: [0, 1, 2, 3, 4, 5].map((i) => $(`ro${i}`).textContent), hud: $('hudSub').textContent
      };
    },
    /** The current world's tables as the page holds them. */
    table: () => ({ baseline: W().baseline.val.slice(), targets: Object.fromEntries(Object.entries(W().targets).map(([id, t]) => [id, t.val.slice()])), exps: Object.fromEntries(W().exps.map((e) => [e.id, e.val.slice()])), doX: W().doX ? W().doX.slice() : null }),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc),
    point: {
      edge: (i, j) => { const e = (geo.edges || []).find((s) => s.i === i && s.j === j); return e ? at(e.x1 + (e.x2 - e.x1) * 0.2, e.y1 + (e.y2 - e.y1) * 0.2) : null; },
      leaf: (s) => { const l = (geo.leaves || []).find((b) => b.s === s); return l ? at(l.x + l.w / 2, l.y + l.h / 2) : null; }
    }
  };
  /** Cover: the four bundles after e₁ and e₂ (one open pair) beside the tallies of the two designs. */
  window.TRV_THUMB = () => {
    S.world = 'bundle'; S.target = 'h'; S.sel = ['e1', 'e2']; S.eps = 10; S.scene = 'pairs';
    clock.setMax(2, true); clock.set(2, true); paint.now();
  };
  buildChips();
  cards.pick(cards.initial('duhem'));   // a chapter may cite another card: ::: {.viz src="crucial-pairs" preset="adaptive"}
  booting = false;
  paint();
})();
