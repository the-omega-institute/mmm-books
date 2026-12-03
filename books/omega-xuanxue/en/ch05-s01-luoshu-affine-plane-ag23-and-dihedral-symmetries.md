# 5.1 The Lo Shu Magic Square: Order-Three Magic Lines, the Order-Three Affine Plane, and Dihedral Symmetries

> *"The Mingtang existed in antiquity and comprised nine halls... two, nine, four; seven, five, three; six, one, eight."* — *Da Dai Liji* (*Record of Rites by Dai the Elder*), *Mingtang*

In the opening of Chapter 5, we saw that the Nine Palaces Lo Shu arranges the integers $1$ through $9$ on a $3 \times 3$ grid so that all three rows, all three columns, and both main diagonals—eight lines in total—sum to $15$. Zhen Luan's Northern Zhou commentary on the *Shushu Jiyi* immortalized this configuration in the mnemonic: *"Wearing nine on the head and treading one underfoot, left three and right seven, two and four form the shoulders, six and eight form the feet, with five residing in the center."* Viewed through modern combinatorial geometry and matroid theory, this ancient square rests on three rigorous algebraic pillars:

1. **The Zero-Sum Collinearity Criterion on the Order-Three Affine Plane $\operatorname{AG}(2,3)$**: Identifying the $9 = 3^2$ cells of the Nine Palaces with the two-dimensional affine plane $\operatorname{AG}(2,3) \cong \mathbb{F}_3^2$ over the ternary field $\mathbb{F}_3 = \mathrm{ZMod}(3) = \{0, 1, 2\}$, three distinct cells $x, y, z \in \mathbb{F}_3^2$ lie on a common affine line if and only if their anchored ternary potential evaluations (or affine coordinates) satisfy the **zero-sum relation** $x + y + z = (0, 0) \pmod 3$.
2. **Lifting Obstructions and Cyclic Fiber Extensions of the Twelve Affine Lines**: The affine plane $\operatorname{AG}(2,3)$ contains exactly $12$ affine lines ($3$ rows, $3$ columns, $2$ central main diagonals, and $4$ wrap-around broken diagonals), each containing $3$ points, with every pair of distinct points joined by a unique line ($\binom{9}{2} / \binom{3}{2} = 36 / 3 = 12$). When these $12$ collinear triples are taken as omission non-bases of a rank-$3$ matroid on $\mathrm{Fin}(9)$, its integral lifting-obstruction quotient is $\mathbb{Z}$-linearly isomorphic to $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$; moreover, the ternary zero-sum line construction lifts over any cyclic fiber $\mathrm{ZMod}(s)$ ($s > 0$) to a saturated omission family on $(\mathrm{ZMod}(3))^d \times \mathrm{ZMod}(s)$.
3. **Symmetry Breaking from $\operatorname{AG}(2,3)$ to the Dihedral Group $D_4$ and Cardinal-Corner Lattice Routing**: Why does $\operatorname{AG}(2,3)$ possess $12$ affine lines while the Lo Shu square has only $8$ magic lines summing to $15$? Because ordinary integer addition $L_{i,j} = 3 A_{i,j} + B_{i,j} + 1$ does not wrap carries modulo $3$, causing the $4$ non-central wrap-around diagonals to split their integer sums into $24, 6, 18, 12$. This integral symmetry breaking reduces the magic-sum symmetry group from the full affine group $\operatorname{AGL}(2, \mathbb{F}_3)$ (of order $432$) to the **dihedral group $D_4$ of order $8$** fixing the central cell $(0, 0)$, while partitioning the surrounding eight palaces into four cardinal Manhattan steps (`squareAdj`) and eight-neighbor strong-product king steps (`kingAdj`).

---

## 5.1.1 Ternary Potential Evaluations and Zero-Sum Collinearity on $\operatorname{AG}(2,3)$

In the ternary field $\mathbb{F}_3 = \{-1, 0, +1\} \cong \{2, 0, 1\}$, any three distinct elements form a permutation of $\{0, 1, 2\}$ and sum to $0 + 1 + 2 \equiv 0 \pmod 3$, while any three identical elements also sum to $a + a + a = 3a \equiv 0 \pmod 3$. Consequently, on the two-dimensional affine plane $\operatorname{AG}(2,3) = \mathbb{F}_3^2$, three distinct points $p_1, p_2, p_3 \in \mathbb{F}_3^2$ are collinear if and only if in each coordinate they are either all equal or all distinct—which is equivalent to the vector zero-sum equation:

$$
p_1 + p_2 + p_3 = (0, 0) \quad \text{in } (\mathrm{ZMod}(3))^2.
$$

In our formalized matroid potential theory, even without presupposing coordinate charts, given any finite point set $P$ of size $3^d$ and an injectively listed family of triples with at most one triple through each distinct pair (such as the $12$ lines of $\operatorname{AG}(2,3)$), evaluation in a basis of the $d$-dimensional anchored ternary potential space (`point_potential_evaluations`) is automatically a bijection $P \to (\mathrm{ZMod}(3))^d$ that characterizes the third point of every listed triple by the zero-sum relation $-x - y \equiv 2x + 2y \pmod 3$.

::: {.definition #def-xuan-ch05-s01-ag23-omission-potential-and-loshu-d4 title="Order-Three Affine Collinear Triples, Lo Shu Orthogonal Latin Coding, and Cardinal-Corner Adjacency"}
(**MODEL**) On the Nine-Palace point set $P = \mathrm{Fin}(9) \cong (\mathrm{ZMod}(3))^2$ and the integer lattice $\mathbb{Z} \times \mathbb{Z}$, we define four algebraic and graph-theoretic structures:

1. **Anchored Ternary Potential Space and Zero-Sum Omission Triples**: For a finite point set $P$ equipped with a family $\mathcal{L}$ of injectively listed triples having at most one triple through each distinct pair, the $d$-dimensional anchored ternary potential evaluation $\mathrm{eval} : P \to (\mathrm{ZMod}(3))^d$ maps every triple $\{x, y, z\} \in \mathcal{L}$ to a zero-sum triple $\mathrm{eval}(x) + \mathrm{eval}(y) + \mathrm{eval}(z) = 0$. When $d = 2$ and $|P| = 9$, $\mathcal{L}$ consists of the $12$ affine lines of $\operatorname{AG}(2,3)$.
2. **Base-$3$ Orthogonal Latin Representation of the Lo Shu Magic Square**: In centered coordinates $(i, j) \in \{-1, 0, +1\}^2 \cong (\mathrm{ZMod}(3))^2$, define the high-digit Latin functional $A(i, j) := (i - j + 1) \bmod 3 \in \{0, 1, 2\}$ and the low-digit Latin functional $B(i, j) := (i + j + 1) \bmod 3 \in \{0, 1, 2\}$, so that each Lo Shu entry is the integer

   $$
   L(i, j) := 3 A(i, j) + B(i, j) + 1 \;\in\; \{1, 2, \dots, 9\}.
   $$

3. **Dihedral Symmetry Group $D_4$ Preserving the Eight Magic Lines**: Define the eight Lo Shu magic lines $\mathcal{L}_{\mathrm{magic}} \subset \mathcal{L}$ to be the $3$ rows, $3$ columns, and $2$ central diagonals $\{i = j\}, \{i = -j\}$. The group of grid bijections preserving $\mathcal{L}_{\mathrm{magic}}$ and its integer line sum $15$ is the dihedral group $D_4 = \langle r, s \mid r^4 = s^2 = 1,\, srs = r^{-1}\rangle$ of order $8$, generated by the $90^\circ$ rotation $r(i, j) = (-j, i)$ and the horizontal reflection $s(i, j) = (i, -j)$.
4. **Four-Cardinal Manhattan Adjacency (`squareAdj`) and Eight-Neighbor King Adjacency (`kingAdj`)**: On $\mathbb{Z} \times \mathbb{Z}$, two points $p = (x_1, y_1)$ and $q = (x_2, y_2)$ satisfy $\mathrm{squareAdj}(p, q)$ if and only if $|x_1 - x_2| + |y_1 - y_2| = 1$ (the four cardinal neighbors `neighbors`, corresponding to *Kǎn* $1$, *Zhèn* $3$, *Duì* $7$, and *Lí* $9$ around Center $5$), and satisfy $\mathrm{kingAdj}(p, q)$ if and only if $p \neq q$ and $\max(|x_1 - x_2|, |y_1 - y_2|) \le 1$ (adding the four corner palaces *Xùn* $4$, *Kūn* $2$, *Gèn* $8$, and *Qián* $6$).
:::

This definition translates the classical mnemonic of the Nine Palaces directly into ternary linear algebra and lattice adjacency geometry. We now state the foundational bijection and zero-sum characterization theorem for anchored ternary potential spaces.

::: {.theorem #thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line title="Ternary Point-Potential Evaluation Theorem and Zero-Sum Collinearity on 3ᵈ Points" lean="D5/S3/Combinatorics/Matroids/RankThreeOmissionPotentialFibers.point_potential_evaluations"}
Given a finite point set and injectively listed triples with at most one triple through each distinct pair, evaluation $\mathrm{eval}$ in a basis of the anchored ternary potential space of dimension $d$ surjects onto $(\mathrm{ZMod}(3))^d$ with equinumerous fibers. Furthermore, if the point set has cardinality $3^d$ (such as $d = 2$ and $3^2 = 9$ for the Nine Palaces), then $\mathrm{eval}$ is injective (hence bijective onto $(\mathrm{ZMod}(3))^d$), and the third point of any listed triple is uniquely characterized by the zero-sum relation $\mathrm{eval}(x) + \mathrm{eval}(y) + \mathrm{eval}(z) = 0$ for each distinct pair.
:::

::: {.proof}
Each listed triple imposes a zero-sum linear relation over $\mathrm{ZMod}(3)$; taking the quotient by the subspace of triple relations yields the $d$-dimensional anchored ternary potential space. Evaluating points against a basis of this potential space defines an affine map onto $(\mathrm{ZMod}(3))^d$ whose fibers are translates of the kernel, proving surjectivity and equal fiber cardinalities. When the point set has cardinality $3^d = |(\mathrm{ZMod}(3))^d|$, an equinumerous surjection between finite sets of equal size is necessarily injective (with singleton fibers); for any distinct pair of points with evaluations $u \neq v \in (\mathrm{ZMod}(3))^d$, the unique third point of a listed triple through them is characterized by the zero-sum condition $w = -(u + v)$ in $(\mathrm{ZMod}(3))^d$. The full proof is checked by the Lean kernel.
:::

::: {.viz src="luoshu-torus" preset="twelve" height="500"}
**Four wrap-around lines join in: 24, 6, 18, 12.** The window is still centred on $5$. Read as $\operatorname{AG}(2, 3)$ it has four more lines that wrap around: in the plane they leave the window by one cell (the dashed square is the cell that wraps back), they are drawn in magenta, and they sum to $24, 6, 18, 12$, not $15$; yet their $(\Sigma A, \Sigma B)$ on the right are still $\equiv (0, 0) \pmod 3$. Checking all $84$ triples of the window one by one, the zero-sum ones are exactly these twelve lines, which is the theorem above in the case of the nine-cell grid ($3^d = 9$), the third point being fixed by the zero-sum relation with the first two, checked case by case.
:::

---

## 5.1.2 Cyclic Fiber Lifts of Affine Lines and Integral Lifting-Obstruction Factors

When we view the $12$ affine lines of $\operatorname{AG}(2,3)$ as the omission non-bases of a rank-$3$ matroid on $\mathrm{Fin}(9)$, two structural questions arise: first, can the ternary zero-sum line family on $(\mathrm{ZMod}(3))^d$ be lifted across a cyclic fiber $\mathrm{ZMod}(s)$ of arbitrary positive size $s > 0$ while preserving potential dimension $d$ and saturating the pair-count bound? Second, what is the exact torsion module measuring the obstruction to lifting the ternary potential relations of the $\operatorname{AG}(2,3)$ matroid on $\mathrm{Fin}(9)$ to integral potentials over $\mathbb{Z}$?

The theorem below resolves both questions: `exists_lifted_omission_family` constructs a saturated family of injective triples on $(\mathrm{ZMod}(3))^d \times \mathrm{ZMod}(s)$ with $6|\mathcal{T}| = 3^d(3^d - 1)s^2$ and potential dimension $d$, while `affine_plane_lifting_obstruction_cyclic_factors` proves that the integral lifting-obstruction quotient of the $\operatorname{AG}(2,3)$ matroid on $\mathrm{Fin}(9)$ decomposes $\mathbb{Z}$-linearly as $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$.

::: {.theorem #thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction title="Cyclic-Fiber Lifted Omission Family Theorem and Integral Lifting-Obstruction Decomposition for AG(2,3)" lean="D5/S3/Combinatorics/Matroids/RankThreeOmissionPairCount.exists_lifted_omission_family D5/S3/Combinatorics/Matroids/RankThreeOmissionPotentials.affine_plane_lifting_obstruction_cyclic_factors"}
In the rank-$3$ matroid omission-potential modules, the following two structural theorems hold:

1. **Existence of Lifted Omission Families over Cyclic Fibers (`exists_lifted_omission_family`)**: For every dimension $d \in \mathbb{N}$ and positive cyclic fiber size $s > 0$, there exists a finite family $\mathcal{T}$ of injective triples on $(\mathrm{ZMod}(3))^d \times \mathrm{ZMod}(s)$ with at most one triple through each distinct pair, anchored ternary potential dimension $d$, and triple count satisfying:

   $$
   6 \cdot |\mathcal{T}| = 3^d (3^d - 1) s^2.
   $$

2. **Cyclic Factor Decomposition of the Integral Lifting Obstruction on $\operatorname{AG}(2,3)$ (`affine_plane_lifting_obstruction_cyclic_factors`)**: If a rank-$3$ matroid on $\mathrm{Fin}(9)$ has as its bases precisely the triples outside the twelve listed affine lines of $\operatorname{AG}(2,3)$, then its integral lifting-obstruction quotient is $\mathbb{Z}$-linearly equivalent to:

   $$
   (\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \;\times\; (\mathrm{Fin}(2) \to \mathrm{ZMod}(3)).
   $$
:::

::: {.proof}
For part 1 (`exists_lifted_omission_family`), each affine zero-sum triple $u + v + w = 0$ of distinct points in $(\mathrm{ZMod}(3))^d$ is lifted by pairing its vertices with fiber coordinates $(a, b, c) \in (\mathrm{ZMod}(s))^3$ satisfying $a + b + c = 0 \pmod s$. Because any two points $((u, a), (v, b))$ with $u \neq v$ uniquely determine the third point $(-(u + v), -(a + b))$, at most one triple passes through each distinct pair, each ordered base triple lifts in $s^2$ ways to yield $6|\mathcal{T}| = 3^d(3^d - 1)s^2$, and the zero-sum fiber lift preserves the ternary potential dimension $d$. For part 2 (`affine_plane_lifting_obstruction_cyclic_factors`), reducing the integral incidence relation matrix of the twelve affine lines on $\mathrm{Fin}(9)$ into invariant factors computes the torsion quotient of the lifting-obstruction module and establishes an explicit $\mathbb{Z}$-linear equivalence with $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$. The full proof is checked by the Lean kernel.
:::

---

## 5.1.3 Cardinal and Corner Lattice Routing: Square-to-King Rotation Duality and Strong Path Products

In the spatial geometry of the Nine Palaces, the eight outer palaces around Center $5$ divide naturally into two orbits under the dihedral group $D_4$:

- **The Four Cardinal Palaces (*Sìzhèng gōng*: North *Kǎn* $1$, East *Zhèn* $3$, West *Duì* $7$, South *Lí* $9$)**: at Manhattan distance $1$ from Center $(0, 0)$, corresponding to orthogonal `squareAdj` steps (`neighbors`) on $\mathbb{Z} \times \mathbb{Z}$;
- **The Four Corner Palaces (*Sìwéi gōng*: Southeast *Xùn* $4$, Southwest *Kūn* $2$, Northeast *Gèn* $8$, Northwest *Qián* $6$)**: at Chebyshev distance $1$ and Manhattan distance $2$ from Center $(0, 0)$, which together with the four cardinal steps form the eight-neighbor king adjacency graph `kingAdj`.

The lattice-routing theorem below establishes two exact algebraic bridges between these adjacencies: first, the $45^\circ$-scaled affine rotation-reflection $\mathrm{rotate}(x, y) = (x + y + 25,\, x - y + 1705)$ transports `squareAdj` on $\mathbb{Z} \times \mathbb{Z}$ bijectively onto `kingAdj` on its image; second, on any finite $n \times m$ grid (including the $3 \times 3$ Nine-Palace grid), the **strong product** of two path graphs $\mathrm{pathGraph}(n) \boxtimes \mathrm{pathGraph}(m)$ is equivalent to `kingAdj` on the integer coordinate representatives.

::: {.theorem #thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product title="Square Adjacency Characterization, Square-to-King Rotation Duality, and Strong-Product King Adjacency" lean="D5/S3/Combinatorics/Graph/Products/LatticeRouting.squareAdj_iff_mem D5/S3/Combinatorics/Graph/Products/LatticeRouting.rotation_adjacency D5/S3/Combinatorics/Graph/Products/LatticeRouting.strong_paths_iff"}
In the lattice-routing and graph-product modules, the following three equivalence theorems hold:

1. **Orthogonal Square Adjacency via Four-Neighbor Membership (`squareAdj_iff_mem`)**: For any two lattice points $p, q \in \mathbb{Z} \times \mathbb{Z}$, $\mathrm{squareAdj}(p, q)$ holds if and only if $q \in \mathrm{neighbors}(p)$.
2. **Affine Rotation Duality between Square and King Adjacency (`rotation_adjacency`)**: Under the affine lattice map $\mathrm{rotate}(x, y) = (x + y + 25,\, x - y + 1705)$, any two points $p, q \in \mathbb{Z} \times \mathbb{Z}$ satisfy king adjacency in the image if and only if they satisfy orthogonal square adjacency in the domain:
   $$
   \mathrm{kingAdj}\bigl(\mathrm{rotate}(p),\, \mathrm{rotate}(q)\bigr) \;\Longleftrightarrow\; \mathrm{squareAdj}(p, q).
   $$
3. **Strong Product of Path Graphs and King Adjacency (`strong_paths_iff`)**: For any dimensions $n, m \in \mathbb{N}$ and grid vertices $p, q \in \mathrm{Fin}(n) \times \mathrm{Fin}(m)$, adjacency in the strong product of two path graphs is equivalent to king adjacency of their integer representatives:
   $$
   \bigl(\mathrm{strongProduct}(\mathrm{pathGraph}(n), \mathrm{pathGraph}(m))\bigr).\mathrm{Adj}(p, q) \;\Longleftrightarrow\; \mathrm{kingAdj}\bigl((p_1, p_2),\, (q_1, q_2)\bigr).
   $$
:::

::: {.proof}
For part 1 (`squareAdj_iff_mem`), a unit Manhattan distance $|x_1 - x_2| + |y_1 - y_2| = 1$ over $\mathbb{Z}$ holds if and only if the displacement $(x_2 - x_1, y_2 - y_1)$ belongs to $\{(\pm 1, 0), (0, \pm 1)\}$, which is the defining list of $\mathrm{neighbors}(p)$. For part 2 (`rotation_adjacency`), setting $\Delta x = x_2 - x_1$ and $\Delta y = y_2 - y_1$ gives $\mathrm{rotate}(q) - \mathrm{rotate}(p) = (\Delta x + \Delta y,\, \Delta x - \Delta y)$; since $\max(|\Delta x + \Delta y|, |\Delta x - \Delta y|) = |\Delta x| + |\Delta y|$, unit Chebyshev distance between the rotated images is equivalent to unit Manhattan distance $|\Delta x| + |\Delta y| = 1$ between $p$ and $q$. For part 3 (`strong_paths_iff`), unfolding the strong product of $\mathrm{pathGraph}(n)$ and $\mathrm{pathGraph}(m)$ shows that $p$ and $q$ are adjacent if and only if $p \neq q$, $|p_1 - q_1| \le 1$, and $|p_2 - q_2| \le 1$, which is precisely $\mathrm{kingAdj}$ on $((p_1, p_2), (q_1, q_2))$. The full proof is checked by the Lean kernel.
:::

---

## 5.1.4 Worked Audit: All Twelve Affine Lines of $\operatorname{AG}(2,3)$ and the Eight $D_4$ Orientations of the Lo Shu Square

In the worked example below, we audit all $12$ affine lines of $\operatorname{AG}(2,3)$ on the Lo Shu grid—comparing their mod-$3$ zero-sum coordinates against their integer sums—and enumerate all $8$ normal magic squares of order $3$ generated by the dihedral group $D_4$.

::: {.example #ex-xuan-ch05-s01-ag23-twelve-lines-and-d4-eight-squares title="Complete Audit of the Twelve Affine Lines of AG(2,3) and the Eight Dihedral D₄ Orientations of the Lo Shu Square"}
1. **Dual Audit of the $12$ Affine Lines of $\operatorname{AG}(2,3)$ over $\mathrm{ZMod}(3)$ and over $\mathbb{Z}$**:
   Using centered coordinates $(i, j) \in \{-1, 0, +1\}^2 \cong \mathbb{F}_3^2$ on $\mathbf{L} = \begin{pmatrix}4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6\end{pmatrix}$, we classify the $12$ affine lines into $4$ parallel pencil classes of $3$ lines each:

   | Parallel Pencil Class | Line Equation ($\bmod\, 3$) | Three Palaces (Trigram & Number) | $(\mathbf{A}, \mathbf{B})$ Coordinate Triple | $\bmod\, 3$ Vector Sum | Integer Sum $\sum L$ | Lo Shu Magic Line? |
   | :--- | :---: | :--- | :---: | :---: | :---: | :---: |
   | **Horizontal Rows** | $i \equiv -1$ | *Xùn* $4$, *Lí* $9$, *Kūn* $2$ | $(1,0),(2,2),(0,1)$ | $(0,0)$ | $4+9+2 = 15$ | **Yes** (Top row) |
   | (Slope $0$) | $i \equiv 0$ | *Zhèn* $3$, Center $5$, *Duì* $7$ | $(0,2),(1,1),(2,0)$ | $(0,0)$ | $3+5+7 = 15$ | **Yes** (Middle row) |
   | | $i \equiv +1$ | *Gèn* $8$, *Kǎn* $1$, *Qián* $6$ | $(2,1),(0,0),(1,2)$ | $(0,0)$ | $8+1+6 = 15$ | **Yes** (Bottom row) |
   | **Vertical Columns** | $j \equiv -1$ | *Xùn* $4$, *Zhèn* $3$, *Gèn* $8$ | $(1,0),(0,2),(2,1)$ | $(0,0)$ | $4+3+8 = 15$ | **Yes** (Left column) |
   | (Slope $\infty$) | $j \equiv 0$ | *Lí* $9$, Center $5$, *Kǎn* $1$ | $(2,2),(1,1),(0,0)$ | $(0,0)$ | $9+5+1 = 15$ | **Yes** (Middle column) |
   | | $j \equiv +1$ | *Kūn* $2$, *Duì* $7$, *Qián* $6$ | $(0,1),(2,0),(1,2)$ | $(0,0)$ | $2+7+6 = 15$ | **Yes** (Right column) |
   | **Main-Diagonal Pencil** | $i - j \equiv 0$ | *Xùn* $4$, Center $5$, *Qián* $6$ | $(1,0),(1,1),(1,2)$ | $(0,0)$ | $4+5+6 = 15$ | **Yes** (Main diagonal) |
   | (Slope $+1$) | $i - j \equiv +1$ | *Zhèn* $3$, *Kǎn* $1$, *Kūn* $2$ | $(0,2),(0,0),(0,1)$ | $(0,0)$ | $3+1+2 = 6 \neq 15$ | **No** (Broken, $\mathbf{A}\equiv 0$) |
   | | $i - j \equiv -1$ | *Lí* $9$, *Duì* $7$, *Gèn* $8$ | $(2,2),(2,0),(2,1)$ | $(0,0)$ | $9+7+8 = 24 \neq 15$ | **No** (Broken, $\mathbf{A}\equiv 2$) |
   | **Anti-Diagonal Pencil** | $i + j \equiv 0$ | *Kūn* $2$, Center $5$, *Gèn* $8$ | $(0,1),(1,1),(2,1)$ | $(0,0)$ | $2+5+8 = 15$ | **Yes** (Anti-diagonal) |
   | (Slope $-1$) | $i + j \equiv -1$ | *Xùn* $4$, *Duì* $7$, *Kǎn* $1$ | $(1,0),(2,0),(0,0)$ | $(0,0)$ | $4+7+1 = 12 \neq 15$ | **No** (Broken, $\mathbf{B}\equiv 0$) |
   | | $i + j \equiv +1$ | *Lí* $9$, *Zhèn* $3$, *Qián* $6$ | $(2,2),(0,2),(1,2)$ | $(0,0)$ | $9+3+6 = 18 \neq 15$ | **No** (Broken, $\mathbf{B}\equiv 2$) |

   Every single one of the $12$ affine lines satisfies the mod-$3$ zero-sum criterion $(A_1+A_2+A_3, B_1+B_2+B_3) \equiv (0, 0) \pmod 3$ of [@thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line]; however, the $4$ non-central broken diagonals lie along level sets where either $A \equiv 0, 2$ or $B \equiv 0, 2$ is constant, shifting their integer sums away from $15$ by $\pm 9$ or $\pm 3$. Furthermore, by [@thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction], clause (1), setting $d = 2$ and $s = 1$ gives $6|\mathcal{T}| = 3^2(3^2 - 1)\cdot 1^2 = 72$, corresponding to the $|\mathcal{T}| = 12$ undirected affine lines ($72$ ordered collinear triples), while the integral lifting-obstruction quotient $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$ in clause (2) captures the exact torsion obstruction separating mod-$3$ zero-sum lines from integral potentials.
2. **Complete Enumeration of the $8$ Normal Order-Three Magic Squares under $D_4$**:
   Writing each $3 \times 3$ square by its three rows `abc / def / ghi`, the action of $D_4 = \{e, r, r^2, r^3, s, sr, sr^2, sr^3\}$ generates all $8$ normal magic squares of order $3$ (fixing $5$ at the center, permuting the cardinal odd set $\{1, 3, 7, 9\}$ on the orthogonal cross, and permuting the corner even set $\{2, 4, 6, 8\}$ on the four corners, in accordance with [@thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product]):

   - $e$ (Standard Lo Shu, wearing $9$ and treading $1$, left $3$ and right $7$): `492 / 357 / 816`;
   - $s$ (Horizontal reflection, left $7$ and right $3$): `294 / 753 / 618` (the exact row sequence recorded in *Da Dai Liji · Mingtang*);
   - $r$ ($90^\circ$ counterclockwise rotation): `276 / 951 / 438`;
   - $sr$ (Main-diagonal transpose): `438 / 951 / 276`;
   - $r^2$ ($180^\circ$ central inversion, wearing $1$ and treading $9$): `618 / 753 / 294`;
   - $sr^2$ (Vertical reflection): `816 / 357 / 492`;
   - $r^3$ ($90^\circ$ clockwise rotation): `834 / 159 / 672`;
   - $sr^3$ (Anti-diagonal transpose): `672 / 159 / 834`.

   Direct inspection confirms that any $3 \times 3$ arrangement of $\{1, \dots, 9\}$ whose eight row, column, and main-diagonal sums equal $15$ belongs to this single $8$-element $D_4$ orbit.
:::

::: {.viz src="luoshu-torus" preset="eight" height="500"}
**All 9! arrangements: exactly 8 magic squares.** All $9! = 362880$ arrangements of $1$ to $9$ are tried, and exactly $8$ have their three rows, three columns and two diagonals equal to $15$. The figure adds in turn the eight squares obtained from the Lo Shu itself, its three turns and its four flips, the amber frame marking the one just added; they are distinct and are exactly these $8$, the centre always $5$, the odd numbers in cyan always on the cross and the even ones always in the corners.
:::

::: {.remark #rem-xuan-ch05-s01-mingtang-zhengxuan-and-affine-matroids title="Historical Notes: The Da Dai Liji '2-9-4' Orientation, Cardinal-Corner Partition, and Affine Matroids"}
It is historically instructive that the *Mingtang* chapter of the *Da Dai Liji* records the three rows of the Nine Halls as "2-9-4, 7-5-3, 6-1-8" (`294 / 753 / 618`), which differs from the later Song-dynasty diagram (`492 / 357 / 816`) popularized by Zhu Xi and Cai Yuanding's *Yixue Qimeng* by the horizontal reflection $s \in D_4$. Because the Son of Heaven in the Mingtang ritual hall stood in the north facing south ("with his back to the screen facing south"), his own left hand pointed east ($3$) and his right hand pointed west ($7$); recording the halls from the sovereign's egocentric left-to-right perspective yields `294 / 753 / 618`, whereas viewing the south-at-top map from the front yields `492 / 357 / 816`. In modern combinatorics, the $9$ points and $12$ zero-sum lines of $\operatorname{AG}(2,3)$ form the unique Steiner triple system $S(2, 3, 9)$ of order $9$, serving as the minimal non-trivial testbed for ternary matroid representation theory and orthogonal Latin square designs.
:::
