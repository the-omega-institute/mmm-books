# 4.2 The Buddhist Tetralemma (Catuskoti), Transcendental Predicate Escape, and Non-Collapsible Negation Chains

In [Section 4.1](ch04-s01-pseudo-dionysius-via-negativa-and-apophatic-filtrations.md), we traced the ascending detachment filtrations of Western apophatic theology to their irreducible blind kernel. Within Eastern Buddhist logic and the Madhyamaka tradition, the critique of conceptual predication takes an equally rigorous structural form—the **tetralemma (*catuṣkoṭi*, fourfold negation)**: for any metaphysical predicate $P$, inquiry examines the four corners of affirmation ($P$), negation ($\neg P$), conjunction (both $P$ and $\neg P$), and bilateral denial (neither $P$ nor $\neg P$), an architecture that the Sui-dynasty East Asian Madhyamaka master Jizang (549–623) further developed into the **Four Levels of Two Truths (*sichong erdi*)**.

For decades, comparative logicians have debated whether the Buddhist *catuṣkoṭi* violates the classical laws of excluded middle and non-contradiction. In this section, using six theorems verified by the Lean 4 proof kernel (**`LEAN ✓`**), we construct an explicit concept-dynamics model (**`MODEL`**) of the tetralemma and Jizang's fourfold progression. We prove that **once predicate evaluation is lifted from an isolated point to a finite evidence fiber of a conceptual readout, and once negation is tracked across expanding universes of discourse and section lifts, the four corners of the *catuṣkoṭi* and the non-collapsible negation chain of the Four Levels of Two Truths obey classical logic completely while exposing the exact behavior of unsaturated fibers and horizon expansions.**

---

## 4.2.1 The Classical Four-Phase Law on Finite Evidence Fibers, Proper-Part Boundaries, and Image-Complement Saturation

Why does a classical decidable predicate $P : X \to \mathrm{Prop}$, when evaluated across a finite evidence fiber $\mathrm{fiber} \in \operatorname{Finset}(X)$ of a conventional readout, naturally partition into four mutually exclusive and exhaustive epistemic phases?

The theorem `finite_classical_four_phase_law` (**`LEAN ✓`**) provides a completely transparent mathematical answer. For any finite evidence fiber $\mathrm{fiber} : \operatorname{Finset}(X)$ on a type $X$ with decidable equality and any decidable predicate $P$, define the four epistemic phases $\operatorname{EvidencePhase}$:

1. **First Phase: Stably True (`stableTrue`, corresponding to the first *koṭi*, affirmation)**: The fiber is non-empty and $P$ holds at every state in the fiber ($\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ P(x)$);
2. **Second Phase: Stably False (`stableFalse`, corresponding to the second *koṭi*, negation)**: The fiber is non-empty and $\neg P$ holds at every state in the fiber ($\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ \neg P(x)$);
3. **Third Phase: Mixed / Undecided (`undecided`, corresponding to the third *koṭi*, both true and false)**: The evidence fiber is **unsaturated (split)** by $P$, containing both a positive witness $x \in \mathrm{fiber}$ with $P(x)$ and a distinct negative witness $y \in \mathrm{fiber}$ with $\neg P(y)$;
4. **Fourth Phase: Empty / Impossible (`impossible`, corresponding to the fourth *koṭi*, neither true nor false by presupposition failure)**: The evidence fiber corresponding to the conceptual presupposition is empty ($\mathrm{fiber} = \emptyset$), so neither a true witness nor a false witness exists inside the fiber.

| Madhyamaka *Catuṣkoṭi* & Jizang's Four Levels | Textual Locator (Nāgārjuna's *MMK* & Jizang's *Dasheng Xuanlun*) | Formal Evidence Fibers, Relative Complements, and Section Lifts (`MODEL`) | Verified Lean 4 Theorem (`LEAN ✓`) |
| :--- | :--- | :--- | :--- |
| **Fourfold Partition of Evidence Fibers (*Catuṣkoṭi*)** | *MMK* 18.8: "Everything is real, not real, both real and not real, neither real nor not real" | Every finite fiber $\mathrm{fiber}$ under $P$ satisfies a unique phase among `stableTrue`, `stableFalse`, `undecided`, and `impossible` | `finite_classical_four_phase_law` |
| **Proper-Part Horizon Boundary & Unsaturated Image Distortion** | *MMK* 22.11 & Daoist naming boundary: Every expression leaves a horizon remainder; unsaturated sets fail image-complement commutation | Admissible expressions leaving a non-empty remainder denote proper subsets $\operatorname{meaning}(e) \subset U$; $f(A^{\mathrm{c}}) = (f(A))^{\mathrm{c}} \leftrightarrow A = f^{-1}(f(A))$ | `admissible_expressions_are_proper_parts`, `image_complement_iff_saturated` |
| **Jizang's Four Levels of Two Truths (*Sichong Erdi*)** | *Dasheng Xuanlun* Roll 1: Each level's two truths become the next level's conventional domain as the horizon expands $U \subseteq V$ | Relative complement expansion $(V \setminus P) = (U \setminus P) \sqcup (V \setminus U)$; context embedding shifts complement readouts by new-region charge | `relative_complement_expansion`, `context_extension_complement_spec` |
| **Obstruction of Section-Lifted Double Negation** | Negating public labels on $Q$ and lifting via a section $s : Q \to X$ fails to be an involution whenever hidden fiber degrees of freedom exist | $\operatorname{sectionLift}(q, \neg_Q, s)$ is involutive on $X$ iff the right-inverse section $s$ is also a left inverse ($s \circ q = \mathrm{id}_X$) | `sectionLift_involutive_iff_leftInverse` |

The theorem `finite_classical_four_phase_law` proves that for every finite fiber $\mathrm{fiber}$ and decidable predicate $P$, **there exists a unique phase (`∃! phase, PhaseHolds fiber P phase`) that holds**. This resolves the long-standing paradox surrounding the *catuṣkoṭi*: the third corner (`undecided`) never asserts $P(x) \land \neg P(x)$ at a single state $x$, but records that the conventional readout fiber straddles the boundary of $P$ ($\exists x, y \in \mathrm{fiber},\ P(x) \land \neg P(y)$); the fourth corner (`impossible`) records that the reified subject fiber is empty ($\mathrm{fiber} = \emptyset$, analogous to asking whether the son of a barren woman is tall or short).

In the five-state example of Section 4.2.3, all four phases occur at once.

::: {.viz src="apophatic-blind-kernel" preset="four" height="500"}
**Each fiber falls in exactly one phase.** The readout $f$ sends $s_1, s_2, s_3, s_4, s_5$ to $b_1, b_2, b_3, b_3, b_3$, and $b_4$ has no preimage; the truth set of the predicate is $A = \{s_1, s_3\}$. The fiber of $b_1$ lies wholly in $A$ (stably true), that of $b_2$ wholly outside (stably false), that of $b_3$ on both sides (undecided), and the fiber of $b_4$ is empty (impossible).
:::

Complementing this four-phase partition, `admissible_expressions_are_proper_parts` (**`LEAN ✓`**) proves that whenever every admissible expression $e \in \mathrm{Expression}$ denotes a subset $\operatorname{meaning}(e) \subseteq \mathrm{horizon}$ that leaves a non-empty remainder $(\mathrm{horizon} \setminus \operatorname{meaning}(e)).\mathrm{Nonempty}$, every expression is confined to a **strict proper subset** of the horizon ($\operatorname{meaning}(e) \subset \mathrm{horizon}$). And the saturation theorem `image_complement_iff_saturated` (**`LEAN ✓`**) explains why negating a conventional public label fails to match the projection of the true underlying complement whenever a fiber is split: for a surjective readout $f : X \to B$ and source subset $A \subseteq X$, direct image commutes with complementation **if and only if** $A$ is a saturated union of whole readout fibers:

$$
f\!\big(A^{\mathrm{c}}\big) = \big(f(A)\big)^{\mathrm{c}} \iff A = f^{-1}\!\big(f(A)\big).
$$

Whenever $A$ splits even a single readout fiber (putting that fiber in the third phase `undecided`), $A \subsetneq f^{-1}(f(A))$, and the public complement $(f(A))^{\mathrm{c}}$ diverges strictly from $f(A^{\mathrm{c}})$.

Adding the missing points of the fiber of $b_3$ to $A$ one at a time shows when the two sides agree again.

::: {.viz src="apophatic-blind-kernel" preset="saturate" height="500"}
**Complement and image commute once the fiber is filled.** Complements are taken in the image $f(X) = \{b_1, b_2, b_3\}$. For $A = \{s_1, s_3\}$, $f(A^{\mathrm{c}}) = \{b_2, b_3\} \neq \{b_2\} = (f(A))^{\mathrm{c}}$. Adding $s_4$ and then $s_5$ to $A$ makes $A = f^{-1}(f(A))$ saturated, $b_3$ becomes stably true, and both sides equal $\{b_2\}$.
:::

---

## 4.2.2 Jizang's Four Levels of Two Truths, Relative Complement Expansion, and Section-Lift Non-Involutivity

In Roll 1 of the *Dasheng Xuanlun* (*Treatise on the Profound Meaning of the Mahāyāna*), Jizang formulates a four-stage ascending dialectic of the Two Truths (**sichong erdi**):

- **First Level**: Asserting "existence (*you*)" is conventional truth (*saṃvṛti*); negating it as "emptiness / non-existence (*kong / wu*)" is ultimate truth (*paramārtha*);
- **Second Level**: Taking both "existence" and "non-existence" together as dualistic conventional truth, while asserting "neither existence nor non-existence (non-duality)" as ultimate truth;
- **Third Level**: Taking both "duality" and "non-duality" as conventional extremes, while asserting "neither duality nor non-duality" as ultimate truth;
- **Fourth Level**: Recognizing all three prior levels of pedagogical distinctions as conventional expedient means, while pointing to the cessation of speech and conceptual clinging as ultimate truth.

Why does the negation at Level 2 not collapse back into the affirmation of Level 1 by ordinary double negation ($\neg\neg P = P$), and why does Level 4 not repeat Level 2? Three theorems of formal concept dynamics explain why this negation chain is non-collapsible:

1. **Relative Complement Expansion Under Horizon Enlargement (`relative_complement_expansion`)**: Suppose a proposition set $P$ lies inside an initial horizon $U$, and dialectical reflection enlarges the ambient horizon to $V$ ($P \subseteq U \subseteq V$). Then the relative negation $\operatorname{relativeNegation}(V, P) = V \setminus P$ decomposes as the disjoint union of the old relative negation and the **newly admitted transcendental region $V \setminus U$**:
   $$
   \operatorname{relativeNegation}(V, P) = \operatorname{relativeNegation}(U, P) \cup (V \setminus U), \qquad \operatorname{Disjoint}\big(U \setminus P,\ V \setminus U\big).
   $$
   Each ascent from Level $k$ to Level $k+1$ in Jizang's scheme expands the horizon of discourse $U_k \subsetneq U_{k+1}$, so each higher negation incorporates a fresh region $U_{k+1} \setminus U_k$ that was invisible at the previous level.
2. **Complement Decomposition and Charge Shift Under Context Embedding (`context_extension_complement_spec`)**: For an archive context embedding $j : C \hookrightarrow D$ and selection $a \in \operatorname{Selection}(C)$, the direct readout is preserved ($q(D, \operatorname{mapSelection}(j, a)) = q(C, a)$), but the complement $D.\mathrm{current} \setminus j(a)$ acquires the disjoint new region $\operatorname{newRegion}(j)$, shifting the complement readout by the exact charge of the new region:
   $$
   q\big(D, \operatorname{complement}(\operatorname{mapSelection}(j, a))\big) - q\big(C, \operatorname{complement}(a)\big) = \operatorname{charge}_D\big(\operatorname{newRegion}(j)\big),
   $$
   with set-level equality iff $\operatorname{newRegion}(j) = \emptyset$ and readout equality iff $\operatorname{charge}_D(\operatorname{newRegion}(j)) = 0$ (which holds whenever both contexts are `Balanced`).
3. **Left-Inverse Criterion for Section-Lifted Involution (`sectionLift_involutive_iff_leftInverse`)**: Given a readout $q : X \to Q$, an involutive negation $\neg_Q : Q \to Q$ on the quotient label space, and a right-inverse section $s : Q \to X$ ($q \circ s = \mathrm{id}_Q$), define the lifted negation $\operatorname{sectionLift}(q, \neg_Q, s)(x) = s(\neg_Q(q(x)))$. The theorem proves that this lifted operator is an involution on the total space $X$ **if and only if** $s$ is also a **left inverse** of $q$ ($s \circ q = \mathrm{id}_X$, meaning no hidden fiber multiplicity exists). Whenever $q$ collapses multi-state fibers, double negation on public labels fails to restore the underlying state.

The first of these laws can be followed level by level along the widening chain of Section 4.2.3.

::: {.viz src="apophatic-blind-kernel" preset="jizang" height="500"}
**Each level admits one new region.** $P_0 = \{s_1\}$, and the universes $U_1 \subsetneq U_2 \subsetneq U_3 \subsetneq U_4$ gain one state per level. At every level the relative negation splits into an old part and a newly admitted part, for example $\operatorname{relativeNegation}(U_4, P_0) = \{s_2, s_3, s_4\} \cup \{s_5\}$. The first level's $\{s_2\} = U_1 \setminus P_0$ and the regions $\{s_3\}, \{s_4\}, \{s_5\}$ admitted afterwards are pairwise disjoint, and no level comes back to $P_0$.
:::

---

## 4.2.3 Formal Definitions, Core Theorems, Five-State Catuskoti and Fourfold Two-Truths Calculation, and Philological Remarks

We now present the formal definition, the two Lean-verified theorem packages, an explicit hand calculation on a five-state space illustrating all four *catuṣkoṭi* fiber phases alongside Jizang's four-level horizon expansion, and the philological citations from Nāgārjuna and Jizang.

::: {.definition #def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift title="Evidence-Fiber Four Phases, Relative Negation, Section-Lifted Complements, and Context-Extension Charge"}
In our formal comparative model (`MODEL`) of the Buddhist tetralemma (*catuṣkoṭi*) and the Four Levels of Two Truths, we define four formal structures:

1. **Four Epistemic Phases of a Finite Evidence Fiber (`EvidencePhase` and `PhaseHolds`)**: For a finite fiber $\mathrm{fiber} : \operatorname{Finset}(X)$ and predicate $P : X \to \mathrm{Prop}$, $\operatorname{PhaseHolds}(\mathrm{fiber}, P, \cdot)$ is defined by:
   - `.impossible`: $\mathrm{fiber} = \emptyset$;
   - `.stableTrue`: $\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ P(x)$;
   - `.stableFalse`: $\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ \neg P(x)$;
   - `.undecided`: $\exists x \in \mathrm{fiber},\ \exists y \in \mathrm{fiber},\ P(x) \land \neg P(y)$.
2. **Horizon Remainder and Relative Negation**: For a horizon $\mathrm{horizon} \subseteq X$ and meaning map $\operatorname{meaning} : \mathrm{Expression} \to \operatorname{Set}(X)$, the remainder is $\mathrm{horizon} \setminus \operatorname{meaning}(e)$. For an ambient universe $U \subseteq X$ and proposition $P \subseteq X$, $\operatorname{relativeNegation}(U, P) = U \setminus P$.
3. **Section-Lifted Complement (`sectionLift`)**: Given a readout $q : X \to Q$, base involution $\mathrm{baseNegation} : Q \to Q$, and right-inverse section $\mathrm{sect} : Q \to X$, define $\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})(x) = \mathrm{sect}(\mathrm{baseNegation}(q(x)))$.
4. **Context Embedding and New-Region Charge**: For an archive context embedding $j : \operatorname{ContextEmbedding}(C, D)$ of dimension $d \in \mathbb{N}$ and selection $a : \operatorname{Selection}(C)$, the newly admitted current region is $\operatorname{newRegion}(j) = D.\mathrm{current} \setminus C.\mathrm{current}.\operatorname{map}(\operatorname{mapEvent}(j))$ with charge $\operatorname{charge}_D(\operatorname{newRegion}(j))$.
:::

::: {.theorem #thm-rel-ch04-s02-four-phase-law-and-proper-part-boundary title="Finite Classical Four-Phase Law, Proper-Part Expression Boundary, and Direct-Image Complement Saturation Theorem" lean="D5/S3/ConceptDynamics/Evidence/EvidenceFourPhaseLaw.finite_classical_four_phase_law D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.admissible_expressions_are_proper_parts D5/S3/ConceptDynamics/Negation/DirectImageComplementSaturation.image_complement_iff_saturated"}
Under [@def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift], the following three theorems govern finite evidence fibers, proper-part expression boundaries, and direct-image complements:

1. **Finite Classical Four-Phase Law (`finite_classical_four_phase_law`)**: For any type $X$ with `[DecidableEq X]`, finite evidence fiber $\mathrm{fiber} : \operatorname{Finset}(X)$, and decidable predicate $P : X \to \mathrm{Prop}$ (`[DecidablePred P]`), exactly one of the four epistemic phases holds:
   $$
   \exists! \mathrm{phase} : \operatorname{EvidencePhase},\ \operatorname{PhaseHolds}(\mathrm{fiber}, P, \mathrm{phase}).
   $$
2. **Admissible Expressions Leaving a Remainder Are Proper Parts (`admissible_expressions_are_proper_parts`)**: If every admissible expression denotes a subset of the horizon ($\forall e,\ \operatorname{meaning}(e) \subseteq \mathrm{horizon}$) and leaves a non-empty remainder ($\forall e,\ (\mathrm{horizon} \setminus \operatorname{meaning}(e)).\mathrm{Nonempty}$), then every expression denotes a strict proper subset of the horizon:
   $$
   \forall e : \mathrm{Expression},\ \operatorname{meaning}(e) \subset \mathrm{horizon}.
   $$
3. **Fiber Saturation Criterion for Direct-Image Complement Commutation (`image_complement_iff_saturated`)**: For any surjective readout $f : X \to B$ ($\operatorname{Function.Surjective}(f)$) and subset $A \subseteq X$, the direct image of the complement equals the complement of the direct image if and only if $A$ is saturated by readout fibers:
   $$
   f '' \big(A^{\mathrm{c}}\big) = \big(f '' A\big)^{\mathrm{c}} \leftrightarrow A = f^{-1}\!\big(f '' A\big).
   $$
:::

::: {.proof}
In `finite_classical_four_phase_law`, splitting on $\mathrm{fiber} = \emptyset$ handles the empty fiber via `.impossible` while `Finset.notMem_empty` rules out the other three phases; when $\mathrm{fiber}$ is non-empty, filtering by $P$ and $\neg P$ produces $\mathrm{trueFiber}$ and $\mathrm{falseFiber}$: if both are non-empty, their witnesses establish `.undecided` uniquely; if only $\mathrm{trueFiber}$ is non-empty, `.stableTrue` holds uniquely; if $\mathrm{trueFiber}$ is empty, non-emptiness of $\mathrm{fiber}$ forces `.stableFalse` uniquely. In `admissible_expressions_are_proper_parts`, combining $\operatorname{meaning}(e) \subseteq \mathrm{horizon}$ with a witness $x \in \mathrm{horizon} \setminus \operatorname{meaning}(e)$ refutes reverse inclusion and yields $\operatorname{meaning}(e) \subset \mathrm{horizon}$. In `image_complement_iff_saturated`, if $f '' A^{\mathrm{c}} = (f '' A)^{\mathrm{c}}$ and $x \in f^{-1}(f '' A) \setminus A$, then $f(x) \in f '' A^{\mathrm{c}} = (f '' A)^{\mathrm{c}}$ contradicts $f(x) \in f '' A$; conversely, substituting $A = f^{-1}(f '' A)$ into `Set.image_compl_preimage` and applying $\operatorname{range}(f) = \mathrm{univ}$ from surjectivity yields $f '' A^{\mathrm{c}} = (f '' A)^{\mathrm{c}}$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch04-s02-relative-complement-expansion-and-section-lift title="Relative Complement Expansion, Section-Lift Involution Criterion, and Context-Extension Complement Specification Theorem" lean="D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/Negation/ComplementFiberLift.sectionLift_involutive_iff_leftInverse D5/S3/ConceptDynamics/Spacetime/ContextExtensionComplement.context_extension_complement_spec"}
Under [@def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift], the following three theorems govern domain-expanded negation and section lifts:

1. **Relative Complement Expansion Under Universe Enlargement (`relative_complement_expansion`)**: For any chain of subsets $\mathrm{proposition} \subseteq \mathrm{oldUniverse} \subseteq \mathrm{newUniverse} \subseteq X$, relative negation in the enlarged universe decomposes into the old relative negation union the newly admitted region:
   $$
   \operatorname{relativeNegation}(\mathrm{newUniverse}, \mathrm{proposition}) = \operatorname{relativeNegation}(\mathrm{oldUniverse}, \mathrm{proposition}) \cup (\mathrm{newUniverse} \setminus \mathrm{oldUniverse}).
   $$
2. **Left-Inverse Criterion for Involutive Section-Lifted Negation (`sectionLift_involutive_iff_leftInverse`)**: Given $q : X \to Q$, an involutive negation $\mathrm{baseNegation} : Q \to Q$, and a right-inverse section $\mathrm{sect} : Q \to X$ ($\operatorname{Function.RightInverse}(\mathrm{sect}, q)$), the section lift $\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})$ is involutive on $X$ if and only if $\mathrm{sect}$ is also a left inverse of $q$:
   $$
   \operatorname{Function.Involutive}\!\big(\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})\big) \leftrightarrow \operatorname{Function.LeftInverse}(\mathrm{sect}, q).
   $$
3. **Context-Extension Complement Decomposition and Charge Difference Specification (`context_extension_complement_spec`)**: For any archive context embedding $j : \operatorname{ContextEmbedding}(C, D)$ and selection $a : \operatorname{Selection}(C)$:
   - **Selection Readout Invariance and Disjoint Complement Split**: $q(D, \operatorname{mapSelection}(j, a)) = q(C, a)$, and $D.\mathrm{current} \setminus a.\mathrm{val}.\operatorname{map}(\operatorname{mapEvent}(j)) = (C.\mathrm{current} \setminus a.\mathrm{val}).\operatorname{map}(\operatorname{mapEvent}(j)) \sqcup \operatorname{newRegion}(j)$;
   - **Complement Charge Defect and Exactness Criteria**: $q(D, \operatorname{complement}(\operatorname{mapSelection}(j, a))) - q(C, \operatorname{complement}(a)) = \operatorname{charge}_D(\operatorname{newRegion}(j))$; the mapped old complement equals the new complement iff $\operatorname{newRegion}(j) = \emptyset$; their readouts agree iff $\operatorname{charge}_D(\operatorname{newRegion}(j)) = 0$ (which holds whenever $\operatorname{Balanced}(C)$ and $\operatorname{Balanced}(D)$).
:::

::: {.proof}
In `relative_complement_expansion`, set extensionality `ext x` splits $x \in \mathrm{newUniverse} \setminus \mathrm{proposition}$ by excluded middle on $x \in \mathrm{oldUniverse}$, while the converse uses $\mathrm{oldUniverse} \subseteq \mathrm{newUniverse}$ on the left summand and $\mathrm{proposition} \subseteq \mathrm{oldUniverse}$ on the right summand. In `sectionLift_involutive_iff_leftInverse`, right-invertibility $q(\mathrm{sect}(y)) = y$ and involutivity of $\mathrm{baseNegation}$ simplify the square $\operatorname{sectionLift}(\operatorname{sectionLift}(x))$ to $\mathrm{sect}(q(x))$ (`sectionLift_square`), so $\forall x,\ \operatorname{sectionLift}(\operatorname{sectionLift}(x)) = x$ is identical to $\forall x,\ \mathrm{sect}(q(x)) = x$. In `context_extension_complement_spec`, the seven clauses assemble `q_map`, `complement_decomposition`, `complement_map_disjoint_newRegion`, `q_complement_charge_difference`, `complement_decomposition_exact_iff`, `q_complement_readout_exchange_iff`, and `balanced_newRegion_charge_zero`. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch04-s02-jizang-fourfold-two-truths-and-four-phase-fibers title="Hand Calculation: The Four Catuskoti Evidence Phases, Unsaturated Complement Distortion, and Jizang's Four-Level Horizon Expansion on a Five-State Space"}
Consider a five-element state space $X = \{s_1, s_2, s_3, s_4, s_5\}$ equipped with a conventional readout $f : X \to \{b_1, b_2, b_3, b_4\}$ (surjective onto $\{b_1, b_2, b_3\}$) and a predicate truth set $A = \{x \in X \mid P(x)\} = \{s_1, s_3\}$ defined by:

$$
f(s_1) = b_1, \quad f(s_2) = b_2, \quad f(s_3) = b_3, \quad f(s_4) = b_3, \quad f(s_5) = b_3, \qquad A = \{s_1, s_3\}.
$$

First, we evaluate the unique epistemic phase `EvidencePhase` of `finite_classical_four_phase_law` across the four preimage fibers $\mathrm{fiber}_k = f^{-1}(\{b_k\})$:

| Public Label $b_k$ | Evidence Fiber $\mathrm{fiber}_k = f^{-1}(\{b_k\})$ | True Witnesses $\mathrm{fiber}_k \cap A$ | False Witnesses $\mathrm{fiber}_k \cap A^{\mathrm{c}}$ | Unique `EvidencePhase` (`LEAN ✓`) | Buddhist *Catuṣkoṭi* Interpretation (`MODEL`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $b_1$ | $\{s_1\}$ | $\{s_1\}$ (non-empty) | $\emptyset$ | `.stableTrue` | **First *Koṭi* (Affirmation)**: $P$ holds throughout the fiber |
| $b_2$ | $\{s_2\}$ | $\emptyset$ | $\{s_2\}$ (non-empty) | `.stableFalse` | **Second *Koṭi* (Negation)**: $\neg P$ holds throughout the fiber |
| $b_3$ | $\{s_3, s_4, s_5\}$ | $\{s_3\}$ (non-empty) | $\{s_4, s_5\}$ (non-empty) | `.undecided` | **Third *Koṭi* (Both)**: Unsaturated fiber containing both $P(s_3)$ and $\neg P(s_4)$ |
| $b_4$ | $\emptyset$ (vacuous presupposition) | $\emptyset$ | $\emptyset$ | `.impossible` | **Fourth *Koṭi* (Neither)**: Empty subject fiber lacking both true and false witnesses |

Next, we verify the remaining theorems on the surjective image $B = \{b_1, b_2, b_3\}$:

1. **Unsaturated Image-Complement Distortion and Non-Involutive Section Lift (verifying [@thm-rel-ch04-s02-four-phase-law-and-proper-part-boundary], clause (3), and [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift], clause (2))**:
   Because $A = \{s_1, s_3\}$ slices through the three-element fiber $f^{-1}(\{b_3\}) = \{s_3, s_4, s_5\}$, its fiber saturation is $f^{-1}(f(A)) = f^{-1}(\{b_1, b_3\}) = \{s_1, s_3, s_4, s_5\} \neq A$. Computing both sides of the complement image law gives:
   $$
   f\!\big(A^{\mathrm{c}}\big) = f\big(\{s_2, s_4, s_5\}\big) = \{b_2, b_3\} \ \neq\ \{b_2\} = \{b_1, b_3\}^{\mathrm{c}} = \big(f(A)\big)^{\mathrm{c}}!
   $$
   Moreover, if we take an involutive negation $\neg_Q$ on a coarse quotient $Q$ identifying $\{s_3, s_4, s_5\}$ and choose the right-inverse section $\mathrm{sect}([b_3]) = s_3$, applying $\operatorname{sectionLift}$ twice to $s_4$ yields $\operatorname{sectionLift}^2(s_4) = \mathrm{sect}(q(s_4)) = s_3 \neq s_4$, because $\mathrm{sect}$ fails to be a left inverse on the multi-state fiber $\{s_3, s_4, s_5\}$.
2. **Jizang's Four-Level Non-Collapsible Relative Negation Chain (verifying [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift], clause (1))**:
   Start from the reified affirmative thesis $P_0 = \{s_1\}$ ("substantial existence") and expand the universe of discourse along $U_1 = \{s_1, s_2\} \subsetneq U_2 = \{s_1, s_2, s_3\} \subsetneq U_3 = \{s_1, s_2, s_3, s_4\} \subsetneq U_4 = X$:
   - **Level 1 Ultimate Truth** (negating $P_0$ inside $U_1$): $N_1 = \operatorname{relativeNegation}(U_1, P_0) = U_1 \setminus P_0 = \{s_2\}$;
   - **Relative Complement Expansion in $U_2$**: $\operatorname{relativeNegation}(U_2, P_0) = (U_1 \setminus P_0) \sqcup (U_2 \setminus U_1) = \{s_2\} \sqcup \{s_3\} = \{s_2, s_3\}$;
   - **Levels 2 to 4 Progressive Horizon Ascent**: At each stage $k \in \{1, 2, 3, 4\}$, taking the entire prior discourse universe $U_k$ as the new conventional domain and forming its relative negation inside the enlarged horizon $U_{k+1}$ isolates the freshly admitted transcendental region $U_{k+1} \setminus U_k = \{s_{k+1}\}$, producing pairwise disjoint disclosures $\{s_2\}, \{s_3\}, \{s_4\}, \{s_5\}$ that never collapse back into any earlier level.
:::

::: {.remark #rem-rel-ch04-s02-nagarjuna-jizang-sichong-erdi-philology title="Philological Citations: Nagarjuna's Mulamadhyamakakarika, Bhaviveka vs. Candrakirti, and Jizang's Four Levels of Two Truths"}
Our formalization of the Buddhist tetralemma (*catuṣkoṭi*) and the Four Levels of Two Truths is anchored in two primary Madhyamaka textual traditions:

1. **Nāgārjuna's *Mūlamadhyamakakārikā* (*MMK* 1.1, 18.8, 22.11) and Non-Presuppositional Negation (*Prasajya-pratiṣedha*)**:
   In *MMK* 18.8 ("Everything is real, not real, both real and not real, neither real nor not real: this is the graded teaching of the Buddhas," Sanskrit: *sarvaṃ tathyaṃ na vā tathyaṃ tathyaṃ cātathyam eva ca / naivātathyaṃ naiva tathyam etad buddhānuśāsanam*) and *MMK* 22.11 ("Empty should not be asserted, non-empty should not be asserted, both and neither should not be asserted; they are spoken only for conventional designation"), Nāgārjuna deploys the fourfold scheme in two complementary ways: pedagogically (18.8), different disciples' conceptual fibers realize the four phases of `finite_classical_four_phase_law`; soteriologically (22.11), when inquiring into a reified Tathāgata possessing intrinsic nature (*svabhāva*), the presupposed fiber is empty (`.impossible`) or split across the blind residual, so Indian commentators Bhāviveka and Candrakīrti emphasize that Madhyamaka negation is a non-presuppositional negation (*prasajya-pratiṣedha*) that refuses to install a counter-thesis within the same reified universe.
2. **Jizang's *Dasheng Xuanlun* (Roll 1) and *Erdi Yi* on the Four Levels of Two Truths (*Sichong Erdi*)**:
   In Roll 1 of the *Dasheng Xuanlun* (*Taishō Tripiṭaka* Vol. 45, No. 1853, pp. 15b–16a) and the *Erdi Yi* (*Meaning of the Two Truths*), Jizang critiques earlier scholastic schools for treating conventional and ultimate truth as fixed partitions of a static domain, and introduces the four ascending levels: (i) existence as conventional, non-existence as ultimate; (ii) both existence and non-existence (duality) as conventional, neither existence nor non-existence (non-duality) as ultimate; (iii) both duality and non-duality as conventional, neither duality nor non-duality as ultimate; and (iv) all three prior doctrinal levels as conventional pedagogical gateways pointing toward the speech-transcending ultimate. Through `relative_complement_expansion` and `context_extension_complement_spec` in [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift], we see why this fourfold ascent is non-redundant: each transition from Level $k$ to Level $k+1$ enlarges the ambient horizon $U_k \subsetneq U_{k+1}$, adjoining the new region $U_{k+1} \setminus U_k$ rather than oscillating inside $U_1$.
:::
