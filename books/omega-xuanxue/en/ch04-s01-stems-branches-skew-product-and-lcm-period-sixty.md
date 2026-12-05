# 4.1 Ten Stems and Twelve Branches: Parity-Coupled Orbits, Skew-Product Minimal Period Sixty, and Xunkong Voids

In the [Chapter 4 introduction](ch04-sexagenary-periods-and-residues.md), we highlighted the central algebraic feature of the classical stem-branch calendar: although the Cartesian product of the **Ten Heavenly Stems** ($\mathbb{Z}/10\mathbb{Z}$) and the **Twelve Earthly Branches** ($\mathbb{Z}/12\mathbb{Z}$) has cardinality $10 \times 12 = 120$, the synchronous translation operator $T(s, b) = (s+1 \bmod 10,\; b+1 \bmod 12)$ starting from the *Jiǎzǐ* origin $(0, 0)$ visits only $60$ equal-parity states (the index-$2$ subgroup $\mathcal{G}_{60}$), and at the close of every ten-day stem cycle (one *xún*) leaves behind exactly $2$ unvisited branches—the structure known throughout classical calendrical astronomy, *Liuyao* hexagram divination, and *Qimen Dunjia* as **decade-void branches** (*xúnkōng* or *kōngwáng*).

In this section, we place stem-branch coupling within the rigorous framework of finite cyclic direct products, torsion-free homomorphism rigidity, and modular periodic return theory. First, we analyze how the factorizations $\mathbb{Z}/10\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$ and $\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ enforce the dyadic parity conservation law $s \equiv b \pmod 2$. Second, we pair this structure with Lean 4 verified theorems certifying the exact generator orders $m = 10$ and $m = 12$, the vanishing of every additive homomorphism from a finite cyclic calendar group into a torsion-free linear timeline, and the equivalence between global sequence periodicity and initial-state periodic return. Finally, we carry out an explicit hand audit of the six-decade *xúnkōng* shift operator and the $60 + 60$ coset partition of all $120$ stem-branch pairs.

---

## 4.1.1 Internal Group Factorizations of Stems and Branches, the Parity Quotient, and the Xunkong Operator

Why are there ten Heavenly Stems and twelve Earthly Branches? Viewed through the algebraic structures developed in Chapters 1–3:

- **The Ten Heavenly Stems ($\mathbb{Z}/10\mathbb{Z}$)** form the direct product of **Yin-Yang polarity** ($\mathbb{Z}/2\mathbb{Z}$) and the **Five Phases** ($\mathbb{Z}/5\mathbb{Z}$), $\mathbb{Z}/10\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$: *Jiǎ-Yǐ* are Wood (Yang Wood $0$, Yin Wood $1$), *Bǐng-Dīng* are Fire ($2, 3$), *Wù-Jǐ* are Earth ($4, 5$), *Gēng-Xīn* are Metal ($6, 7$), and *Rén-Guǐ* are Water ($8, 9$).
- **The Twelve Earthly Branches ($\mathbb{Z}/12\mathbb{Z}$)** form the direct product of the **Four Seasons / Four Images** ($\mathbb{Z}/4\mathbb{Z}$) and the **Three Seasonal Stages (Beginning, Middle, End)** ($\mathbb{Z}/3\mathbb{Z}$), $\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$, while projecting onto the binary parity quotient $\mathbb{Z}/12\mathbb{Z} \twoheadrightarrow \mathbb{Z}/2\mathbb{Z}$.

When both cycles advance synchronously by $+1$ per unit time, their shared greatest common divisor $\gcd(10, 12) = 2$ acts as a global **Yin-Yang Parity Lock** across Stems and Branches.

::: {.definition #def-xuan-ch04-s01-ganzhi-parity-subgroup-and-xunkong title="The Stem-Branch Product Space, Equal-Parity Subgroup G₆₀, Least-Common-Multiple Period, and Xunkong Void Map"}
(**MODEL**) On the direct product group $G_{120} := (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ of Heavenly Stems and Earthly Branches, we define four calendrical-algebraic structures:

1. **Synchronous Daily Step Generator and Least-Common-Multiple Return Period**: Define the synchronous unit step generator $\gamma := (1 \bmod 10,\; 1 \bmod 12) \in G_{120}$. At time step $t \in \mathbb{N}$, the state is $\gamma_t = (t \bmod 10,\; t \bmod 12)$, which returns simultaneously to $(0, 0)$ if and only if $10 \mid t$ and $12 \mid t$, yielding the minimal positive period:
   $$
   T_{\min} = \operatorname{lcm}(10, 12) = \frac{10 \times 12}{\gcd(10, 12)} = \frac{120}{2} = 60.
   $$
2. **Parity-Difference Homomorphism and the Legitimate Sexagenary Subgroup ($\mathcal{G}_{60}$)**: Define the parity-difference homomorphism $\pi_2 : G_{120} \to \mathbb{Z}/2\mathbb{Z},\; (s, b) \mapsto (b - s) \bmod 2$. Its kernel is the index-$2$ **sexagenary equal-parity subgroup**:
   $$
   \mathcal{G}_{60} := \ker(\pi_2) = \bigl\{(s, b) \in (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z}) \;\big|\; s \equiv b \pmod 2\bigr\}, \qquad |\mathcal{G}_{60}| = 60,
   $$
   while its non-trivial coset $\mathcal{G}_{60}^{\mathrm{odd}} := \pi_2^{-1}(\{1\}) = \{(s, b) \mid s \not\equiv b \pmod 2\}$ consists of the $60$ parity-forbidden pairs (such as *Jiǎchǒu* $(0, 1)$ and *Yǐzǐ* $(1, 0)$).
3. **Six-Decade Partition and the Decade-Void Map (`Xunkong`)**: Partition the sexagenary orbit $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$ by the stem period $p = 10$ into $6$ decades (*xún*, indexed by $u \in \{0, 1, 2, 3, 4, 5\}$ with stem offset $s \in \{0, \dots, 9\}$ and timestamp $t = 10u + s$). The **decade-head (*Jiǎ*-day) branch** of decade $u$ is $b_{\mathrm{head}}(u) := 10u \equiv -2u \pmod{12}$; the $10$ days of decade $u$ visit the branches $\{(-2u + s) \bmod 12 \mid 0 \le s \le 9\}$, leaving behind the two complementary **decade-void (*xúnkōng*) branches**:
   $$
   \operatorname{Xunkong}(u) := \bigl\{\,(-2u + 10) \bmod 12,\; (-2u + 11) \bmod 12\,\bigr\} = \bigl\{\,(-2u - 2) \bmod 12,\; (-2u - 1) \bmod 12\,\bigr\}.
   $$
4. **Periodic Return Point Predicate (`IsPeriodicPt`)**: For a step map $F : X \to X$, an initial state $x_0 \in X$, and a step count $k \in \mathbb{N}$, $x_0$ has periodic return time $k$ ($\operatorname{Function.IsPeriodicPt}\,F\,k\,x_0$) if $F^{[k]}(x_0) = x_0$.
:::

---

## 4.1.2 Cyclic Step Orders, Torsion-Free Homomorphism Rigidity, and Periodic Return Equivalence

To place stem-branch dynamics on a machine-checked footing, we anchor three fundamental properties in Lean 4: first, the exact generator orders $10$ and $12$ of the stem and branch unit steps; second, the rigidity theorem proving that any additive homomorphism from a finite cyclic calendar group $\operatorname{ZMod}\,n$ into a torsion-free linear timeline (such as $\mathbb{N}$, $\mathbb{Z}$, or $\mathbb{R}$) must vanish identically; and third, the dynamical bridge equating global sequence periodicity modulo $n$ with the return time of an initial state pair.

::: {.theorem #thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_order D5/S3/Arith/Congruence/CyclicTorsionFreeHomRigidity.zmod_hom_to_torsion_free_eq_zero" title="Exact Order of Cyclic Step Generators and Torsion-Free Homomorphism Rigidity"}
In the modules `CyclicPrimePowerAction` and `CyclicTorsionFreeHomRigidity`, finite cyclic calendar groups obey two exact theorems:

1. **Exact Period Order of Stem and Branch Generators (`generator_order`)**: For every natural modulus $m \in \mathbb{N}$, the canonical unit-step generator $\operatorname{generator}(m) = \operatorname{ofAdd}(1)$ of $\operatorname{Cyclic}(m) = \operatorname{Multiplicative}(\operatorname{ZMod}\,m)$ has exact order $m$:
   $$
   \forall m \in \mathbb{N}, \qquad \operatorname{orderOf}\bigl(\operatorname{generator}(m)\bigr) = m.
   $$
   Instantiating at $m = 10$ and $m = 12$ certifies that the Heavenly Stem unit step and the Earthly Branch unit step have minimal periods $10$ and $12$, respectively.
2. **Vanishing of Additive Homomorphisms from Finite Cyclic Groups to Torsion-Free Monoids (`zmod_hom_to_torsion_free_eq_zero`)**: Let $n \neq 0$, and let $A$ be any additive commutative monoid that is torsion-free ($[\operatorname{AddCommMonoid}\,A]$ and $[\operatorname{IsAddTorsionFree}\,A]$, such as $\mathbb{N}$, $\mathbb{Z}$, or $\mathbb{R}$). Then every additive homomorphism $f : \operatorname{ZMod}\,n \to_+ A$ is identically zero:
   $$
   \forall n \neq 0, \quad \forall f : \operatorname{ZMod}\,n \to_+ A, \qquad f = 0 \quad \bigl(\forall x \in \operatorname{ZMod}\,n,\; f(x) = 0_A\bigr).
   $$
:::

::: {.proof}
Clause (1) (`generator_order`) follows directly from `ZMod.addOrderOf_one m`. For clause (2) (`zmod_hom_to_torsion_free_eq_zero`), every element $x \in \operatorname{ZMod}\,n$ satisfies the characteristic annihilator identity $n \cdot x = 0$ (`ZModModule.char_nsmul_eq_zero n x`). Applying the additive homomorphism $f$ and using `map_nsmul` and `map_zero` gives $n \cdot f(x) = f(n \cdot x) = f(0) = 0_A$. Because $A$ is torsion-free (`IsAddTorsionFree A`) and $n \neq 0$, `nsmul_eq_zero_iff_right hn` forces $f(x) = 0_A$ for every $x$, proving $f = 0$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity], clause (2), captures an essential mathematical distinction in historical chronology: while the quotient projection from cumulative linear years $\mathbb{Z}$ onto the sexagenary cycle $\operatorname{ZMod}\,60$ is a surjective homomorphism $\mathbb{Z} \twoheadrightarrow \operatorname{ZMod}\,60$, no non-zero additive homomorphism can map in the reverse direction $\operatorname{ZMod}\,60 \to_+ \mathbb{Z}$! Reconstructing an absolute linear year from a cyclic *Jiazi* timestamp always requires specifying a non-homomorphic epoch quotient (the classical "Grand Epoch accumulation of years," *shàngyuán jīnián*).

The periods of the stems and of the branches are fixed by the orders of their generators. Running the two side by side, that is, applying $g_{10} \times g_{12}$ on the product space, turns the return question into a counting question: after $t$ steps, how many stem-branch pairs are back where they started? The next theorem says that the number of $t$-step fixed points of a product map is the product of the numbers for its two factors.

::: {.theorem #thm-xuan-ch04-s01-product-fixed-point-count lean="D5/S1/Dynamics/PeriodicOrbits/ProductClosure.fixed_count_prodMap" title="Multiplicativity of Fixed-Point Counts for Product Dynamics"}
Let $X, Y$ be finite types, let $f : X \to X$ and $g : Y \to Y$, and write $\operatorname{fixedCount}(h, n) := \#\{z \mid h^{[n]}(z) = z\}$. Then for every $n \in \mathbb{N}$,

$$
\operatorname{fixedCount}\bigl(\operatorname{Prod.map}(f, g),\, n\bigr) = \operatorname{fixedCount}(f, n) \cdot \operatorname{fixedCount}(g, n).
$$
:::

::: {.proof}
The $n$-th iterate of a product map acts componentwise, so $(x, y)$ is fixed by $\operatorname{Prod.map}(f, g)^{[n]}$ exactly when $x$ is fixed by $f^{[n]}$ and $y$ is fixed by $g^{[n]}$. This gives an explicit bijection between the $n$-step fixed points of the product map and the product of the $n$-step fixed-point sets of the two factors, and counting both sides yields the product law. The full proof is checked by the Lean kernel.
:::

Apply the theorem to $f = g_{10}$ and $g = g_{12}$ (each adding $1$): $g_{10}^{[t]}$ has $10$ fixed points on $\mathbb{Z}/10\mathbb{Z}$ when $10 \mid t$ and none otherwise, and likewise for the branches. So the synchronized step has $120$ fixed points after $t$ steps when $60 \mid t$ and none otherwise, and all $120$ stem-branch pairs share the minimal return period $60$ (hand derivation).

Next, we state the periodic return equivalence for the Fibonacci pair step on the modular plane $\operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$. It is not the stem-branch step itself, but another formalized instance of the principle that the global period is fixed by the return time of a single initial state.

::: {.theorem #thm-xuan-ch04-s01-periodic-return-and-companion-order lean="D5/S3/Arith/PisanoMatrixBridge.period_iff_return D5/S3/Arith/PisanoMatrixBridge.pisanoPeriod_eq_matrix_order" title="Equivalence of Global Modular Periodicity and Initial-State Return and Companion Matrix Order Theorem"}
In the modular periodic dynamics module `PisanoMatrixBridge`, let $n \in \mathbb{N}$ be a modulus and let $\operatorname{step} : \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n \to \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$ be the Fibonacci pair step $\operatorname{step}(a, b) = (b,\, a + b)$. The following two theorems hold:

1. **Equivalence of Global Shift Periodicity and Initial-Pair Return (`period_iff_return`)**: For any natural numbers $n$ and $k$, the Fibonacci sequence modulo $n$ satisfies $\operatorname{fib}(m + k) \bmod n = \operatorname{fib}(m) \bmod n$ at all times $m \in \mathbb{N}$ if and only if $k$ is a periodic return time of the initial state pair $(0, 1) \in \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$ under $\operatorname{step}$:
   $$
   \bigl(\forall m \in \mathbb{N},\; \operatorname{fib}(m + k) \bmod n = \operatorname{fib}(m) \bmod n\bigr) \;\Longleftrightarrow\; \operatorname{Function.IsPeriodicPt}\bigl(\operatorname{step},\, k,\, (0, 1)\bigr).
   $$
2. **Equality of Minimal Modular Period and Companion Matrix Order (`pisanoPeriod_eq_matrix_order`)**: For every modulus $n > 1$, the minimal positive period of the Fibonacci sequence modulo $n$ (the Pisano period) $\operatorname{pisanoPeriod}(n)$ equals the multiplicative order of the $2 \times 2$ companion matrix $Q = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} \in \operatorname{Matrix}(\operatorname{Fin}\,2, \operatorname{Fin}\,2, \operatorname{ZMod}\,n)$:
   $$
   \forall n > 1, \qquad \operatorname{pisanoPeriod}(n) = \operatorname{orderOf}\!\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}.
   $$
:::

::: {.proof}
For clause (1) (`period_iff_return`), the lemma `iterate_fib` establishes that $\operatorname{step}^{[k]}(0, 1) = (\operatorname{fib}(k) \bmod n,\, \operatorname{fib}(k+1) \bmod n)$. In the forward direction, evaluating $\operatorname{fib}(m+k) \equiv \operatorname{fib}(m) \pmod n$ at $m = 0$ and $m = 1$ yields $\operatorname{step}^{[k]}(0, 1) = (0, 1)$; in the reverse direction, $\operatorname{step}^{[k]}(0, 1) = (0, 1)$ implies $\operatorname{step}^{[m+k]}(0, 1) = \operatorname{step}^{[m]}(\operatorname{step}^{[k]}(0, 1)) = \operatorname{step}^{[m]}(0, 1)$ for all $m$, whose first component gives $\operatorname{fib}(m+k) \equiv \operatorname{fib}(m) \pmod n$. For clause (2) (`pisanoPeriod_eq_matrix_order`), the injective ring homomorphism `goldenMatrixHom` embeds consecutive state pairs into $2 \times 2$ matrices over $\operatorname{ZMod}\,n$, showing that $\operatorname{step}^{[k]}(0, 1) = (0, 1)$ holds if and only if $Q^k = I_2$ (`hstep_matrix`), so anti-symmetry of divisibility (`Nat.dvd_antisymm`) equates the minimal return period with $\operatorname{orderOf}(Q)$. The full proof is checked by the Lean kernel.
:::

Together with the skew-product minimal period theorem of the parent chapter ([@thm-xuan-ch04-skew-period-and-chinese-remainder], clause (1), `skew_minimalPeriod_zmod`), Theorem [@thm-xuan-ch04-s01-periodic-return-and-companion-order] demonstrates that across both commutative translation products $(\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ and the Fibonacci companion-matrix recurrence, global periodic invariance is completely governed by the return order of the initial state pair. The two facts come from different theorems; presenting them as one principle is a structural analogy (`MODEL`).

---

## 4.1.3 Worked Example: The $60 + 60$ Parity Coset Partition and the Six-Decade *Xunkong* Void Table

We now perform an explicit hand calculation verifying the $\operatorname{lcm}(10, 12) = 60$ return condition, the $60 + 60$ coset partition of $G_{120}$, and the backward-stepping law of the decade-void branches across all six *Jiǎ* decades.

::: {.example #ex-xuan-ch04-s01-six-xun-parity-and-void-branches title="Coset Partition of the 120 Stem-Branch Pairs, lcm(10,12)=60 Return Verification, and Six-Decade Xunkong Derivation (NUM)"}
1. **Simultaneous Return Condition and $\operatorname{lcm}(10, 12) = 60$**:
   By [@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity], clause (1), the stem generator $1 \in \mathbb{Z}/10\mathbb{Z}$ has order $10$ and the branch generator $1 \in \mathbb{Z}/12\mathbb{Z}$ has order $12$. Starting from $(0, 0)$ (*Jiǎzǐ*), the $t$-th state $(t \bmod 10,\; t \bmod 12)$ returns to $(0, 0)$ if and only if:
   $$
   \begin{cases}
   t \equiv 0 \pmod{10} \iff 10 \mid t, \\
   t \equiv 0 \pmod{12} \iff 12 \mid t
   \end{cases}
   \;\Longleftrightarrow\; \operatorname{lcm}(10, 12) \mid t.
   $$
   Since $10 = 2 \times 5$ and $12 = 2^2 \times 3$, we have $\gcd(10, 12) = 2$ and $\operatorname{lcm}(10, 12) = \frac{10 \times 12}{2} = 60$. Cross-checking via `skew_minimalPeriod_zmod` with base period $p = 10$, fiber modulus $q = 12$, and one-decade fiber sum $S = 10 \times 1 = 10 \pmod{12}$ gives the identical period $p \cdot \frac{q}{\gcd(q, S)} = 10 \times \frac{12}{\gcd(12, 10)} = 10 \times 6 = 60$. A count by [@thm-xuan-ch04-s01-product-fixed-point-count] confirms it: at $t = 30$ the stem factor has $10$ fixed points and the branch factor $0$, so the product is $0$; at $t = 60$ they have $10$ and $12$, so the product is $120$ and every stem-branch pair returns at once.

2. **The $60 + 60$ Parity Coset Partition of All $120$ Ordered Pairs**:
   Splitting the $10$ Stems into $5$ even Yang stems and $5$ odd Yin stems, and the $12$ Branches into $6$ even Yang branches and $6$ odd Yin branches, partitions $G_{120} = (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ into four blocks of size $5 \times 6 = 30$:

| Stem Polarity $\backslash$ Branch Polarity | **Yang Branches (even $b \in \{0,2,4,6,8,10\}$: *Zǐ, Yín, Chén, Wǔ, Shēn, Xū*, $6$)** | **Yin Branches (odd $b \in \{1,3,5,7,9,11\}$: *Chǒu, Mǎo, Sì, Wèi, Yǒu, Hài*, $6$)** |
| :---: | :---: | :---: |
| **Yang Stems (even $s \in \{0,2,4,6,8\}$: *Jiǎ, Bǐng, Wù, Gēng, Rén*, $5$)** | **Yang Stem + Yang Branch: $5 \times 6 = 30$ states** (in legitimate subgroup $\mathcal{G}_{60}$, $b-s \equiv 0 \pmod 2$) | **Yang Stem + Yin Branch: $5 \times 6 = 30$ states** (in forbidden odd coset $\mathcal{G}_{60}^{\mathrm{odd}}$, e.g., *Jiǎchǒu* $(0,1)$) |
| **Yin Stems (odd $s \in \{1,3,5,7,9\}$: *Yǐ, Dīng, Jǐ, Xīn, Guǐ*, $5$)** | **Yin Stem + Yang Branch: $5 \times 6 = 30$ states** (in forbidden odd coset $\mathcal{G}_{60}^{\mathrm{odd}}$, e.g., *Yǐzǐ* $(1,0)$) | **Yin Stem + Yin Branch: $5 \times 6 = 30$ states** (in legitimate subgroup $\mathcal{G}_{60}$, $b-s \equiv 0 \pmod 2$) |

   The two main-diagonal blocks sum to $30 + 30 = 60$ equal-parity states forming the legitimate sexagenary subgroup $\mathcal{G}_{60} = \langle (1, 1) \rangle$; the two off-diagonal blocks sum to $30 + 30 = 60$ opposite-parity states forming the translated coset $\mathcal{G}_{60}^{\mathrm{odd}} = (0, 1) + \mathcal{G}_{60}$. The two cosets are completely disjoint and each has period $60$.

3. **Modular Derivation of the Two Void Branches (*Xunkong*) Across the Six Decades**:
   In decade $u \in \{0, 1, 2, 3, 4, 5\}$, as the stem $s$ runs from $0$ (*Jiǎ*) to $9$ (*Guǐ*), the branch starts at $b_{\mathrm{head}}(u) = (-2u) \bmod 12$ and visits $10$ consecutive branches, leaving the two complementary branches $\operatorname{Xunkong}(u) = \{(-2u-2)\bmod 12,\; (-2u-1)\bmod 12\}$ unvisited:

   - $u=0$ (*Jiǎzǐ* decade, $t=0\dots 9$): head $b = 0$ (*Zǐ*), visits $0\dots 9$ (*Zǐ* to *Yǒu*), **void branches: $\{10:\text{*Xū*},\; 11:\text{*Hài*}\}$**;
   - $u=1$ (*Jiǎxū* decade, $t=10\dots 19$): head takes the first void branch $b = 10$ (*Xū*), visits $10,11,0\dots 7$ (*Xū* to *Wèi*), **void branches: $\{8:\text{*Shēn*},\; 9:\text{*Yǒu*}\}$**;
   - $u=2$ (*Jiǎshēn* decade, $t=20\dots 29$): head $b = 8$ (*Shēn*), visits $8\dots 5$ (*Shēn* to *Sì*), **void branches: $\{6:\text{*Wǔ*},\; 7:\text{*Wèi*}\}$**;
   - $u=3$ (*Jiǎwǔ* decade, $t=30\dots 39$): head $b = 6$ (*Wǔ*), visits $6\dots 3$ (*Wǔ* to *Mǎo*), **void branches: $\{4:\text{*Chén*},\; 5:\text{*Sì*}\}$**;
   - $u=4$ (*Jiǎchén* decade, $t=40\dots 49$): head $b = 4$ (*Chén*), visits $4\dots 1$ (*Chén* to *Chǒu*), **void branches: $\{2:\text{*Yín*},\; 3:\text{*Mǎo*}\}$**;
   - $u=5$ (*Jiǎyín* decade, $t=50\dots 59$): head $b = 2$ (*Yín*), visits $2\dots 11$ (*Yín* to *Hài*), **void branches: $\{0:\text{*Zǐ*},\; 1:\text{*Chǒu*}\}$**.

   Hence *xúnkōng* has a transparent arithmetic origin: because the branch fiber modulus $q = 12$ exceeds the stem base period $p = 10$ by $12 - 10 = 2$, every single-decade equivariant embedding of $\mathbb{Z}/10\mathbb{Z}$ into $\mathbb{Z}/12\mathbb{Z}$ misses a complement of size $2$, and this two-branch void shifts backward by $-2 \pmod{12}$ each decade, partitioning $\mathbb{Z}/12\mathbb{Z}$ into $6$ disjoint adjacent Yang-Yin branch pairs over the full $60$-step cycle.
:::

We summarize the six *Jiǎ* decade heads, timestamp intervals, modular shift formulas, decade-void branch pairs, and *Qimen Dunjia* Six-*Yi* correspondences in the table below:

| Decade $u \in \mathbb{Z}/6\mathbb{Z}$ | Decade Head $(s=0, b_{\mathrm{head}})$ | Sexagenary Index Range $t = 10u + s$ | Decade Tail $(s=9, b_{\mathrm{tail}})$ | Void Pair $\operatorname{Xunkong}(u)$ | *Qimen* "Six *Jia* Under Six *Yi*" |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$u = 0$** | ***Jiǎzǐ*** $(0, 0)$ | $0 \le t \le 9$ | *Guǐyǒu* $(9, 9)$ | ***Xū, Hài*** $\{10, 11\}$ | *Jiǎzǐ Wù* |
| **$u = 1$** | ***Jiǎxū*** $(0, 10)$ | $10 \le t \le 19$ | *Guǐwèi* $(9, 7)$ | ***Shēn, Yǒu*** $\{8, 9\}$ | *Jiǎxū Jǐ* |
| **$u = 2$** | ***Jiǎshēn*** $(0, 8)$ | $20 \le t \le 29$ | *Guǐsì* $(9, 5)$ | ***Wǔ, Wèi*** $\{6, 7\}$ | *Jiǎshēn Gēng* |
| **$u = 3$** | ***Jiǎwǔ*** $(0, 6)$ | $30 \le t \le 39$ | *Guǐmǎo* $(9, 3)$ | ***Chén, Sì*** $\{4, 5\}$ | *Jiǎwǔ Xīn* |
| **$u = 4$** | ***Jiǎchén*** $(0, 4)$ | $40 \le t \le 49$ | *Guǐchǒu* $(9, 1)$ | ***Yín, Mǎo*** $\{2, 3\}$ | *Jiǎchén Rén* |
| **$u = 5$** | ***Jiǎyín*** $(0, 2)$ | $50 \le t \le 59$ | *Guǐhài* $(9, 11)$ | ***Zǐ, Chǒu*** $\{0, 1\}$ | *Jiǎyín Guǐ* |

This table displays the exact fibration of $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$ over the base cycle $\mathbb{Z}/10\mathbb{Z}$ and the decade quotient $\mathbb{Z}/6\mathbb{Z}$: both the six decade heads and the six void-branch pairs trace order-$6$ orbits in $\mathbb{Z}/12\mathbb{Z}$ with stride $-2 \equiv 10 \pmod{12}$.

---

::: {.remark #rem-xuan-ch04-s01-oracle-bone-jiazi-and-xunkong-geometry title="Historical Notes: Shang Oracle-Bone Jiazi Tables, the Ten-Day Xun Institution, and the Quotient Geometry of Six Jia"}
The sexagenary day count and the ten-day *xún* are attested in the earliest corpus of Chinese writing—the late Shang dynasty oracle-bone inscriptions (*jiǎgǔwén*) from Anyang:

1. **Oracle-Bone Sexagenary Tables and the Ten-Day *Xun***: Complete sixty-*Jiazi* reference tables carved onto bovine scapulae (such as *Heji* 37986) arrange the $60$ stem-branch pairs in six vertical columns of $10$ days each, headed by *Jiǎzǐ, Jiǎxū, Jiǎshēn, Jiǎwǔ, Jiǎchén,* and *Jiǎyín*. The standard Shang divinatory formula *xún wáng huò* ("in the coming ten-day *xún* there will be no misfortune") takes one complete period of the base group $\mathbb{Z}/10\mathbb{Z}$ as its canonical forecasting horizon.
2. **"Concealing the Six *Jia* Under the Six *Yi*" and Void-Branch Accounting**: In the later "Three Styles" (*Sānshì*: *Taiyi*, *Qimen Dunjia*, and *Da Liuren*), the cardinality mismatch among $10$ Stems, $12$ Branches, and the $9$ Lo Shu Palaces is resolved by concealing the six decade heads (the "Six *Jiǎ*") behind the six *Yí* stems (*Wù, Jǐ, Gēng, Xīn, Rén, Guǐ*) while leaving *Yǐ, Bǐng, Dīng* as the "Three Wonders" (*Sānqí*, so that $6 + 3 = 9$ matches the Nine Palaces), and by tracking the $12 - 10 = 2$ unvisited branches per decade as the *kōngwáng* phase deficit. Definition [@def-xuan-ch04-s01-ganzhi-parity-subgroup-and-xunkong] and Example [@ex-xuan-ch04-s01-six-xun-parity-and-void-branches] show that both the halving of $120$ pairs to $60$ *Jiazi* and the two-branch decade void are direct arithmetic consequences of $\gcd(10, 12) = 2$ and $12 - 10 = 2$. In Section [4.2](ch04-s02-sunzi-chinese-remainder-bijection-and-erasure-decoding.md), we apply the Chinese Remainder Theorem of the *Sunzi Suanjing* and Qin Jiushao to factor $\mathbb{Z}/60\mathbb{Z}$ into the pairwise coprime channels $\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$ and prove exact minimum-distance and erasure-decoding theorems for redundant residue codes.
:::
