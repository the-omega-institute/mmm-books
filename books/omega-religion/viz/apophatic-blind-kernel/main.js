/* APOPHATIC//KERNEL · 否定盲核: four finite models of chapter 4 of OMEGA//RELIG, each on a row of tokens.
     twist  X = Bool × Bool, target b, the lexicon Γ = {0, 1, a, ¬a} hides τ(a, b) = (a, ¬b); the rail adds the four
            names and then a candidate; the blind residual is the two τ-pairs, a flipped candidate splits them
     peel   six states, the filtration S₀ = ∅ ⊂ {D₁} ⊂ {D₁, D₂} ⊂ Γ; ordered defects 10, 6, 6, 4; fiber knowledge K and
            possibility M of the current readout; clicking a state toggles it in P (the target is the indicator of P)
     four   f : s₁ ↦ b₁, s₂ ↦ b₂, s₃ s₄ s₅ ↦ b₃, an empty fiber over b₄; the four evidence phases of a truth set A, and
            f(Aᶜ) against (f(A))ᶜ on the image; the rail fills A up to its saturation f⁻¹(f(A))
     chain  P₀ = {s₁}, U₀ = P₀ ⊂ U₁ ⊂ … ⊂ U₄ = X; relative negation splits as (U_(k−1) \ P₀) ∪ (U_k \ U_(k−1))
   Every set on the page is enumerated from these tables. Colours: cyan = target 1 / in P / in A / P₀; magenta = a
   defect pair or the relative negation; violet = τ or possibility; amber = the step just taken. Probe: AB_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const setStr = (names, idx) => (idx.length ? '{' + idx.map((i) => names[i]).join(', ') + '}' : '∅');
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

  /* ---------- the four finite models ---------- */
  const TW = { n: 4, names: ['s₀⁺', 's₀⁻', 's₁⁺', 's₁⁻'], a: [0, 0, 1, 1], b: [1, 0, 1, 0], tau: [1, 0, 3, 2] };
  TW.lex = [['0', () => 0], ['1', () => 1], ['a', (i) => TW.a[i]], ['¬a', (i) => 1 - TW.a[i]]];
  TW.cand = { xor: ['a ⊕ b', (i) => TW.a[i] ^ TW.b[i]], notb: ['¬b', (i) => 1 - TW.b[i]], a: ['a', (i) => TW.a[i]] };
  const PE = { n: 6, names: ['x₁', 'x₂', 'x₃', 'x₄', 'x₅⁺', 'x₅⁻'], D: [[0, 0, 1, 1, 1, 1], [0, 1, 2, 2, 2, 2], [0, 1, 2, 3, 3, 3]], dn: ['D₁', 'D₂', 'D₃'] };
  const FO = { n: 5, names: ['s₁', 's₂', 's₃', 's₄', 's₅'], f: [0, 1, 2, 2, 2], labels: ['b₁', 'b₂', 'b₃', 'b₄'], image: [0, 1, 2] };
  const CH = { n: 5, names: ['s₁', 's₂', 's₃', 's₄', 's₅'], P0: [0], U: [[0], [0, 1], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]] };   // U[0] = P₀
  const SUBK = ['₀', '₁', '₂', '₃', '₄', '₅'];

  /** The fibers of a readout (classes of `key`), in the order of their first state. */
  function groupsOf(n, key) {
    const at = new Map(), out = [];
    for (let i = 0; i < n; i++) { const k = key(i); if (!at.has(k)) { at.set(k, out.length); out.push([]); } out[at.get(k)].push(i); }
    return out;
  }
  /** defectRelation(readout, target): ordered pairs with the same reading and different targets. */
  function defectPairs(n, key, target) {
    const out = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && key(i) === key(j) && target(i) !== target(j)) out.push([i, j]);
    return out;
  }
  const unordered = (pairs) => pairs.filter(([i, j]) => i < j);
  const keyOf = (fns) => (i) => fns.map((f) => f(i)).join(',');

  /* twist */
  const twFns = (k, cand) => { const f = TW.lex.slice(0, Math.min(k, 4)).map((d) => d[1]); if (k >= 5) f.push(TW.cand[cand][1]); return f; };
  const twTarget = (i) => TW.b[i];
  /** blindResidual(Γ, q, b) = defectRelation(q, b) ∩ jointKernel(Γ), from the definition (q is constant). */
  const twBlind = () => { const out = []; for (const i of range(4)) for (const j of range(4)) if (i !== j && TW.b[i] !== TW.b[j] && TW.lex.every(([, d]) => d(i) === d(j))) out.push([i, j]); return out; };
  const twHidden = () => TW.lex.every(([, d]) => range(4).every((i) => d(TW.tau[i]) === d(i)));
  const twTargetNeg = () => range(4).every((i) => TW.b[TW.tau[i]] === 1 - TW.b[i]);
  function twCand(cand) {
    const c = TW.cand[cand][1], blind = twBlind();
    return { code: TW.cand[cand][0], values: range(4).map(c), negating: range(4).every((i) => c(TW.tau[i]) === 1 - c(i)),
      productive: blind.some(([l, r]) => c(l) !== c(r)),
      escape: range(4).some((l) => range(4).some((r) => TW.lex.every(([, d]) => d(l) === d(r)) && c(l) !== c(r))) };
  }
  const twDefect = (k) => defectPairs(4, keyOf(twFns(k, S.cand)), twTarget);

  /* peel */
  const peKey = (k) => (i) => PE.D.slice(0, k).map((r) => r[i]).join(',');
  const inP = (i) => (S.P.has(i) ? 1 : 0);
  const peDefect = (k) => defectPairs(6, peKey(k), inP);
  const peBlind = () => { const out = []; for (const i of range(6)) for (const j of range(6)) if (i !== j && inP(i) !== inP(j) && PE.D.every((r) => r[i] === r[j])) out.push([i, j]); return out; };
  const knowledge = (key, n, Pm) => range(n).filter((a) => range(n).every((x) => key(x) !== key(a) || Pm(x)));
  const possibility = (key, n, Pm) => range(n).filter((a) => range(n).some((x) => key(x) === key(a) && Pm(x)));
  function peModal(k) {
    const key = peKey(k), Pm = (x) => S.P.has(x), Pc = (x) => !S.P.has(x);
    const K = knowledge(key, 6, Pm), M = possibility(key, 6, Pm), Kc = knowledge(key, 6, Pc), Mc = possibility(key, 6, Pc);
    return { K, M, Kc, Mc, dual: sameSet(K, range(6).filter((a) => !Mc.includes(a))) };
  }

  /* four */
  const fiberOf = (b) => range(5).filter((i) => FO.f[i] === b);
  /** The reader's A, the states of the fibers it touches that are missing from it, and A after k of them are added. */
  function foA(k) {
    const base = [...S.A].sort((x, y) => x - y), sat = range(5).filter((i) => base.some((j) => FO.f[j] === FO.f[i])), miss = sat.filter((i) => !S.A.has(i));
    return { base, miss, cur: new Set([...base, ...miss.slice(0, k)]) };
  }
  const PHASES = ['stableTrue', 'stableFalse', 'undecided', 'impossible'];
  /** Which of the four PhaseHolds clauses hold for the fiber over b (the four-phase law says: exactly one). */
  function phaseHolds(b, A) {
    const fb = fiberOf(b);
    return { impossible: fb.length === 0, stableTrue: fb.length > 0 && fb.every((x) => A.has(x)), stableFalse: fb.length > 0 && fb.every((x) => !A.has(x)),
      undecided: fb.some((x) => A.has(x)) && fb.some((y) => !A.has(y)) };
  }
  const phaseOf = (b, A) => { const h = phaseHolds(b, A); return PHASES.filter((p) => h[p]); };
  function foImages(A) {
    const imgC = FO.image.filter((b) => range(5).some((x) => !A.has(x) && FO.f[x] === b));
    const cImg = FO.image.filter((b) => !range(5).some((x) => A.has(x) && FO.f[x] === b));
    const sat = range(5).every((x) => A.has(x) === range(5).some((y) => A.has(y) && FO.f[y] === FO.f[x]));
    return { imgC, cImg, equal: sameSet(imgC, cImg), sat };
  }

  /* chain */
  function chLevel(k) {
    const U = CH.U[k], prev = CH.U[k - 1], neg = U.filter((x) => !CH.P0.includes(x)), old = prev.filter((x) => !CH.P0.includes(x)), fresh = U.filter((x) => !prev.includes(x));
    const regions = range(k).map((j) => CH.U[j + 1].filter((x) => !CH.U[j].includes(x)));
    const disjoint = regions.every((r, i) => regions.every((s, j) => i === j || !r.some((x) => s.includes(x))));
    return { k, U, prev, neg, old, fresh, decomposes: sameSet(neg, [...new Set([...old, ...fresh])]), split: !old.some((x) => fresh.includes(x)),
      regions, disjoint, noneP0: regions.every((r) => !sameSet(r, CH.P0)) };
  }

  /* ---------- state and rail ---------- */
  const S = { scene: 'twist', cand: 'xor', P: new Set([4]), modal: false, A: new Set([0, 2]) };
  let geo = { tokens: [] };
  const SC = {
    twist: { max: () => 5, rate: 1.1, start: 4 },
    peel: { max: () => 3, rate: 0.9, start: 3 },
    four: { max: () => Math.max(foA(0).miss.length, 1e-9), rate: 1, start: 0 },
    chain: { max: () => 3, rate: 0.9, start: 3 }
  };
  const stepOf = (t, max) => clamp(Math.floor(t + 1e-9), 0, Math.floor(max + 1e-9));
  const step = () => stepOf(clock.t, clock.max);
  const fracOf = (t, max) => { const k = stepOf(t, max); return k < Math.floor(max + 1e-9) ? clamp(t - k, 0, 1) : 0; };

  /* ---------- canvas text ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.within) { const w = ctx.measureText(str).width, a = o.align || 'left', lo = o.within[0] + (a === 'center' ? w / 2 : a === 'right' ? w : 0), hi = o.within[1] - (a === 'center' ? w / 2 : a === 'left' ? w : 0); x = clamp(x, lo, Math.max(lo, hi)); }
    if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const width = (ctx, str, size, f) => { ctx.font = `${size}px ${face(f)}`; return ctx.measureText(str).width; };
  /** Two label levels, so that no two labels on one level overlap: items sorted by x, each { x, s }. */
  function levels(ctx, items, size) {
    const right = [-1e9, -1e9];
    return items.map((it) => {
      const w = width(ctx, it.s, size), l = it.x - w / 2;
      for (let lv = 0; lv < 2; lv++) if (l > right[lv] + 6) { right[lv] = it.x + w / 2; return lv; }
      right[1] = it.x + w / 2; return 1;
    });
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }

  /* ---------- the token row ---------- */
  /** Positions of n tokens grouped into fibers (in order), with a gap between fibers and `extra` empty boxes at the end. */
  function rowGeom(groups, n, x0, w, o) {
    o = o || {};
    const gap = o.gap == null ? 0.7 : o.gap, extra = o.extra || 0, units = n + gap * (groups.length - 1 + extra) + extra;
    const cell = Math.min(o.maxCell || 130, w / units), pos = new Array(n), boxes = [];
    let c = x0 + (w - units * cell) / 2;
    groups.forEach((g, gi) => { if (gi) c += gap * cell; const l = c; g.forEach((i) => { pos[i] = c + cell / 2; c += cell; }); boxes.push({ l, r: c, members: g }); });
    for (let e = 0; e < extra; e++) { c += gap * cell; boxes.push({ l: c, r: c + cell, members: [], empty: true }); c += cell; }
    return { pos, boxes, cell };
  }
  function token(ctx, x, y, r, o) {
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); } else { ctx.fillStyle = P.stage; ctx.fill(); }
    ctx.lineWidth = 1.6; ctx.strokeStyle = o.stroke || (o.fill ? o.fill : TRV.alpha(P.ink, 0.75)); if (o.dash) ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 2; ctx.shadowColor = o.ring; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, r + 4.5, 0, kit.TAU); ctx.stroke(); ctx.shadowBlur = 0; }
    ctx.globalAlpha = 1;
  }
  function box(ctx, l, r, top, h, o) {
    o = o || {};
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    rrect(ctx, l + 3, top, r - l - 6, h, 7); ctx.fillStyle = TRV.alpha(P.lineHot, o.empty ? 0.04 : 0.1); ctx.fill();
    ctx.strokeStyle = o.stroke || P.lineHot; ctx.lineWidth = 1.2; if (o.empty) ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = 1;
  }
  function arc(ctx, x1, x2, y, maxH, color, o) {
    o = o || {};
    const h = Math.min(maxH, 10 + Math.abs(x2 - x1) * 0.34);
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.strokeStyle = color; ctx.lineWidth = o.width || 1.6;
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo((x1 + x2) / 2, y - 2 * h, x2, y); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  /** A row of name chips (the lexicon in use): state 'on' | 'now' | 'off'. Returns its height. */
  function nameChips(ctx, chips, cx, y, maxW, words) {
    if (!words || !chips.length) return 0;
    const size = 11, pad = 7, gap = 6, ws = chips.map((c) => width(ctx, c.s, size) + 2 * pad), total = ws.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
    const scale = total > maxW ? maxW / total : 1;
    let x = cx - Math.min(total, maxW) / 2;
    chips.forEach((c, i) => {
      const w = ws[i] * scale, col = c.state === 'now' ? P.amber : c.state === 'on' ? P.ink : P.faint;
      rrect(ctx, x, y - 9, w, 18, 4); ctx.strokeStyle = TRV.alpha(col, c.state === 'off' ? 0.5 : 0.9); ctx.lineWidth = c.state === 'now' ? 1.6 : 1; ctx.stroke();
      text(ctx, c.s, x + w / 2, y + 0.5, col, { align: 'center', size: size * Math.max(0.82, scale) });
      x += w + gap * scale;
    });
    return 22;
  }

  /** The common board of the twist and peel scenes: fibers at step k blending into those of step k + 1. */
  function drawFibers(ctx, bx, sp, words) {
    const { n, names, gA, gB, e } = sp, rowsN = sp.rows ? sp.rows.length : 0, labW = words && (rowsN || sp.cand) ? clamp(bx.w * 0.16, 44, 84) : 0;
    const x0 = bx.x + labW, w = bx.w - labW;
    const A = rowGeom(gA, n, x0, w), B = rowGeom(gB, n, x0, w), cell = A.cell, pos = range(n).map((i) => A.pos[i] + (B.pos[i] - A.pos[i]) * e);
    const r = clamp(cell * 0.25, 8, 26), nameSize = clamp(cell * 0.16, 10, 15), labSize = clamp(cell * 0.12, 10.5, 13);
    const boxH = 2 * r + (words ? nameSize + 14 : 10), tauH = sp.tau ? 18 : 0, labH = words ? 2 * labSize + 8 : 0, rowH = clamp((bx.h - 150) / Math.max(1, rowsN), 13, 24);
    const rowsH = rowsN * rowH + (rowsN ? 6 : 0), candH = sp.cand && words ? labSize + 8 : 0, chipsH = words && sp.chips ? 26 : 0;
    const fixed = boxH + tauH + labH + rowsH + candH + chipsH + 12, archH = clamp(bx.h - fixed, 22, Math.max(92, bx.h * 0.36)), total = archH + fixed;
    let y = bx.y + Math.max(0, (bx.h - total) / 2) + archH;
    const top = y + 4, ty = top + r + 5;
    geo.tokens = range(n).map((i) => ({ i, x: pos[i], y: ty, r }));
    // the fibers of step k fade out while those of step k + 1 fade in
    const drawBoxes = (G, alpha) => G.boxes.forEach((b) => { const l = Math.min(...b.members.map((i) => pos[i])) - cell / 2, rr = Math.max(...b.members.map((i) => pos[i])) + cell / 2; box(ctx, l, rr, top, boxH, { alpha }); });
    drawBoxes(A, 1 - e); if (e > 0) drawBoxes(B, e);
    // defect arcs: a pair in the blind residual is bright; a pair the next step removes fades
    const blind = new Set(sp.blind.map(([i, j]) => `${i},${j}`)), keep = new Set(sp.arcsB.map(([i, j]) => `${i},${j}`));
    for (const [i, j] of sp.arcsA) {
      const isBlind = blind.has(`${i},${j}`), fading = !keep.has(`${i},${j}`);
      arc(ctx, pos[i], pos[j], top - 2, archH - 6, P.magenta, { width: isBlind ? 2.4 : 1.4, alpha: (isBlind ? 1 : 0.55) * (fading ? 1 - e : 1), glow: isBlind ? 8 : 0 });
    }
    for (const i of range(n)) {
      const on = sp.target(i);
      token(ctx, pos[i], ty, r, { fill: on ? P.cyan : null, stroke: on ? P.cyan : TRV.alpha(P.ink, 0.8), ring: sp.ring && sp.ring(i) ? P.amber : null });
      if (words) text(ctx, names[i], pos[i], ty + r + 6 + nameSize / 2, P.ink, { align: 'center', size: nameSize });
    }
    y = top + boxH + 4;
    if (sp.tau) {     // τ joins the two states of each a-class: a small violet bracket under the boxes
      for (const [i, j] of sp.tau) {
        ctx.strokeStyle = P.violet; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(pos[i], y); ctx.quadraticCurveTo((pos[i] + pos[j]) / 2, y + 14, pos[j], y); ctx.stroke();
        for (const p of [pos[i], pos[j]]) { ctx.fillStyle = P.violet; ctx.beginPath(); ctx.moveTo(p, y - 1); ctx.lineTo(p - 3.5, y + 5); ctx.lineTo(p + 3.5, y + 5); ctx.closePath(); ctx.fill(); }
        if (words) text(ctx, 'τ', (pos[i] + pos[j]) / 2, y + 9, P.violet, { align: 'center', size: 11, halo: true });
      }
      y += tauH;
    }
    if (words) {     // the reading of each fiber, under its box
      const G = e > 0.5 ? B : A, items = G.boxes.map((b) => ({ x: (Math.min(...b.members.map((i) => pos[i])) + Math.max(...b.members.map((i) => pos[i]))) / 2, s: sp.label(b.members, e > 0.5) }));
      const lv = levels(ctx, items, labSize);
      items.forEach((it, q) => text(ctx, it.s, it.x, y + labSize * 0.75 + lv[q] * (labSize + 3), P.dim, { align: 'center', size: labSize, within: [bx.x, bx.x + bx.w] }));
      y += labH;
    }
    if (sp.cand && words) {
      text(ctx, sp.cand.code, x0 - 8, y + labSize / 2, P.ink, { align: 'right', size: labSize });
      for (const i of range(n)) text(ctx, String(sp.cand.values[i]), pos[i], y + labSize / 2, sp.cand.alpha < 1 ? P.faint : P.ink, { align: 'center', size: labSize + 0.5, weight: 600, alpha: Math.max(0.35, sp.cand.alpha) });
      y += candH;
    }
    if (rowsN) {     // modal rows: a bar under each state that belongs to the set
      y += 4;
      sp.rows.forEach((row, q) => {
        const yy = y + q * rowH + rowH / 2;
        if (words) text(ctx, row.label, x0 - 8, yy, row.color, { align: 'right', size: labSize });
        ctx.strokeStyle = TRV.alpha(P.lineHot, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x0 + w, yy); ctx.stroke();
        for (const i of row.set) { ctx.fillStyle = row.color; ctx.globalAlpha = 0.9; ctx.fillRect(pos[i] - cell * 0.36, yy - rowH * 0.28, cell * 0.72, rowH * 0.56); ctx.globalAlpha = 1; }
        if (!row.set.length && words) text(ctx, '∅', x0 + w - 6, yy, row.color, { align: 'right', size: 11 });
      });
      y += rowsH;
    }
    if (sp.chips) nameChips(ctx, sp.chips, bx.x + bx.w / 2, y + 12, bx.w, words);
  }

  /* ---------- the scenes ---------- */
  function drawTwist(ctx, bx, t, words) {
    const k = stepOf(t, 5), e = TRV.smooth(fracOf(t, 5)), kB = Math.min(5, k + 1), C = twCand(S.cand);
    const fA = twFns(k, S.cand), fB = twFns(kB, S.cand);
    const chips = [{ s: 'q', state: 'on' }, ...TW.lex.map(([s], j) => ({ s, state: j + 1 === k ? 'now' : j < k ? 'on' : 'off' })), { s: C.code, state: k === 5 ? 'now' : 'off' }];
    drawFibers(ctx, bx, {
      n: 4, names: TW.names, gA: groupsOf(4, keyOf(fA)), gB: groupsOf(4, keyOf(fB)), e: kB === k ? 0 : e, target: twTarget,
      arcsA: unordered(defectPairs(4, keyOf(fA), twTarget)), arcsB: unordered(defectPairs(4, keyOf(fB), twTarget)), blind: twBlind(),
      tau: [[0, 1], [2, 3]], label: (m, b) => { const fs = b ? fB : fA; return fs.length ? `(${fs.map((f) => f(m[0])).join(', ')})` : 'q = ()'; },
      cand: { code: C.code, values: C.values, alpha: k >= 5 ? 1 : k === 4 ? e : 0.35 }, chips
    }, words);
  }
  function drawPeel(ctx, bx, t, words) {
    const k = stepOf(t, 3), e = TRV.smooth(fracOf(t, 3)), kB = Math.min(3, k + 1), M = peModal(k);
    const rows = S.modal ? [{ label: 'K(P)', set: M.K, color: P.cyan }, { label: 'M(P)', set: M.M, color: P.violet }, { label: 'K(Pᶜ)', set: M.Kc, color: P.dim }] : null;
    drawFibers(ctx, bx, {
      n: 6, names: PE.names, gA: groupsOf(6, peKey(k)), gB: groupsOf(6, peKey(kB)), e: kB === k ? 0 : e, target: inP,
      arcsA: unordered(peDefect(k)), arcsB: unordered(peDefect(kB)), blind: peBlind(), rows,
      label: (m, b) => { const kk = b ? kB : k; return kk ? `(${PE.D.slice(0, kk).map((r) => r[m[0]]).join(', ')})` : 'q = 0'; },
      chips: [{ s: 'q', state: 'on' }, ...PE.dn.map((s, j) => ({ s, state: j + 1 === k ? 'now' : j < k ? 'on' : 'off' }))]
    }, words);
  }
  const PHASE_COL = { stableTrue: () => P.cyan, stableFalse: () => P.ink, undecided: () => P.magenta, impossible: () => P.violet };
  const PHASE_NAME = { stableTrue: ['稳真', 'stableTrue'], stableFalse: ['稳假', 'stableFalse'], undecided: ['未决', 'undecided'], impossible: ['不可得', 'impossible'] };
  function drawFour(ctx, bx, t, words) {
    const D = foA(0), max = Math.max(D.miss.length, 1e-9), k = stepOf(t, max), e = TRV.smooth(fracOf(t, max)), A = foA(k).cur, I = foImages(A);
    const labW = words ? clamp(bx.w * 0.17, 46, 86) : 0, x0 = bx.x + labW, w = bx.w - labW;
    const G = rowGeom([0, 1, 2].map(fiberOf), 5, x0, w, { extra: 1, gap: 0.75 }), cell = G.cell, r = clamp(cell * 0.25, 8, 26), nameSize = clamp(cell * 0.16, 10, 15), ls = clamp(cell * 0.13, 10.5, 13);
    const boxH = 2 * r + (words ? nameSize + 14 : 10), phaseH = words ? 2 * ls + 10 : 0, labH = words ? ls + 10 : 6, rowH = words ? clamp((bx.h - boxH - phaseH - labH) / 3.4, 15, 42) : 0;
    const total = phaseH + boxH + labH + 2 * rowH + 6, top = bx.y + Math.max(0, (bx.h - total) / 2) + phaseH, ty = top + r + 5;
    const centre = (b) => (b.l + b.r) / 2, next = k < D.miss.length ? D.miss[k] : null;
    geo.tokens = range(5).map((i) => ({ i, x: G.pos[i], y: ty, r }));
    if (words) {
      const items = G.boxes.map((b, q) => { const ph = phaseOf(q, A)[0]; return { x: centre(b), s: L(...PHASE_NAME[ph]), ph }; }), lv = levels(ctx, items, ls);
      items.forEach((it, q) => text(ctx, it.s, it.x, top - ls * 0.8 - lv[q] * (ls + 3), PHASE_COL[it.ph](), { align: 'center', size: ls, weight: 600, within: [bx.x, bx.x + bx.w] }));
    }
    G.boxes.forEach((b, q) => box(ctx, b.l, b.r, top, boxH, { empty: b.empty, stroke: TRV.alpha(PHASE_COL[phaseOf(q, A)[0]](), 0.75) }));
    if (words) text(ctx, '∅', centre(G.boxes[3]), ty, P.violet, { align: 'center', size: clamp(r, 13, 20) });
    for (const i of range(5)) {
      const inA = A.has(i), missing = !inA && D.miss.includes(i), arriving = next === i && e > 0;
      token(ctx, G.pos[i], ty, r, { fill: inA ? P.cyan : arriving ? TRV.alpha(P.cyan, 0.25 + 0.75 * e) : null, stroke: inA || arriving ? P.cyan : missing ? TRV.alpha(P.cyan, 0.7) : TRV.alpha(P.ink, 0.8), dash: missing && !arriving, ring: arriving || (k > 0 && i === D.miss[k - 1] && !e) ? P.amber : null });
      if (words) text(ctx, FO.names[i], G.pos[i], ty + r + 6 + nameSize / 2, P.ink, { align: 'center', size: nameSize });
    }
    let y = top + boxH + 4;
    if (words) G.boxes.forEach((b, q) => text(ctx, q === 3 ? 'b₄ ∉ f(X)' : FO.labels[q], centre(b), y + ls * 0.7, q === 3 ? P.faint : P.dim, { align: 'center', size: ls, within: [bx.x, bx.x + bx.w] }));
    y += labH;
    if (!words) return;
    [['f(Aᶜ)', I.imgC], ['(f(A))ᶜ', I.cImg]].forEach(([lab, set], q) => {
      const yy = y + q * rowH + rowH / 2;
      text(ctx, lab, x0 - 8, yy, P.ink, { align: 'right', size: ls });
      ctx.strokeStyle = TRV.alpha(P.lineHot, 0.6); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(G.boxes[2].r - 4, yy); ctx.stroke();
      FO.image.forEach((b) => {
        const x = centre(G.boxes[b]), on = set.includes(b), differs = I.imgC.includes(b) !== I.cImg.includes(b), s = Math.min(rowH * 0.6, 18);
        ctx.fillStyle = on ? (differs ? P.magenta : P.ink) : P.stage; ctx.strokeStyle = differs ? P.magenta : TRV.alpha(P.ink, 0.7); ctx.lineWidth = 1.4;
        ctx.fillRect(x - s / 2, yy - s / 2, s, s); ctx.strokeRect(x - s / 2 + 0.5, yy - s / 2 + 0.5, s - 1, s - 1);
      });
    });
    text(ctx, I.equal ? '=' : '≠', G.boxes[2].r + cell * 0.36, y + rowH, I.equal ? P.ink : P.magenta, { align: 'center', size: clamp(rowH * 0.7, 15, 24), weight: 600 });
  }
  /** Join `parts` greedily into lines no wider than maxW. */
  function wrap(ctx, parts, maxW, size, f) {
    const out = []; let row = '';
    for (const p of parts) { const next = row + p; if (row && width(ctx, next.trim(), size, f) > maxW) { out.push(row.trim()); row = p; } else row = next; }
    if (row.trim()) out.push(row.trim());
    return out;
  }
  function drawChain(ctx, bx, t, words) {
    const k = 1 + stepOf(t, 3), e = TRV.smooth(fracOf(t, 3)), C = chLevel(k), frames = 4;
    const G = rowGeom([range(5)], 5, bx.x + 8, bx.w - 16, { maxCell: 120 }), cell = G.cell, r = clamp(cell * 0.22, 8, 24), nameSize = clamp(cell * 0.15, 10, 15);
    const n = (idx) => setStr(CH.names, idx), sub = SUBK[k], prev = k === 1 ? 'P₀' : `U${SUBK[k - 1]}`, size = bx.w < 420 ? 10.5 : bx.w < 640 ? 12 : 13.5;
    const lines = !words ? [] : [
      ...wrap(ctx, [`relNeg(U${sub}, P₀) = ${n(C.neg)} `, `= ${n(C.old)} ∪ ${n(C.fresh)}`], bx.w, size).map((s) => [s, P.ink, 'data']),
      ...wrap(ctx, L(`第${'一二三四'[k - 1]}重 · |俗谛 ${prev}，|真谛 U${sub} \\ ${prev} = ${n(C.fresh)}`, `Level ${k} · |conventional ${prev}, |ultimate U${sub} \\ ${prev} = ${n(C.fresh)}`).split('|'), bx.w, size, 'body').map((s) => [s, P.amber, 'body'])
    ];
    const padStep = 6, padOut = 10 + frames * padStep, rowH = words ? size + 8 : 0, total = 2 * (r + padOut) + (words ? size + 4 : 0) + lines.length * rowH + (words ? 30 : 0);
    const top = bx.y + Math.max(0, (bx.h - total) / 2) + padOut, ty = top + r;
    geo.tokens = range(5).map((i) => ({ i, x: G.pos[i], y: ty, r }));
    for (let j = frames; j >= 1; j--) {      // nested universes U₁ ⊂ … ⊂ U₄ (U_j holds the first j + 1 states)
      const reach = j <= k ? 1 : j === k + 1 ? 0.16 + e * 0.6 : 0.16, pad = 10 + j * padStep;
      const l = G.pos[0] - cell * 0.42 - (j - 1) * 3, rr = G.pos[CH.U[j].length - 1] + cell * 0.42 + (j - 1) * 3, ft = ty - r - pad;
      rrect(ctx, l, ft, rr - l, 2 * (r + pad), 8); ctx.strokeStyle = j === k ? P.amber : P.lineHot; ctx.globalAlpha = reach; ctx.lineWidth = j === k ? 1.6 : 1.1; if (j > k) ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      if (words) text(ctx, `U${SUBK[j]}`, rr - 4, ft + 7, j === k ? P.amber : P.dim, { align: 'right', size: 10, alpha: Math.max(reach, 0.4), halo: true });
    }
    for (const i of range(5)) {
      const inU = C.U.includes(i), isP = CH.P0.includes(i), fresh = C.fresh.includes(i);
      token(ctx, G.pos[i], ty, r, { fill: isP ? P.cyan : inU ? P.magenta : null, stroke: isP ? P.cyan : inU ? P.magenta : TRV.alpha(P.ink, 0.35), alpha: inU ? 1 : 0.55, ring: fresh ? P.amber : null });
      if (words) text(ctx, CH.names[i], G.pos[i], ty + r + 6 + nameSize / 2, inU ? P.ink : P.faint, { align: 'center', size: nameSize, halo: true });
    }
    if (!words) return;
    let y = ty + r + padOut + 4 + size;
    lines.forEach(([s, col, f], q) => text(ctx, s, bx.x + bx.w / 2, y + q * rowH, col, { align: 'center', size, face: f }));
    y += lines.length * rowH + 6;
    // the ladder of new regions, one per level, pairwise disjoint
    const chips = C.regions.map((rg, j) => ({ s: `${j + 1}: ${n(rg)}`, state: j + 1 === k ? 'now' : 'on' }));
    for (let j = k; j < 4; j++) chips.push({ s: `${j + 1}: ?`, state: 'off' });
    nameChips(ctx, chips, bx.x + bx.w / 2, y + 8, bx.w, words);
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = { tokens: [] };
    if (TRV.thumbMode) {   // the wordless cover: the finished peel beside the twisted pairs
      const glow = ctx.createRadialGradient(W * 0.3, H * 0.5, 0, W * 0.3, H * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.magenta, 0.08)); glow.addColorStop(1, TRV.alpha(P.magenta, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawPeel(ctx, { x: W * 0.04, y: H * 0.14, w: W * 0.56, h: H * 0.72 }, 3, false);
      drawTwist(ctx, { x: W * 0.64, y: H * 0.14, w: W * 0.32, h: H * 0.72 }, 4, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'twist') drawTwist(ctx, bx, clock.t, true);
    else if (S.scene === 'peel') drawPeel(ctx, bx, clock.t, true);
    else if (S.scene === 'four') drawFour(ctx, bx, clock.t, true);
    else drawChain(ctx, bx, clock.t, true);
  }

  /* ---------- the strip: the main count along the rail, and the table of readings ---------- */
  function counts() {
    if (S.scene === 'twist') return { ys: range(6).map((k) => twDefect(k).length), line: twBlind().length, lab: L('缺陷有序对', 'ordered defects'), lineLab: L('盲残差', 'blind residual') };
    if (S.scene === 'peel') return { ys: range(4).map((k) => peDefect(k).length), line: peBlind().length, lab: L('缺陷有序对', 'ordered defects'), lineLab: L('盲残差', 'blind residual') };
    if (S.scene === 'four') { const m = foA(0).miss.length; return { ys: range(m + 1).map((k) => { const I = foImages(foA(k).cur); return I.imgC.filter((b) => !I.cImg.includes(b)).length + I.cImg.filter((b) => !I.imgC.includes(b)).length; }), line: 0, lab: L('f(Aᶜ) 与 (f(A))ᶜ 相差的标签数', 'labels where f(Aᶜ) and (f(A))ᶜ differ'), lineLab: L('相等', 'equal') }; }
    return { ys: range(4).map((j) => chLevel(j + 1).neg.length), line: null, lab: L('|relNeg(U_k, P₀)|', '|relNeg(U_k, P₀)|') };
  }
  function plotCounts(cv) {
    const C = counts(), n = C.ys.length, hi = Math.max(1, ...C.ys) + 1, g = kit.plot(cv, { x: [0, Math.max(1, n - 1)], y: [-0.5, hi], pad: [30, 14, 10, 20] });
    const ticks = []; for (let v = 0; v <= hi; v += hi > 6 ? 2 : 1) ticks.push(v);
    g.axes({ yTicks: ticks, xTicks: range(n).map((k) => [k, S.scene === 'chain' ? `U${SUBK[k + 1]}` : String(k)]) });
    if (C.line != null) g.hline(C.line, P.magenta, { dash: [4, 3], alpha: 0.8 });
    C.ys.forEach((v, k) => { if (k) g.line([[k - 1, C.ys[k - 1]], [k, C.ys[k - 1]], [k, v]], P.dim, { width: 1.4 }); });
    C.ys.forEach((v, k) => g.dot(k, v, P.ink, 3));
    g.vline(clamp(clock.t, 0, n - 1), P.amber, { alpha: 0.8 });
    const k = step(); g.dot(k, C.ys[Math.min(k, n - 1)], P.amber, 4.5, { glow: 8 });
    $('pATitle').textContent = C.lab; $('pAMeta').textContent = C.ys.join(' → ') + (C.line != null ? ` · ${C.lineLab} ${C.line}` : '');
  }
  function plotTable(cv) {
    let rows, names, title;
    if (S.scene === 'twist') {
      const k = step(), C = twCand(S.cand);
      rows = [...TW.lex.map(([s, d], j) => ({ s, v: range(4).map(d), used: j < k })), { s: C.code, v: C.values, used: k >= 5 }, { s: 'b', v: TW.b, used: true, target: true }];
      names = TW.names; title = L('读数表：名号、候选与目标', 'Readings: names, candidate, target');
    } else if (S.scene === 'peel') {
      const k = step();
      rows = [...PE.D.map((v, j) => ({ s: PE.dn[j], v, used: j < k })), { s: 'P', v: range(6).map(inP), used: true, target: true }];
      names = PE.names; title = L('读数表：三个定义与目标', 'Readings: three definitions and the target');
    } else if (S.scene === 'four') {
      const A = foA(step()).cur;
      rows = [{ s: 'f', v: FO.f.map((b) => FO.labels[b]), used: true }, { s: 'A', v: range(5).map((i) => (A.has(i) ? 1 : 0)), used: true, target: true }];
      names = FO.names; title = L('读出 f 与当前的 A', 'The readout f and the current A');
    } else {
      const k = 1 + step();
      rows = [{ s: 'P₀', v: range(5).map((i) => (CH.P0.includes(i) ? 1 : 0)), used: true, target: true }, ...[1, 2, 3, 4].map((j) => ({ s: `U${SUBK[j]}`, v: range(5).map((i) => (CH.U[j].includes(i) ? 1 : 0)), used: j <= k }))];
      names = CH.names; title = L('论域链的成员表', 'Membership of the chain of universes');
    }
    const n = names.length, g = kit.plot(cv, { x: [-1.2, n], y: [0, rows.length + 1], pad: [8, 8, 6, 6] });
    names.forEach((s, i) => g.text(i + 0.5, rows.length + 0.5, s, P.dim, { align: 'center', size: 10.5 }));
    rows.forEach((row, q) => {
      const y = rows.length - 1 - q;
      g.text(-0.15, y + 0.5, row.s, row.used ? P.ink : P.faint, { align: 'right', size: 10.5 });
      row.v.forEach((v, i) => {
        const one = row.target && v === 1;
        g.rect(i + 0.08, y + 0.1, i + 0.92, y + 0.9, one ? P.cyan : P.lineHot, { alpha: row.used ? (one ? 0.32 : 0.14) : 0.05 });
        g.text(i + 0.5, y + 0.5, String(v), row.used ? (one ? P.cyan : P.ink) : P.faint, { align: 'center', size: 11 });
      });
    });
    $('pBTitle').textContent = title; $('pBMeta').textContent = '';
  }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    plotCounts($('plotA')); plotTable($('plotB'));
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  const LEGEND = {
    twist: [['cy', '目标 b 为真', 'target b true'], ['mg', '缺陷对（亮：在盲残差中）', 'defect pair (bright: in the blind residual)'], ['vi', '对合 τ', 'the involution τ'], ['am', '刚并入的名号', 'the name just added']],
    peel: [['cy', '在 P 中（目标为 1）', 'in P (target 1)'], ['mg', '缺陷对（亮：在盲残差中）', 'defect pair (bright: in the blind residual)'], ['am', '刚并入的定义', 'the definition just added']],
    peelModal: [['cy', 'K(P)：知其在 P', 'K(P): known to be in P'], ['vi', 'M(P)：可能在 P', 'M(P): possibly in P'], ['dm', 'K(Pᶜ)：知其不在 P', 'K(Pᶜ): known not in P'], ['mg', '缺陷对', 'defect pair']],
    four: [['cy', '在 A 中（虚线：饱和还缺的）', 'in A (dashed: still missing for saturation)'], ['mg', '未决 · 两边不同的标签', 'undecided · a label where the two sides differ'], ['vi', '不可得（空纤维）', 'impossible (empty fiber)'], ['am', '刚补进的状态', 'the state just added']],
    chain: [['cy', 'P₀', 'P₀'], ['mg', 'relNeg(U_k, P₀)', 'relNeg(U_k, P₀)'], ['am', '这一重新准入的状态', 'the state this level admits']]
  };
  const yn = (b) => (b ? '✓' : '✗');
  function drawText() {
    const k = step();
    let big, hud, note, pm, ps;
    if (S.scene === 'twist') {
      const d = twDefect(k).length, B = twBlind(), C = twCand(S.cand);
      big = k === 0 ? L('扭转 · 只有常值基线 q', 'Twist · the constant baseline q only') : k <= 4 ? L(`扭转 · 已并入 ${k} 个名号`, `Twist · ${k} name${k === 1 ? '' : 's'} added`) : L(`扭转 · 并入候选 ${C.code}`, `Twist · candidate ${C.code} added`);
      hud = L(`缺陷有序对 ${d} · 盲残差 ${B.length}`, `ordered defects ${d} · blind residual ${B.length}`) + (k >= 5 ? (d === 0 ? L(' · 盲对全被分开', ' · every blind pair split') : L(' · 盲对仍在', ' · the blind pairs remain')) : '');
      note = k < 4 ? L('名号还没用完：缺陷里还有跨两类的对，下一个名号会去掉一些。', 'The names are not used up: the defect still holds pairs across the two classes, and the next name removes some.')
        : k === 4 ? L('四个名号都只看 a，被 τ 保持：剩下的 4 个有序对正是 τ 连起的两对，这就是盲残差。', 'All four names only see a and are kept by τ: the 4 ordered pairs left are exactly the two pairs joined by τ, the blind residual.')
          : C.negating ? L(`${C.code} 被 τ 翻转，在每对盲对上取不同的值：缺陷降到 0，候选逃出 Γ 的语义闭包。`, `${C.code} is flipped by τ and differs on every blind pair: the defect falls to 0, and the candidate escapes the semantic closure of Γ.`)
            : L(`${C.code} 被 τ 保持，在盲对上取相同的值：缺陷仍是 4，候选留在语义闭包里。`, `${C.code} is kept by τ and agrees on the blind pairs: the defect stays at 4, and the candidate stays inside the semantic closure.`);
      pm = [L('盲残差', 'BLIND'), String(B.length)]; ps = [L('缺陷', 'DEFECT'), String(d)];
      $('roTwBlind').textContent = String(B.length);
      $('roTwBlindSub').innerHTML = ` = ${B.length / 2} × 2 <span class="nummark">${B.every(([i, j]) => TW.tau[i] === j) ? L('都是 τ 对 ✓', 'all τ-pairs ✓') : '✗'}</span>`;
      $('roTwDefect').textContent = range(6).map((j) => twDefect(j).length).map((v, j) => (j === k ? `[${v}]` : String(v))).join(' → ');
      $('roTwHidden').innerHTML = `<span class="nummark">${yn(twHidden())}</span> · <span class="nummark">${yn(twTargetNeg())}</span>`;
      $('roTwCand').innerHTML = `${C.code}: <span class="nummark">${yn(C.negating)} · ${yn(C.productive)} · ${yn(C.escape)}</span>`;
    } else if (S.scene === 'peel') {
      const ds = range(4).map((j) => peDefect(j).length), B = peBlind(), M = peModal(k), full = peDefect(3);
      big = L(`剥离 · S${SUBK[k]}${k ? ` = {${PE.dn.slice(0, k).join(', ')}}` : ' = ∅'}`, `Peel · S${SUBK[k]}${k ? ` = {${PE.dn.slice(0, k).join(', ')}}` : ' = ∅'}`);
      hud = L(`缺陷有序对 ${ds[k]} · 盲残差 ${B.length}`, `ordered defects ${ds[k]} · blind residual ${B.length}`) + (S.modal ? ` · K(P) = ${setStr(PE.names, M.K)}` : '');
      note = S.modal ? L(`在当前读出下 K(P) = ${setStr(PE.names, M.K)}，M(P) = ${setStr(PE.names, M.M)}。P 被一根纤维切开时，那根纤维上的每一点既不在 K(P) 也不在 K(Pᶜ)。`, `For the current readout K(P) = ${setStr(PE.names, M.K)} and M(P) = ${setStr(PE.names, M.M)}. Where P cuts a fiber, no point of that fiber is in K(P) or in K(Pᶜ).`)
        : L('每并入一个定义，纤维只会分裂，缺陷对只会减少或不变；整个词库用完后剩下的就是盲残差。', 'Each definition added can only split fibers, so the defect pairs only shrink or stay; what remains after the whole lexicon is the blind residual.');
      pm = [L('盲残差', 'BLIND'), String(B.length)]; ps = [L('缺陷', 'DEFECT'), String(ds[k])];
      $('roPeChain').textContent = ds.map((v, j) => (j === k ? `[${v}]` : String(v))).join(' ⊇ ');
      $('roPeChainSub').innerHTML = ` <span class="nummark">${ds.every((v, j) => !j || v <= ds[j - 1]) && range(3).every((j) => peDefect(j + 1).every(([a, b]) => peDefect(j).some(([c, d]) => c === a && d === b))) ? L('逐级包含 ✓', 'nested ✓') : '✗'}</span>`;
      $('roPeBlind').innerHTML = `${full.length} = ${B.length} <span class="nummark">${sameSet(full.map(String), B.map(String)) ? '✓' : '✗'}</span>`;
      const wit = unordered(B);
      $('roPeWitness').innerHTML = wit.length ? `${wit.map(([i, j]) => `{${PE.names[i]}, ${PE.names[j]}}`).join(' · ')} <span class="nummark">∉ SemanticClosure ✓</span>` : L('没有：目标在语义闭包内', 'none: the target is inside the closure');
      $('roPeModal').innerHTML = `K(P) = ${setStr(PE.names, M.K)} · M(P) = ${setStr(PE.names, M.M)} <span class="nummark">${M.dual ? '= (M(Pᶜ))ᶜ ✓' : '✗'}</span>`;
    } else if (S.scene === 'four') {
      const A = foA(k).cur, I = foImages(A), ph = range(4).map((b) => phaseOf(b, A)), n = (idx) => setStr(FO.labels, idx);
      big = L(`四相 · A = ${setStr(FO.names, [...A].sort())}`, `Phases · A = ${setStr(FO.names, [...A].sort())}`);
      hud = `f(Aᶜ) = ${n(I.imgC)} ${I.equal ? '=' : '≠'} ${n(I.cImg)} = (f(A))ᶜ · ` + (I.sat ? L('A 饱和', 'A saturated') : L('A 未饱和', 'A unsaturated'));
      note = I.sat ? L('A 是整根纤维的并：在像上取补与先取补再取像结果相同。', 'A is a union of whole fibers: taking the complement on the image gives the same as imaging the complement.')
        : L('A 只取了某根纤维的一部分：那根纤维落在“未决”，它的标签同时在 f(Aᶜ) 与 f(A) 里，取补与取像不再可交换。', 'A takes only part of a fiber: that fiber is undecided, its label lies in f(Aᶜ) and in f(A) at once, and complement and image no longer commute.');
      pm = [L('未决纤维', 'UNDECIDED'), String(ph.filter((p) => p[0] === 'undecided').length)]; ps = [L('饱和', 'SATURATED'), I.sat ? '✓' : '✗'];
      $('roFoPhases').textContent = ph.map((p) => L(...PHASE_NAME[p[0]])).join(' · ');
      $('roFoPhasesSub').innerHTML = ` <span class="nummark">${ph.every((p) => p.length === 1) ? L('每根恰一相 ✓', 'exactly one each ✓') : '✗'}</span>`;
      $('roFoImage').innerHTML = `${n(I.imgC)} ${I.equal ? '=' : '≠'} ${n(I.cImg)}`;
      $('roFoSat').innerHTML = `f⁻¹(f(A)) = ${setStr(FO.names, range(5).filter((x) => range(5).some((y) => A.has(y) && FO.f[y] === FO.f[x])))} · ${I.sat ? '✓' : '✗'} <span class="nummark">${I.sat === I.equal ? L('与相等同真假 ✓', 'agrees with equality ✓') : '✗'}</span>`;
    } else {
      const C = chLevel(k + 1), n = (idx) => setStr(CH.names, idx), sub = SUBK[k + 1], prev = k ? `U${SUBK[k]}` : 'P₀';
      big = L(`四重二谛 · 第${'一二三四'[k]}重`, `Fourfold two truths · level ${k + 1}`);
      hud = `relNeg(U${sub}, P₀) = ${n(C.neg)} = ${n(C.old)} ∪ ${n(C.fresh)}`;
      note = L('论域每扩张一次，相对否定就多出一块前一重看不见的新域；各重新域互不相交，所以否定链不会绕回 P₀。', 'Each time the universe widens, the relative negation gains a region the previous level could not see; the new regions are pairwise disjoint, so the chain of negations never returns to P₀.');
      pm = [L('重数', 'LEVEL'), String(k + 1)]; ps = ['|relNeg|', String(C.neg.length)];
      $('roChNeg').textContent = n(C.neg);
      $('roChNegSub').innerHTML = ` = ${n(C.old)} ∪ ${n(C.fresh)} <span class="nummark">${C.decomposes && C.split ? L('分解且不交 ✓', 'splits, disjoint ✓') : '✗'}</span>`;
      $('roChNew').textContent = `U${sub} \\ ${prev} = ${n(C.fresh)}`;
      $('roChDisj').innerHTML = `${C.regions.map(n).join(' · ')} <span class="nummark">${C.disjoint && C.noneP0 ? '✓' : '✗'}</span>`;
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    $('pillMain').innerHTML = `${pm[0]} <strong>${pm[1]}</strong>`; $('pillSub').innerHTML = `${ps[0]} <strong>${ps[1]}</strong>`;
    const leg = LEGEND[S.scene === 'peel' && S.modal ? 'peelModal' : S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('modalChip').setAttribute('aria-pressed', String(S.modal));
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail and the scenes ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 5, rate: 1.1, step: 1,
    format: (t, max) => {
      const k = stepOf(t, max);
      return S.scene === 'twist' ? (k <= 4 ? `${L('名号 ', 'NAMES ')}${k} <small>/ 4</small>` : L('候选 <small>+1</small>', 'CANDIDATE <small>+1</small>'))
        : S.scene === 'peel' ? `S${SUBK[k]} <small>/ S₃</small>` : S.scene === 'four' ? `${L('补进 ', 'ADDED ')}${k} <small>/ ${Math.floor(max + 1e-9)}</small>` : `U${SUBK[k + 1]} <small>/ U₄</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate; clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start : Math.min(t, clock.max));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    fitClock(t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const candChips = kit.chips($('candChips'), 'cand', (v) => { leave(); S.cand = v; paint(); });
  const cycleCand = () => { const list = Object.keys(TW.cand), v = list[(list.indexOf(S.cand) + 1) % list.length]; leave(); S.cand = v; candChips.set(v, true); paint(); };
  $('modalChip').addEventListener('click', () => { leave(); S.modal = !S.modal; paint(); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('twist'); }, 2: () => { leave(); setScene('peel'); }, 3: () => { leave(); setScene('four'); }, 4: () => { leave(); setScene('chain'); }, c: cycleCand });
  /** Click a state: toggle it in P (peel) or in A (four). */
  $('cv').addEventListener('click', (ev) => {
    if (S.scene !== 'peel' && S.scene !== 'four') return;
    const b = $('cv').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    const hit = geo.tokens.find((tk) => Math.hypot(tk.x - x, tk.y - y) <= tk.r + 8);
    if (!hit) return;
    leave();
    const set = S.scene === 'peel' ? S.P : S.A;
    if (set.has(hit.i)) set.delete(hit.i); else set.add(hit.i);
    if (S.scene === 'four') fitClock(0); else paint();
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    twist: { scene: 'twist', cand: 'xor', at: 4 },
    escape: { scene: 'twist', cand: 'xor', at: 5, play: true, from: 4, still: 'end' },
    peel: { scene: 'peel', P: [4], modal: false, at: 3, play: true, from: 0, still: 'end' },
    dark: { scene: 'peel', P: [4], modal: true, at: 3 },
    four: { scene: 'four', A: [0, 2], at: 0 },
    saturate: { scene: 'four', A: [0, 2], at: 2, play: true, from: 0, still: 'end' },
    jizang: { scene: 'chain', at: 3, play: true, from: 0, still: 'end' }
  };
  const NOTES = {
    twist: ['四个状态 (a, b)，目标是 b。词库 {0, 1, a, ¬a} 只看 a，被 τ(a, b) = (a, ¬b) 保持。名号用尽后，缺陷还剩 4 个有序对：s₀⁺ 与 s₀⁻、s₁⁺ 与 s₁⁻，两两由 τ 连着。这就是盲残差，再加多少只看 a 的名号也去不掉。', 'Four states (a, b), and the target is b. The lexicon {0, 1, a, ¬a} only sees a and is kept by τ(a, b) = (a, ¬b). With every name used, 4 ordered defect pairs remain: s₀⁺ with s₀⁻ and s₁⁺ with s₁⁻, each joined by τ. This is the blind residual, and no further name that only sees a removes it.'],
    escape: ['再并入候选 a ⊕ b：它被 τ 翻转，在每对盲对上取不同的值，缺陷从 4 降到 0。它分开了盲残差（生产性分离），也不在词库的语义闭包里（原始逃逸）。换成 a 试试：它被 τ 保持，缺陷停在 4。', 'Now add the candidate a ⊕ b: τ flips it, so it differs on every blind pair, and the defect falls from 4 to 0. It splits the blind residual (productive separation) and lies outside the semantic closure of the lexicon (primitive escape). Try a instead: τ keeps it, and the defect stays at 4.'],
    peel: ['六个状态，目标只在 x₅⁺ 上为 1。依次并入 D₁、D₂、D₃：缺陷有序对 10 → 6 → 6 → 4，只减不增，第二阶一对也没去掉。剩下的 {x₄, x₅⁺} 与 {x₅⁺, x₅⁻} 在三个定义下读数全同，就是盲残差。', 'Six states, with the target equal to 1 only at x₅⁺. Add D₁, D₂, D₃ in turn: the ordered defect pairs go 10 → 6 → 6 → 4, never growing, and the second stage removes none. What remains, {x₄, x₅⁺} and {x₅⁺, x₅⁻}, reads alike under all three definitions: the blind residual.'],
    dark: ['三个定义都用上，P = {x₅⁺}。纤维 {x₄, x₅⁺, x₅⁻} 被 P 切开：K(P) = ∅，M(P) 是整根纤维，K(Pᶜ) 只有 x₁、x₂、x₃。在这根纤维上，既不知其在 P，也不知其不在 P。', 'All three definitions in use, P = {x₅⁺}. P cuts the fiber {x₄, x₅⁺, x₅⁻}: K(P) = ∅, M(P) is the whole fiber, and K(Pᶜ) holds only x₁, x₂, x₃. On this fiber one knows neither that a point is in P nor that it is not.'],
    four: ['A = {s₁, s₃}。b₁ 的纤维全在 A 中（稳真），b₂ 全不在（稳假），b₃ 两者都有（未决），b₄ 的纤维是空的（不可得）：每根纤维恰落一相。b₃ 被切开，于是 f(Aᶜ) = {b₂, b₃} ≠ {b₂} = (f(A))ᶜ。', 'A = {s₁, s₃}. The fiber of b₁ lies wholly in A (stably true), that of b₂ wholly outside (stably false), that of b₃ on both sides (undecided), and the fiber of b₄ is empty (impossible): each fiber has exactly one phase. Since b₃ is cut, f(Aᶜ) = {b₂, b₃} ≠ {b₂} = (f(A))ᶜ.'],
    saturate: ['把 b₃ 纤维里缺的 s₄、s₅ 依次补进 A。补完后 A = f⁻¹(f(A)) 饱和，b₃ 变为稳真，f(Aᶜ) = {b₂} = (f(A))ᶜ：取补与取像可以交换，恰在饱和之时。', 'Add the missing s₄ and s₅ of the fiber of b₃ to A, one at a time. Then A = f⁻¹(f(A)) is saturated, b₃ turns stably true, and f(Aᶜ) = {b₂} = (f(A))ᶜ: complement and image commute exactly when A is saturated.'],
    jizang: ['P₀ = {s₁}，论域 U₁ ⊂ U₂ ⊂ U₃ ⊂ U₄ 每重多一个状态。每一重的相对否定都拆成旧的一份与新准入的一份：relNeg(U₄, P₀) = {s₂, s₃, s₄} ∪ {s₅}。各重的新域 {s₂}、{s₃}、{s₄}、{s₅} 两两不交，没有一重绕回 P₀。', 'P₀ = {s₁}, and the universes U₁ ⊂ U₂ ⊂ U₃ ⊂ U₄ gain one state per level. At every level the relative negation splits into an old part and a newly admitted part: relNeg(U₄, P₀) = {s₂, s₃, s₄} ∪ {s₅}. The new regions {s₂}, {s₃}, {s₄}, {s₅} are pairwise disjoint, and no level comes back to P₀.']
  };
  const FIGURE_NOTES = {
    twist: ['词库只看 a：τ 连起的两对状态始终分不开。', 'The lexicon only sees a: the two pairs joined by τ never come apart.'],
    escape: ['被 τ 翻转的 a ⊕ b 把盲对全部分开，缺陷降到 0。', 'a ⊕ b, flipped by τ, splits every blind pair; the defect falls to 0.'],
    peel: ['缺陷 10 → 6 → 6 → 4：剩下的 4 对就是盲残差。', 'Defects 10 → 6 → 6 → 4: the last 4 pairs are the blind residual.'],
    dark: ['被切开的纤维上 K(P) 与 K(Pᶜ) 都是空的。', 'On the cut fiber neither K(P) nor K(Pᶜ) has a point.'],
    four: ['四根纤维各落一相；b₃ 被切开，取补与取像不可交换。', 'Each fiber has one phase; b₃ is cut, so complement and image do not commute.'],
    saturate: ['补满 b₃ 的纤维后，f(Aᶜ) = (f(A))ᶜ。', 'Once the fiber of b₃ is filled, f(Aᶜ) = (f(A))ᶜ.'],
    jizang: ['每重吸纳一块新域，新域两两不交。', 'Each level admits a new region; the regions are pairwise disjoint.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.cand) { S.cand = p.cand; candChips.set(p.cand, true); }
    if (p.P) S.P = new Set(p.P);
    if (p.modal != null) S.modal = p.modal;
    if (p.A) S.A = new Set(p.A);
    setScene(p.scene, p.at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(p.from || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、拖时间轴、在舞台上点状态、换候选谓词。随时可以再选一张卡。', 'Free play: switch scenes, scrub the rail, click states on the stage, change the candidate. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.AB_DEBUG = {
    get state() { return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, step: step(), cand: S.cand, modal: S.modal, P: [...S.P].sort(), A: [...S.A].sort() }; },
    names: { twist: TW.names, peel: PE.names, four: FO.names, chain: CH.names, labels: FO.labels },
    twist: () => ({ defects: range(6).map((k) => twDefect(k).map(String)), blind: twBlind().map(String), hidden: twHidden(), targetNegating: twTargetNeg(), cand: Object.fromEntries(Object.keys(TW.cand).map((c) => [c, twCand(c)])) }),
    peel: () => ({ defects: range(4).map((k) => peDefect(k).map(String)), blind: peBlind().map(String), modal: range(4).map((k) => peModal(k)) }),
    four: () => { const D = foA(0); return { miss: D.miss, steps: range(D.miss.length + 1).map((k) => { const A = foA(k).cur; return { A: [...A].sort(), phases: range(4).map((b) => phaseOf(b, A)), ...foImages(A) }; }) }; },
    chain: () => [1, 2, 3, 4].map(chLevel),
    tokens: () => { const b = $('cv').getBoundingClientRect(); return geo.tokens.map((tk) => ({ i: tk.i, x: b.left + tk.x, y: b.top + tk.y })); },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t), cand: (c) => { S.cand = c; candChips.set(c, true); paint(); }
  };
  window.TRV_THUMB = () => { S.P = new Set([4]); S.modal = false; S.cand = 'xor'; setScene('peel', 3); paint.now(); };
  cards.pick(cards.initial('twist'));
  booting = false;
  paint();
})();
