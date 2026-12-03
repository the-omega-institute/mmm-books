# 6.2 Eschatological Identity Restoration, Teleological Closure of the Good, and Fourfold Scriptural Polysemy

In Section 6.1, we proved that scalar functional compensation is strictly weaker than biographical identity restoration and derived the exact injectivity criterion for trauma-residual rollback. As the culminating section of Volume III and of the six main chapters of this monograph, we now confront the final two structural summits of formal theology and comparative scriptural hermeneutics: **First, in eschatological restoration (*apokatastasis*) and resurrection theology, how does an indexed family of readouts recover singular personal identity beyond mere functional substitution or branching memory replication, while achieving the teleological closure of the highest good (*summum bonum*)? Second, in canonical hermeneutics, why can a single sacred text admit multiple internally stable fixed-point meanings across the fourfold senses of Scripture (*quadriga*), and what formal invariance and conservativity laws prevent this polysemy from collapsing into arbitrary subjectivism?**

The asymmetry of Section 6.1 can also be seen from the side of restoration: keep the harm, and use a repair that truly undoes it.

::: {.viz src="restoration-asymmetry" preset="restore" height="500"}
**Restore the identity, and the value follows.** Keep $X = \mathrm{Bool}$ and $\mathrm{harm} = \neg$, and change the repair to $\mathrm{repair} = \neg$: both individuals are swapped back, $\mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$ holds at both points, and the constant value comes back with them. Restoration implies compensation; with $\mathrm{repair} = \mathrm{id}$, only compensation holds.
:::

In the history of Christian eschatology—from Paul's account of continuity and transformation in the risen body in 1 Corinthians 15:42–54 ("It is sown in corruption; it is raised in incorruption"), through the patristic reflections of Origen (*De Principiis*) and Gregory of Nyssa (*De Anima et Resurrectione*) on cosmic restoration (*apokatastasis*), to Thomas Aquinas's rigorous defense (*Summa Theologiae*, Suppl. q. 79, a. 1–2) that resurrection restores the numerically identical individual (*identitas secundum numerum*) rather than fabricating a qualitatively similar replica—the central formal difficulty is twofold. Any single coarse conceptual readout is strictly coarser than ontological equality; moreover, any "memory inheritance" relation that permits branching (where one predecessor's memories are copied into two distinct successor agents) immediately violates the transitivity and uniqueness of numerical identity. At the same time, the philosophical and theological pursuit of the **highest good (*summum bonum*)** in Augustine (*De Civitate Dei* XIX), Aquinas (*ST* I-II, q. 1–5), and Immanuel Kant (*Critique of Practical Reason*, Dialectic)—the teleological union of moral fidelity and consummate flourishing—corresponds in concept dynamics to the **target closure operator** adjoining the canonical readout of the ultimate good to the baseline historical readout.

In scriptural hermeneutics, from Origen's threefold spiritual exegesis and John Cassian's classic analysis of the four senses of "Jerusalem" (*Conlationes* XIV.8) to Thomas Aquinas's programmatic codification (*ST* I, q. 1, a. 10) and Dante Alighieri's application (*Convivio* II.1; *Epistle to Cangrande* / *Epistle XIII*) of the **fourfold exegesis (*quadriga*)**—the literal/historical (*sensus litteralis*), allegorical/christological (*sensus allegoricus*), tropological/moral (*sensus tropologicus*), and anagogical/eschatological (*sensus anagogicus*) senses—alongside Zhiyi's Tiantai Buddhist doctrine of the four *siddhāntas* (mundane, individual, therapeutic, and ultimate modes of teaching in the *Fahua xuanyi*), canonical traditions explicitly affirm **regulated scriptural polysemy**. In this section, we unite ten axiom-free Lean 4 theorems to formalize multi-indexed identity restoration, teleological target closure, contextual fixed-point selection across the *quadriga*, the common-factor requirement for objective interpretation claims, and the definitional conservativity of spiritual commentary over the literal foundation.

---

## 6.2.1 Formal Definitions of Indexed Target Sufficiency, Branching Memory, Teleological Closure, and Fourfold Hermeneutic Contexts

To model eschatological identity restoration and fourfold canonical polysemy within a unified framework, we define four formal structures: first, an **indexed family of aspectual readouts** $\{q_i : X \to \mathrm{Output}_i\}_{i \in I}$ (capturing embodied trace, covenantal relation, volitional ledger, and divine remembrance) and its **joint readout** $\mathrm{jointReadout}(q)$; second, **concept-relative identity** $\mathrm{conceptIdentity}$, **branching memory inheritance relations** $M \subseteq X \times X$, and the **target closure** $\mathrm{targetClosure}(q_C, T)$ with respect to the highest good $T$; third, **context-relative interpretation fixed points** parameterized by $(\mathrm{text}, \mathrm{readerAdmission}, \mathrm{background}, \mathrm{evaluationGoal}, \mathrm{interpretationRule})$ together with **objective interpretation claims** carrying an invariant common factor; and fourth, **definitional conservativity** of an extended spiritual language $\mathrm{Extended}$ over a base literal language $\mathrm{Base}$ via embed-expand section laws, paired with the partition topology of semantic definition closure. We state these definitions below (see [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure]).

::: {.definition #def-rel-ch06-s02-indexed-restoration-quadriga-and-closure title="Indexed Identity Restoration, Branching Memory, Teleological Target Closure, Fourfold Hermeneutic Contexts, and Definitional Conservativity"}
In our formal model (**MODEL**) of eschatological restoration and fourfold scriptural hermeneutics, we define four structures in concept dynamics:

1. **Indexed Joint Readouts and Local Stability**: On an inhabited state space $X$, let $I$ be an index type and $\mathrm{readout} : \forall i \in I,\, X \to \mathrm{Output}(i)$ an indexed family of readouts with **joint readout** $\mathrm{jointReadout}(\mathrm{readout})(x) = (i \mapsto \mathrm{readout}(i, x))$. Relative to a restoration target $\mathrm{target} : X \to \mathrm{Target}$, the family is **locally stable** ($\mathrm{LocallyStable}(\mathrm{readout}, \mathrm{target})$) if agreement across all indices forces target equality:
   $$
   \mathrm{LocallyStable}(\mathrm{readout}, \mathrm{target}) \iff \bigl(\forall x, y \in X,\; (\forall i \in I,\; \mathrm{readout}(i, x) = \mathrm{readout}(i, y)) \implies \mathrm{target}(x) = \mathrm{target}(y)\bigr).
   $$
2. **Concept-Relative Identity, Branching Memory, and Target-Closure Equivalence**: For any concept $q : \mathrm{Concept}(X, B)$, **concept-relative identity** is the equivalence relation $\mathrm{conceptIdentity}(q)(x, y) \iff q(x) = q(y)$. A binary memory-inheritance relation $M : X \to X \to \mathrm{Prop}$ exhibits **branching memory** if some predecessor $x \in X$ relates to two distinct successors $y_1 \neq y_2$ via $M(x, y_1) \land M(x, y_2)$. For a baseline concept $q_C : \mathrm{Concept}(X, B)$ and teleological target $T : X \to Y$, the **target closure** is $\mathrm{targetClosure}(q_C, T) = \mathrm{conceptJoin}(q_C, \mathrm{canonicalTargetReadout}(T))$, and mutual refinement equivalence is denoted $\mathrm{ConceptEquivalent}(q_1, q_2)$.
3. **Fourfold Hermeneutic Context Parameters, Fixed Points, and Objective Common Factors**: An interpretation context $\mathrm{context} = (\mathrm{text}, \mathrm{readerAdmission}, \mathrm{background}, \mathrm{evaluationGoal}, \mathrm{interpretationRule})$ induces a **relative interpretation fixed point** at stage $n$ when $c_{n+1} \approx c_n$ and $\mathrm{interpret}(\mathrm{context}, c_{n+1}) = \mathrm{interpret}(\mathrm{context}, c_n)$. An **objective interpretation claim** ($\mathrm{ObjectiveInterpretationClaim}$) across contexts supplies contextual fixed meanings and a factor projection $\mathrm{factorMap}$ mapping every contextual fixed meaning to a shared invariant value $\mathrm{commonFactor}$.
4. **Definitional Conservativity over the Literal Foundation and Semantic Closure Topology**: Let $\mathrm{Base}$ be a literal base language (with predicate $\mathrm{axioms}$ and inference relation $\mathrm{rule}$) and $\mathrm{Extended}$ an extended spiritual/commentary language connected by $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$ and $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ satisfying the section law $\forall s \in \mathrm{Base},\, \mathrm{expand}(\mathrm{embed}(s)) = s$. For a family of readouts $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$, $\mathrm{DefinitionClosure}(\Gamma)$ denotes the closure adding all same-codomain readouts constant on the joint fibers of $\Gamma$, with induced topology $\mathrm{partitionTopology}$.

:::

---

## 6.2.2 Indexed Identity Restoration, Non-Identity of Branching Memory, and Teleological Closure Equivalence

Clauses (1) and (2) of [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure] formalize the classic patristic and Thomistic argument that eschatological resurrection must recover the numerically identical person rather than an aggregate substitute or a branched memory clone.

First, `concept_identity_strictly_coarser_than_equality` proves that while ontological equality ($x = y$) implies equality under any single concept readout ($q(x) = q(y)$), the converse fails (witnessed by $\mathrm{Bool} \to \mathrm{Unit}$). More decisively, against reductionist theories that equate personal identity with memory continuity alone, `branching_memory_is_not_equality` proves that **whenever a memory-inheritance relation $M$ relates a single predecessor $x$ to two distinct successors $y_1 \neq y_2$, $M$ cannot coincide with identity equality ($=$) across all pairs**.

How, then, is singular identity recovered across historical transformation? Theorem `indexed_target_sufficiency` proves that an indexed family of aspectual readouts $\{q_i\}_{i \in I}$ recovers the target identity $\mathrm{target}$ if and only if the family is **locally stable** (no two states with distinct targets agree on every index $i \in I$), which holds if and only if the joint defect relation $\mathrm{defectRelation}(\mathrm{jointReadout}(q), \mathrm{target})$ is empty. Complementarily, `target_closure_equivalent_iff_target_sufficient` establishes the exact role of **teleological closure with respect to the highest good (*summum bonum*)**: adjoining the canonical readout of the ultimate good $T$ to an earthly baseline readout $q_C$ leaves $q_C$ equivalent under mutual refinement if and only if $q_C$ is already target-sufficient for $T$. Whenever the earthly historical readout does not yet determine the highest good, forming the eschatological target closure strictly refines the baseline horizon (see [@thm-rel-ch06-s02-indexed-identity-and-memory-branching]).

::: {.theorem #thm-rel-ch06-s02-indexed-identity-and-memory-branching title="Indexed Target Sufficiency, Coarseness of Concept-Relative Identity, Non-Identity of Branching Memory, and Teleological Target-Closure Equivalence" lean="D5/S3/ConceptDynamics/Restoration/IndexedTargetSufficiency.indexed_target_sufficiency D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Completion/TargetClosureOperator.target_closure_equivalent_iff_target_sufficient"}
Within the identity and teleological closure framework of [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure], the following four theorems hold:

1. **Three-Way Equivalence of Indexed Target Sufficiency** (`indexed_target_sufficiency`): On an inhabited state space $X$, for any indexed readout family $\mathrm{readout} : \forall i \in I,\, X \to \mathrm{Output}(i)$ and target $\mathrm{target} : X \to \mathrm{Target}$ with $J = \mathrm{jointReadout}(\mathrm{readout})$, an empty joint defect relation, local stability across all indices, and exact target recoverability from $J$ are pairwise equivalent:
   $$
   \bigl(\mathrm{defectRelation}(J, \mathrm{target}) = \emptyset\bigr) \iff \mathrm{LocallyStable}(\mathrm{readout}, \mathrm{target}) \iff \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ J\bigr).
   $$
2. **Concept-Relative Identity Is Strictly Coarser than Equality** (`concept_identity_strictly_coarser_than_equality`): For any concept $q : \mathrm{Concept}(X, B)$ and $x, y \in X$, $x = y \implies \mathrm{conceptIdentity}(q)(x, y)$; yet on $X = \mathrm{Bool}$, the constant map $q_0 : \mathrm{Bool} \to \mathrm{Unit}$ satisfies $\mathrm{false} \neq \mathrm{true}$ and $\mathrm{conceptIdentity}(q_0)(\mathrm{false}, \mathrm{true})$.
3. **Branching Memory Inheritance Is Not Identity** (`branching_memory_is_not_equality`): If a memory relation $M : X \to X \to \mathrm{Prop}$ relates one predecessor $x \in X$ to two distinct successors $y_1 \neq y_2 \in X$ ($M(x, y_1) \land M(x, y_2)$), then $M$ cannot coincide with equality on all pairs:
   $$
   \neg\bigl(\forall u, v \in X,\; M(u, v) \iff u = v\bigr).
   $$
4. **Equivalence Criterion for Teleological Target Closure** (`target_closure_equivalent_iff_target_sufficient`): For any baseline concept $q_C : \mathrm{Concept}(X, B)$ and teleological target $T : X \to Y$, the target closure is mutually refinement-equivalent to $q_C$ if and only if $q_C$ is already target-sufficient for $T$:
   $$
   \mathrm{ConceptEquivalent}\bigl(\mathrm{targetClosure}(q_C, T),\, q_C\bigr) \iff \mathrm{TargetSufficient}(q_C, T).
   $$

:::

::: {.proof}
In Clause (1), function extensionality `funext` identifies $J(x) = J(y)$ with $\forall i \in I,\, \mathrm{readout}(i, x) = \mathrm{readout}(i, y)$, equating fiber constancy of $J$ with `LocallyStable` and establishing the equivalence with $\mathrm{defectRelation}(J, \mathrm{target}) = \emptyset$ and $\exists \mathrm{recover},\, \mathrm{target} = \mathrm{recover} \circ J$ on an inhabited carrier. Clause (2) follows from `congrArg q` in the forward direction and `Unit.ext` with `Bool.false_ne_true` on $\mathrm{Bool}$. In Clause (3), if $\forall u, v,\, M(u, v) \iff u = v$, then $M(x, y_1)$ and $M(x, y_2)$ would yield $x = y_1$ and $x = y_2$, implying $y_1 = y_2$ and contradicting $y_1 \neq y_2$. In Clause (4), because $q_C$ always refines $\mathrm{targetClosure}(q_C, T)$, mutual refinement equivalence reduces to $\mathrm{Refines}(\mathrm{targetClosure}(q_C, T), q_C)$, which by `concept_join_universal` holds if and only if $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C)$, i.e., $\mathrm{TargetSufficient}(q_C, T)$. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.2.3 Fourfold Scriptural Polysemy (Quadriga), Contextual Fixed Points, and Invariant Common Factors

We now examine the **fourfold scriptural exegesis (*quadriga*)** of Origen, Cassian, Aquinas, and Dante, summarized in the medieval distich: *Littera gesta docet, quid credas allegoria, moralis quid agas, quo tendas anagogia* ("The letter teaches events, allegory what you should believe, morality what you should do, anagogy whither you should aim").

Why can historical critics, christological allegorists, moral spiritual directors, and eschatological contemplatives read the **exact same canonical text** ($\mathrm{text}$) under the **exact same formal inference rule** ($\mathrm{interpretationRule}$) and arrive at distinct yet internally stable fixed meanings? Theorem `context_parameters_can_select_distinct_fixed_points` explains this phenomenon precisely: an interpretation context packages not only the text and rule, but also **reader admission ($\mathrm{readerAdmission}$), background presuppositions ($\mathrm{background}$), and the evaluation goal ($\mathrm{evaluationGoal}$)**; holding the text and rule fixed while shifting these three contextual parameters selects distinct stable fixed points $(\mathrm{false}, \mathrm{false}, \mathrm{false}) \neq (\mathrm{true}, \mathrm{true}, \mathrm{true})$.

At the same time, two structural theorems prevent canonical polysemy from degenerating into relativistic chaos. First, `objective_claim_requires_invariant_common_factor` proves that any valid **objective interpretation claim** uniting polysemous contextual fixed points must supply a factor map $\mathrm{factorMap}$ extracting a single **invariant common factor** shared across every admissible context. Second, `fixed_point_multiplicity_and_actuality_gap` proves that internal fixed-point stability spans zero, unique, multiple, and universal regimes, and exhibits the **actuality gap** where even a unique doctrinal fixed point remains disjoint from the non-empty actuality set $\mathrm{actual}$ without an external eschatological witness (see [@thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor]).

The smallest instance of the actuality gap has only two subsets.

::: {.viz src="restoration-asymmetry" preset="gap" height="500"}
**A unique fixed point need not be actual.** $\mathcal{P}(\mathrm{Unit})$ has just two subsets, $\emptyset$ and $\{()\}$. The constant map $\Phi(S) = \emptyset$ sends both to $\emptyset$, so $\emptyset$ is the unique fixed point; with the nonempty $\mathrm{actual} = \{\{()\}\}$, the unique fixed point $\emptyset$ is not in it.
:::

::: {.theorem #thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor title="Contextual Selection of Distinct Hermeneutic Fixed Points, Invariant Common-Factor Necessity, and the Actuality Gap" lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap"}
Within the scriptural hermeneutic framework of [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure], the following four theorems hold:

1. **Reachability of Relative Interpretation Fixed Points** (`conceptual_equivalence_and_stability_reach_fixed_point`): For any concept sequence $\{c_n\}$, context $\mathrm{context}$, and stage $n$, if $c_{n+1} \approx c_n$ and $\mathrm{interpret}(\mathrm{context}, c_{n+1}) = \mathrm{interpret}(\mathrm{context}, c_n)$, then stage $n$ is a relative interpretation fixed point.
2. **Contextual Parameters Select Distinct Fixed Points under a Shared Text and Rule** (`context_parameters_can_select_distinct_fixed_points`): There exist two explicit binary contexts $\mathrm{ctx}_0, \mathrm{ctx}_1$ sharing the exact same canonical text and interpretation rule ($\mathrm{ctx}_0.\mathrm{text} = \mathrm{ctx}_1.\mathrm{text}$ and $\mathrm{ctx}_0.\mathrm{interpretationRule} = \mathrm{ctx}_1.\mathrm{interpretationRule}$), differing in reader admission, background, and evaluation goal, that yield distinct fixed meanings:
   $$
   \mathrm{fixedMeaning}(\mathrm{ctx}_0) = (\mathrm{false}, \mathrm{false}, \mathrm{false}) \;\neq\; (\mathrm{true}, \mathrm{true}, \mathrm{true}) = \mathrm{fixedMeaning}(\mathrm{ctx}_1).
   $$
3. **Invariant Common-Factor Requirement for Objective Interpretation Claims** (`objective_claim_requires_invariant_common_factor`): Every $C : \mathrm{ObjectiveInterpretationClaim}$ supplies a common invariant factor value $v_*$ shared by all contextual fixed meanings under $C.\mathrm{factorMap}$:
   $$
   \exists v_*,\quad \forall \mathrm{ctx},\quad C.\mathrm{factorMap}\bigl(C.\mathrm{contextualFixedMeaning}(\mathrm{ctx})\bigr) = v_*.
   $$
4. **Fourfold Fixed-Point Multiplicity Regimes and the Actuality Gap** (`fixed_point_multiplicity_and_actuality_gap`): Explicit powerset endomorphisms exhibit zero, unique, multiple, and all-state fixed points respectively; and on $\mathcal{P}(\mathrm{Unit})$, the non-empty actuality set $\mathrm{actual} = \{\mathrm{Set.univ}\}$ excludes the unique fixed point $\emptyset$ of the constant map $S \mapsto \emptyset$.

:::

::: {.proof}
Clause (1) constructs `IsRelativeInterpretationFixedPoint` directly from the conjunction of conceptual equivalence and interpretive stability. Clause (2) evaluates the explicit binary context model at two parameter triples sharing text and rule while setting admission, background, and goal to $\mathrm{false}$ versus $\mathrm{true}$, yielding $(\mathrm{false}, \mathrm{false}, \mathrm{false}) \neq (\mathrm{true}, \mathrm{true}, \mathrm{true})$. Clause (3) witnesses $v_* = C.\mathrm{commonFactor}$ using the structure field $C.\mathrm{invariantFactor}$. Clause (4) verifies the fixed-point sets of complementation, constant $\emptyset$, intersection with $\{\mathrm{false}\}$, and union with $\emptyset$ on powerset algebras, and applies `Set.empty_ne_univ` to separate $\emptyset$ from $\mathrm{actual} = \{\mathrm{Set.univ}\}$. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.2.4 Aquinas's Rule on the Literal Foundation: Definitional Conservativity and Topological Invariance

In *Summa Theologiae* I, q. 1, a. 10, ad 1, responding to the objection that fourfold scriptural polysemy destroys demonstrative rigor in theology, Thomas Aquinas formulates his foundational rule of canonical exegesis: **all spiritual senses are founded upon the literal sense and presuppose it, and no false or contradictory claim in the base literal domain can ever be validly derived from spiritual commentary**.

Two theorems in concept dynamics formalize Aquinas's rule with exact precision. First, `definitional_conservativity` proves that whenever an extended spiritual or commentary calculus $\mathrm{Extended}$ embeds the base literal language via $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$ and expands back via $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ satisfying the section law $\mathrm{expand}(\mathrm{embed}(s)) = s$, **any strict derivation of an embedded base sentence $\mathrm{embed}(s)$ in the extended calculus yields a strict derivation of $s$ in the base literal calculus itself**. Second, `partitionTopology_definitionClosure_eq` proves that expanding a canonical readout family $\Gamma$ to its full semantic definition closure $\mathrm{DefinitionClosure}(\Gamma)$ (by adjoining all derived theological vocabulary constant on the joint fibers of $\Gamma$) **leaves the induced observation topology completely invariant** (see [@thm-rel-ch06-s02-literal-foundation-conservativity]).

::: {.theorem #thm-rel-ch06-s02-literal-foundation-conservativity title="Definitional Conservativity of Extended Commentary over the Literal Base and Topological Invariance of Semantic Definition Closure" lean="D5/S3/ConceptDynamics/Transport/DefinitionalConservativity.definitional_conservativity D5/S3/ConceptDynamics/ObservationTopology/SemanticClosureTopologyInvariance.partitionTopology_definitionClosure_eq"}
Within the language extension and semantic closure framework of [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure], the following two theorems hold:

1. **Definitional Conservativity of Strict Derivations over the Base Calculus** (`definitional_conservativity`): Let $\mathrm{Base}$ be equipped with $\mathrm{axioms}$ and inference relation $\mathrm{rule}$, and let $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ and $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$ satisfy the section law $\forall s \in \mathrm{Base},\, \mathrm{expand}(\mathrm{embed}(s)) = s$. Every strict derivation of $\mathrm{embed}(s)$ in the pulled-back extended calculus yields a strict derivation of $s$ in the base literal calculus:
   $$
   \mathrm{StrictDerivation}_{\mathrm{Extended}}\bigl(\mathrm{embed}(s)\bigr) \implies \mathrm{StrictDerivation}_{\mathrm{Base}}(s).
   $$
2. **Invariance of the Observation Partition Topology under Semantic Definition Closure** (`partitionTopology_definitionClosure_eq`): For any family of concept readouts $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$, adjoining all same-codomain readouts constant on the joint fibers of $\Gamma$ preserves the induced partition topology:
   $$
   \mathrm{partitionTopology}\bigl(\mathrm{familyReadout}(\mathrm{DefinitionClosure}(\Gamma))\bigr) = \mathrm{partitionTopology}\bigl(\mathrm{familyReadout}(\Gamma)\bigr).
   $$

:::

::: {.proof}
In Clause (1), structural induction over the derivation tree in $\mathrm{Extended}$ maps each node $e$ to $\mathrm{expand}(e) \in \mathrm{Base}$, translating pulled-back extended axioms and rules directly into base axioms and rules for $\mathrm{expand}(\mathrm{embed}(s))$, after which the section law $\mathrm{expand}(\mathrm{embed}(s)) = s$ yields a strict derivation of $s$ in $\mathrm{Base}$. In Clause (2), because $\Gamma \subseteq \mathrm{DefinitionClosure}(\Gamma)$ and every member of $\mathrm{DefinitionClosure}(\Gamma)$ is constant on the joint fibers of $\Gamma$, the family readouts of $\Gamma$ and $\mathrm{DefinitionClosure}(\Gamma)$ induce identical equality kernels and therefore identical pulled-back partition topologies. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.2.5 Worked Hand Calculation: The Fourfold Senses of "Jerusalem" and Multi-Indexed Resurrection Identity

We conclude with an explicit finite calculation verifying the four contextual fixed points and common covenantal factor of the *Quadriga* on `"Jerusalem"`, paired with a two-index resurrection identity audit separating branching memory clones (see [@ex-rel-ch06-s02-jerusalem-quadriga-and-indexed-resurrection]).

::: {.example #ex-rel-ch06-s02-jerusalem-quadriga-and-indexed-resurrection title="Worked Calculation of the Fourfold Senses (Quadriga) of Jerusalem and Multi-Indexed Identity versus Branching Memory"}
**Part 1: The *Quadriga* of "Jerusalem / Exodus" and Its Invariant Common Factor**. Following John Cassian (*Conlationes* XIV.8), Thomas Aquinas (*ST* I, q. 1, a. 10), and Dante (*Epistle to Cangrande* on Psalm 114, *In exitu Israel de Aegypto*), fix the canonical sign $\mathrm{text} = \text{``Jerusalem''}$ and formal rule $\mathrm{rule}_0$. Each contextual fixed meaning is a triple $m = (\tau_{\mathrm{time}},\, \sigma_{\mathrm{scale}},\, \kappa_{\mathrm{covenant}}) \in \{0, 1\} \times \{0, 1\} \times \{1\}$, where $\tau_{\mathrm{time}} \in \{0\text{ (historical)}, 1\text{ (transcendent)}\}$ records temporal horizon, $\sigma_{\mathrm{scale}} \in \{0\text{ (individual soul)}, 1\text{ (communal polity)}\}$ records subject scale, and $\kappa_{\mathrm{covenant}} = 1$ encodes the core structure of covenantal deliverance into peace:

| Exegetical Sense (*Quadriga*) | Context Parameters $(\tau_{\mathrm{time}}, \sigma_{\mathrm{scale}})$ | Classical Referent (Cassian / Aquinas / Dante) | Fixed-Point Meaning $m(\mathrm{ctx})$ | Common Factor $\mathrm{factorMap}(m) = \kappa_{\mathrm{covenant}}$ |
| :--- | :--- | :--- | :--- | :--- |
| **1. Literal** (*Litteralis*) | $(0\text{ historical},\, 1\text{ communal})$ | Historical city of Judah / Israel's exodus from Egypt | $(0, 1, 1)$ | **$1$ (covenantal deliverance)** |
| **2. Allegorical** (*Allegoricus*) | $(1\text{ transcendent},\, 1\text{ communal})$ | The Church of Christ and redemption accomplished | $(1, 1, 1)$ | **$1$ (covenantal deliverance)** |
| **3. Tropological** (*Tropologicus*) | $(0\text{ historical},\, 0\text{ individual})$ | The moral conversion of the soul from sin to grace | $(0, 0, 1)$ | **$1$ (covenantal deliverance)** |
| **4. Anagogical** (*Anagogicus*) | $(1\text{ transcendent},\, 0\text{ celestial})$ | The heavenly city of eternal glory (New Jerusalem) | $(1, 0, 1)$ | **$1$ (covenantal deliverance)** |

Checking [@thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor], clauses (2)–(3): varying the context parameters $(\tau_{\mathrm{time}}, \sigma_{\mathrm{scale}})$ under fixed text and rule selects four distinct stable fixed points $(0,1,1)$, $(1,1,1)$, $(0,0,1)$, and $(1,0,1)$, while the factor projection $\mathrm{factorMap}(\tau, \sigma, \kappa) = \kappa$ maps all four onto the shared covenantal invariant $v_* = 1$.

**Part 2: Branching Memory Clones versus Two-Index Identity Restoration**. On the four-state space $X = \{(0,0), (0,1), (1,0), (1,1)\}$, let $q_1(a, b) = a$ read out **general narrative memory type** and $q_2(a, b) = b$ read out **singular relational-covenantal seal**:

1. **Non-Identity of Single-Index Branching Memory**: If memory inheritance is defined solely by $M((a,b), (a',b')) \iff a = a'$, then predecessor $x = (1, 0)$ relates simultaneously to two distinct successors $y_1 = (1, 0)$ and $y_2 = (1, 1)$ ($y_1 \neq y_2$). By [@thm-rel-ch06-s02-indexed-identity-and-memory-branching], clause (3), $M$ cannot equal numerical identity, and $\mathrm{defectRelation}(q_1, \mathrm{id}) \neq \emptyset$.
2. **Zero-Defect Restoration via the Two-Index Joint Readout**: Adjoining index $2$ to form the two-index family $I = \{1, 2\}$ makes the joint readout $J(a, b) = (q_1(a,b), q_2(a,b)) = (a, b)$ locally stable with $\mathrm{defectRelation}(J, \mathrm{id}) = \emptyset$, recovering the unique person $(1, 0)$ by [@thm-rel-ch06-s02-indexed-identity-and-memory-branching], clause (1).

:::

::: {.remark #rem-rel-ch06-s02-origen-aquinas-dante-apokatastasis title="Textual Provenance and Model Boundaries: Patristic Apokatastasis, Thomistic Resurrection Identity, the Quadriga, and Tiantai Four Siddhāntas"}
This closing section synthesizes eschatological identity restoration, teleological target closure, and fourfold canonical polysemy within explicit historical and mathematical boundaries:

1. **Eschatological Restoration (*Apokatastasis*) and Thomistic Numerical Identity**: Patristic treatises on cosmic restoration (Origen, *De Principiis* III.6; Gregory of Nyssa, *De Anima et Resurrectione*) and scholastic treatises on bodily resurrection (Thomas Aquinas, *Summa Theologiae*, Suppl. q. 79, a. 1–2) insist that eschatological renewal must preserve numerical personal identity (*eadem numero*) rather than substituting a replica. [@thm-rel-ch06-s02-indexed-identity-and-memory-branching], clauses (1)–(3), proves why neither a coarse single-concept readout nor a branching memory relation suffices for numerical identity, and why zero joint defect across an indexed readout family is required.
2. **Teleological Closure of the Highest Good (*Summum Bonum*)**: Across Augustine (*De Civitate Dei* XIX), Aquinas (*ST* I-II, q. 1–5), and Kant (*Critique of Practical Reason*), the highest good requires joining moral fidelity with eschatological flourishing. [@thm-rel-ch06-s02-indexed-identity-and-memory-branching], clause (4) (`target_closure_equivalent_iff_target_sufficient`), proves that whenever an empirical baseline readout $q_C$ is not yet target-sufficient for the highest good $T$, forming $\mathrm{targetClosure}(q_C, T)$ is a non-trivial completion.
3. **The Fourfold Exegesis (*Quadriga*), Tiantai Four *Siddhāntas*, and Kernel Scope**: The Christian *quadriga* (Origen; Cassian, *Conlationes* XIV.8; Aquinas, *ST* I, q. 1, a. 10; Dante, *Epistle XIII*) and the Mahāyāna doctrine of the four *siddhāntas* in the *Mahāprajñāpāramitā Upadeśa* and Zhiyi's *Fahua xuanyi* both instantiate contextual fixed-point multiplicity (`context_parameters_can_select_distinct_fixed_points`) anchored by an invariant soteriological factor (`objective_claim_requires_invariant_common_factor`) and definitional conservativity over the foundational canon (`definitional_conservativity`). Within the Lean 4 kernel, all ten cited declarations are axiom-free mathematical theorems; their coordination with eschatology and scriptural hermeneutics constitutes an explicit comparative-theological model (**MODEL**).

:::

With this synthesis—spanning monotone covenantal contract refinement and multi-source testimonial resilience in Chapter 5, through trauma-rollback injectivity, multi-indexed eschatological identity restoration, teleological closure of the highest good, and fourfold scriptural polysemy in Chapter 6—the formal architecture of Volume III and the six main chapters of this monograph is complete.
