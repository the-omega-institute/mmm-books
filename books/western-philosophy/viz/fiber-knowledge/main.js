/* KNOW//FIBER · 证据纤维上的知识: K P = {x | R(x) ⊆ P}, where R(x) is what x cannot tell apart from itself, in three scenes.
     know     a few worlds with what each cannot tell apart (evidence fibers, a margin of error |i − j| ≤ 1, the Sierpinski
              space, or the Gettier example), and below them the sets P, K P, K K P, … (or K P, its complement, K of
              that, second-order ignorance) computed one row at a time, world by world
     order    two pieces of evidence received in both orders, by revision with reset on conflict or by intersection
     discuss  four worlds (x₁, x₂), two agents' joint readout J, rounds of messages that are functions of J, and the
              fibers of the joint readout after each round
   Every set on the stage is computed here. Colours: cyan = a world in the set of a row, magenta = the world that makes
   K fail, a reset on conflict, second-order ignorance or a blind spot, violet = an admissible state or the experiment,
   amber = the world being checked now. Read-only probe for the browser suite: FK_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const SUBS = '₀₁₂₃₄₅₆₇₈₉', sub = (n) => String(n).split('').map((d) => SUBS[+d]).join('');
  const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹', sup = (n) => String(n).split('').map((d) => SUPS[+d]).join('');
  const bits = (s) => s.split('').map((c) => c === 'T');
  const word = (xs) => xs.map((v) => (v ? 'T' : 'F')).join('');
  const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const rng = TRV.mulberry32(20261204);

  /* ---------- state ---------- */
  const S = {
    scene: 'know', frame: 'partition', question: 'pos',
    fibers: [2, 3, 1], marginN: 3,
    P: { partition: bits('TTTTFT'), margin: bits('TTFFFFF'), sierpinski: bits('FT'), gettier: bits('TFFF') },
    adm: bits('FTFF'), belief: 0, evidence: 'const',
    op: 'revise', worlds: 'fin3',
    sets: { fin3: { A: bits('TFF'), P: bits('FTT'), Q: bits('TTF') }, bits: { A: bits('TTTT'), P: bits('TTTF'), Q: bits('TFTT') } },
    q1: 'x1', q2: 'x1', target: 'x2', experiment: false
  };
  let geo = {};

  /* ---------- scene: knowledge ---------- */
  /** The worlds of the frame on the stage and R(x), the worlds x cannot tell apart from itself. */
  function frameOf(name = S.frame) {
    const F = frameBody(name); F.name = name; return F;
  }
  function frameBody(name) {
    if (name === 'partition') {
      const q = []; S.fibers.forEach((size, b) => { for (let i = 0; i < size; i++) q.push(b); });
      const n = q.length;
      return { n, q, labels: range(n).map((i) => `w${sub(i)}`), R: range(n).map((x) => range(n).filter((y) => q[y] === q[x])) };
    }
    if (name === 'margin') {
      const n = S.marginN;
      return { n, labels: range(n).map((i) => `w${sub(i)}`), R: range(n).map((x) => range(n).filter((y) => Math.abs(x - y) <= 1)) };
    }
    if (name === 'sierpinski') return { n: 2, labels: ['F', 'T'], R: [[0, 1], [1]] };
    const e = range(4).map((x) => (S.evidence === 'const' || x === 0 ? 7 : 8));
    return { n: 4, e, q: e, labels: ['0', '1', '2', '3'], R: range(4).map((x) => range(4).filter((y) => e[y] === e[x])) };
  }
  const currentP = (F) => S.P[F.name].slice(0, F.n);
  const Kof = (F, s) => range(F.n).map((x) => F.R[x].every((y) => s[y]));
  /** The rows of the question, each computed from earlier rows. */
  function know() {
    const F = frameOf(), P0 = currentP(F), rows = [{ label: 'P', set: P0, op: 'given' }];
    if (S.question === 'pos') {
      let cur = P0;
      for (let j = 1; j <= F.n + 1; j++) {
        const next = Kof(F, cur), stable = same(next, cur);
        rows.push({ label: j === 1 ? 'K P' : j === 2 ? 'K K P' : `K${sup(j)} P`, set: next, op: 'K', from: j - 1, stable });
        if (stable) break;
        cur = next;
      }
    } else {
      const KP = Kof(F, P0), nKP = KP.map((v) => !v), KnKP = Kof(F, nKP), ign = nKP.map((v, i) => v && !KnKP[i]);
      rows.push({ label: 'K P', set: KP, op: 'K', from: 0 }, { label: '(K P)ᶜ', set: nKP, op: 'not', from: 1 },
        { label: 'K((K P)ᶜ)', set: KnKP, op: 'K', from: 2 }, { label: 'Ign²', set: ign, op: 'ign', from: 2 });
    }
    // the relation, and whether K is the interior of the topology whose open sets are the sets closed under R
    const refl = range(F.n).every((x) => F.R[x].includes(x)), sym = range(F.n).every((x) => F.R[x].every((y) => F.R[y].includes(x)));
    const trans = range(F.n).every((x) => F.R[x].every((y) => F.R[y].every((z) => F.R[x].includes(z))));
    const subsets = range(1 << F.n).map((m) => range(F.n).map((i) => ((m >> i) & 1) === 1));
    const opens = subsets.filter((s) => range(F.n).every((x) => !s[x] || F.R[x].every((y) => s[y])));
    const interior = (s) => range(F.n).map((x) => opens.some((o) => o[x] && o.every((v, i) => !v || s[i])));
    const bad = subsets.find((s) => !same(Kof(F, s), interior(s)));
    // an interior operator is idempotent: a set with K(K(S)) ≠ K(S) shows that K is the interior of no topology at all
    const nonIdem = subsets.find((s) => !same(Kof(F, Kof(F, s)), Kof(F, s)));
    const KP = rows[1].set, KKP = Kof(F, KP), KnKP = Kof(F, KP.map((v) => !v));
    return { F, rows, P: P0, KP, KKP, KKisK: same(KKP, KP), ign: KP.map((v, i) => !v && !KnKP[i]),
      refl, sym, trans, opens: opens.length, subsets: subsets.length, interiorOK: !bad, bad: bad ? { s: bad, K: Kof(F, bad), int: interior(bad) } : null,
      nonIdem: nonIdem ? { s: nonIdem, K: Kof(F, nonIdem), KK: Kof(F, Kof(F, nonIdem)) } : null };
  }
  /** The Gettier conditions at the anchor 0 of the frame 0 … 3. */
  function gettier() {
    const F = frameOf('gettier'), Pg = currentP(F), e = F.e;
    const truth = Pg[0], belief = S.belief === 0, justified = e[0] === 7;
    const witnesses = range(4).filter((w) => S.adm[w] && e[w] === e[0] && !Pg[w]);
    const lean = S.evidence === 'const' && word(Pg) === 'TFFF' && word(S.adm) === 'FTFF';
    return { truth, belief, justified, witnesses, holds: truth && belief && justified && witnesses.length > 0, e, lean, known: Kof(F, Pg)[0] };
  }

  /* ---------- scene: order ---------- */
  const WORLDS = { fin3: ['0', '1', '2'], bits: ['00', '01', '10', '11'] };
  const meet = (E, A) => A.map((a, i) => a && E[i]);
  const UPDATE = { revise: (E, A) => (meet(E, A).some(Boolean) ? meet(E, A) : E.slice()), condition: meet };
  function order() {
    const W = WORLDS[S.worlds], s = S.sets[S.worlds], up = UPDATE[S.op];
    const conflict = (E, A) => S.op === 'revise' && !meet(E, A).some(Boolean);
    const lane = (key, e1, e2) => { const a1 = up(s[e1], s.A), a2 = up(s[e2], a1); return { key, ev: [e1, e2], sets: [s.A, a1, a2], resets: [conflict(s[e1], s.A), conflict(s[e2], a1)] }; };
    const lanes = [lane('PQ', 'P', 'Q'), lane('QP', 'Q', 'P')];
    const lean = S.op === 'revise' ? S.worlds === 'fin3' && word(s.A) === 'TFF' && word(s.P) === 'FTT' && word(s.Q) === 'TTF' : true;
    return { W, A: s.A, P: s.P, Q: s.Q, lanes, equal: same(lanes[0].sets[2], lanes[1].sets[2]), triple: meet(s.Q, meet(s.P, s.A)), lean };
  }

  /* ---------- scene: discussion ---------- */
  const WB = [[0, 0], [0, 1], [1, 0], [1, 1]], ROUNDS = 5, EXP_ROUND = 3;
  const FN = { x1: (w) => w[0], x2: (w) => w[1], xor: (w) => w[0] ^ w[1], and: (w) => w[0] & w[1] };
  const FNAME = { x1: 'x₁', x2: 'x₂', xor: 'x₁ ⊕ x₂', and: 'x₁ ∧ x₂' };
  const groupsOf = (keys) => { const m = new Map(); keys.forEach((k, i) => { if (!m.has(k)) m.set(k, []); m.get(k).push(i); }); return [...m.values()]; };
  function discuss() {
    const q1 = WB.map(FN[S.q1]), q2 = WB.map(FN[S.q2]), T = WB.map(FN[S.target]), J = WB.map((_, i) => `${q1[i]}${q2[i]}`);
    const jvals = [...new Set(J)].sort(), code = (k) => Object.keys(FN).indexOf(k) + 1;
    const msgs = [];
    for (let r = 1; r <= ROUNDS; r++) {
      if (S.experiment && r === EXP_ROUND) { msgs.push({ vals: WB.map(FN.x2), external: true }); continue; }
      const g = TRV.mulberry32(7919 * r + 31 * code(S.q1) + 17 * code(S.q2)), h = {};
      jvals.forEach((v) => { h[v] = g() < 0.5 ? 0 : 1; });
      if (jvals.length > 1 && jvals.every((v) => h[v] === h[jvals[0]])) h[jvals[0]] ^= 1;   // say something
      msgs.push({ vals: J.map((v) => h[v]), external: false });
    }
    const keysAt = (r) => J.map((v, i) => v + msgs.slice(0, r).map((m) => m.vals[i]).join(''));
    const at = range(ROUNDS + 1).map((r) => { const groups = groupsOf(keysAt(r)); return { groups, mixed: groups.filter((g) => new Set(g.map((i) => T[i])).size > 1) }; });
    const factors = msgs.map((m) => groupsOf(J).every((g) => new Set(g.map((i) => m.vals[i])).size === 1));
    return { q1, q2, T, J, msgs, at, factors, initialBlind: at[0].mixed.length > 0 };
  }

  /* ---------- drawing helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  const measure = (ctx, str, size, f) => { ctx.font = `${size}px ${face(f)}`; return ctx.measureText(str).width; };
  const thick = () => (TRV.thumbMode ? 2.2 : 1);
  const TONE = { cy: () => P.cyan, mg: () => P.magenta, ik: () => P.ink, vi: () => P.violet };
  /** One membership cell: filled when in the set. o: tone, alpha. */
  function box(ctx, x, y, w, h, v, o) {
    o = o || {};
    const col = TONE[o.tone || 'cy'](), a = o.alpha == null ? 1 : o.alpha, pad = Math.max(1.5, Math.min(w, h) * 0.08);
    ctx.globalAlpha = a;
    ctx.fillStyle = v ? TRV.alpha(col, o.tone === 'ik' ? 0.24 : 0.32) : TRV.alpha(P.ink, 0.035); ctx.fillRect(x + pad, y + pad, w - 2 * pad, h - 2 * pad);
    ctx.strokeStyle = v ? TRV.alpha(col, 0.9) : TRV.alpha(P.ink, 0.22); ctx.lineWidth = 1.2 * thick(); ctx.strokeRect(x + pad + 0.5, y + pad + 0.5, w - 2 * pad - 1, h - 2 * pad - 1);
    ctx.globalAlpha = 1;
  }
  const frameRect = (ctx, x, y, w, h, color, width, dash) => {
    ctx.strokeStyle = color; ctx.lineWidth = width * thick(); if (dash) ctx.setLineDash(dash);
    ctx.strokeRect(x, y, w, h); ctx.setLineDash([]);
  };
  function ring(ctx, x, y, r, color, width, dash) {
    ctx.strokeStyle = color; ctx.lineWidth = width * thick(); if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.arc(x, y, r, 0, kit.TAU); ctx.stroke(); ctx.setLineDash([]);
  }
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  function arrow(ctx, x1, y1, x2, y2, color, width) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 6 + 2 * thick();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = width * thick();
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.6, y2 - Math.sin(a) * h * 0.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45)); ctx.lineTo(x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
  }
  const setText = (s, labels) => { const m = labels.filter((_, i) => s[i]); return m.length ? `{${m.join(', ')}}` : '∅'; };

  /* ---------- scene drawing: knowledge ---------- */
  /** The progress of a rail with `last` complete steps: done rows 0 … k, and row `prog` being computed at world `probe`. */
  function progress(t, last, n) {
    const k = Math.min(last, Math.floor(t + 1e-9)), fr = k < last ? clamp(t - k, 0, 1) : 0;
    const prog = k < last && fr > 0 ? k + 1 : -1;
    return { k, prog, probe: prog >= 0 ? Math.min(n - 1, Math.floor(fr * n)) : -1 };
  }
  function drawKnow(ctx, bx, t, words) {
    const Kn = know(), F = Kn.F, rows = Kn.rows, n = F.n, G = progress(t, rows.length - 1, n);
    const fs = clamp(bx.w / 62, 10, 13);
    const lw = words ? Math.max(...rows.map((r) => measure(ctx, r.label, fs, 'data'))) + 16 : 6;
    const rw = words && bx.w >= 560 ? Math.min(170, bx.w * 0.22) : 0;
    const cs = Math.min(86, (bx.w - lw - rw) / n), gridW = cs * n;
    // the frame band and the rows share the height: when they do not fit, both give way, the rows last
    const rhWant = Math.min(cs * 0.62, 40), fhWant = Math.max(52, Math.min(cs * 1.05, 108));
    let fh = fhWant, rh = rhWant;
    if (fh + 8 + rh * rows.length > bx.h) { fh = Math.max(46, Math.min(fhWant, bx.h * 0.34)); rh = Math.max(10, Math.min(rhWant, (bx.h - fh - 8) / rows.length)); }
    const r = clamp(Math.min(cs * 0.22, (fh - 30) / 2), 6, 19);
    const total = fh + 8 + rh * rows.length, top = bx.y + Math.max(0, (bx.h - total) / 2) * 0.6;
    const x0 = bx.x + lw + Math.max(0, (bx.w - lw - rw - gridW) / 2), cx = (x) => x0 + (x + 0.5) * cs, fy = top + fh - r - 10, y0 = top + fh + 8;
    geo.know = { x0, cs, y0, rh, rows: rows.length, fy, r, n };
    // the frame: fibers as boxes, the margin as arcs, the Sierpinski arrow
    if (F.q) {
      groupsOf(F.q).forEach((g) => {
        const xa = x0 + g[0] * cs + 4, xb = x0 + (g[g.length - 1] + 1) * cs - 4;
        roundRect(ctx, xa, fy - r - 8, xb - xa, 2 * r + 16, Math.min(12, r)); ctx.fillStyle = TRV.alpha(P.ink, 0.04); ctx.fill();
        ctx.strokeStyle = TRV.alpha(P.ink, 0.45); ctx.lineWidth = 1.2 * thick(); ctx.stroke();
        if (words && cs >= 34) text(ctx, S.frame === 'gettier' ? `e = ${F.e[g[0]]}` : `q = b${sub(F.q[g[0]])}`, (xa + xb) / 2, fy - r - 15, P.dim, { align: 'center', size: Math.min(11, fs) });
      });
    } else if (S.frame === 'margin') {
      for (let x = 0; x + 1 < n; x++) {
        ctx.strokeStyle = TRV.alpha(P.ink, 0.5); ctx.lineWidth = 1.3 * thick();
        ctx.beginPath(); ctx.moveTo(cx(x) + r * 0.6, fy - r * 0.8); ctx.quadraticCurveTo((cx(x) + cx(x + 1)) / 2, fy - r - Math.min(22, cs * 0.3), cx(x + 1) - r * 0.6, fy - r * 0.8); ctx.stroke();
      }
    } else {
      // F cannot tell T apart: an arrow from F to T, ending outside the node T
      const d = (r + 3) * Math.SQRT1_2, xa = cx(0) + d, xb = cx(1) - d, ya = fy - d, xm = (xa + xb) / 2, ym = fy - r - Math.min(26, cs * 0.35);
      ctx.strokeStyle = TRV.alpha(P.ink, 0.6); ctx.lineWidth = 1.3 * thick();
      ctx.beginPath(); ctx.moveTo(xa, ya); ctx.quadraticCurveTo(xm, ym, xb, ya); ctx.stroke();
      const ux = xb - xm, uy = ya - ym, ul = Math.hypot(ux, uy);
      arrow(ctx, xb - (ux / ul) * 9, ya - (uy / ul) * 9, xb, ya, TRV.alpha(P.ink, 0.6), 1.3);
    }
    const nowR = G.prog >= 0 && rows[G.prog].op === 'K' ? F.R[G.probe] : [];
    for (let x = 0; x < n; x++) {
      if (nowR.includes(x)) { ctx.fillStyle = TRV.alpha(P.amber, 0.14); ctx.beginPath(); ctx.arc(cx(x), fy, r + 3, 0, kit.TAU); ctx.fill(); }
      ctx.fillStyle = P.stage; ctx.beginPath(); ctx.arc(cx(x), fy, r, 0, kit.TAU); ctx.fill();
      ring(ctx, cx(x), fy, r, TRV.alpha(P.ink, 0.65), 1.3);
      if (S.frame === 'gettier' && S.adm[x]) ring(ctx, cx(x), fy, r + 3.5, P.violet, 1.6);
      if (S.frame === 'gettier' && gettier().witnesses.includes(x)) ring(ctx, cx(x), fy, r + 7.5, P.magenta, 1.4, [3, 3]);
      if (x === G.probe && G.prog >= 0) ring(ctx, cx(x), fy, r + (S.frame === 'gettier' ? 11 : 4), P.amber, 2);
      if (words && !TRV.thumbMode) text(ctx, F.labels[x], cx(x), fy + 0.5, P.ink, { align: 'center', size: Math.min(14, r * 0.95), weight: 600 });
    }
    // the rows
    rows.forEach((row, i) => {
      const yr = y0 + i * rh, done = i <= G.k, live = i === G.prog, tone = row.op === 'not' ? 'ik' : row.op === 'ign' ? 'mg' : 'cy';
      if (words) text(ctx, row.label, x0 - 10, yr + rh / 2, live ? P.amber : done ? P.ink : P.faint, { align: 'right', size: fs, weight: done || live ? 600 : 400 });
      for (let x = 0; x < n; x++) {
        const shown = done || (live && x < G.probe);
        box(ctx, x0 + x * cs, yr, cs, rh, shown && row.set[x], { tone, alpha: shown ? 1 : 0.45 });
        if (shown && row.op === 'K' && rows[row.from].set[x] && !row.set[x]) frameRect(ctx, x0 + x * cs + 5, yr + 4, cs - 10, rh - 8, TRV.alpha(P.magenta, 0.85), 1.3, [3, 3]);
      }
      if (rw && done) {
        let s = setText(row.set, F.labels) + (row.stable ? L('  = 上一行', '  = row above') : '');
        if (measure(ctx, s, Math.min(12, fs), 'data') > rw - 14) s = L(`${row.set.filter(Boolean).length} 个世界`, `${row.set.filter(Boolean).length} worlds`) + (row.stable ? L(' = 上一行', ' = above') : '');
        text(ctx, s, x0 + gridW + 12, yr + rh / 2, row.stable ? P.ink : P.dim, { size: Math.min(12, fs) });
      }
    });
    // the world being checked: its cell, and what it reads in the earlier rows
    if (G.prog >= 0) {
      const row = rows[G.prog], yr = y0 + G.prog * rh, x = G.probe;
      frameRect(ctx, x0 + x * cs + 2, yr + 2, cs - 4, rh - 4, P.amber, 2);
      const look = row.op === 'K' ? F.R[x] : [x], fromRows = row.op === 'ign' ? [2, 3] : [row.from];
      for (const fi of fromRows) for (const y of look) frameRect(ctx, x0 + y * cs + 3, y0 + fi * rh + 3, cs - 6, rh - 6, TRV.alpha(P.amber, 0.8), 1.2, [4, 3]);
      if (row.op === 'K') { const c = F.R[x].find((y) => !rows[row.from].set[y]); if (c != null) frameRect(ctx, x0 + c * cs + 3, y0 + row.from * rh + 3, cs - 6, rh - 6, P.magenta, 2); }
    }
  }

  /* ---------- scene drawing: order ---------- */
  function drawOrder(ctx, bx, t, words) {
    const O = order(), W = O.W, m = W.length, G = progress(t, 2, m);
    const fs = clamp(bx.w / 62, 10, 13);
    const lw = words ? Math.max(...['A', 'P', 'Q', 'P → Q', 'Q → P'].map((s) => measure(ctx, s, fs, 'data'))) + 16 : 6;
    const ag = clamp(bx.w * 0.075, 20, 70), ew = words ? (bx.w < 420 ? 16 : 30) : 10;
    const cs = Math.min(48, (bx.w - lw - 2 * ag - ew) / (3 * m)), sw = cs * m;
    const head = words ? fs + 10 : 4, names = words && cs >= 22 ? fs + 6 : 0;
    const rh = Math.max(10, Math.min(cs * 0.86, 40, (bx.h - names - head) / 6.8)), laneGap = rh * 0.9;
    const total = names + 3 * rh + rh * 0.9 + head + 2 * rh + laneGap, top = bx.y + Math.max(0, (bx.h - total) / 2) * 0.6;
    const x0 = bx.x + lw + Math.max(0, (bx.w - lw - 3 * sw - 2 * ag - ew) / 2), xs = (j) => x0 + j * (sw + ag);
    const yIn = top + names, yHead = top + 3 * rh + rh * 0.9, yLane = (l) => yHead + head + l * (rh + laneGap);
    geo.order = { x0, cs, yIn, rh, m };
    // the inputs, with the world names
    ['A', 'P', 'Q'].forEach((k, i) => {
      const y = yIn + i * rh;
      if (words) text(ctx, k, x0 - 10, y + rh / 2, P.ink, { align: 'right', size: fs, weight: 600 });
      for (let x = 0; x < m; x++) box(ctx, x0 + x * cs, y, cs, rh, O[k][x], { tone: k === 'A' ? 'cy' : 'ik' });
    });
    if (names) for (let x = 0; x < m; x++) text(ctx, W[x], x0 + (x + 0.5) * cs, yIn - names / 2, P.dim, { align: 'center', size: Math.min(11, fs) });
    if (words) [L('开始', 'start'), L('第 1 步', 'step 1'), L('第 2 步', 'step 2')].forEach((s, j) => text(ctx, s, xs(j) + sw / 2, yHead + head / 2, P.dim, { align: 'center', size: Math.min(11, fs) }));
    O.lanes.forEach((ln, l) => {
      const y = yLane(l);
      if (words) text(ctx, ln.key === 'PQ' ? 'P → Q' : 'Q → P', x0 - 10, y + rh / 2, P.ink, { align: 'right', size: fs, weight: 600 });
      for (let j = 0; j < 3; j++) {
        for (let x = 0; x < m; x++) {
          const shown = j <= G.k || (j === G.prog && x < G.probe);
          box(ctx, xs(j) + x * cs, y, cs, rh, shown && ln.sets[j][x], { alpha: shown ? 1 : 0.45 });
          if (words && cs >= 30 && rh >= 16 && shown && ln.sets[j][x]) text(ctx, W[x], xs(j) + (x + 0.5) * cs, y + rh / 2 + 0.5, P.cyan, { align: 'center', size: Math.min(12, cs * 0.34, rh * 0.6), weight: 600 });
        }
        if (j < 2) {
          const live = G.prog === j + 1, reset = ln.resets[j] && (j + 1 <= G.k || live), col = live ? P.amber : reset ? P.magenta : TRV.alpha(P.ink, 0.6);
          const xa = xs(j) + sw + 5, xb = xs(j + 1) - 5;
          arrow(ctx, xa, y + rh / 2, xb, y + rh / 2, col, 1.5);
          if (words) text(ctx, ln.ev[j], (xa + xb) / 2, y + rh / 2 - 9, col, { align: 'center', size: fs, weight: 600 });
          if (words && reset && ag >= 40 && laneGap >= 14) text(ctx, L('重置', 'reset'), (xa + xb) / 2, y + rh / 2 + 10, P.magenta, { align: 'center', size: Math.min(11, fs) });
        }
      }
      if (G.prog >= 1) frameRect(ctx, xs(G.prog) + G.probe * cs + 2, y + 2, cs - 4, rh - 4, P.amber, 2);
    });
    if (G.prog >= 1) for (const l of O.lanes) { const k = ['A', 'P', 'Q'].indexOf(l.ev[G.prog - 1]); frameRect(ctx, x0 + G.probe * cs + 3, yIn + k * rh + 3, cs - 6, rh - 6, TRV.alpha(P.amber, 0.8), 1.2, [4, 3]); }
    if (G.k >= 2 && words) {
      const xm = xs(2) + sw + ew / 2 + 2, ym = (yLane(0) + yLane(1) + rh) / 2;
      text(ctx, O.equal ? '=' : '≠', xm, ym, O.equal ? P.cyan : P.magenta, { align: 'center', size: Math.min(26, rh * 0.9), weight: 700 });
    }
  }

  /* ---------- scene drawing: discussion ---------- */
  function drawDiscuss(ctx, bx, t, words) {
    const D = discuss(), G = progress(t, ROUNDS, 4), A = D.at[G.k];
    const fs = clamp(bx.w / 62, 10, 13), cols = 2 + ROUNDS + 1, gut = 10 * 4 + 8;
    const lw = words ? measure(ctx, '(0, 0)', fs, 'data') + 14 : 6;
    const cw = Math.min(56, (bx.w - gut - lw - 24) / (cols + 0.8)), rh = Math.min(cw * 0.78, 42, (bx.h - 30) / 4.8), head = words ? fs + 12 : 4;
    const total = head + 4 * rh, top = bx.y + Math.max(0, (bx.h - total) / 2) * 0.6, yr = (i) => top + head + i * rh;
    const x0 = bx.x + gut + lw + Math.max(0, (bx.w - gut - lw - 24 - cw * (cols + 0.8)) / 2);
    const xc = (c) => x0 + c * cw + (c >= 2 ? cw * 0.4 : 0) + (c >= 2 + ROUNDS ? cw * 0.4 : 0);
    const heads = [`q₁`, `q₂`, ...D.msgs.map((m, r) => (m.external ? 'x₂' : `m${sub(r + 1)}`)), 'T'];
    heads.forEach((h, c) => {
      const msg = c >= 2 && c < 2 + ROUNDS ? D.msgs[c - 2] : null, live = msg && G.prog === c - 1;
      if (words) text(ctx, h, xc(c) + cw / 2, top + head / 2, live ? P.amber : msg && msg.external ? P.violet : c - 1 <= G.k || !msg ? P.ink : P.faint, { align: 'center', size: fs, weight: 600 });
    });
    const blindRows = new Set(A.mixed.flat());
    for (let i = 0; i < 4; i++) {
      const y = yr(i);
      if (words) text(ctx, `(${WB[i][0]}, ${WB[i][1]})`, x0 - 8, y + rh / 2, P.ink, { align: 'right', size: fs });
      const vals = [D.q1[i], D.q2[i], ...D.msgs.map((m) => m.vals[i]), D.T[i]];
      vals.forEach((v, c) => {
        const msg = c >= 2 && c < 2 + ROUNDS ? D.msgs[c - 2] : null, r = c - 1;
        const shown = !msg || r <= G.k || (r === G.prog && i < G.probe), isT = c === cols - 1;
        box(ctx, xc(c), y, cw, rh, shown && v === 1, { tone: isT ? 'cy' : msg && msg.external ? 'vi' : 'ik', alpha: shown ? 1 : 0.4 });
        if (shown && words && cw >= 20) text(ctx, String(v), xc(c) + cw / 2, y + rh / 2 + 0.5, isT ? (v ? P.cyan : P.dim) : msg && msg.external ? P.violet : P.ink, { align: 'center', size: Math.min(13, rh * 0.42), weight: 600 });
        if (isT && blindRows.has(i)) frameRect(ctx, xc(c) + 2, y + 2, cw - 4, rh - 4, P.magenta, 2);
      });
      if (G.prog >= 1 && i === G.probe) frameRect(ctx, xc(G.prog + 1) + 2, y + 2, cw - 4, rh - 4, P.amber, 2);
    }
    // the fibers of the joint readout after the rounds done: one connector per fiber, magenta when T takes two values on it
    A.groups.forEach((g, gi) => {
      const x = x0 - lw - 10 - gi * 10, mixed = A.mixed.includes(g), col = mixed ? P.magenta : TRV.alpha(P.ink, 0.6);
      const ya = yr(Math.min(...g)) + rh / 2, yb = yr(Math.max(...g)) + rh / 2;
      ctx.strokeStyle = col; ctx.lineWidth = (mixed ? 2 : 1.3) * thick(); ctx.beginPath(); ctx.moveTo(x, ya); ctx.lineTo(x, yb); ctx.stroke();
      for (const i of g) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, yr(i) + rh / 2, 3 + thick(), 0, kit.TAU); ctx.fill(); }
    });
    geo.discuss = { x0, cw, top: yr(0), rh };
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: the margin chain of six worlds eroding one world per layer of K
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.4, W * 0.55);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.07)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawKnow(ctx, { x: W * 0.08, y: H * 0.06, w: W * 0.84, h: H * 0.88 }, know().rows.length - 1, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 22);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'know') drawKnow(ctx, bx, clock.t, true);
    else if (S.scene === 'order') drawOrder(ctx, bx, clock.t, true);
    else drawDiscuss(ctx, bx, clock.t, true);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'know') {
      const Kn = know(), rows = Kn.rows, n = Kn.F.n, G = progress(clock.t, rows.length - 1, n);
      const g = kit.plot(cv, { x: [-0.5, rows.length - 0.5], y: [0, n + 0.5], pad: [30, 12, 8, 20] });
      g.axes({ yTicks: [0, n], xTicks: [] });
      rows.forEach((row, i) => {
        if (i <= G.k) g.rect(i - 0.3, 0, i + 0.3, row.set.filter(Boolean).length, row.op === 'ign' ? P.magenta : row.op === 'not' ? P.ink : P.cyan, { alpha: 0.75 });
        g.text(i, 0, row.label, i <= G.k ? P.dim : P.faint, { align: 'center', base: 'top', dy: 4, size: 10 });
      });
      if (G.prog >= 0) g.vline(G.prog, P.amber, { alpha: 0.8 });
      $('plotTitle').textContent = L('每一行有几个世界', 'Worlds in each row');
      $('plotMeta').textContent = S.question === 'pos' ? (Kn.KKisK ? 'K K P = K P' : 'K K P ≠ K P') : `Ign² ${Kn.ign.some(Boolean) ? '≠ ∅' : '= ∅'}`;
    } else if (S.scene === 'order') {
      const O = order(), m = O.W.length, G = progress(clock.t, 2, m), g = kit.plot(cv, { x: [-0.2, 2.2], y: [0, m + 0.5], pad: [30, 12, 8, 20] });
      g.axes({ yTicks: [0, m], xTicks: [0, 1, 2] });
      O.lanes.forEach((ln, l) => { const pts = ln.sets.slice(0, G.k + 1).map((s, j) => [j, s.filter(Boolean).length + (l ? -0.06 : 0.06)]); g.line(pts, l ? P.magenta : P.cyan, { width: 2 }); });
      g.legend([[P.cyan, 'P → Q'], [P.magenta, 'Q → P']]);
      $('plotTitle').textContent = L('两条路径上信念集的大小', 'Size of the belief set on the two paths');
      $('plotMeta').textContent = O.lanes.map((ln) => ln.sets.slice(0, G.k + 1).map((s) => s.filter(Boolean).length).join(' → ')).join(' · ');
    } else {
      const D = discuss(), G = progress(clock.t, ROUNDS, 4), g = kit.plot(cv, { x: [-0.2, ROUNDS + 0.2], y: [0, 4.5], pad: [30, 12, 8, 20] });
      g.axes({ yTicks: [0, 4], xTicks: range(ROUNDS + 1) });
      g.line(D.at.slice(0, G.k + 1).map((a, r) => [r, a.groups.length + 0.05]), P.cyan, { width: 2 });
      g.line(D.at.slice(0, G.k + 1).map((a, r) => [r, a.mixed.length - 0.05]), P.magenta, { width: 2 });
      g.legend([[P.cyan, L('纤维数', 'fibers')], [P.magenta, L('盲区纤维数', 'blind fibers')]]);
      $('plotTitle').textContent = L('每一轮之后的纤维', 'Fibers after each round');
      $('plotMeta').textContent = `${D.at[G.k].groups.length} / ${D.at[G.k].mixed.length}`;
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    know: [['cy box', '在这一行的集合里', 'in the set of this row'], ['mg', '让 K 失败的世界；虚框：这一层丢掉的', 'makes K fail; dashed: lost at this layer'], ['am', '正在检查', 'being checked']],
    neg: [['cy box', '在这一行的集合里', 'in the set of this row'], ['mg box', '二阶无知', 'second-order ignorance'], ['am', '正在检查', 'being checked']],
    gettier: [['cy box', '在这一行的集合里', 'in the set of this row'], ['vi', '容许状态', 'admissible'], ['mg', '盖梯尔见证', 'Gettier witness'], ['am', '正在检查', 'being checked']],
    order: [['cy box', '信念集里的世界', 'in the belief set'], ['mg', '冲突：重置为证据', 'conflict: reset to the evidence'], ['am', '正在更新', 'being updated']],
    discuss: [['cy box', 'T = 1', 'T = 1'], ['mg', '盲区：纤维里 T 取两个值', 'blind spot: two values of T on a fiber'], ['vi', '实验读出', 'experiment'], ['am', '这一轮的消息', 'this round']]
  };
  const FRAME_BIG = () => ({
    partition: L('六个世界 · 证据切成三条纤维', 'Six worlds · the evidence cuts three fibers'),
    margin: L(`${S.marginN} 个世界 · 误差裕度：相邻的分辨不出`, `${S.marginN} worlds · margin of error: neighbours are confused`),
    sierpinski: L('Sierpiński 空间 · F 分辨不出 T', 'The Sierpinski space · F cannot tell T apart'),
    gettier: S.evidence === 'const' ? L('ℕ 中的 0 … 3 · 证据恒为 7', 'The states 0 … 3 of ℕ · evidence always 7') : L('ℕ 中的 0 … 3 · 证据 7 只给 0', 'The states 0 … 3 of ℕ · evidence 7 only at 0')
  })[S.frame];
  const view = () => (S.scene === 'know' ? S.frame : S.scene === 'order' ? (S.op === 'revise' ? 'revise' : 'condition') : 'discuss');
  const legendKey = () => (S.scene !== 'know' ? S.scene : S.frame === 'gettier' ? 'gettier' : S.question === 'neg' ? 'neg' : 'know');
  const setRow = (id, title, value, show = true) => { $(id).hidden = !show; $(id + 'T').textContent = title; $(id + 'V').innerHTML = value; };
  const yes = (b) => (b ? '✓' : '✗');
  const mark = (s) => `<span class="nummark">${s}</span>`;
  /** Yes, with the topology of the sets closed under R checked on every subset; or no, shown by a set on which K is not idempotent. */
  const interiorText = (Kn, F) => {
    const st = (x) => setText(x, F.labels);
    if (Kn.interiorOK) return L(`是 ${mark(`✓ 与 ${Kn.opens} 个开集的内部在 ${Kn.subsets} 个子集上逐个相等`)}`, `yes ${mark(`✓ equal to the interior for ${Kn.opens} open sets on all ${Kn.subsets} subsets`)}`);
    if (Kn.nonIdem) { const S2 = st(Kn.nonIdem.s); return L(`不是 ${mark(`✗ K(${S2}) = ${st(Kn.nonIdem.K)}，再取 K 得 ${st(Kn.nonIdem.KK)}：不幂等`)}`, `no ${mark(`✗ K(${S2}) = ${st(Kn.nonIdem.K)} but K of that is ${st(Kn.nonIdem.KK)}: not idempotent`)}`); }
    return L(`与 R 封闭集的内部不等 ${mark('✗')}`, `differs from the interior of the R-closed sets ${mark('✗')}`);
  };
  const relText = (Kn) => `${L('自反', 'reflexive')} ${yes(Kn.refl)} · ${L('对称', 'symmetric')} ${yes(Kn.sym)} · ${L('传递', 'transitive')} ${yes(Kn.trans)}`;

  function drawText() {
    let big = '', hud = '', note = '', verdict = '', pa = ['P', '—'], pb = ['K P', '—'];
    if (S.scene === 'know') {
      const Kn = know(), F = Kn.F, rows = Kn.rows, G = progress(clock.t, rows.length - 1, F.n), lab = F.labels;
      big = FRAME_BIG();
      if (G.prog >= 0) {
        const row = rows[G.prog], x = G.probe;
        if (row.op === 'K') {
          const c = F.R[x].find((y) => !rows[row.from].set[y]);
          hud = L(`算 ${row.label}：${lab[x]} 分辨不出 ${setText(range(F.n).map((y) => F.R[x].includes(y)), lab)}，${c == null ? `都在 ${rows[row.from].label} 里` : `其中 ${lab[c]} 不在 ${rows[row.from].label} 里`}`,
            `computing ${row.label}: ${lab[x]} cannot tell apart ${setText(range(F.n).map((y) => F.R[x].includes(y)), lab)}; ${c == null ? `all in ${rows[row.from].label}` : `${lab[c]} is not in ${rows[row.from].label}`}`);
        } else if (row.op === 'not') hud = L(`算 ${row.label}：${lab[x]} ${rows[1].set[x] ? '在 K P 里，所以不在补集里' : '不在 K P 里，所以在补集里'}`, `computing ${row.label}: ${lab[x]} is ${rows[1].set[x] ? 'in K P, so not in the complement' : 'not in K P, so in the complement'}`);
        else hud = L(`算 Ign²：${lab[x]} ${row.set[x] ? '不知道，也不知道自己不知道' : rows[2].set[x] ? '不知道，但知道自己不知道' : '知道'}`, `computing Ign²: ${lab[x]} ${row.set[x] ? 'does not know, and does not know that it does not know' : rows[2].set[x] ? 'does not know, and knows that it does not know' : 'knows'}`);
      } else if (S.frame === 'gettier') {
        const Gt = gettier();
        hud = Gt.holds ? L(`0 处 P 真、相信、有据；同一证据下的容许状态 ${Gt.witnesses.join('、')} 让 P 为假：盖梯尔`, `at 0, P is true, believed and justified; the admissible state ${Gt.witnesses.join(', ')} with the same evidence makes P false: Gettier`)
          : L(`不是盖梯尔状态：${!Gt.truth ? 'P(0) 为假' : !Gt.belief ? '锚点 0 不相信 P' : '同一证据下没有让 P 为假的容许状态'}`, `not a Gettier state: ${!Gt.truth ? 'P(0) is false' : !Gt.belief ? 'the anchor 0 does not believe P' : 'no admissible state with the same evidence makes P false'}`);
      } else if (S.question === 'pos') hud = Kn.KKisK ? L(`K K P = K P = ${setText(Kn.KP, lab)}：知道的，都知道自己知道`, `K K P = K P = ${setText(Kn.KP, lab)}: whatever is known is known to be known`)
        : L(`K P = ${setText(Kn.KP, lab)}，K K P = ${setText(Kn.KKP, lab)}：${lab[Kn.KP.findIndex((v, i) => v && !Kn.KKP[i])]} 知道 P，却不知道自己知道`, `K P = ${setText(Kn.KP, lab)} but K K P = ${setText(Kn.KKP, lab)}: ${lab[Kn.KP.findIndex((v, i) => v && !Kn.KKP[i])]} knows P without knowing that it knows`);
      else hud = Kn.ign.some(Boolean) ? L(`Ign² = ${setText(Kn.ign, lab)}：不知道 P，也不知道自己不知道`, `Ign² = ${setText(Kn.ign, lab)}: P is not known, and that is not known either`)
        : L('Ign² = ∅：凡不知道 P 的世界，都知道自己不知道', 'Ign² = ∅: every world that does not know P knows that it does not know');
      verdict = G.prog >= 0 ? '…' : S.frame === 'gettier' ? (gettier().holds ? 'GETTIER' : L('非盖梯尔', 'NO GETTIER')) : S.question === 'pos' ? (Kn.KKisK ? 'KK = K' : 'KK ≠ K') : (Kn.ign.some(Boolean) ? 'Ign² ≠ ∅' : 'Ign² = ∅');
      pa = ['P', `${Kn.P.filter(Boolean).length} / ${F.n}`]; pb = ['K P', `${Kn.KP.filter(Boolean).length} / ${F.n}`];
      if (S.frame === 'gettier') {
        const Gt = gettier();
        $('kT').textContent = L('锚点 0 是盖梯尔状态吗？', 'Is the anchor 0 a Gettier state?');
        $('kV').innerHTML = Gt.holds ? L(`是 ${mark(`✓ 见证 ${Gt.witnesses.join('、')}`)}`, `Yes ${mark(`✓ witness ${Gt.witnesses.join(', ')}`)}`) : L('不是', 'No');
        $('kS').textContent = Gt.lean ? L('与 Lean 的例子相同', 'the Lean example') : L('页面上改过的例子', 'an example changed on the page');
        setRow('r1', L('0 知道 P 吗？', 'Does 0 know P?'), Gt.known ? L('知道', 'yes') : L(`不知道 ${mark('✓ 0 ∉ K P')}`, `no ${mark('✓ 0 ∉ K P')}`));
        setRow('r2', L('见证', 'Witness'), Gt.witnesses.length ? Gt.witnesses.join(L('、', ', ')) : L('无', 'none'));
        setRow('r3', L('四个条件', 'The four conditions'), `P(0) ${yes(Gt.truth)} · belief ${yes(Gt.belief)} · justified ${yes(Gt.justified)} · ∃w ${yes(Gt.witnesses.length > 0)}`);
        setRow('r4', L('证据 e 与容许状态', 'Evidence e and admissible states'), `e = (${Gt.e.join(', ')}) · ${L('容许', 'admissible')} ${setText(S.adm, F.labels)}`);
        note = L('盖梯尔条件只看锚点和一个见证：页面在 0 … 3 上复算，见证落在这四个状态里，结论与在整个 ℕ 上相同。', 'The Gettier conditions involve only the anchor and one witness: the page recomputes them on 0 … 3, the witness lies among these four states, and the verdict is the same as on all of ℕ.');
      } else if (S.question === 'pos') {
        $('kT').textContent = L('K K P = K P 吗？', 'Is K K P = K P?');
        const lost = F.labels.filter((_, i) => Kn.KP[i] && !Kn.KKP[i]).join(L('、', ', '));
        $('kV').innerHTML = Kn.KKisK ? L(`是 ${mark('✓ 逐个世界算出')}`, `Yes ${mark('✓ world by world')}`) : L(`否 ${mark(`✗ K K P 丢了 ${lost}`)}`, `No ${mark(`✗ K K P loses ${lost}`)}`);
        $('kS').textContent = L(`${rows.length - 1} 层后稳定`, `stable after ${rows.length - 1} layers`);
        setRow('r1', 'K P', setText(Kn.KP, F.labels));
        setRow('r2', 'K K P', setText(Kn.KKP, F.labels));
        setRow('r3', L('关系 R', 'The relation R'), relText(Kn));
        setRow('r4', L('K 是某个拓扑的内部吗？', 'Is K the interior of a topology?'), interiorText(Kn, F));
        note = Kn.trans ? L('R 传递时，K P 本身对 R 封闭，再取一次 K 不会丢掉任何世界。', 'When R is transitive, K P is itself closed under R, so applying K again loses no world.')
          : L('R 不传递：w 分辨不出的邻居还分辨不出更远的世界，于是每加一层 K，边界上就少一个世界。', 'R is not transitive: the neighbours w cannot tell apart cannot tell apart worlds further on, so each layer of K loses one world at the edge.');
      } else {
        $('kT').textContent = L('二阶无知 Ign²(P)', 'Second-order ignorance Ign²(P)');
        $('kV').innerHTML = Kn.ign.some(Boolean) ? `${setText(Kn.ign, F.labels)} ${mark('≠ ∅')}` : `∅ ${mark(L('✓ 不知道的都知道自己不知道', '✓ every unknown is known to be unknown'))}`;
        $('kS').textContent = '';
        setRow('r1', 'K P', setText(rows[1].set, F.labels));
        setRow('r2', 'K((K P)ᶜ)', setText(rows[3].set, F.labels));
        setRow('r3', L('关系 R', 'The relation R'), relText(Kn));
        setRow('r4', L('K 是某个拓扑的内部吗？', 'Is K the interior of a topology?'), interiorText(Kn, F));
        note = Kn.sym ? L('R 对称且传递时，不知道的集合是纤维的并，它本身就被知道。', 'When R is symmetric and transitive, the unknown set is a union of fibers, so it is itself known.')
          : L('R 不对称：F 分辨不出 T，可 T 分辨得出 F，于是“不知道”这件事在 F 处无法被确认。', 'R is not symmetric: F cannot tell T apart while T can tell F apart, so at F the fact of not knowing cannot be confirmed.');
      }
    } else if (S.scene === 'order') {
      const O = order(), G = progress(clock.t, 2, O.W.length), lab = O.W;
      big = L(`${O.W.length} 个世界 · ${S.op === 'revise' ? '冲突时重置' : '只取交集'}`, `${O.W.length} worlds · ${S.op === 'revise' ? 'reset on conflict' : 'intersect only'}`);
      if (G.prog >= 1) hud = L(`第 ${G.prog} 步：一条路径收到 ${O.lanes[0].ev[G.prog - 1]}，另一条收到 ${O.lanes[1].ev[G.prog - 1]}，更新世界 ${lab[G.probe]}`, `step ${G.prog}: one path receives ${O.lanes[0].ev[G.prog - 1]}, the other ${O.lanes[1].ev[G.prog - 1]}; updating world ${lab[G.probe]}`);
      else if (G.k < 2) hud = L(`走到第 ${G.k} 步`, `at step ${G.k}`);
      else hud = O.equal ? L(`两种次序都得 ${setText(O.lanes[0].sets[2], lab)}`, `both orders give ${setText(O.lanes[0].sets[2], lab)}`)
        : L(`P → Q 得 ${setText(O.lanes[0].sets[2], lab)}，Q → P 得 ${setText(O.lanes[1].sets[2], lab)}：次序改变了结果`, `P → Q gives ${setText(O.lanes[0].sets[2], lab)}, Q → P gives ${setText(O.lanes[1].sets[2], lab)}: the order changed the result`);
      verdict = G.k < 2 ? '…' : O.equal ? L('次序无关', 'COMMUTES') : L('次序有关', 'ORDER MATTERS');
      pa = ['P → Q', G.k >= 2 ? setText(O.lanes[0].sets[2], lab) : '…']; pb = ['Q → P', G.k >= 2 ? setText(O.lanes[1].sets[2], lab) : '…'];
      $('kT').textContent = L('两种次序的结果相同吗？', 'Do the two orders agree?');
      $('kV').innerHTML = O.equal ? L(`相同 ${mark('✓ 逐个世界算出')}`, `Yes ${mark('✓ world by world')}`) : L(`不同 ${mark(`${setText(O.lanes[0].sets[2], lab)} ≠ ${setText(O.lanes[1].sets[2], lab)}`)}`, `No ${mark(`${setText(O.lanes[0].sets[2], lab)} ≠ ${setText(O.lanes[1].sets[2], lab)}`)}`);
      $('kS').textContent = S.op === 'revise' ? (O.lean ? L('与 Lean 的例子相同', 'the Lean example') : L('页面上改过的例子', 'an example changed on the page')) : '';
      O.lanes.forEach((ln, l) => setRow(l ? 'r2' : 'r1', ln.key === 'PQ' ? 'P → Q' : 'Q → P', ln.sets.map((s) => setText(s, lab)).join(' → ')));
      setRow('r3', L('冲突重置', 'Resets on conflict'), O.lanes.map((ln) => `${ln.key === 'PQ' ? 'P → Q' : 'Q → P'}: ${ln.resets.map((r, j) => (r ? L(`第 ${j + 1} 步`, `step ${j + 1}`) : '')).filter(Boolean).join(', ') || L('无', 'none')}`).join(' · '));
      setRow('r4', 'A ∩ P ∩ Q', `${setText(O.triple, lab)}${S.op === 'condition' ? ` ${mark(same(O.triple, O.lanes[0].sets[2]) && O.equal ? L('✓ 两条路径都等于它', '✓ both paths equal it') : '✗')}` : ''}`);
      note = S.op === 'revise' ? L('信念与证据不相交时，修正丢掉旧信念、改信证据：先收到的相容证据也随之被丢掉。', 'When beliefs and evidence are disjoint, revision drops the old beliefs and takes the evidence, and evidence received earlier is dropped with them.')
        : L('只取交集时，每一步都只是删去世界：删去的总是 P 外与 Q 外的世界，与次序无关。', 'Intersection only ever removes worlds: those outside P and those outside Q, whatever the order.');
    } else {
      const D = discuss(), G = progress(clock.t, ROUNDS, 4), A = D.at[G.k], wl = (i) => `(${WB[i][0]}, ${WB[i][1]})`, gt = (g) => `{${g.map(wl).join(', ')}}`;
      big = L(`四个世界 (x₁, x₂) · q₁ = ${FNAME[S.q1]}，q₂ = ${FNAME[S.q2]} · T = ${FNAME[S.target]}`, `Four worlds (x₁, x₂) · q₁ = ${FNAME[S.q1]}, q₂ = ${FNAME[S.q2]} · T = ${FNAME[S.target]}`);
      if (G.prog >= 1) { const m = D.msgs[G.prog - 1]; hud = m.external ? L(`第 ${G.prog} 轮是实验：直接看 x₂`, `round ${G.prog} is an experiment: look at x₂ directly`) : L(`第 ${G.prog} 轮：说出 J 的一个函数 m${sub(G.prog)}`, `round ${G.prog}: say aloud a function m${sub(G.prog)} of J`); }
      else hud = A.mixed.length ? L(`${G.k} 轮之后，纤维 ${gt(A.mixed[0])} 里 T 仍取 0 和 1：读不出 T`, `after ${G.k} rounds the fiber ${gt(A.mixed[0])} still has T = 0 and T = 1: T cannot be read off`)
        : L(`${G.k} 轮之后，每条纤维上 T 只取一个值：读得出 T`, `after ${G.k} rounds T takes one value on each fiber: T can be read off`);
      verdict = G.prog >= 1 ? '…' : A.mixed.length ? L('盲区仍在', 'BLIND SPOT') : L('读得出', 'RESOLVED');
      pa = ['J', `${D.at[0].groups.length} ${L('条纤维', 'fibers')}`]; pb = [L(`第 ${G.k} 轮`, `round ${G.k}`), `${A.groups.length} ${L('条纤维', 'fibers')}`];
      $('kT').textContent = L(`${G.k} 轮讨论之后，T 读得出来吗？`, `After ${G.k} rounds, can T be read off?`);
      $('kV').innerHTML = A.mixed.length ? L(`读不出 ${mark(`✓ ${A.mixed.length} 条纤维里 T 取两个值`)}`, `No ${mark(`✓ T takes two values on ${A.mixed.length} ${A.mixed.length > 1 ? 'fibers' : 'fiber'}`)}`) : L('读得出', 'Yes');
      $('kS').textContent = '';
      setRow('r1', L('联合读出 J 的纤维', 'Fibers of the joint readout J'), D.at[0].groups.map(gt).join(' · '));
      setRow('r2', L('一开始就有盲区？', 'A blind spot from the start?'), D.initialBlind ? L(`有 ${mark('✓ T 不由 J 读出')}`, `yes ${mark('✓ T does not factor through J')}`) : L('没有：T 本来就由 J 读出', 'no: T already factors through J'));
      setRow('r3', L('每条消息都由 J 读出？', 'Does every message factor through J?'), D.msgs.map((m, r) => `${m.external ? 'x₂' : `m${sub(r + 1)}`} ${yes(D.factors[r])}`).join(' · '));
      setRow('r4', L(`第 ${G.k} 轮后的纤维`, `Fibers after round ${G.k}`), A.groups.map(gt).join(' · '));
      note = S.experiment ? L('实验读出 x₂ 不是 J 的函数：定理的第二个前提不成立，纤维可以被切开。', 'The experiment reads x₂, which is not a function of J: the second hypothesis fails and the fibers can be cut.')
        : L('每条消息都是 J 的函数：在 J 的同一条纤维上它取同一个值，所以永远切不开这条纤维。', 'Every message is a function of J: it takes one value on each fiber of J, so it never cuts a fiber.');
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note;
    const leg = LEGEND[legendKey()].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillAk').textContent = pa[0]; $('pillA').querySelector('strong').textContent = pa[1];
    $('pillBk').textContent = pb[0]; $('pillB').querySelector('strong').textContent = pb[1];
    $('pillV').querySelector('strong').textContent = verdict;
    $('roAside').textContent = S.scene === 'know' ? 'K P = {x | R(x) ⊆ P}' : S.scene === 'order' ? (S.op === 'revise' ? 'rev(E, A)' : 'A ∩ E') : 'J = (q₁, q₂)';
    const v = view();
    document.querySelectorAll('[data-views]').forEach((el) => { el.hidden = !el.dataset.views.split(' ').includes(v); });
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(S.scene); });
    document.querySelectorAll('[data-frames]').forEach((el) => { el.hidden = !el.dataset.frames.split(' ').includes(S.frame); });
    frameChips.set(S.frame, true); questionChips.set(S.question, true); sizeChips.set(String(S.marginN), true); beliefChips.set(String(S.belief), true); evidenceChips.set(S.evidence, true);
    opChips.set(S.op, true); worldChips.set(S.worlds, true); q1Chips.set(S.q1, true); q2Chips.set(S.q2, true); targetChips.set(S.target, true);
    $('experiment').setAttribute('aria-pressed', String(S.experiment));
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- the rail and the scenes ---------- */
  const SC = {
    know: { max: () => know().rows.length - 1, rate: () => 0.9 },
    order: { max: () => 2, rate: () => 0.7 },
    discuss: { max: () => ROUNDS, rate: () => 1 }
  };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 2, rate: 0.9, step: 1, t: 2,
    // (the label is first drawn while the clock is being built, so it reads t and max, never the clock itself)
    format: (t, max) => `${S.scene === 'know' ? L('第 ', 'LAYER ') : S.scene === 'order' ? L('第 ', 'STEP ') : L('第 ', 'ROUND ')}${Math.min(max, Math.floor(t + 1e-9))}${S.scene === 'know' ? L(' 层', '') : S.scene === 'order' ? L(' 步', '') : L(' 轮', '')} <small>/ ${max}</small>`,
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? clock.max : t);
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); fitClock(t); }
  const leave = () => cards.mark(null);
  const toKnow = () => { if (S.scene !== 'know') S.scene = 'know'; };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const frameChips = kit.chips($('frameChips'), 'frame', (v) => { leave(); S.frame = v; toKnow(); setScene('know'); });
  const questionChips = kit.chips($('questionChips'), 'question', (v) => { leave(); S.question = v; toKnow(); setScene('know'); });
  const sizeChips = kit.chips($('sizeChips'), 'size', (v) => { leave(); S.marginN = Number(v); S.frame = 'margin'; setScene('know'); });
  const beliefChips = kit.chips($('beliefChips'), 'belief', (v) => { leave(); S.belief = Number(v); S.frame = 'gettier'; setScene('know'); });
  const evidenceChips = kit.chips($('evidenceChips'), 'evidence', (v) => { leave(); S.evidence = v; S.frame = 'gettier'; setScene('know'); });
  const opChips = kit.chips($('opChips'), 'op', (v) => { leave(); S.op = v; setScene('order'); });
  const worldChips = kit.chips($('worldChips'), 'worlds', (v) => { leave(); S.worlds = v; setScene('order'); });
  const q1Chips = kit.chips($('q1Chips'), 'q1', (v) => { leave(); S.q1 = v; setScene('discuss'); });
  const q2Chips = kit.chips($('q2Chips'), 'q2', (v) => { leave(); S.q2 = v; setScene('discuss'); });
  const targetChips = kit.chips($('targetChips'), 'target', (v) => { leave(); S.target = v; setScene('discuss'); });
  $('experiment').addEventListener('click', () => { leave(); S.experiment = !S.experiment; setScene('discuss'); });
  function random() {
    leave();
    if (S.scene === 'know') {
      const F = frameOf();
      if (S.frame === 'partition') { const sizes = []; let left = 6; while (left > 0) { const s = Math.min(left, 1 + Math.floor(rng() * 3)); sizes.push(s); left -= s; } S.fibers = sizes; }
      S.P[S.frame] = S.P[S.frame].map((v, i) => (i < F.n ? rng() < 0.6 : v));
    } else if (S.scene === 'order') { const s = S.sets[S.worlds]; for (const k of ['A', 'P', 'Q']) s[k] = s[k].map(() => rng() < 0.5); }
    else { const ks = Object.keys(FN); S.q1 = ks[Math.floor(rng() * 4)]; S.q2 = ks[Math.floor(rng() * 4)]; S.target = ks[Math.floor(rng() * 4)]; }
    fitClock();
  }
  $('random').addEventListener('click', random);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('know'); }, 2: () => { leave(); setScene('order'); }, 3: () => { leave(); setScene('discuss'); }, r: random });

  /* ---------- direct manipulation ---------- */
  function hit(x, y) {
    if (S.scene === 'know' && geo.know) {
      const g = geo.know, c = Math.floor((x - g.x0) / g.cs);
      if (c < 0 || c >= g.n) return null;
      if (y >= g.y0 && y < g.y0 + g.rh) return { kind: 'P', x: c };
      if (S.frame === 'gettier' && Math.abs(y - g.fy) <= g.r + 8) return { kind: 'adm', x: c };
      return null;
    }
    if (S.scene === 'order' && geo.order) {
      const g = geo.order, c = Math.floor((x - g.x0) / g.cs), r = Math.floor((y - g.yIn) / g.rh);
      return c >= 0 && c < g.m && r >= 0 && r < 3 ? { kind: 'input', key: ['A', 'P', 'Q'][r], x: c } : null;
    }
    return null;
  }
  $('cv').addEventListener('click', (ev) => {
    const b = $('cv').getBoundingClientRect(), h = hit(ev.clientX - b.left, ev.clientY - b.top);
    if (!h) return;
    leave();
    if (h.kind === 'P') S.P[S.frame][h.x] = !S.P[S.frame][h.x];
    else if (h.kind === 'adm') S.adm[h.x] = !S.adm[h.x];
    else { const s = S.sets[S.worlds][h.key]; s[h.x] = !s[h.x]; }
    fitClock();
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    gettier: { scene: 'know', frame: 'gettier', question: 'pos', P: 'TFFF', adm: 'FTFF', belief: 0, evidence: 'const', play: true, still: 'end' },
    partition: { scene: 'know', frame: 'partition', question: 'neg', fibers: [2, 3, 1], P: 'TTTTFT', play: true, still: 'end' },
    margin: { scene: 'know', frame: 'margin', question: 'pos', n: 3, P: 'TTF', play: true, still: 'end' },
    sorites: { scene: 'know', frame: 'margin', question: 'pos', n: 6, P: 'TTTTFF', play: true, still: 'end' },
    sierpinski: { scene: 'know', frame: 'sierpinski', question: 'neg', P: 'FT', play: true, still: 'end' },
    agm: { scene: 'order', op: 'revise', worlds: 'fin3', A: 'TFF', EP: 'FTT', EQ: 'TTF', play: true, still: 'end' },
    commute: { scene: 'order', op: 'condition', worlds: 'bits', A: 'TTTT', EP: 'TTTF', EQ: 'TFTT', play: true, still: 'end' },
    blindspot: { scene: 'discuss', q1: 'x1', q2: 'x1', target: 'x2', experiment: false, play: true, still: 'end' }
  };
  const NOTES = {
    gettier: ['P(n) ⇔ n = 0，证据恒为 7，只有 1 是容许状态。锚点 0 处 P 真、相信、有据；可 1 与 0 证据相同而 P 为假，所以 0 是盖梯尔状态。往下算一层：0 的证据纤维里有 P 为假的世界，K P = ∅。', 'P(n) ⇔ n = 0, the evidence is always 7, and only 1 is admissible. At the anchor 0, P is true, believed and justified; but 1 has the same evidence and P false there, so 0 is a Gettier state. One layer down: the evidence fiber of 0 holds worlds where P fails, so K P = ∅.'],
    partition: ['证据把六个世界切成 {w₀, w₁}、{w₂, w₃, w₄}、{w₅}。P 只缺 w₄：K P = {w₀, w₁, w₅}，不知道的是整条纤维 {w₂, w₃, w₄}，K 作用在它上面不变，二阶无知为空。', 'The evidence cuts six worlds into {w₀, w₁}, {w₂, w₃, w₄}, {w₅}. P misses only w₄: K P = {w₀, w₁, w₅}, the unknown set is the whole fiber {w₂, w₃, w₄}, K leaves it unchanged, and second-order ignorance is empty.'],
    margin: ['三个世界（树高 10、11、12 米），相邻的分辨不出。P = {w₀, w₁}：w₀ 只分辨不出 w₁，K P = {w₀}；可 w₀ 分辨不出的 w₁ 不在 K P 里，K K P = ∅。', 'Three worlds (a tree 10, 11, 12 m tall); neighbours cannot be told apart. P = {w₀, w₁}: w₀ only confuses itself with w₁, so K P = {w₀}; but w₁, which w₀ cannot tell apart, is not in K P, so K K P = ∅.'],
    sorites: ['六个世界排成误差链，P = {w₀ … w₃}。每加一层 K，边界上就少一个世界：4、3、2、1、0。这就是索里特斯式的滑坡。', 'Six worlds in a chain of margins, P = {w₀ … w₃}. Each layer of K loses one world at the edge: 4, 3, 2, 1, 0. This is the sorites slide.'],
    sierpinski: ['F 分辨不出 T，T 分辨得出 F。P = {T}：K P = {T}，K K P = K P；但 F 不在 K P 里，而 K({F}) = ∅，所以 F 不知道 P，也不知道自己不知道。', 'F cannot tell T apart; T can tell F apart. P = {T}: K P = {T} and K K P = K P; but F is not in K P and K({F}) = ∅, so F does not know P and does not know that it does not know.'],
    agm: ['A = {0}，P = {1, 2}，Q = {0, 1}。先 P：与 A 不相交，重置为 {1, 2}，再 Q 得 {1}。先 Q：得 {0}，再 P 不相交，重置为 {1, 2}，Q 排除 2 的作用丢掉了。', 'A = {0}, P = {1, 2}, Q = {0, 1}. P first: disjoint from A, reset to {1, 2}, then Q gives {1}. Q first: {0}, then P is disjoint, reset to {1, 2}, and what Q did to rule out 2 is lost.'],
    commute: ['四个比特对，A 是全部。P = {00, 01, 10}，Q = {00, 10, 11}。只取交集时两种次序都得 {00, 10} = A ∩ P ∩ Q。', 'Four bit pairs, A is all of them. P = {00, 01, 10}, Q = {00, 10, 11}. With intersection only, both orders give {00, 10} = A ∩ P ∩ Q.'],
    blindspot: ['两人都只看第一位 x₁，要回答第二位 x₂。联合读出把 (0, 0) 与 (0, 1) 粘在同一条纤维里。五轮讨论的每条消息都是 J 的函数，在这条纤维上取同一个值：盲区一直都在。', 'Both see only the first bit x₁, and the question is the second bit x₂. The joint readout glues (0, 0) and (0, 1) into one fiber. Each of the five messages is a function of J and takes one value on that fiber: the blind spot stays.']
  };
  const FIGURE_NOTES = {
    gettier: ['0 真、信、有据；同证据的容许状态 1 让它不是知识。', '0 is true, believed, justified; the admissible 1 with the same evidence defeats it.'],
    partition: ['不知道的整条纤维 {w₂, w₃, w₄} 本身被知道：Ign² = ∅。', 'The unknown fiber {w₂, w₃, w₄} is itself known: Ign² = ∅.'],
    margin: ['K P = {w₀}，K K P = ∅。', 'K P = {w₀}, K K P = ∅.'],
    sorites: ['每加一层 K 少一个世界：4、3、2、1、0。', 'Each layer of K loses one world: 4, 3, 2, 1, 0.'],
    sierpinski: ['K K P = K P = {T}，而 Ign² = {F}。', 'K K P = K P = {T}, while Ign² = {F}.'],
    agm: ['先 P 后 Q 得 {1}，先 Q 后 P 得 {1, 2}。', 'P then Q gives {1}; Q then P gives {1, 2}.'],
    commute: ['两种次序都得 {00, 10}。', 'Both orders give {00, 10}.'],
    blindspot: ['五轮讨论之后，(0, 0) 与 (0, 1) 仍在同一条纤维里。', 'After five rounds, (0, 0) and (0, 1) still share a fiber.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.frame) { S.frame = p.frame; S.question = p.question; }
    if (p.fibers) S.fibers = p.fibers.slice();
    if (p.n) S.marginN = p.n;
    if (p.P) { const b = bits(p.P); S.P[p.frame] = p.frame === 'margin' ? [...b, ...Array(7 - b.length).fill(false)] : b; }
    if (p.adm) { S.adm = bits(p.adm); S.belief = p.belief; S.evidence = p.evidence; }
    if (p.op) { S.op = p.op; S.worlds = p.worlds; S.sets[p.worlds] = { A: bits(p.A), P: bits(p.EP), Q: bits(p.EQ) }; }
    if (p.q1) { S.q1 = p.q1; S.q2 = p.q2; S.target = p.target; S.experiment = p.experiment; }
    setScene(p.scene);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the finished frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(p.from || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：点格子改写命题与证据、换框架、换场景、拖时间轴。随时可以再选一张卡。', 'Free play: click cells to rewrite the proposition and the evidence, change the frame, switch scenes, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const at = (x, y) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + x, y: b.top + y }; };
  window.FK_DEBUG = {
    get state() {
      const Kn = know(), Gt = gettier(), O = order(), D = discuss(), F = Kn.F;
      const step = (max, n) => progress(clock.t, max, n);
      return { scene: S.scene, frame: S.frame, question: S.question, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current,
        know: { n: F.n, labels: F.labels, R: F.R, P: word(Kn.P), rows: Kn.rows.map((r) => ({ label: r.label, set: word(r.set), stable: !!r.stable })), KP: word(Kn.KP), KKP: word(Kn.KKP), KKisK: Kn.KKisK,
          ign: word(Kn.ign), refl: Kn.refl, sym: Kn.sym, trans: Kn.trans, interiorOK: Kn.interiorOK, opens: Kn.opens, fibers: S.fibers.slice(), layer: step(Kn.rows.length - 1, F.n).k },
        gettier: { P: word(S.P.gettier), adm: word(S.adm), belief: S.belief, evidence: S.evidence, e: Gt.e, truth: Gt.truth, believed: Gt.belief, justified: Gt.justified, witnesses: Gt.witnesses, holds: Gt.holds, lean: Gt.lean },
        order: { op: S.op, worlds: S.worlds, W: O.W, A: word(O.A), P: word(O.P), Q: word(O.Q), lanes: O.lanes.map((ln) => ({ key: ln.key, sets: ln.sets.map(word), resets: ln.resets })), equal: O.equal, lean: O.lean },
        discuss: { q1: S.q1, q2: S.q2, target: S.target, experiment: S.experiment, J: D.J, T: D.T, msgs: D.msgs.map((m) => ({ vals: m.vals.join(''), external: m.external })), factors: D.factors,
          groups: D.at.map((a) => a.groups.map((g) => g.join(''))), mixed: D.at.map((a) => a.mixed.length), round: step(ROUNDS, 4).k, initialBlind: D.initialBlind },
        hud: [$('hudBig').textContent, $('hudSub').textContent] };
    },
    set: (o) => {
      if (o.frame) S.frame = o.frame; if (o.question) S.question = o.question; if (o.fibers) S.fibers = o.fibers.slice(); if (o.n) S.marginN = o.n;
      if (o.P) { const b = bits(o.P); S.P[S.frame] = S.frame === 'margin' ? [...b, ...Array(7 - b.length).fill(false)] : b; }
      if (o.adm) S.adm = bits(o.adm); if (o.belief != null) S.belief = o.belief; if (o.evidence) S.evidence = o.evidence;
      if (o.op) S.op = o.op; if (o.worlds) S.worlds = o.worlds; if (o.A) S.sets[S.worlds] = { A: bits(o.A), P: bits(o.EP), Q: bits(o.EQ) };
      if (o.q1) S.q1 = o.q1; if (o.q2) S.q2 = o.q2; if (o.target) S.target = o.target; if (o.experiment != null) S.experiment = o.experiment;
      setScene(o.scene || S.scene);
    },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** Viewport coordinates for pointer tests: a cell of the row P, a world of the frame, a cell of the inputs A, P, Q. */
    point: {
      P: (x) => (geo.know ? at(geo.know.x0 + (x + 0.5) * geo.know.cs, geo.know.y0 + geo.know.rh / 2) : null),
      world: (x) => (geo.know ? at(geo.know.x0 + (x + 0.5) * geo.know.cs, geo.know.fy) : null),
      input: (key, x) => (geo.order ? at(geo.order.x0 + (x + 0.5) * geo.order.cs, geo.order.yIn + (['A', 'P', 'Q'].indexOf(key) + 0.5) * geo.order.rh) : null)
    }
  };
  /** Cover: the margin chain of six worlds, every layer of K computed. */
  window.TRV_THUMB = () => { S.frame = 'margin'; S.question = 'pos'; S.marginN = 6; S.P.margin = bits('TTTTFFF'); setScene('know'); paint.now(); };
  cards.pick(cards.initial('gettier'));   // a chapter may cite another card: ::: {.viz src="fiber-knowledge" preset="margin"}
  booting = false;
  paint();
})();
