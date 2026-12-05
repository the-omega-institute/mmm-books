/* Film · Pairs and the Turning Triangle · 成对之卦与三转三角 (book omega-xuanxue, chapter 2).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     a figure is a list of bits, bottom line first (yin 0, yang 1); the hexagram cube Q₆ = {0,1}⁶ with an edge
     between figures that differ in one line (D5/S3/Combinatorics/Graph/Hypercube.lean);
     C = flip every line, Z = reverse the six lines; the orbit relation of a permutation (Equiv.Perm.SameCycle,
     D5/S3/FiniteGroups/Partitions/OrbitSymmetryDynamics.lean);
     the XOR triangle as trureturing defines it (D5/S3/Combinatorics/XorTriangle/ValueOne.lean):
       differences [b0, b1, …] = [b0 ⊕ b1, b1 ⊕ b2, …], leftEdge k xs = head xs :: leftEdge (k − 1) (differences xs),
       rightEdge row = leftEdge (length row) (reverse row)  — the right edge, from the top-right corner to the apex.
   On load, FILM.init recounts Q₆ (64 vertices, degree 6, 192 edges, shells 1 6 15 20 15 6 1), checks C² = Z² = id on
   all 64 figures, the orbit patterns of every permutation of 3 and 4 points, the R-orbits of the eight trigrams, the
   hexagram cycle 111000 → 000110 → 011001, and R³ = id on all 511 rows of length ≤ 8; any disagreement with what is
   drawn is a page error, which stops the render. The names of the figures are the tradition's (MODEL, argued colour). */
'use strict';

const PT = (() => {
  const differences = xs => { const out = []; for (let i = 0; i + 1 < xs.length; i++) out.push(xs[i] ^ xs[i + 1]); return out; };
  const leftEdge = (k, xs) => { const out = []; let r = xs; for (let i = 0; i < k; i++) { out.push(r.length ? r[0] : 0); r = differences(r); } return out; };
  const rightEdge = row => leftEdge(row.length, row.slice().reverse());
  const rows = row => { const out = [row]; while (out[out.length - 1].length > 1) out.push(differences(out[out.length - 1])); return out; };
  const key = b => b.join('');
  const bits = k => k.split('').map(Number);
  const all = n => [...Array(1 << n).keys()].map(v => [...Array(n).keys()].map(i => (v >> (n - 1 - i)) & 1));
  const ham = (a, b) => a.reduce((s, v, i) => s + (v !== b[i] ? 1 : 0), 0);
  const C = x => x.map(v => 1 - v), Z = x => x.slice().reverse();
  /* permutations of n points and their orbit patterns (the SameCycle partition) */
  function perms(n) {
    const out = [];
    const rec = (p, rest) => { if (!rest.length) { out.push(p); return; } rest.forEach((v, i) => rec(p.concat([v]), rest.filter((_, j) => j !== i))); };
    rec([], [...Array(n).keys()]);
    return out;
  }
  function orbitKey(p) {
    const seen = new Array(p.length).fill(false), blocks = [];
    for (let i = 0; i < p.length; i++) {
      if (seen[i]) continue;
      const b = []; let j = i;
      while (!seen[j]) { seen[j] = true; b.push(j); j = p[j]; }
      blocks.push(b.sort((x, y) => x - y).join(''));
    }
    return blocks.sort().join('|');
  }
  function patternStats(n) {
    const ps = perms(n), count = new Map();
    ps.forEach(p => count.set(orbitKey(p), (count.get(orbitKey(p)) || 0) + 1));
    const inv = ps.filter(p => p.every((v, i) => p[v] === i));
    const alone = p => count.get(orbitKey(p)) === 1;
    return { total: ps.length, involutions: inv.length, invAlone: inv.filter(alone).length, others: ps.length - inv.length, othersAlone: ps.filter(p => !inv.includes(p) && alone(p)).length };
  }
  /* the cycles of R on the eight trigrams */
  function cycles(list) {
    const seen = new Set(), out = [];
    list.forEach(k => {
      if (seen.has(k)) return;
      const c = []; let x = k;
      while (!seen.has(x)) { seen.add(x); c.push(x); x = key(rightEdge(bits(x))); }
      out.push(c);
    });
    return out;
  }
  return { differences, leftEdge, rightEdge, rows, key, bits, all, ham, C, Z, perms, orbitKey, patternStats, cycles };
})();

const TRI = { '000': ['坤', 'Earth'], '100': ['震', 'Thunder'], '010': ['坎', 'Water'], '001': ['艮', 'Mountain'],
  '011': ['巽', 'Wind'], '101': ['离', 'Fire'], '110': ['兑', 'Lake'], '111': ['乾', 'Heaven'] };
const HEX = { '100010': '屯', '010001': '蒙', '011101': '鼎', '101110': '革', '111000': '泰', '000110': '萃', '011001': '蛊' };
const TRIS = ['000', '001', '010', '011', '100', '101', '110', '111'];
const Q6 = PT.all(6);
const REF = '100010';  // 屯, the reference hexagram of the cube scene and the pairs scene
const EDGES6 = (() => { let e = 0; for (let i = 0; i < 64; i++) for (let j = i + 1; j < 64; j++) if (PT.ham(Q6[i], Q6[j]) === 1) e++; return e; })();
const DEG6 = [...new Set(Q6.map(x => Q6.filter(y => PT.ham(x, y) === 1).length))];
const SHELLS = [0, 1, 2, 3, 4, 5, 6].map(k => Q6.filter(x => PT.ham(x, PT.bits(REF)) === k).length);
const S4 = PT.patternStats(4), S3 = PT.patternStats(3);
const RCYC = PT.cycles(['001', '011', '000', '010']);
const TAI = (() => { const out = [[1, 1, 1, 0, 0, 0]]; for (let i = 0; i < 3; i++) out.push(PT.rightEdge(out[out.length - 1])); return out.map(PT.key); })();
const ROWS_CHECKED = (() => { let n = 0; for (let L = 0; L <= 8; L++) n += 1 << L; return n; })();
const PAIRING = (() => { const pal = Q6.filter(x => PT.key(PT.Z(x)) === PT.key(x)); return { pal: pal.length, nonPal: 64 - pal.length, palClosed: pal.every(x => PT.key(PT.Z(PT.C(x))) === PT.key(PT.C(x))) }; })();
const KLEIN = (() => { const x = PT.bits(REF); return [x, PT.Z(x), PT.C(x), PT.C(PT.Z(x))].map(PT.key); })();

FILM.init.push(() => {
  const E = window.FILM_ERRORS;
  if (Q6.length !== 64 || EDGES6 !== 192 || DEG6.join() !== '6') E.push(`Q6 changed: ${EDGES6} edges, degrees ${DEG6}`);
  if (SHELLS.join() !== '1,6,15,20,15,6,1') E.push(`shells: ${SHELLS}`);
  if (!Q6.every(x => PT.key(PT.C(PT.C(x))) === PT.key(x) && PT.key(PT.Z(PT.Z(x))) === PT.key(x))) E.push('C or Z is not an involution');
  if (Q6.filter(x => PT.key(PT.Z(x)) === PT.key(x)).length !== 8 || Q6.some(x => PT.key(PT.C(x)) === PT.key(x))) E.push('fixed points of C, Z changed');
  if (PAIRING.pal !== 8 || PAIRING.nonPal !== 56 || !PAIRING.palClosed) E.push(`pairing rule counts: ${JSON.stringify(PAIRING)}`);
  if (KLEIN.join() !== '100010,010001,011101,101110' || KLEIN.some(k => !HEX[k])) E.push(`Klein orbit: ${KLEIN}`);
  if (S3.total !== 6 || S3.involutions !== 4 || S3.invAlone !== 4 || S3.othersAlone !== 0) E.push('S3 orbit patterns changed');
  if (S4.total !== 24 || S4.involutions !== 10 || S4.invAlone !== 10 || S4.others !== 14 || S4.othersAlone !== 0) E.push(`S4 orbit patterns: ${JSON.stringify(S4)}`);
  if (RCYC.map(c => c.join('>')).join('|') !== '001>111>100|011>101>110|000|010') E.push(`trigram R-cycles: ${RCYC.map(c => c.join('>'))}`);
  if (TAI.join() !== '111000,000110,011001,111000') E.push(`hexagram cycle: ${TAI}`);
  if (PT.key(PT.rightEdge([0, 0, 1])) !== '111') E.push('R(001) changed');
  let bad = 0;
  for (let L = 0; L <= 8; L++) for (const w of PT.all(L)) {
    const r3 = PT.rightEdge(PT.rightEdge(PT.rightEdge(w)));
    if (PT.key(r3) !== PT.key(w) && bad++ < 3) E.push(`R³ ≠ id at ${PT.key(w)}`);
  }
  if (ROWS_CHECKED !== 511) E.push('row count');
  if (!PT.all(3).some(w => PT.key(PT.rightEdge(PT.rightEdge(w))) !== PT.key(w))) E.push('R² = id on trigrams');
  TAI.forEach(k => { if (!HEX[k]) E.push(`no name for ${k}`); });
  for (const gid of Object.values(GID)) { const r = leanCite(gid); if (!r || r.kind !== 'theorem') E.push(`film.json does not cite the theorem ${gid}`); }
});
Object.assign(FILM.speed, { open: 0.02, cube: 0.016, pairs: 0.016, triangle: 0.02, orbits: 0.02, model: 0.012, close: 0.025 });

/* ---------- helpers ---------- */
const GID = {
  regular: 'D5/S3/Combinatorics/Graph/Hypercube.hypercube_regular',
  edges: 'D5/S3/Combinatorics/Graph/Hypercube.hypercube_edge_count',
  orbit: 'D5/S3/FiniteGroups/Partitions/OrbitSymmetryDynamics.orbit_relation_determines_iff',
  cube: 'D5/S3/Combinatorics/XorTriangle/ReversibleSideMap.rightEdge_cube'
};
const fit = (s, size, fam, w, maxW, ls = 0) => { const m = tw(s, size, fam, w, ls); return m > maxW ? size * maxW / m : size; };
const fade = (S, k = 0.6) => clamp((S.d - S.u) / k);
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0.003) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', size = o.size || 26, maxW = o.maxW || 760;
  const wh = tw(head, 18, F.mono, 700, 1) + 20, wn = tw(r.short, size, F.mono, 700);
  const ls = fit(r.label, 15, F.mono, 400, maxW);
  const total = Math.max(wh + 14 + wn, tw(r.label, ls, F.mono, 400));
  const x0 = o.align === 'center' ? x - total / 2 : x;
  fillBox(x0, y - 24, wh, 32, C.lean, a);
  txt(head, x0 + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short, x0 + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  txt(r.label, x0, y + 30, { size: ls, fam: F.mono, c: C.lean, a: a * 0.72 });
}
function yao(cx, y, w, bit, a, col, h = 14) {
  if (a <= 0.003) return;
  if (bit) fillBox(cx - w / 2, y - h / 2, w, h, col, a);
  else { const g = w * 0.22; fillBox(cx - w / 2, y - h / 2, (w - g) / 2, h, col, a); fillBox(cx + g / 2, y - h / 2, (w - g) / 2, h, col, a); }
}
/* a figure of stacked lines, bottom line (first bit) at the bottom */
function figure(bs, cx, cy, w, a, col, gap = 30, h = 14) { const n = bs.length; bs.forEach((b, i) => yao(cx, cy + ((n - 1) / 2 - i) * gap, w, b, a, col, h)); }
/* a card: figure, bits and (argued colour) name */
function card(k, x, y, a, o = {}) {
  if (a <= 0.003) return;
  const on = o.hot || 0, w = o.w || 130, h = o.h || 150, six = k.length === 6;
  box(x - w / 2, y - h / 2, w, h, on > 0 ? C.now : C.cyan, a * (0.55 + 0.45 * on), on > 0 ? 2.4 : 1.3, on > 0 ? rgba(C.now, 0.1 * on) : 'rgba(4,10,24,0.66)');
  const col = mix(C.white, C.now, on);
  if (six) figure(PT.bits(k), x, y - 18, w * 0.5, a, col, h * 0.095, Math.max(4, h * 0.05));
  else figure(PT.bits(k), x, y - 16, w * 0.52, a, col, h * 0.16, Math.max(6, h * 0.07));
  txt(k, x, y + h / 2 - 16, { size: o.bitsSize || 20, fam: F.mono, w: 700, align: 'center', c: col, a });
  const name = six ? HEX[k] : (TRI[k] || [])[0];
  if (name && o.name !== false) {
    const en = !six && o.en !== false ? ` ${TRI[k][1]}` : '';
    const ns = o.nameSize || 22, pos = o.namePos || 'above';
    const nx = pos === 'left' ? x - w / 2 - 14 : pos === 'right' ? x + w / 2 + 14 : x;
    const ny = pos === 'below' ? y + h / 2 + ns + 8 : pos === 'above' ? y - h / 2 - 12 : y + ns * 0.35;
    txt(name + en, nx, ny, { size: ns, fam: F.zh, w: 700, align: pos === 'left' ? 'right' : pos === 'right' ? 'left' : 'center', c: C.argued, a: a * (o.nameA == null ? 1 : o.nameA) });
  }
}
function titleCard(u, ta) {
  const p = clamp(u / 1.3), en = DATA.film.title.toUpperCase();
  txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
  txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
  txt(scramble(en, p, 5), W / 2, 600, { size: fit(en, 56, F.orb, 900, 1500, 10), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 10, ab: 2 });
}
function endCard(S, chapter) {
  const a = clamp((S.u - 0.1) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 330, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 236, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, 318, { size: fit(b.title.zh, 66, F.zh, 900, 1440), fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, 374, { size: fit(b.title.en, 34, F.disp, 700, 1440, 1), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 1 });
  const p2 = clamp((S.u - 0.9) / 0.8) * a;
  txt(chapter, cx, 446, { size: fit(chapter, 30, F.zh, 700, 1500), fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()} · ${f.title_zh}`, cx, 496, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  const p3 = clamp((S.u - 1.7) / 0.8) * a;
  const y = leanList(cx, 578, p3, { align: 'center', size: 19, gap: 40 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 14, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}

/* ---------- 1 · the eight trigrams on a cube ---------- */
const CUBE_POS = k => { const [b0, b1, b2] = PT.bits(k); return [1010 + 300 * b0 + 190 * b2, 710 - 250 * b1 - 150 * b2]; };
const WALK = ['000', '100', '110', '111'];
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = fade(S);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.3) / 0.6));
  if (ta > 0) titleCard(u, ta);
  badge(at(S, 0, 0.5, 0.6) * out, 'computed');
  /* the reading convention */
  const a0 = at(S, 0, 0.6, 0.6) * out;
  panel(150, 250, 560, 470, a0, C.cyan, 'ONE FIGURE · 一个卦');
  yao(300, 360, 150, 1, a0, C.white, 16); txt('yang = 1', 420, 368, { size: 28, fam: F.mono, w: 700, c: C.white, a: a0 });
  yao(300, 430, 150, 0, a0, C.white, 16); txt('yin = 0', 420, 438, { size: 28, fam: F.mono, w: 700, c: C.white, a: a0 });
  const ex = Q(S, 0, 'from the bottom up', 0.6) * out;
  figure([1, 0, 0], 300, 590, 150, ex, C.white, 46, 16);
  ['b₀ = 1', 'b₁ = 0', 'b₂ = 0'].forEach((s, i) => txt(s, 420, 590 + (1 - i) * 46 + 9, { size: 26, fam: F.math, w: 700, c: i === 0 ? C.now : C.cyan, a: ex }));
  arrow(205, 650, 205, 525, C.now, ex, 2.5);
  txt('100', 300, 690, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: ex });
  /* the cube */
  const a1 = at(S, 1, 0.8) * out;
  if (a1 > 0) {
    TRIS.forEach(k => TRIS.forEach(m => {
      if (k < m && PT.ham(PT.bits(k), PT.bits(m)) === 1) { const [x1, y1] = CUBE_POS(k), [x2, y2] = CUBE_POS(m); line(x1, y1, x2, y2, C.cyan, a1 * 0.55, 2); }
    }));
    /* the walker: one line at a time */
    const w0 = phraseAt(S, 1, 'changing one line'), step = 0.9, wp = clamp((u - w0) / (step * 3));
    const seg = Math.min(2, Math.floor(wp * 3)), f = wp * 3 - seg;
    const cur = wp >= 1 ? 3 : (f > 0.5 ? seg + 1 : seg);
    TRIS.forEach(k => {
      const [x, y] = CUBE_POS(k), on = u > w0 && WALK.indexOf(k) === cur ? 1 : 0;
      card(k, x, y, a1, { w: 116, h: 112, hot: on, name: false, bitsSize: 18 });
    });
    if (u > w0) {
      const [x1, y1] = CUBE_POS(WALK[seg]), [x2, y2] = CUBE_POS(WALK[seg + 1]);
      dot(lerp(x1, x2, ease(Math.min(1, f))), lerp(y1, y2, ease(Math.min(1, f))), 16, 'c', a1);
    }
    txt('8 = 2³ corners · 12 edges', 1250, 820, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: a1 });
  }
};

/* ---------- 2 · sixty-four hexagrams on a six-cube ---------- */
const G0 = { x: 190, y: 220, c: 68 };
const cellXY = k => [G0.x + G0.c * (TRIS.indexOf(k.slice(3)) + 0.5), G0.y + G0.c * (TRIS.indexOf(k.slice(0, 3)) + 0.5)];
const SHELL_COL = d => d === 0 ? C.now : mix(C.mag, C.cyan, (d - 1) / 5);
SCENES.cube = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean counts the edges', 'lean'], [2, null, 'computed']]);
  const ref = PT.bits(REF), nb = Q6.filter(x => PT.ham(x, ref) === 1).map(PT.key);
  const hiN = at(S, 1, 0.5), shell = at(S, 2, 0.8);
  txt('upper trigram →', G0.x, G0.y - 16, { size: 20, fam: F.mono, w: 700, c: C.dim, a: at(S, 0, 0.6) * out });
  txt('lower ↓', G0.x - 14, G0.y + 26, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a: at(S, 0, 0.6) * out });
  Q6.forEach((x, i) => {
    const k = PT.key(x), [cx, cy] = cellXY(k), d = PT.ham(x, ref);
    const p = clamp((u - L0.s - 0.3 - 0.025 * i) / 0.3) * out;
    if (p <= 0) return;
    const isRef = k === REF, isNb = nb.includes(k);
    const col = shell > 0 ? mix(C.white, SHELL_COL(d), shell) : isRef && hiN > 0 ? mix(C.white, C.now, hiN) : isNb && hiN > 0 ? mix(C.white, C.cyan, hiN) : C.white;
    if (shell > 0) fillBox(cx - G0.c / 2 + 2, cy - G0.c / 2 + 2, G0.c - 4, G0.c - 4, rgba(SHELL_COL(d), 0.22), p * shell);
    else if ((isRef || isNb) && hiN > 0) box(cx - G0.c / 2 + 3, cy - G0.c / 2 + 3, G0.c - 6, G0.c - 6, isRef ? C.now : C.cyan, p * hiN, 2);
    figure(x, cx, cy, 36, p * (hiN > 0 && shell === 0 && !isRef && !isNb ? 0.55 : 1), col, 7.5, 4);
  });
  /* right column */
  const a0 = at(S, 0, 0.6, 0.8) * out;
  txt('64 = 2⁶ hexagrams', 830, 270, { size: 44, fam: F.math, w: 700, c: C.white, a: a0 });
  txt('a hexagram = lower trigram × upper trigram', 832, 312, { size: 22, fam: F.mono, w: 700, c: C.dim, a: a0 });
  const keep = out * (1 - shell);
  txt(`deg x = n on Qₙ  →  every hexagram has ${DEG6[0]} neighbours`, 830, 400, { size: 32, fam: F.math, w: 700, c: C.white, a: at(S, 1, 0.6) * keep });
  leanChip(830, 450, GID.regular, Q(S, 1, 'one per line', 0.5) * keep, { maxW: 900, size: 24 });
  txt(`#E(Qₙ) = n · 2ⁿ⁻¹  →  6 · 2⁵ = ${6 * 2 ** 5}`, 830, 548, { size: 32, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'Lean counts the edges', 0.5) * keep });
  leanChip(830, 598, GID.edges, Q(S, 1, 'Lean counts the edges', 0.5, 0.4) * keep, { maxW: 900, size: 24 });
  txt(`counted here: ${EDGES6} pairs one line apart`, 830, 690, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 1, 'ninety-two', 0.5) * keep });
  /* shells: a bar per distance from 屯 */
  const a2 = shell * out;
  if (a2 > 0) {
    txt(`distance from ${REF} (${HEX[REF]}) · counted on all 64`, 830, 410, { size: 22, fam: F.mono, w: 700, c: C.dim, a: a2 });
    SHELLS.forEach((n, d) => {
      const x = 860 + d * 135, h = 210 * n / 20, base = 770, p = clamp((u - lineAt(S, 2).s - 0.4 - 0.35 * d) / 0.4) * a2;
      fillBox(x, base - h, 90, h, SHELL_COL(d), p * 0.85);
      txt(String(n), x + 45, base - h - 12, { size: 34, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
      txt(`${d}`, x + 45, base + 34, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.dim, a: p });
    });
    txt(`lines changed  ·  sum = ${SHELLS.reduce((s, n) => s + n, 0)}`, 1800, 834, { size: 20, fam: F.mono, w: 700, align: 'right', c: C.dim, a: a2 });
  }
};

/* ---------- 3 · pairs: moves of period two ---------- */
const KPOS = [[330, 300], [740, 300], [330, 660], [740, 660]];
SCENES.pairs = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [4, 'Lean proves', 'lean']]);
  const qc = Q(S, 0, 'flip every line', 0.5) * out, qz = Q(S, 0, 'upside down', 0.5) * out;
  KLEIN.forEach((k, i) => {
    const [x, y] = KPOS[i], p = clamp((u - L0.s - 0.2 - 0.3 * i) / 0.4) * out;
    card(k, x, y, p, { w: 170, h: 200, hot: i === 0 ? 0.6 : 0, nameSize: 26 });
  });
  /* Z: across, C: down */
  [[0, 1], [2, 3]].forEach(([i, j]) => {
    const [x1, y1] = KPOS[i], [x2] = KPOS[j];
    arrow(x1 + 100, y1 - 12, x2 - 100, y1 - 12, C.cyan, qz, 2.5); arrow(x2 - 100, y1 + 12, x1 + 100, y1 + 12, C.cyan, qz, 2.5);
    txt('Z 综', (x1 + x2) / 2, y1 - 30, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: qz });
  });
  [[0, 2], [1, 3]].forEach(([i, j]) => {
    const [x1, y1] = KPOS[i], [, y2] = KPOS[j];
    arrow(x1 - 12, y1 + 112, x1 - 12, y2 - 142, C.mag, qc, 2.5); arrow(x1 + 12, y2 - 142, x1 + 12, y1 + 112, C.mag, qc, 2.5);
    txt('C 错', x1 + 30, (y1 + y2) / 2 - 6, { size: 24, fam: F.zh, w: 700, c: C.mag, a: qc });
  });
  txt('C: flip all six lines', 150, 830, { size: 22, fam: F.mono, w: 700, c: C.mag, a: qc });
  txt('Z: reverse the six lines', 480, 830, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: qz });
  const q1 = at(S, 1, 0.5) * out;
  txt('C ∘ C = id    Z ∘ Z = id', 1000, 270, { size: 44, fam: F.math, w: 700, c: C.white, a: q1 });
  txt('checked on all 64 hexagrams', 1002, 310, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: q1 });
  txt('period two: the pairs give back the move', 1000, 372, { size: 26, fam: F.mono, w: 700, c: C.white, a: at(S, 2, 0.5) * out });
  /* a three-cycle and its reverse share their orbit */
  const q3 = at(S, 3, 0.6) * out;
  const tri = (cx, cy, dir, col, label) => {
    const P = [0, 1, 2].map(i => [cx + 78 * Math.sin(TAU * i / 3), cy - 78 * Math.cos(TAU * i / 3)]);
    P.forEach((p, i) => {
      const q = P[(i + dir + 3) % 3], mx = lerp(p[0], q[0], 0.22), my = lerp(p[1], q[1], 0.22), nx = lerp(p[0], q[0], 0.78), ny = lerp(p[1], q[1], 0.78);
      arrow(mx, my, nx, ny, col, q3, 2.5);
      dot(p[0], p[1], 14, 'w', q3);
      txt('abc'[i], p[0] + (i === 0 ? 0 : i === 1 ? 26 : -26), p[1] + (i === 0 ? -22 : 26), { size: 24, fam: F.mono, w: 700, align: 'center', c: C.white, a: q3 });
    });
    txt(label, cx, cy + 128, { size: 26, fam: F.math, w: 700, align: 'center', c: col, a: q3 });
  };
  tri(1130, 530, 1, C.cyan, 't = (a b c)');
  tri(1590, 530, -1, C.mag, 't⁻¹ = (a c b)');
  txt('same orbit {a, b, c}', 1360, 542, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.now, a: Q(S, 3, 'share one orbit', 0.5) * out });
  txt('t ≠ t⁻¹', 1360, 500, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: Q(S, 3, 'cannot tell them apart', 0.5) * out });
  const st = Q(S, 3, 'cannot tell them apart', 0.6, 0.6) * out * (1 - at(S, 4, 0.4));
  [`all ${S4.total} permutations of 4 points, counted:`, `${S4.involutions} with t² = 1: orbits shared with no other`, `${S4.others} others: orbits always shared`].forEach((s, i) =>
    txt(s, 1000, 740 + i * 32, { size: 21, fam: F.mono, w: 700, c: i ? C.cyan : C.dim, a: st }));
  const q4 = at(S, 4, 0.6) * out;
  txt('(∀ s, same orbits as t → s = t)  ⇔  t² = 1', 1000, 740, { size: 30, fam: F.math, w: 700, c: C.white, a: q4 });
  leanChip(1000, 800, GID.orbit, Q(S, 4, 'exactly when', 0.5) * out, { maxW: 790, size: 24 });
};

/* ---------- 4 · the XOR triangle ---------- */
const TRI_ROW = [0, 0, 1];
const tcell = (r, j) => { const n = 3 - r; return [960 + (j - (n - 1) / 2) * 150, 320 + r * 140]; };
SCENES.triangle = S => {
  const u = S.u, out = fade(S);
  badge(clamp(u / 0.5) * out, 'computed');
  const rows = PT.rows(TRI_ROW), edge = PT.rightEdge(TRI_ROW), outKey = PT.key(edge);
  const a0 = at(S, 0, 0.6, -0.3) * out;
  card(PT.key(TRI_ROW), 330, 470, a0, { w: 170, h: 190, nameSize: 26 });
  txt('b₀  b₁  b₂', 960, 240, { size: 24, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 });
  const r1 = Q(S, 0, 'exclusive or', 0.5), r2 = at(S, 1, 0.5), hl = Q(S, 1, 'read the right edge', 0.5);
  rows.forEach((row, r) => {
    row.forEach((v, j) => {
      const p = (r === 0 ? a0 : r === 1 ? clamp(r1 * 2 - j) * out : r2 * out);
      if (p <= 0) return;
      const [x, y] = tcell(r, j), onEdge = j === row.length - 1 && hl > 0;
      if (r > 0) {
        const [px1, py1] = tcell(r - 1, j), [px2] = tcell(r - 1, j + 1);
        line(px1, py1 + 50, x - 12, y - 50, C.dim, p * 0.8, 1.5); line(px2, py1 + 50, x + 12, y - 50, C.dim, p * 0.8, 1.5);
        txt('⊕', x, y - 64, { size: 24, fam: F.math, w: 700, align: 'center', c: C.cyan, a: p });
      }
      box(x - 48, y - 48, 96, 96, onEdge ? C.now : C.cyan, p, onEdge ? 2.5 : 1.4, onEdge ? rgba(C.now, 0.12 * hl) : 'rgba(4,10,24,0.66)');
      txt(String(v), x, y + 18, { size: 50, fam: F.mono, w: 700, align: 'center', c: onEdge ? C.now : C.white, a: p });
    });
  });
  if (hl > 0) {
    /* parallel to the right edge, offset outward */
    const [x0, y0] = tcell(0, 2), [x2, y2] = tcell(2, 0), len = Math.hypot(x2 - x0, y2 - y0);
    const dx = (x2 - x0) / len, dy = (y2 - y0) / len, px = dy * 85, py = -dx * 85;
    arrow(x0 + px - 60 * dx, y0 + py - 60 * dy, x2 + px + 40 * dx, y2 + py + 40 * dy, C.now, hl * out, 3);
    txt('right edge', (x0 + x2) / 2 + px + 30, (y0 + y2) / 2 + py + 10, { size: 24, fam: F.mono, w: 700, c: C.now, a: hl * out });
  }
  const q2 = at(S, 2, 0.6) * out;
  txt(`R(${PT.key(TRI_ROW)}) = ${outKey}`, 1610, 300, { size: 40, fam: F.math, w: 700, align: 'center', c: C.now, a: q2, ab: 2 });
  card(outKey, 1610, 470, Q(S, 2, 'which is Heaven', 0.5) * out, { w: 170, h: 190, nameSize: 26, hot: 0.4 });
  txt('R(b₀, b₁, b₂) = (b₂, b₁ ⊕ b₂, b₀ ⊕ b₂)', W / 2, 760, { size: 38, fam: F.math, w: 700, align: 'center', c: C.white, a: Q(S, 2, 'the right edge reads', 0.6) * out });
};

/* ---------- 5 · three turns ---------- */
function cyc3(keys, cx, cy, a, rad = 150) {
  const P = keys.map((_, i) => [cx + rad * Math.sin(TAU * i / 3), cy - rad * Math.cos(TAU * i / 3) + 20]);
  P.forEach((p, i) => {
    const q = P[(i + 1) % 3];
    arrow(lerp(p[0], q[0], 0.36), lerp(p[1], q[1], 0.36), lerp(p[0], q[0], 0.64), lerp(p[1], q[1], 0.64), C.cyan, a, 2.5);
  });
  keys.forEach((k, i) => card(k, P[i][0], P[i][1], a, { w: 112, h: 118, nameSize: 19, bitsSize: 18, namePos: i ? 'below' : 'above' }));
  txt('R', cx, cy + 28, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
}
SCENES.orbits = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean proves', 'lean'], [2, null, 'computed']]);
  const fixed = RCYC.filter(c => c.length === 1).map(c => c[0]), three = RCYC.filter(c => c.length === 3);
  const af = Q(S, 0, 'stay put', 0.5) * out, ac = Q(S, 0, 'two cycles of three', 0.5) * out;
  three.forEach((c, i) => cyc3(c, 330 + i * 470, 420, ac));
  fixed.forEach((k, i) => {
    const x = 1170, y = 320 + i * 220;
    card(k, x, y, af, { w: 112, h: 118, nameSize: 19, bitsSize: 18 });
    ring(x + 82, y, 18, C.cyan, af, 2);
    txt('R', x + 112, y + 8, { size: 22, fam: F.math, w: 700, c: C.cyan, a: af });
  });
  /* six lines: 泰 → 萃 → 蛊 → 泰 */
  const ah = at(S, 0, 0.6, 0.6) * out * (1 - at(S, 2, 0.5));
  txt('six lines', 1620, 200, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ah });
  TAI.slice(0, 3).forEach((k, i) => {
    const y = 270 + i * 140;
    card(k, 1620, y, ah, { w: 100, h: 112, nameSize: 24, bitsSize: 16, namePos: 'left' });
    arrow(1620, y + 58, 1620, y + 82, C.cyan, ah * (i < 2 ? 1 : 0), 2);
  });
  if (ah > 0) {
    ctx.save(); ctx.globalAlpha = ah; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(1672, 550); ctx.bezierCurveTo(1770, 550, 1770, 270, 1712, 270); ctx.stroke(); ctx.restore();
    arrow(1714, 270, 1674, 270, C.cyan, ah, 2);
    txt('R', 1772, 418, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ah });
  }
  /* the law */
  const q1 = at(S, 1, 0.6) * out;
  if (q1 > 0) {
    fillBox(150, 650, 1660, 190, 'rgba(4,10,24,0.88)', q1);
    txt('R (R (R w)) = w     for every  w : List Bool', 170, 704, { size: 36, fam: F.math, w: 700, c: C.white, a: q1 });
    leanChip(170, 768, GID.cube, Q(S, 1, 'every list of bits', 0.5) * out, { maxW: 760, size: 24 });
    txt(`checked here: all ${ROWS_CHECKED} rows of length ≤ 8`, 1060, 768, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 1, 'Three turns', 0.5) * out });
  }
  const q2 = at(S, 2, 0.6) * out;
  txt('R² ≠ id on trigrams  ⇒  its orbits cannot recover R', 1060, 812, { size: 22, fam: F.mono, w: 700, c: C.now, a: q2 });
};

/* ---------- 6 · the reading and the algebra ---------- */
const MODEL_ROWS = [
  ['错 · 综', 'complement · reversal', 'flip all six bits · reverse the six bits'],
  ['非覆即变', 'reverse, else complement', `${PAIRING.nonPal} by Z into ${PAIRING.nonPal / 2} pairs · ${PAIRING.pal} by C into ${PAIRING.pal / 2}`],
  ['加一倍法', 'doubling, one into two', '2 → 4 → 8 → 64 = 2⁶ bit strings'],
  ['爻差三转', 'the line-difference triangle turns', 'R³ = id on every row of bits']
];
SCENES.model = S => {
  const u = S.u, out = fade(S), L0 = lineAt(S, 0);
  badgeQ(S, [[0, null, 'argued'], [1, 'What is proved', 'lean']]);
  const a0 = at(S, 0, 0.6, -0.3) * out, k1 = at(S, 1, 0.6);
  panel(200, 190, 1520, 410, a0, C.argued, 'MODEL · A READING OF THE TRADITION · 诠释');
  MODEL_ROWS.forEach(([zh, en, math], i) => {
    const y = 270 + i * 86, p = clamp((u - L0.s - 0.2 - 0.5 * i) / 0.4) * out;
    txt(zh, 250, y, { size: 36, fam: F.zh, w: 900, c: C.argued, a: p });
    txt(en, 250 + tw(zh, 36, F.zh, 900) + 20, y - 2, { size: 24, fam: F.disp, w: 700, c: C.argued, a: p * 0.85 });
    txt('↔', 900, y, { size: 34, fam: F.math, w: 700, align: 'center', c: C.dim, a: p });
    txt(math, 960, y, { size: fit(math, 32, F.math, 700, 730), fam: F.math, w: 700, c: mix(C.white, C.cyan, k1), a: p });
  });
  txt('names: argued  ·  structures: computed and proved', W / 2, 580, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a: a0 * Q(S, 0, 'not theorems', 0.6) });
  leanList(W / 2, 668, k1 * out, { align: 'center', size: 20, gap: 40 });
};

/* ---------- 7 · close ---------- */
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  endCard(S, '第二章 四象、八卦与六十四卦 · Chapter 2 · Four Images, Eight Trigrams, and Sixty-Four Hexagrams');
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 30;
  background(t, TL.scenes[3], 3, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1300, cy: 430, camZ: 7, lw: 1.4, dots: false });
  /* the triangle of 001 and the cycle it starts */
  const rows = PT.rows(TRI_ROW);
  rows.forEach((row, r) => row.forEach((v, j) => {
    const n = 3 - r, x = 330 + (j - (n - 1) / 2) * 130, y = 300 + r * 120, onEdge = j === row.length - 1;
    box(x - 44, y - 44, 88, 88, onEdge ? C.now : C.cyan, 1, onEdge ? 2.5 : 1.4, onEdge ? rgba(C.now, 0.12) : 'rgba(4,10,24,0.66)');
    txt(String(v), x, y + 17, { size: 46, fam: F.mono, w: 700, align: 'center', c: onEdge ? C.now : C.white });
  }));
  cyc3(RCYC[0], 330, 720, 1, 140);
  txt(DATA.film.title_zh, 1300, 360, { size: 112, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  const en = DATA.film.title.toUpperCase();
  txt(en, 1300, 460, { size: fit(en, 54, F.orb, 900, 1100, 6), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 4, ls: 6 });
  txt('C² = Z² = id      R³ = id', 1300, 590, { size: 52, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(1300, 680, 1, { align: 'center', size: 17, gap: 38 });
  txt(`${DATA.book.code} · FILM`, 1300, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(DATA.book.title.zh, 1300, 930, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 900, 3, TL.scenes[3]);
  post(3);
};
