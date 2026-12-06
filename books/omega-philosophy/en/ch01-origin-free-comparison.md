# Chapter 1 Reference, Comparison, and Conceptual Cuts: Relative Position, the Four-Role Kernel, and Observation Boundaries

> "If every object in the universe were shifted together along the same direction while all mutual distances and relative arrangements remained intact, no internal observation could ever tell the two worlds apart."

Philosophical inquiry into what a situated observer can know begins with reflecting on **frames of reference** and **conceptual cuts**. When we judge two states to be "the same" or "different," does that distinction depend on an absolute coordinate origin perched above all things, or does it arise from relative comparisons and classifying readouts performed inside the state space?

In 1715-1716, G. W. Leibniz challenged the foundations of Newtonian metaphysics in his correspondence with Samuel Clarke through a classic thought experiment: suppose space were an absolute container independent of objects, equipped with a privileged origin $a_0$; if God shifted every material body in the universe three feet to the right while preserving all pairwise differences $x - y$, any internal readout invariant under global translation would remain unchanged. Because the two worlds are indistinguishable across all possible internal observations, Leibniz argued, an absolute origin that differs between them is an empty metaphysical fiction. Across the ancient world in Warring States China, the later Mohist school in the *Mohist Canon* (*Mo Jing*, comprising *Canons A* and *Explanations A*) analyzed the interplay of sameness and difference (*tong yi jiao de*) and measurement standards (*fa*), reaching a parallel insight: every comparison (*bi*) requires a concrete classifying standard—such as a compass for circularity or a carpenter's square for rectangularity—to draw boundaries of sameness and difference among objects, whereas sameness or difference detached from all criteria of comparison is vacuous.

::: {.film src="cuts-without-origin"}
Animation: after the number line is shifted by $3$, no shift-invariant single-point readout can tell the two worlds apart, while the pair difference $x - y$ survives; two cuts each split four two-bit states into two fibers, their join intersects the two kernels, and the common coarsening chains all four states together ([@thm-phil-ch01-no-absolute-origin-and-cut-kernel], [@thm-phil-ch01-concept-fiber-and-universal-join]).
:::

This chapter brings Leibniz's relational argument and the Mohist theory of standards into Formal Concept Dynamics. We first prove that on any nontrivial candidate origin space acted upon pretransitively by a symmetry group (such as global translations), every invariant internal readout is necessarily constant, admitting neither a left-inverse decoder nor an internal origin-duplicating process (`no_absolute_origin_reconstruction`). We then establish the four-role kernel (`CUT`, `FLOW`, `ADMIT`, `ANCHOR`) of the **C-IRPT** (Concept-Interface-Remainder-Process-Topology) architecture together with its canonical quotient-cut normal form (`cutKernel_relation_iff`, `quotient_cut_kernel_normal_form`), and prove dependent concept fiber decomposition (`concept_fiber_decomposition`), universal least common refinement via product joins (`concept_join_universal`), and the order duality between effective concept classes and equivalence-relation lattices (`concept_kernel_order_duality`).

---

## 1.1 Unrecoverability of an Absolute Origin and the C-IRPT Four-Role Kernel

Why is an internal observer unable to reconstruct an "absolute background origin" yet fully capable of establishing objective relative differences and conceptual boundaries?

The answer lies in distinguishing two fundamentally different mathematical carriers: first, a **single absolute-origin candidate space $A$** on which a symmetry group $G$ acts transitively (for any two candidate origins $a, b \in A$, there exists $g \in G$ such that $g \cdot a = b$); second, **the quotient equivalence classes carved out on a state space $X$ by a classifying readout map $q : X \to B$**. On the candidate origin space $A$, as soon as an internal observer's readout $\operatorname{readout} : A \to Y$ respects symmetry invariance $\operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$, transitivity immediately forces the readout to take the exact same value on every candidate origin.

Within the state space $X$, by contrast, an observer organizes experience by constructing decidable equivalence kernels (`DecidableKernel`) along the four primitive semantic axes (`PrimitiveAxis`) of the C-IRPT architecture:

1. **The Conceptual Cut Role (`CUT`)**: given a classifying readout $q : X \to B$ into a target type with decidable equality, its cut kernel `cutKernel q` identifies states that yield the same readout value: $x \sim_{\mathrm{cut}} y \iff q(x) = q(y)$.
2. **The Process Flow Role (`FLOW`)**: given a one-step evolution or action map $\operatorname{flow} : X \to Y$, its flow kernel `flowKernel flow` identifies states that produce identical evolved outputs: $x \sim_{\mathrm{flow}} y \iff \operatorname{flow}(x) = \operatorname{flow}(y)$.
3. **The Domain Admissibility Role (`ADMIT`)**: given a decidable admission predicate $\operatorname{admit} : X \to \mathrm{Prop}$, its admission kernel `admitKernel admit` remembers only whether two states share the same admissibility truth value: $x \sim_{\mathrm{admit}} y \iff (\operatorname{admit}(x) \leftrightarrow \operatorname{admit}(y))$.
4. **The Pointed Anchor Role (`ANCHOR`)**: given a concrete reference state $a \in X$ in a carrier with decidable equality, its anchor kernel `anchorKernel a` tests whether states coincide with that chosen anchor: $x \sim_{\mathrm{anchor}} y \iff ((x = a) \leftrightarrow (y = a))$.

Notice the sharp epistemological distinction between `ANCHOR` and an "absolute background origin": an anchor $a \in X$ is a concrete witness state explicitly selected inside the state space (like a chosen measuring rod in an experiment), not an external origin postulated above the state space and expected to remain invariant under global symmetry translations. Crucially, regardless of which of the four roles an observer employs, its observable content reduces without loss to a **canonical quotient cut** projecting onto the quotient space.

::: {#def-phil-ch01-origin-free-comparison-and-cut .definition title="Translation-Invariant Readouts, C-IRPT Decidable Kernels, and Concept Refinement (DecidableKernel, ConceptFiber & Refines)"}
Let $X, A, B, C, D, Y$ be types, and let $G$ be a group acting on a candidate origin space $A$ (`[Group G] [MulAction G A]`).

1. **Pretransitive Symmetry Action and Invariant Readout**: The group action is **pretransitive** (`MulAction.IsPretransitive G A`) if for all $a, b \in A$ there exists $g \in G$ such that $g \cdot a = b$. A readout map $\operatorname{readout} : A \to Y$ is **action-invariant** if $\operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$ for all $g \in G$ and $a \in A$.
2. **Decidable Kernel and Canonical Quotient Cut (`DecidableKernel` & `quotientCut`)**: A **decidable kernel** $K : \operatorname{DecidableKernel} X$ on $X$ consists of a binary relation $K.\operatorname{relation} : X \to X \to \mathrm{Prop}$, a proof $K.\operatorname{equivalence}$ that it is an equivalence relation, and a pairwise decision procedure $K.\operatorname{decidableRelation}$. Writing $K.\operatorname{toSetoid}$ for the induced setoid (`Setoid X`), its **canonical quotient cut** is the quotient projection
   $$K.\operatorname{quotientCut} : X \to \operatorname{Quotient}(K.\operatorname{toSetoid}), \qquad x \longmapsto [x]_K.$$
3. **Concept Readouts, Dependent Concept Fibers, and Concept Refinement (`Concept`, `ConceptFiber`, `Refines`, `conceptJoin`)**:
   - A **concept** (`Concept X B`) is a readout function $q_C : X \to B$; its **dependent concept fiber** over a coordinate $b \in B$ is the dependent pair type $\operatorname{ConceptFiber}(q_C, b) := \sum_{x : X} (q_C(x) = b)$.
   - A concept $q_D : \operatorname{Concept} X D$ **refines** a coarser concept $q_C : \operatorname{Concept} X C$, written $\operatorname{Refines} q_C q_D$, if there exists a factoring map $\operatorname{factor} : D \to C$ such that $q_C = \operatorname{factor} \circ q_D$.
   - The **joint concept** (`conceptJoin q_C q_D`) of $q_C : \operatorname{Concept} X C$ and $q_D : \operatorname{Concept} X D$ is the product readout $x \mapsto (q_C(x), q_D(x)) \in C \times D$.
   - An **effective concept presentation** (`EffectiveConcept X`) consists of a coordinate type $\operatorname{Coordinate}$, a readout $\operatorname{readout} : X \to \operatorname{Coordinate}$, and a surjectivity proof $\operatorname{effective} : \operatorname{Function.Surjective}(\operatorname{readout})$; the antisymmetrization quotient of effective concepts under mutual refinement ($C \le D \land D \le C$) is denoted $\operatorname{ConceptClass} X$.
:::

---

## 1.2 The Absolute-Origin Reconstruction Obstruction and Quotient-Cut Normal Form

Using Definition [@def-phil-ch01-origin-free-comparison-and-cut], we can formulate Leibniz's epistemological critique of absolute origins and the C-IRPT quotient-cut reduction as our first core theorem.

::: {#thm-phil-ch01-no-absolute-origin-and-cut-kernel .theorem lean="D5/S3/Observer/Naturality/InvariantOriginRecoveryObstruction.no_absolute_origin_reconstruction D5/S3/ConceptDynamics/CIRPT/PrimitiveKernel.cutKernel_relation_iff D5/S3/ConceptDynamics/CIRPT/QuotientCutNormalForm.quotient_cut_kernel_normal_form" title="Absolute-Origin Reconstruction Obstruction and C-IRPT Quotient-Cut Normal Form"}
In the Lean 4 formalization, the following three results hold regarding invariant internal readouts under pretransitive group actions and the quotient-cut reduction of C-IRPT decidable kernels:

1. **Absolute-Origin Reconstruction Obstruction (`no_absolute_origin_reconstruction`)**: Let a group $G$ act pretransitively (`[MulAction.IsPretransitive G A]`) on a nontrivial candidate origin type $A$ (`[Nontrivial A]`), and let $\operatorname{readout} : A \to Y$ be an internal readout invariant under $G$ ($\forall g \in G,\; \forall a \in A,\; \operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$). Then all four of the following hold simultaneously:
   - (i) **Constancy of internal readout**: $\forall a, b \in A,\; \operatorname{readout}(a) = \operatorname{readout}(b)$;
   - (ii) **Impossibility of a left-inverse decoder**: $\neg \big(\exists \operatorname{decoder} : Y \to A,\; \operatorname{Function.LeftInverse}\;\operatorname{decoder}\;\operatorname{readout}\big)$;
   - (iii) **Impossibility of an origin duplicator**: $\neg \big(\exists \operatorname{duplicate} : Y \to A \times A,\; \forall a \in A,\; \operatorname{duplicate}(\operatorname{readout}(a)) = (a, a)\big)$;
   - (iv) **Existence of an indistinguishable distinct origin pair**: $\exists a, b \in A,\; a \ne b \;\land\; \operatorname{readout}(a) = \operatorname{readout}(b)$.
2. **Conceptual Cut Kernel Reflection (`cutKernel_relation_iff`)**: Let $B$ have decidable equality (`[DecidableEq B]`) and let $q : X \to B$ be any classifying readout. For any two states $x, y \in X$, they are related by `cutKernel q` if and only if their readout values are equal:
   $$(\operatorname{cutKernel} q).\operatorname{relation}\; x\; y \iff q(x) = q(y).$$
3. **Quotient-Cut Kernel Normal Form (`quotient_cut_kernel_normal_form`)**: For any decidable kernel $K : \operatorname{DecidableKernel} X$ on $X$ (whether induced by `CUT`, `FLOW`, `ADMIT`, or `ANCHOR`) and any $x, y \in X$, the original kernel relation $K.\operatorname{relation}\; x\; y$ holds if and only if $x$ and $y$ have identical images under the canonical quotient cut $K.\operatorname{quotientCut}$:
   $$K.\operatorname{relation}\; x\; y \iff K.\operatorname{quotientCut}(x) = K.\operatorname{quotientCut}(y).$$
:::

::: proof
1. In `InvariantOriginRecoveryObstruction.lean`, for any $a, b \in A$, pretransitivity `MulAction.exists_smul_eq` yields $g \in G$ with $g \cdot a = b$, so $\operatorname{readout}(a) = \operatorname{readout}(g \cdot a) = \operatorname{readout}(b)$, proving (i). By `Nontrivial A` (`exists_pair_ne A`), there exist $a \ne b$ in $A$, which together with (i) establishes (iv). If a left-inverse $\operatorname{decoder}$ existed, then $a = \operatorname{decoder}(\operatorname{readout}(a)) = \operatorname{decoder}(\operatorname{readout}(b)) = b$, contradicting $a \ne b$ and proving (ii); if a duplicator $\operatorname{duplicate}$ existed, then $(a, a) = \operatorname{duplicate}(\operatorname{readout}(a)) = \operatorname{duplicate}(\operatorname{readout}(b)) = (b, b)$, and taking `Prod.fst` again yields the contradiction $a = b$, proving (iii).
2. In `PrimitiveKernel.lean`, the underlying relation of `cutKernel q` is definitionally `fun x y => q x = q y`, so the equivalence holds by `Iff.rfl`.
3. In `QuotientCutNormalForm.lean`, $K.\operatorname{quotientCut}$ is defined as `Quotient.mk K.toSetoid`; by the fundamental quotient equality theorem `Quotient.eq`, `K.quotientCut x = K.quotientCut y` holds if and only if `K.toSetoid x y` holds, which is definitionally `K.relation x y`. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] juxtaposes two foundational epistemological facts: whenever a putative "absolute origin" lies on an unmarked transitive symmetry orbit, no symmetry-respecting internal observer can ever decode or duplicate that origin; conversely, every concrete distinction an observer makes inside the state space—whether via static classification (`CUT`), dynamical evolution (`FLOW`), domain admission (`ADMIT`), or a pointed standard (`ANCHOR`)—is canonically represented by the equality kernel of a quotient cut $K.\operatorname{quotientCut}$.

The obstruction theorem records only what cannot be done. Leibnizian relationalism also has a constructive side: once symmetry has erased absolute position, how much outside input does it take to pin down a description that moves *along with* the symmetry (an equivariant description) instead of staying invariant? A single anchor suffices.

::: {#thm-phil-ch01-equivariant-description-fixed-by-one-anchor .theorem lean="D5/S0/Diagonal/Equivariance/EquivariantExposure.equivariant_maps_eq_of_eq_at" title="One Anchor Fixes an Equivariant Description"}
Let a group $G$ act on types $X$ and $Y$, with the action on $X$ pretransitive (`[MulAction.IsPretransitive G X]`). If maps $f, h : X \to Y$ are both $G$-equivariant, that is, $f(g \cdot x) = g \cdot f(x)$ and $h(g \cdot x) = g \cdot h(x)$ for all $g \in G$ and $x \in X$, and they agree at some base point $x_0 \in X$ ($f(x_0) = h(x_0)$), then $f = h$.
:::

::: proof
For any $x \in X$, pretransitivity provides $g \in G$ with $g \cdot x_0 = x$, so $f(x) = f(g \cdot x_0) = g \cdot f(x_0) = g \cdot h(x_0) = h(g \cdot x_0) = h(x)$. The full proof is checked by the Lean kernel.
:::

Together the two theorems balance the relational ledger. An invariant readout on a transitive orbit must be constant and erases all positional information; an equivariant description is missing exactly one anchor, and once its value is fixed at a single point (the `ANCHOR` role of Definition [@def-phil-ch01-origin-free-comparison-and-cut]) it is determined uniquely along the whole orbit. The absolute origin cannot be recovered, but relative coordinates need only one convention.

---

## 1.3 Concept Fiber Decomposition, Universal Join Refinement, and Concept-Kernel Order Duality

Since every observational distinction is captured by a conceptual cut $q_C : X \to B$, how does a conceptual cut structure the state space $X$, and what algebraic laws govern the combination and ordering of multiple concepts?

::: {#thm-phil-ch01-concept-fiber-and-universal-join .theorem lean="D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition D5/S3/ConceptDynamics/ConceptJoinUniversal.concept_join_universal D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.concept_kernel_order_duality" title="Dependent Concept Fiber Decomposition, Universal Product Join, and Concept-Kernel Order Duality"}
Let $X$ be a state carrier type. In the Lean 4 kernel, the following three foundational theorems hold regarding fiber decomposition, joint refinement, and kernel duality:

1. **Canonical Dependent Concept Fiber Decomposition (`concept_fiber_decomposition`)**: For any coordinate type $B$ and concept readout $q_C : \operatorname{Concept} X B$, there is a canonical equivalence between the state space $X$ and the dependent sum ($\Sigma$-type) of all its concept fibers:
   $$\operatorname{Nonempty}\!\left(X \;\simeq\; \sum_{b : B} \operatorname{ConceptFiber}(q_C, b)\right).$$
2. **Universal Least Common Refinement of the Product Join (`concept_join_universal`)**: For any three concept readouts $q_C : \operatorname{Concept} X C$, $q_D : \operatorname{Concept} X D$, and $q_E : \operatorname{Concept} X E$, the product join $\operatorname{conceptJoin}(q_C, q_D) : X \to C \times D$ satisfies:
   - (i) **Factorization of the first component**: $\operatorname{Refines}\; q_C\; (\operatorname{conceptJoin}\; q_C\; q_D)$ (via $\operatorname{Prod.fst}$);
   - (ii) **Factorization of the second component**: $\operatorname{Refines}\; q_D\; (\operatorname{conceptJoin}\; q_C\; q_D)$ (via $\operatorname{Prod.snd}$);
   - (iii) **Universal property of common refinements**: any concept $q_E$ that refines both $q_C$ and $q_D$ necessarily refines their product join:
     $$\operatorname{Refines}\; q_C\; q_E \;\to\; \operatorname{Refines}\; q_D\; q_E \;\to\; \operatorname{Refines}\; (\operatorname{conceptJoin}\; q_C\; q_D)\; q_E.$$
3. **Order Duality Between Effective Concept Classes and Equivalence Relations (`concept_kernel_order_duality`)**: On the state space $X$, the operator mapping each mutual-refinement equivalence class of effective concepts to its readout equivalence kernel,
   $$\operatorname{conceptClassKernel} : \operatorname{ConceptClass} X \longrightarrow \operatorname{OrderDual}(\operatorname{Setoid} X), \qquad [C] \longmapsto \operatorname{Setoid.ker}(C.\operatorname{readout}),$$
   satisfies four structural laws:
   - (i) **Bijectivity**: $\operatorname{Function.Bijective}(\operatorname{conceptClassKernel})$ (arising from the order isomorphism $\operatorname{ConceptClass} X \simeq_o \operatorname{OrderDual}(\operatorname{Setoid} X)$);
   - (ii) **Duality between refinement and kernel inclusion**: for any effective concepts $C, D : \operatorname{EffectiveConcept} X$, $D$ refines $C$ if and only if the indiscernibility kernel of $D$ is contained in that of $C$:
     $$\operatorname{Refines}\; C.\operatorname{readout}\; D.\operatorname{readout} \iff \operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout});$$
   - (iii) **Kernel of the product join is the intersection of kernels**: for any $q_C : \operatorname{Concept} X C$ and $q_D : \operatorname{Concept} X D$,
     $$\operatorname{Setoid.ker}(\operatorname{conceptJoin}\; q_C\; q_D) = \operatorname{Setoid.ker}(q_C) \;\sqcap\; \operatorname{Setoid.ker}(q_D);$$
   - (iv) **Kernel of the common coarsening is the equivalence closure of the union**: writing $\operatorname{commonCoarsening}(q_C, q_D)$ for the quotient projection onto $\operatorname{Setoid.ker}(q_C) \sqcup \operatorname{Setoid.ker}(q_D)$, its kernel coincides with the equivalence closure of the union of the two kernels:
     $$\operatorname{Setoid.ker}(\operatorname{commonCoarsening}\; q_C\; q_D) = \operatorname{Relation.EqvGen.setoid}\big(\lambda x\, y \Rightarrow \operatorname{Setoid.ker} q_C\, x\, y \;\lor\; \operatorname{Setoid.ker} q_D\, x\, y\big).$$
:::

::: proof
1. In `ConceptFiberDecomposition.lean`, for each $b \in B$, the proof-relevant fiber $\operatorname{ConceptFiber}(q_C, b) = \operatorname{PSigma}(\lambda x \Rightarrow q_C(x) = b)$ is equivalent via `Equiv.psigmaEquivSubtype` to the subtype $\{x : X \mid q_C(x) = b\}$; applying `Equiv.sigmaCongrRight` across fibers and composing with the inverse of `Equiv.sigmaFiberEquiv q_C` constructs the explicit equivalence $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C, b)$.
2. In `ConceptJoinUniversal.lean`, $q_C = \operatorname{Prod.fst} \circ \operatorname{conceptJoin}(q_C, q_D)$ and $q_D = \operatorname{Prod.snd} \circ \operatorname{conceptJoin}(q_C, q_D)$ hold definitionally by function extensionality; if $q_C = f_C \circ q_E$ and $q_D = f_D \circ q_E$, pairing the factors into $e \mapsto (f_C(e), f_D(e))$ yields $\operatorname{conceptJoin}(q_C, q_D) = (f_C, f_D) \circ q_E$.
3. In `ConceptKernelOrderDuality.lean`, for effective concepts $C, D$, if $C.\operatorname{readout} = \operatorname{forget} \circ D.\operatorname{readout}$, then $D.\operatorname{readout}(x) = D.\operatorname{readout}(y)$ immediately implies $C.\operatorname{readout}(x) = C.\operatorname{readout}(y)$; conversely, if $\operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout})$, using the right inverse $\operatorname{representative} = \operatorname{Function.surjInv}(D.\operatorname{effective})$ of the surjective readout $D.\operatorname{readout}$ gives the factor $d \mapsto C.\operatorname{readout}(\operatorname{representative}(d))$ satisfying $C.\operatorname{readout} = \operatorname{factor} \circ D.\operatorname{readout}$, proving (ii). Lifting to the antisymmetrization quotient yields the order isomorphism `conceptKernelOrderIso` and hence (i). Clause (iii) follows from $(q_C(x), q_D(x)) = (q_C(y), q_D(y)) \iff q_C(x) = q_C(y) \land q_D(x) = q_D(y)$, while clause (iv) follows from `Setoid.ker_mk_eq` and `Setoid.sup_eq_eqvGen`. The full proof is checked by the Lean kernel.
:::

---

## 1.4 Arithmetic Translation-Invariance Example and Four-State Fiber Refinement Audit

The philosophical import of Theorems [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] and [@thm-phil-ch01-concept-fiber-and-universal-join] can be seen through two elementary hand calculations requiring no physical prerequisites.

::: {#ex-phil-ch01-translation-invariance-and-four-state-cut .example title="Survival of Relative Differences Under Translation and Fiber/Join Refinement on the Four-State Space X = {0,1}²"}
**Part I: Global Translation and Relative Position on $\mathbb{Z}$ or $\mathbb{Q}$.**
Let the candidate origin space be the integers $A = \mathbb{Z}$ (or rationals $\mathbb{Q}$), acted upon by the additive group $G = (\mathbb{Z}, +)$ via translation $c \cdot a := a + c$.

- **Unrecoverability of single-point absolute position**: For any two candidate origins $a, b \in \mathbb{Z}$, choosing the shift $c = b - a \in \mathbb{Z}$ gives $c \cdot a = a + (b - a) = b$, so the action is pretransitive and $\mathbb{Z}$ is nontrivial ($0 \ne 1$). By Theorem [@thm-phil-ch01-no-absolute-origin-and-cut-kernel], clause (1), every single-origin readout satisfying $\operatorname{readout}(a + c) = \operatorname{readout}(a)$ is constant ($\operatorname{readout}(a) = \operatorname{readout}(0)$), making the absolute coordinate $a$ impossible to recover or duplicate.
- **Exact invariance of pairwise relative difference**: Now consider the pair space $X = \mathbb{Z} \times \mathbb{Z}$ under simultaneous translation $c \cdot (x, y) := (x + c, y + c)$. Define the relative-difference conceptual cut
  $$q_{\mathrm{diff}} : \mathbb{Z} \times \mathbb{Z} \longrightarrow \mathbb{Z}, \qquad (x, y) \longmapsto x - y.$$
  Under any global shift $c \in \mathbb{Z}$, we have
  $$q_{\mathrm{diff}}(x + c,\, y + c) = (x + c) - (y + c) = x - y = q_{\mathrm{diff}}(x, y).$$
  While single-point absolute position vanishes under translation invariance, the **signed relative displacement** $d = x - y$ between two states is a translation-invariant conceptual cut! For each $d \in \mathbb{Z}$, its dependent concept fiber is
  $$\operatorname{ConceptFiber}(q_{\mathrm{diff}}, d) = \big\{(x, y) \in \mathbb{Z}^2 \;\big|\; x - y = d\big\} = \big\{(y + d,\, y) \;\big|\; y \in \mathbb{Z}\big\}.$$
  Pairs inside the same fiber—such as $(2, 1)$ and $(5, 4)$ in the fiber $d = 1$—differ only by an unobservable shift of origin, whereas distinct fibers ($d = 1$ versus $d = -1$) are cleanly separated by the internal observer.

**Part II: Fiber Decomposition and Universal Join Refinement on the Four-State Boolean Pair Space $X = \{0, 1\}^2$.**
Let the state space consist of four binary pairs $X = \{0, 1\}^2 = \{s_{00}, s_{01}, s_{10}, s_{11}\}$ where $s_{ij} = (i, j)$, and consider the two single-bit projections $q_1(i, j) = i$ and $q_2(i, j) = j$.

1. **Dependent fiber decomposition under $q_1$**: The surjective readout $q_1 : X \to \{0, 1\}$ partitions the 4 states into 2 fibers of 2 states each:
   $$\operatorname{ConceptFiber}(q_1, 0) = \{s_{00}, s_{01}\}, \qquad \operatorname{ConceptFiber}(q_1, 1) = \{s_{10}, s_{11}\}.$$
   Its indiscernibility kernel $\operatorname{Setoid.ker}(q_1)$ has two blocks $\{\{s_{00}, s_{01}\}, \{s_{10}, s_{11}\}\}$. Relative to $q_1$ alone, $s_{00}$ and $s_{01}$ lie in the same fiber, and variation in the second bit is the unseparated intra-fiber remainder.
2. **Transverse cut under $q_2$**: Similarly, $q_2 : X \to \{0, 1\}$ decomposes $X$ into the two fibers
   $$\operatorname{ConceptFiber}(q_2, 0) = \{s_{00}, s_{10}\}, \qquad \operatorname{ConceptFiber}(q_2, 1) = \{s_{01}, s_{11}\}.$$
3. **Kernel intersection and singleton fibers under $\operatorname{conceptJoin}(q_1, q_2)$**: By Theorem [@thm-phil-ch01-concept-fiber-and-universal-join], clauses (2)–(3), the joint readout $q_{12} = \operatorname{conceptJoin}(q_1, q_2) : (i, j) \mapsto (i, j)$ refines both $q_1$ and $q_2$, and its kernel is the intersection of their kernels:
   $$\operatorname{Setoid.ker}(q_{12}) = \operatorname{Setoid.ker}(q_1) \;\sqcap\; \operatorname{Setoid.ker}(q_2) = \big\{\{s_{00}\},\; \{s_{01}\},\; \{s_{10}\},\; \{s_{11}\}\big\}.$$
   The complete dual lattice connecting the common coarsening, the individual cuts $q_1, q_2$, and the joint refinement $q_{12}$ is summarized below:

| Concept Readout $q$ | Effective Range $\operatorname{Im}(q)$ | Fiber Partition (Equivalence Blocks of $\operatorname{Setoid.ker}(q)$) | Intra-Fiber Remainder Size | Position in Concept Refinement Order |
| :--- | :---: | :--- | :---: | :--- |
| **Common Coarsening** $q_{\top} = \operatorname{commonCoarsening}(q_1, q_2)$ | $\{\star\}$ (1 class) | $\{\{s_{00}, s_{01}, s_{10}, s_{11}\}\}$ (connected transitive closure) | All 4 states merged | Coarsest concept (largest kernel $\top_{\mathrm{ker}}$) |
| **First-Bit Cut** $q_1(i,j) = i$ | $\{0, 1\}$ (2 classes) | $\{\{s_{00}, s_{01}\},\; \{s_{10}, s_{11}\}\}$ | 2 states per fiber | Intermediate concept (refines $q_{\top}$) |
| **Second-Bit Cut** $q_2(i,j) = j$ | $\{0, 1\}$ (2 classes) | $\{\{s_{00}, s_{10}\},\; \{s_{01}, s_{11}\}\}$ | 2 states per fiber | Intermediate concept (refines $q_{\top}$) |
| **Product Join** $q_{12} = \operatorname{conceptJoin}(q_1, q_2)$ | $\{0, 1\}^2$ (4 classes) | $\{\{s_{00}\},\; \{s_{01}\},\; \{s_{10}\},\; \{s_{11}\}\}$ | 1 state per fiber (zero remainder) | Finest joint concept (smallest kernel $\bot_{\mathrm{ker}}$) |

Notice how the first row illustrates Theorem [@thm-phil-ch01-concept-fiber-and-universal-join], clause (3)(iv): because $s_{00} \sim_{q_1} s_{01}$, $s_{01} \sim_{q_2} s_{11}$, and $s_{11} \sim_{q_1} s_{10}$, the transitive equivalence closure `Relation.EqvGen.setoid` of the union of the two kernels chains all 4 states into a single equivalence class, forcing the greatest common coarsening of $q_1$ and $q_2$ to be the constant readout $q_{\top}$!
:::

---

## 1.5 Comparative Philosophical Horizon: Leibnizian Relationalism and the Mohist Canon on *Bi* and *Fa*

::: {#rem-phil-ch01-leibniz-clarke-and-mozi-comparison .remark title="Historical and Comparative Coordinates: The Leibniz-Clarke Correspondence, the Mohist Canon on Sameness and Difference, and the Four-Role Kernel"}
Theorems [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] and [@thm-phil-ch01-concept-fiber-and-universal-join] build a rigorous formal bridge between early modern Western relationalism and classical Chinese logic in the Warring States period:

1. **Clarifying Leibniz's *Third and Fourth Letters to Clarke***: In his 1716 letters to Clarke, Leibniz appealed to the Principle of Sufficient Reason and the Identity of Indiscernibles to reject Newton's absolute spatial origin. Commentators have long debated whether Leibniz conflated epistemic unobservability with ontological non-existence. The theorem `no_absolute_origin_reconstruction` separates premises from consequences with surgical precision: as soon as a candidate origin space $A$ carries a pretransitive symmetry group action $G$ and internal readouts are $G$-invariant, the impossibility of a left-inverse decoder and of an origin duplicator follows as a pure logical theorem without theological premises. At the same time, Example [@ex-phil-ch01-translation-invariance-and-four-state-cut] shows that rejecting an absolute origin does not collapse into relativistic skepticism, because the pairwise relational cut $q_{\mathrm{diff}}(x, y) = x - y$ on the product space survives global translation intact.
2. **Sameness, Difference, Comparison (*bi*), and Standards (*fa*) in the *Mohist Canon* (*Mo Jing*)**: In *Canons A* (*Jing Shang*) and *Explanations A* (*Jing Shuo Shang*) of the *Mozi*, the later Mohists formulated classical China's most systematic theory of comparison and classification. *Canons A* distinguishes four modes of sameness—"identity of duplication, parthood, co-location, and kind" (*tong: chong, ti, he, lei*)—and four corresponding modes of difference (*yi: er, bu ti, bu he, bu lei*), while defining a standard or model (*fa*, *Canons A* 70) as "that according to which something becomes so" (*fa, suo ruo er ran ye*), illustrated by the concept, the compass, and a drawn circle (*yi, gui, yuan*). For the Mohists, calling two things "the same" or "different" in the abstract is meaningless unless one specifies the standard (*fa*)—that is, the classifying readout $q_C : X \to B$ or pointed anchor `ANCHOR`—with respect to which they are compared: sharing a room is co-location sameness (belonging to the same fiber of $q_{\mathrm{room}}$), whereas sharing a defining property is kind-sameness (`cutKernel_relation_iff` under $q_{\mathrm{class}}$).
3. **Order Duality as the Formal Law of "Sameness and Difference Intersecting" (*tong yi jiao de*)**: In *Canons A* 88, the Mohists formulate the principle of "sameness and difference mutually intersecting" (*tong yi jiao de*), observing that the same pair of states counts as "the same" under one attribute projection and "different" under another. The theorem `concept_kernel_order_duality` gives the exact lattice-theoretic law governing this principle: as an observer refines a conceptual framework by joining standards ($\operatorname{conceptJoin}(q_1, q_2)$), the effective coordinate image expands while the indiscernibility kernel $\operatorname{Setoid.ker}$ shrinks in the exact opposite order ($\operatorname{Setoid.ker}(D) \le \operatorname{Setoid.ker}(C)$).

Having established the basic grammar by which an observer uses conceptual cuts (`CUT`) to fix relative references and boundaries of sameness and difference, we develop the full mathematical and philosophical architecture of Chapter 1 across two companion subchapters:

- In [1.1 Origin-Free Relational Reference Frames, Observer Readout Quotients, and Perspectival Kernels](ch01-s01-relational-reference-frames-and-observer-cuts.md), we prove the coboundary criterion for gluing local reference frames into a global frame together with root-coordinate trivialization on reference trees ([@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization]), the canonical correspondence between multi-channel observers and single-readout concept quotients alongside round-trip quotient-cut kernel reconstruction ([@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction]), and the partition-topology open-inclusion criterion for concept refinement together with directional resource asymmetry under finite budgets ([@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]).
- In [1.2 Four-Role Epistemic Kernel Decomposition, Visible-Blind Orthogonality, and Boundary Stability](ch01-s02-four-role-epistemic-nuclei-and-horizon-boundaries.md), we prove the mutual independence of the four primitive C-IRPT semantic roles (`CUT`, `FLOW`, `ADMIT`, `ANCHOR`), the fourfold union decomposition of unified residuals, and the conservation of off-diagonal pairs across the sixteen-bucket role signature histogram ([@thm-oph-ch01-s02-four-role-independence-and-residual-union]); we establish the partition-topology continuity criterion for target recovery, the epistemic change trichotomy with the world fixed, and the exclusion of vacuous omniscience on inhabited fibers ([@thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy]); and we prove precision separation persistence and inverse-limit laws along compatible refinement towers ([@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit]).

We then face a deeper question: **When an observer uses a concept inside a horizon $H$ to name a determinate region and negate its opposite, does every act of naming necessarily leave an unnamed remainder within that horizon? And what happens to negation itself when the observer's horizon $H$ expands, or when fine-grained positive and negative concepts are projected through a coarse-grained public readout?** That is the subject of [Chapter 2](ch02-relations-as-entities.md): Laozi's Dao-name boundary and Zhuangzi's perspectival logic in the *Qiwulun*.
:::
