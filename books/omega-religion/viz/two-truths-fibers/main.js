/* TWO//TRUTHS · 二谛纤维板: how readouts fold finite states into fibers, in three scenes.
     fibers  four finite models (rope and snake, the chariot, the poisoned arrow, retreat and provocation), each with two
             readouts and a target; the rail runs through the 4 choices of the readouts in use Σ; the states gather into
             the fibers of the joint readout, and a fiber is cyan when the target is constant on it, magenta when mixed
     factor  a fine readout r and a coarse readout q of the rope model: the realized values of r on the left, those of q
             on the right; every map between the realized images is enumerated and the commuting ones counted
     labels  two basic actions and four synonymous labels: the labels grow from 2 to 6, the classes by profile stay at 2
   Every number is computed here by enumeration. Colours: cyan / magenta as in each legend, amber only for what is current
   (the readouts in use, the pair r → q, the label just added).
   Read-only probe for the browser suite: TT_DEBUG. */
(() => {
  'use strict';
  const { kit, L } = TRV, { clamp } = kit, P = TRV.palette;
  const $ = (id) => document.getElementById(id);
  const face = (f) => (f === 'body' ? TRV.fonts.body : f === 'display' ? TRV.fonts.display : TRV.fonts.data);
  /** Canvas text. o: size, face, weight, align, base, alpha. */
  function text(ctx, str, x, y, color, o) {
    o = o || {};
    ctx.font = `${o.weight ? o.weight + ' ' : ''}${o.size || 11}px ${face(o.face)}`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'middle';
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.fillText(str, x, y); ctx.globalAlpha = 1;
  }
  /** The largest font size from `sizes` at which str fits in w. */
  function fit(ctx, str, w, sizes, f, weight) {
    for (const s of sizes) { ctx.font = `${weight ? weight + ' ' : ''}${s}px ${face(f)}`; if (ctx.measureText(str).width <= w) return s; }
    return 0;
  }
  function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
  function arrow(ctx, x0, y0, x1, y1, color, o) {
    o = o || {};
    const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = o.width || 1.6; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.setLineDash(o.dash || []);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.setLineDash([]);
    const h = Math.min(8, len * 0.3);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - ux * h - uy * h * 0.45, y1 - uy * h + ux * h * 0.45); ctx.lineTo(x1 - ux * h + uy * h * 0.45, y1 - uy * h - ux * h * 0.45); ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* ---------- finite combinatorics ---------- */
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  /** Every map from a set of size a to a set of size b, as arrays of length a. */
  function maps(a, b) {
    const out = [], f = new Array(a).fill(0);
    if (a === 0) return [[]];
    for (;;) {
      out.push(f.slice());
      let i = 0;
      while (i < a && ++f[i] === b) { f[i] = 0; i++; }
      if (i === a) return out;
    }
  }
  /** Every partition of {0 … n−1}, as restricted growth strings (block label of each element). */
  function partitions(n) {
    const out = [];
    const go = (s, m) => { if (s.length === n) { out.push(s.slice()); return; } for (let b = 0; b <= m + 1 && b <= s.length; b++) { s.push(b); go(s, Math.max(m, b)); s.pop(); } };
    go([], -1);
    return out;
  }
  /** P refines Q: equal under P implies equal under Q (both as labels per element). */
  const refines = (Pl, Ql) => Pl.every((a, x) => Pl.every((b, y) => a !== b || Ql[x] === Ql[y]));
  /** Unordered pairs {x, y}, x < y, with equal labels. */
  const pairsOf = (lab) => { const out = []; for (let x = 0; x < lab.length; x++) for (let y = x + 1; y < lab.length; y++) if (lab[x] === lab[y]) out.push(`${x}-${y}`); return out; };
  /** Labels of the classes of a key function: the classes are numbered in order of first appearance. */
  function classes(keys) { const seen = new Map(); return keys.map((k) => { if (!seen.has(k)) seen.set(k, seen.size); return seen.get(k); }); }
  const subset = (a, b) => a.every((p) => b.includes(p));

  /* ---------- the four models of the fiber board ---------- */
  // retreat and provocation, as in reverse_control_refinement_can_fail: act(a, s) = if a then s else false, observe = id
  const act = (a, s) => (a ? s : false), observe = (s) => (s ? 1 : 0);
  const MODELS = {
    rope: {
      name: ['绳蛇之喻', 'Rope and snake'],
      states: [['麻绳', 'rope', 'rope'], ['毒蛇', 'snake', 'snake'], ['枯枝', 'stick', 'stick'], ['水迹', 'stream', 'stream']],
      readouts: [
        { sym: 'a₀', name: ['远观', 'glance'], vals: [0, 0, 1, 0], words: [['盘曲', 'coiled'], ['笔直', 'straight']] },
        { sym: 'a₁', name: ['持灯', 'lamp'], vals: [0, 1, 0, 2], words: [['纤维', 'fiber'], ['鳞片', 'scales'], ['反光', 'sheen']] }
      ],
      target: { name: ['危险', 'danger'], vals: [0, 1, 0, 0], words: [['无害', 'safe'], ['致命', 'lethal']] }
    },
    chariot: {
      name: ['那先车喻', 'The chariot'],
      states: [['组装的车', 'assembled', 'cart'], ['拆散的零件', 'in pieces', 'parts']],
      readouts: [
        { sym: 'q_C', name: ['材质', 'material'], vals: [0, 0], words: [['c₀ 三十六件', 'c₀ 36 parts']] },
        { sym: 'q_D', name: ['结构', 'structure'], vals: [0, 1], words: [['d₊ 成车', 'd₊ built'], ['d₋ 散件', 'd₋ loose']] }
      ],
      target: { name: ['能否载人', 'carries a rider'], vals: [0, 1], words: [['能载人', 'carries'], ['不能载', 'does not']] }
    },
    arrow: {
      name: ['毒箭之喻', 'The poisoned arrow'],
      states: [['苦 · 竹箭', 'afflicted · bamboo', 'arrowA0'], ['苦 · 木箭', 'afflicted · wood', 'arrowA1'], ['灭 · 竹箭', 'healed · bamboo', 'arrowH0'], ['灭 · 木箭', 'healed · wood', 'arrowH1']],
      readouts: [
        { sym: 'r₁', name: ['苦灭', 'poison'], vals: [0, 0, 1, 1], words: [['苦', 'afflicted'], ['灭', 'healed']] },
        { sym: 'r₂', name: ['箭杆', 'shaft'], vals: [0, 1, 0, 1], words: [['竹箭', 'bamboo'], ['木箭', 'wood']] }
      ],
      target: { name: ['解脱目标', 'the target'], vals: [1, 1, 0, 0], words: [['灭', 'healed'], ['苦', 'afflicted']] }
    },
    retreat: {
      name: ['顺境与逆境', 'Retreat and provocation'],
      states: [['x₀ 阿罗汉', 'x₀ arhat', 'still'], ['x₁ 凡夫', 'x₁ practitioner', 'latent']],
      bools: [false, true],
      readouts: [
        { sym: 'p', name: ['顺境', 'retreat'], action: false, words: [['平静', 'calm'], ['动怒', 'angry']] },
        { sym: 't', name: ['逆境', 'provoke'], action: true, words: [['平静', 'calm'], ['动怒', 'angry']] }
      ],
      target: { name: ['嗔的习气', 'latent anger'], vals: [0, 1], words: [['已断', 'uprooted'], ['潜伏', 'dormant']] }
    }
  };
  MODELS.retreat.readouts.forEach((r) => { r.vals = MODELS.retreat.bools.map((s) => observe(act(r.action, s))); });
  const MODEL_IDS = Object.keys(MODELS), MASKS = [0, 1, 2, 3];   // Σ by size: ∅, {first}, {second}, both

  function analyze(Mo) {
    const n = Mo.states.length, K = Mo.readouts.length;
    const key = (mask, x) => Mo.readouts.filter((_, j) => mask >> j & 1).map((r) => r.vals[x]).join(',');
    const lab = MASKS.map((m) => classes(range(n).map((x) => key(m, x))));
    const blocks = lab.map((l) => { const b = []; l.forEach((c, x) => { (b[c] = b[c] || []).push(x); }); return b; });
    const pairs = lab.map(pairsOf), total = n * (n - 1) / 2;
    const targetLab = classes(Mo.target.vals);
    const decided = lab.map((l) => refines(l, targetLab));
    // equivalence: reflexive, symmetric, transitive, for every Σ
    const equivalence = lab.every((l) => range(n).every((x) => l[x] === l[x] && range(n).every((y) => (l[x] === l[y]) === (l[y] === l[x]) && range(n).every((z) => !(l[x] === l[y] && l[y] === l[z]) || l[x] === l[z]))));
    // expansion: Σ ⊆ Σ′ ⇒ pairs(Σ′) ⊆ pairs(Σ); a separating new action removes the pair
    let incl = 0, inclOk = 0, sepOk = true;
    for (const a of MASKS) for (const b of MASKS) if ((a & b) === a) {
      incl++; if (subset(pairs[b], pairs[a])) inclOk++;
      for (let j = 0; j < K; j++) if ((b >> j & 1) && !(a >> j & 1)) for (const p of pairs[a]) { const [x, y] = p.split('-').map(Number); if (Mo.readouts[j].vals[x] !== Mo.readouts[j].vals[y] && pairs[b].includes(p)) sepOk = false; }
    }
    // the joint readout: kernel = intersection; the least common refinement among all partitions of X
    const meetOk = pairs[3].length === pairs[1].filter((p) => pairs[2].includes(p)).length && subset(pairs[3], pairs[1]) && subset(pairs[3], pairs[2]);
    const PARTS = partitions(n), common = PARTS.filter((pl) => refines(pl, lab[1]) && refines(pl, lab[2]));
    const lcrOk = refines(lab[3], lab[1]) && refines(lab[3], lab[2]) && common.every((pl) => refines(pl, lab[3]));
    // recovery: left inverses of each joint readout (maps from its realized values back to X), fiber-constant verdicts
    const leftInv = lab.map((l) => { const f = Math.max(...l) + 1; return maps(f, n).filter((r) => range(n).every((x) => r[l[x]] === x)).length; });
    const verdicts = lab.map((l) => maps(n, 2).filter((v) => refines(l, v)).length);
    // sufficiency: every partition on which the target is constant, and the coarsest one
    const sufficient = PARTS.filter((pl) => refines(pl, targetLab));
    const coarsest = sufficient.filter((pl) => sufficient.every((o) => refines(o, pl)));
    const tf = Math.max(...targetLab) + 1, descend = maps(tf, 2).filter((d) => range(n).every((x) => d[targetLab[x]] === Mo.target.vals[x])).length;
    // partition topology of each Σ: open sets are unions of fibers; inseparable ⇔ same fiber; derived readouts change nothing
    const topo = lab.map((l) => {
      const f = Math.max(...l) + 1, opens = maps(f, 2).map((sel) => range(n).reduce((m, x) => (sel[l[x]] ? m | 1 << x : m), 0));
      const insepOk = range(n).every((x) => range(n).every((y) => opens.every((U) => (U >> x & 1) === (U >> y & 1)) === (l[x] === l[y])));
      const derived = maps(n, 2).filter((d) => refines(l, d)), withDerived = classes(range(n).map((x) => `${l[x]}|${derived.map((d) => d[x]).join('')}`));
      return { opens: opens.length, insepOk, derived: derived.length, closureOk: pairsOf(withDerived).join() === pairsOf(l).join() };
    });
    return { n, total, lab, blocks, pairs, targetLab, decided, equivalence, incl, inclOk, sepOk, meetOk, parts: PARTS.length, common: common.length, lcrOk,
      leftInv, verdicts, sufficient: sufficient.length, sufficientFiner: sufficient.every((pl) => refines(pl, targetLab)), coarsestIsTarget: coarsest.length === 1 && refines(coarsest[0], targetLab) && refines(targetLab, coarsest[0]),
      targetClasses: tf, descend, descendOf: 2 ** tf, topo, key };
  }
  for (const id of MODEL_IDS) MODELS[id].A = analyze(MODELS[id]);

  // the chariot: two identity theories disagree; the joined contexts of the two states
  const CH = (() => {
    const Mo = MODELS.chariot, [qC, qD] = Mo.readouts, sup = Mo.target.vals.map((v) => v === 0);
    const disagree = qC.vals[0] === qC.vals[1] && qD.vals[0] !== qD.vals[1];
    const ctx = [0, 1].map((x) => [qC.vals[x], qD.vals[x]]), joinedSep = ctx[0].join() !== ctx[1].join();
    const noShared = !ctx.some((c) => [0, 1].every((x) => ctx[x].join() === c.join()) && sup[0] && !sup[1]);
    return { disagree, ctx, joinedSep, noShared, sameCoarse: ctx[0][0] === ctx[1][0] };
  })();
  // retreat: passive {p} ⊆ control {p, t}; the reverse refinement; the monoid of finite action words
  const RT = (() => {
    const Mo = MODELS.retreat, A = Mo.A, S = Mo.bools;
    const passive = A.lab[1], control = A.lab[3];
    const refinesOk = refines(control, passive) && subset(A.pairs[3], A.pairs[1]);
    const pv = Math.max(...passive) + 1, cv = Math.max(...control) + 1;
    const reverse = maps(pv, cv).filter((f) => S.every((_, x) => f[passive[x]] === control[x])).length;
    // words over {p, t} of length ≤ 3 acting on Bool; the distinct functions they give form the monoid
    const words = [[]];
    for (let len = 1; len <= 3; len++) for (const w of words.filter((v) => v.length === len - 1)) for (const a of [false, true]) words.push([...w, a]);
    const run = (w, s) => w.reduce((st, a) => act(a, st), s);
    const fns = [...new Set(words.map((w) => S.map((s) => run(w, s)).join()))];
    const closure = classes(S.map((s) => words.map((w) => observe(run(w, s))).join()));
    const profile = classes(S.map((s) => fns.map((f) => observe(f.split(',')[S.indexOf(s)] === 'true')).join()));
    const recovers = refines(profile, S.map(observe));
    const respects = words.every((w) => S.every((x, i) => S.every((y, j) => profile[i] !== profile[j] || profile[S.indexOf(run(w, x))] === profile[S.indexOf(run(w, y))])));
    return { refinesOk, reverse, reverseOf: cv ** pv, words: words.length, fns: fns.length, kernelEq: pairsOf(closure).join() === pairsOf(profile).join(), classes: Math.max(...profile) + 1, recovers, respects };
  })();

  /* ---------- the factor scene: fine r and coarse q from the rope model ---------- */
  const ROPE = MODELS.rope;
  const READ = { 1: { sym: 'a₀' }, 2: { sym: 'a₁' }, 3: { sym: '(a₀, a₁)' } };
  const PAIRS = [[3, 1], [3, 2], [1, 2], [2, 1]];
  const valueWord = (mask, keyStr) => { const v = keyStr.split(',').map(Number), rs = ROPE.readouts.filter((_, j) => mask >> j & 1); const w = rs.map((r, i) => L(...r.words[v[i]])); return w.length > 1 ? `(${w.join(', ')})` : w[0]; };
  /** All value tuples of the readouts in mask (the whole codomain). */
  const codomain = (mask) => ROPE.readouts.filter((_, j) => mask >> j & 1).reduce((acc, r) => acc.flatMap((t) => r.words.map((_, v) => [...t, v])), [[]]).map((t) => t.join(','));
  const FACT = PAIRS.map(([r, q]) => {
    const n = ROPE.A.n, rk = range(n).map((x) => ROPE.A.key(r, x)), qk = range(n).map((x) => ROPE.A.key(q, x));
    const Rr = [...new Set(rk)], Rq = [...new Set(qk)], Cr = codomain(r);
    const kerLe = subset(pairsOf(rk), pairsOf(qk));
    const commuting = (dom) => maps(dom.length, Rq.length).filter((f) => range(n).every((x) => Rq[f[dom.indexOf(rk[x])]] === qk[x])).length;
    const realized = commuting(Rr), full = commuting(Cr);
    const rEq = pairsOf(rk), qEqToo = rEq.filter((p) => pairsOf(qk).includes(p)).length;
    const targets = Rr.map((v) => [...new Set(range(n).filter((x) => rk[x] === v).map((x) => Rq.indexOf(qk[x])))]);
    return { r, q, rk, qk, Rr, Rq, Cr, ghosts: Cr.filter((v) => !Rr.includes(v)), kerLe, realized, realizedOf: Rq.length ** Rr.length, full, fullOf: Rq.length ** Cr.length, rEq: rEq.length, qEqToo, targets };
  });
  const FACT_AGREE = FACT.filter((f) => f.kerLe === (f.realized === 1)).length;

  /* ---------- the labels scene ---------- */
  // two continuations (does the mind settle? does insight arise?); a label's profile is that of its representative
  const PROFILE = [[1, 0], [0, 1]];
  const LABELS = [
    { zh: '止', en: 'samatha', tag: ['汉译', 'Pāli'], rep: 0 }, { zh: '观', en: 'vipassanā', tag: ['汉译', 'Pāli'], rep: 1 },
    { zh: '奢摩他', en: 'śamatha', tag: ['音译', 'Skt.'], rep: 0 }, { zh: '毗婆舍那', en: 'vipaśyanā', tag: ['音译', 'Skt.'], rep: 1 },
    { zh: 'samatha', en: 'zhi', tag: ['巴利', 'Chinese'], rep: 0 }, { zh: 'vipaśyanā', en: 'guan', tag: ['梵', 'Chinese'], rep: 1 }
  ];
  const BASE = 2, LAB = range(LABELS.length - BASE + 1).map((k) => {
    const ls = LABELS.slice(0, BASE + k), prof = ls.map((l) => PROFILE[l.rep].join(''));
    const cls = classes(prof), nCls = Math.max(...cls) + 1, baseCls = classes(range(BASE).map((a) => PROFILE[a].join(''))), nBase = Math.max(...baseCls) + 1;
    // the induced map: class of a base action ↦ class of its retained label (the label itself)
    const map = range(nBase).map((c) => cls[range(BASE).find((a) => baseCls[a] === c)]);
    const injective = new Set(map).size === map.length, surjective = range(nCls).every((c) => map.includes(c));
    const dupOk = ls.every((l) => PROFILE[l.rep].join('') === PROFILE[LABELS[l.rep].rep].join(''));
    return { labels: ls.length, cls, classes: nCls, base: nBase, injective, surjective, bits: Math.log2(nCls), baseBits: Math.log2(nBase), dupOk };
  });

  /* ---------- state ---------- */
  const S = { scene: 'fibers', model: 'rope' };
  let geo = {};
  const M = () => MODELS[S.model];
  const step = () => Math.floor(clock.t + 1e-9);
  const SC = {
    fibers: { max: () => 3, rate: () => 0.9, start: () => 0 },
    factor: { max: () => PAIRS.length - 1, rate: () => 0.7, start: () => 0 },
    labels: { max: () => LABELS.length - BASE, rate: () => 0.9, start: () => 0 }
  };
  const sigmaOf = (Mo, mask) => (mask ? `{${Mo.readouts.filter((_, j) => mask >> j & 1).map((r) => r.sym).join(', ')}}` : '∅');
  const stateName = (Mo, x) => L(Mo.states[x][0], Mo.states[x][1]);

  /* ---------- glyphs: one small drawing per state (no words, so the cover can use them) ---------- */
  function glyph(ctx, kind, cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = P.ink; ctx.fillStyle = P.ink; ctx.lineWidth = Math.max(1.4, s / 16); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha = 0.9;
    const spiral = (turns, r0) => { ctx.beginPath(); for (let a = 0; a <= turns * kit.TAU; a += 0.15) { const r = r0 * (0.18 + 0.82 * a / (turns * kit.TAU)); const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.8; if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); };
    const r = s / 2;
    if (kind === 'rope') spiral(2.2, r * 0.9);
    else if (kind === 'snake') { spiral(2.2, r * 0.9); ctx.beginPath(); ctx.arc(r * 0.88, 0, s / 11, 0, kit.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(r * 0.95, 0); ctx.lineTo(r * 1.15, -s / 14); ctx.moveTo(r * 0.95, 0); ctx.lineTo(r * 1.15, s / 14); ctx.stroke(); }
    else if (kind === 'stick') { ctx.beginPath(); ctx.moveTo(-r * 0.9, r * 0.5); ctx.lineTo(r * 0.9, -r * 0.5); ctx.moveTo(r * 0.1, -r * 0.03); ctx.lineTo(r * 0.3, -r * 0.45); ctx.stroke(); }
    else if (kind === 'stream') { ctx.beginPath(); for (let x = -r; x <= r; x += 1) { const y = Math.sin(x / r * Math.PI * 1.6) * r * 0.32; if (x === -r) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); ctx.globalAlpha = 0.45; ctx.beginPath(); for (let x = -r * 0.7; x <= r * 0.7; x += 1) { const y = r * 0.42 + Math.sin(x / r * Math.PI * 1.6) * r * 0.2; if (x === -r * 0.7) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); }
    else if (kind === 'cart') { ctx.beginPath(); ctx.arc(-r * 0.25, r * 0.3, r * 0.45, 0, kit.TAU); ctx.stroke(); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; ctx.beginPath(); ctx.moveTo(-r * 0.25 - Math.cos(a) * r * 0.45, r * 0.3 - Math.sin(a) * r * 0.45); ctx.lineTo(-r * 0.25 + Math.cos(a) * r * 0.45, r * 0.3 + Math.sin(a) * r * 0.45); ctx.stroke(); } ctx.strokeRect(-r * 0.75, -r * 0.55, r * 1.0, r * 0.4); ctx.beginPath(); ctx.moveTo(r * 0.25, -r * 0.3); ctx.lineTo(r, -r * 0.05); ctx.stroke(); }
    else if (kind === 'parts') { ctx.beginPath(); ctx.arc(-r * 0.5, r * 0.35, r * 0.35, 0, kit.TAU); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-r * 0.85, r * 0.35); ctx.lineTo(-r * 0.15, r * 0.35); ctx.stroke(); ctx.strokeRect(r * 0.05, -r * 0.75, r * 0.8, r * 0.35); ctx.beginPath(); ctx.moveTo(-r * 0.2, -r * 0.2); ctx.lineTo(r * 0.9, r * 0.6); ctx.stroke(); }
    else if (kind.startsWith('arrow')) {
      const poisoned = kind[5] === 'A', bamboo = kind[6] === '0';
      ctx.beginPath(); ctx.moveTo(-r * 0.95, r * 0.55); ctx.lineTo(r * 0.75, -r * 0.4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 0.95, -r * 0.52); ctx.lineTo(r * 0.55, -r * 0.48); ctx.lineTo(r * 0.75, -r * 0.18); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-r * 0.95, r * 0.55); ctx.lineTo(-r * 0.95, r * 0.2); ctx.moveTo(-r * 0.95, r * 0.55); ctx.lineTo(-r * 0.6, r * 0.6); ctx.stroke();
      if (bamboo) for (const t of [-0.35, 0.15]) { const x = t * r, y = r * 0.07 - t * r * 0.56; ctx.beginPath(); ctx.moveTo(x - r * 0.1, y - r * 0.17); ctx.lineTo(x + r * 0.1, y + r * 0.17); ctx.stroke(); }
      if (poisoned) { ctx.beginPath(); ctx.arc(r * 0.72, -r * 0.05, s / 12, 0, kit.TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(r * 0.72, -r * 0.05 - s / 12); ctx.lineTo(r * 0.72, -r * 0.05 - s / 6); ctx.stroke(); }
    } else if (kind === 'still' || kind === 'latent') {
      ctx.beginPath(); ctx.arc(0, -r * 0.5, r * 0.22, 0, kit.TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-r * 0.75, r * 0.65); ctx.lineTo(0, -r * 0.2); ctx.lineTo(r * 0.75, r * 0.65); ctx.closePath(); ctx.stroke();
      if (kind === 'latent') { ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(0, r * 0.32, s / 12, 0, kit.TAU); ctx.fill(); }
    }
    ctx.restore();
  }

  /* ---------- the fiber board: blocks of tokens ---------- */
  /** Lay out blocks (arrays of token ids) side by side in the area; tokens sit in a grid inside each block. */
  function boardLayout(blocks, area, o) {
    const gap = o.gap, head = o.head, pad = 8, nTok = blocks.reduce((s, b) => s + b.length, 0);
    const avail = area.w - gap * (blocks.length - 1);
    const widths = blocks.map((b) => avail * b.length / nTok);
    const grid = blocks.map((b, i) => {
      const cols = Math.max(1, Math.min(b.length, Math.floor((widths[i] - 2 * pad + 8) / (o.minW + 8))));
      return { cols, rows: Math.ceil(b.length / cols) };
    });
    const rows = Math.max(...grid.map((g) => g.rows));
    const tokH = Math.min(o.maxH, (area.h - head - 2 * pad - (rows - 1) * 8) / rows);
    const boxH = head + 2 * pad + rows * tokH + (rows - 1) * 8, y0 = area.y + Math.max(0, (area.h - boxH) / 2);
    const tok = {}, boxes = [];
    let x = area.x;
    blocks.forEach((b, i) => {
      const { cols } = grid[i], w = widths[i], tokW = Math.min(o.maxW, (w - 2 * pad - (cols - 1) * 8) / cols);
      const used = cols * tokW + (cols - 1) * 8, ox = x + (w - used) / 2;
      boxes.push({ x, y: y0, w, h: boxH, members: b });
      b.forEach((id, k) => { const c = k % cols, r = Math.floor(k / cols); tok[id] = { x: ox + c * (tokW + 8), y: y0 + head + pad + r * (tokH + 8), w: tokW, h: tokH }; });
      x += w + gap;
    });
    return { boxes, tok };
  }
  const lerp = (a, b, f) => a + (b - a) * f;
  const lerpBox = (a, b, f) => ({ x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f), w: lerp(a.w, b.w, f), h: lerp(a.h, b.h, f) });

  function drawFibers(ctx, area, words, t) {
    const Mo = M(), A = Mo.A, k = clamp(Math.floor(t + 1e-9), 0, 3), f = TRV.still ? 0 : TRV.smooth(clamp(t - k, 0, 1)), k2 = Math.min(3, k + 1);
    const z = words ? clamp(Math.min(area.w / 560, area.h / 320), 1, 1.45) : 1;   // larger tokens on a large stage
    const opt = words ? { gap: area.w < 420 ? 8 : 14, head: 22, minW: (area.w < 420 ? 62 : 92) * z, maxW: 150 * z, maxH: 112 * z } : { gap: 24, head: 6, minW: 40, maxW: 220, maxH: 220 };
    const lay = boardLayout(A.blocks[k], area, opt), lay2 = f > 0 ? boardLayout(A.blocks[k2], area, opt) : lay;
    const shown = f > 0.5 ? k2 : k, layS = f > 0.5 ? lay2 : lay, mask = MASKS[shown];
    // the fibers
    layS.boxes.forEach((b) => {
      const ok = b.members.every((x) => Mo.target.vals[x] === Mo.target.vals[b.members[0]]), c = ok ? P.cyan : P.magenta;
      const alpha = f > 0 ? Math.abs(f - 0.5) * 2 : 1;
      rrect(ctx, b.x, b.y, b.w, b.h, 10); ctx.globalAlpha = alpha; ctx.fillStyle = TRV.alpha(c, 0.07); ctx.fill();
      ctx.setLineDash(ok ? [] : [6, 4]); ctx.strokeStyle = c; ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      if (words) {
        const v = mask ? Mo.readouts.filter((_, j) => mask >> j & 1).map((r) => L(...r.words[r.vals[b.members[0]]])).join(' · ') : L('不作任何读出', 'no readout');
        const s = fit(ctx, v, b.w - 16, [11, 10, 9], 'body', 600);
        if (s) text(ctx, v, b.x + 8, b.y + 12, c, { size: s, face: 'body', weight: 600, alpha });
      }
    });
    // the tokens
    const geoTok = [];
    for (let x = 0; x < A.n; x++) {
      const a = lay.tok[x], b = lay2.tok[x], r = f > 0 ? lerpBox(a, b, f) : a;
      geoTok.push(r);
      rrect(ctx, r.x, r.y, r.w, r.h, 7); ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fill(); ctx.strokeStyle = TRV.alpha(P.ink, 0.35); ctx.lineWidth = 1; ctx.stroke();
      const tv = Mo.target.vals[x], tc = tv ? P.magenta : P.cyan;
      if (!words) { glyph(ctx, Mo.states[x][2], r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.6); ctx.beginPath(); ctx.arc(r.x + r.w - 8, r.y + 8, 3.5, 0, kit.TAU); ctx.fillStyle = tc; ctx.fill(); continue; }
      const lines = [[stateName(Mo, x), P.ink, 600, 11.5 * z]];
      Mo.readouts.forEach((rd, j) => lines.push([`${rd.sym} ${L(...rd.words[rd.vals[x]])}`, (MASKS[shown] >> j & 1) ? P.amber : P.dim, 0, 10 * z]));
      lines.push([L(...Mo.target.words[tv]), tc, 600, 10 * z]);
      const lineH = 13.5 * z, textH = lines.length * lineH, g = r.h - textH - 10;
      let y = r.y + 6;
      if (g >= 20) { const gs = Math.min(g - 4, 34 * z, r.w * 0.45); glyph(ctx, Mo.states[x][2], r.x + r.w / 2, y + gs / 2 + 1, gs); y += gs + 4; }
      for (const [str, color, weight, size] of lines) {
        const s = fit(ctx, str, r.w - 8, [size, size - 1, size - 1.5, 8.5], 'body', weight) || 8;
        text(ctx, str, r.x + r.w / 2, y + lineH / 2, color, { size: s, face: 'body', weight, align: 'center' }); y += lineH;
      }
    }
    return { tok: geoTok };
  }

  /* ---------- the factor scene ---------- */
  function drawFactor(ctx, area, words, t) {
    const F = FACT[clamp(Math.floor(t + 1e-9), 0, PAIRS.length - 1)], n = ROPE.A.n;
    const colW = Math.min(240, area.w * 0.36), lx = area.x + (area.w < 420 ? 0 : area.w * 0.06), rx = area.x + area.w - colW - (area.w < 420 ? 0 : area.w * 0.06);
    const head = 20, top = area.y + head + 4, H = area.h - head - 4;
    const left = [...F.Rr.map((v) => ({ v, real: true })), ...F.ghosts.map((v) => ({ v, real: false }))];
    const col = (items, x) => {
      const h = Math.min(46, (H - (items.length - 1) * 6) / items.length), used = items.length * h + (items.length - 1) * 6, y0 = top + (H - used) / 2;
      return items.map((it, i) => ({ ...it, x, y: y0 + i * (h + 6), w: colW, h }));
    };
    const L1 = col(left, lx), R1 = col(F.Rq.map((v) => ({ v, real: true })), rx);
    text(ctx, `r = ${READ[F.r].sym}`, lx, L1[0].y - 12, P.amber, { size: 12, weight: 600 });
    text(ctx, `q = ${READ[F.q].sym}`, rx, R1[0].y - 12, P.amber, { size: 12, weight: 600 });
    // arrows first, boxes over them
    L1.forEach((b, i) => {
      const x0 = b.x + b.w, y0 = b.y + b.h / 2;
      const to = b.real ? F.targets[i] : R1.map((_, j) => j), fork = b.real && to.length > 1;
      for (const j of to) {
        const c = R1[j];
        arrow(ctx, x0 + 4, y0, c.x - 6, c.y + c.h / 2, !b.real ? P.dim : fork ? P.magenta : P.cyan, { width: b.real ? 1.8 : 1.2, dash: b.real ? [] : [4, 4], alpha: b.real ? 0.95 : 0.6 });
      }
      if (fork && words) text(ctx, '✗', x0 + 10, y0 - 9, P.magenta, { size: 12, weight: 600 });
    });
    const box = (b, members, color, dashed) => {
      rrect(ctx, b.x, b.y, b.w, b.h, 6); ctx.fillStyle = TRV.alpha(P.stage, 0.94); ctx.fill(); ctx.fillStyle = TRV.alpha(color, dashed ? 0.03 : 0.1); ctx.fill();
      ctx.setLineDash(dashed ? [4, 4] : []); ctx.strokeStyle = color; ctx.lineWidth = dashed ? 1 : 1.5; ctx.stroke(); ctx.setLineDash([]);
      if (!words) return;
      const v = b.vword, who = dashed ? L('未实现', 'unrealized') : members.map((x) => stateName(ROPE, x)).join(' · ');
      if (b.h >= 30) {
        const s1 = fit(ctx, v, b.w - 12, [11.5, 10.5, 9.5, 8.5], 'body', 600) || 8, s2 = fit(ctx, who, b.w - 12, [10, 9, 8.5], 'body') || 8;
        text(ctx, v, b.x + 6, b.y + b.h / 2 - 7, dashed ? P.dim : P.ink, { size: s1, face: 'body', weight: 600 });
        text(ctx, who, b.x + 6, b.y + b.h / 2 + 7, P.dim, { size: s2, face: 'body' });
      } else {
        const str = `${v}: ${who}`, s = fit(ctx, str, b.w - 12, [10.5, 9.5, 8.5], 'body') || 8;
        text(ctx, str, b.x + 6, b.y + b.h / 2, dashed ? P.dim : P.ink, { size: s, face: 'body' });
      }
    };
    L1.forEach((b, i) => { b.vword = valueWord(F.r, b.v); const fork = b.real && F.targets[i].length > 1; box(b, range(n).filter((x) => F.rk[x] === b.v), !b.real ? P.dim : fork ? P.magenta : P.cyan, !b.real); });
    R1.forEach((b) => { b.vword = valueWord(F.q, b.v); box(b, range(n).filter((x) => F.qk[x] === b.v), P.cyan, false); });
    return { left: L1, right: R1 };
  }

  /* ---------- the labels scene ---------- */
  function drawLabels(ctx, area, words, t) {
    const k = clamp(Math.floor(t + 1e-9), 0, LABELS.length - BASE), f = TRV.still ? 0 : TRV.smooth(clamp(t - k, 0, 1)), k2 = Math.min(LABELS.length - BASE, k + 1);
    const blocksOf = (kk) => { const c = LAB[kk].cls, b = []; c.forEach((ci, i) => { (b[ci] = b[ci] || []).push(i); }); return b; };
    const z = clamp(Math.min(area.w / 560, area.h / 320), 1, 1.45);
    const opt = { gap: area.w < 420 ? 10 : 24, head: words ? 34 : 6, minW: (area.w < 420 ? 64 : 96) * z, maxW: 140 * z, maxH: (words ? 50 : 60) * z };
    const lay = boardLayout(blocksOf(k), area, opt), lay2 = f > 0 ? boardLayout(blocksOf(k2), area, opt) : lay;
    const shown = f > 0.5 ? lay2 : lay;
    shown.boxes.forEach((b, ci) => {
      rrect(ctx, b.x, b.y, b.w, b.h, 10); ctx.fillStyle = TRV.alpha(P.cyan, 0.07); ctx.fill(); ctx.strokeStyle = P.cyan; ctx.lineWidth = 1.6; ctx.stroke();
      if (!words) return;
      const pr = PROFILE[LABELS[b.members[0]].rep];
      const h1 = L(`${ci === 0 ? '止' : '观'}的一类`, `the class of ${ci === 0 ? 'calm' : 'insight'}`), h2 = L(`安住 ${pr[0] ? '✓' : '✗'} · 洞见 ${pr[1] ? '✓' : '✗'}`, `settles ${pr[0] ? '✓' : '✗'} · insight ${pr[1] ? '✓' : '✗'}`);
      text(ctx, h1, b.x + 8, b.y + 11, P.cyan, { size: fit(ctx, h1, b.w - 16, [11, 10, 9], 'body', 600) || 9, face: 'body', weight: 600 });
      text(ctx, h2, b.x + 8, b.y + 25, P.dim, { size: fit(ctx, h2, b.w - 16, [10, 9, 8.5], 'body') || 8.5, face: 'body' });
    });
    const n = LAB[k].labels, tokGeo = [];
    for (let i = 0; i < BASE + k2; i++) {
      const a = lay.tok[i], b = lay2.tok[i];
      if (!a && !b) continue;
      const r = a && b && f > 0 ? lerpBox(a, b, f) : (a || b), alpha = a ? 1 : f;
      if (alpha <= 0) continue;
      tokGeo[i] = r;
      const newest = i === n - 1 && n > BASE;
      ctx.globalAlpha = alpha; rrect(ctx, r.x, r.y, r.w, r.h, 7); ctx.fillStyle = TRV.alpha(P.stage, 0.92); ctx.fill();
      ctx.strokeStyle = newest ? P.amber : TRV.alpha(P.ink, 0.35); ctx.lineWidth = newest ? 2 : 1; ctx.stroke(); ctx.globalAlpha = 1;
      if (!words) { ctx.beginPath(); ctx.arc(r.x + r.w / 2, r.y + r.h / 2, Math.min(r.w, r.h) * 0.18, 0, kit.TAU); ctx.fillStyle = TRV.alpha(P.ink, 0.8 * alpha); ctx.fill(); continue; }
      const lb = LABELS[i], name = L(lb.zh, lb.en), tag = L(...lb.tag);
      text(ctx, name, r.x + r.w / 2, r.y + r.h / 2 - 7 * z, P.ink, { size: fit(ctx, name, r.w - 8, [13 * z, 12, 11, 10], 'body', 600) || 9, face: 'body', weight: 600, align: 'center', alpha });
      text(ctx, tag, r.x + r.w / 2, r.y + r.h / 2 + 10 * z, newest ? P.amber : P.dim, { size: 9.5 * z, face: 'body', align: 'center', alpha });
    }
    return { tok: tokGeo };
  }

  function drawStage() {
    const g = kit.plot($('cv'), { x: [0, 1], y: [0, 1], pad: [0, 0, 0, 0] }), ctx = g.ctx, W = g.W, H = g.H;
    geo = {};
    if (TRV.thumbMode) {   // the cover is wordless: rope, snake and stream folded into one fiber by a glance at dusk
      const keep = S.model; S.model = 'rope';
      drawFibers(ctx, { x: W * 0.08, y: H * 0.14, w: W * 0.84, h: H * 0.72 }, false, 1);
      S.model = keep;
      return;
    }
    const st = $('stage').getBoundingClientRect(), below = (el) => (el ? el.getBoundingClientRect().bottom - st.top : 0);
    TRV.hudFit();
    const top = Math.max(46, below($('hudBig').parentElement), below($('sceneChips'))) + 10, bottom = Math.max(18, $('legend').offsetHeight + 20);
    const bx = { x: 18, y: top, w: W - 36, h: Math.max(80, H - top - bottom) };
    if (S.scene === 'fibers') geo.fib = drawFibers(ctx, bx, true, clock.t);
    else if (S.scene === 'factor') geo.fac = drawFactor(ctx, bx, true, clock.t);
    else geo.lab = drawLabels(ctx, bx, true, clock.t);
  }

  /* ---------- the strip ---------- */
  function drawPlot() {
    if (TRV.still || TRV.figure) return;
    const cv = $('plot');
    if (S.scene === 'fibers') {
      const Mo = M(), A = Mo.A, k = clamp(step(), 0, 3), g = kit.plot(cv, { x: [0, 4], y: [0, A.total], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: A.total <= 1 ? [0, 1] : [0, Math.round(A.total / 2), A.total], xTicks: MASKS.map((m, j) => [j + 0.5, sigmaOf(Mo, m)]) });
      MASKS.forEach((m, j) => {
        const v = A.pairs[j].length, c = A.decided[j] ? P.cyan : P.magenta;
        if (v) g.rect(j + 0.2, 0, j + 0.8, v, c, { alpha: 0.85 }); else g.rect(j + 0.2, 0, j + 0.8, A.total * 0.02, c, { alpha: 0.85 });
        const inside = v > A.total * 0.75;
        g.text(j + 0.5, Math.max(v, A.total * 0.02), String(v), inside ? P.stage : P.ink, { align: 'center', base: inside ? 'top' : 'bottom', dy: inside ? 3 : -2 });
      });
      g.rect(k + 0.08, 0, k + 0.92, A.total, P.amber, { fill: false, stroke: P.amber, width: 2 });
      $('pTitle').textContent = L('每种 Σ 下分不开的对', 'Pairs left unseparated under each Σ'); $('pMeta').textContent = L(`共 ${A.total} 对`, `of ${A.total}`);
    } else if (S.scene === 'factor') {
      const k = clamp(step(), 0, PAIRS.length - 1), g = kit.plot(cv, { x: [0, PAIRS.length], y: [0, 2], pad: [92, 10, 8, 22] });
      FACT.forEach((F, j) => {
        g.rect(j + 0.08, 1.1, j + 0.92, 1.9, F.kerLe ? P.cyan : P.faint, { alpha: F.kerLe ? 0.9 : 0.5 });
        g.rect(j + 0.08, 0.1, j + 0.92, 0.9, F.realized === 1 ? P.cyan : P.faint, { alpha: F.realized === 1 ? 0.9 : 0.5 });
      });
      g.rect(k, 0, k + 1, 2, P.amber, { fill: false, stroke: P.amber, width: 2 });
      g.axes({ yTicks: [[1.5, 'ker r ≤ ker q'], [0.5, L('唯一因子', 'unique factor')]], xTicks: FACT.map((F, j) => [j + 0.5, `${READ[F.r].sym}→${READ[F.q].sym}`]), frame: false });
      $('pTitle').textContent = L('四对读出：两行处处一致', 'Four pairs of readouts: the two rows agree everywhere'); $('pMeta').textContent = `${FACT_AGREE}/${FACT.length}`;
    } else {
      const k = clamp(step(), 0, LABELS.length - BASE), g = kit.plot(cv, { x: [0, LAB.length], y: [0, LABELS.length + 2.5], pad: [30, 10, 10, 22] });
      g.axes({ yTicks: [0, 2, 4, 6], xTicks: LAB.map((s, j) => [j + 0.5, String(s.labels)]), xLabel: '' });
      LAB.forEach((s, j) => { g.rect(j + 0.2, 0, j + 0.8, s.labels, P.dim, { alpha: 0.6 }); g.rect(j + 0.3, 0, j + 0.7, s.classes, P.cyan, { alpha: 0.9 }); });
      g.rect(k + 0.08, 0, k + 0.92, LABELS.length, P.amber, { fill: false, stroke: P.amber, width: 2 });
      g.legend([[P.dim, L('标签数', 'labels')], [P.cyan, L('有效类', 'classes')]], { right: false });
      $('pTitle').textContent = L('标签越来越多，有效类不变', 'More labels, the same classes'); $('pMeta').textContent = 'log₂ 2 = 1 bit';
    }
  }

  /* ---------- words ---------- */
  const LEGEND = {
    fibers: [['cy box', '纤维上目标为常值', 'target constant on the fiber'], ['mg box', '纤维里目标不定', 'target mixed in the fiber'], ['am', '正在使用的读出', 'readouts in use']],
    factor: [['cy', '唯一去向', 'a single image'], ['mg', '分叉：没有因子', 'a fork: no factor'], ['dm', '未实现的值：去向任意', 'unrealized value: any image'], ['am', '当前的 r 与 q', 'the current r and q']],
    labels: [['cy box', '有效类（剖面相同）', 'effective class (same profile)'], ['am', '刚加入的标签', 'the label just added']]
  };
  const mark = (ok) => `<span class="nummark">${ok ? '✓' : '✗'}</span>`;
  const fiberList = (Mo, k) => Mo.A.blocks[k].map((b) => `{${b.map((x) => stateName(Mo, x)).join(', ')}}`).join(' ');
  function drawText() {
    let big, hud, note, rows, focus, verdict, aside;
    if (S.scene === 'fibers') {
      const Mo = M(), A = Mo.A, k = clamp(step(), 0, 3), mask = MASKS[k], f = A.blocks[k].length, np = A.pairs[k].length, sig = sigmaOf(Mo, mask);
      big = L(`${Mo.name[0]} · Σ = ${sig}`, `${Mo.name[1]} · Σ = ${sig}`);
      hud = L(`${f} 条纤维 · ${A.total} 对中 ${np} 对分不开 · ${Mo.target.name[0]}${A.decided[k] ? '已由读出决定' : '未定'}`,
        `${f} ${f === 1 ? 'fiber' : 'fibers'} · ${np} of ${A.total} pairs unseparated · ${Mo.target.name[1]} ${A.decided[k] ? 'decided by the readout' : 'undecided'}`);
      rows = [['key', L(`Σ = ${sig} 的纤维`, `fibers of Σ = ${sig}`), fiberList(Mo, k)],
        [A.decided[k] ? 'c' : 'm', L(`${Mo.target.name[0]}在每条纤维上为常值`, `${Mo.target.name[1]} constant on every fiber`), `<span class="${A.decided[k] ? 'c-cy' : 'c-mg'}">${A.decided[k] ? L('是', 'yes') : L('否', 'no')}</span>`]];
      if (S.model === 'rope') {
        rows.push(['wide', L('Σ ⊆ Σ′ 时 Σ′ 分不开的对都在 Σ 中（逐组检查）', 'Σ ⊆ Σ′: pairs unseparated under Σ′ are among those under Σ (each inclusion checked)'), `${A.inclOk}/${A.incl} ` + mark(A.inclOk === A.incl && A.sepOk && A.equivalence)]);
        rows.push(['wide', L('由读出还原状态的左逆 · 纤维上取常值的危险判断', 'left inverses recovering the state · fiber-constant danger verdicts'), `${A.leftInv[k]} · ${A.verdicts[k]}`]);
        rows.push(['wide', L(`ker(a₀, a₁) = ker a₀ ∩ ker a₁；${A.parts} 个划分里同时精化两者的 ${A.common} 个都精化联合读出`, `ker(a₀, a₁) = ker a₀ ∩ ker a₁; the ${A.common} of ${A.parts} partitions refining both refine the joint readout`), mark(A.meetOk && A.lcrOk)]);
        note = L('远观把三种盘曲之物并成一类，持灯把麻绳与枯枝并成一类；两核相交，四态各自成纤维。', 'The glance merges the three coiled things, the lamp merges rope and stick; the two kernels meet in four single states.');
      } else if (S.model === 'chariot') {
        const T = A.topo[k];
        rows.push(['wide', L('q_C 把两态判为同一，q_D 判为不同', 'q_C identifies the two states, q_D separates them'), mark(CH.disagree)]);
        rows.push(['wide', L('联合语境 (q_C, q_D) 分开两态，没有一个联合语境同时承载两者', 'the joined contexts (q_C, q_D) separate the states; no single one carries both'), `(c₀, d₊) ≠ (c₀, d₋) ` + mark(CH.joinedSep && CH.noShared && CH.sameCoarse)]);
        rows.push(['wide', L(`划分拓扑：${T.opens} 个开集；不可分 ⇔ 同一纤维；加入 ${T.derived} 个派生读出后不变`, `partition topology: ${T.opens} open sets; inseparable ⇔ same fiber; unchanged by ${T.derived} derived readouts`), mark(T.insepOk && T.closureOk)]);
        note = L('“同一”总是相对于某个读出：材质说同，结构说异，两句话说的是两个不同的命题。', 'Sameness is always relative to a readout: material says same, structure says different, and the two sentences state two different propositions.');
      } else if (S.model === 'arrow') {
        rows.push(['wide', L(`${A.parts} 个划分中充分的（目标在块上为常值）`, `sufficient partitions (target constant on blocks) of ${A.parts}`), `${A.sufficient}, ${L('都比目标商更细', 'all finer than the target quotient')} ` + mark(A.sufficientFiner)]);
        rows.push(['wide', L('最粗的充分划分 · 目标经商投影下沉的映射', 'the coarsest sufficient partition · maps through which the target descends'), `${L(`${A.targetClasses} 类`, `${A.targetClasses} classes`)} ${mark(A.coarsestIsTarget)} · ${A.descend}/${A.descendOf} ` + mark(A.descend === 1)]);
        rows.push(['wide', L('任务同一 = 全局同一（目标剖面是单射）', 'task identity = global identity (the target profile is injective)'), `${A.targetClasses} < ${A.n} ` + mark(!(A.targetClasses === A.n))]);
        note = L('箭杆是竹是木，与拔箭疗毒无关：最粗的充分商把它并掉，只留回答目标所需的区分。', 'Bamboo or wood has nothing to do with pulling the arrow and treating the poison: the coarsest sufficient quotient merges it away and keeps only what the target needs.');
      } else {
        rows.push(['wide', L('被动 {p} ⊆ 控制 {p, t}：控制下分不开的对含于被动下的', 'passive {p} ⊆ control {p, t}: control-unseparated pairs lie inside passive ones'), `${A.pairs[3].length} ⊆ ${A.pairs[1].length} ` + mark(RT.refinesOk)]);
        rows.push(['wide', L('反向：被动读出决定控制读出的映射', 'reverse: maps by which the passive readout determines the control readout'), `${RT.reverse}/${RT.reverseOf} ` + mark(RT.reverse === 0)]);
        rows.push(['wide', L(`有限动作词（长度 ≤ 3，共 ${RT.words} 个）：控制商 ${RT.classes} 类，核等于动态闭包的核`, `finite action words (length ≤ 3, ${RT.words} in all): ${RT.classes} control classes, kernel = dynamic-closure kernel`), mark(RT.kernelEq && RT.recovers && RT.respects)]);
        note = L('顺境把一切心都送回平静，所以静观看不出潜伏的嗔；逆境保留原状，才把它显出来。', 'Retreat returns every mind to calm, so watching cannot see the dormant anger; provocation leaves the state as it is and shows it.');
      }
      focus = ['Σ', sig]; verdict = [L('纤维', 'FIBERS'), String(f)]; aside = `|X| = ${A.n}`;
    } else if (S.scene === 'factor') {
      const F = FACT[clamp(step(), 0, PAIRS.length - 1)], rs = READ[F.r].sym, qs = READ[F.q].sym, unique = F.realized === 1;
      big = L(`因子 r = ${rs} → q = ${qs}`, `Factor r = ${rs} → q = ${qs}`);
      hud = unique ? L(`ker r ≤ ker q · 实现像之间 ${F.realizedOf} 个映射中恰有 1 个交换`, `ker r ≤ ker q · exactly 1 of ${F.realizedOf} maps between the realized images commutes`)
        : L(`ker r ⊄ ker q · 实现像之间 ${F.realizedOf} 个映射无一交换`, `ker r ⊄ ker q · none of the ${F.realizedOf} maps between the realized images commutes`);
      rows = [['key', 'ker r ≤ ker q', `<span class="${F.kerLe ? 'c-cy' : 'c-mg'}">${F.kerLe ? L('是', 'yes') : L('否', 'no')}</span>`],
        [unique ? 'c' : 'm', L('实现像之间交换的映射', 'commuting maps between the realized images'), `${F.realized}/${F.realizedOf}`],
        ['wide', L(`r 的整个值域（${F.Cr.length} 个值，${F.ghosts.length} 个未实现）上交换的映射`, `commuting maps on the whole codomain of r (${F.Cr.length} values, ${F.ghosts.length} unrealized)`), `${F.full}/${F.fullOf}`],
        ['wide', L('r 相等的对中 q 也相等的', 'pairs equal under r that are equal under q'), `${F.qEqToo}/${F.rEq} ` + mark(!F.kerLe || F.qEqToo === F.rEq)],
        ['wide', L('四对读出：唯一因子 ⇔ ker r ≤ ker q', 'all four pairs: unique factor ⇔ ker r ≤ ker q'), `${FACT_AGREE}/${FACT.length} ` + mark(FACT_AGREE === FACT.length)]];
      note = unique ? L('细审察不坏假名：在真实出现的值上，细读出唯一地决定粗读出。未实现的空位可以随意指派，所以只在实现像上才唯一。', 'Fine analysis does not destroy the conventional name: on the values that actually occur, the fine readout determines the coarse one uniquely. Unrealized slots can be sent anywhere, so uniqueness holds only on realized images.')
        : L('细读出的一个值里装着粗读出的两个值：分叉处没有任何映射能交换。', 'One value of r holds two values of q: at the fork no map can commute.');
      focus = ['r → q', `${rs} → ${qs}`]; verdict = [L('因子', 'FACTOR'), unique ? L('唯一', 'UNIQUE') : L('无', 'NONE')]; aside = 'range r → range q';
    } else {
      const k = clamp(step(), 0, LABELS.length - BASE), s = LAB[k];
      big = L('同义动作标签', 'Synonymous action labels');
      hud = L(`${s.labels} 个标签 · ${s.classes} 个有效类 · log₂ ${s.classes} = ${s.bits} bit`, `${s.labels} labels · ${s.classes} effective classes · log₂ ${s.classes} = ${s.bits} bit`);
      rows = [['key', L('标签 → 有效类（剖面相同的并为一类）', 'labels → effective classes (equal profiles merged)'), `${s.labels} → ${s.classes}`],
        ['c', L('容量：原有 · 现在', 'capacity: before · now'), `${s.baseBits} · ${s.bits} bit ` + mark(s.bits === s.baseBits)],
        ['wide', L('由保留原标签诱导的类映射：单射 · 满射', 'the class map induced by keeping the original labels: injective · surjective'), `${mark(s.injective)} ${mark(s.surjective)}`],
        ['wide', L('每个新标签的剖面 = 其代表元的剖面', "each new label's profile = its representative's"), `${s.labels - BASE}/${s.labels - BASE} ` + mark(s.dupOk)]];
      note = L('名相再多，只要剖面重复，可分辨的动作仍是两类：戏论不增实相的分辨力。', 'However many names, if the profiles repeat there are still two distinguishable actions: proliferating words add no discrimination.');
      focus = [L('标签', 'LABELS'), String(s.labels)]; verdict = [L('容量', 'CAPACITY'), `${s.bits} bit`]; aside = 'Quotient(ker profile)';
    }
    $('hudBig').textContent = big; $('hudSub').textContent = hud; $('roNote').textContent = note; $('roAside').textContent = aside;
    const html = rows.map(([cls, dt, dd]) => `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`).join('');
    if ($('roList')._h !== html) { $('roList').innerHTML = html; $('roList')._h = html; }
    const leg = LEGEND[S.scene].map(([cl, zh, en]) => `<span><i class="sw ${cl}"></i>${L(zh, en)}</span>`).join('');
    if ($('legend')._h !== leg) { $('legend').innerHTML = leg; $('legend')._h = leg; }
    $('pillFocus').innerHTML = `${focus[0]} <strong>${TRV.esc(focus[1])}</strong>`;
    $('pillVerdict').innerHTML = `${verdict[0]} <strong>${verdict[1]}</strong>`;
    syncChips();
  }

  /* ---------- controls ---------- */
  function buildReadoutChips() {
    const Mo = M(), el = $('rdChips');
    el.innerHTML = Mo.readouts.map((r, j) => `<button class="chip" data-rd="${j}" aria-pressed="false"><span class="zh">${r.sym} ${r.name[0]}</span><span class="en">${r.sym} ${r.name[1]}</span></button>`).join('');
    el.querySelectorAll('[data-rd]').forEach((b) => b.addEventListener('click', (ev) => { leave(); setMask((S.scene === 'fibers' ? MASKS[clamp(step(), 0, 3)] : 0) ^ (1 << +b.dataset.rd)); handOff(ev); }));
  }
  $('pairChips').innerHTML = FACT.map((F, j) => `<button class="chip" data-pair="${j}" aria-pressed="${j === 0}">${READ[F.r].sym} → ${READ[F.q].sym}</button>`).join('');
  function syncChips() {
    const mask = S.scene === 'fibers' ? MASKS[clamp(step(), 0, 3)] : 0;
    $('rdChips').querySelectorAll('[data-rd]').forEach((b) => b.setAttribute('aria-pressed', String(!!(mask >> +b.dataset.rd & 1))));
    const pj = S.scene === 'factor' ? clamp(step(), 0, PAIRS.length - 1) : -1;
    $('pairChips').querySelectorAll('[data-pair]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.pair === pj)));
  }
  const paint = kit.painter(() => { drawText(); drawStage(); drawPlot(); }, [$('stage'), $('plot')]);
  const clock = kit.clock({
    range: $('now'), play: $('play'), label: $('tau'), speeds: $('speedChips'), max: 3, t: 1, rate: 0.9, step: 1,
    format: (t, max) => {
      const k = Math.floor(t + 1e-9);
      if (S.scene === 'fibers') return `Σ = ${sigmaOf(M(), MASKS[clamp(k, 0, 3)])} <small>#${k} / ${Math.round(max)}</small>`;
      if (S.scene === 'factor') { const F = FACT[clamp(k, 0, PAIRS.length - 1)]; return `${READ[F.r].sym} → ${READ[F.q].sym} <small>#${k} / ${Math.round(max)}</small>`; }
      return `${L('标签', 'LABELS')} ${BASE + k} <small>/ ${LABELS.length}</small>`;
    },
    onChange: () => paint()
  });
  function fitClock(t) {
    const sc = SC[S.scene];
    clock.pause(); clock.rate = sc.rate(); clock.step = 1; clock.setMax(sc.max(), true); clock.set(t == null ? sc.start() : t);
  }
  function showFor() {
    document.querySelectorAll('[data-scenes]').forEach((el) => {
      const models = el.dataset.models;
      el.hidden = !el.dataset.scenes.split(' ').includes(S.scene) || (!!models && !models.split(' ').includes(S.model));
    });
  }
  function setScene(sc, t) { S.scene = sc; sceneChips.set(sc, true); showFor(); fitClock(t); }
  function setModel(m, t) { S.model = m; modelChips.set(m, true); buildReadoutChips(); if (S.scene !== 'fibers') setScene('fibers', t); else { showFor(); fitClock(t); } }
  function setMask(mask) { const j = MASKS.indexOf(mask); if (S.scene !== 'fibers') setScene('fibers', j); else { clock.pause(); clock.set(j); } }
  const leave = () => cards.mark(null);
  const handOff = (ev) => { if (!ev || !(ev.detail > 0)) return; const st = $('stage'); if (!st.hasAttribute('tabindex')) st.setAttribute('tabindex', '-1'); st.focus({ preventScroll: true }); };
  const sceneChips = kit.chips($('sceneChips'), 'scene', (v) => { leave(); setScene(v); });
  const modelChips = kit.chips($('modelChips'), 'model', (v) => { leave(); setModel(v); });
  $('pairChips').querySelectorAll('[data-pair]').forEach((b) => b.addEventListener('click', (ev) => { leave(); if (S.scene !== 'factor') setScene('factor', +b.dataset.pair); else { clock.pause(); clock.set(+b.dataset.pair); } handOff(ev); }));
  $('rew').addEventListener('click', () => { clock.pause(); clock.set(0); });
  kit.keys({ 1: () => { leave(); setScene('fibers'); }, 2: () => { leave(); setScene('factor'); }, 3: () => { leave(); setScene('labels'); } });
  buildReadoutChips();

  /* ---------- experiment cards ---------- */
  const PRESETS = {
    dusk: { scene: 'fibers', model: 'rope', at: 1 },
    lamp: { scene: 'fibers', model: 'rope', play: true, still: 'end' },
    chariot: { scene: 'fibers', model: 'chariot', play: true, still: 'end' },
    labels: { scene: 'labels', play: true, still: 'end' },
    factor: { scene: 'factor', at: 0 },
    arrow: { scene: 'fibers', model: 'arrow', at: 1 },
    retreat: { scene: 'fibers', model: 'retreat', play: true, still: 'end' }
  };
  const NOTES = {
    dusk: ['暮色里只能远观（Σ = {a₀}）：麻绳、毒蛇、水迹都读作“盘曲”，落进同一条纤维，6 对里有 3 对分不开。读出不是单射，没有左逆；“全判致命”与“全判无害”都在纤维上取常值，真正的危险却不是。', 'At dusk only a glance is possible (Σ = {a₀}): rope, snake and stream all read as coiled and fall into one fiber, and 3 of the 6 pairs cannot be told apart. The readout is not injective and has no left inverse; "all lethal" and "all safe" are both constant on the fiber, but the true danger is not.'],
    lamp: ['依次走过 Σ = ∅、{a₀}、{a₁}、{a₀, a₁}：分不开的对 6 → 3 → 1 → 0。单看持灯 a₁ 仍把麻绳与枯枝并在一起，两者联合才把四态全部分开：ker(a₀, a₁) = ker a₀ ∩ ker a₁。', 'Step through Σ = ∅, {a₀}, {a₁}, {a₀, a₁}: the unseparated pairs go 6 → 3 → 1 → 0. The lamp a₁ alone still puts rope and stick together; only the two together separate all four states: ker(a₀, a₁) = ker a₀ ∩ ker a₁.'],
    chariot: ['材质读出 q_C 把组装的车与拆散的零件都读成 c₀，同一条纤维里既能载人又不能载人。加上结构读出 q_D，两者落到 (c₀, d₊) 与 (c₀, d₋) 两个联合语境，冲突分开。', 'The material readout q_C reads the assembled chariot and the pile of parts both as c₀, so one fiber both carries a rider and does not. Adding the structural readout q_D puts them in the joined contexts (c₀, d₊) and (c₀, d₋), and the conflict separates.'],
    labels: ['止与观的剖面不同：有效类 2 个，容量 1 bit。再加四个同义标签，每个的剖面都等于它的代表元：标签从 2 个增到 6 个，有效类仍是 2 个，类映射是双射，容量仍是 1 bit。', 'Calm and insight have different profiles: 2 effective classes, a capacity of 1 bit. Add four synonyms, each with the profile of its representative: the labels grow from 2 to 6, the classes stay at 2, the class map is a bijection and the capacity stays at 1 bit.'],
    factor: ['细读出 r = (a₀, a₁) 的四个实现值各自只指向粗读出 a₀ 的一个值：ker r ≤ ker a₀，实现像之间的 16 个映射中恰有 1 个交换。把 r 的整个值域（6 个值，2 个未实现）算上，交换的映射有 4 个，不再唯一。', 'Each of the four realized values of the fine readout r = (a₀, a₁) points to a single value of the coarse readout a₀: ker r ≤ ker a₀, and exactly 1 of the 16 maps between the realized images commutes. Over the whole codomain of r (6 values, 2 unrealized) 4 maps commute, and uniqueness is lost.'],
    arrow: ['只读苦灭（Σ = {r₁}）：四个状态折成两类，箭杆是竹是木被并掉，解脱目标在每类上仍是常值。15 个划分中充分的有 4 个，都比这两类更细：这两类是唯一最粗的充分商。', 'Read only the poison (Σ = {r₁}): the four states fold into two classes, bamboo or wood is merged away, and the target stays constant on each class. Of the 15 partitions, 4 are sufficient and all are finer than these two classes: they form the one coarsest sufficient quotient.'],
    retreat: ['顺境 p 把两种心都送回平静，分不开；逆境 t 保留原状，习气潜伏的那一个动怒。被动 {p} ⊆ 控制 {p, t}：控制下分不开的对含于被动下的，反过来被动读出决定不了控制读出。', 'Retreat p brings both minds back to calm, so they cannot be told apart; provocation t leaves the state as it is, and the one with dormant anger flares up. Passive {p} ⊆ control {p, t}: the pairs control cannot separate lie among those passive cannot, and the passive readout does not determine the control readout.']
  };
  const FIGURE_NOTES = {
    dusk: ['远观之下，绳、蛇、水迹同在一条纤维。', 'At a glance, rope, snake and stream share one fiber.'],
    lamp: ['两个读出联合，四态各成一条纤维。', 'The two readouts together give four single fibers.'],
    chariot: ['第二重语境把同一材质下的冲突分开。', 'A second context separates the conflict within one material.'],
    labels: ['六个标签，两类，仍是 1 bit。', 'Six labels, two classes, still one bit.'],
    factor: ['实现像上，细读出唯一地决定粗读出。', 'On realized images the fine readout determines the coarse one uniquely.'],
    arrow: ['只读苦灭就够：箭杆被并掉。', 'Reading the poison is enough: the shaft is merged away.'],
    retreat: ['顺境分不开，逆境才分开。', 'Retreat cannot separate them; provocation does.']
  };
  let booting = true;
  function applyPreset(id) {
    const p = PRESETS[id];
    if (p.model) { S.model = p.model; modelChips.set(p.model, true); buildReadoutChips(); }
    setScene(p.scene, p.at);
    if (TRV.still && p.still != null) clock.set(p.still === 'end' ? clock.max : p.still);
    if (!p.play || TRV.still || (booting && !TRV.embed)) { if (p.play && !TRV.still) clock.set(clock.max); return; }
    clock.set(0);
    if (booting) kit.autoplay(clock, $('stage')); else clock.play();
  }
  const cards = kit.cards($('presets'), { presets: PRESETS, notes: TRV.figure ? FIGURE_NOTES : NOTES, noteEl: $('presetNote'), tour: $('tour'), onPick: applyPreset,
    idle: ['自由探索：换模型、加减读出、换读出对，或拖时间轴。随时可以再选一张卡。', 'Free play: change the model, add or remove readouts, pick another pair, or scrub the rail. Pick a card again at any time.'] });

  TRV.drawer({ drawer: $('drawer'), open: $('infoBtn'), close: $('drawerClose') });
  TRV.startGlitch(document.querySelector('.brand'));

  /* ---------- probe for the browser suite, cover, start ---------- */
  window.TT_DEBUG = {
    get state() {
      const Mo = M(), A = Mo.A, k = clamp(step(), 0, 3), F = FACT[clamp(step(), 0, PAIRS.length - 1)], s = LAB[clamp(step(), 0, LABELS.length - BASE)];
      return { scene: S.scene, t: clock.t, max: clock.max, playing: clock.playing, preset: cards.current, model: S.model,
        mask: MASKS[k], fibers: A.blocks[k].map((b) => b.slice()), pairs: A.pairs[k].slice(), decided: A.decided[k], leftInv: A.leftInv[k], verdicts: A.verdicts[k],
        pair: [F.r, F.q], kerLe: F.kerLe, realized: F.realized, realizedOf: F.realizedOf, full: F.full, fullOf: F.fullOf, targets: F.targets.map((t) => t.slice()), ghosts: F.ghosts.slice(),
        labels: s.labels, classes: s.classes, labelClasses: s.cls.slice(), bits: s.bits, bijective: s.injective && s.surjective,
        pressed: [...$('rdChips').querySelectorAll('[data-rd]')].map((b) => b.getAttribute('aria-pressed') === 'true') };
    },
    info: () => ({
      models: Object.fromEntries(MODEL_IDS.map((id) => { const Mo = MODELS[id], A = Mo.A; return [id, { n: A.n, readouts: Mo.readouts.map((r) => r.vals.slice()), target: Mo.target.vals.slice(),
        blocks: A.blocks.map((bs) => bs.map((b) => b.slice())), pairs: A.pairs.map((p) => p.slice()), decided: A.decided.slice(), equivalence: A.equivalence, incl: A.incl, inclOk: A.inclOk, sepOk: A.sepOk,
        meetOk: A.meetOk, parts: A.parts, common: A.common, lcrOk: A.lcrOk, leftInv: A.leftInv.slice(), verdicts: A.verdicts.slice(), sufficient: A.sufficient, sufficientFiner: A.sufficientFiner,
        coarsestIsTarget: A.coarsestIsTarget, targetClasses: A.targetClasses, descend: A.descend, topo: A.topo.map((t) => ({ ...t })) }]; })),
      chariot: { ...CH }, retreat: { ...RT },
      factor: FACT.map((F) => ({ r: F.r, q: F.q, kerLe: F.kerLe, realized: F.realized, realizedOf: F.realizedOf, full: F.full, fullOf: F.fullOf, rEq: F.rEq, qEqToo: F.qEqToo, ghosts: F.ghosts.length })), factorAgree: FACT_AGREE,
      labels: LAB.map((s) => ({ labels: s.labels, classes: s.classes, bits: s.bits, baseBits: s.baseBits, injective: s.injective, surjective: s.surjective, dupOk: s.dupOk })),
      profiles: LABELS.map((l) => PROFILE[l.rep].slice())
    }),
    model: (m, t) => { leave(); setModel(m, t); }, mask: (m) => { leave(); setMask(m); }, scene: (sc, t) => setScene(sc, t), seek: (t) => { clock.pause(); clock.set(t); },
    /** The drawn geometry of the stage, in canvas pixels. */
    geo: () => JSON.parse(JSON.stringify({ ...geo, W: $('cv').clientWidth, H: $('cv').clientHeight })),
    /** Viewport rectangle of token x on the fiber board (after the rail settles). */
    token: (x) => { const r = geo.fib && geo.fib.tok[x], b = $('cv').getBoundingClientRect(); return r ? { x: b.left + r.x, y: b.top + r.y, w: r.w, h: r.h } : null; }
  };
  /** Cover: rope, snake and stream folded into one fiber by the glance at dusk. */
  window.TRV_THUMB = () => { S.model = 'rope'; setScene('fibers', 1); paint.now(); };
  cards.pick(cards.initial('dusk'));   // a chapter may cite another card: ::: {.viz src="two-truths-fibers" preset="lamp"}
  booting = false;
  paint();
})();
