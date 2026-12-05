/* Film · Morning Star, Evening Star, and Tolerance Drift · 晨星、暮星与容差漂移 (book western-philosophy, chapter 3).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly, from the definitions that
   trureturing formalizes:
     D5/S0/Naming/GraphPairingCriterion.lean — for f : A → B, the rows a ↦ (b ↦ f a = b) and the columns
       b ↦ (a ↦ f a = b) are both injective iff f is injective and (range f)ᶜ is a subsingleton;
     D5/S0/Naming/ToleranceNonGroup.lean — permutationAction: act p s = s ∘ p⁻¹ on Fin 3 → Fin 3,
       abc = [0,1,2], acb = [0,2,1], bac = [1,0,2], cab = [2,0,1], sentenceMeaning s = 1 if s = cab else 0,
       swapLast = swap 1 2, swapFirst = swap 0 1, toleranceSet ε s = {p | dist (m (p · s)) (m s) ≤ ε}.
   The planets, names and the sixth planet are an illustration computed here.
   On load, FILM.init rechecks both sides of the graph criterion on every map from at most 3 names to at most
   4 objects, the counts shown on screen, the three swaps, the tolerance set at abc, the action law
   act (p₂ ∘ p₁) = act p₂ ∘ act p₁ for all 36 pairs, and the 4 escaping pairs out of 25; any disagreement is a
   page error, which stops the render. */
'use strict';

/* ---------- naming maps ---------- */
const NM = (() => {
  const names = [['Hesperus', '暮星'], ['Phosphorus', '晨星'], ['Mars', '火星']];
  const objs = [['planet 2', 'Venus · 金星', '2'], ['planet 4', 'Mars · 火星', '4'], ['planet 5', 'Jupiter · 木星', '5'], ['planet 6', 'Saturn · 土星', '6']];
  const f = [0, 0, 1];                                     // Hesperus, Phosphorus ↦ planet 2; Mars ↦ planet 4
  const rows = (g, n) => g.map(b => Array.from({ length: n }, (_, j) => b === j));
  const cols = (g, n) => Array.from({ length: n }, (_, j) => g.map(b => b === j));
  const key = v => v.map(x => (x ? 1 : 0)).join('');
  const distinct = vs => new Set(vs.map(key)).size === vs.length;
  const separates = (g, n) => distinct(rows(g, n)) && distinct(cols(g, n));
  const criterion = (g, n) => new Set(g).size === g.length && n - new Set(g).size <= 1;
  const allMaps = (m, n) => {
    const out = [];
    const rec = (pre) => { if (pre.length === m) { out.push(pre); return; } for (let j = 0; j < n; j++) rec(pre.concat([j])); };
    rec([]);
    return out;
  };
  return { names, objs, f, rows, cols, key, separates, criterion, allMaps };
})();
const MAPS33 = NM.allMaps(3, 3), MAPS24 = NM.allMaps(2, 4);
const PASS33 = MAPS33.filter(g => NM.separates(g, 3)).length, PASS24 = MAPS24.filter(g => NM.separates(g, 4)).length;
let MAPS_CHECKED = 0;

/* ---------- word orders on Fin 3 ---------- */
const TOL = (() => {
  const eq = (s, t) => s.every((x, i) => x === t[i]);
  const inv = p => { const q = [0, 0, 0]; p.forEach((y, i) => { q[y] = i; }); return q; };
  const act = (p, s) => { const q = inv(p); return [0, 1, 2].map(i => s[q[i]]); };   // s ∘ p⁻¹
  const comp = (p2, p1) => [0, 1, 2].map(i => p2[p1[i]]);                          // p₂ * p₁ = p₂ ∘ p₁
  const ABC = [0, 1, 2], ACB = [0, 2, 1], BAC = [1, 0, 2], CAB = [2, 0, 1];
  const meaning = s => (eq(s, CAB) ? 1 : 0);
  const swapLast = [0, 2, 1], swapFirst = [1, 0, 2], one = [0, 1, 2];
  const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const tol = (eps, s) => perms.filter(p => Math.abs(meaning(act(p, s)) - meaning(s)) <= eps);
  return { eq, inv, act, comp, ABC, ACB, BAC, CAB, meaning, swapLast, swapFirst, one, perms, tol };
})();
const WORD = s => s.map(i => 'abc'[i]).join('');
const TOL0 = TOL.tol(0, TOL.ABC);
const ESC = new Set();
TOL0.forEach((p1, i) => TOL0.forEach((p2, j) => { if (TOL.meaning(TOL.act(p2, TOL.act(p1, TOL.ABC))) !== TOL.meaning(TOL.ABC)) ESC.add(i * 5 + j); }));
const S1 = TOL.act(TOL.swapLast, TOL.ABC), S2 = TOL.act(TOL.swapFirst, S1), SB = TOL.act(TOL.swapFirst, TOL.ABC);

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  const r = NM.rows(NM.f, 3), c3 = NM.cols(NM.f, 3), c4 = NM.cols(NM.f, 4);
  if (NM.key(r[0]) !== NM.key(r[1])) E.push('graph: the rows of Hesperus and Phosphorus should coincide');
  if (new Set(c3.map(NM.key)).size !== 3) E.push('graph: with three planets the columns should separate');
  if (NM.key(c4[2]) !== NM.key(c4[3]) || NM.key(c4[2]) !== '000') E.push('graph: planets 5 and 6 should share the empty column');
  for (let m = 0; m <= 3; m++) for (let n = 0; n <= 4; n++) NM.allMaps(m, n).forEach(g => {
    MAPS_CHECKED++;
    if (NM.separates(g, n) !== NM.criterion(g, n)) E.push(`graph criterion fails for ${JSON.stringify(g)} into ${n}`);
  });
  if (MAPS33.length !== 27 || PASS33 !== 6 || MAPS24.length !== 16 || PASS24 !== 0) E.push(`map counts ${PASS33}/${MAPS33.length}, ${PASS24}/${MAPS24.length}`);
  if (!TOL.eq(S1, TOL.ACB) || !TOL.eq(SB, TOL.BAC) || !TOL.eq(S2, TOL.CAB)) E.push('swaps: abc → acb → cab, abc → bac');
  if (TOL0.length !== 5 || !TOL0.some(p => TOL.eq(p, TOL.one)) || !TOL0.some(p => TOL.eq(p, TOL.swapLast)) || !TOL0.some(p => TOL.eq(p, TOL.swapFirst)))
    E.push('tolerance set at abc should have 5 elements, including 1, swapLast and swapFirst');
  if (TOL0.some(p => TOL.eq(p, TOL.comp(TOL.swapFirst, TOL.swapLast)))) E.push('swapFirst * swapLast should escape the tolerance set');
  TOL.perms.forEach(p1 => TOL.perms.forEach(p2 => [TOL.ABC, TOL.ACB, TOL.CAB].forEach(s => {
    if (!TOL.eq(TOL.act(TOL.comp(p2, p1), s), TOL.act(p2, TOL.act(p1, s)))) E.push('action law fails');
  })));
  if (ESC.size !== 4) E.push(`escaping pairs: ${ESC.size}, expected 4`);
});
Object.assign(FILM.speed, { open: 0.03, graph: 0.015, columns: 0.016, every: 0.02, tolerance: 0.014, drift: 0.02, close: 0.025 });

/* ---------- helpers ---------- */
const fitSize = (s, size, fam, w, ls, maxW) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
const outOf = S => clamp((S.d - S.u) / 0.6);
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const size = o.size || 26, head = STR.en.lean || 'LEAN ✓', wh = tw(head, 17, F.mono, 700, 1) + 20;
  fillBox(x, y - 25, wh, 32, C.lean, a);
  txt(head, x + 10, y - 3, { size: 17, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short || r.name, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  if (o.full !== false) {
    const lab = r.label || r.name, maxW = o.maxW || 1500;
    txt(lab, x, y + 30, { size: fitSize(lab, 15, F.mono, 400, 0, maxW), fam: F.mono, c: C.dim, a: a * 0.9 });
  }
}
function closeCard(S, chapter) {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  const zh = b.title.zh.split('：'), en = b.title.en.split(': ');
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 214, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(zh[0], cx, 306, { size: 76, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  if (zh[1]) txt(zh[1], cx, 362, { size: fitSize(zh[1], 34, F.zh, 700, 0, 1500), fam: F.zh, w: 700, align: 'center', c: C.white, a: a * 0.88 });
  txt(en[0], cx, 428, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  if (en[1]) txt(en[1], cx, 470, { size: fitSize(en[1], 26, F.disp, 700, 1, 1500), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.8, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(`${chapter.zh} · ${chapter.en}`, cx, 532, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
  const ft = `FILM · ${f.title.toUpperCase()}`;
  txt(ft, cx, 580, { size: fitSize(ft, 22, F.mono, 700, 3, 1500), fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, 616, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - 1.7) / 0.8) * a;
  const y = leanList(cx, 676, p3, { align: 'center', size: 18, gap: 34 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 12, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
function tick(x, y, ok, a, size = 30) {
  txt(ok ? '✓' : '✗', x, y, { size, fam: F.math, w: 700, align: 'right', c: ok ? C.cyan : C.mag, a });
}

/* ---------- the naming panel and its graph table ---------- */
const NY = [300, 400, 500, 590];
function namingPanel(a, o = {}) {
  if (a <= 0.003) return;
  panel(160, 200, 760, 440, a, C.cyan, 'NAMING MAP  f : names → objects · 命名映射');
  const nA = o.names || [1, 1, 1], six = o.six || 0;
  NM.names.forEach(([n, z], i) => {
    const na = a * nA[i];
    txt(n, 200, NY[i] + 8, { size: 30, fam: F.disp, w: 700, c: C.white, a: na });
    txt(z, 200, NY[i] + 36, { size: 18, fam: F.zh, w: 700, c: C.dim, a: na });
    const j = NM.f[i];
    arrow(430, NY[i], 610, NY[j], o.hotNames && i < 2 ? C.mag : C.cyan, na * (o.arrows == null ? 1 : o.arrows), 2.4);
  });
  NM.objs.forEach(([n, s], j) => {
    const oa = a * (j === 3 ? six : 1);
    if (oa <= 0.003) return;
    const unnamed = !NM.f.includes(j);
    txt(n, 640, NY[j] + 8, { size: 28, fam: F.math, w: 700, c: unnamed ? C.dim : C.white, a: oa });
    txt(s, 640, NY[j] + 34, { size: 17, fam: F.zh, w: 700, c: C.dim, a: oa });
    if (unnamed) txt('no name', 900, NY[j] + 8, { size: 18, fam: F.mono, w: 700, align: 'right', c: C.mag, a: oa * (o.noName == null ? 1 : o.noName) });
  });
}
const TX = [1250, 1360, 1470, 1580], TY = [310, 400, 490];
function graphTable(a, o = {}) {
  if (a <= 0.003) return;
  panel(980, 200, 740, 440, a, C.cyan, 'GRAPH  [ f(a) = b ] · 图谱');
  const nc = o.six > 0 ? 4 : 3;
  txt('planet', 1010, 266, { size: 18, fam: F.mono, c: C.dim, a });
  for (let j = 0; j < nc; j++) {
    const ca = a * (j === 3 ? o.six : 1);
    txt(NM.objs[j][2], TX[j], 268, { size: 26, fam: F.orb, w: 700, align: 'center', c: C.white, a: ca });
  }
  const R = NM.rows(NM.f, 4);
  NM.names.forEach(([n], i) => {
    const ra = a * (o.rowA ? o.rowA[i] : 1);
    txt(n, 1010, TY[i] + 9, { size: 24, fam: F.disp, w: 700, c: C.white, a: ra });
    for (let j = 0; j < nc; j++) {
      const ca = ra * (j === 3 ? o.six : 1), on = R[i][j];
      box(TX[j] - 42, TY[i] - 30, 84, 60, on ? C.cyan : C.dim, ca * (on ? 1 : 0.45), on ? 2 : 1, on ? rgba(C.cyan, 0.2) : 'rgba(4,10,24,0.5)');
      txt(on ? '1' : '0', TX[j], TY[i] + 11, { size: 30, fam: F.mono, w: 700, align: 'center', c: on ? C.white : C.dim, a: ca });
    }
  });
  /* highlights: rows (o.rowHot) and columns (o.colHot), drawn as outlines around the cells */
  (o.rowHot || []).forEach(([i, col, h]) => {
    if (h <= 0.003) return;
    box(TX[0] - 52, TY[i] - 38, TX[nc - 1] - TX[0] + 104, 76, col, a * h, 2.6);
  });
  (o.colHot || []).forEach(([j, col, h]) => {
    if (h <= 0.003) return;
    box(TX[j] - 50, TY[0] - 66, 100, TY[2] - TY[0] + 106, col, a * h, 2.6);
  });
}

/* ---------- sentences as word tiles ---------- */
function tiles(x, y, s, a, o = {}) {
  if (a <= 0.003) return;
  const tw0 = o.w || 80, pitch = tw0 + (o.gap || 14), col = o.col || C.cyan;
  s.forEach((wd, i) => {
    box(x + i * pitch, y, tw0, tw0, col, a, 2, rgba(col, 0.14));
    txt('abc'[wd], x + i * pitch + tw0 / 2, y + tw0 * 0.66, { size: tw0 * 0.56, fam: F.orb, w: 700, align: 'center', c: C.white, a });
  });
}

/* ---------- scenes ---------- */
SCENES.open = S => {
  const u = S.u, out = outOf(S);
  const tA = clamp(u / 0.6) * (1 - at(S, 0, 0.7, 0.8)) * out;
  if (tA > 0) {
    const p = clamp(u / 1.4), en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: tA, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 470, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, a: tA * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 3), W / 2, 566, { size: fitSize(en, 46, F.orb, 900, 5, 1560), fam: F.orb, w: 900, align: 'center', c: C.white, a: tA, ls: 5, ab: 2 });
  }
  badge(at(S, 0, 0.5, 0.9) * out, 'argued');
  txt('ÜBER SINN UND BEDEUTUNG · 1892', W / 2, 270, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.argued, a: at(S, 0, 0.6, 1.6) * out, ls: 4 });
  const s1 = Q(S, 0, 'Hesperus is Hesperus', 0.5) * out, s2 = Q(S, 0, 'Hesperus is Phosphorus', 0.5) * out;
  txt('Hesperus  =  Hesperus', W / 2, 370, { size: 50, fam: F.math, w: 700, align: 'center', c: C.white, a: s1 });
  txt('a = a · tells us nothing · 不足道', W / 2, 412, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.dim, a: s1 });
  txt('Hesperus  =  Phosphorus', W / 2, 490, { size: 50, fam: F.math, w: 700, align: 'center', c: C.white, a: s2 });
  txt('a = b · a discovery · 一项发现', W / 2, 532, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.now, a: s2 });
  /* two names, one planet */
  const d = Q(S, 1, 'Both names refer to Venus', 0.6) * out;
  if (d > 0) {
    txt('HESPERUS', 560, 640, { size: 30, fam: F.orb, w: 700, align: 'center', c: C.white, a: d });
    txt('evening star · 暮星', 560, 672, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.dim, a: d });
    txt('PHOSPHORUS', 1360, 640, { size: 30, fam: F.orb, w: 700, align: 'center', c: C.white, a: d });
    txt('morning star · 晨星', 1360, 672, { size: 18, fam: F.zh, w: 700, align: 'center', c: C.dim, a: d });
    arrow(640, 690, 880, 770, C.cyan, d, 2.6);
    arrow(1280, 690, 1040, 770, C.cyan, d, 2.6);
    txt('VENUS · 金星', W / 2, 808, { size: 32, fam: F.orb, w: 700, align: 'center', c: C.cyan, a: d });
    txt('Bedeutung · same reference · 指称相同', W / 2, 848, { size: 20, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: Q(S, 1, 'the reference is the same', 0.5) * out });
    txt('Sinn · the sense differs · 涵义不同', W / 2, 648, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.argued, a: Q(S, 1, 'the sense', 0.5) * out });
  }
};

SCENES.graph = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed']]);
  const pa = clamp(u / 0.5) * out;
  const hp = Q(S, 0, 'Hesperus and Phosphorus', 0.5), mars = Q(S, 0, 'Mars to the fourth', 0.5);
  namingPanel(pa, { names: [hp, hp, mars], noName: Q(S, 1, 'no name here', 0.5), hotNames: Q(S, 2, 'identical', 0.4) > 0 });
  txt('f(Hesperus) = f(Phosphorus) = planet 2', 200, 612, { size: 22, fam: F.mono, w: 700, c: C.now, a: pa * Q(S, 2, 'identical', 0.5) });
  const ta = Q(S, 1, 'Read the graph by rows', 0.6) * out;
  const rh = Q(S, 1, 'each name', 0.4), coll = Q(S, 2, 'identical', 0.5);
  graphTable(ta, {
    rowHot: [[0, coll > 0 ? C.mag : C.cyan, Math.max(rh * (1 - coll), coll)], [1, coll > 0 ? C.mag : C.cyan, Math.max(rh * (1 - coll), coll)], [2, C.cyan, rh * (1 - coll)]]
  });
  const R = NM.rows(NM.f, 3);
  txt(`row(Hesperus) = row(Phosphorus) = (${R[0].map(x => (x ? 1 : 0)).join(', ')})`, 1010, 600, { size: 21, fam: F.mono, w: 700, c: C.mag, a: ta * coll });
  stamp('ROWS COLLIDE', 1350, 760, Q(S, 2, 'cannot tell', 0.45) * out, C.mag, 40, -0.04);
};

SCENES.columns = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const pa = clamp(u / 0.4) * out, six = Q(S, 1, 'Add an unnamed sixth planet', 0.6);
  namingPanel(pa * 0.9, { six });
  const ch = Q(S, 0, 'by columns', 0.4), empty = Q(S, 0, 'is empty', 0.5), coll = Q(S, 1, 'two empty columns collide', 0.5);
  const crit = at(S, 2, 0.6) * out;
  graphTable(pa, {
    six,
    colHot: [[0, C.cyan, ch * (1 - empty)], [1, C.cyan, ch * (1 - empty)], [2, coll > 0 ? C.mag : C.now, Math.max(ch * (1 - empty), empty)], [3, C.mag, coll]]
  });
  txt('empty column = (0, 0, 0)', 1010, 600, { size: 21, fam: F.mono, w: 700, c: coll > 0 ? C.mag : C.now, a: pa * empty });
  stamp('COLUMNS COLLIDE', 1350, 760, coll * (1 - crit), C.mag, 40, -0.04);
  /* the criterion, then the Lean theorem */
  txt('rows separate  ∧  columns separate   ⟺   f injective  ∧  at most one unnamed object', W / 2, 718, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: crit });
  txt('行列皆分离  ⟺  无两名共指  ∧  无名对象至多一个', W / 2, 766, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.dim, a: crit });
  leanChip(160, 834, 'D5/S0/Naming/GraphPairingCriterion.graph_pairing_separating_iff', Q(S, 2, 'the exact criterion', 0.6) * out, { size: 22, maxW: 1500 });
};

function mini(x, y, g, n, cell, a, pass, col) {
  const m = g.length;
  box(x - 6, y - 6, n * cell + 12, m * cell + 12, pass ? col : C.dim, a * (pass ? 1 : 0.35), pass ? 2 : 1);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    const on = g[i] === j;
    fillBox(x + j * cell + 1, y + i * cell + 1, cell - 2, cell - 2, on ? (pass ? col : C.white) : C.dim, a * (on ? (pass ? 0.95 : 0.5) : 0.16));
  }
}
SCENES.every = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, null, 'argued']]);
  const pa = at(S, 0, 0.6) * out;
  panel(160, 200, 740, 470, pa, C.cyan, '3 NAMES → 3 OBJECTS · 27 MAPS');
  const s0 = phraseAt(S, 0, 'From three names');
  MAPS33.forEach((g, k) => {
    const a = pa * clamp((S.u - s0 - k * 0.07) / 0.3);
    mini(200 + (k % 9) * 76, 270 + Math.floor(k / 9) * 110, g, 3, 13, a, NM.separates(g, 3), C.cyan);
  });
  txt(`${PASS33} of ${MAPS33.length} pass: the one-to-one pairings`, 200, 630, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: pa * Q(S, 0, 'six of the twenty-seven', 0.5) });
  const pb = at(S, 1, 0.6) * out;
  panel(980, 200, 740, 470, pb, C.cyan, '2 NAMES → 4 OBJECTS · 16 MAPS');
  const s1 = lineAt(S, 1).s + 0.6;
  MAPS24.forEach((g, k) => {
    const a = pb * clamp((S.u - s1 - k * 0.07) / 0.3);
    mini(1020 + (k % 8) * 86, 290 + Math.floor(k / 8) * 130, g, 4, 13, a, NM.separates(g, 4), C.cyan);
  });
  txt('4 objects − at most 2 named = 2 unnamed, always', 1020, 580, { size: 20, fam: F.mono, w: 700, c: C.dim, a: pb * Q(S, 1, 'two objects always', 0.5) });
  txt(`${PASS24} of ${MAPS24.length} pass`, 1020, 630, { size: 24, fam: F.mono, w: 700, c: C.mag, a: pb * Q(S, 1, 'none of the sixteen', 0.5) });
  txt(`both sides of the criterion agree on all ${MAPS_CHECKED} maps from ≤ 3 names to ≤ 4 objects, checked here`, W / 2, 712, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: pb * (1 - at(S, 2, 0.5)) });
  const ma = at(S, 2, 0.6) * out;
  txt('whatever separates Hesperus from Phosphorus lies outside the graph', W / 2, 760, { size: 32, fam: F.disp, w: 700, align: 'center', c: C.argued, a: ma });
  txt('Frege: Sinn · sense · 涵义', W / 2, 816, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.argued, a: Q(S, 2, 'Frege located it', 0.5) * out });
  txt('MODEL', 1740, 816, { size: 16, fam: F.mono, w: 700, align: 'right', c: C.argued, a: ma * 0.8, ls: 2 });
};

const SENT = [['abc', TOL.ABC], ['acb', TOL.ACB], ['bac', TOL.BAC], ['cab', TOL.CAB]];
SCENES.tolerance = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed']]);
  txt('QUINE · WORD AND OBJECT · 1960 · 彻底翻译', 160, 186, { size: 20, fam: F.zh, w: 700, c: C.dim, a: at(S, 0, 0.6) * out });
  SENT.forEach(([nm, s], k) => {
    const x = 160 + k * 400;
    const ca = (k === 0 ? Q(S, 0, 'three-word sentences', 0.5) : Q(S, 1, nm, 0.4)) * out;
    if (ca <= 0.003) return;
    const m = TOL.meaning(s), mA = Q(S, 1, m ? 'mean one' : 'mean zero', 0.4) * out;
    box(x, 220, 340, 220, m && mA > 0 ? C.mag : C.cyan, ca * 0.7, 1.4, 'rgba(4,10,24,0.6)');
    txt(nm, x + 20, 256, { size: 22, fam: F.mono, w: 700, c: C.dim, a: ca });
    tiles(x + 30, 280, s, ca, { w: 80, gap: 16 });
    txt(`m = ${m}`, x + 30, 420, { size: 30, fam: F.math, w: 700, c: m ? C.mag : C.cyan, a: Math.min(ca, mA) });
  });
  const da = Q(S, 1, 'tolerance to zero', 0.5) * out;
  txt('tol(abc)  =  { p  :  | m(p · abc) − m(abc) |  ≤  ε },     ε = 0', 160, 520, { size: 32, fam: F.math, w: 700, c: C.white, a: da });
  const rows = [
    ['swapLast  (1 2)', TOL.swapLast, 'swapping the last two'],
    ['swapFirst (0 1)', TOL.swapFirst, 'swapping the first two']
  ];
  rows.forEach(([nm, p, ph], k) => {
    const a = Q(S, 2, ph, 0.5) * out, y = 604 + k * 64;
    const t = TOL.act(p, TOL.ABC), dm = Math.abs(TOL.meaning(t) - TOL.meaning(TOL.ABC));
    txt(`${nm} :   abc ↦ ${WORD(t)}`, 160, y, { size: 30, fam: F.mono, w: 700, c: C.white, a });
    txt(`| ${TOL.meaning(t)} − ${TOL.meaning(TOL.ABC)} | = ${dm} ≤ 0`, 900, y, { size: 30, fam: F.math, w: 700, c: C.white, a: a * Q(S, 2, 'Both keep meaning zero', 0.5) });
    tick(1400, y, dm <= 0, a * Q(S, 2, 'Both keep meaning zero', 0.5));
  });
  txt('both swaps ∈ tol(abc)  ·  the identity 1 ∈ tol(abc) as well', 160, 780, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 2, 'both swaps are tolerated', 0.5) * out });
};

SCENES.drift = S => {
  const u = S.u, out = outOf(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean']]);
  const g1 = clamp(u / 0.5) * out, g2 = Q(S, 0, 'Swap the last two', 0.5) * out, g3 = Q(S, 0, 'then the first two', 0.5) * out;
  const jump = Q(S, 0, 'jumps', 0.5) * out;
  const chain = [[TOL.ABC, 200, g1], [S1, 800, g2], [S2, 1400, g3]];
  chain.forEach(([s, x, a], k) => {
    const m = TOL.meaning(s), hot = k === 2;
    tiles(x, 250, s, a, { w: 84, gap: 14, col: hot && jump > 0 ? C.mag : C.cyan });
    txt(WORD(s), x + 140, 374, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
    txt(`m = ${m}`, x + 140, 424, { size: 32, fam: F.math, w: 700, align: 'center', c: m ? C.mag : C.cyan, a: hot ? Math.min(a, jump) : a });
  });
  arrow(510, 292, 770, 292, C.cyan, g2, 2.6);
  txt('swapLast (1 2)', 640, 240, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: g2 });
  arrow(1110, 292, 1370, 292, C.cyan, g3, 2.6);
  txt('swapFirst (0 1)', 1240, 240, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: g3 });
  const dm = Math.abs(TOL.meaning(S2) - TOL.meaning(TOL.ABC));
  txt(`| m(cab) − m(abc) | = | ${TOL.meaning(S2)} − ${TOL.meaning(TOL.ABC)} | = ${dm} > 0`, 200, 504, { size: 30, fam: F.math, w: 700, c: C.mag, a: jump });
  stamp('ESCAPED', 1540, 506, Q(S, 0, 'jumps', 0.45, 0.5) * out, C.mag, 36, -0.05);
  /* the ticket was issued at abc, the step is taken at acb */
  const t1 = Q(S, 1, 'tolerated at abc', 0.5) * out, t2 = Q(S, 1, 'acts on acb', 0.5) * out;
  txt(`ticket, checked at abc :   swapFirst · abc = ${WORD(SB)}   m = ${TOL.meaning(SB)}`, 200, 590, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: t1 });
  txt(`step, taken at acb :      swapFirst · acb = ${WORD(S2)}   m = ${TOL.meaning(S2)}`, 200, 636, { size: 24, fam: F.mono, w: 700, c: C.mag, a: t2 });
  txt(`only a triangle bound:  |m(cab) − m(abc)| ≤ |m(cab) − m(acb)| + ε = ${Math.abs(TOL.meaning(S2) - TOL.meaning(S1))} + 0`, 200, 682, { size: 22, fam: F.mono, w: 700, c: C.dim, a: Q(S, 1, 'says nothing', 0.5) * out });
  /* all 25 pairs of tolerated reorderings */
  const ga = at(S, 2, 0.6) * out;
  if (ga > 0) {
    const gx = 1440, gy = 574, c = 46;
    txt('p₂ →', gx, gy - 14, { size: 18, fam: F.mono, w: 700, c: C.dim, a: ga });
    txt('p₁ ↓', gx - 16, gy + 20, { size: 18, fam: F.mono, w: 700, align: 'right', c: C.dim, a: ga });
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
      const e = ESC.has(i * 5 + j), a = ga * clamp((S.u - lineAt(S, 2).s - 0.3 - (i * 5 + j) * 0.05) / 0.3);
      box(gx + j * c, gy + i * c, c - 6, c - 6, e ? C.mag : C.cyan, a * (e ? 1 : 0.5), e ? 2 : 1, e ? rgba(C.mag, 0.45) : rgba(C.cyan, 0.1));
    }
    txt(`${ESC.size} of ${TOL0.length * TOL0.length} escape`, gx + 2.5 * c - 3, gy + 5 * c + 34, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: Q(S, 2, 'four escape', 0.5) * out });
  }
  txt('1 ∈ tol(abc), yet tol(abc) is not closed under composition: not a group', 200, 750, { size: 22, fam: F.mono, w: 700, c: C.white, a: Q(S, 2, 'not closed under composition', 0.5) * out });
  leanChip(200, 818, 'D5/S0/Naming/ToleranceNonGroup.tolerance_non_group', Q(S, 2, 'Lean checks', 0.6) * out, { size: 22, maxW: 1100 });
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, { zh: '第三章 语言、指称与解释', en: 'Chapter 3 · Language, Reference, and Interpretation' });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 90.0;
  background(t, TL.scenes[5], 5, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1370, cy: 430, camZ: 7, lw: 1.4, dots: false });
  /* left: the colliding rows, then the drifting chain */
  const R = NM.rows(NM.f, 3);
  ['2', '4', '5'].forEach((h, j) => txt(h, 400 + j * 90, 214, { size: 24, fam: F.orb, w: 700, align: 'center', c: C.white }));
  NM.names.forEach(([n], i) => {
    const y = 262 + i * 74, hot = i < 2;
    txt(n, 110, y + 9, { size: 24, fam: F.disp, w: 700, c: C.white });
    R[i].forEach((on, j) => {
      box(400 + j * 90 - 36, y - 28, 72, 56, on ? (hot ? C.mag : C.cyan) : C.dim, on ? 1 : 0.45, on ? 2 : 1, on ? rgba(hot ? C.mag : C.cyan, 0.2) : 'rgba(4,10,24,0.5)');
      txt(on ? '1' : '0', 400 + j * 90, y + 10, { size: 26, fam: F.mono, w: 700, align: 'center', c: on ? C.white : C.dim });
    });
  });
  box(90, 226, 580, 144, C.mag, 0.9, 2.4);
  [[TOL.ABC, 110], [S1, 330], [S2, 550]].forEach(([s, x], k) => {
    tiles(x, 520, s, 1, { w: 52, gap: 8, col: k === 2 ? C.mag : C.cyan });
    txt(`m = ${TOL.meaning(s)}`, x + 82, 620, { size: 26, fam: F.math, w: 700, align: 'center', c: TOL.meaning(s) ? C.mag : C.cyan });
  });
  arrow(292, 546, 322, 546, C.cyan, 1, 2.4);
  arrow(512, 546, 542, 546, C.cyan, 1, 2.4);
  txt(DATA.film.title_zh, 1370, 380, { size: 80, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  const en = DATA.film.title.toUpperCase();
  txt(en, 1370, 470, { size: fitSize(en, 40, F.orb, 900, 4, 840), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('Hesperus = Phosphorus', 1370, 590, { size: 46, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1370, 740, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh.split('：')[0]} · 第三章`, 1370, 790, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 2100, 5, TL.scenes[5]);
  post(3);
};
