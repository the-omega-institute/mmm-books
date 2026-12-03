# 4.2 Woodward's Interventionism, Counterfactual Invariance, and Overdetermination Separation

In the first half of [Chapter 4](ch04-metaphysics-identity-and-causation.md) and in [Section 4.1](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md), we investigated how entities are individuated by property readouts and action repertoires, and when locally compatible fragments glue into a global world state. Yet metaphysics must account not only for the static fabric of being, but also for the dynamic **causal production** linking events across time and counterfactual possibilities. Since David Hume's empiricist critique of "necessary connection" in *A Treatise of Human Nature* (1739) and *An Enquiry Concerning Human Understanding* (1748), the philosophy of causation has undergone three major structural shifts:

1. **From Humean constant conjunction to Pearl–Woodward surgical interventions**: Hume reduced causation to regular temporal succession and constant conjunction among observed impressions, leaving it unclear how to separate genuine causal production ("the drop in atmospheric pressure causes the storm") from spurious common-cause correlation ("the drop in barometer reading precedes the storm"). Judea Pearl (*Causality*, 2000) and James Woodward (*Making Things Happen*, 2003) resolved this impasse by grounding causal claims in **surgical interventions**: $X$ is a cause of $Y$ if and only if an idealized surgical intervention $do(X = x)$—which severing $X$ from its natural causal parents while leaving every other causal mechanism in the graph undisturbed—systematically alters the value or probability distribution of $Y$. Formally, hard intervention effectiveness, soft intervention modularity (the local mechanism replacement formula), recursive composition invariance under redundant assignments, and the carry-free criterion for transporting micro-updates to a macro-readout constitute the four algebraic pillars of manipulationist causation.
2. **Counterfactual opposition under full interventional equivalence**: David Lewis (*Causation*, 1973) analyzed causation through counterfactual dependence across possible worlds ("if $C$ had not occurred, $E$ would not have occurred"). A foundational question at the intersection of Lewisian metaphysics and Pearl–Woodward interventionism is whether knowing the exact endogenous joint distributions under **every** perfect single-world intervention suffices to determine cross-world unit-level counterfactuals. By contrasting the **stable** and **flip** Boolean structural models, we prove a striking separation theorem: **two causal models can have identical endogenous joint laws under every perfect single-world intervention while their cross-treatment potential outcomes agree with probability one in the stable model and disagree with probability one in the flip model!**
3. **Causal preemption and symmetric causal overdetermination**: The sharpest classical counterexamples to naive counterfactual dependence—analyzed extensively by Lewis (1986, 2000) and Halpern and Pearl (2005)—are **causal preemption** (e.g., Suzy and Billy both throw rocks at a bottle; Suzy's rock arrives first and shatters it, preempting Billy's accurate throw) and **symmetric overdetermination** (e.g., a firing squad of two marksmen whose bullets strike the target simultaneously under completely symmetric conditions). Can any function of the Boolean end-state alone (whether the bottle shattered) recover which sufficient trigger was the actual preempting cause? And when an overdetermined event is invariant under all permutations of $n \ge 2$ symmetric agents, can any permutation-equivariant attribution rule select a **unique** single culprit?

This section establishes eight machine-checked theorems resolving these three causal questions and illustrates them through explicit hand calculations of soft-intervention modularity on a three-node chain, preemption trace blind spots, and the symmetric firing-squad fixed-point contradiction.

## 4.2.1 Formal Definitions of Surgical Interventions, Soft Modularity, Stable/Flip Couplings, and Attribution

We begin by formalizing hard and soft interventions in parent-ordered DAGs, macro-intervention carry, the stable and flip Boolean counterfactual models, preemption traces, and equivariant single-culprit rules.

::: {.definition #def-wp-ch04-s02-surgical-interventions-and-overdetermination title="Hard and Soft Surgical Interventions, Macro-Intervention Carry, Stable/Flip Models, and Causal Attribution"}
Let $V = \mathrm{Fin}\,n$ be the node set of a finite parent-ordered structural causal model or directed acyclic graph (DAG).

1. **Hard surgical intervention evaluation, soft modular replacement, and recursive composition**:
   - In a finite parent-ordered structural model $M$ with exogenous input $u$, intervention node set $I \subseteq V$, and assigned value vector $a : V \to X$, a **completed hard-intervention evaluation** produces an endogenous state vector $x^* : V \to X$ taking the assigned value $x^*(v) = a(v)$ at every $v \in I$ and the structural-equation value $f_v(x^*_{\mathrm{pa}(v)}, u)$ at every $v \notin I$;
   - In a finite parent-ordered DAG with product joint mass $P(x) = \prod_{v \in V} m_v(x_{\mathrm{pa}(v)}, x_v)$, a **modular soft intervention** on selected nodes $I \subseteq V$ replaces the local mechanism mass $m_v$ by an intervened mechanism mass $\tilde{m}_v$ for each $v \in I$ while retaining $m_v$ for $v \notin I$;
   - Augmenting an intervention set $I$ by an additional coordinate $v_0 \in V$ that already evaluates to its assigned value ($x^*(v_0) = a(v_0)$) is called a **redundant recursive intervention extension**.
2. **Macro-intervention transport and carry-splitting pairs**: For a micro-state update $F : X \to X$ and a macro-concept readout $C : X \to Y$, a macro-level update $\bar{F}$ **commutes** with $F$ if $\bar{F} \circ C = C \circ F$; a pair of states $(x_1, x_2) \in X \times X$ is a **macro-carry splitting pair** if they share the same macro-readout before the update ($C(x_1) = C(x_2)$) but diverge in macro-readout after the update ($C(F(x_1)) \neq C(F(x_2))$).
3. **The Stable and Flip Boolean counterfactual models**: Over a uniform two-unit exogenous population $U = \mathrm{Bool}$ (mass $\tfrac{1}{2}$ on each unit) with endogenous treatment-outcome pair $(X, Y) \in \mathrm{Bool}^2$:
   - **Stable model $M_{\mathrm{stable}}$**: The potential outcome preserves the exogenous unit state under both treatments, $Y_x(u) = u$;
   - **Flip model $M_{\mathrm{flip}}$**: Under baseline treatment $x = \mathrm{false}$, $Y_{\mathrm{false}}(u) = u$, whereas under active treatment $x = \mathrm{true}$, $Y_{\mathrm{true}}(u) = \neg u$.
4. **Preemption traces and permutation-equivariant single-culprit attribution**:
   - Given two sufficient triggers $A$ and $B$, let ordered trace $\tau_{AB}$ record "$A$ fires first and brings about the outcome, preempting $B$," and let $\tau_{BA}$ record "$B$ fires first and brings about the outcome, preempting $A$." The **active cause** ($\mathrm{activeCause}$) is the first trigger ($A$ on $\tau_{AB}$, $B$ on $\tau_{BA}$), while the Boolean **end-state outcome** ($\mathrm{endState}$, whether the effect eventually occurs) equals $\mathrm{true}$ on both traces;
   - For a subject set $S$ with at least two distinct subjects ($|S| \ge 2$) acting on an event space $E$ via permutations $\sigma \in \mathrm{Perm}(S)$, an event $e \in E$ is **symmetric** if $\forall \sigma \in \mathrm{Perm}(S),\ \sigma \cdot e = e$; a single-culprit attribution rule $\mathrm{culprit} : E \to S$ is **permutation-equivariant** at $e$ if $\forall \sigma \in \mathrm{Perm}(S),\ \mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e))$.
:::

## 4.2.2 Effectiveness, Soft Modularity, Recursive Composition, and Macro-Intervention Carry

Our first theorem bundle establishes the four fundamental structural laws of Pearl–Woodward surgical interventions and macro-causal autonomy.

::: {.theorem #thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition title="Hard Intervention Effectiveness, Soft Intervention Modularity, Recursive Composition, and Macro-Intervention Carry" lean="D5/S3/ConceptDynamics/Causal/InterventionEffectiveness.intervention_effectiveness D5/S3/ConceptDynamics/Causal/SoftInterventionModularity.local_replacement_formula D5/S3/ConceptDynamics/Causal/RecursiveInterventionComposition.recursive_intervention_composition D5/S3/ConceptDynamics/Transportability/MacroInterventionCarryCharacterization.macro_intervention_carry_characterization"}
For hard and soft surgical interventions in finite ordered structural models and macro-readout transport, the following four theorems hold:

1. **Effectiveness of hard surgical interventions** (`intervention_effectiveness`): In any completed evaluation of a finite ordered structural model under a hard intervention on $I \subseteq V$ with assignment $a : V \to X$, every coordinate $v \in I$ takes its assigned value: $x^*(v) = a(v)$.
2. **Modular local replacement formula for soft interventions** (`local_replacement_formula`): In a finite parent-ordered DAG with a product joint mass, a soft intervention on selected nodes $I \subseteq V$ yields the product of replacement mechanism masses at the selected nodes $v \in I$ times the product of original mechanism masses at the remaining nodes $v \notin I$:

   $$
   P_{\mathrm{soft}(I, \tilde{m})}(x) = \left(\prod_{v \in I} \tilde{m}_v(x_{\mathrm{pa}(v)}, x_v)\right) \cdot \left(\prod_{v \notin I} m_v(x_{\mathrm{pa}(v)}, x_v)\right).
   $$

3. **Invariance under recursive composition with redundant assignments** (`recursive_intervention_composition`): Given completed evaluations with the same structural model, exogenous input $u$, and assignment function $a$, augmenting the intervention set $I$ by a coordinate $v_0$ already equal to its assigned value ($x^*(v_0) = a(v_0)$) leaves every output coordinate equal to its value in the original evaluation.
4. **Characterization of carry-free macro-intervention descent** (`macro_intervention_carry_characterization`): For a micro-state update $F : X \to X$ and a macro-readout $C : X \to Y$:
   - Any readout-level update $\bar{F}$ commuting with $F$ ($\bar{F} \circ C = C \circ F$) excludes all macro-carry splitting pairs (pairs with $C(x_1) = C(x_2)$ and $C(F(x_1)) \neq C(F(x_2))$);
   - If no such splitting pair exists, there is a **unique** commuting macro-update from the realized image $\mathrm{range}(C)$ to $Y$; conversely, even a **single** macro-carry splitting pair rules out any commuting update on the full codomain $Y$.
:::

::: {.proof}
Clause (1) reads off the $v \in I$ branch of the completed evaluation witness directly. Clause (2) partitions the finite node product over $V$ along membership in $I$ via `Finset.prod_ite`, factoring out the replacement mechanisms on $I$ and original mechanisms on $I^c$. Clause (3) proceeds by strong induction along the parent-first topological order: at $v_0$ the intervened value $a(v_0)$ matches $x^*(v_0)$ by hypothesis, and every other node evaluates the same local function on inductively identical parent values. Clause (4) applies universal quotient factorization: $C \circ F$ factors through $C$ on $\mathrm{range}(C)$ if and only if $\ker(C) \subseteq \ker(C \circ F)$, whose negation is the existence of a macro-carry splitting pair.
:::

Theorem [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition], clauses (2) and (4) capture the mathematical core of Woodward's manipulationist account of special-science explanations: Clause (2) proves that modularity allows local surgical replacement of mechanisms on $I$ without disturbing the autonomous laws on $I^c$, while Clause (4) shows that a coarse macro-variable $C$ supports autonomous macro-interventions if and only if the underlying micro-dynamics $F$ introduces no intra-fiber carry splitting.

## 4.2.3 Counterfactual Opposition under Complete Single-World Interventional Equivalence

We next demonstrate why single-world surgical interventions—even when known across every treatment regime—cannot identify cross-world Lewisian counterfactuals unless the query is fiber-constant across couplings.

::: {.theorem #thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence title="Interventional Equivalence with Counterfactual Opposition and the Fiber-Constancy Identifiability Criterion" lean="D5/S3/ConceptDynamics/InterventionsExchange/StableFlipCounterfactualOpposition.stable_flip_intervention_equivalent_counterfactual_opposite D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber"}
For single-world interventional laws versus cross-world counterfactual profiles, the following two theorems hold:

1. **Interventional equivalence with diametrically opposite counterfactuals in the Stable and Flip models** (`stable_flip_intervention_equivalent_counterfactual_opposite`): Comparing the stable Boolean model $M_{\mathrm{stable}}$ and the flip Boolean model $M_{\mathrm{flip}}$ over a uniform exogenous binary population:
   - **Equal endogenous joint laws under every single-world intervention**: Under every perfect single-world intervention, $M_{\mathrm{stable}}$ and $M_{\mathrm{flip}}$ induce identical endogenous joint probability laws;
   - **Probability-one counterfactual opposition**: Across the two treatment values $x \in \{\mathrm{false}, \mathrm{true}\}$, the potential outcomes $(Y_{\mathrm{false}}(u), Y_{\mathrm{true}}(u))$ agree with **probability one** in the stable model ($P_{\mathrm{stable}}(Y_{\mathrm{false}} = Y_{\mathrm{true}}) = 1$) and disagree with **probability one** in the flip model ($P_{\mathrm{flip}}(Y_{\mathrm{false}} \neq Y_{\mathrm{true}}) = 1$);
   - **Divergent unit-preserving counterfactual profiles**: Their unit-level counterfactual profiles are strictly unequal.
2. **Fiber-constancy criterion for counterfactual identifiability** (`counterfactual_identifiable_iff_constant_on_fiber`): For an observation projection $\mathrm{marginals} : \mathrm{Coupling} \to \mathrm{Data}$ and a counterfactual query $Q : \mathrm{Coupling} \to \mathrm{Value}$ with nonempty value type, $Q$ is recoverable as a function of the observed data ($\exists f : \mathrm{Data} \to \mathrm{Value},\ Q = f \circ \mathrm{marginals}$) if and only if $Q$ takes the same value on any two couplings sharing the same marginal data:

   $$
   \forall c_1, c_2 \in \mathrm{Coupling},\quad \mathrm{marginals}(c_1) = \mathrm{marginals}(c_2) \implies Q(c_1) = Q(c_2).
   $$
:::

::: {.proof}
In Clause (1), because boolean negation $u \mapsto \neg u$ is a measure-preserving bijection on the uniform exogenous distribution $(\tfrac{1}{2}, \tfrac{1}{2})$, pushing forward the uniform distribution by $Y_{\mathrm{true}}(u) = u$ in $M_{\mathrm{stable}}$ and by $Y_{\mathrm{true}}(u) = \neg u$ in $M_{\mathrm{flip}}$ yields the exact same $(X,Y)$ interventional law; yet at the unit level, every unit $u \in \mathrm{Bool}$ satisfies $Y_{\mathrm{false}}(u) = u = Y_{\mathrm{true}}(u)$ in $M_{\mathrm{stable}}$ (total mass $1$ on agreement) and $Y_{\mathrm{false}}(u) = u \neq \neg u = Y_{\mathrm{true}}(u)$ in $M_{\mathrm{flip}}$ (total mass $1$ on disagreement). Clause (2) follows by quotient factorization across the equivalence fibers of $\mathrm{marginals}$.
:::

::: {.viz src="same-readings" preset="stableflip" height="500"}
**Identical interventions, opposite counterfactuals.** The left table is the stable (no-effect) model $Y = u$, the right one the flip model; each row is an individual, and its two cells are its potential outcomes under $x = \mathrm{F}$ and $x = \mathrm{T}$. Under either treatment both tables show one T and one F, so the rungs Obs and Int are both a cyan "="; yet every row of the left table has two equal cells, $P(Y_{\mathrm{F}} = Y_{\mathrm{T}}) = 1$, while every row of the right table carries a violet link marking a flip, so this probability is 0 there, and the rung CF is a magenta "≠" (Theorem [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence], clause (1)).
:::

## 4.2.4 Preemption End-State Blindness and the Symmetric Overdetermination Impossibility Theorem

Finally, we formalize the two celebrated obstacles to naive counterfactual attribution: **ordered causal preemption** and **symmetric causal overdetermination**.

::: {.theorem #thm-wp-ch04-s02-preemption-and-symmetric-overdetermination title="Omission of Preempting Causes by End-States and Impossibility of Equivariant Single Culprits under Symmetry" lean="D5/S3/ConceptDynamics/Attribution/EndStateOmitsPreemptingCause.end_state_omits_preempting_cause D5/S3/ConceptDynamics/Attribution/SymmetricEventNoUniqueCulprit.symmetric_event_admits_no_equivariant_culprit"}
For retrospective causal attribution under preemption and symmetric overdetermination, the following two impossibility theorems hold:

1. **Boolean end-states omit the active preempting cause** (`end_state_omits_preempting_cause`): Two ordered causal traces $\tau_1, \tau_2$ reversing the temporal order of two sufficient triggers satisfy:
   - Both traces agree on the Boolean endpoint of whether the outcome eventually occurs ($\mathrm{endState}(\tau_1) = \mathrm{endState}(\tau_2) = \mathrm{true}$);
   - The active cause (the first trigger to fire) differs across the two traces ($\mathrm{activeCause}(\tau_1) \neq \mathrm{activeCause}(\tau_2)$);
   - Consequently, **no function** $g : \mathrm{Bool} \to \mathrm{Cause}$ of the Boolean endpoint alone can recover the active cause ($\neg \exists g,\ \mathrm{activeCause} = g \circ \mathrm{endState}$).
2. **Symmetric overdetermined events admit no permutation-equivariant single culprit** (`symmetric_event_admits_no_equivariant_culprit`): Let the subject carrier $S$ contain at least two distinct subjects ($\exists s_1, s_2 \in S,\ s_1 \neq s_2$). If an event $e \in E$ is fixed by every permutation $\sigma \in \mathrm{Perm}(S)$ ($\forall \sigma,\ \sigma \cdot e = e$), then **no** single-culprit attribution rule $\mathrm{culprit} : E \to S$ can be equivariant under those permutations ($\forall \sigma,\ \mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e))$ leads to a contradiction).
:::

::: {.proof}
In Clause (1), any putative recovery map $g : \mathrm{Bool} \to \mathrm{Cause}$ with $\mathrm{activeCause} = g \circ \mathrm{endState}$ would force $\mathrm{activeCause}(\tau_1) = g(\mathrm{endState}(\tau_1)) = g(\mathrm{endState}(\tau_2)) = \mathrm{activeCause}(\tau_2)$, contradicting $\mathrm{activeCause}(\tau_1) \neq \mathrm{activeCause}(\tau_2)$. In Clause (2), suppose $\mathrm{culprit} : E \to S$ is permutation-equivariant and let $c^* := \mathrm{culprit}(e) \in S$. Since $|S| \ge 2$, choose $s' \in S$ with $s' \neq c^*$ and let $\sigma = \mathrm{swap}(c^*, s') \in \mathrm{Perm}(S)$ be the transposition exchanging $c^*$ and $s'$. Because $\sigma \cdot e = e$, we have $\mathrm{culprit}(\sigma \cdot e) = \mathrm{culprit}(e) = c^*$; by equivariance, we also have $\mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e)) = \sigma(c^*) = s'$, yielding $c^* = s'$, a contradiction!
:::

Theorem [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination] exposes the two structural blind spots of pure end-state counterfactuals:

- Clause (1) proves that when Suzy's throw preempts Billy's throw ($\tau_1$) versus when Billy's throw preempts Suzy's ($\tau_2$), the terminal outcome state (the shattered bottle, $\mathrm{endState} = \mathrm{true}$) is identical in both worlds. Identifying the actual cause requires **path-sensitive process records** rather than terminal outcome snapshots.
- Clause (2) proves that in symmetric overdetermination (e.g., two marksmen firing simultaneously), demanding a *single* culprit while respecting anonymity/symmetry across agents is algebraically impossible because the symmetric group $\mathrm{Perm}(S)$ has no fixed points on $S$ when $|S| \ge 2$. Coherent attribution must either assign responsibility to the **collective subset** $\{s_1, s_2\} \subseteq S$ or distribute fractional causal shares $(\tfrac{1}{2}, \tfrac{1}{2})$.

## 4.2.5 Worked Examples: Soft Modularity on a 3-Node Chain, Preemption Traces, and the Firing Squad

We now verify by explicit hand calculation the soft-intervention replacement product in Theorem [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition], clause (2), and the preemption and symmetric firing-squad obstructions in Theorem [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination].

::: {.example #ex-wp-ch04-s02-soft-modularity-preemption-and-firing-squad title="Hand Calculation of 3-Node Soft-Intervention Modularity, Suzy-Billy Preemption, and the Symmetric Firing Squad"}
**Calculation 1: Soft-intervention modularity on the 3-node chain $X_1 \to X_2 \to X_3$ (`local_replacement_formula`).**
Consider a three-node Boolean chain $V = \{1, 2, 3\}$ with baseline local mechanism masses: root $m_1(x_1) = 0.5$; middle node $m_2(x_1, x_2) = 0.8$ if $x_2 = x_1$ and $0.2$ if $x_2 \neq x_1$; terminal node $m_3(x_2, x_3) = 0.9$ if $x_3 = x_2$ and $0.1$ if $x_3 \neq x_2$.
Apply a soft intervention on the middle node $I = \{2\}$ replacing $m_2$ by $\tilde{m}_2(x_1, \mathrm{true}) = 0.95,\ \tilde{m}_2(x_1, \mathrm{false}) = 0.05$. Evaluating the joint mass at state $x = (\mathrm{false}, \mathrm{true}, \mathrm{true})$ before and after the soft intervention:

1. **Original joint mass**:

   $$
   P_{\mathrm{orig}}(\mathrm{false}, \mathrm{true}, \mathrm{true}) = m_1(\mathrm{false}) \cdot m_2(\mathrm{false}, \mathrm{true}) \cdot m_3(\mathrm{true}, \mathrm{true}) = 0.5 \times 0.2 \times 0.9 = 0.09.
   $$

2. **Soft-intervened joint mass via the modular replacement formula**: Keeping the untouched factors $m_1(\mathrm{false}) = 0.5$ and $m_3(\mathrm{true}, \mathrm{true}) = 0.9$ on $V \setminus I = \{1, 3\}$ and substituting $\tilde{m}_2(\mathrm{false}, \mathrm{true}) = 0.95$ on $I = \{2\}$ gives:

   $$
   P_{\mathrm{soft}}(\mathrm{false}, \mathrm{true}, \mathrm{true}) = \tilde{m}_2(\mathrm{false}, \mathrm{true}) \cdot \big(m_1(\mathrm{false}) \cdot m_3(\mathrm{true}, \mathrm{true})\big) = 0.95 \times (0.5 \times 0.9) = 0.4275.
   $$

**Calculation 2: Ordered preemption versus symmetric overdetermination on $S = \{\text{Suzy}, \text{Billy}\}$ (`end_state_omits_preempting_cause` and `symmetric_event_admits_no_equivariant_culprit`).**
Compare the two ordered preemption traces and the simultaneous symmetric firing event:

| Causal Scenario / Trace | Temporal Order or Group Action | End-State $\mathrm{endState}$ | Active Cause / Putative Single Culprit | Formal Diagnostic |
| :--- | :---: | :---: | :---: | :--- |
| **Preemption Trace $\tau_1$ (Suzy First)** | $t_1: \text{Suzy} \to \text{Hit}$; $t_2: \text{Billy}$ (preempted) | $\mathrm{true}$ (shattered) | $\mathrm{activeCause}(\tau_1) = \text{Suzy}$ | Shares $\mathrm{endState} = \mathrm{true}$ with $\tau_2$; invisible to endpoint maps |
| **Preemption Trace $\tau_2$ (Billy First)** | $t_1: \text{Billy} \to \text{Hit}$; $t_2: \text{Suzy}$ (preempted) | $\mathrm{true}$ (shattered) | $\mathrm{activeCause}(\tau_2) = \text{Billy}$ | $\mathrm{activeCause}(\tau_1) \neq \mathrm{activeCause}(\tau_2)$ refutes $g \circ \mathrm{endState}$ |
| **Symmetric Event $e_{\mathrm{sym}}$ (Simultaneous)** | Swap $\sigma = (\text{Suzy}\;\text{Billy})$ fixes $\sigma \cdot e_{\mathrm{sym}} = e_{\mathrm{sym}}$ | $\mathrm{true}$ (hit) | If $\mathrm{culprit}(e_{\mathrm{sym}}) = \text{Suzy}$, equivariance forces $\text{Suzy} = \sigma(\text{Suzy}) = \text{Billy}$ ($\bot$) | No equivariant single culprit in $S$; requires collective set $\{\text{Suzy}, \text{Billy}\}$ |

**Calculation 3: Carry-free macro-intervention descent versus macro-carry splitting on $X = \{0, 1, 2\}$ (`macro_intervention_carry_characterization`).**
Let the macro-readout $C : \{0, 1, 2\} \to \{\mathrm{Low}, \mathrm{High}\}$ merge micro-states $\{0, 1\} \mapsto \mathrm{Low}$ and send $\{2\} \mapsto \mathrm{High}$:

- **Carry-free micro-update $F_{\mathrm{good}}$**: Define $F_{\mathrm{good}}(0) = 1,\ F_{\mathrm{good}}(1) = 0,\ F_{\mathrm{good}}(2) = 2$. Because both members of the fiber $\{0, 1\}$ map back into $\{0, 1\}$ ($C(F_{\mathrm{good}}(0)) = \mathrm{Low} = C(F_{\mathrm{good}}(1))$), no macro-carry splitting pair exists, inducing the unique commuting macro-intervention $\bar{F}(\mathrm{Low}) = \mathrm{Low},\ \bar{F}(\mathrm{High}) = \mathrm{High}$.
- **Carry-splitting micro-update $F_{\mathrm{split}}$**: Define $F_{\mathrm{split}}(0) = 0,\ F_{\mathrm{split}}(1) = 2,\ F_{\mathrm{split}}(2) = 2$. Here the pair $(0, 1)$ shares the pre-update macro-state $C(0) = C(1) = \mathrm{Low}$ but splits after the update into $C(F_{\mathrm{split}}(0)) = \mathrm{Low} \neq \mathrm{High} = C(F_{\mathrm{split}}(1))$, obstructing any commuting macro-update $\bar{F}$ on $\{\mathrm{Low}, \mathrm{High}\}$.
:::

## 4.2.6 Philosophical History Coordinates and Formal Evidence Boundaries

::: {.remark #rem-wp-ch04-s02-hume-lewis-pearl-woodward-boundaries title="Evidence Boundaries from Hume and Lewis to Pearl-Woodward Structural Interventions"}
The eight machine-checked theorems in this section delineate three formal boundaries in the metaphysics of causation:

- **Modularity and macro-causal autonomy**: Theorem [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition] formalizes Pearl and Woodward's surgical modularity (`intervention_effectiveness`, `local_replacement_formula`, `recursive_intervention_composition`) and establishes the exact carry-free condition (`macro_intervention_carry_characterization`) under which higher-level variables in the special sciences support autonomous macro-interventions.
- **Irreducibility of cross-world counterfactuals to single-world interventions**: Theorem [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence] (`stable_flip_intervention_equivalent_counterfactual_opposite`) proves that complete interventional equivalence leaves unit-level cross-world correlation completely undetermined between $+1$ (stable) and $-1$ (flip).
- **Path sensitivity in preemption and collective attribution in overdetermination**: Theorem [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination] demonstrates mathematically why Lewis's early counterfactual dependence analysis had to be supplemented by structural path-tracking (to resolve preemption, where `end_state_omits_preempting_cause` blocks endpoint-only recovery) and why symmetric overdetermination (`symmetric_event_admits_no_equivariant_culprit`) requires collective or fractional responsibility rather than single-agent selection—paving the way for our investigation of experimental identifiability in [Chapter 5](ch05-philosophy-of-science-and-experiment.md).
:::
