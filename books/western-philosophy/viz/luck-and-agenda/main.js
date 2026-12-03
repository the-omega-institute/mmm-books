/* LUCK//AGENDA · 运气与议程: the same input the agent holds, and a verdict settled by something outside the agent, in
   three scenes from chapter 6.
     luck   each state of a case sits in a cell of a grid: the column is its readout value (what the agent controls, or,
            for Gauguin, the artistic outcome), the row is its evaluation. Two states in one column with different rows
            form a witness pair (moral luck, or history sensitivity for the outcome readout). The rail glues, one pair at
            a time, every two states with the same readout or the same evaluation (a union–find); the classes left are
            the fair evaluation, and rows and columns are ordered so that each class is one diagonal block. A state can
            be moved to another cell by clicking it and then the cell, or by dragging it.
     scale  two doctrines with probability 1/2 each, u(true, true) = α, u(false, false) = β, 0 otherwise; the rail swaps
            the start (α, β) into (β, α) in 8 steps, the plane shows where expected utility chooses true or false.
     vote   three ballots over the candidates 0, 1, 2 (the Latin square of the Lean file, rank (x + 3 − v) mod 3); the
            rail counts the three pairs by majority, or runs the six agendas of pairwise elimination. A ballot can be
            switched to the next ranking by clicking it.
   Definitions follow trureturing: ControlPrinciple control evaluation := ∃ g, evaluation = g ∘ control; a witness is
   x, y with control x = control y and evaluation x ≠ evaluation y; fairKernel is the equivalence closure of
   "same evaluation or same control"; majorityPrefers x y := at least two voters prefer x; sequentialWinner compares
   first with second, then their winner with final (the first entrant wins only if it beats the second).
   Colours: magenta = a witness pair, the cycle; cyan = glued, the majority winner, the region choosing true;
   amber = the current step or pick. Read-only probe: LA_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);

  /* ---------- scene luck: the two cases of chapter 6 ---------- */
  const WORLDS = {
    nagel: {   // chapter 6, the example of Nagel's reckless drivers
      states: ['x_{safe}', 'x_{hit}', 'x_{careful}'],
      sub: [['鲁莽，没撞到人', 'reckless, nobody hit'], ['鲁莽，撞到行人', 'reckless, a pedestrian hit'], ['谨慎守规', 'careful']],
      readouts: { control: { vals: ['Reckless', 'Careful'], of: [0, 0, 1] } },
      evals: ['MinorFault', 'SevereGuilt', 'Blameless'], ev: [0, 1, 2]
    },
    gauguin: {   // §6.1, the example of Gauguin's four paths
      states: ['p_{G,succ}', 'p_{G,fail}', 'p_{D,succ}', 'p_{D,fail}'],
      sub: [['弃责，成杰作', 'leaves, masterpiece'], ['弃责，未成作', 'leaves, no masterpiece'], ['守责，成杰作', 'stays, masterpiece'], ['守责，未成作', 'stays, no masterpiece']],
      readouts: {
        control: { vals: ['AbandonDuty', 'FulfillDuty'], of: [0, 0, 1, 1] },
        endpoint: { vals: ['Masterpiece', 'NoMasterpiece'], of: [0, 1, 0, 1] }
      },
      evals: ['VindicatedFault', 'UnforgivenGuilt', 'AdmirableVirtue'], ev: [0, 1, 2, 2]
    }
  };
  const fresh = (w) => ({ R: Object.fromEntries(Object.entries(WORLDS[w].readouts).map(([k, r]) => [k, r.of.slice()])), ev: WORLDS[w].ev.slice() });
  /* ---------- scene vote: the Latin square of MajorityCycleNotScalarOrder, rank (x + 3 − v) mod 3 ---------- */
  const LATIN = [0, 1, 2].map((v) => [0, 1, 2].slice().sort((x, y) => ((x + 3 - v) % 3) - ((y + 3 - v) % 3)));
  const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const PAIRS3 = [[0, 1], [1, 2], [2, 0]];
  const AGENDAS = [[1, 2, 0], [2, 0, 1], [0, 1, 2], [2, 1, 0], [0, 2, 1], [1, 0, 2]];   // the text's three first

  const S = { scene: 'luck', world: 'gauguin', readout: 'control', lk: fresh('gauguin'), sel: null, drag: null, a: 12, b: 4, phase: 'cycle', ballots: LATIN.map((b) => b.slice()) };
  let geo = {};

  const W = () => WORLDS[S.world];
  const RD = () => W().readouts[S.readout];
  const plain = (s) => s.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  const flat = (s) => s.replace(/_\{([^}]*)\}/g, '$1');
  const nm = (i) => plain(W().states[i]);
  const pairsOf = (n) => { const out = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j]); return out; };

  /* ---------- luck: witnesses, every g, the gluing, every partition ---------- */
  function luck() {
    const R = S.lk.R[S.readout], E = S.lk.ev, n = R.length, nb = RD().vals.length, nl = W().evals.length, pairs = pairsOf(n);
    const witness = pairs.filter(([i, j]) => R[i] === R[j] && E[i] !== E[j]);
    let gCount = 0; const gTotal = nl ** nb;
    for (let code = 0; code < gTotal; code++) {   // g : B → L as the base-nl digits of code
      const g = []; let c = code; for (let b = 0; b < nb; b++) { g.push(c % nl); c = Math.floor(c / nl); }
      if (R.every((b, i) => g[b] === E[i])) gCount++;
    }
    const gen = pairs.filter(([i, j]) => R[i] === R[j] || E[i] === E[j]).map(([i, j]) => ({ i, j, byR: R[i] === R[j], byE: E[i] === E[j] }));
    return { R, E, n, nb, nl, witness, gCount, gTotal, gen };
  }
  /** Union–find over the first k generating pairs: class labels by first member, and which steps joined two classes. */
  function glue(an, k) {
    const par = [...Array(an.n).keys()], find = (x) => (par[x] === x ? x : (par[x] = find(par[x])));
    const eff = [];
    an.gen.slice(0, k).forEach((p) => { const a = find(p.i), b = find(p.j); eff.push(a !== b); if (a !== b) par[Math.max(a, b)] = Math.min(a, b); });
    const roots = [], label = [];
    for (let x = 0; x < an.n; x++) { const r = find(x); let c = roots.indexOf(r); if (c < 0) { roots.push(r); c = roots.length - 1; } label.push(c); }
    return { label, count: roots.length, eff };
  }
  const classes = (label) => { const out = []; label.forEach((c, x) => { (out[c] = out[c] || []).push(x); }); return out; };
  /** Every set partition of {0, …, n − 1} as a restricted growth string. */
  function partitions(n) {
    const out = [], a = new Array(n).fill(0);
    const rec = (i, m) => { if (i === n) { out.push(a.slice()); return; } for (let v = 0; v <= m + 1; v++) { a[i] = v; rec(i + 1, Math.max(m, v)); } };
    rec(1, 0); return out;
  }
  const allPairs = (n, f) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!f(i, j)) return false; return true; };
  /** The universal property on this table: the partitions coarser than ker(evaluation) and ker(readout). */
  function universal(an, fair) {
    const parts = partitions(an.n);
    const both = parts.filter((p) => allPairs(an.n, (i, j) => (an.E[i] !== an.E[j] && an.R[i] !== an.R[j]) || p[i] === p[j]));
    return {
      total: parts.length, both: both.length,
      allFair: both.every((p) => allPairs(an.n, (i, j) => fair[i] !== fair[j] || p[i] === p[j])),
      fairIn: both.some((p) => allPairs(an.n, (i, j) => (p[i] === p[j]) === (fair[i] === fair[j])))
    };
  }
  /** Columns and rows ordered class by class, so that each fair class is one diagonal block; unused values last. */
  function blocks(an, fair) {
    const cols = [], rows = [];
    classes(fair).forEach((mem) => mem.forEach((x) => { if (!cols.includes(an.R[x])) cols.push(an.R[x]); if (!rows.includes(an.E[x])) rows.push(an.E[x]); }));
    for (let b = 0; b < an.nb; b++) if (!cols.includes(b)) cols.push(b);
    for (let l = 0; l < an.nl; l++) if (!rows.includes(l)) rows.push(l);
    return { cols, rows };
  }

  /* ---------- scale: exact arithmetic on quarters ---------- */
  const scaleAt = (t) => { const u = clamp(t, 0, 8) / 8; return [(S.a + (S.b - S.a) * u) / 4, (S.b + (S.a - S.b) * u) / 4]; };
  const util = (al, be, d, a) => (d && a ? al : !d && !a ? be : 0);
  const EU = (al, be, a) => 0.5 * util(al, be, true, a) + 0.5 * util(al, be, false, a);
  const choice = (al, be) => { const t = EU(al, be, true), f = EU(al, be, false); return t > f ? 'true' : f > t ? 'false' : 'tie'; };
  function sameComparisons(al, be, al0, be0) {
    let c = 0;
    for (const d of [true, false]) for (const x of [true, false]) for (const y of [true, false]) if ((util(al, be, d, x) > util(al, be, d, y)) === (util(al0, be0, d, x) > util(al0, be0, d, y))) c++;
    return c;
  }
  function gridCounts() { const c = { true: 0, false: 0, tie: 0 }; for (let a = 1; a <= 16; a++) for (let b = 1; b <= 16; b++) c[choice(a / 4, b / 4)]++; return c; }
  const fmt = (x) => String(Math.round(x * 1000) / 1000);

  /* ---------- vote: majority, cycle, orders, agendas ---------- */
  const prefers = (v, x, y) => S.ballots[v].indexOf(x) < S.ballots[v].indexOf(y);
  const votes = (x, y) => [0, 1, 2].filter((v) => prefers(v, x, y)).length;
  const maj = (x, y) => x !== y && votes(x, y) >= 2;
  const pw = (x, y) => (maj(x, y) ? x : y);
  const winnerOf = ([f, s, fi]) => pw(pw(f, s), fi);
  const condorcet = () => { const c = [0, 1, 2].find((x) => [0, 1, 2].every((y) => y === x || maj(x, y))); return c == null ? null : c; };
  const cycle = () => (maj(0, 1) && maj(1, 2) && maj(2, 0) ? [0, 1, 2] : maj(1, 0) && maj(2, 1) && maj(0, 2) ? [0, 2, 1] : null);
  const edgeOf = ([x, y]) => (maj(x, y) ? [x, y] : [y, x]);   // winner first
  const ORDERS = PERMS;   // the six strict orders, best first
  const respects = (order, edges) => edges.every(([w, l]) => order.indexOf(w) < order.indexOf(l));
  /** Every ordering of 0, 1, 2 with ties allowed (13 patterns), and how many represent the majority relation. */
  function representable() {
    const seen = new Map();
    for (let c = 0; c < 27; c++) {
      const u = [c % 3, Math.floor(c / 3) % 3, Math.floor(c / 9)], lv = [...new Set(u)].sort(), key = u.map((v) => lv.indexOf(v)).join('');
      if (!seen.has(key)) seen.set(key, [0, 1, 2].every((x) => [0, 1, 2].every((y) => !maj(x, y) || u[x] > u[y])));
    }
    return { total: seen.size, ok: [...seen.values()].filter(Boolean).length };
  }
  function individuallyRational() {
    let n = 0;
    for (let v = 0; v < 3; v++) {
      let ok = true;
      for (const x of [0, 1, 2]) for (const y of [0, 1, 2]) {
        if (x !== y && !(prefers(v, x, y) || prefers(v, y, x))) ok = false;
        for (const z of [0, 1, 2]) if (prefers(v, x, y) && prefers(v, y, z) && !prefers(v, x, z)) ok = false;
      }
      if (ok) n++;
    }
    return n;
  }
  const majTransitive = () => { for (const x of [0, 1, 2]) for (const y of [0, 1, 2]) for (const z of [0, 1, 2]) if (maj(x, y) && maj(y, z) && !maj(x, z)) return false; return true; };

  /* ---------- the rail per scene ---------- */
  const SC = {
    luck: { max: () => luck().gen.length, rate: () => 0.9, start: () => luck().gen.length },
    scale: { max: () => 8, rate: () => 1.8, start: () => 0 },
    vote: { max: () => (S.phase === 'cycle' ? 3 : 6), rate: () => (S.phase === 'cycle' ? 0.8 : 1.1), start: () => (S.phase === 'cycle' ? 3 : 6) }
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
      ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fillRect(px, y - h / 2, w, h); ctx.strokeStyle = TRV.alpha(color, 0.65); ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, y - h / 2 + 0.5, w - 1, h - 1);
    }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** Canvas text with subscripts written as _{…}; returns its width. */
  function textS(ctx, str, x, y, color, o) {
    o = o || {};
    const size = o.size || 11, runs = str.split(/(_\{[^}]*\})/).filter(Boolean).map((t) => (t.startsWith('_{') ? { t: t.slice(2, -1), sub: true } : { t, sub: false }));
    const font = (r) => `${o.weight ? o.weight + ' ' : ''}${r.sub ? Math.round(size * 0.72) : size}px ${face(o.face)}`;
    let w = 0; for (const r of runs) { ctx.font = font(r); r.w = ctx.measureText(r.t).width; w += r.w; }
    if (o.measure) return w;
    let px = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = color; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    for (const r of runs) { ctx.font = font(r); ctx.fillText(r.t, px, y + (r.sub ? size * 0.3 : 0)); px += r.w; }
    ctx.globalAlpha = 1;
    return w;
  }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  function arrowHead(ctx, x, y, ang, size, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x, y);
    ctx.lineTo(x - size * Math.cos(ang - 0.42), y - size * Math.sin(ang - 0.42)); ctx.lineTo(x - size * Math.cos(ang + 0.42), y - size * Math.sin(ang + 0.42)); ctx.closePath(); ctx.fill();
  }
  function glow(ctx, color, blur) { ctx.shadowColor = color; ctx.shadowBlur = blur; }

  /* ---------- scene: luck ---------- */
  function drawGrid(ctx, gb, an, k, f, words) {
    const fin = glue(an, an.gen.length), ord = blocks(an, fin.label), rv = RD().vals, evs = W().evals, nc = ord.cols.length, nr = ord.rows.length;
    const fs = gb.w < 380 ? 9.5 : gb.w < 480 ? 10.5 : 11.5;
    ctx.font = `${fs}px ${TRV.fonts.data}`;
    const rw = words ? Math.min(gb.w * 0.36, Math.max(...evs.map((e) => ctx.measureText(e).width)) + 16) : 6, hh = words ? 40 : 6;
    const gx = gb.x + rw, gy = gb.y + hh, cw = (gb.w - rw) / nc, ch = (gb.h - hh) / nr;
    const colAt = (b) => ord.cols.indexOf(b), rowAt = (l) => ord.rows.indexOf(l);
    const usedC = new Set(an.R), usedR = new Set(an.E);
    geo.cells = [];
    if (words) {
      text(ctx, `${L('评价', 'evaluation')} ↓   ${S.readout === 'control' ? L('可控抉择', 'control') : L('艺术终局', 'endpoint')} →`, gb.x, gb.y + 7, P.dim, { size: 10.5, face: 'display' });
      ord.cols.forEach((b, c) => text(ctx, rv[b], gx + (c + 0.5) * cw, gb.y + 27, usedC.has(b) ? P.ink : P.faint, { align: 'center', size: fs }));
      ord.rows.forEach((l, r) => text(ctx, evs[l], gx - 8, gy + (r + 0.5) * ch, usedR.has(l) ? P.ink : P.faint, { align: 'right', size: fs }));
    }
    ord.cols.forEach((b, c) => ord.rows.forEach((l, r) => {
      const x = gx + c * cw, y = gy + r * ch;
      ctx.strokeStyle = TRV.alpha(P.dim, 0.28); ctx.lineWidth = 1; ctx.strokeRect(x + 2.5, y + 2.5, cw - 5, ch - 5);
      geo.cells.push({ b, l, x, y, w: cw, h: ch });
    }));
    const done = k >= an.gen.length;
    // the fair classes, once the gluing is complete: one diagonal block each
    if (done) classes(fin.label).forEach((mem, c) => {
      const cs = mem.map((x) => colAt(an.R[x])), rs = mem.map((x) => rowAt(an.E[x]));
      const x0 = gx + Math.min(...cs) * cw + 6, y0 = gy + Math.min(...rs) * ch + 6, x1 = gx + (Math.max(...cs) + 1) * cw - 6, y1 = gy + (Math.max(...rs) + 1) * ch - 6;
      rrect(ctx, x0, y0, x1 - x0, y1 - y0, 10); ctx.fillStyle = TRV.alpha(P.cyan, 0.06); ctx.fill();
      glow(ctx, P.cyan, 8); ctx.strokeStyle = TRV.alpha(P.cyan, 0.85); ctx.lineWidth = 1.6; ctx.stroke(); ctx.shadowBlur = 0;
      if (words) text(ctx, L(`公正类 ${c + 1}`, `fair class ${c + 1}`), x0 + 10, y0 + 1, P.cyan, { size: 10, plate: true });
    });
    // the states as pills inside their cells
    const ph = words ? fs + 13 : clamp(ch * 0.13, 10, 24), pad = 8;
    const byCell = new Map();
    for (let x = 0; x < an.n; x++) { const key = `${an.R[x]}:${an.E[x]}`; if (!byCell.has(key)) byCell.set(key, []); byCell.get(key).push(x); }
    const pos = [], pwid = [];
    byCell.forEach((mem) => {
      const x = mem[0], cx = gx + (colAt(an.R[x]) + 0.5) * cw, cy = gy + (rowAt(an.E[x]) + 0.5) * ch;
      const ws = mem.map((i) => (words ? textS(ctx, W().states[i], 0, 0, P.ink, { size: fs + 1, measure: true }) + 18 : ph * 2.6));
      const tot = ws.reduce((a, b) => a + b, 0) + pad * (mem.length - 1), horiz = tot <= cw - 14;
      if (horiz) { let px = cx - tot / 2; mem.forEach((i, m) => { pos[i] = [px + ws[m] / 2, cy]; pwid[i] = ws[m]; px += ws[m] + pad; }); }
      else mem.forEach((i, m) => { pos[i] = [cx, cy + (m - (mem.length - 1) / 2) * (ph + 6)]; pwid[i] = ws[m]; });
    });
    // links: the generating pairs, glued (solid) or not yet (dashed, dotted); the pair being glued in amber
    const curve = (i, j, bend) => {
      const [x1, y1] = pos[i], [x2, y2] = pos[j], mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / len, ny = (x2 - x1) / len, qx = mx + nx * bend, qy = my + ny * bend;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(qx, qy, x2, y2);
      return [0.25 * x1 + 0.5 * qx + 0.25 * x2, 0.25 * y1 + 0.5 * qy + 0.25 * y2];
    };
    an.gen.forEach((p, m) => {
      const glued = m < k, cur = m === k && f > 0 && !done, wit = p.byR && !p.byE;
      const sameCell = p.byR && p.byE, bend = sameCell ? 0 : (p.byR ? (m % 2 ? 1 : -1) * Math.min(26, cw * 0.18) : (m % 2 ? 1 : -1) * Math.min(18, ch * 0.2));
      ctx.setLineDash(glued || cur ? [] : wit ? [6, 4] : [2, 4]);
      const color = cur ? P.amber : wit ? P.magenta : glued ? P.cyan : P.dim;
      if (cur || glued) glow(ctx, color, cur ? 12 : 6);
      ctx.strokeStyle = TRV.alpha(color, glued || cur || wit ? 0.95 : 0.6); ctx.lineWidth = cur ? 2.6 : glued ? 2 : 1.4;
      const mid = curve(p.i, p.j, bend); ctx.stroke(); ctx.shadowBlur = 0; ctx.setLineDash([]);
      if (words && (wit || cur)) {
        const lab = cur ? (p.byR ? (S.readout === 'control' ? L('同控制', 'same control') : L('同终局', 'same outcome')) : L('同评价', 'same evaluation')) : L('见证', 'witness');
        text(ctx, lab, mid[0], mid[1], cur ? P.amber : P.magenta, { align: 'center', size: 9.5, plate: true });
      }
    });
    geo.pills = [];
    for (let x = 0; x < an.n; x++) {
      if (S.drag && S.drag.i === x && S.drag.moved) continue;
      const [cx, cy] = pos[x], w = pwid[x], inWit = an.witness.some(([i, j]) => i === x || j === x), sel = S.sel === x;
      rrect(ctx, cx - w / 2, cy - ph / 2, w, ph, ph / 2); ctx.fillStyle = TRV.alpha(P.stage, 0.94); ctx.fill();
      ctx.fillStyle = TRV.alpha(P.sigma, 0.14); ctx.fill();
      ctx.strokeStyle = sel ? P.amber : inWit ? TRV.alpha(P.magenta, 0.9) : TRV.alpha(P.ink, 0.55); ctx.lineWidth = sel ? 2.4 : 1.3;
      if (sel) glow(ctx, P.amber, 10); ctx.stroke(); ctx.shadowBlur = 0;
      if (words) textS(ctx, W().states[x], cx, cy, P.ink, { size: fs + 1, align: 'center' });
      geo.pills.push({ i: x, x: cx - w / 2, y: cy - ph / 2, w, h: ph });
    }
    if (S.drag && S.drag.moved) {
      const c = cellAt(S.drag.x, S.drag.y);
      if (c) { ctx.setLineDash([5, 4]); ctx.strokeStyle = P.amber; ctx.lineWidth = 1.6; ctx.strokeRect(c.x + 4, c.y + 4, c.w - 8, c.h - 8); ctx.setLineDash([]); }
      const w = pwid[S.drag.i];
      rrect(ctx, S.drag.x - w / 2, S.drag.y - ph / 2, w, ph, ph / 2); ctx.fillStyle = TRV.alpha(P.stage, 0.94); ctx.fill();
      glow(ctx, P.amber, 12); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.stroke(); ctx.shadowBlur = 0;
      if (words) textS(ctx, W().states[S.drag.i], S.drag.x, S.drag.y, P.ink, { size: fs + 1, align: 'center' });
    }
  }
  /** Strings drawn with textS one after another, a space apart, wrapped at maxW; returns the y below the last line. */
  function flow(ctx, parts, x, y, maxW, size, color) {
    const sp = textS(ctx, ' ', 0, 0, color, { size, measure: true, face: 'body' });
    let px = x;
    for (const p of parts) {
      const w = textS(ctx, p, 0, 0, color, { size, measure: true, face: 'body' });
      if (px > x && px + w > x + maxW) { px = x; y += size + 6; }
      textS(ctx, p, px, y, color, { size, face: 'body' }); px += w + sp;
    }
    return y + size + 10;
  }
  function drawLuckTable(ctx, tb, an, k, f) {
    const gl = glue(an, k), rv = RD().vals, evs = W().evals, cur = k < an.gen.length && f > 0 ? an.gen[k] : null;
    const widths = (fs) => {
      const w0 = Math.max(...W().states.map((s) => textS(ctx, s, 0, 0, P.ink, { size: fs + 1, measure: true }))) + 14;
      ctx.font = `${fs}px ${TRV.fonts.data}`;
      const w1 = Math.max(ctx.measureText(S.readout).width, ...rv.map((v) => ctx.measureText(v).width)) + 14;
      const w2 = Math.max(ctx.measureText('evaluation').width, ...evs.map((v) => ctx.measureText(v).width)) + 12;
      return [w0, w1, w2, ctx.measureText('[4]').width + 2];
    };
    let fs = 11, ws = widths(fs);
    while (ws.reduce((a, b) => a + b, 0) > tb.w && fs > 8.5) { fs -= 0.5; ws = widths(fs); }
    const cols = [0, 1, 2, 3].map((c) => tb.x + ws.slice(0, c).reduce((a, b) => a + b, 0)), rh = Math.min(30, (tb.h - 120) / (an.n + 1)), y0 = tb.y + 16;
    [L('状态', 'state'), S.readout, 'evaluation', L('类', 'class')].forEach((h, c) => text(ctx, h, cols[c], y0, P.dim, { size: fs - 0.5, face: c === 0 || c === 3 ? 'body' : 'data' }));
    ctx.strokeStyle = TRV.alpha(P.dim, 0.4); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tb.x, y0 + 12.5); ctx.lineTo(tb.x + tb.w, y0 + 12.5); ctx.stroke();
    for (let x = 0; x < an.n; x++) {
      const y = y0 + (x + 1) * rh + 6, hot = cur && (cur.i === x || cur.j === x), wit = an.witness.some(([i, j]) => i === x || j === x);
      textS(ctx, W().states[x], cols[0], y, hot ? P.amber : P.ink, { size: fs + 1 });
      text(ctx, rv[an.R[x]], cols[1], y, hot && cur.byR ? P.amber : P.ink, { size: fs });
      text(ctx, evs[an.E[x]], cols[2], y, hot && cur.byE ? P.amber : wit ? P.magenta : P.ink, { size: fs });
      text(ctx, `[${gl.label[x] + 1}]`, cols[3], y, k >= an.gen.length ? P.cyan : P.dim, { size: fs });
    }
    const n = an.witness.length, fsz = Math.max(10, fs);
    let y = y0 + (an.n + 1) * rh + 16;
    y = flow(ctx, n ? [L(`见证对 ${n}：`, `${n} witness pair${n > 1 ? 's' : ''}:`), ...an.witness.map(([i, j]) => `{${W().states[i]}, ${W().states[j]}}`)] : [L('没有见证对', 'no witness pair')], tb.x, y, tb.w, fsz, n ? P.magenta : P.cyan);
    y = flow(ctx, L(`g : B → L 共 ${an.gTotal} 个，满足 evaluation = g ∘ ${S.readout} 的 ${an.gCount} 个`, `${an.gCount} of the ${an.gTotal} maps g : B → L give evaluation = g ∘ ${S.readout}`).split(' '), tb.x, y, tb.w, fsz, an.gCount ? P.cyan : P.magenta);
    flow(ctx, L(`粘合 ${k} / ${an.gen.length} 对 · 现有 ${gl.count} 类`, `${k} / ${an.gen.length} pairs glued · ${gl.count} class${gl.count === 1 ? '' : 'es'} now`).split(' '), tb.x, y, tb.w, fsz, k >= an.gen.length ? P.cyan : P.dim);
  }
  function drawLuck(ctx, bx, words) {
    const an = luck(), k = Math.min(step(), an.gen.length), f = frac(), wide = bx.w >= 640 && words;
    const gb = wide ? { x: bx.x, y: bx.y, w: bx.w * 0.6, h: bx.h } : bx;
    drawGrid(ctx, gb, an, k, f, words);
    if (wide) drawLuckTable(ctx, { x: bx.x + bx.w * 0.64, y: bx.y, w: bx.w * 0.36, h: bx.h }, an, k, f);
  }

  /* ---------- scene: scale ---------- */
  function drawScale(ctx, bx, words) {
    const D = 4.25, s = Math.max(60, Math.min(bx.h - (words ? 26 : 4), bx.w * (words ? 0.5 : 0.56))), px = bx.x + (words ? 30 : 4), py = bx.y + 2;
    const X = (a) => px + (a / D) * s, Y = (b) => py + s - (b / D) * s;
    geo.plane = { x: px, y: py, s, D };
    ctx.fillStyle = TRV.alpha(P.cyan, 0.08); ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(D), Y(0)); ctx.lineTo(X(D), Y(D)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = TRV.alpha(P.magenta, 0.08); ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(0), Y(D)); ctx.lineTo(X(D), Y(D)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = TRV.alpha(P.dim, 0.25); ctx.lineWidth = 1;
    for (let v = 1; v <= 4; v++) { ctx.beginPath(); ctx.moveTo(X(v), Y(0)); ctx.lineTo(X(v), Y(D)); ctx.moveTo(X(0), Y(v)); ctx.lineTo(X(D), Y(v)); ctx.stroke(); }
    ctx.strokeStyle = TRV.alpha(P.ink, 0.5); ctx.strokeRect(X(0) + 0.5, Y(D) + 0.5, s - 1, s - 1);
    ctx.setLineDash([5, 4]); ctx.strokeStyle = TRV.alpha(P.ink, 0.6); ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(D), Y(D)); ctx.stroke(); ctx.setLineDash([]);
    if (words) {
      for (let v = 1; v <= 4; v++) { text(ctx, String(v), X(v), Y(0) + 11, P.dim, { align: 'center', size: 10 }); text(ctx, String(v), X(0) - 8, Y(v), P.dim, { align: 'right', size: 10 }); }
      text(ctx, 'α →', X(D), Y(0) + 22, P.dim, { align: 'right', size: 10.5 }); text(ctx, 'β ↑', X(0) - 8, Y(D) + 2, P.dim, { align: 'right', size: 10.5 });
      text(ctx, L('选 true', 'choose true'), X(3.3), Y(0.3), P.cyan, { align: 'center', size: 11.5, weight: 600, face: 'body' });
      text(ctx, L('选 false', 'choose false'), X(0.8), Y(3.75), P.magenta, { align: 'center', size: 11.5, weight: 600, face: 'body' });
      text(ctx, L('α = β 平局', 'α = β tie'), X(3.15), Y(3.55), P.ink, { align: 'center', size: 10, alpha: 0.8 });
      // the text's pair of scales and the Lean witness
      [[3, 1], [1, 3]].forEach(([a, b]) => { ctx.strokeStyle = TRV.alpha(P.ink, 0.6); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(X(a), Y(b), 7, 0, kit.TAU); ctx.stroke(); });
      [[2, 1], [1, 2]].forEach(([a, b]) => { ctx.strokeStyle = TRV.alpha(P.sigma, 0.8); ctx.lineWidth = 1.2; ctx.strokeRect(X(a) - 4.5, Y(b) - 4.5, 9, 9); });
      text(ctx, 'Lean', X(2) + 8, Y(1) + 10, P.sigma, { size: 9.5 });
    }
    const [a0, b0] = [S.a / 4, S.b / 4], [a1, b1] = [S.b / 4, S.a / 4], [al, be] = scaleAt(clock.t);
    ctx.setLineDash([3, 4]); ctx.strokeStyle = TRV.alpha(P.amber, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(X(a0), Y(b0)); ctx.lineTo(X(a1), Y(b1)); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = TRV.alpha(P.amber, 0.7); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(X(a0), Y(b0), 5, 0, kit.TAU); ctx.stroke();
    glow(ctx, P.amber, 14); ctx.fillStyle = P.amber; ctx.beginPath(); ctx.arc(X(al), Y(be), 6.5, 0, kit.TAU); ctx.fill(); ctx.shadowBlur = 0;
    if (words) text(ctx, `(${fmt(al)}, ${fmt(be)})`, X(al) + (al > 3.2 ? -10 : 10), Y(be) - 13, P.amber, { size: 10.5, align: al > 3.2 ? 'right' : 'left', plate: true });
    // the utility table and the expected utilities
    const rx = px + s + (words ? 34 : 14), rw = bx.x + bx.w - rx;
    if (rw < 60) return;
    const tight = rw < 230, fs = tight ? 9.5 : 11.5, ch = choice(al, be);
    let y = bx.y + (words ? 10 : 4);
    if (words) { text(ctx, tight ? 'u(d, a)' : L('收益 u(学说, 行动)', 'payoff u(doctrine, action)'), rx, y, P.dim, { size: fs, face: tight ? 'data' : 'body' }); y += tight ? 18 : 22; }
    // a narrow stage writes the rows and columns as bare true / false under the caption u(d, a)
    const c0 = rx + (words ? (tight ? 38 : Math.min(92, rw * 0.36)) : 0), cw = tight ? Math.min(40, (rw - 38) / 2) : Math.min(64, (rw - (c0 - rx)) / (words ? 2.9 : 2)), rh = words ? (tight ? 24 : 30) : 16;
    if (words) { text(ctx, tight ? 'true' : 'a = true', c0 + cw * 0.5, y, P.cyan, { align: 'center', size: fs - 1 }); text(ctx, tight ? 'false' : 'a = false', c0 + cw * 1.5, y, P.magenta, { align: 'center', size: fs - 1 }); y += tight ? 14 : 18; }
    [true, false].forEach((d, r) => {
      const yy = y + r * rh, best = d ? 0 : 1;
      if (words) text(ctx, tight ? String(d) : `d = ${d}`, rx, yy + rh / 2, P.ink, { size: fs });
      [true, false].forEach((a, c) => {
        const x = c0 + c * cw, v = util(al, be, d, a);
        ctx.strokeStyle = TRV.alpha(c === best ? (c === 0 ? P.cyan : P.magenta) : P.dim, c === best ? 0.9 : 0.35); ctx.lineWidth = c === best ? 1.6 : 1;
        ctx.strokeRect(x + 3, yy + 3, cw - 6, rh - 6);
        if (words) text(ctx, fmt(v), x + cw / 2, yy + rh / 2, P.ink, { align: 'center', size: fs });
      });
      if (words && !tight) text(ctx, d ? 'true ≻ false' : 'false ≻ true', c0 + 2 * cw + 8, yy + rh / 2, P.dim, { size: fs - 1 });
    });
    y += 2 * rh + (words ? (tight ? 18 : 26) : 8);
    if (words) { text(ctx, tight ? L('期望效用', 'expected utility') : L('期望效用（两学说各 1/2）', 'expected utility (1/2 each)'), rx, y, P.dim, { size: fs, face: 'body' }); y += 18; }
    const bw = rw - (words ? (tight ? 46 : 70) : 6), bh = words ? (tight ? 12 : 16) : 9, gap = words ? (tight ? 28 : 34) : 6;
    if (words) y += 14;
    [[true, P.cyan], [false, P.magenta]].forEach(([a, color], r) => {
      const v = EU(al, be, a), yy = y + r * (bh + gap), win = ch === String(a);
      if (words) text(ctx, `E[u(·, ${a})]`, rx, yy - 9, color, { size: fs - 1 });
      ctx.strokeStyle = TRV.alpha(color, 0.5); ctx.lineWidth = 1; ctx.strokeRect(rx + 0.5, yy + 0.5, bw - 1, bh - 1);
      ctx.fillStyle = TRV.alpha(color, win ? 0.85 : 0.4); if (win) glow(ctx, color, 10); ctx.fillRect(rx, yy, (bw * v) / 2, bh); ctx.shadowBlur = 0;
      if (words) text(ctx, `${fmt(v)}${win ? ' ✓' : ''}`, rx + bw + 8, yy + bh / 2, win ? color : P.dim, { size: fs, weight: win ? 600 : 400 });
    });
    if (words) {
      y += 2 * (bh + gap) - 4;
      text(ctx, ch === 'tie' ? L('平局：两种行动一样好', 'tie: both actions are as good') : L(`选 ${ch}`, `choose ${ch}`), rx, y, ch === 'true' ? P.cyan : ch === 'false' ? P.magenta : P.ink, { size: fs + 1.5, weight: 600, face: 'body' });
    }
  }

  /* ---------- scene: vote ---------- */
  function disc(ctx, x, y, r, label, o) {
    o = o || {};
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU); ctx.fillStyle = TRV.alpha(P.stage, 0.95); ctx.fill(); ctx.fillStyle = TRV.alpha(P.sigma, 0.16); ctx.fill();
    ctx.strokeStyle = o.ring || TRV.alpha(P.ink, 0.6); ctx.lineWidth = o.ring ? 2.2 : 1.3; if (o.ring) glow(ctx, o.ring, 10); ctx.stroke(); ctx.shadowBlur = 0;
    if (label != null) text(ctx, String(label), x, y + 0.5, P.ink, { align: 'center', size: Math.round(r * 0.95), weight: 600, face: 'display' });
  }
  function voteNow() {
    const k = step(), f = frac(), max = S.phase === 'cycle' ? 3 : 6;
    if (S.phase === 'cycle') return { counted: Math.min(k, 3), cur: k < 3 && f > 0 ? PAIRS3[k] : null, agenda: null, resolved: 0 };
    return { counted: 3, cur: null, agenda: k < max && f > 0 ? k : null, resolved: Math.min(k, max) };
  }
  function drawBallots(ctx, bb, words, vn) {
    const cw = bb.w / 3, r = clamp(Math.min(cw * 0.2, (bb.h - (words ? 46 : 6)) / 8), 8, 19);
    geo.ballots = [];
    for (let v = 0; v < 3; v++) {
      const cx = bb.x + (v + 0.5) * cw, top = bb.y + (words ? 26 : 2), gap = (bb.h - (words ? 46 : 6)) / 3;
      if (words) text(ctx, L(`选民 ${v}`, `voter ${v}`), cx, bb.y + 8, P.dim, { align: 'center', size: 10.5, face: 'body' });
      rrect(ctx, cx - cw * 0.36, top - 4, cw * 0.72, gap * 3 + 4, 8); ctx.strokeStyle = TRV.alpha(P.dim, 0.35); ctx.lineWidth = 1; ctx.stroke();
      geo.ballots.push({ v, x: cx - cw * 0.36, y: top - 4, w: cw * 0.72, h: gap * 3 + 4 });
      S.ballots[v].forEach((c, rank) => {
        const y = top + (rank + 0.5) * gap, hot = vn.cur && vn.cur.includes(c);
        disc(ctx, cx, y, r, c, { ring: hot ? P.amber : null });
        if (words && rank < 2) { const yy = y + gap / 2; ctx.strokeStyle = TRV.alpha(P.dim, 0.8); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(cx - 5, yy - 2.5); ctx.lineTo(cx, yy + 2.5); ctx.lineTo(cx + 5, yy - 2.5); ctx.stroke(); }
      });
      if (words && vn.cur) { const [x, y] = vn.cur, pick = prefers(v, x, y) ? x : y; text(ctx, L(`投 ${pick}`, `for ${pick}`), cx, top + gap * 3 + 12, P.amber, { align: 'center', size: 10.5 }); }
    }
  }
  function drawTriangle(ctx, tb, words, vn) {
    const R = clamp(Math.min(tb.w, tb.h) * 0.36, 30, 120), cx = tb.x + tb.w / 2, cy = tb.y + tb.h / 2 + R * 0.12, r = clamp(R * 0.2, 9, 20);
    const pt = [[cx, cy - R], [cx + R * 0.87, cy + R * 0.5], [cx - R * 0.87, cy + R * 0.5]];
    const counted = PAIRS3.slice(0, vn.counted), ag = vn.agenda != null ? AGENDAS[vn.agenda] : null;
    const hotEdges = ag ? [[ag[0], ag[1]], [pw(ag[0], ag[1]), ag[2]]] : [];
    PAIRS3.forEach((pr, m) => {
      const isCounted = m < vn.counted, isCur = vn.cur && vn.cur === pr, hot = hotEdges.some(([x, y]) => (x === pr[0] && y === pr[1]) || (x === pr[1] && y === pr[0]));
      const [w, l] = edgeOf(pr), [x1, y1] = pt[w], [x2, y2] = pt[l], ang = Math.atan2(y2 - y1, x2 - x1);
      const sx = x1 + Math.cos(ang) * (r + 4), sy = y1 + Math.sin(ang) * (r + 4), ex = x2 - Math.cos(ang) * (r + 6), ey = y2 - Math.sin(ang) * (r + 6);
      const color = isCur || hot ? P.amber : isCounted ? P.cyan : P.dim;
      ctx.setLineDash(isCounted || isCur ? [] : [2, 4]); ctx.strokeStyle = TRV.alpha(color, isCounted || isCur ? 0.95 : 0.5); ctx.lineWidth = isCur || hot ? 2.6 : 2;
      if (isCur || hot) glow(ctx, P.amber, 10);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ctx.shadowBlur = 0; ctx.setLineDash([]);
      if (isCounted || isCur) arrowHead(ctx, ex, ey, ang, 10, color);
      if (words && (isCounted || isCur)) {
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, ox = mx - cx, oy = my - cy, d = Math.hypot(ox, oy) || 1;
        text(ctx, `${votes(w, l)} : ${votes(l, w)}`, mx + (ox / d) * 16, my + (oy / d) * 16, color, { align: 'center', size: 10.5, plate: true });
      }
    });
    const cyc = cycle(), win = ag ? winnerOf(ag) : null;
    pt.forEach(([x, y], c) => disc(ctx, x, y, r, words ? c : null, { ring: win === c ? P.amber : null }));
    if (words && vn.counted === 3) {
      const cw = condorcet();
      if (cyc) text(ctx, `${cyc.join(' ≻ ')} ≻ ${cyc[0]}`, cx, cy + R * 0.06, P.magenta, { align: 'center', size: 11.5, weight: 600 });
      else if (cw != null) text(ctx, L(`孔多塞赢家 ${cw}`, `Condorcet winner ${cw}`), cx, cy + R * 0.06, P.cyan, { align: 'center', size: 11, weight: 600, face: 'body' });
    }
  }
  function drawOrders(ctx, ob, words, vn) {
    const edges = PAIRS3.slice(0, vn.counted).map(edgeOf), fs = ob.w < 220 ? 10 : 11, rh = Math.min(26, (ob.h - 70) / 6);
    let y = ob.y + 10;
    if (words) { text(ctx, L('哪种排序能表示多数关系', 'Which ranking represents the majority'), ob.x, y, P.dim, { size: fs, face: 'body' }); y += 22; }
    ORDERS.forEach((o) => {
      const ok = respects(o, edges), bad = edges.find(([w, l]) => o.indexOf(w) > o.indexOf(l));
      text(ctx, o.join(' > '), ob.x, y, ok ? P.ink : P.dim, { size: fs + 0.5 });
      text(ctx, ok ? '✓' : `✗ ${bad[0]} ≻ ${bad[1]}`, ob.x + (words ? Math.min(110, ob.w * 0.5) : 40), y, ok ? P.cyan : P.magenta, { size: fs });
      y += rh;
    });
    if (words) { const rep = representable(); y += 6; text(ctx, L(`含平局共 ${rep.total} 种，与多数一致的 ${vn.counted === 3 ? rep.ok : '…'} 种`, `${rep.total} with ties allowed, ${vn.counted === 3 ? rep.ok : '…'} agree with the majority`), ob.x, y, vn.counted === 3 && !rep.ok ? P.magenta : P.ink, { size: fs, face: 'body' }); }
  }
  function drawAgendas(ctx, ab, words, vn) {
    const fs = ab.w < 230 ? 10 : 11, rh = Math.min(28, (ab.h - 60) / 6.4), cols = [0, 0.4, 0.78].map((u) => ab.x + u * ab.w);
    let y = ab.y + 10;
    geo.rows = [];
    if (words) {
      [L('议程', 'agenda'), L('第一轮', 'round 1'), L('当选', 'winner')].forEach((h, c) => text(ctx, h, cols[c], y, P.dim, { size: fs, face: 'body' }));
      y += 20;
    }
    AGENDAS.forEach((ag, m) => {
      const done = m < vn.resolved, cur = vn.agenda === m, w1 = pw(ag[0], ag[1]), win = winnerOf(ag), color = cur ? P.amber : done ? P.ink : P.faint;
      if (cur) { ctx.fillStyle = TRV.alpha(P.amber, 0.1); ctx.fillRect(ab.x - 6, y - rh / 2, ab.w + 6, rh); }
      text(ctx, `(${ag.join(', ')})`, cols[0], y, color, { size: fs + 0.5 });
      text(ctx, done || cur ? L(`${w1} 胜 ${w1 === ag[0] ? ag[1] : ag[0]}`, `${w1} beats ${w1 === ag[0] ? ag[1] : ag[0]}`) : '…', cols[1], y, color, { size: fs });
      text(ctx, done ? `${win}${win === ag[2] ? L('（末位）', ' (last)') : ''}` : '…', cols[2], y, done ? P.cyan : color, { size: fs, weight: done ? 600 : 400 });
      geo.rows.push({ m, x: ab.x - 6, y: y - rh / 2, w: ab.w + 6, h: rh });
      y += rh;
    });
  }
  function drawVote(ctx, bx, words) {
    const vn = voteNow(), wide = bx.w >= 640;
    if (wide) {
      drawBallots(ctx, { x: bx.x, y: bx.y, w: bx.w * 0.3, h: bx.h }, words, vn);
      drawTriangle(ctx, { x: bx.x + bx.w * 0.31, y: bx.y, w: bx.w * 0.33, h: bx.h }, words, vn);
      const rb = { x: bx.x + bx.w * 0.67, y: bx.y, w: bx.w * 0.33, h: bx.h };
      if (S.phase === 'cycle') drawOrders(ctx, rb, words, vn); else drawAgendas(ctx, rb, words, vn);
    } else {
      const top = bx.h * 0.42;
      drawBallots(ctx, { x: bx.x, y: bx.y, w: bx.w, h: top }, words, vn);
      drawTriangle(ctx, { x: bx.x, y: bx.y + top + 6, w: bx.w * 0.42, h: bx.h - top - 6 }, words, vn);
      const rb = { x: bx.x + bx.w * 0.46, y: bx.y + top + 6, w: bx.w * 0.54, h: bx.h - top - 6 };
      if (S.phase === 'cycle') drawOrders(ctx, rb, words, vn); else drawAgendas(ctx, rb, words, vn);
    }
  }
  function drawThumb(ctx, Wd, H) {
    drawGrid(ctx, { x: Wd * 0.05, y: H * 0.12, w: Wd * 0.48, h: H * 0.76 }, luck(), luck().gen.length, 0, false);
    drawTriangle(ctx, { x: Wd * 0.58, y: H * 0.1, w: Wd * 0.38, h: H * 0.8 }, false, { counted: 3, cur: null, agenda: null, resolved: 0 });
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
    if (S.scene === 'luck') drawLuck(ctx, bx, true); else if (S.scene === 'scale') drawScale(ctx, bx, true); else drawVote(ctx, bx, true);
  }

  /* ---------- the strip ---------- */
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const A = $('plotA'), B = $('plotB'), pad = [30, 12, 10, 20];
    if (S.scene === 'luck') {
      const an = luck(), max = an.gen.length, pts = []; for (let k = 0; k <= max; k++) pts.push([k, glue(an, k).count]);
      let g = kit.plot(A, { x: [0, Math.max(max, 1)], y: [0, an.n + 0.4], pad });
      g.axes({ yTicks: Array.from({ length: an.n + 1 }, (_, i) => i), xTicks: Array.from({ length: max + 1 }, (_, i) => i) });
      pts.forEach(([k, v], i) => { if (i) g.line([[k - 1, pts[i - 1][1]], [k - 1, v], [k, v]], P.cyan, { width: 2 }); g.dot(k, v, P.cyan, 3.5); });
      g.vline(clamp(clock.t, 0, Math.max(max, 1)), P.amber, { alpha: 0.8 });
      $('pATitle').textContent = L('类的个数，随粘合逐对减少', 'Number of classes as the pairs are glued');
      $('pAMeta').textContent = L(`终点 ${pts[pts.length - 1][1]} 类`, `${pts[pts.length - 1][1]} at the end`);
      const rv = RD().vals, spread = rv.map((_, b) => new Set(an.E.filter((_, x) => an.R[x] === b)).size);
      g = kit.plot(B, { x: [-0.5, rv.length - 0.5], y: [0, W().evals.length + 0.5], pad });
      g.axes({ yTicks: Array.from({ length: W().evals.length + 1 }, (_, i) => i), xTicks: rv.map((v, i) => [i, v]) });
      g.hline(1, P.dim, { dash: [4, 3], alpha: 0.8 });
      spread.forEach((v, i) => { g.rect(i - 0.3, 0, i + 0.3, v, v > 1 ? P.magenta : P.cyan, { alpha: 0.7 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pBTitle').textContent = L('每一列里出现几种评价（多于 1 即有见证）', 'Evaluations seen in each column (more than 1 means a witness)');
      $('pBMeta').textContent = S.readout;
    } else if (S.scene === 'scale') {
      const ln = (a) => { const out = []; for (let i = 0; i <= 32; i++) { const [al, be] = scaleAt(i / 4); out.push([i / 4, EU(al, be, a)]); } return out; };
      let g = kit.plot(A, { x: [0, 8], y: [0, 2.1], pad });
      g.axes({ yTicks: [0, 0.5, 1, 1.5, 2], xTicks: [0, 2, 4, 6, 8] });
      g.line(ln(true), P.cyan, { width: 2 }); g.line(ln(false), P.magenta, { width: 2 });
      g.vline(clock.t, P.amber, { alpha: 0.8 });
      $('pATitle').textContent = L('互换途中的期望效用（青：true；品红：false）', 'Expected utility along the swap (cyan: true; magenta: false)');
      $('pAMeta').textContent = `${step()} / 8`;
      const c = gridCounts();
      g = kit.plot(B, { x: [-0.5, 2.5], y: [0, 140], pad });
      g.axes({ yTicks: [0, 40, 80, 120], xTicks: [[0, 'true'], [1, 'false'], [2, L('平局', 'tie')]] });
      [[c.true, P.cyan], [c.false, P.magenta], [c.tie, P.dim]].forEach(([v, col], i) => { g.rect(i - 0.3, 0, i + 0.3, v, col, { alpha: 0.7 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pBTitle').textContent = L('α、β ∈ {¼, …, 4} 的 256 组正标度各选什么', 'What each of the 256 positive scales α, β ∈ {¼, …, 4} chooses');
      $('pBMeta').textContent = '16 × 16';
    } else {
      let g = kit.plot(A, { x: [-0.5, 2.5], y: [0, 3.4], pad });
      g.axes({ yTicks: [0, 1, 2, 3], xTicks: PAIRS3.map(([x, y], i) => [i, `${x}:${y}`]) });
      g.hline(2, P.dim, { dash: [4, 3], alpha: 0.8 });
      PAIRS3.forEach(([x, y], i) => { const v = votes(x, y); g.rect(i - 0.3, 0, i + 0.3, v, v >= 2 ? P.cyan : P.magenta, { alpha: 0.7 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pATitle').textContent = L('每对里偏好前者的选民数（虚线：多数 2）', 'Voters preferring the first of each pair (dashed: majority 2)');
      $('pAMeta').textContent = 'x:y';
      const wins = [0, 1, 2].map((c) => AGENDAS.filter((ag) => winnerOf(ag) === c).length);
      g = kit.plot(B, { x: [-0.5, 2.5], y: [0, 6.5], pad });
      g.axes({ yTicks: [0, 2, 4, 6], xTicks: [[0, '0'], [1, '1'], [2, '2']] });
      wins.forEach((v, i) => { g.rect(i - 0.3, 0, i + 0.3, v, P.cyan, { alpha: 0.7 }); g.text(i, v, String(v), P.ink, { align: 'center', base: 'bottom', dy: -3, size: 10.5 }); });
      $('pBTitle').textContent = L('六个议程里各候选人当选几次', 'How many of the six agendas each candidate wins');
      $('pBMeta').textContent = L('议程', 'agendas');
    }
  }

  /* ---------- words: HUD, legend, readouts ---------- */
  const LEGEND = {
    luck: [['mg', '见证：同列（同读出）而评价不同', 'witness: same column (same readout), different evaluations'], ['cy', '已粘合 · 公正类', 'glued · fair class'], ['dm', '同评价，尚未粘合', 'same evaluation, not glued yet'], ['am', '正在粘合的一对', 'pair being glued']],
    scale: [['cy', '期望效用选 true', 'expected utility chooses true'], ['mg', '期望效用选 false', 'expected utility chooses false'], ['am', '当前标度 (α, β)', 'current scales (α, β)']],
    vote: [['cy', '多数胜出的一方指向落败的一方', 'majority winner points at the loser'], ['mg', '多数循环', 'majority cycle'], ['am', '正在计票的一对 · 正在进行的议程', 'pair being counted · agenda being run']]
  };
  const ROWS = {
    luck: () => [
      S.readout === 'control' ? ['道德运气见证（同控制、异评价）', 'Moral-luck witnesses (same control, different evaluation)'] : ['历史见证（同终局、异评价）', 'History witnesses (same outcome, different evaluation)'],
      [`能写成 evaluation = g ∘ ${S.readout} 的 g`, `Maps g with evaluation = g ∘ ${S.readout}`],
      ['公正类（同评价或同读出的等价闭包）', 'Fair classes (closure of same evaluation or same readout)'],
      ['同时粗于两个核的划分', 'Partitions coarser than both kernels'],
      ['粘合进度', 'Gluing'],
      ['选中的状态', 'Selected state']
    ],
    scale: () => [['期望效用选什么', 'Expected utility chooses'], ['当前标度 (α, β)', 'Current scales (α, β)'], ['学说内的严格比较与起点相同', 'Comparisons inside the doctrines equal to the start'], ['E[u(·, true)] · E[u(·, false)]', 'E[u(·, true)] · E[u(·, false)]'], ['起点与终点的选择', 'Choice at the start and at the end'], ['256 组正标度的选择', 'Choices of 256 positive scales']],
    vote: () => [['多数关系', 'Majority relation'], ['各自传递且完备的选票', 'Ballots that are transitive and complete'], ['逐对计票（已计）', 'Pairwise counts (so far)'], ['多数传递吗 · 能表示它的排序', 'Majority transitive · rankings representing it'], ['六个议程选出谁', 'Who the six agendas elect'], ['当前', 'Now']]
  };
  const yes = (b) => (b ? L('是', 'yes') : L('否', 'no'));
  const setFmt = (xs) => `{${xs.map(nm).join(', ')}}`;
  function drawText() {
    const sc = S.scene;
    let big, hud, note, ro, key;
    if (sc === 'luck') {
      const an = luck(), max = an.gen.length, k = Math.min(step(), max), f = frac(), gl = glue(an, k), fin = glue(an, max), uni = universal(an, fin.label);
      const ctl = S.readout === 'control', rv = RD().vals, evs = W().evals, wName = ctl ? L('道德运气', 'Moral luck') : L('历史敏感', 'History');
      big = L(`${wName} · 见证 ${an.witness.length} 对`, `${wName} · ${an.witness.length} witness pair${an.witness.length === 1 ? '' : 's'}`);
      const w0 = an.witness[0], same = ctl ? L('同控制', 'same control') : L('同终局', 'same outcome');
      if (k < max && f > 0) {
        const p = an.gen[k], why = p.byR && p.byE ? L(`${same}、同评价`, `${same} and same evaluation`) : p.byR ? L(`${same} ${rv[an.R[p.i]]}，评价不同`, `${same} ${rv[an.R[p.i]]}, different evaluations`) : L(`同评价 ${evs[an.E[p.i]]}`, `same evaluation ${evs[an.E[p.i]]}`);
        hud = L(`粘合 ${setFmt([p.i, p.j])}：${why}`, `gluing ${setFmt([p.i, p.j])}: ${why}`);
      } else if (k < max) {
        hud = w0 ? L(`${setFmt(w0)} ${same} ${rv[an.R[w0[0]]]}，评价却是 ${evs[an.E[w0[0]]]} 与 ${evs[an.E[w0[1]]]}：${an.gCount} 个 g 能写成 g ∘ ${S.readout}`, `${setFmt(w0)}: ${same} ${rv[an.R[w0[0]]]}, yet ${evs[an.E[w0[0]]]} and ${evs[an.E[w0[1]]]}: ${an.gCount} maps g give g ∘ ${S.readout}`)
          : L(`没有见证对：评价只依赖 ${S.readout}，${an.gCount} 个 g 可用`, `No witness pair: the evaluation depends on ${S.readout} alone, ${an.gCount} map${an.gCount === 1 ? '' : 's'} g work${an.gCount === 1 ? 's' : ''}`);
      } else {
        const cl = classes(fin.label).map(setFmt).join(' · ');
        hud = ctl ? L(`公正评价 ${fin.count} 类：${cl}`, `Fair evaluation, ${fin.count} class${fin.count === 1 ? '' : 'es'}: ${cl}`)
          : L(`只看终局又与评价相容，只剩 ${fin.count} 类：${cl}`, `Looking at the outcome only and compatible with the evaluation: ${fin.count} class${fin.count === 1 ? '' : 'es'}, ${cl}`);
      }
      const sel = S.sel;
      ro = [
        an.witness.length ? `${an.witness.length} · ${an.witness.map(setFmt).join(' ')}` : '0 <span class="nummark">✓</span>',
        `${an.gCount} / ${an.gTotal} · ${an.gCount ? (ctl ? L('控制原则成立', 'the control principle holds') : L('能只看终局', 'outcome-only works')) : L('不成立', 'fails')}`,
        classes(fin.label).map(setFmt).join(' · '),
        `${uni.both} / ${uni.total} · ${uni.allFair && uni.fairIn ? L('全都粗于公正类，公正类是其中最细的', 'all coarser than the fair classes, which are the finest of them') : L('与公正类不符', 'do not match the fair classes')}`,
        `${k} / ${max} · ${L(`现有 ${gl.count} 类`, `${gl.count} class${gl.count === 1 ? '' : 'es'} now`)}`,
        sel == null ? '—' : `${nm(sel)} · ${rv[an.R[sel]]} · ${evs[an.E[sel]]} · ${L(`公正类 ${fin.label[sel] + 1}`, `fair class ${fin.label[sel] + 1}`)}`
      ];
      note = ctl ? L('见证对一出现，评价就写不成 g ∘ control；粘到底的类是只看控制、又尽量保留原评价区分的最细评价。', 'One witness pair is enough to stop the evaluation from being g ∘ control; the classes left after all the gluing are the finest evaluation that looks only at control while keeping as many distinctions of the original as it can.')
        : L('终局相同、评价不同的路径对，说明评价不能只看结果；与评价相容又只看终局的划分，粘到底只剩这些类。', 'Paths with one outcome and two evaluations show that the evaluation cannot look at outcomes only; a partition compatible with the evaluation that looks only at the outcome is no finer than these classes.');
      key = [L('见证', 'WITNESS'), String(an.witness.length)];
    } else if (sc === 'scale') {
      const [al, be] = scaleAt(clock.t), a0 = S.a / 4, b0 = S.b / 4, ch = choice(al, be), c0 = choice(a0, b0), c1 = choice(b0, a0), same = sameComparisons(al, be, a0, b0), gc = gridCounts();
      const tf = EU(al, be, true), ff = EU(al, be, false);
      big = ch === 'tie' ? L('标度 · 平局', 'Scales · tie') : L(`标度 · 选 ${ch}`, `Scales · choose ${ch}`);
      const k = step();
      if (k === 0 && frac() === 0) hud = L(`(α, β) = (${fmt(al)}, ${fmt(be)})：学说 true 偏好 true，学说 false 偏好 false；期望效用 ${fmt(tf)} 对 ${fmt(ff)}，${ch === 'tie' ? '平局' : '选 ' + ch}`, `(α, β) = (${fmt(al)}, ${fmt(be)}): doctrine true prefers true, doctrine false prefers false; expected utility ${fmt(tf)} against ${fmt(ff)}, ${ch === 'tie' ? 'a tie' : 'choose ' + ch}`);
      else if (k >= 8) hud = L(`换成 (${fmt(al)}, ${fmt(be)})：学说内的 8 项比较 ${same} 项不变，期望效用 ${fmt(tf)} 对 ${fmt(ff)}，${ch === 'tie' ? '平局' : '改选 ' + ch}`, `now (${fmt(al)}, ${fmt(be)}): ${same} of the 8 comparisons inside the doctrines unchanged, expected utility ${fmt(tf)} against ${fmt(ff)}, ${ch === 'tie' ? 'a tie' : (ch === c0 ? 'still ' : 'now ') + ch}`);
      else hud = L(`(α, β) = (${fmt(al)}, ${fmt(be)})：期望效用 ${fmt(tf)} 对 ${fmt(ff)}，${ch === 'tie' ? '恰好平局' : '选 ' + ch}`, `(α, β) = (${fmt(al)}, ${fmt(be)}): expected utility ${fmt(tf)} against ${fmt(ff)}, ${ch === 'tie' ? 'exactly a tie' : 'choose ' + ch}`);
      ro = [
        `${ch === 'tie' ? L('平局', 'tie') : ch} · ${fmt(tf)} ${tf > ff ? '>' : tf < ff ? '<' : '='} ${fmt(ff)}`,
        `(${fmt(al)}, ${fmt(be)}) <small>${L(`起点 (${fmt(a0)}, ${fmt(b0)}) → (${fmt(b0)}, ${fmt(a0)})`, `start (${fmt(a0)}, ${fmt(b0)}) → (${fmt(b0)}, ${fmt(a0)})`)}</small>`,
        `${same} / 8`,
        `α/2 = ${fmt(tf)} · β/2 = ${fmt(ff)}`,
        `${c0 === 'tie' ? L('平局', 'tie') : c0} → ${c1 === 'tie' ? L('平局', 'tie') : c1}`,
        `true ${gc.true} · false ${gc.false} · ${L('平局', 'tie')} ${gc.tie}`
      ];
      note = L('两组正标度下，每个学说内部的排序完全一样；跨学说的期望效用比的是 α/2 与 β/2，所以选择取决于标度，而排序决定不了它。', 'Under any two positive pairs of scales the rankings inside each doctrine are identical; expected utility across doctrines compares α/2 with β/2, so the choice depends on the scales, which the rankings do not fix.');
      key = [L('选择', 'CHOICE'), ch];
    } else {
      const vn = voteNow(), cyc = cycle(), cw = condorcet(), rep = representable(), wins = AGENDAS.map(winnerOf), lastWins = AGENDAS.filter((ag) => winnerOf(ag) === ag[2]).length;
      const elect = [...new Set(wins)].sort();
      const rel = cyc ? `${L('循环', 'cycle')} ${cyc.join(' ≻ ')} ≻ ${cyc[0]}` : cw != null ? L(`孔多塞赢家 ${cw}`, `Condorcet winner ${cw}`) : L('无循环、无赢家', 'no cycle, no winner');
      if (S.phase === 'cycle') {
        big = cyc ? L('投票 · 多数循环', 'Voting · a majority cycle') : L('投票 · 没有循环', 'Voting · no cycle');
        if (vn.cur) { const [x, y] = vn.cur, w = maj(x, y) ? x : y, l = w === x ? y : x; hud = L(`计票 ${x} 对 ${y}：选民 ${[0, 1, 2].filter((v) => prefers(v, w, l)).join('、')} 偏好 ${w}，${votes(w, l)} : ${votes(l, w)}`, `counting ${x} against ${y}: voters ${[0, 1, 2].filter((v) => prefers(v, w, l)).join(', ')} prefer ${w}, ${votes(w, l)} : ${votes(l, w)}`); }
        else if (vn.counted < 3) hud = L(`三张选票各自传递、完备；已计 ${vn.counted} 对`, `three transitive, complete ballots; ${vn.counted} pair${vn.counted === 1 ? '' : 's'} counted`);
        else hud = cyc ? L(`三对都是 2 : 1，多数关系成环：${rep.total} 种排序里 ${rep.ok} 种能表示它`, `all three pairs go 2 : 1 and the majority is a cycle: ${rep.ok} of ${rep.total} rankings represent it`)
          : L(`没有循环：${rel}，${rep.ok} 种排序能表示多数关系`, `no cycle: ${rel}, ${rep.ok} ranking${rep.ok === 1 ? '' : 's'} represent the majority`);
      } else {
        big = L(`投票 · 能当选 ${elect.length} 人`, `Voting · ${elect.length} possible winner${elect.length === 1 ? '' : 's'}`);
        if (vn.agenda != null) { const ag = AGENDAS[vn.agenda], w1 = pw(ag[0], ag[1]); hud = L(`议程 (${ag.join(', ')})：${w1} 胜 ${w1 === ag[0] ? ag[1] : ag[0]}，再对 ${ag[2]}，${winnerOf(ag)} 当选`, `agenda (${ag.join(', ')}): ${w1} beats ${w1 === ag[0] ? ag[1] : ag[0]}, then meets ${ag[2]}; ${winnerOf(ag)} wins`); }
        else if (vn.resolved < 6) hud = L(`选票不变，逐个试议程：已走 ${vn.resolved} 个`, `ballots fixed, trying the agendas one by one: ${vn.resolved} run`);
        else hud = cyc ? L(`六个议程里 ${elect.join('、')} 都能当选：最后进场的总是赢（${lastWins} / 6）`, `${elect.join(', ')} can all win across the six agendas: the last entrant always wins (${lastWins} / 6)`)
          : L(`有孔多塞赢家时议程无能为力：六个议程都选出 ${elect.join('、')}`, `with a Condorcet winner the agenda is powerless: all six agendas elect ${elect.join(', ')}`);
      }
      const tallies = PAIRS3.slice(0, vn.counted).map(([x, y]) => `${x}:${y} ${votes(x, y)}–${votes(y, x)}`);
      ro = [
        rel,
        `${individuallyRational()} / 3`,
        tallies.length ? tallies.join(' · ') : '—',
        `${yes(majTransitive())} · ${rep.ok} / ${rep.total}`,
        `${elect.join(', ')} · ${L(`末位进场者胜 ${lastWins} / 6`, `last entrant wins ${lastWins} / 6`)}`,
        S.phase === 'cycle' ? (vn.cur ? `${vn.cur[0]} vs ${vn.cur[1]}` : L(`已计 ${vn.counted} / 3 对`, `${vn.counted} / 3 pairs counted`)) : vn.agenda != null ? `(${AGENDAS[vn.agenda].join(', ')}) → ${winnerOf(AGENDAS[vn.agenda])}` : L(`已走 ${vn.resolved} / 6 个议程`, `${vn.resolved} / 6 agendas run`)
      ];
      note = L('每张选票都是一个传递、完备的排序，多数关系却成环；于是没有效用标度能表示它，定议程的人可以让任何人当选。', 'Every ballot is a transitive, complete ranking, and yet the majority relation is a cycle: no utility scale represents it, and whoever sets the agenda can make anyone win.');
      key = [L('多数', 'MAJORITY'), cyc ? L('循环', 'CYCLE') : cw != null ? String(cw) : '—'];
    }
    $('hudBig').textContent = big; $('hudSub').innerHTML = hud; $('roNote').innerHTML = note;
    ROWS[sc]().forEach(([zh, en], i) => { const dt = $(`ro${i}t`), h = `<span class="zh">${zh}</span><span class="en">${en}</span>`; if (dt._h !== h) { dt.innerHTML = h; dt._h = h; } $(`ro${i}`).innerHTML = ro[i]; });
    $('roAside').textContent = sc === 'luck' ? (S.readout === 'control' ? 'evaluation = g ∘ control ?' : 'evaluation = g ∘ endpoint ?') : sc === 'scale' ? 'E[u] = ½ u(true, ·) + ½ u(false, ·)' : 'majorityPrefers';
    const leg = LEGEND[sc].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillScene').querySelector('strong').textContent = sc === 'luck' ? L('道德运气', 'MORAL LUCK') : sc === 'scale' ? L('标度', 'SCALES') : L('投票', 'VOTING');
    $('pillKeyName').textContent = key[0]; $('pillKey').querySelector('strong').textContent = key[1];
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); syncControls(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- controls ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 1, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => {
      const k = Math.floor(t + 1e-9), m = Math.round(max);
      if (S.scene === 'luck') return `${Math.min(k, m)} <small>/ ${m} ${L('对已粘合', m === 1 ? 'pair glued' : 'pairs glued')}</small>`;
      if (S.scene === 'scale') { const [al, be] = scaleAt(t); return `(${fmt(al)}, ${fmt(be)}) <small>${Math.min(k, 8)} / 8</small>`; }
      return S.phase === 'cycle' ? `${Math.min(k, 3)} <small>/ 3 ${L('对已计票', 'pairs counted')}</small>` : `${Math.min(k, 6)} <small>/ 6 ${L('个议程', 'agendas')}</small>`;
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
  function setScene(sc, t) { S.scene = sc; S.drag = null; sceneChips.set(sc, true); showPanels(); fitClock(t); }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  function setWorld(v) { S.world = v; S.readout = 'control'; S.lk = fresh(v); S.sel = null; showPanels(); }
  const worldChips = kit.chips($('worldChips'), 'world', (v) => { leave(); setWorld(v); fitClock(); });
  const readoutChips = kit.chips($('readoutChips'), 'readout', (v) => { leave(); if (W().readouts[v]) S.readout = v; S.sel = null; fitClock(); });
  const phaseChips = kit.chips($('phaseChips'), 'phase', (v) => { leave(); S.phase = v; fitClock(); });
  $('resetLuck').addEventListener('click', () => { leave(); S.lk = fresh(S.world); S.sel = null; fitClock(); });
  $('resetVote').addEventListener('click', () => { leave(); S.ballots = LATIN.map((b) => b.slice()); fitClock(); });
  const fa = kit.field($('alpha'), { out: $('alphaOut'), fmt: (v) => `α = ${fmt(v / 4)}`, onInput: (v) => { leave(); S.a = v; fitClock(0); } });
  const fb = kit.field($('beta'), { out: $('betaOut'), fmt: (v) => `β = ${fmt(v / 4)}`, onInput: (v) => { leave(); S.b = v; fitClock(0); } });
  function syncControls() {
    worldChips.set(S.world, true); readoutChips.set(S.readout, true); phaseChips.set(S.phase, true);
    const ep = document.querySelector('#readoutChips [data-readout="endpoint"]'); ep.hidden = !W().readouts.endpoint;
    if (fa.value !== S.a) fa.set(S.a); if (fb.value !== S.b) fb.set(S.b);
  }
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('luck'); }, 2: () => { leave(); setScene('scale'); }, 3: () => { leave(); setScene('vote'); } });

  /* ---------- direct manipulation: a state and a cell, the plane, a ballot, an agenda ---------- */
  const inside = (r, x, y) => r && x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  function cellAt(x, y) { return (geo.cells || []).find((c) => inside(c, x, y)) || null; }
  function hit(x, y) {
    if (S.scene === 'luck') {
      const p = (geo.pills || []).find((r) => inside(r, x, y)); if (p) return { kind: 'pill', i: p.i };
      const c = cellAt(x, y); return c ? { kind: 'cell', b: c.b, l: c.l } : null;
    }
    if (S.scene === 'scale' && geo.plane) {
      const g = geo.plane; if (x < g.x || x > g.x + g.s || y < g.y || y > g.y + g.s) return null;
      return { kind: 'plane', a: clamp(Math.round(((x - g.x) / g.s) * g.D * 4), 1, 16), b: clamp(Math.round(((g.y + g.s - y) / g.s) * g.D * 4), 1, 16) };
    }
    if (S.scene === 'vote') {
      const b = (geo.ballots || []).find((r) => inside(r, x, y)); if (b) return { kind: 'ballot', v: b.v };
      const r = (geo.rows || []).find((q) => inside(q, x, y)); if (r) return { kind: 'row', m: r.m };
    }
    return null;
  }
  function moveState(i, b, l) {
    leave(); S.lk.R[S.readout][i] = b; S.lk.ev[i] = l; S.sel = null; fitClock();
  }
  function setStart(a, b) { leave(); S.a = a; S.b = b; fitClock(0); }
  const cv = $('cv'), local = (ev) => { const r = cv.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; };
  cv.addEventListener('pointerdown', (ev) => {
    const p = local(ev), h = hit(p.x, p.y);
    if (h && h.kind === 'pill') { S.drag = { i: h.i, x0: p.x, y0: p.y, x: p.x, y: p.y, moved: false }; cv.setPointerCapture(ev.pointerId); }
    else if (h && h.kind === 'plane') { S.drag = { plane: true }; cv.setPointerCapture(ev.pointerId); setStart(h.a, h.b); }
  });
  cv.addEventListener('pointermove', (ev) => {
    const p = local(ev);
    if (S.drag && S.drag.plane) { const h = hit(p.x, p.y); if (h && h.kind === 'plane' && (h.a !== S.a || h.b !== S.b)) setStart(h.a, h.b); return; }
    if (S.drag) { S.drag.x = p.x; S.drag.y = p.y; if (Math.hypot(p.x - S.drag.x0, p.y - S.drag.y0) > 6) S.drag.moved = true; if (S.drag.moved) paint(); return; }
    const h = hit(p.x, p.y);
    cv.style.cursor = h && (h.kind !== 'cell' || S.sel != null) ? 'pointer' : 'default';
  });
  cv.addEventListener('pointerup', (ev) => {
    const p = local(ev), d = S.drag; S.drag = null;
    if (d && d.plane) return;
    if (d) {
      if (d.moved) { const c = cellAt(p.x, p.y); if (c) moveState(d.i, c.b, c.l); else paint(); }
      else { S.sel = S.sel === d.i ? null : d.i; paint(); }
      return;
    }
    const h = hit(p.x, p.y); if (!h) return;
    if (h.kind === 'cell' && S.sel != null) moveState(S.sel, h.b, h.l);
    else if (h.kind === 'ballot') { leave(); const k = PERMS.findIndex((q) => q.join() === S.ballots[h.v].join()); S.ballots[h.v] = PERMS[(k + 1) % PERMS.length].slice(); fitClock(); }
    else if (h.kind === 'row' && S.phase === 'agenda') { clock.pause(); clock.set(h.m + 1); }
  });
  cv.addEventListener('pointercancel', () => { S.drag = null; paint(); });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    nagel: { scene: 'luck', world: 'nagel', readout: 'control', play: true, still: 'end' },
    gauguin: { scene: 'luck', world: 'gauguin', readout: 'control', play: true, still: 'end' },
    history: { scene: 'luck', world: 'gauguin', readout: 'endpoint', play: true, still: 'end' },
    reversal: { scene: 'scale', a: 12, b: 4, play: true, still: 'end' },
    cycle: { scene: 'vote', phase: 'cycle', play: true, still: 'end' },
    agenda: { scene: 'vote', phase: 'agenda', play: true, still: 'end' }
  };
  const NOTES = {
    nagel: ['内格尔的鲁莽司机：x<sub>safe</sub> 与 x<sub>hit</sub> 作出同样的鲁莽决定（Reckless），一个没撞到人，评价 MinorFault；一个撞到行人，评价 SevereGuilt。这一对就是道德运气见证，所以 9 个 g : B → L 里没有一个能让 evaluation = g ∘ control。按同控制把这一对粘起来，x<sub>careful</sub> 自成一类：两类就是只看控制的最细公正评价。', 'Nagel\'s reckless drivers: x<sub>safe</sub> and x<sub>hit</sub> make the same reckless decision (Reckless); one hits nobody and is judged MinorFault, the other hits a pedestrian and is judged SevereGuilt. That pair is a moral-luck witness, so none of the 9 maps g : B → L gives evaluation = g ∘ control. Gluing the pair by their equal control leaves x<sub>careful</sub> in a class of its own: these two classes are the finest fair evaluation that looks only at control.'],
    gauguin: ['高更的四条路径：同样弃责（AbandonDuty）的 p<sub>G,succ</sub> 与 p<sub>G,fail</sub> 被评为 VindicatedFault 与 UnforgivenGuilt，是运气见证；守责的两条路径评价相同。逐对粘合后剩两类，{p<sub>G,succ</sub>, p<sub>G,fail</sub>} 与 {p<sub>D,succ</sub>, p<sub>D,fail</sub>}，正是按弃责与守责划分的评价；四个状态的 15 种划分里，同时粗于评价核与控制核的只有 2 种，都粗于这两类。', 'Gauguin\'s four paths: p<sub>G,succ</sub> and p<sub>G,fail</sub>, the same choice to leave (AbandonDuty), are judged VindicatedFault and UnforgivenGuilt, a luck witness; the two paths that stay share their evaluation. After the gluing two classes remain, {p<sub>G,succ</sub>, p<sub>G,fail</sub>} and {p<sub>D,succ</sub>, p<sub>D,fail</sub>}, exactly the evaluation by leaving or staying; of the 15 partitions of the four states only 2 are coarser than both kernels, and both are coarser than these classes.'],
    history: ['把列换成艺术终局：p<sub>G,succ</sub> 与 p<sub>D,succ</sub> 都画出了 Masterpiece，评价却是 VindicatedFault 与 AdmirableVirtue；p<sub>G,fail</sub> 与 p<sub>D,fail</sub> 也一样。于是 9 个 g 没有一个能让 evaluation = g ∘ endpoint：只看结果的评价不存在。按同终局或同评价粘合，四条路径并成一类。', 'Switch the columns to the artistic outcome: p<sub>G,succ</sub> and p<sub>D,succ</sub> both end in a Masterpiece, yet are judged VindicatedFault and AdmirableVirtue; so do p<sub>G,fail</sub> and p<sub>D,fail</sub>. None of the 9 maps g gives evaluation = g ∘ endpoint: there is no evaluation by outcomes alone. Gluing by equal outcome or equal evaluation merges all four paths into one class.'],
    reversal: ['两个学说各占 1/2，u(true, true) = α，u(false, false) = β，其余为 0。时间轴把标度从 (3, 1) 换成 (1, 3)：每个学说内部的 8 项严格比较一项不变，期望效用却从 (1.5, 0.5) 变成 (0.5, 1.5)，最优行动由 true 翻成 false；到 α = β 的中点恰好平局。', 'Two doctrines with probability 1/2 each, u(true, true) = α, u(false, false) = β, 0 otherwise. The rail changes the scales from (3, 1) to (1, 3): not one of the 8 strict comparisons inside the doctrines changes, yet the expected utilities go from (1.5, 0.5) to (0.5, 1.5) and the best action flips from true to false, with an exact tie at the midpoint α = β.'],
    cycle: ['三位选民的排序 0 ≻ 1 ≻ 2、1 ≻ 2 ≻ 0、2 ≻ 0 ≻ 1 各自传递且完备。逐对计票：0 对 1、1 对 2、2 对 0 都以 2 : 1 胜出，多数关系成环。右边的 6 种严格排序每种都违反其中一条，连同含平局的共 13 种排序，没有一种能表示多数关系。', 'The three voters rank 0 ≻ 1 ≻ 2, 1 ≻ 2 ≻ 0 and 2 ≻ 0 ≻ 1, each transitive and complete. Counting pair by pair, 0 beats 1, 1 beats 2 and 2 beats 0, each 2 : 1, so the majority relation is a cycle. Each of the 6 strict rankings on the right breaks one of these edges, and of all 13 rankings with ties allowed none represents the majority.'],
    agenda: ['两两淘汰：前两位先比，胜者再对第三位。在这个循环下，最后进场的人总是赢：议程 (1, 2, 0) 选出 0，(2, 0, 1) 选出 1，(0, 1, 2) 选出 2，其余三个议程也一样。选票一张没改，定顺序的人就能定结果。', 'Pairwise elimination: the first two meet, and their winner meets the third. Under this cycle the last entrant always wins: the agenda (1, 2, 0) elects 0, (2, 0, 1) elects 1, (0, 1, 2) elects 2, and the other three agendas follow the same rule. Not one ballot changes, and whoever sets the order sets the result.']
  };
  const FIGURE_NOTES = {
    nagel: ['同控制 Reckless 而评价不同：公正评价两类。', 'Same control, different evaluations: a fair evaluation of two classes.'],
    gauguin: ['四条路径粘成弃责与守责两类。', 'Four paths glue into leaving and staying.'],
    history: ['同一终局评价不同，四条路径并成一类。', 'One outcome, two evaluations: all four paths merge.'],
    reversal: ['(3, 1) 选 true，(1, 3) 选 false。', '(3, 1) chooses true, (1, 3) chooses false.'],
    cycle: ['三对都是 2 : 1，多数成环。', 'All three pairs go 2 : 1: a majority cycle.'],
    agenda: ['六个议程，最后进场的总是赢。', 'Six agendas: the last entrant always wins.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    S.sel = null; S.drag = null;
    if (p.world) { S.world = p.world; S.readout = p.readout; S.lk = fresh(p.world); }
    if (p.a != null) { S.a = p.a; S.b = p.b; }
    if (p.phase) { S.phase = p.phase; S.ballots = LATIN.map((b) => b.slice()); }
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：移动状态、换读出，拖标度平面，改选票，拖时间轴。随时可以再选一张卡。', 'Free play: move states, switch the readout, drag on the plane of scales, change ballots, scrub the rail. Pick a card again at any time.'] });

  // the drawer repeats every evidence box of the page
  const all = $('allEvidence');
  document.querySelectorAll('#readouts .lean, #evidence .lean').forEach((el) => { const c = el.cloneNode(true); c.removeAttribute('data-scenes'); c.removeAttribute('data-worlds'); c.hidden = false; all.appendChild(c); });
  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = cv.getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.LA_DEBUG = {
    get state() {
      const an = luck(), max = an.gen.length, k = Math.min(step(), max), fin = glue(an, max), [al, be] = scaleAt(clock.t), vn = voteNow();
      return {
        scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        world: S.world, readout: S.readout, R: an.R.slice(), E: an.E.slice(), witness: an.witness.map((p) => p.slice()), gCount: an.gCount, gTotal: an.gTotal,
        gen: an.gen.map((p) => [p.i, p.j]), k, classes: glue(an, k).label, fair: fin.label, universal: universal(an, fin.label), sel: S.sel,
        a: S.a, b: S.b, alpha: al, beta: be, eu: [EU(al, be, true), EU(al, be, false)], choice: choice(al, be), same: sameComparisons(al, be, S.a / 4, S.b / 4), grid: gridCounts(),
        phase: S.phase, ballots: S.ballots.map((b) => b.slice()), counted: vn.counted, agenda: vn.agenda, resolved: vn.resolved,
        maj: [0, 1, 2].map((x) => [0, 1, 2].map((y) => maj(x, y))), cycle: cycle(), condorcet: condorcet(), representable: representable(),
        rational: individuallyRational(), majTransitive: majTransitive(), agendas: AGENDAS.map((ag) => ({ agenda: ag.slice(), winner: winnerOf(ag) })),
        readouts: [0, 1, 2, 3, 4, 5].map((i) => $(`ro${i}`).textContent), hud: $('hudSub').textContent, big: $('hudBig').textContent
      };
    },
    /** The current case's tables as the page holds them (before any edit). */
    table: () => ({ world: S.world, states: W().states.slice(), readouts: Object.fromEntries(Object.entries(W().readouts).map(([k, r]) => [k, { vals: r.vals.slice(), of: r.of.slice() }])), evals: W().evals.slice(), ev: W().ev.slice(), latin: LATIN.map((b) => b.slice()) }),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc),
    point: {
      pill: (i) => { const r = (geo.pills || []).find((q) => q.i === i); return r ? at(r.x + r.w / 2, r.y + r.h / 2) : null; },
      cell: (b, l) => { const c = (geo.cells || []).find((q) => q.b === b && q.l === l); return c ? at(c.x + c.w * 0.5, c.y + c.h * 0.82) : null; },
      plane: (a, b) => { const g = geo.plane; return g ? at(g.x + (a / 4 / g.D) * g.s, g.y + g.s - (b / 4 / g.D) * g.s) : null; },
      ballot: (v) => { const r = (geo.ballots || []).find((q) => q.v === v); return r ? at(r.x + r.w / 2, r.y + 6) : null; },
      row: (m) => { const r = (geo.rows || []).find((q) => q.m === m); return r ? at(r.x + r.w / 2, r.y + r.h / 2) : null; }
    }
  };
  /** Cover: Gauguin's paths glued into their two fair classes beside the majority cycle. */
  window.TRV_THUMB = () => {
    S.world = 'gauguin'; S.readout = 'control'; S.lk = fresh('gauguin'); S.ballots = LATIN.map((b) => b.slice()); S.scene = 'luck';
    clock.setMax(luck().gen.length, true); clock.set(luck().gen.length, true); paint.now();
  };
  cards.pick(cards.initial('gauguin'));   // a chapter may cite another card: ::: {.viz src="luck-and-agenda" preset="cycle"}
  booting = false;
  paint();
})();
