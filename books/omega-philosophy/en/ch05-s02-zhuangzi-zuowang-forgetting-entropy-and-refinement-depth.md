# 5.2 Zhuangzi's Zuowang, Irreversible Forgetting Quotients, and Separation of Refinement Depth from Clock Time

In [Section 5.1](ch05-s01-locke-husserl-memory-chains-and-retention-windows.md), proceeding from Lockean personal identity and Husserlian retention-protention chains, we proved that the sole dynamical reason for retaining internal memory is to separate states at their earliest future witness of divergence. Yet if a finite observer attempted to resist all forgetting—hoarding every accidental historical tag and every ego-driven status distinction inside its active state—its mind would not only be crushed by an excessive Shannon entropy load, but would fall into what the *Zhuangzi* diagnoses as the exhaustion of "calculating scheming" (*jixin*) and "pre-formed prejudice" (*chengxin*).

This section turns to the dual dimension of diachronic consciousness: **forgetting, irreversible quotient projections, and observational refinement depth**. Bringing the Daoist practices of **sitting in forgetfulness** (*zuowang*, *Zhuangzi* Chapter 6, *Da Zongshi*) and **fasting of the mind** (*xinzhai*, *Zhuangzi* Chapter 4, *Renjianshi*) into dialogue with observer memory dynamics and Shannon entropy theory, we establish six certified theorems governing two-time fiberwise forgetting counterexamples, finite remember-forget-recall certificate histories, the non-monotonic separation of external clock ticks from refinement depth, finite-state stabilization horizons, the zero-conditional-entropy characterization of prediction stability depth, and the conditional Shannon entropy lower bound for predictive memory.

---

## 5.2.1 Zhuangzi's Sitting in Forgetfulness (Zuowang) and Fasting of the Mind (Xinzhai): Two-Time Fiber Counterexamples and Remember-Forget-Recall Certificates

Within classical Chinese philosophy, the *Zhuangzi* elevates **forgetting** (*wang*) from a cognitive defect into a rigorous method of spiritual and epistemic liberation. In Chapter 4 (*In the World of Men*, *Renjianshi*), Confucius defines **fasting of the mind** (*xinzhai*): "Unify your attention! Do not listen with your ears, listen with your mind; do not listen with your mind, listen with your vital breath (*qi*)! Listening stops at the ears; the mind stops at tallying labels. Vital breath is empty and waits responsively upon things. The Dao gathers in emptiness alone—and that emptiness is the fasting of the mind." In Chapter 6 (*The Great and Venerable Teacher*, *Da Zongshi*), Yan Hui reports his three-stage progression: first forgetting benevolence and righteousness (*wang renyi*), next forgetting rites and music (*wang liyue*), and finally achieving **sitting in forgetfulness** (*zuowang*): "casting off limbs and trunk, dismissing keen hearing and sight, parting from form and letting go of calculating knowledge, merging with the Great Thoroughfare—this is called sitting in forgetfulness."

Why does Daoist philosophy treat deliberate forgetting as an epistemic advance rather than a loss? To answer rigorously, we first formalize what it means for an observer to **forget an event between two ordered times $t_0 < t_1$**:

1. **The Later-Fiber Counterexample Criterion for Two-Time Forgetting (`forgot_iff_later_fiber_counterexample`)**: On a preordered time domain, an observer who knows an event $E$ at time $t_0$ has forgotten $E$ at time $t_1$ **if and only if** $t_0 < t_1$, the event $E$ remains recorded in the domain ledger throughout the closed interval $[t_0, t_1]$, its value is constant across every $t_0$-readout fiber (so the $t_0$-readout determines $E$), and **two worlds belonging to a single $t_1$-readout fiber have different values of $E$**! Algebraically, forgetting is a **coarsening (fiber merger) of the active readout kernel across time**: two possibilities that were separated into distinct fibers at $t_0$ are quotiented into a single equivalence class at $t_1$, producing an intra-fiber counterexample pair $(w_1, w_2)$.
2. **Certified Histories of Remember, Forget, and Recall (`remember_forget_recall_certificate`)**: When an internal distinction is quotiented out, can a bounded system transition through forgetting and subsequently recover the claim via a certified recall transition while retaining an honest audit record that forgetting occurred? Theorem `remember_forget_recall_certificate` proves that the finite forgetting-certificate transition system admits a coherent history passing from `Remember` through `Forgotten` to `Recall`, where the terminal state both restores compatible claims and preserves the logged forgetting mark in its certificate ledger.

::: {.definition #def-oph-ch05-s02-two-time-forgetting-and-predictive-entropy title="Two-Time Fiberwise Forgetting, Prediction Stability Depth, and Predictive Memory Conditional Entropy"}
Let $X$ be a finite state space, $F : X \to X$ a deterministic one-step update operator, $q : X \to O$ a finite observational readout map, and $p : X \to \mathbb{R}_{\ge 0}$ a normalized nonnegative state probability distribution.

1. **Two-Time Fiberwise Forgetting**: On a preordered time type, let an event $E$ remain in the ledger across $[t_0, t_1]$ with $t_0 < t_1$. The observer undergoes **fiber-merging forgetting** of $E$ between $t_0$ and $t_1$ if $E$ is constant on every $t_0$-readout fiber $q_{t_0}^{-1}(o)$ whereas there exist two worlds $w_1, w_2$ in a single $t_1$-readout fiber ($q_{t_1}(w_1) = q_{t_1}(w_2)$) satisfying $E(w_1) \ne E(w_2)$.

2. **Prediction Stability Depth**: Denote the length-$(m+1)$ readout word through step $m \in \mathbb{N}$ by $W_m(x) = (q(x), q(F(x)), \dots, q(F^m(x)))$. A horizon $m_{\mathrm{stab}} \in \mathbb{N}$ is a **prediction stability depth** if equality of finite readout words $\ker(W_{m_{\mathrm{stab}}})$ coincides with equality of complete infinite readout itineraries.

3. **Next-Step Conditional Prediction Entropy and Canonical Predictive Memory**: At horizon $m$, the conditional Shannon entropy of the next readout $q_{m+1}$ given the word $W_m$ is denoted $H(q_{m+1} \mid W_m)$. For any internal memory map $M : X \to \mathcal{M}$ that determines both the current readout $q$ and its own one-step updated value $M \circ F$, its conditional Shannon entropy given $q$ is denoted $H(M \mid q)$, and the canonical quotient induced by the complete future predictive equivalence kernel is denoted $\pi_{\mathrm{pred}}$.
:::

---

## 5.2.2 Non-Monotonic Separation of Clock Ticks from Cognitive Refinement Depth: Finite Stable Depth and Completion Steps

In the [Chapter 5 Introduction](ch05-observer-is-universe.md), we noted Henri Bergson's distinction between homogeneous external clock time and lived duration (*durée*). Combining Daoist *zuowang* with finite-state prediction-certificate theory now reveals the exact quantitative relationship between elapsed external clock ticks $t$ and internal observational refinement depth:

- **Bidirectional Decoupling of Clock Ticks and Refinement Depth (`clock_time_does_not_determine_refinement_depth`)**: This theorem supplies two simultaneous counterexamples establishing complete independence: (i) a one-state system (or an observer resting in an already-equilibrated *zuowang* fixed point) can iterate through arbitrarily many external clock ticks $t = 1, 2, \dots, 10^6$ while its refinement completion depth remains identically $0$; (ii) conversely, in an explicit four-state system (`{zero, one, two, three}`), advancing from `.zero` to `.one` takes only a **single** clock step ($t = 1$), yet the system's observational refinement completion depth is at least $2$! Thus the external clock count neither bounds refinement depth from above nor bounds it from below.
- **Existence of a Finite Stabilization Horizon on Finite State Spaces (`finite_state_has_stable_depth`)**: Despite the separation between clock time and refinement depth, on any finite state carrier $X$, any deterministic update map and any finite family of observation indices admit a finite horizon $m_{\mathrm{stab}} < \infty$ at which equality of joint readout words through $m_{\mathrm{stab}}$ coincides with equality of complete infinite joint itineraries. Consequently, a finite observer never needs an infinite memory archive: once the retention horizon reaches $m_{\mathrm{stab}}$, all older historical distinctions can be forgotten without losing a single bit of future predictive power.

::: {.theorem #thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation title="Two-Time Fiber Forgetting Criterion, Remember-Forget-Recall Certificate, and Separation of Clock Time from Refinement Depth" lean="D5/S3/ObserverMemory/TwoTimeKnowledge.forgot_iff_later_fiber_counterexample D5/S3/ObserverMemory/FiniteForgettingCertificate.remember_forget_recall_certificate D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth"}
In the formal theory of two-time observer knowledge, finite forgetting certificates, and refinement completion depth, the following three theorems hold:

1. **Later-Fiber Counterexample Criterion for Two-Time Forgetting** (`forgot_iff_later_fiber_counterexample`): On a preordered time type, forgetting of an event between $t_0$ and $t_1$ occurs if and only if $t_0 < t_1$, the event remains in the ledger throughout the closed interval $[t_0, t_1]$, its value is constant on every $t_0$-readout fiber, and two worlds inside a single $t_1$-readout fiber have different event values.
2. **Existence of Certified Remember-Forget-Recall Histories** (`remember_forget_recall_certificate`): The finite forgetting-certificate model admits a valid history passing from a coherent `Remember` state through `Forgotten` to `Recall`, where the terminal state retains the logged forgetting mark and maintains compatible claims.
3. **External Clock Time Does Not Determine Refinement Completion Depth** (`clock_time_does_not_determine_refinement_depth`): (i) There exists a one-state system that can iterate for arbitrarily many clock ticks with completion depth $0$; and (ii) there exists a four-state system in which `.zero` advances to `.one` in a single clock step while the refinement completion depth is at least $2$.
:::

::: {.proof}
Clause (1) unfolds the fiberwise definition of knowledge at $t_0$ and non-knowledge at $t_1$: knowing $E$ at $t_0$ means $E$ is constant on every $t_0$-readout fiber, whereas failing to know $E$ at $t_1$ is equivalent by negation of universal fiber constancy to the existence of two worlds $w_1, w_2$ in a single $t_1$-readout fiber with $E(w_1) \ne E(w_2)$; conjoining with $t_0 < t_1$ and ledger persistence across $[t_0, t_1]$ yields the biconditional.

Clause (2) constructs an explicit three-stage trajectory $\sigma_0 (\mathtt{Remember}) \to \sigma_1 (\mathtt{Forgotten}) \to \sigma_2 (\mathtt{Recall})$ in the finite certificate transition system and verifies by direct transition checking that $\sigma_1$ records the forgetting mark while dropping direct retrieval, and $\sigma_2$ restores compatible claims while preserving the monotone forgetting mark.

Clause (3) evaluates the partition stabilization depth on the singleton carrier `Unit` (where the partition is already stable at depth $0$ regardless of how many clock iterations occur) and on the four-state shift carrier `{zero, one, two, three}` (where advancing `.zero` to `.one` in $1$ tick still requires at least $2$ readout-horizon steps to separate the delayed states). The full proof is checked by the Lean kernel.
:::

The four-state system of §5.2.4 gives the most direct picture of item (1).

::: {.viz src="retention-windows" preset="merge" height="500"}
The four-state zuowang model with the clock at $t = 1$. The arrows on the left are $F$: both $x_0$ and $x_1$ point to $x_0$, and the discs show that after one step the mass of both sits on $x_0$ ($\tfrac12$ in all). Two worlds that could be told apart at $t = 0$ are one state at $t = 1$, so the event "the start was $x_1$" is forgotten between the two times; the bottom row $H(p_k)$ falls from $2 \ln 2$ to $\ln 2$.
:::

---

## 5.2.3 The Zero-Conditional-Entropy Criterion for Prediction Stability Depth and the Predictive Memory Entropy Lower Bound

We can now formulate in exact information-theoretic terms the central insight of *xinzhai* ("fasting of the mind") and *zuowang* ("sitting in forgetfulness"): **for an observer who seeks to respond to the world with "emptiness waiting upon things" (*xu er dai wu*), which internal distinctions must be retained, which should be forgotten, and what is the absolute lower bound on the Shannon entropy of internal memory?**

Theorems `prediction_stability_depth_eq_conditional_entropy_zero` and `predictive_memory_entropy_lower_bound` supply two foundational quantitative laws:

1. **Prediction Stability Depth Equals the Infimum Horizon of Zero Next-Step Conditional Entropy (`prediction_stability_depth_eq_conditional_entropy_zero`)**: On any finite state and readout carrier with strictly positive probability mass at every state ($\forall x \in X,\; p(x) > 0$), the combinatorial prediction stability depth $m_{\mathrm{stab}}$ **equals the exact natural infimum of horizons $m$ at which the conditional Shannon entropy of the next readout $q_{m+1}$ given the word $W_m$ vanishes**:

   $$
   m_{\mathrm{stab}} = \inf\bigl\{m \in \mathbb{N} \;\big|\; H(q_{m+1} \mid W_m) = 0\bigr\}.
   $$

   This theorem bridges algebraic kernel stabilization ($\ker W_m = \ker W_{m+1}$) and Shannon information theory ($H(q_{m+1} \mid W_m) = 0$): the retention horizon reaches complete predictive stability at the exact step where every realized history fiber leaves zero residual uncertainty about the next observation.
2. **Conditional Shannon Entropy Lower Bound for Predictive Memory and the *Zuowang* Quotient (`predictive_memory_entropy_lower_bound`)**: Let $M : X \to \mathcal{M}$ be any internal memory representation on a finite carrier with nonnegative state mass that determines both the current readout $q$ and its own one-step updated value $M \circ F$. Theorem `predictive_memory_entropy_lower_bound` proves that **the conditional Shannon entropy of $M$ given the current readout $q$ is always at least the conditional Shannon entropy of the canonical predictive projection $\pi_{\mathrm{pred}}$ given $q$**:

   $$
   H(M \mid q) \ge H(\pi_{\mathrm{pred}} \mid q), \qquad \Delta H_{\mathrm{ego}}(M) := H(M \mid q) - H(\pi_{\mathrm{pred}} \mid q) \ge 0.
   $$

   The nonnegative excess $\Delta H_{\mathrm{ego}}(M) = H(M \mid \pi_{\mathrm{pred}}) \ge 0$ measures the **redundant ego-attachment entropy** carried by the observer beyond what is needed for predictive coherence! In this formal light, Zhuangzi's *xinzhai* and *zuowang* act as the quotient projection from an over-encumbered memory $M$ onto the minimal predictive quotient $\pi_{\mathrm{pred}}$ (or onto an even coarser equanimity quotient when artificial utilitarian targets are surrendered): by merging distinctions that have zero genuine future consequence, the observer sheds $\Delta H_{\mathrm{ego}}(M)$ completely and attains the theoretical minimum entropy floor $H(\pi_{\mathrm{pred}} \mid q)$.

::: {.theorem #thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound title="Finite-State Stable Depth Existence, Zero-Conditional-Entropy Stability Equivalence, and the Predictive Memory Entropy Lower Bound" lean="D5/S3/ObserverMemory/PredictionCertificates/FiniteStableDepth.finite_state_has_stable_depth D5/S3/ObserverMemory/Prediction/ConditionalEntropyStability.prediction_stability_depth_eq_conditional_entropy_zero D5/S3/ConceptDynamics/Prediction/PredictiveMemoryEntropyLowerBound.predictive_memory_entropy_lower_bound"}
In the theory of finite-state prediction stability and predictive memory Shannon entropy, the following three theorems hold:

1. **Finite State Space Admits a Finite Stable Horizon** (`finite_state_has_stable_depth`): For any finite state type $X$, any deterministic update map $F : X \to X$, and any finite set of observation indices, there exists a finite horizon $m_{\mathrm{stab}} \in \mathbb{N}$ at which equality of joint readout words coincides with equality of complete infinite joint itineraries.
2. **Prediction Stability Depth Equals the Zero-Conditional-Entropy Infimum** (`prediction_stability_depth_eq_conditional_entropy_zero`): For finite state and readout types with strictly positive probability mass at every state ($\forall x \in X,\; p(x) > 0$), the prediction stability depth equals the natural infimum of horizons $m \in \mathbb{N}$ at which the conditional Shannon entropy of the next readout given the readout word through step $m$ is zero ($H(q_{m+1} \mid W_m) = 0$).
3. **Conditional Shannon Entropy Lower Bound for Predictive Memory** (`predictive_memory_entropy_lower_bound`): For finite carriers and nonnegative state mass, any internal memory $M$ that determines both the current readout $q$ and its own one-step updated value has conditional Shannon entropy given $q$ at least that of the canonical predictive projection given the same readout: $H(M \mid q) \ge H(\pi_{\mathrm{pred}} \mid q)$.
:::

::: {.proof}
Clause (1) applies the descending-chain stabilization of equivalence relations on the finite product $X \times X$: as the horizon $m = 0, 1, 2, \dots$ grows, the nested kernels $\ker(W_0) \supseteq \ker(W_1) \supseteq \ker(W_2) \supseteq \dots$ can shrink strictly at most $|X|^2$ times, so there exists a finite $m_{\mathrm{stab}}$ where $\ker(W_{m_{\mathrm{stab}}}) = \ker(W_{m_{\mathrm{stab}}+1})$; permanent one-step stability then equates $\ker(W_{m_{\mathrm{stab}}})$ with the full infinite-itinerary kernel.

Clause (2) uses the strict positivity of the state mass $p(x) > 0$: every realized fiber $W_m^{-1}(w)$ has positive probability, so the conditional Shannon entropy $H(q_{m+1} \mid W_m)$ vanishes if and only if $q_{m+1}$ is deterministic (pointwise constant) on every fiber $W_m^{-1}(w)$, which is equivalent to $\ker(W_m) \subseteq \ker(q_{m+1})$, i.e., $\ker(W_m) = \ker(W_{m+1})$. Taking the natural infimum over $m \in \mathbb{N}$ equates both quantities.

Clause (3) combines the universal factorization of the canonical predictive projection with data-processing monotonicity of conditional Shannon entropy: because $M$ determines the current readout $q$ and its own updated value $M \circ F$, induction shows that $M(x)$ determines the entire future readout sequence $\pi_{\mathrm{pred}}(x)$, so $\pi_{\mathrm{pred}} = h \circ M$ for a deterministic map $h$. Since both $M$ and $\pi_{\mathrm{pred}}$ refine $q$, deterministic postprocessing by $h$ conditioned on $q$ cannot increase Shannon entropy, yielding $H(M \mid q) \ge H(h(M) \mid q) = H(\pi_{\mathrm{pred}} \mid q)$. The full proof is checked by the Lean kernel.
:::

---

## 5.2.4 Worked Audit of a Four-State Zuowang Forgetting Quotient, Predictive Entropy Lower Bound, and Clock-Depth Separation

We now perform a complete hand calculation on a four-state system comparing an ego-encumbered memory $M_{\mathrm{ego}}$ against the *zuowang* minimal predictive projection $\pi_{\mathrm{pred}}$, tracking $H(q_{m+1} \mid W_m)$ to zero, and exhibiting the two-time fiber counterexample.

::: {.example #ex-oph-ch05-s02-four-state-zuowang-and-predictive-entropy-audit title="Worked Four-State Audit: Shedding Redundant Ego-Entropy via Zuowang Projection and Reaching Zero Conditional Prediction Entropy"}
Consider the four-state carrier $X = \{x_0, x_1, x_2, x_3\}$ equipped with the uniform positive probability distribution $p(x_i) = \frac{1}{4}$ ($i = 0, 1, 2, 3$). Define the deterministic one-step transition $F : X \to X$ and binary readout $q : X \to \{A, B\}$ by

$$
F(x_0) = x_0, \quad F(x_1) = x_0, \quad F(x_2) = x_3, \quad F(x_3) = x_3, \qquad q(x_0) = q(x_1) = q(x_2) = A, \quad q(x_3) = B.
$$

Here states $x_0$ and $x_1$ both output $A$ now and both transition to $x_0$ (remaining at $A$ forever)—so the distinction between $x_0$ and $x_1$ is a **purely backward-facing status label with zero future causal or predictive impact** (e.g., "praised yesterday $x_0$" versus "unpraised yesterday $x_1$"). State $x_2$ also outputs $A$ now, but jumps to $x_3$ (outputting $B$) at the next step.

1. **Tracking Next-Step Conditional Prediction Entropy $H(q_{m+1} \mid W_m)$ to Zero at $m_{\mathrm{stab}} = 1$ (Verifying [@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound], clauses (1)–(2))**:

   - At $m = 0$, the fibers of $W_0 = q_0$ are $W_0^{-1}(A) = \{x_0, x_1, x_2\}$ (total mass $\frac{3}{4}$) and $W_0^{-1}(B) = \{x_3\}$ (mass $\frac{1}{4}$). Inside fiber $A$, the next readout is $q_1(x_0) = q_1(x_1) = A$ (conditional probability $\frac{2}{3}$) and $q_1(x_2) = B$ (conditional probability $\frac{1}{3}$). Hence the next-step conditional prediction entropy at $m = 0$ is strictly positive:

     $$
     H(q_1 \mid W_0) = \frac{3}{4}\left(-\frac{2}{3}\ln\frac{2}{3} - \frac{1}{3}\ln\frac{1}{3}\right) + \frac{1}{4}\cdot 0 = \frac{3}{4}\ln 3 - \frac{1}{2}\ln 2 > 0.
     $$

   - At $m = 1$, the span-$1$ readout word $W_1 = (q_0, q_1)$ partitions $X$ into three fibers: $W_1^{-1}(A, A) = \{x_0, x_1\}$ (mass $\frac{1}{2}$), $W_1^{-1}(A, B) = \{x_2\}$ (mass $\frac{1}{4}$), and $W_1^{-1}(B, B) = \{x_3\}$ (mass $\frac{1}{4}$). On $\{x_0, x_1\}$, the step-$2$ readout is identically $q_2(x_0) = q_2(x_1) = A$ (zero intra-fiber uncertainty!), and the two singleton fibers are likewise deterministic. Thus conditional prediction entropy hits zero at $m = 1$:

     $$
     H(q_2 \mid W_1) = \frac{1}{2}\cdot 0 + \frac{1}{4}\cdot 0 + \frac{1}{4}\cdot 0 = 0 \implies m_{\mathrm{stab}} = \inf\{m \mid H(q_{m+1} \mid W_m) = 0\} = 1.
     $$

2. **Comparing Ego-Overloaded Memory $M_{\mathrm{ego}}$ Against the *Zuowang* Minimal Predictive Quotient $\pi_{\mathrm{pred}}$ (Verifying [@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound], clause (3))**:

   - Compare an ego-burdened observer retaining the full identity memory $M_{\mathrm{ego}}(x) = x$ (clinging to the past status distinction between $x_0$ and $x_1$) against a *zuowang* observer retaining the canonical predictive quotient $\pi_{\mathrm{pred}} = W_1$ (merging $\{x_0, x_1\} \mapsto [x_{01}]$ into the three-element predictive quotient $\{[x_{01}], [x_2], [x_3]\}$).
   - Conditioned on the current readout $q_0 \in \{A, B\}$: inside fiber $q_0^{-1}(A) = \{x_0, x_1, x_2\}$ (mass $\frac{3}{4}$), $M_{\mathrm{ego}}$ has conditional distribution $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$, whereas $\pi_{\mathrm{pred}}$ has conditional distribution $(p([x_{01}]\mid A) = \frac{2}{3},\; p([x_2]\mid A) = \frac{1}{3})$. Therefore:

     $$
     H(M_{\mathrm{ego}} \mid q_0) = \frac{3}{4}\ln 3, \qquad H(\pi_{\mathrm{pred}} \mid q_0) = \frac{3}{4}\left(-\frac{2}{3}\ln\frac{2}{3} - \frac{1}{3}\ln\frac{1}{3}\right) = \frac{3}{4}\ln 3 - \frac{1}{2}\ln 2.
     $$

   - Taking the difference verifies the strict conditional entropy reduction achieved by *zuowang* quotienting:

     $$
     H(M_{\mathrm{ego}} \mid q_0) - H(\pi_{\mathrm{pred}} \mid q_0) = \frac{1}{2}\ln 2 > 0 \quad (\text{shedding a full } \ln 2 \text{ of redundant status entropy on } \{x_0, x_1\}\text{!}).
     $$

   - The table below summarizes the four-state audit across both memory representations:

   | State $x \in X$ | Next State $F(x)$ | Current Readout $q_0(x)$ | Infinite Itinerary $W_\infty(x)$ | Ego-Full Memory $M_{\mathrm{ego}}(x)$ | *Zuowang* Predictive Quotient $\pi_{\mathrm{pred}}(x)$ | Position After $t_0=0 \to t_1=1$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $x_0$ (status tag 0) | $x_0$ | $A$ | $(A, A, A, \dots)$ | $x_0$ (retains redundant tag) | $[x_{01}] = (A, A)$ (merged by *zuowang*) | $F(x_0) = x_0$ |
   | $x_1$ (status tag 1) | $x_0$ | $A$ | $(A, A, A, \dots)$ | $x_1$ (retains redundant tag) | $[x_{01}] = (A, A)$ (merged by *zuowang*) | $F(x_1) = x_0$ (fiber merger!) |
   | $x_2$ (active transition) | $x_3$ | $A$ | $(A, B, B, \dots)$ | $x_2$ | $[x_2] = (A, B)$ (kept as future witness) | $F(x_2) = x_3$ |
   | $x_3$ (steady state B) | $x_3$ | $B$ | $(B, B, B, \dots)$ | $x_3$ | $[x_3] = (B, B)$ | $F(x_3) = x_3$ |

3. **Direct Verification of the Two-Time Fiber Counterexample (Verifying [@thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation], clause (1))**:

   - Consider the historical-origin event $E(x) \iff (x = x_1)$. Under fine observation at $t_0 = 0$, $E$ is constant on every singleton $t_0$-fiber; after one update to $t_1 = 1$, because $F(x_0) = F(x_1) = x_0$, the two worlds $w_1 = x_0$ and $w_2 = x_1$ collapse into the exact same $t_1$-state fiber while $E(x_0) = \mathtt{false} \ne \mathtt{true} = E(x_1)$, providing the explicit later-fiber counterexample pair $(x_0, x_1)$ of `forgot_iff_later_fiber_counterexample`.
:::

All three groups of numbers in this ledger appear in the figure below.

::: {.viz src="retention-windows" preset="zuowang" height="500"}
The four-state zuowang model with the clock at $t = 5$. The rows of $x_0$ and $x_1$ are identical, so no window separates them. The bottom row "H(next)" is $H(q_{k+1} \mid W_k)$: it is $\tfrac34 \ln 3 - \tfrac12 \ln 2$ at $k = 0$ and zero from $k = 1$ on, so the stable depth is 1. On the right, $H(X \mid W)$ stays at $\tfrac12 \ln 2$, exactly the extra entropy the full memory of the attached mind carries beyond the minimal predictive projection.
:::

::: {.remark #rem-oph-ch05-s02-zhuangzi-xinzhai-zuowang-and-information-bottleneck title="Historical Coordinates and Epistemic Boundaries: Zhuangzi's Xinzhai and Zuowang, Guo Xiang, and Minimal Predictive Sufficiency"}
The six theorems of this section establish a rigorous dialogue between classical Daoist philosophy of mind and modern predictive information theory:

1. **"The Dao Gathers in Emptiness" (*Wei Dao Ji Xu*) as Minimal Predictive Memory**: In *Zhuangzi* Chapter 4 (*Renjianshi*), "emptiness" (*xu*) is defined not as catatonic blankness, but as responsiveness freed from pre-formed tallying labels (*xin zhi yu fu*); Guo Xiang's classic commentary on *zuowang* (*Zhuangzi Zhu*, c. 300 CE) explains that one who sits in forgetfulness "forgets both the traces (*ji*) and that which left the traces, inwardly unaware of an isolated ego-body and outwardly free of rigid oppositions, thereby becoming one with transformation." Theorem `predictive_memory_entropy_lower_bound` in [@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound], clause (3), gives this principle an exact mathematical realization: an optimal memory representation never hoards every historical trace ($M_{\mathrm{ego}}$), which inflates conditional entropy $H(M \mid q)$, but quotients out all future-equivalent histories to hit the theoretical lower bound $H(\pi_{\mathrm{pred}} \mid q)$—retaining full responsiveness to genuine future transitions while shedding $\Delta H_{\mathrm{ego}} = 0$ of redundant ego noise.

2. **Clock Time, Refinement Depth, and Honest Scope Boundaries**: Theorems `clock_time_does_not_determine_refinement_depth` and `prediction_stability_depth_eq_conditional_entropy_zero` prove the structural independence of external clock ticks from internal refinement completion depth and equate predictive stabilization with the vanishing of next-step conditional Shannon entropy $H(q_{m+1} \mid W_m) = 0$. In accordance with our epistemic honesty contract, note that the mathematics determines which distinctions are redundant **relative to a chosen target readout $q$**. Whether an agent chooses a narrow utilitarian target $q_{\mathrm{util}}$ or the *Zhuangzi*'s holistic equanimity target $q_{\mathrm{Dao}}$ is a normative choice of the top-level readout $q$—and adopting the broader Daoist readout converts anxious status distinctions into intra-fiber noise that can be coherently released through *zuowang*.
:::

With the formal theory of memory chains, retention windows, earliest future witnesses, clock-time versus refinement-depth separation, and *zuowang* predictive entropy bounds complete, [Chapter 6](ch06-causal-jet-triad-and-horizon.md) expands our horizon from the temporal consciousness of a single observer to the multi-agent ethical and cross-cultural world.
