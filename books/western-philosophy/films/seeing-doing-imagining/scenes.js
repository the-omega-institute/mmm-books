/* Film · Seeing, Doing, Imagining: Two Gaps in the Causal Ladder · 看见、动手、想象：因果阶梯的两道裂缝
   (book western-philosophy, chapter 4). Scenes for theme/film/engine.js.
   Everything on screen is computed here, exactly, from the definitions that trureturing formalizes
   (D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation.lean and
   D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.lean):
     a deterministic Boolean SCM is an outcome table Y(u, x) over two exogenous units u and a treatment x;
     Int(M)(x, y) = #{u : Y(u, x) = y} (the uniform two-unit population under do(X = x));
     Obs(M)(y)    = Int(M)(false, y)   (the known factual treatment false);
     CF(M)(u, x, x') = Y(u, x')        (the unit is kept, the treatment replaced).
   Models: A constant false, B copies x (observation_kernel_strictness_witness); C = u, D flips u when x is
   true (intervention_strictly_weaker_than_counterfactual). FILM.init re-derives the two witnesses, checks the
   chain CF = ⇒ Int = ⇒ Obs = over all 16 × 16 pairs of Boolean models and counts the classes of each layer
   (16, 9, 3); any disagreement is a page error, which stops the render. */
'use strict';

const B2 = [false, true];
const FT = b => (b ? 'T' : 'F');
const MODELS = {
  A: { id: 'A', tag: 'CONSTANT', rule: 'Y(u, x) = F', f: (u, x) => false },
  B: { id: 'B', tag: 'COPIES THE SWITCH', rule: 'Y(u, x) = x', f: (u, x) => x },
  C: { id: 'C', tag: 'NO EFFECT', rule: 'Y(u, x) = u', f: (u, x) => u },
  D: { id: 'D', tag: 'FLIP', rule: 'Y(u, x) = if x then ¬u else u', f: (u, x) => (x ? !u : u) }
};
/* the three layers, exactly as the Lean definitions */
const intOf = f => B2.map(x => B2.map(y => B2.filter(u => f(u, x) === y).length));   // [x][y]
const obsOf = f => intOf(f)[0];                                                        // [y]
const cfOf = f => B2.map(u => B2.map(xf => B2.map(xa => f(u, xa))));                  // [u][xf][xa]
const same = (p, q) => JSON.stringify(p) === JSON.stringify(q);
/* all 16 Boolean models, by their outcome table */
const ALL = [];
for (let k = 0; k < 16; k++) ALL.push((u, x) => Boolean((k >> ((u ? 2 : 0) + (x ? 1 : 0))) & 1));
const CLASSES = { cf: 0, int: 0, obs: 0 };

FILM.init.push(() => {
  const E = window.FILM_ERRORS, A = MODELS.A.f, B = MODELS.B.f, Cm = MODELS.C.f, D = MODELS.D.f;
  if (!same(obsOf(A), obsOf(B)) || same(intOf(A), intOf(B))) E.push('witness A, B: Obs should agree and Int differ');
  if (intOf(A)[1][1] !== 0 || intOf(B)[1][1] !== 2 || obsOf(A)[0] !== 2 || obsOf(A)[1] !== 0) E.push('counts of A, B changed');
  if (!same(intOf(Cm), intOf(D)) || same(cfOf(Cm), cfOf(D))) E.push('witness C, D: Int should agree and CF differ');
  if (intOf(Cm).flat().some(n => n !== 1)) E.push('Int(C) is not all ones');
  if (cfOf(Cm)[0][0][1] !== false || cfOf(D)[0][0][1] !== true) E.push('CF(C)(F, F, T) / CF(D)(F, F, T) changed');
  /* the chain over every pair of the 16 Boolean models */
  for (const M of ALL) for (const N of ALL) {
    if (same(cfOf(M), cfOf(N)) && !same(intOf(M), intOf(N))) E.push('chain: CF = but Int ≠');
    if (same(intOf(M), intOf(N)) && !same(obsOf(M), obsOf(N))) E.push('chain: Int = but Obs ≠');
  }
  const count = fn => new Set(ALL.map(m => JSON.stringify(fn(m)))).size;
  CLASSES.cf = count(cfOf); CLASSES.int = count(intOf); CLASSES.obs = count(obsOf);
  if (CLASSES.cf !== 16 || CLASSES.int !== 9 || CLASSES.obs !== 3) E.push(`layer classes ${CLASSES.cf}/${CLASSES.int}/${CLASSES.obs}`);
});
Object.assign(FILM.speed, { open: 0.03, units: 0.016, gap1: 0.02, gap2: 0.02, chain: 0.012, close: 0.025 });

/* the largest size ≤ size at which s fits in maxW */
function fit(s, maxW, size, fam, w = 700, ls = 0) { while (size > 10 && tw(s, size, fam, w, ls) > maxW) size -= 1; return size; }

/* ---------- the ladder ---------- */
const RUNGS = [
  ['SEEING', '看见', 'Obs', 700],
  ['DOING', '动手', 'Int', 535],
  ['IMAGINING', '想象', 'CF', 370]
];
function ladder(x, a, reveal, o = {}) {
  if (a <= 0.003) return;
  const xl = x - 150, xr = x + 150, top = o.top || 280, bot = o.bot || 790;
  line(xl, bot, xl, top, C.cyan, a * 0.8, 4);
  line(xr, bot, xr, top, C.cyan, a * 0.8, 4);
  RUNGS.forEach(([en, zh, sym, y], i) => {
    const p = reveal[i];
    if (p <= 0) return;
    const yy = o.ys ? o.ys[i] : y;
    line(xl, yy, xl + 300 * eo(p), yy, i === o.hot ? C.now : C.white, a * p, 5);
    txt(`${i + 1} · ${en}`, xr + 44, yy - 4, { size: o.size || 40, fam: F.orb, w: 900, c: i === o.hot ? C.now : C.white, a: a * p, ls: 3 });
    txt(`${zh} · ${sym}`, xr + 44, yy + 38, { size: (o.size || 40) * 0.62, fam: F.zh, w: 700, c: C.cyan, a: a * p });
  });
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  if (u >= phraseAt(S, 0, 'Hume')) badgeQ(S, [[0, 'Hume', 'argued']]);
  /* opening title, decoding in during the lead */
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    const en = DATA.film.title.toUpperCase();
    txt(`${DATA.book.code} · FILM`, W / 2, 330, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 480, { size: fit(DATA.film.title_zh, 1480, 96, F.zh, 900), fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(en, p, 3), W / 2, 580, { size: fit(en, 1500, 44, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 4, ab: 2 });
  }
  /* Hume: constant conjunction, no observed connection */
  const ha = at(S, 0, 0.7, 0.3) * (1 - at(S, 1, 0.6, 0.1));
  if (ha > 0) {
    txt('CONSTANT CONJUNCTION · 恒常联结', W / 2, 330, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ha, ls: 3 });
    const q = Q(S, 0, 'never the necessary connection', 0.6);
    [[330, 0.0], [810, 0.8], [1290, 1.6]].forEach(([x, d]) => {
      const p = clamp((u - L0.s - 0.4 - d) / 0.6) * ha;
      if (p <= 0) return;
      dot(x, 470, 26, 'c', p); txt('C', x, 540, { size: 34, fam: F.orb, w: 900, align: 'center', c: C.cyan, a: p });
      dot(x + 300, 470, 26, 'm', p); txt('E', x + 300, 540, { size: 34, fam: F.orb, w: 900, align: 'center', c: C.mag, a: p });
      dashed(x + 40, 470, x + 260, 470, C.dim, p * 0.8);
      txt('?', x + 150, 450, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.now, a: p * q });
    });
    txt('necessary connection: never observed', W / 2, 650, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.now, a: ha * q });
  }
  /* Pearl's ladder */
  const la = at(S, 1, 0.7, 0.2);
  if (la > 0) {
    txt("PEARL'S LADDER OF CAUSATION", W / 2 - 330, 230, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: la, ls: 4 });
    ladder(W / 2 - 330, la, [Q(S, 1, 'seeing', 0.6), Q(S, 1, 'doing', 0.6), Q(S, 1, 'imagining', 0.6)]);
  }
};

/* ---------- a model card: the outcome table Y(u, x) with its column counts ---------- */
const CARD = { w: 660, h: 356 };
function modelCard(x0, y0, m, a, o = {}) {
  if (a <= 0.003) return;
  panel(x0, y0, CARD.w, CARD.h, a, C.cyan, `MODEL ${m.id} · ${m.tag}`);
  txt(m.rule, x0 + 30, y0 + 84, { size: 32, fam: F.math, w: 700, c: C.white, a });
  const cx = [x0 + 330, x0 + 530], ry = [y0 + 196, y0 + 262];
  const colHi = o.colHi || [0, 0];
  B2.forEach((x, j) => {
    const h = colHi[j];
    if (h > 0) { fillBox(cx[j] - 92, y0 + 108, 184, 236, rgba(C.now, 0.12), a * h); box(cx[j] - 92, y0 + 108, 184, 236, C.now, a * h, 2); }
    txt(`X = ${FT(x)}`, cx[j], y0 + 140, { size: 22, fam: F.mono, w: 700, align: 'center', c: h > 0.5 ? C.now : C.cyan, a });
    const n = intOf(m.f)[j];
    txt(`#F ${n[0]} · #T ${n[1]}`, cx[j], y0 + 324, { size: 22, fam: F.mono, w: 700, align: 'center', c: h > 0.5 ? C.now : C.white, a: a * (o.counts == null ? 1 : o.counts) });
  });
  B2.forEach((uu, i) => {
    txt(`u = ${FT(uu)}`, x0 + 40, ry[i] + 2, { size: 24, fam: F.mono, w: 700, c: C.dim, a });
    B2.forEach((x, j) => {
      const v = m.f(uu, x), hot = o.cell && o.cell[0] === i && o.cell[1] === j ? o.cell[2] : 0;
      box(cx[j] - 72, ry[i] - 36, 144, 52, hot > 0.5 ? C.now : C.dim, a * (hot > 0.5 ? 1 : 0.5), hot > 0.5 ? 2.5 : 1.2, hot > 0 ? rgba(C.now, 0.18 * hot) : null);
      txt(FT(v), cx[j], ry[i] + 2, { size: 34, fam: F.mono, w: 700, align: 'center', c: hot > 0.5 ? C.now : v ? C.cyan : C.mag, a });
    });
  });
}
const LX = 170, RX = 1090, CY = 232;

SCENES.units = S => {
  const u = S.u;
  const out = clamp((S.d - u) / 0.5);
  /* two units and a switch */
  const a0 = at(S, 0, 0.6) * out;
  chip(330, 270, 170, 58, 'u = F', C.cyan, a0 * Q(S, 0, 'two units', 0.5), 26);
  chip(540, 270, 170, 58, 'u = T', C.cyan, a0 * Q(S, 0, 'u equals true', 0.5), 26);
  chip(800, 270, 230, 58, 'switch X', C.mag, a0 * Q(S, 0, 'one switch', 0.5), 26);
  /* the generic table */
  const a1 = at(S, 1, 0.6) * out;
  const cx = [480, 740], ry = [470, 560];
  const seeHi = Q(S, 2, 'Seeing counts', 0.5) * (1 - Q(S, 2, 'Doing forces', 0.4));
  const doHi = Q(S, 2, 'Doing forces', 0.5);
  if (a1 > 0) {
    B2.forEach((x, j) => {
      const h = j === 0 ? Math.max(seeHi, doHi) : doHi;
      if (h > 0) { fillBox(cx[j] - 120, 360, 240, 270, rgba(C.now, 0.12), a1 * h); box(cx[j] - 120, 360, 240, 270, C.now, a1 * h, 2); }
      txt(`X = ${FT(x)}`, cx[j], 400, { size: 24, fam: F.mono, w: 700, align: 'center', c: h > 0.5 ? C.now : C.cyan, a: a1 });
    });
    B2.forEach((uu, i) => {
      txt(`u = ${FT(uu)}`, 230, ry[i] + 4, { size: 26, fam: F.mono, w: 700, c: C.dim, a: a1 });
      B2.forEach((x, j) => {
        box(cx[j] - 96, ry[i] - 38, 192, 58, C.cyan, a1 * 0.6, 1.2);
        txt(`Y(${FT(uu)}, ${FT(x)})`, cx[j], ry[i] + 4, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: a1 });
      });
    });
    txt('a model = 4 outcomes = one of 2⁴ = 16 tables', 230, 690, { size: 22, fam: F.mono, c: C.dim, a: a1 * Q(S, 1, 'it fixes the outcome', 0.6) });
  }
  /* the two readouts */
  const a2 = at(S, 2, 0.6, -0.2) * out;
  if (a2 > 0) {
    const x = 1000, y = 330;
    panel(x, y, 720, 330, a2, C.cyan, 'TWO READOUTS · 两种读出');
    const r0 = Q(S, 2, 'Seeing counts', 0.5), r1 = Q(S, 2, 'Doing forces', 0.5);
    txt('SEE · 看见', x + 32, y + 92, { size: 26, fam: F.zh, w: 700, c: seeHi > 0.5 ? C.now : C.cyan, a: a2 * r0 });
    txt('Obs(M)(y) = #{u : Y(u, F) = y}', x + 32, y + 140, { size: 32, fam: F.math, w: 700, c: C.white, a: a2 * r0 });
    txt('DO · 动手', x + 32, y + 214, { size: 26, fam: F.zh, w: 700, c: doHi > 0.5 ? C.now : C.cyan, a: a2 * r1 });
    txt('Int(M)(x, y) = #{u : Y(u, x) = y}', x + 32, y + 262, { size: 32, fam: F.math, w: 700, c: C.white, a: a2 * r1 });
  }
};

/* a centred comparison mark between the two cards */
function mark(s, col, a) { txt(s, W / 2, 440, { size: 96, fam: F.math, w: 700, align: 'center', c: col, a, ab: 2 }); }

SCENES.gap1 = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  const see = Q(S, 1, 'At X equals false', 0.5), force = Q(S, 2, 'Force X to true', 0.5);
  const colHi = [see * (1 - force), force];
  modelCard(LX, CY, MODELS.A, Q(S, 0, 'Model A', 0.6) * out, { colHi, counts: see });
  modelCard(RX, CY, MODELS.B, Q(S, 0, 'Model B', 0.6) * out, { colHi, counts: see });
  mark('=', C.cyan, see * (1 - force) * out);
  mark('≠', C.mag, force * out);
  const y1 = 680, y2 = 770;
  txt('SEE · X = F', 480, y1, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: see * out });
  txt('Obs(A) = (#F 2, #T 0) = Obs(B)', 520, y1, { size: 34, fam: F.math, w: 700, c: C.white, a: see * out });
  txt('DO · X := T', 480, y2, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.now, a: force * out });
  txt('Int(A)(T, T) = 0   ≠   2 = Int(B)(T, T)', 520, y2, { size: 34, fam: F.math, w: 700, c: C.white, a: force * out });
};

SCENES.gap2 = S => {
  const u = S.u, out = clamp((S.d - u) / 0.5);
  badgeQ(S, [[0, null, 'computed']]);
  const doAll = Q(S, 2, 'Under every intervention', 0.5), ask = Q(S, 3, 'what would have happened', 0.5);
  const colHi = [doAll * (1 - ask), doAll * (1 - ask)];
  const cell = [0, 1, ask];
  modelCard(LX, CY, MODELS.C, at(S, 0, 0.6) * out, { colHi, cell, counts: doAll });
  modelCard(RX, CY, MODELS.D, at(S, 1, 0.6) * out, { colHi, cell, counts: doAll });
  mark('=', C.cyan, doAll * (1 - ask) * out);
  mark('≠', C.mag, Q(S, 3, 'C says false', 0.4) * out);
  const y1 = 680, y2 = 770;
  txt('DO · any x', 480, y1, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.cyan, a: doAll * out });
  txt('Int(C)(x, y) = 1 = Int(D)(x, y)  for all 4 (x, y)', 520, y1, { size: 34, fam: F.math, w: 700, c: C.white, a: doAll * out });
  txt('IMAGINE · u = F, X → T', 480, y2, { size: 26, fam: F.mono, w: 700, align: 'right', c: C.now, a: ask * out });
  txt('CF(C) = F', 520, y2, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 3, 'C says false', 0.4) * out });
  txt('≠', 740, y2, { size: 34, fam: F.math, w: 700, c: C.mag, a: Q(S, 3, 'D says true', 0.4) * out });
  txt('CF(D) = T', 790, y2, { size: 34, fam: F.math, w: 700, c: C.white, a: Q(S, 3, 'D says true', 0.4) * out });
};

/* ---------- the chain, Lean-verified ---------- */
/* one Lean citation, by its whole GID: LEAN ✓ chip, the theorem's name, and its namespace below */
function leanChip(x, y, gid, a) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  const cut = r.label.lastIndexOf('.'), short = r.label.slice(cut + 1), ns = r.label.slice(0, cut);
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(short, x + wh + 14, y, { size: 26, fam: F.mono, w: 700, c: C.lean, a });
  txt(ns, x + wh + 14, y + 26, { size: 16, fam: F.mono, c: C.dim, a });
}
const GID = {
  chain: 'D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain',
  obs: 'D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_kernel_strictness_witness',
  cf: 'D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation.intervention_strictly_weaker_than_counterfactual'
};
SCENES.chain = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean']]);
  const xs = [360, 960, 1560], bw = 400, y = 300;
  const labels = ['CF(M) = CF(N)', 'Int(M) = Int(N)', 'Obs(M) = Obs(N)'];
  const tags = ['IMAGINING', 'DOING', 'SEEING'];
  const appear = [Q(S, 0, 'Equal counterfactuals', 0.5), Q(S, 0, 'force equal interventions', 0.5), Q(S, 0, 'force equal observations', 0.5)];
  xs.forEach((x, i) => {
    const a = appear[i] * out;
    if (a <= 0) return;
    box(x - bw / 2, y - 50, bw, 84, C.cyan, a, 2, 'rgba(4,10,24,0.7)');
    txt(labels[i], x, y + 4, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a });
    txt(tags[i], x, y - 66, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 3 });
    const n = [CLASSES.cf, CLASSES.int, CLASSES.obs][i];
    txt(`${n} classes · 16 models`, x, y + 76, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: a * at(S, 0, 0.8, 2.0) });
  });
  [0, 1].forEach(i => {
    const a = appear[i + 1] * out, x1 = xs[i] + bw / 2 + 14, x2 = xs[i + 1] - bw / 2 - 14;
    arrow(x1, y - 8, x2, y - 8, C.white, a, 3);
    const rev = Q(S, 1, 'Neither arrow reverses', 0.5) * out;
    if (rev > 0) {
      arrow(x2, y + 22, x1, y + 22, C.mag, rev, 2.5);
      line((x1 + x2) / 2 - 16, y + 38, (x1 + x2) / 2 + 16, y + 6, C.mag, rev, 3);
      txt(i === 0 ? 'C, D' : 'A, B', (x1 + x2) / 2, y + 74, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag, a: rev });
    }
  });
  const la = Q(S, 1, 'Lean has checked', 0.5, 0.2) * out;
  leanChip(200, 560, GID.chain, la);
  leanChip(200, 650, GID.obs, Q(S, 1, 'both counterexamples', 0.5) * out);
  leanChip(200, 740, GID.cf, Q(S, 1, 'both counterexamples', 0.5, 0.3) * out);
  stamp('STRICT CHAIN', 1480, 680, Q(S, 1, 'both counterexamples', 0.4, 0.6) * out, C.lean, 44, -0.05);
};

/* ---------- closing card ---------- */
function closeCard(S, chapter, o = {}) {
  const from = o.from || 0.1, a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2;
  const [zh1, zh2] = b.title.zh.split('：'), [en1, en2] = b.title.en.split(': ');
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.1, a: 0.3 * a, cx, cy: 300, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, 220, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(zh1, cx, 320, { size: 84, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(zh2 || '', cx, 376, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: a * 0.85 });
  txt(en1, cx, 436, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  txt(en2 || '', cx, 474, { size: fit(en2 || '', 1500, 24, F.disp, 600), fam: F.disp, w: 600, align: 'center', c: C.dim, a });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  txt(chapter, cx, 540, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.mag, a: p2, ls: 2 });
  txt(f.title_zh, cx, 590, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.9 });
  txt(f.title.toUpperCase(), cx, 630, { size: fit(f.title.toUpperCase(), 1500, 22, F.mono, 700, 3), fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  const yEnd = leanList(cx, 700, p3, { align: 'center', size: 18, gap: 36 });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, yEnd + 8, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closeCard(S, '第四章 · CHAPTER 4');
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 52.0, si = 4;
  background(t, TL.scenes[si], si, 6);
  ladder(330, 1, [1, 1, 1], { size: 30, top: 230, bot: 780, ys: [690, 520, 350] });
  txt(`${CLASSES.cf} → ${CLASSES.int} → ${CLASSES.obs} classes of 16 models · computed`, 180, 850, { size: 24, fam: F.mono, w: 700, c: C.cyan });
  const tz = DATA.film.title_zh.split('：'), te = DATA.film.title.split(': ');
  txt(tz[0], 1290, 330, { size: 92, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(tz[1] || '', 1290, 420, { size: 52, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 2 });
  txt(te[0].toUpperCase(), 1290, 510, { size: fit(te[0].toUpperCase(), 900, 46, F.orb, 900, 4), fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt((te[1] || '').toUpperCase(), 1290, 560, { size: fit((te[1] || '').toUpperCase(), 900, 30, F.orb, 900, 3), fam: F.orb, w: 900, align: 'center', c: C.cyan, ls: 3 });
  txt('same CF ⇒ same Int ⇒ same Obs', 1290, 650, { size: 42, fam: F.math, w: 700, align: 'center', c: C.white, ab: 2 });
  txt('neither arrow reverses', 1290, 700, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.mag });
  bloom(0.6);
  txt(`${DATA.book.code} · FILM`, 1290, 800, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt('《形式化西方哲学》· 第四章', 1290, 850, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1560, si, TL.scenes[si]);
  post(3);
};
