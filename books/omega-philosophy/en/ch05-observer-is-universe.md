# Chapter 5 Memory, Forgetting, and Experienced Time: Earliest Future Witnesses and the Separation of Clock Time from Refinement Depth

In [Chapter 4](ch04-spinor-spacetime-and-self-folding.md), we established the formal boundaries governing first-person qualia and third-person public readouts through phenomenal supervenience, public causal activity, and readout coarsening. Yet an observer does not merely perceive the world at a single frozen instant; it sustains and reshapes its diachronic identity across the flow of time through **memory** and **forgetting**. This brings us to a deep cluster of questions in epistemology and comparative philosophy: **Why do we need memory at all? What is the structural essence of memory in dynamical prediction? Why does the uniform ticking of external clock time fail to coincide with the observer's lived duration and cognitive refinement depth? And when a subject actively or passively forgets a set of distinctions, what exact laws govern the resulting drop in Shannon entropy and the limits of subsequent conceptual refinement?**

In the Western philosophical canon, John Locke anchored personal identity in the reach of consciousness and memory (*An Essay Concerning Human Understanding*, Book II, Chapter xxvii); Edmund Husserl showed in *On the Phenomenology of the Consciousness of Internal Time* that every living present is woven from **retention** (holding onto what has just elapsed), **primal impression**, and **protention** (anticipating what is about to arrive); and Henri Bergson drew a sharp divide between spatialized mechanical **clock time** and indivisible lived **duration** (*duree*). In the classical Chinese tradition, Chapter 6 of the *Zhuangzi* (*The Great and Venerable Teacher*, *Da Zongshi*) introduces through Yan Hui the celebrated practice of **sitting in forgetfulness** (*zuowang*): "casting off limbs and trunk, dismissing keen hearing and sight, parting from form and letting go of calculating knowledge, merging with the Great Thoroughfare--this is called sitting in forgetfulness" (*duo zhiti, chu congming, li xing qu zhi, tong yu datong, ci wei zuowang*).

This chapter proves that in formal concept dynamics, **memory is never a merely nostalgic archive facing backward; it is the earliest future witness separating two states that look identical in the present yet diverge in their future evolution**. We show that external clock ticks are strictly decoupled from internal observational refinement depth, that even a three-state deterministic process can fail memoryless macro-factorization, and that deterministic forgetting obeys an exact one-step Shannon entropy decomposition while permanently precluding downstream refinement of any forgotten distinction.

---

## 5.1 Why the Past Exists for the Future: Earliest Future Witnesses and the Three-State Markov Collapse

In everyday intuition, memory looks like a backward-facing ledger: we remember yesterday's events simply because they happened. From the dynamical standpoint of an observer predicting and acting within the world, however, if two internal states $x, y \in X$ arising from different historical paths produce the exact same observable readout now and at every future step of evolution, then distinguishing those two histories does zero predictive work for the observer.

When, then, **must** an observer rely on internal memory? Precisely when two states share the exact same current macroscopic readout ($q(x) = q(y)$, so that Husserl's present "primal impression" cannot tell them apart), yet as they evolve under the deterministic transition operator $F : X \to X$, their observable readouts diverge at some future step $k \ge 1$ ($q(F^k(x)) \ne q(F^k(y))$)! The reason Husserlian *retention* (memory) is inseparably coupled to *protention* (future anticipation) is that memory is mathematically measured by the **earliest future witness** of divergence:

$$
\begin{aligned}
q_0(x) = q_0(y) \;\land\; \exists m \ge 1,\; q_m(x) \ne q_m(y) \implies k^*(x, y) &:= \min\bigl\{k \in \mathbb{N} \;\big|\; q(F^k(x)) \ne q(F^k(y))\bigr\}, \\
\forall j < k^*(x, y),\quad q(F^j(x)) = q(F^j(y)) \quad &\text{and}\quad q\bigl(F^{k^*(x,y)}(x)\bigr) \ne q\bigl(F^{k^*(x,y)}(y)\bigr).
\end{aligned}
$$

What happens if an observer refuses to retain internal memory and attempts to predict the next macroscopic readout $q(F(x)) \in B$ directly from the current coarse macroscopic readout $q(x) \in B$ alone—that is, attempts to construct a memoryless macroscopic transition law $\bar{F} : B \to B$ satisfying $\bar{F} \circ q = q \circ F$? Theorem [`deterministic_three_state_process_has_no_macro_factorization`](lean:D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization) proves that even in a minimal system of just $3$ underlying states evolving deterministically, two states inside the same current macroscopic fiber can march into distinct future fibers, shattering memoryless macroscopic factorization!

The figure below lays this out on the three-state process of §5.4: one row per state, whose $k$-th cell is its future reading.

::: {.viz src="retention-windows" preset="witness" height="500"}
The three-state process $0 \mapsto 0$, $1 \mapsto 2$, $2 \mapsto 2$ with the clock at $t = 1$. Each state has one row whose $k$-th cell is the future reading $q(F^k(x))$, and the violet frame is the retention window $W_1 = (q_0, q_1)$. States $0$ and $1$ both read $A$ in cell 0, while in cell 1 one reads $A$ and the other $B$: the amber rings mark the earliest future witness $k^* = 1$. One $A$-fiber goes to two different fibers, so no macro process $\bar{F}$ satisfies $q \circ F = \bar{F} \circ q$.
:::

::: {#def-phil-ch05-earliest-future-witness-and-refinement-depth .definition title="Earliest Future Witness, Clock Time, and Observational Refinement Depth"}
Let $X$ be a state space, $F : X \to X$ a deterministic one-step transition operator, and $q : X \to B$ the active observational readout map.

1. **Future Readout Trajectory and Earliest Future Witness**: For any state $x \in X$ and step $k \in \mathbb{N}$, define the step-$k$ future readout as $q_k(x) := q(F^k(x))$. For two states $x, y \in X$ that lie in the same current fiber ($q_0(x) = q_0(y)$) yet become distinguishable in the finite future ($q_m(x) \ne q_m(y)$ for some $m \ge 1$), the least positive integer $k^* = \min\{k \in \mathbb{N} \mid q_k(x) \ne q_k(y)\}$ is the **earliest future witness depth** separating $(x, y)$.
2. **Memoryless Macro-Factorization**: The dynamical observation structure $(X, F, q)$ admits a memoryless deterministic macro-factorization if there exists a macroscopic transition map $\bar{F} : B \to B$ such that $q(F(x)) = \bar{F}(q(x))$ holds for all $x \in X$ (corresponding to carry-free exact descent with respect to $q$ in [Chapter 3](ch03-substrate-free-self-reference.md)).
3. **External Clock Time versus Observational Refinement Depth**: Let $t \in \mathbb{N}$ denote the number of external clock ticks elapsed, and let $\operatorname{depth}(t) \in \mathbb{N}$ denote the cumulative number of strict partition refinements (new concept-cut boundaries) actually induced on $X$ by the readout sequence $(q_0, q_1, \dots, q_t)$ up to time $t$.
:::

---

## 5.2 The Separation of Clock Time from Refinement Depth: A Formal Proof of Bergsonian Duration

In *Time and Free Will* (*Essai sur les donnees immediates de la conscience*, 1889), Henri Bergson argued that the physicist's clock time $t$ merely projects time onto homogeneous spatial ticks, whereas lived **duration** (*duree*) experienced by consciousness consists in qualitative emergence and the substantive deepening of memory layers. Ten seconds ticked off by a metronome during vacuous mechanical repetition may leave zero structural trace in awareness, whereas ten seconds of decisive insight or rapid perceptual discovery can unfold a rich hierarchy of distinctions.

Within formal concept dynamics, this philosophical thesis is certified as an exact mathematical theorem by [`clock_time_does_not_determine_refinement_depth`](lean:D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth): **external clock time $t$ does not uniquely determine an observer's observational refinement depth!** Explicitly, there exist observation processes evaluated at the exact same external clock step $t$—one idling inside an already-stabilized partition fiber, the other splitting new future-witness fibers at each tick—that achieve strictly different refinement depths at time $t$. The external clock counts operator iterations; the depth of experienced time counts how many times earliest future witnesses convert latent intra-fiber residuals into explicit conceptual distinctions.

Running the clock a few more steps on the same three-state process shows how the two come apart.

::: {.viz src="retention-windows" preset="clock" height="500"}
The clock runs from $t = 0$ to $t = 5$. The window cuts a new block only at step 1 (the violet $+1$ in the header), and once the block count has gone from 2 to 3 it stays there: clock time is 5 and refinement depth is 1. In the pulse scene the same five steps give depth 2.
:::

::: {#thm-phil-ch05-memory-witness-and-clock-depth-separation .theorem lean="D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization" title="Memory as Earliest Future Witness, Clock-Time vs. Refinement-Depth Separation, and Three-State Macro-Factorization Failure"}
In observer memory dynamics and prediction-certificate theory, the following three foundational theorems hold:

1. **Memory Depth Equals Earliest Future Witness** ([`memory_is_earliest_future_witness`](lean:D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness)): For any two trajectories that are indistinguishable under the current readout yet distinguishable at some finite future horizon, the minimal internal memory-certificate depth required to separate them in prediction equals the **earliest future witness** time $k^*$ at which their future readouts first diverge (satisfying $q_{k^*}(x) \ne q_{k^*}(y)$ while $q_j(x) = q_j(y)$ for all $j < k^*$).
2. **External Clock Time Does Not Determine Refinement Depth** ([`clock_time_does_not_determine_refinement_depth`](lean:D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth)): There exists no universal functional determination of observational refinement depth by external clock step $t \in \mathbb{N}$; explicitly, there exist two observational evolution instances evaluated at the exact same external clock time $t$ whose cumulative observation partitions achieve strictly different refinement depths.
3. **Deterministic Three-State Process Has No Macro-Factorization** ([`deterministic_three_state_process_has_no_macro_factorization`](lean:D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization)): On the three-state carrier $\operatorname{Fin} 3 = \{0, 1, 2\}$, there exist a completely deterministic transition map $F$ and a binary macroscopic readout $q$ for which no memoryless macroscopic transition function $\bar{F}$ satisfies $q(F(x)) = \bar{F}(q(x))$ for all $x \in \operatorname{Fin} 3$.
:::

::: proof
Part 1 applies the well-ordering principle on $\mathbb{N}$ (`Nat.find`): given the existence of a future step $m$ separating the readouts of the two trajectories, the least separating step $k^*$ exists uniquely, witnesses $q_{k^*}(x) \ne q_{k^*}(y)$, and guarantees by minimality that $q_j(x) = q_j(y)$ holds for every earlier prefix step $j < k^*$, making $k^*$ the exact minimal memory certificate depth.

Part 2 constructs two explicit finite-state observational dynamical systems compared at the same positive clock step $t$: in the first system the initial readout partition is already invariant under the transition operator (yielding $0$ strict refinement steps), whereas in the second system the transition cuts across an unsplit initial fiber (yielding positive refinement depth at the same clock tick $t$).

Part 3 defines on $\operatorname{Fin} 3 = \{0, 1, 2\}$ the deterministic transition $0 \mapsto 0,\; 1 \mapsto 2,\; 2 \mapsto 2$ and the readout $q$ merging $\{0, 1\}$ into one macroscopic label while assigning $2$ to a distinct label: since $q(0) = q(1)$, any putative $\bar{F}$ satisfying $\bar{F}(q(x)) = q(F(x))$ would force $q(0) = q(F(0)) = \bar{F}(q(0)) = \bar{F}(q(1)) = q(F(1)) = q(2)$, contradicting $q(0) \ne q(2)$. The full proof is checked by the Lean kernel.
:::

---

## 5.3 The One-Step Shannon Entropy Law of Deterministic Forgetting, Completion Minimality, and Zhuangzi's Sitting in Forgetfulness

If memory retains internal distinctions in order to anticipate future bifurcations, what is **forgetting** in formal terms?

When an observer applies a deterministic coarsening or forgetting map $f : X \to Y$ that merges several fine states into a single coarse state $y = f(x)$, the state space undergoes an irreversible conceptual quotient. At the information-theoretic level, Theorem [`deterministic_entropy_step`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step) establishes the exact **one-step Shannon entropy decomposition** under deterministic forgetting: the total Shannon entropy $H(X)$ of the fine distribution equals the Shannon entropy $H(Y)$ of the coarsened post-forgetting distribution plus the forgotten intra-fiber conditional entropy $H(X \mid Y)$ (the weighted average of residual uncertainty inside each merged fiber). Furthermore, Theorem [`completion_conditional_entropy_le_of_factorization`](lean:D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization) proves that any predictive completion factoring through a coarser readout never achieves lower residual conditional entropy than a fine-grained completion; and Theorem [`forgotten_distinction_precludes_refinement`](lean:D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement) demonstrates from concept dynamics that **once a distinction between two states has been forgotten by the active readout channel (collapsed into the same fiber), no downstream conceptual update or discussion factoring through that readout can ever recover the forgotten distinction**.

Together, these three theorems illuminate both sides of forgetting across human cognition and the Daoist practice of *zuowang* ("sitting in forgetfulness"):

| Cognitive Operation and Philosophical Lineage | Formal Mapping and Entropy Signature | Positive Function (Cognitive Unloading and *Zuowang*) | Structural Cost (Irreversible Refinement Barrier) |
| :--- | :--- | :--- | :--- |
| **Fine-Grained Retention (Locke / Husserl)** | Retains fine memory readout $q_{\mathrm{fine}}$ with $H(X \mid Y_{\mathrm{fine}}) = 0$ | Preserves all earliest future witnesses for carry-free protentional prediction | Observer bears the full storage and Shannon entropy load $H(X)$ of all fine distinctions |
| **Non-Injective Deterministic Forgetting** | Coarsening map $Y = f(X)$ with entropy drop $\Delta H = H(X) - H(Y) = H(X \mid Y) > 0$ | Offloads intra-fiber noise and compresses the observer's active entropy burden to $H(Y)$ | Any target concept depending on the erased distinction loses its exact descent channel |
| **Zhuangzi's Sitting in Forgetfulness (*Da Zongshi*)** | Actively merges utilitarian status and anxious ego-distinctions into a single quotient kernel | "Parting from form and calculating knowledge": dissolves artificial anxiety bifurcations so $H(X \mid Y)$ is shed | Deliberately surrenders local manipulative distinctions (`forgotten_distinction_precludes_refinement`) |

::: {#thm-phil-ch05-deterministic-forgetting-and-entropy-step .theorem lean="D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement" title="Deterministic Forgetting Shannon Entropy Step, Completion Conditional Entropy Minimality, and Preclusion of Refinement After Forgetting"}
In the Shannon entropy algebra of finite probability distributions under forgetting and in concept refinement dynamics, the following three theorems hold:

1. **One-Step Shannon Entropy Decomposition Under Deterministic Forgetting** ([`deterministic_entropy_step`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step)): For any finite probability distribution on $X$ and any deterministic forgetting (coarsening) map $f : X \to Y$, the difference between the fine Shannon entropy $H(X)$ and the post-forgetting coarse Shannon entropy $H(Y)$ equals the non-negative intra-fiber conditional entropy $H(X \mid Y) \ge 0$ (so $H(X) = H(Y) + H(X \mid Y)$); in particular, $H(Y) < H(X)$ drops strictly whenever $f$ merges at least two positive-probability states into the same fiber.
2. **Completion Conditional Entropy Minimality Under Factorization** ([`completion_conditional_entropy_le_of_factorization`](lean:D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization)): Whenever a coarse observation or predictive readout factors through a finer completion, the conditional entropy of a target relative to the fine completion is less than or equal to the conditional entropy relative to the coarse factor; forgetting fine features monotonically increases unexplained conditional entropy.
3. **Forgotten Distinction Precludes Downstream Conceptual Refinement** ([`forgotten_distinction_precludes_refinement`](lean:D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement)): If the distinction between two underlying states $x \ne y$ has been forgotten by the current readout $q$ ($q(x) = q(y)$), then no downstream concept update, inference, or discussion operator factoring through $q$ can ever separate $x$ from $y$, and therefore none can refine any target concept taking distinct values on $x$ and $y$.
:::

::: proof
Part 1 partitions the Shannon sum $-\sum_{x \in X} p(x)\ln p(x)$ across the fibers $f^{-1}(y)$ of the deterministic map $f : X \to Y$: on each fiber with positive coarse probability $p_Y(y) = \sum_{x \in f^{-1}(y)} p(x) > 0$, substituting $\ln p(x) = \ln p_Y(y) + \ln(p(x)/p_Y(y))$ splits the sum into the coarse entropy $H(Y) = -\sum_y p_Y(y)\ln p_Y(y)$ plus the weighted intra-fiber conditional entropy $H(X \mid Y) = -\sum_y p_Y(y)\sum_{x \in f^{-1}(y)} \frac{p(x)}{p_Y(y)}\ln\frac{p(x)}{p_Y(y)} \ge 0$.

Part 2 applies the data-processing / Jensen concavity inequality for Shannon conditional entropy under partition coarsening: because every fiber of the coarse factor is a union of fibers of the fine completion, averaging the strictly concave function $-u\ln u$ across coarser fibers monotonically increases conditional entropy.

Part 3 follows from kernel inclusion under function composition: if a downstream concept $q'$ factors as $q' = h \circ q$, then $q(x) = q(y)$ immediately forces $q'(x) = h(q(x)) = h(q(y)) = q'(y)$, which prevents $\ker(q') \subseteq \ker(T)$ for any target concept $T$ with $T(x) \ne T(y)$. The full proof is checked by the Lean kernel.
:::

---

## 5.4 Worked Three-State Memory and Forgetting Entropy Audit and Philosophical Commentary

We now verify [@thm-phil-ch05-memory-witness-and-clock-depth-separation] and [@thm-phil-ch05-deterministic-forgetting-and-entropy-step] side by side through an explicit hand calculation on the three-state deterministic process.

::: {#ex-phil-ch05-three-state-memory-and-forgetting-entropy .example title="Worked Audit of the Three-State Process 0↦0, 1↦2, 2↦2: Earliest Future Witness and the ln 2 Forgetting Entropy Drop"}
Consider the three-state carrier $X = \{0, 1, 2\}$ equipped with the deterministic one-step transition map $F : X \to X$ defined by

$$
F(0) = 0, \qquad F(1) = 2, \qquad F(2) = 2,
$$

and the binary macroscopic readout $q : X \to \{A, B\}$ defined by $q(0) = q(1) = A$ and $q(2) = B$.

1. **Failure of Memoryless Macro-Factorization and Earliest Future Witness $k^* = 1$**:
   - At the present step $k = 0$, states $0$ and $1$ share the exact same macroscopic readout $q_0(0) = q_0(1) = A$ (they inhabit the same current concept fiber $q^{-1}(A) = \{0, 1\}$).
   - Advancing one step to $k = 1$ yields $q_1(0) = q(F(0)) = q(0) = A$, whereas $q_1(1) = q(F(1)) = q(2) = B \ne A$!
   - First, this proves that no memoryless macroscopic map $\bar{F} : \{A, B\} \to \{A, B\}$ can satisfy $\bar{F}(q(x)) = q(F(x))$, since $\bar{F}(A)$ cannot simultaneously equal $A$ (at $x=0$) and $B$ (at $x=1$) (verifying Part 3 of [@thm-phil-ch05-memory-witness-and-clock-depth-separation]). Second, the **earliest future witness** separating state $0$ from state $1$ appears at depth $k^* = 1$ (Part 1): retaining a one-step retention/protention memory pair $(q_0, q_1)$ separates all three states completely via $0 \mapsto (A, A)$, $1 \mapsto (A, B)$, and $2 \mapsto (B, B)$.
2. **Separation of Clock Time from Refinement Depth**:
   - An observer restricted to the fixed-point fiber $\{2\}$ (or $\{0\}$) over $t = 100$ external clock ticks experiences $0$ new partition cuts (refinement depth $0$), whereas an observer probing $\{0, 1\}$ across just $t = 1$ clock tick splits the fiber $\{0, 1\}$ into $\{0\}$ and $\{1\}$ (refinement depth $+1$), illustrating Part 2 of [@thm-phil-ch05-memory-witness-and-clock-depth-separation].
3. **Exact $\ln 2$ Shannon Entropy Drop Under Forgetting $\{0, 1\} \mapsto A$**:
   - Equip $X = \{0, 1, 2\}$ with the initial probability distribution $p(0) = \frac{1}{4},\; p(1) = \frac{1}{4},\; p(2) = \frac{1}{2}$. Its fine-grained Shannon entropy is
     $$
     H(X) = -\frac{1}{4}\ln\frac{1}{4} - \frac{1}{4}\ln\frac{1}{4} - \frac{1}{2}\ln\frac{1}{2} = \frac{1}{2}\ln 4 + \frac{1}{2}\ln 2 = \frac{3}{2}\ln 2.
     $$
   - When the forgetting map $q : X \to \{A, B\}$ merges $\{0, 1\}$ into $A$ (so $p_Y(A) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$ and $p_Y(B) = \frac{1}{2}$), the post-forgetting coarse Shannon entropy becomes
     $$
     H(Y) = -\frac{1}{2}\ln\frac{1}{2} - \frac{1}{2}\ln\frac{1}{2} = \ln 2.
     $$
   - Inside fiber $q^{-1}(A) = \{0, 1\}$, the conditional distribution is uniform $(\frac{1}{2}, \frac{1}{2})$ with intra-fiber entropy $\ln 2$, while fiber $q^{-1}(B) = \{2\}$ has intra-fiber entropy $0$. Thus the weighted conditional entropy is $H(X \mid Y) = p_Y(A)\ln 2 + p_Y(B)\cdot 0 = \frac{1}{2}\ln 2$, confirming $H(X) - H(Y) = \frac{3}{2}\ln 2 - \ln 2 = \frac{1}{2}\ln 2 = H(X \mid Y)$. Moreover, conditioned on the fiber $\{0, 1\}$ itself with uniform prior $p'(0) = p'(1) = \frac{1}{2}$, merging $\{0, 1\} \mapsto A$ drops the Shannon entropy by the full $\Delta H = \ln 2$ (from $\ln 2$ to $0$) while permanently precluding any downstream prediction of whether the next state will stay at $A$ or jump to $B$ (verifying Parts 1-3 of [@thm-phil-ch05-deterministic-forgetting-and-entropy-step]).
   - The table below summarizes the complete three-state audit across current readout, one-step future readout, retention memory pairs, and intra-fiber conditional entropy:

   | State $x \in X$ | One-Step Transition $F(x)$ | Current Readout $q_0(x)$ | Future Readout $q_1(x) = q(F(x))$ | Retention Memory Pair $(q_0(x), q_1(x))$ | Prior $p(x)$ | Intra-Fiber Conditional $p(x \mid q(x))$ | Intra-Fiber Entropy Contribution |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
   | $0$ | $0$ | $A$ | $A$ | $(A, A)$ | $1/4$ | $p(0 \mid A) = 1/2$ | $\frac{1}{2}\ln 2$ (inside fiber $A$) |
   | $1$ | $2$ | $A$ | $B$ ($k^*=1$ witness!) | $(A, B)$ | $1/4$ | $p(1 \mid A) = 1/2$ | $\frac{1}{2}\ln 2$ (inside fiber $A$) |
   | $2$ | $2$ | $B$ | $B$ | $(B, B)$ | $1/2$ | $p(2 \mid B) = 1$ | $0$ (singleton fiber $B$) |

   - As the table makes transparent, the $\ln 2$ intra-fiber entropy inside $q^{-1}(A) = \{0, 1\}$ is the exact information required to predict whether the next step remains at $A$ or transitions to $B$; retaining that one bit of memory restores deterministic macro-prediction, whereas forgetting it sheds $H(X \mid Y) = \frac{1}{2}\ln 2$ of global entropy (a full $\ln 2$ drop on fiber $A$) at the price of permanently blocking downstream refinement between $0$ and $1$.
:::

The entropy ledger of the example's third item can be read straight off the figure.

::: {.viz src="retention-windows" preset="entropy" height="500"}
The three-state process at $t = 0$: the window holds only the current reading $q$, and $\{0, 1\}$ share a block. On the right are the prior $p = (\tfrac14, \tfrac14, \tfrac12)$ and the entropy forgotten by keeping only the window, $H(X \mid W_0) = \tfrac12 \ln 2$; the discs on the left are the current state law, and the bottom row $H(p_k)$ records its entropy after each step of $F$: the first step sends $1$ to $2$, and the entropy falls from $\tfrac32 \ln 2$ to $2 \ln 2 - \tfrac34 \ln 3$.
:::

::: {#rem-phil-ch05-locke-husserl-bergson-and-zuowang .remark title="Historical Coordinates and Evidence Boundaries: Locke, Husserl, Bergson, and Zhuangzi's Sitting in Forgetfulness"}
The two theorem packages of this chapter unite four classic Eastern and Western accounts of memory, forgetting, and experienced time within a single formal architecture:

1. **Lockean Personal Identity and Husserlian Retention-Protention Coupling**: John Locke in *An Essay Concerning Human Understanding* (1690/1694, II.xxvii.9-10) grounded diachronic personal identity in the reach of consciousness and memory, while Edmund Husserl in *On the Phenomenology of the Consciousness of Internal Time* (*Vorlesungen zur Phanomenologie des inneren Zeitbewusstseins*, 1928) demonstrated that without *retention* of the just-past and *protention* of the about-to-arrive, isolated primal impressions could never form a temporal melody. Theorem `memory_is_earliest_future_witness` in [@thm-phil-ch05-memory-witness-and-clock-depth-separation] reveals their shared dynamical root: an observer must hold onto past distinctions precisely because the present cross-section $q_0$ fails memoryless Markov factorization (`deterministic_three_state_process_has_no_macro_factorization`), and the functional span of memory equals the earliest future witness depth $k^*$ needed to maintain coherent anticipation.
2. **Bergsonian Duration (*Duree*) versus Spatialized Clock Time**: Henri Bergson in *Time and Free Will* (1889) critiqued the reduction of lived duration to homogeneous clock ticks. Theorem `clock_time_does_not_determine_refinement_depth` proves formally that external clock step $t$ and internal observational refinement depth are independent: when no new conceptual fibers are split, advancing the external clock adds zero refinement depth.
3. **Information-Theoretic Reading of Zhuangzi's *Zuowang* and Honest Scope Boundaries**: In *Zhuangzi* Chapter 6 (*Da Zongshi*), Yan Hui progresses from forgetting benevolence and righteousness to forgetting rites and music, culminating in *zuowang* ("sitting in forgetfulness"). Respecting our Four-Tier Epistemic Honesty Contract, `deterministic_entropy_step` and `forgotten_distinction_precludes_refinement` in [@thm-phil-ch05-deterministic-forgetting-and-entropy-step] strictly prove the Shannon chain decomposition $H(X) = H(Y) + H(X \mid Y)$ and the impossibility of recovering a quotiented distinction without new probes. Reading *zuowang* through this theorem highlights **forgetting as a structural double-edged sword**: when an observer forgets a distinction that serves as a genuine future witness (such as $\{0, 1\}$ in [@ex-phil-ch05-three-state-memory-and-forgetting-entropy]), predictive coherence is lost; when an observer deliberately quotients out artificial, ego-inflating status distinctions that generate zero genuine future value, deterministic forgetting sheds the conditional entropy load $H(X \mid Y)$ and restores cognitive clarity.
:::

In the two specialized sections that follow, we develop both wings of this chapter's argument through complete formal proofs and finite hand calculations: in [5.1 Lockean Personal Identity, Husserlian Retention Chains, and Earliest Future Witnesses](ch05-s01-locke-husserl-memory-chains-and-retention-windows.md), we prove branching memory non-identity and the universal minimal sufficiency of finite retention windows ([@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]), together with the earliest future witness criterion, permanent stability of one-step closed history kernels, and the exact $m + 2$ internal memory-state bound for delayed-pulse prediction ([@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]); in [5.2 Zhuangzi's Zuowang, Irreversible Forgetting Quotients, and Separation of Refinement Depth from Clock Time](ch05-s02-zhuangzi-zuowang-forgetting-entropy-and-refinement-depth.md), we establish the later-fiber counterexample criterion for two-time forgetting, certified remember-forget-recall histories, and the decoupling of external clock ticks from refinement completion depth ([@thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation]), followed by finite-state stabilization horizons, the zero-conditional-entropy characterization of prediction stability depth, and the conditional Shannon entropy lower bound achieved by the *zuowang* minimal predictive quotient ([@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound]).

The full lab below puts the three models of this chapter and its two sections on one clock: switch scenes, scrub the rail, or click two rows on the stage to form a pair.

::: {.viz src="retention-windows" height="620"}
The retention-window lab: the three-state process, the delayed pulse with $m = 2$ and the four-state zuowang model. The violet frame is the retention window $W_t$, the violet $+1$ in the header counts the refinement depth, and amber marks the earliest future witness of the selected pair; the two curves below compare the refinement depths of the three models and the entropy of the next reading given the window.
:::

We have now traced the observer's journey from pairwise comparison, Dao-name boundaries, and dialectical self-reference through first-person qualia to diachronic memory, forgetting, and experienced time. In our culminating [Chapter 6](ch06-causal-jet-triad-and-horizon.md), we step from the individual observer into the intersubjective moral and cross-cultural arena: when multiple observers occupying distinct social roles and cultural traditions meet, how do universal ethical reciprocity—from Confucius's *shu* and Mozi's *jian'ai* to Kant's universal law—and cross-tradition hermeneutic objectivity emerge through **role-swap orbit factorization**?
