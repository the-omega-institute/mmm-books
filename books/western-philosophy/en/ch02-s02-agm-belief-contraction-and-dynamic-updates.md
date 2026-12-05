# 2.2 AGM Belief Contraction, Bounded Evidence Kernels, and Dynamic Public Announcements

In 1985, Carlos Alchourrón, Peter Gärdenfors, and David Makinson published *On the Logic of Theory Change: Partial Meet Contraction and Revision Functions*, establishing the **AGM postulates** for rational belief change. The central insight of the AGM paradigm is that when a rational agent confronts new evidence $\varphi$ that contradicts their prior belief set $K$ ($\neg\varphi \in K$), the agent cannot simply adjoin $\varphi$ to $K$ by set intersection or expansion (which under classical consequence closure would trigger deductive explosion). Instead, revision must proceed through the **Levi Identity**:

$$K * \varphi \;=\; (K \div \neg\varphi) + \varphi,$$

first performing **belief contraction** ($K \div \neg\varphi$: retracting commitment to $\neg\varphi$, which model-theoretically **enlarges the admitted set of possible worlds** $A$ to re-admit worlds where $\varphi$ holds) and only then performing **belief expansion** ($+\,\varphi$: intersecting the contracted horizon with the truth set of $\varphi$).

In our parent chapter's theorem [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision], clauses (6)–(7), we saw that once conflict-reset revision $\mathrm{revision}(P, A)$ is introduced, sequential revisions cease to commute, and state evolution $F$ fails to commute with post-conditioning. To complete the formal architecture of belief dynamics, paraconsistent evidence aggregation, and Dynamic Epistemic Logic (Plaza 1989; Baltag–Moss–Solecki 1998), this section resolves four structural problems:

1. **The trichotomy of epistemic change and the commutativity baseline of descriptive conditioning**: When the external world is held fixed and an agent's epistemic conclusion changes, does the shift reside in the admitted-world horizon (AGM contraction/expansion), the evidence readout kernel, or the inference rule? And why do conflict-free descriptive announcements always commute?
2. **Pullback duality between state evolution and future evidence**: Although forward set evolution $f(A)$ does not commute directly with filtering by a fixed set, how does pulling future evidence $E_{\mathrm{fut}}$ back along the transition map ($f^{-1}(E_{\mathrm{fut}})$) restore an exact identity between pre-conditioning and post-conditioning?
3. **Belnap–Dunn bilateral four-valued evidence kernels and non-explosion**: Before AGM contraction resolves a conflict, sensors or witnesses frequently supply both positive support for $\varphi$ and negative support for $\neg\varphi$. How does the bilateral Boolean lattice $\mathrm{Bool} \times \mathrm{Bool}$ track the transition from consistent positive support to overdetermined conflict $(\mathrm{true}, \mathrm{true})$ while preventing deductive explosion onto unrelated propositions $\psi$?
4. **Original-state public announcement reachability and the persistence of joint blind spots under discussion**: How do truthful public announcements establish common knowledge directly on the original state carrier, and why can no amount of internal multi-agent discussion ever eliminate a blind spot shared by the group's initial joint evidence readout?

## 1. Formal Definitions of Epistemic Trichotomy, Bilateral Evidence Lattices, and Discussion Protocols

We first formulate the three-component epistemic decision operator, the Belnap–Dunn bilateral evidence lattice, original-state announcement reachability, and multi-agent bounded discussion protocols.

::: {.definition #def-wp-ch02-s02-agm-contraction-evidence-lattice-and-pal title="Epistemic Decision Trichotomy, Bilateral Four-Valued Evidence Lattice, Announcement Reachability, and Bounded Discussion"}
Let $X, Y$ be state (possible-world) carrier types and let $B$ be an evidence readout type:

1. **Epistemic conclusion operator and descriptive conditioning**: Given an admissibility predicate $\mathrm{Adm} : X \to \mathrm{Prop}$, an evidence readout $e : X \to B$, an inference map $\mathrm{infer} : I_{\mathrm{ep}} \to \mathrm{Belief}$, and a decision combiner $\mathrm{conclude}$, the agent's epistemic output at world $x \in X$ is $\mathrm{conclude}(\mathrm{Adm}, e, \mathrm{infer}, x)$. For an extensionally fixed proposition $P \subseteq X$, the **descriptive conditioning operator** is $\mathrm{descriptiveCondition}_P(A) := A \cap P$ (whereas model-theoretic AGM contraction widens $A$ prior to conditioning).
2. **Bilateral Boolean evidence lattice (Belnap–Dunn four-valued kernel)**: The type of **bilateral evidence values** is $\mathrm{EvidenceValue} := \mathrm{Bool} \times \mathrm{Bool}$, where $v.1$ records positive support and $v.2$ records negative support (support for the negation). The four canonical values are:
   - $\mathrm{neither} := (\mathrm{false}, \mathrm{false})$ (uninformed suspension), $\mathrm{trueOnly} := (\mathrm{true}, \mathrm{false})$ (pure positive support), $\mathrm{falseOnly} := (\mathrm{false}, \mathrm{true})$ (pure negative support), and $\mathrm{bothSupported} := (\mathrm{true}, \mathrm{true})$ (conflicting overdetermination).
   - **Evidence aggregation** takes coordinatewise disjunction $\mathrm{aggregateEvidence}(u, v) := (u.1 \lor v.1,\, u.2 \lor v.2)$; the **information order** is $\mathrm{InformationLe}(u, v) \iff (u.1 = \mathrm{true} \implies v.1 = \mathrm{true}) \land (u.2 = \mathrm{true} \implies v.2 = \mathrm{true})$; and **evidence consistency** is $\mathrm{EvidenceConsistent}(v) \iff \neg(v.1 = \mathrm{true} \land v.2 = \mathrm{true})$.
3. **Announcement-restricted reachability on the original state carrier**: Given multi-agent accessibility $\mathrm{access} : \mathrm{Agent} \to X \to X \to \mathrm{Prop}$ and an announced predicate $P : X \to \mathrm{Prop}$, a single **original-state announcement step** is defined by:

   $$\mathrm{originalAnnouncementStep}(\mathrm{access}, P)(x, y) :=\; P(x) \land P(y) \land \exists a : \mathrm{Agent},\, \mathrm{access}(a, x, y).$$

4. **Multi-agent joint readout and bounded discussion protocol**: For a family of agents $i \in I$ with initial evidence readouts $q_i : X \to B_i$, their **initial joint readout** is $J(x) := \lambda i.\, q_i(x)$. Given an indexed transcript of discussion messages $m_k : X \to M_k$ ($k \in K$) each factoring through $J$ ($\forall k \in K,\, \mathrm{Refines}(m_k, J)$), the post-discussion augmented readout is $J_{\mathrm{discussed}}(x) := \big(J(x),\, \lambda k.\, m_k(x)\big)$.
:::

## 2. Epistemic Change Trichotomy, Descriptive Announcement Commutation, and Evolution Pullback

Our first theorem establishes the structural attribution law for any shift in epistemic conclusion, the order independence of pure descriptive announcements, and the exact pullback identity linking temporal state evolution with future evidential conditioning.

::: {.theorem #thm-wp-ch02-s02-trichotomy-commutation-and-pullback title="Epistemic Change Trichotomy, Descriptive Announcement Commutation, and the Evolution-Evidence Pullback Identity" lean="D5/S3/ConceptDynamics/Epistemic/EpistemicChangeTrichotomy.changed_conclusion_exposes_epistemic_component D5/S3/ConceptDynamics/Epistemic/DescriptiveAnnouncementCommutation.descriptive_announcement_commutation D5/S3/ConceptDynamics/Revision/EvolutionEvidencePullbackIdentity.evolution_evidence_pullback_identity"}
Within the state-evidence and belief-revision architecture, the following three structural laws hold:

1. **Trichotomy of epistemic conclusion change** (`changed_conclusion_exposes_epistemic_component`): Holding the underlying world fixed ($x_L = x_R$) under a fixed conclusion combiner $\mathrm{conclude}$, if two epistemic evaluations yield distinct conclusions $\mathrm{conclude}(\mathrm{Adm}_L, e_L, \mathrm{infer}_L, x_L) \neq \mathrm{conclude}(\mathrm{Adm}_R, e_R, \mathrm{infer}_R, x_R)$, then at least one of the three epistemic components must differ:
   - The admitted-world domain changed: $\mathrm{Adm}_L \neq \mathrm{Adm}_R$ (e.g., via AGM contraction or expansion);
   - The evidence readout map changed: $e_L \neq e_R$ (e.g., via acquiring a refined observation channel);
   - The inference rule changed: $\mathrm{infer}_L \neq \mathrm{infer}_R$ (e.g., via modifying the inductive or decision map).
2. **Order independence (commutativity) of descriptive announcements** (`descriptive_announcement_commutation`, axiom-free `[]`): For any two extensionally fixed descriptive propositions $P, Q \subseteq X$, their descriptive conditioning operators commute under composition:

   $$\mathrm{descriptiveCondition}_P \circ \mathrm{descriptiveCondition}_Q \;=\; \mathrm{descriptiveCondition}_Q \circ \mathrm{descriptiveCondition}_P.$$

3. **Evolution–evidence pullback identity** (`evolution_evidence_pullback_identity`, axiom-free `[]`): For any deterministic state transition $f : X \to Y$, prior admitted set $A \subseteq X$, and future evidence set $E_{\mathrm{fut}} \subseteq Y$, conditioning the evolved image $f(A)$ on future evidence $E_{\mathrm{fut}}$ is identical to evolving the prior after conditioning on the pulled-back evidence preimage $f^{-1}(E_{\mathrm{fut}}) := \{x \in X \mid f(x) \in E_{\mathrm{fut}}\}$:

   $$f\big(A \cap f^{-1}(E_{\mathrm{fut}})\big) \;=\; f(A) \cap E_{\mathrm{fut}}.$$

:::

::: {.proof}
Clause 1 argues by contraposition: if $\mathrm{Adm}_L = \mathrm{Adm}_R$, $e_L = e_R$, $\mathrm{infer}_L = \mathrm{infer}_R$, and $x_L = x_R$ all held simultaneously, congruence would force the two conclusions to be equal, contradicting the hypothesis of changed conclusion. Clause 2 unfolds both compositions on an arbitrary admitted set $A \subseteq X$ and applies the associativity and commutativity of set intersection: $(A \cap Q) \cap P = A \cap (Q \cap P) = A \cap (P \cap Q) = (A \cap P) \cap Q$. Clause 3 checks set extensionality for any $y \in Y$: $y \in f(A \cap f^{-1}(E_{\mathrm{fut}})) \iff \exists x \in X,\, (x \in A \land f(x) \in E_{\mathrm{fut}} \land f(x) = y) \iff (\exists x \in A,\, f(x) = y) \land y \in E_{\mathrm{fut}} \iff y \in f(A) \cap E_{\mathrm{fut}}$. The full proof is checked by the Lean 4 kernel.
:::

Comparing Theorem [@thm-wp-ch02-s02-trichotomy-commutation-and-pullback], clauses (2)–(3), against our parent chapter's theorem [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision], clauses (6)–(7), explains both sources of non-commutativity in belief dynamics: pure intersection announcements commute (`descriptive_announcement_commutation`) precisely as long as no conflict forces an AGM contraction/reset of the admitted horizon $\mathrm{Adm}$ (clause (1)); likewise, forward evolution commutes with evidential conditioning as soon as future evidence $E_{\mathrm{fut}} \subseteq Y$ is pulled back to its pre-evolution counterpart $f^{-1}(E_{\mathrm{fut}}) \subseteq X$ (`evolution_evidence_pullback_identity`).

## 3. Conflicting Evidence Aggregation, Non-Explosion, and Persistence of Joint Blind Spots

Before an agent executes an AGM contraction to resolve contradictory reports, how can conflicting evidence be recorded without triggering deductive explosion? And when multiple agents exchange public announcements during deliberation, can internal discussion ever overcome a shared observational blind spot? Our next two theorems provide the exact answers.

::: {.theorem #thm-wp-ch02-s02-conflicting-evidence-and-nonexplosion title="Conflicting Evidence Aggregation to Both-Supported and Bilateral Positive-Support Non-Explosion" lean="D5/S3/ConceptDynamics/Evidence/ConflictingEvidenceAggregation.negative_evidence_moves_true_only_to_both D5/S3/ConceptDynamics/Evidence/PositiveSupportNonexplosion.positive_support_nonexplosion"}
On the bilateral Boolean evidence lattice $\mathrm{EvidenceValue} = \mathrm{Bool} \times \mathrm{Bool}$, the following two paraconsistent evidential laws hold:

1. **Monotone transition from pure positive support to conflicting overdetermination** (`negative_evidence_moves_true_only_to_both`, axiom-free `[]`): When initial evidence is in the consistent positive state $\mathrm{trueOnly} = (\mathrm{true}, \mathrm{false})$ and an additional source $s \in \mathrm{EvidenceValue}$ carries negative support ($s.2 = \mathrm{true}$), the aggregated state $v_{\mathrm{agg}} := \mathrm{aggregateEvidence}(\mathrm{trueOnly}, s)$ satisfies:
   - Exact transition to bilateral conflict: $v_{\mathrm{agg}} = \mathrm{bothSupported} = (\mathrm{true}, \mathrm{true})$;
   - Strict expansion in the information order: $\mathrm{InformationLe}(\mathrm{trueOnly}, v_{\mathrm{agg}}) \land \mathrm{InformationLe}(s, v_{\mathrm{agg}}) \land \mathrm{trueOnly} \neq v_{\mathrm{agg}}$;
   - Loss of evidential consistency: $\mathrm{EvidenceConsistent}(\mathrm{trueOnly}) \land \neg \mathrm{EvidenceConsistent}(v_{\mathrm{agg}})$.
2. **Non-explosion of bilateral positive support (failure of ex contradictione quodlibet)** (`positive_support_nonexplosion`, axiom-free `[]`): For any three distinct formula labels $\varphi, \neg\varphi, \psi \in \mathrm{Formula}$ (where negation swaps the positive and negative support flags: $V(\neg\varphi) = \mathrm{swap}(V(\varphi))$), there exists a bilateral evidence valuation $V : \mathrm{Formula} \to \mathrm{EvidenceValue}$ under which both $\varphi$ and $\neg\varphi$ enjoy positive evidential support ($V(\varphi).1 = \mathrm{true}$ and $V(\neg\varphi).1 = \mathrm{true}$) while the unrelated conclusion $\psi$ receives zero support $V(\psi) = (\mathrm{false}, \mathrm{false})$ ($V(\psi).1 = \mathrm{false}$). Thus conflicting positive support does not explode:

   $$\varphi,\, \neg\varphi \;\not\models_+\; \psi.$$

:::

::: {.proof}
In Clause 1, coordinatewise disjunction of $\mathrm{trueOnly} = (\mathrm{true}, \mathrm{false})$ with $s = (s.1, \mathrm{true})$ gives $(\mathrm{true} \lor s.1,\, \mathrm{false} \lor \mathrm{true}) = (\mathrm{true}, \mathrm{true}) = \mathrm{bothSupported}$; the information-order inequalities and the flip of `EvidenceConsistent` follow by evaluating the Boolean components. Clause 2 constructs the piecewise valuation $V$ assigning $V(\varphi) := \mathrm{bothSupported} = (\mathrm{true}, \mathrm{true})$, $V(\neg\varphi) := \mathrm{swap}(\mathrm{bothSupported}) = (\mathrm{true}, \mathrm{true})$, and $V(\chi) := \mathrm{neither} = (\mathrm{false}, \mathrm{false})$ for all other formulas $\chi$ (including $\psi$). Pairwise distinctness of $\varphi, \neg\varphi, \psi$ guarantees $V(\varphi).1 = \mathrm{true}$, $V(\neg\varphi).1 = \mathrm{true}$, and $V(\psi).1 = \mathrm{false}$, refuting universal positive entailment from $\{\varphi, \neg\varphi\}$ to $\psi$. The full proof is checked by the Lean 4 kernel.
:::

Finally, we establish common-knowledge reachability on the original state carrier and the persistence of joint blind spots across arbitrary multi-agent discussions.

::: {.theorem #thm-wp-ch02-s02-announcement-reachability-and-blind-spot title="Original-State Public Announcement Common Knowledge and Persistence of Joint Blind Spots under Discussion" lean="D5/S3/ConceptDynamics/PublicAnnouncement/OriginalStateAnnouncementReachability.true_public_announcement_is_common_knowledge_on_original_states D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot"}
For multi-agent announcement reachability and group discussion protocols, the following two theorems hold:

1. **Common knowledge on the original state carrier after a truthful public announcement** (`true_public_announcement_is_common_knowledge_on_original_states`, axiom-free `[]`): If an announced predicate $P : X \to \mathrm{Prop}$ holds at the actual anchor $x_0 \in X$ ($P(x_0)$), then any state $y \in X$ reachable from $x_0$ along a finite path ($\mathrm{Relation.ReflTransGen}$) of $P$-restricted agent edges $\mathrm{originalAnnouncementStep}(\mathrm{access}, P)$ also satisfies $P(y)$:

   $$P(x_0) \;\land\; \mathrm{Relation.ReflTransGen}\big(\mathrm{originalAnnouncementStep}(\mathrm{access}, P)\big)(x_0, y) \implies P(y).$$

2. **Bounded discussion cannot remove a joint evidential blind spot** (`bounded_discussion_cannot_remove_joint_blind_spot`): Let $T : X \to Y$ be a target concept that fails to factor through the group's initial joint readout $J(x) = \lambda i.\, q_i(x)$ ($\neg \mathrm{Refines}(T, J)$). If every message $m_k : X \to M_k$ ($k \in K$) exchanged during discussion factors through the initial joint readout ($\forall k \in K,\, \mathrm{Refines}(m_k, J)$), then adjoining the entire family of discussion messages still leaves the target undetermined:

   $$\neg \mathrm{Refines}(T, J) \;\land\; \big(\forall k \in K,\, \mathrm{Refines}(m_k, J)\big) \implies \neg \mathrm{Refines}\big(T, J_{\mathrm{discussed}}\big).$$

:::

::: {.proof}
Clause 1 inducts over the reflexive-transitive closure `ReflTransGen`: the zero-step base case $y = x_0$ holds by the hypothesis $P(x_0)$, and the inductive step $\mathrm{originalAnnouncementStep}(\mathrm{access}, P)(z, y)$ directly contains $P(y)$ as its second conjunct. In Clause 2, because each message $m_k$ factors through $J$ ($m_k = h_k \circ J$), the universal property of `conceptJoin` implies that the post-discussion readout $J_{\mathrm{discussed}}(x) = (J(x), \lambda k.\, h_k(J(x)))$ itself factors through $J$ ($\mathrm{Refines}(J_{\mathrm{discussed}}, J)$). If $\mathrm{Refines}(T, J_{\mathrm{discussed}})$ held, transitivity of refinement (`refinement_transitive` from [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts], clause (4)) would yield $\mathrm{Refines}(T, J)$, contradicting $\neg \mathrm{Refines}(T, J)$. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch02-s02-announcement-reachability-and-blind-spot], clause (2), draws a fundamental boundary around public deliberation: public announcements can elevate **distributed knowledge** (distinctions already present in the joint readout $J = (q_1, \dots, q_n)$) into **common knowledge**, as in classic Muddy Children puzzles, *only when* $\mathrm{Refines}(T, J)$ already holds. Whenever a target question cuts across a fiber of the joint readout $J$ itself ($\neg \mathrm{Refines}(T, J)$), no sequence of internal announcements or Socratic dialogues derived from $J$ can ever break the joint blind spot.

The joint blind spot limits what discussion can **add**. When beliefs carry probabilistic weights, two constraints act in the opposite direction: updating cannot move beliefs away from the prior in expectation, and agents who share a prior cannot go on "agreeing to disagree" once their posteriors have become common knowledge.

::: {.theorem #thm-wp-ch02-s02-bayes-plausibility-and-aumann-agreement title="Posterior Averages Recover the Prior, and Commonly Known Posteriors Agree under a Common Prior" lean="D5/S3/ConceptDynamics/ObservationOrder/BayesPlausibility.bayes_plausibility D5/S3/ConceptDynamics/ObservationOrder/CommonPriorPosteriorAgreement.common_knowledge_posteriors_agree"}
Let the set of worlds $W$ and the set of signals $S$ be finite types. The following two statements hold:

1. **Bayes plausibility** (`bayes_plausibility`): Let $\pi$ be a prior distribution on $W$, and let $\kappa$ send each world $w$ to a signal distribution $\kappa(w)$ on $S$. Define the joint mass $J(s, w) := \pi(w)\, \kappa(w)(s)$, the signal weight $m(s) := \sum_{w \in W} J(s, w)$, and the posterior $\mathrm{post}(s, w) := J(s, w) / m(s)$ (by the convention of real division, this is $0$ when $m(s) = 0$). Then for every $w \in W$:

   $$\sum_{s \in S} m(s)\, \mathrm{post}(s, w) = \pi(w).$$

2. **Aumann's agreement theorem** (`common_knowledge_posteriors_agree`): Let the common prior $p : W \to \mathbb{R}$ be strictly positive everywhere with $\sum_{w \in W} p(w) = 1$, let $E \subseteq W$ be an event, let $C \subseteq W$ be a nonempty common-knowledge cell, and let $\mathcal{P}_1, \mathcal{P}_2$ be two finite partitions of $C$ (the information cells of two agents). For a cell $c$ write $\mathrm{post}(E \mid c) := p(E \cap c) / p(c)$. If there are reals $q_1, q_2$ such that $\mathrm{post}(E \mid c) = q_1$ on every cell of $\mathcal{P}_1$ and $\mathrm{post}(E \mid c) = q_2$ on every cell of $\mathcal{P}_2$, then $q_1 = q_2$.
:::

::: {.proof}
For Clause 1, fix $w$ and check each signal: if $m(s) > 0$, then $m(s)\, \mathrm{post}(s, w) = J(s, w)$; if $m(s) = 0$, then $J(s, w) = 0$ as one term of a vanishing sum of nonnegative terms. Hence the left side equals $\sum_{s} \pi(w)\, \kappa(w)(s) = \pi(w)$. For Clause 2, every cell of $\mathcal{P}_1$ satisfies $p(E \cap c) = q_1\, p(c)$; summing over the cells gives $p(E \cap C) = q_1\, p(C)$, and likewise $p(E \cap C) = q_2\, p(C)$. Since $C$ is nonempty and the prior is strictly positive, $p(C) > 0$, so $q_1 = q_2$. The full proof is checked by the Lean kernel.
:::

Clause 2 is a finite version of Robert Aumann's (1976) result that rational agents cannot "agree to disagree." It supplies a checklist of premises for the contemporary debate on peer disagreement: if a disagreement between two rational agents persists, then either their prior is not common, or their posteriors have not become common knowledge, or at least one of them has not updated by conditioning. Clause 1 says that, before any experiment is run, the agent's expectation of the posterior equals the prior: an agent can expect to learn something, but cannot expect to change its mind in a predetermined direction. Together with the joint blind-spot theorem, it bounds from both sides what communication can change.

## 4. Worked Example: Belnap Four-Valued Non-Explosion and a Four-State Joint Blind Spot

We verify our theorems with two concrete hand calculations on finite carriers.

::: {.example #ex-wp-ch02-s02-belnap-four-value-contraction-and-blind-spot title="Bilateral Four-Valued Conflict Non-Explosion, Evolution Pullback, and a Two-Agent Joint Blind Spot"}
**Calculation 1: Bilateral four-valued evidence aggregation and non-explosion on three propositions (verifying [@thm-wp-ch02-s02-conflicting-evidence-and-nonexplosion]).**
Consider three distinct propositions: $\varphi$ ("Witness A reports the suspect was at the scene"), $\neg\varphi$ ("Witness B reports the suspect was not at the scene"), and an unrelated proposition $\psi$ ("There will be a solar eclipse tomorrow").

1. **Stage 0 (Single consistent source)**: Given Witness A's testimony alone, the initial valuation $V_0$ assigns $V_0(\varphi) = \mathrm{trueOnly} = (\mathrm{T}, \mathrm{F})$, $V_0(\neg\varphi) = \mathrm{swap}(\mathrm{T}, \mathrm{F}) = (\mathrm{F}, \mathrm{T})$, and $V_0(\psi) = \mathrm{neither} = (\mathrm{F}, \mathrm{F})$. Here $\mathrm{EvidenceConsistent}(V_0(\varphi)) = \mathrm{True}$.
2. **Stage 1 (Aggregating conflicting negative testimony $s = (\mathrm{F}, \mathrm{T})$ for $\varphi$)**: Joining Witness B's testimony coordinatewise yields $V_1$:

| Formula Label | Initial Evidence $V_0$ | New Source $s$ on $\varphi$ | Aggregated $V_1 = V_0 \sqcup s$ | Positive Flag $V_1(\cdot).1$ | Consistency $\mathrm{EvidenceConsistent}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\varphi$ | $(\mathrm{T}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{T})$ | $(\mathrm{T} \lor \mathrm{F},\, \mathrm{F} \lor \mathrm{T}) = (\mathrm{T}, \mathrm{T})$ | **$\mathrm{T}$** | **$\mathrm{False}$** (flags conflict) |
| $\neg\varphi$ | $(\mathrm{F}, \mathrm{T})$ | $\mathrm{swap}(s) = (\mathrm{T}, \mathrm{F})$ | $\mathrm{swap}(\mathrm{T}, \mathrm{T}) = (\mathrm{T}, \mathrm{T})$ | **$\mathrm{T}$** | **$\mathrm{False}$** (flags conflict) |
| $\psi$ (Unrelated) | $(\mathrm{F}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{F})$ | **$\mathrm{F}$** (no explosion) | **$\mathrm{True}$** |

Before AGM contraction decides which witness to retract, the Belnap–Dunn kernel quarantines the conflict at $\{\varphi, \neg\varphi\}$ with $(\mathrm{T}, \mathrm{T})$, while the positive support flag for $\psi$ remains strictly $\mathrm{F}$.

**Calculation 2: Evolution pullback and persistence of a joint blind spot on $X = \{0, 1\}^2$ (verifying `evolution_evidence_pullback_identity` and `bounded_discussion_cannot_remove_joint_blind_spot`).**
Let the state space be the four bit-pairs $X = \{(0,0), (0,1), (1,0), (1,1)\}$:

1. **Evolution–evidence pullback check**: Define the deterministic transition $f : X \to X$ by flipping the first bit and zeroing the second: $f(x_1, x_2) := (1 - x_1,\, 0)$. Take prior admitted set $A = \{(0,0), (0,1), (1,0)\}$ and future evidence $E_{\mathrm{fut}} = \{(1,0)\}$:
   - **Evolve then filter**: $f(A) = \{f(0,0), f(0,1), f(1,0)\} = \{(1,0), (0,0)\}$, and $f(A) \cap E_{\mathrm{fut}} = \{(1,0)\}$;
   - **Pullback filter then evolve**: The preimage is $f^{-1}(E_{\mathrm{fut}}) = \{(x_1, x_2) \mid (1 - x_1, 0) = (1,0)\} = \{(0,0), (0,1)\}$, so $A \cap f^{-1}(E_{\mathrm{fut}}) = \{(0,0), (0,1)\}$, whose image under $f$ is $f(\{(0,0), (0,1)\}) = \{(1,0)\}$, matching identically.
2. **Persistence of a joint blind spot under discussion**: Suppose Agent 1 and Agent 2 both observe only the first bit: $q_1(x_1, x_2) = x_1$ and $q_2(x_1, x_2) = x_1$. Their initial joint readout $J(x_1, x_2) = (x_1, x_1)$ merges $(0,0)$ and $(0,1)$ into the same joint fiber $J^{-1}(0,0) = \{(0,0), (0,1)\}$.
   - Let the target question be the hidden second bit $T(x_1, x_2) := x_2$. Since $T(0,0) = 0 \neq 1 = T(0,1)$ while $J(0,0) = (0,0) = J(0,1)$, $\neg \mathrm{Refines}(T, J)$ holds.
   - In any discussion protocol where every message $m_k = h_k \circ J$ is computed from the agents' available observations, $m_k(0,0) = h_k(J(0,0)) = h_k(J(0,1)) = m_k(0,1)$ for all $k \in K$. Hence $J_{\mathrm{discussed}}(0,0) = J_{\mathrm{discussed}}(0,1)$, and $T$ remains unrecoverable.

**Calculation 3: Commutativity of descriptive announcements and original-state announcement reachability on $X = \{0, 1\}^2$ (verifying `descriptive_announcement_commutation` and `true_public_announcement_is_common_knowledge_on_original_states`).**
On $X = \{(0,0), (0,1), (1,0), (1,1)\}$ with initial admitted domain $A = X$, consider two descriptive factual announcements $P = \{(0,0), (0,1), (1,0)\}$ ("at most one bit is $1$") and $Q = \{(0,0), (1,0), (1,1)\}$ ("if the first bit is $0$, the second bit is $0$"):

1. **Order-independent commutation**: Announcing $P$ then $Q$ yields $(A \cap P) \cap Q = \{(0,0), (0,1), (1,0)\} \cap \{(0,0), (1,0), (1,1)\} = \{(0,0), (1,0)\}$; announcing $Q$ then $P$ yields $(A \cap Q) \cap P = \{(0,0), (1,0)\}$, which are identical.
2. **Original-state common-knowledge reachability**: After announcing $P \cap Q = \{(0,0), (1,0)\}$, every edge permitted by `originalAnnouncementStep` from the anchor $x_0 = (0,0)$ must have both endpoints inside $\{(0,0), (1,0)\}$, severing all pre-announcement links to $(0,1)$ and $(1,1)$ and ensuring that every finitely reachable state satisfies $P \cap Q$.
:::

## 5. Historical and Epistemological Literature Coordinates

::: {.remark #rem-wp-ch02-s02-agm-levi-harper-belnap-and-bms-del title="AGM Contraction, Belnap's Four-Valued Epistemology, and BMS Action Models"}
The nine theorems in this section integrate three major traditions in formal epistemology:

1. **The AGM Paradigm (1985) and the Levi and Harper Identities**: In AGM theory, the Levi Identity $K * \varphi = (K \div \neg\varphi) + \varphi$ reduces revision to contraction followed by expansion, while the Harper Identity $K \div \varphi = K \cap (K * \neg\varphi)$ recovers contraction from revision. Theorems `changed_conclusion_exposes_epistemic_component` and `descriptive_announcement_commutation` expose the underlying state-space geometry: pure expansion ($\mathrm{descriptiveCondition}_P$) is a commutative intersection within a fixed admitted domain $\mathrm{Adm}$, whereas conflicting evidence forces a prior alteration of $\mathrm{Adm}$ (model-theoretic contraction) before conditioning can proceed.
2. **Nuel Belnap's *How a Computer Should Think* (1977) and paraconsistent evidential staging**: Because classical AGM belief sets are closed under classical consequence $\mathrm{Cn}$, an unresolved contradiction immediately explodes. Belnap's four-valued lattice ($\mathbf{FDE}$ / Belnap–Dunn semantics), formalized in `negative_evidence_moves_true_only_to_both` and `positive_support_nonexplosion`, supplies the exact **pre-contraction evidential buffer**: conflicting testimony moves a proposition monotonically to $\mathrm{bothSupported} = (\mathrm{T}, \mathrm{T})$ and trips the consistency alarm $\neg \mathrm{EvidenceConsistent}$ without infecting unrelated beliefs $\psi$, giving the agent a safe staging ground in which to invoke AGM contraction.
3. **Plaza (1989), Baltag–Moss–Solecki (1998), and the informational ceiling of deliberation**: From Jan Plaza's Public Announcement Logic (`true_public_announcement_is_common_knowledge_on_original_states`) to the Action Model Logic of Alexandru Baltag, Lawrence Moss, and Slawomir Solecki, Dynamic Epistemic Logic shows how truthful communication converts **distributed knowledge** (information already encoded in the joint readout $J$) into **common knowledge**. Theorem `bounded_discussion_cannot_remove_joint_blind_spot` establishes the complementary ceiling: **communication and internal deliberation can never create discriminations finer than the initial joint evidence kernel $\ker(J)$**. Overcoming a joint blind spot requires leaving pure deliberation and designing a new external experiment, setting the stage for Volume II. At the probabilistic level, `common_knowledge_posteriors_agree` supplies the other half of Aumann's conclusion: once common knowledge extends to the posteriors themselves, agents with a common prior cannot keep different posteriors; and `bayes_plausibility` shows that under conditioning no party can design in advance an experiment that pushes beliefs in a predetermined direction in expectation, because the expected posterior always equals the prior.
:::
