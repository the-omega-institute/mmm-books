# 2.2 Complement (Cuogua), Inversion (Zonggua), Nuclear Hexagrams, and Period-Three Reversible XOR Triangle Evolution

The received King Wen sequence of the sixty-four hexagrams---interpreted sequentially in the *Xugua Zhuan* (*Sequence of the Hexagrams*) and contrasted in pairs in the *Zagua Zhuan* (*Miscellaneous Notes on the Hexagrams*: "*Qian* is firm, *Kun* is yielding; *Bi* is joy, *Shi* is sorrow...")---is organized around a strict combinatorial pairing law. Tang commentarial scholarship (Kong Yingda's *Zhouyi Zhengyi*) summarized this architecture by the maxim **"paired two by two, if not inverted then complemented"** (*er er xiang ou, fei fu ji bian*), and the Ming scholar Lai Zhide (*Zhouyi Jizhu*) codified its operators as **complement** (*cuogua*, flipping the polarity of all six lines) and **inversion** (*zonggua*, turning the hexagram upside down). Across the thirty-two pairs of the received *Zhouyi*, the $56$ non-palindromic hexagrams that change under vertical inversion are grouped into $28$ *zonggua* pairs, while the $8$ palindromic hexagrams that are invariant under vertical inversion (*Qian*, *Kun*, *Yi*, *Daguo*, *Kan*, *Li*, *Zhongfu*, and *Xiaoguo*) are grouped into $4$ *cuogua* pairs, giving $56 + 8 = 64$ hexagrams in $28 + 4 = 32$ pairs.

Alongside complement and inversion, the *Xici Xia* remarks that "to bring together the qualities of things and discern right and wrong, nothing is complete without the middle lines," giving rise to the Han-dynasty theory of **nuclear hexagrams** (*hugua* or *jiaohugua*): discarding lines 1 and 6, one extracts lines 2--4 as a new lower trigram and lines 3--5 as a new upper trigram. Whereas *cuogua* and *zonggua* generate a group of isometric symmetries on the six-dimensional hypercube $Q_6 = \mathbb{F}_2^6$, nuclear extraction and iterated adjacent-XOR difference triangles represent two contrasting algebraic dynamics on $\mathbb{F}_2^6$: nuclear extraction is a rank-contracting linear projection ($64 \to 16 \to 4$), while the XOR-triangle right-edge map is a reversible linear bijection of exact period $3$ ($R^3 = \mathrm{id}$).

In this section, combining the formal modules `BalancedCriticalSpectrum`, `BalancedCubeGirth`, `BinaryCubeSwapConjugation`, `EightCubeBits`, `ReversibleSideMap`, and `ValueOne`, we establish the Klein four-group $V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ orbit classification ($56 + 8 = 64$), the four-hexagram attracting set of nuclear hexagrams (by hand computation), and the period-three reversible evolution of six-line XOR triangles.

---

## 2.2.1 Formal Definitions: Mask Translations, the Klein Four-Group $V_4$, the Nuclear Operator $H$, and XOR Triangles

We first define the coordinate-flip, translation, group-action, nuclear-projection, and XOR-triangle operators on the Boolean hypercube $Q_n = (\mathrm{Fin}\;n \to \mathrm{Bool}) \cong \mathbb{F}_2^n$ and finite Boolean lists $\mathrm{List}\;\mathrm{Bool}$.

::: {#def-xuan-ch02-s02-klein-four-action-and-nuclear-contraction .definition title="XOR Mask Translations, the Cuogua-Zonggua Klein Four-Group V₄, King Wen Pairing, Nuclear Projection, and XOR-Triangle Rotation"}
On the Boolean hypercube $Q_n \cong \mathbb{F}_2^n$ (specifically $n = 6$ for hexagrams) and Boolean words $\mathrm{List}\;\mathrm{Bool}$, we define five algebraic structures:

1. **XOR Mask Translation and Coordinate Flips (`translate`, `flip`, and `toggle`)**: For a fixed mask $t \in Q_n$, the bitwise XOR translation operator is $\mathrm{translate}(t)(x) := t \oplus x$ (coordinatewise `bxor`); for a coordinate $i \in \mathrm{Fin}\;n$, the single-bit flip is $\mathrm{flip}(x, i)$ (denoted $\mathrm{toggle}(x, i)$ on the concrete cube `EightCubeBits`, with modulo-$2$ Hamming parity readout $\mathrm{parity}(x) \in \mathrm{ZMod}\;2$).
2. **The Complement ($C$), Inversion ($Z$), and Klein Four-Group $V_4$**: On $\mathbb{F}_2^6$, the **complement (*cuogua*) operator** is $C(x) := \mathrm{translate}(\mathbf{1})(x) = x \oplus (1,1,1,1,1,1)$; the **inversion (*zonggua*) operator** is the coordinate reversal $Z(x_1,x_2,x_3,x_4,x_5,x_6) := (x_6,x_5,x_4,x_3,x_2,x_1)$; their composite is $(CZ)(x) = (x_6\oplus 1, \dots, x_1\oplus 1)$. Because $C^2 = Z^2 = \mathrm{id}$ and $CZ = ZC$, the four operators
   $$
   V_4 := \{\mathrm{id},\; C,\; Z,\; CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2
   $$
   form the **Cuogua-Zonggua Klein four-group** acting by isometries on $\mathbb{F}_2^6$.
3. **The Fixed-Point-Free King Wen Pairing Involution $K$**: The received *Zhouyi* pairing map $K : \mathbb{F}_2^6 \to \mathbb{F}_2^6$ is the piecewise involution
   $$
   K(x) := \begin{cases} Z(x), & \text{if } Z(x) \neq x \quad (56 \text{ non-palindromic hexagrams, paired by inversion}), \\ C(x), & \text{if } Z(x) = x \quad (8 \text{ palindromic hexagrams, paired by complement}). \end{cases}
   $$
4. **The Nuclear (*Hugua*) $\mathbb{F}_2$-Linear Projection $H$**: The nuclear hexagram operator $H : \mathbb{F}_2^6 \to \mathbb{F}_2^6$ duplicates the middle two lines while shifting the inner four lines:
   $$
   H(x_1, x_2, x_3, x_4, x_5, x_6) := (x_2, x_3, x_4, x_3, x_4, x_5).
   $$
5. **The XOR-Triangle Right-Edge Operator $R$ and Barycentric Rotation $\mathrm{turn}_n$**: For a Boolean word $w = [b_0, \dots, b_{L-1}] \in \mathrm{List}\;\mathrm{Bool}$, let $\mathrm{cell}(w, d, j)$ denote the entry at depth $d$ and column $j$ under iterated adjacent XOR ($\mathrm{cell}(w, d+1, j) = \mathrm{cell}(w, d, j) \oplus \mathrm{cell}(w, d, j+1)$). The right-edge operator $R(w) = \mathrm{rightEdge}(w)$ collects the right boundary $[\mathrm{cell}(w, 0, L-1),\, \mathrm{cell}(w, 1, L-2),\, \dots,\, \mathrm{cell}(w, L-1, 0)]$.
:::

---

## 2.2.2 Coordinate-Flip Commutation, Mask Translation Involutivity, and Parity Reversal

Why does flipping any set of changing lines produce the same derived hexagram regardless of the temporal order in which the individual lines are flipped? And why is bitwise translation by any fixed line-change mask $t \in Q_n$ (including the all-ones *cuogua* mask $t = \mathbf{1}$) guaranteed to be an involution? The following theorem establishes these foundational symmetries in Lean 4.

::: {#thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution .theorem lean="D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCriticalSpectrum.flip_flip D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCubeGirth.flip_comm D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubeSwapConjugation.translate_involutive D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/EightCubeBits.toggle_parity" title="Single-Flip Involutivity, Pairwise Flip Commutation, XOR Mask Translation Involutivity, and Single-Step Parity Reversal"}
In the formal modules `BalancedCriticalSpectrum`, `BalancedCubeGirth`, `BinaryCubeSwapConjugation`, and `EightCubeBits`, coordinate flips and mask translations on the Boolean hypercube satisfy four theorems:

1. **Involutivity of Single-Coordinate Flips (`flip_flip`)**: For every dimension $n$, every vertex $x \in Q_n$, and every coordinate index $i \in \mathrm{Fin}\;n$, flipping coordinate $i$ twice restores $x$:
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad \mathrm{flip}\bigl(\mathrm{flip}(x, i),\, i\bigr) = x.
   $$
2. **Commutativity of Coordinate Flips (`flip_comm`)**: For every vertex $x \in Q_n$ and any pair of coordinate indices $i, j \in \mathrm{Fin}\;n$, flipping $i$ then $j$ agrees with flipping $j$ then $i$:
   $$
   \forall x \in Q_n,\; \forall i, j \in \mathrm{Fin}\;n, \qquad \mathrm{flip}\bigl(\mathrm{flip}(x, i),\, j\bigr) = \mathrm{flip}\bigl(\mathrm{flip}(x, j),\, i\bigr).
   $$
3. **Involutivity of Bitwise XOR Mask Translations (`translate_involutive`)**: For every Boolean mask $t \in Q_n$ (including the *cuogua* mask $t = \mathbf{1}$), the translation map $\mathrm{translate}(t)(x) = t \oplus x$ is an involution on $Q_n$:
   $$
   \forall t \in Q_n, \qquad \mathrm{Function.Involutive}\bigl(\mathrm{translate}(t)\bigr) \qquad \bigl(\forall x \in Q_n,\; t \oplus (t \oplus x) = x\bigr).
   $$
4. **Parity-Class Reversal Under a Single Bit Toggle (`toggle_parity`)**: On the concrete hypercube `EightCubeBits`, toggling any single coordinate $i$ shifts the modulo-$2$ Hamming parity $\mathrm{parity}(x) \in \mathrm{ZMod}\;2$ by $1$:
   $$
   \forall x,\; \forall i, \qquad \mathrm{parity}\bigl(\mathrm{toggle}(x, i)\bigr) = 1 + \mathrm{parity}(x).
   $$
:::

::: proof
For clause (1) (`flip_flip`), function extensionality at coordinate $k \in \mathrm{Fin}\;n$ reduces $k = i$ to double Boolean negation $!(!x(i)) = x(i)$ and leaves $k \neq i$ unchanged. For clause (2) (`flip_comm`), pointwise case analysis on $k = i$, $k = j$, and $k \notin \{i, j\}$ shows identical Boolean values on both sides whether $i = j$ or $i \neq j$. For clause (3) (`translate_involutive`), coordinatewise associativity and self-cancellation of Boolean XOR give $\mathrm{bxor}(t_k, \mathrm{bxor}(t_k, x_k)) = \mathrm{bxor}(\mathrm{bxor}(t_k, t_k), x_k) = x_k$. For clause (4) (`toggle_parity`), changing a single bit alters the Hamming weight by $\pm 1$, shifting its projection in $\mathrm{ZMod}\;2$ by $1$. The full proof is checked by the Lean kernel.
:::

By clauses (1)--(3) of Theorem `[@thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution]`, the $n$ elementary line-flip operators commute pairwise and have order $2$, generating the elementary abelian translation group $(\mathbb{F}_2^n, \oplus)$. On $\mathbb{F}_2^6$, because the all-ones complement $C = \mathrm{translate}(\mathbf{1})$ is constant across all coordinates, it commutes with coordinate reversal $Z$ ($CZ = ZC$), establishing the Klein four-group action $V_4 = \{\mathrm{id}, C, Z, CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2$.

::: {.viz src="hexagram-cube" preset="pairs" height="500"}
"Reverse, else complement" on the square. Rows are lower trigrams and columns upper trigrams; magenta rings mark the $8$ palindromes ($Z(x) = x$) and orange rings the $8$ antipalindromes ($Z(x) = C(x)$). The $56$ hexagrams that change when reversed pair by reversal into $28$ pairs (cyan lines), and the palindromes pair by complement into $4$ pairs (magenta lines), $32$ in all. The picture is after one application: every token sits at the other end of its pair, and a second application brings it back, so $K^2 = \mathrm{id}$, with no fixed point.
:::

---

## 2.2.3 Period-Three Reversibility of XOR Triangles and the Power-of-Two Apex Criterion

When a six-line hexagram $w = [x_1, x_2, x_3, x_4, x_5, x_6] \in \mathrm{List}\;\mathrm{Bool}$ evolves downward by repeated adjacent XOR differences $x_j \oplus x_{j+1}$, it generates a six-level triangular array of $6 + 5 + 4 + 3 + 2 + 1 = 21$ bits. Unlike the nuclear operator $H$, which discards the boundary lines and loses rank, reading the right boundary $R(w) = \mathrm{rightEdge}(w)$ preserves all six bits of information and acts as an exact period-$3$ symmetry.

::: {#thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex .theorem lean="D5/S3/Combinatorics/XorTriangle/ReversibleSideMap.rightEdge_cube D5/S3/Combinatorics/XorTriangle/ValueOne.result" title="Period-Three Reversibility of the XOR-Triangle Right-Edge Map and the Power-of-Two Value-One Criterion"}
In the formal modules `ReversibleSideMap` and `ValueOne`, the XOR-triangle right-edge operator $R = \mathrm{rightEdge}$ satisfies two exact theorems:

1. **Universal Period-Three Reversibility of the XOR-Triangle Right Edge (`rightEdge_cube`)**: For every finite Boolean word $w \in \mathrm{List}\;\mathrm{Bool}$ (in particular, for every 3-bit trigram and every 6-bit hexagram), three applications of $\mathrm{rightEdge}$ restore $w$ identically:
   $$
   \forall w \in \mathrm{List}\;\mathrm{Bool}, \qquad \mathrm{rightEdge}\bigl(\mathrm{rightEdge}\bigl(\mathrm{rightEdge}\;w\bigr)\bigr) = w.
   $$
   Hence $R$ is an invertible $\mathbb{F}_2$-linear automorphism of $\mathbb{F}_2^6$ satisfying $R^3 = \mathrm{id}$, and every hexagram orbit under $R$ has period $1$ or $3$.
2. **Power-of-Two Characterization of Decoded Right-Edge Value One (`ValueOne.result`)**: For every positive integer $n \ge 1$ with unpadded MSB binary word $\mathrm{sourceRow}(n)$, the decoded natural number $a(n) = \mathrm{decode}(\mathrm{rightEdge}(\mathrm{sourceRow}\;n))$ equals $1$ if and only if $n$ is a power of two:
   $$
   \forall n \ge 1, \qquad a(n) = 1 \;\Longleftrightarrow\; \exists k \in \mathbb{N},\; n = 2^k.
   $$
:::

::: proof
For clause (1) (`rightEdge_cube`), embedding a list of length $n+1$ into $f : \mathbb{N} \to \mathrm{Bool}$ and setting $\mathrm{turn}_n(f)(j) := \mathrm{cell}(f, j, n-j)$, induction over the XOR recurrence proves the barycentric cyclic identity $\mathrm{cell}(\mathrm{turn}_n(f), a, b) = \mathrm{cell}(f, b, c)$ whenever $a + b + c = n$. Applying $\mathrm{turn}_n$ three times cycles $(a, b, c)$ back to $(a, b, c)$, so at $a = 0, b = j, c = n-j$ we obtain $\mathrm{turn}_n^3(f)(j) = \mathrm{cell}(f, 0, j) = f(j)$, and length preservation gives $R(R(R(w))) = w$. For clause (2) (`ValueOne.result`), when $n = 2^k$ the source row $[1, 0, \dots, 0]$ of length $k+1$ produces an XOR triangle whose right edge is $[0, \dots, 0, 1]$, which decodes to $1$; injectivity of fixed-width edge extraction and binary decoding rules out all non-powers of two. The full proof is checked by the Lean kernel.
:::

---

## 2.2.4 Worked Example: The $56+8=64$ Klein Four-Group Orbit Census, Nuclear Contraction $64 \to 16 \to 4$, and a Six-Line Hexagram XOR Triangle Cycle

We now carry out an explicit finite audit of all three structures on the sixty-four-hexagram space $\mathbb{F}_2^6$.

::: {#ex-xuan-ch02-s02-klein-four-orbit-census-and-six-line-xor-triangle .example title="Klein Four-Group Orbit Census (56 + 8 = 64), Nuclear Contraction 64 → 16 → 4, and the Period-3 XOR Triangle Cycle of Hexagram Tai (NUM)"}
On the sixty-four-hexagram hypercube $\mathbb{F}_2^6$, we verify the $V_4$ orbit decomposition, the nuclear rank contraction, and the three-turn XOR-triangle cycle step by step:

1. **Complete Klein Four-Group $V_4 = \{\mathrm{id}, C, Z, CZ\}$ Orbit Census and the King Wen $56 + 8 = 64$ ($28 + 4 = 32$ Pairs) Decomposition**:
   On $\mathbb{F}_2^6$, because the complement $C(x) = x \oplus \mathbf{1}$ is fixed-point-free ($C(x) \neq x$), the stabilizer $\mathrm{Stab}_{V_4}(x)$ of any hexagram $x \in \mathbb{F}_2^6$ falls into one of three disjoint classes:
   - **Palindromic Hexagrams ($Z(x) = x$, stabilizer $\{\mathrm{id}, Z\}$)**: Defined by the three linear equations $x_1 = x_6,\, x_2 = x_5,\, x_3 = x_4$, leaving $3$ free bits and hence $2^3 = 8$ hexagrams (*Qian* $111111$, *Kun* $000000$, *Yi* $100001$, *Daguo* $011110$, *Kan* $010010$, *Li* $101101$, *Zhongfu* $110011$, and *Xiaoguo* $001100$). On these $8$ hexagrams, inversion $Z$ acts trivially, so the King Wen pairing $K(x) = C(x)$ pairs them by **complement (*cuogua*)** into $8 / 2 = 4$ pairs ($4$ $V_4$-orbits of size $2$).
   - **Anti-Palindromic Hexagrams ($Z(x) = C(x)$, i.e., $CZ(x) = x$, stabilizer $\{\mathrm{id}, CZ\}$)**: Defined by $x_6 = x_1\oplus 1,\, x_5 = x_2\oplus 1,\, x_4 = x_3\oplus 1$, again leaving $3$ free bits and $2^3 = 8$ hexagrams (*Tai* $111000$, *Pi* $000111$, *Sui* $100110$, *Gu* $011001$, *Jian* $001011$, *Guimei* $110100$, *Jiji* $101010$, and *Weiji* $010101$). On these $8$ hexagrams, inversion and complement coincide, forming $8 / 2 = 4$ pairs ($4$ $V_4$-orbits of size $2$).
   - **Generic Asymmetric Hexagrams ($Z(x) \neq x$ and $Z(x) \neq C(x)$, trivial stabilizer $\{\mathrm{id}\}$)**: The remaining $64 - 8 - 8 = 48$ hexagrams partition into $48 / 4 = 12$ free $V_4$-orbits $\{x, Z(x), C(x), CZ(x)\}$ of size $4$, each split by the King Wen sequence into two **inversion (*zonggua*)** pairs $\{x, Z(x)\}$ and $\{C(x), CZ(x)\}$ ($24$ pairs).
   Summing the classes gives $8 + 48 = 56$ non-palindromic hexagrams ($4 + 24 = 28$ *zonggua* pairs) and $8$ palindromic hexagrams ($4$ *cuogua* pairs), totaling $56 + 8 = 64$ hexagrams in $28 + 4 = 32$ pairs across $4 + 4 + 12 = 20$ $V_4$-orbits ($4\times 2 + 4\times 2 + 12\times 4 = 64$).

2. **Nuclear Projection $H$ and the Contraction Chain $64 \xrightarrow{H} 16 \xrightarrow{H} 4$**:
   For the $\mathbb{F}_2$-linear operator $H(x_1,x_2,x_3,x_4,x_5,x_6) = (x_2,x_3,x_4,x_3,x_4,x_5)$:
   - Its kernel is $\ker H = \{x \in \mathbb{F}_2^6 \mid x_2=x_3=x_4=x_5=0\} = \mathrm{span}_{\mathbb{F}_2}\{e_1, e_6\}$ of dimension $2$, so every nuclear image has $2^2 = 4$ preimages and $|\mathrm{Im}(H)| = 2^{6-2} = 16$ ("Sixteen Nuclear Hexagrams");
   - Its square $H^2(x) = (x_3,x_4,x_3,x_4,x_3,x_4)$ depends only on the core bits $(x_3, x_4) \in \mathbb{F}_2^2$, so $|\mathrm{Im}(H^2)| = 2^2 = 4$. One more application gives $H^3(x) = (x_4,x_3,x_4,x_3,x_4,x_3)$: on these four hexagrams $H$ swaps the third and fourth lines, so $H^3 \neq H^2$ while $H^4 = H^2$. The four hexagrams form an attracting set (each absorbing $16$ hexagrams under $H^2$) in which *Qian* and *Kun* are fixed and *Jiji* and *Weiji* form a $2$-cycle:
     - $(x_3,x_4) = (1,1) \implies 111111$ (**Qian**);
     - $(x_3,x_4) = (0,0) \implies 000000$ (**Kun**);
     - $(x_3,x_4) = (1,0) \implies 101010$ (**Jiji**);
     - $(x_3,x_4) = (0,1) \implies 010101$ (**Weiji**).
     Remarkably, the received *Zhouyi* opens with **Qian** and **Kun** (Hexagrams 1--2) and closes with **Jiji** and **Weiji** (Hexagrams 63--64)---exactly the four hexagrams of the attracting set $\mathrm{Im}(H^2)$!

3. **Explicit Six-Layer XOR-Triangle Cycle $w \to R(w) \to R^2(w) \to R^3(w) = w$ for Hexagram *Tai* ($[1,1,1,0,0,0]$)**:
   Starting from Hexagram 11 **Tai** (*Qian* below, *Kun* above), $w = [1, 1, 1, 0, 0, 0]$, we compute all $6$ rows of its XOR triangle across three successive applications of $R = \mathrm{rightEdge}$:
   - **First Turn (XOR Triangle of *Tai* $w = [1,1,1,0,0,0]$)**:
     Row 0 `[1,1,1,0,0,0]` (rightmost $0$) $\to$ Row 1 `[0,0,1,0,0]` (rightmost $0$) $\to$ Row 2 `[0,1,1,0]` (rightmost $0$) $\to$ Row 3 `[1,0,1]` (rightmost $1$) $\to$ Row 4 `[1,1]` (rightmost $1$) $\to$ Row 5 apex `[0]` (rightmost $0$).
     Reading the right edge from top to apex yields $R(w) = [0, 0, 0, 1, 1, 0]$ (*Kun* below, *Dui* above: Hexagram 45 **Cui**).
   - **Second Turn (XOR Triangle of *Cui* $R(w) = [0,0,0,1,1,0]$)**:
     Row 0 `[0,0,0,1,1,0]` (rightmost $0$) $\to$ Row 1 `[0,0,1,0,1]` (rightmost $1$) $\to$ Row 2 `[0,1,1,1]` (rightmost $1$) $\to$ Row 3 `[1,0,0]` (rightmost $0$) $\to$ Row 4 `[1,0]` (rightmost $0$) $\to$ Row 5 apex `[1]` (rightmost $1$).
     Reading the right edge from top to apex yields $R^2(w) = [0, 1, 1, 0, 0, 1]$ (*Xun* below, *Gen* above: Hexagram 18 **Gu**).
   - **Third Turn (XOR Triangle of *Gu* $R^2(w) = [0,1,1,0,0,1]$)**:
     Row 0 `[0,1,1,0,0,1]` (rightmost $1$) $\to$ Row 1 `[1,0,1,0,1]` (rightmost $1$) $\to$ Row 2 `[1,1,1,1]` (rightmost $1$) $\to$ Row 3 `[0,0,0]` (rightmost $0$) $\to$ Row 4 `[0,0]` (rightmost $0$) $\to$ Row 5 apex `[0]` (rightmost $0$).
     Reading the right edge from top to apex recovers $R^3(w) = [1, 1, 1, 0, 0, 0] = w$ (**Tai** ✓)!

| Turn Step | Six-Line Word $[x_1,x_2,x_3,x_4,x_5,x_6]$ | Hexagram Name | Apex Bit $\mathrm{cell}(w,5,0)$ | Left Edge $[l_0,\dots,l_5]$ | Right Edge Output (Next State) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **Initial $w$** | $[1, 1, 1, 0, 0, 0]$ | **Tai** (No. 11) | $0$ | $[1, 0, 0, 1, 1, 0]$ | $[0, 0, 0, 1, 1, 0]$ (*Cui*) |
| **Turn 1 $R(w)$** | $[0, 0, 0, 1, 1, 0]$ | **Cui** (No. 45) | $1$ | $[0, 0, 0, 1, 1, 1]$ | $[0, 1, 1, 0, 0, 1]$ (*Gu*) |
| **Turn 2 $R^2(w)$** | $[0, 1, 1, 0, 0, 1]$ | **Gu** (No. 18) | $0$ | $[0, 1, 1, 0, 0, 0]$ | $[1, 1, 1, 0, 0, 0]$ (*Tai* ✓) |

The closed cycle *Tai* ($[1,1,1,0,0,0]$) $\to$ *Cui* ($[0,0,0,1,1,0]$) $\to$ *Gu* ($[0,1,1,0,0,1]$) $\to$ *Tai* ($[1,1,1,0,0,0]$) confirms Theorem `[@thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex]`, clause (1) on $\mathbb{F}_2^6$.
:::

::: {.viz src="hexagram-cube" preset="tai" height="500"}
The three turns of Tài in the example. In the six-row XOR triangle of Tài $111000$ the right edge (magenta rings) reads $000110$ from top to bottom, Cuì; the rail turns the triangle by $120^\circ$ so that the right edge becomes the new top row, and the turned triangle is exactly the triangle of Cuì. Two more turns pass through Gǔ $011001$ and return to Tài: $R^3(w) = w$. The picture shows the state after all three turns, with $w, R(w), R^2(w), R^3(w)$ recorded in the column on the right.
:::

::: {#rem-xuan-ch02-s02-xugua-zagua-and-reversible-cellular-automata .remark title="Philosophical and Dynamical Note: Lai Zhide's Cuo-Zong-Hu Synthesis, the Four Attractor Hexagrams, and Reversible Cellular Automata"}
Comparing the Klein four-group $V_4$, the nuclear projection $H$, and the XOR-triangle rotation $R$ resolves three classic structural questions in *Yijing* studies:

1. **Why the King Wen Sequence Has Exactly $28$ Inversion Pairs and $4$ Complement Pairs**: Because coordinate reversal $Z$ fixes the $2^3 = 8$ palindromic hexagrams while bitwise complementation $C$ is fixed-point-free and commutes with $Z$, $C$ restricts to a fixed-point-free involution on the fixed-point set of $Z$. Stitching $Z$ on the $56$ non-palindromes with $C$ on the $8$ palindromes yields a global fixed-point-free involution $K$ partitioning $\mathbb{F}_2^6$ into $28 + 4 = 32$ two-element orbits.
2. **Why the *Zhouyi* Begins with *Qian*/*Kun* and Ends with *Jiji*/*Weiji***: Discarding the boundary lines $(x_1, x_6)$ via the nuclear operator $H$ creates a two-step contraction $\mathbb{F}_2^6 \xrightarrow{\text{rank } 4} \mathrm{Im}(H) \xrightarrow{\text{rank } 2} \mathrm{Im}(H^2)$ ($H$ is not nilpotent: $H^4 = H^2 \neq 0$) whose four-element attracting set $\mathrm{Im}(H^2) = \{111111, 000000, 101010, 010101\}$ consists precisely of *Qian*, *Kun*, *Jiji*, and *Weiji*; $H$ fixes *Qian* and *Kun* and swaps *Jiji* and *Weiji*.
3. **Irreversible Interior Projection versus Reversible Boundary Readout**: Whereas nuclear extraction loses boundary bits ($64 \to 16 \to 4$), the XOR difference triangle records the full six-step boundary trajectory of an adjacent-XOR linear cellular automaton along its right edge $R(w)$, preserving all $6$ bits of entropy and returning every hexagram to its initial state after three $120^\circ$ rotations ($R^3 = \mathrm{id}$). This completes Volume I's formal synthesis of Taiji involution logic and the *Yijing* Boolean hypercube.
:::
