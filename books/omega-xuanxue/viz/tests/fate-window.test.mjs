#!/usr/bin/env node
// Browser regression suite for FATE//WINDOW (books/omega-xuanxue/viz/fate-window/):
//   node books/omega-xuanxue/viz/tests/fate-window.test.mjs        (or node tools/node/viz-test.mjs omega-xuanxue)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.FW_DEBUG and checks every claim against an independent computation written here: the four symbols as the
// two-bit Gray code (the page counts 0 … 3 round a cycle), the fibres of a window and the kernel inclusion by comparing
// all pairs of states (the page groups by word), all sixteen readouts reached by clicking the table, the expected
// losses in exact integers at p = i / 20 (the page uses floating point and a linear solve), and the moral-luck
// witnesses by comparing pairs against a factor built by grouping on conduct.
import { session, stageFirstChecks, settle, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-xuanxue', ID = 'fate-window';

/* ---------- independent implementation ---------- */
// the four symbols as two-bit codes in the order of the cycle: old yin 00 → young yang 01 → old yang 11 → young yin 10
const gray = (i) => i ^ (i >> 1);
const CODES = [0, 1, 2, 3].map(gray), ungray = (c) => CODES.indexOf(c);   // [0b00, 0b01, 0b11, 0b10]
/** One step of the cycle on the codes themselves: flip the low bit when the parity is even, else the high bit. */
const stepCode = (c) => (((c & 1) ^ (c >> 1)) === 0 ? c ^ 1 : c ^ 2);
/** The window W_n of state x (a cycle index) under readout q (indexed by cycle index), by following codes. */
function windowOf(q, x, n) { const w = []; let c = CODES[x]; for (let i = 0; i <= n; i++) { w.push(q[ungray(c)]); c = stepCode(c); } return w; }
const nextBeat = (q, x, n) => { let c = CODES[x]; for (let i = 0; i <= n; i++) c = stepCode(c); return q[ungray(c)]; };
/** Number of fibres of W_n: count distinct words. Decides: every pair with equal windows has equal next beats. */
function windowFacts(q, n) {
  const words = [0, 1, 2, 3].map((x) => windowOf(q, x, n).join(''));
  let decides = true;
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (words[x] === words[y] && nextBeat(q, x, n) !== nextBeat(q, y, n)) decides = false;
  let first = null; for (let m = 3; m >= 0; m--) if (new Set([0, 1, 2, 3].map((x) => windowOf(q, x, m).join(''))).size === 4) first = m;
  return { count: new Set(words).size, decides, first, words };
}
// expected losses at p = i / 20, times 20, in integers: (20 − i) · L[a][fair] + i · L[a][hard]
const E20 = (L, a, i) => (20 - i) * L[a][0] + i * L[a][1];
const opt20 = (L, i) => { const d = E20(L, 0, i) - E20(L, 1, i); return d === 0 ? [0, 1] : d < 0 ? [0] : [1]; };
const BOOKT = { A: [[1, 1], [0, 5]], B: [[4, 1], [0, 2]] }, LEANT = { A: [[0, 0], [1, 1]], B: [[1, 1], [0, 0]] };
// Mencius: h11, h10, h01, h00 with conduct c = first digit
const HC = [1, 1, 0, 0], HID = ['h11', 'h10', 'h01', 'h00'];
function luckFacts(v) {
  const wit = []; for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) if (HC[i] === HC[j] && v[i] !== v[j]) wit.push(`${HID[i]},${HID[j]}`);
  const by = {}; let ok = true; v.forEach((x, i) => { if (HC[i] in by && by[HC[i]] !== x) ok = false; by[HC[i]] = x; });
  return { witnesses: wit.sort(), factor: ok ? { 1: by[1], 0: by[0] } : null };
}
const CJK = /[　-〿㐀-鿿＀-￯]/;

const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page);
const st = async () => { await settle(page); return page.evaluate(() => window.FW_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page); };
const seek = async (t) => { await page.evaluate((v) => window.FW_DEBUG.seek(v), t); return st(); };
const at = (pt) => page.mouse.click(pt.x, pt.y);
const shiftAt = async (pt) => { await page.keyboard.down('Shift'); await page.mouse.click(pt.x, pt.y); await page.keyboard.up('Shift'); };

check('the Gray-code model has the four symbols in cycle order 00, 01, 11, 10, and the step goes round it', JSON.stringify(CODES) === '[0,1,3,2]' && [0, 1, 2, 3].every((x) => stepCode(CODES[x]) === CODES[(x + 1) % 4]));
let s = await st();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on SAME-OMEN: the decision scene, the book\'s tables, p = 1/3, at rest', s.preset === 'opposite' && s.scene === 'decide' && s.loss === 'book' && Math.abs(s.p - 1 / 3) < 1e-12 && !s.playing, JSON.stringify({ p: s.preset, sc: s.scene, t: s.p }));

/* ---------- scene window ---------- */
await pick('now'); s = await st();
const Q0 = [0, 1, 1, 0];
check('NOW-ONLY: the window scene at n = 0 with q = (0, 1, 1, 0)', s.scene === 'window' && s.k === 0 && JSON.stringify(s.q) === JSON.stringify(Q0));
let f = windowFacts(Q0, 0);
check('NOW-ONLY: 2 fibres and the next beat is not decided (independent pairs)', s.fibres.length === f.count && f.count === 2 && s.decides === f.decides && f.decides === false, JSON.stringify(s.fibres));
check('NOW-ONLY: old yin and young yin read 0 now but 1 and 0 one beat later',
  windowOf(Q0, 0, 0)[0] === 0 && windowOf(Q0, 3, 0)[0] === 0 && nextBeat(Q0, 0, 0) === 1 && nextBeat(Q0, 3, 0) === 0
  && s.fibres.some((x) => x.word === '0' && JSON.stringify([...x.states].sort()) === '[0,3]' && JSON.stringify(x.next) === '[0,1]'));
check('the page\'s windows W_3 of the four states agree with the Gray-code model', JSON.stringify(s.windows) === JSON.stringify([0, 1, 2, 3].map((x) => windowOf(Q0, x, 3))), JSON.stringify(s.windows));
await pick('window'); s = await st();
f = windowFacts(Q0, 1);
check('TWO-BEATS: W_1 has four fibres and decides the next beat', s.k === 1 && s.fibres.length === 4 && f.count === 4 && s.decides && f.decides);
const dec = Object.fromEntries(s.fibres.map((x) => [x.word, x.next[0]]));
check('TWO-BEATS: the decoding table is f(a, b) = 1 − a, checked state by state', [0, 1, 2, 3].every((x) => { const w = windowOf(Q0, x, 1); return dec[w.join('')] === nextBeat(Q0, x, 1) && dec[w.join('')] === 1 - w[0]; }), JSON.stringify(dec));
check('TWO-BEATS: the shortest separating window is W_1', s.firstSeparating === 1 && f.first === 1);
for (const n of [2, 3]) { s = await seek(n); f = windowFacts(Q0, n); check(`W_${n}: ${f.count} fibres, decides ${f.decides}`, s.fibres.length === f.count && s.decides === f.decides); }
const ro = await page.textContent('#ro');
check('readouts name the fibres and the decoding table', /4 \/ 4/.test(ro) && /01 → 1/.test(ro) && /11 → 0/.test(ro), ro.slice(0, 200));

// all sixteen readouts, one click apart (a Gray code over the four bits), each checked for n = 0 … 3
await seek(0);
let q = Q0.slice(), bad = [], visited = new Set();
for (let g = 0; g < 16; g++) {
  const target = gray(g), want = [0, 1, 2, 3].map((x) => (target >> x) & 1);
  for (let x = 0; x < 4; x++) if (want[x] !== q[x]) {   // click the cell at beat 0 of the row showing state x
    const order = await page.evaluate(() => window.FW_DEBUG.order());
    const pt = await page.evaluate((r) => window.FW_DEBUG.windowCell(r, 0), order.indexOf(x));
    await at(pt); q[x] = want[x];
  }
  s = await st();
  if (JSON.stringify(s.q) !== JSON.stringify(q)) { bad.push(`q ${s.q} ≠ ${q}`); continue; }
  visited.add(q.join(''));
  for (const n of [0, 1, 2, 3]) {
    s = await seek(n); f = windowFacts(q, n);
    if (s.fibres.length !== f.count || s.decides !== f.decides || s.firstSeparating !== f.first) bad.push(`q ${q} n ${n}: ${s.fibres.length}/${f.count} ${s.decides}/${f.decides} ${s.firstSeparating}/${f.first}`);
    // the kernel inclusion: decides ⇔ ker W_n ⊆ ker(next beat), and then the page's decoder reproduces the next beat
    if (s.decides) { const d = Object.fromEntries(s.fibres.map((x) => [x.word, x.next[0]])); if (![0, 1, 2, 3].every((x) => d[f.words[x]] === nextBeat(q, x, n))) bad.push(`decoder q ${q} n ${n}`); }
  }
  await seek(0);
}
check('all 16 readouts by clicking the table: fibres, decision and shortest separating window agree for n = 0 … 3', bad.length === 0 && visited.size === 16, bad.slice(0, 3).join(' | '));
check('a constant readout never separates, yet always decides', windowFacts([1, 1, 1, 1], 3).first === null && [0, 1, 2, 3].every((n) => windowFacts([0, 0, 0, 0], n).decides));
s = await st();
check('clicking the table leaves the card', s.preset === null);
await page.click('#qReset'); s = await st();
check('the reset button restores q = (0, 1, 1, 0)', JSON.stringify(s.q) === JSON.stringify(Q0));
check('Space plays the window after the reset button', await playsAfter(page, () => page.keyboard.press('Space')));
await page.keyboard.press('Space').catch(() => {});

/* ---------- scene decide ---------- */
await pick('opposite'); s = await st();
const i3 = (x) => x * 3;   // at p = 1/3 compare 3 · E: (2 · fair + 1 · hard)
const E3 = (L, a) => 2 * L[a][0] + L[a][1];
check('SAME-OMEN: E values at p = 1/3 are A 1, 5/3 and B 3, 2/3', Math.abs(s.expected.A[0] - 1) < 1e-12 && Math.abs(s.expected.A[1] - 5 / 3) < 1e-12 && Math.abs(s.expected.B[0] - 3) < 1e-12 && Math.abs(s.expected.B[1] - 2 / 3) < 1e-12, JSON.stringify(s.expected));
check('SAME-OMEN: times 3 these are the book\'s 3 < 5 and 2 < 9', E3(BOOKT.A, 0) === 3 && E3(BOOKT.A, 1) === 5 && E3(BOOKT.B, 1) === 2 && E3(BOOKT.B, 0) === 9 && Math.abs(i3(s.expected.A[1]) - 5) < 1e-9);
check('SAME-OMEN: the unique optima are opposite, A false and B true', JSON.stringify(s.optimal) === '{"A":[0],"B":[1]}');
check('switching points 1/5 for A and 4/5 for B (exact: E20 ties at i = 4 and i = 16)', Math.abs(s.switches.A - 0.2) < 1e-12 && Math.abs(s.switches.B - 0.8) < 1e-12 && opt20(BOOKT.A, 4).length === 2 && opt20(BOOKT.B, 16).length === 2);
check('the opposite interval is (1/5, 4/5)', s.opposite.length === 1 && Math.abs(s.opposite[0][0] - 0.2) < 1e-12 && Math.abs(s.opposite[0][1] - 0.8) < 1e-12, JSON.stringify(s.opposite));
let mism = [];
for (let i = 0; i <= 20; i++) { s = await seek(i / 20); for (const w of ['A', 'B']) if (JSON.stringify(s.optimal[w]) !== JSON.stringify(opt20(BOOKT[w], i))) mism.push(`${w} ${i}/20: ${s.optimal[w]} vs ${opt20(BOOKT[w], i)}`); }
check('the book\'s tables: optima at p = 0, 1/20, …, 1 agree with exact integer arithmetic (ties included)', mism.length === 0, mism.slice(0, 3).join(' | '));
await pick('agree'); s = await st();
check('HARD-YEAR: p = 0.9, both hold back (A 1 < 4.5, B 1.3 < 1.8)', Math.abs(s.p - 0.9) < 1e-12 && JSON.stringify(s.optimal) === '{"A":[0],"B":[0]}' && E20(BOOKT.A, 0, 18) < E20(BOOKT.A, 1, 18) && E20(BOOKT.B, 0, 18) < E20(BOOKT.B, 1, 18) && Math.abs(s.expected.B[0] - 1.3) < 1e-9);
check('ANY-OMEN plays p across [0, 1]', await playsAfter(page, () => pick('any')));
s = await seek(1);
check('ANY-OMEN: Lean\'s outcome-independent losses', s.loss === 'lean' && JSON.stringify(s.tables) === JSON.stringify(LEANT));
mism = [];
for (let i = 0; i <= 20; i++) { s = await seek(i / 20); if (JSON.stringify(s.optimal) !== '{"A":[0],"B":[1]}' || JSON.stringify(opt20(LEANT.A, i)) !== '[0]' || JSON.stringify(opt20(LEANT.B, i)) !== '[1]') mism.push(i); }
check('Lean\'s losses: unique optima false and true at every p = i / 20', mism.length === 0, mism.join(','));
check('Lean\'s losses: opposite on all of [0, 1], closed', s.opposite.length === 1 && s.opposite[0][0] === 0 && s.opposite[0][1] === 1 && /0 ≤ p ≤ 1/.test(await page.textContent('#ro')));
// editing a table
await page.click('[data-loss="book"]'); s = await seek(0.5);
check('the loss chips switch to the book\'s tables and leave the card', s.loss === 'book' && s.preset === null);
await at(await page.evaluate(() => window.FW_DEBUG.lossCell('A', 1, 1))); s = await st();
check('clicking A\'s (expand, hard) cell raises 5 to 6; the switching point moves to 1/6 and the chips release', s.tables.A[1][1] === 6 && s.loss === null && Math.abs(s.switches.A - 1 / 6) < 1e-12 && (await page.$$('#lossChips [aria-pressed="true"]')).length === 0, JSON.stringify(s.tables.A));
mism = []; const edited = { A: [[1, 1], [0, 6]], B: BOOKT.B };
for (const i of [0, 3, 4, 5, 10, 16, 17, 20]) { s = await seek(i / 20); for (const w of ['A', 'B']) if (JSON.stringify(s.optimal[w]) !== JSON.stringify(opt20(edited[w], i))) mism.push(`${w} ${i}`); }
check('the edited tables: optima agree with exact arithmetic', mism.length === 0, mism.join(','));
await shiftAt(await page.evaluate(() => window.FW_DEBUG.lossCell('A', 1, 1))); s = await st();
check('Shift-click takes it back to 5', s.tables.A[1][1] === 5 && Math.abs(s.switches.A - 0.2) < 1e-12);

/* ---------- scene control ---------- */
check('MORAL-LUCK plays the six pairs', await playsAfter(page, () => pick('luck')));
s = await seek(6);
let lf = luckFacts([10, -5, 8, -10]);
check('MORAL-LUCK: values +10, −5, +8, −10; witnesses (h11, h10) and (h01, h00) by pairs', JSON.stringify(s.values) === '[10,-5,8,-10]' && JSON.stringify(s.witnesses.map((w) => w.join(',')).sort()) === JSON.stringify(lf.witnesses) && lf.witnesses.length === 2, JSON.stringify(s.witnesses));
check('MORAL-LUCK: no factor ē, and none by grouping on conduct', s.factor === null && lf.factor === null);
s = await seek(1);
check('after one pair the page has checked (h11, h10) only', JSON.stringify(s.checked) === '[["h11","h10"]]');
await pick('yi'); s = await seek(6);
lf = luckFacts([1, 1, 0, 0]);
check('RIGHTEOUS: no witness, ē(1) = 1 and ē(0) = 0', s.witnesses.length === 0 && JSON.stringify(s.factor) === JSON.stringify({ 0: 0, 1: 1 }) && JSON.stringify(lf.factor) === JSON.stringify({ 0: 0, 1: 1 }));
await shiftAt(await page.evaluate(() => window.FW_DEBUG.history(1))); s = await st();
lf = luckFacts([1, 0, 0, 0]);
check('Shift-click on h10 gives 1, 0, 0, 0: the witness (h11, h10) and no ē', JSON.stringify(s.values) === '[1,0,0,0]' && s.factor === null && JSON.stringify(s.witnesses) === '[["h11","h10"]]' && JSON.stringify(lf.witnesses) === '["h11,h10"]' && s.preset === null && s.ev === null);
// a walk of edits: factor exists ⇔ no witness, and the factor's values are the fibre values
let v = [1, 0, 0, 0]; mism = [];
for (const [i, d] of [[0, -1], [3, 1], [2, 1], [1, 1], [3, -1], [3, -1], [2, -1], [0, 1], [1, 1], [0, 1]]) {
  const pt = await page.evaluate((j) => window.FW_DEBUG.history(j), i);
  if (d > 0) await at(pt); else await shiftAt(pt);
  v[i] = Math.max(-10, Math.min(10, v[i] + d)); s = await st(); lf = luckFacts(v);
  if (JSON.stringify(s.values) !== JSON.stringify(v) || JSON.stringify(s.factor) !== JSON.stringify(lf.factor) || JSON.stringify(s.witnesses.map((w) => w.join(',')).sort()) !== JSON.stringify(lf.witnesses) || (s.factor === null) !== (lf.witnesses.length > 0)) mism.push(`${v}`);
}
check('ten edits: the factor and the witnesses agree with the independent check, and ē exists ⇔ no witness', mism.length === 0, mism.join(' | '));
await page.click('[data-ev="lu"]'); s = await st();
check('the evaluation chips restore the worldly values', JSON.stringify(s.values) === '[10,-5,8,-10]' && s.ev === 'lu');

/* ---------- keys and scene chips ---------- */
await page.keyboard.press('1'); s = await st();
check('key 1: the window scene at n = 1', s.scene === 'window' && s.k === 1);
await page.keyboard.press('3'); s = await st();
check('key 3: the control scene with all six pairs', s.scene === 'control' && s.k === 6);
await page.click('[data-scene="decide"]'); s = await st();
check('the scene chips open the decision scene at p = 1/3', s.scene === 'decide' && Math.abs(s.p - 1 / 3) < 1e-12);
check('Space plays the prediction', await playsAfter(page, () => page.keyboard.press('Space')));
await page.keyboard.press('Space').catch(() => {});

/* ---------- English ---------- */
const en = await T.open(BOOK, ID, '?lang=en&preset=opposite');
await en.evaluate(() => document.fonts && document.fonts.ready); await settle(en);
const roEn = await en.textContent('#ro');
check('English readouts of SAME-OMEN: opposite, 0.200 < p < 0.800, 3 < 5 and 2 < 9', /opposite/.test(roEn) && /0\.200 < p < 0\.800/.test(roEn) && /A: 3 < 5 · B: 2 < 9/.test(roEn), roEn.slice(0, 200));
let cjk = [];
for (const card of ['now', 'window', 'opposite', 'any', 'luck', 'yi']) {
  await en.click(`[data-preset="${card}"]`); await settle(en);
  await en.evaluate(() => { const b = document.querySelector('#play'); if (b.getAttribute('aria-pressed') === 'true') b.click(); });
  const words = await en.evaluate(() => ['hudBig', 'hudSub', 'ro', 'roNote', 'pTitle', 'pMeta', 'legend', 'presetNote', 'tau', 'pillA', 'pillB'].map((id) => document.getElementById(id).textContent).join(' | '));
  if (CJK.test(words)) cjk.push(`${card}: ${words.match(CJK)[0]}`);
}
check('English: the HUD, readouts, notes, legend and strip of every scene carry no CJK', cjk.length === 0, cjk.join(' | '));
await en.context().close();

/* ---------- the stills the chapters cite ---------- */
for (const lang of ['zh', 'en']) {
  for (const [card, test] of [
    ['now', (x) => x.scene === 'window' && x.k === 0 && x.fibres.length === 2],
    ['window', (x) => x.scene === 'window' && x.k === 1 && x.fibres.length === 4],
    ['opposite', (x) => x.scene === 'decide' && Math.abs(x.p - 1 / 3) < 1e-12 && x.loss === 'book'],
    ['agree', (x) => x.scene === 'decide' && Math.abs(x.p - 0.9) < 1e-12],
    ['any', (x) => x.scene === 'decide' && x.loss === 'lean' && x.p === 1],
    ['luck', (x) => x.scene === 'control' && x.k === 6 && x.ev === 'lu' && x.witnesses.length === 2],
    ['yi', (x) => x.scene === 'control' && x.k === 6 && x.ev === 'yi' && x.witnesses.length === 0]
  ]) {
    const p = await openStill(T, BOOK, ID, card, lang), x = await p.evaluate(() => window.FW_DEBUG.state);
    check(`still ${card} (${lang}): the cited frame, at rest`, test(x) && !x.playing, JSON.stringify({ scene: x.scene, k: x.k, p: x.p }));
    await p.context().close();
  }
}

check('no page error, console error or failed request', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
