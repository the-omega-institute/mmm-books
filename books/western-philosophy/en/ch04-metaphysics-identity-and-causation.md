# Chapter 4 Metaphysics, Identity, and Causation: Identity of Indiscernibles, Operational Ontology, Local Gluing, and Counterfactual Interventions

In the first three chapters, we proceeded from formal logical calculi and diagonal negation ([Chapter 1](ch01-logic-and-foundations.md)) through epistemic fibers, bounded rationality, and belief revision ([Chapter 2](ch02-epistemology-and-belief-revision.md)) to naming graphs, the hermeneutic circle, and definition escape ([Chapter 3](ch03-language-reference-and-interpretation.md)). Once language and cognition turn toward the structure of reality itself, the oldest core discipline of Western philosophy—**metaphysics**—comes into view: What makes two occurrences the "same entity"? Which entities does a scientific or philosophical theory commit itself to? When can locally compatible fragments be glued into a single coherent world? And by what right do we distinguish genuine causal production from mere temporal succession?

This chapter integrates four central traditions of analytic metaphysics within a unified concept-dynamics and structural-causal framework:

- First, Gottfried Wilhelm Leibniz's dual principles of identity, Derek Parfit's branching personal-identity puzzle, and non-reductionist multi-layer ontology;
- Second, W. V. O. Quine's criterion of ontological commitment, operational ontology under expanding action repertoires, bundle-theoretic dependent fiber decomposition, and local-to-global sheaf-gluing obstructions in mereology;
- Third, David Hume's regularity account of constant conjunction versus Immanuel Kant's Second Analogy of Experience;
- Fourth, David Lewis's counterfactual theory of causation, Judea Pearl's three-level causal hierarchy (Observation, Intervention, Counterfactual), and James Woodward's manipulationist account of surgical interventions and experimental quotients.

## 4.1 Leibniz's Laws of Identity, Parfit's Branching Obstruction, and Multi-Layer Non-Reductionism

In his *Discourse on Metaphysics* (§9) and his correspondence with Samuel Clarke, Leibniz articulated two principles whose logical standing differs sharply:

1. **The Indiscernibility of Identicals**: If $x = y$, then for every property readout $q$, one has $q(x) = q(y)$;
2. **The Identity of Indiscernibles**: If two objects agree under every readout in a chosen family of properties, then they are numerically identical ($x = y$).

In type theory, given a state carrier $X$ and a concept readout map $q : X \to C$, **identity relative to the concept $q$** is the binary relation:

$$
\mathrm{ConceptIdentity}(q)(x,y) :\Longleftrightarrow q(x) = q(y).
$$

Because equality on $C$ is reflexive, symmetric, and transitive, $\mathrm{ConceptIdentity}(q)$ is always a valid equivalence relation on $X$. However, unless the readout family is jointly injective on $X$, concept-relative identity is strictly coarser than numerical equality. Even on the two-element type $\mathrm{Bool}$, the trivial readout $q : \mathrm{Bool} \to \mathrm{Unit}$ renders $\mathrm{false}$ and $\mathrm{true}$ indiscernible while $x \neq y$. This provides a clean type-theoretic model for Max Black's (1952) famous symmetric universe of two iron spheres: when a concept readout records only qualitatively symmetric relational predicates, two numerically distinct particulars inhabit the same concept fiber.

This structural distinction clarifies contemporary debates over **diachronic persistence** and **personal identity**. In *Reasons and Persons* (1984), Derek Parfit used split-brain hemisphere-transplant thought experiments to argue that psychological continuity can branch from one predecessor state $x$ into two distinct successor states $y \neq z$. While a continuity relation can relate $x$ to both $y$ and $z$, **strict numerical identity cannot branch**:

$$
y \neq z \implies \neg(y = x \land z = x).
$$

Whenever $y = x$ and $z = x$ hold simultaneously, symmetry and transitivity of equality immediately force $y = z$, contradicting $y \neq z$. Parfit's conclusion that "what matters in survival is not numerical identity, but psychological continuity and connectedness (Relation R)" corresponds formally to replacing single-valued equality by a branching relation or quotient projection.

The same argument strikes the memory criterion in John Locke's *Essay Concerning Human Understanding* (second edition, 1694, Book II, Chapter 27): "as far as this consciousness can be extended backwards to any past action or thought, so far reaches the identity of that person." Bernard Williams's reduplication argument (1956) observes that memory inheritance logically allows two successors to inherit the memories of one predecessor equally well, so it cannot define identity. The mathematical skeleton of the argument needs only the right uniqueness of a relation:

::: {#thm-wphil-ch04-branching-memory-not-identity .theorem lean="D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_not_right_unique" title="A Branching Memory-Inheritance Relation Is Not Numerical Identity"}
Let $M$ be any binary relation on a type $\mathrm{Person}$ (read $M(a, b)$ as "$b$ inherits the memories of $a$"). Say that $M$ **allows branching** if there are $x, y, z$ with $M(x, y)$, $M(x, z)$, and $y \neq z$. If $M$ allows branching, then:

1. **Memory inheritance does not coincide with numerical identity** (`branching_memory_is_not_equality`): $\neg\big(\forall a, b,\ M(a, b) \leftrightarrow a = b\big)$;
2. **Memory inheritance is not right unique** (`branching_not_right_unique`): it is not the case that $M(a, b) \land M(a, c) \implies b = c$ for all $a, b, c$.
:::

::: {.proof}
For Clause 2, apply right uniqueness to the branching witness to get $y = z$, contradicting $y \neq z$. For Clause 1, if $M$ coincided with equality, then $M(a, b)$ and $M(a, c)$ would give $a = b$ and $a = c$, hence $b = c$; so $M$ would be right unique, contradicting Clause 2. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-wphil-ch04-branching-memory-not-identity] denies only that memory inheritance *is* identity. It does not deny that memory inheritance can serve as evidence of identity, nor that psychological continuity is, as Parfit held, "what matters"; those two points belong to philosophical interpretation (`MODEL`), not to the conclusion of this theorem.

Similarly, in debates over inter-level reduction between fundamental physics and the special sciences (Hilary Putnam's and Jerry Fodor's multiple realizability arguments), if the projection $p : S_j \to S_i$ from a higher-level state space $S_j$ to a lower-level readout space $S_i$ is non-injective (reflecting multiple realizability within merged fibers), then $p$ admits no left inverse $r : S_i \to S_j$ satisfying $r \circ p = \mathrm{id}_{S_j}$. Moreover, over any normative codomain $\mathrm{Norm}$ containing two distinct values $n_1 \neq n_2$, there exist distinct maps $q_1 \neq q_2 : S_j \to \mathrm{Norm}$ that are each constant on every fiber of $p$.

## 4.2 Quine's Operational Ontology, Dependent Fiber Bundles, and Local Gluing Obstructions

In *On What There Is* (1948), Quine famously declared that "to be is to be the value of a bound variable," pairing that criterion in *Ontological Relativity* (1969) with the maxim "no entity without identity." When a theory individuates states not merely by passive observation $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$ but by their responses to an allowed repertoire of actions $A \subseteq \mathrm{Action}$ under a transition map $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$, **operational indistinguishability** identifies $s_1$ and $s_2$ whenever $\mathrm{observe}(\mathrm{act}(a, s_1)) = \mathrm{observe}(\mathrm{act}(a, s_2))$ for all $a \in A$. Expanding the experimental repertoire from $A_0$ to $A_1 \supseteq A_0$ monotonically shrinks the indistinguishability relation: every pair of formerly indistinguishable states that yields distinct outputs under some newly admitted action $a \in A_1 \setminus A_0$ is carved apart in the expanded ontology.

At the same time, the classical debate between **substratum theory** (John Locke's bare particular underlying qualities) and **bundle theory** (Hume and Bertrand Russell's view that particulars are complexes of compresent properties) receives an exact dependent-type decomposition. Given a concept readout $q : X \to B$, the **concept fiber** $\mathrm{ConceptFiber}(q, b) := \{x : X \mid q(x) = b\}$ over a property bundle $b \in B$ collects all concrete bearers instantiating $b$, and the total carrier $X$ is canonically equivalent to the dependent sum ($\Sigma$-type):

$$
X \simeq \sum_{b : B} \mathrm{ConceptFiber}(q, b), \qquad x \longmapsto \langle q(x), \langle x, \mathrm{rfl}\rangle \rangle.
$$

A bundle of observed properties uniquely individuates an entity if and only if every realized fiber is a singleton; whenever a fiber contains multiple elements, it measures the exact intra-bundle residue of realization.

Finally, in **mereology** (the metaphysics of part and whole), we ask when local descriptions or pairwise laws over subsystems assemble into a coherent global state. When a presheaf over a topological cover satisfies the sheaf condition, local sections that agree on overlaps glue to a unique global section. In general constraint systems, however, **pairwise marginal compatibility of local laws does not guarantee the existence of a global state**. As formalized below and calculated by hand in Section 4.3, three Boolean variables governed by two local equality laws and one local disequality law agree identically on all single-variable marginal projections, yet their cyclic frustration blocks any global world assignment.

::: {#def-wphil-ch04-relative-identity-and-scm-hierarchy .definition title="Concept-Relative Identity, Operational Indistinguishability, and the Boolean SCM Causal Hierarchy"}
Let $X$ and $C$ be types and let $q : X \to C$ be a concept readout map.

1. **Concept-Relative Identity and Dependent Fibers**: Define the binary relation $\mathrm{ConceptIdentity}(q)(x,y) :\Longleftrightarrow q(x) = q(y)$. For each base point $b : C$, the dependent concept fiber over $b$ is the subtype $\mathrm{ConceptFiber}(q,b) := \{x : X // q(x) = b\}$.
2. **Operational Indistinguishability**: Given an allowed action set $A \subseteq \mathrm{Action}$, a transition map $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$, and an observation map $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$, define:

   $$
   \mathrm{actionIndistinguishability}(A, \mathrm{act}, \mathrm{observe}) := \{(s_1, s_2) : \mathrm{State} \times \mathrm{State} \mid \forall a \in A,\ \mathrm{observe}(\mathrm{act}(a, s_1)) = \mathrm{observe}(\mathrm{act}(a, s_2))\}.
   $$

3. **Deterministic Boolean Structural Causal Models (`DeterministicBoolSCM`) and Pearl's Three-Level Operators**: A deterministic Boolean structural causal model $M$ is specified by an outcome response function $M.\mathrm{outcome} : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Bool}$ taking an exogenous unit $u \in \mathrm{Bool}$ and an imposed treatment $x \in \mathrm{Bool}$. On $M$, define three causal layers:
   - **Counterfactual layer** $\mathrm{CF}(M)(u, x_{\mathrm{fact}}, x_{\mathrm{alt}}) := M.\mathrm{outcome}(u, x_{\mathrm{alt}})$, recording the unit-level counterfactual outcome for exogenous unit $u$ under alternate treatment $x_{\mathrm{alt}}$;
   - **Interventional layer** $\mathrm{Int}(M)(x, y) := \mathbb{I}[M.\mathrm{outcome}(\mathrm{false}, x) = y] + \mathbb{I}[M.\mathrm{outcome}(\mathrm{true}, x) = y] \in \{0,1,2\}$, recording the population outcome counts across the two exogenous units under the surgical intervention $do(X = x)$;
   - **Observational layer** $\mathrm{Obs}(M)(y) := \mathrm{Int}(M)(\mathrm{false}, y)$, recording the observable outcome marginal at the factual baseline regime $X = \mathrm{false}$.
:::

::: {#thm-wphil-ch04-identity-operational-ontology-and-gluing .theorem lean="D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/StrictIdentityBranchImpossibility.strict_identity_branch_impossible D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishability.action_expansion_shrinks_indistinguishability D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law D5/S3/ConceptDynamics/Fibers/CanonicalDependentFiberEquivalence.whole_dependent_fiber_form D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state" title="Relative Identity, Branching Impossibility, Operational Ontology Contraction, and Local Gluing Obstruction"}
For metaphysical identity, inter-level reduction, operational ontology, and local-to-global gluing, the following eight propositions hold:

1. **Equivalence and Strict Coarseness of Concept-Relative Identity (`concept_identity_equivalence`, `concept_identity_strictly_coarser_than_equality`)**: For any $q : X \to C$, $\mathrm{ConceptIdentity}(q)$ is an equivalence relation on $X$; numerical equality entails agreement under every concept ($x = y \implies \mathrm{ConceptIdentity}(q)(x,y)$), whereas there exist $q : \mathrm{Bool} \to \mathrm{Unit}$ and $x \neq y$ satisfying $\mathrm{ConceptIdentity}(q)(x,y)$.
2. **Impossibility of Branching Strict Identity (`strict_identity_branch_impossible`)**: In any carrier type $\mathrm{Carrier}$, if two successor states are distinct ($y \neq z$), then $\neg(y = x \land z = x)$.
3. **Irrecoverability and Normative Divergence under Non-Injective Layer Projections (`noninjective_layer_cannot_recover`)**: If an inter-level projection $p : S_j \to S_i$ is not injective, then no left inverse $r : S_i \to S_j$ satisfies $\mathrm{LeftInverse}(r, p)$; furthermore, given any two distinct values $n_1 \neq n_2$ in $\mathrm{Norm}$, there exist fiber-constant maps $q_1, q_2 : S_j \to \mathrm{Norm}$ across $p$ with $q_1 \neq q_2$.
4. **Action-Expansion Indistinguishability Contraction Law (`action_expansion_shrinks_indistinguishability`, `action_expansion_indistinguishability_law`)**: Whenever $A_0 \subseteq A_1$, $\mathrm{actionIndistinguishability}(A_1, \mathrm{act}, \mathrm{observe}) \subseteq \mathrm{actionIndistinguishability}(A_0, \mathrm{act}, \mathrm{observe})$; any state pair separated by a newly allowed action $a \in A_1 \setminus A_0$ is removed from the expanded indistinguishability relation, and an explicit Boolean witness shrinks the relation strictly when expanding from the empty action set to a singleton action.
5. **Canonical Dependent Fiber Equivalence (`whole_dependent_fiber_form`)**: For any concept $q : X \to B$, the canonical equivalence $\mathrm{canonicalDependentFiberEquiv}(q) : X \simeq \sum_{b:B} \mathrm{ConceptFiber}(q,b)$ maps each $x$ to $\langle q(x), \langle x, \mathrm{rfl}\rangle \rangle$, and its inverse recovers the underlying bearer $z.2.1$.
6. **Global State Obstruction for Marginally Compatible Local Laws (`compatible_local_laws_can_lack_global_state`)**: Let $\mathrm{sameLaw} := \{(a,b) \in \mathrm{Bool}^2 \mid a = b\}$ and $\mathrm{differentLaw} := \{(a,b) \in \mathrm{Bool}^2 \mid a \neq b\}$. Although their first- and second-coordinate projection images all coincide with $\{\mathrm{false}, \mathrm{true}\}$, no global state $(a,b,c) \in \mathrm{Bool}^3$ satisfies $(a,b) \in \mathrm{sameLaw}$, $(b,c) \in \mathrm{sameLaw}$, and $(a,c) \in \mathrm{differentLaw}$ simultaneously.
:::

::: proof
Item 1 follows from the reflexivity, symmetry, and transitivity of equality together with the explicit witness $\mathrm{false} \neq \mathrm{true}$ under $\mathrm{Bool} \to \mathrm{Unit}$. In Item 2, $y = x$ and $z = x$ yield $y = z$ by transitivity, contradicting $y \neq z$. In Item 3, any map admitting a left inverse is injective, so $\neg \mathrm{Injective}(p)$ rules out a left inverse, while the constant maps $q_1 \equiv n_1$ and $q_2 \equiv n_2$ are trivially fiber-constant and distinct. Item 4 follows by restricting universal quantification along $A_0 \subseteq A_1$ and checking output inequality at $a \in A_1 \setminus A_0$. Item 5 holds by definitional $\Sigma$-type projections. In Item 6, $(a,b) \in \mathrm{sameLaw}$ and $(b,c) \in \mathrm{sameLaw}$ imply $a = b = c$, contradicting $a \neq c$. The full proof is checked by the Lean kernel.
:::

## 4.3 Hume and Kant on Causal Order, Lewisian Counterfactuals, and the Pearl–Woodward Hierarchy

In Section VII of *An Enquiry Concerning Human Understanding*, David Hume argued that sensory experience presents only constant conjunction and regular succession among events, never an observable tie of "necessary connection"; passive observation within a fixed regime cannot by itself determine what would happen under an unexperienced regime. In the Second Analogy of Experience of the *Critique of Pure Reason* (A189/B232), Immanuel Kant replied that distinguishing objective temporal succession from an arbitrary subjective sequence of perceptions presupposes rule-governed causal determination.

Both insights find exact formal expression in our theorem package:

- On the one hand, **the observational kernel is strictly coarser than the interventional kernel** (`observation_kernel_strictness_witness`), exhibiting two models $M, N$ that agree completely in the observed factual regime ($\mathrm{Obs}(M) = \mathrm{Obs}(N)$) yet diverge under active intervention ($\mathrm{Int}(M) \neq \mathrm{Int}(N)$);
- On the other hand, once a finite structural causal model is equipped with a parent-before-child topological ordering certificate (`parent_ordered_structure_evaluation_semantics`), every exogenous state and surgical intervention uniquely determines the evaluated world state.

::: {.film src="seeing-doing-imagining"}
Animation: two units, one switch, four Boolean outcome tables: model A (the outcome is always false) and model B (the outcome copies the switch) agree when observed at the factual setting $X = \mathrm{false}$ but split under intervention; model C ($Y = u$) and model D (the switch flips the unit's value) give one false and one true under every intervention, yet split on the counterfactual for the unit $u = \mathrm{false}$; across all $16$ Boolean models the counterfactual, interventional and observational layers have $16$, $9$ and $3$ classes ([@thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions]).
:::

In late twentieth-century philosophy and artificial intelligence, David Lewis's *Causation* (1973) analyzed causal dependence through counterfactual conditionals across possible worlds, Judea Pearl's *Causality* (2000) stratified causal reasoning into the three-level **Causal Hierarchy** (Observation $\preceq$ Intervention $\preceq$ Counterfactual), and James Woodward's *Making Things Happen* (2003) characterized causal explanation through surgical interventions and invariant experimental quotients. The following theorem establishes the strict three-level hierarchy, the fiber-constancy criterion for counterfactual identifiability, and the universal property of Woodward's experimental quotient.

::: {#thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions .theorem lean="D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_kernel_strictness_witness D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain D5/S3/ConceptDynamics/Causal/ParentOrderedStructuralEvaluationSemantics.parent_ordered_structure_evaluation_semantics D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation.intervention_strictly_weaker_than_counterfactual D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber D5/S3/ConceptDynamics/Interventions/ExperimentalQuotientUniversality.experimental_quotient_universality" title="Pearl's Three-Level Causal Hierarchy, Parent-Ordered Evaluation, and Woodward's Experimental Quotient Universality"}
For structural causal models, counterfactual identifiability, and experimental quotients, the following four statements hold:

1. **Strict Refinement Chain of the Three-Level Causal Hierarchy (`observation_kernel_strictness_witness`, `intervention_strictly_weaker_than_counterfactual`, `observation_intervention_counterfactual_chain`)**: On `DeterministicBoolSCM`, equality kernels obey the one-way refinement chain:

   $$
   (\mathrm{CF}(M) = \mathrm{CF}(N)) \implies (\mathrm{Int}(M) = \mathrm{Int}(N)) \implies (\mathrm{Obs}(M) = \mathrm{Obs}(N)),
   $$

   and both converse implications fail: there exist models $M, N$ with $\mathrm{Obs}(M) = \mathrm{Obs}(N)$ and $\mathrm{Int}(M) \neq \mathrm{Int}(N)$, and there exist models $M, N$ with $\mathrm{Int}(M) = \mathrm{Int}(N)$ and $\mathrm{CF}(M) \neq \mathrm{CF}(N)$.
2. **Unique Evaluation under Parent-Ordered Structural Semantics (`parent_ordered_structure_evaluation_semantics`)**: In any finite deterministic structural model equipped with a parent-before-child topological ordering certificate $\mathrm{TopologicalOrder}(\mathrm{model})$, every surgical intervention set $\mathrm{intervention} \subseteq \mathrm{Fin}\,n$, assigned value vector $\mathrm{assigned} : \mathrm{Fin}\,n \to X$, and exogenous state $u : U$ admits a unique final state assignment $\mathrm{result} : \mathrm{Fin}\,n \to X$ satisfying $\mathrm{EvaluationWitness}$.
3. **Fiber-Constancy Criterion for Counterfactual Identifiability (`counterfactual_identifiable_iff_constant_on_fiber`)**: For any nonempty codomain $\mathrm{Value}$, marginal data map $\mathrm{marginals} : \mathrm{Coupling} \to \mathrm{Data}$, and counterfactual query $Q : \mathrm{Coupling} \to \mathrm{Value}$, $Q$ factors through the observable marginals ($\exists f : \mathrm{Data} \to \mathrm{Value},\ Q = f \circ \mathrm{marginals}$) if and only if $Q$ is constant on every marginal fiber:

   $$
   \forall c, c' : \mathrm{Coupling},\ \mathrm{marginals}(c) = \mathrm{marginals}(c') \implies Q(c) = Q(c').
   $$

4. **Universal Property of Woodward's Experimental Quotient (`experimental_quotient_universality`)**: Given an intervention action $\mathrm{intervene} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ and an observation map $\mathrm{observe} : \mathrm{State} \to \mathrm{Observation}$, the trace $\mathrm{experimentTrace}$ of every finite action sequence $\mathrm{actions} : \mathrm{List}\,\mathrm{Action}$ factors uniquely through the empirical equivalence quotient $\mathrm{EmpiricalQuotient}$; moreover, any target quantity $\mathrm{target} : \mathrm{State} \to \mathrm{Target}$ descends uniquely to that quotient if and only if $\mathrm{target}(x) = \mathrm{target}(y)$ for every pair of states $x, y$ sharing identical traces under all finite intervention sequences.
:::

::: proof
In Item 1, pointwise equality $\mathrm{CF}(M) = \mathrm{CF}(N)$ sums across the two exogenous units to yield $\mathrm{Int}(M) = \mathrm{Int}(N)$, and evaluating at the baseline treatment $X = \mathrm{false}$ yields $\mathrm{Obs}(M) = \mathrm{Obs}(N)$. The observation-versus-intervention witness compares the constant-false model $M_{\mathrm{const}}(u,x) = \mathrm{false}$ with the treatment-copying model $M_{\mathrm{treat}}(u,x) = x$, which agree at $x = \mathrm{false}$ but diverge at $x = \mathrm{true}$. The intervention-versus-counterfactual witness compares the no-effect model $M_{\mathrm{no}}(u,x) = u$ with the treatment-flipping model $M_{\mathrm{flip}}(u,x) = \text{if } x \text{ then } \neg u \text{ else } u$. Item 2 follows by induction along the topological order, since intervened nodes take $\mathrm{assigned}(v)$ and non-intervened nodes depend only on already evaluated parents and $u$. Item 3 follows from quotient factorization extended by a constant outside the image of $\mathrm{marginals}$. Item 4 follows from the universal property of `Quotient.lift`. The full proof is checked by the Lean kernel.
:::

::: {#ex-wphil-ch04-gluing-frustration-and-counterfactual-separation .example title="Hand Calculation of the 3-Variable Frustration Cycle and the Intervention-Counterfactual Separation"}
We verify the gluing obstruction of Theorem [@thm-wphil-ch04-identity-operational-ontology-and-gluing] and the counterfactual separation of Theorem [@thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions] by explicit finite calculation:

1. **The 3-Variable Boolean Frustration Cycle**:
   Consider three Boolean coordinates $(x, y, z) \in \mathrm{Bool}^3$ constrained by three pairwise local laws:

   $$
   R_{xy} = \{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}, \quad R_{yz} = \{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}, \quad R_{xz} = \{(\mathrm{false},\mathrm{true}), (\mathrm{true},\mathrm{false})\}.
   $$

   Projecting onto each shared single-variable overlap gives:
   - On coordinate $x$: $\pi_1(R_{xy}) = \{\mathrm{false}, \mathrm{true}\} = \pi_1(R_{xz})$;
   - On coordinate $y$: $\pi_2(R_{xy}) = \{\mathrm{false}, \mathrm{true}\} = \pi_1(R_{yz})$;
   - On coordinate $z$: $\pi_2(R_{yz}) = \{\mathrm{false}, \mathrm{true}\} = \pi_2(R_{xz})$.

   Every pairwise relation is nonempty and their single-variable marginal projections match identically on every overlap. Yet any putative global state $(x,y,z)$ would have to satisfy $x = y$ (from $R_{xy}$) and $y = z$ (from $R_{yz}$), which implies $x = z$, directly contradicting $(x,z) \in R_{xz}$ ($x \neq z$).
2. **Equal Interventional Marginals with Opposite Unit-Level Counterfactuals**:
   On the two-unit exogenous population $u \in \{\mathrm{false}, \mathrm{true}\}$, compare two structural causal models:
   - In the null-effect model $M_{\mathrm{no}}$, $Y(u,x) = u$ (treatment $X$ has no effect on either unit);
   - In the flipping model $M_{\mathrm{flip}}$, $Y(u,\mathrm{false}) = u$ and $Y(u,\mathrm{true}) = \neg u$ (treatment $X = \mathrm{true}$ inverts every unit's outcome).

   We compute the interventional count table $\mathrm{Int}(\cdot)(x,y)$ under $do(X = \mathrm{false})$ and $do(X = \mathrm{true})$:

   | Model and Intervention | Outcome at $u = \mathrm{false}$ | Outcome at $u = \mathrm{true}$ | Count $\mathrm{Int}(\cdot)(x, \mathrm{false})$ | Count $\mathrm{Int}(\cdot)(x, \mathrm{true})$ |
   | :--- | :---: | :---: | :---: | :---: |
   | $M_{\mathrm{no}}$, $do(X = \mathrm{false})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{flip}}$, $do(X = \mathrm{false})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{no}}$, $do(X = \mathrm{true})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{flip}}$, $do(X = \mathrm{true})$ | $\mathrm{true}$ | $\mathrm{false}$ | $1$ | $1$ |

   For every $(x,y) \in \mathrm{Bool}^2$, $\mathrm{Int}(M_{\mathrm{no}})(x,y) = \mathrm{Int}(M_{\mathrm{flip}})(x,y) = 1$: the two models have **identical population interventional distributions** under every possible surgical treatment! Yet for unit $u = \mathrm{false}$ under alternate treatment $x_{\mathrm{alt}} = \mathrm{true}$, their unit-level counterfactuals are opposite:

   $$
   \mathrm{CF}(M_{\mathrm{no}})(\mathrm{false}, \mathrm{false}, \mathrm{true}) = \mathrm{false} \neq \mathrm{true} = \mathrm{CF}(M_{\mathrm{flip}})(\mathrm{false}, \mathrm{false}, \mathrm{true}).
   $$

   Even an ideal randomized interventional trial (Level 2, $\mathrm{Int}$) cannot distinguish zero individual treatment effect from a treatment that helps half the units and harms the other half (Level 3, $\mathrm{CF}$) without cross-regime coupling assumptions.
:::

::: {#rem-wphil-ch04-leibniz-quine-hume-lewis-pearl-literature .remark title="Historical Literature Positioning and Formal Evidence Boundaries"}
This chapter connects Leibniz's *Discourse on Metaphysics* (1686), Hume's *Enquiry Concerning Human Understanding* (1748), Kant's *Critique of Pure Reason* (1781/1787), Quine's *From a Logical Point of View* (1953), Parfit's *Reasons and Persons* (1984), Lewis's *Causation* (1973), Pearl's *Causality* (2000), and Woodward's *Making Things Happen* (2003) to machine-checked Lean 4 theorems. Three formal evidence boundaries should be noted:

- First, `concept_identity_equivalence`, `concept_identity_strictly_coarser_than_equality`, and `strict_identity_branch_impossible` characterize conceptual identity under a given readout; they do not choose for the reader which readout is the true criterion of personal or substantial identity. Their axiom dependence follows the ledger at the end of the book, which marks unrecorded declarations "axiom dependence unknown" (see [Appendix A](appendix-a.md));
- Second, the topological order certificate `TopologicalOrder` in `parent_ordered_structure_evaluation_semantics` is an explicit structural hypothesis demonstrating how causal order secures unique evaluation within a model rather than an a priori deduction of Kantian categories from raw sensation;
- Third, the finite Boolean SCM witnesses in `observation_intervention_counterfactual_chain` rigorously refute universal reduction of interventions to passive observations or of unit-level counterfactuals to population intervention marginals, motivating our investigation of experimental identifiability and statistical sufficiency in [Chapter 5](ch05-philosophy-of-science-and-experiment.md).
:::

## 4.4 Subchapter Roadmap: From Joint Faithfulness and Sheaf Gluing to Surgical Interventions and Overdetermination Attribution

Building on the chapter's foundation in relative identity and the three-level causal hierarchy, the next two subchapters develop our formal analysis of **individuation, operational ontology, and mereological sheaf gluing** and of **Woodwardian surgical interventions, counterfactual opposition, and overdetermined causal attribution**:

- In **[4.1 Leibniz's Identity of Indiscernibles, Mereological Gluing, and Local-to-Global Obstructions](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md)**, we prove the threefold equivalence (TFAE) between Leibniz's Principle of the Identity of Indiscernibles, injectivity of the joint readout, and diagonal collapse of the joint equality kernel (Theorem [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae]), clarifying Max Black's symmetric two-sphere universe. We then contrast genuine action-repertoire expansion with duplicate action relabeling, proving that redundant action labels preserve the effective action-profile quotient up to bijection and leave its logarithmic capacity $\log_2 |X/{\sim}|$ invariant (Theorem [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance]), before establishing the sheaf-theoretic equivalence between global sections and the pairwise overlap equalizer alongside relational frustration obstructions (Theorem [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction]).
- In **[4.2 Woodward's Interventionism, Counterfactual Invariance, and Overdetermination Separation](ch04-s02-woodward-interventions-and-counterfactual-invariance.md)**, we prove hard surgical intervention effectiveness, the modular local replacement formula for soft interventions, recursive composition invariance under redundant assignments, and the carry-free characterization of macro-intervention descent (Theorem [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition]). We then establish that the stable and flip Boolean models share identical endogenous joint laws under every single-world intervention while exhibiting probability-one counterfactual opposition across treatments (Theorem [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence]), and conclude by proving two foundational impossibility theorems for causal attribution: Boolean endpoints omit the active cause under ordered preemption, and symmetric overdetermined events admit no permutation-equivariant single-culprit attribution rule (Theorem [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination]).
