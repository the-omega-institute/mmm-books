# 2.1 Nagarjuna's Mulamadhyamakakarika, Emptiness of Svabhava, and Context-Relative Identity

In the [Chapter 2 main text](ch02-self-observation-error-and-maya.md), we proved that concept-relative identity $\operatorname{ConceptIdentity}(q)$ forms an equivalence relation on the underlying state space that is strictly coarser than ontological equality ([@thm-relig-ch02-concept-relative-identity-and-action-expansion]). In this section, we examine Nāgārjuna's (c. 150–250 CE) critique of **intrinsic nature (*svabhāva*)** in Chapters 15 (*Svabhāva-parīkṣā*) and 24 (*Āryasatya-parīkṣā*) of the *Mūlamadhyamakakārikā* (*MMK*) and in the *Vigrahavyāvartanī* (*Averting the Arguments*), alongside the classical Buddhist chariot analogy (*rathūpamā*) from the *Milindapañha* and *Vajirā-sutta*. Using formal concept dynamics and observation topology, we answer three foundational questions concerning **emptiness of intrinsic nature (*niḥsvabhāva*)** and **dependent designation (*upādāya prajñapti*)**:

1. **Why can two philosophical systems or practical contexts issue opposite identity judgments ("$x$ and $y$ are the same" versus "$x$ and $y$ are distinct") on the exact same pair of states without generating a logical contradiction?** Furthermore, when a single coarse designation fiber exhibits an internal conflict over a soteriological or causal predicate ($\mathrm{support}(x) \land \neg\mathrm{support}(y)$), how does adjoining a second contextual readout $q_D$ separate that conflict into non-overlapping refined contexts?
2. **What topological invariants govern the observation topology of a dependent designation and its semantic definition closure?** If commentators expand a baseline family of concepts $\Gamma$ by adjoining all derived designations constant on the joint fibers of $\Gamma$, does this proliferation of vocabulary alter the underlying observation topology?
3. **In operational ontology, when distinct traditions assign multiple synonymous verbal labels to actions sharing the same continuation-outcome profile, are the effective action quotient and its base-two logarithmic capacity preserved invariant?**

## 2.1.1 Context-Indexed Plural Identity Judgments and Conflict Separation via Context Refinement

In *Mūlamadhyamakakārikā* 15.1–2, Nāgārjuna states the defining criterion of *svabhāva* (intrinsic, self-subsistent nature): "The arising of intrinsic nature through causes and conditions is not tenable, for an intrinsic nature produced by causes and conditions would be something artificially made (*kṛtaka*). How could intrinsic nature be something made? For intrinsic nature is uncreated (*akṛtrima*) and independent of anything else (*nirapekṣaḥ paratra ca*)." If things possessed *svabhāva*, their identity and difference would be fixed absolutely, independent of any observational interface or conceptual frame. In actual discourse, however, one theory judges two states $(x, y)$ to be identical while another theory judges the very same pair $(x, y)$ to be distinct—a divergence that substantialist metaphysics treats as a direct violation of the law of non-contradiction.

Within our formal comparative model (**`MODEL`**), the frozen theorem `identity_theories_can_disagree_on_distinct_propositions` (**`LEAN ✓`**) dissolves this substantialist puzzle: on the Boolean state space $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$, there exist two distinct concept readouts $q_1 \neq q_2 : \mathrm{Bool} \to \mathrm{Bool}$ (specifically, the constant map $q_1(\_) = \mathrm{false}$ and the identity map $q_2 = \mathrm{id}$) whose induced concept-identity relations are distinct ($\operatorname{ConceptIdentity}(q_1) \neq \operatorname{ConceptIdentity}(q_2)$) and satisfy simultaneously on the pair $(\mathrm{false}, \mathrm{true})$:

$$
\operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true}) \quad \wedge \quad \neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true}).
$$

This theorem shows that "whether $x$ and $y$ are the same" is not an unindexed absolute proposition, but a readout-indexed relational judgment $\operatorname{ConceptIdentity}(q, x, y)$. Asserting that "an assembled chariot and its disassembled parts are the same under a timber-mass readout $q_1$" while "they are not the same under a passenger-transport readout $q_2$" evaluates two distinct equivalence relations rather than asserting $P \land \neg P$ of a single intrinsic predicate.

Moreover, suppose a coarse conventional designation $q_C : X \to C$ groups two states $x, y \in X$ into the same coarse context $q_C(x) = q_C(y)$, while an important causal or soteriological predicate $\mathrm{support} : X \to \mathrm{Prop}$ holds for $x$ ($\mathrm{support}(x)$) and fails for $y$ ($\neg\mathrm{support}(y)$)—creating an apparent paradox where the same conventional category both supports and fails to support the outcome. The frozen theorem `context_refinement_separates_conflict` (**`LEAN ✓`**) proves that whenever a second contextual readout $q_D : X \to D$ distinguishes the two states ($q_D(x) \neq q_D(y)$):

1. The canonical joint readout separates the states: $\operatorname{conceptJoin}(q_C, q_D)(x) \neq \operatorname{conceptJoin}(q_C, q_D)(y)$;
2. No single joined context $\mathrm{joinedContext} \in C \times D$ simultaneously witnesses both $\mathrm{support}(x)$ and $\neg\mathrm{support}(y)$;
3. Over the shared coarse value $c_0 = q_C(x) = q_C(y)$, the opposite support judgments are cleanly partitioned into two distinct second-coordinate contexts $d_+ \neq d_- \in D$!

The chariot of Calculation 1 in Section 2.1.3 puts these three points on two states:

::: {.viz src="two-truths-fibers" preset="chariot" height="500"}
Nāgasena's chariot. The assembled chariot and the pile of parts both take $c_0$ under the material readout $q_C$, so one dashed magenta fiber both carries a rider and does not; adding the structural readout $q_D$ puts the two states in the joined contexts $(c_0, d_+) \neq (c_0, d_-)$, each a cyan fiber of its own, and no joined context carries both. The readouts also list the partition topology: $2^f$ open sets, two points inseparable exactly when they share a fiber, and no change when every fiber-constant derived readout is added.
:::

## 2.1.2 Observation Partition Topology, Semantic-Closure Invariance, and Capacity Conservation Under Duplicate Action Labels

Nāgārjuna's identification of emptiness (*śūnyatā*) with dependent designation (*upādāya prajñapti*) in *MMK* 24.18 raises a profound question about conceptual proliferation (*prapañca*): **When scholastics expand a primary vocabulary of designations $\Gamma$ by defining new composite terms and commentaries, or by introducing synonymous action labels across languages, does this verbal expansion alter the topological or information-theoretic resolution of the system?**

| Formal Dimension of Dependent Designation | Formal Theorem Anchor | Mathematical Identity & Criterion | Madhyamaka *Niḥsvabhāva* & *Prajñapti* Reading (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Non-Contradiction of Plural Identity** | `identity_theories_can_disagree_on_distinct_propositions` | $q_1 \neq q_2 \implies \operatorname{ConceptIdentity}(q_1, 0, 1) \land \neg\operatorname{ConceptIdentity}(q_2, 0, 1)$ | Sameness and difference are indexed by the designation $q$; opposite judgments across contexts do not conflict |
| **Refinement Separation of Coarse Conflict** | `context_refinement_separates_conflict` | $q_C(x)=q_C(y) \land q_D(x)\neq q_D(y) \implies \operatorname{conceptJoin}(q_C,q_D)(x)\neq \operatorname{conceptJoin}(q_C,q_D)(y)$ | Apparent contradictions under one coarse label $c_0$ separate cleanly into distinct refined coordinates $(c_0, d_+)$ and $(c_0, d_-)$ |
| **Partition-Topology Inseparability Kernel** | `partition_inseparable_iff_kernel` | $\operatorname{Inseparable}_{\operatorname{partitionTopology}(q)}(x, y) \iff q(x) = q(y)$ | Topological inseparability under a designation $q$ is exhausted by its equivalence kernel $\operatorname{ker}(q)$ |
| **Topological Invariance of Semantic Closure** | `partitionTopology_definitionClosure_eq` | $\operatorname{partitionTopology}(\operatorname{familyReadout}(\operatorname{DefinitionClosure}\Gamma)) = \operatorname{partitionTopology}(\operatorname{familyReadout}\Gamma)$ | Adjoining derived concepts constant on the joint fibers of $\Gamma$ leaves the observation topology unchanged |
| **Capacity Invariance Under Duplicate Labels** | `duplicate_action_labels_preserve_effective_space` | Action-profile quotient map is bijective and preserves $\log_2 |\mathrm{Quot}(\operatorname{ker}\mathrm{profile})|$ | Multiplying synonymous verbal names for the same operational profile preserves effective quotient capacity |

Three frozen theorems provide an exact answer across topology and operational information theory:

First, for any readout $\mathrm{readout} : X \to B$, endow the codomain $B$ with the discrete topology $\bot$ and pull it back to $X$ to form the **observation partition topology (`partitionTopology readout`)**. The frozen theorem `partition_inseparable_iff_kernel` (**`LEAN ✓`**) proves that two states $x, y \in X$ are topologically inseparable (`@Inseparable X (partitionTopology readout) x y`, sharing the exact same open neighborhoods) **if and only if** $\mathrm{readout}(x) = \mathrm{readout}(y)$. There is no hidden "intrinsic topological identity" beyond the equivalence kernel of the chosen readout.

Second, given any family of baseline readouts $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{Output})$, its **semantic definition closure (`DefinitionClosure Gamma`)** consists of all same-codomain readouts that are constant on the joint fibers (`jointKernel`) of $\Gamma$. The frozen theorem `partitionTopology_definitionClosure_eq` (**`LEAN ✓`**) proves that expanding $\Gamma$ to its full semantic definition closure $\operatorname{DefinitionClosure}(\Gamma)$ leaves the induced observation partition topology **strictly invariant**:

$$
\operatorname{partitionTopology}\big(\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))\big) = \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\Gamma)\big).
$$

Philosophically, purely definitional elaboration that remains constant on the joint fibers of existing observations adds zero discriminative power to the observation topology.

Third, at the level of operational ontology, suppose a finite action-label alphabet $\mathrm{Action}$ is expanded into a larger finite alphabet $\mathrm{ExtendedAction}$ via an embedding $\mathrm{retain} : \mathrm{Action} \to \mathrm{ExtendedAction}$ with a left-inverse retraction $\mathrm{representative} : \mathrm{ExtendedAction} \to \mathrm{Action}$ (`retracts`), such that every extended label duplicates the continuation-outcome profile of its representative ($\forall a,\ \mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$). The frozen theorem `duplicate_action_labels_preserve_effective_space` (**`LEAN ✓`**) proves that the canonical induced map `actionLabelQuotientMap` between the action-profile quotients is a **bijection**, and the base-two logarithmic capacity ($\operatorname{Real.logb}\,2$) of the effective quotient space is conserved identically!

::: {.viz src="two-truths-fibers" preset="labels" height="500"}
Synonymous action labels. The two basic actions, calm and insight, have different profiles (does the mind settle, does insight arise): $2$ effective classes and a capacity of $\log_2 2 = 1$ bit. Each step of the rail adds a synonym (śamatha, vipaśyanā, zhi, guan) whose profile is that of its representative: the labels grow from $2$ to $6$, the effective classes stay at $2$, the class map induced by keeping the original labels is a bijection, and the capacity stays at $1$ bit.
:::

## 2.1.3 Formal Definitions, Theorems, Chariot Calculation, and Madhyamaka Philology

We now state the formal definition, three verified theorem packages, worked chariot and action-label calculations, and philological remark for this section.

::: {.definition #def-rel-ch02-s01-plural-designation-and-context-refinement title="Plural Concept-Identity Judgments, Context-Refinement Separation, Partition Topologies, and Duplicate-Label Quotient Maps"}
In our formal comparative model (`MODEL`), a **Dependent-Designation and Context-Relative Identity System** consists of four structures:

1. **Plural Concept-Identity Judgments**: On a shared state carrier $X$, distinct concept readouts $q_1, q_2 : X \to B$ inducing their respective concept-relative identity relations $\operatorname{ConceptIdentity}(q_1)$ and $\operatorname{ConceptIdentity}(q_2)$;
2. **Coarse-Context Conflict and Refinement Coordinates**: A coarse readout $q_C : X \to C$, a refining contextual readout $q_D : X \to D$, and a target predicate $\mathrm{support} : X \to \mathrm{Prop}$ analyzed under the canonical product readout $\operatorname{conceptJoin}(q_C, q_D) : X \to C \times D$;
3. **Observation Partition Topology and Semantic Definition Closure**: The pullback topology $\operatorname{partitionTopology}(q) := \operatorname{TopologicalSpace.induced}(q, \bot)$ from the discrete topology $\bot$, together with the semantic definition closure $\operatorname{DefinitionClosure}(\Gamma)$ and joint family readout $\operatorname{familyReadout}(\Gamma)$ of a concept family $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{Output})$;
4. **Duplicate Action-Label Quotient Map**: For a continuation profile $\mathrm{profile} : \mathrm{Action} \to \mathrm{Continuation} \to \mathrm{Output}$ and an extended profile $\mathrm{extendedProfile} : \mathrm{ExtendedAction} \to \mathrm{Continuation} \to \mathrm{Output}$ linked by $\operatorname{Function.LeftInverse}(\mathrm{representative}, \mathrm{retain})$ with $\mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$, the canonical quotient map $\operatorname{actionLabelQuotientMap} : \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{profile})) \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{extendedProfile}))$.

:::

::: {.theorem #thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation title="Plural Identity-Theory Disagreement Without Contradiction and Context-Refinement Conflict Separation" lean="D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions D5/S3/ConceptDynamics/ContextRefinementConflictSeparation.context_refinement_separates_conflict"}
Under [@def-rel-ch02-s01-plural-designation-and-context-refinement], context-relative identity and conflict resolution satisfy the following two verified theorems:

1. **Distinct Identity Theories Can Issue Opposite Judgments on the Same State Pair (`identity_theories_can_disagree_on_distinct_propositions`)**: There exist two distinct Boolean readouts $\mathrm{firstConcept}, \mathrm{secondConcept} : \mathrm{Bool} \to \mathrm{Bool}$ inducing distinct concept-identity relations such that the first identifies $\mathrm{false}$ with $\mathrm{true}$ while the second distinguishes them:
   $$
   \exists q_1, q_2 : \mathrm{Bool} \to \mathrm{Bool},\ q_1 \neq q_2 \ \wedge\ \operatorname{ConceptIdentity}(q_1) \neq \operatorname{ConceptIdentity}(q_2) \ \wedge\ \operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true}) \ \wedge\ \neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true}).
   $$
2. **Context Refinement Separates Opposite Support Hidden by a Coarse Readout (`context_refinement_separates_conflict`)**: Let $x, y \in X$ share a coarse readout ($q_C(x) = q_C(y)$), take opposite truth values on a predicate $\mathrm{support} : X \to \mathrm{Prop}$ ($\mathrm{support}(x) \land \neg\mathrm{support}(y)$), and differ on a second readout ($q_D(x) \neq q_D(y)$). Then their joined readouts are distinct ($\operatorname{conceptJoin}(q_C, q_D)(x) \neq \operatorname{conceptJoin}(q_C, q_D)(y)$), no single joined context $\mathrm{joinedContext} \in C \times D$ simultaneously witnesses both states with opposite support, and there exist distinct second-coordinate contexts $d_+ \neq d_- \in D$ over the same coarse context $c_0 \in C$ retaining the opposite support judgments.

:::

::: {.proof}
In `identity_theories_can_disagree_on_distinct_propositions`, choose $q_1 = (\mathrm{fun}\ \_ \Rightarrow \mathrm{false})$ and $q_2 = \mathrm{id}$. Evaluating at $\mathrm{true}$ yields $q_1(\mathrm{true}) = \mathrm{false} \neq \mathrm{true} = q_2(\mathrm{true})$, so $q_1 \neq q_2$; $q_1(\mathrm{false}) = q_1(\mathrm{true})$ holds by `rfl`, witnessing $\operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true})$, whereas $q_2(\mathrm{false}) \neq q_2(\mathrm{true})$ holds by `Bool.false_ne_true`, witnessing $\neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true})$ and proving that the two relations are unequal (zero axioms).

In `context_refinement_separates_conflict`, if $\operatorname{conceptJoin}(q_C, q_D)(x) = \operatorname{conceptJoin}(q_C, q_D)(y)$, applying `congrArg Prod.snd` would yield $q_D(x) = q_D(y)$, contradicting `separated`, which establishes the first two conjuncts; taking $c_0 = q_C(x)$, $d_+ = q_D(x)$, and $d_- = q_D(y)$ together with `sameCoarse.symm` directly witnesses the third and fourth conjuncts (zero axioms). The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance title="Partition-Topology Inseparability Kernel Criterion and Semantic Definition-Closure Topological Invariance" lean="D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel D5/S3/ConceptDynamics/ObservationTopology/SemanticClosureTopologyInvariance.partitionTopology_definitionClosure_eq"}
Concerning the observation partition topology of a readout and its invariance under semantic definition closure, the following two verified theorems hold:

1. **Topological Inseparability in the Partition Topology Coincides With the Readout Kernel (`partition_inseparable_iff_kernel`)**: For any state type $X$, codomain $B$, readout $\mathrm{readout} : \operatorname{Concept}(X, B)$, and states $x, y \in X$, $x$ and $y$ are topologically inseparable in $\operatorname{partitionTopology}(\mathrm{readout})$ if and only if they have the same readout:
   $$
   \operatorname{Inseparable}_{\operatorname{partitionTopology}(\mathrm{readout})}(x, y) \leftrightarrow \mathrm{readout}(x) = \mathrm{readout}(y).
   $$
2. **Invariance of the Observation Partition Topology Under Semantic Definition Closure (`partitionTopology_definitionClosure_eq`)**: For any family of readouts $\Gamma : \mathrm{Set}(\operatorname{Concept}(X, \mathrm{Output}))$, replacing $\Gamma$ by its semantic definition closure $\operatorname{DefinitionClosure}(\Gamma)$ leaves the partition topology of the family readout unchanged:
   $$
   \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))\big) = \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\Gamma)\big).
   $$

:::

::: {.proof}
In `partition_inseparable_iff_kernel`, endow $B$ with the discrete topology $\bot$. In the forward direction, if $\mathrm{readout}(x) \neq \mathrm{readout}(y)$, the fiber $F_x = \mathrm{readout}^{-1}(\{\mathrm{readout}(x)\})$ is open in the induced topology $\operatorname{partitionTopology}(\mathrm{readout})$ (since $\{\mathrm{readout}(x)\}$ is open in the discrete topology on $B$) and satisfies $x \in F_x$ and $y \notin F_x$, contradicting `Inseparable.mem_open_iff`; conversely, if $\mathrm{readout}(x) = \mathrm{readout}(y)$, every open set in the induced topology has the form $\mathrm{readout}^{-1}(U)$ for $U \subseteq B$, so $x \in \mathrm{readout}^{-1}(U) \iff \mathrm{readout}(x) \in U \iff \mathrm{readout}(y) \in U \iff y \in \mathrm{readout}^{-1}(U)$, establishing inseparability via `inseparable_iff_forall_isOpen`.

In `partitionTopology_definitionClosure_eq`, applying `partitionTopology_eq_of_kernel_iff` reduces the equality of topologies to the equality of equivalence kernels between $\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))$ and $\operatorname{familyReadout}(\Gamma)$, which holds by `jointKernel_definitionClosure Gamma` because every readout in $\operatorname{DefinitionClosure}(\Gamma)$ is constant on the joint kernel of $\Gamma$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space title="Invariance of the Effective Action Quotient and Logarithmic Capacity Under Duplicate Action Labels" lean="D5/S3/ConceptDynamics/OperationalOntology/DuplicateActionLabelInvariance.duplicate_action_labels_preserve_effective_space"}
Let $\mathrm{Action}$ and $\mathrm{ExtendedAction}$ be finite action-label types equipped with continuation-outcome profiles $\mathrm{profile} : \mathrm{Action} \to \mathrm{Continuation} \to \mathrm{Output}$ and $\mathrm{extendedProfile} : \mathrm{ExtendedAction} \to \mathrm{Continuation} \to \mathrm{Output}$. If $\mathrm{retain} : \mathrm{Action} \to \mathrm{ExtendedAction}$ and $\mathrm{representative} : \mathrm{ExtendedAction} \to \mathrm{Action}$ satisfy $\operatorname{Function.LeftInverse}(\mathrm{representative}, \mathrm{retain})$ and every extended label duplicates the profile of its representative ($\forall a,\ \mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$), then the induced quotient map is bijective and preserves the base-two logarithmic cardinality of the profile quotient:

$$
\operatorname{Function.Bijective}\big(\operatorname{actionLabelQuotientMap}(\dots)\big) \ \wedge\ \operatorname{Real.logb}\,2\,\big(\operatorname{Nat.card}(\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{profile}))\big) = \operatorname{Real.logb}\,2\,\big(\operatorname{Nat.card}(\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{extendedProfile}))\big).
$$
:::

::: {.proof}
In `duplicate_action_labels_preserve_effective_space`, `Quotient.map representative` defines the inverse map `returnToOriginal` on quotients. For any class $[a]$ in the original quotient, `retracts a` gives $\mathrm{profile}(\mathrm{representative}(\mathrm{retain}(a))) = \mathrm{profile}(a)$, so `Quotient.sound` proves `leftInverse`; for any class $[\tilde{a}]$ in the extended quotient, `duplicates` and `retracts (representative \tilde{a})` give $\mathrm{extendedProfile}(\mathrm{retain}(\mathrm{representative}(\tilde{a}))) = \mathrm{extendedProfile}(\tilde{a})$, so `Quotient.sound` proves `rightInverse`.

Together these establish `quotientMapBijective`, and `Nat.card_congr` applied to `Equiv.ofBijective` proves the equality of base-two logarithmic capacities. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch02-s01-chariot-designation-and-synonymous-action-labels title="Hand Calculation: Context Separation in the Milindapanha Chariot Analogy and Quotient Capacity of Synonymous Meditative Labels"}
We illustrate our three theorem packages with two explicit finite calculations:

1. **Calculation 1 (Plural Identity and Context Separation in the *Milindapañha* Chariot Analogy)**:
   Consider a wheelwright's workshop containing two states: $x_{\mathrm{assembled}}$ (a fully assembled chariot) and $x_{\mathrm{disassembled}}$ (the exact same wheels, axle, pole, and body unbolted and laid out on the floor). Define the material inventory readout $q_C : X \to \{\mathrm{36\_elm\_and\_bronze\_parts}\}$ by $q_C(x_{\mathrm{assembled}}) = q_C(x_{\mathrm{disassembled}}) = c_0$; the structural assembly readout $q_D : X \to \{\mathrm{rolling\_assembly}, \mathrm{unbolted\_pile}\}$ by $q_D(x_{\mathrm{assembled}}) = d_+ \neq d_- = q_D(x_{\mathrm{disassembled}})$; and the locomotion predicate $\mathrm{support}(x)$ by $\mathrm{support}(x_{\mathrm{assembled}}) = \mathrm{True}$, $\mathrm{support}(x_{\mathrm{disassembled}}) = \mathrm{False}$.
   By [@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation], clause (1), the two states are concept-identical under the inventory readout ($\operatorname{ConceptIdentity}(q_C, x_{\mathrm{assembled}}, x_{\mathrm{disassembled}})$) and concept-distinct under the assembly readout ($\neg\operatorname{ConceptIdentity}(q_D, x_{\mathrm{assembled}}, x_{\mathrm{disassembled}})$). By [@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation], clause (2), the apparent conflict over $c_0$ ("the same collection of parts both carries and fails to carry a rider") separates into the distinct product contexts $(c_0, d_+) \neq (c_0, d_-)$. The chariot (*ratha*) is neither a ghost-substance apart from the parts nor the raw inventory $c_0$ alone, but a dependent designation (*upādāya prajñapti*) indexed to $(c_0, d_+)$.
2. **Calculation 2 (Logarithmic Capacity Conservation Under Multilingual Action Labels)**:
   Let a contemplative protocol have $2$ core operations $\mathrm{Action} = \{a_{\mathrm{calm}}, a_{\mathrm{inquire}}\}$ with distinct continuation-outcome profiles, so $|\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{profile})| = 2$ and the effective capacity is $\log_2(2) = 1\ \text{bit}$. Suppose scholastics expand the action alphabet to a $6$-label multilingual vocabulary $\mathrm{ExtendedAction} = \{\text{samatha (Pāli)}, \text{śamatha (Skt.)}, \text{zhi (Chinese)}, \text{vipassanā (Pāli)}, \text{vipaśyanā (Skt.)}, \text{guan (Chinese)}\}$, where the first three retract to $a_{\mathrm{calm}}$ and the last three retract to $a_{\mathrm{inquire}}$ with identical outcome profiles. By [@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space], despite tripling the raw label count from $2$ to $6$, the effective quotient bijection preserves the exact capacity:
   $$
   \log_2\big|\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{extendedProfile})\big| = \log_2(2) = 1\ \text{bit}.
   $$

:::

::: {.remark #rem-rel-ch02-s01-nagarjuna-mmk-vigrahavyavartani-and-milindapanha title="Philological Citations: The Milindapanha Chariot Simile, Nagarjuna's MMK Chapters 15 and 24, and the Vigrahavyavartani"}
The formal results of this section correspond directly to three primary texts in Buddhist philosophy:

1. **The Chariot Simile (*Rathūpamā*) in the *Vajirā-sutta* (SN 5.10) and *Milindapañha* (II.1.1, PTS 25–28)**:
   In the *Vajirā-sutta* (*Saṃyutta Nikāya* I 135) and the dialogue between Nāgasena and King Milinda (Chinese parallel *Naxian Biqiu Jing*, *Taishō Tripiṭaka* Vol. 32, No. 1670, p. 696a), Nāgasena examines whether the pole, axle, wheels, body, or an entity outside the parts is the chariot (*ratha*), concluding: "In dependence upon the pole, axle, wheels, framework, and banner, there takes place the count, appellation, dependent designation, current usage, and mere name 'chariot' (*ratha iti saṅkhā samaññā paññatti vohāro nāmaṃ*)." This is the classical prototype of a context-relative readout map $q : X \to C$.
2. **Nāgārjuna's *Mūlamadhyamakakārikā* Chapters 15 and 24**:
   In *MMK* 15.1–2 (*Taishō Tripiṭaka* Vol. 30, No. 1564, p. 19c), Nāgārjuna defines *svabhāva* as "uncreated and independent of another (*akṛtrimaḥ svabhāvo hi nirapekṣaḥ paratra ca*)" and shows that no dependently arisen dharma satisfies such context-free invariance. In *MMK* 24.18 (p. 33b), he equates dependent origination (*pratītyasamutpāda*), emptiness (*śūnyatā*), and dependent designation (*upādāya prajñapti*). Our theorems [@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation] and [@thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance] formalize this insight: topological inseparability and identity are always relative to the kernel of a specified readout $q$, never an intrinsic property of an isolated state.
3. **Nāgārjuna's *Vigrahavyāvartanī* (vv. 22–29) on Semantic Function Without Intrinsic Nature**:
   In the *Vigrahavyāvartanī* (*Taishō Tripiṭaka* Vol. 32, No. 1631, p. 18b), Nāgārjuna answers the realist objection that words devoid of *svabhāva* could not function to refute *svabhāva*: just as an artificially created form stops another created form, linguistic designations accomplish their discriminative function through their relational outcome profiles rather than through intrinsic verbal essence. Theorem [@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space] captures this principle mathematically: the effective operational space depends solely on the continuation-outcome quotient, remaining invariant under any proliferation of synonymous labels.

:::
