#!/usr/bin/env node
// Browser regression suite for WUXING//CYCLE (books/omega-xuanxue/viz/wuxing-cycle/):
//   node books/omega-xuanxue/viz/tests/wuxing-cycle.test.mjs        (or node tools/node/viz-test.mjs omega-xuanxue)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.WUXING_DEBUG and checks every claim against an independent computation written here: maps on Z₅ as arrays
// composed and inverted by search, stripFactorCost / stripFactorsCost / stripTwos transcribed line by line from their
// Lean definitions (powers in Z₆₀ as repeated addition), and orders in Z_a × Z_b found by walking multiples until the
// walk returns to (0, 0).
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-xuanxue', ID = 'wuxing-cycle';
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- independent implementation ---------- */
// Z₅ as permutations written out as arrays: p[x] is the image of x
const FIVE = [0, 1, 2, 3, 4];
const shiftArr = (u) => FIVE.map((x) => (x + u) % 5);
const mulArr = (v) => FIVE.map((x) => (v * x) % 5);
const compose = (p, q) => FIVE.map((x) => p[q[x]]);                     // p ∘ q
const inverse = (p) => FIVE.map((y) => p.indexOf(y));
const isId = (p) => p.every((y, x) => y === x);
const permOrder = (p) => { let q = p.slice(), k = 1; while (!isId(q)) { q = compose(p, q); k++; } return k; };
const walk = (p, s) => { const out = [s]; let y = p[s]; while (y !== s) { out.push(y); y = p[y]; } return out; };
const NAMES = ['木', '火', '土', '金', '水'];

// Z₆₀ written additively: x ^ e is x added to itself e times, 1 is 0
const pow60 = (x, e) => { let s = 0; for (let i = 0; i < e; i++) s = (s + x) % 60; return s; };
const isOne = (x, e) => pow60(x, e) === 0;
/** stripFactorCost x p m, as in VerifiedPrimeFactorStrippingCost.lean. */
function stripFactorCost(x, p, m) {
  if (1 < p && 0 < m && m % p === 0) {
    if (isOne(x, m / p)) { const r = stripFactorCost(x, p, m / p); return [r[0], r[1] + 1]; }
    return [m, 1];
  }
  return [m, 0];
}
/** stripFactorsCost x P m = P.foldl (fun r p => let s := stripFactorCost x p r.1; (s.1, r.2 + s.2)) (m, 0). */
const stripFactorsCost = (x, P, m) => P.reduce((r, p) => { const s = stripFactorCost(x, p, r[0]); return [s[0], r[1] + s[1]]; }, [m, 0]);
/** stripTwos x m, as in VerifiedMultipleHalving.lean. */
const stripTwos = (x, m) => (0 < m && m % 2 === 0 && isOne(x, m / 2) ? stripTwos(x, m / 2) : m);
const orderOf60 = (x) => { let k = 1; while (!isOne(x, k)) k++; return k; };
const natLog2 = (n) => { let k = 0; while (2 ** (k + 1) <= n) k++; return k; };
const primeDivisors = (n) => { const out = []; for (let p = 2; p <= n; p++) if (n % p === 0 && [...Array(p).keys()].slice(2).every((d) => p % d !== 0)) out.push(p); return out; };

/** Z_a × Z_b with ε = (a/2, b/2): the order of every element by walking its multiples, and its half-period point. */
function productBrute(a, b) {
  const eps = [a / 2, b / 2], out = [];
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) {
    let o = 1, y = [i % a, j % b];
    while (!(y[0] === 0 && y[1] === 0)) { y = [(y[0] + i) % a, (y[1] + j) % b]; o++; }
    let h = null;
    if (o % 2 === 0) { h = [0, 0]; for (let s = 0; s < o / 2; s++) h = [(h[0] + i) % a, (h[1] + j) % b]; }
    const cls = o % 2 === 1 ? 'odd' : h[0] === eps[0] && h[1] === eps[1] ? 'sync' : 'fail';
    out.push([i, j, o, cls]);
  }
  const B = out.filter((c) => c[3] !== 'fail').length;
  return { eps, cells: out, B, size: a * b };
}

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.WUXING_DEBUG.state); };
const seek = async (t) => { await D((v) => window.WUXING_DEBUG.seek(v), t); return state(); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const pause = async () => { await page.locator('#play').evaluate((b) => { if (b.getAttribute('aria-pressed') === 'true') b.click(); }); await settle(page); };
const hidden = (sel) => page.locator(sel).evaluate((el) => el.hidden || !!el.closest('[hidden]'));
const text = (sel) => page.textContent(sel);

/* ---------- opening view: generation, walked in full ---------- */
let s = await state();
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
check('opens on SHENG: the wheel, step +1 from Wood, all five moves walked', s.preset === 'sheng' && s.scene === 'wheel' && s.mode === 'cycle' && s.u === 1 && s.start === 0 && s.t === 5 && s.at === 0 && !s.playing, JSON.stringify(s).slice(0, 240));
check('SHENG: Wood → Fire → Earth → Metal → Water, back to Wood', eq(s.orbit, walk(shiftArr(1), 0)) && s.orbit.map((x) => NAMES[x]).join('') === '木火土金水');
check('the page draws the edges x → x + 1', eq(s.edges, FIVE.map((x) => [x, shiftArr(1)[x]])));
const k5 = []; for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) k5.push([a, b]);
const pent = k5.filter(([a, b]) => [1, 4].includes(b - a)).length, star = k5.filter(([a, b]) => [2, 3].includes(b - a)).length;
check('K₅ has 10 edges: 5 of step ±1 (pentagon) and 5 of step ±2 (star), no other', s.k5.length === 10 && pent === 5 && star === 5 && s.k5.filter((q) => q[2] === 1).length === pent && s.k5.filter((q) => q[2] === 2).length === star);
check('every step u = 1 … 4 has order 5 (the walk of x + u returns after 5 moves)', eq(s.orders, [1, 2, 3, 4].map((u) => permOrder(shiftArr(u)))) && s.orders.every((o) => o === 5));
check('every phase is a multiple of the step: c · u ≡ x', s.multiples.every((c, x) => (c * s.u) % 5 === x));
check('the readouts state the order 5 and the 10 edges', /5/.test(await text('#roKey')) && /10/.test(await text('#roC')));
for (const k of [0, 2, 4]) { s = await seek(k); check(`after ${k} moves the token is at ${NAMES[walk(shiftArr(1), 0)[k]]}`, s.k === k && s.at === walk(shiftArr(1), 0)[k]); }

/* ---------- the four steps ---------- */
await pick('ke'); await pause(); s = await seek(5);
check('KE: overcoming +2, Wood → Earth → Water → Fire → Metal → Wood', s.u === 2 && eq(s.orbit, walk(shiftArr(2), 0)) && s.orbit.map((x) => NAMES[x]).join('') === '木土水火金' && s.at === 0);
check('KE plays the walk', await playsAfter(page, () => pick('ke'), () => { const d = window.WUXING_DEBUG.state; return d.mode === 'cycle' ? d : null; }));
await pause();
for (const u of [3, 4, 1]) {
  await page.click(`#stepChips [data-step="${u}"]`); await pause(); s = await seek(5);
  check(`the step chip +${u} walks x + ${u} and leaves the card`, s.u === u && eq(s.orbit, walk(shiftArr(u), 0)) && s.preset === null);
}
check('in the four-step view the step chips show and the multiplier chips do not', !(await hidden('#stepChips')) && (await hidden('#multChips')));
let pt = await D((x) => window.WUXING_DEBUG.point.phase(x), 3);
await page.mouse.click(pt.x, pt.y); await pause(); s = await seek(5);
check('clicking Metal starts the walk there', s.start === 3 && eq(s.orbit, walk(shiftArr(1), 3)) && s.at === 3);

/* ---------- conjugation by multipliers ---------- */
await pick('conj'); await pause(); s = await seek(1);
const conjBy = (v) => compose(mulArr(v), compose(shiftArr(1), inverse(mulArr(v))));
check('CONJ: A₂ sends (0, 1, 2, 3, 4) to (0, 2, 4, 1, 3)', s.v === 2 && eq(s.image, mulArr(2)) && eq(s.image, [0, 2, 4, 1, 3]));
check('A₂ g₁ A₂⁻¹ = g₂ at every phase', eq(s.conj, conjBy(2)) && eq(conjBy(2), shiftArr(2)));
check('A_v g₁ A_v⁻¹ = g_v for all four v', eq(s.allConj, [1, 2, 3, 4].map(conjBy)) && [1, 2, 3, 4].every((v) => eq(conjBy(v), shiftArr(v))));
const fixed = (v) => FIVE.filter((x) => mulArr(v)[x] === x);
check('A₂ fixes only 0 (Wood); the fixed-point counts of A₁ … A₄ are 5, 1, 1, 1', eq(s.fixed, [0]) && eq(s.fixedCounts, [1, 2, 3, 4].map((v) => fixed(v).length)) && eq(s.fixedCounts, [5, 1, 1, 1]));
check('A₂ has order 4 and cycles (0)(1 2 4 3)', s.order === permOrder(mulArr(2)) && s.order === 4 && eq(s.cycles, [[0], walk(mulArr(2), 1)]) && eq(walk(mulArr(2), 1), [1, 2, 4, 3]));
await page.click('#multChips [data-mult="4"]'); await pause(); s = await seek(1);
check('the multiplier chip A₄: x ↦ −x, order 2, cycles (0)(1 4)(2 3)', s.v === 4 && s.order === permOrder(mulArr(4)) && s.order === 2 && eq(s.cycles, [[0], [1, 4], [2, 3]]) && eq(s.conj, shiftArr(4)));
await page.click('#multChips [data-mult="1"]'); await pause(); s = await seek(1);
check('A₁ is the identity and fixes all five', s.order === 1 && eq(s.fixed, FIVE) && eq(s.conj, shiftArr(1)));
check('in the relabelling view the multiplier chips show and the step chips do not', !(await hidden('#multChips')) && (await hidden('#stepChips')));
check('the relabelling rail runs from 0 to 1', s.max === 1);

/* ---------- stripping in Z₆₀ ---------- */
const P = [2, 3, 5], BOUND = P.length + natLog2(60);
check('P = [2, 3, 5] contains every prime dividing 60, and |P| + log₂ 60 = 3 + 5 = 8', eq(primeDivisors(60), P) && BOUND === 8);
await pick('peel'); await pause(); s = await seek(4);
check('PEEL: x = 12 needs 4 tests, M = 5 = orderOf 12', s.x === 12 && s.cost === 4 && s.M === 5 && eq(stripFactorsCost(12, P, 60), [5, 4]) && orderOf60(12) === 5 && s.order === 5, JSON.stringify([s.cost, s.M]));
check('x = 12: tests 30 · 12, 15 · 12 (p = 2), 5 · 12 (p = 3), 1 · 12 (p = 5); no test for p = 3 at m = 5',
  eq(s.events.filter((e) => e.kind === 'test').map((e) => [e.p, e.e, e.val, e.pass]), [[2, 30, 0, true], [2, 15, 0, true], [3, 5, 0, true], [5, 1, 12, false]]) && s.events.some((e) => e.kind === 'skip' && e.p === 3 && e.m === 5));
const costs = Array.from({ length: 60 }, (_, x) => stripFactorsCost(x, P, 60));
check('for all 60 elements: the result is the order and the count is the Lean count', eq(s.results, costs.map((c) => c[0])) && costs.every((c, x) => c[0] === orderOf60(x)) && eq(s.costs, costs.map((c) => c[1])));
check('no element needs more than 8 tests', costs.every((c) => c[1] <= BOUND) && s.bound === BOUND, `max ${Math.max(...costs.map((c) => c[1]))}`);
check('the test counts of 12, 6, 5, 1 are 4, 4, 3, 3; their orders 5, 10, 12, 60', eq([12, 6, 5, 1].map((x) => costs[x][1]), [4, 4, 3, 3]) && eq([12, 6, 5, 1].map(orderOf60), [5, 10, 12, 60]));
for (const k of [0, 1, 2, 3]) { s = await seek(k); check(`after ${k} test${k === 1 ? '' : 's'} m = ${[60, 30, 15, 5][k]}`, s.k === k && s.m === [60, 30, 15, 5][k]); }
await pick('half'); await pause(); s = await state();
check('HALF: x = 6, stripTwos 6 60 = 30, 30 / 10 = 3 is odd', s.x === 6 && s.twos === stripTwos(6, 60) && s.twos === 30 && orderOf60(6) === 10 && (s.twos / orderOf60(6)) % 2 === 1);
check('the half-period power survives: 15 · 6 ≡ 5 · 6 ≡ 30', eq(s.half, [pow60(6, 15), pow60(6, 5)]) && pow60(6, 15) === 30 && pow60(6, 5) === 30);
check('every x in Z₆₀: stripTwos keeps m = 2ᵏ M, an odd M / ord, and the half power when the order is even',
  Array.from({ length: 60 }, (_, x) => x).every((x) => {
    const M = stripTwos(x, 60), o = orderOf60(x); let q = 60 / M;
    const twoPow = Number.isInteger(q) && (q & (q - 1)) === 0;
    return twoPow && isOne(x, M) && (M / o) % 2 === 1 && (o % 2 === 0 ? M % 2 === 0 && pow60(x, M / 2) === pow60(x, o / 2) : M % 2 === 1);
  }));
for (const x of [5, 1]) {
  await page.click(`#elemChips [data-elem="${x}"]`); s = await state();
  check(`the element chip x = ${x}: ${costs[x][1]} tests, order ${orderOf60(x)}, the full run shown`, s.x === x && s.cost === costs[x][1] && s.M === orderOf60(x) && s.t === s.max && s.preset === null);
}
pt = await D((y) => window.WUXING_DEBUG.point.residue(y), 20);
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking 20 on the ring strips x = 20 (order 3)', s.x === 20 && s.M === 3 && orderOf60(20) === 3 && s.cost === costs[20][1]);
check('the ring click clears the element chips', (await page.locator('#elemChips [aria-pressed="true"]').count()) === 0);

/* ---------- synchronization in products ---------- */
await pick('sync'); await pause(); s = await state();
const Z46 = productBrute(4, 6);
check('SYNC: Z₄ × Z₆, ε = (2, 3), x = (2, 1) of order 6 with 3 · x = ε', s.group === '4x6' && eq(s.eps, [2, 3]) && eq(s.cell, [2, 1]) && s.order === 6 && eq(s.half, [2, 3]) && s.cls === 'sync');
check('the class of every element of Z₄ × Z₆ matches the walk computed here', eq(s.classes, Z46.cells));
check('B = {(0,0), (0,2), (0,4), (2,1), (2,3), (2,5)}: |B| = 6, 6 · 2 = 12 ≤ 24', s.B === 6 && Z46.B === 6 && eq(Z46.cells.filter((c) => c[3] !== 'fail').map((c) => [c[0], c[1]]), [[0, 0], [0, 2], [0, 4], [2, 1], [2, 3], [2, 5]]) && s.B * 2 <= s.size && s.size === 24);
const brute = { '4x6': productBrute(4, 6), '4x12': productBrute(4, 12), '6x10': productBrute(6, 10) };
check('|B| · 2 ≤ |G| in all three products: 12 ≤ 24, 36 ≤ 48, 60 ≤ 60', eq(s.all, Object.entries(brute).map(([k, v]) => [k, v.B, v.size])) && Object.values(brute).every((v) => v.B * 2 <= v.size) && brute['6x10'].B * 2 === 60);
check('in Z₄ × Z₆, B is exactly the elements whose two orders contain the same power of 2',
  Z46.cells.every(([i, j, , cls]) => { const v2 = (n) => { let k = 0; while (n % 2 === 0) { n /= 2; k++; } return k; }; const oi = 4 / [4, 1, 2, 1][i] , oj = [1, 6, 3, 2, 3, 6][j]; return (cls !== 'fail') === (v2(oi) === v2(oj)); }));
s = await seek(3); check('at t = 3 the walk stands on ε', s.k === 3 && eq(s.at, [2, 3]));
await pick('drift'); await pause(); s = await state();
check('DRIFT: x = (1, 1) has order 12 and 6 · x = (2, 0) ≠ ε', eq(s.cell, [1, 1]) && s.order === 12 && eq(s.half, [2, 0]) && s.cls === 'fail' && Z46.cells.find((c) => c[0] === 1 && c[1] === 1)[2] === 12);
await page.click('#groupChips [data-group="6x10"]'); s = await state();
check('the product chip Z₆ × Z₁₀ keeps the cell and attains the bound 30 · 2 = 60', s.group === '6x10' && eq(s.cell, [1, 1]) && s.B === 30 && s.size === 60 && eq(s.classes, brute['6x10'].cells));
pt = await D(() => window.WUXING_DEBUG.point.cell(5, 9));
await page.mouse.click(pt.x, pt.y); await pause(); s = await state();
check('clicking a cell chooses x = (5, 9)', eq(s.cell, [5, 9]) && s.order === brute['6x10'].cells.find((c) => c[0] === 5 && c[1] === 9)[2] && s.max === s.order && s.preset === null);
await page.click('#groupChips [data-group="4x12"]'); s = await state();
check('switching to Z₄ × Z₁₂ moves a cell that does not fit to (1, 1)', s.group === '4x12' && eq(s.cell, [1, 1]) && s.B === brute['4x12'].B);

/* ---------- scenes, keys, rail ---------- */
await page.keyboard.press('1'); s = await state();
check('key 1 opens the wheel', s.scene === 'wheel');
await page.keyboard.press('2'); s = await state();
check('key 2 opens the stripping', s.scene === 'peel' && s.max === s.cost);
await page.click('#sceneChips [data-scene="sync"]'); s = await state();
check('the scene chips open the synchronization with its own rail', s.scene === 'sync' && s.max === s.order);
await page.keyboard.press('1'); await page.click('#modeChips [data-mode="cycle"]'); s = await state();
check('the mode chips open the four steps with a rail of five moves', s.mode === 'cycle' && s.max === 5);
await seek(0); await page.locator('#stage').focus(); await page.keyboard.press('ArrowRight'); s = await state();
check('→ takes one move', s.t === 1);
await page.click('#rew'); s = await state();
check('⏮ returns to the start', s.t === 0 && !s.playing);
await page.locator('#stage').focus(); await page.keyboard.press(' ');
check('Space plays the walk', await until(page, () => window.WUXING_DEBUG.state.t > 0));
await pause();

/* ---------- the stills of the cards ---------- */
const STILLS = {
  sheng: (x) => x.mode === 'cycle' && x.u === 1 && x.t === 5 && x.at === 0,
  ke: (x) => x.mode === 'cycle' && x.u === 2 && x.t === 5 && x.at === 0,
  conj: (x) => x.mode === 'conj' && x.v === 2 && x.t === 1,
  peel: (x) => x.scene === 'peel' && x.x === 12 && x.k === 4 && x.m === 5,
  half: (x) => x.scene === 'peel' && x.x === 6 && x.k === 2 && x.m === 30 && x.twos === 30,
  sync: (x) => x.scene === 'sync' && x.group === '4x6' && eq(x.cell, [2, 1]) && x.t === 6,
  drift: (x) => x.scene === 'sync' && eq(x.cell, [1, 1]) && x.t === 12
};
for (const [card, ok] of Object.entries(STILLS)) for (const lang of ['zh', 'en']) {
  const p = await openStill(T, BOOK, ID, card, lang);
  const x = await p.evaluate(() => window.WUXING_DEBUG.state);
  check(`still of ${card} (${lang}) shows the frame its caption describes`, ok(x) && !x.playing, JSON.stringify(x).slice(0, 200));
  await p.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
