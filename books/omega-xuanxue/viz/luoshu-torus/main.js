/* LUOSHU//TORUS · 洛书环面: the Lo Shu square tiled over the plane, in three scenes.
   · nine   a 3 × 3 window on the tiled plane and its twelve lines: 3 rows, 3 columns, the 2 diagonals through the
            centre and 4 wrap-around diagonals that leave the window by one cell. Written as v = 3A + B + 1, every line
            sums to zero mod 3 in (A, B); as integers only the eight lines through the centre sum to 15, and only with
            the window on 5;
   · eight  the images of the Lo Shu under the eight symmetries of the square, and the search through all 9!
            arrangements of 1 … 9 for the ones whose eight lines all sum to 15;
   · torus  a pattern with horizontal period n and vertical period m, then made invariant under an axis swap: its
            classes by union-find on the torus of side lcm(n, m), and the Euclidean chain of periods down to gcd(n, m).
   Every number on the page is computed here. Colours: cyan a line summing to 15 or a period that holds, magenta a
   line that does not, amber the window, the newest square or the current period. Read-only probe: LS_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const mod = (a, m) => ((a % m) + m) % m;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const lcm = (a, b) => (a / gcd(a, b)) * b;
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** Font size at most `size` that fits every string of the list into `room` pixels (never below `min`). */
  const fitSize = (ctx, list, size, room, min, f) => {
    ctx.font = `${size}px ${face(f)}`; const w = Math.max(...list.map((s) => ctx.measureText(s).width));
    return clamp(w > room ? (size * room) / w : size, min, size);
  };

  /* ---------- the Lo Shu on the plane ---------- */
  const LS = [[4, 9, 2], [3, 5, 7], [8, 1, 6]];
  /** The number in plane cell (r, c): row r counted downwards, column c rightwards, 5 at (0, 0); period 3 both ways.
      Internal only. The reader sees the book's centred coordinates (i, j) = (−r, −c): i grows upwards, j leftwards,
      so that v = 3A + B + 1 with A = (i − j + 1) mod 3 and B = (i + j + 1) mod 3 (9 at (1, 0), 3 at (0, 1)). */
  const val = (i, j) => LS[mod(i + 1, 3)][mod(j + 1, 3)];
  const bookIJ = ([r, c]) => [0 - r, 0 - c];
  /** The two ternary digits of v = 3A + B + 1. */
  const AB = (v) => [Math.floor((v - 1) / 3), (v - 1) % 3];
  /** The twelve lines of AG(2, 3), as offsets (row, column) from the window centre. The wrap-around ones are straight in
      the plane and leave the window by one cell; that cell carries the same number as its twin three cells away. Their
      names use the book's (i, j) = (−row, −column): i − j = column − row, i + j = −(row + column). */
  const LINES = [
    { kind: 'row', cells: [[-1, -1], [-1, 0], [-1, 1]], name: ['上行', 'top row'] },
    { kind: 'row', cells: [[0, -1], [0, 0], [0, 1]], name: ['中行', 'middle row'] },
    { kind: 'row', cells: [[1, -1], [1, 0], [1, 1]], name: ['下行', 'bottom row'] },
    { kind: 'col', cells: [[-1, -1], [0, -1], [1, -1]], name: ['左列', 'left col.'] },
    { kind: 'col', cells: [[-1, 0], [0, 0], [1, 0]], name: ['中列', 'mid col.'] },
    { kind: 'col', cells: [[-1, 1], [0, 1], [1, 1]], name: ['右列', 'right col.'] },
    { kind: 'diag', cells: [[-1, -1], [0, 0], [1, 1]], name: ['主对角', 'diagonal'] },
    { kind: 'diag', cells: [[-1, 1], [0, 0], [1, -1]], name: ['副对角', 'anti-diag.'] },
    { kind: 'wrap', cells: [[-1, 0], [0, 1], [1, 2]], name: ['i−j≡+1', 'i−j≡+1'] },
    { kind: 'wrap', cells: [[-1, -2], [0, -1], [1, 0]], name: ['i−j≡−1', 'i−j≡−1'] },
    { kind: 'wrap', cells: [[-1, 0], [0, -1], [1, -2]], name: ['i+j≡+1', 'i+j≡+1'] },
    { kind: 'wrap', cells: [[-1, 2], [0, 1], [1, 0]], name: ['i+j≡−1', 'i+j≡−1'] }
  ];
  function lineAt(c, ln) {
    const cells = ln.cells.map(([di, dj]) => [c[0] + di, c[1] + dj]), vs = cells.map(([i, j]) => val(i, j)), ab = vs.map(AB);
    const sum = vs[0] + vs[1] + vs[2], sA = ab[0][0] + ab[1][0] + ab[2][0], sB = ab[0][1] + ab[1][1] + ab[2][1];
    return { ln, cells, vs, sum, sA, sB, zero: sA % 3 === 0 && sB % 3 === 0 };
  }
  const linesAt = (c) => LINES.map((ln) => lineAt(c, ln));
  const OFFS = []; for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) OFFS.push([di, dj]);
  const posKey = ([di, dj]) => mod(di + 1, 3) * 3 + mod(dj + 1, 3);       // the window position 0 … 8, row by row
  const LINE_SETS = new Set(LINES.map((ln) => ln.cells.map(posKey).sort((a, b) => a - b).join(',')));
  /** All C(9, 3) = 84 triples of window cells: collinear (one of the twelve lines) against zero sum of (A, B) mod 3. */
  function triples(c) {
    const ab = OFFS.map(([di, dj]) => AB(val(c[0] + di, c[1] + dj))), q = OFFS.map(posKey);
    let total = 0, coll = 0, zero = 0, agree = 0;
    for (let x = 0; x < 9; x++) for (let y = x + 1; y < 9; y++) for (let z = y + 1; z < 9; z++) {
      const isLine = LINE_SETS.has([q[x], q[y], q[z]].sort((a, b) => a - b).join(','));
      const isZero = (ab[x][0] + ab[y][0] + ab[z][0]) % 3 === 0 && (ab[x][1] + ab[y][1] + ab[z][1]) % 3 === 0;
      total++; coll += isLine; zero += isZero; agree += isLine === isZero;
    }
    return { total, coll, zero, agree, distinct: new Set(ab.map((p) => p.join(','))).size };
  }
  const windowAt = (c) => [-1, 0, 1].map((di) => [-1, 0, 1].map((dj) => val(c[0] + di, c[1] + dj)));
  /** The window positions (one per class mod 3) whose eight lines through the centre all sum to 15. */
  const MAGIC_CENTRES = OFFS.filter((c) => LINES.slice(0, 8).every((ln) => lineAt(c, ln).sum === 15));

  /* ---------- the eight symmetries of the square, and the search through 9! ---------- */
  const TF = [
    { fn: (M, r, c) => M[r][c], col: 0, row: 0, name: ['原样', 'as is'] },
    { fn: (M, r, c) => M[r][2 - c], col: 0, row: 1, name: ['左右翻', 'flip left–right'] },
    { fn: (M, r, c) => M[c][2 - r], col: 1, row: 0, name: ['左转 90°', 'turn 90° left'] },
    { fn: (M, r, c) => M[c][r], col: 1, row: 1, name: ['沿主对角线翻', 'flip on the diagonal'] },
    { fn: (M, r, c) => M[2 - r][2 - c], col: 2, row: 0, name: ['转 180°', 'turn 180°'] },
    { fn: (M, r, c) => M[2 - r][c], col: 2, row: 1, name: ['上下翻', 'flip top–bottom'] },
    { fn: (M, r, c) => M[2 - c][r], col: 3, row: 0, name: ['右转 90°', 'turn 90° right'] },
    { fn: (M, r, c) => M[2 - c][2 - r], col: 3, row: 1, name: ['沿副对角线翻', 'flip on the anti-diagonal'] }
  ];
  const sq = (M) => M.map((r) => r.join('')).join('/');
  const IMAGES = TF.map((t) => [0, 1, 2].map((r) => [0, 1, 2].map((c) => t.fn(LS, r, c))));
  const L8 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  /** Every arrangement of 1 … 9 in the 3 × 3 square (Heap's algorithm): how many of its eight lines sum to 15. */
  const SEARCH = (() => {
    const a = [1, 2, 3, 4, 5, 6, 7, 8, 9], hist = new Array(9).fill(0), magic = [], c = new Array(9).fill(0);
    let count = 0, diag7 = 0, tri7 = 0;
    const visit = () => {
      count++; let h = 0;
      for (const [x, y, z] of L8) if (a[x] + a[y] + a[z] === 15) h++;
      hist[h]++; if (h === 8) magic.push(`${a[0]}${a[1]}${a[2]}/${a[3]}${a[4]}${a[5]}/${a[6]}${a[7]}${a[8]}`);
      if (h === 7) {   // which line misses, and is its sum three times the centre?
        const miss = L8.findIndex(([x, y, z]) => a[x] + a[y] + a[z] !== 15), [x, y, z] = L8[miss];
        if (miss >= 6) diag7++;
        if (a[x] + a[y] + a[z] === 3 * a[4]) tri7++;
      }
    };
    visit();
    let i = 1;
    while (i < 9) {
      if (c[i] < i) { const j = i % 2 ? c[i] : 0; const t = a[j]; a[j] = a[i]; a[i] = t; visit(); c[i]++; i = 1; } else { c[i] = 0; i++; }
    }
    return { count, hist, magic: magic.sort(), diag7, tri7 };
  })();
  const IMAGE_SET = new Set(IMAGES.map(sq));
  const IN_D4 = SEARCH.magic.filter((s) => IMAGE_SET.has(s)).length;
  const CENTRE5 = SEARCH.magic.filter((s) => s[5] === '5').length;

  /* ---------- the rectangular torus ---------- */
  const ACT = { rf: ([x, y]) => [y, x], r: ([x, y]) => [y, -x], r3: ([x, y]) => [-y, x], r3f: ([x, y]) => [-y, -x] };
  /** Classes of the torus ℤ_side × ℤ_side under the given maps (union-find), labelled 0 … count − 1 in order of first cell. */
  function classes(side, maps) {
    const N = side * side, par = new Int32Array(N), id = (x, y) => mod(x, side) * side + mod(y, side);
    for (let i = 0; i < N; i++) par[i] = i;
    const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    for (let x = 0; x < side; x++) for (let y = 0; y < side; y++) for (const f of maps) {
      const [u, v] = f([x, y]), a = find(id(x, y)), b = find(id(u, v));
      if (a !== b) par[Math.max(a, b)] = Math.min(a, b);
    }
    const lab = new Int32Array(N), seen = new Map();
    for (let i = 0; i < N; i++) { const r = find(i); if (!seen.has(r)) seen.set(r, seen.size); lab[i] = seen.get(r); }
    return { side, count: seen.size, at: (x, y) => lab[id(x, y)] };
  }
  /** Is p a period of F (given on an X × Y block that it repeats) horizontally (dir 0) or vertically (dir 1)? */
  function isPeriod(at, X, Y, p, dir) {
    for (let x = 0; x < X; x++) for (let y = 0; y < Y; y++) if (at(x + (dir ? 0 : p), y + (dir ? p : 0)) !== at(x, y)) return false;
    return true;
  }
  const smallestPeriod = (at, X, Y, dir, upTo) => { for (let p = 1; p <= upTo; p++) if (isPeriod(at, X, Y, p, dir)) return p; return upTo; };
  function euclid(n, m) {
    let a = Math.max(n, m), b = Math.min(n, m); const out = a === b ? [a] : [a, b];
    while (b) { [a, b] = [b, a % b]; if (b && b !== out[out.length - 1]) out.push(b); }
    return out;
  }
  const S = { scene: 'nine', c: [0, 0], n: 10, m: 12, act: 'rf' };
  let TOR = null;
  function buildTorus() {
    const { n, m, act } = S, side = lcm(n, m), g = gcd(n, m);
    const big = classes(side, [([x, y]) => [x + n, y], ([x, y]) => [x, y + m], ACT[act]]), small = classes(g, [ACT[act]]);
    const rand = TRV.mulberry32(1009 * n + 31 * m + 7), f = Array.from({ length: n * m }, () => Math.floor(rand() * 4));
    const fAt = (x, y) => f[mod(x, n) * m + mod(y, m)];
    const chain = euclid(n, m), D = clamp(3 * Math.max(n, m), 12, 40), Pmax = clamp(2 * Math.max(n, m), 12, 24);
    const perm = Array.from({ length: Math.max(big.count, 1) }, (_, i) => i);
    for (let i = perm.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    TOR = {
      n, m, act, side, g, big, small, f, fAt, chain, D, Pmax, perm,
      hmin: smallestPeriod(big.at, side, side, 0, side), vmin: smallestPeriod(big.at, side, side, 1, side),
      fH: smallestPeriod(fAt, n, m, 0, n), fV: smallestPeriod(fAt, n, m, 1, m),
      chainOk: chain.map((p) => isPeriod(big.at, side, side, p, 0) && isPeriod(big.at, side, side, p, 1)),
      per: Array.from({ length: Pmax + 1 }, (_, p) => (p === 0 ? null : {
        fh: isPeriod(fAt, n, m, p, 0), fv: isPeriod(fAt, n, m, p, 1), both: isPeriod(big.at, side, side, p, 0) && isPeriod(big.at, side, side, p, 1)
      }))
    };
  }
  buildTorus();
  const actName = (a) => ({ rf: '(x, y) → (y, x)', r: '(x, y) → (y, −x)', r3: '(x, y) → (−y, x)', r3f: '(x, y) → (−y, −x)' })[a];

  /* ---------- the rail ---------- */
  const SC = { nine: { max: () => LINES.length, rate: 1.6 }, eight: { max: () => TF.length, rate: 1.4 }, torus: { max: () => 1 + TOR.chain.length, rate: 0.8 } };
  const k = () => clamp(Math.floor(clock.t + 1e-9), 0, Math.round(clock.max));

  /* ---------- scene nine: the plane, the window, the twelve lines and the ledger ---------- */
  let geo = null;
  function planeGeo(box) {
    const s = Math.min(58, box.h / 7, box.w / 7);
    const R = clamp(2 * Math.floor((box.h / s - 1) / 2) + 1, 7, 9), C = clamp(2 * Math.floor((box.w / s - 1) / 2) + 1, 7, 13);
    const hr = (R - 1) / 2, hc = (C - 1) / 2, ox = box.x + (box.w - C * s) / 2, oy = box.y + (box.h - R * s) / 2;
    return { kind: 'plane', s, R, C, hr, hc, ox, oy, X: (j) => ox + (j + hc + 0.5) * s, Y: (i) => oy + (i + hr + 0.5) * s };
  }
  const lineColor = (x) => (x.sum === 15 ? P.cyan : P.magenta);
  function drawPlane(ctx, g, words) {
    const kk = k(), c = S.c, LL = linesAt(c), s = g.s;
    for (let i = -g.hr; i <= g.hr; i++) for (let j = -g.hc; j <= g.hc; j++) {
      const di = Math.abs(i - c[0]), dj = Math.abs(j - c[1]), inWin = di <= 1 && dj <= 1, near = di <= 2 && dj <= 2, v = val(i, j);
      const x = g.X(j) - s / 2, y = g.Y(i) - s / 2, gap = Math.max(1, s * 0.05);
      if (!words) { ctx.fillStyle = TRV.alpha(P.cyan, (inWin ? 0.05 : 0.02) + v * (inWin ? 0.035 : 0.015)); ctx.fillRect(x + gap / 2, y + gap / 2, s - gap, s - gap); }
      else if (inWin) { ctx.fillStyle = TRV.alpha(P.cyan, 0.06); ctx.fillRect(x + gap / 2, y + gap / 2, s - gap, s - gap); }
      ctx.strokeStyle = TRV.alpha(P.lineHot, inWin ? 0.7 : near ? 0.4 : 0.18); ctx.lineWidth = 1; ctx.strokeRect(x + gap / 2 + 0.5, y + gap / 2 + 0.5, s - gap - 1, s - gap - 1);
    }
    // the lines drawn so far: a stroke through the three centres, a dashed ring on a cell outside the window
    for (let idx = 0; idx < Math.min(kk, LL.length); idx++) {
      const x = LL[idx], col = lineColor(x), [a, , b] = x.cells, ux = (b[1] - a[1]) / 2, uy = (b[0] - a[0]) / 2, ext = 0.36;
      const newest = idx === kk - 1 && clock.playing;
      ctx.save(); ctx.strokeStyle = TRV.alpha(col, newest ? 0.85 : 0.5); ctx.lineWidth = Math.max(2, s * (newest ? 0.13 : 0.09)); ctx.lineCap = 'round';
      if (newest) { ctx.shadowColor = col; ctx.shadowBlur = 10; }
      ctx.beginPath(); ctx.moveTo(g.X(a[1] - ux * ext), g.Y(a[0] - uy * ext)); ctx.lineTo(g.X(b[1] + ux * ext), g.Y(b[0] + uy * ext)); ctx.stroke(); ctx.restore();
      for (const [i, j] of x.cells) if (Math.abs(i - c[0]) > 1 || Math.abs(j - c[1]) > 1) {
        ctx.save(); ctx.strokeStyle = TRV.alpha(col, 0.85); ctx.lineWidth = 1.4; ctx.setLineDash([4, 3]);
        ctx.strokeRect(g.X(j) - s / 2 + 3, g.Y(i) - s / 2 + 3, s - 6, s - 6); ctx.restore();
      }
    }
    if (words) for (let i = -g.hr; i <= g.hr; i++) for (let j = -g.hc; j <= g.hc; j++) {
      const di = Math.abs(i - c[0]), dj = Math.abs(j - c[1]), inWin = di <= 1 && dj <= 1, near = di <= 2 && dj <= 2;
      if (near) { ctx.beginPath(); ctx.arc(g.X(j), g.Y(i), s * 0.24, 0, Math.PI * 2); ctx.fillStyle = TRV.alpha(P.stage, 0.82); ctx.fill(); }   // keep the number readable over the lines
      text(ctx, String(val(i, j)), g.X(j), g.Y(i), inWin ? P.ink : near ? P.dim : P.faint, { size: clamp(s * 0.4, 9, 22), weight: inWin ? 600 : 400 });
    }
    // the window
    ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4; ctx.shadowColor = P.amber; ctx.shadowBlur = 12;
    ctx.strokeRect(g.X(c[1] - 1) - s / 2 + 1, g.Y(c[0] - 1) - s / 2 + 1, 3 * s - 2, 3 * s - 2); ctx.restore();
  }
  /** One ledger entry: a 3 × 3 icon with the line's cells (by window position), the sum and the (A, B) sums. */
  function ledgerEntry(ctx, x, y, w, h, LLi, on, newest) {
    const ic = Math.min(h - 6, 15), cs = ic / 3, col = on ? lineColor(LLi) : P.faint, keys = new Set(LLi.ln.cells.map(posKey));
    for (let q = 0; q < 9; q++) {
      const r = Math.floor(q / 3), cc = q % 3, px = x + cc * cs, py = y + (h - ic) / 2 + r * cs;
      ctx.fillStyle = keys.has(q) ? TRV.alpha(col, on ? 0.85 : 0.3) : TRV.alpha(P.faint, 0.18); ctx.fillRect(px + 0.5, py + 0.5, cs - 1, cs - 1);
    }
    const fs = clamp(h * 0.55, 9, 13), tx = x + ic + 8;
    if (!on) { text(ctx, '·', tx, y + h / 2, P.faint, { size: fs, align: 'left' }); return; }
    const main = `${LLi.vs.join(' + ')} = ${LLi.sum}`, room = w - ic - 8;
    ctx.font = `${fs}px ${face('data')}`; const mw = ctx.measureText(main).width;
    text(ctx, main, tx, y + h / 2, col, { size: fs, align: 'left', weight: newest ? 600 : 400 });
    const tail = `(${LLi.sA}, ${LLi.sB})`;
    ctx.font = `${fs * 0.9}px ${face('data')}`;
    if (mw + ctx.measureText(tail).width + 14 <= room) text(ctx, tail, x + w, y + h / 2, LLi.zero ? P.dim : P.magenta, { size: fs * 0.9, align: 'right' });
  }
  function drawLedger(ctx, box, cols) {
    const kk = k(), LL = linesAt(S.c), rows = Math.ceil(LL.length / cols), head = 18, rh = Math.min(26, (box.h - head) / rows), cw = box.w / cols;
    text(ctx, L('线 · 三数之和 · (ΣA, ΣB)', 'line · sum · (ΣA, ΣB)'), box.x, box.y + 8, P.dim, { size: 10.5, align: 'left', face: 'body' });
    LL.forEach((x, idx) => {
      const cc = Math.floor(idx / rows), r = idx % rows;
      ledgerEntry(ctx, box.x + cc * cw, box.y + head + r * rh, cw - (cols > 1 ? 12 : 0), rh, x, idx < kk, idx === kk - 1);
    });
  }

  /* ---------- scene eight: the D4 images ---------- */
  function drawEight(ctx, box, words) {
    const kk = k(), cw = box.w / 4, lab = words ? 26 : 0, ch = box.h / 2, q = Math.min(cw * 0.8, (ch - lab) * 0.86, 210), cs = q / 3;
    const names = TF.map((t) => L(t.name[0], t.name[1])), ls = words ? fitSize(ctx, names, 12, cw - 10, 8, 'body') : 0;
    TF.forEach((t, idx) => {
      const x0 = box.x + t.col * cw + (cw - q) / 2, y0 = box.y + t.row * ch + (ch - lab - q) / 2, M = IMAGES[idx], on = idx < kk;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        const v = M[r][c], x = x0 + c * cs, y = y0 + r * cs, odd = v % 2 === 1;
        if (on) { ctx.fillStyle = TRV.alpha(odd ? P.cyan : P.faint, odd ? 0.16 : 0.08); ctx.fillRect(x + 1, y + 1, cs - 2, cs - 2); }
        ctx.strokeStyle = TRV.alpha(P.lineHot, on ? 0.6 : 0.2); ctx.lineWidth = 1; ctx.strokeRect(x + 1.5, y + 1.5, cs - 3, cs - 3);
        if (on && words) text(ctx, String(v), x + cs / 2, y + cs / 2, odd ? P.cyan : P.ink, { size: clamp(cs * 0.48, 9, 26), weight: v === 5 ? 700 : 400 });
      }
      if (on && idx === kk - 1) { ctx.save(); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.2; ctx.shadowColor = P.amber; ctx.shadowBlur = 10; ctx.strokeRect(x0 - 2, y0 - 2, q + 4, q + 4); ctx.restore(); }
      if (words) text(ctx, names[idx], x0 + q / 2, y0 + q + 14, on ? P.dim : P.faint, { size: ls, face: 'body' });
    });
  }

  /* ---------- scene torus ---------- */
  const SWATCH = () => [P.cyan, P.magenta, P.blue, P.sigma].flatMap((h) => [[h, 0.6], [h, 0.34], [h, 0.14]]);
  function drawTorus(ctx, box, words) {
    const T = TOR, st = k(), D = T.D, padL = words ? 30 : 0, padT = words ? 18 : 0;
    const s = Math.min((box.w - padL) / D, (box.h - padT) / D), x0 = -Math.floor(D / 2);
    const ox = box.x + padL + (box.w - padL - D * s) / 2, oy = box.y + padT + (box.h - padT - D * s) / 2;
    geo = { kind: 'torus', s, ox, oy, x0, D };
    const sw = SWATCH(), fcol = [[P.cyan, 0.5], [P.magenta, 0.42], [P.blue, 0.5], [P.sigma, 0.16]], gap = s >= 7 ? 1 : 0;
    for (let cx = 0; cx < D; cx++) for (let cy = 0; cy < D; cy++) {
      const x = x0 + cx, y = x0 + cy, [h, a] = st === 0 ? fcol[T.fAt(x, y)] : sw[T.perm[T.big.at(x, y)] % sw.length];
      ctx.fillStyle = TRV.alpha(h, a); ctx.fillRect(ox + cx * s + gap / 2, oy + cy * s + gap / 2, s - gap, s - gap);
    }
    const vlines = (p, color, w, alpha, words) => {
      const labels = words && Math.min(p.x, p.y) * s >= 30;
      ctx.save(); ctx.strokeStyle = TRV.alpha(color, Math.min(p.x, p.y) * s < 30 ? alpha * 0.5 : alpha); ctx.lineWidth = w;
      for (let cx = 0; cx <= D; cx++) if (mod(x0 + cx, p.x) === 0) { const X = ox + cx * s; ctx.beginPath(); ctx.moveTo(X, oy); ctx.lineTo(X, oy + D * s); ctx.stroke(); if (labels && cx < D) text(ctx, String(x0 + cx), X, oy - 9, color, { size: 9.5 }); }
      for (let cy = 0; cy <= D; cy++) if (mod(x0 + cy, p.y) === 0) { const Y = oy + cy * s; ctx.beginPath(); ctx.moveTo(ox, Y); ctx.lineTo(ox + D * s, Y); ctx.stroke(); if (labels && cy < D) text(ctx, String(x0 + cy), ox - 5, Y, color, { size: 9.5, align: 'right' }); }
      ctx.restore();
    };
    if (st <= 1) {   // the n × m grid, with one period box [0, n) × [0, m) drawn firmly
      vlines({ x: T.n, y: T.m }, P.ink, 1.6, 0.75, words);
      const bx = ox + (0 - x0) * s, by = oy + (0 - x0) * s;
      ctx.save(); ctx.strokeStyle = P.ink; ctx.lineWidth = 2.4; ctx.strokeRect(bx, by, Math.min(T.n, D + x0) * s, Math.min(T.m, D + x0) * s); ctx.restore();
    }
    else vlines({ x: T.chain[st - 2], y: T.chain[st - 2] }, P.amber, 1.6, 0.95, words);
    if (st >= 1) {   // the symmetry: its mirror line through cell centres, or the cell its turn fixes
      const cxp = (x) => ox + (x - x0 + 0.5) * s, cyp = (y) => oy + (y - x0 + 0.5) * s, e = x0 + D - 1;
      ctx.save(); ctx.strokeStyle = TRV.alpha(P.ink, 0.85); ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.beginPath();
      if (T.act === 'rf') { ctx.moveTo(cxp(x0), cyp(x0)); ctx.lineTo(cxp(e), cyp(e)); ctx.stroke(); }
      else if (T.act === 'r3f') { const a = Math.max(x0, -e), b = Math.min(e, -x0); ctx.moveTo(cxp(a), cyp(-a)); ctx.lineTo(cxp(b), cyp(-b)); ctx.stroke(); }
      else { ctx.setLineDash([]); ctx.arc(cxp(0), cyp(0), Math.max(5, s * 1.2), 0, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(cxp(0), cyp(0), Math.max(2, s * 0.3), 0, Math.PI * 2); ctx.fillStyle = P.ink; ctx.fill(); }
      ctx.restore();
    }
    ctx.strokeStyle = TRV.alpha(P.lineHot, 0.8); ctx.lineWidth = 1; ctx.strokeRect(ox + 0.5, oy + 0.5, D * s - 1, D * s - 1);
  }

  /* ---------- the stage ---------- */
  function drawStage() {
    const g0 = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g0.ctx, W = g0.W, H = g0.H;
    if (TRV.thumbMode) {   // the cover is wordless: the plane with the window and all twelve lines
      const glow = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, W * 0.6);
      glow.addColorStop(0, TRV.alpha(P.cyan, 0.08)); glow.addColorStop(1, TRV.alpha(P.cyan, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      geo = planeGeo({ x: W * 0.04, y: H * 0.06, w: W * 0.92, h: H * 0.88 });
      drawPlane(ctx, geo, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(16, $('legend').offsetHeight + 18);
    const box = { x: 14, y: top, w: W - 28, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'nine') {
      if (box.w >= 1.25 * box.h) {
        const lw = clamp(box.w * 0.34, 190, 300);
        geo = planeGeo({ x: box.x, y: box.y, w: box.w - lw - 16, h: box.h });
        drawPlane(ctx, geo, true); drawLedger(ctx, { x: box.x + box.w - lw, y: box.y + Math.max(0, (box.h - 18 - 12 * 26) / 2), w: lw, h: Math.min(box.h, 18 + 12 * 26) }, 1);
      } else {
        const cols = box.w >= 520 ? 3 : 2, lh = 18 + Math.ceil(12 / cols) * 21;
        geo = planeGeo({ x: box.x, y: box.y, w: box.w, h: box.h - lh - 10 });
        drawPlane(ctx, geo, true); drawLedger(ctx, { x: box.x, y: box.y + box.h - lh, w: box.w, h: lh }, cols);
      }
    } else if (S.scene === 'eight') { geo = { kind: 'eight' }; drawEight(ctx, box, true); }
    else drawTorus(ctx, box, true);
  }

  /* ---------- the strip ---------- */
  function plotSums(cv) {
    const kk = k(), LL = linesAt(S.c), g = kit.plot(cv, { x: [0, 12], y: [0, 28], pad: [28, 10, 8, 22] }), ctx = g.ctx;
    g.axes({ yTicks: [0, 15, 24] });
    g.hline(15, P.ink, { dash: [4, 3], alpha: 0.6 });
    const room = g.X(1) - g.X(0) - 2, SHORT = [['上', 'top'], ['中', 'mid'], ['下', 'bot'], ['左', 'L'], ['中', 'M'], ['右', 'R'], ['主', 'd'], ['副', 'a'], ['环1', 'w1'], ['环2', 'w2'], ['环3', 'w3'], ['环4', 'w4']];
    let names = LL.map((x) => L(x.ln.name[0], x.ln.name[1])), fs = fitSize(ctx, names, 10, room, 6, 'body');
    if (fs < 8) { names = SHORT.map(([zh, en]) => L(zh, en)); fs = fitSize(ctx, names, 10, room, 6, 'body'); }
    LL.forEach((x, i) => {
      const on = i < kk;
      if (on) g.rect(i + 0.16, 0, i + 0.84, x.sum, lineColor(x), { alpha: 0.7, stroke: i === kk - 1 ? P.amber : null, width: 1.6 });
      else g.rect(i + 0.16, 0, i + 0.84, 0.6, P.faint, { alpha: 0.25 });
      if (on) text(ctx, String(x.sum), g.X(i + 0.5), g.Y(x.sum) - 7, lineColor(x), { size: 10 });
      text(ctx, names[i], g.X(i + 0.5), g.Y(0) + 10, on ? P.dim : P.faint, { size: fs, face: 'body' });
    });
    $('pTitle').textContent = L('十二条线的整数和：虚线是 15', 'Integer sums of the twelve lines: the dashed level is 15');
    const shown = LL.slice(0, kk);
    $('pMeta').textContent = L(`${shown.filter((x) => x.sum === 15).length} / ${kk} 条为 15`, `${shown.filter((x) => x.sum === 15).length} of ${kk} equal 15`);
  }
  function plotHist(cv) {
    const top = Math.ceil(Math.log10(SEARCH.count)), g = kit.plot(cv, { x: [-0.5, 8.5], y: [0, top + 0.6], pad: [44, 10, 8, 20] }), ctx = g.ctx;
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    g.axes({ yTicks: Array.from({ length: top + 1 }, (_, e) => [e, e === 0 ? '1' : e === 1 ? '10' : `10${SUP[e]}`]), xTicks: SEARCH.hist.map((_, h) => [h, String(h)]) });
    SEARCH.hist.forEach((n, h) => {
      if (!n) { text(ctx, '0', g.X(h), g.Y(0) - 7, P.faint, { size: 10 }); return; }
      const y = Math.log10(n);
      g.rect(h - 0.34, 0, h + 0.34, Math.max(y, 0.04), h === 8 ? P.cyan : P.sigma, { alpha: h === 8 ? 0.85 : 0.4 });
      text(ctx, String(n), g.X(h), g.Y(Math.max(y, 0.04)) - 7, h === 8 ? P.cyan : P.dim, { size: 9.5 });
    });
    $('pTitle').textContent = L('9! 种排列：八条线里有几条和为 15（对数纵轴）', '9! arrangements: how many of the eight lines sum to 15 (log scale)');
    $('pMeta').textContent = L(`共 ${SEARCH.count} 种 · 8 条全中：${SEARCH.hist[8]}`, `${SEARCH.count} in all · all eight: ${SEARCH.hist[8]}`);
  }
  function plotPeriods(cv) {
    const T = TOR, st = k(), rowsL = [[L('任意 · 水平', 'any, horiz.'), 'fh', P.sigma], [L('任意 · 竖直', 'any, vert.'), 'fv', P.sigma], [L('对称 · 双向', 'symm., both'), 'both', P.cyan]];
    const c0 = cv.getContext('2d'); c0.font = `10px ${face('body')}`;
    const padL = Math.ceil(Math.max(...rowsL.map((r) => c0.measureText(r[0]).width))) + 14;
    const g = kit.plot(cv, { x: [0.5, T.Pmax + 0.5], y: [0, 3], pad: [padL, 10, 6, 18] }), ctx = g.ctx;
    rowsL.forEach(([name, key, color], r) => {
      const y0 = 2 - r;
      text(ctx, name, g.X(0.5) - 6, g.Y(y0 + 0.5), r === 2 && st === 0 ? P.faint : P.dim, { size: 10, align: 'right', face: 'body' });
      for (let p = 1; p <= T.Pmax; p++) {
        const holds = T.per[p][key], live = !(r === 2 && st === 0);
        g.rect(p - 0.38, y0 + 0.14, p + 0.38, y0 + 0.86, holds ? color : P.faint, { alpha: holds ? (live ? 0.8 : 0.25) : 0.1 });
      }
    });
    for (let j = 0; j < Math.min(T.chain.length, st - 1); j++) {
      const p = T.chain[j]; if (p <= T.Pmax) g.rect(p - 0.46, 0.06, p + 0.46, 0.94, P.amber, { fill: false, stroke: P.amber, width: j === st - 2 ? 2 : 1, strokeAlpha: j === st - 2 ? 1 : 0.5 });
    }
    const every = g.X(2) - g.X(1) < 14 ? 2 : 1;
    for (let p = 1; p <= T.Pmax; p++) if (p % every === 0 || p === 1) text(ctx, String(p), g.X(p), g.Y(0) + 9, P.dim, { size: 9 });
    $('pTitle').textContent = L('哪些 p 是周期', 'Which p are periods');
    $('pMeta').textContent = L(`任意图案：n = ${T.n}、m = ${T.m} 的倍数 · 对称图案：gcd = ${T.g} 的倍数`, `arbitrary: multiples of n = ${T.n}, m = ${T.m} · symmetric: of gcd = ${T.g}`);
  }
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    if (S.scene === 'nine') plotSums($('plot')); else if (S.scene === 'eight') plotHist($('plot')); else plotPeriods($('plot'));
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  function row(cls, dt, dd) { return `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`; }
  const pill = (el, label, value) => { const h = `${label} <strong>${value}</strong>`; if (el._h !== h) { el.innerHTML = h; el._h = h; } };
  function legendItems() {
    if (S.scene === 'nine') return [['cy', '和为 15 的线', 'a line summing to 15'], ['mg', '和不是 15 的线', 'a line not summing to 15'], ['am', '3 × 3 窗口', 'the 3 × 3 window']];
    if (S.scene === 'eight') return [['cy', '奇数：占十字', 'odd numbers: the cross'], ['ik', '偶数：占四角', 'even numbers: the corners'], ['am', '刚加上的一个', 'the one just added']];
    const st = k();
    if (st === 0) return [['ik', `网格：每 ${TOR.n} 列、每 ${TOR.m} 行`, `grid: every ${TOR.n} columns, every ${TOR.m} rows`]];
    const sym = TOR.act === 'rf' || TOR.act === 'r3f' ? ['ik', '虚线：对称轴', 'dashed: the mirror line'] : ['ik', '圆点：旋转中心', 'dot: the centre of the turn'];
    return st === 1 ? [sym, ['ik', `网格：每 ${TOR.n} 列、每 ${TOR.m} 行`, `grid: every ${TOR.n} columns, every ${TOR.m} rows`]] : [sym, ['am', TOR.chain[st - 2] === 1 ? '网格：每一格' : `网格：每 ${TOR.chain[st - 2]} 格`, TOR.chain[st - 2] === 1 ? 'grid: every cell' : `grid: every ${TOR.chain[st - 2]} cells`]];
  }
  function drawText() {
    const kk = k(); let big = '', sub = '', ro = '', note = '';
    if (S.scene === 'nine') {
      const c = S.c, LL = linesAt(c), eight = LL.slice(0, 8), n15 = eight.filter((x) => x.sum === 15).length, tr = triples(c), W3 = windowAt(c);
      const wraps = LL.slice(8).map((x) => x.sum).join(L('、', ', '));
      big = L(`${kk} 条线 · ${LL.slice(0, kk).filter((x) => x.sum === 15).length} 条和为 15`, `${kk} line${kk === 1 ? '' : 's'} · ${LL.slice(0, kk).filter((x) => x.sum === 15).length} sum to 15`);
      const ij = bookIJ(c);
      sub = L(`窗口中心 ${val(c[0], c[1])} · 书中坐标 (i, j) = (${ij[0]}, ${ij[1]}) · ${W3.map((r) => r.join('')).join(' / ')}`, `window centre ${val(c[0], c[1])} · book coordinates (i, j) = (${ij[0]}, ${ij[1]}) · ${W3.map((r) => r.join('')).join(' / ')}`);
      ro += row('key', L('过中心的八条线里和为 15 的', 'Lines through the centre summing to 15'), `<b>${n15} / 8</b>${L(`对角线 ${eight[6].sum}、${eight[7].sum} · 四条环绕线 ${wraps}`, `diagonals ${eight[6].sum}, ${eight[7].sum} · wrap-around lines ${wraps}`)}`);
      ro += row('c', L('十二条线 (ΣA, ΣB) ≡ (0, 0) mod 3', 'Twelve lines with (ΣA, ΣB) ≡ (0, 0) mod 3'), `${LL.filter((x) => x.zero).length} / 12`);
      ro += row('', L('84 个三点组：共线 ⇔ 零和', '84 triples: collinear ⇔ zero sum'), L(`${tr.agree} / ${tr.total} 一致 · 共线 ${tr.coll} · 零和 ${tr.zero}`, `${tr.agree} / ${tr.total} agree · ${tr.coll} collinear · ${tr.zero} zero-sum`));
      ro += row('', L('(A, B) 两两不同的格数', 'Cells with distinct (A, B)'), `${tr.distinct} = 3²`);
      ro += row('', L('9 个窗口位置里八线都是 15 的', 'Window positions (of 9) with all eight lines 15'), `${MAGIC_CENTRES.length} · ${L('中心', 'centre')} ${MAGIC_CENTRES.map(([i, j]) => val(i, j)).join(', ')}`);
      ro += row('wide', L('窗口的 A 与 B（v = 3A + B + 1）', 'A and B in the window (v = 3A + B + 1)'), `A ${W3.map((r) => r.map((v) => AB(v)[0]).join('')).join(' / ')} · B ${W3.map((r) => r.map((v) => AB(v)[1]).join('')).join(' / ')}`);
      note = n15 === 8 ? L(`窗口在 5 上：八条过中心的线都是 15；四条环绕线是 ${wraps}，但模 3 仍然零和。`, `The window is on 5: all eight lines through the centre sum to 15; the wrap-around lines give ${wraps}, yet still sum to zero mod 3.`)
        : L(`窗口不在 5 上：行与列仍是 15，对角线变成 ${eight[6].sum} 和 ${eight[7].sum}；零和不受平移影响。`, `The window is off 5: rows and columns still give 15, the diagonals ${eight[6].sum} and ${eight[7].sum}; the zero sums do not care about the shift.`);
    } else if (S.scene === 'eight') {
      big = L(`${kk} / 8 个对称像`, `${kk} of 8 images`);
      sub = kk ? `${L(TF[kk - 1].name[0], TF[kk - 1].name[1])} · ${sq(IMAGES[kk - 1])}` : L('洛书 492 / 357 / 816', 'Lo Shu 492 / 357 / 816');
      ro += row('key', L('八条线都是 15 的排列', 'Arrangements with all eight lines 15'), `<b>${SEARCH.magic.length}</b>${L(`在全部 ${SEARCH.count} 种排列中`, `out of all ${SEARCH.count} arrangements`)}`);
      ro += row('c', L('其中是洛书的转或翻', 'Of these, turns or flips of the Lo Shu'), `${IN_D4} / ${SEARCH.magic.length}`);
      ro += row('', L('八个对称像两两不同', 'Distinct images under the eight symmetries'), `${IMAGE_SET.size}`);
      ro += row('', L('中心是 5 的幻方', 'Magic squares with 5 in the centre'), `${CENTRE5} / ${SEARCH.magic.length}`);
      ro += row('wide', L(`恰有 7 条为 15 的 ${SEARCH.hist[7]} 种排列：缺的那条`, `The ${SEARCH.hist[7]} arrangements with exactly 7 lines of 15: the missing line`), L(`是对角线 ${SEARCH.diag7} 次 · 和等于 3 × 中心 ${SEARCH.tri7} 次`, `a diagonal ${SEARCH.diag7}× · sum 3 × centre ${SEARCH.tri7}×`));
      note = L('过中心的四条线把每格数一次、中心多数三次：中行 + 中列 + 两条对角线 = 45 + 3 × 中心。行、列和一条对角线都是 15 时，另一条对角线等于 3 × 中心，只有中心是 5 才是 15。', 'The four lines through the centre cover every cell once and the centre three more times: middle row + middle column + both diagonals = 45 + 3 × centre. Once the rows, the columns and one diagonal are 15, the other diagonal is 3 × centre, which is 15 only when the centre is 5.');
    } else {
      const T = TOR, p = kk >= 2 ? T.chain[kk - 2] : null, last = kk === 1 + T.chain.length;
      if (kk === 0) { big = L(`任意的 ${T.n} × ${T.m} 周期图案`, `An arbitrary ${T.n} × ${T.m} periodic pattern`); sub = L(`最小周期：水平 ${T.fH}、竖直 ${T.fV}`, `smallest periods: horizontal ${T.fH}, vertical ${T.fV}`); }
      else if (kk === 1) { big = L(`加上对称 ${actName(T.act)}：${T.big.count} 类`, `With the symmetry ${actName(T.act)}: ${T.big.count} class${T.big.count === 1 ? '' : 'es'}`); sub = L(`在 ${T.side} × ${T.side} 环面上用并查集合并`, `merged by union-find on the ${T.side} × ${T.side} torus`); }
      else { big = last ? `g = gcd(${T.n}, ${T.m}) = ${T.g}` : L(`p = ${p}：两个方向都是周期`, `p = ${p}: a period both ways`); sub = L(`辗转相除 ${T.chain.slice(0, kk - 1).join(' → ')}`, `Euclid ${T.chain.slice(0, kk - 1).join(' → ')}`); }
      const okN = T.chainOk.filter(Boolean).length;
      ro += row('key', L('对称图案的最小周期（水平 × 竖直）', 'Smallest periods of the symmetric pattern (horizontal × vertical)'), `<b>${T.hmin} × ${T.vmin}</b>gcd(${T.n}, ${T.m}) = ${T.g}`);
      ro += row('c', L('辗转相除：每一项都是双向周期', 'Euclidean chain: each term a period both ways'), `${T.chain.join(' → ')} · ${L(`${okN} / ${T.chain.length} 成立`, `${okN} of ${T.chain.length} hold`)}`);
      ro += row('', L(`${T.side} × ${T.side} 环面上的类 · ${T.g} × ${T.g} 小环面上的轨道`, `Classes on the ${T.side} × ${T.side} torus · orbits on the ${T.g} × ${T.g} torus`), `${T.big.count} · ${T.small.count}`);
      ro += row('', L('任意图案的最小周期', 'Smallest periods of the arbitrary pattern'), `${T.fH} × ${T.fV}`);
      ro += row('wide', L('对称', 'Symmetry'), `${T.act}: ${actName(T.act)}`);
      note = kk === 0 ? L('还没有对称：水平只能保证周期 n，竖直只能保证周期 m。', 'No symmetry yet: horizontally only period n is guaranteed, vertically only period m.')
        : L(`对称把水平周期 ${T.n} 搬成竖直周期，把竖直周期 ${T.m} 搬成水平周期；两个方向都有 ${T.n} 和 ${T.m}，于是也有它们的 gcd = ${T.g}。`, `The symmetry carries the horizontal period ${T.n} to a vertical one and the vertical period ${T.m} to a horizontal one; both directions then have ${T.n} and ${T.m}, hence their gcd = ${T.g}.`);
    }
    $('hudBig').textContent = big; $('hudSub').textContent = sub;
    if ($('ro')._h !== ro) { $('ro').innerHTML = ro; $('ro')._h = ro; }
    $('roNote').textContent = note;
    const leg = legendItems().map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    if (S.scene === 'nine') { pill($('pillA'), L('线', 'lines'), `${kk}/12`); pill($('pillB'), L('和为 15', 'sum 15'), `${linesAt(S.c).slice(0, 8).filter((x) => x.sum === 15).length}/8`); }
    else if (S.scene === 'eight') { pill($('pillA'), L('幻方', 'magic'), `${SEARCH.magic.length}`); pill($('pillB'), '9!', `${SEARCH.count}`); }
    else { pill($('pillA'), 'gcd', `${TOR.g}`); pill($('pillB'), 'lcm', `${TOR.side}`); }
    for (const key of ['n', 'm']) {
      const el = $(key + 'Num'); if (document.activeElement !== el) el.value = String(S[key]);
      $(key + 'Dec').disabled = S[key] <= 1; $(key + 'Inc').disabled = S[key] >= 12;
    }
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);

  /* ---------- rail, scenes, controls ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 12, rate: 1.6, step: 1, t: 8,
    format: (t, max) => {
      const kk = Math.floor(t + 1e-9), M = Math.round(max);
      if (S.scene === 'nine') return `${kk} <small>/ ${M} ${L('条线', 'lines')}</small>`;
      if (S.scene === 'eight') return `${kk} <small>/ ${M} ${L('个像', 'images')}</small>`;
      return `${L('第 ', 'STEP ')}${kk}${L(' 步', '')} <small>/ ${M}</small>`;
    },
    onChange: () => paint()
  });
  function setScene(sc, t) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    clock.pause(); clock.rate = SC[sc].rate; clock.setMax(SC[sc].max(), true); clock.set(t == null ? 0 : t);
  }
  const leave = () => cards.mark(null);
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v, v === 'nine' ? LINES.length : v === 'eight' ? TF.length : 0); });
  const actChips = kit.chips($('actChips'), 'act', (v) => { leave(); S.act = v; retorus(); });
  /** Rebuild the torus after n, m or the symmetry changed, keeping the step where it still exists. */
  function retorus() { buildTorus(); if (S.scene === 'torus') { clock.setMax(SC.torus.max(), true); clock.set(Math.min(clock.t, clock.max)); } else paint(); }
  for (const key of ['n', 'm']) {
    const pick = (v) => { v = clamp(Math.round(Number(v)) || 1, 1, 12); if (v === S[key]) { paint(); return; } leave(); S[key] = v; retorus(); };
    $(key + 'Num').addEventListener('change', (ev) => { pick(ev.target.value); ev.target.value = String(S[key]); });
    $(key + 'Num').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') ev.target.blur(); });
    $(key + 'Dec').addEventListener('click', (ev) => { pick(S[key] - 1); toStage(ev); });
    $(key + 'Inc').addEventListener('click', (ev) => { pick(S[key] + 1); toStage(ev); });
  }
  /** After a pointer click on one of this page's own buttons, hand the focus to the stage so that Space plays at once
      (the shared chips do the same); a press from the keyboard keeps the focus on the button. */
  const toStage = (ev) => { if (!(ev.detail > 0)) return; const st = $('stage'); if (!st.hasAttribute('tabindex')) st.setAttribute('tabindex', '-1'); st.focus({ preventScroll: true }); };
  $('home').addEventListener('click', (ev) => { leave(); S.c = [0, 0]; paint(); toStage(ev); });
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('nine', LINES.length); }, 2: () => { leave(); setScene('eight', TF.length); }, 3: () => { leave(); setScene('torus', 0); } });

  /* ---------- direct manipulation: click a cell of the plane to put the window there ---------- */
  $('cv').addEventListener('click', (ev) => {
    if (S.scene !== 'nine' || !geo || geo.kind !== 'plane') return;
    const r = $('cv').getBoundingClientRect(), x = ev.clientX - r.left - geo.ox, y = ev.clientY - r.top - geo.oy;
    const j = Math.floor(x / geo.s) - geo.hc, i = Math.floor(y / geo.s) - geo.hr;
    if (Math.abs(i) > geo.hr || Math.abs(j) > geo.hc || x < 0 || y < 0) return;
    // the plane repeats every 3 cells: the window with this centre is the one centred on the same class within one cell of 5
    const c = [mod(i + 1, 3) - 1, mod(j + 1, 3) - 1];
    leave(); S.c = c; paint();
    if (c[0] !== i || c[1] !== j) TRV.toast($('toast'), L(`平面每 3 格重复：以 ${val(i, j)} 为中心的窗口与中宫旁的这一个完全相同。`, `The plane repeats every 3 cells: the window centred on this ${val(i, j)} is the same as the one next to the centre.`), 2600);
  });

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    luoshu: { scene: 'nine', c: [0, 0], at: 8 },
    twelve: { scene: 'nine', c: [0, 0], at: 8, play: true, still: 'end' },
    shift: { scene: 'nine', c: [-1, 0], at: 8 },
    eight: { scene: 'eight', play: true, still: 'end' },
    descent: { scene: 'torus', n: 10, m: 12, act: 'rf', play: true, still: 'end' },
    coprime: { scene: 'torus', n: 9, m: 5, act: 'rf', play: true, still: 'end' }
  };
  const NOTES = {
    luoshu: ['洛书 492 / 357 / 816 每 3 格重复一次铺满平面。窗口在 5 上：三行、三列、两条对角线都是 15。把每个数写成 3A + B + 1，每条线上 A 之和与 B 之和都是 3 的倍数。', 'The Lo Shu 492 / 357 / 816 repeats every 3 cells over the plane. With the window on 5, the three rows, the three columns and both diagonals sum to 15. Writing each number as 3A + B + 1, the A and the B along every line add up to multiples of 3.'],
    twelve: ['把窗口当作 AG(2, 3)，还有四条环绕线：在平面上它们越出窗口一格，和是 24、6、18、12，不是 15，但 (ΣA, ΣB) 仍然 ≡ (0, 0)。84 个三点组里，零和的恰好就是这十二条线。', 'Read the window as AG(2, 3) and four wrap-around lines join in: in the plane they leave the window by one cell, and they sum to 24, 6, 18 and 12, not 15, yet (ΣA, ΣB) is still ≡ (0, 0). Among all 84 triples, the zero-sum ones are exactly these twelve lines.'],
    shift: ['把窗口中心移到 9（平面上的 (−1, 0)），窗口变成 816 / 492 / 357：三行三列仍是 15，两条对角线却是 24 和 18。九个窗口位置逐一试过，只有中心在 5 的那一个八条线都是 15；模 3 的零和不受平移影响。', 'Move the window centre to 9 (plane cell (−1, 0)) and the window reads 816 / 492 / 357: rows and columns still give 15, but the diagonals give 24 and 18. Of the nine window positions only the one centred on 5 has all eight lines equal to 15; the zero sums mod 3 do not care about the shift.'],
    eight: ['把 1 到 9 的 9! = 362880 种排列逐个试过：三行、三列、两条对角线都等于 15 的恰有 8 个。把洛书转四次、翻四次得到的 8 个正方形两两不同，正好就是这 8 个；中心总是 5，奇数总在十字上。', 'All 9! = 362880 arrangements of 1 to 9 are tried: exactly 8 have their three rows, three columns and two diagonals equal to 15. The eight squares obtained by turning and flipping the Lo Shu are distinct and are exactly these 8; the centre is always 5 and the odd numbers always sit on the cross.'],
    descent: ['先画水平周期 10、竖直周期 12 的任意图案，再要求它关于 (x, y) → (y, x) 对称。对称把水平周期 10 搬成竖直周期，把竖直周期 12 搬成水平周期；辗转相除 12 → 10 → 2，图案只剩周期 2：60 × 60 环面上只有 3 类，正是 2 × 2 小环面在对角反射下的 3 个轨道。', 'Start with an arbitrary pattern of horizontal period 10 and vertical period 12, then require it to be symmetric under (x, y) → (y, x). The symmetry turns the horizontal period 10 into a vertical one and the vertical period 12 into a horizontal one; Euclid runs 12 → 10 → 2 and the pattern is left with period 2: on the 60 × 60 torus there are only 3 classes, the 3 orbits of the diagonal mirror on the 2 × 2 torus.'],
    coprime: ['9 和 5 互素：辗转相除 9 → 5 → 4 → 1，对称的图案在两个方向上都有周期 1，于是处处同色，45 × 45 环面上只剩 1 类。', '9 and 5 are coprime: Euclid runs 9 → 5 → 4 → 1, so the symmetric pattern has period 1 both ways and one colour everywhere: a single class on the 45 × 45 torus.']
  };
  const FIGURE_NOTES = {
    luoshu: ['窗口在 5 上：八条过中心的线都是 15。', 'Window on 5: all eight lines through the centre sum to 15.'],
    twelve: ['四条环绕线是 24、6、18、12，十二条线模 3 却都零和。', 'The wrap-around lines give 24, 6, 18, 12, yet all twelve sum to zero mod 3.'],
    shift: ['窗口移到 9：行列仍是 15，对角线变成 24 和 18。', 'Window on 9: rows and columns still 15, diagonals 24 and 18.'],
    eight: ['9! 种排列里恰有 8 个幻方，都是洛书的转与翻。', 'Of the 9! arrangements exactly 8 are magic, all turns and flips of the Lo Shu.'],
    descent: ['10 × 12 加对角反射：12 → 10 → 2，周期降到 2。', '10 × 12 with the diagonal mirror: 12 → 10 → 2, the period falls to 2.'],
    coprime: ['9 × 5 互素：周期降到 1，只剩一种颜色。', '9 × 5 are coprime: the period falls to 1, one colour is left.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.c) S.c = p.c.slice();
    if (p.n) { S.n = p.n; S.m = p.m; S.act = p.act; actChips.set(p.act, true); buildTorus(); }
    setScene(p.scene, p.at || 0);
    if (p.still != null && (TRV.still || (booting && !TRV.embed))) { clock.set(p.still === 'end' ? clock.max : p.still); return; }
    if (!p.play || TRV.still) return;
    clock.set(p.at || 0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、点平面上的格子移动窗口、改 n 与 m 或换对称、拖时间轴。随时可以再选一张卡。', 'Free play: switch scenes, click the plane to move the window, change n and m or the symmetry, scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.LS_DEBUG = {
    get state() {
      const T = TOR;
      return {
        scene: S.scene, t: clock.t, k: k(), max: clock.max, playing: clock.playing, preset: cards.current,
        c: S.c.slice(), window: windowAt(S.c), ij: bookIJ(S.c), lines: linesAt(S.c).map((x) => ({ vs: x.vs.slice(), sum: x.sum, sA: x.sA, sB: x.sB, zero: x.zero, name: x.ln.name.slice() })),
        triples: triples(S.c), magicCentres: MAGIC_CENTRES.map((c) => c.slice()),
        search: { count: SEARCH.count, hist: SEARCH.hist.slice(), magic: SEARCH.magic.slice() }, images: IMAGES.map(sq), inD4: IN_D4, centre5: CENTRE5,
        torus: { n: T.n, m: T.m, act: T.act, side: T.side, g: T.g, classes: T.big.count, small: T.small.count, hmin: T.hmin, vmin: T.vmin, fH: T.fH, fV: T.fV, chain: T.chain.slice(), chainOk: T.chainOk.slice(), D: T.D },
        hud: $('hudBig').textContent, sub: $('hudSub').textContent
      };
    },
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc, t) => setScene(sc, t),
    /** The class label of plane cell (x, y) of the symmetric torus pattern, and the colour index of the arbitrary one. */
    torusClass: (x, y) => TOR.big.at(x, y), torusF: (x, y) => TOR.fAt(x, y),
    /** Viewport coordinates of the centre of plane cell (row i, column j; internal, not the book's) in the scene of the twelve lines. */
    cell: (i, j) => { const r = $('cv').getBoundingClientRect(); return geo && geo.kind === 'plane' ? { x: r.left + geo.X(j), y: r.top + geo.Y(i) } : null; }
  };
  /** Cover: the plane with the window on 5 and all twelve lines, wordless. */
  window.TRV_THUMB = () => { S.c = [0, 0]; setScene('nine', LINES.length); paint.now(); };
  cards.pick(cards.initial('luoshu'));   // a chapter may cite another card: ::: {.viz src="luoshu-torus" preset="eight"}
  booting = false;
  paint();
})();
