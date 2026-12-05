# 6.2 Mencius on Fate and Agency and Wang Chong's Lunheng: Opposite Optimal Decisions under Identical Predictions and Control Bounds

> *"Nothing happens that is not fate; one accepts calmly what is upright and proper. Therefore, one who knows fate does not stand beneath a precipitous wall. To die after exhausting the Way is proper fate (zhèngmìng); to die in fetters and shackles is not proper fate."* — *Mencius* (*Mengzi*, *Jin Xin I*, 7A.2)

In Section 6.1, we established the minimal sufficiency and equivalence-kernel boundaries of finite future prediction windows. We now confront the central philosophical question of classical Chinese thought on fate (*mìng*) and rational human agency: **given an objective predictive forecast or external situational constraint, how does prediction translate into rational action, and how should an agent draw the boundary of "proper fate" (*zhèngmìng*) between uncontrollable external contingency and controllable internal conduct?**

From Mencius's triad of knowing fate (*zhīmìng*), establishing fate (*lìmìng*), and proper fate (*zhèngmìng*) in *Mengzi* 7A.1–2, to Xunzi's *Discourse on Heaven* (*Tiānlùn*, "mastering the mandate of Heaven to employ it") and Wang Chong's systematic critique of fatalistic superstition in the *Lunheng* (*Balanced Discourses*), classical Chinese rationalism uncovered three rigorous mathematical structures governing prediction, evaluation, and control:

1. **Opposite Optimal Decisions under Identical Predictions and Decision Sufficiency without Full Prediction**: Why does even a $100\%$ accurate predictive distribution never force a unique fatalistic action? The **opposite optima under identical predictions theorems** (`same_prediction_opposite_unique_optima` and `arbitrary_prediction_opposite_unique_optima`) prove that for *any* predictive probability (PMF) interface, equipping two agents with distinct binary loss functions (such as Mencian moral righteousness *yì* versus opportunistic profit *lì*) yields **strictly opposite unique expected-loss minimizers** ($\{\mathrm{false}\}$ versus $\{\mathrm{true}\}$) at every state! Conversely, under a fixed loss scale, although any readout determining the predictive PMF suffices to determine the optimal action set (`prediction_law_sufficiency_implies_decision_sufficiency`), **determining the optimal action does not even require predicting the full payoff profile** (`decision_sufficiency_without_full_prediction`)—when a dominant action (such as upright self-cultivation) maximizes payoff across states whose numerical payoff profiles vary, a constant readout suffices for optimal decision-making.
2. **The Control Principle, Maximal Control-Compatible Evaluation Quotients, and Reflective Autonomy under External Prediction**: Mencius's distinction between dying after exhausting the Way (*zhèngmìng*) versus dying in fetters (*fēi zhèngmìng*), together with Wang Chong's separation of endogenous conduct (*cāoxíng*) from exogenous encounter (*zāoyù*), corresponds algebraically to **moral-luck descent** (`moral_luck_descent_iff`): an evaluation factors through the control readout if and only if no two states with identical control readouts receive distinct evaluations. When an evaluation readout $E$ contaminated by external luck coexists with a control readout $C$, the **maximal control-compatible evaluation theorem** (`maximal_control_compatible_evaluation`) proves that the quotient by the join of their kernel equivalences ($\ker(E) \vee \ker(C)$) is the finest effective evaluation factoring through both $E$ and $C$. Furthermore, the **external prediction and reflective autonomy compatibility theorem** (`external_prediction_compatible_with_reflective_autonomy`) proves that factoring an agent's internal reason readout through an external observation readout is fully compatible with action availability, internal normative approval, and stability under self-reflection.
3. **Optimal Binary Decision with Abstention, Safe-Compatible Partitions, Non-Existence of Remedies Outside the Winning Region, and Four-Way Uncertainty Independence**: In Mencius's prudential rule ("one who knows fate does not stand beneath a precipitous wall"), when a posterior probability $p \in [0, 1]$ falls inside the intermediate zone of ambiguity $(\lambda, 1 - \lambda)$ for an abstention cost $0 < \lambda < 1/2$, the unique optimal choice is **prudential abstention (`none`, suspending rash action)**, committing to a Boolean answer only at the high-confidence boundaries $p \le \lambda$ or $p \ge 1 - \lambda$ (`optimal_binary_answer_with_abstention`). Simultaneously, an observation alphabet of size $k$ supports a deterministic safe policy if and only if the state space admits a safe-compatible $k$-partition (`supports_deterministic_safe_policy_iff_safe_compatible_partition`), while outside the union of finite-horizon winning regions no bounded strategy can guarantee reaching the goal (`no_guaranteed_remedy_outside_winning_region`). Finally, epistemic, aleatoric, model, and normative uncertainties realize all $2^4 = 16$ Boolean truth profiles (`four_uncertainties_have_all_truth_profiles`), proving their complete logical independence.

---

## 6.2.1 Opposite Optima under Arbitrary Predictions and Decision Sufficiency without Full Prediction

The fundamental fallacy of fatalism is to conflate a predictive forecast interface $P(x)$ over future outcomes with the optimal action selection $a^*(x)$. In formal decision theory, expected loss depends jointly on the predictive distribution $P(x)$ and the agent's normative loss function $L(a, \omega)$. The four theorems below establish the exact bidirectional relationship between predictive sufficiency and optimal decision-making.

::: {.definition #def-xuan-ch06-s02-predictive-decision-and-control-compatible-evaluation title="Predictive PMF Interfaces, Maximal Control-Compatible Quotients, Binary Decision with Abstention, and Four-Way Uncertainty"}
(**MODEL**) In concept dynamics, measure-theoretic decision theory, and controlled dynamical systems, we define four core structures:

1. **Predictive PMF Interface and Expected-Loss Minimizer Set**: For a state space $X$, a measurable outcome space $\Omega$ with measurable singletons, and an action space $A$, a predictive interface $P : X \to \mathrm{PMF}(\Omega)$ assigns a probability mass function on $\Omega$ to each state $x \in X$; under a loss function $L : A \to \Omega \to \mathbb{R}$, the optimal action set $\mathrm{OptimalSet}(P, L, x) \subseteq A$ is the set of actions minimizing the expected-loss integral $\mathbb{E}_{\omega \sim P(x)}[L(a, \omega)]$.
2. **Control Descent and Maximal Control-Compatible Quotient Readout**: For effective (surjective) evaluation and control readouts $E : X \to V$ and $C : X \to U$, $E$ satisfies **moral-luck-free control descent** if $E$ factors through $C$ ($\ker(C) \subseteq \ker(E)$); in general, the quotient readout $Q_{\max} : X \to X / (\ker(E) \vee \ker(C))$ by the join of their equivalence kernels in the lattice of equivalence relations is the maximal control-compatible effective evaluation.
3. **Binary Bayesian Selector with Abstention (`preferredBinaryAction`)**: Given a posterior probability $p \in [0, 1]$ and an abstention cost $\lambda \in (0, 1/2)$, the action space is $\mathrm{Option}(\mathrm{Bool}) = \{\mathrm{some\ false},\, \mathrm{none},\, \mathrm{some\ true}\}$ (where $\mathrm{none}$ represents prudential abstention), and the selector chooses the option minimizing expected posterior risk.
4. **Safe-Compatible Partition (`SafeCompatiblePartition`) and Four-Way Uncertainty Profile**: For a legal-action map $\mathrm{legal} : X \to \mathcal{P}(A)$ and alphabet size $k \in \mathbb{N}$, a safe-compatible $k$-partition is a partition of $X$ into $k$ fibers each possessing a common legal action; the four-way uncertainty profile comprises the Boolean predicates for epistemic uncertainty (non-injective evidence), aleatoric uncertainty (multiple supported future outcomes under one state and action), model uncertainty (divergent predictions from compatible models), and normative uncertainty (reversed action preferences across competing value doctrines).
:::

This definition integrates predictive laws, normative loss functions, control quotients, and uncertainty taxonomy into a unified algebra of rational agency. We now state the four core decision-theoretic theorems.

::: {.theorem #thm-xuan-ch06-s02-opposite-optima-and-decision-sufficiency title="Opposite Unique Optima under Arbitrary Predictions, Prediction-Law Decision Sufficiency, and Decision Sufficiency without Full Prediction" lean="D5/S3/ConceptDynamics/Decision/SamePredictionOppositeOptima.same_prediction_opposite_unique_optima D5/S3/ConceptDynamics/Decision/ArbitraryPredictionOppositeOptima.arbitrary_prediction_opposite_unique_optima D5/S3/ConceptDynamics/Decision/PredictionLawDecisionSufficiency.prediction_law_sufficiency_implies_decision_sufficiency D5/S3/ConceptDynamics/DecisionValue/DecisionWithoutFullPrediction.decision_sufficiency_without_full_prediction"}
In the predictive decision and payoff-value modules, the following four theorems hold:

1. **Opposite Unique Optima under a Shared Prediction Interface (`same_prediction_opposite_unique_optima`)**: There exists a predictive PMF interface on Boolean states with a singleton outcome space and two loss functions on Boolean actions whose expected-loss minimizer sets at every state are $\{\mathrm{false}\}$ and $\{\mathrm{true}\}$, respectively.
2. **Opposite Unique Optima under Any Arbitrary Predictive PMF Interface (`arbitrary_prediction_opposite_unique_optima`)**: For *any* predictive PMF interface on an outcome type with measurable singletons, there exist two outcome-independent $0$–$1$ losses on Boolean actions that yield opposite unique Boolean minimizers $\{\mathrm{false}\}$ and $\{\mathrm{true}\}$ at all states under that same predictive interface.
3. **Prediction-Law Sufficiency Implies Decision Sufficiency (`prediction_law_sufficiency_implies_decision_sufficiency`)**: Given a fixed loss function and a measurable outcome type with measurable singletons, any readout that determines the predictive PMF also determines the profile of expected-loss integrals of the actions and the set of actions minimizing that profile.
4. **Decision Sufficiency without Full Payoff Prediction (`decision_sufficiency_without_full_prediction`)**: In the supplied two-state, two-action payoff table, a constant readout determines the set of payoff-maximizing actions in both states ($\mathrm{Refines}(\mathrm{optimalActions}, \mathrm{constantConcept})$), whereas the full payoff profile varies strictly between the two states ($\neg\mathrm{Refines}(\mathrm{fullPayoffProfile}, \mathrm{constantConcept})$).
:::

::: {.proof}
For parts 1 (`same_prediction_opposite_unique_optima`) and 2 (`arbitrary_prediction_opposite_unique_optima`), because every probability mass function $P(x)$ integrates the constant $1$ to $1$ and $0$ to $0$, defining the outcome-independent $0$–$1$ losses $L_1(a, \omega) := \mathbf{1}_{a = \mathrm{true}}$ and $L_2(a, \omega) := \mathbf{1}_{a = \mathrm{false}}$ gives expected losses $(0, 1)$ under $L_1$ (unique minimizer $\{\mathrm{false}\}$) and $(1, 0)$ under $L_2$ (unique minimizer $\{\mathrm{true}\}$) at every state $x$ for any predictive interface $P$. For part 3 (`prediction_law_sufficiency_implies_decision_sufficiency`), since the expected-loss integral profile and its argmin set depend on the state $x$ solely through the predictive PMF $P(x)$, any readout factoring $P$ automatically factors both the integral profile and the minimizer set by function composition. For part 4 (`decision_sufficiency_without_full_prediction`), direct evaluation of the two-state payoff table shows that both states share the same unique maximizing action (making the optimal action set constant and factorable through the constant concept), while the numerical payoff vectors differ between the two states. The full proof is checked by the Lean kernel.
:::

Together, these four clauses dismantle the fatalistic fallacy from both directions:

- **Why exact prediction never locks in action (clauses (1) and (2))**: Even when a prognostic or statistical model supplies a completely specified predictive law $P(x)$, two agents holding distinct normative loss scales arrive at opposite unique optimal actions at every state.
- **Why upright agency does not require omniscient prediction (clauses (3) and (4))**: Whenever a principled action (such as Mencius's "dwelling in benevolence and following righteousness" or Xunzi's "strengthening the root and moderating expenditure") dominates across states whose external payoff numbers fluctuate, the optimal action set $\mathrm{optimalActions}$ already factors through the constant readout without needing to predict the full payoff profile $\mathrm{fullPayoffProfile}$.

---

## 6.2.2 Mencius's Control Principle (*Zhèngmìng*), the Maximal Control-Compatible Quotient, and Reflective Autonomy

In *Mengzi* 7A.2, Mencius draws a sharp normative distinction: "To die after exhausting the Way is proper fate (*zhèngmìng*); to die in fetters and shackles is not proper fate." Likewise, Wang Chong's *Lunheng* separates endogenous moral conduct (*cāoxíng*, the agent's control readout $C$) from exogenous encounter (*zāoyù*, environmental noise). If a raw worldly evaluation $E$ mixes internal conduct with external fortune, what is the finest legitimate evaluation that respects the **Control Principle** (factoring through $C$)? And if an external observer or prognostic chart can predict an agent's decision, does external predictability negate the agent's internal **reflective autonomy**?

The theorem below resolves both questions: `maximal_control_compatible_evaluation` constructs the universal quotient readout by the join $\ker(E) \vee \ker(C)$ of the evaluation and control kernels, while `external_prediction_compatible_with_reflective_autonomy` proves that external factorability of an agent's reason readout is completely compatible with reason-driven action, availability, internal approval, and reflective invariance.

::: {.theorem #thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient title="Moral-Luck Descent Criterion, Maximal Control-Compatible Evaluation Quotient, and Reflective Autonomy under External Prediction" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/EffectiveMaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation D5/S3/ConceptDynamics/Agency/ExternalPredictionReflectiveAutonomy.external_prediction_compatible_with_reflective_autonomy"}
In the moral-luck descent and reflective-autonomy modules, the following three theorems hold:

1. **Moral-Luck Descent Criterion on Finite Types (`moral_luck_descent_iff`)**: For finite state, control, and evaluation types with inhabited states, an evaluation factors through the control readout if and only if no two states with identical control readouts have distinct evaluations.
2. **Universal Property of the Maximal Control-Compatible Evaluation (`maximal_control_compatible_evaluation`)**: For effective (surjective) evaluation and control readouts $E$ and $C$, the quotient readout by the join of their kernel equivalences ($\ker(E) \vee \ker(C)$) factors through both $E$ and $C$, and every effective readout that factors through both $E$ and $C$ also factors through this quotient.
3. **Compatibility of External Prediction with Reflective Autonomy (`external_prediction_compatible_with_reflective_autonomy`)**:

   - **External Factorization of Reason-Based Policies**: For any state, reason, external observation, and action types, if the internal reason readout $\mathrm{reason}$ factors through an external readout $\mathrm{external}$ ($\mathrm{Refines}(\mathrm{reason}, \mathrm{external})$), then there exists $\mathrm{factor} : \mathrm{External} \to \mathrm{Reason}$ such that $\mathrm{reason} = \mathrm{factor} \circ \mathrm{external}$ and every reason-based policy $\mathrm{policy} : \mathrm{Reason} \to \mathrm{Action}$ satisfies $\mathrm{policy} \circ \mathrm{reason} = (\mathrm{policy} \circ \mathrm{factor}) \circ \mathrm{external}$;
   - **Coexistence with Reflective Approval and Invariance**: On Boolean states, there exist readouts $\mathrm{reason}$ and $\mathrm{external}$, maps $\mathrm{factor}, \mathrm{policy}, \mathrm{action}$, an availability map $\mathrm{available}$, an approval relation $\mathrm{approves}$, a self-reflection map $\mathrm{reflect}$, and an actual state $\mathrm{actual}$ such that the action is simultaneously determined by internal reasons and predictable from the external readout, while satisfying action availability, internal approval, and reflective invariance ($\mathrm{action}(\mathrm{reflect}(\mathrm{actual})) = \mathrm{action}(\mathrm{actual})$ and $\mathrm{approves}(\mathrm{reflect}(\mathrm{actual}), \mathrm{action}(\mathrm{actual}))$).
:::

::: {.proof}
Part 1 (`moral_luck_descent_iff`) follows from the quotient factorization property on finite inhabited types. For part 2 (`maximal_control_compatible_evaluation`), in the complete lattice of equivalence relations on the state space, an effective readout $R$ factors through both $E$ and $C$ if and only if $\ker(E) \subseteq \ker(R)$ and $\ker(C) \subseteq \ker(R)$, which by the least-upper-bound property of the join is equivalent to $\ker(E) \vee \ker(C) \subseteq \ker(R)$—meaning that $R$ factors uniquely through the quotient by $\ker(E) \vee \ker(C)$. For part 3 (`external_prediction_compatible_with_reflective_autonomy`), associativity of function composition yields $\mathrm{policy} \circ (\mathrm{factor} \circ \mathrm{external}) = (\mathrm{policy} \circ \mathrm{factor}) \circ \mathrm{external}$, and an explicit Boolean witness verifies all seven conjunction clauses simultaneously. The full proof is checked by the Lean kernel.
:::

These three results resolve two classical philosophical objections to rational agency:

- **How to distill "proper fate" (*zhèngmìng*) from luck-contaminated outcomes (clauses (1) and (2))**: When a raw worldly evaluation $E$ separates virtuous agents who meet opposite external fortunes, the kernel join $\ker(E) \vee \ker(C)$ welds all states linked by identical control fibers into a single control-compatible equivalence class, yielding the finest evaluation that honors the Control Principle.
- **Why external predictability never negates reflective autonomy (clause (3))**: That an observer can predict a principled agent's response from external cues $\mathrm{external}$ does not bypass the agent's agency; rather, the prediction factors through the agent's own internal reasons $\mathrm{reason} = \mathrm{factor} \circ \mathrm{external}$ and remains invariant and self-approved under reflection $\mathrm{reflect}$.

Mencius also distinguishes two kinds of seeking: "Seek and you will get it, let go and you will lose it; here seeking helps getting, for what is sought lies within. Seek it by the right way, yet getting it depends on *Mìng*; here seeking does not help getting, for what is sought lies without." When does seeking not help getting? The theorem below gives a sufficient condition: if no action available now changes a certain concept readout, then the outcome computed from that concept is the same under every available action, and no other outcome can be reached by them.

::: {.theorem #thm-xuan-ch06-s02-invariant-concept-precludes-remedy title="Invariant Concepts Preclude Outcome Remedy" lean="D5/S3/ConceptDynamics/Control/InvariantConceptPrecludesOutcomeRemedy.invariant_concept_precludes_outcome_remedy"}
Let $\mathrm{allowed} \subseteq \mathrm{Action}$ be the set of available actions, $\mathrm{step} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ the action transition, $\mathrm{concept} : \mathrm{State} \to \mathrm{ConceptValue}$ a concept readout, $\mathrm{evaluate} : \mathrm{ConceptValue} \to \mathrm{Outcome}$ an outcome evaluation, and $\mathrm{actual} \in \mathrm{State}$ the actual state. If $\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$ for every $a \in \mathrm{allowed}$, then:

1. for every $a \in \mathrm{allowed}$, $\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$;
2. for every $\mathrm{desired} \neq \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$, there is no $a \in \mathrm{allowed}$ with $\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{desired}$.
:::

::: {.proof}
Clause 1 follows by applying $\mathrm{evaluate}$ to both sides of the hypothesis. For clause 2, suppose an available action $a$ reaches $\mathrm{desired}$; by clause 1 that outcome equals $\mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$, contradicting $\mathrm{desired} \neq \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$. The full proof is checked by the Lean kernel.
:::

On this reading, "what lies without" is a concept that every available action leaves unchanged, and *Mìng* is the outcome it determines; for such an outcome, however hard one seeks, one only obtains the value already there. Reading Mencius's *Mìng* as such an invariant is an interpretive model (`MODEL`); the theorem itself says only that an outcome fixed through a readout that available actions cannot affect cannot be remedied by those actions.

---

## 6.2.3 Prudential Abstention, Minimum Safe Observation Alphabets, Non-Existence of Remedies Outside the Winning Region, and Four-Way Uncertainty

How should a rational agent act when observations are ambiguous, when states lie beyond the finite-horizon winning region, or when different sources of uncertainty intermingle? The four theorems below provide exact answers for each regime.

::: {.theorem #thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties title="Optimal Binary Abstention Theorem, Safe-Compatible Partition Criterion, No Guaranteed Remedy Outside the Winning Region, and Four-Way Uncertainty Independence" lean="D5/S3/ConceptDynamics/DecisionValue/OptimalBinaryAbstention.optimal_binary_answer_with_abstention D5/S3/ConceptDynamics/Agency/MinimumSafeObservationAlphabet.supports_deterministic_safe_policy_iff_safe_compatible_partition D5/S3/ConceptDynamics/Control/NoGuaranteedRemedyOutsideWinningRegion.no_guaranteed_remedy_outside_winning_region D5/S3/ConceptDynamics/Uncertainty/FourWayIndependence.four_uncertainties_have_all_truth_profiles"}
In the decision-with-abstention, safe-observation alphabet, control winning-region, and uncertainty-taxonomy modules, the following four theorems hold:

1. **Three-Zone Law for Optimal Binary Decision with Abstention (`optimal_binary_answer_with_abstention`)**: For any posterior probability $p \in [0, 1]$ and abstention cost $\lambda \in (0, 1/2)$, the optimal selector `preferredBinaryAction` satisfies:

   - **Low-Probability Rejection**: If $p \le \lambda$, then $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{some\ false}$;
   - **Intermediate-Zone Prudential Abstention**: If $\lambda < p < 1 - \lambda$, then $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{none}$;
   - **High-Probability Acceptance**: If $1 - \lambda \le p$, then $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{some\ true}$.

2. **Minimum Safe Observation Alphabet via Safe-Compatible Partitions (`supports_deterministic_safe_policy_iff_safe_compatible_partition`)**: For any legal-action map $\mathrm{legal} : X \to \mathcal{P}(A)$ and alphabet size $k \in \mathbb{N}$, the existence of a surjective observation readout of size $k$ supporting a deterministic one-step safe policy is equivalent to the existence of a partition of size $k$ with a common legal action in each fiber:

   $$
   \mathrm{SupportsDeterministicSafePolicy}(\mathrm{legal}, k) \;\Longleftrightarrow\; \mathrm{SafeCompatiblePartition}(\mathrm{legal}, k).
   $$

3. **No Guaranteed Remedy Outside the Finite-Horizon Winning Region (`no_guaranteed_remedy_outside_winning_region`)**: For a control system $\mathrm{system}$ and goal set $\mathrm{goal} \subseteq \mathrm{State}$, if a state $s$ lies outside the union of all finite-horizon winning regions ($s \notin \bigcup_{n \in \mathbb{N}} \mathrm{winningRegion}(\mathrm{system}, \mathrm{goal}, n)$), then there exists no horizon $n$ with a bounded reachability strategy $\mathrm{BoundedReachStrategy}(\mathrm{system}, \mathrm{goal}, n, s)$, even when a counterfactual goal state $\mathrm{counterfactual} \in \mathrm{goal}$ is supplied.
4. **Realization of All Sixteen Truth Profiles of the Four Uncertainties (`four_uncertainties_have_all_truth_profiles`)**: For every four-bit Boolean truth profile $\mathrm{profile} : \mathrm{Fin}(4) \to \mathrm{Bool}$ (all $2^4 = 16$ profiles), the explicit finite Boolean construction realizes $\mathrm{epistemicUncertainty} \leftrightarrow \mathrm{profile}(0) = \mathrm{true}$, $\mathrm{aleatoricUncertainty} \leftrightarrow \mathrm{profile}(1) = \mathrm{true}$, $\mathrm{modelUncertainty} \leftrightarrow \mathrm{profile}(2) = \mathrm{true}$, and $\mathrm{normativeUncertainty} \leftrightarrow \mathrm{profile}(3) = \mathrm{true}$.
:::

::: {.proof}
For part 1 (`optimal_binary_answer_with_abstention`), comparing the posterior expected risks of $\mathrm{some\ false}$ (risk $p$), $\mathrm{none}$ (cost $\lambda$), and $\mathrm{some\ true}$ (risk $1 - p$) under $0 < \lambda < 1/2 < 1 - \lambda$ immediately partitions $[0, 1]$ into the three stated intervals. For part 2 (`supports_deterministic_safe_policy_iff_safe_compatible_partition`), a surjective readout onto $k$ symbols corresponds bijectively to a $k$-cell partition of $X$, and a deterministic policy $\pi$ assigns a valid action to each symbol if and only if each cell has a non-empty intersection of legal actions. For part 3 (`no_guaranteed_remedy_outside_winning_region`), since $\mathrm{winningRegion}(n)$ is characterized by the existence of a depth-$n$ bounded reachability strategy, exclusion from $\bigcup_n \mathrm{winningRegion}(n)$ directly rules out any bounded reachability strategy for every $n \in \mathbb{N}$ regardless of any counterfactual state in $\mathrm{goal}$. For part 4 (`four_uncertainties_have_all_truth_profiles`), the four uncertainty predicates are wired to orthogonal Boolean coordinates $\mathrm{profile}(0)$ through $\mathrm{profile}(3)$, realizing all $16$ truth combinations independently. The full proof is checked by the Lean kernel.
:::

Clause (2) of [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties] requires a legal action common to the whole fiber, not merely a legal action for each state. The difference is not pedantry: one who knows *Mìng* does not stand beneath a tottering wall precisely because he cannot tell whether it will fall, and so must choose an action that is safe in both cases. The theorem below gives the smallest counterexample showing that pointwise legality does not imply fiber safety.

::: {.theorem #thm-xuan-ch06-s02-epistemic-compulsion-witness title="Epistemic Compulsion Witness: Pointwise Legality Does Not Imply Fiber Safety" lean="D5/S3/ConceptDynamics/Decision/EpistemicCompulsionWitness.epistemic_compulsion_witness"}
There exist an observation readout $\mathrm{observation} : \mathrm{Bool} \to \mathrm{Unit}$, a legality relation $\mathrm{legal} : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Prop}$, and an observation value $z \in \mathrm{Unit}$ such that:

1. every state has at least one legal action: $\forall s,\; \exists a,\; \mathrm{legal}(s, a)$;
2. $\mathrm{legal}(s, a) \iff a = s$;
3. every state is observed as $z$;
4. no action is legal throughout the fiber $\{s \mid \mathrm{observation}(s) = z\}$: $\neg\,\exists a,\; \forall s,\; \mathrm{observation}(s) = z \to \mathrm{legal}(s, a)$.
:::

::: {.proof}
Take the constant observation $\mathrm{observation}(s) = ()$ and $\mathrm{legal}(s, a) :\iff a = s$. The first three clauses hold directly. If some action $a$ were legal on the whole fiber, then $a = \mathrm{false}$ and $a = \mathrm{true}$, a contradiction. The full proof is checked by the Lean kernel.
:::

The two states cannot be told apart by observation and their legal actions are exactly opposite, so the observer has no deterministic safe policy even though each state, taken alone, has a way forward. By clause (2) of [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties], the only remedy is to refine the observation so that the two states fall into different fibers.

---

## 6.2.4 Worked Audit: Mencian *Zhèngmìng* Quotient Extraction, Prudential Abstention Thresholds, and Four-Way Uncertainty Decoupling

In the worked example below, we compute the maximal control-compatible evaluation quotient $Q_{\max}$ for Mencius's concept of "proper fate" (*zhèngmìng*), evaluate the prudential abstention interval, and decouple the four independent dimensions of uncertainty.

::: {.example #ex-xuan-ch06-s02-zhengming-control-quotient-and-abstention-audit title="Hand Audit of Mencius's Zhengming Control Quotient, Prudential Abstention Thresholds, and Four-Way Uncertainty Decoupling"}
1. **Extracting the Maximal Control-Compatible Evaluation Quotient $Q_{\max}$ ("Proper Fate" *Zhèngmìng*)**:
   Consider a four-state life-history space $X = \{x_1\text{ (upright and prosperous)},\, x_2\text{ (upright and impoverished)},\, x_3\text{ (dutiful and slandered)},\, x_4\text{ (criminal and fettered)}\}$.

   - **Agent Control Readout $C$ (internal conduct)**: Partitions $X$ into three control fibers $\ker(C) = \bigl\{\{x_1, x_2\}\text{ (virtuous integrity)},\, \{x_3\}\text{ (blameless duty)},\, \{x_4\}\text{ (reckless transgression)}\bigr\}$.
   - **Raw Worldly Evaluation $E$ (contaminated by external luck)**: Assigns "honored" to $x_1$, "afflicted" to $\{x_2, x_3\}$, and "disgraced in fetters" to $x_4$, yielding $\ker(E) = \bigl\{\{x_1\},\, \{x_2, x_3\},\, \{x_4\}\bigr\}$.
   - Because $x_1$ and $x_2$ share the same control fiber $\{x_1, x_2\}$ under $C$ yet receive distinct worldly evaluations under $E$, $\ker(C) \not\subseteq \ker(E)$ and $E$ fails moral-luck descent. Applying [@thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient], clause (2), we take the join (transitive closure) of $\ker(E)$ and $\ker(C)$: since $x_1 \sim_C x_2$ and $x_2 \sim_E x_3$, the first three states merge into a single equivalence class:

     $$
     \ker(Q_{\max}) = \ker(E) \vee \ker(C) = \bigl\{\{x_1,\, x_2,\, x_3\}\text{ (Proper Fate }\mathit{zh\grave{e}ngm\grave{\imath}ng}\text{: exhausting the Way)},\; \{x_4\}\text{ (Non-Proper Fate: dying in fetters)}\bigr\}.
     $$

     This quotient $Q_{\max}$ is the exact mathematical realization of Mencius's dichotomy in *Mengzi* 7A.2: it strips away the uncontrollable external luck separating $x_1, x_2, x_3$ while preserving the finest distinction compatible with both moral control $C$ and evaluation $E$.

2. **Prudential Abstention Interval Audit**:
   By [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties], clause (1), if committing a wrong binary move (advancing into collapse or retreating from a vital opportunity) incurs unit loss $1$, while pausing to gather further reconnaissance (abstention `none`) costs $\lambda = 0.25 \in (0, 0.5)$, then:

   - For posterior safety probability $p \le 0.25$, expected risk is minimized by $\mathrm{some\ false}$ (decisive refusal);
   - For ambiguous posterior $0.25 < p < 0.75$ (e.g., an even $50\%$ forecast $p = 0.5$), both binary commitments incur expected loss $0.5 > 0.25$, so the unique optimal action is $\mathrm{none}$ (prudential abstention);
   - For high confidence $p \ge 0.75$, expected risk is minimized by $\mathrm{some\ true}$ (decisive commitment).

3. **Orthogonal Taxonomy of the Four Uncertainties in Classical Prognostication**:
   By [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties], clause (4), the four dimensions of uncertainty vary independently across all $16$ profiles:

   | Uncertainty Dimension | Formal Mathematical Predicate | Classical Prognostic & Philosophical Counterpart | Rational Resolution Mechanism |
   | :--- | :--- | :--- | :--- |
   | **Epistemic** | Non-injective evidence ($\neg\mathrm{Injective}(\mathrm{evidence})$) | Incomplete situational observation or coarse chart | Refine observation readout ($\ker(D)$) |
   | **Aleatoric** | Multiple outcomes in $\mathrm{futureSupport}(s, a)$ | Wang Chong's exogenous stochastic encounter (*ǒuhuì*) | Robust multi-step safe policies |
   | **Model** | Compatible models $m_1 \neq m_2$ diverge on target | Competing divinatory schools or calendar parameters | Empirical testing (Mozi's Three Standards) |
   | **Normative** | Doctrines $d_1 \neq d_2$ reverse preference $u \succ v$ | Mencian righteousness (*yì*) vs. opportunistic profit (*lì*) | Agent's autonomous normative loss choice $L$ |
:::

::: {.remark #rem-xuan-ch06-s02-mencius-xunzi-wangchong-and-control-agency title="Historical Notes: Xunzi's Mastery of Nature, Wang Chong's Critique of Superstition, and the Modern Control Principle"}
At the zenith of classical Chinese rationalism, *Mengzi* 7A.1–3 established the internal control boundary of moral agency, while Xunzi's *Discourse on Heaven* (*Tiānlùn*) decoupled nature's invariant regularity ("Heaven's course is constant; it does not prevail because of Yao nor perish because of Jie") from human governance ("Instead of exalting Heaven and contemplating it, why not husband its creatures and regulate them? Instead of obeying Heaven and singing its praises, why not master the mandate of Heaven and employ it?"). In the Eastern Han, Wang Chong's *Lunheng* (*Minglu*, *Qishou*, *Ouhui*, *Bushi*, and *Biansui*) marshaled empirical counterexamples against popular day-selection and spirit-curse superstitions, demonstrating that divinatory signs are at best coarse situational indicators while human fortune arises from the interaction of endogenous conduct (*cāoxíng*) and exogenous chance (*ǒuhuì*). Theorems [@thm-xuan-ch06-s02-opposite-optima-and-decision-sufficiency], [@thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient], and [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties] give this classical rationalist tradition its definitive formal expression: predictions never supersede normative choice, control-compatible quotients rigorously factor out moral luck, and rational agency operates by recognizing winning-region boundaries and distinguishing the four independent axes of uncertainty.
:::
