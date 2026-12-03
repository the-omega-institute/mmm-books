# 1.2 One Yin and One Yang Called Dao: Involution Orbit Decomposition, Quotient Transversals, and Complementary Observables

Chapter 5 of the *Great Commentary* (*Xici Shang*) formulates the most celebrated ontological and dynamical definition in Chinese philosophy: "One Yin and one Yang is called the Dao; that which continues it is goodness, and that which completes it is nature" (*yi yin yi yang zhi wei dao*). Across the commentarial tradition from Han Kangbo and Kong Yingda to the Northern Song thinkers Zhang Zai and Cheng Yi, philosophers emphasized a crucial distinction: the Dao is neither Yin taken in isolation nor Yang taken in isolation, but the **involutive law of alternation and relational coupling** through which opposite poles generate and transform into one another ("that whereby there is one Yin and one Yang is the Dao," Cheng Yi; "if the two are not established, the one cannot be seen," Zhang Zai, *Zhengmeng*, "Taihe").

In Section 1.1, we proved that the qualitative axiom of singleton complementation rigidly restricts a primordial polarity carrier to the two-element Boolean type $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$. Yet both the empirical world and the *Yijing* image-number hierarchy (the Four Images, Eight Trigrams, Sixty-Four Hexagrams, and general state spaces $X$) contain far more than two states. How does the principle "one Yin and one Yang is called the Dao" operate algebraically on an arbitrary multi-state space $X$? Specifically:

1. **Involution Orbit Decomposition and Quotient Transversal Selectors**: When a state space $X$ carries a fixed-point-free involutive negation $N = (\mathrm{neg}, \mathrm{involutive}, \mathrm{no\_fixed\_point})$, $X$ decomposes into disjoint two-element Yin-Yang orbits $\{x, \mathrm{neg}(x)\}$. Under what exact condition does a subset $S \subseteq X$ select one pole from every orbit so as to split the entire universe into two disjoint mirror halves $X = S \sqcup \mathrm{neg}''(S)$? And how do Bool-valued polarity readouts $r : X \to \mathrm{Bool}$ correspond bijectively to such orbit transversals?
2. **The $\mathbb{Z}_2$-Graded Algebra of Complementary Observables and Quotient Descent**: On $(X, J)$, why are polarity-flipping observables (the odd sector) and involution-invariant observables (the even sector) mutually exclusive? What parity multiplication table governs their logical equivalence ($\leftrightarrow$) and exclusive-or ($\oplus$) compositions? And when an observer projects $X$ onto a coarser coordinate space $Y$ via a surjective readout $c : X \to Y$, when does the underlying Yin-Yang involution descend to a fixed-point-free involution on $Y$?

This section answers these questions using the formal modules `OrbitOrientation`, `BooleanInvolutionObservables`, and `InvolutionDescent`.

---

## 1.2.1 Formal Definitions: Orbit Orientation, Negating Readouts, and Involution Descent

To treat proposition-valued predicates ($X \to \mathrm{Prop}$), computable Boolean readouts ($X \to \mathrm{Bool}$), and coarse-grained concept projections ($X \to Y$) within a single framework, we begin with four formal definitions.

::: {#def-xuan-ch01-s02-orbit-orientation-and-involution-descent .definition title="Negating Readouts, True Support, Transversal Indicators, and Concept Involution Descent"}
Let $X$ be a state space and let $N : \mathrm{InvolutiveNegation}\,X$ be a bundled involutive negation (with underlying map $N.\mathrm{neg} : X \to X$ and subset image $\mathrm{imageSet}(N, S) = N.\mathrm{neg}''(S)$). In Lean 4, we define:

1. **True Support and Boolean Negating Readouts (`trueSupport` and `NegatingReadout`)**: For any Bool-valued readout $r : X \to \mathrm{Bool}$, its **true support** (Yang support) is the subset
   $$
   \mathrm{trueSupport}(r) := \{x \in X \mid r(x) = \mathrm{true}\};
   $$
   we say that $r$ is a **negating readout** (`NegatingReadout N r`) with respect to $N$ if for every $x \in X$,
   $$
   r\bigl(N.\mathrm{neg}(x)\bigr) = \,!r(x).
   $$
2. **Classical Indicator Readout of a Transversal (`transversalReadout`)**: Given a subset $S \subseteq X$, classical decidability defines its Boolean indicator readout $\mathrm{transversalReadout}(S) : X \to \mathrm{Bool}$, taking the value $\mathrm{true}$ when $x \in S$ and $\mathrm{false}$ when $x \notin S$.
3. **Biconditional and Exclusive-Or Observable Compositions (`iffObservable` and `xorObservable`)**: For a transformation $J : X \to X$ and proposition-valued observables $P, Q : X \to \mathrm{Prop}$, their pointwise logical equivalence is $(\mathrm{iffObservable}\,P\,Q)(x) := (P(x) \leftrightarrow Q(x))$ and their pointwise exclusive-or is $(\mathrm{xorObservable}\,P\,Q)(x) := \mathrm{Xor}(P(x), Q(x))$.
4. **Involution Descent Along a Concept Readout (`Concept` and `InvolutionDescent`)**: Let $c : X \to Y$ be a concept readout (`Concept X Y`) from state space $X$ to coordinate space $Y$, let $T : X \to X$ be an underlying state transformation, and let $\bar{T} : Y \to Y$ be a coordinate transformation. We say that $T$ **descends (or factors)** along $c$ to $\bar{T}$ if $\bar{T} \circ c = c \circ T$.
:::

Definition `[@def-xuan-ch01-s02-orbit-orientation-and-involution-descent]` links set-theoretic transversal selectors $S \subseteq X$ directly to operational polarity readouts $r : X \to \mathrm{Bool}$: orienting each two-element Yin-Yang orbit $\{x, N.\mathrm{neg}(x)\}$ consists in choosing an orbit transversal $S$ as the true support of a negating readout.

---

## 1.2.2 The Disjoint-Union Partition Theorem and Transversal Representation of Negating Readouts

In Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` of Chapter 1, we showed that an orbit transversal satisfies the preimage-complement equation $J^{-1}(S) = S^c$. When the transformation is an involutive negation $N : \mathrm{InvolutiveNegation}\,X$, the preimage coincides with the direct image $N.\mathrm{neg}''(S)$, yielding a complete characterization of orbit transversals as disjoint mirror partitions of $X$.

::: {#thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation .theorem lean="D5/S3/ConceptDynamics/Negation/OrbitOrientation.orbitTransversal_iff_disjoint_union D5/S3/ConceptDynamics/Negation/OrbitOrientation.negatingReadout_iff_trueSupport_transversal D5/S3/ConceptDynamics/Negation/OrbitOrientation.transversalReadout_negating D5/S3/ConceptDynamics/Negation/OrbitOrientation.boolean_orbit_exactly_one" title="Disjoint-Union Characterization of Orbit Transversals, Bijective Representation of Negating Readouts, and the Pointwise Orbit Dichotomy"}
Let $X$ be a state space and $N : \mathrm{InvolutiveNegation}\,X$ be an involutive negation. In the formal module `OrbitOrientation`, the following four theorems hold:

1. **Disjoint-Union Partition Criterion for Orbit Transversals (`orbitTransversal_iff_disjoint_union`)**: A subset $S \subseteq X$ is an orbit transversal of $N.\mathrm{neg}$ if and only if $S$ and its involutive image $\mathrm{imageSet}(N, S) = N.\mathrm{neg}''(S)$ are disjoint and together cover $X$:
   $$
   \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;S \;\Longleftrightarrow\; \bigl(\mathrm{Disjoint}\;S\;\mathrm{imageSet}(N, S) \;\wedge\; S \cup \mathrm{imageSet}(N, S) = X\bigr).
   $$
2. **Equivalence of Negating Readouts and True-Support Transversals (`negatingReadout_iff_trueSupport_transversal`)**: A Bool-valued readout $r : X \to \mathrm{Bool}$ flips polarity under $N$ if and only if its true support $\mathrm{trueSupport}(r)$ is an orbit transversal of $N.\mathrm{neg}$:
   $$
   \mathrm{NegatingReadout}\;N\;r \;\Longleftrightarrow\; \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;\bigl(\mathrm{trueSupport}(r)\bigr).
   $$
3. **Negating Property of the Transversal Indicator Readout (`transversalReadout_negating`)**: Conversely, for every orbit transversal $S \subseteq X$, its Boolean indicator readout $\mathrm{transversalReadout}(S)$ is a negating readout for $N$:
   $$
   \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;S \;\Longrightarrow\; \mathrm{NegatingReadout}\;N\;\bigl(\mathrm{transversalReadout}(S)\bigr).
   $$
4. **Pointwise Dichotomy on Every Yin-Yang Orbit (`boolean_orbit_exactly_one`)**: For **any** Bool-valued readout $r : X \to \mathrm{Bool}$ (without assuming global symmetry) and every state $x \in X$, the readout at its involutive partner $N.\mathrm{neg}(x)$ equals exactly one of the original value $r(x)$ or its Boolean negation $!r(x)$:
   $$
   \forall x \in X, \qquad \Bigl(r\bigl(N.\mathrm{neg}(x)\bigr) = r(x) \;\wedge\; r\bigl(N.\mathrm{neg}(x)\bigr) \neq \,!r(x)\Bigr) \;\vee\; \Bigl(r\bigl(N.\mathrm{neg}(x)\bigr) = \,!r(x) \;\wedge\; r\bigl(N.\mathrm{neg}(x)\bigr) \neq r(x)\Bigr).
   $$
:::

::: proof
For clause (1) (`orbitTransversal_iff_disjoint_union`), involutivity implies $x \in \mathrm{imageSet}(N, S) \leftrightarrow N.\mathrm{neg}(x) \in S$; thus the transversal law $N.\mathrm{neg}(x) \in S \leftrightarrow x \notin S$ holds if and only if $\mathrm{imageSet}(N, S) = S^c$, which is equivalent to $S \cap \mathrm{imageSet}(N, S) = \varnothing$ and $S \cup \mathrm{imageSet}(N, S) = \mathrm{Set.univ} = X$. For clause (2) (`negatingReadout_iff_trueSupport_transversal`), the pointwise Boolean identity $r(N.\mathrm{neg}(x)) = !r(x)$ is equivalent to $r(N.\mathrm{neg}(x)) = \mathrm{true} \leftrightarrow r(x) \neq \mathrm{true}$, which is the transversal condition for $\mathrm{trueSupport}(r)$. Clause (3) (`transversalReadout_negating`) follows from clause (2) via $\mathrm{trueSupport}(\mathrm{transversalReadout}(S)) = S$. Clause (4) (`boolean_orbit_exactly_one`) performs exhaustive case analysis on the two Booleans $r(x)$ and $r(N.\mathrm{neg}(x))$ (`cases r x <;> cases r (N.neg x)`). The full proof is checked by the Lean kernel.
:::

Theorem `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]` gives a transparent geometric picture of Yin-Yang polarity on an arbitrary state space:

- Clause (1) shows that every coherent division into Yin and Yang (an orbit transversal $S$) splits the universe into two disjoint mirror halves, the Yang half $S$ and the Yin half $N.\mathrm{neg}''(S)$, with $S \cap N.\mathrm{neg}''(S) = \varnothing$ and $S \cup N.\mathrm{neg}''(S) = X$;
- Clauses (2) and (3) establish a bijection between quotient section selectors on $X / \{x \sim N.\mathrm{neg}(x)\}$ and polarity-flipping Boolean readouts;
- Clause (4) proves that even an arbitrary Boolean observable $r$, when restricted to a single two-element orbit $\{x, N.\mathrm{neg}(x)\}$, must either remain constant across that orbit or flip across that orbit, with no indeterminate middle behavior.

::: {.viz src="taiji-transversal" preset="cube" height="500"}
The involution $x \mapsto x \oplus 111$ on the eight trigrams. The four dashed diagonals are the four orbits Kūn–Qián, Zhèn–Xùn, Kǎn–Lí and Gèn–Duì. The truth set of the verdict "the bottom line is yang", namely Zhèn, Duì, Lí and Qián, is ringed in cyan and the other four trigrams in magenta. After $J$ every token sits under a ring of the opposite colour: the cyan half and the magenta half are disjoint and together make up all eight trigrams, and the readout flips on every orbit.
:::

---

## 1.2.3 The $\mathbb{Z}_2$-Parity Multiplication Table of Observables and Coarse-Grained Involution Descent

How do polarity-flipping observables (`PropFlip`, the odd parity sector) and involution-invariant observables (`PropInvariant`, the even parity sector) interact under binary logical operations? And when we observe a state space $X$ through a surjective readout $c : X \to Y$, under what conditions does an underlying involution descend to a fixed-point-free involution on $Y$?

::: {#thm-xuan-ch01-s02-complementary-observable-algebra-and-descent .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.not_flip_and_invariant D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.iff_invariant_of_flips D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_flip_of_flip_invariant D5/S3/ConceptDynamics/ObservationTopology/InvolutionDescent.involutive_descends D5/S3/ConceptDynamics/ObservationTopology/InvolutionDescent.descended_fixedPointFree_iff" title="Mutual Exclusion of Flip and Invariant Observables, Parity Composition Rules, and Surjective Involution Descent"}
In the formal modules `BooleanInvolutionObservables` and `InvolutionDescent`, the following five theorems hold:

1. **Mutual Exclusion of Flip and Invariant Observables on Non-Empty Spaces (`not_flip_and_invariant`)**: On any non-empty state space $[Nonempty\;X]$, no proposition-valued observable $P : X \to \mathrm{Prop}$ can simultaneously flip polarity and remain invariant under the same transformation $J : X \to X$:
   $$
   \neg\bigl(\mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropInvariant}\,J\,P\bigr).
   $$
2. **Biconditional Invariance of Two Polarity-Flipping Observables (`iff_invariant_of_flips`)**: If $P, Q : X \to \mathrm{Prop}$ both flip polarity under $J$ ($\text{odd} \times \text{odd} \to \text{even}$), then their pointwise logical equivalence $\mathrm{iffObservable}\,P\,Q$ is invariant under $J$:
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropFlip}\,J\,Q \;\Longrightarrow\; \mathrm{PropInvariant}\,J\,\bigl(\mathrm{iffObservable}\,P\,Q\bigr).
   $$
3. **Exclusive-Or Flipping of a Flip Observable and an Invariant Observable (`xor_flip_of_flip_invariant`)**: If $P$ flips polarity under $J$ while $Q$ is invariant under $J$ ($\text{odd} \times \text{even} \to \text{odd}$), then their pointwise exclusive-or $\mathrm{xorObservable}\,P\,Q$ flips polarity under $J$:
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropInvariant}\,J\,Q \;\Longrightarrow\; \mathrm{PropFlip}\,J\,\bigl(\mathrm{xorObservable}\,P\,Q\bigr).
   $$
4. **Descent of Involutivity Along a Surjective Readout (`involutive_descends`)**: Let $c : X \to Y$ be a surjective concept readout ($\mathrm{Function.Surjective}\;c$), let $T : X \to X$ be an involution ($T(T(x)) = x$), and let $\bar{T} : Y \to Y$ satisfy $\bar{T} \circ c = c \circ T$. Then the descended map $\bar{T}$ is also an involution on $Y$:
   $$
   \forall y \in Y, \qquad \bar{T}\bigl(\bar{T}(y)\bigr) = y.
   $$
5. **Readout Separation Criterion for Fixed-Point-Free Descent (`descended_fixedPointFree_iff`)**: Under the surjective factorization $\bar{T} \circ c = c \circ T$, the descended transformation $\bar{T} : Y \to Y$ is fixed-point-free if and only if the readout $c$ distinguishes every state $x \in X$ from its transformed partner $T(x)$:
   $$
   \bigl(\forall y \in Y,\; \bar{T}(y) \neq y\bigr) \;\Longleftrightarrow\; \bigl(\forall x \in X,\; c(T(x)) \neq c(x)\bigr).
   $$
:::

::: proof
For clause (1) (`not_flip_and_invariant`), pick $x_0 \in X$ by `[Nonempty X]`; if $P$ both flips and is invariant, chaining $P(x_0) \leftrightarrow P(J(x_0)) \leftrightarrow \neg P(x_0)$ yields a contradiction via `not_iff_self`. For clause (2) (`iff_invariant_of_flips`), unfolding $(\mathrm{iffObservable}\,P\,Q)(J(x))$ and applying both flip hypotheses yields $(\neg P(x) \leftrightarrow \neg Q(x))$, which reduces to $(P(x) \leftrightarrow Q(x))$ by `not_iff_not`. For clause (3) (`xor_flip_of_flip_invariant`), substituting $P(J(x)) \leftrightarrow \neg P(x)$ and $Q(J(x)) \leftrightarrow Q(x)$ into $\mathrm{Xor}(P(J(x)), Q(J(x)))$ gives $\mathrm{Xor}(\neg P(x), Q(x)) \leftrightarrow \neg\mathrm{Xor}(P(x), Q(x))$. For clause (4) (`involutive_descends`), given $y \in Y$, surjectivity chooses $x \in X$ with $c(x) = y$, and applying $\bar{T} \circ c = c \circ T$ twice gives $\bar{T}(\bar{T}(c(x))) = c(T(T(x))) = c(x) = y$. For clause (5) (`descended_fixedPointFree_iff`), writing $y = c(x)$ and $\bar{T}(c(x)) = c(T(x))$ identifies $\forall y,\, \bar{T}(y) \neq y$ with $\forall x,\, c(T(x)) \neq c(x)$. The full proof is checked by the Lean kernel.
:::

Combining Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]`, clause (3) with clauses (1)--(3) of Theorem `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]` yields a complete **$\mathbb{Z}_2$-graded parity algebra** of observables on $(X, J)$:

- The **odd sector** ($\mathrm{PropFlip}$, degree $1 \in \mathbb{Z}_2$) and the **even sector** ($\mathrm{PropInvariant}$, degree $0 \in \mathbb{Z}_2$) are strictly disjoint (clause (1));
- Under exclusive-or $\oplus$ and biconditional $\leftrightarrow$, degrees add modulo $2$: $\text{odd}(1) \oplus \text{odd}(1) = \text{even}(0)$ (`xor_invariant_of_flips`, `iff_invariant_of_flips`) and $\text{odd}(1) \oplus \text{even}(0) = \text{odd}(1)$ (`xor_flip_of_flip_invariant`);
- Clauses (4) and (5) show that a coarse-grained observation $c : X \to Y$ preserves fixed-point-free Yin-Yang dynamics if and only if $c$ never collapses a pair of opposite states $\{x, T(x)\}$ into the same macroscopic reading.

::: {.viz src="taiji-transversal" preset="blur" height="500"}
The parity-difference readout $c_2(x) = (x_1 \oplus x_2,\, x_2 \oplus x_3)$. On the left the eight trigrams stand in four columns, one orbit each, with a trigram above its opposite; on the right are the four images $\mathbb{F}_2^2$. Each trigram is joined to its reading: both ends of every orbit go to the same point, so the readout cannot tell opposites apart, the descended map $\bar{T}$ is the identity, and all four points on the right are fixed (dashed rings). Switching the readout to $c_1(x) = (x_1, x_2)$ in the full lab sends the two ends of every orbit to different points, and $\bar{T}$ has no fixed point.
:::

---

## 1.2.4 Worked Example: Four Trigram Orbits, the $2^4 = 16$ Transversals, Parity Multiplication, and Quotient Descent on $\mathbb{F}_2^3$

We now verify Theorem `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]` and Theorem `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]` by explicit calculation on the eight-trigram space $X = \mathbb{F}_2^3$.

::: {#ex-xuan-ch01-s02-eight-trigram-orbits-and-parity-grading .example title="Four Yin-Yang Orbits, 2⁴ = 16 Orbit Transversals, Parity Composition, and Surjective Descent on the Eight Trigrams F₂³ (NUM)"}
Let $X = \mathbb{F}_2^3 = \{x_1 x_2 x_3 \mid x_i \in \{0,1\}\}$ be the state space of the Eight Trigrams, equipped with the bitwise complement involution $N.\mathrm{neg}(x_1 x_2 x_3) := (x_1\oplus 1)(x_2\oplus 1)(x_3\oplus 1) = x \oplus 111$.

1. **Four Two-Element Yin-Yang Orbits and $2^4 = 16$ Orbit Transversals**:
   Under $N.\mathrm{neg}$, the eight trigrams partition into $m = 4$ disjoint two-element orbits:
   $$
   \mathcal{O}_1 = \{000\,\text{(*Kun*)},\; 111\,\text{(*Qian*)}\},\quad \mathcal{O}_2 = \{100\,\text{(*Zhen*)},\; 011\,\text{(*Xun*)}\},\quad \mathcal{O}_3 = \{010\,\text{(*Kan*)},\; 101\,\text{(*Li*)}\},\quad \mathcal{O}_4 = \{001\,\text{(*Gen*)},\; 110\,\text{(*Dui*)}\}.
   $$
   By Theorem `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]`, clauses (1)--(3), an orbit transversal $S \subseteq \mathbb{F}_2^3$ must pick one representative from each of $\mathcal{O}_1, \mathcal{O}_2, \mathcal{O}_3, \mathcal{O}_4$ ($|S| = 4$), leaving the other four trigrams as the disjoint mirror half $N.\mathrm{neg}''(S) = S^c$. Thus there are $2^4 = 16$ orbit transversals. Two classical examples are:
   - **First-Line Transversal**: $S_{\text{line 1}} = \{x \mid x_1 = 1\} = \{100\,\text{(*Zhen*)}, 110\,\text{(*Dui*)}, 101\,\text{(*Li*)}, 111\,\text{(*Qian*)}\}$;
   - **Hamming-Parity (*Shuogua* Family) Transversal**: $S_{\text{odd wt}} = \{x \mid x_1 \oplus x_2 \oplus x_3 = 1\} = \{100\,\text{(*Zhen*)}, 010\,\text{(*Kan*)}, 001\,\text{(*Gen*)}, 111\,\text{(*Qian*)}\}$ (precisely Father *Qian* and the Three Sons *Zhen*, *Kan*, *Gen*!), whose complement $S_{\text{odd wt}}^c = \{000\,\text{(*Kun*)}, 011\,\text{(*Xun*)}, 101\,\text{(*Li*)}, 110\,\text{(*Dui*)}\}$ is Mother *Kun* and the Three Daughters *Xun*, *Li*, *Dui*!

2. **Orbit-by-Orbit Verification of the $\mathbb{Z}_2$-Parity Multiplication Table**:
   Consider the odd observable $P(x) := (x_1 = 1)$, the odd observable $R(x) := (x_3 = 1)$, and the even observable $Q_{\mathrm{inv}}(x) := (x_1 \oplus x_2 = 1)$. By Theorem `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`, clauses (2) and (3):
   - Odd $\leftrightarrow$ Odd composition: $I(x) := (P(x) \leftrightarrow R(x)) \equiv (x_1 = x_3)$ is invariant across all four orbits (even sector ✓);
   - Odd $\oplus$ Even composition: $F(x) := P(x) \oplus Q_{\mathrm{inv}}(x) = x_1 \oplus (x_1 \oplus x_2) = x_2$ recovers the middle-line observable and flips across all four orbits (odd sector ✓).

| Yin-Yang Orbit $\{x,\, x\oplus 111\}$ | Odd $P(x)=x_1$ | Odd $R(x)=x_3$ | Even $Q_{\mathrm{inv}}(x)=x_1\oplus x_2$ | Odd$\leftrightarrow$Odd: $I(x)=(x_1=x_3)$ | Odd$\oplus$Even: $F(x)=P\oplus Q_{\mathrm{inv}}=x_2$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$\mathcal{O}_1$: $000 \leftrightarrow 111$** | $0 \leftrightarrow 1$ (flips) | $0 \leftrightarrow 1$ (flips) | $0 \leftrightarrow 0$ (inv.) | $\mathbf{1 \leftrightarrow 1}$ (invariant ✓) | $\mathbf{0 \leftrightarrow 1}$ (flips ✓) |
| **$\mathcal{O}_2$: $100 \leftrightarrow 011$** | $1 \leftrightarrow 0$ (flips) | $0 \leftrightarrow 1$ (flips) | $1 \leftrightarrow 1$ (inv.) | $\mathbf{0 \leftrightarrow 0}$ (invariant ✓) | $\mathbf{0 \leftrightarrow 1}$ (flips ✓) |
| **$\mathcal{O}_3$: $010 \leftrightarrow 101$** | $0 \leftrightarrow 1$ (flips) | $0 \leftrightarrow 1$ (flips) | $1 \leftrightarrow 1$ (inv.) | $\mathbf{1 \leftrightarrow 1}$ (invariant ✓) | $\mathbf{1 \leftrightarrow 0}$ (flips ✓) |
| **$\mathcal{O}_4$: $001 \leftrightarrow 110$** | $0 \leftrightarrow 1$ (flips) | $1 \leftrightarrow 0$ (flips) | $0 \leftrightarrow 0$ (inv.) | $\mathbf{0 \leftrightarrow 0}$ (invariant ✓) | $\mathbf{0 \leftrightarrow 1}$ (flips ✓) |

3. **Surjective Readout Descent and Fixed-Point Test**:
   Compare two surjective projections from $X = \mathbb{F}_2^3$ onto the Four-Image coordinate space $Y = \mathbb{F}_2^2$:
   - **Polarity-Separating Projection** $c_1(x_1, x_2, x_3) := (x_1, x_2)$: since $c_1(x \oplus 111) = (x_1\oplus 1, x_2\oplus 1) \neq c_1(x)$ for every $x$, the descended involution $\bar{T}_1(y_1, y_2) = (y_1\oplus 1, y_2\oplus 1)$ is **fixed-point-free** on $\mathbb{F}_2^2$;
   - **Parity-Difference Projection** $c_2(x_1, x_2, x_3) := (x_1\oplus x_2,\, x_2\oplus x_3)$: since $c_2(x \oplus 111) = c_2(x)$ collapses every orbit pair to a single reading, the descended map is the identity $\bar{T}_2(y) = y$, for which every coordinate is a fixed point, confirming Theorem `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`, clauses (4) and (5).
:::

::: {.viz src="taiji-transversal" preset="sons" height="500"}
The verdict $x_1 \oplus x_2 \oplus x_3 = 1$, an odd number of yang lines. The cyan rings are Qián with Zhèn, Kǎn and Gèn, the magenta rings Kūn with Xùn, Lí and Duì; every orbit carries exactly one cyan ring, so the truth set is an orbit transversal, and after $J$ every token sits under a ring of the opposite colour. Permuting the three line positions leaves this split unchanged.
:::

::: {#rem-xuan-ch01-s02-yiyin-yiyang-and-z2-graded-observables .remark title="Philosophical Note: The Shuogua Father-Mother-Sons-Daughters Partition as the Canonical Symmetric Orbit Transversal"}
Example `[@ex-xuan-ch01-s02-eight-trigram-orbits-and-parity-grading]` uncovers a striking algebraic property of the classical *Shuogua Zhuan* (*Discussion of the Trigrams*, Chapter 10), which divides the Eight Trigrams into four Yang trigrams (**Father *Qian* $111$ and the Three Sons *Zhen* $100$, *Kan* $010$, *Gen* $001$**) and four Yin trigrams (**Mother *Kun* $000$ and the Three Daughters *Xun* $011$, *Li* $101$, *Dui* $110$**). In $\mathbb{F}_2^3$, Father *Qian* (weight $3$) and the Three Sons (weight $1$) form the exact odd-weight subset $S_{\text{odd wt}} = \{x \in \mathbb{F}_2^3 \mid x_1 \oplus x_2 \oplus x_3 = 1\}$, whereas Mother *Kun* (weight $0$) and the Three Daughters (weight $2$) form the even-weight complement $S_{\text{odd wt}}^c$. Because bitwise complementation $x \mapsto x \oplus 111$ flips an odd number of coordinates ($3$), it reverses the total parity $(x_1\oplus 1)\oplus(x_2\oplus 1)\oplus(x_3\oplus 1) = (x_1\oplus x_2\oplus x_3)\oplus 1$. Among all $2^4 = 16$ orbit transversals of $(\mathbb{F}_2^3, \oplus 111)$, exactly $4$ are invariant under all coordinate permutations $S_3$ of the three lines: each takes either member of the orbit $\{000, 111\}$ and then weight $1$ throughout or weight $2$ throughout on the other three orbits. The *Shuogua* family division and its complement are the only two of these cut out by the $\mathbb{F}_2$-linear functional $x_1 \oplus x_2 \oplus x_3$; the other two split by majority (weight at most $1$ against at least $2$) and are not affine subspaces.
:::
