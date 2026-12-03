# 5.1 Lockean Personal Identity, Husserlian Retention Chains, and Earliest Future Witnesses

In the [Chapter 5 Introduction](ch05-observer-is-universe.md), we formulated the central thesis governing an observer's diachronic persistence across the flow of time: memory is never a passive museum facing backward into the past, but the **earliest future witness** separating two internal states that look identical in the present while diverging in their future evolution. To anchor this thesis on rigorous algebraic and dynamical foundations, this section examines two of the most influential accounts of diachronic consciousness in modern Western philosophy—John Locke's **memory criterion of personal identity** and Edmund Husserl's **retention-protention chains of internal time-consciousness**—and establishes six certified theorems governing branching memory inheritance, minimal sufficiency of finite retention windows, permanent stability of finite histories, and the quantitative memory gap of delayed pulses.

---

## 5.1.1 Lockean Memory Chains and the Reid-Parfit Branching Objection: Why Memory Inheritance Is Not Numerical Equality

In the second edition of *An Essay Concerning Human Understanding* (1694, Book II, Chapter xxvii, "Of Identity and Diversity"), John Locke advanced a thesis that reshaped modern metaphysics: personal identity does not reside in an unobservable substantial soul or an invariant parcel of matter, but consists entirely in **the backward reach of consciousness and memory**. As far as a present self can extend its internal chain of memory to unite itself with any past action or thought, so far extends the identity of that person.

Locke's memory criterion soon confronted two classic logical challenges:

1. **Thomas Reid's "Gallant Officer" Transitivity Paradox (1785)**: An elderly general remembers taking an enemy standard as a brave young officer, and the young officer remembered being flogged at school as a boy for robbing an orchard, yet the general has completely lost all memory of the boyhood flogging. Direct one-hop memory reachability over a bounded window therefore need not be transitive.
2. **Derek Parfit's Branching Fission Objection (1984)**: In Chapter 12 of *Reasons and Persons*, Parfit analyzed a division or hemisphere-transplant thought experiment in which a single predecessor state $x \in X$ transmits its full psychological memory trace symmetrically to two distinct successor states $y_1 \ne y_2$ (so that both $M(x, y_1)$ and $M(x, y_2)$ hold under the memory-inheritance relation $M$). Can Locke's memory-inheritance relation $M$ still be identified with strict numerical equality ($\mathrm{Eq}$, $=$)?

Formal concept dynamics settles this question with an unambiguous negative verdict via Theorem `branching_memory_is_not_equality`: **whenever a memory-inheritance relation $M \subseteq X \times X$ assigns two distinct successors $y_1 \ne y_2$ to even a single predecessor state $x$, the relation $M$ cannot agree pointwise with numerical equality!** This concise theorem exposes the algebraic gulf between psychological memory continuity (Parfit's Relation $R$) and strict numerical identity: memory inheritance is fundamentally a forward relational projection induced by finite history readouts, which collapses to numerical equality only when downstream trajectories are free of unresolved branching fibers.

::: {.definition #def-oph-ch05-s01-memory-inheritance-and-retention-window title="Branching Memory-Inheritance Relations, Husserlian Finite Retention Windows, and Earliest Future Witness Distance"}
Let $X$ be a nonempty underlying state space, $F : X \to X$ a deterministic one-step time-evolution operator, and $q : X \to O$ a single-step observational readout map. For each step $k \in \mathbb{N}$, denote the step-$k$ evolved readout by $q_k(x) := q(F^k(x))$.

1. **Branching Memory-Inheritance Relation**: Let $M : X \to X \to \mathrm{Prop}$ be a binary memory-inheritance predicate relating predecessor states to successor states. The relation $M$ exhibits **memory branching** at a predecessor $x \in X$ if there exist two distinct successor states $y_1, y_2 \in X$ ($y_1 \ne y_2$) such that both $M(x, y_1)$ and $M(x, y_2)$ hold.

2. **Husserlian Finite Retention-Protention Readout Window**: For any finite horizon $n \in \mathbb{N}$, define the span-$n$ joint readout window map $W_n : X \to O^{n+1}$ by

   $$
   W_n(x) := \bigl(q_0(x),\; q_1(x),\; \dots,\; q_n(x)\bigr) = \bigl(q(x),\; q(F(x)),\; \dots,\; q(F^n(x))\bigr),
   $$

   with induced finite-history equivalence kernel $\ker(W_n) = \{(x, y) \in X \times X \mid \forall k \le n,\; q_k(x) = q_k(y)\}$.

3. **Earliest Future Witness Distance**: For two states $x, y \in X$ sharing the same current readout ($q_0(x) = q_0(y)$) that diverge at some future step, their **earliest future witness distance** $\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ is the unique positive integer $d \in \mathbb{N}^+$ satisfying $d > 0$, $q_d(x) \ne q_d(y)$, and $q_j(x) = q_j(y)$ for all $0 \le j < d$.
:::

---

## 5.1.2 Husserl's Retention-Primal Impression-Protention Triad: Minimal Sufficiency and Target-Relativity of Finite Retention Windows

If memory is not a metaphysical substance tag, what structural work does it perform inside the living stream of consciousness? In his 1905 Göttingen lectures published as *On the Phenomenology of the Consciousness of Internal Time* (*Vorlesungen zur Phänomenologie des inneren Zeitbewußtseins*), Edmund Husserl analyzed the perception of a musical melody: if consciousness at each instant possessed only an isolated present sensation (**primal impression**, *Urimpression*) without holding onto the just-elapsed notes in a structured horizon (**retention**, *Retention*), we could never hear a melody—only a sequence of disconnected acoustic points. Conversely, it is precisely by maintaining a finite retention chain in the living present that consciousness simultaneously projects a structured expectation of what is about to arrive (**protention**, *Protention*).

In the formal architecture of [@def-oph-ch05-s01-memory-inheritance-and-retention-window], Husserl's triad corresponds to the **finite joint readout window $W_n = (q_0, q_1, \dots, q_n)$** unfolded along the dynamical trajectory. Two foundational epistemological questions immediately arise:

- **First, over a prescribed finite horizon $n$, is the joint window $W_n$ the most economical (minimally sufficient) representation for recovering all temporal targets within that horizon?** Theorem `finite_window_minimal_sufficiency` proves that on any nonempty state space, the joint readout window $W_n$ determines every canonical target at update times $0$ through $n$, and any candidate representation $R : X \to C$ that determines each individual target in $\{0, \dots, n\}$ automatically determines the joint window $W_n$ by unique factorization. In short, Husserl's retention window $W_n$ is the **universal minimally sufficient memory** for the finite horizon $\{0, \dots, n\}$.
- **Second, can any finite retention window $W_n$ exhaust the entire unbounded future once and for all?** Theorem `finite_window_sufficient_but_all_future_not` establishes the **target-relativity of sufficiency**: on the space of infinite Boolean streams $\{0, 1\}^{\mathbb{N}}$, for every finite horizon $n \in \mathbb{N}$, the prefix window from $0$ through $n$ suffices for its own canonical window target, yet the full infinite stream never factors through that finite prefix. This gives mathematical precision to Husserl's insistence that protention always retains an open horizon of indeterminacy: no finite prefix window can close an arbitrary infinite stream without structural dynamical constraints.

::: {.theorem #thm-oph-ch05-s01-branching-memory-and-window-sufficiency title="Branching Memory Non-Identity, Finite-Window Minimal Sufficiency, and Unbounded-Future Non-Factorization" lean="D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Sufficiency/FiniteWindowMinimalSufficiency.finite_window_minimal_sufficiency D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.finite_window_sufficient_but_all_future_not"}
In the formal theory of memory inheritance, personal identity, and finite retention windows, the following three theorems hold:

1. **Branching Memory Inheritance Is Not Numerical Equality** (`branching_memory_is_not_equality`): Let $M : X \to X \to \mathrm{Prop}$ be a memory-inheritance relation on $X$. If there exist a predecessor $x \in X$ and two distinct successors $y_1 \ne y_2$ such that both $M(x, y_1)$ and $M(x, y_2)$ hold, then $M$ cannot agree pointwise with numerical identity ($\neg \forall u, v \in X,\; (M(u, v) \leftrightarrow u = v)$).
2. **Universal Minimal Sufficiency of Finite Readout Windows** (`finite_window_minimal_sufficiency`): On a nonempty state type $X$, the joint readout window $W_n = (q_0, \dots, q_n)$ across update times $0$ through $n$ suffices for every canonical target at those times, and any readout $R : X \to C$ that suffices for each canonical target individually at times $0 \le k \le n$ also determines the joint window $W_n$ by factorization.
3. **Finite Prefix Window Suffices Locally But Fails for the Unbounded Future** (`finite_window_sufficient_but_all_future_not`): On the infinite Boolean stream space $X = (\mathbb{N} \to \mathrm{Bool})$, for every finite horizon $n \in \mathbb{N}$, the prefix window from $0$ through $n$ suffices for its own canonical target, whereas the full infinite stream does not factor through that finite prefix.
:::

::: {.proof}
Clause (1) proceeds by contradiction: suppose $M(u, v) \leftrightarrow u = v$ held for all $u, v \in X$. Instantiating this equivalence at $(x, y_1)$ and $(x, y_2)$ converts $M(x, y_1)$ and $M(x, y_2)$ into $x = y_1$ and $x = y_2$; symmetry and transitivity of equality then yield $y_1 = y_2$, contradicting $y_1 \ne y_2$.

Clause (2) uses the universal product property of tuple readouts: projecting $W_n(x) = (q_0(x), \dots, q_n(x))$ onto its $k$-th coordinate recovers the time-$k$ canonical target directly; conversely, if another readout $R$ admits recovery maps $g_k$ with $q_k = g_k \circ R$ for every $0 \le k \le n$, pairing them into $g(c) := (g_0(c), \dots, g_n(c))$ yields $W_n = g \circ R$, establishing minimal sufficiency.

Clause (3) exhibits two infinite Boolean streams $s_0, s_1 \in (\mathbb{N} \to \mathrm{Bool})$ that both take the value $\mathtt{false}$ at every index $0 \le k \le n$ while taking $\mathtt{false}$ and $\mathtt{true}$ respectively at index $n + 1$: because $W_n(s_0) = W_n(s_1)$ while $s_0(n+1) \ne s_1(n+1)$, the full stream cannot factor through $W_n$. The full proof is checked by the Lean kernel.
:::

---

## 5.1.3 Earliest Future Witnesses, Permanent Stability of Finite Histories, and the Delayed-Pulse Memory Gap

Given that a finite prefix cannot determine an unconstrained infinite stream ([@thm-oph-ch05-s01-branching-memory-and-window-sufficiency], clause (3)), under what conditions does a finite retention window lock in the entire future of a deterministic dynamical system $(X, F, q)$, and what exact memory capacity must an observer pay to predict delayed events? Three theorems provide the exact answers:

1. **Necessary and Sufficient Characterization of the Earliest Future Witness (`memory_is_earliest_future_witness`)**: For two states $x, y \in X$ with equal current readouts ($q_0(x) = q_0(y)$), the shortest future distinguishing distance satisfies $\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ if and only if $d > 0$, their readouts after $d$ updates differ ($q_d(x) \ne q_d(y)$), and their readouts agree after every smaller number of updates ($q_j(x) = q_j(y)$ for all $0 \le j < d$). Thus $d$ is the exact minimum horizon a prediction certificate must span to separate $x$ from $y$.
2. **One-Step Stabilization Implies Permanent Infinite-Horizon Stability (`finite_history_relation_stable_forever`)**: For a deterministic update $F : X \to X$, if readout-word equality through step $m$ is equivalent to readout-word equality through step $m + 1$ for every pair of states ($\ker(W_m) = \ker(W_{m+1})$), then **that same equivalence holds between step $m$ and step $m + r$ for every natural number $r \in \mathbb{N}$** ($\ker(W_m) = \ker(W_{m+r})$)! Once the retention chain reaches one-step closure at depth $m$, the dynamics $F$ descends deterministically without carry to the quotient $X/\ker(W_m)$ (echoing the dialectical closure theorem of [Chapter 3](ch03-substrate-free-self-reference.md)), and no new future witnesses can ever emerge at any later horizon $m + r$.
3. **Exact Quantitative Memory Gap for Delayed-Pulse Prediction (`delayed_pulse_memory_gap`)**: For a unit pulse arriving at delay index $m \in \mathbb{N}$ and any error tolerance $0 \le \varepsilon < 1/2$, static prediction through a finite horizon $H$ requires at least $\min(H, m) + 2$ labels, whereas prediction at every time by a fixed autonomous state-update machine requires at least $m + 2$ internal memory states—and explicit constructions attain both minima. This establishes a hard lower bound on Husserlian retention capacity: anticipating a causal event delayed by $m$ ticks requires maintaining an internal countdown memory chain of at least $m + 2$ distinct states.

::: {.theorem #thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap title="Earliest Future Witness Criterion, Permanent Stability of Finite History Kernels, and the Delayed-Pulse Memory Gap" lean="D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness D5/S3/ObserverMemory/PredictionCertificates/FiniteHistoryPermanentStability.finite_history_relation_stable_forever D5/S3/ObserverMemory/Prediction/DelayedPulseMemoryGap.delayed_pulse_memory_gap"}
In the theory of observer prediction certificates and quantitative memory bounds, the following three theorems hold:

1. **Earliest Future Witness Equivalence Criterion** (`memory_is_earliest_future_witness`): For any two states $x, y \in X$ with equal current readouts $q(x) = q(y)$, $\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ holds if and only if $d > 0$, their readouts after $d$ updates differ ($q(F^d(x)) \ne q(F^d(y))$), and their readouts agree after every smaller number of updates ($q(F^j(x)) = q(F^j(y))$ for all $0 \le j < d$).
2. **Permanent Stability of Finite-History Equivalence Relations** (`finite_history_relation_stable_forever`): For any deterministic update $F : X \to X$ and readout $q : X \to O$, if readout-word equality through step $m$ is equivalent to equality through step $m + 1$ for every pair of states ($\ker(W_m) = \ker(W_{m+1})$), then the same equivalence holds between step $m$ and step $m + r$ for every $r \in \mathbb{N}$ ($\ker(W_m) = \ker(W_{m+r})$).
3. **Exact Memory-State Gap for Delayed-Pulse Prediction** (`delayed_pulse_memory_gap`): For a unit pulse at delay index $m \in \mathbb{N}$ and error threshold $0 \le \varepsilon < 1/2$: (i) static prediction through finite horizon $H \in \mathbb{N}$ requires a minimum of $\min(H, m) + 2$ labels; (ii) all-time prediction by a fixed state-update machine requires a minimum of $m + 2$ internal states; and explicit constructions attain both minima.
:::

::: {.proof}
Clause (1) follows from the well-ordered minimum characterization of $\operatorname{shortestDistance}$: it returns $\operatorname{some}(d)$ precisely when a positive separating horizon exists and $d$ is the least such horizon, which is logically equivalent to $d > 0$, divergence at step $d$, and agreement at every earlier step $0 \le j < d$.

Clause (2) inducts on the additional horizon $r \in \mathbb{N}$: the base case $r = 0$ is reflexive and $r = 1$ is the hypothesis $\ker(W_m) = \ker(W_{m+1})$. Assuming $\ker(W_m) = \ker(W_{m+r})$, any pair $(x, y)$ with $W_m(x) = W_m(y)$ satisfies $W_{m+r}(x) = W_{m+r}(y)$, which implies that the shifted state pair $(F^r(x), F^r(y))$ agrees on its length-$m$ readout word $W_m(F^r(x)) = W_m(F^r(y))$. Applying the one-step stability hypothesis to $(F^r(x), F^r(y))$ gives $q_{m+1}(F^r(x)) = q_{m+1}(F^r(y))$, i.e., $q_{m+r+1}(x) = q_{m+r+1}(y)$, completing the inductive step to $r + 1$.

Clause (3) combines a pigeonhole argument with an explicit countdown automaton: because $\varepsilon < 1/2$ forces the predictor to separate the $m$ pre-pulse countdown steps $\{0, \dots, m-1\}$, the pulse step $m$, and the post-pulse quiescent regime $t > m$, any autonomous update machine with fewer than $m + 2$ states must repeat a state across $\{0, 1, \dots, m+1\}$, creating either a premature periodic pulse or a missed pulse; conversely, the $(m+2)$-state chain $0 \to 1 \to \dots \to m \to (m+1)\circlearrowleft$ attains the bound exactly. The full proof is checked by the Lean kernel.
:::

Arranging the four states of the delayed pulse as four rows by their complete itineraries puts the counts of items (2) and (3) on one table.

::: {.viz src="retention-windows" preset="pulse" height="500"}
The delayed pulse $s_0 \to s_1 \to s_2 \to s_3 \circlearrowleft$, where only $s_2$ reads $1$, with the clock at $t = 5$. The window has $2 \to 3 \to 4$ blocks; step 3 cuts no new block, and no later step does: refinement depth 2, that is, $\ker W_2 = \ker W_{2+r}$. The block count at each step is exactly $\min(t, 2) + 2$. Amber marks the hardest pair, $s_0$ and $s_3$, which wait until cell 2 ($k^* = 2$).
:::

---

## 5.1.4 Worked Audit of a Four-State Delayed-Pulse Retention Window and Branching Memory Inheritance

We now verify every clause of [@thm-oph-ch05-s01-branching-memory-and-window-sufficiency] and [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap] by hand on a concrete delayed-pulse system with delay $m = 2$.

::: {.example #ex-oph-ch05-s01-delayed-pulse-and-branching-fission-audit title="Worked Audit of a Delay m = 2 Four-State Retention Chain, Earliest Future Witness Distances, and Branching Memory Non-Identity"}
Set the pulse delay to $m = 2$. By [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap], clause (3), an all-time autonomous state-update predictor requires exactly $m + 2 = 2 + 2 = 4$ internal states. Consider the four-state carrier $X = \{s_0, s_1, s_2, s_3\}$ equipped with the deterministic update $F : X \to X$ and binary pulse readout $q : X \to \{0, 1\}$:

$$
F(s_0) = s_1, \quad F(s_1) = s_2, \quad F(s_2) = s_3, \quad F(s_3) = s_3, \qquad q(s_0) = q(s_1) = q(s_3) = 0, \quad q(s_2) = 1.
$$

Here $s_0$ represents "2 ticks before the pulse", $s_1$ represents "1 tick before the pulse", $s_2$ represents "pulse firing now ($q = 1$)", and $s_3$ represents the post-pulse quiescent fixed point.

1. **Pairwise Calculation of Earliest Future Witness Distances $d^*$ (Verifying [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap], clause (1))**:

   - At step $k = 0$, the three silent states $s_0, s_1, s_3$ share the exact same primal impression: $q_0(s_0) = q_0(s_1) = q_0(s_3) = 0$.
   - Advancing to $k = 1$ gives $q_1(s_0) = q(s_1) = 0$, $q_1(s_1) = q(s_2) = 1$, and $q_1(s_3) = q(s_3) = 0$. State $s_1$ separates from $\{s_0, s_3\}$ at step $1$, so $\operatorname{shortestDistance}(s_0, s_1) = \operatorname{some}(1)$ and $\operatorname{shortestDistance}(s_1, s_3) = \operatorname{some}(1)$.
   - Advancing to $k = 2$ gives $q_2(s_0) = q(s_2) = 1$ and $q_2(s_3) = q(s_3) = 0$. Because $s_0$ and $s_3$ agree at $k = 0$ and $k = 1$ ($q_0 = q_1 = 0$) and first diverge at $k = 2$ ($1 \ne 0$), their earliest future witness distance is $\operatorname{shortestDistance}(s_0, s_3) = \operatorname{some}(2)$.

2. **Permanent Window Stabilization at Depth $m = 2$ (Verifying [@thm-oph-ch05-s01-branching-memory-and-window-sufficiency], clause (2), and [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap], clause (2))**:

   - Evaluate the Husserlian retention-protention readout windows $W_n(x) = (q_0(x), \dots, q_n(x))$ across depths $n = 0, 1, 2, 3$:

   | Memory State $x \in X$ | Next State $F(x)$ | Primal Impression $W_0(x) = (q_0)$ | Span-1 Window $W_1(x) = (q_0, q_1)$ | Span-2 Window $W_2(x) = (q_0, q_1, q_2)$ | Span-3 Window $W_3(x) = (q_0, q_1, q_2, q_3)$ | Witness Distance to $s_3$: $d^*(x, s_3)$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $s_0$ (countdown 2) | $s_1$ | $(0)$ | $(0, 0)$ | $(0, 0, 1)$ | $(0, 0, 1, 0)$ | $d^* = 2$ (splits at $k=2$) |
   | $s_1$ (countdown 1) | $s_2$ | $(0)$ | $(0, 1)$ | $(0, 1, 0)$ | $(0, 1, 0, 0)$ | $d^* = 1$ (splits at $k=1$) |
   | $s_2$ (pulse active) | $s_3$ | $(1)$ | $(1, 0)$ | $(1, 0, 0)$ | $(1, 0, 0, 0)$ | already split at $k=0$ |
   | $s_3$ (post-pulse sink) | $s_3$ | $(0)$ | $(0, 0)$ | $(0, 0, 0)$ | $(0, 0, 0, 0)$ | $\operatorname{none}$ (identical to $s_3$) |

   - Tracing the kernel partition sequence across $n$:
     At $n = 0$, $\ker(W_0)$ has $2$ blocks $\{\{s_0, s_1, s_3\}, \{s_2\}\}$; at $n = 1$, $\ker(W_1)$ refines to $3$ blocks $\{\{s_0, s_3\}, \{s_1\}, \{s_2\}\}$; at $n = 2$, $\ker(W_2)$ refines to $4$ singleton blocks $\{\{s_0\}, \{s_1\}, \{s_2\}, \{s_3\}\}$; and at $n = 3$, $\ker(W_3) = \ker(W_2)$ (still the $4$ singleton blocks). By [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap], clause (2), one-step equality $\ker(W_2) = \ker(W_3)$ guarantees permanent stability $\ker(W_{2+r}) = \ker(W_2)$ for all $r \in \mathbb{N}$! Moreover, for a truncated static horizon $H = 1$, static prediction needs only $\min(1, 2) + 2 = 3$ labels ($\{s_0, s_3\}$, $\{s_1\}$, $\{s_2\}$), whereas all-time dynamical prediction requires all $m + 2 = 4$ states (clause (3)).

3. **Hand Verification of Branching Memory Non-Identity (Verifying [@thm-oph-ch05-s01-branching-memory-and-window-sufficiency], clause (1))**:

   - Suppose an observer retains only the span-$1$ window $W_1$ and defines a memory-inheritance relation $M(u, v) \iff W_1(u) = W_1(v)$.
   - Then from the predecessor $x = s_3$, both $y_1 = s_0$ and $y_2 = s_3$ inherit the exact same span-$1$ memory trace $W_1(s_0) = W_1(s_3) = (0, 0)$, so $M(s_3, s_0)$ and $M(s_3, s_3)$ both hold.
   - Because $s_0 \ne s_3$ (they diverge at step $k = 2$ with $q_2(s_0) = 1 \ne 0 = q_2(s_3)$), the branching witness $(x, y_1, y_2) = (s_3, s_0, s_3)$ immediately certifies that $M$ cannot coincide with numerical equality $\mathrm{Eq}$.
:::

The branching of item 3 can be seen by stopping at the one-step window.

::: {.viz src="retention-windows" preset="branch" height="500"}
Keep only the one-step window $W_1$: $s_3$ and $s_0$ both have the window $(0, 0)$ and share one violet bracket (marked $M$). Reading "same window" as memory inheritance $M$, both $M(s_3, s_0)$ and $M(s_3, s_3)$ hold while $s_0 \ne s_3$; the amber dashed rings in cell 2 mark the earliest future witness that separates them, which the window has not yet reached.
:::

::: {.remark #rem-oph-ch05-s01-locke-reid-parfit-husserl-commentary title="Historical Coordinates and Epistemic Boundaries: Locke, Reid, Parfit, and Husserl's Phenomenology of Internal Time"}
The six theorems proved in this section unify early modern debates on personal identity with the phenomenology of internal time-consciousness:

1. **From Locke's Memory Criterion and Reid's Gallant Officer to Parfit's Relation $R$**: Locke (*Essay*, II.xxvii.9) sought to ground numerical personal identity directly in memory reachability; Thomas Reid (*Essays on the Intellectual Powers of Man*, 1785, Essay III, Ch. 6) exposed the transitivity failure of bounded memory windows; and Derek Parfit (*Reasons and Persons*, Oxford University Press, 1984, pp. 245–280) concluded that what matters in survival is not numerical identity ($=$), but potentially branching psychological connectedness and continuity (Relation $R$). Theorem `branching_memory_is_not_equality` in [@thm-oph-ch05-s01-branching-memory-and-window-sufficiency], clause (1), provides the exact algebraic core of Parfit's argument: any memory relation $M$ admitting a single two-way branch is logically incompatible with numerical equality, while `finite_history_relation_stable_forever` in [@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap], clause (2), shows that a finite memory window recovers one-to-one dynamical identity on the quotient only after its span $m$ reaches the system's stabilization horizon ($\ker W_m = \ker W_{m+1}$).

2. **Mathematical Grounding of Husserlian Retention and Protention**: In *On the Phenomenology of the Consciousness of Internal Time* (1928), Husserl argued that retention is not a backward-looking pictorial copy, but the structural condition enabling the living present to project determinate protentions into the future. Theorems `finite_window_minimal_sufficiency` and `memory_is_earliest_future_witness` formalize this insight: the retention window $W_n$ is the universal minimally sufficient factor required to separate trajectories at their earliest future witness distance $d^*$. Conversely, `finite_window_sufficient_but_all_future_not` and `delayed_pulse_memory_gap` demarcate the exact epistemic boundary of any bounded retention window: facing a causal pulse delayed by $m$ ticks, any observer with fewer than $m + 2$ internal memory states cannot sustain all-time predictive coherence.

3. **Dialectical Transition from Retention to Daoist Forgetting (*Zuowang*)**: If retaining memory serves to separate future witnesses, why should a bounded observer not hoard every historical distinction indiscriminately? What happens to an observer's epistemic fibers, predictive entropy load, and lived refinement depth when distinctions are actively or passively forgotten? This question leads directly to [Section 5.2](ch05-s02-zhuangzi-zuowang-forgetting-entropy-and-refinement-depth.md).
:::

Having established the formal foundations linking Lockean memory chains, Parfitian branching non-identity, Husserlian finite retention windows, and the delayed-pulse memory gap, we now turn to the dual operation of consciousness: forgetting, quotient projection, and the separation of refinement depth from clock time.
