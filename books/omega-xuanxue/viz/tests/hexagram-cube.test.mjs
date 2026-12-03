#!/usr/bin/env node
// Browser regression suite for HEXAGRAM//CUBE (books/omega-xuanxue/viz/hexagram-cube/):
//   node books/omega-xuanxue/viz/tests/hexagram-cube.test.mjs        (or node tools/node/viz-test.mjs omega-xuanxue)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.HEXCUBE_DEBUG and checks every claim against an independent computation written here: hexagrams as arrays of
// six lines, bottom line first (the page uses integers), neighbours and shells by comparing arrays, the partial shell
// by counting arrivals path by path, the pairings and the nuclear map by rearranging arrays, the XOR triangle row by
// row, and names read off the two trigrams.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-xuanxue', ID = 'hexagram-cube';

/* ---------- independent implementation ---------- */
const words = (n) => Array.from({ length: 2 ** n }, (_, i) => Array.from({ length: n }, (_, k) => Math.floor(i / 2 ** k) % 2));
const index = (b) => b.reduce((a, v, k) => a + v * 2 ** k, 0);
const W6 = words(6);
const dist = (a, b) => a.reduce((d, v, k) => d + (v !== b[k] ? 1 : 0), 0);
const flipAt = (b, k) => b.map((v, j) => (j === k ? 1 - v : v));
const binom = (n, k) => (k < 0 || k > n ? 0 : k === 0 ? 1 : (binom(n - 1, k - 1) * n) / k);
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sorted = (a) => a.slice().sort((x, y) => x - y);
const str = (b) => b.join('');
// trigrams by their three lines, bottom first; a hexagram is named by its upper and lower trigram
const TRIG = { '111': '乾', '000': '坤', '100': '震', '010': '坎', '001': '艮', '011': '巽', '101': '离', '110': '兑' };
const NAMED = { '乾/乾': '乾', '乾/巽': '姤', '乾/艮': '遁', '乾/坤': '否', '巽/坤': '观', '艮/坤': '剥', '离/坤': '晋', '离/乾': '大有',
  '坤/乾': '泰', '兑/坤': '萃', '艮/巽': '蛊', '坎/离': '既济', '离/坎': '未济', '坤/坤': '坤' };
const nameOf = (b) => NAMED[`${TRIG[str(b.slice(3))]}/${TRIG[str(b.slice(0, 3))]}`];
const byName = (nm) => W6.find((b) => nameOf(b) === nm);
// the pairings: reversal, complement, “reverse, else complement”
const Zr = (b) => b.slice().reverse(), Cc = (b) => b.map((v) => 1 - v), Kk = (b) => (eq(Zr(b), b) ? Cc(b) : Zr(b));
// the nuclear hexagram: lines 2, 3, 4 below, 3, 4, 5 above
const Hn = (b) => [b[1], b[2], b[3], b[2], b[3], b[4]];
// the XOR triangle and its right edge, read from the top row down
function triangle(w) { const rows = [w]; while (rows[rows.length - 1].length > 1) { const p = rows[rows.length - 1]; rows.push(p.slice(1).map((v, j) => (p[j] + v) % 2)); } return rows; }
const edge = (w) => triangle(w).map((r) => r[r.length - 1]);
const binaryMSB = (n) => [...n.toString(2)].map(Number);
const readMSB = (w) => w.reduce((a, v) => 2 * a + v, 0);
const aOf = (n) => readMSB(edge(binaryMSB(n)));
/** The partial shell around c with moving lines S: arrivals at every v by the paths c → c + e_i (i ∈ S) → v. */
function partialShell(c, S) {
  const arrivals = W6.map(() => 0);
  for (const i of S) { const u = flipAt(c, i); for (let k = 0; k < 6; k++) arrivals[index(flipAt(u, k))]++; }
  const nonzero = W6.map(index).filter((v) => arrivals[v] % 2 === 1);
  return { arrivals, nonzero: sorted(nonzero), total: nonzero.length, outside: nonzero.filter((v) => v !== index(c)).length, centre: arrivals[index(c)] % 2 };
}

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.HEXCUBE_DEBUG.state); };
const seek = async (t) => { await D((v) => window.HEXCUBE_DEBUG.seek(v), t); return state(); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const pause = async () => { await page.locator('#play').evaluate((b) => { if (b.getAttribute('aria-pressed') === 'true') b.click(); }); await settle(page); };
const hidden = (sel) => page.locator(sel).evaluate((el) => el.hidden || !!el.closest('[hidden]'));
const text = (sel) => page.textContent(sel);

/* ---------- opening view: the shells around Kūn ---------- */
let s = await state();
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
const kun = byName('坤'), tai = byName('泰'), qian = byName('乾');
check('opens on SHELLS: the cube around Kūn, all seven shells lit, Tài selected', s.preset === 'shells' && s.scene === 'cube' && s.mode === 'layers' && s.center === index(kun) && s.sel === index(tai) && s.t === 6 && !s.playing, JSON.stringify(s).slice(0, 300));
const degree = W6.map((b) => W6.filter((c) => dist(b, c) === 1).length);
let edges = 0; for (const a of W6) for (const b of W6) if (index(a) < index(b) && dist(a, b) === 1) edges++;
check('every hexagram has 6 neighbours, and there are 192 = 6 · 2⁵ edges', eq(s.degree, degree) && degree.every((d) => d === 6) && s.edges === edges && edges === 192 && edges * 2 === degree.reduce((a, d) => a + d, 0));
check('the shells around Kūn have C(6, k) = 1, 6, 15, 20, 15, 6, 1 hexagrams', eq(s.shells, [0, 1, 2, 3, 4, 5, 6].map((k) => W6.filter((b) => dist(kun, b) === k).length)) && eq(s.shells, [0, 1, 2, 3, 4, 5, 6].map((k) => binom(6, k))), JSON.stringify(s.shells));
check('32 hexagrams lie in the even shells, 32 in the odd, and every edge joins the two', s.even === 32 && W6.filter((b) => dist(kun, b) % 2 === 0).length === 32 && W6.every((a) => W6.every((b) => dist(a, b) !== 1 || (dist(kun, a) + dist(kun, b)) % 2 === 1)));
const taiN = [0, 1, 2, 3, 4, 5].map((k) => index(flipAt(tai, k)));
check('the six neighbours of Tài are its one-line changes, and flipping line i changes the support by {i}',
  eq(s.neighbours, taiN) && eq(s.support, [1, 2, 3]) && s.supports.every((sp, k) => eq(sorted(sp), sorted([1, 2, 3].includes(k + 1) ? [1, 2, 3].filter((i) => i !== k + 1) : [1, 2, 3, k + 1]))), JSON.stringify(s.supports));
check('the readouts state the degree 6 and the 192 edges', /6/.test(await text('#roA')) && /192/.test(await text('#roKey')));
// pointer: click Qián to select it, again to clear
let pt = await D((x) => window.HEXCUBE_DEBUG.point.hexagram(x), index(qian));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking a hexagram selects it and leaves the card', s.sel === index(qian) && s.preset === null);
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking it again clears the selection', s.sel === null);
await page.click('#centerChips [data-center="63"]'); s = await state();
check('the centre chips move the centre to Qián; the shells keep their sizes', s.center === 63 && eq(s.shells, [1, 6, 15, 20, 15, 6, 1]));
check('in the shell view the centre chips show and the moving-line buttons do not', !(await hidden('#centerChips')) && (await hidden('#lineToggles')));

/* ---------- the Qián palace ---------- */
await pick('palace'); await pause(); s = await seek(7);
const walk = [qian]; for (const step of [[0], [1], [2], [3], [4], [3], [0, 1, 2]]) walk.push(step.reduce((b, k) => flipAt(b, k), walk[walk.length - 1]));
check('PALACE: the walk Qián, Gòu, Dùn, Pǐ, Guān, Bō, Jìn, Dà Yǒu, named by its trigrams', eq(s.walk, walk.map(index)) && eq(s.names, ['乾', '姤', '遁', '否', '观', '剥', '晋', '大有']) && eq(walk.map(nameOf), s.names), JSON.stringify(s.names));
check('the first six steps change one line each (edges of the cube); the returning soul changes three', walk.slice(1).map((b, i) => dist(b, walk[i])).join() === '1,1,1,1,1,1,3');
check('distance from Qián along the walk: 0, 1, 2, 3, 4, 5, 4, 1', walk.map((b) => dist(qian, b)).join() === '0,1,2,3,4,5,4,1');
const SHI = [6, 1, 2, 3, 4, 5, 4, 3];
for (const step of [0, 3, 6, 7]) {
  s = await seek(step);
  check(`step ${step}: the world line ${SHI[step]} and the response line ${SHI[step] > 3 ? SHI[step] - 3 : SHI[step] + 3} three apart`, s.step === step && s.current === index(walk[step]) && s.shi === SHI[step] && Math.abs(s.shi - s.ying) === 3 && /[1-6] \/ [1-6]/.test(await text('#roD')));
}
check('in the palace view the rail runs 0 … 7', s.max === 7);
check('PALACE plays the walk', await playsAfter(page, () => pick('palace'), () => { const d = window.HEXCUBE_DEBUG.state; return d.mode === 'palace' ? d : null; }));
await pause();

/* ---------- the partial shell ---------- */
await pick('cancel'); await pause(); s = await seek(2);
let P = partialShell(qian, [0, 1, 2]);
check('CANCEL: the three lower lines of Qián move; 9 outside + Qián itself = 10 remain mod 2', eq(s.lines, [1, 2, 3]) && s.total === 10 && s.outside === 9 && s.centreCoef === 1 && s.cancelled === 3 && eq(sorted(s.nonzero), P.nonzero) && P.total === 10, JSON.stringify([s.total, s.outside, s.centreCoef]));
check('the three two-line changes inside the lower trigram are each reached twice', [[0, 1], [0, 2], [1, 2]].every(([i, j]) => P.arrivals[index(flipAt(flipAt(qian, i), j))] === 2));
check('in the partial view the moving-line buttons show and the centre chips do not', !(await hidden('#lineToggles')) && (await hidden('#centerChips')));
// every subset S of the six lines, reached by clicking one button at a time (a Gray code)
let mask = 0b000111, allOk = true; const bad = [];
for (let g = 1; g < 64; g++) {
  const k = Math.log2(g & -g), line = k + 1;
  await page.click(`#lineToggles [data-line="${line}"]`); mask ^= 1 << k; s = await state();
  const S = [0, 1, 2, 3, 4, 5].filter((i) => (mask >> i) & 1), Q = partialShell(qian, S), n = S.length;
  const ok = eq(s.lines, S.map((i) => i + 1)) && s.total === Q.total && s.outside === Q.outside && s.centreCoef === Q.centre && eq(sorted(s.nonzero), Q.nonzero)
    && Q.outside === n * (6 - n) && Q.total === n * (6 - n) + (n % 2) && s.cancelled === binom(n, 2);
  if (!ok) { allOk = false; bad.push(S.join('')); }
}
check('every one of the 64 sets of moving lines: |outside| = s(6 − s) and the total s(6 − s) + (s mod 2), by counting arrivals', allOk, bad.slice(0, 4).join(' '));
pt = await D((i) => window.HEXCUBE_DEBUG.point.line(i), 6);
const before = (await state()).lines;
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking a one-line change on the stage toggles that line', s.lines.includes(6) !== before.includes(6) && s.preset === null);

/* ---------- the square: pairings ---------- */
await pick('pairs'); await pause(); s = await seek(1);
check('PAIRS: the square with K = “reverse, else complement”', s.scene === 'square' && s.mode === 'pairs' && s.op === 'K' && eq(s.image, W6.map((b) => index(Kk(b)))));
const pal = W6.filter((b) => eq(Zr(b), b)), anti = W6.filter((b) => eq(Zr(b), Cc(b)));
check('8 palindromes, 8 antipalindromes, 48 others in 12 orbits of four under {1, C, Z, CZ}', pal.length === 8 && anti.length === 8
  && new Set(W6.filter((b) => !pal.includes(b) && !anti.includes(b)).map((b) => Math.min(...[b, Cc(b), Zr(b), Cc(Zr(b))].map(index)))).size === 12);
for (const [op, f, fixed] of [['K', Kk, 0], ['Z', Zr, 8], ['C', Cc, 0]]) {
  await page.click(`#opChips [data-op="${op}"]`); s = await state();
  check(`${op}: the page's map is the one computed here, ${op}² = 1, with ${fixed} fixed points and ${(64 - fixed) / 2} pairs`,
    s.op === op && eq(s.image, W6.map((b) => index(f(b)))) && W6.every((b) => eq(f(f(b)), b)) && W6.filter((b) => eq(f(b), b)).length === fixed
    && s.image.every((y, x) => s.image[y] === x) && new RegExp(`^${(64 - fixed) / 2}`).test((await text('#roKey')).trim()));
}
check('the pairs alone recover each map (an involution is determined by its orbits): 64/64', /64\/64/.test(await text('#roE')));
pt = await D((x) => window.HEXCUBE_DEBUG.point.hexagram(x), index(byName('既济')));
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking a cell of the square selects it', s.sel === index(byName('既济')) && s.preset === null);

/* ---------- the square: the nuclear map ---------- */
await pick('nuclear'); await pause(); s = await seek(3);
const img = (k) => { let set = new Set(W6.map(index)); for (let i = 0; i < k; i++) set = new Set([...set].map((x) => index(Hn(W6[x])))); return sorted([...set]); };
check('NUCLEAR: H is the map computed here', eq(s.H, W6.map((b) => index(Hn(b)))));
check('|Im Hᵏ| = 64, 16, 4, 4, 4', eq(s.images.map((a) => a.length), [64, 16, 4, 4, 4]) && [0, 1, 2, 3, 4].every((k) => eq(s.images[k], img(k))));
const four = ['乾', '坤', '既济', '未济'].map((nm) => index(byName(nm)));
check('Im H² = {Qián, Kūn, Jì Jì, Wèi Jì}; each nuclear hexagram has 4 preimages', eq(img(2), sorted(four)) && img(1).every((y) => W6.filter((b) => index(Hn(b)) === y).length === 4));
const jj = byName('既济'), wj = byName('未济');
check('H fixes Qián and Kūn and swaps Jì Jì and Wèi Jì, so H³ ≠ H² and H⁴ = H²', eq(Hn(qian), qian) && eq(Hn(kun), kun) && eq(Hn(jj), wj) && eq(Hn(wj), jj)
  && W6.some((b) => !eq(Hn(Hn(Hn(b))), Hn(Hn(b)))) && W6.every((b) => eq(Hn(Hn(Hn(Hn(b)))), Hn(Hn(b)))) && /否 · 是|no · yes/.test(await text('#roD')), await text('#roD'));
check('at the third application the image is still those four', s.k === 3 && eq(s.images[3], sorted(four)));

/* ---------- the triangle ---------- */
await pick('trigrams'); await pause(); s = await seek(3);
const gen = [0, 0, 1];
check('TRIGRAMS: Gèn 001 → Qián 111 → Zhèn 100 → Gèn', s.n === 3 && s.start === index(gen) && eq(s.seq, [gen, edge(gen), edge(edge(gen)), edge(edge(edge(gen)))]) && eq(s.seq.map(str), ['001', '111', '100', '001']));
const W3 = words(3), fixed3 = W3.filter((b) => eq(edge(b), b)).map(index);
check('on the eight trigrams R fixes Kūn and Kǎn and has two three-cycles', eq(sorted(s.fixed), fixed3) && eq(fixed3.map((x) => TRIG[str(W3[x])]), ['坤', '坎']) && s.cycles.length === 2
  && s.cycles.every((c) => c.length === 3 && c.every((x, i) => index(edge(W3[x])) === c[(i + 1) % 3])));
check('R² has the orbits of R but differs from it off the fixed points', W3.filter((b) => eq(edge(edge(b)), edge(b))).length === 2);
await pick('tai'); await pause(); s = await seek(3);
check('TAI: Tài 111000 → Cuì 000110 → Gǔ 011001 → Tài', s.n === 6 && s.start === index(tai) && eq(s.seq.map(str), ['111000', '000110', '011001', '111000'])
  && eq([tai, edge(tai), edge(edge(tai))].map(nameOf), ['泰', '萃', '蛊']));
check('R³ = 1 on all 64 hexagrams (and on all 8 trigrams)', W6.every((b) => eq(edge(edge(edge(b))), b)) && W3.every((b) => eq(edge(edge(edge(b))), b)));
check('on the 64 hexagrams the page lists the fixed points and three-cycles computed here', eq(sorted(s.fixed), W6.filter((b) => eq(edge(b), b)).map(index)) && s.fixed.length + 3 * s.cycles.length === 64);
for (const k of [1, 2]) { s = await seek(k); check(`the HUD names R${k === 1 ? '' : '²'}(Tài) as ${['萃', '蛊'][k - 1]}`, (await text('#hudBig')).includes(['萃', '蛊'][k - 1])); }
s = await seek(0);
pt = await D((j) => window.HEXCUBE_DEBUG.point.top(j), 3);
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking a cell of the top row flips that line and restarts the turns', s.start === index(flipAt(tai, 3)) && s.t === 0 && eq(s.seq[1], edge(flipAt(tai, 3))) && s.preset === null);

/* ---------- the binary rows ---------- */
await pick('power'); await pause(); s = await seek(15);
check('POWER: n = 16 = 10000₂, right edge 00001, a(16) = 1', s.n === 16 && eq(s.row, [1, 0, 0, 0, 0]) && eq(s.edge, edge([1, 0, 0, 0, 0])) && str(s.edge) === '00001' && s.a === 1);
const avals = Array.from({ length: 64 }, (_, i) => aOf(i + 1));
check('a(n) for n = 1 … 64 is the value computed here', eq(s.values, avals));
check('a(n) = 1 exactly at the powers of 2: 1, 2, 4, 8, 16, 32, 64', avals.map((v, i) => (v === 1 ? i + 1 : 0)).filter(Boolean).join() === '1,2,4,8,16,32,64');
pt = await D((n) => window.HEXCUBE_DEBUG.point.n(n), 12);
await page.mouse.click(pt.x, pt.y); s = await state();
check('clicking the strip picks n', s.n === 12 && s.a === aOf(12) && s.a !== 1);

/* ---------- scenes, keys, rail ---------- */
await page.keyboard.press('1'); s = await state();
check('key 1 opens the cube', s.scene === 'cube');
await page.keyboard.press('2'); s = await state();
check('key 2 opens the square', s.scene === 'square');
await page.click('#sceneChips [data-scene="triangle"]'); s = await state();
check('the scene chips open the triangle with its own rail', s.scene === 'triangle' && s.max === (s.mode === 'binary' ? 63 : 3));
await page.click('#tmodeChips [data-tmode="six"]'); s = await state();
check('the six-line view runs R three times', s.mode === 'six' && s.max === 3);
await page.click('#wordChips [data-word="21"]'); s = await state();
check('the word chips start from Jì Jì', s.start === index(jj));
await seek(0); await page.keyboard.press('ArrowRight'); s = await state();
check('→ applies R once', s.t === 1);
await page.click('#rew'); s = await state();
check('⏮ returns to the start', s.t === 0 && !s.playing);
await page.locator('#stage').focus();
await page.keyboard.press(' ');
check('Space plays the turns', await until(page, () => window.HEXCUBE_DEBUG.state.t > 0));
await pause();
await page.keyboard.press('1'); await page.click('#modeChips [data-mode="partial"]'); s = await state();
check('the mode chips open the partial shell with a rail of two steps', s.mode === 'partial' && s.max === 2);

/* ---------- the stills of the cited cards ---------- */
const STILLS = {
  shells: (x) => x.mode === 'layers' && x.t === 6 && x.center === 0 && x.sel === index(tai),
  palace: (x) => x.mode === 'palace' && x.step === 7 && x.current === index(walk[7]),
  cancel: (x) => x.mode === 'partial' && x.t === 2 && x.total === 10,
  pairs: (x) => x.mode === 'pairs' && x.op === 'K' && x.t === 1,
  nuclear: (x) => x.mode === 'nuclear' && x.k === 3,
  trigrams: (x) => x.mode === 'three' && x.k === 3 && x.start === index(gen),
  tai: (x) => x.mode === 'six' && x.k === 3 && x.start === index(tai),
  power: (x) => x.mode === 'binary' && x.n === 16 && x.a === 1
};
for (const [card, ok] of Object.entries(STILLS)) for (const lang of ['zh', 'en']) {
  const p = await openStill(T, BOOK, ID, card, lang);
  const x = await p.evaluate(() => window.HEXCUBE_DEBUG.state);
  check(`still of ${card} (${lang}) shows the frame its caption describes`, ok(x) && !x.playing, JSON.stringify(x).slice(0, 200));
  await p.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
