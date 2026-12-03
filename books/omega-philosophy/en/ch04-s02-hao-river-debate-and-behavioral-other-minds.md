# 4.2 The Hao River Debate, Public Behavioral Trajectory Criteria, and Other-Minds Identifiability

In [Section 4.1](ch04-s01-nagel-first-person-perspectives-and-qualia-residuals.md), we examined phenomenal supervenience residuals, topological separation deficits, and the invariance of missing distinctions under linguistic postprocessing from the inside of a first-person perspective ([@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]). We now turn to the dual problem in epistemology and comparative philosophy—**the Problem of Other Minds**: **When we encounter another organism, another interlocutor, or the minnows swimming beneath the dam of the Hao River in Chapter 17 of the *Zhuangzi* (*Autumn Floods*, *Qiu Shui*), under what exact conditions can an internal cognitive or qualitative target be identified from publicly observable behavioral trajectories and interactive probes? Why can purely verbal echoes derived from a single static observation source never break through an other-minds blind spot?**

Chapter 17 of the *Zhuangzi* records the most celebrated debate on other minds in Chinese philosophical history—**the Hao River Debate (*Haoliang zhi bian*)**:

- **Zhuangzi's Inference (from swimming trajectories to the joy of fishes)**: "The minnows dart out and swim about so leisurely—that is the joy of fishes."
- **Huizi's Challenge (epistemic isolation across distinct subjects)**: "You are not a fish; how do you know the joy of fishes?"
- **Zhuangzi's Counter-Challenge (turning skepticism back upon Huizi)**: "You are not I; how do you know that I do not know the joy of fishes?"
- **Huizi's Escalation (universal other-minds skepticism)**: "I am not you, so I certainly do not know you; yet you are certainly not a fish, and thus that you do not know the joy of fishes is complete!"
- **Zhuangzi's Return to the Root (situational joint realizability above the Hao River)**: "Let us return to the root of your question. When you said 'How do you know the joy of fishes?', you already knew that I knew it and asked me how. I know it right here above the Hao River."

In twentieth-century analytic philosophy, Ludwig Wittgenstein arrived at a strikingly parallel verdict in his *Philosophical Investigations* (1953) regarding private language and public criteria for other minds: on the one hand, if an inner qualitative token were completely severed from all outward transitions like an isolated "beetle in a box" (§293), it would cancel out of the public language game for lack of distinguishable behavioral traces; on the other hand, "An 'inner process' stands in need of outward criteria" (§580).

In this section, we deploy the **Experimental Quotient Characterization Theorem**, the **Intervention Target Factorization Theorem**, **Observation Budget Monotonicity for Target Defects**, the **Common-Source Echo Limit Theorem**, and the **Mutual Recognition as Joint Realizability Theorem** from formal concept dynamics to establish rigorous mathematical criteria for the Hao River debate and Wittgensteinian outward criteria.

---

## 4.2.1 Experimental Trace Quotients, Observation Budget Target Defects, and Common-Source Echoes

To determine when an other-minds target is identifiable from public behavior and interactive probing, we first formalize experimental observation traces under finite intervention sequences, the experimental behavior quotient, the indexed target defect relative to an observation budget, and intersubjective mutual recognition.

Let $X$ be the complete internal state space of an observed subject (such as the swimming minnows or a human interlocutor), let $q_{\mathrm{pub}} : X \to O$ be the initial static public readout, and let $\Sigma$ be an alphabet of **interactive probes or environmental interventions** (where each probe $\sigma \in \Sigma$ induces a state transition $F_\sigma : X \to X$). When an observer applies a finite sequence of interventions $w = (\sigma_1, \sigma_2, \dots, \sigma_k) \in \operatorname{List}(\Sigma)$, the system starting from state $x \in X$ emits an **observable behavioral trace** $\operatorname{trace}(x, w)$ recording the initial public readout together with the public readouts after each successive step of $w$.

Whenever two internal states $x, y \in X$ produce identical public observation traces across **every** finite intervention sequence $w \in \operatorname{List}(\Sigma)$, we say that $x$ and $y$ belong to the same **experimental behavioral equivalence class**; taking the quotient of $X$ by this equivalence relation yields the **experimental quotient** $X / {\sim_{\mathrm{exp}}}$. The inner cognitive or qualitative feature that the observer seeks to infer is represented by a target map $T : X \to V$ (such as the distress vs. joy of the fishes, or the interlocutor's state of knowing).

::: {.definition #def-oph-ch04-s02-experimental-quotient-and-target-defect title="Experimental Trace Quotients, Observation Budget Target Defects, Common-Source Transcripts, and Mutual Recognition"}

Let $X, O, V, S$ be types, and let $T : X \to V$ be an other-minds target map.

1. **Finite-Intervention Traces and the Experimental Behavioral Quotient (Experimental Trace & Experimental Quotient)**:

   - Given a public readout $q_{\mathrm{pub}} : X \to O$ and a family of intervention transitions $\{F_\sigma : X \to X\}_{\sigma \in \Sigma}$, each finite intervention sequence $w \in \operatorname{List}(\Sigma)$ induces a trace readout $\operatorname{trace}_w : X \to \operatorname{Trace}(O)$ recording the initial observation and the public outputs along $w$.
   - The **experimental trace equivalence kernel** on $X$ is defined by $x \sim_{\mathrm{exp}} y :\iff \forall w \in \operatorname{List}(\Sigma),\; \operatorname{trace}_w(x) = \operatorname{trace}_w(y)$; its quotient space $\mathcal{Q}_{\mathrm{exp}} := \operatorname{Quotient}(\sim_{\mathrm{exp}})$ is the **experimental behavioral quotient**.

2. **Indexed Observation Budgets and Target Identification Defects (Observation Budget & `TargetDefect`)**:

   - Let $\{q_i : X \to B_i\}_{i \in I}$ be an indexed family of available public observation or intervention channels. For any finite observation budget subset $J \subseteq I$, the **joint budget readout** is $q_J(x) := (q_j(x))_{j \in J}$.
   - The **target defect** of budget $J$ relative to the target $T : X \to V$ is the set of state pairs separated by $T$ that are merged by the joint budget readout $q_J$:
     $$\operatorname{TargetDefect}(J, T) := \big\{(x, y) \in X \times X \;\big|\; q_J(x) = q_J(y) \;\land\; T(x) \ne T(y)\big\}.$$

3. **Common-Source Message Families and Joint Dialogue Transcripts (Common-Source Echo & Joint Transcript)**:

   - Given a fixed static source readout $s : X \to S$ and a family of dialogue messages $\{m_k : X \to M_k\}_{k \in K}$ emitted across debate rounds, their **joint dialogue transcript** is $\operatorname{jointReadout}(m) : X \to \prod_{k \in K} M_k$. If $\operatorname{Refines}(m_k, s)$ holds for every $k \in K$, the dialogue is a **common-source echo**.

4. **Mutual Recognition on an Admissible Domain (`MutuallyRecognized`)**:

   - On an admissible subset of worlds $\operatorname{Adm} \subseteq W$ equipped with two observers' readout concepts $C_1 : W \to B_1$ and $C_2 : W \to B_2$, a pair of readings $(b_1, b_2) \in B_1 \times B_2$ is **mutually recognized**, written $\operatorname{MutuallyRecognized}(\operatorname{Adm}, C_1, C_2, (b_1, b_2))$, if both readings are jointly realized by a shared admissible world witness.

:::

---

## 4.2.2 Universal Experimental Quotient Factorization and Dynamic Separation Under Static Equality

Using [@def-oph-ch04-s02-experimental-quotient-and-target-defect], we first establish the primary identifiability theorems for other minds: **When can an internal target $T$ be uniquely recovered from public behavioral trajectories, and why does static public equality never imply dynamic unidentifiability?**

::: {.theorem #thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation title="Experimental Quotient Characterization, Intervention-Law Target Factorization, and Dynamic Separation Under Static Public Equality" lean="D5/S3/ConceptDynamics/InterventionLaws/ExperimentalQuotientCharacterization.experimental_quotient_characterization D5/S3/ConceptDynamics/RefinementFactorization/InterventionTargetFactorization.intervention_target_factorization D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.static_public_equality_with_dynamic_separation D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_activity_with_phenomenal_agreement"}

In the experimental quotient, intervention factorization, and public causal activity modules of formal concept dynamics, the following three foundational theorems hold:

1. **Universal Trace Factorization and Other-Minds Identifiability via the Experimental Quotient** ([`experimental_quotient_characterization`](lean:D5/S3/ConceptDynamics/InterventionLaws/ExperimentalQuotientCharacterization.experimental_quotient_characterization)):

   - (i) **Universal trace factorization**: Every observation trace $\operatorname{trace}_w$ for a finite intervention sequence $w \in \operatorname{List}(\Sigma)$, including the initial unprobed observation, factors uniquely through the experimental quotient projection $\pi_{\mathrm{exp}} : X \to \mathcal{Q}_{\mathrm{exp}}$;
   - (ii) **Exact identifiability criterion**: An other-minds target $T : X \to V$ factors uniquely through the experimental quotient $\mathcal{Q}_{\mathrm{exp}}$ if and only if $T$ is constant on every experimental equivalence class ($\forall x, y \in X,\; x \sim_{\mathrm{exp}} y \to T(x) = T(y)$);
   - (iii) **Unidentifiability under intra-class variation**: Whenever a target $T$ takes distinct values $T(x) \ne T(y)$ on two states $x \sim_{\mathrm{exp}} y$ within the same experimental equivalence class, $T$ admits no factorization through $\mathcal{Q}_{\mathrm{exp}}$.

2. **Model-Class Intervention-Law Target Factorization** ([`intervention_target_factorization`](lean:D5/S3/ConceptDynamics/RefinementFactorization/InterventionTargetFactorization.intervention_target_factorization)): On a space of candidate models, a target feature $T$ admits a unique factor on the realized image of the joint intervention-law profile if and only if every pair of models agreeing across all intervention laws also agrees on the target $T$.
3. **Static Public Equality with Dynamic Separation vs. Public Activity with Phenomenal Agreement** ([`static_public_equality_with_dynamic_separation`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.static_public_equality_with_dynamic_separation) and [`public_activity_with_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_activity_with_phenomenal_agreement)):

   - **Dynamic breaking of a static blind spot** (`static_public_equality_with_dynamic_separation`): On the binary Boolean product space $\operatorname{Bool} \times \operatorname{Bool}$ equipped with the first-bit public readout $q_{\mathrm{pub}}(b_1, b_2) = b_1$, the states $(\mathtt{false}, \mathtt{false})$ and $(\mathtt{false}, \mathtt{true})$ are identical under static public observation; yet an allowed intervention $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$ that copies the second bit into the first separates their post-intervention public outputs ($\mathtt{false} \ne \mathtt{true}$), ruling out public dynamic equivalence!
   - **Public behavioral divergence with coarse phenomenal agreement** (`public_activity_with_phenomenal_agreement`): On $\operatorname{Bool}$ equipped with the identity public readout, identity intervention, and constant phenomenal readout, an allowed action distinguishes the public outputs of $\mathtt{false}$ and $\mathtt{true}$ while the coarse phenomenal readout assigns both states the same value.

:::

::: {.proof}

Clause (1) is proved in `ExperimentalQuotientCharacterization.lean` via the universal property of quotients (`Quotient.lift`): because $x \sim_{\mathrm{exp}} y$ is defined by $\forall w,\; \operatorname{trace}_w(x) = \operatorname{trace}_w(y)$, every trace map $\operatorname{trace}_w$ is constant on $\sim_{\mathrm{exp}}$-classes and descends uniquely to $\mathcal{Q}_{\mathrm{exp}}$ (i); similarly, a target $T : X \to V$ factors uniquely through the surjective quotient map $\pi_{\mathrm{exp}} : X \to \mathcal{Q}_{\mathrm{exp}}$ if and only if $\ker(\pi_{\mathrm{exp}}) \subseteq \ker(T)$, which is classwise constancy of $T$ (ii); if $x \sim_{\mathrm{exp}} y$ yet $T(x) \ne T(y)$, any factor $\bar{T}$ with $T = \bar{T} \circ \pi_{\mathrm{exp}}$ would force $T(x) = \bar{T}(\pi_{\mathrm{exp}}(x)) = \bar{T}(\pi_{\mathrm{exp}}(y)) = T(y)$, a contradiction (iii).

Clause (2) is proved in `InterventionTargetFactorization.lean` by applying range factorization to the joint intervention-law profile: a unique factor exists on the realized range if and only if agreement on all intervention laws implies agreement on the target.

Clause (3) is proved in `PublicCausalActivityCriterion.lean` by explicit evaluation on Boolean pairs: for $x = (\mathtt{false}, \mathtt{false})$ and $y = (\mathtt{false}, \mathtt{true})$, $\operatorname{Prod.fst}(x) = \mathtt{false} = \operatorname{Prod.fst}(y)$, whereas after $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$ their first bits become $\operatorname{Prod.fst}(\iota_{\mathrm{copy}}(x)) = \mathtt{false} \ne \mathtt{true} = \operatorname{Prod.fst}(\iota_{\mathrm{copy}}(y))$, shattering dynamic equivalence; the dual statement on $\operatorname{Bool}$ follows immediately from the identity public readout and constant phenomenal readout. The full proof is checked by the Lean kernel.

:::

---

## 4.2.3 Observation Budget Monotonicity, Common-Source Echo Limits, and Mutual Recognition

When Huizi challenges Zhuangzi with "You are not a fish; how do you know the joy of fishes?" and the two engage in verbal disputation above the Hao River, why can **repeated verbal messages that merely echo a single static observation source** never resolve an other-minds blind spot? And what is the exact formal structure of Zhuangzi's final appeal to **expanding the observation budget and recognizing their shared presence above the Hao River**?

::: {.theorem #thm-oph-ch04-s02-budget-monotonicity-and-echo-limit title="Effective Kernel Order Duality, Observation Budget Target-Defect Monotonicity, Common-Source Echo Limit, and Mutual Recognition Joint Witness" lean="D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel D5/S3/ConceptDynamics/RefinementFactorization/IndexedTargetDefectMonotonicity.larger_observation_budget_shrinks_target_defect D5/S3/ConceptDynamics/Discussion/CommonSourceEchoLimit.common_source_repetition_cannot_resolve_blind_target D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.mutually_recognized_iff_joint_witness"}

In the concept kernel order duality, indexed target defect, common-source discussion limit, and mutual recognition modules of formal concept dynamics, the following four foundational theorems hold:

1. **Effective Readout Refinement and Reverse Kernel Order Duality** ([`effective_refines_iff_reverse_kernel`](lean:D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel)): For any effective concept readouts $C$ and $D$ on the same state space, $C.\operatorname{readout}$ factors through $D.\operatorname{readout}$ ($\operatorname{Refines}\;C\;D$) if and only if their equivalence kernels satisfy the reverse inclusion:

   $$\operatorname{Refines}\;C\;D \iff \operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout}).$$

2. **Larger Observation and Intervention Budget Monotonically Shrinks Target Defect** ([`larger_observation_budget_shrinks_target_defect`](lean:D5/S3/ConceptDynamics/RefinementFactorization/IndexedTargetDefectMonotonicity.larger_observation_budget_shrinks_target_defect)): For any finite observation or intervention index sets $J \subseteq K$, every state pair that the joint $K$-readout merges despite a difference in the target $T$ is also merged by the joint $J$-readout; that is, **expanding the observation budget monotonically shrinks the target defect**:

   $$J \subseteq K \implies \operatorname{TargetDefect}(K, T) \subseteq \operatorname{TargetDefect}(J, T).$$

3. **Common-Source Repetition Cannot Resolve a Blind Target** ([`common_source_repetition_cannot_resolve_blind_target`](lean:D5/S3/ConceptDynamics/Discussion/CommonSourceEchoLimit.common_source_repetition_cannot_resolve_blind_target)): Suppose a source readout $s : X \to S$ cannot recover the canonical target readout $\operatorname{canonicalTargetReadout}(T)$ ($\neg \operatorname{Refines}(\operatorname{canonicalTargetReadout}(T), s)$), and let $\{m_k : X \to M_k\}_{k \in K}$ be a family of dialogue messages. Then:

   - (i) **Echoes preserve target blindness**: If every message $m_k$ factors through the source $s$ ($\forall k,\; \operatorname{Refines}(m_k, s)$), then the combined dialogue transcript $\operatorname{jointReadout}(m)$ also fails to recover the target $T$:
     $$\big(\forall k,\; \operatorname{Refines}(m_k, s)\big) \implies \neg \operatorname{Refines}\big(\operatorname{canonicalTargetReadout}(T),\; \operatorname{jointReadout}(m)\big);$$
   - (ii) **Successful target recovery forces breaking outside the source**: Conversely, if the combined transcript $\operatorname{jointReadout}(m)$ recovers the target $T$, then at least one message $m_{k_0}$ must fall outside the factorization through $s$ ($\exists k_0,\; \neg \operatorname{Refines}(m_{k_0}, s)$).

4. **Mutual Recognition Is Equivalent to Joint World Realizability** ([`mutually_recognized_iff_joint_witness`](lean:D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.mutually_recognized_iff_joint_witness)): On an admissible world domain $\operatorname{Adm} \subseteq W$, two specified observer readings $(b_1, b_2)$ under $C_1 : W \to B_1$ and $C_2 : W \to B_2$ are mutually recognized if and only if the same admissible world $w \in \operatorname{Adm}$ realizes both readings simultaneously:

   $$\operatorname{MutuallyRecognized}\big(\operatorname{Adm}, C_1, C_2, (b_1, b_2)\big) \iff \exists w \in \operatorname{Adm},\quad C_1(w) = b_1 \;\land\; C_2(w) = b_2.$$

:::

::: {.proof}

Clause (1) is proved in `ConceptKernelOrderDuality.lean`: for effective readouts, factorization of $C$ through $D$ is equivalent to the implication $D(x) = D(y) \implies C(x) = C(y)$, which is $\ker(D) \le \ker(C)$.

Clause (2) is proved in `IndexedTargetDefectMonotonicity.lean`: when $J \subseteq K$, restricting a $K$-tuple to $J$ shows that $q_K(x) = q_K(y) \implies q_J(x) = q_J(y)$. Hence any pair $(x, y) \in \operatorname{TargetDefect}(K, T)$ satisfying $q_K(x) = q_K(y)$ and $T(x) \ne T(y)$ also satisfies $q_J(x) = q_J(y)$ and $T(x) \ne T(y)$, placing it in $\operatorname{TargetDefect}(J, T)$.

Clause (3) is proved in `CommonSourceEchoLimit.lean` via the universal property of product joins: if $\operatorname{Refines}(m_k, s)$ holds for every $k \in K$, then $\operatorname{Refines}(\operatorname{jointReadout}(m), s)$ holds as well. If $\operatorname{canonicalTargetReadout}(T)$ factored through $\operatorname{jointReadout}(m)$, transitivity of refinement would yield $\operatorname{Refines}(\operatorname{canonicalTargetReadout}(T), s)$, contradicting `targetBlind` and proving (i); contraposition gives (ii).

Clause (4) is proved in `MutualRecognitionIsJointRealizability.lean` by unfolding mutual recognition as the nonemptiness of the intersection of the two admissible fibers $C_1^{-1}(b_1) \cap \operatorname{Adm}$ and $C_2^{-1}(b_2) \cap \operatorname{Adm}$, which holds if and only if there exists $w \in \operatorname{Adm}$ with $C_1(w) = b_1$ and $C_2(w) = b_2$. The full proof is checked by the Lean kernel.

:::

On the two-bit Hao River model the limit of a common-source echo can be watched round by round.

::: {.viz src="qualia-fibers" preset="echo" height="500"}
The two-bit fish: the two columns are the static positions $q_1 = b_1$, cyan is startled ($b_2 = \mathtt{0}$) and magenta at ease ($b_2 = \mathtt{1}$). Each utterance is a function of $b_1$ and of the earlier utterances only, so after six rounds the records of $(\mathtt{0},\mathtt{0})$ and $(\mathtt{0},\mathtt{1})$, and of $(\mathtt{1},\mathtt{0})$ and $(\mathtt{1},\mathtt{1})$, still read alike symbol for symbol: the target defect keeps its 4 ordered pairs.
:::

---

## 4.2.4 Worked Hand Audit of the Two-Bit Hao River Model: Echo Limits vs. Interactive Budget Expansion

We now perform an explicit finite hand calculation on the two-bit state space $X = \operatorname{Bool} \times \operatorname{Bool}$ modeling the Hao River minnow observation, contrasting the static source blind spot and common-source verbal echoes with interactive budget expansion under a copying probe.

::: {.example #ex-oph-ch04-s02-haoliang-intervention-quotient-and-budget-audit title="Two-Bit Hao River Audit: Target-Defect Lock Under Common-Source Echoes vs. Defect Collapse Under Interactive Probing"}

Let the state space of the minnows in the Hao River be $X = \operatorname{Bool} \times \operatorname{Bool} = \{(\mathtt{0},\mathtt{0}),\; (\mathtt{0},\mathtt{1}),\; (\mathtt{1},\mathtt{0}),\; (\mathtt{1},\mathtt{1})\}$ (writing $\mathtt{0} := \mathtt{false}$ and $\mathtt{1} := \mathtt{true}$), where:

- The first bit $b_1 \in \{\mathtt{0}, \mathtt{1}\}$ records **instantaneous static surface position** ($q_1(b_1, b_2) = b_1$);
- The second bit $b_2 \in \{\mathtt{0}\text{ (startled constraint)},\; \mathtt{1}\text{ (leisurely darting joy)}\}$ records the **internal qualitative disposition / target** ($T(b_1, b_2) = b_2$).

1. **Stage I: Static Position Budget $J = \{q_1\}$ and Common-Source Verbal Echoes ([@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit], clauses (2) and (3))**: Under the initial static observation budget $J = \{q_1\}$, we have $q_1(\mathtt{0},\mathtt{0}) = \mathtt{0} = q_1(\mathtt{0},\mathtt{1})$ and $q_1(\mathtt{1},\mathtt{0}) = \mathtt{1} = q_1(\mathtt{1},\mathtt{1})$, whereas $T$ differs within both pairs. Thus the initial target defect contains $4$ ordered pairs $\operatorname{TargetDefect}(J, T) = \{((\mathtt{0},\mathtt{0}), (\mathtt{0},\mathtt{1})), ((\mathtt{0},\mathtt{1}), (\mathtt{0},\mathtt{0})), ((\mathtt{1},\mathtt{0}), (\mathtt{1},\mathtt{1})), ((\mathtt{1},\mathtt{1}), (\mathtt{1},\mathtt{0}))\} \ne \varnothing$. If every verbal argument $m_k(b_1, b_2) = h_k(q_1(b_1, b_2))$ exchanged in abstract disputation factors through the static source $q_1$ ($\forall k,\; \operatorname{Refines}(m_k, q_1)$), then by `common_source_repetition_cannot_resolve_blind_target`, the joint transcript $\operatorname{jointReadout}(m)$ after arbitrarily many rounds still factors through $q_1$ and leaves the $4$-pair target defect completely unresolved!
2. **Stage II: Adjoining the Interactive Trajectory Probe $q_2 = q_1 \circ \iota_{\mathrm{copy}}$ to Expand the Budget to $K = \{q_1, q_2\}$ ([@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation], clauses (1) and (3), and [@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit], clause (2))**: Under a natural current-shift or interactive probe $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$, the minnow's internal disposition $b_2$ drives its next swimming position: $q_2(b_1, b_2) := q_1(\iota_{\mathrm{copy}}(b_1, b_2)) = b_2$. Clearly $q_2$ does not factor through the static source $q_1$ ($\neg \operatorname{Refines}(q_2, q_1)$), breaking out of the common-source echo limit! We tabulate the complete audit across all four states below:

| State $x = (b_1, b_2)$ | Other-Minds Target $T(x) = b_2$ | Static Budget $J$: $q_1(x)$ | Any Common-Source Echo $m_k(x) = h_k(b_1)$ | Post-Probe Position $q_2(x) = q_1(\iota_{\mathrm{copy}}(x))$ | Expanded Budget $K$: $q_K(x) = (q_1(x), q_2(x))$ | Experimental Quotient $\mathcal{Q}_{\mathrm{exp}}$ & Target-Defect Audit |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| $(\mathtt{0}, \mathtt{0})$ | $\mathtt{0}$ (constrained) | $\mathtt{0}$ | $h_k(\mathtt{0})$ (merged with $(\mathtt{0},\mathtt{1})$) | $\mathtt{0}$ | **$(\mathtt{0}, \mathtt{0})$** | Statically merged with $(\mathtt{0},\mathtt{1})$; dynamically separated |
| $(\mathtt{0}, \mathtt{1})$ | $\mathtt{1}$ (leisurely joy) | $\mathtt{0}$ | $h_k(\mathtt{0})$ (merged with $(\mathtt{0},\mathtt{0})$) | $\mathtt{1}$ | **$(\mathtt{0}, \mathtt{1})$** | `static_public_equality_with_dynamic_separation` |
| $(\mathtt{1}, \mathtt{0})$ | $\mathtt{0}$ (constrained) | $\mathtt{1}$ | $h_k(\mathtt{1})$ (merged with $(\mathtt{1},\mathtt{1})$) | $\mathtt{0}$ | **$(\mathtt{1}, \mathtt{0})$** | Statically merged with $(\mathtt{1},\mathtt{1})$; dynamically separated |
| $(\mathtt{1}, \mathtt{1})$ | $\mathtt{1}$ (leisurely joy) | $\mathtt{1}$ | $h_k(\mathtt{1})$ (merged with $(\mathtt{1},\mathtt{0})$) | $\mathtt{1}$ | **$(\mathtt{1}, \mathtt{1})$** | $\operatorname{TargetDefect}(K, T) = \varnothing \subsetneq \operatorname{TargetDefect}(J, T)$ |

Under the expanded interactive budget $K = \{q_1, q_2\}$, every equivalence class of the experimental quotient $\mathcal{Q}_{\mathrm{exp}}$ shrinks to a singleton, the target defect collapses from $4$ ordered pairs to $\operatorname{TargetDefect}(K, T) = \varnothing$, and the target $T(b_1, b_2) = b_2$ factors uniquely through the experimental quotient (`experimental_quotient_characterization`).

:::

Putting the copy probe of stage two back on the same board makes the effect of the larger budget plain.

::: {.viz src="qualia-fibers" preset="copy" height="500"}
Round 1 applies the copy probe $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$, and the violet column of the ledger records $q_2 = q_1 \circ \iota_{\mathrm{copy}} = b_2$. With the budget enlarged from $\{q_1\}$ to $\{q_1, q_2\}$, the violet dashed line cuts both fibers across, each of the four states becomes a block of its own and the target defect drops from 4 ordered pairs to the empty set.
:::

---

## 4.2.5 Comparative Philosophical Commentary: Zhuangzi's "I Know It Above the Hao River" and Wittgenstein's Outward Criteria

We summarize the structural correspondence between the rounds of the Hao River debate, Wittgenstein's outward criteria, and our formal theorems in the table below:

| Hao River Exchange & Analytic Category | Formal Model Counterpart | Core Theorem Verdict | Philosophical & Epistemological Significance |
| :--- | :--- | :--- | :--- |
| **Zhuangzi: "The minnows dart out at ease—that is the joy of fishes"** | Dynamical trajectory under expanded budget $K = \{q_1, q_2\}$ | `static_public_equality_with_dynamic_separation`, `larger_observation_budget_shrinks_target_defect` | Interactive trajectory probes break static blind spots and shrink the target defect |
| **Huizi: "That you do not know the joy of fishes is complete!"** | Common-source verbal echoes $m_k$ factoring through $s = q_1$ | `common_source_repetition_cannot_resolve_blind_target` | Without an unfactored probe, repeated verbal debate cannot resolve a source-blind target |
| **Zhuangzi: "You already knew that I knew it... I know it above the Hao River"** | Shared admissible world $w \in \operatorname{Adm}$ realizing $(b_1, b_2)$ | `mutually_recognized_iff_joint_witness` | Huizi's question presupposes joint realizability in their shared world above the Hao River |
| **Wittgenstein: "An 'inner process' stands in need of outward criteria" (§580)** | Experimental behavioral quotient $\mathcal{Q}_{\mathrm{exp}} = X / {\sim_{\mathrm{exp}}}$ | `experimental_quotient_characterization`, `intervention_target_factorization` | An other-minds target is publicly identifiable iff it is constant on each experimental trace class |

::: {.remark #rem-oph-ch04-s02-zhuangzi-huizi-wittgenstein-criteria title="Threefold Formal Reconstruction of the Hao River Debate and Wittgenstein's Outward Criteria for Inner Processes"}

Read through the four theorems of this section, the 2,300-year-old Hao River debate between Zhuangzi and Huizi reveals a remarkably precise formal architecture:

1. **The Valid Scope of Huizi's Challenge ("You Are Not a Fish")—Static Kernel Blindness and the Common-Source Echo Limit**: Huizi's skeptical conclusion ("That you do not know the joy of fishes is complete!") holds under one specific structural restriction: if the observer is confined to a single static snapshot $s = q_1$ whose target defect is nonempty ($\operatorname{TargetDefect}(\{q_1\}, T) \ne \varnothing$), then by `common_source_repetition_cannot_resolve_blind_target` in [@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit], clause (3), no family of purely verbal deductions or dialectical echoes factoring through $s$ ($\forall k,\; \operatorname{Refines}(m_k, s)$) can ever recover the target $T$. Within a closed common-source loop, Huizi accurately identifies the ceiling of detached verbal disputation.
2. **Zhuangzi's Turnaround ("Darting About at Ease" and "I Know It Above the Hao River")—Dynamic Trajectory Expansion and Mutual Recognition**: Notice that Zhuangzi's opening observation is not a frozen snapshot, but "the minnows **darting out and swimming about at ease**" (*chu you cong rong*)—a **dynamical behavioral trajectory** unfolding across environmental interactions! By `static_public_equality_with_dynamic_separation` and `experimental_quotient_characterization` in [@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation], clauses (1) and (3), even when two states share the same static position, an internal disposition that causally shapes post-intervention trajectories expands the observation budget $J \subsetneq K$ and shrinks the target defect to zero (`larger_observation_budget_shrinks_target_defect`). Even more incisive is Zhuangzi's closing move ("Let us return to the root: when you asked 'How do you know the joy of fishes?', you already knew that I knew it and asked me how; I know it above the Hao River"): by asking Zhuangzi *how* he knew, Huizi already presupposed the joint realizability of Zhuangzi's knowing reading $C_1(w) = b_1$ and Huizi's own questioning reading $C_2(w) = b_2$ within their shared admissible world $w \in \operatorname{Adm}$ ("above the Hao River"), activating `mutually_recognized_iff_joint_witness` in [@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit], clause (4)!
3. **Formal Precision for Wittgenstein's "An 'Inner Process' Stands in Need of Outward Criteria"**: Wittgenstein's famous aphorism in *Philosophical Investigations* §580 was historically misread by crude behaviorists as denying inner experience and by Cartesian dualists as an unbridgeable gulf. Theorems `experimental_quotient_characterization` and `intervention_target_factorization` provide the exact mathematical synthesis: outward criteria (the experimental behavioral quotient $\mathcal{Q}_{\mathrm{exp}}$) neither erase the inner target $T$ nor grant magical omniscience; rather, **an other-minds target $T$ possesses identifiable public meaning across interactive practice if and only if $T$ is constant on every equivalence class of the experimental behavioral quotient $\mathcal{Q}_{\mathrm{exp}}$ (and therefore factors uniquely as $T = \bar{T} \circ \pi_{\mathrm{exp}}$)**.

With this result, Volume II (Chapters 3–4) completes our formal progression from self-referential diagonal escape and Hegelian-*Yijing* minimal dialectical repair to first-person qualia residuals and other-minds identifiability at the Hao River. In Volume III, we extend these tools along the temporal and normative axes: [Chapter 5](ch05-observer-is-universe.md) investigates **memory, forgetting, and experienced time** (Lockean-Husserlian retention chains, Zhuangzi's *zuowang*, and the separation of refinement depth from clock time), while [Chapter 6](ch06-causal-jet-triad-and-horizon.md) develops the symmetric-group orbit factorization of **Confucian reciprocity (*shu*), Mohist impartial care (*jian'ai*), and cross-tradition universal values**.

:::
