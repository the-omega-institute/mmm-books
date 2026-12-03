#!/usr/bin/env node
// Browser regression suite for APOPHATIC//KERNEL (books/omega-religion/viz/apophatic-blind-kernel/):
//   node books/omega-religion/viz/tests/apophatic-blind-kernel.test.mjs      (or: node tools/node/viz-test.mjs omega-religion)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.AB_DEBUG and checks every claim against an independent computation written here: states are written as the
// chapter writes them (pairs (a, b), readout vectors, label maps, sets of names), relations are sets of name pairs,
// and every set is found by brute force over the finite model, never by calling the page's functions.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-religion', ID = 'apophatic-blind-kernel';

/* ---------- independent models, as the chapter writes them ---------- */
const same = (a, b) => a.length === b.length && [...a].every((x) => b.includes(x));
const pairsOf = (states, read, target) => {           // ordered pairs "x|y" with the same reading and different targets
  const out = [];
  for (const x of states) for (const y of states) if (x !== y && JSON.stringify(read(x)) === JSON.stringify(read(y)) && target(x) !== target(y)) out.push(`${x}|${y}`);
  return out;
};
// chapter 4, the four-state example: x = (a, b), τ(a, b) = (a, ¬b), q constant, Γ = {0, 1, a, ¬a}, target b
const TWS = { 's₀⁺': [0, 1], 's₀⁻': [0, 0], 's₁⁺': [1, 1], 's₁⁻': [1, 0] };
const twNames = Object.keys(TWS), tau = (x) => twNames.find((y) => TWS[y][0] === TWS[x][0] && TWS[y][1] !== TWS[x][1]);
const LEX = [() => 0, () => 1, (x) => TWS[x][0], (x) => 1 - TWS[x][0]];
const CAND = { xor: (x) => TWS[x][0] ^ TWS[x][1], notb: (x) => 1 - TWS[x][1], a: (x) => TWS[x][0] };
const twRead = (k, cand) => (x) => [...LEX.slice(0, Math.min(k, 4)).map((d) => d(x)), ...(k >= 5 ? [CAND[cand](x)] : [])];
const twBlind = pairsOf(twNames, (x) => LEX.map((d) => d(x)), (x) => TWS[x][1]);
// section 4.1, the six-state table: (D₁, D₂, D₃) and the target
const PET = { 'x₁': [0, 0, 0], 'x₂': [0, 1, 1], 'x₃': [1, 2, 2], 'x₄': [1, 2, 3], 'x₅⁺': [1, 2, 3], 'x₅⁻': [1, 2, 3] };
const peNames = Object.keys(PET);
const peRead = (k) => (x) => PET[x].slice(0, k);
const K = (states, read, Pset) => states.filter((a) => states.every((x) => JSON.stringify(read(x)) !== JSON.stringify(read(a)) || Pset.includes(x)));
const M = (states, read, Pset) => states.filter((a) => states.some((x) => JSON.stringify(read(x)) === JSON.stringify(read(a)) && Pset.includes(x)));
// section 4.2: f and the empty fiber over b₄
const FOF = { 's₁': 'b₁', 's₂': 'b₂', 's₃': 'b₃', 's₄': 'b₃', 's₅': 'b₃' }, LABELS = ['b₁', 'b₂', 'b₃', 'b₄'], IMAGE = ['b₁', 'b₂', 'b₃'];
const foNames = Object.keys(FOF);
function phase(fiber, A) {
  if (!fiber.length) return 'impossible';
  const pos = fiber.filter((x) => A.includes(x)).length;
  return pos === fiber.length ? 'stableTrue' : pos === 0 ? 'stableFalse' : 'undecided';
}
function images(A) {
  const comp = foNames.filter((x) => !A.includes(x)), imgC = [...new Set(comp.map((x) => FOF[x]))], fA = new Set(A.map((x) => FOF[x]));
  const cImg = IMAGE.filter((b) => !fA.has(b)), pre = foNames.filter((x) => fA.has(FOF[x]));
  return { imgC, cImg, equal: same(imgC, cImg), sat: same(pre, A), pre };
}
// section 4.2, Jizang's chain
const U = [['s₁'], ['s₁', 's₂'], ['s₁', 's₂', 's₃'], ['s₁', 's₂', 's₃', 's₄'], ['s₁', 's₂', 's₃', 's₄', 's₅']], P0 = ['s₁'];
const minus = (a, b) => a.filter((x) => !b.includes(x));

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.AB_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const scene = async (id) => { await page.click(`#sceneChips [data-scene="${id}"]`); await settle(page, 60); };
const names = await D(() => window.AB_DEBUG.names);
const named = (list, pairs) => pairs.map((p) => p.split(',').map((i) => list[+i]).join('|'));
const idx = (list, xs) => xs.map((i) => list[i]);
const hud = async () => `${await page.textContent('#hudBig')} ${await page.textContent('#hudSub')}`;

/* ---------- opening view; the twist ---------- */
let st = await state();
check('opens on the card BLIND-PAIR: all four names added, candidate a ⊕ b waiting', st.preset === 'twist' && st.scene === 'twist' && st.step === 4 && st.cand === 'xor' && !st.playing, JSON.stringify(st));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
check('the page lists the four states of the chapter in order', JSON.stringify(names.twist) === JSON.stringify(twNames) && JSON.stringify(names.peel) === JSON.stringify(peNames) && JSON.stringify(names.four) === JSON.stringify(foNames));
let tw = await D(() => window.AB_DEBUG.twist());
check('blindResidual(Γ, q, b): the four ordered τ-pairs, on the page and here', same(named(names.twist, tw.blind), twBlind) && twBlind.length === 4 && twBlind.every((p) => { const [x, y] = p.split('|'); return tau(x) === y; }), JSON.stringify(named(names.twist, tw.blind)));
const twCounts = [0, 1, 2, 3, 4, 5].map((k) => pairsOf(twNames, twRead(k, 'xor'), (x) => TWS[x][1]));
check('defect pairs as the four names and then a ⊕ b are added: 8, 8, 8, 4, 4, 0, the same sets as here', tw.defects.every((d, k) => same(named(names.twist, d), twCounts[k])) && JSON.stringify(twCounts.map((d) => d.length)) === '[8,8,8,4,4,0]', JSON.stringify(tw.defects.map((d) => d.length)));
check('after the whole lexicon the defect equals the blind residual', same(named(names.twist, tw.defects[4]), twBlind));
check('the lexicon hides τ and τ flips the target', tw.hidden === LEX.every((d) => twNames.every((x) => d(tau(x)) === d(x))) && tw.hidden && tw.targetNegating === twNames.every((x) => TWS[tau(x)][1] === 1 - TWS[x][1]) && tw.targetNegating);
for (const c of ['xor', 'notb', 'a']) {
  const f = CAND[c], negating = twNames.every((x) => f(tau(x)) === 1 - f(x)), productive = twBlind.some((p) => { const [x, y] = p.split('|'); return f(x) !== f(y); });
  const escape = twNames.some((x) => twNames.some((y) => LEX.every((d) => d(x) === d(y)) && f(x) !== f(y)));
  const pg = tw.cand[c];
  check(`candidate ${c}: flipped ${negating}, productive ${productive}, escapes the closure ${escape}`, pg.negating === negating && pg.productive === productive && pg.escape === escape && JSON.stringify(pg.values) === JSON.stringify(twNames.map(f)));
}
check('a ⊕ b and ¬b are flipped, split the blind pairs and escape; a does none of the three', tw.cand.xor.escape && tw.cand.notb.escape && !tw.cand.a.negating && !tw.cand.a.productive && !tw.cand.a.escape);
check('the readout says 4 and that all are τ-pairs', (await page.textContent('#roTwBlind')).trim() === '4' && (await page.textContent('#roTwBlindSub')).includes('τ'));
await page.click('#candChips [data-cand="a"]'); await D(() => window.AB_DEBUG.seek(5)); st = await state();
const aDef = pairsOf(twNames, twRead(5, 'a'), (x) => TWS[x][1]);
check('candidate a: the final defect stays at 4 (the blind pairs), and the card is left', st.cand === 'a' && st.preset === null && aDef.length === 4 && same(named(names.twist, (await D(() => window.AB_DEBUG.twist())).defects[5]), aDef) && (await hud()).includes('4'));
await page.keyboard.press('c'); st = await state();
check('C cycles the candidate (a → a ⊕ b)', st.cand === 'xor', st.cand);
check('ESCAPE plays from four names to the candidate', await playsAfter(page, () => pick('escape'), () => { const d = window.AB_DEBUG.state; return d.scene === 'twist' ? d : null; }));
await D(() => window.AB_DEBUG.seek(5)); check('ESCAPE at its end: the defect is 0', (await page.textContent('#hudSub')).includes('0') && (await page.textContent('#roTwDefect')).trim().endsWith('[0]'), await page.textContent('#roTwDefect'));

/* ---------- the keyboard: Space after a click ---------- */
await pick('peel'); st = await state();
await page.keyboard.press(' '); let st2 = await state();
check('right after PEEL is clicked, Space pauses its playback instead of pressing the card again', st.playing && !st2.playing && st2.preset === 'peel', JSON.stringify([st.playing, st2.playing, st2.preset]));
await page.keyboard.press(' ');
check('and Space again plays on', await until(page, () => window.AB_DEBUG.state.playing || window.AB_DEBUG.state.t >= window.AB_DEBUG.state.max));

/* ---------- the peel ---------- */
let pe = await D(() => window.AB_DEBUG.peel());
const peTarget = (Pset) => (x) => (Pset.includes(x) ? 1 : 0);
let Pset = ['x₅⁺'];
const peCounts = [0, 1, 2, 3].map((k) => pairsOf(peNames, peRead(k), peTarget(Pset)));
check('PEEL: the ordered defects along S₀ ⊂ S₁ ⊂ S₂ ⊂ S₃ are 10, 6, 6, 4, the same sets as here', pe.defects.every((d, k) => same(named(names.peel, d), peCounts[k])) && JSON.stringify(peCounts.map((d) => d.length)) === '[10,6,6,4]', JSON.stringify(pe.defects.map((d) => d.length)));
check('each defect set contains the next (escape_refinement_antitone on this filtration)', [1, 2, 3].every((k) => peCounts[k].every((p) => peCounts[k - 1].includes(p))));
const peBlind = pairsOf(peNames, (x) => PET[x], peTarget(Pset));
check('the defect of the whole lexicon is the blind residual {x₄, x₅⁺}, {x₅⁺, x₅⁻}', same(named(names.peel, pe.blind), peBlind) && same(peBlind, ['x₄|x₅⁺', 'x₅⁺|x₄', 'x₅⁺|x₅⁻', 'x₅⁻|x₅⁺']));
const r3 = (x) => PET[x];
const Kp = K(peNames, r3, Pset), Mp = M(peNames, r3, Pset), Kc = K(peNames, r3, minus(peNames, Pset)), Mc = M(peNames, r3, minus(peNames, Pset));
check('DARKNESS (full readout): K(P) = ∅, M(P) = {x₄, x₅⁺, x₅⁻}, K(Pᶜ) = {x₁, x₂, x₃}, M(Pᶜ) = X, K(P) = (M(Pᶜ))ᶜ',
  Kp.length === 0 && same(Mp, ['x₄', 'x₅⁺', 'x₅⁻']) && same(Kc, ['x₁', 'x₂', 'x₃']) && same(Mc, peNames) && same(idx(names.peel, pe.modal[3].K), Kp) && same(idx(names.peel, pe.modal[3].M), Mp) && same(idx(names.peel, pe.modal[3].Kc), Kc) && pe.modal[3].dual);
check('K and M agree with the page at every stage of the filtration', [0, 1, 2, 3].every((k) => same(idx(names.peel, pe.modal[k].K), K(peNames, peRead(k), Pset)) && same(idx(names.peel, pe.modal[k].M), M(peNames, peRead(k), Pset)) && pe.modal[k].dual));
await pick('dark'); st = await state();
check('DARKNESS: modal rows on, full readout, K(P) written as ∅', st.modal && st.step === 3 && (await page.textContent('#roPeModal')).includes('K(P) = ∅'));
// click x₄ into P: the target changes and everything is recomputed
const tokens = await D(() => window.AB_DEBUG.tokens());
await page.mouse.click(tokens[3].x, tokens[3].y); await settle(page, 60); st = await state();
Pset = ['x₄', 'x₅⁺']; pe = await D(() => window.AB_DEBUG.peel());
check('clicking x₄ puts it into P and leaves the card', JSON.stringify(idx(names.peel, st.P)) === JSON.stringify(['x₄', 'x₅⁺']) && st.preset === null, JSON.stringify(st));
check('with P = {x₄, x₅⁺} the defects and the blind residual match the independent count', [0, 1, 2, 3].every((k) => same(named(names.peel, pe.defects[k]), pairsOf(peNames, peRead(k), peTarget(Pset)))) && same(named(names.peel, pe.blind), pairsOf(peNames, r3, peTarget(Pset))));
check('and K(P), M(P) at the full readout still match', same(idx(names.peel, pe.modal[3].K), K(peNames, r3, Pset)) && same(idx(names.peel, pe.modal[3].M), M(peNames, r3, Pset)));
await page.mouse.click(tokens[3].x, tokens[3].y); await settle(page, 60);
check('a second click takes it out again', JSON.stringify(idx(names.peel, (await state()).P)) === JSON.stringify(['x₅⁺']));

/* ---------- the four phases ---------- */
await pick('four');
let fo = await D(() => window.AB_DEBUG.four());
let A = ['s₁', 's₃'];
const pre = images(A).pre;
check('FOUR-PHASES: the states missing for saturation are s₄ and s₅', same(idx(names.four, fo.miss), minus(pre, A)) && same(minus(pre, A), ['s₄', 's₅']));
const steps = [A, [...A, 's₄'], [...A, 's₄', 's₅']];
check('phases at each step: (stableTrue, stableFalse, undecided, impossible) and then b₃ stably true; exactly one each',
  fo.steps.every((s, k) => s.phases.every((p, b) => p.length === 1 && p[0] === phase(foNames.filter((x) => FOF[x] === LABELS[b]), steps[k])))
  && JSON.stringify(steps.map((a) => LABELS.map((b) => phase(foNames.filter((x) => FOF[x] === b), a)))) === JSON.stringify([['stableTrue', 'stableFalse', 'undecided', 'impossible'], ['stableTrue', 'stableFalse', 'undecided', 'impossible'], ['stableTrue', 'stableFalse', 'stableTrue', 'impossible']]));
check('f(Aᶜ) = {b₂, b₃} ≠ {b₂} = (f(A))ᶜ at A = {s₁, s₃}; equal exactly when saturated, at every step',
  same(idx(names.labels, fo.steps[0].imgC), ['b₂', 'b₃']) && same(idx(names.labels, fo.steps[0].cImg), ['b₂']) && fo.steps.every((s, k) => { const I = images(steps[k]); return s.equal === I.equal && s.sat === I.sat && I.equal === I.sat && same(idx(names.labels, s.imgC), I.imgC) && same(idx(names.labels, s.cImg), I.cImg); }));
check('the HUD of FOUR-PHASES writes the inequality', (await page.textContent('#hudSub')).includes('≠'));
check('SATURATE plays the missing states in', await playsAfter(page, () => pick('saturate'), () => { const d = window.AB_DEBUG.state; return d.scene === 'four' ? d : null; }));
await D(() => window.AB_DEBUG.seek(2)); await settle(page);
check('SATURATE at its end: the HUD writes f(Aᶜ) = (f(A))ᶜ', /\{b₂\} = \{b₂\}/.test(await page.textContent('#hudSub')), await page.textContent('#hudSub'));
const ftok = await D(() => window.AB_DEBUG.tokens());
await page.mouse.click(ftok[1].x, ftok[1].y); await settle(page, 60); st = await state(); fo = await D(() => window.AB_DEBUG.four());
A = ['s₁', 's₂', 's₃'];
check('clicking s₂ adds it to A, leaves the card and restarts the rail', JSON.stringify(idx(names.four, st.A)) === JSON.stringify(A) && st.preset === null && st.step === 0);
check('with A = {s₁, s₂, s₃}: phases and images match here', fo.steps[0].phases.every((p, b) => p[0] === phase(foNames.filter((x) => FOF[x] === LABELS[b]), A)) && fo.steps[0].equal === images(A).equal && fo.steps.length === minus(images(A).pre, A).length + 1);

/* ---------- the fourfold two truths ---------- */
const ch = await D(() => window.AB_DEBUG.chain());
check('every level: relNeg(U_k, P₀) = (U_(k−1) \\ P₀) ∪ (U_k \\ U_(k−1)), the two parts disjoint', ch.every((c, j) => {
  const k = j + 1, neg = minus(U[k], P0), old = minus(U[k - 1], P0), fresh = minus(U[k], U[k - 1]);
  return same(idx(names.chain, c.neg), neg) && same(idx(names.chain, c.old), old) && same(idx(names.chain, c.fresh), fresh) && same(neg, [...old, ...fresh]) && !old.some((x) => fresh.includes(x)) && c.decomposes && c.split;
}));
const regions = [1, 2, 3, 4].map((k) => minus(U[k], U[k - 1]));
check('the new regions are {s₂}, {s₃}, {s₄}, {s₅}: pairwise disjoint, none equal to P₀', JSON.stringify(regions) === JSON.stringify([['s₂'], ['s₃'], ['s₄'], ['s₅']]) && ch[3].disjoint && ch[3].noneP0 && regions.every((r, i) => regions.every((s, j) => i === j || !r.some((x) => s.includes(x)))));
check('FOURFOLD plays the four levels', await playsAfter(page, () => pick('jizang'), () => { const d = window.AB_DEBUG.state; return d.scene === 'chain' ? d : null; }));
await D(() => window.AB_DEBUG.seek(3)); await settle(page);
check('FOURFOLD at level 4: relNeg(U₄, P₀) = {s₂, s₃, s₄, s₅} = {s₂, s₃, s₄} ∪ {s₅}', (await page.textContent('#hudSub')).includes('{s₂, s₃, s₄, s₅} = {s₂, s₃, s₄} ∪ {s₅}'));

/* ---------- the stills a chapter cites: the frame carries the numbers of its caption ---------- */
const STILLS = {
  twist: async (s, p) => s.step === 4 && (await p.textContent('#hudSub')).includes('4'),
  escape: async (s, p) => s.step === 5 && s.cand === 'xor' && /\b0\b/.test(await p.textContent('#hudSub')),
  peel: async (s, p) => s.step === 3 && !s.modal && (await p.textContent('#hudSub')).includes('4'),
  dark: async (s, p) => s.step === 3 && s.modal && (await p.textContent('#hudSub')).includes('K(P) = ∅'),
  four: async (s, p) => s.step === 0 && (await p.textContent('#hudSub')).includes('≠'),
  saturate: async (s, p) => s.step === 2 && /\{b₂\} = \{b₂\}/.test(await p.textContent('#hudSub')),
  jizang: async (s, p) => s.step === 3 && (await p.textContent('#hudSub')).includes('∪ {s₅}')
};
for (const lang of ['zh', 'en']) for (const [card, ok] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang), s = await still.evaluate(() => window.AB_DEBUG.state);
  check(`still ${card} (${lang}): at rest on the frame its caption describes`, !s.playing && s.preset === card && await ok(s, still), JSON.stringify(s));
  await still.context().close();
}

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page, 100);
check('English title', (await D(() => document.title)).startsWith('APOPHATIC//KERNEL · Apophatic blind kernel'));
for (const sc of ['twist', 'peel', 'four', 'chain']) { await scene(sc); const left = await cjkLeftovers(page); check(`English: no Chinese left in the scene ${sc} after free play`, left.length === 0, left.slice(0, 4).join(' | ')); }
await page.click('#modalChip'); await scene('peel'); { const left = await cjkLeftovers(page); check('English: no Chinese left with the modal rows on', left.length === 0, left.slice(0, 4).join(' | ')); }
await D(() => localStorage.removeItem('tr-lang'));

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
