# 3.1 Mandukya Upanishad Four Quarters, Orthogonal State Projections, and the Turiyan Invariant

In the opening overview of [Chapter 3](ch03-brahman-axis-and-orthogonal-dream.md), we noted how the ancient Indian *Māṇḍūkya Upaniṣad* and Gauḍapāda's *Māṇḍūkya-kārikā* analyze the experience of the self (*Ātman*) across four distinct quarters (*catuṣpāt*): outward-directed **waking consciousness (*Vaiśvānara* / *Jāgrat*)**, inward-directed **dream consciousness (*Taijasa* / *Svapna*)** animated by subtle impressions, undifferentiated **deep sleep (*Prājña* / *Suṣupti*)** where manifest distinctions fold into a unified mass of cognition (*prajñāna-ghana*), and **the fourth (*Turīya*)**, which pervades and transcends the three alternating phases.

In this section, drawing on the formal theory of **finite time projections**, **graded prediction-quotient shifts**, and **coarsest future-readout linear quotients** in concept dynamics and observer memory, we construct a rigorous state-space projection model (**`MODEL`**) of the four quarters of consciousness. Supported by five theorems verified by the Lean 4 proof kernel (**`LEAN ✓`**), we show that waking, dreaming, and deep sleep correspond to time-horizon projections and equivalence kernels of a common underlying dynamical system, while *Turīya* corresponds formally to the coarsest stabilized quotient modulo the maximal unobservable hidden subspace, carrying a unique induced dynamical invariant.

---

## 3.1.1 Time-Horizon Projections of the Four Quarters and the Antitone Kernel Filtration

Verses 3–6 of the *Māṇḍūkya Upaniṣad* describe a clear hierarchy of observational resolution across the first three quarters of consciousness. In dreamless deep sleep (*Prājña*), all outward sensory objects and inward dream appearances subside into a quiescent zero-horizon readout, rendering two states of mind with different latent dispositions indistinguishable on the immediate time slice. As consciousness transitions into dreaming (*Taijasa*) and waking (*Vaiśvānara*), latent states unfold along the internal transition map $F : X \to X$ over finite time windows $0, 1, \dots, N$, progressively separating state pairs that collided at shorter horizons $N \le M$.

In our formal comparative model (**`MODEL`**), let $X$ be the underlying state space, $F : X \to X$ the single-step deterministic evolution, and $q : X \to O$ the surface readout. For any finite horizon $N \in \mathbb{N}$, let $\operatorname{TimeIndex}(N) = \operatorname{Fin}(N + 1)$ denote the bounded time index set, and define the $N$-horizon finite time projection (equivalently, the future readout word of depth $N$) by:

$$
\operatorname{timeProjection}(q, F, N)(x)(k) = q\!\left(F^{[k]}(x)\right), \qquad k \in \{0, 1, \dots, N\}.
$$

| *Māṇḍūkya* Quarter (*Catuṣpāt*) | Textual Characterization (*Māṇḍūkya Upaniṣad* & *Kārikā*) | Formal State-Space Projection and Quotient Structure (`MODEL`) | Verified Lean 4 Theorem (`LEAN ✓`) |
| :--- | :--- | :--- | :--- |
| **Third Quarter: Deep Sleep (*Prājña*)** | Verses 5–6: No desires or dreams; unified mass of cognition (*prajñāna-ghana*); gateway (*mukha*) to dream and waking | Zero-horizon projection $\operatorname{timeProjection}(q,F,0)$, whose coarse kernel $\operatorname{ker}(q)$ folds distinct latent states into one quiescent fiber | `finite_time_projection_expansion_and_restriction_laws` |
| **First Quarter: Waking (*Vaiśvānara*)** | Verse 3: Outward-knowing (*bahir-prajña*), seven limbs and nineteen mouths, experiencing coarse objects (*sthūla-bhuj*) | Time-zero readout recovery $q(x) = \operatorname{timeProjection}(q,F,0)(x)(0)$ and immediate surface manifestation | `finite_time_projection_expansion_and_restriction_laws` |
| **Second Quarter: Dreaming (*Taijasa*)** | Verse 4: Inward-knowing (*antaḥ-prajña*), experiencing subtle internal impressions (*pravivikta-bhuj*) | Finite future window $\operatorname{finiteWindow}(q,F,N)$ whose equality kernel shrinks antitonically as the horizon $N \le M$ grows | `finite_time_projection_kernel_antitone`, `finite_future_window_minimal_sufficiency` |
| **Fourth Quarter: The Fourth (*Turīya*)** | Verse 7: Neither inward- nor outward-knowing; non-dual substrate (*advaita*) witnessing the entire three-state cycle | Stabilized prediction quotient and coarsest linear quotient $V / \mathcal{H}$ modulo the all-future hidden kernel $\mathcal{H} = \bigcap_{k\ge 0}\ker(C T^k)$ | `graded_prediction_shift`, `future_readout_quotient_is_coarsest_with_unique_dynamics` |

When the observation horizon expands from $N$ to $M$ ($N \le M$), the restriction operator $\operatorname{restrictTime}(h)$ truncates a word of length $M + 1$ to its first $N + 1$ coordinates. This induces an antitone decreasing filtration of observational equivalence kernels:

$$
\operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, 0)\big) \supseteq \operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, 1)\big) \supseteq \cdots \supseteq \operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, N)\big) \supseteq \cdots \supseteq \bigcap_{k \in \mathbb{N}} \operatorname{ker}\!\big(q \circ F^{[k]}\big).
$$

Furthermore, `finite_future_window_minimal_sufficiency` establishes that the finite future window $\operatorname{finiteWindow}(q, F, N)$ is the **minimal sufficient (coarsest)** representation refining all individual orbit targets $\operatorname{orbitTarget}(q, F, i)$ for $0 \le i \le N$: any candidate concept $r : X \to C$ whose canonical target readout refines every individual step $0 \le i \le N$ necessarily refines the entire finite window.

In the four-dimensional calculation of Section 3.1.3 the kernel dimensions run $3, 2, 1, 1$:

::: {.viz src="seed-itineraries" preset="horizon" height="500"}
$T x = (x_2, x_3, x_2, -x_4)$ and $C x = x_1$ on $\mathbb{R}^4$ at horizon $N = 2$. The window has seen $x_1$, $x_2$ and $x_3$; only $x_4$ remains unseen, and $\ker_2 = \{x_1 = x_2 = x_3 = 0\}$ has dimension $1$. The states $u = (0, 1, 2, 9)$ and $v = (0, 1, 5, -4)$ both read $(0, 1)$ up to $N = 1$ and separate at $N = 2$, where they read $2$ and $5$.
:::

---

## 3.1.2 Graded Prediction-Quotient Shifts and the Coarsest Linear Quotient of Turīya

In verses 1.11–1.16 of the *Māṇḍūkya-kārikā*, Gauḍapāda poses a foundational philosophical question: if waking and dreaming are caught in fluctuating appearances while deep sleep is bound by latent seed-slumber (*bīja-nidrā*), how does the fourth quarter *Turīya* remain free from partiality while infallibly witnessing and unifying all three phases?

In observer-memory theory, this unifying role is captured by two formal theorems. First, consider the graded prediction quotient $\operatorname{PredictionState}(F, q, m) = Y / \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m))$ at horizon depth $m \in \mathbb{N}$. Two natural cross-stage maps relate depth $m + 1$ to depth $m$:

- **The Graded Dynamical Shift (`gradedShift`)**: maps the depth-$(m+1)$ equivalence class $[y]_{m+1}$ to the depth-$m$ class of the updated state $[F(y)]_m$, corresponding on representative readout words to deleting the time-zero coordinate ($\operatorname{deleteCurrent}_m$);
- **The Forgetful Horizon Projection (`forgetLatest`)**: maps $[y]_{m+1}$ to the depth-$m$ class of the same state $[y]_m$, corresponding on representative readout words to dropping the terminal $(m+1)$-st coordinate ($\operatorname{restrictWord}$).

The theorem `graded_prediction_shift` proves that once consecutive word kernels stabilize at depth $m$—that is, $\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m)) = \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m+1))$—the forgetful map `forgetLatest` becomes a **bijection**, the depth-$m$ quotient identifies canonically via `stableCompletionEquiv` with the infinite-horizon completion quotient, and the graded shift becomes a closed self-map `closedUpdate` on the stabilized quotient that intertwines exactly with the infinite `completionUpdate`.

Second, when the carrier is a finite-dimensional inner-product space $V$ over an `RCLike` scalar field $\mathbb{K}$ equipped with linear dynamics $T : V \to_{\mathbb{K}} V$ and a linear surface readout $C : V \to_{\mathbb{K}} Y$, let the **all-future unobservable hidden subspace** be:

$$
\mathcal{H} = \bigcap_{k \in \mathbb{N}} \ker\!\big(C \circ T^k\big).
$$

The theorem `future_readout_quotient_is_coarsest_with_unique_dynamics` proves three universal properties of the quotient space $V / \mathcal{H}$: (1) every time-indexed future readout $C \circ T^k$ factors linearly through the quotient projection $\pi_{\mathcal{H}} : V \to V / \mathcal{H}$; (2) for any linear summary $\operatorname{summary} : V \to_{\mathbb{K}} Q$ whose equality implies equality of all future readouts, $\pi_{\mathcal{H}}$ factors **uniquely** through $\operatorname{range}(\operatorname{summary})$, making $V / \mathcal{H}$ the **coarsest sufficient linear quotient**; and (3) the evolution $T$ descends to a **unique** compatible linear operator $\widetilde{T} : V / \mathcal{H} \to_{\mathbb{K}} V / \mathcal{H}$. In our comparative model (**`MODEL`**), $V / \mathcal{H}$ quotients out every unmanifested illusory coordinate while preserving the exact dynamical law governing waking, dreaming, and deep sleep across all time steps—providing a precise algebraic realization of *Turīya* as the non-dual invariant substrate.

In the same calculation the kernels stop shrinking at $m = 2$, and the quotient by $\mathrm{hidden} = \operatorname{span}\{e_4\}$ loses no reading:

::: {.viz src="seed-itineraries" preset="turiya" height="500"}
The quotient view at $N = 3$. Since $\ker_2 = \ker_3 = \operatorname{span}\{e_4\}$, the noise coordinate $x_4$ is quotiented out, and $V/\mathrm{hidden} \cong \mathbb{R}^3$ carries the induced map $\tilde T(x_1, x_2, x_3) = (x_2, x_3, x_2)$. The classes $[u]$ and $[v]$ read $0, 1, 2, 1$ and $0, 1, 5, 1$, the same words as $u$ and $v$.
:::

---

## 3.1.3 Formal Definitions, Core Theorems, Four-Dimensional Projection Calculation, and Philological Remarks

We now state the formal definition, the two Lean-verified theorem packages, an explicit hand calculation on a four-dimensional state space, and the philological remark on the *Māṇḍūkya* literature.

::: {.definition #def-rel-ch03-s01-mandukya-quarters-and-time-projections title="Finite Time Projections, Graded Prediction Quotients, and the Future-Readout Linear Quotient"}
In the state-space projection model (`MODEL`) of the four quarters of consciousness, given a state carrier $X$ (or finite-dimensional inner-product space $V$), a single-step transition $F : X \to X$ (or linear map $T : V \to_{\mathbb{K}} V$), and a surface readout $q : X \to O$ (or $C : V \to_{\mathbb{K}} Y$), we define four formal structures:

1. **Finite Time Projection and Horizon Restriction**: For a horizon $N \in \mathbb{N}$ and bounded time index $k \in \operatorname{TimeIndex}(N) = \operatorname{Fin}(N+1)$, define $\operatorname{timeProjection}(q, F, N)(x)(k) = q(F^{[k]}(x))$ (matching $\operatorname{futureReadoutWord}(F, q, N)$). Whenever $h : N \le M$, the restriction operator $\operatorname{restrictTime}(h) : (\operatorname{TimeIndex}(M) \to O) \to (\operatorname{TimeIndex}(N) \to O)$ restricts longer readout words via $\operatorname{Fin.castLE}(\mathrm{Nat.succ\_le\_succ}\ h)$.
2. **Orbit Targets and Finite Future Windows**: The $i$-th step orbit target is $\operatorname{orbitTarget}(q, F, i)(x) = q(F^{[i]}(x))$, and the depth-$n$ finite future window is $\operatorname{finiteWindow}(q, F, n)(x) = (i \in \operatorname{Fin}(n+1) \mapsto q(F^{[i.1]}(x)))$.
3. **Graded Prediction Quotient and Stabilized Completion**: Let $\operatorname{PredictionState}(F, q, m) = \operatorname{Quotient}(\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m)))$ be the depth-$m$ prediction quotient, equipped with $\operatorname{gradedShift}([y]_{m+1}) = [F(y)]_m$ and $\operatorname{forgetLatest}([y]_{m+1}) = [y]_m$.
4. **All-Future Hidden Submodule and Coarsest Quotient**: For linear $(V, T, C)$, define the hidden submodule $\mathrm{hidden} = \mathop{\sqcap}\limits_{k : \mathbb{N}} \operatorname{LinearMap.ker}(C \circ T^k)$ and the canonical quotient map $\mathrm{hidden.mkQ} : V \to_{\mathbb{K}} V / \mathrm{hidden}$.
:::

::: {.theorem #thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone title="Finite Time-Projection Restriction Laws, Kernel Antitonicity, and Finite-Window Minimal Sufficiency" lean="D5/S3/ConceptDynamics/TimeProjection/FiniteTimeProjectionRestrictionLaws.finite_time_projection_expansion_and_restriction_laws D5/S3/ConceptDynamics/TimeProjection/FiniteTimeProjectionKernelAntitone.finite_time_projection_kernel_antitone D5/S3/ConceptDynamics/FutureWindows/FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency"}
Under [@def-rel-ch03-s01-mandukya-quarters-and-time-projections], for any state type $X$, output type $O$, transition map $F : X \to X$, and readout $q : X \to O$, the following three theorems hold:

1. **Finite Time-Projection Expansion and Restriction Laws (`finite_time_projection_expansion_and_restriction_laws`)**: For any horizons $N \le M$ (with proof $h$) and states $x, y \in X$:
   - **Pointwise Expansion**: $\operatorname{timeProjection}(q, F, N, x) = \operatorname{timeProjection}(q, F, N, y) \leftrightarrow \forall k \le N,\ q(F^{[k]}(x)) = q(F^{[k]}(y))$;
   - **Horizon Restriction**: $\operatorname{restrictTime}(h)\big(\operatorname{timeProjection}(q, F, M, x)\big) = \operatorname{timeProjection}(q, F, N, x)$;
   - **Zero-Horizon Current Readout**: $\operatorname{timeProjection}(q, F, 0, x)(0) = q(x)$.
2. **Antitone Shrinking of Finite Time-Projection Kernels (`finite_time_projection_kernel_antitone`)**: Whenever $N \le N'$ and two states $x, y \in X$ satisfy $\operatorname{futureReadoutWord}(F, q, N', x) = \operatorname{futureReadoutWord}(F, q, N', y)$, they also agree at the shorter horizon $N$:
   $$
   \operatorname{futureReadoutWord}(F, q, N, x) = \operatorname{futureReadoutWord}(F, q, N, y).
   $$
3. **Minimal Sufficiency of the Finite Future Window (`finite_future_window_minimal_sufficiency`)**: For every horizon $n \in \mathbb{N}$:
   - For each $i \in \operatorname{Fin}(n+1)$, the canonical target readout of $\operatorname{orbitTarget}(q, F, i)$ is refined by the canonical target readout of $\operatorname{finiteWindow}(q, F, n)$;
   - For any candidate readout $r : \operatorname{Concept}(X, C)$ that refines the canonical target readout of $\operatorname{orbitTarget}(q, F, i)$ for every $i \in \operatorname{Fin}(n+1)$, the canonical target readout of $\operatorname{finiteWindow}(q, F, n)$ is refined by that of $r$.
:::

::: {.proof}
In `finite_time_projection_expansion_and_restriction_laws`, the forward implication of pointwise expansion applies `congrFun` at the bounded index $\langle k, \mathrm{Nat.lt\_succ\_iff.mpr}\ hk\rangle$, while the converse applies `funext index` and invokes the hypothesis at `index.1 <= N`; both the restriction identity and the zero-horizon evaluation hold definitionally by `rfl`. In `finite_time_projection_kernel_antitone`, applying `funext i` for $i \in \operatorname{Fin}(N+1)$ and evaluating the longer word equality `hlong` at $\operatorname{Fin.castLE}(\mathrm{Nat.succ\_le\_succ}\ h)(i)$ via `Fin.val_castLE` yields the shorter word equality. In `finite_future_window_minimal_sufficiency`, each coordinate readout at step $i$ factors through the window by coordinate evaluation, and given a candidate $r$ factoring each coordinate $0 \le i \le n$ on its realized image, tupling the coordinate recovery maps produces the factor map for the full window. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient title="Graded Prediction-Shift Stabilization and Coarsest Future-Readout Linear Quotient Theorem" lean="D5/S3/ObserverMemory/Refinement/GradedPredictionShift.graded_prediction_shift D5/S3/ObserverMemory/Dynamics/FutureReadoutQuotient.future_readout_quotient_is_coarsest_with_unique_dynamics"}
Concerning graded prediction quotients under kernel stabilization and the universal linear quotient by the all-future hidden kernel, the following two theorems hold:

1. **Graded Prediction Shift and Stabilized Completion Equivalence (`graded_prediction_shift`)**: For any carrier $Y$, output type $O$, update $F : Y \to Y$, readout $q : Y \to O$, and depth $m \in \mathbb{N}$:
   - For every $y \in Y$, $\operatorname{gradedShift}([y]_{m+1}) = [F(y)]_m$, $\operatorname{forgetLatest}([y]_{m+1}) = [y]_m$, $\operatorname{deleteCurrent}_m(\operatorname{futureReadoutWord}(F,q,m+1,y)) = \operatorname{futureReadoutWord}(F,q,m,F(y))$, and $\operatorname{restrictWord}(\operatorname{futureReadoutWord}(F,q,m+1,y)) = \operatorname{futureReadoutWord}(F,q,m,y)$;
   - If consecutive kernels coincide (`hstable`: $\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F,q,m)) = \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F,q,m+1))$), then $\operatorname{forgetLatest}$ is bijective, $\operatorname{stableCompletionEquiv}([y]_m) = \operatorname{completionProjection}(F,q,y)$, $\operatorname{gradedShift}(s) = \operatorname{closedUpdate}(\operatorname{stageIdentification}(s))$, and $\operatorname{closedUpdate}$ intertwines with $\operatorname{completionUpdate}$ under $\operatorname{stableCompletionEquiv}$.
2. **Coarsest Future-Readout Linear Quotient with Unique Induced Dynamics (`future_readout_quotient_is_coarsest_with_unique_dynamics`)**: Let $\mathbb{K}$ be an `RCLike` field, let $V, Y$ be finite-dimensional inner-product spaces over $\mathbb{K}$, let $T : V \to_{\mathbb{K}} V$ and $C : V \to_{\mathbb{K}} Y$ be linear maps, and set $\mathrm{hidden} = \mathop{\sqcap}\limits_{k : \mathbb{N}} \operatorname{LinearMap.ker}(C \circ T^k)$. Then:
   - **Factorization of All Future Readouts**: There exists a family of linear maps $\mathrm{readout} : \mathbb{N} \to (V / \mathrm{hidden}) \to_{\mathbb{K}} Y$ such that $\mathrm{readout}_k(\mathrm{hidden.mkQ}(x)) = C(T^k x)$ for all $k \in \mathbb{N}$ and $x \in V$;
   - **Universal Coarsest Linear Summary Property**: For every $\mathbb{K}$-module $Q$ and linear map $\operatorname{summary} : V \to_{\mathbb{K}} Q$ such that $\operatorname{summary}(x) = \operatorname{summary}(y) \Rightarrow \forall k,\ C(T^k x) = C(T^k y)$, there exists a unique linear map $\mathrm{factor} : \operatorname{LinearMap.range}(\operatorname{summary}) \to_{\mathbb{K}} (V / \mathrm{hidden})$ satisfying $\mathrm{hidden.mkQ} = \mathrm{factor} \circ \operatorname{summary.rangeRestrict}$;
   - **Unique Compatible Quotient Dynamics**: There exists a unique linear map $\mathrm{induced} : (V / \mathrm{hidden}) \to_{\mathbb{K}} (V / \mathrm{hidden})$ such that $\mathrm{induced}(\mathrm{hidden.mkQ}(x)) = \mathrm{hidden.mkQ}(T x)$ for all $x \in V$.
:::

::: {.proof}
In `graded_prediction_shift`, the first four identities follow from `Quotient.map_mk`, `Function.iterate_succ_apply`, and `rfl`; under `hstable`, `prediction_partition_stable_forever` shows that the depth-$m$ word kernel already equals the infinite-itinerary completion kernel, from which `forget_latest_bijective` proves bijectivity of `forgetLatest` and quotient induction `Quotient.inductionOn'` establishes the intertwining identities for `closedUpdate`. In `future_readout_quotient_is_coarsest_with_unique_dynamics`, `future_kernel_is_maximal_invariant` supplies $T$-invariance of $\mathrm{hidden}$; the first clause lifts each $C \circ T^k$ via `Submodule.liftQ` using $\mathrm{hidden} \le \ker(C \circ T^k)$; the second clause deduces $\ker(\operatorname{summary}) \le \mathrm{hidden}$ from future-readout sufficiency, composes `summary.ker.liftQ` with `LinearMap.quotKerEquivRange.symm`, and proves uniqueness on the range subtype; the third clause lifts $\mathrm{hidden.mkQ} \circ T$ via `Submodule.liftQ` and proves uniqueness by `Submodule.mkQ_surjective`. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch03-s01-four-state-mandukya-projection-filtration title="Hand Calculation: Orthogonal Projections, Horizon Kernel Contraction, and the Coarsest Linear Quotient on R^4"}
Consider the four-dimensional real vector space $V = \mathbb{R}^4$, where the coordinates of $x = (x_1, x_2, x_3, x_4)^{\mathsf{T}}$ represent: **immediate surface manifestation $x_1$ (waking readout)**, **near-term dream disposition $x_2$**, **deep-sleep latent seed $x_3$**, and **an unmanifested redundant noise coordinate $x_4$**. Define the surface linear readout $C : \mathbb{R}^4 \to \mathbb{R}$ and the single-step linear evolution $T : \mathbb{R}^4 \to \mathbb{R}^4$ by:

$$
C(x_1, x_2, x_3, x_4) = x_1, \qquad T(x_1, x_2, x_3, x_4) = (x_2,\ x_3,\ x_2,\ -x_4).
$$

We compute by hand the finite time projections, horizon kernels, kernel dimensions, and stabilized quotient across horizons $N = 0, 1, 2, 3$:

| Horizon $N$ | Finite Time Projection $\operatorname{timeProjection}(C, T, N)(x)$ | Horizon Kernel $\ker_N = \bigcap_{k=0}^N \ker(C T^k)$ | Dimension $\dim(\ker_N)$ | *Māṇḍūkya* Structural Interpretation (`MODEL`) |
| :--- | :--- | :--- | :--- | :--- |
| $N = 0$ | $(x_1)$ | $\{x \in \mathbb{R}^4 \mid x_1 = 0\}$ | $3$ | **Deep-Sleep Zero-Horizon Kernel (*Prājña*)**: all states $(0,x_2,x_3,x_4)$ with $x_1=0$ collide in the quiescent time-zero fiber |
| $N = 1$ | $(x_1,\ x_2)$ | $\{x \in \mathbb{R}^4 \mid x_1 = x_2 = 0\}$ | $2$ | **One-Step Dream Unfolding (*Taijasa*)**: subtle impression $x_2$ manifests at $k=1$, shrinking the kernel to $\ker_1 \subsetneq \ker_0$ |
| $N = 2$ | $(x_1,\ x_2,\ x_3)$ | $\{x \in \mathbb{R}^4 \mid x_1 = x_2 = x_3 = 0\}$ | $1$ | **Two-Step Latent Seed Disclosure**: deep-sleep seed $x_3$ manifests at $k=2$, shrinking the kernel to $\ker_2 \subsetneq \ker_1$ |
| $N \ge 3$ | $(x_1,\ x_2,\ x_3,\ x_2,\ x_3, \dots)$ | $\mathrm{hidden} = \{(0, 0, 0, x_4) \mid x_4 \in \mathbb{R}\}$ | $1$ (**Stabilized**) | **Fourth-Quarter Stabilized Quotient (*Turīya*)**: at $m=2$, $\ker_2 = \ker_3 = \mathrm{hidden}$, yielding the coarsest quotient $V/\mathrm{hidden} \cong \mathbb{R}^3$ |

We verify the two main theorems explicitly:

1. **Horizon Restriction and Antitone Kernel Contraction (verifying [@thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone])**:
   Take two states $u = (0, 1, 2, 9)$ and $v = (0, 1, 5, -4)$ that are both quiescent at $t = 0$ ($x_1 = 0$) and share the same one-step dream disposition ($x_2 = 1$), but differ in their deep latent seed ($x_3 = 2$ vs. $x_3 = 5$). At horizons $N = 0$ and $N = 1$, their readout words coincide:
   $$
   \operatorname{timeProjection}(C,T,1)(u) = (0, 1) = \operatorname{timeProjection}(C,T,1)(v),
   $$
   and restriction satisfies $\operatorname{restrictTime}(0 \le 1)(0, 1) = (0) = \operatorname{timeProjection}(C,T,0)(u)$. Expanding the horizon to $N = 2$ reveals $C(T^2 u) = 2 \neq 5 = C(T^2 v)$, separating the pair and confirming $\ker_0 \supsetneq \ker_1 \supsetneq \ker_2 = \ker_3$.
2. **Kernel Stabilization and the Coarsest Quotient of *Turīya* (verifying [@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient])**:
   Because $C(T^3 x) = x_2 = C(T x)$, the horizon kernels stabilize at depth $m = 2$: $\ker_2 = \ker_3 = \mathrm{hidden} = \operatorname{span}\{e_4\}$. By `graded_prediction_shift`, the forgetful map $\operatorname{forgetLatest} : V/\ker_3 \to V/\ker_2$ is a bijection. Quotienting by $\mathrm{hidden}$ yields the three-dimensional coarsest sufficient quotient $V / \mathrm{hidden} \cong \mathbb{R}^3$ with coordinates $[x] = (x_1, x_2, x_3)$ and unique induced linear dynamics:
   $$
   \widetilde{T}(x_1, x_2, x_3) = (x_2,\ x_3,\ x_2),
   $$
   which eliminates the unobservable noise $x_4$ while preserving all future readouts. Moreover, for any finer linear summary such as $\operatorname{summary} = \mathrm{id}_{\mathbb{R}^4}$, the quotient map $\mathrm{hidden.mkQ}$ factors uniquely through the coordinate projection $(x_1,x_2,x_3,x_4) \mapsto (x_1,x_2,x_3)$, confirming the minimal sufficiency of $V / \mathrm{hidden}$.
:::

::: {.remark #rem-rel-ch03-s01-mandukya-gaudapada-philology title="Philological Citations: The Mandukya Upanisad Four Quarters, Gaudapada's Karika, and Sankara's Bhasya"}
Our formalization of the *Māṇḍūkya* four quarters as time-horizon projections and a coarsest stabilized quotient is grounded in the following primary Sanskrit sources:

1. **The Four Quarters (*Catuṣpāt*) and the Measures (*Mātrā*) of *Oṃ* in the *Māṇḍūkya Upaniṣad* (verses 1–12)**:
   Belonging to the *Atharvaveda* corpus, the twelve verses of the *Māṇḍūkya Upaniṣad* formulate the foundational fourfold analysis of the self (*so 'yam ātmā catuṣpāt*) and align the four quarters in verses 8–12 with the phonetic measures (*mātrā*) of the sacred syllable *Oṃ* (*A-U-M*): the waking quarter *Vaiśvānara* corresponds to *A* (characterized by pervasiveness *āpti* and primacy *ādimattva*, matching time-zero readout recovery); the dream quarter *Taijasa* corresponds to *U* (characterized by elevation/extension *utkarṣa* and intermediacy *ubhayatva*, matching intermediate finite-window expansion); the deep-sleep quarter *Prājña* corresponds to *M* (characterized by measuring *miti* and absorption *apīti*, matching the folding of manifest distinctions into the zero-horizon kernel $\ker_0$); and the fourth *Turīya* is measureless (*amātraś caturthaḥ*), transcending particular horizon truncations while serving as the invariant ground of the entire three-state cycle.
2. **Gauḍapāda's *Māṇḍūkya-kārikā* and Śaṅkara's *Bhāṣya***:
   In Book 1 (*Āgama-prakaraṇa*, verses 1.11–1.16) of his *Kārikā*, Gauḍapāda distinguishes waking and dreaming—which combine causal non-apprehension with erroneous projection—from deep sleep (*Prājña*), which is pure seed-slumber (*bīja-nidrā*) devoid of manifest projection, and identifies *Turīya* with the omniscient sight (*sarvadṛk*) that awakens from beginningless seed-slumber (1.15–1.16). In his commentary (*Māṇḍūkyopaniṣad-bhāṣya*), Śaṅkara emphasizes that *Turīya* is not a fourth transient state alternating in time alongside waking, dreaming, and sleep, but the invariant witnessing substrate (*sākṣin*) remaining once unmanifested and transient overlays are quotiented out—a distinction formally mirrored by the coarsest quotient $V / \mathrm{hidden}$ and its unique induced dynamics in [@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient].
:::

From the deep-sleep "seed-mass of cognition (*prajñāna-ghana*)" in the *Māṇḍūkya Upaniṣad* and Gauḍapāda's "seed-slumber (*bīja-nidrā*)," Indian philosophy of mind proceeds directly to the central inquiry of the next section: how do latent dispositions that remain invisible to the time-zero surface readout mutually condition manifest activities across time, how do finite state spaces contract onto periodic cores admitting beginningless bilateral trajectories, and how does an append-only karmic ledger distinguish histories that share the exact same immediate endpoint? These questions form the subject of **[3.2 Yogacara Alaya-Vijnana, Seed-Manifestation Perfuming Trajectories, and Predecessor Cycle Recovery](ch03-s02-yogacara-alaya-vijnana-and-seed-perfuming-cycles.md)**.
