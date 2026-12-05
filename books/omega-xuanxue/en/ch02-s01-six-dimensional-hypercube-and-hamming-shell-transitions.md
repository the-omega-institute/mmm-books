# 2.1 Shao Yong's Binary Order and Sixty-Four Hexagrams: The Six-Dimensional Hypercube, Changing-Line Hamming Shells, and Distance

In the *Huangji Jingshi* (*Guanwu Waipian*), the Northern Song philosopher Shao Yong (1011--1077) systematized the generative hierarchy of the *Xici Shang* into his celebrated "method of doubling" (*jia yibei fa*): "Once Taiji divides, the Two Modes are established. Yang above intersects with Yin, and Yin below intersects with Yang, generating the Four Images ... and thus the Eight Trigrams are completed. The Eight Trigrams intermingle with one another, and the myriad things are born. Therefore one divides into two, two divides into four, four divides into eight, eight divides into sixteen, sixteen divides into thirty-two, and thirty-two divides into sixty-four." Guided by this recursive binary splitting, Shao Yong constructed the Prior-to-Heaven (*Xiantian*) sequence and the circular-and-square diagrams of the eight trigrams and sixty-four hexagrams.

On November 4, 1701, the Jesuit missionary Joachim Bouvet wrote from Beijing to Gottfried Wilhelm Leibniz, enclosing Shao Yong's Prior-to-Heaven diagram of the sixty-four hexagrams. Leibniz immediately recognized that if a broken Yin line (`--`) is encoded as the binary digit $0$ and a solid Yang line (`---`) as the binary digit $1$, Shao Yong's progression from *Kun* ($000000_2 = 0$), *Bo* ($000001_2 = 1$), and *Bi* ($000010_2 = 2$) up to *Guai* ($111110_2 = 62$) and *Qian* ($111111_2 = 63$) is the exact lexicographic ordering of the six-bit binary integers from $0$ to $63$. This correspondence directly inspired Leibniz's 1703 memoir *Explication de l'Arithmétique Binaire* presented to the Académie Royale des Sciences in Paris.

Yet the sixty-four hexagrams form more than a static table of six-bit numerals $\{0, 1, \dots, 63\}$: in *Yijing* divination and exegesis, they form a dynamic transition network linked by **changing lines** (*bianyao*). When a single line of a base hexagram (*bengua*) reverses polarity, the state transitions along an edge to an adjacent derived hexagram (*zhigua*). In modern algebraic combinatorics, the simple graph on $2^n$ binary words with edges joining pairs at Hamming distance $1$ is the **$n$-dimensional Boolean hypercube $Q_n$**. In this section, drawing on the formal modules `Hypercube`, `BalancedCriticalSpectrum`, `BinaryCubeKernelSupport`, `BalancedCubeComponentBoundary`, `BinaryCubePartialShell`, and `DirectionMatching`, we establish the $6$-regularity and $192$ single-line-change edges of $Q_6$, the symmetric-difference representation of line flips, the $\mathbb{F}_2$-interference law of partial open shells, the even-direction perfect-matching criterion, and the geometry of Jing Fang's **Shi-Ying distance** (*shi-ying juli*).

---

## 2.1.1 Formal Definitions: The Boolean Hypercube Graph $Q_n$, Support Symmetric Difference, Partial Shells, and Jing Fang's Shi-Ying Pairing

To analyze single-line changes, Yang-line support sets, restricted changing-line shells, and inter-trigram correspondences across arbitrary dimension $n$ (and specifically $n=3$ for trigrams and $n=6$ for hexagrams), we formulate five definitions.

::: {#def-xuan-ch02-s01-hypercube-graph-and-shiying-distance .definition title="The Boolean Hypercube Graph, Single-Line Flip Support, Partial Open Shells, and Jing Fang's Shi-Ying Distance"}
Let $n \in \mathbb{N}$ be the dimension and let $Q_n := (\mathrm{Fin}\;n \to \mathrm{Bool}) \cong \mathbb{F}_2^n$ be the Boolean hypercube vertex space. In the Lean 4 formal library, we define:

1. **The Boolean Hypercube Simple Graph (`hypercube n`)**: On vertex set $Q_n$, two vertices $u, v \in Q_n$ are joined by an undirected edge ($\mathrm{Adj}\;u\;v$) if and only if they differ in exactly one line coordinate, that is, their Hamming distance is $d_H(u, v) = \#\{i \in \mathrm{Fin}\;n \mid u(i) \neq v(i)\} = 1$.
2. **Single-Coordinate Flip and Yang-Support Equivalence (`flip` and `cubeFinsetEquiv`)**: For a vertex $x \in Q_n$ and line index $i \in \mathrm{Fin}\;n$, the $i$-th line flip is
   $$
   \mathrm{flip}(x, i)(j) := \begin{cases} !x(i), & j = i, \\ x(j), & j \neq i; \end{cases}
   $$
   the support equivalence $\mathrm{cubeFinsetEquiv}_n : Q_n \simeq \mathrm{Finset}(\mathrm{Fin}\;n)$ maps each vertex $x$ to the finite subset of coordinates carrying a Yang ($\mathrm{true}$) line, $\{i \in \mathrm{Fin}\;n \mid x(i) = \mathrm{true}\}$.
3. **Partial Open Shells and $\mathbb{F}_2$-Adjacency Propagation (`partialShell` and `adjMap`)**: Given a center vertex $c \in Q_n$ and a subset of active line directions $S \subseteq \mathrm{Fin}\;n$, the **partial open shell** of radius $1$ along $S$ is $\mathrm{partialShell}(c, S) := \{\mathrm{flip}(c, i) \mid i \in S\}$; over $\mathbb{F}_2 = \mathrm{ZMod}\;2$, the hypercube adjacency operator maps its indicator to $\mathrm{adjMap}(\mathbf{1}_{\mathrm{partialShell}(c, S)}) : Q_n \to \mathrm{ZMod}\;2$, counting two-step arrivals modulo $2$.
4. **Even and Odd Hamming-Parity Classes (`ParityClass`)**: Partitioning $Q_n$ by the parity of the Hamming weight yields the two bipartite halves $\mathrm{ParityClass}(n, 0)$ (even weight) and $\mathrm{ParityClass}(n, 1)$ (odd weight), each of size $2^{n-1}$ ($32$ hexagrams when $n=6$).
5. **Jing Fang's *Shi-Ying* Pairing and Distance**: In a six-line hexagram $x = (x_1, x_2, x_3, x_4, x_5, x_6) = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^3 \times \mathbb{F}_2^3$, line $r$ of the lower trigram and line $r+3$ of the upper trigram ($r \in \{1, 2, 3\}$) form three homologous pairs: $(1,4)$, $(2,5)$, and $(3,6)$. Jing Fang's Eight-Palace system assigns each hexagram a **governing line** (*shiyao*) $i_{\text{shi}} \in \{1,\dots,6\}$ and its **responding line** (*yingyao*) at the fixed three-position offset $i_{\text{ying}} \equiv i_{\text{shi}} + 3 \pmod 6$ ($|i_{\text{shi}} - i_{\text{ying}}| = 3$). We define the **Shi-Ying polarity distance** as $d_{\text{shi-ying}}(x) := x_{i_{\text{shi}}} \oplus x_{i_{\text{ying}}} \in \{0, 1\}$ ($1$ for complementary Yin-Yang resonance, $0$ for like-polarity non-resonance), and the **inter-trigram Hamming distance** as $d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) = \sum_{r=1}^3 (x_r \oplus x_{r+3}) \in \{0, 1, 2, 3\}$.
:::

---

## 2.1.2 Hypercube Regularity, the $192$ Line-Change Edges, and Support Symmetric Difference

How many single-line-change transitions emanate from each hexagram on $Q_6$? How many total single-line-change edges exist across the sixty-four hexagrams? And what set-theoretic operation on the set of Yang lines corresponds to flipping the $i$-th line?

::: {#thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip .theorem lean="D5/S3/Combinatorics/Graph/Hypercube.hypercube_regular D5/S3/Combinatorics/Graph/Hypercube.hypercube_edge_count D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCriticalSpectrum.flip_adj D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubeKernelSupport.cubeFinsetEquiv_flip" title="Hypercube n-Regularity, Total Edge Count, Single-Flip Adjacency, and Support Symmetric Difference"}
In the formal modules `Hypercube`, `BalancedCriticalSpectrum`, and `BinaryCubeKernelSupport`, the $n$-dimensional Boolean hypercube $Q_n$ satisfies four exact theorems:

1. **Single-Coordinate Flip Adjacency (`flip_adj`)**: For every vertex $x \in Q_n$ and every coordinate index $i \in \mathrm{Fin}\;n$, toggling coordinate $i$ yields a neighbor of $x$ in the hypercube graph:
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad (\mathrm{hypercube}\;n).\mathrm{Adj}\;x\;\bigl(\mathrm{flip}(x, i)\bigr).
   $$
2. **$n$-Regularity of the Boolean Hypercube (`hypercube_regular`)**: The Boolean hypercube graph `hypercube n` is regular of degree $n$:
   $$
   \forall v \in Q_n, \qquad \deg_{Q_n}(v) = n.
   $$
   In particular, every trigram in $Q_3$ has degree $3$, and every hexagram in $Q_6$ has degree $6$.
3. **Total Edge Count of the Boolean Hypercube (`hypercube_edge_count`)**: The total number of undirected edges in `hypercube n` is
   $$
   \# E(\mathrm{hypercube}\;n) = n \cdot 2^{n - 1}.
   $$
   In particular, the trigram cube $Q_3$ has $3 \times 2^2 = 12$ edges, and the hexagram hypercube $Q_6$ has $6 \times 2^5 = 192$ single-line-change edges.
4. **Support Symmetric Difference Under Single-Line Flips (`cubeFinsetEquiv_flip`)**: Under the Yang-support bijection $\mathrm{cubeFinsetEquiv}_n : Q_n \simeq \mathrm{Finset}(\mathrm{Fin}\;n)$, flipping coordinate $i$ corresponds to taking the symmetric difference ($\Delta$) of the support set with the singleton $\{i\}$:
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad \mathrm{cubeFinsetEquiv}_n\bigl(\mathrm{flip}(x, i)\bigr) = \mathrm{cubeFinsetEquiv}_n(x) \;\Delta\; \{i\}.
   $$
:::

::: proof
For clause (1) (`flip_adj`), the set of coordinates where $x$ and $\mathrm{flip}(x, i)$ differ is the singleton $\{i\}$, which has cardinality $1$. For clause (2) (`hypercube_regular`), the map $i \mapsto \mathrm{flip}(v, i)$ establishes an explicit bijection between $\mathrm{Fin}\;n$ and $\mathrm{neighborFinset}(v)$, proving $\deg(v) = |\mathrm{Fin}\;n| = n$. For clause (3) (`hypercube_edge_count`), the handshaking identity $\sum_{v \in Q_n} \deg(v) = 2 \cdot \#E(Q_n)$ combined with $|Q_n| = 2^n$ and constant degree $n$ yields $\#E(Q_n) = n \cdot 2^{n-1}$. For clause (4) (`cubeFinsetEquiv_flip`), extensionality on $j \in \mathrm{Fin}\;n$ checks that when $j \neq i$ membership is unchanged on both sides, while when $j = i$ both $\mathrm{flip}(x, i)(i) = !x(i)$ and symmetric difference with $\{i\}$ toggle membership of $i$. The full proof is checked by the Lean kernel.
:::

---

## 2.1.3 Component Boundary Directions, Partial-Shell $\mathbb{F}_2$-Propagation, and Direction-Prescribed Bipartite Matchings

When only a subset $S \subseteq \mathrm{Fin}\;n$ of active changing lines is triggered around a base hexagram $c \in Q_n$, how many vertices receive a non-zero parity response after a second adjacency step? And when we pair all $2^{n-1}$ even-weight vertices with all $2^{n-1}$ odd-weight vertices along single-line flips, which direction-count profiles $(d_1, \dots, d_n)$ are realizable by a perfect matching?

::: {#thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency .theorem lean="D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCubeComponentBoundary.directions_card D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubePartialShell.partial_shell_outside_card D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubePartialShell.partial_shell_image_card D5/S3/Combinatorics/Graph/Hypercube/DirectionMatching.exact_matching_directions" title="Component Boundary Direction Identity, Partial Open-Shell Adjacency Support Formulas, and the Even-Direction Perfect-Matching Criterion"}
In the formal modules `BalancedCubeComponentBoundary`, `BinaryCubePartialShell`, and `DirectionMatching`, the following four theorems hold:

1. **Equality of Flip Directions and Graph Neighbors in a Target Region (`directions_card`)**: For any subset of vertices $C \subseteq Q_n$ and any vertex $x \in Q_n$, the number of coordinate flips from $x$ landing in $C$ equals the number of hypercube neighbors of $x$ belonging to $C$:
   $$
   \#\{i \in \mathrm{Fin}\;n \mid \mathrm{flip}(x, i) \in C\} = \#\bigl(\mathrm{neighbors}(x) \cap C\bigr).
   $$
2. **Outside Support Cardinality of the Partial Open-Shell $\mathbb{F}_2$-Adjacency Image (`partial_shell_outside_card`)**: For any center vertex $c \in Q_n$ and any subset of active coordinate directions $S \subseteq \mathrm{Fin}\;n$, the $\mathbb{F}_2$-adjacency image of the partial open-shell indicator has exactly $|S| \cdot (n - |S|)$ non-zero vertices outside $c$:
   $$
   \#\bigl(\mathrm{supp}_{\mathbb{F}_2}(\mathrm{adjMap}\;\mathbf{1}_{\mathrm{partialShell}(c,S)}) \setminus \{c\}\bigr) = |S| \cdot (n - |S|).
   $$
3. **Total Support Cardinality of the Partial Open-Shell $\mathbb{F}_2$-Adjacency Image (`partial_shell_image_card`)**: Including the center return contribution at $c$, the total support size of the $\mathbb{F}_2$-adjacency image of the partial open-shell indicator is
   $$
   \#\mathrm{supp}_{\mathbb{F}_2}(\mathrm{adjMap}\;\mathbf{1}_{\mathrm{partialShell}(c,S)}) = |S| \cdot (n - |S|) + (|S| \bmod 2).
   $$
4. **Even-Quota Criterion for Direction-Prescribed Bipartite Perfect Matchings (`exact_matching_directions`)**: In dimension $n + 2$ (such as $n + 2 = 6$ for the hexagram hypercube), let $d : \mathrm{Fin}(n+2) \to \mathbb{N}$ satisfy $\sum_i d(i) = 2^{n+1}$. A perfect matching $F : \mathrm{ParityClass}(n+2, 0) \simeq \mathrm{ParityClass}(n+2, 1)$ along single-coordinate flips realizes direction count $d(i)$ in each coordinate direction $i$ if and only if every $d(i)$ is even:
   $$
   \bigl(\exists F, \mathrm{dir},\; (\forall p,\, F(p) = \mathrm{flipToOdd}(p, \mathrm{dir}(p))) \wedge (\forall i,\, \#\mathrm{dir}^{-1}(i) = d(i))\bigr) \;\Longleftrightarrow\; \forall i \in \mathrm{Fin}(n+2),\; \mathrm{Even}\bigl(d(i)\bigr).
   $$
:::

::: proof
For clause (1) (`directions_card`), $i \mapsto \mathrm{flip}(x, i)$ restricts to a bijection between $\{i \mid \mathrm{flip}(x, i) \in C\}$ and $\mathrm{neighbors}(x) \cap C$. For clauses (2) and (3) (`partial_shell_outside_card` and `partial_shell_image_card`), consider two-step walks $c \to \mathrm{flip}(c, i) \to \mathrm{flip}(\mathrm{flip}(c, i), j)$ with $i \in S$ and $j \in \mathrm{Fin}\;n$: when $j = i$, all $|S|$ return steps land back at $c$, contributing $|S| \bmod 2$ at the center; when $j \in S$ with $j \neq i$, the distance-$2$ vertex $c \oplus e_i \oplus e_j$ is reached by exactly two walks, $(i, j)$ and $(j, i)$, which cancel modulo $2$ ($1 + 1 = 0$ in $\mathrm{ZMod}\;2$); and when $j \notin S$, each mixed active-passive vertex $c \oplus e_i \oplus e_j$ ($i \in S$, $j \in S^c$) is reached by the unique walk $(i, j)$ with $i \in S$, leaving exactly $|S| \cdot (n - |S|)$ non-zero outside vertices. For clause (4) (`exact_matching_directions`), in the forward direction summing the non-$i$ coordinate parities across matched pairs modulo $2$ forces each direction count $d(i)$ to be even; conversely, when all $d(i)$ are even, decomposing the cube into $2$-dimensional $4$-cycles allows each pair of edges in direction $i$ to be assigned on a $4$-cycle factor. The full proof is checked by the Lean kernel.
:::

Clauses (2) and (3) of Theorem `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]` reveal a striking $\mathbb{F}_2$ parity-interference phenomenon on $Q_6$: when $|S| = s$ active lines are perturbed and propagated by one adjacency step, all $\binom{s}{2}$ two-line changes lying purely inside the active set $S$ cancel out by two-path symmetry ($(i,j)$ vs. $(j,i)$), leaving only the $s(6-s)$ mixed active-passive two-line changes plus the center parity $(s \bmod 2)$.

Clause (1) counts the directions in which one hexagram reaches into a region. Turning the question around, take a whole group of hexagrams $W$ (say, a class a diviner cares about): how many single-line edges at least separate it from all other hexagrams? The edge expansion theorem below gives a lower bound that does not depend on the shape of $W$: at least the size of the smaller of $W$ and its complement.

::: {#thm-xuan-ch02-s01-hypercube-edge-expansion .theorem lean="D5/S3/Combinatorics/Graph/Hypercube/EdgeExpansion.edge_expansion" title="Edge Expansion Lower Bound for the Boolean Hypercube"}
Let $\mathrm{Vertex}(n)$ be the vertex set of the $n$-dimensional Boolean cube built coordinate by coordinate ($\mathrm{Vertex}(0)$ is a single point and $\mathrm{Vertex}(n+1) = \mathrm{Bool} \times \mathrm{Vertex}(n)$, so there are $2^n$ vertices), where two vertices are adjacent exactly when they differ in exactly one coordinate. For every vertex subset $W \subseteq \mathrm{Vertex}(n)$, let $\partial W$ be the set of ordered vertex pairs $(x, y)$ with $x$ adjacent to $y$, $x \in W$, and $y \notin W$. Then

$$
\min\bigl(|W|,\; 2^n - |W|\bigr) \;\le\; |\partial W|.
$$
:::

::: proof
Split the cube along its first coordinate into two $(n-1)$-dimensional halves, and split $W$ accordingly into $W_0$ and $W_1$. The boundary edges of $W$ fall into three parts: the boundary edges of $W_0$ inside the lower half, those of $W_1$ inside the upper half, and the matching edges between the halves that have exactly one end in $W$; the last part has $|W_0 \,\Delta\, W_1|$ edges. Applying the induction hypothesis to both halves and combining the three parts with a matching inequality for the symmetric difference of two finite sets gives the bound in dimension $n$. The full proof is checked by the Lean kernel.
:::

On the sixty-four hexagrams $Q_6$ the bound can be attained: if $W$ consists of the $32$ hexagrams whose first line is Yang, each of them leaves $W$ only by flipping the first line, so $|\partial W| = 32 = \min(32, 32)$. For the single hexagram *Qian*, $|\partial W| = 6$, well above the bound $1$ (`NUM`).

---

## 2.1.4 Worked Example: The *Qian* Palace Eight-Hexagram Walk, Shi-Ying Distance, and Partial Open Shells on $Q_6$

We now verify the degree, edge count, bipartite direction-matching parity, Jing Fang's *Qian* Palace walk, and partial open-shell cancellation on $Q_6$ by explicit finite computation.

::: {#ex-xuan-ch02-s01-qian-palace-shiying-walk-and-partial-shells .example title="The 192 Edges of Q₆, Jing Fang's Eight-Step Qian Palace Shi-Ying Trajectory, and Partial-Shell Parity Cancellation (NUM)"}
On the six-dimensional Boolean hypercube $Q_6 = \mathbb{F}_2^6$, we carry out three explicit combinatorial calculations:

1. **Degree, Edge Count, Pascal Shells, and Even Direction Quotas on $Q_6$**:
   By Theorem `[@thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip]`, $Q_6$ has $2^6 = 64$ vertices, constant degree $\deg(v) = 6$, and $\#E(Q_6) = 6 \times 2^5 = 192$ single-line-change edges. Relative to *Kun* $000000$, the Hamming-weight shells have sizes $\binom{6}{k} = (1, 6, 15, 20, 15, 6, 1)$ (in general, the frozen declaration [`weight_class_card`](lean:D5/S3/Quantum/Measurement/DetectorSensorDickeOptimality.weight_class_card) proves that exactly $\binom{n}{k}$ vectors in $\{0,1\}^n$ have Hamming weight $k$; here $n = 6$), splitting $Q_6$ into $1+15+15+1 = 32$ even-weight hexagrams and $6+20+6 = 32$ odd-weight hexagrams. By Theorem `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`, clause (4), any bipartite perfect matching between the $32$ even and $32$ odd hexagrams along the $6$ line directions must use an all-even quota profile $(d_1,\dots,d_6)$ summing to $32$---such as $(6, 6, 6, 6, 4, 4)$---whereas an almost-uniform profile containing odd counts such as $(6, 6, 5, 5, 5, 5)$ is algebraically impossible.

2. **Complete Trajectory and *Shi-Ying* Distance Table of Jing Fang's *Qian* Palace**:
   Starting from the pure hexagram **Qian** $x^{(0)} = 111111$ (Shao Yong binary value $63$), we trace all eight hexagrams of the *Qian* Palace, recording their 6-bit binary vectors $x_1 x_2 x_3\, x_4 x_5 x_6$, Shao Yong binary values $\sum_{i=1}^6 x_i 2^{6-i}$, step masks, Hamming distance $d_H(x^{(0)}, x^{(t)})$ from *Qian*, governing and responding lines $(i_{\text{shi}}, i_{\text{ying}})$, Shi-Ying polarity distance $x_{\text{shi}}\oplus x_{\text{ying}}$, and inter-trigram distance $d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$:

| Palace Step $t$ | Hexagram (Lower/Upper) | Binary Word $x_1 x_2 x_3\, x_4 x_5 x_6$ | Shao Yong Value | Step XOR Mask | Distance $d_H(x^{(0)},x^{(t)})$ | *Shi* / *Ying* Lines $(i_{\text{shi}}, i_{\text{ying}})$ | *Shi-Ying* Polarity $x_{\text{shi}}\oplus x_{\text{ying}}$ | Inter-Trigram $d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$0$ (Pure)** | **Qian** (*Qian*/*Qian*) | $111\,111$ | $63$ | — | $0$ | Line $6$ / Line $3$ | $1\oplus 1 = \mathbf{0}$ (clash) | $0$ (doubled pure) |
| **$1$ (Gen 1)** | **Gou** (*Xun*/*Qian*) | $011\,111$ | $31$ | $\oplus e_1$ (flip line 1) | $1$ | Line $1$ / Line $4$ | $0\oplus 1 = \mathbf{1}$ (resonant) | $1$ |
| **$2$ (Gen 2)** | **Dun** (*Gen*/*Qian*) | $001\,111$ | $15$ | $\oplus e_2$ (flip line 2) | $2$ | Line $2$ / Line $5$ | $0\oplus 1 = \mathbf{1}$ (resonant) | $2$ |
| **$3$ (Gen 3)** | **Pi** (*Kun*/*Qian*) | $000\,111$ | $7$ | $\oplus e_3$ (flip line 3) | $3$ | Line $3$ / Line $6$ | $0\oplus 1 = \mathbf{1}$ (resonant) | $3$ (antipodal trigrams) |
| **$4$ (Gen 4)** | **Guan** (*Kun*/*Xun*) | $000\,011$ | $3$ | $\oplus e_4$ (flip line 4) | $4$ | Line $4$ / Line $1$ | $0\oplus 0 = \mathbf{0}$ (clash) | $2$ |
| **$5$ (Gen 5)** | **Bo** (*Kun*/*Gen*) | $000\,001$ | $1$ | $\oplus e_5$ (flip line 5) | $5$ | Line $5$ / Line $2$ | $0\oplus 0 = \mathbf{0}$ (clash) | $1$ |
| **$6$ (Youhun)** | **Jin** (*Kun*/*Li*) | $000\,101$ | $5$ | $\oplus e_4$ (reflip line 4) | $4$ | Line $4$ / Line $1$ | $1\oplus 0 = \mathbf{1}$ (resonant) | $2$ |
| **$7$ (Guihun)** | **Dayou** (*Qian*/*Li*) | $111\,101$ | $61$ | $\oplus(e_1\oplus e_2\oplus e_3)$ | $1$ | Line $3$ / Line $6$ | $1\oplus 1 = \mathbf{0}$ (clash) | $1$ |

Observe the exact structural pattern: across Generations 1--3, flipping the lower trigram lines one by one places the flipped Yin governing line against the unflipped Yang responding line in the upper trigram ($x_{\text{shi}}\oplus x_{\text{ying}} = 1$, resonant response); across Generations 4--5, flipping lines 4 and 5 in the upper trigram makes the governing line Yin just like its already-flipped partner in the lower trigram ($x_{\text{shi}}\oplus x_{\text{ying}} = 0$); at Step 6 (*Youhun*, "Wandering Soul"), re-flipping line 4 restores opposite-polarity resonance ($1 \oplus 0 = 1$); and at Step 7 (*Guihun*, "Returning Soul"), flipping the entire lower trigram returns the distance from *Qian* from $4$ back to $1$.

3. **Explicit Verification of Partial Open-Shell $\mathbb{F}_2$-Adjacency Support $|S|(6-|S|) + (|S|\bmod 2)$ on $Q_6$**:
   Evaluating clauses (2) and (3) of Theorem `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]` for active direction subsets $S \subseteq \{1,\dots,6\}$ of size $s = |S|$ across the full range $0 \le s \le 6$:
   - $s = 1$ (one active line): $1 \times 5 = 5$ outside vertices + $(1 \bmod 2) = 1$ center return $= 6$ total vertices;
   - $s = 2$ (two active lines): $2 \times 4 = 8$ outside vertices + $(2 \bmod 2) = 0$ center return $= 8$ total vertices;
   - $s = 3$ (three active lines, e.g., the lower trigram $S = \{1,2,3\}$): $3 \times 3 = 9$ outside vertices (one flip in the lower trigram and one flip in the upper trigram, while all $\binom{3}{2} = 3$ double flips within the lower trigram cancel modulo $2$) + $(3 \bmod 2) = 1$ center return $= 10$ total vertices (the global maximum);
   - $s = 4$ (four active lines): $4 \times 2 = 8$ outside vertices + $(4 \bmod 2) = 0$ center return $= 8$ total vertices;
   - $s = 5$ (five active lines): $5 \times 1 = 5$ outside vertices + $(5 \bmod 2) = 1$ center return $= 6$ total vertices;
   - $s = 6$ (full open shell): $6 \times 0 = 0$ outside vertices (every distance-$2$ vertex is reached by $2$ paths and cancels modulo $2$) + $(6 \bmod 2) = 0$ center return $= 0$ total vertices.

| Active Line Count $s = |S|$ | $s=0$ | $s=1$ | $s=2$ | $s=3$ (Trigram-Half Peak) | $s=4$ | $s=5$ | $s=6$ (Full-Shell Cancellation) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Outside Non-Zero Vertices $s(6-s)$** | $0$ | $5$ | $8$ | **$9$** | $8$ | $5$ | $0$ |
| **Center Return Parity $s \bmod 2$** | $0$ | $1$ | $0$ | **$1$** | $0$ | $1$ | $0$ |
| **Total Non-Zero Support Size** | **$0$** | **$6$** | **$8$** | **$10$** | **$8$** | **$6$** | **$0$** |

The partial-shell $\mathbb{F}_2$-adjacency image attains its unique maximum support size of $10$ hexagrams precisely at the half-dimension split $s = 3$ corresponding to a three-line trigram.
:::

::: {#rem-xuan-ch02-s01-shaoyong-bouvet-leibniz-and-jingfang .remark title="Historical Note: Shao Yong's Lexicographic Order, the 1701 Bouvet-Leibniz Exchange, and Hypercube Coding Geometry"}
Popular accounts of the 1701--1703 correspondence between Joachim Bouvet and Gottfried Wilhelm Leibniz often stop at the observation that Shao Yong's Prior-to-Heaven sequence anticipates binary positional notation. Placing Shao Yong alongside Jing Fang inside the formal geometry of $Q_6 = \mathbb{F}_2^6$ reveals a richer mathematical synthesis:

1. **Shao Yong's Order Is Lexicographic Value Order; Jing Fang's Eight-Palace Order Is a Local Gray-Code Coset Walk**: Shao Yong's diagram establishes the positional bijection between $\mathbb{F}_2^6$ and the integers $\{0, 1, \dots, 63\}$, whereas Jing Fang's Eight Palaces (first century BCE) navigate the $192$ edges of the hypercube graph $Q_6$ via single-coordinate steps (`flip_adj`) followed by a rank-$3$ coset return.
2. **The Algebraic Meaning of the Three-Position *Shi-Ying* Offset**: Requiring the governing line $i_{\text{shi}}$ and responding line $i_{\text{ying}}$ to satisfy $|i_{\text{shi}} - i_{\text{ying}}| = 3$ aligns the two Cartesian factors of $\mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$ coordinate by coordinate, turning the classical doctrine of resonance (*ying*) versus clash (*di*) into the componentwise XOR observable $\alpha_r \oplus \beta_r$ between the lower and upper trigrams.
:::
