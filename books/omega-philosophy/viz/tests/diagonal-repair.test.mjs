#!/usr/bin/env node
// Browser regression suite for omega-philosophy/viz/diagonal-repair (Playwright + Chromium):
//   node books/omega-philosophy/viz/tests/diagonal-repair.test.mjs        (or node tools/node/viz-test.mjs omega-philosophy)
// stageFirstChecks first; then every claim of the page against an independent computation written here (the twisted
// diagonal and row equality for all 16 catalogs, carry witnesses and kernels by enumerating pairs, the window readouts
// by iterating F), the stills of the cited cards, and every control.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-philosophy', ID = 'diagonal-repair';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent models (the chapter's examples, written out again) ---------- */
const twist = { not: (y) => (y ? 0 : 1), id: (y) => y };
const catalog = (k) => [[(k & 8) >> 3, (k & 4) >> 2], [(k & 2) >> 1, k & 1]];
function verdict(g, tw) {                                  // d(a) = f(g(a, a)); rows of g equal to d
  const d = [twist[tw](g[0][0]), twist[tw](g[1][1])];
  return { d, rows: [0, 1].filter((a) => g[a].every((v, b) => v === d[b])) };
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const partition = (read) => { const seen = new Map(); read.forEach((v, i) => { const k = JSON.stringify(v); if (!seen.has(k)) seen.set(k, []); seen.get(k).push(i); }); return [...seen.values()]; };
const carries = (read, F) => { const out = []; for (let x = 0; x < read.length; x++) for (let y = x + 1; y < read.length; y++) if (same(read[x], read[y]) && !same(read[F[x]], read[F[y]])) out.push([x, y]); return out; };
const F3 = [1, 2, 2], q3 = ['A', 'A', 'B'];
const F4 = [1, 2, 3, 3], q4 = [0, 0, 0, 1];
const win = (n) => [0, 1, 2, 3].map((x) => { const r = []; let y = x; for (let i = 0; i <= n; i++) { r.push(q4[y]); y = F4[y]; } return r; });

/* ---------- the page's tables against them ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.DR_DEBUG.state); };
const seek = (t) => page.evaluate((v) => window.DR_DEBUG.seek(v), t);

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on ESCAPE at the telling frame: rows (0, 0), (1, 1), d = (1, 0) escapes', s.preset === 'escape' && s.scene === 'diagonal' && s.step === 4 && same(s.g, [[0, 0], [1, 1]]) && same(s.d, [1, 0]) && s.escaped && !s.playing, JSON.stringify(s));

let bad = [];
for (const tw of ['not', 'id']) {
  const rows = await page.evaluate((t) => window.DR_DEBUG.catalogs(t), tw);
  for (let k = 0; k < 16; k++) {
    const v = verdict(catalog(k), tw), [pk, pesc, prow] = rows[k];
    if (pk !== k || pesc !== (v.rows.length === 0) || !same(prow, v.rows)) bad.push(`${tw} #${k}: page ${pesc} ${JSON.stringify(prow)}, here ${JSON.stringify(v.rows)}`);
    for (const a of v.rows) if (twist[tw](catalog(k)[a][a]) !== catalog(k)[a][a]) bad.push(`${tw} #${k}: captured at ${a} without a fixed point`);
  }
}
check('diagonal: for all 16 catalogs and both twists the escape verdict and the capturing rows agree with direct comparison; every capture sits on a fixed point', bad.length === 0, bad.slice(0, 4).join(' | '));
{
  const nNot = (await page.evaluate(() => window.DR_DEBUG.catalogs('not'))).filter((r) => r[1]).length;
  const nId = (await page.evaluate(() => window.DR_DEBUG.catalogs('id'))).filter((r) => r[1]).length;
  check('diagonal: under ¬ all 16 catalogs escape; under id 4 escape and 12 capture', nNot === 16 && nId === 4, `${nNot} ${nId}`);
}
{
  const fns = new Set(); for (let k = 0; k < 16; k++) { const g = catalog(k); fns.add(new Set([g[0].join(''), g[1].join('')]).size); }
  check('diagonal (model check): a catalog indexed by Bool lists at most 2 of the 4 functions Bool → Bool', Math.max(...fns) === 2);
}
{
  const R = await page.evaluate(() => window.DR_DEBUG.repairOf('q'));
  const qF = q3.map((_, x) => q3[F3[x]]), syn = q3.map((v, x) => [v, qF[x]]);
  check('repair: q ∘ F = (A, B, B), the synthesis (A, A), (A, B), (B, B)', same(R.qF, qF) && same(R.syn, syn.map((p) => `(${p[0]}, ${p[1]})`)), JSON.stringify(R));
  check('repair: classes of q {s₀, s₁} {s₂}, the only carry witness (s₀, s₁)', same(R.classes, partition(q3)) && same(R.carries, carries(q3, F3)) && same(R.carries, [[0, 1]]), JSON.stringify(R.carries));
  check('repair: the synthesis has 3 classes and no carry witness (it descends exactly)', same(R.synClasses, partition(syn)) && R.synClasses.length === 3 && carries(syn, F3).length === 0 && R.synCarries.length === 0);
  const C = await page.evaluate(() => window.DR_DEBUG.repairOf('const'));
  check('repair: the constant observer has one class, no carry, and cannot separate (s₀, s₂), (s₁, s₂)', C.classes.length === 1 && C.carries.length === 0 && C.synClasses.length === 1 && same(C.blind, [[0, 2], [1, 2]]), JSON.stringify(C));
}
bad = [];
const blocks = [];
for (let n = 0; n <= 3; n++) {
  const Wp = await page.evaluate((v) => window.DR_DEBUG.windowOf(v), n), W = win(n);
  if (!same(Wp.W, W.map((r) => r.join('')))) bad.push(`W${n} readout`);
  if (!same(Wp.classes, partition(W))) bad.push(`W${n} classes`);
  if (!same(Wp.carries, carries(W, F4))) bad.push(`W${n} carries ${JSON.stringify(Wp.carries)}`);
  blocks.push(partition(W).length);
}
check('window: the readouts W₀ … W₃, their kernels and carry witnesses agree with iterating F', bad.length === 0, bad.join(' | '));
{
  const strict = blocks.slice(1).filter((b, i) => b !== blocks[i]).length;
  check('window: blocks 2 → 3 → 4 → 4, two strict repairs = |X| − |B₀|, stable exactly when there is no carry witness', blocks.join() === '2,3,4,4' && strict === 2 && [0, 1, 2].every((n) => (blocks[n] === blocks[n + 1]) === (carries(win(n), F4).length === 0)), blocks.join());
  check('window: carry witnesses W₀ (s₀, s₂) (s₁, s₂), W₁ (s₀, s₁)', same(carries(win(0), F4), [[0, 2], [1, 2]]) && same(carries(win(1), F4), [[0, 1]]));
}

/* ---------- controls ---------- */
await seek(4);
{ const c = await page.evaluate(() => window.DR_DEBUG.point.cell(0, 1)); await page.mouse.click(c[0], c[1]); s = await state();
  check('diagonal: clicking cell (0, 1) flips it, shows the full construction and leaves the card', same(s.g, [[0, 1], [1, 1]]) && s.step === 4 && s.preset === null && s.cat === null, JSON.stringify(s)); }
await page.click('#twistChips [data-twist="id"]'); s = await state();
check('diagonal: with id, rows (0, 1), (1, 1) give d = (0, 1) = row 0, a landing', same(s.d, [0, 1]) && same(s.rowsEq, [0]) && !s.escaped && s.escCount === 4 && (await page.textContent('#hudSub')).includes('着陆'), JSON.stringify(s));
await page.click('#catChips [data-cat="zero"]'); s = await state();
check('diagonal: the all-zero catalog under id is captured by both rows', same(s.rowsEq, [0, 1]) && same(s.d, [0, 0]));
await page.click('#twistChips [data-twist="not"]'); s = await state();
check('diagonal: the all-zero catalog under ¬ escapes with d = (1, 1)', s.escaped && same(s.d, [1, 1]) && s.escCount === 16);
await page.locator('body').click({ position: { x: 5, y: 5 } }); await seek(0);
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps the construction (catalog → diagonal)', s.step === 1 && (await page.textContent('#hudSub')).includes('主对角线'), JSON.stringify(s));
await page.keyboard.press('2'); s = await state();
check('key 2 opens the repair scene at the thesis', s.scene === 'repair' && s.step === 0 && s.classes.length === 2);
await seek(1); s = await state();
check('repair: step 1 shows the carry witness (s₀, s₁)', same(s.carries, [[0, 1]]) && (await page.textContent('#roKey')).trim() === '1');
await seek(2); s = await state();
check('repair: step 2 shows the synthesis, 3 classes and no carry', s.classes.length === 3 && s.carries.length === 0 && (await page.textContent('#roC')).includes('(A, A) → (A, B)'));
await page.click('#obsChips [data-obs="const"]'); s = await state();
check('repair: the constant observer keeps one class and names the pairs it cannot separate', s.obs === 'const' && s.classes.length === 1 && (await page.textContent('#roC')).includes('(s₀, s₂)'));
await page.keyboard.press('3'); s = await state();
check('key 3 opens the window scene at W₀ with 2 blocks', s.scene === 'window' && s.window.classes.length === 2 && same(s.window.carries, [[0, 2], [1, 2]]));
check('SYNTHESIS plays from the carry step', await playsAfter(page, () => page.click('[data-preset="synthesis"]')) && (await state()).scene === 'repair');
check('WINDOW plays through the orders', await playsAfter(page, () => page.click('[data-preset="window"]')) && (await state()).scene === 'window');
await page.locator('body').click({ position: { x: 5, y: 5 } }); await seek(0);
await page.keyboard.press('Space');
check('Space plays', await until(page, () => window.DR_DEBUG.state.playing));
await page.keyboard.press('Space'); check('Space pauses', !(await state()).playing);

/* ---------- the stills of the cited cards ---------- */
for (const lang of ['zh', 'en']) {
  const still = async (card) => { const p = await openStill(T, BOOK, ID, card, lang); return [p, await p.evaluate(() => window.DR_DEBUG.state), await p.textContent('#hudSub')]; };
  let [p, a, h] = await still('escape');
  check(`still ESCAPE (${lang}): the full construction, d = (1, 0) is no row`, a.step === 4 && same(a.d, [1, 0]) && a.escaped && h.includes('(1, 0)') && !a.playing, `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('endomap');
  check(`still ENDOMAP (${lang}): rows f₀₀, f₀₁, q_diag = (1, 0) = f₁₀ escapes`, a.step === 4 && same(a.g, [[0, 0], [0, 1]]) && same(a.d, [1, 0]) && a.escaped && (await p.textContent('#roB')).includes('f₁₀'), `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('synthesis');
  check(`still SYNTHESIS (${lang}): 3 classes, no carry left`, a.scene === 'repair' && a.step === 2 && a.classes.length === 3 && a.carries.length === 0 && same(a.syn, ['(A, A)', '(A, B)', '(B, B)']), `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('window');
  check(`still WINDOW (${lang}): W₃, 4 blocks, 2 strict repairs`, a.scene === 'window' && a.step === 3 && a.window.classes.length === 4 && a.window.strict === 2 && (await p.textContent('#roC')).includes('2'), `${JSON.stringify(a)} ${h}`);
  await p.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
