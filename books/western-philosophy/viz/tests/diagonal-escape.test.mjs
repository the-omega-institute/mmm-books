#!/usr/bin/env node
// Browser regression suite for DIAGONAL//ESCAPE (books/western-philosophy/viz/diagonal-escape/):
//   node books/western-philosophy/viz/tests/diagonal-escape.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.DE_DEBUG and checks every claim against an independent computation written here: catalogs as strings of
// T and F enumerated by recursion (the page encodes them as bits), rows compared as whole strings, the answerable
// questions of a readout as unions of its fibers (the page tests the four preimages), and the flip of a predicate as
// a permutation of a string.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'diagonal-escape';

/* ---------- independent implementation ---------- */
const neg = (c) => (c === 'T' ? 'F' : 'T'), same = (c) => c;
const twistOf = (name) => (name === 'not' ? neg : same);
/** The twisted diagonal of a catalog given as strings: character i of row i, twisted. */
const diag = (rows, tw) => rows.map((r, i) => tw(r[i])).join('');
/** The rows (indices) equal to the twisted diagonal. */
const listing = (rows, tw) => { const d = diag(rows, tw); return rows.map((r, i) => (r === d ? i : -1)).filter((i) => i >= 0); };
/** Every string of length m over {F, T}, by recursion. */
const strings = (m) => (m === 0 ? [''] : strings(m - 1).flatMap((s) => [s + 'F', s + 'T']));
/** The catalogs of size n as arrays of n row strings. */
const catalogs = (n) => strings(n * n).map((s) => Array.from({ length: n }, (_, i) => s.slice(i * n, i * n + n)));
/** The page's index of a catalog: cell (i, j) is bit i·n + j. */
const indexOf = (rows) => rows.join('').split('').reduce((k, c, p) => k + (c === 'T' ? 2 ** p : 0), 0);
/** The four decoders as (δ(F), δ(T)), and the semantic diagonal ¬δ(L(δ)) for a coordinate string L. */
const DEC = ['FF', 'FT', 'TF', 'TT'];
const semDiag = (L, tw) => DEC.map((dl, i) => tw(dl[L[i] === 'T' ? 1 : 0])).join('');
/** Whether a question (string over the four decoders) is a union of fibers of L: some k with q(δ) = k(L(δ)). */
const answerable = (L, q) => ['FF', 'FT', 'TF', 'TT'].some((k) => DEC.every((_, i) => q[i] === k[L[i] === 'T' ? 1 : 0]));
/** The flip scene: f = (x₀ x₁)(x₂ x₃) as a permutation; a predicate is a string of four T/F. */
const PERM = [1, 0, 3, 2];
const moved = (X) => PERM.map((_, y) => X[PERM.indexOf(y)]).join('');      // the value at y after carrying x to f(x)
const complement = (X) => X.split('').map(neg).join('');
const flips = (X) => X.split('').every((c, x) => X[PERM[x]] === neg(c));
const xorOf = (A, B) => A.split('').map((c, i) => (c === B[i] ? 'F' : 'T')).join('');

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.DE_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const toEnd = async () => { await D(() => window.DE_DEBUG.seek(window.DE_DEBUG.state.max)); return state(); };
const set = async (o) => { await D((v) => window.DE_DEBUG.set(v), o); return state(); };
const clickAt = async (pt) => { await page.mouse.click(pt.x, pt.y); await settle(page, 60); };

/* ---------- opening view and the cards ---------- */
let st = await state();
check('opens on the card TABLE-2×2, finished: rows TF, TT and d = FF', st.preset === 'table2' && st.scene === 'table' && st.rows.join() === 'TF,TT' && st.d === 'FF' && st.t === st.max && !st.playing, JSON.stringify(st));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
check('TABLE-2×2: d = (F, F) as computed here, it differs from row i at column i, and no row lists it',
  diag(['TF', 'TT'], neg) === 'FF' && st.d === 'FF' && st.differ.every(Boolean) && st.captured.length === 0 && listing(['TF', 'TT'], neg).length === 0);
check('TABLE-2×2: d differs from row a₀ in 1 cell and from row a₁ in 2', JSON.stringify(st.hamming) === '[1,2]');
check('a card that plays runs its rail when clicked', await playsAfter(page, () => page.click('[data-preset="table2"]'), () => window.DE_DEBUG.state));
st = await toEnd();
check('the rail ends on the verdict, with the HUD naming d', /\(F, F\)/.test(st.hud[1]) && /没有/.test(st.hud[1]), st.hud[1]);

await pick('landing'); st = await toEnd();
check('LANDING: f = id, rows TF, FF: d = TF lists row a₀, and its diagonal cell T is a fixed point of id',
  st.twist === 'id' && st.d === diag(['TF', 'FF'], same) && JSON.stringify(st.captured) === JSON.stringify(listing(['TF', 'FF'], same)) && st.captured.join() === '0' && st.landing);
await pick('cantor3'); st = await toEnd();
check('CANTOR-3: histories TFT, FFT, TTT give the anti-stream FTF, and it differs from history h at step h',
  st.d === 'FTF' && diag(['TFT', 'FFT', 'TTT'], neg) === 'FTF' && st.differ.every(Boolean) && st.captured.length === 0 && st.labels === 'stream');
await pick('evaluator'); st = await toEnd();
check('EVALUATOR: E(F) = δ₁ = FT, E(T) = δ₃ = TT, and d = TF = δ₂ is neither', st.rows.join() === 'FT,TT' && st.d === 'TF' && DEC[2] === st.d && !st.rows.includes(st.d));
await pick('tarski'); st = await toEnd();
check('TARSKI: L(δ) = δ(T) gives ¬δ(L(δ)) = TFFF, and the fiber L = F ({δ₀, δ₂}) holds T and F',
  st.mode === 'pointer' && st.L === 'FTFT' && st.d === semDiag('FTFT', neg) && st.d === 'TFFF' && st.fibers[0].at.join() === '0,2' && st.fibers[0].vals === 'TF' && st.fibers[0].mixed && st.answerable === false);
await pick('census'); st = await toEnd();
check('ALL-16: every one of the 16 catalogs of size 2 is checked and none lists its d', st.scene === 'census' && st.census.N === 16 && st.census.checked === 16 && st.census.listed === 0
  && catalogs(2).every((g) => listing(g, neg).length === 0));
await pick('fixed'); st = await toEnd();
const fixed2 = catalogs(2).filter((g) => listing(g, same).length > 0).length;
check('FIXED-POINT: with the identity 12 of the 16 catalogs list d, as counted here', st.census.total === 12 && fixed2 === 12 && st.census.listed === 12, `${st.census.total} / ${fixed2}`);
await pick('orbits'); st = await toEnd();
check('ORBITS: S_P = {x₀, x₂} and S_Q = {x₀, x₃} flip, are transversals, land on their complements, and P ⊕ Q stays',
  st.flip.P === 'TFTF' && st.flip.Q === 'TFFT' && st.flip.pFlip && st.flip.qFlip && st.flip.pTransversal && st.flip.qTransversal && st.flip.pImageIsCompl && st.flip.qImageIsCompl && st.flip.xorInvariant
  && moved('TFTF') === complement('TFTF') && moved('TFFT') === complement('TFFT') && moved(xorOf('TFTF', 'TFFT')) === xorOf('TFTF', 'TFFT') && st.flip.xor === 'FFTT');
await pick('notflip'); st = await toEnd();
check('NOT-A-CUT: S_P = {x₀, x₁} does not flip and lands on itself; P ⊕ Q moves', !st.flip.pFlip && !st.flip.pTransversal && !st.flip.pImageIsCompl && !st.flip.xorInvariant
  && moved('TTFF') === 'TTFF' && moved(xorOf('TTFF', 'TFFT')) !== xorOf('TTFF', 'TFFT'));

/* ---------- every catalog: the census of the page against brute force, for both twists ---------- */
for (const tw of ['not', 'id']) for (const n of [1, 2, 3]) {
  await page.click(`#sceneChips [data-scene="table"]`); await set({ rows: catalogs(n)[0], twist: tw, mode: 'diag' });
  await page.click(`#sceneChips [data-scene="census"]`); await settle(page, 60);
  const list = await D(() => window.DE_DEBUG.censusList()), mine = catalogs(n);
  const bad = mine.find((g) => (list[indexOf(g)] >= 0) !== (listing(g, twistOf(tw)).length > 0) || (list[indexOf(g)] >= 0 && list[indexOf(g)] !== listing(g, twistOf(tw))[0]));
  const count = mine.filter((g) => listing(g, twistOf(tw)).length > 0).length;
  st = await toEnd();
  check(`census n = ${n}, f = ${tw}: all ${mine.length} catalogs agree with brute force (${count} list d)`, list.length === mine.length && !bad && st.census.total === count && (tw === 'id' || count === 0), bad ? bad.join('/') : '');
}
// landing: in every catalog with the identity, a listing row has its diagonal cell fixed (trivially), and with
// negation no row ever lists d, so the landing never has to happen: check every 3 × 3 catalog on the page
let landOK = true;
for (const g of catalogs(3).filter((_, q) => q % 37 === 0)) {
  for (const tw of ['not', 'id']) { const s = await set({ rows: g, twist: tw, mode: 'diag' }); if (s.d !== diag(g, twistOf(tw)) || JSON.stringify(s.captured) !== JSON.stringify(listing(g, twistOf(tw))) || !s.landing || (tw === 'not' && s.captured.length)) { landOK = false; break; } }
  if (!landOK) break;
}
check('sampled 3 × 3 catalogs: d, the listing rows and the landing agree with the computation here', landOK);

/* ---------- every latent coordinate L: the semantic diagonal is never answerable with negation ---------- */
await page.click('#modeChips [data-mode="pointer"]'); await settle(page, 60);
let semOK = true, idAnswerable = 0;
for (const L of strings(4)) for (const tw of ['not', 'id']) {
  const s = await set({ L, twist: tw, mode: 'pointer' }), q = semDiag(L, twistOf(tw)), mine = answerable(L, q);
  if (tw === 'id' && mine) idAnswerable++;
  if (s.d !== q || s.answerable !== mine || (tw === 'not' && mine)) { semOK = false; break; }
}
check('all 16 latent coordinates L: ¬δ(L(δ)) is never a union of fibers of L; the page agrees for ¬ and for id', semOK, `id answerable: ${idAnswerable}`);

/* ---------- every pair of predicates on the flip scene ---------- */
await page.click('#sceneChips [data-scene="flip"]'); await settle(page, 60);
let flipOK = true, flipBad = '';
for (const Pp of strings(4)) for (const Qq of strings(4)) {
  if ((Pp + Qq).split('').reduce((h, c) => h * 3 + (c === 'T' ? 1 : 2), 7) % 5) continue;     // a fifth of the 256 pairs, spread out
  const s = (await set({ P: Pp, Q: Qq })).flip, x = xorOf(Pp, Qq);
  const ok = s.pFlip === flips(Pp) && s.pTransversal === s.pFlip && (!s.pFlip || moved(Pp) === complement(Pp)) && s.pImageIsCompl === (moved(Pp) === complement(Pp))
    && s.qFlip === flips(Qq) && s.xor === x && s.xorInvariant === (moved(x) === x) && (!(flips(Pp) && flips(Qq)) || s.xorInvariant);
  if (!ok) { flipOK = false; flipBad = `${Pp} ${Qq} ${JSON.stringify(s)}`; break; }
}
const flipPairs = strings(4).filter(flips);
check('flip: PropFlip ⇔ transversal, transversal ⇒ f(S) = Sᶜ, both flip ⇒ P ⊕ Q invariant, on sampled pairs', flipOK, flipBad);
check('flip: exactly 4 of the 16 predicates flip (one state from each orbit)', flipPairs.length === 4 && flipPairs.every((X) => (X[0] !== X[1]) && (X[2] !== X[3])));

/* ---------- controls ---------- */
await pick('table2');
let pt = await D(() => window.DE_DEBUG.point.cell(0, 1));
await clickAt(pt); st = await state();
check('clicking a catalog cell rewrites it and leaves the card', st.rows.join() === 'TT,TT' && st.preset === null && st.d === diag(['TT', 'TT'], neg));
await page.click('#sizeChips [data-size="3"]'); st = await state();
check('the size chip makes a 3 × 3 catalog that keeps the old cells', st.n === 3 && st.rows.length === 3 && st.rows[0].startsWith('TT') && st.rows[1].startsWith('TT') && st.d === diag(st.rows, neg));
await page.click('#twistChips [data-twist="id"]'); st = await state();
check('the twist chip switches f to the identity and the verdict follows', st.twist === 'id' && st.d === diag(st.rows, same) && JSON.stringify(st.captured) === JSON.stringify(listing(st.rows, same)));
await page.click('#random'); st = await state();
check('Random draws a new 3 × 3 catalog and recomputes d', st.n === 3 && st.d === diag(st.rows, same));
await pick('tarski'); pt = await D(() => window.DE_DEBUG.point.L(1));
await clickAt(pt); st = await state();
check('clicking the column L(δ) rewrites the latent coordinate', st.L === 'FFFT' && st.d === semDiag('FFFT', neg) && st.answerable === false);
await pick('census'); pt = await D(() => window.DE_DEBUG.point.tile(5));
await clickAt(pt); st = await state();
const tile5 = catalogs(2).find((g) => indexOf(g) === 5);
check('clicking a census tile puts that catalog on the stage', st.scene === 'table' && st.mode === 'diag' && st.rows.join() === tile5.join() && st.d === diag(tile5, neg), `${st.rows} vs ${tile5}`);
await pick('orbits'); pt = await D(() => window.DE_DEBUG.point.state('Q', 2));
await clickAt(pt); st = await state();
check('clicking a state in the Q panel toggles it in Q', st.flip.Q === 'TFTT' && !st.flip.qFlip && st.flip.P === 'TFTF');
await page.click('#sceneChips [data-scene="table"]'); st = await state();
check('the scene chips switch the scene', st.scene === 'table');
await page.keyboard.press('3'); st = await state();
check('key 3 opens the flip scene', st.scene === 'flip');

/* ---------- the keyboard after a click ---------- */
await pick('cantor3'); st = await state();
await page.keyboard.press(' '); const st2 = await state();
check('right after a card is clicked, Space plays or pauses its rail', st2.playing !== st.playing && st2.preset === 'cantor3', JSON.stringify([st.playing, st2.playing]));
if (st2.playing) await page.keyboard.press(' ');
await D(() => window.DE_DEBUG.seek(0)); await page.locator('#stage').focus();
await page.keyboard.press('Space');
check('Space from the start plays the rows', await until(page, () => window.DE_DEBUG.state.t > 0.5));
await page.keyboard.press('Space');

/* ---------- cited stills: the frame each chapter figure shows ---------- */
const stills = [['table2', (s) => s.d === 'FF' && s.t === s.max && s.captured.length === 0], ['census', (s) => s.census.checked === 16 && s.census.listed === 0],
  ['landing', (s) => s.captured.join() === '0' && s.t === s.max], ['cantor3', (s) => s.d === 'FTF' && s.t === s.max], ['evaluator', (s) => s.d === 'TF' && s.t === s.max],
  ['tarski', (s) => s.d === 'TFFF' && s.answerable === false && s.t === s.max], ['orbits', (s) => s.t === 1 && s.flip.xorInvariant && s.flip.pImageIsCompl]];
for (const [card, ok] of stills) for (const lang of ['zh', 'en']) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const s = await still.evaluate(() => window.DE_DEBUG.state);
  check(`still ${card} (${lang}): the frame carries the numbers its caption names`, ok(s), JSON.stringify(s).slice(0, 300));
  if (lang === 'en') { const left = await cjkLeftovers(still); check(`still ${card} (en): no Chinese`, left.length === 0, left.slice(0, 3).join(' | ')); }
  await still.context().close();
}

/* ---------- canvas text stays between the HUD and the legend, in short labs and narrow figures ---------- */
const ink = await T.newPage();
await ink.addInitScript(() => {
  const proto = CanvasRenderingContext2D.prototype, orig = proto.fillText;
  window.canvasText = [];
  proto.clearRect = new Proxy(proto.clearRect, { apply(fn, self, a) { if (self.canvas.id === 'cv') window.canvasText = []; return Reflect.apply(fn, self, a); } });
  proto.fillText = function (s, x, y) {
    if (this.canvas.id === 'cv') { const m = this.measureText(s); window.canvasText.push({ s, l: x - m.actualBoundingBoxLeft, r: x + m.actualBoundingBoxRight, t: y - m.actualBoundingBoxAscent, b: y + m.actualBoundingBoxDescent }); }
    return orig.apply(this, arguments);
  };
});
for (const lang of ['zh', 'en']) for (const [w, h, figure] of [[1440, 500, false], [1081, 500, false], [334, 500, true], [740, 500, true]]) {
  await ink.setViewportSize({ width: w, height: h });
  for (const card of ['table2', 'census', 'cantor3', 'evaluator', 'tarski', 'orbits']) {
    await T.goto(BOOK, ID, `?lang=${lang}${figure ? `&embed=1&preset=${card}` : ''}`, ink);
    await ink.evaluate(() => document.fonts.ready);
    if (!figure) await ink.evaluate((id) => document.querySelector(`[data-preset="${id}"]`).click(), card);
    await ink.evaluate(() => window.DE_DEBUG.seek(window.DE_DEBUG.state.max)); await settle(ink);
    const r = await ink.evaluate(() => {
      const cv = document.querySelector('#cv').getBoundingClientRect(), hud = document.querySelector('.hud-tl').getBoundingClientRect(), chips = document.querySelector('#sceneChips').getBoundingClientRect(), leg = document.querySelector('#legend').getBoundingClientRect();
      const top = Math.max(hud.bottom, chips.bottom) - cv.top, bottom = leg.top - cv.top;
      return { bad: window.canvasText.filter((q) => q.l < -0.5 || q.r > cv.width + 0.5 || q.t < top - 0.5 || q.b > bottom + 0.5).map((q) => q.s), n: window.canvasText.length, scroll: document.documentElement.scrollHeight - innerHeight };
    });
    // (the census draws letters only in tiles large enough to hold them)
    check(`canvas (${lang}, ${w} × ${h}, ${card}): every label lies inside the stage between the HUD and the legend`, r.bad.length === 0 && (r.n > 0 || card === 'census') && (!figure || r.scroll <= 0), JSON.stringify(r).slice(0, 300));
  }
}
await ink.close();

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page, 150);
check('English title', (await D(() => document.title)).startsWith('DIAGONAL//ESCAPE · Diagonal escape'));
for (const sc of ['table', 'census', 'flip']) { await page.click(`#sceneChips [data-scene="${sc}"]`); await settle(page, 60); const left = await cjkLeftovers(page); check(`English: no Chinese in the scene ${sc} after free play`, left.length === 0, left.slice(0, 4).join(' | ')); }
await page.click('#modeChips [data-mode="pointer"]'); await settle(page, 60);
{ const left = await cjkLeftovers(page); check('English: no Chinese with the decoders', left.length === 0, left.slice(0, 4).join(' | ')); }

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
