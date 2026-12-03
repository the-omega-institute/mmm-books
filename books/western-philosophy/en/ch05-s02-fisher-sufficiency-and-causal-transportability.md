# 5.2 Fisher Sufficient Statistics, Lossless Compression, and Cross-Population Transportability

In [Section 5.1](ch05-s01-duhem-quine-underdetermination-and-crucial-tests.md), we established the exact conditions under which a suite of experimental tests slices through the observational equivalence kernel of competing scientific theories. Once empirical observations have been collected, the philosophy of science confronts two equally fundamental methodological questions. First, when an investigator compresses high-dimensional raw experimental transcripts into a low-dimensional summary statistic or macro-state, what guarantees that **zero information relevant to the scientific target has been lost** (R. A. Fisher and Jerzy Neyman's theory of sufficient statistics)? Second, under what exact conditions can a causal effect or predictive law established inside a laboratory trial, a source population, or an existing behavioral regimen (on-policy) be legitimately extrapolated and **transported** to an external target population, a novel intervention policy (off-policy), or a coarse-grained macro-level description (Nancy Cartwright's problem of external validity and Judea Pearl and Elias Bareinboim's theory of causal transportability)? This section answers both questions through quotient factorization, off-policy residual kernels, and measurement non-disturbance commutation laws.

## 5.2.1 Fisher-Neyman Sufficiency Factorization, Target-Relativity, and Minimal Belief Quotients

In his landmark 1922 memoir "On the Mathematical Foundations of Theoretical Statistics," R. A. Fisher declared that a statistic is **sufficient** if it summarizes the whole of the relevant information supplied by a sample regarding the parameter of interest, so that no other statistic calculated from the same sample can shed any additional light. Jerzy Neyman (1935) and Paul Halmos and L. J. Savage (1949) characterized sufficiency via the factorization criterion. In the general setting of deterministic and stochastic concept dynamics—where $X$ is the space of complete microscopic states or histories, $q_C : X \to B$ is a summary readout (a statistic or coarse-grained concept), and $T : X \to Y$ is the scientific target query—what does it mean for $q_C$ to be completely lossless for $T$?

The answer is an exact quotient factorization: the summary $q_C$ is sufficient for $T$ if and only if the canonical target-image readout $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{TargetImage}(T)$ factors through $q_C$, which holds if and only if $T$ is constant along every fiber of $q_C$ (`universal_sufficiency_factorization`). Furthermore, when an investigator seeks to answer an entire family of scientific queries $\{T_i : X \to Y_i\}_{i \in I}$ (or to predict all future query observations $\{\mathrm{possibleObservation}(q) : \mathrm{History} \to \mathrm{Observation}(q)\}_{q \in \mathrm{Query}}$), the equality kernel of any sufficient summary must refine the equality kernel of the joint target profile; and the quotient $X / \mathrm{ker}(\mathrm{jointReadout}(T))$ forms the **canonical minimal sufficient quotient** and the **minimal prediction belief state**.

A crucial philosophical insight follows immediately: **lossless compression is never absolute; it is strictly target-relative** (`sufficiency_is_target_relative`). The exact same data summary can be $100\%$ sufficient for one scientific objective while forfeiting decisive distinctions for a finer objective:

1. **Decision Sufficiency versus Full Payoff Profiles**: A decision interface can be sufficient to recover the set of utility-maximizing actions at every state while failing to recover the full numerical payoff profile;
2. **Interventional Marginals versus Unit-Level Counterfactuals**: The table of single-world `do`-interventional marginals is sufficient for itself, yet insufficient for the cross-world unit-level counterfactual joint table;
3. **Finite Future Windows versus the Infinite Horizon**: Every finite future window of length $n$ is sufficient for its own bounded readings while leaving the completed infinite future trajectory unresolved.

::: {.definition #def-wp-ch05-s02-sufficiency-quotient-and-transport-residual title="Target-Relative Sufficiency, Minimal Target-Family Quotients, Off-Policy Residuals, and Macro-Intervention Carry"}
Let $X$ be a nonempty state or model space.

1. **Target-Relative Sufficiency and Joint Target Profiles**: Given a summary readout $q_C : X \to B$ and a target query $T : X \to Y$ with canonical range projection $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{range}(T)$, the summary $q_C$ is **sufficient** for $T$ if there exists a map $\mathrm{factor} : B \to \mathrm{range}(T)$ such that $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$. For an indexed target family $\{T_i : X \to Y_i\}_{i \in I}$, its joint target profile is $\mathrm{profile}(x) := \lambda i.\,T_i(x)$ with equality kernel $\mathrm{ker}(\mathrm{profile}) = \{(x, x') \in X^2 \mid \forall i \in I,\ T_i(x) = T_i(x')\}$.
2. **Cross-Population Transport Defect and Off-Policy Residual**: On a model class $\mathrm{Model}$ equipped with an observed behavior-policy law $\mathrm{behaviorLaw} : \mathrm{Model} \to \mathrm{Behavior}$ and a target-policy law $\mathrm{targetPolicyLaw} : \mathrm{Model} \to \mathrm{TargetLaw}$, the **off-policy residual** (or cross-population transport defect set) is:

   $$
   \mathrm{offPolicyResidual}(\mathrm{behaviorLaw}, \mathrm{targetPolicyLaw}) := \big\{(m_1, m_2) \in \mathrm{Model}^2 \;\big|\; \mathrm{behaviorLaw}(m_1) = \mathrm{behaviorLaw}(m_2) \land \mathrm{targetPolicyLaw}(m_1) \neq \mathrm{targetPolicyLaw}(m_2)\big\}.
   $$

3. **Macro-Intervention Closure and Carry Defects**: Given a micro-state space $X$, a macro-readout $q : X \to M$, and a micro-intervention map $do_X : X \to X$, an **ambient macro-intervention** is a macro-map $\widetilde{do}_M : M \to M$ satisfying $q \circ do_X = \widetilde{do}_M \circ q$. A pair $(x_1, x_2) \in X^2$ with equal pre-intervention readouts $q(x_1) = q(x_2)$ and distinct post-intervention readouts $q(do_X(x_1)) \neq q(do_X(x_2))$ is called a **macro-intervention carry defect pair**.
:::

::: {.theorem #thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient title="Universal Sufficiency Factorization, Target-Relativity Triad, and Minimal Prediction Belief Quotients" lean="D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.sufficiency_is_target_relative D5/S3/ConceptDynamics/SufficiencyQuotient/TargetFamilyMinimalQuotient.target_family_minimal_quotient D5/S3/ConceptDynamics/SufficiencyQuotient/MinimalPredictionBeliefState.minimal_prediction_belief_state"}
For statistical and conceptual sufficiency, target-relativity, and minimal quotient states, the following four theorems hold:

1. **Universal Sufficiency Factorization (`universal_sufficiency_factorization`)**: On a nonempty state type $X$, a readout $q_C : X \to B$ refines the canonical target-image readout $\mathrm{canonicalTargetReadout}(T)$ if and only if a reconstruction map $\mathrm{factor} : B \to \mathrm{range}(T)$ satisfies $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$, which in turn holds if and only if $T$ is constant on every fiber of $q_C$ ($\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)$).
2. **Target-Relativity Triad for Sufficiency (`sufficiency_is_target_relative`)**: Sufficiency is strictly relative to the chosen target: (i) a decision interface determines the optimal decision target while leaving the full payoff profile unresolved; (ii) the interventional marginal table determines its own values while leaving the unit-level counterfactual joint table unresolved; and (iii) each finite future window determines its own bounded readings while leaving the full infinite future trajectory unresolved.
3. **Universal Property of the Target-Family Minimal Quotient (`target_family_minimal_quotient`)**: If every target $T_i$ in an indexed family $\{T_i : X \to Y_i\}_{i \in I}$ factors through a readout $\mathrm{readout} : X \to O$, then every $T_i$ descends uniquely along the quotient $X / \mathrm{ker}(\mathrm{profile})$ by equality of the joint target profile, and the equality kernel of $\mathrm{readout}$ is contained in the minimal profile kernel:

   $$
   \mathrm{ker}(\mathrm{readout}) \le \mathrm{ker}(\mathrm{profile}) = \mathrm{ker}(\mathrm{projection}).
   $$

4. **Minimal Prediction Belief State (`minimal_prediction_belief_state`)**: If a history summary $\mathrm{summary} : \mathrm{History} \to \mathrm{Summary}$ is sufficient for all query observations ($\mathrm{jointReadout}(\mathrm{possibleObservation}) = \mathrm{predictor} \circ \mathrm{summary}$), then any two histories with equal summary values map to the same class in the prediction-profile quotient and agree on every empirical objective computed from prediction profiles; moreover, there exists a unique surjective factor map from $\mathrm{range}(\mathrm{summary})$ onto the prediction-profile quotient.
:::

::: {.proof}
Item 1 equates refinement of $\mathrm{canonicalTargetReadout}(T)$ with existence of a factor map into $\mathrm{range}(T)$ and fiber constancy via quotient descent. Item 2 constructs three explicit counterexample pairs: a two-state payoff matrix with identical maximizing action sets but distinct payoff numbers, two Boolean structural causal models with identical single-world interventional marginals but opposite cross-world counterfactual couplings, and two infinite streams agreeing on a finite window of length $n$ while diverging at step $n+1$. Item 3 applies `Quotient.lift` uniqueness to each $T_i$ and uses $\forall i,\ T_i = f_i \circ \mathrm{readout}$ to conclude $\mathrm{ker}(\mathrm{readout}) \le \bigcap_i \mathrm{ker}(T_i) = \mathrm{ker}(\mathrm{profile})$. Item 4 specializes Item 3 to history-prediction profiles and establishes existence and uniqueness of the surjective factor on $\mathrm{range}(\mathrm{summary})$. The full proof is checked by the Lean 4 kernel.
:::

## 5.2.2 Cartwright-Pearl Transportability, Off-Policy Residuals, and Measurement Order Independence

We now address Nancy Cartwright's (2011) external validity challenge and Judea Pearl and Elias Bareinboim's (2014) transportability problem: when can causal or predictive knowledge acquired under a source population, a behavioral logging policy, or a microscopic intervention model be transferred without distortion to a target population, a novel target policy, or a macroscopic state description? And when multiple measurement instruments are applied sequentially, how do we tell whether instrument-induced state updates create order artefacts?

Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability] and Theorem [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence] provide sharp necessary and sufficient criteria:

- **Cross-Population and Off-Policy Transportability**: Whether we are transporting causal conclusions across populations (`model_class_transportability_criterion`), evaluating a novel target policy from logged behavioral data (`target_policy_identifiable_iff_off_policy_residual_empty`), or lifting a microscopic intervention to a coarse-grained macro-state (`macro_intervention_carry_characterization`), valid transport holds if and only if the corresponding **transport defect set, off-policy residual set, or macro-intervention carry defect set is strictly empty**;
- **Measurement Non-Disturbance and Order Independence**: When two instruments $I_1, I_2$ update the system state upon measurement, their ordered joint readouts are order-independent whenever each instrument's state update preserves the other instrument's readout (`mutual_nondisturbance_order_independence`). Conversely, whenever an empirical protocol exhibits an order effect (unequal aligned joint readouts under the two execution orders), at least one of the two instruments must have a non-identity state update (`pure_readout_order_independence`).

::: {.theorem #thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability title="Model-Class Transportability, Off-Policy Residual Criterion, and Macro-Intervention Carry Characterization" lean="D5/S3/ConceptDynamics/Transportability/ModelClassTransportabilityCriterion.model_class_transportability_criterion D5/S3/ConceptDynamics/Experiment/OffPolicyResidualIdentifiability.target_policy_identifiable_iff_off_policy_residual_empty D5/S3/ConceptDynamics/Transportability/MacroInterventionCarryCharacterization.macro_intervention_carry_characterization"}
For cross-population causal transport, off-policy evaluation, and macro-intervention closure, the following three equivalence criteria hold:

1. **Model-Class Transportability Criterion (`model_class_transportability_criterion`)**: Across a specified model class $\mathrm{Model}$, there exists a unique transport map $\mathrm{compute} : \mathrm{range}(\mathrm{evidence}) \to \mathrm{range}(\mathrm{target})$ recovering every model's target from its realized evidence if and only if there is no model pair with equal evidence and distinct targets ($\mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing$), which is equivalent to kernel inclusion $\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$.
2. **Off-Policy Residual Criterion for Target-Policy Identifiability (`target_policy_identifiable_iff_off_policy_residual_empty`)**: Across any (possibly empty) model class, the target-policy law $\mathrm{targetPolicyLaw}$ is constant on every fiber of the behavior-policy law $\mathrm{behaviorLaw}$ if and only if the off-policy residual set is empty:

   $$
   \mathrm{offPolicyResidual}(\mathrm{behaviorLaw}, \mathrm{targetPolicyLaw}) = \varnothing.
   $$

3. **Macro-Intervention Carry Characterization (`macro_intervention_carry_characterization`)**: An ambient macro-intervention $\widetilde{do}_M : M \to M$ satisfying $q \circ do_X = \widetilde{do}_M \circ q$ implies that no pair of states shares equal pre-intervention readouts $q(x_1) = q(x_2)$ while differing in post-intervention readouts $q(do_X(x_1)) \neq q(do_X(x_2))$. Conversely, the absence of such a carry defect pair yields a unique macro-intervention descent on the realized readout image $\mathrm{range}(q)$, whereas any single carry defect pair rules out an ambient macro-intervention.
:::

::: {.proof}
Item 1 constructs the unique descent map on the realized subtype $\mathrm{range}(\mathrm{evidence})$ using surjectivity of $\mathrm{rangeFactorization}(\mathrm{evidence})$ and equates fiber constancy with emptiness of $\mathrm{defectRelation}$ and kernel inclusion $\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$. Item 2 unfolds the contrapositive equivalence between universal fiber constancy and emptiness of the set of disagreeing pairs $\mathrm{offPolicyResidual}$. In Item 3, $q \circ do_X = \widetilde{do}_M \circ q$ and $q(x_1) = q(x_2)$ immediately imply $q(do_X(x_1)) = \widetilde{do}_M(q(x_1)) = \widetilde{do}_M(q(x_2)) = q(do_X(x_2))$; conversely, absence of carry defect pairs defines a unique function on $\mathrm{range}(q)$. The full proof is checked by the Lean 4 kernel.
:::

::: {.viz src="crucial-pairs" preset="transport" height="500"}
**The marker alone cannot carry the effect over.** The four clinical states sit in two rows by $(b, u)$, and the shaded frames are the two fibres of the macro summary $q = b$. With the external effect $T_{\mathrm{eff}} = b \oplus u$ as the target, the two states in each frame have opposite effects, and the two dashed magenta lines are the $2$ unordered pairs ($4$ ordered ones) of the defect relation; once the hidden modifier $u$ is also measured both lines turn cyan, the defect relation is empty, and only then can the target be computed from the evidence (item 1 of Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]).
:::

## 5.2.3 Sequential Measurement Disturbance and Algebraic Criteria for Order Independence

In experimental protocols and multi-instrument data collection, researchers frequently apply two measurement instruments $I_1$ and $I_2$ sequentially to the same system (for example, administering a baseline cognitive assessment followed by a physiological stress test, or a spectroscopic scan followed by a chemical probe). If executing an instrument induces a post-measurement state transition $\mathrm{update}_k : X \to X$, when will measuring $I_1$ before $I_2$ produce the exact same joint data summary as measuring $I_2$ before $I_1$?

Theorem [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence] proves that **measurement order independence** does not require instruments to leave the microscopic state untouched ($\mathrm{update}_k = \mathrm{id}_X$); rather, it requires **cross-channel fiber preservation (mutual non-disturbance)**—each instrument's state transition must keep the system within the current readout fiber of the other instrument:

- **Zero Order Effect for Pure Readouts**: Whenever both instruments are pure read-only maps ($\mathrm{update}_1 = \mathrm{update}_2 = \mathrm{id}_X$), any order effect is impossible;
- **Contrapositive Diagnosis of Instrument Disturbance**: Consequently, observing an empirical order discrepancy between $(I_1 \to I_2)$ and $(I_2 \to I_1)$ deductively certifies that at least one instrument actively perturbs the state ($\mathrm{update}_k \neq \mathrm{id}_X$).

::: {.theorem #thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence title="Mutual Non-Disturbance Order Independence and Pure-Readout Zero Order Effect" lean="D5/S3/ConceptDynamics/ObservationOrder/MutualNondisturbanceOrderIndependence.mutual_nondisturbance_order_independence D5/S3/ConceptDynamics/ObservationOrder/PureReadoutOrderIndependence.pure_readout_order_independence"}
Let $X$ be a state space equipped with two measurement instruments $I_1 = (\mathrm{read}_1, \mathrm{update}_1)$ and $I_2 = (\mathrm{read}_2, \mathrm{update}_2)$, where $\mathrm{read}_k : X \to O_k$ is the readout map and $\mathrm{update}_k : X \to X$ is the post-measurement state transition. The following two measurement-order laws hold:

1. **Order Independence under Mutual Non-Disturbance (`mutual_nondisturbance_order_independence`)**: If each instrument's state update preserves the other instrument's readout ($\forall x \in X,\ \mathrm{read}_2(\mathrm{update}_1(x)) = \mathrm{read}_2(x)$ and $\mathrm{read}_1(\mathrm{update}_2(x)) = \mathrm{read}_1(x)$), then executing $I_1$ followed by $I_2$ yields the exact same aligned joint readout pair as executing $I_2$ followed by $I_1$. If the state updates also commute ($\mathrm{update}_2 \circ \mathrm{update}_1 = \mathrm{update}_1 \circ \mathrm{update}_2$), both measurement orders produce identical joint readouts and identical final states from every initial state.
2. **Pure-Readout Order Independence and Disturbance Contrapositive (`pure_readout_order_independence`)**: Two identity state updates ($\mathrm{update}_1 = \mathrm{id}_X$ and $\mathrm{update}_2 = \mathrm{id}_X$) preclude any measurement order effect. Consequently, whenever an empirical protocol exhibits an order effect witnessed by unequal aligned joint readouts at some state $x \in X$, at least one of the two state updates differs from the identity map ($\mathrm{update}_1 \neq \mathrm{id}_X \lor \mathrm{update}_2 \neq \mathrm{id}_X$).
:::

::: {.proof}
In Item 1, running $I_1$ then $I_2$ on state $x$ produces the aligned pair $(\mathrm{read}_1(x), \mathrm{read}_2(\mathrm{update}_1(x)))$, while running $I_2$ then $I_1$ produces $(\mathrm{read}_1(\mathrm{update}_2(x)), \mathrm{read}_2(x))$; substituting the two non-disturbance identities equates both coordinates, and update commutativity equates the post-measurement states $\mathrm{update}_2(\mathrm{update}_1(x)) = \mathrm{update}_1(\mathrm{update}_2(x))$. Item 2 specializes Item 1 to $\mathrm{update}_1 = \mathrm{update}_2 = \mathrm{id}_X$ and takes the contrapositive when an order discrepancy is observed. The full proof is checked by the Lean 4 kernel.
:::

::: {.example #ex-wp-ch05-s02-target-relative-compression-and-transport-defect-calc title="Hand Calculation of Target-Relative Sufficiency, Off-Policy Transport Residuals, Macro-Intervention Carry, and Order Effects"}
Consider a four-state clinical model class $X = \{s_1, s_2, s_3, s_4\}$, where each microscopic patient-population state $s_k = (b, u)$ consists of a measured baseline biomarker $b \in \{0, 1\}$ and an unmeasured metabolic effect-modifier $u \in \{0, 1\}$: $s_1 = (0,0), s_2 = (0,1), s_3 = (1,0), s_4 = (1,1)$. Suppose the clinical summary records only the coarse biomarker $q(b, u) = b$. We evaluate two targets and one microscopic treatment intervention:

- On-policy dosing rule $T_{\mathrm{dose}}(b, u) = b$;
- External target-population net efficacy $T_{\mathrm{eff}}(b, u) = b \oplus u$ (flipped by the metabolic modifier $u$);
- Microscopic intervention transition $do_X(b, u) = (b \lor u,\ u)$ (the intervention activates biomarker $b$ whenever $u = 1$).

The explicit state-by-state table is:

| Micro-State $s_k = (b, u)$ | Macro Summary $q(s_k) = b$ | Dosing Target $T_{\mathrm{dose}}(s_k)$ | External Efficacy $T_{\mathrm{eff}}(s_k)$ | Post-Intervention $do_X(s_k)$ | Post-Intervention Readout $q(do_X(s_k))$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $s_1 = (0, 0)$ | $0$ | $0$ | $0$ | $(0, 0) = s_1$ | $0$ |
| $s_2 = (0, 1)$ | $0$ | $0$ | $1$ | $(1, 1) = s_4$ | $1$ |
| $s_3 = (1, 0)$ | $1$ | $1$ | $1$ | $(1, 0) = s_3$ | $1$ |
| $s_4 = (1, 1)$ | $1$ | $1$ | $0$ | $(1, 1) = s_4$ | $1$ |

We check our four formal criteria by hand:

1. **Target-Relative Sufficiency (Theorem [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient], clauses (1)–(2))**:
   The summary $q$ partitions $X$ into two fibers: $q^{-1}(0) = \{s_1, s_2\}$ and $q^{-1}(1) = \{s_3, s_4\}$. On each fiber, $T_{\mathrm{dose}}$ is constant ($0$ on $\{s_1, s_2\}$ and $1$ on $\{s_3, s_4\}$), so $q$ is **$100\%$ sufficient** for $T_{\mathrm{dose}}$. By contrast, on the fiber $q^{-1}(0) = \{s_1, s_2\}$, $T_{\mathrm{eff}}(s_1) = 0 \neq 1 = T_{\mathrm{eff}}(s_2)$, proving that $q$ is **insufficient** for $T_{\mathrm{eff}}$.
2. **Nonempty Off-Policy and Cross-Population Transport Residual (Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability], clauses (1)–(2))**:
   Attempting to transport efficacy predictions to the target population from the biomarker summary $\mathrm{evidence} = q$ alone leaves a nonempty defect relation:

   $$
   \mathrm{defectRelation}(q, T_{\mathrm{eff}}) = \big\{(s_1, s_2), (s_2, s_1), (s_3, s_4), (s_4, s_3)\big\} \neq \varnothing.
   $$

   As Cartwright emphasized, external transport fails unless the protocol is enriched to measure the modifier $u$ (shrinking the residual set to $\varnothing$).
3. **Macro-Intervention Carry Defect (Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability], clause (3))**:
   In the final column, states $s_1$ and $s_2$ share the same pre-intervention macro-state $q(s_1) = q(s_2) = 0$, yet after $do_X$ their macro-readouts diverge: $q(do_X(s_1)) = 0 \neq 1 = q(do_X(s_2))$. Thus $(s_1, s_2)$ is a **macro-intervention carry defect pair**, proving that no well-defined macro-operator $\widetilde{do}_M : \{0,1\} \to \{0,1\}$ can commute with $q$.
4. **Two-Instrument Non-Disturbance versus Order Effects (Theorem [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence])**:
   Let instrument $I_1$ read the first coordinate $\mathrm{read}_1(b, u) = b$ with $\mathrm{update}_1 = \mathrm{id}_X$, and let instrument $I_2$ read the second coordinate $\mathrm{read}_2(b, u) = u$. On initial state $s_2 = (0, 1)$, compare the non-disturbing regime ($\mathrm{update}_2 = \mathrm{id}_X$) against the cross-channel disturbing regime ($\mathrm{update}_2 = do_X$):

   | Instrument $I_2$ Update Regime | Order $(I_1 \to I_2)$ Aligned Readout | Order $(I_2 \to I_1)$ Aligned Readout | Final States $((I_1 \to I_2),\ (I_2 \to I_1))$ | Order Effect Observed? |
   | :--- | :---: | :---: | :---: | :---: |
   | Regime A: Non-Disturbing $\mathrm{update}_2 = \mathrm{id}_X$ | $(0, 1)$ | $(0, 1)$ | $((0, 1),\ (0, 1))$ | **No** (mutually non-disturbing) |
   | Regime B: Cross-Channel $\mathrm{update}_2 = do_X$ | $(0, 1)$ | $(1, 1)$ | $((1, 1),\ (1, 1))$ | **Yes** (violates $\mathrm{read}_1 \circ \mathrm{update}_2 = \mathrm{read}_1$) |

   Under Regime B, the aligned joint readouts under the two execution orders satisfy:

   $$
   \big(\mathrm{read}_1(s_2),\ \mathrm{read}_2(\mathrm{update}_1(s_2))\big) = (0, 1) \neq (1, 1) = \big(\mathrm{read}_1(\mathrm{update}_2(s_2)),\ \mathrm{read}_2(s_2)\big),
   $$

   which by the contrapositive of Theorem [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence], clause (2) deductively certifies that $\mathrm{update}_2 \neq \mathrm{id}_X$.
:::

::: {.viz src="crucial-pairs" preset="carry" height="500"}
**Same macro reading, split by the intervention.** The violet arrow is the micro intervention $do_X(b, u) = (b \lor u, u)$, which sends only $s_2$ to $s_4$. With the macro reading after the intervention, $q(do_X(s))$, as the target, $s_1$ and $s_2$ share the frame $q = 0$ yet read $0$ and $1$ afterwards: the dashed magenta line between them is a carry pair, so $do_X$ does not close into a macro intervention on $q$ (item 3 of Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]).
:::

::: {.remark #rem-wp-ch05-s02-fisher-neyman-cartwright-pearl-scope title="Methodological Synthesis of Fisher, Cartwright, and Pearl"}
The theorems of this section reveal that R. A. Fisher's (1922) statistical sufficiency, Nancy Cartwright's (2011) analysis of external validity, and Judea Pearl and Elias Bareinboim's (2014) transportability calculus are governed by a single algebraic invariant: **kernel inclusion and zero-residual quotient descent**. Lossless data reduction requires the summary kernel to refine the target kernel ($\mathrm{ker}(q_C) \le \mathrm{ker}(T)$); valid cross-population or off-policy extrapolation requires the observed evidence kernel to refine the target-policy kernel ($\mathrm{offPolicyResidual} = \varnothing$); well-defined macro-interventions require the macro-readout kernel to remain forward-invariant under micro-interventions (no carry defects); and order-invariant multi-instrument measurement requires each instrument's state transition to preserve the other's readout fibers. Having completed our formal investigation of theoretical reason and scientific methodology, we turn in [Chapter 6](ch06-ethics-agency-and-political-philosophy.md) to practical reason, moral luck, rights, and political philosophy.
:::
