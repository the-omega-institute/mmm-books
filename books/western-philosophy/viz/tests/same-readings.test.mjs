#!/usr/bin/env node
// Browser regression suite for SAME//READINGS (books/western-philosophy/viz/same-readings/):
//   node books/western-philosophy/viz/tests/same-readings.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.SR_DEBUG and checks every claim against an independent computation written here: the readout tables of
// chapter 4 (Black's two spheres, the four states of §4.1.5), joint kernels by brute force over pairs, global states of
// Bool³ by enumeration, and Obs / Int / CF / the agreement probability from their definitions in trureturing.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'same-readings';
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent implementation ---------- */
// readouts as the chapter gives them: value per state
const TABLES = {
  black: { mass: [1, 1], shape: ['sphere', 'sphere'], anchor: [0, 1] },
  four: { a1: [0, 0, 1, 1], a1p: [0, 0, 1, 1], a1pp: [0, 0, 1, 1], a2: [0, 1, 0, 1] }   // s00, s01, s10, s11: a1 reads b1, a2 reads b2
};
/** The joint kernel of the readouts `ids` as a set of ordered pairs "i,j", by checking every pair. */
function kernel(world, ids) {
  const n = Object.values(TABLES[world])[0].length, out = new Set();
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (ids.every((id) => TABLES[world][id][i] === TABLES[world][id][j])) out.add(`${i},${j}`);
  return { n, out };
}
/** Number of classes: count states that are the least index of their kernel class. */
function classCount(world, ids) {
  const { n, out } = kernel(world, ids); let c = 0;
  for (let i = 0; i < n; i++) { let least = true; for (let j = 0; j < i; j++) if (out.has(`${i},${j}`)) least = false; if (least) c++; }
  return c;
}
const offDiag = (world, ids) => { const { out } = kernel(world, ids); return [...out].filter((p) => { const [i, j] = p.split(','); return i !== j; }).length; };
// gluing: Bool³ enumerated as nested loops
const B = [false, true];
function globals(holds) { const out = []; for (const a of B) for (const b of B) for (const c of B) if (holds([a, b, c])) out.push([a, b, c]); return out; }
const lawHolds = (laws) => ([a, b, c]) => [[a, b], [b, c], [a, c]].every(([u, v], e) => (laws[e] === 'eq' ? u === v : u !== v));
const secHolds = (sec) => ([a, b, c]) => [[a, b], [b, c], [a, c]].every(([u, v], e) => u === sec[e][0] && v === sec[e][1]);
// ladder: Obs, Int, CF as functions tabulated over all their arguments (trureturing's definitions)
const Int = (t) => B.map((x) => B.map((y) => B.filter((u) => t[+u][+x] === y).length));
const Obs = (t) => Int(t)[0];
const CF = (t) => B.map((u) => B.map(() => B.map((x2) => t[+u][+x2])));
const eqJ = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const agreeP = (t) => B.filter((u) => t[+u][0] === t[+u][1]).length / 2;
const MODELS = { const: [[false, false], [false, false]], treat: [[false, true], [false, true]], no: [[false, false], [true, true]], flip: [[false, true], [true, false]] };

/* ---------- the page ---------- */
const page = await T.goto(BOOK, ID, '?lang=zh');
await settle(page, 300);
const state = async () => { await settle(page); return page.evaluate(() => window.SR_DEBUG.state); };
const seek = async (t) => { await page.evaluate((v) => window.SR_DEBUG.seek(v), t); return state(); };
const pick = async (card) => { await page.click(`[data-preset="${card}"]`); await settle(page); await page.evaluate(() => window.SR_DEBUG.seek(window.SR_DEBUG.state.max)); return state(); };
const press = async (pt) => { await page.mouse.click(pt.x, pt.y); return state(); };

let s = await state();
check('page carries its id', (await page.evaluate(() => document.body.dataset.vizId)) === ID);
check('opens on the STABLE-FLIP card at the last rung, paused', s.preset === 'stableflip' && s.scene === 'ladder' && s.t === s.max && !s.playing, JSON.stringify([s.preset, s.t, s.max]));

// identity: the page's readout tables are the chapter's
s = await pick('black');
check('BLACK: the readout table is mass 1/1, shape equal, anchor 0/1', eqJ(await page.evaluate(() => window.SR_DEBUG.table()), { mass: ['1', '1'], shape: ['ball', 'ball'], anchor: ['0', '1'] }));
let worst = [];
for (const [card, world, seq] of [['black', 'black', ['mass', 'shape', 'anchor']], ['relabel', 'four', ['a1', 'a1p', 'a1pp', 'a2']]]) {
  s = await pick(card);
  check(`${card}: world and readouts`, s.world === world && eqJ(s.seq, seq), JSON.stringify([s.world, s.seq]));
  for (let k = 0; k <= seq.length; k++) {
    s = await seek(k);
    const ids = seq.slice(0, k), want = { classes: classCount(world, ids), off: offDiag(world, ids) };
    if (s.k !== k || s.classes.length !== want.classes || s.off !== want.off) worst.push(`${card} k=${k}: ${s.classes.length}/${s.off} ≠ ${want.classes}/${want.off}`);
    const members = new Set(s.classes.flat());
    if (members.size !== s.states.length) worst.push(`${card} k=${k}: classes do not partition the states`);
    for (const c of s.classes) for (const i of c) for (const j of c) if (!kernel(world, ids).out.has(`${i},${j}`)) worst.push(`${card} k=${k}: ${i},${j} share a class but differ`);
  }
}
check('identity: classes and off-diagonal kernel pairs agree with brute force at every step of BLACK and RELABEL', worst.length === 0, worst.slice(0, 3).join(' | '));
s = await pick('black');
check('BLACK: at the end the joint kernel is the diagonal (2 classes, 0 off-diagonal pairs)', s.classes.length === 2 && s.off === 0 && s.readouts[0].includes('ker = Δ'), s.readouts[0]);
s = await seek(2);
check('BLACK: with mass and shape only, a and b share every reading (2 off-diagonal pairs)', s.off === 2 && s.classes.length === 1);
s = await pick('relabel');
const bits = [];
for (let k = 0; k <= 4; k++) { s = await seek(k); bits.push(Math.log2(s.classes.length)); }
check('RELABEL: capacity 0, 1, 1, 1, 2 bits — the two new names add nothing, a₂ adds one bit', eqJ(bits, [0, 1, 1, 1, 2]) && eqJ(bits, [0, 1, 1, 1, 2].map((_, k) => Math.log2(classCount('four', ['a1', 'a1p', 'a1pp', 'a2'].slice(0, k))))), JSON.stringify(bits));
// every non-empty set of duplicates of a₁ gives the same quotient as a₁ alone (the invariance, checked on this instance)
const dupSets = [['a1'], ['a1', 'a1p'], ['a1', 'a1pp'], ['a1', 'a1p', 'a1pp'], ['a1p'], ['a1pp', 'a1p']];
check('the duplicates of a₁ never change the kernel of the four states', dupSets.every((ids) => eqJ([...kernel('four', ids).out].sort(), [...kernel('four', ['a1']).out].sort())));
// the readout chips edit the family; the rail then sits at its end
s = await pick('black');
await page.click('[data-rd="anchor"]'); s = await state();
check('taking the anchor out leaves mass and shape: one class, and the card is left', eqJ(s.seq, ['mass', 'shape']) && s.classes.length === 1 && s.off === 2 && s.preset === null, JSON.stringify(s.seq));
await page.click('[data-rd="anchor"]'); s = await state();
check('putting it back parts a and b again', eqJ(s.seq, ['mass', 'shape', 'anchor']) && s.off === 0 && s.t === s.max);
await page.click('[data-world="four"]'); s = await state();
check('the four-state world opens with all four readouts: 4 classes', s.world === 'four' && s.seq.length === 4 && s.classes.length === 4);
// pressing a cell of the kernel matrix picks that pair and names the readout that parts it
s = await pick('black');
s = await press(await page.evaluate(() => window.SR_DEBUG.point.cell(0, 1)));
check('pressing the cell (a, b) picks the pair and names the anchor as what parts it', eqJ(s.pick, [0, 1]) && s.readouts[4].includes('锚点'), s.readouts[4]);
s = await seek(2);
check('…and before the anchor the pair is still in the joint kernel', s.readouts[4].includes('联合核'), s.readouts[4]);

// gluing
s = await pick('frustrated');
check('FRUSTRATED: laws a = b, b = c, a ≠ c', eqJ(s.laws, ['eq', 'eq', 'ne']) && s.mode === 'laws');
check('FRUSTRATED: no global state, by enumeration as on the page', s.total === 0 && globals(lawHolds(s.laws)).length === 0 && s.survivors.length === 0);
// the projections of sameLaw and differentLaw onto either coordinate (computed here)
const proj = (rel, k) => new Set(rel.map((p) => p[k]));
const sameLaw = [[false, false], [true, true]], diffLaw = [[false, true], [true, false]];
check('every law projects to {F, T} on both coordinates, and the page says the projections agree at every vertex',
  [0, 1].every((k) => proj(sameLaw, k).size === 2 && proj(diffLaw, k).size === 2) && s.marginalsAgree === true && s.readouts[3].includes('✓'));
worst = [];
for (let k = 0; k <= 8; k++) { s = await seek(k); const want = globals(lawHolds(s.laws)).filter((c) => c[0] * 4 + c[1] * 2 + c[2] * 1 < k); if (s.checked !== k || !eqJ(s.survivors, want)) worst.push(`k=${k}`); }
check('FRUSTRATED: the survivors after each checked candidate match enumeration', worst.length === 0, worst.join(' '));
// all 8 choices of laws: the page's count of global states is 2 for an even number of ≠ edges, 0 for an odd number
worst = [];
for (let m = 0; m < 8; m++) {
  const want = [m & 1, m & 2, m & 4].map((b) => (b ? 'ne' : 'eq'));
  s = await state();
  for (let e = 0; e < 3; e++) if (s.laws[e] !== want[e]) { await page.click(`[data-edge="${e}"]`); s = await state(); }
  const n = globals(lawHolds(want)).length, ne = want.filter((l) => l === 'ne').length;
  if (!eqJ(s.laws, want) || s.total !== n || n !== (ne % 2 ? 0 : 2)) worst.push(`${want.join(',')}: page ${s.total}, enumeration ${n}`);
}
check('the number of global states is 2 for an even and 0 for an odd number of “≠” edges, for all 8 choices', worst.length === 0, worst.join(' | '));
s = await pick('frustrated');
s = await press(await page.evaluate(() => window.SR_DEBUG.point.edge(2)));
check('pressing the edge a–c switches its law to “=”: two global states (FFF, TTT)', eqJ(s.laws, ['eq', 'eq', 'eq']) && s.total === 2 && s.preset === null, JSON.stringify(s.laws));
s = await pick('sections');
const glued = globals(secHolds(s.sec));
check('SECTIONS: (T, F) on a–b, (F, T) on b–c, (T, T) on a–c glue to exactly (T, F, T)', eqJ(s.sec, [[true, false], [false, true], [true, true]]) && s.total === 1 && eqJ(glued, [[true, false, true]]) && eqJ(s.survivors, glued));
check('SECTIONS: the sections agree on all three overlaps', s.overlaps === 3 && s.readouts[2].includes('✓'));
// all 64 families of local sections: exactly one global state when all three overlaps agree, none otherwise
let bad = 0;
for (const x of [[0, 0], [0, 1], [1, 0], [1, 1]]) for (const y of [[0, 0], [0, 1], [1, 0], [1, 1]]) for (const z of [[0, 0], [0, 1], [1, 0], [1, 1]]) {
  const sec = [x, y, z].map((p) => p.map(Boolean)), agreeAll = sec[0][1] === sec[1][0] && sec[1][1] === sec[2][1] && sec[0][0] === sec[2][0];
  if (globals(secHolds(sec)).length !== (agreeAll ? 1 : 0)) bad++;
}
check('enumeration: a family of sections glues to one state iff it agrees on the three overlaps (all 64 families)', bad === 0);
s = await press(await page.evaluate(() => window.SR_DEBUG.point.edge(0)));
check('changing the section on a–b breaks an overlap: no global section', s.total === globals(secHolds(s.sec)).length && s.total === 0 && s.overlaps < 3, JSON.stringify(s.sec));

// ladder
const PAIRS = [0, 0, 0];
const ALL = Array.from({ length: 16 }, (_, n) => [[!!(n & 8), !!(n & 4)], [!!(n & 2), !!(n & 1)]]);
for (const a of ALL) for (const b of ALL) { if (eqJ(Obs(a), Obs(b))) PAIRS[0]++; if (eqJ(Int(a), Int(b))) PAIRS[1]++; if (eqJ(CF(a), CF(b))) PAIRS[2]++; }
s = await pick('obsint');
check('the counts over 256 ordered pairs of models are 96 ⊇ 36 ⊇ 16, as enumerated here', eqJ(s.pairs, PAIRS) && eqJ(PAIRS, [96, 36, 16]), JSON.stringify(PAIRS));
let chainOK = true;
for (const a of ALL) for (const b of ALL) { if (eqJ(CF(a), CF(b)) && !eqJ(Int(a), Int(b))) chainOK = false; if (eqJ(Int(a), Int(b)) && !eqJ(Obs(a), Obs(b))) chainOK = false; }
check('enumeration: CF equal ⇒ Int equal ⇒ Obs equal on all 256 pairs', chainOK);
check('OBS-INT: const vs treat agree at Obs, differ at Int', s.M.key === 'const' && s.N.key === 'treat' && eqJ(s.eq, [true, false, false]) && s.first === 'Int'
  && eqJ(Obs(MODELS.const), Obs(MODELS.treat)) && !eqJ(Int(MODELS.const), Int(MODELS.treat)));
s = await pick('stableflip');
check('STABLE-FLIP: no effect vs flip agree at Obs and Int, differ at CF', eqJ(s.eq, [true, true, false]) && s.first === 'CF' && eqJ(Int(MODELS.no), Int(MODELS.flip)) && !eqJ(CF(MODELS.no), CF(MODELS.flip)));
check('STABLE-FLIP: P(Y_F = Y_T) is 1 for the stable model and 0 for the flip model', eqJ(s.agree, [1, 0]) && agreeP(MODELS.no) === 1 && 1 - agreeP(MODELS.flip) === 1 && s.readouts[4].replace(/\s/g, '') === '1·0', s.readouts[4]);
// every pair of the four named models, chosen with the chips
worst = [];
for (const m of Object.keys(MODELS)) for (const n of Object.keys(MODELS)) {
  await page.click(`[data-m="${m}"]`); await settle(page); await page.click(`[data-n="${n}"]`); s = await state();
  const want = [eqJ(Obs(MODELS[m]), Obs(MODELS[n])), eqJ(Int(MODELS[m]), Int(MODELS[n])), eqJ(CF(MODELS[m]), CF(MODELS[n]))];
  if (!eqJ(s.eq, want) || !eqJ(s.agree, [agreeP(MODELS[m]), agreeP(MODELS[n])])) worst.push(`${m}/${n}`);
}
check('the three rungs and P(Y_F = Y_T) for all 16 pairs of named models', worst.length === 0, worst.join(' '));
s = await pick('stableflip');
s = await press(await page.evaluate(() => window.SR_DEBUG.point.table('N', 0, 1)));
check('pressing a cell of N flips that outcome; N is then a custom model', s.N.key === null && s.N.t[0][1] === false && eqJ(s.eq, [eqJ(Obs(MODELS.no), Obs(s.N.t)), eqJ(Int(MODELS.no), Int(s.N.t)), eqJ(CF(MODELS.no), CF(s.N.t))]), JSON.stringify(s.N));
s = await press(await page.evaluate(() => window.SR_DEBUG.point.table('N', 0, 1)));
check('pressing it again gives the flip model back', s.N.key === 'flip');

// the rail, the keys, playback
s = await pick('obsint');
s = await seek(1); check('the rail at 1 has compared Obs only', s.t === 1 && s.scene === 'ladder');
check('FRUSTRATED plays through the candidates', await playsAfter(page, () => page.click('[data-preset="frustrated"]'), () => window.SR_DEBUG.state));
check('…in the gluing scene', (await state()).scene === 'gluing');
await page.evaluate(() => window.SR_DEBUG.seek(3));
await page.keyboard.press('ArrowRight'); s = await state(); check('→ checks one more candidate', s.t === 4 && s.checked === 4);
await page.keyboard.press('1'); s = await state(); check('key 1 opens the identity scene', s.scene === 'identity');
await page.keyboard.press('3'); s = await state(); check('key 3 opens the ladder', s.scene === 'ladder');
await page.keyboard.press('Home'); await page.keyboard.press('Space');
check('Space plays the ladder', await until(page, () => { const d = window.SR_DEBUG.state; return d.playing || d.t > 0; }));
await page.keyboard.press('Space'); await settle(page);
check('Space pauses', !(await state()).playing);

// English after free play
await page.click('[data-lang-set="en"]'); await settle(page, 150);
for (const sc of ['identity', 'gluing', 'ladder']) {
  await page.click(`[data-scene="${sc}"]`); await settle(page);
  const left = await cjkLeftovers(page); check(`English: no Chinese left in the scene ${sc} after free play`, left.length === 0, left.slice(0, 4).join(' | '));
}

// the stills of the cited cards show the frames their captions describe
for (const lang of ['zh', 'en']) {
  const want = {
    black: (d) => d.scene === 'identity' && d.k === 3 && d.off === 0 && d.classes.length === 2,
    relabel: (d) => d.scene === 'identity' && d.k === 4 && d.classes.length === 4,
    sections: (d) => d.scene === 'gluing' && d.checked === 8 && d.total === 1 && eqJ(d.survivors, [[true, false, true]]),
    frustrated: (d) => d.scene === 'gluing' && d.checked === 8 && d.total === 0 && d.marginalsAgree,
    obsint: (d) => d.scene === 'ladder' && d.t === 3 && d.first === 'Int',
    stableflip: (d) => d.scene === 'ladder' && d.t === 3 && d.first === 'CF' && eqJ(d.agree, [1, 0])
  };
  for (const [card, ok] of Object.entries(want)) {
    const p = await openStill(T, BOOK, ID, card, lang), d = await p.evaluate(() => window.SR_DEBUG.state);
    check(`still ${card} (${lang}): the final frame of the caption`, ok(d) && !d.playing, JSON.stringify({ t: d.t, k: d.k, checked: d.checked, first: d.first }));
    await p.context().close();
  }
}

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
