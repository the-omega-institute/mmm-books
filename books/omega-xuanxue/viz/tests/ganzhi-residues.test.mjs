#!/usr/bin/env node
// Browser regression suite for GANZHI//RESIDUE (books/omega-xuanxue/viz/ganzhi-residues/):
//   node books/omega-xuanxue/viz/tests/ganzhi-residues.test.mjs        (or node tools/node/viz-test.mjs omega-xuanxue)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.GZ_DEBUG and checks every claim against an independent computation written here: the orbit as
// (t mod 10, t mod 12) (the page iterates the step), the period as lcm by the Euclidean algorithm, the void branches
// as the complement of a set of residues, the candidates by the Chinese remainder theorem in BigInt-free modular
// arithmetic over every subset, and the minimum distance by comparing code words as strings.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-xuanxue', ID = 'ganzhi-residues';

/* ---------- independent implementation ---------- */
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => (a / gcd(a, b)) * b;
const K = 60;
const orbit = (b0) => Array.from({ length: lcm(10, 12) }, (_, t) => [t % 10, (t + b0) % 12]);
const voidOf = (u) => { const seen = new Set(); for (let t = 10 * u; t < 10 * u + 10; t++) seen.add(t % 12); return [...Array(12).keys()].filter((b) => !seen.has(b)); };
const code = (ms, x) => ms.map((m) => x % m);
/** Days below K whose residues on the kept indices equal those of t. */
const agree = (ms, keptIdx, t) => [...Array(K).keys()].filter((x) => keptIdx.every((i) => x % ms[i] === t % ms[i]));
function minDistance(ms) {
  const words = [...Array(K).keys()].map((x) => code(ms, x));
  let d = Infinity; for (let x = 0; x < K; x++) for (let y = x + 1; y < K; y++) d = Math.min(d, words[x].filter((r, i) => r !== words[y][i]).length);
  return d;
}
const subsets = (n) => Array.from({ length: 2 ** n }, (_, m) => [...Array(n).keys()].filter((i) => (m >> i) & 1));
const prod = (a) => a.reduce((p, x) => p * x, 1);
const blindCount = (ms) => Math.max(...subsets(ms.length).filter((S) => prod(S.map((i) => ms[i])) < K).map((S) => S.length));
/** Is the readout of the kept indices injective on Fin K? (pairwise comparison, no products) */
const injective = (ms, keptIdx) => { const seen = new Set(); for (let x = 0; x < K; x++) { const w = keptIdx.map((i) => x % ms[i]).join(','); if (seen.has(w)) return false; seen.add(w); } return true; };

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page);
const st = async () => { await settle(page); return page.evaluate(() => window.GZ_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page); };

/* ---------- the orbit ---------- */
let s = await st();
check('opens on SIXTY in the orbit scene', s.preset === 'orbit' && s.scene === 'orbit', JSON.stringify({ preset: s.preset, scene: s.scene }));
const o0 = await page.evaluate(() => window.GZ_DEBUG.orbit(0)), o1 = await page.evaluate(() => window.GZ_DEBUG.orbit(1));
check('the orbit from Jiǎ Zǐ is (t mod 10, t mod 12) for t < 60', JSON.stringify(o0) === JSON.stringify(orbit(0)), `${o0.length} states`);
check('the orbit from Jiǎ Chǒu is (t mod 10, t + 1 mod 12)', JSON.stringify(o1) === JSON.stringify(orbit(1)), `${o1.length} states`);
check('minimal period by iteration = lcm(10, 12) = 60, for both orbits', s.period[0] === lcm(10, 12) && s.period[1] === lcm(10, 12), JSON.stringify(s.period));
check('skew-product formula p · q / gcd(q, S) with p = 10, q = 12, S = 10 gives 60', s.birkhoff === (10 % 12) && s.formula === 10 * (12 / gcd(12, 10 % 12)) && s.formula === s.period[0], JSON.stringify({ S: s.birkhoff, f: s.formula }));
check('orders of one stem step and one branch step are 10 and 12', s.orders.stem === 10 && s.orders.branch === 12, JSON.stringify(s.orders));
check('the first orbit has a − b even, the second a − b odd, and they share no cell',
  o0.every(([a, b]) => (a - b) % 2 === 0) && o1.every(([a, b]) => Math.abs(a - b) % 2 === 1) && s.shared === 0
  && new Set([...o0, ...o1].map(String)).size === 120, `shared ${s.shared}`);
check('the SIXTY still frame (full page) is step 60 at rest, back at Jiǎ Zǐ', s.k === 60 && !s.playing && /甲子/.test(s.hud), JSON.stringify({ k: s.k, hud: s.hud }));
check('Space plays the orbit', await playsAfter(page, () => page.keyboard.press('Space')));
await page.keyboard.press('Space').catch(() => {});
await page.evaluate(() => window.GZ_DEBUG.seek(7)); s = await st();
check('step 7 is Xīn Wèi (7, 7)', s.k === 7 && /辛未/.test(s.hud), s.hud);

/* clicking cells: an orbit cell jumps to its step, a mixed-parity cell switches on the second orbit */
let xy = await page.evaluate(() => window.GZ_DEBUG.cell(4, 4));
await page.mouse.click(xy.x, xy.y); s = await st();
check('clicking Wù Chén (4, 4) jumps to step 4', s.k === 4 && s.preset === null, JSON.stringify({ k: s.k, preset: s.preset }));
xy = await page.evaluate(() => window.GZ_DEBUG.cell(0, 1));
await page.mouse.click(xy.x, xy.y); s = await st();
check('clicking Jiǎ Chǒu (0, 1) switches on the orbit from Jiǎ Chǒu at its start', s.second && s.k === 0, JSON.stringify({ second: s.second, k: s.k }));
xy = await page.evaluate(() => window.GZ_DEBUG.cell(3, 0));
await page.mouse.click(xy.x, xy.y); s = await st();
const want30 = orbit(1).findIndex(([a, b]) => a === 3 && b === 0);
check('clicking Dīng Zǐ (3, 0) jumps to its step on the second orbit', s.k === want30, `${s.k} vs ${want30}`);

check('TWO-ORBITS plays both orbits from the start', await playsAfter(page, () => pick('cosets')));
await page.evaluate(() => window.GZ_DEBUG.seek(60)); s = await st();
check('TWO-ORBITS at its end: both orbits drawn, both back at their start', s.second && s.k === 60 && s.preset === 'cosets', JSON.stringify({ second: s.second, k: s.k }));

/* ---------- the void branches ---------- */
check('XUN-VOID plays the decades', await playsAfter(page, () => pick('xun')));
await page.evaluate(() => window.GZ_DEBUG.seek(60)); s = await st();
check('XUN-VOID at its end: the void scene in the sixth decade', s.scene === 'xun' && s.k === 60 && s.xun === 5, JSON.stringify({ scene: s.scene, k: s.k, xun: s.xun }));
check('the void branches of the six decades are {10, 11}, {8, 9}, …, {0, 1}', JSON.stringify(s.voids) === JSON.stringify([0, 1, 2, 3, 4, 5].map(voidOf)), JSON.stringify(s.voids));
check('the decade heads are Jiǎ with branches 0, 10, 8, 6, 4, 2', JSON.stringify(s.heads) === JSON.stringify([0, 1, 2, 3, 4, 5].map((u) => [0, (10 * u) % 12])), JSON.stringify(s.heads));
check('each branch is void in exactly one decade', s.voidBy.every((v, b) => v.length === 1 && voidOf(v[0]).includes(b)), JSON.stringify(s.voidBy));
await page.evaluate(() => window.GZ_DEBUG.seek(13)); s = await st();
check('t = 13 is in the second decade, void Shēn Yǒu', s.xun === 1 && /申酉/.test(s.hud), s.hud);

/* ---------- residues ---------- */
for (const [id, ms, erased, t] of [['sieve', [3, 4, 5], [], 4], ['lose', [3, 4, 5], [0], 0], ['seven', [3, 4, 5, 7], [2], 51]]) {
  await pick(id); s = await st();
  const keptIdx = ms.map((_, i) => i).filter((i) => !erased.includes(i)), want = agree(ms, keptIdx, t);
  check(`${id}: code (${ms}), erased ${JSON.stringify(erased)}, true day ${t}`, s.scene === 'residue' && JSON.stringify(s.moduli) === JSON.stringify(ms) && JSON.stringify(s.erased) === JSON.stringify(erased) && s.k === t, JSON.stringify({ m: s.moduli, e: s.erased, k: s.k }));
  check(`${id}: the sieved candidates are ${JSON.stringify(want)}`, JSON.stringify(s.candidates) === JSON.stringify(want), JSON.stringify(s.candidates));
  check(`${id}: the Chinese remainder formula gives the same candidates`, JSON.stringify(s.crt.list) === JSON.stringify(want) && s.crt.P === prod(keptIdx.map((i) => ms[i])), JSON.stringify(s.crt));
  check(`${id}: the code word is (${code(ms, t)})`, JSON.stringify(s.word) === JSON.stringify(code(ms, t)));
  const P = prod(keptIdx.map((i) => ms[i]));
  check(`${id}: unique exactly when the kept product ${P} ≥ 60, and candidates are P apart`, (want.length === 1) === (P >= K) && want.every((x, j) => j === 0 || x - want[j - 1] === P));
}
await pick('sieve'); s = await st();
check('SUNZI: CRT weights 40, 45, 36 and 40 · 1 + 45 · 0 + 36 · 4 ≡ 4', JSON.stringify(s.crt.weights) === '[40,45,36]' && s.crt.x === 4, JSON.stringify(s.crt));

for (const [c, ms] of [['345', [3, 4, 5]], ['3457', [3, 4, 5, 7]]]) {
  await page.click(`#codeChips [data-code="${c}"]`); s = await st();
  const d = minDistance(ms), b = blindCount(ms), n = ms.length;
  check(`code (${ms}): minimum distance ${d} = n − blind = ${n} − ${b} (exhaustive)`, s.d === d && s.blind === b && d === n - b, JSON.stringify({ d: s.d, blind: s.blind }));
  // the erasure criterion: every kept set of size n − s injective  ⇔  K ≤ prefix product of the n − s smallest
  const sorted = [...ms].sort((x, y) => x - y);
  let ok = true;
  for (let e = 0; e <= n; e++) {
    const sets = subsets(n).filter((S) => S.length === n - e), all = sets.every((S) => injective(ms, S)), pre = prod(sorted.slice(0, n - e));
    if (all !== (K <= pre)) ok = false;
    if (s.worst[e] !== Math.min(...sets.map((S) => prod(S.map((i) => ms[i])))) || s.prefix[e] !== pre || s.worst[e] !== pre) ok = false;
  }
  check(`code (${ms}): any s erasures recoverable ⇔ 60 ≤ product of the n − s smallest, and that prefix is the smallest kept product`, ok, JSON.stringify({ worst: s.worst, prefix: s.prefix }));
  check(`code (${ms}): tolerates ${n - b - 1} arbitrary erasure(s)`, s.tolerate === d - 1, `${s.tolerate}`);
}

/* erase and restore a channel by hand */
await pick('sieve');
await page.click('#chanChips [data-ch="2"]'); s = await st();
check('erasing mod 5 at Wù Chén leaves t ≡ 4 (mod 12): 4, 16, 28, 40, 52', JSON.stringify(s.candidates) === JSON.stringify(agree([3, 4, 5], [0, 1], 4)) && s.preset === null, JSON.stringify(s.candidates));
await page.click('#chanChips [data-ch="2"]'); s = await st();
check('restoring mod 5 makes it unique again', JSON.stringify(s.candidates) === '[4]');
xy = await page.evaluate(() => window.GZ_DEBUG.cell(5, 11));
await page.mouse.click(xy.x, xy.y); s = await st();
check('clicking Jǐ Hài (5, 11) makes it the true day t = 35', s.k === 35 && JSON.stringify(s.candidates) === '[35]', JSON.stringify({ k: s.k, c: s.candidates }));
check('Space plays the days in the residue scene', await playsAfter(page, () => page.keyboard.press('Space')));
await page.keyboard.press('Space').catch(() => {});

/* ---------- English ---------- */
const en = await T.open(BOOK, ID, '?lang=en&preset=seven'); await en.evaluate(() => document.fonts && document.fonts.ready); await settle(en);
const hudEn = await en.textContent('#hudBig');
check('English HUD of SEVEN-SAVES: the word with the erased channel and one candidate', /\(0, 3, \?, 2\)/.test(hudEn) && /1 candidate/.test(hudEn), hudEn);
await en.context().close();

/* ---------- the stills the chapters cite ---------- */
for (const lang of ['zh', 'en']) {
  for (const [card, test] of [
    ['orbit', (x) => x.scene === 'orbit' && x.k === 60 && !x.second],
    ['cosets', (x) => x.scene === 'orbit' && x.k === 60 && x.second],
    ['xun', (x) => x.scene === 'xun' && x.k === 60],
    ['sieve', (x) => JSON.stringify(x.candidates) === '[4]'],
    ['lose', (x) => JSON.stringify(x.candidates) === '[0,20,40]'],
    ['seven', (x) => JSON.stringify(x.candidates) === '[51]']
  ]) {
    const p = await openStill(T, BOOK, ID, card, lang), x = await p.evaluate(() => window.GZ_DEBUG.state);
    check(`still ${card} (${lang}): the cited frame, at rest`, test(x) && !x.playing, JSON.stringify({ scene: x.scene, k: x.k, c: x.candidates }));
    await p.context().close();
  }
}

check('no page error, console error or failed request', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
