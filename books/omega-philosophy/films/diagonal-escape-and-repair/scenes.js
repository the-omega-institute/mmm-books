/* Film · Diagonal Escape and Minimal Repair · 对角逃逸与最小修复 (book omega-philosophy, chapter 3).
   Scenes for the shared engine theme/film/engine.js. Everything on screen is computed here, exactly, from the
   worked example of the chapter (ex-phil-ch03-carry-antithesis-and-synthesis-table):
     catalogs g : {0, 1} → {0, 1} → {0, 1} and twists f : {0, 1} → {0, 1}; diagonal f g = a ↦ f (g a a), escaped when
       no row g a equals it. The catalog G1 with rows (0, 0), (1, 1) escapes negation; negation (no fixed point)
       escapes all 16 catalogs (escaped_of_fixedPointFree); with the identity and the zero catalog G0 the diagonal is
       caught by row 0, and every catching row sits on a fixed point of the twist (diagonal_landing_fixed);
     three states s0 → s1 → s2 → s2 with q = A, A, B: (s0, s1) is the one carry witness, the synthesis (q, q ∘ F)
       reads AA, AB, BB, keeps q, settles q ∘ F and is refined by every concept that does both
       (minimal_dialectical_repair); no carry ⟺ one-step closure, and a carry ⟺ the kernel strictly shrinks
       (one_step_closure_fivefold_equivalence), checked here over every concept and process on three states.
   On load, FILM.init checks all of this exhaustively and reports any disagreement as a page error, which stops the
   render. */
'use strict';

const DG = (() => {
  const A = [0, 1];
  /* the four twists of {0, 1}; only negation has no fixed point */
  const TW = { neg: y => 1 - y, id: y => y, zero: () => 0, one: () => 1 };
  const diag = (f, g) => A.map(a => f(g[a][a]));
  const same = (r, s) => r.every((v, k) => v === s[k]);
  const catches = (f, g) => A.filter(a => same(g[a], diag(f, g)));
  const escaped = (f, g) => catches(f, g).length === 0;
  const fixedPoints = f => [0, 1].filter(y => f(y) === y);
  const ALL = [];
  for (let m = 0; m < 16; m++) ALL.push([[m & 1, (m >> 1) & 1], [(m >> 2) & 1, (m >> 3) & 1]]);
  const nEscaped = f => ALL.filter(g => escaped(f, g)).length;
  return { A, TW, diag, same, catches, escaped, fixedPoints, ALL, nEscaped };
})();
const G1 = [[0, 0], [1, 1]], G0 = [[0, 0], [0, 0]];

const CR = (() => {
  const X = [0, 1, 2], F = [1, 2, 2], q = ['A', 'A', 'B'];
  const comp = (r, s) => X.map(x => r[s[x]]);              // r ∘ s
  const join = (r, s) => X.map(x => `${r[x]}${s[x]}`);      // (r, s), as a word
  const pairs = [];
  X.forEach(x => X.forEach(y => { if (x < y) pairs.push([x, y]); }));
  const carries = (cur, proc, tgt) => pairs.filter(([x, y]) => cur[x] === cur[y] && tgt[proc[x]] !== tgt[proc[y]]);
  const ker = r => pairs.filter(([x, y]) => r[x] === r[y]).map(p => p.join()).join(';');
  const blocks = r => { const m = new Map(); X.forEach(x => { if (!m.has(r[x])) m.set(r[x], []); m.get(r[x]).push(x); }); return [...m.values()]; };
  /* Refines coarse fine: coarse = h ∘ fine for some h, i.e. ker fine ⊆ ker coarse */
  const refines = (coarse, fine) => pairs.every(([x, y]) => fine[x] !== fine[y] || coarse[x] === coarse[y]);
  const qF = comp(q, F), syn = join(q, qF), K = X.map(() => '( )');
  const fns = []; for (let m = 0; m < 27; m++) fns.push([m % 3, Math.floor(m / 3) % 3, Math.floor(m / 9)]);
  return { X, F, q, qF, syn, K, comp, join, pairs, carries, ker, blocks, refines, fns };
})();
const SUB = '₀₁₂₃₄₅₆₇₈₉';
const SL = i => 's' + SUB[i];
const fmtBlocks = r => '{' + CR.blocks(r).map(b => '{' + b.map(SL).join(', ') + '}').join(', ') + '}';
const pairW = w => `(${w[0]}, ${w[1]})`;

FILM.init.push(() => {
  const E = window.FILM_ERRORS, T = DG.TW;
  /* the twisted diagonal of G1 */
  if (DG.diag(T.neg, G1).join() !== '1,0' || !DG.escaped(T.neg, G1)) E.push('G1 no longer escapes negation with (1, 0)');
  if (DG.diag(T.id, G1).join() !== '0,1') E.push('the diagonal of G1 changed');
  /* every row differs from the negated diagonal at its own entry */
  if (DG.ALL.some(g => DG.A.some(a => g[a][a] === T.neg(g[a][a])))) E.push('negation has a fixed point');
  /* no fixed point ⇒ every catalog escapes; a catching row sits on a fixed point, for all 4 twists × 16 catalogs */
  Object.entries(T).forEach(([k, f]) => {
    if (DG.fixedPoints(f).length === 0 && DG.nEscaped(f) !== 16) E.push(`twist ${k} has no fixed point but is caught`);
    DG.ALL.forEach(g => DG.catches(f, g).forEach(a => { if (f(g[a][a]) !== g[a][a]) E.push(`twist ${k}: a caught row is not a fixed point`); }));
  });
  if (DG.nEscaped(T.neg) !== 16 || DG.nEscaped(T.id) !== 4 || DG.nEscaped(T.zero) !== 9 || DG.nEscaped(T.one) !== 9) E.push('escape counts changed');
  if (DG.fixedPoints(T.neg).length !== 0 || DG.fixedPoints(T.id).length !== 2) E.push('fixed points changed');
  if (!DG.catches(T.id, G0).includes(0) || DG.diag(T.id, G0).join() !== '0,0' || T.id(G0[0][0]) !== G0[0][0]) E.push('G0 no longer lands at row 0');
  /* the carry witness, the synthesis and its descent */
  if (CR.carries(CR.q, CR.F, CR.q).map(p => p.join()).join(';') !== '0,1') E.push('(s0, s1) is no longer the only carry');
  if (CR.qF.join() !== 'A,B,B' || CR.syn.join() !== 'AA,AB,BB') E.push('the synthesis table changed');
  if (CR.carries(CR.syn, CR.F, CR.syn).length) E.push('the synthesis still has a carry');
  if (!CR.refines(CR.q, CR.syn) || !CR.refines(CR.qF, CR.syn) || CR.refines(CR.qF, CR.q)) E.push('refinement facts changed');
  if (fmtBlocks(CR.q) !== '{{s₀, s₁}, {s₂}}' || fmtBlocks(CR.syn) !== '{{s₀}, {s₁}, {s₂}}') E.push('kernels changed');
  const next = CR.comp(CR.syn, CR.F), law = {};
  CR.X.forEach(x => { if (law[CR.syn[x]] && law[CR.syn[x]] !== next[x]) E.push('the synthesis has no descent law'); law[CR.syn[x]] = next[x]; });
  if (law.AA !== 'AB' || law.AB !== 'BB' || law.BB !== 'BB') E.push('the descent law changed');
  /* least repair: every concept on three states refining q and q ∘ F refines the synthesis */
  if (CR.fns.some(c => CR.refines(CR.q, c) && CR.refines(CR.qF, c) && !CR.refines(CR.syn, c))) E.push('the synthesis is not least');
  /* no carry ⟺ ker q = ker (q, q ∘ F); a carry ⟺ ker (q, q ∘ F) ⊊ ker q — every q and every F on three states */
  let bad = 0;
  CR.fns.forEach(r => CR.fns.forEach(P => {
    const j = CR.join(r, CR.comp(r, P)), none = CR.carries(r, P, r).length === 0;
    if (none !== (CR.ker(r) === CR.ker(j))) bad++;
    if (!CR.refines(r, j)) bad++;
  }));
  if (bad) E.push(`one-step closure check fails ${bad} times`);
  /* the blind observer */
  if (CR.carries(CR.K, CR.F, CR.K).length || CR.K[0] !== CR.K[2] || CR.q[0] === CR.q[2]) E.push('the blind observer changed');
});
Object.assign(FILM.speed, { open: 0.03, diagonal: 0.015, escape: 0.015, landing: 0.015, carry: 0.02, repair: 0.02, closure: 0.02, close: 0.025 });

/* one Lean citation, by its GID: LEAN ✓ chip + the declaration's short name */
function leanChip(x, y, gid, a, size = 24) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.short || r.label, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
function outline(x, y, w, h, col, a, lw = 2.5, dash = null) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw;
  if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke(); ctx.restore();
}
/* one catalog entry: a square of side c at (x, y) holding the bit v */
function cell(x, y, c, v, a, o = {}) {
  if (a <= 0.003) return;
  const col = o.col || C.cyan, f = o.fill || 0;
  box(x, y, c, c, col, a * (o.hi ? 1 : 0.75), o.hi ? 2.6 : 1.4, 'rgba(4,10,24,0.72)');
  if (f > 0) fillBox(x + 3, y + 3, c - 6, c - 6, rgba(o.fillCol || col, 0.22), a * f);
  txt(String(v), x + c / 2, y + c / 2 + c * 0.15, { size: c * 0.42, fam: F.disp, w: 700, align: 'center', c: o.tc || C.white, a });
}
/* the 2 × 2 catalog at CG; o.diag highlights the diagonal, o.row(r) outlines row r */
const CG = { x0: 330, y0: 290, c: 150 };
function catalog(g, a, o = {}) {
  const { x0, y0, c } = CG, dg = o.diag || 0;
  [0, 1].forEach(b => txt(`b = ${b}`, x0 + b * c + c / 2, y0 - 20, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.dim, a }));
  [0, 1].forEach(r => {
    txt(`${o.name || 'g'}(${r})`, x0 + 2 * c + 22, y0 + r * c + c / 2 + 11, { size: 30, fam: F.math, w: 700, c: C.cyan, a });
    [0, 1].forEach(b => {
      const d = r === b ? dg : 0;
      cell(x0 + b * c, y0 + r * c, c, g[r][b], a, { col: d > 0 ? mix(C.cyan, C.now, d) : C.cyan, hi: d > 0.5, fill: d, fillCol: C.now });
    });
  });
  if (dg > 0) dashed(x0 + c * 0.2, y0 + c * 0.2, x0 + 2 * c - c * 0.2, y0 + 2 * c - c * 0.2, C.now, a * dg * 0.6, 2);
}
/* a row of two entries under the catalog (the twisted diagonal), labelled on its right */
function strip(vals, a, col, label) {
  const { x0, y0, c } = CG, y = y0 + 2 * c + 56;
  vals.forEach((v, b) => cell(x0 + b * c, y, c, v, a, { col, hi: true, fill: 1, fillCol: col }));
  if (label) txt(label, x0 + 2 * c + 22, y + c / 2 + 11, { size: 28, fam: F.math, w: 700, c: col, a });
  return y;
}
/* a state box s_i centred at (x, y) */
function sbox(i, x, y, a, o = {}) {
  if (a <= 0.003) return;
  const w = o.w || 140, h = o.h || 100, col = o.col || C.cyan, on = o.on || 0;
  box(x - w / 2, y - h / 2, w, h, on ? col : C.cyan, a * (0.7 + 0.3 * on), on ? 2.4 : 1.4, 'rgba(4,10,24,0.72)');
  if (on) fillBox(x - w / 2 + 3, y - h / 2 + 3, w - 6, h - 6, rgba(col, 0.2), a * on);
  txt(SL(i), x, y + 15, { size: 42, fam: F.math, w: 700, align: 'center', c: C.white, a });
}
/* a loop arrow above (x, y): the state stays */
function loop(x, y, r, col, a) {
  if (a <= 0.003) return;
  const cy = y - r * 0.9, P = t => { const ph = lerp(-0.25 * Math.PI, 1.25 * Math.PI, t); return [x + r * Math.cos(ph), cy - r * Math.sin(ph)]; };
  curve(P, 40, col, a, 2.5);
  const [x1, y1] = P(0.93), [x2, y2] = P(1);
  arrow(x1, y1, x2, y2, col, a, 2.5);
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0), out = clamp((S.d - u) / 0.6);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.4) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 50, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 6, ab: 2 });
  }
  /* a catalog that reads itself: the diagonal of a 5 × 5 table */
  const q0 = clamp((u - L0.s - 0.9) / 0.8) * out, dg = Q(S, 0, 'read the row about itself', 0.8) * out;
  const gx = 260, gy = 290, gc = 64;
  for (let r = 0; r < 5; r++) for (let b = 0; b < 5; b++) {
    const d = r === b ? dg : 0;
    box(gx + b * gc, gy + r * gc, gc - 8, gc - 8, d > 0 ? mix(C.cyan, C.now, d) : C.cyan, q0 * (0.35 + 0.65 * d), d > 0.5 ? 2.2 : 1.1);
    if (d > 0) fillBox(gx + b * gc + 3, gy + r * gc + 3, gc - 14, gc - 14, rgba(C.now, 0.25), q0 * d);
  }
  txt('rows a · columns b', gx, gy + 5 * gc + 30, { size: 22, fam: F.mono, w: 700, c: C.dim, a: q0 });
  txt('f ( g(a, a) )', 1150, 450, { size: 104, fam: F.math, w: 700, align: 'center', c: C.white, a: q0, ab: 3 });
  txt('row a of the catalog, read at its own address a', 1150, 530, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: dg });
  const q1 = at(S, 1, 0.6) * out;
  chip(900, 690, 400, 84, 'FIXED POINT ?', C.cyan, q1 * Q(S, 1, 'land on a stable fixed point', 0.5), 34, F.disp);
  chip(1400, 690, 400, 84, 'ESCAPE ?', C.mag, q1 * Q(S, 1, 'or escape every catalog', 0.5), 34, F.disp);
  txt('不动点', 900, 778, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: q1 * Q(S, 1, 'land on a stable fixed point', 0.5) });
  txt('逃逸', 1400, 778, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.mag, a: q1 * Q(S, 1, 'or escape every catalog', 0.5) });
};

/* ---------- the twisted diagonal of one catalog ---------- */
SCENES.diagonal = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed']]);
  const a0 = at(S, 0, 0.6) * out, dg = Q(S, 1, 'Read down the diagonal', 0.6) * out, tw0 = Q(S, 1, 'twist it with negation', 0.6);
  const hit = Q(S, 2, 'appears nowhere', 0.6) * out;
  txt('catalog  g : A → A → Y,   A = Y = {0, 1}', 230, 210, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: a0 });
  catalog(G1, a0, { diag: dg });
  const d = DG.diag(DG.TW.id, G1), t = DG.diag(DG.TW.neg, G1), flip = tw0 > 0.5;
  strip(flip ? t : d, dg, flip ? C.mag : C.now, flip ? 'diagonal(¬, g)' : 'diag g');
  /* each row disagrees with the twisted diagonal at its own entry */
  const { x0, y0, c } = CG;
  DG.A.forEach(r => ring(x0 + r * c + c / 2, y0 + r * c + c / 2, c * 0.42, C.mag, hit * a0 * (0.5 + 0.5 * Math.sin(u * 4) ** 2), 3));
  const rx = 930;
  txt(`diag g  =  ( g(0,0), g(1,1) )  =  ${pairW(d)}`, rx, 320, { size: 34, fam: F.math, w: 700, c: C.now, a: dg });
  txt('¬ 0 = 1,    ¬ 1 = 0', rx, 392, { size: 30, fam: F.math, w: 700, c: C.white, a: tw0 * out });
  txt(`diagonal(¬, g)  =  ( ¬ ${d[0]}, ¬ ${d[1]} )  =  ${pairW(t)}`, rx, 464, { size: 34, fam: F.math, w: 700, c: C.mag, a: tw0 * out });
  DG.A.forEach(r => txt(`${pairW(t)}  ≠  g(${r}) = ${pairW(G1[r])}   at entry ${r}`, rx, 566 + r * 58, { size: 30, fam: F.math, w: 700, c: C.white, a: Q(S, 2, 'appears nowhere', 0.5, 0.3 * r) * out }));
  txt('row a differs from the twisted diagonal at its own entry (a, a)', rx, 700, { size: 21, fam: F.mono, c: C.dim, a: hit });
  stamp('ESCAPED', 1270, 800, Q(S, 2, 'has escaped', 0.4) * out, C.mag, 40, -0.05);
};

/* ---------- negation has no fixed point: all sixteen catalogs escape ---------- */
const TL4 = { x0: 110, y0: 236, w: 196, h: 104, gx: 18, gy: 16, s: 30 };
function miniTile(g, x, y, a, hl) {
  if (a <= 0.003) return;
  const s = TL4.s;
  box(x, y, TL4.w, TL4.h, mix(C.dim, C.mag, hl), a * (0.55 + 0.45 * hl), hl > 0.5 ? 2.2 : 1.2, 'rgba(4,10,24,0.7)');
  [0, 1].forEach(r => [0, 1].forEach(b => {
    const cx = x + 14 + b * (s + 4), cy = y + 18 + r * (s + 6);
    box(cx, cy, s, s, r === b ? C.now : C.dim, a * 0.85, 1);
    txt(String(g[r][b]), cx + s / 2, cy + s * 0.74, { size: 20, fam: F.disp, w: 700, align: 'center', c: C.white, a });
  }));
  txt('→', x + 100, y + 60, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a });
  DG.diag(DG.TW.neg, g).forEach((v, k) => {
    const cx = x + 122 + k * (s + 4), cy = y + 37;
    box(cx, cy, s, s, C.mag, a * (0.45 + 0.55 * hl), 1.4);
    txt(String(v), cx + s / 2, cy + s * 0.74, { size: 20, fam: F.disp, w: 700, align: 'center', c: C.mag, a });
  });
}
SCENES.escape = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean']]);
  const L0 = lineAt(S, 0), h0 = phraseAt(S, 0, 'all sixteen');
  let n = 0;
  DG.ALL.forEach((g, k) => {
    const c = k % 4, r = Math.floor(k / 4), x = TL4.x0 + c * (TL4.w + TL4.gx), y = TL4.y0 + r * (TL4.h + TL4.gy);
    const ap = clamp((u - L0.s - 0.1 - 0.08 * k) / 0.4) * out, hl = clamp((u - h0 - 0.12 * k) / 0.3);
    if (hl > 0.5 && DG.escaped(DG.TW.neg, g)) n++;
    miniTile(g, x, y, ap, hl);
  });
  const ya = TL4.y0 + 4 * TL4.h + 3 * TL4.gy;
  txt('16 catalogs on {0, 1}  →  their diagonals twisted by ¬', TL4.x0, ya + 42, { size: 21, fam: F.mono, w: 700, c: C.cyan, a: at(S, 0, 0.6) * out });
  txt(`escaped under ¬ :  ${n} / ${DG.ALL.length}`, TL4.x0, ya + 96, { size: 34, fam: F.math, w: 700, c: C.mag, a: clamp((u - h0) / 0.4) * out, ab: 1 });
  /* the four twists of {0, 1}: fixed points and escapes, counted */
  const rx = 1010, tb = Q(S, 0, 'Negation has no fixed point', 0.6) * out;
  const cols = [rx, rx + 230, rx + 470];
  ['twist f', 'fixed points', 'escaped / 16'].forEach((h, k) => txt(h, cols[k], 270, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: tb }));
  line(rx, 284, rx + 640, 284, C.dim, tb, 1.2);
  [['¬ y = 1 − y', DG.TW.neg], ['id y = y', DG.TW.id], ['const 0', DG.TW.zero], ['const 1', DG.TW.one]].forEach(([name, f], k) => {
    const y = 326 + k * 42, fp = DG.fixedPoints(f), col = fp.length ? C.white : C.mag;
    [name, fp.length ? fp.join(', ') : 'none', String(DG.nEscaped(f))].forEach((s, j) => txt(s, cols[j], y, { size: 26, fam: F.math, w: 700, c: col, a: tb * Q(S, 0, 'all sixteen', 0.5, 0.25 * k) }));
  });
  const lc = Q(S, 1, 'Lean has checked', 0.5) * out;
  leanChip(rx, 580, 'D5/S0/Diagonal/Lawvere/QualitativeEscape.escaped_of_fixedPointFree', lc);
  txt('(∀ y, f y ≠ y)  →  ∀ g : A → A → Y,  IsEscaped f g', rx, 646, { size: 28, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'no fixed point', 0.5) * out });
  txt('IsEscaped f g  :=  diagonal f g ∉ range g', rx, 698, { size: 24, fam: F.math, w: 700, c: C.dim, a: Q(S, 1, 'the diagonal escapes', 0.5) * out });
  txt('for all types A and Y, finite or not', rx, 744, { size: 22, fam: F.mono, w: 700, c: C.lean, a: Q(S, 1, 'every catalog', 0.5, 0.3) * out });
};

/* ---------- the identity and the zero catalog: a caught diagonal ---------- */
SCENES.landing = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.6) * out, dg = Q(S, 0, 'the diagonal is zero, zero', 0.6) * out, cat = Q(S, 0, 'row zero catches it', 0.6) * out;
  const fx = Q(S, 1, 'changes nothing', 0.6) * out;
  txt('twist  f = id,   catalog  g₀ ≡ 0', 230, 210, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: a0 });
  catalog(G0, a0, { diag: dg, name: 'g₀' });
  const d = DG.diag(DG.TW.id, G0), y = strip(d, dg, C.cyan, 'diagonal(id, g₀)');
  const { x0, y0, c } = CG;
  /* row 0 catches the diagonal */
  outline(x0 - 8, y0 - 8, 2 * c + 16, c + 16, C.cyan, cat * 0.9, 3);
  const P = t => [x0 - 16 - 120 * Math.sin(Math.PI * t), lerp(y + c / 2, y0 + c / 2, t)];
  curve(t => P(t * cat), 40, C.cyan, cat * 0.9, 2.5);
  if (cat > 0.95) { const [x1, y1] = P(0.95), [x2, y2] = P(1); arrow(x1, y1, x2, y2, C.cyan, cat, 2.5); }
  txt('= g₀(0)', x0 - 156, y0 + c + 70, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a: cat });
  /* the fixed point at row 0's own entry */
  ring(x0 + c / 2, y0 + c / 2, c * 0.44, C.now, fx * 0.95, 4);
  const rx = 930;
  txt('id : y ↦ y', rx, 320, { size: 30, fam: F.math, w: 700, c: C.white, a: a0 });
  txt(`diagonal(id, g₀)  =  ${pairW(d)}  =  g₀(0)`, rx, 392, { size: 34, fam: F.math, w: 700, c: C.cyan, a: cat });
  txt(`id( g₀(0, 0) )  =  ${DG.TW.id(G0[0][0])}  =  g₀(0, 0)`, rx, 470, { size: 34, fam: F.math, w: 700, c: C.now, a: fx, ab: 1 });
  txt(`all 16 catalogs:  id is caught by ${16 - DG.nEscaped(DG.TW.id)},  ¬ by ${16 - DG.nEscaped(DG.TW.neg)} · computed here`, rx, 540, { size: 21, fam: F.mono, c: C.dim, a: cat });
  const lc = Q(S, 1, 'Lean has checked', 0.5) * out;
  leanChip(rx, 640, 'D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed', lc);
  txt('g a₀ = diagonal f g   →   f (g a₀ a₀) = g a₀ a₀', rx, 706, { size: 30, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'a caught diagonal', 0.5) * out });
  stamp('FIXED POINT', 1270, 810, Q(S, 1, 'lands on a fixed point', 0.4) * out, C.now, 36, -0.05);
};

/* ---------- three states in motion: the carry witness ---------- */
const XS = [560, 960, 1360], SY = 290, QY = 450, NY = 600;
function flowRow(a, o = {}) {
  CR.X.forEach(x => sbox(x, XS[x], SY, a, { w: 140, h: 100, on: o.on ? o.on(x) : 0, col: C.now }));
  const fa = (o.flow == null ? 1 : o.flow) * a;
  arrow(XS[0] + 80, SY, XS[1] - 80, SY, C.cyan, fa, 2.5);
  arrow(XS[1] + 80, SY, XS[2] - 80, SY, C.cyan, fa, 2.5);
  loop(XS[2], SY - 50, 40, C.cyan, fa);
  txt('F', (XS[0] + XS[1]) / 2, SY - 16, { size: 26, fam: F.math, w: 700, align: 'center', c: C.dim, a: fa });
  txt('F', (XS[1] + XS[2]) / 2, SY - 16, { size: 26, fam: F.math, w: 700, align: 'center', c: C.dim, a: fa });
}
SCENES.carry = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed']]);
  const a0 = at(S, 0, 0.6) * out, fl = Q(S, 0, 'flows to s one', 0.8);
  const qa = Q(S, 1, 'the word A', 0.6) * out, qb = Q(S, 1, 'the word B', 0.6) * out;
  const nx = Q(S, 2, 'One step on', 0.6) * out, sp = Q(S, 2, 'but s one shows B', 0.6) * out, cw = Q(S, 2, 'carry witness', 0.5) * out;
  flowRow(a0, { flow: fl, on: x => (x < 2 ? cw : 0) });
  txt('q(x)', XS[0] - 150, QY + 12, { size: 30, fam: F.math, w: 700, align: 'right', c: C.cyan, a: qa });
  txt('q(F x)', XS[0] - 150, NY + 12, { size: 30, fam: F.math, w: 700, align: 'right', c: C.cyan, a: nx });
  CR.X.forEach(x => chip(XS[x], QY, 110, 70, CR.q[x], C.cyan, x < 2 ? qa : qb, 40, F.disp));
  outline(XS[0] - 80, QY - 50, XS[1] - XS[0] + 160, 100, C.cyan, qa * 0.8, 2, [10, 8]);
  txt('one fiber of q', (XS[0] + XS[1]) / 2, QY + 82, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a: qa * (1 - nx) });
  const nc = x => (x === 0 ? C.now : x === 1 ? C.mag : C.cyan);
  CR.X.forEach(x => chip(XS[x], NY, 110, 70, CR.qF[x], nc(x), x === 0 ? nx : sp, 40, F.disp));
  /* the witness: same word now, different word next */
  outline(XS[0] - 92, SY - 62, XS[1] - XS[0] + 184, NY - SY + 112, C.mag, cw * 0.9, 3);
  txt(`q(s₀) = q(s₁) = ${CR.q[0]},   but   q(F s₀) = ${CR.qF[0]}  ≠  ${CR.qF[1]} = q(F s₁)`, W / 2, 750, { size: 32, fam: F.math, w: 700, align: 'center', c: C.white, a: sp });
  stamp('CARRY WITNESS', W / 2, 836, Q(S, 2, 'carry witness', 0.4) * out, C.mag, 30, -0.03);
};

/* ---------- the synthesis (q, q ∘ F) ---------- */
SCENES.repair = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean']]);
  const a0 = at(S, 0, 0.6) * out;
  const RY = [250, 340, 440, 570];
  CR.X.forEach(x => txt(SL(x), XS[x], RY[0], { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: a0 }));
  txt('q(x)', XS[0] - 150, RY[1] + 12, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a: a0 });
  txt('q(F x)', XS[0] - 150, RY[2] + 12, { size: 28, fam: F.math, w: 700, align: 'right', c: C.cyan, a: a0 });
  CR.X.forEach(x => chip(XS[x], RY[1], 110, 64, CR.q[x], C.cyan, a0, 36, F.disp));
  CR.X.forEach(x => chip(XS[x], RY[2], 110, 64, CR.qF[x], x === 1 ? C.mag : C.cyan, a0, 36, F.disp));
  outline(XS[0] - 76, RY[1] - 44, XS[1] - XS[0] + 152, 88, C.cyan, a0 * 0.7, 2, [10, 8]);
  /* the synthesis reads both words */
  const sa = Q(S, 0, 'two words at once', 0.6) * out;
  txt('(q, q∘F)(x)', XS[0] - 150, RY[3] + 12, { size: 28, fam: F.math, w: 700, align: 'right', c: C.now, a: sa });
  const ph = ['s zero gets', 's one gets', 's two gets'];
  CR.X.forEach(x => {
    const p = Q(S, 0, ph[x], 0.5) * out;
    arrow(XS[x], RY[2] + 40, XS[x], RY[3] - 46, C.now, p * 0.7, 2);
    chip(XS[x], RY[3], 170, 76, pairW(CR.syn[x]), C.now, p, 36, F.disp);
  });
  const ka = Q(S, 1, 'keeps the old cut', 0.6) * out;
  txt(`ker q = ${fmtBlocks(CR.q)}    ⟶    ker (q, q∘F) = ${fmtBlocks(CR.syn)}`, W / 2, 690, { size: 28, fam: F.math, w: 700, align: 'center', c: C.white, a: ka });
  const lc = Q(S, 1, 'Lean has checked', 0.5) * out;
  leanChip(300, 776, 'D5/S3/ConceptDynamics/Dialectics/MinimalDialecticalRepair.minimal_dialectical_repair', lc, 22);
  txt('keeps q  ·  decides q∘F  ·  refined by every concept that does both', 800, 776, { size: 22, fam: F.mono, w: 700, c: C.lean, a: Q(S, 1, 'the least repair', 0.5) * out });
  txt('and a carry witness refutes  q∘F = h∘q  for every h', 800, 820, { size: 22, fam: F.mono, w: 700, c: C.lean, a: Q(S, 1, 'the least repair', 0.5, 0.8) * out });
};

/* ---------- closure, the blind observer, and the reading ---------- */
SCENES.closure = S => {
  const u = S.u, out = clamp((S.d - u) / 0.6);
  badgeQ(S, [[0, null, 'computed'], [1, 'Lean has checked', 'lean'], [2, null, 'computed'], [3, null, 'argued']]);
  const a0 = at(S, 0, 0.6) * out;
  /* upper left: one more step of the synthesis */
  const DX = [250, 520, 790], DY = 330;
  txt('(q, q∘F), one more step', 150, 228, { size: 22, fam: F.mono, w: 700, c: C.dim, a: a0 });
  const st = ['A A goes to A B', 'A B to B B', 'and B B stays'];
  CR.X.forEach(x => chip(DX[x], DY, 170, 72, pairW(CR.syn[x]), C.now, a0, 34, F.disp));
  CR.X.forEach(x => txt(SL(x), DX[x], DY + 76, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: a0 }));
  arrow(DX[0] + 90, DY, DX[1] - 90, DY, C.now, Q(S, 0, st[0], 0.5) * out, 2.5);
  arrow(DX[1] + 90, DY, DX[2] - 90, DY, C.now, Q(S, 0, st[1], 0.5) * out, 2.5);
  loop(DX[2], DY - 36, 34, C.now, Q(S, 0, st[2], 0.5) * out);
  txt(`carries of (q, q∘F):  ${CR.carries(CR.syn, CR.F, CR.syn).length}   ·   carries of q:  ${CR.carries(CR.q, CR.F, CR.q).length}`, 150, 470, { size: 24, fam: F.mono, w: 700, c: C.now, a: Q(S, 0, 'No carry remains', 0.5) * out });
  /* upper right: the blind observer */
  const ba = Q(S, 2, 'A blind observer', 0.6) * out, BX = [1080, 1300, 1520];
  txt('blind observer  q_const(x) = ( )', 1000, 228, { size: 22, fam: F.mono, w: 700, c: C.cyan, a: ba });
  CR.X.forEach(x => chip(BX[x], DY, 130, 72, CR.K[x], C.cyan, ba, 34, F.math));
  CR.X.forEach(x => txt(SL(x), BX[x], DY + 76, { size: 28, fam: F.math, w: 700, align: 'center', c: C.dim, a: ba }));
  txt(`carries: ${CR.carries(CR.K, CR.F, CR.K).length}`, 1000, 450, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: Q(S, 2, 'no carry either', 0.5) * out });
  txt(`q_const(s₀) = q_const(s₂),  yet  q(s₀) = ${CR.q[0]} ≠ ${CR.q[2]} = q(s₂)`, 1000, 492, { size: 22, fam: F.mono, w: 700, c: C.mag, a: Q(S, 2, 'cannot tell', 0.5) * out });
  /* lower: the Lean rule, which gives way to the reading in line 3 */
  const arg = at(S, 3, 0.7), la = out * (1 - arg);
  const lc = Q(S, 1, 'Lean has checked', 0.5) * la;
  leanChip(300, 600, 'D5/S3/ConceptDynamics/Dialectics/OneStepClosureFivefoldEquivalence.one_step_closure_fivefold_equivalence', lc, 22);
  txt('(∀ x y, ¬ carry)   ⟺   ker q = ker (q, q∘F)   ⟺   (q x = q y → q (F x) = q (F y))', 300, 668, { size: 28, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'one-step closure', 0.5) * la });
  txt('(∃ carry)   ⟺   ker (q, q∘F)  <  ker q', 300, 728, { size: 28, fam: F.math, w: 700, c: C.white, a: Q(S, 1, 'strictly shrinks the kernel', 0.5) * la });
  txt(`here: ${fmtBlocks(CR.q)} → ${fmtBlocks(CR.syn)} · checked here for every q and F on three states`, 300, 784, { size: 21, fam: F.mono, c: C.dim, a: Q(S, 1, 'strictly shrinks the kernel', 0.5, 0.4) * la });
  /* the reading: argued, not checked */
  const za = arg * out;
  if (za > 0) {
    panel(300, 560, 1320, 300, za, C.argued, 'HEGEL · AUFHEBUNG   ·   易传 · 系辞下');
    txt('negate · preserve · lift', 640, 680, { size: 40, fam: F.disp, w: 700, align: 'center', c: C.argued, a: za });
    txt('否定 · 保存 · 提升', 640, 744, { size: 34, fam: F.zh, w: 700, align: 'center', c: C.argued, a: za });
    txt('carry · keeps q · least', 640, 812, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.white, a: za * 0.85 });
    txt('穷则变', 1290, 650, { size: 50, fam: F.zh, w: 900, align: 'center', c: C.argued, a: za * Q(S, 3, 'at the limit, change', 0.5) });
    txt('变则通', 1290, 722, { size: 50, fam: F.zh, w: 900, align: 'center', c: C.argued, a: za * Q(S, 3, 'change brings flow', 0.5) });
    txt('通则久', 1290, 794, { size: 50, fam: F.zh, w: 900, align: 'center', c: C.argued, a: za * Q(S, 3, 'flow endures', 0.5) });
    line(960, 600, 960, 830, C.argued, za * 0.5, 1.2);
  }
};

SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  closingCard(S, { from: 0.1, y: 300 });
  const a = clamp((S.u - 2.2) / 0.8) * clamp((S.d - S.u) / 1.2);
  txt('第三章 · CHAPTER 3 · 自指、不动点与辩证最小修复', W / 2, 836, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.cyan, a, ls: 2 });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0, si = 1, keep = Object.assign({}, CG);
  background(t, TL.scenes[si], si, 6);
  Object.assign(CG, { x0: 300, y0: 200, c: 120 });
  catalog(G1, 1, { diag: 1 });
  strip(DG.diag(DG.TW.neg, G1), 1, C.mag, 'diagonal(¬, g)');
  DG.A.forEach(r => ring(CG.x0 + r * CG.c + CG.c / 2, CG.y0 + r * CG.c + CG.c / 2, CG.c * 0.42, C.mag, 0.9, 3));
  Object.assign(CG, keep);
  txt(DATA.film.title_zh, 1250, 300, { size: 96, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1250, 380, { size: 28, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 2, ls: 2 });
  txt('diagonal f g  ∉  range g', 1250, 480, { size: 40, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  txt(`${DATA.book.code} · FILM`, 1250, 560, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  bloom(0.55);
  leanList(W / 2, 740, 1, { align: 'center', size: 19, gap: 38 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, W / 2, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1200, si, TL.scenes[si]);
  post(3);
};
