/* COVENANT//TESTIMONY · 盟约与见证: four finite models of chapter 5 of OMEGA//RELIG.
     ledger     four actions a₁ … a₄ in the situation x₀; the records r₁, r₂, r₃ each rule out one action; the rail
                appends them, L₀ = [] ⊂ L₁ ⊂ L₂ ⊂ L₃, and the actions consistent with the ledger narrow 4, 3, 2, 1
     endpoint   h_free = (L₂, a₃) and h_vowed = (L₃, a₄): one physical endpoint e₀, committed permissions
                consistentActions(L₂) and consistentActions(L₃); the rail reads them by endpoint, permissions, join
     interface  X = Bool × Bool, x = (a, b); the interfaces const, a and (a, b); the rail checks which of the 16 Boolean
                obligations on X can be written c ∘ q, by trying every contract c on the readings
     sources    c holds if one of R₁, R₂, R₃ does, and Rᵢ holds if its source is available; three independent sources
                s₁, s₂, s₃ or one common source s₀; the forged R₄ has the content of R₁ and fails the signature
   Every set, count and witness on the page is enumerated from these tables. Colours: cyan = consistent, true,
   available, provable; magenta = ruled out, a collision, a cut; violet = witness edges and evaluations; amber = the
   step just taken or the current choice. Probe: CT_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const SUB = ['₀', '₁', '₂', '₃', '₄', '₅'], SUP = ['⁰', '¹', '²', '³', '⁴', '⁵'];
  const setStr = (names, idx) => (idx.length ? '{' + idx.map((i) => names[i]).join(', ') + '}' : '∅');
  const yn = (b) => (b ? '✓' : '✗');
  const subsetOf = (a, b) => a.every((x) => b.includes(x));

  /* ---------- the vow ledger ---------- */
  const LG = { acts: ['a₁', 'a₂', 'a₃', 'a₄'], recs: ['r₁', 'r₂', 'r₃'], forbid: [[0], [1], [2]] };
  LG.actName = [['损他利己', 'self-enrichment'], ['中立自保', 'self-preservation'], ['随缘施予', 'discretionary alms'], ['立愿施予', 'vowed alms']];
  const compatible = (r, a) => !LG.forbid[r].includes(a);
  /** consistentActions(L_k, x₀): the actions compatible with every record of the first k. */
  const consistent = (k) => range(4).filter((a) => range(k).every((r) => compatible(r, a)));

  /* ---------- two histories with one endpoint ---------- */
  const EP = { hist: [{ name: 'h_free', k: 2, act: 2 }, { name: 'h_vowed', k: 3, act: 3 }] };
  const endpointOf = (h) => (h.act === 0 ? 'e₋' : h.act === 1 ? 'e∅' : 'e₀');   // only giving (a₃, a₄) ends in e₀
  const permsOf = (h) => consistent(h.k);
  const evalOf = (h) => (h.k >= 3 ? 'opus ex voto' : 'opus sine voto');           // the deed under the vow r₃, or without it
  const EPR = [
    { id: 'endpoint', read: (h) => endpointOf(h) },
    { id: 'committedPermissions', read: (h) => setStr(LG.acts, permsOf(h)) },
    { id: 'normativeJoin', read: (h) => `(${endpointOf(h)}, ${setStr(LG.acts, permsOf(h))})` }
  ];
  /** Try every map from the readings of `read` to `values`: how many make target = map ∘ read on the histories. */
  function tryMaps(read, target, values) {
    const H = EP.hist, dom = [...new Set(H.map(read))], total = values.length ** dom.length;
    let works = 0;
    for (let c = 0; c < total; c++) {
      const map = {}; let rest = c;
      for (const d of dom) { map[d] = values[rest % values.length]; rest = Math.floor(rest / values.length); }
      if (H.every((h) => map[read(h)] === target(h))) works++;
    }
    return { total, works, dom };
  }
  const SUBSETS = range(16).map((m) => setStr(LG.acts, range(4).filter((a) => (m >> a) & 1)));
  const epCands = () => tryMaps(endpointOf, (h) => setStr(LG.acts, permsOf(h)), SUBSETS);
  const epEval = (j) => tryMaps(EPR[j].read, evalOf, ['opus sine voto', 'opus ex voto']);

  /* ---------- the outward interface on Bool × Bool ---------- */
  const IF = { names: ['(0,0)', '(0,1)', '(1,0)', '(1,1)'], a: [0, 0, 1, 1], b: [0, 1, 0, 1] };
  const IFACE = {
    const: { code: 'q = ()', read: () => '()' },
    a: { code: 'q(a, b) = a', read: (i) => String(IF.a[i]) },
    ab: { code: 'q(a, b) = (a, b)', read: (i) => `(${IF.a[i]}, ${IF.b[i]})` }
  };
  const IFACES = ['const', 'a', 'ab'];
  const obl = (m, i) => (m >> i) & 1;                 // obligation m is true at state i when bit i of m is set
  const OBL_TAG = { 8: 'δ₁₁', 10: 'b', 12: 'a' };     // δ₁₁ = collisionObligation((1, 1)); b = target; a = scope
  const oblVals = (m) => range(4).map((i) => obl(m, i));
  const oblName = (m) => OBL_TAG[m] || `[${oblVals(m).join('')}]`;
  /** A contract c : B → Bool with obligation = c ∘ q, found by trying every map on the readings; null if none. */
  function contract(m, iface) {
    const q = IFACE[iface].read, B = [...new Set(range(4).map(q))];
    for (let c = 0; c < (1 << B.length); c++) if (range(4).every((i) => ((c >> B.indexOf(q(i))) & 1) === obl(m, i))) return B.map((b, j) => [b, (c >> j) & 1]);
    return null;
  }
  /** InterfacesAlign(q, obligation): the obligation is constant on every fiber of q. */
  const aligned = (m, iface) => { const q = IFACE[iface].read; return range(4).every((i) => range(4).every((j) => q(i) !== q(j) || obl(m, i) === obl(m, j))); };
  const collide = (iface) => { const q = IFACE[iface].read, out = []; for (const i of range(4)) for (const j of range(4)) if (i < j && q(i) === q(j)) out.push([i, j]); return out; };
  const focusPairs = (m, iface) => collide(iface).filter(([i, j]) => obl(m, i) !== obl(m, j));
  const fibersOf = (iface) => { const q = IFACE[iface].read, at = new Map(), out = []; for (const i of range(4)) { const k = q(i); if (!at.has(k)) { at.set(k, out.length); out.push([]); } out[at.get(k)].push(i); } return out; };
  const factorsUpTo = (iface, k) => range(k).filter((m) => contract(m, iface) !== null);
  const relay = () => ({ targetB: contract(10, 'ab') !== null, scopeC: contract(12, 'a') !== null, targetC: contract(10, 'a') !== null, bThroughC: range(4).every((i) => range(4).every((j) => IFACE.a.read(i) !== IFACE.a.read(j) || IFACE.ab.read(i) === IFACE.ab.read(j))) });

  /* ---------- the witness graph ---------- */
  const SR = {
    ind: { sources: ['s₁', 's₂', 's₃'], dep: [0, 1, 2] },     // Rᵢ is witnessed by its own source
    shared: { sources: ['s₀'], dep: [0, 0, 0] }               // all three copied from one source
  };
  const REPORTS = [{ name: 'R₁', content: 1, sig: 1 }, { name: 'R₂', content: 1, sig: 1 }, { name: 'R₃', content: 1, sig: 1 }, { name: 'R₄', content: 1, sig: 0 }];
  const admitted = (r) => r.sig === 1;                        // admission reads the provenance, not only the content
  /** The rule graph: source nodes carry a source label; Rᵢ has the rule {its source node}; c has one rule {Rᵢ} per admitted witness. */
  function graph(arch) {
    const A = SR[arch], nodes = {};
    A.sources.forEach((s, j) => { nodes[s] = { source: j, rules: [] }; });
    REPORTS.forEach((r, i) => { nodes[r.name] = { source: null, rules: i < 3 ? [[A.sources[A.dep[i]]]] : [] }; });
    nodes.c = { source: null, rules: REPORTS.filter((r, i) => i < 3 && admitted(r)).map((r) => [r.name]) };
    return nodes;
  }
  /** sourceFormulaHolds: a node holds from an available source label, or from one rule whose premises all hold. */
  function formula(G, avail, node) {
    const v = G[node];
    return (v.source !== null && avail.has(v.source)) || v.rules.some((prem) => prem.every((p) => formula(G, avail, p)));
  }
  /** A ValidSourceProof object, built by search: { node, via: 'source' } or { node, via: 'rule', kids }; null if none. */
  function proofOf(G, avail, node) {
    const v = G[node];
    if (v.source !== null && avail.has(v.source)) return { node, via: 'source' };
    for (const prem of v.rules) { const kids = prem.map((p) => proofOf(G, avail, p)); if (kids.every(Boolean)) return { node, via: 'rule', kids }; }
    return null;
  }
  const proofPath = (pf) => (pf ? (pf.via === 'source' ? [pf.node] : [...proofPath(pf.kids[0]), pf.node]) : []);
  /** The symbolic source formula of c: a disjunction over rules of the conjunction of premise formulas. */
  function formulaStr(G, node) {
    const v = G[node], parts = [];
    if (v.source !== null) parts.push(node);
    for (const prem of v.rules) parts.push(prem.map((p) => formulaStr(G, p)).join(' ∧ '));
    return parts.join(' ∨ ');
  }
  function srModel(arch) {
    const A = SR[arch], n = A.sources.length, G = graph(arch), all = range(1 << n);
    const setOf = (mask) => range(n).filter((j) => (mask >> j) & 1), prov = (mask) => formula(G, new Set(setOf(mask)), 'c');
    const minimal = all.filter((m) => prov(m) && setOf(m).every((j) => !prov(m & ~(1 << j))));
    const isCut = (K) => !prov(all.length - 1 & ~K), hits = (K) => minimal.every((M) => (M & K) !== 0);
    const card = (m) => setOf(m).length;
    const minCut = Math.min(...all.filter(isCut).map(card)), minHit = Math.min(...all.filter(hits).map(card));
    const roles = range(3).map((i) => [A.dep[i]]);   // the sources each admitted role reads
    const capture = Math.min(...all.filter((U) => roles.every((dep) => setOf(U).some((u) => subsetOf(dep, [u])))).map(card));
    const expr = formulaStr(G, 'c'), uniq = [...new Set(expr.split(' ∨ '))];
    return { A, n, G, setOf, prov, minimal, isCut, hits, minCut, minHit, capture, expr, short: uniq.join(' ∨ '), dup: uniq.length < expr.split(' ∨ ').length };
  }

  /* ---------- state and rail ---------- */
  const DEFAULT_ORDER = { ind: [0, 1, 2], shared: [0] };
  const S = { scene: 'ledger', iface: 'a', focus: 8, arch: 'ind', order: { ind: [0, 1, 2], shared: [0] } };
  let geo = { tokens: [], chips: [] };
  const SC = {
    ledger: { max: () => 3, rate: 0.9, start: 3 },
    endpoint: { max: () => 2, rate: 0.7, start: 2 },
    interface: { max: () => 16, rate: 4, start: 16 },
    sources: { max: () => SR[S.arch].sources.length, rate: 0.9, start: 0 }
  };
  const stepOf = (t, max) => clamp(Math.floor(t + 1e-9), 0, Math.floor(max + 1e-9));
  const step = () => stepOf(clock.t, clock.max);
  const fracOf = (t, max) => { const k = stepOf(t, max); return k < Math.floor(max + 1e-9) ? clamp(t - k, 0, 1) : 0; };
  const removedAt = (k) => S.order[S.arch].slice(0, k);

  /* ---------- canvas helpers ---------- */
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
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function token(ctx, x, y, r, o) {
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU);
    ctx.fillStyle = o.fill || P.stage; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = o.stroke || (o.fill ? o.fill : TRV.alpha(P.ink, 0.75)); if (o.dash) ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
    if (o.ring) { ctx.strokeStyle = o.ring; ctx.lineWidth = 2; ctx.shadowColor = o.ring; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x, y, r + 4.5, 0, kit.TAU); ctx.stroke(); ctx.shadowBlur = 0; }
    ctx.globalAlpha = 1;
  }
  function cross(ctx, x, y, s, color, alpha) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); ctx.globalAlpha = 1;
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
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
    if (o.head !== false) { const a = Math.atan2(y2 - y1, x2 - x1), s = 6; ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - s * Math.cos(a - 0.4), y2 - s * Math.sin(a - 0.4)); ctx.lineTo(x2 - s * Math.cos(a + 0.4), y2 - s * Math.sin(a + 0.4)); ctx.closePath(); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function arc(ctx, x1, x2, y, maxH, color, o) {
    o = o || {};
    const h = Math.min(maxH, 10 + Math.abs(x2 - x1) * 0.34);
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.strokeStyle = color; ctx.lineWidth = o.width || 2;
    if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.quadraticCurveTo((x1 + x2) / 2, y - 2 * h, x2, y); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  /** A row of small labelled chips: state 'on' | 'now' | 'off'. */
  function chipRow(ctx, chips, cx, y, maxW) {
    if (!chips.length) return;
    const size = 11, pad = 7, gap = 6, ws = chips.map((c) => width(ctx, c.s, size) + 2 * pad), total = ws.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
    const scale = total > maxW ? maxW / total : 1;
    let x = cx - Math.min(total, maxW) / 2;
    chips.forEach((c, i) => {
      const w = ws[i] * scale, col = c.state === 'now' ? P.amber : c.state === 'on' ? P.ink : P.faint;
      rrect(ctx, x, y - 9, w, 18, 4); ctx.strokeStyle = TRV.alpha(col, c.state === 'off' ? 0.5 : 0.9); ctx.lineWidth = c.state === 'now' ? 1.6 : 1; ctx.stroke();
      text(ctx, c.s, x + w / 2, y + 0.5, col, { align: 'center', size: size * Math.max(0.82, scale) });
      x += w + gap * scale;
    });
  }

  /* ---------- the scenes ---------- */
  function drawLedger(ctx, bx, t, words) {
    const k = stepOf(t, 3), e = TRV.smooth(fracOf(t, 3)), kB = Math.min(3, k + 1);
    const labW = words ? clamp(bx.w * 0.22, 64, 150) : 0, cntW = words ? 34 : 0;
    const colW = Math.min((bx.w - labW - cntW) / 4, 150), gx = bx.x + labW + (bx.w - labW - cntW - 4 * colW) / 2;
    const headH = words ? clamp(bx.h * 0.2, 40, 62) : 8, chipsH = words ? 34 : 0;
    const rowH = clamp((bx.h - headH - chipsH) / 4, 18, 70), r = clamp(Math.min(rowH * 0.32, colW * 0.2), 7, 20);
    const total = headH + 4 * rowH + chipsH, top = bx.y + Math.max(0, (bx.h - total) / 2);
    const ns0 = clamp(colW * 0.085, 10, 12), ns = words ? Math.min(ns0, ...range(4).map((a) => ns0 * (colW - 8) / width(ctx, L(...LG.actName[a]), ns0, 'body'))) : 0;
    if (words) range(4).forEach((a) => {
      const cx = gx + (a + 0.5) * colW;
      text(ctx, LG.acts[a], cx, top + headH * 0.36, P.ink, { align: 'center', size: clamp(colW * 0.12, 12, 16), weight: 600 });
      if (ns >= 8.5) text(ctx, L(...LG.actName[a]), cx, top + headH * 0.74, P.dim, { align: 'center', size: ns, face: 'body' });
    });
    for (let j = 0; j <= 3; j++) {
      const y = top + headH + j * rowH, cy = y + rowH / 2, vis = j <= k ? 1 : j === kB && kB !== k ? Math.max(0.12, e) : 0.12, C = consistent(j), prev = j ? consistent(j - 1) : C;
      if (j === k) frame(ctx, gx + 2, y + 2, 4 * colW - 4, rowH - 4, { stroke: P.amber, fill: P.amber, fillAlpha: 0.05, lw: 1.4 });
      if (words) { const full = `L${SUB[j]} = [${LG.recs.slice(0, j).join(', ')}]`, lab = width(ctx, full, 12) <= gx - bx.x - 12 ? full : `L${SUB[j]}`; text(ctx, lab, gx - 10, cy, j === k ? P.amber : P.ink, { align: 'right', size: 12, alpha: Math.max(vis, 0.35) }); }
      range(4).forEach((a) => {
        const cx = gx + (a + 0.5) * colW, on = C.includes(a), justOut = j > 0 && prev.includes(a) && !on;
        token(ctx, cx, cy, r, { fill: on ? P.cyan : null, stroke: on ? P.cyan : justOut ? P.magenta : TRV.alpha(P.ink, 0.3), alpha: vis });
        if (justOut) cross(ctx, cx, cy, r * 0.55, P.magenta, vis);
      });
      if (words) text(ctx, String(C.length), gx + 4 * colW + 16, cy, j === k ? P.amber : P.ink, { align: 'center', size: 13, weight: 600, alpha: Math.max(vis, 0.35) });
    }
    if (words) chipRow(ctx, LG.recs.map((rr, j) => ({ s: `${rr} ✗ ${LG.acts[LG.forbid[j][0]]}`, state: j + 1 === k ? 'now' : j < k ? 'on' : 'off' })), bx.x + bx.w / 2, top + headH + 4 * rowH + 20, bx.w);
  }

  /** A reading centred in a box of inner width w: one line if it fits, else "(A," over "B)" for a pair; shrunk to fit. */
  function boxText(ctx, str, x, y, w, size, color, alpha) {
    const one = width(ctx, str, size), cut = str.startsWith('(') ? str.indexOf(', ') : -1;
    const lines = one <= w || cut < 0 ? [str] : [str.slice(0, cut + 1), str.slice(cut + 2)];
    const widest = Math.max(...lines.map((l) => width(ctx, l, size))), sz = widest > w ? Math.max(7.5, size * w / widest) : size;
    lines.forEach((l, i) => text(ctx, l, x, y + (i - (lines.length - 1) / 2) * sz * 1.25, color, { align: 'center', size: sz, alpha }));
  }
  function drawEndpoint(ctx, bx, t, words) {
    const k = stepOf(t, 2), e = TRV.smooth(fracOf(t, 2)), kB = Math.min(2, k + 1), H = EP.hist, narrow = bx.w < 560;
    // a narrow stage writes the ledger after the name ("h_free · L₂") instead of drawing its record chips
    const laneW = narrow ? clamp(bx.w * 0.27, 84, 130) : clamp(bx.w * 0.36, 130, 330), colX0 = bx.x + laneW + (narrow ? 8 : 18), colW = (bx.x + bx.w - colX0) / 3;
    const size = clamp(colW * 0.085, 10, 14), gap = clamp(bx.h * 0.38, 54, 180), cy = bx.y + bx.h * 0.55, ys = [cy - gap / 2, cy + gap / 2], bh = clamp(gap * 0.4, 30, 52);
    const HEAD = narrow ? ['endpoint', 'permissions', 'join'] : EPR.map((R) => R.id);
    // the lanes: name, ledger, action
    H.forEach((h, q) => {
      const y = ys[q], r = clamp(bh * 0.32, 8, 15), tx = bx.x + laneW - r - 8;
      if (words) {
        const ls = clamp(bx.h * 0.03, 11, 15), nm = narrow ? `${h.name} · L${SUB[h.k]}` : h.name;
        if (narrow) {
          text(ctx, nm, tx, y - r - ls * 0.8, P.ink, { align: 'center', size: ls - 1, weight: 600, within: [bx.x, colX0 - 4] });
          text(ctx, `${LG.acts[h.act]} · ${evalOf(h).replace('opus ', '')}`, tx, y + r + ls * 0.8, P.violet, { align: 'center', size: ls - 2, face: 'body', within: [bx.x, colX0 - 4] });
        } else {
          text(ctx, nm, bx.x + 4, y - ls * 0.75, P.ink, { size: ls, weight: 600 });
          text(ctx, evalOf(h), bx.x + 4, y + ls * 0.75, P.violet, { size: ls - 1.5, face: 'body' });
          let x = bx.x + clamp(laneW * 0.42, 70, 140);
          LG.recs.slice(0, h.k).forEach((rr) => { rrect(ctx, x, y - 9, 24, 18, 4); ctx.strokeStyle = TRV.alpha(P.ink, 0.7); ctx.lineWidth = 1; ctx.stroke(); text(ctx, rr, x + 12, y + 0.5, P.ink, { align: 'center', size: 10.5 }); x += 28; });
        }
      }
      token(ctx, tx, y, r, { fill: P.cyan });
      if (words && !narrow) text(ctx, LG.acts[h.act], tx, y + r + 10, P.ink, { align: 'center', size: 11 });
      arrow(ctx, tx + r + 4, y, colX0 - 4, y, TRV.alpha(P.ink, 0.5), { width: 1.1 });
    });
    // the readouts, one column each; equal readings share one box (one fiber)
    EPR.forEach((R, j) => {
      const x = colX0 + (j + 0.5) * colW, vis = j <= k ? 1 : j === kB && kB !== k ? Math.max(0.16, e) : 0.16, cur = j === k;
      const vs = H.map(R.read), same = vs[0] === vs[1], bw = Math.min(colW - (narrow ? 14 : 12), Math.max(...vs.map((v) => width(ctx, v, size))) + 22);
      if (words) {
        const hs0 = clamp(size - 0.5, 9.5, 12), hw = width(ctx, HEAD[j], hs0), hs = hw > colW - 4 ? Math.max(8, hs0 * (colW - 4) / hw) : hs0;
        text(ctx, HEAD[j], x, ys[0] - bh / 2 - 16, cur ? P.amber : P.dim, { align: 'center', size: hs, alpha: Math.max(vis, 0.45) });
      }
      const stroke = cur ? P.amber : P.lineHot;
      if (same) {
        frame(ctx, x - bw / 2, ys[0] - bh / 2, bw, ys[1] - ys[0] + bh, { stroke, alpha: vis, lw: cur ? 1.6 : 1.2 });
        if (words) boxText(ctx, vs[0], x, cy, bw - 8, size, P.ink, vis);
        // the two histories sit in one fiber but are evaluated differently: a magenta bracket
        const bxr = x + bw / 2 + 4;
        ctx.globalAlpha = vis; ctx.strokeStyle = P.magenta; ctx.lineWidth = 2; ctx.shadowColor = P.magenta; ctx.shadowBlur = 6;
        ctx.beginPath(); ctx.moveTo(bxr, ys[0]); ctx.lineTo(bxr + 4, ys[0]); ctx.lineTo(bxr + 4, ys[1]); ctx.lineTo(bxr, ys[1]); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      } else H.forEach((h, q) => {
        frame(ctx, x - bw / 2, ys[q] - bh / 2, bw, bh, { stroke, alpha: vis, lw: cur ? 1.6 : 1.2 });
        if (words) boxText(ctx, vs[q], x, ys[q], bw - 8, size, P.ink, vis);
      });
    });
  }

  function drawInterface(ctx, bx, t, words) {
    const K = stepOf(t, 16), e = TRV.smooth(fracOf(t, 16)), q = IFACE[S.iface].read, groups = fibersOf(S.iface), m = S.focus;
    const cols = bx.w >= 300 ? 8 : 4, rows = 16 / cols, tagH = words ? 13 : 0, cw = Math.min(96, (bx.w - 8) / cols), chH = clamp(cw * 0.42, 16, 36);
    const gridH = Math.min(rows * (chH + tagH + 6), bx.h * 0.5), fh = bx.h - gridH - 8;
    // the four states in their fibers
    const gap = 0.8, units = 4 + gap * (groups.length - 1), cell = Math.min(118, (bx.w - 20) / units), r = clamp(cell * 0.24, 9, 24);
    const nameSize = clamp(cell * 0.14, 10, 14), labSize = clamp(cell * 0.12, 10.5, 13), boxH = 2 * r + (words ? nameSize + 14 : 10);
    const archH = clamp(fh - boxH - (words ? labSize + 14 : 0) - 6, 16, 80), top = bx.y + Math.max(0, (fh - boxH - archH - labSize - 14) / 2) + archH, ty = top + r + 5;
    let c = bx.x + (bx.w - units * cell) / 2;
    const pos = [], boxes = [];
    groups.forEach((g, gi) => { if (gi) c += gap * cell; const l = c; g.forEach((i) => { pos[i] = c + cell / 2; c += cell; }); boxes.push({ l, r: c, members: g }); });
    boxes.forEach((b) => frame(ctx, b.l + 3, top, b.r - b.l - 6, boxH, {}));
    focusPairs(m, S.iface).forEach(([i, j]) => arc(ctx, pos[i], pos[j], top - 2, archH - 4, P.magenta, { width: 2.2, glow: 8 }));
    range(4).forEach((i) => {
      const on = obl(m, i) === 1;
      token(ctx, pos[i], ty, r, { fill: on ? P.cyan : null, stroke: on ? P.cyan : TRV.alpha(P.ink, 0.8) });
      if (words) text(ctx, IF.names[i], pos[i], ty + r + 6 + nameSize / 2, P.ink, { align: 'center', size: nameSize });
    });
    if (words) boxes.forEach((b) => text(ctx, `q = ${q(b.members[0])}`, (b.l + b.r) / 2, top + boxH + labSize * 0.9, P.dim, { align: 'center', size: labSize }));
    // the sixteen obligations, in the state order (0,0) (0,1) (1,0) (1,1)
    const gy = bx.y + bx.h - gridH, gx = bx.x + (bx.w - cols * cw) / 2;
    geo.chips = [];
    range(16).forEach((mm) => {
      const col = mm % cols, row = Math.floor(mm / cols), x = gx + col * cw + 3, y = gy + row * (chH + tagH + 6), w = cw - 6;
      const scanned = mm < K, scanning = mm === K && e > 0, works = contract(mm, S.iface) !== null, alpha = scanned ? 1 : scanning ? 0.25 + 0.75 * e : 0.22;
      const stroke = mm === m ? P.amber : (scanned || scanning) && works ? P.cyan : TRV.alpha(P.ink, 0.35);
      frame(ctx, x, y, w, chH, { stroke, fill: works && (scanned || scanning) ? P.cyan : P.lineHot, fillAlpha: works && (scanned || scanning) ? 0.1 : 0.04, alpha, lw: mm === m ? 2 : 1.1, r: 5 });
      const pad = Math.max(3, w * 0.06), slot = (w - 2 * pad) / 4, s = Math.min(slot - Math.max(1.5, slot * 0.2), chH - 8);
      range(4).forEach((i) => {
        const sx = x + pad + i * slot + (slot - s) / 2, sy = y + (chH - s) / 2;
        ctx.globalAlpha = alpha * (works || !scanned ? 1 : 0.55); ctx.fillStyle = obl(mm, i) ? P.cyan : P.stage; ctx.fillRect(sx, sy, s, s);
        ctx.strokeStyle = TRV.alpha(P.ink, 0.45); ctx.lineWidth = 1; ctx.strokeRect(sx + 0.5, sy + 0.5, s - 1, s - 1); ctx.globalAlpha = 1;
      });
      if (words && OBL_TAG[mm]) text(ctx, OBL_TAG[mm], x + w / 2, y + chH + tagH / 2 + 1, mm === m ? P.amber : P.dim, { align: 'center', size: 10.5 });
      geo.chips.push({ m: mm, x, y, w, h: chH });
    });
  }

  function drawSources(ctx, bx, t, words) {
    const M = srModel(S.arch), n = M.n, k = stepOf(t, n), e = TRV.smooth(fracOf(t, n)), order = S.order[S.arch];
    const K = new Set(order.slice(0, k)), avail = new Set(range(n).filter((j) => !K.has(j))), next = k < n ? order[k] : null;
    const pf = proofOf(M.G, avail, 'c'), path = new Set(proofPath(pf)), provable = formula(M.G, avail, 'c');
    const fH = words ? 44 : 0, gh = bx.h - fH, ry = range(4).map((i) => bx.y + gh * (i + 0.6) / 4.2);
    const xs = bx.x + bx.w * 0.14, xr = bx.x + bx.w * 0.5, xc = bx.x + bx.w * 0.84, r = clamp(Math.min(gh / 4 * 0.26, bx.w * 0.035), 9, 22);
    const sy = (j) => (n === 1 ? ry[1] : ry[j]), size = clamp(r * 0.8, 10.5, 15);
    const holds = (node) => formula(M.G, avail, node);
    geo.tokens = range(n).map((j) => ({ i: j, x: xs, y: sy(j), r }));
    // edges s → R and R → c
    range(3).forEach((i) => {
      const s = M.A.dep[i], live = avail.has(s), onPath = path.has(REPORTS[i].name) && path.has(M.A.sources[s]);
      arrow(ctx, xs + r + 3, sy(s), xr - r - 4, ry[i], onPath ? P.cyan : live ? P.violet : P.faint, { width: onPath ? 2.4 : 1.3, glow: onPath ? 8 : 0, dash: live ? null : [4, 4], alpha: live ? 1 : 0.6 });
      const rl = holds(REPORTS[i].name), cPath = path.has(REPORTS[i].name);
      arrow(ctx, xr + r + 3, ry[i], xc - r - 4, ry[1], cPath ? P.cyan : rl ? P.violet : P.faint, { width: cPath ? 2.4 : 1.3, glow: cPath ? 8 : 0, dash: rl ? null : [4, 4], alpha: rl ? 1 : 0.6 });
    });
    // the forged copy: no source, not admitted, so no rule for c reads it
    const fx = xr + r + 3, fy = ry[3], ex = xr + (xc - xr) * 0.55;
    arrow(ctx, fx, fy, ex, fy - (fy - ry[1]) * 0.35, P.magenta, { width: 1.3, dash: [3, 4], head: false, alpha: 0.8 });
    cross(ctx, ex, fy - (fy - ry[1]) * 0.35, 5, P.magenta);
    // nodes
    range(n).forEach((j) => {
      const gone = K.has(j), justGone = order[k - 1] === j && k > 0, going = next === j && e > 0;
      token(ctx, xs, sy(j), r, { fill: gone ? null : going ? TRV.alpha(P.cyan, 1 - 0.75 * e) : P.cyan, stroke: gone ? TRV.alpha(P.magenta, 0.8) : P.cyan, ring: justGone || going ? P.amber : null, alpha: gone ? 0.75 : 1 });
      if (gone) cross(ctx, xs, sy(j), r * 0.6, P.magenta);
      if (words) text(ctx, M.A.sources[j], xs - r - 8, sy(j), gone ? P.dim : P.ink, { align: 'right', size, weight: 600 });
    });
    REPORTS.forEach((rep, i) => {
      const forged = i === 3, on = !forged && holds(rep.name);
      token(ctx, xr, ry[i], r * 0.86, { fill: on ? P.cyan : null, stroke: forged ? P.magenta : on ? P.cyan : TRV.alpha(P.ink, 0.6), dash: forged });
      if (words) {
        text(ctx, rep.name, xr, ry[i] - r - 6, forged ? P.magenta : P.ink, { align: 'center', size: size - 1 });
        if (forged) text(ctx, L('内容 1 · 签名 ✗', 'content 1 · sig ✗'), xr, ry[i] + r + 8, P.magenta, { align: 'center', size: 10.5, face: 'body' });
      }
    });
    token(ctx, xc, ry[1], r * 1.15, { fill: provable ? P.cyan : null, stroke: provable ? P.cyan : P.magenta, ring: provable ? null : P.magenta });
    if (words) text(ctx, 'c', xc, ry[1] - r * 1.15 - 10, P.ink, { align: 'center', size: size + 1, weight: 600 });
    if (!words) return;
    const y0 = bx.y + gh + 8, fs = bx.w < 460 ? 11 : 12.5;
    text(ctx, `sourceFormula(c) = ${M.expr}${M.dup ? ` ≡ ${M.short}` : ''}`, bx.x + bx.w / 2, y0 + 6, P.ink, { align: 'center', size: fs, within: [bx.x, bx.x + bx.w] });
    text(ctx, `${L('移除', 'removed')} K = ${setStr(M.A.sources, [...K].sort())} · c ${provable ? L('可证', 'provable') : L('不可证', 'unprovable')}${pf ? ` · ${proofPath(pf).join(' → ')}` : ''}`, bx.x + bx.w / 2, y0 + 26, provable ? P.cyan : P.magenta, { align: 'center', size: fs - 0.5, face: 'body', within: [bx.x, bx.x + bx.w] });
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = { tokens: [], chips: [] };
    if (TRV.thumbMode) {   // the wordless cover: the narrowing ledger beside the three-witness graph
      const glow = ctx.createRadialGradient(W * 0.35, H * 0.5, 0, W * 0.35, H * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.07)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawLedger(ctx, { x: W * 0.05, y: H * 0.14, w: W * 0.42, h: H * 0.72 }, 3, false);
      const keep = S.arch; S.arch = 'ind';
      drawSources(ctx, { x: W * 0.54, y: H * 0.14, w: W * 0.4, h: H * 0.72 }, 1, false);
      S.arch = keep;
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'ledger') drawLedger(ctx, bx, clock.t, true);
    else if (S.scene === 'endpoint') drawEndpoint(ctx, bx, clock.t, true);
    else if (S.scene === 'interface') drawInterface(ctx, bx, clock.t, true);
    else drawSources(ctx, bx, clock.t, true);
  }

  /* ---------- the strip ---------- */
  function counts() {
    if (S.scene === 'ledger') return { ys: range(4).map((k) => consistent(k).length), lab: L('与账本相容的行动数', 'actions consistent with the ledger'), ticks: range(4).map((k) => `L${SUB[k]}`) };
    if (S.scene === 'interface') { const ys = range(17).map((k) => factorsUpTo(S.iface, k).length); return { ys, line: 2 ** fibersOf(S.iface).length, lab: L('已检查的义务中可分解的个数', 'obligations checked that factor'), lineLab: L('2 的纤维数次方', '2 to the number of fibers'), ticks: [0, 4, 8, 12, 16].map((k) => [k, String(k)]) }; }
    const M = srModel(S.arch), order = S.order[S.arch];
    return { ys: range(M.n + 1).map((k) => (M.prov((1 << M.n) - 1 & ~order.slice(0, k).reduce((a, j) => a | (1 << j), 0)) ? 1 : 0)), lab: L('c 可证（1）或不可证（0）· 横轴为移除的源数', 'c provable (1) or not (0) by sources removed'), ticks: range(M.n + 1).map((k) => String(k)) };
  }
  function plotCounts(cv) {
    if (S.scene === 'endpoint') return plotCandidates(cv);
    const C = counts(), n = C.ys.length, hi = Math.max(1, ...C.ys, C.line || 0) + 1, g = kit.plot(cv, { x: [0, Math.max(1, n - 1)], y: [-0.4, hi], pad: [30, 14, 10, 20] });
    const ticks = []; for (let v = 0; v <= hi; v += hi > 8 ? 4 : hi > 4 ? 2 : 1) ticks.push(v);
    g.axes({ yTicks: ticks, xTicks: C.ticks.map((s, k) => (Array.isArray(s) ? s : [k, s])) });
    if (C.line != null) g.hline(C.line, P.cyan, { dash: [4, 3], alpha: 0.7 });
    C.ys.forEach((v, k) => { if (k) g.line([[k - 1, C.ys[k - 1]], [k, C.ys[k - 1]], [k, v]], P.dim, { width: 1.4 }); });
    if (n <= 6) C.ys.forEach((v, k) => g.dot(k, v, P.ink, 3));
    g.vline(clamp(clock.t, 0, n - 1), P.amber, { alpha: 0.8 });
    const k = Math.min(step(), n - 1); g.dot(k, C.ys[k], P.amber, 4.5, { glow: 8 });
    $('pATitle').textContent = C.lab;
    $('pAMeta').textContent = S.scene === 'interface' ? `${C.ys[16]} / 16 · ${C.lineLab} = ${C.line}` : S.scene === 'sources' ? (() => { const M = srModel(S.arch); return `${L('最小截断', 'least cut')} ${M.minCut} · ${L('最小击中', 'least hitting')} ${M.minHit}`; })() : C.ys.join(' → ');
  }
  /** All candidates for statePermissions(e₀): which history each would serve. No column serves both. */
  function plotCandidates(cv) {
    const H = EP.hist, g = kit.plot(cv, { x: [-3.2, 16], y: [0, 3.2], pad: [6, 8, 6, 6] });
    H.forEach((h, q) => {
      const y = 1 - q;
      g.text(-0.25, y + 0.5, h.name, P.ink, { align: 'right', size: 10.5 });
      range(16).forEach((m) => {
        const hit = SUBSETS[m] === setStr(LG.acts, permsOf(h));
        g.rect(m + 0.1, y + 0.12, m + 0.9, y + 0.88, hit ? P.cyan : P.lineHot, { alpha: hit ? 0.75 : 0.14 });
      });
    });
    range(16).forEach((m) => { if (m % 4 === 0) g.text(m + 0.5, 2.55, String(m), P.dim, { align: 'center', size: 9.5 }); });
    const C = epCands();
    $('pATitle').textContent = L('statePermissions(e₀) 的 16 个候选', 'the 16 candidates for statePermissions(e₀)');
    $('pAMeta').textContent = L(`对 h_free 成立 1 · 对 h_vowed 成立 1 · 两者都成立 ${C.works}`, `serves h_free 1 · serves h_vowed 1 · serves both ${C.works}`);
  }
  function plotTable(cv) {
    let cols, rows, title;
    const k = step();
    if (S.scene === 'ledger') {
      cols = LG.acts; title = L('相容关系：记录 × 行动', 'Compatibility: records × actions');
      rows = LG.recs.map((rr, j) => ({ s: rr, v: range(4).map((a) => (compatible(j, a) ? '✓' : '✗')), used: j < k, hot: (i) => !compatible(j, i) }));
    } else if (S.scene === 'endpoint') {
      cols = [L('账本', 'L'), L('行动', 'act'), L('终态', 'endpoint'), L('许可', 'perm.'), L('评价', 'eval.')]; title = L('两条历史', 'The two histories');
      rows = EP.hist.map((h) => ({ s: h.name, v: [`L${SUB[h.k]}`, LG.acts[h.act], endpointOf(h), setStr(LG.acts, permsOf(h)), h.k >= 3 ? 'ex voto' : 'sine voto'], used: true, hot: () => false }));
    } else if (S.scene === 'interface') {
      const q = IFACE[S.iface].read, m = S.focus;
      cols = IF.names; title = L('界面读数与义务', 'Interface readings and obligations');
      rows = [{ s: 'q', v: range(4).map(q), used: true, hot: () => false }, { s: oblName(m), v: oblVals(m).map(String), used: true, hot: (i) => obl(m, i) === 1, cyan: true }];
      [[12, 'a', IF.a], [10, 'b', IF.b]].forEach(([mm, nm, vals]) => { if (mm !== m) rows.push({ s: nm, v: vals.map(String), used: true, hot: (i) => vals[i] === 1, cyan: true }); });
    } else {
      const A = SR[S.arch]; cols = [L('源', 'source'), L('内容', 'content'), L('签名', 'sig'), L('准入', 'admit')]; title = L('见证与准入', 'Witnesses and admission');
      rows = REPORTS.map((r, i) => ({ s: r.name, v: [i < 3 ? A.sources[A.dep[i]] : '—', String(r.content), r.sig ? '✓' : '✗', admitted(r) ? '✓' : '✗'], used: true, hot: (j) => i === 3 && j >= 2 }));
    }
    const n = cols.length, g = kit.plot(cv, { x: [-1.3, n], y: [0, rows.length + 1], pad: [8, 8, 6, 6] });
    cols.forEach((s, i) => g.text(i + 0.5, rows.length + 0.5, s, P.dim, { align: 'center', size: 10.5 }));
    rows.forEach((row, q) => {
      const y = rows.length - 1 - q;
      g.text(-0.15, y + 0.5, row.s, row.used ? P.ink : P.faint, { align: 'right', size: 10.5 });
      row.v.forEach((v, i) => {
        const hot = row.hot(i), col = hot ? (row.cyan ? P.cyan : P.magenta) : P.lineHot;
        g.rect(i + 0.06, y + 0.1, i + 0.94, y + 0.9, col, { alpha: row.used ? (hot ? 0.3 : 0.14) : 0.05 });
        g.text(i + 0.5, y + 0.5, v, row.used ? (hot ? col : P.ink) : P.faint, { align: 'center', size: n > 4 ? 10 : 11 });
      });
    });
    $('pBTitle').textContent = title; $('pBMeta').textContent = '';
  }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    plotCounts($('plotA')); plotTable($('plotB'));
  }

  /* ---------- words ---------- */
  const LEGEND = {
    ledger: [['cy', '与账本相容的行动', 'action consistent with the ledger'], ['mg', '被刚追加的记录排除', 'ruled out by the record just added'], ['am', '当前账本', 'the current ledger']],
    endpoint: [['cy', '当下的施予', 'the giving now'], ['mg', '读数相同、评价不同', 'same reading, different evaluation'], ['vi', '评价（有愿或无愿）', 'evaluation (with or without a vow)'], ['am', '当前读出', 'the readout in use']],
    interface: [['cy', '义务为真 · 可分解的义务', 'obligation true · an obligation that factors'], ['mg', '碰撞：读数相同、义务不同', 'collision: same reading, different obligation'], ['am', '正在看的义务', 'the obligation in view']],
    sources: [['cy', '可用 · 可证 · 一条有效证明', 'available · provable · one valid proof'], ['vi', '见证边', 'witness edge'], ['mg', '移除 · 不可证 · 不准入', 'removed · unprovable · not admitted'], ['am', '刚移除的源', 'the source just removed']]
  };
  const EP_NAME = [['物理终态', 'endpoint'], ['承诺许可', 'committed permissions'], ['概念并', 'concept join']];
  function drawText() {
    const k = step();
    let big, hud, note, pm, ps;
    if (S.scene === 'ledger') {
      const C = consistent(k), all = range(4).map((j) => consistent(j)), nested = range(3).every((j) => subsetOf(all[j + 1], all[j]));
      big = L(`誓愿 · L${SUB[k]} = [${LG.recs.slice(0, k).join(', ')}]`, `Vows · L${SUB[k]} = [${LG.recs.slice(0, k).join(', ')}]`);
      hud = `consistentActions(L${SUB[k]}, x₀) = ${setStr(LG.acts, C)} · ${L('剩', 'left')} ${C.length}`;
      note = k === 0 ? L('账本还是空的，四个行动都可行。', 'The ledger is still empty, and all four actions are open.')
        : k < 3 ? L(`追加 ${LG.recs[k - 1]} 排除了 ${LG.acts[LG.forbid[k - 1][0]]}：新的相容集是旧相容集的子集。`, `Appending ${LG.recs[k - 1]} rules out ${LG.acts[LG.forbid[k - 1][0]]}: the new consistent set is a subset of the old.`)
          : L('三条记录都追加后只剩 a₄：立愿恒常施予。每一步都只删不增。', 'With all three records appended only a₄ is left: vow-bound almsgiving. No step ever adds an action.');
      pm = [L('可行行动', 'ACTIONS'), String(C.length)]; ps = [L('记录', 'RECORDS'), String(k)];
      $('roLgSet').textContent = setStr(LG.acts, C);
      $('roLgSetSub').innerHTML = k ? ` ⊆ consistentActions(L${SUB[k - 1]}) = ${setStr(LG.acts, all[k - 1])} <span class="nummark">${yn(subsetOf(C, all[k - 1]))}</span>` : '';
      $('roLgChain').innerHTML = `${all.map((c, j) => (j === k ? `[${c.length}]` : String(c.length))).join(' → ')} <span class="nummark">${nested ? L('逐级包含 ✓', 'nested ✓') : '✗'}</span>`;
      $('roLgNew').textContent = k ? `${LG.recs[k - 1]} → ${setStr(LG.acts, all[k - 1].filter((a) => !C.includes(a)))}` : '—';
    } else if (S.scene === 'endpoint') {
      const H = EP.hist, R = EPR[k], vs = H.map(R.read), same = vs[0] === vs[1], C = epCands(), E = epEval(k);
      big = L(`终态 · 读出 ${R.id}`, `Endpoint · readout ${R.id}`);
      hud = same ? L(`两条历史都读作 ${vs[0]} · 评价不同`, `both histories read ${vs[0]} · evaluations differ`) : L(`读数分开：${vs[0]} ≠ ${vs[1]}`, `readings apart: ${vs[0]} ≠ ${vs[1]}`);
      note = k === 0 ? L('只看物理终态：两条历史都捐了十枚银币，落在同一根纤维里，评价却不同，所以评价不能只由终态给出。', 'By the physical endpoint alone both histories gave ten coins and share one fiber, yet they are evaluated differently, so the evaluation cannot be read off the endpoint.')
        : k === 1 ? L('承诺许可把两条历史分开：h_free 还可以回到随缘施予，h_vowed 只剩立愿施予。', 'The committed permissions tell the histories apart: h_free may still fall back to discretionary almsgiving, h_vowed is left with vow-bound almsgiving.')
          : L('终态与承诺许可的概念并同时记下两者：两条历史分开，评价可以由它读出。', 'The concept join of endpoint and committed permissions records both: the histories come apart, and the evaluation can be read off it.');
      pm = [L('同一读数', 'SAME READING'), yn(same)]; ps = [L('终态候选', 'CANDIDATES'), `${C.works}/${C.total}`];
      $('roEpRead').textContent = `${vs[0]} · ${vs[1]}`;
      $('roEpReadSub').innerHTML = ` <span class="nummark">${same ? L('同一纤维，评价不同', 'one fiber, evaluations differ') : L('分开 ✓', 'apart ✓')}</span>`;
      $('roEpParts').innerHTML = `${endpointOf(H[0])} = ${endpointOf(H[1])} <span class="nummark">${yn(endpointOf(H[0]) === endpointOf(H[1]))}</span> · ${setStr(LG.acts, permsOf(H[0]))} ≠ ${setStr(LG.acts, permsOf(H[1]))} <span class="nummark">${yn(setStr(LG.acts, permsOf(H[0])) !== setStr(LG.acts, permsOf(H[1])))}</span>`;
      $('roEpCand').innerHTML = `${C.total} ${L('个候选，成立', 'candidates, working:')} ${C.works} <span class="nummark">${C.works === 0 ? L('没有 statePermissions ✓', 'no statePermissions ✓') : '✗'}</span>`;
      $('roEpEval').innerHTML = `${L(`经${EP_NAME[k][0]}`, `through the ${EP_NAME[k][1]}`)}: ${E.works} / ${E.total} <span class="nummark">${E.works ? L('可以 ✓', 'yes ✓') : L('不可以 ✓', 'no ✓')}</span>`;
    } else if (S.scene === 'interface') {
      const m = S.focus, c = contract(m, S.iface), al = aligned(m, S.iface), works = factorsUpTo(S.iface, k), nf = fibersOf(S.iface).length, pairs = collide(S.iface), Rl = relay();
      big = L(`界面 · ${IFACE[S.iface].code}`, `Interface · ${IFACE[S.iface].code}`);
      hud = `${L('可分解的义务', 'obligations that factor')} ${works.length} / ${k} · ${oblName(m)} ${c ? L('可分解', 'factors') : L('不可分解', 'does not factor')}`;
      note = S.iface === 'ab' ? L('心志界面是单射：16 个布尔义务全都能写成 c ∘ q。', 'The heart interface is injective: all 16 Boolean obligations can be written c ∘ q.')
        : S.iface === 'const' ? L('常值界面把四个状态并成一根纤维：只有两个常值义务能经它分解。', 'The constant interface merges all four states into one fiber: only the two constant obligations factor through it.')
          : m === 10 ? L('见证链在 C = a 处只记合仪：范围 a 经它分解，目标 b 在纤维 {(1,0), (1,1)} 上不恒定，不经它分解。', 'At C = a the chain records only the rite: the scope a factors through it, while the target b is not constant on the fiber {(1,0), (1,1)} and does not.')
            : L('仪文界面让 (1,0) 与 (1,1) 碰撞：只在 (1,1) 处为真的义务 δ₁₁ 没有契约能实现。16 个义务里只有在两根纤维上各自恒定的 4 个可分解。', 'The ritual interface makes (1,0) and (1,1) collide: no contract realizes δ₁₁, which is true only at (1,1). Of the 16 obligations only the 4 constant on both fibers factor.');
      pm = [L('可分解', 'FACTOR'), `${works.length}/${k}`]; ps = [L('单射', 'INJECTIVE'), yn(!pairs.length)];
      $('roIfCount').textContent = `${works.length} / ${k}`;
      $('roIfCountSub').innerHTML = k === 16 ? ` = 2${SUP[nf]} <span class="nummark">${L(`${nf} 根纤维`, `${nf} fiber${nf > 1 ? 's' : ''}`)} ${yn(works.length === 2 ** nf)}</span>` : '';
      $('roIfInj').textContent = pairs.length ? `${L('否', 'no')}: ${pairs.map(([i, j]) => `${IF.names[i]}–${IF.names[j]}`).join(' · ')}` : L('是：没有碰撞对', 'yes: no colliding pair');
      $('roIfFocus').innerHTML = `${oblName(m)} = (${oblVals(m).join(', ')}) · c: ${c ? c.map(([b, v]) => `${b} ↦ ${v}`).join(', ') : L('无', 'none')} · ${L('恒定', 'constant')} ${yn(al)} <span class="nummark">${(c !== null) === al ? L('两种判法一致 ✓', 'both tests agree ✓') : '✗'}</span>`;
      $('roIfRelay').innerHTML = `${L('b 经 B', 'b via B')} ${yn(Rl.targetB)} · ${L('a 经 C', 'a via C')} ${yn(Rl.scopeC)} · ${L('b 经 C', 'b via C')} ${yn(Rl.targetC)}`;
    } else {
      const M = srModel(S.arch), K = removedAt(k), mask = K.reduce((a, j) => a | (1 << j), 0), avail = new Set(range(M.n).filter((j) => !K.includes(j)));
      const prov = formula(M.G, avail, 'c'), pf = proofOf(M.G, avail, 'c'), cut = M.isCut(mask), hit = M.hits(mask), names = M.A.sources;
      big = L(`溯源 · ${S.arch === 'ind' ? '三源独立' : '共同母本'}`, `Sources · ${S.arch === 'ind' ? 'three independent' : 'one common source'}`);
      hud = `${L('移除', 'removed')} ${setStr(names, [...K].sort())} · c ${prov ? L('可证', 'provable') : L('不可证', 'unprovable')} · ${L('最小截断', 'least cut')} ${M.minCut}`;
      note = S.arch === 'ind' ? (prov ? L(`三路见证各有自己的源：还剩 ${M.n - K.length} 个源，c 仍可证。要截断 c，必须三个源都移除。`, `Each witness has its own source: with ${M.n - K.length} left, c is still provable. To cut c, all three sources must go.`) : L('三个源都移除了：K 与每个极小支撑 {sᵢ} 都相交，是截断；最小截断是 3。', 'All three sources are gone: K meets every minimal support {sᵢ}, so it is a cut; the least cut has size 3.'))
        : (prov ? L('三路见证看似并立，其实都抄自同一个母本 s₀：溯源公式坍缩为 s₀。', 'The three witnesses look parallel but all copy the one source s₀: the source formula collapses to s₀.') : L('只移除 s₀ 一个源，三路见证同时失效：最小截断与捕获数都是 1。', 'Removing the single source s₀ brings down all three witnesses: the least cut and the capture number are both 1.'));
      pm = [L('最小截断', 'LEAST CUT'), String(M.minCut)]; ps = [L('捕获数', 'CAPTURE'), String(M.capture)];
      $('roSrProv').textContent = yn(prov);
      $('roSrProvSub').innerHTML = ` · ${L('公式', 'formula')} ${yn(prov)} · ${L('证明', 'proof')} ${pf ? proofPath(pf).join(' → ') : '—'} <span class="nummark">${prov === !!pf ? L('一致 ✓', 'agree ✓') : '✗'}</span>`;
      $('roSrMin').textContent = M.minimal.map((m) => setStr(names, M.setOf(m))).join(' · ');
      $('roSrCut').innerHTML = `K = ${setStr(names, [...K].sort())} · ${L('截断', 'cut')} ${yn(cut)} · ${L('相交', 'meets all')} ${yn(hit)} <span class="nummark">${cut === hit ? L('一致 ✓', 'agree ✓') : '✗'}</span>`;
      $('roSrRes').innerHTML = `${M.minCut} = ${M.minHit} <span class="nummark">${M.minCut === M.minHit ? '✓' : '✗'}</span> · ${L('捕获数', 'capture')} ${M.capture}`;
      $('roSrForged').innerHTML = `${L('内容', 'content')} ${REPORTS[0].content} = ${REPORTS[3].content} · ${L('签名', 'sig')} ✓ / ✗ · ${L('准入', 'admitted')} ${yn(admitted(REPORTS[0]))} / ${yn(admitted(REPORTS[3]))}`;
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    $('pillMain').innerHTML = `${pm[0]} <strong>${pm[1]}</strong>`; $('pillSub').innerHTML = `${ps[0]} <strong>${ps[1]}</strong>`;
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail and the scenes ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 3, rate: 0.9, step: 1,
    format: (t, max) => {
      const k = stepOf(t, max);
      return S.scene === 'ledger' ? `L${SUB[k]} <small>/ L₃</small>` : S.scene === 'endpoint' ? `${L(...[['终态', 'ENDPOINT'], ['许可', 'PERMISSIONS'], ['并', 'JOIN']][k])} <small>${k + 1} / 3</small>`
        : S.scene === 'interface' ? `${L('已检查 ', 'CHECKED ')}${k} <small>/ 16</small>` : `${L('移除 ', 'REMOVED ')}${k} <small>/ ${Math.floor(max + 1e-9)}</small>`;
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
  const ifaceChips = kit.chips($('ifaceChips'), 'iface', (v) => { leave(); S.iface = v; paint(); });
  const focusChips = kit.chips($('focusChips'), 'focus', (v) => { leave(); S.focus = +v; paint(); });
  const archChips = kit.chips($('archChips'), 'arch', (v) => { leave(); S.arch = v; fitClock(0); });
  const cycleIface = () => { const v = IFACES[(IFACES.indexOf(S.iface) + 1) % IFACES.length]; leave(); if (S.scene !== 'interface') setScene('interface'); S.iface = v; ifaceChips.set(v, true); paint(); };
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('ledger'); }, 2: () => { leave(); setScene('endpoint'); }, 3: () => { leave(); setScene('interface'); }, 4: () => { leave(); setScene('sources'); }, i: cycleIface });
  /** Click an obligation (interface) to view it, or a source (sources) to remove it or put it back. */
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    if (S.scene === 'interface') {
      const hit = geo.chips.find((c) => x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h);
      if (!hit) return;
      leave(); S.focus = hit.m; focusChips.set(OBL_TAG[hit.m] ? hit.m : null, true); paint();
    } else if (S.scene === 'sources') {
      const hit = geo.tokens.find((tk) => Math.hypot(tk.x - x, tk.y - y) <= tk.r + 8);
      if (!hit) return;
      leave();
      const order = S.order[S.arch], at = order.indexOf(hit.i);
      let k = step();
      order.splice(at, 1);
      if (at < k) { k -= 1; order.splice(k, 0, hit.i); } else { order.splice(k, 0, hit.i); k += 1; }
      clock.pause(); clock.set(k);
    }
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    vows: { scene: 'ledger', at: 3, play: true, from: 0, still: 'end' },
    endpoint: { scene: 'endpoint', at: 2, play: true, from: 0, still: 'end' },
    letter: { scene: 'interface', iface: 'a', focus: 8, at: 16, play: true, from: 0, still: 'end' },
    heart: { scene: 'interface', iface: 'ab', focus: 8, at: 16 },
    relay: { scene: 'interface', iface: 'a', focus: 10, at: 16 },
    independent: { scene: 'sources', arch: 'ind', at: 3, play: true, from: 0, still: 'end' },
    shared: { scene: 'sources', arch: 'shared', at: 1, play: true, from: 0, still: 'end' }
  };
  const NOTES = {
    vows: ['处境 x₀ 下的四个行动，三条记录依次追加进账本：r₁ 排除损他利己 a₁，r₂ 排除中立自保 a₂，r₃ 排除随缘施予 a₃。相容的行动 4 → 3 → 2 → 1，每一阶都是上一阶的子集。', 'Four actions in the situation x₀, and three records appended to the ledger in turn: r₁ rules out predatory self-enrichment a₁, r₂ rules out neutral self-preservation a₂, r₃ rules out discretionary almsgiving a₃. The consistent actions go 4 → 3 → 2 → 1, each stage a subset of the one before.'],
    endpoint: ['h_free（L₂，选 a₃）与 h_vowed（L₃，选 a₄）都捐出十枚银币，物理终态同为 e₀。只读终态时它们在同一根纤维里，评价却不同；承诺许可 {a₃, a₄} 与 {a₄} 把它们分开。只读终态的 statePermissions 的 16 个候选没有一个成立。', 'h_free (L₂, choosing a₃) and h_vowed (L₃, choosing a₄) both give ten silver coins, so both end in e₀. Read by the endpoint they share one fiber yet are evaluated differently; the committed permissions {a₃, a₄} and {a₄} tell them apart. None of the 16 candidates for a statePermissions that reads only the endpoint works.'],
    letter: ['仪文界面 q(a, b) = a 只看外在合仪。时间轴检查 X 上的 16 个布尔义务：只有 4 个能写成 c ∘ q。(1,0) 与 (1,1) 碰撞，只在 (1,1) 处为真的碰撞义务 δ₁₁ 没有契约能实现。', 'The ritual interface q(a, b) = a sees only the outward rite. The rail checks the 16 Boolean obligations on X: only 4 can be written c ∘ q. (1,0) and (1,1) collide, and no contract realizes the collision obligation δ₁₁, true only at (1,1).'],
    heart: ['心志界面 q(a, b) = (a, b) 是单射：没有碰撞对，16 个布尔义务全都经它分解。这是定理后半句的方向：要让每个义务都可分解，界面必须单射。', 'The heart interface q(a, b) = (a, b) is injective: no colliding pair, and all 16 Boolean obligations factor through it. This is the converse half of the theorem: for every obligation to factor, the interface must be injective.'],
    relay: ['见证链：reportB = (a, b) 完整记录，reportC = a 只记合仪。目标 b 经 reportB 分解，范围 a 经 reportC 分解，但 b 在纤维 {(1,0), (1,1)} 上不恒定，不经 reportC 分解。', 'The witness chain: reportB = (a, b) records everything, reportC = a records only the rite. The target b factors through reportB and the scope a through reportC, but b is not constant on the fiber {(1,0), (1,1)} and does not factor through reportC.'],
    independent: ['三路见证 R₁、R₂、R₃ 各有自己的源 s₁、s₂、s₃，溯源公式是 s₁ ∨ s₂ ∨ s₃。时间轴逐个移除源：移除两个后 c 仍可证，移除第三个才截断。极小支撑是三个单点，最小截断与最小击中集都是 3。', 'The witnesses R₁, R₂, R₃ each have their own source s₁, s₂, s₃, and the source formula is s₁ ∨ s₂ ∨ s₃. The rail removes the sources one by one: with two removed c is still provable, and only the third removal cuts it. The minimal supports are three singletons; the least cut and the least hitting set both have size 3.'],
    shared: ['三路见证都抄自同一个母本 s₀：溯源公式 s₀ ∨ s₀ ∨ s₀ 坍缩为 s₀。移除 s₀ 一个源，c 就不可证；最小截断与捕获数都从 3 跌到 1。伪本 R₄ 内容与 R₁ 相同，签名未通过，不被准入。', 'All three witnesses copy the one source s₀: the source formula s₀ ∨ s₀ ∨ s₀ collapses to s₀. Removing s₀ alone makes c unprovable; the least cut and the capture number fall from 3 to 1. The forged R₄ has the content of R₁, fails the signature check and is not admitted.']
  };
  const FIGURE_NOTES = {
    vows: ['每追加一条记录，相容的行动少一个：4 → 3 → 2 → 1。', 'Each record appended leaves one action fewer: 4 → 3 → 2 → 1.'],
    endpoint: ['终态相同的两条历史，由承诺许可分开。', 'Two histories with one endpoint, told apart by their committed permissions.'],
    letter: ['仪文界面下 16 个义务只有 4 个可分解，δ₁₁ 不在其中。', 'Under the ritual interface 4 of the 16 obligations factor, and δ₁₁ is not one of them.'],
    heart: ['单射界面下 16 个义务全部可分解。', 'Under an injective interface all 16 obligations factor.'],
    relay: ['reportC = a 保住范围 a，丢掉目标 b。', 'reportC = a keeps the scope a and loses the target b.'],
    independent: ['三个独立源：要全部移除，c 才失效。', 'Three independent sources: c fails only when all are removed.'],
    shared: ['共同母本：移除一个源，三路见证全失。', 'A common source: one removal, and all three witnesses fail.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.iface) { S.iface = p.iface; ifaceChips.set(p.iface, true); }
    if (p.focus != null) { S.focus = p.focus; focusChips.set(p.focus, true); }
    if (p.arch) { S.arch = p.arch; archChips.set(p.arch, true); S.order[p.arch] = DEFAULT_ORDER[p.arch].slice(); }
    setScene(p.scene, p.at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(p.from || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、拖时间轴、换界面或溯源架构、点舞台上的义务或源。随时可以再选一张卡。', 'Free play: switch scenes, scrub the rail, change the interface or the provenance, click an obligation or a source on the stage. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.CT_DEBUG = {
    get state() { return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, step: step(), iface: S.iface, focus: S.focus, arch: S.arch, order: S.order[S.arch].slice() }; },
    names: { acts: LG.acts, recs: LG.recs, states: IF.names, sources: { ind: SR.ind.sources, shared: SR.shared.sources }, reports: REPORTS.map((r) => r.name) },
    ledger: () => range(4).map((k) => consistent(k)),
    endpoint: () => ({ hist: EP.hist.map((h) => ({ name: h.name, k: h.k, act: h.act, endpoint: endpointOf(h), perms: permsOf(h), evaluation: evalOf(h) })), reads: EPR.map((R) => EP.hist.map(R.read)), cands: epCands(), evals: [0, 1, 2].map(epEval) }),
    interface: () => Object.fromEntries(IFACES.map((f) => [f, { factor: range(16).map((m) => contract(m, f) !== null), aligned: range(16).map((m) => aligned(m, f)), collide: collide(f), fibers: fibersOf(f) }])),
    relay,
    sources: (arch) => { arch = arch || S.arch; const M = srModel(arch), K = arch === S.arch ? removedAt(step()) : [], avail = new Set(range(M.n).filter((j) => !K.includes(j))); return { expr: M.expr, short: M.short, minimal: M.minimal.map(M.setOf), minCut: M.minCut, minHit: M.minHit, capture: M.capture, removed: K, provable: formula(M.G, avail, 'c'), proof: proofPath(proofOf(M.G, avail, 'c')), forged: REPORTS.map(admitted) }; },
    tokens: () => { const b = $('cv').getBoundingClientRect(); return geo.tokens.map((tk) => ({ i: tk.i, x: b.left + tk.x, y: b.top + tk.y })); },
    chips: () => { const b = $('cv').getBoundingClientRect(); return geo.chips.map((c) => ({ m: c.m, x: b.left + c.x + c.w / 2, y: b.top + c.y + c.h / 2 })); },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t)
  };
  window.TRV_THUMB = () => { setScene('ledger', 3); paint.now(); };
  cards.pick(cards.initial('vows'));
  booting = false;
  paint();
})();
