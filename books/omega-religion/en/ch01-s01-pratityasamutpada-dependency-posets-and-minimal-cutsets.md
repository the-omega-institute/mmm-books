# 1.1 Pratityasamutpada Dependency Posets, Alexandrov Downset Topology, and Minimal Cutsets

In the [Chapter 1 main text](ch01-single-field-and-indra-net.md), we introduced the Alexandrov upper-set dependency topology and the finite support realization theorem ([@thm-relig-ch01-alexandrov-dependency-and-support-realization]). In this section, we turn to two foundational early Buddhist texts on dependent origination (*pratītyasamutpāda*)—the Elder Assaji's famous stanza on conditional arising and cessation (*Ye dhammā hetuppabhavā*, *Vinaya Mahāvagga* I.23.5) and the Buddha's discourse to Kaccāna on the Middle Way free from eternalism (*sassatavāda*) and annihilationism (*ucchedavāda*) (*Kaccānagotta-sutta*, SN 12.15)—to address three structural questions in order theory, topological specialization duality, and hypergraph cutset theory:

1. **When does a directed causal dependency graph induce a strict partial order (poset)?** Along the twelve links of dependent origination (*dvādaśāṅga-pratītyasamutpāda*) from ignorance (*avidyā*) to aging-and-death (*jarāmaraṇa*), what acyclicity condition guarantees that the reflexive-transitive reachability relation is antisymmetric, preventing circular self-causation within a single generative stratum?
2. **How do forward arising cones (minimal open neighborhoods) and reverse causal lineages (topological closures) stand in exact duality?** In the Alexandrov dependency topology, why does topological specialization $\operatorname{Specializes}(x, y)$ hold if and only if the reverse dependency $\mathrm{relation}(y, x)$ holds, identifying the closure $\overline{\{x\}}$ with the causal downset $\operatorname{downset}(x)$?
3. **When does global inclusion minimality of a causal support coincide with single-condition deletion minimality, and can an effect possess infinitely many minimal certified supports when the candidate condition domain is left unbounded?**

## 1.1.1 Acyclic Condition Edges, Reachability Partial Orders, and Alexandrov Specialization-Downset Duality

In the *Mahāvagga* of the Pāli *Vinaya Piṭaka* (Vin I 40), the ascetic Śāriputra achieves stream-entry upon hearing Assaji summarize the Buddha's teaching in a single verse: "Of those dharmas that arise from a cause, the Tathāgata has stated their cause, and also their cessation; thus speaks the Great Ascetic." In the *Kaccānagotta-sutta* (*Saṃyutta Nikāya* 12.15; Chinese parallel *Saṃyukta Āgama* 301), the Buddha explains that seeing the conditional arising of the world (*loka-samudaya*) refutes annihilationist non-existence, while seeing the conditional cessation of the world (*loka-nirodha*) refutes eternalist self-subsistence.

To distinguish single-step direct conditioning from multi-step transitive support within our formal comparative model (**`MODEL`**), let $V$ be the type of dharmic factors or conditions, and let $\mathrm{edge} : V \to V \to \mathrm{Prop}$ be a directed single-step conditioning relation. Its nonempty transitive closure is the strict reachability relation $\operatorname{StrictReachable}(\mathrm{edge}) := \operatorname{Relation.TransGen}(\mathrm{edge})$, while its reflexive-transitive closure is $\operatorname{Reachable}(\mathrm{edge}) := \operatorname{Relation.ReflTransGen}(\mathrm{edge})$.

When the directed conditioning relation satisfies **strict acyclicity (`AcyclicEdge edge`)**—meaning that no factor $v \in V$ admits a nonempty directed path of conditions back to itself ($\forall v,\ \neg\operatorname{StrictReachable}(\mathrm{edge}, v, v)$)—the frozen theorem `reachable_partial_order` (**`LEAN ✓`**) proves that $\operatorname{Reachable}(\mathrm{edge})$ is reflexive, transitive, and **antisymmetric**.

Doctrinally, this clarifies the boundary between synchronic structural conditioning within a single generative configuration and diachronic cyclic recurrence across temporal lives (which we model as discrete dynamical orbits in [Chapter 3](ch03-brahman-axis-and-orthogonal-dream.md)): within a single conditional arising complex, dependency forms a strict partially ordered directed acyclic graph (DAG) in which upstream conditions and downstream fruits never collapse into circular identity.

Furthermore, on the Alexandrov upper-set topology $\operatorname{upperSetTopology}(\mathrm{relation})$ induced by any reflexive and transitive dependency relation $\mathrm{relation}$, the frozen theorems `upset_minimal_open` and `specializes_iff_reverse` (**`LEAN ✓`**) establish the exact topological duality between forward arising and reverse causal tracing:

- **Minimal Open Neighborhood Property of Principal Upsets (`upset_minimal_open`)**: Every open set $U$ containing a node $x \in V$ contains the principal upper set $\operatorname{upset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(x, y)\}$. Thus $\operatorname{upset}(\mathrm{relation}, x)$ is the **unique minimal open neighborhood** of $x$, measuring the irreducible downstream cone of consequences propagated from $x$;
- **Equivalence Between Topological Specialization and Reverse Causal Reachability (`specializes_iff_reverse`)**: In general topology, a point $x$ specializes to a point $y$ ($\operatorname{Specializes}(x, y)$, meaning that $y$ lies in the topological closure $\overline{\{x\}}$, or equivalently that every open neighborhood of $y$ contains $x$) if and only if $\mathrm{relation}(y, x)$ holds!

Rewriting specialization as membership in a closure, the topological closure of any singleton effect $\{x\}$ coincides identically with its **Alexandrov causal downset**; this closure identity is itself stated by the frozen theorem `closure_singleton_eq_downset` (**`LEAN ✓`**):

$$
\overline{\{x\}} = \{y \in V \mid \operatorname{Specializes}(x, y)\} = \{y \in V \mid \mathrm{relation}(y, x)\} = \operatorname{downset}(\mathrm{relation}, x).
$$

This duality endows the classical twofold contemplation of dependent origination with a transparent geometric meaning: forward contemplation (*anuloma*) computes the minimal open neighborhood $\operatorname{upset}(x)$ of downstream consequences, whereas reverse contemplation (*paṭiloma*) computes the topological closure $\overline{\{x\}} = \operatorname{downset}(x)$ of upstream supporting conditions.

## 1.1.2 Inclusion-Minimal Supports, Deletion Minimality, and the Infinite Minimal-Support Countermodel

When auditing the upstream causal downset $\operatorname{downset}(x)$ of an affliction or phenomenon $x$, soteriological analysis asks: **Which subsets of conditions form irreducible, non-redundant minimal supports for the arising of $x$?**

Let $\mathrm{Coordinate}$ be a type of condition coordinates with decidable equality, and let $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$ be a predicate expressing that a finite condition set suffices for the target dharma to arise. Two natural notions of minimality present themselves:

1. **Inclusion-Minimal Support (`InclusionMinimalSupport property S`)**: The support $S$ satisfies $\mathrm{property}(S)$, and no proper subset $S' \subsetneq S$ satisfies $\mathrm{property}(S')$ (global minimality under set inclusion);
2. **Deletion-Minimal Support (`DeletionMinimalSupport property S`)**: The support $S$ satisfies $\mathrm{property}(S)$, and removing any single member $c \in S$ destroys the property ($\forall c \in S,\ \neg\mathrm{property}(S.\mathrm{erase}(c))$—local non-redundancy, where every included factor is individually indispensable).

For arbitrary non-monotone predicates, single-element deletion minimality need not prevent a smaller proper subset obtained by deleting two or more elements from satisfying the predicate. However, the frozen theorem `inclusionMinimal_iff_deletionMinimal` (**`LEAN ✓`**) proves that whenever the arising predicate satisfies **monotonicity (`MonotoneSupport property`)**, global inclusion minimality and local single-element deletion minimality are strictly equivalent! Combined with `source_cutset_inclusion_minimal_hitting_duality` (**`LEAN ✓`**), a removed condition set $R$ is a cessation source cut if and only if $R$ intersects every canonical inclusion-minimal (and hence deletion-minimal) proof support.

"When this ceases, that ceases" can also be stated directly at the level of paths in the conditioning chain. Let $\mathrm{edge}$ be the directed conditioning relation and $\mathrm{root}$ a starting point of the trace (such as ignorance). If a node $u$ lies on every directed path from $\mathrm{root}$ to an effect $v$ we say that $u$ **dominates** $v$ from $\mathrm{root}$ (`Dominates root edge u v`). The frozen theorem `dominates_iff_unreachable_after_delete` (**`LEAN ✓`**) proves that, provided $u \neq v$ or $\mathrm{root} \neq v$, $u$ dominates $v$ exactly when deleting $u$ and all its incident edges leaves no directed path from $\mathrm{root}$ to $v$. The support–cutset duality answers "which conditions must be removed" at the level of condition sets; the dominator theorem answers "which single link, once cut, cuts off everything after it" at the level of the chain. In the twelve-links example below, within the chosen candidate sources, the two viewpoints yield the same single-link cessation plans.

| Dependency & Cutset Dimension | Formal Theorem Anchor | Mathematical Criterion | Buddhist Pratītyasamutpāda & Nirodha Reading (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Acyclic Reachability Poset** | `reachable_partial_order` | $\operatorname{AcyclicEdge}(\mathrm{edge}) \implies \operatorname{Reachable}(\mathrm{edge})$ is reflexive, transitive, and antisymmetric | An acyclic single-stratum conditioning graph forms a strict partial order separating cause and fruit |
| **Specialization & Downset Closure** | `upset_minimal_open`, `specializes_iff_reverse`, `closure_singleton_eq_downset` | $\operatorname{Specializes}(x,y) \iff \mathrm{relation}(y,x)$, so $\overline{\{x\}} = \operatorname{downset}(x)$ | Forward contemplation (*anuloma*) is the minimal open $\operatorname{upset}(x)$; reverse tracing (*paṭiloma*) is the closure $\operatorname{downset}(x)$ |
| **Deletion vs. Inclusion Minimality** | `inclusionMinimal_iff_deletionMinimal` | Under monotonicity, $\operatorname{InclusionMinimalSupport} \iff \operatorname{DeletionMinimalSupport}$ | Testing whether a causal complex is minimal reduces to testing one-by-one deletion of each factor |
| **Canonical Hitting Cutsets** | `source_cutset_inclusion_minimal_hitting_duality` | $\operatorname{IsSourceCut}(R) \iff \forall S_{\min},\ (R \cap S_{\min}).\mathrm{Nonempty}$ | Cessation (*nirodha*) requires and suffices to sever at least one factor in every inclusion-minimal causal support |
| **Dominator Deletion Criterion** | `dominates_iff_unreachable_after_delete` | For $u \neq v \lor \mathrm{root} \neq v$: $\operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v) \iff$ after deleting $u$ there is no directed path $\mathrm{root} \to v$ | A pivotal link is exactly one whose removal leaves the later effect with no route from the source: cutting it cuts off everything after it, and a link whose removal leaves a route is not pivotal ("when this ceases, that ceases") |
| **Unbounded Infinite Minimal Supports** | `InfiniteMinimalCertifiedSupports.result` | A decidable kernel satisfying `SourceLaws` can have infinitely many minimal supports $\{a_n, q\}$ for one target | Without a finite factor taxonomy (like the 12 *nidānas*), one effect can admit infinitely many minimal causal supports |

Finally, why did classical Buddhist Abhidharma (such as Vasubandhu's *Abhidharmakośabhāṣya* Book 3 on the twelve *nidānas*) insist on classifying the myriad conditions of experience into a **finite canonical taxonomy**—specifically the twelve links (*dvādaśa-nidānāni*), five aggregates (*skandhas*), or eighteen elements (*dhātus*)? The frozen refutation theorem `InfiniteMinimalCertifiedSupports.result` (**`LEAN ✓`**) reveals the formal reason: if we drop the finite-domain constraint (`Fintype Source`), there exists an explicit, decidable propositional proof kernel `kernel` satisfying all foundational soundness, support-witness, and consistency laws (`SourceLaws kernel`) in which a single target proposition $q$ possesses **countably infinitely many** distinct inclusion-minimal certified supports $\operatorname{pair}(n) = \{a_n, q\}$ ($n \in \mathbb{N}$)!

Restricting soteriological analysis to a finite, decidable factor alphabet is therefore an essential structural prerequisite for preventing the minimal-support family from diverging to infinity and ensuring that the minimal cessation cutset (hitting set) remains finitely computable.

## 1.1.3 Formal Definitions, Theorems, Twelve-Link Calculation, and Philological Remarks

We now state the formal definition, three kernel-verified theorem packages, worked twelve-link calculation, and philological remark for this section.

::: {.definition #def-rel-ch01-s01-pratityasamutpada-poset-and-cutset title="Acyclic Reachability Posets, Alexandrov Specialization Closures, and Deletion-Minimal Supports"}
In our formal comparative model (`MODEL`), given a condition node type $V$, a directed single-step conditioning relation $\mathrm{edge} : V \to V \to \mathrm{Prop}$, and a decidable condition coordinate type $\mathrm{Coordinate}$:

1. **Acyclic Reachability**: Define strict reachability $\operatorname{StrictReachable}(\mathrm{edge}) := \operatorname{Relation.TransGen}(\mathrm{edge})$, reflexive-transitive reachability $\operatorname{Reachable}(\mathrm{edge}) := \operatorname{Relation.ReflTransGen}(\mathrm{edge})$, and acyclicity $\operatorname{AcyclicEdge}(\mathrm{edge}) := (\forall v : V,\ \neg\operatorname{StrictReachable}(\mathrm{edge}, v, v))$;
2. **Alexandrov Specialization and Upsets/Downsets**: In the upper-set topology $\operatorname{upperSetTopology}(\mathrm{relation})$ of a reflexive, transitive relation $\mathrm{relation} : V \to V \to \mathrm{Prop}$, define the principal forward cone $\operatorname{upset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(x, y)\}$, the upstream causal cone $\operatorname{downset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(y, x)\}$, and topological specialization $\operatorname{Specializes}(x, y)$;
3. **Inclusion-Minimal and Deletion-Minimal Supports**: For a support predicate $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$ and a finite support $S : \mathrm{Finset}\,\mathrm{Coordinate}$, define $\operatorname{InclusionMinimalSupport}(\mathrm{property}, S) := \mathrm{property}(S) \land (\forall S' \subsetneq S,\ \neg\mathrm{property}(S'))$ and $\operatorname{DeletionMinimalSupport}(\mathrm{property}, S) := \mathrm{property}(S) \land (\forall c \in S,\ \neg\mathrm{property}(S.\mathrm{erase}(c)))$.

:::

::: {.theorem #thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization title="Acyclic Reachability Partial Order, Minimal Open Upsets, Specialization Reverse-Order Duality, and Singleton Closures as Downsets" lean="D5/S3/ConceptDynamics/DependencyTopology/DependencyReachabilityOrder.reachable_partial_order D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.upset_minimal_open D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.specializes_iff_reverse D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.closure_singleton_eq_downset"}
Under [@def-rel-ch01-s01-pratityasamutpada-poset-and-cutset], the following four order-theoretic and topological theorems hold:

1. **Partial-Order Laws of Acyclic Reachability (`reachable_partial_order`)**: If a directed edge relation satisfies $\operatorname{AcyclicEdge}(\mathrm{edge})$, then $\operatorname{Reachable}(\mathrm{edge})$ is a partial order on $V$, satisfying reflexivity, transitivity, and antisymmetry:
   $$
   \Big(\forall v,\ \operatorname{Reachable}(\mathrm{edge}, v, v)\Big) \ \wedge\ \Big(\forall u, v, w,\ \operatorname{Reachable}(\mathrm{edge}, u, v) \to \operatorname{Reachable}(\mathrm{edge}, v, w) \to \operatorname{Reachable}(\mathrm{edge}, u, w)\Big)
   $$
   $$
   \wedge\ \Big(\forall u, v,\ \operatorname{Reachable}(\mathrm{edge}, u, v) \to \operatorname{Reachable}(\mathrm{edge}, v, u) \to u = v\Big).
   $$
2. **Minimal Open Neighborhood Property of Principal Upsets (`upset_minimal_open`)**: For any reflexive, transitive relation $\mathrm{relation} : V \to V \to \mathrm{Prop}$, any node $x \in V$, and any subset $\mathrm{set} \subseteq V$, if $\mathrm{set}$ is open in $\operatorname{upperSetTopology}(\mathrm{relation})$ and $x \in \mathrm{set}$, then $\operatorname{upset}(\mathrm{relation}, x) \subseteq \mathrm{set}$.
3. **Equivalence of Topological Specialization and Reverse Dependency (`specializes_iff_reverse`)**: In $\operatorname{upperSetTopology}(\mathrm{relation})$, any two nodes $x, y \in V$ satisfy topological specialization if and only if $y$ reaches $x$ along $\mathrm{relation}$ (i.e., $y \in \operatorname{downset}(\mathrm{relation}, x)$):
   $$
   \forall x, y : V,\ \operatorname{Specializes}_{\operatorname{upperSetTopology}(\mathrm{relation})}(x, y) \leftrightarrow \mathrm{relation}(y, x).
   $$
4. **Singleton Closures Are Reverse Downsets (`closure_singleton_eq_downset`)**: In $\operatorname{upperSetTopology}(\mathrm{relation})$, for every node $x \in V$, the topological closure of the singleton $\{x\}$ is exactly its downset:
   $$
   \overline{\{x\}} = \operatorname{downset}(\mathrm{relation}, x).
   $$

:::

::: {.proof}
The four clauses are proved by their respective frozen declarations.

First, in `reachable_partial_order`, reflexivity holds by `Relation.ReflTransGen.refl` and transitivity by `Relation.ReflTransGen.trans`; for antisymmetry, `Relation.reflTransGen_iff_eq_or_transGen` decomposes $\operatorname{Reachable}(\mathrm{edge}, u, v)$ and $\operatorname{Reachable}(\mathrm{edge}, v, u)$ into equality or $\operatorname{StrictReachable}$: if both were strictly reachable, composing them via `huvStrict.trans hvuStrict` would yield $\operatorname{StrictReachable}(\mathrm{edge}, u, u)$, contradicting `acyclic u`, so $u = v$.

Second, in `upset_minimal_open`, for any $y \in \operatorname{upset}(\mathrm{relation}, x)$ (so $\mathrm{relation}(x, y)$), the open-set condition `setOpen xInSet hxy` yields $y \in \mathrm{set}$.

Third, in `specializes_iff_reverse`, rewriting by `specializes_iff_forall_open` characterizes $\operatorname{Specializes}(x, y)$ as "every open set containing $y$ contains $x$": in the forward direction, evaluating on the open set $\operatorname{upset}(\mathrm{relation}, y)$ (which contains $y$ by reflexivity) yields $x \in \operatorname{upset}(\mathrm{relation}, y)$, i.e., $\mathrm{relation}(y, x)$; in the reverse direction, any open set containing $y$ contains $x$ by upward closure along $\mathrm{relation}(y, x)$.

Fourth, in `closure_singleton_eq_downset`, for each $y$ the lemma `specializes_iff_mem_closure` rewrites $y \in \overline{\{x\}}$ as $\operatorname{Specializes}(x, y)$, and the third clause turns this into $\mathrm{relation}(y, x)$, that is, $y \in \operatorname{downset}(\mathrm{relation}, x)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality title="Equivalence of Inclusion and Deletion Minimality, Canonical Inclusion-Minimal Source-Cutset Duality, and the Dominator Deletion Criterion" lean="D5/S3/ConceptDynamics/DagCompletion/MinimalDependencySupport.inclusionMinimal_iff_deletionMinimal D5/S3/ConceptDynamics/Provenance/SourceCutsetInclusionMinimalHittingDuality.source_cutset_inclusion_minimal_hitting_duality D5/S3/ConceptDynamics/DependencyTopology/DominatorCutCriterion.dominates_iff_unreachable_after_delete"}
For monotone support predicates over decidable condition coordinates, the following two theorems hold; the third characterizes domination by vertex deletion on directed conditioning graphs:

1. **Equivalence of Inclusion Minimality and Single-Element Deletion Minimality (`inclusionMinimal_iff_deletionMinimal`)**: If $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$ satisfies $\operatorname{MonotoneSupport}(\mathrm{property})$, then for every finite support $\mathrm{support} : \mathrm{Finset}\,\mathrm{Coordinate}$, global inclusion minimality coincides with single-element deletion minimality:
   $$
   \operatorname{InclusionMinimalSupport}(\mathrm{property}, \mathrm{support}) \leftrightarrow \operatorname{DeletionMinimalSupport}(\mathrm{property}, \mathrm{support}).
   $$
2. **Duality Between Source Cuts and Canonical Inclusion-Minimal Hitting Sets (`source_cutset_inclusion_minimal_hitting_duality`)**: On a finite decidable source type $\mathrm{Source}$ with a monotone predicate $\mathrm{provable} : \mathrm{Finset}\,\mathrm{Source} \to \mathrm{Prop}$, a removed set $\mathrm{removed}$ is a source cut if and only if it intersects every support satisfying $\operatorname{InclusionMinimalSupport}(\mathrm{provable}, \mathrm{support})$, and $\operatorname{proofResilience}(\mathrm{provable})$ equals the infimum `sInf` in $\mathbb{N}$ of the cardinalities of those hitting sets.
3. **Dominator Deletion Criterion (`dominates_iff_unreachable_after_delete`)**: For any node type $V$, directed edge relation $\mathrm{edge} : V \to V \to \mathrm{Prop}$, and nodes $\mathrm{root}, u, v \in V$ with $u \neq v$ or $\mathrm{root} \neq v$, every directed path from $\mathrm{root}$ to $v$ passes through $u$ ($\operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v)$) if and only if the graph $\operatorname{deleteVertex}(\mathrm{edge}, u)$ (keeping only edges with neither endpoint equal to $u$) has no directed path from $\mathrm{root}$ to $v$:
   $$
   \operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v) \leftrightarrow \neg\operatorname{Nonempty}\big(\operatorname{DirectedPath}(\operatorname{deleteVertex}(\mathrm{edge}, u), \mathrm{root}, v)\big).
   $$

:::

::: {.proof}
In `inclusionMinimal_iff_deletionMinimal`, the forward implication holds without monotonicity because $\mathrm{support}.\mathrm{erase}(c) \subsetneq \mathrm{support}$ (`Finset.erase_ssubset`) for every $c \in \mathrm{support}$; conversely, assuming deletion minimality, for any proper subset $\mathrm{smaller} \subsetneq \mathrm{support}$, `Finset.exists_of_ssubset` selects $c \in \mathrm{support} \setminus \mathrm{smaller}$, so $\mathrm{smaller} \subseteq \mathrm{support}.\mathrm{erase}(c)$, and if $\mathrm{property}(\mathrm{smaller})$ held, monotonicity would yield $\mathrm{property}(\mathrm{support}.\mathrm{erase}(c))$, contradicting deletion minimality.

In `source_cutset_inclusion_minimal_hitting_duality`, `InclusionMinimalSupport` is definitionally $\alpha$-equivalent to `SourceCutsetHittingDuality.IsMinimalProofSupport`, so `simpa only` reduces the statement directly to `source_cutset_hitting_duality`.

In `dominates_iff_unreachable_after_delete`, the backward direction is a transport: if some original path from $\mathrm{root}$ to $v$ avoided $u$, then both endpoints of each of its edges would differ from $u$, so the path would survive edge by edge in the deleted graph, contradicting unreachability; hence every original path passes through $u$. The forward direction has two cases. If $u \neq v$, suppose the deleted graph had a path $p : \mathrm{root} \to v$. Mapping each edge of $p$ back to the original graph gives an original path, which passes through $u$ by the domination hypothesis; on the other hand, structural induction on $p$ shows that the mapped path avoids $u$ (both endpoints of every surviving edge differ from $u$, and the endpoint $v \neq u$), a contradiction. If $u = v$, no edge of the deleted graph ends at $u$, so a path ending at $u$ must be trivial and its start $\mathrm{root}$ equals $v$, contradicting $\mathrm{root} \neq v$. The degenerate case $\mathrm{root} = u = v$ must be excluded: there the trivial path passes through $u$ and, using no edges, also survives in the deleted graph. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch01-s01-infinite-minimal-certified-supports-refutation title="Refutation of Universal Finiteness of Inclusion-Minimal Certified Supports Over Unbounded Domains" lean="D5/S3/ConceptDynamics/DependencyTopology/InfiniteMinimalCertifiedSupports.result"}
Let $\mathrm{claim}$ denote the universal assertion that for every kernel $k : \operatorname{KernelData}(P, \mathrm{Proof}, \mathrm{Ax}, \mathrm{Model})$ satisfying $\operatorname{SourceLaws}(k)$ and every target proposition $p : P$, the family of globally inclusion-minimal certified supports $\operatorname{minimalSupports}(k, p) = \{S \mid \operatorname{Minimal}(\operatorname{Supports}(k, p), S)\}$ is finite. Then $\mathrm{claim}$ is false:

$$
\neg\,\mathrm{claim}.
$$
:::

::: {.proof}
In `InfiniteMinimalCertifiedSupports.result`, we construct a decidable propositional kernel $\mathrm{kernel}$ over $\mathrm{Formula}$ with proof alphabet $\mathrm{Nat} \times \mathrm{Bool}$, root tautologies $a(n) = (\mathrm{atom}(n+1) \to \mathrm{atom}(n+1))$, and target tautology $q = (\neg\mathrm{atom}\,0 \to \neg\mathrm{atom}\,0)$, where witness $(n, \mathrm{false})$ accepts $a(n)$ with empty references and witness $(n, \mathrm{true})$ accepts $q$ with reference set $\{a(n)\}$.

We verify `source_laws : SourceLaws kernel`. For every $n \in \mathbb{N}$, the two-element set $\operatorname{pair}(n) = \{a(n), q\}$ admits an acyclic certificate with strict coordinates $(a(n) \mapsto 0, q \mapsto 1)$ (`pair_certificate`), and any certified support containing $q$ must include the root $a(m)$ referenced by its witness (`forced_root`), proving that $\operatorname{pair}(n) \in \operatorname{minimalSupports}(\mathrm{kernel}, q)$ (`pair_minimal`). Since $n \mapsto \operatorname{pair}(n)$ is injective (`pair_injective`), `Set.infinite_of_injective_forall_mem` proves that $\operatorname{minimalSupports}(\mathrm{kernel}, q)$ is infinite, refuting $\mathrm{claim}$. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch01-s01-twelve-nidanas-downset-and-minimal-cut title="Hand Calculation: Downset Closure on the Twelve Nidanas Poset and Single-Deletion Auditing of Dual Arising Paths"}
Consider the directed chain of the twelve links of dependent origination (*dvādaśa-nidānāni*) $V = \{v_1, v_2, \dots, v_{12}\}$ ($v_1=\text{ignorance}$, $v_2=\text{formations}$, $v_3=\text{consciousness}$, $v_4=\text{name-and-form}$, $v_5=\text{six sense bases}$, $v_6=\text{contact}$, $v_7=\text{feeling}$, $v_8=\text{craving}$, $v_9=\text{clinging}$, $v_{10}=\text{becoming}$, $v_{11}=\text{birth}$, $v_{12}=\text{aging-and-death}$) with directed edges $E = \{(v_i, v_{i+1}) \mid 1 \le i \le 11\}$, augmented by a parallel conditioning branch from feeling ($v_7$) via aversive habit ($v_{8'}$) to clinging ($v_9$):

1. **Partial Order and Alexandrov Specialization Downset**:
   Because every edge strictly increases the link index, no node can reach itself along a nonempty directed path, so $\operatorname{AcyclicEdge}(E)$ holds. By [@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization], clause (1), $\operatorname{Reachable}(E)$ is a partial order. In $\operatorname{upperSetTopology}(\operatorname{Reachable}(E))$, the minimal open neighborhood of craving ($v_8$) is the forward cone $\operatorname{upset}(v_8) = \{v_8, v_9, v_{10}, v_{11}, v_{12}\}$; by [@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization], clause (4), the topological closure of $\{v_8\}$ is its upstream causal downset:
   $$
   \overline{\{v_8\}} = \operatorname{downset}(v_8) = \{v_1, v_2, v_3, v_4, v_5, v_6, v_7, v_8\}.
   $$
2. **Deletion-Minimality Audit and Minimum Cessation Cutset**:
   Restricting attention to the sub-network between contact ($v_6$) and becoming ($v_{10}$) over candidate intervenable sources $\mathrm{Source} = \{v_6, v_7, v_8, v_{8'}, v_9\}$, suppose becoming ($v_{10}$) arises if and only if the active condition set contains either the craving branch $S_1 = \{v_6, v_7, v_8, v_9\}$ or the aversive-habit branch $S_2 = \{v_6, v_7, v_{8'}, v_9\}$.
   Applying [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality], clause (1) to $S_1$: erasing any single coordinate $c \in \{v_6, v_7, v_8, v_9\}$ leaves a 3-element set that contains neither $S_1$ nor $S_2$, verifying $\operatorname{DeletionMinimalSupport}$ and hence $\operatorname{InclusionMinimalSupport}$ (and similarly for $S_2$).
   By [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality], clause (2), any singleton cut from the intersection $S_1 \cap S_2 = \{v_6, v_7, v_9\}$—such as guarding sense contact $\{v_6\}$, mindful contemplation of feeling $\{v_7\}$, or relinquishing clinging $\{v_9\}$—hits both minimal supports simultaneously and achieves cessation with minimum cut cardinality $\operatorname{proofResilience} = 1$, whereas cutting $R = \{v_8\}$ alone misses $S_2$ ($R \cap S_2 = \emptyset$) and fails to form a source cut.
   Checking the same at the level of paths: with ignorance $v_1$ as the starting point, there are exactly two directed paths from $v_1$ to $v_{10}$, one through $v_8$ and one through $v_{8'}$, and both pass through $v_1, \dots, v_7$ and $v_9$. By [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality], clause (3) (here $u \neq v_{10}$), a node dominates $v_{10}$ from $v_1$ exactly when deleting it makes $v_{10}$ unreachable from $v_1$. Deleting any one of $v_6, v_7, v_9$ breaks both paths at once, so all three dominate $v_{10}$; after deleting $v_8$ the path $v_1 \to \cdots \to v_7 \to v_{8'} \to v_9 \to v_{10}$ remains, and after deleting $v_{8'}$ the craving path remains, so neither $v_8$ nor $v_{8'}$ dominates $v_{10}$. Restricted to the candidate sources $\mathrm{Source}$, the two viewpoints yield the same single-link cessation plans $\{v_6\}, \{v_7\}, \{v_9\}$; the upstream links $v_1, \dots, v_5$ outside $\mathrm{Source}$ also dominate $v_{10}$, but they are not candidate sources in this example.

:::

::: {.remark #rem-rel-ch01-s01-assaji-kaccanagotta-sutta-philology title="Philological Citations: Assaji's Pratityasamutpada Verse and the Kaccanagotta-sutta on the Middle Way"}
The formal theorems in this section directly illuminate two foundational passages of the early Buddhist canon:

1. **Assaji's Verse on Dependent Origination (*Vinaya Mahāvagga* I.23.5, Vin I 40)**:
   When the wanderer Śāriputra asked the bhikkhu Assaji to summarize the teaching of his master, Assaji replied with the famous stanza: "Of those dharmas that arise from a cause, the Tathāgata has stated their cause, and also their cessation; thus speaks the Great Ascetic (*Ye dhammā hetuppabhavā, tesaṃ hetuṃ tathāgato āha; tesañ ca yo nirodho, evaṃvādī mahāsamaṇo*)." In our formal model (`MODEL`), "stating their cause" corresponds to computing the reverse specialization closure $\overline{\{x\}} = \operatorname{downset}(x)$ (`specializes_iff_reverse`) and identifying the deletion-minimal causal supports (`inclusionMinimal_iff_deletionMinimal`), while "their cessation" corresponds to the minimum hitting cutset across all minimal supports (`source_cutset_inclusion_minimal_hitting_duality`).
2. **The *Kaccānagotta-sutta* (*Saṃyutta Nikāya* 12.15, SN II 17; *Saṃyukta Āgama* 301)**:
   Addressing Kaccāna on right view (*sammā-diṭṭhi*), the Buddha declares: "This world, Kaccāna, for the most part relies on a duality: upon existence (*atthitā*, eternalism) and upon non-existence (*natthitā*, annihilationism). But for one who sees the arising of the world as it really is with right wisdom, there is no notion of non-existence regarding the world; and for one who sees the cessation of the world as it really is with right wisdom, there is no notion of eternal existence regarding the world... The Tathāgata, avoiding both extremes, teaches the Dhamma by the Middle: 'With ignorance as condition, formations come to be... Such is the arising of this whole mass of suffering. But with the remainderless fading away and cessation of ignorance comes the cessation of formations...'" Topologically, dharmas are neither isolated clopen atoms detached from their upstream closure $\operatorname{downset}(x)$ (refuting eternalism) nor sterile dead-ends devoid of forward open neighborhoods $\operatorname{upset}(x)$ (refuting annihilationism), but nodes in an acyclic reachability poset governed by support-cut duality.

:::
