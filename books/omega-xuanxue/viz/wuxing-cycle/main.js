/* WUXING//CYCLE · 五行循环: chapter 3 of OMEGA//XUAN in three scenes that share one rail.
     wheel  the five phases 0 Wood … 4 Water on a pentagon; views: the four steps g_u(x) = x + u (the rail walks the
            cycle of the chosen step, five moves) and the relabelling A_v(x) = v · x (the rail carries every phase to the
            place of v · x together with its generation arrow, which ends on the cycle of step v);
     peel   the ring of Z₆₀ and stripFactorsCost x [2, 3, 5] 60, one power test per unit of the rail; the tests with
            p = 2 are halving (stripTwos);
     sync   the grid of Z_a × Z_b, every cell coloured by where its half period lands; the rail walks t · x for the
            chosen cell and checks (ord/2) · x against ε.
   Every number is enumerated on the page; window.WUXING_DEBUG lets the browser suite read the state. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette, TAU = Math.PI * 2;
  const $ = (id) => document.getElementById(id);
  const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const mod = (a, n) => ((a % n) + n) % n;
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const sb = (n) => String(n).replace(/\d/g, (d) => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const v2 = (n) => { let k = 0; while (n > 0 && n % 2 === 0) { n /= 2; k++; } return k; };

  /* ---------- Z₅: the five phases in the order of generation (the book's reading: 0 Wood … 4 Water) ---------- */
  const N5 = 5, Z5 = [0, 1, 2, 3, 4], STEPS = [1, 2, 3, 4];
  const PH = [['木', 'Wood'], ['火', 'Fire'], ['土', 'Earth'], ['金', 'Metal'], ['水', 'Water']];
  const phase = (x) => L(PH[x][0], PH[x][1]);
  // what the step u says about x and x + u, and the family name of the six relatives
  const REL = { 1: ['我生', '子孙', 'offspring'], 2: ['我克', '妻财', 'wealth'], 3: ['克我', '官鬼', 'officer'], 4: ['生我', '父母', 'parent'] };
  const STEPNAME = { 1: ['相生', 'generation'], 2: ['相克', 'overcoming'], 3: ['反向相克', 'overcoming, backwards'], 4: ['反向相生', 'generation, backwards'] };
  const shift = (u, x) => mod(x + u, N5);
  const orbit = (u, x0) => { const o = [x0]; let y = shift(u, x0); while (y !== x0) { o.push(y); y = shift(u, y); } return o; };
  const ORD = Object.fromEntries(STEPS.map((u) => [u, orbit(u, 0).length]));
  const INV = [0, 1, 3, 2, 4];                                   // v⁻¹ mod 5
  const mul = (v, x) => mod(v * x, N5);
  const conjOf = (v) => Z5.map((x) => mul(v, shift(1, mul(INV[v], x))));     // A_v ∘ g₁ ∘ A_v⁻¹
  const fixedOf = (v) => Z5.filter((x) => mul(v, x) === x);
  const autOrder = (v) => { let k = 1, p = mod(v, N5); while (p !== 1) { p = mod(p * v, N5); k++; } return k; };
  function cyclesOf(v) {
    const seen = new Set(), out = [];
    for (const x of Z5) { if (seen.has(x)) continue; const c = [x]; seen.add(x); let y = mul(v, x); while (y !== x) { c.push(y); seen.add(y); y = mul(v, y); } out.push(c); }
    return out;
  }
  // K₅: its 10 edges, by the length of their step: ±1 (the pentagon of generation) or ±2 (the star of overcoming)
  const K5 = []; for (let a = 0; a < N5; a++) for (let b = a + 1; b < N5; b++) K5.push([a, b, Math.min(b - a, N5 - (b - a))]);
  const tone = (u) => (u === 1 || u === 4 ? P.cyan : P.magenta);
  /** How x reads in terms of the step u: the c with c · u = x. */
  const coef = (u, x) => Z5.find((c) => mul(c, u) === x);

  /* ---------- Z₆₀: stripFactorsCost x [2, 3, 5] 60, test by test (additive notation: x^e is e · x mod 60) ---------- */
  const M60 = 60, PR = [2, 3, 5];
  let LOG = 0; while (2 ** (LOG + 1) <= M60) LOG++;               // Nat.log 2 60 = 5
  const BOUND = PR.length + LOG;
  const ord60 = (x) => M60 / gcd(x, M60);
  /** The run of stripFactorCost over P: tests (p | m: is (m/p) · x zero?) and skips (p ∤ m: no test). n counts the
      tests up to and including the event; after the last event with p = 2 comes the result of halving. */
  function strip(x) {
    const ev = []; let m = M60, cost = 0;
    for (const p of PR) {
      for (;;) {
        if (p > 1 && m > 0 && m % p === 0) {
          const e = m / p, val = mod(e * x, M60), pass = val === 0; cost++;
          ev.push({ kind: 'test', p, m, e, val, pass, next: pass ? e : m, n: cost });
          if (pass) { m = e; continue; }
        } else ev.push({ kind: 'skip', p, m, n: cost });
        break;
      }
      if (p === 2) ev.push({ kind: 'twos', p, m, n: cost });
    }
    return { ev, M: m, cost };
  }
  const STRIP = Array.from({ length: M60 }, (_, x) => strip(x));
  const stripTwos = (x, m) => { while (m > 0 && m % 2 === 0 && mod((m / 2) * x, M60) === 0) m /= 2; return m; };
  const mAfter = (st, k) => { let m = M60; for (const e of st.ev) if (e.kind === 'test' && e.n <= k) m = e.next; return m; };

  /* ---------- products Z_a × Z_b with ε = (a/2, b/2): the half period of every element ---------- */
  const GROUPS = { '4x6': [4, 6], '4x12': [4, 12], '6x10': [6, 10] }, GKEYS = Object.keys(GROUPS);
  const ordIn = (r, n) => n / gcd(r, n);
  function product(key) {
    const [a, b] = GROUPS[key], eps = [a / 2, b / 2], cells = [];
    for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
      const oi = ordIn(i, a), oj = ordIn(j, b), o = lcm(oi, oj), even = o % 2 === 0;
      const h = even ? [mod((o / 2) * i, a), mod((o / 2) * j, b)] : null, hit = even && h[0] === eps[0] && h[1] === eps[1];
      cells.push({ i, j, oi, oj, o, even, h, cls: !even ? 'odd' : hit ? 'sync' : 'fail' });
    }
    const count = (c) => cells.filter((x) => x.cls === c).length;
    return { key, a, b, eps, cells, size: a * b, odd: count('odd'), sync: count('sync'), fail: count('fail'), B: count('odd') + count('sync') };
  }
  const PROD = Object.fromEntries(GKEYS.map((k) => [k, product(k)]));

  /* ---------- state ---------- */
  const S = { scene: 'wheel', mode: 'cycle', u: 1, start: 0, v: 2, x: 12, group: '4x6', cell: [2, 1] };
  const cellOf = () => PROD[S.group].cells.find((c) => c.i === S.cell[0] && c.j === S.cell[1]);
  let geo = {};

  /* ---------- drawing helpers ---------- */
  // the body face of the page (the theme switches it to a Latin stack on English pages)
  const bodyFace = () => getComputedStyle(document.documentElement).getPropertyValue('--font-body').trim() || TRV.fonts.body;
  const face = (f) => (f === 'body' ? bodyFace() : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.back) {
      const w = ctx.measureText(str).width, h = (o.size || 11) + 6, x0 = o.align === 'left' ? x - 3 : o.align === 'right' ? x - w - 3 : x - w / 2 - 3;
      ctx.fillStyle = TRV.alpha(P.stage, 0.82); ctx.fillRect(x0, y - h / 2, w + 6, h);
    }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** The largest size ≤ `size` at which str fits in `width` pixels. */
  function fitSize(ctx, str, width, size, f, weight) {
    ctx.font = `${weight ? weight + ' ' : ''}${size}px ${face(f)}`;
    const w = ctx.measureText(str).width; return w <= width ? size : Math.max(7, Math.floor(size * width / w));
  }
  function ring(ctx, p, r, color, width, alpha, dash) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = color; ctx.lineWidth = width || 2; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  function dotAt(ctx, p, color, r, alpha, glow) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = color;
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  function seg(ctx, a, b, color, width, alpha, dash) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = color; ctx.lineWidth = width || 1; ctx.setLineDash(dash || []);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }
  /** A quadratic curve from a to b bending left of its direction by `bend` pixels: { a, b, c, at(s) }. */
  function bez(a, b, bend) {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, c = [(a[0] + b[0]) / 2 - dy / len * bend, (a[1] + b[1]) / 2 + dx / len * bend];
    return { a, b, c, at: (s) => [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]] };
  }
  /** Part [0, upto] of a curve, trimmed by `trimA`, `trimB` pixels at its ends, with an arrow head at the end. */
  function strokeCurve(ctx, cv, color, o) {
    o = o || {};
    const upto = o.upto == null ? 1 : o.upto; if (upto <= 0.001) return;
    const len = Math.hypot(cv.b[0] - cv.a[0], cv.b[1] - cv.a[1]) || 1, s0 = (o.trimA || 0) / len, s1 = Math.max(s0, Math.min(upto, 1 - (o.trimB || 0) / len));
    if (s1 <= s0) return;
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = o.width || 1.8;
    ctx.setLineDash(o.dash || []); ctx.lineCap = 'round'; if (o.glow) { ctx.shadowColor = color; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); const N = 24;
    for (let i = 0; i <= N; i++) { const p = cv.at(s0 + (s1 - s0) * i / N); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
    ctx.stroke(); ctx.setLineDash([]); ctx.shadowBlur = 0;
    if (o.head) {
      const p = cv.at(s1), q = cv.at(Math.max(s0, s1 - 0.04)), hx = p[0] - q[0], hy = p[1] - q[1], hl = Math.hypot(hx, hy) || 1, ux = hx / hl, uy = hy / hl, h = o.head;
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - ux * h - uy * h * 0.45, p[1] - uy * h + ux * h * 0.45); ctx.lineTo(p[0] - ux * h + uy * h * 0.45, p[1] - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  /** A phase: a disc with its name inside. */
  function node(ctx, p, r, x, o) {
    o = o || {};
    ctx.fillStyle = TRV.alpha(P.stage, 0.94); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, TAU); ctx.fill();
    ring(ctx, p, r, o.ring || P.panelEdge, o.width || 2, o.alpha == null ? 1 : o.alpha);
    const nm = phase(x), size = fitSize(ctx, nm, r * 1.62, clamp(r * (TRV.lang() === 'en' ? 0.52 : 0.78), 9, 20), 'body', 600);
    text(ctx, nm, p[0], p[1] + 0.5, P.ink, { size, face: 'body', weight: 600, alpha: o.alpha });
  }

  /* ---------- the stage box below the HUD and the scene buttons, above the legend ---------- */
  const stageBox = () => {
    const stEl = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - stEl.top : 0);
    TRV.hudFit();
    const W = stEl.width, H = stEl.height;
    if (TRV.thumbMode) return { x: W * 0.05, y: H * 0.05, w: W * 0.9, h: H * 0.9, W, H };
    const top = Math.max(40, below($('hudBig').parentElement), below($('sceneChips'))) + 6, bottom = Math.max(18, $('legend').offsetHeight + 16);
    return { x: 12, y: top, w: W - 24, h: Math.max(80, H - top - bottom), W, H };
  };
  const blank = () => kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0], minHeight: 80 }).ctx;

  /* scene: the wheel */
  /** The pentagon fitted to the box: discs of radius r ≈ 0.17 R, labels `labelW` pixels wide outside them. */
  function wheelGeo(bx, labelW) {
    const gap = TRV.thumbMode ? 4 : 20, k = 1.17;
    const R = Math.max(34, Math.min((bx.h - 2 * gap) / (1.809 * k), (bx.w / 2 - labelW - 16) / (0.951 * k)));
    const cx = bx.x + bx.w / 2, cy = bx.y + (bx.h - (1.809 * k * R + 2 * gap)) / 2 + gap + k * R;
    const ang = (x) => -Math.PI / 2 + (x * TAU) / N5, at = (x, rr) => [cx + (rr || R) * Math.cos(ang(x)), cy + (rr || R) * Math.sin(ang(x))];
    return { R, cx, cy, at, ang, r: clamp(R * 0.17, 13, 30) };
  }
  /** A label just outside the disc of phase place x, aligned away from the wheel. */
  function rimLabel(ctx, W, x, str, color, o) {
    const p = W.at(x, W.R + W.r + 12), c = Math.cos(W.ang(x));
    text(ctx, str, p[0], p[1], color, { ...o, align: c > 0.3 ? 'left' : c < -0.3 ? 'right' : 'center' });
  }
  function drawCycle(bx, t) {
    const ctx = blank(), W = wheelGeo(bx, TRV.thumbMode ? 0 : 12), { at, r } = W, u = S.u, orb = orbit(u, S.start), n = orb.length;
    const k = Math.min(n, Math.floor(t + 1e-9)), frac = t - k;
    geo.wheel = Z5.map((x) => ({ x, p: at(x), r }));
    // K₅: the pentagon of ±1 and the star of ±2, faint
    for (const [a, b, d] of K5) seg(ctx, at(a), at(b), d === 1 ? P.cyan : P.magenta, 1.2, TRV.thumbMode ? 0.3 : 0.2);
    // the cycle of g_u: the edges walked so far bright, the rest faint; the edge being walked grows
    const dash = u > 2 ? [7, 5] : null, thick = TRV.thumbMode ? 3.4 : 2.6;
    for (const x of Z5) {
      const i = orb.indexOf(x), cv = bez(at(x), at(shift(u, x)), 0), done = i < k;
      strokeCurve(ctx, cv, tone(u), { trimA: r + 3, trimB: r + 4, head: done ? 9 : 7, width: done ? thick : 1.4, alpha: done ? 0.95 : 0.38, dash, glow: done ? 6 : 0 });
      if (i === k && k < n && frac > 0) strokeCurve(ctx, cv, tone(u), { trimA: r + 3, trimB: r + 4, upto: frac, width: thick, alpha: 0.95, dash, glow: 6 });
    }
    // the phases: those reached so far ringed in the colour of the step
    for (const x of Z5) {
      const i = orb.indexOf(x), reached = i <= k;
      node(ctx, at(x), r, x, { ring: reached ? tone(u) : P.panelEdge, width: reached ? 2.4 : 1.6 });
      if (!TRV.thumbMode) rimLabel(ctx, W, x, String(x), x === S.start ? P.ink : P.dim, { size: 12, weight: x === S.start ? 600 : 400 });
    }
    // the current phase: an amber ring travelling along the edge
    const a = at(orb[k % n]), b = at(orb[(k + 1) % n]), e = k >= n ? 0 : ease(frac), tok = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
    ring(ctx, tok, r + 5, P.amber, 2.6, 1); dotAt(ctx, tok, P.amber, 0.1, 1, 12);
    geo.token = tok;
  }
  function drawConj(bx, t) {
    const ctx = blank(), v = S.v, e = ease(t), fx = fixedOf(v), names = Z5.map((y) => `${y} ${phase(y)}`);
    ctx.font = `11px ${face('body')}`;
    const W = wheelGeo(bx, Math.max(...names.map((nm) => ctx.measureText(nm).width))), { at, r } = W;
    geo.wheel = Z5.map((x) => ({ x, p: at(x), r }));
    // the places: residue and phase name outside the ring; the cycle of step v, dashed
    for (const y of Z5) {
      rimLabel(ctx, W, y, names[y], P.dim, { size: 11, face: 'body' });
      strokeCurve(ctx, bez(at(y), at(shift(v, y)), 0), tone(v), { trimA: r + 3, trimB: r + 4, head: 7, width: 1.5, alpha: 0.5, dash: [5, 5] });
    }
    // every phase x travels to the place of v · x (paths bend so that swapping phases pass each other)
    const path = Z5.map((x) => bez(at(x), at(mul(v, x)), Math.hypot(at(mul(v, x))[0] - at(x)[0], at(mul(v, x))[1] - at(x)[1]) * 0.16));
    for (const x of Z5) if (mul(v, x) !== x) strokeCurve(ctx, path[x], P.ink, { width: 1, alpha: 0.28, dash: [2, 4], trimA: r, trimB: r });
    const pos = Z5.map((x) => path[x].at(e));
    // the generation arrows x → x + 1 travel with their ends
    for (const x of Z5) strokeCurve(ctx, bez(pos[x], pos[shift(1, x)], 0), P.cyan, { trimA: r + 3, trimB: r + 4, head: 9, width: 2.4, alpha: 0.95, glow: 5 });
    for (const x of Z5) {
      node(ctx, pos[x], r, x, { ring: fx.includes(x) ? P.violet : P.cyan, width: fx.includes(x) ? 3 : 2 });
      if (fx.includes(x)) ring(ctx, pos[x], r + 5, P.violet, 1.4, 0.8, [3, 3]);
    }
    geo.conj = pos;
  }

  /* scene: stripping in Z₆₀ */
  function peelGeo(bx) {
    const side = bx.w >= bx.h * 1.2 && bx.w >= 440;
    let ring0, lad;
    if (side) {
      const rw = Math.min(bx.h, bx.w * 0.46);
      ring0 = { cx: bx.x + rw / 2, cy: bx.y + bx.h / 2, R: rw / 2 - 24 };
      lad = { x: bx.x + rw + 10, y: bx.y + 2, w: bx.w - rw - 10, h: bx.h - 4 };
    } else {
      const rh = Math.min(bx.w, bx.h * 0.52);
      ring0 = { cx: bx.x + bx.w / 2, cy: bx.y + rh / 2, R: rh / 2 - 20 };
      lad = { x: bx.x, y: bx.y + rh + 2, w: bx.w, h: bx.h - rh - 2 };
    }
    ring0.R = Math.max(28, ring0.R);
    return { side, ring: ring0, lad };
  }
  function drawPeel(bx, t) {
    const ctx = blank(), G = peelGeo(bx), { cx, cy, R } = G.ring, x = S.x, st = STRIP[x], k = Math.min(st.cost, Math.floor(t + 1e-9)), o = ord60(x);
    const ang = (y) => -Math.PI / 2 + (y * TAU) / M60, at = (y, rr) => [cx + (rr || R) * Math.cos(ang(y)), cy + (rr || R) * Math.sin(ang(y))];
    ctx.globalAlpha = 0.35; ctx.strokeStyle = P.panelEdge; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1;
    const mult = new Set(Array.from({ length: o }, (_, c) => mod(c * x, M60))), dr = clamp(R * 0.028, 1.6, 3.2);
    // ⟨x⟩: the multiples of x, joined in the order 0, x, 2x, …
    if (o >= 2) {
      ctx.globalAlpha = 0.55; ctx.strokeStyle = P.cyan; ctx.lineWidth = 1.4; ctx.beginPath();
      for (let c = 0; c <= o; c++) { const p = at(mod(c * x, M60)); if (c) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    geo.ring = [];
    for (let y = 0; y < M60; y++) {
      const p = at(y), on = mult.has(y);
      dotAt(ctx, p, on ? P.cyan : P.dim, on ? dr * 1.5 : dr * 0.8, on ? 1 : 0.6);
      geo.ring.push({ x: y, p, r: Math.max(4, (R * TAU) / M60 / 2) });
    }
    for (const y of [0, 15, 30, 45]) { const p = at(y, R + 23); text(ctx, String(y), p[0], p[1], P.dim, { size: 10 }); }
    ring(ctx, at(x), dr * 1.5 + 4, P.amber, 2.2);
    // the current test: (m/p) · x on the ring
    const cur = st.ev.find((ev) => ev.kind === 'test' && ev.n === k);
    if (cur) {
      const p = at(cur.val), col = cur.pass ? P.cyan : P.magenta;
      ring(ctx, p, dr * 1.5 + 8, P.amber, 2, 1); dotAt(ctx, p, col, dr * 1.8, 1, 8);
    }
    const mNow = mAfter(st, k);
    text(ctx, `m = ${mNow}`, cx, cy - 8, k === st.cost ? P.sigma : P.ink, { size: clamp(R * 0.17, 12, 22), weight: 600 });
    text(ctx, L(`⟨${x}⟩ 有 ${o} 个元素`, `⟨${x}⟩ has ${o} element${o === 1 ? '' : 's'}`), cx, cy + clamp(R * 0.14, 11, 18), P.dim, { size: clamp(R * 0.09, 10, 12), face: 'body' });
    drawLadder(ctx, G.lad, st, x, k);
  }
  /** The run of the algorithm as a table: one row per test or skip, then halving, then the result. */
  function drawLadder(ctx, B, st, x, k) {
    const shown = st.ev.filter((ev) => ev.n <= k), done = k === st.cost;
    const rows = st.ev.length + 2, lh = clamp(B.h / rows, 14, 25), fs = clamp(lh * 0.52, 10, 13), x0 = B.x + 4, w = B.w - 8;
    const cols = [x0, x0 + w * 0.14, x0 + w * 0.34, x0 + w];
    let y = B.y + lh * 0.55;
    text(ctx, 'p', cols[0], y, P.dim, { size: fs - 1, align: 'left' }); text(ctx, 'm', cols[1], y, P.dim, { size: fs - 1, align: 'left' });
    text(ctx, L('(m/p) · x mod 60', '(m/p) · x mod 60'), cols[2], y, P.dim, { size: fs - 1, align: 'left' });
    text(ctx, L('结果', 'result'), cols[3], y, P.dim, { size: fs - 1, align: 'right', face: 'body' });
    seg(ctx, [x0, y + lh * 0.45], [x0 + w, y + lh * 0.45], P.panelEdge, 1, 0.6);
    let lastP = null;
    for (const ev of shown) {
      y += lh;
      const latest = ev.kind === 'test' && ev.n === k;
      if (latest) { ctx.globalAlpha = 0.13; ctx.fillStyle = P.amber; ctx.fillRect(x0 - 3, y - lh / 2, w + 6, lh); ctx.globalAlpha = 1; }
      if (ev.p !== lastP && ev.kind !== 'twos') text(ctx, String(ev.p), cols[0], y, P.sigma, { size: fs, weight: 600, align: 'left' });
      lastP = ev.p;
      if (ev.kind === 'test') {
        text(ctx, String(ev.m), cols[1], y, P.ink, { size: fs, align: 'left' });
        text(ctx, `${ev.e} · ${x} ≡ ${ev.val}`, cols[2], y, latest ? P.amber : P.ink, { size: fs, align: 'left' });
        text(ctx, ev.pass ? `✓ m → ${ev.e}` : L('✗ 换下一个 p', '✗ next p'), cols[3], y, ev.pass ? P.cyan : P.magenta, { size: fs, align: 'right', face: ev.pass ? 'data' : 'body' });
      } else if (ev.kind === 'skip') {
        text(ctx, String(ev.m), cols[1], y, P.dim, { size: fs, align: 'left' });
        text(ctx, L(`${ev.p} 不整除 ${ev.m}`, `${ev.p} does not divide ${ev.m}`), cols[2], y, P.dim, { size: fs, align: 'left', face: 'body' });
        text(ctx, L('不测', 'no test'), cols[3], y, P.dim, { size: fs, align: 'right', face: 'body' });
      } else {
        const M2 = ev.m, oo = ord60(x);
        text(ctx, L(`折半 stripTwos 停在 M₂ = ${M2}，M₂ / ord = ${M2 / oo}（奇数）`, `halving, stripTwos, stops at M₂ = ${M2}; M₂ / ord = ${M2 / oo} (odd)`), cols[1], y, P.violet, { size: fs - 0.5, align: 'left', face: 'body' });
        seg(ctx, [x0, y + lh * 0.5], [x0 + w, y + lh * 0.5], P.panelEdge, 1, 0.45, [2, 3]);
      }
    }
    if (done) {
      y += lh;
      text(ctx, L(`M = ${st.M} = ord(x) · ${st.cost} 次测试 ≤ ${BOUND}`, `M = ${st.M} = ord(x) · ${st.cost} test${st.cost === 1 ? '' : 's'} ≤ ${BOUND}`), x0, y, P.sigma, { size: fs + 1, weight: 600, align: 'left', face: 'body' });
    }
  }

  /* scene: the grid of a product */
  function drawSync(bx, t) {
    const ctx = blank(), pr = PROD[S.group], { a, b, eps } = pr, c = cellOf(), o = c.o, k = Math.min(o, Math.floor(t + 1e-9));
    const cs = clamp(Math.min((bx.w - 46) / b, (bx.h - 34) / a), 10, 58), gw = cs * b, gh = cs * a;
    const x0 = bx.x + (bx.w - gw) / 2 + 14, y0 = bx.y + (bx.h - gh) / 2 + 12;
    const at = (i, j) => [x0 + (j + 0.5) * cs, y0 + (i + 0.5) * cs];
    for (let j = 0; j < b; j++) text(ctx, String(j), ...at(-0.62, j).map((v, q) => (q ? y0 - 9 : v)), P.dim, { size: clamp(cs * 0.3, 9, 11) });
    for (let i = 0; i < a; i++) text(ctx, String(i), x0 - 10, at(i, 0)[1], P.dim, { size: clamp(cs * 0.3, 9, 11) });
    const fill = { sync: [P.cyan, 0.34], odd: [P.blue, 0.34], fail: [P.magenta, 0.11] };
    geo.cells = [];
    for (const q of pr.cells) {
      const [f, al] = fill[q.cls], px = x0 + q.j * cs, py = y0 + q.i * cs;
      ctx.globalAlpha = al; ctx.fillStyle = f; ctx.fillRect(px + 1, py + 1, cs - 2, cs - 2); ctx.globalAlpha = 1;
      if (cs >= 15) text(ctx, String(q.o), px + cs / 2, py + cs / 2 + (cs >= 30 ? 3 : 0), q.cls === 'fail' ? P.dim : P.ink, { size: clamp(cs * 0.3, 8, 14), alpha: q.cls === 'fail' ? 0.75 : 0.95 });
      geo.cells.push({ i: q.i, j: q.j, p: [px + cs / 2, py + cs / 2], r: cs / 2 });
    }
    // ε, and the chosen x
    ctx.strokeStyle = P.orange; ctx.lineWidth = 2.4; ctx.strokeRect(x0 + eps[1] * cs + 2, y0 + eps[0] * cs + 2, cs - 4, cs - 4);
    if (cs >= 22) text(ctx, 'ε', x0 + eps[1] * cs + 7, y0 + (eps[0] + 1) * cs - 9, P.orange, { size: 11, align: 'left' });
    ctx.strokeStyle = P.ink; ctx.lineWidth = 1.6; ctx.strokeRect(x0 + c.j * cs - 1, y0 + c.i * cs - 1, cs + 2, cs + 2);
    // the walk t · x: the step number in the corner of each cell reached
    for (let s = 0; s <= k && s < o; s++) {
      const i = mod(s * c.i, a), j = mod(s * c.j, b);
      if (cs >= 22) text(ctx, String(s), x0 + (j + 1) * cs - 4, y0 + i * cs + 8, P.ink, { size: clamp(cs * 0.2, 8, 10), align: 'right', alpha: 0.9 });
      else dotAt(ctx, [x0 + (j + 0.82) * cs, y0 + (i + 0.2) * cs], P.ink, 1.4, 0.9);
    }
    if (c.even && t >= o / 2 - 1e-9) {
      const hp = at(c.h[0], c.h[1]);
      ring(ctx, hp, cs * 0.38, c.cls === 'sync' ? P.cyan : P.magenta, 3, 1);
      if (cs >= 22) text(ctx, 'ord/2', hp[0], hp[1] + cs * 0.62, c.cls === 'sync' ? P.cyan : P.magenta, { size: 10, back: true });
    }
    const cur = at(mod(k * c.i, a), mod(k * c.j, b));
    ring(ctx, cur, cs * 0.3, P.amber, 2.4, 1); dotAt(ctx, cur, P.amber, 0.1, 1, 10);
    geo.grid = { x0, y0, cs, a, b };
  }

  function drawStage() {
    geo = {};
    const bx = stageBox(), t = clock.t;
    if (S.scene === 'wheel') return S.mode === 'conj' ? drawConj(bx, t) : drawCycle(bx, t);
    if (S.scene === 'peel') return drawPeel(bx, t);
    return drawSync(bx, t);
  }

  /* ---------- the strip ---------- */
  function bars(g, vals, cur, color, labels) {
    vals.forEach((v, i) => {
      const x0 = g.X(i - 0.34), x1 = g.X(i + 0.34), y0 = g.Y(0), y1 = g.Y(v), on = i === cur;
      g.ctx.globalAlpha = on ? 1 : 0.55; g.ctx.fillStyle = on ? P.amber : color; g.ctx.fillRect(x0, y1, x1 - x0, y0 - y1);
      g.ctx.globalAlpha = 1; text(g.ctx, String(v), (x0 + x1) / 2, y1 - 8, on ? P.amber : P.ink, { size: 10 });
      if (labels) text(g.ctx, labels[i], (x0 + x1) / 2, y0 + 10, P.dim, { size: 10, face: 'body' });
    });
  }
  function drawStrip() {
    const cv = $('plot'); let title = '', meta = '';
    if (S.scene === 'wheel' && S.mode === 'cycle') {
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 6.6], pad: [10, 10, 16, 18] });
      bars(g, STEPS.map((u) => ORD[u]), S.u - 1, P.cyan, STEPS.map((u) => `+${u} ${L(REL[u][0], '')}`.trim()));
      title = L('每个步长 u 走几步回到起点：都是 5', 'Moves until each step u returns: 5 for every u'); meta = STEPS.map((u) => ORD[u]).join(' · ');
    } else if (S.scene === 'wheel') {
      const g = kit.plot(cv, { x: [-0.6, 3.6], y: [0, 6.6], pad: [10, 10, 16, 18] }), fx = STEPS.map((v) => fixedOf(v).length);
      bars(g, fx, S.v - 1, P.violet, STEPS.map((v) => `A${sb(v)}`));
      title = L('每个倍数 v 固定几相：恒等固定 5 相，其余只固定 0', 'Phases fixed by each multiplier v: the identity fixes all 5, the others only 0'); meta = fx.join(' · ');
    } else if (S.scene === 'peel') {
      const g = kit.plot(cv, { x: [-1, M60], y: [0, BOUND + 1.2], pad: [24, 10, 10, 18] });
      g.axes({ yTicks: [0, 2, 4, 6, 8], xTicks: [0, 12, 24, 36, 48] });
      g.ctx.globalAlpha = 0.8; g.ctx.strokeStyle = P.warn; g.ctx.setLineDash([4, 4]); g.ctx.lineWidth = 1.2;
      g.ctx.beginPath(); g.ctx.moveTo(g.X(-1), g.Y(BOUND)); g.ctx.lineTo(g.X(M60), g.Y(BOUND)); g.ctx.stroke(); g.ctx.setLineDash([]); g.ctx.globalAlpha = 1;
      text(g.ctx, L(`上界 ${BOUND}`, `bound ${BOUND}`), g.X(M60) - 4, g.Y(BOUND) - 8, P.warn, { size: 10, align: 'right', face: 'body' });
      STRIP.forEach((st, y) => g.dot(y, st.cost, y === S.x ? P.amber : P.cyan, y === S.x ? 4.5 : 2.6));
      geo.strip = { X: g.X, y0: g.Y(BOUND + 1.2), y1: g.Y(0) };
      const mx = Math.max(...STRIP.map((st) => st.cost));
      title = L(`Z₆₀ 的 60 个元素各测几次：都不超过 3 + ${LOG} = ${BOUND}`, `Tests for each of the 60 elements of Z₆₀: none above 3 + ${LOG} = ${BOUND}`); meta = L(`最多 ${mx} 次`, `at most ${mx}`);
    } else {
      const top = Math.max(...GKEYS.map((k) => PROD[k].size)) * 1.18, g = kit.plot(cv, { x: [-0.6, 2.6], y: [0, top], pad: [10, 10, 16, 18] });
      GKEYS.forEach((key, gi) => {
        const pr = PROD[key], on = key === S.group;
        for (const [dx, v, col] of [[-0.17, pr.B * 2, on ? P.amber : P.cyan], [0.17, pr.size, P.dim]]) {
          const x0 = g.X(gi + dx - 0.14), x1 = g.X(gi + dx + 0.14), y0 = g.Y(0), y1 = g.Y(v);
          g.ctx.globalAlpha = on ? 1 : 0.6; g.ctx.fillStyle = col; g.ctx.fillRect(x0, y1, x1 - x0, y0 - y1); g.ctx.globalAlpha = 1;
          text(g.ctx, String(v), (x0 + x1) / 2, y1 - 8, on && dx < 0 ? P.amber : P.ink, { size: 10 });
        }
        text(g.ctx, `Z${sb(pr.a)}×Z${sb(pr.b)}`, g.X(gi), g.Y(0) + 10, P.dim, { size: 10 });
      });
      title = L('|B| · 2（左）与 |G|（右）：三组都满足 ≤', '|B| · 2 (left) and |G| (right): ≤ in all three'); meta = GKEYS.map((k) => `${PROD[k].B * 2} ≤ ${PROD[k].size}`).join(' · ');
    }
    $('stripTitle').textContent = title; $('stripMeta').textContent = meta;
  }

  /* ---------- HUD, readouts, legend ---------- */
  const legendOf = () => {
    if (S.scene === 'wheel' && S.mode === 'cycle') return [['cy', '相生的边（±1，外五边形）', 'generation edges (±1, outer pentagon)'], ['mg', '相克的边（±2，内五角星）', 'overcoming edges (±2, inner star)'], ['dm', '虚线：反向（+3、+4）', 'dashed: backwards (+3, +4)'], ['am', '当前所在的一相', 'the current phase']];
    if (S.scene === 'wheel') return [['cy', '相生箭头 x → x + 1，随重标号移动', 'generation arrows x → x + 1, moved by the relabelling'], [S.v === 1 || S.v === 4 ? 'cy' : 'mg', `虚线：步长 ${S.v} 的圈`, `dashed: the cycle of step ${S.v}`], ['vi', '不动点', 'fixed points']];
    if (S.scene === 'peel') return [['cy', '⟨x⟩：x 的倍数 · 测试通过', '⟨x⟩: the multiples of x · a test passes'], ['mg', '测试失败', 'a test fails'], ['am', '选中的 x · 当前的测试', 'the chosen x · the current test']];
    return [['cy', '半周期落在 ε', 'half period lands on ε'], ['bl', '阶为奇数', 'odd order'], ['mg', '半周期不是 ε', 'half period is not ε'], ['or', 'ε', 'ε'], ['am', '当前的 t · x', 'the current t · x']];
  };
  const modeKey = () => (S.scene === 'wheel' ? S.mode : S.scene);
  function rows(list) { for (const [id, zh, en] of list) $(id).innerHTML = L(zh, en); }
  const ok = (b) => `<span class="nummark">${b ? '✓' : '✗'}</span>`;
  const relSentence = (u, x) => {
    const y = shift(u, x), [zh, en] = { 1: [`${PH[x][0]}生${PH[y][0]}`, `${PH[x][1]} generates ${PH[y][1]}`], 2: [`${PH[x][0]}克${PH[y][0]}`, `${PH[x][1]} overcomes ${PH[y][1]}`], 3: [`${PH[y][0]}克${PH[x][0]}`, `${PH[y][1]} overcomes ${PH[x][1]}`], 4: [`${PH[y][0]}生${PH[x][0]}`, `${PH[y][1]} generates ${PH[x][1]}`] }[u];
    return L(`${zh} · ${REL[u][0]}（${REL[u][1]}）`, `${en} · ${REL[u][2]}`);
  };
  function drawText() {
    const t = clock.t; let big = '', sub = '', note = '', pill1 = '', pill2 = '', prose = false;
    if (S.scene === 'wheel' && S.mode === 'cycle') {
      const u = S.u, orb = orbit(u, S.start), n = orb.length, k = Math.min(n, Math.floor(t + 1e-9));
      big = L(`${STEPNAME[u][0]} g${sb(u)}：${orb.concat(orb[0]).map((x) => PH[x][0]).join(' → ')}`, `${STEPNAME[u][1]} g${sb(u)}: ${orb.concat(orb[0]).map((x) => PH[x][1]).join(' → ')}`);
      sub = k < n ? L(`走了 ${k} 步，到${phase(orb[k])}`, `${k} move${k === 1 ? '' : 's'}, at ${phase(orb[k])}`) : L(`${n} 步回到${phase(S.start)}：g${sb(u)} 的阶是 ${n}`, `back at ${phase(S.start)} after ${n} moves: g${sb(u)} has order ${n}`);
      rows([['roAside', 'Z₅', 'Z₅'], ['roKeyT', `g${sb(u)} 的阶`, `Order of g${sb(u)}`], ['roAT', '轨道', 'Orbit'], ['roBT', '一步的关系（本书诠释）', 'One step, as a relation (this book\'s reading)'], ['roCT', 'K₅ 的 10 条边', 'The 10 edges of K₅'], ['roDT', '四个步长的阶', 'Orders of the four steps'], ['roET', `每一相都是 ${u} 的倍数`, `Every phase is a multiple of ${u}`]]);
      $('roKey').textContent = String(ORD[u]); $('roKeySub').innerHTML = ` = |Z₅| ${ok(ORD[u] === 5)}`;
      $('roA').textContent = orb.concat(orb[0]).join(' → ');
      $('roB').textContent = relSentence(u, S.start);
      const e1 = K5.filter((q) => q[2] === 1).length, e2 = K5.filter((q) => q[2] === 2).length;
      $('roC').innerHTML = L(`${e1} 条 ±1 + ${e2} 条 ±2 = ${K5.length}`, `${e1} of ±1 + ${e2} of ±2 = ${K5.length}`) + ` ${ok(e1 + e2 === 10 && e1 === 5)}`;
      $('roD').textContent = STEPS.map((w) => ORD[w]).join(' · ');
      $('roE').textContent = Z5.map((x) => `${x} = ${coef(u, x)}·${u}`).join(', ');
      note = L('任意两相之间不是相生就是相克：步长 ±1 的 5 条边是外五边形，±2 的 5 条是内五角星。5 是素数，所以四个非零步长都一笔走遍五相。点一相，从它出发。', 'Any two phases are related by generation or by overcoming: the 5 edges of step ±1 form the outer pentagon, the 5 of step ±2 the inner star. 5 is prime, so each of the four nonzero steps visits all five phases in one stroke. Click a phase to start from it.');
      pill1 = 'Z₅'; pill2 = `ord = ${ORD[u]}`;
    } else if (S.scene === 'wheel') {
      const v = S.v, cj = conjOf(v), gv = Z5.map((x) => shift(v, x)), fx = fixedOf(v), same = cj.every((y, x) => y === gv[x]);
      big = L(`倍乘 A${sb(v)}(x) = ${v}x：g₁ 重标号为 g${sb(v)}`, `Multiply by ${v}: A${sb(v)} relabels g₁ as g${sb(v)}`);
      sub = t < 1 - 1e-9 ? L(`每一相 x 移向 ${v}x 的位置，相生箭头跟着走`, `each phase x moves to the place of ${v}x, carrying its generation arrow`) : L(`箭头 ${v}x → ${v}x + ${v}：正是步长 ${v} 的圈`, `arrows ${v}x → ${v}x + ${v}: exactly the cycle of step ${v}`);
      rows([['roAside', 'Aut(Z₅)', 'Aut(Z₅)'], ['roKeyT', `A${sb(v)} g₁ A${sb(v)}⁻¹ = g${sb(v)}，逐相核对`, `A${sb(v)} g₁ A${sb(v)}⁻¹ = g${sb(v)}, phase by phase`], ['roAT', `A${sb(v)} 把 (0, 1, 2, 3, 4) 变成`, `A${sb(v)} sends (0, 1, 2, 3, 4) to`], ['roBT', '轮换分解', 'Cycles'], ['roCT', `A${sb(v)} 的阶`, `Order of A${sb(v)}`], ['roDT', '不动点', 'Fixed points'], ['roET', '四个 v：共轭核对 · 不动点个数', 'All four v: conjugation · fixed points']]);
      $('roKey').textContent = `${cj.filter((y, x) => y === gv[x]).length}/5`; $('roKeySub').innerHTML = ` ${ok(same)}`;
      $('roA').textContent = `(${Z5.map((x) => mul(v, x)).join(', ')})`;
      $('roB').textContent = cyclesOf(v).map((c) => `(${c.join(' ')})`).join('');
      $('roC').textContent = String(autOrder(v));
      $('roD').textContent = `{${fx.join(', ')}}`;
      $('roE').innerHTML = STEPS.map((w) => `A${sb(w)} ${conjOf(w).every((y, x) => y === shift(w, x)) ? '✓' : '✗'} · ${fixedOf(w).length}`).join('&nbsp;&nbsp; ');
      note = v === 1 ? L('A₁ 是恒等：五相都不动，g₁ 还是 g₁。', 'A₁ is the identity: all five phases stay and g₁ stays g₁.')
        : L(`A${sb(v)} 不是恒等：除 0（木）外的四相都在动。5 是素数，不等于恒等的自同构除单位元外没有不动点。`, `A${sb(v)} is not the identity: the four phases other than 0 (Wood) all move. 5 is prime, and an automorphism other than the identity fixes nothing but the identity.`);
      pill1 = 'Aut(Z₅) ≅ Z₄'; pill2 = L(`A${sb(v)} 不动点 ${fx.length}`, `A${sb(v)} fixes ${fx.length}`);
    } else if (S.scene === 'peel') {
      const x = S.x, st = STRIP[x], k = Math.min(st.cost, Math.floor(t + 1e-9)), o = ord60(x), mNow = mAfter(st, k), cur = st.ev.find((ev) => ev.kind === 'test' && ev.n === k);
      const M2 = stripTwos(x, M60), chain = [M60].concat(st.ev.filter((ev) => ev.kind === 'test' && ev.pass).map((ev) => ev.e));
      big = L(`Z₆₀ · x = ${x} · ${k} 次测试后 m = ${mNow}`, `Z₆₀ · x = ${x} · after ${k} test${k === 1 ? '' : 's'}, m = ${mNow}`);
      sub = k === st.cost ? L(`完成：M = ${st.M} 就是 x 的阶，${st.cost} 次测试 ≤ ${BOUND}`, `done: M = ${st.M} is the order of x, ${st.cost} test${st.cost === 1 ? '' : 's'} ≤ ${BOUND}`)
        : k === 0 ? L('已知 60 · x = 0；沿 P = [2, 3, 5] 依次测 (m/p) · x 是否为 0', 'We know 60 · x = 0; along P = [2, 3, 5], test whether (m/p) · x is 0')
          : L(`p = ${cur.p}：${cur.e} · ${x} ≡ ${cur.val}${cur.pass ? `，通过，m → ${cur.e}` : '，不为 0，换下一个 p'}`, `p = ${cur.p}: ${cur.e} · ${x} ≡ ${cur.val}${cur.pass ? `, passes, m → ${cur.e}` : ', not 0, next p'}`);
      rows([['roAside', 'P = [2, 3, 5]', 'P = [2, 3, 5]'], ['roKeyT', 'stripFactors x P 60 = orderOf x', 'stripFactors x P 60 = orderOf x'], ['roAT', '测试次数 ≤ |P| + ⌊log₂ 60⌋', 'Tests ≤ |P| + ⌊log₂ 60⌋'], ['roBT', 'm 的变化', 'How m shrinks'], ['roCT', '⟨x⟩ 的元素个数 60 / gcd(x, 60)', 'Elements of ⟨x⟩: 60 / gcd(x, 60)'], ['roDT', 'stripTwos x 60 = M₂ · M₂ / ord', 'stripTwos x 60 = M₂ · M₂ / ord'], ['roET', o % 2 === 0 ? '阶为偶数：(M₂/2) · x 与 (ord/2) · x' : '阶为奇数：M₂ 也是奇数', o % 2 === 0 ? 'Even order: (M₂/2) · x and (ord/2) · x' : 'Odd order: M₂ is odd too']]);
      $('roKey').textContent = String(st.M); $('roKeySub').innerHTML = ` = ${o} ${ok(st.M === o)}`;
      $('roA').innerHTML = `${st.cost} ≤ ${PR.length} + ${LOG} = ${BOUND} ${ok(st.cost <= BOUND)}`;
      $('roB').textContent = chain.join(' → ');
      $('roC').textContent = String(o);
      $('roD').innerHTML = `${M2} · ${M2}/${o} = ${M2 / o} ${ok((M2 / o) % 2 === 1)}`;
      $('roE').innerHTML = o % 2 === 0 ? `${M2 / 2} · ${x} ≡ ${mod((M2 / 2) * x, M60)} = ${o / 2} · ${x} ≡ ${mod((o / 2) * x, M60)} ${ok(mod((M2 / 2) * x, M60) === mod((o / 2) * x, M60))}` : `${M2} ${ok(M2 % 2 === 1)}`;
      note = L('只做幂测试：p 整除当前的 m 才测一次，通过就把 m 换成 m/p 再试同一个 p，不通过就换下一个 p；p 不整除 m 时不测。p = 2 这一段就是折半 stripTwos。点圆环上的数换 x。', 'Power tests only: when p divides the current m, test once; if it passes, replace m by m/p and try the same p again, if not, move to the next p; when p does not divide m, make no test. The part with p = 2 is halving, stripTwos. Click a number on the ring to change x.');
      pill1 = `Z₆₀ · x = ${x}`; pill2 = `ord = ${o}`;
    } else {
      const pr = PROD[S.group], c = cellOf(), o = c.o, eps = `(${pr.eps.join(', ')})`;
      big = `Z${sb(pr.a)} × Z${sb(pr.b)} · x = (${c.i}, ${c.j}) · ord = ${o}`;
      sub = !c.even ? L(`阶 ${o} 是奇数：x 在 B 里`, `order ${o} is odd: x is in B`)
        : t < o / 2 - 1e-9 ? L(`走到 t = ${o / 2} 时检查 (ord/2) · x 是否等于 ε = ${eps}`, `at t = ${o / 2}, check whether (ord/2) · x equals ε = ${eps}`)
          : c.cls === 'sync' ? L(`${o / 2} · x = (${c.h.join(', ')}) = ε：两个分量同时翻转`, `${o / 2} · x = (${c.h.join(', ')}) = ε: both components flip at once`)
            : L(`${o / 2} · x = (${c.h.join(', ')}) ≠ ε = ${eps}：没有同时翻转`, `${o / 2} · x = (${c.h.join(', ')}) ≠ ε = ${eps}: they do not flip together`);
      rows([['roAside', `|I| = 2`, `|I| = 2`], ['roKeyT', '|B| · 2^(|I| − 1) ≤ |G|', '|B| · 2^(|I| − 1) ≤ |G|'], ['roAT', 'x 的阶 = 两个分量阶的 lcm', 'Order of x = lcm of the component orders'], ['roBT', '(ord/2) · x 与 ε', '(ord/2) · x and ε'], ['roCT', '两个分量的阶含 2 的次数', 'Powers of 2 in the component orders'], ['roDT', '阶为奇数 · 落在 ε · 不是 ε', 'Odd order · lands on ε · misses ε'], ['roET', 'B 的元素', 'The elements of B']]);
      $('roKey').textContent = `${pr.B} · 2 = ${pr.B * 2} ≤ ${pr.size}`; $('roKeySub').innerHTML = ` ${ok(pr.B * 2 <= pr.size)}`;
      $('roA').textContent = `lcm(${c.oi}, ${c.oj}) = ${o}`;
      $('roB').innerHTML = c.even ? `(${c.h.join(', ')}) ${c.cls === 'sync' ? '=' : '≠'} ${eps}` : L('阶为奇数，不检查', 'odd order, no check');
      $('roC').textContent = `v₂(${c.oi}) = ${v2(c.oi)} · v₂(${c.oj}) = ${v2(c.oj)}`;
      $('roD').textContent = `${pr.odd} · ${pr.sync} · ${pr.fail}`;
      const Bl = pr.cells.filter((q) => q.cls !== 'fail').map((q) => `(${q.i},${q.j})`);
      $('roE').textContent = Bl.length <= 12 ? Bl.join(' ') : `${Bl.slice(0, 12).join(' ')} … (${Bl.length})`;
      note = L(`B 里的元素：阶为奇数，或半周期正好落在 ε；在这里就是两个分量的阶含 2 的次数相同。这一组 |B| = ${pr.B}，|G| = ${pr.size}；两个分量时定理保证 |B| 至多是 |G| 的一半。点一格换 x。`, `The elements of B: odd order, or a half period landing exactly on ε; here, the orders of the two components contain the same power of 2. In this group |B| = ${pr.B} and |G| = ${pr.size}; with two factors the theorem bounds |B| by half of |G|. Click a cell to change x.`);
      pill1 = `Z${sb(pr.a)} × Z${sb(pr.b)}`; pill2 = `|B| = ${pr.B}`;
    }
    $('hudBig').textContent = big; $('hudSub').innerHTML = sub; $('roNote').innerHTML = note;
    $('roE').classList.toggle('prose', prose);
    $('pillSize').querySelector('strong').textContent = pill1; $('pillVerdict').querySelector('strong').textContent = pill2;
    const leg = legendOf().map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawStrip(); }, [$('stage'), $('plot')]);

  /* ---------- the rail and the scenes ---------- */
  const railOf = () => {
    const m = modeKey();
    if (m === 'cycle') return [ORD[S.u], 0.9, 1];
    if (m === 'conj') return [1, 0.4, 0.25];
    if (m === 'peel') return [STRIP[S.x].cost, 0.8, 1];
    const o = cellOf().o; return [o, o <= 12 ? 1.4 : 3, 1];
  };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 5, rate: 0.9, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and the page state, never the clock)
    format: (t) => {
      const m = modeKey(), f = Math.floor(t + 1e-9);
      if (m === 'cycle') return `${L(`第 ${Math.min(5, f)} 步`, `move ${Math.min(5, f)}`)} <small>/ 5</small>`;
      if (m === 'conj') return `${L('重标号', 'relabel')} ${Math.round(clamp(t, 0, 1) * 100)}% <small>/ 100%</small>`;
      if (m === 'peel') { const c = STRIP[S.x].cost; return `${L(`第 ${Math.min(c, f)} 次测试`, `test ${Math.min(c, f)}`)} <small>/ ${c}</small>`; }
      const o = cellOf().o; return `t = ${Math.min(o, f)} <small>/ ${o}</small>`;
    },
    onChange: () => paint()
  });
  function syncModes() {
    document.querySelectorAll('[data-modes]').forEach((el) => { el.hidden = !el.dataset.modes.split(' ').includes(S.mode); });
  }
  /** Fit the rail to the current view and put it at t (null: the start, 'end': the end). */
  function setRail(t) {
    const [max, rate, step] = railOf();
    clock.pause(); clock.rate = rate; clock.step = step; clock.setMax(max, true); clock.set(t === 'end' ? max : t == null ? 0 : clamp(t, 0, max));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    syncModes(); setRail(t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v, 'end'); paint(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); S.mode = v; syncModes(); setRail('end'); paint(); });
  const stepChips = kit.chips($('stepChips'), 'step', (v) => { leave(); S.u = Number(v); setRail(0); clock.play(); });
  const multChips = kit.chips($('multChips'), 'mult', (v) => { leave(); S.v = Number(v); setRail(0); clock.play(); });
  const elemChips = kit.chips($('elemChips'), 'elem', (v) => { leave(); S.x = Number(v); setRail('end'); paint(); });
  const groupChips = kit.chips($('groupChips'), 'group', (v) => {
    leave(); S.group = v; const pr = PROD[v];
    // keep the cell when it exists in the new group
    if (S.cell[0] >= pr.a || S.cell[1] >= pr.b) S.cell = [1, 1];
    setRail('end'); paint();
  });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('wheel', 'end'); paint(); }, 2: () => { leave(); setScene('peel', 'end'); paint(); }, 3: () => { leave(); setScene('sync', 'end'); paint(); } });

  /** Pointer on the stage: a phase of the wheel (start from it), a residue of the ring (choose x), a cell (choose x). */
  function pickAt(ev) {
    const b = $('cv').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    const near = (list) => { let best = null, bd = Infinity; for (const q of list || []) { const d = Math.hypot(q.p[0] - x, q.p[1] - y); if (d <= Math.max(q.r + 3, 9) && d < bd) { bd = d; best = q; } } return best; };
    if (S.scene === 'wheel') {
      if (S.mode !== 'cycle') return;
      const hit = near(geo.wheel); if (!hit) return;
      leave(); S.start = hit.x; setRail(0); clock.play(); return;
    }
    if (S.scene === 'peel') {
      const hit = near(geo.ring); if (!hit) return;
      leave(); S.x = hit.x; elemChips.set([12, 6, 5, 1].includes(hit.x) ? String(hit.x) : null, true); setRail('end'); paint(); return;
    }
    const G = geo.grid; if (!G) return;
    const i = Math.floor((y - G.y0) / G.cs), j = Math.floor((x - G.x0) / G.cs);
    if (i < 0 || j < 0 || i >= G.a || j >= G.b) return;
    leave(); S.cell = [i, j]; setRail(0); clock.play();
  }
  $('cv').addEventListener('pointerdown', (ev) => { if (ev.button === 0) pickAt(ev); });

  /* ---------- experiment cards ---------- */
  // a card that plays declares its still: the frame of the cover and of the figure a chapter cites
  const PRESETS = {
    sheng: { scene: 'wheel', mode: 'cycle', u: 1, start: 0, play: true, still: 'end' },
    ke: { scene: 'wheel', mode: 'cycle', u: 2, start: 0, play: true, still: 'end' },
    conj: { scene: 'wheel', mode: 'conj', v: 2, play: true, still: 'end' },
    peel: { scene: 'peel', x: 12, play: true, still: 'end' },
    half: { scene: 'peel', x: 6, play: true, still: 2 },
    sync: { scene: 'sync', group: '4x6', cell: [2, 1], play: true, still: 'end' },
    drift: { scene: 'sync', group: '4x6', cell: [1, 1], play: true, still: 'end' }
  };
  const NOTES = {
    sheng: ['相生 g₁(x) = x + 1：木 → 火 → 土 → 金 → 水 → 木，沿外五边形走 5 步回到木。淡色的五角星是相克的 5 条边，两者合起来正好是 K₅ 的 10 条边。', 'Generation g₁(x) = x + 1: Wood → Fire → Earth → Metal → Water → Wood, five moves round the outer pentagon back to Wood. The faint star holds the 5 edges of overcoming; together they are exactly the 10 edges of K₅.'],
    ke: ['相克 g₂(x) = x + 2：木 → 土 → 水 → 火 → 金 → 木。每次隔一相，五角星仍然一笔走遍五相，5 步回到木，因为 2 与 5 互素。', 'Overcoming g₂(x) = x + 2: Wood → Earth → Water → Fire → Metal → Wood. Skipping one phase each time, the star still visits all five in one stroke and returns after 5 moves, because 2 and 5 are coprime.'],
    conj: ['A₂(x) = 2x 把每一相移到 2x 的位置：火到土、土到水、水到金、金到火，木不动。相生的箭头跟着走，最后正好落在相克的五角星上：A₂ g₁ A₂⁻¹ = g₂。', 'A₂(x) = 2x moves each phase to the place of 2x: Fire to Earth, Earth to Water, Water to Metal, Metal to Fire, while Wood stays. The generation arrows travel along and end exactly on the star of overcoming: A₂ g₁ A₂⁻¹ = g₂.'],
    peel: ['x = 12，m = 60，P = [2, 3, 5]。p = 2 测两次：30 · 12 与 15 · 12 都是 0，60 → 30 → 15，2 不整除 15，不再测。p = 3 测一次：5 · 12 = 0，15 → 5，3 不整除 5。p = 5 测一次：1 · 12 ≠ 0，停在 5。共 4 次，阶为 5，在上界 8 之内。', 'x = 12, m = 60, P = [2, 3, 5]. p = 2 makes two tests: 30 · 12 and 15 · 12 are both 0, 60 → 30 → 15, and 2 does not divide 15, so no more tests. p = 3 makes one: 5 · 12 = 0, 15 → 5, and 3 does not divide 5. p = 5 makes one: 1 · 12 ≠ 0, so m stays 5. 4 tests in all, order 5, within the bound 8.'],
    half: ['x = 6 的 p = 2 这一段就是折半 stripTwos：30 · 6 = 0，60 → 30；15 · 6 = 30 ≠ 0，停在 M₂ = 30。真实的阶是 10，30 / 10 = 3 是奇数，15 · 6 与 5 · 6 都等于 30：半周期的幂保留了下来。', 'For x = 6 the part with p = 2 is halving, stripTwos: 30 · 6 = 0, 60 → 30; 15 · 6 = 30 ≠ 0, so it stops at M₂ = 30. The true order is 10, 30 / 10 = 3 is odd, and 15 · 6 and 5 · 6 both equal 30: the half-period power survives.'],
    sync: ['Z₄ × Z₆ 中 ε = (2, 3)。x = (2, 1) 的阶是 lcm(2, 6) = 6，走到 t = 3 时 3 · x = (2, 3) = ε，两个分量同时翻转。阶为奇数或这样同步的元素共 6 个，6 · 2 = 12 ≤ 24。', 'In Z₄ × Z₆, ε = (2, 3). x = (2, 1) has order lcm(2, 6) = 6, and at t = 3, 3 · x = (2, 3) = ε: both components flip at once. 6 elements have odd order or flip together like this, and 6 · 2 = 12 ≤ 24.'],
    drift: ['x = (1, 1) 的阶是 lcm(4, 6) = 12，t = 6 时 6 · x = (2, 0)：第一个分量翻到 2，第二个分量却回到 0，不是 ε。两个分量的阶 4 与 6 含 2 的次数不同。', 'x = (1, 1) has order lcm(4, 6) = 12, and at t = 6, 6 · x = (2, 0): the first component flips to 2 but the second is back at 0, so this is not ε. The orders 4 and 6 contain different powers of 2.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above.
  const FIGURE_NOTES = {
    sheng: ['木 → 火 → 土 → 金 → 水 → 木：5 步回到起点。', 'Wood → Fire → Earth → Metal → Water → Wood: back after 5 moves.'],
    ke: ['木 → 土 → 水 → 火 → 金 → 木：五角星也是一圈。', 'Wood → Earth → Water → Fire → Metal → Wood: the star is one cycle too.'],
    conj: ['x 移到 2x：相生箭头落在相克的五角星上，只有木不动。', 'x moves to 2x: the generation arrows land on the overcoming star, and only Wood stays.'],
    peel: ['x = 12：2 + 1 + 1 = 4 次测试，阶为 5，上界 8。', 'x = 12: 2 + 1 + 1 = 4 tests, order 5, bound 8.'],
    half: ['x = 6：折半停在 30，30 / 10 = 3，15 · 6 = 5 · 6 = 30。', 'x = 6: halving stops at 30, 30 / 10 = 3, 15 · 6 = 5 · 6 = 30.'],
    sync: ['x = (2, 1)：3 · x = ε；|B| = 6，6 · 2 = 12 ≤ 24。', 'x = (2, 1): 3 · x = ε; |B| = 6, 6 · 2 = 12 ≤ 24.'],
    drift: ['x = (1, 1)：6 · x = (2, 0) ≠ ε。', 'x = (1, 1): 6 · x = (2, 0) ≠ ε.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.mode) { S.mode = p.mode; modeChips.set(p.mode, true); }
    if (p.u != null) { S.u = p.u; stepChips.set(String(p.u), true); }
    if (p.start != null) S.start = p.start;
    if (p.v != null) { S.v = p.v; multChips.set(String(p.v), true); }
    if (p.x != null) { S.x = p.x; elemChips.set(String(p.x), true); }
    if (p.group) { S.group = p.group; groupChips.set(p.group, true); }
    if (p.cell) S.cell = p.cell.slice();
    setScene(p.scene, 0);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play) { paint(); return; }
    if (TRV.still || (booting && !TRV.embed)) { clock.set(p.still === 'end' ? clock.max : p.still); paint(); return; }
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换步长或倍数、点一相、点圆环上的数或格子、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, steps or multipliers, click a phase, a number on the ring or a cell, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const vp = (p) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + p[0], y: b.top + p[1] }; };
  window.WUXING_DEBUG = {
    get state() {
      const t = clock.t, base = { scene: S.scene, mode: modeKey(), t, max: clock.max, playing: clock.playing, preset: cards.current };
      if (S.scene === 'wheel' && S.mode === 'cycle') {
        const orb = orbit(S.u, S.start), k = Math.min(orb.length, Math.floor(t + 1e-9));
        return { ...base, u: S.u, start: S.start, orbit: orb, order: ORD[S.u], orders: STEPS.map((u) => ORD[u]), at: orb[k % orb.length], k, edges: Z5.map((x) => [x, shift(S.u, x)]), k5: K5.map((q) => q.slice()), multiples: Z5.map((x) => coef(S.u, x)) };
      }
      if (S.scene === 'wheel') return { ...base, v: S.v, image: Z5.map((x) => mul(S.v, x)), conj: conjOf(S.v), fixed: fixedOf(S.v), order: autOrder(S.v), cycles: cyclesOf(S.v), fixedCounts: STEPS.map((v) => fixedOf(v).length), allConj: STEPS.map((v) => conjOf(v)) };
      if (S.scene === 'peel') {
        const st = STRIP[S.x], k = Math.min(st.cost, Math.floor(t + 1e-9));
        return { ...base, x: S.x, events: st.ev.map((e) => ({ ...e })), M: st.M, cost: st.cost, k, m: mAfter(st, k), bound: BOUND, order: ord60(S.x), costs: STRIP.map((s) => s.cost), results: STRIP.map((s) => s.M), twos: stripTwos(S.x, M60), half: ord60(S.x) % 2 === 0 ? [mod((stripTwos(S.x, M60) / 2) * S.x, M60), mod((ord60(S.x) / 2) * S.x, M60)] : null };
      }
      const pr = PROD[S.group], c = cellOf(), k = Math.min(c.o, Math.floor(t + 1e-9));
      return { ...base, group: S.group, a: pr.a, b: pr.b, eps: pr.eps.slice(), cell: S.cell.slice(), order: c.o, half: c.h, cls: c.cls, k, at: [mod(k * c.i, pr.a), mod(k * c.j, pr.b)], B: pr.B, size: pr.size, counts: [pr.odd, pr.sync, pr.fail], classes: pr.cells.map((q) => [q.i, q.j, q.o, q.cls]), all: GKEYS.map((key) => [key, PROD[key].B, PROD[key].size]) };
    },
    seek: (t) => { clock.pause(); clock.set(t); },
    scene: (sc, t) => { setScene(sc, t); paint(); },
    /** Viewport coordinates for pointer tests. */
    point: {
      phase: (x) => { const q = geo.wheel && geo.wheel.find((w) => w.x === x); return q ? vp(q.p) : null; },
      residue: (y) => { const q = geo.ring && geo.ring.find((w) => w.x === y); return q ? vp(q.p) : null; },
      cell: (i, j) => { const G = geo.grid; return G ? vp([G.x0 + (j + 0.5) * G.cs, G.y0 + (i + 0.5) * G.cs]) : null; },
      token: () => (geo.token ? vp(geo.token) : null)
    }
  };
  /** Cover: the overcoming star walked in full over the faint pentagon of generation. */
  window.TRV_THUMB = () => { clock.pause(); S.mode = 'cycle'; S.u = 2; S.start = 0; setScene('wheel', 'end'); paint.now(); };
  cards.pick(cards.initial('sheng'));   // a chapter may cite another card: ::: {.viz src="wuxing-cycle" preset="peel"}
  booting = false;
  paint();
})();
