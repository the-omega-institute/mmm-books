#!/usr/bin/env node
// Browser regression suite for omega-religion/viz/seed-itineraries (Playwright + Chromium):
//   node books/omega-religion/viz/tests/seed-itineraries.test.mjs        (or node tools/node/viz-test.mjs omega-religion)
// First the quality gates of every stage-first page, then every claim of the page against an independent computation
// written here from the worked examples of chapter 3, 3.1 and 3.2: itineraries from the (s, e) formulas, periods from
// the rho shape of each orbit, predecessor chains from the iterated images (a state has chains of every length iff it
// lies in range Fᵏ for every k), extendable chains by dynamic programming, ranks by fraction-free integer elimination,
// iterated images by pushing whole sets forward, and the 64 state readouts by a counting formula. The page is read
// through window.SI_DEBUG.
import { session, stageFirstChecks, settle, until, cjkLeftovers, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-religion', ID = 'seed-itineraries';
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const range = (n) => Array.from({ length: n }, (_, i) => i);

/* ---------- independent model: two bits (chapter 3) ---------- */
// states as pairs (s, e), indexed 2s + e; q(s, e) = e
const PAIRS = [[0, 0], [0, 1], [1, 0], [1, 1]], idx = ([s, e]) => 2 * s + e;
const STEP = { perfume: ([s, e]) => [(s + e) % 2, s], absorb: ([s]) => [0, s] };
const itinerary = (m, x, K) => { const out = []; let p = PAIRS[x]; for (let k = 0; k <= K; k++) { out.push(p[1]); p = STEP[m](p); } return out; };
const fmap = (m) => PAIRS.map((p) => idx(STEP[m](p)));
/** Period by the rho shape: walk until a state repeats; x is periodic iff the repeat is x itself. */
function rhoPeriod(f, x) {
  const seen = new Map(); let y = x, i = 0;
  while (!seen.has(y)) { seen.set(y, i++); y = f[y]; }
  return seen.get(y) === 0 ? i : 0;
}
/** Longest predecessor chain from the iterated images: max k with y ∈ range fᵏ; '∞' if y stays in every image. */
function depthByImages(f, y) {
  let img = new Set(range(f.length)), k = 0, last = 0;
  for (; k <= 4 * f.length; k++) { if (img.has(y)) last = k; img = new Set([...img].map((z) => f[z])); }
  return last === 4 * f.length ? '∞' : String(last);
}
/** Classes of the prefixes of length n + 1, as sorted blocks of state indices. */
function prefixBlocks(m, n) {
  const by = new Map();
  range(4).forEach((x) => { const key = itinerary(m, x, n).join(''); if (!by.has(key)) by.set(key, []); by.get(key).push(x); });
  return [...by.values()].map((b) => b.sort()).sort((a, b) => a[0] - b[0]);
}

/* ---------- independent model: the four quarters on ℝ⁴ (section 3.1) ---------- */
const Tx = ([x1, x2, x3, x4]) => [x2, x3, x2, -x4], Cx = (x) => x[0];
const U = [0, 1, 2, 9], V = [0, 1, 5, -4];
const word = (x, N) => { const out = []; let y = x; for (let k = 0; k <= N; k++) { out.push(Cx(y)); y = Tx(y); } return out; };
const unit = (i) => range(4).map((j) => (j === i ? 1 : 0));
/** The row of C Tᵏ: its j-th entry is C Tᵏ eⱼ. */
const rowOf = (k) => range(4).map((j) => word(unit(j), k)[k]);
/** Rank by fraction-free (Bareiss) elimination on integers. */
function bareissRank(rows) {
  const M = rows.map((r) => r.map(BigInt)), m = M.length, n = m ? M[0].length : 0;
  let r = 0, prev = 1n;
  for (let c = 0; c < n && r < m; c++) {
    let p = r; while (p < m && M[p][c] === 0n) p++;
    if (p === m) continue;
    [M[r], M[p]] = [M[p], M[r]];
    for (let i = r + 1; i < m; i++) { for (let j = c + 1; j < n; j++) M[i][j] = (M[r][c] * M[i][j] - M[i][c] * M[r][j]) / prev; M[i][c] = 0n; }
    prev = M[r][c]; r++;
  }
  return r;
}
const W = (N) => range(N + 1).map(rowOf);
const dims = range(9).map((N) => 4 - bareissRank(W(N)));
const seenAt = (N) => range(4).map((i) => bareissRank([...W(N), unit(i)]) === bareissRank(W(N)));

/* ---------- independent model: the six-state storehouse (section 3.2) ---------- */
const Y = ['y1', 'y2', 'y3', 'c0', 'c1', 'c2'], FY = [1, 2, 3, 4, 5, 3];
/** Iterated images by pushing the whole set forward. */
const images = (() => { const out = [range(6)]; for (let t = 1; t <= 12; t++) out.push([...new Set(out[t - 1].map((x) => FY[x]))].sort((a, b) => a - b)); return out; })();
const periodicY = range(6).filter((x) => rhoPeriod(FY, x) > 0);
/** Backward chains of length K from y whose last state still has a backward chain of length `more`, by dynamic programming. */
function extendableChains(f, y, K, more) {
  const pre = (z) => range(f.length).filter((w) => f[w] === z);
  let N = range(f.length).map(() => 1n); for (let k = 0; k < more; k++) N = range(f.length).map((z) => pre(z).reduce((s, w) => s + N[w], 0n));
  let E = N.map((v) => (v > 0n ? 1n : 0n)); for (let k = 0; k < K; k++) E = range(f.length).map((z) => pre(z).reduce((s, w) => s + E[w], 0n));
  return Number(E[y]);
}
const H1 = [0, 1, 2, 3], H2 = [3, 4, 5, 3];
// a Boolean readout on 6 states separates a ≠ b in exactly half of the 2⁶ cases
const separating = (a, b) => (a === b ? 0 : 2 ** 5);

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.SI_DEBUG.state); };
const info = await D(() => window.SI_DEBUG.info());

/* ---------- opening view ---------- */
let st = await state();
check('opens on the card SPLIT: the perfuming map at horizon n = 1, not playing', st.preset === 'split' && st.scene === 'bits' && st.map === 'perfume' && st.step === 1 && !st.playing, JSON.stringify(st).slice(0, 200));
check('at n = 1 the four rows are already four classes', st.bits.blocks.length === 4 && st.bits.pairs.length === 0);
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
const hud = await D(() => document.getElementById('hudSub').textContent);
check('the title line of the stage says 4 prefix classes, 0 of 6 pairs unseparated, 4/4 periodic', hud.includes('4 类前缀') && hud.includes('6 对中 0 对') && hud.includes('周期点 4/4'), hud);

/* ---------- two bits: both maps ---------- */
for (const m of ['perfume', 'absorb']) {
  const I = info.bits[m], f = fmap(m);
  check(`${m}: the map is the formula of the worked example`, same(I.f, f), JSON.stringify(I.f));
  check(`${m}: the itineraries of the four states (7 entries each) match the formula`, range(4).every((x) => same(I.itin[x], itinerary(m, x, 6))));
  check(`${m}: the prefix classes for n = 0 … 6`, range(7).every((n) => same(I.blocks[n].map((b) => [...b].sort()).sort((a, b) => a[0] - b[0]), prefixBlocks(m, n))), JSON.stringify(I.blocks));
  const longEq = []; for (let x = 0; x < 4; x++) for (let y = x + 1; y < 4; y++) if (same(itinerary(m, x, 64), itinerary(m, y, 64))) longEq.push(`${x}-${y}`);
  check(`${m}: the completion kernel (itineraries compared over 64 steps) is ${longEq.length ? longEq.join() : 'equality'}, and the pullback intersections agree at every n`, same(I.completion, longEq) && I.completionEq && I.meetOk === 7);
  check(`${m}: the itinerary of F(x) is the tail of that of x, and the head is q(x)`, I.shiftOk === I.shiftOf && I.headOk && range(4).every((x) => same(itinerary(m, f[x], 20), itinerary(m, x, 21).slice(1)) && itinerary(m, x, 0)[0] === PAIRS[x][1]));
  check(`${m}: periods by the rho shape and predecessor chains by the iterated images`, same(I.period, range(4).map((x) => rhoPeriod(f, x))) && same(I.depth, range(4).map((x) => depthByImages(f, x))) && I.agree);
  check(`${m}: the rows (0,0), (1,0), (0,1), (1,1) keep every class contiguous, so the frames are honest`, I.contiguous);
}
check('perfume: itineraries (0,0) 000…, (0,1) 101101…, (1,0) 011011…, (1,1) 110110… as in the worked example',
  same(info.bits.perfume.itin.map((r) => r.join('')), ['0000000', '1011011', '0110110', '1101101']));
check('perfume: (0,0) is a fixed point and the other three states form a 3-cycle; every chain of predecessors is infinite',
  same(info.bits.perfume.period, [1, 3, 3, 3]) && info.bits.perfume.depth.every((d) => d === '∞'));
check('absorb: only (0,0) is periodic; (0,1) goes back 1 step, (1,0) and (1,1) have no predecessor',
  same(info.bits.absorb.period, [1, 0, 0, 0]) && same(info.bits.absorb.depth, ['∞', '1', '0', '0']));
check('both maps: ker q has 2 classes at n = 0 and one pullback separates everything at n = 1',
  ['perfume', 'absorb'].every((m) => info.bits[m].blocks[0].length === 2 && info.bits[m].blocks[1].length === 4));

/* ---------- the four quarters ---------- */
const Q = info.quarters;
check('quarters: the rows C Tᵏ, k = 0 … 8, are those of T x = (x₂, x₃, x₂, −x₄) and C x = x₁', same(Q.rows, range(9).map(rowOf)) && Q.rowsAgree);
check('quarters: kernel dimensions 3, 2, 1, 1, … by integer elimination', same(Q.dims, dims) && same(dims.slice(0, 4), [3, 2, 1, 1]) && same(Q.ranks, dims.map((d) => 4 - d)));
check('quarters: the window sees x₁, then x₂, then x₃, never x₄', range(9).every((N) => same(Q.seen[N], seenAt(N))) && Q.seen.every((s) => !s[3]));
check('quarters: words of u and v are 0, 1, 2, 1, 2, … and 0, 1, 5, 1, 5, …; they separate at N = 2', same(Q.wordU, word(U, 8)) && same(Q.wordV, word(V, 8)) && Q.sepAt === 2);
check('quarters: u − v = (0, 0, −3, 13) lies in ker₀ and ker₁ only', same(Q.diffIn, range(9).map((N) => W(N).every((r) => r.reduce((s, a, i) => s + a * (U[i] - V[i]), 0) === 0))) && same(Q.diffIn.slice(0, 3), [true, true, false]));
check('quarters: antitone kernels, truncation of long words, the window refining every single step (each of dimension 3)',
  Q.antitone && Q.restrictOk && Q.refinesSteps && Q.stepDims.every((d) => d === 3) && range(8).every((N) => dims[N + 1] <= dims[N]));
check('quarters: the kernels stabilize at m = 2 and stay', Q.stableAt === 2 && Q.staysStable && dims.slice(2).every((d) => d === 1));
check('quarters: hidden = span{e₄}, T-invariant; T̃ = (x₂, x₃, x₂) and C̃ T̃ᵏ [x] = C Tᵏ x',
  same(Q.hidden, [[0, 0, 0, 1]]) && Q.invariant && Q.descends && Q.factorOk && same(Q.TQ, [[0, 1, 0], [0, 0, 1], [0, 1, 0]]) && same(Q.wordQU, word(U, 4)) && same(Q.wordQV, word(V, 4)));
check('quarters: the kernel is described as x₁ = 0, x₁ = x₂ = 0, x₁ = x₂ = x₃ = 0', same(Q.kerDesc.slice(0, 4), ['x₁ = 0', 'x₁ = x₂ = 0', 'x₁ = x₂ = x₃ = 0', 'x₁ = x₂ = x₃ = 0']));

/* ---------- the storehouse ---------- */
const A = info.alaya;
check('alaya: F is y₁ → y₂ → y₃ → c₀ → c₁ → c₂ → c₀', same(A.f, FY));
check('alaya: iterated images, pushed forward as sets, of sizes 6, 5, 4, 3, 3, …', same(A.ranges, images) && same(A.cards.slice(0, 7), [6, 5, 4, 3, 3, 3, 3]));
check('alaya: the periodic core is {c₀, c₁, c₂}; the image equals it from t = 3, and for every t ≥ |Y| = 6', same(A.core, periodicY) && same(periodicY, [3, 4, 5]) && A.firstCore === 3 && A.stableOk && A.antitone && images.slice(6).every((r) => same(r, periodicY)));
check('alaya: predecessor chains y₁ 0, y₂ 1, y₃ 2, c ∞ (by iterated images) agree with periodicity', same(A.depth, range(6).map((x) => depthByImages(FY, x))) && same(A.depth, ['0', '1', '2', '∞', '∞', '∞']) && A.agree);
check('alaya: backward chains of length 12 that extend 6 more steps: one from each c, none from each y, all inside the core',
  A.chains.every((c, x) => c.count === extendableChains(FY, x, 12, 6) && c.allPeriodic) && same(A.chains.map((c) => c.count), [0, 0, 0, 1, 1, 1]));
check('alaya: both histories are orbits of F and their ledgers are append-only', A.validHist && A.prefixOk && same(A.ledgers[3], [[0, 1, 2], [3, 4, 5]]));
check('alaya: the state readouts that separate the two histories: 32, 32, 32, 0 of 64', A.readouts === 64 && same(A.sepCount, range(4).map((t) => separating(H1[t], H2[t]))));
check('alaya: q₂ = "contains y₁" separates the ledgers from t = 1 on', same(A.q2s, range(4).map((t) => [H1.slice(0, t).includes(0), H2.slice(0, t).includes(0)])) && A.q2s.slice(1).every(([a, b]) => a !== b));

/* ---------- controls ---------- */
await page.click('#mapChips [data-map="absorb"]'); st = await state();
check('the map chip switches to F̃ on the same horizon and leaves the card', st.map === 'absorb' && st.scene === 'bits' && st.step === 1 && st.preset === null, JSON.stringify(st).slice(0, 160));
await D(() => window.SI_DEBUG.seek(6)); st = await state();
check('under F̃ every token sits at (0,0) after the rail', same(st.bits.positions, [0, 0, 0, 0]));
let railBad = '';
for (let n = 0; n <= 6; n++) { await D((v) => window.SI_DEBUG.seek(v), n); st = await state(); if (!same(st.bits.blocks.map((b) => [...b].sort()).sort((a, b) => a[0] - b[0]), prefixBlocks('absorb', n)) || !same(st.bits.positions, range(4).map((x) => { let y = x; for (let k = 0; k < n; k++) y = fmap('absorb')[y]; return y; }))) railBad += ` n=${n}`; }
check('the rail runs the horizon n = 0 … 6: classes and token positions follow', railBad === '', railBad);
await page.click('#sceneChips [data-scene="quarters"]'); await D(() => window.SI_DEBUG.seek(1)); st = await state();
check('the scene chip opens the four quarters; at N = 1 the words of u and v agree and u − v is in the kernel', st.scene === 'quarters' && same(st.quarters.wordU, [0, 1]) && same(st.quarters.wordV, [0, 1]) && st.quarters.diffIn && st.quarters.dim === 2);
const roQ = await D(() => document.getElementById('roList').textContent);
check('the readouts give ker₁ = {x₁ = x₂ = 0}', roQ.includes('x₁ = x₂ = 0'), roQ.slice(0, 120));
await page.click('#viewChips [data-view="quot"]'); st = await state();
check('the view chip shows the quotient V/hidden', st.view === 'quot' && st.scene === 'quarters');
await page.click('#sceneChips [data-scene="alaya"]'); await page.click('#modeChips [data-mode="ledger"]'); await D(() => window.SI_DEBUG.seek(3)); st = await state();
check('the mode chip opens the two histories: at t = 3 both end at c₀, 0 state readouts separate, the ledger does', st.mode === 'ledger' && same(st.alaya.endpoints, [3, 3]) && st.alaya.sepCount === 0 && same(st.alaya.q2, [true, false]));
const hudL = await D(() => document.getElementById('hudSub').textContent);
check('the title line says the endpoints agree and the ledgers separate', hudL.includes('c₀ = c₀') && hudL.includes('账本分得开'), hudL);
await page.click('#modeChips [data-mode="core"]'); await D(() => window.SI_DEBUG.seek(2)); st = await state();
check('iterated images at t = 2: {y₃, c₀, c₁, c₂}, the tokens at F²(x)', same(st.alaya.range, [2, 3, 4, 5]) && same(st.alaya.positions, range(6).map((x) => FY[FY[x]])));

/* ---------- geometry ---------- */
await D(() => window.SI_DEBUG.map('perfume', 3)); await settle(page); const g = await D(() => window.SI_DEBUG.geo());
const inside = (p) => p[0] > 0 && p[1] > 0 && p[0] < g.W && p[1] < g.H;
check('bits: the four tokens and the tape lie inside the stage, the tape to the side of or below the graph', g.bits.toks.every(inside) && g.bits.tape.x0 > 0 && g.bits.tape.cw >= 12 && g.bits.tape.ch >= 12, JSON.stringify(g.bits).slice(0, 200));
const nodes = Object.values(g.bits.G.pos);
check('bits: the graph nodes do not overlap', nodes.every((a, i) => nodes.every((b, j) => i >= j || Math.hypot(a[0] - b[0], a[1] - b[1]) > 2 * g.bits.G.nr + 6)));

/* ---------- playback, keys ---------- */
check('card CYCLE plays the rail when clicked', await playsAfter(page, () => page.click('[data-preset="cycle"]')));
check('card CORE plays the rail when clicked', await playsAfter(page, () => page.click('[data-preset="core"]')));
await D(() => window.SI_DEBUG.seek(0));
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('2'); st = await state();
check('key 2 opens the four quarters', st.scene === 'quarters');
await page.keyboard.press('3'); await page.keyboard.press('1'); st = await state();
check('keys 3 and 1 open the storehouse and then the two bits', st.scene === 'bits');
await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight'); st = await state();
check('Home then → steps the horizon to n = 1', st.step === 1, String(st.step));
await page.keyboard.press(' ');
check('Space plays the rail', await until(page, () => { const d = window.SI_DEBUG.state; return d.playing || d.step > 1; }));

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page);
check('English title', (await D(() => document.title)).startsWith('SEED//ITINERARY · Seed itineraries'));
for (const [fn, v] of [['map', 'perfume'], ['map', 'absorb'], ['view', 'full'], ['view', 'quot'], ['mode', 'core'], ['mode', 'ledger']]) {
  await D(([f, x]) => window.SI_DEBUG[f](x, 2), [fn, v]); await settle(page);
  const left = await cjkLeftovers(page);
  check(`English: no Chinese left in ${fn} ${v}`, left.length === 0, left.slice(0, 4).join(' | '));
}
await D(() => localStorage.removeItem('tr-lang'));

/* ---------- the stills of the cited cards ---------- */
const STILLS = {
  split: (s) => s.scene === 'bits' && s.map === 'perfume' && s.step === 1 && s.bits.blocks.length === 4,
  cycle: (s) => s.scene === 'bits' && s.map === 'perfume' && s.step === 3 && same(s.bits.positions, [0, 1, 2, 3]),
  transient: (s) => s.scene === 'bits' && s.map === 'absorb' && s.step === 6 && same(s.bits.positions, [0, 0, 0, 0]),
  horizon: (s) => s.scene === 'quarters' && s.view === 'full' && s.step === 2 && s.quarters.dim === 1 && same(s.quarters.wordV, [0, 1, 5]),
  turiya: (s) => s.scene === 'quarters' && s.view === 'quot' && s.step === 3 && s.quarters.dim === 1,
  core: (s) => s.scene === 'alaya' && s.mode === 'core' && s.step === 6 && same(s.alaya.range, [3, 4, 5]),
  ledger: (s) => s.scene === 'alaya' && s.mode === 'ledger' && s.step === 3 && same(s.alaya.endpoints, [3, 3]) && same(s.alaya.q2, [true, false])
};
for (const lang of ['zh', 'en']) for (const [card, ok] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const s = await still.evaluate(() => window.SI_DEBUG.state);
  check(`still ${card} (${lang}) shows the frame its caption describes`, ok(s) && !s.playing, JSON.stringify(s).slice(0, 300));
  await still.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
