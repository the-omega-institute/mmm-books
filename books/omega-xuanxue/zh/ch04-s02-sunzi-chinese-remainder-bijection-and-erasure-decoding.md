# 4.2 孙子算经物不知数、互素模积中国剩余双射与单通道余数抹除恢复

在上一节 [4.1](ch04-s01-stems-branches-skew-product-and-lcm-period-sixty.md) 中，我们看到十天干（$\mathbb{Z}/10\mathbb{Z}$）与十二地支（$\mathbb{Z}/12\mathbb{Z}$）因为共享公因子 $\gcd(10, 12) = 2$，在同步步进下收缩为指数 $2$ 的同奇偶子群——六十甲子环 $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$。一旦进入 $\mathbb{Z}/60\mathbb{Z}$，算术基本定理 $60 = 2^2 \times 3 \times 5 = 4 \times 3 \times 5$ 便赋予了六十甲子一个两两互素的三通道正交分解：
$$
\mathbb{Z}/60\mathbb{Z} \;\cong\; (\mathbb{Z}/4\mathbb{Z}) \times (\mathbb{Z}/3\mathbb{Z}) \times (\mathbb{Z}/5\mathbb{Z}).
$$

从南北朝《孙子算经》卷下“物不知数”的三模同余问题（模 $3, 5, 7$，总乘积 $105$），到南宋秦九韶《数书九章》（1247 年）卷一“大衍总术／大衍求一术”将一般同余方程组推广至非互素历法模系，中国古典数学构建了一套完备的**多模余数编码（Residue Number System, RNS）**理论。当这套编码理论应用于出土历简校勘或残损干支纪年复原时，一个核心的现代编码论问题随之产生：**为什么在满动态范围 $K = \prod_{i=0}^{n-1} m_i$ 下，中国剩余双射虽然保证了无损单射编码，其最小汉明距离却恒为 $d = 1$（从而容忍零个抹除或错误）？要使系统能够百分之百唯一恢复单通道抹除（$s = 1$）或联合错误—抹除（$2e + s < d$），动态范围 $K$ 与冗余模数之间必须满足怎样的精确距离方程？**

本节使用 Lean 4 形式化库中的中国剩余定理、有限互素窗口满射性定理、冗余余数码（RRNS）动态范围与精确最小汉明距离定理、错误—抹除联合唯一解码定理，以及满容量距离退化与互素必要性定理，全面解决上述问题。

---

## 4.2.1 冗余余数码（RRNS）、盲坐标计数与最小汉明距离定义

为了将《孙子算经》与干支余数通道纳入现代代数编码论，我们在形式化模块 `ResidueCodeDynamicRange`、`ExactResidueCodeMinimumDistance` 与 `ErrorErasureUniqueDecoding` 中引入余数码字、动态范围前缀积与盲坐标计数的严格定义。

::: {.definition #def-xuan-ch04-s02-rrns-dynamic-range-and-blind-count title="多模余数码字、前缀模积、最大盲坐标计数与最小汉明距离"}
（**MODEL**）设 $m : \mathbb{N} \to \mathbb{N}$ 为模数序列，$n \in \mathbb{N}$ 为通道数，$K \in \mathbb{N}$ 为待编码消息的动态范围（即消息集为 $\{0, 1, \dots, K-1\}$），定义以下四组编码论对象：

1. **余数码字映射（`residueWord`）与有限窗口读出（`windowReading`）**：自然数消息 $x \in \mathbb{N}$ 在前 $n$ 个模数通道上的余数码字定义为
   $$
   \operatorname{residueWord}(m, n, x) : \operatorname{Fin}\,n \to \mathbb{N}, \qquad i \longmapsto x \bmod m(i);
   $$
   对任意有限模数窗口 $W \subset \mathbb{N}$（`window : Finset ℕ`），自然数步数 $x \in \mathbb{N}$ 在窗口各模数上的投影读出定义为 $\operatorname{windowReading}(W, x) := (x \bmod w)_{w \in W} \in \prod_{w \in W} \operatorname{ZMod}\,w$。
2. **前 $k$ 模数前缀积（`prefixProduct`）与最小距离下界谓词（`MinDistanceAtLeast`）**：前 $k$ 个模数的乘积定义为 $\operatorname{prefixProduct}(m, k) := \prod_{i \in \operatorname{Fin}\,k} m(i)$；谓词 $\operatorname{MinDistanceAtLeast}(m, n, K, d)$ 断言对任意满足 $0 \le x < y < K$ 的两个不同合法消息，其对应的余数码字在 $\operatorname{Fin}\,n$ 上的汉明距离至少为 $d$：
   $$
   \operatorname{MinDistanceAtLeast}(m, n, K, d) \;:\Longleftrightarrow\; \forall x, y \in \mathbb{N},\; x < y < K \longrightarrow d \le \operatorname{hammingDist}\bigl(\operatorname{residueWord}(m, n, x),\, \operatorname{residueWord}(m, n, y)\bigr).
   $$
3. **精确余数码最小汉明距离（`residueMinimumDistance`）**：在动态范围 $K$ 下，所有有序异消息对 $0 \le x < y < K$ 的余数码字汉明距离的下确界（在自然数良序集上即最小值）：
   $$
   \operatorname{residueMinimumDistance}(m, n, K) := \inf\bigl\{\operatorname{hammingDist}\bigl(\operatorname{residueWord}(m, n, x),\, \operatorname{residueWord}(m, n, y)\bigr) \;\big|\; x < y < K\bigr\}.
   $$
4. **最大盲坐标计数（`maximumBlindCoordinateCount`）**：在全部 $n$ 个通道坐标 $\operatorname{Fin}\,n$ 的幂集中，模数乘积严格小于动态范围 $K$ 的坐标子集 $S \subseteq \operatorname{Fin}\,n$（即无法单独排除模乘积碰撞的“盲坐标子集”）的最大可能基数：
   $$
   \operatorname{maximumBlindCoordinateCount}(m, n, K) := \max\Bigl\{|S| \;\Big|\; S \subseteq \operatorname{Fin}\,n \;\wedge\; \prod_{i \in S} m(i) < K\Bigr\}.
   $$
:::

---

## 4.2.2 中国剩余双射、有限互素窗口满射性与子集同余整除律

为什么《孙子算经》的“物不知数”对任意给定的三元余数 $(r_3, r_5, r_7) \in \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z} \times \mathbb{Z}/7\mathbb{Z}$ 都能找到自然数解，且在模 $105$ 下唯一？为什么两个消息在某组互素通道上读数完全相同，当且仅当该组通道的模数之积整除两消息之差？以下定理给出了完整的形式化证明。

::: {.theorem #thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity lean="D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective D5/S0/Observation/FiniteWindowCRTIndistinguishability.finite_window_cannot_separate_shift D5/S3/Arith/Coding/ResidueCodeDynamicRange.agree_on_iff_prod_dvd" title="中国剩余定理双射、有限互素窗口满射实现律与选定通道同余积整除定理"}
在模块 `ChineseRemainder`、`FiniteWindowCRTIndistinguishability` 与 `ResidueCodeDynamicRange` 中，以下三项基本定理成立：

1. **双互素模数的中国剩余典范双射（`chinese_remainder_bijective`）**：对任意互素自然数 $m, n \in \mathbb{N}$（$\operatorname{Nat.Coprime}\,m\,n$），从乘积环 $\operatorname{ZMod}(m \cdot n)$ 到直积环 $\operatorname{ZMod}\,m \times \operatorname{ZMod}\,n$ 的典范投射是双射：
   $$
   \operatorname{Nat.Coprime}\,m\,n \;\Longrightarrow\; \operatorname{Function.Bijective}\!\Bigl(\operatorname{ZMod}(m \cdot n) \longrightarrow \operatorname{ZMod}\,m \times \operatorname{ZMod}\,n\Bigr).
   $$
2. **任意有限互素窗口读出的全局满射性（`finite_window_cannot_separate_shift`）**：设 $W \subset \mathbb{N}$ 为由正整数（$\forall w \in W,\, 0 < w$）组成且两两互素（$\operatorname{Set.Pairwise}\,W\,\operatorname{Nat.Coprime}$）的有限观测窗口。则窗口读出映射 $\operatorname{windowReading}(W) : \mathbb{N} \to \prod_{w \in W} \operatorname{ZMod}\,w$ 是满射（即窗口上的任意目标余数元组均可在同一条自然数步进轨道上精确实现）：
   $$
   \operatorname{Function.Surjective}\bigl(\operatorname{windowReading}(W)\bigr).
   $$
3. **选定互素通道码字一致与模乘积整除等价律（`agree_on_iff_prod_dvd`）**：设单射嵌入 $f : \operatorname{Fin}\,k \hookrightarrow \operatorname{Fin}\,n$ 选出 $k$ 个两两互素的模数通道（$\forall i \neq j,\, \operatorname{Nat.Coprime}(m(f(i)), m(f(j)))$）。对任意有序自然数对 $x \le y$，两个余数码字在所有选定通道 $f(i)$ 上完全一致，当且仅当这 $k$ 个选定模数的乘积整除差值 $y - x$：
   $$
   \bigl(\forall i \in \operatorname{Fin}\,k,\; \operatorname{residueWord}(m, n, x)(f(i)) = \operatorname{residueWord}(m, n, y)(f(i))\bigr) \;\Longleftrightarrow\; \left(\prod_{i \in \operatorname{Fin}\,k} m(f(i))\right) \;\Big|\; (y - x).
   $$
:::

::: {.proof}
第 (1) 款在 `chinese_remainder_bijective` 中利用 `ZMod.chineseRemainder` 的环同构等价性直接导出双射。第 (2) 款在 `finite_window_cannot_separate_shift` 中：对任意目标余数族 $\operatorname{target} \in \prod_{w \in W} \operatorname{ZMod}\,w$，调用有限集中国剩余构造算子 `Nat.chineseRemainderOfFinset` 得到自然数解 $\operatorname{crt} \in \mathbb{N}$，使得对每个 $w \in W$ 均有 $\operatorname{crt} \equiv (\operatorname{target}\,w).\operatorname{val} \pmod w$，从而证明 $\operatorname{windowReading}(W, \operatorname{crt}) = \operatorname{target}$。第 (3) 款在 `agree_on_iff_prod_dvd` 中：正向利用两两互素性（`Fintype.prod_dvd_of_coprime`）将逐坐标同余 $m(f(i)) \mid (y - x)$ 合并为乘积整除 $\prod_i m(f(i)) \mid (y - x)$；反向由因子整除乘积（`Finset.dvd_prod_of_mem`）立即还原每个坐标的同余等式。完整证明由 Lean 内核检查。
:::

::: {.viz src="ganzhi-residues" preset="sieve" height="500"}
**三个余数只留下戊辰。** 竖排十天干、横排十二地支，列头给出各地支的 mod 3、mod 4 余数，行头给出各天干的 mod 5 余数。真实的日子是戊辰 $t = 4$（琥珀色框），码字 $(t \bmod 3, t \bmod 4, t \bmod 5) = (1, 0, 4)$。三个通道都保留时，两个日子码字相同当且仅当 $3 \cdot 4 \cdot 5 = 60$ 整除二者之差（第 (3) 款），所以 $60$ 个日子里只有戊辰仍是青色的候选，暗格都被某个通道排除；正交幂等公式 $40 \cdot 1 + 45 \cdot 0 + 36 \cdot 4 = 184 \equiv 4 \pmod{60}$ 给出同一天。
:::

---

## 4.2.3 余数码精确最小汉明距离公式、联合错误—抹除解码与满容量无冗余定理

在定理 [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity]（第 (3) 款）的基础上，我们现在可以导出余数编码理论中最核心的三组距离与解码定理：

1. 动态范围 $K$ 何时能保证最小汉明距离至少为 $d$？
2. 精确最小汉明距离 $\operatorname{residueMinimumDistance}(m, n, K)$ 与最大盲坐标数之间有何恒等关系，以及如何保证在 $s$ 个已知坐标抹除与 $e$ 个未知坐标错误下唯一还原真相？
3. 为什么在不加冗余的满中国剩余容量 $K = \prod_{i=0}^{n-1} m_i$（如仅用模 $3, 4, 5$ 编码全部 $60$ 个甲子）下，最小距离必然退化为 $d = 1$（盲坐标数高达 $n - 1$），且一旦破坏互素性（如直接拿模 $2$ 与模 $4$，或拿未约化的天干 $10$ 与地支 $12$ 充当独立满积通道）最小距离更会直接崩溃为 $d = 0$？

::: {.theorem #thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding lean="D5/S3/Arith/Coding/ResidueCodeDynamicRange.maximum_dynamic_range_iff_min_distance D5/S3/Arith/Coding/ExactResidueCodeMinimumDistance.exact_residue_code_minimum_distance D5/S3/Arith/Coding/ErrorErasureUniqueDecoding.error_erasure_unique_decoding" title="余数码最大动态范围距离判据、精确最小距离盲坐标公式与错误—抹除联合唯一解码定理"}
在模块 `ResidueCodeDynamicRange`、`ExactResidueCodeMinimumDistance` 与 `ErrorErasureUniqueDecoding` 中，以下三条编码论核心定理成立：

1. **最大动态范围与最小汉明距离 $d$ 的充要等价律（`maximum_dynamic_range_iff_min_distance`）**：设 $1 \le d \le n$，且正模数序列 $m(0) \le m(1) \le \dots \le m(n-1)$ 单调非递减、两两互素。则动态范围 $K$ 内的余数码具有最小汉明距离至少 $d$，当且仅当 $K$ 不超过前 $n - d + 1$ 个最小模数的前缀乘积：
   $$
   \operatorname{MinDistanceAtLeast}(m, n, K, d) \;\Longleftrightarrow\; K \le \operatorname{prefixProduct}(m, n - d + 1) = \prod_{i=0}^{n - d} m(i).
   $$
2. **余数码精确最小距离等于总通道数减去最大盲坐标数（`exact_residue_code_minimum_distance`）**：设严格递增且两两互素的模数序列满足 $\forall i < n,\, 2 \le m(i)$，且动态范围满足 $2 \le K \le \operatorname{prefixProduct}(m, n)$。则精确最小汉明距离恒等于总通道数 $n$ 与最大盲坐标数之差：
   $$
   \operatorname{residueMinimumDistance}(m, n, K) = n - \operatorname{maximumBlindCoordinateCount}(m, n, K).
   $$
3. **错误与抹除联合唯一解码定理（`error_erasure_unique_decoding`）**：设具有可判定相等性的字母表 $\alpha$ 上的码本 $C \subseteq (\operatorname{Fin}\,n \to \alpha)$ 满足最小汉明距离至少为 $d$（$\operatorname{MinDistanceAtLeast}\,C\,d$）。若已知被抹除的坐标集 $\operatorname{erased} \subseteq \operatorname{Fin}\,n$ 满足 $|\operatorname{erased}| \le s$，且错误预算 $e$ 与抹除预算 $s$ 满足严格不等式
   $$
   2e + s < d,
   $$
   则对任意真实码字 $\operatorname{trueWord} \in C$ 与接收字 $\operatorname{received}$，只要两者在未抹除坐标集 $\operatorname{Fin}\,n \setminus \operatorname{erased}$ 上的失配（错误）个数 $\le e$，真实码字就是全码本 $C$ 中满足该失配界限的**唯一合法候选解**（$\exists!\,\operatorname{candidate} \in C$）！特化于无传输错误（$e = 0$）的纯抹除情形，只要抹除通道数 $s < d$（即 $d \ge s + 1$），任意 $s$ 个抹除坐标均可百分之百唯一恢复。
:::

::: {.proof}
第 (1) 款在 `maximum_dynamic_range_iff_min_distance` 中：记 $k = n - d + 1$。若 $K > \operatorname{prefixProduct}(m, k) = P_k$，则两个合法消息 $x = 0$ 与 $y = P_k < K$ 在前 $k$ 个模数上余数全为 $0$（同余一致坐标数 $\ge k$），故它们不同余的坐标数（汉明距离）至多为 $n - k = d - 1 < d$，违反距离下界；反之，若 $K \le P_k$，对任意 $0 \le x < y < K$，若汉明距离 $< d$，则至少在 $k = n - d + 1$ 个坐标上余数相同，由 `agree_on_iff_prod_dvd` 知这 $k$ 个模数之积 $M_S$ 整除 $y - x > 0$，但由单调性知 $P_k \le M_S \le y - x < K \le P_k$，矛盾！第 (2) 款在 `exact_residue_code_minimum_distance` 中利用 `maximumBlindCoordinateCount_prefix_bounds` 锁定最大盲坐标数 $b = \operatorname{maximumBlindCoordinateCount}(m, n, K)$ 满足唯一前缀夹逼不等式 $\operatorname{prefixProduct}(m, b) < K \le \operatorname{prefixProduct}(m, b + 1)$，代入第 (1) 款即得最小距离恰好为 $d = n - b$。第 (3) 款在 `error_erasure_unique_decoding` 中：对任意同样满足“在未抹除集外失配 $\le e$”的候选码字 $\operatorname{candidate} \in C$，真实码字与候选码字的不一致坐标集必包含于 $\operatorname{erased} \cup (\operatorname{trueErrors} \cup \operatorname{candidateErrors})$，由集合并基数不等式知 $\operatorname{hammingDist}(\operatorname{trueWord}, \operatorname{candidate}) \le s + e + e = 2e + s < d$；因码本最小距离至少为 $d$，距离严格小于 $d$ 的两个码字必相等（`codeword_eq_of_hammingDist_lt`），证得唯一性。完整证明由 Lean 内核检查。
:::

接下来，我们证明满容量中国剩余编码（$K = \prod_{i=0}^{n-1} m_i$）的零容错边界，以及两两互素条件不可违背的必要性定理。

::: {.theorem #thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity lean="D5/S3/Arith/Coding/FullCRTBlindCountAndDistance.full_crt_blind_count_distance_and_detection_limit D5/S3/Arith/Coding/FullCRTDynamicRangeNoCorrectionMargin.full_crt_dynamic_range_minimum_distance D5/S3/Arith/Coding/FullCRTDynamicRangeNoCorrectionMargin.pairwise_coprime_is_necessary" title="满容量中国剩余码最小距离退化为 1 定理与模数两两互素必要性定理"}
在模块 `FullCRTBlindCountAndDistance` 与 `FullCRTDynamicRangeNoCorrectionMargin` 中，满动态范围 $K = \operatorname{prefixProduct}(m, n)$ 下的余数码满足以下三条边界定理：

1. **满容量中国剩余码的盲坐标数 $n-1$ 与最小距离 $d=1$ 极限（`full_crt_blind_count_distance_and_detection_limit`）**：设 $n > 0$，且模数序列 $2 \le m(0) < m(1) < \dots < m(n-1)$ 严格递增、两两互素。在满动态范围 $K = \operatorname{prefixProduct}(m, n)$ 下，最大盲坐标数精确等于 $n - 1$，最小汉明距离精确等于 $1$；此时完整余数映射在 $[0, K)$ 上仍保持单射，但存在两个合法消息仅在**唯一一个**余数通道上不同（汉明距离为 $1$）：
   $$
   \begin{aligned}
   &\operatorname{maximumBlindCoordinateCount}\bigl(m, n, \operatorname{prefixProduct}(m, n)\bigr) = n - 1 \\
   &\quad\wedge\; \operatorname{residueMinimumDistance}\bigl(m, n, \operatorname{prefixProduct}(m, n)\bigr) = 1 \\
   &\quad\wedge\; \bigl(\forall x, y < \operatorname{prefixProduct}(m, n),\; \operatorname{residueWord}(m,n,x) = \operatorname{residueWord}(m,n,y) \longrightarrow x = y\bigr) \\
   &\quad\wedge\; \bigl(\exists x < y < \operatorname{prefixProduct}(m, n),\; \operatorname{hammingDist}(\operatorname{residueWord}(m,n,x), \operatorname{residueWord}(m,n,y)) = 1\bigr).
   \end{aligned}
   $$
2. **非递减互素模系在满动态范围下的距离一恒等式（`full_crt_dynamic_range_minimum_distance`）**：对任意 $n > 0$ 及满足 $\forall i < n,\, 1 < m(i)$ 的非递减两两互素模数序列，满积容量下的最小汉明距离恒为 $\operatorname{residueMinimumDistance}(m, n, \operatorname{prefixProduct}(m, n)) = 1$。
3. **两两互素条件的绝对必要性（`pairwise_coprime_is_necessary`）**：存在长度为 $2$、每个模数均大于 $1$ 且单调非递减、但**不互素**的模数序列（具体为 $m(0) = 2,\; m(1) = 4$），其在满乘积动态范围 $\operatorname{prefixProduct}(m, 2) = 8$ 下的最小汉明距离直接坍缩为 $0$（碰撞消解失败）：
   $$
   \exists m : \mathbb{N} \to \mathbb{N}, \quad (\forall i < 2,\; 1 < m(i)) \;\wedge\; (m(0) \le m(1)) \;\wedge\; \neg\operatorname{Nat.Coprime}(m(0), m(1)) \;\wedge\; \operatorname{residueMinimumDistance}\bigl(m, 2, \operatorname{prefixProduct}(m, 2)\bigr) = 0.
   $$
:::

::: {.proof}
第 (1) 款与第 (2) 款中：在满动态范围 $K = \operatorname{prefixProduct}(m, n)$ 下，前 $n-1$ 个模数的乘积 $\operatorname{prefixProduct}(m, n-1)$ 因为最后一个模数 $m(n-1) \ge 2$ 而严格小于 $K$，故前 $n-1$ 个坐标构成一个大小为 $n-1$ 的盲坐标集（消息 $x = 0$ 与 $y = \operatorname{prefixProduct}(m, n-1) < K$ 在前 $n-1$ 个通道上余数全为 $0$，仅在第 $n-1$ 个通道上不同，汉明距离恰为 $1$！），而全部 $n$ 个模数之积等于 $K$ 故盲坐标数不可能达到 $n$；由 `exact_residue_code_minimum_distance` 得最小距离 $d = n - (n-1) = 1$。第 (3) 款在 `pairwise_coprime_is_necessary` 中显式构造非互素模数对 $m(0) = 2, m(1) = 4$（满乘积 $2 \times 4 = 8$）：此时两个不同消息 $x = 0 < 8$ 与 $y = 4 < 8$ 的余数码字均为 $(0 \bmod 2, 0 \bmod 4) = (0, 0) = (4 \bmod 2, 4 \bmod 4)$，汉明距离为 $0$！完整证明由 Lean 内核检查。
:::

---

## 4.2.4 《孙子算经》物不知数、六十甲子互素分解与单抹除解码手算算例

我们将上述三条定理应用于六十甲子（$K = 60$）的互素三通道 $(3, 4, 5)$、冗余四通道 $(3, 4, 5, 7)$ 以及《孙子算经》与模块源码中的 $(4, 9, 25)$ 认证算例。

::: {.example #ex-xuan-ch04-s02-sunzi-dayan-and-erasure-decoding-audit title="六十甲子 Z/3Z × Z/4Z × Z/5Z 正交幂等重构、盲坐标距离审计与单通道抹除/纠错解码手算（NUM）"}
1. **六十甲子 $\mathbb{Z}/60\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$ 的中国剩余双射与满容量距离 $d = 1$ 验证**：
   由 [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity]（第 (1) 款），因 $3, 4, 5$ 两两互素且 $3 \times 4 \times 5 = 60$，任意甲子序号 $t \in \{0, \dots, 59\}$ 与三元余数码字 $(r_3, r_4, r_5) = (t \bmod 3,\; t \bmod 4,\; t \bmod 5)$ 构成严格双射。其中：

   - $r_3 = t \bmod 3 = b \bmod 3$（由地支决定，对应申子辰 $0$、巳酉丑 $1$、寅午戌 $2$、亥卯未 $0$ 的三合／孟仲季相位）；
   - $r_4 = t \bmod 4 = b \bmod 4$（由地支决定，对应子午卯酉 $0/2$、寅申巳亥 $2/0$、辰戌丑未 $0/2/1/3$ 的四仲／四孟／四季四象相位）；
   - $r_5 = t \bmod 5 = s \bmod 5$（由天干决定，对应甲己 $0$、乙庚 $1$、丙辛 $2$、丁壬 $3$、戊癸 $4$ 的天干五合相位）。

   求三个通道的正交幂等生成元 $e_3, e_4, e_5 \in \mathbb{Z}/60\mathbb{Z}$：
   $$
   \begin{aligned}
   M_3 &= 60 / 3 = 20, \quad 20 \times 2 = 40 \equiv 1 \pmod 3 \;\Longrightarrow\; e_3 = \mathbf{40}, \\
   M_4 &= 60 / 4 = 15, \quad 15 \times 3 = 45 \equiv 1 \pmod 4 \;\Longrightarrow\; e_4 = \mathbf{45}, \\
   M_5 &= 60 / 5 = 12, \quad 12 \times 3 = 36 \equiv 1 \pmod 5 \;\Longrightarrow\; e_5 = \mathbf{36}.
   \end{aligned}
   $$
   重构公式为 $t = (40 r_3 + 45 r_4 + 36 r_5) \bmod 60$。例如对**戊辰**（第 $5$ 干支，$s = 4$ 戊，$b = 4$ 辰）：$r_3 = 4 \bmod 3 = 1$，$r_4 = 4 \bmod 4 = 0$，$r_5 = 4 \bmod 5 = 4$，代入得
   $$
   t = (40 \times 1 + 45 \times 0 + 36 \times 4) \bmod 60 = (40 + 144) \bmod 60 = 184 \bmod 60 = \mathbf{4} \quad (\text{正确，序号 } 4 \text{ 即戊辰 ✓}).
   $$
   然而，由 [@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity]（第 (1) 款），在满容量 $K = 60 = 3 \times 4 \times 5$（$n = 3$）下，最大盲坐标数为 $\operatorname{maximumBlindCoordinateCount} = 3 - 1 = 2$（因为 $m_0 m_1 = 3 \times 4 = 12 < 60$，甚至 $m_1 m_2 = 4 \times 5 = 20 < 60$），故最小汉明距离仅为 $d = 3 - 2 = \mathbf{1}$！显式距离 $1$ 碰撞见证对：取 $x = 0$（甲子，码字 $(0, 0, 0)$）与 $y = m_0 m_1 = 12$（丙子，码字 $(0, 0, 2)$），两者在前两个通道上完全一致，汉明距离恰为 $1$；一旦模 $5$ 通道被抹除（$s = 1 \not< d = 1$），甲子 $0$ 与丙子 $12$（以及戊子 $24$、庚子 $36$、壬子 $48$）立即无法区分。

2. **扩充冗余模系与精确最小距离 $d = n - b$ 的容错阶梯表（针对六十甲子 $K = 60$）**：
   依据 [@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding]（第 (1)、(2)、(3) 款），我们在 $(3, 4, 5)$ 基础上依次增入七曜宿值模 $7$ 与十一参数模 $11$，计算 $K = 60$ 下的最大盲坐标数 $b$、精确最小距离 $d = n - b$ 以及可容忍的最大抹除数 $s_{\max} = d - 1$ 与最大纠错数 $e_{\max} = \lfloor (d-1)/2 \rfloor$：

| 互素模数序列 $\mathbf{m}$ | 通道数 $n$ | 满积容量 $\prod m_i$ | 满足 $\prod_{i\in S} m_i < 60$ 的最大盲子集 | 最大盲坐标数 $b$ | 精确最小距离 $d = n - b$ | 纯抹除容限 $s_{\max} = d-1$ | 纯纠错容限 $e_{\max}$ |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$(3, 4, 5)$**（干支三通道） | $3$ | $60$ | $\{4, 5\}$（积 $20 < 60$） | $2$ | $3 - 2 = \mathbf{1}$ | $0$（无抗抹除力） | $0$ |
| **$(3, 4, 5, 7)$**（干支 + 七曜） | $4$ | $420$ | $\{5, 7\}$（积 $35 < 60$；而 $3\times 4\times 5 = 60 \not< 60$） | $2$ | $4 - 2 = \mathbf{2}$ | **$1$（任意单通道抹除可恢复）** | $0$（可检 $1$ 错） |
| **$(3, 4, 5, 7, 11)$**（五模冗余码） | $5$ | $4620$ | $\{7, 11\}$ 积 $77 \ge 60$，最大盲集为 $\{5, 11\}$（积 $55 < 60$） | $2$ | $5 - 2 = \mathbf{3}$ | **$2$（任意双通道抹除可恢复）** | **$1$（可纠任意 $1$ 错）** |

   - **单通道抹除恢复实例（$\mathbf{m} = (3, 4, 5, 7),\; d = 2,\; e = 0,\; s = 1$）**：设真实历日为 $t = 51$（**乙卯**，第 $52$ 干支），其完整四通道码字为 $(51 \bmod 3, 51 \bmod 4, 51 \bmod 5, 51 \bmod 7) = (0, 3, 1, 2)$。若简牍残损抹去了模 $5$ 天干通道，接收字为 $(0, 3, ?, 2)$。在保留的三通道 $(3, 4, 7)$（乘积 $84 > 60$）上，由 $t \equiv 0 \pmod 3$ 与 $t \equiv 3 \pmod 4$ 先锁定 $t \equiv 3 \pmod{12}$，在 $t < 60$ 中仅有 $5$ 个候选 $\{3, 15, 27, 39, 51\}$；再核对模 $7$ 余数 $(3, 1, 6, 4, 2)$，唯有 $t = \mathbf{51}$ 满足 $51 \bmod 7 = 2$，实现唯一解码！
   - **有限窗口源码证书复核（$\mathbf{m} = (4, 9, 25)$，总容量 $900$）**：在模块 `FiniteWindowCRTIndistinguishability` 的源码证书 `window_4_9_25_certificate` 中，两两互素窗口 $W = \{4, 9, 25\}$ 的状态空间基数为 $4 \times 9 \times 25 = 900$；对目標余数 $(3, 7, 11)$，自然数步 $n = 511$ 精确满足 $511 = 127 \times 4 + 3 \equiv 3 \pmod 4$、$511 = 56 \times 9 + 7 \equiv 7 \pmod 9$、$511 = 20 \times 25 + 11 \equiv 11 \pmod{25}$。
:::

::: {.viz src="ganzhi-residues" preset="seven" height="500"}
**加上 mod 7，抹去 mod 5 仍只剩乙卯。** 换用 $(3, 4, 5, 7)$ 四个通道，真实的日子是乙卯 $t = 51$（琥珀色框），码字 $(0, 3, 1, 2)$；抹去 mod 5 后只剩 $(0, 3, ?, 2)$。mod 3 与 mod 4 把候选缩到卯这一列的 $t = 3, 15, 27, 39, 51$，它们的 mod 7 余数（格角小字）依次为 $3, 1, 6, 4, 2$，只有 $51$ 与 $2$ 一致，保留积 $3 \cdot 4 \cdot 7 = 84 \ge 60$。表中 $(3, 4, 5, 7)$ 的最小距离为 $d = 2$，按 [@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding] 任意单个通道被抹除都能恢复，图中是抹去 mod 5 的一例。
:::

::: {.remark #rem-xuan-ch04-s02-sunzi-qin-jiushao-dayan-history title="文献考据：从《孙子算经》三模幂等元到秦九韶《数书九章》大衍总术的约奇弗约偶"}
回顾本节的形式化定理，我们可以清楚看到中国古代同余算术在现代编码论中的精确位置：

1. **《孙子算经》的正交幂等基构造**：《孙子算经》卷下“物不知数”取互素模系 $(3, 5, 7)$（满容量 $105$），给出权数 $70, 21, 15$，满足 $70 + 21 + 15 = 106 \equiv 1 \pmod{105}$。这正是定理 [@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity]（第 (1) 款，`chinese_remainder_bijective`）在环 $\mathbb{Z}/105\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z} \times \mathbb{Z}/7\mathbb{Z}$ 中的三个标准正交幂等元 $(1,0,0), (0,1,0), (0,0,1)$。
2. **秦九韶“元数非互素”化约与 `pairwise_coprime_is_necessary`**：秦九韶在《数书九章·大衍总术》中专门处理了历法中常见的“元数（模数）不互素”情形（如天干 $10$ 与地支 $12$，或定理 [@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity] 第 (3) 款中的模 $2$ 与模 $4$）。秦九韶提出“约奇弗约偶”（将最大公约数连同其素因子幂全部归入同一个模数，使其余模数与之绝对互素，如将 $(10, 12)$ 约化为互素的 $(5, 12)$，因为 $10=2\times 5, 12=4\times 3$，若约 $12$ 为 $6$ 则 $\gcd(10,6)=2$ 仍不互素，唯有约 $10$ 为 $5$ 方得 $\gcd(5, 12) = 1$！）。这与定理 `pairwise_coprime_is_necessary` 完全吻合：未经互素约化的模系在满乘积下最小距离为 $0$，唯有化约为两两互素的“定母”$(3, 4, 5)$ 后，才重新获得距离 $d = 1$ 的中国剩余双射；而当进一步加入七曜模 $7$ 构成冗余余数码（RRNS）时，精确距离公式 $d = n - b$（[@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding]）便赋予了历谱抵抗竹简残损与抄写讹误的严格容错能力。至此，第二卷完成了对五行循环群与干支余数历法的全部形式化建构；在第三卷（第五章与第六章）中，我们将迈向九宫洛书的二维环面组合学以及有限预测窗口下的理性决策与主体能动性理论。
:::
