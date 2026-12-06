/* Film · Two Orbits of Reciprocity · 恕道的两条轨道 (book omega-philosophy, chapter 6).
   Scenes for theme/film/engine.js. Everything on screen is computed here, exactly:
     the two-role witness of UniversalValueRoleInvariance.named_privilege_is_not_universal (roles self = false,
     other = true; the norm "only self may act"; relabel by the swap of the two names);
     three roles I = {1, 2, 3}: the nine (actor, recipient) pairs under the diagonal action of Perm(I), their two orbits,
     the closure of the three swaps (all 6 permutations; the swap graph is K3,3 between even and odd permutations),
     all 2^9 = 512 yes/no rules on the nine pairs, of which exactly 4 are swap-invariant, Perm-invariant and
     orbit-factored, and the first failure of the rule "only role 1 may act";
     the binary contexts of InterpretationFixedPoint (same text and rule; reader admission, background and goal
     false vs true; fixed meanings (F, F, F) vs (T, T, T)).
   Lean (film.json "lean"): role_swap_full_invariance_orbit_factorization, named_privilege_is_not_universal,
   context_parameters_can_select_distinct_fixed_points, objective_claim_requires_invariant_common_factor.
   Confucius, Mozi, Kant and the shared-factor reading are the book's MODEL readings and carry the ARGUED badge. */
'use strict';

const ORB = (() => {
  const R = [0, 1, 2];
  const perms = [];
  (function gen(pre, rest) { if (!rest.length) { perms.push(pre); return; } rest.forEach((x, k) => gen(pre.concat(x), rest.filter((_, m) => m !== k))); })([], R);
  const key = p => p.map(x => x + 1).join('');
  const swap = (a, b) => R.map(i => (i === a ? b : i === b ? a : i));
  const SW = [[0, 1], [0, 2], [1, 2]].map(([a, b]) => ({ a, b, p: swap(a, b), name: `swap(${a + 1},${b + 1})` }));
  const comp = (p, q) => R.map(i => p[q[i]]);                      // p ∘ q
  const parity = p => { let s = 0; for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (p[i] > p[j]) s++; return s % 2; };
  /* breadth-first closure of the identity under the three swaps */
  const depth = new Map([[key(R), 0]]);
  let frontier = [R];
  while (frontier.length) {
    const next = [];
    frontier.forEach(p => SW.forEach(s => { const q = comp(s.p, p); if (!depth.has(key(q))) { depth.set(key(q), depth.get(key(p)) + 1); next.push(q); } }));
    frontier = next;
  }
  const even = perms.filter(p => parity(p) === 0), odd = perms.filter(p => parity(p) === 1);
  const edges = [];
  even.forEach(p => SW.forEach((s, k) => edges.push({ from: key(p), to: key(comp(s.p, p)), k })));
  /* the nine role pairs and their orbits under σ · (i, j) = (σ i, σ j) */
  const pairs = [];
  for (const i of R) for (const j of R) pairs.push([i, j]);
  const pk = ([i, j]) => `(${i + 1},${j + 1})`;
  const act = (p, [i, j]) => [p[i], p[j]];
  const orbits = [];
  pairs.forEach(pr => {
    if (orbits.some(o => o.includes(pk(pr)))) return;
    orbits.push([...new Set(perms.map(p => pk(act(p, pr))))].sort());
  });
  const orbitIx = pr => orbits.findIndex(o => o.includes(pk(pr)));
  /* all 512 yes/no rules on the nine pairs: bit 3i + j says whether (i, j) is admitted */
  const adm = (r, i, j) => (r >> (3 * i + j)) & 1;
  const invariant = (r, ps) => ps.every(p => pairs.every(([i, j]) => adm(r, p[i], p[j]) === adm(r, i, j)));
  const factored = r => orbits.every(o => new Set(o.map(s => adm(r, +s[1] - 1, +s[3] - 1))).size === 1);
  const swapInv = [], permInv = [], orbitF = [];
  for (let r = 0; r < 512; r++) {
    if (invariant(r, SW.map(s => s.p))) swapInv.push(r);
    if (invariant(r, perms)) permInv.push(r);
    if (factored(r)) orbitF.push(r);
  }
  const ego = pairs.reduce((r, [i, j]) => r | ((i === 0 ? 1 : 0) << (3 * i + j)), 0);
  let egoFail = null;
  for (const s of SW) { for (const [i, j] of pairs) if (adm(ego, s.p[i], s.p[j]) !== adm(ego, i, j)) { egoFail = { s, from: [i, j], to: [s.p[i], s.p[j]] }; break; } if (egoFail) break; }
  /* two roles: self = false (0), other = true (1); norm "only self may act"; relabel by the swap */
  const norm = (a, r) => a === 0, sw2 = x => 1 - x;
  const relabeled = (a, r) => norm(sw2(a), sw2(r));
  const privilege = n => [0, 1].every(r => n(0, r));
  /* the binary interpretation contexts */
  const CTX = [{ text: '()', rule: '()', admission: false, background: false, goal: false },
               { text: '()', rule: '()', admission: true, background: true, goal: true }];
  const fixed = c => [c.admission, c.background, c.goal];
  return { R, perms, key, SW, comp, parity, depth, even, odd, edges, pairs, pk, act, orbits, orbitIx, adm, swapInv, permInv, orbitF, ego, egoFail, norm, relabeled, privilege, CTX, fixed };
})();
const TF = b => (b ? 'T' : 'F');

FILM.init.push(() => {
  const E = window.FILM_ERRORS, O = ORB;
  if (O.perms.length !== 6 || O.depth.size !== 6 || Math.max(...O.depth.values()) !== 2) E.push('swap closure should reach 6 permutations in 2 steps');
  if (O.orbits.length !== 2 || O.orbits.map(o => o.length).sort().join() !== '3,6') E.push('orbit sizes should be 3 and 6');
  if (O.swapInv.length !== 4 || O.swapInv.join() !== O.permInv.join() || O.permInv.join() !== O.orbitF.join()) E.push(`invariant rule counts changed: ${O.swapInv.length} ${O.permInv.length} ${O.orbitF.length}`);
  if (!O.egoFail || O.egoFail.s.name !== 'swap(1,2)') E.push('the ego rule should fail at the first swap');
  if (!O.privilege(O.norm) || O.privilege(O.relabeled)) E.push('named privilege should hold before and fail after the swap');
  if (O.edges.length !== 9 || new Set(O.edges.map(e => e.to)).size !== 3) E.push('swap graph should be K3,3');
  const [m0, m1] = O.CTX.map(O.fixed);
  if (O.CTX[0].text !== O.CTX[1].text || O.CTX[0].rule !== O.CTX[1].rule || m0.join() === m1.join()) E.push('context witness changed');
});
Object.assign(FILM.speed, { open: 0.02, privilege: 0.014, pairs: 0.012, swaps: 0.012, count: 0.012, context: 0.016, close: 0.02 });

/* ---------- helpers ---------- */
function badgeFrom(S, seq) {
  let cur = null, st = 0;
  seq.forEach(e => { const s0 = phraseAt(S, e[0], e[1]); if (S.u >= s0) { cur = e; st = s0; } });
  if (cur) badge(clamp((S.u - st) / 0.5) * clamp((S.d - S.u) / 0.5), cur[2]);
}
/* one Lean citation by its whole GID: LEAN ✓ chip, the last name component, and the namespace below in small type */
function leanChip(x, y, gid, a, o = {}) {
  if (a <= 0) return;
  const r = leanCite(gid);
  if (!r || r.kind !== 'theorem') { window.FILM_ERRORS.push(`film.json does not cite the theorem ${gid}`); return; }
  const size = o.size || 26, lbl = r.label || r.name, cut = lbl.lastIndexOf('.');
  const mod = lbl.slice(0, cut + 1), nm = lbl.slice(cut + 1);
  const head = STR.en.lean || 'LEAN ✓', wh = tw(head, 17, F.mono, 700, 1) + 20, wn = tw(nm, size, F.mono, 700);
  const x0 = o.align === 'center' ? x - (wh + 14 + wn) / 2 : x;
  fillBox(x0, y - 23, wh, 31, C.lean, a);
  txt(head, x0 + 10, y - 2, { size: 17, fam: F.mono, w: 700, c: C.bg, a, ls: 1 });
  txt(nm, x0 + wh + 14, y, { size, fam: F.mono, w: 700, c: C.lean, a });
  txt(mod, x0 + wh + 14, y + 25, { size: 15, fam: F.mono, c: C.lean, a: a * 0.6 });
}
/* closingCard (engine) with the chapter line and two-line citation chips so long Lean names stay in frame */
function endCard(S, o = {}) {
  const from = o.from || 0, a = clamp((S.u - from) / 1.0) * clamp((S.d - S.u) / 1.2);
  if (a <= 0) return;
  const b = DATA.book, f = DATA.film, cy = o.y || 270, cx = W / 2;
  drawHyper(CUBE4, [[0, 3, S.t * 0.21], [1, 2, S.t * 0.13], [2, 3, S.t * 0.17]], { scale: 1.2, a: 0.3 * a, cx, cy: cy - 30, camZ: 7, lw: 1.4, dots: false });
  txt(b.code, cx, cy - 70, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a, ls: 10 });
  txt(b.title.zh, cx, cy + 10, { size: 70, fam: F.zh, w: 900, align: 'center', c: C.white, a, ab: 3 });
  txt(b.title.en, cx, cy + 74, { size: 36, fam: F.disp, w: 700, align: 'center', c: C.white, a: a * 0.92, ls: 2 });
  const p2 = clamp((S.u - from - 0.8) / 0.8) * a;
  if (o.chapter) {
    txt(o.chapter[0], cx, cy + 126, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.cyan, a: p2 });
    txt(o.chapter[1], cx, cy + 158, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: p2 * 0.8, ls: 2 });
  }
  const dy = o.chapter ? 70 : 0;
  txt(`${(STR.en.film || 'FILM').toUpperCase()} · ${f.title.toUpperCase()}`, cx, cy + 140 + dy, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.mag, a: p2, ls: 3 });
  txt(f.title_zh, cx, cy + 178 + dy, { size: 26, fam: F.zh, w: 700, align: 'center', c: C.white, a: p2 * 0.85 });
  const p3 = clamp((S.u - from - 1.6) / 0.8) * a;
  let y = cy + 250 + dy;
  (DATA.lean || []).filter(r => r.kind === 'theorem').forEach(r => { leanChip(cx, y, r.gid, p3, { align: 'center', size: 24 }); y += 62; });
  const pin = DATA.pin || {};
  if (pin.commit) txt(`github.com/${pin.repo} @ ${pin.commit.slice(0, 12)}`, cx, y + 6, { size: 20, fam: F.mono, align: 'center', c: C.dim, a: p3, ls: 1 });
}
function node(x, y, label, a, col = C.white, r = 38, size = r) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, r, col, a, 2.5);
  txt(String(label), x, y + size * 0.34, { size, fam: F.mono, w: 700, align: 'center', c: col, a });
}
/* a yes/no cell: ✓ in cyan, ✗ dim; hot cells in amber */
function yn(x, y, v, a, hot = false, w = 120, h = 76) {
  if (a <= 0.003) return;
  const col = hot ? C.now : v ? C.cyan : C.dim;
  box(x - w / 2, y - h / 2, w, h, col, a * (hot ? 1 : 0.8), hot ? 2.5 : 1.4, rgba(col, v || hot ? 0.14 : 0.04));
  txt(v ? '✓' : '✗', x, y + 14, { size: 38, fam: F.math, w: 700, align: 'center', c: col, a });
}
/* a 3×3 rule grid (actor rows, recipient columns); fn(i, j) is 0 or 1 */
function mini(x, y, s, fn, a, hot = []) {
  if (a <= 0.003) return;
  for (const i of [0, 1, 2]) for (const j of [0, 1, 2]) {
    const v = fn(i, j), h = hot.some(([p, q]) => p === i && q === j), col = h ? C.now : v ? C.cyan : C.dim;
    fillBox(x + j * (s + 4), y + i * (s + 4), s, s, col, a * (h ? 0.85 : v ? 0.6 : 0.18));
    if (h) box(x + j * (s + 4) - 3, y + i * (s + 4) - 3, s + 6, s + 6, C.now, a, 2);
  }
}
const SWC = [C.cyan, C.mag, C.blue];

/* ---------- 1 · reciprocity ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.2) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 110, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 5), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  badgeFrom(S, [[0, null, 'argued']]);
  const out = clamp((S.d - u) / 0.5), a = at(S, 0, 0.8, 0.3) * out;
  panel(200, 220, 700, 260, a, C.argued, 'ANALECTS 15.24 · 论语·卫灵公');
  txt('己所不欲，勿施于人', 550, 350, { size: 54, fam: F.zh, w: 900, align: 'center', c: C.white, a });
  txt('What you do not want for yourself, do not do to others.', 550, 420, { size: 22, fam: F.disp, w: 600, align: 'center', c: C.argued, a });
  const b = Q(S, 1, 'Mozi', 0.6) * out;
  panel(1020, 220, 700, 260, b, C.argued, 'MOZI · 墨子·兼爱中');
  txt('视人之身，若视其身', 1370, 350, { size: 54, fam: F.zh, w: 900, align: 'center', c: C.white, a: b });
  txt('Regard other people’s persons as you regard your own.', 1370, 420, { size: 22, fam: F.disp, w: 600, align: 'center', c: C.argued, a: b });
  /* two tests */
  const c = at(S, 2, 0.6) * out, cy = 640;
  node(440, cy, 1, c, C.cyan, 32); node(660, cy, 2, c, C.cyan, 32);
  arrow(480, cy - 18, 620, cy - 18, C.cyan, c, 2); arrow(620, cy + 18, 480, cy + 18, C.cyan, c, 2);
  txt('swap two roles', 550, cy + 80, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: c });
  const tri = [[1370, cy - 50], [1290, cy + 40], [1450, cy + 40]];
  tri.forEach(([x, y], k) => { node(x, y, k + 1, c, C.mag, 30); const [x2, y2] = tri[(k + 1) % 3]; arrow(x + (x2 - x) * 0.3, y + (y2 - y) * 0.3, x + (x2 - x) * 0.7, y + (y2 - y) * 0.7, C.mag, c, 2); });
  txt('rename everyone at once', 1370, cy + 120, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.mag, a: c });
  txt('= ?', 960, cy + 14, { size: 54, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 2, 'Are they the same test', 0.5) * out });
};

/* ---------- 2 · a named privilege ---------- */
SCENES.privilege = S => {
  const u = S.u, O = ORB, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const names = ['self 己', 'other 人'];
  const table = (x0, title, n, a, hot) => {
    if (a <= 0) return;
    txt(title, x0 + 200, 222, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.white, a });
    txt('recipient →', x0 + 260, 262, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
    [0, 1].forEach(r => txt(names[r], x0 + 200 + r * 140, 300, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.dim, a }));
    [0, 1].forEach(ac => {
      txt(names[ac], x0 + 70, 372 + ac * 96, { size: 22, fam: F.zh, w: 700, align: 'center', c: C.dim, a });
      [0, 1].forEach(r => yn(x0 + 200 + r * 140, 362 + ac * 96, n(ac, r), a, hot && ac === 0));
    });
    txt('actor ↓', x0 + 70, 300, { size: 17, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  };
  const a0 = at(S, 0, 0.6) * out;
  table(300, 'permitted(actor, recipient)', O.norm, a0, false);
  const pa = Q(S, 0, 'only self act', 0.5) * out;
  txt(`self may act on everyone: ${O.privilege(O.norm) ? 'YES' : 'NO'}`, 500, 600, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: pa });
  const sa = Q(S, 1, 'Swap the two names', 0.6) * out;
  arrow(800, 410, 1000, 410, C.white, sa, 3);
  txt('swap(self, other)', 900, 386, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.white, a: sa });
  table(1100, 'after renaming', O.relabeled, sa, Q(S, 1, 'does not survive', 0.4) > 0);
  txt(`self may act on everyone: ${O.privilege(O.relabeled) ? 'YES' : 'NO'}`, 1300, 600, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'does not survive', 0.5) * out });
  leanChip(W / 2, 740, 'D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.named_privilege_is_not_universal', Q(S, 2, 'Lean proves', 0.6) * out, { align: 'center' });
  stamp('NOT UNIVERSAL', W / 2, 662, Q(S, 2, 'not a universal schema', 0.3), C.now, 30, -0.04);
};

/* ---------- 3 · nine pairs, two orbits ---------- */
SCENES.pairs = S => {
  const u = S.u, O = ORB, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed']]);
  const a = at(S, 0, 0.6) * out, gx = 520, gy = 300, cs = 130;
  const orb = Q(S, 1, 'two orbits', 0.6);
  txt('recipient j →', gx + cs, gy - 92, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('actor i ↓', gx - 130, gy - 92, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  for (const j of O.R) txt(String(j + 1), gx + j * cs, gy - 50, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  O.pairs.forEach(([i, j], k) => {
    const x = gx + j * cs, y = gy + i * cs * 0.78, pa = a * clamp((u - lineAt(S, 0).s - 0.4 - 0.12 * k) / 0.3);
    if (j === 0) txt(String(i + 1), gx - 100, y + 10, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.dim, a: pa });
    const col = orb > 0 ? (O.orbitIx([i, j]) === O.orbitIx([0, 0]) ? C.cyan : C.mag) : C.white;
    box(x - 54, y - 34, 108, 68, col, pa * (0.5 + 0.5 * Math.max(orb, 0)), 1.6, rgba(col, 0.08 + 0.12 * orb));
    txt(O.pk([i, j]), x, y + 10, { size: 26, fam: F.mono, w: 700, align: 'center', c: col, a: pa });
  });
  /* one renaming, both places at once */
  const ra = Q(S, 1, 'renames both places', 0.5) * out * (1 - 0.6 * orb), s = O.SW[0];
  const ex = [[0, 2], [0, 0]].map(pr => `${O.pk(pr)} ↦ ${O.pk(O.act(s.p, pr))}`).join('   ');
  txt(`${s.name}:  ${ex}`, gx + cs, gy + 3 * cs * 0.78 + 20, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.white, a: ra });
  /* the two orbits */
  const pa = orb * out;
  panel(1120, 240, 600, 420, pa, C.cyan, `ORBITS UNDER ALL ${O.perms.length} PERMUTATIONS`);
  O.orbits.slice().sort((p, q) => p.length - q.length).forEach((o, k) => {
    const y = 320 + k * 150, col = k === 0 ? C.cyan : C.mag;
    txt(`${k === 0 ? 'acts on oneself' : 'acts on another'} · size ${o.length}`, 1150, y, { size: 24, fam: F.mono, w: 700, c: col, a: pa * (k === 0 ? 1 : Q(S, 2, 'six where one person', 0.5) > 0 ? 1 : 0.6) });
    [o.slice(0, 3), o.slice(3)].filter(row => row.length).forEach((row, r) => txt(row.join(' '), 1150, y + 44 + r * 38, { size: 24, fam: F.mono, c: C.white, a: pa }));
  });
  txt(`${O.pairs.length} pairs = ${O.orbits.map(o => o.length).sort().join(' + ')}`, 1420, 620, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: Q(S, 2, 'six where one person', 0.5) * out });
};

/* ---------- 4 · swaps generate every renaming ---------- */
SCENES.swaps = S => {
  const u = S.u, O = ORB, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a = at(S, 0, 0.6) * out;
  O.SW.forEach((s, k) => chip(660 + k * 300, 220, 220, 50, s.name, SWC[k], a * clamp((u - lineAt(S, 0).s - 0.8 - 0.7 * k) / 0.4), 24));
  /* the swap graph: even permutations left, odd right; each swap joins them */
  const ga = Q(S, 1, 'Composing swaps', 0.6) * out, lx = 760, rx = 1160, ys = [330, 460, 590];
  const pos = {};
  O.even.forEach((p, k) => { pos[O.key(p)] = [lx, ys[k]]; });
  O.odd.forEach((p, k) => { pos[O.key(p)] = [rx, ys[k]]; });
  O.edges.forEach((e, n) => {
    const [x1, y1] = pos[e.from], [x2, y2] = pos[e.to];
    line(x1 + 40, y1, x2 - 40, y2, SWC[e.k], ga * clamp((u - phraseAt(S, 1, 'Composing swaps') - 0.15 * n) / 0.3) * 0.85, 2.5);
  });
  const reach = Q(S, 1, 'reaches all six permutations', 0.5);
  Object.entries(pos).forEach(([k, [x, y]]) => {
    const d = O.depth.get(k), shown = reach > 0 ? 1 : d === 0 ? 1 : 0.35;
    node(x, y, k, a * shown, d === 0 ? C.now : C.white, 42, 24);
    txt(`depth ${d}`, x + (x < 960 ? -100 : 100), y + 8, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a: ga * reach });
  });
  txt('even', lx, 276, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt('odd', rx, 276, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a });
  txt(`reached ${O.depth.size} = 3!`, 1480, 470, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.now, a: reach * out });
  /* the chain of equivalences */
  const la = at(S, 2, 0.6) * out;
  txt('∀ swaps: V invariant   ⟺   ∀ σ ∈ Perm(I): V invariant   ⟺   V factors through  X → X / Perm(I)', W / 2, 694, { size: 26, fam: F.math, w: 700, align: 'center', c: C.white, a: la });
  leanChip(W / 2, 770, 'D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization', Q(S, 2, 'Lean proves', 0.6, 0.4) * out, { align: 'center' });
};

/* ---------- 5 · four rules out of 512 ---------- */
SCENES.count = S => {
  const u = S.u, O = ORB, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed']]);
  const a = at(S, 0, 0.6) * out, gx = 150, gy = 250, c = 20, g = 2;
  const L0 = lineAt(S, 0), scan = clamp((u - L0.s - 0.4) / Math.max(1, phraseAt(S, 0, 'exactly four') - L0.s - 0.4));
  const four = Q(S, 0, 'exactly four', 0.4);
  txt(`all 2⁹ = 512 rules on the nine pairs`, gx, gy - 24, { size: 20, fam: F.mono, w: 700, c: C.dim, a });
  for (let r = 0; r < 512; r++) {
    const x = gx + (r % 32) * (c + g), y = gy + Math.floor(r / 32) * (c + g), seen = r / 512 < scan;
    const pass = O.swapInv.includes(r);
    if (pass && seen) fillBox(x - 2, y - 2, c + 4, c + 4, C.now, a * (0.5 + 0.5 * four));
    else fillBox(x, y, c, c, seen ? C.dim : C.dim, a * (seen ? 0.35 : 0.1));
  }
  const ca = four * out;
  txt(`swap-invariant ${O.swapInv.length}  ·  Perm-invariant ${O.permInv.length}  ·  orbit-factored ${O.orbitF.length}`, gx, gy + 16 * (c + g) + 40, { size: 22, fam: F.mono, w: 700, c: C.now, a: ca });
  txt('the same four rules in all three tests', gx, gy + 16 * (c + g) + 76, { size: 20, fam: F.mono, c: C.white, a: ca });
  /* the four orbit rules, answered once per orbit */
  const oa = Q(S, 1, 'once per orbit', 0.6) * out;
  panel(930, 220, 800, 250, oa, C.cyan, 'ONE ANSWER PER ORBIT');
  O.swapInv.forEach((r, k) => {
    const x = 970 + k * 190;
    mini(x, 280, 30, (i, j) => O.adm(r, i, j), oa);
    txt(`self ${O.adm(r, 0, 0) ? '✓' : '✗'} · other ${O.adm(r, 0, 1) ? '✓' : '✗'}`, x + 50, 435, { size: 17, fam: F.math, w: 700, align: 'center', c: C.white, a: oa });
  });
  /* the ego rule fails at the first swap */
  const ea = Q(S, 2, 'only role one may act', 0.6) * out, f = O.egoFail;
  panel(930, 500, 800, 260, ea, C.now, 'R(i, j) ⟺ i = 1');
  mini(970, 560, 36, (i, j) => O.adm(O.ego, i, j), ea, Q(S, 2, 'fails at the very first swap', 0.3) > 0 ? [f.from, f.to] : []);
  const fa = Q(S, 2, 'fails at the very first swap', 0.5) * out;
  txt(`${f.s.name} sends ${O.pk(f.from)} to ${O.pk(f.to)}`, 1130, 600, { size: 22, fam: F.mono, w: 700, c: C.white, a: fa });
  txt(`R${O.pk(f.from)} = ${O.adm(O.ego, ...f.from) ? 'yes' : 'no'},  R${O.pk(f.to)} = ${O.adm(O.ego, ...f.to) ? 'yes' : 'no'}`, 1130, 646, { size: 22, fam: F.mono, w: 700, c: C.now, a: fa });
  txt('not invariant', 1130, 692, { size: 22, fam: F.mono, w: 700, c: C.now, a: fa });
};

/* ---------- 6 · contexts and a common factor ---------- */
SCENES.context = S => {
  const u = S.u, O = ORB, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'argued'], [1, 'Lean exhibits', 'lean'], [3, null, 'argued']]);
  txt('one classic · many readings', W / 2, 220, { size: 30, fam: F.disp, w: 600, align: 'center', c: C.argued, a: at(S, 0, 0.6) * (1 - at(S, 1, 0.5)) });
  const gone = 1 - at(S, 3, 0.5, -0.2), ca = at(S, 1, 0.6) * out * gone;
  const ta = at(S, 0, 0.6) * (1 - at(S, 1, 0.5)) * out;
  chip(960, 380, 340, 64, 'one text · one rule', C.white, ta, 24);
  [[-380, C.cyan], [0, C.mag], [380, C.argued]].forEach(([dx, col], k) => {
    arrow(960 + dx * 0.2, 418, 960 + dx * 0.9, 540, col, ta * clamp((u - lineAt(S, 0).s - 0.4 - 0.3 * k) / 0.4), 2);
    chip(960 + dx, 580, 240, 56, `reading ${k + 1}`, col, ta * clamp((u - lineAt(S, 0).s - 0.6 - 0.3 * k) / 0.4), 22);
  });
  const rows = [['text', 'text'], ['interpretation rule', 'rule'], ['reader admission', 'admission'], ['background', 'background'], ['evaluation goal', 'goal']];
  const cards = [[260, 'baseline context'], [1060, 'alternate context']];
  cards.forEach(([x0, title], k) => {
    panel(x0, 250, 600, 360, ca, k ? C.mag : C.cyan, title.toUpperCase());
    rows.forEach(([lbl, f], r) => {
      const v = O.CTX[k][f], y = 320 + r * 46;
      txt(lbl, x0 + 30, y, { size: 22, fam: F.mono, c: C.dim, a: ca });
      txt(typeof v === 'boolean' ? TF(v) : v, x0 + 470, y, { size: 24, fam: F.mono, w: 700, align: 'center', c: typeof v === 'boolean' ? C.now : C.white, a: ca });
    });
    const ma = Q(S, 1, 'fixed meanings differ', 0.5) * out * gone;
    txt(`fixed meaning (${O.fixed(O.CTX[k]).map(TF).join(', ')})`, x0 + 300, 580, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.white, a: ma });
  });
  rows.forEach(([, f], r) => txt(O.CTX[0][f] === O.CTX[1][f] ? '=' : '≠', 960, 326 + r * 46, { size: 30, fam: F.math, w: 700, align: 'center', c: O.CTX[0][f] === O.CTX[1][f] ? C.cyan : C.now, a: ca }));
  txt('≠', 960, 586, { size: 34, fam: F.math, w: 700, align: 'center', c: C.now, a: Q(S, 1, 'fixed meanings differ', 0.5) * out * gone });
  const l1 = Q(S, 1, 'Lean exhibits', 0.6) * (1 - clamp((u - lineAt(S, 2).s + 0.5) / 0.4)) * out;
  leanChip(W / 2, 740, 'D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points', l1, { align: 'center' });
  const l2 = at(S, 2, 0.6) * out * (1 - at(S, 3, 0.6));
  txt('Objective(factor)  ⟹  ∃ c*, ∀ context, ∀ m fixed in context: factor(m) = c*', W / 2, 672, { size: 26, fam: F.math, w: 700, align: 'center', c: C.white, a: l2 });
  leanChip(W / 2, 740, 'D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor', l2, { align: 'center' });
  /* the book's reading: three traditions, one factor */
  const ra = at(S, 3, 0.6) * out, tx = [520, 960, 1400], names = [['恕 · swap two roles', C.cyan], ['兼爱 · rename everyone', C.mag], ['Kant · universal law', C.argued]];
  names.forEach(([s, col], k) => {
    const pa = ra * clamp((u - lineAt(S, 3).s - 0.3 * k) / 0.5);
    chip(tx[k], 330, 380, 64, s, col, pa, 24, F.zh);
    arrow(tx[k] + (960 - tx[k]) * 0.1, 372, 960 + (tx[k] - 960) * 0.25, 520, col, pa * 0.8, 2);
  });
  const fa = Q(S, 3, 'share one factor', 0.6) * out;
  panel(660, 530, 600, 130, fa, C.argued, 'MODEL · SHARED FACTOR');
  txt('V(x) = V̄(orbit of x)', 960, 606, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: fa });
  txt('a rule that sees only orbits', 960, 644, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.argued, a: fa });
};

/* ---------- 7 · ledger ---------- */
SCENES.close = S => {
  badgeFrom(S, [[0, null, 'lean']]);
  endCard(S, { from: 0.1, chapter: ['第六章 · 恕道、墨家兼爱与跨传统普遍价值', 'CHAPTER 6 · CONFUCIAN RECIPROCITY, MOHIST IMPARTIAL CARE, AND UNIVERSAL VALUES'] });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 60.0, O = ORB;
  background(t, TL.scenes[2], 2, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1370, cy: 420, camZ: 7, lw: 1.4, dots: false });
  panel(110, 200, 760, 520, 1, C.cyan, 'NINE ROLE PAIRS · TWO ORBITS');
  O.pairs.forEach(([i, j]) => {
    const x = 260 + j * 210, y = 320 + i * 140, col = O.orbitIx([i, j]) === O.orbitIx([0, 0]) ? C.cyan : C.mag;
    box(x - 80, y - 44, 160, 88, col, 0.9, 1.8, rgba(col, 0.16));
    txt(O.pk([i, j]), x, y + 12, { size: 34, fam: F.mono, w: 700, align: 'center', c: col });
  });
  txt('3 + 6', 490, 690, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.now });
  txt(DATA.film.title_zh, 1370, 360, { size: 100, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1370, 455, { size: 40, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 4 });
  txt('swap every pair  ⟺  rename everyone  ⟺  see only orbits', 1370, 540, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.cyan });
  bloom(0.6);
  (DATA.lean || []).forEach((r, k) => leanChip(1370, 615 + k * 54, r.gid, 1, { align: 'center', size: 19 }));
  txt(`${DATA.book.code} · FILM`, 1370, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, 960, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1500, 2, TL.scenes[2]);
  post(3);
};
