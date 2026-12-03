# 5.2 Apostolic Testimony Chains, Bounded Epistemic Risk of Faith (Fides), and Multi-Source Trust Composition

In Section 5.1, we analyzed how a covenantal agent binds future conduct over time through assumption-guarantee contract refinement and appended vow ledgers. Yet no religious tradition spanning centuries or millennia relies solely on isolated individual self-binding; it depends equally on a trans-generational architecture of **testimony chains and fiduciary trust (*fides*)**. Later practitioners were not physically present at Sinai, at the empty tomb, under the Bodhi tree, or at the First Buddhist Council; they entrust their lives to a covenant or path of liberation because they rely on a structured network of prophetic, apostolic, or lineage witnesses.

In the history of theological epistemology, this reliance on testimony generated two classic debates. The first is Augustine's treatise *On the Profit of Believing* (*De utilitate credendi*, 391 CE). Confronting the Manichaean polemic that a rational person should never believe any authority prior to autonomous demonstrative proof, Augustine draws a sharp distinction between rash credulity (*credulitas*) and grounded fiduciary trust (*fides* / *credere*): human society, filial bonds, historical knowledge, and contemplative pedagogy would collapse at their starting point if agents refused all testimonial transmission before possessing direct vision. The second is John Henry Newman's *An Essay in Aid of a Grammar of Assent* (1870), which analyzes how the *Illative Sense* moves from cumulative probabilities to certitude: whereas a single historical report may suffer transmission noise, multiple genuinely independent strands of testimony converge like the strands of a steel cable to bound epistemic risk.

Across comparative scriptural studies, traditions developed rigorous formal disciplines to bound the epistemic risk of testimony chains: early Christian patristic authors (such as Irenaeus in *Adversus Haereses* III.1–4) trace public chains of apostolic transmission (*paradosis*, $\pi\alpha\rho\acute{\alpha}\delta\omicron\sigma\iota\varsigma$); Islamic hadith science (*ʿulūm al-ḥadīth*) audits both the transmitted text (*matn*) and the chain of transmitters (*isnād*), distinguishing multiply attested concurrent transmission (*mutawātir*) from single-strand reports (*āḥād*); and Buddhist canonical redaction anchors scriptural admissibility in Ānanda's direct provenance formula "Thus have I heard" (*evaṃ mayā śrutam*) verified by communal council recitation (*saṃgīti*). This section brings the concept dynamics of typed trust composition, acyclic provenance formulas, source cutset-hitting set duality, and common-provenance threshold collapse to bear on testimonial faith, establishing an axiom-free machine-verified model of multi-source testimonial resilience.

---

## 5.2.1 Formal Definitions of Testimony Chains, Acyclic Provenance Graphs, Hitting Resilience, and Common-Provenance Capture

To formalize the reliability of testimonial transmission, we unify vertical multi-stage chains with horizontal multi-source attestation. Vertically, we track fiber alignment along sequential report chains $\mathrm{State} \to B\text{-}\mathrm{Report} \to C\text{-}\mathrm{Report}$, provenance-signature admission gates, and the monotonicity of answerable targets under append-only commentary logs. Horizontally, we model multi-witness transmission as a finite acyclic rule graph (provenance DAG), measuring network resilience via the **duality between source cutsets and minimal proving witness sets**, and contrasting the **institutional capture threshold** of $n$ independent provenance channels against $n$ branches that secretly factor through a shared upstream source. We state these definitions below (see [@def-rel-ch05-s02-testimony-dag-provenance-and-capture]).

::: {.definition #def-rel-ch05-s02-testimony-dag-provenance-and-capture title="Typed Testimony Chains, Acyclic Provenance Admission, Source Cutset-Hitting Duality, and Common-Provenance Capture Thresholds"}
In our formal model (**MODEL**) of testimonial transmission, canonical admission, and fiduciary trust, we define four core structures:

1. **Typed Testimony Alignment and Provenance-Gated Admission**: Let $\mathrm{State}$ be an underlying state space, $\mathrm{report} : \mathrm{Concept}(\mathrm{State}, \mathrm{Report})$ a witness report, and $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$ a soteriological or doctrinal target. The **report and target interfaces align** ($\mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target})$) if $\mathrm{target}$ is constant on every fiber of $\mathrm{report}$. For a report record $r$ carrying Boolean propositional content $\mathrm{content}(r) \in \mathrm{Bool}$ and a provenance verification flag $\mathrm{signatureVerified}(r) \in \mathrm{Bool}$, the canonical admission predicate $\mathrm{admitted}(r)$ evaluates both fields. An extended commentary log $\mathrm{newLog}$ **append-factors** an earlier log $\mathrm{oldLog}$ if $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$ for some projection map.
2. **Finite Acyclic Provenance Rule Graphs and Recursive Source Formulas**: Over a finite node set, an acyclic rule graph specifies a set of available primary source labels $\mathrm{AvailableSources}$ and inference rules (each applicable when all of its premise nodes are proved). For any target conclusion node $c$, $\mathrm{sourceFormula}(c)$ denotes its recursive Boolean provenance formula, and $\mathrm{ValidSourceProof}(\mathrm{AvailableSources}, c)$ denotes the existence of a valid derivation tree using only source labels in $\mathrm{AvailableSources}$.
3. **Monotone Source Provability, Source Cutsets, and Hitting Resilience**: Let $S$ be a finite set of witness sources and $\mathrm{Provable} : \mathrm{Finset}(S) \to \mathrm{Prop}$ a monotone provability predicate. Inclusion-minimal source subsets $M \subseteq S$ satisfying $\mathrm{Provable}(M)$ form the family of **minimal proving witness sets** $\mathrm{MinimalProvingSets}(\mathrm{Provable})$. A subset $K \subseteq S$ is a **source cutset** ($\mathrm{IsSourceCutset}(\mathrm{Provable}, K)$) if removing $K$ destroys provability ($\neg\mathrm{Provable}(S \setminus K)$), and is a **hitting set** ($\mathrm{IsHittingSet}$) if $K \cap M \neq \emptyset$ for every minimal proving set $M$. The minimum cardinality of a source cutset is the **proof resilience** $\mathrm{proofResilience}(\mathrm{Provable})$.
4. **Multi-Role Witness Architectures, Capture Thresholds, and Audit Enforceability**: In an $n$-role witness readout design ($n > 0$), a subset of source channels $U$ **captures** all branches if every branch readout factors through at least one source channel in $U$; the least cardinality of such a capturing set is the **capture number** $\mathrm{captureNumber}$. On an inhabited event space $E$, let $\mathrm{violation} : E \to \mathrm{Bool}$ be a fiduciary duty-violation target and $\mathrm{auditLog} : E \to L$ an institutional audit log readout.

:::

---

## 5.2.2 Typed Trust Composition, Provenance-Gated Admission, and Append-Only Log Monotonicity

Using [@def-rel-ch05-s02-testimony-dag-provenance-and-capture], we first formalize Augustine's epistemological insight in *De utilitate credendi*: **rational fiduciary trust (*fides*) is never blind acceptance of unverified propositions; it is reliance on a provenance-verified testimony chain whose intermediate interfaces align with the soteriological target**.

Specifically, first, `typed_trust_composes_iff_interfaces_align` establishes the transitive composition law along $\mathrm{State} \to B\text{-}\mathrm{Report} \to C\text{-}\mathrm{Report}$: whenever $\mathrm{reportB}$ refines $\mathrm{reportC}$ and $\mathrm{target}$ refines $\mathrm{reportB}$, trust composes to recover $\mathrm{target}$ from $\mathrm{reportC}$; whereas an intermediate summary that retains only general institutional scope ($\mathrm{Prod.fst}$) while projecting away inner realization ($\mathrm{Prod.snd}$) severs the target link. Second, why do Buddhist councils require the provenance header *evaṃ mayā śrutam*, Islamic hadith scholars require an unbroken *isnād*, and patristic canons reject pseudepigrapha even when their doctrinal wording sounds orthodox? Theorem `equal_content_does_not_determine_admission` exhibits a strict countermodel: **two reports can carry identical propositional content ($\mathrm{content}(r_{\mathrm{valid}}) = \mathrm{content}(r_{\mathrm{forged}})$) while differing in their provenance signature flag, resulting in one being admitted and the other rejected**—proving that content inspection alone never determines canonical admission. Third, when later commentary traditions preserve earlier strata via append-only logs (so that $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$), `append_only_answerability_monotone` guarantees that every doctrinal target answerable from the older canon remains answerable after the commentary extension (see [@thm-rel-ch05-s02-typed-trust-and-provenance-admission]).

::: {.theorem #thm-rel-ch05-s02-typed-trust-and-provenance-admission title="Typed Testimonial Trust Composition, Provenance-Gated Admission Countermodel, and Append-Only Answerability Monotonicity" lean="D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align D5/S3/ConceptDynamics/ProvenanceAdmissionCountermodel.equal_content_does_not_determine_admission D5/S3/ConceptDynamics/History/AppendOnlyAnswerabilityMonotonicity.append_only_answerability_monotone"}
Within the vertical testimony and log model of [@def-rel-ch05-s02-testimony-dag-provenance-and-capture], the following three theorems hold:

1. **Transitive Trust Composition, Interface Alignment Equivalence, and Scope-Target Separation** (`typed_trust_composes_iff_interfaces_align`): For any reports $\mathrm{reportC}$, $\mathrm{reportB}$ and non-empty target $\mathrm{target}$, refinement composes transitively and is equivalent to fiber alignment:
   $$
   \mathrm{Refines}(\mathrm{reportB}, \mathrm{reportC}) \;\land\; \mathrm{Refines}(\mathrm{target}, \mathrm{reportB}) \implies \mathrm{Refines}(\mathrm{target}, \mathrm{reportC}), \qquad \mathrm{Refines}(\mathrm{target}, \mathrm{report}) \iff \mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target});
   $$
   whereas on $\mathrm{Bool} \times \mathrm{Bool}$, taking $\mathrm{reportB} = \mathrm{id}$, $\mathrm{reportC} = \mathrm{Prod.fst}$, $\mathrm{scope} = \mathrm{Prod.fst}$, and $\mathrm{target} = \mathrm{Prod.snd}$ satisfies $\mathrm{Refines}(\mathrm{target}, \mathrm{reportB})$ and $\mathrm{Refines}(\mathrm{scope}, \mathrm{reportC})$, yet $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$.
2. **Equal Propositional Content Does Not Determine Canonical Admission** (`equal_content_does_not_determine_admission`): In the space of Boolean reports equipped with content and provenance-verification flags, there exist two reports $r_{\mathrm{valid}}$ and $r_{\mathrm{forged}}$ with identical content and opposite admission outcomes:
   $$
   \mathrm{content}(r_{\mathrm{valid}}) = \mathrm{content}(r_{\mathrm{forged}}) \;\land\; \mathrm{admitted}(r_{\mathrm{valid}}) = \mathrm{true} \;\land\; \mathrm{admitted}(r_{\mathrm{forged}}) = \mathrm{false}.
   $$
3. **Monotonicity of Answerable Targets under Append-Only Log Extensions** (`append_only_answerability_monotone`): Let $\mathrm{oldLog} : \mathrm{Concept}(\mathrm{HistoryIndex}, \mathrm{OldLog})$ and $\mathrm{newLog} : \mathrm{Concept}(\mathrm{HistoryIndex}, \mathrm{NewLog})$ satisfy $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$ for some $\mathrm{projection} : \mathrm{NewLog} \to \mathrm{OldLog}$. Then for any target codomain $\mathrm{TargetValue}$:
   $$
   \mathrm{AnswerableTargets}(\mathrm{oldLog}) \subseteq \mathrm{AnswerableTargets}(\mathrm{newLog}).
   $$

:::

::: {.proof}
Clause (1) follows from `refinement_transitive`, `Function.factorsThrough_iff` on a non-empty target type, and the witness pair $(\mathrm{false}, \mathrm{false}), (\mathrm{false}, \mathrm{true}) \in \mathrm{Bool} \times \mathrm{Bool}$ where $\mathrm{Prod.fst}$ agrees while $\mathrm{Prod.snd}$ differs. Clause (2) exhibits two explicit Boolean reports both having $\mathrm{content} = \mathrm{true}$ while their provenance signature flags are $\mathrm{true}$ and $\mathrm{false}$ respectively, yielding $\mathrm{admitted}(r_{\mathrm{valid}}) = \mathrm{true} \neq \mathrm{false} = \mathrm{admitted}(r_{\mathrm{forged}})$ and refuting factorization through $\mathrm{content}$. In Clause (3), any target $T \in \mathrm{AnswerableTargets}(\mathrm{oldLog})$ admits a recovery map $f : \mathrm{OldLog} \to \mathrm{TargetValue}$ with $T = f \circ \mathrm{oldLog}$; substituting $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$ gives $T = (f \circ \mathrm{projection}) \circ \mathrm{newLog}$, placing $T$ in $\mathrm{AnswerableTargets}(\mathrm{newLog})$. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.2.3 Acyclic Provenance Correctness, Cutset-Hitting Resilience Duality, and Common-Provenance Collapse

Having established vertical chain alignment, we turn to the core structural claim of Newman's *Grammar of Assent* and Islamic *tawātur* theory: **how does horizontal multi-witness convergence bound epistemic risk, and when does an apparent multiplicity of witnesses suffer catastrophic collapse into single-point fragility?**

Three linked theorems govern this architecture. First, `source_formula_iff_valid_source_proof` proves that in any finite acyclic rule graph, the recursive provenance formula for a conclusion holds if and only if a valid proof tree uses only available primary source labels. Second, `source_cutset_hitting_duality` proves the exact combinatorial duality of testimonial resilience: **removing or corrupting a set of sources $K \subseteq S$ destroys the provability of a teaching if and only if $K$ intersects every inclusion-minimal proving witness set**; hence the network's proof resilience (least cutset size) equals the minimum hitting set cardinality. Third, `threshold_collapse_by_common_provenance` formalizes the fundamental hazard of textual and institutional criticism: for $n > 0$ witness roles, if the $n$ roles rest on **genuinely independent primary sources**, capturing all $n$ branches requires corrupting all $n$ source channels (capture threshold $= n$); if, however, all $n$ branches secretly factor through a **single shared upstream archetype**, corrupting that single source captures all $n$ branches simultaneously, collapsing the capture threshold from $n$ to $1$ (see [@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]).

Take the three-witness graph of the example in 5.2.5 and remove its sources one at a time.

::: {.viz src="covenant-testimony" preset="independent" height="500"}
**Three independent sources: three cuts to fail.** The witnesses $R_1, R_2, R_3$ trace back to $s_1, s_2, s_3$, and the conclusion $c$ holds as soon as one of them does, so its source formula is $s_1 \lor s_2 \lor s_3$. The rail removes the sources in turn: with two removed, $c$ still has a valid proof, and only the third removal cuts it. The minimal proof supports are three singletons; the least cut and the least hitting set both have size $3$, and so does the capture number.
:::

::: {.theorem #thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse title="Acyclic Source Formula Correctness, Source Cutset-Hitting Set Duality, and Threshold Collapse by Common Provenance" lean="D5/S3/ConceptDynamics/Provenance/AcyclicSourceFormulaCorrectness.source_formula_iff_valid_source_proof D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality D5/S3/ConceptDynamics/InstitutionalCapture/ThresholdCollapseByCommonProvenance.threshold_collapse_by_common_provenance"}
Within the acyclic provenance and multi-witness model of [@def-rel-ch05-s02-testimony-dag-provenance-and-capture], the following three theorems hold:

1. **Equivalence of Recursive Source Formulas and Valid Source Proofs on Finite Acyclic Graphs** (`source_formula_iff_valid_source_proof`): In any finite acyclic rule graph, for any available source set $\mathrm{AvailableSources}$ and conclusion node $c$, the recursive provenance formula holds if and only if $c$ admits a valid proof tree using only available sources:
   $$
   \mathrm{evalSourceFormula}(\mathrm{AvailableSources},\, c) \iff \mathrm{ValidSourceProof}(\mathrm{AvailableSources},\, c).
   $$
2. **Source Cutset-Hitting Set Duality and Proof Resilience Equality** (`source_cutset_hitting_duality`): For any monotone provability predicate $\mathrm{Provable}$ on finite subsets of $S$, a subset $K \subseteq S$ is a source cutset if and only if it hits every inclusion-minimal proving set in $\mathrm{MinimalProvingSets}(\mathrm{Provable})$, and the minimum cut cardinality equals the minimum hitting cardinality:
   $$
   \mathrm{IsSourceCutset}(\mathrm{Provable}, K) \iff \mathrm{IsHittingSet}\bigl(\mathrm{MinimalProvingSets}(\mathrm{Provable}),\, K\bigr), \qquad \mathrm{proofResilience}(\mathrm{Provable}) = \mathrm{minHittingCard}(\mathrm{Provable}).
   $$
3. **Capture Threshold Collapse under Shared Common Provenance versus Independent Provenance** (`threshold_collapse_by_common_provenance`): For every number of witness roles $n > 0$, the capture numbers of the independent provenance architecture $\mathcal{D}_{\mathrm{ind}}(n)$ and the shared common-provenance architecture $\mathcal{D}_{\mathrm{shared}}(n)$ satisfy:
   $$
   \mathrm{captureNumber}\bigl(\mathcal{D}_{\mathrm{ind}}(n)\bigr) = n, \qquad \mathrm{captureNumber}\bigl(\mathcal{D}_{\mathrm{shared}}(n)\bigr) = 1.
   $$

:::

::: {.proof}
Clause (1) proceeds by well-founded induction along the acyclic rule graph: at leaf source nodes, formula evaluation coincides with membership in $\mathrm{AvailableSources}$, and at derived nodes, existential quantification over applicable rules matches the inductive construction of a valid derivation tree from proved premises. In Clause (2), by finiteness and monotonicity, the remaining source set $S \setminus K$ is provable if and only if it contains some minimal proving set $M \subseteq S \setminus K$, which is equivalent to $K \cap M = \emptyset$; negating both sides yields the cutset-hitting equivalence, and taking minimum cardinalities equates `proofResilience` with `minHittingCard`. In Clause (3), under independent provenance $\mathcal{D}_{\mathrm{ind}}(n)$, branch $i$ reads out the $i$-th independent source coordinate, so any capturing set must include all $n$ channels; under shared provenance $\mathcal{D}_{\mathrm{shared}}(n)$, all $n$ branch readouts factor through a single shared channel, so a singleton source set captures every branch. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.2.4 Transmitter Reputation Sufficiency and Audit-Log Enforceability of Fiduciary Duty

How does a religious community evaluate the trustworthiness of an individual transmitter (*rāwī*) or fiduciary officeholder, and under what conditions can an institutional audit log enforce accountability for breaches of fiduciary duty?

In biographical transmitter criticism (*ʿilm al-rijāl*) and ecclesiastical oversight, a community compresses an agent's past record $\mathrm{history}(x)$ into a reputation score $\mathrm{reputation}(x) = \mathrm{score}(\mathrm{history}(x))$ and audits events $e \in E$ via a log readout $\mathrm{auditLog}(e)$ to classify duty violations $\mathrm{violation}(e) \in \mathrm{Bool}$. The following theorem establishes the exact necessary and sufficient conditions for both practices: a reputation score predicts true trustworthiness if and only if canonical trustworthiness refines reputation; and an audit log enforces exact Boolean violation classification if and only if the canonical violation target refines the audit log—whenever two events share the exact same audit log while differing in actual violation status, **every log-only classifier is forced to err on at least one of the two events** (see [@thm-rel-ch05-s02-reputation-and-audit-enforceability]).

::: {.theorem #thm-rel-ch05-s02-reputation-and-audit-enforceability title="Transmitter Reputation Sufficiency Criterion and Audit-Log Enforceability of Fiduciary Duty Violations" lean="D5/S3/ConceptDynamics/Trust/ReputationSufficiencyCriterion.reputation_sufficiency_criterion D5/S3/ConceptDynamics/Rights/ViolationEnforceabilityCriterion.violation_enforceability_criterion"}
Within the reputation and fiduciary audit model of [@def-rel-ch05-s02-testimony-dag-provenance-and-capture], the following three properties hold:

1. **Historical Reputation Sufficiency Criterion** (`reputation_sufficiency_criterion`): For $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history} : X \to \mathrm{Score}$ and $\mathrm{trustworthiness} : X \to \mathrm{Trustworthiness}$, exact prediction into $\mathrm{TargetImage}(\mathrm{trustworthiness})$ is equivalent to canonical target refinement:
   $$
   \Bigl(\exists \mathrm{predictor},\; \forall x \in X,\; \bigl(\mathrm{predictor}(\mathrm{reputation}(x))\bigr).1 = \mathrm{trustworthiness}(x)\Bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}),\, \mathrm{reputation}\bigr).
   $$
   Any colliding pair $x, y \in X$ with $\mathrm{reputation}(x) = \mathrm{reputation}(y)$ and $\mathrm{trustworthiness}(x) \neq \mathrm{trustworthiness}(y)$ forces $\mathrm{Setoid.ker}(\mathrm{reputation}) \neq \mathrm{Setoid.ker}(\mathrm{trustworthiness})$.
2. **Audit-Log Enforceability Criterion** (`violation_enforceability_criterion`, first clause): On an inhabited event space $E$ with audit log $\mathrm{auditLog} : E \to L$ and Boolean violation target $\mathrm{violation} : E \to \mathrm{Bool}$, exact Boolean classification from the audit log exists if and only if the canonical violation readout refines the log:
   $$
   \bigl(\exists \mathrm{classifier} : L \to \mathrm{Bool},\; \mathrm{violation} = \mathrm{classifier} \circ \mathrm{auditLog}\bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{violation}),\, \mathrm{auditLog}\bigr).
   $$
3. **Mandatory Classification Error under Audit-Log Collisions** (`violation_enforceability_criterion`, second clause): If there exist events $e_1, e_2 \in E$ with $\mathrm{auditLog}(e_1) = \mathrm{auditLog}(e_2)$ and $\mathrm{violation}(e_1) \neq \mathrm{violation}(e_2)$, then every log-only classifier $\mathrm{classifier} : L \to \mathrm{Bool}$ errs on at least one of them: $\mathrm{classifier}(\mathrm{auditLog}(e_1)) \neq \mathrm{violation}(e_1)$ or $\mathrm{classifier}(\mathrm{auditLog}(e_2)) \neq \mathrm{violation}(e_2)$.

:::

::: {.proof}
In Clause (1), subtype extensionality `Subtype.ext` on $\mathrm{TargetImage}(\mathrm{trustworthiness})$ identifies pointwise prediction with factorization of `canonicalTargetReadout`, and any colliding pair separates the two equivalence kernels. In Clause (2), on an inhabited type $E$, whole-codomain factorization $\mathrm{violation} = \mathrm{classifier} \circ \mathrm{auditLog}$ is equivalent to refinement of `canonicalTargetReadout`. In Clause (3), when $\mathrm{auditLog}(e_1) = \mathrm{auditLog}(e_2)$ and $\mathrm{violation}(e_1) \neq \mathrm{violation}(e_2)$, any map $\mathrm{classifier}$ assigns a single Boolean value $\mathrm{classifier}(\mathrm{auditLog}(e_1)) = \mathrm{classifier}(\mathrm{auditLog}(e_2))$ to both events, which cannot equal two distinct Booleans simultaneously. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.2.5 Worked Hand Calculation: Three-Witness Hitting Resilience versus Single-Archetype Collapse

We trace an explicit finite calculation for $n = 3$ witness branches, contrasting genuine multi-source convergence (*mutawātir* / Newman's converging cable) against three regional redactions copied from a single bottleneck archetype (see [@ex-rel-ch05-s02-four-witness-dag-and-common-source-collapse]).

::: {.example #ex-rel-ch05-s02-four-witness-dag-and-common-source-collapse title="Worked Calculation of Cutset-Hitting Resilience and Common-Archetype Threshold Collapse Across Three Witness Branches"}
Suppose a canonical teaching $c$ is attested across three regional witness roles (such as three apostolic sees, three hadith transmission lines, or three monastic recensions) $R_1, R_2, R_3$, where $c$ is accepted whenever at least one witness role has a valid source proof. We compare two underlying acyclic provenance graphs $\mathcal{G}_{\mathrm{ind}}$ and $\mathcal{G}_{\mathrm{shared}}$:

1. **Architecture A (Three Independent Primary Sources $\mathcal{G}_{\mathrm{ind}}$, modeling *tawātur* and Newman's converging strands)**: Let the primary witness set be $S = \{s_1, s_2, s_3\}$, where each role $R_i$ derives independently from $s_i$ via $s_i \to R_i \to c$. Then the recursive Boolean provenance formula is $\mathrm{sourceFormula}_{\mathrm{ind}}(c) = s_1 \lor s_2 \lor s_3$, and the family of inclusion-minimal proving witness sets consists of three singletons $\mathcal{M}_{\mathrm{ind}} = \{\{s_1\}, \{s_2\}, \{s_3\}\}$. By [@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse], clauses (2)–(3), any source cutset $K \subseteq S$ must hit $\{s_1\}$, $\{s_2\}$, and $\{s_3\}$ simultaneously, so the unique minimal hitting cutset is $K^* = \{s_1, s_2, s_3\}$:
   $$
   \mathrm{proofResilience}(\mathcal{G}_{\mathrm{ind}}) = \mathrm{minHittingCard}(\mathcal{M}_{\mathrm{ind}}) = |\{s_1, s_2, s_3\}| = 3, \qquad \mathrm{captureNumber}(\mathcal{G}_{\mathrm{ind}}) = 3.
   $$
   Even if two transmission lines are lost or corrupted ($|K| = 2$), the remaining independent witness preserves valid provability.
2. **Architecture B (Three Regional Redactions Sharing a Single Bottleneck Archetype $\mathcal{G}_{\mathrm{shared}}$)**: Outwardly, all three roles $R_1, R_2, R_3$ still report identical propositional content ($\mathrm{content}(R_1)=\mathrm{content}(R_2)=\mathrm{content}(R_3)=1$); however, genealogical analysis reveals that all three derive from a single intermediate redactor $s_0$ via $s_0 \to R_i \to c$ ($i = 1, 2, 3$). The unique minimal proving set collapses to $\{s_0\}$, reducing both proof resilience and the capture threshold to $1$.
3. **Provenance-Gated Admission Audit**: If a fourth manuscript $R_{\mathrm{forged}}$ reproduces the exact wording of $R_1$ ($\mathrm{content} = 1$) but lacks a valid provenance signature ($\mathrm{sig} = 0$), [@thm-rel-ch05-s02-typed-trust-and-provenance-admission], clause (2), yields $\mathrm{admitted}(R_1) = 1 \neq 0 = \mathrm{admitted}(R_{\mathrm{forged}})$.

The resilience and capture metrics across the two provenance architectures are summarized below:

| Provenance Architecture | Visible Witness Roles $n$ | Recursive Source Formula $\mathrm{sourceFormula}(c)$ | Minimal Proving Sets $\mathcal{M}$ | Minimal Hitting Cutset $K^*$ | Proof Resilience / Capture Threshold | Epistemic Risk Diagnosis (MODEL) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architecture A: $\mathcal{G}_{\mathrm{ind}}$** | $3$ ($R_1, R_2, R_3$) | $s_1 \lor s_2 \lor s_3$ | $\{\{s_1\}, \{s_2\}, \{s_3\}\}$ | $\{s_1, s_2, s_3\}$ | **$3$** | **Genuine multi-source resilience**: all 3 sources must fail |
| **Architecture B: $\mathcal{G}_{\mathrm{shared}}$** | $3$ ($R_1, R_2, R_3$) | $s_0 \lor s_0 \lor s_0 \equiv s_0$ | $\{\{s_0\}\}$ | $\{s_0\}$ | **$1$** | **Common-provenance collapse**: single point of failure at $s_0$ |

:::

Architecture B changes only one thing: all three witnesses copy the same source.

::: {.viz src="covenant-testimony" preset="shared" height="500"}
**A common source: one cut, all three lost.** $R_1, R_2, R_3$ all trace back to $s_0$, and the source formula $s_0 \lor s_0 \lor s_0$ collapses to $s_0$. Removing the single source $s_0$ makes $c$ unprovable; the least cut and the capture number both fall from $3$ to $1$. The dashed $R_4$ is the forged copy $R_{\mathrm{forged}}$ of item 3: it has the content of $R_1$, fails the signature check, and is not admitted.
:::

::: {.remark #rem-rel-ch05-s02-augustine-newman-isnad-paradosis title="Textual Provenance and Model Boundaries: Augustine's De Utilitate Credendi, Newman's Grammar of Assent, Isnād Criticism, and Canonical Councils"}
Our formalization of testimonial transmission and fiduciary trust connects four classical traditions of theological epistemology and textual criticism while respecting strict mathematical boundaries:

1. **Augustine's *De utilitate credendi* and Fiduciary Trust (*Fides*)**: In *De utilitate credendi* (especially Chapters 10–12) and *De fide rerum quae non videntur*, Augustine argues that testimonial trust is not an irrational leap but a structured epistemic bridge indispensable for finite rational agents. [@thm-rel-ch05-s02-typed-trust-and-provenance-admission], clause (1), formalizes trustworthy transmission as typed concept refinement satisfying fiber alignment (`InterfacesAlign`).
2. **John Henry Newman's *Grammar of Assent* and Converging Independent Strands**: In *An Essay in Aid of a Grammar of Assent* (1870, Chapters 8–9), Newman explains how real assent rests on the convergence of independent probabilities rather than a single fragile syllogism. [@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse], clauses (2)–(3), proves the exact combinatorial condition under which Newman's cable holds: its minimal proving source sets must be disjoint (giving hitting resilience $n$), whereas hidden dependence on a single common archetype collapses the capture number to $1$.
3. **Hadith *Isnād* Science, Apostolic *Paradosis*, and Buddhist *Saṃgīti***: Classical Islamic hadith methodology (as codified by al-Khaṭīb al-Baghdādī and Ibn Ḥajar al-ʿAsqalānī) distinguishing concurrent *mutawātir* chains from single-strand *āḥād* reports and auditing transmitter integrity (*ʿadāla*) and accuracy (*ḍabṭ*), alongside early Christian *paradosis* and Buddhist council verification of *evaṃ mayā śrutam*, map directly onto `source_cutset_hitting_duality`, `equal_content_does_not_determine_admission`, and `reputation_sufficiency_criterion`. Within the Lean 4 kernel, these declarations are pure mathematical theorems on finite acyclic graphs, monotone hypergraph hitting sets, quotient kernels, and Boolean classifiers; their application to historical scriptural transmission constitutes an explicit comparative-theological model (**MODEL**).

:::

With both pillars of Chapter 5 in place—monotone covenantal self-binding and multi-source testimonial resilience—we are prepared to confront the ultimate test of any covenantal tradition in Chapter 6: how theodicy and eschatological restoration address innocent suffering and irreversible historical loss.
