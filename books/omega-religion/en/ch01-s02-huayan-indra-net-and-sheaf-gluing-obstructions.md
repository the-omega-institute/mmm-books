# 1.2 Huayan Indra's Net Mutual Penetration, Endomorphism Reflection, and Local Gluing Obstructions

In Section 1.3 of the [Chapter 1 main text](ch01-single-field-and-indra-net.md), we used the canonical dependent-fiber equivalence and the three-jewel odd-cycle counterexample ([@thm-relig-ch01-dependent-fiber-and-gluing-obstruction]) to highlight a fundamental structural distinction in the Huayan metaphor of **Indra's Net (*Indrajāla*)**: local jewels cohere seamlessly when they arise as fiber projections of a shared global Dharmadhātu state space, whereas detached pairwise laws can encounter a global gluing obstruction. In this section, we engage the Tang-dynasty Huayan master Fazang's (643–712) doctrines of **mutual identity and mutual interpenetration (*xiangji xiangru*)** and the **Harmony of the Six Characteristics (*liuxiang yuanrong*)** from the *Huayan Wujiao Zhang* and *Cultivation of Contemplation of the Inner Meaning of the Huayan: Ending Delusion and Returning to the Source* (*Wangjin Huanyuan Guan*). Drawing on **type-valued sheaf equalizer theory** and the **running intersection property (RIP)** of hypergraph trees, we answer three decisive mathematical questions:

1. **What is the category-theoretic sheaf condition for mutual interpenetration?** Across a covering family of local perspectives equipped with pairwise pullbacks, when does pairwise agreement of local jewel sections on their overlaps ("mutual reflection of principal and companion") glue uniquely into a single global Dharmadhātu section ("the totality characteristic")?
2. **When a network of local perspectives contains an induced chordless cycle of length $n \ge 4$ or a nonconformal clique of size $|C| \ge 3$ not contained in any single perspective, why can $100\%$ pairwise overlap consistency still fail to admit any global state?**
3. **Even when the perspective graph is an acyclic tree, if the running intersection property is violated, can complete edge-overlap matching still fail to yield a global assignment?**

## 1.2.1 Sheaf Pairwise Equalizers and Running-Intersection Tree Decoding: Positive Constructions of Mutual Interpenetration

In Book 4 of the *Huayan Wujiao Zhang*, Fazang explains how each local dharma (the particularity characteristic, *biexiang*) reflects and participates in constituting the whole cosmos (the totality characteristic, *zongxiang*) through two complementary relations: **mutual identity (*xiangji*)** at the level of shared ontological ground and **mutual interpenetration (*xiangru*)** at the level of functional conditioning. In category theory and sheaf theory, this synthesis of totality (*zong*), particularity (*bie*), similarity (*tong*), difference (*yi*), integration (*cheng*), and disintegration (*huai*) corresponds to **the unique gluing of a pairwise equalizer of local sections into a global section**.

In our formal comparative model (**`MODEL`**), let $\mathcal{C}$ be a category of observational scopes, let $U \in \mathcal{C}$ be the global domain, let $E : \operatorname{PreZeroHypercover}(U)$ be a pre-0-hypercover of local jewel scopes admitting pairwise pullbacks (`E.HasPullbacks`), and let $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$ be a contravariant type-valued presheaf assigning admissible state configurations to each scope. That a family of local jewel configurations agrees on every pairwise overlap pullback is formalized by membership in the **pairwise equalizer section type** $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$.

The frozen theorem `sheaf_sections_equiv_pairwise_equalizer` (**`LEAN ✓`**) proves that whenever the presheaf $F$ satisfies the **sheaf condition (`IsSheafFor F`)** for the covering presieve $E.\mathrm{presieve}_0$, the canonical global-to-local restriction map `toSections` induces an **equivalence of types** between global sections $F.\mathrm{obj}(\mathrm{op}\,U)$ and pairwise compatible local families, and every compatible local family admits a **unique** global section (`∃! globalSection`) restricting to it!

In Huayan philosophy, this is the exact category-theoretic theorem of *chengxiang* (integration into totality): the sheaf condition is the precise mathematical law under which "myriad jewels reflecting one another on their overlaps" is canonically isomorphic to "one unified Dharmadhātu state." Mapping the fourth Huayan patriarch Chengguan's (738–839) famous **Four Dharmadhātus (*si fajie*)** onto this sheaf-theoretic architecture makes the structural division of labor completely transparent:

- **The Dharmadhātu of Phenomena (*shi fajie*)**: The individual local scopes $U_i$ and their unglued local section sets $F(U_i)$ recording distinct particular configurations;
- **The Dharmadhātu of Principle (*li fajie*)**: The unified underlying base object $U$ together with the universal structural sheaf law `IsSheafFor F`;
- **The Dharmadhātu of Non-Obstruction of Principle and Phenomena (*lishi wuai fajie*)**: The canonical bijective equivalence between the global section carrier $F(U)$ and the equalizer of local sections via `toSections` and its unique gluing inverse;
- **The Dharmadhātu of Non-Obstruction Among Phenomena (*shishi wuai fajie*)**: The direct horizontal compatibility of local jewel sections across their pairwise overlap pullbacks $U_i \times_U U_j$ inside $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$, whereby local phenomena mutually reflect and uniquely determine the global whole!

Furthermore, over a finite variable carrier $\mathrm{Var}$ and a finite jewel-node carrier $\mathrm{Node}$, how can we construct an **explicit, executable global decoder without appealing to nonconstructive existence oracles**? Suppose the jewel network forms a tree $T : \operatorname{SimpleGraph}(\mathrm{Node})$ (`T.IsTree`), each jewel $n \in \mathrm{Node}$ observes a variable scope $S(n) \subseteq \mathrm{Var}$, and the scope family satisfies the **running intersection property (`RunningIntersection T S`)**—meaning that whenever two jewels $p, q$ share a variable $x \in S(p) \cap S(q)$, $x$ belongs to the scope of every intermediate jewel along the unique tree path connecting $p$ and $q$.

$$
\forall p, q \in \mathrm{Node},\ \forall x \in S(p) \cap S(q),\ \forall m \in \operatorname{Path}(T, p, q),\ x \in S(m).
$$

The frozen theorem `decode_spec` (**`LEAN ✓`**) proves that for any valid local certificate $a$ selecting one admissible local row $a(n) \in \mathrm{rows}(n)$ per jewel that agrees on every tree-edge separator $S(p) \cap S(q)$ (`Valid T S rows a`), the explicit finite occurrence decoder $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a)$ reconstructs a global assignment whose restriction to every jewel scope $S(n)$ **recovers $a(n)$ identically**!

::: {.viz src="nidana-indra-net" preset="ritree" height="500"}
Decoding on a running-intersection tree. The chord $v_0 v_2$ (dashed, the separator $\{v_0, v_2\}$) splits the four-cycle into two three-variable jewels $n_1 = \{v_0, v_1, v_2\}$ and $n_2 = \{v_0, v_2, v_3\}$; the certificate is $a(n_1) = 111$ and $a(n_2) = 110$, whose rows agree on the separator. The amber pearls show the decoded state $g = (1, 1, 1, 0)$: both jewels are satisfied, and in the row of cells below it is the only full cell among the $16$ assignments.
:::

## 1.2.2 Chordless Long-Cycle Obstructions, Nonconformal Clique Obstructions, and Tree Edge-Matching Failure Without Running Intersection

What happens when a network of local perspectives violates acyclicity or running intersection? If every pair of local scopes has **identical projected relation sets across their entire intersection $S(e) \cap S(f)$**, is a global state guaranteed to exist? Three frozen obstruction theorems establish a decisive negative answer, isolating three distinct topological and combinatorial failure modes:

| Local-to-Global Gluing Regime | Formal Theorem Anchor | Geometric / Hypergraph Structural Condition | Pairwise Consistency Strength & Global Outcome (`MODEL`) |
| :--- | :--- | :--- | :--- |
| **Sheaf & Running-Intersection Gluing** | `sheaf_sections_equiv_pairwise_equalizer`, `decode_spec` | Presheaf satisfies `IsSheafFor` or tree scopes satisfy `RunningIntersection T S` | Every pairwise-compatible local family glues **uniquely** and constructively into a global state (*chengxiang* harmony) |
| **Chordless Long-Cycle Phase Obstruction** | `two_row_cycle_obstruction` | Induced chordless cycle of length $n \ge 4$ (consecutive vertices share a scope; no scope contains nonconsecutive cycle vertices) | At most $2$ Boolean rows per scope; projected sets match on **every complete overlap** $S(e) \cap S(f)$, yet global join is empty |
| **Nonconformal Clique Pigeonhole Obstruction** | `nonconformal_clique_obstruction` | Variable clique $C$ of size $|C| \ge 3$ with every pair together in some scope, but $\forall e,\ \neg(C \subseteq S(e))$ | Nonempty local relations over $\mathrm{Fin}(|C|-1)$ match on every overlap $S(e) \cap S(f)$, yet global join is empty by pigeonhole injectivity |
| **Tree Edge-Matching Without Running Intersection** | `edge_matching_without_ri_is_false` | 3-node tree path $0 - 1 - 2$ where endpoints share variable $x_0$ omitted by middle node $1$ (violating `RunningIntersection`) | Tree-edge intersections are empty (edge matching holds vacuously), but endpoints assign opposite values to $x_0$, leaving global join empty |

Each of these three obstructions carries a distinct structural lesson for comparative ontology:

1. **First Obstruction: Induced Chordless Cycles of Arbitrary Length $n \ge 4$ (`two_row_cycle_obstruction`, `LEAN ✓`)**.
   In the [Chapter 1 main text](ch01-single-field-and-indra-net.md), we saw a 3-cycle obstruction (`compatible_local_laws_can_lack_global_state`). One might wonder whether longer cycles or requiring agreement across the **full intersection** $S(e) \cap S(f)$ of every pair of scopes eliminates the obstruction. `two_row_cycle_obstruction` proves that whenever a scope system $S : E \to \mathrm{Set}\,V$ contains an induced chordless cycle $c : \mathrm{Fin}\,n \hookrightarrow V$ of length $n \ge 4$ (every consecutive pair lies in some scope, and no scope contains a nonconsecutive chord pair), there exist local Boolean relations $R(e) = \{r_0, r_1\}$ with at most two rows per scope whose projections onto **every pairwise intersection $S(e) \cap S(f)$ are strictly equal**, yet an odd XOR phase twist around the closing edge prevents any global assignment $g : V \to \mathrm{Bool}$ from satisfying all $R(e)$!
2. **Second Obstruction: Nonconformal Cliques and Pigeonhole Capacity (`nonconformal_clique_obstruction`, `LEAN ✓`)**.
   Even if long chordless cycles are absent, suppose there is a finite subset of variables $C \subseteq V$ with $|C| \ge 3$ such that every pair of distinct elements $x \neq y \in C$ co-occurs in some local scope $S(e)$, yet no single jewel scope encompasses all of $C$ simultaneously ($\forall e,\ \neg(C \subseteq S(e))$—a **nonconformal clique** in hypergraph theory). `nonconformal_clique_obstruction` constructs nonempty finite local relations $R(e)$ valued in $\mathrm{Fin}(|C|-1)$ (consisting of tuples injective on $S(e) \cap C$): because every scope misses at least one vertex of $C$, $|S(e) \cap C| \le |C|-1$, so local injective embeddings exist everywhere and extend across every pairwise overlap $S(e) \cap S(f)$ via permutation extension (`Equiv.Perm.exists_extending_pair`); yet any global assignment $g : V \to \mathrm{Fin}(|C|-1)$ would have to map all $|C|$ vertices injectively into $|C|-1$ values, violating the pigeonhole principle (`Fintype.card_le_of_injective`)! Philosophically, this proves why Fazang's totality characteristic (*zongxiang*) cannot be replaced by fragmentary sub-views: when a clique of mutually conditioned factors lacks an overarching encompassing perspective, pairwise harmony can still collide with a global capacity obstruction.
3. **Third Obstruction: Tree Edge-Matching Without Running Intersection (`edge_matching_without_ri_is_false`, `LEAN ✓`)**.
   Even on the acyclic 3-node tree $T = \mathrm{pathGraph}\,3$ ($0 - 1 - 2$), if scopes are assigned as $S(0) = \{0\}$, $S(1) = \{1\}$, and $S(2) = \{0\}$, the shared variable $0$ drops out at the middle node $1$, violating `RunningIntersection`. Here both tree-edge intersections $S(0) \cap S(1)$ and $S(1) \cap S(2)$ are empty ($\emptyset$), so singleton local rows setting $x_0 = 0$ at node $0$ and $x_0 = 1$ at node $2$ agree vacuously on every tree edge, yet admit no global assignment!

All three obstructions can be seen one after another in the same checker. The first takes $n = 4$, with the rows of item 1 of the worked example in Section 1.2.3:

::: {.viz src="nidana-indra-net" preset="square" height="500"}
The chordless four-cycle. The pearls $v_0, \dots, v_3$ take the values $0$ and $1$; the jewels $e_0, e_1, e_2$ allow only $\{00, 11\}$ and $e_3$ only $\{01, 10\}$, cyan when satisfied and magenta when violated. All $6$ pairs of jewels have equal projections on their full overlaps; the rail runs through all $16$ assignments, and the row of cells below shows that none satisfies more than $3$ jewels: no cell is full, and there is no global state.
:::

The second replaces the cycle by a clique of three variables in pairs, with values in $\mathrm{Fin}(3-1) = \{0, 1\}$:

::: {.viz src="nidana-indra-net" preset="clique" height="500"}
The three-variable clique. Each jewel sees two pearls and allows only the injective rows $\{01, 10\}$; any two jewels overlap in one pearl, where both project to $\{0, 1\}$. Yet the three pearls would have to differ pairwise with only two values: the best of the $8$ assignments satisfies just $2$ jewels.
:::

The third happens on a tree, where a shared variable drops out halfway:

::: {.viz src="nidana-indra-net" preset="nori" height="500"}
The tree $n_0 - n_1 - n_2$ without running intersection. $n_0$ wants $x_0 = 0$, $n_1$ wants $x_1 = 0$ and $n_2$ wants $x_0 = 1$; both tree edges have empty overlaps, so the edges match. But $n_1$ in the middle does not hold $x_0$, so the two demands on $x_0$ never meet: the best of the $4$ assignments satisfies just $2$ jewels, and there is no global state.
:::

## 1.2.3 Formal Definitions, Theorems, Four-Jewel Cycle Calculation, and Huayan Philology

We now state the formal definition, three verified theorem packages, four-jewel worked calculation, and philological remark for this section.

::: {.definition #def-rel-ch01-s02-indra-net-presheaf-and-running-intersection title="Indra's Net Presheaf Equalizers, Running-Intersection Tree Certificates, and Cycle/Clique Obstructions"}
In our formal comparative model (`MODEL`), an **Indra's Net Local-to-Global Gluing System** comprises three mathematical layers:

1. **Sheaf Hypercover and Pairwise Pullback Equalizer**: Over an object $U$ in a category $\mathcal{C}$, given a pre-0-hypercover $E : \operatorname{PreZeroHypercover}(U)$ with pairwise pullbacks (`E.HasPullbacks`) and a type-valued presheaf $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$, the type of pairwise compatible local section families is $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$, and the canonical restriction map from global sections is $(E.\mathrm{toPreOneHypercover}.\mathrm{multifork}\,F).\mathrm{toSections}$;
2. **Running-Intersection Tree Certificates and Explicit Decoder**: On a finite tree $T : \operatorname{SimpleGraph}(\mathrm{Node})$ (`T.IsTree`) with scopes $S : \mathrm{Node} \to \mathrm{Set}\,\mathrm{Var}$ satisfying $\operatorname{RunningIntersection}(T, S)$ and local relation tables $\mathrm{rows}$, a tuple of selected rows $a : \Pi n,\ \operatorname{Assignment}(O, S(n))$ is a valid certificate (`Valid T S rows a`) if $\forall n,\ a(n) \in \mathrm{rows}(n)$ and $a(p)|_{S(p)\cap S(q)} = a(q)|_{S(p)\cap S(q)}$ for every tree edge $T.\mathrm{Adj}(p, q)$; the explicit decoder $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a)$ evaluates each variable at its first covering node in the enumeration $\mathrm{nodes}$;
3. **Induced Chordless Cycles and Nonconformal Cliques**: On a scope system $S : E \to \mathrm{Set}\,V$, an injective cycle $c : \mathrm{Fin}\,n \hookrightarrow V$ of length $n \ge 4$ whose consecutive pairs lie in scopes of $S$ and whose nonconsecutive pairs never share a scope, and a finite clique $C : \mathrm{Finset}\,V$ of size $|C| \ge 3$ whose distinct pairs each share some scope while $\forall e,\ \neg(C \subseteq S(e))$.

:::

::: {.theorem #thm-rel-ch01-s02-sheaf-pairwise-equalizer-and-tree-decode title="Type-Valued Sheaf Pairwise Equalizer Equivalence and Running-Intersection Tree Certificate Decoding" lean="D5/S3/ConceptDynamics/Gluing/SheafPairwiseEqualizer.sheaf_sections_equiv_pairwise_equalizer D5/S3/ConceptDynamics/Gluing/FiniteRunningIntersection.decode_spec"}
Under [@def-rel-ch01-s02-indra-net-presheaf-and-running-intersection], positive local-to-global gluing obeys the following two verified theorems:

1. **Equivalence Between Global Sheaf Sections and Pairwise Pullback Equalizers (`sheaf_sections_equiv_pairwise_equalizer`)**: If a type-valued presheaf $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$ satisfies the sheaf condition `IsSheafFor F` for the presieve $E.\mathrm{presieve}_0$ of a pre-0-hypercover with pullbacks, then canonical restriction induces an equivalence between global sections and pairwise compatible section families, and every compatible family glues into a unique global section:
   $$
   \exists \mathrm{equiv} : F.\mathrm{obj}(\mathrm{op}\,U) \simeq (E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections},
   $$
   $$
   \Big(\forall s,\ \mathrm{equiv}(s) = \mathrm{toSections}(s)\Big) \ \wedge\ \Big(\forall c,\ \exists! s : F.\mathrm{obj}(\mathrm{op}\,U),\ \mathrm{toSections}(s) = c\Big).
   $$
2. **Exactness of the Finite Running-Intersection Certificate Decoder (`decode_spec`)**: On a finite tree satisfying `T.IsTree` and `RunningIntersection T S`, given an enumeration $\mathrm{nodes}$ covering all nodes and any valid edge-compatible local certificate $a$ (`Valid T S rows a`), the decoded global assignment restricts at every node $n \in \mathrm{Node}$ to the exact chosen local row $a(n)$:
   $$
   \forall n : \mathrm{Node},\ \operatorname{restrictAssignment}\big(\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a), S(n)\big) = a(n).
   $$

:::

::: {.proof}
In `sheaf_sections_equiv_pairwise_equalizer`, `PreZeroHypercover.isLimit_toPreOneHypercover_type_iff` converts the sheaf condition `hSheaf` into the limit property of `multifork F`, and `Multifork.isLimit_types_iff` identifies that limit property with bijectivity of `toSections` (`restrictionBijective`); `Equiv.ofBijective` constructs the equivalence, surjectivity yields existence of a global section for each compatible family, and injectivity yields uniqueness.

In `decode_spec`, `certificate_extends` applies `local_row_extends_raw_join` to the singleton relation family `{a n}` under `RunningIntersection T S` to obtain a global assignment $j$ restricting to $a(n)$ at every node $n$; since $\operatorname{decode}$ evaluates each variable $x$ by using `nodes.chooseX` to pick a covering node $n_x$ and returning $a(n_x)(x) = j(x)$, function extensionality proves $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a) = j$, so its restriction to every $S(n)$ equals $a(n)$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction title="Two-Row Induced-Cycle Gluing Obstruction and Nonconformal Clique Gluing Obstruction" lean="D5/S3/ConceptDynamics/Gluing/TwoRowCycleObstruction.two_row_cycle_obstruction D5/S3/ConceptDynamics/Gluing/NonconformalCliqueObstruction.nonconformal_clique_obstruction"}
When a scope hypergraph $S : E \to \mathrm{Set}\,V$ contains an induced chordless cycle or a nonconformal clique, complete pairwise overlap agreement can still fail to admit a global assignment:

1. **Two-Row Boolean Gluing Obstruction on Induced Cycles of Length $n \ge 4$ (`two_row_cycle_obstruction`)**: If $n \ge 4$ and an injective cycle $c : \mathrm{Fin}\,n \to V$ has every consecutive pair $(c(i), c(\operatorname{finRotate}\,n\,i))$ together in some scope $S(e)$ while no scope contains any nonconsecutive cycle pair, then there exist Boolean local relations $R : \Pi e : E,\ \mathrm{Set}(S(e) \to \mathrm{Bool})$ with at most two rows per scope ($R(e) = \{r_0, r_1\}$) whose projected sets onto every pairwise intersection $S(e) \cap S(f)$ are equal, yet no global Boolean assignment $g : V \to \mathrm{Bool}$ restricts into $R(e)$ for all $e$.
2. **Pigeonhole Gluing Obstruction on Nonconformal Cliques of Size $|C| \ge 3$ (`nonconformal_clique_obstruction`)**: On a finite variable carrier $V$, if a subset $C : \mathrm{Finset}\,V$ with $|C| \ge 3$ has every distinct pair $x \neq y \in C$ together in some scope $S(e)$ while no scope contains all of $C$ ($\forall e,\ \neg(C \subseteq S(e))$), then there exist nonempty finite local relations $R : \Pi e : E,\ \mathrm{Finset}(S(e) \to \mathrm{Fin}(|C|-1))$ whose projected sets onto every pairwise intersection $S(e) \cap S(f)$ are equal, yet no global assignment $g : V \to \mathrm{Fin}(|C|-1)$ restricts into $R(e)$ for all $e$.

:::

::: {.proof}
In `two_row_cycle_obstruction`, for each scope $A = S(e)$ define the local phase twist $\operatorname{phase}(A, c(0), c(n-1), x) := \operatorname{decide}(c(0) \in A \land x = c(n-1))$, which flips parity only at the last cycle vertex inside a scope containing both endpoints $c(0)$ and $c(n-1)$, and let $R(e)$ consist of the two rows generated by XORing $b \in \{\mathrm{false}, \mathrm{true}\}$ with this phase. By chordlessness (`endpoints` and `overlap_charge`), the phase difference between any two scopes $A, B$ is constant across their overlap $A \cap B$, allowing every row of $A$ to extend to a matching row of $B$ (`extend_row`); however, any global assignment $g : V \to \mathrm{Bool}$ satisfies $g(c(n-1)) = g(c(0))$ along the first $n-1$ cycle steps while the closing edge forces $g(c(n-1)) = \neg g(c(0))$, a contradiction.

In `nonconformal_clique_obstruction`, let $q = |C| - 1 > 0$ and define $R(e) = \operatorname{cliqueRows}(C, S(e), q)$ as the set of local tuples that are injective on $S(e) \cap C$. Since $\neg(C \subseteq S(e))$, we have $|S(e) \cap C| \le q$, so `scope_embedding` guarantees that $R(e)$ is nonempty, and `Equiv.Perm.exists_extending_pair` (`extend_overlap`) proves that every local row extends across any pairwise overlap $S(e) \cap S(f)$; yet any global solution $g : V \to \mathrm{Fin}(|C|-1)$ would be injective on all of $C$ because every pair in $C$ co-occurs in some scope, yielding $|C| \le |C| - 1$ by `Fintype.card_le_of_injective`, a contradiction. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch01-s02-running-intersection-necessity-refutation title="Refutation of Tree Edge-Matching Sufficiency Without the Running Intersection Property" lean="D5/S3/ConceptDynamics/Gluing/RunningIntersectionNecessity.edge_matching_without_ri_is_false"}
Let $\mathrm{EdgeMatchingSufficesWithoutRI}$ denote the assertion that for every tree $T : \operatorname{SimpleGraph}(\mathrm{Fin}\,3)$, scope assignment $S : \mathrm{Fin}\,3 \to \mathrm{Set}(\mathrm{Fin}\,2)$, and nonempty local relation family $\Gamma$ satisfying $\operatorname{EdgeProjectionConsistency}(T, S, \Gamma)$, the global join $\operatorname{rawJoin}$ is nonempty. Then this assertion is false:

$$
\neg\,\mathrm{EdgeMatchingSufficesWithoutRI}.
$$
:::

::: {.proof}
In `edge_matching_without_ri_is_false`, take the 3-node path tree $T = \operatorname{pathGraph}(3)$ (`literal_tree`) with scopes $S(0) = \{0\}$, $S(1) = \{1\}$, $S(2) = \{0\}$ and singleton local relations $\mathrm{rows}(0) = \{x_0 \mapsto 0\}$, $\mathrm{rows}(1) = \{x_1 \mapsto 0\}$, $\mathrm{rows}(2) = \{x_0 \mapsto 1\}$.

Every adjacent tree edge has empty separator $S(p) \cap S(q) = \emptyset$ (`empty_separators`), so the restricted edge projections match vacuously (`literal_matching`); however, any global assignment $j \in \operatorname{rawJoin}$ must satisfy both $j(0) = 0$ (from node $0$) and $j(0) = 1$ (from node $2$), yielding the contradiction $(0 : \mathrm{Fin}\,2) = 1$ (`no_global_row`). The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch01-s02-four-jewel-cycle-vs-running-intersection-tree title="Hand Calculation: Four-Jewel Induced-Cycle Obstruction, Three-Variable Nonconformal Clique, and Chordal Running-Intersection Decoding"}
Consider a four-variable Dharmadhātu feature set $V = \{v_0, v_1, v_2, v_3\}$ under three contrasting scope configurations:

1. **Four-Jewel Induced Chordless Cycle (Verifying [@thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction], clause (1))**:
   Let four jewel scopes form a chordless 4-cycle: $S(e_0) = \{v_0, v_1\}$, $S(e_1) = \{v_1, v_2\}$, $S(e_2) = \{v_2, v_3\}$, and $S(e_3) = \{v_3, v_0\}$. Following `two_row_cycle_obstruction`, we assign two Boolean rows to each scope:
   $$
   R(e_0) = R(e_1) = R(e_2) = \{(0,0), (1,1)\}, \qquad R(e_3) = \{(0,1), (1,0)\}.
   $$
   Checking all $\binom{4}{2} = 6$ pairwise intersections $S(e_j) \cap S(e_k)$: for adjacent scopes (single-variable overlap $\{v_m\}$), both projected sets equal $\{0, 1\}$; for opposite scopes (such as $e_0$ and $e_2$, where $S(e_0) \cap S(e_2) = \emptyset$), both projected sets equal the singleton empty tuple $\{()\}$. Hence **every pair of jewels has $100\%$ identical projections on its full overlap**, yet chaining $v_0 = v_1 = v_2 = v_3 \neq v_0$ around the cycle leaves the global join empty ($\emptyset$).
2. **Three-Variable Nonconformal Clique (Verifying [@thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction], clause (2))**:
   For the 3-element clique $C = \{v_0, v_1, v_2\}$ valued in $\mathrm{Fin}(3-1) = \{0, 1\}$ across pairwise scopes $S(e_{01})=\{v_0,v_1\}$, $S(e_{12})=\{v_1,v_2\}$, $S(e_{02})=\{v_0,v_2\}$, each scope has size $2 \le 2$ and admits the injective relation $\{(0,1), (1,0)\}$ with matching single-coordinate marginals $\{0,1\}$; yet by the pigeonhole principle, no global map $g : \{v_0,v_1,v_2\} \to \{0,1\}$ can be injective on all three vertices simultaneously.
3. **Adding a Totality Chord to Form a Running-Intersection Tree (Verifying [@thm-rel-ch01-s02-sheaf-pairwise-equalizer-and-tree-decode], clause (2))**:
   If we triangulate the 4-cycle into a two-node tree of 3-variable scopes $S(n_1) = \{v_0, v_1, v_2\}$ and $S(n_2) = \{v_0, v_2, v_3\}$ sharing the chordal separator $S(n_1) \cap S(n_2) = \{v_0, v_2\}$, `RunningIntersection` holds. Selecting any separator-compatible certificate:
   $$
   a(n_1) = (v_0 \mapsto 1,\ v_1 \mapsto 1,\ v_2 \mapsto 1), \qquad a(n_2) = (v_0 \mapsto 1,\ v_2 \mapsto 1,\ v_3 \mapsto 0),
   $$
   the explicit decoder $\operatorname{decode}$ immediately reconstructs the coherent global state $g = (1, 1, 1, 0)$, whose restrictions to $S(n_1)$ and $S(n_2)$ recover $a(n_1)$ and $a(n_2)$ without loss.

:::

::: {.remark #rem-rel-ch01-s02-fazang-ten-mysterious-gates-and-calming-contemplation title="Philological Citations: Fazang's Six Characteristics in the Huayan Wujiao Zhang and the Ocean-Seal Samadhi in the Wangjin Huanyuan Guan"}
The sheaf-equalizer and hypergraph-obstruction theorems proved in this section clarify two central doctrines of Fazang's Huayan corpus:

1. **The Six Characteristics (*Liuxiang Yuanrong*) and Ten Mysterious Gates in the *Huayan Wujiao Zhang***:
   In Book 4 of the *Huayan Yisheng Jiaoyi Fenqi Zhang* (*Taishō Tripiṭaka* Vol. 45, No. 1866, pp. 507c–509a), Fazang uses the analogy of a house and its rafters to explain the Six Characteristics: totality (*zongxiang*, the one house), particularity (*biexiang*, the distinct rafters and tiles), similarity (*tongxiang*, their non-contradictory mutual agreement), difference (*yixiang*, their distinct local roles), integration (*chengxiang*, the rafters jointly accomplishing the house), and disintegration (*huaixiang*, each rafter remaining in its own local scope without overstepping). In our formal model (`MODEL`), *yixiang* corresponds to the distinct local scopes $S(e)$, *tongxiang* corresponds to pairwise overlap agreement in the equalizer, and *chengxiang* corresponds to the unique gluing of compatible local sections into a global section $F.\mathrm{obj}(\mathrm{op}\,U)$ under the sheaf condition (`sheaf_sections_equiv_pairwise_equalizer`) or running-intersection tree decoding (`decode_spec`).
2. **The Ocean-Seal Samādhi (*Haiyin Sanmei*) in the *Wangjin Huanyuan Guan***:
   In his *Cultivation of Contemplation of the Inner Meaning of the Huayan: Ending Delusion and Returning to the Source* (*Xiu Huayan Aozhi Wangjin Huanyuan Guan*, *Taishō Tripiṭaka* Vol. 45, No. 1876, p. 637c), Fazang derives the "Constant Function of the Ocean-Seal Multiplicities" (*haiyin senluo changzhu yong*) and the "Unimpeded Function of the Luminous Dharmadhātu" (*fajie yuanming zizai yong*) from the "One Mind-Substance of Intrinsic Purity" (*zixing qingjing yuanming ti*). Our three obstruction theorems—`two_row_cycle_obstruction`, `nonconformal_clique_obstruction`, and `edge_matching_without_ri_is_false`—show mathematically why this shared global ground or running-intersection connectivity is indispensable: without an encompassing totality scope or unbroken separator connectivity, mere pairwise agreement among local jewels cannot prevent chordless-cycle holonomy or nonconformal-clique capacity breakdown.

:::
