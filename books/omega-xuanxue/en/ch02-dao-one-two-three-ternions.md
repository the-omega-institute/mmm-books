# Chapter 2 Four Images, Eight Trigrams, and Sixty-Four Hexagrams: The Boolean Hypercube, Line-Change Hamming Shells, and Reversible XOR Triangle Maps

In the *Great Commentary* (*Xici Zhuan*), the *Yijing* formulates its structural hierarchy as the binary cascade "Taiji generates the Two Modes; the Two Modes generate the Four Images; the Four Images generate the Eight Trigrams," and adds that by stacking the Eight Trigrams upon one another (*yin er chong zhi*), the Sixty-Four Hexagrams are obtained. In the eleventh century, Shao Yong's *Huangji Jingshi* (*Book of Supreme World-Ordering Principles*) systematized this construction as the **"method of doubling"** (*jia yibei fa*: $1 \to 2 \to 4 \to 8 \to 16 \to 32 \to 64$), producing the Prior-to-Heaven (*Xiantian*) binary sequence and the square-and-circular diagrams of the sixty-four hexagrams.

Once Chapter 1 has shown that unique pointwise opposition rigidly identifies a single line's state space with the binary Boolean domain $\mathrm{Bool} \cong \mathbb{F}_2 = \{0, 1\}$, Shao Yong's doubling cascade acquires an exact algebraic setting: **finite-dimensional vector spaces and Boolean hypercubes over the binary field $\mathbb{F}_2$**. In this chapter, we formulate the Eight Trigrams on $\mathbb{F}_2^3$ and the Sixty-Four Hexagrams on $\mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$, analyze line-change Hamming shells and the classical *cuogua*, *zonggua*, and *hugua* operators, prove that a permutation is uniquely determined by its same-cycle orbit relation if and only if it is an involution ($t^2 = 1$), establish the period-three reversibility ($R^3 = \mathrm{id}$) and power-of-two characterization of Boolean XOR difference triangles, and prove the minimum spanning cardinality theorem for binary role spaces alongside two-color partition positivity.

---

## 2.1 The Yijing Hypercube $\mathbb{F}_2^6$, Classical Hexagram Operators, and Boolean XOR Triangles

Indexing the lines of a trigram or hexagram from bottom to top and encoding a broken Yin line (`--`) as $0$ and a solid Yang line (`---`) as $1$, every three-line trigram is a vertex $\boldsymbol{\alpha} = (\alpha_1, \alpha_2, \alpha_3) \in \mathbb{F}_2^3$ of the three-dimensional Boolean cube ($2^3 = 8$ trigrams), and every six-line hexagram is a vertex $x = (x_1, x_2, x_3, x_4, x_5, x_6) = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$ of the six-dimensional Boolean hypercube ($2^6 = 64$ hexagrams, with lower trigram $\boldsymbol{\alpha}$ and upper trigram $\boldsymbol{\beta}$).

Both the classical transformations of *Yijing* exegesis and the edge maps of iterated adjacent-XOR difference triangles admit transparent definitions over $\mathbb{F}_2$.

::: {#def-xuan-ch02-hexagram-hypercube-and-xor-triangle .definition title="The Yijing Boolean Hypercube, Classical Hexagram Operators, and the XOR-Triangle Right-Edge Map"}
Over the binary field $\mathbb{F}_2 = \mathrm{ZMod}\;2$ (or finite Boolean lists $\mathrm{List}\;\mathrm{Bool}$), we define five core combinatorial and algebraic structures:

1. **Line-Change Masks and Hamming Distance**: For a hexagram $x \in \mathbb{F}_2^6$ and a line-change mask $m \in \mathbb{F}_2^6$, the line-change translation is the bitwise exclusive-or $T_m(x) := x \oplus m$. The Hamming distance between two hexagrams $x, y \in \mathbb{F}_2^6$ is the number of differing lines $d_H(x, y) := \mathrm{wt}(x \oplus y) = \#\{i \in \{1,\dots,6\} \mid x_i \neq y_i\}$.
2. **Complement (*Cuogua*), Reversal (*Zonggua*), and Nuclear (*Hugua*) Operators**:
   - **Complement (*Cuogua*)** $C : \mathbb{F}_2^6 \to \mathbb{F}_2^6$: bitwise negation of all six lines, $C(x) := x \oplus (1,1,1,1,1,1)$;
   - **Reversal (*Zonggua*)** $Z : \mathbb{F}_2^6 \to \mathbb{F}_2^6$: top-to-bottom order reversal, $Z(x_1,x_2,x_3,x_4,x_5,x_6) := (x_6,x_5,x_4,x_3,x_2,x_1)$;
   - **Nuclear Projection (*Hugua*)** $H : \mathbb{F}_2^6 \to \mathbb{F}_2^6$: extracting lines 2--4 as the lower trigram and lines 3--5 as the upper trigram, $H(x_1,\dots,x_6) := (x_2,x_3,x_4,x_3,x_4,x_5)$.
3. **Same-Cycle Orbit Relation (`SameCycle`)**: For a permutation $t \in \mathrm{Perm}\,X$ on a state space $X$, two states $x, y \in X$ lie in the same cycle (`t.SameCycle x y`) if there exists an integer exponent $k \in \mathbb{Z}$ such that $t^k(x) = y$.
4. **Boolean XOR Difference Triangle and Right-Edge Map (`differences`, `leftEdge`, `rightEdge`)**: For a Boolean word $w = [b_0, b_1, \dots, b_{L-1}] \in \mathrm{List}\;\mathrm{Bool}$ of length $L$:
   - the first adjacent-XOR row is $\mathrm{differences}(w) := [b_0 \oplus b_1,\, b_1 \oplus b_2,\, \dots,\, b_{L-2} \oplus b_{L-1}]$ (of length $L-1$);
   - iterating `differences` down to the apex forms a triangular array of width $L$, and reading the right boundary from the top-right entry $b_{L-1}$ down to the apex defines the length-preserving **XOR-triangle right-edge map** $R(w) := \mathrm{rightEdge}(w) = \mathrm{leftEdge}\;L\;w.\mathrm{reverse}$.
5. **Decoded Right-Edge Value on Unpadded Binary Integers (`ValueOne.a`)**: For a positive natural number $n \ge 1$, let $\mathrm{sourceRow}(n) = n.\mathrm{bits}.\mathrm{reverse}$ be its unpadded most-significant-first binary word, and define the decoded natural number $a(n) := \mathrm{decode}\bigl(\mathrm{rightEdge}(\mathrm{sourceRow}\;n)\bigr)$ (OEIS sequence A334595).
:::

In the received *Zhouyi* sequence (*Xugua Zhuan*), the sixty-four hexagrams are grouped into thirty-two unordered pairs by inversion ($Z$) or, when a hexagram is palindromic ($Z(x)=x$), by complementation ($C$). Why does an undirected pairing partition uniquely determine the underlying transformation when the transformation is an involution ($t^2 = 1$), whereas cycles of length three or more cannot be uniquely recovered from their orbit partition? And when we form the adjacent-XOR difference triangle of a trigram or hexagram line sequence, what dynamical law governs its right-edge readout $R(w)$?

The following theorem resolves both questions in Lean 4.

::: {#thm-xuan-ch02-orbit-involution-and-xor-triangle-period .theorem lean="D5/S3/FiniteGroups/Partitions/OrbitSymmetryDynamics.orbit_relation_determines_iff D5/S3/Combinatorics/XorTriangle/ReversibleSideMap.rightEdge_cube D5/S3/Combinatorics/XorTriangle/ValueOne.result" title="Orbit-Relation Involution Rigidity, Period-Three Reversibility of XOR-Triangle Right Edges, and the Power-of-Two Value-One Criterion"}
In the permutation dynamics module `OrbitSymmetryDynamics` and the XOR-triangle combinatorics modules `ReversibleSideMap` and `ValueOne`, the following three theorems hold:

1. **Orbit Relation Determines the Permutation if and only if It Is an Involution (`orbit_relation_determines_iff`)**: For any permutation $t \in \mathrm{Perm}\,X$ on an arbitrary type $X$, the same-cycle equivalence relation `t.SameCycle` uniquely determines $t$ among all permutations of $X$ if and only if $t^2 = 1$:
   $$
   \bigl(\forall s \in \mathrm{Perm}\,X,\; (\forall x, y \in X,\; s.\mathrm{SameCycle}\;x\;y \leftrightarrow t.\mathrm{SameCycle}\;x\;y) \to s = t\bigr) \;\Longleftrightarrow\; t^2 = 1.
   $$
2. **Period-Three Reversibility of the Boolean XOR-Triangle Right-Edge Map (`rightEdge_cube`)**: For every finite Boolean list $w \in \mathrm{List}\;\mathrm{Bool}$ (including 3-bit trigrams and 6-bit hexagrams), applying the XOR-triangle right-edge map $R = \mathrm{rightEdge}$ three times recovers $w$ identically:
   $$
   \forall w \in \mathrm{List}\;\mathrm{Bool}, \qquad \mathrm{rightEdge}\bigl(\mathrm{rightEdge}\bigl(\mathrm{rightEdge}\;w\bigr)\bigr) = w \qquad \bigl(R^3 = \mathrm{id}\bigr).
   $$
   Consequently, $R$ is a bijection on $\{0,1\}^L$ at every fixed width $L$, with inverse $R^{-1} = R^2$.
3. **Power-of-Two Criterion for Right-Edge Value One (`ValueOne.result`)**: For every positive integer $n \ge 1$, the decoded integer value $a(n)$ of the XOR-triangle right edge of the unpadded binary digits of $n$ equals $1$ if and only if $n$ is a power of two:
   $$
   \forall n \ge 1, \qquad a(n) = 1 \;\Longleftrightarrow\; \exists k \in \mathbb{N},\; n = 2^k.
   $$
:::

::: proof
For item 1 (`orbit_relation_determines_iff`), if `t.SameCycle` uniquely determines $t$, then since $t^{-1}$ always has the same cycle relation as $t$ (`sameCycle_inv`), we obtain $t^{-1} = t$ and thus $t^2 = 1$; conversely, when $t^2 = 1$, every cycle has size at most $2$, namely $\{x, t(x)\}$, so any permutation $s$ with the exact same cycle relation must map $x$ to $t(x)$. For item 2 (`rightEdge_cube`), let $\mathrm{cell}(f, d, j)$ denote entry $j$ at depth $d$ of the XOR triangle and $\mathrm{turn}_n(f)(j) := \mathrm{cell}(f, j, n-j)$; induction on depth proves the barycentric rotation identity $\mathrm{cell}(\mathrm{turn}_n(f), a, b) = \mathrm{cell}(f, b, c)$ whenever $a+b+c=n$, so three turns carry the three sides of the XOR triangle once around ($3 \times 120^\circ = 360^\circ$) and restore $w$. For item 3 (`ValueOne.result`), injectivity of fixed-width `leftEdge` and `decode` together with the fixed-point evaluation on the binary words of $2^k$ shows that $a(n) = 1$ holds precisely when $n = 2^k$. The full proof is checked by the Lean kernel.
:::

Theorem `[@thm-xuan-ch02-orbit-involution-and-xor-triangle-period]` highlights a clean structural contrast on $\mathbb{F}_2^L$:

- **Mask Translations, *Cuogua*, and *Zonggua* Have Period 2**: Every fixed-mask line change $T_m(x) = x \oplus m$, the complement $C$, and the reversal $Z$ satisfy $t^2 = 1$. By `orbit_relation_determines_iff`, these involutions are precisely the transformations whose undirected pairing partitions lose zero dynamical information.
- **XOR-Triangle Boundary Readouts Have Period 3**: When we instead take iterated adjacent differences $b_j \oplus b_{j+1}$ across the lines of a trigram or hexagram and read off the right edge $R(w)$, the map $R$ acts as a $120^\circ$ rotation of the discrete XOR triangle and satisfies $R^3 = \mathrm{id}$. Furthermore, Item 3 singles out Shao Yong's doubling powers $n = 2^k \in \{1, 2, 4, 8, 16, 32, 64\}$ as the exact positive integers whose unpadded XOR-triangle right edge decodes to the unit value $a(2^k) = 1$.

::: {.viz src="hexagram-cube" preset="power" height="500"}
The binary reading $a(n)$. The rail runs $n$ from $1$ to $64$; the picture shows the XOR triangle of $n = 16 = 10000_2$. Its left edge is all $1$s and every other cell is $0$, so the right edge, read from the top-right corner to the apex, is $00001$ and reads back as $a(16) = 1$. In the strip of $64$ cells below, the cyan ones are the $n$ with $a(n) = 1$, exactly $1, 2, 4, 8, 16, 32, 64$. This is only an enumeration of $n \le 64$; the general case is item 3 of the theorem.
:::

---

## 2.2 Minimum Spanning Cardinality of Binary Roles and Two-Color Partition Positivity

Given a candidate family of binary operators or feature vectors $\mathrm{candidates} \subseteq V$ in a vector space $V$ over $\mathbb{F}_2 = \mathrm{ZMod}\;2$ (for instance, a family of line-change masks on $\mathbb{F}_2^6$), what is the smallest number of generators we can select from $\mathrm{candidates}$ while preserving its full $\mathbb{F}_2$-linear span? In parallel, when counting combinatorial partitions equipped with two binary colors, does the associated Andrews-El Bachraoui $q$-series maintain nonnegative coefficients at every degree?

The following theorem establishes both results formally.

::: {#thm-xuan-ch02-two-color-partition-and-binary-rank .theorem lean="D5/S3/Combinatorics/TwoColorPartition/AndrewsElBachraouiThree.result D5/S3/ConceptDynamics/LinearSufficiency/BinaryRoleMinimumCardinality.binary_role_minimum_cardinality" title="Minimum Spanning Binary Role Cardinality and Two-Color Partition Series Positivity"}
In the linear-sufficiency module `BinaryRoleMinimumCardinality` and the two-color partition module `AndrewsElBachraouiThree`, the following two theorems hold:

1. **Minimum Sufficient Binary Role Cardinality Equals Span Dimension (`binary_role_minimum_cardinality`)**: Let $V$ be any module (vector space) over $\mathbb{F}_2 = \mathrm{ZMod}\;2$ and let $\mathrm{candidates} \subseteq V$ be a candidate set of binary roles. Among all subfamilies $\mathrm{chosen} \subseteq \mathrm{candidates}$ that span the exact same $\mathbb{F}_2$-subspace ($\mathrm{span}_{\mathbb{F}_2}(\mathrm{chosen}) = \mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})$), the least cardinality (`IsLeast`) is the dimension (rank) of that span over $\mathbb{F}_2$:
   $$
   \min\bigl\{|\mathrm{chosen}| \;\big|\; \mathrm{chosen} \subseteq \mathrm{candidates} \;\wedge\; \mathrm{span}_{\mathbb{F}_2}(\mathrm{chosen}) = \mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})\bigr\} = \mathrm{rank}_{\mathbb{F}_2}\bigl(\mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})\bigr).
   $$
2. **Global Nonnegativity of the Two-Color Partition Series $D'(2,2,n)$ (`AndrewsElBachraouiThree.result`)**: For the Andrews-El Bachraoui two-color partition power series whose degree-$n$ truncation is $dTrunc(2,2,n) = \sum_{j=0}^n X^{2(2j+2)}\prod_{i=0}^n (1-X^{2j+4+2i})(1-X^{2j+6+2i})\,\mathrm{geom}(2j+3+2i)^2$, the degree-$n$ coefficient $D'(2,2,n) := \mathrm{dCoeff}\;2\;2\;n$ is nonnegative for every natural number $n \in \mathbb{N}$:
   $$
   \forall n \in \mathbb{N}, \qquad 0 \le \mathrm{dCoeff}\;2\;2\;n.
   $$
:::

::: proof
For item 1 (`binary_role_minimum_cardinality`), `exists_linearIndependent (ZMod 2) candidates` extracts a linearly independent subset $\mathrm{chosen} \subseteq \mathrm{candidates}$ with the same $\mathbb{F}_2$-span; `rank_span_set` proves that $|\mathrm{chosen}|$ equals the rank of the span, while `rank_span_le` proves that every spanning subset has cardinality at least that rank. For item 2 (`AndrewsElBachraouiThree.result`), applying the nilpotent $q$-binomial theorem and Heine's transformation in the quotient ring $\mathbb{Z}[[X]]/(X^{n+1})$ reduces $D'(2,2,n)$ to $(n + 3) - \mathrm{coeff}_n(P) - d(2n+5)$, where $d(2n+5)$ is the divisor count of $2n+5$ and $\mathrm{coeff}_n(P)$ counts same-parity pairs of triangular numbers summing to at most $n$; an analytic divisor-and-lattice bound settles all $n \ge 172$, and four finite `decide` blocks verify $0 \le n < 172$. The full proof is checked by the Lean kernel.
:::

Applied to the hexagram space $V = \mathbb{F}_2^6$ of dimension $6$, Item 1 of Theorem `[@thm-xuan-ch02-two-color-partition-and-binary-rank]` confirms that any family of line-change masks capable of generating all $2^6 = 64$ hexagrams from a reference hexagram must contain at least $\mathrm{rank}_{\mathbb{F}_2}(\mathbb{F}_2^6) = 6$ linearly independent masks. By contrast, the nuclear operator $H(x_1,\dots,x_6) = (x_2,x_3,x_4,x_3,x_4,x_5)$ is an $\mathbb{F}_2$-linear projection whose image depends only on the four inner bits $(x_2,x_3,x_4,x_5)$ and therefore has rank $4$ ($2^4 = 16$ nuclear hexagrams), while its square $H^2(x) = (x_3,x_4,x_3,x_4,x_3,x_4)$ has rank $2$, landing all sixty-four hexagrams on just $2^2 = 4$ hexagrams (*Qian* $111111$, *Kun* $000000$, *Jiji* $101010$, and *Weiji* $010101$), where *Qian* and *Kun* stay fixed and $H$ swaps *Jiji* and *Weiji*.

::: {.viz src="hexagram-cube" preset="nuclear" height="500"}
Iterating the nuclear map $H$. Sixty-four tokens start on their hexagrams; one application gathers them on the $16$ nuclear hexagrams, $4$ on each, and a second on Qián, Kūn, Jì Jì and Wèi Jì, $16$ on each. The picture is after the third application: Qián and Kūn stay, while the tokens of Jì Jì and Wèi Jì have changed places, so $H^3 \neq H^2$ but $H^4 = H^2$; on these four hexagrams $H$ has two fixed points and one $2$-cycle. The nuclear map has no Lean theorem here, and these counts are only the finite enumeration of the page.
:::

---

## 2.3 Worked Example: Pascal Hamming Shells and the $R^3 = \mathrm{id}$ Trigram XOR Table

We now perform an explicit hand audit of the two Hamming distance distributions on $\mathbb{F}_2^6$ and the complete action of the XOR-triangle right-edge map $R$ on all eight trigrams in $\mathbb{F}_2^3$.

::: {#ex-xuan-ch02-hamming-shells-and-three-line-xor-cube .example title="Pascal Hamming Shells of the 64 Hexagrams, Inter-Trigram Distances, and Complete Verification of R³ = id on All 8 Trigrams (NUM)"}
1. **Six-Bit Hamming Shells Relative to a Fixed Reference Hexagram**:
   In $\mathbb{F}_2^6$, the number of hexagrams at Hamming distance $k = d_H(x_0, x) \in \{0, 1, 2, 3, 4, 5, 6\}$ from any fixed reference hexagram $x_0$ (for example, *Qian* $111111$) is given by the sixth row of Pascal's triangle:
   $$
   \bigl(\binom{6}{0},\, \binom{6}{1},\, \binom{6}{2},\, \binom{6}{3},\, \binom{6}{4},\, \binom{6}{5},\, \binom{6}{6}\bigr) = (1,\, 6,\, 15,\, 20,\, 15,\, 6,\, 1), \qquad \sum_{k=0}^6 \binom{6}{k} = 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.
   $$
   Here $k=0$ is the base hexagram itself ($1$), $k=1$ is the single-line-change shell ($6$), $k=2$ is the two-line-change shell ($15$), $k=3$ is the equatorial three-line-change shell ($20$), and $k=6$ is the unique complement hexagram $C(x_0)$ ($1$).

2. **Three-Bit Inter-Trigram Hamming Distance Distribution Across Ordered Pairs $(\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^3 \times \mathbb{F}_2^3$**:
   If instead we measure the internal Hamming distance $h = d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \{0, 1, 2, 3\}$ between the lower trigram $\boldsymbol{\alpha}$ and the upper trigram $\boldsymbol{\beta}$ of each hexagram $x = (\boldsymbol{\alpha}, \boldsymbol{\beta})$, each of the $8$ choices of $\boldsymbol{\alpha}$ has $\binom{3}{h}$ upper partners $\boldsymbol{\beta}$ at distance $h$, giving the shell counts:
   $$
   N_h = 8\binom{3}{h} \;\Longrightarrow\; (N_0,\, N_1,\, N_2,\, N_3) = \bigl(8\binom{3}{0},\, 8\binom{3}{1},\, 8\binom{3}{2},\, 8\binom{3}{3}\bigr) = (8,\, 24,\, 24,\, 8), \qquad 8 + 24 + 24 + 8 = 64.
   $$
   The $N_0 = 8$ hexagrams with $\boldsymbol{\alpha} = \boldsymbol{\beta}$ are the eight doubled pure hexagrams (*ba chungua*), while the $N_3 = 8$ hexagrams with $\boldsymbol{\beta} = \boldsymbol{\alpha} \oplus 111$ are the eight antipodal-trigram hexagrams (such as *Tai*, *Pi*, *Jiji*, and *Weiji*).

3. **Explicit Formula and Complete 8-Trigram Audit of $R^3 = \mathrm{id}$ on $\mathbb{F}_2^3$**:
   For any 3-bit trigram word $w = [b_0, b_1, b_2] \in \mathbb{F}_2^3$, the three rows of its XOR difference triangle are:
   - Row 0 (top row, length 3): $[b_0,\; b_1,\; b_2]$;
   - Row 1 (first adjacent XOR, length 2): $[b_0 \oplus b_1,\; b_1 \oplus b_2]$;
   - Row 2 (apex, length 1): $[b_0 \oplus b_1 \oplus b_1 \oplus b_2] = [b_0 \oplus b_2]$ (since $b_1 \oplus b_1 = 0$ in $\mathbb{F}_2$).
   Reading the right boundary from top-right to apex gives the explicit linear formula for $R : \mathbb{F}_2^3 \to \mathbb{F}_2^3$:
   $$
   R(b_0, b_1, b_2) = \bigl(b_2,\; b_1 \oplus b_2,\; b_0 \oplus b_2\bigr).
   $$
   Applying $R$ a second and third time over $\mathbb{F}_2$ yields:
   $$
   \begin{aligned}
   R^2(b_0, b_1, b_2) &= R\bigl(b_2,\; b_1 \oplus b_2,\; b_0 \oplus b_2\bigr) = \bigl(b_0 \oplus b_2,\; (b_1 \oplus b_2) \oplus (b_0 \oplus b_2),\; b_2 \oplus (b_0 \oplus b_2)\bigr) = \bigl(b_0 \oplus b_2,\; b_0 \oplus b_1,\; b_0\bigr), \\
   R^3(b_0, b_1, b_2) &= R\bigl(b_0 \oplus b_2,\; b_0 \oplus b_1,\; b_0\bigr) = \bigl(b_0,\; (b_0 \oplus b_1) \oplus b_0,\; (b_0 \oplus b_2) \oplus b_0\bigr) = (b_0,\, b_1,\, b_2).
   \end{aligned}
   $$
   Evaluating $R$, $R^2$, and $R^3$ across all $8$ trigrams partitions $\mathbb{F}_2^3$ into two fixed points and two 3-cycles:

| Trigram $w = [b_0, b_1, b_2]$ | First Right Edge $R(w) = [b_2, b_1\oplus b_2, b_0\oplus b_2]$ | Second Right Edge $R^2(w) = [b_0\oplus b_2, b_0\oplus b_1, b_0]$ | Third Right Edge $R^3(w)$ | Orbit Period |
| :---: | :---: | :---: | :---: | :---: |
| **$000$ (*Kun*)** | $000$ (*Kun*) | $000$ (*Kun*) | $000$ (*Kun* ✓) | $1$ (fixed point) |
| **$010$ (*Kan*)** | $010$ (*Kan*) | $010$ (*Kan*) | $010$ (*Kan* ✓) | $1$ (fixed point) |
| **$001$ (*Gen*)** | $111$ (*Qian*) | $100$ (*Zhen*) | $001$ (*Gen* ✓) | $3$ (*Gen* $\to$ *Qian* $\to$ *Zhen* $\to$ *Gen*) |
| **$111$ (*Qian*)** | $100$ (*Zhen*) | $001$ (*Gen*) | $111$ (*Qian* ✓) | $3$ (*Qian* $\to$ *Zhen* $\to$ *Gen* $\to$ *Qian*) |
| **$100$ (*Zhen*)** | $001$ (*Gen*) | $111$ (*Qian*) | $100$ (*Zhen* ✓) | $3$ (*Zhen* $\to$ *Gen* $\to$ *Qian* $\to$ *Zhen*) |
| **$011$ (*Xun*)** | $101$ (*Li*) | $110$ (*Dui*) | $011$ (*Xun* ✓) | $3$ (*Xun* $\to$ *Li* $\to$ *Dui* $\to$ *Xun*) |
| **$101$ (*Li*)** | $110$ (*Dui*) | $011$ (*Xun*) | $101$ (*Li* ✓) | $3$ (*Li* $\to$ *Dui* $\to$ *Xun* $\to$ *Li*) |
| **$110$ (*Dui*)** | $011$ (*Xun*) | $101$ (*Li*) | $110$ (*Dui* ✓) | $3$ (*Dui* $\to$ *Xun* $\to$ *Li* $\to$ *Dui*) |

Likewise, for Shao Yong's powers of two $n = 2^k \in \{1, 2, 4, 8, 16, 32, 64\}$, the unpadded MSB binary word $10\cdots 0_2$ has right edge $0\cdots 01_2$ and decoded value $a(2^k) = 1$, whereas $n = 3 = 11_2$ has right edge $10_2$ and decoded value $a(3) = 2 \neq 1$, confirming Item 3 of Theorem `[@thm-xuan-ch02-orbit-involution-and-xor-triangle-period]`.
:::

::: {.viz src="hexagram-cube" preset="trigrams" height="500"}
The three-line case of the table. The picture shows the triangle of Gèn $001$, whose right edge reads $111$, Qián; each step of the rail turns the triangle by $120^\circ$ so that the right edge becomes the new top row: Gèn $\to$ Qián $\to$ Zhèn $\to$ Gèn, back after three turns. On the right are all the orbits of $R$ on the eight trigrams: Kūn $000$ and Kǎn $010$ are fixed, while Gèn, Qián, Zhèn and Xùn, Lí, Duì form two three-cycles. $R^2$ has the same orbits as $R$ yet is a different map: this is the case of item 1 of the theorem in which the orbits cannot determine a permutation that is not an involution.
:::

---

## 2.4 Structural Correspondence Table: Classical Yijing Categories and Boolean Combinatorics

| No. | Classical *Yijing* Image-Number Category | Boolean Hypercube & Combinatorial Object | Core Formula or Combinatorial Invariant | Lean 4 Frozen Theorem or Verification Anchor | Epistemic Tier |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **Method of Doubling (4 Images, 8 Trigrams, 64 Hexagrams)** | Boolean spaces $\mathbb{F}_2^2, \mathbb{F}_2^3, \mathbb{F}_2^6$ and power-of-two scales $n=2^k$ | $|\mathbb{F}_2^d| = 2^d$, $a(n) = 1 \Longleftrightarrow \exists k,\, n = 2^k$ | `XorTriangle/ValueOne.result` | `LEAN ✓` + `MODEL` |
| **2** | **Six-Line Generator Basis and Minimal Line Sufficiency** | Minimum spanning cardinality of a binary role subfamily in an $\mathbb{F}_2$-module | $\min|\mathrm{chosen}| = \mathrm{rank}_{\mathbb{F}_2}(\mathrm{span}\,\mathrm{candidates})$ | `binary_role_minimum_cardinality` | `LEAN ✓` + `MODEL` |
| **3** | **Complement (*Cuogua*) and Reversal (*Zonggua*) Pairings** | Order-two involutions $C^2 = Z^2 = \mathrm{id}$ on $\mathbb{F}_2^6$ | Same-cycle relation uniquely determines $t \Longleftrightarrow t^2 = 1$ | `orbit_relation_determines_iff` | `LEAN ✓` + `MODEL` |
| **4** | **Period-Three Reversibility of Difference Triangles** | Boolean XOR-triangle right-edge map $R = \mathrm{rightEdge}$ | $\forall w \in \mathrm{List}\;\mathrm{Bool},\; R(R(R(w))) = w$ | `ReversibleSideMap.rightEdge_cube` | `LEAN ✓` + `NUM` |
| **5** | **Line-Change Hamming Shells and Two-Color Partitions** | Pascal shells $\binom{6}{k}$ and two-color partition coefficients $D'(2,2,n)$ | $\sum_{k=0}^6 \binom{6}{k} = 64$, $\forall n,\, \mathrm{dCoeff}\;2\;2\;n \ge 0$ | `AndrewsElBachraouiThree.result` + Binomial expansion | `LEAN ✓` + `NUM` |

The line-change shells, the complement and reversal pairings and the difference triangles of the table can all be worked through in the full lab below: the cube scene shows the shells and the Qián palace of Jīng Fáng, the square scene the pairings and the nuclear map, and the triangle scene the three turns of the right edge and $a(n)$.

::: {.viz src="hexagram-cube" height="500"}
The full hexagram cube lab. The three scenes share one timeline, and the experiment cards on the left are the pictures cited in this chapter and in Sections 2.1 and 2.2; every number on the page comes from enumerating finite sets and is only a numerical demonstration, while the theorems rest on the frozen declarations listed on the right.
:::

::: {#rem-xuan-ch02-shaoyong-jingfang-and-boolean-cube .remark title="Historical Note: Jing Fang's Eight Palaces as Gray-Code Cosets and Shao Yong's Square Diagram on the Boolean Cube"}
Two of the most influential hexagram classification systems in Chinese history correspond directly to canonical structures on the six-dimensional Boolean hypercube $\mathbb{F}_2^6$:

1. **Jing Fang's Eight Palaces (*Bagong Guabian*, *Youhun*, and *Guihun*) as Coset Paths**: In the Western Han dynasty, Jing Fang partitioned the sixty-four hexagrams into eight palaces of eight hexagrams each. Starting from a pure doubled hexagram $x^{(0)} = (\boldsymbol{\alpha}, \boldsymbol{\alpha})$, the first five steps flip lines 1, 2, 3, 4, and 5 one by one (five single-bit Gray-code steps $d_H(x^{(t-1)}, x^{(t)}) = 1$). Because flipping line 6 would land on another pure doubled hexagram, step 6 steps back by flipping line 4 again to form the "Wandering Soul" (*youhun*) hexagram $x^{(6)}$, and step 7 flips all three lines of the lower trigram ($x^{(7)} = x^{(6)} \oplus (1,1,1,0,0,0)$) to form the "Returning Soul" (*guihun*) hexagram. The cumulative XOR masks from $x^{(0)}$ give one fixed set $D$ of $8$ offsets (including $0$), and each palace is the translate $(\boldsymbol{\alpha}, \boldsymbol{\alpha}) \oplus D$ by its pure hexagram. The $8$ offsets lie in $8$ different cosets of the diagonal subgroup $\Delta(\mathbb{F}_2^3)$ of pure doubled hexagrams, so $D$ is a set of coset representatives and the eight palaces tile all $64$ hexagrams without overlap. A palace is not itself a coset of $\Delta$; the $8$ hexagrams in the same generation position across the eight palaces form one coset.
2. **Shao Yong's Fuxi $8 \times 8$ Square Diagram as the Lexicographic Product $\mathbb{F}_2^3 \times \mathbb{F}_2^3$**: Shao Yong arranged the sixty-four hexagrams in an $8 \times 8$ grid indexed by the lower trigram $\boldsymbol{\alpha} \in \mathbb{F}_2^3$ and upper trigram $\boldsymbol{\beta} \in \mathbb{F}_2^3$ in binary lexicographic order. In this matrix, the main diagonal consists precisely of the $N_0 = 8$ pure hexagrams with inter-trigram Hamming distance $d_H(\boldsymbol{\alpha},\boldsymbol{\beta}) = 0$, while the anti-diagonal consists of the $N_3 = 8$ complement-trigram hexagrams with $d_H(\boldsymbol{\alpha},\boldsymbol{\beta}) = 3$. No speculative continuous physics is needed: the finite linear algebra and Hamming geometry of $\mathbb{F}_2^6$ account for both classical architectures completely.
:::

---

## 2.5 Subchapter Roadmap and Formal Extensions

To develop the graph theory, symmetry groups, and cellular dynamics of the six-dimensional Boolean hypercube $Q_6 \cong \mathbb{F}_2^6$ in full detail, this chapter branches into two specialized subchapters:

- **[2.1 Shao Yong's Binary Order and Sixty-Four Hexagrams: The Six-Dimensional Hypercube, Changing-Line Hamming Shells, and Distance](ch02-s01-six-dimensional-hypercube-and-hamming-shell-transitions.md)**: Examines Shao Yong's *Huangji Jingshi* binary ordering alongside the 1701--1703 Bouvet-Leibniz correspondence, formally proving the $n$-regularity of the hypercube graph (degree $6$ on $Q_6$), the total edge count $n \cdot 2^{n-1}$ ($192$ single-line-change edges on $Q_6$), single-flip adjacency, and the Yang-support symmetric-difference isomorphism (Theorem `[@thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip]`), followed by the component boundary direction identity, the partial open-shell $\mathbb{F}_2$-adjacency support formulas $|S|(n-|S|) + (|S|\bmod 2)$, and the even-quota criterion for direction-prescribed bipartite perfect matchings (Theorem `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`), with a full trajectory and *shi-ying* distance audit of Jing Fang's *Qian* Palace.
- **[2.2 Complement (Cuogua), Inversion (Zonggua), Nuclear Hexagrams, and Period-Three Reversible XOR Triangle Evolution](ch02-s02-cuogua-zonggua-klein-four-group-and-xor-triangles.md)**: Establishes coordinate-flip involutivity, pairwise flip commutativity, bitwise XOR mask translation involutivity, and single-step parity reversal (Theorem `[@thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution]`), classifies the orbits of the Klein four-group $V_4 = \{\mathrm{id}, C, Z, CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ underlying the King Wen sequence ($56$ non-palindromic hexagrams in $28$ *zonggua* pairs $+ 8$ palindromic hexagrams in $4$ *cuogua* pairs $= 64$ hexagrams in $32$ pairs), derives the nuclear projection contraction chain $64 \to 16 \to 4$ landing on *Qian*, *Kun*, *Jiji*, and *Weiji*, and applies the period-three XOR-triangle right-edge theorem (Theorem `[@thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex]`) to compute an explicit six-layer period-$3$ hexagram cycle.
