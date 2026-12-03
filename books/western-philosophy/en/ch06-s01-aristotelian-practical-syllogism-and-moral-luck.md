# 6.1 Aristotelian Practical Syllogism, Kantian Ought-Implies-Can, and Williams on Moral Luck

In the opening of [Chapter 6](ch06-ethics-agency-and-political-philosophy.md), we traced the transition from theoretical reason ("What is the case?") to practical reason ("What ought we to do?"). Across the history of Western ethics and the philosophy of action, this transition is anchored by three foundational debates:

- First, Aristotle's **practical syllogism** and G. E. M. Anscombe and Donald Davidson's theory of intentional action: how do a normative major premise (a goal or pro-attitude) and a descriptive minor premise (a perceptual or epistemic readout of feasible means) combine to yield an action conclusion, and does rational decision require a complete predictive model of the world?
- Second, David Hume's **is-ought gap** and path-dependent evaluation: can complete descriptive information uniquely determine normative permission, and can history-sensitive moral evaluations be reduced to terminal outcomes alone?
- Third, Immanuel Kant's principle that **ought implies can** and the **Control Principle**, when confronted with Bernard Williams's Gauguin dilemma and Thomas Nagel's paradox of **moral luck**: what exact mathematical condition governs whether moral assessment factors through an agent's control?

This section resolves these three problems through three Lean 4 theorem packages and an explicit four-path hand calculation.

## 6.1.1 Aristotle's Practical Syllogism, Anscombe-Davidson Intentional Action, and Decision Sufficiency

In Books VI and VII of the *Nicomachean Ethics* and *De Motu Animalium* (701a), Aristotle formulated the **practical syllogism** as the engine of rational agency:

- **Major Premise (Normative / Teleological Premise)**: specifies what kind of good or end is to be pursued, represented formally by a goal or utility valuation $u(d, a)$;
- **Minor Premise (Descriptive / Perceptual Premise)**: reports the agent's concrete situational readout $q(x)$ regarding the circumstances $x \in X$ and available means;
- **Conclusion (Action)**: in the absence of weakness of will (*akrasia*), the conjunction of the two premises issues directly in choosing an optimal or permitted action $a^\star \in \mathrm{Argmax}_{a \in A} u(x, a)$.

In *Intention* (1957), G. E. M. Anscombe showed that intentional actions are structured by practical calculation under a description, and in "Actions, Reasons, and Causes" (1963), Donald Davidson modeled rationalizing explanations as **primary reasons** pairing a pro-attitude (the major premise valuation) with a belief readout (the minor premise concept $q : X \to B$).

Two immediate foundational questions arise. First, for the minor premise readout $q(x)$ to be sufficient to select the utility-maximizing action set, must $q(x)$ be fine-grained enough to predict the entire numerical payoff profile of the world? Second, when an agent deliberates under normative uncertainty between two competing moral doctrines, if two positive utility scales preserve the exact same strict ordinal action rankings inside each doctrine, do they necessarily yield the same expected-utility choice?

Theorem [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness] establishes both the sufficiency economy of practical reason and the scale sensitivity of inter-doctrinal aggregation:

1. **Decision Sufficiency without Full Prediction (`decision_sufficiency_without_full_prediction`)**: Practical deliberation requires far less information than theoretical omniscience. Whenever distinct states share the same set of maximizing actions, even a maximally coarse constant readout $q$ is $100\%$ sufficient for recovering the optimal action set, despite being unable to recover the full payoff profile.
2. **Non-Uniqueness of Aggregate Choice under Normative Scale Changes (`normative_scale_choice_nonuniqueness`)**: Conversely, under a uniform prior ($1/2$ each) across two moral doctrines, two positive utility scales $(\alpha_1, \beta_1)$ and $(\alpha_2, \beta_2)$ that induce the exact same strict action ordering within each doctrine can produce strictly opposite expected-utility choices.

::: {.definition #def-wp-ch06-s01-practical-syllogism-control-and-path-evaluation title="Practical Syllogism Decision Targets, Normative Extensions, Path Evaluations, and the Control Principle"}
Let $X$ be a nonempty space of situations or states, and let $A$ be a type of candidate actions.

1. **Practical Syllogism and Optimal-Action Target**: Given a state-action payoff valuation $u : X \to A \to \mathbb{R}$ (encoding the major premise) and a situational belief readout $q : X \to B$ (encoding the minor premise), the optimal-action target at state $x \in X$ is:

   $$
   T_{\mathrm{opt}}(x) := \big\{a \in A \;\big|\; \forall a' \in A,\ u(x, a') \le u(x, a)\big\},
   $$

   and the full payoff profile target is $T_{\mathrm{full}}(x) := \lambda a.\,u(x, a)$. The belief readout $q$ is **decision-sufficient** if $T_{\mathrm{opt}}$ factors through $q$.
2. **Descriptive Structure and Normative Permission Extensions**: Given a fixed descriptive structure $\mathcal{D} : \mathrm{DescriptiveStructure}(\mathrm{State}, \mathrm{Action}, \mathrm{Description})$, a **normative extension** $\mathcal{N}$ preserves the underlying description ($\mathcal{N}.\mathrm{descriptive} = \mathcal{D}$) while supplying a binary permission predicate $\mathcal{N}.\mathrm{permitted} : \mathrm{State} \to \mathrm{Action} \to \mathrm{Prop}$.
3. **History-Sensitive versus Outcome-Reducible Path Evaluation**: Given a space of action histories $\mathrm{Path}$, an endpoint projection $\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$, and a normative assessment $\mathrm{evaluation} : \mathrm{Path} \to \mathrm{Evaluation}$, the assessment is **outcome-reducible** if $\mathrm{evaluation} = g \circ \mathrm{endpoint}$ for some $g : \mathrm{Outcome} \to \mathrm{Evaluation}$, and **history-sensitive** if there exist paths $p_1, p_2 \in \mathrm{Path}$ with $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ and $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$.
4. **Kantian Control Principle and Moral Luck Witnesses**: Given an agent's control readout $\mathrm{control} : X \to B$ (capturing what the agent *can* determine) and a moral assessment $\mathrm{evaluation} : X \to L$ (capturing normative blame or praise), the **Control Principle** holds if there exists $g : B \to L$ such that $\mathrm{evaluation} = g \circ \mathrm{control}$. A pair $(x_1, x_2) \in X^2$ with $\mathrm{control}(x_1) = \mathrm{control}(x_2)$ and $\mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)$ is a **moral luck witness**.
:::

::: {.theorem #thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness title="Practical Decision Sufficiency without Full Prediction and Normative Scale Choice Non-Uniqueness" lean="D5/S3/ConceptDynamics/DecisionValue/DecisionWithoutFullPrediction.decision_sufficiency_without_full_prediction D5/S3/ConceptDynamics/DecisionValueScale/NormativeScaleChoiceNonuniqueness.normative_scale_choice_nonuniqueness"}
For the informational requirements of the minor premise and the cardinal scaling of the major premise in practical reasoning, the following two theorems hold:

1. **Decision Sufficiency without Full Prediction (`decision_sufficiency_without_full_prediction`)**: In the specified two-state, two-action payoff model, both states share the same maximizing action set $T_{\mathrm{opt}}$ while differing in their full payoff profiles $T_{\mathrm{full}}$. Consequently, the constant readout recovers the maximizing action set without loss even though it cannot recover the full payoff profile.
2. **Normative Scale Choice Non-Uniqueness (`normative_scale_choice_nonuniqueness`)**: In the two-doctrine ($\mathrm{doctrine} \in \mathrm{Bool}$ with uniform probability $1/2$), two-action ($\mathrm{action} \in \mathrm{Bool}$) model with diagonal payoff matrix $u_{\alpha,\beta}(\mathrm{true}, \mathrm{true}) = \alpha$, $u_{\alpha,\beta}(\mathrm{false}, \mathrm{false}) = \beta$, and $0$ off the diagonal, there exist strictly positive scale parameters $\alpha_1, \beta_1 > 0$ and $\alpha_2, \beta_2 > 0$ that preserve every strict intra-doctrinal action comparison:

   $$
   \forall d, a_L, a_R \in \mathrm{Bool},\quad u_{\alpha_1,\beta_1}(d, a_L) > u_{\alpha_1,\beta_1}(d, a_R) \iff u_{\alpha_2,\beta_2}(d, a_L) > u_{\alpha_2,\beta_2}(d, a_R),
   $$

   while reversing the expected-utility optimal action across the two scales:

   $$
   \mathbb{E}[u_{\alpha_1,\beta_1}(\cdot, \mathrm{true})] > \mathbb{E}[u_{\alpha_1,\beta_1}(\cdot, \mathrm{false})], \qquad \mathbb{E}[u_{\alpha_2,\beta_2}(\cdot, \mathrm{false})] > \mathbb{E}[u_{\alpha_2,\beta_2}(\cdot, \mathrm{true})].
   $$
:::

::: {.proof}
In Item 1, direct evaluation of the two-state payoff table confirms that the argmax set is identical at both states, so $T_{\mathrm{opt}}$ is constant on the state space and factors through the constant readout, whereas $T_{\mathrm{full}}$ takes distinct values at the two states and cannot factor through a constant map. In Item 2, any positive pair $\alpha, \beta > 0$ enforces $u(\mathrm{true},\mathrm{true}) = \alpha > 0 = u(\mathrm{true},\mathrm{false})$ under doctrine $\mathrm{true}$ and $u(\mathrm{false},\mathrm{false}) = \beta > 0 = u(\mathrm{false},\mathrm{true})$ under doctrine $\mathrm{false}$, so all intra-doctrinal strict inequalities agree; choosing $(\alpha_1, \beta_1) = (2, 1)$ and $(\alpha_2, \beta_2) = (1, 2)$ yields expected utilities $\frac{1}{2}\alpha_1 = 1 > \frac{1}{2} = \frac{1}{2}\beta_1$ and $\frac{1}{2}\beta_2 = 1 > \frac{1}{2} = \frac{1}{2}\alpha_2$. The full proof is checked by the Lean 4 kernel.
:::

::: {.viz src="luck-and-agenda" preset="reversal" height="500"}
**Rankings fixed, new scales flip the choice.** Two doctrines with probability $1/2$ each, $u(\mathrm{true}, \mathrm{true}) = \alpha$, $u(\mathrm{false}, \mathrm{false}) = \beta$ and $0$ otherwise. The rail moves the scales along the dashed line from $(3, 1)$, as in this section's worked example, to $(1, 3)$: the preferred cell of each doctrine in the payoff table never changes (all $8$ strict comparisons stay the same), yet the expected utilities go from $(1.5, 0.5)$ to $(0.5, 1.5)$ and the best action flips from $\mathrm{true}$ to $\mathrm{false}$. On the plane the diagonal $\alpha = \beta$ is the line of ties, and the small squares mark the pair $(2, 1)$, $(1, 2)$ used in the Lean proof (item 2 of Theorem [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness]).
:::

## 6.1.2 Hume's Is-Ought Separation, History-Sensitive Evaluation, and Normative Scale Non-Uniqueness

In Book III, Part I, Section I of *A Treatise of Human Nature* (1739), David Hume observed that no collection of purely descriptive "is" premises can deductively force a normative "ought" conclusion. Translated into the structure of the practical syllogism, **even an omniscient descriptive minor premise cannot by itself supply or uniquely determine the normative major premise**.

Furthermore, within normative theory itself, a central dividing line separates pure **consequentialism** (Jeremy Bentham and John Stuart Mill, where moral evaluation depends solely on the terminal outcome $\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$) from **history-sensitive** ethics (Aristotelian virtue ethics, Kantian deontology, and Robert Nozick's historical entitlement theory, where two paths $p_1, p_2$ terminating in the exact same outcome receive distinct moral evaluations because of how that outcome was brought about). Theorem [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity] formalizes both irreducibility theorems.

::: {.theorem #thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity title="Normative Divergence under Complete Information, Descriptive-Normative Separation, and History-Sensitive Irreducibility" lean="D5/S3/ConceptDynamics/Deliberation/InformationCompleteNormativeDivergence.complete_information_permits_normative_divergence D5/S3/ConceptDynamics/NormativeStructure/DescriptiveNormativeSeparation.descriptive_structure_does_not_uniquely_determine_norms D5/S3/ConceptDynamics/NormativeStructure/HistorySensitiveOutcomeReductionObstruction.history_sensitive_evaluation_not_outcome_reducible"}
For the logical boundary between factual description and normative valuation, and between historical trajectories and terminal outcomes, the following three theorems hold:

1. **Normative Divergence under Complete Factual Information (`complete_information_permits_normative_divergence`)**: On any nonempty state type $X$ equipped with an injective factual readout $q : X \to I$ and two distinct normative values $u_1 \neq u_2$, there exist two normative valuations that disagree at a state; conversely, for any non-injective readout $q$, there exist two identical Boolean norms in complete normative consensus alongside a separate Boolean target that cannot factor through $q$.
2. **Descriptive Structure Permits Opposite Normative Extensions (`descriptive_structure_does_not_uniquely_determine_norms`)**: For every fixed descriptive structure $\mathcal{D} : \mathrm{DescriptiveStructure}(\mathrm{State}, \mathrm{Action}, \mathrm{Description})$ and supplied action $a \in \mathrm{Action}$, there exist two normative extensions $\mathcal{N}_1, \mathcal{N}_2$ sharing the exact same descriptive base ($\mathcal{N}_1.\mathrm{descriptive} = \mathcal{D} = \mathcal{N}_2.\mathrm{descriptive}$) such that $\mathcal{N}_1$ permits every action at every state ($\forall s, a,\ \mathcal{N}_1.\mathrm{permitted}(s, a)$) while $\mathcal{N}_2$ forbids every action at every state ($\forall s, a,\ \neg\mathcal{N}_2.\mathrm{permitted}(s, a)$). No inference operator $\mathrm{infer}$ from descriptive structures to permission predicates can simultaneously agree with both.
3. **Obstruction to Outcome Reduction for History-Sensitive Evaluations (`history_sensitive_evaluation_not_outcome_reducible`)**: Given an endpoint map $\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$ and a path evaluation $\mathrm{evaluation} : \mathrm{Path} \to \mathrm{Evaluation}$, whenever there exist two paths $p_1, p_2 \in \mathrm{Path}$ sharing the same terminal outcome $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ while differing in evaluation $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$, no outcome-only function $\mathrm{outcomeEvaluation} : \mathrm{Outcome} \to \mathrm{Evaluation}$ satisfies $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$.
:::

::: {.proof}
In Item 1, the first clause defines the constant norms $\lambda \_.\,u_1$ and $\lambda \_.\,u_2$ on the inhabited carrier $X$, while the second clause uses a colliding pair $q(x_1) = q(x_2)$ ($x_1 \neq x_2$) of a non-injective readout to construct a Boolean target separating $x_1$ and $x_2$. Item 2 pairs the common descriptive record $\mathcal{D}$ with the universally true predicate $\lambda s\,a.\,\mathrm{True}$ and the universally false predicate $\lambda s\,a.\,\mathrm{False}$, which disagree at the supplied action $a$ and therefore cannot both equal $\mathrm{infer}(\mathcal{D})$. Item 3 notes that $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$ and $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ would force $\mathrm{evaluation}(p_1) = \mathrm{evaluation}(p_2)$, contradicting the history-sensitive witness pair. The full proof is checked by the Lean 4 kernel.
:::

::: {.viz src="luck-and-agenda" preset="history" height="500"}
**One outcome, two verdicts: outcomes are not enough.** Gauguin's four paths from the worked example later in this section, placed by (artistic outcome, evaluation): $p_{\mathrm{G,succ}}$ and $p_{\mathrm{D,succ}}$ share the column $\mathtt{Masterpiece}$ yet are judged $\mathtt{VindicatedFault}$ and $\mathtt{AdmirableVirtue}$, while $p_{\mathrm{G,fail}}$ and $p_{\mathrm{D,fail}}$ share $\mathtt{NoMasterpiece}$ and are judged differently too. The two magenta lines are two witnesses of history sensitivity, and none of the $9$ maps $g$ gives $\mathrm{evaluation} = g \circ \mathrm{endpoint}$; gluing by equal outcome or equal evaluation merges all four paths into one class (item 3 of Theorem [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity]).
:::

## 6.1.3 Kant's Ought-Implies-Can, the Control Principle, and the Williams-Nagel Moral Luck Quotient

In the *Critique of Pure Reason* (A548/B576, A807/B835) and the *Groundwork of the Metaphysics of Morals* (1785), Immanuel Kant established two famous deontological pillars: **ought implies can** (*Sollen impliziert Können*)—normative obligation and blame presuppose that the required conduct lies within the agent's power to perform—and the resulting **Control Principle**—two agents or situations that are identical in everything within the agent's voluntary control ($\mathrm{control}(x_1) = \mathrm{control}(x_2)$) must receive the same moral evaluation ($\mathrm{evaluation}(x_1) = \mathrm{evaluation}(x_2)$). In algebraic terms, Kantian immunity to luck requires that **$\mathrm{evaluation} : X \to L$ factor through $\mathrm{control} : X \to B$** ($\mathrm{evaluation} = g \circ \mathrm{control}$).

In their classic 1976 symposium papers entitled "Moral Luck," Bernard Williams and Thomas Nagel demonstrated how pervasively ordinary ethical and legal assessments violate this factorization:

- Williams analyzed **Gauguin's choice** to abandon his family obligations for Tahiti to pursue artistic greatness: at the moment of decision, everything within Gauguin's control ($\mathrm{control}$) is fixed, yet whether his choice is retrospectively justified or condemned depends on external and constitutive contingencies—whether he avoids shipwreck and illness and succeeds in painting masterpieces;
- Nagel categorized **resultant luck** (whether a reckless driver happens to hit a pedestrian), **circumstantial luck**, **constitutive luck**, and **causal luck**, noting that stripping away every uncontrolled contingency shrinks the domain of pure control to a vanishing point.

Theorem [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient] proves both the finite descent equivalence (`moral_luck_descent_iff`) and the universal quotient resolution (`maximal_control_compatible_evaluation`): whenever an existing evaluative practice $\mathrm{evaluation}$ is contaminated by moral luck, passing to the quotient by the equivalence closure of "$\mathrm{evaluation}(x) = \mathrm{evaluation}(y)$ or $\mathrm{control}(x) = \mathrm{control}(y)$" yields the **finest (universal maximal) evaluation $\mathrm{fairEvaluation}$ that strictly satisfies the Kantian Control Principle while preserving all luck-free evaluative distinctions**.

::: {.theorem #thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient title="Moral Luck Descent Equivalence and Universal Maximal Control-Compatible Evaluation" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/MaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation"}
Let $X$ be a nonempty state space equipped with a control readout $\mathrm{control} : X \to B$ and a moral assessment $\mathrm{evaluation} : X \to L$. The following two theorems hold:

1. **Moral Luck Descent Criterion (`moral_luck_descent_iff`)**: For finite state, control-value, and evaluation-value types with $X$ nonempty, $\mathrm{evaluation}$ factors through $\mathrm{control}$ ($\exists g : B \to L,\ \mathrm{evaluation} = g \circ \mathrm{control}$) if and only if no two states agree on control while differing on evaluation:

   $$
   \big(\exists g : B \to L,\ \mathrm{evaluation} = g \circ \mathrm{control}\big) \iff \neg\big(\exists x_1, x_2 \in X,\ \mathrm{control}(x_1) = \mathrm{control}(x_2) \land \mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)\big).
   $$

2. **Universal Maximal Control-Compatible Evaluation Quotient (`maximal_control_compatible_evaluation`)**: On any nonempty state type $X$, let $\mathrm{fairKernel}(\mathrm{evaluation}, \mathrm{control})$ be the equivalence relation generated by $R(x, y) :\Longleftrightarrow \mathrm{evaluation}(x) = \mathrm{evaluation}(y) \lor \mathrm{control}(x) = \mathrm{control}(y)$, with quotient projection $\mathrm{fairEvaluation} : X \to X / \mathrm{fairKernel}$. Then:

   - $\mathrm{fairEvaluation}$ factors through both $\mathrm{evaluation}$ and $\mathrm{control}$ (so it coarsens the original assessment while strictly satisfying the Control Principle);
   - (Universal Maximality) Every candidate evaluation $\mathrm{candidate} : X \to Q$ that factors through both $\mathrm{evaluation}$ and $\mathrm{control}$ also factors through $\mathrm{fairEvaluation}$.
:::

::: {.proof}
In Item 1, if $\mathrm{evaluation} = g \circ \mathrm{control}$, then $\mathrm{control}(x_1) = \mathrm{control}(x_2)$ immediately gives $\mathrm{evaluation}(x_1) = \mathrm{evaluation}(x_2)$; conversely, fiber constancy defines $g$ on $\mathrm{range}(\mathrm{control})$, and nonemptiness of $X$ provides a default value in $L$ outside the image. In Item 2, by definition of `Relation.EqvGen`, both $\mathrm{evaluation}(x) = \mathrm{evaluation}(y)$ and $\mathrm{control}(x) = \mathrm{control}(y)$ imply $(x, y) \in \mathrm{fairKernel}$, so $\mathrm{fairEvaluation}$ factors through each readout; and for any $\mathrm{candidate}$ factoring through both readouts, its equality kernel contains both $\mathrm{ker}(\mathrm{evaluation})$ and $\mathrm{ker}(\mathrm{control})$ and hence contains their generated equivalence closure $\mathrm{fairKernel}$, yielding unique descent through $X / \mathrm{fairKernel}$. The full proof is checked by the Lean 4 kernel.
:::

::: {.example #ex-wp-ch06-s01-practical-syllogism-gauguin-luck-and-scale-reversal title="Hand Calculation of Williams's Gauguin Moral Luck Quotient Collapse and Inter-Doctrinal Scale Reversal"}
We trace two explicit finite calculations illustrating the theorems of this section:

1. **Williams's Gauguin Dilemma: History Sensitivity, Moral Luck Witness, and Kantian Quotient Collapse**:
   Consider a four-path space $\mathrm{Path} = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}, p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ representing an artist's choice between abandoning or fulfilling familial duties paired with lucky or unlucky artistic outcomes:

   - $p_{\mathrm{G,succ}}$: Gauguin chooses to abandon his duties ($\mathrm{control} = \mathtt{AbandonDuty}$) and through favorable external circumstances paints masterpieces ($\mathrm{endpoint} = \mathtt{Masterpiece}$, retrospective assessment $\mathrm{eval} = \mathtt{VindicatedFault}$);
   - $p_{\mathrm{G,fail}}$: Gauguin makes the exact same choice ($\mathrm{control} = \mathtt{AbandonDuty}$), but illness ruins his work ($\mathrm{endpoint} = \mathtt{NoMasterpiece}$, retrospective assessment $\mathrm{eval} = \mathtt{UnforgivenGuilt}$);
   - $p_{\mathrm{D,succ}}$: A dutiful artist fulfills family obligations ($\mathrm{control} = \mathtt{FulfillDuty}$) and also succeeds in painting local masterpieces ($\mathrm{endpoint} = \mathtt{Masterpiece}$, assessment $\mathrm{eval} = \mathtt{AdmirableVirtue}$);
   - $p_{\mathrm{D,fail}}$: The dutiful artist fulfills family obligations ($\mathrm{control} = \mathtt{FulfillDuty}$) without producing masterpieces ($\mathrm{endpoint} = \mathtt{NoMasterpiece}$, assessment $\mathrm{eval} = \mathtt{AdmirableVirtue}$).

   | Path $p \in \mathrm{Path}$ | Control Readout $\mathrm{control}(p)$ | Artistic Endpoint $\mathrm{endpoint}(p)$ | Retrospective Evaluation $\mathrm{eval}(p)$ | Maximal Control-Compatible Quotient $\mathrm{fairEvaluation}(p)$ |
   | :--- | :---: | :---: | :---: | :---: |
   | $p_{\mathrm{G,succ}}$ (abandon, success) | $\mathtt{AbandonDuty}$ | $\mathtt{Masterpiece}$ | $\mathtt{VindicatedFault}$ | $[p_{\mathrm{G}}] = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ |
   | $p_{\mathrm{G,fail}}$ (abandon, failure) | $\mathtt{AbandonDuty}$ | $\mathtt{NoMasterpiece}$ | $\mathtt{UnforgivenGuilt}$ | $[p_{\mathrm{G}}] = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ |
   | $p_{\mathrm{D,succ}}$ (fulfill, success) | $\mathtt{FulfillDuty}$ | $\mathtt{Masterpiece}$ | $\mathtt{AdmirableVirtue}$ | $[p_{\mathrm{D}}] = \{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ |
   | $p_{\mathrm{D,fail}}$ (fulfill, failure) | $\mathtt{FulfillDuty}$ | $\mathtt{NoMasterpiece}$ | $\mathtt{AdmirableVirtue}$ | $[p_{\mathrm{D}}] = \{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ |

   - **Failure of Outcome Reduction (Theorem [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity], clause (3))**: Paths $p_{\mathrm{G,succ}}$ and $p_{\mathrm{D,succ}}$ share the exact same terminal outcome $\mathrm{endpoint} = \mathtt{Masterpiece}$, yet $\mathrm{eval}(p_{\mathrm{G,succ}}) = \mathtt{VindicatedFault} \neq \mathtt{AdmirableVirtue} = \mathrm{eval}(p_{\mathrm{D,succ}})$. Hence no pure outcome function can recover $\mathrm{eval}$.
   - **Moral Luck Witness and Quotient Collapse (Theorem [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient])**: On $(p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}})$, $\mathrm{control}$ is identically $\mathtt{AbandonDuty}$ while $\mathrm{eval}$ diverges between $\mathtt{VindicatedFault}$ and $\mathtt{UnforgivenGuilt}$. Taking the equivalence closure generated by equal evaluation or equal control merges $\{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ into a single class $[p_{\mathrm{G}}]$ and $\{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ into a distinct class $[p_{\mathrm{D}}]$—recovering the exact Kantian deontological partition!

2. **Decision Sufficiency without Full Prediction and Inter-Doctrinal Scale Reversal (Theorem [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness])**:
   First, consider a two-state payoff table where state $s_1$ assigns $u(s_1, a_{\mathrm{true}}) = 10 > 2 = u(s_1, a_{\mathrm{false}})$ and state $s_2$ assigns $u(s_2, a_{\mathrm{true}}) = 4 > 1 = u(s_2, a_{\mathrm{false}})$. Although the constant belief readout $q(s_1) = q(s_2) = ()$ cannot distinguish the full payoff profile $(10, 2) \neq (4, 1)$, both states share the identical maximizing action set $T_{\mathrm{opt}}(s_1) = T_{\mathrm{opt}}(s_2) = \{a_{\mathrm{true}}\}$, making $q$ completely decision-sufficient.

   Second, under a uniform prior $1/2$ across doctrines $d \in \{\mathrm{true}, \mathrm{false}\}$, compare the two positive cardinal scales $(\alpha_1, \beta_1) = (3, 1)$ and $(\alpha_2, \beta_2) = (1, 3)$:

   | Cardinal Scale $(\alpha, \beta)$ | Doctrine $\mathrm{true}$ Payoffs $(\mathrm{true}, \mathrm{false})$ | Doctrine $\mathrm{false}$ Payoffs $(\mathrm{true}, \mathrm{false})$ | Expected Utilities $\big(\mathbb{E}[u(\cdot,\mathrm{true})],\ \mathbb{E}[u(\cdot,\mathrm{false})]\big)$ | Optimal Action |
   | :--- | :---: | :---: | :---: | :---: |
   | Scale 1: $(\alpha_1, \beta_1) = (3, 1)$ | $(3, 0)$ (strictly prefers $\mathrm{true}$) | $(0, 1)$ (strictly prefers $\mathrm{false}$) | $(1.5,\ 0.5)$ | $\mathrm{true}$ |
   | Scale 2: $(\alpha_2, \beta_2) = (1, 3)$ | $(1, 0)$ (strictly prefers $\mathrm{true}$) | $(0, 3)$ (strictly prefers $\mathrm{false}$) | $(0.5,\ 1.5)$ | $\mathrm{false}$ |

   While every intra-doctrinal strict ordinal preference is preserved, the aggregate expected-utility choice reverses from $\mathrm{true}$ to $\mathrm{false}$.
:::

::: {.viz src="luck-and-agenda" preset="gauguin" height="500"}
**Four life paths glue into two classes.** The four paths above, placed by (controlled choice, evaluation): $p_{\mathrm{G,succ}}$ and $p_{\mathrm{G,fail}}$, the same choice to abandon duty, share a column with different evaluations, a moral-luck witness. The rail glues the paths with equal control or equal evaluation pair by pair, and what remains are two cyan diagonal blocks, $\{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ and $\{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$, exactly the $\mathrm{fairEvaluation}$ column of the table. Of the $15$ partitions of the four paths only $2$ are coarser than both the evaluation kernel and the control kernel, and both are coarser than these two classes (Theorem [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient]).
:::

::: {.remark #rem-wp-ch06-s01-aristotle-anscombe-davidson-kant-williams-scope title="Formal Dialogue Across Aristotle, Hume, Kant, and Williams"}
The theorems in this section clarify how practical reasoning operates under bounded information and external contingency. First, Aristotle's practical syllogism and Anscombe-Davidson intentional explanation do not require full predictive omniscience: a coarse belief readout is decision-sufficient whenever its fibers preserve the maximizing action set (`decision_sufficiency_without_full_prediction`). Second, Hume's is-ought separation (`descriptive_structure_does_not_uniquely_determine_norms`) and normative scale non-uniqueness (`normative_scale_choice_nonuniqueness`) demonstrate that neither complete factual descriptions nor intra-doctrinal ordinal rankings can bypass substantive normative commitment. Third, Kant's Control Principle and Williams and Nagel's moral luck are unified by quotient algebra: `moral_luck_descent_iff` diagnoses any breach of ought-implies-can control factorization, while `maximal_control_compatible_evaluation` projects luck-contaminated assessments onto their finest luck-free Kantian quotient. In [Section 6.2](ch06-s02-hohfeldian-rights-and-rawlsian-veil-of-ignorance.md), we move from individual agency to interpersonal rights, Rawls's veil of ignorance, and democratic contestability.
:::
