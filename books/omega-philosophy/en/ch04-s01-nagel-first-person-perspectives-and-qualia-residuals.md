# 4.1 Nagelian First-Person Perspectives, Phenomenal Supervenience Residuals, and the Explanatory Gap

In the [Chapter 4 introduction](ch04-spinor-spacetime-and-self-folding.md), we distinguished third-person public readouts $q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$ from first-person phenomenal readouts $q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$ on a cognitive state space $X$ and established the exclusive disjunction between phenomenal supervenience and philosophical zombie witnesses ([@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum]). Yet the central controversy in contemporary analytic philosophy of mind over **qualia** and the **explanatory gap** poses an even sharper structural question: **Why does a first-person subjective perspective continue to exhibit an irreducible "phenomenal residual" even after an observer has acquired an exhaustive third-person linguistic description and applied arbitrarily sophisticated deductive postprocessing to that description? And under what exact conditions does this residual remain causally inert, or conversely collapse to zero when adjoined with a new direct observation coordinate?**

In his classic 1974 essay *What Is It Like to Be a Bat?*, Thomas Nagel argued that no matter how thoroughly sonar physicists and neurobiologists map the objective functional mechanisms of bat echolocation, their descriptions are cast in centerless third-person public coordinates, whereas "what it is like to be a bat" is anchored to the bat's own first-person indexical perspective. In 1982, Frank Jackson sharpened this intuition into the celebrated **knowledge argument ("Mary's Room")**: Mary, a brilliant color scientist confined since birth to a black-and-white room, masters all third-person physical, optical, and neurophysiological truths about human color vision via black-and-white textbooks and monitors; yet when she steps outside her room and sees a ripe red tomato for the first time, she learns something genuinely new—"what it is like to see red." Joseph Levine (1983) termed this cognitive gulf between third-person functional descriptions and first-person qualitative experience the **explanatory gap**.

In this section, we deploy the **Phenomenal Supervenience Residual and Truthful Report Theorems**, the **Phenomenal Difference with Public Causal Inertia Theorem**, the **Separation Deficit Join Law**, and the **Language Postprocessing Obstruction Theorem** from formal concept dynamics to prove that Nagel's first-person perspective and Jackson's Mary's-room gap require no supernatural dualist substance whatsoever: they are the rigorous mathematical consequences of **topological separation deficits in partition observation topologies** and **kernel invariance under deterministic linguistic postprocessing**.

---

## 4.1.1 First-Person Phenomenal Readouts, Separation Deficits, and Linguistic Postprocessing

To formalize the exact topological relationship between "all public textbook knowledge available to Mary inside her black-and-white room" and "the direct chromatic experience she acquires upon stepping outside," we first define public coordinate joins, topological separation deficits, public causal inertia, and deterministic linguistic postprocessing operators.

Let $X$ be an inhabited state space (`[Nonempty X]`) representing complete configurations of a cognitive subject and its environment. Along third-person public channels, an investigator accesses one or more public coordinate readouts (such as a neural firing readout $q_1 : X \to C_1$ and an external acoustic or optical stimulus readout $q_2 : X \to C_2$), whose product join forms the current **combined public readout** $q_{\mathrm{pub}} := \operatorname{conceptJoin}(q_1, q_2) : X \to C_1 \times C_2$. Simultaneously, along the first-person introspective cross-section, the subject possesses a **phenomenal readout** $q_{\mathrm{phen}} : X \to P$.

Whenever two states $x, y \in X$ fall into the same public fiber ($q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$) while differing in their first-person qualitative value ($q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$), the pair $(x, y)$ forms a **phenomenal supervenience residual** relative to $q_{\mathrm{pub}}$. Topologically, the readout $q_{\mathrm{pub}}$ endows $X$ with the **partition observation topology** $\operatorname{partitionTopology}(q_{\mathrm{pub}})$; the collection of all state pairs $(x, y)$ that are separated by the phenomenal target $q_{\mathrm{phen}}$ yet remain topologically indistinguishable in $\operatorname{partitionTopology}(q_{\mathrm{pub}})$ constitutes the **separation deficit** $\operatorname{separationDeficit}(q_{\mathrm{pub}}, q_{\mathrm{phen}})$.

Furthermore, when Mary inside her black-and-white room performs logical deductions, mathematical derivations, or symbolic transformations on her textbook language readout $q_{\mathrm{lang}} : X \to L$, every deterministic computation she executes is a **language postprocessing map** $\operatorname{postprocess} : L \to O$, producing the composite readout $\operatorname{postprocess} \circ q_{\mathrm{lang}} : X \to O$.

::: {.definition #def-oph-ch04-s01-qualia-residual-and-separation-deficit title="Phenomenal Supervenience Residuals, Topological Separation Deficits, Public Causal Inertia, and Language Postprocessing"}

Let $X, C_1, C_2, P, L, O$ be types, and let $q_{\mathrm{phen}} : \operatorname{Concept} X P$ be a first-person phenomenal readout.

1. **Two-Coordinate Phenomenal Supervenience and Residual Witness (Supervenience & Residual Witness)**:

   - Given two third-person public coordinate readouts $q_1 : \operatorname{Concept} X C_1$ and $q_2 : \operatorname{Concept} X C_2$, the phenomenal readout $q_{\mathrm{phen}}$ **supervenes on the public join** $\operatorname{conceptJoin}(q_1, q_2)$ if $q_{\mathrm{phen}}$ factors through $\operatorname{conceptJoin}(q_1, q_2)$ ($\operatorname{Refines}\;q_{\mathrm{phen}}\;(\operatorname{conceptJoin}(q_1, q_2))$).
   - A pair of states $(x, y) \in X \times X$ is a **phenomenal supervenience residual (or zombie / inverted-spectrum witness)** relative to $(q_1, q_2)$ if $q_1(x) = q_1(y)$ and $q_2(x) = q_2(y)$ yet $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$.

2. **Public Causal Inertia (Public Causal Inertia)**:

   - In a model equipped with an allowed family of interventions $\mathcal{I} \subseteq (X \to X)$, a phenomenally distinct pair $(x, y)$ ($q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$) exhibits **public causal inertia** if for every allowed intervention $\iota \in \mathcal{I}$, the post-intervention public readouts remain identical: $q_{\mathrm{pub}}(\iota(x)) = q_{\mathrm{pub}}(\iota(y))$, so that no allowed intervention publicly separates them.

3. **Topological Separation Deficit and Candidate Coordinate Join (`separationDeficit` & Candidate Join)**:

   - The **separation deficit** of a current readout $q_{\mathrm{cur}} : \operatorname{Concept} X C$ relative to a target readout $q_{\mathrm{phen}} : \operatorname{Concept} X P$ is defined as:
     $$\operatorname{separationDeficit}(q_{\mathrm{cur}}, q_{\mathrm{phen}}) := \big\{(x, y) \in X \times X \;\big|\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y) \;\land\; \operatorname{TopologicallyIndistinguishable}_{\operatorname{partitionTopology}(q_{\mathrm{cur}})}(x, y)\big\}.$$
   - When the observer adjoins a new candidate perspective or sensory coordinate $q_{\mathrm{cand}} : \operatorname{Concept} X C'$, the updated readout is the product join $\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}})$.

4. **Deterministic Language Postprocessing (Deterministic Language Postprocessing)**:

   - Given a public language readout $q_{\mathrm{lang}} : \operatorname{Concept} X L$ and any postprocessing function $\operatorname{postprocess} : L \to O$, the induced **postprocessed readout** is the composition $\operatorname{postprocess} \circ q_{\mathrm{lang}} : X \to O$.

:::

---

## 4.1.2 Supervenience Residuals, Inverted-Spectrum Premise Failure, and Public Causal Inertia

Using [@def-oph-ch04-s01-qualia-residual-and-separation-deficit], we first establish the exact conditions under which public coordinates leave a phenomenal residual, when that residual vanishes, and what formal price must be paid by inverted-spectrum hypotheses and causally inert epiphenomenalism.

::: {.theorem #thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum title="Two-Coordinate Supervenience Residual Law, Inverted-Spectrum Premise Refutation, and Phenomenal Difference Under Public Causal Inertia" lean="D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.inverted_spectrum_requires_premise_failure D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.phenomenal_difference_with_public_inertia"}

In the phenomenal reporting, inverted-spectrum, and public causal activity modules of formal concept dynamics, the following three foundational theorems hold:

1. **Two-Coordinate Supervenience Dichotomy and Residual Elimination via Coordinate Upgrade** ([`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)): On any inhabited state type $X$, a first-person phenomenal readout $q_{\mathrm{phen}}$ factors through the join of two public coordinates $\operatorname{conceptJoin}(q_1, q_2)$ if and only if no state pair agrees on $(q_1, q_2)$ while differing on $q_{\mathrm{phen}}$. Specialized to the binary Boolean state space $\operatorname{Bool}$ with identity phenomenal readout $q_{\mathrm{phen}} = \operatorname{id}_{\operatorname{Bool}}$:

   - When both public coordinates are constant readouts, the pair $(\mathtt{false}, \mathtt{true})$ forms an explicit phenomenal residual witness;
   - When the first public coordinate is upgraded to the injective identity readout $\operatorname{id}_{\operatorname{Bool}}$, the residual witness vanishes completely and phenomenal supervenience holds.

2. **Truthful-Report Agreement and Inverted-Spectrum Premise Refutation** ([`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement) and [`inverted_spectrum_requires_premise_failure`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.inverted_spectrum_requires_premise_failure)):

   - If the phenomenal readout $q_{\mathrm{phen}}$ is recoverable by a total function of the public readout $q_{\mathrm{pub}}$ ($q_{\mathrm{phen}} = r \circ q_{\mathrm{pub}}$), then any two states $x, y$ with $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ necessarily satisfy $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$;
   - Dually, any **inverted-spectrum witness pair** $(x, y)$ satisfying $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ and $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ directly refutes the universal premise that the phenomenal value is constant on every public fiber.

3. **Phenomenal Difference with Public Causal Inertia** ([`phenomenal_difference_with_public_inertia`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.phenomenal_difference_with_public_inertia)): On the binary state space $\operatorname{Bool}$ equipped with the identity phenomenal readout $\operatorname{id}_{\operatorname{Bool}}$, a constant joint public readout, and an allowed intervention set containing only the identity intervention $\{\operatorname{id}_{\operatorname{Bool}}\}$, the states $\mathtt{false}$ and $\mathtt{true}$ simultaneously satisfy four properties:

   - (i) **Genuine phenomenal difference**: $q_{\mathrm{phen}}(\mathtt{false}) \ne q_{\mathrm{phen}}(\mathtt{true})$;
   - (ii) **Failure of public determination**: they witness that $q_{\mathrm{phen}}$ does not factor through the public readout;
   - (iii) **Post-intervention public agreement**: they agree publicly after every allowed intervention;
   - (iv) **Absence of any publicly separating intervention**: no allowed intervention separates their public outputs (exhibiting complete public causal inertia).

:::

::: {.proof}

Clause (1) is proved in `PhenomenalSupervenience.lean`: on an inhabited carrier $X$, factorization of $q_{\mathrm{phen}}$ through $\operatorname{conceptJoin}(q_1, q_2)$ is equivalent to the kernel inclusion $\operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_1, q_2)) \le \operatorname{Setoid.ker}(q_{\mathrm{phen}})$, whose negation is the existence of a pair $(x, y)$ with $(q_1(x), q_2(x)) = (q_1(y), q_2(y))$ and $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$. On $X = \operatorname{Bool}$, two constant public coordinates leave $(\mathtt{false}, \mathtt{true})$ as an explicit witness, whereas setting $q_1 = \operatorname{id}_{\operatorname{Bool}}$ allows $\operatorname{Prod.fst} \circ \operatorname{conceptJoin}(q_1, q_2)$ to recover $q_{\mathrm{phen}} = \operatorname{id}_{\operatorname{Bool}}$ identically, eliminating all witnesses.

Clause (2) is proved in `TruthfulReportBlocksInvertedSpectrum.lean`: when $q_{\mathrm{phen}} = r \circ q_{\mathrm{pub}}$, applying $r$ to $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ yields $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$; conversely, any pair with $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ and $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ directly contradicts the universal fiber-constancy claim $\forall u, v,\; q_{\mathrm{pub}}(u) = q_{\mathrm{pub}}(v) \to q_{\mathrm{phen}}(u) = q_{\mathrm{phen}}(v)$.

Clause (3) is verified in `PublicCausalActivityCriterion.lean` on the explicit Boolean model: $q_{\mathrm{phen}}(\mathtt{false}) = \mathtt{false} \ne \mathtt{true} = q_{\mathrm{phen}}(\mathtt{true})$ gives (i); constancy of the public readout gives (ii); and because the sole allowed intervention $\operatorname{id}_{\operatorname{Bool}}$ fixes both states while the public readout is constant, public outputs agree after every allowed intervention (iii) and admit no publicly separating intervention (iv). The full proof is checked by the Lean kernel.

:::

---

## 4.1.3 The Separation Deficit Join Law, Coordinate Inadequacy, and Language Postprocessing Obstruction

We can now resolve the central epistemological puzzle of Mary's Room and Nagel's Bat: **Why can no amount of deductive reasoning or mathematical postprocessing over Mary's black-and-white textbooks ever shrink her separation deficit regarding the experience of seeing red? And what happens mathematically to her observation topology and separation deficit the moment she steps outside and adjoins the direct chromatic coordinate $q_{\mathrm{cand}}$?**

::: {.theorem #thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction title="Separation Deficit Join Law, Coordinate Inadequacy Topological Refinement Criterion, and Language Postprocessing Obstruction" lean="D5/S3/ConceptDynamics/ObservationTopology/ResidualSeparationTopology.separationDeficit_join_law D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction"}

In the residual separation topology, redundant coordinate topology, and language postprocessing obstruction modules of formal concept dynamics, the following three foundational theorems hold:

1. **Topological Separation Deficit Join Law** ([`separationDeficit_join_law`](lean:D5/S3/ConceptDynamics/ObservationTopology/ResidualSeparationTopology.separationDeficit_join_law)): For any current readout $q_{\mathrm{cur}} : \operatorname{Concept} X C$, target phenomenal readout $q_{\mathrm{phen}} : \operatorname{Concept} X P$, and adjoined candidate coordinate readout $q_{\mathrm{cand}} : \operatorname{Concept} X C'$, the separation deficit after adjoining $q_{\mathrm{cand}}$ consists **precisely of those old target-separating pairs in $\operatorname{separationDeficit}(q_{\mathrm{cur}}, q_{\mathrm{phen}})$ that the candidate coordinate $q_{\mathrm{cand}}$ still leaves topologically indistinguishable in its partition topology**:

   $$\operatorname{separationDeficit}\big(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}),\; q_{\mathrm{phen}}\big) = \big\{(x, y) \in \operatorname{separationDeficit}(q_{\mathrm{cur}}, q_{\mathrm{phen}}) \;\big|\; \operatorname{TopologicallyIndistinguishable}_{\operatorname{partitionTopology}(q_{\mathrm{cand}})}(x, y)\big\}.$$

2. **Coordinate Inadequacy and Strict Observation Topology Refinement Criterion** ([`coordinate_inadequate_iff_strict_join_refinement`](lean:D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement)): On any inhabited state space $X$ (`[Nonempty X]`), adjoining a candidate coordinate $q_{\mathrm{cand}}$ to a current readout $q_{\mathrm{cur}}$ strictly enlarges the partition observation topology if and only if the candidate coordinate cannot already be recovered from the current readout:

   $$\neg \operatorname{Refines}(q_{\mathrm{cand}},\; q_{\mathrm{cur}}) \iff \operatorname{StrictObservationRefinement}\big(\operatorname{partitionTopology}(q_{\mathrm{cur}}),\; \operatorname{partitionTopology}(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))\big).$$

3. **Language Postprocessing Preserves Every Missing Phenomenal Distinction** ([`language_postprocessing_preserves_missing_distinction`](lean:D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction)): Let $q_{\mathrm{lang}} : \operatorname{Concept} X L$ be a language readout and $q_{\mathrm{phen}} : \operatorname{Concept} X P$ a phenomenal readout. Whenever two states $x, y \in X$ share the same language readout while differing phenomenally ($q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y) \land q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$), **every** deterministic postprocessing map $\operatorname{postprocess} : L \to O$ assigns them identical outputs:

   $$\big(q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y) \;\land\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)\big) \implies \forall \operatorname{postprocess} : L \to O,\quad (\operatorname{postprocess} \circ q_{\mathrm{lang}})(x) = (\operatorname{postprocess} \circ q_{\mathrm{lang}})(y).$$

:::

::: {.proof}

Clause (1) is proved in `ResidualSeparationTopology.lean`: in a partition topology, topological indistinguishability of $(x, y)$ coincides with equality of readout values. Under $\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}})$, a pair $(x, y)$ is topologically indistinguishable if and only if $q_{\mathrm{cur}}(x) = q_{\mathrm{cur}}(y)$ and $q_{\mathrm{cand}}(x) = q_{\mathrm{cand}}(y)$—that is, $(x, y)$ is topologically indistinguishable in both $\operatorname{partitionTopology}(q_{\mathrm{cur}})$ and $\operatorname{partitionTopology}(q_{\mathrm{cand}})$. Intersecting with the target separation condition $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ yields the stated filtering law.

Clause (2) is proved in `RedundantCoordinateTopology.lean`: because $\operatorname{Refines}(q_{\mathrm{cur}}, \operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))$ always holds, $\operatorname{partitionTopology}(q_{\mathrm{cur}}) \subseteq \operatorname{partitionTopology}(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))$. This inclusion is strict if and only if reverse inclusion fails, which on an inhabited carrier is equivalent to $\neg \operatorname{Refines}(q_{\mathrm{cand}}, q_{\mathrm{cur}})$.

Clause (3) is proved in `LanguagePostprocessingObstruction.lean` by direct congruence (`congrArg`): applying any function $\operatorname{postprocess} : L \to O$ to both sides of the equality $q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y)$ immediately yields $\operatorname{postprocess}(q_{\mathrm{lang}}(x)) = \operatorname{postprocess}(q_{\mathrm{lang}}(y))$. The full proof is checked by the Lean kernel.

:::

Before she leaves the room, however many derivations Mary performs on her textbook readout, she only circles inside the same fibers of $q_{\mathrm{lang}}$.

::: {.viz src="qualia-fibers" preset="room" height="500"}
The four states of Mary's room: the two columns are the textbook readouts $q_{\mathrm{lang}} = \mathtt{0}$ and $\mathtt{1}$, cyan is the achromatic state $\mathtt{A}$ and magenta the red-seeing state $\mathtt{B}$. Mary derives for six rounds inside the room; every step is a function of the record so far, so the records of $w_0$ and $w_1$, and of $w_2$ and $w_3$, read alike symbol for symbol: the separation deficit stays at 4 ordered pairs and the partition topology keeps only $2^2 = 4$ open sets.
:::

---

## 4.1.4 Worked Hand Audit of Mary's Four-State Room: Postprocessing Invariance and Deficit Collapse

We now trace an explicit four-state hand calculation modeling Mary before and after she leaves her black-and-white room, auditing both the invariance of her separation deficit under deductive postprocessing and its collapse to zero when she adjoins the direct chromatic coordinate.

::: {.example #ex-oph-ch04-s01-mary-room-separation-deficit-audit title="Four-State Mary's Room Audit: Postprocessing Invariance Inside the Room and Separation-Deficit Collapse Upon Direct Chromatic Join"}

Let the cognitive configuration space consist of four states $X = \{w_0, w_1, w_2, w_3\}$ spanned by two binary dimensions:

- **Third-person textbook language readout** $q_{\mathrm{lang}} : X \to \{\mathtt{0}\text{ (darkness wavelength description)},\; \mathtt{1}\text{ (650nm red-light description)}\}$ with $q_{\mathrm{lang}}(w_0) = q_{\mathrm{lang}}(w_1) = \mathtt{0}$ and $q_{\mathrm{lang}}(w_2) = q_{\mathrm{lang}}(w_3) = \mathtt{1}$.
- **First-person chromatic sensory coordinate** $q_{\mathrm{chrom}} : X \to \{\mathtt{A}\text{ (achromatic room state)},\; \mathtt{B}\text{ (live red-seeing state)}\}$ with $q_{\mathrm{chrom}}(w_0) = q_{\mathrm{chrom}}(w_2) = \mathtt{A}$ and $q_{\mathrm{chrom}}(w_1) = q_{\mathrm{chrom}}(w_3) = \mathtt{B}$.
- **Full first-person phenomenal target** $q_{\mathrm{phen}} : X \to \{\mathtt{0}, \mathtt{1}\} \times \{\mathtt{A}, \mathtt{B}\}$ defined by $q_{\mathrm{phen}}(w) = (q_{\mathrm{lang}}(w), q_{\mathrm{chrom}}(w))$, which assigns distinct values to all four states.

1. **Stage I: Mary Inside the Black-and-White Room—Separation Deficit and Postprocessing Obstruction ([@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction], clauses (1) and (3))**: Before leaving the room, Mary possesses only the textbook language readout $q_{\mathrm{cur}} = q_{\mathrm{lang}}$. Its partition topology $\mathcal{T}_{\mathrm{lang}} = \operatorname{partitionTopology}(q_{\mathrm{lang}})$ is generated by the two fibers $F_{\mathtt{0}} = \{w_0, w_1\}$ and $F_{\mathtt{1}} = \{w_2, w_3\}$, yielding $2^2 = 4$ open sets: $\{\varnothing, \{w_0, w_1\}, \{w_2, w_3\}, X\}$. State $w_2$ ("knowing the 650nm textbook description in the black-and-white room without chromatic activation") and state $w_3$ ("knowing the 650nm description while directly seeing red") share the exact same language readout $q_{\mathrm{lang}}(w_2) = \mathtt{1} = q_{\mathrm{lang}}(w_3)$ yet differ phenomenally: $q_{\mathrm{phen}}(w_2) = (\mathtt{1}, \mathtt{A}) \ne (\mathtt{1}, \mathtt{B}) = q_{\mathrm{phen}}(w_3)$. Since $(w_0, w_1)$ similarly splits inside $F_{\mathtt{0}}$, the initial separation deficit contains $4$ ordered pairs $\operatorname{separationDeficit}(q_{\mathrm{lang}}, q_{\mathrm{phen}}) = \{(w_0, w_1), (w_1, w_0), (w_2, w_3), (w_3, w_2)\} \ne \varnothing$. By `language_postprocessing_preserves_missing_distinction`, no matter how sophisticated a deductive or computational postprocessing map $\operatorname{postprocess} : \{\mathtt{0}, \mathtt{1}\} \to O$ Mary applies to her textbooks inside the room, $(\operatorname{postprocess} \circ q_{\mathrm{lang}})(w_2) = \operatorname{postprocess}(\mathtt{1}) = (\operatorname{postprocess} \circ q_{\mathrm{lang}})(w_3)$—no symbolic postprocessing can ever split $(w_2, w_3)$!
2. **Stage II: Mary Steps Outside—Adjoining the Direct Chromatic Coordinate $q_{\mathrm{cand}} = q_{\mathrm{chrom}}$ ([@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction], clauses (1) and (2))**: Because $q_{\mathrm{chrom}}(w_2) = \mathtt{A} \ne \mathtt{B} = q_{\mathrm{chrom}}(w_3)$, the chromatic coordinate does not factor through the textbook readout ($\neg \operatorname{Refines}(q_{\mathrm{chrom}}, q_{\mathrm{lang}})$). By `separationDeficit_join_law`, adjoining $q_{\mathrm{chrom}}$ filters the separation deficit to keep only those pairs still indistinguishable under $q_{\mathrm{chrom}}$; since $q_{\mathrm{chrom}}$ separates both $(w_0, w_1)$ and $(w_2, w_3)$, every single deficit pair is eliminated! The complete four-state audit is tabulated below:

| State $w \in X$ | Textbook Readout $q_{\mathrm{lang}}(w)$ | Any In-Room Postprocessing $(p \circ q_{\mathrm{lang}})(w)$ | Direct Chromatic Coordinate $q_{\mathrm{chrom}}(w)$ | Post-Exit Joined Readout $\operatorname{conceptJoin}(q_{\mathrm{lang}}, q_{\mathrm{chrom}})(w)$ | Separation-Deficit & Topological Audit |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $w_0$ | $\mathtt{0}$ | $p(\mathtt{0})$ (always equals $w_1$) | $\mathtt{A}$ | **$(\mathtt{0}, \mathtt{A})$** | Deficit pair $(w_0, w_1)$ split by $q_{\mathrm{chrom}}$ |
| $w_1$ | $\mathtt{0}$ | $p(\mathtt{0})$ (always equals $w_0$) | $\mathtt{B}$ | **$(\mathtt{0}, \mathtt{B})$** | Deficit pair $(w_1, w_0)$ split by $q_{\mathrm{chrom}}$ |
| $w_2$ | $\mathtt{1}$ | $p(\mathtt{1})$ (always equals $w_3$) | $\mathtt{A}$ | **$(\mathtt{1}, \mathtt{A})$** | In-room Mary: knows $\mathtt{1}$, lacks red experience $\mathtt{B}$ |
| $w_3$ | $\mathtt{1}$ | $p(\mathtt{1})$ (always equals $w_2$) | $\mathtt{B}$ | **$(\mathtt{1}, \mathtt{B})$** | Post-exit Mary: deficit $= \varnothing$, open sets $4 \to 16$ |

Upon adjoining $q_{\mathrm{chrom}}$, the separation deficit collapses to $\operatorname{separationDeficit}(\operatorname{conceptJoin}(q_{\mathrm{lang}}, q_{\mathrm{chrom}}), q_{\mathrm{phen}}) = \varnothing$, and the partition observation topology strictly refines from $4$ open sets to the discrete topology of $2^4 = 16$ open sets (`coordinate_inadequate_iff_strict_join_refinement`).

:::

Putting the second stage back on the same board shows where this cut falls.

::: {.viz src="qualia-fibers" preset="outside" height="500"}
In round 1 Mary walks out of the room, and the violet column of the ledger records the chromatic coordinate $q_{\mathrm{chrom}}$. It does not factor through $q_{\mathrm{lang}}$, and the violet dashed line cuts both fibers across: all four old deficit pairs are split, the deficit drops to zero, the blocks go from 2 to 4 and the open sets from 4 to $2^4 = 16$.
:::

---

## 4.1.5 Comparative Philosophical Commentary: Nagel's Perspectival Facts, Levine's Gap, and Mohist *Qinzhi*

We summarize the structural correspondence between our formal theorems, analytic philosophy of mind, and the *Mohist Canon* in the table below:

| Philosophy of Mind & *Mohist Canon* Category | Formal Model Counterpart | Core Theorem Verdict | Philosophical & Epistemological Significance |
| :--- | :--- | :--- | :--- |
| **In-Room Mary: Hearsay (*Wen*) & Inference (*Shuo*)** | Language readout $q_{\mathrm{lang}}$ and postprocessing $p \circ q_{\mathrm{lang}}$ | `language_postprocessing_preserves_missing_distinction` | Deterministic postprocessing cannot split states merged inside $\ker(q_{\mathrm{lang}})$ |
| **Post-Exit Mary: Direct Acquaintance (*Qin*)** | Adjoining an unfactored coordinate $q_{\mathrm{chrom}}$ | `separationDeficit_join_law`, `coordinate_inadequate_iff_strict_join_refinement` | The new sensory coordinate filters out deficit pairs and strictly enlarges the partition topology |
| **Inverted Spectrum (Locke)** | $q_{\mathrm{pub}}(x)=q_{\mathrm{pub}}(y)$ with $q_{\mathrm{phen}}(x)\ne q_{\mathrm{phen}}(y)$ | `truthful_public_report_forces_phenomenal_agreement`, `inverted_spectrum_requires_premise_failure` | Strictly incompatible with truthful recovery of the phenomenal readout |
| **Epiphenomenalism & Causal Inertia** | Constant public readout under identity intervention | `phenomenal_difference_with_public_inertia` | A phenomenal residual remains dynamically undetectable only when stripped of all separating interventions |

::: {.remark #rem-oph-ch04-s01-nagel-jackson-levine-structural-horizon title="Demystifying First-Person Perspectives: Nagel, Jackson, Levine, and Direct Acquaintance (Qinzhi) in the Mohist Canon"}

The formal theorems of this section provide a unified topological resolution for both the explanatory gap in analytic philosophy of mind and the classical Chinese epistemology of indirect versus direct knowledge:

1. **Topological Localization of Nagel's Perspectival Facts and Jackson's New Knowledge**: Why does Mary genuinely acquire new knowledge upon stepping outside her room, yet without requiring any supernatural non-physical substance? [@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction] supplies the exact mathematical reason: whenever a public symbolic channel $q_{\mathrm{lang}}$ is a noninjective coarse projection on the full subject-environment configuration space $X$ ($q_{\mathrm{lang}}(w_2) = q_{\mathrm{lang}}(w_3)$), `language_postprocessing_preserves_missing_distinction` guarantees that no deductive postprocessing over textbooks can ever break across the fiber kernel $\ker(q_{\mathrm{lang}})$. What Mary acquires upon leaving the room is a **new readout coordinate** $q_{\mathrm{chrom}}$ that does not factor through $q_{\mathrm{lang}}$ ($\neg \operatorname{Refines}(q_{\mathrm{chrom}}, q_{\mathrm{lang}})$); by `coordinate_inadequate_iff_strict_join_refinement` and `separationDeficit_join_law`, adjoining this coordinate strictly enlarges her partition observation topology and eliminates the separation deficit $(w_2, w_3)$. The gain is a **strict refinement of observational topology**, not an ontological dualism of substances.
2. **Adjudicating Levine's Explanatory Gap and the Epiphenomenalist Dilemma**: In *Materialism and Qualia: The Explanatory Gap* (1983), Joseph Levine asked why third-person functional accounts appear to leave an explanatory residual. [@thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum] bifurcates this residual into two sharp formal regimes: if a qualitative difference is genuinely subject to **public causal inertia** (`phenomenal_difference_with_public_inertia`), then it remains unseparable across all allowed public interventions—buying irreducibility at the cost of rendering the difference causally invisible even to the subject's own public utterances; conversely, whenever the subject's truthful public report faithfully recovers the phenomenal readout (`truthful_public_report_forces_phenomenal_agreement`), any putative inverted-spectrum residual is logically excluded unless the truthful-recovery premise itself fails (`inverted_spectrum_requires_premise_failure`).
3. **Resonance with the Threefold Epistemology of the *Mohist Canon* (*Wen*, *Shuo*, *Qin*)**: Canon A80 of the *Mozi* (*Jing Shang*) divides knowledge by its channel of acquisition into three distinct modes: "Knowledge: receiving it by transmission is **hearsay (*wen*)**; unoccluded inference across distance is **explanation (*shuo*)**; bodily observing it in person is **direct acquaintance (*qin*)**." In the formal vocabulary of this section, Mary reading her black-and-white textbooks is **hearsay/transmitted language (*wen*, $q_{\mathrm{lang}}$)**; her deductive derivations inside the room are **inferential postprocessing (*shuo*, $\operatorname{postprocess} \circ q_{\mathrm{lang}}$)**, which remains bounded by $\ker(q_{\mathrm{lang}})$; and her stepping outside to behold the red tomato in person ("bodily observing it," *shen guan yan*) is **direct acquaintance (*qin*, adjoining $q_{\mathrm{chrom}}$ to eliminate the separation deficit)**. As the *Mohist Canon* recognized over two millennia ago, even the most exhaustive combination of transmitted symbols (*wen*) and deductive inference (*shuo*) cannot substitute for the strict topological refinement contributed by first-person direct acquaintance (*qin*). And when two observers, each possessing their own first-person perspective, seek to identify another mind across public behavioral trajectories, we arrive at the Hao River debate and the identifiability boundaries of [Section 4.2](ch04-s02-hao-river-debate-and-behavioral-other-minds.md).

:::
