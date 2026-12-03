# 第四章 天干地支与六十甲子历法：斜积最小周期定律、中国剩余双射与余数抹除恢复判据

> *“天干十，地支十二，相配六十甲子，周而复始，未尝有毫发之爽。”* —— 古历法通义

在前三章中，我们从太极两仪的原子否定刚性与对合轨道横截出发，依次推演了四象、八卦与《周易》六十四卦在布尔超立方体 $\mathbb{F}_2^6$ 上的变爻汉明壳层与异或差分三角形可逆映射，以及五行生克在五阶循环群 $\mathbb{Z}_5$ 上的双哈密顿圈分解与自同构共轭。当古典象数学从空间卦象与五相流转迈向时间纪年与术数推步时，一套贯穿中国历史三千余年的复合模算术坐标系统随之登场——**十天干**（甲、乙、丙、丁、戊、己、庚、辛、壬、癸）与**十二地支**（子、丑、寅、卯、辰、巳、午、未、申、酉、戌、亥）同步耦合而成的**六十甲子历法**。

从殷商甲骨文的干支纪日、汉代《太初历》与《三统历》的岁星纪年，到传统命理学（四柱八字）与择日术数中的年、月、日、时四柱推演，天干与地支始终遵循“阳干配阳支、阴干配阴支”的铁律：十干与十二支的笛卡尔积本有 $10 \times 12 = 120$ 种理论序对，但实际历法轨道却严格只遍历其中 $60$ 个合法甲子态（如“甲子”“乙丑”直至“癸亥”），而将另外 $60$ 个奇偶异相序对（如“甲丑”“乙子”）永久排除在外。进一步地，在出土简牍残片校勘或传统术数残缺四柱的推算中，若某一柱的部分余数通道因墨迹漫漶而丢失，观测者究竟在什么算术容量边界内仍能唯一还原真实历法时刻？

本章将干支历法严格建立在有限循环群斜积动力系统与数论剩余编码之上：首先由**斜积最小周期定理**（`skew_minimalPeriod_zmod`）证明基底周期 $p=10$ 与纤维模数 $q=12$ 在同步步进下的最小周期恰为 $10 \cdot \frac{12}{\gcd(12,10)} = 60$；其次由**中国剩余定理双射**（`chinese_remainder_bijective`）将六十甲子环 $\mathbb{Z}_{60}$ 同构分解为互素直积 $\mathbb{Z}_5 \times \mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3 \times \mathbb{Z}_5$，给出从干支序对 $(a,b)$ 唯一反解甲子序号 $t \in \{0,\dots,59\}$ 的显式公式；最后由**保留余数恢复充要判据**（`retained_residue_recovery_iff_product_capacity`）与**任意坐标抹除恢复判据**（`arbitrary_coordinate_erasure_criterion`），精确刻画多通道余数编码在部分坐标抹除下的唯一可恢复阈值。

本章进而在两个专题分节中展开深度形式化推演：在 [4.1 十天干与十二地支：同奇偶耦合轨道、斜积最小周期与旬空结构](ch04-s01-stems-branches-skew-product-and-lcm-period-sixty.md) 中，我们结合循环步进生成元精确阶与有限循环群向无挠群的同态零化刚性定理（[@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity]）以及模算术序列全局周期与初态回归等价律（[@thm-xuan-ch04-s01-periodic-return-and-companion-order]），完整解析 $120$ 干支序对的 $60 + 60$ 奇偶双陪集分解与六甲“旬空（空亡）”二支的逆移几何；在 [4.2 孙子算经物不知数、互素模积中国剩余双射与单通道余数抹除恢复](ch04-s02-sunzi-chinese-remainder-bijection-and-erasure-decoding.md) 中，我们通过中国剩余双射与有限互素窗口满射定理（[@thm-xuan-ch04-s02-crt-bijection-and-window-surjectivity]）、冗余余数码（RRNS）最大动态范围与精确最小汉明距离盲坐标公式及错误—抹除联合唯一解码定理（[@thm-xuan-ch04-s02-dynamic-range-distance-and-erasure-decoding]）以及满容量中国剩余码距离退化为 $1$ 与两两互素必要性定理（[@thm-xuan-ch04-s02-full-crt-distance-one-and-coprime-necessity]），将《孙子算经》与秦九韶“大衍求一术”严格确立于现代容错余数编码理论之上。

---

## 4.1 十天干、十二地支与斜积最小周期定律：为何 $10 \times 12$ 折半为六十甲子？

在离散模算术中，十天干对应模 $10$ 循环加群 $\mathbb{Z}_{10} = \mathrm{ZMod}(10)$（可按阴阳奇偶 $\mathbb{Z}_2$ 与五行属性 $\mathbb{Z}_5$ 分解为 $\mathbb{Z}_{10} \cong \mathbb{Z}_2 \times \mathbb{Z}_5$），十二地支对应模 $12$ 循环加群 $\mathbb{Z}_{12} = \mathrm{ZMod}(12)$（可按四时孟仲季 $\mathbb{Z}_4 \times \mathbb{Z}_3$ 分解）。我们将十天干按序编码为 $a \in \{0,1,\dots,9\}$（甲 $=0$，乙 $=1$，$\dots$，癸 $=9$），将十二地支按序编码为 $b \in \{0,1,\dots,11\}$（子 $=0$，丑 $=1$，$\dots$，亥 $=11$）。

历法时间的每一次单步推进（一日或一岁），在干支乘积空间 $\mathbb{Z}_{10} \times \mathbb{Z}_{12}$ 上诱导同步平移映射：

$$
T(a, b) := \bigl((a + 1) \bmod 10,\; (b + 1) \bmod 12\bigr).
$$

从甲子原点 $(a_0, b_0) = (0, 0)$ 出发，经过 $t$ 步演化后的干支状态为 $(a_t, b_t) = (t \bmod 10,\; t \bmod 12)$。为什么这条轨道只包含 $60$ 个状态，而不是满乘积空间的 $120$ 个状态？原因在于两个互为表里的代数约束：

1. **阴阳同偶同奇守恒（Parity Invariant）**：由于 $\gcd(10, 12) = 2$，对任意时间步 $t \in \mathbb{Z}$，皆有 $a_t \equiv t \equiv b_t \pmod 2$，即
   $$
   (b_t - a_t) \equiv 0 \pmod 2.
   $$
   因此，干支轨道被严格限制在 $\mathbb{Z}_{10} \times \mathbb{Z}_{12}$ 的指数为 $2$ 的同奇偶子群 $\mathcal{G}_{60} := \{(a,b) \in \mathbb{Z}_{10}\times\mathbb{Z}_{12} : a \equiv b \pmod 2\}$ 内：凡天干为阳（$a$ 为偶数：甲、丙、戊、庚、壬）必配阳支（$b$ 为偶数：子、寅、辰、午、申、戌）；凡天干为阴（$a$ 为奇数：乙、丁、己、辛、癸）必配阴支（$b$ 为奇数：丑、卯、巳、未、酉、亥）。
2. **斜积动力系统的最小周期放大律**：将天干视为基底动力系统 $f : \mathbb{Z}_{10} \to \mathbb{Z}_{10},\, a \mapsto a+1$（其基底最小周期为 $p = 10$），将地支视为模 $q = 12$ 的循环纤维，每一步叠加纤维增量 $\phi(a) \equiv 1 \pmod{12}$。在一个完整天干周期（“一旬” $p = 10$ 日）内，地支纤维累积的总位移为 $S = \sum_{j=0}^{9} 1 = 10 \equiv -2 \pmod{12}$。这正是传统命理与奇门遁甲所谓**“旬空（空亡）”**的算术根源：每一旬十天干走完一轮，十二地支恰好走过 $10$ 支、余下 $2$ 支轮空（例如甲子旬中戌亥空，下一旬首便从“甲戌”接续）。由斜积最小周期公式，地支纤维要与天干基底同时回归原点 $(0,0)$，必须经历 $\frac{q}{\gcd(q, S)} = \frac{12}{\gcd(12, 10)} = 6$ 旬（即六旬甲子：甲子、甲戌、甲申、甲午、甲辰、甲寅），总周期恰为 $10 \times 6 = 60$！

::: {.viz src="ganzhi-residues" preset="orbit" height="500"}
**同步走六十步回到甲子。** 竖排十天干、横排十二地支。从甲子 $(0, 0)$ 出发，天干与地支每天各进一格，青色的格是走过的日子，格中数字是第几天。第 $60$ 步第一次回到甲子，与斜积公式 $10 \cdot 12 / \gcd(12, 10) = 60$ 相同；走过的 $60$ 格都满足 $a - b$ 为偶数，暗格（$a - b$ 为奇数）一个也没有碰到，这就是第 1 项的阴阳同偶同奇。
:::

我们将干支斜积轨道、互素中国剩余双射以及多通道余数编码体系合并为如下严格定义。

::: {#def-xuan-ch04-ganzhi-skew-orbit-and-residue-code .definition title="干支斜积周期轨道、六十甲子互素分解与多模余数编码"}
（**MODEL**）在有限循环群与模算术编码框架下，定义干支历法与多通道余数系统的三类核心对象：

1. **循环纤维斜积步进（`skewStep`）与干支轨道**：设基底映射为 $f : \alpha \to \alpha$，纤维模数为 $q \ge 1$，增量映射为 $\phi : \alpha \to \mathrm{ZMod}(q)$。斜积单步映射定义为 $\mathrm{skewStep}(f,\phi)(x,y) := (f(x),\, y + \phi(x))$。取 $\alpha = \mathrm{ZMod}(10)$、$f(a)=a+1$、$q=12$ 及常值增量 $\phi(a)=1$，从 $(0,0)$ 生成的轨道即为**六十甲子干支历法轨道** $\mathcal{G}_{60} \subset \mathrm{ZMod}(10) \times \mathrm{ZMod}(12)$。
2. **六十甲子的中国剩余互素通道与显式反解**：将模 $60$ 历法时刻 $t \in \mathrm{ZMod}(60)$ 投影至互素因子通道 $(u_5, b_{12}) := (t \bmod 5,\; t \bmod 12) \in \mathrm{ZMod}(5) \times \mathrm{ZMod}(12)$（因 $\gcd(5,12)=1$），或进一步将 $\mathrm{ZMod}(12) \cong \mathrm{ZMod}(4) \times \mathrm{ZMod}(3)$ 展开为三通道 $(t \bmod 3,\; t \bmod 4,\; t \bmod 5)$。给定满足阴阳同偶条件 $a \equiv b \pmod 2$ 的干支代表元 $a \in \{0,\dots,9\}$ 与 $b \in \{0,\dots,11\}$，其对应的唯一甲子序号 $t \in \{0,\dots,59\}$ 由六旬偏移公式给出：
   $$
   t(a, b) := a + 10 \cdot \left(\left(5 \cdot \frac{b - a}{2}\right) \bmod 6\right).
   $$
3. **有限状态集的多模余数编码与抹除恢复（Residue Erasure Coding）**：设待编码的有限状态空间为 $\mathrm{Fin}\,K = \{0, 1, \dots, K-1\}$，观测通道由一组两两互素的模数序列 $\mathbf{m} = (m_0, m_1, \dots, m_{r-1})$（满足 $\gcd(m_i, m_j) = 1, i \neq j$）给出。当其中部分坐标被抹除而仅保留子集 $S \subseteq \{0,\dots,r-1\}$ 时，保留余数读出映射定义为：
   $$
   \mathrm{retainedResidue}_{S}(x) := (x \bmod m_i)_{i \in S} \;\in\; \prod_{i \in S} \mathrm{ZMod}(m_i), \qquad x \in \mathrm{Fin}\,K.
   $$
:::

下面的定理将斜积动力系统的最小周期乘积公式与互素模数的中国剩余环同构双射锚定在 Lean 4 冻结声明之上。

::: {#thm-xuan-ch04-skew-period-and-chinese-remainder .theorem lean="D5/S1/Dynamics/PeriodicOrbits/SkewZModOrder.skew_minimalPeriod_zmod D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective" title="循环纤维斜积最小周期定律与中国剩余定理典范双射"}
在离散周期轨道与模算术模块中，以下两项基本定理成立：

1. **循环坐标斜积最小周期公式（`skew_minimalPeriod_zmod`）**：设 $q \neq 0$，基底点 $x \in \alpha$ 在映射 $f : \alpha \to \alpha$ 下属于有限周期轨道且基底最小周期为 $p = \mathrm{minimalPeriod}(f, x) > 0$。记一个基底周期内的纤维增量总和为 $S = \sum_{j \in \mathrm{Fin}\,p} \phi(f^{[j]}(x)) \in \mathrm{ZMod}(q)$（其自然数代表元记为 $S_{\mathrm{nat}} = S.\mathrm{val}$）。则对任意纤维初值 $y \in \mathrm{ZMod}(q)$，联合状态 $(x, y)$ 在斜积映射 $\mathrm{skewStep}(f, \phi)$ 下的最小周期精确等于：
   $$
   \mathrm{minimalPeriod}\bigl(\mathrm{skewStep}(f, \phi),\, (x, y)\bigr) = p \cdot \frac{q}{\gcd(q,\, S_{\mathrm{nat}})}.
   $$
2. **中国剩余定理典范双射（`chinese_remainder_bijective`）**：对任意两个互素自然数 $m, n \in \mathbb{N}$（满足 $\mathrm{Nat.Coprime}(m, n)$，即 $\gcd(m, n) = 1$），从乘积剩余类环 $\mathrm{ZMod}(m \cdot n)$ 到分通道直积环 $\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)$ 的典范环同态是严格双射：
   $$
   \mathrm{Nat.Coprime}(m, n) \;\Longrightarrow\; \mathrm{Function.Bijective}\!\Big(\mathrm{ZMod}(m \cdot n) \longrightarrow \mathrm{ZMod}(m) \times \mathrm{ZMod}(n)\Big).
   $$
:::

::: proof
第 1 项中，斜积映射迭代 $k$ 步后基底分量回到 $x$ 当且仅当基底最小周期 $p$ 整除 $k$，即 $k = m \cdot p$（$m \ge 1$）。此时纤维分量经过 $m$ 个完整基底周期，累积总位移为 $m \cdot S \in \mathrm{ZMod}(q)$。在循环加群 $\mathrm{ZMod}(q)$ 中，$m \cdot S = 0$ 当且仅当元素 $S$ 的加法阶 $\frac{q}{\gcd(q, S_{\mathrm{nat}})}$ 整除周期倍数 $m$；取最小正整数 $m = \frac{q}{\gcd(q, S_{\mathrm{nat}})}$，即得联合最小周期为 $p \cdot \frac{q}{\gcd(q, S_{\mathrm{nat}})}$。第 2 项中，由 $\gcd(m, n) = 1$ 知，若 $x \equiv y \pmod m$ 且 $x \equiv y \pmod n$，则 $\mathrm{lcm}(m, n) = m \cdot n$ 整除 $x - y$，故典范映射单射；又因有限集基数相等 $|\mathrm{ZMod}(m \cdot n)| = m \cdot n = |\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)|$，由有限集单射即双射（或直接由模逆元显式粘合）证毕。完整证明由 Lean 内核检查。
:::

---

## 4.2 历法余数抹除与状态重构：保留乘积容量判据与抗抹除容错边界

在传统历算、简帛历谱复原以及术数推步中，观测者拿到的往往是**残缺的模余数记录**。例如，将六十甲子时刻 $t \in \mathrm{Fin}\,60$ 投射到两两互素的三通道 $(m_0, m_1, m_2) = (3, 4, 5)$（分别对应三才/地支三合局模 $3$、四象/地支四仲局模 $4$、五行/天干五合局模 $5$，总乘积容量 $3 \times 4 \times 5 = 60$）或扩充四通道 $(m_0, m_1, m_2, m_3) = (3, 4, 5, 7)$（增入七曜宿值模 $7$，总乘积容量 $420$）后：

- 如果文献残损导致其中 $s$ 个余数通道被抹除，仅保留子集 $S$ 中的余数读数，我们在什么条件下仍能毫无歧义地唯一锁定原始状态 $t \in \mathrm{Fin}\,K$？
- 如果被抹除的 $s$ 个坐标是**任意未知位置**的通道（最坏情况抹除），状态容量 $K$ 与保留通道数 $r - s$ 之间必须满足怎样的不等式？

下面的形式化定理给出了这两个问题的充要代数判据：对于给定保留集 $S$，状态可唯一恢复当且仅当状态空间基数 $K$ 不超过保留模数之积 $\prod_{i \in S} m_i$；而要想抵御**任意 $s$ 个坐标**的抹除，状态基数 $K$ 必须不超过**最小的 $r - s$ 个互素模数之积**！

::: {#thm-xuan-ch04-residue-capacity-and-erasure-recovery .theorem lean="D5/S3/ConceptDynamics/ResidueCoding/RetainedResidueRecoveryCriterion.retained_residue_recovery_iff_product_capacity D5/S3/ConceptDynamics/ResidueCoding/ArbitraryCoordinateErasureCriterion.arbitrary_coordinate_erasure_criterion" title="保留余数恢复的乘积容量充要判据与任意坐标抹除恢复定理"}
在两两互素的多通道余数编码系统中，状态唯一可恢复性满足以下两条充要判据：

1. **保留余数集唯一恢复与乘积容量等价（`retained_residue_recovery_iff_product_capacity`）**：设有限保留通道集上的模数族 $m_i > 0$（$i \in S$）两两互素。则保留余数读出映射 $\mathrm{retainedResidue}_S : \mathrm{Fin}\,K \to \prod_{i \in S} \mathrm{ZMod}(m_i)$ 是单射（即任意状态 $x \in \mathrm{Fin}\,K$ 均可由保留余数唯一恢复），当且仅当状态空间大小 $K$ 不超过保留模数的乘积容量：
   $$
   \mathrm{Function.Injective}(\mathrm{retainedResidue}_S) \;\Longleftrightarrow\; K \le \prod_{i \in S} m_i.
   $$
2. **任意 $s$ 坐标抹除下的最坏情况恢复判据（`arbitrary_coordinate_erasure_criterion`）**：设 $r$ 个模数 $m : \mathrm{Fin}\,r \to \mathbb{N}$ 两两互素、每个模数至少为 $2$（$m_i \ge 2$），且按非递减次序排列（$m_0 \le m_1 \le \dots \le m_{r-1}$）。对给定的抹除预算 $s \le r$，系统在抹除**任意** $s$ 个坐标后（即保留任意 $r - s$ 个坐标）均能唯一恢复 $\mathrm{Fin}\,K$ 中的状态，当且仅当状态总数 $K$ 不超过前 $r - s$ 个最小模数的乘积：
   $$
   \mathrm{ArbitraryErasureRecoverable}(m, K, s) \;\Longleftrightarrow\; K \le \prod_{j=0}^{r - s - 1} m_j.
   $$
:::

::: proof
第 1 项中，记保留模数之积为 $M_S = \prod_{i \in S} m_i$。因各 $m_i$ 两两互素，由多模中国剩余定理，两个自然数 $x, y < K$ 在所有保留通道 $i \in S$ 上同余（$x \equiv y \pmod{m_i}$）当且仅当 $x \equiv y \pmod{M_S}$。若 $K \le M_S$，则对任意 $0 \le x, y < K$，$|x - y| < M_S$，故 $x \equiv y \pmod{M_S} \implies x = y$，读出映射单射；反之，若 $K > M_S$，则状态 $x = 0 \in \mathrm{Fin}\,K$ 与 $y = M_S \in \mathrm{Fin}\,K$ 在所有保留模数下余数均为 $0$，发生碰撞，单射性不成立。第 2 项中，由第 1 项知，对每一个基数为 $r - s$ 的保留子集 $S$，可恢复性等价于 $K \le \prod_{i \in S} m_i$；由于模数已按非递减序 $m_0 \le m_1 \le \dots \le m_{r-1}$ 排列，所有大小为 $r - s$ 的子集乘积中的最小值恰好由前 $r - s$ 个最小模数 $\{m_0, \dots, m_{r-s-1}\}$ 给出，故“对一切保留子集皆可恢复”当且仅当 $K \le \prod_{j=0}^{r-s-1} m_j$。完整证明由 Lean 内核检查。
:::

::: {.viz src="ganzhi-residues" preset="lose" height="500"}
**抹去一个通道，候选从一个变成三个。** 用 $(3, 4, 5)$ 三个余数通道记六十甲子，真实的日子是甲子 $t = 0$（琥珀色框），码字为 $(0, 0, 0)$。抹去 mod 3 后只剩 $(?, 0, 0)$：保留积 $4 \cdot 5 = 20 < 60$，青色的候选是甲子、甲申、甲辰三格（$t = 0, 20, 40$，格中标第 $1, 21, 41$ 天），它们的 mod 4 与 mod 5 余数完全相同。这正是 [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] 第 1 项中保留积小于 $K$、无法唯一恢复的情形。
:::

---

## 4.3 算例审计与历史文献定位：六十甲子反解、六甲旬空表与残柱抹除恢复

为了直观展示斜积周期放大律 $10 \times \frac{12}{\gcd(12,10)} = 60$ 与中国剩余同构 $\mathbb{Z}_{60} \cong \mathbb{Z}_3 \times \mathbb{Z}_4 \times \mathbb{Z}_5$ 的内在几何，我们先将六十甲子按六个天干周期（“六甲旬”）整理为如下结构审计总表：

| 旬序 $u \in \{0,\dots,5\}$ | 旬首干支与坐标 $(a,b)$ | 旬内时间范围 $t = a + 10u$ | 旬终干支与坐标 $(a,b)$ | 旬空（空亡）二支 | 旬首三模余数 $(t\bmod 3, t\bmod 4, t\bmod 5)$ |
| :---: | :--- | :---: | :--- | :---: | :---: |
| **$u = 0$（第一旬）** | **甲子** $(0, 0)$ | $0 \sim 9$ | 癸酉 $(9, 9)$ | 戌、亥 $(10, 11)$ | $(0,\, 0,\, 0)$ |
| **$u = 1$（第二旬）** | **甲戌** $(0, 10)$ | $10 \sim 19$ | 癸未 $(9, 7)$ | 申、酉 $(8, 9)$ | $(1,\, 2,\, 0)$ |
| **$u = 2$（第三旬）** | **甲申** $(0, 8)$ | $20 \sim 29$ | 癸巳 $(9, 5)$ | 午、未 $(6, 7)$ | $(2,\, 0,\, 0)$ |
| **$u = 3$（第四旬）** | **甲午** $(0, 6)$ | $30 \sim 39$ | 癸卯 $(9, 3)$ | 辰、巳 $(4, 5)$ | $(0,\, 2,\, 0)$ |
| **$u = 4$（第五旬）** | **甲辰** $(0, 4)$ | $40 \sim 49$ | 癸丑 $(9, 1)$ | 寅、卯 $(2, 3)$ | $(1,\, 0,\, 0)$ |
| **$u = 5$（第六旬）** | **甲寅** $(0, 2)$ | $50 \sim 59$ | 癸亥 $(9, 11)$ | 子、丑 $(0, 1)$ | $(2,\, 2,\, 0)$ |

从上表可以清晰看出：每走完一旬（$\Delta t = 10$），天干回归甲（$a = 0$，故模 $5$ 余数恒为 $0$），而地支坐标在 $\mathbb{Z}_{12}$ 中产生固定平移 $\Delta b \equiv 10 \equiv -2 \pmod{12}$。因此，六旬首的地支序号依次按逆时针退二支排列为 $0 \to 10 \to 8 \to 6 \to 4 \to 2$，恰好遍历 $\mathbb{Z}_{12}$ 中的全部 $6$ 个偶数阳支；与此同时，每一旬被跳过而未能配对的“旬空”二支也随之逆退二位，六旬合计轮空 $6 \times 2 = 12$ 支，恰将十二地支无遗漏地轮空一遍。

在此基础上，我们在下面的算例中对 [@thm-xuan-ch04-skew-period-and-chinese-remainder] 与 [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] 进行完整的手算核验：既检验六十甲子干支反解公式与奇偶禁戒律，又检验三通道 $(3,4,5)$ 与四通道 $(3,4,5,7)$ 下的抗抹除恢复边界。

::: {#ex-xuan-ch04-sexagenary-inversion-and-pillar-erasure .example title="六十甲子干支反解、甲丑奇偶禁戒与多模余数抹除恢复算术审计"}
1. **干支序对 $(a,b)$ 的显式反解与六旬首检验**：
   对合法干支序对 $(a,b) \in \{0,\dots,9\} \times \{0,\dots,11\}$（满足 $a \equiv b \pmod 2$），设 $t = a + 10 u$（$u \in \{0,\dots,5\}$ 为旬序）。代入 $t \equiv b \pmod{12}$ 得 $10 u \equiv b - a \pmod{12}$，约去公约数 $2$ 得 $5 u \equiv \frac{b-a}{2} \pmod 6$。因 $5^2 = 25 \equiv 1 \pmod 6$（即 $5$ 在模 $6$ 下的乘法逆元就是 $5$ 本身），故 $u = \left(5 \cdot \frac{b-a}{2}\right) \bmod 6$：

   - **甲子（$a=0$ 甲，$b=0$ 子）**：
     $$
     \frac{b - a}{2} = \frac{0 - 0}{2} = 0 \;\Longrightarrow\; u = (5 \times 0) \bmod 6 = 0 \;\Longrightarrow\; t = 0 + 10 \times 0 = 0,
     $$
     对应六十甲子第 $1$ 干支（甲子旬首）。
   - **甲戌（$a=0$ 甲，$b=10$ 戌）**：
     $$
     \frac{b - a}{2} = \frac{10 - 0}{2} = 5 \;\Longrightarrow\; u = (5 \times 5) \bmod 6 = 25 \bmod 6 = 1 \;\Longrightarrow\; t = 0 + 10 \times 1 = 10,
     $$
     对应第 $11$ 干支（第二旬甲戌旬首，印证甲子旬走完 $10$ 步后戌 $=10$、亥 $=11$ 轮空）。
   - **丙寅（$a=2$ 丙，$b=2$ 寅）与丙子（$a=2$ 丙，$b=0$ 子）**：
     对丙寅，$b - a = 0 \implies u = 0 \implies t = 2$；对丙子，$\frac{0-2}{2} = -1 \equiv 5 \pmod 6 \implies u = (5\times 5)\bmod 6 = 1 \implies t = 2 + 10 = 12$（甲戌旬第三日）。
   - **癸亥（$a=9$ 癸，$b=11$ 亥）**：
     $$
     \frac{b - a}{2} = \frac{11 - 9}{2} = 1 \;\Longrightarrow\; u = (5 \times 1) \bmod 6 = 5 \;\Longrightarrow\; t = 9 + 10 \times 5 = 59,
     $$
     对应第 $60$ 干支（六旬终局，下一步 $+1$ 归零回甲子 $(0,0)$）。
   - **“甲丑”奇偶禁戒验证（$a=0$ 甲，$b=1$ 丑）**：
     因 $b - a = 1 - 0 = 1 \not\equiv 0 \pmod 2$，阴阳奇偶同余不变量被破坏；同余方程组 $t \equiv 0 \pmod{10}$ 与 $t \equiv 1 \pmod{12}$ 在模 $\gcd(10,12)=2$ 下导出矛盾 $0 \equiv 1 \pmod 2$，故“甲丑”及一切阴阳异偶序对在六十甲子轨道中绝对不可达。

2. **三通道 $(3,4,5)$ 与四通道 $(3,4,5,7)$ 下的余数抹除恢复审计（$K = 60$）**：

   - **无冗余三通道 $\mathbf{m} = (3, 4, 5)$（$r = 3$）**：
     全保留（$s = 0$）时乘积容量为 $3 \times 4 \times 5 = 60 \ge K = 60$，由 [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] 第 1 项，完整三元余数 $(r_3, r_4, r_5) = (t \bmod 3, t \bmod 4, t \bmod 5)$ 唯一恢复 $t \in \mathrm{Fin}\,60$，其显式中国剩余重构式为：
     $$
     t = (40\,r_3 + 45\,r_4 + 36\,r_5) \bmod 60,
     $$
     其中正交幂等权系数满足 $40 \equiv 1 \pmod 3$、$45 \equiv 1 \pmod 4$、$36 \equiv 1 \pmod 5$。然而，一旦发生单通道抹除（$s = 1$），前 $r - s = 2$ 个最小模数之积仅为 $m_0 m_1 = 3 \times 4 = 12 < 60$（即便保留最大的两个模数 $4 \times 5 = 20 < 60$），容量严格不足：例如抹除模 $3$ 通道后，$t = 0$（甲子）、$t = 20$（甲申）与 $t = 40$（甲辰）在模 $4$ 与模 $5$ 下均给出相同的余数对 $(0, 0)$，无法区分。
   - **单抹除容错四通道 $\mathbf{m} = (3, 4, 5, 7)$（$r = 4$）**：
     增入七曜模 $7$ 后，模数序列按非递减序排列为 $3 < 4 < 5 < 7$。当允许抹除**任意 $s = 1$ 个通道**时，任意保留 $3$ 个通道的最小可能乘积容量恰为前 $r - s = 3$ 个最小模数之积：
     $$
     \prod_{j=0}^{4-1-1} m_j = m_0 m_1 m_2 = 3 \times 4 \times 5 = 60 \ge K = 60.
     $$
     由 [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] 第 2 项，此时无论哪一个通道在简牍残损中被抹除（哪怕被抹除的是容量最大的模 $7$ 通道），仅凭剩余三个通道即可在 $\mathrm{Fin}\,60$ 中百分之百唯一还原干支序号 $t$！若进一步要求抵御任意 $s = 2$ 个通道同时抹除，则最小保留乘积降为 $m_0 m_1 = 3 \times 4 = 12 < 60$，此时仅能唯一区分 $K \le 12$ 的单地支周期状态。
:::

::: {#rem-xuan-ch04-sunzi-qinyi-and-calendrical-astronomy .remark title="文献考据：《孙子算经》物不知数、秦九韶“大衍求一术”与历法上元积年"}
中国古典数论与天文学历法的发展，正是围绕干支周期与多模同余方程组展开的。《孙子算经》（约公元 4—5 世纪）卷下第 26 题提出著名的“物不知数”问题，以两两互素的三模系 $(3, 5, 7)$（总周期 $105$）给出构造性解公式（后世歌诀称“三人同行七十稀，五树梅花廿一枝，七子团圆正半月，除百零五便得知”，其中 $70 \equiv 1 \pmod 3$、$21 \equiv 1 \pmod 5$、$15 \equiv 1 \pmod 7$ 恰为三个正交幂等元）。自汉代《三统历》至唐代一行《大衍历》、南宋秦九韶《数书九章》（1247 年）卷一“大衍总术”，历学家为了推算干支纪日（模 $60$）、朔望月与回归年气朔交会（所谓“上元积年”），发展出完备的**大衍求一术**，不仅能求解两两互素的同余式，还给出了非互素模数（如天干 $10$ 与地支 $12$）化约公因子为互素模系（如 $5$ 与 $12$）的系统算法。本章通过 [@thm-xuan-ch04-skew-period-and-chinese-remainder] 与 [@thm-xuan-ch04-residue-capacity-and-erasure-recovery]，将传统干支历算与大衍同余术严格纳入现代周期动力系统与容错剩余编码的形式化版图。
:::

本章的斜积周期、旬空与余数抹除都可以在下面的完整实验里逐一操作：轨道场景看同步步进与甲子、甲丑出发的两条轨道，旬空场景看六旬各空两支，余数场景可以换用 $(3, 4, 5)$ 或 $(3, 4, 5, 7)$ 通道组、抹去任意通道，并在 $60$ 个日子里挑选真实的一天。

::: {.viz src="ganzhi-residues" height="500"}
干支余数的完整实验。三个场景共用一条时间轴，左侧的实验卡就是本章与 4.1、4.2 两节引用的图；页面上的数都由对 $60$ 个日子或 $120$ 个干支序对的逐一枚举算出，只是数值演示，定理的依据是右侧列出的冻结声明。
:::
