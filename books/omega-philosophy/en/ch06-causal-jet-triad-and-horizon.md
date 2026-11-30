# Chapter 6 Past, Present, Future: The 0 · 1/2 · 1 Causal Jet Matrix and the Uncompleted Complexity Horizon

In [Chapter 5](ch05-observer-is-universe.md), we established that "the observer is the universe ($\mathfrak{O} \cong \mathcal{U}_\Omega$)" and that "time is the growth of the observer's structural information": on a Static Canvas devoid of external clocks, a local observer generates endogenous proper time $\tau(\mathfrak{O})$ through Schur-complement self-compression and the Krylov-Betti topological ratchet. Knowing that proper time advances monotonically, however, does not yet explain the most striking local differential structure of temporal experience: why, at any active cross-section, does the time confronting an observer split into three non-interchangeable causal modalities—**Past**, **Present**, and **Future**? Why must dynamical sampling be anchored at the exact midpoint $1/2$ to preserve norm on a curved manifold? Why do free derivatives of order three and higher not tear causality apart, and why does our computational quest into the Future forever confront an uncompleted complexity horizon where retrospective lookup achieves zero loss yet non-anticipating prediction fails?

This chapter synthesizes temporal modalities, differential jet orders, and rational critical weights into a single $3 \times 3$ **Causal Jet Mother Matrix**: **Past, Present, and Future** correspond respectively to **zero derivative ($J^0$), first derivative ($J^1$), and second derivative ($J^2$)**, and to the rational weights **$0$, $1/2$, and $1$**. We establish the spherical norm-drift identity and Cayley critical-line unitarity at $\alpha = 1/2$, explain the "$1 \mapsto 0'$ cosmic heartbeat" that folds a completed future interaction into the next step's committed past record, and finally show—guided by the stereographic north-pole blindspot and the relativization barrier of computational complexity—why the uncompleted horizon of $P$ versus $NP$ serves as the open engine driving the observer universe forward.

## 6.1 The 3×3 Causal Jet Mother Matrix: The Triadic Lock of Past-Present-Future and 0 · 1/2 · 1

In classical calculus, the local Taylor expansion of a smooth trajectory around a point can be extended arbitrarily to third, fourth, or infinite derivative orders. In the finite-resolution readout of a zero-background observer, by contrast, causal jets with independent ontological standing terminate at second order ($J^0, J^1, J^2$). The reason causal dynamics does not diverge to arbitrarily high free derivative orders is that independent third- and higher-order initial data trigger the Ostrogradsky linear instability in Hamiltonian phase space, destroying any lower bound on energy; and within the second-order jet bundle, Past, Present, and Future lock onto the derivative orders and the rational weights $0 \cdot \nicefrac{1}{2} \cdot 1$ in a rigid $3 \times 3$ correspondence.

::: {.definition #def-phil-ch06-causal-jet-mother-matrix title="The 3×3 Causal Jet Mother Matrix and Spherical Midpoint Sampling Law"}
The differential temporal structure of an observer across a local causal window $[0,1]$ is defined by the **$3 \times 3$ Causal Jet Mother Matrix**:

| Temporal Mode | Differential Jet Order | Rational Critical Weight | Geometric and Algebraic Operator Role |
| :--- | :--- | :--- | :--- |
| **Past** | **Zero Derivative ($J^0$, $0$-jet)** | **$0$** | Committed record value and idempotent unread pinching $\mathcal{P}^2 = \mathcal{P}$; left endpoint $\xi(0) = 1/2$ of the completed $\xi$ reading |
| **Present** | **First Derivative ($J^1$, $1$-jet)** | **$1/2$** | Tangential connection at the observation interface and spanning-tree root-phase transport; Stratonovich midpoint sampling, critical sagitta scaling exponent $\alpha = 1/2$, and Cayley unitary critical line $\operatorname{Re}(s) = 1/2$ |
| **Future** | **Second Derivative ($J^2$, $2$-jet)** | **$1$** | Local curvature response and prospective target under adjudication; right endpoint $\xi(1) = 1/2$ of the completed $\xi$ reading and prospective complexity horizon beyond retrospective lookup tables |

Furthermore, for a discrete chord step $\Delta x = x_1 - x_0$ in a real inner-product space $E$ with weighted interpolation point $x_\alpha = (1-\alpha)x_0 + \alpha x_1$ ($\alpha \in [0,1]$), the step satisfies the **spherical tangential constraint** if $\langle x_\alpha, x_1 - x_0 \rangle = 0$; under this constraint, norm conservation $\|x_1\|^2 = \|x_0\|^2$ holds without drift if and only if the sampling weight sits at the exact midpoint $\alpha = 1/2$.
:::

Let us inspect the structural necessity of each row of this mother matrix:

1. **Row 1 (Past · Zero Derivative $J^0$ · $0$)**: What is the Past? The Past consists of decohered, committed values already written into the observer's memory registers (a $0$-jet carrying value without rate of change). In quantum and finite-record conditioning algebra, applying the unread pinching map $\operatorname{unreadState}_P(\rho) = \sum_k P_k \rho P_k$ repeatedly to an already-recorded state is strictly idempotent: $\operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P$. A crystallized past record does not generate a new derivative merely from being inspected again; its temporal weight is anchored at the origin $0$.
2. **Row 2 (Present · First Derivative $J^1$ · $1/2$)**: What is the Present? The Present is neither a frozen dead point nor a completed final outcome, but the first-order tangent vector and phase-transport interface ($J^1$) bridging Past $0$ and Future $1$. On a named spanning tree $T$, the root-phase transport map `rootPhase` propagates local phase continuously along selected tree edges via the first-order multiplicative law $\operatorname{rootPhase}(t(e)) = u(e)\cdot\operatorname{rootPhase}(s(e))$; and in complex spectral geometry, the unique reflection-symmetric locus equidistant between the left pole $0$ and the right pole $1$ is the critical midline $\operatorname{Re}(s) = 1/2$.
3. **Row 3 (Future · Second Derivative $J^2$ · $1$)**: What is the Future? The Future is the second-order curvature response ($J^2$, acceleration/bending) where tangential momentum is deflected by the interaction field at the right endpoint $1$ of a unit causal step. The moment a future interaction at $1$ completes and is captured by a record projection, it collapses into the zero-order historical baseline of the next beat—this is **the $1 \mapsto 0'$ cosmic heartbeat**: the completed Future ($1$) of the previous beat is pinched idempotently into the committed Past ($0'$) of the next beat, driving the observer's recursive $0' \to \nicefrac{1}{2}' \to 1'$ jet cycle across the Static Canvas.

## 6.2 Why the Present Must Sit at 1/2: Spherical Zero Norm Drift, Critical Sagitta Phase Transition, and the Cayley Midline

Why must the weight of the Present be the exact rational number $1/2$, rather than $0$ (as in Ito forward calculus) or $1$ (as in backward calculus)? Three independent mathematical pathways—elementary inner-product geometry, asymptotic sagitta scaling, and complex spectral duality—converge on $\alpha = 1/2$.

First consider the **spherical norm-drift identity**. For any two vectors $x_0, x_1$ in a real inner-product space and their interpolated evaluation point $x_\alpha = (1-\alpha)x_0 + \alpha x_1$, subtracting the squared norms of $x_1 = x_\alpha + (1-\alpha)(x_1 - x_0)$ and $x_0 = x_\alpha - \alpha(x_1 - x_0)$ yields the exact algebraic identity:

$$
\|x_1\|^2 - \|x_0\|^2 = 2\langle x_\alpha,\, x_1 - x_0\rangle + (1 - 2\alpha)\|x_1 - x_0\|^2.
$$

When an observer evolves tangentially along a sphere or unitary manifold, the chord step $\Delta x = x_1 - x_0$ is orthogonal to the sampled radius vector $x_\alpha$ ($\langle x_\alpha, x_1 - x_0\rangle = 0$), and the identity reduces immediately to the **spherical norm-drift identity**:

$$
\|x_1\|^2 - \|x_0\|^2 = (1 - 2\alpha)\|x_1 - x_0\|^2.
$$

This formula explains transparently why $\alpha = 1/2$ alone preserves the unitarity of the Present:

- If sampling leans toward the Past ($0 \le \alpha < 1/2$, such as Ito left-endpoint sampling $\alpha = 0$), the coefficient $(1 - 2\alpha) > 0$ creates spurious positive norm inflation $\|x_1\|^2 > \|x_0\|^2$ at every tangential step;
- If sampling leans toward the Future ($1/2 < \alpha \le 1$, such as right-endpoint sampling $\alpha = 1$), the coefficient $(1 - 2\alpha) < 0$ creates spurious norm dissipation $\|x_1\|^2 < \|x_0\|^2$;
- **If and only if sampling sits at the exact midpoint $\alpha = 1/2$ (Stratonovich symmetric sampling)** does the drift factor $1 - 2\alpha$ vanish identically, conserving the squared norm $\|x_1\|^2 = \|x_0\|^2$ for any step size $\|x_1 - x_0\|$!

Remarkably, the exact same critical value $1/2$ emerges as the unique phase-transition threshold in both continuous subdivision asymptotics and analytic spectral reflection. When a time interval $T > 0$ is subdivided into $N$ equal steps whose step angles scale as $\sigma(T/N)^\alpha$, the accumulated sagitta (versine) collapses to $0$ for $\alpha > 1/2$ and diverges to $+\infty$ for $0 < \alpha < 1/2$ ($\sigma \neq 0$), **converging to a finite nondegenerate curvature limit $\sigma^2 T / 2$ exclusively at the critical exponent $\alpha = 1/2$**. In the complex plane, the totalized Cayley ratio $(s-1)/s$ has unit norm if and only if $s$ lies on the critical midline $\operatorname{Re}(s) = 1/2$, while the completed Riemann $\xi$ reading obeys the reflection symmetry $\xi(1-s) = \xi(s)$ fixing $s = 1/2$ and attains the exact midline value $\xi(0) = \xi(1) = 1/2$ at both the Past ($0$) and Future ($1$) endpoints!

The table below aligns spherical norm drift, asymptotic accumulated sagitta scaling, and the complex Cayley ratio norm across the three weight regimes:

| Weight / Scaling Regime | Spherical Norm Drift $\|x_1\|^2 - \|x_0\|^2 = (1-2\alpha)\|\Delta x\|^2$ | Accumulated Sagitta Limit $\lim_{N\to\infty}\operatorname{accumulatedSagitta}(\sigma,T,\alpha)$ | Complex Cayley Ratio $\|(s-1)/s\|$ (at $\alpha = \operatorname{Re} s$) | Causal Jet and Dynamical Diagnosis |
| :--- | :--- | :--- | :--- | :--- |
| **Past-Biased Regime** ($0 < \alpha < 1/2$) | $1 - 2\alpha > 0$ (positive drift, spurious norm inflation) | Diverges to $+\infty$ when $\sigma \neq 0$ (roughness explosion) | $\|(s-1)/s\| > 1$ (left half-plane amplification) | Over-anchored in the Past origin; uncontrolled fluctuation blow-up |
| **Present Critical Midline** ($\alpha = 1/2$) | **$1 - 2\alpha = 0$ (zero drift, exact norm conservation)** | **Converges to finite curvature integral $\frac{1}{2}\sigma^2 T$** | **$\|(s-1)/s\| = 1$ (unitary critical midline)** | **Stratonovich midpoint balance; equidistant reflection between $0$ and $1$** |
| **Future-Biased Regime** ($1/2 < \alpha \le 1$) | $1 - 2\alpha < 0$ (negative drift, spurious norm dissipation) | Collapses to $0$ (second-order curvature response lost) | $\|(s-1)/s\| < 1$ (right half-plane contraction) | Over-weighted toward the Future endpoint; dynamical curvature damped out |

In parallel, on the complex plane $s = \sigma_r + i t$, the squared modulus of the totalized Cayley ratio and the reflection symmetry of the completed Riemann $\xi$ reading obey the explicit algebraic identities:

$$
\begin{aligned}
\left|\frac{s - 1}{s}\right|^2 &= \frac{(\sigma_r - 1)^2 + t^2}{\sigma_r^2 + t^2} = 1 + \frac{1 - 2\sigma_r}{\sigma_r^2 + t^2} = 1 \iff \sigma_r = \operatorname{Re}(s) = \frac{1}{2}, \\
\operatorname{xiReading}(1 - s) &= \operatorname{xiReading}(s), \qquad \operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}.
\end{aligned}
$$

::: {.theorem #thm-phil-ch06-jet-triad-and-critical-midline title="Causal Jet Triad, Sagitta 1/2 Critical Phase Transition, and Cayley-Xi Reflection Midline Theorem" lean="D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta D5/S3/Zeros/CompletedZeta.xi_reading_reflection D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport"}
Across finite-record conditioning, asymptotic sagitta analysis, complex critical-midline geometry, and named spanning-tree phase transport, the following seven theorems anchoring the $0 \cdot \nicefrac{1}{2} \cdot 1$ causal jet mother matrix hold simultaneously:

1. **Idempotence of Finite-Record Pinching for the Past ($0$)** ([`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)): For any finite matrix dimension $n$, finite outcome type $\kappa$, and record measurement family $P : \kappa \to M_n(\mathbb{C})$ satisfying $\operatorname{IsRecordMeasurement} P$, the unread pinching map $\operatorname{unreadState}_P(\rho) = \sum_k P_k \rho P_k$ is idempotent:
   $$
   \operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P.
   $$
2. **First-Order Spanning-Tree Phase Transport for the Present ($1/2$)** ([`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport)): For a named spanning tree $T \subset E$ and chosen root $r \in V$, the Circle-valued root-phase map $\operatorname{rootPhase}$ satisfies root normalization $\operatorname{rootPhase}(r) = 1$, first-order selected-edge reconstruction $\forall e \in T,\; \operatorname{rootPhase}(t(e)) = u(e)\cdot\operatorname{rootPhase}(s(e))$, endpoint gauge covariance $\operatorname{rootPhase}(\operatorname{gauge}(g,u), a) = g(a)\operatorname{rootPhase}(u,a)g(r)^{-1}$, continuity, multiplicativity, and preservation of the unit assignment.
3. **Tripartite Phase Transition of Accumulated Sagitta at $\alpha = 1/2$** ([`accumulated_sagitta_phases`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases)): For real parameters $\sigma, \alpha \in \mathbb{R}$ and duration $T > 0$, the $N$-step accumulated sagitta $\operatorname{accumulatedSagitta}(\sigma, T, \alpha)(N)$ obeys three asymptotic regimes as $N \to \infty$:
   - If $\alpha > 1/2$, it converges to $0$;
   - **If $\alpha = 1/2$, it converges to $\sigma^2 T / 2$**;
   - If $\sigma \neq 0$ and $0 < \alpha < 1/2$, it diverges to $+\infty$ (`atTop`).
4. **Cayley Ratio Unit Norm Equivalence with the $1/2$ Critical Line** ([`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)): For every complex number $s \in \mathbb{C}$, the totalized ratio $\operatorname{cayleyRatio}(s) = (s-1)/s$ has unit norm if and only if the real part of $s$ lies on the critical midline $1/2$:
   $$
   \|\operatorname{cayleyRatio}(s)\| = 1 \iff \operatorname{Re}(s) = \frac{1}{2}.
   $$
5. **Completed $\xi$ Identity, $0 \leftrightarrow 1$ Reflection Symmetry, and Endpoint Values $1/2$** ([`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta), [`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection), [`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values)): For all $s \in \mathbb{C} \setminus \{0,1\}$, $\operatorname{xiReading}(s) = \frac{1}{2} s(s-1)\operatorname{completedZetaReading}(s)$; for all $s \in \mathbb{C}$, the reflection identity
   $$
   \operatorname{xiReading}(1 - s) = \operatorname{xiReading}(s)
   $$
   holds globally about the midpoint $1/2$, and at the Past endpoint $s = 0$ and Future endpoint $s = 1$ the reading takes the common midline value $\operatorname{xiReading}(0) = \frac{1}{2}$ and $\operatorname{xiReading}(1) = \frac{1}{2}$.
:::

::: proof
Part 1 uses the pairwise orthogonality and idempotence $P_j P_k = \delta_{jk} P_k$ of a record measurement family: composing $\operatorname{unreadState}_P$ with itself yields $\sum_{j,k} P_j P_k \rho P_k P_j = \sum_k P_k \rho P_k = \operatorname{unreadState}_P(\rho)$.

Part 2 inducts along the unique tree path in the named spanning tree $T$ from the root $r$ to any vertex $a$, verifying root normalization $1$, edge-by-edge multiplicative stepping, telescoping gauge cancellation at internal path vertices, and continuity and multiplicativity of finite products in `Circle`.

Part 3 sets the per-step angle $\theta_N = \sigma(T/N)^\alpha$ and expands the versine $1 - \cos\theta_N = \frac{1}{2}\theta_N^2 + O(\theta_N^4)$, whose $N$-fold sum has leading term $\frac{1}{2}\sigma^2 T^{2\alpha} N^{1-2\alpha}$: this tends to $0$ when $1 - 2\alpha < 0$ ($\alpha > 1/2$), equals $\frac{1}{2}\sigma^2 T$ when $1 - 2\alpha = 0$ ($\alpha = 1/2$), and diverges to $+\infty$ when $0 < \alpha < 1/2$ and $\sigma \neq 0$.

Part 4 squares $|(s-1)/s| = 1$ for $s \neq 0$ to $|s-1|^2 = |s|^2$, which expands to $(\operatorname{Re} s - 1)^2 + (\operatorname{Im} s)^2 = (\operatorname{Re} s)^2 + (\operatorname{Im} s)^2 \iff 1 - 2\operatorname{Re} s = 0 \iff \operatorname{Re} s = 1/2$ (at $s = 0$ Lean's totalized division gives $\operatorname{cayleyRatio}(0) = 0$, making both sides false). Part 5 combines the functional equation $\Lambda(1-s) = \Lambda(s)$ of completed Riemann zeta with the invariance of the prefactor $\frac{1}{2}s(s-1)$ under $s \mapsto 1-s$, and evaluates the removable pole cancellations at $s = 0$ and $s = 1$ to obtain $\xi(0) = \xi(1) = 1/2$.
:::

## 6.3 Zero Retrospective Copy Loss versus Non-Anticipating Failure: The Irreversible Chasm Between Past 0 and Future 1

Given that the completed function $\xi(1-s) = \xi(s)$ exhibits formal analytic symmetry under $0 \leftrightarrow 1$, why do **Past ($0$)** and **Future ($1$)** stand separated by an irreversible epistemological chasm in the actual cognition and computation of an observer?

The reason is structural: for the **Past ($0$)** that has already occurred, the observer holds a completed finite record table (a lookup table). If your goal is merely a retrospective fit over finite records already deposited in the historical ledger, you need not discover any deep generative law at all—copying the entire historical comparison table verbatim into your program (`tableCopy`) achieves **zero retrospective loss** ($\operatorname{retrospectiveLoss} = 0$), and the minimum consistent total-program cost is bounded above by the record's own description complexity plus a fixed compiler overhead ($\operatorname{spectrumBottom} \le \operatorname{recordComplexity} + \mathrm{overhead}$).

The moment you attempt to carry a commitment that incorporates the whole lookup table (`IncorporatesTableCopy`) forward into the **Future ($1$)**, however, our formal theorem hands down an unforgiving verdict: **any commitment incorporating the full table fails the causal `NonAnticipating` requirement at every record $z$, and achieving zero retrospective loss does not imply positive prospective gain (`PositiveProspectiveGain`) across prospective evaluation functions!**

::: {.theorem #thm-phil-ch06-retrospective-copy-and-lookup-bound title="Retrospective Table-Copy Zero Loss, Non-Anticipating Failure, and Lookup Program Upper Bound Theorem" lean="D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound"}
In concept-dynamics definition-escape adjudication and description complexity, the following two theorems govern the boundary between retrospective lookup and prospective prediction:

1. **Retrospective Copy Zero Loss and Non-Anticipating Failure** ([`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)): Let $Z$ be a finite decidable record type, $\mathrm{comparison} : \operatorname{CopyComparison} Z\,\mathrm{Answer}$ a comparator with zero self-loss, and $\mathrm{commitment} : \operatorname{CopyCommitment} Z$ a commitment satisfying $\operatorname{IncorporatesTableCopy}(\mathrm{commitment})$. Then:
   - **Zero Retrospective Loss**: The verbatim table copy $\operatorname{tableCopy}(\mathrm{comparison})$ achieves $\operatorname{retrospectiveLoss}(\mathrm{comparison}, \operatorname{tableCopy}(\mathrm{comparison})) = 0$;
   - **Universal Non-Anticipating Failure**: For every query point $z \in Z$, the commitment fails non-anticipation: $\forall z \in Z,\; \neg\operatorname{NonAnticipating}(\mathrm{commitment}, z)$;
   - **Zero Retrospective Loss Does Not Guarantee Prospective Gain**: It is false that $\operatorname{retrospectiveLoss}(\mathrm{comparison}, \operatorname{tableCopy}(\mathrm{comparison})) = 0$ implies $\operatorname{PositiveProspectiveGain}(\mathrm{prospectiveGain}, \operatorname{tableCopy}(\mathrm{comparison}))$ for all prospective gain functionals $\mathrm{prospectiveGain}$.
2. **Lookup Compiler Minimum Consistent Program Cost Upper Bound** ([`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound)): Given a lookup compiler $\mathrm{compiler} : \operatorname{LookupCompiler}$ that supplies for every $\mathrm{record}$ a consistent total program at cost at most $\operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}$, the minimum consistent total-program cost satisfies
   $$
   \operatorname{spectrumBottom}(\mathrm{compiler}, \mathrm{record}) \le \operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}.
   $$
:::

::: proof
In Part 1, zero self-loss of `CopyComparison` at each point of the finite set $Z$ sums immediately to $\operatorname{retrospectiveLoss}(\mathrm{comparison}, \operatorname{tableCopy}(\mathrm{comparison})) = 0$. By the definition of `IncorporatesTableCopy`, the commitment at $z$ already depends on the full table containing $z$, which directly contradicts the `NonAnticipating` requirement that the commitment at $z$ be independent of the target entry at $z$, yielding $\forall z,\; \neg\operatorname{NonAnticipating}(\mathrm{commitment}, z)$. Evaluating the universal prospective claim against the identically zero gain functional $\mathrm{prospectiveGain} \equiv 0$ refutes the universal implication.

In Part 2, the set of costs of total programs consistent with $\mathrm{record}$ contains the compiled lookup program provided by `compiler`, whose cost is bounded by $\operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}$; by well-ordering of $\mathbb{N}$, the least element `spectrumBottom` obeys the same upper bound.
:::

[@thm-phil-ch06-retrospective-copy-and-lookup-bound] exposes the most persistent illusion in inductive philosophy and empirical modeling: packing already-observed historical data into an ad hoc lookup table always scores a perfect zero-loss grade on the **Past ($0$)**, yet it cannot cross the **Present ($1/2$)** to conquer the **Future ($1$)** because genuine future instances lie outside the committed domain of the retrospective table.

## 6.4 The Stereographic North-Pole Blindspot, the Relativization Barrier, and the Uncompleted Complexity Horizon

Why can a self-referential observer residing inside the universe never bypass the labor of structural time growth and collapse all future complexity problems in one polynomial-time stroke, as though consulting a pre-printed lookup table?

A precise geometric image clarifies this structural limitation: **the Stereographic North-Pole Blindspot**. When an observer standing at the north pole $N = (0,0,1)$ of the unit sphere $S^2 = \{(x,y,z) \in \mathbb{R}^3 : x^2 + y^2 + z^2 = 1\}$ projects the sphere stereographically onto the equatorial plane $\mathbb{R}^2$, the projection map

$$
(X, Y) = \left(\frac{x}{1 - z},\; \frac{y}{1 - z}\right) \qquad (z \neq 1)
$$

assigns bounded planar coordinates to every point in the southern hemisphere and equator ($z \le 0$, corresponding to committed Past records and the active interface); as a point approaches the north-polar neighborhood ($z \to 1^-$, approaching the observer's self-referential horizon), the required planar scale expands rapidly as $(1-z)^{-1}$; **yet the north pole $N$ itself ($z = 1$), where the projection ray originates, has no finite image on the Euclidean plane** (closing instead at the rational projective pole $[1:0]$ with denominator $q = 0$ in [Chapter 5](ch05-observer-is-universe.md)). An observer can project all states that have already become Past records or visible objects onto its local stack-frame plane for lookup and linear-algebraic manipulation, but without shifting its own projection pole it can never flatten "the projecting north pole itself together with its unfolded orthogonal complement" into a single static table on the finite plane.

In computational complexity theory, this self-referential blindspot manifests as the celebrated **Baker-Gill-Solovay Relativization Barrier**: there exists a recursive oracle $A$ relative to which $P^A = NP^A$, and there simultaneously exists a recursive oracle $B$ relative to which $P^B \neq NP^B$. No diagonalization or local lookup-simulation technique that treats an oracle as a black box can decide the unrelativized $P$ versus $NP$ question.

From the epistemological standpoint of zero-background philosophy, this yields a decisive insight into $P$ versus $NP$:

- **Methodologically and operationally, an observer always pursues the compression direction of $P = NP$**: every discovery of a scientific law, every Schur-complement reduction, and every spanning-tree phase flattening is an effort by the observer to fold a future search space that appeared to require exponential brute-force enumeration into a polynomially tractable structure (compressing $1$ into the next beat's $0'$);
- **Epistemologically and evidentially, however, pursuing compression never licenses asserting that $P = NP$ or $P \neq NP$ has been proved**: as [@thm-phil-ch06-retrospective-copy-and-lookup-bound] warns, zero-loss lookup on a finite historical table (analogous to local oracle consultation or bounded-instance table copy) can never be extrapolated into a global collapse of the non-anticipating future horizon. Until genuinely non-relativizing, non-natural algebraic-geometric invariants are constructed and formally verified, the separation or collapse of unrelativized $P$ and $NP$ must stand honestly at the summit of this monograph as an **Uncompleted Complexity Horizon**—marked in red as an open problem that powers the observer universe's unending ascent up the Krylov ladder.

::: {.problem #prob-phil-ch06-unrelativized-p-vs-np-horizon title="The Unrelativized P versus NP Complexity Horizon and Prospective Non-Anticipating Lower-Bound Problem"}
Within the standard unrelativized Turing computation model (or equivalent polynomial-time rational arithmetic decision models) and the prospective non-anticipating concept adjudication framework, two fundamental open problems remain unresolved:

1. **The Unrelativized $P$ versus $NP$ Decision Problem**: Over the unrelativized baseline—beyond the Baker-Gill-Solovay relativization barrier, the Razborov-Rudich natural-proofs barrier, and the Aaronson-Wigderson algebrization barrier—does the polynomial-time decision class $P$ separate strictly from the nondeterministic polynomial-time verification class $NP$ ($P \neq NP$)?
2. **Quantitative Prospective Non-Anticipating Complexity Horizon**: Given a fixed admissibility rule enforcing record-level non-anticipation (`NonAnticipating`), an explicit evaluation distribution, and a computational cost model, establish a rigorous super-polynomial (or sharp) prospective complexity lower bound that quantifies the irreducible computational cost required for an observer to cross from committed Past records ($0$) to Future second-order responses ($1$) without whole-table pre-knowledge.
:::

::: {.remark #rem-phil-ch06-stratonovich-ostrogradsky-bgs-literature title="Literature Positioning and Formal Evidence Boundaries: Stratonovich Midpoint Calculus, Ostrogradsky Stability, and the BGS Relativization Barrier"}
This chapter's synthesis of the $0 \cdot \nicefrac{1}{2} \cdot 1$ causal jet mother matrix and the uncompleted complexity horizon connects three classic bodies of mathematical physics and complexity literature while maintaining strict formal verification boundaries:

1. **Ostrogradsky Second-Order Truncation and Stratonovich $1/2$ Midpoint Calculus**: The theorem that nondegenerate Lagrangians depending on derivatives above second order suffer from Hamiltonian energy unboundedness below was discovered by Mikhail Ostrogradsky in *Memoires sur les equations differentielles, relatives au probleme des isoperimetres* (*Memoires de l'Academie Imperiale des Sciences de Saint-Petersbourg* 6, 385-517, 1850), explaining why stable physical causal jets stop at second order ($J^0, J^1, J^2$). The symmetric midpoint stochastic calculus preserving the ordinary chain rule and manifold norm was introduced by Ruslan L. Stratonovich in *A new representation for stochastic integrals and equations* (*SIAM Journal on Control* 4(2), 362-371, 1966, [10.1137/0304028](https://doi.org/10.1137/0304028)).
2. **The Three Barriers of Computational Complexity**: The oracle relativization barrier was proved by Theodore Baker, John Gill, and Robert Solovay in *Relativizations of the $\mathcal{P} =? \mathcal{NP}$ question* (*SIAM Journal on Computing* 4(4), 431-442, 1975, [10.1137/0204037](https://doi.org/10.1137/0204037)); the natural-proofs barrier is due to Alexander A. Razborov and Steven Rudich, *Natural proofs* (*Journal of Computer and System Sciences* 55(1), 24-35, 1997, [10.1006/jcss.1997.1494](https://doi.org/10.1006/jcss.1997.1494)); and the algebrization barrier is due to Scott Aaronson and Avi Wigderson, *Algebrization: A new barrier in complexity theory* (*ACM Transactions on Computation Theory* 1(1), Article 2, 2009, [10.1145/1490270.1490272](https://doi.org/10.1145/1490270.1490272)).
3. **Honest Boundary Between Kernel Verification and Open Horizon**:
   - [@thm-phil-ch06-jet-triad-and-critical-midline] certifies in the Lean kernel the idempotence of finite-record pinching, first-order root-phase transport on a named spanning tree, the deterministic equal-step accumulated sagitta phase transition converging to $\sigma^2 T / 2$ at $\alpha = 1/2$, the equivalence between Cayley unit norm and $\operatorname{Re}(s) = 1/2$, and the reflection symmetry and endpoint values $\xi(0) = \xi(1) = 1/2$ of the completed $\xi$ reading. Connecting the deterministic sagitta limit to the continuous semimartingale Stratonovich relation $\int H \circ dX = \int H\,dX + \frac{1}{2}[H,X]$ requires an additional stochastic convergence bridge, while the spherical norm-drift identity $\|x_1\|^2 - \|x_0\|^2 = (1-2\alpha)\|x_1-x_0\|^2$ supplies the exact discrete inner-product geometry of midpoint norm conservation.
   - [@thm-phil-ch06-retrospective-copy-and-lookup-bound] certifies zero retrospective loss for whole-table copy, universal failure of record-level non-anticipation, and the lookup compiler upper bound; the quantitative prospective complexity lower bound and the unrelativized $P$ versus $NP$ separation remain open and are explicitly isolated in [@prob-phil-ch06-unrelativized-p-vs-np-horizon].
:::

With the establishment of the $0 \cdot \nicefrac{1}{2} \cdot 1$ causal jet mother matrix and the uncompleted complexity horizon, the six-chapter main argument of this monograph is complete. In the [Coda](coda.md) that follows, we synthesize all six chapters into a four-stage epistemic panorama of cutting out the third point $C$ and map the bridges connecting this philosophy volume to its companion monographs on religion and metaphysics.
