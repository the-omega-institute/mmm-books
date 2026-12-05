# 3.1 Five Phases Generation and Overcoming: The Cyclic Group of Order Five, Bi-Generator Graphs, and Automorphism Conjugacy

In the [Chapter 3 introduction](ch03-eight-trigrams-and-sixty-four-hexagrams.md), we observed that the classical theory of the Five Phases (*Wuxing*) is not a naive taxonomy of material substances, but a discrete dynamical system over the prime cyclic group $\mathbb{Z}/5\mathbb{Z}$. Tracing its textual evolution from the *Hongfan* (*Great Plan*) chapter of the *Shangshu* ("First, Water; second, Fire; third, Wood; fourth, Metal; fifth, Earth"), through Zou Yan's Warring States doctrine of the "Succession of the Five Virtues" (*Wude zhongshi*), to Dong Zhongshu's Han dynasty synthesis in the *Chunqiu Fanlu* (*Luxuriant Gems of the Spring and Autumn Annals*), we find the five phases Wood, Fire, Earth, Metal, and Water locked into a directed complete graph $K_5$ governed by two closed feedback laws: "adjacent phases generate one another, while alternating phases overcome one another" (*bǐ xiāng shēng ér jiàn xiāng shèng*).

In this section, we analyze the Five Phases through the generators, Cayley graphs, and multiplicative automorphism group $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$ of the cyclic group of order five, prove the exact conjugacy between generation ($+1$) and overcoming ($+2$), and connect fivefold cyclic symmetry to the conjugacy of icosahedral fivefold axes in the alternating group $A_5$.

---

## 3.1.1 From the *Hongfan* Five Materials to Dong Zhongshu's Law of Adjacent Generation and Alternating Overcoming

In the *Wuxing zhi Yi* (*Meaning of the Five Phases*) chapter of the *Chunqiu Fanlu*, Dong Zhongshu formulates the canonical ordering of the five phases as a fixed cyclic sequence: "Heaven has Five Phases: the first is Wood, the second is Fire, the third is Earth, the fourth is Metal, and the fifth is Water. Wood is the beginning of the Five Phases; Water is their end; Earth is their center. Such is their heavenly order." Relative to this canonical sequence:

- **Adjacent Generation (*Bi Xiangsheng*)**: Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, and Water generates Wood—each generation step advances by one unit ($+1 \pmod 5$) along the heavenly order;
- **Alternating Overcoming (*Jian Xiangsheng*)**: Wood overcomes Earth, Earth overcomes Water, Water overcomes Fire, Fire overcomes Metal, and Metal overcomes Wood—each overcoming step skips the immediate neighbor and acts at stride two ($+2 \pmod 5$).

Algebraically, the "heavenly order" assigns the five phases to the residue classes of $\mathbb{Z}/5\mathbb{Z} = \{0, 1, 2, 3, 4\}$, while "adjacent" and "alternating" correspond precisely to the two nontrivial undirected generator step classes $\{\pm 1\}$ and $\{\pm 2\}$ of $\mathbb{Z}/5\mathbb{Z}$.

::: {.definition #def-xuan-ch03-s01-wuxing-cayley-and-automorphism title="The Five-Phase Cyclic Group Z/5Z, Directed Generation-Overcoming Cayley Graphs, and Automorphism Conjugation"}
(**MODEL**) On the additive cyclic group $\mathbb{Z}/5\mathbb{Z}$ and its multiplicative carrier $\operatorname{Cyclic}(5) = \operatorname{Multiplicative}(\operatorname{ZMod}\,5)$, we define four algebraic and graph-theoretic structures:

1. **Heavenly-Order Phase Encoding and Canonical Generator (`generator 5`)**: We identify the five phases with the five residue classes of $\mathbb{Z}/5\mathbb{Z}$:
   $$
   0 \leftrightarrow \text{Wood}, \qquad 1 \leftrightarrow \text{Fire}, \qquad 2 \leftrightarrow \text{Earth}, \qquad 3 \leftrightarrow \text{Metal}, \qquad 4 \leftrightarrow \text{Water},
   $$
   and define the canonical generator of $\operatorname{Cyclic}(m)$ by $\operatorname{generator}(m) := \operatorname{Multiplicative.ofAdd}(1)$.
2. **Directed Generation and Overcoming Cayley Subgraphs**: On the vertex set $V = \mathbb{Z}/5\mathbb{Z}$, the four non-zero shift steps define four edge-disjoint directed Hamiltonian 5-cycles:
   $$
   E_{+1} = \{(x, x+1) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{Generating}), \qquad E_{+2} = \{(x, x+2) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{Overcoming}),
   $$
   $$
   E_{+3} = \{(x, x+3) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{Being Overcome}), \qquad E_{+4} = \{(x, x+4) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{Being Generated}).
   $$
3. **Automorphism Group and Fixed-Point-Free Scaling (`MulAut` and `FixedPointFree`)**: The automorphism group $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times = \{1, 2, 3, 4\} \cong \mathbb{Z}/4\mathbb{Z}$ consists of the scaling maps $A_u(x) := u \cdot x \pmod 5$ for $u \in \{1, 2, 3, 4\}$; on a general group $N$, a multiplicative automorphism $\alpha \in \operatorname{MulAut}(N)$ is **fixed-point-free** ($\operatorname{MonoidHom.FixedPointFree}\,\alpha$) if $\forall x \in N,\; \alpha(x) = x \implies x = 1$.
4. **Cyclic Axes and Axis Conjugacy in $A_5$ (`CyclicAxes` and `axesAreConjugate`)**: In the alternating group $A_5 = \operatorname{alternatingGroup}(\operatorname{Fin}\,5)$, let $\operatorname{CyclicAxes}(p)$ denote the family of canonical order-$p$ cyclic axes for $p \in \{2, 3, 5\}$; two order-$p$ axis representatives $g, h$ are **conjugate axes** ($\operatorname{axesAreConjugate}\,p\,g\,h$) if there exist $x \in A_5$ and an exponent $1 \le k < p$ such that $x g x^{-1} = h^k$.
:::

---

## 3.1.2 Cyclic Generation Theorems and Fixed-Point-Free Automorphism Rigidity at Prime Order

Why does every non-zero stride $+1, +2, +3, +4$ in $\mathbb{Z}/5\mathbb{Z}$ generate a full five-phase Hamiltonian cycle without fracturing into sub-cycles, and why does every non-identity automorphism $A_u$ ($u \in \{2, 3, 4\}$) move every non-zero phase?

The following two Lean 4 theorems establish both facts from the general theory of cyclic generators and prime-order group automorphisms.

::: {.theorem #thm-xuan-ch03-s01-cyclic-generator-order-and-card lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_generates D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_order D5/S3/FiniteGroups/CyclicPrimePowerAction.cyclic_card" title="Full Generation, Exact Generator Order, and Carrier Cardinality of Cyclic Groups"}
In the finite-group module `CyclicPrimePowerAction`, for every natural modulus $m \in \mathbb{N}$ and the cyclic carrier $\operatorname{Cyclic}(m) = \operatorname{Multiplicative}(\operatorname{ZMod}\,m)$, the following three properties hold:

1. **Full Coverage by Integer Powers of the Canonical Generator (`generator_generates`)**: Every element $x \in \operatorname{Cyclic}(m)$ belongs to the integer-power cyclic subgroup generated by $\operatorname{generator}(m) = \operatorname{ofAdd}(1)$:
   $$
   \forall m \in \mathbb{N}, \quad \forall x \in \operatorname{Cyclic}(m), \qquad x \in \operatorname{Subgroup.zpowers}\bigl(\operatorname{generator}(m)\bigr).
   $$
2. **Exact Order of the Canonical Generator (`generator_order`)**: The multiplicative order of $\operatorname{generator}(m)$ equals $m$:
   $$
   \forall m \in \mathbb{N}, \qquad \operatorname{orderOf}\bigl(\operatorname{generator}(m)\bigr) = m.
   $$
3. **Carrier Cardinality for Non-Zero Moduli (`cyclic_card`)**: For every non-zero modulus $m \in \mathbb{N}$ ($[\operatorname{NeZero}\,m]$), the cardinality of $\operatorname{Cyclic}(m)$ is $m$:
   $$
   \forall m \in \mathbb{N}\; [\operatorname{NeZero}\,m], \qquad \operatorname{Nat.card}\bigl(\operatorname{Cyclic}(m)\bigr) = m.
   $$
:::

::: {.proof}
For clause (1) (`generator_generates`), given $x \in \operatorname{Cyclic}(m)$, surjectivity of the integer cast `ZMod.intCast_surjective` provides $z \in \mathbb{Z}$ with $(z : \operatorname{ZMod}\,m) = \operatorname{toAdd}(x)$; in multiplicative notation, $\operatorname{generator}(m)^z = \operatorname{ofAdd}(z \cdot 1) = x$, proving $x \in \operatorname{zpowers}(\operatorname{generator}(m))$. Clause (2) (`generator_order`) reduces directly to the additive order identity `ZMod.addOrderOf_one m` for $1 \in \operatorname{ZMod}\,m$. Clause (3) (`cyclic_card`) unfolds `Nat.card_eq_fintype_card`, `Fintype.card_multiplicative`, and `ZMod.card` to yield $\operatorname{Nat.card}(\operatorname{Cyclic}(m)) = m$. The full proof is checked by the Lean kernel.
:::

Specializing [@thm-xuan-ch03-s01-cyclic-generator-order-and-card] to the prime modulus $m = 5$ shows that $\operatorname{Cyclic}(5)$ has prime cardinality $5$, so every non-identity element generates the entire group. This prime cardinality further forces every non-identity automorphism of the group to be fixed-point-free and organizes all fivefold cyclic axes in $A_5$ into a single conjugacy orbit.

::: {.theorem #thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.prime_automorphism_fixedPointFree D5/S3/Arith/IcosahedralAxisDecomposition.icosahedral_axis_orbits" title="Fixed-Point-Free Automorphism Rigidity of Prime-Order Groups and Conjugacy of Fivefold Cyclic Axes in A₅"}
In the modules `CyclicPrimePowerAction` and `IcosahedralAxisDecomposition`, prime-order cyclic symmetry obeys two exact theorems:

1. **Fixed-Point Freeness of Non-Identity Automorphisms at Prime Order (`prime_automorphism_fixedPointFree`)**: Let $N$ be a finite group whose cardinality $\operatorname{Nat.card}(N)$ is prime. Every non-identity multiplicative automorphism $\alpha \in \operatorname{MulAut}(N)$ ($\alpha \neq 1$) is fixed-point-free (fixing only the identity element $1_N$):
   $$
   \alpha \neq 1 \;\Longrightarrow\; \operatorname{MonoidHom.FixedPointFree}(\alpha) \quad \bigl(\forall x \in N,\; \alpha(x) = x \longrightarrow x = 1_N\bigr).
   $$
2. **Counts and Conjugacy Transitivity of Fivefold, Threefold, and Twofold Cyclic Axes in $A_5$ (`icosahedral_axis_orbits`)**: In the alternating group $A_5 = \operatorname{alternatingGroup}(\operatorname{Fin}\,5)$, the families of fivefold cyclic axes $\operatorname{FivefoldAxes}$, threefold cyclic axes $\operatorname{ThreefoldAxes}$, and twofold cyclic axes $\operatorname{TwofoldAxes}$ have cardinalities $6$, $10$, and $15$ respectively, and any two axes of the same order are conjugate in $A_5$:
   $$
   \begin{aligned}
   &|\operatorname{FivefoldAxes}| = 6 \;\wedge\; |\operatorname{ThreefoldAxes}| = 10 \;\wedge\; |\operatorname{TwofoldAxes}| = 15 \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{FivefoldAxes},\; \operatorname{axesAreConjugate}\,5\,g\,h\bigr) \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{ThreefoldAxes},\; \operatorname{axesAreConjugate}\,3\,g\,h\bigr) \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{TwofoldAxes},\; \operatorname{axesAreConjugate}\,2\,g\,h\bigr).
   \end{aligned}
   $$
:::

::: {.proof}
For clause (1) (`prime_automorphism_fixedPointFree`), let $x \in N$ satisfy $\alpha(x) = x$ and suppose for contradiction that $x \neq 1$. Because $\operatorname{Nat.card}(N)$ is prime, the integer powers of the non-identity element $x$ exhaust all of $N$ (`mem_zpowers_of_prime_card`): $\forall y \in N,\, y \in \operatorname{zpowers}(x)$. Since $\alpha$ and the identity automorphism $1$ agree on the generator $x$, `MulEquiv.eq_iff_eq_on_generator` implies $\alpha = 1$, contradicting $\alpha \neq 1$. For clause (2) (`icosahedral_axis_orbits`), finite decidable verification (`decide`) over the $60$-element alternating group $A_5$ partitions the $24$ elements of order $5$ into $6$ fivefold axes (each with normalizer of order $10$), the $20$ elements of order $3$ into $10$ threefold axes (normalizer of order $6$), and the $15$ elements of order $2$ into $15$ twofold axes (normalizer of order $4$), and verifies transitive conjugacy within each family. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy] illuminates two geometric properties of Five-Phase symmetry:

1. On $N = \mathbb{Z}/5\mathbb{Z}$, the three non-trivial automorphisms $A_2(x)=2x$, $A_3(x)=3x$, and $A_4(x)=4x$ in $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong \mathbb{Z}/4\mathbb{Z}$ are all **fixed-point-free** outside $0$. They act regularly and transitively on the four non-zero step sizes $\{+1, +2, +3, +4\}$, conjugating Generating ($+1$), Overcoming ($+2$), Being Overcome ($+3$), and Being Generated ($+4$) into one another while holding the origin $0$ (Wood) fixed.
2. Viewing a five-phase ordering as a 5-cycle in the symmetric group $S_5$, the $24$ elements of order $5$ partition into $24 / 4 = 6$ undirected fivefold cyclic axes (each axis containing $g, g^2, g^3, g^4$, thereby bundling one pair of generation cycles $g, g^4$ with its complementary pair of overcoming cycles $g^2, g^3$), and `icosahedral_axis_orbits` proves that all $6$ fivefold axes form a single conjugacy orbit even under the alternating subgroup $A_5$.

---

## 3.1.3 Worked Example: The Four-Element Automorphism Orbit and the Group-Ring Decomposition of $K_5$

We now verify the conjugation action of all four automorphisms in $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$ and the circulant matrix decomposition of the five relational classes on $K_5$.

::: {.example #ex-xuan-ch03-s01-wuxing-cayley-automorphism-audit title="Transitive Conjugation of the Four Wuxing Cycles by Aut(Z/5Z) and Circulant Matrix Decomposition of K₅ (NUM)"}
Let $\mathbb{Z}/5\mathbb{Z} = \{0:\text{Wood},\; 1:\text{Fire},\; 2:\text{Earth},\; 3:\text{Metal},\; 4:\text{Water}\}$, with shift generators $g_u(x) := x + u \pmod 5$ ($u \in \{1, 2, 3, 4\}$) and linear automorphisms $A_v(x) := v \cdot x \pmod 5$ ($v \in \{1, 2, 3, 4\}$).

1. **Universal Conjugacy Identity $A_v \circ g_1 \circ A_v^{-1} = g_v$**:
   For every unit $v \in (\mathbb{Z}/5\mathbb{Z})^\times$ and every phase $x \in \mathbb{Z}/5\mathbb{Z}$:
   $$
   (A_v \circ g_1 \circ A_v^{-1})(x) \equiv v \cdot \bigl(v^{-1} x + 1\bigr) \equiv (v \cdot v^{-1}) x + v \equiv x + v = g_v(x) \pmod 5.
   $$
   Hence scaling by $A_v$ conjugates the unit generation cycle $g_1$ directly into the stride-$v$ cycle $g_v$.

2. **Complete Permutation and Conjugacy Table of $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) = \langle A_2 \rangle \cong \mathbb{Z}/4\mathbb{Z}$**:

| Automorphism $A_v$ | Action on $(0,1,2,3,4)$ in $\mathbb{Z}/5\mathbb{Z}$ | Cycle Decomposition (fixing only $0:\text{Wood}$) | Order $\operatorname{orderOf}(A_v)$ | Conjugated Cycle $A_v g_1 A_v^{-1}$ | Classical *Wuxing* Relational Role |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **$A_1(x) = x$** | $(0,\, 1,\, 2,\, 3,\, 4)$ | $(0)(1)(2)(3)(4)$ | $1$ | $g_1(x) = x + 1$ | **Generating** (*Wo Sheng* / Offspring) |
| **$A_2(x) = 2x$** | $(0,\, 2,\, 4,\, 1,\, 3)$ | $(0)(1\;2\;4\;3)$ | $4$ | $g_2(x) = x + 2$ | **Overcoming** (*Wo Ke* / Wealth) |
| **$A_4(x) = 4x \equiv -x$** | $(0,\, 4,\, 3,\, 2,\, 1)$ | $(0)(1\;4)(2\;3)$ | $2$ | $g_4(x) = x + 4 \equiv x - 1$ | **Being Generated** (*Sheng Wo* / Seal) |
| **$A_3(x) = 3x \equiv -2x$** | $(0,\, 3,\, 1,\, 4,\, 2)$ | $(0)(1\;3\;4\;2)$ | $4$ | $g_3(x) = x + 3 \equiv x - 2$ | **Being Overcome** (*Ke Wo* / Official) |

3. **Group-Ring Decomposition in $\mathbb{Z}[\mathbb{Z}/5\mathbb{Z}]$**:
   Let $P$ be the $5 \times 5$ circulant permutation matrix of the generation shift $g_1(x) = x + 1 \pmod 5$ ($P^5 = I_5$). The five powers of $P$ represent the five relational classes:

   - **Same Phase (*Tong Wo*)**: $P^0 = I_5$ ($5$ diagonal self-loops);
   - **Generating / Being Generated**: $P^1 = P$ and $P^4 = P^{-1} = P^{\mathsf{T}}$;
   - **Overcoming / Being Overcome**: $P^2$ and $P^3 = P^{-2} = (P^2)^{\mathsf{T}}$.

   Their sum is the $5 \times 5$ all-ones matrix $J_5$:
   $$
   I_5 + P + P^2 + P^3 + P^4 = J_5, \qquad (P + P^4) + (P^2 + P^3) = J_5 - I_5 = A(K_5),
   $$
   where $A_{\text{gen}} = P + P^4$ is the adjacency matrix of the undirected generation pentagon $C_5^{(1)}$ and $A_{\text{ovc}} = P^2 + P^3$ is the adjacency matrix of the undirected overcoming pentagram $C_5^{(2)}$. Over the real quadratic field $\mathbb{Q}(\sqrt{5})$, with $\varphi = \frac{1+\sqrt{5}}{2}$, the two matrices have the same spectrum $\{2,\; \varphi - 1,\; \varphi - 1,\; -\varphi,\; -\varphi\}$, where $2\cos\frac{2\pi}{5} = \varphi - 1$ and $2\cos\frac{4\pi}{5} = -\varphi$. They differ in how these values sit on the Fourier modes: on $\chi_1(x) = e^{2\pi i x/5}$, $A_{\text{gen}}$ takes $\varphi - 1$ while $A_{\text{ovc}}$ takes $-\varphi$. The group automorphism $A_2 : P \mapsto P^2$ exchanges the two assignments, which on eigenvalues is the Galois automorphism $\sqrt{5} \mapsto -\sqrt{5}$ (`NUM`). The spectrum itself follows from frozen declarations: [`realCirculant_charpoly`](lean:D5/S3/Quantum/Matrix/CirculantCharpoly.realCirculant_charpoly) gives the characteristic polynomial $(X - c_0)\prod_{j=1}^{m}(X - c_j)^2$ of a real circulant matrix of order $2m+1$ whose coefficients satisfy $f_{2m+1-k} = f_k$, where $c_j = f_0 + 2\sum_{l=1}^{m} f_l \cos\frac{2\pi jl}{2m+1}$. With $m = 2$, the coefficients $(f_0, \dots, f_4) = (0, 1, 0, 0, 1)$ of $A_{\text{gen}}$ give $c_j = 2\cos\frac{2\pi j}{5}$, and the coefficients $(0, 0, 1, 1, 0)$ of $A_{\text{ovc}}$ give $c_j = 2\cos\frac{4\pi j}{5}$. Then $2\cos\frac{\pi}{5} = \varphi$ and $2\cos\frac{2\pi}{5} = \varphi^{-1} = \varphi - 1$ from [`pentagon_golden_cosines`](lean:D5/S3/Constants/PentagonCosines.pentagon_golden_cosines), together with $\cos\frac{4\pi}{5} = -\cos\frac{\pi}{5}$, yield the spectrum above (hand derivation).
:::

Example [@ex-xuan-ch03-s01-wuxing-cayley-automorphism-audit] demonstrates that the five classical relational categories (*liuqin* / *shishen*) are not arbitrary folk labels, but the five canonical basis powers $\{I_5, P, P^2, P^3, P^4\}$ of the cyclic group ring $\mathbb{Z}[\mathbb{Z}/5\mathbb{Z}]$ in its regular permutation representation.

The golden eigenvalues in item 3 of the example are a numerical hand computation. They have one consequence, free of decimal approximation, that Lean can check: put a weight $t$ on every edge of the generation pentagon and ask when the weighted matrix $I_5 + t A_{\text{gen}}$ is positive semidefinite.

::: {.theorem #thm-xuan-ch03-s01-pentagon-circulant-semidefinite title="Polynomial Criterion for Positive Semidefiniteness of the Pentagon Circulant" lean="D5/S3/FiniteGroups/GroupAlgebra/PentagonCirculant.pentagonCirculant_posSemidef_iff"}
Let $R$ be a strictly ordered commutative ring with trivial star operation (for example $\mathbb{Q}$ or $\mathbb{R}$), and let $t \in R$. Write $\operatorname{pentagonCirculant}(t)$ for the $5 \times 5$ circulant matrix with first row $(1, t, 0, 0, t)$. Then

$$
\operatorname{pentagonCirculant}(t) \text{ is positive semidefinite} \iff 0 \le 1 + 2t \;\wedge\; t^2 + t \le 1.
$$
:::

::: {.proof}
Necessity uses two test vectors: the all-ones vector gives the quadratic-form value $5(1 + 2t) \ge 0$, and the vector $(-1, 1, -t, 0, t)$ gives, after simplification, $t^2 + t \le 1$. For sufficiency, symmetry of the matrix gives the Hermitian condition; then the quadratic form, multiplied by the positive number $25(2 - t)$, is written as five squares, plus $(1 - t - t^2)$ times a sum of squares, plus $5(2 - t)(1 + 2t)$ times the square of the coordinate sum, and each term is nonnegative under the two conditions. The full proof is checked by the Lean kernel.
:::

The circulant with first row $(1, t, 0, 0, t)$ is exactly $I_5 + t(P + P^4) = I_5 + t A_{\text{gen}}$. By the spectrum in item 3 of the example, its eigenvalues are $1 + 2t$, $1 + t(\varphi - 1)$, and $1 - t\varphi$ (the last two each twice), and $t^2 + t \le 1$ is equivalent to $-\varphi \le t \le \varphi^{-1}$ (hand derivation). The threshold $t = \varphi^{-1}$ of the theorem is therefore the trace of the smallest eigenvalue $-\varphi$ of the generation pentagon. The overcoming pentagram $A_{\text{ovc}} = P^2 + P^3$ is conjugate to it by the permutation $A_2$, so $I_5 + t A_{\text{ovc}}$ obeys the same criterion (hand derivation).


::: {.remark #rem-xuan-ch03-s01-hongfan-chunqiu-fanlu-history title="Historical Notes: From the Hongfan Enumeration to the Closed Bi-Generator Cycles of the Chunqiu Fanlu"}
Pre-Qin and Han sources preserve three distinct stages in the algebraic crystallization of the Five Phases into the cyclic group $\mathbb{Z}/5\mathbb{Z}$:

1. **Material Attribute Enumeration in the *Shangshu Hongfan***: The *Hongfan* lists the five phases in the sequence Water, Fire, Wood, Metal, Earth and defines their functional modes ("Water moistens downward, Fire flames upward, Wood bends and straightens, Metal yields and reforms, Earth provides for sowing and reaping"), without yet specifying a cyclic group operation.
2. **Zou Yan's Single Overcoming Cycle ($g_2$ or $g_3$)**: In the late Warring States period, Zou Yan's theory of the "Succession of the Five Virtues" (*Wude zhongshi*) arranged dynastic transitions along the overcoming cycle Earth $\to$ Wood $\to$ Metal $\to$ Fire $\to$ Water, introducing a single directed 5-cycle.
3. **Dong Zhongshu's Dual-Generator Completion ($g_1$ and $g_2 = g_1^2$)**: In the *Chunqiu Fanlu*, Dong Zhongshu fixed Wood $\to$ Fire $\to$ Earth $\to$ Metal $\to$ Water as the canonical base cycle ($g_1$) and formulated the law "adjacent phases generate, alternating phases overcome," defining overcoming as the square $g_2 = g_1^2$ of generation. This completed the orthogonal decomposition of $K_5$ into two conjugate Hamiltonian 5-cycles verified in [@thm-xuan-ch03-s01-cyclic-generator-order-and-card] and [@thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy]. In Section [3.2](ch03-s02-prime-factor-peeling-and-power-map-separation.md), we examine how prime-factor peeling certifies exact element orders and why power-map conjugacy separates in larger finite groups.
:::
