/* Film · Cutsets of Arising and Indra's Net · 缘起割集与因陀罗网 (book omega-religion, chapter 1).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the chapter's hand example
   (ex-relig-ch01-twelve-links-cutset-and-three-jewel-gluing):
     conditions c0..c3 as bits of a 4-bit mask; provable(S) <=> S contains S1 = {c0, c1, c3} or S2 = {c0, c2, c3};
     minimal supports by brute force over the 16 subsets; for each of the 16 removals R:
     source cut <=> not provable(univ \ R), hits <=> R meets every minimal support (source_cutset_hitting_duality);
     the least cut size and the least hitting-set size, both by brute force.
     Indra's net: sameLaw = {(u, v) | u = v}, differentLaw = {(u, v) | u != v} on Bool x Bool, their one-coordinate
     marginals, and the 8 global states (x1, x2, x3) against x1 = x2, x2 = x3, x1 != x3
     (compatible_local_laws_can_lack_global_state); dropping the third law leaves the open chain.
   The names of the conditions and the reading of Fazang's golden lion are the book's MODEL, labelled ARGUED.
   FILM.init checks every number shown and reports a disagreement as a page error, which stops the render. */
'use strict';

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(c => SUB[+c]).join('');
const bitsOf = m => [0, 1, 2, 3].filter(i => (m >> i) & 1);
const setTxt = m => (m ? '{' + bitsOf(m).map(i => 'c' + sub(i)).join(', ') + '}' : '∅');

/* ---------- the four-condition support system ---------- */
const CUT = (() => {
  const FULL = 15, S1 = 0b1011, S2 = 0b1101;            // bit i = condition c_i
  const pop = m => bitsOf(m).length;
  const provable = m => (m & S1) === S1 || (m & S2) === S2;
  const subsets = [...Array(16).keys()].sort((a, b) => pop(a) - pop(b) || a - b);
  const properSub = (p, m) => p !== m && (p & m) === p;
  const minimal = subsets.filter(m => provable(m) && !subsets.some(p => properSub(p, m) && provable(p)));
  const removals = subsets.map(R => ({ R, cut: !provable(FULL & ~R), hits: minimal.every(S => (R & S) !== 0) }));
  const least = f => Math.min(...removals.filter(f).map(r => pop(r.R)));
  return { FULL, S1, S2, pop, provable, subsets, minimal, removals, resilience: least(r => r.cut), minHit: least(r => r.hits) };
})();

/* ---------- Indra's net: three Boolean jewels ---------- */
const GLUE = (() => {
  const same = (u, v) => u === v, differ = (u, v) => u !== v;
  const laws = [[0, 1, same, '='], [1, 2, same, '='], [0, 2, differ, '≠']];
  const pairs = law => [[0, 0], [0, 1], [1, 0], [1, 1]].filter(([u, v]) => law(u, v));
  const marginal = (law, k) => [...new Set(pairs(law).map(p => p[k]))].sort();
  const states = [...Array(8).keys()].map(m => [(m >> 2) & 1, (m >> 1) & 1, m & 1]);
  const holds = s => laws.map(([i, j, law]) => law(s[i], s[j]));
  const glued = states.filter(s => holds(s).every(Boolean));
  const chain = states.filter(s => holds(s)[0] && holds(s)[1]);
  return { same, differ, laws, pairs, marginal, states, holds, glued, chain };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS, eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  if (CUT.subsets.filter(CUT.provable).length !== 3) E.push('supports: expected 3 provable subsets');
  if (!eq(CUT.minimal, [CUT.S1, CUT.S2])) E.push('supports: minimal supports are not S1, S2');
  if (CUT.removals.some(r => r.cut !== r.hits)) E.push('duality: a removal where cut and hit disagree');
  if (CUT.removals.filter(r => r.cut).length !== 13) E.push('duality: expected 13 cuts');
  if (CUT.resilience !== 1 || CUT.minHit !== 1) E.push('duality: least cut / hitting size is not 1');
  if (!eq(CUT.removals.filter(r => r.cut && CUT.pop(r.R) === 1).map(r => r.R), [1, 8])) E.push('duality: size-1 cuts are not {c0}, {c3}');
  if (CUT.removals.find(r => r.R === 2).cut || !CUT.removals.find(r => r.R === 6).cut) E.push('cuts: plans {c1} / {c1, c2} changed');
  if (!eq(GLUE.marginal(GLUE.same, 0), [0, 1]) || !eq(GLUE.marginal(GLUE.same, 1), [0, 1]) ||
      !eq(GLUE.marginal(GLUE.differ, 0), [0, 1]) || !eq(GLUE.marginal(GLUE.differ, 1), [0, 1])) E.push('net: marginals are not {0, 1}');
  if (GLUE.glued.length !== 0) E.push('net: a global state satisfies all three laws');
  if (!eq(GLUE.chain, [[0, 0, 0], [1, 1, 1]])) E.push('net: the open chain does not glue to 000, 111');
});
Object.assign(FILM.speed, { open: 0.02, supports: 0.012, cuts: 0.012, duality: 0.01, net: 0.016, gold: 0.012, close: 0.02 });

const fadeOut = (S, k = 0.6) => clamp((S.d - S.u) / k);

/* one Lean citation, looked up by its whole GID: LEAN ✓ chip and the declaration's short name */
function leanChip(x, y, gid, a, size = 26) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
const GID_DUAL = 'D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality';
const GID_GLUE = 'D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state';

/* ---------- the support diamond: c0 left, c1 top, c2 bottom, c3 right; S1 the upper path, S2 the lower ---------- */
const COND = [
  { zh: '无明', en: 'ignorance' }, { zh: '触', en: 'contact' },
  { zh: '妄想分别', en: 'proliferation' }, { zh: '爱取', en: 'craving' }
];
const NODE = [[-250, 0], [0, -150], [0, 150], [250, 0]];
const SUPS = [{ m: CUT.S1, path: [0, 1, 3], col: () => C.cyan, name: 'S₁', lx: -175, ly: -128 },
              { m: CUT.S2, path: [0, 2, 3], col: () => C.mag, name: 'S₂', lx: -175, ly: 150 }];
function band(cx, cy, path, col, a, broken) {
  if (a <= 0.003) return;
  const pts = path.map(i => [cx + NODE[i][0], cy + NODE[i][1]]);
  const trace = () => { ctx.beginPath(); pts.forEach(([x, y], k) => (k ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = col;
  ctx.globalAlpha = a * (broken ? 0.04 : 0.12); ctx.lineWidth = 100; trace();
  ctx.globalAlpha = a * (broken ? 0.4 : 0.95); ctx.lineWidth = 3; if (broken) ctx.setLineDash([12, 10]); trace();
  ctx.restore();
}
function condNode(x, y, i, a, removed, hot) {
  if (a <= 0.003) return;
  const col = removed ? C.mag : hot ? C.now : C.white;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.94)'; ctx.beginPath(); ctx.arc(x, y, 38, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, 38, col, a * (removed ? 0.55 : 1), 3);
  txt('c' + sub(i), x, y + 12, { size: 34, fam: F.math, w: 700, align: 'center', c: col, a: a * (removed ? 0.5 : 1) });
  if (removed) { line(x - 30, y - 30, x + 30, y + 30, C.mag, a, 4); line(x - 30, y + 30, x + 30, y - 30, C.mag, a, 4); }
}
function condLabel(cx, cy, i, a) {
  const [dx, dy] = NODE[i], x = cx + dx, y = cy + dy, c = COND[i];
  const s = { size: 28, fam: F.zh, w: 700, c: C.white, a }, e = { size: 19, fam: F.mono, w: 700, c: C.dim, a };
  if (i === 0) { txt(c.zh, x - 56, y - 4, Object.assign({ align: 'right' }, s)); txt(c.en, x - 56, y + 26, Object.assign({ align: 'right' }, e)); }
  if (i === 3) { txt(c.zh, x + 56, y - 4, s); txt(c.en, x + 56, y + 26, e); }
  if (i === 1) { txt(`${c.zh} · ${c.en}`, x, y - 64, Object.assign({}, s, { align: 'center', size: 26 })); }
  if (i === 2) { txt(`${c.zh} · ${c.en}`, x, y + 84, Object.assign({}, s, { align: 'center', size: 26 })); }
}
/* o: removed (mask), sup (alpha of the supports), labels (alpha), hot (mask of focused nodes) */
function diamond(cx, cy, a, o = {}) {
  if (a <= 0.003) return;
  const removed = o.removed || 0, sa = o.sup == null ? 1 : o.sup;
  SUPS.forEach(s => {
    const broken = (s.m & removed) !== 0;
    band(cx, cy, s.path, s.col(), a * sa, broken);
    txt(s.name, cx + s.lx, cy + s.ly, { size: 30, fam: F.math, w: 700, align: 'center', c: s.col(), a: a * sa * (broken ? 0.45 : 1) });
  });
  [0, 1, 2, 3].forEach(i => {
    condNode(cx + NODE[i][0], cy + NODE[i][1], i, a, (removed >> i) & 1, ((o.hot || 0) >> i) & 1);
    if (o.labels !== 0) condLabel(cx, cy, i, a * (o.labels == null ? 1 : o.labels));
  });
}

/* ---------- opening ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 350, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 112, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 600, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  }
  const out = fadeOut(S);
  const f0 = at(S, 0, 0.8, 0.3) * out;
  txt('此有故彼有 · 此生故彼生', W / 2, 330, { size: 66, fam: F.zh, w: 900, align: 'center', c: C.white, a: f0, ab: 2 });
  txt('此无故彼无 · 此灭故彼灭', W / 2, 430, { size: 66, fam: F.zh, w: 900, align: 'center', c: C.white, a: Q(S, 0, 'when this ceases', 0.6) * out, ab: 2 });
  txt('imasmiṃ sati idaṃ hoti · imassa nirodhā idaṃ nirujjhati', W / 2, 500, { size: 28, fam: F.math, align: 'center', c: C.dim, a: f0 });
  txt('Majjhima Nikāya 38 · 《杂阿含经》第 298 经', W / 2, 540, { size: 20, fam: F.zh, align: 'center', c: C.dim, a: f0 * 0.9 });
  const q1 = Q(S, 1, 'finite mathematics', 0.5, 0.3), q2 = Q(S, 1, 'finite mathematics', 0.5, 0.8), q3 = Q(S, 1, 'finite mathematics', 0.5, 1.3);
  chip(W / 2 - 420, 680, 340, 84, 'SUPPORT · 支集', C.cyan, q1 * out, 30, F.zh);
  chip(W / 2, 680, 340, 84, 'CUT · 割集', C.mag, q2 * out, 30, F.zh);
  chip(W / 2 + 420, 680, 340, 84, 'GLUE · 粘合', C.white, q3 * out, 30, F.zh);
  txt('the chapter\'s model · 本章的形式化模型', W / 2, 778, { size: 22, fam: F.zh, align: 'center', c: C.argued, a: Q(S, 1, 'finite mathematics', 0.6) * out });
  badge(Q(S, 1, 'This chapter', 0.5) * out, 'argued');
};

/* ---------- the support system and its 16 subsets ---------- */
const GRID = { x0: 1010, y0: 262, w: 168, h: 112, gx: 14, gy: 14 };
function cellXY(k) { return [GRID.x0 + (k % 4) * (GRID.w + GRID.gx), GRID.y0 + Math.floor(k / 4) * (GRID.h + GRID.gy)]; }
function maskDigits(x, y, m, a, col = C.white, size = 30) {
  [0, 1, 2, 3].forEach(i => {
    const on = (m >> i) & 1;
    txt(String(i), x + (i - 1.5) * 32, y, { size, fam: F.mono, w: 700, align: 'center', c: on ? col : C.dim, a: a * (on ? 1 : 0.3) });
  });
}
SCENES.supports = S => {
  const out = fadeOut(S), cx = 560, cy = 470;
  badgeQ(S, [[0, null, 'argued'], [3, null, 'computed']]);
  const a0 = at(S, 0, 0.7) * out;
  diamond(cx, cy, a0, { sup: Q(S, 1, 'contain one of two supports', 0.8), labels: 1 });
  txt('MODEL · 条件的命名是本章的诠释', cx, 824, { size: 20, fam: F.zh, align: 'center', c: C.argued, a: a0 * 0.95 });
  /* the two supports spelt out (line 2) */
  const pa = Q(S, 1, 'a painful result arises', 0.6) * out * (1 - at(S, 3, 0.5, -0.3));
  const s1 = Q(S, 2, 'Ignorance, contact', 0.5) * pa, s2 = Q(S, 2, 'or ignorance', 0.5) * pa;
  panel(1010, 262, 714, 420, pa, C.argued, 'MODEL · 苦果 E 何时生起');
  txt('E arises  ⇔  S ⊇ S₁  or  S ⊇ S₂', 1046, 360, { size: 36, fam: F.math, w: 700, c: C.white, a: pa });
  txt('S = the conditions present · 现有条件', 1046, 404, { size: 21, fam: F.zh, c: C.dim, a: pa });
  txt('S₁ = {c₀, c₁, c₃}', 1046, 484, { size: 36, fam: F.math, w: 700, c: C.cyan, a: s1 });
  txt('无明 · 触 · 爱取', 1420, 484, { size: 26, fam: F.zh, w: 700, c: C.cyan, a: s1 });
  txt('S₂ = {c₀, c₂, c₃}', 1046, 556, { size: 36, fam: F.math, w: 700, c: C.mag, a: s2 });
  txt('无明 · 妄想 · 爱取', 1420, 556, { size: 26, fam: F.zh, w: 700, c: C.mag, a: s2 });
  txt('monotone: adding conditions never stops E', 1046, 636, { size: 21, fam: F.mono, w: 700, c: C.dim, a: s2 });
  /* the 16 subsets (line 3) */
  const g = at(S, 3, 0.8, -0.2) * out, hl = Q(S, 3, 'three are enough', 0.5), mn = Q(S, 3, 'exactly two are minimal', 0.5);
  if (g > 0) {
    txt('16 subsets of {c₀, c₁, c₂, c₃} · bright digit = condition present', GRID.x0, 214, { size: 21, fam: F.math, c: C.dim, a: g });
    CUT.subsets.forEach((m, k) => {
      const [x, y] = cellXY(k), pr = CUT.provable(m), mi = CUT.minimal.includes(m);
      const lit = pr ? hl : 0;
      box(x, y, GRID.w, GRID.h, lit ? C.now : C.cyan, g * (lit ? 1 : 0.45), lit ? 2.5 : 1.2, lit ? rgba(C.now, 0.12 * lit) : 'rgba(4,10,24,0.6)');
      maskDigits(x + GRID.w / 2, y + 62, m, g, lit ? C.now : C.white);
      txt(pr ? 'E arises' : '—', x + GRID.w / 2, y + 96, { size: 17, fam: F.mono, w: 700, align: 'center', c: pr ? C.now : C.dim, a: g * (pr ? hl : 0.5) });
      if (mi && mn > 0) txt('MINIMAL', x + GRID.w - 10, y + 22, { size: 15, fam: F.mono, w: 700, align: 'right', c: C.white, a: g * mn, ls: 1 });
    });
    txt(`provable: ${CUT.subsets.filter(CUT.provable).length} / 16 · minimal: ${CUT.minimal.length} (S₁, S₂) · computed here`, GRID.x0, 800, { size: 22, fam: F.math, c: C.cyan, a: g * hl });
  }
};

/* ---------- cessation: four removal plans ---------- */
const PLANS = [
  { R: 0b0010, tag: '甲', phrase: [1, 'Avoiding contact alone'] },
  { R: 0b0110, tag: '乙', phrase: [2, null] },
  { R: 0b0001, tag: '丙', phrase: [3, 'Removing ignorance alone'] },
  { R: 0b1000, tag: '丁', phrase: [3, 'so does craving alone'] }
];
function planStart(S, p) { return p.phrase[1] ? phraseAt(S, p.phrase[0], p.phrase[1]) : lineAt(S, p.phrase[0]).s; }
SCENES.cuts = S => {
  const u = S.u, out = fadeOut(S), cx = 560, cy = 470;
  badgeQ(S, [[0, null, 'computed']]);
  let cur = -1;
  PLANS.forEach((p, k) => { if (u >= planStart(S, p)) cur = k; });
  const R = cur >= 0 ? PLANS[cur].R : 0;
  const a0 = at(S, 0, 0.6, -0.4) * out;
  diamond(cx, cy, a0, { removed: R, labels: 0.85 });
  const arises = CUT.provable(CUT.FULL & ~R);
  txt(arises ? 'E 仍生起 · E still arises' : 'E 止息 · E ceases', cx, 800, { size: 34, fam: F.zh, w: 900, align: 'center', c: arises ? C.white : C.cyan, a: a0, ab: arises ? 0 : 2 });
  txt('remaining = all \\ R = ' + setTxt(CUT.FULL & ~R), cx, 842, { size: 20, fam: F.math, align: 'center', c: C.dim, a: a0 });
  /* the plan table */
  const x = 1000, w = 740;
  txt('REMOVAL R · 断除方案', x, 214, { size: 18, fam: F.mono, w: 700, c: C.cyan, a: a0, ls: 2 });
  PLANS.forEach((p, k) => {
    const pa = clamp((u - planStart(S, p)) / 0.5) * out;
    if (pa <= 0) return;
    const y = 250 + k * 136, r = CUT.removals.find(z => z.R === p.R), now = k === cur;
    panel(x, y, w, 116, pa, now ? C.now : C.cyan, null);
    txt(p.tag, x + 30, y + 72, { size: 44, fam: F.zh, w: 900, c: now ? C.now : C.white, a: pa });
    txt('R = ' + setTxt(p.R), x + 100, y + 52, { size: 32, fam: F.math, w: 700, c: C.white, a: pa });
    const h1 = (p.R & CUT.S1) !== 0, h2 = (p.R & CUT.S2) !== 0;
    txt(`hits S₁ ${h1 ? '✓' : '✗'}   hits S₂ ${h2 ? '✓' : '✗'}`, x + 100, y + 94, { size: 22, fam: F.math, w: 700, c: C.dim, a: pa });
    txt(r.cut ? `CUT · |R| = ${CUT.pop(p.R)}` : 'NOT A CUT', x + w - 28, y + 70, { size: 30, fam: F.mono, w: 700, align: 'right', c: r.cut ? C.cyan : C.mag, a: pa });
  });
};

/* ---------- the duality, Lean-verified ---------- */
SCENES.duality = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'lean']]);
  const g = clamp(u / 0.7) * out, cw = 186, ch = 116, gx = 12, gy = 12, x0 = 150, y0 = 250;
  txt('all 16 removals R ⊆ {c₀, c₁, c₂, c₃} · computed here', x0, 214, { size: 21, fam: F.math, c: C.dim, a: g });
  const sweep = clamp((u - lineAt(S, 1).s) / Math.max(1, lineAt(S, 1).e - lineAt(S, 1).s - 0.5));
  CUT.removals.forEach((r, k) => {
    const x = x0 + (k % 4) * (cw + gx), y = y0 + Math.floor(k / 4) * (ch + gy);
    const shown = sweep * 16 > k ? 1 : 0, small = CUT.pop(r.R) === CUT.resilience && r.cut;
    const fin = at(S, 2, 0.5, 2.4);
    const hot = small && fin > 0;
    box(x, y, cw, ch, hot ? C.now : r.cut ? C.cyan : C.mag, g * (hot ? 1 : 0.5), hot ? 2.5 : 1.2, hot ? rgba(C.now, 0.12) : 'rgba(4,10,24,0.6)');
    maskDigits(x + cw / 2, y + 48, r.R, g, hot ? C.now : C.white, 28);
    txt(`cut ${r.cut ? '✓' : '✗'}`, x + 18, y + 94, { size: 20, fam: F.math, w: 700, c: r.cut ? C.cyan : C.mag, a: g * shown });
    txt(`hits ${r.hits ? '✓' : '✗'}`, x + cw - 18, y + 94, { size: 20, fam: F.math, w: 700, align: 'right', c: r.hits ? C.cyan : C.mag, a: g * shown });
  });
  const agree = CUT.removals.filter(r => r.cut === r.hits).length;
  txt(`cut ⇔ hits every minimal support: ${agree} / 16 agree`, x0, 790, { size: 24, fam: F.math, w: 700, c: C.cyan, a: g * clamp(sweep * 1.2 - 0.2) });
  /* the statement */
  const fx = 1000;
  txt('R is a source cut', fx, 300, { size: 44, fam: F.disp, w: 700, c: C.white, a: at(S, 0, 0.6) * out });
  txt('⇔', fx, 368, { size: 48, fam: F.math, w: 700, c: C.cyan, a: Q(S, 1, 'exactly when', 0.5) * out });
  txt('R meets every minimal support', fx, 436, { size: 44, fam: F.disp, w: 700, c: C.white, a: Q(S, 1, 'hits every minimal support', 0.5) * out });
  txt('for every finite, monotone provability', fx, 482, { size: 22, fam: F.mono, w: 700, c: C.dim, a: Q(S, 1, 'In any finite monotone', 0.5) * out });
  leanChip(fx, 550, GID_DUAL, Q(S, 1, 'minimal support', 0.6, 0.3) * out);
  txt('proofResilience = minimumHittingCardinality', fx, 640, { size: 26, fam: F.mono, w: 700, c: C.white, a: at(S, 2, 0.6) * out });
  txt(`here: ${CUT.resilience} · R = {c₀} or {c₃}`, fx, 700, { size: 34, fam: F.math, w: 700, c: C.now, a: Q(S, 2, 'Here, that size is one', 0.5) * out, ab: 2 });
  txt('the value 1 is computed here, the equality is Lean\'s', fx, 742, { size: 20, fam: F.mono, c: C.dim, a: Q(S, 2, 'Here, that size is one', 0.5, 0.4) * out });
  stamp('CUT = HIT', 1500, 820, Q(S, 1, 'hits every minimal support', 0.4, 0.6) * out, C.lean, 34, -0.05);
};

/* ---------- Indra's net: three jewels ---------- */
const JEWEL = [[300, 640], [520, 300], [740, 640]];
function jewel(x, y, i, a, val) {
  if (a <= 0.003) return;
  dot(x, y, 70, 'c', a * 0.55);
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.9)'; ctx.beginPath(); ctx.arc(x, y, 46, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, 46, C.cyan, a, 3); ring(x, y, 56, C.cyan, a * 0.35, 1.5);
  txt('x' + sub(i + 1), x, y + 13, { size: 36, fam: F.math, w: 700, align: 'center', c: C.white, a });
  if (val != null) txt(String(val), x, y + 100, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.now, a });
}
function net(a, o = {}) {
  if (a <= 0.003) return;
  GLUE.laws.forEach(([i, j, , sym], k) => {
    const la = a * (k === 2 && o.third != null ? o.third : 1) * (o.edges == null ? 1 : o.edges[k]);
    const [x1, y1] = JEWEL[i], [x2, y2] = JEWEL[j], col = sym === '=' ? C.cyan : C.mag;
    if (k === 2 && o.dashThird) dashed(x1, y1, x2, y2, C.dim, a * 0.5, 2);
    else line(x1, y1, x2, y2, col, la, 3);
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = k === 0 ? -46 : k === 1 ? 46 : 0, ny = k === 2 ? 58 : -12;
    if (!(k === 2 && o.dashThird)) chip(mx + nx, my + ny, 64, 50, sym, col, la, 32, F.math);
  });
  JEWEL.forEach(([x, y], i) => jewel(x, y, i, a, o.vals ? o.vals[i] : null));
}
function stateCell(x, y, s, a, o = {}) {
  if (a <= 0.003) return;
  const ok = GLUE.holds(s), good = ok.every(Boolean), col = o.col || (good ? C.now : C.dim);
  box(x, y, 196, 96, col, a * (good ? 1 : 0.55), good ? 2.5 : 1.2, good ? rgba(C.now, 0.1) : 'rgba(4,10,24,0.6)');
  txt(s.join(''), x + 98, y + 46, { size: 34, fam: F.mono, w: 700, align: 'center', c: good ? C.now : C.white, a: a * (good ? 1 : 0.8) });
  const n = o.laws || 3;
  ok.slice(0, n).forEach((v, k) => txt(GLUE.laws[k][3] + (v ? '✓' : '✗'), x + 98 + (k - (n - 1) / 2) * 58, y + 82, { size: 19, fam: F.math, w: 700, align: 'center', c: v ? C.cyan : C.mag, a }));
}
SCENES.net = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.7, -0.3) * out;
  const e1 = Q(S, 1, 'The first two agree', 0.5), e2 = Q(S, 1, 'the last two agree', 0.5), e3 = Q(S, 1, 'the outer pair', 0.5);
  net(a0, { edges: [e1, e2, e3] });
  txt('INDRA\'S NET · 因陀罗网', 520, 214, { size: 20, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: a0, ls: 2 });
  /* the three local laws and their marginals */
  const x = 900, m = Q(S, 2, 'every law allows both values', 0.6) * out;
  const rows = [['(x₁, x₂)', 'sameLaw', GLUE.same], ['(x₂, x₃)', 'sameLaw', GLUE.same], ['(x₁, x₃)', 'differentLaw', GLUE.differ]];
  rows.forEach(([pr, nm, law], k) => {
    const ra = [e1, e2, e3][k] * out, y = 250 + k * 86;
    if (ra <= 0) return;
    panel(x, y - 44, 840, 72, ra, k === 2 ? C.mag : C.cyan, null);
    txt(pr, x + 22, y, { size: 28, fam: F.math, w: 700, c: C.white, a: ra });
    txt(nm, x + 180, y, { size: 24, fam: F.mono, w: 700, c: k === 2 ? C.mag : C.cyan, a: ra });
    txt('{' + GLUE.pairs(law).map(p => `(${p[0]},${p[1]})`).join(' ') + '}', x + 380, y, { size: 22, fam: F.mono, c: C.white, a: ra });
    txt(`π = {${GLUE.marginal(law, 0).join(',')}} {${GLUE.marginal(law, 1).join(',')}}`, x + 818, y, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.now, a: ra * m });
  });
  txt('every one-jewel overlap: {0, 1} · all match', x, 534, { size: 22, fam: F.math, w: 700, c: C.now, a: m * (1 - at(S, 3, 0.4)) });
  /* the eight global states */
  const g = at(S, 3, 0.7, -0.2) * out;
  if (g > 0) {
    txt('8 global states x₁x₂x₃ · checks: x₁ = x₂, x₂ = x₃, x₁ ≠ x₃', x, 534, { size: 22, fam: F.math, c: C.dim, a: g });
    GLUE.states.forEach((s, k) => {
      const tk = lineAt(S, 3).s + 0.25 * k;
      stateCell(x + (k % 4) * 210, 568 + Math.floor(k / 4) * 112, s, g * clamp((u - tk) / 0.35));
    });
  }
  const done = Q(S, 3, 'Lean has checked', 0.5) * out;
  txt(`glued: ${GLUE.glued.length} / 8`, 520, 548, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.mag, a: g * clamp((u - lineAt(S, 3).s - 2.2) / 0.5) });
  stamp('NO GLOBAL STATE', 520, 800, done, C.lean, 32, -0.04);
  leanChip(x, 828, GID_GLUE, done, 22);
};

/* ---------- one gold: the open chain glues; the reading of Fazang is argued ---------- */
SCENES.gold = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [1, null, 'argued']]);
  const a0 = clamp(u / 0.6) * out;
  const vals = GLUE.chain[Math.floor(u / 1.6) % GLUE.chain.length];
  net(a0, { dashThird: true, vals: at(S, 0, 0.5, 1.2) > 0 ? vals : null });
  txt('open chain · 开链：x₁ = x₂ = x₃', 520, 214, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: a0 });
  const g = at(S, 0, 0.6, 1.0) * out;
  const chainTxt = GLUE.chain.map(s => s.join('')).join(' · ');
  txt(`glued: ${GLUE.chain.length} / 8 → ${chainTxt}`, 520, 820, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.now, a: g });
  /* the argued panel */
  const p = at(S, 1, 0.7) * out, x = 960, w = 780;
  panel(x, 236, w, 560, p, C.argued, 'MODEL · ARGUED · 诠释');
  const q = Q(S, 1, 'readouts of one body', 0.6) * out;
  txt('jewel i  =  readout qᵢ(x) of one body x', x + 36, 324, { size: 30, fam: F.math, w: 700, c: C.argued, a: p });
  txt('一珠一读出，同一本体 x', x + 36, 370, { size: 26, fam: F.zh, w: 700, c: C.argued, a: q });
  const l2 = at(S, 2, 0.7) * out;
  txt('法藏《华严金师子章》', x + 36, 452, { size: 30, fam: F.zh, w: 900, c: C.white, a: l2 });
  txt('“一一毛头，现一切师子；', x + 36, 504, { size: 28, fam: F.zh, w: 700, c: C.white, a: l2 * 0.9 });
  txt('  一切毛头所现师子，复现一切师子。”', x + 36, 546, { size: 28, fam: F.zh, w: 700, c: C.white, a: l2 * 0.9 });
  txt('one gold · 同一金体', x + 36, 592, { size: 24, fam: F.zh, w: 700, c: C.argued, a: Q(S, 2, 'one gold', 0.6) * out });
  const r = at(S, 3, 0.6) * out, r2 = Q(S, 3, 'local agreement alone', 0.6) * out;
  txt('argued in the text, not a Lean result', x + 36, 664, { size: 24, fam: F.mono, w: 700, c: C.argued, a: r });
  txt('theorem: local agreement alone ⇏ a global state', x + 36, 716, { size: 24, fam: F.math, w: 700, c: C.white, a: r2 });
  txt('定理只说：仅有局部相容并不足够', x + 36, 760, { size: 24, fam: F.zh, w: 700, c: C.white, a: r2 });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closingCard(S, { from: 0.2, y: 300 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[2], 2, 6);
  ctx.save(); ctx.translate(430, 560); ctx.scale(0.8, 0.8);
  diamond(0, 0, 1, { removed: 0b0001, labels: 0 });
  ctx.restore();
  txt('R = {c₀} · E ceases', 430, 760, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan });
  txt(DATA.film.title_zh, 1250, 380, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1250, 470, { size: 40, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('source cut  ⇔  hits every minimal support', 1250, 590, { size: 38, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  txt('three jewels · locally compatible · no global state', 1250, 650, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag });
  bloom(0.55);
  txt(`${DATA.book.code} · FILM`, 1250, 790, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1250, 846, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  txt(DATA.book.title.en, 1250, 890, { size: 22, fam: F.disp, w: 700, align: 'center', c: C.white, a: 0.8 });
  hud(t, 1200, 2, TL.scenes[2]);
  post(3);
};
