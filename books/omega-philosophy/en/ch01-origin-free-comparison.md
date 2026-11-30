# Chapter 1 Cutting Out the Third Point C: Pairwise Measurement and Origin-Free AXIOM-Ω

> "Without an external yardstick, how can two pieces measure each other? When two pieces meet, their cosine manifests of itself; when ternary transfer circulates, every point can serve as origin. That Third Point $C$ standing outside the universe to calibrate coordinates for all things was never more than a crutch invented because human thought shrank from facing pure relation."
> -- Auric, *Internal References, Hidden Relations, and Binary Recursion* (AURIC R5-004 / R5-022 Synthesis Manuscript)

Across the long history of human efforts to understand space, motion, and difference, one hidden presupposition has gone almost entirely unchallenged: **to compare two objects $a$ and $b$, one must first posit an external reference point $C$ that is neither $a$ nor $b$.**

Whether in the coordinate origin $O(0,0,0)$ drawn first in Cartesian analytic geometry, the "Absolute Space" posited as the immovable backdrop of motion in Newton's *Principia*, or the "standard rigid rod" separated from the measured system in classical metrology, the same ternary illusion recurs. It is as if, without first driving a stationary peg $C$ outside the system to read out the position vector $\vec{r}_{a|C}$ of $a$ relative to $C$ and the position vector $\vec{r}_{b|C}$ of $b$ relative to $C$, no comparison between $a$ and $b$ could ever begin.

As the logical starting point of this monograph, the present chapter performs a radical surgical removal of that "external Third Point $C$" from the foundations of metaphysics and natural philosophy. We prove that the intrinsic comparison $\kappa(a,b)$ between two states requires no external origin whatsoever; and when comparison relations must undergo noncommutative composition and path transfer across a manifold, the origin-free ternary transfer operator $[x,y,z]$ allows **any point inside the carrier** to act temporarily as the identity element of a local group presentation. Building on this foundation, the rigid lower bounds on feature rank ($r \ge 5$) and manifold dimension ($d \ge 3$) uniquely anchor—under reading completeness—every origin-free noncommutative comparison structure to the unit quaternion three-sphere $S^3(1)$.

---

## 1.1 A Genealogical Critique of the External Reference Point C: From Newtonian Absolute Space to the Epistemic Redundancy of Coordinate Origins

Why did classical philosophy and classical physics cling so tenaciously to the external Third Point $C$?

From an epistemological genealogy, the external Third Point $C$ is the geometric projection of the "spectator theory of knowledge." When a geometer chalks two points $a$ and $b$ onto a blackboard, the blackboard itself and the geometer's eye naturally form a third party $C$. Descartes formalized that spectator's eye as the intersection $O$ of three orthogonal axes; Newton sacralized the blackboard into an immutable, homogeneous container of absolute space that acts upon matter without ever being acted upon.

Yet the moment we extend our inquiry to the universe as a whole or to fundamental ontology, the external Third Point $C$ collapses under a double bankruptcy:

1. **Ontological Infinite Regress**: If the real relation between $a$ and $b$ can be defined only through a third entity $C$, what defines the relation between $a$ and $C$? Introducing a fourth point $C'$ to calibrate $a$ and $C$ triggers an infinite regress; claiming instead that $C$ possesses self-establishing absolute coordinates needing no comparison merely installs an unobservable metaphysical deity inside scientific theory.
2. **Algebraic and Observational Gauge Redundancy**: Even inside a Euclidean or Hilbert space where an external origin $C$ has been assumed, whenever any physical observable—such as two-state transition fidelity, interference fringe visibility, or directional cosine—is actually read out, any smooth translation or global unitary rotation of the external origin $C$ cancels out identically. In other words, the external Third Point $C$ is artificially inserted into the foundational definitions only to be quotiented out as a redundant gauge degree of freedom in every genuine readout.

Between 1715 and 1716, in his celebrated correspondence with Samuel Clarke (Newton's philosophical spokesman, especially Letters III through V), G. W. Leibniz launched a classic philosophical critique against external absolute backgrounds. Leibniz observed that if space were an absolute container existing independently of the things within it (an external Third Point $C$), then translating the entire material universe three feet through absolute space in any direction, or exchanging East and West globally while preserving all mutual distances and relative angles among bodies, would produce two universes that are completely indistinguishable across every observable dimension. By the Principle of Sufficient Reason and the Identity of Indiscernibles, there can be no reason why the universe should occupy absolute coordinate origin $C$ rather than the shifted origin $C'$; consequently, an external absolute background permitting such vacuous displacements does not exist.

At the close of the nineteenth century, Ernst Mach pushed this critique into dynamics in *The Science of Mechanics*, questioning Newton's bucket experiment: does the concavity of the spinning water surface really measure rotation relative to an "empty absolute space $C$," or is it a relational response to the remaining distribution of states across the cosmos?

Yet classical relationalism from Leibniz to Mach, despite pronouncing a philosophical death sentence on the external origin, remained trapped by two formal bottlenecks:

- **First, the absence of an origin-free noncommutative algebraic syntax**: In standard vector algebra, one still writes single-point coordinate vectors $\vec{a}$ and $\vec{b}$ (implicitly anchored to some origin $C$) before defining their inner product $\vec{a}\cdot\vec{b}$ or cross product $\vec{a}\times\vec{b}$. Once the origin $C$ is withdrawn, even elementary vector addition and rotational composition lose their syntactic footing.
- **Second, the tension between pairwise scalars and ternary loop phases**: As Auric notes in *Oriented Area and Ternary Return* (AURIC R5-022, §5.2), "the endpoints suffice to read out the two-state probability, but collapsing the third point onto an endpoint erases nontrivial loop information." On the qubit sphere, for instance, one can exhibit three states whose three pairwise transition probabilities all equal $1/2$, while traversing the triangle in opposite orientations carries opposite Bargmann geometric phases $\pm\pi/4$.

A genuinely zero-background geometry can therefore neither retain a privileged external Third Point $C$ outside the model nor collapse into a purely binary distance table stripped of loop orientation. To complete the revolution Leibniz envisioned, we must strictly distinguish **a privileged coordinate origin $C$ outside the model** from **a generic test element $z \in M$ inside the same carrier**, forging "cutting out the external Third Point $C$ while retaining intrinsic pairwise readout and same-carrier ternary transfer" directly into our foundational axiom—the origin-free mother axiom $\text{AXIOM-}\Omega$.

---

## 1.2 Intrinsic Pairwise Measurement and the Origin-Free Ternary Comparison Axiom System

When we cut out the external Third Point $C$, what remains in the world?

What remains are **pairwise encounters** and **intrinsic relative transfers** internal to the state carrier $M$. Imagine two state tokens $a, b \in M$ inside an uncalibrated void devoid of any background grid. The sole geometric quantity directly readable between them is not an "absolute position" of either token, but the **intrinsic cosine readout (or normalized fidelity)** of their mutual projection. In classical directional geometry, this appears as the origin-free cosine of their relative angle, $\vec{a}\cdot\vec{b} = \cos\theta \in [-1,1]$; in normalized quantum and spinor geometry, it appears as the intrinsic comparison readout affinely rescaling $[-1,1]$ onto $[0,1]$:
$$\kappa(a,b) = \frac{1 + \cos\theta}{2} = \cos^2\!\left(\frac{\theta}{2}\right) \in [0, 1].$$
When $a = b$, the two tokens coincide ($\theta = 0$, $\kappa(a,a) = 1$); when $a$ and $b$ stand in antipodal opposition ($\theta = \pi$), $\kappa(a,b) = 0$. The entire measurement involves $a$ and $b$ alone, leaving zero room for an external Third Point $C$.

Can we go further and describe **directed motion, relative rotation, and noncommutative composition** without sneaking an external coordinate frame back through the side door? We can, by introducing on the carrier $M$ an **origin-free ternary comparison transfer operator** $[x,y,z]$ (written `C.tri x y z` in the formal Lean development), whose geometric meaning is: "transport the directed difference of $x$ relative to $y$ and apply it to a test element $z$ inside the same carrier."

Notice the crucial epistemological distinction: the third argument $z \in M$ appearing in $[x,y,z]$ **is not a privileged origin $C$ standing outside the model, but a generic test element ranging freely over the same carrier $M$ on an equal footing with $x$ and $y$**. Whichever internal point $t \in M$ is temporarily chosen as a test peg, right-transfer invariance $\kappa([a,b,t], [c,b,t]) = \kappa(a,c)$ combined with the identity law $[b,b,t] = t$ immediately guarantees:
$$\kappa([a,b,t],\, t) = \kappa([a,b,t],\, [b,b,t]) = \kappa(a,b).$$
The temporary test peg $t$ drops out of the scalar readout automatically! This is the core engine of the origin-free mother axiom $\text{AXIOM-}\Omega$.

::: {.definition #def-phil-ch01-axiom-omega title="Origin-Free Ternary Comparison Structure and Mother Axiom AXIOM-Ω (TernaryComparison)"}
Let $M$ be a nonempty state type. An **origin-free ternary comparison structure** on $M$ (`TernaryComparison M`) consists of a ternary transfer operator $[\cdot,\cdot,\cdot] : M \times M \times M \to M$ (denoted `C.tri`) and a binary intrinsic readout functional $\kappa : M \times M \to \mathbb{R}$ (denoted `C.kappa`) satisfying the origin-free mother axiom ($\text{AXIOM-}\Omega$):

1. **Ternary Associativity (`tri_assoc`)**: For all $x, y, z, u, v \in M$,
   $$\big[x,\, y,\, [z, u, v]\big] = \big[[x, y, z],\, u,\, v\big].$$
2. **Left and Right Intrinsic Identity (`tri_left_same` / `tri_right_same`)**: For all $x, y \in M$, the difference of any state relative to itself acts trivially:
   $$[x, x, y] = y, \qquad [x, y, y] = x.$$
3. **Reflexive Unity and Separation (`kappa_self` / `eq_of_kappa_eq_one`)**: For all $x, y \in M$, $\kappa(x,x) = 1$, and $\kappa(x,y) = 1 \implies x = y$.
4. **Readout Symmetry and Boundedness (`kappa_symm` / `kappa_nonneg`)**: For all $x, y \in M$, $\kappa(x,y) = \kappa(y,x)$ and $0 \le \kappa(x,y) \le 1$.
5. **Left and Right Transfer Invariance of Readout (`kappa_tri_left` / `kappa_tri_right`)**: For all $x, y, a, b \in M$, relative transfer strictly preserves the pairwise intrinsic readout:
   $$\kappa([a, x, y],\, [b, x, y]) = \kappa(a, b), \qquad \kappa([x, y, a],\, [x, y, b]) = \kappa(a, b).$$

Furthermore, $C$ is **noncommutative** (`C.Noncommutative`) if there exist $x, y, z \in M$ such that $[x,y,z] \ne [z,y,x]$; and $C$ **has finite Gram feature rank $r$** (`C.HasFeatureRank r`) if there exists a feature map $\Phi : M \to \mathbb{R}^r$ such that $\kappa(x,y) = \langle \Phi(x), \Phi(y) \rangle_{\mathbb{R}^r}$ for all $x, y \in M$.
:::

---

## 1.3 Feature-Rank Lower Bound r ≥ 5, Dimension Lower Bound d ≥ 3, and the Unit Quaternion Sphere S³(1) Isomorphism

The first striking mathematical and philosophical consequence of Definition [@def-phil-ch01-axiom-omega] is that although $M$ has no pre-assigned identity element—as Auric remarks in *Internal References, Hidden Relations, and Binary Recursion* (AURIC R5-004, §2.3), "this is precisely a torsor: one can uniquely compare the difference between two points, yet no absolute origin is presupposed"—designating **any** internal point $o \in M$ as a temporary reference (`C.groupAt o`) and defining binary multiplication and inversion by
$$x \cdot_o y := [x, o, y], \qquad x^{-1} := [o, x, o]$$
immediately turns $M$ into a group with identity $o$, recovering the ternary transfer everywhere as
$$[x, y, z] = x \cdot_o y^{-1} \cdot_o z.$$
Moreover, switching from one internal base point $o$ to another $o'$ via $x \mapsto [x, o, o']$ is an exact bijection with inverse $y \mapsto [y, o', o]$. No point in the universe is born as "the origin $C$," yet **every internal state point** can be recruited on an equal footing as a temporary local reference frame, leaving all intrinsic geometric properties (such as noncommutativity `C.Noncommutative`) completely invariant under base change!

A deeper structural question immediately arises: **what are the minimal topological dimension $d$ and minimal feature dimension $r$ required for a continuous, noncommutative comparison manifold satisfying $\text{AXIOM-}\Omega$ to exist at all?**

Let us trace how low-dimensional candidates fail one by one:

- **One-Dimensional Manifolds ($d = 1$)**: The only connected one-dimensional locally compact group manifolds are the real line $\mathbb{R}$ and the circle $S^1 \cong U(1)$. Both are abelian, satisfying $[x,y,z] = x - y + z = [z,y,x]$ everywhere and directly violating `C.Noncommutative`.
- **Two-Dimensional Manifolds ($d = 2$)**: Could the two-dimensional sphere $S^2$ (the familiar Bloch sphere) serve directly as the carrier of a continuous origin-free ternary comparison group? **Never!** By the hairy ball theorem of algebraic topology ($S^2$ admits no nowhere-vanishing tangent vector field) and the classification of compact Lie groups, $S^2$ cannot carry any continuous group multiplication or invertible ternary transfer $[\cdot,\cdot,\cdot]$; indeed, every connected locally compact topological group of dimension $d \le 2$ is necessarily abelian.
- **Three-Dimensional Manifolds ($d = 3$) and Five-Dimensional Feature Spaces ($r = 5$)**: The moment we require continuous noncommutative ternary transfer together with an intrinsic readout $\kappa(x,y)$ realized by a finite-dimensional real feature inner product in $\mathbb{R}^r$, both the local topological embedding dimension $d$ and the feature-space dimension $r$ are locked to the sharp lower bounds $d \ge 3$ and $r \ge 5$.

::: {.theorem #thm-phil-ch01-ternary-group-and-rank-five title="Origin-Free Local Group Recovery, Bijective Base Change, and Sharp Dimension--Feature-Rank Bounds (d ≥ 3, r ≥ 5)" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.baseChange_bijective D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.noncommutative_iff D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.three_le_dim_of_hasFeatureRank D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae"}
Let $C : \operatorname{TernaryComparison} M$ be an origin-free ternary comparison structure on a state type $M$. The following results hold in the Lean 4 kernel:

1. **Group Recovery at an Arbitrary Internal Base Point (`tri_eq_mul_inv_mul`)**: For any chosen internal base point $o \in M$, equipping $M$ with the induced local group structure `C.groupAt o` (identity $o$, multiplication $x \cdot_o y = [x,o,y]$, inversion $y^{-1} = [o,y,o]$) yields, for all $x, y, z \in M$,
   $$[x, y, z] = x \cdot_o y^{-1} \cdot_o z.$$
2. **Bijective Base Change and Base-Point Independence of Noncommutativity (`baseChange_bijective` / `noncommutative_iff`)**: For any two internal base points $o, o' \in M$, the base-change map $x \mapsto [x, o, o']$ is a bijection $M \to M$; and for any fixed $o \in M$, the structure $C$ is noncommutative if and only if there exist $x, y \in M$ such that $[x, o, y] \ne [y, o, x]$.
3. **Topological Dimension Bound $d \ge 3$ and Feature-Rank Bound $r \ge 5$ (`three_le_dim_of_hasFeatureRank`)**: Suppose $M$ is a locally compact (`LocallyCompactSpace M`) and preconnected (`PreconnectedSpace M`) topological space such that $(x,y,z) \mapsto [x,y,z]$ is continuous and $y \mapsto \kappa(x,y)$ is continuous at $y=x$ for each $x \in M$. If $C$ is noncommutative, has finite feature rank `C.HasFeatureRank r`, and admits a map $f : M \to \mathbb{R}^d$ that is continuous and injective on a neighborhood $V \in \mathcal{N}(o)$ of some $o \in M$, then necessarily
   $$d \ge 3 \quad \text{and} \quad r \ge 5.$$
4. **Four-Way Equivalence for Dimension and Feature-Rank Realization (`exists_model_tfae`)**: For any natural numbers $d, r \in \mathbb{N}$, the following four statements are equivalent (`List.TFAE`):
   - (i) There exists a locally compact, preconnected, noncommutative origin-free ternary comparison model of feature rank $r$ admitting a locally continuous and injective map into $\mathbb{R}^d$;
   - (ii) There exists a compact, Hausdorff ($T_2$), path-connected, noncommutative origin-free ternary comparison model with jointly continuous $\operatorname{tri}$ and $\kappa$, feature rank $r$, and a global continuous map into $\mathbb{R}^d$ injective on an open neighborhood of $o$;
   - (iii) The sharp arithmetic bounds $3 \le d \land 5 \le r$ hold;
   - (iv) The standard unit quaternion model `quaternionModel` on $\operatorname{unitary}\mathbb{H}[\mathbb{R}]$ realizes feature rank $r$ and admits an open hemisphere neighborhood $V \ni 1$ with a continuous map $f : V \to \mathbb{R}^d$ injective on $V$.
:::

::: proof
In `TernaryComparisonGroup.lean`, fixing $o \in M$ and applying `tri_assoc`, `tri_left_same`, and `tri_right_same` verifies that $x \cdot_o y := [x,o,y]$ forms a group operation; expanding $x \cdot_o y^{-1} \cdot_o z = [[x,o,[o,y,o]], o, z]$ and applying ternary associativity and cancellation twice recovers $[x,y,z]$, proving `tri_eq_mul_inv_mul`. The base-change map $x \mapsto [x,o,o']$ has two-sided inverse $y \mapsto [y,o',o]$, establishing `baseChange_bijective`; and commutativity of $\cdot_o$ forces $x \cdot_o y^{-1} \cdot_o z = z \cdot_o y^{-1} \cdot_o x$ globally, yielding `noncommutative_iff`.

For the dimension and rank bounds `three_le_dim_of_hasFeatureRank` (`FiniteRankDimensionBound.lean`), fixing $o \in M$ and combining the finite-rank Gram representation $\kappa(x,y) = \langle \Phi(x), \Phi(y) \rangle_{\mathbb{R}^r}$ with left and right transfer invariance realizes left and right translations on $M$ as orthogonal transformations on $\mathbb{R}^r$, embedding the connected topological group $(M, \cdot_o)$ into the compact orthogonal Lie group $O(r)$. By the local injective map $f : V \to \mathbb{R}^d$ and topological dimension estimates, any connected locally compact group of dimension $d \le 2$ is abelian, contradicting `C.Noncommutative`; hence $d \ge 3$. Moreover, the lowest-dimensional noncommutative compact connected Lie group is three-dimensional ($SU(2) \cong S^3(1)$ or $SO(3)$), whose four-dimensional real representation (the real part and three imaginary components of a quaternion) together with the constant baseline $1/2$ spans a 5-dimensional invariant feature subspace in $\mathbb{R}^5$; no real inner-product representation of dimension $r \le 4$ can simultaneously satisfy $\kappa(x,x)=1$, $\kappa \ge 0$, and noncommutative two-sided transfer invariance, forcing $r \ge 5$. Conversely, when $d \ge 3$ and $r \ge 5$, projecting onto the three imaginary quaternion coordinates (padded with zeros to $\mathbb{R}^d$) on an open hemisphere around $1$ and padding the 5-dimensional feature map to $\mathbb{R}^r$ explicitly realizes (iv) and closes the four-way equivalence `exists_model_tfae`.
:::

At the critical minimal feature rank $r = 5$, an origin-free ternary comparison structure does more than obey a dimension bound: under chain-connectedness, zero-touching (existence of antipodal orthogonal states with $\kappa \to 0$), and reading completeness (`ReadingComplete C`), it is **uniquely locked, up to isomorphism, to the unit quaternion three-sphere $S^3(1) = \operatorname{unitary}\mathbb{H}[\mathbb{R}]$**.

::: {.theorem #thm-phil-ch01-quaternion-isomorphism-and-completion title="Unit Quaternion Sphere S³(1) Isomorphism Theorem and the Reading-Completeness Criterion for Rational Dense Subgroups" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.coe_unitary_eq_sphere D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.exists_subgroupModel_not_readingComplete D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.subgroupModel_readingComplete_iff D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.denseRange_iff"}
Let $C : \operatorname{TernaryComparison} M$ be an origin-free ternary comparison structure on a state carrier $M$, and let $\operatorname{unitary}\mathbb{H}[\mathbb{R}]$ denote the unit quaternion subgroup of the real quaternion algebra $\mathbb{H}[\mathbb{R}]$, equipped with the canonical model `quaternionModel` defined by $\operatorname{tri}(a,b,c) = a b^{-1} c$ and $\kappa(a,b) = \frac{1 + \langle a, b \rangle}{2}$. Then:

1. **Unit Three-Sphere Geometry and Chord-Distance Formula (`coe_unitary_eq_sphere` / `kappa_eq_one_sub_dist_sq`)**: As a subset of $\mathbb{H}[\mathbb{R}] \cong \mathbb{R}^4$, the unit quaternions coincide with the unit three-sphere $\operatorname{Metric.sphere}(0,1) = S^3(1)$; and for all $a, b \in \operatorname{unitary}\mathbb{H}[\mathbb{R}]$, the intrinsic readout and four-dimensional Euclidean chord distance $\operatorname{dist}(a,b) = \|a - b\|$ satisfy the exact identity
   $$\operatorname{quaternionModel.kappa}(a,b) = 1 - \frac{\operatorname{dist}(a,b)^2}{4}.$$
2. **Conditional Unit Quaternion Isomorphism Theorem (`exists_unitQuaternion_equiv`)**: If $C$ satisfies `C.Noncommutative`, `C.ChainConnected`, `C.TouchesZero`, `C.HasFeatureRank 5`, and `ReadingComplete C`, then for **every** chosen internal base point $o \in M$, there exists a bijective equivalence $u : M \simeq \operatorname{unitary}\mathbb{H}[\mathbb{R}]$ such that $u(o) = 1$ and, for all $x, y, z \in M$,
   $$u\big(C.\operatorname{tri}(x,y,z)\big) = u(x)u(y)^{-1}u(z), \qquad C.\kappa(x,y) = \operatorname{quaternionModel.kappa}\big(u(x), u(y)\big).$$
3. **Dense-Range Criterion and Closed-Subgroup Completeness (`denseRange_iff` / `subgroupModel_readingComplete_iff`)**: For any map $v : M \to \operatorname{unitary}\mathbb{H}[\mathbb{R}]$ preserving both $\operatorname{tri}$ and $\kappa$, the range of $v$ is dense in $S^3(1)$ (`DenseRange v`) if and only if $C$ is noncommutative and chain-connected; and for any subgroup $H \le \operatorname{unitary}\mathbb{H}[\mathbb{R}]$, the induced model `subgroupModel H` is reading-complete if and only if $H$ is topologically closed in $S^3(1)$ (`IsClosed (H : Set (unitary ℍ[ℝ]))`).
4. **Countable Dense Incomplete Counterexample (`exists_subgroupModel_not_readingComplete`)**: There exists a countable dense subgroup $H \le \operatorname{unitary}\mathbb{H}[\mathbb{R}]$ (such as the rational unit quaternion subgroup $S^3(\mathbb{Q})$) whose induced model `subgroupModel H` is noncommutative, chain-connected, touches zero, and has feature rank $5$, yet **fails** reading completeness (`¬ ReadingComplete (subgroupModel H)`).
:::

::: proof
In `QuaternionComparisonModel.lean` and `TernaryComparisonIsomorphism.lean`, unit quaternions satisfy $\langle a, a \rangle = 1$, identifying the carrier with $\operatorname{Metric.sphere}(0,1)$; expanding the Euclidean law of cosines $\|a - b\|^2 = \|a\|^2 + \|b\|^2 - 2\langle a, b \rangle = 2 - 2\langle a, b \rangle$ yields $\frac{1+\langle a,b\rangle}{2} = 1 - \frac{\operatorname{dist}(a,b)^2}{4}$.

In `TernaryComparisonCompletion.lean`, fixing $o \in M$ and using feature rank 5 together with two-sided transfer invariance produces an injective homomorphism $v : M \to \operatorname{unitary}\mathbb{H}[\mathbb{R}]$ sending $o \mapsto 1$ and preserving $\operatorname{tri}$ and $\kappa$. Because $\operatorname{unitary}\mathbb{H}[\mathbb{R}] \cong SU(2)$ has no proper closed connected nonabelian Lie subgroups, the closure of $v(M)$ is a connected subgroup iff $C$ is chain-connected and nonabelian iff $C$ is noncommutative, proving `denseRange_iff`. Furthermore, `ReadingComplete` requires every sphere limit feature vector approached by the model's readout to be realized inside the carrier, so `subgroupModel H` is reading-complete iff $H$ is closed in the compact sphere $S^3(1)$ (`subgroupModel_readingComplete_iff`). When all five hypotheses hold, $v(M)$ is both dense and closed in $S^3(1)$, hence $v(M) = \operatorname{unitary}\mathbb{H}[\mathbb{R}]$, establishing `exists_unitQuaternion_equiv`. Conversely, taking the countable dense subgroup $H = S^3(\mathbb{Q})$ generated by rational points on $S^3(1)$ gives a noncommutative, chain-connected, zero-touching, rank-5 model that cannot be closed in the uncountable perfect compact manifold $S^3(1)$, providing `exists_subgroupModel_not_readingComplete`.
:::

---

## 1.4 Five-Anchor Gram Matrix Audit and the Philosophical Significance of Reading Completeness

Why is the minimal feature rank $r = 5$ rather than $4$? And why is reading completeness (`ReadingComplete`) epistemologically indispensable? An explicit hand-worked matrix audit, paired with a structural comparison between classical origin-dependent geometry and origin-free $\text{AXIOM-}\Omega$ geometry, makes both facts transparent.

First, let us contrast the epistemological foundations of classical origin-dependent geometry with the origin-free $\text{AXIOM-}\Omega$ geometry established in this chapter:

| Dimension of Comparison | Classical Origin-Dependent Geometry (Cartesian-Newtonian Paradigm) | Zero-Background Origin-Free Geometry ($\text{AXIOM-}\Omega$ Paradigm) |
| :--- | :--- | :--- |
| **Prerequisite of Measurement** | Must first posit a privileged external Third Point $C$ (absolute origin $O$) | Requires no external origin; two meeting states directly yield intrinsic cosine $\kappa(a,b)$ |
| **Status of the Third Variable** | A privileged reference frame $C$ standing outside the carrier | A generic test element $z \in M$ inside the same carrier (`C.tri x y z`) |
| **Identity Element and Group Law** | Fixed a priori at the external origin $O$ | Every point is an origin: any internal $o \in M$ induces `C.groupAt o` with bijective base change |
| **Minimal Noncommutative Carrier** | External Euclidean $\mathbb{R}^3$ plus external rotation matrices $SO(3)$ | Endogenously locked by $d \ge 3, r \ge 5$ and completeness to the unit quaternion sphere $S^3(1)$ |
| **Bridge Between Chord and Readout** | Computes coordinate differences $\|a-b\|$ first, then derives angle | Readout is chord geometry: $\kappa(a,b) = \frac{1+\langle a,b\rangle}{2} = 1 - \frac{\operatorname{dist}(a,b)^2}{4}$ |

We now perform an exact determinant audit of the $5 \times 5$ readout Gram matrix on five orthogonal and antipodal anchors of $S^3(1)$.

::: {.example #ex-phil-ch01-five-anchor-gram-audit title="5×5 Readout Gram Matrix and Determinant 1/8 Audit on the Five Anchors {1, -1, i, j, k}"}
On the unit quaternion sphere $S^3(1) = \{q = q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k} \mid q_0^2 + q_1^2 + q_2^2 + q_3^2 = 1\}$, consider the explicit 5-dimensional real feature map $\Phi : S^3(1) \to \mathbb{R}^5$:
$$\Phi(q) = \frac{1}{\sqrt{2}}\big(1,\; q_0,\; q_1,\; q_2,\; q_3\big).$$
For any two unit quaternions $a, b \in S^3(1)$, their standard Euclidean inner product in $\mathbb{R}^5$ reproduces the origin-free readout functional:
$$\langle \Phi(a), \Phi(b) \rangle_{\mathbb{R}^5} = \frac{1}{2}\left(1 + \sum_{\mu=0}^{3} a_\mu b_\mu\right) = \frac{1 + \langle a, b \rangle_{\mathbb{R}^4}}{2} = \kappa(a,b).$$
Select the five canonical anchors $(q_1, q_2, q_3, q_4, q_5) = (1, -1, \mathbf{i}, \mathbf{j}, \mathbf{k}) \in S^3(1)$ and evaluate $\kappa(q_\alpha, q_\beta)$ pairwise: along the diagonal, self-comparison equals $\kappa(q_\alpha, q_\alpha) = 1$; the positive and negative real units $1$ and $-1$ are antipodal with $\langle 1, -1 \rangle = -1$, so $\kappa(1, -1) = 0$ (directly witnessing `TouchesZero`); every other pair of distinct anchors is mutually orthogonal in $\mathbb{R}^4$, yielding $\langle q_\alpha, q_\beta \rangle = 0$ and $\kappa(q_\alpha, q_\beta) = 1/2$. This produces the $5 \times 5$ readout Gram matrix $K = [\kappa(q_\alpha, q_\beta)]_{1 \le \alpha,\beta \le 5}$:
$$K = \begin{pmatrix} 1 & 0 & 1/2 & 1/2 & 1/2 \\ 0 & 1 & 1/2 & 1/2 & 1/2 \\ 1/2 & 1/2 & 1 & 1/2 & 1/2 \\ 1/2 & 1/2 & 1/2 & 1 & 1/2 \\ 1/2 & 1/2 & 1/2 & 1/2 & 1 \end{pmatrix}.$$
Assembling the five feature row vectors into the $5 \times 5$ matrix $A = [\Phi(q_1)^{\mathsf{T}}, \dots, \Phi(q_5)^{\mathsf{T}}]^{\mathsf{T}}$ gives $K = A A^{\mathsf{T}}$. Because $\sqrt{2}A$ is block upper-triangular with top-left $2\times 2$ block $\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ (determinant $-2$) and bottom-right $3\times 3$ block $I_3$ (determinant $1$), we have $\det(\sqrt{2}A) = -2$, and therefore
$$\det(K) = (\det A)^2 = \left(\frac{-2}{(\sqrt{2})^5}\right)^2 = \frac{4}{32} = \frac{1}{8} > 0.$$
The nonvanishing determinant $\det(K) = 1/8 \ne 0$ demonstrates by elementary arithmetic that the five anchor feature vectors are linearly independent in $\mathbb{R}^5$, so $\operatorname{rank}(K) = 5$. Five dimensions rather than four are mandatory because the non-negative readout $\kappa(a,b) \in [0,1]$ distinguishes orthogonal states ($\kappa = 1/2$) from antipodal opposite-phase states ($\kappa = 0$): the first coordinate $1/\sqrt{2}$ carries the intrinsic normalization baseline, while the remaining four coordinates carry the quaternion real part and three noncommutative imaginary axes of $S^3(1)$.

We can also directly verify the chord-distance identity `kappa_eq_one_sub_dist_sq` across these five anchors:

- For the antipodal anchors $q_1 = 1$ and $q_2 = -1$, the four-dimensional Euclidean chord distance is $\operatorname{dist}(1, -1) = \|1 - (-1)\| = 2$, yielding
  $$\kappa(1, -1) = 1 - \frac{2^2}{4} = 1 - 1 = 0;$$
- For the orthogonal anchors $q_1 = 1$ and $q_3 = \mathbf{i}$, the chord distance is $\operatorname{dist}(1, \mathbf{i}) = \sqrt{1^2 + 1^2} = \sqrt{2}$, yielding
  $$\kappa(1, \mathbf{i}) = 1 - \frac{(\sqrt{2})^2}{4} = 1 - \frac{2}{4} = \frac{1}{2};$$
- For any anchor compared with itself, $\operatorname{dist}(q_\alpha, q_\alpha) = 0$, yielding $\kappa(q_\alpha, q_\alpha) = 1 - 0 = 1$.
Without any external coordinate origin, the pairwise intrinsic readout $\kappa(a,b)$ reconstructs the entire Euclidean chord metric $\operatorname{dist}(a,b) = 2\sqrt{1 - \kappa(a,b)}$ on the three-sphere $S^3(1)$.
:::

::: {.remark #rem-phil-ch01-heap-and-leibniz-literature title="Historical and Mathematical Coordinates: Pruefer-Baer Heaps (Torsors), Leibnizian Relational Space, and the Completion Boundary"}
The formalized architecture of this chapter brings together two major streams in mathematical and philosophical history:

1. **From Pruefer-Baer Heaps (Torsors) to Origin-Free Metric Manifolds**: In abstract algebra, a ternary algebraic structure $(M, [\cdot,\cdot,\cdot])$ obeying ternary associativity and two-sided cancellation was introduced by Heinz Pruefer (1924) and Reinhold Baer (1929) under the name *Schar* (translated in English as *heap*, *groud*, or *torsor*): it is precisely **a group that has forgotten its identity element**. Classical heap and principal-bundle theory, however, remained purely algebraic or differential-geometric. The distinctive contribution of Theorems [@thm-phil-ch01-ternary-group-and-rank-five] and [@thm-phil-ch01-quaternion-isomorphism-and-completion] is to couple the origin-free ternary heap with a **bounded feature-inner-product readout $\kappa$**, proving that intrinsic pairwise measurement of rank $r=5$ together with noncommutative continuity suffices to reconstruct the three-dimensional compact nonabelian spinor manifold $S^3(1) \cong SU(2)$ from zero background.
2. **The Epistemological Lesson of the Rational Dense Subgroup $S^3(\mathbb{Q})$**: Statement 4 of Theorem [@thm-phil-ch01-quaternion-isomorphism-and-completion] (`exists_subgroupModel_not_readingComplete`) exemplifies the Four-Tier Epistemic Honesty Contract set forth in the Preface. If a philosopher carelessly asserted that "merely granting origin-free noncommutative pairwise comparison of feature rank 5 forces reality to be the continuum manifold $S^3(1)$," the Lean kernel would immediately refute that overclaim: the countable dense subgroup of rational unit quaternions $S^3(\mathbb{Q})$ satisfies noncommutativity, chain-connectedness, zero-touching, and feature rank 5! Crossing from a discrete rational skeleton to the complete continuum $S^3(1)$ requires explicitly positing topological closedness via `ReadingComplete`.

Having cut out the external Third Point $C$ and shown that an origin-free measuring structure possesses the noncommutative geometric rigidity of $S^3(1)$, we immediately confront a second philosophical specter: behind these pairwise relations and readouts, does there still lurk an "unknowable Thing-in-Itself" that relations can never exhaust? Dismantling that second idol is the task of Chapter 2.
:::
