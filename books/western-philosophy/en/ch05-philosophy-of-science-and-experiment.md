# Chapter 5 Philosophy of Science and Experiment: Crucial Experiments, Underdetermination, Sufficiency, and External Transportability

In [Chapter 4](ch04-metaphysics-identity-and-causation.md), we established concept-relative identity, operational indistinguishability kernels, and Pearl's three-level causal hierarchy of observation, intervention, and counterfactuals. When scientists enter the laboratory to adjudicate among competing explanatory hypotheses using finitely many observations and interventions, the metaphysical hierarchy of causation becomes the four central problems of the **philosophy of science**:

- First, how can Francis Bacon's and Robert Hooke's ideal of a "crucial experiment" (*experimentum crucis*) be reconciled with Pierre Duhem's and W. V. O. Quine's holistic underdetermination of theory by evidence?
- Second, what exact mathematical gap separates exact-law identifiability from finite-sample estimability in Karl Popper's falsificationism and David Hume's problem of induction?
- Third, how do David Blackwell's comparison of experiments, sequential adaptive stopping, and R. A. Fisher and Jerzy Neyman's sufficient statistics govern experimental design and lossless data reduction?
- Fourth, under what conditions can a causal conclusion established inside an experimental study be transported to an external target population (Nancy Cartwright's problem of external validity)?

This chapter resolves these four questions through two machine-checked theorem packages and an explicit hand calculation of a three-model crucial experimental suite with sequential early stopping. Following this chapter-level overview, two specialized subchapters develop the full formal theory:

- In [5.1 Duhem-Quine Underdetermination, Observational Equivalence Kernels, and Crucial Test Criteria](ch05-s01-duhem-quine-underdetermination-and-crucial-tests.md), we establish empirical quotient descent across observational equivalence classes (Theorem [@thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability]), the evidence-relative crucial cover criterion and logarithmic output capacity bounds for finite experimental families (Theorem [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity]), and the structural underdetermination of complete Boolean counterfactual tables across all single-world interventions (Theorem [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability]);
- In [5.2 Fisher Sufficient Statistics, Lossless Compression, and Cross-Population Transportability](ch05-s02-fisher-sufficiency-and-causal-transportability.md), we prove universal sufficiency factorization, the target-relativity triad, and minimal prediction belief quotients (Theorem [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient]), characterize cross-population transportability, off-policy residual emptiness, and macro-intervention carry defects (Theorem [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]), and derive measurement order independence under mutual non-disturbance (Theorem [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence]).

## 5.1 Bacon's Crossroads, Duhem–Quine Underdetermination, and the Finite-Sample Inductive Gap

In Book II, Aphorism 36 of the *Novum Organum* (1620), Francis Bacon introduced "instances of the crossroads" (*instantiae crucis*)—tests placed at a fork where nature must declare in favor of one competing explanation and against another. Robert Hooke (*Micrographia*, 1665, Observation IX) and Isaac Newton (in his optical prism experiments) popularized the term *experimentum crucis*. Against this optimism, Pierre Duhem (*The Aim and Structure of Physical Theory*, 1906) and W. V. O. Quine ("Two Dogmas of Empiricism," 1951) argued that empirical predictions depend on a web of auxiliary assumptions: when each element $x \in X$ of the model space represents a complete "core theory plus auxiliary bundle," any two states $x, y \in X$ that yield identical outcomes across all performed experiments ($\forall u \in S,\ \mathrm{experiment}(u,x) = \mathrm{experiment}(u,y)$) while disagreeing on the scientific target ($\mathrm{target}(x) \neq \mathrm{target}(y)$) witness holistic underdetermination.

Our first theorem package unifies Baconian crucial testing and Duhem–Quine underdetermination via **kernel inclusion and pairwise separation coverage**:

1. On an inhabited model class $X$, a target quantity $\mathrm{target} : X \to Y$ is identifiable from an experimental family if and only if the joint experimental equality kernel is contained in the target equality kernel:

   $$
   \mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target}).
   $$

2. Crucially, on a finite model class $\mathrm{Fin}\,n$, science does not require a single all-powerful test that separates every model pair by itself: a finite suite $\mathrm{selected}$ is jointly crucial for $\mathrm{target}$ relative to baseline evidence if and only if the union of the pairwise separation sets of the selected tests covers every unordered model pair that agrees on the baseline and disagrees on the target (`finite_experiment_cover_criterion`), even if disagreements over irrelevant auxiliary coordinates remain unresolved.
3. Conversely, adjoining a new experimental protocol strictly refines the current equivalence kernel if and only if it separates at least one pair of models inside a single current readout fiber (`protocol_innovation_iff_separates_current_fiber`).

::: {.viz src="crucial-pairs" preset="paircover" height="500"}
**Each experiment leaves a pair; together they cover all three.** The models $0, 1, 2$ share their baseline reading and the target is the model itself, so the three lines are the three pairs to be parted. `changeX` cuts $\{0, 1\}$ and $\{1, 2\}$ and leaves only the dashed magenta $\{0, 2\}$; once `changeY` is added all three lines turn cyan, each labelled with the experiments that cut it, and dropping either experiment leaves a pair open (item 2 of Theorem [@thm-wphil-ch05-underdetermination-crucial-suite-and-induction], item 1 of Theorem [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability]).
:::

Going deeper, our formalization exposes the sharp boundary between **exact-law identifiability** and **finite-sample estimability**. Even when two Boolean states induce mutually singular probability measures on completed infinite observation streams ($\mathrm{stateLaw}(\mathrm{false}) \perp_m \mathrm{stateLaw}(\mathrm{true})$)—so that the state is completely identifiable from the exact infinite-horizon law—their pushforward distributions on every finite transcript prefix of length $m \in \mathbb{N}$ can be mutually absolutely continuous ($\ll$), sharing the exact same null sets (`finite_prefix_infinite_completion_separation`).

Consequently, no fixed positive finite sample size admits an estimator that recovers the state with zero error almost surely (`identifiable_not_finite_sample_accurate`). This probabilistic boundary pairs directly with the qualitative core of Hume's problem of induction (`hume_inductive_core`): a finite past readout that merges two distinct states cannot by itself force a unique future prediction law, whereas any prediction map that factors through the history readout descends uniquely to the realized history image.

::: {#def-wphil-ch05-identifiability-and-pair-cover .definition title="Joint Experimental Kernels, Pairwise Target Covers, Sufficiency, and Transport Defect Relations"}
Let $X$ be a nonempty model or state space, let $S$ be an index type of candidate experiments, let $\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$ be an indexed family of experimental readouts, and let $\mathrm{target} : X \to Y$ be a scientific target query.

1. **Joint Readout and Equality Kernels**: Define the joint experimental readout $\mathrm{jointReadout}(\mathrm{experiment})(x) := \lambda u.\,\mathrm{experiment}(u, x)$, its equality kernel $\mathrm{jointKernel}(\mathrm{experiment}) := \{(x,y) \in X \times X \mid \forall u,\ \mathrm{experiment}(u,x) = \mathrm{experiment}(u,y)\}$, and the target equality kernel $\mathrm{targetKernel}(\mathrm{target}) := \{(x,y) \in X \times X \mid \mathrm{target}(x) = \mathrm{target}(y)\}$.
2. **Baseline-Unresolved Target-Disagreement Pairs and Separation Sets**: Given a baseline evidence map $\mathrm{baseline} : \mathrm{Fin}\,n \to \mathrm{Evidence}$, define the set of unresolved disagreement pairs:

   $$
   \mathcal{U}_{\mathrm{base},\mathrm{target}} := \{\{i, j\} \in \mathrm{Sym2}(\mathrm{Fin}\,n) \mid \mathrm{baseline}(i) = \mathrm{baseline}(j) \land \mathrm{target}(i) \neq \mathrm{target}(j)\},
   $$

   and for each candidate experiment $e$, its pairwise separation set $\mathcal{S}_e := \{\{i, j\} \in \mathcal{U}_{\mathrm{base},\mathrm{target}} \mid \mathrm{readout}(e, i) \neq \mathrm{readout}(e, j)\}$.
3. **Target-Relative Sufficiency and Transport Defect Relation**: A summary readout $q_C : X \to B$ is **sufficient** for a target $T : X \to Y$ if the canonical target readout $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{TargetImage}(T)$ factors through $q_C$, written $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C)$. For cross-population transport with evidence map $\mathrm{evidence} : \mathrm{Model} \to \mathrm{Evidence}$ and target query $\mathrm{target} : \mathrm{Model} \to \mathrm{Target}$, the **transport defect relation** is:

   $$
   \mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) := \{(m_1, m_2) \in \mathrm{Model}^2 \mid \mathrm{evidence}(m_1) = \mathrm{evidence}(m_2) \land \mathrm{target}(m_1) \neq \mathrm{target}(m_2)\}.
   $$
:::

::: {#thm-wphil-ch05-underdetermination-crucial-suite-and-induction .theorem lean="D5/S3/ConceptDynamics/Experiment/ExperimentIdentifiability.identifiable_tfae D5/S3/ConceptDynamics/Experiment/FiniteExperimentCoverCriterion.finite_experiment_cover_criterion D5/S3/ConceptDynamics/ExperimentBoundary/ProtocolInnovationCriterion.protocol_innovation_iff_separates_current_fiber D5/S3/ConceptDynamics/ExperimentBoundary/FinitePrefixInfiniteCompletionSeparation.finite_prefix_infinite_completion_separation D5/S3/ConceptDynamics/Identifiability/IdentifiabilityEstimabilityComputation.identifiable_not_finite_sample_accurate D5/S3/ConceptDynamics/Refinement/HumeInductiveCore.hume_inductive_core" title="Experimental Identifiability TFAE, Crucial Suite Pair Cover, Protocol Innovation, and Finite-Sample Inductive Boundaries"}
For experimental identifiability, crucial test suites, stochastic prefix separation, and Humean induction, the following six propositions hold:

1. **Three-Way Equivalence for Experimental Identifiability (`identifiable_tfae`)**: On a nonempty model class $X$, the following are equivalent: (i) there exists $\mathrm{factor} : (\forall u,\ \mathrm{Response}(u)) \to Y$ such that $\mathrm{target} = \mathrm{factor} \circ \mathrm{jointReadout}(\mathrm{experiment})$; (ii) $\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$; (iii) for all $x, y \in X$, agreement on every experiment in the family implies $\mathrm{target}(x) = \mathrm{target}(y)$.
2. **Pairwise Cover Criterion for Finite Crucial Experimental Suites (`finite_experiment_cover_criterion`)**: On a finite model class $\mathrm{Fin}\,n$, the baseline evidence paired with the joint readout of a finite subset $\mathrm{selected}$ uniquely determines $\mathrm{target}$ if and only if the separation sets of the selected experiments cover all baseline-unresolved target-disagreement pairs:

   $$
   \mathcal{U}_{\mathrm{base},\mathrm{target}} = \bigcup_{e \in \mathrm{selected}} \mathcal{S}_e.
   $$

3. **Fiber-Separation Criterion for Protocol Innovation (`protocol_innovation_iff_separates_current_fiber`)**: Adjoining a new experimental protocol law $\mathrm{protocolLaw}$ strictly shrinks the equality kernel of the current readout ($\mathrm{ker}(\mathrm{conceptJoin}(\mathrm{current}, \mathrm{protocolLaw})) \subset \mathrm{ker}(\mathrm{current})$) if and only if there exist $x, y \in X$ such that $\mathrm{current}(x) = \mathrm{current}(y)$ and $\mathrm{protocolLaw}(x) \neq \mathrm{protocolLaw}(y)$.
4. **Mutual Absolute Continuity on Finite Prefixes versus Mutual Singularity at Infinite Completion (`finite_prefix_infinite_completion_separation`)**: There exists a two-state stochastic law $\mathrm{stateLaw}$ whose finite-prefix laws at every length $m \in \mathbb{N}$ are mutually absolutely continuous ($\mathrm{map}(\mathrm{finiteTranscript}(m), \mathrm{stateLaw}(\mathrm{false})) \ll \mathrm{map}(\mathrm{finiteTranscript}(m), \mathrm{stateLaw}(\mathrm{true}))$ and vice versa), whereas the completed infinite-stream laws are mutually singular ($\mathrm{stateLaw}(\mathrm{false}) \perp_m \mathrm{stateLaw}(\mathrm{true})$).
5. **Exact-Law Identifiability without Finite-Sample Zero-Error Estimability (`identifiable_not_finite_sample_accurate`)**: The Boolean identity target is identifiable from the exact infinite-stream distribution $\mathrm{stateLaw}$ ($\mathrm{Identifiable}$), yet not zero-error estimable at any finite transcript length ($\neg\mathrm{Estimable}$).
6. **Hume's Inductive Core (`hume_inductive_core`)**: The constant finite-past readout $\mathrm{constantPast} : \mathrm{Bool} \to \mathrm{Unit}$ assigns equal past records to $\mathrm{false}$ and $\mathrm{true}$ while $\mathrm{identityFuture}$ distinguishes them, so $\mathrm{identityFuture}$ does not factor through the realized past image; conversely, whenever a prediction map $\mathrm{predict}$ factors through $\mathrm{history}$ ($\mathrm{FactorsThrough}$), it refines the realized-history image map $\mathrm{rangeFactorization}(\mathrm{history})$.
:::

::: proof
Item 1 follows by quotient factorization on the image of $\mathrm{jointReadout}$ extended by an arbitrary element of $Y$ outside the image. Item 2 rewrites the universal implication $\forall i, j,\ (\mathrm{baseline}(i), \mathrm{joint}(i)) = (\mathrm{baseline}(j), \mathrm{joint}(j)) \implies \mathrm{target}(i) = \mathrm{target}(j)$ into its contrapositive over unordered pairs in $\mathrm{Sym2}(\mathrm{Fin}\,n)$. Item 3 unfolds strict inclusion of intersection kernels. Items 4 and 5 construct full-support Bernoulli prefix measures on $\mathrm{Fin}\,m \to \mathrm{Bool}$ whose infinite product measures concentrate on disjoint asymptotic sets. Item 6 combines the explicit witness $(\mathrm{false}, \mathrm{true})$ with the general inductive sufficiency equivalence. The full proof is checked by the Lean kernel.
:::

## 5.2 Blackwell Experimental Design, Fisher–Neyman Sufficiency, and Cartwright–Pearl Transportability

When no single test resolves all competing hypotheses, how should an experimentalist design a test suite? Following David Blackwell's (1951, 1953) comparison of experiments and Abraham Wald's sequential analysis, we compare **static designs** (which execute a fixed menu of tests on every run) against **adaptive sequential designs** (which decide whether to stop early based on intermediate outcomes). The first two clauses of Theorem [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] demonstrate both sides on a three-model space: two individually non-injective Boolean tests `changeX` and `changeY` form a minimal exact static design requiring both tests (cost $2$), whereas under a three-state prior $(1-2\varepsilon, \varepsilon, \varepsilon)$ with $0 < \varepsilon < 1/2$, an adaptive early-stopping protocol remains fully injective while strictly reducing the expected test count to $1 + 2\varepsilon < 2$.

::: {.viz src="crucial-pairs" preset="adaptive" height="500"}
**Ask one question first: 1.2 tests on average.** With $\varepsilon = 0.1$ the three states none, some false and some true have the prior $(0.8, 0.1, 0.1)$. The decision tree on the left asks isNone first, with branches as thick as their probabilities, and stops on a yes; the tally on the right adds up the tests against the prior: always $2$ for the static design, $0.8 \times 1 + 0.2 \times 2 = 1.2$ for the adaptive one, and both transcripts tell the three states apart completely (item 2 of Theorem [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability]).
:::

In statistical data reduction, R. A. Fisher (1922) and Jerzy Neyman (1935) defined a statistic to be **sufficient** when no information about the parameter of interest is lost by compressing the raw sample into that statistic. Our **universal sufficiency factorization theorem** (`universal_sufficiency_factorization`) proves that a concept summary $q_C : X \to B$ is lossless for a target $T : X \to Y$ if and only if $T$ is constant along every fiber of $q_C$:

$$
\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C) \iff \left(\exists \mathrm{factor} : B \to \mathrm{TargetImage}(T),\ \mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C\right) \iff \left(\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)\right).
$$

Paired with this, we establish that **sufficiency is strictly target-relative** (`interventional_marginal_sufficient_but_counterfactual_joint_not`): across deterministic Boolean structural causal models, the table of interventional marginals is sufficient for itself, but **not sufficient** for the joint unit-level counterfactual table. Summarizing experimental trials by arm-level outcome marginals permanently discards cross-arm counterfactual coupling.

Finally, Nancy Cartwright (2011) emphasized the gap between internal validity in a randomized controlled trial and external effectiveness in a target setting, while Judea Pearl and Elias Bareinboim (2014) formalized **transportability** across populations. The concluding two clauses of Theorem [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] isolate the exact mathematical obligations of external validity:

- First, a target-population query is uniquely computable from realized cross-population evidence if and only if the transport defect relation is empty:

  $$
  \mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing \iff \mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target});
  $$

- Second, pointwise validity of a property $P$ transfers from admitted source states to all admitted target states along a transport map $h : X \to Y$ whenever $h$ is surjective onto the admitted target subdomain (`validity_reflected_by_admitted_surjection`):

  $$
  \forall y \in Y,\ \mathrm{targetAdmissible}(y) \implies \exists x \in X,\ \mathrm{sourceAdmissible}(x) \land h(x) = y.
  $$

Any admitted target state lacking a source preimage represents an unverified extrapolation gap in external validity reasoning.

::: {#thm-wphil-ch05-experiment-design-sufficiency-and-transportability .theorem lean="D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign.static_exact_design D5/S3/ConceptDynamics/ExperimentDesign/ThreeStateAdaptiveEarlyStopping.three_state_adaptive_early_stopping_strict_advantage D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.interventional_marginal_sufficient_but_counterfactual_joint_not D5/S3/ConceptDynamics/Transportability/ModelClassTransportabilityCriterion.model_class_transportability_criterion D5/S3/ConceptDynamics/TransportValidity/AdmittedValidityReflection.validity_reflected_by_admitted_surjection" title="Static and Adaptive Experimental Design, Universal Sufficiency Factorization, Target-Relative Sufficiency, and External Transportability"}
For experimental design, statistical sufficiency, and cross-population transportability, the following six statements hold:

1. **Minimal Two-Test Static Exact Design (`static_exact_design`)**: On $\mathrm{Fin}\,3$, let $\mathrm{changeX}(m) := \mathrm{decide}(m = 1)$ and $\mathrm{changeY}(m) := \mathrm{decide}(m = 2)$. Neither test is injective alone, their joint readout is injective, and every static subset $\mathrm{selected} \subseteq \mathrm{Bool}$ whose joint readout is injective equals the full menu $\{\mathrm{false}, \mathrm{true}\}$.
2. **Strict Expected-Cost Advantage of Three-State Adaptive Early Stopping (`three_state_adaptive_early_stopping_strict_advantage`)**: On $\mathrm{State} := \mathrm{Option}\,\mathrm{Bool}$ with prior mass $\pi(\mathrm{none}) = 1 - 2\varepsilon$ and $\pi(\mathrm{some}\,\mathrm{false}) = \pi(\mathrm{some}\,\mathrm{true}) = \varepsilon$ for $0 < \varepsilon < 1/2$, let the first test check $\mathrm{isNone}$ and stop immediately if true, running the second test to separate $\mathrm{some}\,\mathrm{true}$ from $\mathrm{some}\,\mathrm{false}$ only when the first test returns false. Both the static two-test transcript and the adaptive transcript are injective on $\mathrm{State}$, and the adaptive expected test length is $1 + 2\varepsilon < 2$.
3. **Universal Sufficiency Factorization (`universal_sufficiency_factorization`)**: On a nonempty carrier $X$, a summary readout $q_C : X \to B$ is sufficient for $T : X \to Y$ ($\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C)$) if and only if $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$ for some $\mathrm{factor} : B \to \mathrm{TargetImage}(T)$, if and only if $\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)$.
4. **Target-Relativity of Sufficiency (`interventional_marginal_sufficient_but_counterfactual_joint_not`)**: On the deterministic Boolean causal model class, the interventional marginal readout $\mathrm{interventionMarginal}$ is sufficient for itself but not sufficient for the unit-level counterfactual joint readout $\mathrm{counterfactualJoint}$:

   $$
   \mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{interventionMarginal}), \mathrm{interventionMarginal}) \land \neg\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{counterfactualJoint}), \mathrm{interventionMarginal}).
   $$

5. **Model-Class Transportability Criterion (`model_class_transportability_criterion`)**: A unique transport computation map $\mathrm{compute} : \mathrm{range}(\mathrm{evidence}) \to \mathrm{range}(\mathrm{target})$ satisfying $\mathrm{compute} \circ \mathrm{rangeFactorization}(\mathrm{evidence}) = \mathrm{rangeFactorization}(\mathrm{target})$ exists if and only if $\mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing$, if and only if $\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$.
6. **External Validity Reflection under Admitted Surjection (`validity_reflected_by_admitted_surjection`)**: Given admission predicates $\mathrm{sourceAdmissible} : X \to \mathrm{Prop}$ and $\mathrm{targetAdmissible} : Y \to \mathrm{Prop}$ and a transport map $h : X \to Y$, if every admitted target state $y$ has an admitted source preimage $x$ with $h(x) = y$ (`admissionSurjective`) and $(P \circ h)(x)$ holds for every admitted source state $x$, then $P(y)$ holds for every admitted target state $y$.
:::

::: proof
Item 1 is proved by finite case analysis over $\mathrm{Fin}\,3 = \{0,1,2\}$ and subsets of $\mathrm{Bool}$: omitting `changeX` merges $0$ and $1$, while omitting `changeY` merges $0$ and $2$. In Item 2, the prior masses sum to $(1-2\varepsilon) + \varepsilon + \varepsilon = 1$; the adaptive transcript has length $1$ at $\mathrm{none}$ and length $2$ at $\mathrm{some}\,b$, yielding expected cost $(1-2\varepsilon)\cdot 1 + 2\varepsilon \cdot 2 = 1 + 2\varepsilon < 2$ since $\varepsilon < 1/2$. Item 3 follows from quotient factorization into the realized target image. Item 4 applies the two Boolean SCM witnesses from Chapter 4 sharing identical interventional marginals but distinct counterfactual tables. Item 5 equates unique descent on $\mathrm{range}(\mathrm{evidence})$ with kernel inclusion and emptiness of the defect set. Item 6 lifts any admitted $y$ to an admitted preimage $x$ with $h(x) = y$ and applies $(P \circ h)(x)$. The full proof is checked by the Lean kernel.
:::

::: {#ex-wphil-ch05-three-model-crucial-suite-and-adaptive-cost .example title="Hand Calculation of the 3-Model Crucial Suite Pair Cover and Adaptive Stopping Cost"}
We trace by hand the three-model class $\mathrm{Fin}\,3 = \{0, 1, 2\}$ (isomorphic to $\mathrm{Option}\,\mathrm{Bool} = \{\mathrm{none}, \mathrm{some}\,\mathrm{false}, \mathrm{some}\,\mathrm{true}\}$) from Theorem [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability]:

1. **Pairwise Cover by Two Individually Inconclusive Tests**:
   Suppose baseline observations assign the same value to all three models $0, 1, 2$, leaving $\binom{3}{2} = 3$ unresolved unordered pairs: $\{0,1\}$, $\{0,2\}$, and $\{1,2\}$. Evaluate the two Boolean tests $e_1 = \mathrm{changeX}$ and $e_2 = \mathrm{changeY}$:

   | Candidate Model $m \in \mathrm{Fin}\,3$ | Test $e_1 = \mathrm{changeX}(m)$ | Test $e_2 = \mathrm{changeY}(m)$ | Joint Readout $(e_1(m), e_2(m))$ |
   | :--- | :---: | :---: | :---: |
   | Model $m = 0$ (baseline null) | $\mathrm{false}$ | $\mathrm{false}$ | $(\mathrm{false}, \mathrm{false})$ |
   | Model $m = 1$ ($X$-pathway active) | $\mathrm{true}$ | $\mathrm{false}$ | $(\mathrm{true}, \mathrm{false})$ |
   | Model $m = 2$ ($Y$-pathway active) | $\mathrm{false}$ | $\mathrm{true}$ | $(\mathrm{false}, \mathrm{true})$ |

   Computing each test's separated pairs gives:

   - $\mathcal{S}_{\mathrm{changeX}} = \{\{0, 1\}, \{1, 2\}\}$ (since $e_1(0) = e_1(2) = \mathrm{false}$, leaving $\{0,2\}$ underdetermined);
   - $\mathcal{S}_{\mathrm{changeY}} = \{\{0, 2\}, \{1, 2\}\}$ (since $e_2(0) = e_2(1) = \mathrm{false}$, leaving $\{0,1\}$ underdetermined).

   Neither test is crucial on its own, yet their union covers all three pairs:

   $$
   \mathcal{S}_{\mathrm{changeX}} \cup \mathcal{S}_{\mathrm{changeY}} = \{\{0,1\}, \{1,2\}\} \cup \{\{0,2\}, \{1,2\}\} = \{\{0,1\}, \{0,2\}, \{1,2\}\} = \mathcal{U}_{\mathrm{base},\mathrm{target}},
   $$

   and dropping either test leaves $\{0,2\}$ or $\{0,1\}$ uncovered.
2. **Expected-Cost Savings under Sequential Early Stopping**:
   Under the prior $\pi(\mathrm{none}) = 1 - 2\varepsilon$ and $\pi(\mathrm{some}\,\mathrm{false}) = \pi(\mathrm{some}\,\mathrm{true}) = \varepsilon$, running the first readout $r_1 = \mathrm{isNone}$ produces two branches:

   - When $r_1 = \mathrm{true}$ (probability $1 - 2\varepsilon$), the state is uniquely identified as $\mathrm{none}$ in $1$ test and the protocol stops immediately;
   - Only on the complementary event $r_1 = \mathrm{false}$ (total probability $2\varepsilon$) does the protocol run the second test $r_2$, producing `[false, false]` or `[false, true]` in $2$ tests.

   At $\varepsilon = 0.1$, the static design always costs $2$ tests, whereas the adaptive design achieves the exact same three-state identification at an expected cost of $1 + 2(0.1) = 1.2$ tests—a $40\%$ reduction.
:::

::: {#rem-wphil-ch05-bacon-duhem-quine-fisher-cartwright-literature .remark title="Historical Literature Positioning and Formal Evidence Boundaries"}
This chapter connects Bacon's *Novum Organum* (1620), Hooke's *Micrographia* (1665), Duhem's *The Aim and Structure of Physical Theory* (1906), Popper's *The Logic of Scientific Discovery* (1934), Quine's "Two Dogmas of Empiricism" (1951), Blackwell's "Equivalent Comparisons of Experiments" (1953), Fisher's "On the Mathematical Foundations of Theoretical Statistics" (1922), Cartwright's "A Philosopher's View of the Long Road from RCTs to Effectiveness" (2011), and Pearl and Bareinboim's "External Validity: From Do-Calculus to Transportability Across Populations" (2014) to Lean 4 kernel theorems. Three formal boundaries merit emphasis:

- First, `validity_reflected_by_admitted_surjection` has an **empty axiom closure (`axioms = []`, verified in `strict_omega`)**;
- Second, `identifiable_not_finite_sample_accurate` defines `Estimable` as almost-sure zero error at a fixed positive finite sample size, cleanly distinguishing exact distributional identifiability from finite-sample infallibility while leaving asymptotic consistency rates to statistical estimation theory;
- Third, the transportability theorems show that cross-population external validity never holds automatically—it requires either an empty transport defect relation ($\mathrm{defectRelation} = \varnothing$) or surjective source coverage of admitted target states. When scientific evidence and causal models are deployed to guide human action, moral evaluation, and institutional governance, we enter the domain of practical reason in [Chapter 6](ch06-ethics-agency-and-political-philosophy.md).
:::

The crucial suites of this chapter, the Duhem–Quine four-bundle, the four clinical states and adaptive stopping share one interactive lab: change the model space, the target and the experiments, step through the pair cover, or drag $\varepsilon$ to see how the expected number of tests moves.

::: {.viz src="crucial-pairs" height="620"}
**Crucial pairs: the full lab.** The pair-cover scene adds the experiments one at a time and shows when the target pairs left open by the baseline are covered; click a line to see what cuts that pair. The adaptive scene sends the three states through the early-stopping tree and adds up their tests against the prior (Theorems [@thm-wphil-ch05-underdetermination-crucial-suite-and-induction] and [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability]).
:::
