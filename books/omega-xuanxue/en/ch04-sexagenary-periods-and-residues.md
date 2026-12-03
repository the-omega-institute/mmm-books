# Chapter 4 Heavenly Stems, Earthly Branches, and the Sexagenary Calendar: Skew-Product Minimal Periods, Chinese Remainder Bijection, and Residue Erasure Recovery

> *"Ten Heavenly Stems and twelve Earthly Branches pair into the sixty Jiazi, cycling back to the beginning without a hair's breadth of discrepancy."* — Classical Calendrical Treatise

In the first three chapters, we traced the discrete algebraic structures of classical Chinese metaphysics from the atomic negation rigidity and orbit transversals of *Taiji* and *Yin-Yang*, through the Boolean hypercube $\mathbb{F}_2^6$, Hamming shells, and reversible XOR triangles of the eight trigrams and sixty-four hexagrams, to the cyclic generation and overcoming automorphisms of the Five Phases on $\mathbb{Z}_5$. When classical image-number learning (*xiàngshùxué*) moves from spatial hexagram configurations and five-phase transitions to chronological timekeeping and predictive reckoning (*shùshù*), a composite modular coordinate system that has structured Chinese calendrical astronomy for over three millennia takes center stage: the **Sexagenary Cycle** (*Liùshí Jiǎzǐ*), formed by coupling the **Ten Heavenly Stems** (*Shí Tiāngān*) with the **Twelve Earthly Branches** (*Shí'èr Dìzhī*).

From the stem-branch day counts inscribed on Shang dynasty oracle bones and the Jupiter-year cycles of the Han dynasty *Taichu* and *Santong* calendars to the Four Pillars (*Sìzhù Bāzì*: year, month, day, and hour) of classical fate calculation, the pairing of Stems and Branches obeys an exceptionless parity rule: although the Cartesian product of $10$ Stems and $12$ Branches contains $10 \times 12 = 120$ theoretical ordered pairs, the actual calendrical orbit visits only $60$ legitimate *Jiazi* states while permanently excluding the other $60$ opposite-parity pairs. Furthermore, when excavating damaged bamboo calendar slips or reconstructing incomplete pillar records in classical *shùshù*, under what arithmetic capacity conditions can an observer uniquely recover the true calendrical state after some modular residue channels have been erased?

This chapter grounds the stem-branch calendar in skew-product dynamical systems over finite cyclic groups and number-theoretic residue coding. First, the **skew-product minimal period theorem** (`skew_minimalPeriod_zmod`) proves that synchronous stepping with base period $p = 10$ and fiber modulus $q = 12$ yields a minimal period of $10 \cdot \frac{12}{\gcd(12, 10)} = 60$. Second, the **Chinese Remainder Theorem bijection** (`chinese_remainder_bijective`) decomposes the sexagenary ring $\mathbb{Z}_{60}$ into the coprime direct product $\mathbb{Z}_5 \times \mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3 \times \mathbb{Z}_5$, furnishing an explicit closed-form inversion formula from any compatible stem-branch pair $(a, b)$ to its unique sexagenary index $t \in \{0, \dots, 59\}$. Third, the **retained residue recovery criterion** (`retained_residue_recovery_iff_product_capacity`) and the **arbitrary coordinate erasure criterion** (`arbitrary_coordinate_erasure_criterion`) establish exact necessary and sufficient product-capacity bounds for unique state recovery under partial coordinate erasure.

The chapter is further developed across two specialized subchapters: in [4.1 Ten Stems and Twelve Branches: Parity-Coupled Orbits, Skew-Product Minimal Period Sixty, and Xunkong Voids](ch04-s01-stems-branches-skew-product-and-lcm-period-sixty.md), we combine the exact cyclic step order and torsion-free homomorphism rigidity theorem ([@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity]) with the periodic return and companion-matrix order equivalence theorem ([@thm-xuan-ch04-s01-periodic-return-and-companion-order]) to analyze the $60 + 60$ parity coset partition of all $120$ stem-branch pairs and the modular geometry of the two decade-void (*xúnkōng*) branches; in [4.2 Sunzi's Remainder Theorem, Coprime Chinese Remainder Bijections, and Single-Channel Residue Erasure Recovery](ch04-s02-sunzi-chinese-remainder-bijection-and-erasure-decoding.md), we prove the Chinese Remainder bijection and finite coprime window surjectivity theorem ([@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity]), the exact blind-coordinate minimum-distance formula and joint error-erasure unique decoding theorem ([@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding]), and the full-capacity distance-one collapse and pairwise-coprimality necessity theorem ([@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity]), linking the *Sunzi Suanjing* and Qin Jiushao's *Dayan Qiuyishu* directly to modern fault-tolerant Redundant Residue Number Systems.

---

## 4.1 Ten Heavenly Stems, Twelve Earthly Branches, and the Skew-Product Period Law: Why $10 \times 12$ Halves to Sixty *Jiazi*

In discrete modular arithmetic, the Ten Heavenly Stems (*Jiǎ, Yǐ, Bǐng, Dīng, Wù, Jǐ, Gēng, Xīn, Rén, Guǐ*) correspond to the cyclic additive group $\mathbb{Z}_{10} = \mathrm{ZMod}(10)$ (which factors by Yin-Yang parity $\mathbb{Z}_2$ and Five-Phase affiliation $\mathbb{Z}_5$ as $\mathbb{Z}_{10} \cong \mathbb{Z}_2 \times \mathbb{Z}_5$), while the Twelve Earthly Branches (*Zǐ, Chǒu, Yín, Mǎo, Chén, Sì, Wǔ, Wèi, Shēn, Yǒu, Xū, Hài*) correspond to $\mathbb{Z}_{12} = \mathrm{ZMod}(12)$ (which factors by seasonal quarter and triad as $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$). Indexing the Ten Stems by $a \in \{0, 1, \dots, 9\}$ (*Jiǎ* $= 0$, *Yǐ* $= 1, \dots,$ *Guǐ* $= 9$) and the Twelve Branches by $b \in \{0, 1, \dots, 11\}$ (*Zǐ* $= 0$, *Chǒu* $= 1, \dots,$ *Hài* $= 11$), each unit step of calendrical time (one day or one year) induces the synchronous translation map on $\mathbb{Z}_{10} \times \mathbb{Z}_{12}$:

$$
T(a, b) := \bigl((a + 1) \bmod 10,\; (b + 1) \bmod 12\bigr).
$$

Starting from the *Jiǎzǐ* origin $(a_0, b_0) = (0, 0)$, the state after $t$ steps is $(a_t, b_t) = (t \bmod 10,\; t \bmod 12)$. Why does this trajectory visit exactly $60$ states rather than the full product cardinality of $120$? Two complementary algebraic constraints govern the orbit:

1. **Yin-Yang Parity Conservation**: Because $\gcd(10, 12) = 2$, every time step $t \in \mathbb{Z}$ satisfies $a_t \equiv t \equiv b_t \pmod 2$, or equivalently
   $$
   (b_t - a_t) \equiv 0 \pmod 2.
   $$
   Consequently, the stem-branch trajectory is confined to the index-$2$ equal-parity subgroup $\mathcal{G}_{60} := \{(a, b) \in \mathbb{Z}_{10} \times \mathbb{Z}_{12} : a \equiv b \pmod 2\}$. Yang stems (even $a$: *Jiǎ, Bǐng, Wù, Gēng, Rén*) pair exclusively with Yang branches (even $b$: *Zǐ, Yín, Chén, Wǔ, Shēn, Xū*), whereas Yin stems (odd $a$: *Yǐ, Dīng, Jǐ, Xīn, Guǐ*) pair exclusively with Yin branches (odd $b$: *Chǒu, Mǎo, Sì, Wèi, Yǒu, Hài*).
2. **Skew-Product Minimal Period Amplification**: Viewing the Heavenly Stems as the base dynamical system $f : \mathbb{Z}_{10} \to \mathbb{Z}_{10},\, a \mapsto a + 1$ with base minimal period $p = 10$, and the Earthly Branches as a cyclic fiber of modulus $q = 12$ driven by the constant step increment $\phi(a) \equiv 1 \pmod{12}$, the total fiber displacement accumulated over one complete ten-day stem cycle (one *xún*) is $S = \sum_{j=0}^{9} 1 = 10 \equiv -2 \pmod{12}$. This arithmetic mismatch is the exact origin of the classical doctrine of **decade-void branches** (*xúnkōng* or *kōngwáng*): each ten-day *xún* exhausts all $10$ stems while advancing through only $10$ branches, leaving $2$ branches unvisited in that decade (for instance, in the *Jiǎzǐ* decade, *Xū* $= 10$ and *Hài* $= 11$ are void, so the next decade begins at *Jiǎxū* $(0, 10)$). By the skew-product minimal period law, the fiber and base return simultaneously to $(0, 0)$ after $\frac{q}{\gcd(q, S)} = \frac{12}{\gcd(12, 10)} = 6$ decades (the six *Jiǎ* decades: *Jiǎzǐ, Jiǎxū, Jiǎshēn, Jiǎwǔ, Jiǎchén, Jiǎyín*), yielding a total minimal period of $10 \times 6 = 60$.

::: {.viz src="ganzhi-residues" preset="orbit" height="500"}
**Stepping together, back to *Jiǎzǐ* after sixty steps.** The ten stems run down and the twelve branches across. From *Jiǎzǐ* $(0, 0)$ the stem and the branch each advance one place a day; the cyan cells are the days visited, numbered in order. Step $60$ is the first return to *Jiǎzǐ*, as the skew-product formula $10 \cdot 12 / \gcd(12, 10) = 60$ says; all $60$ cells visited have $a - b$ even, and no dark cell ($a - b$ odd) is ever touched, which is the parity conservation of item 1.
:::

We formalize the stem-branch skew-product orbit, the coprime Chinese Remainder decomposition, and the multi-modulus residue erasure code in the following definition.

::: {#def-xuan-ch04-ganzhi-skew-orbit-and-residue-code .definition title="Stem-Branch Skew-Product Orbits, Coprime Sexagenary Decomposition, and Multi-Modulus Residue Codes"}
(**MODEL**) Within the framework of finite cyclic dynamical systems and modular residue coding, we define three core structures for calendrical arithmetic:

1. **Cyclic-Fiber Skew Step (`skewStep`) and the Sexagenary Orbit**: Let $f : \alpha \to \alpha$ be a base map, $q \ge 1$ a fiber modulus, and $\phi : \alpha \to \mathrm{ZMod}(q)$ a step-increment map. The skew-product step is defined by $\mathrm{skewStep}(f, \phi)(x, y) := (f(x),\, y + \phi(x))$. Setting $\alpha = \mathrm{ZMod}(10)$, $f(a) = a + 1$, $q = 12$, and constant increment $\phi(a) = 1$, the orbit of $(0, 0)$ is the **sexagenary stem-branch orbit** $\mathcal{G}_{60} \subset \mathrm{ZMod}(10) \times \mathrm{ZMod}(12)$.
2. **Coprime Chinese Remainder Channels and Explicit Sexagenary Inversion**: A sexagenary timestamp $t \in \mathrm{ZMod}(60)$ projects onto the coprime factor channels $(u_5, b_{12}) := (t \bmod 5,\; t \bmod 12) \in \mathrm{ZMod}(5) \times \mathrm{ZMod}(12)$ (since $\gcd(5, 12) = 1$), or further via $\mathrm{ZMod}(12) \cong \mathbb{Z}_4 \times \mathbb{Z}_3$ onto the three pairwise coprime channels $(t \bmod 3,\; t \bmod 4,\; t \bmod 5)$. Given a parity-compatible stem-branch pair $a \in \{0, \dots, 9\}$ and $b \in \{0, \dots, 11\}$ satisfying $a \equiv b \pmod 2$, the unique sexagenary index $t \in \{0, \dots, 59\}$ is recovered by the six-decade offset formula:
   $$
   t(a, b) := a + 10 \cdot \left(\left(5 \cdot \frac{b - a}{2}\right) \bmod 6\right).
   $$
3. **Multi-Modulus Residue Coding and Erasure Recovery**: Let $\mathrm{Fin}\,K = \{0, 1, \dots, K - 1\}$ be a finite state space observed through $r$ pairwise coprime moduli $\mathbf{m} = (m_0, m_1, \dots, m_{r-1})$ ($\gcd(m_i, m_j) = 1$ for $i \neq j$). When some coordinates are erased so that only a subset $S \subseteq \{0, \dots, r - 1\}$ of channels is retained, the retained residue readout map is defined by:
   $$
   \mathrm{retainedResidue}_{S}(x) := (x \bmod m_i)_{i \in S} \;\in\; \prod_{i \in S} \mathrm{ZMod}(m_i), \qquad x \in \mathrm{Fin}\,K.
   $$
:::

The following theorem anchors the skew-product minimal period product formula and the Chinese Remainder ring bijection in frozen Lean 4 declarations.

::: {#thm-xuan-ch04-skew-period-and-chinese-remainder .theorem lean="D5/S1/Dynamics/PeriodicOrbits/SkewZModOrder.skew_minimalPeriod_zmod D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective" title="Skew-Product Minimal Period Law and Chinese Remainder Canonical Bijection"}
In the periodic-orbit dynamics and modular arithmetic modules, the following two theorems hold:

1. **Cyclic-Coordinate Skew-Product Minimal Period Formula (`skew_minimalPeriod_zmod`)**: Let $q \neq 0$, and let $x \in \alpha$ belong to a finite periodic orbit under $f : \alpha \to \alpha$ with positive base minimal period $p = \mathrm{minimalPeriod}(f, x) > 0$. Denote the sum of fiber increments over one base period by $S = \sum_{j \in \mathrm{Fin}\,p} \phi(f^{[j]}(x)) \in \mathrm{ZMod}(q)$, with natural-number representative $S_{\mathrm{nat}} = S.\mathrm{val}$. Then for every initial fiber coordinate $y \in \mathrm{ZMod}(q)$, the minimal period of the joint state $(x, y)$ under $\mathrm{skewStep}(f, \phi)$ is:
   $$
   \mathrm{minimalPeriod}\bigl(\mathrm{skewStep}(f, \phi),\, (x, y)\bigr) = p \cdot \frac{q}{\gcd(q,\, S_{\mathrm{nat}})}.
   $$
2. **Chinese Remainder Theorem Canonical Bijection (`chinese_remainder_bijective`)**: For any pair of coprime natural numbers $m, n \in \mathbb{N}$ satisfying $\mathrm{Nat.Coprime}(m, n)$ ($\gcd(m, n) = 1$), the canonical ring homomorphism from the composite residue ring $\mathrm{ZMod}(m \cdot n)$ to the product ring $\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)$ is bijective:
   $$
   \mathrm{Nat.Coprime}(m, n) \;\Longrightarrow\; \mathrm{Function.Bijective}\!\Big(\mathrm{ZMod}(m \cdot n) \longrightarrow \mathrm{ZMod}(m) \times \mathrm{ZMod}(n)\Big).
   $$
:::

::: proof
For part 1, the $k$-th iterate of the skew step returns the base coordinate to $x$ if and only if the base minimal period $p$ divides $k$, so that $k = m \cdot p$ for some $m \ge 1$. Over $m$ complete base periods, the fiber coordinate accumulates a net displacement of $m \cdot S \in \mathrm{ZMod}(q)$. In the cyclic additive group $\mathrm{ZMod}(q)$, $m \cdot S = 0$ holds if and only if the additive order $\frac{q}{\gcd(q, S_{\mathrm{nat}})}$ of $S$ divides $m$. Taking the least positive multiplier $m = \frac{q}{\gcd(q, S_{\mathrm{nat}})}$ yields the joint minimal period $p \cdot \frac{q}{\gcd(q, S_{\mathrm{nat}})}$. For part 2, coprimality $\gcd(m, n) = 1$ implies that simultaneous congruences $x \equiv y \pmod m$ and $x \equiv y \pmod n$ force $\mathrm{lcm}(m, n) = m \cdot n$ to divide $x - y$, proving injectivity; equality of finite cardinalities $|\mathrm{ZMod}(m \cdot n)| = m \cdot n = |\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)|$ then establishes bijectivity. The full proof is checked by the Lean kernel.
:::

---

## 4.2 Calendrical Residue Erasure and State Reconstruction: Product-Capacity and Fault-Tolerance Criteria

In historical calendar reconstruction, philological collation of damaged bamboo slips, and classical *shùshù* analysis, an observer frequently confronts **partially erased modular residue records**. For example, suppose a sexagenary state $t \in \mathrm{Fin}\,60$ is encoded across three pairwise coprime channels $(m_0, m_1, m_2) = (3, 4, 5)$ (whose product capacity is $3 \times 4 \times 5 = 60$), or across an extended four-channel coprime system $(m_0, m_1, m_2, m_3) = (3, 4, 5, 7)$ incorporating the seven-luminary cycle modulo $7$ (total product capacity $420$):

- If manuscript damage erases $s$ channels and leaves only the retained subset $S$, when do the surviving residues still uniquely determine the state $t \in \mathrm{Fin}\,K$?
- If the erased $s$ coordinates can occur at **arbitrary unknown positions** (worst-case erasure), what inequality must link the state cardinality $K$ and the retained channel count $r - s$?

The following theorem provides exact necessary and sufficient algebraic criteria for both questions: for a fixed retained subset $S$, unique recovery holds if and only if $K \le \prod_{i \in S} m_i$; against **arbitrary $s$-coordinate erasures**, unique recovery holds if and only if $K$ does not exceed the product of the **$r - s$ smallest coprime moduli**.

::: {#thm-xuan-ch04-residue-capacity-and-erasure-recovery .theorem lean="D5/S3/ConceptDynamics/ResidueCoding/RetainedResidueRecoveryCriterion.retained_residue_recovery_iff_product_capacity D5/S3/ConceptDynamics/ResidueCoding/ArbitraryCoordinateErasureCriterion.arbitrary_coordinate_erasure_criterion" title="Retained-Residue Product-Capacity Criterion and Arbitrary-Coordinate Erasure Recovery Theorem"}
In a pairwise coprime multi-channel residue coding system, unique state recoverability is governed by the following two necessary and sufficient criteria:

1. **Retained-Residue Recovery via Product Capacity (`retained_residue_recovery_iff_product_capacity`)**: Let $\{m_i\}_{i \in S}$ be a finite family of positive pairwise coprime moduli on a retained channel set $S$. The retained residue readout map $\mathrm{retainedResidue}_S : \mathrm{Fin}\,K \to \prod_{i \in S} \mathrm{ZMod}(m_i)$ is injective (allowing unique recovery of every state $x \in \mathrm{Fin}\,K$) if and only if the state-space size $K$ does not exceed the product capacity of the retained moduli:
   $$
   \mathrm{Function.Injective}(\mathrm{retainedResidue}_S) \;\Longleftrightarrow\; K \le \prod_{i \in S} m_i.
   $$
2. **Worst-Case Recovery under Arbitrary $s$-Coordinate Erasures (`arbitrary_coordinate_erasure_criterion`)**: Let $m : \mathrm{Fin}\,r \to \mathbb{N}$ be $r$ pairwise coprime moduli with $m_i \ge 2$ arranged in nondecreasing order ($m_0 \le m_1 \le \dots \le m_{r-1}$). For a given erasure budget $s \le r$, every state in $\mathrm{Fin}\,K$ is uniquely recoverable after erasing **any** $s$ coordinates (retaining any $r - s$ coordinates) if and only if $K$ is bounded by the product of the $r - s$ smallest moduli:
   $$
   \mathrm{ArbitraryErasureRecoverable}(m, K, s) \;\Longleftrightarrow\; K \le \prod_{j=0}^{r - s - 1} m_j.
   $$
:::

::: proof
For part 1, let $M_S = \prod_{i \in S} m_i$ denote the product of the retained moduli. Because the moduli $m_i$ ($i \in S$) are pairwise coprime, the multi-modulus Chinese Remainder Theorem implies that two natural numbers $x, y < K$ share the same residues modulo $m_i$ for all $i \in S$ if and only if $x \equiv y \pmod{M_S}$. If $K \le M_S$, then $|x - y| < M_S$ for all $0 \le x, y < K$, so $x \equiv y \pmod{M_S}$ forces $x = y$, making the readout injective; conversely, if $K > M_S$, then the distinct states $x = 0 \in \mathrm{Fin}\,K$ and $y = M_S \in \mathrm{Fin}\,K$ produce identical all-zero residues across $S$, violating injectivity. For part 2, part 1 shows that recoverability on a given $(r - s)$-element subset $S$ is equivalent to $K \le \prod_{i \in S} m_i$. Because $m_0 \le m_1 \le \dots \le m_{r-1}$ is nondecreasing, the minimum product over all $(r - s)$-element subsets is achieved by the first $r - s$ smallest moduli $\{m_0, \dots, m_{r-s-1}\}$; thus universal recovery across all possible $s$-erasures holds if and only if $K \le \prod_{j=0}^{r-s-1} m_j$. The full proof is checked by the Lean kernel.
:::

::: {.viz src="ganzhi-residues" preset="lose" height="500"}
**Erasing one channel turns one candidate into three.** The sexagenary days are recorded by the three residue channels $(3, 4, 5)$; the true day is *Jiǎzǐ*, $t = 0$ (amber frame), with code word $(0, 0, 0)$. Erasing mod 3 leaves $(?, 0, 0)$: the kept product is $4 \cdot 5 = 20 < 60$, and the cyan candidates are *Jiǎzǐ*, *Jiǎshēn* and *Jiǎchén* ($t = 0, 20, 40$, labelled as days $1, 21, 41$), whose residues mod 4 and mod 5 coincide. This is the case of part 1 of [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] in which the kept product falls below $K$ and the day cannot be recovered uniquely.
:::

---

## 4.3 Worked Audit and Historical Positioning: Sexagenary Inversion, Six-Decade Void Table, and Pillar Erasure Recovery

To visualize how the skew-product period amplification law $10 \times \frac{12}{\gcd(12, 10)} = 60$ interlocks with the Chinese Remainder isomorphism $\mathbb{Z}_{60} \cong \mathbb{Z}_3 \times \mathbb{Z}_4 \times \mathbb{Z}_5$, we first organize the sixty *Jiazi* across the six ten-day stem cycles (the "Six *Jiǎ* Decades," *Liùjiǎ xún*) in the structural audit table below:

| Decade Index $u \in \{0,\dots,5\}$ | Decade Head & Pair $(a,b)$ | Time Span $t = a + 10u$ | Decade Tail & Pair $(a,b)$ | Decade-Void Branches (*Xúnkōng*) | Head Mod-$(3,4,5)$ Residues $(t\bmod 3, t\bmod 4, t\bmod 5)$ |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **$u = 0$ (1st Decade)** | ***Jiǎzǐ*** $(0, 0)$ | $0 \sim 9$ | *Guǐyǒu* $(9, 9)$ | *Xū, Hài* $(10, 11)$ | $(0,\, 0,\, 0)$ |
| **$u = 1$ (2nd Decade)** | ***Jiǎxū*** $(0, 10)$ | $10 \sim 19$ | *Guǐwèi* $(9, 7)$ | *Shēn, Yǒu* $(8, 9)$ | $(1,\, 2,\, 0)$ |
| **$u = 2$ (3rd Decade)** | ***Jiǎshēn*** $(0, 8)$ | $20 \sim 29$ | *Guǐsì* $(9, 5)$ | *Wǔ, Wèi* $(6, 7)$ | $(2,\, 0,\, 0)$ |
| **$u = 3$ (4th Decade)** | ***Jiǎwǔ*** $(0, 6)$ | $30 \sim 39$ | *Guǐmǎo* $(9, 3)$ | *Chén, Sì* $(4, 5)$ | $(0,\, 2,\, 0)$ |
| **$u = 4$ (5th Decade)** | ***Jiǎchén*** $(0, 4)$ | $40 \sim 49$ | *Guǐchǒu* $(9, 1)$ | *Yín, Mǎo* $(2, 3)$ | $(1,\, 0,\, 0)$ |
| **$u = 5$ (6th Decade)** | ***Jiǎyín*** $(0, 2)$ | $50 \sim 59$ | *Guǐhài* $(9, 11)$ | *Zǐ, Chǒu* $(0, 1)$ | $(2,\, 2,\, 0)$ |

As the table makes transparent, each completed decade ($\Delta t = 10$) returns the Heavenly Stem to *Jiǎ* ($a = 0$, so $t \bmod 5 = 0$) while shifting the Earthly Branch coordinate in $\mathbb{Z}_{12}$ by $\Delta b \equiv 10 \equiv -2 \pmod{12}$. Consequently, the branch indices of the six decade heads step backward by two units at each decade ($0 \to 10 \to 8 \to 6 \to 4 \to 2$), exhausting all $6$ even Yang branches in $\mathbb{Z}_{12}$; simultaneously, the two unvisited "decade-void" branches step backward by two positions per decade, covering all $6 \times 2 = 12$ branches across the full cycle without overlap.

Building on this structure, the worked example below carries out an explicit hand calculation for [@thm-xuan-ch04-skew-period-and-chinese-remainder] and [@thm-xuan-ch04-residue-capacity-and-erasure-recovery], verifying both the closed-form sexagenary inversion formula (together with its parity exclusion rule) and the erasure-recovery thresholds on the $(3, 4, 5)$ and $(3, 4, 5, 7)$ residue channels.

::: {#ex-xuan-ch04-sexagenary-inversion-and-pillar-erasure .example title="Hand Audit of Sexagenary Stem-Branch Inversion, Parity Forbiddenness of Jiachou, and Multi-Modulus Erasure Recovery"}
1. **Explicit Inversion of Stem-Branch Pairs $(a, b)$ and Decade-Head Verification**:
   For any parity-compatible pair $(a, b) \in \{0, \dots, 9\} \times \{0, \dots, 11\}$ with $a \equiv b \pmod 2$, write $t = a + 10 u$ where $u \in \{0, \dots, 5\}$ indexes the decade (*xún*). Substituting $t \equiv b \pmod{12}$ yields $10 u \equiv b - a \pmod{12}$; dividing by $\gcd(10, 12) = 2$ gives $5 u \equiv \frac{b - a}{2} \pmod 6$. Since $5^2 = 25 \equiv 1 \pmod 6$ (so $5$ is its own multiplicative inverse modulo $6$), we obtain $u = \left(5 \cdot \frac{b - a}{2}\right) \bmod 6$:

   - ***Jiǎzǐ* ($a = 0$ *Jiǎ*, $b = 0$ *Zǐ*)**:
     $$
     \frac{b - a}{2} = \frac{0 - 0}{2} = 0 \;\Longrightarrow\; u = (5 \times 0) \bmod 6 = 0 \;\Longrightarrow\; t = 0 + 10 \times 0 = 0,
     $$
     giving index $0$ (the first stem-branch pair and head of the *Jiǎzǐ* decade).
   - ***Jiǎxū* ($a = 0$ *Jiǎ*, $b = 10$ *Xū*)**:
     $$
     \frac{b - a}{2} = \frac{10 - 0}{2} = 5 \;\Longrightarrow\; u = (5 \times 5) \bmod 6 = 25 \bmod 6 = 1 \;\Longrightarrow\; t = 0 + 10 \times 1 = 10,
     $$
     giving index $10$ (head of the second decade, confirming that after the $10$ steps of the *Jiǎzǐ* decade, branches *Xū* $= 10$ and *Hài* $= 11$ are left void).
   - ***Bǐngyín* ($a = 2, b = 2$) and *Bǐngzǐ* ($a = 2, b = 0$)**:
     For *Bǐngyín*, $b - a = 0 \implies u = 0 \implies t = 2$; for *Bǐngzǐ*, $\frac{0 - 2}{2} = -1 \equiv 5 \pmod 6 \implies u = (5 \times 5) \bmod 6 = 1 \implies t = 2 + 10 = 12$ (third day of the *Jiǎxū* decade).
   - ***Guǐhài* ($a = 9$ *Guǐ*, $b = 11$ *Hài*)**:
     $$
     \frac{b - a}{2} = \frac{11 - 9}{2} = 1 \;\Longrightarrow\; u = (5 \times 1) \bmod 6 = 5 \;\Longrightarrow\; t = 9 + 10 \times 5 = 59,
     $$
     giving index $59$ (the $60$-th and final state of the cycle, advancing at the next step $+1$ back to *Jiǎzǐ* $(0, 0)$).
   - **Parity Exclusion of *Jiǎchǒu* ($a = 0$ *Jiǎ*, $b = 1$ *Chǒu*)**:
     Because $b - a = 1 - 0 = 1 \not\equiv 0 \pmod 2$, the Yin-Yang parity invariant is violated; reducing the simultaneous congruences $t \equiv 0 \pmod{10}$ and $t \equiv 1 \pmod{12}$ modulo $\gcd(10, 12) = 2$ yields the contradiction $0 \equiv 1 \pmod 2$, proving that *Jiǎchǒu* and all opposite-parity pairs are unreachable in the sexagenary orbit.

2. **Erasure-Recovery Audit on $(3, 4, 5)$ versus $(3, 4, 5, 7)$ for $K = 60$**:

   - **Irredundant Three-Channel System $\mathbf{m} = (3, 4, 5)$ ($r = 3$)**:
     With zero erasures ($s = 0$), the product capacity is $3 \times 4 \times 5 = 60 \ge K = 60$. By [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] part 1, the complete residue triple $(r_3, r_4, r_5) = (t \bmod 3, t \bmod 4, t \bmod 5)$ uniquely recovers $t \in \mathrm{Fin}\,60$ via the explicit Chinese Remainder reconstruction formula:
     $$
     t = (40\,r_3 + 45\,r_4 + 36\,r_5) \bmod 60,
     $$
     where the orthogonal idempotent weights satisfy $40 \equiv 1 \pmod 3$, $45 \equiv 1 \pmod 4$, and $36 \equiv 1 \pmod 5$. Under a single-channel erasure ($s = 1$), however, the product of the $r - s = 2$ smallest moduli drops to $m_0 m_1 = 3 \times 4 = 12 < 60$ (and even the two largest yield $4 \times 5 = 20 < 60$): for instance, if the mod-$3$ channel is erased, the three distinct states $t = 0$ (*Jiǎzǐ*), $t = 20$ (*Jiǎshēn*), and $t = 40$ (*Jiǎchén*) all project to the same mod-$(4, 5)$ residue pair $(0, 0)$ and become indistinguishable.
   - **Single-Erasure-Resilient Four-Channel System $\mathbf{m} = (3, 4, 5, 7)$ ($r = 4$)**:
     Adjoining the seven-luminary modulus $7$ yields the nondecreasing coprime sequence $3 < 4 < 5 < 7$. Under an erasure budget of $s = 1$ arbitrary coordinate, the minimum product capacity across any $r - s = 3$ retained channels is the product of the three smallest moduli:
     $$
     \prod_{j=0}^{4-1-1} m_j = m_0 m_1 m_2 = 3 \times 4 \times 5 = 60 \ge K = 60.
     $$
     By [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] part 2, erasing **any** single channel from $(t \bmod 3, t \bmod 4, t \bmod 5, t \bmod 7)$—even the largest modulus $7$—still guarantees $100\%$ unique reconstruction of the sexagenary index $t \in \mathrm{Fin}\,60$. If $s = 2$ channels are erased simultaneously, the minimum retained product falls to $m_0 m_1 = 3 \times 4 = 12 < 60$, which can uniquely resolve at most $K \le 12$ states (a single Earthly Branch cycle).
:::

::: {#rem-xuan-ch04-sunzi-qinyi-and-calendrical-astronomy .remark title="Historical Notes: Sunzi Suanjing, Qin Jiushao's Dayan Qiuyishu, and Calendrical Grand Epoch Reckoning"}
The historical development of Chinese number theory was inextricably bound to stem-branch chronology and simultaneous modular congruences. Problem 26 in Volume 3 of the *Sunzi Suanjing* (*Master Sun's Mathematical Manual*, c. 4th-5th century CE) posed the celebrated "things of unknown number" (*wù bù zhī shù*) problem for the pairwise coprime moduli $(3, 5, 7)$ (product period $105$), supplying the explicit orthogonal idempotent multipliers $70 \equiv 1 \pmod 3$, $21 \equiv 1 \pmod 5$, and $15 \equiv 1 \pmod 7$. From the Han dynasty *Santong Calendar* and Yi Xing's Tang dynasty *Dayan Calendar* to Qin Jiushao's *Shushu Jiuzhang* (*Mathematical Treatise in Nine Sections*, 1247 CE), calendrical astronomers computing the "Grand Epoch accumulation of years" (*shàngyuán jīnián*)—which aligns sexagenary day cycles (modulus $60$) with synodic lunar months and tropical solar years—developed the **Dayan Method of Seeking Unity** (*Dàyǎn qiúyīshù*). Qin Jiushao's algorithm not only solved general pairwise coprime systems via Euclidean reciprocal reduction, but also systematically reduced non-coprime moduli (such as the stem modulus $10$ and branch modulus $12$) to coprime factors (such as $5$ and $12$) whenever their parity compatibility condition was satisfied. Through [@thm-xuan-ch04-skew-period-and-chinese-remainder] and [@thm-xuan-ch04-residue-capacity-and-erasure-recovery], this classical calendrical tradition is placed on a machine-verified foundation of skew-product periodic dynamics and erasure-resilient residue coding.
:::

The skew-product period, the decade voids and the residue erasures of this chapter can all be tried in the full lab below: the orbit scene shows the synchronized steps and the two orbits from *Jiǎzǐ* and *Jiǎchǒu*, the void scene shows the two void branches of each of the six decades, and the residue scene switches between the channel sets $(3, 4, 5)$ and $(3, 4, 5, 7)$, erases any channel and picks the true day among the $60$.

::: {.viz src="ganzhi-residues" height="500"}
The full lab of stem-branch residues. The three scenes share one rail, and the experiment cards on the left are the figures cited in this chapter and in Sections 4.1 and 4.2; every number on the page is computed by enumerating the $60$ days or the $120$ stem-branch pairs, a numerical illustration only, while the theorems rest on the frozen declarations listed on the right.
:::
