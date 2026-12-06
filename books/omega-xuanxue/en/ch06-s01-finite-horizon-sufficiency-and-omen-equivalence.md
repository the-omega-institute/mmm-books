# 6.1 Divinatory Windows and Information Bounds: Finite Future Horizon Minimal Sufficiency and Omen Equivalence Kernels

> *"Exploring the complex and searching out the hidden, hooking the deep and reaching the distant, thereby determining good and bad fortune under heaven and accomplishing the tireless endeavors of the world—nothing is greater than yarrow stalks and tortoise shells."* — *Zhouyi*, *Great Commentary I* (*Xici Shang*)

In the opening of Chapter 6, we posed a foundational question bridging classical Chinese image-number philosophy and modern information theory: whether in the sixty-four hexagrams of the *Zhouyi* or the "ten-year major cycles (*dàyùn*) and annual cycles (*liúnián*)" of stem-branch astrology, no finite symbolic system can—or needs to—exhaust every microscopic detail of an infinite future. Instead, a prognostic calculus constructs a sufficient symbolic interface relative to a chosen **finite future prediction horizon** and a specified family of **observation readouts**.

When stripped of mystical aura, what exact mathematical structure corresponds to the *Great Commentary*'s dictum of "exploring the complex and searching out the hidden, hooking the deep and reaching the distant" and "illuminating the past to discern the future"? This section establishes the precise information-theoretic capabilities and limits of divinatory sign systems through three progressive theorems:

1. **Minimal Sufficiency of Finite Future Windows and Multi-Target Tuples**: Given a deterministic state update $F : X \to X$, an observation readout $q : X \to B$, and a finite prediction horizon $n \in \mathbb{N}$, why is the joint orbit window $W_n(x) = \bigl(q(x), q(F(x)), \dots, q(F^n(x))\bigr)$ from time $0$ through $n$ the **unique minimal sufficient interface** for predicting all horizon observations? More generally, for any indexed family of possibly dependent targets $\{q_i\}_{i \in I}$, why does a sign readout determine every member of the family if and only if it determines the joint tuple of all target values?
2. **Universal Sufficiency Factorization and Omen Equivalence-Kernel Duality**: Under what necessary and sufficient condition does an omen or chart readout $D$ suffice to determine a future target evaluation $C$? The **universal sufficiency factorization theorem** (`universal_sufficiency_factorization`) and **concept-kernel order duality theorem** (`effective_refines_iff_reverse_kernel`) prove that $C$ factors through $D$ ($D$ refines $C$) if and only if $C$ is constant on every **observational equivalence fiber** of $D$ ($\ker(D) \subseteq \ker(C)$)—that is, across all hidden states that produce the exact same hexagram or natal chart. Consequently, **no divinatory symbol system can ever resolve a distinction finer than its own observational equivalence kernel**.
3. **Resource-Monotone Bounded Knowledge and the Semantic-Resource Separation Gap**: Even when an omen readout $D$ is information-theoretically sufficient for a target $C$ ($\ker(D) \subseteq \ker(C)$), can an interpreter operating under a finite computational or rule-lookup budget $r$ always extract $C$ from $D$? The **resource-monotone bounded knowledge theorem** and **semantic-resource separation theorem** prove that while bounded knowledge grows monotonically with budget $r \le s$, whenever the finite set of affordable decoding rules is smaller than the space of all functions on the realized omen image, **there necessarily exist targets that are semantically determined by the omen yet uncomputable within the finite budget**.

---

## 6.1.1 Minimal Sufficiency Universal Property of Finite Future Windows and Multi-Target Tuples

In a formal model of prognostic reckoning, let $X$ be the state space of underlying world configurations, $F : X \to X$ the single-step deterministic update (such as an annual or hourly transition), and $q : X \to B$ the macroscopic observation readout of interest (such as seasonal fortune, five-phase balance, or line auspiciousness). Over a finite horizon $n \in \mathbb{N}$, an initial state $x \in X$ generates the $(n + 1)$-step observation trajectory $(q(F^0 x), q(F^1 x), \dots, q(F^n x))$.

Why do classical prognostic systems require multi-component symbolic arrays—six lines ($2^6 = 64$ hexagrams) or four stem-branch pillars (eight characters)—rather than compressing the future into a single scalar token? The minimal sufficiency theorems below supply the exact answer: any candidate interface $r : X \to R$ capable of determining every horizon observation $q(F^i x)$ for $0 \le i \le n$ must refine the joint future window $W_n$ (so that $W_n$ factors through the realized image of $r$). Thus $W_n$ is the coarsest (minimal-entropy) interface that preserves complete horizon predictability: any coarser summary loses predictive fidelity at some step $i \le n$, while any finer chart detail is redundant relative to the horizon-$n$ observations.

::: {.definition #def-xuan-ch06-s01-finite-horizon-window-and-omen-kernel title="Finite Future Prediction Windows, Omen Equivalence Kernels, and Resource-Bounded Classifiers"}
(**MODEL**) On a nonempty state space $X$ equipped with a deterministic update $F : X \to X$ and concept readouts, we define four formal structures:

1. **Realized Future Joint Window and Raw Observation Tuple**: Given an observation readout $q : X \to B$ and a horizon $n \in \mathbb{N}$, the horizon-$n$ raw window tuple is $W_n(x) := \bigl(q(F^0 x), q(F^1 x), \dots, q(F^n x)\bigr) \in (\mathrm{Fin}(n + 1) \to B)$; its corestriction to the realized image $\mathrm{Im}(W_n)$ is the realized joint window.
2. **Omen Equivalence Kernel and Readout Refinement (`Refines`)**: For any omen or chart readout $D : X \to Y_D$, its observational equivalence kernel is the equivalence relation

   $$
   \ker(D) := \bigl\{(x_1, x_2) \in X \times X \;\big|\; D(x_1) = D(x_2)\bigr\}.
   $$

   We say that $D$ **refines** (or determines) a target readout $C : X \to Y_C$, written $\mathrm{Refines}(C, D)$, if there exists a decoding factor $f : Y_D \to Y_C$ such that $C = f \circ D$.
3. **Multi-Target Joint Tuple**: For any index set $I$ and any indexed family of possibly dependent target readouts $\{C_i : X \to Y_i\}_{i \in I}$, the joint tuple readout is $\mathbf{C}_I : X \to \prod_{i \in I} Y_i$ defined by $\mathbf{C}_I(x)(i) := C_i(x)$.
4. **Resource-Bounded Uniform Classifier**: Given an evidence readout $E : X \to Y_E$, a budget parameter $r$, and a budget-indexed family of affordable classifiers $\mathcal{P}(r) \subseteq (Y_E \to \mathrm{Bool})$, a predicate $P : X \to \mathrm{Bool}$ has a uniform bounded classifier at budget $r$ if there exists $g \in \mathcal{P}(r)$ such that $P = g \circ E$.
:::

This definition provides an exact mathematical yardstick for the information capacity and resolution limit of any prognostic symbol system. We now state the minimal sufficiency theorems for finite future windows and multi-target families.

::: {.theorem #thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency title="Finite Future-Window Minimal Sufficiency and Multi-Target Joint Tuple Factorization Theorems" lean="D5/S3/ConceptDynamics/FutureWindows/FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency D5/S3/ConceptDynamics/Sufficiency/FiniteWindowMinimalSufficiency.finite_window_minimal_sufficiency D5/S3/ConceptDynamics/Refinement/MultiTargetMinimalSufficiency.multi_target_minimal_sufficiency"}
In the future-window and multi-target sufficiency modules, the following three minimal sufficiency theorems hold:

1. **Minimal Sufficiency of the Realized Future Joint Window (`finite_future_window_minimal_sufficiency`)**: For any observation $q$, deterministic update $F$, and horizon $n \in \mathbb{N}$, every realized observation $x \mapsto q(F^i x)$ for $0 \le i \le n$ factors through the realized joint window; conversely, if each realized observation factors through the realized image of an interface $r$, then the realized joint window also factors through that image.
2. **Minimal Sufficiency of the Raw Window Tuple on Nonempty State Types (`finite_window_minimal_sufficiency`)**: On a nonempty state type $X$, the raw tuple of observations $W_n(x) = (q(F^i x))_{i=0}^n$ from time $0$ through $n$ determines each realized orbit observation, and factors through any interface $r$ whose raw coordinate type determines each realized observation.
3. **Multi-Target Minimal Sufficiency (`multi_target_minimal_sufficiency`)**: A readout interface $r$ determines every member of an indexed, possibly dependent family of targets $\{C_i\}_{i \in I}$ if and only if $r$ determines the tuple $\mathbf{C}_I$ of all target values; moreover, the tuple determines every component and factors through every jointly sufficient interface.
:::

::: {.proof}
Parts 1 (`finite_future_window_minimal_sufficiency`) and 2 (`finite_window_minimal_sufficiency`) follow from the universal property of product types: in the forward direction, the $i$-th coordinate projection $\pi_i$ recovers the $i$-th orbit observation $q(F^i x)$ directly from the window tuple; in the converse direction, if each $i \in \mathrm{Fin}(n + 1)$ admits a decoding factor $g_i$ from the realized image (or raw coordinate type on a nonempty state space) of $r$ such that $q(F^i x) = g_i(r(x))$, assembling the product map $G(z)(i) := g_i(z)$ yields $G(r(x)) = W_n(x)$, factoring the joint window through $r$. Part 3 (`multi_target_minimal_sufficiency`) generalizes the finite horizon index set $\mathrm{Fin}(n + 1)$ to an arbitrary dependent product $\prod_{i \in I} Y_i$, proving that component-wise factorability is equivalent to joint tuple factorability. The full proof is checked by the Lean kernel.
:::

---

## 6.1.2 Universal Sufficiency Factorization and Omen Equivalence-Kernel Duality

Across the history of Chinese prognostication, practitioners debated the relative resolving power of competing symbolic architectures (*Nàjiǎ* six-line hexagrams, *Méihuā* numerology, Four Pillars natal charts, *Qímén* Nine-Palace arrays). Mathematically, any divinatory readout $D : X \to Y_D$ partitions the underlying state space $X$ into disjoint **observational equivalence fibers** $D^{-1}(y)$: any two states $x_1, x_2 \in X$ lying in the same fiber yield the exact same visible hexagram or chart ($D(x_1) = D(x_2)$).

The universal sufficiency factorization theorem and concept-kernel order duality theorem below prove that **an omen readout $D$ suffices to determine a target readout $C$ if and only if the equivalence kernel of $D$ is at least as fine as that of $C$ ($\ker(D) \subseteq \ker(C)$)—meaning that $C$ is constant on every observational fiber of $D$**.

::: {.theorem #thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality title="Universal Sufficiency Factorization Theorem and Concept-Kernel Order Duality" lean="D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel"}
In the universal sufficiency and concept-kernel duality modules, the following two theorems hold:

1. **Three-Way Equivalence of Universal Sufficiency Factorization (`universal_sufficiency_factorization`)**: For a nonempty state type $X$, a candidate readout $D$, and a target readout $C$, the following three conditions are equivalent:

   - **Canonical Target Refinement**: The readout $D$ refines the canonical target readout $C$;
   - **Full-Coordinate Factor Existence**: There exists a decoding factor $f$ from the entire coordinate type of $D$ to the realized target image $\mathrm{Im}(C)$ recovering $C$ on all states;
   - **Constancy on Readout Fibers**: The target $C$ is constant on every fiber of $D$ ($\forall x_1, x_2 \in X,\; D(x_1) = D(x_2) \implies C(x_1) = C(x_2)$).

2. **Kernel Order Duality for Effective Surjective Readouts (`effective_refines_iff_reverse_kernel`)**: For effective (surjective) readouts $C$ and $D$, $C$ factors through $D$ ($D$ refines $C$) if and only if every pair of states with the same $D$ readout has the same $C$ readout:

   $$
   \bigl(\exists\, f,\; C = f \circ D\bigr) \;\Longleftrightarrow\; \bigl(\forall x_1, x_2 \in X,\; D(x_1) = D(x_2) \implies C(x_1) = C(x_2)\bigr).
   $$
:::

::: {.proof}
In both part 1 (`universal_sufficiency_factorization`) and part 2 (`effective_refines_iff_reverse_kernel`), if $C = f \circ D$ for some decoding map $f$, then $D(x_1) = D(x_2)$ immediately implies $C(x_1) = f(D(x_1)) = f(D(x_2)) = C(x_2)$, establishing fiber constancy $\ker(D) \subseteq \ker(C)$. Conversely, if $C$ is constant on the fibers of $D$, then on the realized image $\mathrm{Im}(D)$ the assignment $f(D(x)) := C(x)$ is well-defined independent of the fiber representative $x$; for surjective readouts $\mathrm{Im}(D) = Y_D$ already covers the full coordinate domain, while for general readouts on a nonempty state space $X$, extending $f$ to unrealized coordinates in $Y_D \setminus \mathrm{Im}(D)$ via the default realized target value of an arbitrary inhabited witness $x_0 \in X$ yields a total factor $C = f \circ D$. The full proof is checked by the Lean kernel.
:::

To make the resolution boundary of observational equivalence kernels concrete, the table below compares the symbolic image cardinalities, equivalence-kernel granularities, and aliasing limits across major classical Chinese prognostic interfaces:

| Classical Symbolic Interface $D$ | Realized Image Size $|\mathrm{Im}(D)|$ | Maximum Equivalence Fibers of $\ker(D)$ | Information-Theoretic Consequence Beyond $\ker(D)$ |
| :--- | :---: | :---: | :--- |
| **Single-Line *Yin-Yang* Readout** | $2^1 = 2$ | $2$ equivalence fibers (*Yin* / *Yang*) | Cannot resolve any trajectory with $\ge 3$ distinct outcomes |
| **Four Images / Eight Trigrams** | $2^2 = 4$ / $2^3 = 8$ | $4$ or $8$ equivalence fibers | Suffices only for coarse or short-horizon binary targets |
| **Sixty-Four Hexagrams (Primary)** | $2^6 = 64$ | $64$ primary hexagram fibers | Any target varying inside a single hexagram fiber aliases |
| **Primary + Resulting Hexagram Pair** | $64 \times 64 = 4{,}096$ | $4{,}096$ transition-pair fibers | Acts as a two-step joint window $W_1$, refining $\ker(D)$ |
| **Four-Pillar Natal Chart (*Bāzì*)** | $\le 60^4 = 12{,}960{,}000$ | $\approx 5.18 \times 10^5$ valid calendar fibers | All individuals sharing one birth pillar tuple lie in one fiber |

Even when a symbolic chart expands to hundreds of thousands of four-pillar equivalence classes, whenever the underlying world state space $X$ exceeds $|\mathrm{Im}(D)|$, every equivalence fiber of $\ker(D)$ groups together distinct real-world histories that share the exact same chart—proving mathematically why no target $C$ that varies among individuals born in the same two-hour stem-branch window can ever factor through the chart readout $D$ alone.

This verdict can be turned into a lower bound on errors of judgment. Suppose two real states lie in the same chart fiber, one fortunate and one unfortunate. However refined a method is, if it looks only at the chart it must give both states the same verdict, so it is wrong on at least one of them; and this bound cannot be improved, since a constant verdict is wrong on exactly one.

::: {.theorem #thm-xuan-ch06-s01-mixed-fiber-decision-error title="Impossibility of Zero Error on a Mixed Evidence Fiber and Tightness of the Error Bound" lean="D5/S3/ConceptDynamics/Decision/MixedFiberZeroErrorImpossible.mixed_fiber_zero_error_impossible D5/S3/ConceptDynamics/Decision/MixedFiberZeroErrorImpossible.mixed_fiber_error_bound_is_tight"}
Let $\mathrm{evidence} : \mathrm{State} \to \mathrm{Evidence}$ be an evidence readout and $\mathrm{label} : \mathrm{State} \to \mathrm{Bool}$ the true label. If states $x, y$ satisfy $\mathrm{evidence}(x) = \mathrm{evidence}(y)$, $\mathrm{label}(x) = \mathrm{true}$, and $\mathrm{label}(y) = \mathrm{false}$, then:

1. **Zero error is impossible (`mixed_fiber_zero_error_impossible`)**: for every deterministic decision rule $\mathrm{decide} : \mathrm{Evidence} \to \mathrm{Bool}$ that depends only on the evidence, $\mathrm{decide}(\mathrm{evidence}(x)) \neq \mathrm{label}(x)$ or $\mathrm{decide}(\mathrm{evidence}(y)) \neq \mathrm{label}(y)$.
2. **The error bound is tight (`mixed_fiber_error_bound_is_tight`)**: writing $\mathrm{pairErrorCount}(\mathrm{decide}; x, y)$ for the number of errors of the rule at $x$ and at $y$, every rule satisfies $1 \le \mathrm{pairErrorCount}(\mathrm{decide}; x, y)$, and some rule attains $\mathrm{pairErrorCount}(\mathrm{decide}; x, y) = 1$.
:::

::: {.proof}
Because the evidence is the same, the rule returns one Boolean value at both points, $\mathrm{decide}(\mathrm{evidence}(x)) = \mathrm{decide}(\mathrm{evidence}(y))$. If it is correct at $x$, that value is $\mathrm{true}$ and disagrees with $\mathrm{false}$ at $y$; otherwise it is already wrong at $x$. Tightness is witnessed by a constant rule: always answering $\mathrm{true}$ is correct at $x$ and wrong at $y$, exactly one error. The full proof is checked by the Lean kernel.
:::

Applied to the table above: as soon as one four-pillar fiber contains both a person who prospers and one who struggles, every fortune verdict computed from the four pillars alone is wrong about at least one of them. This is not a shortfall of the practitioner's skill but the information ceiling of the chart interface itself.

---

## 6.1.3 Interpretive Bottlenecks under Finite Resources: Bounded Knowledge and Semantic-Resource Separation

Even when an omen interface $D$ is semantically sufficient for a target $C$ ($\ker(D) \subseteq \ker(C)$), does possessing the chart $D(x)$ guarantee that an interpreter with finite computational or rule-lookup resources can extract $C(x)$?

The theorem below establishes a strict separation between **semantic sufficiency** (information presence in the omen fibers) and **resource-bounded extractability**: whenever the set of affordable decoding rules $\mathcal{F}_{\mathrm{budget}}$ is smaller than the full function space on the realized omen image, some semantically sufficient targets remain unrecoverable within budget.

::: {.theorem #thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap title="Resource-Monotone Bounded Knowledge, Structural-vs-Bounded Counterexample, and Semantic-Resource Separation Theorem" lean="D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.resource_monotone_bounded_knowledge D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.structural_knowledge_not_bounded_counterexample D5/S3/ConceptDynamics/Refinement/SemanticResourceSeparation.semantic_sufficiency_can_exceed_finite_resources"}
In the bounded-knowledge and semantic-resource separation modules, the following three theorems hold:

1. **Monotonicity of Bounded Knowledge under Expanding Budgets (`resource_monotone_bounded_knowledge`)**: If the set of available classifiers grows monotonically with budget ($r \le s \implies \mathcal{P}(r) \subseteq \mathcal{P}(s)$), then any true predicate at an admissible anchor that admits a uniform classifier through the evidence at budget $r$ still admits one at every higher budget $s \ge r$.
2. **Separation of Structural Knowledge from Zero-Budget Bounded Knowledge (`structural_knowledge_not_bounded_counterexample`)**: On a Boolean state space, there exists a true predicate that is strictly constant on evidence fibers at an admissible anchor (possessing complete structural knowledge), yet an empty budget-zero program family precludes any budget-zero classifier.
3. **Semantic Sufficiency Can Exceed Finite Resource Budgets (`semantic_sufficiency_can_exceed_finite_resources`)**: If the finite set of affordable decoding factors $\mathcal{F}_{\mathrm{budget}}$ is strictly smaller than the set of all functions from the realized readout image $\mathrm{Im}(D)$ to a finite nonempty output type $Y$ ($|\mathcal{F}_{\mathrm{budget}}| < |Y|^{|\mathrm{Im}(D)|}$), then there exists a target readout $C$ that factors semantically through $D$ yet admits no factor within budget.
:::

::: {.proof}
For part 1 (`resource_monotone_bounded_knowledge`), the inclusion $\mathcal{P}(r) \subseteq \mathcal{P}(s)$ directly lifts any uniform classifier witnessing bounded knowledge at budget $r$ to budget $s \ge r$. For part 2 (`structural_knowledge_not_bounded_counterexample`), taking the identity evidence readout on $\mathrm{Bool}$ ensures singleton fibers (so every predicate is constant on fibers), while assigning the empty classifier set $\varnothing$ at budget $0$ prevents any bounded classifier from existing. For part 3 (`semantic_sufficiency_can_exceed_finite_resources`), every function $g : \mathrm{Im}(D) \to Y$ defines a semantically sufficient target $C_g := g \circ D$, and distinct functions $g_1 \neq g_2$ on the realized image produce distinct targets $C_{g_1} \neq C_{g_2}$; by the finite pigeonhole principle, when $|\mathcal{F}_{\mathrm{budget}}| < |Y|^{|\mathrm{Im}(D)|}$, at least one semantically factorable target $C_g$ cannot be realized by any affordable factor in $\mathcal{F}_{\mathrm{budget}}$. The full proof is checked by the Lean kernel.
:::

These three results separate two distinct epistemic bottlenecks in prognostic practice:

- **The Equivalence-Kernel Boundary**: When $\ker(D) \not\subseteq \ker(C)$, a single omen fiber already contains states with opposite target outcomes; no amount of interpretive ingenuity can recover information that the symbolic interface $D$ has already quotiented away.
- **The Finite-Resource Decoding Boundary**: Even when $\ker(D) \subseteq \ker(C)$ (so the target is semantically determined by the omen), any finite rule manual $\mathcal{F}_{\mathrm{budget}}$ of size smaller than $|Y|^{|\mathrm{Im}(D)|}$ necessarily leaves an exponential majority of semantically sufficient target mappings unrepresented.

---

## 6.1.4 Worked Audit: Four-Image Horizon Windows, Equivalence-Kernel Inclusion, and the Finite Rule-Book Gap

In the worked example below, we construct the $1$-step and $2$-step future observation windows on a $4$-state dynamical cycle, test sufficiency via equivalence-kernel inclusion $\ker(D) \subseteq \ker(C)$, and quantify the pigeonhole gap between semantic sufficiency and a finite divinatory manual.

::: {.example #ex-xuan-ch06-s01-yijing-horizon-window-and-kernel-refinement-audit title="Hand Audit of Two-Step Future Windows on Four Images, Equivalence-Kernel Fiber Constancy, and the Finite Manual Pigeonhole Gap"}
1. **Minimal Sufficiency of Future Windows $W_1$ and $W_2$ on a Four-Image (*Sìxiàng*) Cycle**:
   Let the state space be the Four Images $X = \{s_{00}\text{ (Old Yin)},\, s_{01}\text{ (Young Yang)},\, s_{10}\text{ (Young Yin)},\, s_{11}\text{ (Old Yang)}\}$ evolving under the deterministic $4$-cycle $F : s_{00} \mapsto s_{01} \mapsto s_{11} \mapsto s_{10} \mapsto s_{00}$, with binary auspiciousness readout $q : X \to \{0\text{ (adverse)}, 1\text{ (favorable)}\}$ given by $q(s_{00}) = 0$, $q(s_{01}) = 1$, $q(s_{11}) = 1$, $q(s_{10}) = 0$. We tabulate the horizon-$1$ window $W_1$ and horizon-$2$ window $W_2$:

   | Initial State $x \in X$ | Present $q(x)$ | Step-1 $q(F x)$ | Step-2 $q(F^2 x)$ | Window $W_1(x)$ | Window $W_2(x)$ | Equivalence Fiber of $W_1$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
   | **$s_{00}$ (Old Yin)** | $0$ | $1$ | $1$ | $(0, 1)$ | $(0, 1, 1)$ | $\{s_{00}\}$ (Singleton resolved) |
   | **$s_{01}$ (Young Yang)** | $1$ | $1$ | $0$ | $(1, 1)$ | $(1, 1, 0)$ | $\{s_{01}\}$ (Singleton resolved) |
   | **$s_{11}$ (Old Yang)** | $1$ | $0$ | $0$ | $(1, 0)$ | $(1, 0, 0)$ | $\{s_{11}\}$ (Singleton resolved) |
   | **$s_{10}$ (Young Yin)** | $0$ | $0$ | $1$ | $(0, 0)$ | $(0, 0, 1)$ | $\{s_{10}\}$ (Singleton resolved) |

   - **Insufficient instantaneous readout $D_0(x) = q(x)$**: The equivalence kernel of $D_0$ partitions $X$ into two $2$-element fibers $\ker(D_0) = \bigl\{\{s_{00}, s_{10}\},\, \{s_{01}, s_{11}\}\bigr\}$. Within the fiber $\{s_{00}, s_{10}\}$, the step-$1$ target $C_1(x) = q(Fx)$ takes distinct values $C_1(s_{00}) = 1 \neq C_1(s_{10}) = 0$. By [@thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality], because $\ker(D_0) \not\subseteq \ker(C_1)$, the instantaneous readout $D_0$ **cannot** determine the next step.
   - **Minimal sufficient window $W_1(x) = (q(x), q(Fx))$**: Across the four states, $W_1(x)$ realizes all four distinct pairs in $\{0, 1\}^2$, refining the equivalence kernel to the discrete diagonal $\ker(W_1) = \Delta_X$. By [@thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency], $W_1$ is minimal sufficient for horizon $1$, and even determines the horizon-$2$ window $W_2(x)$ via the decoding factor $f(a, b) = (a, b, 1 - a)$.

2. **Pigeonhole Gap between Semantic Sufficiency and a Finite Divination Manual**:
   Suppose a hexagram readout $D : X \to Y_D$ realizes all $|\mathrm{Im}(D)| = 64$ hexagrams, and we seek a binary outcome $Y = \{0, 1\}$ ($|Y| = 2$). The number of distinct binary target concepts $C = g \circ D$ that factor semantically through $D$ is $|Y|^{|\mathrm{Im}(D)|} = 2^{64} \approx 1.84 \times 10^{19}$. If a printed divination manual encodes at most $|\mathcal{F}_{\mathrm{budget}}| = 10{,}000$ lookup rules, then by [@thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap], clause (3), at least $2^{64} - 10^4$ semantically sufficient targets admit no exact decoding rule in the manual.
:::

::: {.remark #rem-xuan-ch06-s01-xici-goushen-zhiyuan-and-sufficient-statistics title="Historical Notes: The Xici on 'Illuminating Past and Discerning Future', Jing Fang's Multi-Target Coding, and Sufficient Statistics"}
In the *Great Commentary II* (*Xici Xia*), the *Zhouyi* characterizes its symbolic architecture as "tracing origins and summing up endings to form its substance; the six lines intermingle according to timely things." Historically, Jing Fang's Western Han *Nàjiǎ* system—which attached stems, branches, five phases, six relations (*liùqīn*), and subject-object markers (*shì-yìng*) to the six lines—was an explicit attempt to refine the observational equivalence kernel $\ker(D)$ so that a single cast chart could simultaneously resolve an indexed family of targets $\{C_i\}_{i \in I}$. In the twentieth century, Ronald Fisher (1922) and Paul Halmos and Leonard Savage (1949) formalized sufficient statistics and minimal sufficient factorizations in mathematical statistics. Theorems [@thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency], [@thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality], and [@thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap] establish the measure-free, concept-dynamical foundation of this theory, delineating the exact boundary between what a divinatory sign system encodes in principle and what finite interpretive resources can extract in practice.
:::
