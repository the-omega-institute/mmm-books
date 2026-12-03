#!/usr/bin/env node
// Browser regression suite for CRUCIAL//PAIRS (books/western-philosophy/viz/crucial-pairs/):
//   node books/western-philosophy/viz/tests/crucial-pairs.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.CP_DEBUG and checks every claim against an independent computation written here: the readout tables of
// chapter 5 (Fin 3 with changeX and changeY, the four Duhem–Quine bundles of §5.1, the four clinical states of §5.2),
// unresolved pairs, separation sets and "equal baseline and joint readout force equal targets" by brute force over
// pairs, every subset of experiments, and the early-stopping tree of the three-state theorem in exact hundredths.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'crucial-pairs';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent implementation ---------- */
// the chapter's tables: baseline, targets and experiment readouts, one value per model
const CH = {
  fin3: {
    baseline: ['b₀', 'b₀', 'b₀'], targets: { id: ['0', '1', '2'] },
    exps: { cx: [0, 1, 2].map((m) => (m === 1 ? 'T' : 'F')), cy: [0, 1, 2].map((m) => (m === 2 ? 'T' : 'F')) }   // decide (m = 1), decide (m = 2)
  },
  bundle: {   // x1 = (W, a0), x2 = (W, a1), x3 = (C, a0), x4 = (C, a1); every baseline reads 1 (§5.1 example)
    baseline: ['1', '1', '1', '1'], targets: { h: ['W', 'W', 'C', 'C'], full: ['x₁', 'x₂', 'x₃', 'x₄'] },
    exps: { e1: ['1', '1', '0', '1'], e2: ['0', '1', '0', '0'], e3: ['1', '1', '0', '0'], e2p: ['0', '1', '0', '1'] }
  },
  clinic: null
};
// the clinic from its formulas (§5.2 example): s = (b, u) in the order (0,0), (0,1), (1,0), (1,1)
{
  const S4 = [[0, 0], [0, 1], [1, 0], [1, 1]], q = ([b]) => b, idx = (b, u) => S4.findIndex(([x, y]) => x === b && y === u);
  const doX = S4.map(([b, u]) => idx(b | u, u));
  CH.clinic = {
    baseline: S4.map((s) => String(q(s))), doX,
    targets: { dose: S4.map(([b]) => String(b)), eff: S4.map(([b, u]) => String(b ^ u)), carry: S4.map((_, i) => String(q(S4[doX[i]]))) },
    exps: { u: S4.map(([, u]) => String(u)) }
  };
}
const pairsOf = (n) => { const out = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j]); return out; };
function analyse(world, target, sel) {
  const w = CH[world], t = w.targets[target], n = t.length, rd = (id, i) => w.exps[id][i];
  const U = pairsOf(n).filter(([i, j]) => w.baseline[i] === w.baseline[j] && t[i] !== t[j]);
  const open = U.filter(([i, j]) => sel.every((id) => rd(id, i) === rd(id, j)));
  // the left side by brute force: no two models with equal baseline and equal joint readout have different targets
  let determines = true;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (w.baseline[i] === w.baseline[j] && sel.every((id) => rd(id, i) === rd(id, j)) && t[i] !== t[j]) determines = false;
  const outs = new Set(); for (let i = 0; i < n; i++) outs.add(JSON.stringify(sel.map((id) => rd(id, i))));
  let prod = 1; for (const id of sel) prod *= new Set(w.exps[id]).size;
  return { U, open, determines, covered: open.length === 0, distinct: outs.size, injective: outs.size === n, prod, n };
}
const eqJ = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const subsets = (xs) => xs.reduce((acc, x) => acc.concat(acc.map((s) => s.concat(x))), [[]]);
const ceilLog2 = (n) => { let c = 0; while ((1 << c) < n) c++; return c; };
// the three-state theorem: Option Bool as none, some false, some true; masses in hundredths
const ST = [{ none: true, v: false }, { none: false, v: false }, { none: false, v: true }];
const r1 = (s) => s.none, r2 = (s) => !s.none && s.v;
const staticT = (s) => [r1(s), r2(s)], adaptT = (s) => (r1(s) ? [true] : [false, r2(s)]);
const prior = (e) => [100 - 2 * e, e, e];
const expect = (e, f) => prior(e).reduce((a, m, k) => a + m * f(ST[k]).length, 0);

/* ---------- the page ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.CP_DEBUG.state); };
const seek = async (t) => { await page.evaluate((v) => window.CP_DEBUG.seek(v), t); return state(); };
const pick = async (card) => { await page.click(`[data-preset="${card}"]`); await settle(page); await page.evaluate(() => window.CP_DEBUG.seek(window.CP_DEBUG.state.max)); return state(); };
const table = () => page.evaluate(() => window.CP_DEBUG.table());

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on the DUHEM card after both experiments, paused', s.preset === 'duhem' && s.scene === 'pairs' && s.t === s.max && s.k === 2 && !s.playing, JSON.stringify([s.preset, s.t, s.max]));

// the page's tables are the chapter's
for (const [card, world] of [['paircover', 'fin3'], ['duhem', 'bundle'], ['transport', 'clinic']]) {
  await pick(card);
  const tb = await table(), w = CH[world];
  check(`${world}: baseline, targets and readouts are the chapter's`, eqJ(tb.baseline, w.baseline) && eqJ(tb.targets, w.targets) && eqJ(tb.exps, w.exps), JSON.stringify(tb));
  if (world === 'clinic') check('clinic: do_X(b, u) = (b ∨ u, u) sends s₂ to s₄ and fixes the rest', eqJ(tb.doX, w.doX) && eqJ(w.doX, [0, 3, 2, 3]));
}

// every card, at every step of its rail, against brute force
const CARDS = {
  paircover: ['fin3', 'id', ['cx', 'cy']], duhem: ['bundle', 'h', ['e1', 'e2']], crucial: ['bundle', 'h', ['e3']],
  fullid: ['bundle', 'full', ['e2p', 'e3']], transport: ['clinic', 'eff', ['u']], carry: ['clinic', 'carry', []]
};
let worst = [];
for (const [card, [world, target, sel]] of Object.entries(CARDS)) {
  s = await pick(card);
  check(`${card}: world, target and experiments`, s.world === world && s.target === target && eqJ(s.sel, sel), JSON.stringify([s.world, s.target, s.sel]));
  for (let k = 0; k <= sel.length; k++) {
    s = await seek(k);
    const a = analyse(world, target, sel.slice(0, k));
    if (s.k !== k || !eqJ(s.U, a.U) || !eqJ(s.open, a.open) || s.determines !== a.determines || s.covered !== a.covered || s.distinct !== a.distinct || s.prod !== a.prod)
      worst.push(`${card} k=${k}: ${JSON.stringify([s.open, s.determines, s.distinct, s.prod])} ≠ ${JSON.stringify([a.open, a.determines, a.distinct, a.prod])}`);
  }
}
check('cards: open pairs, the criterion\'s two sides and the capacity agree with brute force at every step', worst.length === 0, worst.slice(0, 3).join(' | '));
s = await pick('paircover');
check('PAIR-COVER: open pairs 3 → 1 → 0, and {0, 2} is the one changeX leaves', eqJ([(await seek(0)).open.length, (await seek(1)).open.length, (await seek(2)).open.length], [3, 1, 0]) && eqJ((await seek(1)).open, [[0, 2]]));
check('PAIR-COVER: S_changeX = {{0,1},{1,2}}, S_changeY = {{0,2},{1,2}}', eqJ(s.sep.cx, [[0, 1], [1, 2]]) && eqJ(s.sep.cy, [[0, 2], [1, 2]]));
s = await pick('duhem');
check('DUHEM: 4 → 2 → 1 open, {x₁, x₄} left, the target not settled', eqJ([(await seek(0)).open.length, (await seek(1)).open.length, (await seek(2)).open.length], [4, 2, 1]) && eqJ((await seek(2)).open, [[0, 3]]) && !(await state()).determines);
check('DUHEM: the HUD names the witness {x₁, x₄}', (await state()).hud.includes('{x₁, x₄}'));
s = await pick('crucial');
check('CRUCIAL: e₃ alone covers all four pairs and settles h', s.open.length === 0 && s.U.length === 4 && s.determines && eqJ(s.sep.e3, s.U));
s = await pick('fullid');
check('FULL-ID: 6 → 2 → 0 open; joint readout injective with 4 = 2 × 2 outputs; ⌈log₂ 4⌉ = 2 ≤ 2', eqJ([(await seek(0)).open.length, (await seek(1)).open.length], [6, 2]) && s.open.length === 0 && s.injective && s.distinct === 4 && s.prod === 4 && s.lb === 2 && s.readouts[4].includes('⌈log₂ 4⌉ = 2 ≤ 2'), s.readouts[4]);
s = await pick('transport');
check('TRANSPORT: the defect relation of q and T_eff holds {s₁, s₂}, {s₃, s₄} (4 ordered), empty once u is measured', eqJ((await seek(0)).open, [[0, 1], [2, 3]]) && (await seek(0)).readouts[2].includes('4') && (await seek(1)).open.length === 0 && (await state()).determines);
s = await pick('carry');
check('CARRY: {s₁, s₂} is the only carry pair (equal q, different q ∘ do_X)', eqJ(s.U, [[0, 1]]) && eqJ(s.open, [[0, 1]]) && !s.determines && s.sel.length === 0);

// every subset of experiments, for every world and target: the two sides of the cover criterion agree
await page.click('[data-scene="pairs"]');
let bad = [], seen = 0, capBad = [];
for (const world of ['fin3', 'bundle', 'clinic']) {
  await page.click(`[data-world="${world}"]`); await settle(page);
  for (const target of Object.keys(CH[world].targets)) {
    await page.click(`#targetChips [data-target="${target}"]`); await settle(page);
    for (const sub of subsets(Object.keys(CH[world].exps))) {
      // clear the selection, then add the subset in order
      for (const id of (await state()).sel) await page.click(`#expChips [data-ex="${id}"]`);
      for (const id of sub) await page.click(`#expChips [data-ex="${id}"]`);
      s = await seek(sub.length);
      const a = analyse(world, target, sub); seen++;
      if (!eqJ(s.sel, sub) || s.determines !== a.determines || s.covered !== a.covered || !eqJ(s.open, a.open)) bad.push(`${world}/${target}/${sub}: ${s.determines}/${s.covered}`);
      if (a.determines !== a.covered) bad.push(`${world}/${target}/${sub}: the criterion fails on this instance`);
      if (s.injective !== a.injective || (a.injective && !(a.n <= a.prod && ceilLog2(a.n) <= sub.length))) capBad.push(`${world}/${sub}`);
    }
  }
}
check(`all ${seen} choices of world, target and experiments: "baseline and joint readout settle the target" ⇔ "U is covered"`, bad.length === 0 && seen === 4 + 32 + 6, bad.slice(0, 3).join(' | '));
check('every injective joint readout has |X| ≤ ∏ |range| and ⌈log₂ |X|⌉ ≤ the number of experiments', capBad.length === 0, capBad.slice(0, 3).join(' | '));
await page.click('[data-world="fin3"]'); await settle(page);
const fin3Inj = [];
for (const sub of subsets(['cx', 'cy'])) {
  for (const id of (await state()).sel) await page.click(`#expChips [data-ex="${id}"]`);
  for (const id of sub) await page.click(`#expChips [data-ex="${id}"]`);
  s = await seek(sub.length); fin3Inj.push(s.injective);
}
check('Fin 3: neither changeX nor changeY alone is injective; together they are, and only together', eqJ(fin3Inj, [false, false, false, true]));

// picking a line on the stage
s = await pick('duhem');
let pt = await page.evaluate(() => window.CP_DEBUG.point.edge(0, 3));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the x₁–x₄ line picks that pair and reports it open', eqJ(s.pick, [0, 3]) && /\{x₁, x₄\}/.test(s.readouts[5]) && s.readouts[5].includes('读数相同'), s.readouts[5]);
pt = await page.evaluate(() => window.CP_DEBUG.point.edge(0, 2));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the x₁–x₃ line reports it cut by e₁', eqJ(s.pick, [0, 2]) && s.readouts[5].includes('e₁'), s.readouts[5]);
pt = await page.evaluate(() => window.CP_DEBUG.point.edge(0, 1));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the x₁–x₂ line reports the same target', eqJ(s.pick, [0, 1]) && s.readouts[5].includes('目标相同'), s.readouts[5]);

// adaptive: the theorem's tree for several ε, in exact hundredths
s = await pick('adaptive');
check('ADAPTIVE: ε = 0.1, prior (80, 10, 10), E = 1.2 against 2, saving 40%', s.scene === 'adaptive' && s.eps === 10 && eqJ(s.masses, [80, 10, 10]) && s.EA === 120 && s.ES === 200 && s.readouts[0] === '1.2 < 2' && s.readouts[4].includes('40%'), JSON.stringify([s.masses, s.EA, s.readouts[0], s.readouts[4]]));
let aBad = [];
for (const e of [1, 7, 10, 25, 49]) {
  await page.evaluate((v) => { const el = document.getElementById('eps'); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); }, e);
  s = await state();
  const want = { masses: prior(e), EA: expect(e, adaptT), ES: expect(e, staticT) };
  if (!eqJ(s.masses, want.masses) || s.EA !== want.EA || s.ES !== want.ES || s.EA !== 100 + 2 * e || !(s.EA < s.ES) || s.masses.reduce((a, b) => a + b, 0) !== 100) aBad.push(`ε=${e}: ${JSON.stringify([s.masses, s.EA, s.ES])}`);
}
check('adaptive: for ε = 0.01, 0.07, 0.1, 0.25, 0.49 the prior sums to 1 and E = 1 + 2ε < 2 = static', aBad.length === 0, aBad.join(' | '));
check('…the slider leaves the card', (await state()).preset === null);
const inj = (f) => new Set(ST.map((x) => JSON.stringify(f(x)))).size === 3;
check('transcripts: the page\'s are the theorem\'s; both injective; adaptive length at most 2 and reaching 2', eqJ(s.transcripts.map((x) => [x.static, x.adaptive]), ST.map((x) => [staticT(x), adaptT(x)])) && s.injS === inj(staticT) && s.injA === inj(adaptT) && s.injS && s.injA && s.maxA === Math.max(...ST.map((x) => adaptT(x).length)) && s.maxA === 2);
pt = await page.evaluate(() => window.CP_DEBUG.point.leaf(2));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the leaf "some true" moves the rail to that state', s.steps === 2 && !s.playing && s.readouts[5].includes('some true'), JSON.stringify([s.t, s.readouts[5]]));

// the rail, the keys, playback
check('PAIR-COVER plays through the experiments', await playsAfter(page, () => page.click('[data-preset="paircover"]'), () => window.CP_DEBUG.state));
check('…in the pair-cover scene', (await state()).scene === 'pairs');
await page.evaluate(() => window.CP_DEBUG.seek(0));
await page.keyboard.press('ArrowRight'); s = await state(); check('→ applies one more experiment', s.t === 1 && s.k === 1);
await page.keyboard.press('2'); s = await state(); check('key 2 opens the adaptive scene', s.scene === 'adaptive');
await page.keyboard.press('1'); s = await state(); check('key 1 opens the pair-cover scene', s.scene === 'pairs');
await page.keyboard.press('2'); await page.keyboard.press('Home'); await page.keyboard.press('Space');
check('Space plays the adaptive tree', await until(page, () => { const d = window.CP_DEBUG.state; return d.playing || d.t > 0; }));
await page.keyboard.press('Space'); await settle(page);
check('Space pauses', !(await state()).playing);

// English after free play
await page.click('[data-lang-set="en"]'); await settle(page, 150);
for (const [sc, world] of [['pairs', 'fin3'], ['pairs', 'bundle'], ['pairs', 'clinic'], ['adaptive', null]]) {
  await page.click(`[data-scene="${sc}"]`); await settle(page);
  if (world) { await page.click(`[data-world="${world}"]`); await settle(page); }
  const left = await cjkLeftovers(page); check(`English: no Chinese left in ${sc}${world ? ' / ' + world : ''} after free play`, left.length === 0, left.slice(0, 4).join(' | '));
}
await page.click('[data-scene="pairs"]'); await page.click('[data-world="clinic"]'); await page.click('#targetChips [data-target="carry"]'); await settle(page);
check('English: the carry target and its legend read in English', (await page.textContent('#legend')).includes('carry pair') && (await cjkLeftovers(page)).length === 0);

// the stills of the cited cards show the frames their captions describe
for (const lang of ['zh', 'en']) {
  const want = {
    paircover: (d) => d.scene === 'pairs' && d.k === 2 && d.open.length === 0 && d.U.length === 3,
    duhem: (d) => d.scene === 'pairs' && d.k === 2 && eqJ(d.open, [[0, 3]]),
    crucial: (d) => d.scene === 'pairs' && d.k === 1 && d.open.length === 0 && d.U.length === 4,
    fullid: (d) => d.scene === 'pairs' && d.k === 2 && d.open.length === 0 && d.injective && d.distinct === 4,
    adaptive: (d) => d.scene === 'adaptive' && d.steps === 3 && d.EA === 120 && d.ES === 200,
    transport: (d) => d.scene === 'pairs' && d.world === 'clinic' && d.k === 1 && d.U.length === 2 && d.open.length === 0,
    carry: (d) => d.scene === 'pairs' && d.world === 'clinic' && d.target === 'carry' && eqJ(d.open, [[0, 1]])
  };
  for (const [card, ok] of Object.entries(want)) {
    const p = await openStill(T, BOOK, ID, card, lang), d = await p.evaluate(() => window.CP_DEBUG.state);
    check(`still ${card} (${lang}): the final frame of the caption`, ok(d) && !d.playing, JSON.stringify({ t: d.t, k: d.k, open: d.open, steps: d.steps }));
    await p.context().close();
  }
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
