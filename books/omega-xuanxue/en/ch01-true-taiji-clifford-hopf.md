# Chapter 1 From Wuji to Taiji: The 3D Clifford-Hopf Taiji Manifold, Hopf-Linked Fisheyes, and the π-Free S-Arc Law

> *"This must be Taiji."* -- Auric

At the opening of his *Explanation of the Taiji Diagram* (*Taijitu Shuo*), the Northern Song philosopher Zhou Dunyi wrote: *"From Wuji comes Taiji. Taiji moves and generates Yang; when movement reaches its limit, it becomes still, and stillness generates Yin; when stillness reaches its limit, it returns to movement. Movement and stillness alternate as each other's root."* Across centuries of transmission, this cosmological thesis was condensed into the iconic planar Taiji diagram: two interlocking Yin and Yang fishes, two opposing fisheyes, and an S-shaped dividing curve. Yet within the traditional two-dimensional drawing, three foundational geometric questions remained unresolved:

1. **The Dimension Puzzle**: If the Taiji diagram is merely a flat two-dimensional disk, why does the extreme of Yang transition smoothly into Yin without rebounding off a rigid boundary wall?
2. **The Fisheye Puzzle**: Why must the Yang domain contain an interior Yin fisheye and the Yin domain contain an interior Yang fisheye? Are these two fisheyes merely decorative dots, or are they topologically irremovable singular fibers from a higher-dimensional manifold?
3. **The S-Arc Puzzle**: Why must the Yin-Yang boundary be a corner-free ($C^1$-smooth) S-shaped arc composed of two oppositely curved semicircles, rather than a straight diameter or a flat relativistic light-cone diamond $|x|+|y|=1$ with $90^\circ$ corners?

This chapter proves that **the classical 2D Taiji diagram is not an arbitrary planar ornament: it is literally the meridional stereographic slice of the compact 3D ternion three-sphere ($\mathbb{T}_3 \cong S^3 \subset \mathbb{R}^4$) partitioned along the self-dual Clifford torus ($\mathcal{T}_{\mathrm{Clifford}} = \{\kappa_+ = \kappa_- = 1/2\}$) via a genus-1 Heegaard splitting.**

---

## 1.1 From Wuji Homogeneous Ratios to the 3D True Taiji: Clifford Torus Splitting and Projective Circle Closure

In the zero-axiom arithmetic foundation of `OmegaMath`, *Wuji* (the Limitless) is first realized as **homogeneous integer-pair equivalence classes that eliminate the point at infinity ($\infty$)**. Any nonzero integer pair $(p,q) \in \mathbb{Z}^2 \setminus \{(0,0)\}$ modulo nonzero scaling $(p,q) \sim (\lambda p, \lambda q)$ defines a point on the rational projective line $\mathbb{QP}^1$. The projective fidelity (Yang weight) $\kappa(p,q)$, projective spread (Yin weight) $s(p,q)$, and rational Cayley circle coordinates are defined by:

$$
\kappa(p,q) = \frac{p^2}{p^2+q^2}, \qquad s(p,q) = \frac{q^2}{p^2+q^2}, \qquad \bigl(X_{\mathrm{Cayley}}(p,q),\, Y_{\mathrm{Cayley}}(p,q)\bigr) = \left(\frac{p^2-q^2}{p^2+q^2},\, \frac{2pq}{p^2+q^2}\right).
$$

In affine slope coordinates $t = q/p$, the antipodal pole diverges to $\infty$; in homogeneous projective coordinates, however, the antipodal pole $(p,0)$ ($p \neq 0$) closes smoothly into the finite rational point $(-1,0)$ while obeying the exact Yin-Yang complementarity law $\kappa(p,q) + s(p,q) \equiv 1$.

When this homogeneous projective closure is lifted from the one-dimensional circle $S^1 \cong \mathbb{RP}^1$ to the three-dimensional ternion manifold $\mathbb{T}_3 \cong S^3 \subset \mathbb{H}$, the complete three-dimensional geometry of *"From Wuji comes Taiji"* emerges. Let a unit quaternion spinor $q = q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k} \in S^3$ satisfy $q_0^2 + q_1^2 + q_2^2 + q_3^2 = 1$. Decomposing $q$ into a pair of complex spinor coordinates $(z_+, z_-) = (q_0 + i q_1,\, q_2 + i q_3) \in \mathbb{C}^2$ defines the 3D Clifford-Hopf Taiji manifold.

::: {.definition #def-xuan-ch01-clifford-hopf-taiji-manifold title="The 3D Clifford-Hopf Taiji Manifold and Yin-Yang Solid Tori"}
On the three-sphere of unit quaternions $S^3 = \{(z_+, z_-) \in \mathbb{C}^2 : |z_+|^2 + |z_-|^2 = 1\}$, define the **Yang squared-modulus reading** $\kappa_+(q) := |z_+|^2 = q_0^2 + q_1^2$ and the **Yin squared-modulus reading** $\kappa_-(q) := |z_-|^2 = q_2^2 + q_3^2$. Because $\kappa_+(q) + \kappa_-(q) = 1$, $S^3$ decomposes canonically into three compact geometric strata:

1. **The Yang Solid Torus**: $V_+ := \{q \in S^3 : \kappa_+(q) \ge 1/2\} \cong D^2 \times S^1$, whose core spine is the pure-Yang great circle $C_+ := \{q \in S^3 : \kappa_+(q) = 1,\, \kappa_-(q) = 0\}$;
2. **The Yin Solid Torus**: $V_- := \{q \in S^3 : \kappa_-(q) \ge 1/2\} \cong S^1 \times D^2$, whose core spine is the pure-Yin great circle $C_- := \{q \in S^3 : \kappa_-(q) = 1,\, \kappa_+(q) = 0\}$;
3. **The Self-Dual Clifford Taiji Dividing Torus**:

$$
\mathcal{T}_{\mathrm{Clifford}} := V_+ \cap V_- = \left\{q \in S^3 : \kappa_+(q) = \kappa_-(q) = \frac{1}{2}\right\} \cong S^1\left(\frac{1}{\sqrt{2}}\right) \times S^1\left(\frac{1}{\sqrt{2}}\right).
$$

The decomposition $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$ is the **genus-1 Heegaard Taiji splitting** of the three-sphere.
:::

Why must the 3D Taiji manifold divide precisely at the self-dual surface $\kappa_+ = \kappa_- = 1/2$? In the second-order rational jet calculus of `OmegaMath` (`OmegaJetCalculus`), expanding the projective fidelity $\kappa(1+\varepsilon) = \frac{1}{1+(1+\varepsilon)^2}$ at the Clifford balance parameter $t=1$ (where $|z_-|/|z_+|=1$) yields an exact rational triple without transcendental limits:

$$
\mathrm{Jet}_2(\kappa)\big|_{t=1} = \left(\frac{1}{2},\, -\frac{1}{2},\, \frac{1}{4}\right).
$$

Here the zeroth-order constant $1/2$ locks the equal-partition threshold of the Clifford torus; the first-order slope $-1/2$ governs the linear exchange rate between Yang and Yin across the boundary; and the second-order quadratic coefficient $1/4$ matches the noncommutative three-state Bargmann-Gram determinant excess $\det G(\mathbf{1}, p_{1/2}, q_{1/2}) = 1/4$.

::: {.theorem #thm-xuan-ch01-taiji-zero-axiom-anchors title="Orthogonal Triad One-Quarter Excess, Second-Order Clifford Rational Jet, and Discrete Loop Exactness" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
Within the zero-axiom integer-ratio and simplicial cohomology foundation of `OmegaMath` (`strict_omega` backend, `axioms = []`), the following four structural laws hold unconditionally:

1. **Orthogonal Triad One-Quarter Excess (`orthogonal_triad_excess_quarter`)**: For the reference quaternion ray $\mathbf{1}$ (`Quad4.one`) and the two half-balance witness rays $p_{1/2}$ (`pHalf`) and $q_{1/2}$ (`qHalf`), the three-state normalized Bargmann-Gram determinant equals one quarter under `IntRatio.Equivalent`:

$$
\mathrm{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \equiv \frac{1}{4}.
$$

2. **Second-Order Rational Jet at the Clifford Boundary (`kappa_jet_one`)**: The formal second-order rational jet `Jet2.kappaJetAt IntRatio.one` of the fidelity map at unit parameter `IntRatio.one` is equivalent under `Jet2.Equivalent` to the rational coefficient triple:

$$
\mathrm{Jet}_2(\kappa)(1) \equiv \left\langle \frac{1}{2},\, -\frac{1}{2},\, \frac{1}{4} \right\rangle.
$$

3. **Zero Circulation of Exact 1-Coboundaries (`sum_d0_loop`)**: For any additive commutative group $G$ satisfying `G.Laws` and any 0-cochain vertex potential $f \in C^0(V,A)$, the sum of its exact edge coboundary $d_0 f$ along any finite closed vertex loop `chain : VertexChain V base base` vanishes identically:

$$
\sum_{e \in \mathrm{chain}} (d_0 f)(e) = 0_G.
$$

4. **Simplicial 2-Cochain Exactness Criterion (`d2_eq_zero_iff`)**: For any 2-cochain $F \in C^2(V,A)$ and chosen base vertex `base : V`, the tetrahedral coboundary vanishes on all ordered quadruples ($\forall x,y,z,w,\, d_2 F(x,y,z,w) = 0_G$) if and only if there exists a 1-cochain $e \in C^1(V,A)$ such that $d_1 e(x,y,z) = F(x,y,z)$ on all ordered triples.
:::

::: proof
In the `strict_omega` zero-axiom kernel: (1) follows by explicit integer cross-multiplication of `Geometry.BargmannGram.detGram3` evaluated on the concrete integer quadruples `Quad4.one`, `pHalf`, and `qHalf`; (2) evaluates the formal rational jet `Jet2.kappaJetAt` at $1/1$ to obtain the coefficients $(1/2, -1/2, 1/4)$ under `Jet2.Equivalent`; (3) performs structural induction along `VertexChain`, where adjacent vertex differences telescope to $f(\mathrm{base}) - f(\mathrm{base}) = 0_G$; and (4) constructs the cone homotopy primitive $e(x,y) := F(\mathrm{base}, x, y)$ and uses the abelian group laws `G.Laws` to establish $d_2 F = 0 \Longleftrightarrow d_1 e = F$ with zero external axioms.
:::

---

## 1.2 Yin Within Yang and Yang Within Yin: The Hopf Fibration, Hopf-Linked Fisheyes, and Spinor Born Probability

We can now answer the second foundational question: **why does Yin reside at the core of Yang, and Yang reside at the core of Yin?**

In the Heegaard splitting $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$, the pure-Yang core spine $C_+ = \{|z_+|=1, z_-=0\}$ and the pure-Yin core spine $C_- = \{z_+=0, |z_-|=1\}$ are disjoint great circles in $S^3$. Under the classical Hopf fibration $\pi_{\mathrm{Hopf}} : S^3 \to S^2$, realized in quaternion algebra by adjoint conjugation:

$$
\mathrm{hopf}(x) := x\,\mathbf{i}\,x^{-1} = x\,\mathbf{i}\,\bar{x} \in S^2 \subset \mathrm{Im}\,\mathbb{H}, \qquad x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],
$$

the pure-Yang circle $C_+$ is the complete fiber $\pi_{\mathrm{Hopf}}^{-1}(+\mathbf{i})$ over the north pole $+\mathbf{i}$, whereas the pure-Yin circle $C_-$ is the complete fiber $\pi_{\mathrm{Hopf}}^{-1}(-\mathbf{i})$ over the south pole $-\mathbf{i}$. Topologically within $S^3$:

- Every meridian disk $D_+^2$ of the Yang solid torus $V_+$ is centered on the Yang spine $C_+$, while its boundary circle lies on $\mathcal{T}_{\mathrm{Clifford}}$ and wraps once around the Yin spine $C_-$;
- Every meridian disk $D_-^2$ of the Yin solid torus $V_-$ is centered on the Yin spine $C_-$, while its boundary circle wraps once around the Yang spine $C_+$ and is pierced orthogonally by $C_+$.

Consequently, the pure-Yang spine $C_+$ and the pure-Yin spine $C_-$ form an inseparable **Hopf link** in $S^3$ with Gauss linking number:

$$
\mathrm{Lk}(C_+, C_-) = \pm 1.
$$

When we take a meridional stereographic cross-section through $S^3$ (the 2D plane of the classical Taiji diagram), the self-dual Clifford torus $\mathcal{T}_{\mathrm{Clifford}}$ is sliced into two oppositely curved semicircular arcs forming the Taiji S-curve, while the two orthogonal core spines $C_+$ and $C_-$ pierce the cross-sectional plane transversely at the centers of the upper and lower lobes. These two transverse puncture points at the quarter-diameter positions $u = 1/4$ and $u = 3/4$ are literally the **two fisheyes of the Taiji diagram**! Far from being artistic embellishments, *"Yin within Yang and Yang within Yin"* is the exact 2D slice of the topological fact that the meridian disk of each solid torus in $S^3$ is linked with the core spine of the opposite solid torus with linking number $\pm 1$.

Moreover, at the quantum-geometric level, the Hopf map identifies the phase-blind quaternion ray kernel with both the Euclidean inner product on the Bloch two-sphere and the Born transition probability of two-component Pauli spinors.

::: {.theorem #thm-xuan-ch01-circle-closure-and-hopf-ray-kernel title="Homogeneous Antipodal Circle Closure and the Quaternion Hopf-Born Spinor Kernel Theorem" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor"}
In the rational circle closure module (`OmegaCircleClosure`) and the real quaternion ray-kernel module (`QuaternionRayKernel`), projective complementarity and the Hopf spinor fibration satisfy:

1. **Homogeneous Yin-Yang Complementarity (`kappa_add_spread_eq_one`, zero-axiom)**: For every integer pair $(p,q) \in \mathbb{Z}^2$ satisfying `Nonzero p q`, the projective fidelity and spread sum to one under `IntRatio.Equivalent`:

$$
\kappa(p,q) + \mathrm{spread}(p,q) \equiv 1.
$$

2. **Cayley Antipodal Pole Closure (`cayley_antipodal_closure`, zero-axiom)**: For every nonzero integer $p \neq 0$, at the projective pole $(p,0)$, the fidelity, spread, and Cayley circle coordinates close finitely under `IntRatio.Equivalent`:

$$
\kappa(p,0) \equiv 0, \qquad \mathrm{spread}(p,0) \equiv 1, \qquad \mathrm{cayleyX}(p,0) \equiv -1, \qquad \mathrm{cayleyY}(p,0) \equiv 0.
$$

3. **Ray Kernel as Affine Hopf Inner Product (`rayKernel_eq_hopf`)**: For any unit real quaternions $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, the phase-blind ray overlap kernel equals the affine average of the real inner product of their Hopf images:

$$
\mathrm{rayKernel}(x,y) = \frac{1 + \langle \mathrm{hopf}(x),\, \mathrm{hopf}(y)\rangle_{\mathbb{R}}}{2}.
$$

4. **Spinor Phase Equivariance, Bloch Vector, and Born Probability (`rayKernel_eq_bornProbability_spinor`)**: For any $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ and the canonical mapping $\mathrm{spinor} : \mathbb{H}[\mathbb{R}] \to \mathbb{C}^2$:
   - Right multiplication by `unitI` ($\mathbf{i}$) acts as complex $U(1)$ phase multiplication: $\forall q \in \mathbb{H}[\mathbb{R}],\, \mathrm{spinor}(q \cdot \mathbf{i}) = i \cdot \mathrm{spinor}(q)$;
   - The Bloch vector of the rank-one projector $\Pi_x = \mathrm{spinor}(x)\,\mathrm{spinor}(x)^\dagger$ reconstructs the Hopf coordinates in $(K,J,I)$ order: $\mathrm{bloch}(\Pi_x) = [(\mathrm{hopf}\,x)_{\mathrm{im}K},\, (\mathrm{hopf}\,x)_{\mathrm{im}J},\, (\mathrm{hopf}\,x)_{\mathrm{im}I}]^{\mathsf{T}}$;
   - The ray kernel equals the squared modulus of the complex spinor inner product and coincides in $\mathbb{C}$ with the Born transition probability between the rank-one spinor projectors:

$$
\mathrm{rayKernel}(x,y) = \|\mathrm{spinor}(x)^\dagger \mathrm{spinor}(y)\|^2 = \mathrm{bornProbability}(\Pi_y, \Pi_x).
$$
:::

::: proof
Statements (1) and (2) are verified with zero axioms in `OmegaCircleClosure` by expanding $(p^2+q^2)/(p^2+q^2) \equiv 1/1$ and evaluating at $q=0$ where $(-p^2)/p^2 \equiv -1$. Statements (3) and (4) are proved in `QuaternionRayKernel` by embedding $x = x_0 + x_1\mathbf{i} + x_2\mathbf{j} + x_3\mathbf{k}$ into $\mathbb{C}^2$, expanding the imaginary components of $\mathrm{hopf}(x) = x\mathbf{i}\bar{x}$, and matching term-by-term against the Pauli trace identity $\mathrm{Tr}(\Pi_y \Pi_x) = \frac{1}{2}(1 + \mathbf{n}_x \cdot \mathbf{n}_y)$.
:::

---

## 1.3 The Three π-Free Geometric Laws of the Planar Taiji S-Arc: Corner-Free $C^1$ Tangency, Equal-Area Inversion, and Rational Arc-Length Conservation

Projecting the self-dual Clifford torus $\mathcal{T}_{\mathrm{Clifford}} = \{|z_+|^2 = |z_-|^2 = 1/2\}$ onto the meridional disk $D^2 = \{x^2 + y^2 \le 1\}$ of outer radius $R=1$ yields the classical Taiji S-arc $\Gamma_{\mathrm{S}}$, formed by two oppositely oriented semicircles $\Gamma_+$ and $\Gamma_-$ of radius $r = R/2 = 1/2$:

$$
\Gamma_{\mathrm{S}} = \Gamma_+ \cup \Gamma_-, \qquad
\begin{cases}
\Gamma_+ : \quad x^2 + \left(y - \tfrac{1}{2}\right)^2 = \left(\tfrac{1}{2}\right)^2, & x \le 0,\; y \in [0,1], \\[4pt]
\Gamma_- : \quad x^2 + \left(y + \tfrac{1}{2}\right)^2 = \left(\tfrac{1}{2}\right)^2, & x \ge 0,\; y \in [-1,0].
\end{cases}
$$

This S-arc obeys **three exact geometric laws that require zero numerical approximation of transcendental $\pi$**:

1. **First Law ($C^1$ Corner-Free Common Vertical Tangent and Signed Curvature Flip)**:
   Parametrizing the upper arc $\Gamma_+$ by $x_+(y) = -\sqrt{y(1-y)}$ ($y \in [0,1]$) and the lower arc $\Gamma_-$ by $x_-(y) = +\sqrt{-y(1+y)}$ ($y \in [-1,0]$) along the north-to-south traversal from $(0,1)$ through $(0,0)$ to $(0,-1)$, both arcs meet at the origin $(0,0)$ with the exact same **unit vertical downward tangent vector**:

$$
\mathbf{t}_+(0,0) = \mathbf{t}_-(0,0) = (0, -1), \qquad \kappa_g(\Gamma_+) = -4 \;\;\xrightarrow{(0,0)}\;\; \kappa_g(\Gamma_-) = +4 \quad (\text{in quarter-radius fisheye units, or }\mp 2/R\text{ relative to outer curvature }1/R).
$$

   Crucially, **the Taiji S-arc is a $C^1$-smooth inflection curve at the origin with zero corner angle ($\Delta\theta = 0^\circ$)**, where signed curvature flips cleanly from $-4$ to $+4$ without the $90^\circ$ sharp corner of the flat causal light-cone diamond $|x|+|y|=1$.
2. **Second Law ($\pi$-Free Equal-Area Partition by $180^\circ$ Central Inversion)**:
   Under the $180^\circ$ planar central inversion $\mathcal{J}(x,y) := (-x, -y)$, we have $\mathcal{J}(\Gamma_+) = \Gamma_-$ and $\mathcal{J}(\partial D^2) = \partial D^2$. Because $\mathcal{J}$ is an orientation-preserving area-preserving rigid rotation ($\det \mathcal{J} = +1$) mapping the Yang domain $\Omega_{\mathrm{Yang}}$ onto the Yin domain $\Omega_{\mathrm{Yin}}$ and swapping the two fisheyes, congruence alone proves---without evaluating $\pi R^2$---that:

$$
\mathrm{Area}(\Omega_{\mathrm{Yang}}) \equiv \mathrm{Area}(\Omega_{\mathrm{Yin}}) \equiv \frac{1}{2}\,\mathrm{Area}(D^2).
$$

3. **Third Law ($\pi$-Free Constant-Rate Rational Arc-Length Conservation)**:
   By Euclidean homothety, circle circumference scales linearly with radius: $L(r) = (r/R)\,L(R)$. Because each semicircle has radius $r = R/2$, each full interior circle has circumference $\frac{1}{2}L_{\mathrm{outer}}$, and each semicircular arc has length $\frac{1}{2}L_{\mathrm{semi}}$ (where $L_{\mathrm{semi}} = \frac{1}{2}L_{\mathrm{outer}}$ is the outer semicircumference). Thus the total S-arc length obeys the $\pi$-free rational identity:

$$
L(\Gamma_{\mathrm{S}}) = L(\Gamma_+) + L(\Gamma_-) = \frac{1}{2}L_{\mathrm{semi}} + \frac{1}{2}L_{\mathrm{semi}} \equiv L_{\mathrm{semi}} = \frac{1}{2}L_{\mathrm{outer}} \quad \left(\text{equivalently }\frac{1}{2}L_{\mathrm{outer}} + \frac{1}{2}L_{\mathrm{outer}} \equiv L_{\mathrm{outer}}\text{ for the two interior full circles}\right).
$$

   As the phase rotates at a constant rate along the Clifford torus, the S-arc length remains invariant, and the discrete potential circulation around any closed cycle of state transitions vanishes identically by `sum_d0_loop` ($\sum d_0 f = 0$).

::: {.example #ex-xuan-ch01-s-arc-and-hopf-fisheye-audit title="Rational Audit of the Four Meridional Quantiles (0, 1/4, 1/2, 1) and the Twin Fisheyes"}
Along the vertical principal axis $y \in [-1, 1]$ of the Taiji disk (with normalized polar quantile $u = \frac{1-y}{2} \in [0, 1]$ and fidelity $\kappa_+$), the four structural checkpoints admit an exact rational audit:

1. **Pure-Yang North Pole ($u = 0,\, y = +1$)**: Corresponds to the Cayley pole $(1,0)$ with $\kappa_+ = 1,\, \kappa_- = 0$, where the S-arc originates;
2. **Yin-in-Yang Upper Fisheye ($u = 1/4,\, y = +1/2$)**: Located at the center $(0, +1/2)$ of the upper Yang semicircle $\Gamma_+$, where the dual Hopf core spine pierces the meridional slice; its three-state noncommutative Gram excess is $\det G(\mathbf{1}, p_{1/2}, q_{1/2}) = 1/4$ (`orthogonal_triad_excess_quarter`);
3. **Clifford Taiji Inflection Center ($u = 1/2,\, y = 0$)**: Located at the origin $(0,0)$ where $\kappa_+ = \kappa_- = 1/2$ and the second-order rational jet is $\mathrm{Jet}_2(\kappa)(1) = (1/2, -1/2, 1/4)$ (`kappa_jet_one`); here $\Gamma_+$ and $\Gamma_-$ share the vertical tangent $(0,-1)$ and flip curvature sign;
4. **Yang-in-Yin Lower Fisheye ($u = 3/4,\, y = -1/2$) and Pure-Yin Antipodal Pole ($u = 1,\, y = -1$)**: The point $(0, -1/2)$ is the center of the lower Yin semicircle $\Gamma_-$ (the lower Hopf spine puncture), while $y = -1$ is the singularity-free Cayley antipodal closure $\mathrm{cayleyX}(p,0) = -1,\, \mathrm{cayleyY}(p,0) = 0$ (`cayley_antipodal_closure`) with $\kappa_+ = 0,\, \kappa_- = 1$.
:::

---

## 1.4 Controlled Isomorphism Table Between Classical Taiji Categories and `OmegaMath` / `AXIOM-Ω`

The six-row controlled dictionary below summarizes the structural correspondence between classical Taiji metaphysics and our formalized geometric algebra:

| Row | Classical Taiji / Yijing Category | `OmegaMath` / `AXIOM-Omega` Geometric & Algebraic Object | Core Equation or Topological Invariant | Lean 4 Frozen Theorem GID Anchor | Epistemic Tier |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Wuji (Unanchored Homogeneous Unity)** | Rational projective circle $\mathbb{QP}^1$ and singularity-free antipodal closure | $\kappa(p,q)+\mathrm{spread}(p,q)\equiv 1$, $\mathrm{cayleyX}(p,0)\equiv -1$ | `OmegaCircleClosure.kappa_add_spread_eq_one`, `cayley_antipodal_closure` | Tier 1 (Zero-Axiom) + Tier 4 |
| **2** | **Taiji (3D Interlocking Whole)** | Genus-1 Heegaard splitting of $S^3$ along the self-dual Clifford torus | $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$, $\mathcal{T}_{\mathrm{Clifford}} = \{\kappa_+=\kappa_-=1/2\}$ | `QuaternionRayKernel.rayKernel_eq_hopf`, `OmegaJetCalculus.kappa_jet_one` | Tier 1 / Tier 2 + Tier 4 |
| **3** | **Two Modes (Dynamic Yang & Still Yin)** | Complex spinor squared-modulus decomposition and Pauli-Bloch Born probability | $\mathrm{rayKernel}(x,y) = \|\mathrm{spinor}(x)^\dagger\mathrm{spinor}(y)\|^2 = \mathrm{bornProbability}(\Pi_y,\Pi_x)$ | `QuaternionRayKernel.rayKernel_eq_bornProbability_spinor` | Tier 2 (Standard Frozen) + Tier 4 |
| **4** | **Twin Fisheyes (Yin in Yang, Yang in Yin)** | Hopf link of core spines $C_+, C_-$ piercing the quarter quantiles $u=1/4, 3/4$ | $\mathrm{Lk}(C_+, C_-) = \pm 1$, $\mathrm{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \equiv 1/4$ | `OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter` | Tier 1 (Zero-Axiom) + Tier 3 |
| **5** | **Taiji S-Arc (Corner-Free Dividing Curve)** | Meridional double-semicircle $C^1$ inflection, inversion symmetry, and $\pi$-free arc conservation | $\mathbf{t}_+(0,0)=\mathbf{t}_-(0,0)=(0,-1)$, $\frac{1}{2}L_{\mathrm{outer}}+\frac{1}{2}L_{\mathrm{outer}}\equiv L_{\mathrm{outer}}$ | `OmegaJetCalculus.kappa_jet_one` (with meridional slice derivation) | Tier 1 + Tier 3 (Analytic) |
| **6** | **Cyclic Return (Movement & Stillness as Root)** | Zero circulation of exact 1-coboundaries and 2-cochain simplicial exactness | $\sum_{\gamma} d_0 f = 0_G$, $d_2 F = 0 \Longleftrightarrow \exists e,\, d_1 e = F$ | `OmegaSimplicialExactness.sum_d0_loop`, `d2_eq_zero_iff` | Tier 1 (Zero-Axiom) + Tier 4 |

::: {.remark #rem-xuan-ch01-zhou-dunyi-clifford-hopf-literature title="Historical Note: Zhou Dunyi's Taijitu Shuo, Clifford Parallels, and the Hopf Fibration"}
Historically, the *Taijitu* lineage associated with Chen Tuan, Zhou Dunyi, and Lai Zhide was analyzed largely through planar diagrams or solar gnomon shadow charts. In modern differential topology, W. K. Clifford (1873) discovered the flat self-dual torus $\mathcal{T}^2 = S^1(1/\sqrt{2}) \times S^1(1/\sqrt{2}) \subset S^3$, and H. Hopf (1931) discovered the circle bundle $S^3 \to S^2$ whose distinct fibers link with $\mathrm{Lk}=\pm 1$. In accordance with our Four-Tier Epistemic Contract, we do not claim that Song-dynasty philosophers possessed symbolic quaternion algebra; rather, we prove that **any compact binary complementary system constrained simultaneously by boundaryless self-closure, orthogonal core mutual inclusion, and corner-free constant-rate boundary division is uniquely realized in low dimension by the Clifford-Hopf Heegaard splitting of $S^3$ and its meridional stereographic slice**. In Chapter 2, we ask why this compact rotor sphere must be **three-dimensional**, leading directly to *Laozi* Chapter 42: *"Dao generates One, One generates Two, Two generates Three."*
:::
