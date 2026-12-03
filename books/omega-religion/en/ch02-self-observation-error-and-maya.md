# Chapter 2 Madhyamaka Two Truths and Dependent Designation: Concept-Relative Identity, Operational Indistinguishability, and Two-Tier Readouts

In [Chapter 1](ch01-single-field-and-indra-net.md), we saw that conditional arising operates over upward-closed dependency topologies and minimal-support hitting sets, while each local perspective classifies an underlying state space $X$ into dependent fibers $\Sigma_{c:C}\operatorname{ConceptFiber}(q, c)$ via a concept readout $q : X \to C$. This architecture immediately raises one of the most consequential epistemological and ontological questions in Indian and Mahāyāna Buddhist philosophy: **When conventional language, sensory perception, or conceptual thought groups distinct underlying states within a single readout fiber $q^{-1}(c)$ under the same name, what is the ontological status of that conventional identity? And if everyday categories are coarse-grained dependent designations (*prajñapti*), how does conventional truth (*saṃvṛti-satya*) relate to ultimate truth (*paramārtha-satya*) across a multi-tiered system of readouts?**

In the second and third centuries CE, Nāgārjuna, founder of the Madhyamaka school, addressed this problem in Chapter 24 of his *Mūlamadhyamakakārikā* (*MMK* 24.8–10, 24.18) through the doctrine of the **Two Truths** and the famous stanza equating dependent origination, emptiness, and dependent designation: the Buddhas teach the Dharma by relying on worldly conventional truth (*loka-saṃvṛti-satya*) and ultimate truth (*paramārtha-satya*); without relying on conventional designations (*vyavahāra*), the ultimate cannot be taught; and "whatever is dependently originated, we declare to be emptiness (*śūnyatā*); that, being a dependent designation (*upādāya prajñapti*), is itself the Middle Way." Several centuries later, Ādi Śaṅkara, the eighth-century systematizer of Advaita Vedānta, opened his commentary on the *Brahma Sūtras* (*Brahmasūtrabhāṣya*) with a celebrated analysis of **phenomenal appearance (*māyā*)** and **cognitive superimposition (*adhyāsa*)**—illustrated by the traveler in dim light who mistakes a coiled rope on the ground for a venomous snake (*rajju-sarpa-nyāya*), or nacre on the beach for silver.

In this chapter, we dispense with physicalist reductions that equate *māyā* or the Two Truths with Hamiltonian eigenstate variance or spherical excess angles. Working directly within formal concept dynamics and operational ontology, we construct an explicit comparative model (`MODEL`) of Madhyamaka dependent designation and Vedāntic superimposition, anchored by five Lean 4 kernel-verified theorems (`LEAN ✓`) governing concept-relative identity, action-set expansion, noninjective layer projections, and least common readout refinement.

## 2.1 Dependent Designation and Concept-Relative Identity: Why Conventional Sameness Is Strictly Coarser Than Equality

In Nāgārjuna's analysis, conventional discourse functions successfully because speakers adopt a shared classification map $q : X \to C$ suited to a practical context (for instance, grouping clay vessels of differing microscopic compositions under the conventional designation "jar" whenever they hold water). In our formal comparative model (**`MODEL`**), two states $x, y \in X$ stand in **concept-relative identity** with respect to a readout $q$ precisely when $q$ assigns them the same value:

$$
\operatorname{ConceptIdentity}(q, x, y) \iff q(x) = q(y).
$$

The frozen theorem `concept_identity_equivalence` (**`LEAN ✓`**) confirms that for any readout $q : X \to C$, the binary relation $\operatorname{ConceptIdentity}(q)$ is an equivalence relation on $X$ (the kernel equivalence `Setoid.ker q`). This equivalence structure explains the internal coherence of conventional truth (*saṃvṛti-satya*): so long as a practical or ethical rule depends only on the coarse readout value $q(x) \in C$, any two states lying in the same fiber $q^{-1}(c)$ are legitimately interchangeable with respect to that rule.

The fundamental cognitive error diagnosed by both Madhyamaka and Advaita Vedānta arises when an observer mistakes **concept-relative identity $q(x) = q(y)$** for **unconditioned ontological equality $x = y$**. The frozen theorem `concept_identity_strictly_coarser_than_equality` (**`LEAN ✓`**) establishes the strict gap between equality and concept-relative identity through two paired propositions:

1. **Unidirectional Implication**: For any types $X, C$, any readout $q : X \to C$, and any states $x, y \in X$, underlying equality always implies concept-relative identity ($x = y \implies \operatorname{ConceptIdentity}(q, x, y)$);
2. **Strict Coarsening Witness**: On $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$, the constant readout $q_{\mathrm{const}} : \mathrm{Bool} \to \mathrm{Unit}$, $b \mapsto ()$, satisfies $\operatorname{ConceptIdentity}(q_{\mathrm{const}}, \mathrm{false}, \mathrm{true})$ even though $\mathrm{false} \neq \mathrm{true}$.

Within our comparative model (**`MODEL`**), this strict inclusion ($\operatorname{Id}_X \subsetneq \operatorname{ker}(q)$) captures the precise structure of reification and superimposition. In Madhyamaka terms, treating a quotient equivalence class of a dependent designation $q$ as an intrinsically self-identical substance (*svabhāva*) is the error of reification (*samāropa*). In Śaṅkara's Advaita terms, attributing the properties of one member of a coarse fiber (such as a dangerous snake) to another distinct member sharing the same immediate visual readout in dim light (a coiled rope) is the exact structure of cognitive superimposition (*adhyāsa*).

::: {.viz src="two-truths-fibers" preset="dusk" height="500"}
The rope-and-snake model under a glance at dusk ($\Sigma = \{a_0\}$). The outline readout $q_J$ folds the four candidate states into two fibers: rope, snake and stream all read as coiled and fall into one dashed magenta fiber, while the stick has its own. Three of the six pairs cannot be told apart; $q_J$ is not injective and has no left inverse, and the true danger (only the snake is lethal) is not constant on the coiled fiber, so this readout cannot answer whether there is danger.
:::

## 2.2 Action-Set Expansion and the Contraction Law of Operational Indistinguishability

If a single passive readout $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$ collapses distinct states into a common fiber, how does contemplative or empirical inquiry overcome illusion? Neither Buddhist analytical meditation (*vipaśyanā*) nor Vedāntic discrimination (*viveka*) requires a magical leap outside all observational interfaces; instead, inquiry proceeds by **expanding the repertoire of admissible investigative actions** and testing how candidate states respond.

Let $\mathrm{State}$ be a state carrier, let $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$ be a baseline readout, and let $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ describe how investigative actions transform states prior to observation. Relative to any allowed action subset $\Sigma \subseteq \mathrm{Action}$, two states $x, y \in \mathrm{State}$ belong to the **action-indistinguishability relation** when every action in $\Sigma$ yields identical observed outputs on $x$ and $y$:

$$
(x, y) \in \operatorname{actionIndistinguishability}(\Sigma, \mathrm{act}, \mathrm{observe}) \iff \forall a \in \Sigma,\ \mathrm{observe}(\mathrm{act}(a, x)) = \mathrm{observe}(\mathrm{act}(a, y)).
$$

When an inquirer enlarges the permitted action repertoire from an initial set $\Sigma_{\mathrm{orig}}$ (such as glancing from a distance at dusk) to an expanded set $\Sigma_{\mathrm{exp}}$ (such as bringing a lamp or prodding the object with a staff, $\Sigma_{\mathrm{orig}} \subseteq \Sigma_{\mathrm{exp}}$), the frozen theorem `action_expansion_indistinguishability_law` (**`LEAN ✓`**) proves three operational-ontology laws:

1. **Monotone Contraction of Indistinguishability**: Enlarging the action set ($\Sigma_{\mathrm{orig}} \subseteq \Sigma_{\mathrm{exp}}$) shrinks the indistinguishability relation:
   $$
   \operatorname{actionIndistinguishability}(\Sigma_{\mathrm{exp}}, \mathrm{act}, \mathrm{observe}) \subseteq \operatorname{actionIndistinguishability}(\Sigma_{\mathrm{orig}}, \mathrm{act}, \mathrm{observe});
   $$
2. **Elimination of Pairs by a Separating New Action**: Whenever a newly available action $a \in \Sigma_{\mathrm{exp}} \setminus \Sigma_{\mathrm{orig}}$ produces distinct readouts $\mathrm{observe}(\mathrm{act}(a, x)) \neq \mathrm{observe}(\mathrm{act}(a, y))$ on a pair $(x, y)$ that was indistinguishable under $\Sigma_{\mathrm{orig}}$, that pair is strictly excluded from the expanded indistinguishability relation;
3. **Explicit Finite Countermodel Against Reverse Inclusion**: On $\mathrm{Action} = \mathrm{Unit}$ and $\mathrm{State} = \mathrm{Output} = \mathrm{Bool}$ with $\mathrm{act}((), b) = b$ and $\mathrm{observe} = \mathrm{id}$, expanding from $\Sigma_{\mathrm{orig}} = \emptyset$ to $\Sigma_{\mathrm{exp}} = \{()\}$ strictly separates the pair $(\mathrm{false}, \mathrm{true})$, which was indistinguishable under the empty action set.

This theorem demystifies epistemic awakening in comparative philosophy of religion: perceptual or conceptual illusion is not a supernatural fabrication, but the natural consequence of operating under an impoverished action set $\Sigma_{\mathrm{orig}}$ whose indistinguishability fibers are overly coarse; dispelling illusion consists in adjoining a separating investigative action $a \in \Sigma_{\mathrm{exp}} \setminus \Sigma_{\mathrm{orig}}$ that splits the conflated fiber.

::: {.viz src="two-truths-fibers" preset="lamp" height="500"}
Bringing the lamp. The rail runs through $\Sigma = \emptyset, \{a_0\}, \{a_1\}, \{a_0, a_1\}$, and the pairs that cannot be told apart drop from $6$ to $3$, $1$ and $0$; the page checks all $9$ inclusions $\Sigma \subseteq \Sigma'$, and in each the pairs unseparated under $\Sigma'$ lie among those under $\Sigma$. The texture readout $q_K$ alone still merges rope and stick; together the two readouts give four single fibers: $\ker(q_J, q_K) = \ker q_J \cap \ker q_K = \operatorname{Id}_X$.
:::

## 2.3 Two-Tier Readout Architecture: Noninjective Layer Non-Recovery and Least Common Refinement

A central tension in the doctrine of the Two Truths concerns how lower and higher levels of description interact. On the one hand, a coarse conventional readout cannot by itself uniquely reconstruct a higher-level reality ("the ultimate cannot be mechanically inverted from a noninjective conventional shadow alone"). On the other hand, combining distinct conventional or analytical perspectives yields a canonical synthesis that captures their joint discriminative power ("relying on multiple conventional designations to point toward deeper distinctions").

These two sides are formalized respectively by `noninjective_layer_cannot_recover` and `least_common_readout_refinement` (**`LEAN ✓`**):

| Two-Tier Readout Dimension | Formal Theorem Anchor | Mathematical Hypotheses and Verified Conclusion | Madhyamaka and Advaita Comparative Reading (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Bottom-Up Recovery Obstruction** | `noninjective_layer_cannot_recover` | If a layer projection $p : S_j \to S_i$ is noninjective, $p$ has no left inverse ($\neg\exists r : S_i \to S_j,\ r \circ p = \mathrm{id}$); moreover, if $\mathrm{Norm}$ has two distinct values $n_1 \neq n_2$, there exist at least two distinct fiber-constant quotient assignments $q_1 \neq q_2$ | A coarse conventional layer $S_i$ loses intra-fiber distinctions; no algorithm can invert $p$ uniquely, and multiple distinct high-level normative or ontological readings remain compatible with the same coarse appearance |
| **Multi-Perspective Common Refinement** | `least_common_readout_refinement` | The joint readout $\operatorname{conceptJoin}(q_J, q_K)$ refines both $q_J$ and $q_K$, is the least upper bound among all common refinements, and realizes the kernel intersection $\operatorname{ker}(q_J) \sqcap \operatorname{ker}(q_K)$ | Combining complementary conventional readouts $q_J, q_K$ intersects their indistinguishability kernels, achieving the sharpest joint classification without positing occult entities |

Specifically, in a multilayer state system (`CompatibleFamily`), whenever the downward projection $p : S_j \to S_i$ from a fine layer $S_j$ to a coarse conventional layer $S_i$ is **noninjective** ($\neg\operatorname{Injective}(p)$), no left-inverse recovery map $r : S_i \to S_j$ satisfying $r(p(x)) = x$ can exist. Furthermore, if we consider high-level normative or doctrinal assignments $q : S_j \to \mathrm{Norm}$ that respect the coarse projection by remaining constant on each $p$-fiber (`FiberConstant p q`, i.e., $\forall a, b,\ p(a) = p(b) \implies q(a) = q(b)$), then whenever $\mathrm{Norm}$ contains at least two distinct values $n_1 \neq n_2$, there exist at least two distinct legal quotient assignments $q_1 \neq q_2$. This explains formally why two philosophical traditions—such as Madhyamaka and Advaita Vedānta—can agree completely on the empirical description of coarse conventional appearances while sustaining distinct higher-level metaphysical interpretations on top of those appearances.

Conversely, when two readouts $q_J : X \to C$ and $q_K : X \to D$ (such as distant visual contour and close-range tactile texture) operate on the same domain $X$, their canonical joint readout $\operatorname{conceptJoin}(q_J, q_K)(x) = (q_J(x), q_K(x))$ satisfies the universal property of the **least common readout refinement**: it refines both $q_J$ and $q_K$, every common refinement $q_E : X \to E$ factors through it, and its equivalence kernel equals the exact meet (intersection) of the individual kernels:

$$
\operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{Setoid.ker}(q_J) \sqcap \operatorname{Setoid.ker}(q_K).
$$

## 2.4 Formal Definitions, Core Theorems, the Rope-and-Snake Calculation, and Philological Remarks

We now present the formal definition, the two Lean-verified theorem packages, the worked rope-and-snake calculation, and the philological remark for Chapter 2.

::: {#def-relig-ch02-conventional-readout-and-dependent-designation .definition title="Conventional Readouts, Dependent-Designation Identity, Action Indistinguishability, and Two-Tier Projections"}
In our formal comparative model (`MODEL`), a **Madhyamaka Two-Truths and Dependent-Designation System** consists of four structures:

1. **Conventional Readout and Concept-Relative Identity**: For a state space $X$ and concept codomain $C$, a conventional designation is a readout map $q : X \to C$, inducing the concept-relative identity relation $\operatorname{ConceptIdentity}(q, x, y) := (q(x) = q(y))$;
2. **Investigative Action Set and Operational Indistinguishability**: Given an allowed action subset $\Sigma \subseteq \mathrm{Action}$, a state transition $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$, and an observation map $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$, the operational indistinguishability relation is $\operatorname{actionIndistinguishability}(\Sigma, \mathrm{act}, \mathrm{observe}) = \{(x,y) \mid \forall a \in \Sigma,\ \mathrm{observe}(\mathrm{act}(a,x)) = \mathrm{observe}(\mathrm{act}(a,y))\}$;
3. **Multilayer Projection and Fiber-Constant Quotient Assignments**: For a downward projection $p : S_j \to S_i$ between state layers, a high-level assignment $q : S_j \to \mathrm{Norm}$ is fiber-constant (`FiberConstant p q`) if $\forall a, b \in S_j,\ p(a) = p(b) \implies q(a) = q(b)$;
4. **Canonical Two-Readout Join**: For two readouts $q_J : X \to C$ and $q_K : X \to D$ on the same domain $X$, their canonical joint readout is $\operatorname{conceptJoin}(q_J, q_K) : X \to C \times D$.
:::

::: {#thm-relig-ch02-concept-relative-identity-and-action-expansion .theorem lean="D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law" title="Concept-Relative Identity Equivalence, Strict Coarsening Over Equality, and the Action-Expansion Indistinguishability Law"}
Under [Definition 2.1](#def-relig-ch02-conventional-readout-and-dependent-designation), concept-relative identity and operational indistinguishability obey the following three verified theorems:

1. **Equivalence Relation Property of Concept-Relative Identity (`concept_identity_equivalence`)**: For any types $X, C$ and any readout $q : X \to C$, the binary relation $\operatorname{ConceptIdentity}(q)$ is an equivalence relation on $X$ (`Equivalence (ConceptIdentity q)`).
2. **Concept-Relative Identity Is Strictly Coarser Than Equality (`concept_identity_strictly_coarser_than_equality`)**: Equality always implies concept-relative identity, while a constant Boolean readout witnesses a concrete pair of distinct states that are concept-identical:
   $$
   \Big(\forall \{X\ C\}\ (q : X \to C)\ \{x\ y : X\},\ x = y \to \operatorname{ConceptIdentity}(q, x, y)\Big) \ \wedge\ \Big(\exists (q : \mathrm{Bool} \to \mathrm{Unit})\ (x\ y : \mathrm{Bool}),\ \operatorname{ConceptIdentity}(q, x, y) \land x \neq y\Big).
   $$
3. **Action-Expansion Indistinguishability Contraction Law (`action_expansion_indistinguishability_law`)**: For any action subsets $\mathrm{original} \subseteq \mathrm{expanded} \subseteq \mathrm{Action}$, action map $\mathrm{act}$, and observation map $\mathrm{observe}$, the expanded indistinguishability relation is contained in the original indistinguishability relation; any newly adjoined action $a \in \mathrm{expanded} \setminus \mathrm{original}$ that separates the observed outputs of an originally indistinguishable pair removes that pair from the expanded relation; and an explicit finite Boolean model refutes the reverse inclusion.
:::

::: proof
The three clauses are established directly by the three frozen declarations.
First, in `concept_identity_equivalence`, $\operatorname{ConceptIdentity}(q, x, y)$ is definitionally $q(x) = q(y)$, so `(Setoid.ker q).iseqv` directly supplies reflexivity, symmetry, and transitivity with zero axioms.
Second, in `concept_identity_strictly_coarser_than_equality`, if $x = y$, substitution (`subst y`) and `rfl` yield $q(x) = q(y)$; for the second conjunct, taking $q = (\mathrm{fun}\ \_ : \mathrm{Bool} \Rightarrow ())$, $x = \mathrm{false}$, and $y = \mathrm{true}$ yields $q(\mathrm{false}) = () = q(\mathrm{true})$ by `rfl` while $\mathrm{false} \neq \mathrm{true}$ holds by `Bool.false_ne_true`, again with zero axioms.
Third, in `action_expansion_indistinguishability_law`, forward inclusion follows from `action_expansion_shrinks_indistinguishability`; if a new action $a \in \mathrm{expanded} \setminus \mathrm{original}$ separates a pair `pair.1` that nevertheless remained in the expanded intersection, `Set.mem_iInter₂.mp` would evaluate at $a \in \mathrm{expanded}$ to give equal observations, contradicting separation; finally, the witness $\mathrm{counterOriginal} = \emptyset \subsetneq \{()\} = \mathrm{counterExpanded}$ on $\mathrm{Bool}$ with $\mathrm{counterAct} = (\mathrm{fun}\ \_ \Rightarrow \mathrm{id})$ and $\mathrm{counterObserve} = \mathrm{id}$ separates $(\mathrm{false}, \mathrm{true})$. The full proof is checked by the Lean kernel.
:::

::: {#thm-relig-ch02-multilayer-projection-and-common-refinement .theorem lean="D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement" title="Noninjective Layer Non-Recovery and Least Common Readout Refinement"}
Concerning multilayer downward projections and multi-readout synthesis, the following two verified theorems hold:

1. **Noninjective Layer Projections Admit No Left Inverse and Allow Nonunique Quotient Assignments (`noninjective_layer_cannot_recover`)**: Let $p : S_j \to S_i$ be a noninjective layer projection ($\neg\operatorname{Function.Injective}(p)$), and let $\mathrm{Norm}$ be a codomain containing two distinct elements $n_1 \neq n_2$. Then $p$ admits no left inverse $r : S_i \to S_j$, and there exist at least two distinct legal quotient assignments $q_1, q_2 : S_j \to \mathrm{Norm}$ that are both constant on every $p$-fiber:
   $$
   \Big(\neg\exists r : S_i \to S_j,\ \operatorname{Function.LeftInverse}(r, p)\Big) \ \wedge\ \Big(\exists q_1\ q_2 : S_j \to \mathrm{Norm},\ \operatorname{FiberConstant}(p, q_1) \land \operatorname{FiberConstant}(p, q_2) \land q_1 \neq q_2\Big).
   $$
2. **Universal Property and Kernel Intersection of the Least Common Readout Refinement (`least_common_readout_refinement`)**: For any two readouts $q_J : X \to C$ and $q_K : X \to D$ on a state space $X$, their canonical joint readout $\operatorname{conceptJoin}(q_J, q_K)$ refines both $q_J$ and $q_K$, is refined by every common refinement $q_E : X \to E$, and has equivalence kernel equal to the meet of the component kernels:
   $$
   \operatorname{Refines}(q_J, \operatorname{conceptJoin}(q_J, q_K)) \ \wedge\ \operatorname{Refines}(q_K, \operatorname{conceptJoin}(q_J, q_K)) \ \wedge\ \Big(\forall \{E\}\ (q_E : X \to E),\ \operatorname{Refines}(q_J, q_E) \to \operatorname{Refines}(q_K, q_E) \to \operatorname{Refines}(\operatorname{conceptJoin}(q_J, q_K), q_E)\Big)
   $$
   $$
   \wedge\ \operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{Setoid.ker}(q_J) \sqcap \operatorname{Setoid.ker}(q_K).
   $$
:::

::: proof
In `noninjective_layer_cannot_recover`, `Function.not_injective_iff.mp hp` extracts a colliding pair $a, b \in S_j$ with $p(a) = p(b)$ and $a \neq b$; any left inverse $r$ would force $p$ to be injective by `hr.injective`, contradicting `hp`; meanwhile, the two constant maps $q_1 = (\mathrm{fun}\ \_ \Rightarrow n_1)$ and $q_2 = (\mathrm{fun}\ \_ \Rightarrow n_2)$ are trivially fiber-constant on $p$ and satisfy $q_1(a) = n_1 \neq n_2 = q_2(a)$, so $q_1 \neq q_2$.
In `least_common_readout_refinement`, the two component refinements and the universal factorization property for any common refinement $q_E$ are supplied directly by `concept_join_universal q_J q_K`, while the kernel-meet equation is supplied by `(concept_kernel_order_duality X).2.2.1 q_J q_K` with zero axioms. The full proof is checked by the Lean kernel.
:::

::: {#ex-relig-ch02-rope-snake-and-two-tier-readout .example title="Hand Calculation: The Rope-and-Snake Analogy as Fiber Collision, Action Expansion, and Kernel Intersection"}
We construct an explicit four-state finite calculation modeling the classical Indian rope-and-snake analogy (*rajju-sarpa-nyāya*) to verify [Theorem 2.1](#thm-relig-ch02-concept-relative-identity-and-action-expansion) and [Theorem 2.2](#thm-relig-ch02-multilayer-projection-and-common-refinement):

Let a courtyard path at dusk have four candidate underlying states $X = \{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stick}}, x_{\mathrm{stream}}\}$, representing a coiled hemp rope, a coiled viper, a straight dry stick, and a winding trickle of water. Consider two elementary readouts associated with two investigative actions:

- **Dim-Light Contour Readout $q_J : X \to \{\mathrm{coiled}, \mathrm{straight}\}$** (observed under the distant glance action $a_0$):
  $$
  q_J(x_{\mathrm{rope}}) = \mathrm{coiled}, \quad q_J(x_{\mathrm{snake}}) = \mathrm{coiled}, \quad q_J(x_{\mathrm{stick}}) = \mathrm{straight}, \quad q_J(x_{\mathrm{stream}}) = \mathrm{coiled}.
  $$
- **Lamp-Lit Surface Readout $q_K : X \to \{\mathrm{plant\_fiber}, \mathrm{moving\_scales}, \mathrm{liquid\_sheen}\}$** (observed under the closer lamp-inspection action $a_1$):
  $$
  q_K(x_{\mathrm{rope}}) = \mathrm{plant\_fiber}, \quad q_K(x_{\mathrm{snake}}) = \mathrm{moving\_scales}, \quad q_K(x_{\mathrm{stick}}) = \mathrm{plant\_fiber}, \quad q_K(x_{\mathrm{stream}}) = \mathrm{liquid\_sheen}.
  $$

We trace the fibers and kernels step by step:

1. **Fiber Collision and Superimposition (*Adhyāsa*) Under the Dim-Light Readout**:
   When the observer is restricted to the initial action set $\Sigma_{\mathrm{orig}} = \{a_0\}$, the operational indistinguishability kernel is $\operatorname{ker}(q_J)$, whose $\mathrm{coiled}$ fiber contains three distinct objects:
   $$
   \operatorname{ConceptFiber}(q_J, \mathrm{coiled}) = \{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stream}}\}.
   $$
   Thus $\operatorname{ConceptIdentity}(q_J, x_{\mathrm{rope}}, x_{\mathrm{snake}})$ holds even though $x_{\mathrm{rope}} \neq x_{\mathrm{snake}}$ (illustrating `concept_identity_strictly_coarser_than_equality`). Because $q_J$ is noninjective, `noninjective_layer_cannot_recover` proves that no left-inverse function $r$ can recover the true state from the coarse contour alone, and two opposing fiber-constant threat evaluations $q_1, q_2 : X \to \{\mathrm{safe}, \mathrm{lethal}\}$ coexist consistently on the coarse fiber.
2. **Splitting the Fiber via Action Expansion and Least Common Refinement**:
   When the observer adjoins the lamp-inspection action $a_1$ to form $\Sigma_{\mathrm{exp}} = \{a_0, a_1\}$ (corresponding to the joint readout $\operatorname{conceptJoin}(q_J, q_K)$), the new action $a_1$ yields $q_K(x_{\mathrm{rope}}) = \mathrm{plant\_fiber} \neq \mathrm{moving\_scales} = q_K(x_{\mathrm{snake}})$. By `action_expansion_indistinguishability_law` and `least_common_readout_refinement`, the joint equivalence kernel contracts to the intersection of the two coarse kernels:
   $$
   \operatorname{ker}(q_J) = \big\{\{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stream}}\},\ \{x_{\mathrm{stick}}\}\big\}, \qquad \operatorname{ker}(q_K) = \big\{\{x_{\mathrm{rope}}, x_{\mathrm{stick}}\},\ \{x_{\mathrm{snake}}\},\ \{x_{\mathrm{stream}}\}\big\},
   $$
   $$
   \operatorname{ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{ker}(q_J) \sqcap \operatorname{ker}(q_K) = \big\{\{x_{\mathrm{rope}}\},\ \{x_{\mathrm{snake}}\},\ \{x_{\mathrm{stick}}\},\ \{x_{\mathrm{stream}}\}\big\} = \operatorname{Id}_X!
   $$
   Notice that neither $q_J$ alone (which conflates rope, snake, and water trickle) nor $q_K$ alone (which conflates hemp rope and dry stick, as both are plant fiber) is injective on $X$; yet their least common refinement $\operatorname{conceptJoin}(q_J, q_K)$ splits every multi-element fiber into singletons and resolves the rope-and-snake superimposition completely.
:::

::: {#rem-relig-ch02-nagarjuna-sankara-two-truths-literature .remark title="Philological Citations: Nagarjuna's Mulamadhyamakakarika Chapter 24, Sankara's Adhyasa-bhasya, and Etymological Guardrails"}
In applying concept-relative identity, action expansion, and two-tier refinement to Madhyamaka and Advaita Vedānta, three philological and doctrinal points must be documented:

1. **Nāgārjuna's *Mūlamadhyamakakārikā* (*MMK* 24.8–10, 24.18) on the Two Truths and Dependent Designation**:
   In Chapter 24 (*Āryasatya-parīkṣā*, Examination of the Noble Truths; Kumārajīva's Chinese translation in *Taishō Tripiṭaka* Vol. 30, No. 1564, pp. 32c–33b), Nāgārjuna formulates the Two Truths in verses 8–10: "The Buddhas' teaching of the Dharma relies on two truths: worldly conventional truth (*loka-saṃvṛti-satya*) and ultimate truth (*paramārtha-satya*). Those who do not know the distinction between these two truths do not know the deep reality in the Buddha's teaching. Without relying on conventional designation (*vyavahāram anāśritya*), the ultimate is not taught; without understanding the ultimate, nirvāṇa is not attained." Verse 24.18 then states: "Whatever is dependently originated (*yaḥ pratītyasamutpādaḥ*), we declare that to be emptiness (*śūnyatā*); that, being a dependent designation (*sā prajñaptir upādāya*), is itself the Middle Way (*pratipat saiva madhyamā*)." In our formal model (`MODEL`), *upādāya prajñapti* corresponds to a context-indexed readout map $q : X \to C$, while *niḥsvabhāva* (absence of intrinsic self-nature) reflects the fact that concept-relative identity $\operatorname{ker}(q)$ depends on the chosen readout and action repertoire rather than residing as an absolute property inside an isolated object.
2. **Śaṅkara's *Adhyāsa-bhāṣya* and the Sanskrit Etymology of *Māyā***:
   In the preamble (*Adhyāsa-bhāṣya*) to his *Brahmasūtrabhāṣya*, Ādi Śaṅkara defines cognitive superimposition (*adhyāsa*) as "the apparent presentation, in the form of remembrance, of something previously observed in some other locus (*smṛti-rūpaḥ paratra pūrvadṛṣṭāvabhāsaḥ*)," using the rope-snake and nacre-silver examples to show how an observer conflates distinct loci sharing a superficial appearance. Etymologically, the Sanskrit noun *māyā* is traditionally connected to the verbal root $\sqrt{\text{mā}}$ ("to measure, to mete out, to fashion or delimit boundaries"; compare *Śvetāśvatara Upaniṣad* 4.9–10), denoting the delimiting power by which undifferentiated reality is partitioned into conventional names and forms (*nāma-rūpa*).
3. **Doctrinal Divergence Between Madhyamaka and Advaita Vedānta**:
   While both Nāgārjuna and Śaṅkara leverage the structural gap between coarse conventional readouts and deeper investigative refinements ([Theorem 2.1](#thm-relig-ch02-concept-relative-identity-and-action-expansion)), their ultimate ontologies diverge sharply: for Śaṅkara, removing false superimposition reveals an unconditioned, non-dual substantial absolute (*Nirguṇa Brahman*); for Nāgārjuna, even the finest refinement reveals only thoroughgoing relational conditionality (*śūnyatā*), with no self-subsistent substratum behind the web of dependent designations. Our formal model preserves this comparative distinction rather than collapsing one tradition into the other.
:::

## 2.5 Roadmap to the Chapter 2 Subchapters

Building on the framework of concept-relative identity and two-tier readout refinement developed above, the two following subchapters engage the primary Madhyamaka treatises of Nāgārjuna, Sengzhao, and Candrakīrti to establish the formal laws of context-relative identity, observation partition topologies, and Two-Truths sufficiency quotients:

- **[2.1 Nagarjuna's Mulamadhyamakakarika, Emptiness of Svabhava, and Context-Relative Identity](ch02-s01-nagarjuna-dependent-designation-and-emptiness-of-svabhava.md)**: Engaging *MMK* Chapters 15 and 24, the *Vigrahavyāvartanī*, and the *Milindapañha* chariot simile, this section proves that distinct identity concepts can issue opposite judgments on the same state pair without contradiction and that context refinement cleanly separates opposite support judgments hidden by a coarse designation ([@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation]), characterizes topological inseparability in the observation partition topology together with the invariance of that topology under semantic definition closure ([@thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance]), and proves that proliferating synonymous action labels preserves the effective action-profile quotient and its base-two logarithmic capacity ([@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space]).
- **[2.2 Conventional and Ultimate Truth Readout Quotients, Operational Indistinguishability, and Preserving Designation](ch02-s02-two-truths-quotient-and-soteriological-indistinguishability.md)**: Engaging Candrakīrti's *Prasannapadā* and *Madhyamakāvatāra* alongside Sengzhao's *Bu Zhen Kong Lun*, this section proves that kernel inclusion between fine and coarse readouts is necessary and sufficient for a unique mediating factor map across their realized images ([@thm-rel-ch02-s02-refinement-factorization-and-realized-image-kernel]), constructs the minimal sufficiency quotient for an indexed family of soteriological targets and characterizes when task identity coincides with global equality ([@thm-rel-ch02-s02-target-family-minimal-quotient-and-global-criterion]), and establishes both the strict refinement of active control probing over passive observation and the universal minimality of the monoid control quotient ([@thm-rel-ch02-s02-control-refines-passive-and-universal-minimality]).

The rope-and-snake model above, together with the chariot, the synonymous labels, the poisoned arrow and the trial of the two subchapters, sits on one fiber board:

::: {.viz src="two-truths-fibers" height="620"}
The two-truths fiber board. The fiber scene holds four finite models (rope and snake, the chariot, the poisoned arrow, retreat and provocation), the factor scene checks that a fine readout returns uniquely to a coarse one on realized images, and the labels scene gives one action several synonymous names. Every number is enumerated by the page; the seven experiment cards can be opened one by one.
:::

Having established how static dependency topologies ([Chapter 1](ch01-single-field-and-indra-net.md)) and two-tier conventional readouts (Chapter 2) structure religious epistemology, we must now confront the dimension of **time, latent memory, and transformation of consciousness**: Why do two states of consciousness that share the exact same immediate appearance ($q(x) = q(y)$) diverge across future moments? How do the four states of consciousness in the *Māṇḍūkya Upaniṣad* and the seed-perfuming (*bīja-vāsanā*) dynamics of Yogācāra Buddhism operate across discrete trajectories and infinite predecessor chains? These questions lead us into Volume II—**[Chapter 3: The Four Quarters of Consciousness and Yogacara Seed Perfuming](ch03-brahman-axis-and-orthogonal-dream.md)**.
