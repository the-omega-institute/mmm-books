/* Film · You Are Not the Fish · 子非鱼 (book omega-philosophy, chapter 4).
   Scenes for theme/film/engine.js. The worked example is the four-state Hao River table of chapter 4
   (ex-phil-ch04-hao-river-dialogue-and-zombie-table), computed here exactly:
     states s0..s3; inner (phenomenal) readout 0, 1, 0, 1 (1 = joy);
     static public readout, a join of two public bits: (F,F), (F,F), (T,T), (T,T);
     the probe F: s0 -> s0, s1 -> s3, s2 -> s0, s3 -> s3;
     the report r(x) = (public x, public (F x)), from which recover(r) = first bit after the probe gives the inner value.
   Lean (film.json "lean"): supervenience_xor_zombie_witness (inner factors through a joint public concept iff no
   zombie witness), bounded_discussion_cannot_remove_joint_blind_spot (messages that factor through the joint interface
   cannot resolve a target it does not resolve), public_causal_activity_excludes_dynamic_equivalence (an action that
   separates public results excludes public dynamic equivalence), truthful_public_report_forces_phenomenal_agreement
   (if inner = recover ∘ public, equal public values force equal inner values). The fish and the Hao River reading
   are the book's MODEL and carry the ARGUED badge. On load, FILM.init recomputes every number on screen. */
'use strict';

const HAO = (() => {
  const N = 4;
  const pub = [[0, 0], [0, 0], [1, 1], [1, 1]];     // static public readout: two outward bits
  const phen = [0, 1, 0, 1];                          // inner readout: 1 = joy
  const probe = [0, 3, 0, 3];                         // F_probe
  const key = b => b.join('');
  const pairs = [];
  for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) pairs.push([i, j]);
  const samePub = (i, j) => key(pub[i]) === key(pub[j]);
  const zombie = pairs.filter(([i, j]) => samePub(i, j) && phen[i] !== phen[j]);
  /* the fibers of the public readout and the inner values they carry */
  const fibers = [];   // [public value key, member states], in order of first appearance
  for (let i = 0; i < N; i++) { const f = fibers.find(e => e[0] === key(pub[i])); if (f) f[1].push(i); else fibers.push([key(pub[i]), [i]]); }
  const factorable = fibers.every(([, f]) => f.every(i => phen[i] === phen[f[0]]));
  /* bounded talk: each message is a function of the joint public readout and of earlier messages */
  const MSG = [
    ['m₁ = b₁', (p, m) => p[0]],
    ['m₂ = ¬m₁ ∨ b₂', (p, m) => (!m[0] || p[1]) ? 1 : 0],
    ['m₃ = m₁ ⊕ m₂', (p, m) => m[0] ^ m[1]],
    ['m₄ = m₂ ∧ b₁', (p, m) => (m[1] && p[0]) ? 1 : 0]
  ];
  const talk = i => { const m = []; MSG.forEach(([, f]) => m.push(f(pub[i], m))); return m; };
  const after = i => pub[probe[i]];
  const active = (i, j) => key(after(i)) !== key(after(j));
  const report = i => [pub[i], after(i)];
  const rkey = i => key(pub[i]) + '|' + key(after(i));
  const recover = r => r[1][0];
  return { N, pub, phen, probe, key, pairs, samePub, zombie, fibers, factorable, MSG, talk, after, active, report, rkey, recover };
})();

FILM.init.push(() => {
  const E = window.FILM_ERRORS, H = HAO;
  if (H.zombie.length !== 2 || H.zombie[0].join() !== '0,1' || H.zombie[1].join() !== '2,3') E.push('zombie pairs changed');
  if (H.factorable) E.push('the inner readout should not factor through the static public readout');
  if (H.factorable !== (H.zombie.length === 0)) E.push('supervenience xor zombie witness fails on screen');
  const t0 = H.talk(0), t1 = H.talk(1);
  if (t0.join() !== t1.join()) E.push('a bounded message separates s0 and s1');
  if (t0.join() !== '0,1,1,0') E.push('message values changed');
  if (!H.active(0, 1)) E.push('the probe should separate s0 and s1');
  const keys = new Set([0, 1, 2, 3].map(H.rkey));
  if (keys.size !== 4) E.push('the four reports should be distinct');
  for (let i = 0; i < H.N; i++) if (H.recover(H.report(i)) !== H.phen[i]) E.push(`recover fails at s${i}`);
  for (const [i, j] of H.pairs) if (H.rkey(i) === H.rkey(j) && H.phen[i] !== H.phen[j]) E.push('truthful report broken');
});
Object.assign(FILM.speed, { open: 0.02, table: 0.012, xor: 0.012, talk: 0.016, probe: 0.02, report: 0.012, close: 0.02 });

/* ---------- helpers ---------- */
const SUBD = '₀₁₂₃₄₅₆₇₈₉';
const sname = i => 's' + SUBD[i];
const TF = b => (b ? 'T' : 'F');
const pubText = p => `(${TF(p[0])}, ${TF(p[1])})`;
/* show the latest started badge of seq = [[line, phrase|null, kind], …]; nothing before the first one starts */
function badgeFrom(S, seq) {
  let cur = null, st = 0;
  seq.forEach(e => { const s0 = phraseAt(S, e[0], e[1]); if (S.u >= s0) { cur = e; st = s0; } });
  if (cur) badge(clamp((S.u - st) / 0.5) * clamp((S.d - S.u) / 0.5), cur[2]);
}
/* one Lean citation by its whole GID: LEAN ✓ chip, the declaration's last name component, and its namespace below
   in small type (the full label is r.label, the Lean name; it is too long for one line at a readable size) */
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
/* the end card of closingCard (engine), with the citations as two-line chips so long Lean names stay in frame */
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
/* two public bits as lamps */
function lamps(x, y, p, a, col = C.cyan, s = 30) {
  if (a <= 0.003) return;
  p.forEach((b, k) => {
    const bx = x + k * (s + 12);
    if (b) fillBox(bx, y - s / 2, s, s, col, a * 0.9);
    box(bx, y - s / 2, s, s, b ? col : C.dim, a * (b ? 1 : 0.7), 1.5);
  });
}
function joyMark(x, y, v, a, size = 34) {
  if (a <= 0.003) return;
  txt(String(v), x, y + size * 0.35, { size, fam: F.mono, w: 700, align: 'center', c: v ? C.mag : C.dim, a });
  txt(v ? '乐' : '无乐', x + 46, y + size * 0.3, { size: size * 0.7, fam: F.zh, w: 700, c: v ? C.mag : C.dim, a: a * 0.9 });
}
function node(x, y, i, a, col = C.white, r = 34) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(4,10,24,0.85)'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  ring(x, y, r, col, a, 2.5);
  const k = r / 34;
  if (typeof i === 'number') {
    txt('s', x - 7 * k, y + 9 * k, { size: 34 * k, fam: F.math, w: 700, align: 'center', c: col, a });
    txt(String(i), x + 11 * k, y + 17 * k, { size: 22 * k, fam: F.math, w: 700, align: 'center', c: col, a });
  } else txt(i, x, y + 11 * k, { size: 34 * k, fam: F.math, w: 700, align: 'center', c: col, a });
}
/* a small minnow, drawn from its centre; dir = 1 swims right */
function minnow(x, y, s, a, col) {
  if (a <= 0.003) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = col; ctx.lineWidth = 2 / s; ctx.fillStyle = rgba(col, 0.18);
  ctx.beginPath(); ctx.ellipse(0, 0, 26, 9, 0, 0, TAU); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-40, -10); ctx.lineTo(-40, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(15, -2, 2.2, 0, TAU); ctx.fill();
  ctx.restore();
}
function river(S, y0, a) {
  if (a <= 0.003) return;
  for (let k = 0; k < 4; k++) {
    curve(p => [140 + p * 1640, y0 + k * 34 + 7 * Math.sin(p * 14 + S.t * 0.9 + k * 1.3)], 120, C.cyan, a * (0.32 - k * 0.05), 1.6);
  }
  for (let k = 0; k < 5; k++) {
    const x = 160 + ((rnd(k, 5) * 1600 + S.t * (38 + 14 * rnd(k, 6))) % 1600), y = y0 + 20 + rnd(k, 7) * 80 + 6 * Math.sin(S.t * 1.3 + k);
    minnow(x, y, 0.9 + 0.4 * rnd(k, 8), a * 0.85, k === 2 ? C.mag : C.cyan);
  }
}

/* ---------- 1 · the Hao River ---------- */
SCENES.open = S => {
  const u = S.u, L0 = lineAt(S, 0);
  const ta = clamp(u / 0.5) * (1 - clamp((u - L0.s - 0.2) / 0.6));
  if (ta > 0) {
    const p = clamp(u / 1.4);
    txt(`${DATA.book.code} · FILM`, W / 2, 360, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta, ls: 10 });
    txt(DATA.film.title_zh, W / 2, 500, { size: 120, fam: F.zh, w: 900, align: 'center', c: C.white, a: ta * clamp(p * 1.6), ab: 4 });
    txt(scramble(DATA.film.title.toUpperCase(), p, 4), W / 2, 600, { size: 56, fam: F.orb, w: 900, align: 'center', c: C.white, a: ta, ls: 8, ab: 2 });
  }
  const out2 = 1 - at(S, 2, 0.6, -0.2);
  const ra = at(S, 0, 0.8) * out2;
  river(S, 610, ra);
  /* the two speakers */
  const qa = at(S, 0, 0.7, 0.2) * out2;
  panel(200, 230, 700, 300, qa, C.cyan, 'ZHUANGZI · 庄子');
  txt('鲦鱼出游从容，', 240, 340, { size: 44, fam: F.zh, w: 700, c: C.white, a: qa });
  txt('是鱼之乐也。', 240, 404, { size: 44, fam: F.zh, w: 700, c: C.white, a: qa });
  txt('“The minnows swim at ease: that is the joy of fish.”', 240, 480, { size: 22, fam: F.disp, w: 600, c: C.cyan, a: qa });
  const qb = at(S, 1, 0.7) * out2;
  panel(1020, 230, 700, 300, qb, C.mag, 'HUIZI · 惠子');
  txt('子非鱼，', 1060, 340, { size: 44, fam: F.zh, w: 700, c: C.white, a: qb });
  txt('安知鱼之乐？', 1060, 404, { size: 44, fam: F.zh, w: 700, c: C.white, a: qb });
  txt('“You are not a fish; how do you know its joy?”', 1060, 480, { size: 22, fam: F.disp, w: 600, c: C.mag, a: qb });
  /* two readouts of one state */
  const da = at(S, 2, 0.7) * clamp((S.d - u) / 0.5);
  if (da > 0) {
    badgeFrom(S, [[2, null, 'argued']]);
    const cx = 640, cy = 520;
    node(cx, cy, 'x', da, C.white, 40);
    txt('x ∈ X', cx, cy + 92, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: da });
    const pa = Q(S, 2, 'a public one', 0.6);
    arrow(cx + 50, cy - 26, 1080, 330, C.cyan, da * pa, 3);
    panel(1100, 250, 640, 150, da * pa, C.cyan, 'PUBLIC READOUT · 公共读出');
    txt('q_pub : X → B_pub', 1130, 330, { size: 36, fam: F.math, w: 700, c: C.white, a: da * pa });
    txt('anyone can see it · 人人可见', 1130, 376, { size: 22, fam: F.mono, c: C.cyan, a: da * pa });
    const ma = Q(S, 2, 'a phenomenal one', 0.6);
    arrow(cx + 50, cy + 26, 1080, 690, C.mag, da * ma, 3);
    panel(1100, 610, 640, 150, da * ma, C.mag, 'PHENOMENAL READOUT · 现象读出');
    txt('q_phen : X → B_phen', 1130, 690, { size: 36, fam: F.math, w: 700, c: C.white, a: da * ma });
    txt('felt only from inside · 只从内部感受', 1130, 736, { size: 22, fam: F.mono, c: C.mag, a: da * ma });
    txt('MODEL · the fish’s joy read as an inner readout', cx, 700, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.argued, a: da * Q(S, 2, 'felt only from inside', 0.6) });
  }
};

/* ---------- 2 · four states ---------- */
const TB = { x: 250, w: 1420, y0: 300, rh: 92, cState: 390, cPub: 640, cPhen: 990, cNote: 1250 };
function stateTable(S, a, o = {}) {
  if (a <= 0.003) return;
  const H = HAO;
  txt('STATE', TB.cState, TB.y0 - 54, { size: 18, fam: F.mono, w: 700, align: 'center', c: C.dim, a, ls: 2 });
  txt('PUBLIC q_pub = ⟨b₁, b₂⟩', TB.cPub + 21, TB.y0 - 54, { size: 18, fam: F.math, w: 700, align: 'center', c: C.cyan, a, ls: 1 });
  txt('INNER q_phen', TB.cPhen + 20, TB.y0 - 54, { size: 18, fam: F.math, w: 700, align: 'center', c: C.mag, a, ls: 1 });
  line(TB.x, TB.y0 - 36, TB.x + TB.w, TB.y0 - 36, C.dim, a * 0.7, 1.2);
  for (let i = 0; i < H.N; i++) {
    const y = TB.y0 + i * TB.rh, ra = a * clamp((o.rows == null ? 1 : o.rows) * 4 - i);
    if (ra <= 0) continue;
    const hot = o.hot && o.hot.includes(i), warm = o.warm && o.warm.includes(i);
    if (hot) fillBox(TB.x, y - 4, TB.w, TB.rh - 14, rgba(C.now, 0.12), ra);
    if (warm) fillBox(TB.x, y - 4, TB.w, TB.rh - 14, rgba(C.now, 0.05), ra);
    node(TB.cState, y + 36, i, ra, hot ? C.now : C.white, 30);
    lamps(TB.cPub - 21, y + 36, H.pub[i], ra);
    txt(pubText(H.pub[i]), TB.cPub + 70, y + 46, { size: 26, fam: F.mono, w: 700, c: C.white, a: ra * 0.85 });
    joyMark(TB.cPhen, y + 36, H.phen[i], ra);
  }
}
SCENES.table = S => {
  const u = S.u, H = HAO;
  badgeFrom(S, [[0, null, 'computed']]);
  const a = at(S, 0, 0.6, -0.3) * clamp((S.d - u) / 0.5);
  const rows = at(S, 0, 1.6, 0.6);
  const hl = at(S, 1, 0.6);
  stateTable(S, a, { rows, hot: hl > 0 ? [0, 1] : [], warm: Q(S, 2, 'Such a pair', 0.5) > 0 ? [2, 3] : [] });
  /* fibers of the public readout */
  const fa = Q(S, 1, 'look exactly alike in public', 0.6) * a;
  H.fibers.forEach(([k, f], n) => {
    const y1 = TB.y0 + f[0] * TB.rh + 6, y2 = TB.y0 + f[f.length - 1] * TB.rh + TB.rh - 24, x = TB.cNote;
    line(x, y1, x, y2, n ? C.dim : C.now, fa, 2.5);
    line(x, y1, x - 16, y1, n ? C.dim : C.now, fa, 2.5); line(x, y2, x - 16, y2, n ? C.dim : C.now, fa, 2.5);
    txt(`public fiber ${pubText(k.split('').map(Number))}`, x + 24, (y1 + y2) / 2 - 6, { size: 22, fam: F.mono, w: 700, c: n ? C.dim : C.now, a: fa });
    const vals = f.map(i => H.phen[i]).join(', ');
    txt(`inner values {${vals}}`, x + 24, (y1 + y2) / 2 + 26, { size: 22, fam: F.mono, c: n ? C.dim : C.mag, a: fa });
  });
  const za = Q(S, 2, 'zombie witness', 0.6) * a;
  txt('ZombieWitness :⟺ ∃ x y, q_pub x = q_pub y ∧ q_phen x ≠ q_phen y', W / 2, 740, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: za });
  txt(`witnesses here: (${sname(H.zombie[0][0])}, ${sname(H.zombie[0][1])}) and (${sname(H.zombie[1][0])}, ${sname(H.zombie[1][1])})`, W / 2, 790, { size: 24, fam: F.math, align: 'center', c: C.now, a: za * Q(S, 2, 'a different inner value', 0.6) });
};

/* ---------- 3 · supervenience xor zombie ---------- */
SCENES.xor = S => {
  const u = S.u, H = HAO, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [1, 'Lean proves', 'lean'], [2, null, 'computed']]);
  const fa = at(S, 0, 0.6) * out;
  txt('Refines(q_phen, ⟨b₁, b₂⟩)   ⟺   ¬ ZombieWitness(q_phen, ⟨b₁, b₂⟩)', W / 2, 238, { size: 40, fam: F.math, w: 700, align: 'center', c: C.white, a: fa, ab: 1.5 });
  txt('no public difference ⟹ no inner difference', W / 2, 284, { size: 22, fam: F.mono, align: 'center', c: C.cyan, a: fa });
  leanChip(W / 2, 334, 'D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness', Q(S, 1, 'exactly when', 0.6) * out, { align: 'center' });
  /* left: all six pairs */
  const la = Q(S, 2, 'we count', 0.6) * out;
  panel(200, 390, 760, 430, la, C.cyan, 'ALL SIX PAIRS · 全部六对');
  txt('pair', 250, 456, { size: 18, fam: F.mono, w: 700, c: C.dim, a: la });
  txt('same public?', 420, 456, { size: 18, fam: F.mono, w: 700, c: C.dim, a: la });
  txt('inner differ?', 640, 456, { size: 18, fam: F.mono, w: 700, c: C.dim, a: la });
  H.pairs.forEach(([i, j], k) => {
    const y = 506 + k * 50, ra = la * clamp((u - phraseAt(S, 2, 'we count') - 0.15 * k) / 0.3);
    const sp = H.samePub(i, j), dp = H.phen[i] !== H.phen[j], z = sp && dp;
    if (z) fillBox(232, y - 32, 700, 44, rgba(C.now, 0.13), ra);
    txt(`(${sname(i)}, ${sname(j)})`, 250, y, { size: 26, fam: F.math, w: 700, c: z ? C.now : C.white, a: ra });
    txt(sp ? 'yes' : 'no', 470, y, { size: 24, fam: F.mono, w: 700, c: sp ? C.white : C.dim, a: ra });
    txt(dp ? 'yes' : 'no', 690, y, { size: 24, fam: F.mono, w: 700, c: dp ? C.white : C.dim, a: ra });
    if (z) txt('ZOMBIE', 820, y, { size: 20, fam: F.mono, w: 700, c: C.now, a: ra });
  });
  /* right: try to compute the inner value from the public value */
  const ra = Q(S, 2, 'cannot be computed', 0.6) * out;
  panel(1020, 390, 700, 430, ra, C.mag, 'FACTOR f : B_pub → {0, 1} ?');
  H.fibers.forEach(([k, f], n) => {
    const y = 500 + n * 120, vals = [...new Set(f.map(i => H.phen[i]))];
    lamps(1070, y, k.split('').map(Number), ra);
    txt('↦', 1190, y + 12, { size: 36, fam: F.math, w: 700, c: C.white, a: ra });
    txt(`{${vals.join(', ')}}`, 1250, y + 12, { size: 36, fam: F.mono, w: 700, c: C.mag, a: ra });
    txt(vals.length > 1 ? 'two values · no f' : 'one value', 1420, y + 10, { size: 22, fam: F.mono, w: 700, c: vals.length > 1 ? C.now : C.dim, a: ra });
  });
  stamp('NO SUPERVENIENCE', 1370, 760, Q(S, 2, 'from the public one', 0.4, 0.2) * out, C.mag, 30, -0.05);
};

/* ---------- 4 · bounded talk ---------- */
SCENES.talk = S => {
  const u = S.u, H = HAO, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, null, 'lean']]);
  const a0 = at(S, 0, 0.6) * out;
  chip(330, 220, 300, 60, '庄子 ZHUANGZI', C.cyan, a0, 24, F.zh);
  chip(1590, 220, 300, 60, '惠子 HUIZI', C.mag, a0, 24, F.zh);
  txt('both see only q_pub = ⟨b₁, b₂⟩ · 两人只看得见公共读出', W / 2, 230, { size: 24, fam: F.math, w: 700, align: 'center', c: C.white, a: a0 });
  /* message table: columns s0 and s1 */
  const x0 = 520, xs0 = 1060, xs1 = 1300, y0 = 330, rh = 66;
  const ta = at(S, 0, 0.6, 1.0) * out;
  txt('ROUND · MESSAGE RULE', x0, y0 - 18, { size: 18, fam: F.mono, w: 700, c: C.dim, a: ta, ls: 2 });
  node(xs0, y0 - 28, 0, ta, C.now, 24);
  node(xs1, y0 - 28, 1, ta, C.now, 24);
  line(x0 - 30, y0, xs1 + 120, y0, C.dim, ta * 0.7, 1.2);
  txt('b₁ b₂', x0, y0 + 46, { size: 26, fam: F.math, w: 700, c: C.cyan, a: ta });
  txt(H.pub[0].join(' '), xs0, y0 + 46, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta });
  txt(H.pub[1].join(' '), xs1, y0 + 46, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: ta });
  const m0 = H.talk(0), m1 = H.talk(1);
  const t0 = phraseAt(S, 0, 'round after round'), t1 = lineAt(S, 1).e - 0.5, beat = (t1 - t0) / H.MSG.length;
  H.MSG.forEach(([rule], k) => {
    const st = t0 + beat * k, p = clamp((u - st) / 0.4) * out;
    if (p <= 0) return;
    const y = y0 + 46 + (k + 1) * rh, now = u < st + beat && u < t1;
    if (now) fillBox(x0 - 30, y - 40, xs1 + 150 - x0, 54, rgba(C.now, 0.1), p);
    txt(`R${k + 1}`, x0 - 120, y, { size: 22, fam: F.mono, w: 700, c: C.dim, a: p });
    txt(rule, x0, y, { size: 28, fam: F.math, w: 700, c: now ? C.now : C.white, a: p });
    txt(String(m0[k]), xs0, y, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
    txt(String(m1[k]), xs1, y, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.white, a: p });
    txt('=', (xs0 + xs1) / 2, y, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a: p * 0.8 });
    /* speech arrows alternate between the speakers */
    if (now) { const l = k % 2 === 0; arrow(l ? 480 : 1440, 252, l ? 1440 : 480, 252, l ? C.cyan : C.mag, p * 0.55, 2); }
  });
  /* target row: still split */
  const ya = y0 + 46 + (H.MSG.length + 1) * rh + 10;
  const ga = Q(S, 1, 'the same value', 0.6) * out;
  line(x0 - 30, ya - 44, xs1 + 120, ya - 44, C.dim, ga * 0.7, 1.2);
  txt('target q_phen', x0, ya, { size: 28, fam: F.math, w: 700, c: C.mag, a: ga });
  txt(String(H.phen[0]), xs0, ya, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ga });
  txt(String(H.phen[1]), xs1, ya, { size: 30, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ga });
  txt('≠', (xs0 + xs1) / 2, ya, { size: 30, fam: F.math, w: 700, align: 'center', c: C.mag, a: ga });
  txt('still blind', xs1 + 150, ya, { size: 22, fam: F.mono, w: 700, c: C.now, a: ga });
  leanChip(W / 2, 786, 'D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot', Q(S, 2, 'never removes', 0.6) * out, { align: 'center' });
};

/* ---------- 5 · the probe ---------- */
const PX = [560, 880, 1200, 1520], PY0 = 300, PY1 = 530;
SCENES.probe = S => {
  const u = S.u, H = HAO, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'argued'], [1, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const ia = at(S, 0, 0.6) * (1 - at(S, 1, 0.5, -0.3));
  if (ia > 0) {
    panel(360, 330, 1200, 300, ia, C.argued, 'MODEL · 请循其本');
    txt('“请循其本……我知之濠上也。”', W / 2, 440, { size: 46, fam: F.zh, w: 700, align: 'center', c: C.white, a: ia });
    txt('“Let us go back to the root … I knew it here, above the Hao.”', W / 2, 500, { size: 26, fam: F.disp, w: 600, align: 'center', c: C.argued, a: ia });
    txt('read here as: act on the river with a probe F', W / 2, 570, { size: 22, fam: F.mono, w: 700, align: 'center', c: C.argued, a: ia * Q(S, 0, 'with a probe', 0.5) });
  }
  const ga = at(S, 1, 0.6, -0.3) * out;
  if (ga <= 0) return;
  txt('x', 300, PY0 + 12, { size: 32, fam: F.math, w: 700, align: 'center', c: C.dim, a: ga });
  txt('F(x)', 300, PY1 + 12, { size: 32, fam: F.math, w: 700, align: 'center', c: C.dim, a: ga });
  txt('q_pub', 300, PY0 + 74, { size: 18, fam: F.math, align: 'center', c: C.cyan, a: ga });
  txt('q_pub(F x)', 300, PY1 + 74, { size: 18, fam: F.math, align: 'center', c: C.cyan, a: ga });
  const focus = Q(S, 1, 'stays where it is', 0.5);
  for (let i = 0; i < H.N; i++) {
    const hot = i < 2 && focus > 0, col = hot ? C.now : C.white;
    node(PX[i], PY0, i, ga, col);
    lamps(PX[i] - 21, PY0 + 66, H.pub[i], ga * (i < 2 ? 1 : 0.6));
    const j = H.probe[i], aa = ga * clamp((u - lineAt(S, 1).s - 0.4 - 0.25 * i) / 0.5);
    arrow(PX[i], PY0 + 92, PX[j] + (PX[i] - PX[j]) * 0.06, PY1 - 44, hot ? C.now : C.dim, aa * (hot ? 1 : 0.7), hot ? 3 : 2);
  }
  const ba = ga * at(S, 1, 0.6, 1.0);
  for (let j = 0; j < H.N; j++) node(PX[j], PY1, j, ba * (j === 0 || j === 3 ? 1 : 0.35), C.white);
  /* readouts after the probe, under the images of s0 and s1 */
  const ra = Q(S, 2, 'Their public readouts now differ', 0.6) * out;
  [0, 1].forEach(i => {
    const x = PX[H.probe[i]];
    lamps(x - 21, PY1 + 66, H.after(i), ra, C.now);
    txt(`from ${sname(i)}`, x, PY1 + 116, { size: 20, fam: F.math, w: 700, align: 'center', c: C.now, a: ra });
  });
  txt(`q_pub(F ${sname(0)}) = ${pubText(H.after(0))}  ≠  ${pubText(H.after(1))} = q_pub(F ${sname(1)})`, W / 2, 716, { size: 30, fam: F.math, w: 700, align: 'center', c: C.white, a: ra });
  leanChip(W / 2, 782, 'D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence', Q(S, 2, 'cannot be dynamically equivalent', 0.6) * out, { align: 'center' });
};

/* ---------- 6 · the truthful report ---------- */
SCENES.report = S => {
  const u = S.u, H = HAO, out = clamp((S.d - u) / 0.5);
  badgeFrom(S, [[0, null, 'computed'], [2, 'Lean proves', 'lean']]);
  const a = at(S, 0, 0.6) * out;
  const cx = { s: 330, p: 520, f: 800, r: 1100, rec: 1400, ph: 1580 }, y0 = 290, rh = 86;
  txt('x', cx.s, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.dim, a });
  txt('q_pub(x)', cx.p + 21, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
  txt('q_pub(F x)', cx.f + 21, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.cyan, a });
  txt('report r(x)', cx.r, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.white, a });
  const reca = Q(S, 1, 'read straight off the report', 0.6) * out;
  txt('recover(r)', cx.rec, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.mag, a: reca });
  txt('q_phen', cx.ph, y0 - 40, { size: 22, fam: F.math, w: 700, align: 'center', c: C.mag, a: reca });
  line(250, y0 - 22, 1680, y0 - 22, C.dim, a * 0.7, 1.2);
  for (let i = 0; i < H.N; i++) {
    const y = y0 + 30 + i * rh, ra = a * clamp((u - lineAt(S, 0).s - 0.3 - 0.3 * i) / 0.4);
    node(cx.s, y, i, ra, C.white, 28);
    lamps(cx.p, y, H.pub[i], ra);
    lamps(cx.f, y, H.after(i), ra, C.now);
    const rk = H.rkey(i).replaceAll('|', ' | ');
    txt(rk, cx.r, y + 10, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.white, a: ra });
    const ka = reca * clamp((u - phraseAt(S, 1, 'read straight off the report') - 0.25 * i) / 0.4);
    txt(String(H.recover(H.report(i))), cx.rec, y + 11, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ka });
    txt(String(H.phen[i]), cx.ph, y + 11, { size: 32, fam: F.mono, w: 700, align: 'center', c: C.mag, a: ka });
    txt('✓', cx.ph + 70, y + 11, { size: 30, fam: F.math, w: 700, align: 'center', c: C.cyan, a: ka });
  }
  txt('four distinct reports', cx.r, y0 + 30 + 4 * rh - 16, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.cyan, a: Q(S, 0, 'all four reports are different', 0.6) * out });
  txt('recover(r) = first bit after the probe', cx.rec + 90, y0 + 30 + 4 * rh - 16, { size: 20, fam: F.mono, w: 700, align: 'center', c: C.mag, a: Q(S, 1, 'joy exactly when', 0.6) * out });
  const la = Q(S, 2, 'is truthful', 0.6) * out;
  txt('q_phen = recover ∘ r   ⟹   (r x = r y  →  q_phen x = q_phen y)', W / 2, 716, { size: 34, fam: F.math, w: 700, align: 'center', c: C.white, a: la, ab: 1 });
  leanChip(W / 2, 782, 'D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement', Q(S, 2, 'equal truthful reports', 0.6) * out, { align: 'center' });
};

/* ---------- 7 · ledger ---------- */
SCENES.close = S => {
  const u = S.u, L1 = lineAt(S, 1);
  badgeFrom(S, [[0, null, 'computed'], [1, null, 'lean']]);
  const sa = at(S, 0, 0.6) * (1 - clamp((u - L1.s + 0.4) / 0.6));
  if (sa > 0) {
    panel(240, 300, 660, 380, sa, C.dim, 'TALK ONLY · 只靠言辞');
    node(500, 425, 0, sa, C.dim, 40); node(640, 425, 1, sa, C.dim, 40);
    txt('·', 570, 438, { size: 40, fam: F.math, w: 700, align: 'center', c: C.dim, a: sa });
    txt('one public fiber', 570, 510, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.dim, a: sa });
    txt('blind spot stays · 盲区仍在', 570, 600, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: sa });
    const pa = Q(S, 0, 'keeps the blind spot', 0.6, 0.8) * sa;
    panel(1020, 300, 660, 380, pa, C.now, 'ONE PROBE · 一次探针');
    node(1270, 425, 0, pa, C.now, 40); node(1430, 425, 1, pa, C.now, 40);
    line(1350, 385, 1350, 465, C.now, pa, 3);
    txt('two public fibers after F', 1350, 510, { size: 26, fam: F.mono, w: 700, align: 'center', c: C.now, a: pa });
    txt('blind spot opens · 盲区打开', 1350, 600, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: pa });
  }
  endCard(S, { from: L1.s - 0.2, chapter: ['第四章 · 第一人称、感受质与他心问题', 'CHAPTER 4 · THE FIRST PERSON, QUALIA, AND OTHER MINDS'] });
};

/* ---------- poster ---------- */
FILM.poster = () => {
  const t = 40.0;
  background(t, TL.scenes[1], 1, 6);
  drawHyper(CUBE4, [[0, 3, t * 0.21], [1, 2, t * 0.13], [2, 3, t * 0.17]], { scale: 1.4, a: 0.25, cx: 1300, cy: 420, camZ: 7, lw: 1.4, dots: false });
  const H = HAO;
  panel(120, 200, 760, 560, 1, C.cyan, 'FOUR STATES · 濠梁四态');
  for (let i = 0; i < H.N; i++) {
    const y = 300 + i * 110, z = i < 2;
    if (z) fillBox(140, y - 42, 720, 86, rgba(C.now, 0.1), 1);
    node(220, y, i, 1, z ? C.now : C.white, 32);
    lamps(330, y, H.pub[i], 1);
    joyMark(520, y, H.phen[i], 1);
    lamps(680, y, H.after(i), 1, C.now);
  }
  txt('q_pub', 351, 250, { size: 18, fam: F.math, w: 700, align: 'center', c: C.cyan });
  txt('q_phen', 540, 250, { size: 18, fam: F.math, w: 700, align: 'center', c: C.mag });
  txt('after F', 701, 250, { size: 18, fam: F.math, w: 700, align: 'center', c: C.now });
  txt(DATA.film.title_zh, 1320, 380, { size: 150, fam: F.zh, w: 900, align: 'center', c: C.white, ab: 4 });
  txt(DATA.film.title.toUpperCase(), 1320, 480, { size: 54, fam: F.orb, w: 900, align: 'center', c: C.white, ab: 3, ls: 6 });
  txt('same public value · different inner value', 1320, 560, { size: 28, fam: F.mono, w: 700, align: 'center', c: C.cyan });
  bloom(0.6);
  (DATA.lean || []).forEach((r, k) => leanChip(1320, 625 + k * 54, r.gid, 1, { align: 'center', size: 20 }));
  txt(`${DATA.book.code} · FILM`, 1320, 880, { size: 24, fam: F.mono, w: 700, align: 'center', c: C.cyan, ls: 8 });
  txt(`${DATA.book.title.zh} · ${DATA.book.title.en}`, 960, 960, { size: 28, fam: F.zh, w: 700, align: 'center', c: C.white, a: 0.9 });
  hud(t, 1200, 1, TL.scenes[1]);
  post(3);
};
