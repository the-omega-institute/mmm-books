#!/usr/bin/env node
// Browser regression suite for TAIJI//TRANSVERSAL (books/omega-xuanxue/viz/taiji-transversal/):
//   node books/omega-xuanxue/viz/tests/taiji-transversal.test.mjs        (or node tools/node/viz-test.mjs omega-xuanxue)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.TAIJI_DEBUG and checks every claim against an independent computation written here: states as arrays of
// bits (the page uses integers), J as the complement of every bit, the definitions PropFlip and PropInvariant tested
// literally, transversals by brute force over all subsets, sets of the atom scene as arrays, and the descended map
// read off the graph of the readout.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-xuanxue', ID = 'taiji-transversal';

/* ---------- independent implementation ---------- */
const cube = (n) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, k) => Math.floor(i / 2 ** k) % 2));
const index = (b) => b.reduce((a, v, k) => a + v * 2 ** k, 0);
const J = (b) => b.map((v) => 1 - v);
const maskBy = (n, pred) => cube(n).reduce((m, b) => (pred(b) ? m + 2 ** index(b) : m), 0);
const inMask = (mask, b) => Math.floor(mask / 2 ** index(b)) % 2 === 1;
/** PropFlip J P and PropInvariant J P, read literally from their definitions. */
function kind(n, mask) {
  const V = cube(n), P = (b) => inMask(mask, b);
  const flip = V.every((b) => P(J(b)) === !P(b)), inv = V.every((b) => P(J(b)) === P(b));
  return flip ? 'flip' : inv ? 'inv' : 'none';
}
function transversals(n) { const out = []; for (let m = 0; m < 2 ** (2 ** n); m++) if (kind(n, m) === 'flip') out.push(m); return out; }
function permutations(a) { if (a.length <= 1) return [a]; return a.flatMap((x, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map((r) => [x, ...r])); }
function symmetric(n) {
  const ps = permutations([...Array(n).keys()]);
  return transversals(n).filter((m) => ps.every((p) => cube(n).every((b) => inMask(m, b) === inMask(m, p.map((k) => b[k])))));
}
const orbitCount = (n) => new Set(cube(n).map((b) => Math.min(index(b), index(J(b))))).size;
/** The two readouts of the text, as pairs (y₁, y₂) written as an index y₁ + 2y₂. */
const READ = { 1: (b) => b[0] + 2 * b[1], 2: (b) => (b[0] ^ b[1]) + 2 * (b[1] ^ b[2]) };
/** The descended map from the graph of the readout: for each value y, the set of c(J x) over the x with c(x) = y. */
function descended(r) {
  const c = READ[r], images = [new Set(), new Set(), new Set(), new Set()];
  for (const b of cube(3)) images[c(b)].add(c(J(b)));
  const wellDefined = images.every((s) => s.size === 1), T = images.map((s) => [...s][0]);
  return { wellDefined, T, fixed: [0, 1, 2, 3].filter((y) => T[y] === y), involutive: [0, 1, 2, 3].every((y) => T[T[y]] === y) };
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.TAIJI_DEBUG.state); };
const seek = async (t) => { await D((v) => window.TAIJI_DEBUG.seek(v), t); return state(); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const pause = async () => { await page.locator('#play').evaluate((b) => { if (b.getAttribute('aria-pressed') === 'true') b.click(); }); await settle(page); };

/* ---------- opening view ---------- */
let s = await state();
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
const x1two = maskBy(2, (b) => b[0] === 1);
check('opens on FOUR-IMAGES: the orbit scene of 𝔽₂² with P = x₁, J already applied', s.preset === 'square' && s.scene === 'orbit' && s.n === 2 && s.mask === x1two && s.t === 1 && !s.playing, JSON.stringify(s));
check('P = x₁ on the four images flips: its truth set is an orbit transversal', s.kind === 'flip' && kind(2, x1two) === 'flip' && s.diff === 4);

/* ---------- the orbit scene against brute force ---------- */
for (const n of [1, 2, 3]) {
  await page.click(`#dimChips [data-dim="${n}"]`); s = await state();
  const tr = transversals(n);
  check(`n = ${n}: ${2 ** (n - 1)} orbits and 2^${2 ** (n - 1)} = ${tr.length} transversals, by brute force over all ${2 ** (2 ** n)} subsets`,
    s.orbits.length === orbitCount(n) && s.orbits.length === 2 ** (n - 1) && eq(s.transversals.slice().sort((a, b) => a - b), tr) && tr.length === 2 ** (2 ** (n - 1)), JSON.stringify([s.orbits.length, s.transversals.length]));
  check(`n = ${n}: every orbit pairs a state with its complement`, s.orbits.every(([a, b]) => index(J(cube(n)[a])) === b));
}
const OBS = { x1: (b) => b[0], x2: (b) => b[1], x3: (b) => b[2], x12: (b) => b[0] ^ b[1], x123: (b) => b[0] ^ b[1] ^ b[2], and: (b) => b[0] & b[1] };
const EXPECT = { x1: 'flip', x2: 'flip', x3: 'flip', x12: 'inv', x123: 'flip', and: 'none' };
for (const [id, f] of Object.entries(OBS)) {
  await page.click(`#obsChips [data-obs="${id}"]`); s = await state();
  const m = maskBy(3, (b) => f(b) === 1);
  check(`trigrams, P = ${id}: the page's truth set and verdict (${EXPECT[id]}) match the definitions`, s.mask === m && s.kind === kind(3, m) && s.kind === EXPECT[id], JSON.stringify([s.mask, m, s.kind]));
}
// the parity rules, on all of 𝔽₂³: odd ⊕ odd is even, odd ⊕ even is odd
const flips = Object.values(OBS).filter((f) => kind(3, maskBy(3, (b) => f(b) === 1)) === 'flip');
let rulesOk = true;
for (const f of flips) for (const g of flips) rulesOk &&= kind(3, maskBy(3, (b) => (f(b) ^ g(b)) === 1)) === 'inv' && kind(3, maskBy(3, (b) => f(b) === g(b))) === 'inv';
check('independent: the XOR and the “if and only if” of any two flipping verdicts are invariant', rulesOk);
check('independent: x₁ ⊕ (x₁ ⊕ x₂) = x₂ flips (odd ⊕ even is odd)', kind(3, maskBy(3, (b) => (b[0] ^ (b[0] ^ b[1])) === 1)) === 'flip');
const sym = symmetric(3);
await pick('sons'); await pause(); s = await seek(1);
check('PARITY: Qián and the three sons are the odd-weight set, a transversal unchanged by every permutation of the lines',
  s.mask === maskBy(3, (b) => (b[0] + b[1] + b[2]) % 2 === 1) && s.kind === 'flip' && sym.includes(s.mask) && eq(s.symmetric.slice().sort((a, b) => a - b), sym.slice().sort((a, b) => a - b)), JSON.stringify(s.symmetric));
const byWeight = (ws) => maskBy(3, (b) => ws.includes(b[0] + b[1] + b[2]));
check('there are 4 such symmetric transversals: weights {1, 3}, {2, 3}, {0, 1}, {0, 2}', sym.length === 4 && [[1, 3], [2, 3], [0, 1], [0, 2]].every((w) => sym.includes(byWeight(w))));
check('the readout says “yes” and counts 4', /是/.test(await page.textContent('#roD')) && /4/.test(await page.textContent('#roD')));
// clicking a vertex toggles it in S
const qian = index([1, 1, 1]);
let pt = await D((x) => window.TAIJI_DEBUG.point.vertex(x), qian);
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the vertex of Qián takes it out of S: now neither flip nor invariant, and the card is left', s.mask === byWeight([1]) && s.kind === 'none' && kind(3, s.mask) === 'none' && s.preset === null, JSON.stringify([s.mask, s.kind]));
pt = await D((x) => window.TAIJI_DEBUG.point.vertex(x), index([0, 0, 0]));
await page.mouse.click(pt.x, pt.y); s = await state();
check('… and putting Kūn in instead gives the transversal of weights {0, 1}', s.mask === byWeight([0, 1]) && s.kind === 'flip');

/* ---------- the cards of the orbit scene ---------- */
await pick('xor'); await pause(); s = await seek(1);
check('XOR: x₁ and x₂ flip, x₁ ⊕ x₂ is invariant on the four images', s.n === 2 && s.mask === maskBy(2, (b) => (b[0] ^ b[1]) === 1) && s.kind === 'inv' && s.same === 4
  && kind(2, maskBy(2, (b) => b[0] === 1)) === 'flip' && kind(2, maskBy(2, (b) => b[1] === 1)) === 'flip');
await pick('cube'); await pause(); s = await seek(1);
check('TRIGRAMS: x₁ picks Zhèn, Duì, Lí, Qián, one end of each of the 4 orbits', s.n === 3 && s.mask === maskBy(3, (b) => b[0] === 1) && s.kind === 'flip' && s.orbits.length === 4
  && ['100', '110', '101', '111'].every((w) => inMask(s.mask, [...w].map(Number))));

/* ---------- the atom scene ---------- */
await pick('two'); s = await state();
check('TWO: Ω = {0, 1}, base 0, Ω ∖ {0} = {1}', s.scene === 'atom' && s.k === 2 && s.base === 0 && eq(s.omega, [0, 1]) && eq(s.comp, [1]) && !s.playing, JSON.stringify(s));
const atom = (k, t) => {
  const omega = [...Array(k).keys()], comp = omega.filter((j) => j !== t), old = [0, 1].filter((j) => j !== t), fresh = omega.filter((j) => j > 1);
  const union = [...new Set([...old, ...fresh])].sort((a, b) => a - b);
  return { comp, union, holds: eq(union, comp) };
};
for (let t = 0; t <= 3; t++) {
  s = await seek(t); const k = 2 + t, a = atom(k, Math.min(s.base, k - 1));
  check(`rail ${t}: |Ω| = ${k}, Ω ∖ {0} has ${k - 1} point${k > 2 ? 's' : ''}, and the expansion formula holds`, s.k === k && eq(s.comp, a.comp) && eq(s.union, a.union) && s.holds === a.holds && a.holds);
}
s = await seek(1);
pt = await D(() => window.TAIJI_DEBUG.point.atom(2));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking point 2 makes it the base: {2} ⊄ Ω_old, and the expansion formula no longer gives Ω ∖ {2}', s.base === 2 && !s.hyp && !s.holds && !atom(3, 2).holds && eq(s.comp, [0, 1]), JSON.stringify(s));
await page.click('#baseChips [data-base="1"]'); s = await state();
check('the base chips choose t = 1', s.base === 1 && eq(s.comp, [0, 2]) && s.holds);
check('a chip beyond the universe is disabled', await page.locator('#baseChips [data-base="4"]').isDisabled());
check('THREE plays the universe outward', await playsAfter(page, () => pick('three'), () => { const d = window.TAIJI_DEBUG.state; return d.scene === 'atom' ? d : null; }));
await pause();

/* ---------- the descent scene ---------- */
for (const [card, r] of [['keep', 1], ['blur', 2]]) {
  await pick(card); await pause(); s = await seek(1);
  const d = descended(r);
  check(`${card.toUpperCase()}: c${r} is surjective and the descended map is well defined, involutive, with ${d.fixed.length} fixed points`,
    d.wellDefined && s.surjective && eq(s.T, d.T) && eq(s.fixed, d.fixed) && s.involutive && d.involutive && s.commute === 8, JSON.stringify([s.T, d.T, s.fixed]));
}
check('c₁ tells every pair apart (no fixed point), c₂ none (four fixed points)', descended(1).fixed.length === 0 && descended(2).fixed.length === 4 && eq(descended(1).T, [3, 2, 1, 0]) && eq(descended(2).T, [0, 1, 2, 3]));
pt = await D((x) => window.TAIJI_DEBUG.point.trigram(x), index([0, 1, 0]));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking a trigram selects it', s.pick === index([0, 1, 0]));
await page.click('#readChips [data-read="1"]'); s = await state();
check('the readout chips switch to c₁ and leave the card', s.read === 1 && s.fixed.length === 0 && s.preset === null);

/* ---------- scenes, keys, rail ---------- */
await page.click('#sceneChips [data-scene="atom"]'); s = await state();
check('the scene chips switch to the atom scene with its own rail (0 … 3)', s.scene === 'atom' && s.max === 3);
await page.keyboard.press('3'); s = await state();
check('key 3 opens the descent scene', s.scene === 'descent' && s.max === 1);
await page.keyboard.press('2'); s = await state();
check('key 2 opens the orbit scene', s.scene === 'orbit');
await seek(0); await page.keyboard.press('ArrowRight'); s = await state();
check('→ applies J in one step', s.t === 1);
await page.click('#rew'); s = await state();
check('⏮ returns to the start', s.t === 0 && !s.playing);
await page.locator('#stage').focus();
await page.keyboard.press(' ');
check('Space plays J', await until(page, () => { const d = window.TAIJI_DEBUG.state; return d.t > 0; }));
await pause();

/* ---------- the stills of the cited cards ---------- */
const STILLS = {
  two: (x) => x.scene === 'atom' && x.k === 2 && eq(x.comp, [1]),
  three: (x) => x.scene === 'atom' && x.k === 3 && eq(x.comp, [1, 2]) && x.holds,
  square: (x) => x.scene === 'orbit' && x.n === 2 && x.t === 1 && x.kind === 'flip',
  xor: (x) => x.scene === 'orbit' && x.n === 2 && x.t === 1 && x.kind === 'inv',
  cube: (x) => x.scene === 'orbit' && x.n === 3 && x.t === 1 && x.kind === 'flip' && x.orbits.length === 4,
  sons: (x) => x.scene === 'orbit' && x.n === 3 && x.t === 1 && x.kind === 'flip' && x.mask === byWeight([1, 3]),
  blur: (x) => x.scene === 'descent' && x.t === 1 && x.fixed.length === 4
};
for (const [card, ok] of Object.entries(STILLS)) for (const lang of ['zh', 'en']) {
  const p = await openStill(T, BOOK, ID, card, lang);
  const x = await p.evaluate(() => window.TAIJI_DEBUG.state);
  check(`still of ${card} (${lang}) shows the frame its caption describes`, ok(x) && !x.playing, JSON.stringify(x).slice(0, 200));
  await p.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
