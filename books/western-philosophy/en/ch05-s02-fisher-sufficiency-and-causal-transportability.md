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

Sufficiency answers the question "does compression lose information?" Its dual is "can collecting more information hurt?" Rudolf Carnap's (1947) principle of total evidence asks a rational agent to use all available evidence, and I. J. Good (1967) gave it a decision-theoretic rationale: free information that can be ignored never lowers the optimal expected value. David Blackwell's (1953) comparison of experiments adds that a finer experiment is at least as valuable for every decision problem.

::: {.theorem #thm-wp-ch05-s02-good-total-evidence-and-refinement-value title="Good's Theorem on the Nonnegative Value of Free Information and the Value Monotonicity of Readout Refinement" lean="D5/S3/ConceptDynamics/DecisionValue/FreeInformationValue.free_ignorable_information_value_nonnegative D5/S3/ConceptDynamics/DecisionValue/InformationValueMonotonicity.free_information_refinement_value_monotone"}
Let $X$ be a type of states, $A$ a type of actions, $u : X \to A \to \mathbb{R}$ a utility, and $\mathbb{E}$ an expectation functional sending each payoff function $X \to \mathbb{R}$ to a real number (linearity is not required). For an evidence readout $o : X \to \mathrm{Ev}$, a post-observation world map $w : \mathrm{Ev} \to X \to X$, an information cost $c$, and a policy $\pi : \mathrm{Ev} \to A$, write the informed value $V(\pi) := \mathbb{E}\big(\lambda x.\, u(w(o(x), x), \pi(o(x)))\big) - c$ and the uninformed value of an action $a$ as $V_0(a) := \mathbb{E}(\lambda x.\, u(x, a))$. Call a policy **admissible** if it belongs to the set of candidate policies and selects, under every piece of evidence, an action available under that evidence.

1. **Good's theorem** (`free_ignorable_information_value_nonnegative`): Assume (i) $c = 0$; (ii) observation does not change the world: $w(\mathrm{ev}, x) = x$; (iii) for every action $a$ available before observation, the constant policy $\lambda\_.\, a$ is a candidate policy; (iv) under every piece of evidence, the set of available actions contains the set available before observation. If $v_0$ is the maximum of $V_0$ over the actions available before observation, and $v$ is the maximum of $V$ over admissible policies, then $v_0 \le v$.
2. **Value monotonicity of refinement** (`free_information_refinement_value_monotone`): Assume that the information of a fine readout $o_{\mathrm{fine}}$ is free and does not change the world, and that there is a map $\mathrm{forget}$ with $o_{\mathrm{coarse}} = \mathrm{forget} \circ o_{\mathrm{fine}}$ such that the actions available under each fine piece of evidence $\mathrm{ev}$ are exactly those available under the coarse evidence $\mathrm{forget}(\mathrm{ev})$, and $\pi \circ \mathrm{forget}$ is a candidate fine policy for every candidate coarse policy $\pi$. If $v_{\mathrm{coarse}}$ is the optimal value of admissible policies under the coarse readout (with zero cost and an unchanged world) and $v_{\mathrm{fine}}$ is the optimal value of admissible policies under the fine readout, then $v_{\mathrm{coarse}} \le v_{\mathrm{fine}}$.
:::

::: {.proof}
For Clause 1, take an action $a$ attaining $v_0$: the constant policy $\lambda\_.\, a$ is admissible, and under (i) and (ii) its informed value is exactly $V_0(a) = v_0$, so $v_0 \le v$. Clause 2 is analogous: take a coarse policy $\pi$ attaining $v_{\mathrm{coarse}}$; then $\pi \circ \mathrm{forget}$ is an admissible fine policy, and since $o_{\mathrm{coarse}} = \mathrm{forget} \circ o_{\mathrm{fine}}$ while the information is free and leaves the world unchanged, its value equals that of $\pi$, so $v_{\mathrm{coarse}} \le v_{\mathrm{fine}}$. Neither argument uses linearity of the expectation functional. The full proof is checked by the Lean kernel.
:::

Both proofs rest on a single imitation argument: the better-informed party can always ignore the new information and copy the choice of the less-informed party. That is why none of the premises can be dropped. If information has a cost, if observation changes the world (compare the measurement disturbance of Section 5.2.3), or if some actions become unavailable once the information is known, the value of information can be negative. The result also contrasts with Theorem [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient]: sufficient compression loses no value for a given target, while refinement monotonicity loses no value for any decision problem. In the finite case Blackwell turned this monotonicity into a complete characterization: one experiment is never worse than another for any decision problem exactly when the other can be simulated from it by stochastic post-processing.

::: {.theorem #thm-wp-ch05-s02-finite-blackwell-comparison title="Blackwell's Comparison of Finite Experiments" lean="D5/S3/Estimation/DecisionRisk/FiniteBayesRiskDominanceCriterion.finite_bayes_risk_dominance_iff_postprocessing"}
Let the state type $\Theta$ be finite and nonempty, and let the observation types $S, T$ be finite. Call $K : U \to V \to \mathbb{R}$ a **row-stochastic kernel** if its entries are nonnegative and every row sums to $1$. Let the source experiment $P : \Theta \to S \to \mathbb{R}$ and the target experiment $Q : \Theta \to T \to \mathbb{R}$ be row-stochastic kernels. For a finite action type $A$, a prior $\pi : \Theta \to \mathbb{R}$, a loss $\ell : \Theta \to A \to \mathbb{R}$ and a row-stochastic decision rule $\delta : S \to A \to \mathbb{R}$, write the Bayes cost

$$
R_{\pi,\ell}(P, \delta) = \sum_{\theta \in \Theta} \pi(\theta) \sum_{a \in A} \Big(\sum_{s \in S} P(\theta, s)\,\delta(s, a)\Big)\,\ell(\theta, a).
$$

Then the following are equivalent:

1. there is a row-stochastic kernel $M : S \to T \to \mathbb{R}$ with $Q(\theta, t) = \sum_{s \in S} P(\theta, s)\,M(s, t)$ for all $\theta, t$;
2. for every finite action type $A$, every prior $\pi$ that is nonnegative and sums to $1$, and every real-valued loss $\ell$,

   $$
   \inf_{\delta} R_{\pi,\ell}(P, \delta) \le \inf_{\delta'} R_{\pi,\ell}(Q, \delta'),
   $$

   where $\delta$ and $\delta'$ range over the row-stochastic decision rules $S \to A$ and $T \to A$.
:::

::: {.proof}
From 1 to 2 is again the imitation argument: composing any decision rule $\delta'$ for the target experiment with the simulator $M$ gives the source decision rule $(s, a) \mapsto \sum_t M(s, t)\,\delta'(t, a)$ with the same Bayes cost, so the source's minimal cost is at most the target's. From 2 to 1 is by contradiction. If $Q$ cannot be simulated from $P$, the simulated experiments $\theta \mapsto \sum_s P(\theta, s)\,M(s, \cdot)$ form a compact convex set in a finite-dimensional space (the row-stochastic kernels form a product of simplices, and its linear image stays compact and convex), and $Q$ lies outside it. The geometric Hahn–Banach theorem yields a linear functional that strictly separates $Q$ from this set. Taking the action type $A = T$, the uniform prior and a loss built from the functional's coefficients, the target experiment with the identity decision rule costs strictly less than every decision rule for the source, contradicting 2. The full proof is checked by the Lean kernel.
:::

## 5.2.2 Cartwright-Pearl Transportability, Off-Policy Residuals, and Measurement Order Independence

We now address Nancy Cartwright's (2011) external validity challenge and Judea Pearl and Elias Bareinboim's (2014) transportability problem: when can causal or predictive knowledge acquired under a source population, a behavioral logging policy, or a microscopic intervention model be transferred without distortion to a target population, a novel target policy, or a macroscopic state description? And when multiple measurement instruments are applied sequentially, how do we tell whether instrument-induced state updates create order artefacts?

Before turning to external validity, we must settle where the internal validity of a randomized controlled trial comes from. Fisher (1925, 1935) argued for randomly assigning treatments, and his reason can be stated exactly in the language of potential outcomes: randomization makes the treatment variable independent of the whole potential-outcome process, so the outcome distribution observed within a treatment group equals the outcome distribution that would result from imposing that treatment on everyone.

::: {.theorem #thm-wp-ch05-s02-fisher-randomization-bridge-and-necessity title="Fisher's Randomization Bridge and the Necessity of Its Two Premises" lean="D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.randomization_bridge D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.positive_treatment_probability_is_necessary D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.random_assignment_is_necessary"}
Let $(U, \mu)$ be a measure space, $T : U \to X$ a treatment variable (with measurable singletons in $X$), and $Y : U \to X \to Y'$ a potential-outcome process ($Y(u, x)$ is the outcome of unit $u$ under treatment $x$). Write the factual outcome as $Y_{\mathrm{obs}}(u) := Y(u, T(u))$; the **conditional outcome law** $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = x)$ is the pushforward along $Y_{\mathrm{obs}}$ of $\mu$ conditioned on the event $\{T = x\}$; the **potential-outcome law** $\mathrm{Law}(Y(\cdot, x))$ is the pushforward of $\mu$ along $u \mapsto Y(u, x)$; and since the outcome under the perfect intervention $do(x)$ is $Y(\cdot, x)$, the **interventional outcome law** $\mathrm{Law}(Y \mid do(x))$ is the same pushforward.

1. **Randomization bridge** (`randomization_bridge`): If $\mu$ is a finite measure, $T$ and $Y$ are measurable, $T$ is independent of $Y$ (random assignment), and $\mu(T = x) > 0$ (positivity), then

   $$\mathrm{Law}(Y_{\mathrm{obs}} \mid T = x) = \mathrm{Law}(Y(\cdot, x)) = \mathrm{Law}(Y \mid do(x)).$$

2. **Positivity cannot be dropped** (`positive_treatment_probability_is_necessary`): With the uniform distribution on $U = \mathrm{Bool}$, the constant treatment $T \equiv \mathrm{false}$, and the constant outcome $Y \equiv \mathrm{false}$, random assignment holds and $\mu(T = \mathrm{true}) = 0$, yet $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = \mathrm{true}) \neq \mathrm{Law}(Y(\cdot, \mathrm{true}))$.
3. **Random assignment cannot be dropped** (`random_assignment_is_necessary`): With the uniform distribution on $U = \mathrm{Bool}$, $T(u) := u$, and $Y(u, x) := u$, the maps $T$ and $Y$ are measurable and $\mu(T = \mathrm{true}) > 0$, random assignment fails, and $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = \mathrm{true}) \neq \mathrm{Law}(Y(\cdot, \mathrm{true}))$.
:::

::: {.proof}
For Clause 1: on the event $\{T = x\}$ the factual outcome coincides with the potential outcome $Y(\cdot, x)$, so the conditional outcome law is the conditional law of $Y(\cdot, x)$ given $T = x$; random assignment makes $T$ independent of $Y(\cdot, x)$, and together with positivity this conditional law equals the unconditional one; the interventional outcome law equals the potential-outcome law by definition. For Clause 2: $\{T = \mathrm{true}\}$ is a null set, so the conditional outcome law has total mass $0$, while the potential-outcome law has total mass $1$. For Clause 3: $T = \mathrm{true}$ forces $u = \mathrm{true}$, so the conditional outcome law is concentrated on $\mathrm{true}$, while $Y(\cdot, \mathrm{true}) = u$ is uniformly distributed on $\mathrm{Bool}$. The full proof is checked by the Lean kernel.
:::

Clause 1 is the exact content of Fisher's randomization argument: it lifts first-rung "observed differences between groups" to second-rung "interventional effects," and Clauses 2 and 3 show that neither random assignment nor positivity can be removed. But the bridge only connects observation and intervention **within one population**: $\mu$ is the distribution of the source population, and the theorem says nothing about any target population. This is exactly where Cartwright's critique bites: internal validity does not imply external validity.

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

::: {.remark #rem-wp-ch05-s02-fisher-neyman-cartwright-pearl-scope title="Methodological Synthesis of Fisher, Cartwright, and Pearl"}
The theorems of this section reveal that R. A. Fisher's (1922) statistical sufficiency, Nancy Cartwright's (2011) analysis of external validity, and Judea Pearl and Elias Bareinboim's (2014) transportability calculus are governed by a single algebraic invariant: **kernel inclusion and zero-residual quotient descent**. Lossless data reduction requires the summary kernel to refine the target kernel ($\mathrm{ker}(q_C) \le \mathrm{ker}(T)$); valid cross-population or off-policy extrapolation requires the observed evidence kernel to refine the target-policy kernel ($\mathrm{offPolicyResidual} = \varnothing$); well-defined macro-interventions require the macro-readout kernel to remain forward-invariant under micro-interventions (no carry defects); and order-invariant multi-instrument measurement requires each instrument's state transition to preserve the other's readout fibers. Two further theorems supply premises outside this core: Good's theorem shows that free, ignorable information never lowers decision value, and Fisher's randomization bridge shows that internal validity comes from the independence of treatment and potential outcomes. Having completed our formal investigation of theoretical reason and scientific methodology, we turn in [Chapter 6](ch06-ethics-agency-and-political-philosophy.md) to practical reason, moral luck, rights, and political philosophy.
:::
