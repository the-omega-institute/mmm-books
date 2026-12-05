# 1.2 Cantor Diagonalization, Russell's Paradox, and Lawvere Fixed-Point Escape

In 1891, Georg Cantor published *Über eine elementare Frage der Mannigfaltigkeitslehre*, introducing his diagonal argument to prove that no set $A$ admits a surjection onto its powerset $\mathcal{P}(A)$ (equivalently, onto the characteristic function space $A \to \mathrm{Bool}$). Ten years later, in 1901, Bertrand Russell applied the exact same diagonal construction to the unrestricted comprehension principle (Axiom V) of Frege's *Grundgesetze der Arithmetik*, forming the Russell class $R = \{x \mid x \notin x\}$ and precipitating the foundational crisis of modern mathematics. In the 1930s, Kurt Gödel (1931) replaced set membership with the provability of a unary arithmetical formula applied to its own Gödel number to establish his First Incompleteness Theorem, while Alfred Tarski (1933) replaced provability with semantic satisfaction to prove that no sufficiently expressive formal language can define its own truth predicate.

Why do these four landmark theorems across set theory, proof theory, and formal semantics share the exact same skeleton? In 1969, F. William Lawvere showed in *Diagonal Arguments and Cartesian Closed Categories* that all four results are governed by a fundamental duality between **diagonal landing** and **diagonal escape**:

- **Positive Diagonal Landing**: Whenever an indexed catalog $g : A \to A \to Y$ captures the $f$-twisted diagonal $d(a) = f(g(a,a))$ at some address $a_0 \in A$ (so that $g(a_0) = d$), the diagonal self-evaluation value $y_0 = g(a_0, a_0)$ **must be a fixed point of the twist $f : Y \to Y$** ($f(y_0) = y_0$).
- **Contrapositive Qualitative Escape**: Consequently, whenever the output carrier $Y$ admits a **fixed-point-free** endomorphism $f : Y \to Y$ (such as Boolean negation $\neg : \mathrm{Bool} \to \mathrm{Bool}$), the twisted diagonal $d$ inevitably escapes every $A$-indexed catalog $g$.

Building on our parent chapter's theorem [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal], clause (5), this section formalizes the complementary pillars of Lawvere's duality: the positive fixed-point landing equation, the existence of captured diagonals when $f$ possesses a fixed point, Cantor's diagonal escape across both arbitrary and computable infinite Boolean streams, why Russell's paradox can only run through negation, how the Rogers fixed point and Rice's undecidability realize landing and escape for programs, and the Tarskian semantic barrier separating state-faithful readouts from reflexive self-description closure.

## 1. Formal Definitions of Diagonal Landing, Boolean Stream Histories, and Semantic Diagonals

We first define diagonal landing witnesses, $\mathbb{N}$-indexed Boolean stream catalogs, relative semantic diagonals over latent coordinate readouts, and reflexive self-description closure.

::: {.definition #def-wp-ch01-s02-diagonal-landing-and-reflexive-closure title="Lawvere Diagonal Landing, Boolean Stream Catalogs, Relative Semantic Diagonals, and Self-Description Closure"}
Let $A$ be an address (or code) type, $X$ a conceptual state carrier, $C$ a latent coordinate type, and $Y$ an output (or truth-value) type:

1. **Twisted diagonal and catalog landing witness**: For a twist endomorphism $f : Y \to Y$ and a binary catalog $g : A \to A \to Y$, the **twisted diagonal** is $d_{f,g}(a) := f(g(a,a))$. An address $a_0 \in A$ is a **landing witness** for $d_{f,g}$ in $g$ if row $a_0$ coincides with the twisted diagonal ($g(a_0) = d_{f,g}$), in which case $g(a_0, a_0) \in Y$ is its **diagonal self-evaluation value**.
2. **Boolean stream history catalog and antidiagonal stream**: A binary Boolean table $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ indexed by history indices and time steps in $\mathbb{N}$ is a **Boolean stream history catalog** (where each row $P(h) : \mathbb{N} \to \mathrm{Bool}$ is an infinite Boolean stream). Its **antidiagonal stream** is defined by:

   $$\mathrm{diagStream}(P)(h) := \neg P(h, h) \quad (h \in \mathbb{N}).$$

3. **Relative semantic diagonal and latent coordinate decoders**: Given a **latent coordinate readout** $L : X \to C$ on a state carrier $X$, an address coder $\alpha : X \to A$, an address-indexed **decoder catalog** $D : A \to (C \to Y)$, and an output twist $f : Y \to Y$, the **relative semantic diagonal target** on $X$ is:

   $$\mathrm{semDiag}_{f, D, \alpha, L}(x) := f\big(D(\alpha(x))(L(x))\big).$$

   In particular, taking the state carrier to be the space of all Boolean decoders $X = (C \to \mathrm{Bool})$ with a latent coordinate assignment $L : (C \to \mathrm{Bool}) \to C$, the **Boolean semantic diagonal question** is $\mathrm{boolSemDiag}(L)(\delta) := \neg \delta(L(\delta))$.
4. **State faithfulness versus reflexive self-description closure**: A concept readout $q : X \to C$ is **state-faithful** if it is injective ($\mathrm{Function.Injective}(q)$), distinguishing every pair of distinct states. A carrier $X$ satisfies **reflexive self-description closure** if it admits an internal binary evaluator $E : X \to (X \to X)$ that is surjective onto all endomaps on $X$ ($\mathrm{Function.Surjective}(E)$).
:::

## 2. Lawvere Diagonal Landing, Fixed-Point Capture, and Cantor Stream Escape

Why does Boolean negation $\neg$ trigger foundational paradoxes whereas identity maps or monotone closure operators generate well-behaved fixed points? Our first theorem establishes Lawvere's positive landing equation, proves that fixed-point freeness is indispensable by exhibiting a captured diagonal under a fixed-point twist, and proves Cantor's diagonal escape for both arbitrary and computable infinite Boolean streams.

::: {.theorem #thm-wp-ch01-s02-lawvere-landing-and-cantor-stream-escape title="Lawvere Diagonal Landing Fixed Points, Fixed-Point Capture Witnesses, and Cantor Boolean Stream Escape" lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed D5/S0/Diagonal/Lawvere/QualitativeEscape.exists_captured_listing_of_fixedPoint D5/S0/Computability/Diagonalization/BooleanStreamDiagonal.boolean_stream_diagonal_exceeds_every_history"}
For general indexed catalogs and infinite Boolean stream spaces, the following three diagonal laws hold:

1. **Lawvere diagonal landing fixed-point law** (`diagonal_landing_fixed`, axiom-free `[]`): For any address type $A$, output type $Y$, catalog $g : A \to A \to Y$, twist map $f : Y \to Y$, and address $a_0 \in A$, if row $a_0$ captures the twisted diagonal ($g(a_0) = d_{f,g}$), then the self-evaluation entry $g(a_0, a_0)$ is a fixed point of $f$:

   $$g(a_0) = (\lambda a.\, f(g(a,a))) \implies f\big(g(a_0, a_0)\big) = g(a_0, a_0).$$

2. **Existence of a captured diagonal under a fixed-point twist** (`exists_captured_listing_of_fixedPoint`, axiom-free `[]`): Fixed-point freeness cannot be dropped from Lawvere's escape theorem—on the Boolean carrier $\mathrm{Bool}$, there exist a twist map $f : \mathrm{Bool} \to \mathrm{Bool}$ possessing a fixed point and a $\mathrm{Unit}$-indexed catalog $g : \mathrm{Unit} \to \mathrm{Unit} \to \mathrm{Bool}$ whose twisted diagonal **does not escape** the catalog ($\neg \mathrm{IsEscaped}(f, g)$).
3. **Cantor's Boolean stream diagonal exceeds every history and every computable enumerator** (`boolean_stream_diagonal_exceeds_every_history`):
   - For every Boolean stream catalog $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ and every row index $h \in \mathbb{N}$, the antidiagonal stream $\mathrm{diagStream}(P)$ differs from row $P(h)$ at step $h$, so $\mathrm{diagStream}(P) \neq P(h)$ and $P$ is never surjective onto $\mathbb{N} \to \mathrm{Bool}$:

     $$\forall h \in \mathbb{N},\quad \mathrm{diagStream}(P)(h) \neq P(h, h) \;\land\; \mathrm{diagStream}(P) \neq P(h) \;\land\; \neg \mathrm{Function.Surjective}(P);$$

   - At the computable level, no total computable two-argument evaluator $E : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ enumerates all computable Boolean streams $\{s : \mathbb{N} \to \mathrm{Bool} \mid \mathrm{Computable}(s)\}$.
:::

::: {.proof}
Clause 1 applies `congrFun` to the functional equality $h : g(a_0) = (\lambda a.\, f(g(a,a)))$ at argument $a_0$, yielding $g(a_0, a_0) = f(g(a_0, a_0))$, and takes symmetry. Clause 2 witnesses capture by choosing the identity twist $f = \mathrm{id}_{\mathrm{Bool}}$ and the constant-true catalog $g(\_,\_) = \mathrm{true}$ on $\mathrm{Unit}$: at the unique index $() \in \mathrm{Unit}$, row $g(())$ and the twisted diagonal $d_{f,g}$ both evaluate to the constant-true map, refuting $\mathrm{IsEscaped}(f, g)$. In Clause 3, for each $h \in \mathbb{N}$, $\mathrm{diagStream}(P)(h) = \neg P(h,h) \neq P(h,h)$ because Boolean negation has no fixed points; if $\mathrm{diagStream}(P) = P(h)$, evaluating at $h$ would yield a contradiction, proving nonsurjectivity; finally, if a total computable evaluator $E$ covered every computable unary stream, the diagonal stream $n \mapsto \neg E(n,n)$ would itself be a total computable stream and hence equal to some row $E(h)$, contradicting the first half. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch01-s02-lawvere-landing-and-cantor-stream-escape], clauses (1)–(2), clarifies the exact structural contrast between Gödel's Diagonal Lemma and Tarski's Undefinability Theorem. By itself, `diagonal_landing_fixed` does not produce a landing; it says that **once** the twisted diagonal lands on some row, the diagonal entry must be a fixed point of $f$. What Gödel's Diagonal Lemma contributes is a guarantee that such a landing happens inside arithmetic coding, which yields a self-referential fixed-point sentence for the twist "is not provable" (a literature result, not formalized in this book). When $f$ is fixed-point-free, like truth-value negation $\neg$, landing is impossible, and the conclusion turns into Tarskian undefinability or Cantorian non-enumerability (clause (3)).

The slogan "only negation escapes" can be made exact. At the set-theoretic level, the arguments of Cantor and Russell use nothing beyond a same-level semantic relation and the negation of a predicate. At the level of truth values, the only Boolean operator that flips every diagonal entry of every catalog is Boolean negation itself.

::: {.theorem #thm-wp-ch01-s02-cantor-russell-and-boolean-negation-uniqueness title="Non-Enumerability of Same-Level Predicates and Boolean Negation as the Unique Universal Diagonal Flip" lean="D5/S0/Computability/SyntaxSemanticsBoundary.same_layer_predicates_not_enumerable D5/S0/Computability/Diagonalization/BooleanSwapLoad.boolean_swap_carries_diagonal_escape"}
The following two statements hold:

1. **Same-level predicates are not enumerable** (`same_layer_predicates_not_enumerable`): For any type $\mathrm{Code}$ and any same-level semantics $\mathrm{semantics} : \mathrm{Code} \to \mathrm{Code} \to \mathrm{Prop}$, not every predicate is the semantics of some code:

   $$\neg\big(\forall P : \mathrm{Code} \to \mathrm{Prop},\ \exists c \in \mathrm{Code},\ \mathrm{semantics}(c) = P\big).$$

2. **Boolean negation is the unique universal diagonal flip** (`boolean_swap_carries_diagonal_escape`): For any Boolean operator $\sigma : \mathrm{Bool} \to \mathrm{Bool}$, the following are equivalent:
   - for every type $H$, every Boolean catalog $V : H \to H \to \mathrm{Bool}$, and every $h \in H$, we have $\sigma(V(h,h)) \neq V(h,h)$;
   - for every $b \in \mathrm{Bool}$, we have $\sigma(b) = \neg b$.

   Moreover, the identity operator does not satisfy the first condition.
:::

::: {.proof}
Clause 1 is Cantor's diagonal argument: if every predicate had a code, take $P(c) := \neg\,\mathrm{semantics}(c)(c)$ with code $c_0$; then $\mathrm{semantics}(c_0)(c_0) \leftrightarrow \neg\,\mathrm{semantics}(c_0)(c_0)$, a contradiction. For the forward direction of Clause 2, use the constant catalog $V(\_,\_) = b$: $\sigma$ must change $b$, and since there are only two Boolean values, $\sigma(b) = \neg b$. The backward direction follows from $\neg b \neq b$. The identity operator leaves the diagonal of the constant catalog $V(\_,\_) = \mathrm{false}$ unchanged. The full proof is checked by the Lean kernel.
:::

Taking $\mathrm{Code}$ to be the universe of naive set theory and $\mathrm{semantics}(a)(b) := (b \in a)$, Clause 1 is the formal core of Russell's paradox: unrestricted comprehension demands that every predicate $P$ have an extension $\{x \mid P(x)\}$, that is, that $\mathrm{semantics}$ reach every predicate, and Clause 1 says this is impossible. Clause 2 explains why the paradoxes always run through negation: apart from negation, each of the three remaining Boolean operators (identity, constant true, constant false) has at least one fixed point, and can therefore be captured by some catalog, as in `exists_captured_listing_of_fixedPoint` (clause (2) above).

Positive landing also has a computability version. For partial recursive programs, the counterpart of Gödel's Diagonal Lemma is the Kleene–Rogers fixed-point theorem: every computable transformation of programs preserves the behavior of at least one program. Its partner is Rice's theorem, which turns landing back into escape.

::: {.theorem #thm-wp-ch01-s02-rogers-fixed-point-and-rice-undecidability title="Rogers' Program Fixed-Point Theorem and Rice's Undecidability of Behavioral Properties" lean="D5/S0/Computability/CodeFixedPoint.code_fixed_point D5/S0/Computability/ClosureUndecidable.closure_reading_unreachable"}
Let $\mathrm{Code}$ be the type of codes for partial recursive functions, and let $\mathrm{eval}$ send each code to the partial function $\mathbb{N} \rightharpoonup \mathbb{N}$ it computes. The following two statements hold:

1. **Rogers' fixed-point theorem** (`code_fixed_point`): For every computable transformation of codes $F : \mathrm{Code} \to \mathrm{Code}$, there is a code $e$ with $\mathrm{eval}(e) = \mathrm{eval}(F(e))$.
2. **Rice's theorem** (`closure_reading_unreachable`): Let $\mathrm{Closed} \subseteq \mathrm{Code}$ depend only on behavior, meaning that $\mathrm{eval}(c_1) = \mathrm{eval}(c_2)$ implies $c_1 \in \mathrm{Closed} \leftrightarrow c_2 \in \mathrm{Closed}$, and let it be nontrivial, meaning that there are codes $c_{\mathrm{in}} \in \mathrm{Closed}$ and $c_{\mathrm{out}} \notin \mathrm{Closed}$. Then the predicate $c \mapsto (c \in \mathrm{Closed})$ is not a computable decision predicate.
:::

::: {.proof}
Clause 1 restates the Rogers fixed-point theorem from Mathlib, whose proof is itself a diagonal construction: the s-m-n theorem yields a program that runs a code on its own code and hands the result to $F$; applying this program to its own code produces a code that lands as a behavioral fixed point of $F$. Clause 2 applies Rice's theorem from Mathlib: if some computable reading decided $\mathrm{Closed}$, one could write a program that queries the reading on its own code and then behaves oppositely, and the fixed point makes its behavior both belong and not belong to $\mathrm{Closed}$, a contradiction. The full proof is checked by the Lean kernel.
:::

Together, the two clauses complete the duality of this section. Clause 1 is landing at the computable level: a transformation of programs cannot be fixed-point-free at the level of behavior, so the diagonal program always lands. Clause 2 turns landing into escape: given a computable decision reading, one can build a program that reads its own verdict and does the opposite; that twist has no fixed point, so every nontrivial behavioral property (such as "halts on every input") escapes every computable decision procedure. For the philosophy of mind, the strictly proven content is exactly this: a system whose carrier is a program cannot computably decide nontrivial behavioral properties of programs. Whether anything follows about minds not being machines is a philosophical dispute that lies outside the theorem.

## 3. Tarskian Semantic Undefinability and the Type Barrier to Reflexive Closure

A recurring temptation in philosophy of language and philosophy of mind is to assume that if a representation system is **completely state-faithful** (its readout $q : X \to C$ is injective, losing zero information about the underlying states), then it can also internally represent and evaluate every function or semantic predicate over itself without ascending to a higher type. Our second theorem refutes this assumption by formalizing Tarskian relative semantic escape and the cardinality barrier to self-description closure.

::: {.theorem #thm-wp-ch01-s02-semantic-undefinability-and-reflexive-barrier title="Relative Semantic Diagonal Escape, Boolean Decoder Unanswerability, and the Self-Description Type Barrier" lean="D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.boolean_semantic_diagonal_not_answerable D5/S3/ConceptDynamics/Representation/DiagonalEscapeNeedsTypeExtension.state_faithfulness_not_self_description_closure"}
For latent coordinate readouts, decoder catalogs, and reflexive representation bounds, the following three theorems hold:

1. **Inadequacy of latent coordinate readouts for the relative semantic diagonal** (`relative_semantic_diagonal_target_inadequate_of_surjective`): Let $L : X \to C$ be a latent coordinate readout, let $\alpha : X \to A$ be a coder admitting a right-inverse section $\sigma : A \to X$ ($\forall a,\, \alpha(\sigma(a)) = a$), let $D : A \to (C \to Y)$ be surjective onto all coordinate decoders $C \to Y$, and let $f : Y \to Y$ be fixed-point-free. Then the relative semantic diagonal target $\mathrm{semDiag}_{f,D,\alpha,L} : X \to Y$ **cannot** factor through the latent readout $L$:

   $$\neg \mathrm{Refines}\big(\mathrm{semDiag}_{f,D,\alpha,L},\, L\big).$$

2. **Tarskian unanswerability of the Boolean semantic diagonal** (`boolean_semantic_diagonal_not_answerable`): For any coordinate type $C$ and any latent coordinate assignment $L : (C \to \mathrm{Bool}) \to C$ on the space of Boolean decoders, the self-negating Boolean question $\mathrm{boolSemDiag}(L)(\delta) := \neg \delta(L(\delta))$ lies strictly outside the Boolean question algebra answerable from $L$:

   $$\big\{\delta : C \to \mathrm{Bool} \;\big|\; \neg \delta(L(\delta)) = \mathrm{true}\big\} \notin \mathcal{Q}_{\mathrm{Bool}}(L).$$

3. **Strict separation of state faithfulness from self-description closure** (`state_faithfulness_not_self_description_closure`, axiom-free `[]`): On the two-element Boolean carrier $\mathrm{Bool}$, the identity readout $\mathrm{id}_{\mathrm{Bool}} : \mathrm{Bool} \to \mathrm{Bool}$ is strictly injective (perfectly state-faithful), yet **no internal binary evaluator** $E : \mathrm{Bool} \to (\mathrm{Bool} \to \mathrm{Bool})$ is surjective onto all four Boolean endomaps:

   $$\mathrm{Function.Injective}(\mathrm{id}_{\mathrm{Bool}}) \;\land\; \forall E : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Bool},\; \neg \mathrm{Function.Surjective}(E).$$

:::

::: {.proof}
For Clause 1, suppose toward a contradiction that some coordinate decoder $h : C \to Y$ satisfies $\mathrm{semDiag}_{f,D,\alpha,L} = h \circ L$. By surjectivity of $D : A \to (C \to Y)$, choose an address $a_0 \in A$ with $D(a_0) = h$, and evaluate at the section state $x_0 := \sigma(a_0) \in X$. Using $\alpha(x_0) = \alpha(\sigma(a_0)) = a_0$, the definition of $\mathrm{semDiag}$ gives $f(D(\alpha(x_0))(L(x_0))) = f(D(a_0)(L(x_0))) = f(h(L(x_0)))$, whereas the factorization hypothesis gives $h(L(x_0))$, yielding the fixed point $f(h(L(x_0))) = h(L(x_0))$ and contradicting fixed-point freeness of $f$. Clause 2 specializes Clause 1 to $X = A = (C \to \mathrm{Bool})$, $Y = \mathrm{Bool}$, $D = \mathrm{id}$, $\alpha = \sigma = \mathrm{id}$, and $f = \mathrm{Bool.not}$, and applies the question-inclusion criterion of [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts], clause (3). Clause 3 combines the injectivity of $\mathrm{id}_{\mathrm{Bool}}$ with the diagonal endomap $d(b) := \neg E(b,b)$, which cannot equal any row $E(b_0)$ without forcing $E(b_0, b_0) = \neg E(b_0, b_0)$. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch01-s02-semantic-undefinability-and-reflexive-barrier], clauses (2)–(3), strips Tarski's Undefinability Theorem down to its irreducible combinatorial core: even on a two-point carrier $\mathrm{Bool} = \{\mathrm{F}, \mathrm{T}\}$ where the readout $\mathrm{id}_{\mathrm{Bool}}$ is $100\%$ state-faithful, the carrier size ($|\mathrm{Bool}| = 2$) is strictly smaller than the endomap space ($|\mathrm{Bool} \to \mathrm{Bool}| = 2^2 = 4$). Consequently, any map $L : (C \to \mathrm{Bool}) \to C$ that attempts to compress higher-order decoders into base-level coordinates $C$ suffers a fiber collision that the self-negating diagonal question $\neg \delta(L(\delta))$ exploits.

## 4. Worked Example: The Four Boolean Endomaps and Tarskian Latent-Coordinate Escape

Let us trace `state_faithfulness_not_self_description_closure` and `boolean_semantic_diagonal_not_answerable` by hand over the four Boolean decoders on $C = \mathrm{Bool} = \{\mathrm{F}, \mathrm{T}\}$.

::: {.example #ex-wp-ch01-s02-four-boolean-endomaps-and-tarski-decoder-escape title="Fiber Collision and Semantic Diagonal Escape across the Four Boolean Decoders"}
On the two-element coordinate carrier $C = \{\mathrm{F}, \mathrm{T}\}$, the decoder space $X = (C \to \mathrm{Bool})$ consists of exactly $2^2 = 4$ Boolean functions:

- $\delta_0$ (constant false): $\delta_0(\mathrm{F}) = \mathrm{F},\; \delta_0(\mathrm{T}) = \mathrm{F}$;
- $\delta_1$ (identity): $\delta_1(\mathrm{F}) = \mathrm{F},\; \delta_1(\mathrm{T}) = \mathrm{T}$;
- $\delta_2$ (negation): $\delta_2(\mathrm{F}) = \mathrm{T},\; \delta_2(\mathrm{T}) = \mathrm{F}$;
- $\delta_3$ (constant true): $\delta_3(\mathrm{F}) = \mathrm{T},\; \delta_3(\mathrm{T}) = \mathrm{T}$.

**Calculation 1: State faithfulness fails to yield self-description closure (verifying `state_faithfulness_not_self_description_closure`).**
Although $\mathrm{id}_{\mathrm{Bool}} : \mathrm{Bool} \to \mathrm{Bool}$ is injective, consider any internal binary evaluator $E : \mathrm{Bool} \to (\mathrm{Bool} \to \mathrm{Bool})$ attempting to index endomaps by $\mathrm{Bool}$—say $E(\mathrm{F}) = \delta_1$ (identity) and $E(\mathrm{T}) = \delta_3$ (constant true). Computing the twisted diagonal endomap $d(b) := \neg E(b)(b)$ gives:

1. At $b = \mathrm{F}$: $E(\mathrm{F})(\mathrm{F}) = \delta_1(\mathrm{F}) = \mathrm{F}$, so $d(\mathrm{F}) = \neg \mathrm{F} = \mathrm{T}$;
2. At $b = \mathrm{T}$: $E(\mathrm{T})(\mathrm{T}) = \delta_3(\mathrm{T}) = \mathrm{T}$, so $d(\mathrm{T}) = \neg \mathrm{T} = \mathrm{F}$.

Thus $d = \delta_2$ (negation), which is omitted from the range $\{E(\mathrm{F}), E(\mathrm{T})\} = \{\delta_1, \delta_3\}$. Because two rows can name at most $2$ of the $4$ endomaps, $d$ always lands in the unnamed complement.

**Calculation 2: Prefix hand-check of Cantor's antidiagonal Boolean stream (verifying `boolean_stream_diagonal_exceeds_every_history`).**
Consider the $3 \times 3$ prefix window of a Boolean stream catalog $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ over history indices $h \in \{0, 1, 2\}$ and time steps $t \in \{0, 1, 2\}$:

| History Row $P(h, t)$ | Step $t = 0$ | Step $t = 1$ | Step $t = 2$ | Diagonal Entry $P(h, h)$ | Antidiagonal Stream $\mathrm{diagStream}(P)(h) = \neg P(h, h)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **History $h = 0$** | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{T}$ | $P(0,0) = \mathrm{T}$ | $\neg \mathrm{T} = \mathrm{F}$ |
| **History $h = 1$** | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{T}$ | $P(1,1) = \mathrm{F}$ | $\neg \mathrm{F} = \mathrm{T}$ |
| **History $h = 2$** | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ | $P(2,2) = \mathrm{T}$ | $\neg \mathrm{T} = \mathrm{F}$ |

The resulting antidiagonal stream has prefix $(\mathrm{F}, \mathrm{T}, \mathrm{F}, \dots)$:

- At step $t = 0$, $\mathrm{diagStream}(P)(0) = \mathrm{F} \neq \mathrm{T} = P(0, 0)$, separating it from history row $0$;
- At step $t = 1$, $\mathrm{diagStream}(P)(1) = \mathrm{T} \neq \mathrm{F} = P(1, 1)$, separating it from history row $1$;
- At step $t = 2$, $\mathrm{diagStream}(P)(2) = \mathrm{F} \neq \mathrm{T} = P(2, 2)$, separating it from history row $2$.

Because this pointwise flip occurs at every $h \in \mathbb{N}$, the infinite stream $\mathrm{diagStream}(P)$ differs from every row $P(h)$ in the catalog.

**Calculation 3: Tarski's Boolean semantic diagonal defeats a latent coordinate readout (verifying `boolean_semantic_diagonal_not_answerable`).**
Suppose we assign each decoder $\delta \in \{\delta_0, \delta_1, \delta_2, \delta_3\}$ a base coordinate $L(\delta) \in \{\mathrm{F}, \mathrm{T}\}$ by evaluating $\delta$ at $\mathrm{T}$: $L(\delta) := \delta(\mathrm{T})$. We tabulate $L(\delta)$, the self-evaluation $\delta(L(\delta))$, and the semantic diagonal question $\mathrm{boolSemDiag}(L)(\delta) = \neg \delta(L(\delta))$ across all four decoders:

| Decoder $\delta$ | Lookup Table $(\delta(\mathrm{F}), \delta(\mathrm{T}))$ | Latent Coordinate $L(\delta) = \delta(\mathrm{T})$ | Self-Evaluation $\delta(L(\delta))$ | Semantic Diagonal $\neg \delta(L(\delta))$ |
| :---: | :---: | :---: | :---: | :---: |
| $\delta_0$ (const $\mathrm{F}$) | $(\mathrm{F}, \mathrm{F})$ | $\mathrm{F}$ | $\delta_0(\mathrm{F}) = \mathrm{F}$ | $\mathrm{T}$ |
| $\delta_1$ (identity) | $(\mathrm{F}, \mathrm{T})$ | $\mathrm{T}$ | $\delta_1(\mathrm{T}) = \mathrm{T}$ | $\mathrm{F}$ |
| $\delta_2$ (negation) | $(\mathrm{T}, \mathrm{F})$ | $\mathrm{F}$ | $\delta_2(\mathrm{F}) = \mathrm{T}$ | $\mathrm{F}$ |
| $\delta_3$ (const $\mathrm{T}$) | $(\mathrm{T}, \mathrm{T})$ | $\mathrm{T}$ | $\delta_3(\mathrm{T}) = \mathrm{T}$ | $\mathrm{F}$ |

Inspect the fiber over latent coordinate $\mathrm{F}$, namely $L^{-1}(\mathrm{F}) = \{\delta_0, \delta_2\}$:

- Decoder $\delta_0$ has latent coordinate $L(\delta_0) = \mathrm{F}$ and semantic diagonal value $\mathrm{boolSemDiag}(L)(\delta_0) = \mathrm{T}$;
- Decoder $\delta_2$ has the exact same latent coordinate $L(\delta_2) = \mathrm{F}$, yet its semantic diagonal value is $\mathrm{boolSemDiag}(L)(\delta_2) = \mathrm{F}$!

Because $\delta_0$ and $\delta_2$ share the latent coordinate $\mathrm{F}$ while disagreeing on $\mathrm{boolSemDiag}(L)$, no Boolean post-processing $k : \mathrm{Bool} \to \mathrm{Bool}$ can satisfy $\mathrm{boolSemDiag}(L) = k \circ L$. Its truth set $\{\delta_0\}$ therefore escapes the answerable question algebra $\mathcal{Q}_{\mathrm{Bool}}(L) = \{\emptyset, \{\delta_0, \delta_2\}, \{\delta_1, \delta_3\}, X\}$.
:::

## 5. Historical and Philosophical Literature Coordinates

::: {.remark #rem-wp-ch01-s02-russell-ramified-types-tarski-hierarchy-and-lawvere title="Russell's Ramified Types, Tarski's Metalanguage Hierarchy, and Untyped Fixed-Point Domains"}
The ten formal theorems in this section place three foundational responses to diagonal paradoxes on a common mathematical map:

1. **Russell's Ramified Theory of Types (1908) and the necessity of type extension**: To block Russell's paradox and semantic paradoxes such as Richard's and Grelling's, Russell and Whitehead's *Principia Mathematica* prohibited propositional functions from taking themselves or same-order functions as arguments. Theorem `state_faithfulness_not_self_description_closure` exhibits the exact finitary obstruction: even when a base type is faithfully observed ($\mathrm{id}_{\mathrm{Bool}}$ is injective), the function space $X \to X$ strictly outgrows $X$, making genuine **type extension** mandatory whenever all decoders on $X$ are brought into discourse.
2. **Tarski's Hierarchy of Metalanguages (1933)**: Tarski proved that an object language $\mathcal{L}_0$ capable of coding its own syntax cannot contain its own truth predicate $\mathrm{True}_0$ without running straight into the unanswerability barrier of `boolean_semantic_diagonal_not_answerable`. Consequently, semantic decoders for $\mathcal{L}_0$ must reside in an essentially richer metalanguage $\mathcal{L}_1$, generating the open-ended Tarskian tower $\mathcal{L}_0 \subset \mathcal{L}_1 \subset \mathcal{L}_2 \subset \cdots$.
3. **Dana Scott's Domain Theory (1969) and turning escape into landing**: How does the untyped $\lambda$-calculus achieve a reflexive model $D \cong [D \to D]$ in which every term has a fixed point? Lawvere's duality (`diagonal_landing_fixed` versus `escaped_of_fixedPointFree`) reveals the mechanism: Scott adjoined a partial-information bottom element $\perp$ and restricted $[D \to D]$ from all set-theoretic maps to **Scott-continuous (monotone, directed-sup-preserving) maps**. Because classical Boolean negation fails monotonicity on $\perp \sqsubseteq \mathrm{true}$, fixed-point-free maps are excluded from $[D \to D]$, converting Russellian diagonal escape into Kleene–Scott fixed-point landing (the least fixed-point theorem for Scott domains is a literature result, not formalized in this book). The same way out already has a frozen computability version: partial recursive programs may fail to halt, which amounts to admitting the value $\perp$, and so the Rogers fixed-point theorem `code_fixed_point` guarantees that every computable transformation of programs has a behavioral fixed point.
:::
