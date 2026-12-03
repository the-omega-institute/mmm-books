# 5.1 The Biblical Covenantal Tradition, Thomistic Vow Theology, and Monotone Contract Refinement

In the introduction to Chapter 5, we characterized the trans-generational ethical architecture of religious traditions as a system of assumption-guarantee contracts and testimonial transmission. This section examines the first pillar of that architecture: **how sacred covenants and religious vows shape moral agency over time through monotone self-constraint, and why the normative state of a covenantal commitment can never be reduced to an instantaneous physical outcome or an external ritual letter**.

In the Hebrew Bible, covenant (*berīt*, rendered $\delta\iota\alpha\theta\acute{\eta}\kappa\eta$ in the Septuagint) is not a one-off commercial transaction; it unfolds across redemptive history as a monotone sequence of contract refinements that progressively widen the domain of situational assumptions while tightening the inner guarantee of fidelity. Moving from the universal Noahic covenant with all living creatures (Genesis 9) and the Abrahamic covenant of promise (Genesis 15 and 17), through the Mosaic covenant at Sinai inscribed on stone tablets and sanctuary statutes (Exodus 19–24), the trajectory culminates in the prophetic promise of the New Covenant in Jeremiah 31:31–34: "I will put my law within them, and I will write it on their hearts." In medieval scholastic theology, Thomas Aquinas (*Summa Theologiae* II-II, q. 88, a. 1–12) develops a rigorous formal account of the vow (*votum*): a vow does not inform God of something God lacks, but binds a rational agent to God concerning a better good (*de meliori bono*). By appending a vow to one's normative ledger, the agent transforms an otherwise optional counsel of perfection into an immovably bound moral obligation (*ST* II-II, q. 88, a. 6). In Mahāyāna Buddhism, the Bodhisattva's progression from the Four Encompassing Vows (*praṇidhāna*) to the threefold pure precepts (*tri-vidha-śīla* in the *Brahmajāla Sūtra* and the *Bodhisattvabhūmi*) exhibits an analogous trajectory of monotone self-binding across an expanding horizon of sentient beings.

Why does Aquinas argue that performing a good work under a vow holds greater moral and religious worth than performing the exact same external act without a vow (*ST* II-II, q. 88, a. 6)? And why must an external ritual verification interface remain structurally incomplete for future obligations unless the covenant is inscribed directly upon the full internal state (Jeremiah 31:33)? We answer these questions using the machine-verified concept dynamics of contract refinement, self-constraint monotonicity, commitment normative state joins, and non-faithful interface incompleteness.

---

## 5.1.1 Formal Definitions of Covenantal Refinement, Vow Ledgers, and the Normative State Join

To formalize covenantal progression and vow binding, we track four interrelated structures: first, **assumption expansion and guarantee tightening** across situational inputs $I$ and action outputs $O$; second, the **monotone shrinkage of consistent actions** whenever an agent appends a new vow entry to a normative ledger at state $x \in X$, together with the invariance of a protected set of covenantal rights across finite action sequences; third, the **commitment normative state join** $\mathrm{conceptJoin}(\mathrm{endpoint}, \mathrm{committedPermissions})$ separating histories that reach the same physical endpoint with different committed permission sets; and fourth, the structural limits of external ritual interfaces and coarse history logs when confronted with **collision-separating obligations** and **current covenantal consent**. We state these definitions below (see [@def-rel-ch05-s01-covenant-ledger-and-normative-join]).

::: {.definition #def-rel-ch05-s01-covenant-ledger-and-normative-join title="Covenantal Contract Refinement, Self-Constraint Vow Ledgers, Commitment Normative State Joins, and Rights Invariance"}
In our formal model (**MODEL**) of biblical covenant theology, Thomistic vows, and Bodhisattva precept discipline, we define four core structures:

1. **Assumption-Guarantee Covenantal Refinement and Safe Rights Invariants**: Let $I$ be a type of situational inputs, $O$ a type of action outputs, and $\mathrm{implementation} : I \to O$ a conduct map. Given a weak covenant $(A, G)$ and a strong covenant $(A', G')$ with assumption sets $A, A' \subseteq I$ and guarantee sets $G, G' \subseteq O$, the strong covenant **refines** the weak covenant if $A \subseteq A'$ (expanded situational scope) and $G' \subseteq G$ (tightened conduct standard). Given a state space $X$ and a designated **safe rights set** $S \subseteq X$, an atomic permitted action $a : X \to X$ preserves safe rights if $\forall x \in S,\, a(x) \in S$.
2. **Appended Vow Ledgers and Consistent Action Sets**: Let $R$ be a type of recorded vow or precept entries, where each entry $r \in R$ specifies an admissibility predicate $\mathrm{compatible}(r, x, a)$ at state $x \in X$ for action $a \in \mathrm{Action}$. For any finite vow ledger $L : \mathrm{List}(R)$, the set of **consistent actions** available at state $x$ is:
   $$
   \mathrm{consistentActions}(L, x) = \bigl\{a \in \mathrm{Action} \;\big|\; \forall r \in L,\; \mathrm{compatible}(r, x, a)\bigr\}.
   $$
3. **Physical Endpoints and the Commitment Normative State Join**: Let $\mathrm{History}$ be a space of agent histories, $\mathrm{endpoint} : \mathrm{Concept}(\mathrm{History}, \mathrm{PhysicalState})$ the physical endpoint readout, and $\mathrm{committedPermissions} : \mathrm{Concept}(\mathrm{History}, \mathrm{Set}(\mathrm{Policy}))$ the set of permitted future policies determined by the agent's historical commitments. Their **commitment normative state join** is the concept join:
   $$
   \mathrm{normativeJoin} = \mathrm{conceptJoin}(\mathrm{endpoint},\, \mathrm{committedPermissions}) : \mathrm{History} \to \mathrm{PhysicalState} \times \mathrm{Set}(\mathrm{Policy}).
   $$
   A path evaluation map $\mathrm{evaluation} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Evaluation})$ is **history-sensitive** if there exist paths $p_1, p_2 \in \mathrm{Path}$ with $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ and $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$.
4. **External Ritual Interface Collisions and Current Consent Readouts**: Let $X$ be a state space of inner dispositions, $\mathrm{interface} : \mathrm{Concept}(X, B)$ an external ritual verification readout, and $\mathrm{collisionObligation}(x) : X \to \mathrm{Bool}$ the Boolean indicator obligation separating $x \in X$. Let $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$ be a recorded history readout and $\mathrm{currentConsent} : \mathrm{Concept}(X, \mathrm{Bool})$ the agent's present covenantal consent readout.

:::

---

## 5.1.2 Monotone Contract Refinement, Vow-Ledger Self-Constraint, and Safe Rights Invariance

Clauses (1) and (2) of [@def-rel-ch05-s01-covenant-ledger-and-normative-join] formalize the cumulative fulfillment logic of covenantal ethics and monastic vows. In the Sermon on the Mount (Matthew 5:17–48), the repeated formula "You have heard that it was said to those of ancient times... But I say to you" operates by simultaneous assumption expansion and guarantee tightening: where the baseline legal statute governs overt civil conflicts $A$ and prohibits external homicide or perjury $G$, the interiorized covenant expands the assumption domain to every interpersonal encounter and inner provocation $A' \supseteq A$ while tightening the guarantee set to non-anger, reconciliation, and transparent truthfulness $G' \subseteq G$. Similarly, in Mahāyāna Vinaya literature, individual liberation precepts (*prātimokṣa*) require non-harm $G$ within monastic contexts $A$, whereas Bodhisattva vows (*praṇidhāna*) expand the assumption domain to all sentient beings across all realms $A'$ and tighten the guarantee to active compassionate skillful means $G'$.

Furthermore, as an agent progressively appends vows to a normative ledger $L$—moving from basic lay precepts to formal monastic vows or the Thomistic evangelical counsels of poverty, chastity, and obedience—each appended record $r$ monotonically shrinks the set of consistent actions at any state $x$: $\mathrm{consistentActions}(L \mathbin{+\!+} [r], x) \subseteq \mathrm{consistentActions}(L, x)$. Far from being an arbitrary loss of agency, this self-imposed restriction ensures that every permitted atomic action preserves the covenantal safe set $S \subseteq X$, so that any finite sequence of permitted actions maintains the community within $S$ (see [@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]).

Take the four actions and three records of the example in 5.1.5 and append the records to the ledger one at a time.

::: {.viz src="covenant-testimony" preset="vows" height="500"}
**Each vow closes one path.** In the situation $x_0$ there are four actions: $a_1$ predatory self-enrichment, $a_2$ neutral self-preservation, $a_3$ discretionary almsgiving, $a_4$ vow-bound perpetual almsgiving. $r_1$ rules out $a_1$, $r_2$ rules out $a_2$, and $r_3$ rules out $a_3$. As the ledger grows from $L_0 = []$ to $L_3 = [r_1, r_2, r_3]$, the consistent actions $\mathrm{consistentActions}(L_k, x_0)$ narrow from $4$ to $1$, each stage a subset of the one before.
:::

::: {.theorem #thm-rel-ch05-s01-monotone-refinement-and-vow-ledger title="Strong-to-Weak Covenantal Refinement, Vow-Ledger Monotone Shrinkage, and Finite-Sequence Rights Invariance" lean="D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Agency/SelfConstraintMonotonicity.appended_record_shrinks_consistent_actions D5/S3/ConceptDynamics/Rights/FiniteActionRightsInvariance.finite_action_sequence_preserves_rights"}
Within the covenant and vow-ledger model of [@def-rel-ch05-s01-covenant-ledger-and-normative-join], the following three theorems hold:

1. **Refinement of Weak Covenants by Strong Covenants** (`strong_contract_refines_weak`): Let $A \subseteq A' \subseteq I$ and $G' \subseteq G \subseteq O$. If $\mathrm{implementation} : I \to O$ satisfies the strong covenant ($\forall i \in A',\, \mathrm{implementation}(i) \in G'$), then it satisfies the weak covenant:
   $$
   \forall i \in A,\quad \mathrm{implementation}(i) \in G.
   $$
2. **Monotone Shrinkage of Consistent Actions under Appended Vows** (`appended_record_shrinks_consistent_actions`): For any state $x \in X$, existing vow ledger $L : \mathrm{List}(R)$, and newly appended vow entry $r \in R$, the actions compatible with the extended ledger form a subset of those compatible with the original ledger:
   $$
   \mathrm{consistentActions}(L \mathbin{+\!+} [r],\, x) \subseteq \mathrm{consistentActions}(L,\, x).
   $$
3. **Invariance of Safe Covenantal Rights across Finite Action Sequences** (`finite_action_sequence_preserves_rights`): Let $S \subseteq X$ be a designated safe rights set. If every atomic action $a \in \mathrm{actions}$ in a finite list $\mathrm{actions} : \mathrm{List}(X \to X)$ maps $S$ into $S$ ($\forall x \in S,\, a(x) \in S$), then applying the entire finite sequence in order also maps $S$ into $S$:
   $$
   \forall x \in S,\quad \mathrm{applySequence}(\mathrm{actions}, x) \in S.
   $$

:::

::: {.proof}
In Clause (1), for any $i \in A$, the inclusion $A \subseteq A'$ yields $i \in A'$, the strong covenant hypothesis gives $\mathrm{implementation}(i) \in G'$, and $G' \subseteq G$ concludes $\mathrm{implementation}(i) \in G$. In Clause (2), for any action $a \in \mathrm{consistentActions}(L \mathbin{+\!+} [r], x)$ and any entry $r_0 \in L$, list membership `List.mem_append_left` implies $r_0 \in L \mathbin{+\!+} [r]$, whence $\mathrm{compatible}(r_0, x, a)$ holds and $a \in \mathrm{consistentActions}(L, x)$. Clause (3) proceeds by structural induction on the list $\mathrm{actions}$: the empty list `[]` acts as the identity on $S$, and in the inductive step the head action maps $x \in S$ to $a(x) \in S$, after which the induction hypothesis for the tail list concludes $\mathrm{applySequence}(\mathrm{actions}, x) \in S$. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.1.3 The Thomistic Vow-Binding Problem: Normative State Joins and History Irreducibility

We now address Thomas Aquinas's classic theological question in *Summa Theologiae* II-II, q. 88, a. 6: **Why does performing an act of almsgiving or fasting under a vow differ structurally from performing the exact same external act without a vow?**

Suppose an observer records only the instantaneous physical outcome $\mathrm{endpoint}(h) \in \mathrm{PhysicalState}$ produced at the end of a history $h$ (for example, ten silver coins transferred to the poor, or a day of abstinence completed). Then a history $h_1$ in which the agent acted under a sacred vow and a history $h_2$ in which the agent acted on a passing impulse reach the exact same physical endpoint: $\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$. Yet because $h_1$ includes an irrevocable vow commitment, its set of permitted future policies $\mathrm{committedPermissions}(h_1)$ excludes abandoning the commitment tomorrow, whereas the unvowed history $h_2$ retains that permissive option: $\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$.

Theorems `commitment_normative_state_join` and `history_sensitive_evaluation_not_outcome_reducible` prove two decisive consequences: whenever two histories share a physical endpoint while differing in committed permissions or covenantal evaluation, **neither committed permissions nor history-sensitive moral evaluation can factor through the physical endpoint alone**; furthermore, any normative state concept $\mathrm{normativeState}$ that retains both the physical endpoint and the committed permissions must refine their **concept join** $\mathrm{conceptJoin}(\mathrm{endpoint}, \mathrm{committedPermissions})$ (see [@thm-rel-ch05-s01-normative-join-and-history-irreducibility]).

The two histories of the example in 5.1.5 are such a pair.

::: {.viz src="covenant-testimony" preset="endpoint" height="500"}
**One endpoint, two commitments.** $h_{\mathrm{free}}$ holds the ledger $L_2$ and chooses $a_3$; $h_{\mathrm{vowed}}$ holds $L_3$ and chooses $a_4$. Both give ten silver coins, so both end in the physical state $e_0$. The rail switches through three readouts. Read by the endpoint, the two histories look the same but are evaluated differently, and none of the $16$ candidates for a $\mathrm{statePermissions}$ that reads only the endpoint works. The committed permissions $\{a_3, a_4\}$ and $\{a_4\}$ tell them apart, and so does their concept join, from which the evaluation can be read.
:::

::: {.theorem #thm-rel-ch05-s01-normative-join-and-history-irreducibility title="Universal Property of the Commitment Normative State Join and Outcome-Irreducibility of History-Sensitive Evaluation" lean="D5/S3/ConceptDynamics/NormativeStructure/CommitmentNormativeStateJoin.commitment_normative_state_join D5/S3/ConceptDynamics/NormativeStructure/HistorySensitiveOutcomeReductionObstruction.history_sensitive_evaluation_not_outcome_reducible"}
Within the historical commitment and evaluation model of [@def-rel-ch05-s01-covenant-ledger-and-normative-join], the following three properties hold:

1. **Non-Factorizability of Committed Permissions through Physical Endpoints** (`commitment_normative_state_join`, first clause): If there exist two histories $h_1, h_2 \in \mathrm{History}$ with $\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$ and $\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$, then no endpoint-only permission map factors the committed permissions:
   $$
   \neg\exists \mathrm{statePermissions} : \mathrm{PhysicalState} \to \mathrm{Set}(\mathrm{Policy}),\quad \mathrm{committedPermissions} = \mathrm{statePermissions} \circ \mathrm{endpoint}.
   $$
2. **Universal Refinement Property of the Commitment Normative State Join** (`commitment_normative_state_join`, second clause): For every normative state readout $\mathrm{normativeState} : \mathrm{Concept}(\mathrm{History}, \mathrm{NormativeState})$ that refines both $\mathrm{endpoint}$ and $\mathrm{committedPermissions}$, $\mathrm{normativeState}$ refines their concept join:
   $$
   \mathrm{Refines}(\mathrm{endpoint}, \mathrm{normativeState}) \;\land\; \mathrm{Refines}(\mathrm{committedPermissions}, \mathrm{normativeState}) \implies \mathrm{Refines}\bigl(\mathrm{conceptJoin}(\mathrm{endpoint}, \mathrm{committedPermissions}),\, \mathrm{normativeState}\bigr).
   $$
3. **Irreducibility of History-Sensitive Covenantal Evaluation to Outcome-Only Readouts** (`history_sensitive_evaluation_not_outcome_reducible`): For any outcome map $\mathrm{endpoint} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Outcome})$ and evaluation map $\mathrm{evaluation} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Evaluation})$, if there exist $p_1, p_2 \in \mathrm{Path}$ with $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ and $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$, then no outcome-only function can factor the evaluation:
   $$
   \neg\exists \mathrm{outcomeEvaluation} : \mathrm{Outcome} \to \mathrm{Evaluation},\quad \mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}.
   $$

:::

::: {.proof}
In Clause (1), if a map $\mathrm{statePermissions}$ satisfied $\mathrm{committedPermissions} = \mathrm{statePermissions} \circ \mathrm{endpoint}$, evaluating both sides on $h_1$ and $h_2$ under $\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$ would force $\mathrm{committedPermissions}(h_1) = \mathrm{committedPermissions}(h_2)$, contradicting $\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$. Clause (2) follows directly from `concept_join_universal`. In Clause (3), given a history-sensitive witness pair $(p_1, p_2)$ with $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ and $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$, any putative factorization $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$ would yield $\mathrm{evaluation}(p_1) = \mathrm{evaluation}(p_2)$, a contradiction. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.1.4 Future Obligation Incompleteness of Ritual Interfaces and Limits of Historical Consent Logs

If covenantal permissions cannot be collapsed into instantaneous physical outcomes, can an external ritual interface or a frozen historical archive conversely determine every future obligation and present covenantal consent?

Jeremiah 31:31–34 and Aquinas's distinction between an interior vow of the heart and a merely external vow of the lips (*ST* II-II, q. 88, a. 1) correspond to a pair of complementary boundary theorems. First, `nonfaithful_interface_future_incomplete` proves that whenever an external ritual verification interface $\mathrm{interface} : X \to B$ is non-injective—merging two distinct inner dispositions $x \neq y$ into the same outward ritual mark $\mathrm{interface}(x) = \mathrm{interface}(y)$—the collision-separating Boolean obligation $\mathrm{collisionObligation}(x)$ cannot factor through $\mathrm{interface}$; conversely, completeness across all Boolean obligations forces $\mathrm{interface}$ to be **injective** (inscribed directly upon the full internal state $X$). Second, `current_consent_not_history_only` proves that whenever present living consent $\mathrm{currentConsent} : \mathrm{Concept}(X, \mathrm{Bool})$ does not factor through a recorded history readout $\mathrm{history}$, no rule factoring solely through $\mathrm{history}$ can reproduce $\mathrm{currentConsent}$ (see [@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit]).

On the four states used in Section 5.4 of the chapter, the injective half can be seen directly.

::: {.viz src="covenant-testimony" preset="heart" height="500"}
**Written on the heart: an injective interface.** The heart interface $q(a, b) = (a, b)$ puts each of the four states in its own fiber, so there is no colliding pair, and all $16$ Boolean obligations on $X = \mathrm{Bool} \times \mathrm{Bool}$ can be written $c \circ q$. Switch back to the ritual interface $q(a, b) = a$ and only $4$ remain.
:::

::: {.theorem #thm-rel-ch05-s01-interface-incompleteness-and-consent-limit title="Future Obligation Incompleteness of Non-Faithful Ritual Interfaces and Irreducibility of Current Consent to History Logs" lean="D5/S3/ConceptDynamics/Contracts/FutureObligationIncompleteness.nonfaithful_interface_future_incomplete D5/S3/ConceptDynamics/NormativeStructure/CurrentConsentFactorization.current_consent_not_history_only"}
Within the verification interface and history readout model of [@def-rel-ch05-s01-covenant-ledger-and-normative-join], the following three boundary properties hold:

1. **Future Collision-Obligation Incompleteness of Non-Faithful Interfaces** (`nonfaithful_interface_future_incomplete`, first clause): For any concept interface $\mathrm{interface} : \mathrm{Concept}(X, B)$, if $\mathrm{interface}$ is non-injective ($\neg\mathrm{Function.Injective}(\mathrm{interface})$), there exist distinct states $x \neq y \in X$ with $\mathrm{interface}(x) = \mathrm{interface}(y)$ and $\mathrm{collisionObligation}(x)(x) \neq \mathrm{collisionObligation}(x)(y)$ such that no factor map implements the obligation:
   $$
   \neg\exists \mathrm{factor} : B \to \mathrm{Bool},\quad \mathrm{collisionObligation}(x) = \mathrm{factor} \circ \mathrm{interface}.
   $$
2. **Injectivity Criterion for Complete Boolean Obligation Factorizability** (`nonfaithful_interface_future_incomplete`, second clause): Conversely, if every Boolean obligation $\mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool})$ factors through $\mathrm{interface}$, then $\mathrm{interface}$ is injective:
   $$
   \bigl(\forall \mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool}),\; \mathrm{Refines}(\mathrm{obligation}, \mathrm{interface})\bigr) \implies \mathrm{Function.Injective}(\mathrm{interface}).
   $$
3. **Non-Reproducibility of Current Covenantal Consent from Insufficient History Readouts** (`current_consent_not_history_only`): For any history readout $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$ and present consent readout $\mathrm{currentConsent} : \mathrm{Concept}(X, \mathrm{Bool})$, if $\mathrm{currentConsent}$ does not refine $\mathrm{history}$, then no Boolean system factoring through $\mathrm{history}$ can equal $\mathrm{currentConsent}$:
   $$
   \neg\mathrm{Refines}(\mathrm{currentConsent},\, \mathrm{history}) \implies \neg\exists \mathrm{system} : \mathrm{Concept}(X, \mathrm{Bool}),\quad \mathrm{Refines}(\mathrm{system}, \mathrm{history}) \;\land\; \mathrm{system} = \mathrm{currentConsent}.
   $$

:::

::: {.proof}
In Clause (1), non-injectivity yields a colliding pair $x \neq y$ with $\mathrm{interface}(x) = \mathrm{interface}(y)$, on which $\mathrm{collisionObligation}(x)$ evaluates to $\mathrm{true}$ at $x$ and $\mathrm{false}$ at $y$, so `informed_disclosure_defect` rules out factorization through $\mathrm{interface}$. In Clause (2), if every Boolean obligation factors through $\mathrm{interface}$, any putative collision $x \neq y$ is refuted by factoring $\mathrm{collisionObligation}(x)$. In Clause (3), if there existed $\mathrm{system}$ satisfying $\mathrm{Refines}(\mathrm{system}, \mathrm{history})$ and $\mathrm{system} = \mathrm{currentConsent}$, substituting the equality into the refinement predicate would yield $\mathrm{Refines}(\mathrm{currentConsent}, \mathrm{history})$, directly contradicting the hypothesis $\neg\mathrm{Refines}(\mathrm{currentConsent}, \mathrm{history})$. The full proof is checked by the Lean 4 kernel.
:::

---

## 5.1.5 Worked Hand Calculation: Three-Stage Vow Ledger Shrinkage and Thomistic Endpoint Separation

We illustrate monotone vow-ledger shrinkage and the commitment normative state join with an explicit finite calculation over a four-action ethical space (see [@ex-rel-ch05-s01-three-stage-vow-ledger-and-endpoint-collision]).

::: {.example #ex-rel-ch05-s01-three-stage-vow-ledger-and-endpoint-collision title="Worked Calculation of Three-Stage Vow-Ledger Shrinkage and Thomistic Same-Endpoint Vow Separation"}
Consider an agent at situational state $x_0 \in X$ choosing from a four-element action space $\mathrm{Action} = \{a_1, a_2, a_3, a_4\}$:

- $a_1$: **Predatory self-enrichment** (harms others for personal gain);
- $a_2$: **Neutral self-preservation** (commits no harm, but offers no charitable aid);
- $a_3$: **Discretionary almsgiving** (gives ten silver coins today while retaining permission to cease giving tomorrow);
- $a_4$: **Vow-bound perpetual almsgiving** (gives ten silver coins today under an irrevocable vow binding future conduct).

**Step 1: Three-Stage Vow-Ledger Appending and Monotone Shrinkage**. Consider three successively appended normative records: $r_1$ is the baseline Decalogue/five-precept prohibition of harm (excluding $a_1$); $r_2$ is the evangelical counsel or Bodhisattva precept of active beneficence (excluding neutral inaction $a_2$); and $r_3$ is a formal Thomistic vow (*votum*) or Bodhisattva vow (*praṇidhāna*) binding future fidelity (excluding revocable discretionary action $a_3$). Evaluating the consistent action sets stage by stage under [@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger], clause (2), gives:
$$
\begin{aligned}
L_0 = [] &\implies \mathrm{consistentActions}(L_0, x_0) = \{a_1, a_2, a_3, a_4\} \quad (\text{cardinality } 4), \\
L_1 = [r_1] &\implies \mathrm{consistentActions}(L_1, x_0) = \{a_2, a_3, a_4\} \quad (\text{cardinality } 3), \\
L_2 = [r_1, r_2] &\implies \mathrm{consistentActions}(L_2, x_0) = \{a_3, a_4\} \quad (\text{cardinality } 2), \\
L_3 = [r_1, r_2, r_3] &\implies \mathrm{consistentActions}(L_3, x_0) = \{a_4\} \quad (\text{cardinality } 1).
\end{aligned}
$$
This exhibits the strict monotone inclusion chain $\{a_4\} \subset \{a_3, a_4\} \subset \{a_2, a_3, a_4\} \subset \{a_1, a_2, a_3, a_4\}$.

**Step 2: Thomistic Normative State Join at a Shared Physical Endpoint**. Compare two histories $h_{\mathrm{free}}$ (acting under ledger $L_2$ via $a_3$ to donate ten silver coins today) and $h_{\mathrm{vowed}}$ (acting under ledger $L_3$ via $a_4$ to donate the same ten silver coins today):

| History $h$ | Active Vow Ledger $L$ | Physical Endpoint $\mathrm{endpoint}(h)$ | Committed Permission Set $\mathrm{committedPermissions}(h)$ | Normative State Join $\mathrm{normativeJoin}(h)$ | Thomistic Evaluation $\mathrm{evaluation}(h)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $h_{\mathrm{free}}$ | $L_2 = [r_1, r_2]$ | **10 coins given** ($e_0$) | $\{a_3, a_4\}$ (withdrawal permitted) | $\bigl(e_0,\, \{a_3, a_4\}\bigr)$ | Unvowed good work (*opus sine voto*) |
| $h_{\mathrm{vowed}}$ | $L_3 = [r_1, r_2, r_3]$ | **10 coins given** ($e_0$) | $\{a_4\}$ (perpetual fidelity bound) | $\bigl(e_0,\, \{a_4\}\bigr)$ | Vow-consecrated work (*opus ex voto*) |

Because $\mathrm{endpoint}(h_{\mathrm{free}}) = e_0 = \mathrm{endpoint}(h_{\mathrm{vowed}})$ whereas $\mathrm{committedPermissions}(h_{\mathrm{free}}) = \{a_3, a_4\} \neq \{a_4\} = \mathrm{committedPermissions}(h_{\mathrm{vowed}})$, [@thm-rel-ch05-s01-normative-join-and-history-irreducibility], clauses (1)–(3), proves that no function of the physical transfer $e_0$ alone can recover either the committed permission set or the Thomistic evaluation. Only the concept join $\mathrm{normativeJoin}(h) = (\mathrm{endpoint}(h), \mathrm{committedPermissions}(h))$ captures Aquinas's distinction (*ST* II-II, q. 88, a. 6) between giving another person merely the fruit of a tree and consecrating both the tree and its fruit.
:::

::: {.remark #rem-rel-ch05-s01-berit-votum-pranidhana-historiography title="Textual Provenance and Model Boundaries: Hebrew Covenant (Berīt), Thomistic Vows (Votum), and Bodhisattva Vows (Praṇidhāna)"}
Our formalization of covenantal refinement and vow binding maintains a rigorous distinction between historical religious texts and Lean 4 kernel theorems:

1. **Interiorization in the Hebrew Covenantal Tradition (*Berīt*)**: The trajectory of covenant in the Hebrew Bible moves from the external legal codification at Sinai (Exodus 19–24; Deuteronomy 5–6) through the prophetic critique of ritual formalism divorced from justice (Isaiah 1:11–17; Amos 5:21–24) to the New Covenant promise of Jeremiah 31:31–34 and Ezekiel 36:26–27 ("I will put my law within them, and I will write it on their hearts"). [@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit], clauses (1)–(2), formalizes this prophetic critique: any non-injective external ritual interface is incomplete for future collision-separating obligations, whereas full obligation factorizability requires injective fidelity to the internal state.
2. **Thomas Aquinas on Vow Binding (*Votum*)**: In *Summa Theologiae* II-II, q. 88, a. 1–12, Aquinas analyzes the nature of a vow as a promise to God (*promissio Deo facta*), its binding force grounded in self-determined fidelity (a. 3), and why acting from a vow is more meritorious than performing the same act without a vow (a. 6) because it dedicates the future power of the will alongside the present act. [@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger], clause (2), and [@thm-rel-ch05-s01-normative-join-and-history-irreducibility], clauses (1)–(2), provide the exact set-theoretic and concept-join model for this binding of future permissions.
3. **Mahāyāna Bodhisattva Vows (*Praṇidhāna*) and Kernel Scope**: Mahāyāna universal vows (the Four Encompassing Vows) and specific vows (such as Dharmākara's forty-eight vows in the *Sukhāvatīvyūha* or Samantabhadra's ten royal vows in the *Gaṇḍavyūha*) refine basic precepts by expanding the assumption domain $A \subseteq A'$ to all sentient beings and tightening the guarantee set $G' \subseteq G$. Within the Lean 4 kernel, `strong_contract_refines_weak`, `appended_record_shrinks_consistent_actions`, `finite_action_sequence_preserves_rights`, `commitment_normative_state_join`, `history_sensitive_evaluation_not_outcome_reducible`, `nonfaithful_interface_future_incomplete`, and `current_consent_not_history_only` are axiom-free mathematical theorems; mapping them to biblical *berīt*, scholastic *votum*, and Buddhist *praṇidhāna* constitutes an explicit comparative-theological model (**MODEL**).

:::

Having established how covenants and vows bind agents over time through monotone contract refinement and normative state joins, we turn in Section 5.2 to the complementary epistemological question: how are covenantal teachings transmitted across generations through multi-source testimony chains with bounded epistemic risk?
