# Chapter 5 Nine Palaces Lo Shu, Torus Tilings, and Carry Deficit: Order-Three Magic Square Symmetries, Rectangular Torus GCD Descent, and Three-Valued Carry Deficit

> *"The meaning of the Nine Palaces is modeled on the sacred tortoise: two and four form the shoulders, six and eight form the feet, left three and right seven, wearing nine on the head and treading one underfoot, with five residing in the center."* — Zhen Luan (Northern Zhou), Commentary on *Memoir on Some Traditions of Mathematical Art* (*Shushu Jiyi*)

In the preceding four chapters, we established the atomic negation and orbit transversals of *Taiji* and *Yin-Yang*, the Boolean hypercube $\mathbb{F}_2^6$ and reversible XOR triangles of the eight trigrams and sixty-four hexagrams, the $\mathbb{Z}_5$ cyclic group and automorphism conjugacy of the Five Phases, and the skew-product period and Chinese Remainder erasure coding of the sexagenary calendar. When classical Chinese image-number learning (*xiàngshùxué*) projects the "pivot of Five" and the "eight directional sectors" onto a two-dimensional spatial grid, it produces the most celebrated combinatorial configuration of early Chinese mathematics: the **Nine Palaces Lo Shu** (*Jiǔgōng Luòshū*), the unique normal magic square of order three.

Surrounding the Lo Shu square and two-dimensional periodic grids, three fundamental questions in algebra and combinatorial design arise:

1. **Affine Decomposition over $\mathbb{F}_3^2$ and the Dihedral Symmetry Group $D_4$**: Why is the normal $3 \times 3$ magic square—centered at $5$ with all eight row, column, and main-diagonal sums equal to $15$—essentially unique up to rigid rotation and reflection (yielding exactly $8$ equivalent orientations)? When we identify the $3 \times 3$ grid with the finite affine plane $\mathbb{F}_3^2$, why does the symmetry group preserving the eight magic line sums reduce from the full affine group of $\mathbb{F}_3^2$ to the dihedral group $D_4$ of order $8$ (the Weyl group of type $B_2$)?
2. **Rectangular Torus GCD Period Descent and Type-$B_2$ Bruhat Hypercubes**: On a general two-dimensional periodic grid (a rectangular torus $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$), if a coloring or tiling admits an axis-swapping dihedral symmetry (a $90^\circ$ rotation or diagonal reflection), why must its period lattice descend rigidly to a square torus of side length $\gcd(n, m)$? And within the same dihedral group $D_4$ (the type-$B_2$ Coxeter system), why does a Bruhat interval isomorphic to a Boolean hypercube fail to admit an injective Elek magic-word parameterization?
3. **Carry Deficit and Long-Division Invariants across Scale Recurrences**: When discrete arithmetic moves from fixed-modulus periodic grids to cross-scale carry propagation and radix expansion, why is the normalized $\beta$-carry deficit of golden-base addition strictly confined to the three values $\{-1, 0, +1\}$, and what exact conservation identity governs the quotient prefix and remainder of long division in an arbitrary base?

This chapter integrates the orthogonal Latin-square decomposition of the Lo Shu magic square, the rectangular torus greatest-common-divisor descent theorem (`rectangular_torus_gcd_descent`), the type-$B_2$ Coxeter hypercube refutation of the Elek magic-word converse (`ElekMagicWordConverseRefutation.result`), the three-valued golden carry deficit theorem (`deficit_three_valued`), and the long-division quotient-remainder invariant (`long_division_invariant`), establishing the exact algebraic boundaries connecting classical Nine-Palaces combinatorics to modern discrete mathematics.

In the two specialized subchapters that follow, we develop these combinatorial and arithmetic structures in full detail. In [5.1 The Lo Shu Magic Square: Order-Three Magic Lines, the Order-Three Affine Plane, and Dihedral Symmetries](ch05-s01-luoshu-affine-plane-ag23-and-dihedral-symmetries.md), we establish the anchored ternary point-potential evaluation bijection and zero-sum collinearity criterion on $\operatorname{AG}(2,3)$ ([@thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line]), prove the cyclic-fiber lifted omission family theorem and the integral lifting-obstruction decomposition of the Nine-Palace affine plane matroid ([@thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction]), and connect four-cardinal Manhattan adjacency to eight-neighbor king adjacency via $45^\circ$ affine rotation duality and strong path products ([@thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product]). In [5.2 Nine-Palace Torus Stepping, Rectangular Torus Tiling GCD Descent, and the Three-Valued Carry Deficit Theorem](ch05-s02-torus-tiling-gcd-descent-and-three-valued-carry-deficit.md), we link Nine-Palace Flying-Star torus shifts to rectangular torus GCD descent, six-row common-kernel modular covering fibers, and lattice-walk return recurrences ([@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]), prove the three-valued carry deficit theorem, its exact integer signed-carry identity, and the two-face golden bridge ([@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge]), and establish the golden-phase trichotomy classifier alongside the fixed-modulus indeterminacy of carry charge ([@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy]).

---

## 5.1 The Nine Palaces Lo Shu and the Affine Plane $\mathbb{F}_3^2$: Orthogonal Latin Decomposition and $D_4$ Symmetries

In the *Mingtang* chapter of the *Da Dai Liji* (*Record of Rites by Dai the Elder*, "2-9-4, 7-5-3, 6-1-8") and Zhen Luan's commentary on the *Shushu Jiyi*, the integers $1$ through $9$ are arranged into the $3 \times 3$ Lo Shu matrix:

$$
\mathbf{L}_{\mathrm{LoShu}} = \begin{pmatrix} 4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6 \end{pmatrix}.
$$

This matrix exhibits three foundational algebraic properties:

1. **Central Pivot at $5$ and Antipodal Sum of $10$ (Central Inversion Anti-Symmetry)**: Indexing rows and columns by centered coordinates $i, j \in \{-1, 0, +1\} \cong \mathbb{F}_3$, the center cell is fixed at $L_{0,0} = 5$, and every pair of antipodal cells sums to $10 = 2 \times 5$:
   $$
   L_{i,j} + L_{-i,-j} = 10 \quad\Longleftrightarrow\quad (L_{i,j} - 5) + (L_{-i,-j} - 5) = 0.
   $$
   Equivalently, the centered deviation matrix $\Delta\mathbf{L} := \mathbf{L}_{\mathrm{LoShu}} - 5\mathbf{J}_3 = \begin{pmatrix}-1 & +4 & -3 \\ -2 & 0 & +2 \\ +3 & -4 & +1\end{pmatrix}$ is strictly skew-symmetric under the two-dimensional spatial inversion $(i, j) \mapsto (-i, -j)$.
2. **Base-$3$ Orthogonal Latin-Square Decomposition and $\mathbb{F}_3^2$ Affine Coding**: Subtracting $1$ from each entry converts the Lo Shu square into two-digit base-$3$ integers in $\{0, \dots, 8\}$ via $\mathbf{L}_{\mathrm{LoShu}} - \mathbf{J}_3 = 3\mathbf{A} + \mathbf{B}$, where both the high-digit matrix $\mathbf{A}$ and the low-digit matrix $\mathbf{B}$ take values in $\{0, 1, 2\} \cong \mathbb{F}_3$:
   $$
   \mathbf{L}_{\mathrm{LoShu}} - \mathbf{J}_3 = \begin{pmatrix} 3 & 8 & 1 \\ 2 & 4 & 6 \\ 7 & 0 & 5 \end{pmatrix} = 3\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 2 & 1 \\ 2 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix} = 3\mathbf{A} + \mathbf{B}.
   $$
   In centered coordinates $(i, j) \in \mathbb{F}_3^2$, the two digit matrices are given by orthogonal affine-linear functionals over $\mathbb{F}_3$: $A_{i,j} \equiv i - j + 1 \pmod 3$ and $B_{i,j} \equiv i + j + 1 \pmod 3$. Because $\det\begin{pmatrix}1 & -1 \\ 1 & 1\end{pmatrix} = 2 \equiv -1 \neq 0 \pmod 3$, the map $(i, j) \mapsto (A_{i,j}, B_{i,j})$ is an affine bijection $\mathbb{F}_3^2 \to \mathbb{F}_3^2$. Thus $\mathbf{A}$ and $\mathbf{B}$ form a pair of **mutually orthogonal Latin squares (a Graeco-Latin square)** of order $3$: every row and every column contains $\{0, 1, 2\}$ as a permutation (summing to $0 + 1 + 2 = 3$); on each of the two main diagonals one matrix is constantly $1$ while the other runs through $\{0, 1, 2\}$ (the main diagonal of $\mathbf{A}$ is $(1, 1, 1)$ and its anti-diagonal $(0, 1, 2)$, and the other way round for $\mathbf{B}$), so the digits there also sum to $3$, which forces all eight Lo Shu line sums to equal $3 \times 3 + 3 + 3 \times 1 = 15$. Furthermore, by the **Chinese Remainder Theorem bijection** (`chinese_remainder_bijective`) from Chapter 4, the ring isomorphism $\mathrm{ZMod}(15) \cong \mathrm{ZMod}(3) \times \mathrm{ZMod}(5)$ encodes the nine entries as distinct residue pairs while mapping the magic constant $15 \mapsto (0, 0)$ to simultaneous zero closure in both the mod-$3$ and mod-$5$ channels.
3. **Symmetry Breaking from the Affine Plane $\mathbb{F}_3^2$ to the Dihedral Group $D_4$**: Although the finite affine plane $\mathbb{F}_3^2$ possesses $12$ affine lines ($3$ rows, $3$ columns, $2$ main diagonals, and $4$ wrap-around broken diagonals), the $4$ wrap-around diagonals do not sum to $15$ under ordinary integer addition (they sum to $24$, $6$, $18$ and $12$: the two parallel to the main diagonal give $24$ and $6$, the two parallel to the anti-diagonal give $18$ and $12$). Consequently, any grid symmetry preserving the eight magic lines of sum $15$ cannot include non-trivial torus translations of $\mathbb{F}_3^2$; it must fix the central cell $(0, 0)$ and preserve the pair of main diagonals $\{i = j\} \cup \{i = -j\}$. This restricts the symmetry group of the Lo Shu square to the **dihedral group $D_4$ of order $8$** ($4$ rotations and $4$ reflections), which generates all $8$ orientation variants of the unique normal $3 \times 3$ magic square.

::: {.viz src="luoshu-torus" preset="luoshu" height="500"}
**With the window on 5, all eight lines sum to 15.** The Lo Shu $492 / 357 / 816$ repeats every $3$ cells over the plane; the amber $3 \times 3$ window is centred on $5$, and the cyan rows, columns and two diagonals all sum to $15$. Each line of the list on the right also gives $(\Sigma A, \Sigma B)$, the sums of the high and low digits when each number is written as $3A + B + 1$: all eight lines give $(3, 3)$, zero mod $3$, which is how the base-$3$ orthogonal Latin decomposition of item 2 looks on the eight lines.
:::

The table below summarizes the nine Lo Shu palaces, their Post-Heaven (*Hòutiān*) trigram correspondences, centered coordinates $(i, j)$, base-$3$ orthogonal Latin pairs $(A_{i,j}, B_{i,j}) \in \mathbb{F}_3^2$, and modulo-$15$ Chinese Remainder coordinates $(L \bmod 3, L \bmod 5)$:

| Lo Shu Number $L_{i,j}$ | Palace Direction & Post-Heaven Trigram | Centered Coord. $(i, j)$ | Deviation $L_{i,j}-5$ | Orthogonal Latin Pair $(A_{i,j}, B_{i,j})$ | Mod-15 CRT Pair $(L\bmod 3, L\bmod 5)$ | Antipodal Palace & Sum-to-10 Check |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **$1$** | North · *Kǎn* Palace (Water) | $(+1, 0)$ | $-4$ | $(0,\, 0)$ | $(1,\, 1)$ | Antipodal *Lí* $9$ ($1+9=10$) |
| **$2$** | Southwest · *Kūn* Palace (Earth) | $(-1, +1)$ | $-3$ | $(0,\, 1)$ | $(2,\, 2)$ | Antipodal *Gèn* $8$ ($2+8=10$) |
| **$3$** | East · *Zhèn* Palace (Wood) | $(0, -1)$ | $-2$ | $(0,\, 2)$ | $(0,\, 3)$ | Antipodal *Duì* $7$ ($3+7=10$) |
| **$4$** | Southeast · *Xùn* Palace (Wood) | $(-1, -1)$ | $-1$ | $(1,\, 0)$ | $(1,\, 4)$ | Antipodal *Qián* $6$ ($4+6=10$) |
| **$5$** | Center · Central Palace (Earth) | $(0, 0)$ | $0$ | $(1,\, 1)$ | $(2,\, 0)$ | Self-dual pivot ($5+5=10$) |
| **$6$** | Northwest · *Qián* Palace (Metal) | $(+1, +1)$ | $+1$ | $(1,\, 2)$ | $(0,\, 1)$ | Antipodal *Xùn* $4$ ($6+4=10$) |
| **$7$** | West · *Duì* Palace (Metal) | $(0, +1)$ | $+2$ | $(2,\, 0)$ | $(1,\, 2)$ | Antipodal *Zhèn* $3$ ($7+3=10$) |
| **$8$** | Northeast · *Gèn* Palace (Earth) | $(+1, -1)$ | $+3$ | $(2,\, 1)$ | $(2,\, 3)$ | Antipodal *Kūn* $2$ ($8+2=10$) |
| **$9$** | South · *Lí* Palace (Fire) | $(-1, 0)$ | $+4$ | $(2,\, 2)$ | $(0,\, 4)$ | Antipodal *Kǎn* $1$ ($9+1=10$) |

---

## 5.2 Rectangular Torus GCD Period Descent and the Type-$B_2$ Coxeter Hypercube Refutation

When we generalize the dihedral symmetries of the $3 \times 3$ grid to arbitrary two-dimensional periodic lattices and finite reflection groups (Coxeter groups), discrete geometry reveals two structural rigidity theorems:

- **Greatest-Common-Divisor (GCD) Period Descent on Rectangular Tori**: Suppose a planar coloring or tiling $F : \mathbb{Z} \times \mathbb{Z} \to T$ is lifted from an $n \times m$ rectangular torus $f : \mathrm{ZMod}(n) \times \mathrm{ZMod}(m) \to T$, so that $(n, 0)$ and $(0, m)$ are fundamental lattice periods. If $F$ is invariant (up to a color permutation $\rho : T \to T$ and lattice shifts) under any **axis-swapping dihedral right action** $a \in \mathrm{RightAction}$ (namely a $90^\circ$ rotation `r`, a $270^\circ$ rotation `r3`, or a diagonal reflection `rf`, `r3f`—precisely the four elements of $D_4$ that exchange the horizontal and vertical axes), then the horizontal period $n$ is transported onto the vertical axis while the vertical period $m$ is transported onto the horizontal axis. Because each coordinate axis is now periodic with respect to both $n$ and $m$, Bézout divisibility forces both axes to admit the greatest common divisor $g = \gcd(n, m)$ as a period, descending the entire pattern to a square torus of side length $g \times g$. In particular, if $\gcd(n, m) = 1$, any rectangular torus pattern admitting a $90^\circ$ rotational or diagonal reflectional symmetry collapses to a $1 \times 1$ constant pattern.
- **Type-$B_2$ Bruhat Hypercube Intervals and Refutation of the Elek Magic-Word Converse**: In Coxeter group theory, the dihedral group $D_4$ of order $8$ is the type-$B_2$ (or $I_2(4)$) Coxeter system generated by two simple reflections $s_0, s_1$ with $(s_0 s_1)^4 = 1$. Gábor Elek proved that if a Bruhat interval $[u, v]$ admits a "magic word" (a reduced word $Q$ for the top element $v$ whose Boolean subword masks parameterize $[u, v]$ bijectively and order-isomorphically), then $[u, v]$ is isomorphic as a poset to a Boolean hypercube. Does the **converse** hold—must every Bruhat interval isomorphic to a Boolean hypercube possess a magic word? In the type-$B_2 \cong D_4$ system, the Bruhat interval $[s_2, w_2]$ from $s_2 = s_0$ to the length-$3$ element $w_2 = s_0 s_1 s_0$ has cardinality $4$ and is order-isomorphic to the $2$-dimensional Boolean hypercube $\{0, 1\}^2$. Yet $w_2$ has a unique reduced word $Q = [0, 1, 0]$ of length $3$, and on this word the two distinct single-letter masks $[\mathrm{true}, \mathrm{false}, \mathrm{false}]$ and $[\mathrm{false}, \mathrm{false}, \mathrm{true}]$ both evaluate to the same bottom reflection $s_0$. This mask collision proves that $[s_2, w_2]$ admits no magic word, refuting the converse of Elek's theorem.

We formalize the Lo Shu affine Latin decomposition, rectangular torus tilings, and Coxeter magic-word intervals in the definition below, followed by the machine-verified theorem.

::: {#def-xuan-ch05-loshu-affine-plane-and-torus-tiling .definition title="Lo Shu Affine Latin Decomposition, Rectangular Torus Axis-Swapping Symmetries, and Coxeter Magic-Word Intervals"}
(**MODEL**) In two-dimensional periodic grid combinatorics and finite reflection group theory, we define three core structures:

1. **$\mathbb{F}_3^2$ Orthogonal Latin Decomposition of the Order-Three Lo Shu Square**: In centered coordinates $i, j \in \{-1, 0, +1\} \cong \mathbb{F}_3$, the Lo Shu matrix is defined by $L_{i,j} := 3 A_{i,j} + B_{i,j} + 1$, where $A_{i,j} = (i - j + 1) \bmod 3$ and $B_{i,j} = (i + j + 1) \bmod 3$ form a pair of mutually orthogonal Latin squares over $\mathbb{F}_3^2$, and the grid symmetry group preserving the eight magic lines (sum $S = 15$) is the dihedral group $D_4$ of order $8$.
2. **Planar Lift (`PlaneLift`) and Axis-Swapping Right Action (`RightAction`) on Rectangular Tori**: For positive integers $n, m > 0$ and a rectangular torus coloring $f : \mathrm{ZMod}(n) \to \mathrm{ZMod}(m) \to T$, its planar lift is $F(x, y) = f(x \bmod n, y \bmod m)$ with period lattice $\mathrm{Period}(F) := \{p \in \mathbb{Z}^2 : \forall z,\, F(z + p) = F(z)\}$. Each axis-swapping dihedral element $a \in \mathrm{RightAction} = \{\mathrm{r}, \mathrm{r3}, \mathrm{rf}, \mathrm{r3f}\}$ acts linearly on $\mathbb{Z}^2$ via $\mathrm{linear}(a)(x, y) = (\pm y, \pm x)$.
3. **Coxeter Bruhat Hypercube Intervals and Magic Words (`MagicFor`)**: In a Coxeter system $\mathrm{cs}$, a Bruhat interval $[u, w] = \{x : \mathrm{BruhatLE}(\mathrm{cs}, u, x) \wedge \mathrm{BruhatLE}(\mathrm{cs}, x, w)\}$ satisfies $\mathrm{IsHypercube}(\mathrm{cs}, u, w)$ if it is order-isomorphic to a Boolean power-set lattice; a reduced word $Q$ for $w$ satisfies $\mathrm{MagicFor}(\mathrm{cs}, u, w, Q)$ if its Boolean subword-retention masks map bijectively and order-isomorphically onto $[u, w]$.
:::

::: {#thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic .theorem lean="D5/S3/Combinatorics/TorusTilings/KageyKeehnRectangularTorus.rectangular_torus_gcd_descent D5/S3/FiniteGroups/CoxeterMagic/ElekMagicWordConverseRefutation.result" title="Rectangular Torus GCD Period Descent Theorem and Type-B₂ Refutation of the Elek Magic-Word Converse"}
In the torus-tiling combinatorics and finite Coxeter group modules, the following two theorems hold:

1. **Greatest-Common-Divisor Period Descent for Rectangular Torus Colorings (`rectangular_torus_gcd_descent`)**: Let $n, m > 0$, and let $F : \mathbb{Z} \times \mathbb{Z} \to T$ be the planar lift of a rectangular torus coloring $f : \mathrm{ZMod}(n) \to \mathrm{ZMod}(m) \to T$ (so that $\forall x, y,\, F(x, y) = f(x \bmod n, y \bmod m)$). If there exist an axis-swapping dihedral action $a \in \mathrm{RightAction}$, lattice translations $\mathrm{shift}, \mathrm{center} \in \mathbb{Z} \times \mathbb{Z}$, and a tile map $\rho : T \to T$ such that
   $$
   \forall z \in \mathbb{Z} \times \mathbb{Z},\qquad F\bigl(\mathrm{linear}(a)(z + \mathrm{shift}) + \mathrm{center}\bigr) = \rho(F(z)),
   $$
   then there exists a square-torus coloring $H : \mathrm{ZMod}(g) \to \mathrm{ZMod}(g) \to T$ of side length $g = \gcd(n, m) > 0$ such that $F$ is plane-equivalent to $\mathrm{PlaneLift}(H)$ ($\mathrm{PlaneEquivalent}(F, \mathrm{PlaneLift}(H))$).
2. **Type-$B_2$ Bruhat Hypercube Refutation of the Elek Magic-Word Converse (`ElekMagicWordConverseRefutation.result`)**: In the Cartan-origin ($\mathrm{CartanOrigin}$) Coxeter system $\mathrm{cs}_2$ of type $B_2 \cong I_2(4)$, the Bruhat interval $[s_2, w_2]$ (with $s_2 = s_0$ and $w_2 = s_0 s_1 s_0$) satisfies $\mathrm{BruhatLE}(\mathrm{cs}_2, s_2, w_2)$ and is isomorphic to a Boolean hypercube ($\mathrm{IsHypercube}(\mathrm{cs}_2, s_2, w_2)$), yet admits no reduced word $Q$ satisfying $\mathrm{MagicFor}(\mathrm{cs}_2, s_2, w_2, Q)$; hence the converse of Elek's magic-word theorem is false ($\neg\mathrm{claim}$).
:::

::: proof
For part 1, the lift hypothesis implies $((n, 0)) \in \mathrm{Period}(F)$ and $((0, m)) \in \mathrm{Period}(F)$. Using the invariance relation $F(\mathrm{linear}(a)(z + \mathrm{shift}) + \mathrm{center}) = \rho(F(z))$ together with the additivity and surjectivity of $\mathrm{linear}(a)$, any period vector $p \in \mathrm{Period}(F)$ is transported to $\mathrm{linear}(a)(p) \in \mathrm{Period}(F)$ (`transport_period`). Because $a \in \mathrm{RightAction}$ swaps the two coordinate axes up to signs, $((n, 0))$ is transported to $((0, n)) \in \mathrm{Period}(F)$ and $((0, m))$ is transported to $((m, 0)) \in \mathrm{Period}(F)$. Since the period lattice is closed under integer linear combinations, having both $n$ and $m$ as periods along each axis implies that $g = \gcd(n, m)$ is a period along both axes: $((g, 0)) \in \mathrm{Period}(F)$ and $((0, g)) \in \mathrm{Period}(F)$ (`gcd_axis_periods`). Thus $F$ descends through the quotient $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$ to a square-torus coloring $H$. For part 2, in the dihedral realization of $I_2(4)$, $w_2 = s_0 s_1 s_0$ is shown to have Coxeter length $3$ and the unique reduced word $Q = [0, 1, 0]$ (`length_and_unique_reduced`). The $4$-element Bruhat interval $[s_2, w_2] = \{s_0,\, s_0 s_1,\, s_1 s_0,\, s_0 s_1 s_0\}$ is verified to be order-isomorphic to the $2$-cube $\mathcal{P}(\mathrm{Fin}\,2)$ (`b2Cube_order`), but on the unique reduced word $[0, 1, 0]$ the two distinct masks $[\mathrm{true}, \mathrm{false}, \mathrm{false}]$ and $[\mathrm{false}, \mathrm{false}, \mathrm{true}]$ collide at $s_0$ (`collision`), ruling out any magic word. The full proof is checked by the Lean kernel.
:::

::: {.viz src="luoshu-torus" preset="coprime" height="500"}
**$9 \times 5$: one colour left.** First an arbitrary four-colour pattern with horizontal period $9$ and vertical period $5$ is drawn on the plane; then it is required to be symmetric under the diagonal mirror $(x, y) \mapsto (y, x)$ (the dashed axis). The symmetry turns the horizontal period into a vertical one and the vertical period into a horizontal one, and each step of Euclid's chain $9 \to 5 \to 4 \to 1$ is again a period both ways; since $\gcd(9, 5) = 1$, the symmetric pattern is forced to a single colour (one class on the $45 \times 45$ torus), the square torus of side $g = \gcd(n, m) = 1$ in part 1.
:::

---

## 5.3 Three-Valued Carry Deficit in Golden Addition and the Long-Division Quotient-Remainder Invariant

Alongside fixed-modulus periodic grids, classical Chinese mathematical astronomy and *shùshù* rely on two cross-scale arithmetic processes: carry/borrow propagation across adjacent scale levels ("diminishing the excess to replenish the deficit") and long division with periodic remainders (used to track fractional intercalary remainders across calendrical epochs).

In our formalized arithmetic modules, these two mechanisms obey exact conservation theorems:

1. **Three-Valued Carry Deficit in Zeckendorf Golden Addition (`deficit_three_valued`)**: In canonical non-adjacent Fibonacci representation (Zeckendorf coding over the golden base $\beta^2 = \beta + 1$ with discriminant $\Delta = 5$, where no two consecutive Fibonacci places may both be $1$), every natural number $v \in \mathbb{N}$ has a unique representation. When two natural numbers $v_1, v_2 \in \mathbb{N}$ are added and restored to canonical non-adjacent form via upward carry coalescing ($F_k + F_{k+1} = F_{k+2}$) and double-digit splitting ($2 F_k = F_{k+1} + F_{k-2}$), carry waves can propagate bidirectionally across arbitrarily many digits. Remarkably, the **normalized $\beta$-carry deficit $\mathrm{deficit}(v_1, v_2)$ takes values exclusively in the three-element set $\{-1, 0, +1\}$** for all $v_1, v_2 \in \mathbb{N}$. This ternary bound proves that scale-recurrent addition in the golden base has a built-in homeostatic ceiling: a single interaction can coalesce by $-1$, balance at $0$, or split by $+1$, never diverging to $\pm 2$ or beyond.
2. **Exact Quotient-Prefix and Remainder Conservation in Long Division (`long_division_invariant`)**: For any radix $b \in \mathbb{N}$, dividend $p \in \mathbb{N}$, divisor $q \in \mathbb{N}$, and step count $n \in \mathbb{N}$, the $n$-step quotient prefix $\mathrm{longDivisionPrefix}(b, p, q, n)$ and the $n$-th remainder $\mathrm{remainder}(b, p, q, n)$ satisfy the exact Euclidean decomposition identity:
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
   At each step $n \to n + 1$, the previous remainder $r_n$ is scaled by the radix $b$ and split via Euclidean division into the next quotient digit $d_{n+1} = \lfloor b r_n / q \rfloor$ and the next remainder $r_{n+1} = (b r_n) \bmod q$, preserving the scaled dividend $b^n p$ without loss.

::: {#thm-xuan-ch05-three-valued-carry-deficit-and-division .theorem lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant" title="Three-Valued Golden Carry Deficit Law and Long-Division Quotient-Remainder Invariant"}
In the carry-deficit and repeating-decimal arithmetic modules, the following two invariant theorems hold:

1. **Ternary Closure of the Golden Carry Deficit (`deficit_three_valued`)**: For every pair of natural numbers $v_1, v_2 \in \mathbb{N}$, the normalized golden-addition carry deficit $\mathrm{deficit}(v_1, v_2) \in \mathbb{Z}$ takes values exclusively in $\{-1, 0, 1\}$:
   $$
   \forall\, v_1, v_2 \in \mathbb{N},\qquad \mathrm{deficit}(v_1, v_2) = -1 \;\lor\; \mathrm{deficit}(v_1, v_2) = 0 \;\lor\; \mathrm{deficit}(v_1, v_2) = 1.
   $$
2. **Long-Division Prefix-Remainder Conservation Invariant (`long_division_invariant`)**: For every radix $b \in \mathbb{N}$, dividend $p \in \mathbb{N}$, divisor $q \in \mathbb{N}$, and step count $n \in \mathbb{N}$, the $n$-step quotient prefix $\mathrm{longDivisionPrefix}(b, p, q, n)$ and the $n$-th remainder $\mathrm{remainder}(b, p, q, n)$ satisfy:
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
:::

::: proof
For part 1, the normalization of the sum of two Zeckendorf representations in the golden base $\beta$ is analyzed through a finite-state carry transducer: every internal carry reduction preserves $\beta$-weight identically, while the boundary truncation at the lowest Fibonacci indices absorbs a residual weight strictly bounded within $(-\beta^2, \beta^2)$, whose integer image restricts the normalized deficit to $\{-1, 0, 1\}$. For part 2, we proceed by induction on $n \in \mathbb{N}$: at $n = 0$, $\mathrm{longDivisionPrefix}(b, p, q, 0) = 0$ and $\mathrm{remainder}(b, p, q, 0) = p$, so $q \cdot 0 + p = b^0 \cdot p$; assuming $q P_n + r_n = b^n p$ at step $n$, the recursive definitions $P_{n+1} = b P_n + (b r_n) / q$ and $r_{n+1} = (b r_n) \bmod q$ combine with Euclidean division $q \cdot ((b r_n) / q) + (b r_n) \bmod q = b r_n$ to yield $q P_{n+1} + r_{n+1} = b(q P_n + r_n) = b^{n+1} p$. The full proof is checked by the Lean kernel.
:::

---

## 5.4 Worked Audit and Historical Positioning: Lo Shu Eight-Line Verification, Broken-Diagonal Asymmetry, and Long-Division Cycles

The worked example below performs a complete hand calculation verifying all $8$ magic line sums and $4$ antipodal pairs of the Lo Shu square, its base-$3$ orthogonal Latin-square decomposition over $\mathbb{F}_3^2$, the broken-diagonal sum discrepancy ($24 \neq 15$) that restricts its symmetry group to $D_4$, and the long-division invariant across Lo Shu palace divisors.

::: {#ex-xuan-ch05-loshu-eight-lines-and-f3-decomposition .example title="Hand Audit of Lo Shu Eight-Line Sums, F₃² Orthogonal Latin Decomposition, Broken-Diagonal Symmetry Breaking, and Long-Division Invariants"}
1. **Verification of the $8$ Magic Lines (Sum $= 15$) and $4$ Antipodal Pairs (Sum $= 10$)**:
   For the Lo Shu matrix $\mathbf{L}_{\mathrm{LoShu}} = \begin{pmatrix}4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6\end{pmatrix}$:
   - **Three row sums**: Row 1: $4 + 9 + 2 = 15$; Row 2: $3 + 5 + 7 = 15$; Row 3: $8 + 1 + 6 = 15$.
   - **Three column sums**: Column 1: $4 + 3 + 8 = 15$; Column 2: $9 + 5 + 1 = 15$; Column 3: $2 + 7 + 6 = 15$.
   - **Two main diagonal sums**: Main diagonal (*Xùn* $4 \to$ Center $5 \to$ *Qián* $6$): $4 + 5 + 6 = 15$; anti-diagonal (*Kūn* $2 \to$ Center $5 \to$ *Gèn* $8$): $2 + 5 + 8 = 15$.
   - **Four antipodal pairs through the center**: *Kǎn* $1 +$ *Lí* $9 = 10$; *Zhèn* $3 +$ *Duì* $7 = 10$; *Kūn* $2 +$ *Gèn* $8 = 10$; *Xùn* $4 +$ *Qián* $6 = 10$; self-dual center $5 + 5 = 10$.
2. **Base-$3$ Orthogonal Latin Decomposition $\mathbf{L}_{\mathrm{LoShu}} - \mathbf{J}_3 = 3\mathbf{A} + \mathbf{B}$ and Wrap-Around Broken-Diagonal Symmetry Breaking (Why the Symmetry Group is $D_4$ Rather Than $\mathbb{F}_3^2 \rtimes \mathrm{GL}_2(\mathbb{F}_3)$)**:
   - Pairing the entries of the high-digit Latin square $\mathbf{A} = \begin{pmatrix}1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1\end{pmatrix}$ and low-digit Latin square $\mathbf{B} = \begin{pmatrix}0 & 2 & 1 \\ 2 & 1 & 0 \\ 1 & 0 & 2\end{pmatrix}$ cell-by-cell yields:
     $$
     (\mathbf{A}, \mathbf{B}) = \begin{pmatrix} (1,0) & (2,2) & (0,1) \\ (0,2) & (1,1) & (2,0) \\ (2,1) & (0,0) & (1,2) \end{pmatrix},
     $$
     which exhausts all $3 \times 3 = 9$ ordered pairs of $\mathbb{F}_3 \times \mathbb{F}_3$ without repetition, confirming that $\mathbf{A} \perp \mathbf{B}$ are mutually orthogonal Latin squares.
   - Now inspect the $4$ **wrap-around broken diagonals** of the torus $\mathbb{F}_3^2$ that do not pass through the center cell $(1, 1)$ (using $0$-based indices). Along the broken diagonal $(0, 1) \to (1, 2) \to (2, 0)$ (carrying Lo Shu entries $9, 7, 8$), the low-digit matrix $\mathbf{B}$ takes distinct values $(2, 0, 1)$ (summing to $3$), but the high-digit matrix $\mathbf{A}$ is constant along the direction $i - j \equiv 2 \pmod 3$, taking $(2, 2, 2)$ (summing to $6 \neq 3$). Hence the integer sum along this wrapped diagonal is:
     $$
     9 + 7 + 8 = 3 \times (2 + 2 + 2) + (2 + 0 + 1) + 3 = 18 + 3 + 3 = 24 \neq 15,
     $$
     whereas the parallel wrapped diagonal $(1, 0) \to (2, 1) \to (0, 2)$ (entries $3, 1, 2$) has $\mathbf{A}$-entries $(0, 0, 0)$ and sums to $3 + 1 + 2 = 6 \neq 15$. Similarly, the two anti-diagonal wrapped lines sum to $9 + 3 + 6 = 18 \neq 15$ and $7 + 1 + 4 = 12 \neq 15$. Because these $4$ wrapped diagonals fail to sum to $15$ in $\mathbb{Z}$, no non-trivial torus translation of $\mathbb{F}_3^2$ preserves the magic line sums, locking the magic-line symmetry group at the dihedral group $D_4$ of order $8$.
3. **Hand Verification of the Long-Division Invariant for the Lo Shu Palace Divisor $q = 7$ in Base $b = 10$**:
   Applying [@thm-xuan-ch05-three-valued-carry-deficit-and-division] part 2 with $b = 10$, $p = 1$, and $q = 7$ (the West *Duì* palace, coprime to $10$):
   - $n = 1$: $\mathrm{Prefix}_1 = \lfloor 10 / 7 \rfloor = 1$, $r_1 = 3$ (*Zhèn* palace), $7 \times 1 + 3 = 10 = 10^1 \times 1$;
   - $n = 2$: $\mathrm{Prefix}_2 = \lfloor 100 / 7 \rfloor = 14$, $r_2 = 2$ (*Kūn* palace), $7 \times 14 + 2 = 100 = 10^2 \times 1$;
   - $n = 3$: $\mathrm{Prefix}_3 = \lfloor 1000 / 7 \rfloor = 142$, $r_3 = 6$ (*Qián* palace), $7 \times 142 + 6 = 1000 = 10^3 \times 1$;
   - $n = 6$: $\mathrm{Prefix}_6 = 142{,}857$, $r_6 = 1$ (returning to *Kǎn* palace $1$), $7 \times 142857 + 1 = 1{,}000{,}000 = 10^6 \times 1$, tracing out the $6$-cycle $(1, 3, 2, 6, 4, 5)$ across the Lo Shu palaces.
:::

::: {.viz src="luoshu-torus" preset="shift" height="500"}
**Window on 9: the diagonals are no longer 15.** Move the window centre to $9$ (book coordinates $(i, j) = (1, 0)$) and the window reads $816 / 492 / 357$: the cyan rows and columns still give $15$, but the magenta diagonals give $8 + 9 + 7 = 24$ and $6 + 9 + 3 = 18$. They are exactly two wrap-around broken diagonals of the original window, with the sums $24$ and $18$ found in item 2; their $(\Sigma A, \Sigma B)$ on the right are $(6, 3)$ and $(3, 6)$, still zero mod $3$.
:::

::: {#rem-xuan-ch05-hetu-loshu-and-combinatorial-design .remark title="Historical Notes: Mingtang Nine Halls, Yang Hui's Magic Squares, and Euler's Graeco-Latin Designs"}
The earliest extant textual records of the Nine Palaces Lo Shu appear in the *Mingtang* chapter of the *Da Dai Liji* ("2-9-4, 7-5-3, 6-1-8") and the medical classic *Lingshu* (*Nine Palaces and Eight Winds*), followed by Zheng Xuan's Eastern Han commentary on the *Yiwei Qianzaodu* ("Taiyi descending through the Nine Palaces") and Zhen Luan's Northern Zhou mnemonic verse in the *Shushu Jiyi*. In 1275 CE, the Southern Song mathematician Yang Hui published *Xugu Zhaiqi Suanfa* (*Continuation of Ancient Mathematical Methods for Elucidating the Strange*), coining the mathematical term *zònghéngtú* ("row-column diagrams"), giving an explicit constructive algorithm for the Lo Shu square ("arrange the nine numbers obliquely, exchange top and bottom, swap left and right, project the four corners outward"), and constructing magic squares of orders four through ten. Five centuries later, Leonhard Euler (1782) initiated the theory of mutually orthogonal Latin squares (Graeco-Latin squares), establishing the affine plane $\mathbb{F}_3^2$ as the prototype of combinatorial block designs. Together, [@thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic] and [@thm-xuan-ch05-three-valued-carry-deficit-and-division] situate the classical Nine Palaces tradition within the modern formal theory of torus tilings, Coxeter Bruhat intervals, and bounded-deficit scale arithmetic.
:::

The twelve lines, the eight magic squares and the torus period descent of this chapter can all be tried in the full lab below: the lines scene moves the window to any cell of the plane you click, the eight-squares scene searches all $9!$ arrangements, and the torus scene changes the two periods $n, m$ and switches between the four axis-swapping symmetries.

::: {.viz src="luoshu-torus" height="500"}
The full lab of the Lo Shu torus. The three scenes share one rail, and the experiment cards on the left are the figures cited in this chapter and in Sections 5.1 and 5.2; every number on the page is computed by enumerating the $3 \times 3$ window, the $9!$ arrangements and the cells of the torus, a numerical illustration only, while the theorems rest on the frozen declarations listed on the right.
:::
