# Chapter 4 The First Person, Qualia, and Other Minds: Phenomenal Supervenience, Public Causal Criteria, and Readout Coarsening

Across the first three chapters, we progressed from reference frames and the four-role kernel of concept cuts ([Chapter 1](ch01-origin-free-comparison.md)), through the Dao-name boundary of the *Laozi* and the perspectival relative negation of the *Zhuangzi* ([Chapter 2](ch02-relations-as-entities.md)), to the formal mechanisms of self-referential diagonal escape and minimal dialectical repair ([Chapter 3](ch03-substrate-free-self-reference.md)). Yet the moment concept cuts and self-referential reflection are situated within a concrete cognitive subject, the sharpest problem in the philosophy of mind and comparative East-West philosophy steps into view: **what is the exact formal relationship between first-person subjective experience (qualia) and third-person publicly observable records?**

Whether in Thomas Nagel's classic inquiry *What Is It Like to Be a Bat?* (1974), Frank Jackson's knowledge argument concerning Mary the color scientist, David Chalmers's philosophical zombies, and John Locke's inverted spectrum hypothesis, or in the celebrated debate between Zhuangzi and Huizi on the bridge over the Hao River in Chapter 17 of the *Zhuangzi* (*Autumn Floods*, *Qiu Shui*: "You are not a fish; how do you know the joy of fishes?"), the controversy converges on the same structural tension. If internal phenomenal readout is strictly finer than external public readout, can two subjects who are completely indistinguishable in their public behavior nonetheless differ in their inner qualitative experience? Conversely, whenever inner experience exercises genuine causal efficacy over public transitions and truthful reporting, under what exact conditions are pure "phenomenal zombies" and undetectable "inverted spectra" logically excluded?

This chapter deploys **phenomenal supervenience**, the **public causal activity criterion**, **monotonic knowledge shrinkage under readout coarsening**, and **joint blind-spot persistence under bounded discussion** from formal concept dynamics to chart a rigorous formal map of first-person qualia and the problem of other minds.

---

## 4.1 The Hao River Debate and the Question of the Bat: Introspective Readout, Public Readout, and Phenomenal Supervenience

Let us place the Hao River debate from the *Zhuangzi* and the foundational problems of contemporary philosophy of mind onto a single formal stage. Strolling with Huizi along the dam of the Hao River, Zhuangzi watches the minnows darting about at ease and remarks: "That is the joy of fishes." Huizi immediately challenges him from the standpoint of epistemic admission and readout boundaries: "You are not a fish; how do you know the joy of fishes?" Zhuangzi replies: "You are not I; how do you know that I do not know the joy of fishes?" Huizi then pushes the asymmetry to global skepticism: "I am not you, so I certainly do not know you; but you are certainly not a fish, and that you do not know the joy of fishes is complete!"

Expressed in the language of concept cuts developed in [Chapter 1](ch01-origin-free-comparison.md), each complete organismic or cognitive state $x \in X$ in the state space $X$ is simultaneously subject to two readout maps of distinct granularity:

1. **Third-Person Public Readout** $q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$: encompassing the external swimming trajectories of the minnows, facial expressions, physiological indicators, and linguistic tokens emitted across a public communication channel;
2. **First-Person Phenomenal Readout** $q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$: the subject's qualitative state along its first-person introspective cross-section—the felt ease of the swimming fish, the sonar experience of an echolocating bat, or the qualitative redness of seeing a ripe tomato.

Huizi's skepticism and Chalmers's philosophical zombie argument share the exact same algebraic premise: they posit a pair of states $x, y \in X$ that are completely indistinguishable under public readout ($q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$, residing within the same public concept fiber) yet separated under first-person phenomenal readout ($q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$). Conversely, **phenomenal supervenience** in the philosophy of mind asserts that there can be no phenomenal difference without a public difference—the kernel of the public readout is contained within the kernel of the phenomenal readout ($\ker(q_{\mathrm{pub}}) \subseteq \ker(q_{\mathrm{phen}})$):

$$
\begin{aligned}
\operatorname{Supervenes}(q_{\mathrm{phen}}, q_{\mathrm{pub}}) &:\iff \forall x, y \in X,\quad q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \implies q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y), \\
\operatorname{ZombieWitness}(q_{\mathrm{phen}}, q_{\mathrm{pub}}, x, y) &:\iff q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \;\land\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y).
\end{aligned}
$$

::: {#def-phil-ch04-phenomenal-supervenience-and-zombie-witness .definition title="Phenomenal Supervenience, Zombie Witness, Public Causal Activity, and Joint Blind Spot"}
Let $X$ be a cognitive state space equipped with a third-person public readout map $q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$ and a first-person phenomenal readout map $q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$.

1. **Phenomenal Supervenience**: The phenomenal readout supervenes on the public readout if for all $x, y \in X$, $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ implies $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$.
2. **Zombie or Inverted-Spectrum Witness**: A pair of states $(x, y) \in X \times X$ is a zombie (or phenomenal-split) witness relative to $(q_{\mathrm{pub}}, q_{\mathrm{phen}})$ if they share the exact same public readout $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ while exhibiting distinct phenomenal readouts $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$.
3. **Public Causal Activity**: In a dynamical model equipped with a family of transitions or probing interventions $\{F_\alpha\}_{\alpha \in \mathcal{A}}$, a phenomenal distinction $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ is **publicly causally active** if there exists an intervention or successor step $\alpha \in \mathcal{A}$ under which the evolved public readouts diverge: $q_{\mathrm{pub}}(F_\alpha(x)) \ne q_{\mathrm{pub}}(F_\alpha(y))$.
4. **Truthful Public Report and Multi-Agent Joint Blind Spot**: A public report map $r : X \to R_{\mathrm{pub}}$ is phenomenally truthful (faithful) if it encodes the phenomenal readout injectively so that $r(x) = r(y) \implies q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$; for a multi-agent readout family $\{q_i\}_{i \in I}$, a pair of distinct states $x \ne y$ satisfying $q_i(x) = q_i(y)$ for every agent $i \in I$ forms a **joint blind spot** of the group.
:::

---

## 4.2 The Supervenience Dichotomy, the Public Causal Criterion, and Blocking Inverted Spectra via Truthful Reports

Building on [@def-phil-ch04-phenomenal-supervenience-and-zombie-witness], we first establish three foundational formal laws governing qualia, zombies, and inverted spectra.

First, **phenomenal supervenience and zombie witnesses stand in strict mutual exclusion** ([`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)): in any fixed observation model, either the phenomenal readout is uniquely determined by the public readout (supervenience holds), or there exists at least one zombie witness pair agreeing publicly while differing phenomenally. The two alternatives form an exact logical exclusive disjunction.

The four Hao River states of §4.4 draw such a pair: $s_0$ and $s_1$ lie in one public fiber, yet one is in distress and the other in joy.

::: {.viz src="qualia-fibers" preset="zombie" height="500"}
Round 0 of the four Hao River states. On the left each column is one public fiber (static public readout $(\mathtt{false}, \mathtt{false})$ or $(\mathtt{true}, \mathtt{true})$); cyan is distress and magenta is joy. The cyan and the magenta state of one column, joined by a red dashed link, form a zombie witness, and the blind spot holds 4 ordered pairs. The first column of the ledger on the right is the static public readout of each state, which separates only 2 blocks.
:::

Second, **public causal activity strictly excludes dynamic equivalence** ([`public_causal_activity_excludes_dynamic_equivalence`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence)): this theorem exposes the epistemological Achilles' heel of epiphenomenalism and philosophical zombie arguments. If a philosopher simultaneously claims that "my philosophical zombie and I are dynamically equivalent across all past, present, and future physical and linguistic transitions" and that "my inner qualitative consciousness is what causally prompts me to utter reports and write essays about qualia," the two assertions contradict each other directly! Whenever a phenomenal difference exercises public causal activity under even a single probing intervention or dynamical transition step, the two states cannot remain dynamically equivalent at the public interface. Conversely, insisting on full dynamic equivalence forces the putative qualitative difference into complete causal inertness with respect to every public action and utterance.

Third, **truthful public reporting blocks undetectable inverted spectra** ([`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement)): John Locke famously asked whether the inner color sensation produced in one person by a violet might match the inner sensation produced in another by a marigold, even though both learned to apply the public word "violet" in the same external circumstances. Our formal theorem clarifies the exact structural boundary: once the public report channel is truthful and faithful to the internal phenomenal readout, agreement at the public reporting interface necessarily forces agreement in phenomenal readout, leaving no room for a hidden spectrum inversion under that truthful channel.

::: {#thm-phil-ch04-supervenience-zombie-and-inverted-spectrum .theorem lean="D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement" title="Phenomenal Supervenience Dichotomy, Public Causal Activity Criterion, and Truthful-Report Blocking of Inverted Spectra"}
In the phenomenal reporting and causal adjudication models of formal concept dynamics, the following three structural properties hold:

1. **Exclusive Disjunction Between Phenomenal Supervenience and Zombie Witnesses** ([`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)): For any phenomenal reporting model, phenomenal supervenience holds if and only if no zombie witness exists; equivalently, phenomenal supervenience and the existence of a publicly identical yet phenomenally distinct zombie witness form a strict logical exclusive disjunction (mutually exclusive and jointly exhaustive).
2. **Public Causal Activity Excludes Dynamic Equivalence** ([`public_causal_activity_excludes_dynamic_equivalence`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence)): Let $(x, y)$ be a pair of states exhibiting a phenomenal difference. If that phenomenal difference is publicly causally active under evolution or probing intervention (triggering an observable public readout divergence at some step), then $x$ and $y$ cannot be dynamically equivalent at the public interface.
3. **Truthful Public Report Forces Phenomenal Agreement** ([`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement)): If the observer's public reporting channel satisfies the truthful reporting condition (encoding distinct phenomenal states into distinct public report values), then any two states $x, y$ yielding identical public reports necessarily share the exact same phenomenal readout $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$, thereby blocking inverted-spectrum divergence under truthful reporting.
:::

::: proof
Part 1 unfolds the universal implication defining phenomenal supervenience, $\forall x, y,\; q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \to q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$: its logical negation is the existential statement $\exists x, y,\; q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \land q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$, which is the definition of a zombie witness, establishing strict mutual exclusion and exhaustion.

Part 2 proceeds by contradiction: public dynamic equivalence requires that for every admissible transition step and intervention probe $\alpha$, the successor public readouts coincide, $q_{\mathrm{pub}}(F_\alpha(x)) = q_{\mathrm{pub}}(F_\alpha(y))$; public causal activity supplies a specific intervention witness $\alpha$ for which $q_{\mathrm{pub}}(F_\alpha(x)) \ne q_{\mathrm{pub}}(F_\alpha(y))$, directly refuting dynamic equivalence.

Part 3 uses the injectivity (or left-invertibility) of the truthful encoding on phenomenal values: given $\operatorname{report}(x) = \operatorname{report}(y)$ where the public report factors faithfully through $q_{\mathrm{phen}}$, cancelling the outer injective encoding yields $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$ immediately. The full proof is checked by the Lean kernel.
:::

---

## 4.3 Readout Coarsening Shrinks Knowledge, Finite Knowledge Capacity, and Joint Blind Spots in Bounded Discussion

If truthful reporting and public causal activity can bridge introspection and public observation under suitable probes, why do we still experience first-person qualitative states—such as the felt texture of bat echolocation, the joy of the minnows in the Hao River, or the Chan Buddhist maxim "like drinking water and knowing for oneself whether it is cold or warm"—as overflowing our everyday verbal descriptions?

The reason is not that qualia are supernatural ghosts violating natural law, but that **projecting a high-dimensional internal state onto finite public symbols is an irreversible readout coarsening, and no bounded multi-agent discussion restricted to existing coarse readouts can ever eliminate a joint blind spot**.

Concretely, let $q_{\mathrm{fine}} : X \to Y_{\mathrm{fine}}$ be a fine-grained readout (such as an organism's full sensorimotor and introspective state) and let $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}} : X \to Y_{\mathrm{coarse}}$ be a coarsened readout factoring through $q_{\mathrm{fine}}$ (such as a verbal summary over a finite vocabulary). The linear space of knowledge functionals accessible to an observer through a readout map $q$ is $\mathcal{K}(q) = \{f \circ q \mid f : Y \to \mathbb{K}\}$. Theorems [`readout_coarsening_shrinks_knowledge`](lean:D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge) and [`finite_knowledge_capacity`](lean:D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity) prove that:

$$
q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}} \implies \mathcal{K}(q_{\mathrm{coarse}}) \subseteq \mathcal{K}(q_{\mathrm{fine}}), \qquad \dim \mathcal{K}(q) \le \dim Y.
$$

Every coarsening step monotonically shrinks the space of accessible knowledge, and any readout truncated through a finite-dimensional channel carries a strictly finite knowledge capacity! Furthermore, when Zhuangzi and Huizi (or any finite group of observers) debate while relying solely on their existing coarse readouts, Theorem [`bounded_discussion_cannot_remove_joint_blind_spot`](lean:D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot) delivers a decisive epistemological result: **whenever a pair of states $(x, y)$ lies inside the initial joint blind spot of all participants, it remains inside their joint blind spot after any finite number of rounds of bounded discussion.** Purely verbal exchange can only intersect and refine what is already separated by the participants' initial readouts; breaking a joint blind spot requires introducing a new probing intervention that cuts across the blind-spot fiber (precisely as Zhuangzi redirects Huizi from abstract sophistry back to their shared embodied encounter "on the Hao River bridge").

Letting Zhuangzi and Huizi talk on the four Hao River states with nothing but the public readout shows this verdict round by round.

::: {.viz src="qualia-fibers" preset="talk" height="500"}
Zhuangzi and Huizi see only the public readout and speak in turn for six rounds. Each row of the ledger on the right is the public record of one state: every utterance depends only on the record so far, so the rows of $s_0$ and $s_1$, and of $s_2$ and $s_3$, read alike symbol for symbol (the red brackets on the right). After six rounds the blind spot still holds 4 ordered pairs and the joint readout still separates only 2 blocks.
:::

| Philosophy of Mind and Comparative Topic | Formal Model Counterpart | Core Theorem Verdict | Philosophical Significance |
| :--- | :--- | :--- | :--- |
| **Philosophical Zombies (Chalmers)** | $q_{\mathrm{pub}}(x)=q_{\mathrm{pub}}(y)$ with $q_{\mathrm{phen}}(x)\ne q_{\mathrm{phen}}(y)$ | `supervenience_xor_zombie_witness` | Supervenience and zombie witnesses are strictly mutually exclusive |
| **Epiphenomenalism and Other Minds** | Whether phenomenal differences alter successor public readouts | `public_causal_activity_excludes_dynamic_equivalence` | If qualia are causally active in behavior, zombies cannot be dynamically equivalent |
| **Inverted Spectrum (Locke)** | Whether identical public color reports can hide inverted qualia | `truthful_public_report_forces_phenomenal_agreement` | Truthful reporting that faithfully encodes phenomenal structure enforces agreement |
| **Ineffability and Nagel's Bat** | Coarsened readout $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ and finite channel | `readout_coarsening_shrinks_knowledge`, `finite_knowledge_capacity` | Verbal reports are coarse projections of fine introspection with bounded capacity |
| **Limits of Pure Disputation at Hao River** | Multi-round bounded discussion over fixed coarse readouts | `bounded_discussion_cannot_remove_joint_blind_spot` | Without new interactive probes, bounded verbal debate cannot break a joint blind spot |

::: {#thm-phil-ch04-readout-coarsening-and-joint-blind-spot .theorem lean="D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot" title="Readout Coarsening Knowledge Shrinkage, Finite Knowledge Capacity, and Joint Blind-Spot Persistence Under Bounded Discussion"}
In observer knowledge subspace theory and multi-agent bounded discussion dynamics, the following three theorems govern readout resolution and the limits of intersubjective exchange:

1. **Readout Coarsening Monotonically Shrinks Knowledge** ([`readout_coarsening_shrinks_knowledge`](lean:D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge)): Whenever a coarse readout map factors through a fine readout map ($q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$), the subspace of knowledge accessible through $q_{\mathrm{coarse}}$ is monotonically contained in the subspace of knowledge accessible through $q_{\mathrm{fine}}$, $\mathcal{K}(q_{\mathrm{coarse}}) \le \mathcal{K}(q_{\mathrm{fine}})$, and its dimension satisfies $\dim \mathcal{K}(q_{\mathrm{coarse}}) \le \dim \mathcal{K}(q_{\mathrm{fine}})$.
2. **Finite Knowledge Capacity Bound** ([`finite_knowledge_capacity`](lean:D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity)): For any readout map taking values in a finite-dimensional observation space $Y$, the induced accessible knowledge subspace is finite-dimensional, and its knowledge capacity (linear dimension) is bounded above by the dimension of the readout codomain.
3. **Bounded Discussion Cannot Remove a Joint Blind Spot** ([`bounded_discussion_cannot_remove_joint_blind_spot`](lean:D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot)): In any multi-agent iterative discussion protocol where message generation and state updates at each round depend solely on the participants' currently observable readouts, any state pair $(x, y)$ belonging to the initial joint blind spot of all participants remains in their joint blind spot after any finite number $n \in \mathbb{N}$ of discussion rounds.
:::

::: proof
Part 1 examines the pullback knowledge subspace: any knowledge functional $k = f \circ q_{\mathrm{coarse}} \in \mathcal{K}(q_{\mathrm{coarse}})$ rewrites under $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ as $k = (f \circ g) \circ q_{\mathrm{fine}} \in \mathcal{K}(q_{\mathrm{fine}})$, establishing the subspace inclusion $\mathcal{K}(q_{\mathrm{coarse}}) \le \mathcal{K}(q_{\mathrm{fine}})$ and the corresponding dimension inequality.

Part 2 observes that the pullback map $f \mapsto f \circ q$ is a linear map from the dual/functional space on the finite-dimensional observation codomain $Y$ into the functional space on the state carrier; by linear rank-nullity bounds, the dimension of its image $\mathcal{K}(q)$ cannot exceed the finite dimension of the observation functional space.

Part 3 proceeds by mathematical induction on the number of discussion rounds $n \in \mathbb{N}$: at $n = 0$, $(x, y)$ lies in the initial joint blind spot, so every agent's initial readout agrees on $x$ and $y$; in the inductive step $n \to n+1$, because the public messages emitted and the update rules applied at round $n$ take only the round-$n$ readouts as input, every agent receives identical messages and updates to identical round-$(n+1)$ readouts on $x$ and $y$, preserving the joint blind spot for all $n \in \mathbb{N}$. The full proof is checked by the Lean kernel.
:::

---

## 4.4 Four-State Hao River Worked Audit and Comparative Philosophical Commentary

We now trace an explicit four-state hand calculation comparing a zombie blind-spot pair under a constant static report with phenomenal separation under a causally active probing intervention.

::: {#ex-phil-ch04-hao-river-dialogue-and-zombie-table .example title="Four-State Hao River Table: Zombie Pair Under Constant Report vs. Phenomenal Separation Under Causal Intervention"}
Let the finite state space be $X = \{s_0, s_1, s_2, s_3\}$, and let the internal phenomenal readout $q_{\mathrm{phen}} : X \to \{\text{distress }(\mathtt{0}), \text{joy }(\mathtt{1})\}$ assign $q_{\mathrm{phen}}(s_0) = q_{\mathrm{phen}}(s_2) = \mathtt{0}$ and $q_{\mathrm{phen}}(s_1) = q_{\mathrm{phen}}(s_3) = \mathtt{1}$.

1. **Case A (Coarsened Constant Report, Zombie Witness, and Joint Blind Spot)**: Suppose the initial static public readout $q_{\mathrm{pub}}^{(0)} : X \to \{\mathtt{false}, \mathtt{true}\}^2$ assigns the constant public report $(\mathtt{false}, \mathtt{false})$ to both $s_0$ and $s_1$, and $(\mathtt{true}, \mathtt{true})$ to both $s_2$ and $s_3$:
   $$
   q_{\mathrm{pub}}^{(0)}(s_0) = q_{\mathrm{pub}}^{(0)}(s_1) = (\mathtt{false}, \mathtt{false}), \qquad q_{\mathrm{pub}}^{(0)}(s_2) = q_{\mathrm{pub}}^{(0)}(s_3) = (\mathtt{true}, \mathtt{true}).
   $$
   - Here $q_{\mathrm{pub}}^{(0)}(s_0) = q_{\mathrm{pub}}^{(0)}(s_1) = (\mathtt{false}, \mathtt{false})$, whereas $q_{\mathrm{phen}}(s_0) = \mathtt{0} \ne \mathtt{1} = q_{\mathrm{phen}}(s_1)$. By Part 1 of [@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum], $(s_0, s_1)$ is an explicit **zombie witness**, refuting phenomenal supervenience relative to the static public snapshot $q_{\mathrm{pub}}^{(0)}$.
   - Furthermore, the fine-grained joint readout $q_{\mathrm{fine}} = (q_{\mathrm{pub}}^{(0)}, q_{\mathrm{phen}})$ separates all $4$ states (knowledge subspace dimension $\dim \mathcal{K}(q_{\mathrm{fine}}) = 4$), whereas coarsening via the first projection $g(u, v) = u$ to $q_{\mathrm{pub}}^{(0)} = g \circ q_{\mathrm{fine}}$ separates only $2$ fiber classes (shrinking the knowledge subspace dimension to $\dim \mathcal{K}(q_{\mathrm{pub}}^{(0)}) = 2 < 4$), verifying Parts 1 and 2 of [@thm-phil-ch04-readout-coarsening-and-joint-blind-spot]. If Zhuangzi and Huizi observe only $q_{\mathrm{pub}}^{(0)}$, the pair $(s_0, s_1)$ lies in their **joint blind spot**, and no finite number of purely verbal debate rounds can ever distinguish $s_0$ from $s_1$ (Part 3).
2. **Case B (Publicly Causally Active Intervention Breaks Dynamic Equivalence)**: Now introduce an environmental probing intervention $F_{\mathrm{probe}} : X \to X$ (such as casting bait or altering the current boundary), under which the distressed state $\mathtt{0}$ remains stationary ($F_{\mathrm{probe}}(s_0) = s_0$) while the joyful state $\mathtt{1}$ actively darts forward ($F_{\mathrm{probe}}(s_1) = s_3$):
   $$
   q_{\mathrm{pub}}^{(0)}\bigl(F_{\mathrm{probe}}(s_0)\bigr) = q_{\mathrm{pub}}^{(0)}(s_0) = (\mathtt{false}, \mathtt{false}) \;\ne\; (\mathtt{true}, \mathtt{true}) = q_{\mathrm{pub}}^{(0)}(s_3) = q_{\mathrm{pub}}^{(0)}\bigl(F_{\mathrm{probe}}(s_1)\bigr).
   $$
   - The complete four-state audit across static public readout, internal phenomenal readout, and post-intervention public readout is summarized below:

   | State $x \in X$ | Static Public Readout $q_{\mathrm{pub}}^{(0)}(x)$ | Phenomenal Readout $q_{\mathrm{phen}}(x)$ | Probe Transition $F_{\mathrm{probe}}(x)$ | Post-Probe Public Readout $q_{\mathrm{pub}}^{(0)}(F_{\mathrm{probe}}(x))$ | Blind-Spot vs. Causal-Activity Diagnosis |
   | :---: | :---: | :---: | :---: | :---: | :--- |
   | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | $\mathtt{0}$ (distress) | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | Forms static zombie pair / joint blind spot with $s_1$ |
   | $s_1$ | $(\mathtt{false}, \mathtt{false})$ | $\mathtt{1}$ (joy) | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | Causal activity shatters dynamic equivalence in $1$ step |
   | $s_2$ | $(\mathtt{true}, \mathtt{true})$ | $\mathtt{0}$ (distress) | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | Transitions to $(\mathtt{false}, \mathtt{false})$ under probe |
   | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | $\mathtt{1}$ (joy) | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | Sustains $(\mathtt{true}, \mathtt{true})$ under probe |

   - By Part 2 of [@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum], the phenomenal distinction $q_{\mathrm{phen}}(s_0) \ne q_{\mathrm{phen}}(s_1)$ is **publicly causally active**: it shatters dynamic equivalence between $s_0$ and $s_1$, while the combined two-step report $r(x) = (q_{\mathrm{pub}}^{(0)}(x), q_{\mathrm{pub}}^{(0)}(F_{\mathrm{probe}}(x)))$ forms a phenomenally truthful channel (Part 3), converting an internal qualitative difference hidden inside a static blind spot into a publicly verifiable dynamical bifurcation.
:::

Putting the bait probe of Case B back on the same board shows how a single intervention empties the blind spot.

::: {.viz src="qualia-fibers" preset="probe" height="500"}
Round 1 now casts bait: the probe $F_{\mathrm{probe}}$ leaves distress in place and makes joy dart ($s_1 \mapsto s_3$, $s_2 \mapsto s_0$), and the violet column of the ledger records $q_{\mathrm{pub}}^{(0)} \circ F_{\mathrm{probe}}$. Once this readout is joined, the violet dashed line cuts both fibers across, each of the four states becomes a block of its own and the blind spot drops from 4 ordered pairs to 0; the five rounds of talk that follow never merge them again.
:::

::: {#rem-phil-ch04-nagel-chalmers-and-zhuangzi-haoliang .remark title="Historical Coordinates and Evidence Boundaries: Nagel, Chalmers, Wittgenstein, and the Hao River Debate"}
The formal theorems of this chapter weave contemporary analytic philosophy of mind and classical Daoist epistemology into a unified framework while enforcing strict verification boundaries:

1. **Nagel, Jackson, and Readout Coarsening**: Thomas Nagel in *What Is It Like to Be a Bat?* (*The Philosophical Review* 83(4), 435-450, 1974) and Frank Jackson in *Epiphenomenal Qualia* (*The Philosophical Quarterly* 32(127), 127-136, 1982) argued that coarse third-person functional descriptions cannot exhaust first-person qualitative experience. Theorem `readout_coarsening_shrinks_knowledge` in [@thm-phil-ch04-readout-coarsening-and-joint-blind-spot] accounts for this gap without invoking supernatural dualism: whenever a public verbal summary $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ is a coarse projection of a high-dimensional sensorimotor and introspective readout $q_{\mathrm{fine}}$, the accessible knowledge space suffers an irreversible dimension drop $\mathcal{K}(q_{\mathrm{coarse}}) \subsetneq \mathcal{K}(q_{\mathrm{fine}})$. What feels "ineffable" in first-person experience is precisely the nontrivial fiber kernel of the coarsening map $g$, not an extramundane ghostly substance.
2. **Chalmers's Zombie Argument and Wittgenstein's Private Language Critique**: David Chalmers in *The Conscious Mind* (Oxford University Press, 1996) invoked behavioral and physical duplicates lacking consciousness ("philosophical zombies") against physicalism, whereas Ludwig Wittgenstein in *Philosophical Investigations* (1953, sections 243-315, the "beetle in the box") argued that an inner token doing zero work in public transitions cancels out of the language game. [@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum] adjudicates both poles conditionally: if a qualitative distinction is publicly causally active (`public_causal_activity_excludes_dynamic_equivalence`) or faithfully encoded by truthful reporting (`truthful_public_report_forces_phenomenal_agreement`), zombies and inverted spectra are dynamically excluded; conversely, a genuine zombie witness requires the qualitative difference to remain completely inert across all public interventions.
3. **The Epistemological Resolution of the Hao River Debate**: At the end of *Zhuangzi* Chapter 17 (*Qiu Shui*), Zhuangzi answers Huizi: "Let us return to your original question: when you asked 'How do you know the joy of fishes?', you already knew that I knew it and asked me how; I know it right here above the Hao River." Through `bounded_discussion_cannot_remove_joint_blind_spot`, the formal meaning of Zhuangzi's reply becomes transparent: detached verbal disputation (bounded discussion over static coarse readouts) can never dissolve a joint blind spot; genuine knowledge of other minds arises only by returning to embodied interaction and causally active responsiveness "above the Hao River."
:::

Having established the formal boundaries between first-person introspection and third-person public readouts at a single cross-section, we face the next foundational question: both inner experience and public reporting unfold across time. What binds "my past self" and "my present self" into a single enduring observer? And when forgetting merges internal distinctions, how do experienced time and information entropy respond? That is the subject of [Chapter 5](ch05-observer-is-universe.md).

---

## 4.5 Subchapter Roadmap: First-Person Qualia Residuals and Hao River Other-Minds Identifiability

To develop the formal arguments of this chapter on first-person qualia and the problem of other minds in full detail, the following two subchapters analyze topological separation deficits in partition observation topologies and experimental trace quotients under interactive probing:

- In [4.1 Nagelian First-Person Perspectives, Phenomenal Supervenience Residuals, and the Explanatory Gap](ch04-s01-nagel-first-person-perspectives-and-qualia-residuals.md), we provide a demystified topological account of Nagel's bat, Jackson's Mary's Room knowledge argument, and Levine's explanatory gap: Theorem [@thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum] establishes the two-coordinate supervenience residual law, inverted-spectrum premise refutation under truthful reporting, and phenomenal difference under public causal inertia; Theorem [@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction] proves the topological separation deficit join law, the coordinate inadequacy criterion for strict observation refinement, and the preservation of missing phenomenal distinctions under deterministic linguistic postprocessing, connecting them to the *Mohist Canon* triad of hearsay (*wen*), inference (*shuo*), and direct acquaintance (*qin*).
- In [4.2 The Hao River Debate, Public Behavioral Trajectory Criteria, and Other-Minds Identifiability](ch04-s02-hao-river-debate-and-behavioral-other-minds.md), we cast the Hao River debate between Zhuangzi and Huizi alongside Wittgenstein's outward criteria for inner processes into experimental quotient and dialogue refinement theory: Theorem [@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation] proves universal trace factorization through the experimental behavioral quotient, the exact classwise-constancy criterion for other-minds identifiability, and dynamic separation under static public equality; Theorem [@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit] establishes monotonic shrinkage of the target defect under expanded observation budgets, the common-source repetition limit in verbal debate, and the equivalence between mutual recognition and joint world realizability.

The three four-state models can be compared on one board: a column is one public fiber, a row is one inner readout. The lab below gathers the four Hao River states of this chapter, Mary's room of 4.1 and the two-bit fish of 4.2; switch scenes, choose what round 1 does, and scrub through the rounds.

::: {.viz src="qualia-fibers" height="620"}
A lab for the three four-state models: on the left the four states, in columns by public readout and in rows by inner readout; on the right the public record round by round. With talk alone the two rows of a fiber read alike and the blind spot keeps its 4 ordered pairs; once round 1 joins a new readout that does not factor through the public one, the blind spot empties and the blocks go from 2 to 4.
:::
