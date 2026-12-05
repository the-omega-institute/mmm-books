# 2.1 Kripke Epistemic Frames, Positive Introspection, and Higher-Order Ignorance

In 1962, Jaakko Hintikka's *Knowledge and Belief* introduced Saul Kripke's possible-worlds accessibility relation into analytic epistemology, defining "the agent knows $P$" ($K P$) as the truth of $P$ across all epistemically accessible alternative worlds. Immediately thereafter, a half-century debate erupted over two higher-order introspection principles: **positive introspection (the $KK$ thesis or Axiom $4$: $K P \to K K P$)**, which asserts that knowing $P$ entails knowing that one knows $P$, and **negative introspection (Axiom $5$: $\neg K P \to K \neg K P$)**, which asserts that failing to know $P$ entails knowing that one does not know $P$.

In *Knowledge and Its Limits* (2000), Timothy Williamson mounted his celebrated anti-luminosity and margin-of-error argument against positive introspection: whenever an agent's perceptual discrimination is subject to a finite margin of error across a finely gradated continuum, epistemic accessibility $R$ is reflexive and symmetric but **fails transitivity**, causing $K P \to K K P$ to fail near the boundary of $P$. By contrast, in the topological modal semantics initiated by J. C. C. McKinsey and Alfred Tarski (1944), the knowledge operator is interpreted as the **topological interior** ($\mathrm{interior}$). Because interior is idempotent in every topological space ($\mathrm{interior}(\mathrm{interior}(P)) = \mathrm{interior}(P)$), topological knowledge demarcates the exact structural regime where positive introspection $K K P = K P$ holds universally—yet as soon as the topology departs from a clopen equivalence partition (for instance, on the semi-decidable Sierpiński space), negative introspection fails and **second-order ignorance** ("not knowing that one does not know") emerges.

Furthermore, bridging Gettier counterexamples (see our parent chapter's theorem [@thm-wphil-ch02-gettier-and-modal-knowledge-laws], clauses (1)–(2)) to the anti-skeptical epistemic closure debate (Dretske 1970; Nozick 1981) requires resolving three foundational questions:

1. **Vacuous omniscience on empty evidence fibers versus anchor factivity**: What happens to purely conditional fiber knowledge ("every admissible world with evidence $b$ satisfies $P$") when an evidence value $b$ has no admissible witness at all, and how does anchor-bound **robust knowledge** (`robustKnowledge`) restore factivity?
2. **The exact boundary between partition knowledge, general topological knowledge, and higher-order ignorance**: Why do readout partitions eliminate second-order ignorance whereas general topological interiors permit non-empty second-order ignorance?
3. **Epistemic closure under local fiber implication without global logical entailment**: Can an agent deduce known conclusions $Q$ from known premises $P$ across their admissible evidence fiber even when the unconditional global implication $\forall x,\, P(x) \to Q(x)$ fails at inadmissible skeptical worlds?

## 1. Formal Definitions of Topological Knowledge, Higher-Order Ignorance, and Robust Fibers

We formalize relational Kripke knowledge, topological interior knowledge, higher-order ignorance sets, and admissible robust fiber knowledge within a single type-theoretic signature.

::: {.definition #def-wp-ch02-s01-topological-knowledge-and-robust-fibers title="Kripke Relational Knowledge, Topological Interior Knowledge, Higher-Order Ignorance, and Robust Fiber Knowledge"}
Let $X$ be a carrier type of possible worlds (or states), $B$ an evidence readout type, $e : X \to B$ an evidence map, and $\mathrm{Adm} : X \to \mathrm{Prop}$ an admissibility predicate on worlds:

1. **Kripke relational knowledge versus topological interior knowledge**: On a Kripke epistemic frame $(X, R)$ with accessibility relation $R : X \to X \to \mathrm{Prop}$, the **relational knowledge operator** on $P \subseteq X$ is:

   $$K_R(P) := \{x \in X \mid \forall y \in X,\, R(x,y) \implies y \in P\}.$$

   On a topological space $(X, \mathcal{T})$, the **topological knowledge operator** maps each proposition $P \subseteq X$ to its topological interior (the largest open set contained in $P$):

   $$K_{\mathcal{T}}(P) := \mathrm{interior}_{\mathcal{T}}(P).$$

2. **First-order and second-order ignorance boundaries**: For any knowledge operator $K : \mathcal{P}(X) \to \mathcal{P}(X)$ and proposition $P \subseteq X$, the **first-order ignorance set** is $\mathrm{Ign}^1_K(P) := (K(P))^c$, and the **second-order ignorance set** (states that neither know $P$ nor know that they do not know $P$) is:

   $$\mathrm{Ign}^2_K(P) := (K(P))^c \cap \Big(K\big((K(P))^c\big)\Big)^c.$$

3. **Conditional fiber knowledge and anchor-factive robust knowledge**: For an evidence value $b \in B$ and predicate $P : X \to \mathrm{Prop}$, **conditional fiber knowledge** asserts that $P$ holds at every admissible world in the fiber $e^{-1}(b)$:

   $$\mathrm{fiberKnowledge}(\mathrm{Adm}, e, b, P) := \forall x \in X,\, \big(\mathrm{Adm}(x) \land e(x) = b\big) \implies P(x).$$

   At a designated anchor world $x_0 \in X$, **robust knowledge** ($\mathrm{robustKnowledge}$) conjoins admissibility and truth at the anchor with conditional fiber knowledge at $e(x_0)$:

   $$\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0) := \mathrm{Adm}(x_0) \land P(x_0) \land \mathrm{fiberKnowledge}(\mathrm{Adm}, e, e(x_0), P).$$

4. **Local fiber implication**: At an anchor $x_0 \in X$, **local fiber implication** from $P$ to $Q$ asserts that $P$ entails $Q$ across all admissible worlds sharing $x_0$'s evidence:

   $$\mathrm{fiberImplication}(\mathrm{Adm}, e, P, Q, x_0) := \forall x \in X,\, \big(\mathrm{Adm}(x) \land e(x) = e(x_0) \land P(x)\big) \implies Q(x).$$

:::

## 2. Topological S4 Laws, Partition Equivalence, and Sierpiński Second-Order Ignorance

Our first theorem establishes the universal S4 modal algebra of topological interior knowledge (including positive introspection idempotence $K_{\mathcal{T}}(K_{\mathcal{T}}(P)) = K_{\mathcal{T}}(P)$), proves its pointwise equivalence with readout fiber knowledge in the partition topology, and demonstrates how general topological spaces such as the Sierpiński space generate irreducible second-order ignorance.

::: {.theorem #thm-wp-ch02-s01-topological-s4-and-sierpinski-ignorance title="Topological S4 Knowledge Laws, Partition-Interior Equivalence, and the Sierpinski Second-Order Ignorance Boundary" lean="D5/S3/ConceptDynamics/Epistemic/TopologicalKnowledgeOperator.topological_knowledge_operator_laws D5/S3/ConceptDynamics/Epistemic/FiberInteriorEquivalence.fiber_interior_equivalence D5/S3/ConceptDynamics/Epistemic/PartitionAndGeneralNegativeIntrospectionContrast.partition_and_general_negative_introspection_contrast"}
For the topological knowledge operator $K_{\mathcal{T}} = \mathrm{interior}_{\mathcal{T}}$ and readout partition knowledge $K_q = \mathrm{fiberKnowledge}(q)$, the following three theorems hold:

1. **Universal S4 algebraic laws of topological knowledge** (`topological_knowledge_operator_laws`): In every topological space $(X, \mathcal{T})$, the interior knowledge operator $K_{\mathcal{T}}(P) := \mathrm{interior}_{\mathcal{T}}(P)$ satisfies:
   - **Factivity (Axiom $T$)**: $\forall P \subseteq X,\; K_{\mathcal{T}}(P) \subseteq P$;
   - **Covariant monotonicity**: $\forall P, Q \subseteq X,\; P \subseteq Q \implies K_{\mathcal{T}}(P) \subseteq K_{\mathcal{T}}(Q)$;
   - **Binary conjunction preservation**: $\forall P, Q \subseteq X,\; K_{\mathcal{T}}(P \cap Q) = K_{\mathcal{T}}(P) \cap K_{\mathcal{T}}(Q)$;
   - **Positive introspection idempotence (the $KK$ law / Axiom $4$)**: $\forall P \subseteq X,\; K_{\mathcal{T}}\big(K_{\mathcal{T}}(P)\big) = K_{\mathcal{T}}(P)$.
2. **Pointwise equivalence of partition interior and readout fiber knowledge** (`fiber_interior_equivalence`): When $X$ carries the partition topology $\mathrm{partitionTopology}(q)$ induced by a readout $q : X \to B$, a state $x \in X$ lies in the topological interior of $P$ if and only if $P$ holds at every state $y \in X$ with $q(y) = q(x)$:

   $$x \in \mathrm{interior}_{\mathrm{partitionTopology}(q)}(P) \iff x \in \mathrm{fiberKnowledge}(q, P).$$

3. **Contrast between partition knowledge and general topological knowledge on higher-order ignorance** (`partition_and_general_negative_introspection_contrast`):
   - In every readout partition topology $\mathrm{partitionTopology}(q)$, the first-order ignorance set $(K_q(P))^c$ is open and negative introspection holds everywhere, forcing the second-order ignorance set to vanish ($\mathrm{Ign}^2_{K_q}(P) = \emptyset$);
   - Conversely, on $\mathrm{Prop}$ equipped with the Sierpiński topology $\mathcal{T}_{\mathrm{Sierp}} = \{\emptyset, \{\mathrm{True}\}, \mathrm{Prop}\}$ and target proposition $P = \{\mathrm{True}\}$, the state $x = \mathrm{False}$ neither knows $P$ nor knows that it fails to know $P$, witnessing non-empty second-order ignorance:

     $$\mathrm{False} \notin \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{True}\}) \;\land\; \mathrm{False} \notin \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}\Big(\big(\mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{True}\})\big)^c\Big).$$

:::

::: {.proof}
Clause 1 follows directly from the fundamental laws of topological interior: `interior_subset` yields $K_{\mathcal{T}}(P) \subseteq P$, `interior_mono` yields monotonicity, `interior_inter` yields $K_{\mathcal{T}}(P \cap Q) = K_{\mathcal{T}}(P) \cap K_{\mathcal{T}}(Q)$, and `interior_interior` yields positive introspection idempotence $K_{\mathcal{T}}(K_{\mathcal{T}}(P)) = K_{\mathcal{T}}(P)$. Clause 2 uses the definition of open sets in $\mathrm{partitionTopology}(q)$ as unions of $q$-fibers: any open neighborhood of $x$ inside $P$ must contain the entire fiber $\{y \mid q(y) = q(x)\}$, which is itself an open neighborhood of $x$. In Clause 3, symmetry and transitivity of $q(x) = q(y)$ ensure that $(K_q(P))^c$ is a union of fibers and therefore open; on the Sierpiński space, $\{\mathrm{True}\}$ is open so $\mathrm{interior}(\{\mathrm{True}\}) = \{\mathrm{True}\}$, whereas its complement $\{\mathrm{False}\}$ contains no non-empty open subset (since $\{\mathrm{True}\}$ is the only proper non-empty open set), giving $\mathrm{interior}(\{\mathrm{False}\}) = \emptyset$ and $\mathrm{False} \notin \emptyset$. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch02-s01-topological-s4-and-sierpinski-ignorance] pinpoints the exact structural dividing line for introspection: positive introspection ($K P \to K K P$) holds whenever the set of knowing states $K(P)$ is guaranteed to be an open (self-evident) neighborhood, which is true for every topological interior (and every reflexive-transitive S4 preorder frame), but fails as soon as non-transitive perceptual margins of error prevent $K_R(P)$ from being open.

## 3. Vacuous Omniscience, Robust Factivity, and Local Fiber Epistemic Closure

We now examine how the admissibility predicate $\mathrm{Adm}$ interacts with the evidence map $e : X \to B$, proving vacuous omniscience on unpopulated fibers, anchor factivity of robust knowledge, and epistemic closure under local fiber implication without global entailment.

::: {.theorem #thm-wp-ch02-s01-vacuous-omniscience-factivity-and-fiber-closure title="Vacuous Omniscience on Empty Fibers, Robust Factivity, and Non-Global Local Fiber Closure" lean="D5/S3/ConceptDynamics/Epistemic/VacuousOmniscience.empty_fiber_knows_everything D5/S3/ConceptDynamics/Epistemic/RobustKnowledgeFactivity.robust_knowledge_factivity D5/S3/ConceptDynamics/Epistemic/KnowledgeClosureUnderFiberImplication.fiber_implication_not_global_counterexample"}
In the state-evidence architecture with admissibility predicate $\mathrm{Adm} : X \to \mathrm{Prop}$, the following three epistemological theorems hold:

1. **Vacuous omniscience on unpopulated evidence fibers** (`empty_fiber_knows_everything`, axiom-free `[]`): If an evidence reading $b \in B$ is never attained by any admissible world ($\forall x \in X,\, \mathrm{Adm}(x) \implies e(x) \neq b$), then conditional fiber knowledge holds vacuously at $b$ for **every** proposition $P : X \to \mathrm{Prop}$ (including false and contradictory propositions):

   $$\big(\forall x \in X,\, \mathrm{Adm}(x) \implies e(x) \neq b\big) \implies \forall P : X \to \mathrm{Prop},\; \mathrm{fiberKnowledge}(\mathrm{Adm}, e, b, P).$$

2. **Anchor factivity of robust knowledge** (`robust_knowledge_factivity`, axiom-free `[]`): For every anchor world $x_0 \in X$ and proposition $P : X \to \mathrm{Prop}$, robust knowledge $\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0)$ guarantees that the anchor fiber is inhabited by the admissible world $x_0$ and that $P(x_0)$ is true:

   $$\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0) \implies P(x_0).$$

3. **Epistemic closure under local fiber implication without global validity** (`fiber_implication_not_global_counterexample`, axiom-free `[]`): On $X = \mathrm{Bool}$ with admissibility $\mathrm{Adm}(x) := (x = \mathrm{true})$, constant evidence $e(x) := ()$, premise $P(x) := \mathrm{True}$, and conclusion $Q(x) := (x = \mathrm{true})$, the actual anchor $x_0 = \mathrm{true}$ simultaneously satisfies:
   - Robust knowledge of the premise $P$: $\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, \mathrm{true})$;
   - Local fiber implication from $P$ to $Q$: $\mathrm{fiberImplication}(\mathrm{Adm}, e, P, Q, \mathrm{true})$;
   - **Failure of global unconditional implication**: $\neg (\forall x \in \mathrm{Bool},\, P(x) \to Q(x))$;
   - Robust knowledge of the conclusion $Q$: $\mathrm{robustKnowledge}(\mathrm{Adm}, e, Q, \mathrm{true})$.
:::

::: {.proof}
In Clause 1, given any predicate $P$, world $x \in X$, and hypotheses $\mathrm{Adm}(x) \land e(x) = b$, the empty-fiber condition $\mathrm{Adm}(x) \implies e(x) \neq b$ directly contradicts $e(x) = b$, deriving $P(x)$ by ex falso. Clause 2 projects the second conjunct $P(x_0)$ directly from the definition of `robustKnowledge`. In Clause 3, at anchor $x_0 = \mathrm{true}$ on $\mathrm{Bool}$, $\mathrm{Adm}(\mathrm{true})$, $P(\mathrm{true})$, and $Q(\mathrm{true})$ all hold; for any world $x$ satisfying $\mathrm{Adm}(x) \land e(x) = ()$, unfolding $\mathrm{Adm}(x)$ forces $x = \mathrm{true}$ and hence $Q(x)$, verifying both `fiberImplication` and `robustKnowledge` of $Q$; finally, at the inadmissible world $x = \mathrm{false}$, $P(\mathrm{false}) = \mathrm{True}$ holds while $Q(\mathrm{false}) = (\mathrm{false} = \mathrm{true})$ is false, refuting the global implication $\forall x,\, P(x) \to Q(x)$. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch02-s01-vacuous-omniscience-factivity-and-fiber-closure], clause (3), resolves the classical **Dretske–Nozick epistemic closure puzzle**: to deductively extend knowledge from a premise $P$ ("that animal is a zebra") to a conclusion $Q$ ("it is not a cleverly painted mule"), the agent does not need $P \to Q$ to hold across all logically possible worlds (including remote, inadmissible skeptical scenarios $x = \mathrm{false} \notin \mathrm{Adm}$); local implication `fiberImplication` across the admissible evidence fiber suffices to close `robustKnowledge`.

Beyond single-premise closure lies multi-premise closure. Henry Kyburg's lottery paradox (1961) and David Makinson's preface paradox (1965) show that if rational acceptance means "probability above a threshold," an agent may accept "this ticket will lose" for every ticket while being unable to accept the conjunction of these claims. Robust knowledge escapes this difficulty because it requires the proposition to hold at every point of the admissible evidence fiber, and pointwise truth is closed under conjunction.

::: {.theorem #thm-wp-ch02-s01-robust-knowledge-conjunction-closure title="Conjunction Closure of Robust Knowledge" lean="D5/S3/ConceptDynamics/Epistemic/RobustKnowledgeConjunction.robust_knowledge_conjunction"}
Let $\mathrm{Adm} : X \to \mathrm{Prop}$ be an admissibility predicate, $e : X \to B$ an evidence readout, $P, Q : X \to \mathrm{Prop}$ propositions, and $x_0 \in X$ an anchor. If both $\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0)$ and $\mathrm{robustKnowledge}(\mathrm{Adm}, e, Q, x_0)$ hold, then

$$\mathrm{robustKnowledge}\big(\mathrm{Adm}, e, \lambda x.\, P(x) \land Q(x), x_0\big).$$
:::

::: {.proof}
Both premises supply the admissibility $\mathrm{Adm}(x_0)$ of the same anchor; $P(x_0)$ and $Q(x_0)$ combine into $P(x_0) \land Q(x_0)$; and for every state $x$ with $\mathrm{Adm}(x) \land e(x) = e(x_0)$, the two premises give $P(x)$ and $Q(x)$ respectively. The full proof is checked by the Lean kernel.
:::

This closure law does not conflict with the lottery paradox; it marks the boundary between two epistemic notions. Threshold acceptance can accumulate a little probability of error with every conjunction, whereas robust knowledge tolerates no counterexample world in the fiber, so there is no error to accumulate. The price is equally clear (hand derivation): in a lottery model whose evidence cannot tell which ticket wins, the fiber contains, for each ticket $i$, an admissible world where ticket $i$ wins, so the agent has no robust knowledge that ticket $i$ will lose.

## 4. Worked Example: A Three-World Margin-of-Error $KK$ Failure and Sierpiński Ignorance

We perform two explicit finite calculations contrasting the failure of $K P \to K K P$ on a non-transitive margin-of-error frame against the preservation of $K K P = K P$ and failure of negative introspection on the Sierpiński space.

::: {.example #ex-wp-ch02-s01-margin-of-error-kk-failure-and-sierpinski-ignorance title="A Three-World Margin-of-Error Counterexample to KK and Second-Order Ignorance on Sierpinski Space"}
**Calculation 1: Failure of positive introspection $K_R(P) \to K_R(K_R(P))$ on a three-world margin-of-error frame.**
Let $W = \{w_0, w_1, w_2\}$ represent three possible worlds in which a tree has height $10\text{ m}$, $11\text{ m}$, or $12\text{ m}$, respectively. Suppose naked-eye estimation has a margin of error of $\pm 1\text{ m}$, so two worlds are epistemically indistinguishable ($R(w_i, w_j)$) if and only if $|i - j| \le 1$. Here $R$ is reflexive and symmetric (a $B$-frame), but **non-transitive** since $R(w_0, w_1)$ and $R(w_1, w_2)$ hold while $\neg R(w_0, w_2)$.

Take the proposition $P = \{w_0, w_1\}$ ("the tree is at most $11\text{ m}$ tall"). We compute the accessible neighborhood $R(w_i)$, first-order knowledge $K_R(P)$, and second-order knowledge $K_R(K_R(P))$ at each world:

| World $w_i$ | Accessible Alternatives $R(w_i)$ | $w_i \in P$ | First-Order $w_i \in K_R(P)$ ($R(w_i) \subseteq P$) | Second-Order $w_i \in K_R(K_R(P))$ ($R(w_i) \subseteq K_R(P)$) |
| :---: | :---: | :---: | :---: | :---: |
| $w_0$ | $\{w_0, w_1\}$ | $\mathrm{T}$ | **$\mathrm{T}$** ($\{w_0, w_1\} \subseteq \{w_0, w_1\}$) | **$\mathrm{F}$** ($w_1 \in R(w_0)$ but $w_1 \notin K_R(P)$) |
| $w_1$ | $\{w_0, w_1, w_2\}$ | $\mathrm{T}$ | **$\mathrm{F}$** ($w_2 \in R(w_1)$ but $w_2 \notin P$) | **$\mathrm{F}$** ($R(w_1) \not\subseteq \{w_0\}$) |
| $w_2$ | $\{w_1, w_2\}$ | $\mathrm{F}$ | **$\mathrm{F}$** ($w_2 \notin P$) | **$\mathrm{F}$** ($R(w_2) \not\subseteq \{w_0\}$) |

Thus $K_R(P) = \{w_0\}$ whereas $K_R(K_R(P)) = \emptyset$. At the actual world $w_0$, the agent **knows** $P$ (since both worlds within $\pm 1\text{ m}$ of $10\text{ m}$ have height $\le 11\text{ m}$), yet the agent **does not know that they know $P$** (because at the accessible world $w_1 = 11\text{ m}$, the world $w_2 = 12\text{ m}$ cannot be ruled out). Non-transitivity prevents $K_R(P)$ from being an open interior, breaking $K P \to K K P$ at $w_0$.

**Calculation 2: Preservation of $KK$ and emergence of second-order ignorance on the Sierpiński space (verifying `partition_and_general_negative_introspection_contrast`).**
Now consider the two-point carrier $X = \{\mathrm{False}, \mathrm{True}\}$ equipped with the Sierpiński topology $\mathcal{T}_{\mathrm{Sierp}} = \{\emptyset, \{\mathrm{True}\}, X\}$ (which corresponds to a reflexive, transitive, asymmetric specialization preorder where $\mathrm{True}$ accesses only $\{\mathrm{True}\}$ while $\mathrm{False}$ accesses $\{\mathrm{False}, \mathrm{True}\}$). For $K(S) := \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(S)$ and $P = \{\mathrm{True}\}$:

1. **First-order knowledge and positive introspection**: Because $\{\mathrm{True}\}$ is open, $K(P) = \{\mathrm{True}\}$ and $K(K(P)) = \mathrm{interior}(\{\mathrm{True}\}) = \{\mathrm{True}\} = K(P)$. Thus positive introspection $K K P = K P$ holds everywhere.
2. **First-order and second-order ignorance**: The first-order ignorance set is $\mathrm{Ign}^1_K(P) = (K(P))^c = \{\mathrm{False}\}$. To check whether the agent at $\mathrm{False}$ knows that they do not know $P$, we compute the interior of $\{\mathrm{False}\}$: among the three open sets $\emptyset, \{\mathrm{True}\}, X$, the only open set contained in $\{\mathrm{False}\}$ is $\emptyset$, so:

   $$K\big((K(P))^c\big) = \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{False}\}) = \emptyset.$$

3. **Conclusion**: The second-order ignorance set is $\mathrm{Ign}^2_K(P) = \{\mathrm{False}\} \cap \emptyset^c = \{\mathrm{False}\} \neq \emptyset$. At $\mathrm{False}$, the agent lacks knowledge of $\{\mathrm{True}\}$ and simultaneously cannot verify their own ignorance.

**Calculation 3: Local fiber closure without global implication on $\mathrm{Bool}$ (verifying `fiber_implication_not_global_counterexample`).**
On $X = \{\mathrm{false}, \mathrm{true}\}$, take $\mathrm{Adm}(x) := (x = \mathrm{true})$ (where $\mathrm{true}$ is the normal perceptual world containing a zebra and $\mathrm{false}$ is the inadmissible skeptical world containing a painted mule), constant evidence $e(x) = ()$, premise $P(x) = \mathrm{True}$, and conclusion $Q(x) = (x = \mathrm{true})$:

| World $x$ | Admissibility $\mathrm{Adm}(x)$ | Evidence $e(x)$ | Premise $P(x)$ | Conclusion $Q(x)$ | Global $P(x) \to Q(x)$ | Fiber Clause $\mathrm{Adm}(x) \land P(x) \to Q(x)$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\mathrm{true}$ (Actual Anchor) | $\mathrm{T}$ | $()$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ |
| $\mathrm{false}$ (Skeptical World) | $\mathrm{F}$ | $()$ | $\mathrm{T}$ | $\mathrm{F}$ | **$\mathrm{F}$** | **$\mathrm{T}$** (since $\mathrm{Adm}(\mathrm{false}) = \mathrm{F}$) |

The final two columns show that although the unconditional implication $P(x) \to Q(x)$ fails at the skeptical world $\mathrm{false}$, the admissibility-guarded fiber implication holds everywhere, preserving `robustKnowledge` of $Q$ at the anchor $\mathrm{true}$.
:::

## 5. Historical and Epistemological Literature Coordinates

::: {.remark #rem-wp-ch02-s01-hintikka-williamson-luminosity-and-dretske-closure title="Hintikka, Williamson's Anti-Luminosity Argument, and Dretske's Relevant Alternatives"}
The seven theorems in this section organize three central debates in post-1960 analytic epistemology:

1. **Hintikka's *Knowledge and Belief* (1962) and the modal hierarchy ($B$ vs. $\mathrm{S4}$ vs. $\mathrm{S5}$)**: Hintikka defended $\mathrm{S4}$ (Axioms $T$ and $4$: $K P \to K K P$) as the logic of active knowing, while Robert Aumann's (1976) game-theoretic partition model adopted $\mathrm{S5}$ (adding Axiom $5$: $\neg K P \to K \neg K P$). Theorems `topological_knowledge_operator_laws` and `fiber_interior_equivalence` establish that $\mathrm{S4}$ is the exact logic of general topological interiors, whereas $\mathrm{S5}$ arises precisely when the topology is generated by a clopen partition of readout fibers.
2. **Williamson's *Knowledge and Its Limits* (2000) on anti-luminosity and higher-order ignorance**: Williamson used Sorites-style margin-of-error frames (Calculation 1) to argue that non-trivial mental and perceptual conditions are never luminous, refuting $K P \to K K P$ whenever accessibility fails transitivity. Theorem `partition_and_general_negative_introspection_contrast` (Calculation 2) demonstrates a complementary phenomenon: even when transitivity is kept intact (so $\mathrm{S4}$ positive introspection $K K P = K P$ holds), asymmetric semi-decidable evidence (modeled by the Sierpiński topology) breaks Axiom $5$ and produces genuine second-order ignorance $\mathrm{Ign}^2_K(P) \neq \emptyset$.
3. **Dretske's Relevant Alternatives (1970) and contextual epistemic closure**: Against Cartesian skepticism, Fred Dretske argued that knowing $P$ requires ruling out only *relevant* alternatives ($\mathrm{Adm}$), not remote skeptical worlds. Theorems `fiber_implication_not_global_counterexample` and `robust_knowledge_factivity` show that we do not need to abandon epistemic closure over relevant alternatives: `robustKnowledge` is strictly closed under local implication (`fiberImplication`) across the admissible evidence fiber, even when the global implication $\forall x,\, P(x) \to Q(x)$ fails at inadmissible worlds. `robust_knowledge_conjunction` extends this closure to several premises: unlike threshold acceptance in Kyburg's lottery paradox, robust knowledge is closed under conjunction.
:::
