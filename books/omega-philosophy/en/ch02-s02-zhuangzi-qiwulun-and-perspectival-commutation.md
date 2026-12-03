# 2.2 Zhuangzi's Qiwulun, That-and-This Co-Arising Duality, and Cross-Perspective Commutation

In [Section 2.1](ch02-s01-laozi-nameless-boundary-and-apophatic-cuts.md) and the [Chapter 2 parent chapter](ch02-relations-as-entities.md), starting from Laozi's distinction between the Named and the Nameless, we analyzed the unnamed remainder left inside any horizon by a determinate name and the overlap of positive and negative appearances on mixed fibers under coarse projection ([@thm-phil-ch02-dao-boundary-and-relative-complement]). We now turn to the perspectival dialectic at the heart of Zhuangzi's *Qiwulun* ("Discussion on Making All Things Equal")—the **co-arising of "that" and "this" (*bishi fangsheng*)** and the **Pivot of Dao (*daoshu*)**:

> "Nothing is not 'that' (*bi*); nothing is not 'this' (*shi*). From the standpoint of 'that', one does not see it; from knowing oneself, one knows it. Therefore it is said: 'that' arises out of 'this', and 'this' too depends on 'that'—which is the doctrine that 'that' and 'this' co-arise... 'That' has its own right and wrong, and 'this' too has its own right and wrong. Is there really a distinction between 'that' and 'this', or is there really no distinction between 'that' and 'this'? Where neither 'that' nor 'this' finds its fixed opposite is called the Pivot of Dao (*daoshu*). Once the pivot is fitted into the center of the ring (*huanzhong*), it responds without end: 'this' is an endlessness, and 'not-this' too is an endlessness. Therefore it is said: nothing compares to illumination (*mo ruo yi ming*)."

This classic passage poses three interlocking questions for formal logic and comparative epistemology:

First, **"That arises out of this, and this depends on that" and Plural Concept-Relative Identity**: When an observer's horizon expands from $U_{\mathrm{old}}$ to $U_{\mathrm{new}}$, what is the exact set-theoretic increment added to the relative negation ("that / not-$P$") of a proposition $P$? And when rival schools (such as the Confucians and Mohists critiqued in the *Qiwulun*) operate with distinct conceptual readouts $q$, why do the very same states count as "identical" under one perspective's equivalence relation and "distinct" under another's?

Second, **The "Pivot of Dao" (*daoshu*) and Target-Relative Bi-Interpretation**: If distinct perspectives induce conflicting identity relations, how can an observer avoid imprisonment within a single one-sided view ("from the standpoint of 'that', one does not see it") and stand instead at the "center of the ring" (*huanzhong*)? In Formal Concept Dynamics, how do quotient spaces descend uniquely when a fine perspective refines a coarse one? More remarkably, when two conceptual frameworks are **not** globally isomorphic (each carrying background coordinates the other discards), under what exact conditions can they nevertheless transport answerability back and forth without loss with respect to a shared target inquiry (**target-relative bi-interpretation**)?

Third, **Cross-Perspective Commutation Invariants and the Boundary of Non-Commuting Belief Revision**: Under what conditions can two perspectives or two observational updates be applied in either order (**perspectival commutation**) while yielding the exact same joint readout and state output—and when do two conflicting belief revisions diverge sharply depending on the order in which they are performed?

This section answers these three questions through three theorem blocks verified by the Lean 4 kernel, grounding Zhuangzi's "co-arising of that and this" and "Pivot of Dao" in rigorous quotient refinement, bi-interpretation transport, and commutation criteria.

---

## 2.2.1 Formal Definitions of Concept-Relative Identity, Target Bi-Interpretation, and Mutual Nondisturbance

To formalize perspective-relative identity, cross-perspective answerability transport, and observation-order commutation, we introduce four foundational structures.

::: {.definition #def-oph-ch02-s02-contextual-identity-and-perspectival-commutation title="Concept-Relative Identity, Quotient Refinement, Target-Relative Bi-Interpretation, and Mutual Nondisturbance (Concept-Relative Identity, Target Bi-Interpretation & Mutual Nondisturbance)"}
Let $X, Y, C, D, T$ be types.

1. **Concept-Relative Identity (`ConceptRelativeIdentity`)**: Given a concept readout $q : \operatorname{Concept} X C$, the **concept-relative identity relation** on $X$ induced by $q$ is defined by $x \equiv_q y :\iff q(x) = q(y)$ (coinciding with the equivalence kernel $\operatorname{Setoid.ker}(q)$).
2. **Target-Relative Bi-Interpretation (`TargetRelativeBiinterpretation`)**: Let a source system $(X, q_X, t_X)$ and a target system $(Y, q_Y, t_Y)$ carry concept readouts and target queries linked by translation maps $\Phi : X \to Y$ and $\Psi : Y \to X$. The pair $(\Phi, \Psi)$ forms a **target-relative bi-interpretation** if it satisfies the **mutual target recovery hypotheses**, meaning that source and target readouts and target queries factor compatibly across $\Phi$ and $\Psi$.
3. **Descriptive Announcement Conditioning and Mutually Nondisturbing Updates (Descriptive Announcement & Mutual Nondisturbance)**:
   - Given an admitted state set $A \subseteq X$ and a descriptive predicate $P \subseteq X$, **descriptive announcement conditioning** restricts $A$ to the intersection $\operatorname{descriptiveCondition}(P, A) := A \cap P$.
   - Given two observation readouts $q_1 : X \to C_1$, $q_2 : X \to C_2$ and state update maps $u_1, u_2 : X \to X$, the pair $(u_1, u_2)$ satisfies **mutual nondisturbance** if each update preserves the other observation's readout ($q_2 \circ u_1 = q_2$ and $q_1 \circ u_2 = q_1$) and preserves its own readout across the other update.
4. **Conflicting Belief-Revision Operators (Revision Operators)**: On a finite state carrier (such as $\operatorname{Fin} 3 = \{0, 1, 2\}$), a one-step revision operator $R : \operatorname{Set} X \to \operatorname{Set} X$ maps a current candidate state set to a revised survivor set; two revisions exhibit **revision conflict noncommutation** on $S_0 \subseteq X$ if $R_2(R_1(S_0)) \ne R_1(R_2(S_0))$.
:::

---

## 2.2.2 The Relative Negation Increment, Strictly Coarser Concept Identity, and Plural Identity Disagreement

In the *Qiwulun*, Zhuangzi writes: "'That' arises out of 'this', and 'this' too depends on 'that'." What is the exact set-theoretic increment acquired by "that / not-$P$" when the horizon expands, and how do different conceptual perspectives disagree over whether two states are "the same"?

::: {.theorem #thm-oph-ch02-s02-relative-negation-increment-and-plural-identity title="Relative Negation New-Region Increment, Concept-Relative Identity Equivalence and Coarseness, and Plural Identity Disagreement" lean="D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_new_region D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions"}
In the Lean 4 kernel, the following four theorems hold regarding the incremental growth of relative negation and perspective-dependent identity judgments:

1. **Exact Frontier Increment of Relative Negation Under Horizon Expansion (`relative_complement_new_region`)**: Whenever $\operatorname{proposition} \subseteq \operatorname{oldUniverse} \subseteq \operatorname{newUniverse} \subseteq X$, the set difference between the relative negation in the new horizon and the relative negation in the old horizon is exactly the newly admitted frontier:
   $$\operatorname{relativeNegation}(\operatorname{newUniverse},\; \operatorname{proposition}) \;\setminus\; \operatorname{relativeNegation}(\operatorname{oldUniverse},\; \operatorname{proposition}) = \operatorname{newUniverse} \setminus \operatorname{oldUniverse}.$$
2. **Equivalence Relation Law for Concept-Relative Identity (`concept_identity_equivalence`)**: For every concept readout $q : \operatorname{Concept} X C$, equality of $q$-values ($x \equiv_q y \iff q(x) = q(y)$) is an equivalence relation on $X$.
3. **Concept-Relative Identity Is Strictly Coarser Than Ordinary Equality (`concept_identity_strictly_coarser_than_equality`)**: Ordinary state equality ($x = y$) always implies concept-relative identity ($x \equiv_q y$), whereas the constant Boolean-to-Unit concept identifies two unequal Boolean states ($\mathrm{false} \ne \mathrm{true}$ yet $\mathrm{false} \equiv_{\mathrm{const}} \mathrm{true}$).
4. **Plural Identity Theories Can Disagree on Distinct Propositions (`identity_theories_can_disagree_on_distinct_propositions`)**: There exist two explicit Boolean concepts with distinct identity relations such that the first identifies $\mathrm{false}$ with $\mathrm{true}$ while the second distinguishes them.
:::

::: {.proof}
1. In `RelativeNegation.lean`, `relative_complement_expansion` writes the new relative negation as $(\operatorname{oldUniverse} \setminus \operatorname{proposition}) \cup (\operatorname{newUniverse} \setminus \operatorname{oldUniverse})$; since $\operatorname{newUniverse} \setminus \operatorname{oldUniverse}$ is disjoint from $\operatorname{oldUniverse}$ and hence from $\operatorname{oldUniverse} \setminus \operatorname{proposition}$, subtracting the old relative negation leaves $\operatorname{newUniverse} \setminus \operatorname{oldUniverse}$.
2. In `ConceptRelativeIdentity.lean`, pulling `Eq.refl`, `Eq.symm`, and `Eq.trans` back along $q$ proves that $x \equiv_q y$ is an equivalence relation.
3. Congruence `congrArg q` yields $x = y \implies q(x) = q(y)$, while the constant map $q_{\mathrm{unit}} : \mathrm{Bool} \to \mathrm{Unit}$ sends both $\mathrm{false}$ and $\mathrm{true}$ to $()$.
4. In `PluralIdentityTheoryJudgments.lean`, the constant Boolean readout $q_1(b) := \mathrm{true}$ satisfies $q_1(\mathrm{false}) = q_1(\mathrm{true})$, whereas the identity readout $q_2(b) := b$ satisfies $q_2(\mathrm{false}) \ne q_2(\mathrm{true})$. The full proof is checked by the Lean kernel.
:::

With the four-state horizon of the example in the main chapter, the increment of part 1 can be seen directly:

::: {.viz src="dao-name-horizon" preset="expand" height="500"}
The name $P = \{s_1\}$ stays fixed while the horizon grows from $U_{\mathrm{old}} = \{s_1, s_2, s_3\}$ (dashed frame) to $U_{\mathrm{new}} = X$ (solid frame). The relative negation (magenta frame) goes from $\{s_2, s_3\}$ to $\{s_2, s_3, s_4\}$, and the newly admitted state $s_4$, circled in violet, is exactly the new negation minus the old one: $\{s_4\} = U_{\mathrm{new}} \setminus U_{\mathrm{old}}$.
:::

---

## 2.2.3 Relative Identity Quotient Refinement and Target-Relative Bi-Interpretation at the "Pivot of Dao"

Given that distinct perspectives disagree on which states count as identical, how can an observer occupy Zhuangzi's "Pivot of Dao" (*daoshu*)—moving coherently between coarser and finer identity quotients and transporting the answerability of core questions across non-isomorphic conceptual frameworks?

::: {.theorem #thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation title="Unique Surjective Quotient Descent under Relative Identity Refinement and Target-Relative Bi-Interpretation Answerability Transport" lean="D5/S0/Rewriting/Quotients/RelativeIdentityRefinement.relative_identity_refinement D5/S3/ConceptDynamics/Transport/TargetRelativeBiinterpretation.target_relative_biinterpretation_transports_answerability"}
In the Lean 4 kernel, the following two theorems hold regarding quotient maps between identity relations and answerability transport across non-bijective translations:

1. **Unique Surjective Quotient Descent Under Relative Identity Refinement (`relative_identity_refinement`)**: If a coarse readout $q_{\mathrm{coarse}}$ factors through a fine readout $q_{\mathrm{fine}}$ ($\operatorname{Refines}\;q_{\mathrm{coarse}}\;q_{\mathrm{fine}}$), then the fine kernel is contained in the coarse kernel ($\operatorname{Setoid.ker}(q_{\mathrm{fine}}) \le \operatorname{Setoid.ker}(q_{\mathrm{coarse}})$), and there exists a **unique** surjective map $\pi_{\mathrm{fine} \to \mathrm{coarse}}$ from the fine quotient $\operatorname{Quotient}(\operatorname{Setoid.ker} q_{\mathrm{fine}})$ to the coarse quotient $\operatorname{Quotient}(\operatorname{Setoid.ker} q_{\mathrm{coarse}})$ carrying each fine state class $[x]_{\mathrm{fine}}$ to its coarse class $[x]_{\mathrm{coarse}}$.
2. **Target-Relative Bi-Interpretation Transports Answerability Without Global Bijectivity (`target_relative_biinterpretation_transports_answerability`)**:
   - (i) **Bidirectional transport of refinement and answerability**: Under mutual target recovery hypotheses between $\Phi : X \to Y$ and $\Psi : Y \to X$, source and target refinements transport losslessly in both directions ($\operatorname{Refines}\;t_X\;q_X \iff \operatorname{Refines}\;t_Y\;q_Y$);
   - (ii) **Concrete two-coordinate witness without bijectivity or identity composites**: There exists an explicit two-coordinate Boolean model ($\mathrm{Bool} \times \mathrm{Bool}$) satisfying both target recovery hypotheses in which **neither translation map $\Phi$ nor $\Psi$ is bijective and both round-trip composites $\Psi \circ \Phi$ and $\Phi \circ \Psi$ differ from the identity map**!
:::

::: {.proof}
1. In `RelativeIdentityRefinement.lean`, $q_{\mathrm{coarse}} = f \circ q_{\mathrm{fine}}$ implies $q_{\mathrm{fine}}(x) = q_{\mathrm{fine}}(y) \implies q_{\mathrm{coarse}}(x) = q_{\mathrm{coarse}}(y)$; lifting the coarse quotient projection along the fine setoid via `Quotient.lift` defines $\pi_{\mathrm{fine} \to \mathrm{coarse}}$, surjectivity follows immediately from surjectivity of the coarse quotient map, and uniqueness follows by quotient induction `Quotient.ind`.
2. In `TargetRelativeBiinterpretation.lean`, composing a source factoring map with the mutual recovery witnesses yields a target factoring map and conversely, proving (i); on $\mathrm{Bool} \times \mathrm{Bool}$, taking both the readouts and the targets to project onto the first coordinate $(b_1, b_2) \mapsto b_1$ while defining $\Phi(b_1, b_2) := (b_1, \mathrm{false})$ and $\Psi(b_1, b_2) := (b_1, \mathrm{true})$ preserves the first coordinate exactly while resetting the second coordinate to constants, so neither $\Phi$ nor $\Psi$ is injective or surjective and neither round-trip composite equals $\operatorname{id}$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation], clause (2)(ii), provides a decisive formal model for Zhuangzi's "Pivot of Dao" (*daoshu*) and for comparative philosophy across traditions: two conceptual worlds $X$ and $Y$ **do not need a global point-by-point bijection** ($\Psi \circ \Phi = \operatorname{id}$) to understand one another! As long as their translations $\Phi$ and $\Psi$ preserve the quotient fibers relevant to the shared target inquiry while projecting away tradition-specific auxiliary coordinates, an observer stationed at the Pivot of Dao can translate every target-relevant judgment back and forth without loss.

---

## 2.2.4 Cross-Perspective Commutation Criteria and Non-Commutation of Conflicting Revisions

When an observer combines two perspectives or applies two epistemic updates in sequence, under what conditions is the result invariant under swapping their order, and when does order sensitivity break commutation?

::: {.theorem #thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation title="Descriptive Announcement Commutation, Mutual Nondisturbance Order Independence, Faithful Observation Commutation Criterion, and Revision Conflict Noncommutation" lean="D5/S3/ConceptDynamics/Epistemic/DescriptiveAnnouncementCommutation.descriptive_announcement_commutation D5/S3/ConceptDynamics/ObservationOrder/MutualNondisturbanceOrderIndependence.mutual_nondisturbance_order_independence D5/S3/ConceptDynamics/Faithfulness/FaithfulObservationCommutationCriterion.faithful_observation_commutation_criterion D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation"}
In the Lean 4 kernel, the following four theorems hold regarding cross-perspective commutation and order-sensitive revision:

1. **Commutation of Successive Descriptive Announcements (`descriptive_announcement_commutation`)**: Conditioning an admitted state set $A \subseteq X$ successively by two descriptive predicates $P, Q \subseteq X$ commutes in order:
   $$\operatorname{descriptiveCondition}\big(Q,\; \operatorname{descriptiveCondition}(P, A)\big) = \operatorname{descriptiveCondition}\big(P,\; \operatorname{descriptiveCondition}(Q, A)\big).$$
2. **Order Independence Under Mutual Nondisturbance (`mutual_nondisturbance_order_independence`)**: If two updates $u_1, u_2 : X \to X$ and two observations $q_1, q_2$ satisfy mutual nondisturbance (each update preserving the other observation's readout), then the ordered joint readouts collected in the $1 \to 2$ order and in the $2 \to 1$ order coincide; if $u_1$ and $u_2$ also commute as state maps, the paired state outputs agree pointwise.
3. **Faithful Observation Criterion for Update Commutation (`faithful_observation_commutation_criterion`)**: If a multi-coordinate joint readout $Q = \{q_i\}_{i \in I}$ is injective (faithful observation, `Function.Injective`) and every coordinate $q_i$ observes two updates $u_1, u_2$ equally in either order ($\forall i, x,\; q_i(u_1(u_2(x))) = q_i(u_2(u_1(x)))$), then the updates commute as functions on the state space ($u_1 \circ u_2 = u_2 \circ u_1$).
4. **Noncommutation of Reset-on-Conflict Revision on Three States (`revision_conflict_noncommutation`)**: Define the revision operator $\operatorname{Rev}_P(A) := A \cap P$ if $A \cap P$ is nonempty, and $\operatorname{Rev}_P(A) := P$ otherwise (the state resets to the evidence when the two conflict). On the three-state space $\operatorname{Fin} 3 = \{0, 1, 2\}$ take $A = \{0\}$, $P = \{1, 2\}$, $Q = \{0, 1\}$. Then $\operatorname{Rev}_P(A) = P$, $\operatorname{Rev}_Q(A) = A$, and
   $$\operatorname{Rev}_Q(\operatorname{Rev}_P(A)) = \{1\} \;\ne\; \{1, 2\} = \operatorname{Rev}_P(\operatorname{Rev}_Q(A)),$$
   so reset-on-conflict revisions do not commute.
:::

::: {.proof}
1. In `DescriptiveAnnouncementCommutation.lean`, unfolding $\operatorname{descriptiveCondition}$ reduces both sides to set intersections $(A \cap P) \cap Q$ and $(A \cap Q) \cap P$, which are equal by associativity and commutativity of $\cap$.
2. In `MutualNondisturbanceOrderIndependence.lean`, the ordered joint readout in order $1 \to 2$ is $(q_1(u_1(x)),\; q_2(u_2(u_1(x))))$ and in order $2 \to 1$ is $(q_1(u_1(u_2(x))),\; q_2(u_2(x)))$; mutual nondisturbance equates both components.
3. In `FaithfulObservationCommutationCriterion.lean`, coordinatewise agreement implies $Q(u_1(u_2(x))) = Q(u_2(u_1(x)))$ for every $x \in X$, and injectivity of $Q$ cancels $Q$ to yield $u_1(u_2(x)) = u_2(u_1(x))$.
4. In `RevisionConflictNoncommutation.lean`, evaluation on the three-element type proceeds pointwise: $A \cap P = \varnothing$, so $\operatorname{Rev}_P(A) = P = \{1, 2\}$; $A \cap Q = \{0\}$ is nonempty, so $\operatorname{Rev}_Q(A) = \{0\}$; then $\{1, 2\} \cap \{0, 1\} = \{1\}$ is nonempty, giving $\operatorname{Rev}_Q(\operatorname{Rev}_P(A)) = \{1\}$, while $\{0\} \cap \{1, 2\} = \varnothing$ gives $\operatorname{Rev}_P(\operatorname{Rev}_Q(A)) = \{1, 2\}$. The two sets differ at the element $2$. The full proof is checked by the Lean kernel.
:::

---

## 2.2.5 Finite Audit of Non-Bijective "Pivot of Dao" Bi-Interpretation and Three-State Revision Noncommutation

We now verify Theorem [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation] and Theorem [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation] by explicit hand calculations on four-state and three-state spaces.

::: {.example #ex-oph-ch02-s02-daoshu-biinterpretation-and-three-state-noncommutation title="Non-Bijective 'Pivot of Dao' Target Bi-Interpretation on {0,1}² and Three-State Revision Order Divergence on Fin 3"}
**Part I: Target-Relative Bi-Interpretation Without Bijectivity on $X = Y = \{0, 1\}^2$ (Theorem [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation], clause (2)).**
Suppose School A and School B both model a four-state domain $X = Y = \{0, 1\}^2 = \{(0,0), (0,1), (1,0), (1,1)\}$, where the first bit $b_1 \in \{0, 1\}$ encodes the shared substantive target question ($t_X(b_1, b_2) = t_Y(b_1, b_2) = b_1$ and $q_X(b_1, b_2) = q_Y(b_1, b_2) = b_1$) while the second bit $b_2 \in \{0, 1\}$ records school-specific rhetorical framing. Define the cross-perspective translations $\Phi : X \to Y$ and $\Psi : Y \to X$ by
$$\Phi(b_1, b_2) := (b_1, 0), \qquad \Psi(b_1, b_2) := (b_1, 1).$$
Evaluating the round-trip composites and target recovery across all 4 states gives:

| Underlying State $(b_1, b_2)$ | Translation $\Phi(b_1,b_2)$ | Round-Trip $(\Psi \circ \Phi)(b_1,b_2)$ | Translation $\Psi(b_1,b_2)$ | Round-Trip $(\Phi \circ \Psi)(b_1,b_2)$ | Lossless Target Recovery $t_Y(\Phi(s)) = t_X(s)$? |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(0, 0)$ | $(0, 0)$ | $(0, 1) \ne (0, 0)$ | $(0, 1)$ | $(0, 0)$ | **Yes** ($t_Y(0,0) = 0 = t_X(0,0)$) |
| $(0, 1)$ | $(0, 0)$ | $(0, 1)$ | $(0, 1)$ | $(0, 0) \ne (0, 1)$ | **Yes** ($t_Y(0,0) = 0 = t_X(0,1)$) |
| $(1, 0)$ | $(1, 0)$ | $(1, 1) \ne (1, 0)$ | $(1, 1)$ | $(1, 0)$ | **Yes** ($t_Y(1,0) = 1 = t_X(1,0)$) |
| $(1, 1)$ | $(1, 0)$ | $(1, 1)$ | $(1, 1)$ | $(1, 0) \ne (1, 1)$ | **Yes** ($t_Y(1,0) = 1 = t_X(1,1)$) |

Notice that $\operatorname{Im}(\Phi) = \{(0,0), (1,0)\}$ has only 2 elements (so $\Phi$ is neither injective nor surjective) and $\Psi \circ \Phi \ne \operatorname{id}_X$, yet because both quotient kernels lock onto the first bit $b_1$, target answerability transports with $100\%$ fidelity in both directions—confirming `target_relative_biinterpretation_transports_answerability`.

**Part II: Commuting Descriptive Announcements Versus Non-Commuting Conflicting Revisions on $\operatorname{Fin} 3 = \{0, 1, 2\}$ (Theorem [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation]).**
On $X = \{0, 1, 2\}$ starting from $S_0 = \{0, 1\}$, compare:

1. **Pure Descriptive Conditioning (`descriptive_announcement_commutation`)**: With $P = \{1, 2\}$ and $Q = \{0, 1\}$, conditioning in either order yields the exact same survivor set:
   $$(S_0 \cap P) \cap Q = (\{0, 1\} \cap \{1, 2\}) \cap \{0, 1\} = \{1\} \cap \{0, 1\} = \{1\} = (S_0 \cap Q) \cap P.$$
2. **Reset-on-Conflict Belief Revision (`revision_conflict_noncommutation`)**: The revision operator intersects with the evidence when the intersection is nonempty and otherwise resets to the evidence: $\operatorname{Rev}_P(B) := B \cap P$ or $P$. Starting from the same $S_0 = \{0, 1\}$, both orders give $\{1\}$: $\operatorname{Rev}_Q(\operatorname{Rev}_P(S_0)) = \operatorname{Rev}_Q(\{1\}) = \{1\}$ and $\operatorname{Rev}_P(\operatorname{Rev}_Q(S_0)) = \operatorname{Rev}_P(\{0, 1\}) = \{1\}$, because no conflict ever arises and revision behaves like conditioning. Start instead from $A = \{0\}$, which conflicts with $P$. Revising by $P$ first, $A \cap P = \varnothing$ triggers the reset $\operatorname{Rev}_P(A) = \{1, 2\}$, and then $\operatorname{Rev}_Q(\{1, 2\}) = \{1\}$. Revising by $Q$ first, $\operatorname{Rev}_Q(A) = \{0\}$, and the conflict with $P$ then resets it to $\operatorname{Rev}_P(\{0\}) = \{1, 2\}$. The outcomes $\{1\} \ne \{1, 2\}$ diverge, which is exactly the statement of `revision_conflict_noncommutation`: order sensitivity appears only when a conflict triggers a reset.
:::

---

## 2.2.6 Comparative Philosophical Remark: Zhuangzi's "Pivot of Dao" (*Daoshu*), Guo Xiang's Commentary, and Commutation Invariants

::: {.remark #rem-oph-ch02-s02-zhuangzi-daoshu-guo-xiang-and-perspectival-invariance title="Zhuangzi's 'Pivot of Dao' and 'Walking Two Roads' (Liang Xing), Guo Xiang's Commentary, and Perspectival Commutation"}
The three theorem blocks of this section provide exact formal coordinates for the central concepts of Zhuangzi's *Qiwulun* and Guo Xiang's (c. 252–312 CE) classical commentary (*Zhuangzi Zhu*):

1. **"That Arises Out of This" (*Bishi Fangsheng*) and Plural Concept-Relative Identity (`relative_complement_new_region` and `identity_theories_can_disagree_on_distinct_propositions`)**: Commenting on the *Qiwulun*, Guo Xiang writes: "Because things are partial, each fails to see what the other sees and knows only what it knows itself; knowing only what it knows, it takes itself as right ('this'), and failing to see what the other sees, what the other affirms is what I deny ('that')." Theorem [@thm-oph-ch02-s02-relative-negation-increment-and-plural-identity] displays the exact formal anatomy of this phenomenon: every perspective $q$ induces a genuine equivalence relation $\equiv_q$ (`concept_identity_equivalence`) that is strictly coarser than absolute state equality (`concept_identity_strictly_coarser_than_equality`), allowing distinct perspectives $q_1, q_2$ to render opposite identity verdicts on the same pair of states (`identity_theories_can_disagree_on_distinct_propositions`), while every horizon expansion from $U_{\mathrm{old}}$ to $U_{\mathrm{new}}$ shifts the relative opposite "that / not-$P$" by the exact increment $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$ (`relative_complement_new_region`).
2. **"Where Neither That Nor This Finds Its Fixed Opposite Is Called the Pivot of Dao" (*Daoshu*) and Non-Bijective Bi-Interpretation (`target_relative_biinterpretation_transports_answerability`)**: Theorem [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation] demonstrates that Zhuangzi's equalization of perspectives is not a relativistic collapse into indistinctness, but the mastery of **quotient descent $\pi_{\mathrm{fine} \to \mathrm{coarse}}$ and target-relative bi-interpretation $(\Phi, \Psi)$**. Stationed at the "center of the ring" (*huanzhong*), the sage responds to rival frameworks without forcing a superficial literal bijection ($\Psi \circ \Phi = \operatorname{id}$) across their auxiliary rhetorical coordinates ($b_2$), preserving instead the shared target quotient fiber across perspectives.
3. **The Boundary of Commutation: Mutually Nondisturbing Perspectives Versus Order-Sensitive Revisions**: Finally, Theorem [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation] demarcates the exact scope of order-independent perspective switching ("walking two roads," *liang xing*): whenever two perspectives perform descriptive conditioning (`descriptive_announcement_commutation`) or observe through mutually nondisturbing channels (`mutual_nondisturbance_order_independence`), their order of application is completely interchangeable (and under faithful joint observation guarantees functional commutation `faithful_observation_commutation_criterion`); yet when sequential belief revisions trigger conflict fallbacks (`revision_conflict_noncommutation`), the historical order of perspective shifts becomes an irreducible determinant of the outcome.

This completes Volume I on relational reference frames, the four-role epistemic nucleus, Laozi's Dao-name boundary, and Zhuangzi's perspectival commutation. In Volume II, we turn to **self-reference and dialectical synthesis**: what happens when a conceptual cut or evaluation catalog turns back upon itself, or when dynamical evolution (`FLOW`) tears open an intra-fiber contradiction that forces the conceptual system to repair itself?
:::
