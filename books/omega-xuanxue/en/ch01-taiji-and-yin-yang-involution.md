# Chapter 1 Taiji and the Two Modes: Atomic Negation Rigidity, Boolean Involution Observables, and Yin-Yang Orbit Transversals

The *Great Commentary* (*Xici Zhuan*) of the *Zhouyi* opens its cosmological synthesis with the celebrated formula: "In change there is Taiji, which generates the Two Modes (*Liangyi*)," and declares elsewhere that "one Yin and one Yang is called the Dao." During the Wei-Jin *Xuanxue* movement, the philosopher Wang Bi (*Zhouyi Lueli* and *Laozi Zhilue*) interpreted Taiji and non-being (*wu*) not as an extra physical substance standing alongside things, but as the unconditioned unity from which determinate beings (*you*) necessarily emerge in mutually opposing polar pairs; Han Kangbo's commentary on the *Xici* likewise describes Taiji as the unnameable limit at which determinate polarity begins.

Viewed through the lens of modern discrete mathematics and formal logic, this classical doctrine poses two sharp structural questions:

1. **The Binary Rigidity of the Two Modes**: On an arbitrary state space $X$ where the number $2$ has not been presupposed, suppose we impose a purely qualitative law of opposition: "every state $x \in X$ possesses a unique opposite state $\neg x$ distinct from itself" (so that being different from $x$ is equivalent to being $\neg x$). Why does this qualitative axiom automatically force the negation operator to be fixed-point-free ($\neg x \neq x$), automatically force it to be an involution ($\neg(\neg x) = x$), and rigidly lock any non-empty carrier $X$ into bijection with the two-element Boolean type $X \simeq \mathrm{Bool}$?
2. **Orbit Transversals and Parity Conservation on Larger State Spaces**: When the state space $X$ expands into a multi-component system (such as the Four Images, Eight Trigrams, Sixty-Four Hexagrams, or any space equipped with a Yin-Yang involution $J : X \to X$), under what exact condition does a proposition-valued observable $P : X \to \mathrm{Prop}$ flip its truth value across every Yin-Yang transition? And why does the exclusive-or ($\mathrm{XOR}$) of any two polarity-flipping observables become a strict invariant across all Yin-Yang orbits?

In this chapter, we answer both questions using Lean 4 formalized involution logic, grounding the classical metaphysics of Taiji and the Two Modes in exact discrete algebra.

---

## 1.1 Atomic Negation Rigidity and the Two-Mode Theorem: Why a Unique Distinct Opposite Forces Boolean Polarity

In informal philosophical writing, the binary nature of Yin and Yang is often treated as an empirical generalization drawn from natural dualities such as day and night, cold and heat, or firmness and yielding. In set theory and concept dynamics, however, the cardinality $|X| = 2$ of the Two Modes is the unique algebraic solution to **pointwise singleton complementation**.

Let $X$ be an arbitrary type (state space). For any state $x \in X$, all states distinct from $x$ form the point-complement region $\{y \in X \mid y \neq x\}$. Whenever $X$ contains three or more distinct states, "not-$x$" is a multi-element region that cannot be represented by a single opposite state. Only when an operator $\mathrm{neg} : X \to X$ satisfies the equivalence "$y \neq x$ if and only if $y = \mathrm{neg}(x)$" for all $x, y \in X$ does the set-theoretic complement $\{x\}^c$ of every singleton $\{x\}$ collapse to another singleton $\{\mathrm{neg}(x)\}$. In our formal library, this structure is called an **atomic negation** (`AtomicNegation`), whereas a general fixed-point-free order-two reversal on an arbitrary state space is called an **involutive negation** (`InvolutiveNegation`).

::: {#def-xuan-ch01-atomic-negation-and-orbit-transversal .definition title="Atomic Negation, Involutive Negation, Orbit Transversals, and Boolean Involution Observables"}
Let $X$ be a state space. In the Lean 4 formalization, we define four foundational structures of involution logic:

1. **Atomic Negation (`AtomicNegation X`)**: A structure consisting of an operator $\mathrm{neg} : X \to X$ together with the biconditional axiom
   $$
   \forall x, y \in X, \qquad y \neq x \;\Longleftrightarrow\; y = \mathrm{neg}(x),
   $$
   which states that every point has a unique distinct opposite point.
2. **Involutive Negation and Induced Subset Action (`InvolutiveNegation X` and `imageSet`)**: A structure consisting of an operator $\mathrm{neg} : X \to X$ equipped with **involutivity** ($\forall x,\, \mathrm{neg}(\mathrm{neg}(x)) = x$) and **fixed-point freeness** ($\forall x,\, \mathrm{neg}(x) \neq x$). Its induced action on subsets $S \subseteq X$ is $\mathrm{imageSet}(\mathrm{neg}, S) := \mathrm{neg}''(S) = \{\mathrm{neg}(x) \mid x \in S\}$.
3. **Orbit Transversal (`OrbitTransversal J S`)**: Given a transformation $J : X \to X$ and a subset $S \subseteq X$, $S$ is an orbit transversal of $J$ if for every $x \in X$,
   $$
   J(x) \in S \;\Longleftrightarrow\; x \notin S,
   $$
   meaning that $S$ selects exactly one side from every pair $\{x, J(x)\}$.
4. **Flip Observables, Invariant Observables, and XOR Composition (`PropFlip`, `PropInvariant`, and `xorObservable`)**: For proposition-valued observables $P, Q : X \to \mathrm{Prop}$ and a transformation $J : X \to X$:
   - $P$ is a **polarity-flipping observable** (`PropFlip J P`) if $\forall x \in X,\, P(J(x)) \leftrightarrow \neg P(x)$;
   - $P$ is an **involution-invariant observable** (`PropInvariant J P`) if $\forall x \in X,\, P(J(x)) \leftrightarrow P(x)$;
   - their pointwise **exclusive-or observable** is $(\mathrm{xorObservable}\,P\,Q)(x) := \mathrm{Xor}(P(x), Q(x))$.
:::

Notice the economy of `AtomicNegation X`: the definition does **not** assume beforehand that $\mathrm{neg}(\mathrm{neg}(x)) = x$, nor does it assume that $X$ has cardinality two. Yet this single biconditional axiom suffices for the Lean 4 kernel to deduce fixed-point freeness, involutivity, and an exact equivalence with $\mathrm{Bool}$.

::: {#thm-xuan-ch01-atomic-negation-rigidity-two-modes .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.neg_ne D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.involutive D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.nonempty_iff_equiv_bool D5/S3/ConceptDynamics/Negation/InvolutiveNegation.imageSet_involutive" title="Atomic Negation Rigidity, Boolean Two-Mode Equivalence, and Subset Involution Lifting"}
In the formal modules `AtomicNegationRigidity` and `InvolutiveNegation`, negation structures on an arbitrary type $X$ satisfy four exact theorems:

1. **Fixed-Point Freeness of Atomic Negation (`neg_ne`)**: For every atomic negation $\mathrm{negation} : \mathrm{AtomicNegation}\,X$ and every state $x \in X$, the negated state is distinct from $x$:
   $$
   \mathrm{negation.neg}(x) \neq x.
   $$
2. **Automatic Involutivity of Atomic Negation (`involutive`)**: Every atomic negation operator is automatically an involution:
   $$
   \forall x \in X, \qquad \mathrm{negation.neg}\bigl(\mathrm{negation.neg}(x)\bigr) = x.
   $$
3. **Boolean Two-Mode Rigidity on Non-Empty Types (`nonempty_iff_equiv_bool`)**: On any non-empty type $[Nonempty\;X]$, an atomic negation structure exists if and only if $X$ is in bijection with the two-element Boolean type $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$:
   $$
   \mathrm{Nonempty}\bigl(\mathrm{AtomicNegation}\,X\bigr) \;\Longleftrightarrow\; \mathrm{Nonempty}\bigl(X \simeq \mathrm{Bool}\bigr).
   $$
4. **Involutivity of the Induced Subset Action (`imageSet_involutive`)**: For any involutive negation $\mathrm{negation} : \mathrm{InvolutiveNegation}\,X$ and any subset $S \subseteq X$, applying the induced subset action twice returns $S$:
   $$
   \mathrm{imageSet}\bigl(\mathrm{negation},\, \mathrm{imageSet}(\mathrm{negation}, S)\bigr) = S.
   $$
:::

::: proof
For item 1 (`AtomicNegation.neg_ne`), instantiating the axiom `other_iff` at $y = \mathrm{neg}(x)$ and feeding the reflexive equality $\mathrm{neg}(x) = \mathrm{neg}(x)$ into the right-to-left implication yields $\mathrm{neg}(x) \neq x$. For item 2 (`AtomicNegation.involutive`), symmetry of inequality gives $x \neq \mathrm{neg}(x)$; applying the left-to-right implication of `other_iff` at base point $\mathrm{neg}(x)$ yields $x = \mathrm{neg}(\mathrm{neg}(x))$. For item 3 (`AtomicNegation.nonempty_iff_equiv_bool`), in the forward direction we pick an anchor $a \in X$ by non-emptiness, send $a \mapsto \mathrm{false}$ and $\mathrm{neg}(a) \mapsto \mathrm{true}$, and use `other_iff` to show that every $x \neq a$ equals $\mathrm{neg}(a)$, establishing $X \simeq \mathrm{Bool}$; in the reverse direction we transport canonical Boolean negation `!` across the equivalence $X \simeq \mathrm{Bool}$. For item 4 (`InvolutiveNegation.imageSet_involutive`), the membership equivalence $x \in \mathrm{imageSet}(\mathrm{neg}, S) \leftrightarrow \mathrm{neg}(x) \in S$ iterated twice reduces immediately via $\mathrm{neg}(\mathrm{neg}(x)) = x$. The full proof is checked by the Lean kernel.
:::

Theorem `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` supplies the formal foundation for "Taiji generates the Two Modes": as soon as an ontology demands that every state have a single determinate opposite exhausting its complement, the state space is forced to carry a fixed-point-free involution and to be isomorphic to the binary Boolean domain $\mathrm{Bool} \cong \mathbb{F}_2 = \{0, 1\}$.

::: {.viz src="taiji-transversal" preset="two" height="500"}
The two-point universe $\Omega = \{0, 1\}$. From the amber base point $0$ the only point different from $0$ is $1$, and the cyan arrow points to it: $\mathrm{neg}(0) = 1$. The dashed arrow goes once more and returns to $0$, so $\mathrm{neg}(\mathrm{neg}(0)) = 0$. The cyan band marks the universe made of these two points.
:::

---

## 1.2 Boolean Involution Observables, Yin-Yang Orbit Transversals, and XOR Parity Invariance

When the *Yijing* hierarchy advances from the Two Modes to the Four Images ($2^2=4$), the Eight Trigrams ($2^3=8$), and the Sixty-Four Hexagrams ($2^6=64$), the carrier $X$ has more than two elements. While a global `AtomicNegation` can no longer exist on three or more points, the state space naturally carries a fixed-point-free **Yin-Yang involution** $J : X \to X$ (such as the bitwise complement or *cuogua* operator $J(x) = x \oplus \mathbf{1}$ that reverses the polarity of every line).

On a general space $(X, J)$, what distinguishes a polarity-sensitive observable (one that reverses between Yin and Yang) from an involution-invariant law? The following theorem establishes the exact set-theoretic and logical criteria.

::: {#thm-xuan-ch01-orbit-transversal-and-xor-invariance .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.propFlip_iff_orbitTransversal D5/S3/ConceptDynamics/InvolutionLogic/InvolutionTransversal.orbitTransversal_iff_preimage_eq_compl D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips" title="Orbit-Transversal Characterization of Flip Observables and XOR Invariance of Paired Flips"}
Let $X$ be a state space and $J : X \to X$ be a state transformation. In the modules `BooleanInvolutionObservables` and `InvolutionTransversal`, the following three theorems hold:

1. **Equivalence of Polarity Flipping and Orbit Transversals (`propFlip_iff_orbitTransversal`)**: A proposition-valued observable $P : X \to \mathrm{Prop}$ flips polarity under $J$ if and only if its truth set $\{x \in X \mid P(x)\}$ is an orbit transversal of $J$:
   $$
   \mathrm{PropFlip}\,J\,P \;\Longleftrightarrow\; \mathrm{OrbitTransversal}\,J\,\{x \in X \mid P(x)\}.
   $$
2. **Preimage-Complement Equation for Orbit Transversals (`orbitTransversal_iff_preimage_eq_compl`)**: A subset $S \subseteq X$ is an orbit transversal of $J$ if and only if its preimage under $J$ equals its set-theoretic complement in $X$:
   $$
   \mathrm{OrbitTransversal}\,J\,S \;\Longleftrightarrow\; J^{-1}(S) = S^c.
   $$
3. **XOR Invariance of Two Polarity-Flipping Observables (`xor_invariant_of_flips`)**: Whenever two observables $P, Q : X \to \mathrm{Prop}$ both flip polarity under $J$ ($\mathrm{PropFlip}\,J\,P$ and $\mathrm{PropFlip}\,J\,Q$), their pointwise exclusive-or $\mathrm{xorObservable}\,P\,Q$ is strictly invariant under $J$:
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropFlip}\,J\,Q \;\Longrightarrow\; \mathrm{PropInvariant}\,J\,(\mathrm{xorObservable}\,P\,Q).
   $$
:::

::: proof
Item 1 (`propFlip_iff_orbitTransversal`) holds by definitional unfolding (`rfl`): the condition $\forall x,\, P(J(x)) \leftrightarrow \neg P(x)$ is identical to $\forall x,\, J(x) \in \{y \mid P(y)\} \leftrightarrow x \notin \{y \mid P(y)\}$. Item 2 (`orbitTransversal_iff_preimage_eq_compl`) applies set extensionality (`Set.ext_iff`) to rewrite the pointwise condition $\forall x,\, J(x) \in S \leftrightarrow x \notin S$ as the set equation $J^{-1}(S) = S^c$. For item 3 (`xor_invariant_of_flips`), unfolding $(\mathrm{xorObservable}\,P\,Q)(J(x)) = \mathrm{Xor}(P(J(x)), Q(J(x)))$ and substituting the two flip hypotheses $P(J(x)) \leftrightarrow \neg P(x)$ and $Q(J(x)) \leftrightarrow \neg Q(x)$ reduces the claim to the propositional tautology `xor_not_not`: $\mathrm{Xor}(\neg P(x), \neg Q(x)) \leftrightarrow \mathrm{Xor}(P(x), Q(x))$. The full proof is checked by the Lean kernel.
:::

Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` clarifies two foundational principles of *Yijing* analysis:

- **Dividing Yin and Yang as Choosing an Orbit Transversal**: On a finite state space of size $2m$ acted on by a fixed-point-free involution $J$, the space partitions into $m$ disjoint two-element Yin-Yang orbits $\{x, J(x)\}$. Items 1 and 2 show that any valid binary polarity predicate $P$ must satisfy $J^{-1}(S) = S^c$, picking **exactly one representative from each two-element orbit** as Yang ($x \in S$) and leaving its partner as Yin ($J(x) \notin S$). Consequently, a system with $m$ Yin-Yang orbits admits exactly $2^m$ distinct polarity-flipping observables.
- **Relative Parity Conservation ("Like Qi Seek Each Other, Unlike Qi Respond")**: Item 3 shows that while individual polarity observables $P$ and $Q$ belong to the odd parity sector (reversing truth value under $J$), their **relative agreement or opposition**---measured by the exclusive-or $P(x) \oplus Q(x)$---belongs to the even parity sector and remains strictly invariant under $J$ because double negation cancels across XOR ($(\neg P) \oplus (\neg Q) \equiv P \oplus Q$).

::: {.viz src="taiji-transversal" preset="square" height="500"}
The involution $J(x) = x \oplus 11$ on the four images. The two dashed lines are the orbits $\{00, 11\}$ and $\{01, 10\}$; the truth set $S_1 = \{10, 11\}$ of the verdict $P_1(x) = (x_1 = 1)$ is ringed in cyan and takes exactly one end of each orbit. The picture shows the moment after $J$: every small token has carried the colour of its starting vertex to the other end of its orbit and now sits under a ring of the opposite colour, which is $J^{-1}(S_1) = S_1^c$.
:::

---

## 1.3 Worked Example: Orbit Transversals and XOR Parity on the Four-Image Space

To see Theorem `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` and Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` in concrete action, we carry out an explicit finite audit on the four-state space of the Four Images (*Sixiang*).

::: {#ex-xuan-ch01-yin-yang-orbits-and-xor-parity .example title="Yin-Yang Orbits, the 2² = 4 Orbit Transversals, and XOR Parity Invariance on the Four-State Space {00, 01, 10, 11} (NUM)"}
Consider the two-line Four-Image state space $X = \mathbb{F}_2^2 = \{00, 01, 10, 11\}$ (Greater Yin $00$, Lesser Yang $01$, Lesser Yin $10$, and Greater Yang $11$) equipped with the bitwise complement involution $J : X \to X$:
$$
J(x_1 x_2) := (x_1 \oplus 1)(x_2 \oplus 1) = x \oplus 11.
$$

1. **Decomposition into Two-Element Yin-Yang Orbits**:
   Evaluating $J$ gives $J(00) = 11$, $J(11) = 00$, $J(01) = 10$, and $J(10) = 01$. Thus $J$ is fixed-point-free and satisfies $J(J(x)) = x$, partitioning $X$ into $m = 2$ two-element orbits:
   $$
   \mathcal{O}_1 = \{00,\, 11\} \quad (\text{Greater Yin}\leftrightarrow\text{Greater Yang}), \qquad \mathcal{O}_2 = \{01,\, 10\} \quad (\text{Lesser Yang}\leftrightarrow\text{Lesser Yin}).
   $$

2. **Explicit Construction of All $2^2 = 4$ Orbit Transversals**:
   By Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]`, a subset $S \subseteq X$ satisfies $J^{-1}(S) = S^c$ if and only if it chooses one state from $\mathcal{O}_1$ and one state from $\mathcal{O}_2$. The $2 \times 2 = 4$ orbit transversals are:
   - $S_{1} = \{10, 11\}$, the truth set of the first-line observable $P_1(x_1 x_2) := (x_1 = 1)$, with complement $S_1^c = \{00, 01\} = J^{-1}(S_1)$;
   - $S_{2} = \{01, 11\}$, the truth set of the second-line observable $P_2(x_1 x_2) := (x_2 = 1)$, with complement $S_2^c = \{00, 10\} = J^{-1}(S_2)$;
   - $S_{3} = \{00, 01\} = S_1^c$, the truth set of the negated first-line observable $\neg P_1$;
   - $S_{4} = \{00, 10\} = S_2^c$, the truth set of the negated second-line observable $\neg P_2$.

3. **State-by-State Verification of XOR Invariance**:
   Take the two polarity-flipping observables $P_1(x) = (x_1 = 1)$ and $P_2(x) = (x_2 = 1)$. Their exclusive-or $Q_{\oplus}(x) := \mathrm{Xor}(P_1(x), P_2(x)) \equiv (x_1 \oplus x_2 = 1)$ tests whether the two lines have opposite polarity. We check all four states before and after applying $J$:

| State $x = x_1 x_2$ | Image $J(x) = x \oplus 11$ | $P_1(x)$ vs. $P_1(J(x))$ | $P_2(x)$ vs. $P_2(J(x))$ | XOR $Q_{\oplus}(x) = P_1(x)\oplus P_2(x)$ | Transformed XOR $Q_{\oplus}(J(x))$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$00$ (Greater Yin)** | $11$ (Greater Yang) | $0 \xrightarrow{J} 1$ (flips) | $0 \xrightarrow{J} 1$ (flips) | $0 \oplus 0 = \mathbf{0}$ (like polarity) | $1 \oplus 1 = \mathbf{0}$ (invariant ✓) |
| **$01$ (Lesser Yang)** | $10$ (Lesser Yin) | $0 \xrightarrow{J} 1$ (flips) | $1 \xrightarrow{J} 0$ (flips) | $0 \oplus 1 = \mathbf{1}$ (unlike polarity) | $1 \oplus 0 = \mathbf{1}$ (invariant ✓) |
| **$10$ (Lesser Yin)** | $01$ (Lesser Yang) | $1 \xrightarrow{J} 0$ (flips) | $0 \xrightarrow{J} 1$ (flips) | $1 \oplus 0 = \mathbf{1}$ (unlike polarity) | $0 \oplus 1 = \mathbf{1}$ (invariant ✓) |
| **$11$ (Greater Yang)** | $00$ (Greater Yin) | $1 \xrightarrow{J} 0$ (flips) | $1 \xrightarrow{J} 0$ (flips) | $1 \oplus 1 = \mathbf{0}$ (like polarity) | $0 \oplus 0 = \mathbf{0}$ (invariant ✓) |

While $P_1$ and $P_2$ each flip on every state, their exclusive-or $Q_{\oplus} = P_1 \oplus P_2$ takes the constant value $0$ across orbit $\mathcal{O}_1 = \{00, 11\}$ and the constant value $1$ across orbit $\mathcal{O}_2 = \{01, 10\}$, confirming Item 3 of Theorem `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]`.
:::

::: {.viz src="taiji-transversal" preset="xor" height="500"}
The same four images with the verdict $Q_{\oplus}(x) = (x_1 \oplus x_2 = 1)$. Its truth set $\{01, 10\}$ is one whole orbit and the other orbit $\{00, 11\}$ lies entirely outside, so after $J$ every token still sits under a ring of its own colour: the XOR of two flipping verdicts is invariant under $J$, row by row as in the table above.
:::

---

## 1.4 Structural Correspondence Table: Classical Taiji-Liangyi Categories and Formal Involution Logic

We summarize the structural mapping established in this chapter together with its formal evidence anchors:

| No. | Classical *Yijing* & *Xuanxue* Category | Discrete Involution-Logic & Set-Theoretic Object | Core Formal Proposition or Algebraic Equation | Lean 4 Frozen Theorem or Verification Anchor | Epistemic Tier |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **Taiji Generates the Two Modes (Unique Opposition)** | Atomic negation structure `AtomicNegation X` on a non-empty type | $(\forall x,y,\, y\neq x \leftrightarrow y=\neg x) \Longrightarrow X \simeq \mathrm{Bool}$ | `AtomicNegationRigidity.nonempty_iff_equiv_bool` | `LEAN ✓` + `MODEL` |
| **2** | **Mutual Reversal Without Self-Sameness** | Fixed-point freeness and involutivity of atomic and subset negation | $\neg x \neq x$, $\neg(\neg x) = x$, $\mathrm{imageSet}^2(S) = S$ | `AtomicNegationRigidity.neg_ne`, `involutive`, `imageSet_involutive` | `LEAN ✓` + `MODEL` |
| **3** | **Dividing Yin and Yang (Polarity Orientation)** | Polarity-flipping observable `PropFlip` and orbit transversal `OrbitTransversal` | $P(J(x)) \leftrightarrow \neg P(x) \Longleftrightarrow J^{-1}(S_P) = S_P^c$ | `propFlip_iff_orbitTransversal`, `orbitTransversal_iff_preimage_eq_compl` | `LEAN ✓` + `MODEL` |
| **4** | **Like Qi Seek Each Other, Unlike Qi Respond** | Pointwise exclusive-or `xorObservable` of two polarity-flipping observables | $\mathrm{PropFlip}\,J\,P \wedge \mathrm{PropFlip}\,J\,Q \Longrightarrow \mathrm{PropInvariant}\,J\,(P\oplus Q)$ | `BooleanInvolutionObservables.xor_invariant_of_flips` | `LEAN ✓` + `NUM` + `MODEL` |

Each row of the table can be worked through in the full lab below: the two-modes scene adds points to the universe one at a time and shows the unique opposite disappearing when the third point arrives; the orbits scene switches between the two modes, the four images and the trigrams and changes the verdict, checking orbit by orbit whether its truth set is a transversal; the descent scene reads the trigrams through two lines and shows whether the involution survives on the readout.

::: {.viz src="taiji-transversal" height="500"}
The full Taiji transversal lab. The three scenes share one timeline, and the experiment cards on the left are the pictures cited in this chapter and in Sections 1.1 and 1.2; every number on the page comes from enumerating finite sets and is only a numerical demonstration, while the theorems rest on the frozen declarations listed on the right.
:::

::: {#rem-xuan-ch01-xici-wangbi-and-leibniz-binary .remark title="Historical Note: Wang Bi's Ontology of Polarity, Shao Yong's Binary Splitting, and Modern Involution Algebra"}
In his *Zhouyi Lueli* (*General Principles of the Zhouyi*), Wang Bi argued that the multiplicity of hexagram lines is governed by a minimal principle of polar opposition ("that which governs the many is the supremely few"). Eight centuries later, the Song philosopher Shao Yong formulated the recursive "one divides into two" (*yi fen wei er*) scheme in the *Huangji Jingshi*, whose diagram was sent by Joachim Bouvet to Gottfried Wilhelm Leibniz in 1701 and inspired Leibniz's 1703 paper on binary arithmetic (*Explication de l'Arithmetique Binaire*). Formal involution logic reveals the algebraic layer underneath binary numerals: `AtomicNegationRigidity` explains why a universe closed under unique point-complementation is necessarily isomorphic to $\mathrm{Bool}$, while `BooleanInvolutionObservables` explains how a global Yin-Yang involution splits observables on higher-dimensional product spaces into odd (flipping) and even (XOR-invariant) parity sectors. In Chapter 2, we ascend this binary tower to the three-line trigrams $\mathbb{F}_2^3$ and the six-line hexagram hypercube $\mathbb{F}_2^6$.
:::

---

## 1.5 Subchapter Roadmap and Formal Extensions

Building on the foundational framework of this chapter, the following two subchapters develop the complete formal theory and explicit finite audits of Two-Mode cardinality locking and Yin-Yang orbit transversals:

- **[1.1 Taiji Generates Two Modes: Atomic Negation Rigidity, Fixed-Point-Free Boolean Involutions, and Polarity Uniqueness](ch01-s01-atomic-negation-rigidity-and-boolean-involutions.md)**: Connects Wang Bi's *Zhouyi Lueli* and Zhou Dunyi's *Taijitu Shuo* to the singleton-complement identity, the finite cardinality-two theorem $\mathrm{Fintype.card}\;X = 2$, and the two-point universe criterion (Theorem `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]`), and proves the three-point obstruction to singleton complementation, the fixed-point freeness of `boolFlip`, and the relative negation domain-expansion formula (Theorem `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`).
- **[1.2 One Yin and One Yang Called Dao: Involution Orbit Decomposition, Quotient Transversals, and Complementary Observables](ch01-s02-yin-yang-orbit-transversals-and-complementary-observables.md)**: Establishes the disjoint-union partition criterion $X = S \sqcup \mathrm{imageSet}(N, S)$ for orbit transversals, the bijective correspondence between Bool-valued negating readouts and true-support transversals, and the pointwise orbit dichotomy (Theorem `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]`), followed by the $\mathbb{Z}_2$-graded parity multiplication rules and the surjective readout descent criteria (Theorem `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`), demonstrating that the *Shuogua* Father-Mother-Sons-Daughters classification is the $S_3$-symmetric orbit transversal on $\mathbb{F}_2^3$ cut out by the linear parity functional.
