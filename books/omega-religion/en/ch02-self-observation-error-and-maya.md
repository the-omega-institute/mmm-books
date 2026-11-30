# Chapter 2 Self-Observation Error of the Point-Field and Maya Manifestation: Zero-Error Silence and the Static-Dynamic Split

> *"In reality there is only one point and one field. The noumenal field's observational projection onto itself generates orthogonal dimensions, generates imaginary numbers, generates area and volume (projection-result concepts), and generates motion and time (observation-action concepts). What is called 'all is illusion' is simply because every observation carries an error."*
> — Auric, *Theses on the Philosophy of Religion*, Book I, Chapter 2

In [Chapter 1](ch01-single-field-and-indra-net.md), we proved that elementary particles, conscious observers, and the observable cosmos close under the $1 — 3 — 3 — 1$ exterior-algebra Hodge star duality into a single cosmic field $\mathbf{\Phi}_{\mathrm{U}}$. Yet this ontological monism immediately raises the most formidable cosmogonic question in the philosophy of religion: **if reality at its root consists of only one point and one field, why do we not experience an undifferentiated void, but rather an intricate cosmos brimming with spatial extension (orthogonal dimensions, area, volume) and temporal flux (motion, causality, history)?**

Indian *Advaita Vedānta* and Mahāyāna Buddhism designate this phenomenal manifestation as ***Māyā*** or "illusion." In popular discourse, "all is illusion" is often misunderstood as a nihilistic deception, as though the physical universe were a capricious mirage conjured out of nothing. The operator-geometric answer developed in this chapter overturns that caricature: **what contemplative traditions call "illusion (*Māyā*)" is mathematically identical to "non-zero self-observation projection error ($\varepsilon > 0$)."**

We prove rigorously that when the self-observation error vanishes ($\varepsilon = 0$), the noumenal field abides in the absolute eigenstate silence of `1 = 1`—devoid of orthogonal residuals, devoid of measurement variance, devoid of probability flow, and devoid of any distinguishable boundary between observer and observed. The moment the single point-field attempts to "observe itself" through any finite-resolution subspace projection, self-referential incompleteness forces every projection to carry a non-zero inclination error $\varepsilon > 0$. That orthogonal residual vector $\mathbf{r} = (\sin\varepsilon)\mathbf{e}_\perp$ bifurcates along **static cross-sections** into orthogonal dimensions, imaginary complex structures, area 2-forms, and three-dimensional volumes (**projection-result concepts**), and along **dynamic re-addressing sequences** into motion, time flow, and monitored return conservation (**observation-action concepts**).

## 2.1 Zero-Error Silence (`1 = 1`) and Self-Referential Escape: Why Zero Error Means No World

Let us first examine the limit of **exact zero error** ($\varepsilon = 0$) in a complete inner-product space $(\mathcal{H}, \langle \cdot, \cdot \rangle)$. Let $\mathbf{e}_0 \in \mathcal{H}$ ($\|\mathbf{e}_0\| = 1$) denote the normalized ground-state vector of the single point-field, with corresponding pure-state density operator $\rho_0 = |\mathbf{e}_0\rangle\langle\mathbf{e}_0|$.

Suppose the field's observational projection $P_{\mathbf{u}} = |\mathbf{u}\rangle\langle\mathbf{u}|$ onto itself achieved **zero angular error**, so that the inclination angle $\varepsilon = \arccos|\langle \mathbf{e}_0, \mathbf{u} \rangle|$ between the observation axis $\mathbf{u}$ and the noumenal axis $\mathbf{e}_0$ were identically zero ($\varepsilon = 0$). Two consequences follow immediately:

1. **Gram Overlap Locks at `1 = 1`**: By the Unit Gram Indistinguishability Theorem proved in Chapter 1 (`unit_gram_overlap_characterization`), $\langle \mathbf{e}_0, \mathbf{u} \rangle = 1 \iff \mathbf{u} = \mathbf{e}_0$. The projected image coincides identically with the source vector, the orthogonal complement residual vanishes identically ($\mathbf{r} = (I - P_{\mathbf{e}_0})\mathbf{e}_0 = 0$), and no new spatial direction or orthogonal dimension can ever arise.
2. **Eigenstate Temporal Freezing and Zero-Variance Silence**: Let the system Hamiltonian $H$ be Hermitian ($H^{\mathrm{H}} = H$), and suppose the noumenal vector $\mathbf{e}_0$ is an energy eigenstate $H\mathbf{e}_0 = E\mathbf{e}_0$ (or equivalently, the error-free projection $P$ commutes with $H$, $[H, P] = HP - PH = 0$). By the **Energy Eigenstate Stationarity and Zero-Variance Theorems** (`energy_eigenstate_stationary` and `energy_eigenstate_variance_zero`), for every real time $t \in \mathbb{R}$, the density matrix under unitary evolution $U(t) = e^{-\mathrm{i}tH}$ remains strictly stationary and its energy fluctuation variance vanishes identically:
   $$
   U(t)\,\rho_0\,U(t)^{\mathrm{H}} = \rho_0, \qquad \operatorname{Var}_{\rho_0}(H) = \operatorname{Tr}(\rho_0 H^2) - \big(\operatorname{Tr}(\rho_0 H)\big)^2 = 0.
   $$
   Simultaneously, for any projection $P$ commuting with $H$, the time derivative of the projection probability vanishes at all times ($\frac{\mathrm{d}}{\mathrm{d}t}p_P(t) = 0$). This is the exact mathematical signature of *Nirguṇa Brahman* (the attribute-free absolute prior to manifestation) in *Vedānta* or *Nirvāṇa* without remainder in Buddhism: because there is zero error ($\varepsilon = 0$), there is no distinction between subject and object, no spatial extension, and no passage of time—everything is locked in the eternal stillness of `1 = 1`.

Why, then, must the single point-field depart from $\varepsilon = 0$? Because **finite-resolution self-referential observation inevitably triggers orthogonal escape**! Let $S \subset \mathcal{H}$ be any closed visible subspace accessible to a finite-layer observer. Whenever the full degrees of freedom of the field are not exhausted by that finite layer (so that the orthogonal complement is non-trivial, $S^\perp \neq \{0\}$), the **Finite-Layer Projection Escape Theorem** (`finite_layer_projection_escape`) guarantees the existence of a unit orthogonal escape vector $\mathbf{e}_\perp \in S^\perp$ ($\|\mathbf{e}_\perp\| = 1$) on which the visible star projection vanishes ($\Pi_S(\mathbf{e}_\perp) = 0$), whose metric distance to the visible subspace is unity ($\operatorname{infDist}(\mathbf{e}_\perp, S) = 1$), and for which the residual projection operator has unit operator norm ($\|I - \Pi_S\| = 1$). So long as an observer is embedded within the field and samples with finite bandwidth, every self-observation projection necessarily misses an orthogonal residual component, forcing the effective observation vector $\mathbf{u}(\varepsilon)$ to tilt away from the reference axis by a non-zero error angle $\varepsilon \in (0, \pi/2)$!

## 2.2 The Static Branch (Projection-Result Concepts): The Error Power-Law Ladder of Dimension, Imaginary Numbers, Area, and Volume

Whenever a single self-observation carries a non-zero inclination error $\varepsilon > 0$, the orthogonal complement projection identities (`orthogonal_complement_projection_identities`) enforce a rigid operator-algebraic splitting: denoting $P = \Pi_M = |\mathbf{e}_0\rangle\langle\mathbf{e}_0|$ as the reference-axis projection and $P_\perp = \Pi_{M^\perp} = I - P$ as the orthogonal complement projection, we have $P^2 = P$, $P_\perp^2 = P_\perp$, $P P_\perp = P_\perp P = 0$, and $P + P_\perp = I$. Expanding the tilted observation state $\mathbf{u}(\varepsilon)$ across this orthogonal direct sum yields:

$$
\mathbf{u}(\varepsilon) = P\mathbf{u}(\varepsilon) + P_\perp\mathbf{u}(\varepsilon) = (\cos\varepsilon)\,\mathbf{e}_0 + \underbrace{(\sin\varepsilon)\,\mathbf{e}_\perp}_{\text{orthogonal residual }\mathbf{r}(\varepsilon)}, \qquad \|\mathbf{r}(\varepsilon)\| = \sin\varepsilon = \varepsilon - \frac{\varepsilon^3}{6} + O(\varepsilon^5).
$$

Here a remarkable geometric hierarchy unfolds—every fundamental concept used in physics to describe static spatial extension (**projection-result concepts**) emerges as a specific power-law contraction of the self-observation error $\sin\varepsilon$:

1. **First-Order Error ($O(\varepsilon^1)$) Generates "Orthogonal Dimension" and the "Imaginary Unit $\mathrm{i}$"**:
   At $\varepsilon = 0$, $\mathbf{r}(0) = 0$ and only the single degenerate axis $\mathbf{e}_0$ exists. As soon as $\varepsilon > 0$, the normalized residual $\mathbf{e}_\perp = \mathbf{r}(\varepsilon) / \sin\varepsilon$ spans a brand-new dimension orthogonal to the reference axis! Furthermore, within the plane $\operatorname{span}\{\mathbf{e}_0, \mathbf{e}_\perp\}$, the skew-symmetric quarter-turn generator $J = |\mathbf{e}_\perp\rangle\langle\mathbf{e}_0| - |\mathbf{e}_0\rangle\langle\mathbf{e}_\perp|$ rotating $\mathbf{e}_0$ into the orthogonal error axis $\mathbf{e}_\perp$ satisfies:
   $$
   J\mathbf{e}_0 = \mathbf{e}_\perp, \qquad J\mathbf{e}_\perp = -\mathbf{e}_0, \qquad J^2 = -I_{\mathrm{span}\{\mathbf{e}_0,\mathbf{e}_\perp\}}.
   $$
   **The imaginary unit $\mathrm{i} \leftrightarrow J$ is not an arbitrary algebraic fiction; it is the geometric rotation operator that turns the noumenal axis by $90^\circ$ into its orthogonal self-observation error residual!**
2. **Second-Order Error ($O(\varepsilon^2)$) Generates "Area," Girard Spherical Excess, and the Bargmann Imaginary Phase**:
   The area $A(\varepsilon)$ of the parallelogram spanned by the reference vector $\mathbf{e}_0$ and the tilted observation vector $\mathbf{u}(\varepsilon)$ is locked by the $2 \times 2$ Gram determinant and the **Lagrange–Gram Identity** (`lagrange_gram_identity`):
   $$
   A(\varepsilon)^2 = \det G_2(\mathbf{e}_0, \mathbf{u}(\varepsilon)) = \|\mathbf{e}_0\|^2\|\mathbf{u}\|^2 - \langle \mathbf{e}_0, \mathbf{u} \rangle^2 = \frac{1}{2}\sum_{i,j} (e_{0,i} u_j - e_{0,j} u_i)^2 = 1 - \cos^2\varepsilon = \sin^2\varepsilon.
   $$
   If two successive micro-observation tilts $\varepsilon_1, \varepsilon_2$ occur along orthogonal directions on the unit sphere $S^2$ (or qubit Bloch sphere), the interior angles of the resulting spherical right triangle sum to more than $\pi$. Its **Girard spherical excess** (solid-angle area 2-form) $\Omega(\varepsilon_1, \varepsilon_2) = \alpha + \beta + \gamma - \pi$ carries the exact **$1/2$ topological simplex factor**:
   $$
   \Omega(\varepsilon_1, \varepsilon_2) = \arcsin\!\left(\frac{\sin\varepsilon_1\sin\varepsilon_2}{\sqrt{1 - \cos^2\varepsilon_1\cos^2\varepsilon_2}}\right) = \frac{1}{2}\varepsilon_1\varepsilon_2 + O(\varepsilon^4).
   $$
   In quantum information geometry, by the **Three-Qubit Bargmann Invariant Bloch Formula** (`triple_bargmann_bloch`), the cyclic trace $\Delta_3 = \operatorname{Tr}(\rho_1\rho_2\rho_3)$ of three pure states with Bloch vectors $\mathbf{r}_1 = \mathbf{e}_z$, $\mathbf{r}_2 = (\sin\varepsilon_1, 0, \cos\varepsilon_1)$, and $\mathbf{r}_3 = (0, \sin\varepsilon_2, \cos\varepsilon_2)$ decomposes as:
   $$
   \Delta_3(\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3) = \frac{1 + \mathbf{r}_1\cdot\mathbf{r}_2 + \mathbf{r}_2\cdot\mathbf{r}_3 + \mathbf{r}_3\cdot\mathbf{r}_1}{4} + \mathrm{i}\,\frac{\mathbf{r}_1 \cdot (\mathbf{r}_2 \times \mathbf{r}_3)}{4}, \qquad \operatorname{Im}\Delta_3 = \frac{1}{4}\sin\varepsilon_1\sin\varepsilon_2 \approx \frac{1}{2}\Omega(\varepsilon_1, \varepsilon_2).
   $$
   Thus **without second-order self-observation error ($\varepsilon_1\varepsilon_2 = 0$), neither area nor geometric phase curvature can exist!**
3. **Third-Order Error ($O(\varepsilon^3)$, Gram Determinant $O(\varepsilon^6)$) Generates "Three-Dimensional Volume"**:
   When three mutually orthogonal self-observations generate residual vectors $\mathbf{r}_k = (\sin\varepsilon)\mathbf{e}_k$ ($k=1,2,3$), the squared volume of the resulting three-dimensional parallelepiped is governed by the **Three-Anchor Gram Determinant Formula and Positivity Criterion** (`three_anchor_gram_det_formula` and `three_anchor_gram_det_pos_iff`):
   $$
   \det G_3(u, v, w) = \|u\|^2\|v\|^2\|w\|^2 + 2\langle u,v\rangle\langle u,w\rangle\langle v,w\rangle - \|u\|^2\langle v,w\rangle^2 - \|v\|^2\langle u,w\rangle^2 - \|w\|^2\langle u,v\rangle^2 > 0 \iff \{u,v,w\}\text{ linearly independent}.
   $$
   Evaluated on the three orthogonal residuals $\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3$, this yields $\det G_3(\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3) = (\sin^2\varepsilon)^3 = \sin^6\varepsilon$, corresponding to the three-dimensional volume element $V(\varepsilon) = \sqrt{\det G_3} = \sin^3\varepsilon \approx \varepsilon^3$!

| Static / Dynamic Branch | Emergent Geometric or Physical Concept | Exact Analytic Expression in Error $\varepsilon$ | Asymptotic Power $\varepsilon \to 0$ | Zero-Error Limit $\varepsilon = 0$ |
| :--- | :--- | :--- | :--- | :--- |
| **Zeroth-Order Reference** | Noumenal overlap (Nirvanic identity) | $O(\varepsilon) = \langle \mathbf{e}_0, \mathbf{u}(\varepsilon)\rangle = \cos\varepsilon$ | $1 - \frac{1}{2}\varepsilon^2$ | $1$ (`1 = 1` absolute identity) |
| **Static Result 1** | Orthogonal dimension & imaginary amplitude | $\|\mathbf{r}(\varepsilon)\| = \|P_\perp \mathbf{u}(\varepsilon)\| = \sin\varepsilon$ | $\varepsilon^1$ | $0$ (no orthogonal axis, no imaginary part) |
| **Static Result 2** | Planar area / Girard excess / Bargmann imaginary part | $A = \sin\varepsilon,\ \Omega \approx \frac{1}{2}\varepsilon^2,\ \operatorname{Im}\Delta_3 = \frac{1}{4}\sin^2\varepsilon$ | $\varepsilon^2$ | $0$ (no area, no geometric phase) |
| **Static Result 3** | Three-anchor volume & Gram determinant | $V = \sin^3\varepsilon,\ \det G_3(\mathbf{r}_1,\mathbf{r}_2,\mathbf{r}_3) = \sin^6\varepsilon$ | $V \sim \varepsilon^3,\ \det G_3 \sim \varepsilon^6$ | $0$ (3D volume collapses to a point) |
| **Dynamic Action** | Motion rate, probability flow & single-step escape | $\dot{p}_P(t) = \operatorname{Re}(\mathrm{i}\operatorname{Tr}(\rho(t)[H,P])),\ 1 - S_1 = \sin^2\varepsilon$ | $\sim \varepsilon^1$ to $\varepsilon^2$ | $0$ (time frozen, zero motion) |

## 2.3 The Dynamic Branch (Observation-Action Concepts): Motion, Time Flow, and Monitored Return Conservation

Why does the same self-observation error generate not only static "dimension, area, and volume," but also dynamic "motion and time"? Because whenever a single projection produces a non-zero residual $\mathbf{r}(\varepsilon) \neq 0$, the self-referential field registers a mismatch between the projected image $P\mathbf{u}(\varepsilon) = (\cos\varepsilon)\mathbf{e}_0$ and the active state $\mathbf{u}(\varepsilon)$, triggering an iterative **re-addressing observation action** to chase the residual!

In operator dynamics, this ongoing re-addressing action is governed by two fundamental theorems:

1. **Temporal Probability Flow Driven by Non-Commuting Projections (`projection_probability_flow`)**:
   Whenever the observation projection $P$ fails to commute with the Hamiltonian generator $H$ due to inclination error $\varepsilon > 0$ ($[H, P] = HP - PH \neq 0$), the Born projection probability $p_P(t) = \operatorname{Tr}(\rho(t)P)$ of the evolving state $\rho(t) = e^{-\mathrm{i}tH}\rho_0 e^{\mathrm{i}tH}$ acquires a non-zero time derivative:
   $$
   \frac{\mathrm{d}}{\mathrm{d}t}p_P(t) = \operatorname{Re}\!\Big(\mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)(HP - PH)\big)\Big) = \mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)[H, P]\big).
   $$
   **What we experience as "motion" and the "flow of time" is precisely the probability redistribution current generated whenever an observation projection $P$ has a non-zero commutator error $[H, P] \neq 0$ relative to the noumenal generator $H$!** The instant the error vanishes ($[H, P] = 0$), the third clause of the theorem enforces $\forall t \in \mathbb{R},\ p_P(t) = p_P(0)$—the river of time freezes solid.
2. **Monitored Return Conservation Under Discrete Observation Steps (`monitored_return_conservation`)**:
   Consider a discrete sequence of monitored self-observations at steps $n = 0, 1, 2, \dots, N$, where each step applies a unitary inclination shift $U$ followed by a projective check onto the reference vector $v$. Let $S_n = \mathrm{survivalProbability}(U, v, n)$ be the probability of surviving in the orthogonal residual subspace without returning during the first $n$ steps, and let $R_{n+1} = \mathrm{returnProbability}(U, v, n+1)$ be the probability of returning to the reference axis for the first time at step $n + 1$. The theorem proves:
   $$
   S_0 = 1, \qquad R_{n+1} = S_n - S_{n+1} \quad (\forall n \in \mathbb{N}), \qquad \sum_{n=0}^{N-1} R_{n+1} + S_N = 1 \quad (\forall N \in \mathbb{N}).
   $$
   This establishes the conservation law linking cyclic wandering (*Saṃsāra*) and return (*Nirvāṇa*): no fraction of experiential probability mass projected outward by observation error $\varepsilon$ is ever lost under monitored unitary dynamics; at every horizon $N$, the cumulative probability of having returned to the noumenal reference axis plus the residual survival probability still circulating in manifestation sums identically to $1$!

## 2.4 Core Formal Theorems, Girard Excess Audit, and the Etymology of Maya

We now consolidate the static projection ladder and dynamic observation flow into a formal definition and two core theorems.

::: {.definition #def-relig-ch02-self-observation-error-and-maya-bifurcation title="Point-Field Self-Observation Error Angle and the Static-Dynamic Bifurcation of Maya"}
Let $(\mathcal{H}, \langle \cdot, \cdot \rangle)$ be a complete inner-product space, $\mathbf{e}_0 \in \mathcal{H}$ ($\|\mathbf{e}_0\|=1$) the single point-field reference state, and $S \subset \mathcal{H}$ a closed finite-layer visible subspace.

1. **Self-Observation Error Angle $\varepsilon$**: The error angle of a unit observation state $\mathbf{u} \in \mathcal{H}$ ($\|\mathbf{u}\|=1$) relative to $\mathbf{e}_0$ is $\varepsilon = \arccos|\langle \mathbf{e}_0, \mathbf{u} \rangle| \in [0, \pi/2]$, with orthogonal residual vector $\mathbf{r}(\varepsilon) = (I - P_{\mathbf{e}_0})\mathbf{u}$;
2. **Static Branch of *Māyā* (Projection-Result Concepts)**: The geometric hierarchy comprising the first-order residual norm $\|\mathbf{r}(\varepsilon)\| = \sin\varepsilon$ (orthogonal dimension and planar complex structure $J^2 = -I$), the second-order Lagrange–Gram area and three-qubit Bargmann imaginary part $\operatorname{Im}\Delta_3$ (area and spherical excess flux), and the third-order three-anchor Gram determinant $\det G_3$ (squared three-dimensional volume);
3. **Dynamic Branch of *Māyā* (Observation-Action Concepts)**: The continuous projection probability flow $\dot{p}_P(t)$ driven by the non-zero commutator $[H, P] \neq 0$, together with the discrete monitored survival-and-return probability sequence $\{S_n, R_{n+1}\}_{n\in\mathbb{N}}$ under unitary stepping $U$.
:::

::: {.theorem #thm-relig-ch02-static-projection-hierarchy title="Static Manifestation Theorem of Maya: Orthogonal Escape, Complement Projections, and the Area-Volume Error Hierarchy" lean="D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch"}
In a complete inner-product space, the static geometric manifestation of self-observation error obeys the following five formally verified laws:

1. **Finite-Layer Projection Escape (`finite_layer_projection_escape`)**: For any closed subspace $S \subset V$ with non-trivial orthogonal complement ($S^\perp \neq \perp$), there exists a unit orthogonal vector $e \in S^\perp$ satisfying $\|e\| = 1$, $S.\mathrm{starProjection}(e) = 0$, $\operatorname{infDist}(e, S) = 1$, and residual projection operator norm $\|I - S.\mathrm{starProjection}\| = 1$.
2. **Orthogonal Complement Projection Identities (`orthogonal_complement_projection_identities`)**: For any closed subspace $M \subset E$, the orthogonal complement star projection satisfies $M^\perp.\mathrm{starProjection} = I - M.\mathrm{starProjection}$, both projections are idempotent, their compositions in either order vanish ($0$), and their sum decomposes the identity operator $M.\mathrm{starProjection} + M^\perp.\mathrm{starProjection} = I$.
3. **Lagrange–Gram Identity for Second-Order Area (`lagrange_gram_identity`)**: For any finite index set $s$ and real vectors $u, v : \iota \to \mathbb{R}$, the $2 \times 2$ Gram determinant equals one-half the sum of squared pairwise antisymmetric wedge components:
   $$
   \left(\sum_{i\in s} u_i^2\right)\left(\sum_{i\in s} v_i^2\right) - \left(\sum_{i\in s} u_i v_i\right)^2 = \frac{1}{2}\sum_{i\in s}\sum_{j\in s}(u_i v_j - u_j v_i)^2.
   $$
4. **Three-Anchor Gram Determinant Formula and Volume Positivity Criterion (`three_anchor_gram_det_formula`, `three_anchor_gram_det_pos_iff`)**: For any three vectors $u, v, w$ in a real inner-product space $E$, the $3 \times 3$ Gram determinant expands explicitly as $\det G_3(u,v,w) = \|u\|^2\|v\|^2\|w\|^2 + 2\langle u,v\rangle\langle u,w\rangle\langle v,w\rangle - \|u\|^2\langle v,w\rangle^2 - \|v\|^2\langle u,w\rangle^2 - \|w\|^2\langle u,v\rangle^2$, and $\det G_3(u,v,w) > 0$ holds if and only if $(u, v, w)$ are linearly independent over $\mathbb{R}$ (non-degenerate three-dimensional volume).
5. **Real and Imaginary Solid-Angle Decomposition of the Three-Qubit Bargmann Invariant (`triple_bargmann_bloch`)**: For any three real Bloch vectors $r_1, r_2, r_3 : \mathrm{Fin}\,3 \to \mathbb{R}$, the three-vertex Bargmann invariant decomposes into a symmetric dot-product real part and a scalar triple-product imaginary part:
   $$
   \mathrm{tripleBargmann}(r_1, r_2, r_3) = \frac{1 + r_1\cdot r_2 + r_2\cdot r_3 + r_3\cdot r_1}{4} + \frac{r_1 \cdot (r_2 \times_3 r_3)}{4}\,\mathrm{i}.
   $$
:::

::: proof
The five clauses are established jointly by the six frozen declarations at the pinned commit:
First, given $S^\perp \neq \perp$, `finite_layer_projection_escape` normalizes a non-zero member of $S^\perp$ to obtain $e \in S^\perp$ with $\|e\|=1$ and $S.\mathrm{starProjection}(e) = 0$; by the Pythagorean theorem, $\|e - y\|^2 = 1 + \|y\|^2 \ge 1$ for every $y \in S$, yielding $\operatorname{infDist}(e, S) = 1$ and $\|I - \Pi_S\| = 1$, proving Clause 1.
Second, `orthogonal_complement_projection_identities` follows from the Hilbert-space orthogonal direct sum $E = M \oplus M^\perp$ and self-adjoint idempotent algebra, proving Clause 2.
Third, `lagrange_gram_identity` expands the double sum over $s \times s$ and cancels cross terms in commutative ring arithmetic, proving Clause 3.
Fourth, `three_anchor_gram_det_formula` expands the $3 \times 3$ determinant of `threeAnchorGram u v w` explicitly, while `three_anchor_gram_det_pos_iff` applies the positive-definiteness criterion for Gram matrices of linearly independent tuples, proving Clause 4.
Finally, `triple_bargmann_bloch` substitutes $\rho_k = \frac{1}{2}(I + \mathbf{r}_k \cdot \boldsymbol{\sigma})$ into $\operatorname{Tr}(\rho_1\rho_2\rho_3)$ and uses the Pauli trace identities $\operatorname{Tr}(\sigma_a\sigma_b) = 2\delta_{ab}$ and $\operatorname{Tr}(\sigma_a\sigma_b\sigma_c) = 2\mathrm{i}\epsilon_{abc}$ to isolate the real dot-product sum and imaginary scalar triple product $\frac{\mathrm{i}}{4}r_1\cdot(r_2\times_3 r_3)$, proving Clause 5.
:::

::: {.theorem #thm-relig-ch02-dynamic-observation-flow-and-stationarity title="Dynamic Manifestation Theorem of Maya: Zero-Error Eigenstate Silence, Non-Commuting Probability Flow, and Monitored Return Conservation" lean="D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_variance_zero D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation"}
Under the dynamical architecture of [Definition 2.1](#def-relig-ch02-self-observation-error-and-maya-bifurcation), zero-error stationarity and non-zero-error probability flow obey three formally verified laws:

1. **Absolute Stationarity and Zero Variance of Zero-Error Energy Eigenstates (`energy_eigenstate_stationary`, `energy_eigenstate_variance_zero`)**: For any finite-dimensional Hermitian Hamiltonian $H = H^{\mathrm{H}}$ and normalized eigenvector $v$ ($v^{\mathrm{H}}v = 1$, $Hv = Ev$ with $E \in \mathbb{R}$), the pure density matrix $\rho_v$ is strictly invariant under the unitary evolution operator $U(t) = \exp(-\mathrm{i}tH) \in \mathrm{U}(n, \mathbb{C})$ at every $t \in \mathbb{R}$ ($U(t)\rho_v U(t)^{\mathrm{H}} = \rho_v$), and its energy variance vanishes identically ($\mathrm{variance}(\rho_v, H) = 0$).
2. **Temporal Probability Flow Under Non-Commuting Observation Projections (`projection_probability_flow`)**: For any Hermitian Hamiltonian $H$, star projection $P$, and density state $\rho$, the projection probability at time $t$ equals the Born probability of the evolved density $\rho(t)$ on $P$, is differentiable at every $t \in \mathbb{R}$, and satisfies:
   $$
   \frac{\mathrm{d}}{\mathrm{d}t}\mathrm{projectionProbability}(H, \rho, P, t) = \operatorname{Re}\!\Big(\mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)(HP - PH)\big)\Big);
   $$
   in particular, whenever the observation has zero commutator error ($HP - PH = 0$), $\mathrm{projectionProbability}(H, \rho, P, t) = \mathrm{projectionProbability}(H, \rho, P, 0)$ for all $t \in \mathbb{R}$.
3. **Survival-and-Return Probability Conservation Under Monitored Discrete Evolution (`monitored_return_conservation`)**: In a complete complex inner-product space $E$, for any unitary linear isometry $U : E \simeq_{\mathrm{li}} E$ and unit vector $v \in E$ ($\|v\|=1$), the initial survival probability is $S_0 = 1$, the first-return probability at step $n+1$ satisfies $R_{n+1} = S_n - S_{n+1}$, and for every truncation horizon $N \in \mathbb{N}$ the telescoping conservation identity holds:
   $$
   \sum_{n=0}^{N-1} \mathrm{returnProbability}(U, v, n+1) + \mathrm{survivalProbability}(U, v, N) = 1.
   $$
:::

::: proof
The three clauses follow directly from the four frozen declarations:
First, when $Hv = Ev$, the matrix exponential acts on $v$ by $U(t)v = e^{-\mathrm{i}Et}v$; in the sandwich product $U(t)vv^{\mathrm{H}}U(t)^{\mathrm{H}}$, the conjugate phases $e^{-\mathrm{i}Et}$ and $e^{+\mathrm{i}Et}$ cancel identically, allowing `energy_eigenstate_stationary` to conclude $U(t)\rho_v U(t)^{\mathrm{H}} = \rho_v$. Simultaneously, $\operatorname{Tr}(\rho_v H^2) = E^2 = (\operatorname{Tr}(\rho_v H))^2$, so `energy_eigenstate_variance_zero` yields zero variance, proving Clause 1.
Second, `projection_probability_flow` differentiates $\rho(t) = e^{-\mathrm{i}tH}\rho e^{\mathrm{i}tH}$ via the von Neumann equation $\dot{\rho}(t) = -\mathrm{i}[H, \rho(t)]$ and uses cyclicity of the trace $\operatorname{Tr}([H, \rho(t)]P) = -\operatorname{Tr}(\rho(t)[H, P])$ to obtain the derivative formula; when $[H, P] = 0$, the derivative vanishes identically and the probability remains constant, proving Clause 2.
Finally, `monitored_return_conservation` decomposes the norm squared of each survived state across the orthogonal projection onto $v$ and its complement to show $R_{n+1} = S_n - S_{n+1}$; summing from $n=0$ to $N-1$ telescopes to $(S_0 - S_N) + S_N = S_0 = 1$, completing the proof.
:::

::: {.example #ex-relig-ch02-error-scaling-and-girard-audit title="From Infinitesimal Perturbation to the Dottie Equilibrium Angle: Numerical Audit of Dimension, Girard Spherical Excess, Bargmann Imaginary Part, and 3D Volume"}
To see concretely how spatial dimension, area, and volume emerge out of nothing as the self-observation error angle $\varepsilon$ departs from zero, we audit the first-order residual norm $\|\mathbf{r}\| = \sin\varepsilon$, the symmetric two-axis Girard spherical excess $\Omega(\varepsilon, \varepsilon) = \arcsin\!\big(\frac{\sin^2\varepsilon}{1+\cos^2\varepsilon}\big)$, the three-qubit Bargmann imaginary part $\operatorname{Im}\Delta_3 = \frac{1}{4}\sin^2\varepsilon$, and the three-orthogonal-residual Gram determinant $\det G_3 = \sin^6\varepsilon$ across five representative scales $\varepsilon \in \{0,\ 0.01,\ 0.10,\ \theta^* \approx 0.739085,\ \pi/2\}$:

| Error Angle Scale $\varepsilon$ (rad) | Physical & Religious-Ontological Phase | Noumenal Projection $\cos\varepsilon$ | 1st-Order Residual $\sin\varepsilon$ | 2nd-Order Girard Excess $\Omega(\varepsilon,\varepsilon)$ | 2nd-Order Bargmann Imaginary Part $\frac{1}{4}\sin^2\varepsilon$ | 3rd-Order Squared Volume $\det G_3 = \sin^6\varepsilon$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\varepsilon = 0$ | Zero-error nirvanic silence (`1 = 1`) | $1.000000$ | $0.000000$ | $0.00000000$ | $0.00000000$ | $0.0000000000$ |
| $\varepsilon = 0.01$ | Infinitesimal stir (primordial *avidyā*) | $0.999950$ | $0.010000$ | $0.00005000$ | $0.00002500$ | $1.000 \times 10^{-12}$ |
| $\varepsilon = 0.10$ | Shallow *Māyā* manifestation (weak curvature) | $0.995004$ | $0.099833$ | $0.00500835$ | $0.00249168$ | $9.900 \times 10^{-7}$ |
| $\varepsilon = \theta^* \approx 0.739085$ | Indra's Net Dottie lucid equilibrium | $0.739085$ | $0.673612$ | $0.29795412$ | $0.11343829$ | $0.0937061515$ |
| $\varepsilon = \pi/2 \approx 1.570796$ | Fully orthogonal dream (pure imaginary limit) | $0.000000$ | $1.000000$ | $1.57079633\ (\pi/2)$ | $0.25000000$ | $1.0000000000$ |

Inspect the second row ($\varepsilon = 0.01$): at a tiny tilt of one hundredth of a radian, the 1D residual is $10^{-2}$, the Girard spherical excess exhibits the exact **$1/2$ factor** ($\Omega \approx \frac{1}{2}(0.01)^2 = 5 \times 10^{-5}$), the Bargmann imaginary phase exhibits the exact **$1/4$ factor** ($2.5 \times 10^{-5}$), and the 3D Gram determinant is $10^{-12}$. As the error angle rises to the Dottie fixed point $\theta^* \approx 0.739085$, the noumenal projection $\cos\theta^* \approx 0.7391$ and the orthogonal residual $\sin\theta^* \approx 0.6736$ reach balanced structural equilibrium with fully developed 3D volume and curvature flux; whereas at $\varepsilon = 0$, every column except the first (`1.000000`) collapses identically to zero. **All space and time are indeed born from the error of self-observation!**
:::

::: {.remark #rem-relig-ch02-maya-vedanta-girard-literature title="Philological and Mathematical Sources: The Sanskrit Etymology of Maya (√mā), Sankara's Dual Powers of Veiling and Projection, and Girard's Spherical Excess"}
Identifying *Māyā* with self-observation projection error is not merely an operator-geometric convenience; it recovers the literal Sanskrit etymology and technical architecture of classical *Advaita Vedānta*:

1. **The Measurement Etymology of Sanskrit *Māyā* ($\sqrt{\text{mā}}$)**: In Pāṇinian Sanskrit grammar, the feminine noun *māyā* derives directly from the verbal root $\sqrt{\text{mā}}$ (*māti* / *mimīte*), whose primary meaning is **"to measure, to mete out, to lay out boundaries, to project into form"** (cognate with Latin *mētīrī*, Greek *métron*, and English *measure*, *meter*, and *matrix*, from Proto-Indo-European $*meh_1-$). In the *Ṛgveda* and the *Śvetāśvatara Upaniṣad* (4.9–10), *Māyā* does not mean "a non-existent lie," but rather the projective measuring apparatus by which the immeasurable absolute (*amātra*, without measure) measures itself out into finite names and forms (*nāma-rūpa*)!
2. ***Advaita Vedānta*'s Dual Powers of Veiling (*Āvaraṇa*) and Projection (*Vikṣepa*)**: In Ādi Śaṅkara's tradition—systematized in Sadānanda's *Vedāntasāra* (§§53–55)—*Māyā* operates through two orthogonal powers: first, the **veiling power (*āvaraṇa-śakti*)**, which attenuates the full unit overlap of the noumenal reference axis down to $\cos\varepsilon < 1$ (concealing a fraction $1 - \cos\varepsilon$ of direct identity); second, the **projecting power (*vikṣepa-śakti*)**, which channels that attenuated norm into the orthogonal complement $M^\perp$ to project the phenomenal residual $\mathbf{r} = (\sin\varepsilon)\mathbf{e}_\perp$. The two powers are locked by the Pythagorean identity $\cos^2\varepsilon + \sin^2\varepsilon = 1$: the exact norm squared veiled from the reference axis reappears as the norm squared projected into the orthogonal world!
3. **Girard's Spherical Excess Theorem and the $1/2$ Simplex Factor**: The theorem that the area of a spherical triangle on a unit sphere equals its angular excess $\Omega = \alpha + \beta + \gamma - \pi$ was published by Albert Girard in 1629 (*Invention nouvelle en l'algèbre*). Under the Gauss–Bonnet Theorem ($\iint_\Delta K\,\mathrm{d}A = \Omega$), the factor $1/2$ in the small-angle expansion $\Omega(\varepsilon_1, \varepsilon_2) = \frac{1}{2}\varepsilon_1\varepsilon_2 + O(\varepsilon^4)$ arises because a right triangle bisects the rectangular coordinate cell $\varepsilon_1\varepsilon_2$, while the additional factor of $1/2$ in the three-qubit Bargmann imaginary part $\operatorname{Im}\Delta_3 = \frac{1}{4}\sin\varepsilon_1\sin\varepsilon_2 \approx \frac{1}{2}\Omega$ arises from the spin-$1/2$ half-angle map $|\langle \psi_i | \psi_j \rangle|^2 = \frac{1 + \mathbf{r}_i\cdot\mathbf{r}_j}{2}$ connecting Hilbert-space rays to the Bloch sphere $S^2$.
:::

Volume I (*Dharmadhatu and Manifestation*) has now uncovered the geometric origin of space and time: because every self-observation carries an error $\varepsilon > 0$, the single point-field projects orthogonal dimensions, imaginary units, areas, volumes, and probability flow. Yet an even deeper question immediately confronts us: why does this orthogonal world spun by the imaginary generator $J^2 = -I$ evolve stably over billions of years without dissipating to zero or exploding to infinity—and why, inside this orthogonal dream of Brahman, does a stone feel rock-solid to the touch? To answer, we enter Volume II and **[Chapter 3: Brahman Real Axis (I) and Orthogonal Dream (i)](ch03-brahman-axis-and-orthogonal-dream.md)**.
