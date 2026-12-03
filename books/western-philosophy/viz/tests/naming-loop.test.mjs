#!/usr/bin/env node
// Browser regression suite for NAMING//LOOP (books/western-philosophy/viz/naming-loop/):
//   node books/western-philosophy/viz/tests/naming-loop.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.NL_DEBUG and checks every claim against an independent computation written here: the lifts are the closed
// forms ±exp(iθ(t)/2) (the page continues them step by step from the square roots), the snapshot rule is applied to
// angles in degrees, a permutation moves the word in position i to position p(i) (the page composes with p⁻¹), and a
// global reading exists exactly when the product of the transitions round the triangle is +1 (the page enumerates).
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'naming-loop';

/* ---------- independent implementation ---------- */
const TW = 2 * Math.PI;
/** The base paths as angles of w(t). */
const THETA = { 1: (t) => TW * t, 2: (t) => 2 * TW * t, '-1': (t) => -TW * t, back: (t) => 1.5 * Math.PI * (1 - Math.abs(1 - 2 * t)) };
const cis = (a) => [Math.cos(a), Math.sin(a)];
const near = (a, b, eps = 1e-9) => Math.hypot(a[0] - b[0], a[1] - b[1]) < eps;
const sq = (z) => [z[0] * z[0] - z[1] * z[1], 2 * z[0] * z[1]];
/** The snapshot rule on angles in degrees: of the roots at θ/2 and θ/2 + 180°, the one in [c/2 − 180°, c/2), as 'alpha' or 'beta'. */
const pickOf = (wind, cut, t) => { const phi = (THETA[wind](t) / 2) * (180 / Math.PI), a = (((phi - (cut / 2 - 180)) % 360) + 360) % 360; return a < 180 - 1e-9 ? 'alpha' : 'beta'; };
const switchesOf = (wind, cut) => { const out = []; let last = pickOf(wind, cut, 0); for (let j = 1; j <= 720; j++) { const p = pickOf(wind, cut, j / 720); if (p !== last) out.push(j / 720); last = p; } return out; };
/** Words and permutations: p moves the word in position i to position p(i). */
const PERMS = { id: [0, 1, 2], F: [1, 0, 2], L: [0, 2, 1], O: [2, 1, 0], C: [1, 2, 0], D: [2, 0, 1] };
const KEYS = Object.keys(PERMS);
const HEX = ['abc', 'acb', 'cab', 'cba', 'bca', 'bac'];
const move = (k, s) => { const out = []; PERMS[k].forEach((to, i) => { out[to] = s[i]; }); return out.join(''); };
const keyOf = (arr) => KEYS.find((k) => PERMS[k].join('') === arr.join(''));
const after = (b, a) => keyOf(PERMS[a].map((v) => PERMS[b][v]));   // b after a
function tolerance(base, p1, p2, eps, m) {
  const mm = (s) => m[HEX.indexOf(s)], s0 = HEX[base], d = (x, y) => Math.abs(mm(x) - mm(y)), inT = (k) => d(move(k, s0), s0) <= eps;
  const T = KEYS.filter(inT), s1 = move(p1, s0), s2 = move(p2, s1), comp = after(p2, p1);
  const failures = []; for (const a of T) for (const b of T) if (!inT(after(b, a))) failures.push(`${a}>${b}`);
  return { s0, s1, s2, comp, sc: move(comp, s0), T, inC: inT(comp), failures, d20: d(s2, s0), d21: d(s2, s1) };
}
const sgn = (v) => (v > 0 ? '+1' : '−1');
const fmtG = (g) => `(${g.map(sgn).join(', ')})`;

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.NL_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const seek = async (t) => { await D((v) => window.NL_DEBUG.seek(v), t); return state(); };
const set = async (o) => { await D((v) => window.NL_DEBUG.set(v), o); return state(); };
const clickAt = async (pt) => { await page.mouse.click(pt.x, pt.y); await settle(page, 60); };

/* ---------- opening view: one loop on the double cover ---------- */
let st = await state();
check('opens on the card MONODROMY, finished', st.preset === 'monodromy' && st.scene === 'lift' && st.lift.mode === 'history' && st.t === st.max && st.max === 1 && !st.playing, JSON.stringify(st).slice(0, 300));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
check('MONODROMY: the appearance is back at 1, Alpha is at −1 and Beta at +1 (the Lean full turn)', near(st.lift.w, [1, 0]) && near(st.lift.alpha, [-1, 0]) && near(st.lift.beta, [1, 0]) && near(st.lift.endAlpha, [-1, 0]), JSON.stringify(st.lift).slice(0, 300));
check('a card that plays runs its rail when clicked', await playsAfter(page, () => page.click('[data-preset="monodromy"]'), () => window.NL_DEBUG.state));

/* ---------- lifting: the continued lifts against the closed forms ---------- */
{
  let worst = 0, bad = [];
  for (const wind of ['1', '2', '-1', 'back']) {
    await set({ scene: 'lift', wind, mode: 'history' });
    for (const t of [0, 0.1, 0.25, 0.37, 0.5, 0.613, 0.75, 0.9, 1]) {
      const s = await seek(t), z = cis(THETA[wind](t) / 2), w = cis(THETA[wind](t));
      worst = Math.max(worst, Math.hypot(s.lift.alpha[0] - z[0], s.lift.alpha[1] - z[1]), Math.hypot(s.lift.beta[0] + z[0], s.lift.beta[1] + z[1]));
      if (!near(sq(s.lift.alpha), w, 1e-9) || !near(s.lift.w, w, 1e-12)) bad.push(`${wind}@${t}`);
    }
    const s = await state();
    if (!(s.lift.sqErr < 1e-12 && s.lift.near < 0.01 && s.lift.far > 1.99)) bad.push(`${wind}: checks ${s.lift.sqErr} ${s.lift.near} ${s.lift.far}`);
    const end = { 1: [-1, 0], 2: [1, 0], '-1': [-1, 0], back: [1, 0] }[wind];
    if (!near(s.lift.endAlpha, end) || !near(s.lift.endBeta, [-end[0], 0])) bad.push(`${wind}: ends ${s.lift.endAlpha}`);
  }
  check('the lifts continued step by step equal ±exp(iθ(t)/2) on four paths, square to w and end at (−1)^winding', worst < 1e-9 && bad.length === 0, `worst ${worst} ${bad.slice(0, 4).join(' | ')}`);
  await set({ wind: '1' });
  const s14 = await seek(0.25), s12 = await seek(0.5), r = Math.SQRT1_2;
  check('the book\'s table: Alpha at e^{iπ/4} for t = 1/4, at i and Beta at −i for t = 1/2', near(s14.lift.alpha, [r, r]) && near(s14.lift.w, [0, 1], 1e-12) && near(s12.lift.alpha, [0, 1]) && near(s12.lift.beta, [0, -1]));
}

/* ---------- the snapshot rule ---------- */
{
  const bad = [];
  for (const wind of ['1', '2', '-1', 'back']) for (const cut of [90, 180, 270, 360]) {
    const s = await set({ scene: 'lift', wind, mode: 'snapshot', cut }), want = switchesOf(wind, cut);
    const ok = s.lift.switches.length === want.length && s.lift.switches.every((x, i) => Math.abs(x - want[i]) <= 1.5 / 720);
    if (!ok) bad.push(`${wind}/${cut}: ${s.lift.switches.join(',')} vs ${want.join(',')}`);
    const jumps = [((cut / 2) % 360 + 360) % 360, ((cut / 2 + 180) % 360 + 360) % 360].sort((a, b) => a - b);
    if (!(s.lift.ringValues === 2 && s.lift.ringJumps.length === 2 && s.lift.ringJumps.every((x, i) => Math.abs(x - jumps[i]) <= 0.5) && s.lift.cutGap > 1.99)) bad.push(`${wind}/${cut}: ring ${s.lift.ringJumps.join(',')} gap ${s.lift.cutGap}`);
    if (wind === '1') { const e = await seek(1); if (e.lift.pick !== 'beta' || !near(e.lift.snap, [1, 0])) bad.push(`cut ${cut}: at t = 1 the rule picks ${e.lift.pick}`); }
  }
  check('switch times of the snapshot rule, its two jumps on the circle and its jump at the cut, for four paths and four cuts', bad.length === 0, bad.slice(0, 4).join(' | '));
  check('after one loop every snapshot rule points at +1, where Beta is', !bad.some((b) => b.startsWith('cut')));
  const c = await set({ mode: 'constant' });
  check('calling everything Alpha: one value, no jump', c.lift.ringValues === 1 && c.lift.ringJumps.length === 0);
}

/* ---------- tolerance: every base, pair of permutations and ε with the meaning of the Lean example ---------- */
await pick('tolerance'); st = await seek(2);   // a clicked card plays from the start: look at its end
{
  const want = tolerance(0, 'L', 'F', 0, [0, 0, 1, 0, 0, 0]);
  check('S3-TOLERANCE: abc → acb → cab, the composite (0 1 2) escapes, as computed here', st.tol.s1 === 'acb' && st.tol.s2 === 'cab' && st.tol.bm === 'bac' && st.tol.comp === 'C' && !st.tol.inC && st.tol.in1 && st.tol.in2 && st.tol.lean && st.tol.step === 2
    && want.s2 === 'cab' && !want.inC && JSON.stringify(st.tol.T) === JSON.stringify(want.T) && st.tol.d20 === 1 && st.tol.d21 === 1, JSON.stringify(st.tol));
  check('S3-TOLERANCE: 4 of the 25 ordered pairs in the tolerance set escape', st.tol.failures.length === 4 && JSON.stringify(st.tol.failures.slice().sort()) === JSON.stringify(want.failures.slice().sort()));
}
{
  const combos = [];
  for (let base = 0; base < 6; base++) for (const p1 of KEYS) for (const p2 of KEYS) for (const eps of [0, 0.5, 1]) combos.push({ base, p1, p2, eps, m: [0, 0, 1, 0, 0, 0] });
  let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let i = 0; i < 60; i++) combos.push({ base: Math.floor(rnd() * 6), p1: KEYS[Math.floor(rnd() * 6)], p2: KEYS[Math.floor(rnd() * 6)], eps: [0, 0.5, 1][Math.floor(rnd() * 3)], m: HEX.map(() => [0, 0.5, 1][Math.floor(rnd() * 3)]) });
  const got = await D((cs) => cs.map((c) => { window.NL_DEBUG.set(Object.assign({ scene: 'tolerance' }, c)); return window.NL_DEBUG.state.tol; }), combos);
  const bad = []; let triangle = true;
  combos.forEach((c, i) => {
    const w = tolerance(c.base, c.p1, c.p2, c.eps, c.m), g = got[i];
    const ok = g.base === w.s0 && g.s1 === w.s1 && g.s2 === w.s2 && g.sc === w.sc && g.comp === w.comp && g.same && JSON.stringify(g.T) === JSON.stringify(w.T) && g.inC === w.inC
      && JSON.stringify(g.failures.slice().sort()) === JSON.stringify(w.failures.slice().sort()) && g.d20 === w.d20 && g.d21 === w.d21;
    if (!ok) bad.push(`${JSON.stringify(c)} → ${JSON.stringify(g).slice(0, 160)}`);
    if (w.T.includes(c.p1) && w.T.includes(c.p2) && !(w.d20 <= w.d21 + c.eps)) triangle = false;
  });
  check(`the action, the tolerance set, the composite and the escaping pairs for all ${combos.length} cases (648 exhaustive, 60 random meanings)`, bad.length === 0, bad.slice(0, 2).join(' | '));
  check('the Lean triangle bound d(s₂, s₀) ≤ d(s₂, s₁) + ε holds in every case with p₁, p₂ in the tolerance set', triangle);
  check('the identity is always in the tolerance set', got.every((g) => g.T.includes('id')));
}

/* ---------- gluing: all eight choices of transitions ---------- */
{
  const bad = [];
  for (const a of [1, -1]) for (const b of [1, -1]) for (const c of [1, -1]) {
    const s = await set({ scene: 'narrative', tr: { 12: a, 23: b, 13: c } }), prod = a * b * c;
    const want = prod > 0 ? [[1, a, a * b], [-1, -a, -a * b]].map(fmtG).sort() : [];
    const ok = s.glue.loop === prod && JSON.stringify(s.glue.frames.slice().sort()) === JSON.stringify(want) && JSON.stringify(s.glue.units.slice().sort()) === JSON.stringify(want)
      && JSON.stringify(s.glue.walk) === JSON.stringify([1, a, a * b, c * a * b]) && s.glue.ok === (prod > 0);
    if (!ok) bad.push(`${a},${b},${c}: ${JSON.stringify(s.glue)}`);
  }
  check('for all eight transitions: a frame exists exactly when the loop product is +1, and the frames and the units agree', bad.length === 0, bad.slice(0, 2).join(' | '));
}
await pick('coboundary'); st = await seek(3);
check('COBOUNDARY: the book\'s units u = (+1, −1, +1) and the frame g = (+1, −1, +1)', st.glue.book === 'coboundary' && st.glue.units.includes('(+1, −1, +1)') && st.glue.frames.includes('(+1, −1, +1)') && st.glue.ok && st.glue.step === 3);
await pick('frustrated'); st = await seek(3);
check('FRUSTRATED: product −1, no frame, back at chapter 1 the loop requires −1', st.glue.loop === -1 && st.glue.frames.length === 0 && st.glue.units.length === 0 && st.glue.walk[3] === -1 && !st.glue.ok);

/* ---------- controls ---------- */
await page.click('#sceneChips [data-scene="lift"]'); await settle(page, 60);
await page.click('#windChips [data-wind="2"]'); st = await state();
check('path chip: two loops, and the card is left', st.lift.wind === '2' && st.preset == null && near(st.lift.endAlpha, [1, 0]));
await page.click('#modeChips [data-mode="history"]'); await settle(page, 60);
check('the cut chips show only under the snapshot rule', await D(() => document.querySelector('[data-modes="snapshot"]').hidden));
await page.click('#modeChips [data-mode="snapshot"]'); await settle(page, 60);
await page.click('#cutChips [data-cut="270"]'); st = await state();
check('cut chip: 270°, the snapshot rule, the jumps at 135° and 315°', st.lift.cut === 270 && st.lift.mode === 'snapshot' && st.lift.ringJumps.join() === '135,315' && (await D(() => !document.querySelector('[data-modes="snapshot"]').hidden)));
await page.keyboard.press('2'); st = await state();
check('key 2 switches to the tolerance scene, and the deck shows its controls only', st.scene === 'tolerance' && (await D(() => document.querySelector('[data-scenes="lift"]').hidden && !document.querySelector('[data-scenes="tolerance"]').hidden && document.querySelector('[data-scenes="narrative"]').hidden)));
await page.click('#baseChips [data-base="1"]'); await page.click('#p1Chips [data-p1="O"]'); await page.click('#p2Chips [data-p2="C"]'); await page.click('#epsChips [data-eps="0.5"]'); st = await state();
{ const w = tolerance(1, 'O', 'C', 0.5, st.tol.m); check('base, p₁, p₂ and ε chips', st.tol.base === 'acb' && st.tol.p1 === 'O' && st.tol.p2 === 'C' && st.tol.eps === 0.5 && st.tol.s2 === w.s2 && st.tol.inC === w.inC); }
{
  const before = (await set({ m: [0, 0, 1, 0, 0, 0] })).tol.m;
  await clickAt(await D(() => window.NL_DEBUG.point.node(3))); st = await state();
  check('clicking the sentence cba cycles its meaning 0 → 0.5', before[3] === 0 && st.tol.m[3] === 0.5 && st.preset == null, JSON.stringify(st.tol.m));
}
await page.keyboard.press('3'); await settle(page, 60);
await set({ tr: { 12: -1, 23: -1, 13: 1 } });
await clickAt(await D(() => window.NL_DEBUG.point.edge('13'))); st = await state();
check('clicking the transition t₁₃ on the stage flips it: the loop product becomes −1', st.scene === 'narrative' && st.glue.tr[13] === -1 && st.glue.loop === -1);
await page.click('#t12Chips [data-t12="1"]'); st = await state();
check('transition chips: t₁₂ = +1 gives the product +1 again', st.glue.tr[12] === 1 && st.glue.loop === 1 && st.glue.frames.length === 2);
await page.click('#random'); st = await state();
check('the random button leaves the card and keeps the scene', st.preset == null && st.scene === 'narrative');
await page.keyboard.press('1'); st = await state();
check('key 1 returns to the lifting scene', st.scene === 'lift');
await pick('monodromy'); const st1 = await state();
await page.keyboard.press(' '); const st2 = await state();
check('right after a card is clicked, Space plays or pauses its rail', st2.playing !== st1.playing && st2.preset === 'monodromy', JSON.stringify([st1.playing, st2.playing]));
if (st2.playing) await page.keyboard.press(' ');
await D(() => window.NL_DEBUG.seek(0)); await page.locator('#stage').focus();
await page.keyboard.press('Space');
check('Space from the start plays the loop', await until(page, () => window.NL_DEBUG.state.t > 0.3));
await page.keyboard.press('Space');

/* ---------- cited stills: the frame each chapter figure shows ---------- */
const stills = [
  ['monodromy', (s) => s.scene === 'lift' && s.lift.mode === 'history' && near(s.lift.alpha, [-1, 0]) && near(s.lift.beta, [1, 0]) && s.t === s.max],
  ['snapshot', (s) => s.lift.mode === 'snapshot' && s.lift.cut === 360 && s.lift.pick === 'beta' && s.lift.switches.join() === '1' && s.t === s.max],
  ['namecut', (s) => s.lift.mode === 'snapshot' && s.lift.cut === 180 && s.lift.ringJumps.join() === '90,270' && s.lift.pick === 'beta' && s.t === s.max],
  ['tolerance', (s) => s.scene === 'tolerance' && s.tol.s2 === 'cab' && !s.tol.inC && s.tol.lean && s.t === s.max],
  ['coboundary', (s) => s.scene === 'narrative' && s.glue.ok && s.glue.frames.includes('(+1, −1, +1)') && s.t === s.max],
  ['frustrated', (s) => s.scene === 'narrative' && !s.glue.ok && s.glue.frames.length === 0 && s.t === s.max]];
for (const [card, ok] of stills) for (const lang of ['zh', 'en']) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const s = await still.evaluate(() => window.NL_DEBUG.state);
  check(`still ${card} (${lang}): the frame carries what its caption names`, ok(s), JSON.stringify(s).slice(0, 300));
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
  for (const [card] of stills) {
    await T.goto(BOOK, ID, `?lang=${lang}${figure ? `&embed=1&preset=${card}` : ''}`, ink);
    await ink.evaluate(() => document.fonts.ready);
    if (!figure) await ink.evaluate((id) => document.querySelector(`[data-preset="${id}"]`).click(), card);
    await ink.evaluate(() => window.NL_DEBUG.seek(window.NL_DEBUG.state.max)); await settle(ink);
    const r = await ink.evaluate(() => {
      const cv = document.querySelector('#cv').getBoundingClientRect(), hud = document.querySelector('.hud-tl').getBoundingClientRect(), chips = document.querySelector('#sceneChips').getBoundingClientRect(), leg = document.querySelector('#legend').getBoundingClientRect();
      const top = Math.max(hud.bottom, chips.bottom) - cv.top, bottom = leg.top - cv.top;
      return { bad: window.canvasText.filter((q) => q.l < -0.5 || q.r > cv.width + 0.5 || q.t < top - 0.5 || q.b > bottom + 0.5).map((q) => q.s), n: window.canvasText.length, scroll: document.documentElement.scrollHeight - innerHeight };
    });
    check(`canvas (${lang}, ${w} × ${h}, ${card}): every label lies inside the stage between the HUD and the legend`, r.bad.length === 0 && r.n > 0 && (!figure || r.scroll <= 0), JSON.stringify(r).slice(0, 300));
  }
}
await ink.close();

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page, 150);
check('English title', (await D(() => document.title)).startsWith('NAMING//LOOP · Names along a path'));
for (const mode of ['history', 'snapshot', 'constant']) { await set({ scene: 'lift', mode }); await seek(0.5); const left = await cjkLeftovers(page); check(`English: no Chinese in the lifting scene, ${mode}, mid-loop`, left.length === 0, left.slice(0, 4).join(' | ')); }
for (const sc of ['tolerance', 'narrative']) for (const t of [0.5, 1.5, 3]) { await set({ scene: sc }); await seek(t); const left = await cjkLeftovers(page); check(`English: no Chinese in the scene ${sc} at t = ${t}`, left.length === 0, left.slice(0, 4).join(' | ')); }

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
