# 4.2 Sunzi's Remainder Theorem, Coprime Chinese Remainder Bijections, and Single-Channel Residue Erasure Recovery

In Section [4.1](ch04-s01-stems-branches-skew-product-and-lcm-period-sixty.md), we saw that because the Ten Heavenly Stems ($\mathbb{Z}/10\mathbb{Z}$) and Twelve Earthly Branches ($\mathbb{Z}/12\mathbb{Z}$) share the greatest common divisor $\gcd(10, 12) = 2$, their synchronous daily step restricts to the index-$2$ equal-parity subgroup—the sexagenary ring $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$. Once inside $\mathbb{Z}/60\mathbb{Z}$, the prime-power factorization $60 = 2^2 \times 3 \times 5 = 4 \times 3 \times 5$ endows the sexagenary cycle with a three-channel pairwise coprime decomposition:
$$
\mathbb{Z}/60\mathbb{Z} \;\cong\; (\mathbb{Z}/4\mathbb{Z}) \times (\mathbb{Z}/3\mathbb{Z}) \times (\mathbb{Z}/5\mathbb{Z}).
$$

From the celebrated "things of unknown number" (*wù bù zhī shù*) problem in Volume 3 of the *Sunzi Suanjing* (*Master Sun's Mathematical Manual*, moduli $3, 5, 7$, product $105$) to Qin Jiushao's *Dayan Qiuyishu* (*Dayan Method of Seeking Unity*) in the *Shushu Jiuzhang* (1247 CE), classical Chinese mathematics developed a complete algorithmic theory of **Residue Number Systems (RNS)**. When this theory is applied to reconstructing damaged calendrical bamboo slips or partially erased stem-branch inscriptions, a fundamental coding-theoretic question arises: **why does a full-capacity Chinese Remainder code at $K = \prod_{i=0}^{n-1} m_i$ always have minimum Hamming distance $d = 1$ (offering zero erasure or error tolerance) despite being bijective, and what exact equation relating the dynamic range $K$, the blind-coordinate count, and redundant coprime moduli governs unique recovery under single-channel erasures ($s = 1$) or joint errors and erasures ($2e + s < d$)?**

In this section, we resolve these questions using Lean 4 verified theorems on the Chinese Remainder bijection, finite coprime window surjectivity, Redundant Residue Number System (RRNS) dynamic range and exact minimum Hamming distance, joint error-erasure unique decoding, and full-capacity distance collapse.

---

## 4.2.1 Redundant Residue Number Systems (RRNS), Blind Coordinates, and Minimum Hamming Distance

To analyze *Sunzi*-type congruence systems and calendrical residue channels within modern algebraic coding theory, we introduce the formal definitions of residue codewords, prefix modulus products, minimum Hamming distance, and maximum blind-coordinate counts from `ResidueCodeDynamicRange` and `ExactResidueCodeMinimumDistance`.

::: {.definition #def-xuan-ch04-s02-rrns-dynamic-range-and-blind-count title="Multi-Modulus Residue Codewords, Prefix Modulus Products, Maximum Blind-Coordinate Count, and Minimum Hamming Distance"}
(**MODEL**) Let $m : \mathbb{N} \to \mathbb{N}$ be a sequence of moduli, $n \in \mathbb{N}$ the number of channels, and $K \in \mathbb{N}$ the message dynamic range (representing the message set $\{0, 1, \dots, K - 1\}$). We define four coding-theoretic objects:

1. **Residue Codeword (`residueWord`) and Finite Window Reading (`windowReading`)**: The length-$n$ residue codeword of a natural number $x \in \mathbb{N}$ is
   $$
   \operatorname{residueWord}(m, n, x) : \operatorname{Fin}\,n \to \mathbb{N}, \qquad i \longmapsto x \bmod m(i);
   $$
   for any finite modulus window $W \subset \mathbb{N}$ (`window : Finset ℕ`), the window reading of step $x \in \mathbb{N}$ is $\operatorname{windowReading}(W, x) := (x \bmod w)_{w \in W} \in \prod_{w \in W} \operatorname{ZMod}\,w$.
2. **Prefix Modulus Product (`prefixProduct`) and Universal Distance Bound (`MinDistanceAtLeast`)**: The product of the first $k$ moduli is $\operatorname{prefixProduct}(m, k) := \prod_{i \in \operatorname{Fin}\,k} m(i)$; the predicate $\operatorname{MinDistanceAtLeast}(m, n, K, d)$ asserts that every ordered pair of distinct legal messages $0 \le x < y < K$ has codeword Hamming distance at least $d$:
   $$
   \operatorname{MinDistanceAtLeast}(m, n, K, d) \;:\Longleftrightarrow\; \forall x, y \in \mathbb{N},\; x < y < K \longrightarrow d \le \operatorname{hammingDist}\bigl(\operatorname{residueWord}(m, n, x),\, \operatorname{residueWord}(m, n, y)\bigr).
   $$
3. **Exact Residue-Code Minimum Distance (`residueMinimumDistance`)**: At dynamic range $K$, the infimum (minimum) of Hamming distances over all distinct message pairs $0 \le x < y < K$:
   $$
   \operatorname{residueMinimumDistance}(m, n, K) := \inf\bigl\{\operatorname{hammingDist}\bigl(\operatorname{residueWord}(m, n, x),\, \operatorname{residueWord}(m, n, y)\bigr) \;\big|\; x < y < K\bigr\}.
   $$
4. **Maximum Blind-Coordinate Count (`maximumBlindCoordinateCount`)**: The largest cardinality of a coordinate subset $S \subseteq \operatorname{Fin}\,n$ whose modulus product is strictly smaller than the dynamic range $K$ (so that agreement on $S$ alone cannot rule out collisions below $K$):
   $$
   \operatorname{maximumBlindCoordinateCount}(m, n, K) := \max\Bigl\{|S| \;\Big|\; S \subseteq \operatorname{Fin}\,n \;\wedge\; \prod_{i \in S} m(i) < K\Bigr\}.
   $$
:::

---

## 4.2.2 Chinese Remainder Bijection, Finite Window Surjectivity, and Subset Agreement Divisibility

Why does the *Sunzi Suanjing* algorithm find a natural-number solution for every target residue tuple on a pairwise coprime window, and why do two messages agree on a selected subset of coprime channels if and only if the product of those selected moduli divides their difference? The following theorem establishes all three properties in Lean 4.

::: {.theorem #thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity lean="D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective D5/S0/Observation/FiniteWindowCRTIndistinguishability.finite_window_cannot_separate_shift D5/S3/Arith/Coding/ResidueCodeDynamicRange.agree_on_iff_prod_dvd" title="Chinese Remainder Bijection, Finite Coprime Window Surjectivity, and Selected-Channel Product Divisibility"}
In the modules `ChineseRemainder`, `FiniteWindowCRTIndistinguishability`, and `ResidueCodeDynamicRange`, the following three theorems hold:

1. **Canonical Chinese Remainder Bijection for Two Coprime Moduli (`chinese_remainder_bijective`)**: For any coprime natural numbers $m, n \in \mathbb{N}$ ($\operatorname{Nat.Coprime}\,m\,n$), the canonical ring homomorphism from $\operatorname{ZMod}(m \cdot n)$ to $\operatorname{ZMod}\,m \times \operatorname{ZMod}\,n$ is bijective:
   $$
   \operatorname{Nat.Coprime}\,m\,n \;\Longrightarrow\; \operatorname{Function.Bijective}\!\Bigl(\operatorname{ZMod}(m \cdot n) \longrightarrow \operatorname{ZMod}\,m \times \operatorname{ZMod}\,n\Bigr).
   $$
2. **Global Surjectivity of Readings on a Finite Pairwise-Coprime Window (`finite_window_cannot_separate_shift`)**: Let $W \subset \mathbb{N}$ be a finite window of positive integers ($\forall w \in W,\, 0 < w$) that are pairwise coprime ($\operatorname{Set.Pairwise}\,W\,\operatorname{Nat.Coprime}$). Then the window reading map $\operatorname{windowReading}(W) : \mathbb{N} \to \prod_{w \in W} \operatorname{ZMod}\,w$ is surjective (every residue tuple on $W$ is realized along the standard natural-number walk):
   $$
   \operatorname{Function.Surjective}\bigl(\operatorname{windowReading}(W)\bigr).
   $$
3. **Equivalence of Selected-Channel Agreement and Modulus-Product Divisibility (`agree_on_iff_prod_dvd`)**: Let $f : \operatorname{Fin}\,k \hookrightarrow \operatorname{Fin}\,n$ select $k$ pairwise coprime moduli ($\forall i \neq j,\, \operatorname{Nat.Coprime}(m(f(i)), m(f(j)))$). For any natural numbers $x \le y$, the residue codewords of $x$ and $y$ agree on all selected coordinates $f(i)$ if and only if the product of the selected moduli divides $y - x$:
   $$
   \bigl(\forall i \in \operatorname{Fin}\,k,\; \operatorname{residueWord}(m, n, x)(f(i)) = \operatorname{residueWord}(m, n, y)(f(i))\bigr) \;\Longleftrightarrow\; \left(\prod_{i \in \operatorname{Fin}\,k} m(f(i))\right) \;\Big|\; (y - x).
   $$
:::

::: {.proof}
Clause (1) (`chinese_remainder_bijective`) follows immediately from the ring equivalence `ZMod.chineseRemainder`. For clause (2) (`finite_window_cannot_separate_shift`), given any target tuple $\operatorname{target} \in \prod_{w \in W} \operatorname{ZMod}\,w$, `Nat.chineseRemainderOfFinset` constructs a natural number $\operatorname{crt} \in \mathbb{N}$ congruent to $(\operatorname{target}\,w).\operatorname{val}$ modulo $w$ for every $w \in W$, proving $\operatorname{windowReading}(W, \operatorname{crt}) = \operatorname{target}$. For clause (3) (`agree_on_iff_prod_dvd`), the forward implication combines the pairwise coprime divisibilities $m(f(i)) \mid (y - x)$ into product divisibility $\prod_i m(f(i)) \mid (y - x)$ via `Fintype.prod_dvd_of_coprime`; the reverse implication uses `Finset.dvd_prod_of_mem` to recover each coordinate congruence. The full proof is checked by the Lean kernel.
:::

::: {.viz src="ganzhi-residues" preset="sieve" height="500"}
**Three residues leave only *Wùchén*.** The ten stems run down and the twelve branches across; the column heads give each branch's residues mod 3 and mod 4, and the row heads each stem's residue mod 5. The true day is *Wùchén*, $t = 4$ (amber frame), with code word $(t \bmod 3, t \bmod 4, t \bmod 5) = (1, 0, 4)$. With all three channels kept, two days have the same word exactly when $3 \cdot 4 \cdot 5 = 60$ divides their difference (clause (3)), so of the $60$ days only *Wùchén* remains a cyan candidate and every dark cell is ruled out by some channel; the idempotent formula $40 \cdot 1 + 45 \cdot 0 + 36 \cdot 4 = 184 \equiv 4 \pmod{60}$ gives the same day.
:::

---

## 4.2.3 Exact Minimum Hamming Distance, Joint Error-Erasure Decoding, and Full-Capacity Distance Collapse

Building on [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity], clause (3), we now establish three foundational coding-theoretic results:

1. The exact dynamic-range threshold $K \le \prod_{i=0}^{n-d} m(i)$ required for a residue code to achieve minimum Hamming distance at least $d$;
2. The exact identity $\operatorname{residueMinimumDistance}(m, n, K) = n - \operatorname{maximumBlindCoordinateCount}(m, n, K)$ and the unique decoding guarantee under $s$ known erasures and $e$ unknown errors whenever $2e + s < d$;
3. The boundary theorems showing that at full Chinese Remainder capacity $K = \prod_{i=0}^{n-1} m(i)$, the minimum distance always collapses to $d = 1$ (with $n - 1$ blind coordinates), and that dropping pairwise coprimality collapses the minimum distance further to $d = 0$.

::: {.theorem #thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding lean="D5/S3/Arith/Coding/ResidueCodeDynamicRange.maximum_dynamic_range_iff_min_distance D5/S3/Arith/Coding/ExactResidueCodeMinimumDistance.exact_residue_code_minimum_distance D5/S3/Arith/Coding/ErrorErasureUniqueDecoding.error_erasure_unique_decoding" title="Maximum Dynamic-Range Distance Criterion, Exact Blind-Coordinate Distance Formula, and Joint Error-Erasure Unique Decoding"}
In the modules `ResidueCodeDynamicRange`, `ExactResidueCodeMinimumDistance`, and `ErrorErasureUniqueDecoding`, the following three theorems hold:

1. **Equivalence of Minimum Distance $d$ and Prefix-Product Dynamic Range (`maximum_dynamic_range_iff_min_distance`)**: Let $1 \le d \le n$ and let $m(0) \le m(1) \le \dots \le m(n-1)$ be positive nondecreasing pairwise coprime moduli. Then the residue code on $[0, K)$ has minimum Hamming distance at least $d$ if and only if $K$ does not exceed the product of the first $n - d + 1$ smallest moduli:
   $$
   \operatorname{MinDistanceAtLeast}(m, n, K, d) \;\Longleftrightarrow\; K \le \operatorname{prefixProduct}(m, n - d + 1) = \prod_{i=0}^{n - d} m(i).
   $$
2. **Exact Minimum Distance Equals Code Length Minus Maximum Blind-Coordinate Count (`exact_residue_code_minimum_distance`)**: For strictly increasing pairwise coprime moduli $2 \le m(0) < m(1) < \dots < m(n-1)$ and dynamic range $2 \le K \le \operatorname{prefixProduct}(m, n)$, the exact minimum Hamming distance satisfies:
   $$
   \operatorname{residueMinimumDistance}(m, n, K) = n - \operatorname{maximumBlindCoordinateCount}(m, n, K).
   $$
3. **Unique Decoding Under Joint Errors and Erasures (`error_erasure_unique_decoding`)**: Let $C \subseteq (\operatorname{Fin}\,n \to \alpha)$ be a code over a decidable-equality alphabet $\alpha$ with minimum Hamming distance at least $d$ ($\operatorname{MinDistanceAtLeast}\,C\,d$). If an erased coordinate set $\operatorname{erased} \subseteq \operatorname{Fin}\,n$ has cardinality $|\operatorname{erased}| \le s$ and the error budget $e$ and erasure budget $s$ satisfy
   $$
   2e + s < d,
   $$
   then for every true codeword $\operatorname{trueWord} \in C$ and received word $\operatorname{received}$ having at most $e$ disagreements outside $\operatorname{erased}$, $\operatorname{trueWord}$ is the **unique** codeword in $C$ within $e$ disagreements of $\operatorname{received}$ outside $\operatorname{erased}$ ($\exists!\,\operatorname{candidate} \in C$). In particular, for pure erasure decoding ($e = 0$), any $s < d$ erased channels are uniquely recoverable.
:::

::: {.proof}
For clause (1) (`maximum_dynamic_range_iff_min_distance`), set $k = n - d + 1$ and $P_k = \operatorname{prefixProduct}(m, k)$. If $K > P_k$, then $x = 0$ and $y = P_k < K$ agree on the first $k$ channels, leaving at most $n - k = d - 1 < d$ differing coordinates; conversely, if $K \le P_k$ and some $0 \le x < y < K$ had Hamming distance $< d$, then $x$ and $y$ would agree on at least $k = n - d + 1$ coordinates, so by `agree_on_iff_prod_dvd` the product $M_S$ of those $k$ moduli would divide $y - x > 0$, contradicting $P_k \le M_S \le y - x < K \le P_k$. Clause (2) (`exact_residue_code_minimum_distance`) uses `maximumBlindCoordinateCount_prefix_bounds` to bracket $K$ between $\operatorname{prefixProduct}(m, b) < K \le \operatorname{prefixProduct}(m, b + 1)$ for $b = \operatorname{maximumBlindCoordinateCount}(m, n, K)$ and applies clause (1) to obtain $d = n - b$. For clause (3) (`error_erasure_unique_decoding`), any candidate codeword $\operatorname{candidate} \in C$ with $\le e$ disagreements outside $\operatorname{erased}$ can differ from $\operatorname{trueWord}$ only on $\operatorname{erased} \cup (\operatorname{trueErrors} \cup \operatorname{candidateErrors})$, whose cardinality is at most $s + e + e = 2e + s < d$; since distinct codewords in $C$ have distance $\ge d$, `codeword_eq_of_hammingDist_lt` forces $\operatorname{candidate} = \operatorname{trueWord}$. The full proof is checked by the Lean kernel.
:::

We now state the boundary theorem proving why full-capacity Chinese Remainder coding has minimum distance $1$ and why pairwise coprimality is indispensable.

::: {.theorem #thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity lean="D5/S3/Arith/Coding/FullCRTBlindCountAndDistance.full_crt_blind_count_distance_and_detection_limit D5/S3/Arith/Coding/FullCRTDynamicRangeNoCorrectionMargin.full_crt_dynamic_range_minimum_distance D5/S3/Arith/Coding/FullCRTDynamicRangeNoCorrectionMargin.pairwise_coprime_is_necessary" title="Full-Capacity CRT Distance Collapse to One and Necessity of Pairwise Coprimality"}
In the modules `FullCRTBlindCountAndDistance` and `FullCRTDynamicRangeNoCorrectionMargin`, residue codes at full product capacity $K = \operatorname{prefixProduct}(m, n)$ satisfy three boundary theorems:

1. **Maximal Blind Count $n - 1$ and Distance-One Limit at Full Capacity (`full_crt_blind_count_distance_and_detection_limit`)**: For $n > 0$ and strictly increasing pairwise coprime moduli $2 \le m(0) < m(1) < \dots < m(n-1)$, at full capacity $K = \operatorname{prefixProduct}(m, n)$ the maximum blind-coordinate count equals $n - 1$, the minimum Hamming distance equals $1$, the codeword map is injective on $[0, K)$, and there exist two distinct legal messages whose codewords differ in **only one** coordinate:
   $$
   \begin{aligned}
   &\operatorname{maximumBlindCoordinateCount}\bigl(m, n, \operatorname{prefixProduct}(m, n)\bigr) = n - 1 \\
   &\quad\wedge\; \operatorname{residueMinimumDistance}\bigl(m, n, \operatorname{prefixProduct}(m, n)\bigr) = 1 \\
   &\quad\wedge\; \bigl(\forall x, y < \operatorname{prefixProduct}(m, n),\; \operatorname{residueWord}(m,n,x) = \operatorname{residueWord}(m,n,y) \longrightarrow x = y\bigr) \\
   &\quad\wedge\; \bigl(\exists x < y < \operatorname{prefixProduct}(m, n),\; \operatorname{hammingDist}(\operatorname{residueWord}(m,n,x), \operatorname{residueWord}(m,n,y)) = 1\bigr).
   \end{aligned}
   $$
2. **Distance One for Nondecreasing Coprime Moduli at Full Dynamic Range (`full_crt_dynamic_range_minimum_distance`)**: For any $n > 0$ and nondecreasing pairwise coprime moduli satisfying $\forall i < n,\, 1 < m(i)$, the minimum Hamming distance at full dynamic range $\operatorname{prefixProduct}(m, n)$ is $\operatorname{residueMinimumDistance}(m, n, \operatorname{prefixProduct}(m, n)) = 1$.
3. **Necessity of Pairwise Coprimality (`pairwise_coprime_is_necessary`)**: There exists a length-$2$ nondecreasing modulus sequence with both moduli $> 1$ that is **not** coprime (specifically $m(0) = 2,\; m(1) = 4$) whose full-product residue code at $\operatorname{prefixProduct}(m, 2) = 8$ has minimum Hamming distance $0$:
   $$
   \exists m : \mathbb{N} \to \mathbb{N}, \quad (\forall i < 2,\; 1 < m(i)) \;\wedge\; (m(0) \le m(1)) \;\wedge\; \neg\operatorname{Nat.Coprime}(m(0), m(1)) \;\wedge\; \operatorname{residueMinimumDistance}\bigl(m, 2, \operatorname{prefixProduct}(m, 2)\bigr) = 0.
   $$
:::

::: {.proof}
For clauses (1) and (2), at full capacity $K = \operatorname{prefixProduct}(m, n)$, the product of the first $n - 1$ moduli $\operatorname{prefixProduct}(m, n - 1)$ is strictly below $K$ because $m(n - 1) \ge 2$; thus the first $n - 1$ coordinates form a blind subset of size $n - 1$ (witnessed by $x = 0$ and $y = \operatorname{prefixProduct}(m, n - 1) < K$, which agree on the first $n - 1$ channels and differ only on the last channel, achieving Hamming distance $1$), whereas all $n$ coordinates have product $K \not< K$, forcing $b = n - 1$ and $d = n - (n - 1) = 1$. For clause (3) (`pairwise_coprime_is_necessary`), taking the non-coprime moduli $m(0) = 2$ and $m(1) = 4$ (full product $8$) causes the distinct messages $x = 0 < 8$ and $y = 4 < 8$ to produce the identical residue word $(0, 0)$, collapsing the minimum distance to $0$. The full proof is checked by the Lean kernel.
:::

---

## 4.2.4 Worked Example: Orthogonal Idempotent Reconstruction on $\mathbb{Z}/60\mathbb{Z}$ and Erasure Decoding

We now apply these theorems to the coprime factorization $\mathbb{Z}/60\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$, the redundant calendars $(3, 4, 5, 7)$ and $(3, 4, 5, 7, 11)$, and the $(4, 9, 25)$ certificate.

::: {.example #ex-xuan-ch04-s02-sunzi-dayan-and-erasure-decoding-audit title="Orthogonal Idempotent Reconstruction on Z/3Z × Z/4Z × Z/5Z, Blind-Coordinate Distance Audit, and Erasure Decoding (NUM)"}
1. **Chinese Remainder Bijection on $\mathbb{Z}/60\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$ and Full-Capacity Distance $d = 1$**:
   By [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity], clause (1), because $3, 4, 5$ are pairwise coprime with product $60$, every sexagenary index $t \in \{0, \dots, 59\}$ corresponds bijectively to the residue triple $(r_3, r_4, r_5) = (t \bmod 3,\; t \bmod 4,\; t \bmod 5)$, where:

   - $r_3 = t \bmod 3 = b \bmod 3$ (determined by the Earthly Branch triad class);
   - $r_4 = t \bmod 4 = b \bmod 4$ (determined by the Earthly Branch cardinal/seasonal quarter class);
   - $r_5 = t \bmod 5 = s \bmod 5$ (determined by the Heavenly Stem fivefold combination class).

   The three orthogonal idempotent multipliers $e_3, e_4, e_5 \in \mathbb{Z}/60\mathbb{Z}$ are:
   $$
   \begin{aligned}
   M_3 &= 60 / 3 = 20, \quad 20 \times 2 = 40 \equiv 1 \pmod 3 \;\Longrightarrow\; e_3 = \mathbf{40}, \\
   M_4 &= 60 / 4 = 15, \quad 15 \times 3 = 45 \equiv 1 \pmod 4 \;\Longrightarrow\; e_4 = \mathbf{45}, \\
   M_5 &= 60 / 5 = 12, \quad 12 \times 3 = 36 \equiv 1 \pmod 5 \;\Longrightarrow\; e_5 = \mathbf{36},
   \end{aligned}
   $$
   yielding the reconstruction formula $t = (40 r_3 + 45 r_4 + 36 r_5) \bmod 60$. For instance, for ***Wùchén*** ($s = 4$ *Wù*, $b = 4$ *Chén*): $r_3 = 4 \bmod 3 = 1$, $r_4 = 4 \bmod 4 = 0$, and $r_5 = 4 \bmod 5 = 4$, giving
   $$
   t = (40 \times 1 + 45 \times 0 + 36 \times 4) \bmod 60 = 184 \bmod 60 = \mathbf{4} \quad (\text{index } 4 = \text{*Wùchén* ✓}).
   $$
   However, by [@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity], clause (1), at full capacity $K = 60 = 3 \times 4 \times 5$ ($n = 3$), the maximum blind-coordinate count is $b = 3 - 1 = 2$ (since $3 \times 4 = 12 < 60$ and $4 \times 5 = 20 < 60$), so the minimum Hamming distance is $d = 3 - 2 = \mathbf{1}$. Concretely, $x = 0$ (*Jiǎzǐ*, codeword $(0, 0, 0)$) and $y = 12$ (*Bǐngzǐ*, codeword $(0, 0, 2)$) agree on both mod $3$ and mod $4$ and differ only on mod $5$ (Hamming distance $1$), so erasing the mod-$5$ channel ($s = 1 \not< d = 1$) leaves *Jiǎzǐ* ($0$), *Bǐngzǐ* ($12$), *Wùzǐ* ($24$), *Gēngzǐ* ($36$), and *Rénzǐ* ($48$) indistinguishable.

2. **Redundant Modulus Hierarchy and Exact Distance $d = n - b$ for the Sexagenary Range $K = 60$**:
   Applying [@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding], clauses (1)–(3), we adjoin the seven-luminary modulus $7$ and modulus $11$ to $(3, 4, 5)$ and compute the exact blind count $b$, minimum distance $d = n - b$, erasure tolerance $s_{\max} = d - 1$, and error-correction radius $e_{\max} = \lfloor (d - 1)/2 \rfloor$ at $K = 60$:

| Coprime Modulus Sequence $\mathbf{m}$ | Length $n$ | Full Product $\prod m_i$ | Maximal Blind Subset ($\prod_{i\in S} m_i < 60$) | Max Blind Count $b$ | Exact Distance $d = n - b$ | Erasure Tolerance $s_{\max} = d-1$ | Error Radius $e_{\max}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$(3, 4, 5)$** (Base sexagenary CRT) | $3$ | $60$ | $\{4, 5\}$ (product $20 < 60$) | $2$ | $3 - 2 = \mathbf{1}$ | $0$ (zero erasure tolerance) | $0$ |
| **$(3, 4, 5, 7)$** (Jiazi + 7 Luminaries) | $4$ | $420$ | $\{5, 7\}$ (product $35 < 60$; $3\times 4\times 5 = 60 \not< 60$) | $2$ | $4 - 2 = \mathbf{2}$ | **$1$ (any single erasure recoverable)** | $0$ (detects $1$ error) |
| **$(3, 4, 5, 7, 11)$** (5-channel RRNS) | $5$ | $4620$ | $\{5, 11\}$ (product $55 < 60$; $7\times 11 = 77 \ge 60$) | $2$ | $5 - 2 = \mathbf{3}$ | **$2$ (any two erasures recoverable)** | **$1$ (corrects $1$ error)** |

   - **Single-Channel Erasure Recovery ($\mathbf{m} = (3, 4, 5, 7),\; d = 2,\; e = 0,\; s = 1$)**: Let the true day be $t = 51$ (***Yǐmǎo***, 52nd *Jiazi*), with four-channel codeword $(51 \bmod 3, 51 \bmod 4, 51 \bmod 5, 51 \bmod 7) = (0, 3, 1, 2)$. Suppose damage erases the mod-$5$ stem channel, leaving $(0, 3, ?, 2)$. On the retained channels $(3, 4, 7)$ (product $84 > 60$), $t \equiv 0 \pmod 3$ and $t \equiv 3 \pmod 4$ restrict $t < 60$ to $\{3, 15, 27, 39, 51\}$; their mod-$7$ residues are $(3, 1, 6, 4, 2)$, uniquely identifying $t = \mathbf{51}$.
   - **Verification of the $(4, 9, 25)$ Window Certificate**: In `FiniteWindowCRTIndistinguishability.window_4_9_25_certificate`, the pairwise coprime window $W = \{4, 9, 25\}$ has product cardinality $4 \times 9 \times 25 = 900$, and step $n = 511$ realizes the target tuple $(3, 7, 11)$ via $511 = 127 \times 4 + 3 \equiv 3 \pmod 4$, $511 = 56 \times 9 + 7 \equiv 7 \pmod 9$, and $511 = 20 \times 25 + 11 \equiv 11 \pmod{25}$.
:::

::: {.viz src="ganzhi-residues" preset="seven" height="500"}
**With mod 7 added, erasing mod 5 still leaves only *Yǐmǎo*.** With the four channels $(3, 4, 5, 7)$ the true day is *Yǐmǎo*, $t = 51$ (amber frame), with code word $(0, 3, 1, 2)$; erasing mod 5 leaves $(0, 3, ?, 2)$. Mod 3 and mod 4 narrow the candidates to the *Mǎo* column, $t = 3, 15, 27, 39, 51$, whose residues mod 7 (the small corner digits) are $3, 1, 6, 4, 2$; only $51$ agrees with $2$, and the kept product is $3 \cdot 4 \cdot 7 = 84 \ge 60$. In the table $(3, 4, 5, 7)$ has minimum distance $d = 2$, so by [@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding] any single erased channel can be recovered; the figure shows the erasure of mod 5.
:::

::: {.remark #rem-xuan-ch04-s02-sunzi-qin-jiushao-dayan-history title="Historical Notes: From the Orthogonal Idempotents of Sunzi Suanjing to Qin Jiushao's Coprime Reduction Rule"}
The formal theorems of this section illuminate the exact algebraic structure of classical Chinese remainder algorithms:

1. **Orthogonal Idempotents in the *Sunzi Suanjing***: Problem 26 of Volume 3 in the *Sunzi Suanjing* works over the pairwise coprime moduli $(3, 5, 7)$ (product $105$) with weights $70, 21, 15$ satisfying $70 + 21 + 15 = 106 \equiv 1 \pmod{105}$. These three multipliers are the exact canonical orthogonal idempotents $(1,0,0), (0,1,0), (0,0,1)$ under the ring bijection $\mathbb{Z}/105\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z} \times \mathbb{Z}/7\mathbb{Z}$ of [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity], clause (1).
2. **Qin Jiushao's Reduction of Non-Coprime Moduli and `pairwise_coprime_is_necessary`**: In the *Dayan Zongshu* of the *Shushu Jiuzhang* (1247 CE), Qin Jiushao systematically addressed non-coprime calendrical moduli (such as the stem modulus $10$ and branch modulus $12$, or the non-coprime pair $(2, 4)$ in [@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity], clause (3)). Qin formulated the rule "reduce the odd, do not reduce the even" (*yuē jī fú yuē ǒu*)—assigning the highest power of each shared prime factor entirely to one modulus while dividing it out of the other (for example, reducing $(10, 12)$ to the coprime "fixed moduli" *dìngmǔ* $(5, 12)$ rather than $(10, 6)$, since $\gcd(10, 6) = 2$ remains non-coprime whereas $\gcd(5, 12) = 1$). This matches `pairwise_coprime_is_necessary`: unreduced non-coprime moduli suffer distance collapse ($d = 0$) over their naive product, whereas reducing to pairwise coprime moduli $(3, 4, 5)$ restores the distance-$1$ Chinese Remainder bijection on $\mathbb{Z}/60\mathbb{Z}$, and adjoining redundant coprime channels such as the seven-luminary cycle modulo $7$ raises the minimum distance to $d = n - b \ge 2$ ([@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding]), providing machine-verified erasure resilience for historical calendar records. This concludes Volume II; in Volume III (Chapters 5 and 6), we turn to the torus combinatorics of the Nine Palaces Lo Shu and the decision-theoretic foundations of agency under finite predictive windows.
:::
