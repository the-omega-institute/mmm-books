# 5.2 Nine-Palace Torus Stepping, Rectangular Torus Tiling GCD Descent, and the Three-Valued Carry Deficit Theorem

> *"Taiyi descends through the Nine Palaces, beginning from the Kan palace—Kan is the middle son, signifying impartiality at the outset—and from there proceeds to the Kun palace..."* — Zheng Xuan (Eastern Han), Commentary on *Yiwei Qianzaodu*

In Section 5.1, we established the orthogonal Latin decomposition of the Nine Palaces Lo Shu over the finite affine plane $\operatorname{AG}(2,3) \cong (\mathrm{ZMod}(3))^2$ and its dihedral symmetry group $D_4$ of order $8$. When classical Chinese mathematical arts transform the static Nine-Palace square into a dynamic spatial and calendrical trajectory—Zheng Xuan's "Taiyi descending through the Nine Palaces" and the later "Nine-Palace Flying Stars" (*Jiǔgōng Fēixīng*) forward and backward tours—arithmetic evolution on two-dimensional periodic grids immediately raises three foundational questions in combinatorics and number theory:

1. **Nine-Palace Torus Stepping and Greatest-Common-Divisor (GCD) Descent on Rectangular Tori**: On a general rectangular torus $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$, if the planar lift $F : \mathbb{Z} \times \mathbb{Z} \to T$ of a periodic coloring or stepping trajectory is invariant (up to a label map $\rho$) under an axis-swapping dihedral transformation (a $90^\circ$ rotation or diagonal reflection), why must its two-dimensional period lattice descend rigidly to a square torus of side length $g = \gcd(n, m)$?
2. **Three-Valued Carry Deficit and Exact Integer Bridge Identities across Scales**: When Nine-Palace and calendrical calculations move from fixed-modulus torus stepping to cross-scale carry propagation and intercalary coalescing ("diminishing the excess to replenish the deficit"), why is the normalized carry deficit $c(v_1, v_2) := \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2)$ of two natural numbers $v_1, v_2 \in \mathbb{N}$ in the golden recurrence base $\beta^2 = \beta + 1$ (Zeckendorf non-adjacent representation) not only an exact integer—agreeing identically on both the expansion and conjugate contraction faces with the signed carry count of the raw digits—but strictly confined to the three values $\{-1, 0, +1\}$?
3. **Golden-Phase Trichotomy and Fixed-Modulus Indeterminacy of Carry Charge**: How are the three carry deficit values $\{-1, 0, +1\}$ classified by the sum of the addends' golden phases across the intervals $(0, \varphi^{-1})$, $[\varphi^{-1}, \varphi)$, and $[\varphi, 2)$? And why can no fixed modulus $m \ge 2$ ever determine the signed carry charge from the residue pair $(v_1 \bmod m, v_2 \bmod m)$ alone?

---

## 5.2.1 Nine-Palace Torus Trajectories, Rectangular Torus GCD Descent, and Modular Covering Fibers

In classical Nine-Palace Flying Star (*Zǐbái Fēixīng*) algorithms, regardless of which number $k_0 \in \mathrm{ZMod}(9)$ enters the Central Palace $(0, 0)$, its "forward flight" (*shùnfēi*, ascending along the Lo Shu path) or "backward flight" (*nìfēi*, descending along the Lo Shu path) executes an affine torus shift along the intrinsic Lo Shu coordinates: denoting the orthogonal Latin coordinates of the $m$-th Lo Shu palace ($m \in \{1, \dots, 9\}$) in $(\mathrm{ZMod}(3))^2$ by $(A_m, B_m)$, the number visiting the $t$-th step along the trajectory is $k(t) \equiv k_0 + \varepsilon t \pmod 9$ ($\varepsilon \in \{+1, -1\}$).

When we generalize periodic grid patterns to an $n \times m$ rectangular torus $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$, the **rectangular torus GCD descent theorem** (`rectangular_torus_gcd_descent`) establishes a strict rigidity law: any rectangular torus decoration whose plane lift admits an axis-swapping dihedral symmetry descends to a square torus of side length $g = \gcd(n, m)$. Complementing this geometric descent, the **six-row common-kernel torus fiber theorem** (`original_six_fibers`) determines the exact divisibility criterion and cardinality for translated modular fibers on a two-dimensional periodic torus, while the **lattice-returns recurrence theorem** (`LatticeReturnsRecurrence.result`) establishes the three-term polynomial recurrence for the central-binomial deviation sequence $a_n = 4^n - \binom{2n}{n}$.

::: {.definition #def-xuan-ch05-s02-jiugong-torus-walk-and-golden-carry-deficit title="Nine-Palace Torus Stepping, Rectangular Torus Plane Lifts, and Three-Valued Carry Deficit"}
(**MODEL**) In two-dimensional periodic torus combinatorics and cross-scale carry arithmetic, we define three core structures:

1. **Nine-Palace Flying-Star Torus Shifts and Rectangular Torus Plane Lifts (`PlaneLift`)**: On the order-three Lo Shu torus $(\mathrm{ZMod}(3))^2$, given a central palace seed $k_0 \in \mathrm{ZMod}(9)$ and a stepping orientation $\varepsilon \in \{\pm 1\}$, the Flying-Star shift assigns to each intrinsic Lo Shu palace $m \in \{1, \dots, 9\}$ the value $(k_0 + \varepsilon(m - 5) - 1) \bmod 9 + 1$. More generally, for positive integers $n, m > 0$ and a rectangular torus decoration $f : \mathrm{ZMod}(n) \times \mathrm{ZMod}(m) \to T$, its planar lift is $F(x, y) := f(x \bmod n, y \bmod m)$.
2. **Normalized Carry Deficit and Signed Carry Count**: For any pair of natural addends $v_1, v_2 \in \mathbb{N}$, their normalized $\beta$-carry deficit is defined as

   $$
   c(v_1, v_2) := \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2),
   $$

   where $\beta(v)$ is the golden weight of the canonical Zeckendorf non-adjacent expansion $v = \sum_k F_k$, namely $\beta(v) := \sum_k \varphi^k$ (each Fibonacci digit $F_k$ replaced by the golden power $\varphi^k$), and the signed carry count (`carrySignedCount`) records the net number of upward coalescing carries minus splitting expansions required to restore the raw digit sum to canonical non-adjacent form.
3. **Golden Phase-Sum Classification Intervals**: Denoting the golden ratio by $\varphi = \frac{1 + \sqrt{5}}{2}$ and its reciprocal by $\varphi^{-1} = \varphi - 1 = \frac{\sqrt{5} - 1}{2}$, each natural addend $v \in \mathbb{N}$ carries the golden phase $\theta(v) := \operatorname{frac}\bigl((v + 1)\varphi\bigr) \in (0, 1)$, and we write the golden Beatty reading as $s(v) := \lfloor (v + 1)\varphi \rfloor - 1$; the phase sum $\theta(v_1) + \theta(v_2) \in (0, 2)$ is partitioned by the thresholds $\varphi^{-1}$ and $\varphi$ into three disjoint intervals $(0, \varphi^{-1})$, $[\varphi^{-1}, \varphi)$, and $[\varphi, 2)$.
:::

This definition unifies periodic stepping on two-dimensional tori with cross-scale carry fluctuations in positional recurrences. We now state the rectangular torus GCD descent theorem, the modular torus fiber formula, and the lattice-returns recurrence theorem.

::: {.theorem #thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers title="Rectangular Torus GCD Descent Theorem, Modular Covering Fiber Formula, and Lattice-Returns Recurrence" lean="D5/S3/Combinatorics/TorusTilings/KageyKeehnRectangularTorus.rectangular_torus_gcd_descent D5/S3/Arith/Covering/Erdos203TorusFibers.original_six_fibers D5/S3/Combinatorics/LatticeReturnsRecurrence.result"}
In the torus-tiling, modular covering fiber, and lattice-walk recurrence modules, the following three theorems hold:

1. **Rectangular Torus GCD Descent under Axis-Swapping Symmetry (`rectangular_torus_gcd_descent`)**: For positive integers $n, m > 0$, let $F : \mathbb{Z} \times \mathbb{Z} \to T$ be the plane lift of a decoration of $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$. If $F$ after a chosen signed axis swap with specified lattice shifts agrees with applying a label map $\rho : T \to T$ to $F$, then $g = \gcd(n, m) > 0$ and there exists a decoration of the square torus $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$ with the exact same plane lift as $F$.
2. **Translated Modular Fiber Cardinality on the Six-Row Common Torus Kernel (`original_six_fibers`)**: On the common six-row kernel subgroup $\mathrm{sixTorus}$ of index $8640$ inside the two-dimensional torus $\mathrm{Torus} = (\mathrm{ZMod}(\mathrm{period}))^2$ (satisfying $|\mathrm{sixTorus}| \cdot 8640 = \mathrm{period}^2$), for every row index $i \in \mathrm{Fin}(252)$ with row parameters $r = \mathrm{rows}(i)$ and $g = \gcd(r.e, \gcd(360 r.a, 228 r.a + 24 r.b))$, the restricted map $F$ has range cardinality $r.e / g$, and for every translation base $t \in \mathrm{Torus}$ and target residue $c \in \mathrm{ZMod}(r.e)$, the translated fiber size obeys the exact divisibility law:

   $$
   r.e \cdot 8640 \cdot \bigl|\{z \in \mathrm{sixTorus} \mid \mathrm{originalMap}_i(t + z) = c\}\bigr| = \begin{cases} \mathrm{period}^2 \cdot g, & \text{if } g \mid (c - \mathrm{originalMap}_i(t)).\mathrm{val}, \\ 0, & \text{otherwise}. \end{cases}
   $$

3. **Three-Term Linear Recurrence for Lattice-Walk Return Deviations (`LatticeReturnsRecurrence.result`)**: The integer sequence $a_n := 4^n - \binom{2n}{n} \in \mathbb{Z}$ associated with up/down lattice walk returns satisfies for all $n \ge 2$ the polynomial-coefficient linear recurrence:

   $$
   n\, a_n + 2(3 - 4n)\, a_{n-1} + 8(2n - 3)\, a_{n-2} = 0.
   $$
:::

::: {.proof}
For part 1 (`rectangular_torus_gcd_descent`), the signed axis-swapping symmetry transports the horizontal period $(n, 0)$ onto the vertical axis as $(0, \pm n)$ and the vertical period $(0, m)$ onto the horizontal axis as $(\pm m, 0)$. Because the period lattice of $F$ is an additive subgroup of $\mathbb{Z} \times \mathbb{Z}$, having both $n$ and $m$ as periods along each axis implies by Bézout's identity that $g = \gcd(n, m)$ is a period along both axes, allowing $F$ to descend to $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$. For part 2 (`original_six_fibers`), the index identity $|\mathrm{sixTorus}| \cdot 8640 = \mathrm{period}^2$ and the first isomorphism theorem for the additive homomorphism restricted to $\mathrm{sixTorus}$ show that its image in $\mathrm{ZMod}(r.e)$ is the cyclic subgroup of multiples of $g$ (of cardinality $r.e / g$), so each non-empty translated fiber has size $|\mathrm{sixTorus}| / (r.e / g) = \mathrm{period}^2 g / (8640\, r.e)$. For part 3 (`LatticeReturnsRecurrence.result`), combining the first-order recurrence $n \binom{2n}{n} = 2(2n - 1)\binom{2n - 2}{n - 1}$ with $4^n = 4 \cdot 4^{n-1}$ under the annihilating operator $(E - 4)\bigl(n E - 2(2n - 1)\bigr)$ yields the three-term identity for all $n \ge 2$. The full proof is checked by the Lean kernel.
:::

---

## 5.2.2 The Three-Valued Carry Deficit Theorem, Integer Identity, and the Two-Face Golden Bridge

Within a fixed-modulus torus walk (such as mod-$9$ Flying Stars or mod-$60$ sexagenary cycles), modular addition translates coordinates without generating cross-scale deficit. Once arithmetic crosses scale boundaries via carry propagation, however, adding two canonical digit expansions requires carry coalescing and digit splitting to restore canonical form.

The theorem below establishes three fundamental properties of this cross-scale carry process: first (`deficit_three_valued`), for all natural addends $v_1, v_2 \in \mathbb{N}$, the normalized beta deficit $\beta(v_1) + \beta(v_2) - \beta(v_1 + v_2)$ belongs to $\{-1, 0, 1\}$; second (`deficit_integer`), the expansion and conjugate contraction deficits agree identically, their common value is an exact integer embedded in $\mathbb{R}$, and it equals the signed carry count of the sum of their canonical raw digits; third (`golden_carry_deficit_bridge`), on both golden faces the interior adjacency and doubling identities hold simultaneously, both face deficits equal the signed carry integer, and their difference divided by $\sqrt{5}$ vanishes identically.

::: {.theorem #thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge title="Three-Valued Carry Deficit Theorem, Integer Signed-Carry Identity, and Golden Two-Face Bridge" lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S1/Deficit/DeficitInteger.deficit_integer D5/S1/Deficit/Carry/GoldenCarryDeficitBridge.golden_carry_deficit_bridge"}
In the carry-deficit and golden-bridge modules, the following three arithmetic theorems hold for all natural addends $v_1, v_2 \in \mathbb{N}$:

1. **Three-Valued Closure of the Normalized Beta Deficit (`deficit_three_valued`)**: For all natural addends $v_1, v_2 \in \mathbb{N}$, the normalized beta deficit belongs to the three-element set $\{-1, 0, 1\}$:

   $$
   \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2) \;\in\; \{-1,\, 0,\, 1\}.
   $$

2. **Integrality and Signed-Carry Identity of the Deficit (`deficit_integer`)**: For every pair of natural addends $(v_1, v_2)$, the expansion and conjugate contraction deficits agree, their common value is an integer embedded in $\mathbb{R}$, and it equals the signed carry count (`carrySignedCount`) of the sum of their canonical raw digits.
3. **Golden Two-Face Carry-Deficit Bridge (`golden_carry_deficit_bridge`)**: For any rule index and pair of natural addends $(v_1, v_2)$, the interior adjacency coalescing and digit-doubling splitting identities hold on both golden faces, both face deficits agree with the signed carry integer, and their difference divided by $\sqrt{5}$ is identically zero.
:::

::: {.proof}
Parts 2 (`deficit_integer`) and 3 (`golden_carry_deficit_bridge`) follow the step-by-step rewrite reduction of the sum of two canonical Zeckendorf digit strings: because both the golden ratio $\varphi$ and its algebraic conjugate $\bar{\varphi} = -\varphi^{-1}$ satisfy $x^2 = x + 1$, every interior adjacency carry $F_k + F_{k+1} = F_{k+2}$ and every interior doubling split $2F_k = F_{k+1} + F_{k-2}$ preserves the polynomial evaluation identically on both faces, whereas each boundary carry resolution at the lowest Fibonacci indices contributes the exact same integer shift $\pm 1$ on both faces. Hence both face deficits equal the signed carry integer and their difference divided by $\sqrt{5}$ is zero. Part 1 (`deficit_three_valued`) bounds the boundary residual weight within the open interval whose integer points are strictly $\{-1, 0, 1\}$. The full proof is checked by the Lean kernel.
:::

---

## 5.2.3 Golden-Phase Trichotomy Classifier and Fixed-Modulus Indeterminacy of Carry Charge

What geometric invariant determines whether the signed carry count $c(v_1, v_2)$ takes the value $+1$, $0$, or $-1$? The theorem below proves that $c(v_1, v_2)$ is completely classified by a three-way threshold partition of the sum of the addends' golden phases (`carrySignedCount_phase_classifier`), while proving that **no fixed modulus $m \ge 2$ can ever determine the signed carry count from component-wise residue classes alone** (`carryCharge_not_determined_by_fixed_modulus`). Part 3 (`carrySignedCount_eq_beattyDeficit`) rewrites the signed carry count as the additive remainder of golden Beatty readings; it is the computational entry point to the first two parts, and it lets every deficit in the worked example below be rechecked with one line of floor arithmetic.

::: {.theorem #thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy title="Golden-Phase Trichotomy Classifier for Signed Carry Count, Fixed-Modulus Indeterminacy, and Beatty Representation" lean="D5/S1/Deficit/ChargedCarryPath.carrySignedCount_phase_classifier D5/S1/Deficit/ChargedCarryPath.carryCharge_not_determined_by_fixed_modulus D5/S1/Deficit/ChargedCarryPath.carrySignedCount_eq_beattyDeficit"}
In the charged carry-path module, the following three theorems hold:

1. **Golden-Phase Trichotomy Classifier (`carrySignedCount_phase_classifier`)**: For any two natural addends $v_1, v_2 \in \mathbb{N}$ with golden phases $\theta(v_1), \theta(v_2)$, the signed carry count $c(v_1, v_2) \in \{-1, 0, +1\}$ is uniquely classified by their phase sum $\theta(v_1) + \theta(v_2)$:

   - $c(v_1, v_2) = +1 \;\Longleftrightarrow\; \theta(v_1) + \theta(v_2) < \varphi^{-1}$;
   - $c(v_1, v_2) = 0 \;\Longleftrightarrow\; \varphi^{-1} \le \theta(v_1) + \theta(v_2) < \varphi$;
   - $c(v_1, v_2) = -1 \;\Longleftrightarrow\; \varphi \le \theta(v_1) + \theta(v_2)$.

2. **Indeterminacy of Signed Carry Charge by Any Fixed Modulus (`carryCharge_not_determined_by_fixed_modulus`)**: For every integer modulus $m \ge 2$, there exist two pairs of natural addends $(v_1, v_2)$ and $(v_1', v_2')$ that are congruent component by component modulo $m$ ($v_1 \equiv v_1' \pmod m$ and $v_2 \equiv v_2' \pmod m$) yet have distinct signed carry counts ($c(v_1, v_2) \neq c(v_1', v_2')$).
3. **Golden Beatty Representation of the Signed Carry Count (`carrySignedCount_eq_beattyDeficit`)**: For all $v_1, v_2 \in \mathbb{N}$, the signed carry count of the sum of the two canonical expansions equals the additive remainder of the Beatty readings:

   $$
   c(v_1, v_2) = s(v_1) + s(v_2) - s(v_1 + v_2), \qquad s(v) = \lfloor (v + 1)\varphi \rfloor - 1.
   $$
:::

::: {.proof}
Part 3 (`carrySignedCount_eq_beattyDeficit`) chains the integer deficit identity `deficit_integer` with the Beatty form of the deficit `deficit_eq_beattyDeficit`. Part 1 (`carrySignedCount_phase_classifier`) first uses part 3 to replace the signed carry count by the Beatty remainder and then does floor arithmetic: with $a_k = (v_k + 1)\varphi$ we have $a_1 + a_2 = (v_1 + v_2 + 1)\varphi + \varphi$, hence $c = \lfloor a_1 \rfloor + \lfloor a_2 \rfloor - \lfloor a_1 + a_2 - \varphi \rfloor - 1 = -\lfloor \theta(v_1) + \theta(v_2) - \varphi \rfloor - 1$. The phase sum lies in $[0, 2)$, and according to the thresholds $\varphi^{-1} = \varphi - 1$ and $\varphi$ this floor equals $-2$, $-1$, or $0$, giving $c = +1, 0, -1$. Part 2 (`carryCharge_not_determined_by_fixed_modulus`) uses the irrationality of $\varphi$: the golden phases of the multiples $mn$ of $m$ are dense in $(0, 1)$, so one can choose $n$ and $n'$ such that the phase sum of $(1, mn)$ is below $\varphi^{-1}$ while that of $(1, mn')$ lies in $[\varphi^{-1}, \varphi)$. The two pairs agree component by component modulo $m$, but their signed carry counts are $+1$ and $0$. The full proof is checked by the Lean kernel.
:::

This theorem explains why in classical calendrical astronomy and positional *shùshù*, no fixed-period stem-branch or Nine-Palace modular table (a modulo-$m$ congruence system) can stand alone without tracking accumulated fractional phase and cross-scale intercalation rules: a fixed modulus $m$ captures only local cyclic position, whereas the three-way partition of the phase sum relative to $\varphi^{-1}$ and $\varphi$ completely governs the ternary cross-scale carry charge.

---

## 5.2.4 Worked Audit: Nine-Palace Flying-Star Shifts and Three-Valued Carry Deficit across Lo Shu Addends

In the worked example below, we verify the Nine-Palace Flying-Star torus trajectory, check rectangular torus GCD period descent and the three-term lattice-returns recurrence, and compute the three-valued Zeckendorf carry deficit across representative pairs of Lo Shu palace numbers.

::: {.example #ex-xuan-ch05-s02-taiyi-nine-palace-flight-and-carry-deficit-audit title="Hand Audit of Nine-Palace Flying-Star Shifts, Rectangular Torus GCD Descent, and Three-Valued Carry Deficit on Lo Shu Numbers"}
1. **Nine-Palace Flying-Star Torus Shift (*Qīchì* $7$ Entering the Center, Forward Flight)**:
   Following [@def-xuan-ch05-s02-jiugong-torus-walk-and-golden-carry-deficit], clause (1), let star $k_0 = 7$ enter the Central Palace with forward flight $\varepsilon = +1$, shifting every Lo Shu entry by $+2$ modulo $9$ (in $\{1, \dots, 9\}$): the standard Lo Shu square `492 / 357 / 816` transforms into the Flying-Star chart `624 / 579 / 138` (Center becomes $7$, *Qián* $6$ becomes $8$, *Duì* $7$ becomes $9$, and *Gèn* $8$ wraps around modulo $9$ to $(8 + 2 - 1) \bmod 9 + 1 = 1$). On the mod-$9$ torus, all eight magic lines sum to $3 k_0 = 21 \equiv 3 \pmod 9$; in ordinary integer arithmetic, each wrap-around entry ($1$ and $2$, where raw sum $8+2=10$ or $9+2=11$ exceeds $9$) deducts a modular carry of $9$, splitting the eight integer line sums into $15 + 6 - 9 \times (\text{wrap count}) \in \{21, 12\}$. The wrapped entries lie on the top row, the middle column, the bottom row, the left column, and the anti-diagonal; the right column $4 + 9 + 8 = 21$ contains none.
2. **Rectangular Torus GCD Period Descent and Lattice-Returns Recurrence Audit**:

   - By [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers], clause (1), if a periodic decoration $F$ on the $10 \times 12$ stem-branch rectangular torus $\mathrm{ZMod}(10) \times \mathrm{ZMod}(12)$ is invariant under the main-diagonal reflection $(x, y) \mapsto (y, x)$, its horizontal period $10$ and vertical period $12$ both apply to each axis, descending its fundamental period lattice to the $g \times g$ square torus of side length $g = \gcd(10, 12) = 2$ (a $2 \times 2$ *Yin-Yang* parity checkerboard). On a $9 \times 5$ Nine-Palace-by-Five-Phase torus, because $\gcd(9, 5) = 1$, any axis-swapping invariant pattern collapses to a $1 \times 1$ constant.
   - By [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers], clause (2), on the common six-row torus kernel $\mathrm{sixTorus}$, whenever the target residue shift $(c - \mathrm{originalMap}_i(t)).\mathrm{val}$ is divisible by $g$, the translated modular fiber has exact cardinality $\frac{\mathrm{period}^2 \cdot g}{8640 \cdot r.e}$, and is empty otherwise.
   - By [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers], clause (3), the first four terms of the lattice-returns deviation sequence $a_n = 4^n - \binom{2n}{n}$ are:

     $$
     a_0 = 1 - 1 = 0,\qquad a_1 = 4 - 2 = 2,\qquad a_2 = 16 - 6 = 10,\qquad a_3 = 64 - 20 = 44.
     $$

     Substituting $n = 2$ into the recurrence gives $2 a_2 + 2(3 - 8)a_1 + 8(4 - 3)a_0 = 2(10) - 10(2) + 8(0) = 0$; substituting $n = 3$ gives $3 a_3 + 2(3 - 12)a_2 + 8(6 - 3)a_1 = 3(44) - 18(10) + 24(2) = 132 - 180 + 48 = 0$, verifying the identity.

3. **Three-Valued Carry Deficit Audit on Lo Shu Palace Pairs in the Zeckendorf Golden Base**:
   Writing the Lo Shu numbers in canonical non-adjacent Fibonacci weights $(F_2, F_3, F_4, F_5, F_6) = (1, 2, 3, 5, 8)$ gives $1 = F_2$, $2 = F_3$, $3 = F_4$, $4 = F_4 + F_2$, $5 = F_5$, $6 = F_5 + F_2$, $7 = F_5 + F_3$, $8 = F_6$, $9 = F_6 + F_2$. Under the golden weight $\beta$, internal adjacency merges $F_k + F_{k+1} \to F_{k+2}$ and internal doubling splits $2F_k \to F_{k+1} + F_{k-2}$ ($k \ge 4$) leave the value unchanged (since $\varphi^k + \varphi^{k+1} = \varphi^{k+2}$ and $2\varphi^k = \varphi^{k+1} + \varphi^{k-2}$); only the two bottom rules carry charge: $2F_2 \to F_3$ counts $+1$ ($2\varphi^2 - \varphi^3 = 1$) and $2F_3 \to F_4 + F_2$ counts $-1$ ($2\varphi^3 - \varphi^4 - \varphi^2 = -1$). On this basis we audit representative Lo Shu addend pairs (illustrating [@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge] and [@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy]); the last column is rechecked with the Beatty remainder of part 3 and the phase sum of part 1 (`NUM`):

   | Addend Pair $(v_1, v_2)$ | Canonical Zeckendorf Forms $(Z(v_1),\, Z(v_2))$ | Raw Superposition & Carry / Split Reduction | Canonical Sum $Z(v_1+v_2)$ | Charged Bottom Rules | Deficit $c$; Phase Sum $\theta(v_1) + \theta(v_2)$ |
   | :---: | :--- | :--- | :--- | :--- | :---: |
   | **$(2, 3)$** (*Kūn* $2 +$ *Zhèn* $3$) | $F_3 + F_4$ | Internal adjacency merge: $F_3 + F_4 \to F_5$ | $Z(5) = F_5$ | None | **$0$**; $\approx 1.326$ |
   | **$(1, 5)$** (*Kǎn* $1 +$ Center $5$) | $F_2 + F_5$ | Non-adjacent superposition, no rewriting | $Z(6) = F_5 + F_2$ | None | **$0$**; $\approx 0.944$ |
   | **$(3, 3)$** (*Zhèn* $3 +$ *Zhèn* $3$) | $F_4 + F_4 = 2F_4$ | Internal doubling split: $2F_4 \to F_5 + F_2$ | $Z(6) = F_5 + F_2$ | None | **$0$**; $\approx 0.944$ |
   | **$(4, 6)$** (*Xùn* $4 +$ *Qián* $6$) | $(F_4+F_2) + (F_5+F_2)$ | $2F_2 \to F_3$, $F_3 + F_4 \to F_5$, $2F_5 \to F_6 + F_3$ | $Z(10) = F_6 + F_3$ | $2F_2 \to F_3$ once | **$+1$**; $\approx 0.416$ |
   | **$(7, 8)$** (*Duì* $7 +$ *Gèn* $8$) | $(F_5+F_3) + F_6$ | Internal adjacency merge: $F_5 + F_6 \to F_7$ | $Z(15) = F_7 + F_3$ | None | **$0$**; $\approx 1.507$ |
   | **$(1, 1)$** (*Kǎn* $1 +$ *Kǎn* $1$) | $F_2 + F_2 = 2F_2$ | Bottom carry: $2F_2 \to F_3$ | $Z(2) = F_3$ | $2F_2 \to F_3$ once | **$+1$**; $\approx 0.472$ |
   | **$(2, 2)$** (*Kūn* $2 +$ *Kūn* $2$) | $F_3 + F_3 = 2F_3$ | Bottom split: $2F_3 \to F_4 + F_2$ | $Z(4) = F_4 + F_2$ | $2F_3 \to F_4 + F_2$ once | **$-1$**; $\approx 1.708$ |

   Take $(4, 6)$ as an example: the Beatty readings are $s(4) = \lfloor 5\varphi \rfloor - 1 = 7$, $s(6) = \lfloor 7\varphi \rfloor - 1 = 10$, and $s(10) = \lfloor 11\varphi \rfloor - 1 = 16$, with remainder $7 + 10 - 16 = 1$; the phase sum $0.090 + 0.326 \approx 0.416 < \varphi^{-1} \approx 0.618$ also gives $+1$. The pair $(7, 8)$, which makes up the Lo Shu magic constant $15 = F_7 + F_3$, shows that a merge contracting three raw weights into two still has deficit $0$ when it happens entirely inside the expansion; the sign of the deficit is decided only by the bottom rules, and for every choice of addends it stays in $\{-1, 0, +1\}$.
:::

::: {.remark #rem-xuan-ch05-s02-qianzaodu-calendrical-intercalation-and-torus-tilings title="Historical Notes: Taiyi Nine-Palace Tours, Calendrical Intercalation ('Surplus and Deficit'), and Torus Combinatorics"}
Zheng Xuan's Eastern Han commentary on the *Yiwei Qianzaodu* ("Taiyi descending through the Nine Palaces") and the Tang-dynasty *Dunjia* Nine-Palace flying-star tables represent the earliest piecewise-affine dynamical systems constructed on the finite two-dimensional torus $\mathrm{ZMod}(3) \times \mathrm{ZMod}(3)$ in Chinese mathematical history. Meanwhile, in classical astronomical calendars—from the Han *Taichu* calendar and Tang *Dayan* calendar to Guo Shoujing's Yuan-dynasty *Shoushi* calendar—fixed-modulus stem-branch torus stepping had to be coupled with cross-scale fractional remainder accumulation and intercalary adjustments (*yíngsuō xiāozhǎng*, triggering discrete $\{-1, 0, +1\}$ intercalary corrections). Together, [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers], [@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge], and [@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy] reveal the mathematical complementarity of these two regimes: fixed-modulus torus symmetry is governed by GCD period descent, whereas cross-scale carry charge—though provably undetermined by any single fixed modulus (`carryCharge_not_determined_by_fixed_modulus`)—is locked by its golden-phase thresholds into the three discrete values $\{-1, 0, +1\}$.
:::
