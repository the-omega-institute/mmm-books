/* Film · The Rope and the Snake · 绳与蛇：二谛的两层读出 (book omega-religion, chapter 2).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the chapter's hand example
   (ex-relig-ch02-rope-snake-and-two-tier-readout): four states X = {rope, snake, stick, stream};
     the dim outline readout qJ (coiled, coiled, straight, coiled) and the lamp texture readout qK (fibre, scales, fibre,
     liquid); the kernels ker qJ, ker qK and ker (qJ, qK) as partitions; the 16 maps r : {coiled, straight} -> X, none a
     left inverse of qJ (noninjective_layer_cannot_recover); two fibre-constant verdicts that differ; the action
     indistinguishability relations for {a0} and {a0, a1} as 4 x 4 matrices (action_expansion_indistinguishability_law);
     ker (qJ, qK) = ker qJ ∩ ker qK, here the identity (least_common_readout_refinement).
   The readings of Madhyamaka and Advaita are the book's MODEL, labelled ARGUED.
   FILM.init checks every number shown and reports a disagreement as a page error, which stops the render. */
'use strict';

/* ---------- the four-state model ---------- */
const RS = (() => {
  const X = ['rope', 'snake', 'stick', 'stream'];
  const ZH = { rope: '麻绳', snake: '蛇', stick: '枯枝', stream: '水迹' };
  const CH = { rope: '绳', snake: '蛇', stick: '枝', stream: '水' };
  const qJ = { rope: 'coiled', snake: 'coiled', stick: 'straight', stream: 'coiled' };
  const qK = { rope: 'fibre', snake: 'scales', stick: 'fibre', stream: 'liquid' };
  const join = x => qJ[x] + '|' + qK[x];
  const classes = f => { const m = new Map(); X.forEach(x => { const k = f(x); if (!m.has(k)) m.set(k, []); m.get(k).push(x); }); return [...m.values()]; };
  const kerJ = classes(x => qJ[x]), kerK = classes(x => qK[x]), kerJK = classes(join);
  const same = (f, x, y) => f(x) === f(y);
  /* the 16 maps r : {coiled, straight} -> X and whether r ∘ qJ = id */
  const outs = ['coiled', 'straight'];
  const decoders = [];
  X.forEach(a => X.forEach(b => decoders.push({ coiled: a, straight: b })));
  const leftInverses = decoders.filter(r => X.every(x => r[qJ[x]] === x));
  /* two verdicts on the outline, constant on each fibre */
  const traveller = { coiled: 'danger', straight: 'safe' }, host = { coiled: 'safe', straight: 'safe' };
  const fibreConstant = v => X.every(x => X.every(y => qJ[x] !== qJ[y] || v[qJ[x]] === v[qJ[y]]));
  /* action indistinguishability: a0 observes qJ, a1 observes qK (act = id) */
  const obs = { a0: x => qJ[x], a1: x => qK[x] };
  const indist = acts => X.map(x => X.map(y => acts.every(a => obs[a](x) === obs[a](y))));
  const count = M => M.flat().filter(Boolean).length;
  const M0 = indist(['a0']), M1 = indist(['a0', 'a1']);
  return { X, ZH, CH, qJ, qK, join, kerJ, kerK, kerJK, same, outs, decoders, leftInverses, traveller, host, fibreConstant, M0, M1, count };
})();
const DISP = ['rope', 'snake', 'stream', 'stick'];   // display order: the coiled fibre first

FILM.init.push(() => {
  const E = window.FILM_ERRORS, X = RS.X, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  if (!eq(RS.kerJ, [['rope', 'snake', 'stream'], ['stick']])) E.push('ker qJ changed');
  if (!eq(RS.kerK, [['rope', 'stick'], ['snake'], ['stream']])) E.push('ker qK changed');
  if (RS.kerJK.length !== 4) E.push('the joint readout is not injective');
  /* ker (qJ, qK) = ker qJ ∩ ker qK, pair by pair */
  X.forEach(x => X.forEach(y => {
    if ((RS.join(x) === RS.join(y)) !== (RS.qJ[x] === RS.qJ[y] && RS.qK[x] === RS.qK[y])) E.push(`kernel intersection fails at ${x}, ${y}`);
  }));
  if (RS.decoders.length !== 16 || RS.leftInverses.length !== 0) E.push('decoders: expected 16 candidates and no left inverse');
  if (!RS.fibreConstant(RS.traveller) || !RS.fibreConstant(RS.host) || eq(RS.traveller, RS.host)) E.push('verdicts are not two distinct fibre-constant maps');
  if (RS.count(RS.M0) !== 10 || RS.count(RS.M1) !== 4) E.push('indistinguishability counts changed');
  if (RS.M1.some((row, i) => row.some((v, j) => v && !RS.M0[i][j]))) E.push('expanded indistinguishability is not contained in the original');
  if (!(RS.qJ.rope === RS.qJ.snake && RS.qK.rope !== RS.qK.snake)) E.push('a1 no longer separates rope and snake');
});
Object.assign(FILM.speed, { open: 0.015, fiber: 0.012, recover: 0.012, lamp: 0.012, join: 0.012, truths: 0.01, close: 0.02 });

const fadeOut = (S, k = 0.6) => clamp((S.d - S.u) / k);
/* a run of [text, family] parts on one baseline: Latin with diacritics in F.math, Chinese in F.zh */
function runs(parts, x, y, o) {
  const ws = parts.map(([s, fam]) => tw(s, o.size, fam, o.w || 700));
  let px = o.align === 'center' ? x - ws.reduce((a, b) => a + b, 0) / 2 : x;
  parts.forEach(([s, fam], k) => { txt(s, px, y, { size: o.size, fam, w: o.w || 700, c: o.c, a: o.a }); px += ws[k]; });
}
const GID = {
  coarser: 'D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality',
  recover: 'D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover',
  action: 'D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law',
  join: 'D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement'
};
/* one Lean citation, looked up by its whole GID: LEAN ✓ chip and the declaration's short name */
function leanChip(x, y, gid, a, size = 24) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}

/* ---------- icons: drawn from curves; `dim` draws the bare outline only ---------- */
function stroke(pts, col, a, lw) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
}
function spiral(cx, cy, s) {
  const pts = [];
  for (let i = 0; i <= 160; i++) { const t = i / 160, th = 0.4 + t * 2.6 * TAU, r = s * (0.12 + 0.88 * t); pts.push([cx + r * Math.cos(th), cy + 0.62 * r * Math.sin(th)]); }
  return pts;
}
function icon(kind, cx, cy, s, a, dim) {
  const col = dim ? C.dim : kind === 'snake' ? C.mag : kind === 'stream' ? C.cyan : C.white;
  if (kind === 'rope' || kind === 'snake') {
    const pts = spiral(cx, cy, s);
    stroke(pts, col, a, kind === 'snake' && !dim ? 13 : 11);
    if (!dim && kind === 'rope') pts.forEach(([x, y], k) => { if (k % 6 === 3 && k < 158) { const [x2, y2] = pts[k + 1]; const an = Math.atan2(y2 - y, x2 - x) + 1.0; line(x - 5 * Math.cos(an), y - 5 * Math.sin(an), x + 5 * Math.cos(an), y + 5 * Math.sin(an), C.bg, a * 0.8, 2); } });
    if (!dim && kind === 'snake') {
      const [hx, hy] = pts[pts.length - 1];
      ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.mag; ctx.beginPath(); ctx.ellipse(hx + 10, hy, 17, 11, 0.2, 0, TAU); ctx.fill(); ctx.restore();
      dot(hx + 16, hy - 3, 4, 'w', a);
      stroke([[hx + 26, hy + 2], [hx + 38, hy + 4], [hx + 44, hy - 1]], C.mag, a, 2);
      stroke([[hx + 38, hy + 4], [hx + 44, hy + 8]], C.mag, a, 2);
    }
  } else if (kind === 'stream') {
    const pts = [];
    for (let i = 0; i <= 140; i++) { const t = i / 140, th = t * 2.2 * TAU; pts.push([cx - s + 2 * s * t + 0.35 * s * Math.sin(th), cy + 0.55 * s * Math.cos(th) * (0.5 + 0.5 * t)]); }
    stroke(pts, col, a, 11);
    if (!dim) stroke(pts.map(([x, y]) => [x + 2, y - 3]), C.white, a * 0.6, 2.5);
  } else {
    stroke([[cx - s, cy + 0.45 * s], [cx + s, cy - 0.45 * s]], col, a, 12);
    if (!dim) stroke([[cx + 0.2 * s, cy - 0.09 * s], [cx + 0.45 * s, cy - 0.5 * s]], col, a, 7);
  }
}
function card(x, y, w, h, kind, a, o = {}) {
  if (a <= 0.003) return;
  box(x, y, w, h, o.col || C.cyan, a * (o.hot ? 1 : 0.55), o.hot ? 2.5 : 1.2, 'rgba(4,10,24,0.66)');
  icon(kind, x + w / 2, y + h * 0.42, Math.min(w, h) * 0.3, a, o.dim);
  txt(RS.ZH[kind], x + w / 2, y + h - 52, { size: 28, fam: F.zh, w: 700, align: 'center', c: o.dim ? C.dim : C.white, a });
  txt(kind, x + w / 2, y + h - 20, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
}

/* ---------- opening ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fadeOut(S);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 350, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 100, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 7), W / 2, 600, { size: 54, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const a0 = at(S, 0, 0.8, 0.3) * out;
  /* a dim path at dusk and a coiled shape on it */
  ctx.save(); ctx.globalAlpha = a0 * 0.5; ctx.fillStyle = rgba(C.dim, 0.18);
  ctx.beginPath(); ctx.moveTo(560, 760); ctx.lineTo(1360, 760); ctx.lineTo(1120, 300); ctx.lineTo(800, 300); ctx.closePath(); ctx.fill(); ctx.restore();
  icon('rope', W / 2, 520, 150, a0, true);
  const q = Q(S, 0, 'Is it a rope', 0.5) * out;
  chip(W / 2 - 420, 500, 260, 76, '绳？ rope?', C.white, q, 28, F.zh);
  chip(W / 2 + 420, 500, 260, 76, '蛇？ snake?', C.mag, Q(S, 0, 'or a snake', 0.5) * out, 28, F.zh);
  const b = at(S, 1, 0.6) * out;
  txt('rajju-sarpa · 绳蛇之喻', W / 2, 250, { size: 34, fam: F.zh, w: 700, align: 'center', c: C.argued, a: b });
  runs([['Madhyamaka · Advaita Vedānta  ·  ', F.math], ['中观 · 不二论吠檀多', F.zh]], W / 2, 820, { size: 24, align: 'center', c: C.argued, a: Q(S, 1, 'both use this image', 0.6) * out });
  badge(at(S, 1, 0.5) * out, 'argued');
};

/* ---------- one name: the outline readout and its coiled fibre ---------- */
const CARD = { x0: 250, y: 200, w: 330, h: 300, gap: 40 };
const cardX = k => CARD.x0 + k * (CARD.w + CARD.gap);
SCENES.fiber = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'but not conversely', 'lean']]);
  const dim = ease(at(S, 1, 1.0));
  DISP.forEach((x, k) => {
    const ka = clamp((u - 0.3 - 0.35 * k) / 0.5) * out;
    card(cardX(k), CARD.y, CARD.w, CARD.h, x, ka * (1 - 0.0 * dim), { dim: dim > 0.5 });
  });
  if (dim > 0) txt('DIM LIGHT · 昏暗 · readout q_J = outline', W / 2, 172, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: dim * out, ls: 2 });
  /* the readout tags and the fibre */
  const t = Q(S, 1, 'all read as coiled', 0.5) * out;
  DISP.forEach((x, k) => {
    const cx = cardX(k) + CARD.w / 2, coiled = RS.qJ[x] === 'coiled';
    line(cx, CARD.y + CARD.h + 6, cx, 572, coiled ? C.now : C.cyan, t * 0.8, 2);
    chip(cx, 598, 200, 52, RS.qJ[x], coiled ? C.now : C.cyan, t, 24);
  });
  const fa = Q(S, 1, 'all read as coiled', 0.6, 0.5) * out;
  box(CARD.x0 - 14, 562, 3 * CARD.w + 2 * CARD.gap + 28, 74, C.now, fa, 2, null);
  txt('ConceptFiber(q_J, coiled) = {rope, snake, stream}', CARD.x0, 684, { size: 26, fam: F.mono, w: 700, c: C.now, a: fa });
  txt('盘曲纤维：三物一名', CARD.x0, 720, { size: 24, fam: F.zh, w: 700, c: C.now, a: fa });
  /* sameness without equality */
  const l2 = at(S, 2, 0.6) * out;
  txt('q_J(rope) = q_J(snake)', 1180, 690, { size: 32, fam: F.math, w: 700, c: C.white, a: l2 });
  txt('rope ≠ snake', 1180, 738, { size: 32, fam: F.math, w: 700, c: C.mag, a: Q(S, 2, 'without being equal', 0.5) * out });
  txt('x = y  ⇒  q(x) = q(y),  not conversely', CARD.x0, 790, { size: 26, fam: F.math, w: 700, c: C.white, a: Q(S, 2, 'but not conversely', 0.5) * out });
  leanChip(CARD.x0, 840, GID.coarser, Q(S, 2, 'but not conversely', 0.5, 0.4) * out, 22);
};

/* ---------- no decoder; more than one verdict ---------- */
const MAPL = { xs: 300, xo: 760, ys: [300, 400, 500, 600], yo: { coiled: 400, straight: 600 } };
SCENES.recover = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [3, null, 'lean']]);
  const a0 = clamp(u / 0.6) * out;
  txt('q_J : X → {coiled, straight}', MAPL.xs - 60, 220, { size: 26, fam: F.math, w: 700, c: C.cyan, a: a0 });
  DISP.forEach((x, k) => {
    const y = MAPL.ys[k], yo = MAPL.yo[RS.qJ[x]];
    txt(RS.ZH[x], MAPL.xs - 20, y + 10, { size: 28, fam: F.zh, w: 700, align: 'right', c: C.white, a: a0 });
    txt(x, MAPL.xs - 20, y + 38, { size: 18, fam: F.mono, align: 'right', c: C.dim, a: a0 });
    dot(MAPL.xs, y, 9, 'w', a0);
    arrow(MAPL.xs + 14, y, MAPL.xo - 22, yo, RS.qJ[x] === 'coiled' ? C.now : C.cyan, a0 * 0.85, 2.2);
  });
  Object.entries(MAPL.yo).forEach(([o, y]) => chip(MAPL.xo + 70, y, 150, 50, o, o === 'coiled' ? C.now : C.cyan, a0, 22));
  /* the decoder: from coiled back to three candidates */
  const d = Q(S, 0, 'no decoder', 0.6) * out;
  if (d > 0) {
    [0, 1, 2].forEach(k => dashed(MAPL.xo - 4, MAPL.yo.coiled - 14, MAPL.xs + 30, MAPL.ys[k] - 16, C.mag, d * 0.8, 2));
    txt('r(coiled) = ?', MAPL.xo + 70, 510, { size: 28, fam: F.math, w: 700, align: 'center', c: C.mag, a: d });
    txt(`${RS.decoders.length} maps r : {coiled, straight} → X`, MAPL.xs - 60, 708, { size: 24, fam: F.math, w: 700, c: C.white, a: d });
    txt(`r ∘ q_J = id for ${RS.leftInverses.length} of them · computed here`, MAPL.xs - 60, 748, { size: 24, fam: F.math, w: 700, c: C.mag, a: Q(S, 0, 'recover the thing', 0.5) * out });
  }
  /* the verdict table */
  const v = at(S, 1, 0.6) * out, x = 1060, w = 680;
  panel(x, 230, w, 420, v, C.cyan, 'VERDICTS ON THE OUTLINE · 同一轮廓上的判断');
  txt('fibre', x + 30, 320, { size: 22, fam: F.mono, w: 700, c: C.dim, a: v });
  txt('traveller q₁', x + 250, 320, { size: 22, fam: F.math, w: 700, c: C.dim, a: v });
  txt('host q₂', x + 480, 320, { size: 22, fam: F.math, w: 700, c: C.dim, a: v });
  const v1 = Q(S, 2, 'The frightened traveller', 0.5) * out, v2 = Q(S, 2, 'the host calls it safe', 0.5) * out;
  RS.outs.forEach((o, k) => {
    const y = 390 + k * 70;
    txt(o, x + 30, y, { size: 28, fam: F.mono, w: 700, c: o === 'coiled' ? C.now : C.cyan, a: v });
    txt(RS.traveller[o], x + 250, y, { size: 28, fam: F.mono, w: 700, c: RS.traveller[o] === 'danger' ? C.mag : C.white, a: v1 });
    txt(RS.host[o], x + 480, y, { size: 28, fam: F.mono, w: 700, c: C.white, a: v2 });
  });
  txt('both constant on each fibre · q₁ ≠ q₂', x + 30, 560, { size: 24, fam: F.math, w: 700, c: C.white, a: v2 });
  txt('the verdicts are the example\'s, computed here', x + 30, 604, { size: 19, fam: F.mono, c: C.dim, a: v2 });
  const l = at(S, 3, 0.5) * out;
  txt('any map not injective  ⇒  no left inverse,', x, 712, { size: 26, fam: F.math, w: 700, c: C.white, a: l });
  txt('and two distinct fibre-constant verdicts exist', x, 750, { size: 26, fam: F.math, w: 700, c: C.white, a: l });
  leanChip(x, 806, GID.recover, Q(S, 3, 'Lean proves', 0.5, 0.2) * out, 22);
};

/* ---------- the lamp: action expansion shrinks indistinguishability ---------- */
function matrix(x0, y0, M, a, title, o = {}) {
  if (a <= 0.003) return;
  const c = 78;
  txt(title, x0, y0 - 64, { size: 26, fam: F.math, w: 700, c: o.col || C.white, a });
  DISP.forEach((x, k) => {
    txt(RS.CH[x], x0 + c * k + c / 2, y0 - 16, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.dim, a });
    txt(RS.CH[x], x0 - 18, y0 + c * k + c / 2 + 9, { size: 24, fam: F.zh, w: 700, align: 'right', c: C.dim, a });
  });
  const idx = x => RS.X.indexOf(x);
  DISP.forEach((x, i) => DISP.forEach((y, j) => {
    const on = M[idx(x)][idx(y)], gone = o.ref && o.ref[idx(x)][idx(y)] && !on;
    const cx = x0 + c * j, cy = y0 + c * i;
    box(cx + 3, cy + 3, c - 6, c - 6, on ? (i === j ? C.cyan : C.now) : C.dim, a * (on ? 1 : 0.35), on ? 2 : 1, on ? rgba(i === j ? C.cyan : C.now, 0.22) : null);
    if (gone) { line(cx + 18, cy + 18, cx + c - 18, cy + c - 18, C.mag, a * (o.cross == null ? 1 : o.cross), 3); line(cx + 18, cy + c - 18, cx + c - 18, cy + 18, C.mag, a * (o.cross == null ? 1 : o.cross), 3); }
  }));
  txt(`${RS.count(M)} of 16 ordered pairs`, x0, y0 + 4 * c + 42, { size: 22, fam: F.mono, w: 700, c: o.col || C.white, a });
}
SCENES.lamp = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean']]);
  const a0 = clamp(u / 0.6) * out;
  matrix(260, 330, RS.M0, a0, 'Σ = {a₀} · look', { col: C.white });
  const b = at(S, 1, 0.7, 0.3) * out;
  matrix(820, 330, RS.M1, b, 'Σ = {a₀, a₁} · look + lamp', { col: C.cyan, ref: RS.M0, cross: Q(S, 1, 'the water a liquid gleam', 0.5) });
  txt('⊆', 720, 500, { size: 64, fam: F.math, w: 700, align: 'center', c: C.white, a: Q(S, 2, 'can only shrink', 0.5) * out });
  /* the texture readout */
  const x = 1300, t = at(S, 0, 0.6, 0.6) * out;
  panel(x, 230, 440, 410, t, C.now, 'a₁ · LAMP · 提灯近前');
  txt('q_K = texture · 质地', x + 26, 300, { size: 24, fam: F.zh, w: 700, c: C.white, a: t });
  DISP.forEach((s, k) => {
    const ph = { rope: 'Rope and stick', stick: 'Rope and stick', snake: 'the snake shows scales', stream: 'the water a liquid gleam' };
    const y = 360 + k * 64, ka = Q(S, 1, ph[s], 0.5) * out;
    txt(RS.ZH[s], x + 26, y, { size: 26, fam: F.zh, w: 700, c: C.white, a: ka });
    txt('→ ' + RS.qK[s], x + 140, y, { size: 26, fam: F.mono, w: 700, c: s === 'snake' ? C.mag : s === 'stream' ? C.cyan : C.white, a: ka });
  });
  txt('a₁ splits rope from snake', x + 26, 690, { size: 22, fam: F.mono, w: 700, c: C.mag, a: Q(S, 1, 'the snake shows scales', 0.5) * out });
  const l = at(S, 2, 0.6) * out;
  txt('Σ ⊆ Σ′  ⇒  ≈_Σ′ ⊆ ≈_Σ', 260, 790, { size: 30, fam: F.math, w: 700, c: C.white, a: l });
  leanChip(820, 790, GID.action, Q(S, 2, 'Lean checks', 0.5, 0.2) * out, 22);
};

/* ---------- the joint readout: kernels as partitions ---------- */
const STRIP = { x0: 640, w: 230, gap: 26 };
function strip(y, classes, a, label, sub, o = {}) {
  if (a <= 0.003) return;
  txt(label, 150, y + 6, { size: 28, fam: F.math, w: 700, c: o.col || C.white, a });
  txt(sub, 150, y + 40, { size: 20, fam: F.zh, w: 700, c: C.dim, a });
  const cols = [C.cyan, C.mag, C.white, C.cyan];
  const pos = x => STRIP.x0 + DISP.indexOf(x) * (STRIP.w + STRIP.gap);
  classes.forEach((cl, ci) => {
    const col = o.single ? C.cyan : cols[ci % cols.length];
    cl.forEach(x => {
      box(pos(x), y - 34, STRIP.w, 64, col, a, 2, rgba(col, 0.1));
      txt(o.values ? o.values(x) : RS.ZH[x] + ' ' + x, pos(x) + STRIP.w / 2, y + 8, { size: o.values ? 21 : 24, fam: o.values ? F.mono : F.zh, w: 700, align: 'center', c: C.white, a });
    });
    if (cl.length > 1) {
      const xs = cl.map(x => pos(x) + STRIP.w / 2), yb = y + 48;
      line(Math.min(...xs), yb, Math.max(...xs), yb, col, a, 3);
      xs.forEach(px => line(px, y + 30, px, yb, col, a, 3));
    }
  });
}
SCENES.join = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [1, 'least common refinement', 'lean']]);
  const a1 = clamp(u / 0.6) * out, a2 = at(S, 0, 0.6, 0.4) * out;
  strip(270, RS.kerJ, a1, 'ker q_J', '轮廓 · outline');
  strip(420, RS.kerK, a2, 'ker q_K', '质地 · texture');
  const confuse = Q(S, 0, 'confuses the rope with the stick', 0.5) * out;
  txt('rope ~ stick', 1690, 470, { size: 22, fam: F.mono, w: 700, align: 'right', c: C.mag, a: confuse * (1 - at(S, 1, 0.5)) });
  const a3 = Q(S, 1, 'and its kernel', 0.6) * out;
  line(150, 515, 1660, 515, C.dim, a3, 1.5);
  strip(600, RS.kerJK, a3, 'ker (q_J, q_K)', '联合读出 · joint', { single: true, values: x => `(${RS.qJ[x]}, ${RS.qK[x]})` });
  const l1 = at(S, 1, 0.6) * out;
  txt('ker (q_J, q_K) = ker q_J ∩ ker q_K', 150, 730, { size: 30, fam: F.math, w: 700, c: C.white, a: l1 });
  leanChip(150, 790, GID.join, Q(S, 1, 'least common refinement', 0.5, 0.3) * out, 22);
  const done = Q(S, 2, 'leaves every state alone', 0.5) * out;
  txt(`${RS.kerJK.length} classes of 1 · identity · computed here`, 1690, 730, { size: 24, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: done });
  stamp('SNAKE ≠ ROPE', 1440, 800, Q(S, 2, 'The snake is no longer', 0.4) * out, C.cyan, 30, -0.05);
};

/* ---------- two truths: the reading is argued ---------- */
SCENES.truths = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'argued']]);
  const a0 = clamp(u / 0.6) * out;
  /* two tiers: X up to the coarse readout and to the joint readout */
  const lx = 180;
  txt('conventional · 世俗谛', lx, 250, { size: 28, fam: F.zh, w: 700, c: C.argued, a: a0 });
  txt('q_J : outline, a name for daily speech', lx, 290, { size: 22, fam: F.mono, w: 700, c: C.white, a: a0 });
  chip(lx + 170, 360, 340, 56, 'coiled', C.now, a0, 24);
  chip(lx + 540, 360, 300, 56, 'straight', C.cyan, a0, 24);
  DISP.forEach((x, k) => {
    const px = lx + 60 + k * 200, coiled = RS.qJ[x] === 'coiled';
    txt(RS.ZH[x], px, 520, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: a0 });
    line(px, 490, coiled ? lx + 170 : lx + 540, 392, coiled ? C.now : C.cyan, a0 * 0.7, 2);
  });
  const e = Q(S, 1, 'The error is', 0.6) * out;
  txt('treating “coiled” as a thing with its own nature', lx, 610, { size: 24, fam: F.mono, w: 700, c: C.mag, a: e });
  runs([['把等价类当作自有自性 · ', F.zh], ['svabhāva', F.math]], lx, 650, { size: 26, c: C.mag, a: e });
  /* the two traditions */
  const p = at(S, 3, 0.6) * out, x = 1060, w = 680;
  panel(x, 230, w, 300, at(S, 0, 0.6, 0.4) * out, C.argued, 'MŪLAMADHYAMAKAKĀRIKĀ 24.8–10');
  txt('诸佛依二谛，为众生说法：', x + 30, 310, { size: 28, fam: F.zh, w: 700, c: C.white, a: at(S, 0, 0.6, 0.4) * out });
  txt('一以世俗谛，二第一义谛。', x + 30, 356, { size: 28, fam: F.zh, w: 700, c: C.white, a: at(S, 0, 0.6, 0.4) * out });
  txt('若不依俗谛，不得第一义。', x + 30, 420, { size: 28, fam: F.zh, w: 700, c: C.white, a: Q(S, 0, 'it works for speech', 0.6) * out });
  runs([['Nāgārjuna · ', F.math], ['鸠摩罗什译《中论》', F.zh]], x + 30, 480, { size: 20, w: 400, c: C.dim, a: at(S, 0, 0.6, 0.4) * out });
  const sa = Q(S, 2, 'Shankara finds', 0.6) * out, na = Q(S, 3, 'Nagarjuna finds', 0.6) * out;
  panel(x, 560, 330, 230, sa, C.argued, 'ŚAṄKARA · 商羯罗');
  txt('beneath the rope,', x + 24, 640, { size: 22, fam: F.mono, w: 700, c: C.white, a: sa });
  txt('one changeless ground', x + 24, 680, { size: 22, fam: F.mono, w: 700, c: C.white, a: sa });
  runs([['梵 · ', F.zh], ['Brahman', F.math]], x + 24, 720, { size: 24, c: C.argued, a: sa });
  panel(x + 350, 560, 330, 230, na, C.argued, 'NĀGĀRJUNA · 龙树');
  txt('no ground apart', x + 374, 640, { size: 22, fam: F.mono, w: 700, c: C.white, a: na });
  txt('from conditions', x + 374, 680, { size: 22, fam: F.mono, w: 700, c: C.white, a: na });
  runs([['空 · ', F.zh], ['śūnyatā', F.math]], x + 374, 720, { size: 24, c: C.argued, a: na });
  txt('argued in the text, not a Lean result', lx, 790, { size: 22, fam: F.mono, w: 700, c: C.argued, a: p });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  ctx.save(); ctx.translate(W / 2, 520); ctx.scale(0.9, 0.9); ctx.translate(-W / 2, -520);
  closingCard(S, { from: 0.2, y: 280 });
  ctx.restore();
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 60.0;
  background(t, TL.scenes[4], 4, 6);
  icon('rope', 330, 470, 120, 1, false);
  icon('snake', 690, 470, 120, 1, false);
  txt('q_J(rope) = q_J(snake)', 510, 700, { size: 34, fam: F.math, w: 700, align: 'center', c: C.now });
  txt('rope ≠ snake', 510, 750, { size: 34, fam: F.math, w: 700, align: 'center', c: C.mag });
  txt(DATA.film.title_zh, 1280, 380, { size: 88, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1280, 470, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 6 });
  txt('ker (q_J, q_K) = ker q_J ∩ ker q_K', 1280, 590, { size: 38, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.55);
  txt(`${DATA.book.code} · FILM`, 1280, 790, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1280, 846, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  txt(DATA.book.title.en, 1280, 890, { size: 22, fam: F.disp, w: 700, align: 'center', c: C.white, a: 0.8 });
  hud(t, 1800, 4, TL.scenes[4]);
  post(3);
};
