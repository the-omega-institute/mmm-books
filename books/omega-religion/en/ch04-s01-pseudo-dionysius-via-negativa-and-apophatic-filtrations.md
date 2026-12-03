# 4.1 Pseudo-Dionysian Via Negativa, Meister Eckhart's Detachment Filtrations, and the Apophatic Blind Kernel

In the introductory overview of [Chapter 4](ch04-karma-records-and-dream-erasure.md), we saw how both Eastern and Western contemplative traditions confront the linguistic threshold of **ineffability** when approaching ultimate reality. Within Western Christian and Neoplatonic thought, this threshold gave rise to the rigorous architecture of **apophatic theology (*via negativa*)**: from Gregory of Nyssa's portrayal in *The Life of Moses* of Moses entering the "luminous darkness ($\gamma\nu\acute{o}\phi\mathrm{o}\varsigma$)" at the summit of Sinai, through Pseudo-Dionysius the Areopagite's ascending removal (*aphairesis*) of sensory symbols and intelligible categories in the *Mystical Theology* (*De Mystica Theologia*), to Meister Eckhart's doctrine of **detachment (*Abgeschiedenheit*)**, which strips away relational predicates of the conceived "God (*Gott*)" to reach the unnameable ground of the "Godhead (*Gottheit*)."

In this section, using **escape-refinement antitonicity**, the **definition-kernel Galois connection and semantic closure**, and **epistemic modal operators on readout fibers** from formal concept dynamics, we construct an explicit mathematical model (**`MODEL`**) of the apophatic ladder. Supported by six theorems verified by the Lean 4 proof kernel (**`LEAN ✓`**), we formalize both the progressive contraction of defect relations along an expanding affirmative filtration and the irreducible blind kernel that remains at its limit.

---

## 4.1.1 Cataphatic Refinement Filtrations, the Language-Extension Defect Identity, and Semantic-Closure Escape Witnesses

The dialectical interplay between cataphatic theology (*via affirmativa*) and apophatic theology (*via negativa*) begins with a quantitative structural question: as an observer adjoins increasingly rich subsets of affirmative definitions $S \subseteq S' \subseteq I$ to a baseline readout $q : X \to C$, how does the unresolved target defect relation $\operatorname{defectRelation}$ behave?

Let $I$ index a family of candidate theological definitions $D_i : X \to V_i$. For any selected index subset $S \subseteq I$, let the concept join of the baseline readout $q$ with the joint readout of $S$ be:

$$
q_S = \operatorname{conceptJoin}\!\Big(q,\ \operatorname{jointReadout}\big((i \in S) \mapsto D_i\big)\Big).
$$

As the selected vocabulary expands along an ascending filtration $S_0 \subseteq S_1 \subseteq \cdots \subseteq S_k \subseteq \cdots \subseteq \Gamma$, the theorem `escape_refinement_antitone` (**`LEAN ✓`**) proves that the target-sensitive defect relation forms a strictly antitone decreasing filtration:

$$
\operatorname{defectRelation}(q_{S_0}, \mathrm{target}) \supseteq \operatorname{defectRelation}(q_{S_1}, \mathrm{target}) \supseteq \cdots \supseteq \operatorname{defectRelation}\!\big(\operatorname{languageExtension}(q, \Gamma),\ \mathrm{target}\big) = \operatorname{blindResidual}(\Gamma, q, \mathrm{target}).
$$

| Apophatic Source and Category | Philosophical Role (Gregory of Nyssa, Pseudo-Dionysius, Meister Eckhart) | Formal Filtration, Semantic Closure, and Epistemic Operators (`MODEL`) | Verified Lean 4 Theorem (`LEAN ✓`) |
| :--- | :--- | :--- | :--- |
| **Cataphatic Attribution and Defect Contraction** | *Divine Names*: Progressive attribution of Being, Life, and Wisdom narrows coarse misconceptions | Enlarging the definition subset $S \subseteq S'$ shrinks the joint defect relation antitonically: $\operatorname{defectRelation}(q_{S'}) \subseteq \operatorname{defectRelation}(q_S)$ | `escape_refinement_antitone` |
| **The Divine Darkness at Sinai's Summit (Blind Kernel)** | Gregory's *Life of Moses* & Pseudo-Dionysius: The residual abyss after exhausting all sensory and intelligible names | After adjoining the entire vocabulary $\Gamma$, the remaining defect equals $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$ | `languageExtension_defect_eq_blindResidual` |
| **Eckhart's *Gottheit* Beyond the Predicate Closure** | Eckhart's *On Detachment*: The *Gottheit* escapes every composite predicate built from creaturely categories | $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$ iff some common-kernel pair $(x,y) \in \operatorname{jointKernel}(\Gamma)$ satisfies $\mathrm{target}(x) \neq \mathrm{target}(y)$ | `not_mem_semanticClosure_iff_kernel_witness` |
| **Fiber Modal Duality & Coarse Silence Contrast** | Apophatic epistemology: Interior knowledge vs. closure possibility on readout fibers; naive constant silence loses all distinctions | Fiber knowledge is an interior operator dual to fiber possibility; surjective-catalog diagonal targets fail adequacy; constant readouts are non-injective | `fiber_knowledge_and_possibility_operator_laws`, `relative_semantic_diagonal_target_inadequate_of_surjective`, `constant_observer_closure_can_be_coarse` |

The terminal limit of this filtration is governed by `languageExtension_defect_eq_blindResidual` (**`LEAN ✓`**): adjoining the entire admissible vocabulary $\Gamma$ to the baseline readout $q$ leaves behind a target defect relation that is **identically equal** to the blind residual $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$. Furthermore, the Galois-connection theorem `not_mem_semanticClosure_iff_kernel_witness` (**`LEAN ✓`**) provides the exact necessary and sufficient condition for a target distinction to escape the **semantic closure ($\operatorname{SemanticClosure}(\Gamma)$)** of the vocabulary:

$$
\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma) \iff \exists x, y \in X,\ \big(\forall d \in \Gamma,\ d(x) = d(y)\big) \ \land\ \mathrm{target}(x) \neq \mathrm{target}(y).
$$

In our comparative-theological model (**`MODEL`**), this equivalence gives rigorous content to Pseudo-Dionysius and Meister Eckhart: asserting that the ultimate ground (*Gottheit*) cannot be captured by any creaturely vocabulary $\Gamma$ means precisely that $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$, which holds if and only if there exists a common-kernel witness pair $(x, y)$ that agrees on every affirmative attribute $d \in \Gamma$ while diverging on the ultimate distinction.

The peeling filtration of the six-state example in Section 4.1.3 can be stepped through stage by stage.

::: {.viz src="apophatic-blind-kernel" preset="peel" height="500"}
**The peeling filtration stops at the blind residual.** Six states, with the target equal to $1$ only at $x_5^{+}$. As $D_1, D_2, D_3$ are added in turn, the ordered defect pairs go $10 \to 6 \to 6 \to 4$, never growing, and the second stage removes none. The pairs that remain, $\{x_4, x_5^{+}\}$ and $\{x_5^{+}, x_5^{-}\}$, read alike under all three definitions: they form the blind residual, and each is a joint-kernel witness that the target lies outside the semantic closure.
:::

---

## 4.1.2 Epistemic Modal Duality on Readout Fibers, Diagonal Inadequacy, and the Constant-Silence Contrast

When a contemplative inquirer operates through a conceptual readout $r : X \to B$ (such as $r = \operatorname{languageExtension}(q, \Gamma)$), what propositions can be known with certainty across a readout fiber, and what possibilities remain irreducibly open?

The theorem `fiber_knowledge_and_possibility_operator_laws` (**`LEAN ✓`**) proves that in the partition topology induced by $r : X \to B$, the **fiber knowledge operator ($\operatorname{fiberKnowledge}(r, P) = \{a \in X \mid \forall x,\ r(x)=r(a) \to x \in P\}$)** and the **fiber possibility operator ($\operatorname{possibility}(P) = \{a \in X \mid \exists x,\ r(x)=r(a) \land x \in P\}$)** satisfy the exact laws of a topological interior operator and its dual closure operator:

$$
\operatorname{fiberKnowledge}(r, P) \subseteq P \subseteq \operatorname{possibility}(P), \qquad \operatorname{fiberKnowledge}(r, P) = \Big(\operatorname{possibility}\!\big(P^{\mathrm{c}}\big)\Big)^{\mathrm{c}}.
$$

Consequently, whenever a target proposition $P$ splits a readout fiber $r^{-1}(\{b\})$—meaning the fiber contains both a positive witness $x \in P$ and a negative witness $y \in P^{\mathrm{c}}$, which thus form a blind-residual pair—every state $a$ in that fiber lies outside both $\operatorname{fiberKnowledge}(r, P)$ and $\operatorname{fiberKnowledge}(r, P^{\mathrm{c}})$. This simultaneous vanishing of positive and negative fiber interior knowledge provides a transparent modal formalization of Gregory of Nyssa's "luminous darkness" and Nicholas of Cusa's "learned ignorance (*docta ignorantia*)."

Taking $P = \{x_5^{+}\}$ in the same example shows on which fiber this double ignorance sits.

::: {.viz src="apophatic-blind-kernel" preset="dark" height="500"}
**Neither side is knowable on the cut fiber.** With all three definitions in use, the readout fibers are $\{x_1\}, \{x_2\}, \{x_3\}, \{x_4, x_5^{+}, x_5^{-}\}$. The set $P = \{x_5^{+}\}$ cuts the last one: $\operatorname{fiberKnowledge}(r, P) = \emptyset$, $\operatorname{possibility}(P)$ is that whole fiber, and $\operatorname{fiberKnowledge}(r, P^{\mathrm{c}}) = \{x_1, x_2, x_3\}$. In the full lab, click a state on the stage to change $P$.
:::

At the same time, two companion theorems guard against two opposite misconceptions of apophatic theology:

1. **Inadequacy of Any Fixed Latent Under a Surjective Decoder Catalog (`relative_semantic_diagonal_target_inadequate_of_surjective`)**: If an address-indexed catalog $\mathrm{decoderCatalog} : \mathrm{Address} \to \mathrm{Coordinate} \to \mathrm{Output}$ is surjective onto all decoders over a latent readout $\mathrm{latent}$ and $\mathrm{twist}$ is fixed-point-free, the diagonal target $\operatorname{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{decoderCatalog})$ strictly fails $\operatorname{TargetAdequate}(\mathrm{latent}, \cdot)$;
2. **Contrast with Coarse Constant Silence (`constant_observer_closure_can_be_coarse`)**: On a nontrivial state space $X$ (`[Nontrivial X]`), collapsing the observer readout at the outset to the constant map $c_0 = (x \mapsto ())$ trivially achieves `EffectiveDescent` for any dynamics $F : X \to X$, yet $c_0$ is non-injective and cannot factor any nonconstant target ($\neg\operatorname{Function.FactorsThrough}(\mathrm{target}, c_0)$). Thus Dionysian apophasis (*aphairesis*) is never an initial retreat into coarse, undifferentiated silence $c_0$; rather, it climbs the entire ascending filtration of affirmative predicates $\Gamma$ in order to isolate the exact blind residual $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$ that survives at the summit.

---

## 4.1.3 Formal Definitions, Core Theorems, Six-State Apophatic Filtration Calculation, and Philological Remarks

We now present the formal definition, the two Lean-verified theorem packages, an explicit hand calculation of a three-stage apophatic filtration on a six-state space, and the philological citations from Gregory of Nyssa, Pseudo-Dionysius, and Meister Eckhart.

::: {.definition #def-rel-ch04-s01-apophatic-filtration-and-semantic-closure title="Apophatic Defect Filtrations, Semantic Closure, Fiber Epistemic Modal Operators, and Constant-Readout Contrast"}
In our formal comparative model (`MODEL`) of apophatic theology and detachment filtrations, given a state carrier $X$, a baseline readout $q : \operatorname{Concept}(X, C)$, an indexed definition family $D_i : \operatorname{Concept}(X, V_i)$ ($i \in I$) or homogeneous vocabulary $\Gamma \subseteq \operatorname{Concept}(X, B)$, and a target $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$, we define four formal structures:

1. **Subfamily Concept Join and Defect Filtration**: For an index subset $S \subseteq I$, define the subfamily joint readout $q_S = \operatorname{conceptJoin}(q, \operatorname{jointReadout}(\mathrm{item} \in S \mapsto D_{\mathrm{item}.1}))$, with target defect relation $\operatorname{defectRelation}(q_S, \mathrm{target}) = \{(x, y) \in X \times X \mid q_S(x) = q_S(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\}$.
2. **Semantic Closure and Common Kernel**: For a homogeneous vocabulary $\Gamma \subseteq \operatorname{Concept}(X, B)$, the common kernel is $\operatorname{jointKernel}(\Gamma) = \bigcap_{d \in \Gamma} \operatorname{conceptKernel}(d)$. A target $t : \operatorname{Concept}(X, \mathrm{Output})$ belongs to $\operatorname{SemanticClosure}(\Gamma)$ iff $t$ is constant on every equivalence class of $\operatorname{jointKernel}(\Gamma)$ (equivalently, iff $t$ factors through $\operatorname{jointReadout}(\Gamma)$).
3. **Fiber Knowledge and Possibility Modal Operators**: Along a readout $r : \operatorname{Concept}(X, B)$ and predicate subset $P \subseteq X$, define $\operatorname{fiberKnowledge}(r, P) = \{a \in X \mid \forall x \in X,\ r(x) = r(a) \to x \in P\}$ and $\operatorname{possibility}_r(P) = \{a \in X \mid \exists x \in X,\ r(x) = r(a) \land x \in P\}$.
4. **Latent Target Adequacy and Constant Readout**: A target $t$ is adequate for $\mathrm{latent}$ ($\operatorname{TargetAdequate}(\mathrm{latent}, t)$) iff $\exists \mathrm{decoder},\ t = \mathrm{decoder} \circ \mathrm{latent}$; the constant unit readout is $c_0 = (\_ : X \mapsto ()) : X \to \mathrm{Unit}$.
:::

::: {.theorem #thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual title="Escape-Refinement Antitone Filtration, Full-Language Blind-Residual Identity, and Semantic-Closure Kernel Witness Theorem" lean="D5/S3/ConceptDynamics/DefinitionEscape/EscapeRefinementAntitone.escape_refinement_antitone D5/S3/ConceptDynamics/DefinitionEscape/DefinitionKernelGalois.languageExtension_defect_eq_blindResidual D5/S3/ConceptDynamics/DefinitionEscape/DefinitionKernelGalois.not_mem_semanticClosure_iff_kernel_witness"}
Under [@def-rel-ch04-s01-apophatic-filtration-and-semantic-closure], the following three theorems govern definition filtrations and semantic closure:

1. **Antitone Contraction of the Defect Relation Under Vocabulary Enlargement (`escape_refinement_antitone`)**: For any index inclusion $S \subseteq S' \subseteq I$, definition family $\mathrm{definitions} : \forall i,\ \operatorname{Concept}(X, V_i)$, baseline readout $q : \operatorname{Concept}(X, C)$, and target $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$, enlarging the index set from $S$ to $S'$ shrinks the target defect relation:
   $$
   \operatorname{defectRelation}\!\Big(\operatorname{conceptJoin}\big(q,\ \operatorname{jointReadout}(\mathrm{item} \in S' \mapsto \mathrm{definitions}(\mathrm{item}.1))\big),\ \mathrm{target}\Big) \subseteq \operatorname{defectRelation}\!\Big(\operatorname{conceptJoin}\big(q,\ \operatorname{jointReadout}(\mathrm{item} \in S \mapsto \mathrm{definitions}(\mathrm{item}.1))\big),\ \mathrm{target}\Big).
   $$
2. **Full Language-Extension Defect Equals the Blind Residual (`languageExtension_defect_eq_blindResidual`)**: For any vocabulary $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{InputOutput})$, baseline readout $\mathrm{current} : \operatorname{Concept}(X, \mathrm{Current})$, and target $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$, adjoining all members of $\Gamma$ leaves exactly the blind residual:
   $$
   \operatorname{defectRelation}\!\Big(\operatorname{languageExtension}\big(\mathrm{current},\ (d \in \Gamma \mapsto d.1)\big),\ \mathrm{target}\Big) = \operatorname{blindResidual}(\Gamma, \mathrm{current}, \mathrm{target}).
   $$
3. **Common-Kernel Witness Criterion for Escaping the Semantic Closure (`not_mem_semanticClosure_iff_kernel_witness`)**: For any vocabulary $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{InputOutput})$ and target $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Output})$, the target lies outside $\operatorname{SemanticClosure}(\Gamma)$ if and only if some pair of states agrees on every member of $\Gamma$ and disagrees on $\mathrm{target}$:
   $$
   \mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma) \leftrightarrow \exists \mathrm{left}, \mathrm{right} \in X,\ \big(\forall d \in \Gamma,\ d.1(\mathrm{left}) = d.1(\mathrm{right})\big) \ \land\ \mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right}).
   $$
:::

::: {.proof}
In `escape_refinement_antitone`, for any pair $(\mathrm{left}, \mathrm{right})$ in the $S'$-supplemented defect relation, `congrArg Prod.fst` yields $q(\mathrm{left}) = q(\mathrm{right})$, while applying `funext` and `congrFun` to `congrArg Prod.snd` at the subtype inclusion $\langle \mathrm{item}.1, \mathrm{subset}\ \mathrm{item}.2\rangle$ yields agreement across $S$ together with $\mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right})$. In `languageExtension_defect_eq_blindResidual`, set extensionality `ext pair` splits product equality of `languageExtension` into baseline agreement on `current` and pointwise agreement across all $d \in \Gamma$ (membership in $\operatorname{jointKernel}(\Gamma)$). In `not_mem_semanticClosure_iff_kernel_witness`, `mem_semanticClosure_iff_fiber_constant` characterizes membership in $\operatorname{SemanticClosure}(\Gamma)$ by $\forall x, y,\ (\forall d \in \Gamma,\ d(x)=d(y)) \to \mathrm{target}(x)=\mathrm{target}(y)$, whose classical negation pushes inside the quantifiers to produce the common-kernel witness pair. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch04-s01-epistemic-fiber-modality-and-diagonal-inadequacy title="Fiber Knowledge-Possibility Modal Laws, Surjective-Catalog Diagonal Inadequacy, and Constant-Observer Coarseness Theorem" lean="D5/S3/ConceptDynamics/EpistemicOperators/FiberModalOperatorLaws.fiber_knowledge_and_possibility_operator_laws D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/Dialectics/ConstantObserverClosureContrast.constant_observer_closure_can_be_coarse"}
Under [@def-rel-ch04-s01-apophatic-filtration-and-semantic-closure], the following three theorems govern readout-fiber epistemic operators, diagonal inadequacy, and constant-observer coarseness:

1. **Fiber Knowledge and Possibility Modal Operator Laws (`fiber_knowledge_and_possibility_operator_laws`)**: For any readout $\mathrm{readout} : \operatorname{Concept}(X, B)$, writing $K(P) = \operatorname{fiberKnowledge}(\mathrm{readout}, P)$ and $M(P) = \operatorname{possibility}_{\mathrm{readout}}(P)$, for all $P, Q \subseteq X$:
   - **Interior Knowledge Laws (Factivity, Monotonicity, Idempotence, Intersection Preservation)**: $K(P) \subseteq P$, $P \subseteq Q \to K(P) \subseteq K(Q)$, $K(K(P)) = K(P)$, and $K(P \cap Q) = K(P) \cap K(Q)$;
   - **Closure Possibility Laws (Extensivity, Monotonicity, Idempotence, Classical Duality)**: $P \subseteq M(P)$, $P \subseteq Q \to M(P) \subseteq M(Q)$, $M(M(P)) = M(P)$, and $K(P) = (M(P^{\mathrm{c}}))^{\mathrm{c}}$.
2. **Inadequacy of the Surjective-Catalog Semantic Diagonal (`relative_semantic_diagonal_target_inadequate_of_surjective`)**: If $\mathrm{twist} : \mathrm{Output} \to \mathrm{Output}$ has no fixed points ($\forall o,\ \mathrm{twist}(o) \neq o$) and $\mathrm{decoderCatalog} : \mathrm{Address} \to \mathrm{Coordinate} \to \mathrm{Output}$ is surjective, then the relative semantic diagonal target cannot factor through $\mathrm{latent} : \operatorname{Concept}(\mathrm{Address}, \mathrm{Coordinate})$:
   $$
   \neg\operatorname{TargetAdequate}\!\big(\mathrm{latent},\ \operatorname{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{decoderCatalog})\big).
   $$
3. **Coarseness and Non-Factorizability of the Constant Silent Observer (`constant_observer_closure_can_be_coarse`)**: On any nontrivial state space $X$ (`[Nontrivial X]`) with dynamics $\mathrm{dynamics} : X \to X$, the constant readout $c_0 = (\_ : X \mapsto ())$ satisfies $\operatorname{EffectiveDescent}(c_0, \mathrm{dynamics})$ and has no carry witness for the constant target, yet $c_0$ is not injective and no nonconstant target ($\exists \mathrm{left}, \mathrm{right},\ \mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right})$) factors through $c_0$.
:::

::: {.proof}
In `fiber_knowledge_and_possibility_operator_laws`, equipping $X$ with $\operatorname{partitionTopology}(\mathrm{readout})$ identifies $K(P)$ with the topological interior $\operatorname{interior}(P)$ via `fiber_interior_equivalence`, so the four knowledge laws follow from `topological_knowledge_operator_laws`; for $M(P)$, extensivity uses the witness $x = a$, monotonicity pushes membership through $P \subseteq Q$, idempotence uses transitivity of $\mathrm{readout}(y) = \mathrm{readout}(x) = \mathrm{readout}(a)$, and duality $K(P) = (M(P^{\mathrm{c}}))^{\mathrm{c}}$ follows by quantifier negation. In `relative_semantic_diagonal_target_inadequate_of_surjective`, if some $\mathrm{decoder}$ factored the diagonal through $\mathrm{latent}$, surjectivity of $\mathrm{decoderCatalog}$ would choose an address $a$ with $\mathrm{decoderCatalog}(a) = \mathrm{decoder}$, yielding $\mathrm{twist}(\mathrm{decoder}(\mathrm{latent}(a))) = \mathrm{decoder}(\mathrm{latent}(a))$ at $a$, contradicting `fixedPointFree`. In `constant_observer_closure_can_be_coarse`, `[Nontrivial X]` supplies distinct states whose common unit readout $()$ immediately refutes injectivity and blocks factorization of any nonconstant target. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch04-s01-six-state-apophatic-filtration-and-eckhart-blind-kernel title="Hand Calculation: Three-Stage Dionysian Detachment Filtration, the Blind Kernel, and Fiber Modal Ignorance on a Six-State Space"}
Let the state space be the six-element set $X = \{x_1, x_2, x_3, x_4, x_5^{+}, x_5^{-}\}$, where $x_1$ represents **coarse material form**, $x_2$ **animate sensory life**, $x_3$ **discursive rational order**, $x_4$ **pure finite intellect**, and $(x_5^{+}, x_5^{-})$ a **trans-categorical dual pair in the abyss of the Godhead (*Gottheit*)**. Let the baseline readout be constant $q(x) = 0$, let the target distinction be the Boolean indicator $\mathrm{target} : X \to \{0, 1\}$ isolating $x_5^{+}$, and let the admissible cataphatic vocabulary $\Gamma = \{D_1, D_2, D_3\}$ consist of three progressively finer theological classifiers:

| State $x \in X$ | $D_1(x)$ (Sensory / Intelligible Cut) | $D_2(x)$ (Animate / Discursive Cut) | $D_3(x)$ (Discursive / Noetic Cut) | Ultimate Target $\mathrm{target}(x)$ | Full Readout Vector $(D_1, D_2, D_3)(x)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $x_1$ (Material symbol) | $0$ | $0$ | $0$ | $0$ | $(0, 0, 0)$ |
| $x_2$ (Sensory life) | $0$ | $1$ | $1$ | $0$ | $(0, 1, 1)$ |
| $x_3$ (Discursive reason) | $1$ | $2$ | $2$ | $0$ | $(1, 2, 2)$ |
| $x_4$ (Finite intellect) | $1$ | $2$ | $3$ | $0$ | $(1, 2, 3)$ |
| $x_5^{+}$ (Divine Darkness $+$) | $1$ | $2$ | $3$ | **$1$** | $(1, 2, 3)$ |
| $x_5^{-}$ (Divine Darkness $-$) | $1$ | $2$ | $3$ | **$0$** | $(1, 2, 3)$ |

We compute by hand the target defect relation $\operatorname{defectRelation}(q_{S_k}, \mathrm{target})$ along the ascending vocabulary filtration $S_0 = \emptyset \subsetneq S_1 = \{1\} \subsetneq S_2 = \{1, 2\} \subsetneq S_3 = \{1, 2, 3\} = \Gamma$ (listing unordered defect pairs $\{u, v\}$ with $\mathrm{target}(u) = 1 \neq 0 = \mathrm{target}(v)$, each representing two ordered pairs $(u, v)$ and $(v, u)$):

1. **Antitone Defect Filtration and the Irreducible Blind Residual (verifying [@thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual])**:
   - At baseline $S_0 = \emptyset$: $q_{S_0}$ identifies all $6$ states, so $x_5^{+}$ collides with all $5$ zero-target states ($10$ ordered defect pairs):
     $$
     \text{Unordered pairs of }\operatorname{defect}(q_{S_0}) = \big\{\{x_5^{+}, x_1\},\ \{x_5^{+}, x_2\},\ \{x_5^{+}, x_3\},\ \{x_5^{+}, x_4\},\ \{x_5^{+}, x_5^{-}\}\big\}\quad (|\operatorname{defect}(q_{S_0})| = 10);
     $$
   - First apophatic stripping $S_1 = \{1\}$ (stripping sensory states $x_1, x_2$): since $D_1(x_5^{+}) = 1 \neq 0 = D_1(x_1) = D_1(x_2)$, the defect shrinks to $3$ unordered pairs $\{x_5^{+}, x_3\}, \{x_5^{+}, x_4\}, \{x_5^{+}, x_5^{-}\}$ ($6$ ordered pairs);
   - Second and third strippings $S_2 = \{1, 2\} \to S_3 = \{1, 2, 3\}$ (stripping discursive reason $x_3$): since $D_3(x_3) = 2 \neq 3 = D_3(x_5^{+})$, the defect shrinks strictly to $2$ unordered pairs ($4$ ordered pairs), stabilizing at the full-language blind residual:
     $$
     \operatorname{defectRelation}(q_{\Gamma}, \mathrm{target}) = \operatorname{blindResidual}(\Gamma, q, \mathrm{target}) = \big\{(x_5^{+}, x_4), (x_4, x_5^{+}), (x_5^{+}, x_5^{-}), (x_5^{-}, x_5^{+})\big\} \neq \emptyset.
     $$
     Here $|\operatorname{defect}|$ shrinks antitonically as $10 > 6 > 4$, and the common-kernel witness pair $(x_5^{+}, x_5^{-})$ shares the full readout $(1,2,3)$ while $\mathrm{target}(x_5^{+}) = 1 \neq 0 = \mathrm{target}(x_5^{-})$, proving $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$.
2. **Fiber Modal Ignorance in the Summit Fiber (verifying [@thm-rel-ch04-s01-epistemic-fiber-modality-and-diagonal-inadequacy])**:
   For the full joint readout $r = (D_1, D_2, D_3)$ and target truth set $P = \{x_5^{+}\}$, the highest noetic fiber $r^{-1}(\{(1, 2, 3)\}) = \{x_4, x_5^{+}, x_5^{-}\}$ contains both $x_5^{+} \in P$ and $x_4, x_5^{-} \in P^{\mathrm{c}}$. Direct evaluation gives:
   $$
   \operatorname{fiberKnowledge}(r, P) = \emptyset \subsetneq P \subsetneq \{x_4, x_5^{+}, x_5^{-}\} = \operatorname{possibility}_r(P),
   $$
   and $\operatorname{possibility}_r(P^{\mathrm{c}}) = X$, so $(\operatorname{possibility}_r(P^{\mathrm{c}}))^{\mathrm{c}} = \emptyset = \operatorname{fiberKnowledge}(r, P)$. Across the summit fiber $\{x_4, x_5^{+}, x_5^{-}\}$, interior knowledge vanishes for both $P$ and $P^{\mathrm{c}}$, formalizing the epistemic boundary of the "Divine Darkness."
:::

::: {.remark #rem-rel-ch04-s01-dionysius-gregory-eckhart-philology title="Philological Citations: Gregory of Nyssa's Life of Moses, Pseudo-Dionysius's Mystical Theology, and Meister Eckhart's On Detachment"}
Our formalization of the apophatic defect filtration, the blind residual, and readout-fiber modal duality corresponds directly to three landmark texts of the Christian apophatic tradition:

1. **Gregory of Nyssa (c. 335–395), *The Life of Moses* (*De Vita Moysis* II.162–169)**:
   Commenting on Exodus 20:21 ("Moses drew near to the thick darkness where God was"), Gregory formulates a two-stage epistemic ascent: religious cognition begins in light (affirmative distinctions that separate the mind from sensory error, corresponding to the initial defect contraction in `escape_refinement_antitone`), but as the intellect advances and recognizes that the divine nature transcends every graspable concept, it enters the "luminous darkness ($\gamma\nu\acute{o}\phi\mathrm{o}\varsigma$)" where "seeing consists in not seeing"—mirrored formally by the vanishing of interior knowledge $\operatorname{fiberKnowledge}(r, P) = \emptyset$ across the highest readout fiber $\{x_4, x_5^{+}, x_5^{-}\}$.
2. **Pseudo-Dionysius the Areopagite, *Mystical Theology* (*De Mystica Theologia* Chapters I–V, *PG* 3:997A–1048B)**:
   In Chapter II of the *Mystical Theology*, Pseudo-Dionysius compares apophatic negation ($\dot{\alpha}\phi\alpha\acute{\iota}\rho\varepsilon\sigma\iota\varsigma$, removal/stripping) to a sculptor chiseling away obstructing marble to reveal the hidden statue, and in Chapters IV and V executes a two-tier ascending filtration: Chapter IV strips away all sensory and corporeal attributes (not body, not figure, not place), while Chapter V strips away all intelligible and noetic categories (neither soul nor intellect, neither number nor order, neither light nor life nor essence). Our filtration $S_1 \subsetneq S_2 \subsetneq S_3$ in [@ex-rel-ch04-s01-six-state-apophatic-filtration-and-eckhart-blind-kernel] models this exact ascent, showing that even after all sensory and discursive predicates are adjoined, the non-empty blind residual $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$ persists at the noetic summit.
3. **Meister Eckhart (c. 1260–1328) on Detachment (*Abgeschiedenheit*) and *Gott* versus *Gottheit***:
   In his Middle High German sermons (notably Sermon 52, *Beati pauperes spiritu*, and the treatise *Von Abgeschiedenheit*), Eckhart distinguishes between "God (*Gott*)" as conceived in relation to creatures within the affirmative closure $\operatorname{SemanticClosure}(\Gamma)$, and the "barren desert of the Godhead (*Gottheit* / *wüeste*)" that lies outside all relational predication. By `not_mem_semanticClosure_iff_kernel_witness` in [@thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual], this distinction corresponds to the presence of a common-kernel witness pair $(x_5^{+}, x_5^{-})$ that forces $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$.
:::

While Christian apophatic theology ascends an affirmative filtration to expose its terminal blind kernel, Eastern Madhyamaka Buddhism confronts an equally fundamental logical question: when an affirmative predicate $P$ and its negation $\neg P$ are evaluated over a readout fiber or across an expanding universe of discourse, why do all four corners of predication collapse, and why does naive complementation fail to lift to an involution on the total state space? We turn to these questions in **[4.2 The Buddhist Tetralemma (Catuskoti), Transcendental Predicate Escape, and Non-Collapsible Negation Chains](ch04-s02-catuskoti-tetralemma-and-non-collapsible-predication.md)**.
