#!/usr/bin/env node
// Browser regression suite for omega-philosophy/viz/qualia-fibers (Playwright + Chromium):
//   node books/omega-philosophy/viz/tests/qualia-fibers.test.mjs        (or node tools/node/viz-test.mjs omega-philosophy)
// stageFirstChecks is the battery every stage-first page must pass. After it come the checks of this page: the three
// four-state models are rebuilt here from the chapter text (§4.4, §4.1.4, §4.2.4), the blind spot, blocks and open
// sets are recomputed from the records the page shows, the message rule is checked to depend on the record only, and
// the stills of the cited cards are opened as the book's PDF/EPUB would.
import { readLock, leanUrl } from '../../../../tools/node/viz-common.mjs';
import { session, stageFirstChecks, settle, until, cjkLeftovers, openStill } from '../../../../tools/node/viz-testkit.mjs';

const BOOK = 'omega-philosophy', ID = 'qualia-fibers';
const lock = readLock();
const T = await session();
const { check } = T;
await stageFirstChecks(T, BOOK, ID);

/* ---------- independent models, written from the chapter text ---------- */
// §4.4: q_pub(s0) = q_pub(s1) = (F, F), q_pub(s2) = q_pub(s3) = (T, T); phen s0, s2 = 0, s1, s3 = 1;
// F_probe: s0 → s0, s1 → s3, s2 → s0, s3 → s3; the new readout is q_pub ∘ F.
const qpub = { s0: 'FF', s1: 'FF', s2: 'TT', s3: 'TT' }, phen = { s0: 0, s1: 1, s2: 0, s3: 1 }, Fp = { s0: 's0', s1: 's3', s2: 's0', s3: 's3' };
const hao = ['s0', 's1', 's2', 's3'];
// §4.1.4: w = (lang, chrom): w0 = (0, A), w1 = (0, B), w2 = (1, A), w3 = (1, B); target = the pair.
const mary = [['0', 'A'], ['0', 'B'], ['1', 'A'], ['1', 'B']];
// §4.2.4: X = Bool × Bool in the order (0,0), (0,1), (1,0), (1,1); q1 = b1, T = b2, ι(b1, b2) = (b2, b2), q2 = q1 ∘ ι.
const bits = [[0, 0], [0, 1], [1, 0], [1, 1]], iota = ([, b2]) => [b2, b2];
const SPEC = {
  hao: { pub: hao.map((s) => qpub[s]), cut: hao.map((s) => qpub[Fp[s]]), target: hao.map((s) => String(phen[s])) },
  mary: { pub: mary.map(([l]) => l), cut: mary.map(([, c]) => c), target: mary.map(([l, c]) => l + c) },
  bits: { pub: bits.map(([b1]) => String(b1)), cut: bits.map((b) => String(iota(b)[0])), target: bits.map(([, b2]) => String(b2)) }
};
const blindPairs = (rec, target, r) => {
  const key = rec.map((row) => row.slice(0, r + 1).join('\u0000')), out = [];
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) if (x !== y && key[x] === key[y] && target[x] !== target[y]) out.push([x, y]);
  return { pairs: out, blocks: new Set(key).size };
};

const page = await T.goto(BOOK, ID, '?lang=zh');
await page.evaluate(() => document.fonts && document.fonts.ready); await settle(page, 300);
const D = (fn, arg) => page.evaluate(fn, arg);
const state = async () => { await settle(page); return D(() => window.QF_DEBUG.state); };

let s = await state();
check('page carries its id', (await D(() => document.body.dataset.vizId)) === ID);
check('the full page opens on PROBE at its last round, at rest', s.preset === 'probe' && s.scene === 'hao' && s.mode === 'cut' && s.round === 6 && !s.playing, JSON.stringify(s));

for (const sc of ['hao', 'mary', 'bits']) {
  await D((v) => window.QF_DEBUG.scene(v), sc);
  const m = await D(() => window.QF_DEBUG.model()), spec = SPEC[sc];
  check(`${sc}: static readout, new readout and target match the chapter`, JSON.stringify(m.pubCell) === JSON.stringify(spec.pub) && JSON.stringify(m.cut) === JSON.stringify(spec.cut) && JSON.stringify(m.target) === JSON.stringify(spec.target), JSON.stringify(m));
  for (const md of ['talk', 'cut']) {
    const rec = await D(([a, b]) => window.QF_DEBUG.records(a, b), [sc, md]);
    check(`${sc}/${md}: round 0 is the static readout`, rec.every((row, x) => row[0] === spec.pub[x]));
    if (md === 'cut') check(`${sc}/cut: round 1 is the new readout`, rec.every((row, x) => row[1] === spec.cut[x]));
    // every message is a function of the record so far: equal histories receive equal messages
    let fn = true;
    for (let k = md === 'cut' ? 2 : 1; k <= 6; k++) for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
      if (rec[x].slice(0, k).join('|') === rec[y].slice(0, k).join('|') && rec[x][k] !== rec[y][k]) fn = false;
    }
    check(`${sc}/${md}: each message depends only on the record before it`, fn);
    if (md === 'talk') check(`${sc}/talk: every message factors through the static readout (common source)`, rec.every((row, x) => rec.every((row2, y) => spec.pub[x] !== spec.pub[y] || row.join() === row2.join())));
    await D((v) => window.QF_DEBUG.mode(v), md);
    let worst = '';
    for (let r = 0; r <= 6; r++) {
      const st = await D((t) => { window.QF_DEBUG.seek(t); return window.QF_DEBUG.state; }, r + 0.5), mine = blindPairs(rec, spec.target, r);
      const expectPairs = md === 'talk' || r === 0 ? 4 : 0, expectBlocks = md === 'talk' || r === 0 ? 2 : 4;
      if (st.round !== r || st.deficit !== mine.pairs.length || JSON.stringify(st.pairs) !== JSON.stringify(mine.pairs) || st.blocks !== mine.blocks || st.open !== 2 ** mine.blocks
        || mine.pairs.length !== expectPairs || mine.blocks !== expectBlocks) worst = `r=${r} page ${JSON.stringify(st.pairs)}/${st.blocks} mine ${JSON.stringify(mine.pairs)}/${mine.blocks}`;
    }
    check(`${sc}/${md}: blind spot, blocks and open sets of rounds 0 … 6 (${md === 'talk' ? '4 pairs, 2 blocks throughout' : '4 → 0 pairs, 2 → 4 blocks'})`, !worst, worst);
  }
}

// the readouts in words
await D(() => { window.QF_DEBUG.scene('hao'); window.QF_DEBUG.mode('talk'); window.QF_DEBUG.seek(6); });
s = await state();
check('talk: the readouts say the target does not supervene and name the zombie witness (s₀, s₁)', (await page.textContent('#roSuper')).includes('否') && (await page.textContent('#roSuper')).includes('(s₀, s₁)')
  && (await page.textContent('#hudSub')).includes('4') && (await page.textContent('#roOpen')).includes('= 4'));
await D(() => { window.QF_DEBUG.scene('mary'); window.QF_DEBUG.mode('cut'); window.QF_DEBUG.seek(1); }); await settle(page);
check('Mary outside: open sets 2^4 = 16 and supervenience holds', (await page.textContent('#roOpen')).includes('= 16') && (await page.textContent('#roSuper')).includes('是'));

// controls
await page.click('[data-preset="zombie"]'); s = await state();
check('ZOMBIE: Hao River at round 0, s₀ selected, 4 pairs', s.scene === 'hao' && s.round === 0 && s.sel === 0 && s.deficit === 4 && !s.playing, JSON.stringify(s));
await page.click('#modeChips [data-mode="cut"]'); s = await state();
check('the mode chip switches round 1 and leaves the card', s.mode === 'cut' && s.preset === null);
await page.click('#sceneChips [data-scene="bits"]'); s = await state();
check('the scene chip switches the model', s.scene === 'bits');
const to = await D(() => window.QF_DEBUG.at(2));
await page.mouse.click(to[0], to[1]); s = await state();
check('clicking a state on the board selects it', s.sel === 2, JSON.stringify(s));
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('1'); s = await state(); check('key 1 opens the Hao River', s.scene === 'hao');
await page.keyboard.press('j'); s = await state(); check('key J toggles round 1', s.mode === 'talk');
await D(() => window.QF_DEBUG.seek(2)); await page.keyboard.press('ArrowRight'); s = await state();
check('→ steps one round', s.round === 3);
await page.click('#rew'); s = await state(); check('⏮ goes back to round 0', s.t === 0);
await page.locator('body').click({ position: { x: 5, y: 5 } });
await page.keyboard.press('Space');
check('Space plays', await until(page, () => { const d = window.QF_DEBUG.state; return d.playing && d.t > 0.2; }));
await page.keyboard.press('Space'); check('Space pauses', !(await state()).playing);

// Lean links: every link names a theorem of the lock and points at its pinned source
const links = await D(() => [...document.querySelectorAll('a[data-lean-gid]')].map((a) => [a.dataset.leanGid, a.href]));
check('every Lean link names a theorem of trureturing.lock.json and points at its pinned source', links.length >= 11 && links.every(([gid, href]) => {
  const d = lock.declarations[gid]; return d && d.kind === 'theorem' && href === leanUrl(lock, gid);
}), JSON.stringify(links.find(([gid, href]) => !lock.declarations[gid] || href !== leanUrl(lock, gid)) || ''));
check('green boxes are only the ones with a Lean link', await D(() => [...document.querySelectorAll('.lean:not(.num):not(.model):not(.argued):not(.open):not(.frozen)')].every((b) => b.querySelector('a[data-lean-gid]'))));

// English everywhere, scene by scene
await page.click('[data-lang-set="en"]'); await settle(page);
for (const sc of ['hao', 'mary', 'bits']) for (const md of ['talk', 'cut']) {
  await D(([a, b]) => { window.QF_DEBUG.scene(a); window.QF_DEBUG.mode(b); window.QF_DEBUG.seek(3); }, [sc, md]); await settle(page);
  const left = await cjkLeftovers(page);
  check(`English: no Chinese left in ${sc}/${md}`, left.length === 0, left.slice(0, 4).join(' | '));
}
check('no page error, console error or failed request (page-specific part)', T.errors.length === 0, T.errors.slice(0, 4).join(' | '));

/* ---------- the stills of the cited cards (PDF/EPUB figures) ---------- */
const STILLS = {
  zombie: { scene: 'hao', mode: 'talk', round: 0, deficit: 4, blocks: 2 },
  talk: { scene: 'hao', mode: 'talk', round: 6, deficit: 4, blocks: 2 },
  probe: { scene: 'hao', mode: 'cut', round: 6, deficit: 0, blocks: 4 },
  room: { scene: 'mary', mode: 'talk', round: 6, deficit: 4, blocks: 2 },
  outside: { scene: 'mary', mode: 'cut', round: 6, deficit: 0, blocks: 4 },
  echo: { scene: 'bits', mode: 'talk', round: 6, deficit: 4, blocks: 2 },
  copy: { scene: 'bits', mode: 'cut', round: 6, deficit: 0, blocks: 4 }
};
for (const lang of ['zh', 'en']) {
  for (const [card, want] of Object.entries(STILLS)) {
    const still = await openStill(T, BOOK, ID, card, lang), st = await still.evaluate(() => window.QF_DEBUG.state), hud = await still.textContent('#hudSub');
    check(`still ${card} (${lang}): ${want.scene}/${want.mode} at round ${want.round}, ${want.deficit} pairs, ${want.blocks} blocks, at rest, said under the title`,
      st.scene === want.scene && st.mode === want.mode && st.round === want.round && st.deficit === want.deficit && st.blocks === want.blocks && !st.playing
      && hud.includes(String(want.deficit)) && hud.includes(String(want.blocks)), `${JSON.stringify(st)} ${hud}`);
    if (lang === 'en') { const left = await cjkLeftovers(still); check(`still ${card} (en): no Chinese`, left.length === 0, left.slice(0, 3).join(' | ')); }
    await still.context().close();
  }
}
await T.finish();
