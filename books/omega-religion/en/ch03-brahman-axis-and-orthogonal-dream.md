# Chapter 3 The Four Quarters of Consciousness and Yogacara Seed Perfuming: Trajectory Shifts, Predecessor Periodicity, and Coherent Record Recovery

In Volume I ([Chapter 1](ch01-single-field-and-indra-net.md) and [Chapter 2](ch02-self-observation-error-and-maya.md)), we examined religious ontology and epistemology through static dependency topologies and two-tier conventional readouts $q : X \to B$. Yet neither the Upaniṣadic tradition nor Mahāyāna Yogācāra Buddhism treats consciousness (*citta* / *vijñāna*) as a static, memoryless classifier on a single time slice. Consciousness unfolds across time: it alternates through waking, dreaming, and dreamless deep sleep, and across intervals where manifest mental activity subsides, it preserves causal continuity through a latent reservoir of dispositions and impressions.

This inquiry into cross-temporal continuity and latent conditioning produced two of the most sophisticated architectures in Eastern philosophy of religion:

1. **The Four Quarters of Consciousness (*Catuṣpāt*) in the *Māṇḍūkya Upaniṣad* and Gauḍapāda's *Kārikā***: Consciousness is analyzed across four distinct modes—outward-facing **waking consciousness (*Vaiśvānara* / *Jāgrat*)**, inward-facing **dream consciousness (*Taijasa* / *Svapna*)** animated by latent impressions, undifferentiated **deep sleep (*Prājña* / *Suṣupti*)** where manifest distinctions fold back into a unified mass of cognition (*prajñāna-ghana*), and **the fourth non-dual substrate (*Turīya*)** that witnesses and transcends the three alternating phases;
2. **Storehouse Consciousness (*Ālaya-vijñāna*) and Seed Perfuming (*Bīja-vāsanā*) in Asaṅga's *Mahāyānasaṃgraha* and Vasubandhu's *Triṃśikā***: The eighth, foundational storehouse consciousness (*ālaya-vijñāna*) carries all latent **seeds (*bīja*)**; the seventh consciousness (**manas**) continuously appropriates that storehouse as an inner self; and the manifest activities (*samudācāra*) of the first six consciousnesses **perfume (*vāsanā*)** new habit-energy back into the storehouse ("seeds generate manifest activity, and manifest activity perfumes seeds"), until contemplative practice achieves the **transformation of the basis (*āśraya-parāvṛtti*)**.

Working with deterministic trajectory dynamics, iterated pullback kernel intersections, finite predecessor periodicity, and bounded multi-copy record channels, we build an explicit comparative model (`MODEL`) of the four quarters of consciousness and Yogācāra seed perfuming, supported by five theorems formally verified by the Lean 4 proof kernel (`LEAN ✓`).

## 3.1 The Mandukya Four Quarters and Seed-Manifest Trajectories: Itinerary Shift and the Behavioral Completion Kernel

Why do two states of consciousness that exhibit the exact same immediate appearance at the present moment—for example, two minds resting in the quiescent silence of dreamless deep sleep, or displaying the same calm outward demeanor—diverge sharply in their subsequent dreams, waking reactions, and karmic trajectories?

::: {.film src="seed-perfuming-orbits"}
Explainer film: on the four states where a seed $s$ and a surface $e$ are each $0$ or $1$, take the update $F(s, e) = (s \oplus e, s)$; the states $(0,1)$ and $(1,1)$ both show surface $1$ now and part one step later, $0$ against $1$, stepping once yields the same itinerary minus its first entry, and the surface kernel met with its one-step pullback already separates all four states; $(0,0)$ rests on itself while the other three form a cycle of three, so every state has an endless chain of predecessors, whereas under the forgetful rule $G(s, e) = (0, s)$ the state $(1,1)$ has no predecessor and the chain from $(0,1)$ breaks after one step, so neither is periodic ([@thm-relig-ch03-itinerary-shift-and-completion-kernel], [@thm-relig-ch03-backward-chain-periodicity-and-record-recovery]). Reading the seeds as held in the store consciousness, and beginninglessness as periodicity, is interpretation, not theorem.
:::

In our formal comparative model (**`MODEL`**), let the full state space of consciousness be a coupled carrier $X$ in which each state $x = (s, e) \in X$ pairs a **latent seed configuration $s$ (*bīja*)** with a **currently manifest appearance $e$**. Let $F : X \to X$ be the single-step deterministic update map (modeling the mutual conditioning of seeds and manifest activity), while the immediately accessible surface readout is the projection $q : X \to B$ (for example, $q(s, e) = e$).

| Consciousness & Yogacara Dimension | *Māṇḍūkya Upaniṣad* and Gauḍapāda Textual Locator | Yogācāra (*Mahāyānasaṃgraha*, *Triṃśikā*) Concept | Formal Trajectory and Memory Model (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Waking Manifestation** | First quarter *Vaiśvānara* (outward-directed coarse objects, *bahir-prajña*) | Manifest activity (*samudācāra*) of the six sense consciousnesses | Time-zero surface readout $q(x_t) = \operatorname{itineraryHead}(\operatorname{completeItinerary}(F,q,x_t))$ |
| **Dream Unfolding** | Second quarter *Taijasa* (inward-directed impressions, *antaḥ-prajña*) | Internal unfolding of latent seeds (*bīja*) into dream appearances without external sensory input | State update $x_{t+1} = F(x_t)$ shifts the complete future itinerary by one step ($\operatorname{Stream'.tail}$) |
| **Deep-Sleep Latency** | Third quarter *Prājña* (manifest distinctions subside into a seed-mass, *prajñāna-ghana*) | Surface consciousnesses become quiescent ($q(x)=e_0$ constant) while the *ālaya-vijñāna* seed stream $s$ persists | Collision in the time-zero kernel $\operatorname{ker}(q)$, while higher pullbacks $(F^{[n]}\times F^{[n]})^{-1}(\operatorname{ker}(q))$ preserve latent distinctions |
| **The Fourth / Transformation of Basis** | Fourth quarter *Turīya* (non-dual witness of the entire three-state cycle) | Soteriological **transformation of the basis (*āśraya-parāvṛtti*)** | Discerning the full behavioral completion kernel $\bigcap_{n\ge 0}(F^{[n]}\times F^{[n]})^{-1}(\operatorname{ker}(q))$ and reconfiguring the conditioning rules |

For any initial state $x \in X$, the update map $F$ and current readout $q$ generate the **complete future itinerary** over all discrete time steps $n \in \mathbb{N}$:

$$
\operatorname{completeItinerary}(F, q) : X \to (\mathbb{N} \to B), \qquad \operatorname{completeItinerary}(F, q)(x)(n) = q\!\left(F^{[n]}(x)\right).
$$

Three Lean 4 kernel-verified theorems (**`LEAN ✓`**) govern the exact relationship between present surface appearance and future trajectory unfolding:

1. **Time-Zero Recovery of the Current Readout (`recover_current_readout`)**: Defining the time-zero head evaluator $\operatorname{itineraryHead}(u) = u(0)$, the current readout map $q$ is recovered identically by composing the complete itinerary with $\operatorname{itineraryHead}$:
   $$
   q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
   $$
2. **Future Itinerary Shift Under State Update (`future_itinerary_shift`)**: Advancing the state by one update step $x \mapsto F(x)$ shifts its complete future itinerary by one coordinate (`Stream'.tail`):
   $$
   \operatorname{completeItinerary}(F, q, F(x)) = \operatorname{Stream'.tail}\!\big(\operatorname{completeItinerary}(F, q, x)\big).
   $$
3. **Iterated Pullback Intersection Formula for the Behavioral Completion Kernel (`completion_kernel_eq_iterated_pullback_intersection`)**: Two states $x, y \in X$ produce the same complete future itinerary if and only if for every non-negative integer $n \in \mathbb{N}$, their $n$-step forward iterates $(F^{[n]}(x), F^{[n]}(y))$ lie in the equality kernel $\operatorname{Setoid.ker}(q)$ of the current readout:
   $$
   \big\{(x, y) \in X \times X \ \big|\ \operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))\ x\ y\big\} = \bigcap_{n \in \mathbb{N}} \big(F^{[n]} \times F^{[n]}\big)^{-1}\!\big(\{(u, v) \mid \operatorname{Setoid.ker}(q)\ u\ v\}\big).
   $$

In our comparative model (**`MODEL`**), this third theorem provides a transparent formal account of latent seeds (*bīja*) in both deep sleep (*Suṣupti*) and meditative equipoise: two states $x = (s_1, e_0)$ and $y = (s_2, e_0)$ share the same immediate quiescent readout $q(x) = e_0 = q(y)$ at $n = 0$, so they collide in the zero-step kernel $\operatorname{ker}(q)$. Yet because their latent seeds $s_1 \neq s_2$ enter into the coupled transition $F(s, e)$, they are separated at a future step $n \ge 1$ where $q(F^{[n]}(x)) \neq q(F^{[n]}(y))$. Mathematically, latent seeds are the internal coordinates that make the behavioral completion kernel $\operatorname{ker}(\operatorname{completeItinerary}(F, q))$ strictly finer than the instantaneous surface kernel $\operatorname{ker}(q)$.

## 3.2 Periodicity Criterion for Infinite Predecessor Chains and Coherent Record Recovery

Two further structural questions stand at the center of Yogācāra psychology and comparative soteriology. First, when Buddhist scriptures speak of "beginningless cyclic conditioning (*anādi-kāla-prapañca-vāsanā*)," what is the exact dynamical criterion for a state in a finite deterministic system to possess an infinite backward chain of compatible predecessors? Second, when interactions are recorded across a finite family of memory or environment copies, under what exact conditions can a recorded matrix entry be restored by conjugate reversal, and when is restoration mathematically blocked?

To answer the first question, let $Y$ be a finite state carrier (`[Finite Y]`) equipped with a deterministic transition $\tau : Y \to Y$. A state $y \in Y$ admits an **infinite compatible backward predecessor chain (`InfiniteBackwardChain tau y`)** if there exists a backward orbit $(y_k)_{k \in \mathbb{N}} \in \operatorname{BackwardOrbit}(\tau)$ (satisfying $\tau(y_{k+1}) = y_k$ for all $k \in \mathbb{N}$) anchored at $y_0 = y$. The frozen theorem `infinite_backward_chain_iff_periodic` (**`LEAN ✓`**) establishes the exact necessary and sufficient condition:

$$
\operatorname{InfiniteBackwardChain}(\tau, y) \iff y \in \operatorname{Function.periodicPts}(\tau).
$$

That is, **in any finite deterministic state space, a state admits an infinite backward chain of compatible predecessors if and only if it is a periodic point of $\tau$ ($\tau^{[m]}(y) = y$ for some $m \ge 1$)**. This equivalence partitions a finite state space into two structurally distinct regimes:

- **Recurrent Cyclic States on Periodic Attractors ($y \in \operatorname{periodicPts}(\tau)$)**: Any state residing on a periodic cycle not only repeats indefinitely into the future (modeling cyclic rebirth and habitual recurrence, *saṃsāra*), but also admits an infinite compatible predecessor chain extending backward without a first beginning;
- **Transient Pre-Cyclic States ($y \notin \operatorname{periodicPts}(\tau)$)**: Any state lying on a transient tributary leading into a cycle can be traced backward only finitely many steps before reaching a predecessor-free boundary state. The frozen theorem `backward_chain_and_layer_iff_periodic` (**`LEAN ✓`**) states this layer by layer: writing the $k$-step predecessor layer as $\{x \mid \tau^{[k]}(x) = y\}$, every predecessor layer is nonempty if and only if $y$ is periodic, so a transient state has some depth $k$ whose $k$-step predecessor layer is empty. That depth is at most the number of states: [`iterate_range_card_antitone_and_stable`](lean:D5/S3/ObserverMemory/InverseLimits/StableImagePeriodicCore.iterate_range_card_antitone_and_stable) proves $\operatorname{range}(\tau^{[t]}) = \operatorname{periodicPts}(\tau)$ for $t \ge |Y|$, so a non-periodic $y$ lies outside the image of $\tau^{[|Y|]}$ and its $|Y|$-step predecessor layer is already empty, giving $k \le |Y|$ (hand derivation).

To answer the second question, we include a strictly bounded mathematical comparison from finite-dimensional record theory. Let $\mathrm{Copy}$ be a finite decidable type of record copies, let $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$ be an environment record family, let $\rho \in \mathrm{QubitMatrix}$ be a two-level state matrix, and fix entry indices $(i, j) \in \mathrm{Fin}\,2 \times \mathrm{Fin}\,2$. The frozen theorem `phase_record_recovery_criterion` (**`LEAN ✓`**) proves a sharp **trichotomy for phase-record recovery** under `multiRecordChannel`:

1. **Exact Joint Reversal Under Unit-Modulus Overlaps**: If every copy $k \in \mathrm{Copy}$ has unit overlap modulus ($\forall k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| = 1$), applying the conjugate reverse channel across all copies (`reverseOn Finset.univ records`) restores the matrix entry $\rho_{ij}$ exactly;
2. **Strict Squared-Modulus Contraction**: If some copy $k$ has strictly contracting overlap ($\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| < 1$), applying `recordChannel (records k)` followed by its matching conjugate `reverseRecord (records k)` scales $\rho_{ij}$ by $\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\|^2 < 1$, which strictly fails to restore $\rho_{ij}$ whenever $\rho_{ij} \neq 0$;
3. **Obstruction by a Single Unreversed Nontrivial Copy**: If one copy $k$ has non-identity overlap ($\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \neq 1$) while every other copy $l \neq k$ has unit modulus, reversing only the complementary copy set $\mathrm{Finset.univ.erase}\,k$ via `reverseChannelOn` strictly fails to restore any nonzero entry $\rho_{ij} \neq 0$.

Within our comparative model (**`MODEL`**, under the stated finite matrix hypotheses), this trichotomy clarifies why naive backward reversal fails whenever a recording process is strictly dissipative (clause 2) or leaves even a single active conditioning copy unaddressed (clause 3, analogous to an unexamined self-grasping *manas* trace). Consequently, soteriological transformation of the basis (*āśraya-parāvṛtti*) cannot be modeled as a passive time-reversal of past impressions, but requires restructuring the underlying support and readout closure.

## 3.3 Formal Definitions, Core Theorems, Two-Bit Seed-Perfuming Calculation, and Philological Remarks

We now present the formal definition, the two Lean-verified theorem packages, the worked two-bit seed-perfuming hand calculation on $\mathbb{F}_2 \times \mathbb{F}_2$, and the philological remark for Chapter 3.

::: {#def-relig-ch03-seed-itinerary-and-backward-chain .definition title="Seed-Manifest Coupled Trajectories, Behavioral Completion Kernels, Predecessor Chains, and Multi-Copy Record Channels"}
In our formal comparative model (`MODEL`), a **Consciousness-Phases and Seed-Perfuming Dynamical System** consists of four mathematical structures:

1. **Seed-Manifest State Update and Complete Future Itinerary**: On a coupled state carrier $X$ (typically $x = (s, e)$ combining latent seed $s$ and manifest appearance $e$), given a deterministic update $F : X \to X$ and current readout $q : X \to B$, the complete future itinerary is $\operatorname{completeItinerary}(F, q)(x)(n) = q(F^{[n]}(x))$, with time-zero head evaluator $\operatorname{itineraryHead}(u) = u(0)$;
2. **Behavioral Completion Kernel**: The equivalence kernel $\operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))$ identifying states whose infinite future readout streams coincide;
3. **Infinite Compatible Predecessor Chain**: On a finite state space $Y$ with deterministic endomap $\tau : Y \to Y$, the predicate $\operatorname{InfiniteBackwardChain}(\tau, y) := (\exists \mathrm{orbit} : \operatorname{BackwardOrbit}(\tau),\ \mathrm{orbit}.1\ 0 = y)$;
4. **Bounded Multi-Copy Record Channel**: On a finite decidable copy type $\mathrm{Copy}$, an environment record family $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$, and a two-level matrix $\rho \in \mathrm{QubitMatrix}$, the channel $\operatorname{multiRecordChannel}$ and subset reversal $\operatorname{reverseChannelOn}$ governed by the complex overlaps $\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)$.
:::

::: {#thm-relig-ch03-itinerary-shift-and-completion-kernel .theorem lean="D5/S3/ObserverMemory/Trajectories/FutureItineraryShift.future_itinerary_shift D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout D5/S3/ObserverMemory/Trajectories/CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection" title="Future Itinerary Shift, Time-Zero Readout Recovery, and the Iterated Pullback Intersection Formula for the Completion Kernel"}
Under [Definition 3.1](#def-relig-ch03-seed-itinerary-and-backward-chain), for any state type $X$, readout codomain $B$, update map $F : X \to X$, and current readout $q : X \to B$, the following three verified theorems hold:

1. **Future Itinerary Shift Under One State Update (`future_itinerary_shift`)**: For every $\mathrm{state} \in X$, the complete future itinerary after one update equals the tail of the current complete future itinerary:
   $$
   \operatorname{completeItinerary}(F, q, F(\mathrm{state})) = \operatorname{Stream'.tail}\!\big(\operatorname{completeItinerary}(F, q, \mathrm{state})\big).
   $$
2. **Time-Zero Recovery of the Current Readout (`recover_current_readout`)**: Evaluating the complete future itinerary at time zero recovers the current readout map:
   $$
   q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
   $$
3. **Behavioral Completion Kernel as the Intersection of Iterated Kernel Pullbacks (`completion_kernel_eq_iterated_pullback_intersection`)**: Two states have the same complete future itinerary if and only if every paired finite iterate under $(F^{[n]}, F^{[n]})$ lies in the equality kernel of $q$:
   $$
   \big\{\mathrm{pair} : X \times X \ \big|\ \operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))\ \mathrm{pair}.1\ \mathrm{pair}.2\big\} = \bigcap_{n : \mathbb{N}} \big(\operatorname{Prod.map}\ (F^{[n]})\ (F^{[n]})\big)^{-1}\!\big\{\mathrm{pair} : X \times X \ \big|\ \operatorname{Setoid.ker}(q)\ \mathrm{pair}.1\ \mathrm{pair}.2\big\}.
   $$
:::

::: proof
The three clauses are proven directly by their corresponding frozen declarations.
First, in `future_itinerary_shift`, function extensionality `funext n` is applied at each time index $n \in \mathbb{N}$; on the right-hand side, $\operatorname{Stream'.tail}$ evaluates the original stream at $n + 1$, giving $q(F^{[n+1]}(\mathrm{state}))$, which equals $q(F^{[n]}(F(\mathrm{state})))$ by `Function.iterate_succ_apply`.
Second, in `recover_current_readout`, `funext x` reduces the right-hand side at $n = 0$ to $q(F^{[0]}(x)) = q(x)$ definitionally by `rfl`.
Third, in `completion_kernel_eq_iterated_pullback_intersection`, set extensionality `ext pair` rewrites membership in the completion kernel and in the countable intersection into the equivalence $(\operatorname{completeItinerary}(F, q, \mathrm{pair}.1) = \operatorname{completeItinerary}(F, q, \mathrm{pair}.2)) \leftrightarrow (\forall n : \mathbb{N},\ q(F^{[n]}(\mathrm{pair}.1)) = q(F^{[n]}(\mathrm{pair}.2)))$, whose two directions hold by `congrFun h n` and `funext n`. The full proof is checked by the Lean kernel.
:::

::: {#thm-relig-ch03-backward-chain-periodicity-and-record-recovery .theorem lean="D5/S3/ObserverMemory/BackwardChains/BackwardChainPeriodicity.infinite_backward_chain_iff_periodic D5/S3/ObserverMemory/BackwardChains/BackwardChainLayerPeriodicity.backward_chain_and_layer_iff_periodic D5/S3/ObserverMemory/CoherentReversal/PhaseRecordRecoveryCriterion.phase_record_recovery_criterion" title="Periodicity Criterion for Infinite Backward Chains and Predecessor Layers, and the Finite Phase-Record Recovery Trichotomy"}
Concerning infinite backward predecessor chains on finite spaces and entrywise recovery in finite multi-copy record channels, the following two verified theorems hold:

1. **Periodicity Criterion for Infinite Compatible Backward Chains (`infinite_backward_chain_iff_periodic`)**: For any finite type $Y$ (`[Finite Y]`) and deterministic endomap $\tau : Y \to Y$, a state $y \in Y$ admits an infinite compatible backward chain if and only if $y$ is a periodic point of $\tau$:
   $$
   \operatorname{InfiniteBackwardChain}(\tau, y) \leftrightarrow y \in \operatorname{Function.periodicPts}(\tau).
   $$
   Moreover (`backward_chain_and_layer_iff_periodic`), under the same hypotheses and with $\operatorname{PredecessorLayer}(\tau, y, k) = \{x \in Y \mid \tau^{[k]}(x) = y\}$, this equivalence holds together with the layerwise equivalence
   $$
   \big(\forall k \in \mathbb{N},\ \operatorname{PredecessorLayer}(\tau, y, k) \neq \emptyset\big) \leftrightarrow y \in \operatorname{Function.periodicPts}(\tau).
   $$
2. **Finite Phase-Record Recovery Trichotomy (`phase_record_recovery_criterion`)**: For any finite decidable copy type $\mathrm{Copy}$, environment record family $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$, two-level state matrix $\rho : \mathrm{QubitMatrix}$, and indices $i, j : \mathrm{Fin}\,2$:
   - **Joint Reversibility Under Unit-Modulus Overlaps**: If $\forall k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| = 1$, then reversing all copies restores the entry: $\operatorname{multiRecordChannel}(\operatorname{reverseOn}\,\mathrm{Finset.univ}\,\mathrm{records}, \operatorname{multiRecordChannel}(\mathrm{records}, \rho))\ i\ j = \rho\ i\ j$;
   - **Strict Squared-Modulus Contraction**: If $\exists k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| < 1$, then applying `recordChannel` and its matching `reverseRecord` on copy $k$ scales $\rho_{ij}$ by $\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\|^2 < 1$, which cannot restore $\rho_{ij}$ whenever $\rho_{ij} \neq 0$;
   - **Obstruction by One Unreversed Copy**: For any copy $k$, if $\forall l \neq k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,l, i, j)\| = 1$ while $\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \neq 1$ and $\rho_{ij} \neq 0$, then reversing only $\mathrm{Finset.univ.erase}\,k$ via `reverseChannelOn` yields an $(i, j)$ entry strictly unequal to $\rho_{ij}$.
:::

::: proof
In `infinite_backward_chain_iff_periodic`, given a backward orbit $\mathrm{orbit} \in \operatorname{BackwardOrbit}(\tau)$ with $\mathrm{orbit}.1\ 0 = y$, the core inverse-limit lemma `backward_orbit_coordinate_periodic orbit 0` proves by finite pigeonhole repetition and forward determinism that $y$ lies in $\operatorname{Function.periodicPts}(\tau)$; conversely, if $y$ is periodic, the surjectivity half of the bijection `backward_orbit_eval_zero_bijective tau` between backward orbits and periodic points supplies an infinite backward orbit anchored at $y$.
In `backward_chain_and_layer_iff_periodic`, if every layer is nonempty, a predecessor at depth $k = |Y|$ places $y$ in the image of $\tau^{[|Y|]}$, and on a finite space the iterated images stabilize at the periodic points after $|Y|$ steps; conversely, the $k$-th coordinate of an infinite backward orbit through a periodic point lies in the $k$-step predecessor layer.
In `phase_record_recovery_criterion`, the first clause converts unit modulus $\|z\| = 1$ into $\bar{z} z = \|z\|^2 = 1$ via `Complex.conj_mul'` and applies `joint_coherent_reversal`; the second clause uses `sq_lt_one_iff₀` to deduce $\|z\|^2 < 1$ from $\|z\| < 1$, so $(\|z\|^2 - 1)\rho_{ij} \neq 0$ whenever $\rho_{ij} \neq 0$; the third clause applies `surviving_copy_blocks_reversal` to show that leaving copy $k$ unreversed leaves the factor $\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \neq 1$ multiplying $\rho_{ij} \neq 0$. The full proof is checked by the Lean kernel.
:::

::: {#ex-relig-ch03-two-bit-seed-perfuming-and-periodic-cycle .example title="Hand Calculation: Trajectory Divergence and Periodic Predecessor Orbits in the Two-Bit Seed-Perfuming System F(s,e) = (s xor e, s)"}
We construct an explicit four-state dynamical system on $X = \mathbb{F}_2 \times \mathbb{F}_2 = \{(0,0), (0,1), (1,0), (1,1)\}$, where the first coordinate $s \in \mathbb{F}_2$ models the **latent seed (*bīja*)** in the storehouse consciousness and the second coordinate $e \in \mathbb{F}_2$ models the **currently manifest appearance**. Define the surface readout $q : X \to \mathbb{F}_2$ and single-step perfuming update $F : X \to X$ by:

$$
q(s, e) = e, \qquad F(s, e) = (s \oplus e,\ s) \pmod 2.
$$

This transition rule directly encodes the bidirectional Yogācāra causal loop: the next manifest appearance $e_{t+1} = s_t$ arises from the current latent seed (**"seed generates manifest activity"**), while the next latent seed $s_{t+1} = s_t \oplus e_t$ is updated by the interaction of the current seed and the current manifest event (**"manifest activity perfumes seed"**). We compute the forward iterates, complete itineraries, and periodic orbits for all four states:

| Initial State $x_0 = (s_0, e_0)$ | $t=0$ Readout $q(x_0)$ | $t=1$ State $F(x_0)$ & Readout | $t=2$ State $F^{[2]}(x_0)$ & Readout | $t=3$ State $F^{[3]}(x_0)$ & Readout | Complete Future Itinerary $\operatorname{completeItinerary}(F,q,x_0)$ | Minimal Period & Infinite Backward Chain |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, 0)$ (quiescent fixed point) | $0$ | $(0, 0) \mapsto 0$ | $(0, 0) \mapsto 0$ | $(0, 0) \mapsto 0$ | $(0, 0, 0, 0, 0, 0, \dots)$ | Period $1$ (infinite self-loop backward chain) |
| $(0, 1)$ (manifest $1$, seed $0$) | $1$ | $(1, 0) \mapsto 0$ | $(1, 1) \mapsto 1$ | $(0, 1) \mapsto 1$ | $(1, 0, 1, 1, 0, 1, \dots)$ | Period $3$ (infinite 3-cycle backward chain) |
| $(1, 1)$ (manifest $1$, seed $1$) | $1$ | $(0, 1) \mapsto 1$ | $(1, 0) \mapsto 0$ | $(1, 1) \mapsto 1$ | $(1, 1, 0, 1, 1, 0, \dots)$ | Period $3$ (infinite 3-cycle backward chain) |
| $(1, 0)$ (manifest $0$, seed $1$) | $0$ | $(1, 1) \mapsto 1$ | $(0, 1) \mapsto 1$ | $(1, 0) \mapsto 0$ | $(0, 1, 1, 0, 1, 1, \dots)$ | Period $3$ (infinite 3-cycle backward chain) |

Two structural conclusions can be verified directly from the table:

1. **Future Divergence of States Sharing an Identical Immediate Appearance**:
   Compare $x = (0, 1)$ and $y = (1, 1)$. At $t = 0$, both exhibit the exact same surface appearance $q(0, 1) = 1 = q(1, 1)$, so $(x, y) \in \operatorname{ker}(q)$. Because their latent seeds differ ($s_x = 0 \neq 1 = s_y$), a single update to $t = 1$ separates their manifest readouts:
   $$
   q(F(0, 1)) = q(1, 0) = 0 \ \neq\ 1 = q(0, 1) = q(F(1, 1))!
   $$
   Likewise, $(0, 0)$ and $(1, 0)$ both appear quiescent ($q = 0$, modeling deep sleep *Suṣupti*) at $t = 0$, yet at $t = 1$ the seedless state $(0, 0)$ remains at $0$ whereas the seed-bearing state $(1, 0)$ erupts into manifest activity $1$. Intersecting the $n=0$ kernel $\operatorname{ker}(q) = \{\{(0,0),(1,0)\}, \{(0,1),(1,1)\}\}$ with the $n=1$ pullback kernel $(F \times F)^{-1}(\operatorname{ker}(q)) = \{\{(0,0),(0,1)\}, \{(1,0),(1,1)\}\}$ already refines the completion kernel to the discrete equality relation $\operatorname{Id}_X$ (verifying `completion_kernel_eq_iterated_pullback_intersection`).
2. **Itinerary Shift and Beginningless Periodic Predecessor Orbits**:
   Taking the tail ($\operatorname{Stream'.tail}$) of the itinerary $(1, 1, 0, 1, 1, 0, \dots)$ of $(1, 1)$ yields $(1, 0, 1, 1, 0, \dots)$, which is identically the itinerary of $F(1, 1) = (0, 1)$ (verifying `future_itinerary_shift`). Moreover, because $F^{[3]}(s, e) = (s, e)$ for every state, the three nonzero states form a periodic cycle $(0,1) \to (1,0) \to (1,1) \to (0,1)$ of period $3$, so by `infinite_backward_chain_iff_periodic` every state on this cycle admits an infinite backward predecessor chain. By contrast, under the non-bijective absorbing map $\tilde{F}(s, e) = (0, s)$, the state $(1, 1) \mapsto (0, 1) \mapsto (0, 0) \mapsto (0, 0)$ is non-periodic and has no predecessor in $X$, confirming that non-periodic transient states cannot sustain an infinite backward chain. Layer by layer: the 1-step predecessor layer of $(0,1)$ is $\{(1,0), (1,1)\}$, while the image of $\tilde{F}$ contains only states with first coordinate $0$, so its 2-step predecessor layer is empty, in agreement with the layerwise criterion of `backward_chain_and_layer_iff_periodic`.
:::

::: {#rem-relig-ch03-mandukya-vasubandhu-trimsika-literature .remark title="Philological Citations: The Mandukya Upanisad, Gaudapada's Karika, Asanga's Mahayanasamgraha, and Vasubandhu's Trimsika"}
The trajectory-shift, completion-kernel, and backward-chain models in this chapter are anchored in two primary textual traditions:

1. **The *Māṇḍūkya Upaniṣad* (verses 2–12) and Gauḍapāda's *Māṇḍūkya-kārikā* (2.4–2.15)**:
   Verses 3–7 of the *Māṇḍūkya Upaniṣad* define the four quarters (*catuṣpāt*) of the self (*Ātman*): the waking state (*Vaiśvānara* / *jāgarita-sthāna*), whose cognition is outward-directed (*bahir-prajña*); the dream state (*Taijasa* / *svapna-sthāna*), whose cognition is inward-directed (*antaḥ-prajña*) toward subtle impressions; the deep-sleep state (*Prājña* / *suṣupta-sthāna*), where desires and dreams cease and cognition becomes an undifferentiated seed-mass (*ekī-bhūtaḥ prajñāna-ghana eva*) serving as the gateway (*mukha*) to waking and dreaming; and the fourth (*Turīya*), which transcends and pervades the three phases. In Book 2 (*Vaitathya-prakaraṇa*, verses 2.4–2.15) of his *Kārikā*, Gauḍapāda argues that waking and dreaming share the same internal conditional structure. In [Theorem 3.1](#thm-relig-ch03-itinerary-shift-and-completion-kernel), deep sleep corresponds to a fiber collision in the time-zero readout $q(x)$, while subsequent dream and waking manifestations correspond to the higher-step readouts $q(F^{[n]}(x))$.
2. **Asaṅga's *Mahāyānasaṃgraha* and Vasubandhu's *Triṃśikā* on Seeds (*Bīja*), Perfuming (*Vāsanā*), and Transformation of the Basis (*Āśraya-parāvṛtti*)**:
   In Chapter I (*Jñeyāśraya*, Support of the Knowable; Xuanzang's Chinese translation in *Taishō Tripiṭaka* Vol. 31, No. 1594, pp. 133b–135c) of the *Mahāyānasaṃgraha*, Asaṅga formulates the reciprocal conditioning between the storehouse consciousness (*ālaya-vijñāna*) and manifest dharmas, defining the six characteristics of seeds (*bīja*: momentary cessation, simultaneous coexistence with fruit, continuous accompaniment, determinate moral quality, dependence on auxiliary conditions, and generation of their own fruit). In the *Triṃśikā-vijñaptimātratā* (*Taishō Tripiṭaka* Vol. 31, No. 1586, pp. 60a–61b), Vasubandhu defines the seed-bearing *ālaya-vijñāna* in verses 2–4, the self-grasping *manas* in verses 5–7, the mutual conditioning of seeds and manifest activity in verses 18–19 ("from the consciousness containing all seeds, transformation occurs thus and thus; by the power of mutual influence, that and that discrimination arises"), and the soteriological **transformation of the basis (*āśraya-parāvṛtti*)** in verses 28–30. In our analysis, `phase_record_recovery_criterion` serves strictly as a bounded finite-matrix comparison under its stated overlap hypotheses, while *āśraya-parāvṛtti* is modeled as a structural transformation of the conditioning dynamics and readout closure.
:::

## 3.4 Subchapter Roadmap: Time-Horizon Projection Quotients and Yogacara Periodic-Core Ledgers

The two subchapters that follow deepen the formal model of the four quarters of consciousness and Yogācāra seed perfuming along two complementary axes:

- **[3.1 Mandukya Upanishad Four Quarters, Orthogonal State Projections, and the Turiyan Invariant](ch03-s01-mandukya-four-quarters-and-state-space-projections.md)**: Develops the time-horizon projection model of the *Māṇḍūkya Upaniṣad* and Gauḍapāda's *Kārikā*, proving the finite time-projection expansion and restriction laws, the antitone contraction of observational equality kernels, and the minimal sufficiency of finite future windows ([@thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone]), followed by the graded prediction-shift stabilization theorem and the universal coarsest linear quotient $V / \mathrm{hidden}$ modulo the all-future hidden kernel $\mathcal{H} = \bigcap_{k\ge 0}\ker(C T^k)$ with unique induced dynamics modeling the invariant substrate of *Turīya* ([@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient]);
- **[3.2 Yogacara Alaya-Vijnana, Seed-Manifestation Perfuming Trajectories, and Predecessor Cycle Recovery](ch03-s02-yogacara-alaya-vijnana-and-seed-perfuming-cycles.md)**: Examines Asaṅga's *Mahāyānasaṃgraha*, Vasubandhu's *Triṃśikā*, and Xuanzang's *Cheng Weishi Lun* on the six seed criteria and innate versus newly perfumed seeds, establishing antitone iterated-image contraction to the periodic core and unique zero-coordinate anchoring of bilateral periodic trajectories ([@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories]), together with endpoint-only readout blindness versus append-only record-ledger distinguishability, the coherent remember-forget-recall finite-history certificate, and the unifilar predictive-state update on future-law quotients ([@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate]).

Having traced how consciousness and latent dispositions evolve across time under a given vocabulary of readouts, we now encounter the boundary that confronts both Eastern and Western contemplative traditions when they turn toward the ultimate: in verse 7 of the *Māṇḍūkya Upaniṣad*, *Turīya* is characterized purely through a cascade of negations ("neither inward-knowing, nor outward-knowing, nor both, nor a mass of cognition, unseen, beyond empirical dealings, ungraspable, without distinguishing marks, unthinkable, unnameable"), a move echoed by Nāgārjuna's fourfold negation (*catuṣkoṭi*) and Christian apophatic theology in Pseudo-Dionysius's *Mystical Theology*. **Why does every finite conceptual vocabulary possess an inescapable blind kernel when confronting a transcendent target distinction, and how does structured apophatic negation differ from ordinary complementation within a fixed domain?** We turn to these questions in **[Chapter 4: Apophatic Theology and Ineffability](ch04-karma-records-and-dream-erasure.md)**.
