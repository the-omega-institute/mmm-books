#!/usr/bin/env node
// Browser regression suite for omega-philosophy/viz/observer-cuts (Playwright + Chromium):
//   node books/omega-philosophy/viz/tests/observer-cuts.test.mjs        (or node tools/node/viz-test.mjs omega-philosophy)
// stageFirstChecks first; then every claim of the page against an independent computation written here (fibers and
// kernels by direct enumeration, the transitive closure by Warshall's algorithm, the role signatures from the book's
// definitions, the ℤ/4 frames by brute force), the stills of the cited cards, and every control.
import { session, stageFirstChecks, settle, until, playsAfter, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-philosophy', ID = 'observer-cuts';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent models ---------- */
const bit = (x) => [x >> 1, x & 1];                     // s₀₀, s₀₁, s₁₀, s₁₁ ↔ 0, 1, 2, 3
const bitsSame = (k, x, y) => (k === 0 ? true : k === 1 ? bit(x)[0] === bit(y)[0] : x === y);
function closure(links) {                                // Warshall on 4 points
  const r = [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => x === y));
  for (const [a, b] of links) { r[a][b] = true; r[b][a] = true; }
  for (let m = 0; m < 4; m++) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (r[i][m] && r[m][j]) r[i][j] = true;
  return r;
}
const CHAIN = [[0, 1], [1, 3], [3, 2]];                 // s₀₀ ~q₁ s₀₁ ~q₂ s₁₁ ~q₁ s₁₀
const q0 = [0, 0, 0, 1], tar = [0, 0, 1, 1], flow = [0, 1, 1, 1], admit = [true, true, false, false], anchor = (x) => x === 0;
const towerRead = (k, x) => [q0[x], k >= 1 ? tar[x] : '-', k >= 2 ? flow[x] : '-'].join('|');
const towerSame = (k, x, y) => towerRead(k, x) === towerRead(k, y);
const sig = (k, x, y) => {
  if (x === y || !towerSame(k, x, y)) return '0000';
  return [tar[x] !== tar[y], flow[x] !== flow[y], admit[x] !== admit[y], anchor(x) !== anchor(y)].map((b) => (b ? '1' : '0')).join('');
};
const mod4 = (v) => ((v % 4) + 4) % 4;
const framesBrute = (t13) => { let n = 0; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) if (mod4(b - a) === 1 && mod4(c - b) === 2 && mod4(c - a) === t13) n++; return n; };
const count = (m) => m.flat().filter(Boolean).length;
const classes = (same) => { const out = []; for (let x = 0; x < 4; x++) { const c = out.find((g) => same(g[0], x)); if (c) c.push(x); else out.push([x]); } return out.length; };

/* ---------- the page's tables against them ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.OC_DEBUG.state); };
const info = (mode, k) => page.evaluate(([m, kk]) => window.OC_DEBUG.info(m, kk), [mode, k]);

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on JOIN at the telling frame: both knives down', s.preset === 'join' && s.scene === 'cuts' && s.mode === 'bits' && s.level === 2 && !s.playing, JSON.stringify(s));

let bad = [];
for (const k of [0, 1, 2]) {
  const I = await info('bits', k), want = [0, 1, 2, 3].map((x) => [0, 1, 2, 3].map((y) => bitsSame(k, x, y)));
  if (JSON.stringify(I.same) !== JSON.stringify(want)) bad.push(`level ${k}`);
}
check('bits: the same-fiber matrix at 0, 1 and 2 knives (16 → 8 → 4 cells)', bad.length === 0, bad.join(' | '));
{ const I1 = await info('bits', 1), I2 = await info('bits', 2); check('bits: kernel cells 8 after q₁ and 4 after the join', count(I1.same) === 8 && count(I2.same) === 4); }
bad = [];
for (const k of [0, 1, 2, 3]) {
  const I = await info('coarsen', k), want = closure(CHAIN.slice(0, k));
  if (JSON.stringify(I.same) !== JSON.stringify(want)) bad.push(`link ${k}`);
}
check('coarsen: the closure of the links walked so far (Warshall)', bad.length === 0, bad.join(' | '));
{ const I = await info('coarsen', 3), u = closure([[0, 1], [2, 3], [0, 2], [1, 3]]); check('coarsen: three links give the closure of ker q₁ ∪ ker q₂, one class of 16 cells', count(I.same) === 16 && JSON.stringify(I.same) === JSON.stringify(u)); }
bad = [];
for (const k of [0, 1, 2]) {
  const I = await info('roles', k);
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
    if (I.same[x][y] !== towerSame(k, x, y)) bad.push(`same q${k} (${x},${y})`);
    if (I.signatures[x][y] !== sig(k, x, y) && x !== y) bad.push(`sig q${k} (${x},${y}) ${I.signatures[x][y]} ≠ ${sig(k, x, y)}`);
  }
  const total = Object.values(I.histogram).reduce((a, b) => a + b, 0);
  if (total !== 12) bad.push(`histogram q${k} total ${total}`);
}
check('roles: kernels and current-qualified signatures at q₀, q₁, q₂; every histogram totals 12', bad.length === 0, bad.slice(0, 4).join(' | '));
{
  const I = await info('roles', 0), h = I.histogram;
  check('roles at q₀: the book\'s table, 0000 ×6, 1010 ×2, 0101 ×2, 1111 ×2', h['0000'] === 6 && h['1010'] === 2 && h['0101'] === 2 && h['1111'] === 2 && Object.keys(h).length === 4, JSON.stringify(h));
  check('roles: first separation levels, cross pairs 0, (s₁, s₂) 1, (s₀, s₂) 1, (s₀, s₁) 2', I.kstar[3][0] === 0 && I.kstar[0][3] === 0 && I.kstar[1][2] === 1 && I.kstar[0][2] === 1 && I.kstar[0][1] === 2 && I.kstar[1][0] === 2, JSON.stringify(I.kstar));
  const opens = []; for (const k of [0, 1, 2]) opens.push(2 ** classes((x, y) => towerSame(k, x, y)));
  check('roles: open sets 4 → 8 → 16 (2 to the number of fibers)', opens.join() === '4,8,16', opens.join());
}
bad = [];
for (const mode of ['bits', 'roles']) {
  const lv = mode === 'roles' ? [0, 1, 2] : [0, 1, 2], M = [];
  for (const k of lv) M.push((await info(mode, k)).same);
  for (let a = 0; a < M.length; a++) for (let b = a; b < M.length; b++) for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (!M[a][x][y] && M[b][x][y]) bad.push(`${mode} (${x},${y}) ${a}→${b}`);
}
check('separation persists: a pair apart at one level is apart at every higher level', bad.length === 0, bad.slice(0, 3).join(' | '));
bad = [];
for (const t13 of [0, 1, 2, 3]) {
  const F = await page.evaluate((v) => window.OC_DEBUG.framesOf(v), t13);
  const want = framesBrute(t13), loop = mod4(1 + 2 - t13);
  if (F.sols.length !== want || F.loop !== loop || F.carried[3] !== loop || F.carried.slice(0, 3).join() !== '0,1,3') bad.push(`T(1,3)=${t13}: ${F.sols.length}/${want}, loop ${F.loop}/${loop}`);
  if ((want > 0) !== (loop === 0)) bad.push(`criterion fails at ${t13}`);
}
check('frames: brute force over 64 candidates u, 4 frames iff the loop sum is 0 (only T(1, 3) = 3)', bad.length === 0, bad.join(' | '));
{
  const F = await page.evaluate(() => window.OC_DEBUG.framesOf(3));
  check('frames: the coherent frames are u = (0, 1, 3) and its shifts', F.sols.map((u) => u.join('')).sort().join() === '013,120,231,302', JSON.stringify(F.sols));
}

/* ---------- controls ---------- */
await page.click('[data-preset="shift"]'); await page.evaluate(() => window.OC_DEBUG.seek(0));
let worst = 0;
for (const t of [0, 0.4, 1, 1.75, 2.5, 3]) { await page.evaluate((v) => window.OC_DEBUG.seek(v), t); s = await state(); worst = Math.max(worst, Math.abs(s.x - (2 + t)), Math.abs(s.y - (1 + t)), Math.abs(s.x - s.y - 1)); }
check('origin: x = 2 + c, y = 1 + c and x − y = 1 at six shifts', worst < 1e-12, `max error ${worst}`);
check('origin: the readout shows 1 and says it is shift-invariant', (await page.textContent('#roKey')).trim().startsWith('1') && (await page.textContent('#hudSub')).includes('x − y = 1'));
await page.evaluate(() => window.OC_DEBUG.seek(0));
{ const a = await page.evaluate(() => window.OC_DEBUG.point.line(3)), b = await page.evaluate(() => window.OC_DEBUG.point.line(5));
  await page.mouse.move(a[0], a[1]); await page.mouse.down(); await page.mouse.move(b[0], b[1], { steps: 4 }); await page.mouse.up(); s = await state();
  check('origin: dragging the stage two units to the right shifts by c = 2 and leaves the card', Math.abs(s.t - 2) < 0.05 && s.preset === null, JSON.stringify(s)); }
await page.click('#pairChips [data-pair="12"]'); s = await state();
check('origin: the pair (1, 2) has x − y = −1', s.d === -1 && (await page.textContent('#roKey')).includes('−1'));

await page.click('#sceneChips [data-scene="cuts"]'); await page.click('#modeChips [data-mode="roles"]');
await page.evaluate(() => window.OC_DEBUG.seek(0));
{ const c = await page.evaluate(() => window.OC_DEBUG.point.cell(1, 2)); await page.mouse.click(c[0], c[1]); s = await state();
  check('cuts: clicking cell (s₁, s₂) picks the pair and reads its signature 1010', JSON.stringify(s.pick) === '[1,2]' && (await page.textContent('#roC')).includes('1010'), await page.textContent('#roC')); }
{ const a = await page.evaluate(() => window.OC_DEBUG.point.node(0)), b = await page.evaluate(() => window.OC_DEBUG.point.node(3));
  await page.mouse.click(a[0], a[1]); await page.mouse.click(b[0], b[1]); s = await state();
  check('cuts: clicking s₀ then s₃ picks the pair, separated at k* = 0', JSON.stringify(s.pick) === '[0,3]' && (await page.textContent('#roC')).includes('k* = 0'), await page.textContent('#roC')); }
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps one level of the tower (q₀ → q₁: 3 fibers)', s.level === 1 && s.fibers.length === 3, JSON.stringify(s));
await page.keyboard.press('3'); s = await state();
check('key 3 opens the frames scene', s.scene === 'frames');
await page.click('#t13Chips [data-t13="0"]'); await page.evaluate(() => window.OC_DEBUG.seek(3)); s = await state();
check('frames: T(1, 3) = 0 comes back as 3, no frame', s.t13 === 0 && s.loop === 3 && s.carried === 3 && s.frames === 0);
{ const e = await page.evaluate(() => window.OC_DEBUG.point.edge13()); await page.mouse.click(e[0], e[1]); s = await state();
  check('frames: clicking the edge 1–3 on the stage raises T(1, 3) to 1', s.t13 === 1 && s.loop === 2, JSON.stringify(s)); }
check('TOWER plays from q₀', await playsAfter(page, () => page.click('[data-preset="tower"]'), () => { const d = window.OC_DEBUG.state; return d.mode === 'roles' ? d : null; }));
await page.locator('body').click({ position: { x: 5, y: 5 } }); await page.evaluate(() => window.OC_DEBUG.seek(0));
await page.keyboard.press('Space');
check('Space plays', await until(page, () => window.OC_DEBUG.state.playing));
await page.keyboard.press('Space'); check('Space pauses', !(await state()).playing);

/* ---------- the stills of the cited cards ---------- */
for (const lang of ['zh', 'en']) {
  const sh = await openStill(T, BOOK, ID, 'shift', lang), a = await sh.evaluate(() => window.OC_DEBUG.state), hud = await sh.textContent('#hudSub');
  check(`still SHIFT (${lang}): c = 3, the pair at (5, 4), x − y = 1`, a.t === 3 && a.x === 5 && a.y === 4 && hud.includes('(5, 4)') && hud.includes('x − y = 1') && !a.playing, `${JSON.stringify(a)} ${hud}`);
  await sh.context().close();
  const jn = await openStill(T, BOOK, ID, 'join', lang), b = await jn.evaluate(() => window.OC_DEBUG.state), h2 = await jn.textContent('#hudSub');
  check(`still JOIN (${lang}): both knives, 4 single fibers, kernel 4 cells, 16 open sets`, b.level === 2 && b.fibers.length === 4 && b.kernel === 4 && h2.includes('16') && h2.includes('4'), `${JSON.stringify(b)} ${h2}`);
  await jn.context().close();
  const rl = await openStill(T, BOOK, ID, 'roles', lang), c = await rl.evaluate(() => window.OC_DEBUG.state), h3 = await rl.textContent('#hudSub');
  check(`still ROLES (${lang}): q₀, 2 fibers, signatures total 12 = 4 × 3`, c.level === 0 && c.fibers.length === 2 && h3.includes('12 = 4 × 3'), `${JSON.stringify(c)} ${h3}`);
  await rl.context().close();
  const tw = await openStill(T, BOOK, ID, 'tower', lang), d = await tw.evaluate(() => window.OC_DEBUG.state), h4 = await tw.textContent('#hudSub');
  check(`still TOWER (${lang}): q₂, 4 fibers, 16 open sets`, d.level === 2 && d.fibers.length === 4 && h4.includes('16'), `${JSON.stringify(d)} ${h4}`);
  await tw.context().close();
  const co = await openStill(T, BOOK, ID, 'coherent', lang), e = await co.evaluate(() => window.OC_DEBUG.state), h5 = await co.textContent('#hudSub');
  check(`still COHERENT (${lang}): back at station 1 with 0, loop sum 0, 4 frames`, e.t === 3 && e.loop === 0 && e.carried === 0 && e.frames === 4 && h5.includes('≡ 0'), `${JSON.stringify(e)} ${h5}`);
  await co.context().close();
  const fr = await openStill(T, BOOK, ID, 'frustrated', lang), f = await fr.evaluate(() => window.OC_DEBUG.state), h6 = await fr.textContent('#hudSub');
  check(`still FRUSTRATED (${lang}): back at station 1 with 3, no frame`, f.t === 3 && f.loop === 3 && f.carried === 3 && f.frames === 0 && h6.includes('≡ 3'), `${JSON.stringify(f)} ${h6}`);
  await fr.context().close();
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
