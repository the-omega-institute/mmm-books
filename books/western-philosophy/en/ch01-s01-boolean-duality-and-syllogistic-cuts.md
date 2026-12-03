# 1.1 Boolean Involution, De Morgan Duality, and Syllogistic Cut Criteria

In *De Interpretatione* (17a25–37) and the *Prior Analytics* (24a10–25b31), Aristotle laid two interlocking cornerstones of Western formal logic. The first is **contradictory opposition and the bivalent boundary of excluded middle**: for any single subject, the affirmative and negative judgments divide the space of states into two mutually exclusive and jointly exhaustive regions. The second is **middle-term elimination and transitive containment in the syllogism**: whenever the classification cut induced by a minor term $A$ is governed by a middle term $B$, and the cut induced by $B$ is in turn governed by a major term $C$, the judgment linking $A$ to $C$ factors uniquely through $B$.

In the mid-nineteenth century, George Boole's *An Investigation of the Laws of Thought* (1854) reformulated Aristotelian term cuts as algebraic operations relative to a "Universe of Discourse" $1$, while Augustus De Morgan's *Formal Logic* (1847) codified the duality laws exchanging conjunction and disjunction under involutive negation. Viewed through the lens of contemporary concept dynamics and type theory, the historical transition from Aristotelian term logic to Boolean–De Morgan algebraic logic resolves into four precise mathematical questions:

1. **The geometry of atomic negation and orbit transversals**: On an arbitrary state carrier $X$, how does a truth-reversing involutive symmetry $f : X \to X$ characterize Boolean observables as transversals of its two-point orbits, and what higher-order invariant emerges when two observables simultaneously flip under $f$?
2. **Negation drift under expansion of the universe of discourse**: Aristotle distinguished internal privation within a genus $U$ ($U \setminus P$) from indefinite negation across a wider domain $V \supseteq U$ ($V \setminus P$). How does the relative complement decompose additively when the De Morgan universe expands from $U$ to $V$?
3. **Stone-type duality between Boolean question algebras and effective readout refinement**: When does a fine term readout $q_{\mathrm{fine}}$ factor a coarse term readout $q_{\mathrm{coarse}}$ in terms of the Boolean algebras of two-valued questions they can answer?
4. **Factorization transitivity as the engine of first-figure syllogisms (Barbara and Celarent)**: How is middle-term elimination expressed on arbitrary types as the associative transitivity of readout refinement?

## 1. Formal Definitions of Orbit Transversals, Relative Negation, and Syllogistic Refinement

We first formulate the core structures uniting involutive orbit transversals, relative complements, De Morgan syntax, and Boolean question algebras within our type-theoretic framework.

::: {.definition #def-wp-ch01-s01-involution-transversal-and-syllogistic-cut title="Orbit Transversals, Relative Negation, Boolean Question Algebras, and Syllogistic Readout Refinement"}
Let $X$ be a carrier type of states (or individuals), let $f : X \to X$ be an endomorphism, and let $U, V \subseteq X$ be universe subsets:

1. **Predicate truth reversal and orbit transversals**: Given a predicate $P : X \to \mathrm{Prop}$, we say that $P$ **flips pointwise** along $f$ ($\mathrm{PropFlip}(f, P)$) if $\forall x \in X,\, P(f(x)) \leftrightarrow \neg P(x)$. A subset $S \subseteq X$ is an **orbit transversal** for $f$ ($\mathrm{OrbitTransversal}(f, S)$) if for every $x \in X$, exactly one of $x$ and $f(x)$ belongs to $S$, formalized as $f(x) \in S \leftrightarrow x \notin S$.
2. **Pointwise exclusive-or observable**: For two predicates $P, Q : X \to \mathrm{Prop}$, their **pointwise exclusive-or** is defined by $\mathrm{XorPred}(P, Q)(x) := \neg(P(x) \leftrightarrow Q(x))$.
3. **Relative negation (relative complement) and De Morgan NNF syntax**: For a nested chain $P \subseteq U \subseteq V$, the **relative negation** of $P$ within the old universe $U$ is the set difference $U \setminus P := \{x \in U \mid x \notin P\}$, and its relative negation within the expanded universe $V$ is $V \setminus P$. On the first-order semiformula type $\mathrm{Semiformula}(\mathcal{L}, \xi, n)$, the De Morgan structure defines syntactic negation $\sim\varphi$ by recursively dualizing $\top/\bot$, $\mathrm{rel}/\mathrm{nrel}$, $\curlywedge/\curlyvee$, and $\forall^1/\exists^1$, while unfolding material implication as $\varphi \to \psi := \sim\varphi \curlyvee \psi$.
4. **Readout refinement and answerable Boolean question algebras**: Given two concept readouts $q : X \to \alpha$ and $q' : X \to \beta$, the coarse readout $q$ **refines (factors through)** the fine readout $q'$ ($\mathrm{Refines}(q, q')$) if there exists a mediating map $h : \beta \to \alpha$ such that $q = h \circ q'$. Restricting the codomains to their attained ranges $\mathrm{range}(q)$ and $\mathrm{range}(q')$ yields **effective refinement** ($\mathrm{EffectiveRefines}(q, q')$). The **Boolean question algebra** answerable from $q$ is the family of truth sets generated by Boolean post-processings of $q$:

   $$\mathcal{Q}_{\mathrm{Bool}}(q) := \big\{\{x \in X \mid k(q(x)) = \mathrm{true}\} \;\big|\; k : \alpha \to \mathrm{Bool}\big\} \subseteq \mathcal{P}(X).$$

:::

## 2. Theorems on Atomic Negation Complements, Orbit Transversals, and XOR Invariance

Recalling our parent chapter's main theorem [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal], clauses (1)–(2), an atomic negation structure $\mathrm{AtomicNegation}(X)$ on an inhabited carrier forces $X \simeq \mathrm{Bool}$ and is automatically involutive. Our first theorem below characterizes the set-theoretic complement of singletons under atomic negation and shows how any involutive symmetry $f : X \to X$ governs truth-flipping observables and their parity invariants via orbit transversals.

::: {.theorem #thm-wp-ch01-s01-atomic-negation-and-orbit-transversal title="Atomic Negation Singleton Complements, Orbit Transversals, and XOR Invariance under Involution" lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.compl_singleton_eq_singleton D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.propFlip_iff_orbitTransversal D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips D5/S3/ConceptDynamics/InvolutionLogic/InvolutionTransversal.image_eq_compl_of_orbitTransversal"}
On any state carrier $X$ equipped with an atomic negation or an involutive self-map, the following four Boolean duality laws hold:

1. **Singleton complement under atomic negation** (`compl_singleton_eq_singleton`): If $X$ carries an atomic negation $\mathrm{neg} : \mathrm{AtomicNegation}(X)$, then the set-theoretic complement of any singleton $\{x\} \subseteq X$ is the singleton of its negated partner:

   $$\{x\}^c = \{\mathrm{neg}(x)\}.$$

2. **Equivalence of pointwise truth reversal and orbit transversality** (`propFlip_iff_orbitTransversal`, axiom-free `[]`): For any self-map $f : X \to X$ and predicate $P : X \to \mathrm{Prop}$, $P$ reverses truth pointwise along $f$ if and only if its extension $\{x \in X \mid P(x)\}$ is an orbit transversal for $f$:

   $$\mathrm{PropFlip}(f, P) \iff \mathrm{OrbitTransversal}\big(f, \{x \in X \mid P(x)\}\big).$$

3. **Exclusive-or invariance of dual-flipping observables** (`xor_invariant_of_flips`): If two predicates $P, Q : X \to \mathrm{Prop}$ both reverse truth pointwise under the same self-map $f : X \to X$ ($\mathrm{PropFlip}(f, P)$ and $\mathrm{PropFlip}(f, Q)$), then their pointwise exclusive-or $\mathrm{XorPred}(P, Q)$ is strictly invariant under $f$:

   $$\forall x \in X,\quad \mathrm{XorPred}(P, Q)(f(x)) \leftrightarrow \mathrm{XorPred}(P, Q)(x).$$

4. **Image-complement duality of involutive orbit transversals** (`image_eq_compl_of_orbitTransversal`): If $f : X \to X$ is involutive ($\forall x \in X,\, f(f(x)) = x$) and $S \subseteq X$ is an orbit transversal for $f$, then the direct image $f(S) := \{f(x) \mid x \in S\}$ coincides with the set-theoretic complement of $S$ in $X$:

   $$f(S) = S^c.$$

:::

::: {.proof}
Clause 1 applies the unique-distinct-alternative axiom of `AtomicNegation`: for any $y \in X$, $y \in \{x\}^c \iff y \neq x$, which by `AtomicNegation.unique` holds if and only if $y = \mathrm{neg}(x)$, yielding $\{x\}^c = \{\mathrm{neg}(x)\}$ by set extensionality. Clause 2 unfolds `PropFlip` and `OrbitTransversal` under set membership $x \in \{z \mid P(z)\} \leftrightarrow P(x)$, establishing definitional equivalence. Clause 3 combines $P(f(x)) \leftrightarrow \neg P(x)$ and $Q(f(x)) \leftrightarrow \neg Q(x)$ to derive $(P(f(x)) \leftrightarrow Q(f(x))) \leftrightarrow (\neg P(x) \leftrightarrow \neg Q(x)) \leftrightarrow (P(x) \leftrightarrow Q(x))$; negating both sides yields the invariance of $\mathrm{XorPred}(P, Q)$. Clause 4 checks both inclusions: if $y = f(x)$ with $x \in S$, transversality gives $f(x) \notin S$, so $y \in S^c$; conversely, if $y \in S^c$, setting $x = f(y)$ uses $y \notin S$ and transversality to give $x \in S$, while involutivity ensures $f(x) = f(f(y)) = y \in f(S)$. The full proof is checked by the Lean 4 kernel.
:::

Geometrically, Theorem [@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal] shows that whenever a logical space carries an involutive polarity map $f$ (mapping each state of affairs to its opposite), an observable $P$ acts as a polarity-reversing Boolean cut if and only if its extension $S$ picks out exactly one representative from each two-element orbit $\{x, f(x)\}$ (clauses (2) and (4)). Moreover, combining any two polarity-reversing cuts $P$ and $Q$ via exclusive-or cancels the two flips, producing an even-parity relational observable $\mathrm{XorPred}(P, Q)$ that is constant on every orbit (clause (3)).

## 3. De Morgan Syntactic Duality, Relative Complement Expansion, and Syllogistic Cuts

We now establish the first-order De Morgan connective algebra, the additive law governing negation when the universe of discourse expands, and the duality between readout factorization and Boolean question inclusion that powers Aristotelian syllogisms.

::: {.theorem #thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts title="De Morgan Syntactic Duality, Relative Complement Expansion, and Question-Algebra Syllogistic Duality" lean="D5/S3/ConceptDynamics/ZfcSyntax/FormulaOne.instDeMorgan D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.effective_refinement_iff_question_inclusion D5/S3/ConceptDynamics/Refinement/RefinementTransitivity.refinement_transitive"}
For first-order syntax, nested universes of discourse, and conceptual readout cuts, the following four theorems hold:

1. **De Morgan connective algebra on first-order NNF semiformulas** (`FormulaOne.instDeMorgan`, axiom-free `[]`): The first-order semiformula type $\mathrm{Semiformula}(\mathcal{L}, \xi, n)$ carries a canonical `LogicalConnective.DeMorgan` instance in which syntactic negation satisfies the definitional De Morgan interchange laws:

   $$\sim\top = \bot,\quad \sim\bot = \top,\quad \sim(\varphi \curlywedge \psi) = (\sim\varphi) \curlyvee (\sim\psi),\quad \sim(\varphi \curlyvee \psi) = (\sim\varphi) \curlywedge (\sim\psi),\quad (\varphi \to \psi) = (\sim\varphi) \curlyvee \psi.$$

2. **Relative complement expansion under universe enlargement** (`relative_complement_expansion`): For any proposition extension $P$ and nested universes $P \subseteq U \subseteq V \subseteq X$, the relative negation of $P$ in the enlarged universe $V$ decomposes as the union of its old relative negation in $U$ and the newly adjoined horizon $V \setminus U$:

   $$V \setminus P = (U \setminus P) \cup (V \setminus U).$$

3. **Duality between effective readout refinement and Boolean question inclusion** (`effective_refinement_iff_question_inclusion`): For any two concept readouts $q_{\mathrm{coarse}} : X \to \alpha$ and $q_{\mathrm{fine}} : X \to \beta$ on $X$, the coarse readout factors effectively through the fine readout on attained values if and only if every Boolean question answerable from the coarse readout is answerable from the fine readout:

   $$\mathrm{EffectiveRefines}(q_{\mathrm{coarse}}, q_{\mathrm{fine}}) \iff \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}).$$

4. **Transitivity of syllogistic readout refinement** (`refinement_transitive`, axiom-free `[]`): For any three concept readouts $q : X \to \alpha$, $q' : X \to \beta$, and $q'' : X \to \gamma$ on $X$, if the middle readout $q'$ factors through the minor readout $q''$ ($\mathrm{Refines}(q', q'')$) and the major readout $q$ factors through the middle readout $q'$ ($\mathrm{Refines}(q, q')$), then the major readout $q$ factors directly through the minor readout $q''$:

   $$\mathrm{Refines}(q', q'') \land \mathrm{Refines}(q, q') \implies \mathrm{Refines}(q, q'').$$

:::

::: {.proof}
Clause 1 holds definitionally by pattern matching on the constructors of `Semiformula.neg`. Clause 2 proceeds by extensional case analysis on $x \in X$: if $x \in V \setminus P$, splitting on $x \in U$ versus $x \notin U$ places $x$ in $U \setminus P$ or $V \setminus U$; conversely, $U \subseteq V$ embeds $U \setminus P \subseteq V \setminus P$, and $P \subseteq U$ ensures $(V \setminus U) \cap P = \emptyset$, so $V \setminus U \subseteq V \setminus P$. In Clause 3, the forward direction pulls back any coarse Boolean question $k \circ q_{\mathrm{coarse}}$ along the range factorization $h : \mathrm{range}(q_{\mathrm{fine}}) \to \mathrm{range}(q_{\mathrm{coarse}})$; the reverse direction tests the indicator Boolean question $k_a$ of each attained coarse fiber $\{x \mid q_{\mathrm{coarse}}(x) = a\}$, using $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$ to deduce $q_{\mathrm{fine}}(x) = q_{\mathrm{fine}}(y) \implies q_{\mathrm{coarse}}(x) = q_{\mathrm{coarse}}(y)$, which induces the mediating map on ranges. Clause 4 composes the mediating witnesses $q' = h_1 \circ q''$ and $q = h_2 \circ q'$ into $h := h_2 \circ h_1 : \gamma \to \alpha$. The full proof is checked by the Lean 4 kernel.
:::

Theorem [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts], clauses (3)–(4), casts the first-figure Aristotelian syllogisms (Barbara and Celarent) into a modern duality framework. Each conceptual tier is a readout $q : X \to \alpha$ characterized by its Boolean question algebra $\mathcal{Q}_{\mathrm{Bool}}(q)$. When the major premise asserts that every Boolean question about the major term $q$ is answerable from the middle term $q'$ ($\mathcal{Q}_{\mathrm{Bool}}(q) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q')$) and the minor premise asserts that every Boolean question about $q'$ is answerable from the minor term $q''$ ($\mathcal{Q}_{\mathrm{Bool}}(q') \subseteq \mathcal{Q}_{\mathrm{Bool}}(q'')$), clause (3) translates both inclusions into effective factorizations and clause (4) (`refinement_transitive`) eliminates the middle readout $q'$ by functional composition.

## 4. Worked Example: A Four-State Orbit Transversal and Syllogistic Question Chain

We verify the theorems of this section by an explicit hand calculation on a four-element domain.

::: {.example #ex-wp-ch01-s01-syllogistic-barbara-celarent-and-orbit-cut title="Four-State Orbit Transversals, Even-Parity XOR Invariants, and Syllogistic Cut Chains"}
Let the total state carrier be the four-element set $V = \{x_0, x_1, x_2, x_3\}$, interpreted as four individuals:

- $x_0$: an Athenian philosopher (such as Socrates—Greek, human, and mortal);
- $x_1$: inorganic mineral specimen A (non-Greek, non-human, non-mortal, paired with $x_0$);
- $x_2$: a Persian scholar (non-Greek, human, and mortal);
- $x_3$: inorganic mineral specimen B (non-Greek, non-human, non-mortal, paired with $x_2$).

**Part 1: Orbit transversals and XOR invariance (verifying [@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal]).**
Define the involutive swap $f : V \to V$ by $f(x_0) = x_1,\, f(x_1) = x_0,\, f(x_2) = x_3,\, f(x_3) = x_2$. Then $f(f(x)) = x$, decomposing $V$ into two 2-point orbits $O_1 = \{x_0, x_1\}$ and $O_2 = \{x_2, x_3\}$. Consider two predicates:

- $P$ ("living/mortal"), with truth set $S_P = \{x_0, x_2\}$. Because $S_P$ selects $x_0 \in O_1$ and $x_2 \in O_2$, $S_P$ is an orbit transversal for $f$, and its direct image is $f(S_P) = \{f(x_0), f(x_2)\} = \{x_1, x_3\} = S_P^c$.
- $Q$ ("polarized indicator selecting $x_0$ on $O_1$ and $x_3$ on $O_2$"), with truth set $S_Q = \{x_0, x_3\}$. Again $S_Q$ picks one element per orbit, so $\mathrm{PropFlip}(f, Q)$ holds.

Evaluating $\mathrm{XorPred}(P, Q)$ across all four states gives:

| State $x$ | Image $f(x)$ | $P(x)$ | $Q(x)$ | $\mathrm{XorPred}(P,Q)(x)$ | $\mathrm{XorPred}(P,Q)(f(x))$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $x_0$ | $x_1$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{F}$ |
| $x_1$ | $x_0$ | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{F}$ |
| $x_2$ | $x_3$ | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{T}$ | $\mathrm{T}$ |
| $x_3$ | $x_2$ | $\mathrm{F}$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ |

The final two columns match identically: although $P$ and $Q$ each reverse truth under $f$, their exclusive-or is constant on $O_1 = \{x_0, x_1\}$ (value $\mathrm{F}$) and constant on $O_2 = \{x_2, x_3\}$ (value $\mathrm{T}$), confirming `xor_invariant_of_flips`.

**Part 2: Relative negation expansion and syllogistic question inclusion (verifying [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts]).**
Take the minor-term extension $G = \{x_0\}$ ("Greek"), the narrower human universe $U = \{x_0, x_2\}$ ("human"), and the enlarged universe $V = \{x_0, x_1, x_2, x_3\}$, so that $G \subseteq U \subseteq V$:

1. **Relative complement decomposition**: Within the human universe $U$, "non-Greek" is $U \setminus G = \{x_2\}$ (the Persian scholar). Expanding the universe of discourse from $U$ to $V$ adjoins the inorganic horizon $V \setminus U = \{x_1, x_3\}$. The expanded relative negation is therefore:

   $$V \setminus G = \{x_1, x_2, x_3\} = \{x_2\} \cup \{x_1, x_3\} = (U \setminus G) \cup (V \setminus U).$$

2. **Syllogistic Boolean question chain**: Define three readouts on $V$:
   - Major readout $q_{\mathrm{mortal}} : V \to \mathrm{Bool}$ sending $\{x_0, x_2\} \mapsto \mathrm{T}$ and $\{x_1, x_3\} \mapsto \mathrm{F}$, with question algebra $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) = \{\emptyset, \{x_0, x_2\}, \{x_1, x_3\}, V\}$ ($4$ sets).
   - Middle readout $q_{\mathrm{human}} : V \to \{0, 1, 2\}$ sending $x_0, x_2 \mapsto 1$, $x_1 \mapsto 0$, and $x_3 \mapsto 2$, whose question algebra $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}})$ has $2^3 = 8$ sets and satisfies $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}})$.
   - Minor readout $q_{\mathrm{indiv}} : V \to \{0, 1, 2, 3\}$ separating all four states (and thus cutting out $\{x_0\}$), whose question algebra is the full powerset $\mathcal{P}(V)$ ($16$ sets).

Because $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{indiv}})$, theorems `effective_refinement_iff_question_inclusion` and `refinement_transitive` guarantee that $q_{\mathrm{mortal}}$ factors directly through $q_{\mathrm{indiv}}$ via the composed mediator $h = h_2 \circ h_1$.

| Readout Tier $q$ | Action on $(x_0, x_1, x_2, x_3)$ | Equivalence Kernel $\ker(q)$ | Question Count $|\mathcal{Q}_{\mathrm{Bool}}(q)|$ | Mediating Factor $h$ |
| :---: | :---: | :---: | :---: | :---: |
| Minor $q_{\mathrm{indiv}}$ | $(0, 1, 2, 3)$ | $\{\{x_0\}, \{x_1\}, \{x_2\}, \{x_3\}\}$ | $2^4 = 16$ | $h_1 : (0,1,2,3) \mapsto (1,0,1,2)$ |
| Middle $q_{\mathrm{human}}$ | $(1, 0, 1, 2)$ | $\{\{x_0, x_2\}, \{x_1\}, \{x_3\}\}$ | $2^3 = 8$ | $h_2 : (0,1,2) \mapsto (\mathrm{F}, \mathrm{T}, \mathrm{F})$ |
| Major $q_{\mathrm{mortal}}$ | $(\mathrm{T}, \mathrm{F}, \mathrm{T}, \mathrm{F})$ | $\{\{x_0, x_2\}, \{x_1, x_3\}\}$ | $2^2 = 4$ | $h = h_2 \circ h_1 : (0,1,2,3) \mapsto (\mathrm{T},\mathrm{F},\mathrm{T},\mathrm{F})$ |
:::

::: {.viz src="diagonal-escape" preset="orbits" height="500"}
**The four states of Part 1, carried once across $f$.** In each panel the two columns are the orbits $O_1 = \{x_0, x_1\}$ and $O_2 = \{x_2, x_3\}$, and dashed frames show the truth set before the move. The cyan $S_P = \{x_0, x_2\}$ and the magenta $S_Q = \{x_0, x_3\}$ each land on their complements, while $P \oplus Q$ is unchanged: $\mathrm{F}$ on $O_1$ and $\mathrm{T}$ on $O_2$ ([@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal]).
:::

## 5. Historical and Philosophical Literature Coordinates

::: {.remark #rem-wp-ch01-s01-aristotle-boole-demorgan-stone-coordinates title="Aristotle, Boole, De Morgan, and Stone Duality in Concept Dynamics"}
The eight machine-checked theorems in this section bridge three historical epochs in the philosophy of logic:

1. **Aristotle's *De Interpretatione* on internal privation versus indefinite negation**: Aristotle carefully distinguished negation restricted to an implicit genus $U$ (e.g., "non-Athenian" said of a human in $U \setminus P$) from an "indefinite name" (*onoma aoriston*, 16a30–33) such as "non-human," which ranges over everything in a wider domain $V \setminus P$. Theorem `relative_complement_expansion` ($V \setminus P = (U \setminus P) \cup (V \setminus U)$) gives the exact set-theoretic law governing how the extension of a negative predicate expands whenever contextual domain widening enlarges $U$ to $V$.
2. **Boole's *Laws of Thought* (1854) and De Morgan's *Formal Logic* (1847)**: De Morgan introduced the "Universe of Discourse" and formulated the conjunction-disjunction duality laws (`FormulaOne.instDeMorgan`), while Boole grounded logic in the idempotent algebra $x^2 = x$ with complement $1 - x$. Theorems `compl_singleton_eq_singleton` and `image_eq_compl_of_orbitTransversal` reveal the dynamical origin of Boolean complementation: an involutive symmetry $f$ acts as set-theoretic complementation precisely on its orbit transversals, and collapses the carrier itself to $\mathrm{Bool}$ whenever the unique-alternative axiom of atomic negation holds.
3. **Stone Duality (1936) and the algebraic anatomy of the syllogism**: Marshall Stone proved the contravariant duality between Boolean algebras and totally disconnected compact Hausdorff spaces. Theorem `effective_refinement_iff_question_inclusion` provides the constructive discrete core of Stone duality: refinement of quotient readouts on states ($q_{\mathrm{coarse}} = h \circ q_{\mathrm{fine}}$) is equivalent to inclusion of the dual Boolean algebras of answerable questions ($\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$), while `refinement_transitive` exhibits Aristotelian middle-term elimination as categorical composition of readout factorizations.
:::
