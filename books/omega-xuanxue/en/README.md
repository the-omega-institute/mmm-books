# Preface

Classical Chinese metaphysics (*Xuanxue*) and the image-number (*xiangshu*) tradition of the *Yijing*---spanning the generative sequence "In change there is Taiji, which generates the Two Modes; the Two Modes generate the Four Images; the Four Images generate the Eight Trigrams" from the *Great Commentary* (*Xici Zhuan*), the Wei-Jin philosophical commentaries of Wang Bi and Han Kangbo on non-being (*wu*) and Yin-Yang polarity, Shao Yong's Song-dynasty binary ordering of the sixty-four hexagrams in the *Huangji Jingshi*, the Five Phases (*Wuxing*) generation and overcoming cycles of the *Hongfan* and Dong Zhongshu's *Chunqiu Fanlu*, the sexagenary calendar of Heavenly Stems and Earthly Branches (*Ganzhi*), the Nine Palaces and Lo Shu magic square (*Jiugong Luoshu*), and the classical ethical tension between knowing fate (*zhiming*) and establishing one's agency (*liming*)---constitute one of the longest-running symbolic and combinatorial traditions in intellectual history.

In modern scholarship, however, this tradition has often been trapped between two unsatisfactory extremes. Popular divination literature frequently inflates classical symbolic rules into unfalsifiable supernatural fatalism or dresses them in borrowed terminology from modern relativity and quantum physics. Conversely, purely philological treatments often dismiss the image-number schemas as mere literary rhetoric, overlooking the genuine finite combinatorics, cyclic group theory, and modular residue arithmetic that govern how those schemas actually operate.

This monograph, *Yin-Yang Involution, the Yijing Hypercube, Sexagenary Residues, and Fate versus Agency: A Lean 4 Formalized Monograph on Classical Chinese Metaphysics and Symbolic Algebra*, pursues a rigorous third path: **mathematical demystification and discrete algebraic reconstruction**. Stripping away both supernatural fortune-telling claims and speculative physics analogies, we reconstruct the core operational rules of classical *Xuanxue* and *Yijing* image-number systems as concrete discrete structures---involutions, Boolean hypercubes, cyclic groups, Chinese Remainder rings, affine grid symmetries, and finite-horizon decision models---every mathematical theorem of which is mechanically verified in the Lean 4 theorem prover.

The film follows the six chapters in order. Each chapter gets one central result and a small example you can check by hand: two poles and the four images, the line-change shells of the hexagrams, the doubling conjugacy of the Five Phases, the sexagenary cycle and the Chinese Remainder Theorem, the Lo Shu in base three, and opposite optimal actions under one forecast.

::: {.film src="from-taiji-to-agency"}
Animation: six chapters, six checks. Seven Lean theorems and six hand-checkable examples; every match between a traditional symbol and a structure is a model interpretation, never a forecast.
:::

---

## 0.1 From Image-Number Schemas to Discrete Algebra and Rational Agency: Six Formal Reconstructions

Across the three volumes of this book, six foundational pillars of classical Chinese metaphysics and symbolic calculation are placed in precise structural correspondence with six discrete mathematical and decision-theoretic models:

1. **Taiji, the Two Modes, and Fixed-Point-Free Involution Logic**:
   - **Classical Source**: The *Xici Zhuan* states that Taiji generates the Two Modes (*Liangyi*) and that "one Yin and one Yang is called the Dao," while Wang Bi analyzes polarity as mutual opposition grounded in non-being (*wu*).
   - **Formal Reconstruction**: If a negation operator on a non-empty state space assigns to every state a unique distinct opposite (`AtomicNegation`, where $y \neq x \leftrightarrow y = \neg x$), then the operator is automatically fixed-point-free ($\neg x \neq x$), automatically involutive ($\neg(\neg x) = x$), and forces an exact bijection between the state space and the two-element Boolean type ($X \simeq \mathrm{Bool}$).
   - **Observable Parity Law**: On a general state space equipped with a Yin-Yang involution $J : X \to X$, a proposition flips polarity under $J$ if and only if its truth set is an **orbit transversal** selecting exactly one representative from each two-element Yin-Yang orbit, while the exclusive-or ($\mathrm{XOR}$) of any two polarity-flipping observables is strictly invariant under $J$.

2. **Four Images, Eight Trigrams, Sixty-Four Hexagrams, and the Boolean Hypercube $\mathbb{F}_2^6$**:
   - **Classical Source**: Shao Yong's "method of doubling" (*jia yibei fa*), which builds the binary tower $1 \to 2 \to 4 \to 8 \to 64$, together with Jing Fang's Eight Palaces and the *Xugua* inversion/complement pairing law.
   - **Formal Reconstruction**: The Eight Trigrams (*Bagua*) form $\mathbb{F}_2^3$, and the Sixty-Four Hexagrams (*Liushisi Gua*) form the six-dimensional Boolean hypercube $\mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$. Line changes (*bianyao*) stratify the hypercube relative to any reference hexagram into the Pascal Hamming shells $\binom{6}{k} = (1, 6, 15, 20, 15, 6, 1)$; complement hexagrams (*cuogua*) apply the all-ones bitwise XOR mask $x \oplus 111111$; inverted hexagrams (*zonggua*) reverse the bit order; and nuclear hexagrams (*hugua*) project onto the inner four lines $(x_2,x_3,x_4,x_3,x_4,x_5)$.
   - **Involution Rigidity and XOR Triangles**: Permutation orbit dynamics proves that an operation's same-cycle orbit relation uniquely determines the operation itself if and only if the operation is an involution ($T^2 = \mathrm{id}$), explaining the structural rigidity of *cuogua* and *zonggua* pairings, while the Boolean XOR difference-triangle right-edge map satisfies the exact period-three reversibility identity $R^3 = \mathrm{id}$ and characterizes powers of two via its unit right-edge value.

3. **Five Phases Generation-Overcoming and Automorphism Conjugacy in $\mathbb{Z}_5$**:
   - **Classical Source**: The Five Phases (*Wuxing*: Wood, Fire, Earth, Metal, Water) of the *Shangshu Hongfan* and the closed cycles of Mutual Generation (*xiangsheng*) and Mutual Overcoming (*xiangke*) in Dong Zhongshu's *Chunqiu Fanlu*.
   - **Formal Reconstruction**: Encoding Wood, Fire, Earth, Metal, and Water in generation order as the cyclic group $\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}$, **Mutual Generation** is the unit translation $g(x) = x + 1 \pmod 5$ and **Mutual Overcoming** is the step-two translation $k(x) = x + 2 = g^2(x) \pmod 5$.
   - **Dual Hamiltonian Decomposition and Conjugacy**: Together $g$ and $k$ decompose the $\binom{5}{2} = 10$ edges of the complete graph $K_5$ into two edge-disjoint Hamiltonian 5-cycles (the outer pentagon and the inner pentagram). Furthermore, the order-four multiplicative automorphism $A(x) = 2x \pmod 5 \in \mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{F}_5^\times \cong \mathbb{Z}_4$ (with inverse $A^{-1}(x) = 3x \pmod 5$) conjugates the generation cycle directly into the overcoming cycle: $A \circ g \circ A^{-1} = k$.

4. **Heavenly Stems, Earthly Branches, the Sexagenary Calendar, and Chinese Remainder Coding**:
   - **Classical Source**: The sexagenary cycle (*liushi jiazi*) pairing the ten Heavenly Stems (*Tiangan*) with the twelve Earthly Branches (*Dizhi*).
   - **Formal Reconstruction**: The simultaneous advance of the ten Heavenly Stems ($\mathbb{Z}_{10}$) and twelve Earthly Branches ($\mathbb{Z}_{12}$) via $t \mapsto (t \bmod 10, t \bmod 12)$ does not fill the 120-element direct product $\mathbb{Z}_{10} \times \mathbb{Z}_{12}$, but is confined to the index-two parity-compatible subgroup $a \equiv b \pmod 2$ (Yang stems with Yang branches, Yin stems with Yin branches).
   - **Period Theorem and Erasure Recovery**: By the skew-product minimal period theorem, its exact period is $10 \times \frac{12}{\gcd(12, 10)} = 60$. Across coprime factors $\mathbb{Z}_{60} \cong \mathbb{Z}_5 \times \mathbb{Z}_{12}$ (or $\mathbb{Z}_3 \times \mathbb{Z}_4 \times \mathbb{Z}_5$), the Chinese Remainder Theorem provides an exact bijection and explicit reconstruction formula, while formal residue-erasure theorems establish the exact product-capacity criteria for recovering a state when one or more residue channels are erased.

5. **Nine Palaces Lo Shu, Affine Plane $\mathbb{F}_3^2$ Symmetries, and Carry Deficit**:
   - **Classical Source**: The classical $3 \times 3$ Lo Shu magic square ("nine at the head, one at the shoe, three on the left, seven on the right, two and four at the shoulders, six and eight at the feet, five in the center").
   - **Formal Reconstruction**: Centered at zero via $x \mapsto x - 5$, the Lo Shu square is modeled on the affine plane $\mathbb{F}_3^2$ with center $5$, four opposite pairs summing to $10$, and eight three-cell lines summing to $15$ preserved by the dihedral group $D_4$ of the square, while the label set $\mathbb{Z}_{15} \cong \mathbb{Z}_3 \times \mathbb{Z}_5$ separates into orthogonal mod-3 and mod-5 coordinates.
   - **Torus Descent and Three-Valued Deficit**: Paired with rectangular torus GCD descent, the long-division radix-scaling invariant, and the three-valued carry deficit theorem ($\{-1, 0, 1\}$), this provides a transparent algebraic account of periodic grid symmetries and discrete carry bounds.

6. **Destiny Windows and Knowing versus Establishing Fate under Control Boundaries**:
   - **Classical Source**: Multi-scale cyclical time windows (*dayun* decade pillars and *liunian* annual pillars) in classical destiny calculation, alongside the Confucian and Mencian distinction between knowing fate (*zhiming*) and establishing one's agency (*liming*).
   - **Formal Reconstruction**: We apply formal theorems on finite future windows, decision theory, and boundary-relative agency. While the finite orbit window $W_n(x) = (f(x), f(Tx), \dots, f(T^n x))$ is the minimal sufficient statistic for capturing future readouts through horizon $n$, **the exact same predictive distribution yields opposite unique optimal Boolean actions under two different loss functions** (`same_prediction_opposite_unique_optima`).
   - **Safe Policies and Control Descent**: Deterministic safe policies exist if and only if each observation fiber shares a common legal action, and evaluative judgments factor through an agent's control boundary if and only if equal-control histories receive equal evaluation. In rigorous mathematical terms, prediction does not collapse agency: "knowing fate" (*zhiming*, identifying the observation fiber and structural constraints) is the informational prerequisite for "establishing fate" (*liming*, choosing the optimal action relative to one's values and control boundary).

| Volume & Thematic Block | Classical *Xuanxue* & Symbolic Categories | Discrete Algebraic & Decision-Theoretic Carrier | Key Formal Invariants & Theorem Signatures |
| :---: | :--- | :--- | :--- |
| **Volume I (Chapters 1--2)** | Taiji, Two Modes, Four Images, Eight Trigrams, Sixty-Four Hexagrams | Involution logic `AtomicNegation`, Boolean hypercube $\mathbb{F}_2^3 \times \mathbb{F}_2^3$, XOR triangle | $X \simeq \mathrm{Bool}$, $J^{-1}(S)=S^c$, $t^2=1$, $R^3=\mathrm{id}$, Pascal shells $\binom{6}{k}$ |
| **Volume II (Chapters 3--4)** | Five Phases (*Wuxing*), Stems & Branches (*Ganzhi*), Sexagenary Calendar | Prime cyclic group $\mathbb{Z}_5$, $\mathrm{Aut}(\mathbb{Z}_5)\cong\mathbb{Z}_4$, skew product & CRT ring $\mathbb{Z}_{60}$ | $A \circ g \circ A^{-1} = k$, period $10\cdot\frac{12}{\gcd(12,10)}=60$, erasure capacity bounds |
| **Volume III (Chapters 5--6)** | Nine Palaces Lo Shu, Carry Deficit, Destiny Windows, *Zhiming* vs. *Liming* | Affine plane $\mathbb{F}_3^2$ & $D_4$ symmetry, torus GCD descent, three-valued deficit, finite-horizon agency | Eight 15-sum lines, deficit $\{-1,0,1\}$, minimal window $W_n$, opposite unique optima |

---

## 0.2 The Three-Tier Epistemic Honesty Contract and Methodological Guardrails

To maintain complete transparency between machine-checked mathematics and historical-philosophical interpretation, every claim in this monograph is classified into one of three explicit epistemic tiers:

| Evidence Badge | Epistemic Status & Verification Standard | Scope of Validity & Methodological Guardrail |
| :---: | :--- | :--- |
| **`LEAN ✓`** | **Lean 4 Kernel-Verified Theorem**: A mathematical theorem formally proved and frozen (`kind == "theorem"`) in the pinned upstream theorem repository and checked by the Lean 4 kernel. | Strictly bounded by the formal hypotheses and types of the Lean declaration; never extrapolated into empirical physics or supernatural claims. |
| **`NUM` (Hand Derivation)** | **Explicit Finite Arithmetic & Combinatorial Derivation**: Deterministic finite calculations, modular congruences, matrix evaluations, and binomial shell enumerations verified by elementary arithmetic. | Includes the 4-state Yin-Yang orbit transversals, 64-hexagram Pascal Hamming shells, $\mathbb{Z}_5$ cycle conjugacy, the 60-stem-branch inverse formula, and Lo Shu line-sum audits. |
| **`MODEL` (Xuanxue Mapping)** | **Classical Textual & Algebraic Structural Model**: The interpretive dictionary mapping categories from classical *Yijing*, *Xuanxue*, and calendrical texts to the discrete mathematical structures above. | Explicitly marked as a conceptual and structural reconstruction; **never claims that ancient authors possessed modern abstract algebra or proof assistants, and never endorses supernatural fortune-telling**. |

::: {#rem-xuan-preface-epistemic-boundary .remark title="Demystification Principle: Guardrails Against Pseudoscience and Fatalism"}
Two methodological guardrails govern every page of this book. First, **no pseudoscientific physics analogies**: Yin and Yang lines are Boolean values and involution orbit states, and the Five Phases and Stems-and-Branches are permutations and residue codes on finite cyclic groups---they are never conflated with relativistic light-cones, quantum spinor wavefunctions, atomic orbital energy levels, or particle-physics gauge fields. Second, **no supernatural fatalism**: sexagenary indices and multi-scale time windows are modular clock readouts, not occult determinants of human biography. As Chapter 6 proves formally, identical predictions can compel opposite optimal decisions under different utility structures. Symbolic algebra clarifies the discrete coordinate system of classical thought; rational agency belongs to the decision-making subject acting within real control boundaries.
:::

---

## 0.3 Roadmap of the Three Volumes and Six Chapters

The monograph is organized into three volumes of two chapters each, followed by a synthesizing Coda and two reference appendices:

- **Volume I Taiji, Two Modes, and the Yijing Hypercube: Involution Logic and Boolean Combinatorics**
  - [Chapter 1 Taiji and the Two Modes: Atomic Negation Rigidity, Boolean Involution Observables, and Yin-Yang Orbit Transversals](ch01-taiji-and-yin-yang-involution.md):
    Examines the *Xici Zhuan* polarity principle and Wang Bi's metaphysics of opposition through formal involution logic, proving that atomic negation is automatically fixed-point-free and involutive and forces any non-empty universe to be equivalent to $\mathrm{Bool}$, establishing the orbit-transversal characterization of polarity-flipping observables and the XOR invariance of paired flips, and working out a complete four-state hand calculation.
  - [Chapter 2 Four Images, Eight Trigrams, and Sixty-Four Hexagrams: The Boolean Hypercube, Line-Change Hamming Shells, and Reversible XOR Triangle Maps](ch02-dao-one-two-three-ternions.md):
    Formulates Shao Yong's binary tower $1 \to 2 \to 4 \to 8 \to 64$ and Jing Fang's Eight Palaces on the Boolean hypercubes $\mathbb{F}_2^3$ and $\mathbb{F}_2^6$, analyzes *cuogua*, *zonggua*, and *hugua* operators, proves that orbit relations uniquely determine a permutation if and only if it is an involution, establishes minimum spanning binary role cardinality and two-color partition positivity, and proves the period-three reversibility ($R^3 = \mathrm{id}$) and power-of-two value-one theorem for Boolean XOR triangles.
- **Volume II Five Phases and the Sexagenary Calendar: Finite Cyclic Groups and Chinese Remainder Coding**
  - [Chapter 3 Five Phases Generation-Overcoming and Cyclic Group Algebra: Order-Five Cyclic Permutations, Prime-Factor Order Verification, and Power-Map Separation](ch03-eight-trigrams-and-sixty-four-hexagrams.md):
    Models the Five Phases (*Wuxing*) on $\mathbb{Z}_5$ via the generation cycle $g(x)=x+1$ and overcoming cycle $k(x)=x+2=g^2(x)$, proves their conjugacy $A \circ g \circ A^{-1} = k$ under the automorphism $A(x)=2x \pmod 5$, explains why $p=5$ is the minimal prime supporting two distinct complementary Hamiltonian cycles, and integrates prime-factor order stripping, half-order involution synchronization bounds, power-map conjugacy separation, and identity-versus-Jordan generator contrasts.
  - [Chapter 4 Heavenly Stems, Earthly Branches, and the Sexagenary Calendar: Skew-Product Minimal Periods, Chinese Remainder Bijection, and Residue Erasure Recovery](ch04-sexagenary-periods-and-residues.md):
    Derives the 60-step sexagenary cycle $\mathrm{lcm}(10,12)=60$ from the skew-product minimal period theorem, constructs the explicit inverse formula on parity-compatible stem-branch pairs, and applies the Chinese Remainder Theorem bijection and residue-erasure recovery criteria to analyze calendar coding capacity and fault tolerance.
- **Volume III Nine Palaces Lo Shu and Fate versus Agency: Torus Combinatorics and Agency under Control Boundaries**
  - [Chapter 5 Nine Palaces Lo Shu, Torus Tilings, and Carry Deficit: Order-Three Magic Square Symmetries, Rectangular Torus GCD Descent, and Three-Valued Carry Deficit](ch05-five-phases-golden-deficit-and-luoshu.md):
    Analyzes the $3 \times 3$ Lo Shu magic square on $\mathbb{F}_3^2$ under the dihedral symmetry group $D_4$ and the residue bijection $\mathbb{Z}_{15} \cong \mathbb{Z}_3 \times \mathbb{Z}_5$, alongside rectangular torus GCD descent, the long-division radix-scaling invariant, the three-valued carry deficit theorem, and the type-$B_2$ Bruhat hypercube interval theorem.
  - [Chapter 6 Destiny Windows and Knowing versus Establishing Fate: Finite Future-Window Minimal Sufficiency, Opposite Optima under Identical Predictions, and Agency under Control Boundaries](ch06-zhuangzi-red-chamber-and-unity.md):
    Reconstructs the classical philosophical debate between *zhiming* (knowing fate) and *liming* (establishing agency) through formal theorems on finite future-window minimal sufficiency, opposite unique optimal decisions under identical predictions, deterministic safe-policy existence, finite-horizon reachability, boundary-relative agency, and moral-luck descent across control fibers.
- **Coda and Appendices**
  - [Coda A Modern Algebraic Reappraisal of Images, Numbers, Principles, and Divination: From Symbolic Calculus to Rational Agency](coda.md), [Appendix A Index of Formal Declarations and Axiom Boundaries](appendix-a.md), and [Appendix B Bilingual Glossary of Classical Yijing and Xuanxue Categories and Discrete Algebraic Structures](appendix-b.md):
    Synthesize the epistemic ledger across all six chapters, index the 30 Lean 4 frozen theorems with their exact axiom boundaries, and provide a bilingual cross-reference glossary between classical metaphysical terminology and discrete algebraic structures.

Every chapter in this monograph follows a uniform four-step expository protocol:

1. **Classical Problem Formulation**: We isolate the structural, combinatorial, or symmetry constraint implicit in the primary philosophical and calendrical sources (*Zhouyi*, *Hongfan*, *Chunqiu Fanlu*, *Huangji Jingshi*, and Wang Bi's commentaries);
2. **Formal Definitions and Lean 4 Theorems**: We define the discrete state space, group action, residue code, or decision model and state the kernel-verified theorems and counterexample boundaries;
3. **Explicit Hand Calculations (`NUM`)**: We execute complete finite verifications on the 4-state Four-Image space, the 8 Trigrams, the 64 Hexagrams, the 5 Phases in $\mathbb{Z}_5$, the 60 Stem-Branch pairs in $\mathbb{Z}_{60}$, and the $3 \times 3$ Lo Shu grid;
4. **Controlled Structural Mapping (`MODEL`)**: We conclude each chapter with a correspondence table and historical remark that preserve a strict boundary between formal theorems and philosophical interpretation.
