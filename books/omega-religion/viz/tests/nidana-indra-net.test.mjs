#!/usr/bin/env node
// Browser regression suite for omega-religion/viz/nidana-indra-net (Playwright + Chromium):
//   node books/omega-religion/viz/tests/nidana-indra-net.test.mjs        (or node tools/node/viz-test.mjs omega-religion)
// First the quality gates of every stage-first page, then every claim of the page against an independent computation
// written here: reachability by Floyd–Warshall on the edge list of chapter 1.1, up-sets closed under single edges,
// "becoming arises" as "the active set contains S₁ or S₂" (the definition in the worked example of 1.1), and brute-force
// assignments for the five nets of jewels of chapter 1 and 1.2. The page is read through window.NI_DEBUG.
import { session, stageFirstChecks, settle, until, cjkLeftovers, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-religion', ID = 'nidana-indra-net';

/* ---------- independent model ---------- */
const N = 13, BY = 12;                                  // 0 … 11 are v₁ … v₁₂, 12 is v₈′ (aversive habit)
const edges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [10, 11], [6, BY], [BY, 8]];
const R = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => i === j));
for (const [a, b] of edges) R[a][b] = true;
for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (R[i][k] && R[k][j]) R[i][j] = true;
const upOf = (x) => [...Array(N).keys()].filter((y) => R[x][y]);
const downOf = (x) => [...Array(N).keys()].filter((y) => R[y][x]);
// up-sets: subsets closed under every single edge (a different test from the page, which uses the whole relation)
const upsets = [];
for (let m = 0; m < 1 << N; m++) if (edges.every(([a, b]) => !(m >> a & 1) || (m >> b & 1))) upsets.push(m);
const toSet = (m) => [...Array(N).keys()].filter((i) => m >> i & 1);
const same = (a, b) => JSON.stringify([...a].sort((x, y) => x - y)) === JSON.stringify([...b].sort((x, y) => x - y));
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// cuts: the five sources and the definition of the worked example
const SRC = [5, 6, 7, BY, 8], S1 = [5, 6, 7, 8], S2 = [5, 6, BY, 8];
const arises = (active) => S1.every((v) => active.includes(v)) || S2.every((v) => active.includes(v));
const subsets = (list) => list.reduce((acc, v) => acc.concat(acc.map((s) => [...s, v])), [[]]);
// nets: pearls valued 0 / 1, scopes with their rows, as in the text
const NETS = {
  triangle: { n: 3, scopes: [[[0, 1], ['00', '11']], [[1, 2], ['00', '11']], [[0, 2], ['01', '10']]] },
  square: { n: 4, scopes: [[[0, 1], ['00', '11']], [[1, 2], ['00', '11']], [[2, 3], ['00', '11']], [[3, 0], ['01', '10']]] },
  clique: { n: 3, scopes: [[[0, 1], ['01', '10']], [[1, 2], ['01', '10']], [[0, 2], ['01', '10']]] },
  nori: { n: 2, scopes: [[[0], ['0']], [[1], ['0']], [[0], ['1']]], tree: [[0, 1], [1, 2]] },
  ritree: { n: 4, scopes: [[[0, 1, 2], ['111']], [[0, 2, 3], ['110']]], tree: [[0, 1]] }
};
const bitsOf = (n, g) => Array.from({ length: n }, (_, i) => (g >> (n - 1 - i)) & 1);
const satisfied = (net, g) => net.scopes.map(([vars, rows]) => rows.includes(vars.map((v) => bitsOf(net.n, g)[v]).join('')));
const globals = (net) => [...Array(1 << net.n).keys()].filter((g) => satisfied(net, g).every(Boolean));
const projEqual = (net, a, b) => {
  const [va, ra] = net.scopes[a], [vb, rb] = net.scopes[b], I = va.filter((v) => vb.includes(v));
  const pr = (vars, rows) => [...new Set(rows.map((r) => I.map((v) => r[vars.indexOf(v)]).join('')))].sort().join();
  return pr(va, ra) === pr(vb, rb);
};

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.NI_DEBUG.state); };
const info = await D(() => window.NI_DEBUG.info());
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page); };

/* ---------- opening view ---------- */
let st = await state();
check('opens on the card CONE: craving v₈ with its whole cone, not playing', st.preset === 'cone' && st.scene === 'dag' && st.x === 7 && st.t === st.max && !st.playing, JSON.stringify(st));
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);

/* ---------- cones: reachability, open sets, closure ---------- */
check('the graph is the twelve links plus the bypass v₇ → v₈′ → v₉', same(info.edges.map((e) => e.join('-')), edges.map((e) => e.join('-'))) && info.nodes === N);
check(`the page finds every open set: ${upsets.length} up-sets`, info.open === upsets.length, `${info.open} vs ${upsets.length}`);
let coneOK = true, coneBad = '';
for (let x = 0; x < N; x++) {
  const t = info.topo[x], up = upOf(x), down = downOf(x);
  const containing = upsets.filter((m) => m >> x & 1), meet = toSet(containing.reduce((a, m) => a & m, (1 << N) - 1));
  const closure = toSet(((1 << N) - 1) & ~upsets.filter((m) => !(m >> x & 1)).reduce((a, m) => a | m, 0));
  if (!(same(t.up, up) && same(t.down, down) && same(t.meet, up) && same(t.closure, down) && t.count === containing.length && same(meet, up) && same(closure, down))) { coneOK = false; coneBad = `x = ${x}: ${JSON.stringify(t)}`; }
}
check('for every node x: upset, downset, the open sets containing x, their intersection (= upset) and the closure of {x} (= downset)', coneOK, coneBad);
const anti = [...Array(N).keys()].every((a) => [...Array(N).keys()].every((b) => a === b || !(R[a][b] && R[b][a])));
check('reachability is a partial order (reflexive, transitive, antisymmetric) on the page and here', info.order.refl && info.order.trans && info.order.anti && anti);
check('craving v₈: upset {v₈ … v₁₂}, downset {v₁ … v₈} as in the worked example of 1.1', same(info.topo[7].up, [7, 8, 9, 10, 11]) && same(info.topo[7].down, [0, 1, 2, 3, 4, 5, 6, 7]));
await D((b) => window.NI_DEBUG.pick(b), BY); st = await state();
check('picking v₈′ (aversive habit): its cone skips craving, its closure skips craving too', same(st.up, [BY, 8, 9, 10, 11]) && same(st.down, [0, 1, 2, 3, 4, 5, 6, BY]) && st.meetIsUp && st.closureIsDown, JSON.stringify(st));
await D(() => window.NI_DEBUG.pick(7));
let at = await D(() => window.NI_DEBUG.node(2));
await page.mouse.click(at.x, at.y); st = await state();
check('clicking a node on the stage picks it and leaves the card', st.x === 2 && st.preset === null && st.scene === 'dag', JSON.stringify([st.x, st.preset]));
await D(() => { const el = document.getElementById('xNode'); el.value = '8'; el.dispatchEvent(new Event('input', { bubbles: true })); }); st = await state();
check('the slider of the deck runs v₁ … v₈, v₈′, v₉ …: position 8 is v₈′', st.x === BY, String(st.x));
await D(() => window.NI_DEBUG.pick(7)); await D(() => window.NI_DEBUG.seek(2)); st = await state();
check('the rail unfolds the cone layer by layer (layer 2 of 7)', st.layer === 2 && st.max === 7);
check('the layer count is the longest distance: 7 backward from craving to ignorance', Math.max(...downOf(7).map((y) => { let d = 0, u = y; while (u !== 7) { u = edges.find(([a, b]) => a === u && R[b][7])[1]; d++; } return d; })) === 7);

/* ---------- cuts ---------- */
check('minimal supports found by the page: S₁ = {contact, feeling, craving, clinging}, S₂ = {contact, feeling, aversion, clinging}',
  info.minimal.length === 2 && same(info.minimal[0], S1) && same(info.minimal[1], S2) && eq(info.deletionMinimal, info.minimal), JSON.stringify(info.minimal));
const mySupports = subsets(SRC).filter((A) => arises(A) && A.every((v) => !arises(A.filter((u) => u !== v))));
check('deletion-minimal supports computed here are the same two', mySupports.length === 2 && mySupports.some((A) => same(A, S1)) && mySupports.some((A) => same(A, S2)));
let cutOK = info.sets.length === 32, cutBad = '';
for (const s of info.sets) {
  const active = SRC.filter((v) => !s.removed.includes(v)), cut = !arises(active), hits = [S1, S2].every((Sx) => Sx.some((v) => s.removed.includes(v)));
  if (s.cut !== cut || s.hits !== hits || cut !== hits) { cutOK = false; cutBad = JSON.stringify(s); }
}
check('all 32 removal sets: "cut" and "hits every minimal support" as computed here, and equal to each other', cutOK, cutBad);
const least = Math.min(...subsets(SRC).filter((Rm) => !arises(SRC.filter((v) => !Rm.includes(v)))).map((Rm) => Rm.length));
check('least cut = least hitting set = 1', info.resilience === 1 && info.minHit === 1 && least === 1 && info.agree === 32);
check('the rail orders the removal sets by size', info.sets.every((s, k) => !k || info.sets[k - 1].removed.length <= s.removed.length) && info.sets[0].removed.length === 0 && info.sets[31].removed.length === 5);
await pick('craving'); st = await state();
check('CUT-CRAVING: R = {v₈}, becoming still arises, R misses S₂', st.scene === 'cut' && eq(st.removed, [7]) && st.arises && !st.hitsAll && /仍生起/.test(await page.textContent('#hudSub')), JSON.stringify(st));
await pick('cut'); st = await state();
check('CUT-FEELING: R = {v₇}, becoming ceases, R hits both supports', eq(st.removed, [6]) && !st.arises && st.hitsAll && /止息/.test(await page.textContent('#hudSub')), JSON.stringify(st));
at = await D(() => window.NI_DEBUG.node(9));
await page.mouse.click(at.x, at.y); st = await state();
check('clicking a node that is not a condition (becoming) changes nothing', eq(st.removed, [6]) && st.preset === 'cut', JSON.stringify(st));
at = await D(() => window.NI_DEBUG.node(6));
await page.mouse.click(at.x, at.y); st = await state();
check('clicking the removed feeling node puts it back: R = ∅, becoming arises', st.removed.length === 0 && st.arises && st.preset === null, JSON.stringify(st));
await page.click('#srcChips [data-src="7"]'); await page.click('#srcChips [data-src="12"]'); st = await state();
check('the chips of the deck build R = {craving, aversion}: a cut', same(st.removed, [7, BY]) && !st.arises && st.hitsAll && (await D(() => document.querySelector('#srcChips [data-src="12"]').getAttribute('aria-pressed'))) === 'true', JSON.stringify(st));

/* ---------- the nets ---------- */
let netOK = true, netBad = '';
for (const [id, net] of Object.entries(NETS)) {
  const pg = info.models[id], mine = globals(net), E = net.scopes.length;
  const pairs = []; for (let a = 0; a < E; a++) for (let b = a + 1; b < E; b++) pairs.push({ a, b, equal: projEqual(net, a, b) });
  const best = Math.max(...[...Array(1 << net.n).keys()].map((g) => satisfied(net, g).filter(Boolean).length));
  if (!(eq(pg.globals, mine) && pg.best === best && pairs.every((p, k) => pg.pairs[k].equal === p.equal))) { netOK = false; netBad = `${id}: ${JSON.stringify(pg)}`; }
}
check('five nets: global states, the best assignment and the pairwise projections, against brute force here', netOK, netBad);
check('triangle, four-cycle, clique: every pair of jewels agrees, and there is no global state', ['triangle', 'square', 'clique'].every((id) => info.models[id].pairs.every((p) => p.equal) && info.models[id].globals.length === 0));
check('tree without running intersection: both tree edges agree, n₀ and n₂ do not, and there is no global state', eq(info.models.nori.pairs.map((p) => [p.equal, p.tree]), [[true, true], [false, false], [true, true]]) && info.models.nori.globals.length === 0);
check('running-intersection tree: the decoded state (1, 1, 1, 0) is the only global state', eq(info.models.ritree.decoded, [1, 1, 1, 0]) && eq(info.models.ritree.globals, [14]) && eq(globals(NETS.ritree), [14]));
check('parity of the triangle and the four-cycle is ω = 1', info.models.triangle.parity === 1 && info.models.square.parity === 1);
for (const [card, model, g] of [['triangle', 'triangle', null], ['square', 'square', null], ['clique', 'clique', null], ['nori', 'nori', 0], ['ritree', 'ritree', 14]]) {
  await pick(card); st = await state();
  check(`card ${card} opens the net ${model}${g == null ? '' : ` at g = ${g}`}`, st.scene === 'net' && st.model === model && (g == null || st.g === g), JSON.stringify([st.model, st.g]));
}
st = await state();
check('RI-TREE: g = (1, 1, 1, 0) satisfies both jewels', eq(st.values, [1, 1, 1, 0]) && st.satisfied.every(Boolean));
at = await D(() => window.NI_DEBUG.pearl(3));
await page.mouse.click(at.x, at.y); st = await state();
check('clicking pearl v₃ flips it: g = (1, 1, 1, 1), n₂ violated', eq(st.values, [1, 1, 1, 1]) && eq(st.satisfied, [true, false]) && st.preset === null, JSON.stringify(st));
await page.click('#modelChips [data-model="square"]'); st = await state();
check('the model chips switch the net', st.model === 'square' && st.globals.length === 0);
let worst = 0;
for (let g = 0; g < 16; g++) { await D((v) => window.NI_DEBUG.seek(v), g); const s = await D(() => window.NI_DEBUG.state); if (!eq(s.satisfied, satisfied(NETS.square, g))) worst++; }
check('four-cycle: the rail runs through all 16 assignments, each with the jewels it satisfies', worst === 0, `${worst} wrong`);

/* ---------- playback, keys ---------- */
check('card CONE plays its cone from layer 0 when clicked', await playsAfter(page, () => page.click('[data-preset="cone"]')));
check('card SQUARE plays through the assignments when clicked', await playsAfter(page, () => page.click('[data-preset="square"]')));
await D(() => window.NI_DEBUG.seek(0));
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('2'); st = await state();
check('key 2 opens the cuts', st.scene === 'cut');
await page.keyboard.press('3'); await page.keyboard.press('1'); st = await state();
check('keys 3 and 1 open the net and then the cones', st.scene === 'dag');
await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight'); st = await state();
check('Home then → steps the cone to layer 1', st.layer === 1, String(st.layer));
await page.keyboard.press(' ');
check('Space plays the cone', await until(page, () => { const d = window.NI_DEBUG.state; return d.playing || d.layer > 1; }));

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page);
check('English title', (await D(() => document.title)).startsWith('NIDANA//INDRA · Dependent origination'));
for (const sc of ['dag', 'cut', 'net']) {
  await page.click(`#sceneChips [data-scene="${sc}"]`); await settle(page);
  const left = await cjkLeftovers(page);
  check(`English: no Chinese left in the scene ${sc}`, left.length === 0, left.slice(0, 4).join(' | '));
}
await D(() => localStorage.removeItem('tr-lang'));

/* ---------- the stills of the cited cards ---------- */
const STILLS = {
  cone: (s) => s.scene === 'dag' && s.x === 7 && s.layer === 7 && same(s.up, [7, 8, 9, 10, 11]),
  craving: (s) => s.scene === 'cut' && eq(s.removed, [7]) && s.arises,
  cut: (s) => s.scene === 'cut' && eq(s.removed, [6]) && !s.arises,
  triangle: (s) => s.model === 'triangle' && s.g === 7 && s.globals.length === 0,
  square: (s) => s.model === 'square' && s.g === 15 && eq(s.satisfied, [true, true, true, false]),
  clique: (s) => s.model === 'clique' && s.g === 5 && s.satisfied.filter(Boolean).length === 2,
  nori: (s) => s.model === 'nori' && s.g === 0 && eq(s.satisfied, [true, true, false]),
  ritree: (s) => s.model === 'ritree' && eq(s.values, [1, 1, 1, 0]) && s.satisfied.every(Boolean)
};
for (const lang of ['zh', 'en']) for (const [card, ok] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const s = await still.evaluate(() => window.NI_DEBUG.state);
  check(`still ${card} (${lang}) shows the frame its caption describes`, ok(s) && !s.playing, JSON.stringify(s).slice(0, 300));
  await still.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
