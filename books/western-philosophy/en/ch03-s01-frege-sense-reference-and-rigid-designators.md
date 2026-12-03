# 3.1 Frege's Sense and Reference, Kripkean Rigid Designators, and Cross-World Tracking

In the introduction to [Chapter 3](ch03-language-reference-and-interpretation.md), we saw how Gottlob Frege's *Uber Sinn und Bedeutung* ("On Sense and Reference," 1892) used the astronomical discovery "Hesperus is Phosphorus" to draw a foundational distinction between the **reference** (*Bedeutung*, the extra-linguistic object designated) and the **sense** (*Sinn*, the mode of presentation or informational perspective through which that referent is given) of a linguistic expression. While this distinction inaugurated modern analytic philosophy of language, it also ignited a century-long debate over the mechanics of reference:

1. **Fregean sense and plural identity criteria**: If a "mode of presentation" is modeled as a readout projection $q : X \to C$ from an underlying carrier of states or particulars $X$ into a conceptual codomain $C$, when do two distinct modes of presentation ($q_1, q_2$) induce conflicting identity judgments on the very same pair of entities? And when a linguistic readout merges two states that differ in an underlying phenomenon, can any purely intra-linguistic postprocessing recover the lost distinction?
2. **Russellian definite descriptions and local-to-global naming atlases**: In *On Denoting* (1905), Bertrand Russell rejected the reification of shadowy Fregean senses for complex singular terms, analyzing definite descriptions of the form "the unique object satisfying property family $\{q_i\}$" into a quantified conjunction of **existence** and **uniqueness**. In refinement geometry, this translates into a sharp structural question: under what necessary and sufficient conditions does a compatible tower of descriptive readouts—a **naming atlas**—establish an exact bijection between underlying states and compatible coordinate threads?
3. **Kripkean rigid designators, discrete naming discontinuities, and historical path lifting**: In *Naming and Necessity* (1972), Saul Kripke mounted a decisive critique of the Frege–Russell cluster-descriptivist theory of proper names. Kripke argued that proper names (such as "Aristotle" or "Venus") are not abbreviations for qualitative descriptions, but **rigid designators** that track the exact same individual across counterfactual histories and possible worlds, anchored by an **initial baptism** and transmitted along a **causal-historical chain**. Geometrically, why can no continuous qualitative snapshot selector serve as a global naming map over a connected or double-covered deformation space? And how does **continuous path lifting** over a history uniquely lock onto the referent once an initial baptismal anchor is fixed?
4. **Cross-context semantic drift and target-relative bi-interpretation**: When terms migrate across scientific communities or historical epochs (Hilary Putnam, 1975; W. V. O. Quine, 1960), how does deterministic translation postprocessing monotonically expand defect pairs and increase conditional target entropy? Conversely, when two conceptual schemes are neither injective nor surjective onto one another, how can **target-relative bi-interpretation** still transport answerability losslessly for a designated family of core philosophical or scientific questions?

This section formalizes all four themes as machine-checked theorems in concept dynamics and illustrates them through finite coordinate atlases and circle double-cover monodromy calculations.

## 3.1.1 Formal Definitions of Sense-Induced Identity, Naming Atlases, History Lifts, and Bi-Interpretation

We begin by defining plural sense-relative identity, compatible coordinate threads in a refinement tower, covering history lifts, and target-relative bi-interpretation.

::: {.definition #def-wp-ch03-s01-sense-atlas-and-history-lift title="Sense-Induced Identity, Compatible Naming Atlases, History Path Lifts, and Target-Relative Bi-Interpretation"}
Let $X$ be an underlying carrier type of states or particulars.

1. **Sense-induced identity theories and linguistic postprocessing**: Given a concept readout (mode of presentation / sense) $q : X \to C$, the **concept-relative identity relation** induced by $q$ is $(x \sim_q y) :\Longleftrightarrow q(x) = q(y)$. A pair of states $(x, y) \in X \times X$ is a **missing distinction** of a linguistic readout $\mathrm{language} : X \to L$ relative to a phenomenon readout $\mathrm{phenomenon} : X \to P$ if $\mathrm{language}(x) = \mathrm{language}(y)$ while $\mathrm{phenomenon}(x) \neq \mathrm{phenomenon}(y)$. For any map $\mathrm{postprocess} : L \to \mathrm{Output}$, the composite $\mathrm{postprocess} \circ \mathrm{language}$ is called a **language-only postprocessing**.
2. **Compatible naming atlases and coordinate threads**: Let $\{C_n\}_{n \in \mathbb{N}}$ be a tower of readout spaces equipped with coarsening projections $\pi_n : C_{n+1} \to C_n$. A family of readouts $q_n : X \to C_n$ satisfying $\forall n, x,\ \pi_n(q_{n+1}(x)) = q_n(x)$ is called a **compatible naming atlas**. A **compatible coordinate thread** is a sequence $t = (t_n)_{n \in \mathbb{N}} \in \prod_{n \in \mathbb{N}} C_n$ satisfying $\forall n,\ \pi_n(t_{n+1}) = t_n$; the canonical atlas map $\Phi : X \to \mathrm{Threads}$ sends each state $x \in X$ to its readout thread $(q_n(x))_{n \in \mathbb{N}}$.
3. **Discrete naming maps, double-cover history lifts, and historical isomorphism**:

   - Equipping a name carrier $N$ with the discrete topology, a map $f : X \to N$ from a connected topological space $X$ into $N$ is called a **discrete naming map**;
   - Under the squaring covering map $p : S^1 \to S^1$ ($z \mapsto z^2$) on the unit circle $S^1 \subset \mathbb{C}$, given a continuous base trajectory $\gamma : [0,1] \to S^1$ and an initial baptismal anchor $z_0 \in S^1$ over its start ($p(z_0) = \gamma(0)$), a continuous path $\tilde{\gamma} : [0,1] \to S^1$ satisfying $\tilde{\gamma}(0) = z_0$ and $p \circ \tilde{\gamma} = \gamma$ is called a **causal-historical lifted trajectory**;
   - A **historical isomorphism** between two history structures $\mathcal{H}_1, \mathcal{H}_2$ is a bijection preserving the event archive, current events, and selected events, whereas the intrinsic baptismal code carried by an event is denoted $\mathrm{richCode}$.

4. **Translation loss monotonicity and target-relative bi-interpretation**:

   - On a finite state space $X$ with a normalized nonnegative mass distribution $w$, the **defect set** of a readout $q : X \to C$ for a target $T : X \to Y$ is $\mathrm{Defect}(q, T) := \{(x, x') \mid q(x) = q(x') \land T(x) \neq T(x')\}$, and the conditional Shannon entropy of $T$ given $q$ is denoted $H(T \mid q)$;
   - Given forward and backward translation maps $f : X \to Y$ and $g : Y \to X$, the pair $(f, g)$ forms a **target-relative bi-interpretation** for designated target families $\mathcal{T}_X$ on $X$ and $\mathcal{T}_Y$ on $Y$ if every source target $T \in \mathcal{T}_X$ is preserved by the source round trip ($T \circ (g \circ f) = T$) and every target-side target $S \in \mathcal{T}_Y$ is preserved by the target round trip ($S \circ (f \circ g) = S$).
:::

## 3.1.2 Plural Sense Judgments, Russellian Atlas Exactness, and the Limits of Linguistic Postprocessing

Our first theorem bundle formalizes Frege's divergence of identity judgments across distinct modes of presentation, the impossibility of recovering a missed phenomenal distinction by purely intra-linguistic postprocessing, and the Russellian existence-and-uniqueness characterization of an exact naming atlas.

::: {.theorem #thm-wp-ch03-s01-sense-identity-and-atlas-exactness title="Plural Sense Identity Disagreement, Linguistic Postprocessing Obstruction, and Local-Global Atlas Exactness" lean="D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction D5/S3/ConceptDynamics/RefinementGeometry/LocalGlobalAtlasExactness.local_global_atlas_exactness"}
For sense readouts, language-only postprocessing, and compatible naming atlases, the following three theorems hold:

1. **Disagreement of plural identity theories across modes of presentation** (`identity_theories_can_disagree_on_distinct_propositions`): On the two-state carrier $\mathrm{Bool}$, there exist two distinct concept readouts (modes of presentation) $q_{\mathrm{coarse}}, q_{\mathrm{fine}} : \mathrm{Bool} \to \mathrm{Bool}$ such that on the distinct pair $(\mathrm{false}, \mathrm{true})$, $q_{\mathrm{coarse}}$ judges the two states identical ($q_{\mathrm{coarse}}(\mathrm{false}) = q_{\mathrm{coarse}}(\mathrm{true})$) whereas $q_{\mathrm{fine}}$ separates them ($q_{\mathrm{fine}}(\mathrm{false}) \neq q_{\mathrm{fine}}(\mathrm{true})$).
2. **Obstruction to recovering missing distinctions by language-only postprocessing** (`language_postprocessing_preserves_missing_distinction`): Whenever a pair of states $x, y \in X$ witnesses a missing distinction of $\mathrm{language}$ relative to $\mathrm{phenomenon}$ ($\mathrm{language}(x) = \mathrm{language}(y) \land \mathrm{phenomenon}(x) \neq \mathrm{phenomenon}(y)$), **every** postprocessing map $\mathrm{postprocess} : \mathrm{Language} \to \mathrm{Output}$ continues to identify them:

   $$
   (\mathrm{postprocess} \circ \mathrm{language})(x) = (\mathrm{postprocess} \circ \mathrm{language})(y).
   $$

3. **Russellian existence-and-uniqueness criterion for local-to-global atlas exactness** (`local_global_atlas_exactness`): For any compatible tower of readouts $\{q_n : X \to C_n\}_{n \in \mathbb{N}}$, the canonical atlas map $\Phi : X \to \mathrm{Threads}$ from states to compatible coordinate threads is bijective if and only if both of the following Russellian conditions hold:
   - **Uniqueness (Joint Separation)**: Equal coordinate threads imply equal underlying states ($\forall x, y \in X,\ \Phi(x) = \Phi(y) \implies x = y$);
   - **Existence (Thread Realization)**: Every compatible coordinate thread is realized by at least one actual state ($\forall t \in \mathrm{Threads},\ \exists x \in X,\ \Phi(x) = t$).

   Moreover, two explicit readout towers on $\mathrm{Bool}$ witness the logical independence of the two conditions: thread realization does not imply joint separation, and joint separation does not imply thread realization.
:::

::: {.proof}
Clause (1) takes the constant readout $q_{\mathrm{coarse}}(b) = \mathrm{false}$ and the identity readout $q_{\mathrm{fine}}(b) = b$ on $\mathrm{Bool}$, verifying directly that the former equates $\mathrm{false}$ and $\mathrm{true}$ while the latter separates them. Clause (2) follows by congruence of function application from $\mathrm{language}(x) = \mathrm{language}(y)$. Clause (3) unfolds $\mathrm{Bijective}(\Phi)$ into injectivity (joint separation) and surjectivity (thread realization), and witnesses their mutual independence on $\mathrm{Bool}$ via a constant singleton tower (surjective onto its single thread but non-injective) and an embedding into a larger codomain tower (injective on $\mathrm{Bool}$ but leaving an extra compatible thread unrealized).
:::

Theorem [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness], clause (2) explains why purely analytical dictionary redefinitions cannot cure an empirical blind spot: once a linguistic readout collapses two distinct phenomena into the same fiber, every downstream function of that readout inherits the collapse. Clause (3) generalizes Russell's 1905 theory of definite descriptions $(\iota x)\,\varphi(x)$ to infinite hierarchical atlases: for a cluster of descriptive coordinates to proxy uniquely for genuine entities, it must neither merge distinct particulars into a single coordinate thread (failing uniqueness) nor allow locally consistent coordinate threads that correspond to no existing entity (failing existence, like Russell's "the present King of France").

## 3.1.3 Kripkean Rigid Designators, Deformation Spaces, and Causal-Historical Path Lifting

Why did Kripke insist that proper names cannot be reduced to qualitative snapshot selectors, requiring instead an initial baptismal anchor and a continuous causal-historical chain? Suppose an object evolves across a connected parameter space of times or counterfactual deformations. What happens if we attempt to assign discrete names continuously from qualitative snapshots alone, especially when the qualitative projection is non-injective (such as a symmetric double cover)? Our second theorem bundle provides the topological and historical answer.

::: {.theorem #thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity title="Discrete Naming Discontinuity, Circle Double-Cover History Lifting, and Historical Code Separation" lean="D5/S3/ConceptDynamics/Topology/ConnectedDiscreteNamingDiscontinuity.connected_discrete_naming_discontinuity D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/ConceptDynamics/Spacetime/HistoricalEquivalence.historical_iso_is_not_code_equality"}
For discrete naming over connected spaces, covering history lifts, and historical isomorphisms, the following three theorems hold:

1. **Constancy or discontinuity of discrete naming on a connected space** (`connected_discrete_naming_discontinuity`): Every continuous map from a connected topological space $X$ into a discrete naming space $N$ is constant; equivalently, if a naming map $f : X \to N$ assigns distinct names to two source points ($\exists x, y \in X,\ f(x) \neq f(y)$), then $f$ is necessarily discontinuous across a naming boundary.
2. **Unique causal-historical path lifting versus nonexistence of a global snapshot selector on the circle double cover** (`circle_double_cover_history_lift`): Under the squaring covering map $p : S^1 \to S^1$ ($z \mapsto z^2$):
   - **No continuous global snapshot selector**: There exists no continuous global section $s : S^1 \to S^1$ satisfying $p \circ s = \mathrm{id}_{S^1}$ (no continuous rule can pick out a unique individual across the entire base space from the current qualitative snapshot alone);
   - **Unique historical path lift from a baptismal anchor**: For every continuous base trajectory $\gamma : [0,1] \to S^1$ and every initial baptismal anchor $z_0 \in S^1$ satisfying $p(z_0) = \gamma(0)$, there exists a **unique** continuous lifted trajectory $\tilde{\gamma} : [0,1] \to S^1$ satisfying $\tilde{\gamma}(0) = z_0$ and $p \circ \tilde{\gamma} = \gamma$;
   - **Monodromy sheet exchange**: When the base path $\gamma$ traverses one positive full turn around $S^1$ starting and ending at $\gamma(0) = \gamma(1) = 1$, the unique continuous historical lift starting at $z_0 = 1$ terminates at the opposite sheet $\tilde{\gamma}(1) = -1 \neq 1$.
3. **Separation of historical isomorphism from underlying baptismal code equality** (`historical_iso_is_not_code_equality`): For every dimension parameter $d$, the singleton histories generated by event codes $\mathrm{natCode}(0)$ and $\mathrm{natCode}(1)$ are historically isomorphic—Via a bijection transporting the archive, current events, and selected events—even though their underlying $\mathrm{richCode}$ values are strictly unequal.
:::

::: {.proof}
Clause (1) uses the fact that singletons in a discrete space are clopen: if $f$ were continuous, the preimage $f^{-1}(\{f(x)\})$ would be a nonempty clopen subset of the connected space $X$ and hence equal to $X$. Clause (2) applies unique path lifting for the covering map $p(z) = z^2$: lifting the unit-speed base loop $\gamma(t) = e^{2\pi i t}$ from $z_0 = 1$ yields the unique continuous path $\tilde{\gamma}(t) = e^{\pi i t}$, which evaluates at $t = 1$ to $e^{\pi i} = -1$; if a continuous global section $s : S^1 \to S^1$ existed, $s \circ \gamma$ would be a continuous lift starting at $s(1)$ and ending at $s(1)$, contradicting the monodromy shift to $-s(1)$. Clause (3) constructs the explicit bijection between the two singleton history records and verifies that their `richCode` projections differ.
:::

Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity], clauses (2) and (3) give an exact geometric realization of Kripke's anti-descriptivist argument. In the double cover $p(z) = z^2$, a point $w \in S^1$ in the base space represents the complete **unlabeled qualitative snapshot** of a symmetric two-object configuration, while the two points in the fiber $p^{-1}(w) = \{+z, -z\}$ are the two numerically distinct individuals sharing that qualitative profile (analogous to Kripke's qualitative twins or Putnam's Twin Earth counterparts). Because no continuous global section $s : S^1 \to S^1$ exists, any purely qualitative description cluster fails globally. By contrast, once an initial baptism fixes the referent $z_0 = +1$ at $t = 0$, the unique lifted path $\tilde{\gamma}$ tracks that exact individual rigidly along its continuous history—even after a full half-rotation of the pair returns the base qualitative snapshot to $w(1) = w(0) = 1$ while swapping the actual individuals ($+1 \mapsto -1$)!

::: {.viz src="naming-loop" preset="monodromy" height="500"}
**The appearance goes once round, and the two names swap sides.** A point $z$ of the covering circle goes by $z \mapsto z^2$ to the appearance $w(t) = e^{2\pi i t}$ on the base circle; at $t = 0$ the individual at $+1$ is named Alpha and the one at $-1$ Beta. At each small step the page takes, of the two square roots of $w$, the one nearer the last point, so Alpha's history makes only half a turn: at $t = 1$ the appearance is back at $1$, yet Alpha is at $-1$ and Beta at $+1$. This is the monodromy of clause (2) of Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity].
:::

## 3.1.4 Monotone Translation Drift and Target-Relative Bi-Interpretation

When names and observational reports are translated across communities or conceptual schemes, deterministic coarse-graining monotonically increases conditional uncertainty, yet designated target questions can remain losslessly translatable without requiring a global bijection.

::: {.theorem #thm-wp-ch03-s01-translation-drift-and-biinterpretation title="Monotonicity of Translation Loss and Target-Relative Bi-Interpretation Transport" lean="D5/S3/ConceptDynamics/Communication/TranslationLossMonotonicity.translation_loss_monotone D5/S3/ConceptDynamics/Transport/TargetRelativeBiinterpretation.target_relative_biinterpretation_transports_answerability"}
For deterministic translation postprocessing and cross-framework bi-interpretation, the following two theorems hold:

1. **Defect preservation and conditional-entropy monotonicity under translation postprocessing** (`translation_loss_monotone`): On a finite state space equipped with a normalized nonnegative state mass, for any readout $q : X \to C$, target $T : X \to Y$, and deterministic postprocessing map $f : C \to C'$:
   - Every pair of states merged by $q$ and separated by $T$ remains a defect pair under $f \circ q$: $\mathrm{Defect}(q, T) \subseteq \mathrm{Defect}(f \circ q, T)$;
   - Deterministic postprocessing weakly increases the conditional entropy of the target given the readout: $H(T \mid q) \le H(T \mid f \circ q)$.
2. **Transport of answerability via target-relative bi-interpretation** (`target_relative_biinterpretation_transports_answerability`): Let $f : X \to Y$ and $g : Y \to X$ be translations between state spaces that preserve a designated family of source targets $\mathcal{T}_X$ under the source round trip $g \circ f$ and a designated family of target-side targets $\mathcal{T}_Y$ under the target round trip $f \circ g$. Then:
   - Every designated source target $T \in \mathcal{T}_X$ factors through the forward translation $f$ ($T = (T \circ g) \circ f$);
   - Every designated target-side target $S \in \mathcal{T}_Y$ factors through the backward translation $g$ ($S = (S \circ f) \circ g$);
   - On $\mathrm{Bool} \times \mathrm{Bool}$, there exist non-bijective translations $f, g$ whose round trips $g \circ f$ and $f \circ g$ both differ from the identity map, yet both round trips preserve the first-coordinate target $\pi_1(b_1, b_2) = b_1$ without loss.
:::

::: {.proof}
In Clause (1), $q(x) = q(x') \implies f(q(x)) = f(q(x'))$ yields the defect inclusion immediately, and coarse-graining the conditioning partition applies Jensen's inequality (the data-processing inequality) to yield $H(T \mid q) \le H(T \mid f \circ q)$. In Clause (2), the hypothesis $T \circ (g \circ f) = T$ reassociates as $T = (T \circ g) \circ f$, providing the explicit decoder $d_T := T \circ g$; on $\mathrm{Bool} \times \mathrm{Bool}$, the projection translations $f(b_1, b_2) = (b_1, \mathrm{false})$ and $g(b_1, b_2) = (b_1, \mathrm{false})$ collapse the second coordinate (hence are neither injective nor surjective and have non-identity round trips) while preserving $\pi_1$ identically.
:::

## 3.1.5 Worked Examples: Independence of Russellian Atlas Conditions and Double-Cover Monodromy

We now verify by explicit hand calculation the independence of Russell's two atlas conditions in Theorem [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness], clause (3), and the monodromy path-lifting table in Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity], clause (2).

::: {.example #ex-wp-ch03-s01-atlas-threads-and-double-cover-lift title="Hand Calculation of the Russellian Naming-Atlas Independence Table and Circle Double-Cover Monodromy"}
**Calculation 1: Logical independence of Uniqueness (joint separation) and Existence (thread realization) on $X = \mathrm{Bool}$ (`local_global_atlas_exactness`).**
On $X = \{\mathrm{false}, \mathrm{true}\}$, consider three two-stage compatible readout towers $(q_0, q_1)$ where the bonding projection $\pi_0 : C_1 \to C_0$ is the identity map (so the space of compatible threads is $\mathrm{Threads} \cong C_0$):

| Atlas Model | Codomain $C_n$ | Readout Map $q_n(x)$ | Compatible Threads $\mathrm{Threads}$ | Uniqueness ($\Phi$ Injective) | Existence ($\Phi$ Surjective) | Russellian Diagnosis |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Atlas A (Coarse Tower)** | $\mathrm{Unit} = \{()\}$ | $q_n(\mathrm{false}) = ()$, $q_n(\mathrm{true}) = ()$ | $\{(( ), ( ), \dots)\}$ ($1$ thread) | **Fails** ($\mathrm{false}$ and $\mathrm{true}$ share one thread) | **Holds** (the unique thread is realized) | Under-specifying description ("exists but not unique") |
| **Atlas B (Padded Tower)** | $\mathrm{Fin}\,3 = \{0,1,2\}$ | $q_n(\mathrm{false}) = 0$, $q_n(\mathrm{true}) = 1$ | $\{(0,0,\dots), (1,1,\dots), (2,2,\dots)\}$ ($3$ threads) | **Holds** (distinct states have distinct threads) | **Fails** (thread $(2,2,\dots)$ is unrealized) | Empty description at $t=2$ ("unique where defined, but non-referring thread exists") |
| **Atlas C (Exact Tower)** | $\mathrm{Bool} = \{0,1\}$ | $q_n(x) = x$ | $\{(0,0,\dots), (1,1,\dots)\}$ ($2$ threads) | **Holds** | **Holds** | Exact naming atlas ($\Phi$ is bijective) |

**Calculation 2: Causal-historical path lifting versus static snapshot selection on the double cover $p(z) = z^2$ (`circle_double_cover_history_lift`).**
Suppose two qualitatively identical bodies revolve around a common center so that their unlabeled qualitative configuration at time $t \in [0,1]$ is recorded by the base point $w(t) = e^{2\pi i t} \in S^1$, while the individual positions live on the covering circle $z \in S^1$ with $p(z) = z^2 = w$. We compute the base snapshot and the two unique lifted trajectories $\tilde{\gamma}_+(t) = e^{\pi i t}$ (anchored at $z_0 = +1$) and $\tilde{\gamma}_-(t) = -e^{\pi i t}$ (anchored at $z_0 = -1$) across five time steps $t \in \{0, \tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}, 1\}$:

1. **$t = 0$ (Initial Baptism)**: The qualitative base state is $w(0) = e^0 = 1$, with fiber $p^{-1}(1) = \{+1, -1\}$. We baptize the object at $+1$ as "Alpha" ($\tilde{\gamma}_+(0) = +1$) and the object at $-1$ as "Beta" ($\tilde{\gamma}_-(0) = -1$).
2. **$t = \tfrac{1}{4}$**: The base configuration rotates to $w(\tfrac{1}{4}) = e^{i\pi/2} = i$. The unique continuous historical lifts track Alpha to $\tilde{\gamma}_+(\tfrac{1}{4}) = e^{i\pi/4} = \tfrac{\sqrt{2}}{2}(1 + i)$ and Beta to $\tilde{\gamma}_-(\tfrac{1}{4}) = -\tfrac{\sqrt{2}}{2}(1 + i)$.
3. **$t = \tfrac{1}{2}$**: The base configuration reaches $w(\tfrac{1}{2}) = e^{i\pi} = -1$. The lifted trajectories place Alpha at $\tilde{\gamma}_+(\tfrac{1}{2}) = i$ and Beta at $\tilde{\gamma}_-(\tfrac{1}{2}) = -i$.
4. **$t = 1$ (Full Qualitative Loop Completed)**: The qualitative base snapshot returns to $w(1) = e^{2\pi i} = 1 = w(0)$! Yet along the continuous historical paths, the two individuals have exchanged positions:

   $$
   \tilde{\gamma}_+(1) = e^{\pi i} = -1, \qquad \tilde{\gamma}_-(1) = -e^{\pi i} = +1.
   $$

Any purely qualitative snapshot selector $s : S^1 \to S^1$ that assigns referents from the current state $w$ alone must assign the exact same coordinate at $t = 1$ as at $t = 0$ (since $w(1) = w(0) = 1$), misidentifying Beta (now at $+1$) as Alpha! Only the Kripkean historical path lift $\tilde{\gamma}_+$ correctly tracks Alpha from $+1$ to $-1$ across the loop.

**Calculation 3: Non-bijective target-relative bi-interpretation on $\mathrm{Bool} \times \mathrm{Bool}$ (`target_relative_biinterpretation_transports_answerability`).**
Let both the source and target conceptual frameworks have state carrier $X = Y = \mathrm{Bool} \times \mathrm{Bool} = \{(0,0), (0,1), (1,0), (1,1)\}$. Define the forward translation $f : X \to Y$ and backward translation $g : Y \to X$ by projecting out the second coordinate:

$$
f(b_1, b_2) = (b_1, 0), \qquad g(b_1, b_2) = (b_1, 0).
$$

We check the global versus target-relative behavior of $(f, g)$ across all four states:

- **Failure of global bijectivity and round-trip identity**: At state $(1, 1)$, the round-trip composite yields $(g \circ f)(1, 1) = g(1, 0) = (1, 0) \neq (1, 1)$, so $g \circ f \neq \mathrm{id}_X$ and $f \circ g \neq \mathrm{id}_Y$. Both translations irreversibly discard the auxiliary second coordinate $b_2$.
- **Exact bi-interpretation for the primary target $\pi_1(b_1, b_2) = b_1$**: For the first-coordinate question $T = \pi_1$, every state $(b_1, b_2) \in \mathrm{Bool} \times \mathrm{Bool}$ satisfies:

  $$
  (\pi_1 \circ (g \circ f))(b_1, b_2) = \pi_1(b_1, 0) = b_1 = \pi_1(b_1, b_2).
  $$

Consequently, even though the two schemes are not globally isomorphic, every question factoring through $\pi_1$ is transported losslessly across the translation boundary via the explicit decoder $d_T = \pi_1 \circ g$.
:::

::: {.viz src="naming-loop" preset="snapshot" height="500"}
**The snapshot rule of Calculation 2 picks the wrong individual at $t = 1$.** The rule takes, of the two square roots of $w$, the one whose angle lies in $[0^\circ, 180^\circ)$ and calls it Alpha. For $t < 1$ it happens to follow Alpha's history; at $t = 1$ the appearance is as at $t = 0$, so it still points at $+1$, but Beta is there now. The band outside the covering circle shows the name the rule gives each point, and the ticks on the band mark where it jumps.
:::

These jumps do not come from a badly placed cut. Clause (1) of Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity] says that a continuous map from the connected circle into a discrete set of names is constant, so every snapshot rule that uses both names must jump somewhere. Moving the cut to $180^\circ$ moves the jumps but does not remove them.

::: {.viz src="naming-loop" preset="namecut" height="500"}
**The cut at $180^\circ$: two names, two jumps.** The rule calls the points on the right half of the covering circle Alpha and those on the left half Beta, and it jumps at $90^\circ$ and $270^\circ$. When Alpha, followed through its history, crosses $90^\circ$, the rule starts calling Beta Alpha. This is clause (1) of Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity] on the covering circle: a naming that uses both names cannot be continuous everywhere.
:::

## 3.1.6 Philosophical History Coordinates and Formal Evidence Boundaries

::: {.remark #rem-wp-ch03-s01-frege-russell-kripke-quine-boundaries title="Synthesizing the Frege-Russell Descriptivist Tradition and Kripkean Historical Reference"}
The eight machine-checked theorems in this section establish the exact formal scope of descriptivism and causal-historical reference:

- **When descriptive atlases succeed**: Theorem [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness], clause (3) proves that whenever an observational refinement tower satisfies both joint separation and thread realization, a Russell–Carnap coordinate atlas reconstructs the state space up to canonical bijection.
- **Why rigid designation requires historical lifting**: Theorem [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity], clauses (2) and (3) show that in the presence of topological monodromy (symmetric double covers) or historically isomorphic event structures with distinct baptismal codes, purely qualitative snapshot functions cannot form a continuous global selector. Rigid cross-world or diachronic tracking requires an **initial baptismal anchor $z_0$ paired with a unique continuous history lift $\tilde{\gamma}$**.
- **Target-relative commensurability across schemes**: Answering Quinean indeterminacy and Kuhnian incommensurability, Theorem [@thm-wp-ch03-s01-translation-drift-and-biinterpretation], clause (2) demonstrates that two conceptual frameworks need not be globally isomorphic to communicate effectively: even when non-bijective translations incur conditional entropy loss on nuisance coordinates ($H(T \mid q) \le H(T \mid f \circ q)$), target-relative bi-interpretation guarantees lossless transport of answerability for every designated target question in $\mathcal{T}_X$ and $\mathcal{T}_Y$.
:::
