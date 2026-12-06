# 1.1 Taiji Generates Two Modes: Atomic Negation Rigidity, Fixed-Point-Free Boolean Involutions, and Polarity Uniqueness

The *Great Commentary* (*Xici Shang*) of the *Zhouyi* states the foundational generative principle of classical Chinese cosmology: "Therefore in change there is Taiji; this generates the Two Modes (*Liangyi*); the Two Modes generate the Four Images; the Four Images generate the Eight Trigrams." In the Wei-Jin *Xuanxue* tradition, Wang Bi (*Zhouyi Lueli*, "Ming Tuan") observed that "the many cannot govern the many; that which governs the many is the supremely few," and argued in the *Laozi Zhilue* that the unconditioned ground (*wu* or Taiji) never stands as one determinate object among others, whereas every determinate manifestation (*you*) arises through mutual polar opposition. In the Northern Song dynasty, Zhou Dunyi's *Taijitu Shuo* (*Explanation of the Diagram of the Supreme Ultimate*) gave this principle its canonical formulation: "Taiji moves and generates Yang; when movement reaches its limit, it becomes still; in stillness it generates Yin; when stillness reaches its limit, it returns to movement. One movement and one stillness are each other's root; dividing into Yin and Yang, the Two Modes are established."

From the standpoint of modern formal logic and discrete algebra, Wang Bi and Zhou Dunyi point to a deep problem of **cardinality rigidity**: when determinate distinction first emerges from undifferentiated unity, why must the fundamental stable layer of polarity have cardinality two ($|X| = 2$) rather than three, four, or infinity? On an abstract state space $X$ where neither the number $2$ nor the Boolean type $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ has been presupposed, what purely qualitative axiom of negation forces the carrier to collapse uniquely into a two-element polar system?

Building on the overview in Chapter 1, this section develops the internal algebraic machinery of five formal modules---`AtomicNegationRigidity`, `SingletonRelativeComplementCriterion`, `InvolutiveNegation`, `BooleanFlipNoFixedPoint`, and `RelativeNegation`---and proves that demanding a unique distinct opposite for every state locks the cardinality of a non-empty universe to $2$ while algebraically excluding any third distinct state.

---

## 1.1.1 The Singleton Relative Complement Axiom and Atomic Negation

In general set theory, given an ambient domain $\Omega \subseteq X$ and a state $t \in \Omega$, the set of all states in $\Omega$ distinct from $t$ is the relative complement
$$
\Omega \setminus \{t\} = \{y \in \Omega \mid y \neq t\}.
$$
In ordinary multi-state systems, "not-$t$" is a diffuse set containing several heterogeneous alternatives: among the four seasons, "not-spring" contains summer, autumn, and winter; among the Five Phases, "not-Wood" contains Fire, Earth, Metal, and Water. By contrast, the primordial division of the Two Modes (movement and stillness, firmness and yielding, Yin and Yang) is defined by **exhaustive binary opposition without a third option**: negating a state $t$ not only excludes $t$ itself, but points uniquely and determinately to its opposite pole $s = \mathrm{neg}(t)$.

To formalize exhaustive binary opposition without circularly assuming cardinality two, we align the pointwise biconditional $y \neq x \leftrightarrow y = \mathrm{neg}(x)$ with set-theoretic singleton complementation in Lean 4.

::: {#def-xuan-ch01-s01-atomic-negation-and-singleton-complement .definition title="Singleton-Complementing Negation, Relative Negation, and Boolean Polarity Flip"}
Let $X$ be an arbitrary state type. We define four core structures and operations in the formal library:

1. **Atomic Negation and Singleton Complementation (`AtomicNegation` and `SingletonComplementing`)**: An operator $\mathrm{neg} : X \to X$ forms an atomic negation if for all $x, y \in X$,
   $$
   y \neq x \;\Longleftrightarrow\; y = \mathrm{neg}(x);
   $$
   equivalently, $\mathrm{neg} : X \to X$ is **singleton-complementing** (`SingletonComplementing neg`) if for every state $x \in X$, the singleton $\{\mathrm{neg}(x)\}$ equals the set-theoretic complement of $\{x\}$ in $X$:
   $$
   \forall x \in X, \qquad \{\mathrm{neg}(x)\} = \{x\}^c.
   $$
2. **Domain-Relative Negation (`relativeNegation`)**: Given an ambient domain $\Omega \subseteq X$ and a proposition subset $A \subseteq X$, the **relative negation** of $A$ within $\Omega$ is the set difference
   $$
   \mathrm{relativeNegation}(\Omega, A) := \Omega \setminus A = \{x \in \Omega \mid x \notin A\}.
   $$
3. **Finite Two-Mode Cardinality (`Fintype.card X`)**: When $X$ carries a finite-type instance `[Fintype X]`, its total number of states is denoted by $\mathrm{Fintype.card}\;X \in \mathbb{N}$.
4. **Canonical Boolean Polarity Flip (`boolFlip`)**: On the two-element Boolean type $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$, the polarity flip operator is $\mathrm{boolFlip}(b) := !b$ (mapping $\mathrm{false} \mapsto \mathrm{true}$ and $\mathrm{true} \mapsto \mathrm{false}$).
:::

Definition `[@def-xuan-ch01-s01-atomic-negation-and-singleton-complement]` distills the classical formula "when movement reaches its limit it becomes still; when stillness reaches its limit it returns to movement" into the exact set equation $\{\mathrm{neg}(x)\} = \{x\}^c$: at the level of the Two Modes, negation is a deterministic transition from a singleton $\{x\}$ to its unique complementary singleton $\{\mathrm{neg}(x)\}$.

---

## 1.1.2 Two-Mode Cardinality Locking and the Singleton Relative Complement Criterion

In Theorem `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` of Chapter 1, we saw that an atomic negation is automatically fixed-point-free ($\mathrm{neg}(x) \neq x$), automatically involutive ($\mathrm{neg}(\mathrm{neg}(x)) = x$), and places any non-empty carrier $X$ in bijection with $\mathrm{Bool}$. We now establish how this structure locks the numerical cardinality $\mathrm{Fintype.card}\;X = 2$ and characterizes two-point universes inside any ambient space.

::: {#thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.card_eq_two D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.compl_singleton_eq_singleton D5/S3/ConceptDynamics/InvolutionLogic/SingletonRelativeComplementCriterion.singleton_relative_complement_iff_two_point_universe" title="Singleton-Complement Identity, Cardinality-Two Locking, and the Two-Point Universe Criterion"}
In the formal modules `AtomicNegationRigidity` and `SingletonRelativeComplementCriterion`, the following three theorems hold:

1. **Singleton-Complement Identity for Atomic Negation (`compl_singleton_eq_singleton`)**: For every atomic negation $\mathrm{negation} : \mathrm{AtomicNegation}\,X$ and every state $x \in X$, the complement of the singleton $\{x\}$ is the singleton of its negated state:
   $$
   \{x\}^c = \{\mathrm{negation.neg}(x)\}.
   $$
2. **Cardinality-Two Locking on Finite Non-Empty Types (`card_eq_two`)**: If a finite non-empty state space $X$ (with `[Fintype X]` and `[Nonempty X]`) admits an atomic negation $\mathrm{negation} : \mathrm{AtomicNegation}\,X$, then its cardinality is exactly $2$:
   $$
   \mathrm{Fintype.card}\;X = 2.
   $$
3. **Singleton Relative Complement Criterion for Two-Point Universes (`singleton_relative_complement_iff_two_point_universe`)**: For any ambient subset $\Omega \subseteq X$ and any base state $t \in \Omega$, the relative complement $\Omega \setminus \{t\}$ collapses to a distinct singleton $\{s\}$ (with $s \in \Omega$ and $s \neq t$) if and only if the entire universe $\Omega$ is the two-element set $\{t, s\}$:
   $$
   \bigl(\exists s \in \Omega,\; s \neq t \;\wedge\; \Omega \setminus \{t\} = \{s\}\bigr) \;\Longleftrightarrow\; \bigl(\exists s \in \Omega,\; s \neq t \;\wedge\; \Omega = \{t, s\}\bigr).
   $$
:::

::: proof
For clause (1) (`AtomicNegation.compl_singleton_eq_singleton`), set extensionality on $y \in X$ gives $y \in \{x\}^c \leftrightarrow y \neq x$, which by the atomic negation axiom `other_iff` is equivalent to $y = \mathrm{negation.neg}(x) \leftrightarrow y \in \{\mathrm{negation.neg}(x)\}$. For clause (2) (`AtomicNegation.card_eq_two`), `equivBool negation` constructs an explicit equivalence $X \simeq \mathrm{Bool}$, and `Fintype.card_congr` rewrites $\mathrm{Fintype.card}\;X$ to $\mathrm{Fintype.card}\;\mathrm{Bool} = 2$. For clause (3) (`singleton_relative_complement_iff_two_point_universe`), in the forward direction suppose $\Omega \setminus \{t\} = \{s\}$ with $s \in \Omega$ and $s \neq t$; by the law of excluded middle, any $x \in \Omega$ satisfies either $x = t$ or $x \neq t$, and in the latter case $x \in \Omega \setminus \{t\} = \{s\}$ so $x = s$, proving $\Omega = \{t, s\}$. In the reverse direction, when $\Omega = \{t, s\}$ with $s \neq t$, removing $\{t\}$ from $\{t, s\}$ leaves $\{s\}$. The full proof is checked by the Lean kernel.
:::

Theorem `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]`, clause (3) provides an exact ontological criterion: no matter how large the background type $X$ may be, as soon as a closed domain $\Omega \subseteq X$ contains a state $t \in \Omega$ whose relative complement $\Omega \setminus \{t\}$ is a single opposite pole $\{s\}$, the domain $\Omega$ must be the two-point universe $\{t, s\}$.

---

## 1.1.3 The Three-Point Obstruction Theorem, Fixed-Point-Free Boolean Flip, and Domain Expansion

What happens if we attempt to introduce a third distinct state $z$ into a flat state space while retaining singleton complementation? And how does relative negation behave when an existing two-element universe $\Omega_{\mathrm{old}}$ is expanded into a larger universe $\Omega_{\mathrm{new}}$?

The next theorem establishes both the three-point impossibility barrier and the exact domain-expansion formula.

::: {#thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip .theorem lean="D5/S3/ConceptDynamics/Negation/InvolutiveNegation.no_singletonComplementing_of_three_distinct D5/S3/ConceptDynamics/GovernanceFixedPoint/BooleanFlipNoFixedPoint.bool_flip_has_no_fixed_point D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion" title="Three-Point Obstruction to Singleton Complementation, Fixed-Point Freeness of Boolean Flip, and Relative Negation Expansion"}
In the formal modules `InvolutiveNegation`, `BooleanFlipNoFixedPoint`, and `RelativeNegation`, the following three theorems hold:

1. **Three-Point Impossibility Obstruction to Singleton Complementation (`no_singletonComplementing_of_three_distinct`)**: If a state space $X$ contains three pairwise distinct states $x, y, z \in X$ ($x \neq y$, $y \neq z$, and $x \neq z$), then no operator $\mathrm{neg} : X \to X$ can satisfy singleton complementation:
   $$
   (x \neq y \;\wedge\; y \neq z \;\wedge\; x \neq z) \;\Longrightarrow\; \neg\,\exists\,\mathrm{neg} : X \to X,\; \mathrm{SingletonComplementing}\;\mathrm{neg}.
   $$
2. **Global Fixed-Point Freeness of the Canonical Boolean Flip (`bool_flip_has_no_fixed_point`)**: On the two-mode carrier $\mathrm{Bool}$, the polarity flip operator $\mathrm{boolFlip}$ has no fixed point:
   $$
   \neg\,\exists\,\mathrm{status} : \mathrm{Bool},\; \mathrm{status} = \mathrm{boolFlip}(\mathrm{status}).
   $$
3. **Relative Negation Expansion under Domain Enlargement (`relative_complement_expansion`)**: Whenever a proposition subset satisfies $P \subseteq \Omega_{\mathrm{old}}$ and the old universe lies inside a larger universe $\Omega_{\mathrm{old}} \subseteq \Omega_{\mathrm{new}} \subseteq X$, the relative negation of $P$ in $\Omega_{\mathrm{new}}$ equals its old relative negation union the newly added region $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$:
   $$
   \mathrm{relativeNegation}(\Omega_{\mathrm{new}}, P) = \mathrm{relativeNegation}(\Omega_{\mathrm{old}}, P) \cup (\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}).
   $$
:::

::: proof
For clause (1) (`no_singletonComplementing_of_three_distinct`), suppose for contradiction that $\mathrm{neg} : X \to X$ satisfies $\{\mathrm{neg}(u)\} = \{u\}^c$ for all $u \in X$. At base point $x$, $y \neq x$ implies $y \in \{x\}^c = \{\mathrm{neg}(x)\}$ and hence $y = \mathrm{neg}(x)$; likewise $z \neq x$ implies $z \in \{x\}^c = \{\mathrm{neg}(x)\}$ and hence $z = \mathrm{neg}(x)$. Combining the two equalities gives $y = \mathrm{neg}(x) = z$, contradicting $y \neq z$. For clause (2) (`bool_flip_has_no_fixed_point`), case analysis on $\mathrm{status} \in \{\mathrm{false}, \mathrm{true}\}$ checks that $\mathrm{boolFlip}(\mathrm{false}) = \mathrm{true} \neq \mathrm{false}$ and $\mathrm{boolFlip}(\mathrm{true}) = \mathrm{false} \neq \mathrm{true}$. For clause (3) (`relative_complement_expansion`), because $P \subseteq \Omega_{\mathrm{old}} \subseteq \Omega_{\mathrm{new}}$, no element of $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$ can belong to $P$, so set extensionality yields $(\Omega_{\mathrm{old}} \setminus P) \cup (\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}) = \Omega_{\mathrm{new}} \setminus P$. The full proof is checked by the Lean kernel.
:::

Clauses (1) and (3) of Theorem `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]` explain why the *Yijing* must generate higher complexity through powers of two rather than by adding a third or fourth unstructured element to a flat set:

- By clause (3), enlarging a two-element universe $\Omega_{\mathrm{old}} = \{0, 1\}$ by any non-empty exterior $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$ immediately adjoins that exterior to the relative complement of $\{0\}$, destroying singleton complementation;
- By clause (1), no flat set of three or more elements can support a global singleton-complementing negation. Consequently, to build larger state spaces while preserving exact binary opposition on every degree of freedom, the system must take **Cartesian products of binary factors** $\mathrm{Bool}^n \cong \mathbb{F}_2^n$, where each line coordinate independently carries its own two-mode atomic negation. This is the algebraic necessity behind the progression $2^1 \to 2^2 \to 2^3 \to 2^6$ from the Two Modes to the Four Images, Eight Trigrams, and Sixty-Four Hexagrams.

Clause (2) only says that one flip never stays in place. If the exchange of Yin and Yang is read as a step-by-step evolution, we also want to know how many steps it takes to come back: two steps always suffice, and no shorter return is possible.

::: {#thm-xuan-ch01-s01-boolean-flip-minimal-period-two .theorem lean="D5/S1/Dynamics/PeriodicOrbits/BooleanReversal.boolean_reversal_has_minimal_period_two" title="Exact Minimal Period Two of Boolean Flip Dynamics"}
For every Boolean state $\mathrm{state} \in \mathrm{Bool}$, the minimal positive period of Boolean negation $\mathrm{Bool.not}$ at that point is exactly $2$:

$$
\operatorname{Function.minimalPeriod}(\mathrm{Bool.not},\, \mathrm{state}) = 2.
$$
:::

::: proof
Checking $\mathrm{state} \in \{\mathrm{false}, \mathrm{true}\}$ one by one gives $\mathrm{Bool.not}^{[2]}(\mathrm{state}) = \mathrm{state}$, so the point is $2$-periodic and its minimal period is positive. If the minimal period were $1$, the point would be a fixed point of $\mathrm{Bool.not}$, contradicting $\mathrm{Bool.not}(b) \neq b$. A positive minimal period that divides $2$ and is not $1$ must equal $2$. The full proof is checked by the Lean kernel.
:::

---

## 1.1.4 Worked Example: Two-Point versus Three-Point Complements and Polarity Uniqueness

We now verify the formulas of Theorems `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]` and `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]` by explicit finite calculation.

::: {#ex-xuan-ch01-s01-two-point-vs-three-point-complement-audit .example title="Relative Complements, Three-Point Collision, and Endomorphism Census on Ω₂ = {0, 1} vs. Ω₃ = {0, 1, 2} (NUM)"}
Let the ambient symbol set be $X = \{0, 1, 2\}$, and compare the two-mode domain $\Omega_2 = \{0, 1\}$ with the expanded three-state domain $\Omega_3 = \{0, 1, 2\}$:

1. **Closed Singleton Complementation on the Two-Mode Domain $\Omega_2 = \{0, 1\}$**:
   Evaluating the relative negations $\mathrm{relativeNegation}(\Omega_2, \{x\}) = \Omega_2 \setminus \{x\}$ yields
   $$
   \Omega_2 \setminus \{0\} = \{1\}, \qquad \Omega_2 \setminus \{1\} = \{0\}.
   $$
   Every singleton complement is a unique distinct singleton. Setting $\mathrm{neg}(0) = 1$ and $\mathrm{neg}(1) = 0$ satisfies $\mathrm{neg}(x) \neq x$ and $\mathrm{neg}(\mathrm{neg}(x)) = x$ for all $x \in \Omega_2$, confirming Theorem `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]`.

2. **Domain Expansion and Three-Point Collision on $\Omega_3 = \{0, 1, 2\}$**:
   Take $P = \{0\} \subseteq \Omega_2 \subseteq \Omega_3$. By Theorem `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`, clause (3), the relative negation expands as
   $$
   \mathrm{relativeNegation}(\Omega_3, \{0\}) = \mathrm{relativeNegation}(\Omega_2, \{0\}) \cup (\Omega_3 \setminus \Omega_2) = \{1\} \cup \{2\} = \{1, 2\}.
   $$
   The complement of $\{0\}$ in $\Omega_3$ now has cardinality $|\{1, 2\}| = 2 \neq 1$. If a putative operator $\mathrm{neg} : \Omega_3 \to \Omega_3$ satisfied $\{\mathrm{neg}(0)\} = \Omega_3 \setminus \{0\} = \{1, 2\}$, then both $1 \in \{1, 2\}$ and $2 \in \{1, 2\}$ would have to equal $\mathrm{neg}(0)$, forcing the collision
   $$
   1 = \mathrm{neg}(0) = 2 \quad (\text{contradiction!}),
   $$
   which illustrates the exact proof mechanism of Theorem `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`, clause (1).

3. **Complete Census of Self-Maps on $\Omega_2 = \{0, 1\}$**:
   Examining all $2^2 = 4$ self-maps $f : \{0, 1\} \to \{0, 1\}$ shows that polarity reversal is unique:

| Self-Map $f : \{0,1\} \to \{0,1\}$ | $f(0)$ | $f(1)$ | Involutive ($f^2 = \mathrm{id}$)? | Fixed-Point-Free ($\forall x,\, f(x)\neq x$)? | Admits `AtomicNegation`? |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $f_{\mathrm{const},0}$ (constant Yin) | $0$ | $0$ | No ($f^2(1)=0\neq 1$) | No ($f(0)=0$) | No |
| $f_{\mathrm{const},1}$ (constant Yang) | $1$ | $1$ | No ($f^2(0)=1\neq 0$) | No ($f(1)=1$) | No |
| $\mathrm{id}$ (identity map) | $0$ | $1$ | Yes ($\mathrm{id}^2 = \mathrm{id}$) | No ($0,1$ are both fixed) | No |
| $\mathrm{boolFlip}$ (Yin-Yang reversal) | $1$ | $0$ | **Yes** ($\mathrm{boolFlip}^2 = \mathrm{id}$) | **Yes** (no fixed points) | **Yes (unique solution ✓)** |

Among all self-maps on a two-point space, $\mathrm{boolFlip}$ is the unique fixed-point-free involution and the unique atomic negation.
:::

::: {#rem-xuan-ch01-s01-zhoudunyi-taijitushuo-and-polarity-uniqueness .remark title="Philosophical Note: Zhou Dunyi's 'Movement and Stillness Are Each Other's Root' and Polarity Uniqueness"}
In the *Taijitu Shuo*, Zhou Dunyi wrote: "Taiji moves and generates Yang; when movement reaches its limit, it becomes still; in stillness it generates Yin; when stillness reaches its limit, it returns to movement. One movement and one stillness are each other's root; dividing into Yin and Yang, the Two Modes are established." Zhu Xi's commentary (*Taijitu Shuo Jie*) adds that movement and stillness have no fixed beginning, each serving in turn as host and guest. Our formal theorems make three structural layers of this classical argument completely explicit:

1. **"Moving Generates Yang, Stillness Generates Yin" and Fixed-Point Freeness (`neg_ne`, `bool_flip_has_no_fixed_point`)**: Within the manifest binary carrier $\mathrm{Bool}$, no state can remain neutral or self-negating ($\neg\exists b \in \mathrm{Bool},\, b = !b$); every manifest state is committed to one pole or its opposite.
2. **"Reaching Its Limit It Reverses; Each Is the Other's Root" and Automatic Involutivity (`involutive`)**: The negation of Yang is Yin and the negation of Yin returns to Yang ($\mathrm{neg}(\mathrm{neg}(x)) = x$). The Two Modes are not two independent substances, but the two mutually generating vertices of a single closed involution. By [@thm-xuan-ch01-s01-boolean-flip-minimal-period-two], the shortest return of this alternation takes exactly two beats.
3. **"Dividing into Yin and Yang, the Two Modes Are Established" and Cardinality-Two Rigidity (`card_eq_two`, `no_singletonComplementing_of_three_distinct`)**: Because only a two-point set $\{t, s\}$ satisfies $\Omega \setminus \{t\} = \{s\}$, the duality of the Two Modes is not an arbitrary empirical convention, but the unique finite cardinality compatible with singleton relative complementation.
:::
