# 3.2 群阶素因子剥离、五重循环对称不可约性与幂映射分离定理

在上一节 [3.1](ch03-s01-wuxing-cyclic-group-z5-and-generator-conjugacy.md) 中，我们证明了五行生克体系在素数阶循环群 $\mathbb{Z}/5\mathbb{Z}$ 上的双生成元凯莱图结构与四阶自同构群 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$ 共轭等价。当我们从五阶基元周期进一步追问更一般的周期动力学验证时，三个核心数理问题浮出水面：

1. **群阶素因子剥离与对数级验证代价**：给定可判定幺半群中的元素 $x \in G$ 及其回归指数 $m > 0$（满足 $x^m = 1$），如何利用 $m$ 的素因子分解逐步剥离冗余素因子，在对数级幂等测试预算 $|P| + \lfloor\log_2 m\rfloor$ 内锁定精确真周期 $\operatorname{orderOf}(x)$？
2. **素数阶 $p = 5$ 的不可约性与二进折半判据**：为什么五重循环对称 $\mathbb{Z}/5\mathbb{Z}$ 在素因子剥离与二进连续折半（`stripTwos`）下表现为不可约的原子奇素数周期，从而免疫任何偶数半周期退化？
3. **四类生克位移（$+1, +2, +3, +4$）的幂映射分离边界**：在 $\mathbb{Z}/5\mathbb{Z}$ 中，步长 $+1, +2, +3, +4$（对应乘法幂映射 $p \mapsto p^1, p^2, p^3, p^4$）可通过同一自同构群联合转换；但在一般高维非交换有限群中，“每一个单独的整数次幂映射 $p \mapsto p^m$ 分别共轭”能否推出“平方映射 $p \mapsto p^2$ 与立方映射 $p \mapsto p^3$ 可由同一双射联合共轭”？

本节结合 Lean 4 形式化库中的素因子分解定理、带代价计数的素因子剥离定理、二进连续折半定理以及 $4374$ 阶幂映射联合共轭分离反例定理，给出上述三个问题的完整解答。

---

## 3.2.1 群阶素因子剥离算子、幂测试代价预算与二进折半

在周期分析中，仅观测到“系统经过 $m$ 步回到初态”（$x^m = 1$）只能说明真实最小正周期 $r = \operatorname{orderOf}(x)$ 整除 $m$。为了从回归指数 $m$ 中提取精确群阶 $r$，算法無需逐一测试 $1, 2, \dots, m-1$，而只需沿 $m$ 的素因子列表 $P$ 依次测试商指数 $x^{m/p} \stackrel{?}{=} 1$。

::: {.definition #def-xuan-ch03-s02-prime-stripping-cost-and-power-conjugacy title="带代价计数的群阶素因子剥离、二进连续折半与幂映射共轭命题"}
（**MODEL**）在具有可判定相等性（`DecidableEq G`）的幺半群 $G$ 与有限群幂映射框架下，定义以下四组算法与代数对象：

1. **单素数与列表素因子剥离代价算子（`stripFactorCost` 与 `stripFactorsCost`）**：给定 $x \in G$、候选因子 $p \in \mathbb{N}$ 与正指数 $m \in \mathbb{N}$：

   - 当 $1 < p$、$0 < m$ 且 $p \mid m$ 时，$\operatorname{stripFactorCost}(x, p, m) \in \mathbb{N} \times \mathbb{N}$ 执行一次幂等测试 $x^{m/p} \stackrel{?}{=} 1$（计数值 $+1$）：若成立则对 $m/p$ 递归剥离并累加测试次数，若不成立则停止并返回 $(m, 1)$；当条件不满足时返回 $(m, 0)$（零次幂测试）。
   - 对候选素数列表 $P \in \operatorname{List}\,\mathbb{N}$，$\operatorname{stripFactorsCost}(x, P, m)$ 沿 $P$ 依次折叠 `stripFactorCost`，返回最终剥离指数 $M$ 与总幂等测试次数 $C$ 的序对 $(M, C)$。

2. **二进连续折半算子（`stripTwos`）**：给定 $x \in G$ 与 $m \in \mathbb{N}$，只要 $0 < m$、$m \equiv 0 \pmod 2$ 且半周期幂回归单位元 $x^{m/2} = 1$，$\operatorname{stripTwos}(x, m)$ 便递归将 $m$ 替换为 $m/2$，直至不可再折半为止。
3. **五重循环的四类非平凡幂位移（Four Non-Trivial Shift Powers on $\mathbb{Z}/5\mathbb{Z}$）**：在乘法群 $\operatorname{Cyclic}(5)$ 中，典范生成元 $g = \operatorname{generator}(5)$ 的四次非单位幂 $g^1, g^2, g^3, g^4$ 分别对应加法群 $\mathbb{Z}/5\mathbb{Z}$ 上的四类生克位移 $+1$（我生）、$+2$（我克）、$+3 \equiv -2$（克我）、$+4 \equiv -1$（生我）。
4. **单幂分别共轭与平方—立方联合共轭命题（`PowerMapSeparation.claim`）**：对两个有限群载体 $S(\mathrm{false})$ 与 $S(\mathrm{true})$，命题 $\operatorname{claim}$ 断言：若对每个整数 $m \in \mathbb{Z}$ 均存在双射 $f_m : S(\mathrm{false}) \simeq S(\mathrm{true})$ 满足 $\forall p,\, f_m(p^m) = (f_m(p))^m$，则必存在同一个双射 $f : S(\mathrm{false}) \simeq S(\mathrm{true})$ 同时满足 $\forall p,\, f(p^2) = (f(p))^2 \wedge f(p^3) = (f(p))^3$。
:::

---

## 3.2.2 素因子剥离精确性、对数代价上界与五阶循环不可约性

下面我们将算术基本定理的存在性、素因子剥离的精确阶恢复以及幂测试次数的对数级上界整合为第一条核心定理。

::: {.theorem #thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost lean="D5/S3/Arith/PrimeFactorization.exists_prime_factorization D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStrippingCost.stripFactorsCost_spec" title="素因子分解存在性、群阶素因子剥离精确性与对数级幂测试代价定理"}
在模块 `PrimeFactorization`、`VerifiedPrimeFactorStripping` 与 `VerifiedPrimeFactorStrippingCost` 中，以下三项定理成立：

1. **有限素因子分解存在性（`exists_prime_factorization`）**：对任意大于 $1$ 的自然数 $n > 1$，存在有限自然数列表 $l \in \operatorname{List}\,\mathbb{N}$，使得 $l$ 中每个元素均为素数且列表乘积精确等于 $n$：
   $$
   \forall n > 1, \quad \exists l \in \operatorname{List}\,\mathbb{N}, \qquad (\forall p \in l,\; \operatorname{Nat.Prime}\,p) \;\wedge\; l.\operatorname{prod} = n.
   $$
2. **素因子剥离求精确群阶定理（`stripFactors_correct`）**：在具有可判定相等性的幺半群 $G$ 中，若 $m > 0$ 满足 $x^m = 1$，且列表 $P \in \operatorname{List}\,\mathbb{N}$ 包含 $m$ 的全部素因子（$\forall p,\, p.\operatorname{Prime} \to p \mid m \to p \in P$），则 $M := \operatorname{stripFactors}(x, P, m)$ 精确等于 $x$ 的真实群阶：
   $$
   0 < M \;\wedge\; M \mid m \;\wedge\; x^M = 1 \;\wedge\; M = \operatorname{orderOf}(x).
   $$
3. **素因子剥离的对数级幂测试代价上界（`stripFactorsCost_spec`）**：对任意 $x \in G$、候选列表 $P \in \operatorname{List}\,\mathbb{N}$ 与指数 $m \in \mathbb{N}$，记 $\operatorname{result} := \operatorname{stripFactorsCost}(x, P, m)$，则其第一分量与 `stripFactors` 完全一致，且其第二分量（执行的幂等测试总次数）不超过列表长度与 $\lfloor\log_2 m\rfloor$ 之和：
   $$
   \operatorname{result}.1 = \operatorname{stripFactors}(x, P, m) \;\wedge\; \operatorname{result}.2 \le P.\operatorname{length} + \operatorname{Nat.log}\,2\,m.
   $$
:::

::: {.proof}
第 (1) 款在 `exists_prime_factorization` 中直接取标准素因子列表 $l = n.\operatorname{primeFactorsList}$，由 `Nat.prime_of_mem_primeFactorsList` 与 `Nat.prod_primeFactorsList` 证毕。第 (2) 款在 `stripFactors_correct` 中：通过对单素数剥离 `stripFactor` 与列表折叠 `stripFactors` 进行强归纳，证明输出 $M \mid m$ 满足 $x^M = 1$（从而 $\operatorname{orderOf}(x) \mid M$），且 $P$ 中任何素数 $p$ 均不整除商数 $M / \operatorname{orderOf}(x)$；因 $P$ 覆盖 $m$ 的全部素因子，商数无素因子故必为 $1$，即 $M = \operatorname{orderOf}(x)$。第 (3) 款在 `stripFactorsCost_spec` 中：关键引理 `stripFactorCost_budget` 建立单素数剥离的裂项势函数不等式
$$
\bigl(\operatorname{stripFactorCost}(x, p, m)\bigr).2 + \operatorname{Nat.log}\,2\,\bigl(\operatorname{stripFactorCost}(x, p, m)\bigr).1 \;\le\; 1 + \operatorname{Nat.log}\,2\,m,
$$
因为每次成功的整除至少将当前指数缩小至 $\le m/2$（消耗 $\ge 1$ 比特的二进制对数势能），而最终导致停止的那一次失败测试至多为该列表项贡献 $+1$ 次代价；沿列表 $P$ 对该势函数进行裂项求和（`stripFactorsCost_count_fold`），立即得到总测试次数 $\le P.\operatorname{length} + \operatorname{Nat.log}\,2\,m$。完整证明由 Lean 内核检查。
:::

定理 [@thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost] 立即解释了五重循环对称 $\mathbb{Z}/5\mathbb{Z}$ 的**素数不可约性**：当周期 $m = 5$ 为素数时，其素因子列表为单元素列表 $P = [5]$（$|P| = 1$）。对五行的任一非平凡生克平移 $g_u$（$u \in \{1,2,3,4\}$），只需执行**唯一一次**幂等测试 $(g_u)^{5/5} = g_u^1 \neq \mathrm{id}$，算法便在 $1$ 步内拒绝整除并证明 $\operatorname{orderOf}(g_u) = 5$！

---

## 3.2.3 二进连续折半定理与幂映射联合共轭分离定理

当周期包含偶数因子（如十天干 $m=10$、十二地支 $m=12$ 或六十甲子 $m=60$）时，最先需要剥离的是素因子 $p = 2$；而在比较不同阶的幂映射（如二次幂 $+2$ 相克与三次幂 $+3$ 反克）时，我们必须弄清各个幂映射共轭与联合共轭之间的严格界限。

::: {.theorem #thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation lean="D5/S3/FiniteGroups/Cyclic/VerifiedMultipleHalving.stripTwos_correct D5/S3/FiniteGroups/PowerMaps/PowerMapSeparation.result" title="二进连续折半奇商保持定理与平方—立方幂映射联合共轭分离定理"}
在模块 `VerifiedMultipleHalving` 与 `PowerMapSeparation` 中，以下两条定理严格成立：

1. **二进连续折半的奇商与半阶幂保持律（`stripTwos_correct`）**：在具有可判定相等性的幺半群 $G$ 中，设 $m > 0$ 满足 $x^m = 1$，记折半输出 $M := \operatorname{stripTwos}(x, m)$。则 $M$ 为整除 $m$ 的正整数、满足 $x^M = 1$、存在 $k \in \mathbb{N}$ 使 $m = 2^k M$、商数 $M / \operatorname{orderOf}(x)$ 必为奇数，且保持真实阶的奇偶性与偶数阶半周期幂（阴阳对合元）：
   $$
   \begin{aligned}
   &0 < M \;\wedge\; M \mid m \;\wedge\; x^M = 1 \;\wedge\; (\exists k \in \mathbb{N},\; m = 2^k M) \;\wedge\; \operatorname{Odd}\bigl(M / \operatorname{orderOf}(x)\bigr) \\
   &\quad\wedge\; \Bigl(\operatorname{Even}\bigl(\operatorname{orderOf}(x)\bigr) \longrightarrow \operatorname{Even}(M) \;\wedge\; x^{M/2} = x^{\operatorname{orderOf}(x)/2}\Bigr) \\
   &\quad\wedge\; \Bigl(\operatorname{Odd}\bigl(\operatorname{orderOf}(x)\bigr) \longrightarrow \operatorname{Odd}(M)\Bigr).
   \end{aligned}
   $$
2. **单整数幂分别共轭与平方—立方联合共轭的严格分离（`PowerMapSeparation.result`）**：在基数为 $4374 = 2 \times 3^7$ 的两个显式有限群 $S(\mathrm{false})$ 与 $S(\mathrm{true})$ 上，虽然对每个整数 $m \in \mathbb{Z}$ 各自的 $m$ 次幂映射 $p \mapsto p^m$ 都彼此共轭同构，但不存在任何双射能够同时共轭平方映射 $p \mapsto p^2$ 与立方映射 $p \mapsto p^3$：
   $$
   \neg\,\operatorname{claim} \quad \Bigl(\forall m \in \mathbb{Z},\; \exists f_m : S(\mathrm{false}) \simeq S(\mathrm{true}),\; \forall p,\, f_m(p^m) = f_m(p)^m, \;\text{但 }\neg\exists f,\; \forall p,\, f(p^2)=f(p)^2 \wedge f(p^3)=f(p)^3\Bigr).
   $$
:::

::: {.proof}
第 (1) 款在 `stripTwos_correct` 中：对 $m$ 进行强归纳证明 $m = 2^k M$ 且 $x^M = 1$；停止条件表明要么 $M$ 为奇数，要么 $x^{M/2} \neq 1$，在这两种情形下 $2$ 均不可能整除商数 $q = M / \operatorname{orderOf}(x)$（否则 $M/2$ 仍是 $\operatorname{orderOf}(x)$ 的整数倍，导致 $x^{M/2} = 1$，矛盾），故 $q = 2t + 1$ 必为奇数！当 $\operatorname{orderOf}(x)$ 为偶数时，$M = \operatorname{orderOf}(x) \cdot (2t+1)$ 为偶数，且 $M/2 = \operatorname{orderOf}(x)\cdot t + \operatorname{orderOf}(x)/2$，从而 $x^{M/2} = (x^{\operatorname{orderOf}(x)})^t \cdot x^{\operatorname{orderOf}(x)/2} = x^{\operatorname{orderOf}(x)/2}$；当 $\operatorname{orderOf}(x)$ 为奇数时，两奇数之积 $M$ 必为奇数。第 (2) 款在 `PowerMapSeparation.result` 中：在载体 $\mathbb{Z}_3^4 \times \mathbb{Z}_{54}$ 上构造两个半直积群 $S(\mathrm{false})$ 与 $S(\mathrm{true})$；对任意固定指数 $m \in \mathbb{Z}$ 显式构造交织 $m$ 次幂的双射 `separate_powers`，但利用对合元处的平方—立方联合邻域不变量 `powerNeighborhoodClass` 证明两群在基点对合元处的联合邻域基数严格不同（`class_zero_card` 与 `class_one_card`），从而彻底排除同时交织平方与立方映射的全局双射。完整证明由 Lean 内核检查。
:::

定理 [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation] 揭示了两条至关重要的结构规律：

- 由第 (1) 款（`stripTwos_correct`），任何具有奇数真周期的系统（如五行 $\mathbb{Z}/5\mathbb{Z}$，真周期为奇素数 $5$），即使被嵌入偶数倍的复合历法周期 $m = 2^k M_0$（$M_0$ 为奇数，如十天干 $m=10=2^1\times 5$ 或六十甲子 $m=60=2^2\times 15$）中观察，经过 `stripTwos` 连续二进折半后，因子 $2^k$ 会被完全剥离，留下奇数输出 $M$，从而精确分离出“二进阴阳极性层”与“奇素数五行内核层”。
- 由第 (2) 款（`PowerMapSeparation.result`），在 $\mathbb{Z}/5\mathbb{Z}$ 中，自同构 $A_2(x) = 2x \pmod 5$ 之所以能同时与所有幂映射 $p \mapsto p^m$ 交换（因为阿贝尔群的自同构天然保持一切整数次幂：$A_2(p^m) = (A_2(p))^m$），完全依赖于群的交换律与循环结构；一旦进入非交换有限群，二阶幂（$+2$ 相克类比）与三阶幂（$+3$ 反克类比）的联合拓扑不变量便会发生刚性分离。

::: {.viz src="wuxing-cycle" preset="half" height="500"}
二进折半。在 $\mathbb{Z}/60\mathbb{Z}$ 中取 $x = 6$（阶 $10$）：$30 \cdot 6 \equiv 0$，$60 \to 30$；$15 \cdot 6 \equiv 30 \neq 0$，`stripTwos` 停在 $M_2 = 30$。$30 / 10 = 3$ 是奇数，而 $15 \cdot 6 \equiv 5 \cdot 6 \equiv 30$：阶为偶数时，半周期的幂被保留下来，正如第 (1) 款所述。若取五行元素 $x = 12$（阶 $5$），折半停在奇数 $15$。
:::

---

## 3.2.4 素因子剥离代价与四类幂位移分离手工算例

我们在具体有限循环群 $\mathbb{Z}/5\mathbb{Z}$ 与 $\mathbb{Z}/60\mathbb{Z}$ 上对 `stripTwos`、`stripFactorsCost` 以及四类幂位移的区分不变量进行逐项手算核验。

::: {.example #ex-xuan-ch03-s02-peeling-z5-vs-z60-and-power-shifts title="Z/5Z 与 Z/60Z 上的素因子剥离代价追踪及 (+1, +2, +3, +4) 四位移幂映射分离审计（NUM）"}
1. **五阶循环群 $\mathbb{Z}/5\mathbb{Z}$ 与六十甲子群 $\mathbb{Z}/60\mathbb{Z}$ 上的 `stripTwos` 与 `stripFactorsCost` 手算追踪**：
   在加群记号下，幂 $x^d$ 对应倍乘 $d \cdot x \pmod m$，单位元 $1_G$ 对应 $0 \pmod m$。取 $m = 60 = 2^2 \times 3 \times 5$，候选素因子列表为 $P = [2, 3, 5]$（$|P| = 3$，代价上界为 $|P| + \lfloor\log_2 60\rfloor = 3 + 5 = 8$ 次测试）：

| 待测元素 $x \in \mathbb{Z}/60\mathbb{Z}$ | `stripTwos` 连续折半轨迹 | 折半后奇商指数 $M_2$ | 剥离 $p=3$ 后指数 $M_3$ | 剥离 $p=5$ 后精确阶 $M_5 = \operatorname{orderOf}(x)$ | 实际幂测试总次数 $C$（上界 $\le 8$） |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **$x = 12$（纯五行生成元）** | $60 \xrightarrow{30\cdot 12\equiv 0} 30 \xrightarrow{15\cdot 12\equiv 0} 15$（$15$ 为奇数停止） | $15$ | $15 \xrightarrow{5\cdot 12\equiv 0} 5 \xrightarrow{\text{3不整除5}} 5$ | $5 \xrightarrow{1\cdot 12\neq 0\text{ 停}} \mathbf{5}$ | $2 + 1 + 1 = \mathbf{4} \le 8$ ✓ |
| **$x = 6$（十天干生成元）** | $60 \xrightarrow{30\cdot 6\equiv 0} 30 \xrightarrow{15\cdot 6\equiv 30\neq 0\text{ 停}} 30$ | $30$（偶，半阶幂 $15\cdot 6\equiv 30$） | $30 \xrightarrow{10\cdot 6\equiv 0} 10 \xrightarrow{\text{3不整除10}} 10$ | $10 \xrightarrow{2\cdot 6\equiv 12\neq 0\text{ 停}} \mathbf{10}$ | $2 + 1 + 1 = \mathbf{4} \le 8$ ✓ |
| **$x = 5$（十二地支生成元）** | $60 \xrightarrow{30\cdot 5\equiv 30\neq 0\text{ 停}} 60$ | $60$（偶，半阶幂 $30\cdot 5\equiv 30$） | $60 \xrightarrow{20\cdot 5\equiv 40\neq 0\text{ 停}} 60$ | $60 \xrightarrow{12\cdot 5\equiv 0} 12 \xrightarrow{\text{5不整除12}} \mathbf{12}$ | $1 + 1 + 1 = \mathbf{3} \le 8$ ✓ |
| **$x = 1$（六十甲子生成元）** | $60 \xrightarrow{30\cdot 1\equiv 30\neq 0\text{ 停}} 60$ | $60$（偶，半阶幂 $30\cdot 1\equiv 30$） | $60 \xrightarrow{20\cdot 1\equiv 20\neq 0\text{ 停}} 60$ | $60 \xrightarrow{12\cdot 1\equiv 12\neq 0\text{ 停}} \mathbf{60}$ | $1 + 1 + 1 = \mathbf{3} \le 8$ ✓ |

   核验 [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation]（第 (1) 款）：对于 $x = 6$（真实阶 $\operatorname{orderOf}(6) = 10$ 为偶数），`stripTwos` 输出 $M_2 = 30$ 为偶数，$M_2 / 10 = 3$ 为奇数，且折半半周期幂 $(M_2/2) \cdot x = 15 \times 6 = 90 \equiv 30 \pmod{60}$ 与真实半周期幂 $(10/2) \cdot x = 5 \times 6 = 30 \pmod{60}$ 完全一致，精确命中唯一的二阶阴阳对合元 $30 \in \mathbb{Z}/60\mathbb{Z}$！而对于纯五行元素 $x = 12$（真实阶 $\operatorname{orderOf}(12) = 5$ 为奇素数），`stripTwos` 输出 $M_2 = 15$ 必为奇数。

2. **五阶循环群上四类幂位移（$+1, +2, +3, +4$）的代数分离不变量**：
   在 $\mathbb{Z}/5\mathbb{Z}$ 上，虽然四个非零位移 $g_1(+1), g_2(+2), g_3(+3), g_4(+4)$ 作为抽象置换具有相同的群阶 $\operatorname{orderOf}(g_u) = 5$，但它们相对于基准相生生成元 $g_1$ 以及相对于固定原点 $0$ 的自同构稳定子具有完备的区分特征：

   - **离散对数（相对幂指数）分离**：由 [@thm-xuan-ch03-s01-cyclic-generator-order-and-card]（第 (1) 款），每个平移 $g_u$ 是基准相生算子 $g_1$ 的唯一幂次 $g_u = g_1^u$（$u \in \{1, 2, 3, 4\}$）。给定初态 $0$（木），一步观测 $g_u(0) = u \in \{1(\text{火}), 2(\text{土}), 3(\text{金}), 4(\text{水})\}$ 即以零歧义分离四个位移通道。
   - **无向弦长（实谱特征值）与定向手性分离**：平方复合将四个位移分为两个共轭逆元对：在 $g_1$ 的基准特征向量（特征值 $\omega = e^{2\pi i/5}$）上，相生对 $\{g_1, g_4 = g_1^{-1}\}$ 的对称化算子 $g_1 + g_1^{-1}$ 取值 $2\cos(2\pi/5) = \frac{\sqrt{5}-1}{2} > 0$（正黄金共轭，对应外五边形短弦），而相克对 $\{g_2, g_3 = g_2^{-1}\}$ 的对称化算子 $g_2 + g_2^{-1}$ 在同一向量上取值 $2\cos(4\pi/5) = -\frac{\sqrt{5}+1}{2} < 0$（负黄金比，对应内五角星长对角弦）；每一对内部则由反对称换向子或有向旋转手性 $\sin(2\pi u / 5)$ 的正负号严格分离。
:::

::: {.viz src="wuxing-cycle" preset="peel" height="500"}
素因子剥离的测试记录（$x = 12$，$m = 60$，$P = [2, 3, 5]$）。按 `stripFactorCost` 的定义，只有 $p$ 整除当前的 $m$ 时才做一次幂测试：$p = 2$ 测两次（$60 \to 30 \to 15$），因 $2 \nmid 15$ 不再测；$p = 3$ 测一次（$5 \cdot 12 \equiv 0$，$15 \to 5$），因 $3 \nmid 5$ 不再测；$p = 5$ 测一次（$1 \cdot 12 \not\equiv 0$，停在 $5$）。共 $2 + 1 + 1 = 4$ 次，得到阶 $5$，在上界 $8$ 之内。页面对 $\mathbb{Z}/60\mathbb{Z}$ 的全部 $60$ 个元素做了同样的计数，测试次数都是 $3$ 或 $4$。
:::

为便于全局对照，我们将 $\mathbb{Z}/5\mathbb{Z}$ 上的四类生克幂位移与一般有限群上的幂映射分离性质汇总如下表：

| 幂位移算子 $g_u = g_1^u$ | 加法步长 $u \in (\mathbb{Z}/5\mathbb{Z})^\times$ | 实特征谱 $2\cos(2\pi u/5)$ | 手性符号 $\operatorname{sgn}\sin(2\pi u/5)$ | 自同构共轭元 $A_u(x) = ux \bmod 5$ | 非交换有限群（$4374$ 阶反例）中的联合共轭行为 |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **$g_1$（我生）** | $+1 \equiv 1$ | $\varphi - 1 > 0$（外五边形） | $+1$（顺时针） | $A_1(x) = x$（恒等） | 基准幂 $p \mapsto p^1$（恒等映射） |
| **$g_2$（我克）** | $+2 \equiv 2$ | $-\varphi < 0$（内五角星） | $+1$（顺时针） | $A_2(x) = 2x$（四阶） | 平方映射 $p \mapsto p^2$ 单独共轭（`separate_powers 2`） |
| **$g_3$（克我）** | $+3 \equiv -2$ | $-\varphi < 0$（内五角星） | $-1$（逆时针） | $A_3(x) = 3x$（四阶） | 立方映射 $p \mapsto p^3$ 单独共轭，但与 $p^2$ **联合共轭阻塞** |
| **$g_4$（生我）** | $+4 \equiv -1$ | $\varphi - 1 > 0$（外五边形） | $-1$（逆时针） | $A_4(x) = 4x$（二阶） | 逆映射 $p \mapsto p^{-1}$ 与二阶对合不动点集耦合 |

从上表可见，在五阶循环群 $\mathbb{Z}/5\mathbb{Z}$ 中，实特征谱 $2\cos(2\pi u/5) \in \{\varphi - 1, -\varphi\}$ 先把四条有向边划分为无向相生五边形与无向相克五角星两大几何轨，而虚部手性符号 $\operatorname{sgn}\sin(2\pi u/5) \in \{+1, -1\}$ 再在每一轨内部把顺向作用与逆向反作用彻底分开。

---

::: {.remark #rem-xuan-ch03-s02-prime-five-simplicity-and-shift-distinction title="数理评注：素数阶循环单群的不可约性与幂映射外推的边界"}
本节的形式化定理从正反两面加固了第三章的有限群论基础：

1. **正向（素数阶循环单群的原子性）**：在有限群分类中，素数阶循环群 $\mathbb{Z}/p\mathbb{Z}$（此处 $p = 5$）是最基本的阿贝尔单群（Simple Group）——它不含任何非平凡真子群。[@thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost] 与 [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation]（第 (1) 款）表明，无论把五相循环嵌入多么庞大的偶数倍历法周期中，通过二进折半 `stripTwos` 与素因子剥离 `stripFactors`，所有外层偶数与合数因子都会在对数步内被剥离殆尽，最终露出不可再分的五阶奇素数核 $\mathbb{Z}/5\mathbb{Z}$。
2. **反向（防止幂映射共轭的过度外推）**：在 $\mathbb{Z}/5\mathbb{Z}$ 上，生（$g^1$）、克（$g^2$）、反克（$g^3$）、逆生（$g^4$）之所以能被同一个自同构 $A_v$ 自由共轭，是因为 $\mathbb{Z}/5\mathbb{Z}$ 是交换循环群。[@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation]（第 (2) 款，`PowerMapSeparation.result`）通过 $4374$ 阶有限群的严格反例证明：在一般有限群中，即便每一个单独的幂映射 $p \mapsto p^m$ 都能找到各自的共轭双射 $f_m$，平方映射 $p \mapsto p^2$ 与立方映射 $p \mapsto p^3$ 也未必能由同一个双射联合共轭。

这一形式化边界杜绝了将一维五阶循环的幂共轭性质盲目推广至高维非交换状态群的常见谬误。至此，第三章完成了对五行五阶循环群的代数剖析；在[第四章](ch04-sexagenary-periods-and-residues.md)中，我们将把五行的二倍扩群——十天干 $\mathbb{Z}/10\mathbb{Z}$ 与十二地支 $\mathbb{Z}/12\mathbb{Z}$ 耦合，进入六十甲子斜积周期与中国剩余抹除编码的形式化世界。
:::
