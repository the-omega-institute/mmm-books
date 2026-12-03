# 1.1 Origin-Free Relational Reference Frames, Observer Readout Quotients, and Perspectival Kernels

In the [Chapter 1 parent chapter](ch01-origin-free-comparison.md), we proved that whenever a candidate origin space $A$ carries a nontrivial pretransitive symmetry group action, no symmetry-invariant internal readout can ever reconstruct an absolute origin ([@thm-phil-ch01-no-absolute-origin-and-cut-kernel]). This negative theorem immediately raises the positive constructive problem of relational epistemology: **If situated observers can never rely on an external absolute origin perched above the state space, how do multiple local observers glue their relational reference frames into a globally consistent comparison coordinate system? And how does a full observer—equipped with an admissibility domain, a pointed anchor, and a family of readout channels—reduce canonically to a perspectival equivalence kernel on the quotient space?**

During the celebrated 1715–1716 correspondence between G. W. Leibniz and Samuel Clarke, Clarke pressed a sharp challenge against relationalism: if there were no Newtonian absolute container of space, why could surveyors still consistently compose relative displacements across distinct sites and verify coordinate agreement around closed loops? In Paragraph 47 of his *Fifth Paper to Clarke*, Leibniz offered the relationalist answer: "place" (*situs*) is not a self-subsistent box housing material bodies, but an **order of coexistence** established across coexisting things through rules of transition. When relative comparisons are transported between local reference frames, a global frame exists not because an external zero point anchors the universe, but because the pairwise transition operators satisfy a **torsion-free coboundary compatibility criterion**—and in particular, across any connected acyclic reference tree, local edge equivalences transported along unique tree paths trivialize canonically into relative coordinates referred to any chosen root!

This section formalizes Leibniz's relational order of coexistence and the Mohist theory of comparative standards (*fa*) through three groups of theorems verified by the Lean 4 kernel: first, the coboundary criterion for gluing local reference frames into a global frame, root-coordinate trivialization on reference trees, and natural invariant sections across naming categories; second, the canonical correspondence between general multi-channel observers and single-readout concepts together with the idempotent round-trip reconstruction of decidable kernels from their quotient cuts; third, the topological characterization of concept refinement via open-set inclusion in partition topologies, least common readout refinement, and the separation between ordinary concept equivalence and resource-bounded refinement under asymmetric permutation costs.

---

## 1.1.1 Formal Definitions of Relational Frame Transitions, Observer Quotients, and Partition Topologies

To analyze multi-frame gluing and observer quotient reduction without an absolute background origin, we introduce four foundational structures on state spaces and reference graphs.

::: {.definition #def-oph-ch01-s01-relational-frames-and-observer-quotients title="Transition Coboundaries, Observer Joint-Readout Quotients, and Partition Topologies (Transition Coboundary, Observer Quotient & Partition Topology)"}
Let $X, V, G, C, D$ be types, where $G$ is a multiplicative group (`[Group G]`).

1. **Relational Frame Transitions and the Coboundary Condition (Transition Data & Coboundary)**: On an index type $I$, a family of group-valued relative transition data $T : I \to I \to G$ is a **transition coboundary** if there exists a family of local frame units $u : I \to G$ such that for all $i, j \in I$,
   $$T(i, j) = u(i)^{-1} \cdot u(j).$$
   The reference family admits a **compatible global frame** if there exist global frame coefficients $f : I \to G$ transporting consistently across every pair of indices ($f(j) = f(i) \cdot T(i, j)$).
2. **Path Transport on Connected Reference Trees (Tree Coordinate Transport)**: Let $\mathcal{T} = (V, E)$ be a tree rooted at a chosen vertex $r \in V$ (so every pair of vertices is linked by a unique backtrack-free path), carrying a local fiber $F(v)$ at each vertex $v \in V$ and a local equivalence $\tau_{u \to v} : F(u) \simeq F(v)$ on each directed edge $e : u \to v$ satisfying inverse compatibility on reversed edges. Composing edge equivalences along the unique tree path from the root $r$ to $v$ defines the **root-coordinate transport equivalence** $\Phi_v : F(r) \simeq F(v)$.
3. **General Observer Model and Joint-Readout Quotient (Observer Model & Joint-Readout Quotient)**: An **observer structure** $\mathcal{O}$ on a state space $X$ consists of an admissibility predicate $\operatorname{admit} : X \to \mathrm{Prop}$, a reference anchor $a \in X$, and an indexed family of readout channels $\{q_i : X \to B_i\}_{i \in \mathcal{I}}$. Its **joint-readout equivalence kernel** $\ker(\mathcal{O})$ identifies state pairs $(x, y)$ that agree on every readout channel: $x \sim_{\mathcal{O}} y \iff \forall i \in \mathcal{I},\; q_i(x) = q_i(y)$.
4. **Concept-Induced Partition Topology and Resource-Bounded Refinement (Partition Topology & Resource Refinement)**:
   - Given a concept readout $q : \operatorname{Concept} X C$, endowing the coordinate carrier $C$ with the discrete topology $\bot$ and pulling it back along $q$ induces the **partition topology** (`partitionTopology q`) on $X$: a subset $U \subseteq X$ is open if and only if $U$ is a union of complete readout fibers of $q$.
   - Given a transformation cost functional $\operatorname{cost} : (X \to X) \to \mathbb{N}$ and a resource budget $B \in \mathbb{N}$, a concept $q_1$ **resource-refines** (`ResourceRefines cost B`) a concept $q_2$ within budget $B$ if the recovery transformation from $q_2$ to $q_1$ has cost at most $B$.
:::

---

## 1.1.2 The Global Frame Coboundary Criterion, Tree Coordinate Trivialization, and Natural Naming Invariants

Definition [@def-oph-ch01-s01-relational-frames-and-observer-quotients] yields the first core law of relational reference frames: local observers need no external absolute zero point; as soon as pairwise relative transitions satisfy the coboundary loop-compatibility condition—or whenever the reference network forms a tree—local comparisons glue seamlessly into a globally coherent relational coordinate system.

::: {.theorem #thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization title="Global Frame Coboundary Criterion, Tree Coordinate Trivialization, and Natural Naming Invariants" lean="D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary D5/S3/ConceptDynamics/Fibers/ConfigurationPathTransport.tree_coordinate_trivialization D5/S0/Naming/NaturalInvariant.naming_natural_invariant_iff_and_integer_witness"}
In the Lean 4 kernel, the following three theorems hold regarding local reference-frame gluing, tree-path coordinate transport, and natural invariants across naming categories:

1. **Coboundary Criterion for Compatible Global Frames (`global_frame_iff_transition_coboundary`)**: For group-valued transition data $T : I \to I \to G$, compatible global frame coefficients exist if and only if the transitions $T$ form a coboundary of local units ($T(i, j) = u(i)^{-1} u(j)$).
2. **Root-Coordinate Trivialization on Reference Trees (`tree_coordinate_trivialization`)**: Given any tree graph $\mathcal{T}$, a chosen root vertex $r$, and edge equivalences $\{\tau_{u \to v} : F(u) \simeq F(v)\}$ with inverse equivalences on reversed edges, there exist canonical equivalences $\{\Phi_v : F(r) \simeq F(v)\}_{v \in V}$ from the root fiber to every vertex fiber such that every directed edge transport becomes the identity map in root coordinates:
   $$\forall (u \to v) \in E,\qquad \Phi_v^{-1} \circ \tau_{u \to v} \circ \Phi_u = \operatorname{id}_{F(r)}.$$
3. **Natural Invariant Section Criterion and Integer Witness Across Naming Categories (`naming_natural_invariant_iff_and_integer_witness`)**: For any category of names $\mathcal{N}$ and any Type-valued quantity functor $Q : \mathcal{N} \to \mathrm{Type}$, a coordinate family $\{s_c \in Q(c)\}_{c \in \operatorname{Obj}(\mathcal{N})}$ is a natural invariant section if and only if every renaming morphism $f : c \to d$ carries the source value to the target value ($Q(f)(s_c) = s_d$); in particular, the constant functor with value $\mathbb{Z}$ admits a section assigning the integer $1 \in \mathbb{Z}$ to every coordinate.
:::

::: {.proof}
1. In `GlobalFrameCoboundaryCriterion.lean`, if compatible global frame coefficients $f : I \to G$ satisfy $f(j) = f(i) \cdot T(i, j)$, setting $u(i) := f(i)$ and multiplying on the left by $u(i)^{-1}$ gives $T(i, j) = u(i)^{-1} u(j)$; conversely, if $T(i, j) = u(i)^{-1} u(j)$, setting $f(i) := u(i)$ yields $f(i) \cdot T(i, j) = u(i) u(i)^{-1} u(j) = u(j) = f(j)$ by group associativity and cancellation.
2. In `ConfigurationPathTransport.lean`, because the backtrack-free path in $\mathcal{T}$ from the root $r$ to any vertex $v$ is unique, defining $\Phi_v : F(r) \simeq F(v)$ as the composite of edge equivalences along that path ensures that for every edge $e : u \to v$, either the unique path to $v$ extends the path to $u$ by $e$ (so $\Phi_v = \tau_{u \to v} \circ \Phi_u$) or the path to $u$ extends the path to $v$ by the reversed edge $e^{-1}$ (which by inverse compatibility $\tau_{v \to u} = \tau_{u \to v}^{-1}$ again gives $\Phi_v = \tau_{u \to v} \circ \Phi_u$). Left-composing with $\Phi_v^{-1}$ yields $\Phi_v^{-1} \circ \tau_{u \to v} \circ \Phi_u = \operatorname{id}_{F(r)}$.
3. In `NaturalInvariant.lean`, the section property unfolds definitionally to the naturality transport equation $Q(f)(s_c) = s_d$ across every morphism $f : c \to d$; when $Q$ is the constant integer functor acting by $\operatorname{id}_{\mathbb{Z}}$ on morphisms, the constant family $s_c := 1$ satisfies $\operatorname{id}_{\mathbb{Z}}(1) = 1$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization] unpacks how relational reference frames replace an absolute origin in three interlocking steps:

- On any acyclic **reference spanning tree** $\mathcal{T}$, an observer need only pick an arbitrary internal node as root $r$ (analogous to a master calibration gauge in the *Mohist Canon*), and `tree_coordinate_trivialization` guarantees that every local edge transport reduces to the identity map in root coordinates;
- When the reference network contains **closed comparison loops**, the existence of globally consistent relative coordinates ceases to be a metaphysical conjecture and reduces by `global_frame_iff_transition_coboundary` to testing whether the transition data $T(i, j)$ form a torsion-free coboundary $u(i)^{-1} u(j)$;
- Once the renaming morphisms $Q(f)$ across frames are fixed, `naming_natural_invariant_iff_and_integer_witness` characterizes which quantities survive all frame transitions as natural invariant sections.

---

## 1.1.3 Observer-Concept Readout Correspondence and Round-Trip Quotient-Cut Reconstruction

Since coordinate consistency across multiple reference frames is governed entirely by relative transitions, what determines the "perspectival equivalence kernel" when a full observer enters the state space with an admissibility predicate, a reference anchor, and multiple readout channels?

::: {.theorem #thm-oph-ch01-s01-observer-readout-and-cut-reconstruction title="Observer-Concept Readout Correspondence and Round-Trip Quotient-Cut Kernel Reconstruction" lean="D5/S3/ConceptDynamics/Fibers/ObserverConceptReadoutCorrespondence.observer_concept_readout_correspondence D5/S3/ConceptDynamics/CIRPT/QuotientCutNormalForm.cutKernel_quotientCut_relation_iff"}
Let $X$ be a state carrier type. In the Lean 4 kernel, the following two theorems hold regarding observer structures and quotient-cut kernels:

1. **Canonical Observer-Concept Readout Correspondence (`observer_concept_readout_correspondence`)**:
   - (i) **Canonical embedding of a concept as a singleton-readout observer**: Every concept readout $q : \operatorname{Concept} X B$ embeds canonically as a single-channel observer $\mathcal{O}_q$ with universal admissibility ($\operatorname{admit}(x) := \mathrm{True}$) and a chosen anchor $a \in X$, and joint-readout equality for $\mathcal{O}_q$ coincides exactly with concept-readout equality $q(x) = q(y)$;
   - (ii) **Quotient reduction of a general observer**: For any multi-channel observer $\mathcal{O}$, its observer quotient projection preserves exactly joint-readout equality $\ker(\mathcal{O})$;
   - (iii) **Invariance of the kernel across presentation differences**: There exist explicit observer pairs $(\mathcal{O}_1, \mathcal{O}_2)$ that share the exact same joint-readout kernel $\ker(\mathcal{O}_1) = \ker(\mathcal{O}_2)$ while differing in admissibility predicates, anchors, or coordinate channel decompositions.
2. **Round-Trip Idempotence of Quotient-Cut Kernel Reconstruction (`cutKernel_quotientCut_relation_iff`)**: For every decidable kernel $K : \operatorname{DecidableKernel} X$ and all states $x, y \in X$, reconstructing a conceptual cut kernel $\operatorname{cutKernel}(K.\operatorname{quotientCut})$ from the canonical quotient projection $K.\operatorname{quotientCut} : X \to \operatorname{Quotient}(K.\operatorname{toSetoid})$ recovers the original relation $K.\operatorname{relation}$ without loss:
   $$\big(\operatorname{cutKernel}(K.\operatorname{quotientCut})\big).\operatorname{relation}\; x\; y \iff K.\operatorname{relation}\; x\; y.$$
:::

::: {.proof}
1. In `ObserverConceptReadoutCorrespondence.lean`, wrapping a single concept $q$ as a `Unit`-indexed readout family makes universal quantification $\forall i : \mathrm{Unit},\; q(x) = q(y)$ definitionally equivalent to $q(x) = q(y)$, proving (i); the quotient map of a general observer projects onto the joint-readout setoid kernel and preserves joint-readout equality by `Quotient.eq`, proving (ii); explicitly varying non-readout fields on `Bool` (such as switching the anchor between `false` and `true` or duplicating coordinate channels) leaves the joint-readout kernel unchanged, proving (iii).
2. In `QuotientCutNormalForm.lean`, `cutKernel_relation_iff` identifies $(\operatorname{cutKernel}(K.\operatorname{quotientCut})).\operatorname{relation}\; x\; y$ with $K.\operatorname{quotientCut}(x) = K.\operatorname{quotientCut}(y)$, which by `quotient_cut_kernel_normal_form` is equivalent to $K.\operatorname{relation}\; x\; y$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction], clauses (1)(iii) and (2), highlights a key epistemological principle: even when two observers carry different background assumptions (different admissibility labels or anchors) or factor the same information across different sensory channels, as long as their joint readouts induce the same equivalence kernel $\ker(\mathcal{O})$ on the state space, their quotient conceptual worlds are canonically isomorphic; moreover, the round-trip identity between `cutKernel` and `quotientCut` guarantees that carving the world by a conceptual readout and partitioning it by an equivalence kernel are lossless dual mirrors of a single epistemic act.

---

## 1.1.4 Partition-Topology Open Inclusion, Least Common Readout Refinement, and Resource Asymmetry

When two observers compare or translate their perspectives, how are "perspective refinement" and "perspective equivalence" characterized both topologically and under finite computational budgets?

::: {.theorem #thm-oph-ch01-s01-partition-topology-and-resource-asymmetry title="Partition-Topology Open Inclusion Criterion, Least Common Readout Refinement, and Resource-Asymmetric Concept Equivalence" lean="D5/S3/ConceptDynamics/ObservationTopology/ObservationOrderEquivalence.refines_iff_partition_open_inclusion D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement D5/S3/ConceptDynamics/Refinement/ResourceAsymmetricConceptEquivalence.ordinary_equivalence_does_not_imply_resource_equivalence"}
Let $X$ be a state carrier type. In the Lean 4 kernel, the following three theorems hold regarding partition topologies, least joint perspectives, and resource-bounded asymmetry:

1. **Equivalence of Concept Refinement and Partition-Topology Open Inclusion (`refines_iff_partition_open_inclusion`)**: On a nonempty state space $X$ (`[Nonempty X]`), a fine concept $\operatorname{fine} : \operatorname{Concept} X \operatorname{Fine}$ refines a coarse concept $\operatorname{coarse} : \operatorname{Concept} X \operatorname{Coarse}$ if and only if every open set of the coarse partition topology is also open in the fine partition topology:
   $$\operatorname{Refines}\;\operatorname{coarse}\;\operatorname{fine} \iff \operatorname{ObservationOpenInclusion}\big(\operatorname{partitionTopology}\;\operatorname{coarse}\big)\big(\operatorname{partitionTopology}\;\operatorname{fine}\big).$$
2. **Least Common Readout Refinement and Kernel Intersection (`least_common_readout_refinement`)**: For any two concept readouts $q_J : \operatorname{Concept} X C$ and $q_K : \operatorname{Concept} X D$, their product join $\operatorname{conceptJoin}(q_J, q_K)$ refines both views,
   $$\operatorname{Refines}\; q_J\; (\operatorname{conceptJoin}\; q_J\; q_K) \;\land\; \operatorname{Refines}\; q_K\; (\operatorname{conceptJoin}\; q_J\; q_K),$$
   factors through every shared refinement $q_E$ ($\operatorname{Refines}(\operatorname{conceptJoin}\; q_J\; q_K)\; q_E$), and has the exact intersection of the two readout kernels:
   $$\operatorname{Setoid.ker}(\operatorname{conceptJoin}\; q_J\; q_K) = \operatorname{Setoid.ker}(q_J) \;\sqcap\; \operatorname{Setoid.ker}(q_K).$$
3. **Ordinary Concept Equivalence Does Not Imply Resource-Bounded Equivalence (`ordinary_equivalence_does_not_imply_resource_equivalence`)**: On a finite state space $X$ (`[Finite X]`), let $\pi : \operatorname{Equiv.Perm} X$ be a permutation, $\operatorname{cost}$ a resource cost functional, and $B \in \mathbb{N}$ a budget. If the forward permutation satisfies $\operatorname{cost}(\pi) \le B$ while the inverse exceeds budget $\neg(\operatorname{cost}(\pi^{-1}) \le B)$, then the identity readout $\operatorname{id}_X$ and $\pi$ are mutually equivalent as unconstrained concepts ($\operatorname{ConceptEquivalent}\;\operatorname{id}_X\;\pi$), yet only one-way resource refinement holds within budget $B$:
   $$\operatorname{ResourceRefines}\;\operatorname{cost}\; B\;\pi\;\operatorname{id}_X \;\land\; \neg\,\operatorname{ResourceRefines}\;\operatorname{cost}\; B\;\operatorname{id}_X\;\pi.$$
:::

::: {.proof}
1. In `ObservationOrderEquivalence.lean`, if $\operatorname{coarse} = f \circ \operatorname{fine}$, every coarse partition-open set $\operatorname{coarse}^{-1}(S) = \operatorname{fine}^{-1}(f^{-1}(S))$ is fine-open; conversely, if every coarse-open set is fine-open, each single fiber $\operatorname{coarse}^{-1}(\{c\})$ is fine-open and thus a union of fine fibers, so the fine kernel is contained in the coarse kernel, and choosing fiber representatives via `Nonempty X` constructs the factoring map for $\operatorname{Refines}\;\operatorname{coarse}\;\operatorname{fine}$.
2. In `LeastCommonReadoutRefinement.lean`, coordinate projections give the two refinements, the universal property of product pairing gives minimality among common refinements, and pointwise equality of ordered pairs gives $\operatorname{Setoid.ker}(\operatorname{conceptJoin}\; q_J\; q_K) = \operatorname{Setoid.ker}(q_J) \sqcap \operatorname{Setoid.ker}(q_K)$.
3. In `ResourceAsymmetricConceptEquivalence.lean`, the bijection $\pi$ and $\operatorname{id}_X$ factor through each other via $\pi$ and $\pi^{-1}$, establishing $\operatorname{ConceptEquivalent}\;\operatorname{id}_X\;\pi$; because the unique factoring map computing $\pi$ from $\operatorname{id}_X$ is $\pi$ (cost $\le B$) while the unique factoring map recovering $\operatorname{id}_X$ from $\pi$ is $\pi^{-1}$ (cost $> B$), forward resource refinement holds whereas reverse resource refinement fails. The full proof is checked by the Lean kernel.
:::

---

## 1.1.5 Finite Audit of Three-Frame Coboundary Gluing and One-Way Resource Refinement

We now verify the mechanisms of Theorems [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization] through [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry] by an explicit finite calculation.

::: {.example #ex-oph-ch01-s01-three-frame-coboundary-and-observer-quotient title="Three-Station Z/4Z Coboundary Audit, Tree Coordinate Trivialization, and Resource-Asymmetric Permutation Translation"}
**Part I: Gluing Three Local Observation Stations over the Cyclic Group $G = (\mathbb{Z}/4\mathbb{Z}, +)$ (Theorem [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization]).**
Let $I = \{1, 2, 3\}$ index three local stations with relative phase transitions $T(i, j) \in \mathbb{Z}/4\mathbb{Z}$ (written additively, so the coboundary equation reads $T(i, j) = u(j) - u(i)$):

1. **Coherent Reference Network (Tree Path Extending to a Torsion-Free Loop)**: Along the spanning tree $1 \to 2 \to 3$, let the relative shifts be $T_{\mathrm{coh}}(1, 2) = \bar{1}$ and $T_{\mathrm{coh}}(2, 3) = \bar{2}$, with the closing edge $T_{\mathrm{coh}}(1, 3) = \bar{3}$. Selecting station $r = 1$ as the root with $u(1) = \bar{0}$, `tree_coordinate_trivialization` integrates along the unique tree paths to yield
   $$u(1) = \bar{0}, \qquad u(2) = u(1) + T_{\mathrm{coh}}(1, 2) = \bar{1}, \qquad u(3) = u(2) + T_{\mathrm{coh}}(2, 3) = \bar{3}.$$
   Checking the closing edge gives $u(3) - u(1) = \bar{3} - \bar{0} = \bar{3} = T_{\mathrm{coh}}(1, 3)$, so $T_{\mathrm{coh}}(i, j) = u(j) - u(i)$ holds for every pair. By `global_frame_iff_transition_coboundary`, the three stations glue into a globally consistent relational frame without any external origin, and in root coordinates every tree-edge transport becomes the identity $\bar{0}$.
2. **Frustrated Reference Network (Non-Coboundary Holonomy Obstruction)**: If $T_{\mathrm{frust}}(1, 2) = \bar{1}$ and $T_{\mathrm{frust}}(2, 3) = \bar{2}$ but direct comparison across $(1, 3)$ yields $T_{\mathrm{frust}}(1, 3) = \bar{0} \ne \bar{3}$, the loop sum around $1 \to 2 \to 3 \to 1$ is $\bar{1} + \bar{2} - \bar{0} = \bar{3} \ne \bar{0}$. Because any coboundary telescopes to $\bar{0}$ around a closed cycle, `global_frame_iff_transition_coboundary` certifies that no compatible global frame exists.

**Part II: Observer Kernels, Partition Topologies, and Resource Asymmetry on $X = \{0, 1, 2, 3\}$ (Theorems [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction] and [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]).**
On $X = \{0, 1, 2, 3\}$, compare four readouts: parity $q_{\mathrm{par}}(x) = x \bmod 2$, half-range $q_{\mathrm{half}}(x) = \lfloor x / 2 \rfloor$, their product join $q_{\mathrm{join}} = \operatorname{conceptJoin}(q_{\mathrm{par}}, q_{\mathrm{half}})$, and the cyclic shift permutation $\pi(x) = (x + 1) \bmod 4$ (where a single forward step costs $\operatorname{cost}(\pi) = 1$, reversing by three forward steps costs $\operatorname{cost}(\pi^{-1}) = 3$, and the budget is $B = 1$):

| Concept / Observer Readout | Quotient Kernel Blocks | Number of Open Sets in $\operatorname{partitionTopology}$ | Ordinary Equivalence with $\operatorname{id}_X$ | Resource Relation with $\operatorname{id}_X$ at Budget $B = 1$ |
| :--- | :--- | :---: | :---: | :--- |
| **Parity View** $q_{\mathrm{par}}$ | $\{\{0, 2\},\; \{1, 3\}\}$ | $2^2 = 4$ open sets | No (block size 2) | Cannot recover $\operatorname{id}_X$ |
| **Half-Range View** $q_{\mathrm{half}}$ | $\{\{0, 1\},\; \{2, 3\}\}$ | $2^2 = 4$ open sets | No (block size 2) | Cannot recover $\operatorname{id}_X$ |
| **Least Joint View** $q_{\mathrm{join}}$ | $\{\{0\},\; \{1\},\; \{2\},\; \{3\}\}$ | $2^4 = 16$ open sets (contains both coarse topologies) | **Yes** (kernel intersection is $\bot$) | Symmetrically equivalent at cost $0$ |
| **Cyclic Shift View** $\pi(x) = (x+1)\bmod 4$ | $\{\{0\},\; \{1\},\; \{2\},\; \{3\}\}$ | $2^4 = 16$ open sets | **Yes** (bijective factor) | $\pi$ is resource-refined by $\operatorname{id}_X$ (cost $1 \le 1$), but reverse recovery costs $3 > 1$ |

The table illustrates both insights of Theorem [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]: first, the partition topology of $q_{\mathrm{join}}$ (16 open sets) simultaneously contains the 4 open sets of $q_{\mathrm{par}}$ ($\emptyset, \{0,2\}, \{1,3\}, X$) and the 4 open sets of $q_{\mathrm{half}}$ ($\emptyset, \{0,1\}, \{2,3\}, X$), confirming `refines_iff_partition_open_inclusion` and `least_common_readout_refinement`; second, although $\pi$ and $\operatorname{id}_X$ induce the exact same singleton quotient kernel (and are losslessly equivalent without resource bounds), at budget $B = 1$ encoding $\operatorname{id}_X$ into $\pi$ succeeds within budget (cost $1 \le 1$) whereas decoding $\pi$ back to $\operatorname{id}_X$ exceeds the budget (cost $3 > 1$), witnessing `ordinary_equivalence_does_not_imply_resource_equivalence`.
:::

The two figures below draw the two cases of the first part as a value carried round the loop.

::: {.viz src="observer-cuts" preset="coherent" height="500"}
The coherent network of three stations. The three discs are the $\mathbb{Z}/4\mathbb{Z}$ dials of the stations, the cyan needles show $u = (0, 1, 3)$ integrated along the spanning tree $1 \to 2 \to 3$, and the edges carry the transitions $T(i, j)$. The small amber dial leaves station 1 carrying $0$, adds $T$ along an edge and subtracts it against an edge, and goes once round $1 \to 2 \to 3 \to 1$: $0 \to 1 \to 3 \to 3 - 3 = 0$. It returns to its starting value, so a global frame exists.
:::

Change the direct edge to $T(1, 3) = \bar{0}$ and the same walk no longer returns to its starting value:

::: {.viz src="observer-cuts" preset="frustrated" height="500"}
The frustrated network. The edge with $T(1, 3) = 0$ is drawn in magenta, and at station 3 the cyan needle (the value $3$ along the tree path) and the magenta needle (the value $0$ of the direct comparison) disagree. The amber dial comes back to station 1 with $1 + 2 - 0 = 3 \neq 0 \pmod 4$; the page tests all $64$ candidates $u$, and none satisfies all three edges.
:::

---

## 1.1.6 Comparative Philosophical Remark: Leibniz's Order of Coexistence and the Computational Friction of Perspective Translation

::: {.remark #rem-oph-ch01-s01-leibniz-relationalism-and-mohist-standards title="Leibnizian Relational Order, Mohist Communities of Standards, and Resource Asymmetry in Perspective Translation"}
The three theorem blocks established in this section advance the epistemology of reference frames and perspectives across three distinct levels:

1. **From Rejecting Absolute Origins to Coboundary-Glued Orders of Coexistence**: In his *Fifth Paper to Clarke*, Leibniz defined space as the relational order of coexisting things. Theorem [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization] (`global_frame_iff_transition_coboundary` and `tree_coordinate_trivialization`) gives this philosophical thesis its exact mathematical form: a relational world requires no cosmic center; whenever local observers propagate comparative standards along a spanning tree (much as artisans in the *Mohist Canon* propagate shared calibration models *fa*—compasses, squares, and plumb lines—across workshops) and closed comparison loops satisfy the torsion-free coboundary condition $T(i, j) = u(i)^{-1} u(j)$, local comparisons assemble into a globally coherent coordinate frame.
2. **Stripping Presentation Redundancy Down to the Perspectival Quotient Kernel**: Theorem [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction] (`observer_concept_readout_correspondence` and `cutKernel_quotientCut_relation_iff`) demonstrates that an observer's effective grip on reality depends neither on private coordinate labels nor on how many sensory channels partition the readout, but solely on the induced quotient equivalence kernel $\ker(\mathcal{O})$ and its partition topology $\operatorname{partitionTopology}$.
3. **Cognitive Friction in Cross-Perspective Translation (Resource Asymmetry)**: Classical analytic philosophy often assumes that two conceptual schemes with identical partition kernels (extensional inter-translatability) stand on a completely symmetric epistemic footing. Theorem [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry], clause (3) (`ordinary_equivalence_does_not_imply_resource_equivalence`), reveals why that assumption fails under finite cognitive budgets: two perspectives ($\operatorname{id}_X$ and $\pi$) that are fully equivalent in the unbounded limit can exhibit stark directional asymmetry in translation cost—translating from framework $A$ into framework $B$ may take a single step, whereas inverting $B$ back into $A$ requires a multiple of the available inferential budget. This provides a rigorous formal model for directional asymmetry in scientific paradigm shifts and cross-tradition commentary.
:::
