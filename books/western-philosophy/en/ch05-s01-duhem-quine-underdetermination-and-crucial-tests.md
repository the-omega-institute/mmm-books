# 5.1 Duhem-Quine Underdetermination, Observational Equivalence Kernels, and Crucial Test Criteria

In the opening overview of [Chapter 5](ch05-philosophy-of-science-and-experiment.md), we encountered the foundational methodological tension of experimental science: how can Francis Bacon's and Robert Hooke's ideal of a decisive "crucial experiment" (*experimentum crucis*) retain rigorous force in the face of Pierre Duhem's and W. V. O. Quine's holistic underdetermination of theory by evidence? This section resolves that three-century debate by formalizing quotient descent across observational equivalence kernels, evidence-relative pairwise crucial covers, and information-theoretic capacity bounds on finite experimental families.

## 5.1.1 Bacon's Crossroads and Duhem-Quine Auxiliary Bundling

In Book II, Aphorism 36 of the *Novum Organum* (1620), Francis Bacon introduced "instances of the crossroads" (*instantiae crucis*): when the understanding stands undecided between two or more competing explanatory accounts of a natural phenomenon, the experimentalist must erect a signpost at the fork by devising a test in which the rival hypotheses predict incompatible observable outcomes. Robert Hooke (*Micrographia*, 1665) coined the Latin phrase *experimentum crucis*, and Isaac Newton famously applied it in his 1672 two-prism optical experiment to adjudicate between corpuscular and medium-modification accounts of color.

Against this Baconian picture of isolated refutation, Pierre Duhem (*The Aim and Structure of Physical Theory*, 1906) demonstrated that a physical experiment never confronts an isolated core hypothesis $h \in H$ with raw experience. Instead, empirical predictions require coupling $h$ with a bundle of **auxiliary assumptions** $a \in A$ governing instrument calibration, boundary conditions, and absence of disturbing factors. When an experimental anomaly occurs, deductive logic indicts the composite bundle $x = (h, a) \in X \subseteq H \times A$ as a whole without pinpointing whether the fault lies in the core hypothesis $h$ or in the auxiliary scaffolding $a$. In "Two Dogmas of Empiricism" (1951), W. V. O. Quine generalized Duhem's thesis to the whole web of belief: statements face the tribunal of experience only corporately, and any single core claim can be held true come what may if we make compensatory adjustments elsewhere in the auxiliary network.

In our type-theoretic framework, each complete "core hypothesis plus auxiliary bundle" is represented as a state $x \in X$ in the candidate model space, an indexed family of admissible experimental protocols is given by $\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$, and the substantive scientific question of interest is a target query $\mathrm{target} : X \to Y$ (such as the core projection $\mathrm{target}(h, a) = h$). This representation translates the philosophical debate into an exact kernel inclusion problem:

- **Duhem-Quine Underdetermination Witness**: Whenever two composite states $x_1 = (h_1, a_1)$ and $x_2 = (h_2, a_2)$ disagree on the scientific target ($\mathrm{target}(x_1) \neq \mathrm{target}(x_2)$), yet compensatory auxiliary assignments $a_1, a_2$ cause them to produce identical outcomes across every admissible protocol ($\forall u \in S,\ \mathrm{experiment}(u, x_1) = \mathrm{experiment}(u, x_2)$), the pair $(x_1, x_2)$ lies in a single fiber of the **observational equivalence kernel**, blocking any well-defined descent of $\mathrm{target}$ to the empirical quotient;
- **Recovery of Crucial Experimental Suites**: Conversely, empirical science does not need to identify every auxiliary nuance $a \in A$ (the joint readout need not be globally injective on $X$). Provided the joint experimental equivalence kernel is contained in the target equivalence kernel ($\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$)—so that every pair of auxiliary bundles with opposite core targets $h_1 \neq h_2$ is separated by at least one test in the suite—the target property is uniquely and objectively identifiable.

::: {.definition #def-wp-ch05-s01-observational-kernel-and-evidence-cover title="Observational Equivalence Kernels, Evidence-Relative Pairwise Covers, and Finite Output Capacity"}
Let $X$ be a nonempty space of candidate models or theory-auxiliary bundles, and let $\mathrm{target} : X \to Y$ be a scientific target query.

1. **Observational Equivalence Kernel and Empirical Quotient**: Given an indexed family of admissible experimental protocols $\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$, its joint readout is $\mathrm{jointReadout}(\mathrm{experiment})(x) := \lambda u.\,\mathrm{experiment}(u, x)$. Two model states $x, y \in X$ are **observationally equivalent** if $(x, y) \in \mathrm{jointKernel}(\mathrm{experiment})$, meaning $\forall u \in S,\ \mathrm{experiment}(u, x) = \mathrm{experiment}(u, y)$. The resulting quotient space is denoted $X / \mathrm{jointKernel}(\mathrm{experiment})$.
2. **Evidence-Relative Unresolved Pairs and Crucial Covers**: Given a baseline evidence map $\mathrm{baseline} : X \to B$ and a finite candidate suite $\mathrm{selected} : \mathrm{Finset}\,E$ with per-experiment readouts $\mathrm{readout}(e) : X \to O_e$, an ordered pair $(x, y) \in X \times X$ is a **baseline-unresolved target-disagreement pair** if:

   $$
   \mathrm{baseline}(x) = \mathrm{baseline}(y) \land \mathrm{target}(x) \neq \mathrm{target}(y).
   $$

   The finite suite $\mathrm{selected}$ forms an **evidence-relative crucial cover** if for every such ordered pair $(x, y)$, there exists $e \in \mathrm{selected}$ such that $\mathrm{readout}(e, x) \neq \mathrm{readout}(e, y)$.
3. **Realized Output Capacity of a Finite Protocol Family**: When $X$ and the protocol index type $\mathrm{Protocol}$ are finite and nonempty, let $\mathrm{stateCount} := |X|$ and let $\mathrm{outputCount}(p) := |\mathrm{range}(\mathrm{readout}(p))|$ denote the cardinality of the realized output image of protocol $p \in \mathrm{Protocol}$, with joint output capacity bound $\prod_{p \in \mathrm{Protocol}} \mathrm{outputCount}(p)$.
:::

::: {.theorem #thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability title="Empirical Quotient Descent, Experimental Identifiability TFAE, and Sign Reversal under Equal Marginals" lean="D5/S3/ConceptDynamics/EmpiricalIdentifiability.empirical_identifiability D5/S3/ConceptDynamics/Experiment/ExperimentIdentifiability.identifiable_tfae D5/S3/ConceptDynamics/DefinitionEscapeLaws/ScientificGainGeneralizationReversal.scientific_gain_generalization_sign_reversal"}
For empirical quotient descent, experimental identifiability, and predictive generalization under shared marginal evidence, the following three results hold:

1. **Unique Descent to the Empirical Observational Quotient (`empirical_identifiability`)**: A model property or target query $\mathrm{target} : X \to Y$ descends uniquely to a well-defined map $\widetilde{\mathrm{target}}$ on the observational quotient $X / \mathrm{jointKernel}(\mathrm{experiment})$ if and only if $\mathrm{target}$ is constant on each observational equivalence class. Any pair of models $x_1 \sim_{\mathrm{obs}} x_2$ with identical protocol outcomes and distinct property values $\mathrm{target}(x_1) \neq \mathrm{target}(x_2)$ precludes any quotient descent.
2. **Three-Way Equivalence for Experimental Identifiability (`identifiable_tfae`)**: On a nonempty state type $X$, the following three conditions are equivalent:

   - (Factorization) There exists a reconstruction map $\mathrm{factor} : (\forall u : S,\ \mathrm{Response}(u)) \to Y$ such that $\mathrm{target} = \mathrm{factor} \circ \mathrm{jointReadout}(\mathrm{experiment})$;
   - (Kernel Inclusion) The joint experimental equality kernel is contained in the target equality kernel: $\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$;
   - (Pairwise Agreement) For every pair $x, y \in X$, agreement under all experiments in the family implies $\mathrm{target}(x) = \mathrm{target}(y)$.

3. **Generalization Sign Reversal under Identical Observed Marginals (`scientific_gain_generalization_sign_reversal`)**: There exist two finite joint probability laws $P, Q : \mathrm{Unit} \times \mathrm{Bool} \to \mathbb{R}$, an observed history $h^\star$, and two candidate actions $a, b \in \mathrm{Bool}$ such that $P$ and $Q$ have identical positive observed marginals ($\forall h,\ \mathrm{marginal}(P, h) = \mathrm{marginal}(Q, h) > 0$) and action $a$ achieves strict positive scientific gain over baseline $b$ at the observed record $z^\star$ ($\mathrm{ScientificGain}$), yet the conditional expected future loss difference has strictly opposite signs under the two laws:

   $$
   \Delta\mathcal{L}_P(h^\star; a, b) < 0 < \Delta\mathcal{L}_Q(h^\star; a, b).
   $$
:::

::: {.proof}
Item 1 follows from the universal property of `Quotient.lift`: a function descends uniquely to the quotient if and only if it is constant on equivalence fibers, whereas any colliding witness pair $x_1 \sim_{\mathrm{obs}} x_2$ with $\mathrm{target}(x_1) \neq \mathrm{target}(x_2)$ refutes constancy. In Item 2, (i) $\Rightarrow$ (ii) holds by congruence of function composition, (ii) $\Leftrightarrow$ (iii) unfolds kernel subset inclusion, and (iii) $\Rightarrow$ (i) defines $\mathrm{factor}$ on the realized image of $\mathrm{jointReadout}$ by choosing a preimage and extends it outside the image using nonemptiness of $X$. Item 3 constructs two explicit finite joint distributions $P$ and $Q$ sharing identical history marginals while assigning opposite weights to the unobserved future Boolean continuation, yielding positive observed gain alongside opposite conditional expected loss differences. The full proof is checked by the Lean 4 kernel.
:::

## 5.1.2 Evidence-Relative Crucial Covers, Capacity Bounds, and Causal-Ladder Underdetermination

In actual scientific inquiry, crucial tests are never designed in a vacuum; they are selected against a backdrop of already accumulated baseline observations ($\mathrm{baseline}$) to resolve remaining disputes over $\mathrm{target}$. Moreover, combinatorics imposes a hard information-theoretic lower bound on experimental design: if a researcher must distinguish among $|X| = N$ candidate states using protocols that each yield at most $b$ distinct outcomes (for instance, binary pass/fail tests with $b = 2$), no jointly separating experimental suite can contain fewer than $\lceil \log_b N \rceil$ protocols.

When we situate underdetermination within Judea Pearl's three-level causal hierarchy of observation, intervention, and counterfactuals (see [Section 4.2](ch04-s02-woodward-interventions-and-counterfactual-invariance.md)), an even deeper structural boundary emerges. In deterministic Boolean structural causal models, even after an investigator has performed every possible single-world `do`-intervention and determined all interventional marginal tables exactly, the complete unit-level counterfactual joint table remains strictly underdetermined.

::: {.theorem #thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity title="Evidence-Relative Crucial Cover Criterion and Finite Identification Output Capacity Bound" lean="D5/S3/ConceptDynamics/ExperimentDesign/EvidenceRelativeExperimentCoverCriterion.evidence_relative_experiment_cover_criterion D5/S3/ConceptDynamics/ExperimentBoundary/FiniteIdentificationOutputCapacity.finite_identification_output_capacity"}
Let $X$ be a state space, $\mathrm{baseline} : X \to B$ a baseline evidence map, $\mathrm{target} : X \to Y$ a target query, and $\mathrm{selected} : \mathrm{Finset}\,E$ a finite family of selected experiments. The following qualitative and quantitative criteria hold:

1. **Evidence-Relative Experiment Cover Criterion (`evidence_relative_experiment_cover_criterion`)**: The target $\mathrm{target}$ is constant on every joint fiber of the baseline evidence paired with the joint readout of $\mathrm{selected}$ (meaning $(\mathrm{baseline}(x), \mathrm{joint}_{\mathrm{selected}}(x)) = (\mathrm{baseline}(y), \mathrm{joint}_{\mathrm{selected}}(y)) \implies \mathrm{target}(x) = \mathrm{target}(y)$) if and only if $\mathrm{selected}$ separates every ordered pair with equal baseline evidence and distinct targets:

   $$
   \forall x, y \in X,\ \big(\mathrm{baseline}(x) = \mathrm{baseline}(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\big) \implies \exists e \in \mathrm{selected},\ \mathrm{readout}(e, x) \neq \mathrm{readout}(e, y).
   $$

2. **Finite Identification Output Capacity Bound (`finite_identification_output_capacity`)**: Let $X$ be a finite nonempty state type and $\mathrm{Protocol}$ a finite protocol index type. If the joint readout $\mathrm{jointReadout}(\mathrm{readout})$ is injective on $X$, then:

   $$
   |X| \le \prod_{p \in \mathrm{Protocol}} \mathrm{outputCount}(p), \qquad \log_2 |X| \le \sum_{p \in \mathrm{Protocol}} \log_2\big(\mathrm{outputCount}(p)\big),
   $$

   and whenever every protocol satisfies a uniform output cap $\mathrm{outputCount}(p) \le b$ with $b > 1$, the number of protocols obeys the sharp logarithmic lower bound:

   $$
   \left\lceil \log_b |X| \right\rceil \le |\mathrm{Protocol}|.
   $$
:::

::: {.proof}
Item 1 takes the contrapositive of fiber constancy with respect to $\mathrm{target}(x) = \mathrm{target}(y)$ and rewrites disequality of finite tuples over $\mathrm{selected}$ as existence of a separating experiment $e \in \mathrm{selected}$. In Item 2, injectivity of $\mathrm{jointReadout}$ embeds $X$ into the Cartesian product of the realized range subtypes $\prod_{p \in \mathrm{Protocol}} \mathrm{range}(\mathrm{readout}(p))$; taking finite cardinalities gives $|X| \le \prod_p \mathrm{outputCount}(p)$, and taking base-$2$ and base-$b$ logarithms under the uniform cap $\mathrm{outputCount}(p) \le b$ yields $\lceil \log_b |X| \rceil \le |\mathrm{Protocol}|$. The full proof is checked by the Lean 4 kernel.
:::

These criteria assume that every experimental readout is error-free. A real statistical test commits a Type I error at significance level $\alpha$, declaring two auxiliary bundles "separated" when they do not differ. If a researcher inspects $k$ such tests one by one and announces a successful crucial experiment as soon as one of them is "significant," the Popperian severity of the test erodes as $k$ grows. The next theorem states this erosion exactly.

::: {.theorem #thm-wp-ch05-s01-multiple-testing-false-positive-inflation title="The Probability of at Least One False Positive under Multiple Testing" lean="D5/S3/ConceptDynamics/Experiment/MultipleTestingFalsePositive.at_least_one_false_positive"}
Let $\mu$ be a probability measure, $k \in \mathbb{N}$, $0 \le \alpha \le 1$, and let $F_1, \dots, F_k$ be measurable events ($F_i$ means that the $i$-th test returns a false positive) with $\mu(F_i) = \alpha$ for every $i$. Then:

1. If $F_1, \dots, F_k$ are mutually independent, then
   - $\mu\big(\bigcap_i F_i^{c}\big) = (1 - \alpha)^k$ and $\mu\big(\bigcup_i F_i\big) = 1 - (1 - \alpha)^k$;
   - for all $m \le n$, $1 - (1 - \alpha)^m \le 1 - (1 - \alpha)^n$;
   - if $k \ge 2$ and $0 < \alpha < 1$, then $\alpha < \mu\big(\bigcup_i F_i\big)$.
2. With or without independence, $\mu\big(\bigcup_i F_i\big) \le k\alpha$.
:::

::: {.proof}
For Clause 1, independence of the events gives independence of their complements, so the probability that no test errs is the product $(1 - \alpha)^k$, and taking complements gives the probability of the union; since $0 \le 1 - \alpha \le 1$, the power $(1 - \alpha)^n$ is nonincreasing in $n$, which gives monotonicity; and when $k \ge 2$ and $0 < \alpha < 1$ we have $(1 - \alpha)^k < 1 - \alpha$, that is, $1 - (1 - \alpha)^k > \alpha$. Clause 2 is the subadditivity of measures (Boole's inequality). The full proof is checked by the Lean kernel.
:::

Take $\alpha = 0.05$ (`NUM`): for $k = 14$ we get $1 - 0.95^{14} \approx 0.512$, so running 14 independent tests on effects that do not exist already yields better-than-even odds of at least one "significant" result. Clause 2 underwrites the Bonferroni correction: if each test's false-positive rate is set to $\alpha / k$, the probability of at least one false positive is at most $\alpha$, with no independence assumption. For the Duhem–Quine problem, this means the verdict of a crucial experiment depends not only on whether the suite cuts the observational equivalence kernel, but also on how many attempts were made to find the one "success"; the "garden of forking paths" of the replication crisis (Andrew Gelman and Eric Loken, 2013) is this theorem at work in research practice.

## 5.1.3 Pearl's Causal Ladder and Deep Counterfactual Underdetermination

When underdetermination is extended from observational protocols to causal inference, Pierre Duhem's insight that empirical readouts cannot by themselves pin down latent structural mechanisms receives its sharpest validation on Judea Pearl's causal hierarchy. Across deterministic Boolean structural causal models, three nested equivalence kernels govern empirical inquiry:

- **Level 1 (Passive Observational Kernel)**: equality of observational outcome counts at a fixed factual treatment (such as $\mathrm{treatment} = \mathrm{false}$);
- **Level 2 (Active Interventional Kernel)**: equality of single-world surgical intervention tables under $do(T = 0)$ and $do(T = 1)$;
- **Level 3 (Cross-World Counterfactual Kernel)**: equality of unit-level joint counterfactual outcome tables $(Y_0(u), Y_1(u))$.

Theorem [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability] proves that this hierarchy forms a strict one-way implication chain, and that even complete knowledge of all single-world interventional marginals at Level 2 leaves the full Boolean counterfactual table at Level 3 structurally underdetermined.

::: {.theorem #thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability title="Causal-Ladder Implication Chain and Non-Identifiability of Boolean Counterfactual Tables" lean="D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.boolean_counterfactual_not_identifiable"}
Across deterministic Boolean structural causal models (SCMs) and cross-world counterfactual couplings, the following three propositions govern causal underdetermination:

1. **One-Way Implication Chain Across Observation, Intervention, and Counterfactuals (`observation_intervention_counterfactual_chain`)**: For deterministic Boolean SCMs, equality of unit-level counterfactual tables implies equality of interventional outcome tables, which in turn implies equality of observational outcome counts at fixed factual treatment $\mathrm{false}$; explicit counterexample pairs refute both reverse implications.
2. **Fiber-Constancy Criterion for Counterfactual Identifiability (`counterfactual_identifiable_iff_constant_on_fiber`)**: For a nonempty target codomain, a counterfactual coupling target factors through observed marginal data if and only if any two couplings sharing equal marginal data share equal target values.
3. **Non-Identifiability of the Full Boolean Counterfactual Table (`boolean_counterfactual_not_identifiable`)**: In the deterministic Boolean causal model class, the complete unit-level counterfactual table admits no factorization through the joint readout of all single-world interventional marginals.
:::

::: {.proof}
Item 1 projects unit-level potential outcome pairs $(Y_0, Y_1)$ to interventional and factual observational marginals and exhibits explicit confounded and comonotonic-versus-antimonotonic Boolean model pairs to refute the converse implications. Item 2 specializes Theorem [@thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability], clause (2) to cross-world coupling spaces. Item 3 exhibits two Boolean populations with identical single-world interventional marginals ($50\%$ positive response under both $do(T=0)$ and $do(T=1)$) whose unit-level counterfactual tables satisfy $Y_1 = Y_0$ and $Y_1 = \neg Y_0$ respectively, violating the fiber-constancy criterion of Item 2. The full proof is checked by the Lean 4 kernel.
:::

::: {.example #ex-wp-ch05-s01-four-bundle-duhem-quine-crucial-test-table title="Hand Calculation of a 4-Bundle Duhem-Quine Crucial Suite and Counterfactual Underdetermination"}
Consider a four-state Duhem-Quine model space $X = \{x_1, x_2, x_3, x_4\}$ inspired by the historical rivalry in optics, where each state $x_k = (h_k, a_k)$ pairs a core hypothesis $h \in \{h_{\mathrm{W}}\text{ (wave)}, h_{\mathrm{C}}\text{ (corpuscle)}\}$ with an auxiliary medium assumption $a \in \{a_0\text{ (standard refraction)}, a_1\text{ (compensatory momentum)}\}$. The core target is $\mathrm{target}(h, a) = h$, while full state identification requires separating all $|X| = 4$ bundles.

Suppose baseline air-refraction evidence $\mathrm{baseline}$ assigns $1$ to all four states, and examine two binary tests: $e_1$ (Foucault's water-speed comparison test) and $e_2$ (an auxiliary stress-birefringence calibration test), with Boolean outputs ($1 = \mathrm{true}$, $0 = \mathrm{false}$) given by:

| Composite Bundle $x_k = (h_k, a_k)$ | Core Target $\mathrm{target}(x_k)$ | Baseline $\mathrm{baseline}(x_k)$ | Test $e_1$ (Water Speed) | Test $e_2$ (Auxiliary Check) | Joint Readout $(e_1, e_2)$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $x_1 = (h_{\mathrm{W}}, a_0)$ | $h_{\mathrm{W}}$ | $1$ | $1$ | $0$ | $(1, 0)$ |
| $x_2 = (h_{\mathrm{W}}, a_1)$ | $h_{\mathrm{W}}$ | $1$ | $1$ | $1$ | $(1, 1)$ |
| $x_3 = (h_{\mathrm{C}}, a_0)$ | $h_{\mathrm{C}}$ | $1$ | $0$ | $0$ | $(0, 0)$ |
| $x_4 = (h_{\mathrm{C}}, a_1)$ | $h_{\mathrm{C}}$ | $1$ | $1$ | $0$ | $(1, 0)$ |

We verify the criteria of Theorem [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity] and Theorem [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability] step by step:

1. **Baseline-Unresolved Target-Disagreement Pairs**: Because $\mathrm{baseline}(x_k) = 1$ for all $k \in \{1,2,3,4\}$, baseline evidence leaves all $2 \times 2 = 4$ unordered core-disagreement pairs between $\{x_1, x_2\}$ and $\{x_3, x_4\}$ unresolved: $\{x_1, x_3\}$, $\{x_1, x_4\}$, $\{x_2, x_3\}$, and $\{x_2, x_4\}$.
2. **How Auxiliary Compensation Produces Duhem-Quine Underdetermination under $e_1$**:
   Under the standard auxiliary assumption $a_0$, test $e_1$ separates the wave bundle $x_1$ from the corpuscular bundle $x_3$ ($e_1(x_1) = 1 \neq 0 = e_1(x_3)$). However, if a corpuscular theorist adopts the compensatory auxiliary hypothesis $a_1$ (state $x_4$), then $e_1(x_4) = 1 = e_1(x_1)$, leaving $\{x_1, x_4\}$ and $\{x_2, x_4\}$ unseparated by $e_1$. Worse still, under $\{e_1, e_2\}$ above, $x_1$ and $x_4$ share the exact same joint readout $(1, 0)$, forming a genuine Duhem-Quine collision pair $(x_1, x_4) \in \mathrm{jointKernel}(\{e_1, e_2\})$.
3. **Restoring the Evidence-Relative Cover and Checking the Capacity Bound**:
   Adjoining an interference phase-delay test $e_3$ with readout $e_3(x_1) = 1, e_3(x_2) = 1, e_3(x_3) = 0, e_3(x_4) = 0$ separates all four core-disagreement pairs (even though $e_3$ alone does not separate $a_0$ from $a_1$). And if we calibrate $e_2$ to detect $a_1$ across both core theories ($e_2(x_2) = e_2(x_4) = 1$, $e_2(x_1) = e_2(x_3) = 0$), the binary pair $\{e_2, e_3\}$ yields the four distinct readouts $(0,1), (1,1), (0,0), (1,0)$, achieving full four-state identification right at the sharp binary protocol bound of Theorem [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity], clause (2):

   $$
   |\mathrm{Protocol}| = 2 \ge \left\lceil \log_2 |X| \right\rceil = \left\lceil \log_2 4 \right\rceil = 2.
   $$

4. **Counterfactual Underdetermination under Identical Single-World Interventional Marginals**:
   Compare two two-unit Boolean populations $M_{\mathrm{id}}$ and $M_{\mathrm{flip}}$ (with unit types $u \in \{0, 1\}$ of equal weight $1/2$): in $M_{\mathrm{id}}$, potential outcomes satisfy $Y_0(u) = u$ and $Y_1(u) = u$ (treatment leaves every unit unchanged); in $M_{\mathrm{flip}}$, $Y_0(u) = u$ and $Y_1(u) = 1 - u$ (treatment cures $u=0$ and harms $u=1$). Their unit-level counterfactual tables and interventional marginals are:

   | Structural Causal Population | Unit $u=0$ Pair $(Y_0, Y_1)$ | Unit $u=1$ Pair $(Y_0, Y_1)$ | Marginal $\mathbb{P}(Y_{do(T=0)}=1)$ | Marginal $\mathbb{P}(Y_{do(T=1)}=1)$ | Concordance $\mathbb{P}(Y_0 = Y_1)$ |
   | :--- | :---: | :---: | :---: | :---: | :---: |
   | Identity Population $M_{\mathrm{id}}$ | $(0, 0)$ | $(1, 1)$ | $1/2$ | $1/2$ | $1$ ($100\%$ concordant) |
   | Flip Population $M_{\mathrm{flip}}$ | $(0, 1)$ | $(1, 0)$ | $1/2$ | $1/2$ | $0$ ($100\%$ discordant) |

   Under both single-world interventions $do(T=0)$ and $do(T=1)$, the two populations share identical marginal success rates and thus lie in the same interventional equivalence fiber:

   $$
   \mathrm{interventionMarginal}(M_{\mathrm{id}}) = \left(\frac{1}{2}, \frac{1}{2}\right) = \mathrm{interventionMarginal}(M_{\mathrm{flip}}),
   $$

   yet the unit-level counterfactual concordance $\mathbb{P}(Y_0 = Y_1)$ is $1$ in $M_{\mathrm{id}}$ and $0$ in $M_{\mathrm{flip}}$, illustrating Theorem [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability], clause (3).
:::

::: {.remark #rem-wp-ch05-s01-bacon-duhem-quine-historical-scope title="Historical Coordinates and Formal Methodological Boundaries"}
The theorems in this section resolve a persistent misunderstanding in the history of philosophy of science: Duhem's (1906) and Quine's (1951) critique of isolated crucial experiments does not undermine objective empirical adjudication; rather, it proves that **experimental identifiability is relative to the target query and achieved jointly by a test suite**. As long as the selected tests collectively separate every baseline-unresolved pair of bundles that disagree on $\mathrm{target}$ (`evidence_relative_experiment_cover_criterion`), the target property descends uniquely to the observational quotient (`empirical_identifiability`) even when auxiliary coordinates remain underdetermined. Conversely, whenever two candidate laws coincide across all available observational or single-world interventional marginals (`scientific_gain_generalization_sign_reversal` and `boolean_counterfactual_not_identifiable`), any inference beyond the shared kernel requires introducing a genuinely new experimental modality or structural restriction. In [Section 5.2](ch05-s02-fisher-sufficiency-and-causal-transportability.md), we turn from separating competing theories to compressing experimental data without loss and transporting causal conclusions across populations.
:::
