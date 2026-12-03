#!/usr/bin/env node
// Browser regression suite for KNOW//FIBER (books/western-philosophy/viz/fiber-knowledge/):
//   node books/western-philosophy/viz/tests/fiber-knowledge.test.mjs      (or: node tools/node/viz-test.mjs western-philosophy)
// It first runs the quality gates every stage-first page must pass, then reads the page through the read-only probe
// window.FK_DEBUG and checks every claim against an independent computation written here: a frame is a list of
// pairs (x, y) meaning "x cannot tell y apart" and K is computed from those pairs (the page keeps a neighbour list per
// world); the interior of a partition is the union of the blocks inside a set, enumerated over sets of blocks; revision
// and conditioning are applied to sets of world names; the fibers of a discussion are found by sorting keys.
import { session, stageFirstChecks, settle, until, playsAfter, openStill, cjkLeftovers } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'western-philosophy', ID = 'fiber-knowledge';

/* ---------- independent implementation ---------- */
const strings = (m) => (m === 0 ? [''] : strings(m - 1).flatMap((s) => [s + 'F', s + 'T']));
const range = (n) => Array.from({ length: n }, (_, i) => i);
/** The frames as lists of pairs. */
const blocksOf = (sizes) => { const out = []; let at = 0; for (const s of sizes) { out.push(range(s).map((i) => at + i)); at += s; } return out; };
const partitionPairs = (sizes) => blocksOf(sizes).flatMap((b) => b.flatMap((x) => b.map((y) => [x, y])));
const marginPairs = (n) => range(n).flatMap((x) => range(n).filter((y) => x - y <= 1 && y - x <= 1).map((y) => [x, y]));
const SIERP = [[0, 0], [0, 1], [1, 1]];          // F (0) cannot tell T (1) apart; T can tell F apart
/** K(S) from pairs: x is in K(S) unless some pair (x, y) has y outside S. S and the result are strings of T/F. */
const K = (pairs, S) => S.split('').map((_, x) => (pairs.some(([a, b]) => a === x && S[b] === 'F') ? 'F' : 'T')).join('');
const not = (S) => S.split('').map((c) => (c === 'T' ? 'F' : 'T')).join('');
const and = (A, B) => A.split('').map((c, i) => (c === 'T' && B[i] === 'T' ? 'T' : 'F')).join('');
/** Interior in the partition topology: the union of the blocks that lie inside S, found among all unions of blocks. */
function partitionInterior(sizes, S) {
  const blocks = blocksOf(sizes); let best = 'F'.repeat(S.length);
  for (let m = 0; m < 1 << blocks.length; m++) {
    const U = range(S.length).map((x) => (blocks.some((b, i) => (m >> i) & 1 && b.includes(x)) ? 'T' : 'F')).join('');
    if (and(U, S) === U && U.split('T').length > best.split('T').length) best = U;
  }
  return best;
}
/** The Sierpinski topology on {F, T}: open sets ∅, {T}, {F, T}; the interior is the largest open set inside S. */
const SIERP_OPENS = ['FF', 'FT', 'TT'];
const sierpInterior = (S) => SIERP_OPENS.filter((U) => and(U, S) === U).sort((a, b) => b.split('T').length - a.split('T').length)[0];
/** Revision with reset on conflict and descriptive conditioning, on strings. */
const meet = (E, A) => and(A, E);
const rev = (E, A) => (meet(E, A).includes('T') ? meet(E, A) : E);
/** The fibers of a list of keys, as sorted strings of indices. */
const fibersOf = (keys) => { const m = {}; keys.forEach((k, i) => { (m[k] = m[k] || []).push(i); }); return Object.values(m).map((g) => g.join('')).sort(); };
const WB = [[0, 0], [0, 1], [1, 0], [1, 1]];
const FN = { x1: (w) => w[0], x2: (w) => w[1], xor: (w) => (w[0] + w[1]) % 2, and: (w) => w[0] * w[1] };

const T = await session();
const { check } = T;

/* ---------- the quality gates of every stage-first page ---------- */
await stageFirstChecks(T, BOOK, ID);

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.FK_DEBUG.state); };
const pick = async (id) => { await page.click(`[data-preset="${id}"]`); await settle(page, 60); };
const toEnd = async () => { await D(() => window.FK_DEBUG.seek(window.FK_DEBUG.state.max)); return state(); };
const set = async (o) => { await D((v) => window.FK_DEBUG.set(v), o); return state(); };
const clickAt = async (pt) => { await page.mouse.click(pt.x, pt.y); await settle(page, 60); };

/* ---------- opening view: the Gettier example ---------- */
let st = await state();
check('opens on the card GETTIER-7, finished', st.preset === 'gettier' && st.scene === 'know' && st.frame === 'gettier' && st.t === st.max && !st.playing, JSON.stringify(st).slice(0, 300));
check('page carries its id and the runtime language', (await D(() => document.body.dataset.vizId)) === ID && (await D(() => TRV.lang())) === 'zh');
{
  // the Lean example on ℕ, restricted to 0 … 3: P(n) ⇔ n = 0, evidence 7, admissible ⇔ n = 1, belief "n = 0"
  const e = [7, 7, 7, 7], adm = [false, true, false, false], Pg = 'TFFF';
  const wit = range(4).filter((w) => adm[w] && e[w] === e[0] && Pg[w] === 'F');
  check('GETTIER-7: true, believed, justified at 0, with the witness 1 as computed here', st.gettier.truth && st.gettier.believed && st.gettier.justified && JSON.stringify(st.gettier.witnesses) === JSON.stringify(wit) && wit.join() === '1' && st.gettier.holds && st.gettier.lean, JSON.stringify(st.gettier));
  check('GETTIER-7: the evidence fiber of 0 holds worlds where P fails, so K P = ∅', st.know.KP === K(partitionPairs([4]), Pg) && st.know.KP === 'FFFF');
}
check('a card that plays runs its rail when clicked', await playsAfter(page, () => page.click('[data-preset="gettier"]'), () => window.FK_DEBUG.state));
st = await set({ frame: 'gettier', belief: 1 }); st = await toEnd();
check('belief "n = 1": the anchor 0 is not a Gettier state (the second half of the Lean example)', !st.gettier.holds && !st.gettier.believed && st.gettier.witnesses.join() === '1', JSON.stringify(st.gettier));
st = await set({ belief: 0, evidence: 'split' }); st = await toEnd();
check('evidence 7 only at 0: no witness with the same evidence, and 0 knows P', !st.gettier.holds && st.gettier.witnesses.length === 0 && st.know.KP === 'TFFF' && JSON.stringify(st.gettier.e) === '[7,8,8,8]');
st = await set({ evidence: 'const' }); st = await toEnd();
await clickAt(await D(() => window.FK_DEBUG.point.world(2))); st = await state();
check('clicking the world 2 makes it admissible: witnesses 1 and 2', st.gettier.adm === 'FTTF' && st.gettier.witnesses.join() === '1,2' && st.preset == null, JSON.stringify(st.gettier));
await clickAt(await D(() => window.FK_DEBUG.point.P(1))); st = await state();
check('clicking P at 1 puts 1 into P: the witness is 2 alone', st.gettier.P === 'TTFF' && st.gettier.witnesses.join() === '2' && !st.gettier.lean);

/* ---------- partition knowledge: every proposition on a few partitions ---------- */
for (const sizes of [[2, 3, 1], [1, 1, 1, 1, 1, 1], [3, 3], [6], [1, 2, 2, 1]]) {
  const pairs = partitionPairs(sizes), n = 6;
  const res = await D(({ sizes, all }) => all.map((P) => { window.FK_DEBUG.set({ scene: 'know', frame: 'partition', question: 'neg', fibers: sizes, P }); const s = window.FK_DEBUG.state.know; return [s.P, s.KP, s.KKP, s.ign, s.interiorOK, s.rows.map((r) => r.set).join('|')]; }), { sizes, all: strings(n) });
  const bad = res.filter(([Pp, KP, KKP, ign, intOK, rows]) => {
    const k = K(pairs, Pp), knk = K(pairs, not(k));
    return KP !== k || KKP !== K(pairs, k) || KKP !== KP || ign !== and(not(k), not(knk)) || ign.includes('T') || !intOK || k !== partitionInterior(sizes, Pp)
      || rows !== [Pp, k, not(k), knk, and(not(k), not(knk))].join('|');
  });
  check(`partition ${sizes.join('+')}: for all 64 P, K = interior, K K P = K P and Ign² = ∅, as computed here`, res.length === 64 && bad.length === 0, JSON.stringify(bad.slice(0, 2)));
}
await pick('partition'); st = await toEnd();
check('PARTITION-5: K P = {w₀, w₁, w₅}, the unknown fiber {w₂, w₃, w₄} is known, Ign² = ∅', st.know.KP === 'TTFFFT' && st.know.rows[3].set === 'FFTTTF' && st.know.ign === 'FFFFFF' && st.know.KP === K(partitionPairs([2, 3, 1]), 'TTTTFT'));

/* ---------- margin of error ---------- */
await pick('margin'); st = await toEnd();
check('MARGIN-3: K P = {w₀}, K K P = ∅, and R is reflexive and symmetric but not transitive',
  st.know.KP === 'TFF' && st.know.KKP === 'FFF' && K(marginPairs(3), 'TTF') === 'TFF' && K(marginPairs(3), 'TFF') === 'FFF' && st.know.refl && st.know.sym && !st.know.trans && !st.know.KKisK && !st.know.interiorOK);
await pick('sorites'); st = await toEnd();
check('SORITES-6: the layers keep 4, 3, 2, 1, 0, 0 worlds', st.know.rows.map((r) => r.set.split('T').length - 1).join() === '4,3,2,1,0,0' && st.know.rows[5].stable);
for (const n of [3, 4, 5, 6, 7]) {
  const pairs = marginPairs(n);
  const res = await D(({ n, all }) => all.map((P) => { window.FK_DEBUG.set({ scene: 'know', frame: 'margin', question: 'pos', n, P }); return window.FK_DEBUG.state.know.rows.map((r) => r.set).join('|'); }), { n, all: strings(n) });
  const bad = strings(n).filter((Pp, i) => { const rows = [Pp]; let cur = Pp; for (;;) { const nx = K(pairs, cur); rows.push(nx); if (nx === cur) break; cur = nx; } return rows.join('|') !== res[i]; });
  check(`margin chain of ${n}: every row of K, K K, … for all ${2 ** n} P as computed here`, bad.length === 0, bad.slice(0, 3).join(' '));
}

/* ---------- the Sierpinski space ---------- */
await pick('sierpinski'); st = await toEnd();
check('SIERPINSKI: K P = K K P = {T}, K({F}) = ∅ and Ign² = {F}', st.know.KP === 'FT' && st.know.KKP === 'FT' && st.know.rows[3].set === 'FF' && st.know.ign === 'TF' && sierpInterior('FT') === 'FT' && sierpInterior('TF') === 'FF');
check('SIERPINSKI: K is the interior of {∅, {T}, {F, T}} on all four sets, and R is not symmetric', st.know.interiorOK && st.know.opens === 3 && !st.know.sym && strings(2).every((S) => K(SIERP, S) === sierpInterior(S)));
{
  const res = await D((all) => all.map((P) => { window.FK_DEBUG.set({ scene: 'know', frame: 'sierpinski', question: 'pos', P }); const s = window.FK_DEBUG.state.know; return [s.KP, s.KKP, s.KKisK]; }), strings(2));
  check('SIERPINSKI: K K P = K P for every P (the interior is idempotent)', res.every(([a, b, ok], i) => ok && a === b && a === sierpInterior(strings(2)[i])));
}

/* ---------- the order of two pieces of evidence ---------- */
await pick('agm'); st = await toEnd();
const lanesOf = (A, Pq, Q, up) => [[A, up(Pq, A), up(Q, up(Pq, A))], [A, up(Q, A), up(Pq, up(Q, A))]];
{
  const want = lanesOf('TFF', 'FTT', 'TTF', rev);
  check('AGM-3: rev(P, A) = P, rev(Q, A) = A, P then Q gives {1}, Q then P gives {1, 2}, as in the Lean statement',
    JSON.stringify(st.order.lanes.map((l) => l.sets)) === JSON.stringify(want) && want[0][1] === 'FTT' && want[1][1] === 'TFF' && want[0][2] === 'FTF' && want[1][2] === 'FTT' && !st.order.equal && st.order.lean);
}
await pick('commute'); st = await toEnd();
check('ANNOUNCE-2×2: both orders give {00, 10} = A ∩ P ∩ Q', st.order.lanes.every((l) => l.sets[2] === 'TFTF') && st.order.equal && meet('TFTT', meet('TTTF', 'TTTT')) === 'TFTF');
for (const [op, worlds, m] of [['revise', 'fin3', 3], ['condition', 'fin3', 3], ['condition', 'bits', 4], ['revise', 'bits', 4]]) {
  const all = strings(3 * m).filter((_, i) => m === 3 || i % 7 === 0).map((s) => [s.slice(0, m), s.slice(m, 2 * m), s.slice(2 * m)]);
  const res = await D(({ op, worlds, all }) => all.map(([A, EP, EQ]) => { window.FK_DEBUG.set({ scene: 'order', op, worlds, A, EP, EQ }); const o = window.FK_DEBUG.state.order; return [o.lanes.map((l) => l.sets.join(',')).join('|'), o.equal]; }), { op, worlds, all });
  const up = op === 'revise' ? rev : meet;
  const bad = all.filter(([A, Pq, Q], i) => { const L = lanesOf(A, Pq, Q, up); return L.map((l) => l.join(',')).join('|') !== res[i][0] || (L[0][2] === L[1][2]) !== res[i][1] || (op === 'condition' && !res[i][1]); });
  const differ = res.filter((r) => !r[1]).length;
  check(`order (${op}, ${worlds}): both paths for ${all.length} choices of A, P, Q as computed here${op === 'condition' ? '; they always agree' : `; ${differ} disagree`}`, bad.length === 0 && (op === 'condition' ? differ === 0 : differ > 0), JSON.stringify(bad.slice(0, 2)));
}
await set({ scene: 'order', op: 'revise', worlds: 'fin3', A: 'TFF', EP: 'FTT', EQ: 'TTF' }); await toEnd();
await clickAt(await D(() => window.FK_DEBUG.point.input('Q', 2))); st = await state();
check('clicking Q at 2 rewrites Q = {0, 1, 2}', st.order.Q === 'TTT' && !st.order.lean && st.preset == null);

/* ---------- the discussion ---------- */
await pick('blindspot'); st = await toEnd();
check('BLIND-SPOT: J glues (0, 0) with (0, 1); after five rounds that fiber still has T = 0 and T = 1', st.discuss.groups[5].includes('01') && st.discuss.mixed.every((v) => v === 2) && st.discuss.initialBlind && st.discuss.factors.every(Boolean));
{
  const combos = []; for (const q1 of Object.keys(FN)) for (const q2 of Object.keys(FN)) for (const target of Object.keys(FN)) for (const experiment of [false, true]) combos.push({ q1, q2, target, experiment });
  const res = await D((combos) => combos.map((c) => { window.FK_DEBUG.set({ scene: 'discuss', ...c }); const d = window.FK_DEBUG.state.discuss; return { msgs: d.msgs, groups: d.groups, mixed: d.mixed, factors: d.factors, initialBlind: d.initialBlind }; }), combos);
  let bad = [], persisted = 0, cut = 0;
  combos.forEach((c, k) => {
    const r = res[k], J = WB.map((w) => `${FN[c.q1](w)}${FN[c.q2](w)}`), Tv = WB.map(FN[c.target]);
    const factors = r.msgs.map((m) => fibersOf(J).every((g) => new Set(g.split('').map((i) => m.vals[+i])).size === 1));
    const groups = range(6).map((rr) => fibersOf(J.map((v, i) => v + r.msgs.slice(0, rr).map((m) => m.vals[i]).join(''))));
    const mixed = groups.map((gs) => gs.filter((g) => new Set(g.split('').map((i) => Tv[+i])).size > 1).length);
    const blind0 = mixed[0] > 0;
    if (JSON.stringify(factors) !== JSON.stringify(r.factors) || JSON.stringify(groups) !== JSON.stringify(r.groups.map((g) => g.slice().sort())) || JSON.stringify(mixed) !== JSON.stringify(r.mixed) || blind0 !== r.initialBlind) bad.push(c);
    // the theorem: an initial blind spot and messages that all factor through J leave the blind spot after every round
    if (blind0 && factors.every(Boolean)) { persisted++; if (mixed.some((v) => v === 0)) bad.push({ ...c, theorem: false }); }
    if (c.experiment && blind0 && mixed[5] < mixed[0]) cut++;
    if (!c.experiment && !factors.every(Boolean)) bad.push({ ...c, unbounded: true });
  });
  check(`discussion: fibers and blind spots for all ${combos.length} choices as computed here; every bounded discussion with an initial blind spot keeps it (${persisted} cases)`, bad.length === 0 && persisted > 0, JSON.stringify(bad.slice(0, 3)));
  check(`discussion: the experiment on x₂ cuts a blind spot in ${cut} cases`, cut > 0);
}
await pick('blindspot'); await page.click('#experiment'); await settle(page, 60); st = await toEnd();
check('the experiment button turns round 3 into x₂ and resolves T = x₂', st.discuss.experiment && st.discuss.msgs[2].external && st.discuss.mixed[5] === 0 && st.discuss.mixed[2] === 2 && !st.discuss.factors[2]);

/* ---------- controls and keys ---------- */
await page.click('#sceneChips [data-scene="know"]'); await settle(page, 60);
await page.click('#frameChips [data-frame="margin"]'); await settle(page, 60);
await page.click('#sizeChips [data-size="5"]'); await settle(page, 60); st = await state();
check('frame and size chips: margin chain of 5', st.scene === 'know' && st.frame === 'margin' && st.know.n === 5 && st.know.labels.length === 5);
await page.click('#questionChips [data-question="neg"]'); await settle(page, 60); st = await state();
check('question chip: the negative introspection rows', st.know.rows.map((r) => r.label).join() === 'P,K P,(K P)ᶜ,K((K P)ᶜ),Ign²');
check('the deck shows only the controls of the scene on the stage', await D(() => !document.querySelector('[data-scenes="know"]').hidden && document.querySelector('[data-scenes="order"]').hidden && document.querySelector('[data-scenes="discuss"]').hidden));
await pick('sorites'); const st1 = await state();
await page.keyboard.press(' '); const st2 = await state();
check('right after a card is clicked, Space plays or pauses its rail', st2.playing !== st1.playing && st2.preset === 'sorites', JSON.stringify([st1.playing, st2.playing]));
if (st2.playing) await page.keyboard.press(' ');
await D(() => window.FK_DEBUG.seek(0)); await page.locator('#stage').focus();
await page.keyboard.press('Space');
check('Space from the start plays the layers', await until(page, () => window.FK_DEBUG.state.t > 0.5));
await page.keyboard.press('Space');
await page.keyboard.press('3'); st = await state();
check('key 3 switches to the discussion', st.scene === 'discuss');

/* ---------- cited stills: the frame each chapter figure shows ---------- */
const stills = [
  ['gettier', (s) => s.gettier.holds && s.gettier.witnesses.join() === '1' && s.know.KP === 'FFFF' && s.t === s.max],
  ['partition', (s) => s.know.ign === 'FFFFFF' && s.know.KP === 'TTFFFT' && s.t === s.max],
  ['margin', (s) => s.know.KP === 'TFF' && s.know.KKP === 'FFF' && s.t === s.max],
  ['sorites', (s) => s.know.rows.length === 6 && s.t === s.max],
  ['sierpinski', (s) => s.know.ign === 'TF' && s.know.KKisK && s.t === s.max],
  ['agm', (s) => s.order.lanes[0].sets[2] === 'FTF' && s.order.lanes[1].sets[2] === 'FTT' && s.t === s.max],
  ['commute', (s) => s.order.equal && s.order.lanes[0].sets[2] === 'TFTF' && s.t === s.max],
  ['blindspot', (s) => s.discuss.round === 5 && s.discuss.mixed[5] === 2 && s.t === s.max]];
for (const [card, ok] of stills) for (const lang of ['zh', 'en']) {
  const still = await openStill(T, BOOK, ID, card, lang);
  const s = await still.evaluate(() => window.FK_DEBUG.state);
  check(`still ${card} (${lang}): the frame carries the sets its caption names`, ok(s), JSON.stringify(s).slice(0, 300));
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
    await ink.evaluate(() => window.FK_DEBUG.seek(window.FK_DEBUG.state.max)); await settle(ink);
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
check('English title', (await D(() => document.title)).startsWith('KNOW//FIBER · Knowledge on evidence fibers'));
for (const sc of ['know', 'order', 'discuss']) { await page.click(`#sceneChips [data-scene="${sc}"]`); await settle(page, 60); const left = await cjkLeftovers(page); check(`English: no Chinese in the scene ${sc} after free play`, left.length === 0, left.slice(0, 4).join(' | ')); }
for (const fr of ['partition', 'margin', 'sierpinski', 'gettier']) { await page.click(`#sceneChips [data-scene="know"]`); await page.click(`#frameChips [data-frame="${fr}"]`); await settle(page, 60); await D(() => window.FK_DEBUG.seek(0.5)); await settle(page, 30); const left = await cjkLeftovers(page); check(`English: no Chinese in the frame ${fr}, mid-layer`, left.length === 0, left.slice(0, 4).join(' | ')); }

check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));
await T.finish();
