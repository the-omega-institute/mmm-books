/* QUALIA//FIBER · 感受质纤维
   Four states on a 2 × 2 board. The column is the public readout (one public fiber per column); the row is the hidden
   coordinate the public readout misses. Two states in one column with different targets are a pair of the blind spot.
   The rail runs the rounds of an exchange, and the ledger on the right keeps the public record of every state: round 0
   is the static readout, each later round adds one message. In "talk" every message is a function of the record so
   far, so two states of one fiber keep identical rows and the blind spot never shrinks. In "cut" round 1 joins a
   readout that does not factor through the public one (a probe, a new sense) and the blind spot empties.
   Helpers: TRV (theme/viz/shell.js) and TRV.kit (theme/viz/kit.js). Method: skills/book-viz/SKILL.md. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const MAXR = 6;

  /* ---------- the three four-state models of the chapter and its two sections ---------- */
  // col: the public class (round-0 readout), row: the hidden coordinate, move: the probe as a map of states (if any)
  const MODELS = {
    hao: {
      name: ['濠梁四态', 'Hao River'], names: ['s₀', 's₁', 's₂', 's₃'],
      col: [0, 0, 1, 1], row: [0, 1, 0, 1], move: [0, 3, 0, 3],
      pubName: 'q_pub', pubCell: ['FF', 'FF', 'TT', 'TT'], colText: ['(F, F)', '(T, T)'],
      rowText: [['苦 · 0', 'distress · 0'], ['乐 · 1', 'joy · 1']],
      cutName: ['投饵探针 q_pub ∘ F', 'bait probe q_pub ∘ F'], cutHead: ['探针', 'probe'], cutShort: [['投饵', 'bait'], 'q_pub ∘ F'],
      target: ['0', '1', '0', '1'],
      speaker: (k) => (k % 2 ? [`庄${k}`, `Z${k}`] : [`惠${k}`, `H${k}`]),
      witness: ['僵尸见证', 'zombie witness']
    },
    mary: {
      name: ['黑白玛丽', "Mary's room"], names: ['w₀', 'w₁', 'w₂', 'w₃'],
      col: [0, 0, 1, 1], row: [0, 1, 0, 1], move: null,
      pubName: 'q_lang', pubCell: ['0', '0', '1', '1'], colText: ['0', '1'],
      rowText: [['A · 无色觉', 'A · achromatic'], ['B · 见红', 'B · red-seeing']],
      cutName: ['色觉坐标 q_chrom', 'chromatic coordinate q_chrom'], cutHead: ['见红', 'sees'], cutShort: [['色觉', 'colour'], 'q_chrom'],
      chrom: ['A', 'B', 'A', 'B'],
      target: ['0A', '0B', '1A', '1B'],
      speaker: (k) => [`推${k}`, `d${k}`],
      witness: ['残差见证', 'residual witness']
    },
    bits: {
      name: ['双比特鱼', 'Two-bit fish'], names: ['(0,0)', '(0,1)', '(1,0)', '(1,1)'],
      col: [0, 0, 1, 1], row: [0, 1, 0, 1], move: [0, 3, 0, 3],
      pubName: 'q₁', pubCell: ['0', '0', '1', '1'], colText: ['0', '1'],
      rowText: [['b₂ = 0 · 受惊', 'b₂ = 0 · startled'], ['b₂ = 1 · 从容', 'b₂ = 1 · at ease']],
      cutName: ['复制探针 q₂ = q₁ ∘ ι', 'copy probe q₂ = q₁ ∘ ι'], cutHead: ['复制', 'copy'], cutShort: [['复制', 'copy'], 'q₂ = q₁ ∘ ι'],
      target: ['0', '1', '0', '1'],
      speaker: (k) => [`辩${k}`, `t${k}`],
      witness: ['缺陷对', 'defect pair']
    }
  };
  /** The value of the new readout on state x: the public readout after the probe, or Mary's chromatic coordinate. */
  const cutValue = (m, x) => (m.move ? m.pubCell[m.move[x]] : m.chrom[x]);
  /** A message is a fixed function of the round and of the public record so far (FNV-1a hash into three words). */
  function message(k, history) {
    let h = 2166136261;
    for (const ch of `${k}:${history}`) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
    return 'abc'[h % 3];
  }
  /** Records of the four states for rounds 0 … MAXR: rec[x][k]. */
  function records(m, mode) {
    const rec = [0, 1, 2, 3].map((x) => [m.pubCell[x]]);
    for (let k = 1; k <= MAXR; k++) {
      const hist = rec.map((r) => r.join('|'));
      for (let x = 0; x < 4; x++) rec[x].push(k === 1 && mode === 'cut' ? cutValue(m, x) : message(k, hist[x]));
    }
    return rec;
  }
  /** The blind spot at round r: ordered pairs with identical records up to r and different targets. */
  function audit(m, rec, r) {
    const key = rec.map((row) => row.slice(0, r + 1).join('|')), pairs = [];
    for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (x !== y && key[x] === key[y] && m.target[x] !== m.target[y]) pairs.push([x, y]);
    const blocks = new Set(key).size;
    return { pairs, blocks, open: 2 ** blocks, key };
  }
  const CACHE = {};
  for (const sc of Object.keys(MODELS)) {
    CACHE[sc] = {};
    for (const mode of ['talk', 'cut']) {
      const rec = records(MODELS[sc], mode);
      CACHE[sc][mode] = { rec, audits: Array.from({ length: MAXR + 1 }, (_, r) => audit(MODELS[sc], rec, r)) };
    }
  }

  const S = { scene: 'hao', mode: 'talk', sel: 0 };
  const M = () => MODELS[S.scene];
  const round = () => clamp(Math.floor(clock.t + 1e-9), 0, MAXR);
  const now = () => CACHE[S.scene][S.mode].audits[round()];
  const other = () => (S.mode === 'talk' ? 'cut' : 'talk');
  const partner = (x) => x ^ 1;   // the other state of the same public fiber
  const pairText = (m, [x, y]) => `(${m.names[x]}, ${m.names[y]})`;
  const ease = (u) => u * u * (3 - 2 * u);

  /* ---------- canvas helpers ---------- */
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    if (o.plate) {
      const w = ctx.measureText(str).width + 10, h = (o.size || 11) + 7, px = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w + 5 : x - 5;
      ctx.fillStyle = TRV.alpha(P.stage, 0.88); ctx.fillRect(px, y - h / 2, w, h); ctx.strokeStyle = TRV.alpha(color, 0.55); ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, y - h / 2 + 0.5, w - 1, h - 1);
    } else if (o.halo) { ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = P.stage; ctx.strokeText(str, x, y); }
    ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  function rrect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }
  const rowColor = (row) => (row ? P.magenta : P.cyan);

  /* ---------- the board: fibers, tokens, the blind spot and the cut ---------- */
  let geo = { tokens: [], rows: [] };
  function drawBoard(ctx, b, words) {
    const m = M(), r = round(), f = clock.t - r, A = now(), cutOn = S.mode === 'cut' && r >= 1, cutting = S.mode === 'cut' && r === 0 ? ease(clamp(f, 0, 1)) : cutOn ? 1 : 0;
    const narrow = words && b.w < 420, wide = words && !narrow;   // a narrow board leaves the row names to the legend
    const left = wide ? Math.min(92, b.w * 0.27) : 8, top = words ? 24 : 6;
    const cw = (b.w - left) / 2, ch = (b.h - top) / 2, R = clamp(Math.min(cw, ch) * 0.25, 10, words ? 30 : 56);
    const cx = (c) => b.x + left + cw * (c + 0.5), cy = (row) => b.y + top + ch * (row + 0.5);
    const pos = (x) => [cx(m.col[x]), cy(m.row[x])];
    geo.tokens = [0, 1, 2, 3].map((x) => ({ x: pos(x)[0], y: pos(x)[1], r: R + 6 }));
    // the two public fibers (columns)
    for (let c = 0; c < 2; c++) {
      const pad = R + 9;
      rrect(ctx, cx(c) - pad, cy(0) - pad, 2 * pad, cy(1) - cy(0) + 2 * pad, pad);
      ctx.fillStyle = TRV.alpha(P.ink, 0.035); ctx.fill(); ctx.strokeStyle = TRV.alpha(P.ink, 0.42); ctx.lineWidth = 1.4; ctx.stroke();
      if (words) text(ctx, m.colText[c], cx(c), b.y + top - 12, P.ink, { align: 'center', size: Math.min(12.5, cw / 6), halo: true });
    }
    if (wide) text(ctx, `${m.pubName} =`, b.x + left - 8, b.y + top - 12, P.dim, { align: 'right', size: Math.min(12, left / 6.5), halo: true });
    // row labels: the hidden coordinate
    if (wide) for (let row = 0; row < 2; row++) text(ctx, L(...m.rowText[row]), b.x + left - 8, cy(row), rowColor(row), { align: 'right', size: Math.min(12, left / 7.5), halo: true });
    // the cut: rows become blocks of the new readout
    if (cutting > 0) {
      const yMid = (cy(0) + cy(1)) / 2;
      ctx.globalAlpha = cutting; ctx.setLineDash([6, 5]); ctx.strokeStyle = P.violet; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(b.x + left - 2, yMid); ctx.lineTo(b.x + b.w - 2, yMid); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      for (let x = 0; x < 4; x++) { const [px, py] = pos(x); rrect(ctx, px - R - 5, py - R - 5, 2 * R + 10, 2 * R + 10, 7); ctx.globalAlpha = cutting; ctx.strokeStyle = P.violet; ctx.lineWidth = 1.6; ctx.stroke(); ctx.globalAlpha = 1; }
      if (wide && cutOn) {
        const sz = Math.min(11, left / 8);
        text(ctx, L(...m.cutShort[0]), b.x + left - 8, yMid - sz * 0.9, P.violet, { align: 'right', size: sz, halo: true });
        text(ctx, m.cutShort[1], b.x + left - 8, yMid + sz * 0.9, P.violet, { align: 'right', size: sz, halo: true });
      }
    }
    // the blind spot: a link inside each column whose two states still read alike
    for (let c = 0; c < 2; c++) {
      const x = 2 * c, inBlind = A.pairs.some(([p, q]) => p === x && q === x + 1), y0 = cy(0) + R + 4, y1 = cy(1) - R - 4, xx = cx(c);
      if (!inBlind) continue;
      ctx.strokeStyle = P.warn; ctx.lineWidth = 2.2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(xx, y0); ctx.lineTo(xx, y1); ctx.stroke(); ctx.setLineDash([]);
      for (const [yy, d] of [[y0, 1], [y1, -1]]) { ctx.fillStyle = P.warn; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 5, yy + 8 * d); ctx.lineTo(xx + 5, yy + 8 * d); ctx.closePath(); ctx.fill(); }
      if (words && y1 - y0 > 26) text(ctx, L('盲区', 'blind'), xx + 9, (y0 + y1) / 2, P.warn, { size: 10.5, halo: true });
    }
    // the probe moves states: ghosts travel to F(x) while round 1 is being drawn
    if (m.move && S.mode === 'cut' && cutting > 0) {
      for (let x = 0; x < 4; x++) {
        if (m.move[x] === x) continue;
        const [x0, y0] = pos(x), [x1, y1] = pos(m.move[x]), dir = Math.sign(x1 - x0), gx = x0 + (x1 - x0) * cutting;
        ctx.globalAlpha = cutOn ? 0.45 : 0.9; ctx.strokeStyle = P.violet; ctx.lineWidth = 1.6; ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.moveTo(x0 + dir * (R + 2), y0 - R * 0.55); ctx.lineTo(x1 - dir * (R + 2), y1 - R * 0.55); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = P.violet; ctx.beginPath(); const hx = x1 - dir * (R + 2), hy = y1 - R * 0.55; ctx.moveTo(hx, hy); ctx.lineTo(hx - dir * 8, hy - 4.5); ctx.lineTo(hx - dir * 8, hy + 4.5); ctx.closePath(); ctx.fill();
        if (!cutOn) { ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(gx, y0, R * 0.8, 0, Math.PI * 2); ctx.strokeStyle = rowColor(m.row[x]); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); }
        ctx.globalAlpha = 1;
      }
    }
    // the states
    for (let x = 0; x < 4; x++) {
      const [px, py] = pos(x), col = rowColor(m.row[x]);
      if (x === S.sel && words) { ctx.beginPath(); ctx.arc(px, py, R + 6, 0, Math.PI * 2); ctx.strokeStyle = P.amber; ctx.lineWidth = 2.4; ctx.shadowColor = P.amber; ctx.shadowBlur = 12; ctx.stroke(); ctx.shadowBlur = 0; }
      ctx.beginPath(); ctx.arc(px, py, R, 0, Math.PI * 2); ctx.fillStyle = TRV.alpha(col, 0.22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.stroke();
      if (words) text(ctx, m.names[x], px, py + 0.5, P.ink, { align: 'center', size: clamp(R * (m.names[x].length > 2 ? 0.52 : 0.72), 9, 15), weight: 600 });
    }
  }

  /* ---------- the ledger: one row per state, one column per round ---------- */
  function drawLedger(ctx, b, words) {
    const m = M(), r = round(), f = clock.t - r, C = CACHE[S.scene][S.mode], A = now();
    const left = words ? 50 : 10, right = words ? 46 : 12, head = words ? 22 : 6, gap = 10;
    const colW = (b.w - left - right) / (MAXR + 1), rowH = Math.min(44, (b.h - head - gap) / 4), y0 = b.y + head + Math.max(0, (b.h - head - gap - 4 * rowH) / 2);
    const rowY = (x) => y0 + x * rowH + (x >= 2 ? gap : 0);
    const colX = (k) => b.x + left + k * colW;
    geo.rows = [0, 1, 2, 3].map((x) => ({ x0: b.x, x1: b.x + b.w, y0: rowY(x), y1: rowY(x) + rowH }));
    // headers
    if (words) for (let k = 0; k <= MAXR; k++) {
      const isCut = S.mode === 'cut' && k === 1, lab = k === 0 ? m.pubName : isCut ? L(...m.cutHead) : L(...m.speaker(k));
      text(ctx, lab, colX(k) + colW / 2, b.y + head - 11, isCut ? P.violet : k <= r ? P.ink : P.dim, { align: 'center', size: Math.min(11, colW / 3.2), alpha: k <= r + 1 ? 1 : 0.55 });
    }
    // the column where the two rows of a fiber first differ
    const split = [0, 2].map((x) => { for (let k = 0; k <= r; k++) if (C.rec[x][k] !== C.rec[x + 1][k]) return k; return -1; });
    for (let x = 0; x < 4; x++) {
      const y = rowY(x), col = rowColor(m.row[x]);
      if (words) {
        if (x === S.sel) { rrect(ctx, b.x + 2, y + 3, left - 6, rowH - 6, 5); ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.stroke(); }
        ctx.beginPath(); ctx.arc(b.x + 12, y + rowH / 2, 4.5, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill();
        text(ctx, m.names[x], b.x + 20, y + rowH / 2, P.ink, { size: Math.min(11.5, (left - 22) / 2.4), weight: 600 });
      }
      for (let k = 0; k <= MAXR; k++) {
        const cx = colX(k) + 2, cw = colW - 4, cy = y + 3, chh = rowH - 6, val = C.rec[x][k];
        const shown = k <= r ? 1 : k === r + 1 ? ease(clamp(f, 0, 1)) : 0;
        rrect(ctx, cx, cy, cw, chh, 4);
        ctx.strokeStyle = TRV.alpha(P.ink, 0.14); ctx.lineWidth = 1; ctx.stroke();
        if (shown <= 0) continue;
        const shade = 'FFTT01ABabc'.indexOf(val[0]) % 3, isCut = S.mode === 'cut' && k === 1;
        ctx.globalAlpha = shown; ctx.fillStyle = isCut ? TRV.alpha(P.violet, 0.16 + 0.16 * (m.row[x])) : TRV.alpha(P.ink, 0.06 + 0.09 * shade); ctx.fill();
        if (split[x >> 1] === k) { ctx.strokeStyle = P.violet; ctx.lineWidth = 1.8; ctx.stroke(); }
        ctx.globalAlpha = 1;
        if (words) text(ctx, val, cx + cw / 2, cy + chh / 2 + 0.5, isCut ? P.violet : P.ink, { align: 'center', size: Math.min(12, chh * 0.5, cw / 2.2), alpha: shown });
      }
    }
    // a bracket on the right for each fiber whose two rows still read alike
    for (const x of [0, 2]) {
      if (!A.pairs.some(([p, q]) => p === x && q === x + 1)) continue;
      const xb = colX(MAXR + 1) + 3, ya = rowY(x) + 6, yb = rowY(x + 1) + rowH - 6;
      ctx.strokeStyle = P.warn; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xb, ya); ctx.lineTo(xb + 6, ya); ctx.lineTo(xb + 6, yb); ctx.lineTo(xb, yb); ctx.stroke();
      if (words) text(ctx, L('同', 'same'), xb + 10, (ya + yb) / 2, P.warn, { size: 10.5, halo: true });
    }
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    if (TRV.thumbMode) {   // the cover is wordless: the board after the cut beside the ledger
      const glow = ctx.createRadialGradient(W * 0.28, H * 0.5, 0, W * 0.28, H * 0.5, W * 0.5);
      glow.addColorStop(0, TRV.alpha(P.violet, 0.1)); glow.addColorStop(1, TRV.alpha(P.violet, 0)); ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
      drawBoard(ctx, { x: W * 0.04, y: H * 0.1, w: W * 0.42, h: H * 0.8 }, false);
      drawLedger(ctx, { x: W * 0.5, y: H * 0.14, w: W * 0.46, h: H * 0.72 }, false);
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 8, bottom = Math.max(16, $('legend').offsetHeight + 18);
    const bx = { x: 16, y: top, w: W - 32, h: Math.max(90, H - top - bottom) };
    if (bx.w >= 560 && bx.w >= bx.h * 1.25) {   // side by side; on a narrow stage the ledger goes under the board
      const bw = Math.min(bx.w * 0.46, bx.h * 1.45);
      drawBoard(ctx, { x: bx.x, y: bx.y, w: bw, h: bx.h }, true);
      drawLedger(ctx, { x: bx.x + bw + 14, y: bx.y, w: bx.w - bw - 14, h: bx.h }, true);
    } else {
      const bh = bx.h * 0.5;
      drawBoard(ctx, { x: bx.x, y: bx.y, w: bx.w, h: bh }, true);
      drawLedger(ctx, { x: bx.x, y: bx.y + bh + 8, w: bx.w, h: bx.h - bh - 8 }, true);
    }
  }

  /* ---------- the strip: the blind spot and the blocks against the round ---------- */
  function stepPts(vals) { const pts = []; vals.forEach((v, k) => { pts.push([k, v]); pts.push([k + 1 > MAXR ? MAXR : k + 1, v]); }); return pts; }
  function drawPlots() {
    if (TRV.still || TRV.figure) return;
    const C = CACHE[S.scene], cur = C[S.mode].audits, alt = C[other()].audits, xt = [0, 1, 2, 3, 4, 5, 6];
    let g = kit.plot($('plotA'), { x: [0, MAXR], y: [0, 6.2], pad: [26, 10, 8, 20] });
    g.axes({ yTicks: [0, 2, 4], xTicks: xt });
    g.line(stepPts(alt.map((a) => a.pairs.length)), P.dim, { dash: [4, 3], width: 1.4 });
    g.line(stepPts(cur.map((a) => a.pairs.length)), P.warn, { width: 2.2 });
    g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend([[P.warn, S.mode === 'talk' ? L('只靠交谈', 'talk only') : L('并入新读出', 'new readout joined')], [P.dim, S.mode === 'talk' ? L('并入新读出', 'new readout joined') : L('只靠交谈', 'talk only'), 'dash']]);
    $('pAMeta').textContent = L(`第 ${round()} 轮：${now().pairs.length} 对`, `round ${round()}: ${now().pairs.length}`);
    g = kit.plot($('plotB'), { x: [0, MAXR], y: [0, 6.2], pad: [26, 10, 8, 20] });
    g.axes({ yTicks: [0, 2, 4], xTicks: xt });
    g.hline(4, P.faint, { dash: [2, 3] });
    g.line(stepPts(alt.map((a) => a.blocks)), P.dim, { dash: [4, 3], width: 1.4 });
    g.line(stepPts(cur.map((a) => a.blocks)), P.violet, { width: 2.2 });
    g.vline(clock.t, P.amber, { alpha: 0.75 });
    g.legend([[P.violet, L('联合读出的块数', 'blocks of the joint readout')], [P.faint, L('四个状态全分开', 'all four apart'), 'dash']]);
    $('pBMeta').textContent = `dim K = ${now().blocks} · 2^${now().blocks} = ${now().open}`;
  }

  /* ---------- words: HUD, legend, readouts, pills ---------- */
  function legendItems() {
    const m = M(), small = $('stage').clientWidth < 480, items = [['cy', ...m.rowText[0]], ['mg', ...m.rowText[1]]];
    if (!small) items.push(['dm box', '公共纤维', 'public fiber']);
    if (S.mode === 'cut') items.push(['vi box', small ? '新读出' : '新读出切出的块', small ? 'new readout' : 'blocks of the new readout']);
    items.push(['wn', small ? '盲区' : '盲区里的一对', small ? 'blind pair' : 'a pair in the blind spot']);
    if (!small) items.push(['am', '选中的状态', 'the selected state']);
    return items;
  }
  function drawText() {
    const m = M(), r = round(), A = now(), n = A.pairs.length, cut = S.mode === 'cut';
    $('hudBig').textContent = L(`${m.name[0]} · 第 ${r} 轮`, `${m.name[1]} · round ${r}`);
    $('hudSub').textContent = r === 0
      ? L(`静态读出 ${m.pubName}：盲区 ${n} 个有序对，块数 ${A.blocks}`, `static readout ${m.pubName}: ${n} ordered pairs in the blind spot, ${A.blocks} blocks`)
      : n ? L(`${r} 轮之后盲区仍是 ${n} 个有序对，块数仍是 ${A.blocks}：同一纤维的两行记录逐字相同`, `after ${r} round${r > 1 ? 's' : ''}: still ${n} ordered pairs blind and ${A.blocks} blocks; the two rows of each fiber read alike`)
        : L(`第 1 轮的${m.cutName[0]} 切开每根纤维：盲区 0 对，块数 ${A.blocks}，开集 ${A.open}`, `round 1's ${m.cutName[1]} cuts every fiber: 0 pairs left, ${A.blocks} blocks, ${A.open} open sets`);
    const leg = legendItems().map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('roDeficit').innerHTML = `<span class="${n ? 'c-wn' : 'c-vi'}">${n}</span> <span class="nummark">${L('个有序对', n === 1 ? 'ordered pair' : 'ordered pairs')}</span>`;
    $('roDeficitSub').textContent = n ? A.pairs.map((p) => pairText(m, p)).join(' ') : L('空集', 'empty');
    $('roBlocks').textContent = `${A.blocks} / 4`;
    $('roOpen').textContent = `2^${A.blocks} = ${A.open}`;
    $('roSuper').innerHTML = n ? `<span class="c-wn">${L('否', 'no')}</span> · ${L(m.witness[0], m.witness[1])} ${pairText(m, A.pairs[0])}` : `<span class="c-vi">${L('是', 'yes')}</span> · ${L('目标经由联合读出分解', 'the target factors through the joint readout')}`;
    const x = S.sel, y = partner(x), blind = A.pairs.some(([p, q]) => p === x && q === y);
    $('roSel').textContent = L(`${m.names[x]}：与 ${m.names[y]} 同在 ${m.pubName} = ${m.colText[m.col[x]]} 的纤维里，目标不同；${blind ? '仍分不开' : '第 1 轮起已分开'}`,
      `${m.names[x]}: shares the fiber ${m.pubName} = ${m.colText[m.col[x]]} with ${m.names[y]}, different target; ${blind ? 'still indistinguishable' : 'apart from round 1 on'}`);
    const notes = {
      hao: [['同一根纤维里的两个状态收到同一串消息：说多少轮都一样。', 'Two states of one fiber receive the same string of messages: any number of rounds changes nothing.'],
        ['r(x) = (q_pub(x), q_pub(F(x))) 在四个状态上两两不同，苦乐可以由它恢复：这是一条真诚报告。', 'r(x) = (q_pub(x), q_pub(F(x))) differs on all four states and distress or joy can be recovered from it: a truthful report.']],
      mary: [['后处理 postprocess ∘ q_lang 在 w₂、w₃ 上读数相同：纸上推演劈不开这一对。', 'Postprocessing postprocess ∘ q_lang reads the same on w₂ and w₃: no derivation on paper splits this pair.'],
        ['q_chrom 不经由 q_lang 分解，并入后分区拓扑严格变细：4 个开集变成 16 个。', 'q_chrom does not factor through q_lang; joining it strictly refines the partition topology: 4 open sets become 16.']],
      bits: [['每条消息都经由源读出 b₁ 分解，联合转录分不出 b₂。', 'Every message factors through the source readout b₁, so the joint transcript cannot separate b₂.'],
        ['q₂ = b₂ 不经由 q₁ 分解；预算 {q₁} ⊆ {q₁, q₂}，目标缺陷从 4 对缩到 0 对。', 'q₂ = b₂ does not factor through q₁; with the budget {q₁} ⊆ {q₁, q₂} the target defect shrinks from 4 pairs to 0.']]
    };
    $('roNote').textContent = cut && r === 0 ? L('第 1 轮将并入新读出。', 'Round 1 will join the new readout.') : L(...notes[S.scene][cut ? 1 : 0]);
    const modeNotes = {
      hao: [['每一轮，庄子与惠子轮流说一句话；话只取决于此前的公共记录。', 'Each round Zhuangzi and Huizi speak in turn; what is said depends only on the public record so far.'],
        ['第 1 轮投饵：F 让苦态留在原处、乐态跃迁（s₁ → s₃，s₂ → s₀），记下投饵后的公共读出 q_pub ∘ F。', 'Round 1 casts bait: F leaves distress in place and makes joy dart (s₁ → s₃, s₂ → s₀); the public readout after the bait, q_pub ∘ F, is recorded.']],
      mary: [['每一轮，玛丽对教材读出做一步推演。', 'Each round Mary performs one more derivation on her textbook readout.'],
        ['第 1 轮走出房间，记下色觉坐标 q_chrom。', 'In round 1 she walks out of the room and her chromatic coordinate q_chrom is recorded.']],
      bits: [['每一轮的话语只是 b₁ 与此前话语的函数：同源回声。', "Each round's utterance is a function of b₁ and the earlier utterances only: a common-source echo."],
        ['第 1 轮施加复制探针 ι(b₁, b₂) = (b₂, b₂)，记下 q₂ = q₁ ∘ ι。', 'Round 1 applies the copy probe ι(b₁, b₂) = (b₂, b₂) and records q₂ = q₁ ∘ ι.']]
    };
    $('modeNote').textContent = L(...modeNotes[S.scene][cut ? 1 : 0]);
    $('pillRound').querySelector('strong').textContent = `${r} / ${MAXR}`;
    $('pillDeficit').querySelector('strong').textContent = String(n);
    $('pillBlocks').querySelector('strong').textContent = String(A.blocks);
  }

  const paint = kit.painter(() => { drawText(); drawStage(); drawPlots(); }, [$('stage'), $('plotA'), $('plotB')]);

  /* ---------- the rail, the scene, round 1 ---------- */
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: MAXR, rate: 0.9, step: 1,
    format: (t) => `${L('第 ', 'ROUND ')}${clamp(Math.floor(t + 1e-9), 0, MAXR)}${L(' 轮', '')} <small>/ ${MAXR}</small>`,
    onChange: () => paint()
  });
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const modeChips = kit.chips($('modeChips'), 'mode', (v) => { leave(); setMode(v); });
  function setScene(sc) {
    S.scene = sc; sceneChips.set(sc, true);
    document.querySelectorAll('[data-scenes]').forEach((el) => { el.hidden = !el.dataset.scenes.split(' ').includes(sc); });
    paint();
  }
  function setMode(md) { S.mode = md; modeChips.set(md, true); paint(); }
  const leave = () => cards.mark(null);
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('hao'); }, 2: () => { leave(); setScene('mary'); }, 3: () => { leave(); setScene('bits'); }, j: () => { leave(); setMode(other()); } });

  /* ---------- direct manipulation: click a state on the board or its row in the ledger ---------- */
  function pick(ev) {
    const b = $('cv').getBoundingClientRect(), px = ev.clientX - b.left, py = ev.clientY - b.top;
    let hit = geo.tokens.findIndex((t) => Math.hypot(t.x - px, t.y - py) <= t.r);
    if (hit < 0) hit = geo.rows.findIndex((rw) => px >= rw.x0 && px <= rw.x1 && py >= rw.y0 && py <= rw.y1);
    if (hit >= 0 && hit !== S.sel) { S.sel = hit; paint(); }
  }
  $('cv').addEventListener('click', pick);

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    zombie: { scene: 'hao', mode: 'talk', sel: 0, at: 0 },
    talk: { scene: 'hao', mode: 'talk', sel: 0, play: true, still: 'end' },
    probe: { scene: 'hao', mode: 'cut', sel: 1, play: true, still: 'end' },
    room: { scene: 'mary', mode: 'talk', sel: 2, play: true, still: 'end' },
    outside: { scene: 'mary', mode: 'cut', sel: 3, play: true, still: 'end' },
    echo: { scene: 'bits', mode: 'talk', sel: 1, play: true, still: 'end' },
    copy: { scene: 'bits', mode: 'cut', sel: 1, play: true, still: 'end' }
  };
  const NOTES = {
    zombie: ['濠梁四态：s₀ 与 s₁ 的静态公共读出都是 (F, F)，现象却一苦一乐。这一对是僵尸见证，所以苦乐不附随于这个公共读出；公共读出只分出 2 块，连同苦乐的细读出分出 4 块。', 'Four states at the Hao River: s₀ and s₁ both have the static public readout (F, F), yet one is in distress and the other in joy. The pair is a zombie witness, so distress and joy do not supervene on this public readout; it separates 2 blocks, while the fine readout with distress and joy separates 4.'],
    talk: ['庄子与惠子都只看公共读出，轮流说话六轮。每句话都是此前公共记录的函数，所以 s₀ 与 s₁、s₂ 与 s₃ 的整行记录始终一样：盲区里仍是 4 个有序对。', 'Zhuangzi and Huizi both see only the public readout and speak in turn for six rounds. Every sentence is a function of the public record so far, so the rows of s₀ and s₁, and of s₂ and s₃, stay identical: the blind spot still holds 4 ordered pairs.'],
    probe: ['第 1 轮投饵：F 让苦态留在原处、乐态跃迁，s₀ 仍读出 (F, F)，s₁ 跳到 s₃ 读出 (T, T)。并入 q_pub ∘ F 后四个状态各成一块，盲区归零，之后的交谈也不会再把它们并回去。', 'Round 1 casts bait: F leaves distress in place and makes joy dart, so s₀ still reads (F, F) while s₁ jumps to s₃ and reads (T, T). With q_pub ∘ F joined, each of the four states is a block of its own and the blind spot empties; later talk never merges them again.'],
    room: ['玛丽在黑白房间里只有教材读出 q_lang，并一轮轮推演。每一步推演都是此前记录的函数，w₂ 与 w₃ 的读数永远相同：分离赤字仍是 4 个有序对，开集仍是 4 个。', 'In the black-and-white room Mary has only her textbook readout q_lang and derives round after round. Every step is a function of the record so far, so w₂ and w₃ always read the same: the separation deficit stays at 4 ordered pairs and the open sets at 4.'],
    outside: ['第 1 轮玛丽走出房间，并入色觉坐标 q_chrom。它不经由 q_lang 分解，四个旧赤字对全部被劈开：赤字从 4 对降到 0，开集从 4 个变成 16 个。', 'In round 1 Mary walks out and the chromatic coordinate q_chrom is joined. It does not factor through q_lang, and all four old deficit pairs are split: the deficit drops from 4 pairs to 0 and the open sets grow from 4 to 16.'],
    echo: ['双比特鱼：静态位置 q₁ = b₁，目标是内在位 b₂。每轮话语都只是 b₁ 与此前话语的函数（同源回声），联合转录分不出 b₂：目标缺陷保持 4 个有序对。', 'The two-bit fish: the static position is q₁ = b₁ and the target is the inner bit b₂. Each utterance is a function of b₁ and earlier utterances only (a common-source echo), so the joint transcript cannot separate b₂: the target defect stays at 4 ordered pairs.'],
    copy: ['第 1 轮施加复制探针 ι(b₁, b₂) = (b₂, b₂)，把内在位抄到可见位上，q₂ = q₁ ∘ ι = b₂ 不经由 q₁ 分解。预算从 {q₁} 扩到 {q₁, q₂}，目标缺陷从 4 对降为 0。', 'Round 1 applies the copy probe ι(b₁, b₂) = (b₂, b₂), which copies the inner bit onto the visible one; q₂ = q₁ ∘ ι = b₂ does not factor through q₁. The budget grows from {q₁} to {q₁, q₂} and the target defect drops from 4 pairs to 0.']
  };
  // a cited figure keeps one sentence next to ◀ ▶; the full lab keeps the detailed notes above
  const FIGURE_NOTES = {
    zombie: ['同一公共读出下一苦一乐：僵尸见证，盲区 4 对。', 'Same public readout, distress and joy: a zombie witness, 4 pairs blind.'],
    talk: ['六轮交谈后两行记录仍逐字相同，盲区仍是 4 对。', 'After six rounds the rows still read alike: 4 pairs stay blind.'],
    probe: ['投饵探针切开纤维，盲区从 4 对降到 0。', 'The bait probe cuts the fibers: the blind spot drops from 4 pairs to 0.'],
    room: ['房内推演都是 q_lang 的函数，赤字仍是 4 对。', 'Every derivation in the room is a function of q_lang: the deficit stays at 4.'],
    outside: ['并入色觉坐标，赤字归零，开集 4 → 16。', 'Joining colour vision empties the deficit: open sets 4 → 16.'],
    echo: ['只谈 b₁ 的回声分不出 b₂，缺陷仍是 4 对。', 'An echo of b₁ cannot separate b₂: the defect stays at 4 pairs.'],
    copy: ['复制探针扩大预算，目标缺陷从 4 对降到 0。', 'The copy probe enlarges the budget: the target defect drops from 4 to 0.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    clock.pause();
    S.sel = p.sel; S.mode = p.mode; modeChips.set(p.mode, true);
    setScene(p.scene);
    clock.set(p.at != null ? p.at : p.play ? MAXR : 0);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    // a still (cover, cited figure for PDF/EPUB) and the opening view of the full page show the telling frame;
    // inside a chapter the card plays once the reader has scrolled it into view; a click plays at once
    if (!p.play || TRV.still || (booting && !TRV.embed)) return;
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换场景、切换第 1 轮、拖时间轴，或点一个状态。随时可以再选一张卡。', 'Free play: switch scenes, toggle round 1, scrub the rail or click a state. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.QF_DEBUG = {
    get state() {
      const A = now(), C = CACHE[S.scene][S.mode];
      return { scene: S.scene, mode: S.mode, sel: S.sel, t: clock.t, max: clock.max, round: round(), playing: clock.playing, preset: cards.current,
        pairs: A.pairs.map((p) => p.slice()), deficit: A.pairs.length, blocks: A.blocks, open: A.open, records: C.rec.map((row) => row.slice(0, round() + 1)) };
    },
    /** The model of the current scene as the page holds it. */
    model: () => { const m = M(); return { names: m.names.slice(), col: m.col.slice(), row: m.row.slice(), move: m.move ? m.move.slice() : null, pubCell: m.pubCell.slice(), cut: [0, 1, 2, 3].map((x) => cutValue(m, x)), target: m.target.slice() }; },
    /** Full records of a scene and mode, rounds 0 … 6. */
    records: (sc, md) => CACHE[sc][md].rec.map((row) => row.slice()),
    seek: (t) => { clock.pause(); clock.set(t); }, scene: (sc) => setScene(sc), mode: (md) => setMode(md),
    /** Viewport coordinates of state x on the board (for pointer tests). */
    at: (x) => { const b = $('cv').getBoundingClientRect(), t = geo.tokens[x]; return [b.left + t.x, b.top + t.y]; }
  };
  window.TRV_THUMB = () => { clock.pause(); S.sel = 1; S.mode = 'cut'; modeChips.set('cut', true); setScene('hao'); clock.set(MAXR); paint.now(); };
  cards.pick(cards.initial('probe'));
  booting = false;
  paint();
})();
