#!/usr/bin/env node
// Browser regression suite for omega-philosophy/viz/dao-name-horizon (Playwright + Chromium):
//   node books/omega-philosophy/viz/tests/dao-name-horizon.test.mjs        (or node tools/node/viz-test.mjs omega-philosophy)
// stageFirstChecks first; then every claim of the page against an independent computation written here (set
// differences of the horizons, images and preimages of all 16 subsets, the blind residual by enumerating the pairs of
// the joint readout), the stills of the cited cards, and every control.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-philosophy', ID = 'dao-name-horizon';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent models (the chapter's example, written out again) ---------- */
const X = [0, 1, 2, 3], P = [0];
const minus = (a, b) => a.filter((x) => !b.includes(x));
const horizon = (k) => X.filter((x) => x <= k);                       // U = {s₁ … s_{k+1}}
const f = { 0: 'this', 1: 'mix', 2: 'mix', 3: 'that' }, labels = ['this', 'mix', 'that'];
const img = (A) => labels.filter((b) => A.some((x) => f[x] === b));
const pre = (Bs) => X.filter((x) => Bs.includes(f[x]));
const subset = (m) => X.filter((x) => m & (1 << x));
const q = [0, 0, 0, 1], d1 = [0, 1, 1, 1], d2 = [1, 0, 0, 0], tv = [0, 1, 1, 2], te = [0, 1, 2, 3];
function blind(n, target) {                                           // defect pairs of q ∩ joint kernel of {d₁ … dₙ}
  const defs = [d1, d2].slice(0, n), out = [];
  for (const x of X) for (const y of X) if (q[x] === q[y] && target[x] !== target[y] && defs.every((d) => d[x] === d[y])) out.push([x, y]);
  return out;
}
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- the page's tables against them ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.DN_DEBUG.state); };
const seek = (t) => page.evaluate((v) => window.DN_DEBUG.seek(v), t);

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on MIXED: readout scene, A = {s₁, s₂}, f(Aᶜ) ≠ (f(A))ᶜ', s.preset === 'mixed' && s.scene === 'readout' && s.mask === 3 && !s.equal && !s.saturated && !s.playing, JSON.stringify(s));

let bad = [];
const subs = await page.evaluate(() => window.DN_DEBUG.subsets());
for (let m = 0; m < 16; m++) {
  const A = subset(m), sat = same(pre(img(A)), A), eq = same(img(minus(X, A)), minus(labels, img(A)));
  const [pm, psat, peq] = subs[m];
  if (pm !== m || psat !== sat || peq !== eq) bad.push(`#${m}: page ${psat}/${peq}, here ${sat}/${eq}`);
  if (sat !== eq) bad.push(`#${m}: saturation and the complement law disagree`);
}
check('readout: for all 16 subsets, saturation and f(Aᶜ) = (f(A))ᶜ agree with direct images and preimages, and with each other', bad.length === 0, bad.slice(0, 4).join(' | '));
{
  const satMasks = subs.filter((r) => r[1]).map((r) => r[0]);
  const fromLabels = []; for (let b = 0; b < 8; b++) { const Bs = labels.filter((_, i) => b & (1 << i)); fromLabels.push(pre(Bs).reduce((m, x) => m | (1 << x), 0)); }
  check('readout: the 8 saturated subsets are exactly the preimages of the 2³ label sets', satMasks.length === 8 && same([...satMasks].sort((a, b) => a - b), [...fromLabels].sort((a, b) => a - b)), satMasks.join());
}
bad = [];
for (const n of [0, 1, 2]) for (const [name, tg] of [['vis', tv], ['esc', te]]) {
  const got = await page.evaluate(([nn, t]) => window.DN_DEBUG.residualOf(nn, t), [n, name]);
  if (!same(got, blind(n, tg))) bad.push(`${name} n=${n}: ${JSON.stringify(got)}`);
}
check('define: the residual of q and {d₁ … dₙ} for n = 0, 1, 2 and both targets equals the enumerated pairs', bad.length === 0, bad.join(' | '));
check('define: residual sizes T_vis 4 → 0 → 0, T_esc 6 → 2 → 2, and the escape pair is (s₂, s₃)', [0, 1, 2].map((n) => blind(n, tv).length).join() === '4,0,0' && [0, 1, 2].map((n) => blind(n, te).length).join() === '6,2,2' && same(blind(2, te), [[1, 2], [2, 1]]));

await page.click('#sceneChips [data-scene="horizon"]'); s = await state();
check('scene chip HORIZON resets the rail to 0 with |U| = 1', s.scene === 'horizon' && s.t === 0 && s.max === 3);
bad = [];
for (const k of [0, 1, 2, 3]) {
  await seek(k); s = await state();
  const U = horizon(k), neg = minus(U, P);
  if (!same(s.U, U) || !same(s.neg, neg)) bad.push(`k=${k}: ${JSON.stringify(s.U)} ${JSON.stringify(s.neg)}`);
  const proper = (await page.textContent('#hudSub')).includes(neg.length ? '真部分' : '没有余量');
  if (!proper) bad.push(`k=${k}: proper-part verdict`);
}
check('horizon: U and U \\ P at |U| = 1 … 4, and P is a proper part exactly when the remainder is nonempty', bad.length === 0, bad.join(' | '));
{
  bad = [];
  for (let o = 0; o <= 3; o++) for (let n = o; n <= 3; n++) {
    const newNeg = minus(horizon(n), P), oldNeg = minus(horizon(o), P);
    if (!same(minus(newNeg, oldNeg), minus(horizon(n), horizon(o)))) bad.push(`${o}→${n} new region`);
    if (!same([...new Set([...oldNeg, ...minus(horizon(n), horizon(o))])].sort(), newNeg)) bad.push(`${o}→${n} expansion`);
  }
  check('horizon (model check): for every pair of nested horizons the new negation minus the old is the admitted region', bad.length === 0, bad.join(' | '));
}

/* ---------- controls ---------- */
await page.click('[data-preset="mixed"]'); s = await state();
{ const n3 = await page.evaluate(() => window.DN_DEBUG.point.node(2)); await page.mouse.click(n3[0], n3[1]); s = await state();
  check('readout: clicking s₃ adds it to A, giving the saturated {s₁, s₂, s₃}, and leaves the card', s.mask === 7 && s.saturated && s.equal && s.preset === null && (await page.textContent('#roKey')).includes('✓'), JSON.stringify(s)); }
{ const n2 = await page.evaluate(() => window.DN_DEBUG.point.node(1)); await page.mouse.click(n2[0], n2[1]); s = await state();
  check('readout: clicking s₂ takes it out again: {s₁, s₃} cuts the mixed fiber', s.mask === 5 && !s.saturated && same(s.fAc, ['mix', 'that'].map((b) => labels.indexOf(b))), JSON.stringify(s)); }
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps to the next subset', s.mask === 6, JSON.stringify(s));
await page.keyboard.press('1'); s = await state();
check('key 1 opens the horizon scene', s.scene === 'horizon');
{ const n4 = await page.evaluate(() => window.DN_DEBUG.point.node(3)); await page.mouse.click(n4[0], n4[1]); s = await state();
  check('horizon: clicking s₄ sets U = X', same(s.U, X) && same(s.neg, [1, 2, 3]), JSON.stringify(s)); }
await page.keyboard.press('3'); s = await state();
check('key 3 opens the define scene at q alone', s.scene === 'define' && s.step === 0);
await page.click('#targetChips [data-target="esc"]'); await seek(2); s = await state();
check('define: the escaping target keeps the residual (s₂, s₃) with every definition joined', s.target === 'esc' && same(s.residual, [[1, 2], [2, 1]]) && (await page.textContent('#roKey')).trim() === '2');
await page.click('#targetChips [data-target="vis"]'); s = await state();
check('define: the visible target has an empty residual there', s.target === 'vis' && s.residual.length === 0 && (await page.textContent('#roKeySub')).includes('可恢复'));
check('EXPAND plays from the old horizon', await playsAfter(page, () => page.click('[data-preset="expand"]')) && (await state()).scene === 'horizon');
check('EVENTS plays through the subsets', await playsAfter(page, () => page.click('[data-preset="events"]')) && (await state()).scene === 'readout');
await page.locator('body').click({ position: { x: 5, y: 5 } }); await seek(0);
await page.keyboard.press('Space');
check('Space plays', await until(page, () => window.DN_DEBUG.state.playing));
await page.keyboard.press('Space'); check('Space pauses', !(await state()).playing);

/* ---------- the stills of the cited cards ---------- */
for (const lang of ['zh', 'en']) {
  const still = async (card) => { const p = await openStill(T, BOOK, ID, card, lang); return [p, await p.evaluate(() => window.DN_DEBUG.state), await p.textContent('#hudSub')]; };
  let [p, a, h] = await still('name');
  check(`still NAME (${lang}): U_old = {s₁, s₂, s₃}, remainder {s₂, s₃}`, a.t === 2 && same(a.U, [0, 1, 2]) && same(a.neg, [1, 2]) && h.includes('{s₂, s₃}') && !a.playing, `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('expand');
  const roC = await p.textContent('#roC');
  check(`still EXPAND (${lang}): U = X, negation {s₂, s₃, s₄}, new region {s₄} = U_new \\ U_old`, a.t === 3 && a.base === 2 && same(a.neg, [1, 2, 3]) && roC.includes('{s₄} = {s₄}') && roC.includes('✓'), `${JSON.stringify(a)} ${roC}`);
  await p.context().close();
  [p, a, h] = await still('mixed');
  check(`still MIXED (${lang}): A = {s₁, s₂}, f(Aᶜ) = {mix, that} ≠ {that}`, a.mask === 3 && !a.equal && h.includes('{mix, that} ≠ {that}'), `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('recover');
  check(`still RECOVER (${lang}): T_vis with q and d₁, empty residual`, a.target === 'vis' && a.step === 1 && a.residual.length === 0, `${JSON.stringify(a)} ${h}`);
  await p.context().close();
  [p, a, h] = await still('escape');
  check(`still ESCAPE (${lang}): T_esc with q, d₁, d₂, residual (s₂, s₃) and reverse`, a.target === 'esc' && a.step === 2 && same(a.residual, [[1, 2], [2, 1]]) && h.includes('(s₂, s₃)'), `${JSON.stringify(a)} ${h}`);
  await p.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
