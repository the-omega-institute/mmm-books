/* Film · Sixty Pairs, Three Residues · 六十甲子的余数 (book omega-xuanxue, chapter 4).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     the stems are Z/10 (甲 = 0 … 癸 = 9), the branches Z/12 (子 = 0 … 亥 = 11), one day is (a, b) -> (a + 1, b + 1);
     the orbit of (0, 0) has 60 states, all with a ≡ b (mod 2) (the other 60 pairs are never reached);
     one ten-day week moves the branch by 10 ≡ −2 (mod 12), the week heads are 0, 10, 8, 6, 4, 2 and the two branches a
     week skips (旬空) are {10, 11}, {8, 9}, …, {0, 1}; the skew-product period is 10 · 12 / gcd(12, 10) = 60
     (skew_minimalPeriod_zmod); t ↦ (t mod 3, t mod 4, t mod 5) is a bijection on 0 … 59 with inverse
     t = (40 r3 + 45 r4 + 36 r5) mod 60 (the coprime case is chinese_remainder_bijective, applied twice);
     kept residues recover Fin K exactly when their moduli multiply to at least K
     (retained_residue_recovery_iff_product_capacity), and with moduli 3 < 4 < 5 < 7 every single erasure is
     recoverable for K = 60 while some double erasure is not (arbitrary_coordinate_erasure_criterion).
   The omen readings of the void branches are an interpretation (MODEL), shown in violet as argued.
   On load, FILM.init recomputes every number by brute force and reports a disagreement as a page error. */
'use strict';

const GZ = (() => {
  const STEMS = '甲乙丙丁戊己庚辛壬癸', BRANCHES = '子丑寅卯辰巳午未申酉戌亥';
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const mod = (x, m) => ((x % m) + m) % m;
  const name = t => STEMS[mod(t, 10)] + BRANCHES[mod(t, 12)];
  /* index[a][b]: the day t (0 … 59) of the pair (a, b) on the orbit of (0, 0), or -1 when it is never reached */
  const index = Array.from({ length: 10 }, () => new Array(12).fill(-1));
  for (let t = 0; t < 60; t++) index[t % 10][t % 12] = t;
  /* the skew-product formula p · q / gcd(q, S) for the base x -> x + 1 on Z/p and the constant increment inc in Z/q */
  const skewPeriod = (p, q, inc) => p * (q / gcd(q, mod(p * inc, q)));
  function brutePeriod() { let a = 1, b = 1, k = 1; while (a !== 0 || b !== 0) { a = (a + 1) % 10; b = (b + 1) % 12; k++; } return k; }
  const heads = [0, 1, 2, 3, 4, 5].map(u => mod(-2 * u, 12));
  const voids = heads.map(h => [mod(h + 10, 12), mod(h + 11, 12)]);
  const crt = (r3, r4, r5) => (40 * r3 + 45 * r4 + 36 * r5) % 60;
  function recovers(ms, K) {
    const seen = new Set();
    for (let t = 0; t < K; t++) { const k = ms.map(m => t % m).join(','); if (seen.has(k)) return false; seen.add(k); }
    return true;
  }
  const prod = ms => ms.reduce((x, y) => x * y, 1);
  return { STEMS, BRANCHES, gcd, mod, name, index, skewPeriod, brutePeriod, heads, voids, crt, recovers, prod };
})();

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = n => String(n).split('').map(c => SUB[+c]).join('');
const ONE = [[3, 4, 5, 7].filter(m => m !== 3), [3, 4, 5, 7].filter(m => m !== 4), [3, 4, 5, 7].filter(m => m !== 5), [3, 4, 5, 7].filter(m => m !== 7)];

FILM.init.push(() => {
  const E = window.FILM_ERRORS, err = s => E.push('sexagenary-residues: ' + s);
  let reached = 0;
  for (let a = 0; a < 10; a++) for (let b = 0; b < 12; b++) {
    const on = GZ.index[a][b] >= 0;
    if (on) reached++;
    if (on !== (a % 2 === b % 2)) err(`pair (${a}, ${b}): reached ${on} but parity ${a % 2}/${b % 2}`);
  }
  if (reached !== 60) err(`${reached} pairs reached, not 60`);
  if (GZ.brutePeriod() !== 60 || GZ.skewPeriod(10, 12, 1) !== 60) err('the period is not 60');
  if (GZ.heads.join() !== '0,10,8,6,4,2') err('week heads changed: ' + GZ.heads.join());
  for (let u = 0; u < 6; u++) {
    const seen = new Set(); for (let s = 0; s < 10; s++) seen.add((10 * u + s) % 12);
    const miss = []; for (let b = 0; b < 12; b++) if (!seen.has(b)) miss.push(b);
    if (miss.join() !== GZ.voids[u].join()) err(`week ${u}: skipped ${miss} but listed ${GZ.voids[u]}`);
  }
  if (new Set(GZ.voids.flat()).size !== 12) err('the void pairs do not cover the twelve branches');
  if (GZ.name(0) !== '甲子' || GZ.name(59) !== '癸亥' || GZ.name(20) !== '甲申' || GZ.name(40) !== '甲辰') err('names changed');
  for (let t = 0; t < 60; t++) if (GZ.crt(t % 3, t % 4, t % 5) !== t) err(`CRT inverse fails at ${t}`);
  if (!GZ.recovers([3, 4, 5], 60)) err('(3, 4, 5) does not recover 0 … 59');
  if (40 * 2 + 45 * 3 + 36 * 4 !== 359 || 359 % 60 !== 59 || [59 % 3, 59 % 4, 59 % 5].join() !== '2,3,4') err('day 59 changed');
  if (GZ.recovers([4, 5], 60) || [0, 20, 40].some(t => t % 4 !== 0 || t % 5 !== 0) || GZ.prod([4, 5]) !== 20) err('erasing mod 3 changed');
  if (GZ.recovers([3, 5], 60) || GZ.recovers([3, 4], 60)) err('a single erasure of (3, 4, 5) recovers');
  if (ONE.map(GZ.prod).join() !== '140,105,84,60' || ONE.some(ms => !GZ.recovers(ms, 60))) err('single erasures of (3, 4, 5, 7) changed');
  const all = [3, 4, 5, 7];
  for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) {
    const kept = all.filter((_, k) => k !== i && k !== j);
    if (GZ.recovers(kept, 60)) err(`double erasure ${all[i]}, ${all[j]} recovers`);
  }
  if (0 % 3 !== 12 % 3 || 0 % 4 !== 12 % 4) err('days 0 and 12 differ mod 3 or 4');
});
Object.assign(FILM.speed, { open: 0.03, parity: 0.016, period: 0.014, crt: 0.016, erase: 0.02, redundant: 0.02, close: 0.025 });

/* one Lean citation, by its GID: LEAN ✓ chip + the declaration's name, shrunk to fit maxW */
function leanChip(x, y, gid, a, maxW = 1560) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 18, F.mono, 700, 1) + 20;
  let size = 24;
  while (size > 15 && wh + 14 + tw(r.label, size, F.mono, 700) > maxW) size -= 1;
  fillBox(x, y - 24, wh, 32, C.lean, a);
  txt(head, x + 10, y - 2, { size: 18, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(r.label, x + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
}
function fadeOut(S, lead = 0.6) { return clamp((S.d - S.u) / lead); }

/* ---------- the 10 × 12 grid of stem-branch pairs ---------- */
const G = { x: 250, y: 266, cw: 66, ch: 50 };
function ganzhiGrid(a, o = {}) {
  if (a <= 0.003) return;
  const lit = o.lit == null ? 60 : o.lit, par = o.parity || 0, nev = o.never || 0;
  for (let b = 0; b < 12; b++) {
    const x = G.x + b * G.cw + G.cw / 2;
    txt(GZ.BRANCHES[b], x, G.y - 14, { size: 26, fam: F.zh, w: 700, align: 'center', c: par > 0.5 && b % 2 ? C.white : C.cyan, a });
    txt(String(b), x, G.y - 48, { size: 15, fam: F.mono, align: 'center', c: C.dim, a });
  }
  for (let s = 0; s < 10; s++) {
    const y = G.y + s * G.ch + G.ch / 2;
    txt(GZ.STEMS[s], G.x - 20, y + 9, { size: 26, fam: F.zh, w: 700, align: 'right', c: par > 0.5 && s % 2 ? C.white : C.cyan, a });
    txt(String(s), G.x - 60, y + 6, { size: 15, fam: F.mono, align: 'right', c: C.dim, a });
  }
  for (let s = 0; s < 10; s++) for (let b = 0; b < 12; b++) {
    const x = G.x + b * G.cw, y = G.y + s * G.ch, t = GZ.index[s][b];
    const on = t >= 0 && t < lit, cur = t >= 0 && t === o.cur;
    box(x + 2, y + 2, G.cw - 4, G.ch - 4, C.dim, a * 0.35, 1);
    if (cur) fillBox(x + 3, y + 3, G.cw - 6, G.ch - 6, rgba(C.now, 0.28), a);
    else if (on) fillBox(x + 3, y + 3, G.cw - 6, G.ch - 6, rgba(s % 2 && par > 0 ? C.white : C.cyan, 0.08 + 0.06 * par), a);
    if (on || cur) {
      const col = cur ? C.now : (par > 0 && s % 2 ? mix(C.cyan, C.white, par) : C.cyan);
      txt(GZ.STEMS[s] + GZ.BRANCHES[b], x + G.cw / 2, y + 28, { size: 20, fam: F.zh, w: 700, align: 'center', c: col, a });
      txt(String(t), x + G.cw / 2, y + 44, { size: 11, fam: F.mono, align: 'center', c: C.dim, a });
    } else if (t < 0 && nev > 0) {
      const k = 9;
      line(x + G.cw / 2 - k, y + G.ch / 2 - k, x + G.cw / 2 + k, y + G.ch / 2 + k, C.mag, a * nev * 0.8, 2);
      line(x + G.cw / 2 + k, y + G.ch / 2 - k, x + G.cw / 2 - k, y + G.ch / 2 + k, C.mag, a * nev * 0.8, 2);
    }
  }
}

SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  /* opening title, decoding in during the lead */
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.1) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.3);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 3), W / 2, 600, { size: 52, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const ga = at(S, 0, 0.8, 0.3) * fadeOut(S);
  if (ga <= 0) return;
  const ps = phraseAt(S, 1, 'names only sixty'), pe = lineAt(S, 1).e + 0.2;
  const p = clamp((u - ps) / Math.max(1, pe - ps));
  const lit = u < ps ? 0 : Math.min(60, Math.floor(p * 60) + 1);
  ganzhiGrid(ga, { lit, cur: lit > 0 && lit < 60 ? lit - 1 : -1 });
  const x = 1150;
  panel(x - 30, 250, 680, 520, ga, C.cyan, 'STEMS × BRANCHES · 干支');
  txt('10 × 12 = 120', x, 350, { size: 64, fam: F.orb, w: 900, c: C.white, a: ga * Q(S, 0, 'a hundred and twenty', 0.6), ab: 2 });
  txt('possible pairs · 理论配对', x, 396, { size: 24, fam: F.zh, w: 700, c: C.dim, a: ga * Q(S, 0, 'a hundred and twenty', 0.6) });
  const qa = ga * at(S, 1, 0.6);
  if (qa > 0) {
    const t = Math.max(0, lit - 1);
    txt(`day ${String(t).padStart(2, '0')}`, x, 500, { size: 30, fam: F.mono, w: 700, c: C.cyan, a: qa });
    txt(GZ.name(t), x + 170, 506, { size: 60, fam: F.zh, w: 900, c: lit < 60 ? C.now : C.white, a: qa });
    txt(`${lit} / 120`, x, 610, { size: 64, fam: F.orb, w: 900, c: C.white, a: qa, ab: 2 });
    txt('甲子 → … → 癸亥 · then back to 甲子', x, 662, { size: 24, fam: F.zh, w: 700, c: C.dim, a: qa * Q(S, 1, 'to guihai', 0.6) });
  }
};

SCENES.parity = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed']]);
  const par = at(S, 1, 0.8, 0.4), nev = Q(S, 2, 'half of the grid', 0.8);
  /* line 0: the day cursor runs the first twelve days, wrapping from 癸 back to 甲 */
  const L0 = lineAt(S, 0), cp = clamp((u - L0.s - 0.3) / Math.max(1, L0.e - L0.s));
  const cur = u < lineAt(S, 1).s ? Math.min(11, Math.floor(cp * 12)) : -1;
  ganzhiGrid(out, { lit: 60, cur, parity: par, never: nev });
  if (cur >= 0) {
    const a0 = cur % 10, b0 = cur % 12, a1 = (cur + 1) % 10, b1 = (cur + 1) % 12;
    const x0 = G.x + b0 * G.cw + G.cw / 2, y0 = G.y + a0 * G.ch + G.ch / 2, x1 = G.x + b1 * G.cw + G.cw / 2, y1 = G.y + a1 * G.ch + G.ch / 2;
    if (a1 > a0 && b1 > b0) arrow(x0 + 14, y0 + 10, x1 - 14, y1 - 10, C.now, out * at(S, 0, 0.5), 2.5);
  }
  const x = 1150, pa = out * clamp(u / 0.5);
  panel(x - 30, 250, 680, 560, pa, C.cyan, 'ONE DAY · 一日一步');
  txt('(a, b) ↦ (a + 1, b + 1)', x, 330, { size: 36, fam: F.math, w: 700, c: C.white, a: pa });
  txt('a mod 10 · b mod 12', x, 374, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: pa * Q(S, 0, 'the stem modulo ten', 0.6) });
  const q1 = out * at(S, 1, 0.6);
  txt('gcd(10, 12) = 2', x, 450, { size: 34, fam: F.math, w: 700, c: C.white, a: q1 });
  txt('a ≡ t ≡ b  (mod 2)', x, 500, { size: 34, fam: F.math, w: 700, c: C.now, a: out * Q(S, 1, 'share their parity', 0.6) });
  /* line 2: the four 30-pair blocks */
  const q2 = out * at(S, 2, 0.6);
  if (q2 > 0) {
    const tx = x, ty = 560, cw = 190, rh = 58;
    txt('阳支 even', tx + 150 + cw / 2, ty, { size: 20, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: q2 });
    txt('阴支 odd', tx + 150 + cw * 1.5, ty, { size: 20, fam: F.zh, w: 700, align: 'center', c: C.white, a: q2 });
    [['阳干 even', [30, 30], [true, false]], ['阴干 odd', [30, 30], [false, true]]].forEach(([lab, n, ok], r) => {
      const y = ty + 46 + r * rh;
      txt(lab, tx, y, { size: 20, fam: F.zh, w: 700, c: r ? C.white : C.cyan, a: q2 });
      ok.forEach((v, c) => {
        box(tx + 150 + c * cw + 8, y - 34, cw - 16, rh - 10, v ? C.cyan : C.mag, q2 * 0.8, 1.2);
        txt(`${n[c]} ${v ? '✓ reached' : '✗ never'}`, tx + 150 + c * cw + cw / 2, y, { size: 20, fam: F.mono, w: 700, align: 'center', c: v ? C.cyan : C.mag, a: q2 });
      });
    });
    txt('60 reached · 60 never', x, ty + 46 + 2 * rh + 30, { size: 30, fam: F.orb, w: 700, c: C.white, a: out * Q(S, 2, 'half of the grid', 0.6, 0.6) });
  }
};

/* ---------- the twelve branches on a ring: one arc per ten-day week ---------- */
const RING = { x: 500, y: 532, r: 226 };
const bAng = b => -Math.PI / 2 + b * TAU / 12;
function branchRing(S, a, weeks) {
  if (a <= 0.003) return;
  ring(RING.x, RING.y, RING.r, C.dim, a * 0.5, 1.5);
  for (let b = 0; b < 12; b++) {
    const th = bAng(b), x = RING.x + RING.r * Math.cos(th), y = RING.y + RING.r * Math.sin(th);
    dot(x, y, 7, 'c', a);
    const lx = RING.x + (RING.r + 46) * Math.cos(th), ly = RING.y + (RING.r + 46) * Math.sin(th);
    txt(GZ.BRANCHES[b], lx, ly + 10, { size: 30, fam: F.zh, w: 700, align: 'center', c: C.white, a });
    txt(String(b), RING.x + (RING.r + 84) * Math.cos(th), RING.y + (RING.r + 84) * Math.sin(th) + 6, { size: 16, fam: F.mono, align: 'center', c: C.dim, a });
  }
  /* weeks: [[u, progress 0..1, current?], …]; week u covers the ten branches head, head + 1, …, head + 9 */
  const step = TAU / 12;
  for (const [w, p, now] of weeks) {
    if (p <= 0) continue;
    const head = GZ.heads[w], rr = RING.r - 26 - w * 16, th0 = bAng(head);
    const col = now ? C.now : C.cyan;
    ctx.save(); ctx.globalAlpha = a * (now ? 1 : 0.55); ctx.strokeStyle = col; ctx.lineWidth = now ? 5 : 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(RING.x, RING.y, rr, th0, th0 + 9 * step * clamp(p)); ctx.stroke(); ctx.restore();
    dot(RING.x + rr * Math.cos(th0), RING.y + rr * Math.sin(th0), now ? 9 : 6, now ? 'o' : 'c', a);
    if (now && p >= 1) {
      /* the two skipped branches of this week */
      for (const v of GZ.voids[w]) {
        const th = bAng(v);
        ring(RING.x + RING.r * Math.cos(th), RING.y + RING.r * Math.sin(th), 17, C.mag, a, 3);
      }
    }
  }
}
SCENES.period = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean'], [3, null, 'argued']]);
  const ra = clamp(u / 0.5) * out;
  /* line 0: week 0; line 1: weeks 1 … 5, one per beat; afterwards all six stay */
  const L0 = lineAt(S, 0), L1 = lineAt(S, 1);
  const p0 = clamp((u - L0.s - 0.4) / Math.max(1, (L0.e - L0.s) * 0.6));
  const b0 = phraseAt(S, 1, 'six weeks'), b1 = L1.e - 0.2, beat = (b1 - b0) / 5;
  const weeks = [[0, p0, u < b0]];
  for (let w = 1; w < 6; w++) { const ts = b0 + (w - 1) * beat; weeks.push([w, clamp((u - ts) / (beat * 0.8)), u >= ts && u < ts + beat]); }
  branchRing(S, ra, weeks);
  /* the ring centre: the current week's head and its two skipped branches */
  let cw = 0; weeks.forEach(([w, p]) => { if (p > 0) cw = w; });
  const head = GZ.heads[cw], ca = ra * clamp(p0 * 3) * (1 - at(S, 2, 0.5));
  txt(`甲${GZ.BRANCHES[head]}旬`, RING.x, RING.y - 6, { size: 40, fam: F.zh, w: 900, align: 'center', c: C.now, a: ca });
  txt(`skips ${GZ.BRANCHES[GZ.voids[cw][0]]}${GZ.BRANCHES[GZ.voids[cw][1]]}`, RING.x, RING.y + 38, { size: 24, fam: F.zh, w: 700, align: 'center', c: C.mag, a: ca * clamp((p0 - 0.95) * 20) });
  txt('60', RING.x, RING.y + 24, { size: 76, fam: F.orb, w: 900, align: 'center', c: C.white, a: ra * at(S, 2, 0.6), ab: 3 });
  /* formulas */
  const x = 990, pa = ra;
  panel(x - 30, 236, 840, 440, pa, C.cyan, 'SKEW PRODUCT · 斜积周期');
  txt('stem   a + 10 ≡ a       (mod 10)', x, 316, { size: 28, fam: F.mono, w: 700, c: C.white, a: pa * at(S, 0, 0.6, 0.3) });
  txt('branch b + 10 ≡ b − 2   (mod 12)', x, 362, { size: 28, fam: F.mono, w: 700, c: C.now, a: pa * Q(S, 0, 'minus two', 0.6) });
  txt('heads  子 → 戌 → 申 → 午 → 辰 → 寅 → 子', x, 426, { size: 28, fam: F.zh, w: 700, c: C.white, a: pa * at(S, 1, 0.6) });
  txt('order of −2 in ℤ/12 = 12 / gcd(12, 10) = 6', x, 476, { size: 28, fam: F.math, w: 700, c: C.cyan, a: pa * Q(S, 1, 'because', 0.6) });
  txt('period = 10 · 12 / gcd(12, 10) = 60', x, 556, { size: 40, fam: F.math, w: 700, c: C.white, a: pa * at(S, 2, 0.6), ab: 2 });
  leanChip(x, 626, 'D5/S1/Dynamics/PeriodicOrbits/SkewZModOrder.skew_minimalPeriod_zmod', pa * Q(S, 2, 'Lean checks', 0.6), 800);
  txt('minimalPeriod (skewStep f c) (x, a) = p · (q / gcd(q, S))', x, 660, { size: 18, fam: F.mono, c: C.lean, a: pa * Q(S, 2, 'Lean checks', 0.6, 0.3) });
  /* line 3: the void branches, an interpretation */
  const va = pa * at(S, 3, 0.6);
  if (va > 0) {
    panel(x - 30, 700, 840, 136, va, C.argued, '旬空 SKIPPED BRANCHES (COMPUTED) · OMEN READING = MODEL');
    GZ.heads.forEach((h, w) => {
      const cx = x + (w % 3) * 270, cy = 770 + Math.floor(w / 3) * 44;
      txt(`甲${GZ.BRANCHES[h]}旬 空 ${GZ.BRANCHES[GZ.voids[w][0]]}${GZ.BRANCHES[GZ.voids[w][1]]}`, cx, cy, { size: 24, fam: F.zh, w: 700, c: C.white, a: va });
    });
  }
};

/* ---------- residue dials ---------- */
function dial(cx, cy, m, r, a, o = {}) {
  if (a <= 0.003) return;
  const R = 104, erased = o.erased || 0;
  ring(cx, cy, R, o.col || C.cyan, a * 0.5 * (1 - erased * 0.7), 1.5);
  for (let k = 0; k < m; k++) {
    const th = -Math.PI / 2 + k * TAU / m, x = cx + R * Math.cos(th), y = cy + R * Math.sin(th);
    if (k === r) dot(x, y, 13, 'o', a * (1 - erased));
    else dot(x, y, 6, 'c', a * 0.7 * (1 - erased * 0.7));
    txt(String(k), cx + (R + 28) * Math.cos(th), cy + (R + 28) * Math.sin(th) + 7, { size: 18, fam: F.mono, align: 'center', c: C.dim, a: a * (1 - erased * 0.6) });
  }
  txt(String(r), cx, cy + 22, { size: 64, fam: F.orb, w: 900, align: 'center', c: erased > 0.5 ? C.dim : C.now, a: a * (1 - erased * 0.8) });
  txt(`mod ${m}`, cx, cy - R - 46, { size: 26, fam: F.mono, w: 700, align: 'center', c: o.col || C.cyan, a });
  if (erased > 0) {
    line(cx - R - 10, cy - R - 10, cx + R + 10, cy + R + 10, C.mag, a * erased, 4);
    line(cx + R + 10, cy - R - 10, cx - R - 10, cy + R + 10, C.mag, a * erased, 4);
  }
}
SCENES.crt = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [1, 'Chinese remainder theorem', 'lean'], [2, null, 'computed']]);
  const da = clamp(u / 0.5) * out;
  const L2 = lineAt(S, 2);
  /* t runs through the cycle while lines 0 and 1 are spoken, then lands on 59 */
  const run = clamp((u - 0.4) / Math.max(1, L2.s - 0.6));
  const t = u >= L2.s - 0.2 ? 59 : Math.min(59, Math.floor(run * 60));
  const xs = [300, 600, 900], y = 450;
  [3, 4, 5].forEach((m, i) => dial(xs[i], y, m, t % m, da));
  txt(`day ${String(t).padStart(2, '0')}`, 300, 700, { size: 32, fam: F.mono, w: 700, c: C.cyan, a: da });
  txt(GZ.name(t), 470, 708, { size: 64, fam: F.zh, w: 900, c: t === 59 ? C.now : C.white, a: da });
  txt(`(${t % 3}, ${t % 4}, ${t % 5})`, 680, 704, { size: 46, fam: F.math, w: 700, c: C.white, a: da });
  txt('60 distinct triples for 60 days · checked here', 300, 760, { size: 20, fam: F.mono, c: C.dim, a: da * at(S, 1, 0.6) });
  const x = 1130, pa = da;
  panel(x - 30, 236, 700, 560, pa, C.cyan, 'CHINESE REMAINDERS · 中国剩余');
  txt('60 = 3 × 4 × 5', x, 316, { size: 44, fam: F.math, w: 700, c: C.white, a: pa * Q(S, 0, 'three times four', 0.6) });
  txt('gcd = 1 for every pair', x, 362, { size: 24, fam: F.mono, w: 700, c: C.cyan, a: pa * Q(S, 0, 'pairwise coprime', 0.6) });
  txt('ℤ/mn ≅ ℤ/m × ℤ/n   (m, n coprime)', x, 430, { size: 28, fam: F.math, w: 700, c: C.lean, a: pa * at(S, 1, 0.6) });
  txt('applied twice: 60 = 3 · 20, 20 = 4 · 5', x, 468, { size: 20, fam: F.mono, c: C.dim, a: pa * at(S, 1, 0.6, 0.6) });
  const q3 = pa * at(S, 3, 0.6);
  txt('t ≡ 40 r₃ + 45 r₄ + 36 r₅  (mod 60)', x, 548, { size: 30, fam: F.math, w: 700, c: C.white, a: pa * at(S, 2, 0.6, 0.8) });
  txt('40·2 + 45·3 + 36·4 = 359', x, 612, { size: 34, fam: F.math, w: 700, c: C.white, a: q3 });
  txt('359 = 5 · 60 + 59', x, 664, { size: 34, fam: F.math, w: 700, c: C.now, a: pa * Q(S, 3, 'fifty-nine again', 0.6), ab: 2 });
  txt('40 ↦ (1, 0, 0) · 45 ↦ (0, 1, 0) · 36 ↦ (0, 0, 1)', x, 720, { size: 20, fam: F.mono, c: C.dim, a: q3 });
  leanChip(300, 828, 'D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective', out * Q(S, 1, 'Chinese remainder theorem', 0.6), 1400);
};

/* ---------- erasure ---------- */
SCENES.erase = S => {
  const u = S.u, out = fadeOut(S);
  badgeQ(S, [[0, null, 'computed'], [3, 'Lean proves', 'lean']]);
  const da = clamp(u / 0.5) * out;
  const er = Q(S, 1, 'Without the residue mod three', 0.6);
  const xs = [300, 560, 820], y = 400;
  /* the day hops 0 → 20 → 40 while line 1 names them; the readout (mod 4, mod 5) never changes */
  const hop = phraseAt(S, 1, 'days zero'), hs = [0, 20, 40];
  const k = u < hop ? 0 : Math.min(2, Math.floor((u - hop) / 0.9));
  const t = hs[k];
  [3, 4, 5].forEach((m, i) => dial(xs[i], y, m, t % m, da, { erased: i === 0 ? er : 0 }));
  /* the table of the three colliding days */
  const ta = da * Q(S, 1, 'days zero', 0.6);
  if (ta > 0) {
    const tx = 200, ty = 630;
    txt('day', tx, ty, { size: 20, fam: F.mono, w: 700, c: C.dim, a: ta });
    ['mod 3', 'mod 4', 'mod 5'].forEach((h, i) => txt(h, tx + 220 + i * 140, ty, { size: 20, fam: F.mono, w: 700, align: 'center', c: i === 0 ? C.mag : C.cyan, a: ta }));
    hs.forEach((d, r) => {
      const yy = ty + 46 + r * 44, ra = ta * clamp((u - hop - r * 0.9) / 0.4);
      txt(`${String(d).padStart(2, ' ')} ${GZ.name(d)}`, tx, yy, { size: 28, fam: F.zh, w: 700, c: d === t ? C.now : C.white, a: ra });
      [d % 3, d % 4, d % 5].forEach((v, i) => txt(String(v), tx + 220 + i * 140, yy, { size: 30, fam: F.mono, w: 700, align: 'center', c: i === 0 ? C.dim : C.white, a: ra * (i === 0 ? 0.5 : 1) }));
      line(tx + 170, yy - 10, tx + 270, yy - 10, C.mag, ra * er * 0.9, 2);
    });
  }
  /* capacity */
  const x = 1100, pa = da * at(S, 2, 0.6);
  panel(x - 30, 236, 730, 470, da * at(S, 0, 0.6, 0.6), C.cyan, 'CAPACITY · 容量');
  txt('erase one of (3, 4, 5):', x, 310, { size: 26, fam: F.mono, w: 700, c: C.cyan, a: da * at(S, 0, 0.6, 0.6) });
  [['drop 3', '4 × 5 = 20'], ['drop 4', '3 × 5 = 15'], ['drop 5', '3 × 4 = 12']].forEach(([l, v], i) => {
    const a = i === 0 ? pa : pa * clamp((u - lineAt(S, 2).s - 1.2 - 0.5 * i) / 0.5);
    txt(l, x, 380 + i * 60, { size: 28, fam: F.mono, w: 700, c: i === 0 ? C.now : C.white, a });
    txt(`${v} < 60  ✗`, x + 180, 380 + i * 60, { size: 32, fam: F.math, w: 700, c: C.mag, a });
  });
  txt('every single erasure loses days', x, 600, { size: 24, fam: F.mono, w: 700, c: C.white, a: pa * at(S, 2, 0.6, 2.4) });
  txt('x ↦ (x mod mᵢ)ᵢ injective on Fin K  ⟺  K ≤ ∏ mᵢ', x, 660, { size: 24, fam: F.math, w: 700, c: C.lean, a: da * Q(S, 3, 'the exact rule', 0.6) });
  leanChip(200, 828, 'D5/S3/ConceptDynamics/ResidueCoding/RetainedResidueRecoveryCriterion.retained_residue_recovery_iff_product_capacity', out * Q(S, 3, 'Lean proves', 0.6), 1560);
  txt('mᵢ > 0, pairwise coprime', 1220, 766, { size: 20, fam: F.mono, c: C.dim, a: da * Q(S, 3, 'the exact rule', 0.6, 0.4) });
};

/* ---------- redundancy: a fourth channel ---------- */
SCENES.redundant = S => {
  const u = S.u, out = fadeOut(S, 0.8);
  badgeQ(S, [[0, null, 'computed'], [2, 'Lean checks', 'lean']]);
  const da = clamp(u / 0.5) * out;
  const ms = [3, 4, 5, 7];
  ms.forEach((m, i) => {
    const a = i < 3 ? da : da * at(S, 0, 0.6, 0.4);
    chip(330 + i * 200, 262, 160, 64, `mod ${m}`, i === 3 ? C.now : C.cyan, a, 28);
  });
  /* single erasures */
  const L1 = lineAt(S, 1), b0 = L1.s + 0.3, beat = Math.max(0.6, (L1.e - L1.s - 1.5) / 4);
  ms.forEach((m, i) => {
    const a = da * clamp((u - b0 - i * beat) / 0.4), y = 372 + i * 56, kept = ONE[i];
    txt(`drop ${m}`, 250, y, { size: 28, fam: F.mono, w: 700, c: C.dim, a });
    txt(`${kept.join(' × ')} = ${GZ.prod(kept)}`, 430, y, { size: 32, fam: F.math, w: 700, c: C.white, a });
    txt('≥ 60  ✓', 760, y, { size: 32, fam: F.math, w: 700, c: C.cyan, a });
  });
  const minA = da * clamp((u - b0 - 4 * beat) / 0.5);
  line(250, 590, 900, 590, C.dim, minA, 1.5);
  txt('smallest three: 3 × 4 × 5 = 60 ≥ 60', 250, 634, { size: 28, fam: F.math, w: 700, c: C.now, a: minA });
  stamp('ANY ONE ERASED · RECOVERED', 580, 716, clamp((u - b0 - 4 * beat - 0.3) / 0.5) * out, C.cyan, 30, -0.04);
  /* double erasure */
  const x = 1110, pa = da * at(S, 2, 0.6);
  panel(x - 30, 360, 720, 330, pa, C.mag, 'TWO ERASED · 丢两条');
  txt('drop 5 and 7:', x, 430, { size: 28, fam: F.mono, w: 700, c: C.white, a: pa });
  txt('3 × 4 = 12 < 60  ✗', x, 486, { size: 36, fam: F.math, w: 700, c: C.mag, a: pa * Q(S, 2, 'three times four', 0.6) });
  txt('day 0 甲子 and day 12 丙子', x, 556, { size: 28, fam: F.zh, w: 700, c: C.white, a: pa * Q(S, 2, 'far too small', 0.6) });
  txt('both read (0, 0)', x, 600, { size: 28, fam: F.mono, w: 700, c: C.white, a: pa * Q(S, 2, 'far too small', 0.6, 0.3) });
  txt('all ∣S∣ = n − s keep Fin K  ⟺  K ≤ m₀ ⋯ m₍ₙ₋ₛ₋₁₎', x - 30, 740, { size: 26, fam: F.math, w: 700, c: C.lean, a: out * Q(S, 2, 'Lean checks', 0.6) });
  txt('mᵢ ≥ 2 increasing, pairwise coprime', x - 30, 772, { size: 20, fam: F.mono, c: C.dim, a: out * Q(S, 2, 'Lean checks', 0.6, 0.3) });
  leanChip(200, 828, 'D5/S3/ConceptDynamics/ResidueCoding/ArbitraryCoordinateErasureCriterion.arbitrary_coordinate_erasure_criterion', out * Q(S, 2, 'Lean checks', 0.6), 1560);
};

/* the end card of closingCard, with the long book title and the Lean names sized to stay inside the safe area */
function fitSize(strs, maxW, size, fam, w = 700, min = 14) {
  while (size > min && strs.some(s => tw(s, size, fam, w) > maxW)) size -= 1;
  return size;
}
function endCard(S, from = 0.1) {
  const a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cx = W / 2, cy = 290;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.35 * a, cx, cy: cy - 30, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, cy - 70, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, cy + 14, { size: fitSize([b.title.zh], 1500, 72, F.zh, 900), fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, cy + 74, { size: fitSize([b.title.en], 1500, 40, F.disp, 700), fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92 });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, cy + 146, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, cy + 186, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  const names = DATA.lean.filter(z => z.kind === 'theorem').map(z => z.label || z.name);
  const size = fitSize(names, 1440, 24, F.mono);
  const y = leanList(cx, cy + 266, p3, { align: 'center', size, gap: Math.round(size * 1.9) });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 16, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
SCENES.close = S => {
  badgeQ(S, [[0, null, 'lean']]);
  endCard(S, 0.1);
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 21.0, si = 1;
  background(t, TL.scenes[si], si, 4);
  ctx.save(); ctx.translate(60, 40); ctx.scale(0.82, 0.82);
  ganzhiGrid(1, { lit: 60, parity: 1, never: 1 });
  ctx.restore();
  const cx = 1390;
  txt(DATA.film.title_zh, cx, 340, { size: 104, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), cx, 430, { size: 38, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('10 · 12 / gcd(12, 10) = 60', cx, 540, { size: 46, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  txt('ℤ/60 ≅ ℤ/3 × ℤ/4 × ℤ/5', cx, 610, { size: 46, fam: F.math, w: 700, align: 'center', c: C.cyan, ab: 2 });
  bloom(0.6);
  leanList(W / 2, 760, 1, { align: 'center', size: 20, gap: 40 });
  txt(`${DATA.book.code} · FILM`, cx, 690, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  hud(t, 630, si, TL.scenes[si]);
  post(3);
};
