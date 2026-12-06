# Chapter 2 The Dao That Can Be Named: Laozi's Dao-Name Boundary, Zhuangzi's Perspectival Equalization, and Relative Negation

> "The Dao that can be spoken is not the constant Dao; the name that can be named is not the constant name."
> — *Laozi*, Chapter 1
>
> "Nothing is not 'that'; nothing is not 'this'. From the standpoint of 'that', one does not see it; from knowing oneself, one knows it. Therefore it is said: 'that' arises out of 'this', and 'this' too depends on 'that'."
> — *Zhuangzi*, Chapter 2 ("Discussion on Making All Things Equal", *Qiwulun*)

In Chapter 1, we saw how an observer uses a conceptual cut $q : X \to B$ to decompose a state space into dependent concept fibers and define sameness and difference through quotient kernels. Yet as soon as an observer goes beyond passive classification to designate a specific region $C \subseteq X$ with a linguistic "name" (Expression) and demarcate its opposite by "negation" (Complement), two classic problems at the heart of Eastern and Western philosophy emerge:

The first problem concerns **the boundary of naming and the unnamed remainder**: Why does Chapter 1 of the *Laozi* declare that no nameable name can exhaust the constant Dao? In formal logic, what condition must a concept satisfy in order to draw a genuine distinction within a given horizon of inquiry? If a name attempts to swallow the entire horizon without excluding anything, or if every admissible expression leaves a nonempty remainder inside the horizon, where does the formal boundary of naming lie?

The second problem concerns **horizon-dependent negation and the overlap of "this" and "that" under coarse projection**: In the *Qiwulun*, Zhuangzi observes that disputants arguing over affirmation ("this," *shi*) and negation ("that," *bi*) overlook the fact that negation always depends on an ambient horizon and a specific resolution of readout. When an observer's horizon expands from an old universe $U_{\mathrm{old}}$ to a wider universe $U_{\mathrm{new}}$, how does the negation of an existing proposition $P$ transform? Furthermore, when two observers view an underlying concept $A \subseteq X$ and its complement $A^c$ through a coarse surjective readout $f : X \twoheadrightarrow B$, under what exact condition does "the appearance of the opposite" $f(A^c)$ coincide with "the opposite of the appearance" $(f(A))^c$—and when do they overlap on a mixed fiber, producing the perspectival entanglement that Zhuangzi calls "that is also a this, and this is also a that"?

::: {.film src="name-and-remainder"}
Animation: in a horizon $H$ of three states, a name $C$ is a proper part exactly when the remainder $H \setminus C$ is nonempty; admitting $s_4$ enlarges the relative negation of $P = \{s_1\}$; a three-word readout puts $s_2, s_3$ in one mixed fiber, so the image of the complement of $A = \{s_1, s_2\}$ strictly exceeds the complement of its image, and exactly eight of the sixteen subsets are observable events ([@thm-phil-ch02-dao-boundary-and-relative-complement], [@thm-phil-ch02-observable-event-algebra-duality]).
:::

This chapter answers both questions using machine-verified theorems from Formal Concept Dynamics: the Dao-name boundary specialization (`DaoConceptBoundarySpecialization`), relative negation under universe expansion (`RelativeNegation`), direct-image complement saturation (`DirectImageComplementSaturation`), and the duality and Boolean representation of observable event algebras (`ObservableEventAlgebraRepresentation`).

---

## 2.1 The Dao-Name Boundary Within a Horizon and Relative Complement Expansion

In textbook Boolean logic, one often assumes a fixed, all-encompassing background universe $X$ and writes the negation of a concept $C$ simply as the absolute complement $C^c = X \setminus C$. In actual inquiry, however, every situated observer or historical community of discourse operates within a specific **horizon (or ambient universe)** $H \subseteq X$.

Once we make the horizon $H$ explicit, the tension in Chapter 1 of the *Laozi* between a determinate name and the full horizon acquires a transparent set-theoretic formulation:

- For a concept $C$ to function as a **determinate, bounded part** of the horizon $H$—that is, a proper subset $C \subset H$, echoing Spinoza's maxim *omnis determinatio est negatio* ("all determination is negation")—it must both lie inside the horizon ($C \subseteq H$) and leave a **nonempty relative remainder** $(H \setminus C).\operatorname{Nonempty}$.
- Conversely, if one stretches a concept to cover the entire horizon ($C = H$), the remainder vanishes ($H \setminus H = \emptyset$), but the name also ceases to draw any internal contrast within $H$ (it is no longer a proper part $C \subset H$). Moreover, in any expressive regime where every admissible expression $\operatorname{meaning}(e)$ is internal to $H$ and achieves determinacy by leaving a nonempty remainder ($\forall e,\; (H \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$), no single expression—not even the linguistic token $\operatorname{daoName}$ ("Dao") itself—can exhaust the horizon $H$!

Furthermore, when new experience or an expanded admissibility criterion (`ADMIT`) enlarges the observer's horizon from $U_{\mathrm{old}}$ to $U_{\mathrm{new}}$ (with $P \subseteq U_{\mathrm{old}} \subseteq U_{\mathrm{new}}$), the **relative negation** $\operatorname{relativeNegation}(U, P) := U \setminus P$ of a fixed positive proposition $P$ does not stand still; it decomposes into the disjoint union of its old negation and the newly admitted frontier:
$$U_{\mathrm{new}} \setminus P = (U_{\mathrm{old}} \setminus P) \;\cup\; (U_{\mathrm{new}} \setminus U_{\mathrm{old}}).$$
Every expansion of the horizon automatically enlarges the negative complement of every existing concept inside the old horizon by the newly opened region $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$.

::: {#def-phil-ch02-dao-horizon-and-relative-negation .definition title="Observation Horizons, Relative Negation, Fiber Saturation, and Observable Event Algebras (relativeNegation & observableEventAlgebra)"}
Let $X, O, Q, B$ be types. On the state carrier $X$, we define four foundational structures:

1. **Proper Concept Boundary and Relative Negation (`relativeNegation`)**: Given an ambient horizon $U \subseteq X$ and a concept (or proposition subset) $P \subseteq X$, the **relative negation** of $P$ within $U$ is the set difference
   $$\operatorname{relativeNegation}(U, P) := U \setminus P = \{x \in X \mid x \in U \;\land\; x \notin P\}.$$
   A concept $C$ has a **nontrivial concept boundary** in a horizon $H$ if $C$ is a proper subset of $H$ ($C \subset H$).
2. **Readout Fiber Saturation**: Given a readout map $f : X \to B$ and a subset $A \subseteq X$, $A$ is **saturated** along the fibers of $f$ (that is, a union of complete readout fibers) if $A$ equals the preimage of its direct image:
   $$A = f^{-1}(f(A)) \quad \text{(written in Lean 4 as } A = f \mathbin{{}^{-1}\!'} (f \mathbin{''} A) \text{)}.$$
3. **Observable Event Family and Observable Event Boolean Subalgebra (`observableEventAlgebra` & `observableEventBooleanAlgebra`)**: Given a concept readout $q : \operatorname{Concept} X O$, an event subset $E \subseteq X$ is **observable through $q$** if its membership truth value is constant on every readout fiber of $q$:
   $$\operatorname{observableEventAlgebra}(q) := \big\{E \subseteq X \;\big|\; \forall x, y \in X,\; q(x) = q(y) \to (x \in E \leftrightarrow y \in E)\big\}.$$
   Because fiber-constancy is closed under finite union ($\cup$), finite intersection ($\cap$), complementation (${}^c$), and the empty set ($\emptyset$), `observableEventAlgebra q` forms a Boolean subalgebra of the powerset $\mathcal{P}(X) = \operatorname{Set} X$, denoted $\operatorname{observableEventBooleanAlgebra}(q) : \operatorname{BooleanSubalgebra}(\operatorname{Set} X)$.
4. **Effective Range Factorization (`Set.rangeFactorization`)**: Writing $\operatorname{Set.range}(q) = \{o \in O \mid \exists x \in X,\; q(x) = o\}$ for the realized image subtype of $q$, $\operatorname{Set.rangeFactorization}(q) : X \twoheadrightarrow \operatorname{Set.range}(q)$ denotes the canonical surjection sending each $x \in X$ to $\langle q(x), \langle x, \operatorname{rfl}\rangle\rangle$.
:::

---

## 2.2 The Dao-Name Boundary Theorem, Relative Complement Expansion, and Direct-Image Saturation

Our first theorem packages the Dao-name boundary criterion, the horizon-expansion law for relative negation, and the exact fiber-saturation condition under which a coarse surjective readout preserves complementation.

::: {#thm-phil-ch02-dao-boundary-and-relative-complement .theorem lean="D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.concept_boundary_iff_nonempty_remainder D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/Negation/RelativeComplement.relativeComplement_domain_extension_disjoint D5/S3/ConceptDynamics/Negation/DirectImageComplementSaturation.image_complement_iff_saturated" title="Dao-Name Boundary Specialization, Relative Complement Expansion, and Direct-Image Complement Saturation"}
Let $X, B$ be types. In the Lean 4 kernel, the following three theorems hold regarding concept boundaries, relative negation, and complement preservation under surjective readouts:

1. **Dao-Name Boundary and Nonempty Remainder Criterion (`concept_boundary_iff_nonempty_remainder`)**: For any observation horizon $\operatorname{horizon} \subseteq X$ and concept subset $\operatorname{concept} \subseteq X$, the concept is a proper part of the horizon if and only if it is contained in the horizon and leaves a nonempty unnamed relative remainder:
   $$\operatorname{concept} \subset \operatorname{horizon} \iff \operatorname{concept} \subseteq \operatorname{horizon} \;\land\; (\operatorname{horizon} \setminus \operatorname{concept}).\operatorname{Nonempty}.$$
2. **Relative Complement Expansion Under Horizon Enlargement (`relative_complement_expansion`)**: Let $\operatorname{proposition} \subseteq X$ be contained in an initial horizon $\operatorname{oldUniverse}$ ($\operatorname{proposition} \subseteq \operatorname{oldUniverse}$), and let the initial horizon be contained in an enlarged horizon $\operatorname{newUniverse}$ ($\operatorname{oldUniverse} \subseteq \operatorname{newUniverse}$). Then the relative negation of the proposition in the enlarged horizon decomposes into its relative negation in the old horizon together with the newly admitted region:
   $$\operatorname{relativeNegation}(\operatorname{newUniverse},\; \operatorname{proposition}) = \operatorname{relativeNegation}(\operatorname{oldUniverse},\; \operatorname{proposition}) \;\cup\; (\operatorname{newUniverse} \setminus \operatorname{oldUniverse}).$$
   Moreover the two parts are disjoint (`relativeComplement_domain_extension_disjoint`): for arbitrary sets $A, U, V \subseteq X$, the old relative complement $U \setminus A$ and the newly admitted region $V \setminus U$ do not meet, so the decomposition above is a disjoint union.
3. **Fiber-Saturation Criterion for Direct Image of a Complement (`image_complement_iff_saturated`)**: Let $f : X \to B$ be a surjective readout ($\operatorname{Function.Surjective} f$) and let $A \subseteq X$ be any state subset. The direct image of the complement $A^c$ under $f$ equals the complement of the direct image $f(A)$ in $B$ if and only if $A$ is a union of complete readout fibers of $f$ (that is, $A = f^{-1}(f(A))$):
   $$f \mathbin{''} A^c = (f \mathbin{''} A)^c \iff A = f \mathbin{{}^{-1}\!'} (f \mathbin{''} A).$$
:::

::: proof
1. In `DaoConceptBoundarySpecialization.lean`, by the set-theoretic characterization of strict inclusion `Set.ssubset_iff_exists`, $\operatorname{concept} \subset \operatorname{horizon}$ holds if and only if $\operatorname{concept} \subseteq \operatorname{horizon}$ and there exists a witness $x \in \operatorname{horizon}$ with $x \notin \operatorname{concept}$, which is definitionally $(\operatorname{horizon} \setminus \operatorname{concept}).\operatorname{Nonempty}$.
2. In `RelativeNegation.lean`, for any $x \in X$, if $x \in \operatorname{newUniverse} \setminus \operatorname{proposition}$, case-splitting on $x \in \operatorname{oldUniverse}$ places $x$ either in $\operatorname{oldUniverse} \setminus \operatorname{proposition}$ or in $\operatorname{newUniverse} \setminus \operatorname{oldUniverse}$; conversely, if $x \in \operatorname{oldUniverse} \setminus \operatorname{proposition}$, then $\operatorname{oldUniverse} \subseteq \operatorname{newUniverse}$ gives $x \in \operatorname{newUniverse} \setminus \operatorname{proposition}$, while if $x \in \operatorname{newUniverse} \setminus \operatorname{oldUniverse}$, then $\operatorname{proposition} \subseteq \operatorname{oldUniverse}$ ensures $x \notin \operatorname{proposition}$. Disjointness only uses $U \setminus A \subseteq U$ together with the fact that $V \setminus U$ misses $U$.
3. In `DirectImageComplementSaturation.lean`, since $A \subseteq f^{-1}(f(A))$ always holds (`Set.subset_preimage_image`), if $f(A^c) = (f(A))^c$ and $x \in f^{-1}(f(A))$ (so $f(x) \in f(A)$), assuming $x \notin A$ would imply $f(x) \in f(A^c) = (f(A))^c$, a contradiction; hence $A = f^{-1}(f(A))$. Conversely, if $A = f^{-1}(f(A))$, then $f(A^c) = f((f^{-1}(f(A)))^c) = \operatorname{Set.range}(f) \setminus f(A)$ (`Set.image_compl_preimage`), which equals $(f(A))^c$ because $f$ is surjective ($\operatorname{Set.range}(f) = B$). The full proof is checked by the Lean kernel.
:::

Clause 3 of Theorem [@thm-phil-ch02-dao-boundary-and-relative-complement] (`image_complement_iff_saturated`) provides a sharp mathematical lens for reading Zhuangzi's *Qiwulun*: why do disputants in ordinary discourse constantly fall into the paradox where "that is also a this, and this is also a that"? Because the shared public readout $f : X \twoheadrightarrow B$ is coarse-grained! For any underlying state set $A \subseteq X$, surjectivity of $f$ guarantees $(f(A))^c \subseteq f(A^c)$; however, whenever $A$ **fails to saturate a readout fiber** $f^{-1}(b)$—meaning that the single fiber $f^{-1}(b)$ contains both a state $x_1 \in A$ ("this") and a state $x_2 \in A^c$ ("that/not-this")—the public coordinate $b$ belongs **simultaneously to the positive image $f(A)$ and to the negative image $f(A^c)$**! At that mixed fiber $b$, we have $f(A) \cap f(A^c) \ne \emptyset$ and $f(A^c) \supsetneq (f(A))^c$: at the level of the coarse readout $f$, the appearance of affirmation and the appearance of negation inseparably overlap.

This asymmetry deserves a theorem of its own: **pulling** a horizon and a proposition back along a readout to the underlying states leaves relative negation intact, while **pushing** an underlying proposition forward to appearances can distort the complement.

::: {#thm-phil-ch02-pullback-preserves-relative-negation .theorem lean="D5/S3/ConceptDynamics/Negation/RelativeComplement.preimage_relativeComplement D5/S3/ConceptDynamics/Negation/RelativeComplement.image_complement_counterexample" title="Pullback Preserves Relative Negation; Direct Image Distorts Complements"}
1. **Pullback preserves relative negation (`preimage_relativeComplement`)**: For any map $q : X \to Y$ and sets $U, A \subseteq Y$,
   $$q^{-1}(U \setminus A) = q^{-1}(U) \setminus q^{-1}(A).$$
2. **Direct image does not preserve complements (`image_complement_counterexample`)**: For the surjective readout $q = \operatorname{Prod.fst} : \operatorname{Bool} \times \operatorname{Bool} \to \operatorname{Bool}$ and the singleton $A = \{(\mathtt{false}, \mathtt{false})\}$, one has $q(A^c) \ne (q(A))^c$.
:::

::: proof
Clause 1 unfolds pointwise: $x \in q^{-1}(U \setminus A)$ holds exactly when $q(x) \in U$ and $q(x) \notin A$, that is, when $x \in q^{-1}(U)$ and $x \notin q^{-1}(A)$. In clause 2, $(\mathtt{false}, \mathtt{true}) \in A^c$ and $q(\mathtt{false}, \mathtt{true}) = \mathtt{false}$, so $\mathtt{false} \in q(A^c)$; yet $\mathtt{false} = q(\mathtt{false}, \mathtt{false}) \in q(A)$, so $\mathtt{false} \notin (q(A))^c$. Here $A$ fills only half of the fiber $q^{-1}(\mathtt{false})$, which is exactly the unsaturated case of clause 3 above. The full proof is checked by the Lean kernel.
:::

For the dispute between "this" and "that", the lesson is concrete: as long as the two parties return to the same underlying states and check there (pullback), "not-this" has a definite extension in every horizon; disagreement only arises after the underlying states have been compressed into coarse appearances (pushforward).

---

## 2.3 Observable Event Algebra Duality and the Boolean Representation Theorem

If non-saturated sets produce overlapping positive and negative appearances under a coarse readout, which events are genuinely determinable through a concept readout $q : \operatorname{Concept} X O$, and how does the Boolean algebra of observable events transform when an observer refines $q$ into a finer concept $r$?

::: {#thm-phil-ch02-observable-event-algebra-duality .theorem lean="D5/S3/ConceptDynamics/RefinementAlgebra/EventSeparationCharacterization.event_separation_characterization D5/S3/ConceptDynamics/RefinementAlgebra/ObservableEventAlgebraDuality.observable_event_algebra_duality D5/S3/ConceptDynamics/RefinementAlgebra/ObservableEventAlgebraRepresentation.observable_event_algebra_representation" title="Observable Event Separation Criterion, Refinement-Algebra Duality, and Unique Boolean Representation"}
Let $X, O, Q$ be types in the same universe, and let $q : \operatorname{Concept} X O$ and $r : \operatorname{Concept} X Q$ be concept readouts on $X$. In the Lean 4 kernel, the following three theorems hold:

1. **Pointwise Fiber Separation by Observable Events (`event_separation_characterization`)**: Two states $x, y \in X$ share the same readout fiber of $q$ (that is, $\operatorname{Setoid.ker} q\; x\; y$, or $q(x) = q(y)$) if and only if every event observable through $q$ assigns $x$ and $y$ the exact same membership truth value:
   $$\operatorname{Setoid.ker} q\; x\; y \iff \forall \operatorname{event} \in \operatorname{observableEventAlgebra}(q),\; (x \in \operatorname{event} \leftrightarrow y \in \operatorname{event}).$$
2. **Threefold Duality of Realized-Range Refinement, Kernel Inclusion, and Event-Algebra Inclusion (`observable_event_algebra_duality`)**: Projecting $q$ and $r$ onto their realized ranges $\operatorname{Set.rangeFactorization}(q)$ and $\operatorname{Set.rangeFactorization}(r)$, both of the following equivalences hold:
   - (i) **Realized-range refinement is equivalent to reverse kernel inclusion**:
     $$\operatorname{Refines}\big(\operatorname{Set.rangeFactorization} q\big)\big(\operatorname{Set.rangeFactorization} r\big) \iff \operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q;$$
   - (ii) **Reverse kernel inclusion is equivalent to forward event-algebra inclusion**:
     $$\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q \iff \operatorname{observableEventAlgebra}(q) \subseteq \operatorname{observableEventAlgebra}(r).$$
3. **Unique Powerset Representation of the Observable Event Boolean Algebra (`observable_event_algebra_representation`)**: There exists a **unique** Boolean subalgebra order isomorphism
   $$\operatorname{representation} : \operatorname{observableEventBooleanAlgebra}(q) \;\simeq_o\; \operatorname{Set}(\operatorname{Set.range} q)$$
   satisfying the direct-image computation rule on every observable event:
   $$\forall \operatorname{event},\quad \operatorname{representation}(\operatorname{event}) = \operatorname{Set.rangeFactorization} q \mathbin{''} (\operatorname{event} : \operatorname{Set} X).$$
:::

::: proof
1. In `EventSeparationCharacterization.lean`, if $q(x) = q(y)$, the definition of `observableEventAlgebra q` immediately yields $x \in \operatorname{event} \leftrightarrow y \in \operatorname{event}$ for every observable event; conversely, testing against the single-fiber event $\operatorname{fiber} := \{\operatorname{state} \in X \mid q(\operatorname{state}) = q(x)\} \in \operatorname{observableEventAlgebra}(q)$ transfers $x \in \operatorname{fiber}$ to $y \in \operatorname{fiber}$, giving $q(x) = q(y)$.
2. In `ObservableEventAlgebraDuality.lean`, since $\operatorname{Set.rangeFactorization} q$ and $\operatorname{Set.rangeFactorization} r$ are surjective and have kernels equal to $\operatorname{Setoid.ker} q$ and $\operatorname{Setoid.ker} r$, applying `effective_refines_iff_reverse_kernel` from Chapter 1 yields (i). For (ii), if $\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q$, then $r(x) = r(y) \implies q(x) = q(y)$, so any event constant on $q$-fibers is constant on $r$-fibers; conversely, if $\operatorname{observableEventAlgebra}(q) \subseteq \operatorname{observableEventAlgebra}(r)$ and $r(x) = r(y)$, testing the $q$-fiber $\{\operatorname{state} \mid q(\operatorname{state}) = q(x)\}$ shows $q(x) = q(y)$.
3. In `ObservableEventAlgebraRepresentation.lean`, the forward map sends each fiber-constant $\operatorname{event}$ to $\operatorname{Set.rangeFactorization} q \mathbin{''} \operatorname{event}$, while the inverse pulls $\operatorname{observed} \subseteq \operatorname{Set.range} q$ back to $(\operatorname{Set.rangeFactorization} q)^{-1}(\operatorname{observed})$. Fiber-constancy ensures that preimage composed with image is the identity on observable events, while surjectivity of $\operatorname{Set.rangeFactorization} q$ ensures that image composed with preimage is the identity on subsets of $\operatorname{Set.range} q$ (`Set.image_preimage_eq`). Both directions preserve inclusion, establishing the order isomorphism `observableEventRepresentation q`, and uniqueness `∃!` follows from `OrderIso.ext` and function extensionality. The full proof is checked by the Lean kernel.
:::

---

## 2.4 Finite Audit of Horizon Expansion and Mixed-Fiber Overlap in the *Qiwulun*

We now work through a concrete finite example demonstrating how Theorems [@thm-phil-ch02-dao-boundary-and-relative-complement] and [@thm-phil-ch02-observable-event-algebra-duality] turn Laozi's "unnamed remainder" and Zhuangzi's "mutual arising of this and that" into transparent set calculations.

::: {#ex-phil-ch02-qiwulun-horizon-expansion-and-fiber-mix .example title="Relative-Negation Shift Under Four-State Horizon Expansion and Mixed-Fiber Overlap Under a Three-Value Surjective Readout"}
Let the underlying state carrier be the four-element set $X = \{s_1, s_2, s_3, s_4\}$.

**Part I: How Horizon Expansion Shifts the Relative Negation of a Fixed Concept (Theorem [@thm-phil-ch02-dao-boundary-and-relative-complement], clauses (1)–(2)).**
Suppose an observer initially admits only the three-state horizon $U_{\mathrm{old}} = \{s_1, s_2, s_3\}$ and names a positive concept $P = \{s_1\}$ (for instance, "daylight").

- **Dao-name boundary inside the initial horizon**: Since $P = \{s_1\} \subseteq U_{\mathrm{old}}$ and the relative remainder $U_{\mathrm{old}} \setminus P = \{s_2, s_3\}$ is nonempty, `concept_boundary_iff_nonempty_remainder` certifies that $P$ is a proper part of $U_{\mathrm{old}}$ ($P \subset U_{\mathrm{old}}$), with relative negation
  $$\operatorname{relativeNegation}(U_{\mathrm{old}}, P) = U_{\mathrm{old}} \setminus P = \{s_2, s_3\}.$$
- **Growth of negation under horizon expansion**: When the observer's horizon expands to $U_{\mathrm{new}} = \{s_1, s_2, s_3, s_4\}$ by admitting state $s_4$, the extension of the positive concept $P = \{s_1\}$ does not change by a single element, yet its relative negation expands by `relative_complement_expansion` to
  $$\operatorname{relativeNegation}(U_{\mathrm{new}}, P) = (U_{\mathrm{old}} \setminus P) \;\cup\; (U_{\mathrm{new}} \setminus U_{\mathrm{old}}) = \{s_2, s_3\} \;\cup\; \{s_4\} = \{s_2, s_3, s_4\}.$$
  Even when the positive designation $P$ remains completely fixed, "not-$P$" shifts systematically with the ambient horizon $U$.

**Part II: Mixed Fibers and "This-That Overlap" Under a Coarse Surjective Readout (Theorem [@thm-phil-ch02-dao-boundary-and-relative-complement], clause (3), and Theorem [@thm-phil-ch02-observable-event-algebra-duality]).**
Fixing the full carrier $X = \{s_1, s_2, s_3, s_4\}$, let the public readout $f : X \twoheadrightarrow B = \{b_{\mathrm{this}}, b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ be the three-value surjection defined by
$$f(s_1) = b_{\mathrm{this}}, \qquad f(s_2) = f(s_3) = b_{\mathrm{mix}}, \qquad f(s_4) = b_{\mathrm{that}}.$$
Thus $f$ has two singleton fibers $f^{-1}(b_{\mathrm{this}}) = \{s_1\}$ and $f^{-1}(b_{\mathrm{that}}) = \{s_4\}$, together with one **mixed fiber** $f^{-1}(b_{\mathrm{mix}}) = \{s_2, s_3\}$. By Theorem [@thm-phil-ch02-observable-event-algebra-duality], clause (3) (`observable_event_algebra_representation`), the Boolean algebra of events observable through $f$ is isomorphic to $\mathcal{P}(B)$ and contains exactly $2^{|B|} = 2^3 = 8$ fiber-saturated events (out of the $2^4 = 16$ subsets in $\mathcal{P}(X)$).

Compare the behavior of a fiber-saturated subset $A_{\mathrm{sat}}$ and a non-saturated subset $A_{\mathrm{mix}}$ that slices through the mixed fiber $\{s_2, s_3\}$:

| Subset $A \subseteq X$ | Underlying Complement $A^c = X \setminus A$ | Saturated Hull $f^{-1}(f(A))$ | Complement of Image $(f(A))^c$ | Image of Complement $f(A^c)$ | Does $f(A^c) = (f(A))^c$ Hold? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Saturated** $A_{\mathrm{sat}} = \{s_1, s_2, s_3\}$ | $\{s_4\}$ | $\{s_1, s_2, s_3\} = A_{\mathrm{sat}}$ | $\{b_{\mathrm{this}}, b_{\mathrm{mix}}\}^c = \{b_{\mathrm{that}}\}$ | $f(\{s_4\}) = \{b_{\mathrm{that}}\}$ | **Yes** ($A_{\mathrm{sat}} \in \operatorname{observableEventAlgebra}(f)$) |
| **Non-Saturated** $A_{\mathrm{mix}} = \{s_1, s_2\}$ | $\{s_3, s_4\}$ | $\{s_1, s_2, s_3\} \supsetneq A_{\mathrm{mix}}$ | $\{b_{\mathrm{this}}, b_{\mathrm{mix}}\}^c = \{b_{\mathrm{that}}\}$ | $f(\{s_3, s_4\}) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ | **No** (Positive and negative overlap at $b_{\mathrm{mix}}$!) |

Look at the exact set arithmetic for the non-saturated concept $A_{\mathrm{mix}} = \{s_1, s_2\}$ in the second row:

- At the underlying level, $s_2 \in A_{\mathrm{mix}}$ ("this") and $s_3 \in A_{\mathrm{mix}}^c$ ("that/not-this") are disjoint;
- Because the public readout $f$ merges $s_2$ and $s_3$ into the single mixed coordinate $b_{\mathrm{mix}}$ (so that the saturated hull $f^{-1}(f(A_{\mathrm{mix}})) = \{s_1, s_2, s_3\} \ne A_{\mathrm{mix}}$), the positive public image $f(A_{\mathrm{mix}}) = \{b_{\mathrm{this}}, b_{\mathrm{mix}}\}$ and the negative public image $f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ collide at $b_{\mathrm{mix}}$:
  $$f(A_{\mathrm{mix}}) \cap f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}\} \ne \emptyset, \qquad f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\} \supsetneq \{b_{\mathrm{that}}\} = (f(A_{\mathrm{mix}}))^c.$$
Only when the observer refines the readout from $f$ to a finer concept $r$ that separates $s_2$ from $s_3$ ($\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} f$) does `observable_event_algebra_duality` admit $A_{\mathrm{mix}}$ into the enlarged observable event algebra $\operatorname{observableEventAlgebra}(r)$ and restore non-overlapping Boolean complementation.
:::

---

## 2.5 Comparative Philosophical Horizon: Laozi on the Named and the Unnamed, Zhuangzi's Equalization, and Kant's Limit Concepts

::: {#rem-phil-ch02-laozi-zhuangzi-and-kant-limit-concepts .remark title="Historical and Comparative Coordinates: Laozi Chapter 1, Zhuangzi's Qiwulun, and Kant's Grenzbegriff (Noumenon)"}
Placing our formal theorems in conversation with the primary texts of Daoism and Kantian critical philosophy clarifies three central lessons regarding language, perspective, and metaphysical boundaries:

1. **The Formal Architecture of *Laozi* Chapter 1 ("The Unnamed Is the Beginning of Heaven and Earth; the Named Is the Mother of the Ten Thousand Things")**: Chapter 1 of the *Laozi* does not advocate abolishing language; rather, it articulates the structural complementarity between the unnamed horizon as a whole and determinate conceptual cuts within it. Alongside `concept_boundary_iff_nonempty_remainder`, `DaoConceptBoundarySpecialization.lean` proves two boundary lemmas: the relative opposite of the empty concept is the whole horizon (`empty_concept_opposite_is_whole`: $H \setminus \emptyset = H$), whereas taking the whole horizon as a single concept leaves no relative remainder (`whole_horizon_leaves_no_remainder`: $H \setminus H = \emptyset$), while any concept inside the horizon and its relative opposite jointly cover the horizon (`relative_opposite_and_concept_cover_horizon`: $(H \setminus C) \cup C = H$). Only because every determinate name $C \subset H$ is a proper part leaving a nonempty unnamed remainder $H \setminus C \ne \emptyset$ can naming differentiate the "ten thousand things" without mistaking a partial cut for the unconditioned whole.
2. **Zhuangzi's *Qiwulun* ("A Road Is Made by Walking It; Things Are So by Being Called So") and Fiber Saturation**: In the *Qiwulun*, Zhuangzi diagnoses the endless disputes between Confucians and Mohists ("affirming what the other denies and denying what the other affirms") by noting that "things become so by being called so" (*wu wei zhi er ran*). In the language of `image_complement_iff_saturated` and `observable_event_algebra_representation`, every well-defined Boolean algebra of "so / not-so" events $\operatorname{observableEventBooleanAlgebra}(q)$ is relative to a specified conceptual readout $q$ and canonically isomorphic to $\mathcal{P}(\operatorname{Set.range} q)$. When rival schools project non-saturated private partitions $A$ and $A^c$ onto a coarse public vocabulary $f$, they inevitably generate mixed fibers $b_{\mathrm{mix}} \in f(A) \cap f(A^c)$ where affirmation and negation interpenetrate. Zhuangzi's call to "illuminate things in the light of heaven" (*mo ruo yi ming*, *zhao zhi yu tian*) corresponds formally to recognizing how observable event algebras depend dually on the underlying readout kernels $\operatorname{Setoid.ker} q$.
3. **Cross-Tradition Comparison with Kant's "Limit Concept" (*Grenzbegriff* / *Noumenon*) in the *Critique of Pure Reason***: In the chapter "On the Ground of the Distinction of All Objects in General into Phenomena and Noumena" (A255/B310-311), Immanuel Kant argues that the *noumenon* in the negative sense is not a special intelligible object accessible to a higher intuition, but a **limit concept (*Grenzbegriff*)** whose sole legitimate epistemic office is to **curb the pretension of sensible cognition** by marking that our current experiential horizon $U_{\mathrm{old}}$ does not exhaust all possible being. This negative limit concept resonates directly with `concept_boundary_iff_nonempty_remainder` and `relative_complement_expansion`: in our interpretive model (`MODEL`), both Laozi's unnamed remainder and Kant's negative *Grenzbegriff* correspond to the nonempty boundary $H \setminus C$ and the open frontier $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$ that keep every determinate concept $C \subset H$ proper and open to horizon expansion. The key philosophical difference is that whereas Kant treats the forms of human sensibility and the twelve categories as a single static horizon, Laozi, Zhuangzi, and Formal Concept Dynamics treat both the horizon $U$ and the conceptual cut $q$ as dynamically evolving.

In the two companion subchapters that follow, we develop Laozi's Dao-name boundary and Zhuangzi's perspectival commutation to their full technical depth:

- In [2.1 Laozi on the Named and the Nameless, Naming Cut Limits, and Definition Escape Kernels](ch02-s01-laozi-nameless-boundary-and-apophatic-cuts.md), we prove the countability of stratified naming systems, measure conservation of the unnamed dark side across countable naming families on atomless continua, and the failure of unrestricted dense naming boundaries ([@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation]); we establish the proper-part specialization of the distinguished token `daoName`, the zero-remainder limit of the whole horizon, the kernel-and-range criterion for local-to-global atlas exactness, and the separation between locally compatible families and global source states ([@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness]); and we prove the blind-kernel obstruction dichotomy and relative semantic diagonal escape theorems ([@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal]), formalizing *Laozi* Chapter 32 on "knowing where to stop" and Wang Bi's *Outline of the Laozi*.
- In [2.2 Zhuangzi's Qiwulun, That-and-This Co-Arising Duality, and Cross-Perspective Commutation](ch02-s02-zhuangzi-qiwulun-and-perspectival-commutation.md), we prove the exact frontier increment of relative negation under horizon expansion, the equivalence and strict coarseness of concept-relative identity, and plural identity disagreement across perspectives ([@thm-oph-ch02-s02-relative-negation-increment-and-plural-identity]); we establish unique surjective quotient descent and target-relative bi-interpretation answerability transport without global bijectivity—formalizing Zhuangzi's "Pivot of Dao" (*daoshu*) ([@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation]); and we demarcate the exact boundary between commuting descriptive announcements, mutually nondisturbing observations, faithful observation commutation, and non-commuting conflicting belief revisions on three states ([@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation]).

Once we recognize that conceptual cuts and horizons are not static molds, the next question arises immediately: **What happens when an observer or evaluation catalog turns back upon itself in self-reference, or when a current conceptual cut $q$ encounters an internal contradiction—a pair of states in the same fiber that evolve under a process $F$ into opposite outcomes? How does a conceptual system repair itself and achieve dialectical synthesis?** This brings us to Volume II, [Chapter 3](ch03-substrate-free-self-reference.md): Self-Reference, Fixed Points, and Minimal Dialectical Repair.
:::
