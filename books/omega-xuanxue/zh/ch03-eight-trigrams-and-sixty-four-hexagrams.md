# 第三章 五行生克与循环群代数：五阶循环置换、群阶素因子剥离与幂映射分离

中国古典术数与自然哲学的第二座核心支柱是**五行学说**。《尚书·洪范》首列“五行：一曰水，二曰火，三曰木，四曰金，五曰土”，规定了五种基本范畴的质感与功能；战国邹衍至西汉董仲舒《春秋繁露·五行相生／五行相胜》进一步将其定型为两条相互交织的闭合有向循环——**“五行相生”**（木生火、火生土、土生金、金生水、水生木）与**“五行相克（相胜）”**（木克土、土克水、水克火、火克金、金克木）。

长期以来，五行生克常被误解为某种粗糙的朴素化学反应分类；然而，一旦从有限群论与图论的视角加以审视，五行体系实际上是一个高度凝练的离散代数结构：**它是素数阶循环群 $\mathbb{Z}_5$ 上由单位步长平移 $g(x) = x + 1 \pmod 5$ 与倍步平移 $k(x) = x + 2 \pmod 5$ 构成的双哈密顿圈正交分解，且相生圈与相克圈在有限域乘法自同构群 $\mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{F}_5^\times \cong \mathbb{Z}_4$ 的生成元 $A(x) = 2x \pmod 5$ 下严格共轭等价（$A \circ g \circ A^{-1} = k$）**。

本章将五行生克置于有限循环群代数的严格框架下，并结合 Lean 4 形式化库中的**群阶素因子剥离验证定理**、**直积循环群半阶对合同步上界定理**、**整数幂映射分别共轭与联合共轭分离定理**以及**恒等表示与幂幺若尔当（Jordan）循环生成元对比定理**，阐明五阶循环与一般有限群周期动力学的不变法则。

本章在结构上进一步展开为两个专题分节：在 [3.1 五行相生相克：五阶循环群、双生成元图与自同构共轭等价](ch03-s01-wuxing-cyclic-group-z5-and-generator-conjugacy.md) 中，我们从《尚书·洪范》与《春秋繁露》的“比相生而间相胜”出发，通过循环群典范生成元与阶定理（[@thm-xuan-ch03-s01-cyclic-generator-order-and-card]）以及素数阶群非平凡自同构无不动点刚性与 $A_5$ 五重循环轴共轭轨道定理（[@thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy]），完整刻画 $\mathbb{Z}/5\mathbb{Z}$ 的生克凯莱图与自同构传递共轭；在 [3.2 群阶素因子剥离、五重循环对称不可约性与幂映射分离定理](ch03-s02-prime-factor-peeling-and-power-map-separation.md) 中，我们通过素因子分解与对数级幂测试代价定理（[@thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost]）以及二进连续折半与平方—立方幂映射联合共轭分离定理（[@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation]），证明五重循环单群的素数不可约性并划定高阶幂映射共轭的严格代数边界。

---

## 3.1 五行循环群 $\mathbb{Z}_5$、生克双哈密顿分解与自同构共轭

我们将木、火、土、金、水五相按相生次序依次编码为模 $5$ 剩余类环（亦即五元有限域 $\mathbb{F}_5$）的五个元素：
$$
\mathbb{Z}_5 = \{0:\text{木},\; 1:\text{火},\; 2:\text{土},\; 3:\text{金},\; 4:\text{水}\}.
$$

在这一自然编码下，相生与相克不再是两条孤立的经验规则，而是同一个五阶循环群生成元的一阶平移与二阶复合，并通过倍乘自同构紧密锁合。

::: {#def-xuan-ch03-wuxing-cyclic-group-and-automorphism .definition title="五行循环群 Z₅、相生相克平移置换、自同构共轭与素因子剥离算子"}
在五阶循环群 $\mathbb{Z}_5 = \mathbb{Z}/5\mathbb{Z}$ 及一般有限可判定幺半群／循环群上，定义以下代数结构：

1. **五行相生置换（Mutual Generation Cycle）**：定义为模 $5$ 加群上的单位步长平移 $g : \mathbb{Z}_5 \to \mathbb{Z}_5$，
   $$
   g(x) := x + 1 \pmod 5,
   $$
   其有向五阶循环轨道为 $0(\text{木}) \to 1(\text{火}) \to 2(\text{土}) \to 3(\text{金}) \to 4(\text{水}) \to 0(\text{木})$。
2. **五行相克置换（Mutual Overcoming Cycle）**：定义为模 $5$ 加群上的步长 $2$ 平移（即“隔一相克”或相生算子的平方复合）$k : \mathbb{Z}_5 \to \mathbb{Z}_5$，
   $$
   k(x) := g(g(x)) = x + 2 \pmod 5,
   $$
   其有向五阶循环轨道为 $0(\text{木}) \to 2(\text{土}) \to 4(\text{水}) \to 1(\text{火}) \to 3(\text{金}) \to 0(\text{木})$。
3. **生克自同构共轭算子（Automorphism Conjugator）**：定义为加群自同构群 $\mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{F}_5^\times = \{1, 2, 3, 4\} \cong \mathbb{Z}_4$ 的四阶生成元 $A : \mathbb{Z}_5 \to \mathbb{Z}_5$，
   $$
   A(x) := 2x \pmod 5, \qquad A^{-1}(x) = 3x \pmod 5 \qquad (\text{因 } 2 \times 3 = 6 \equiv 1 \pmod 5).
   $$
4. **群阶素因子剥离算子（`stripFactor` 与 `stripFactors`）**：在任意可判定相等的幺半群 $G$ 中，给定元素 $x \in G$、正指数 $m > 0$（满足 $x^m = 1$）及候选素因子列表 $P \in \mathrm{List}\;\mathbb{N}$：单素数剥离 $\mathrm{stripFactor}\;x\;p\;m$ 在 $p > 1$、$p \mid m$ 且 $x^{m/p} = 1$ 时递归将 $m$ 除以 $p$，列表剥离 $\mathrm{stripFactors}\;x\;P\;m$ 则沿列表 $P$ 依次剥离所有冗余素因子以求取 $x$ 的精确阶 $\mathrm{orderOf}\;x$。
:::

观察定义 `[@def-xuan-ch03-wuxing-cyclic-group-and-automorphism]` 中的 $g$、$k$ 与 $A$：

- **生克正交补图律**：五阶完全图 $K_5$ 共有 $\binom{5}{2} = 10$ 条无向边。步长为 $\pm 1 \pmod 5$ 的 $5$ 条弦构成相生外五边形圈，步长为 $\pm 2 \pmod 5$ 的 $5$ 条弦构成相克内五角星圈；两者边集完全不相交且并集恰为 $K_5$，即**任意两个不同五行之间，必有且仅有“相生”或“相克”二者居其一**。
- **生克共轭同构律**：虽然平移 $g$ 与 $k$ 本身不固定原点 $0$（属于仿射对称群 $\mathrm{AGL}(1, \mathbb{F}_5) \cong \mathbb{Z}_5 \rtimes \mathbb{Z}_4$），但固定原点 $0(\text{木})$ 的线性倍乘自同构 $A(x) = 2x \pmod 5$ 满足：
  $$
  (A \circ g \circ A^{-1})(x) = 2\bigl(3x + 1\bigr) = 6x + 2 \equiv x + 2 = k(x) \pmod 5.
  $$
  这表明相生循环 $g$ 与相克循环 $k$ 在对称群 $S_5$（乃至仿射群 $\mathrm{AGL}(1, \mathbb{F}_5)$）中属于同一个共轭类：通过自同构重标号 $A$，“顺生”在代数结构上完全同构于“隔克”。

::: {.viz src="wuxing-cycle" preset="ke" height="500"}
相克的五角星。相克 $k = g^2$：木 $\to$ 土 $\to$ 水 $\to$ 火 $\to$ 金 $\to$ 木，每次隔一相，仍一笔走遍五相，$5$ 步回到木。淡色的外五边形是相生的 $5$ 条边，两者合起来正是 $K_5$ 的 $10$ 条边。这里的阶与边数都是页面的有限枚举。
:::

---

## 3.2 精确群阶的素因子剥离验证与多通道循环群半阶对合同步

在从五阶循环群 $\mathbb{Z}_5$ 推广到一般有限循环群或复合周期系统（如天干 $\mathbb{Z}_{10}$、地支 $\mathbb{Z}_{12}$ 或多通道直积群 $\prod_{i \in I} G_i$）时，我们面临两个核心代数问题：

第一，已知某元素在正周期 $m > 0$ 处回归单位元（$x^m = 1$），如何不靠暴力遍历 $1$ 到 $m$ 的所有整数，而仅通过测试 $m$ 的素因子列表 $P$ 就机械化地锁定 $x$ 的精确最小正周期 $\mathrm{orderOf}\;x$？

第二，当系统由多个有限偶数阶循环群通道 $G_i$ 并联而成（每个通道各自拥有唯一的二阶阴阳对合元 $\epsilon_i \in G_i$，满足 $\mathrm{orderOf}\;\epsilon_i = 2$）时，在直积群 $\prod_{i \in I} G_i$ 中任取一个联合状态 $x = (x_i)_{i \in I}$，在什么条件下 $x$ 经半周期演化 $x^{\mathrm{orderOf}(x)/2}$ 能够使**所有通道同时精准同步翻转到各自的二阶对合元** $\epsilon = (\epsilon_i)_{i \in I}$？这种全局半阶对合同步态在全空间中占多大比例？

以下两条 Lean 4 冻结定理给出了严格的数学回答。

::: {#thm-xuan-ch03-prime-factor-order-and-cyclic-synchronization .theorem lean="D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct D5/S3/FiniteGroups/Cyclic/HalfOrderSynchronization.failure_count_le" title="群阶素因子剥离精确性定理与循环群直积半阶对合同步上界定理"}
在有限循环群形式化模块 `VerifiedPrimeFactorStripping` 与 `HalfOrderSynchronization` 中，以下两条定理成立：

1. **素因子剥离求精确群阶定理（`stripFactors_correct`）**：设 $G$ 为具有可判定相等性（`DecidableEq G`）的幺半群，$x \in G$，$m > 0$ 为满足 $x^m = 1$ 的回归指数，$P \in \mathrm{List}\;\mathbb{N}$ 为覆盖 $m$ 的全部素因子的列表（即 $\forall p \in \mathbb{N},\; p.\mathrm{Prime} \to p \mid m \to p \in P$）。记剥离输出 $M := \mathrm{stripFactors}\;x\;P\;m$，则 $M$ 必为正整数、整除 $m$、满足 $x^M = 1$，且精确等于 $x$ 的真实阶：
   $$
   0 < M \;\wedge\; M \mid m \;\wedge\; x^M = 1 \;\wedge\; M = \mathrm{orderOf}\;x.
   $$
2. **循环群直积的半阶对合同步指数上界定理（`failure_count_le`）**：设 $I$ 为非空有限指标集，$G : I \to \mathrm{Type}^*$ 为一族有限循环群，且每个分量群 $G_i$ 均给定一个二阶对合元 $\epsilon_i \in G_i$（$\forall i \in I,\; \mathrm{orderOf}(\epsilon_i) = 2$）。对于直积群 $\prod_{i \in I} G_i$ 中满足“阶为奇数，或阶为偶数且半周期幂恰好同步命中全局二阶对合元 $x^{\mathrm{orderOf}(x)/2} = \epsilon$”的子集（即不发生偶数阶半周期失步 $\neg(\mathrm{Even}(\mathrm{orderOf}\;x) \wedge x^{\mathrm{orderOf}(x)/2} \neq \epsilon)$ 的全体状态），其基数受如下指数级上界约束：
   $$
   \mathrm{Nat.card}\bigl\{x \in \textstyle\prod_{i \in I} G_i \;\big|\; \neg\bigl(\mathrm{Even}(\mathrm{orderOf}\;x) \wedge x^{\mathrm{orderOf}(x)/2} \neq \epsilon\bigr)\bigr\} \cdot 2^{|I| - 1} \;\le\; \mathrm{Nat.card}\Bigl(\textstyle\prod_{i \in I} G_i\Bigr).
   $$
:::

::: proof
第 1 项在 `stripFactors_correct` 中：首先对单素数剥离 `stripFactor x p m` 归纳证明输出 $M$ 满足 $m = p^k M$、$x^M = 1$，且当 $p > 1$ 时 $p \nmid (M / \mathrm{orderOf}\;x)$；接着对列表 $P$ 归纳证明 `stripFactors x P m` 输出的 $M$ 满足 $x^M = 1$（从而 $\mathrm{orderOf}\;x \mid M$）且 $P$ 中任何大于 $1$ 的数均不整除商 $M / \mathrm{orderOf}\;x$；由于 $M \mid m$ 且 $P$ 覆盖 $m$ 的全部素因子，商 $M / \mathrm{orderOf}\;x$ 不含任何素因子，必等于 $1$，即 $M = \mathrm{orderOf}\;x$。第 2 项在 `failure_count_le` 中：首先证明在单个循环群中 $g^{m/2} = \epsilon_i$ 当且仅当 $\mathrm{orderOf}(g)$ 与 $m$ 具有完全相同的 $2$-adic 赋值（因子 $2$ 的重数相等），从而导出直积元素 $x$ 属于该同步子集当且仅当存在公共自然数 $t \in \mathbb{N}$ 使得所有坐标 $i \in I$ 的阶的 $2$-adic 赋值完全相等：$(\mathrm{orderOf}\;x_i).\mathrm{factorization}\;2 = t$；再利用乘生成元必改变 $2$-adic 赋值的性质（`valuation_mul_generator_ne`），证明在除首个坐标外的其余 $|I|-1$ 个坐标上各自至少二分之一陪集失配，从而得出因子 $2^{|I|-1}$ 的精确基数上界。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch03-prime-factor-order-and-cyclic-synchronization]` 对理解周期系统有重要启示：在五阶群 $\mathbb{Z}_5$ 中，因为 $m = 5$ 是奇素数，$P = [5]$，任何非零元素 $x \neq 0$ 都满足 $x^{5/5} = x^1 \neq 0$，由 `stripFactors_correct` 知全部四个非零相位（无论步长是 $+1$ 相生还是 $+2$ 相克）的精确阶皆为 $5$，不存在任何真子周期退化；而在包含多个偶数周期通道的复合历法或节律系统（$|I| \ge 2$）中，定理 `failure_count_le` 证明了“各通道在半周期处同时翻转极性”要求各分量的 $2$-幂次阶严格对齐，其容许状态比例随通道数 $|I|$ 以 $2^{-( |I|-1 )}$ 指数衰减。

::: {.viz src="wuxing-cycle" preset="sync" height="500"}
两个通道的半周期同步。在 $\mathbb{Z}_4 \times \mathbb{Z}_6$ 中 $\epsilon = (2, 3)$，格子里的数是元素的阶。图中 $x = (2, 1)$ 的阶是 $\operatorname{lcm}(2, 6) = 6$，走到 $t = 3$ 时 $3 \cdot x = (2, 3) = \epsilon$，两个分量同时落在各自的二阶元上。青色格（半周期落在 $\epsilon$）与蓝色格（阶为奇数）共 $6$ 个，$6 \cdot 2 = 12 \le 24$，正是 `failure_count_le` 在 $|I| = 2$ 时的上界；其余 $18$ 个元素的半周期都不是 $\epsilon$。这些计数是页面的有限枚举。
:::

---

## 3.3 幂映射共轭分离定理与恒等—若尔当生成元对比

在五阶循环群 $\mathbb{Z}_5$ 中，相克算子是相生算子的二阶复合（在乘法记号下即平方幂映射 $g \mapsto g^2$），而反克／逆生算子对应三阶复合（立方幂映射 $g \mapsto g^3$），且由于 $\mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{Z}_4$ 是传递的，平方幂与立方幂在 $\mathbb{Z}_5$ 上可以通过自同构自由共轭转换。

然而，数学上必须严防一种未经证明的外推：**在更一般的有限群或高维线性表示中，“每一个单独的整数次幂映射 $p \mapsto p^m$ 都能在两个系统间找到共轭双射”是否意味着“存在同一个全局同构同时共轭平方映射 $p \mapsto p^2$ 与立方映射 $p \mapsto p^3$”？同样地，在线性表示中，“两个循环生成元拥有完全相同的特征多项式 $(X-1)^2$”是否意味着这两个循环动力学共轭等价？**

以下两条 Lean 4 反例与对比定理为这两类外推划定了严格的代数边界。

::: {#thm-xuan-ch03-power-map-separation-and-jordan-contrast .theorem lean="D5/S3/FiniteGroups/PowerMaps/PowerMapSeparation.result D5/S3/ConceptDynamics/Representation/IdentityJordanGeneratorContrastPackage.identity_jordan_generator_contrast_package" title="平方与立方幂映射联合共轭分离定理及恒等—若尔当循环生成元对比定理"}
在有限群幂映射模块 `PowerMapSeparation` 与概念动力学表示论模块 `IdentityJordanGeneratorContrastPackage` 中，以下两条定理严格成立：

1. **逐个整数幂映射分别共轭不蕴含平方与立方联合共轭（`PowerMapSeparation.result`）**：存在两个基数均为 $4374$（$= 2 \times 3^7$）的有限代数载体 $S(\mathrm{false})$ 与 $S(\mathrm{true})$，它们满足：对每一个整数指数 $m \in \mathbb{Z}$，均存在双射 $f_m : S(\mathrm{false}) \simeq S(\mathrm{true})$ 使得 $\forall p,\, f_m(p^m) = (f_m(p))^m$（即所有单指数幂映射分别共轭同构）；但**不存在**任何双射 $f : S(\mathrm{false}) \simeq S(\mathrm{true})$ 能够同时共轭平方映射与立方映射：
   $$
   \neg\;\exists f : S(\mathrm{false}) \simeq S(\mathrm{true}), \quad \forall p \in S(\mathrm{false}), \quad f(p^2) = (f(p))^2 \;\wedge\; f(p^3) = (f(p))^3.
   $$
2. **同特征多项式下恒等生成元与幂幺若尔当生成元的不可共轭对比（`identity_jordan_generator_contrast_package`）**：在有理数域 $\mathbb{Q}$ 上的二维矩阵空间 $\mathrm{Matrix}(\mathrm{Fin}\;2,\mathrm{Fin}\;2,\mathbb{Q})$ 中，设自由循环群生成元 $\gamma = \mathrm{cycleGenerator}$ 在平凡恒等表示下为 $\rho_0(\gamma) = \begin{pmatrix}1 & 0\\ 0 & 1\end{pmatrix}$，在幂幺若尔当（Jordan）表示下为 $\rho_{\mathrm{uni}}(\gamma) = \begin{pmatrix}1 & 1\\ 0 & 1\end{pmatrix}$。则两者具有完全相同的特征多项式 $(X-1)^2$，但极小多项式不同且严格不共轭：
   $$
   \begin{aligned}
   &\mathrm{minpoly}_{\mathbb{Q}}\bigl(\rho_0(\gamma)\bigr) = X - 1 \;\neq\; (X - 1)^2 = \mathrm{minpoly}_{\mathbb{Q}}\bigl(\rho_{\mathrm{uni}}(\gamma)\bigr), \\
   &\neg\,\mathrm{IsConj}\bigl(\rho_0(\gamma),\, \rho_{\mathrm{uni}}(\gamma)\bigr), \qquad \mathrm{charpoly}\bigl(\rho_0(\gamma)\bigr) = \mathrm{charpoly}\bigl(\rho_{\mathrm{uni}}(\gamma)\bigr) = (X - 1)^2.
   \end{aligned}
   $$
:::

::: proof
第 1 项在 `PowerMapSeparation.result` 中：在五维模算术载体 $\mathbb{Z}_3^4 \times \mathbb{Z}_{54}$ 上构造带有不同三次幂邻域耦合项的两个 $4374$ 元群结构 $S(\mathrm{false})$ 与 $S(\mathrm{true})$；对任意固定整数 $m \in \mathbb{Z}$ 显式给出保持 $m$ 次幂的双射 `separate_powers`，但若存在同时保持平方 $p^2$（锁定对合点集 `powerInvolution`）与立方 $p^3$（锁定对合点处的幂邻域类 `powerNeighborhoodClass`）的联合双射 $f$，则基点对合元 $t_0$ 在 $S(\mathrm{false})$ 与 $S(\mathrm{true})$ 中的幂邻域类基数经计算严格不相等（`class_zero_card` 与 `class_one_card`），产生矛盾。第 2 项在 `identity_jordan_generator_contrast_package` 中：直接计算二维单位阵的极小多项式为一次多项式 $X-1$，而含非零上三角幂零元的若尔当阵 $\begin{pmatrix}1 & 1\\ 0 & 1\end{pmatrix}$ 不属于标量阵子代数故极小多项式次数至少为 $2$，由整除特征多项式 $(X-1)^2$ 得其极小多项式恰为 $(X-1)^2$；由于共轭矩阵必有相同的极小多项式（`minpoly_eq_of_isConj`），次数 $1 \neq 2$ 直接证明两者不共轭。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch03-power-map-separation-and-jordan-contrast]` 在方法论上给出了两条重要警示：其一，$\mathbb{Z}_5$ 上“倍步（平方）与三步（立方）可由同一自同构联合控制”是阿贝尔素数循环群的优良特例，在非交换复杂状态群（如 $4374$ 阶反例群）中，二阶演化图与三阶演化图可以存在联合共轭阻塞；其二，仅仅观察系统的特征值谱（如特征多项式同为 $(X-1)^2$）不足以区分“静止恒等平衡”（$\rho_0(\gamma^n) = I_2$）与“带线性漂移的剪切演化”（$\rho_{\mathrm{uni}}(\gamma^n) = \begin{pmatrix}1 & n\\ 0 & 1\end{pmatrix}$），必须检验极小多项式与非对角幂零耦合项。

---

## 3.4 五行生克共轭变换与完全图 $K_5$ 边分解手工算例

我们在 $\mathbb{Z}_5 = \{0, 1, 2, 3, 4\}$ 上对五行生克的自同构共轭恒等式 $A \circ g \circ A^{-1} = k$ 进行逐相位的完整算术核验。

::: {#ex-xuan-ch03-z5-generation-overcoming-conjugacy .example title="五行循环群 Z₅ 上相生与相克的自同构共轭 A ∘ g ∘ A⁻¹ = k 及 K₅ 双圈分解核验（NUM）"}
取五行编码 $0:\text{木},\; 1:\text{火},\; 2:\text{土},\; 3:\text{金},\; 4:\text{水}$，相生映射 $g(x) = x + 1 \pmod 5$，相克映射 $k(x) = x + 2 \pmod 5$，以及自同构 $A(x) = 2x \pmod 5$、逆自同构 $A^{-1}(x) = 3x \pmod 5$。

1. **代数恒等式推导**：
   对任意相位 $x \in \mathbb{Z}_5$，依次作用 $A^{-1}$、$g$ 与 $A$：
   $$
   A\bigl(g\bigl(A^{-1}(x)\bigr)\bigr) = A\bigl((3x + 1) \bmod 5\bigr) \equiv 2(3x + 1) = 6x + 2 \equiv x + 2 = k(x) \pmod 5.
   $$
   同理，因为 $A^2(x) = 4x \equiv -x \pmod 5$ 是逆序反演自同构，将 $A$ 再作用一次即得逆生（“母生子”反推）与逆克（“被克”反推）：
   $$
   (A^2 \circ g \circ A^{-2})(x) \equiv -( -x + 1 ) = x - 1 = g^{-1}(x) \pmod 5, \qquad (A^3 \circ g \circ A^{-3})(x) \equiv x - 2 = k^{-1}(x) \pmod 5.
   $$

2. **五行逐相共轭核验总表**：

| 五行相位 $x \in \mathbb{Z}_5$ | 相生后继 $g(x) = x+1$ | 逆重标号 $y = A^{-1}(x) = 3x$ | 在 $y$ 上顺生 $g(y) = 3x+1$ | 正重标号返回 $A(g(y)) = 2(3x+1) \bmod 5$ | 相克后继 $k(x) = x+2$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$0$（木）** | $1$（木生火） | $3 \times 0 \equiv 0$（木） | $0 + 1 \equiv 1$（火） | $2 \times 1 \equiv \mathbf{2}$（土） | $\mathbf{2}$（木克土 ✓） |
| **$1$（火）** | $2$（火生土） | $3 \times 1 \equiv 3$（金） | $3 + 1 \equiv 4$（水） | $2 \times 4 = 8 \equiv \mathbf{3}$（金） | $\mathbf{3}$（火克金 ✓） |
| **$2$（土）** | $3$（土生金） | $3 \times 2 = 6 \equiv 1$（火） | $1 + 1 \equiv 2$（土） | $2 \times 2 \equiv \mathbf{4}$（水） | $\mathbf{4}$（土克水 ✓） |
| **$3$（金）** | $4$（金生水） | $3 \times 3 = 9 \equiv 4$（水） | $4 + 1 = 5 \equiv 0$（木） | $2 \times 0 \equiv \mathbf{0}$（木） | $\mathbf{0}$（金克木 ✓） |
| **$4$（水）** | $0$（水生木） | $3 \times 4 = 12 \equiv 2$（土） | $2 + 1 \equiv 3$（金） | $2 \times 3 = 6 \equiv \mathbf{1}$（火） | $\mathbf{1}$（水克火 ✓） |

3. **完全有向图 $5 \times 4 = 20$ 条有向关系的四轨道完备分解**：
   在五行的 $5 \times 4 = 20$ 对有序异相配对 $(x, y)$（$x \neq y$）中，非零差值 $y - x \in \mathbb{F}_5^\times = \{1, 2, 3, 4\}$ 恰好对应四阶自同构群 $\mathrm{Aut}(\mathbb{Z}_5) = \{I, A, A^2, A^3\}$ 作用下的四个五阶有向哈密顿圈：

   - $y - x \equiv +1 \pmod 5$（$5$ 对）：**我生（生出）**圈 $g$（木$\to$火$\to$土$\to$金$\to$水$\to$木）；
   - $y - x \equiv +2 \pmod 5$（$5$ 对）：**我克（克出）**圈 $k = g^2$（木$\to$土$\to$水$\to$火$\to$金$\to$木）；
   - $y - x \equiv +3 \equiv -2 \pmod 5$（$5$ 对）：**克我（被克）**圈 $k^{-1} = g^3$（木$\to$金$\to$火$\to$水$\to$土$\to$木）；
   - $y - x \equiv +4 \equiv -1 \pmod 5$（$5$ 对）：**生我（被生）**圈 $g^{-1} = g^4$（木$\to$水$\to$金$\to$土$\to$火$\to$木）。

   传统命理与六亲体系中的“生我（父母／印）、我生（子孙／食伤）、克我（官鬼）、我克（妻财）、同我（兄弟／比劫，$y-x\equiv 0$）”五类关系，不多不少正好穷尽了循环群 $\mathbb{Z}_5$ 的全部 $5$ 个剩余类！
:::

---

## 3.5 五行生克范畴与有限循环群代数对照表

| 序号 | 传统五行与术数范畴 | 有限循环群与表示论对象 | 核心方程或定理不等式 | Lean 4 冻结定理或核验依据 | 证据层级 |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **五行相生与五行相克** | $\mathbb{Z}_5$ 上的平移 5-圈 $g(x)=x+1$ 与 $k(x)=x+2$ | $k = g^2$，$K_5 = C_5^{(+1)} \sqcup C_5^{(+2)}$ | 有限群 $\mathbb{Z}_5$ 初等模算术核验 | `NUM` + `MODEL` |
| **2** | **生克同源（顺生与隔克转换）** | 自同构群 $\mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{Z}_4$ 生成元 $A(x)=2x$ 共轭 | $A \circ g \circ A^{-1} = k$，$A^{-1}(x) = 3x \pmod 5$ | `ex-xuan-ch03-z5-generation-overcoming-conjugacy` | `NUM` + `MODEL` |
| **3** | **周期回归与最小真周期核验** | 幺半群元素阶的素因子剥离算法 `stripFactors` | $x^m=1 \Longrightarrow \mathrm{stripFactors}\;x\;P\;m = \mathrm{orderOf}\;x$ | `VerifiedPrimeFactorStripping.stripFactors_correct` | `LEAN ✓` |
| **4** | **多通道节律半周期对合同步** | 有限循环群直积 $\prod_{i\in I} G_i$ 上的 $2$-adic 阶对齐 | 同步子集基数 $\times 2^{|I|-1} \le \prod_{i\in I} |G_i|$ | `HalfOrderSynchronization.failure_count_le` | `LEAN ✓` |
| **5** | **高阶幂映射与剪切演化的不可约性** | 平方／立方幂共轭分离与恒等／若尔当极小多项式对比 | $\neg\exists f$ 联合共轭 $p^2,p^3$；$\mathrm{minpoly}(\rho_0)\neq\mathrm{minpoly}(\rho_{\mathrm{uni}})$ | `PowerMapSeparation.result`、`identity_jordan_generator_contrast_package` | `LEAN ✓` |

下面的实验把本章的三个对象放在同一页上：五行圈上的四个步长与倍乘重标号、$\mathbb{Z}_{60}$ 中的素因子剥离，以及直积中的半周期同步。

::: {.viz src="wuxing-cycle" height="500"}
完整的五行循环实验。三个场景共用一条时间轴，左侧的实验卡就是本章与 3.1、3.2 两节引用的图；页面上的数字都来自对有限集合的逐一枚举，只是数值演示，定理依据是右侧列出的冻结声明。
:::

::: {#rem-xuan-ch03-hongfan-zouyan-and-prime-five-minimality .remark title="数理评注：为什么“五行”必须是素数 p = 5？最小双哈密顿圈素数定理"}
从《尚书·洪范》到董仲舒《春秋繁露》，中国古典自然哲学为何不取“三行”“四行”或“六行”，而独取**五**行来构建“相生”与“相克”的双重反馈循环？有限循环群论为此提供了一个极为干净的算术充要解释：

1. 若取 $n = 2$（两仪）或 $n = 3$（三才）：完全图 $K_2$ 只有 $1$ 条边，$K_3$ 只有 $\binom{3}{2} = 3$ 条边（仅够组成一个单向三元相生圈，没有任何剩余边来承载独立的“相克”圈！）。
2. 若取合数 $n = 4$（四象）：虽然 $K_4$ 有 $6$ 条边，但步长 $+2 \pmod 4$ 因为 $\gcd(2, 4) = 2 \neq 1$，无法遍历全部四个状态，而是断裂为两条孤立的二元对角线 $\{0,2\}$ 与 $\{1,3\}$，不构成连通的全局循环！同理，对 $n = 6$，步长 $+2$ 与 $+3$ 均因 $\gcd(d, 6) > 1$ 而碎裂为不连通子群陪集。
3. 要使步长 $+1$（相生）与步长 $+2$（相克）**同时构成遍历全部状态的连通哈密顿单圈**，且两条圈的无向边集互不重叠（$\pm 1 \not\equiv \pm 2 \pmod n$），状态数 $n$ 必须满足 $\gcd(1, n) = \gcd(2, n) = 1$ 且拥有至少两个不同的非零无向弦长类 $\lfloor (n-1)/2 \rfloor \ge 2$。满足这一条件的**最小正整数与最小奇素数恰好是 $p = 5$**（此时 $(p-1)/2 = 2$，给出仅有的两个无向步长类 $\pm 1$ 与 $\pm 2$，不留任何冗余第三圈）！因此，$p = 5$ 是宇宙中能够支持“一圈顺生、一圈隔克、两圈恰好铺满全部两两关系”的唯一最小素数基数。在下一章中，我们将把五行的五阶循环 $\mathbb{Z}_5$（及其倍化十天干 $\mathbb{Z}_{10}$）与十二地支 $\mathbb{Z}_{12}$ 耦合，进入六十甲子历法与余数编码的代数世界。
:::
