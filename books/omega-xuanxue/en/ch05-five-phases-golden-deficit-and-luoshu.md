# Chapter 5 Five Phases, Golden Deficit, and Luoshu Arithmetic: Norm-5 Hurwitz Prime Rotors, Three-Valued Deficit, and CRT Bijection

In the pre-Qin and Han-Tang mathematical-metaphysical tradition, if the progression "*Taiji* $\to$ Two Modes $\to$ Four Images $\to$ Eight Trigrams $\to$ Sixty-Four Hexagrams" forms the **spatial-orientation and binary line skeleton** unfolding by powers of two ($2^1, 2^2, 2^3, 2^6$), then the **Five Phases** (*Wuxing*: Wood, Fire, Earth, Metal, Water) and the **Nine Halls of *Luoshu*** (*Luoshu Jiugong*: wearing nine and treading one, left three and right seven, two and four at the shoulders, six and eight at the feet, with five centered in the middle hall) constitute the **dynamic generation-overcoming flow and modular calendar algebra** pivoted on the prime number **$5$**. For centuries, historians of science and mathematical physicists have faced a persistent puzzle: given that the eight trigrams and sixty-four hexagrams belong to a $2^n$ binary Boolean hypercube, why did classical Chinese natural philosophy insist on introducing an apparently heterogeneous prime **$5$** alongside binary *Yin-Yang* to account for physical phase transitions, angular-momentum coupling, and calendrical remainders?

This chapter provides a rigorous answer within transcendental-free rational geometric algebra and arithmetic dynamical systems: **the prime $p = 5$ is the first arithmetic singularity at which three-dimensional rational rotations break out of finite crystallographic symmetry groups (the order-24 tetrahedral and order-48 octahedral closures of squared norms 1, 2, and 4) and enter dense non-abelian free-group evolution**. From the Lubotzky-Phillips-Sarnak (LPS) Hurwitz prime rotors of squared norm $N(\boldsymbol{\pi}_5) = 1^2 + 2^2 = 5$, to the five-dimensional spin-2 ($l=2$, $2l+1=5$) Chebyshev-Hecke character trace $\chi_2(1/5) = -19/25$ and the $5d^8$ five-orbital quadrupole splitting $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-4/7,-4/7,+8/7)$, and finally to the Zeckendorf three-valued carry deficit $c(v_1,v_2) \in \{-1,0,1\}$ of golden discriminant $\Delta = 5$ and the Chinese Remainder Theorem (CRT) modular bijection, classical Five-Phase generation-overcoming and Nine-Hall calendrical arithmetic acquire an exact, machine-verified algebraic ontology.

## 5.1 Why Five? Norm-5 Hurwitz Prime Rotors, the Five-Dimensional Spin-2 Shell, and Non-Abelian Free-Group Emergence

Recall from Chapters 3 and 4 that inside the integer quaternion ring, the only integer quaternions of squared norm $N(q) = 1$ are the 8 axial units $\{\pm 1, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}$; and while the doubled Hurwitz core $\mathcal{T}_8 = \{1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}\}$ of squared norm $N(u_{\boldsymbol{\alpha}}) = 4$ (or the full 24-element Hurwitz unit group $\mathcal{H}^\times$) generates the 24 spatial rotations of the Fuxi trigrams and *Zhouyi* hexagrams, it forms a **finite closed group** ($2T \cong \mathrm{SL}(2,\mathbb{F}_3)$) under multiplication. No matter how many thousands of times one multiplies trigram spinors on the left or right, the cosmic orientation merely permutes among 24 discrete crystal vertices and can never trace out an infinite non-repeating trajectory on the three-sphere $S^3$.

To transition from finite crystal recursion to infinite non-periodic free evolution without introducing irrational numbers (without writing $\sqrt{2}, \pi, e$), which prime threshold must be crossed?

- The even prime $p = 2$ ($1^2+1^2=2$) remains trapped inside the finite 48-element octahedral crystal closure;
- The odd prime $p = 3 \equiv 3 \pmod 4$ is not a sum of two squares and yields only body-diagonal reflections already contained in the eight trigrams;
- **The very first odd prime satisfying $p \equiv 1 \pmod 4$ is $p = 5 = 1^2 + 2^2$**!

Setting the scalar coordinate to $a_0 = 1$ and placing $\pm 2$ along each of the three spatial axes $\{x,y,z\}$ yields precisely the 6 fundamental Hurwitz prime rotors of squared norm $5$ (the LPS generators):
$$
\boldsymbol{\pi}_{5,\pm x} = 1 \pm 2\mathbf{i}, \qquad \boldsymbol{\pi}_{5,\pm y} = 1 \pm 2\mathbf{j}, \qquad \boldsymbol{\pi}_{5,\pm z} = 1 \pm 2\mathbf{k}, \qquad N(\boldsymbol{\pi}_{5,\pm a}) = 1^2 + (\pm 2)^2 = 5.
$$
Their axial fidelity on the three-sphere is identically **one-fifth**:
$$
\kappa(\boldsymbol{\pi}_{5,\pm a}) = \frac{a_0^2}{N(\boldsymbol{\pi}_{5,\pm a})} = \frac{1^2}{5} = \frac{1}{5}, \qquad \cos\theta_5 = 2\kappa - 1 = -\frac{3}{5}, \qquad \sin\theta_5 = \frac{4}{5},
$$
meaning that every single generator rotates by the exact rational angle of the classical Pythagorean right triangle **3-4-5 ($3^2 + 4^2 = 5^2$)**! Even more profoundly, the number **$5$** simultaneously locks the minimal rank of a non-abelian observer across five distinct mathematical and physical dimensions:

1. **Rank-5 Ternary Comparison Isomorphism ($r_{\min} = 5$)**: In the quaternion ternary comparison model, the minimal feature rank required to uniquely reconstruct the non-commutative unit quaternion group $\mathrm{SU}(2)$ is exactly $r = 5$ (scalar fidelity plus 3 spin directions plus 1 chiral orientation);
2. **Norm-5 Free-Group Injective Evolution**: Every non-trivial reduced word formed from the 6 norm-5 prime rotors (forbidding adjacent inverse pairs $\boldsymbol{\pi}_{5,a}\boldsymbol{\pi}_{5,-a}=5$) has squared norm $5^n$, is never divisible by $5$, and induces **pairwise distinct adjoint rotations in $\mathrm{SO}(3,\mathbb{Q})$ that never loop back to the identity**;
3. **Five-Dimensional Irreducible Representation of Spin-2 ($l=2$, $2l+1 = 5$)**: In the spherical-harmonic decomposition of $\mathrm{SO}(3)$, $l=0$ (scalar *Taiji*, dimension 1) is isotropic and $l=1$ (dipole vector, dimension 3) cancels under parity inversion, leaving the **quadrupole tensor shell $l=2$ with exactly $\dim V_2 = 2(2)+1 = 5$ independent basis states** (corresponding to the fivefold degenerate $d$ orbitals $\{d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}\}$);
4. **Five-Orbital $5d^8$ Quadrupole Splitting versus Closed-Shell $5d^{10}$ Cancellation**: When all 5 $d$ orbitals are doubly occupied ($5d^{10}$, a 10-electron closed shell), the five phases balance completely and the total quadrupole tensor vanishes identically; in the trivalent gold $5d^8$ configuration (two electron holes), five-phase symmetry breaking produces the exact non-zero axial quadrupole tensor $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-4/7, -4/7, +8/7)$;
5. **Golden Discriminant $\Delta = 5$**: The simplest real quadratic integer ring $\mathbb{Z}[\varphi]$ ($\varphi^2 - \varphi - 1 = 0$) has fundamental discriminant $\Delta = 1^2 - 4(-1) = 5$, whose Pell equation $x^2 - 5y^2 = \pm 4$ governs all Lucas and Fibonacci numbers.

We first unify the norm-5 prime rotors, the five-dimensional spin-2 quadrupole kernel, and the three-valued carry deficit into a formal definition, and then establish their machine-verified theorems inside the zero-axiom arithmetic kernel.

::: {.definition #def-xuan-ch05-fivefold-prime-rotor-and-deficit title="Norm-5 Hurwitz Prime Rotors, Five-Dimensional Spin-2 Quadrupole Kernel, and Golden Three-Valued Carry Deficit"}
(**MODEL**) Within rational quaternion algebra and discrete arithmetic dynamical systems, we define three algebraic structures pivoted on the number **$5$**:

1. **Norm-5 Hurwitz Prime Rotor Alphabet ($\mathcal{S}_5$)**: Define the six integer quaternion generators $\mathcal{S}_5 := \{\boldsymbol{\pi}_{5,\pm x}, \boldsymbol{\pi}_{5,\pm y}, \boldsymbol{\pi}_{5,\pm z}\} \subset \mathbb{Z}^4$ with coordinates $(1,\pm 2,0,0)$, $(1,0,\pm 2,0)$, and $(1,0,0,\pm 2)$. A finite word $w = (g_1,\dots,g_n) \in \mathcal{S}_5^n$ with no adjacent conjugate-inverse pair ($g_{k+1} \neq \overline{g_k}$) is called a **reduced prime-rotor word** (Reduced Word), with quaternion product $\mathrm{evalQuat}(w) \in \mathbb{Z}^4$.
2. **Five-Dimensional Spin-2 Chebyshev Character and Five-Orbital Quadrupole Splitting**: For a rational fidelity parameter $\kappa \in \mathbb{Q} \cap [0,1]$, let $E(\kappa, l)$ denote the degree-$l$ Chebyshev rotation character polynomial; in particular, the character on the five-dimensional spin-2 shell ($\dim V_2 = 5$) is
   $$
   \chi_2(\kappa) := E(\kappa, 2) = 16\kappa^2 - 12\kappa + 1.
   $$
   Across the fivefold $d$ orbitals ($l=2, m \in \{-2,-1,0,1,2\}$), each orbital's axial quadrupole factor is proportional to $3m^2 - l(l+1) = 3m^2 - 6 \in \{-6, -3, +6\}$.
3. **Zeckendorf Golden Three-Valued Carry Deficit ($\mathrm{deficit}$)**: For any natural number $v \in \mathbb{N}$, let its canonical Zeckendorf Fibonacci representation (golden binary expansion without adjacent $11$ bits) have Hamming weight $w_Z(v) \in \mathbb{N}$. The **golden carry deficit** under addition $v_1 + v_2$ is defined by the kernel function `D5.S1.Deficit.deficit v₁ v₂`, which measures the net bit-count fluctuation after resolving Fibonacci carries $F_k + F_{k+1} = F_{k+2}$ and double-occupancy splits $2F_k = F_{k+1} + F_{k-2}$.
:::

::: {.theorem #thm-xuan-ch05-norm-five-hecke-and-quadrupole title="Norm-5 Prime-Rotor Free-Group Injectivity, Spin-2 Hecke Trace Spectrum, and Five-Orbital Quadrupole Splitting Theorem" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective"}
Within the arithmetic kernel of `OmegaInit` and `OmegaMath` (`strict_omega` zero-axiom closure `axioms = []`), the norm-5 prime rotors and the five-dimensional spin-2 shell satisfy six rigorous theorems:

1. **Squared Norm 5 and One-Fifth Fidelity (`lps_norm_five`)**: Every generator $g \in \mathcal{S}_5$ has integer quaternion squared norm $5$ and scalar fidelity ratio $1/5$:
   $$
   N(g) = 5 \;\wedge\; \kappa(g) = \frac{1}{5}.
   $$
2. **Five-Dimensional Spin-2 Character Polynomial Law (`spin_two_character`)**: For every rational fidelity ratio $k \in \mathbb{Q}$, the spin-2 Chebyshev rotation character equals:
   $$
   E(k, 2) = 16k^2 - 12k + 1.
   $$
   Substituting the norm-5 rotor fidelity $k = 1/5$ yields the exact single-step spin-2 character trace $\chi_2(1/5) = 16(1/25) - 12(1/5) + 1 = -\frac{19}{25}$.
3. **Exact Rational Hecke Trace Table for Steps 1 Through 6 (`lps_hecke_traces`)**: Under the Chebyshev-Hecke recursion on the $p=5$ six-regular tree, the normalized average character traces at depths $n=1,\dots,6$ are given exactly by:
   $$
   \left(\tau_1, \tau_2, \tau_3, \tau_4, \tau_5, \tau_6\right) = \left(-\frac{1}{5},\; -\frac{19}{25},\; \frac{139}{125},\; -\frac{359}{625},\; -\frac{1321}{3125},\; \frac{16901}{15625}\right).
   $$
4. **Open-Shell $5d^8$ Five-Orbital Quadrupole Splitting (`orbital_quadrupole`)**: In the trivalent gold $\mathrm{Au(III)}$ square-planar $5d^8$ ground configuration (double occupancy on $|m|=0,1$ and single occupancy on $m=\pm 2$, totaling 8 electrons), the physical electric quadrupole tensor diagonal equals $(-4/7, -4/7, +8/7)$, which is an exact rational multiple $12/7$ of the traceless focus quadrupole kernel $\mathbf{Q}_{\mathrm{Auric}} = \operatorname{diag}(-1/3, -1/3, +2/3)$:
   $$
   \mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}\!\left(-\frac{4}{7},\; -\frac{4}{7},\; +\frac{8}{7}\right) = \frac{12}{7}\,\mathbf{Q}_{\mathrm{Auric}}, \qquad \operatorname{Tr}\mathbf{Q}_{\mathrm{phys}}(5d^8) = 0.
   $$
5. **Closed-Shell $5d^{10}$ Five-Orbital Quadrupole Cancellation (`full_orbital_quadrupole`)**: When all five $d$ orbitals are doubly occupied (the 10-electron closed shell $5d^{10}$), the quadrupole contributions across the five magnetic channels $m \in \{-2,-1,0,1,2\}$ cancel identically:
   $$
   \mathbf{Q}_{\mathrm{phys}}(5d^{10}) = \operatorname{diag}(0, 0, 0) = \mathbf{0}.
   $$
6. **Adjoint Rotational Injectivity of Reduced Prime-Rotor Words (`reduced_words_adjoint_injective`)**: For any two reduced norm-5 words $u, v \in \mathcal{S}_5^*$, if their adjoint rotational actions $\mathrm{Ad}(\mathrm{evalQuat}(\cdot))$ on $\mathbb{Q}^3$ map the reference axes $e_x$ and $e_y$ to projectively equivalent directions, then the two historical words are letter-by-letter identical:
   $$
   \Big(\mathrm{Ad}(u)(e_x) \equiv \mathrm{Ad}(v)(e_x) \;\wedge\; \mathrm{Ad}(u)(e_y) \equiv \mathrm{Ad}(v)(e_y)\Big) \;\Longrightarrow\; u = v.
   $$
:::

::: proof
Part 1 evaluates $1^2 + (\pm 2)^2 + 0 + 0 = 5$ and $\kappa = 1/5$ directly on the six explicit coordinate quadruples $(1,\pm 2,0,0), (1,0,\pm 2,0), (1,0,0,\pm 2)$ of $\mathcal{S}_5$. Part 2 expands the Chebyshev character recurrence $E(k,0)=1$, $E(k,1)=4k-1$, and $E(k,2)=(4k-2)E(k,1)-E(k,0)+2k$ inside the rational ring to obtain $16k^2-12k+1$. Part 3 verifies the exact integer-ratio Hecke recurrence for $p=5$ across $n=1\dots 6$. Parts 4 and 5 sum the angular-momentum quadrupole matrix elements $\frac{2}{7}(l(l+1)-3m^2)$ across the five $d$ orbitals ($l=2$): for the closed shell $5d^{10}$, $\sum_{m=-2}^2 (6 - 3m^2) = (-6)+3+6+3+(-6) = 0$, giving exact zero; for $5d^8$ with one hole each at $m=\pm 2$, the net longitudinal quadrupole is $+8/7$ and the transverse components are $-4/7$. Part 6 uses the modulo-5 split-matrix homomorphism $\mathrm{split5} : \mathcal{H}(\mathbb{Z}) \to M_2(\mathbb{F}_5)$: each generator maps modulo 5 to a non-zero rank-one outer-product matrix, and a two-generator product vanishes modulo 5 if and only if the factors are conjugate inverses (`mod_five_product_zero`). Consequently, every non-empty reduced word $w$ evaluates to an integer quaternion not divisible by 5 and non-scalar (`reduced_word_non_scalar`). If $\mathrm{Ad}(u)=\mathrm{Ad}(v)$, the reduced form of $u^{-1}v$ must act trivially and hence be scalar, forcing the reduced difference word to be empty and proving $u = v$.
:::

## 5.2 Five-Phase Generation-Overcoming and the Golden Three-Valued Deficit: The Discrete Balance Law of (+1, 0, −1)

In classical Five-Phase (*Wuxing*) theory, system evolution is governed by two interlocking five-cycle graphs: **mutual generation** (*Xiangsheng*: Wood generates Fire, Fire generates Earth, Earth generates Metal, Metal generates Water, Water generates Wood—sequentially advancing and amplifying) and **mutual overcoming** (*Xiangke*: Wood overcomes Earth, Earth overcomes Water, Water overcomes Fire, Fire overcomes Metal, Metal overcomes Wood—skipping one step to damp and contract), maintaining an overall homeostatic balance summarized as "excess invites restraint, and restraint enables generation."

Within the arithmetic framework of OmegaMath, the golden integer ring $\mathbb{Z}[\varphi]$ of discriminant $\Delta = 5$ and the Fibonacci recurrence $F_{k+2} = F_{k+1} + F_k$ provide the minimal discrete realization of this "adjacent generation, two-step reduction" dynamics. By Zeckendorf's theorem, every natural number $v \in \mathbb{N}$ admits a unique representation as a sum of non-adjacent Fibonacci numbers. When two Zeckendorf-encoded states $v_1$ and $v_2$ interact additively, simultaneously occupied adjacent rungs $F_k + F_{k+1}$ coalesce upward into $F_{k+2}$ (like coalescent generation), whereas doubly occupied identical rungs $2F_k = F_{k+1} + F_{k-2}$ split bidirectionally upward and downward.

A remarkable arithmetic theorem ensues: although the Zeckendorf expansions of two large integers $v_1, v_2 \in \mathbb{N}$ may span hundreds of Fibonacci rungs and trigger intricate bidirectional carry cascades across the entire register, **the net carry deficit function $\mathrm{deficit}(v_1, v_2)$ is permanently confined to the three discrete values $\{-1, 0, +1\}$**!

- **$\mathrm{deficit}(v_1, v_2) = +1$ (Generative / Expansive Phase)**: downward splitting exceeds upward coalescence by a single unit;
- **$\mathrm{deficit}(v_1, v_2) = 0$ (Balanced / Harmonic Equilibrium Phase)**: generation and overcoming cancel exactly, leaving zero net deficit;
- **$\mathrm{deficit}(v_1, v_2) = -1$ (Overcoming / Coalescent Phase)**: two rungs merge via $F_k + F_{k+1} \to F_{k+2}$, reducing the net active weight by one.

This is the **Three-Valued Deficit Theorem (`deficit_three_valued`)** at the arithmetic foundation of Five-Phase homeostasis and golden angular deficit: no matter how nonlinearly carry waves propagate, a single interaction never diverges to $\pm 2$ or $\pm 3$, remaining strictly bounded within the ternary band $\{-1, 0, +1\}$.

## 5.3 The Nine Halls of Luoshu, the Chinese Remainder Theorem, and the Long-Division Remainder Invariant: The 36,500 Calendar Grid and the 36,501st Surplus Stone

Complementing the Five Phases are the **Nine Halls of *Luoshu*** and the **Chinese Remainder Theorem** (*Sunzi's Theorem* / Qin Jiushao's *Dayan Qiuyishu*) of classical calendrical astronomy. In the $3 \times 3$ *Luoshu* magic square:
$$
\mathbf{L}_{\mathrm{Luoshu}} = \begin{pmatrix} 4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6 \end{pmatrix},
$$
the central hall holds **$5$**, every row, column, and diagonal sums to **$15 = 3 \times 5$**, and the four diametrically opposite pairs surrounding the center ($1+9 = 2+8 = 3+7 = 4+6 = 10 = 2 \times 5$) are balanced symmetrically about $5$. Why can modulo $15 = 3 \times 5$ (Three Powers times Five Phases) or modulo $60 = 3 \times 4 \times 5$ (the sexagenary *Ganzhi* cycle: Three Powers times Four Images times Five Phases) losslessly encode two- and three-dimensional periodic coordinates?

The answer is the **Chinese Remainder Theorem Bijection (`chinese_remainder_bijective`)**: whenever two period moduli $m$ and $n$ are coprime ($\gcd(m,n) = 1$, such as $m=3$ for the Three Powers and $n=5$ for the Five Phases, or the coprime factors $5$ and $12$ of the sexagenary calendar), the canonical ring homomorphism from the composite cycle ring $\mathbb{Z}/(mn)\mathbb{Z}$ to the direct-product channel ring $(\mathbb{Z}/m\mathbb{Z}) \times (\mathbb{Z}/n\mathbb{Z})$ is **strictly bijective**! Every composite calendrical tick $t \pmod{15}$ corresponds uniquely to an orthogonal phase pair $(t \bmod 3,\; t \bmod 5)$ without a single bit of collision or ambiguity.

Furthermore, when two integer counts differ by $1$—satisfying the universal coprimality of consecutive integers $\gcd(N, N+1) = 1$—classical Chinese calendrical arithmetic and cosmological myth converge in the celebrated dictum **"The *Dayan* number is fifty, of which forty-nine are used"** and the opening myth of *Dream of the Red Chamber* (*Hongloumeng*): **"Nuwa smelted 36,501 stones to repair the sky, using 36,500 and leaving one surplus stone"**:

- In the ancient quarter-day (*Sifen*) calendar of $365\frac{1}{4}$ days per year, a hundred-year (four-era) cycle contains exactly **$N_{\mathrm{grid}} = 365 \times 100 = 36{,}500 = 2^2 \times 5^3 \times 73$** calendar slots (a composite grid incorporating the cube of the Five Phases, $5^3 = 125$);
- Yet the total count of stones smelted by Nuwa is **$N_{\mathrm{total}} = 36{,}501 = 3 \times 12{,}167 = 3 \times 23^3$**, leaving **1 unassimilated surplus stone at Qinggeng Peak**!
- Because $\gcd(36500, 36501) = 1$ and the denominator $q = 36{,}501$ is completely coprime to the decimal radix $b = 10 = 2 \times 5$ ($\gcd(10, 36501) = 1$), expanding the "surplus-one" rational fraction $p/q = 1/36501$ (or $36500/36501$) in base $b$ via long division is governed by the **Long-Division Prefix-Remainder Invariant (`long_division_invariant`)**:
  $$
  q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
  $$
  This exact Euclidean invariant guarantees that the remainder sequence $r_n \equiv b^n p \pmod q$ never vanishes to zero, instead driving an unerring periodic orbit inside the finite multiplicative unit group $(\mathbb{Z}/36501\mathbb{Z})^\times$—the arithmetic archetype of a recurring karmic or calendrical epoch!

We consolidate the Zeckendorf three-valued deficit theorem, the Chinese Remainder Theorem bijection, and the long-division prefix-remainder conservation law into the second core formalized theorem of this chapter.

::: {.theorem #thm-xuan-ch05-three-valued-deficit-and-crt-division title="Golden Three-Valued Carry Deficit, Chinese Remainder Bijection, and Repeating Long-Division Conservation Theorem" lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant"}
Within the formalized arithmetic and number-theory modules, the following three foundational theorems hold:

1. **Three-Valued Closure Law of the Golden Carry Deficit (`deficit_three_valued`)**: For every pair of natural numbers $v_1, v_2 \in \mathbb{N}$, the Zeckendorf golden carry deficit $\mathrm{deficit}(v_1, v_2)$ takes values exclusively in the ternary set $\{-1, 0, 1\}$:
   $$
   \forall\, v_1, v_2 \in \mathbb{N},\qquad \mathrm{deficit}(v_1, v_2) = -1 \;\lor\; \mathrm{deficit}(v_1, v_2) = 0 \;\lor\; \mathrm{deficit}(v_1, v_2) = 1.
   $$
2. **Canonical Bijection of the Chinese Remainder Theorem (`chinese_remainder_bijective`)**: For every pair of coprime natural numbers $m, n \in \mathbb{N}$ satisfying $\mathrm{Nat.Coprime}(m, n)$ ($\gcd(m,n)=1$), the canonical ring homomorphism `ZMod.castHom` from the product residue ring $\mathrm{ZMod}(m \cdot n)$ to the direct product $\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)$ is strictly bijective:
   $$
   \mathrm{Nat.Coprime}(m, n) \;\Longrightarrow\; \mathrm{Function.Bijective}\!\Big(\mathrm{ZMod}(m n) \longrightarrow \mathrm{ZMod}(m) \times \mathrm{ZMod}(n)\Big).
   $$
3. **Exact Prefix-Remainder Conservation Invariant of Long Division (`long_division_invariant`)**: For every radix $b \in \mathbb{N}$, dividend $p \in \mathbb{N}$, divisor $q \in \mathbb{N}$, and step count $n \in \mathbb{N}$, the $n$-step quotient prefix $\mathrm{longDivisionPrefix}(b,p,q,n)$ and the $n$-th remainder $\mathrm{remainder}(b,p,q,n)$ satisfy the exact Euclidean decomposition identity:
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
:::

::: proof
Part 1 analyzes the carry automaton of Zeckendorf addition on $(v_1, v_2)$: because the golden base satisfies $F_{k+2} = F_{k+1} + F_k$, each local coalescence merges two adjacent rungs into one higher rung (net weight change $-1$) while each double-occupancy split $2F_k = F_{k+1} + F_{k-2}$ preserves count (net weight change $0$), and boundary absorption traps at most $\pm 1$ net offset, confining the global deficit to $\{-1, 0, 1\}$. Part 2 uses $\gcd(m,n)=1 \implies \mathrm{lcm}(m,n) = m n$: if $x, y \in \mathrm{ZMod}(m n)$ agree modulo $m$ and modulo $n$, then $m \mid (x-y)$ and $n \mid (x-y)$, so $\mathrm{lcm}(m,n) = m n \mid (x-y)$, establishing injectivity; equality of finite cardinalities $|\mathrm{ZMod}(m n)| = m n = |\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)|$ (or explicit Bezout reconstruction) yields surjectivity. Part 3 proceeds by induction on the step count $n \in \mathbb{N}$: at $n=0$, the prefix is $0$ and the remainder is $p$, so $q\cdot 0 + p = b^0 p$; passing from $n$ to $n+1$, the new digit $d_{n+1} = (b \cdot r_n) / q$ and new remainder $r_{n+1} = (b \cdot r_n) \bmod q$ satisfy $q d_{n+1} + r_{n+1} = b r_n$, which combines with the updated prefix $P_{n+1} = b P_n + d_{n+1}$ to give $q P_{n+1} + r_{n+1} = b(q P_n + r_n) = b^{n+1} p$.
:::

## 5.4 Computational Audit and Historical Context: Norm-5 Hecke Trace Spectrum, Luoshu CRT Coordinates, and the Surplus Stone

The following worked example audits the key numerical invariants of @thm-xuan-ch05-norm-five-hecke-and-quadrupole and @thm-xuan-ch05-three-valued-deficit-and-crt-division: the eigenvalue decomposition of the $-19/25$ Hecke trace on the five-dimensional spin-2 shell, the *Luoshu* modulo-$15 = 3 \times 5$ Chinese Remainder coordinate table, and the long-division invariant for the $36{,}500 / 36{,}501$ sky-mending surplus stone.

::: {.example #ex-xuan-ch05-norm-five-traces-and-surplus-stone-audit title="Five-Dimensional Spin-2 Hecke Trace (−19/25), Luoshu Mod-15 CRT Bijection, and 36,501 Surplus-Stone Arithmetic Audit"}
1. **Eigenvalue Decomposition Audit of the $-19/25$ Trace on the Five-Dimensional Spin-2 Shell**:
   On the five-dimensional spin-2 ($l=2$, $\dim V_2 = 5$) rational harmonic space, the sum of the 6 norm-5 prime rotors $\mathcal{S}_5 = \{\boldsymbol{\pi}_{5,\pm x}, \boldsymbol{\pi}_{5,\pm y}, \boldsymbol{\pi}_{5,\pm z}\}$ splits under the degree-four harmonic eigenbasis (`lps_degree_four_eigenbasis`) into two orthogonal eigenspaces:
   - **Triply Degenerate Tangential Branch ($T_{2g}$ type, dimension 3, $d_{xy}, d_{yz}, d_{xz}$)**: the 6-generator sum acts on this three-dimensional subspace with unnormalized eigenvalue $-74/25$ (average single-rotor eigenvalue $-\frac{37}{75}$);
   - **Doubly Degenerate Axial Branch ($E_g$ type, dimension 2, $d_{x^2-y^2}, d_{z^2}$)**: the 6-generator sum acts on this two-dimensional subspace with unnormalized eigenvalue $+54/25$ (average single-rotor eigenvalue $+\frac{9}{25}$).
   Checking the five-dimensional total trace and the 6-generator normalized mean trace:
   $$
   \operatorname{Tr}_{V_2}\!\left(\sum_{g \in \mathcal{S}_5} \rho_2(g)\right) = 3 \times \left(-\frac{74}{25}\right) + 2 \times \left(+\frac{54}{25}\right) = \frac{-222 + 108}{25} = -\frac{114}{25}.
   $$
   Dividing by the generator count $|\mathcal{S}_5| = 6$ yields the single-rotor normalized spin-2 character trace:
   $$
   \tau_2 = \frac{1}{6} \times \left(-\frac{114}{25}\right) = -\frac{19}{25} = 16\left(\frac{1}{5}\right)^2 - 12\left(\frac{1}{5}\right) + 1 = \chi_2\!\left(\frac{1}{5}\right),
   $$
   in exact agreement with Parts 2 and 3 of @thm-xuan-ch05-norm-five-hecke-and-quadrupole! Moreover, the squared unnormalized Hecke eigenvalues strictly satisfy the Ramanujan spectral margin inequality (`lps_ramanujan_margins`): $\lambda^2 < (2\sqrt{5})^2 = 20$, since $(-74/25)^2 = 5476/625 \approx 8.7616 < 20$ and $(54/25)^2 = 2916/625 \approx 4.6656 < 20$.
2. ***Luoshu* Nine Halls and the $\mathrm{ZMod}(15) \cong \mathrm{ZMod}(3) \times \mathrm{ZMod}(5)$ Chinese Remainder Bijection Audit**:
   Take the coprime moduli $m = 3$ (Three Powers row modulus) and $n = 5$ (Five Phases hall modulus), with $\gcd(3,5) = 1$. Under the CRT bijection $x \mapsto (x \bmod 3,\; x \bmod 5)$, the nine *Luoshu* integers $x \in \{1,\dots,9\}$ map to 9 distinct residue pairs:
   - Central Hall $5 \mapsto (2, 0)$ (the zero-remainder Five-Phase anchor);
   - Four Cardinal Halls (the orthogonal *Yang* cross): *Kan* $1 \mapsto (1,1)$, *Zhen* $3 \mapsto (0,3)$, *Dui* $7 \mapsto (1,2)$, *Li* $9 \mapsto (0,4)$, with opposite pairs summing to $1+9 = 3+7 = 10 \equiv (1, 0) \pmod{(3,5)}$;
   - Four Corner Halls (the diagonal *Yin* web): *Kun* $2 \mapsto (2,2)$, *Xun* $4 \mapsto (1,4)$, *Qian* $6 \mapsto (0,1)$, *Gen* $8 \mapsto (2,3)$, with opposite pairs summing to $2+8 = 4+6 = 10 \equiv (1, 0) \pmod{(3,5)}$;
   - Every row, column, and diagonal triple sums to $S = 15 \mapsto (15 \bmod 3,\; 15 \bmod 5) = (0, 0)$, closing simultaneously to zero across both the Three-Powers and Five-Phases channels!
3. **Long-Division Invariant Audit for the $36{,}500$ Sky-Mending Grid and $q = 36{,}501$ Surplus Stone**:
   Set radix $b = 10$, dividend $p = 1$, and divisor $q = 36{,}501 = 3 \times 23^3$. Since $10^4 = 10{,}000 < 36{,}501 < 10^5 = 100{,}000$:
   - At step $n = 5$, $b^5 p = 100{,}000$. The quotient prefix is $\mathrm{longDivisionPrefix}(10, 1, 36501, 5) = \lfloor 100000 / 36501 \rfloor = 2$, and the remainder is $r_5 = 100000 - 2 \times 36501 = 26{,}998$. Verifying the conservation identity: $36501 \times 2 + 26998 = 73002 + 26998 = 100{,}000 = 10^5 \times 1$.
   - Taking the full sky-mending grid count $p = 36{,}500 = q - 1$ as dividend, since $36500 \equiv -1 \pmod{36501}$, the $n$-th remainder satisfies $r_n(36500) = q - r_n(1) = 36501 - r_n(1)$ for every $n$, demonstrating that the 36,500 used stones and the 1 rejected surplus stone form an exact **complementary remainder dual pair** modulo $36{,}501$.
:::

::: {.remark #rem-xuan-ch05-wuxing-luoshu-lps-literature title="Convergence of Zou Yan's Five Phases, Qin Jiushao's Dayan CRT Algorithm, and Lubotzky-Phillips-Sarnak Ramanujan Graphs"}
In the classical textual corpus, the Five-Phase generation-overcoming system was codified in Zou Yan's *Five Virtues Cycle* (*Zhongshi Wude*) and the *Shangshu Hongfan* ("First is Water, second is Fire, third is Wood, fourth is Metal, fifth is Earth"); the Nine Halls of *Luoshu* appear in the *Yiwei Qianzaodu* and Zhen Luan's commentary on *Shushu Jiyi* ("Nine-Hall calculation and Five-Phase parameters revolve like a cycle"); and the Chinese Remainder Theorem originated in the "Unknown Count of Objects" problem of *Sunzi Suanjing* before reaching its general modular solution in Qin Jiushao's *Shushu Jiuzhang* (*Mathematical Treatise in Nine Sections*, 1247). In modern pure mathematics, Edouard Zeckendorf proved the unique non-adjacent Fibonacci representation theorem in 1952, and in 1988 Alexander Lubotzky, Ralph Phillips, and Peter Sarnak published their celebrated construction of LPS Ramanujan graphs in *Combinatorica*, proving that the 6 Hurwitz integer quaternion generators of squared norm $p = 5$ form an optimal-spectral-gap free-group quantum expander on $S^3$. Together, @thm-xuan-ch05-norm-five-hecke-and-quadrupole and @thm-xuan-ch05-three-valued-deficit-and-crt-division reveal why classical image-number metaphysics had to introduce the prime **$5$** alongside $2^n$ binary *Bagua*: $p = 5$ is the unique minimal arithmetic pivot bridging finite Boolean crystal lattices to dense three-dimensional rational free-group evolution, five-dimensional spin-2 quadrupole anisotropy, and golden three-valued homeostatic balance.
:::
