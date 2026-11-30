# Chapter 2 Dao Generates One, Two, Three: Homogeneous Projective Closure, Origin-Free Heaps, and the Ternion Three-Sphere

> *"Dao generates One, One generates Two, Two generates Three, Three generates the myriad things. The myriad things carry Yin and embrace Yang, achieving harmony through their dynamic interplay."* -- Laozi, *Daodejing*, Chapter 42
>
> *"A dyad together with its relation is a field---or rather, when a past state passes through a relation to become a present state, and the relation of that relation deduces the future state, is that not the field?"* -- Auric

In Chapter 1, we saw how the genus-1 Clifford-Hopf Heegaard splitting of the compact unit-quaternion three-sphere $\mathbb{T}_3 \cong S^3$ generates the planar Taiji diagram, its Hopf-linked fisheyes, and the three $\pi$-free laws of the S-arc. Yet a deeper ontological question immediately arises: **why must the fundamental rotor manifold of this system be a three-dimensional sphere $S^3$ (with tangent dimension $d=3$), rather than a one-dimensional circle $S^1$, a two-dimensional flat torus $T^2$, or an arbitrary higher-dimensional space?**

Twenty-five centuries ago, Chapter 42 of the *Daodejing* formulated the most famous generative thesis in Eastern metaphysics: *"Dao generates One, One generates Two, Two generates Three, Three generates the myriad things."* Traditional commentaries either treated "One, Two, Three" as cosmological metaphors (vital qi, Yin-Yang, and Heaven-Earth-Humanity) or reduced them to trivial counting. Within the formalized architecture of `AXIOM-Omega` and `OmegaMath`, however, this four-step sequence is an exact **dimension-rank deduction cascade**: starting from an origin-free ternary comparison heap (*Dao*), passing through homogeneous projective closure and temporary base-point anchoring (*One*), confronting the abelian deadlock of 1D and 2D tangent planes (*Two*), and closing uniquely at dimension $2+1=3$ where two non-collinear directions plus their orthogonal commutator cross-product relation lock the canonical 3D ternion three-sphere $\mathbb{T}_3 \cong S^3$ (*Three*) and generate unbounded state trajectories via Chebyshev heap recurrences (*the myriad things*).

---

## 2.1 Dao and Origin-Free Heaps: Ternary Comparison Without a Privileged Origin

Why does *Laozi* place *Dao* before *One* (just as Zhou Dunyi places *Wuji* before *Taiji*)? In standard group theory or vector algebra, one always begins by postulating a privileged identity element $e$ or origin $0$---thereby presupposing "One" by fiat. Without a fixed identity, a binary product $x \cdot y$ cannot even be written down.

`AXIOM-Omega` removes this arbitrary origin privilege: the primitive algebraic structure of comparison is an **origin-free heap (Prüfer-Baer ternary comparison)**. Given any three states $x, y, z \in M$, the fundamental operation is not binary multiplication, but the ternary relative transfer that takes the relation of $x$ to a pivot state $y$ and applies it to $z$:

$$
T(x, y, z) := x\,y^{-1}\,z \qquad (\text{realized on homogeneous integer quaternion rays as }\mathrm{triad}(x,y,z) := x\,\bar{y}\,z).
$$

Prior to selecting a reference state, every point of the manifold stands on equal footing---this unanchored relational medium is *Dao* (*Wuji*). As soon as an observer chooses any arbitrary state $o \in M$ as a local reference pivot (*"Dao generates One"*), the origin-free ternary heap induces a complete group structure $(M, \cdot_o, o)$ anchored at $o$, while any change of base point from $o$ to $o'$ acts as an exact bijection on $M$.

::: {.definition #def-xuan-ch02-dao-generative-ladder title="The AXIOM-Ω Dimension-Rank Generative Ladder of Laozi Chapter 42 (Dao → 1 → 2 → 3 → Myriad Things)"}
Within `OmegaMath` and `AXIOM-Omega`, the classical generative cascade *"Dao $\to$ One $\to$ Two $\to$ Three $\to$ Myriad Things"* corresponds to five hierarchical algebraic-geometric structures:

1. **Dao (Origin-Free Ternary Heap and Homogeneous Ray Equivalence)**: An unanchored ternary comparison system $(M, T, \kappa)$ whose ternary transfer $T(x,y,z)$ obeys left absorption $T(x,x,z) \sim z$, right absorption $T(x,z,z) \sim x$, and five-term para-associativity $T(T(x,y,z),u,v) \sim T(x,y,T(z,u,v))$, while its fidelity reading obeys right heap gauge invariance $\kappa(T(a,u,v), T(b,u,v)) = \kappa(a,b)$;
2. **Dao Generates One (Homogeneous Projective Closure and Local Base-Point Anchoring)**: First, nonzero integer pairs $(p,q)$ modulo scale eliminate the singularity $\infty$ to form the closed rational projective circle $\mathbb{QP}^1$ ($\kappa + \mathrm{spread} \equiv 1$); second, selecting any arbitrary reference state $o \in M$ as local identity $\mathbf{1}_o$ anchors a local group coordinate chart;
3. **One Generates Two (Binary Non-Collinear Tangent Directions and the Abelian Deadlock)**: From the reference state $o$, two independent (non-collinear) infinitesimal displacement directions $\mathbf{X}, \mathbf{Y} \in T_o M$ span a binary comparison plane (*"a past state passing through a relation to become a present state"*). In dimension $d=1$ and in any 2D abelian plane ($d=2$), sequential transfers commute ($[\mathbf{X},\mathbf{Y}]=0$) and generate zero orthogonal normal field;
4. **Two Generates Three ($2+1=3$: Binary Directions Plus Orthogonal Commutator Relation Lock the 3D Ternion Manifold)**: Once the ternary heap is noncommutative ($T(x,o,y) \neq T(y,o,x)$), the Lie bracket commutator (*"the relation of the relation"*) $[\mathbf{X},\mathbf{Y}] = \mathbf{X}\mathbf{Y} - \mathbf{Y}\mathbf{X} = 2(\mathbf{X} \times \mathbf{Y})$ of two non-collinear tangent vectors $\mathbf{X}, \mathbf{Y}$ is strictly orthogonal to both $\mathbf{X}$ and $\mathbf{Y}$ with positive squared norm. Thus **2 binary directions + 1 orthogonal commutator direction = 3 complete tangent dimensions**, uniquely locking the rational projective ternion manifold $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ and the real unit-quaternion three-sphere $S^3(1)$;
5. **Three Generates the Myriad Things (Ternary Reflection Iteration and Chebyshev Trajectories)**: On the 3D ternion three-sphere, iterating the ternary heap reflection $x_{n+2} = T(x_{n+1}, x_n, x_{n+1}) = x_{n+1}\overline{x_n}x_{n+1}$ from any pair of initial states $(x_0, x_1)$ generates infinite discrete rotor trajectories governed by Chebyshev polynomials $(T_n, U_n)$ of the first and second kinds.
:::

---

## 2.2 One Generates Two, Two Generates Three: Why 1D and 2D Abelian Planes Deadlock and $2+1=3$ Locks the 3D Tangent Space

Let us examine the exact mechanism of *"One generates Two, Two generates Three."* Why does a pair of directions generate a third direction, and why does this generative process close precisely at spatial dimension $d=3$?

In the tangent space $\mathfrak{g} = T_{\mathbf{1}}M$ at an anchored reference state $o \equiv \mathbf{1}$, consider two non-collinear tangent vectors $\mathbf{X}, \mathbf{Y} \in \mathfrak{g}$:

- **In dimension $d=1$**: Every tangent vector is collinear ($\mathbf{Y} = \lambda \mathbf{X}$); the space cannot even host two independent directions and reduces to the single-phase circle $S^1$.
- **In dimension $d=2$ with an adjoint-invariant positive-definite metric**: Because the orthogonal Lie algebra $\mathfrak{so}(2)$ is one-dimensional, any two-dimensional real Lie algebra equipped with an invariant positive-definite inner product is necessarily abelian ($[\mathbf{X},\mathbf{Y}] = 0$). Even though $\mathbf{X}$ and $\mathbf{Y}$ span a 2D plane, the second-order relational discrepancy between applying $\mathbf{X}$ then $\mathbf{Y}$ versus applying $\mathbf{Y}$ then $\mathbf{X}$ vanishes identically! The two-dimensional plane suffers an **abelian deadlock**, unable to bootstrap a third orthogonal axis from within.

Only when noncommutativity is active (`noncommutative_iff`: $\exists x,y,\, T(x,o,y) \neq T(y,o,x)$) does the dimensional bootstrap occur. In the pure imaginary quaternion tangent space $\mathrm{Im}\,\mathbb{H} \cong \mathbb{R}^3$, the quaternion product of two pure imaginary vectors $\mathbf{X}, \mathbf{Y}$ is $\mathbf{X}\mathbf{Y} = -\langle\mathbf{X},\mathbf{Y}\rangle + \mathbf{X}\times\mathbf{Y}$. Their scalar parts cancel in the commutator, leaving a purely imaginary vector equal to twice the 3D Euclidean cross product:

$$
[\mathbf{X}, \mathbf{Y}]_{\mathrm{Lie}} := \mathbf{X}\mathbf{Y} - \mathbf{Y}\mathbf{X} = 2(\mathbf{X} \times \mathbf{Y}).
$$

By Lagrange's identity (`lagrange_identity`), this commutator vector is orthogonal to both inputs and has strictly positive norm whenever $\mathbf{X}$ and $\mathbf{Y}$ are non-collinear:

$$
\langle [\mathbf{X},\mathbf{Y}],\, \mathbf{X}\rangle = 0, \qquad \langle [\mathbf{X},\mathbf{Y}],\, \mathbf{Y}\rangle = 0, \qquad \bigl\|[\mathbf{X},\mathbf{Y}]\bigr\|^2 = 4\left(\|\mathbf{X}\|^2\|\mathbf{Y}\|^2 - \langle\mathbf{X},\mathbf{Y}\rangle^2\right) > 0.
$$

This is the exact formalization of Auric's aphorism **"A dyad together with its relation is a Three-field"**: $\mathbf{X}$ and $\mathbf{Y}$ form the binary dyad ("Two"), while their noncommutative Lie bracket $[\mathbf{X},\mathbf{Y}] = 2(\mathbf{X}\times\mathbf{Y})$ is the orthogonal relational axis ("the relation of the relation") that elevates the dyad into a three-dimensional tangent space ($2+1=3$). Because the cross product of any two vectors in $\mathbb{R}^3$ closes cyclically within the same three axes ($\mathbf{i}\times\mathbf{j}=\mathbf{k},\, \mathbf{j}\times\mathbf{k}=\mathbf{i},\, \mathbf{k}\times\mathbf{i}=\mathbf{j}$), the tangent algebra closes completely at $d=3$ without escaping into a fourth imaginary tangent dimension.

::: {.theorem #thm-xuan-ch02-ternion-heap-zero-axiom-laws title="The Eight Zero-Axiom Laws of the Rational Ternion Heap (OmegaTernionHeap) and the Noncommutative Witness" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.phalf_qhalf_noncommutative"}
In the zero-axiom integer-quaternion ray heap modules (`OmegaTernionHeap` and `OmegaComposeAndWitnesses`, `strict_omega` backend, `axioms = []`), the ternary operation $\mathrm{triad}(x,y,z) := x\,\bar{y}\,z$, positive ray equivalence `RayEquiv`, and rational fidelity $\kappa(a,b) = \frac{\langle a,b\rangle^2}{\|a\|^2\|b\|^2}$ satisfy eight unconditional laws:

1. **Left Absorption (`triad_left_absorption`)**: For any nonzero integer quaternions $x, z$, $\mathrm{RayEquiv}(\mathrm{triad}(x,x,z), z)$;
2. **Right Absorption (`triad_right_absorption`)**: For any nonzero integer quaternions $x, z$, $\mathrm{RayEquiv}(\mathrm{triad}(x,z,z), x)$;
3. **Five-Term Heap Associativity (`triad_assoc`)**: For any nonzero integer quaternions $x,y,z,u,v$:

$$
\mathrm{RayEquiv}\bigl(\mathrm{triad}(\mathrm{triad}(x,y,z), u, v),\; \mathrm{triad}(x, y, \mathrm{triad}(z,u,v))\bigr);
$$

4. **Four-Square Norm Multiplicativity (`normSq_mul`)**: For any integer quaternions $a,b$, $\|a b\|^2 = \|a\|^2\,\|b\|^2$;
5. **Quaternion Lagrange Six-Minor Identity (`lagrange_identity`)**: For any integer quaternions $a,b$, the product of squared norms minus the squared dot product equals the sum of squares of the six $2\times 2$ exterior minors:

$$
\|a\|^2\|b\|^2 - \langle a,b\rangle^2 = \mathrm{minorSquares}(a,b) \ge 0;
$$

6. **Cauchy-Schwarz Rational Fidelity Bound (`kappa_le_one`)**: For any nonzero $a,b$, $\kappa(a,b) \le 1$ under `IntRatio.Le`;
7. **Right Heap Gauge Invariance of Fidelity (`kappa_heap_invariant`)**: For any $a,b$ and nonzero $u,v$, under `IntRatio.Equivalent`:

$$
\kappa\bigl(\mathrm{triad}(a,u,v),\, \mathrm{triad}(b,u,v)\bigr) \equiv \kappa(a,b);
$$

8. **Explicit Half-Balance Noncommutative Witness (`phalf_qhalf_noncommutative`)**: With reference pivot $p_0 = \mathbf{1}$, the ternary heap products of the half-balance witness rays $p_{1/2}$ and $q_{1/2}$ in opposite orders are strictly non-equivalent under `Ternion.RayEquiv`:

$$
\neg\,\mathrm{RayEquiv}\bigl(\mathrm{triad}(p_{1/2}, p_0, q_{1/2}),\; \mathrm{triad}(q_{1/2}, p_0, p_{1/2})\bigr).
$$
:::

::: proof
In the `strict_omega` zero-axiom kernel: because $\mathrm{triad}(x,x,z) = \|x\|^2 z$ and $\mathrm{triad}(x,z,z) = \|z\|^2 x$ with positive integer multipliers $\|x\|^2, \|z\|^2 > 0$, positive ray equivalence `RayEquiv` yields (1) and (2); (3) follows from quaternion associativity and the involution identity $\overline{x\bar{y}z} = \bar{z}y\bar{x}$; (4) and (5) hold by polynomial expansion over $\mathbb{Z}$; nonnegativity of the sum of six integer squares $\mathrm{minorSquares}(a,b) \ge 0$ in (5) implies $\langle a,b\rangle^2 \le \|a\|^2\|b\|^2$, proving (6); cancelling the common positive factor $\|u\|^4\|v\|^4$ from numerator and denominator of $\kappa(a\bar{u}v, b\bar{u}v)$ proves (7); finally, direct integer evaluation on $p_0=(1,0,0,0)$, $p_{1/2}=(1,1,0,0)$, and $q_{1/2}=(1,0,1,0)$ gives $\mathrm{triad}(p_{1/2},p_0,q_{1/2}) = (1,1,1,+1)$ versus $\mathrm{triad}(q_{1/2},p_0,p_{1/2}) = (1,1,1,-1)$, whose fourth coordinates have opposite signs and therefore cannot lie on the same positive ray, establishing (8).
:::

---

## 2.3 Three Generates the Myriad Things: 3D Lie-Bracket Cross-Product Classification and Chebyshev Heap Recurrences

Over the real unit-quaternion manifold $\mathrm{unitary}\,\mathbb{H}[\mathbb{R}] \cong S^3(1)$ and three-dimensional real Lie algebras, the origin-free heap group reduction, the uniqueness of the 3D cross-product Lie bracket, the spin-factor chiral orientation classification, and the Chebyshev recurrence of iterated ternary reflections are unified by seven frozen theorems.

::: {.theorem #thm-xuan-ch02-commutator-cross-and-chebyshev-heap title="Origin-Free Heap Group Reduction, 3D Cross-Product Lie-Bracket Uniqueness, and Chebyshev Heap Recurrence" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.baseChange_bijective D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.noncommutative_iff D5/S3/Quantum/AURICOmega/TangentInvariantForms.conj_invariant_bilinear_eq_smul_inner D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev"}
In the `AXIOM-Omega` ternary comparison, invariant metric, spin-factor, and quaternion heap recurrence modules, the following seven structural results hold:

1. **Group Reduction of an Origin-Free Heap at Any Chosen Base Point (`tri_eq_mul_inv_mul`)**: For any ternary comparison structure $(M, C)$ and any chosen base point $o \in M$, equipping $M$ with the induced group structure `C.groupAt o` (identity $o$, product $x * y := C.\mathrm{tri}(x,o,y)$, inverse $y^{-1} := C.\mathrm{tri}(o,y,o)$) yields for all $x,y,z \in M$:

$$
C.\mathrm{tri}(x,y,z) = x \cdot y^{-1} \cdot z.
$$

2. **Bijectivity of Base-Point Translation (`baseChange_bijective`)**: For any pair of base points $o, o' \in M$, the base-change map $x \mapsto C.\mathrm{tri}(x, o, o')$ is a bijection on $M$ (`Function.Bijective`).
3. **Base-Point Criterion for Noncommutativity (`noncommutative_iff`)**: For any chosen base point $o \in M$, the ternary heap is globally noncommutative (`C.Noncommutative`) if and only if $\exists x,y \in M,\, C.\mathrm{tri}(x,o,y) \neq C.\mathrm{tri}(y,o,x)$.
4. **Uniqueness of Adjoint-Invariant Tangent Bilinear Forms (`conj_invariant_bilinear_eq_smul_inner`)**: If a real bilinear form $B : \mathbb{H}[\mathbb{R}] \to_{\mathbb{R}} \mathbb{H}[\mathbb{R}] \to_{\mathbb{R}} \mathbb{R}$ restricted to pure imaginary tangent quaternions ($x.\mathrm{re}=0, y.\mathrm{re}=0$) is invariant under conjugation $x \mapsto u x \bar{u}$ by all $u \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, then there exists a unique real scalar $c \in \mathbb{R}$ (`∃! c : ℝ`) such that $B(x,y) = c\,\langle x,y\rangle_{\mathbb{R}}$ for all pure imaginary $x,y$.
5. **3D Non-Abelian Invariant-Metric Lie-Bracket Cross-Product Theorem (`exists_basis_bracket_eq_smul_cross`)**: For every 3D non-abelian real Lie algebra $L$ ($\mathrm{finrank}_{\mathbb{R}} L = 3$, $\neg\mathrm{IsLieAbelian}\,L$) equipped with a Lie-invariant positive-definite bilinear form $\Phi$, there exist a $\Phi$-orthonormal basis $b : \mathrm{Basis}\,(\mathrm{Fin}\,3)\,\mathbb{R}\,L$ and a positive scalar $c > 0$ such that the Lie bracket in this basis equals $c$ times the 3D cross product:

$$
\forall x,y \in L,\qquad b.\mathrm{equivFun}\,[x,y] = c \cdot \bigl(b.\mathrm{equivFun}\,x \times b.\mathrm{equivFun}\,y\bigr).
$$

6. **Chiral Cross-Product and Matrix-Interface Classification of 3D Spin Factors (`complete_consequences`)**: For any relation operator $D$ satisfying the projection axiom `P2 D` and the Parseval balance axiom `PB D`, there exists a chiral orientation $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ such that $\forall a,b \in E,\, D(a,b) = \mathrm{crossD}\,\varepsilon\,a\,b$, together with the full algebraic consequences `Consequences D` and Pauli matrix representation interfaces `MatrixInterfaces`.
7. **Chebyshev Heap Recurrence on Unit Quaternions (`normSq_and_chebyshev`)**: For a sequence $x : \mathbb{N} \to \mathbb{H}[\mathbb{R}]$, unit normalization of the initial pair $\|x_0\|^2 = \|x_1\|^2 = 1$ together with the cubic heap reflection recurrence $\forall n,\, x_{n+2} = x_{n+1}\,\overline{x_n}\,x_{n+1}$ holds if and only if for every $n \in \mathbb{N}$, $\|x_n\|^2 = 1$ and the state trajectory and overlap with $x_0$ are given by Chebyshev polynomials $(T_n, U_n)$ of the first and second kinds evaluated at $c_{01} := \langle x_0, x_1\rangle_{\mathbb{R}}$:

$$
x_{n+1} = U_n(c_{01})\,x_1 - U_{n-1}(c_{01})\,x_0, \qquad \langle x_0, x_n\rangle_{\mathbb{R}} = T_n(c_{01}).
$$
:::

::: proof
Statements (1)--(3) follow in `TernaryComparisonGroup` from the para-associative and absorption axioms of a ternary heap; (4) is proved in `TangentInvariantForms` using the transitivity and reflection symmetries of the $\mathrm{SO}(3)$ adjoint action on $S^2 \subset \mathrm{Im}\,\mathbb{H}$; (5) is established in `LowDimensionInvariantMetric` via the skew-symmetry of $\mathrm{ad}_x$ with respect to $\Phi$ and the Hodge duality between $3\times 3$ skew-symmetric matrices and axial cross products; (6) is proved in `OriginalClassification` by analyzing orthonormal frames $(e_1,e_2,e_3)$ and constructing explicit $2\times 2$ matrix interfaces for both chiral signs $\varepsilon = \pm 1$; and (7) is proved in `QuaternionHeapRecurrence` by applying the quaternion reflection identity $q\bar{p}q = 2\langle p,q\rangle q - \|q\|^2 p$ to linearize $x_{n+2} = x_{n+1}\overline{x_n}x_{n+1}$ into the two-term recurrence $x_{n+2} = 2 c_{01} x_{n+1} - x_n$ matching the defining recurrence of $U_n$ and $T_n$.
:::

Notice the crucial geometric distinction highlighted by comparing Theorem 5 and Theorem 7:

- Along a **single two-state reflection chain** $x_{n+2} = x_{n+1}\overline{x_n}x_{n+1}$, the Chebyshev formula $x_{n+1} = U_n(c_{01})x_1 - U_{n-1}(c_{01})x_0$ shows that every iterate $x_n$ remains inside the two-dimensional real plane $\mathrm{Span}_{\mathbb{R}}(x_0, x_1)$ (cutting a single great circle $S^1 \subset S^3$).
- Only when **two non-coplanar directions interact noncommutatively** via $T(p_{1/2}, p_0, q_{1/2}) \neq T(q_{1/2}, p_0, p_{1/2})$ (corresponding to the tangent Lie bracket $[\mathbf{X},\mathbf{Y}] = 2(\mathbf{X}\times\mathbf{Y})$) does the trajectory break out of a single planar great circle to span the full three-dimensional ternion sphere $S^3$!

::: {.example #ex-xuan-ch02-phalf-qhalf-noncommutative-witness title="Explicit Arithmetic Witness: From p0=(1,0,0,0), pHalf=(1,1,0,0), qHalf=(1,0,1,0) to Body-Diagonal Trigram Spinors"}
In the integral quaternion ring $\mathbb{H}[\mathbb{Z}]$, take the reference pivot $p_0 = \mathbf{1} = (1,0,0,0)$ and the two $45^\circ$ half-balance integer quaternion rays tilted along the $\mathbf{i}$ and $\mathbf{j}$ axes (each having projective fidelity $\kappa(p_0, p_{1/2}) = \kappa(p_0, q_{1/2}) = 1/2$):

$$
p_{1/2} = 1 + \mathbf{i} = (1,1,0,0), \qquad q_{1/2} = 1 + \mathbf{j} = (1,0,1,0).
$$

Executing the ternary heap transfer $\mathrm{triad}(x, p_0, z) = x\,\overline{p_0}\,z = x z$ in the two opposite orders yields:

$$
\mathrm{triad}(p_{1/2}, p_0, q_{1/2}) = (1+\mathbf{i})(1+\mathbf{j}) = 1 + \mathbf{i} + \mathbf{j} + \mathbf{k} = (1, 1, 1, +1),
$$

$$
\mathrm{triad}(q_{1/2}, p_0, p_{1/2}) = (1+\mathbf{j})(1+\mathbf{i}) = 1 + \mathbf{i} + \mathbf{j} - \mathbf{k} = (1, 1, 1, -1).
$$

Observe what just happened: although the fourth coordinate ($\mathbf{k}$-component) of both inputs $p_{1/2}$ and $q_{1/2}$ is identically $0$, their noncommutative ternary synthesis spontaneously generates the third imaginary component $\pm \mathbf{k}$, with their difference equal to the commutator $[p_{1/2}, q_{1/2}] = [\mathbf{i},\mathbf{j}] = 2\mathbf{k}$! Furthermore, the resulting quadruples $(1,1,1,+1)$ and $(1,1,1,-1)$ have squared norm $1^2+1^2+1^2+(\pm 1)^2 = 4 = 2^2$; dividing by $2$ normalizes them into the half-integer unit spinors $\frac{1+\mathbf{i}+\mathbf{j}\pm\mathbf{k}}{2}$, which are literally two of the **eight Fuxi body-diagonal Hurwitz trigram spinors** studied in Chapter 3. This provides an immediate zero-axiom arithmetic witness of *"One generates Two ($p_{1/2}, q_{1/2}$), Two generates Three (exciting the orthogonal $\pm\mathbf{k}$ axis and locking the octant body diagonals), and Three generates the myriad things."*
:::

---

## 2.4 Controlled Isomorphism Table Between Laozi Chapter 42 and the `OmegaMath` / `AXIOM-Ω` Dimension Ladder

The table below codifies the alignment between the generative stages of *Laozi* Chapter 42 and their kernel-verified mathematical counterparts:

| Stage | Classical Thesis (*Laozi* Ch. 42 & Xuanxue) | `OmegaMath` / `AXIOM-Omega` Mathematical Structure | Key Equation or Equivalence Criterion | Lean 4 Frozen Theorem GID Anchor | Epistemic Tier |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **0** | **Dao (Unanchored, Origin-Free Flow)** | Origin-free ternary comparison heap $(M, \mathrm{triad}, \kappa)$ and bijective base change | $\mathrm{triad}(x,y,z)=x\bar{y}z$, $x\mapsto C.\mathrm{tri}(x,o,o')$ bijective | `OmegaTernionHeap.triad_assoc`, `TernaryComparison.baseChange_bijective` | Tier 1 (Zero-Axiom) + Tier 2 |
| **1** | **Dao Generates One (Projective Unity & Pivot)** | Homogeneous projective circle closure $\mathbb{QP}^1$ and local group reduction at pivot $o$ | $C.\mathrm{tri}(x,y,z) = x \cdot_o y^{-1_o} \cdot_o z$, $\kappa(a,b) \le 1$ | `TernaryComparison.tri_eq_mul_inv_mul`, `OmegaTernionHeap.kappa_le_one` | Tier 1 + Tier 2 + Tier 4 |
| **2** | **One Generates Two (Binary Polarity & Dyad)** | Tangent dyad $(\mathbf{X},\mathbf{Y})$ and half-balance orthogonal witnesses $(p_{1/2}, q_{1/2})$ | $\|a\|^2\|b\|^2 - \langle a,b\rangle^2 = \mathrm{minorSquares}(a,b)$ | `OmegaTernionHeap.lagrange_identity`, `normSq_mul` | Tier 1 (Zero-Axiom) + Tier 4 |
| **3** | **Two Generates Three (Dyad + Relation = 3D Field)** | Commutator cross product $[\mathbf{X},\mathbf{Y}]=2(\mathbf{X}\times\mathbf{Y})$ locking $d=3$ and $\mathbb{T}_3 \cong S^3$ | $b.\mathrm{equivFun}\,[x,y] = c\,(x\times y)$, $p_{1/2}q_{1/2} \not\sim q_{1/2}p_{1/2}$ | `LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross`, `phalf_qhalf_noncommutative` | Tier 1 + Tier 2 + Tier 4 |
| **4** | **Three Generates Myriad Things (Iterative Harmony)** | Iterated ternary heap reflection and Chebyshev polynomial rotor trajectories | $x_{n+1} = U_n(c_{01})x_1 - U_{n-1}(c_{01})x_0$, $\langle x_0,x_n\rangle = T_n(c_{01})$ | `QuaternionHeapRecurrence.normSq_and_chebyshev`, `SpinFactor.OriginalClassification.complete_consequences` | Tier 2 (Standard Frozen) + Tier 4 |

::: {.remark #rem-xuan-ch02-laozi-cartan-prufer-baer-literature title="Historical Note: Laozi's Triadic Generation, Prüfer-Baer Heaps, and Cartan's 3D Simple Lie Group Rigidity"}
In modern algebra, the origin-free ternary structure known as a *heap* (*Schar* / *Gruda*) was introduced by H. Prüfer (1924) and R. Baer (1929) to formalize principal homogeneous spaces (torsors) that possess group symmetries without a distinguished identity element. Independently, É. Cartan's classification of compact Lie groups shows that the lowest-dimensional simply connected compact non-abelian Lie group carrying a bi-invariant positive-definite Riemannian metric is the three-sphere $\mathrm{SU}(2) \cong \mathrm{Sp}(1) \cong S^3$ (dimension $d=3$, since all compact Lie groups of dimension $d \in \{1,2\}$ are abelian tori). Placing Prüfer-Baer heaps and Cartan's 3D commutator rigidity alongside *Laozi* Chapter 42 under our Four-Tier Epistemic Contract demonstrates that **the progression from an origin-free relational medium (*Dao*) to a projective reference ray (*One*), a binary tangent dyad (*Two*), and the $2+1=3$ orthogonal commutator closure (*Three*) is a mathematically necessary dimension ladder verified in both zero-axiom rational and real Lie-algebraic kernels**. Having watched the noncommutative product of $(1+\mathbf{i})$ and $(1+\mathbf{j})$ generate the body-diagonal spinors $\frac{1\pm\mathbf{i}\pm\mathbf{j}\pm\mathbf{k}}{2}$, we are ready to enter Volume II and Chapter 3: the Fuxi Eight-Trigram octant spinors and the Sixty-Four Hexagram bilateral rational rotations.
:::
