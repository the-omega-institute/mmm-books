#!/usr/bin/env node
// Browser regression suite for LUCK//AGENDA (books/western-philosophy/viz/luck-and-agenda/):
//   node books/western-philosophy/viz/tests/luck-and-agenda.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.LA_DEBUG and checks every claim against an independent computation written here: the tables of chapter 6
// (Nagel's drivers, Gauguin's four paths), witness pairs, fibre constancy and the number of maps g, the equivalence
// closure of "same readout or same evaluation" by transitive closure of a relation matrix, the universal property
// through Bell numbers, the expected utilities of the two doctrines along the swap of scales, and the majority relation,
// the 13 orderings with ties and the six agendas of sequential elimination on the Latin-square ballots of the Lean file.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'luck-and-agenda';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent implementation ---------- */
// chapter 6: the example of Nagel's reckless drivers; §6.1: the example of Gauguin's four paths
const CH = {
  nagel: { control: ['Reckless', 'Reckless', 'Careful'], evaluation: ['MinorFault', 'SevereGuilt', 'Blameless'] },
  gauguin: {
    control: ['AbandonDuty', 'AbandonDuty', 'FulfillDuty', 'FulfillDuty'], endpoint: ['Masterpiece', 'NoMasterpiece', 'Masterpiece', 'NoMasterpiece'],
    evaluation: ['VindicatedFault', 'UnforgivenGuilt', 'AdmirableVirtue', 'AdmirableVirtue']
  }
};
const eqJ = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pairsOf = (n) => { const out = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) out.push([i, j]); return out; };
/** Class labels (by first member) of the equivalence closure of rel, by transitive closure of a matrix. */
function closure(n, rel) {
  const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j || rel(i, j) || rel(j, i)));
  for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (M[i][k] && M[k][j]) M[i][j] = true;
  const reps = [], label = [];
  for (let i = 0; i < n; i++) { let c = reps.findIndex((r) => M[r][i]); if (c < 0) { reps.push(i); c = reps.length - 1; } label.push(c); }
  return label;
}
const BELL = [1, 1, 2, 5, 15, 52];
/** R and E as value indices; nb readout values, nl evaluation values. */
function analyse(R, E, nb, nl, k) {
  const n = R.length, P = pairsOf(n);
  const witness = P.filter(([i, j]) => R[i] === R[j] && E[i] !== E[j]);
  // fibre constancy: g exists exactly when every used readout value carries one evaluation; the unused values are free
  const used = [...new Set(R)], constant = used.every((b) => new Set(E.filter((_, x) => R[x] === b)).size === 1);
  const gCount = constant ? nl ** (nb - used.length) : 0;
  const gen = P.filter(([i, j]) => R[i] === R[j] || E[i] === E[j]);
  const fair = closure(n, (i, j) => R[i] === R[j] || E[i] === E[j]);
  const atK = (kk) => closure(n, (i, j) => gen.slice(0, kk).some(([a, b]) => (a === i && b === j) || (a === j && b === i)));
  const nClasses = Math.max(...fair) + 1;
  return { witness, gCount, gTotal: nl ** nb, gen, fair, atK, both: BELL[nClasses], classes: nClasses, k: k == null ? gen.length : k };
}
// the scales: two doctrines of probability 1/2, u(true, true) = α, u(false, false) = β, 0 otherwise
const u = (al, be, d, a) => (d && a ? al : !d && !a ? be : 0);
const EU = (al, be, a) => (u(al, be, true, a) + u(al, be, false, a)) / 2;
const choose = (al, be) => (EU(al, be, true) > EU(al, be, false) ? 'true' : EU(al, be, false) > EU(al, be, true) ? 'false' : 'tie');
const along = (a, b, t) => [(a + ((b - a) * t) / 8) / 4, (b + ((a - b) * t) / 8) / 4];
// the ballots of MajorityCycleNotScalarOrder: preferenceRank v x = (x + (3 − v)) % 3, lower is preferred
const rank = (v, x) => (x + (3 - v)) % 3;
const LATIN = [0, 1, 2].map((v) => [0, 1, 2].slice().sort((x, y) => rank(v, x) - rank(v, y)));
function vote(ballots) {
  const pref = (v, x, y) => ballots[v].indexOf(x) < ballots[v].indexOf(y);
  const maj = (x, y) => [0, 1, 2].filter((v) => pref(v, x, y)).length >= 2;
  const M = [0, 1, 2].map((x) => [0, 1, 2].map((y) => x !== y && maj(x, y)));
  const keys = new Map();   // every u : Fin 3 → {0, 1, 2}, kept by the order it induces
  for (let c = 0; c < 27; c++) {
    const w = [c % 3, Math.floor(c / 3) % 3, Math.floor(c / 9)], key = [0, 1, 2].map((x) => [0, 1, 2].map((y) => Math.sign(w[x] - w[y]))).join();
    keys.set(key, [0, 1, 2].every((x) => [0, 1, 2].every((y) => !M[x][y] || w[x] > w[y])));
  }
  const pw = (x, y) => (M[x][y] ? x : y), seq = ([f, s, fi]) => pw(pw(f, s), fi);
  const cond = [0, 1, 2].find((x) => [0, 1, 2].every((y) => y === x || M[x][y]));
  let transitive = true; for (const x of [0, 1, 2]) for (const y of [0, 1, 2]) for (const z of [0, 1, 2]) if (M[x][y] && M[y][z] && !M[x][z]) transitive = false;
  return { M, orders: keys.size, ok: [...keys.values()].filter(Boolean).length, seq, condorcet: cond == null ? null : cond, transitive };
}
const PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];

/* ---------- the page ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.LA_DEBUG.state); };
const seek = async (t) => { await page.evaluate((v) => window.LA_DEBUG.seek(v), t); return state(); };
const pick = async (card) => { await page.click(`[data-preset="${card}"]`); await settle(page); await page.evaluate(() => window.LA_DEBUG.seek(window.LA_DEBUG.state.max)); return state(); };
const table = () => page.evaluate(() => window.LA_DEBUG.table());
const point = (kind, ...a) => page.evaluate(([k, args]) => window.LA_DEBUG.point[k](...args), [kind, a]);
const clickAt = async (p) => { await page.mouse.click(p.x, p.y); return state(); };

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on the GAUGUIN card with the gluing complete, paused', s.preset === 'gauguin' && s.scene === 'luck' && s.t === s.max && s.k === 2 && !s.playing, JSON.stringify([s.preset, s.t, s.max]));

// the page's tables are the chapter's
for (const [card, world] of [['nagel', 'nagel'], ['gauguin', 'gauguin']]) {
  await pick(card);
  const tb = await table(), w = CH[world], name = (r) => r.of.map((b) => r.vals[b]);
  const ok = eqJ(name(tb.readouts.control), w.control) && eqJ(tb.ev.map((l) => tb.evals[l]), w.evaluation) && (!w.endpoint || eqJ(name(tb.readouts.endpoint), w.endpoint));
  check(`${world}: control${w.endpoint ? ', endpoint' : ''} and evaluation are the chapter's`, ok, JSON.stringify(tb));
}
check('vote: the ballots are the Lean file\'s rank (x + 3 − v) mod 3: 0 ≻ 1 ≻ 2, 1 ≻ 2 ≻ 0, 2 ≻ 0 ≻ 1', eqJ((await table()).latin, LATIN) && eqJ(LATIN, [[0, 1, 2], [1, 2, 0], [2, 0, 1]]));

// a luck state against the independent analysis: witnesses, maps g, classes at step k, the fair classes, the universal property
function luckBad(st, tag) {
  const a = analyse(st.R, st.E, 2, 3, st.k), bad = [];   // both cases have two readout values and three evaluations
  if (!eqJ(st.witness, a.witness)) bad.push(`${tag}: witness ${JSON.stringify(st.witness)} ≠ ${JSON.stringify(a.witness)}`);
  if (st.gCount !== a.gCount || st.gTotal !== a.gTotal) bad.push(`${tag}: g ${st.gCount}/${st.gTotal} ≠ ${a.gCount}/${a.gTotal}`);
  if ((st.gCount > 0) !== (st.witness.length === 0)) bad.push(`${tag}: the descent criterion fails on this table`);
  if (!eqJ(st.gen, a.gen)) bad.push(`${tag}: generating pairs ${JSON.stringify(st.gen)} ≠ ${JSON.stringify(a.gen)}`);
  if (!eqJ(st.fair, a.fair)) bad.push(`${tag}: fair ${JSON.stringify(st.fair)} ≠ ${JSON.stringify(a.fair)}`);
  if (!eqJ(st.classes, a.atK(st.k))) bad.push(`${tag}: classes at k=${st.k} ${JSON.stringify(st.classes)} ≠ ${JSON.stringify(a.atK(st.k))}`);
  if (st.universal.both !== a.both || !st.universal.allFair || !st.universal.fairIn || st.universal.total !== BELL[st.R.length]) bad.push(`${tag}: universal ${JSON.stringify(st.universal)} (Bell ${a.both})`);
  return bad;
}

// the three luck cards, at every step of the rail
let bad = [];
for (const card of ['nagel', 'gauguin', 'history']) {
  s = await pick(card);
  for (let k = 0; k <= s.gen.length; k++) bad.push(...luckBad(await seek(k), `${card} k=${k}`));
}
check('luck cards: witnesses, maps g, the gluing at every step and the fair classes agree with the independent closure', bad.length === 0, bad.slice(0, 3).join(' | '));
s = await pick('nagel');
check('NAGEL: {x_safe, x_hit} is the only witness, 0 of 9 maps g, fair classes {x_safe, x_hit} · {x_careful}, 2 of 5 partitions', eqJ(s.witness, [[0, 1]]) && s.gCount === 0 && s.gTotal === 9 && eqJ(s.fair, [0, 0, 1]) && s.universal.both === 2 && s.universal.total === 5);
check('NAGEL: the HUD lists the two fair classes', s.hud.includes('safe') && s.hud.includes('careful') && s.hud.includes('2'), s.hud);
s = await pick('gauguin');
check('GAUGUIN: {p_G,succ, p_G,fail} is the witness; the fair classes are leaving and staying; 2 of 15 partitions', eqJ(s.witness, [[0, 1]]) && s.gCount === 0 && eqJ(s.fair, [0, 0, 1, 1]) && s.universal.both === 2 && s.universal.total === 15 && s.readout === 'control');
s = await pick('history');
check('HISTORY: same outcome, different evaluations for {p_G,succ, p_D,succ} and {p_G,fail, p_D,fail}; no outcome-only g; one class', s.readout === 'endpoint' && eqJ(s.witness, [[0, 2], [1, 3]]) && s.gCount === 0 && eqJ(s.fair, [0, 0, 0, 0]) && s.universal.both === 1 && s.k === 3);
check('HISTORY: the outcome-reduction box is shown with the outcome readout', await page.isVisible('#readouts .lean:has(a[data-lean-gid$="history_sensitive_evaluation_not_outcome_reducible"])'));

// moving states by click-then-cell: every cell for one state in each case and readout
bad = []; let seen = 0;
for (const [card, mover] of [['nagel', 1], ['nagel', 2], ['gauguin', 1], ['history', 1]]) {
  s = await pick(card);
  for (let b = 0; b < 2; b++) for (let l = 0; l < 3; l++) {
    await clickAt(await point('pill', mover));
    s = await clickAt(await point('cell', b, l));
    seen++;
    if (s.R[mover] !== b || s.E[mover] !== l || s.sel !== null) bad.push(`${card}/${mover}→(${b},${l}): ${JSON.stringify([s.R, s.E, s.sel])}`);
    if (s.preset !== null || s.t !== s.max) bad.push(`${card}: a move should leave the card and show the complete gluing`);
    bad.push(...luckBad(s, `${card}/${mover}→(${b},${l})`));
  }
}
check(`${seen} moved tables: the page recomputes witnesses, maps g, the gluing and the universal property correctly`, bad.length === 0 && seen === 24, bad.slice(0, 3).join(' | '));

// a drag: p_G,fail onto (FulfillDuty, AdmirableVirtue) removes the witness and leaves exactly one map g
s = await pick('gauguin');
{
  const a = await point('pill', 1), b = await point('cell', 1, 2);
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  for (let i = 1; i <= 8; i++) await page.mouse.move(a.x + ((b.x - a.x) * i) / 8, a.y + ((b.y - a.y) * i) / 8);
  await page.mouse.up(); s = await state();
}
check('dragging p_G,fail to (FulfillDuty, AdmirableVirtue): no witness, 1 of 9 maps g, classes {p_G,succ} · {p_G,fail, p_D,succ, p_D,fail}', s.R[1] === 1 && s.E[1] === 2 && s.witness.length === 0 && s.gCount === 1 && eqJ(s.fair, [0, 1, 1, 1]) && luckBad(s, 'drag').length === 0, JSON.stringify([s.R, s.E, s.fair, s.gCount]));
await page.click('#resetLuck'); s = await state();
check('restore puts back the table of the text', eqJ(s.R, [0, 0, 1, 1]) && eqJ(s.E, [0, 1, 2, 2]) && eqJ(s.fair, [0, 0, 1, 1]));
s = await clickAt(await point('pill', 3));
check('clicking a state selects it and the last readout row describes it', s.sel === 3 && s.readouts[5].includes('FulfillDuty') && s.readouts[5].includes('AdmirableVirtue'), s.readouts[5]);
s = await clickAt(await point('pill', 3));
check('…clicking it again deselects it', s.sel === null && s.readouts[5] === '—');
await page.click('[data-world="nagel"]'); s = await state();
check('Nagel\'s case has no outcome readout to switch to', !(await page.isVisible('#readoutChips [data-readout="endpoint"]')) && s.world === 'nagel' && s.readout === 'control');

// the scales: every integer step of the swap, the text's pair and the Lean witness
s = await pick('reversal');
bad = [];
for (let t = 0; t <= 8; t++) {
  s = await seek(t);
  const [al, be] = along(12, 4, t);
  if (s.alpha !== al || s.beta !== be || !eqJ(s.eu, [EU(al, be, true), EU(al, be, false)]) || s.choice !== choose(al, be) || s.same !== 8) bad.push(`t=${t}: ${JSON.stringify([s.alpha, s.beta, s.eu, s.choice, s.same])}`);
}
check('REVERSAL: along (3, 1) → (1, 3), α, β, both expected utilities and the choice agree at every step; all 8 comparisons stay', bad.length === 0, bad.slice(0, 3).join(' | '));
check('REVERSAL: (3, 1) chooses true with (1.5, 0.5); (2, 2) ties; (1, 3) chooses false with (0.5, 1.5)', eqJ((await seek(0)).eu, [1.5, 0.5]) && (await seek(0)).choice === 'true' && (await seek(4)).choice === 'tie' && eqJ((await seek(8)).eu, [0.5, 1.5]) && (await seek(8)).choice === 'false');
const grid = { true: 0, false: 0, tie: 0 }; for (let a = 1; a <= 16; a++) for (let b = 1; b <= 16; b++) grid[choose(a / 4, b / 4)]++;
check('the 256 positive scales on the quarter grid: 120 choose true, 120 false, 16 tie', eqJ(s.grid, grid) && grid.true === 120 && grid.tie === 16);
bad = [];
for (const [a, b] of [[8, 4], [4, 8], [1, 16], [16, 1], [5, 5], [7, 9]]) {
  await page.evaluate(([x, y]) => { for (const [id, v] of [['alpha', x], ['beta', y]]) { const el = document.getElementById(id); el.value = String(v); el.dispatchEvent(new Event('input', { bubbles: true })); } }, [a, b]);
  const s0 = await state(), s8 = await seek(8);
  if (s0.t !== 0 || s0.a !== a || s0.b !== b || s0.choice !== choose(a / 4, b / 4) || s8.choice !== choose(b / 4, a / 4) || s8.same !== 8) bad.push(`(${a},${b}): ${JSON.stringify([s0.choice, s8.choice, s8.same])}`);
}
check('sliders: (2, 1) and (1, 2) (the Lean witness) and four more starts; the swap reverses every strict choice and keeps the 8 comparisons', bad.length === 0, bad.join(' | '));
check('…the sliders leave the card', (await state()).preset === null);
s = await clickAt(await point('plane', 4, 12));
check('clicking (1, 3) on the plane sets the start there: choose false', s.a === 4 && s.b === 12 && s.t === 0 && s.choice === 'false', JSON.stringify([s.a, s.b, s.choice]));

// voting: the cycle, the orders, the agendas, then every ballot of voter 2 and of voter 0
s = await pick('cycle');
let v = vote(LATIN);
check('CYCLE: the majority matrix, the cycle 0 ≻ 1 ≻ 2 ≻ 0, three rational ballots, an intransitive majority', eqJ(s.maj, v.M) && eqJ(s.cycle, [0, 1, 2]) && s.rational === 3 && s.majTransitive === false && v.transitive === false && s.condorcet === null);
check('CYCLE: 13 orderings with ties allowed, none represents the majority', s.representable.total === 13 && v.orders === 13 && s.representable.ok === 0 && v.ok === 0);
check('CYCLE: the rail counts the three pairs one by one', eqJ([0, 1, 2, 3].map((k) => k), [(await seek(0)).counted, (await seek(1)).counted, (await seek(2)).counted, (await seek(3)).counted]));
s = await pick('agenda');
check('AGENDA: the six agendas elect what sequential elimination elects; the text\'s (1, 2, 0), (2, 0, 1), (0, 1, 2) give 0, 1, 2', eqJ(s.agendas.map((x) => x.winner), s.agendas.map((x) => v.seq(x.agenda))) && eqJ(s.agendas.slice(0, 3).map((x) => x.winner), [0, 1, 2]) && eqJ(s.agendas.slice(0, 3).map((x) => x.agenda), [[1, 2, 0], [2, 0, 1], [0, 1, 2]]));
check('AGENDA: every candidate wins some agenda, and the last entrant wins all six', [0, 1, 2].every((c) => s.agendas.some((x) => x.winner === c)) && s.agendas.every((x) => x.winner === x.agenda[2]) && s.resolved === 6);
s = await clickAt(await point('row', 1));
check('clicking the second row of the agenda table runs the rail to it', s.resolved === 2 && !s.playing, JSON.stringify([s.t, s.resolved]));
bad = [];
for (const voter of [2, 0]) {
  await page.click('#resetVote');
  let cur = LATIN.map((x) => x.slice());
  for (let c = 0; c < 6; c++) {
    s = await clickAt(await point('ballot', voter));
    const k = PERMS.findIndex((q) => eqJ(q, cur[voter])); cur[voter] = PERMS[(k + 1) % 6].slice();
    v = vote(cur);
    if (!eqJ(s.ballots, cur) || !eqJ(s.maj, v.M) || s.representable.ok !== v.ok || s.condorcet !== v.condorcet || s.majTransitive !== v.transitive || !eqJ(s.agendas.map((x) => x.winner), s.agendas.map((x) => v.seq(x.agenda)))) bad.push(`voter ${voter} #${c}: ${JSON.stringify([s.ballots, s.condorcet, s.representable])}`);
    if (v.condorcet != null && !s.agendas.every((x) => x.winner === v.condorcet)) bad.push(`voter ${voter} #${c}: a Condorcet winner should win every agenda`);
  }
}
check('every ballot of voter 2, then of voter 0: majority, representing orders, Condorcet winner and agenda winners recomputed', bad.length === 0, bad.slice(0, 3).join(' | '));
check('…after six clicks each ballot is back to the Latin square', eqJ((await state()).ballots, LATIN));

// the rail, the keys, playback
check('NAGEL plays through the gluing', await playsAfter(page, () => page.click('[data-preset="nagel"]'), () => window.LA_DEBUG.state));
await page.click('[data-preset="history"]'); await page.evaluate(() => window.LA_DEBUG.seek(0));
await page.keyboard.press('ArrowRight'); s = await state(); check('→ glues one more pair', s.t === 1 && s.k === 1);
await page.keyboard.press('2'); s = await state(); check('key 2 opens the scales', s.scene === 'scale');
await page.keyboard.press('3'); s = await state(); check('key 3 opens the voting scene', s.scene === 'vote');
await page.keyboard.press('1'); s = await state(); check('key 1 opens moral luck', s.scene === 'luck');
await page.keyboard.press('2'); await page.keyboard.press('Home'); await page.keyboard.press('Space');
check('Space plays the swap of scales', await until(page, () => { const d = window.LA_DEBUG.state; return d.playing || d.t > 0; }));
await page.keyboard.press('Space'); await settle(page);
check('Space pauses', !(await state()).playing);

// English after free play
await page.click('[data-lang-set="en"]'); await settle(page, 150);
for (const [sc, extra] of [['luck', '[data-world="nagel"]'], ['luck', '[data-world="gauguin"]'], ['luck', '[data-readout="endpoint"]'], ['scale', null], ['vote', '[data-phase="cycle"]'], ['vote', '[data-phase="agenda"]']]) {
  await page.click(`[data-scene="${sc}"]`); await settle(page);
  if (extra) { await page.click(extra); await settle(page); }
  const left = await cjkLeftovers(page); check(`English: no Chinese left in ${sc}${extra ? ' ' + extra : ''} after free play`, left.length === 0, left.slice(0, 4).join(' | '));
}

// the stills of the cited cards show the frames their captions describe
for (const lang of ['zh', 'en']) {
  const want = {
    nagel: (d) => d.scene === 'luck' && d.world === 'nagel' && d.k === 1 && eqJ(d.fair, [0, 0, 1]) && eqJ(d.witness, [[0, 1]]),
    gauguin: (d) => d.scene === 'luck' && d.world === 'gauguin' && d.readout === 'control' && d.k === 2 && eqJ(d.fair, [0, 0, 1, 1]),
    history: (d) => d.scene === 'luck' && d.readout === 'endpoint' && d.k === 3 && eqJ(d.fair, [0, 0, 0, 0]) && d.witness.length === 2,
    reversal: (d) => d.scene === 'scale' && d.t === 8 && d.alpha === 1 && d.beta === 3 && d.choice === 'false',
    cycle: (d) => d.scene === 'vote' && d.phase === 'cycle' && d.counted === 3 && eqJ(d.cycle, [0, 1, 2]),
    agenda: (d) => d.scene === 'vote' && d.phase === 'agenda' && d.resolved === 6
  };
  for (const [card, ok] of Object.entries(want)) {
    const p = await openStill(T, BOOK, ID, card, lang), d = await p.evaluate(() => window.LA_DEBUG.state);
    check(`still ${card} (${lang}): the final frame of the caption`, ok(d) && !d.playing, JSON.stringify({ t: d.t, k: d.k, fair: d.fair, choice: d.choice, counted: d.counted, resolved: d.resolved }));
    await p.context().close();
  }
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
