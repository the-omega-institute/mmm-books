#!/usr/bin/env node
// Browser regression suite for RESTORATION//ASYMMETRY (books/omega-religion/viz/restoration-asymmetry/):
//   node books/omega-religion/viz/tests/restoration-asymmetry.test.mjs      (or: node tools/node/viz-test.mjs omega-religion)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.RA_DEBUG and checks every claim against an independent computation written here: harm and repair as maps on
// Bool, the joint record as pairs, rollback maps counted by the formula 4^(free records) instead of by search, expected
// utilities as exact twentieths, and fixed points on powersets written as sorted lists of elements. Nothing here calls
// the page's functions.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-religion', ID = 'restoration-asymmetry';

/* ---------- independent models, as chapter 6 writes them ---------- */
const range = (n) => Array.from({ length: n }, (_, i) => i);
const B = [false, true];
// 6.2: identity = id, value = const (), harm = not; repair = id (compensate) or not (restore)
const NOT = (x) => !x, ID_ = (x) => x;
const MAPS = { id: ID_, not: NOT, t: () => true, f: () => false };            // all four maps Bool → Bool
const restored = (harm, repair) => B.every((x) => repair(harm(x)) === x);
const compensated = (harm, repair) => B.every(() => true);                       // value is constant into Unit
const pairs = (X) => X.flatMap((x) => X.map((y) => [x, y]));
const defect = (X, proc, tgt) => pairs(X).filter(([x, y]) => JSON.stringify(proc(x)) === JSON.stringify(proc(y)) && tgt(x) !== tgt(y));
const fiberConstant = (X, proc, tgt) => pairs(X).every(([x, y]) => JSON.stringify(proc(x)) !== JSON.stringify(proc(y)) || tgt(x) === tgt(y));
/** recover : readings → Bool with tgt = recover ∘ proc: there are 2^readings maps; one works exactly when tgt is a function of the reading. */
const recoverable = (X, proc, tgt) => { const seen = new Map(); return X.every((x) => { const k = JSON.stringify(proc(x)); if (seen.has(k)) return seen.get(k) === tgt(x); seen.set(k, tgt(x)); return true; }); };
const readings = (X, proc) => new Set(X.map((x) => JSON.stringify(proc(x)))).size;
// 6.1: Job's states (w, c), U = w, L = 0 (coarse) or c (book of remembrance)
const RX = [[0, 'A'], [0, 'B'], [1, 'A'], [1, 'B']], RN = RX.map(([w, c]) => `(${w}, ${c})`);
const LOGS = { coarse: { L: () => 0, M: 1 }, sacred: { L: ([, c]) => c, M: 2 } };
const record = (s, lg) => `${s[0]}|${LOGS[lg].L(s)}`;
const injectiveOn = (xs, f) => new Set(xs.map(f)).size === xs.length;
/** rollback maps R : Y × M → X with R(rec(x)) = x for the first k states: none if two of them collide, else every
 *  record not yet written is free, so 4^(|Y × M| − k). */
const rollbackMaps = (lg, k) => { const cells = 2 * LOGS[lg].M; return { works: injectiveOn(RX.slice(0, k), (s) => record(s, lg)) ? 4 ** (cells - k) : 0, total: 4 ** cells }; };
const collidingPairs = (lg) => pairs(range(4)).filter(([i, j]) => i !== j && record(RX[i], lg) === record(RX[j], lg));
// 6.1.4: two doctrines of weight 1/2, u(true, true) = α, u(false, false) = β, 0 elsewhere; α = (20 − k)/10, β = (10 + k)/10
const u = (a, b, d, act) => (d && act ? a : !d && !act ? b : 0);                // in tenths
const E = (a, b, act) => u(a, b, true, act) + u(a, b, false, act);             // in twentieths (½ · tenths · 2)
const best = (a, b) => (E(a, b, true) > E(a, b, false) ? 'true' : E(a, b, false) > E(a, b, true) ? 'false' : 'tie');
// 6.4 / 6.2.3: maps on powersets, subsets as sorted lists of element names
const subsetsOf = (C) => range(1 << C.length).map((m) => C.filter((_, i) => (m >> i) & 1));
const nameOf = (S) => (S.length ? `{${S.join(', ')}}` : '∅');
const OPS = {
  compl: { C: ['()'], phi: (S, C) => C.filter((x) => !S.includes(x)) },
  empty: { C: ['()'], phi: () => [] },
  meet: { C: ['false', 'true'], phi: (S) => S.filter((x) => x === 'false') },
  union: { C: ['()'], phi: (S) => S.slice() }
};
const fixedOf = (op) => subsetsOf(OPS[op].C).filter((S) => nameOf(OPS[op].phi(S, OPS[op].C)) === nameOf(S)).map(nameOf);

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.RA_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const scene = async (id) => { await page.click(`#sceneChips [data-scene="${id}"]`); await settle(page, 60); };
const txt = async (sel) => (await page.textContent(sel)).trim();
const names = await D(() => window.RA_DEBUG.names);

/* ---------- opening view; compensation without restoration ---------- */
let st = await state();
check('opens on the card COMPENSATE: repair = id, both steps shown, at rest', st.preset === 'compensate' && st.scene === 'harm' && st.repair === 'comp' && st.step === 2 && !st.playing, JSON.stringify(st));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
check('the page names Bool, the four states of Job and the four maps in order', JSON.stringify(names.bool) === '["false","true"]' && JSON.stringify(names.rollback) === JSON.stringify(RN) && JSON.stringify(names.ops) === JSON.stringify(Object.keys(OPS)));
const hm = await D(() => window.RA_DEBUG.harm());
const trajHere = (rep) => [0, 1].map((x) => { const b = !!x, h = NOT(b); return [b, h, MAPS[rep](h)].map(Number); });
check('the trajectories x → ¬x → repair(¬x) for repair = id and repair = ¬ are as here', JSON.stringify(hm.traj.comp) === JSON.stringify(trajHere('id')) && JSON.stringify(hm.traj.rest) === JSON.stringify(trajHere('not')), JSON.stringify(hm.traj));
check('repair = id: value paid back at both points, identity at neither; repair = ¬: both paid back',
  hm.valueBack.comp.every(Boolean) && hm.valueBack.rest.every(Boolean) && hm.idBack.comp.every((v) => !v) && hm.idBack.rest.every(Boolean)
  && compensated(NOT, ID_) && !restored(NOT, ID_) && restored(NOT, NOT));
check('restoration implies compensation for every harm and repair on Bool (16 pairs), and harm = ¬, repair = id is a countermodel to the converse',
  Object.values(MAPS).every((h) => Object.values(MAPS).every((r) => !restored(h, r) || compensated(h, r))) && compensated(NOT, ID_) && !restored(NOT, ID_));
const value = () => '()', idt = (x) => x, closure = (x) => [value(x), idt(x)];
const dV = defect(B, value, idt), dC = defect(B, closure, idt);
check('defectRelation(value, identity) = {(false, true), (true, false)} and recover : Unit → Bool works for 0 of 2, here and on the page',
  dV.length === 2 && !recoverable(B, value, idt) && readings(B, value) === 1 && hm.defectValue.length === 2 && hm.recoverValue.works === 0 && hm.recoverValue.total === 2 ** readings(B, value), JSON.stringify([hm.defectValue, hm.recoverValue]));
check('after the join with identity the defect is empty and exactly 1 of 4 recover maps works', dC.length === 0 && recoverable(B, closure, idt) && hm.defectClosure.length === 0 && hm.recoverClosure.works === 1 && hm.recoverClosure.total === 2 ** readings(B, closure));
check('target_recovery_criterion on both readings: recoverable ⇔ constant on fibers ⇔ defect empty',
  [value, closure].every((p) => recoverable(B, p, idt) === fiberConstant(B, p, idt) && fiberConstant(B, p, idt) === (defect(B, p, idt).length === 0)));
check('the readouts: value ✓ · identity ✗, the defect relation, and recover 0 / 2 then 1 / 4',
  (await txt('#roHmAll')) === 'value ✓ · identity ✗' && (await txt('#roHmDefect')).startsWith('{(false, true), (true, false)} · recover: 0 / 2') && (await txt('#roHmClosure')).startsWith('∅ · recover: 1 / 4'), await txt('#roHmAll'));
check('the pills: value back 2/2, identity back 0/2', (await txt('#pillMain')).endsWith('2/2') && (await txt('#pillSub')).endsWith('0/2'));
await D(() => window.RA_DEBUG.seek(1)); await settle(page);
check('after the harm alone the pills wait for the repair', (await txt('#pillMain')).endsWith('…') && (await txt('#roHmAll')) === '…');
check('COMPENSATE plays x → harm → repair', await playsAfter(page, () => pick('compensate'), () => window.RA_DEBUG.state));

/* ---------- the keyboard: Space after a click ---------- */
await pick('restore'); st = await state();
await page.keyboard.press(' '); let st2 = await state();
check('right after RESTORE is clicked, Space pauses its playback instead of pressing the card again', st.playing && !st2.playing && st2.preset === 'restore', JSON.stringify([st.playing, st2.playing, st2.preset]));
await page.keyboard.press(' ');
check('and Space again plays on', await until(page, () => window.RA_DEBUG.state.playing || window.RA_DEBUG.state.t >= window.RA_DEBUG.state.max));
await D(() => window.RA_DEBUG.seek(2)); await settle(page);
check('RESTORE at its end: identity ✓ and value ✓ at both points', (await txt('#roHmAll')) === 'value ✓ · identity ✓' && (await txt('#pillSub')).endsWith('2/2'));
await page.keyboard.press('r'); st = await state();
check('R switches the repair back to id and leaves the card', st.repair === 'comp' && st.preset === null);
await page.click('#repairChips [data-repair="rest"]'); await settle(page, 60); st = await state();
check('the repair chip ¬ selects it', st.repair === 'rest' && (await txt('#roHmAll')).endsWith('identity ✓'));

/* ---------- the joint record ---------- */
const rb = await D(() => window.RA_DEBUG.rollback());
for (const lg of ['coarse', 'sacred']) {
  const recs = RX.map((s) => record(s, lg)), pageRecs = rb[lg].records.map((r) => `${r[0]}|${r[1]}`);
  check(`${lg}: the records (U, L)(x) as here`, JSON.stringify(recs) === JSON.stringify(pageRecs), JSON.stringify(pageRecs));
  check(`${lg}: the colliding ordered pairs as here`, JSON.stringify(collidingPairs(lg)) === JSON.stringify(rb[lg].collisions), JSON.stringify(rb[lg].collisions));
  check(`${lg}: rollback maps consistent with the first k records, k = 0 … 4, as the formula gives`, range(5).every((k) => rb[lg].counts[k].works === rollbackMaps(lg, k).works && rb[lg].counts[k].total === rollbackMaps(lg, k).total), JSON.stringify(rb[lg].counts));
  check(`${lg}: a rollback exists exactly when the joint record is injective (exact_rollback_iff_joint_record_injective here)`, (rollbackMaps(lg, 4).works > 0) === injectiveOn(RX, (s) => record(s, lg)));
}
check('the coarse ledger: 4 colliding pairs and 0 of 16 rollback maps; the book of remembrance: 0 and exactly 1 of 256',
  collidingPairs('coarse').length === 4 && rollbackMaps('coarse', 4).works === 0 && rollbackMaps('coarse', 4).total === 16 && collidingPairs('sacred').length === 0 && rollbackMaps('sacred', 4).works === 1 && rollbackMaps('sacred', 4).total === 256);
check("Job's repair (1, A) → (0, A) → (1, B): the wealth is the same, the state is not", RX[2][0] === RX[3][0] && RN[2] !== RN[3]);
await pick('job'); await D(() => window.RA_DEBUG.seek(4)); await settle(page); st = await state();
check('JOB-LEDGER at its end: L = 0, injective ✗, rollback 0 / 16', st.log === 'coarse' && st.step === 4 && (await txt('#roRbInj')) === '✗' && (await txt('#roRbR')).startsWith('0 / 16') && (await txt('#pillSub')).endsWith('0'), JSON.stringify(st));
await D(() => window.RA_DEBUG.seek(1)); await settle(page);
check('after one record the rail shows 4 of 16 maps left', (await txt('#roRbR')).startsWith(`${rollbackMaps('coarse', 1).works} / 16`) && (await txt('#roRbInj')).startsWith('✓'));
check('JOB-LEDGER plays the records in', await playsAfter(page, () => pick('job'), () => window.RA_DEBUG.state));
await pick('memorial'); await D(() => window.RA_DEBUG.seek(4)); await settle(page); st = await state();
check('MEMORIAL at its end: L = c, injective ✓, rollback 1 / 256', st.log === 'sacred' && (await txt('#roRbInj')) === '✓' && (await txt('#roRbR')).startsWith('1 / 256'));
await page.click('#logChips [data-log="coarse"]'); await settle(page, 60); st = await state();
check('the log chip L = 0 selects the coarse ledger and leaves the card', st.log === 'coarse' && st.preset === null);

/* ---------- the scale ---------- */
const sc = await D(() => window.RA_DEBUG.scale());
check('E(true) = α/2 and E(false) = β/2 in twentieths along the rail, as here', range(11).every((k) => { const a = 20 - k, b = 10 + k; return sc[k].a10 === a && sc[k].b10 === b && sc[k].Et20 === E(a, b, true) && sc[k].Ef20 === E(a, b, false); }), JSON.stringify(sc.slice(0, 2)));
check('the larger expected utility: true for k < 5, a tie at (1.5, 1.5), false for k > 5', range(11).every((k) => sc[k].winner === best(20 - k, 10 + k)) && best(20, 10) === 'true' && best(15, 15) === 'tie' && best(10, 20) === 'false');
const rankAll = (a, b) => B.flatMap((d) => B.flatMap((l) => B.map((r) => u(a, b, d, l) > u(a, b, d, r))));
check('every strict preference within a doctrine is the same at all 11 scales (8 triples each), and α, β > 0',
  range(11).every((k) => JSON.stringify(rankAll(20 - k, 10 + k)) === JSON.stringify(rankAll(20, 10)) && sc[k].ranksSame && 20 - k > 0 && 10 + k > 0));
check('the proof pair (2, 1) and (1, 2): doctrine true prefers true, doctrine false prefers false, and the optima are opposite',
  u(20, 10, true, true) > u(20, 10, true, false) && u(20, 10, false, false) > u(20, 10, false, true) && E(20, 10, true) > E(20, 10, false) && E(10, 20, false) > E(10, 20, true));
await pick('scale'); await D(() => window.RA_DEBUG.seek(10)); await settle(page);
check('SCALE-FLIP at its end: E = 0.50 · 1.00, argmax false, the flip marked', (await txt('#roScE')).startsWith('0.50 · 1.00') && (await txt('#roScESub')).includes('false') && (await txt('#roScFlip')).includes('✓') && (await txt('#roScRank')).includes('✓'));
await D(() => window.RA_DEBUG.seek(5)); await settle(page);
check('at k = 5 the expected utilities tie at 0.75', (await txt('#roScE')).startsWith('0.75 · 0.75'));
check('SCALE-FLIP plays along the scales', await playsAfter(page, () => pick('scale'), () => window.RA_DEBUG.state));

/* ---------- fixed points ---------- */
const fx = await D(() => window.RA_DEBUG.fixed());
for (const op of Object.keys(OPS)) {
  const C = OPS[op].C, subs = subsetsOf(C).map(nameOf);
  const pageImages = fx[op].phi.map((j) => fx[op].names[j]);
  check(`${op}: the subsets and Φ(S) for each, as here`, JSON.stringify(fx[op].names) === JSON.stringify(subs) && JSON.stringify(pageImages) === JSON.stringify(subsetsOf(C).map((S) => nameOf(OPS[op].phi(S, C)))), JSON.stringify(pageImages));
  check(`${op}: the fixed points as here`, JSON.stringify(fx[op].fixed.map((j) => fx[op].names[j])) === JSON.stringify(fixedOf(op)));
}
check('the multiplicities of fixed_point_multiplicity_and_actuality_gap: Sᶜ none, ∅ exactly one, S ∩ {false} two distinct, S ∪ ∅ all',
  fixedOf('compl').length === 0 && fixedOf('empty').length === 1 && fixedOf('meet').length === 2 && fixedOf('meet')[0] !== fixedOf('meet')[1] && fixedOf('union').length === subsetsOf(OPS.union.C).length);
check('the actuality gap: actual = {{()}} is nonempty and the unique fixed point ∅ of the constant map is not in it',
  JSON.stringify(fx.empty.actual.map((j) => fx.empty.names[j])) === '["{()}"]' && !fx.empty.actual.map((j) => fx.empty.names[j]).includes(fixedOf('empty')[0]));
check('the model on 𝒫(Bool): actual = {{false, true}} holds neither fixed point of S ∩ {false}', JSON.stringify(fx.meet.actual.map((j) => fx.meet.names[j])) === '["{false, true}"]' && fixedOf('meet').every((n) => n !== '{false, true}'));
await pick('twofixed'); await D(() => window.RA_DEBUG.seek(4)); await settle(page);
check('TWO-FIXED at its end: ∅, {false}, not unique', (await txt('#roFxList')) === '∅, {false}' && (await txt('#roFxListSub')).includes('不唯一') && (await txt('#pillMain')).endsWith('2'));
await D(() => window.RA_DEBUG.seek(2)); await settle(page);
check('halfway through TWO-FIXED both fixed points are already found', (await txt('#roFxList')) === '∅, {false}' && (await txt('#pillMain')).endsWith('2…'));
check('TWO-FIXED plays the four checks', await playsAfter(page, () => pick('twofixed'), () => window.RA_DEBUG.state));
await pick('gap'); await D(() => window.RA_DEBUG.seek(2)); await settle(page); st = await state();
check('ACTUALITY-GAP: Φ(S) = ∅ on 𝒫(Unit), unique fixed point ∅, not in actual', st.op === 'empty' && (await txt('#roFxList')) === '∅' && (await txt('#roFxListSub')).includes('唯一') && (await txt('#roFxActual')).includes('✗'));
await page.keyboard.press('r'); st = await state();
check('R moves to the next map (Φ = ∅ → S ∩ {false}) and leaves the card', st.op === 'meet' && st.preset === null && st.max === 4);
await page.click('#opChips [data-op="compl"]'); await settle(page, 60); st = await state();
check('the map chip Sᶜ selects the complement, with no fixed point after both checks', st.op === 'compl' && st.max === 2 && (await txt('#roFxList')) === '—');
for (const [k, sc_] of [['1', 'harm'], ['2', 'rollback'], ['3', 'scale'], ['4', 'fixed']]) { await page.keyboard.press(k); st = await state(); check(`key ${k} opens the scene ${sc_}`, st.scene === sc_); }

/* ---------- the stills a chapter cites: the frame carries the numbers of its caption ---------- */
const sub = (p) => p.textContent('#hudSub');
const STILLS = {
  compensate: async (s, p) => s.scene === 'harm' && s.repair === 'comp' && s.step === 2 && (await sub(p)).trim().endsWith('0/2'),
  restore: async (s, p) => s.scene === 'harm' && s.repair === 'rest' && s.step === 2 && ((await sub(p)).match(/2\/2/g) || []).length === 2,
  job: async (s, p) => s.scene === 'rollback' && s.log === 'coarse' && s.step === 4 && (await sub(p)).includes('0/16'),
  memorial: async (s, p) => s.scene === 'rollback' && s.log === 'sacred' && s.step === 4 && (await sub(p)).includes('1/256'),
  scale: async (s, p) => s.scene === 'scale' && s.step === 10 && (await sub(p)).includes('a = false'),
  twofixed: async (s, p) => s.scene === 'fixed' && s.op === 'meet' && s.step === 4 && (await sub(p)).includes('∅, {false}'),
  gap: async (s, p) => s.scene === 'fixed' && s.op === 'empty' && s.step === 2 && (await sub(p)).trim().endsWith('∅')
};
for (const lang of ['zh', 'en']) for (const [card, ok] of Object.entries(STILLS)) {
  const still = await openStill(T, BOOK, ID, card, lang), s = await still.evaluate(() => window.RA_DEBUG.state);
  check(`still ${card} (${lang}): at rest on the frame its caption describes`, !s.playing && s.preset === card && await ok(s, still), JSON.stringify(s));
  await still.context().close();
}

/* ---------- English ---------- */
await page.click('[data-lang-set="en"]'); await settle(page, 100);
check('English title', (await D(() => document.title)).startsWith('RESTORATION//ASYMMETRY · Restoration asymmetry'));
for (const s_ of ['harm', 'rollback', 'scale', 'fixed']) {
  await scene(s_);
  for (const t of [0, 1, 2]) { await D((x) => window.RA_DEBUG.seek(x), t); const left = await cjkLeftovers(page); check(`English: no Chinese left in the scene ${s_} at step ${t}`, left.length === 0, left.slice(0, 4).join(' | ')); }
}
for (const [chips, key, v, sc_] of [['#repairChips', 'repair', 'rest', 'harm'], ['#logChips', 'log', 'sacred', 'rollback'], ['#opChips', 'op', 'empty', 'fixed'], ['#opChips', 'op', 'meet', 'fixed'], ['#opChips', 'op', 'union', 'fixed']]) {
  await scene(sc_); await page.click(`${chips} [data-${key}="${v}"]`); await settle(page, 60);
  const left = await cjkLeftovers(page); check(`English: no Chinese left with ${key} = ${v}`, left.length === 0, left.slice(0, 4).join(' | '));
}
await D(() => localStorage.removeItem('tr-lang'));

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
