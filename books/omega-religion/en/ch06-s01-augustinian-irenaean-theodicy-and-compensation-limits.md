# 6.1 Augustinian and Irenaean Theodicies, Functional Utility Compensation, and Ineliminable Trauma Residuals

In the introduction to Chapter 6, we posed a decisive question for comparative religion and formal theology: when confronting innocent suffering and irreversible historical loss, does religious redemption promise merely a balanced scalar score on an aggregate utility ledger (**functional compensation**), or the recovery of the singular person and broken relationship itself (**biographical identity restoration**)? This section examines the major classical paradigms of theodicy—**Augustine's privation and free-will theodicy**, **Irenaeus and John Hick's soul-making pedagogy**, and **G. W. Leibniz's scalar utility optimization**—proving the strict formal asymmetry between functional compensation and biographical restoration and deriving the exact injectivity criterion for trauma-residual rollback.

In the history of religious thought, the first great structural tension of theodicy erupts in the Book of Job. Job's three friends (Eliphaz, Bildad, and Zophar) defend a closed retributive calculus claiming that outward suffering always factors through the sufferer's own culpable volitional control. The Book of Job first dismantles this denial of moral luck, and then poses a lasting hermeneutic puzzle in its epilogue (Job 42:10–17): even when Job receives double his former livestock and ten new children—restoring and doubling his aggregate functional wealth score—the ten singular children who perished in the desert wind are not thereby restored as the unique persons they were. A second tension divides the Christian theological tradition into two classic trajectories: Augustine (*Confessions* VII.12; *Enchiridion* 11–14; *De Civitate Dei* XI–XII) defines evil as the privation of good (*privatio boni*) and anchors moral evaluation in volitional control (*liberum arbitrium*), while Irenaeus of Lyons (*Adversus Haereses* IV.37–39), systematically developed in modern philosophy of religion by John Hick (*Evil and the God of Love*, 1966), models earthly trial as a developmental "vale of soul-making" in which finite creatures progressively repair spiritual defects. In early modernity, Leibniz (*Essais de Théodicée*, 1710) sought to combine distinct theological goods into a single scalar expected-utility functional, arguing that the actual world uniquely maximizes aggregate value.

In this section, we audit these four claims through seven axiom-free theorems verified in the Lean 4 kernel: first, we prove that biographical identity restoration strictly implies functional compensation while the converse fails, and that exact full-state rollback exists if and only if the joint record of post-trauma state and memory log is injective; second, we prove finite-step termination for monotone soul-making defect repairs alongside the invariant-concept obstruction showing when immanent one-step actions cannot remedy a fallen state; third, we establish the moral-luck descent criterion and prove that varying positive scale weights reverses Leibnizian global utility rankings while preserving every within-doctrine preference order.

---

## 6.1.1 Formal Definitions of Biographical Identity, Joint-Record Rollback, Finite Defect Repair, and Multi-Doctrine Utility Scales

To analyze the Book of Job, Augustine, Irenaeus, and Leibniz within a unified mathematical framework, we distinguish four formal structures on a state space $X$: an agent's **singular biographical identity readout** $\mathrm{identity}$ versus a coarse **scalar functional utility readout** $\mathrm{value}$; the **joint record** $\mathrm{conceptJoin}(U, L)$ pairing the post-trauma visible state update $U : X \to Y$ with the retained biographical memory log $L : X \to M$; the **monotone defect-repair operator** of soul-making pedagogy over a finite defect domain $D$; and the **volitional control readout** $\mathrm{control}$ paired with **retributive or moral evaluation** $\mathrm{evaluation}$. We state these definitions below (see [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale]).

::: {.definition #def-rel-ch06-s01-theodicy-compensation-rollback-and-scale title="Biographical Identity Restoration, Functional Compensation, Joint-Record Rollback, Finite Defect Repair, and Moral-Luck Control Descent"}
In our formal model (**MODEL**) of theodicy, trauma repair, and value-scale aggregation, we define four core structures:

1. **Biographical Identity Restoration versus Scalar Functional Compensation**: Let $X$ be a state space of persons and relationships, $\mathrm{identity} : \mathrm{Concept}(X, \mathrm{IdentityValue})$ an irreplaceable biographical identity readout, and $\mathrm{value} : \mathrm{Concept}(X, \mathrm{FunctionalValue})$ a scalar or coarse functional utility readout satisfying $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$. Under a trauma transformation $\mathrm{harm} : X \to X$ and a repair transformation $\mathrm{repair} : X \to X$, the system achieves **biographical identity restoration** if $\forall x \in X,\, \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$, and achieves **functional utility compensation** if $\forall x \in X,\, \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)$.
2. **Exact Rollback via Joint State-and-Memory Record**: On an inhabited original state space $X$, let $U : X \to Y$ be the post-trauma state update and $L : X \to M$ the retained biographical memory or witness log. Their **joint record** is the concept join $\mathrm{conceptJoin}(U, L) : X \to Y \times M$. The system admits **exact full-state rollback** if there exists a recovery map $R : Y \times M \to X$ satisfying $\forall x \in X,\, R(\mathrm{conceptJoin}(U, L)(x)) = x$.
3. **Irenaean Finite Defect-Set Repair and Invariant-Concept Remedy Obstruction**: Over subsets of a finite defect type $D$, an iterative defect sequence $D_n \subseteq D$ is a **monotone progressive defect repair** if each step introduces no new defects ($D_{n+1} \subseteq D_n$) and strictly alters every non-empty defect set ($D_n \neq \emptyset \implies D_{n+1} \neq D_n$). On a state space $\mathrm{State}$, let $\mathrm{allowed} \subseteq \mathrm{Action}$ be a set of admissible immanent actions, $\mathrm{step} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ the transition map, $\mathrm{concept} : \mathrm{State} \to \mathrm{ConceptValue}$ the evaluated condition concept, and $\mathrm{evaluate} : \mathrm{ConceptValue} \to \mathrm{Outcome}$ the outcome valuation.
4. **Volitional Control Principle and Moral-Luck Witnesses**: On a finite inhabited state space $X$ with finite codomains $B, L$, let $\mathrm{control} : X \to B$ read out an agent's volitional control and $\mathrm{evaluation} : X \to L$ read out moral or retributive evaluation. The pair satisfies the **control principle** ($\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation})$) if $\mathrm{evaluation}$ factors through $\mathrm{control}$, and admits a **moral-luck witness** ($\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$) if there exist $x, y \in X$ with $\mathrm{control}(x) = \mathrm{control}(y)$ and $\mathrm{evaluation}(x) \neq \mathrm{evaluation}(y)$.

:::

---

## 6.1.2 Restoration-Compensation Asymmetry, Exact Rollback Injectivity, and Trauma-Defect Emptiness

Clauses (1) and (2) of [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale] expose why doubling Job's livestock in an earthly epilogue is structurally distinct from eschatological restoration:

First, `identity_restoration_implies_compensation_with_converse_countermodel` proves the strict one-way implication between restoration and compensation: because functional utility $\mathrm{value}$ factors through biographical identity $\mathrm{identity}$, any repair that restores singular identity after harm ($\mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$) automatically restores functional utility; yet the converse fails on $X = \mathrm{Bool}$, where inversion trauma $\mathrm{harm} = \mathrm{Bool.not}$ followed by trivial repair $\mathrm{repair} = \mathrm{id}$ leaves a coarse utility readout $\mathrm{Bool} \to \mathrm{Unit}$ completely balanced while permanently inverting singular identity!

Second, under what exact condition can an original pre-trauma life state $x \in X$ be recovered without residual loss? Theorems `exact_rollback_iff_joint_record_injective` and `target_recovery_criterion` prove that a total rollback map $R : Y \times M \to X$ recovering every original state $x$ from the updated state $U(x)$ and memory log $L(x)$ exists **if and only if the joint record $\mathrm{conceptJoin}(U, L) : X \to Y \times M$ is injective** (equivalently, when the target defect relation $\mathrm{defectRelation}$ vanishes). If historical trauma simultaneously collapses the external state $U$ and erases the distinguishing biographical trace from the earthly log $L$, no immanent procedure operating on $(U, L)$ can recover the lost person unless a faithful memory witness (such as the biblical "book of remembrance" in Malachi 3:16) restores injectivity to the joint record (see [@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity]).

Take Job's four states from the example in 6.1.5 and see how a coarse ledger defeats rollback.

::: {.viz src="restoration-asymmetry" preset="job" height="500"}
**A coarse ledger: two pairs of states, one record each.** A state $(w, c)$ records the wealth $w$ and the children $c$. Job goes from $(1, A)$ through the harm to $(0, A)$ and is compensated to $(1, B)$: the wealth is back, and the children are a new generation. The coarse ledger $L = 0$ keeps only $U(w, c) = w$, so $(0, A)$ and $(0, B)$, and likewise $(1, A)$ and $(1, B)$, share one joint record, $4$ ordered colliding pairs in all; none of the $16$ candidate maps $R : Y \times M \to X$ brings all four states back.
:::

::: {.theorem #thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity title="Strict Asymmetry of Identity Restoration and Functional Compensation, Joint-Record Rollback Injectivity, and Target Defect Emptiness" lean="D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel D5/S3/ConceptDynamics/Reversibility/ExactRollbackInjectivityCriterion.exact_rollback_iff_joint_record_injective D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion"}
Within the trauma repair and rollback framework of [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale], the following three theorems hold:

1. **Biographical Identity Restoration Implies Functional Compensation with Converse Countermodel** (`identity_restoration_implies_compensation_with_converse_countermodel`): For any concepts satisfying $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ and maps $\mathrm{harm}, \mathrm{repair} : X \to X$, identity restoration implies functional compensation:
   $$
   \bigl(\forall x \in X,\; \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)\bigr) \implies \bigl(\forall x \in X,\; \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)\bigr);
   $$
   whereas on $X = \mathrm{Bool}$, taking $\mathrm{counterIdentity} = \mathrm{id}$, constant utility $\mathrm{counterValue} : \mathrm{Bool} \to \mathrm{Unit}$, trauma $\mathrm{counterHarm} = \mathrm{Bool.not}$, and repair $\mathrm{counterRepair} = \mathrm{id}$ satisfies functional compensation at every state while failing identity restoration at every state.
2. **Exact Rollback Injectivity Criterion for State-and-Memory Joint Records** (`exact_rollback_iff_joint_record_injective`): On an inhabited original state space $X$, for any update map $U : X \to Y$ and memory log map $L : X \to M$, a total rollback map recovering every original state exists if and only if the joint record is injective:
   $$
   \Bigl(\exists R : Y \times M \to X,\; \forall x \in X,\; R\bigl(\mathrm{conceptJoin}(U, L)(x)\bigr) = x\Bigr) \iff \mathrm{Function.Injective}\bigl(\mathrm{conceptJoin}(U, L)\bigr).
   $$
3. **Equivalence of Process Target Recovery and Empty Defect Relation** (`target_recovery_criterion`): On an inhabited state space $X$, a target $\mathrm{target} : \mathrm{Concept}(X, \mathrm{Target})$ is recoverable from a process readout $\mathrm{process} : \mathrm{Concept}(X, \mathrm{ProcessState})$ if and only if $\mathrm{target}$ is constant on every fiber of $\mathrm{process}$, and if and only if the defect relation is empty:
   $$
   \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ \mathrm{process}\bigr) \iff \mathrm{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset.
   $$

:::

::: {.proof}
In Clause (1), $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ provides a factor map $f$ with $\mathrm{value} = f \circ \mathrm{identity}$, so applying $f$ to the identity restoration equality yields functional compensation; in the countermodel on $\mathrm{Bool}$, evaluating at $x = \mathrm{false}$ gives $\mathrm{id}(\neg\mathrm{false}) = \mathrm{true} \neq \mathrm{false}$, refuted by `Bool.false_ne_true`. In Clause (2), if a left inverse $R$ satisfies $R(\mathrm{conceptJoin}(U, L)(x)) = x$, applying $R$ to any colliding pair $\mathrm{conceptJoin}(U, L)(x_1) = \mathrm{conceptJoin}(U, L)(x_2)$ yields $x_1 = x_2$; conversely, on a non-empty domain $X$, `Function.injective_iff_hasLeftInverse` constructs the rollback map $R$ from injectivity. Clause (3) applies `answerability_criterion` on an inhabited carrier to equate factorization, fiber constancy, and $\mathrm{defectRelation} = \emptyset$. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.1.3 Finite-Step Termination of Soul-Making Repairs versus the Invariant-Concept Remedy Obstruction

We now evaluate the **Irenaean and Hickian soul-making theodicy** (*Adversus Haereses* IV.37–39; *Evil and the God of Love*): if earthly trials serve as a pedagogical discipline that progressively repairs spiritual defects, under what exact conditions does this process terminate in a defect-free state within finitely many steps, and when is immanent self-remedy structurally impossible?

Theorems `finite_defect_repairs_terminate` and `invariant_concept_precludes_outcome_remedy` establish the exact boundary between developmental pedagogy and structural captivity. On the one hand, over a finite defect domain $D$, if each pedagogical repair step introduces no new defects ($D_{n+1} \subseteq D_n$) and strictly changes every non-empty defect set, the defect set must reach $\emptyset$ in at most $|D_0|$ steps. On the other hand, if an agent is trapped in a structural predicament—such as Augustine's account of the unaided will bound under sin, or samsaric captivity under unbroken defilement seeds—where every admissible one-step action $a \in \mathrm{allowed}$ leaves the evaluated condition concept invariant ($\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$), then **no admissible immanent action can reach any desired outcome distinct from the current evaluated outcome**; breaking the impasse requires an operation that alters the invariant concept kernel itself (see [@thm-rel-ch06-s01-defect-termination-and-remedy-obstruction]).

::: {.theorem #thm-rel-ch06-s01-defect-termination-and-remedy-obstruction title="Finite-Step Termination of Monotone Defect Repairs and Invariant-Concept Obstruction to Immanent Outcome Remedy" lean="D5/S3/ConceptDynamics/Termination/FiniteDefectTermination.finite_defect_repairs_terminate D5/S3/ConceptDynamics/Control/InvariantConceptPrecludesOutcomeRemedy.invariant_concept_precludes_outcome_remedy"}
Within the defect repair and action control framework of [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale], the following three properties hold:

1. **Finite-Step Termination of Monotone Defect Repairs** (`finite_defect_repairs_terminate`): For subsets of a finite defect type $D$, if each repair step introduces no new defects ($D_{n+1} \subseteq D_n$) and strictly changes every non-empty defect set ($D_n \neq \emptyset \implies D_{n+1} \neq D_n$), then the defect set becomes empty at some stage no later than the cardinality of the initial defect set:
   $$
   \exists k \le |D_0|,\quad D_k = \emptyset.
   $$
2. **Outcome Invariance under Concept-Preserving Admissible Actions** (`invariant_concept_precludes_outcome_remedy`, first clause): Suppose that at the actual state $\mathrm{actual} \in \mathrm{State}$, every allowed action $a \in \mathrm{allowed}$ preserves the evaluated concept ($\forall a \in \mathrm{allowed},\, \mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$); then every allowed action leaves the evaluated outcome unchanged: $\forall a \in \mathrm{allowed},\, \mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$.
3. **Invariant Evaluated Concept Precludes One-Step Outcome Remedy** (`invariant_concept_precludes_outcome_remedy`, second clause): Under the same concept-invariance hypothesis, no desired outcome distinct from the current outcome is reachable in one step by any allowed action:
   $$
   \forall \mathrm{desired} \neq \mathrm{evaluate}\bigl(\mathrm{concept}(\mathrm{actual})\bigr),\quad \neg\exists a \in \mathrm{allowed},\; \mathrm{evaluate}\bigl(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))\bigr) = \mathrm{desired}.
   $$

:::

::: {.proof}
Clause (1) proceeds by strong induction on the cardinality $|D_0|$ of the initial finite defect set: if $D_0 = \emptyset$, $k = 0$ suffices; if $D_0 \neq \emptyset$, non-expansion $D_1 \subseteq D_0$ combined with strict change $D_1 \neq D_0$ yields a proper inclusion $D_1 \subset D_0$, whence $|D_1| < |D_0|$ and the induction hypothesis produces an empty defect set within at most $|D_0|$ steps. Clause (2) applies $\mathrm{evaluate}$ to both sides of $\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$. In Clause (3), substituting Clause (2) into any putative witness $\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{desired}$ yields $\mathrm{evaluate}(\mathrm{concept}(\mathrm{actual})) = \mathrm{desired}$, contradicting $\mathrm{desired} \neq \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.1.4 Moral-Luck Control Descent and Scale Non-Uniqueness in Leibnizian Utility Aggregation

Finally, we audit the Book of Job's critique of retributive moralism and the scale sensitivity of Leibniz's global utility calculus (*Essais de Théodicée*, 1710).

In the dialogues of Job 4–31, Job's friends insist that outward suffering or blessing ($\mathrm{evaluation}(x)$) is determined solely by an agent's volitional righteousness ($\mathrm{control}(x)$)—that is, that the cosmos satisfies $\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation})$. Theorem `moral_luck_descent_iff` proves that on a finite inhabited state space, evaluation factors through volitional control **if and only if no moral-luck witness exists** ($\neg\mathrm{MoralLuckWitness}$). The moment a single righteous sufferer shares the same volitional fidelity as an unharmed righteous person (as attested of Job in Job 1:1) while receiving an opposite suffering outcome, every retributive inference from suffering to guilt is mathematically refuted.

Moreover, when a Leibnizian theodicy attempts to trade off two distinct theological goods—for instance, doctrine $d = \mathrm{true}$ valuing the structural dignity of free agency and doctrine $d = \mathrm{false}$ valuing the prevention of creaturely anguish—by summing them into a single expected utility score, `normative_scale_choice_nonuniqueness` proves a sharp impossibility of scale-free optimization: **two positive scale choices $(\alpha_1, \beta_1)$ and $(\alpha_2, \beta_2)$ can preserve every strict within-doctrine preference ranking while completely reversing which action maximizes global expected utility** (see [@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness]).

Join the two scales of Part 2 of the example in 6.1.5 by a path and watch where the verdict turns.

::: {.viz src="restoration-asymmetry" preset="scale" height="500"}
**Same preferences, another scale, the opposite optimum.** Two doctrines each carry weight $1/2$: $d = \mathrm{true}$ gives utility $\alpha$ to $a = \mathrm{true}$, $d = \mathrm{false}$ gives utility $\beta$ to $a = \mathrm{false}$, and every other utility is $0$. As $(\alpha, \beta)$ moves from $(2, 1)$ to $(1, 2)$ in steps of $0.1$, every strict preference within a doctrine stays the same at all $11$ scales, while the expected utilities $E(\mathrm{true}) = \alpha/2$ and $E(\mathrm{false}) = \beta/2$ tie at $(1.5, 1.5)$ and the optimal action turns from $\mathrm{true}$ to $\mathrm{false}$.
:::

::: {.theorem #thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness title="Moral-Luck Control Descent Criterion and Reversal of Global Expected-Utility Optima under Positive Scale Choices" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/DecisionValueScale/NormativeScaleChoiceNonuniqueness.normative_scale_choice_nonuniqueness"}
Within the control evaluation and multi-doctrine utility model of [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale], the following three properties hold:

1. **Equivalence of the Control Principle and Absence of Moral-Luck Witnesses** (`moral_luck_descent_iff`): On a finite inhabited state space $X$ with finite codomains $B, L$, evaluation $\mathrm{evaluation} : X \to L$ factors through volitional control $\mathrm{control} : X \to B$ if and only if no moral-luck witness pair exists:
   $$
   \mathrm{ControlPrinciple}(\mathrm{control},\, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control},\, \mathrm{evaluation}).
   $$
2. **Preservation of Within-Doctrine Strict Rankings under Positive Scale Choices** (`normative_scale_choice_nonuniqueness`, first clause): In the two-doctrine ($\mathrm{doctrine} \in \mathrm{Bool}$), two-action ($\mathrm{action} \in \mathrm{Bool}$) model with equal doctrine weights $p(\mathrm{true}) = p(\mathrm{false}) = 1/2$ and utility matrix $u(\alpha, \beta)(\mathrm{true}, \mathrm{true}) = \alpha$, $u(\alpha, \beta)(\mathrm{false}, \mathrm{false}) = \beta$, and $0$ otherwise, there exist positive scale pairs $(\alpha_1, \beta_1)$ and $(\alpha_2, \beta_2)$ that induce the exact same strict preference ordering within each doctrine:
   $$
   \forall d, a_L, a_R \in \mathrm{Bool},\quad u(\alpha_1, \beta_1)(d, a_L) > u(\alpha_1, \beta_1)(d, a_R) \iff u(\alpha_2, \beta_2)(d, a_L) > u(\alpha_2, \beta_2)(d, a_R).
   $$
3. **Reversal of Global Expected-Utility Optima under Positive Scale Choices** (`normative_scale_choice_nonuniqueness`, second clause): For the same order-preserving positive scale pairs $(\alpha_1, \beta_1)$ and $(\alpha_2, \beta_2)$, the global expected utility $E_{\alpha, \beta}(a) = \frac{1}{2}u(\alpha, \beta)(\mathrm{true}, a) + \frac{1}{2}u(\alpha, \beta)(\mathrm{false}, a)$ reverses its optimal action:
   $$
   E_{\alpha_1, \beta_1}(\mathrm{true}) > E_{\alpha_1, \beta_1}(\mathrm{false}) \;\land\; E_{\alpha_2, \beta_2}(\mathrm{false}) > E_{\alpha_2, \beta_2}(\mathrm{true}).
   $$

:::

::: {.proof}
In Clause (1), on finite inhabited types, factorization of $\mathrm{evaluation}$ through $\mathrm{control}$ is equivalent to fiber constancy ($\forall x, y,\, \mathrm{control}(x) = \mathrm{control}(y) \implies \mathrm{evaluation}(x) = \mathrm{evaluation}(y)$), which is the negation of $\exists x, y,\, \mathrm{control}(x) = \mathrm{control}(y) \land \mathrm{evaluation}(x) \neq \mathrm{evaluation}(y)$. Clauses (2) and (3) instantiate $(\alpha_1, \beta_1) = (2, 1)$ and $(\alpha_2, \beta_2) = (1, 2)$: for any $\alpha > 0, \beta > 0$, doctrine $d = \mathrm{true}$ strictly prefers $a = \mathrm{true}$ ($\alpha > 0$) and doctrine $d = \mathrm{false}$ strictly prefers $a = \mathrm{false}$ ($\beta > 0$), preserving all within-doctrine rankings; yet $E_{2,1}(\mathrm{true}) = 1 > 1/2 = E_{2,1}(\mathrm{false})$ whereas $E_{1,2}(\mathrm{false}) = 1 > 1/2 = E_{1,2}(\mathrm{true})$, verified by `norm_num`. The full proof is checked by the Lean 4 kernel.
:::

---

## 6.1.5 Worked Hand Calculation: Job's Biographical Rollback Audit and Leibnizian Scale Reversal

We combine a four-state biographical rollback audit with an explicit two-doctrine expected-utility calculation to illustrate the theorems of this section (see [@ex-rel-ch06-s01-job-ledger-rollback-and-scale-reversal]).

::: {.example #ex-rel-ch06-s01-job-ledger-rollback-and-scale-reversal title="Worked Calculation of Job-Style Biographical Rollback Injectivity and Two-Doctrine Utility Scale Reversal"}
**Part 1: Functional Compensation versus Injective Joint-Record Rollback on a Four-State Biographical Space**. Let $X = \{(w, c) \mid w \in \{0, 1\},\, c \in \{A, B\}\}$ consist of $4$ states, where $w \in \{0, 1\}$ records **aggregate household wealth and headcount status** ($\mathrm{value}(w, c) = w$) and $c \in \{A, B\}$ records **the singular biographical identity of the generation of children** ($\mathrm{identity}(w, c) = (w, c)$). Starting from $x_0 = (1, A)$ (prosperous household with generation $A$), catastrophe acts by $\mathrm{harm}(1, A) = (0, A)$, and an earthly compensatory settlement acts by $\mathrm{repair}_{\mathrm{comp}}(0, A) = (1, B)$ (restoring wealth with a new generation $B$). Functional utility is compensated ($\mathrm{value}(1, B) = 1 = \mathrm{value}(1, A)$), but singular identity fails ($\mathrm{identity}(1, B) = (1, B) \neq (1, A)$).

Compare the visible update readout $U(w, c) = w$ paired with two memory logs: a coarse utilitarian ledger $L_{\mathrm{coarse}}(w, c) = 0$ (which forgets singular identity $c$) versus a faithful remembrance log $L_{\mathrm{sacred}}(w, c) = c$. Auditing rollback capacity via [@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity], clauses (2)–(3), yields:

| Original State $x = (w, c)$ | Visible State $U(x) = w$ | Design 1: Coarse Joint Record $(U, L_{\mathrm{coarse}})(x)$ | Design 1 Defect & Rollback Diagnosis | Design 2: Faithful Joint Record $(U, L_{\mathrm{sacred}})(x)$ | Design 2 Defect & Rollback Diagnosis |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, A)$ | $0$ | $(0, 0)$ | Collides with $(0, B)$: **non-injective, no rollback** | $(0, A)$ | Unique encoding: **injective, exact rollback** |
| $(0, B)$ | $0$ | $(0, 0)$ | Collides with $(0, A)$: **non-injective, no rollback** | $(0, B)$ | Unique encoding: **injective, exact rollback** |
| $(1, A)$ | $1$ | $(1, 0)$ | Collides with $(1, B)$: **non-injective, no rollback** | $(1, A)$ | Unique encoding: **injective, exact rollback** |
| $(1, B)$ | $1$ | $(1, 0)$ | Collides with $(1, A)$: **non-injective, no rollback** | $(1, B)$ | Unique encoding: **injective, exact rollback** |

Under Design 1, $\mathrm{defectRelation}((U, L_{\mathrm{coarse}}), \mathrm{identity})$ contains $4$ colliding pairs and leaves an ineliminable trauma residual; only Design 2 renders $\mathrm{conceptJoin}(U, L_{\mathrm{sacred}})$ injective ($\mathrm{defectRelation} = \emptyset$), enabling exact rollback $R(w, c) = (w, c)$.

**Part 2: Leibnizian Two-Doctrine Scale Reversal**. Suppose a theodicy weighs two equally weighted ($p = 1/2$) theological doctrines: $d = \mathrm{true}$ (free-will order) prefers action $a = \mathrm{true}$ ($\alpha > 0$ vs $0$), while $d = \mathrm{false}$ (suffering prevention) prefers action $a = \mathrm{false}$ ($\beta > 0$ vs $0$). Comparing Scale 1 $(\alpha_1, \beta_1) = (2, 1)$ and Scale 2 $(\alpha_2, \beta_2) = (1, 2)$ gives:
$$
\begin{aligned}
\text{Scale 1 } (2, 1): &\quad E_{\alpha, \beta}(\mathrm{true}) = \tfrac{1}{2}(2) + \tfrac{1}{2}(0) = \mathbf{1.0} \;>\; \mathbf{0.5} = \tfrac{1}{2}(0) + \tfrac{1}{2}(1) = E_{\alpha, \beta}(\mathrm{false}), \\
\text{Scale 2 } (1, 2): &\quad E_{\alpha, \beta}(\mathrm{true}) = \tfrac{1}{2}(1) + \tfrac{1}{2}(0) = \mathbf{0.5} \;<\; \mathbf{1.0} = \tfrac{1}{2}(0) + \tfrac{1}{2}(2) = E_{\alpha, \beta}(\mathrm{false}).
\end{aligned}
$$
By [@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness], clauses (2)–(3), without an externally stipulated exchange rate $(\alpha/\beta)$ between incommensurable goods, "maximizing global expected utility" does not select a unique optimal action.
:::

With the second log, the same four states can all be recovered.

::: {.viz src="restoration-asymmetry" preset="memorial" height="500"}
**The book of remembrance: four states, four records.** The remembrance log $L_{\mathrm{sacred}}(w, c) = c$ keeps which generation the children are, so the four states give four different joint records $(w, c)$: the joint record is injective and the defect relation is empty. Exactly one of the $4^4 = 256$ candidate rollback maps works, namely $R(w, c) = (w, c)$.
:::

::: {.remark #rem-rel-ch06-s01-augustine-irenaeus-hick-leibniz-boundaries title="Textual Provenance and Model Boundaries: The Book of Job, Augustine, Irenaean-Hickian Soul-Making, and Leibniz's Theodicy"}
Our formalization of classical and modern theodicies maintains a strict boundary between theological primary texts, Lean 4 kernel theorems, and practical ethics:

1. **The Book of Job and the Moral-Luck Descent Criterion**: Across Job 4–31, Job refutes his friends' claim that suffering factors through an individual's volitional control readout (`control`). [@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness], clause (1), formalizes this refutation via `moral_luck_descent_iff`: a single moral-luck witness of innocent suffering blocks every retributive factorization of suffering through moral desert.
2. **Augustinian Privation, Irenaean-Hickian Soul-Making, and Horrendous Evils**: Augustine's account of volitional bondage requiring grace (*De libero arbitrio*; *De Civitate Dei* XI–XII) corresponds to `invariant_concept_precludes_outcome_remedy`, while Irenaeus (*Adversus Haereses* IV.37–39) and John Hick's (*Evil and the God of Love*, 1966) developmental soul-making model corresponds to `finite_defect_repairs_terminate`. Contemporary philosophers of religion Marilyn McCord Adams (*Horrendous Evils and the Goodness of God*, 1999) and Eleonore Stump (*Wandering in Darkness*, 2010) demonstrate that addressing horrendous evil requires biographical identity restoration grounded in personal memory rather than aggregate Leibnizian utility compensation.
3. **Formal Kernel Scope and Ethical Guardrail**: Within the Lean 4 kernel, `identity_restoration_implies_compensation_with_converse_countermodel`, `exact_rollback_iff_joint_record_injective`, `target_recovery_criterion`, `finite_defect_repairs_terminate`, `invariant_concept_precludes_outcome_remedy`, `moral_luck_descent_iff`, and `normative_scale_choice_nonuniqueness` are axiom-free mathematical theorems. Their application to theodicy constitutes a comparative-theological model (**MODEL**) and must never be used to rationalize injustice or substitute for concrete compassionate care.

:::

Because scalar utility compensation cannot erase a biographical trauma residual, how do eschatological restoration (*apokatastasis*) and the teleological closure of the highest good (*summum bonum*) recover singular personal identity across multi-indexed readouts, and what formal laws govern fourfold scriptural polysemy (*quadriga*)? We turn to these culminating questions in Section 6.2.
