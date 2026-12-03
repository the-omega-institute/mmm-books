#!/usr/bin/env node
// Browser regression suite for omega-philosophy/viz/retention-windows (Playwright + Chromium):
//   node books/omega-philosophy/viz/tests/retention-windows.test.mjs        (or node tools/node/viz-test.mjs omega-philosophy)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page: the three
// systems are rebuilt here from the chapter text (§5.4, §5.1.4, §5.2.4), and the blocks of the retention windows, the
// refinement depth, the earliest future witnesses and the entropies are recomputed by a separate algorithm (pairwise
// relations and explicit sums) and compared with what the page holds and says; the stills of the cited cards are opened
// as the book's PDF/EPUB would.
import { readLock, leanUrl } from '../../../../tools/node/viz-common.mjs';
import { session, stageFirstChecks, settle, until, cjkLeftovers, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-philosophy', ID = 'retention-windows';
const lock = readLock();
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent systems, written from the chapter text ---------- */
// §5.4: F(0) = 0, F(1) = 2, F(2) = 2; q(0) = q(1) = A, q(2) = B; p = (1/4, 1/4, 1/2).
// §5.1.4: s₀ → s₁ → s₂ → s₃ → s₃; q(s₂) = 1, the others 0 (the page takes the uniform prior).
// §5.2.4: x₀ → x₀, x₁ → x₀, x₂ → x₃, x₃ → x₃; q = A, A, A, B; uniform prior.
const SPEC = {
  three: { F: [0, 2, 2], q: ['A', 'A', 'B'], p: [0.25, 0.25, 0.5] },
  pulse: { F: [1, 2, 3, 3], q: ['0', '0', '1', '0'], p: [0.25, 0.25, 0.25, 0.25] },
  zuowang: { F: [0, 0, 3, 3], q: ['A', 'A', 'A', 'B'], p: [0.25, 0.25, 0.25, 0.25] }
};
const LN2 = Math.log(2), LN3 = Math.log(3), close = (a, b) => Math.abs(a - b) < 1e-9;
const reading = (s, x, k) => (k === 0 ? s.q[x] : reading(s, s.F[x], k - 1));
/** Same window up to t: a relation on pairs, built step by step (no strings, no sorting). */
function sameWindow(s, t) {
  const n = s.F.length, R = [];
  for (let x = 0; x < n; x++) { R[x] = []; for (let y = 0; y < n; y++) { let eq = true; for (let k = 0; k <= t; k++) if (reading(s, x, k) !== reading(s, y, k)) eq = false; R[x][y] = eq; } }
  return R;
}
/** Number of classes of an equivalence relation: count the states that are the first of their class. */
const classes = (R) => R.filter((row, x) => row.findIndex(Boolean) === x).length;
/** H(target | window) = Σ_x p(x) · (−log P(target(x) | class of x)). */
function condH(s, R, target) {
  const n = s.F.length; let h = 0;
  for (let x = 0; x < n; x++) {
    let pc = 0, pt = 0;
    for (let y = 0; y < n; y++) if (R[x][y]) { pc += s.p[y]; if (target(y) === target(x)) pt += s.p[y]; }
    h -= s.p[x] * Math.log(pt / pc);
  }
  return h;
}
function lawAt(s, t) { const law = s.F.map(() => 0); s.p.forEach((w, x) => { let y = x; for (let k = 0; k < t; k++) y = s.F[y]; law[y] += w; }); return law; }
const H = (law) => law.reduce((h, w) => (w > 0 ? h - w * Math.log(w) : h), 0);
function mine(s, t) {
  const R = sameWindow(s, t), blocks = classes(R);
  let depth = 0; for (let u = 1; u <= t; u++) if (classes(sameWindow(s, u)) > classes(sameWindow(s, u - 1))) depth++;
  const law = lawAt(s, t), next = lawAt(s, t + 1), support = law.map((w, y) => (w > 0 ? y : -1)).filter((y) => y >= 0);
  return { blocks, depth, hNext: condH(s, R, (x) => reading(s, x, t + 1)), hForget: condH(s, R, (x) => x), hState: H(law), drop: H(law) - H(next),
    injective: support.every((a) => support.every((b) => a === b || s.F[a] !== s.F[b])) };
}
function witness(s, a, b) { for (let k = 0; k < 40; k++) if (reading(s, a, k) !== reading(s, b, k)) return k; return null; }

/* ---------- the chapter's numbers, by hand ---------- */
const EXPECT = {
  three: { blocks: [2, 3, 3, 3, 3, 3], depth: [0, 1, 1, 1, 1, 1], hNext0: LN2 / 2, hForget: [LN2 / 2, 0], drop0: 0.75 * LN3 - 0.5 * LN2 },
  pulse: { blocks: [2, 3, 4, 4, 4, 4], depth: [0, 1, 2, 2, 2, 2], hNext0: 0.75 * LN3 - 0.5 * LN2, hForget: [0.75 * LN3, LN2 / 2, 0], drop0: LN2 / 2 },
  zuowang: { blocks: [2, 3, 3, 3, 3, 3], depth: [0, 1, 1, 1, 1, 1], hNext0: 0.75 * LN3 - 0.5 * LN2, hForget: [0.75 * LN3, LN2 / 2, LN2 / 2], drop0: LN2 }
};

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.RW_DEBUG.state); };

let s = await state();
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
check('the full page opens on PULSE at its last step, at rest', s.preset === 'pulse' && s.scene === 'pulse' && s.step === 5 && !s.playing, JSON.stringify(s));

for (const sc of Object.keys(SPEC)) {
  const spec = SPEC[sc], ex = EXPECT[sc];
  await D((v) => window.RW_DEBUG.scene(v), sc);
  const m = await D(() => window.RW_DEBUG.model());
  check(`${sc}: F, q and p match the chapter`, JSON.stringify(m.F) === JSON.stringify(spec.F) && JSON.stringify(m.q) === JSON.stringify(spec.q) && m.p.every((w, x) => close(w, spec.p[x])), JSON.stringify(m));
  const steps = await D((v) => window.RW_DEBUG.steps(v), sc);
  let worst = '';
  for (let t = 0; t <= 5; t++) {
    const me = mine(spec, t), pg = steps[t];
    for (const key of ['blocks', 'depth', 'injective']) if (pg[key] !== me[key]) worst ||= `t=${t} ${key} page ${pg[key]} mine ${me[key]}`;
    for (const key of ['hNext', 'hForget', 'hState', 'drop']) if (!close(pg[key], me[key])) worst ||= `t=${t} ${key} page ${pg[key]} mine ${me[key]}`;
    // the page's window words induce the same relation as the pairwise one
    const R = sameWindow(spec, t);
    for (let x = 0; x < spec.F.length; x++) for (let y = 0; y < spec.F.length; y++) if ((pg.keys[x] === pg.keys[y]) !== R[x][y]) worst ||= `t=${t} keys ${x},${y}`;
    if (!close(pg.law.reduce((a, b) => a + b, 0), 1)) worst ||= `t=${t} law does not sum to 1`;
  }
  check(`${sc}: blocks, depth, H(q_{t+1} | W_t), H(X | W_t), H(p_t) and the step drop agree with an independent computation for t = 0 … 5`, !worst, worst);
  check(`${sc}: the chapter's numbers (blocks ${ex.blocks.join(' ')}, depth ${ex.depth.join(' ')})`,
    steps.every((st, t) => st.blocks === ex.blocks[t] && st.depth === ex.depth[t]) && close(steps[0].hNext, ex.hNext0) && close(steps[0].drop, ex.drop0)
    && ex.hForget.every((v, t) => close(steps[t].hForget, v)), JSON.stringify(steps.map((st) => [st.blocks, st.depth, st.hNext, st.hForget, st.drop])));
  // the next reading has zero entropy exactly when the window stops cutting (full-support prior)
  check(`${sc}: H(q_{t+1} | W_t) = 0 exactly at the steps after which the blocks stop growing`, steps.every((st, t) => t === 5 || (st.hNext < 1e-12) === (steps[t + 1].blocks === st.blocks)));
  // once a step cuts nothing, no later step cuts (finite_history_relation_stable_forever on this instance)
  const firstFlat = steps.findIndex((st, t) => t < 5 && steps[t + 1].blocks === st.blocks);
  check(`${sc}: after the first step that cuts nothing, the blocks never change`, firstFlat >= 0 && steps.slice(firstFlat).every((st) => st.blocks === steps[firstFlat].blocks));
  // every pair: the earliest future witness as the page computes it
  let wk = '';
  for (let a = 0; a < spec.F.length; a++) for (let b = 0; b < spec.F.length; b++) if (a !== b) {
    const pg = await D(([v, x, y]) => window.RW_DEBUG.kstar(v, x, y), [sc, a, b]);
    if (pg !== witness(spec, a, b)) wk ||= `(${a}, ${b}) page ${pg} mine ${witness(spec, a, b)}`;
  }
  check(`${sc}: the earliest future witness of every pair`, !wk, wk);
  // rows are drawn so that every block is a run of adjacent rows
  const st = await state();
  let runs = true;
  for (let t = 0; t <= 5; t++) {
    const seen = new Set(); let prev = null;
    for (const x of st.order) { const k = steps[t].keys[x]; if (k !== prev && seen.has(k)) runs = false; seen.add(k); prev = k; }
  }
  check(`${sc}: the row order keeps every block of every window contiguous`, runs, JSON.stringify(st.order));
}

// the specific claims of the chapter
const three = SPEC.three;
check('three states: q(0) = q(1) but q(F(0)) ≠ q(F(1)), so no macro process F̄ exists', three.q[0] === three.q[1] && three.q[three.F[0]] !== three.q[three.F[1]]);
check('three states: H(X) = 3/2 ln 2 and H(X) − H(q) = ½ ln 2', close(H(three.p), 1.5 * LN2) && close(H(three.p) - H([0.5, 0.5]), LN2 / 2));
check('pulse: k*(s₀, s₁) = 1, k*(s₁, s₃) = 1, k*(s₀, s₃) = 2', witness(SPEC.pulse, 0, 1) === 1 && witness(SPEC.pulse, 1, 3) === 1 && witness(SPEC.pulse, 0, 3) === 2);
check('pulse: the blocks of W_t are min(t, 2) + 2', [0, 1, 2, 3, 4, 5].every((t) => classes(sameWindow(SPEC.pulse, t)) === Math.min(t, 2) + 2));
check('zuowang: x₀ and x₁ never separate, while F(x₀) = F(x₁)', witness(SPEC.zuowang, 0, 1) === null && SPEC.zuowang.F[0] === SPEC.zuowang.F[1]);
check('zuowang: H(M_ego | q) − H(π_pred | q) = ½ ln 2 equals the residual H(X | W_t)', close(condH(SPEC.zuowang, sameWindow(SPEC.zuowang, 0), (x) => x) - condH(SPEC.zuowang, sameWindow(SPEC.zuowang, 0), (x) => [0, 0, 2, 3][x]), LN2 / 2));

// the readouts in words
await D(() => { window.RW_DEBUG.scene('three'); window.RW_DEBUG.seek(0); }); await settle(page);
check('three at t = 0: the forgotten entropy is said as ½ ln 2 and the next-reading entropy as ½ ln 2', (await page.textContent('#roForget')).includes('½ ln 2') && (await page.textContent('#roNext')).includes('½ ln 2'));
check('three at t = 0: the step drop is ¾ ln 3 − ½ ln 2 and F merges states', (await page.textContent('#roStep')).includes('¾ ln 3 − ½ ln 2') && (await page.textContent('#roStep')).includes('合并'));
await D(() => { window.RW_DEBUG.scene('pulse'); window.RW_DEBUG.seek(1); }); await settle(page);
check('pulse at t = 1: the HUD says k* = 2, the shared block (M), 3 blocks and depth 1', await D(() => { const h = document.getElementById('hudSub').textContent; return h.includes('k*(s₀, s₃) = 2') && h.includes('M') && h.includes('3 块') && h.includes('深度 1'); }));
await D(() => { window.RW_DEBUG.scene('zuowang'); window.RW_DEBUG.seek(5); }); await settle(page);
check('zuowang at t = 5: the residual ½ ln 2 is named and x₀, x₁ have no witness', (await page.textContent('#roForget')).includes('½ ln 2') && (await page.textContent('#roWitness')).includes('无'));

// controls
await page.click('[data-preset="branch"]'); s = await state();
check('BRANCH: pulse at t = 1, pair (s₃, s₀) in one block', s.scene === 'pulse' && s.step === 1 && s.pair.join() === '3,0' && s.keys[3] === s.keys[0] && !s.playing, JSON.stringify(s));
await page.click('#sceneChips [data-scene="zuowang"]'); s = await state();
check('the scene chip switches the system and leaves the card', s.scene === 'zuowang' && s.preset === null);
const to = await D(() => window.RW_DEBUG.at(2));
await page.mouse.click(to[0], to[1]); s = await state();
check('clicking a row pairs it with the row clicked before', s.pair.join() === '1,2', JSON.stringify(s.pair));
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('1'); s = await state(); check('key 1 opens the three-state system', s.scene === 'three');
await page.keyboard.press('2'); s = await state(); check('key 2 opens the pulse', s.scene === 'pulse');
await D(() => window.RW_DEBUG.seek(2)); await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps the clock by one', s.step === 3);
await page.click('#rew'); s = await state(); check('⏮ goes back to t = 0', s.t === 0);
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('Space');
check('Space plays', await until(page, () => { const d = window.RW_DEBUG.state; return d.playing && d.t > 0.2; }));
await page.keyboard.press('Space'); check('Space pauses', !(await state()).playing);

// Lean links: every link names a theorem of the lock and points at its pinned source
const links = await D(() => [...document.querySelectorAll('a[data-lean-gid]')].map((a) => [a.dataset.leanGid, a.href]));
check('every Lean link names a theorem of trureturing.lock.json and points at its pinned source', links.length >= 14 && links.every(([gid, href]) => {
  const d = lock.declarations[gid]; return d && d.kind === 'theorem' && href === leanUrl(lock, gid);
}), JSON.stringify(links.find(([gid, href]) => !lock.declarations[gid] || href !== leanUrl(lock, gid)) || ''));
check('green boxes are only the ones with a Lean link', await D(() => [...document.querySelectorAll('.lean:not(.num):not(.model):not(.argued):not(.open):not(.frozen)')].every((b) => b.querySelector('a[data-lean-gid]'))));

// English everywhere, scene by scene
await page.click('[data-lang-set="en"]'); await settle(page);
for (const sc of Object.keys(SPEC)) for (const t of [0, 1, 5]) {
  await D(([a, b]) => { window.RW_DEBUG.scene(a); window.RW_DEBUG.seek(b); }, [sc, t]); await settle(page);
  const left = await cjkLeftovers(page);
  check(`English: no Chinese left in ${sc} at t = ${t}`, left.length === 0, left.slice(0, 4).join(' | '));
}
check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));

/* ---------- the stills of the cited cards (PDF/EPUB figures) ---------- */
const STILLS = {
  witness: { scene: 'three', step: 1, pair: '0,1', blocks: 3, depth: 1, hud: ['k*(0, 1) = 1'] },
  clock: { scene: 'three', step: 5, pair: '0,1', blocks: 3, depth: 1, hud: [] },
  entropy: { scene: 'three', step: 0, pair: '0,1', blocks: 2, depth: 0, hud: ['k*(0, 1) = 1'], hForget: LN2 / 2 },
  pulse: { scene: 'pulse', step: 5, pair: '0,3', blocks: 4, depth: 2, hud: ['k*(s₀, s₃) = 2'] },
  branch: { scene: 'pulse', step: 1, pair: '3,0', blocks: 3, depth: 1, hud: ['k*(s₃, s₀) = 2', (lang) => (lang === 'zh' ? '（M）' : '(M)')] },
  merge: { scene: 'zuowang', step: 1, pair: '1,0', blocks: 3, depth: 1, hud: ['x₀'] },
  zuowang: { scene: 'zuowang', step: 5, pair: '0,1', blocks: 3, depth: 1, hud: [], hForget: LN2 / 2 }
};
for (const lang of ['zh', 'en']) {
  for (const [card, want] of Object.entries(STILLS)) {
    const still = await openStill(T, BOOK, ID, card, lang), st = await still.evaluate(() => window.RW_DEBUG.state), hud = await still.textContent('#hudSub');
    const words = lang === 'zh' ? [`${want.blocks} 块`, `精化深度 ${want.depth}`] : [`${want.blocks} blocks`, `refinement depth ${want.depth}`];
    check(`still ${card} (${lang}): ${want.scene} at t = ${want.step}, pair (${want.pair}), ${want.blocks} blocks, depth ${want.depth}, at rest, said under the title`,
      st.scene === want.scene && st.step === want.step && st.pair.join() === want.pair && st.blocks === want.blocks && st.depth === want.depth && !st.playing
      && (want.hForget == null || close(st.hForget, want.hForget)) && [...words, ...want.hud].every((w) => hud.includes(typeof w === 'function' ? w(lang) : w)), `${JSON.stringify(st)} ${hud}`);
    if (lang === 'en') { const left = await cjkLeftovers(still); check(`still ${card} (en): no Chinese`, left.length === 0, left.slice(0, 3).join(' | ')); }
    await still.context().close();
  }
}
await T.finish();
