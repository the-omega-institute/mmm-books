# Chapter 6 Ethics, Agency, and Political Philosophy: Practical Reason, Moral Luck, Role Symmetry, Rights, and Institutional Contestability

Across the preceding five chapters—from formal logic and diagonal negation ([Chapter 1](ch01-logic-and-foundations.md)), modal epistemology and belief revision ([Chapter 2](ch02-epistemology-and-belief-revision.md)), and philosophy of language and hermeneutics ([Chapter 3](ch03-language-reference-and-interpretation.md)) to analytic metaphysics and causation ([Chapter 4](ch04-metaphysics-identity-and-causation.md)) and philosophy of science and experimental design ([Chapter 5](ch05-philosophy-of-science-and-experiment.md))—we have examined how rational agents represent the world, refer to objects, and test empirical laws. Yet philosophy does not stop at *theoretical reason* ("What is the case?"); it culminates in *practical reason* ("What ought we to do, and what makes a legal or political order just?").

This chapter brings three foundational pillars of Western ethics, philosophy of action, and political and legal philosophy into machine-checked Lean 4 form:

- First, Aristotle's practical wisdom (*phronesis*), G. E. M. Anscombe's and Donald Davidson's accounts of intentional action and primary reasons, Michael Bratman's planning theory of self-constraint, and David Hume's is–ought gap under complete factual information;
- Second, Immanuel Kant's Control Principle versus Bernard Williams (1976) and Thomas Nagel (1976) on Moral Luck, together with universalizability and impartiality via role-permutation orbit factorization;
- Third, Wesley Newcomb Hohfeld's jural correlatives, Robert Nozick's rights as side-constraints, Ronald Dworkin's rights as trumps and hitting-set conflict repair, social contract theory (Hobbes, Locke, Rousseau, John Rawls, and T. M. Scanlon), and Philip Pettit's republican theory of freedom as non-domination, democratic contestability, and due-process appeals.

Following this chapter-level overview, two specialized subchapters examine individual practical deliberation and institutional justice in full technical detail:

- In [6.1 Aristotelian Practical Syllogism, Kantian Ought-Implies-Can, and Williams on Moral Luck](ch06-s01-aristotelian-practical-syllogism-and-moral-luck.md), we prove practical decision sufficiency without full prediction and inter-doctrinal scale reversal (Theorem [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness]), descriptive-normative separation and the irreducibility of history-sensitive evaluation to terminal outcomes (Theorem [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity]), and the Kantian control descent equivalence alongside the universal maximal control-compatible quotient for Williams's Gauguin dilemma (Theorem [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient]);
- In [6.2 Hohfeldian Rights Duality, Rawlsian Veil-of-Ignorance Symmetry, and Pettit's Republican Contestability](ch06-s02-hohfeldian-rights-and-rawlsian-veil-of-ignorance.md), we establish the separation of negative and positive rights at an empty action state and audit-log enforceability (Theorem [@thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability]), Rawlsian veil-of-ignorance role-orbit factorization, universal value invariance, symmetric surplus division, and uniform collective responsibility (Theorem [@thm-wp-ch06-s02-rawlsian-veil-orbit-symmetry-and-fair-division]), and the orthogonal separation of explainability and contestability alongside procedural blind spots, Condorcet majority cycles, and agenda manipulation (Theorem [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits]).

## 6.1 Practical Reason, Self-Constraint, the Is–Ought Gap, and Kant versus Nagel on Moral Luck

In Books III and VI of the *Nicomachean Ethics*, Aristotle characterized practical wisdom (*phronesis*) as deliberative excellence concerning what is conducive to the good life in concrete particulars. G. E. M. Anscombe's *Intention* (1957) highlighted that actions are intentional *under a description*, while Donald Davidson's "Actions, Reasons, and Causes" (1963) argued that rationalizing reasons are also causes. A longstanding puzzle asks whether external predictability undermines an agent's reflective autonomy.

Our theorem `external_prediction_compatible_with_reflective_autonomy` proves their **formal compatibility**: whenever an agent's reason description $\mathrm{reason}$ factors through an external observation readout $\mathrm{external}$, any policy $\mathrm{policy} \circ \mathrm{reason}$ can be predicted from the external readout, while a concrete Boolean witness simultaneously satisfies action availability and the agent's reflective approval ($\mathrm{approves}$) both before and after reflection. Complementing this, Michael Bratman's *Intention, Plans, and Practical Reason* (1987) models prior intentions as conduct-controlling commitments that filter subsequent deliberation: `appended_record_shrinks_consistent_actions` proves that appending a new commitment to an agent's ledger ($\mathrm{oldLedger} \mathbin{+\!+} [\mathrm{newRecord}]$) monotonically shrinks the set of consistent actions.

Even when an agent possesses **complete factual information**—modeled by an injective observation concept $q : X \to I$ that separates every pair of states—David Hume's famous observation in *A Treatise of Human Nature* (3.1.1) that an "ought" cannot be deduced from an "is" alone remains intact: `complete_information_permits_normative_divergence` establishes that on any nonempty domain, injectivity of the factual readout still permits divergent normative valuations whenever the normative codomain has at least two distinct values $u_1 \neq u_2$; and when $q$ is non-injective, even complete normative consensus ($\mathrm{NormativeConsensus}$) can coexist with a Boolean target that cannot be reconstructed from the shared factual readout.

When moral evaluation confronts external contingency, Immanuel Kant's opening claim in the *Groundwork of the Metaphysics of Morals* (1785)—that a good will is good not through what it effects or accomplishes, but through its willing alone—motivates the **Control Principle**: an agent is morally assessable only for factors under their control ($\mathrm{evaluation} = g \circ \mathrm{control}$). In their landmark 1976 symposium papers entitled "Moral Luck," Bernard Williams and Thomas Nagel challenged this principle across four dimensions of contingency:

1. **Resultant luck**: how an action turns out in its external consequences (such as whether an equally reckless driver happens to hit a pedestrian);
2. **Circumstantial luck**: the moral tests and situations one happens to face;
3. **Constitutive luck**: one's inclinations, temperament, and capacities;
4. **Causal luck**: how antecedent circumstances shape one's choices.

Our theorem `moral_luck_descent_iff` proves that on a finite nonempty domain, the Control Principle holds if and only if no pair of situations shares the same control readout while receiving different moral evaluations:

$$
\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation}).
$$

Moreover, when moral luck is present, `maximal_control_compatible_evaluation` constructs the **universal finest control-compatible evaluation** $\mathrm{fairEvaluation}$: taking the quotient by the equivalence closure of "equal evaluation or equal control" retains the maximal evaluative distinctions compatible with both the original assessment and the Control Principle:

$$
\mathrm{fairKernel}(\mathrm{evaluation}, \mathrm{control}) = \mathrm{EqvGen}\big(\{(x,y) \in X^2 \mid \mathrm{evaluation}(x) = \mathrm{evaluation}(y) \lor \mathrm{control}(x) = \mathrm{control}(y)\}\big).
$$

::: {.film src="reckless-drivers"}
Animation: for three drivers A, B, C the control readout $c$ is $\mathtt{Reckless}, \mathtt{Reckless}, \mathtt{Careful}$ and the outcome-sensitive evaluation $e$ is $\mathtt{MinorFault}, \mathtt{SevereGuilt}, \mathtt{Blameless}$; A and B share a control value but not an evaluation, so they form a moral-luck witness and no rule $g$ gives $e = g \circ c$; over all $216$ tables with three cases, two control values and three evaluation values, the Control Principle holds exactly when there is no witness; the equivalence closure of "equal evaluation or equal control" leaves the two fair classes $\{A, B\}$ and $\{C\}$ ([@thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry]).
:::

At the interpersonal level, the Golden Rule, Kant's Formula of Universal Law, R. M. Hare's universal prescriptivism, and Rawls's veil of ignorance all require normative rules to respect **role symmetry (impartiality)** under permutation of agent identities. Our orbit factorization theorems (`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`) prove that a two-place normative admission rule $\mathrm{admission} : X \to U \to I \to I \to \mathrm{Prop}$ is invariant under the full permutation group $\mathrm{Equiv.Perm}(I)$ acting simultaneously on actor and recipient if and only if it factors through the canonical role-orbit projection $\mathrm{roleOrbitProjection}$; and on any finite role carrier $I$, **invariance under pairwise role swaps (transpositions) is necessary and sufficient for full permutation invariance**:

$$
\big(\forall i, j \in I,\ \mathrm{RoleInvariant}(\mathrm{admission}, \mathrm{roleSwap}(i,j))\big) \iff \big(\forall \sigma \in \mathrm{Equiv.Perm}(I),\ \mathrm{RoleInvariant}(\mathrm{admission}, \sigma)\big).
$$

::: {#def-wphil-ch06-control-principle-and-contestability .definition title="The Control Principle, Moral Luck Witnesses, Role-Permutation Orbits, and Institutional Contestability"}
Let $X$ be a type of situations or states.

1. **The Control Principle and Moral Luck Witnesses**: Given a control readout $\mathrm{control} : X \to B$ and a moral evaluation $\mathrm{evaluation} : X \to L$, the **Control Principle** $\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation})$ holds if $\exists g : B \to L,\ \mathrm{evaluation} = g \circ \mathrm{control}$. A **moral luck witness** $\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$ is a pair $x_1, x_2 \in X$ such that $\mathrm{control}(x_1) = \mathrm{control}(x_2)$ and $\mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)$.
2. **Role-Permutation Invariance**: For an admission predicate $\mathrm{admission} : X \to U \to I \to I \to \mathrm{Prop}$ and a permutation $\sigma \in \mathrm{Equiv.Perm}(I)$, define:

   $$
   \mathrm{RoleInvariant}(\mathrm{admission}, \sigma) :\Longleftrightarrow \forall x, u, i, j,\ \mathrm{admission}(x, u, \sigma(i), \sigma(j)) \leftrightarrow \mathrm{admission}(x, u, i, j).
   $$

3. **Full Contestability and Challenge-Blind Review**: Given an error predicate $\mathrm{Erroneous} : \mathrm{State} \to \mathrm{Prop}$, applicability and validity relations $\mathrm{Applicable}, \mathrm{Valid} : \mathrm{State} \to \mathrm{Challenge} \to \mathrm{Prop}$, a challenge adjudication map $\mathrm{judgment} : \mathrm{Challenge} \to \mathrm{State} \to \mathrm{Outcome}$, and a required outcome $\mathrm{target} : \mathrm{State} \to \mathrm{Outcome}$, an institution is **fully contestable (`FullyContestable`)** if for every erroneous state $s$, there exists a challenge $c$ such that $\mathrm{Applicable}(s,c) \land \mathrm{Valid}(s,c) \land \mathrm{judgment}(c,s) = \mathrm{target}(s)$. A review map $\mathrm{review} : \mathrm{State} \to \mathrm{Outcome}$ is **challenge-blind (`ChallengeBlind`)** if it assigns equal outcomes to any two states that receive identical responses across all challenges.
:::

::: {#thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry .theorem lean="D5/S3/ConceptDynamics/Agency/BoundaryRelativeAgency.boundary_relative_agency D5/S3/ConceptDynamics/Agency/ExternalPredictionReflectiveAutonomy.external_prediction_compatible_with_reflective_autonomy D5/S3/ConceptDynamics/Agency/SelfConstraintMonotonicity.appended_record_shrinks_consistent_actions D5/S3/ConceptDynamics/Deliberation/InformationCompleteNormativeDivergence.complete_information_permits_normative_divergence D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/MaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization" title="Boundary-Relative Agency, Self-Constraint Monotonicity, the Is–Ought Gap, Moral Luck Descent, and Role-Orbit Factorization"}
For practical agency, normative deliberation, moral luck, and role symmetry, the following six propositions hold:

1. **Boundary-Relative Agency and Decision-to-Action Control (`boundary_relative_agency`)**: Whenever $\mathrm{action} = \mathrm{actionFromDecision} \circ (\mathrm{update} \circ \mathrm{pastChoice})$, satisfaction of the Control Principle for the decision map relative to an observer readout implies the Control Principle for the downstream action; conversely, a moral luck witness at the decision level paired with an injective $\mathrm{actionFromDecision}$ refutes the Control Principle for the action.
2. **Compatibility of External Prediction with Reflective Autonomy (`external_prediction_compatible_with_reflective_autonomy`)**: If $\mathrm{Refines}(\mathrm{reason}, \mathrm{external})$, then any reason-governed policy $\mathrm{policy} \circ \mathrm{reason}$ factors through $\mathrm{external}$; moreover, an explicit Boolean model realizes external predictability alongside action availability and reflective endorsement ($\mathrm{approves}$) before and after reflection.
3. **Monotone Contraction under Appended Self-Commitments (`appended_record_shrinks_consistent_actions`)**: At any state $s$, appending a new commitment record monotonically shrinks the set of consistent actions:

   $$
   \{a \mid \forall r \in \mathrm{oldLedger} \mathbin{+\!+} [\mathrm{newRecord}],\ \mathrm{consistent}(s,r,a)\} \subseteq \{a \mid \forall r \in \mathrm{oldLedger},\ \mathrm{consistent}(s,r,a)\}.
   $$

4. **Normative Divergence under Complete Factual Information (`complete_information_permits_normative_divergence`)**: On any nonempty carrier $X$, even if the factual readout $q : X \to I$ is injective, any two distinct normative values $u_1 \neq u_2$ admit divergent normative evaluations on $X$; when $q$ is not injective, two evaluations in full normative consensus ($\mathrm{NormativeConsensus}$) can still fail to recover a Boolean target through $q$.
5. **Moral Luck Descent Equivalence and Maximal Control-Compatible Evaluation (`moral_luck_descent_iff`, `maximal_control_compatible_evaluation`)**: On a finite nonempty carrier, $\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$; on any nonempty carrier, the common coarsening quotient $\mathrm{fairEvaluation}$ is refined by both $\mathrm{evaluation}$ and $\mathrm{control}$, and every candidate evaluation refined by both factors through $\mathrm{fairEvaluation}$.
6. **Role-Orbit Factorization and Finite Role-Swap Generation (`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`)**: An admission predicate is invariant under all role permutations $\sigma \in \mathrm{Equiv.Perm}(I)$ if and only if it factors through $\mathrm{roleOrbitProjection}$; when $I$ is finite, full permutation invariance is equivalent to invariance under all pairwise transpositions $\mathrm{roleSwap}(\mathrm{actor}, \mathrm{recipient})$.
:::

::: proof
Item 1 composes factorization maps and uses injectivity of $\mathrm{actionFromDecision}$ to preserve disequality on moral luck witnesses. Item 2 composes the refinement factor with $\mathrm{policy}$ and exhibits the Boolean witness with identity reflection. Item 3 follows from list membership monotonicity along `oldLedger ++ [newRecord]`. Item 4 uses constant valuations $u_1 \neq u_2$ when $q$ is injective and separates a collided fiber pair when $q$ is non-injective. Item 5 uses quotient descent and the universal property of the equivalence closure `Relation.EqvGen.setoid`. Item 6 follows from orbit quotient factorization and the generation of finite symmetric groups by transpositions. The full proof is checked by the Lean kernel.
:::

## 6.2 Rights as Side-Constraints, Social Contract Refinement, and Pettit's Republican Contestability

In political and legal philosophy, Wesley Newcomb Hohfeld (1919) analyzed claim-rights via their correlative duties, Robert Nozick (*Anarchy, State, and Utopia*, 1974) modeled rights as **side-constraints** bounding the admissible trajectory of actions, and Ronald Dworkin (*Taking Rights Seriously*, 1977) defended rights as normative trumps over aggregate utility. The first three clauses of Theorem [@thm-wphil-ch06-rights-contracts-and-republican-contestability] formalize the preservation, enforcement, and conflict resolution of rights:

- **Compositional Preservation of Side-Constraints (`finite_action_sequence_preserves_rights`)**: If every authorized atomic action maps a rights-respecting safe set $\mathrm{safe} \subseteq \mathrm{State}$ into itself, then every finite action sequence executed via $\mathrm{foldl}$ preserves $\mathrm{safe}$;
- **Audit-Log Enforceability of Hohfeldian Duty Violations (`violation_enforceability_criterion`)**: An exact log-based enforcer $\mathrm{enforcer} : \mathrm{Log} \to \mathrm{Bool}$ satisfying $\mathrm{violation} = \mathrm{enforcer} \circ \mathrm{auditLog}$ exists if and only if $\mathrm{violation}$ factors through $\mathrm{auditLog}$; whenever a compliant event and a violating event collide in the audit log, every enforcer errs on at least one of them;
- **Hitting-Set Criterion for Rights Conflict Repair (`repair_hits_every_conflict_core`)**: Under a downward-closed satisfiability predicate $\mathrm{Satisfiable}$ on sets of rights, any successful amendment or exception set $\mathrm{modified}$ that restores satisfiability ($\mathrm{Satisfiable}(\mathrm{rights} \setminus \mathrm{modified})$) must intersect every unsatisfiable conflict core $\mathrm{core} \subseteq \mathrm{rights}$ ($(\mathrm{modified} \cap \mathrm{core}).\mathrm{Nonempty}$).

Before asking how contracts are refined, we should ask why a contract is needed at all. The state of nature in Chapters 13–17 of Hobbes's *Leviathan* (1651), and Hume's contrast in the *Treatise* (Book III, Part 2, Section 7) between two neighbours who can agree to drain a meadow and a thousand persons who can hardly do so, can both be written as an $n$-person public-goods game: each person decides whether to contribute; the cost $c$ of a contribution falls on the contributor alone, while the benefit $b$ it produces is shared equally among all $n$ people.

::: {#thm-wphil-ch06-public-goods-dilemma-and-incentive-threshold .theorem lean="D5/S3/ConceptDynamics/DecisionValueScale/PublicGoodsDominanceWelfareContrast.public_goods_dominance_welfare_contrast D5/S3/ConceptDynamics/DecisionValue/ContributionIncentiveThreshold.contribution_incentive_threshold" title="The Public-Goods Dilemma and the Contribution Incentive Threshold"}
Let $n \ge 2$, and let real numbers $b, c$ satisfy $c < b$ (contribution is socially beneficial) and $b / n < c$ (contribution is privately costly). For an action profile $a : \{1, \dots, n\} \to \mathrm{Bool}$ ($a_j = \mathrm{true}$ means that agent $j$ contributes) and a compensation $s \in \mathbb{R}$, let the utility of agent $i$ be

$$u_i^{s}(a) := \frac{b}{n} \sum_{j=1}^{n} [a_j] - c\,[a_i] + s\,[a_i],$$

where $[a_j]$ is $1$ if $a_j = \mathrm{true}$ and $0$ otherwise.

1. **Free-riding dominance and the welfare contrast** (`public_goods_dominance_welfare_contrast`): Without compensation ($s = 0$),
   - for every agent $i$ and every profile $a$, setting $a_i$ to noncontribution yields strictly higher utility than setting it to contribution;
   - total welfare satisfies $\sum_i u_i^{0}(a) = (b - c) \sum_j [a_j]$;
   - total welfare is maximized when everyone contributes;
   - total welfare when everyone contributes strictly exceeds total welfare when no one contributes.
2. **Contribution incentive threshold** (`contribution_incentive_threshold`):
   - contribution is weakly dominant (for every $i$ and $a$, setting $a_i$ to contribution is no worse than setting it to noncontribution) if and only if $s \ge c - b / n$;
   - if $s > c - b / n$, contribution is strictly dominant;
   - $c - b / n$ is the least compensation that makes contribution weakly dominant.
:::

::: {.proof}
With the others' actions fixed, switching agent $i$ from noncontribution to contribution changes $i$'s utility by $b / n - c + s$. For Clause 1, take $s = 0$: by $b / n < c$ the change is negative, so noncontribution is strictly dominant; summing over $i$, each contribution brings everyone together a benefit of $n \cdot (b / n) = b$ at a cost of $c$, so total welfare is $(b - c) \sum_j [a_j]$, which by $c < b$ is maximal under full contribution and strictly exceeds the value $0$ under zero contribution. For Clause 2, contribution is weakly dominant if and only if $b / n - c + s \ge 0$, strictly dominant when $b / n - c + s > 0$, and the least compensation achieving weak dominance is $c - b / n$. The full proof is checked by the Lean kernel.
:::

Clause 1 is the exact skeleton of the Hobbesian state of nature: the outcome when everyone pursues their own interest (no one contributes, total welfare $0$) is strictly worse than universal cooperation (total welfare $n(b - c)$), and the shortfall depends on no one's malice or irrationality, only on the structure "private costs, public benefits." Clause 2 states the minimal task of an enforcing institution: a net incentive of at least $c - b / n$ for each contributor makes contribution a dominant strategy (hand derivation: an equal fine on noncontributors has the same effect). Whether this incentive should be supplied by an absolute sovereign (Hobbes), a limited government (Locke), or the general will (Rousseau) is a normative choice outside the theorem (`MODEL`).

Once a contract is needed, the question turns to its content. In **social contract theory** (Hobbes, Locke, Rousseau, Rawls's *A Theory of Justice*, and Scanlon's *What We Owe to Each Other*), an institutional compact can be represented as an assumption–guarantee pair $(A, G)$: an implementation that honors a stronger compact $(A', G')$ under wider circumstances $A \subseteq A'$ and tighter guarantees $G' \subseteq G$ automatically fulfills the weaker compact $(A, G)$ (`strong_contract_refines_weak`):

$$
(A \subseteq A' \land G' \subseteq G \land \forall i \in A',\ \mathrm{implementation}(i) \in G') \implies \forall i \in A,\ \mathrm{implementation}(i) \in G.
$$

Yet normative justification must be paired with evidentiary verifiability: whenever two states share identical verification evidence ($\mathrm{verification}(x) = \mathrm{verification}(y)$) while carrying distinct obligations ($\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$), no contract conditioned solely on that verification interface can enforce the obligation across both states (`verification_collision_contract_incomplete`).

Finally, Philip Pettit's *Republicanism: A Theory of Freedom and Government* (1997) defines political liberty as **non-domination** secured by **democratic contestability**: citizens must possess not merely a passive right to receive public explanations of official decisions, but an effective appellate channel to challenge and overturn erroneous exercises of power. Our concluding theorems establish three foundational results on contestability and due process:

1. Under full contestability, the error subtype always admits an exact corrective challenge-review mechanism (`full_contestability_yields_correct_review`);
2. A universally accurate challenge-blind review map exists if and only if challenge responses separate all outcome-disagreement pairs (`correct_challenge_blind_review_exists_iff_coverage`):

   $$
   \left(\exists \mathrm{review} : \mathrm{State} \to \mathrm{Outcome},\ \mathrm{ChallengeBlind}(\mathrm{ask}, \mathrm{review}) \land \forall s,\ \mathrm{review}(s) = \mathrm{required}(s)\right) \iff \left(\forall s, t,\ (\forall c,\ \mathrm{ask}(c,s) = \mathrm{ask}(c,t)) \implies \mathrm{required}(s) = \mathrm{required}(t)\right);
   $$

3. Crucially, **`explainable_not_contestable`** proves that a decision rule can be $100\%$ transparent and recoverable from public language while remaining completely uncontestable on appeal when the case record and appeal interface erase the decisive factual coordinate.

::: {#thm-wphil-ch06-rights-contracts-and-republican-contestability .theorem lean="D5/S3/ConceptDynamics/Rights/FiniteActionRightsInvariance.finite_action_sequence_preserves_rights D5/S3/ConceptDynamics/Rights/ViolationEnforceabilityCriterion.violation_enforceability_criterion D5/S3/ConceptDynamics/Rights/ConflictRepairHittingSet.repair_hits_every_conflict_core D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete D5/S3/ConceptDynamics/Contestability/FullContestability.full_contestability_yields_correct_review D5/S3/ConceptDynamics/Contestability/InvisibleDefectUnrepairable.correct_challenge_blind_review_exists_iff_coverage D5/S3/ConceptDynamics/Appeal/ExplainableNotContestable.explainable_not_contestable" title="Rights Invariance, Conflict-Core Hitting Sets, Social Contract Refinement, and Republican Contestability"}
For rights side-constraints, social contracts, republican contestability, and due-process appeals, the following six propositions hold:

1. **Finite-Sequence Invariance of Rights Side-Constraints (`finite_action_sequence_preserves_rights`)**: If every atomic action $a$ satisfies $\mathrm{MapsTo}(\mathrm{act}(a), \mathrm{safe}, \mathrm{safe})$, then for every finite sequence $\mathrm{actions} : \mathrm{List}\,\mathrm{Action}$, its sequential execution via $\mathrm{foldl}$ maps $\mathrm{safe}$ into $\mathrm{safe}$.
2. **Audit-Log Enforceability Criterion for Rights Violations (`violation_enforceability_criterion`)**: On a nonempty event space, an exact enforcer $\mathrm{enforcer} : \mathrm{Log} \to \mathrm{Bool}$ with $\mathrm{violation} = \mathrm{enforcer} \circ \mathrm{auditLog}$ exists if and only if $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{violation}), \mathrm{auditLog})$; on any log-colliding pair with $\mathrm{auditLog}(e) = \mathrm{auditLog}(e')$ and $\mathrm{violation}(e) \neq \mathrm{violation}(e')$, every enforcer misclassifies $e$ or $e'$.
3. **Hitting-Set Necessity for Rights Conflict Repair (`repair_hits_every_conflict_core`)**: If $\mathrm{Satisfiable}$ is downward closed and removing $\mathrm{modified}$ from $\mathrm{rights}$ restores satisfiability ($\mathrm{Satisfiable}(\mathrm{rights} \setminus \mathrm{modified})$), then every unsatisfiable conflict core $\mathrm{core} \subseteq \mathrm{rights}$ has nonempty intersection with $\mathrm{modified}$ ($(\mathrm{modified} \cap \mathrm{core}).\mathrm{Nonempty}$).
4. **Social Contract Refinement and Verification-Collision Incompleteness (`strong_contract_refines_weak`, `verification_collision_contract_incomplete`)**: If $A \subseteq A'$, $G' \subseteq G$, and $\forall i \in A',\ \mathrm{implementation}(i) \in G'$, then $\forall i \in A,\ \mathrm{implementation}(i) \in G$; conversely, if $\mathrm{verification}(x) = \mathrm{verification}(y)$ while $\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$, no map $\mathrm{contract} : \mathrm{Verification} \to \mathrm{Obligation}$ satisfies $\mathrm{obligation} = \mathrm{contract} \circ \mathrm{verification}$.
5. **Republican Full Contestability and Challenge-Blind Review Coverage (`full_contestability_yields_correct_review`, `correct_challenge_blind_review_exists_iff_coverage`)**: Under $\mathrm{FullyContestable}$, the error subtype admits a challenge selector and a challenge-blind review map $\mathrm{review}$ that recovers $\mathrm{target}$ on every erroneous state; globally, a universally correct challenge-blind review map exists if and only if challenge responses separate every state pair requiring distinct outcomes ($\forall s, t,\ (\forall c,\ \mathrm{ask}(c,s) = \mathrm{ask}(c,t)) \implies \mathrm{required}(s) = \mathrm{required}(t)$).
6. **Separation of Public Explainability from Appellate Contestability (`explainable_not_contestable`)**: On $\mathrm{Bool} \times \mathrm{Bool}$, there exist $\mathrm{ruleReadout}$, $\mathrm{languageReadout}$, $\mathrm{caseReadout}$, $\mathrm{appealReadout}$, and $\mathrm{target}$ such that the rule is fully recoverable from public language ($\mathrm{Refines}(\mathrm{ruleReadout}, \mathrm{languageReadout})$), yet $\mathrm{target}$ fails to factor through the combined case-and-appeal evidence ($\neg\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{target}), \mathrm{conceptJoin}(\mathrm{caseReadout}, \mathrm{appealReadout}))$), with two explicit cases sharing identical case and appeal records while requiring opposite outcomes.
:::

::: proof
Item 1 proceeds by induction on the list $\mathrm{actions}$. Item 2 applies universal sufficiency factorization and pigeonhole contradiction on collided log fibers. In Item 3, if $\mathrm{modified} \cap \mathrm{core}$ were empty, $\mathrm{core} \subseteq \mathrm{rights} \setminus \mathrm{modified}$ would be satisfiable by downward closure, contradicting $\neg\mathrm{Satisfiable}(\mathrm{core})$. Item 4 follows from set inclusion $A \subseteq A'$ and $G' \subseteq G$, and from the fact that any factored map is constant on verification fibers. Item 5 selects a valid challenge per erroneous state and characterizes quotient descent by kernel inclusion. Item 6 sets $\mathrm{publicRule} = \mathrm{coarseCase} = \mathrm{Prod.fst}$, $\mathrm{noAppealEvidence} \equiv \mathrm{false}$, and $\mathrm{classificationTarget} = \mathrm{Prod.snd}$ on $\mathrm{Bool} \times \mathrm{Bool}$, witnessing collision between $(\mathrm{false},\mathrm{false})$ and $(\mathrm{false},\mathrm{true})$. The full proof is checked by the Lean kernel.
:::

::: {#ex-wphil-ch06-nagel-driver-luck-and-explainable-uncontestable .example title="Hand Calculation of Nagel's Reckless Drivers and the Explainable-Yet-Uncontestable Tribunal"}
We work out two concrete finite examples illustrating Theorem [@thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry] and Theorem [@thm-wphil-ch06-rights-contracts-and-republican-contestability]:

1. **Nagel's Two Reckless Drivers and Quotient Collapse to the Common Coarsening**:
   Following Nagel (1976), consider three driving situations $X = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}, x_{\mathrm{careful}}\}$:

   - $x_{\mathrm{safe}}$: Driver 1 drives recklessly with worn brakes (control readout $c(x_{\mathrm{safe}}) = \mathtt{Reckless}$), encounters no pedestrian, and arrives home without incident (outcome-sensitive evaluation $e(x_{\mathrm{safe}}) = \mathtt{MinorCitation}$);
   - $x_{\mathrm{hit}}$: Driver 2 makes the exact same reckless choice ($c(x_{\mathrm{hit}}) = \mathtt{Reckless}$), but a pedestrian steps into the crosswalk, resulting in fatal injury ($e(x_{\mathrm{hit}}) = \mathtt{ManslaughterBlame}$);
   - $x_{\mathrm{careful}}$: Driver 3 inspects the brakes and drives prudently ($c(x_{\mathrm{careful}}) = \mathtt{Prudent}$), arriving safely ($e(x_{\mathrm{careful}}) = \mathtt{Blameless}$).

   | Driving Situation $x \in X$ | Control Readout $c(x)$ | Outcome-Sensitive Evaluation $e(x)$ | Control-Compatible Quotient $\mathrm{fairEvaluation}(x)$ |
   | :--- | :---: | :---: | :---: |
   | $x_{\mathrm{safe}}$ (reckless, clear road) | $\mathtt{Reckless}$ | $\mathtt{MinorCitation}$ | $[x_{\mathrm{safe}}] = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$ |
   | $x_{\mathrm{hit}}$ (reckless, pedestrian present) | $\mathtt{Reckless}$ | $\mathtt{ManslaughterBlame}$ | $[x_{\mathrm{hit}}] = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$ |
   | $x_{\mathrm{careful}}$ (prudent inspection) | $\mathtt{Prudent}$ | $\mathtt{Blameless}$ | $[x_{\mathrm{careful}}] = \{x_{\mathrm{careful}}\}$ |

   Because $c(x_{\mathrm{safe}}) = c(x_{\mathrm{hit}}) = \mathtt{Reckless}$ whereas $e(x_{\mathrm{safe}}) \neq e(x_{\mathrm{hit}})$, the pair $(x_{\mathrm{safe}}, x_{\mathrm{hit}})$ is a formal **moral luck witness** ($\mathrm{MoralLuckWitness}(c, e)$), proving that $e$ violates the Kantian Control Principle. Passing to the universal control-compatible quotient $\mathrm{fairEvaluation}(e, c)$ takes the equivalence closure generated by $e(x) = e(y) \lor c(x) = c(y)$, collapsing $\{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$ into a single equivalence class (fault assessed purely on reckless agency) while keeping $\{x_{\mathrm{careful}}\}$ distinct.
2. **A $100\%$ Explainable Yet $0\%$ Contestable Decision Rule on $\mathrm{Bool} \times \mathrm{Bool}$**:
   Let each case be a pair $x = (b_1, b_2) \in \mathrm{Bool} \times \mathrm{Bool}$, where $b_1$ is a coarse administrative checkbox and $b_2$ is the decisive substantive fact ($\mathrm{target}(b_1, b_2) = b_2$). The agency applies the rule $\mathrm{publicRule}(b_1, b_2) = b_1$ and publishes its full rule in public language $\mathrm{languageReadout}(b_1, b_2) = b_1$, achieving **complete public explainability** ($\mathrm{publicRule} = \mathrm{id} \circ \mathrm{languageReadout}$). However, the case docket $\mathrm{coarseCase}(b_1, b_2) = b_1$ omits $b_2$, and the rubber-stamp appellate channel $\mathrm{noAppealEvidence}(b_1, b_2) = \mathrm{false}$ admits no new factual evidence. Comparing $x_1 = (\mathrm{false}, \mathrm{false})$ and $x_2 = (\mathrm{false}, \mathrm{true})$:

   - Substantive justice requires opposite outcomes: $\mathrm{target}(x_1) = \mathrm{false} \neq \mathrm{true} = \mathrm{target}(x_2)$;
   - Yet the combined case-plus-appeal record is identical: $(\mathrm{coarseCase}(x_1), \mathrm{noAppealEvidence}(x_1)) = (\mathrm{false}, \mathrm{false}) = (\mathrm{coarseCase}(x_2), \mathrm{noAppealEvidence}(x_2))$.

   Litigant $x_2$ receives a perfectly transparent explanation of how the rule operated, yet no appellate reviewer reading the docket and appeal transcript can ever distinguish $x_2$ from $x_1$ to repair the wrong.
:::

::: {#rem-wphil-ch06-kant-williams-nagel-rawls-pettit-literature .remark title="Historical Literature Positioning and Formal Evidence Boundaries"}
This chapter anchors canonical arguments from Aristotle's *Nicomachean Ethics*, Hume's *Treatise of Human Nature* (1739), Kant's *Groundwork of the Metaphysics of Morals* (1785), Hohfeld's *Fundamental Legal Conceptions* (1919), Anscombe's *Intention* (1957), Davidson's "Actions, Reasons, and Causes" (1963), Rawls's *A Theory of Justice* (1971), Nozick's *Anarchy, State, and Utopia* (1974), Williams and Nagel's "Moral Luck" symposium (1976), Dworkin's *Taking Rights Seriously* (1977), Bratman's *Intention, Plans, and Practical Reason* (1987), Pettit's *Republicanism* (1997), and Scanlon's *What We Owe to Each Other* (1998) in Lean 4 kernel theorems. Regarding formal evidence boundaries:

- First, six theorems—`external_prediction_compatible_with_reflective_autonomy`, `appended_record_shrinks_consistent_actions`, `finite_action_sequence_preserves_rights`, `strong_contract_refines_weak`, `verification_collision_contract_incomplete`, and `correct_challenge_blind_review_exists_iff_coverage`—are structural statements about explicit models or given predicates. Their axiom dependence follows the ledger at the end of the book, which marks unrecorded declarations "axiom dependence unknown" (see [Appendix A](appendix-a.md));
- Second, the role-orbit factorization theorems capture formal impartiality under identity relabeling, leaving substantive debates over which maxims can be willed without contradiction or how Rawls's difference principle weights worst-off positions to the specification of the admission predicate and guarantee set $G$. In the [Coda](coda.md), we synthesize all six chapters and examine the ultimate limits of self-referential governance, constitutional deadlock, and institutional capture.
:::
