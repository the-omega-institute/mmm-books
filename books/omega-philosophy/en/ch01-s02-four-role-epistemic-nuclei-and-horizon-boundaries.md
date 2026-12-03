# 1.2 Four-Role Epistemic Kernel Decomposition, Visible-Blind Orthogonality, and Boundary Stability

In [Section 1.1](ch01-s01-relational-reference-frames-and-observer-cuts.md) and the [Chapter 1 parent chapter](ch01-origin-free-comparison.md), we saw that every decidable kernel $K$ reduces canonically to its quotient cut $K.\operatorname{quotientCut}$. In actual philosophical reflection and empirical inquiry, however, the forces that expose the blind spots of an existing conceptual cut are not monolithic: in [Section 1.1 of the parent chapter](ch01-origin-free-comparison.md), we introduced the four primitive semantic roles of the C-IRPT architecture—**conceptual cuts (`CUT`)**, **process flows (`FLOW`)**, **domain admissibility (`ADMIT`)**, and **pointed anchors (`ANCHOR`)**. This raises three structural questions at the heart of formal epistemology:

First, **are these four roles genuinely independent epistemic axes, or can one be reduced to a mere re-labeling of the others?** When an existing conceptual cut $q$ is tested against a bundle of target classifications, dynamical evolutions, admissibility boundaries, and pointed anchors, how does its total unresolved residual decompose across the four roles, and does every off-diagonal pair of states receive a unique four-bit role defect signature?

Second, **relative to an observer's current readout $q$, which target concepts lie inside the "visible domain" and which reside in the orthogonal "blind spot"?** What is the exact topological criterion for a candidate coordinate to strictly enlarge the observer's horizon? And when the underlying world is held fixed, what epistemic components must differ whenever two inquiries reach different conclusions?

Third, **as an observer refines a conceptual framework along an ascending tower of readouts $\{q_k\}_{k \in \mathbb{N}}$, can a boundary already separated at level $k$ ever collapse back together at a higher precision level $m \ge k$?** What inverse-limit laws govern stable observation threads across all levels of refinement?

This section answers each question through three theorem blocks verified by the Lean 4 kernel, establishing the orthogonal decomposition of the C-IRPT four-role epistemic nucleus and the persistence of conceptual boundaries across refinement towers.

---

## 1.2.1 Formal Definitions of Four-Role Primitive Bundles, Role Signatures, and Refinement Towers

To quantify unresolved residuals and multi-level refinement, we formulate four-role primitive bundles, four-bit role signatures, fiberwise knowledge, and compatible readout towers.

::: {.definition #def-oph-ch01-s02-four-role-nucleus-and-refinement-tower title="C-IRPT Four-Role Primitive Bundles, Role Defect Signatures, and Compatible Readout Towers (PrimitiveBundle, RoleSignature & Compatible Readout Tower)"}
Let $X$ be a state carrier equipped with a current decidable kernel $K$ (or current classifying readout $q : X \to B$).

1. **C-IRPT Four-Role Primitive Bundle and Unified Residual (`PrimitiveBundle` & `UnifiedResidual`)**: A **four-role primitive bundle** $\mathcal{B}$ consists of a target concept readout $q_{\mathrm{tar}} : X \to B_{\mathrm{tar}}$ (`CUT`), an observed one-step flow readout $q_{\mathrm{flow}} : X \to B_{\mathrm{flow}}$ (`FLOW`), a decidable admissibility predicate $\operatorname{admit} : X \to \mathrm{Prop}$ (`ADMIT`), and a pointed anchor indicator $\mathbb{I}_{a} : X \to \mathrm{Bool}$ (`ANCHOR`, testing $x = a$). A state pair $(x, y) \in X \times X$ belongs to the **role-specific defect residual** $R_r(q)$ ($r \in \{\mathrm{cut}, \mathrm{flow}, \mathrm{admit}, \mathrm{anchor}\}$) if and only if $(x, y)$ lies in the same fiber of the current readout ($q(x) = q(y)$) while differing on role $r$.
2. **Four-Bit Role Signature and Signature Histogram (`RoleSignature` & `residualSignatureHistogram`)**: On a finite decidable state space $X$, each ordered off-diagonal pair $(x, y)$ ($x \ne y$) is assigned a **four-bit role signature** $\sigma(x, y) = (b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}}) \in \{0, 1\}^4$ recording its separation or defect status across the four roles; the number of off-diagonal pairs carrying signature $\vec{b} \in \{0, 1\}^4$ is denoted $\operatorname{residualSignatureHistogram}(\vec{b})$.
3. **Fiberwise Knowledge Operator (`fiberKnowledge`)**: Given an admissibility predicate $\operatorname{admissible} : X \to \mathrm{Prop}$, an evidence map $\operatorname{evidence} : X \to B$, and a reading $b \in B$, an observer possesses **fiberwise knowledge** of a predicate $P : X \to \mathrm{Prop}$ at reading $b$, written $\operatorname{fiberKnowledge}(\operatorname{admissible}, \operatorname{evidence}, b, P)$, if $P(x)$ holds for every state $x \in X$ satisfying $\operatorname{admissible}(x)$ and $\operatorname{evidence}(x) = b$.
4. **Compatible Readout Tower and Stable Observation Threads (Compatible Readout Tower & Stable Observation Threads)**: A level-indexed family of readouts $\{q_k : X \to C_k\}_{k \in \mathbb{N}}$ is a **compatible readout tower** if for all $k \le m$ there exists a restriction map $\rho_{m \to k} : C_m \to C_k$ satisfying $q_k = \rho_{m \to k} \circ q_m$. A sequence $\{c_k \in C_k\}_{k \in \mathbb{N}}$ satisfying $\rho_{k+1 \to k}(c_{k+1}) = c_k$ at every adjacent step is called a **stable observation thread**.
:::

---

## 1.2.2 Four-Role Independence, Unified Residual Union Decomposition, and Signature Conservation

Why must epistemology retain all four axes—conceptual cut (`CUT`), process flow (`FLOW`), domain admission (`ADMIT`), and pointed anchor (`ANCHOR`)—rather than collapsing them into a single homogeneous attribute? Our first theorem provides the machine-checked proof.

::: {.theorem #thm-oph-ch01-s02-four-role-independence-and-residual-union title="C-IRPT Four-Role Independence, Unified Residual Fourfold Union, and Role-Signature Histogram Partition" lean="D5/S3/ConceptDynamics/Fibers/FourRoleIndependence.four_role_independence D5/S3/ConceptDynamics/CIRPT/UnifiedResidual.four_role_residual_eq_union D5/S3/ConceptDynamics/CIRPT/RoleSignature.four_role_signature_partition"}
In the Lean 4 kernel, the following three theorems hold regarding the independence and residual decomposition of the four primitive C-IRPT roles:

1. **Mutual Independence of the Four Role Coordinates (`four_role_independence`)**: There exist explicit Boolean witness configurations that independently vary each of the cut (`CUT`), flow (`FLOW`), admission (`ADMIT`), and anchor (`ANCHOR`) coordinates while holding the other three displayed premises inhabited and invariant.
2. **Unified Four-Role Residual Equals the Union of Role Defect Sets (`four_role_residual_eq_union`)**: Given decidable equalities on the target, flow, and state carriers together with a decidable admission predicate, the residual $R_{\mathrm{joint}}(q)$ of the existing cut $q$ against the joint four-role readout (target, observed flow, admission, and anchor indicator) equals the union of the four individual defect sets:
   $$R_{\mathrm{joint}}(q) = R_{\mathrm{cut}}(q) \;\cup\; R_{\mathrm{flow}}(q) \;\cup\; R_{\mathrm{admit}}(q) \;\cup\; R_{\mathrm{anchor}}(q).$$
3. **Conservation of Off-Diagonal Pairs Across the Sixteen Role Signatures (`four_role_signature_partition`)**: For any finite decidable state type $X$ (`[Fintype X] [DecidableEq X]`), current decidable kernel $K$, and four-role primitive bundle $\mathcal{B}$, summing $\operatorname{residualSignatureHistogram}(\vec{b})$ over all $2^4 = 16$ four-bit role signatures $\vec{b} \in \{0, 1\}^4$ yields the exact number of ordered off-diagonal state pairs $(x, y)$ ($x \ne y$):
   $$\sum_{\vec{b} \in \{0, 1\}^4} \operatorname{residualSignatureHistogram}(\vec{b}) = |\{(x, y) \in X \times X \mid x \ne y\}| = |X|(|X| - 1).$$
:::

::: {.proof}
1. In `FourRoleIndependence.lean`, four explicit witness pairs on a finite Boolean carrier vary the target cut, the one-step flow map, the admissibility predicate, and the pointed anchor one at a time while leaving the remaining three components identical, verified directly by decidable kernel evaluation.
2. In `UnifiedResidual.lean`, a state pair $(x, y)$ belongs to the joint residual $R_{\mathrm{joint}}(q)$ if and only if $q(x) = q(y)$ and the four-tuple joint readout differs between $x$ and $y$; by De Morgan's law for product inequality ($\neg(A \land B \land C \land D) \iff \neg A \lor \neg B \lor \neg C \lor \neg D$) and distributivity of conjunction over disjunction, this holds if and only if $(x, y)$ belongs to at least one of $R_{\mathrm{cut}}(q)$, $R_{\mathrm{flow}}(q)$, $R_{\mathrm{admit}}(q)$, or $R_{\mathrm{anchor}}(q)$.
3. In `RoleSignature.lean`, every ordered off-diagonal pair $(x, y) \in X^2 \setminus \Delta_X$ is assigned a unique four-bit signature $\sigma(x, y) \in \{0, 1\}^4$; partitioning the finite off-diagonal set by fibers of $\sigma$ and applying `Finset.card_biUnion` proves that the 16 histogram counts sum to $|X|(|X| - 1)$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-oph-ch01-s02-four-role-independence-and-residual-union] establishes the diagnostic completeness of the C-IRPT nucleus: `four_role_independence` proves that no role is redundant; `four_role_residual_eq_union` guarantees that any blind spot detected by the joint four-role bundle surfaces in at least one of `CUT`, `FLOW`, `ADMIT`, or `ANCHOR`; and `four_role_signature_partition` classifies all off-diagonal pairs into $2^4 = 16$ mutually exclusive diagnostic buckets.

---

## 1.2.3 Visible-Blind Topological Orthogonality, Epistemic Change Trichotomy, and Exclusion of Vacuous Omniscience

When an observer evaluates a target concept $\operatorname{target}$ or tests a new candidate coordinate $\operatorname{candidate}$ from the standpoint of a current readout $q$, where does the exact boundary between the visible domain and the blind spot lie?

::: {.theorem #thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy title="Target Continuity Factorization, Redundant Coordinate Strict Join Criterion, Epistemic Change Trichotomy, and Exclusion of Vacuous Omniscience" lean="D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement D5/S3/ConceptDynamics/Epistemic/EpistemicChangeTrichotomy.changed_conclusion_exposes_epistemic_component D5/S3/ConceptDynamics/Epistemic/VacuousOmniscience.nonempty_fiber_excludes_vacuous_omniscience"}
Let $X$ be a state carrier type. In the Lean 4 kernel, the following four theorems hold regarding observation boundaries, horizon expansion, and epistemic components:

1. **Target Factorization via Partition-Topology Continuity (`target_factors_iff_continuous_partition`)**: On a nonempty state space $X$ (`[Nonempty X]`), a target concept $\operatorname{target} : \operatorname{Concept} X \operatorname{Target}$ is recoverable as a function of the current readout $\operatorname{readout} : \operatorname{Concept} X \operatorname{Coordinate}$ ($\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout}$) if and only if $\operatorname{target}$ is continuous from the readout's partition topology $\operatorname{partitionTopology}(\operatorname{readout})$ to the discrete target topology $\bot$:
   $$\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout} \iff \operatorname{Continuous}_{\operatorname{partitionTopology}(\operatorname{readout}) \to \bot}(\operatorname{target}).$$
2. **Candidate Inadequacy and Strict Join Topology Refinement (`coordinate_inadequate_iff_strict_join_refinement`)**: On a nonempty state space $X$, a candidate readout $\operatorname{candidate}$ cannot be recovered from the current readout $\operatorname{current}$ ($\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current}$) if and only if adjoining $\operatorname{candidate}$ strictly enlarges the partition topology:
   $$\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current} \iff \operatorname{StrictObservationRefinement}\big(\operatorname{partitionTopology}\;\operatorname{current}\big)\big(\operatorname{partitionTopology}(\operatorname{conceptJoin}\;\operatorname{current}\;\operatorname{candidate})\big).$$
3. **Epistemic Change Trichotomy with the World Fixed (`changed_conclusion_exposes_epistemic_component`)**: With a fixed underlying world ($\operatorname{leftWorld} = \operatorname{rightWorld}$) and a shared conclusion functional $\operatorname{conclude}$, a changed conclusion forces a change in at least one of the **admission predicate**, the **evidence readout map**, or the **inference rule**:
   $$\operatorname{leftAdmission} \ne \operatorname{rightAdmission} \;\lor\; \operatorname{leftEvidence} \ne \operatorname{rightEvidence} \;\lor\; \operatorname{leftInference} \ne \operatorname{rightInference}.$$
4. **An Inhabited Evidence Fiber Excludes Vacuous Omniscience (`nonempty_fiber_excludes_vacuous_omniscience`)**: Whenever an evidence reading $b \in B$ has at least one admissible witness state $x \in X$ ($\operatorname{admissible}(x) \land \operatorname{evidence}(x) = b$), there exists a state predicate $P : X \to \mathrm{Prop}$ that fails the fiberwise knowledge test at $b$:
   $$\big(\exists x \in X,\; \operatorname{admissible}(x) \land \operatorname{evidence}(x) = b\big) \longrightarrow \exists P : X \to \mathrm{Prop},\; \neg\,\operatorname{fiberKnowledge}(\operatorname{admissible}, \operatorname{evidence}, b, P).$$
:::

::: {.proof}
1. In `TargetContinuityFactorization.lean`, continuity into the discrete topology $\bot$ holds if and only if every singleton preimage $\operatorname{target}^{-1}(\{t\})$ is open in $\operatorname{partitionTopology}(\operatorname{readout})$ (hence a union of complete $\operatorname{readout}$-fibers), which is equivalent to $\operatorname{Setoid.ker}(\operatorname{readout}) \le \operatorname{Setoid.ker}(\operatorname{target})$ and on a nonempty carrier $X$ to $\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout}$.
2. In `RedundantCoordinateTopology.lean`, $\operatorname{partitionTopology}(\operatorname{conceptJoin}\;\operatorname{current}\;\operatorname{candidate})$ always contains $\operatorname{partitionTopology}(\operatorname{current})$; strict inclusion holds if and only if the reverse refinement $\operatorname{Refines}(\operatorname{conceptJoin}\;\operatorname{current}\;\operatorname{candidate})\;\operatorname{current}$ fails, which by the universal property of product joins is equivalent to $\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current}$.
3. In `EpistemicChangeTrichotomy.lean`, if $\operatorname{leftAdmission} = \operatorname{rightAdmission}$, $\operatorname{leftEvidence} = \operatorname{rightEvidence}$, and $\operatorname{leftInference} = \operatorname{rightInference}$, substituting these equalities along with $\operatorname{leftWorld} = \operatorname{rightWorld}$ into $\operatorname{conclude}$ forces equal conclusions, contradicting the hypothesis of a changed conclusion.
4. In `VacuousOmniscience.lean`, taking the constantly false predicate $P_{\bot}(x) := \mathrm{False}$ and instantiating universal quantification over the inhabited admissible fiber at the witness state $x_0$ immediately refutes $\operatorname{fiberKnowledge}(\operatorname{admissible}, \operatorname{evidence}, b, P_{\bot})$. The full proof is checked by the Lean kernel.
:::

---

## 1.2.4 Boundary Separation Persistence and Inverse-Limit Laws Across Refinement Towers

When an observer iteratively adjoins new probes along a compatible refinement tower $\{q_k\}_{k \in \mathbb{N}}$ to resolve blind-spot residuals, do previously established conceptual distinctions remain stable at all higher levels?

::: {.theorem #thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit title="Precision Separation Persistence and Stable Observation Inverse-Limit Laws" lean="D5/S3/ConceptDynamics/RefinementGeometry/PrecisionSeparationPersistence.precision_separation_persists D5/S3/ConceptDynamics/RefinementGeometry/StableObservationInverseLimit.stable_observation_inverse_limit_laws"}
In the Lean 4 kernel, the following two theorems hold regarding compatible readout towers and stable observation threads:

1. **Persistence of Separation Across Precision Levels (`precision_separation_persists`)**: In any compatible tower of readouts $\{q_k\}_{k \in \mathbb{N}}$, if two states $x, y \in X$ are separated at precision level $k$ ($q_k(x) \ne q_k(y)$), then for every higher precision level $m \ge k$ they remain strictly separated:
   $$\forall k \le m,\qquad q_k(x) \ne q_k(y) \longrightarrow q_m(x) \ne q_m(y).$$
2. **Inverse-Limit Laws for Stable Observation Threads (`stable_observation_inverse_limit_laws`)**: An increasing family of observation operations induces a stratified observation tower satisfying four structural laws:
   - (i) **Antitone contraction of observation kernels**: for $k \le m$, the indiscernibility kernel shrinks antitonly ($K_m \le K_k$);
   - (ii) **Well-defined adjacent quotient restrictions**: the restriction maps $\rho_{k+1 \to k}$ between adjacent observation quotients are well-defined and commute with quotient projections;
   - (iii) **Identity and functorial composition laws**: $\rho_{k \to k} = \operatorname{id}$, and for $k \le m \le n$ the restrictions compose transitively ($\rho_{m \to k} \circ \rho_{n \to m} = \rho_{n \to k}$);
   - (iv) **Compatible truncation of stable observation threads**: every global stable observation thread restricts compatibly across all finite precision levels.
:::

::: {.proof}
1. In `PrecisionSeparationPersistence.lean`, compatibility provides a restriction map $\rho_{m \to k}$ with $q_k = \rho_{m \to k} \circ q_m$ whenever $k \le m$. If $q_m(x) = q_m(y)$, applying $\rho_{m \to k}$ yields $q_k(x) = \rho_{m \to k}(q_m(x)) = \rho_{m \to k}(q_m(y)) = q_k(y)$; contraposition gives $q_k(x) \ne q_k(y) \implies q_m(x) \ne q_m(y)$.
2. In `StableObservationInverseLimit.lean`, because the operation family increases monotonically with level, universal agreement across level-$m$ operations implies agreement across level-$k$ operations for $k \le m$, proving (i); `Quotient.lift` induces well-defined quotient restriction maps from kernel inclusion, proving (ii); evaluating on quotient representatives verifies $\rho_{k \to k} = \operatorname{id}$ and $\rho_{m \to k} \circ \rho_{n \to m} = \rho_{n \to k}$, proving (iii), and inductive composition extends adjacent compatibility of any stable thread to arbitrary level pairs, proving (iv). The full proof is checked by the Lean kernel.
:::

---

## 1.2.5 Finite Audit of the Sixteen-Bucket Role Signature Histogram and Tower Persistence

We now verify Theorems [@thm-oph-ch01-s02-four-role-independence-and-residual-union] through [@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit] on a concrete four-state space.

::: {.example #ex-oph-ch01-s02-four-role-signature-histogram-and-tower-persistence title="Four-Role Defect Decomposition, Signature Conservation, and Three-Level Refinement Tower Persistence on X = {s₀, s₁, s₂, s₃}"}
Let the finite state space be $X = \{s_0, s_1, s_2, s_3\}$ ($|X| = 4$, with $|X|(|X|-1) = 4 \times 3 = 12$ ordered off-diagonal pairs). Let the level-0 initial cut $q_0 : X \to \{0, 1\}$ be
$$q_0(s_0) = q_0(s_1) = q_0(s_2) = 0, \qquad q_0(s_3) = 1.$$
Thus $q_0$ has one three-state mixed fiber $F_0 = \{s_0, s_1, s_2\}$ (containing $3 \times 2 = 6$ intra-fiber off-diagonal ordered pairs) and one singleton fiber $F_1 = \{s_3\}$ (forming $2 \times 3 \times 1 = 6$ cross-fiber ordered pairs with $F_0$).

Introduce a four-role primitive bundle $\mathcal{B}$ to see how the pairs inside the mixed fiber $F_0 = \{s_0, s_1, s_2\}$ are separated across different roles:

- **Target Cut (`CUT`)**: let $q_{\mathrm{tar}}(s_0) = q_{\mathrm{tar}}(s_1) = 0$ and $q_{\mathrm{tar}}(s_2) = q_{\mathrm{tar}}(s_3) = 1$ (separating $s_2$ from $\{s_0, s_1\}$ inside $F_0$);
- **Process Flow (`FLOW`)**: let the one-step flow readout be $q_{\mathrm{flow}}(s_0) = 0$ and $q_{\mathrm{flow}}(s_1) = q_{\mathrm{flow}}(s_2) = q_{\mathrm{flow}}(s_3) = 1$ (separating $s_0$ from $\{s_1, s_2\}$ inside $F_0$);
- **Domain Admission (`ADMIT`)**: let $\operatorname{admit}(s_0) = \operatorname{admit}(s_1) = \mathrm{True}$ and $\operatorname{admit}(s_2) = \operatorname{admit}(s_3) = \mathrm{False}$;
- **Pointed Anchor (`ANCHOR`)**: choose anchor $a = s_0$, so $\mathbb{I}_{s_0}(s_0) = 1$ and $\mathbb{I}_{s_0}(s_i) = 0$ for $i \ne 0$.

The table below classifies all 12 ordered off-diagonal pairs by their $q_0$-fiber status, their four-bit role defect signature $\vec{b} = (b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}})$ (where $1$ marks membership in the role defect residual $R_r(q_0)$ and $0$ marks absence of defect), and their separation level along the compatible three-level tower $q_0 \preceq q_1 \preceq q_2$ where $q_1 = \operatorname{conceptJoin}(q_0, q_{\mathrm{tar}})$ and $q_2 = \operatorname{conceptJoin}(q_1, q_{\mathrm{flow}})$:

| Ordered Off-Diagonal Pair Group | Number of Ordered Pairs | Same Fiber Under $q_0$? | Four-Role Defect Signature $\vec{b} = (b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}})$ | First Separation Level $k^*$ | Separation Persists at All $m \ge k^*$? |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $(s_3, s_i)$ and $(s_i, s_3)$ ($i \in \{0,1,2\}$) | $6$ pairs | No (already separated by $q_0$) | $(0, 0, 0, 0)$ (zero intra-fiber residual) | $k^* = 0$ | **Yes** (separated in $q_1, q_2$) |
| $(s_1, s_2)$ and $(s_2, s_1)$ | $2$ pairs | Yes (both in $F_0$) | $(1, 0, 1, 0)$ (`CUT` and `ADMIT` defects) | $k^* = 1$ (separated by $q_1$) | **Yes** (separated in $q_2$) |
| $(s_0, s_1)$ and $(s_1, s_0)$ | $2$ pairs | Yes (both in $F_0$) | $(0, 1, 0, 1)$ (`FLOW` and `ANCHOR` defects) | $k^* = 2$ (separated by $q_2$) | **Yes** (reaches discrete kernel $\bot$) |
| $(s_0, s_2)$ and $(s_2, s_0)$ | $2$ pairs | Yes (both in $F_0$) | $(1, 1, 1, 1)$ (all four roles defective) | $k^* = 1$ (separated by $q_1$) | **Yes** (separated in $q_2$) |

Checking the arithmetic in the table confirms all three theorem blocks:

1. **Conservation across the signature histogram (`four_role_signature_partition`)**: The counts across the four inhabited signature buckets sum to $6 + 2 + 2 + 2 = 12 = 4 \times 3$, accounting for every ordered off-diagonal pair.
2. **Fourfold union decomposition of the unified residual (`four_role_residual_eq_union`)**: Here $R_{\mathrm{cut}}(q_0) = \{(s_1,s_2), (s_2,s_1), (s_0,s_2), (s_2,s_0)\}$ (4 pairs), whereas $(s_0, s_1)$ and $(s_1, s_0)$ have zero static cut or admission defect ($b_{\mathrm{cut}} = b_{\mathrm{admit}} = 0$) yet are caught by dynamical evolution and the pointed anchor in $R_{\mathrm{flow}}(q_0) \cup R_{\mathrm{anchor}}(q_0)$, so that $R_{\mathrm{joint}}(q_0)$ covers all $4 + 2 = 6$ intra-fiber pairs in $F_0$!
3. **Strict topological expansion and separation persistence (`coordinate_inadequate_iff_strict_join_refinement` and `precision_separation_persists`)**: Because $q_{\mathrm{tar}}$ varies on the $q_0$-fiber $F_0$, $\neg\,\operatorname{Refines}\;q_{\mathrm{tar}}\;q_0$ holds, and adjoining $q_{\mathrm{tar}}$ strictly expands the partition topology from $2^2 = 4$ open sets to $2^3 = 8$ open sets at $q_1$; adjoining $q_{\mathrm{flow}}$ expands it again to $2^4 = 16$ open sets at $q_2$, while every pair separated at level $k^*$ remains permanently separated at all $m \ge k^*$.
:::

The figure below draws, cell by cell, the signatures of the $12$ ordered pairs of the table under the current kernel $q_0$.

::: {.viz src="observer-cuts" preset="roles" height="500"}
Four-role signatures. On the left the four states stand in a row, and the boxed groups are the fibers $\{s_0, s_1, s_2\}$ and $\{s_3\}$ of $q_0$. In the matrix on the right an ordered pair inside one fiber is drawn as four small squares (`CUT` top left, `FLOW` top right, `ADMIT` bottom left, `ANCHOR` bottom right), and a square lights up when that role separates the pair; a pair across fibers has signature $0000$ and shows only the level at which it was first cut. The amber frame marks $(s_1, s_2)$, whose signature is $1010$. The line under the title gives the total $12 = 4 \times 3$.
:::

Two more levels up the tower, and no pair that has been separated is ever joined again:

::: {.viz src="observer-cuts" preset="tower" height="500"}
The three-level tower $q_0 \preceq q_1 \preceq q_2$. The nested boxes on the left are the fibers of each level, the brightest being the current readout; the magenta knife cuts $s_1 \mid s_2$ (joining $q_{\mathrm{tar}}$) and then $s_0 \mid s_1$ (joining $q_{\mathrm{flow}}$). Fibers go from $2$ to $3$ to $4$ and open sets from $4$ to $8$ to $16$; each separated cell of the matrix shows the level $k^*$ where it was first cut, and that never changes.
:::

---

## 1.2.6 Comparative Philosophical Remark: The Mohist "Three Standards" (*San Biao*), Epistemic Diagnostics, and Horizon Stability

::: {.remark #rem-oph-ch01-s02-epistemic-horizons-and-comparative-cognition title="Mozi's Three Standards (San Biao), Epistemic Disagreement Diagnostics, and the C-IRPT Four-Role Nucleus"}
The theorems of this section clarify how a situated observer diagnoses conceptual blind spots and progressively expands an epistemic horizon:

1. **Mozi's "Three Standards of Judgment" (*San Biao*) and the C-IRPT Four-Role Nucleus**: In the chapter *Against Fatalism I* (*Fei Ming Shang*) of the *Mozi*, Mozi formulates a famous three-pronged test (*san biao*) for evaluating any doctrine: "its root/origin" (*you ben zhi zhe*, anchoring claims in concrete historical precedents and admitted records, corresponding to `ANCHOR` and `ADMIT`), "its source in observation" (*you yuan zhi zhe*, testing against the empirical classifications of common people's eyes and ears, corresponding to `CUT`), and "its practical application" (*you yong zhi zhe*, tracing the dynamical consequences of a policy when enacted in governance, corresponding to `FLOW`). Theorem [@thm-oph-ch01-s02-four-role-independence-and-residual-union] (`four_role_independence` and `four_role_residual_eq_union`) explains formally why Mozi insisted on all three dimensions simultaneously: as Example [@ex-oph-ch01-s02-four-role-signature-histogram-and-tower-persistence] shows for the pair $(s_0, s_1)$, two states that are completely indistinguishable under static classification (`CUT`) may diverge sharply under dynamical evolution (`FLOW`, "its practical application").
2. **An Epistemic Scalpel for Disagreement in a Shared World (`changed_conclusion_exposes_epistemic_component`)**: When two philosophical traditions or scientific observers confront the exact same world ($\operatorname{leftWorld} = \operatorname{rightWorld}$) yet arrive at conflicting conclusions, Theorem [@thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy], clause (3), replaces vague appeals to "incommensurability" with an exact diagnostic trichotomy: the divergence must trace to a difference in domain admissibility (`ADMIT`: $\operatorname{leftAdmission} \ne \operatorname{rightAdmission}$), a difference in evidence extraction (`CUT`: $\operatorname{leftEvidence} \ne \operatorname{rightEvidence}$), or a difference in inferential rules ($\operatorname{leftInference} \ne \operatorname{rightInference}$).
3. **Rejecting Vacuous Omniscience While Securing Cumulative Refinement**: Theorem `nonempty_fiber_excludes_vacuous_omniscience` proves that no observer inhabiting a nonempty empirical fiber can ever claim vacuous omniscience; at the same time, Theorem [@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit] (`precision_separation_persists` and `stable_observation_inverse_limit_laws`) provides a rigorous foundation for cumulative epistemic progress—along any compatible refinement tower $\rho_{m \to k}$, every conceptual boundary once separated persists across all higher resolutions and converges in the inverse limit to a stable observation thread.
:::
