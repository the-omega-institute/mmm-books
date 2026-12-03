/* HEXAGRAM//CUBE · 六爻超立方: chapter 2 of OMEGA//XUAN in three scenes that share one rail.
     cube      the 64 hexagrams in seven shells around a centre c (row k: the hexagrams that differ from c in k lines)
               and the 192 edges between neighbouring shells; views: the shells (the rail lights them one by one),
               the Qián palace of Jīng Fáng (the rail walks its eight steps) and a partial shell (the rail takes the two
               steps from c and counts arrivals mod 2);
     square    the 8 × 8 square, lower trigram by upper trigram; views: the pairs of the reversal Z, the complement C
               and the rule K = “reverse, else complement” (the rail applies the map twice), and the nuclear map H
               (the rail applies it four times: 64 → 16 → 4, then the last two swap);
     triangle  the XOR difference triangle of a word; the rail turns it by 120° per unit, the right edge becoming the
               new top row; views: six lines, three lines, and the binary row of n with a(n).
   Every number is enumerated on the page; window.HEXCUBE_DEBUG lets the browser suite read the state. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette, TAU = Math.PI * 2, SQ3 = Math.sqrt(3);
  const $ = (id) => document.getElementById(id);
  const ease = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };

  /* ---------- 𝔽₂⁶ (bit i − 1 of an integer is x_i; x₁ is the bottom line, 1 is yang) ---------- */
  const bit = (x, i) => (x >> i) & 1;
  const pop = (x) => { let c = 0; for (; x; x >>= 1) c += x & 1; return c; };
  const word = (x, n) => Array.from({ length: n }, (_, i) => bit(x, i)).join('');
  const ALL = Array.from({ length: 64 }, (_, x) => x), SIX = [0, 1, 2, 3, 4, 5];
  const lower = (x) => x & 7, upper = (x) => x >> 3;
  const rank3 = (t) => 4 * bit(t, 0) + 2 * bit(t, 1) + bit(t, 2);      // x₁x₂x₃ read as a binary number: 坤 0 … 乾 7
  const hd = (a, b) => pop(a ^ b);
  const nbrs = (x) => SIX.map((i) => x ^ (1 << i));
  const C = (x) => x ^ 63;                                               // 错: every line exchanged
  const Z = (x) => SIX.reduce((y, i) => y | (bit(x, i) << (5 - i)), 0); // 综: the six lines upside down
  const K = (x) => (Z(x) !== x ? Z(x) : C(x));                           // 非覆即变
  const OPS = { K, Z, C };
  /** 互卦 H(x₁, …, x₆) = (x₂, x₃, x₄, x₃, x₄, x₅). */
  const H = (x) => bit(x, 1) | (bit(x, 2) << 1) | (bit(x, 3) << 2) | (bit(x, 2) << 3) | (bit(x, 3) << 4) | (bit(x, 4) << 5);
  const Hk = (x, k) => { for (let i = 0; i < k; i++) x = H(x); return x; };

  /* ---------- names (the book's reading of the Yijing): HEXN[upper][lower], trigrams by their integer ---------- */
  const TRI = [['坤', 'Kūn'], ['震', 'Zhèn'], ['坎', 'Kǎn'], ['兑', 'Duì'], ['艮', 'Gèn'], ['离', 'Lí'], ['巽', 'Xùn'], ['乾', 'Qián']];
  const HEXN = [
    ['坤|Kūn', '复|Fù', '师|Shī', '临|Lín', '谦|Qiān', '明夷|Míng Yí', '升|Shēng', '泰|Tài'],
    ['豫|Yù', '震|Zhèn', '解|Xiè', '归妹|Guī Mèi', '小过|Xiǎo Guò', '丰|Fēng', '恒|Héng', '大壮|Dà Zhuàng'],
    ['比|Bǐ', '屯|Zhūn', '坎|Kǎn', '节|Jié', '蹇|Jiǎn', '既济|Jì Jì', '井|Jǐng', '需|Xū'],
    ['萃|Cuì', '随|Suí', '困|Kùn', '兑|Duì', '咸|Xián', '革|Gé', '大过|Dà Guò', '夬|Guài'],
    ['剥|Bō', '颐|Yí', '蒙|Méng', '损|Sǔn', '艮|Gèn', '贲|Bì', '蛊|Gǔ', '大畜|Dà Xù'],
    ['晋|Jìn', '噬嗑|Shì Kè', '未济|Wèi Jì', '睽|Kuí', '旅|Lǚ', '离|Lí', '鼎|Dǐng', '大有|Dà Yǒu'],
    ['观|Guān', '益|Yì', '涣|Huàn', '中孚|Zhōng Fú', '渐|Jiàn', '家人|Jiā Rén', '巽|Xùn', '小畜|Xiǎo Xù'],
    ['否|Pǐ', '无妄|Wú Wàng', '讼|Sòng', '履|Lǚ', '遁|Dùn', '同人|Tóng Rén', '姤|Gòu', '乾|Qián']
  ];
  const hexPair = (x) => HEXN[upper(x)][lower(x)].split('|');
  const hexName = (x) => { const [zh, en] = hexPair(x); return L(zh, en); };
  const triName = (t) => L(TRI[t][0], TRI[t][1]);

  /* ---------- the cube, enumerated ---------- */
  const EDGES = [];
  for (const a of ALL) for (const b of ALL) if (a < b && hd(a, b) === 1) EDGES.push([a, b]);
  const DEGREE = ALL.map((x) => ALL.filter((y) => hd(x, y) === 1).length);
  const shellSizes = (c) => [0, 1, 2, 3, 4, 5, 6].map((k) => ALL.filter((x) => hd(c, x) === k).length);
  const support = (x) => SIX.filter((i) => bit(x, i)).map((i) => i + 1);
  /** The order inside each shell: a few barycentre sweeps over the masks m = x ⊕ c (the same for every centre). */
  const ROWS = [0, 1, 2, 3, 4, 5, 6].map((k) => ALL.filter((m) => pop(m) === k));
  const POS = new Array(64).fill(0);
  (function order() {
    const place = () => ROWS.forEach((r) => r.forEach((m, j) => { POS[m] = j - (r.length - 1) / 2; }));
    const sweep = (k, from) => {
      const key = new Map(ROWS[k].map((m) => { const ns = nbrs(m).filter((y) => pop(y) === from); return [m, ns.reduce((a, y) => a + POS[y], 0) / ns.length]; }));
      ROWS[k].sort((a, b) => key.get(a) - key.get(b) || a - b); place();
    };
    place();
    for (let it = 0; it < 6; it++) { for (let k = 1; k <= 6; k++) sweep(k, k - 1); for (let k = 5; k >= 0; k--) sweep(k, k + 1); }
  })();

  /* the Qián palace of Jīng Fáng: the line changed at each step (as a mask), the world line of each hexagram */
  const PALACE_MASKS = [0, 1, 2, 4, 8, 16, 8, 7], SHI = [6, 1, 2, 3, 4, 5, 4, 3];
  const WALK = []; PALACE_MASKS.forEach((m, s) => WALK.push(s === 0 ? 63 : WALK[s - 1] ^ m));
  const ying = (shi) => (shi > 3 ? shi - 3 : shi + 3);
  const GEN = [['本宫', 'home'], ['一世', '1st generation'], ['二世', '2nd generation'], ['三世', '3rd generation'], ['四世', '4th generation'], ['五世', '5th generation'], ['游魂', 'wandering soul'], ['归魂', 'returning soul']];

  /* a partial shell: centre c, moving lines S (a mask of lines); the adjacency sum of its indicator, mod 2 */
  const PCENTER = 63;
  function partial(c, lines) {
    const shell = ALL.map((u) => (SIX.some((i) => bit(lines, i) && u === (c ^ (1 << i))) ? 1 : 0));
    const cnt = ALL.map((v) => nbrs(v).reduce((a, u) => a + shell[u], 0)), coef = cnt.map((k) => k % 2);
    const nonzero = ALL.filter((v) => coef[v]);
    return { shell, cnt, coef, nonzero, s: pop(lines), outside: nonzero.filter((v) => v !== c).length, total: nonzero.length, centre: coef[c], cancelled: ALL.filter((v) => v !== c && cnt[v] > 0 && !coef[v]).length };
  }
  const PAIRS = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIRS.push([i, j]);
  PAIRS.sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[0] - b[0]);

  /* ---------- the square ---------- */
  const isPal = (x) => Z(x) === x, isAnti = (x) => Z(x) === C(x);
  const IMG = [0, 1, 2, 3, 4].map((k) => [...new Set(ALL.map((x) => Hk(x, k)))].sort((a, b) => a - b));
  const ATTRACT = { 63: 'cyan', 0: 'blue', 21: 'magenta', 42: 'orange' };   // token colours by H²(x)

  /* ---------- the XOR triangle ---------- */
  const rowsOf = (w) => { const out = [w.slice()]; while (out[out.length - 1].length > 1) { const p = out[out.length - 1]; out.push(p.slice(1).map((v, j) => p[j] ^ v)); } return out; };
  const R = (w) => (w.length ? rowsOf(w).map((r) => r[r.length - 1]) : []);
  const toList = (x, n) => Array.from({ length: n }, (_, i) => bit(x, i));
  const fromList = (w) => w.reduce((a, v, i) => a | (v << i), 0);
  const Rint = (x, n) => fromList(R(toList(x, n)));
  const sourceRow = (n) => n.toString(2).split('').map(Number);          // most significant bit first, no leading zeros
  const decode = (w) => w.reduce((a, v) => 2 * a + v, 0);
  const aOf = (n) => decode(R(sourceRow(n)));
  const NMAX = 64, AVAL = Array.from({ length: NMAX + 1 }, (_, n) => (n ? aOf(n) : null));
  /** The orbits of R on 𝔽₂ⁿ: fixed points and cycles (each listed from its smallest element, in the order R visits). */
  function orbitsR(n) {
    const seen = new Set(), fixed = [], cycles = [];
    for (let x = 0; x < 1 << n; x++) {
      if (seen.has(x)) continue;
      const cyc = [x]; let y = Rint(x, n);
      while (y !== x && cyc.length < 1 << n) { cyc.push(y); y = Rint(y, n); }
      cyc.forEach((v) => seen.add(v));
      if (cyc.length === 1) fixed.push(x); else cycles.push(cyc);
    }
    return { fixed, cycles };
  }
  const ORB3 = orbitsR(3), ORB6 = orbitsR(6);

  /* ---------- state ---------- */
  const S = { scene: 'cube', mode: 'layers', center: 0, sel: null, lines: 0b000111, smode: 'pairs', op: 'K', ssel: null, tmode: 'six', w6: 7, w3: 4 };
  let geo = {};

  /* ---------- drawing helpers ---------- */
  // the body face of the page (the theme switches it to a Latin stack on English pages, where pinyin needs its tone marks)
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
  /** The lines of a figure, bottom line first: yang a solid bar, yin a broken one. */
  function glyph(ctx, cx, cy, bits, w, color, alpha) {
    const n = bits.length, th = Math.max(1.4, w * (n > 3 ? 0.11 : 0.16)), gap = th * (n > 3 ? 0.75 : 1.1), h = n * th + (n - 1) * gap;
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = color;
    for (let i = 0; i < n; i++) {
      const y = cy + h / 2 - (i + 1) * th - i * gap;
      if (bits[i]) ctx.fillRect(cx - w / 2, y, w, th);
      else { const b = w * 0.4; ctx.fillRect(cx - w / 2, y, b, th); ctx.fillRect(cx + w / 2 - b, y, b, th); }
    }
    ctx.globalAlpha = 1;
  }
  /** A ring with the lines of x inside (n = 6 for a hexagram, 3 for a trigram); a dot when the ring is small. */
  function plate(ctx, px, py, x, n, ring, o) {
    o = o || {};
    const r = o.r || 12, a = o.alpha == null ? 1 : o.alpha;
    ctx.globalAlpha = a;
    ctx.fillStyle = o.fill || TRV.alpha(P.stage, 0.92); ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = ring; ctx.lineWidth = o.width || 2; if (o.glow) { ctx.shadowColor = ring; ctx.shadowBlur = o.glow; }
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    if (r >= 8.5 && !o.bare) glyph(ctx, px, py, Array.from({ length: n }, (_, i) => bit(x, i)), r * (n > 3 ? 1.05 : 1.12), o.ink || P.ink, a);
  }
  function dotAt(ctx, px, py, color, r, alpha, glow) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.fillStyle = color;
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = glow; }
    ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
  }
  /** A quadratic curve from a to b bending left of its direction by `bend` pixels: { c, at(s) } in screen pixels. */
  function bez(a, b, bend) {
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1, c = [(a[0] + b[0]) / 2 - dy / len * bend, (a[1] + b[1]) / 2 + dx / len * bend];
    return { a, b, c, at: (s) => [(1 - s) * (1 - s) * a[0] + 2 * (1 - s) * s * c[0] + s * s * b[0], (1 - s) * (1 - s) * a[1] + 2 * (1 - s) * s * c[1] + s * s * b[1]] };
  }
  /** Draw part [0, upto] of a curve (trimmed by `trimA`, `trimB` pixels at its ends), with an arrow head at the end. */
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
  function loop(ctx, px, py, r, color, alpha) {
    ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(px, py - r * 1.25, r * 0.55, 0.2 * Math.PI, 2.8 * Math.PI); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
  }

  /* ---------- the stage box below the HUD and the scene buttons, above the legend ---------- */
  const stageBox = () => {
    const stEl = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - stEl.top : 0);
    TRV.hudFit();
    const W = stEl.width, H = stEl.height;
    if (TRV.thumbMode) return { x: W * 0.05, y: H * 0.06, w: W * 0.9, h: H * 0.88, W, H };
    const top = Math.max(40, below($('hudBig').parentElement), below($('sceneChips'))) + 6, bottom = Math.max(18, $('legend').offsetHeight + 16);
    return { x: 12, y: top, w: W - 24, h: Math.max(80, H - top - bottom), W, H };
  };
  const padOf = (bx) => [bx.x, bx.W - bx.x - bx.w, bx.y, bx.H - bx.y - bx.h];

  /* scene: the cube (shells and the palace) */
  const presence = (k, t) => (k === 0 ? 1 : clamp(t - k + 1, 0, 1));
  function drawCube(bx, t) {
    const palace = S.mode === 'palace', c = palace ? 63 : S.center;
    // (room on the right for the shell sizes; the cover has none and stays centred)
    const g = kit.plot($('cv'), { x: TRV.thumbMode ? [-10.4, 10.4] : [-10.7, 12.5], y: [-0.55, 6.55], pad: padOf(bx), minHeight: 80 }), ctx = g.ctx;
    const ux = g.X(1) - g.X(0), uy = g.Y(0) - g.Y(1), r = clamp(Math.min(ux * 0.44, uy * 0.3), 3, 13), thin = TRV.thumbMode ? 1.6 : 1;
    const pos = (x) => { const m = x ^ c; return [g.X(POS[m]), g.Y(6 - pop(m))]; };
    geo.cube = ALL.map((x) => ({ x, p: pos(x), r }));
    const kOf = (x) => hd(c, x), lit = (x) => (palace ? 0.45 : presence(kOf(x), t));
    // the 192 edges, each between neighbouring shells
    ctx.lineWidth = thin;
    for (const [a, b] of EDGES) {
      const pa = pos(a), pb = pos(b), al = palace ? 0.28 : 0.12 + 0.4 * Math.min(lit(a), lit(b));
      ctx.globalAlpha = al; ctx.strokeStyle = P.lineHot; ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const sel = !palace && S.sel != null ? S.sel : null;
    if (sel != null) for (const y of nbrs(sel)) {
      const pa = pos(sel), pb = pos(y);
      ctx.globalAlpha = 0.9; ctx.strokeStyle = P.amber; ctx.lineWidth = 2 * thin; ctx.shadowColor = P.amber; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); ctx.shadowBlur = 0; ctx.globalAlpha = 1;
    }
    // the walk of the palace
    const step = Math.min(7, Math.floor(t + 1e-9)), frac = clamp(t - step, 0, 1);
    if (palace) {
      for (let s = 0; s < 7; s++) {
        if (s > step) break;
        const upto = s < step ? 1 : ease(frac), last = s === 6, a = pos(WALK[s]), b = pos(WALK[s + 1]), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        // the wandering soul retraces line 4 one shell up: bend it off the line it came down
        const cv = bez(a, b, last ? -0.18 * d : s === 5 ? 0.22 * d : 0);
        strokeCurve(ctx, cv, last ? P.magenta : P.cyan, { upto, trimA: r + 2, trimB: r + 3, width: 2.4 * thin, head: 9, glow: 8, dash: last ? [6, 4] : null });
      }
    }
    // the hexagrams
    const onWalk = (x) => WALK.slice(0, step + 1).includes(x);
    for (const x of ALL) {
      const p = pos(x), k = kOf(x);
      if (palace) {
        const cur = x === WALK[step], seen = onWalk(x);
        plate(ctx, p[0], p[1], x, 6, cur ? P.amber : seen ? P.cyan : P.faint, { r: cur ? r * 1.12 : r, alpha: seen ? 1 : 0.4, width: cur ? 2.6 : 1.6, glow: cur ? 12 : seen ? 5 : 0 });
      } else {
        const a = lit(x), ring = x === sel ? P.amber : k % 2 ? P.magenta : P.cyan;
        plate(ctx, p[0], p[1], x, 6, ring, { r: x === sel ? r * 1.15 : r, alpha: 0.22 + 0.78 * a, width: x === sel ? 2.6 : 1.8, glow: x === sel ? 12 : a > 0.99 ? 4 : 0 });
      }
    }
    if (TRV.thumbMode) return;
    // shell sizes at the right of each row, names along the walk
    const sizes = shellSizes(c);
    for (let k = 0; k <= 6; k++) {
      const a = palace ? 0.7 : 0.35 + 0.65 * presence(k, t);
      text(ctx, bx.w < 520 ? `${sizes[k]}` : `k=${k} · ${sizes[k]}`, g.X((sizes[k] - 1) / 2 + 0.75), g.Y(6 - k), k % 2 && !palace ? P.magenta : palace ? P.dim : P.cyan, { size: 10.5, align: 'left', alpha: a });
    }
    if (palace) {
      for (let s = 0; s <= step; s++) {
        const x = WALK[s], p = pos(x), cur = x === WALK[step];
        if (WALK.indexOf(x) !== s) continue;                    // a hexagram visited twice is named once
        text(ctx, hexName(x), p[0], p[1] - (cur ? r * 1.12 : r) - 10, cur ? P.amber : P.ink, { size: 11.5, weight: 600, back: true, face: 'body' });
      }
    } else if (sel != null) {
      const p = pos(sel), left = POS[sel ^ c] < 0;
      text(ctx, hexName(sel), p[0] + (left ? -1 : 1) * (r * 1.15 + 5), p[1] - r - 4, P.amber, { size: 11.5, weight: 600, align: left ? 'right' : 'left', back: true, face: 'body' });
    }
    if (!palace) text(ctx, hexName(c), g.X(0) - r - 6, g.Y(6), P.ink, { size: 11.5, weight: 600, align: 'right', back: true, face: 'body' });
  }

  /* scene: the cube, partial shell */
  function partialGeo() {
    const p1 = SIX.map((i) => [(i - 2.5) * 2.5, 1]), p2 = PAIRS.map((_, j) => [(j - 7) * 0.93, 0]);
    return { p0: [0, 2], p1, p2 };
  }
  function drawPartial(bx, t) {
    const g = kit.plot($('cv'), { x: [-7.3, 7.3], y: [-0.5, 2.5], pad: padOf(bx), minHeight: 80 }), ctx = g.ctx;
    const c = PCENTER, pr = partial(c, S.lines), Gm = partialGeo(), px = (q) => [g.X(q[0]), g.Y(q[1])];
    const ux = g.X(1) - g.X(0), uy = g.Y(0) - g.Y(1), r = clamp(Math.min(ux * 0.4, uy * 0.24), 4, 15), thin = TRV.thumbMode ? 1.6 : 1;
    const a = ease(t), b = ease(t - 1), P0 = px(Gm.p0), P1 = Gm.p1.map(px), P2 = Gm.p2.map(px);
    const node2 = PAIRS.map(([i, j]) => c ^ (1 << i) ^ (1 << j));
    geo.partial = { lines: P1.map((p, i) => ({ i, p, r })) };
    // the skeleton: every edge from c to the first row and from the first row to the second
    ctx.strokeStyle = P.lineHot; ctx.lineWidth = thin; ctx.globalAlpha = 0.35;
    for (const p of P1) { ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); }
    PAIRS.forEach(([i, j], q) => { for (const e of [i, j]) { ctx.beginPath(); ctx.moveTo(P1[e][0], P1[e][1]); ctx.lineTo(P2[q][0], P2[q][1]); ctx.stroke(); } });
    ctx.globalAlpha = 1;
    // first step: c → the moving lines
    for (const i of SIX) if (bit(S.lines, i)) strokeCurve(ctx, bez(P0, P1[i], 0), P.cyan, { upto: a, trimA: r + 2, trimB: r + 3, width: 2.2 * thin, head: 8, glow: 6 });
    // second step: from each moving line to every neighbour; two paths into one hexagram cancel
    if (b > 0) {
      PAIRS.forEach(([i, j], q) => {
        const cnt = pr.cnt[node2[q]];
        for (const e of [i, j]) if (bit(S.lines, e)) strokeCurve(ctx, bez(P1[e], P2[q], 0), cnt === 2 ? P.magenta : P.cyan, { upto: b, trimA: r + 2, trimB: r + 3, width: 1.8 * thin, head: 7, alpha: 0.9 });
      });
      const back = pr.s % 2 ? P.cyan : P.magenta;
      for (const i of SIX) if (bit(S.lines, i)) strokeCurve(ctx, bez(P1[i], P0, (i < 3 ? -1 : 1) * 0.22 * Math.hypot(P1[i][0] - P0[0], P1[i][1] - P0[1])), back, { upto: b, trimA: r + 2, trimB: r + 3, width: 1.6 * thin, head: 7, dash: [5, 4], alpha: 0.9 });
    }
    // the hexagrams: the centre, the six one-line changes, the fifteen two-line changes
    const done = b >= 0.999;
    const verdict = (v) => (pr.cnt[v] === 0 ? null : pr.coef[v] ? 'on' : 'off');
    const ringOf = (v) => { const d = done ? verdict(v) : null; return d === 'on' ? P.cyan : d === 'off' ? P.magenta : P.faint; };
    plate(ctx, P0[0], P0[1], c, 6, done && pr.s ? ringOf(c) : P.sigma, { r: r * 1.1, width: 2.4, glow: done && pr.coef[c] ? 12 : 0, fill: done && pr.coef[c] ? TRV.alpha(P.cyan, 0.22) : null });
    SIX.forEach((i) => { const on = bit(S.lines, i); plate(ctx, P1[i][0], P1[i][1], c ^ (1 << i), 6, on ? P.cyan : P.faint, { r, alpha: on ? 0.45 + 0.55 * a : 0.6, width: on ? 2.4 : 1.4, glow: on && a > 0.99 ? 8 : 0 }); });
    PAIRS.forEach((_, q) => {
      const v = node2[q], d = done ? verdict(v) : null;
      plate(ctx, P2[q][0], P2[q][1], v, 6, ringOf(v), { r: r * 0.92, alpha: d ? 1 : 0.55, width: d ? 2.2 : 1.3, glow: d === 'on' ? 8 : 0, fill: d === 'on' ? TRV.alpha(P.cyan, 0.2) : null });
    });
    if (TRV.thumbMode) return;
    // crosses on the cancelled ones, counts, line numbers
    const cross = (p, rr) => { ctx.strokeStyle = P.magenta; ctx.lineWidth = 2; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.moveTo(p[0] - rr, p[1] - rr); ctx.lineTo(p[0] + rr, p[1] + rr); ctx.moveTo(p[0] + rr, p[1] - rr); ctx.lineTo(p[0] - rr, p[1] + rr); ctx.stroke(); ctx.globalAlpha = 1; };
    if (b > 0.5) {
      PAIRS.forEach((_, q) => { const v = node2[q], n = pr.cnt[v]; if (n) text(ctx, `×${n}`, P2[q][0], P2[q][1] + r * 0.92 + 23, n === 2 ? P.magenta : P.cyan, { size: 10.5, weight: 600, alpha: ease((b - 0.5) * 2) }); });
      text(ctx, `×${pr.s}`, P0[0] + r * 1.1 + 6, P0[1] - r * 0.7, pr.s % 2 ? P.cyan : P.magenta, { size: 11, weight: 600, align: 'left', back: true, alpha: ease((b - 0.5) * 2) });
    }
    if (done) {
      PAIRS.forEach((_, q) => { if (verdict(node2[q]) === 'off') cross(P2[q], r * 0.62); });
      if (pr.s && !pr.coef[c]) cross(P0, r * 0.7);
    }
    SIX.forEach((i) => text(ctx, L(`第${i + 1}爻`, `line ${i + 1}`), P1[i][0] + r + 4, P1[i][1] - r * 0.55, bit(S.lines, i) ? P.cyan : P.dim, { size: 10.5, face: 'body', align: 'left', back: true }));
    PAIRS.forEach(([i, j], q) => text(ctx, `${i + 1}${j + 1}`, P2[q][0], P2[q][1] + r * 0.92 + 9, P.dim, { size: 9.5 }));
    text(ctx, hexName(c), P0[0] - r * 1.1 - 8, P0[1], P.ink, { size: 11.5, weight: 600, align: 'right', face: 'body', back: true });
  }

  /* scene: the square */
  function drawSquare(bx, t) {
    const g = kit.plot($('cv'), { x: [-1.75, 7.55], y: [-7.55, 1.62], pad: padOf(bx), equal: true, minHeight: 80 }), ctx = g.ctx;
    const u = g.scale, r = clamp(u * 0.4, 4, 16), thin = TRV.thumbMode ? 1.6 : 1;
    const at = (x) => [g.X(rank3(upper(x))), g.Y(-rank3(lower(x)))];
    geo.square = ALL.map((x) => ({ x, p: at(x), r }));
    // headers: lower trigram (rows), upper trigram (columns)
    if (!TRV.thumbMode) {
      for (let tt = 0; tt < 8; tt++) {
        const k = rank3(tt), hr = clamp(u * 0.26, 4, 11);
        // a row header: the trigram's lines next to the first column, its name to their left
        const pr = [g.X(-0.64), g.Y(-k)], pc = [g.X(k), g.Y(0.95)];
        if (hr >= 8) { glyph(ctx, pr[0], pr[1], [bit(tt, 0), bit(tt, 1), bit(tt, 2)], hr * 1.1, P.dim); glyph(ctx, pc[0], pc[1] - hr * 0.55, [bit(tt, 0), bit(tt, 1), bit(tt, 2)], hr * 1.1, P.dim); }
        text(ctx, triName(tt), pr[0] - hr * 0.75 - 5, pr[1], P.dim, { size: 10, align: 'right', face: 'body' });
        text(ctx, triName(tt), pc[0], pc[1] + hr * 0.75, P.dim, { size: 10, face: 'body' });
      }
      text(ctx, L('下卦 ↓', 'lower ↓'), g.X(-0.9), g.Y(1.32), P.dim, { size: 10, face: 'body' });
      text(ctx, L('上卦 →', 'upper →'), g.X(-0.9), g.Y(0.86), P.dim, { size: 10, face: 'body' });
    }
    if (S.smode === 'pairs') drawPairs(g, ctx, at, r, thin, t); else drawNuclear(g, ctx, at, r, thin, t);
  }
  function drawPairs(g, ctx, at, r, thin, t) {
    const op = OPS[S.op], go = t <= 1 ? ease(t) : 1 - ease(t - 1);
    const kindOf = (x) => (S.op === 'C' || (S.op === 'K' && isPal(x)) ? 'C' : 'Z');
    const curves = new Map();
    for (const x of ALL) {
      const y = op(x); if (y <= x) continue;
      const a = at(x), b = at(y), d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      curves.set(x, bez(a, b, 0.16 * d)); curves.set(y, bez(b, a, -0.16 * d));
      strokeCurve(ctx, curves.get(x), kindOf(x) === 'C' ? P.magenta : P.cyan, { width: 1.3 * thin, alpha: 0.42 });
    }
    // the hexagrams: palindromes (Z x = x), antipalindromes (Z x = C x), the rest
    const sel = S.ssel;
    for (const x of ALL) {
      const p = at(x), ring = x === sel || (sel != null && x === op(sel)) ? P.amber : isPal(x) ? P.magenta : isAnti(x) ? P.tr_orange || P.orange : P.lineHot;
      plate(ctx, p[0], p[1], x, 6, ring, { r, width: x === sel ? 2.6 : isPal(x) || isAnti(x) ? 2 : 1.3, glow: x === sel ? 12 : 0 });
      if (op(x) === x) loop(ctx, p[0], p[1], r, P.cyan, 0.9);
    }
    if (sel != null && op(sel) !== sel) strokeCurve(ctx, curves.get(sel), P.amber, { width: 2.4 * thin, head: 9, trimA: r + 2, trimB: r + 3, glow: 8 });
    // tokens travel to the partner and back: op applied twice is the identity
    // (each token rides at the upper right of its plate, so that it never hides the lines)
    for (const x of ALL) {
      const y = op(x), p = y === x ? at(x) : curves.get(x).at(go), off = r * 0.78;
      dotAt(ctx, p[0] + off, p[1] - off, y === x ? P.sigma : kindOf(x) === 'C' ? P.magenta : P.cyan, Math.max(2, r * 0.22), 0.95, 6);
    }
  }
  function drawNuclear(g, ctx, at, r, thin, t) {
    const k = Math.min(4, Math.floor(t + 1e-9)), frac = clamp(t - k, 0, 1), e = ease(frac), now = new Set(IMG[k]);
    for (const x of ALL) {
      const p = at(x), inImg = now.has(x);
      plate(ctx, p[0], p[1], x, 6, inImg ? P.cyan : P.lineHot, { r, alpha: inImg ? 1 : 0.4, width: inImg ? 2.2 : 1.2, glow: inImg ? 6 : 0 });
    }
    // after two steps: H on the last four (Qián and Kūn stay, Jì Jì and Wèi Jì swap)
    if (t >= 1.999) {
      const a = at(21), b = at(42), d = Math.hypot(a[0] - b[0], a[1] - b[1]), al = ease((t - 2) * 2);
      strokeCurve(ctx, bez(a, b, 0.18 * d), P.magenta, { trimA: r + 3, trimB: r + 4, width: 2.2 * thin, head: 9, alpha: al, glow: 6 });
      strokeCurve(ctx, bez(b, a, 0.18 * d), P.tr_orange || P.orange, { trimA: r + 3, trimB: r + 4, width: 2.2 * thin, head: 9, alpha: al, glow: 6 });
      for (const x of [0, 63]) { const p = at(x); loop(ctx, p[0], p[1], r, P.cyan, al); }
    }
    // the selected hexagram and its iterates
    const sel = S.ssel;
    if (sel != null) {
      let x = sel;
      for (let i = 0; i < 3; i++) { const y = H(x); if (y !== x) { const a = at(x), b = at(y); strokeCurve(ctx, bez(a, b, 0.12 * Math.hypot(a[0] - b[0], a[1] - b[1])), P.amber, { trimA: r + 2, trimB: r + 3, width: 2 * thin, head: 8, alpha: 0.9 }); } x = y; }
      const p = at(sel); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.6; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(p[0], p[1], r + 3, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0;
    }
    // 64 tokens, coloured by where two steps take them; each keeps a small offset so that a pile shows its size
    for (const x of ALL) {
      const from = at(Hk(x, k)), to = at(Hk(x, Math.min(k + 1, 5))), ang = x * 2.39996, rho = r * (0.18 + 0.5 * ((x * 37) % 64) / 64);
      const p = k >= 4 ? from : [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
      const col = ATTRACT[Hk(x, 2)] === 'cyan' ? P.cyan : ATTRACT[Hk(x, 2)] === 'blue' ? P.blue : ATTRACT[Hk(x, 2)] === 'magenta' ? P.magenta : (P.tr_orange || P.orange);
      dotAt(ctx, p[0] + rho * Math.cos(ang), p[1] + rho * Math.sin(ang), col, Math.max(1.6, r * 0.13), 0.95);
    }
    if (TRV.thumbMode) return;
    // pile sizes at whole steps
    const kk = Math.round(t);
    if (Math.abs(t - kk) < 0.02 && kk >= 1) {
      const counts = new Map(); for (const x of ALL) { const y = Hk(x, kk); counts.set(y, (counts.get(y) || 0) + 1); }
      for (const [y, n] of counts) { const p = at(y); text(ctx, `×${n}`, p[0] + r * 0.95, p[1] - r * 0.95, P.ink, { size: 10, weight: 600, align: 'left', back: true }); }
    }
    if (t >= 1.999) for (const x of [63, 0, 21, 42]) { const p = at(x); text(ctx, hexName(x), p[0], p[1] + r + 10, x === 21 ? P.magenta : x === 42 ? (P.tr_orange || P.orange) : P.cyan, { size: 11, weight: 600, face: 'body', back: true }); }
  }

  /* scene: the triangle */
  const triPos = (n, rr, j) => [j + rr / 2 - (n - 1) / 2, -rr * SQ3 / 2 + (n - 1) * SQ3 / 6];
  const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  function triangleWords() {
    const n = S.tmode === 'three' ? 3 : 6, w0 = toList(S.tmode === 'three' ? S.w3 : S.w6, n), seq = [w0];
    for (let i = 0; i < 3; i++) seq.push(R(seq[seq.length - 1]));
    return { n, seq };
  }
  /** Draw the XOR triangle of w turned by `ang` (radians, anticlockwise) about its centre `ctr`, cells of `unit` data units. */
  function drawTri(g, ctx, w, ang, ctr, unit, o) {
    o = o || {};
    const n = w.length, rows = rowsOf(w), cells = [], cr = clamp(g.scale * unit * 0.36, 3, o.maxR || 17);
    rows.forEach((row, rr) => row.forEach((v, j) => {
      const q = rot(triPos(n, rr, j).map((z) => z * unit), ang), p = [g.X(ctr[0] + q[0]), g.Y(ctr[1] + q[1])];
      cells.push({ rr, j, v, p, edge: j === row.length - 1, top: rr === 0 });
    }));
    for (const cl of cells) {
      const ringC = cl.edge ? P.magenta : cl.top ? P.sigma : P.faint;
      ctx.globalAlpha = 1; ctx.fillStyle = cl.v ? TRV.alpha(P.cyan, 0.85) : TRV.alpha(P.stage, 0.9);
      ctx.beginPath(); ctx.arc(cl.p[0], cl.p[1], cr, 0, TAU); ctx.fill();
      ctx.strokeStyle = ringC; ctx.lineWidth = cl.edge ? 2.2 : 1.4; if (cl.edge) { ctx.shadowColor = P.magenta; ctx.shadowBlur = 6; }
      ctx.beginPath(); ctx.arc(cl.p[0], cl.p[1], cr, 0, TAU); ctx.stroke(); ctx.shadowBlur = 0;
      if (cr >= 8 && !TRV.thumbMode) text(ctx, String(cl.v), cl.p[0], cl.p[1] + 0.5, cl.v ? P.stage : P.dim, { size: Math.round(cr * 0.95), weight: 600 });
    }
    return { cells, cr };
  }
  function drawTriangle(bx, t) {
    if (S.tmode === 'binary') return drawBinary(bx, t);
    const { n, seq } = triangleWords(), k = Math.min(3, Math.floor(t + 1e-9)), frac = clamp(t - k, 0, 1), cur = seq[k];
    const six = n === 6, unit = six ? 1 : 1.55;
    const g = kit.plot($('cv'), { x: six ? [-3.7, 8.7] : [-2.6, 8.6], y: six ? [-3.55, 3.55] : [-2.75, 3.25], pad: padOf(bx), equal: true, minHeight: 80 }), ctx = g.ctx;
    const ang = k < 3 ? ease(frac) * TAU / 3 : 0, ctr = [0, 0];
    const T = drawTri(g, ctx, cur, ang, ctr, unit, { maxR: six ? 17 : 23 });
    geo.tri = { cells: T.cells.filter((c) => c.top), cr: T.cr, n, k, still: frac < 1e-6 || k === 3 };
    if (!TRV.thumbMode) {
      // labels that turn with the triangle: the word on the top row, “right edge” outside the right edge
      const nameW = (w) => (six ? hexName(fromList(w)) : triName(fromList(w)));
      const out = (n - 1) / (2 * SQ3) * unit + (T.cr + 16) / g.scale, lab = (q, s, col) => {
        const v = rot(q, ang), h = v[0] / (Math.hypot(v[0], v[1]) || 1);   // a label beside the triangle grows away from it
        text(ctx, s, g.X(ctr[0] + v[0]), g.Y(ctr[1] + v[1]), col, { size: 11.5, weight: 600, back: true, face: 'body', align: h > 0.35 ? 'left' : h < -0.35 ? 'right' : 'center' });
      };
      lab([0, out], `${nameW(cur)} ${cur.join('')}`, P.sigma);
      lab(rot([0, out + 8 / g.scale], -TAU / 3), L(`右斜边 → ${nameW(R(cur))}`, `right edge → ${nameW(R(cur))}`), P.magenta);
    }
    if (six) drawHistory(g, ctx, seq, k, frac); else drawOrbits3(g, ctx, seq, k, frac);
  }
  function drawHistory(g, ctx, seq, k, frac) {
    const xs = 5.2, ys = [2.55, 0.85, -0.85, -2.55], r = clamp(g.scale * 0.55, 6, 18);
    for (let i = 0; i < 4; i++) {
      const x = fromList(seq[i]), p = [g.X(xs), g.Y(ys[i])], reached = i <= k, cur = i === k;
      if (i < 3) strokeCurve(ctx, bez([p[0], p[1] + r + 2], [g.X(xs), g.Y(ys[i + 1]) - r - 2], 0), i < k ? P.magenta : P.faint, { width: 1.8, head: 7, upto: i < k ? 1 : i === k ? ease(frac) : 1, alpha: i <= k ? 0.95 : 0.4 });
      plate(ctx, p[0], p[1], x, 6, cur ? P.amber : reached ? P.cyan : P.faint, { r, alpha: reached ? 1 : 0.45, width: cur ? 2.6 : 1.8, glow: cur ? 10 : 0 });
      if (!TRV.thumbMode) text(ctx, `${['w', 'R(w)', 'R²(w)', 'R³(w)'][i]}  ${hexName(x)}`, p[0] + r + 8, p[1], cur ? P.amber : reached ? P.ink : P.dim, { size: 11.5, weight: 600, align: 'left', face: 'body', alpha: reached ? 1 : 0.6 });
    }
  }
  function drawOrbits3(g, ctx, seq, k, frac) {
    const r = clamp(g.scale * 0.42, 6, 16), pos = new Map();
    ORB3.fixed.forEach((x, i) => pos.set(x, [4.3 + i * 2.4, 2.35]));
    ORB3.cycles.forEach((cyc, ci) => cyc.forEach((x, i) => { const a = Math.PI / 2 - i * TAU / 3; pos.set(x, [4.3 + ci * 2.6 + 0.95 * Math.cos(a), -0.75 + 0.95 * Math.sin(a)]); }));
    const px = (x) => [g.X(pos.get(x)[0]), g.Y(pos.get(x)[1])];
    const path = seq.map(fromList), walked = new Set(); for (let i = 0; i < k; i++) walked.add(`${path[i]}>${path[i + 1]}`);
    for (const cyc of ORB3.cycles) cyc.forEach((x, i) => {
      const y = cyc[(i + 1) % cyc.length], key = `${x}>${y}`, moving = path[k] === x && k < 3 && frac > 0;
      strokeCurve(ctx, bez(px(x), px(y), -0.12 * Math.hypot(px(x)[0] - px(y)[0], px(x)[1] - px(y)[1])), walked.has(key) || moving ? P.magenta : P.lineHot, { trimA: r + 2, trimB: r + 3, width: 1.8, head: 7, upto: moving ? ease(frac) : 1, alpha: walked.has(key) || moving ? 1 : 0.8 });
    });
    for (const x of ORB3.fixed) loop(ctx, px(x)[0], px(x)[1], r, P.cyan, 0.9);
    const apex = new Set(ORB3.cycles.map((c) => c[0]));   // the top corner of each cycle is named above it, clear of the arrows
    for (let x = 0; x < 8; x++) {
      const p = px(x), cur = x === path[k];
      plate(ctx, p[0], p[1], x, 3, cur ? P.amber : ORB3.fixed.includes(x) ? P.cyan : P.lineHot, { r, width: cur ? 2.6 : 1.8, glow: cur ? 10 : 0 });
      if (!TRV.thumbMode) text(ctx, `${triName(x)} ${word(x, 3)}`, p[0], apex.has(x) ? p[1] - r - 9 : p[1] + r + 9, cur ? P.amber : P.dim, { size: 10.5, face: 'body', back: apex.has(x) });
    }
  }
  function drawBinary(bx, t) {
    const n = clamp(Math.floor(t + 1e-9) + 1, 1, NMAX), row = sourceRow(n), len = row.length;
    const stripH = Math.min(70, bx.h * 0.24), top = { ...bx, h: bx.h - stripH - 8 };
    const unit = 1, half = (len - 1) / SQ3 + 0.9;
    const g = kit.plot($('cv'), { x: [-half - 0.4, half + 6.2], y: [-half, half * 0.62 + 0.9], pad: padOf(top), equal: true, minHeight: 60 }), ctx = g.ctx;
    const T = drawTri(g, ctx, row, 0, [0, 0], unit);
    geo.tri = { cells: [], cr: T.cr, n: len, k: 0, still: true };
    const edge = R(row), a = decode(edge);
    if (!TRV.thumbMode) {
      const x0 = g.X(half + 0.4);
      text(ctx, `n = ${n} = ${row.join('')}₂`, x0, g.Y(half * 0.45), P.sigma, { size: 12.5, weight: 600, align: 'left' });
      text(ctx, L(`右斜边 ${edge.join('')}`, `right edge ${edge.join('')}`), x0, g.Y(half * 0.45) + 22, P.magenta, { size: 12, align: 'left' });
      text(ctx, `a(${n}) = ${a}`, x0, g.Y(half * 0.45) + 44, a === 1 ? P.cyan : P.ink, { size: 13, weight: 600, align: 'left' });
    }
    // the strip of n = 1 … 64: cyan where a(n) = 1
    const g2 = kit.plot($('cv'), { x: [0.5, NMAX + 0.5], y: [0, 1], pad: [bx.x + 6, bx.W - bx.x - bx.w + 6, bx.y + bx.h - stripH, bx.H - bx.y - bx.h + 14], clear: false, minHeight: 20 }), c2 = g2.ctx;
    const cw = Math.max(2, (g2.X(2) - g2.X(1)) * 0.78), y0 = g2.Y(0.85), y1 = g2.Y(0.25);
    geo.strip = { X: g2.X, y0, y1, cw };
    for (let m = 1; m <= NMAX; m++) {
      const one = AVAL[m] === 1, xx = g2.X(m);
      c2.globalAlpha = one ? 1 : 0.55; c2.fillStyle = one ? P.cyan : P.lineHot; c2.fillRect(xx - cw / 2, y0, cw, y1 - y0);
      if (m === n) { c2.globalAlpha = 1; c2.strokeStyle = P.amber; c2.lineWidth = 2; c2.strokeRect(xx - cw / 2 - 2, y0 - 2, cw + 4, y1 - y0 + 4); }
      if (one && !TRV.thumbMode) text(c2, String(m), xx, y1 + 9, P.cyan, { size: 10 });
    }
    c2.globalAlpha = 1;
  }

  function drawStage() {
    geo = {};
    const bx = stageBox(), t = clock.t;
    if (S.scene === 'cube') return S.mode === 'partial' ? drawPartial(bx, t) : drawCube(bx, t);
    if (S.scene === 'square') return drawSquare(bx, t);
    return drawTriangle(bx, t);
  }

  /* ---------- the strip: what the rail changes ---------- */
  function bars(g, vals, cur, color, labels) {
    vals.forEach((v, i) => {
      const x0 = g.X(i - 0.36), x1 = g.X(i + 0.36), y0 = g.Y(0), y1 = g.Y(v), on = i === cur;
      g.ctx.globalAlpha = on ? 1 : 0.55; g.ctx.fillStyle = on ? P.amber : color; g.ctx.fillRect(x0, y1, x1 - x0, y0 - y1);
      g.ctx.globalAlpha = 1; text(g.ctx, String(v), (x0 + x1) / 2, y1 - 8, on ? P.amber : P.ink, { size: 10 });
      if (labels) text(g.ctx, labels[i], (x0 + x1) / 2, y0 + 10, P.dim, { size: 10 });
    });
  }
  function drawStrip() {
    const cv = $('plot'), t = clock.t;
    let title = '', meta = '';
    if (S.scene === 'cube' && S.mode === 'layers') {
      const sz = shellSizes(S.center), g = kit.plot(cv, { x: [-0.6, 6.6], y: [0, 24], pad: [10, 10, 16, 18] });
      bars(g, sz, Math.min(6, Math.floor(t + 1e-9)), P.cyan, sz.map((_, k) => `k=${k}`));
      title = L('每层有几卦：与中心相差 k 爻', 'How many in each shell: differing from the centre in k lines'); meta = `Σ = ${sz.reduce((a, b) => a + b, 0)}`;
    } else if (S.scene === 'cube' && S.mode === 'palace') {
      const d = WALK.map((x) => hd(63, x)), g = kit.plot(cv, { x: [-0.5, 7.5], y: [0, 6.3], pad: [24, 10, 12, 18] }), s = Math.min(7, Math.floor(t + 1e-9));
      g.axes({ yTicks: [0, 2, 4, 6], xTicks: d.map((_, i) => [i, L(GEN[i][0], `${i}`)]) });
      g.line(d.map((v, i) => [i, v]), P.cyan, { width: 1.6 }); d.forEach((v, i) => g.dot(i, v, i === s ? P.amber : P.cyan, i === s ? 5 : 3.5));
      title = L('离乾卦几爻：d(乾, 第 s 卦)', 'Lines away from Qián: d(Qián, step s)'); meta = d.join(' · ');
    } else if (S.scene === 'cube') {
      const tot = [0, 1, 2, 3, 4, 5, 6].map((s) => partial(PCENTER, (1 << s) - 1).total), g = kit.plot(cv, { x: [-0.6, 6.6], y: [0, 12.5], pad: [10, 10, 16, 18] });
      bars(g, tot, pop(S.lines), P.cyan, tot.map((_, s) => `s=${s}`));
      title = L('非零的卦有几个：s(6 − s) + (s mod 2)', 'How many are nonzero: s(6 − s) + (s mod 2)'); meta = L('峰值在 s = 3', 'peak at s = 3');
    } else if (S.scene === 'square' && S.smode === 'pairs') {
      const fx = ['Z', 'C', 'K'].map((o) => ALL.filter((x) => OPS[o](x) === x).length), g = kit.plot(cv, { x: [-0.6, 2.6], y: [0, 10], pad: [10, 10, 16, 18] });
      bars(g, fx, ['Z', 'C', 'K'].indexOf(S.op), P.magenta, ['Z', 'C', 'K']);
      title = L('不动点有几个：综有，错与非覆即变没有', 'How many fixed points: the reversal has some, the complement and K none'); meta = `Z ${fx[0]} · C ${fx[1]} · K ${fx[2]}`;
    } else if (S.scene === 'square') {
      const sz = IMG.map((s) => s.length), g = kit.plot(cv, { x: [-0.6, 4.6], y: [0, 74], pad: [10, 10, 16, 18] });
      bars(g, sz, Math.min(4, Math.floor(t + 1e-9)), P.cyan, sz.map((_, k) => `H${['⁰', '¹', '²', '³', '⁴'][k]}`));
      title = L('像有几卦：|Im Hᵏ|', 'How many in the image: |Im Hᵏ|'); meta = sz.join(' → ');
    } else if (S.tmode === 'binary') {
      const g = kit.plot(cv, { x: [0.5, NMAX + 0.5], y: [0, 7.2], pad: [26, 10, 10, 18] }), n = clamp(Math.floor(t + 1e-9) + 1, 1, NMAX);
      g.axes({ yTicks: [[0, '1'], [2, '4'], [4, '16'], [6, '64']], xTicks: [1, 8, 16, 32, 48, 64] });
      for (let m = 1; m <= NMAX; m++) g.dot(m, Math.log2(AVAL[m]), m === n ? P.amber : AVAL[m] === 1 ? P.cyan : P.dim, m === n ? 4.5 : AVAL[m] === 1 ? 3.5 : 2.2);
      title = L('a(n)，纵轴取对数：落在底线上的只有 2 的幂', 'a(n) on a log scale: only powers of 2 sit on the bottom line'); meta = `a(${n}) = ${AVAL[n]}`;
    } else {
      const O = S.tmode === 'three' ? ORB3 : ORB6, nn = S.tmode === 'three' ? 3 : 6, vals = [O.fixed.length, O.cycles.length * 3];
      const g = kit.plot(cv, { x: [-0.6, 1.6], y: [0, Math.max(...vals) * 1.25], pad: [10, 10, 16, 18] });
      bars(g, vals, null, P.magenta, [L('不动', 'fixed'), L('三循环中', 'in 3-cycles')]);
      title = L(`R 在 ${2 ** nn} 个${nn === 3 ? '三爻卦' : '六爻卦'}上的轨道`, `The orbits of R on the ${2 ** nn} words of ${nn} lines`); meta = `${O.fixed.length} + 3 × ${O.cycles.length} = ${2 ** nn}`;
    }
    $('stripTitle').textContent = title; $('stripMeta').textContent = meta;
  }

  /* ---------- HUD, readouts, legend ---------- */
  const LEGEND = {
    layers: [['cy', '偶数层（差偶数爻）', 'even shells (an even number of lines changed)'], ['mg', '奇数层', 'odd shells'], ['dm', '边：恰差一爻', 'edges: exactly one line differs'], ['am', '选中的卦与它的 6 条边', 'the selected hexagram and its 6 edges']],
    palace: [['cy', '一步变一爻：一条边', 'one line per step: an edge'], ['mg', '归魂：下卦三爻同变', 'returning soul: the three lower lines at once'], ['am', '当前一卦', 'the current hexagram']],
    partial: [['cy', '动爻与留下的卦（到达奇数次）', 'moving lines and the hexagrams that stay (reached an odd number of times)'], ['mg', '到达两次，模 2 相消', 'reached twice: cancels mod 2']],
    pairs: [['cy', '综：上下倒置的配对', 'reversal pairs'], ['mg', '错：阴阳全变的配对 · 回文卦', 'complement pairs · palindromes'], ['or', '反回文卦（综 = 错）', 'antipalindromes (reversal = complement)'], ['am', '选中的卦与它的配对', 'the selected hexagram and its partner']],
    nuclear: [['cy', '当前的像 · H² = 乾', 'the current image · H² = Qián'], ['bl', 'H² = 坤', 'H² = Kūn'], ['mg', 'H² = 既济', 'H² = Jì Jì'], ['or', 'H² = 未济', 'H² = Wèi Jì'], ['am', '选中的卦与它的互卦', 'the selected hexagram and its nuclear hexagrams']],
    six: [['cy', '1（阳）', '1 (yang)'], ['mg', '右斜边：下一转的顶行', 'right edge: the next top row'], ['am', '当前一卦', 'the current hexagram']],
    three: [['cy', '1（阳）· 不动点', '1 (yang) · fixed points'], ['mg', '右斜边 · R 走过的箭头', 'right edge · arrows R has taken'], ['am', '当前一卦', 'the current trigram']],
    binary: [['cy', 'a(n) = 1', 'a(n) = 1'], ['mg', '右斜边', 'right edge'], ['am', '当前的 n', 'the current n']]
  };
  const modeKey = () => (S.scene === 'cube' ? S.mode : S.scene === 'square' ? S.smode : S.tmode);
  function rows(list) { for (const [id, zh, en] of list) $(id).innerHTML = L(zh, en); }
  const nm = (x) => `${hexName(x)} ${word(x, 6)}`;
  const setStr = (a) => `{${a.join(', ')}}`;
  function drawText() {
    const t = clock.t; let big = '', sub = '', note = '', pill1 = '', pill2 = '';
    if (S.scene === 'cube' && S.mode === 'layers') {
      const c = S.center, sz = shellSizes(c), even = ALL.filter((x) => hd(c, x) % 2 === 0).length, k = Math.min(6, Math.floor(t + 1e-9));
      big = L(`超立方 · 中心 ${hexName(c)}`, `Cube · centre ${hexName(c)}`);
      sub = L(`已点亮 k ≤ ${k} 的 ${sz.slice(0, k + 1).reduce((a, b) => a + b, 0)} 卦；每条边连接相邻两层`, `shells k ≤ ${k} lit: ${sz.slice(0, k + 1).reduce((a, b) => a + b, 0)} hexagrams; every edge joins neighbouring shells`);
      rows([['roAside', 'Q₆', 'Q₆'], ['roKeyT', '顶点 · 边', 'Vertices · edges'], ['roAT', '每卦的邻卦数（64 卦逐一数）', 'Neighbours of each hexagram (all 64 counted)'], ['roBT', '边数 = 度数之和 ÷ 2', 'Edges = sum of degrees ÷ 2'], ['roCT', '各层卦数 C(6, k)', 'Shell sizes C(6, k)'], ['roDT', '偶数层 · 奇数层', 'Even shells · odd shells'], ['roET', '选中的卦：阳爻位置与 6 个邻卦', 'The selected hexagram: its yang lines and 6 neighbours']]);
      const mn = Math.min(...DEGREE), mx = Math.max(...DEGREE), sumDeg = DEGREE.reduce((a, b) => a + b, 0);
      $('roKey').textContent = `64 · ${EDGES.length}`; $('roKeySub').innerHTML = ` = 6 · 2⁵ <span class="nummark">${EDGES.length === 6 * 32 ? '✓' : '✗'}</span>`;
      $('roA').innerHTML = `${mn === mx ? mn : `${mn}–${mx}`} <span class="nummark">${mn === 6 && mx === 6 ? '✓' : '✗'}</span>`;
      $('roB').textContent = `${sumDeg} ÷ 2 = ${sumDeg / 2}`;
      $('roC').textContent = sz.join(' · ');
      $('roD').textContent = `${even} · ${64 - even}`;
      if (S.sel != null) {
        const x = S.sel, sp = support(x);
        $('roE').innerHTML = `${nm(x)} · ${L('阳爻', 'yang')} ${setStr(sp)} · ${L('翻第 i 爻 → 与 {i} 对称差', 'flip line i → symmetric difference with {i}')}: ${nbrs(x).map((y, i) => `<span title="${hexPair(y)[0]}">${setStr(support(y))}</span>`).slice(0, 6).join(' ')}`;
      } else $('roE').textContent = L('点一个卦', 'click a hexagram');
      const ks = S.sel != null ? hd(c, S.sel) : 0;
      note = S.sel != null ? L(`${hexName(S.sel)} 在第 ${ks} 层，6 个邻卦各差一爻：琥珀色的边有 ${ks} 条通向第 ${ks - 1} 层、${6 - ks} 条通向第 ${ks + 1} 层，同一层之间没有边。`, `${hexName(S.sel)} sits in shell ${ks} and its 6 neighbours each differ in one line: ${ks} amber edge${ks === 1 ? '' : 's'} lead to shell ${ks - 1} and ${6 - ks} to shell ${ks + 1}; no edge stays within a shell.`)
        : L('每卦恰有 6 个邻卦：翻转任何一爻。192 条边都在相邻两层之间，所以偶数层与奇数层各 32 卦，边总是从一种颜色连到另一种。', 'Every hexagram has exactly 6 neighbours: flip any one line. All 192 edges run between neighbouring shells, so the even and odd shells hold 32 hexagrams each and every edge joins the two colours.');
      pill1 = 'Q₆ 64'; pill2 = L(`${EDGES.length} 条边`, `${EDGES.length} edges`);
    } else if (S.scene === 'cube' && S.mode === 'palace') {
      const s = Math.min(7, Math.floor(t + 1e-9)), x = WALK[s], shi = SHI[s], yi = ying(shi);
      big = L(`乾宫 · 第 ${s} 步 ${GEN[s][0]} ${hexName(x)}`, `Qián palace · step ${s}, ${GEN[s][1]}: ${hexName(x)}`);
      sub = s === 0 ? L('从乾出发：前五步各变一爻，都走在边上', 'Start at Qián: the first five steps each change one line, along edges')
        : s < 7 ? L(`变第 ${PALACE_MASKS[s] === 8 ? 4 : Math.log2(PALACE_MASKS[s]) + 1} 爻：沿一条边走到相邻一层`, `change line ${PALACE_MASKS[s] === 8 ? 4 : Math.log2(PALACE_MASKS[s]) + 1}: along an edge to a neighbouring shell`)
          : L('归魂：下卦三爻同变，一步跨三层（不是一条边）', 'returning soul: the three lower lines change at once, three shells in one step (not an edge)');
      rows([['roAside', L('京房八宫', 'Jīng Fáng'), 'Jīng Fáng'], ['roKeyT', '当前一卦', 'Current hexagram'], ['roAT', '六爻 x₁…x₆', 'Lines x₁…x₆'], ['roBT', '本步变的爻', 'Lines changed in this step'], ['roCT', '离乾几爻', 'Lines away from Qián'], ['roDT', '世爻 / 应爻 · 两爻异或', 'World / response line · their XOR'], ['roET', '上下卦相差几爻', 'Lines in which the lower and upper trigrams differ']]);
      $('roKey').textContent = hexName(x); $('roKeySub').textContent = ` · ${L(GEN[s][0], GEN[s][1])}`;
      $('roA').textContent = word(x, 6);
      $('roB').textContent = s === 0 ? '—' : setStr(SIX.filter((i) => bit(PALACE_MASKS[s], i)).map((i) => i + 1));
      $('roC').textContent = `${hd(63, x)}`;
      $('roD').textContent = `${shi} / ${yi} · ${bit(x, shi - 1)} ⊕ ${bit(x, yi - 1)} = ${bit(x, shi - 1) ^ bit(x, yi - 1)}`;
      $('roE').textContent = `${hd(lower(x), upper(x))}`;
      note = L('一世到五世依次变初、二、三、四、五爻，每步都是超立方的一条边，离乾卦的爻数一路加到 5；游魂把第四爻变回，归魂把下卦三爻一起变回，离乾只剩 1 爻。', 'The first to fifth generations change lines 1 to 5 in turn: each step is an edge of the cube, and the distance from Qián climbs to 5; the wandering soul changes line 4 back, and the returning soul changes the three lower lines back at once, leaving a distance of 1.');
      pill1 = L('8 卦', '8 hexagrams'); pill2 = `d = ${hd(63, x)}`;
    } else if (S.scene === 'cube') {
      const pr = partial(PCENTER, S.lines), s = pr.s, ls = SIX.filter((i) => bit(S.lines, i)).map((i) => i + 1), done = t >= 1.999;
      big = L(`局部开壳层 · 动爻 ${setStr(ls)}`, `Partial shell · moving lines ${setStr(ls)}`);
      sub = done ? L(`模 2 留下 ${pr.total} 卦 = ${s}·${6 - s} + ${s % 2}`, `${pr.total} remain mod 2 = ${s}·${6 - s} + ${s % 2}`) : t < 1 ? L('第一步：从乾翻一个动爻', 'First step: from Qián flip one moving line') : L('第二步：再翻任意一爻，到达次数按模 2 计', 'Second step: flip any line, count arrivals mod 2');
      rows([['roAside', `c = ${L('乾', 'Qián')}`, `c = Qián`], ['roKeyT', '非零的卦', 'Nonzero hexagrams'], ['roAT', '动爻数 s', 'Moving lines s'], ['roBT', 'c 之外非零 = s(6 − s)', 'Nonzero besides c = s(6 − s)'], ['roCT', 'c 处的系数 = s mod 2', 'Coefficient at c = s mod 2'], ['roDT', '两条路相消的二爻变', 'Two-line changes that cancel'], ['roET', '为什么相消', 'Why they cancel']]);
      $('roKey').innerHTML = `${pr.total} <span class="nummark">${pr.total === s * (6 - s) + (s % 2) ? '✓' : '✗'}</span>`; $('roKeySub').textContent = ` = ${s}·${6 - s} + ${s % 2}`;
      $('roA').textContent = `${s}`;
      $('roB').innerHTML = `${pr.outside} <span class="nummark">${pr.outside === s * (6 - s) ? '✓' : '✗'}</span>`;
      $('roC').textContent = `${pr.cnt[PCENTER]} mod 2 = ${pr.centre}`;
      $('roD').textContent = `${pr.cancelled} = C(${s}, 2)`;
      $('roE').innerHTML = L('先翻 i 再翻 j 与先翻 j 再翻 i 到达同一卦，两次相加为 0；翻 i 再翻 i 回到 c。', 'Flipping i then j reaches the same hexagram as j then i, and two arrivals add to 0; flipping i twice returns to c.');
      note = s === 3 && ls.join() === '1,2,3' ? L('下卦三爻动：一动一静的 3 × 3 = 9 卦各被到达一次，留下；下卦内部变两爻的 3 卦各被到达两次，相消；回到乾的 3 条路是奇数，乾也留下：共 10 卦。', 'The three lower lines move: the 3 × 3 = 9 hexagrams with one moving and one resting line are reached once and stay; the 3 that change two lower lines are reached twice and cancel; 3 paths return to Qián, an odd number, so Qián stays too: 10 in all.')
        : L(`一动一静的 ${s} × ${6 - s} 卦各被到达一次；两个动爻的 ${pr.cancelled} 卦各被到达两次，相消；回到中心的路有 ${s} 条，${s % 2 ? '奇数，中心留下' : '偶数，中心相消'}。`, `The ${s} × ${6 - s} hexagrams with one moving and one resting line are reached once; the ${pr.cancelled} with two moving lines are reached twice and cancel; ${s} paths return to the centre, ${s % 2 ? 'an odd number, so it stays' : 'an even number, so it cancels'}.`);
      pill1 = `s = ${s}`; pill2 = L(`${pr.total} 卦`, `${pr.total} nonzero`);
    } else if (S.scene === 'square' && S.smode === 'pairs') {
      const op = OPS[S.op], fixed = ALL.filter((x) => op(x) === x), inv = ALL.every((x) => op(op(x)) === x);
      const pal = ALL.filter(isPal).length, anti = ALL.filter(isAnti).length, pairs = ALL.filter((x) => op(x) > x).length;
      // recover the map from its pairs alone: for an involution the partner of x is the other end of x's pair
      const recovered = ALL.filter((x) => { const cyc = new Set([x, op(x), op(op(x))]); const other = [...cyc].find((y) => y !== x); return (other == null ? x : other) === op(x); }).length;
      big = L(`方图 · ${S.op === 'K' ? '非覆即变 K' : S.op === 'Z' ? '综 Z' : '错 C'}`, `Square · ${S.op === 'K' ? 'K, reverse else complement' : S.op === 'Z' ? 'the reversal Z' : 'the complement C'}`);
      sub = fixed.length ? L(`${fixed.length} 个回文卦倒过来不变，是 Z 的不动点（小圈）`, `${fixed.length} palindromes do not change when reversed: fixed points of Z (small loops)`)
        : L(`${pairs} 对，没有不动点；筹码走到配对再走回来：${S.op}² = 1`, `${pairs} pairs and no fixed point; tokens go to the partner and come back: ${S.op}² = 1`);
      rows([['roAside', 'V₄ = {1, C, Z, CZ}', 'V₄ = {1, C, Z, CZ}'], ['roKeyT', '配对数', 'Pairs'], ['roAT', '回文卦 Z x = x', 'Palindromes Z x = x'], ['roBT', '反回文卦 Z x = C x', 'Antipalindromes Z x = C x'], ['roCT', '其余 · 四卦一组', 'The rest · orbits of four'], ['roDT', '作用两次复原 · 不动点', 'Applied twice · fixed points'], ['roET', '只看配对线还原映射', 'Recovering the map from its pairs alone']]);
      $('roKey').textContent = `${pairs}`; $('roKeySub').textContent = fixed.length ? L(` · ${fixed.length} 个不动点`, ` · ${fixed.length} fixed`) : L(' · 无不动点', ' · no fixed point');
      $('roA').textContent = `${pal}`; $('roB').textContent = `${anti}`;
      $('roC').textContent = `${64 - pal - anti} = 12 × 4`;
      $('roD').innerHTML = `${inv ? `${S.op}² = 1 <span class="nummark">✓</span>` : '✗'} · ${fixed.length}`;
      $('roE').innerHTML = `${recovered}/64 <span class="nummark">${recovered === 64 ? '✓' : '✗'}</span>`;
      note = S.op === 'K' ? L('56 个倒过来不同的卦按综配成 28 对（青色），8 个回文卦按错配成 4 对（品红），共 32 对。K 是对合，每条配对线就是它的一条轨道，只看这些线就能还原 K。', 'The 56 hexagrams that change when reversed pair by reversal into 28 pairs (cyan), the 8 palindromes pair by complement into 4 pairs (magenta): 32 pairs in all. K is an involution, each pair is one of its orbits, and the pairs alone recover K.')
        : S.op === 'Z' ? L('综卦把六爻倒过来：8 个回文卦不动，其余 56 卦配成 28 对。只用综，回文卦配不上对。', 'The reversal turns the six lines upside down: the 8 palindromes stay and the other 56 pair into 28 pairs. With the reversal alone the palindromes find no partner.')
          : L('错卦把每一爻都换成相反：没有不动点，64 卦配成 32 对。它是掩码 111111 的平移，所以作用两次复原。', 'The complement exchanges every line: no fixed point, and the 64 hexagrams pair into 32 pairs. It is the translation by the mask 111111, so applying it twice restores every hexagram.');
      pill1 = '8 × 8'; pill2 = L(`${pairs} 对`, `${pairs} pairs`);
    } else if (S.scene === 'square') {
      const k = Math.min(4, Math.floor(t + 1e-9)), pre = new Map(); for (const x of ALL) pre.set(H(x), (pre.get(H(x)) || 0) + 1);
      const preSizes = [...new Set([...pre.values()])], h3eqh2 = ALL.every((x) => Hk(x, 3) === Hk(x, 2)), h4eqh2 = ALL.every((x) => Hk(x, 4) === Hk(x, 2));
      big = L(`方图 · 互卦 H 作用 ${k} 次`, `Square · nuclear map H applied ${k} time${k === 1 ? '' : 's'}`);
      sub = k <= 2 ? L(`像有 ${IMG[k].length} 卦`, `the image has ${IMG[k].length} hexagrams`) : L('乾、坤不动，既济与未济互换', 'Qián and Kūn stay, Jì Jì and Wèi Jì swap');
      rows([['roAside', 'H = (x₂, x₃, x₄, x₃, x₄, x₅)', 'H = (x₂, x₃, x₄, x₃, x₄, x₅)'], ['roKeyT', '当前的像', 'Current image'], ['roAT', '每个互卦有几个原卦', 'Preimages of each nuclear hexagram'], ['roBT', '|Im H| · |Im H²|', '|Im H| · |Im H²|'], ['roCT', 'H 在最后四卦上', 'H on the last four'], ['roDT', 'H³ = H² ? · H⁴ = H² ?', 'H³ = H² ? · H⁴ = H² ?'], ['roET', '选中的卦 → H → H² → H³', 'Selected → H → H² → H³']]);
      $('roKey').textContent = `${IMG[k].length}`; $('roKeySub').textContent = L(` 卦 · Hᵏ, k = ${k}`, ` hexagrams · Hᵏ, k = ${k}`);
      $('roA').textContent = preSizes.join(', ');
      $('roB').textContent = `${IMG[1].length} · ${IMG[2].length}`;
      const fx = IMG[2].filter((x) => H(x) === x), sw = IMG[2].filter((x) => H(x) !== x && x < H(x));
      $('roC').textContent = `${fx.map(hexName).join(L('、', ', '))} ${L('不动', 'fixed')} · ${sw.map((x) => `${hexName(x)} ⇄ ${hexName(H(x))}`).join(' · ')}`;
      $('roD').innerHTML = `${h3eqh2 ? L('是', 'yes') : L('否', 'no')} · ${h4eqh2 ? L('是', 'yes') : L('否', 'no')}`;
      $('roE').textContent = S.ssel != null ? [0, 1, 2, 3].map((i) => hexName(Hk(S.ssel, i))).join(' → ') : L('点一个卦', 'click a hexagram');
      note = L('H 只看中间四爻：初爻与上爻不同的 4 卦落到同一互卦，64 卦收成 16 卦；再作用一次只剩三、四两爻起作用，收成乾、坤、既济、未济 4 卦。之后乾、坤不动，既济与未济互换：H³ ≠ H²，H⁴ = H²。', 'H only reads the middle four lines: the 4 hexagrams that differ in the bottom and top lines land on one nuclear hexagram, so 64 shrink to 16; once more, only lines 3 and 4 matter, leaving Qián, Kūn, Jì Jì and Wèi Jì. After that Qián and Kūn stay while Jì Jì and Wèi Jì swap: H³ ≠ H², H⁴ = H².');
      pill1 = '8 × 8'; pill2 = `${IMG[k].length}`;
    } else if (S.tmode === 'binary') {
      const n = clamp(Math.floor(t + 1e-9) + 1, 1, NMAX), row = sourceRow(n), edge = R(row), ones = [];
      for (let m = 1; m <= NMAX; m++) if (AVAL[m] === 1) ones.push(m);
      const pow2 = (m) => (m & (m - 1)) === 0, agree = Array.from({ length: NMAX }, (_, i) => (AVAL[i + 1] === 1) === pow2(i + 1)).every(Boolean);
      big = `a(${n}) = ${AVAL[n]}`; sub = L(`${n} 的二进制 ${row.join('')} 的右斜边 ${edge.join('')}，按二进制读回`, `the right edge ${edge.join('')} of ${n} = ${row.join('')} in binary, read back in binary`);
      rows([['roAside', 'a(n) = decode(R(n₂))', 'a(n) = decode(R(n₂))'], ['roKeyT', 'a(n)', 'a(n)'], ['roAT', 'n 的二进制', 'n in binary'], ['roBT', '右斜边', 'Right edge'], ['roCT', 'n 是 2 的幂？', 'Is n a power of 2?'], ['roDT', 'n ≤ 64 中 a(n) = 1 的 n', 'n ≤ 64 with a(n) = 1'], ['roET', '与“n 是 2 的幂”逐一比较', 'Compared with “n is a power of 2”, one n at a time']]);
      $('roKey').textContent = `${AVAL[n]}`; $('roKeySub').textContent = ` · n = ${n}`;
      $('roA').textContent = row.join(''); $('roB').textContent = edge.join('');
      $('roC').textContent = pow2(n) ? L('是', 'yes') : L('否', 'no');
      $('roD').textContent = ones.join(', ');
      $('roE').innerHTML = `${NMAX}/${NMAX} <span class="nummark">${agree ? '✓' : '✗'}</span>`;
      note = L('2 的幂的二进制是 1 后面跟着 0：三角形左斜边全是 1，其余全是 0，右斜边只在顶点处是 1，读回来就是 1。其他 n 的右斜边读回来都大于 1。', 'A power of 2 in binary is a 1 followed by 0s: the left edge of its triangle is all 1s and everything else is 0, so the right edge has a single 1 at the apex and reads back as 1. For every other n the right edge reads back as more than 1.');
      pill1 = `n = ${n}`; pill2 = `a = ${AVAL[n]}`;
    } else {
      const { n, seq } = triangleWords(), k = Math.min(3, Math.floor(t + 1e-9)), back = seq[3].join('') === seq[0].join(''), O = n === 3 ? ORB3 : ORB6;
      const nameOf = (w) => (n === 3 ? triName(fromList(w)) : hexName(fromList(w)));
      // a permutation with the same orbits: R² (= R⁻¹) — the same as R only when R² = 1
      let same = 0; for (let x = 0; x < 1 << n; x++) if (Rint(Rint(x, n), n) === Rint(x, n)) same++;
      big = L(`异或三角形 · R 作用 ${k} 次：${nameOf(seq[k])}`, `XOR triangle · R applied ${k} time${k === 1 ? '' : 's'}: ${nameOf(seq[k])}`);
      sub = k === 3 ? L('转了三次，回到起点：R³(w) = w', 'Three turns, back to the start: R³(w) = w') : L('右斜边从右上角读到顶点，转 120° 后成为新的顶行', 'The right edge, read from the top-right corner to the apex, becomes the new top row after a 120° turn');
      rows([['roAside', 'R = rightEdge', 'R = rightEdge'], ['roKeyT', 'R³(w) = w', 'R³(w) = w'], ['roAT', 'w', 'w'], ['roBT', 'R(w)', 'R(w)'], ['roCT', 'R²(w)', 'R²(w)'], ['roDT', `R 在全部 ${2 ** n} 个上的轨道`, `Orbits of R on all ${2 ** n}`], ['roET', 'R² 与 R 轨道相同，却不是同一个映射', 'R² has the same orbits as R, yet is a different map']]);
      $('roKey').innerHTML = `${back ? L('成立', 'holds') : L('不成立', 'fails')} <span class="nummark">${back ? '✓' : '✗'}</span>`; $('roKeySub').textContent = ` · ${nameOf(seq[0])}`;
      $('roA').textContent = `${seq[0].join('')} ${nameOf(seq[0])}`; $('roB').textContent = `${seq[1].join('')} ${nameOf(seq[1])}`; $('roC').textContent = `${seq[2].join('')} ${nameOf(seq[2])}`;
      $('roD').textContent = L(`${O.fixed.length} 个不动 + ${O.cycles.length} 个三循环`, `${O.fixed.length} fixed + ${O.cycles.length} three-cycles`);
      $('roE').textContent = L(`R² 与 R 只在 ${same} 个不动点上一致：三阶置换不能由轨道决定`, `R² agrees with R only on the ${same} fixed points: a permutation of order three is not determined by its orbits`);
      note = n === 6 && fromList(seq[0]) === 7 ? L('泰 111000 的三角形：右斜边读出 000110，是萃；萃的右斜边读出 011001，是蛊；蛊的右斜边读出 111000，又回到泰。', 'The triangle of Tài 111000: its right edge reads 000110, Cuì; the right edge of Cuì reads 011001, Gǔ; the right edge of Gǔ reads 111000, Tài again.')
        : n === 3 ? L(`八卦在 R 下：坤 000 与坎 010 不动，艮→乾→震→艮、巽→离→兑→巽 两个三循环。转三次，每个三角形都回到原样。`, 'The trigrams under R: Kūn 000 and Kǎn 010 stay, while Gèn → Qián → Zhèn → Gèn and Xùn → Lí → Duì → Xùn are two three-cycles. Three turns bring every triangle back.')
          : L('转 120° 的三角形正好是右斜边的异或三角形；转三次回到原位，所以 R 作用三次复原。', 'The triangle turned by 120° is exactly the XOR triangle of its right edge; three turns bring it back, so R applied three times restores the word.');
      pill1 = `L = ${n}`; pill2 = back ? 'R³ = id' : '—';
    }
    $('hudBig').textContent = big; $('hudSub').innerHTML = sub; $('roNote').innerHTML = note;
    // a sentence in the wide readout reads in the body face; words, sets and numbers stay in the data face
    $('roE').classList.toggle('prose', S.scene === 'cube' ? S.mode === 'partial' : S.scene === 'triangle' && S.tmode !== 'binary');
    $('pillSize').querySelector('strong').textContent = pill1; $('pillVerdict').querySelector('strong').textContent = pill2;
    const leg = LEGEND[modeKey()].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawStrip(); }, [$('stage'), $('plot')]);

  /* ---------- the rail and the scenes ---------- */
  const RAIL = { layers: [6, 1.1], palace: [7, 0.9], partial: [2, 0.55], pairs: [2, 0.5], nuclear: [4, 0.55], six: [3, 0.42], three: [3, 0.42], binary: [NMAX - 1, 7] };
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 6, rate: 1.1, step: 1,
    // (the label is first drawn while the clock is being built, so it reads t and the page state, never the clock)
    format: (t) => {
      const m = S.scene === 'cube' ? S.mode : S.scene === 'square' ? S.smode : S.tmode, f = Math.floor(t + 1e-9);
      if (m === 'layers') return `k ≤ ${Math.min(6, f)} <small>/ 6</small>`;
      if (m === 'palace') return `${L(`第 ${Math.min(7, f)} 步`, `step ${Math.min(7, f)}`)} <small>/ 7</small>`;
      if (m === 'partial') return `${L(`第 ${t < 1 ? 1 : 2} 步`, `step ${t < 1 ? 1 : 2}`)} <small>/ 2</small>`;
      if (m === 'pairs') return `${S.op} × ${t.toFixed(1)} <small>/ 2</small>`;
      if (m === 'nuclear') return `H × ${Math.min(4, f)} <small>/ 4</small>`;
      if (m === 'binary') return `n = ${clamp(f + 1, 1, NMAX)} <small>/ ${NMAX}</small>`;
      return `R × ${Math.min(3, f)} <small>/ 3</small>`;
    },
    onChange: () => paint()
  });
  function syncModes() {
    const active = new Set([S.mode, S.smode, S.tmode]);
    document.querySelectorAll('[data-modes]').forEach((el) => { el.hidden = !el.dataset.modes.split(' ').some((m) => active.has(m)); });
  }
  function setRail(t) {
    const [max, rate] = RAIL[modeKey()];
    clock.pause(); clock.rate = rate; clock.step = 1; clock.setMax(max, true); clock.set(t == null ? 0 : clamp(t, 0, max));
  }
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    syncModes(); setRail(t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); paint(); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); S.mode = v; syncModes(); setRail(v === 'layers' ? 6 : 0); paint(); });
  const centerChips = kit.chips($('centerChips'), 'center', (v) => { leave(); S.center = Number(v); paint(); });
  const smodeChips = kit.chips($('smodeChips'), 'smode', (v) => { leave(); S.smode = v; syncModes(); setRail(0); paint(); });
  const opChips = kit.chips($('opChips'), 'op', (v) => { leave(); S.op = v; setRail(0); paint(); });
  const tmodeChips = kit.chips($('tmodeChips'), 'tmode', (v) => { leave(); S.tmode = v; syncModes(); setRail(0); paint(); });
  const wordChips = kit.chips($('wordChips'), 'word', (v) => { leave(); S.w6 = Number(v); setRail(0); paint(); });
  const triChips = kit.chips($('triChips'), 'tri', (v) => { leave(); S.w3 = Number(v); setRail(0); paint(); });
  const syncLines = () => $('lineToggles').querySelectorAll('[data-line]').forEach((b) => b.setAttribute('aria-pressed', String(!!bit(S.lines, Number(b.dataset.line) - 1))));
  $('lineToggles').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-line]'); if (!b) return;
    leave(); S.lines ^= 1 << (Number(b.dataset.line) - 1); syncLines(); setRail(2); paint();
  });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('cube'); paint(); }, 2: () => { leave(); setScene('square'); paint(); }, 3: () => { leave(); setScene('triangle'); paint(); } });

  /** Pointer on the stage: a hexagram of the cube (select it), a line of the partial shell (toggle it), a cell of the
      square (select it), a cell of the top row of the triangle (flip it) or an n of the binary strip. */
  function pickAt(ev) {
    const b = $('cv').getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    const near = (list) => { let best = null, bd = Infinity; for (const q of list || []) { const d = Math.hypot(q.p[0] - x, q.p[1] - y); if (d <= Math.max(q.r + 4, 10) && d < bd) { bd = d; best = q; } } return best; };
    if (S.scene === 'cube' && S.mode === 'partial') {
      const hit = near(geo.partial && geo.partial.lines);
      if (hit) { leave(); S.lines ^= 1 << hit.i; syncLines(); setRail(2); paint(); }
      return;
    }
    if (S.scene === 'cube') {
      if (S.mode === 'palace') return;
      const hit = near(geo.cube); leave(); S.sel = hit && hit.x !== S.sel ? hit.x : null; paint(); return;
    }
    if (S.scene === 'square') { const hit = near(geo.square); leave(); S.ssel = hit && hit.x !== S.ssel ? hit.x : null; paint(); return; }
    if (S.tmode === 'binary') {
      const st = geo.strip; if (!st || y < st.y0 - 6 || y > st.y1 + 6) return;
      const n = Math.round((x - st.X(0)) / (st.X(1) - st.X(0))); if (n >= 1 && n <= NMAX) { leave(); clock.pause(); clock.set(n - 1); }
      return;
    }
    const T = geo.tri; if (!T) return;
    if (!T.still) { clock.pause(); clock.set(Math.round(clock.t)); return; }
    const hit = T.cells.map((c) => ({ ...c, r: T.cr })).find((c) => Math.hypot(c.p[0] - x, c.p[1] - y) <= T.cr + 3);
    if (!hit) return;
    leave();
    const { seq } = triangleWords(), cur = seq[T.k].slice(); cur[hit.j] ^= 1;
    // the new word becomes the start; its chip lights up if it has one
    if (S.tmode === 'three') { S.w3 = fromList(cur); triChips.set(String(S.w3), true); } else { S.w6 = fromList(cur); wordChips.set(String(S.w6), true); }
    setRail(0); paint();
  }
  $('cv').addEventListener('pointerdown', (ev) => { if (ev.button === 0) pickAt(ev); });

  /* ---------- experiment cards ---------- */
  // a card that plays declares its still: the frame of the cover and of the figure a chapter cites
  const PRESETS = {
    shells: { scene: 'cube', mode: 'layers', center: 0, sel: 7, play: true, still: 6 },
    palace: { scene: 'cube', mode: 'palace', play: true, still: 7 },
    cancel: { scene: 'cube', mode: 'partial', lines: 0b000111, play: true, still: 2 },
    pairs: { scene: 'square', smode: 'pairs', op: 'K', play: true, still: 1 },
    nuclear: { scene: 'square', smode: 'nuclear', play: true, still: 3 },
    trigrams: { scene: 'triangle', tmode: 'three', w3: 4, play: true, still: 3 },
    tai: { scene: 'triangle', tmode: 'six', w6: 7, play: true, still: 3 },
    power: { scene: 'triangle', tmode: 'binary', play: true, still: 15 }
  };
  const NOTES = {
    shells: ['以坤为中心，时间轴一层层点亮：与坤相差 k 爻的卦有 C(6, k) 个，1、6、15、20、15、6、1，合计 64。琥珀色是泰的 6 条边：每卦恰有 6 个邻卦，192 条边都连接相邻两层。', 'With Kūn at the centre the rail lights the shells one by one: C(6, k) hexagrams differ from Kūn in k lines, 1, 6, 15, 20, 15, 6, 1, 64 in all. Amber marks the 6 edges of Tài: every hexagram has exactly 6 neighbours, and all 192 edges join neighbouring shells.'],
    palace: ['京房乾宫：乾、姤、遁、否、观、剥、晋、大有。前五步各变一爻，沿边走到下一层；游魂把第四爻变回；归魂下卦三爻一起变，从第 4 层跳回第 1 层，这一步不是边。', 'The Qián palace of Jīng Fáng: Qián, Gòu, Dùn, Pǐ, Guān, Bō, Jìn, Dà Yǒu. The first five steps each change one line, along an edge to the next shell; the wandering soul changes line 4 back; the returning soul changes the three lower lines at once, jumping from shell 4 back to shell 1, and that step is not an edge.'],
    cancel: ['以乾为中心、下卦三爻为动爻：先翻一个动爻，再翻任意一爻。一动一静的 9 卦各到一次，留下；下卦内变两爻的 3 卦各到两次，模 2 相消；回到乾的 3 条路是奇数，乾留下。共 9 + 1 = 10 卦。', 'Centre Qián, the three lower lines moving: flip one moving line, then any line. The 9 hexagrams with one moving and one resting line are reached once and stay; the 3 that change two lower lines are reached twice and cancel mod 2; 3 paths return to Qián, an odd number, so Qián stays. 9 + 1 = 10 in all.'],
    pairs: ['非覆即变：倒过来不同的 56 卦按综配成 28 对（青色），8 个回文卦按错配成 4 对（品红）。筹码走到配对的另一端，再走一次就回来：K² = 1。', 'Reverse, else complement: the 56 hexagrams that change when reversed pair by reversal into 28 pairs (cyan), and the 8 palindromes pair by complement into 4 pairs (magenta). Tokens go to the other end of their pair, and once more brings them back: K² = 1.'],
    nuclear: ['互卦只看中间四爻：64 卦的筹码先聚到 16 卦，再聚到乾、坤、既济、未济 4 卦。第三次作用时乾、坤不动，既济与未济的筹码互换位置。', 'The nuclear map reads only the middle four lines: the tokens of the 64 hexagrams gather on 16, then on the four Qián, Kūn, Jì Jì and Wèi Jì. At the third application Qián and Kūn stay, and the tokens of Jì Jì and Wèi Jì change places.'],
    trigrams: ['艮 001 的三角形右斜边读出 111，是乾；乾读出 100，是震；震读出 001，回到艮。坤与坎不动，巽、离、兑是另一个三循环。', 'The right edge of the triangle of Gèn 001 reads 111, Qián; Qián reads 100, Zhèn; Zhèn reads 001, Gèn again. Kūn and Kǎn stay, and Xùn, Lí, Duì form the other three-cycle.'],
    tai: ['泰 111000 的六层异或三角形：右斜边是 000110，萃；转一次以后的三角形正是萃的三角形。再转两次依次经过蛊，回到泰。', 'The six-row XOR triangle of Tài 111000: its right edge is 000110, Cuì, and the triangle after one turn is exactly the triangle of Cuì. Two more turns pass through Gǔ and return to Tài.'],
    power: ['时间轴让 n 从 1 走到 64。16 = 10000₂ 的右斜边是 00001，读回来是 1；下方的格子里 a(n) = 1 的只有 1、2、4、8、16、32、64。', 'The rail runs n from 1 to 64. The right edge of 16 = 10000₂ is 00001, which reads back as 1; in the cells below, a(n) = 1 only at 1, 2, 4, 8, 16, 32 and 64.']
  };
  // A cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above.
  const FIGURE_NOTES = {
    shells: ['七层 1、6、15、20、15、6、1；泰的 6 条边连到相邻两层。', 'Seven shells 1, 6, 15, 20, 15, 6, 1; the 6 edges of Tài reach the neighbouring shells.'],
    palace: ['乾宫八卦：五步沿边，游魂回一步，归魂一跳三爻。', 'The Qián palace: five steps along edges, one back, then three lines at once.'],
    cancel: ['下卦三爻动：9 卦留下、3 卦相消、乾留下，共 10 卦。', 'Lower lines moving: 9 stay, 3 cancel, Qián stays: 10 in all.'],
    pairs: ['28 对综（青色）加 4 对错（品红），K² = 1。', '28 reversal pairs (cyan) and 4 complement pairs (magenta), K² = 1.'],
    nuclear: ['64 → 16 → 4，然后既济与未济互换。', '64 → 16 → 4, then Jì Jì and Wèi Jì swap.'],
    trigrams: ['艮 → 乾 → 震 → 艮；坤与坎不动。', 'Gèn → Qián → Zhèn → Gèn; Kūn and Kǎn stay.'],
    tai: ['泰 → 萃 → 蛊 → 泰：转三次复原。', 'Tài → Cuì → Gǔ → Tài: three turns restore it.'],
    power: ['a(n) = 1 恰在 1、2、4、8、16、32、64。', 'a(n) = 1 exactly at 1, 2, 4, 8, 16, 32, 64.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.mode) { S.mode = p.mode; modeChips.set(p.mode, true); }
    if (p.center != null) { S.center = p.center; centerChips.set(String(p.center), true); }
    S.sel = p.sel == null ? null : p.sel;
    if (p.lines != null) { S.lines = p.lines; syncLines(); }
    if (p.smode) { S.smode = p.smode; smodeChips.set(p.smode, true); }
    if (p.op) { S.op = p.op; opChips.set(p.op, true); }
    S.ssel = null;
    if (p.tmode) { S.tmode = p.tmode; tmodeChips.set(p.tmode, true); }
    if (p.w6 != null) { S.w6 = p.w6; wordChips.set(String(p.w6), true); }
    if (p.w3 != null) { S.w3 = p.w3; triChips.set(String(p.w3), true); }
    setScene(p.scene, 0);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play) { paint(); return; }
    if (TRV.still || (booting && !TRV.embed)) { clock.set(p.still === 'end' ? clock.max : p.still); paint(); return; }
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、换视图、点卦、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes and views, click hexagrams, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  const vp = (p) => { const b = $('cv').getBoundingClientRect(); return { x: b.left + p[0], y: b.top + p[1] }; };
  window.HEXCUBE_DEBUG = {
    get state() {
      const t = clock.t, base = { scene: S.scene, mode: modeKey(), t, max: clock.max, playing: clock.playing, preset: cards.current };
      if (S.scene === 'cube' && S.mode === 'layers') return { ...base, center: S.center, sel: S.sel, degree: DEGREE.slice(), edges: EDGES.length, shells: shellSizes(S.center), even: ALL.filter((x) => hd(S.center, x) % 2 === 0).length, neighbours: S.sel == null ? null : nbrs(S.sel), supports: S.sel == null ? null : nbrs(S.sel).map(support), support: S.sel == null ? null : support(S.sel) };
      if (S.scene === 'cube' && S.mode === 'palace') { const s = Math.min(7, Math.floor(t + 1e-9)); return { ...base, walk: WALK.slice(), step: s, names: WALK.map((x) => hexPair(x)[0]), shi: SHI[s], ying: ying(SHI[s]), current: WALK[s] }; }
      if (S.scene === 'cube') { const pr = partial(PCENTER, S.lines); return { ...base, centre: PCENTER, lines: SIX.filter((i) => bit(S.lines, i)).map((i) => i + 1), s: pr.s, outside: pr.outside, total: pr.total, centreCoef: pr.centre, cancelled: pr.cancelled, nonzero: pr.nonzero.slice() }; }
      if (S.scene === 'square' && S.smode === 'pairs') { const op = OPS[S.op]; return { ...base, op: S.op, image: ALL.map(op), sel: S.ssel }; }
      if (S.scene === 'square') return { ...base, images: IMG.map((s) => s.slice()), H: ALL.map(H), sel: S.ssel, k: Math.min(4, Math.floor(t + 1e-9)) };
      if (S.tmode === 'binary') { const n = clamp(Math.floor(t + 1e-9) + 1, 1, NMAX); return { ...base, n, row: sourceRow(n), edge: R(sourceRow(n)), a: AVAL[n], values: AVAL.slice(1) }; }
      const { n, seq } = triangleWords(); return { ...base, n, seq: seq.map((w) => w.slice()), k: Math.min(3, Math.floor(t + 1e-9)), start: n === 3 ? S.w3 : S.w6, fixed: (n === 3 ? ORB3 : ORB6).fixed.slice(), cycles: (n === 3 ? ORB3 : ORB6).cycles.map((c) => c.slice()) };
    },
    seek: (t) => { clock.pause(); clock.set(t); },
    scene: (sc, t) => { setScene(sc, t); paint(); },
    /** Viewport coordinates for pointer tests. */
    point: {
      hexagram: (x) => { const q = (geo.cube || geo.square || []).find((p) => p.x === x); return q ? vp(q.p) : null; },
      line: (i) => { const q = geo.partial && geo.partial.lines[i - 1]; return q ? vp(q.p) : null; },
      top: (j) => { const q = geo.tri && geo.tri.cells.find((c) => c.j === j); return q ? vp(q.p) : null; },
      n: (n) => (geo.strip ? vp([geo.strip.X(n), (geo.strip.y0 + geo.strip.y1) / 2]) : null)
    }
  };
  /** Cover: the shells around Kūn, all lit, with the six edges of Tài. */
  window.TRV_THUMB = () => { clock.pause(); S.mode = 'layers'; S.center = 0; S.sel = 7; setScene('cube', 6); paint.now(); };
  cards.pick(cards.initial('shells'));   // a chapter may cite another card: ::: {.viz src="hexagram-cube" preset="tai"}
  booting = false;
  paint();
})();
