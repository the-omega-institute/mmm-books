# 2.1 Laozi on the Named and the Nameless, Naming Cut Limits, and Definition Escape Kernels

In the [Chapter 2 parent chapter](ch02-relations-as-entities.md), taking Chapter 1 of the *Laozi* ("The Dao that can be spoken is not the constant Dao; the name that can be named is not the constant name") as our point of departure, we proved that a concept $C$ inside a horizon $H$ has a proper boundary ($C \subset H$) if and only if it leaves a nonempty unnamed remainder $(H \setminus C).\operatorname{Nonempty}$ ([@thm-phil-ch02-dao-boundary-and-relative-complement]). This section extends that foundation to the deeper questions posed by Chapters 1 and 32 of the *Laozi* and by Wang Bi's (226–249 CE) classical commentary (*Laozi Zhilüe* and *Laozi Zhu*): **When inquiry moves beyond a single name to construct stratified "naming atlases," infinite refinement threads, and comprehensive definition catalogs, where do the ultimate limits of naming cuts lie? Why do the *Laozi*'s famous maxims—"The Dao is forever nameless; though the uncarved block is small, the world cannot subjugate it" and "Once institutions begin, names arise; once names have arisen, one must know where to stop; knowing where to stop avoids danger" (*Laozi*, Chapter 32)—manifest mathematically as measure conservation of the unnamed dark side, local-to-global atlas exactness obstructions, and definition escape kernels?**

In his treatise *Outline of the Laozi* (*Laozi Zhilüe*), Wang Bi offered one of the sharpest logical analyses of naming in classical Chinese philosophy: "Every name arises from a determinate form; never does a form arise from a name. Whenever there is a name, there is a form; whenever there is a form, there is a division (*fen*). Benevolence cannot be called sagehood, and wisdom cannot be called benevolence; each has its determinate reality... Therefore every name necessarily involves a division (*ming bi you suo fen*), and every designation necessarily follows from a specific path (*cheng bi you suo you*). Where there is division, there is failure to encompass all (*you fen ze you bu jian*); where there is a specific path, there is failure to exhaust all (*you you ze you bu jin*)." For Wang Bi, a name achieves determinacy precisely through a conceptual cut (*fen*) and a generative path (*you*); yet any cut inevitably excludes a complement, and even the supreme token "Dao" (`daoName`), once entered as a linguistic expression inside a discourse system, remains subject to the boundary law of partial division.

This section formalizes Laozi's and Wang Bi's theory of naming boundaries through three theorem blocks verified by the Lean 4 kernel: the countability of stratified naming systems and measure conservation of the unnamed remainder, the proper-part specialization of `daoName` together with local-to-global atlas exactness obstructions, and the blind-kernel obstruction and relative semantic diagonal escape theorems.

---

## 2.1.1 Formal Definitions of Stratified Naming Systems, Local-Global Atlases, and Blind-Kernel Residuals

To measure the coverage limits of naming systems and definition families on a state carrier, we introduce stratified naming systems, state-thread atlas maps, blind-kernel residuals, and relative semantic diagonal targets.

::: {.definition #def-oph-ch02-s01-naming-atlas-and-definition-escape-kernel title="Stratified Naming Systems, Local-Global State-Thread Atlases, and Definition Escape Blind Kernels (NamingSystem, Atlas Thread Map & Blind Kernel Residual)"}
Let $X$ be an underlying state carrier type.

1. **Stratified Naming System and Named Domain (`NamingSystem` & `namedSet`)**: A **naming system** $\mathcal{N}$ on $X$ consists of a name carrier $\operatorname{Name}$, a height function $h : \operatorname{Name} \to \mathbb{N}$, and a partial designation map $\operatorname{assign} : \operatorname{Name} \to \operatorname{Option} X$ such that every finite-height layer $L_n := \{w : \operatorname{Name} \mid h(w) \le n\}$ is finite. The subset of carrier points reached by $\mathcal{N}$ is denoted $\operatorname{named}(\mathcal{N}) := \{x \in X \mid \exists w : \operatorname{Name},\; \operatorname{assign}(w) = \operatorname{some}(x)\}$.
2. **The Distinguished Token `daoName` and Horizon Semantics (`daoName` & Horizon Semantics)**: Let an expression type $\operatorname{Expr}$ carry a semantic interpretation map $\operatorname{meaning} : \operatorname{Expr} \to \operatorname{Set} X$ and a distinguished expression $\operatorname{daoName} \in \operatorname{Expr}$. The semantics satisfies the **universal partial-division premise** with respect to a horizon $H \subseteq X$ if every expression's meaning lies inside $H$ and leaves a nonempty remainder ($\forall e,\; \operatorname{meaning}(e) \subseteq H \land (H \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$).
3. **State-Thread Atlas Map of a Refinement System (State-Thread Atlas Map)**: Given a compatible refinement system $\{q_k : X \to C_k\}$, the map $\Theta : X \to \operatorname{Thread}$ sending each state $x \in X$ to its full cross-level readout thread $\{q_k(x)\}_k$ is called the **local-to-global atlas thread map**.
4. **Definition Blind-Kernel Residual and Relative Semantic Diagonal (`blindResidual` & `relativeSemanticDiagonal`)**:
   - Given a current readout $q : X \to B$, a candidate definition family $\Gamma = \{d_i : X \to D_i\}_{i \in I}$, and a target concept $\operatorname{target} : X \to T$, the **definition blind-kernel residual** $\operatorname{blindResidual}(\Gamma, q, \operatorname{target})$ consists of state pairs $(x, y) \in X \times X$ that are indistinguishable under both $q$ and every definition in $\Gamma$ ($q(x) = q(y) \land \forall i \in I,\; d_i(x) = d_i(y)$) yet differ on the target ($\operatorname{target}(x) \ne \operatorname{target}(y)$).
   - Given a latent concept $L : \mathcal{D} \to C$ on a space of decoders $\mathcal{D}$, a decoder evaluation map $\operatorname{eval} : \mathcal{D} \to (C \to V)$, and a fixed-point-free output twist $\tau : V \to V$ ($\forall v,\; \tau(v) \ne v$), the **relative semantic diagonal target** is defined by $T_{\mathrm{diag}}(d) := \tau(\operatorname{eval}(d)(L(d)))$.
:::

---

## 2.1.2 Countability of Naming Systems, Dark-Side Measure Conservation, and Failure of Dense Naming Boundaries

How much of an uncountable continuum carrier can be illuminated by any naming system—or any countable atlas of naming systems—generated layer by layer from finite symbol strata?

::: {.theorem #thm-oph-ch02-s01-naming-countability-and-dark-side-conservation title="Finite-Layer Naming Countability, Dark-Side Measure Conservation, and Failure of Unrestricted Dense Naming Boundaries" lean="D5/S0/Naming/NamingSystem.name_layer_finite D5/S0/Naming/NamingSystem.named_countable D5/S0/Naming/NamingSystem.dark_side_conservation D5/S0/Naming/DenseNamingBoundary.unrestricted_dense_boundary_fails"}
In the Lean 4 kernel, the following four theorems hold regarding the coverage limits and boundary topology of naming systems:

1. **Finite-Layer Countability of the Name Type (`name_layer_finite`)**: Every naming system $\mathcal{N}$ has a countable name type (`Countable Name`) because finite-height layers $\{L_n\}_{n \in \mathbb{N}}$ cover $\operatorname{Name}$ and each layer $L_n$ is finite.
2. **Countability of the Named Carrier Domain (`named_countable`)**: For any naming system $\mathcal{N}$ on $X$, the set of carrier points $\operatorname{named}(\mathcal{N}) \subseteq X$ reached by its partial assignment map $\operatorname{assign}$ is countable (`Set.Countable`).
3. **Dark-Side Measure Conservation Across Countable Naming Families (`dark_side_conservation`)**: On an uncountable carrier $X$ equipped with an atomless, $\sigma$-finite volume measure $\mu$, for any countable family of naming systems $\{\mathcal{N}_k\}_{k \in \mathbb{N}}$, the union of all their named images $\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)$ has measure zero, so the unnamed "dark side" conserves the full measure of the carrier:
   $$\mu\!\left(\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)\right) = 0.$$
4. **Failure of Unrestricted Dense Naming Boundaries (`unrestricted_dense_boundary_fails`)**: There exist Boolean naming maps and boundary sets such that each naming map is continuous off its boundary and distinct Boolean points are separated at some coordinate, yet the union of all boundaries fails to be dense.
:::

::: {.proof}
1. In `NamingSystem.lean`, every name $w \in \operatorname{Name}$ has a natural-number height $h(w) \in \mathbb{N}$, expressing $\operatorname{Name} = \bigcup_{n \in \mathbb{N}} L_n$ as a countable union of finite sets $L_n$, which is countable.
2. The named domain $\operatorname{named}(\mathcal{N})$ is the image of a subset of the countable type $\operatorname{Name}$ under $\operatorname{assign}$, and is therefore countable by `Set.Countable.image`.
3. On an atomless measure space, every singleton $\{x\}$ has measure zero; because each $\operatorname{named}(\mathcal{N}_k)$ is countable, the countable union $\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)$ is countable, and countable additivity forces its measure to be $\sum 0 = 0$.
4. In `DenseNamingBoundary.lean`, choosing empty boundary sets ($\emptyset$) on a discrete Boolean product space makes each coordinate map continuous off $\emptyset$ while coordinate projections separate distinct Boolean points, yet the union of the empty boundaries remains $\emptyset$, which is not dense in the nonempty Boolean space. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation] provides a striking measure-theoretic counterpart to Chapter 32 of the *Laozi* ("The Dao is forever nameless; though the uncarved block is small, the world cannot subjugate it"): as long as naming systems are built from finite symbol layers (`name_layer_finite`), even pooling a countably infinite library of naming systems captures a subset of measure zero on an atomless continuum (`dark_side_conservation`), leaving the unnamed remainder with full measure.

---

## 2.1.3 Proper-Part Specialization of `daoName` and Local-to-Global Atlas Exactness

Within a conceptual horizon $H$, what happens when a language coin a special expression `daoName` ("Dao") inside a regime of determinate names, or when an observer attempts to reconstruct global states from compatible local observation threads?

::: {.theorem #thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness title="Proper-Part Specialization of daoName, Whole-Horizon Zero Remainder, Local-Global Atlas Exactness, and Three-Level Quantifier Separation" lean="D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.dao_name_is_a_proper_part_under_the_same_premises D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.whole_horizon_leaves_no_remainder D5/S3/ConceptDynamics/RefinementGeometry/LocalGlobalAtlasExactness.local_global_atlas_exactness D5/S3/ConceptDynamics/RefinementGeometry/ThreeLevelQuantifierSeparation.compatible_family_exists_does_not_imply_global_source"}
In the Lean 4 kernel, the following four theorems hold regarding the boundary specialization of `daoName` and local-to-global atlas exactness:

1. **Proper-Part Specialization of the Distinguished Expression `daoName` (`dao_name_is_a_proper_part_under_the_same_premises`)**: If every expression $e \in \operatorname{Expr}$ has its meaning $\operatorname{meaning}(e)$ contained inside a horizon $\operatorname{horizon} \subseteq X$ and leaves a nonempty relative remainder, then the meaning of any distinguished expression $\operatorname{daoName} \in \operatorname{Expr}$ is necessarily a proper subset of that horizon:
   $$\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}.$$
2. **Zero Remainder of the Whole Horizon (`whole_horizon_leaves_no_remainder`)**: For any horizon $\operatorname{horizon} \subseteq X$, removing the entire horizon as a single concept leaves an empty relative remainder:
   $$\operatorname{relativeNegation}(\operatorname{horizon},\; \operatorname{horizon}) = \operatorname{horizon} \setminus \operatorname{horizon} = \emptyset.$$
3. **Kernel-and-Range Criterion for Local-to-Global Atlas Exactness (`local_global_atlas_exactness`)**: A refinement system's state-thread map $\Theta : X \to \operatorname{Thread}$ is bijective if and only if its kernel is the bottom equality relation ($\operatorname{Setoid.ker}(\Theta) = \bot$) and its range is universal ($\operatorname{Set.range}(\Theta) = \top$); explicit Boolean models witness both injective-but-not-surjective and surjective-but-not-injective failures.
4. **Existence of a Compatible Local Family Does Not Imply a Global Source (`compatible_family_exists_does_not_imply_global_source`)**: Under identity transitions, the all-true two-coordinate family $\operatorname{allTrueFamily}$ is locally compatible, yet the constant-false readout system obeys those same identity transitions while admitting no global source state realizing $\operatorname{allTrueFamily}$.
:::

::: {.proof}
1. In `DaoConceptBoundarySpecialization.lean`, instantiating the universal premise $\forall e,\; \operatorname{meaning}(e) \subseteq \operatorname{horizon} \land (\operatorname{horizon} \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$ at $e := \operatorname{daoName}$ and applying `concept_boundary_iff_nonempty_remainder` yields $\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}$.
2. By self-subtraction of sets (`Set.diff_self`), $\operatorname{horizon} \setminus \operatorname{horizon} = \emptyset$ holds identically.
3. In `LocalGlobalAtlasExactness.lean`, injectivity of $\Theta$ is equivalent to $\operatorname{Setoid.ker}(\Theta) = \bot$ and surjectivity is equivalent to $\operatorname{Set.range}(\Theta) = \operatorname{Set.univ}$; explicit Boolean embeddings and constant projections witness the two one-sided failures.
4. In `ThreeLevelQuantifierSeparation.lean`, $(\mathrm{true}, \mathrm{true})$ satisfies $\operatorname{id}(\mathrm{true}) = \mathrm{true}$, whereas the constant-false readouts output $(\mathrm{false}, \mathrm{false}) \ne (\mathrm{true}, \mathrm{true})$ at every state, ruling out any global realizing state. The full proof is checked by the Lean kernel.
:::

---

## 2.1.4 The Blind-Kernel Obstruction and Relative Semantic Diagonal Escape

When an observer attempts to define a target concept $\operatorname{target}$ by selecting definitions from a catalog $\Gamma$, or seeks a single fixed latent concept $L$ capable of factoring all semantic targets across a decoder catalog, when does definition escape become unavoidable?

::: {.theorem #thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal title="Blind-Kernel Obstruction Dichotomy and Relative Semantic Diagonal Escape" lean="D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.no_fixed_latent_is_universally_adequate"}
In the Lean 4 kernel, the following three theorems hold regarding blind-kernel residuals and relative semantic diagonal escape:

1. **Blind-Kernel Obstruction Dichotomy (`blind_kernel_obstruction`)**: On a nonempty state carrier $X$ (`[Nonempty X]`), given a current readout $q$, a candidate definition family $\Gamma$, and a target concept $\operatorname{target}$:
   - (i) **Empty blind residual implies full-extension recovery**: If $\operatorname{blindResidual}(\Gamma, q, \operatorname{target}) = \emptyset$, then $\operatorname{target}$ factors through the full language extension $(q, \Gamma)$, and either finite definition selection suffices or infinite compactification is required;
   - (ii) **Nonempty blind residual blocks every finite list or subfamily**: Conversely, if $\operatorname{blindResidual}(\Gamma, q, \operatorname{target}).\operatorname{Nonempty}$, then no finite list or subset of definitions drawn from $\Gamma$ can ever recover $\operatorname{target}$, and finite selection sufficiency fails.
2. **Relative Semantic Diagonal Escape Under a Surjective Decoder Catalog (`relative_semantic_diagonal_target_inadequate_of_surjective`)**: If the decoder evaluation map $\operatorname{eval} : \mathcal{D} \to (C \to V)$ is surjective and the output twist $\tau : V \to V$ has no fixed point, then the relative semantic diagonal target $T_{\mathrm{diag}}(d) = \tau(\operatorname{eval}(d)(L(d)))$ cannot factor through the latent concept $L : \mathcal{D} \to C$ (no $g : C \to V$ satisfies $T_{\mathrm{diag}} = g \circ L$).
3. **No Fixed Latent Concept Is Universally Adequate (`no_fixed_latent_is_universally_adequate`)**: For any output twist $\tau : V \to V$ without fixed points and **any fixed latent concept** $L$ on the space of decoders, there exists a target concept $T$ that cannot factor through $L$.
:::

::: {.proof}
1. In `BlindKernelObstruction.lean`, when $\operatorname{blindResidual}(\Gamma, q, \operatorname{target}) = \emptyset$, the joint kernel of $(q, \Gamma)$ is contained in the kernel of $\operatorname{target}$, so `Nonempty X` yields a recovery map from the full language extension and classical case-splitting separates finite selection sufficiency from compactification required, proving (i); when $\operatorname{blindResidual}(\Gamma, q, \operatorname{target})$ contains a witness pair $(x_0, y_0)$, $x_0$ and $y_0$ agree on $q$ and on every definition in $\Gamma$ (hence on any finite list or subset of $\Gamma$) while $\operatorname{target}(x_0) \ne \operatorname{target}(y_0)$, blocking every factorization and proving (ii).
2. In `RelativeSemanticDiagonal.lean`, suppose $T_{\mathrm{diag}} = g \circ L$ for some $g : C \to V$. Surjectivity of $\operatorname{eval}$ provides a decoder $d_* \in \mathcal{D}$ with $\operatorname{eval}(d_*) = g$; evaluating at $d_*$ yields $g(L(d_*)) = T_{\mathrm{diag}}(d_*) = \tau(\operatorname{eval}(d_*)(L(d_*))) = \tau(g(L(d_*)))$, giving a fixed point of $\tau$ and contradicting fixed-point freedom.
3. Applying clause (2) to the identity decoder catalog on $C \to V$ produces, for any fixed latent concept $L$, the diagonal target $T_{\mathrm{diag}}$ escaping factorization through $L$. The full proof is checked by the Lean kernel.
:::

The blind-kernel obstruction answers whether recovery is possible, but it does not say how the residual shrinks when one definition is adjoined, nor how blind spots combine when several targets are pursued at once. The next three results supply that finer accounting. Write the **defect relation** of a readout $q$ relative to a target $T$ as $\operatorname{defect}(q, T) := \{(x, y) \in X \times X \mid q(x) = q(y) \land T(x) \ne T(y)\}$; the blind residual $\operatorname{blindResidual}(\Gamma, q, T)$ consists exactly of the pairs in $\operatorname{defect}(q, T)$ on which every definition in $\Gamma$ agrees.

::: {.theorem #thm-oph-ch02-s01-residual-join-and-multi-target-residual title="Defect Join Law, Defect Criterion for Latent Adequacy, and Union Law for Multi-Target Blind Residuals" lean="D5/S3/ConceptDynamics/DefinitionEscape/ResidualJoinLaw.residual_join_law D5/S3/ConceptDynamics/DefinitionEscape/LatentAdequacyCriterion.target_inadequate_iff_defect_nonempty D5/S3/ConceptDynamics/DefinitionEscape/MultiTargetBlindResidual.familyBlindResidual_eq_iUnion"}
1. **Defect join law (`residual_join_law`)**: For any readout $q : X \to C$, single definition $d : X \to D$, and target $T : X \to V$,
   $$\operatorname{defect}\big(\operatorname{conceptJoin}(q, d),\; T\big) = \operatorname{defect}(q, T) \cap \{(x, y) \mid d(x) = d(y)\}.$$
2. **Defect criterion for adequacy (`target_inadequate_iff_defect_nonempty`)**: On a nonempty state space $X$ (`[Nonempty X]`), a target $T$ fails to factor through a latent readout $L$ ($\neg \operatorname{Refines}(T, L)$) if and only if $\operatorname{defect}(L, T)$ is nonempty.
3. **Union law for multi-target blind residuals (`familyBlindResidual_eq_iUnion`)**: For a definition family $\Gamma$, a current readout $q$, and a family of targets $\{T_i\}_{i \in I}$, the blind residual of the joint target $(T_i)_{i \in I}$ is the union of the component blind residuals:
   $$\operatorname{blindResidual}\big(\Gamma, q, (T_i)_{i \in I}\big) = \bigcup_{i \in I} \operatorname{blindResidual}(\Gamma, q, T_i).$$
:::

::: {.proof}
Clause 1 unfolds pairwise: $(x, y)$ lies on the left exactly when $(q(x), d(x)) = (q(y), d(y))$ and $T(x) \ne T(y)$, that is, when $(x, y) \in \operatorname{defect}(q, T)$ and $d(x) = d(y)$. In clause 2, a defect pair $(x, y)$ would force any factor $g$ to satisfy both $g(L(x)) = T(x)$ and $g(L(y)) = T(y)$ although $L(x) = L(y)$ and $T(x) \ne T(y)$, a contradiction; conversely, an empty defect makes $T$ constant on every fiber of $L$, and `Nonempty X` supplies representatives from which a factor is built. In clause 3, the joint target separates a pair exactly when some component target does. The full proof is checked by the Lean kernel.
:::

Clause 1 turns "adjoining a definition" into a single intersection: the residual can only be trimmed by the new definition's equality kernel, never enlarged. Clause 3 shows that blind spots accumulate rather than cancel when several targets are pursued together: as soon as one component target escapes, so does the joint target.

---

## 2.1.5 Finite Audit of Blind-Kernel Obstruction and Relative Semantic Diagonal Escape

We now illustrate Theorem [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal] through an explicit four-state blind-kernel calculation and a two-value latent concept diagonal table.

::: {.example #ex-oph-ch02-s01-naming-layer-budget-and-blind-kernel-escape title="Four-State Blind-Kernel Obstruction Audit and Relative Semantic Diagonal Escape over a Binary Latent Concept C = {0,1}"}
**Part I: Auditing the Blind-Kernel Residual of a Definition Catalog $\Gamma = \{d_1, d_2\}$ (Theorem [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal], clause (1)).**
Let the state space be $X = \{s_1, s_2, s_3, s_4\}$ with current coarse readout $q(s_1) = q(s_2) = q(s_3) = 0$ and $q(s_4) = 1$. Suppose the observer has a definition catalog $\Gamma = \{d_1, d_2\}$ of two Boolean definitions:
$$d_1(s_1) = 0,\quad d_1(s_2) = d_1(s_3) = d_1(s_4) = 1; \qquad d_2(s_1) = 1,\quad d_2(s_2) = d_2(s_3) = d_2(s_4) = 0.$$
Under the full profile $(q, d_1, d_2)$, states $s_2$ and $s_3$ yield the exact same triple:
$$(q(s_2), d_1(s_2), d_2(s_2)) = (0, 1, 0) = (q(s_3), d_1(s_3), d_2(s_3)).$$
Compare a visible target $T_{\mathrm{vis}}$ against an escaping target $T_{\mathrm{esc}}$:

- **Visible target $T_{\mathrm{vis}}$**: let $T_{\mathrm{vis}}(s_1) = 0$, $T_{\mathrm{vis}}(s_2) = T_{\mathrm{vis}}(s_3) = 1$, and $T_{\mathrm{vis}}(s_4) = 2$. Because $T_{\mathrm{vis}}(s_2) = 1 = T_{\mathrm{vis}}(s_3)$, the blind residual $\operatorname{blindResidual}(\Gamma, q, T_{\mathrm{vis}}) = \emptyset$; by `blind_kernel_obstruction`, clause (i), the full language extension recovers $T_{\mathrm{vis}}$. In fact one definition already suffices: $\operatorname{defect}(q, T_{\mathrm{vis}}) = \{(s_1, s_2), (s_2, s_1), (s_1, s_3), (s_3, s_1)\}$, and $d_1$ takes different values on all four pairs, so clause 1 of [@thm-oph-ch02-s01-residual-join-and-multi-target-residual] gives $\operatorname{defect}(\operatorname{conceptJoin}(q, d_1), T_{\mathrm{vis}}) = \emptyset$, and clause 2 then factors $T_{\mathrm{vis}}$ through $(q(x), d_1(x)) \mapsto T_{\mathrm{vis}}(x)$.
- **Escaping target $T_{\mathrm{esc}}$**: let $T_{\mathrm{esc}}(s_1) = 0$, $T_{\mathrm{esc}}(s_2) = 1$, **$T_{\mathrm{esc}}(s_3) = 2$**, and $T_{\mathrm{esc}}(s_4) = 3$. Now $(s_2, s_3)$ and $(s_3, s_2)$ inhabit the blind residual:
  $$\operatorname{blindResidual}(\Gamma, q, T_{\mathrm{esc}}) = \{(s_2, s_3),\; (s_3, s_2)\} \ne \emptyset.$$
  By `blind_kernel_obstruction`, clause (ii), no subset of $\Gamma$ ($\{d_1\}$, $\{d_2\}$, or $\{d_1, d_2\}$) can ever separate $s_2$ from $s_3$; $T_{\mathrm{esc}}$ escapes the definition catalog $\Gamma$ completely!

**Part II: Relative Semantic Diagonal Escape over a Binary Latent Concept $C = \{0, 1\}$ (Theorem [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal], clauses (2)–(3)).**
Let the latent concept space be $C = \{0, 1\}$ and the output value space be $V = \{0, 1\}$ with the fixed-point-free bit-flip twist $\tau(v) = 1 - v$. There are $2^2 = 4$ possible decoders from $C$ to $V$, forming the catalog $\mathcal{D} = \{g_{00}, g_{01}, g_{10}, g_{11}\}$ where $g_{ab}(0) = a$ and $g_{ab}(1) = b$. Fix any latent concept $L : \mathcal{D} \to \{0, 1\}$, for instance:
$$L(g_{00}) = 0, \qquad L(g_{01}) = 0, \qquad L(g_{10}) = 1, \qquad L(g_{11}) = 1.$$
Constructing the diagonal target $T_{\mathrm{diag}}(d) = 1 - d(L(d))$ according to `relative_semantic_diagonal_target_inadequate_of_surjective` yields:

| Decoder $d \in \mathcal{D}$ | Lookup Table $(d(0), d(1))$ | Latent Coordinate $L(d) \in C$ | Self-Evaluation $d(L(d))$ | Diagonal Escape Target $T_{\mathrm{diag}}(d) = 1 - d(L(d))$ | Why $T_{\mathrm{diag}} \ne d \circ L$? |
| :--- | :---: | :---: | :---: | :---: | :--- |
| $g_{00}$ | $(0, 0)$ | $0$ | $g_{00}(0) = 0$ | $1 - 0 = 1$ | At $d = g_{00}$, $T_{\mathrm{diag}}(g_{00}) = 1 \ne 0 = g_{00}(L(g_{00}))$ |
| $g_{01}$ | $(0, 1)$ | $0$ | $g_{01}(0) = 0$ | $1 - 0 = 1$ | At $d = g_{01}$, $T_{\mathrm{diag}}(g_{01}) = 1 \ne 0 = g_{01}(L(g_{01}))$ |
| $g_{10}$ | $(1, 0)$ | $1$ | $g_{10}(1) = 0$ | $1 - 0 = 1$ | At $d = g_{10}$, $T_{\mathrm{diag}}(g_{10}) = 1 \ne 0 = g_{10}(L(g_{10}))$ |
| $g_{11}$ | $(1, 1)$ | $1$ | $g_{11}(1) = 1$ | $1 - 1 = 0$ | At $d = g_{11}$, $T_{\mathrm{diag}}(g_{11}) = 0 \ne 1 = g_{11}(L(g_{11}))$ |

As the final column shows, $T_{\mathrm{diag}}$ disagrees with every candidate decoder $g_{ab} \circ L$ at the diagonal witness $d = g_{ab}$ (and indeed $L(g_{10}) = L(g_{11}) = 1$ while $T_{\mathrm{diag}}(g_{10}) = 1 \ne 0 = T_{\mathrm{diag}}(g_{11})$, splitting the fiber of $L$)! This finite table directly confirms `no_fixed_latent_is_universally_adequate`.
:::

---

## 2.1.6 Comparative Philosophical Remark: Wang Bi's *Laozi Zhilüe* ("Every Name Necessarily Divides") and Apophatic Limits

::: {.remark #rem-oph-ch02-s01-laozi-wang-bi-and-apophatic-philosophy title="Laozi Chapter 32 on 'Knowing Where to Stop', Wang Bi's Outline of the Laozi, and Definition Escape"}
The three theorem blocks of this section translate the classical Daoist analysis of the Named (*youming*) and the Nameless (*wuming*) into auditable formal theorems:

1. **Wang Bi's Maxim "Where There Is Division, There Is Failure to Encompass All" (*You Fen Ze You Bu Jian*)**: In his *Outline of the Laozi* (*Laozi Zhilüe*), Wang Bi observed that even the supreme title "Dao" (`daoName`), once deployed as a determinate name in language, designates things from a specific aspect and cannot be conflated with the unconditioned nameless whole. Theorem [@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness], clauses (1)–(2), captures Wang Bi's argument with full precision: if a concept is stretched to swallow the entire horizon ($C = H$), `whole_horizon_leaves_no_remainder` shows that its relative remainder vanishes, erasing all contrastive determinacy; conversely, in any expressive system where names achieve determinacy by leaving a nonempty contrast (`dao_name_is_a_proper_part_under_the_same_premises`), the meaning of `daoName` itself is necessarily a proper part ($\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}$). This is the exact logical core of "The Dao that can be spoken is not the constant Dao; the name that can be named is not the constant name."
2. ***Laozi* Chapter 32 ("Once Names Have Arisen, One Must Know Where to Stop") and Blind-Kernel Diagnostics**: Chapter 32 of the *Laozi* acknowledges the practical necessity of naming as institutions arise (*shi zhi you ming*), yet immediately adds: "Once names have arisen, one must know where to stop; knowing where to stop avoids danger" (*ming yi ji you, fu yi jiang zhi zhi, zhi zhi ke yi bu dai*). In light of Theorem [@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation] (`dark_side_conservation`) and Theorem [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal] (`blind_kernel_obstruction` and `no_fixed_latent_is_universally_adequate`), "knowing where to stop" is not an anti-intellectual renunciation of inquiry, but the rigorous epistemic recognition that **every finitely generated naming system and every fixed latent concept $L$ carries an unnamable remainder, a blind-kernel residual, and a relative semantic diagonal escape target $T_{\mathrm{diag}}$**. Recognizing the exact boundary of a definition catalog's blind kernel—rather than forcing escaping phenomena into an inadequate fixed latent scheme—is the methodological wisdom of "knowing where to stop."
3. **Separation Between Locally Compatible Names and Global Realization (`local_global_atlas_exactness` and `compatible_family_exists_does_not_imply_global_source`)**: Wang Bi also criticized disputants who assumed that because a system of local designations was internally coherent, it automatically captured underlying reality (*shi*). Theorem [@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness], clauses (3)–(4), establishes the refinement-geometric basis of Wang Bi's critique: even when a family of local coordinate readings is fully compatible across all transition constraints (`CompatibleFamilyExists`), unless the state-thread atlas map $\Theta$ satisfies both zero kernel ($\operatorname{Setoid.ker}(\Theta) = \bot$) and universal range ($\operatorname{Set.range}(\Theta) = \top$), a locally coherent web of names can still lack any realizing global source state (`Not (GlobalSource ...)`).
:::
