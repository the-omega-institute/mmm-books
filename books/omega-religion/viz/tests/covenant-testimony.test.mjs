#!/usr/bin/env node
// Browser regression suite for COVENANT//TESTIMONY (books/omega-religion/viz/covenant-testimony/):
//   node books/omega-religion/viz/tests/covenant-testimony.test.mjs      (or: node tools/node/viz-test.mjs omega-religion)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.CT_DEBUG and checks every claim against an independent computation written here: the ledger as a list of
// forbidden actions, histories as (ledger, action) pairs, obligations as truth tables on the four states, contracts as
// maps from readings to Booleans, and the witness graph as source → witness → conclusion. Every set, count and
// witness is found here by brute force over the finite model, never by calling the page's functions.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-religion', ID = 'covenant-testimony';

/* ---------- independent models, as the chapter writes them ---------- */
const same = (a, b) => a.length === b.length && [...a].every((x) => b.includes(x));
const subset = (a, b) => a.every((x) => b.includes(x));
const range = (n) => Array.from({ length: n }, (_, i) => i);
// section 5.1: four actions in x₀; r₁ forbids a₁, r₂ forbids a₂, r₃ forbids a₃
const ACTS = ['a₁', 'a₂', 'a₃', 'a₄'], RECS = ['r₁', 'r₂', 'r₃'], FORBIDS = { 'r₁': 'a₁', 'r₂': 'a₂', 'r₃': 'a₃' };
const ledger = (k) => RECS.slice(0, k);
const consistentActions = (L) => ACTS.filter((a) => L.every((r) => FORBIDS[r] !== a));
// two histories that both give ten coins now
const HIST = { h_free: { L: ledger(2), act: 'a₃' }, h_vowed: { L: ledger(3), act: 'a₄' } };
const endpoint = (h) => (['a₃', 'a₄'].includes(h.act) ? 'e₀' : h.act === 'a₁' ? 'e₋' : 'e∅');
const perms = (h) => consistentActions(h.L);
const evaluation = (h) => (h.L.includes('r₃') ? 'ex voto' : 'sine voto');
/** How many maps g from the readings of `read` to `values` satisfy target = g ∘ read on both histories. */
function maps(read, target, values) {
  const hs = Object.values(HIST), dom = [...new Set(hs.map((h) => JSON.stringify(read(h))))];
  let n = 0, total = 0;
  const go = (i, g) => {
    if (i === dom.length) { total++; if (hs.every((h) => JSON.stringify(g[JSON.stringify(read(h))]) === JSON.stringify(target(h)))) n++; return; }
    for (const v of values) go(i + 1, { ...g, [dom[i]]: v });
  };
  go(0, {});
  return { works: n, total };
}
const POWER = range(16).map((m) => ACTS.filter((_, i) => (m >> i) & 1));
// the outward interface on Bool × Bool, states in the order (0,0), (0,1), (1,0), (1,1)
const STATES = [[0, 0], [0, 1], [1, 0], [1, 1]], SNAME = STATES.map(([a, b]) => `(${a},${b})`);
const QS = { const: () => 'u', a: ([a]) => String(a), ab: ([a, b]) => `${a}${b}` };
const OB = (m) => (i) => (m >> i) & 1;                  // obligation m is true at state i when bit i of m is set
const factors = (m, q) => {                               // is there c : readings → Bool with OB(m) = c ∘ q ?
  const B = [...new Set(STATES.map(q))];
  return range(1 << B.length).some((c) => range(4).every((i) => ((c >> B.indexOf(q(STATES[i]))) & 1) === OB(m)(i)));
};
const constantOnFibers = (m, q) => range(4).every((i) => range(4).every((j) => q(STATES[i]) !== q(STATES[j]) || OB(m)(i) === OB(m)(j)));
const collisions = (q) => { const out = []; for (const i of range(4)) for (const j of range(4)) if (i < j && q(STATES[i]) === q(STATES[j])) out.push([i, j]); return out; };
const DELTA11 = 0b1000, TARGET_B = range(4).reduce((m, i) => m | (STATES[i][1] << i), 0), SCOPE_A = range(4).reduce((m, i) => m | (STATES[i][0] << i), 0);
// section 5.2: c holds if one admitted witness Rᵢ holds; Rᵢ holds if its source is available
const ARCH = { ind: { sources: ['s₁', 's₂', 's₃'], src: ['s₁', 's₂', 's₃'] }, shared: { sources: ['s₀'], src: ['s₀', 's₀', 's₀'] } };
const provable = (arch, avail) => ARCH[arch].src.some((s) => avail.includes(s));
const subsets = (xs) => range(1 << xs.length).map((m) => xs.filter((_, i) => (m >> i) & 1));
function sourceFacts(arch) {
  const xs = ARCH[arch].sources, all = subsets(xs);
  const minimal = all.filter((S) => provable(arch, S) && S.every((s) => !provable(arch, S.filter((t) => t !== s))));
  const cuts = all.filter((K) => !provable(arch, xs.filter((s) => !K.includes(s))));
  const hitting = all.filter((K) => minimal.every((M) => M.some((s) => K.includes(s))));
  const capture = Math.min(...all.filter((U) => ARCH[arch].src.every((s) => U.includes(s))).map((U) => U.length));
  return { minimal, cuts, hitting, minCut: Math.min(...cuts.map((K) => K.length)), minHit: Math.min(...hitting.map((K) => K.length)), capture };
}
const REPORT = { 'R₁': { content: 1, signature: true }, 'R₄': { content: 1, signature: false } };

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.CT_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const scene = async (id) => { await page.click(`#sceneChips [data-scene="${id}"]`); await settle(page, 60); };
const names = await D(() => window.CT_DEBUG.names);
const idx = (list, xs) => xs.map((i) => list[i]);
const txt = async (sel) => (await page.textContent(sel)).trim();

/* ---------- opening view; the vow ledger ---------- */
let st = await state();
check('opens on the card VOW-LEDGER: all three records appended, at rest', st.preset === 'vows' && st.scene === 'ledger' && st.step === 3 && !st.playing, JSON.stringify(st));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
check('the page names the actions, records and states of the chapter in order', JSON.stringify(names.acts) === JSON.stringify(ACTS) && JSON.stringify(names.recs) === JSON.stringify(RECS) && JSON.stringify(names.states) === JSON.stringify(SNAME));
const lg = await D(() => window.CT_DEBUG.ledger());
const lgHere = [0, 1, 2, 3].map((k) => consistentActions(ledger(k)));
check('consistentActions(L_k, x₀) for k = 0 … 3 is {a₁ … a₄}, {a₂, a₃, a₄}, {a₃, a₄}, {a₄}, the same sets as here',
  lg.every((c, k) => same(idx(ACTS, c), lgHere[k])) && JSON.stringify(lgHere.map((c) => c.length)) === '[4,3,2,1]', JSON.stringify(lg));
check('each appended record shrinks the consistent actions (appended_record_shrinks_consistent_actions on this ledger)', [1, 2, 3].every((k) => subset(lgHere[k], lgHere[k - 1])));
check('the readouts at L₃: {a₄}, the chain 4 → 3 → 2 → [1], r₃ rules out a₃', (await txt('#roLgSet')) === '{a₄}' && (await txt('#roLgChain')).startsWith('4 → 3 → 2 → [1]') && (await txt('#roLgNew')) === 'r₃ → {a₃}');
await D(() => window.CT_DEBUG.seek(1)); await settle(page);
check('at L₁ the HUD and the pill say 3 actions left', (await txt('#hudSub')).includes('{a₂, a₃, a₄}') && (await txt('#pillMain')).endsWith('3'), await txt('#hudSub'));
check('VOW-LEDGER plays the records in', await playsAfter(page, () => pick('vows'), () => window.CT_DEBUG.state));

/* ---------- the keyboard: Space after a click ---------- */
await pick('endpoint'); st = await state();
await page.keyboard.press(' '); let st2 = await state();
check('right after SAME-ENDPOINT is clicked, Space pauses its playback instead of pressing the card again', st.playing && !st2.playing && st2.preset === 'endpoint', JSON.stringify([st.playing, st2.playing, st2.preset]));
await page.keyboard.press(' ');
check('and Space again plays on', await until(page, () => window.CT_DEBUG.state.playing || window.CT_DEBUG.state.t >= window.CT_DEBUG.state.max));

/* ---------- one endpoint, two commitments ---------- */
const ep = await D(() => window.CT_DEBUG.endpoint());
const hf = HIST.h_free, hv = HIST.h_vowed;
check('h_free = (L₂, a₃) and h_vowed = (L₃, a₄): the same endpoint e₀, permissions {a₃, a₄} and {a₄}, evaluations apart',
  ep.hist[0].name === 'h_free' && ep.hist[0].k === 2 && idx(ACTS, [ep.hist[0].act])[0] === hf.act && ep.hist[1].k === 3 && idx(ACTS, [ep.hist[1].act])[0] === hv.act
  && ep.hist.every((h) => h.endpoint === 'e₀') && endpoint(hf) === endpoint(hv)
  && same(idx(ACTS, ep.hist[0].perms), perms(hf)) && same(idx(ACTS, ep.hist[1].perms), perms(hv)) && !same(perms(hf), perms(hv))
  && ep.hist[0].evaluation.endsWith(evaluation(hf)) && ep.hist[1].evaluation.endsWith(evaluation(hv)) && evaluation(hf) !== evaluation(hv), JSON.stringify(ep.hist));
const cand = maps(endpoint, perms, POWER);
check('no statePermissions reads the endpoint alone: 0 of the 16 candidates work, here and on the page', cand.total === 16 && cand.works === 0 && ep.cands.total === 16 && ep.cands.works === 0);
const evE = maps(endpoint, evaluation, ['sine voto', 'ex voto']), evP = maps(perms, evaluation, ['sine voto', 'ex voto']), evJ = maps((h) => [endpoint(h), perms(h)], evaluation, ['sine voto', 'ex voto']);
check('the evaluation is not read off the endpoint (0 of 2), but is read off the permissions and the join (1 of 4 each)',
  evE.works === 0 && evE.total === 2 && evP.works === 1 && evP.total === 4 && evJ.works === 1 && evJ.total === 4
  && [evE, evP, evJ].every((e, j) => ep.evals[j].works === e.works && ep.evals[j].total === e.total), JSON.stringify(ep.evals));
check('the readings: the endpoint merges the histories, the permissions and the join keep them apart', ep.reads[0][0] === ep.reads[0][1] && ep.reads[1][0] !== ep.reads[1][1] && ep.reads[2][0] !== ep.reads[2][1]);
await D(() => window.CT_DEBUG.seek(0)); await settle(page);
check('at the endpoint readout the pill says SAME READING ✓ and the HUD names e₀', (await txt('#pillMain')).endsWith('✓') && (await txt('#hudSub')).includes('e₀'));
await D(() => window.CT_DEBUG.seek(2)); await settle(page);
check('at the join the HUD writes the two readings apart', (await txt('#hudSub')).includes('≠') && (await txt('#roEpCand')).includes('0'));

/* ---------- the outward interface ---------- */
await pick('letter'); await D(() => window.CT_DEBUG.seek(16)); await settle(page);
const itf = await D(() => window.CT_DEBUG.interface());
for (const q of ['const', 'a', 'ab']) {
  const fac = range(16).map((m) => factors(m, QS[q])), con = range(16).map((m) => constantOnFibers(m, QS[q]));
  check(`interface ${q}: the factorable obligations and the fiber-constant ones are the same 16 bits, here and on the page`,
    JSON.stringify(itf[q].factor) === JSON.stringify(fac) && JSON.stringify(itf[q].aligned) === JSON.stringify(con) && JSON.stringify(fac) === JSON.stringify(con));
  check(`interface ${q}: colliding pairs as here`, JSON.stringify(itf[q].collide) === JSON.stringify(collisions(QS[q])));
}
check('the counts are 2, 4 and 16 (2 to the number of fibers)', [['const', 2], ['a', 4], ['ab', 16]].every(([q, n]) => range(16).filter((m) => factors(m, QS[q])).length === n && itf[q].factor.filter(Boolean).length === n));
check('the ritual interface: (1,0) and (1,1) collide, and the collision obligation δ₁₁ of (1,1) does not factor', collisions(QS.a).some(([i, j]) => i === 2 && j === 3) && !factors(DELTA11, QS.a) && !itf.a.factor[DELTA11]);
check('the injective interface: no collision, and every obligation factors', collisions(QS.ab).length === 0 && range(16).every((m) => factors(m, QS.ab)));
check('the tags: δ₁₁ = [0001], b = [0101], a = [0011] in the state order', DELTA11 === 8 && TARGET_B === 10 && SCOPE_A === 12);
st = await state();
check('LETTER: ritual interface, δ₁₁ in view, all 16 checked; 4 / 16 in the readout', st.iface === 'a' && st.focus === DELTA11 && st.step === 16 && (await txt('#roIfCount')) === '4 / 16' && (await txt('#roIfFocus')).includes('✗'), JSON.stringify(st));
const rl = await D(() => window.CT_DEBUG.relay());
const bThroughC = range(4).every((i) => range(4).every((j) => QS.a(STATES[i]) !== QS.a(STATES[j]) || QS.ab(STATES[i]) === QS.ab(STATES[j])));
check('the witness chain: target b factors through reportB = (a, b), scope a through reportC = a, b not through reportC',
  factors(TARGET_B, QS.ab) && factors(SCOPE_A, QS.a) && !factors(TARGET_B, QS.a) && rl.targetB && rl.scopeC && !rl.targetC && rl.bThroughC === bThroughC && !bThroughC);
check('LETTER plays the 16 checks', await playsAfter(page, () => pick('letter'), () => window.CT_DEBUG.state));
await D(() => window.CT_DEBUG.seek(8)); await settle(page);
const half = range(8).filter((m) => factors(m, QS.a)).length;
check('halfway through the scan the count is the number factoring among the first 8', (await txt('#roIfCount')) === `${half} / 8`, await txt('#roIfCount'));
await page.keyboard.press('i'); st = await state();
check('I cycles the interface (a → (a, b)) and leaves the card', st.iface === 'ab' && st.preset === null);
await pick('heart'); st = await state();
check('HEART: injective interface, 16 / 16', st.iface === 'ab' && st.step === 16 && (await txt('#roIfCount')) === '16 / 16' && (await txt('#pillSub')).endsWith('✓'));
await pick('relay'); st = await state();
check('RELAY: ritual interface with the target b in view; b does not factor', st.iface === 'a' && st.focus === TARGET_B && (await txt('#roIfFocus')).includes('✗') && (await txt('#roIfRelay')).endsWith('✗'));
const chips = await D(() => window.CT_DEBUG.chips());
await page.mouse.click(chips[3].x, chips[3].y); await settle(page, 60); st = await state();
check('clicking the obligation [1100] puts it in view and leaves the card; it factors through a', st.focus === 3 && st.preset === null && factors(3, QS.a) && !(await txt('#roIfFocus')).includes(': none') && (await txt('#roIfFocus')).includes('✓'), JSON.stringify(st));

/* ---------- the witness graph ---------- */
for (const arch of ['ind', 'shared']) {
  const sr = await D((a) => window.CT_DEBUG.sources(a), arch), F = sourceFacts(arch), xs = ARCH[arch].sources;
  check(`${arch}: minimal supports, least cut, least hitting set and capture number as here`,
    sr.minimal.length === F.minimal.length && sr.minimal.every((M) => F.minimal.some((N) => same(idx(xs, M), N))) && sr.minCut === F.minCut && sr.minHit === F.minHit && sr.capture === F.capture, JSON.stringify(sr));
  check(`${arch}: K is a cut exactly when it meets every minimal support (source_cutset_hitting_duality on this graph)`, subsets(xs).every((K) => F.cuts.some((C) => same(C, K)) === F.hitting.some((H) => same(H, K))) && F.minCut === F.minHit);
}
check('independent sources: formula s₁ ∨ s₂ ∨ s₃, minimal supports the three singletons, least cut 3, capture 3', sourceFacts('ind').minCut === 3 && sourceFacts('ind').capture === 3 && (await D(() => window.CT_DEBUG.sources('ind'))).short === 's₁ ∨ s₂ ∨ s₃');
check('a common source: formula s₀ ∨ s₀ ∨ s₀ collapses to s₀, least cut 1, capture 1', sourceFacts('shared').minCut === 1 && sourceFacts('shared').capture === 1 && (await D(() => window.CT_DEBUG.sources('shared'))).short === 's₀');
check('admission: R₁ and R₄ carry the same content, R₁ is admitted and R₄ (signature failed) is not',
  REPORT['R₁'].content === REPORT['R₄'].content && REPORT['R₁'].signature && !REPORT['R₄'].signature && JSON.stringify((await D(() => window.CT_DEBUG.sources('ind'))).forged) === '[true,true,true,false]');
check('THREE-SOURCES plays the removals', await playsAfter(page, () => pick('independent'), () => window.CT_DEBUG.state));
for (const k of [0, 1, 2, 3]) {
  await D((t) => window.CT_DEBUG.seek(t), k); const sr = await D(() => window.CT_DEBUG.sources());
  const removed = idx(ARCH.ind.sources, sr.removed), avail = ARCH.ind.sources.filter((s) => !removed.includes(s)), pv = provable('ind', avail);
  check(`independent, ${k} removed: c provable ${pv}, a valid proof exactly when provable, ending at c from an available source`,
    removed.length === k && sr.provable === pv && (pv ? sr.proof.length === 3 && sr.proof[2] === 'c' && avail.includes(sr.proof[0]) : sr.proof.length === 0), JSON.stringify(sr));
}
await pick('independent'); await D(() => window.CT_DEBUG.seek(0)); await settle(page);
const toks = await D(() => window.CT_DEBUG.tokens());
await page.mouse.click(toks[1].x, toks[1].y); await settle(page, 60); st = await state();
let sr = await D(() => window.CT_DEBUG.sources());
check('clicking s₂ removes it and leaves the card; c is still provable', st.preset === null && st.step === 1 && JSON.stringify(idx(ARCH.ind.sources, sr.removed)) === '["s₂"]' && sr.provable === provable('ind', ['s₁', 's₃']), JSON.stringify([st, sr]));
await page.mouse.click(toks[1].x, toks[1].y); await settle(page, 60); st = await state(); sr = await D(() => window.CT_DEBUG.sources());
check('a second click puts s₂ back', st.step === 0 && sr.removed.length === 0 && sr.provable);
check('COMMON-SOURCE plays the one removal', await playsAfter(page, () => pick('shared'), () => window.CT_DEBUG.state));
await D(() => window.CT_DEBUG.seek(1)); await settle(page); sr = await D(() => window.CT_DEBUG.sources());
check('COMMON-SOURCE at its end: s₀ removed, c unprovable, pill LEAST CUT 1', !sr.provable && !provable('shared', []) && (await txt('#pillMain')).endsWith('1') && (await txt('#roSrCut')).includes('✓'));

/* ---------- the stills a chapter cites: the frame carries the numbers of its caption ---------- */
const sub = (p) => p.textContent('#hudSub');
const STILLS = {
  vows: async (s, p) => s.scene === 'ledger' && s.step === 3 && (await sub(p)).includes('{a₄}'),
  endpoint: async (s, p) => s.scene === 'endpoint' && s.step === 2 && (await sub(p)).includes('≠'),
  letter: async (s, p) => s.iface === 'a' && s.focus === DELTA11 && s.step === 16 && (await sub(p)).includes('4 / 16'),
  heart: async (s, p) => s.iface === 'ab' && s.step === 16 && (await sub(p)).includes('16 / 16'),
  relay: async (s, p) => s.iface === 'a' && s.focus === TARGET_B && s.step === 16 && (await sub(p)).includes('4 / 16'),
  independent: async (s, p) => s.arch === 'ind' && s.step === 3 && !(await p.evaluate(() => window.CT_DEBUG.sources().provable)) && / 3$/.test((await sub(p)).trim()),
  shared: async (s, p) => s.arch === 'shared' && s.step === 1 && !(await p.evaluate(() => window.CT_DEBUG.sources().provable)) && / 1$/.test((await sub(p)).trim())
};
for (const lang of ['zh', 'en']) for (const [card, ok] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang), s = await still.evaluate(() => window.CT_DEBUG.state);
  check(`still ${card} (${lang}): at rest on the frame its caption describes`, !s.playing && s.preset === card && await ok(s, still), JSON.stringify(s));
  await still.context().close();
}

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page, 100);
check('English title', (await D(() => document.title)).startsWith('COVENANT//TESTIMONY · Covenant and testimony'));
for (const sc of ['ledger', 'endpoint', 'interface', 'sources']) {
  await scene(sc);
  for (const t of [0, 1]) { await D((x) => window.CT_DEBUG.seek(x), t); const left = await cjkLeftovers(page); check(`English: no Chinese left in the scene ${sc} at step ${t}`, left.length === 0, left.slice(0, 4).join(' | ')); }
}
for (const q of ['const', 'ab']) { await scene('interface'); await page.click(`#ifaceChips [data-iface="${q}"]`); await settle(page, 60); const left = await cjkLeftovers(page); check(`English: no Chinese left under the interface ${q}`, left.length === 0, left.slice(0, 4).join(' | ')); }
await scene('sources'); await page.click('#archChips [data-arch="shared"]'); await settle(page, 60); { const left = await cjkLeftovers(page); check('English: no Chinese left with the common source', left.length === 0, left.slice(0, 4).join(' | ')); }
await D(() => localStorage.removeItem('tr-lang'));

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
