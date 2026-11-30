# Chapter 2 Ending the Thing-in-Itself: Relations as Entities, Concept Fibers, and Extensional Quotients

> "*Wu dao ze wu jing, guanxi ji shiti*—without the knife there is no crystal; relations are entities. The cofactor fiber is not a vague metaphor for 'missing information,' but the complete dependent type that remains free to vary once a concept value is fixed. This proves only that there is an unseparated remainder relative to a chosen concept $C$, never that an inscrutable Thing-in-Itself lurks forever outside all relations."
> -- Auric, *Formal Concept Dynamics and Constructive Interface-Remainder Philosophy* (§6, §24)

Having cut out the external Third Point $C$ in Chapter 1, we established an origin-free comparison manifold operating without any external coordinate origin. Yet traditional metaphysics immediately retreats to a second line of defense: **"Even if pairwise comparisons and relational webs exhaust observable appearances, must not the 'Things-in-Themselves' (*Dinge an sich*) being compared and connected exist independently first? Are relations not secondary attributes clinging to pre-existing substances?"**

This second line of defense is the **Idol of the Thing-in-Itself**, which has dominated modern epistemology for over two centuries from John Locke's "unknowable substratum" to Immanuel Kant's *Critique of Pure Reason*. In Kant's architecture, all human sensible intuition and conceptual categories reach only relational representations inside the phenomenal realm (*Erscheinung*), while behind the phenomenal veil sits a *Noumenon* or *Ding an sich* that both supports appearances and remains, as a matter of principle, unreadable by any cognitive relation.

This chapter deploys Formal Concept Dynamics, observational partition topology, the golden-ratio Zeckendorf real coding thread, and geometric quotient-kernel theorems in quantum inner-product spaces to dismantle the idol of the Thing-in-Itself. We prove rigorously that what tradition mistook for an "unknowable noumenal remainder behind appearances" is, in type theory and topology, nothing more than the **dependent concept fiber (`ConceptFiber`) or orthogonal residual subspace (`futureResidual`) relative to a single coarse-grained conceptual readout $q_C : X \to B$**. Under extensional quotient kernels and the complete golden-ratio coding thread, the mathematical identity of an object is exhausted by its relational readout fibers—**without the knife there is no crystal; relations are entities**.

---

## 2.1 The Epistemological Impasse of Kant's Thing-in-Itself and the Inversion of Conceptual Cutting

Kant posited the Thing-in-Itself in order to set a boundary around empirical science and restrain dogmatic metaphysics from speculating beyond possible experience. Yet by splitting "appearance" and "Thing-in-Itself" into two ontologically heterogeneous realms, he created an untenable epistemological impasse.

On the one hand, if the Thing-in-Itself by definition refuses to enter into any relation and refuses to respond to any observational probe or conceptual readout, what logical content remains in the assertion that "there exist two objects $x \ne y$ that yield identical outcomes under every possible relational readout yet differ as Things-in-Themselves"? If every admissible interaction, projection, inner product, and future expectation word across the universe yields strictly identical values on $x$ and $y$, claiming that they house two distinct "noumenal souls" is merely pasting two unredeemable blank labels onto the same extensional reality.

On the other hand, the vivid intuition in everyday life and scientific practice that "something unexhausted remains behind the current appearance" does not arise from an absolutely unknowable Thing-in-Itself. It arises because **every concrete conceptual readout $q_C : X \to B$ is a cutting knife of finite resolution**.

When we slice a state space $X$ with a conceptual knife $q_{\text{mass}}$ that reads out only mass, a one-kilogram iron sphere and a one-kilogram copper sphere fall into the same readout fiber $q_{\text{mass}}^{-1}(1\;\mathrm{kg})$; color, crystal lattice, and magnetic susceptibility then constitute the "intra-fiber remainder" relative to $q_{\text{mass}}$. The fatal fallacy of classical metaphysics was to reify a **relative fiber remainder with respect to a single conceptual knife $q_C$** into an **absolute Thing-in-Itself escaping every possible conceptual knife**!

Once this sleight of hand is exposed, the relationship among concept, relation, and entity undergoes a Copernican inversion: reality does not consist of pre-packaged noumenal blocks waiting with ready-made seams for concepts to copy passively. Rather, the incision of a conceptual readout $q_C : X \to B$ (the "knife") induces an inseparability kernel and extensional quotient classes (the "crystals") across the state space. Without the relational cut, there are no discrete crystal boundaries; and when a family of relational cuts is jointly faithful, the relational readout thread locks in the entity without remainder.

As Auric summarizes in *Formal Concept Dynamics and Constructive Interface-Remainder Philosophy* (§24, §26, §29.2), "the Identity of Indiscernibles is the condition that a family of concepts be jointly faithful, not an unconditional logical law detached from any concept family"; when a readout concept $S$ is invariant under a process family $\mathcal{F}$ in the sense that $S(Fx) = S(x)$, "$S$ is the entity-identity concept relative to that process family," while extensional reduction retains only the realized image $\operatorname{Im}(q_C)$ or its classification equivalence classes. The table below contrasts the four historical paradigms:

| Philosophical Paradigm | Status of "Appearance / Relational Readout" | Status of "Entity / Unseparated Remainder" | Formal Diagnosis |
| :--- | :--- | :--- | :--- |
| **Lockean "Substratum" Realism** | Primary and secondary qualities adhering to a surface | An unknowable bearer ("I know not what") left after stripping all qualities | Mistakes the empty constraint left after stripping all concept fibers for a substance |
| **Kantian *Ding an sich* Dualism** | Phenomenal appearances (*Erscheinung*) synthesized by sensibility and categories | An absolute Thing-in-Itself (*Ding an sich*) permanently unreadable by any concept | Illicitly absolutizes the relative intra-fiber remainder of a single concept $q_C$ |
| **Naive Nominalism** | Arbitrary linguistic tags assigned by convention | Denies objective relational structure, treating classification as mere whim | Ignores the geometric rigidity of quantum orthogonal projections and syntactic automata |
| **Zero-Background Concept-Fiber Philosophy** | Realized image $\operatorname{Im}(q_C)$ and visible projection $P_{V_{\text{vis}}}$ carved by knife $q_C : X \to B$ | Dependent fiber $\operatorname{ConceptFiber}(q_C,b)$ and orthogonal residual $V_{\text{res}}$ at fixed $b$ | $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$; remainder vanishes under jointly faithful readouts |

---

## 2.2 Dependent Concept-Fiber Decomposition, the Partition-Topology Kernel, and Quantum Orthogonal Residuals

To turn this philosophical insight into machine-verified mathematics, we examine in parallel the quotient-kernel structure of general type-theoretic concept readouts, finite quantum future expectation words, and normalized pure-state records.

::: {.definition #def-phil-ch02-relational-extensional-entity title="Conceptual Readout, Dependent Concept Fiber, and Relational Extensional Entity (ConceptFiber & Extensional Quotient)"}
Let $X$ be a state type and $B$ an observation readout value type.

1. **Conceptual Readout and Dependent Concept Fiber**: A **concept** (`Concept X B`) is a readout map $q_C : X \to B$. For any readout label $b \in B$, the **dependent concept fiber** of $q_C$ at $b$ (`ConceptFiber q_C b`) is the dependent pair type ($\Sigma$-type) consisting of all states whose readout equals $b$ together with their equality witness:
   $$\operatorname{ConceptFiber}(q_C, b) := \sum_{x : X} \big(q_C(x) = b\big) = \{x : X \mid q_C(x) = b\}.$$
2. **Partition Topology and Readout Inseparability Kernel**: Pulling back the discrete topology ($\bot$) on $B$ along the readout map $q_C : X \to B$ induces on $X$ the **partition topology** (`partitionTopology q_C := TopologicalSpace.induced q_C ⊥`). Two states $x, y \in X$ are **observationally inseparable** (`Inseparable x y`) if they belong to the exact same family of open sets in this topology.
3. **Relational Extensional Entity**: The quotient equivalence class $[x]_{q_C} \in X / {\sim_{q_C}}$ under the readout kernel relation $x \sim_{q_C} y \iff q_C(x) = q_C(y)$ (canonically bijective to the realized image $\operatorname{Im}(q_C) \subseteq B$) is called the **relational extensional entity** carved out by concept $q_C$.
:::

Building on Definition [@def-phil-ch02-relational-extensional-entity], we unify the type-theoretic dependent fiber decomposition, the topological partition inseparability kernel, the linear-algebraic orthogonal residual of future expectation words, and the pure-state unit-Gram overlap criterion into a single four-part theorem.

::: {.theorem #thm-phil-ch02-concept-fiber-and-partition-kernel title="Dependent Concept-Fiber Decomposition, Partition-Topology Kernel, and Quantum Quotient-Kernel Characterization" lean="D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization"}
Within the Lean 4 formalization, the following four foundational laws governing conceptual readouts, observational topology, and inner-product quotient kernels hold:

1. **Canonical Dependent Concept-Fiber Decomposition (`concept_fiber_decomposition`)**: For any state type $X$, readout type $B$, and conceptual readout $q_C : \operatorname{Concept} X B$, there exists a canonical type equivalence (`Nonempty (X ≃ Σ b : B, ConceptFiber q_C b)`) between the state space $X$ and the dependent sum ($\Sigma$-type) of all its concept fibers:
   $$X \simeq \sum_{b : B} \operatorname{ConceptFiber}(q_C, b).$$
2. **Exact Equivalence of Partition-Topology Inseparability and Readout Kernel (`partition_inseparable_iff_kernel`)**: For any readout map $\operatorname{readout} : \operatorname{Concept} X B$ and any two states $x, y \in X$, $x$ and $y$ are topologically inseparable under `partitionTopology readout` if and only if their readouts are identical:
   $$\operatorname{Inseparable}_{\tau(\operatorname{readout})}(x, y) \iff \operatorname{readout}(x) = \operatorname{readout}(y).$$
3. **Future Expectation Word Orthogonal Residual and Visible Projection (`future_word_orthogonal_residual`)**: Let $E$ be a finite-dimensional inner-product space over $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$, let $\operatorname{effect} : \operatorname{Fin}(m+1) \to E$ be a finite family of observation effects, and let $X : \operatorname{State} \to E$ be a state representation map. Define coordinate $i$ of the future expectation word of $\rho$ by $\langle X(\rho), \operatorname{effect}(i) \rangle_{\mathbb{K}}$, the visible effect subspace by $V_{\text{vis}} = \operatorname{span}_{\mathbb{K}}(\operatorname{range}(\operatorname{effect}))$, and the future residual subspace by its orthogonal complement $V_{\text{res}} = V_{\text{vis}}^\perp$. Then for any two states $\rho, \sigma \in \operatorname{State}$:
   $$\operatorname{futureExpectationWord}(\rho) = \operatorname{futureExpectationWord}(\sigma) \iff X(\rho) - X(\sigma) \in V_{\text{res}} \iff P_{V_{\text{vis}}}(X(\rho)) = P_{V_{\text{vis}}}(X(\sigma)),$$
   where $P_{V_{\text{vis}}}$ denotes the orthogonal star-projection (`starProjection`) onto $V_{\text{vis}}$.
4. **Unit-Gram Overlap Identity for Normalized Pure-State Records (`unit_gram_overlap_characterization`)**: In any inner-product space $E$, let $\operatorname{record} : \operatorname{Index} \to E$ be a normalized family of state records satisfying $\|\operatorname{record}(i)\| = 1$ for all $i$. Then unit scalar Gram overlap characterizes exact vector equality and defines an equivalence relation on $\operatorname{Index}$:
   $$\big(\forall i, j,\; \langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1 \iff \operatorname{record}(i) = \operatorname{record}(j)\big) \;\land\; \operatorname{Equivalence}\big(\lambda i\, j \Rightarrow \langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1\big).$$
:::

::: proof
1. In `ConceptFiberDecomposition.lean`, the forward map $x \mapsto \langle q_C(x), \langle x, \operatorname{rfl} \rangle \rangle$ and the backward projection $\langle b, \langle x, h \rangle \rangle \mapsto x$ compose in both directions to the identity by dependent pair $\eta$-reduction, witnessing `Nonempty (X ≃ Σ b : B, ConceptFiber q_C b)`.
2. In `PartitionTopologyKernel.lean`, the open sets of `partitionTopology readout` are precisely the preimages $\operatorname{readout}^{-1}(S)$ of arbitrary subsets $S \subseteq B$. Two points $x, y$ belong to the same preimage open sets iff $y \in \operatorname{readout}^{-1}(\{\operatorname{readout}(x)\})$ for the singleton $S = \{\operatorname{readout}(x)\}$, i.e., $\operatorname{readout}(x) = \operatorname{readout}(y)$.
3. In `FutureWordOrthogonalResidual.lean`, equality of future expectation words means $\langle X(\rho) - X(\sigma), \operatorname{effect}(i) \rangle_{\mathbb{K}} = 0$ for all $i \in \operatorname{Fin}(m+1)$. By linearity of the inner product, this holds iff $X(\rho) - X(\sigma)$ is orthogonal to the span $V_{\text{vis}}$ of $\operatorname{range}(\operatorname{effect})$, i.e., belongs to $V_{\text{res}} = V_{\text{vis}}^\perp$; on a finite-dimensional complete subspace, lying in the orthogonal complement is equivalent to having identical orthogonal projections $P_{V_{\text{vis}}}(X(\rho)) = P_{V_{\text{vis}}}(X(\sigma))$.
4. In `UnitGramIndistinguishability.lean`, for unit vectors $u = \operatorname{record}(i)$ and $v = \operatorname{record}(j)$, the norm identity $\|u - v\|^2 = \|u\|^2 + \|v\|^2 - 2\operatorname{Re}\langle u, v \rangle_{\mathbb{K}} = 2 - 2\operatorname{Re}\langle u, v \rangle_{\mathbb{K}}$ shows that $\langle u, v \rangle_{\mathbb{K}} = 1 \implies \|u - v\|^2 = 0 \implies u = v$, while $u = v \implies \langle u, u \rangle_{\mathbb{K}} = \|u\|^2 = 1$. Since $\langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1$ is equivalent to equality $\operatorname{record}(i) = \operatorname{record}(j)$, it immediately inherits reflexivity, symmetry, and transitivity.
:::

Theorem [@thm-phil-ch02-concept-fiber-and-partition-kernel] performs a clean surgical dissection of Kant's Thing-in-Itself:

- Statements 1 and 2 show that every conceptual readout $q_C$ losslessly factors the world $X$ into an "externally readable label $b \in B$" and an "intra-fiber variable $\operatorname{ConceptFiber}(q_C,b)$ once the label is fixed." Under `partitionTopology`, topological inseparability (`Inseparable`) coincides strictly with the readout kernel $\operatorname{readout}(x) = \operatorname{readout}(y)$.
- Statement 3 makes this intra-fiber remainder geometrically concrete in quantum linear algebra as the **orthogonal residual subspace $V_{\text{res}} = V_{\text{vis}}^\perp$**. For example, if $E = \mathbb{R}^3$ and our apparatus measures only two effect vectors $\operatorname{effect}(0) = e_1$ and $\operatorname{effect}(1) = e_2$, the visible effect subspace is the horizontal plane $V_{\text{vis}} = \operatorname{span}(e_1, e_2)$ while the future residual subspace is the vertical axis $V_{\text{res}} = \mathbb{R} e_3$. Two states $\rho$ and $\sigma$ yield identical future expectation words iff their horizontal visible projections coincide ($P_{V_{\text{vis}}}(X(\rho)) = P_{V_{\text{vis}}}(X(\sigma))$), while their difference $X(\rho) - X(\sigma)$ lies entirely in the unprobed orthogonal complement $V_{\text{res}}$. Adding the third probe $\operatorname{effect}(2) = e_3$ expands $V_{\text{vis}}$ to all of $E$ and collapses the residual subspace to $V_{\text{res}} = \{0\}$!
- Statement 4 shows that once we pass to normalized pure-state records (`‖record i‖ = 1`) in an inner-product space, achieving unit scalar overlap
  $$\langle \operatorname{record}(i),\, \operatorname{record}(j) \rangle_{\mathbb{K}} = 1$$
  forces $\|\operatorname{record}(i) - \operatorname{record}(j)\|^2 = 0$, leaving **zero residual noumenal difference**: the state record vectors themselves are strictly identical ($\operatorname{record}(i) = \operatorname{record}(j)$)! Notice also the formal precision of the theorem: unit scalar inner product $\langle u, v \rangle = 1$ characterizes exact phase-sensitive vector equality (whereas phase-insensitive projective ray equality would test $|\langle u, v \rangle|^2 = 1$).

---

## 2.3 Without the Knife There Is No Crystal: The Golden Zeckendorf Real Thread and the No-Adjacent-Ones Automaton

Given that any single finite-resolution readout leaves an intra-fiber orthogonal residual, does there exist a **countable hierarchy of discrete syntactic knives** which, through successive legal 0-1 cuts alone, shrinks the fiber of every point in the continuum $\mathbb{R}_{\ge 0}$ down to a singleton—leaving no dark noumenal corner where two distinct real numbers could hide together?

The answer is the **Zeckendorf Real Thread** based on the golden ratio $\varphi = \frac{1+\sqrt{5}}{2}$, paired with the **Binary Zeckendorf Automaton**.

In ordinary binary or decimal expansions, boundary ambiguities such as $0.1000\dots = 0.0111\dots$ (or $0.5000\dots = 0.4999\dots$) occur because powers of base $2$ or $10$ lack an intrinsic local syntactic exclusion rule. In Fibonacci-golden coding, by contrast, the recurrence $F_{k+2} = F_{k+1} + F_k$ and the golden algebraic equation $\varphi^2 = \varphi + 1$ cause any two adjacent ones (the substring `11`) to coalesce into the next higher place.

In the Lean 4 module `BinaryZeckendorfLanguage.lean`, this "syntactic knife" is formalized as a two-state partial deterministic finite automaton (Partial DFA) `binaryZeckendorfBase`:

- **Automaton State Space**: Consists of two internal memory states—`previousZero` (the preceding symbol was $0$, or the machine is at the initial start state) and `previousOne` (the preceding symbol was $1$).
- **Partial Transition Table**:
  - From `previousZero`: reading bit $0$ transitions to `some previousZero`; reading bit $1$ advances to `some previousOne`.
  - From `previousOne`: reading bit $0$ resets safely to `some previousZero`; **reading bit $1$ (producing consecutive ones `11`) collapses to the undefined transition `none` (syntactic rejection)!**

Because of this local exclusion rule, every binary word accepted by `binaryZeckendorfBase` is free of carry ambiguity. Applying the syntactic knife that forbids adjacent ones (`NoAdjacentOnes`, forbidding `11`) crystallizes every natural number uniquely into a finite `11`-free binary word; and pushing this knife down the golden scale $\lfloor \varphi^n x \rfloor_+$ across all levels $n \in \mathbb{N}$ uniquely locks in every nonnegative real number $x \in \mathbb{R}_{\ge 0}$!

::: {.theorem #thm-phil-ch02-zeckendorf-thread-and-automaton title="Golden Zeckendorf Real-Thread Injectivity and the Binary No-Adjacent-Ones Automaton Theorem" lean="D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes"}
Within the Lean 4 formalization, the following two theorems governing the binary Zeckendorf syntactic automaton and the golden-ratio real coding thread hold:

1. **Binary No-Adjacent-Ones Automaton Legality Criterion (`base_success_iff_noAdjacentOnes`)**: Let `binaryZeckendorfBase` be the partial deterministic finite automaton (Partial DFA) starting in state `previousZero` whose transition is undefined (rejecting) whenever two consecutive ones `11` are read. For any binary word $\operatorname{word} \in \operatorname{List}(\operatorname{Fin} 2)$, the automaton halts in a valid state if and only if the word obeys the local syntactic constraint `NoAdjacentOnes word` (i.e., every adjacent pair of bits satisfies $a = 0 \lor b = 0$, with no `11` substring):
   $$\big(\exists \text{state},\; \operatorname{binaryZeckendorfBase.eval}(\operatorname{word}) = \operatorname{some}(\text{state})\big) \iff \operatorname{NoAdjacentOnes}(\operatorname{word}).$$
2. **Injectivity of the Golden Zeckendorf Real Coding Thread (`zeckendorf_real_thread_injective`)**: For any nonnegative real number $x \in \mathbb{R}_{\ge 0}$ (`NNReal`) and level $n \in \mathbb{N}$, define the level-$n$ golden quantized integer by $\operatorname{goldenQuantization}(n, x) := \lfloor \varphi^n x \rfloor_+$ (where $\varphi = \frac{1+\sqrt{5}}{2}$ is `Real.goldenRatio`), and let $\operatorname{zeckendorfRealThread}(x)(n) := \operatorname{wEncoding}(\lfloor \varphi^n x \rfloor_+)$ be its canonical Zeckendorf digit word. Then the full thread map $\operatorname{zeckendorfRealThread} : \mathbb{R}_{\ge 0} \to (\mathbb{N} \to \operatorname{WDigitString})$ is strictly injective:
   $$\operatorname{Function.Injective}(\operatorname{zeckendorfRealThread}), \quad \text{i.e.,} \quad \big(\forall n \in \mathbb{N},\; \operatorname{zeckendorfRealThread}(x)(n) = \operatorname{zeckendorfRealThread}(y)(n)\big) \implies x = y.$$
:::

::: proof
In `BinaryZeckendorfLanguage.lean`, structural induction on the length of $\operatorname{word}$ shows that the empty word and single-bit words trivially satisfy `NoAdjacentOnes` and step from `previousZero` to a valid state; in the inductive step, when the automaton is in `previousOne`, reading $0$ transitions to `some previousZero` whereas reading $1$ returns `none`, matching the head chain condition `IsChain (fun a b => a = 0 ∨ b = 0)` and establishing `base_success_iff_noAdjacentOnes`.

In `ZeckendorfRealThread.lean`, suppose $x, y \in \mathbb{R}_{\ge 0}$ satisfy $\operatorname{zeckendorfRealThread}(x) = \operatorname{zeckendorfRealThread}(y)$, so $\operatorname{wEncoding}(\lfloor \varphi^n x \rfloor_+) = \operatorname{wEncoding}(\lfloor \varphi^n y \rfloor_+)$ for every level $n \in \mathbb{N}$. Injectivity of the canonical natural-number Zeckendorf encoding $\operatorname{wEncoding}$ implies $\lfloor \varphi^n x \rfloor_+ = \lfloor \varphi^n y \rfloor_+$ for all $n \in \mathbb{N}$. By basic floor inequalities, $|\varphi^n x - \varphi^n y| < 1$, and dividing by $\varphi^n > 0$ yields $|x - y| < \varphi^{-n}$. Because $\varphi = \frac{1+\sqrt{5}}{2} > 1$, $\varphi^{-n} \to 0$ as $n \to \infty$, forcing $|x - y| = 0$ and thus $x = y$ in the Archimedean real field.
:::

---

## 2.4 Audit of Golden-Thread Separation and the Philosophical Resonance of the Yoneda Embedding

An explicit numerical audit shows how the golden coding thread slices apart two nearby real numbers at a finite level and shrinks their fiber to a singleton as the level advances.

::: {.example #ex-phil-ch02-golden-thread-separation title="Level-by-Level Cutting and Fiber Singleton Convergence on Nearby Real Numbers Along the Golden Coding Thread"}
Consider two nearby nonnegative real numbers $x = 1$ and $y = 1 + \frac{1}{10} = 1.1$, with golden ratio $\varphi = \frac{1+\sqrt{5}}{2} \approx 1.61803399$ and Fibonacci basis $(F_2, F_3, F_4, F_5, F_6) = (1, 2, 3, 5, 8)$.

- **Level $n = 0$ Cut (Resolution $\varphi^0 = 1$)**:
  $$\lfloor \varphi^0 x \rfloor_+ = \lfloor 1 \rfloor_+ = 1 = F_2 \mapsto \texttt{1}, \qquad \lfloor \varphi^0 y \rfloor_+ = \lfloor 1.1 \rfloor_+ = 1 = F_2 \mapsto \texttt{1}.$$
  Under the level-$0$ conceptual knife, $x=1$ and $y=1.1$ crystallize into the identical Zeckendorf word $\texttt{1}$; they inhabit the same concept fiber $\operatorname{ConceptFiber}(q_0, \texttt{1}) = [1, 2)$, and their difference $0.1$ remains an unseparated intra-fiber remainder.
- **Level $n = 1, 2$ Cuts (Resolutions $\varphi^1 \approx 1.618,\; \varphi^2 = \varphi + 1 \approx 2.618$)**:
  At $n=1$, $\lfloor 1.618 \times 1 \rfloor_+ = 1 \mapsto \texttt{1}$ and $\lfloor 1.618 \times 1.1 \rfloor_+ = \lfloor 1.7798 \rfloor_+ = 1 \mapsto \texttt{1}$ (still unseparated);
  at $n=2$, $\lfloor 2.61803 \times 1 \rfloor_+ = 2 = F_3 \mapsto \texttt{10}$ and $\lfloor 2.61803 \times 1.1 \rfloor_+ = \lfloor 2.8798 \rfloor_+ = 2 = F_3 \mapsto \texttt{10}$ (both still lie inside the fiber $[2/\varphi^2, 3/\varphi^2) \approx [0.7639, 1.1459)$).
- **Level $n = 3$ and $n = 4$ Cuts (Resolutions $\varphi^3 \approx 4.236068$ and $\varphi^4 = 3\varphi + 2 \approx 6.854102$)—The Separation Cut!**
  At $n=3$, $\lfloor \varphi^3 x \rfloor_+ = 4 = F_4 + F_2 \mapsto \texttt{101}$ and $\lfloor \varphi^3 y \rfloor_+ = \lfloor 4.65967 \rfloor_+ = 4 \mapsto \texttt{101}$.
  Advancing to **level $n = 4$**:
  $$\lfloor \varphi^4 x \rfloor_+ = \lfloor 6.854102 \times 1 \rfloor_+ = 6 = 5 + 1 = F_5 + F_2 \mapsto \texttt{1001},$$
  $$\lfloor \varphi^4 y \rfloor_+ = \lfloor 6.854102 \times 1.1 \rfloor_+ = \lfloor 7.53951 \rfloor_+ = 7 = 5 + 2 = F_5 + F_3 \mapsto \texttt{1010}.$$
  At the stroke of the fourth knife ($n=4$), $x = 1$ crystallizes into the legal `11`-free word $\texttt{1001}$, whereas $y = 1.1$ crystallizes into $\texttt{1010}$ (both obeying `NoAdjacentOnes`)! The $0.1$ remainder that hid inside the coarser fibers is cleanly severed.

We summarize the first five conceptual cuts ($n = 0, 1, 2, 3, 4$) in the audit table below:

| Golden Level $n$ | Scale Factor $\varphi^n$ | $\lfloor \varphi^n \cdot 1.0 \rfloor_+$ | Zeckendorf Word of $x=1.0$ | $\lfloor \varphi^n \cdot 1.1 \rfloor_+$ | Zeckendorf Word of $y=1.1$ | Fiber Separation Status |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| $n = 0$ | $1.000000$ | $1 = F_2$ | $\texttt{1}$ | $1 = F_2$ | $\texttt{1}$ | Same fiber (unseparated remainder $0.1$) |
| $n = 1$ | $1.618034$ | $1 = F_2$ | $\texttt{1}$ | $1 = F_2$ | $\texttt{1}$ | Same fiber (fiber width $\approx 0.618$) |
| $n = 2$ | $2.618034$ | $2 = F_3$ | $\texttt{10}$ | $2 = F_3$ | $\texttt{10}$ | Same fiber (fiber width $\approx 0.382$) |
| $n = 3$ | $4.236068$ | $4 = F_4 + F_2$ | $\texttt{101}$ | $4 = F_4 + F_2$ | $\texttt{101}$ | Critical shared fiber (width $\approx 0.236$) |
| **$n = 4$** | **$6.854102$** | **$6 = F_5 + F_2$** | **$\texttt{1001}$** | **$7 = F_5 + F_3$** | **$\texttt{1010}$** | **Cleanly severed (crystal boundary formed)** |

As $n$ ranges over all of $\mathbb{N}$, the fiber diameter $\varphi^{-n} \to 0$ collapses every fiber to a singleton, leaving zero room for an unknowable Thing-in-Itself.
:::

::: {.remark #rem-phil-ch02-kant-yoneda-literature title="Historical and Mathematical Coordinates: From Kant's Thing-in-Itself and Leibniz's Law to the Categorical Yoneda Embedding"}
Placing Theorems [@thm-phil-ch02-concept-fiber-and-partition-kernel] and [@thm-phil-ch02-zeckendorf-thread-and-automaton] in the coordinate system of modern mathematics and philosophical history reveals the convergence of three foundational lines of thought:

1. **Constructive Dissolution of Kant's *Ding an sich***: Kant set "appearance" and "Thing-in-Itself" into an absolute dualism because eighteenth-century logic lacked the language of **dependent types** and **partition topologies**. Through `concept_fiber_decomposition`, $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$ demonstrates that the "phenomenal label $b$" and the "remainder fiber $\operatorname{ConceptFiber}(q_C,b)$" are not two ontologically severed worlds, but the base space and fiber bundle of a single state space under a specific conceptual projection.
2. **Rigorous Conditionalization of Leibniz's Identity of Indiscernibles**: Whereas Leibniz stated the Identity of Indiscernibles as an unconditional metaphysical axiom, our formal theorems establish its exact scope: relative to a non-injective coarse-grained readout (such as a finite family of effect vectors $\operatorname{effect}$), indiscernibility yields extensional equivalence modulo the orthogonal residual $V_{\text{res}}$ (`partition_inseparable_iff_kernel` and `future_word_orthogonal_residual`). Only when the readout family achieves **joint faithfulness (injectivity)**—as in the full Zeckendorf golden thread (`zeckendorf_real_thread_injective`) or unit-Gram overlap on normalized pure states (`unit_gram_overlap_characterization`)—does indiscernibility strictly entail $x = y$.
3. **Philosophical Resonance with the Categorical Yoneda Lemma and the Extensional Quotient Loop**: In category theory, the Yoneda embedding
   $$Y : \mathcal{C} \hookrightarrow [\mathcal{C}^{\mathrm{op}}, \mathbf{Set}], \qquad A \longmapsto \operatorname{Hom}_{\mathcal{C}}(-, A)$$
   proves that any object $A$ in a category $\mathcal{C}$ is determined up to unique isomorphism by its functor of morphism relations with all objects. The canonical extensional bijection induced by Theorem [@thm-phil-ch02-concept-fiber-and-partition-kernel],
   $$X / {\sim_{q_C}} \;\xrightarrow{\;\sim\;}\; \operatorname{Im}(q_C), \qquad [x]_{q_C} \longmapsto q_C(x),$$
   is the exact projection of Yoneda relationalism into concept dynamics:
   - Relative to a single coarse-grained conceptual knife $q_C$, the established extensional entity is the quotient equivalence class $[x]_{q_C}$, while the fiber $\operatorname{ConceptFiber}(q_C, b)$ records the internal degrees of freedom not yet sliced by $q_C$;
   - Relative to a jointly injective hierarchy of knives—such as the full golden coding thread $\operatorname{zeckendorfRealThread}$ of Theorem [@thm-phil-ch02-zeckendorf-thread-and-automaton]—every realized fiber contracts to a singleton $\{x\}$, and the relational readout thread itself is strictly isomorphic to the object $x$.
   In the aphorism of this chapter, **without the knife there is no crystal; relations are entities**: apart from relational morphisms and concept-readout fibers, there is neither a crystal boundary nor a self-subsistent Thing-in-Itself.

Yet once the external Third Point $C$ (Chapter 1) and the unknowable Thing-in-Itself (Chapter 2) have both been cleared away, a third and even more stubborn dualism confronts us: **does not the "operator" or "mind" wielding the conceptual knife still require a passive "dead substrate" waiting to be cut? If we abolish the passive substrate as well and let the relational knife cut itself, does the system collapse into paradox, or does it crystallize into stable self-referential fixed points?** That question leads us directly into the substrate-free reflexive domain of Volume II, Chapter 3.
:::
