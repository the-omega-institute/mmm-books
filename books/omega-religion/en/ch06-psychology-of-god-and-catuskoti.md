# Chapter 6 Theodicy, Compensation, and Eschatological Restoration: Restoration-Compensation Asymmetry, Target Closure, and Interpretive Multiplicity

Across the preceding five chapters, our inquiry has progressed from the dependency topology of Buddhist dependent origination, the dependent designation of the Madhyamaka Two Truths, and the trajectory shifts of Yogācāra seed perfuming, to the definition-escape blind kernel of Pseudo-Dionysian apophatic theology and the contract refinement of covenant, vows, and testimonial trust. We now arrive at the culminating crucible of comparative religion and formal theology: **theodicy and eschatological restoration**.

From the Book of Job's protest on behalf of innocent suffering and Augustine's analysis of evil as privation, through G. W. Leibniz's 1710 *Theodicy* (*Essais de Théodicée*) balancing the ledger of the best of all possible worlds, to the Pauline theology of resurrection in 1 Corinthians 15, the promise of cosmic renewal and **restoration (*apokatastasis*)** in Revelation 21:1-5 ("Behold, I make all things new"), and the Buddhist Noble Truth of the cessation of suffering (*nirodha*), every religious tradition confronting historical trauma and irreversible loss faces a decisive structural question: **Is replacing a lost good with an equivalent utility score (functional compensation) formally equivalent to recovering the singular person or broken relationship itself (identity restoration)?**

::: {.film src="restoration-beyond-compensation"}
Animation: the harm $\mathrm{harm} = \neg$ swaps two states $\mathrm{false}$ and $\mathrm{true}$ that cannot stand in for each other; a value ledger that reads a single point balances under plan A ($\mathrm{repair} = \mathrm{id}$) and under plan B ($\mathrm{repair} = \neg$), yet only plan B restores identity; the nonempty defect relation $\{(\mathrm{false}, \mathrm{true}), (\mathrm{true}, \mathrm{false})\}$ shows why the ledger cannot recover identity; the interpretation operator $\Phi(S) = S \cap \{\mathrm{false}\}$ has the two fixed points $\emptyset$ and $\{\mathrm{false}\}$, so consistency guarantees neither uniqueness nor contact with what is actual ([@thm-relig-ch06-restoration-compensation-asymmetry-and-recovery], [@thm-relig-ch06-hermeneutic-fixed-point-multiplicity]).
:::

This chapter answers that question using the formal concept dynamics of restoration, completion reflection, and interpretation fixed points. We establish three foundational results: first, when functional value factors through an agent's identity readout, **identity restoration strictly implies functional compensation, whereas the converse fails**—an aggregate utility ledger can be balanced while permanently inverting or erasing singular identity; second, recovering a target distinction after a historical process is equivalent to fiber constancy and an empty defect relation, while adjoining the target distinction via **target closure** satisfies a universal reflection property among all target-sufficient concepts; third, reaching a context-relative **interpretation fixed point** (internal doctrinal stability) neither eliminates **fixed-point multiplicity** nor bridges the **actuality gap** separating a unique doctrinal fixed point from actual realization.

---

## 6.1 Asymmetry Between Identity Restoration and Functional Compensation, and Target Closure

In the epilogue of the Book of Job (42:10-17), Job receives double his former livestock and new children; in utilitarian theodicies, local suffering is often justified if the global utility functional remains preserved or maximized. Yet both existential protest (famously articulated by Ivan Karamazov) and classical resurrection eschatology (1 Corinthians 15:42-44) insist on an irreducible distinction: no bereaved parent equates "receiving a substitute package of equal aggregate utility" with "restoring the singular lost child."

To formalize this distinction, let $X$ be a state space, let $\mathrm{identity} : \mathrm{Concept}(X, \mathrm{IdentityValue})$ read out the singular identity of a person or covenantal relationship, and let $\mathrm{value} : \mathrm{Concept}(X, \mathrm{FunctionalValue})$ read out an aggregate functional or utility score that depends on identity, so that $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$. Under a harm transformation $\mathrm{harm} : X \to X$ followed by a repair transformation $\mathrm{repair} : X \to X$:

- **Identity restoration** requires $\forall x \in X,\, \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$;
- **Functional compensation** requires only $\forall x \in X,\, \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)$.

Furthermore, whenever a baseline historical readout $q_C : \mathrm{Concept}(X, B)$ is insufficient to recover a soteriological target $T : X \to Y$, eschatological completion adjoins the canonical target readout to form the **target closure** $\mathrm{targetClosure}(q_C, T)$. We state the core formal definitions below (see [@def-relig-ch06-restoration-vs-compensation-and-closure]).

::: {#def-relig-ch06-restoration-vs-compensation-and-closure .definition title="Identity Restoration, Functional Compensation, Target-Closure Reflection, and Relative Interpretation Fixed Points"}
In our formal model (**MODEL**) of theodicy, eschatological completion, and doctrinal hermeneutics, we define four structures in concept dynamics:

1. **Identity Restoration versus Functional Compensation**: Let $X$ be a state space, $\mathrm{identity} : \mathrm{Concept}(X, \mathrm{IdentityValue})$ an identity readout, and $\mathrm{value} : \mathrm{Concept}(X, \mathrm{FunctionalValue})$ a functional value readout satisfying $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$. Given endomaps $\mathrm{harm}, \mathrm{repair} : X \to X$, the pair $(\mathrm{harm}, \mathrm{repair})$ achieves **identity restoration** if $\forall x \in X,\, \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$, and achieves **functional compensation** if $\forall x \in X,\, \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)$.
2. **Process Target Recovery and Defect Relation**: For a process readout $\mathrm{process} : \mathrm{Concept}(X, \mathrm{ProcessState})$ and a target concept $\mathrm{target} : \mathrm{Concept}(X, \mathrm{Target})$ on a non-empty carrier $X$, the **target defect relation** is the set of state pairs merged by the process but separated by the target:
   $$
   \mathrm{defectRelation}(\mathrm{process}, \mathrm{target}) = \bigl\{(x, y) \in X \times X \;\big|\; \mathrm{process}(x) = \mathrm{process}(y) \;\land\; \mathrm{target}(x) \neq \mathrm{target}(y)\bigr\}.
   $$
3. **Target Sufficiency and Target Closure**: A concept $q_D : \mathrm{Concept}(X, D)$ is **target-sufficient** for $T : X \to Y$ ($\mathrm{TargetSufficient}(q_D, T)$) if $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_D)$. The **target closure** of a baseline concept $q_C : \mathrm{Concept}(X, B)$ with respect to $T$ is the concept join:
   $$
   \mathrm{targetClosure}(q_C, T) = \mathrm{conceptJoin}\bigl(q_C,\, \mathrm{canonicalTargetReadout}(T)\bigr).
   $$
4. **Interpretation Context and Relative Interpretation Fixed Point**: Let $\mathrm{context} : \mathrm{InterpretationContext}$ package a canonical text ($\mathrm{text}$), reader admission ($\mathrm{readerAdmission}$), background assumptions ($\mathrm{background}$), evaluation goal ($\mathrm{evaluationGoal}$), and interpretation rule ($\mathrm{interpretationRule}$). Given a conceptual equivalence relation $\approx$, an interpretation operator $\mathrm{interpret}$, and a sequence of concepts $\{c_n\}_{n \in \mathbb{N}}$, stage $n$ is a **relative interpretation fixed point** ($\mathrm{IsRelativeInterpretationFixedPoint}$) if $c_{n+1} \approx c_n$ and $\mathrm{interpret}(\mathrm{context}, c_{n+1}) = \mathrm{interpret}(\mathrm{context}, c_n)$.
:::

---

## 6.2 Restoration-Compensation Asymmetry, Target Recovery, and Universal Closure Reflection

Using [@def-relig-ch06-restoration-vs-compensation-and-closure], we can prove why eschatological identity restoration is strictly stronger than utilitarian compensation:

First, `identity_restoration_implies_compensation_with_converse_countermodel` proves both the forward implication and an explicit converse countermodel: because $\mathrm{value}$ factors through $\mathrm{identity}$, restoring $\mathrm{identity}$ after harm necessarily restores $\mathrm{value}$; yet on $X = \mathrm{Bool}$, taking $\mathrm{counterIdentity} = \mathrm{id}$, constant unit utility $\mathrm{counterValue} : \mathrm{Bool} \to \mathrm{Unit}$, negation harm $\mathrm{counterHarm} = \mathrm{Bool.not}$, and trivial repair $\mathrm{counterRepair} = \mathrm{id}$ satisfies functional compensation at every state while failing to restore identity on either state.

Second, `target_recovery_criterion` establishes the four-way equivalence governing whether a target distinction survives a process readout on a non-empty state space: factorizability $\mathrm{target} = \mathrm{recover} \circ \mathrm{process}$ is equivalent to fiber constancy on $\mathrm{process}$, which is equivalent to emptiness of $\mathrm{defectRelation}(\mathrm{process}, \mathrm{target})$, while unrecoverability is equivalent to a non-empty defect relation.

Third, when a baseline concept $q_C$ suffers a non-empty defect relative to $T$, `target_closure_reflection_universal` proves that the target closure $\mathrm{targetClosure}(q_C, T)$ is the **universal reflection** into the class of $T$-sufficient concepts: any target-sufficient concept $q_D$ refines $\mathrm{targetClosure}(q_C, T)$ if and only if it refines $q_C$ (see [@thm-relig-ch06-restoration-compensation-asymmetry-and-recovery]).

Fourth, the cost of completion can be measured in information. Under a probability mass on states, `completion_information_cost` (**`LEAN ✓`**) proves that the Shannon entropy added by completing the baseline readout to the joint "baseline and target" readout equals exactly the conditional entropy $H(T \mid q_C)$ of the target given the baseline; `completion_conditional_entropy_le_of_factorization` (**`LEAN ✓`**) proves that if one completion maps onto another through a surjective factor, the coarser completion has conditional entropy given the observation no larger than the finer one. Together they show that the target closure is the informationally cheapest completion (see the hand derivation after [@thm-relig-ch06-target-closure-information-cost]). Yet `zero_conditional_entropy_not_global_factorization` (**`LEAN ✓`**) adds a warning: zero conditional entropy only guarantees recovery of the target from the baseline on states of positive probability, and defects may remain on states of probability zero. An information ledger computed on average does not testify for the individuals it assigns zero weight.

::: {#thm-relig-ch06-restoration-compensation-asymmetry-and-recovery .theorem lean="D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion D5/S3/ConceptDynamics/Completion/TargetClosureReflection.target_closure_reflection_universal" title="Restoration-Compensation Asymmetry, Target Recovery Criterion, and Universal Target-Closure Reflection"}
Within the framework of [@def-relig-ch06-restoration-vs-compensation-and-closure], the following three theorems hold:

1. **Identity Restoration Implies Functional Compensation with Converse Countermodel** (`identity_restoration_implies_compensation_with_converse_countermodel`):
   - **Forward implication**: For any concepts satisfying $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ and maps $\mathrm{harm}, \mathrm{repair} : X \to X$,
     $$
     \bigl(\forall x \in X,\; \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)\bigr) \implies \bigl(\forall x \in X,\; \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)\bigr);
     $$
   - **Converse countermodel**: On $X = \mathrm{Bool}$, let $\mathrm{counterIdentity} = \mathrm{id}$, $\mathrm{counterValue} = (\text{fun }\, \_ \mapsto ()) : \mathrm{Bool} \to \mathrm{Unit}$, $\mathrm{counterHarm} = \mathrm{Bool.not}$, and $\mathrm{counterRepair} = \mathrm{id}$. Then $\mathrm{Refines}(\mathrm{counterValue}, \mathrm{counterIdentity})$ and $\forall x,\, \mathrm{counterValue}(\mathrm{counterRepair}(\mathrm{counterHarm}(x))) = \mathrm{counterValue}(x)$, yet $\neg(\forall x,\, \mathrm{counterIdentity}(\mathrm{counterRepair}(\mathrm{counterHarm}(x))) = \mathrm{counterIdentity}(x))$.
2. **Four-Way Target Recovery Criterion on Inhabited State Spaces** (`target_recovery_criterion`): For any non-empty state space $X$, process readout $\mathrm{process} : \mathrm{Concept}(X, \mathrm{ProcessState})$, and target $\mathrm{target} : \mathrm{Concept}(X, \mathrm{Target})$, all four equivalences hold:
   $$
   \begin{aligned}
   \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ \mathrm{process}\bigr) &\iff \bigl(\forall x, y \in X,\; \mathrm{process}(x) = \mathrm{process}(y) \implies \mathrm{target}(x) = \mathrm{target}(y)\bigr), \\
   \bigl(\forall x, y \in X,\; \mathrm{process}(x) = \mathrm{process}(y) \implies \mathrm{target}(x) = \mathrm{target}(y)\bigr) &\iff \mathrm{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset, \\
   \mathrm{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset &\iff \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ \mathrm{process}\bigr), \\
   \bigl(\neg\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ \mathrm{process}\bigr) &\iff \bigl(\mathrm{defectRelation}(\mathrm{process}, \mathrm{target})\bigr).\mathrm{Nonempty}.
   \end{aligned}
   $$
3. **Universal Reflection Property of Target Closure** (`target_closure_reflection_universal`): For any baseline concept $q_C : \mathrm{Concept}(X, B)$, target map $T : X \to Y$, and target-sufficient concept $q_D : \mathrm{Concept}(X, D)$ satisfying $\mathrm{TargetSufficient}(q_D, T)$,
   $$
   \mathrm{Refines}\bigl(\mathrm{targetClosure}(q_C, T),\, q_D\bigr) \iff \mathrm{Refines}(q_C, q_D).
   $$
:::

::: proof
In Part 1, $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ supplies a factor map $f$ with $\mathrm{value} = f \circ \mathrm{identity}$, so applying $f$ to $\mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$ yields $\mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)$; in the countermodel on $\mathrm{Bool}$, evaluating at $x = \mathrm{false}$ gives $\mathrm{counterIdentity}(\mathrm{id}(\neg\mathrm{false})) = \mathrm{true} \neq \mathrm{false}$, refuting identity restoration via `Bool.false_ne_true`. In Part 2, choosing a witness from $\mathrm{Nonempty}(X)$ and applying `answerability_criterion` establishes the equivalence among whole-codomain factorization, fiber constancy, and emptiness of `defectRelation`; negating the third equivalence and applying `Set.nonempty_iff_ne_empty` yields the fourth. In Part 3, the forward implication composes $\mathrm{Refines}(q_C, \mathrm{targetClosure}(q_C, T))$ with $\mathrm{Refines}(\mathrm{targetClosure}(q_C, T), q_D)$ via `refinement_transitive`, while the reverse implication combines $\mathrm{Refines}(q_C, q_D)$ and $\mathrm{TargetSufficient}(q_D, T)$ via the universal property `concept_join_universal`. The full proof is checked by the Lean kernel.
:::

::: {#thm-relig-ch06-target-closure-information-cost .theorem lean="D5/S3/ConceptDynamics/Completion/CompletionInformationCost.completion_information_cost D5/S3/ConceptDynamics/Completion/CompletionInformationCost.zero_conditional_entropy_not_global_factorization D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization" title="Information Cost of Completion, the Support Limitation of Zero Conditional Entropy, and Factor Monotonicity of Completion Conditional Entropy"}
Write $H$ for the Shannon entropy of a finite distribution, $\operatorname{condH}(J)$ for the conditional entropy of a finite two-coordinate joint distribution $J$ given its first coordinate (in nats), and $f_{*}p$ for the pushforward of a distribution $p$ under a map $f$. The following three theorems hold:

1. **Completion Cost Equals Conditional Entropy** (`completion_information_cost`): Let $X, C, K$ be finite types, let $\mathrm{mass} : X \to \mathbb{R}$ be nonnegative with total mass $1$, let $\mathrm{concept} : X \to C$ and $\mathrm{target} : X \to K$, and let the completion law be $\mathrm{completionLaw} = (x \mapsto (\mathrm{concept}(x), \mathrm{target}(x)))_{*}\,\mathrm{mass}$. Then
   $$
   H(\mathrm{completionLaw}) - H(\mathrm{concept}_{*}\,\mathrm{mass}) = \operatorname{condH}(\mathrm{completionLaw}).
   $$
2. **Zero Conditional Entropy Does Not Imply Global Factorization** (`zero_conditional_entropy_not_global_factorization`): There exist a nonnegative $\mathrm{mass}$ of total mass $1$ on $\mathrm{Fin}\,3$ and maps $\mathrm{concept}, \mathrm{target} : \mathrm{Fin}\,3 \to \mathrm{Bool}$ such that $\operatorname{condH}(\mathrm{completionLaw}) = 0$, yet no $\mathrm{factor} : \mathrm{Bool} \to \mathrm{Bool}$ satisfies $\mathrm{target} = \mathrm{factor} \circ \mathrm{concept}$; moreover there are $x, y$ with $\mathrm{mass}(x) = \mathrm{mass}(y) = 0$, $\mathrm{concept}(x) = \mathrm{concept}(y)$, and $\mathrm{target}(x) \neq \mathrm{target}(y)$.
3. **Completion Conditional Entropy Is Monotone Along Surjective Factors** (`completion_conditional_entropy_le_of_factorization`): Let $Y$ be a finite type, let $O, W, Z$ be finite nonempty types, let $p$ be a nonnegative mass of total mass $1$ on $Y$, and let $\mathrm{observation} : Y \to O$, $\mathrm{otherCompletion} : Y \to W$, and $\mathrm{completion} : Y \to Z$, with a surjection $\mathrm{factor} : W \to Z$ such that $\mathrm{completion} = \mathrm{factor} \circ \mathrm{otherCompletion}$. Then
   $$
   \operatorname{condH}\bigl((\mathrm{observation}, \mathrm{completion})_{*}\,p\bigr) \le \operatorname{condH}\bigl((\mathrm{observation}, \mathrm{otherCompletion})_{*}\,p\bigr).
   $$
:::

::: proof
Part 1 first shows that the first-coordinate marginal of $\mathrm{completionLaw}$ is $\mathrm{concept}_{*}\,\mathrm{mass}$ and then applies the entropy chain rule $H(J) = H(\text{first marginal of } J) + \operatorname{condH}(J)$ to $\mathrm{completionLaw}$. Part 2 takes $\mathrm{mass}$ to be the point mass at $0$, $\mathrm{concept}$ to be constantly $\mathrm{false}$, and $\mathrm{target}$ to be $\mathrm{true}$ only at the point $2$: on the only fiber of positive mass the target is constant, so the conditional entropy vanishes, while the zero-mass points $1$ and $2$ share a concept value but differ in target, so no $\mathrm{factor}$ can serve both. Part 3 pushes the finer joint law forward along the surjection $(o, w) \mapsto (o, \mathrm{factor}(w))$ to the coarser joint law; deterministic forgetting does not increase entropy, the two first-coordinate marginals agree, and the entropy chain rule turns the entropy inequality into the conditional-entropy inequality. The full proof is checked by the Lean kernel.
:::

Combining these three theorems with clause 3 of [@thm-relig-ch06-restoration-compensation-asymmetry-and-recovery] yields the informational minimality of the target closure (hand derivation; no single frozen declaration states it). Let $X$ be finite and nonempty, and let $q_D$ be target-sufficient for $T$, so that $\mathrm{canonicalTargetReadout}(T) = f \circ q_D$ for some $f$; every value in the target image has the form $T(x) = f(q_D(x))$, so $f$ is surjective. Taking $\mathrm{observation} = q_C$, $\mathrm{otherCompletion} = q_D$, and $\mathrm{completion} = \mathrm{canonicalTargetReadout}(T)$, clause 3 gives $H(T \mid q_C) \le H(q_D \mid q_C)$, where $H(A \mid q_C)$ means $\operatorname{condH}((q_C, A)_{*}\,\mathrm{mass})$; applying clause 1 once on each side gives
$$
H\bigl(\mathrm{targetClosure}(q_C, T)\bigr) - H(q_C) \le H\bigl(\mathrm{conceptJoin}(q_C, q_D)\bigr) - H(q_C),
$$
where every entropy is computed for the pushforward of the state mass. Among all target-sufficient completions, the target closure adds the least information to the baseline.

---

## 6.3 Hermeneutic Fixed-Point Multiplicity and the Actuality Gap

At the culmination of a theological or philosophical inquiry, a tradition often achieves an internally stable **hermeneutic fixed point**: successive stages of commentary become conceptually equivalent and yield an invariant meaning under the tradition's fixed interpretive context. Does internal fixed-point stability alone guarantee uniqueness, or automatically bridge the gap between doctrinal coherence and actual reality (*actuality*)?

The interpretation fixed-point theorems establish a precise methodological boundary. On the one hand, conceptual equivalence of adjacent stages combined with interpretive stability suffices to reach a context-relative interpretation fixed point (`conceptual_equivalence_and_stability_reach_fixed_point`), while varying reader admission, background assumptions, and evaluation goals across contexts selects distinct fixed meanings even when the canonical text and formal rule remain identical. On the other hand, `fixed_point_multiplicity_and_actuality_gap` demonstrates on powerset endomorphisms all four regimes of fixed-point multiplicity—**zero fixed points**, a **unique fixed point**, **multiple distinct fixed points**, and **every state fixed**—and proves the **actuality gap**: a contraction operator can possess a unique fixed point that is completely disjoint from a non-empty actuality set (see [@thm-relig-ch06-hermeneutic-fixed-point-multiplicity]).

::: {#thm-relig-ch06-hermeneutic-fixed-point-multiplicity .theorem lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap" title="Relative Interpretation Fixed-Point Reachability, Fourfold Fixed-Point Multiplicity, and the Actuality Gap"}
Within the hermeneutic framework of [@def-relig-ch06-restoration-vs-compensation-and-closure], the following two theorems hold:

1. **Reaching a Relative Interpretation Fixed Point** (`conceptual_equivalence_and_stability_reach_fixed_point`): For any conceptual equivalence relation $\mathrm{conceptuallyEquivalent}$, interpretation map $\mathrm{interpret}$, sequence $\mathrm{concepts} : \mathbb{N} \to \mathrm{Concept}$, fixed $\mathrm{context}$, and stage $n \in \mathbb{N}$,
   $$
   \left.\begin{array}{c}
   \mathrm{conceptuallyEquivalent}\bigl(\mathrm{concepts}(n+1),\, \mathrm{concepts}(n)\bigr) \\
   \mathrm{interpret}\bigl(\mathrm{context},\, \mathrm{concepts}(n+1)\bigr) = \mathrm{interpret}\bigl(\mathrm{context},\, \mathrm{concepts}(n)\bigr)
   \end{array}\right\}
   \implies
   \mathrm{IsRelativeInterpretationFixedPoint}(\dots, \mathrm{context}, n).
   $$
2. **Fourfold Fixed-Point Multiplicity and the Actuality Gap** (`fixed_point_multiplicity_and_actuality_gap`): On powerset carriers, all six clauses hold simultaneously:
   - **Zero fixed points**: On $\mathcal{P}(\mathrm{Unit})$, complementation $S \mapsto S^c$ has no fixed point ($\neg\exists S,\, \mathrm{IsFixedPt}(\cdot^c, S)$);
   - **Unique fixed point**: On $\mathcal{P}(\mathrm{Unit})$, the constant empty map $S \mapsto \emptyset$ has a unique fixed point ($\exists! S,\, \mathrm{IsFixedPt}(\text{fun }\, \_ \mapsto \emptyset, S)$);
   - **Multiple distinct fixed points**: On $\mathcal{P}(\mathrm{Bool})$, intersection $S \mapsto S \cap \{\mathrm{false}\}$ has at least two distinct fixed points $S_1 = \emptyset$ and $S_2 = \{\mathrm{false}\}$ ($S_1 \neq S_2$);
   - **All states fixed**: On $\mathcal{P}(\mathrm{Unit})$, union with the empty set $S \mapsto S \cup \emptyset$ fixes every state $S$;
   - **Existence without uniqueness**: The map $S \mapsto S \cap \{\mathrm{false}\}$ admits a fixed point but not a unique fixed point ($\exists S \land \neg\exists! S$);
   - **Actuality gap (disjointness of a unique fixed point from actuality)**: On $\mathcal{P}(\mathrm{Unit})$, there exist a non-empty actuality set $\mathrm{actual} = \{\mathrm{Set.univ}\}$ and the unique-fixed-point operator $S \mapsto \emptyset$ such that **every fixed point lies outside $\mathrm{actual}$**:
     $$
     \mathrm{actual}.\mathrm{Nonempty} \;\land\; \bigl(\exists! S,\; \mathrm{IsFixedPt}(\text{fun }\, \_ \mapsto \emptyset, S)\bigr) \;\land\; \bigl(\forall S,\; \mathrm{IsFixedPt}(\text{fun }\, \_ \mapsto \emptyset, S) \implies S \notin \mathrm{actual}\bigr).
     $$
:::

::: proof
Part 1 constructs `IsRelativeInterpretationFixedPoint` directly as the conjunction `And.intro hConcept hStable`. Part 2 witnesses each regime on powerset Boolean algebras: Clause 1 applies `compl_ne_self` to refute $S^c = S$; Clause 2 solves $\emptyset = S$ uniquely by $S = \emptyset$; Clauses 3 and 5 verify $\emptyset \cap \{\mathrm{false}\} = \emptyset$ and $\{\mathrm{false}\} \cap \{\mathrm{false}\} = \{\mathrm{false}\}$ on $\mathcal{P}(\mathrm{Bool})$ and separate them via `Set.empty_ne_singleton false`; Clause 4 simplifies $S \cup \emptyset = S$; and Clause 6 takes $\mathrm{actual} = \{\mathrm{Set.univ}\}$ on $\mathcal{P}(\mathrm{Unit})$, where the unique fixed point $S = \emptyset$ of $S \mapsto \emptyset$ satisfies $\emptyset \notin \{\mathrm{Set.univ}\}$ by `Set.empty_ne_univ`. The full proof is checked by the Lean kernel.
:::

---

## 6.4 Worked Job Restoration and Two-Fixed-Point Hermeneutic Model

We now present a concrete worked calculation contrasting functional utility compensation with genuine identity restoration on $\mathrm{Bool}$, paired with a two-fixed-point doctrinal hermeneutic model on $\mathcal{P}(\mathrm{Bool})$ (see [@ex-relig-ch06-job-restoration-and-doctrinal-fixed-points]).

::: {#ex-relig-ch06-job-restoration-and-doctrinal-fixed-points .example title="Worked Calculation of Job-Style Restoration versus Compensation and a Two-Fixed-Point Hermeneutic Model"}
Our calculation proceeds in two connected steps:

1. **Functional Compensation versus Identity Restoration**: Let $X = \mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ represent two irreplaceable personal or covenantal identities read out by $\mathrm{identity}(x) = x$, while a coarse utilitarian theodicy tracks only aggregate functional status $\mathrm{value} : \mathrm{Bool} \to \mathrm{Unit}$ with $\mathrm{value}(\mathrm{false}) = () = \mathrm{value}(\mathrm{true})$. Let historical trauma act by inversion $\mathrm{harm}(x) = \neg x$. We compare a purely compensatory repair $\mathrm{repair}_{\mathrm{comp}} = \mathrm{id}$ against an eschatological identity-restoring repair $\mathrm{repair}_{\mathrm{rest}} = \neg$:

| Initial State $x$ | Post-Harm State $\mathrm{harm}(x) = \neg x$ | Policy A: $\mathrm{repair}_{\mathrm{comp}}(\mathrm{harm}(x))$ | Policy A Compensation vs. Restoration | Policy B: $\mathrm{repair}_{\mathrm{rest}}(\mathrm{harm}(x))$ | Policy B Compensation vs. Restoration |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $\mathrm{false}$ | $\mathrm{true}$ | $\mathrm{true}$ | Utility $()=()$ **compensated**; identity $\mathrm{true}\neq\mathrm{false}$ **lost** | $\mathrm{false}$ | Utility $()=()$ **compensated**; identity $\mathrm{false}=\mathrm{false}$ **restored** |
| $\mathrm{true}$ | $\mathrm{false}$ | $\mathrm{false}$ | Utility $()=()$ **compensated**; identity $\mathrm{false}\neq\mathrm{true}$ **lost** | $\mathrm{true}$ | Utility $()=()$ **compensated**; identity $\mathrm{true}=\mathrm{true}$ **restored** |

   Under the coarse readout $\mathrm{process} = \mathrm{value}$, the defect relation is non-empty: $\mathrm{defectRelation}(\mathrm{value}, \mathrm{identity}) = \{(\mathrm{false}, \mathrm{true}), (\mathrm{true}, \mathrm{false})\} \neq \emptyset$. Forming the target closure $\mathrm{targetClosure}(\mathrm{value}, \mathrm{identity}) = \mathrm{value} \bowtie \mathrm{canonicalTargetReadout}(\mathrm{identity})$ adjoins the singular identity coordinate needed to eliminate the defect and enforce Policy B.
2. **Two-Fixed-Point Doctrinal Model and Actuality Witness**: Over the powerset $\mathcal{P}(\mathrm{Bool})$ of two theological propositions $P = \{\mathrm{false}, \mathrm{true}\}$ (where $\mathrm{false}$ denotes "rejection of finite idols" and $\mathrm{true}$ denotes "eschatological plenitude"), consider the reductive hermeneutic operator $\Phi(S) = S \cap \{\mathrm{false}\}$. Evaluating $\Phi$ across all four subsets gives:
   $$
   \Phi(\emptyset) = \emptyset, \qquad \Phi(\{\mathrm{false}\}) = \{\mathrm{false}\}, \qquad \Phi(\{\mathrm{true}\}) = \emptyset, \qquad \Phi(\{\mathrm{false}, \mathrm{true}\}) = \{\mathrm{false}\}.
   $$
   The operator $\Phi$ admits two distinct internally stable fixed points—nihilistic emptiness $S_1 = \emptyset$ and pure apophatic guard $S_2 = \{\mathrm{false}\}$—while if the actual eschatological reality is the full state $\mathrm{actual} = \{\{\mathrm{false}, \mathrm{true}\}\}$, neither fixed point reaches $\mathrm{actual}$. Internal interpretive stability must therefore be anchored by an actuality witness rather than equated with truth by fixed-point closure alone.
:::

::: {#rem-relig-ch06-job-leibniz-eschatology-literature .remark title="Textual Provenance and Model Boundaries: The Book of Job, Leibniz's Theodicy, Apokatastasis, and Buddhist Nirodha"}
Our formalization of theodicy, compensation versus restoration, and hermeneutic multiplicity demarcates historical texts from mathematical theorems and ethical guardrails:

1. **The Book of Job, Augustine, and Leibniz's Theodicy**: The Book of Job rejects the friends' attempt to reduce innocent suffering to a closed retributive accounting table. While Augustine (*De Civitate Dei* XI-XII) and G. W. Leibniz (*Essais de Théodicée*, 1710) analyze how global order coexists with local evil, contemporary analytic philosophy of religion (such as Marilyn McCord Adams and Eleonore Stump) emphasizes that an adequate account of redemption must address singular persons rather than aggregate utility compensation.
2. **Christian Eschatological Restoration (*Apokatastasis*) and Buddhist *Nirodha***: Pauline resurrection theology (1 Corinthians 15) and the eschatological vision of Acts 3:21 and Revelation 21:1-5 (*apokatastasis pantōn*, "making all things new") center on the preservation and renewal of singular identity under target closure, while the Buddhist Noble Truth of cessation (*duḥkha-nirodha*) models liberation through the hitting of minimal causal support sets (Chapter 1, `source_cutset_hitting_duality`) and target recovery (`target_recovery_criterion`).
3. **Formal Kernel Scope and Ethical Guardrail**: Within the Lean 4 kernel, `identity_restoration_implies_compensation_with_converse_countermodel`, `target_recovery_criterion`, `target_closure_reflection_universal`, `conceptual_equivalence_and_stability_reach_fixed_point`, and `fixed_point_multiplicity_and_actuality_gap` are pure mathematical theorems concerning concept refinement, fiber kernels, concept joins, and powerset endomorphisms. Their use as a comparative-theological model (**MODEL**) never substitutes for empirical medical care, clinical trauma support, or concrete social justice.
:::

In the two specialized sections that accompany this chapter, we extend this framework across classical theodicy, resurrection identity, and scriptural hermeneutics: in [6.1 Augustinian and Irenaean Theodicies, Functional Utility Compensation, and Ineliminable Trauma Residuals](ch06-s01-augustinian-irenaean-theodicy-and-compensation-limits.md), we engage the Book of Job, Augustine's privation and free-will defense, Irenaeus and John Hick's soul-making pedagogy, and G. W. Leibniz's *Theodicy* to prove the strict asymmetry between biographical restoration and functional compensation together with the joint-record rollback injectivity criterion ([@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity]), finite-step termination of monotone defect repairs alongside the invariant-concept obstruction to immanent remedy ([@thm-rel-ch06-s01-defect-termination-and-remedy-obstruction]), and the moral-luck descent criterion paired with global expected-utility reversal under positive scale choices ([@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness]); in [6.2 Eschatological Identity Restoration, Teleological Closure of the Good, and Fourfold Scriptural Polysemy](ch06-s02-eschatological-identity-restoration-and-canonical-polysemy.md), we analyze eschatological restoration (*apokatastasis*), Thomistic numerical resurrection identity, and the teleological closure of the highest good (*summum bonum*) to prove indexed target sufficiency, non-identity of branching memory inheritance, and target-closure equivalence ([@thm-rel-ch06-s02-indexed-identity-and-memory-branching]), and we formalize the fourfold scriptural exegesis (*quadriga*) of Origen, Aquinas, and Dante alongside the Tiantai four *siddhāntas* via contextual selection of distinct hermeneutic fixed points and the invariant common-factor requirement ([@thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor]), as well as definitional conservativity over the literal foundation and topological invariance of semantic definition closure ([@thm-rel-ch06-s02-literal-foundation-conservativity]).

With Chapter 6, the six-chapter formal arc of this monograph is complete: from dependent origination and Huayan Indra's Net in Chapter 1, the Madhyamaka Two Truths in Chapter 2, and Yogācāra seed trajectories in Chapter 3, to apophatic definition escape in Chapter 4, covenantal refinement and testimonial trust in Chapter 5, and identity restoration and hermeneutic fixed points in Chapter 6. In the Coda that follows, we synthesize the methodological boundaries and open horizons of comparative religion and formal theology.
