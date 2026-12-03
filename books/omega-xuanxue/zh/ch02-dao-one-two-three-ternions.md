# 第二章 四象、八卦与六十四卦：布尔超立方、变爻汉明壳层与异或三角形可逆映射

《周易·系辞上传》以“太极 $\to$ 两仪 $\to$ 四象 $\to$ 八卦”概括象数体系的生成脉络，又在《说卦传》与《系辞下传》中指出“八卦相错……因而重之，爻在其中矣”。北宋邵雍在《皇极经世》中将这一过程总结为**“加一倍法”**（一分为二、二分为四、四分为八、八分为十六、十六分为三十二、三十二分为六十四），构造出伏羲先天六十四卦次序图与方圆图。

在第一章证明了“唯一异己对立”必然将单爻状态空间锁定为二元布尔域 $\mathrm{Bool} \cong \mathbb{F}_2 = \{0, 1\}$ 之后，邵雍的“加一倍法”在现代代数学中便获得了彻底透明的几何载体——**二元域 $\mathbb{F}_2$ 上的有限维向量空间与布尔超立方体（Boolean Hypercube）**。本章将在 $\mathbb{F}_2^3$（八卦）与 $\mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$（六十四卦）上系统研究变爻汉明距离、错综互卦算子、对合置换的同轨唯一重构律、异或差分三角形（XOR Triangle）的三阶循环可逆映射（$R^3 = \mathrm{id}$）以及二元生成基最小维数充分性。

---

## 2.1 周易超立方 $\mathbb{F}_2^6$ 上的错综互变与异或差分三角形

按传统卦画自下而上的次序（初爻至上爻），以 $0$ 记阴爻（`--`）、以 $1$ 记阳爻（`—`），则每一个三画八卦对应三维布尔超立方体中的一个顶点 $\boldsymbol{\alpha} = (\alpha_1, \alpha_2, \alpha_3) \in \mathbb{F}_2^3$（共 $2^3 = 8$ 卦），每一个六画重卦对应六维布尔超立方体中的一个顶点 $x = (x_1, x_2, x_3, x_4, x_5, x_6) = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$（其中 $\boldsymbol{\alpha}$ 为内卦／下卦，$\boldsymbol{\beta}$ 为外卦／上卦，共 $2^6 = 64$ 卦）。

传统易学的四大基本卦变操作，以及二元爻序列在逐层相邻异或（adjacent XOR）下的边缘读数，均可在 $\mathbb{F}_2^n$ 上给出严格的代数定义。

::: {#def-xuan-ch02-hexagram-hypercube-and-xor-triangle .definition title="周易布尔超立方、错综互变算子与布尔异或差分三角形右边缘映射"}
在二元域 $\mathbb{F}_2 = \mathrm{ZMod}\;2$（或布尔列表 $\mathrm{List}\;\mathrm{Bool}$）上，定义以下五类组合与代数结构：

1. **变爻掩码与汉明距离（Line-Change Mask and Hamming Distance）**：对六十四卦超立方体 $\mathbb{F}_2^6$ 中的状态 $x$ 与变爻掩码 $m \in \mathbb{F}_2^6$，变爻作用为按位异或平移 $T_m(x) := x \oplus m$；两卦 $x, y \in \mathbb{F}_2^6$ 之间的变爻汉明距离为相异爻位的个数 $d_H(x, y) := \mathrm{wt}(x \oplus y) = \#\{i \in \{1,\dots,6\} \mid x_i \neq y_i\}$。
2. **错卦、综卦与互卦算子（Complement, Reversal, and Nuclear Operators）**：
   - **错卦（旁通卦）** $C : \mathbb{F}_2^6 \to \mathbb{F}_2^6$：全爻阴阳取反，$C(x) := x \oplus (1,1,1,1,1,1)$；
   - **综卦（反卦／覆卦）** $Z : \mathbb{F}_2^6 \to \mathbb{F}_2^6$：上下爻位倒置，$Z(x_1,x_2,x_3,x_4,x_5,x_6) := (x_6,x_5,x_4,x_3,x_2,x_1)$；
   - **互卦（交互卦）** $H : \mathbb{F}_2^6 \to \mathbb{F}_2^6$：舍初爻与上爻，以二三四爻为下互、三四五爻为上互，$H(x_1,\dots,x_6) := (x_2,x_3,x_4,x_3,x_4,x_5)$。
3. **置换的同轨等价关系（`SameCycle`）**：对状态空间 $X$ 上的任意置换 $t \in \mathrm{Perm}\,X$，两点 $x, y \in X$ 处于同一循环轨道（`t.SameCycle x y`）是指存在整数步数 $k \in \mathbb{Z}$ 使得 $t^k(x) = y$。
4. **布尔异或差分三角形与右边缘映射（`differences`、`leftEdge`、`rightEdge`）**：对长度为 $L$ 的布尔序列 $w = [b_0, b_1, \dots, b_{L-1}] \in \mathrm{List}\;\mathrm{Bool}$：
   - 一阶相邻异或行定义为 $\mathrm{differences}(w) := [b_0 \oplus b_1,\, b_1 \oplus b_2,\, \dots,\, b_{L-2} \oplus b_{L-1}]$（长度减 $1$）；
   - 迭代求相邻异或直至顶点，从首行最右端 $b_{L-1}$ 沿三角形右侧斜边向下读取至顶点的定长 $L$ 布尔序列，称为**异或三角形右边缘映射** $R(w) := \mathrm{rightEdge}(w) = \mathrm{leftEdge}\;L\;w.\mathrm{reverse}$。
5. **正整数二进制异或右边缘读数（`ValueOne.a`）**：对正整数 $n \ge 1$，取其无前导零填充的最高有效位优先（MSB-first）二进制展开 $\mathrm{sourceRow}(n) = n.\mathrm{bits}.\mathrm{reverse}$，对其作用右边缘映射 $R$ 后再按二进制解码为自然数，记作 $a(n) := \mathrm{decode}\bigl(\mathrm{rightEdge}(\mathrm{sourceRow}\;n)\bigr)$（对应 OEIS 数列 A334595）。
:::

在传统易学中，《周易·序卦传》与通行本六十四卦歌诀采用“非覆即变”（先按综卦 $Z$ 配对，若综卦与自身相同则按错卦 $C$ 配对）的原则将六十四卦编为三十二对。为什么错卦 $C$、综卦 $Z$ 以及任意固定掩码的变爻平移 $T_m$ 都能仅凭“哪两卦属于同一配对轨道”这一无向划分，就唯一、无歧义地还原出算子本身，而更高阶的循环置换（如三阶或五阶轮换）却做不到？与此同时，当我们在三画卦或六画卦的爻序列上考察相邻爻的异或差分三角形时，其右侧斜边读数 $R(w)$ 遵循怎样的周期律？

以下形式化定理给出了这两个问题的精确解答。

::: {#thm-xuan-ch02-orbit-involution-and-xor-triangle-period .theorem lean="D5/S3/FiniteGroups/Partitions/OrbitSymmetryDynamics.orbit_relation_determines_iff D5/S3/Combinatorics/XorTriangle/ReversibleSideMap.rightEdge_cube D5/S3/Combinatorics/XorTriangle/ValueOne.result" title="同轨关系唯一决定对合律、异或三角形右边缘三阶可逆律与二的幂次判据定理"}
在有限群轨道对称动力学模块 `OrbitSymmetryDynamics` 与组合异或三角形模块 `ReversibleSideMap`、`ValueOne` 中，以下三条定理严格成立：

1. **同轨等价关系唯一决定置换的充要条件（`orbit_relation_determines_iff`）**：对任意集合 $X$ 上的置换 $t \in \mathrm{Perm}\,X$，同轨等价关系 `t.SameCycle` 能够唯一决定置换本身（即凡与 $t$ 具有完全相同循环轨道划分的置换 $s$ 必恒等于 $t$），当且仅当 $t$ 是满足平方为单位元的对合置换：
   $$
   \bigl(\forall s \in \mathrm{Perm}\,X,\; (\forall x, y \in X,\; s.\mathrm{SameCycle}\;x\;y \leftrightarrow t.\mathrm{SameCycle}\;x\;y) \to s = t\bigr) \;\Longleftrightarrow\; t^2 = 1.
   $$
2. **布尔异或三角形右边缘映射的三阶可逆回归律（`rightEdge_cube`）**：对任意有限长度的布尔序列 $w \in \mathrm{List}\;\mathrm{Bool}$（包括空序列、三爻八卦序列与六爻六十四卦序列），连续三次作用异或三角形右边缘映射 $R = \mathrm{rightEdge}$ 必精确还原初始序列：
   $$
   \forall w \in \mathrm{List}\;\mathrm{Bool}, \qquad \mathrm{rightEdge}\bigl(\mathrm{rightEdge}\bigl(\mathrm{rightEdge}\;w\bigr)\bigr) = w \qquad \bigl(R^3 = \mathrm{id}\bigr).
   $$
   特别地，$R$ 在每一个固定位宽 $L$ 的布尔超立方体 $\{0,1\}^L$ 上都是一个三阶可逆双射，其逆映射恰为两次迭代 $R^{-1} = R^2$。
3. **二进制异或三角形右边缘值为一的二的幂次充要判据（`ValueOne.result`）**：对任意正整数 $n \ge 1$，其无填充二进制展开的异或三角形右边缘解码值 $a(n)$ 等于 $1$，当且仅当 $n$ 是 $2$ 的自然数次幂：
   $$
   \forall n \ge 1, \qquad a(n) = 1 \;\Longleftrightarrow\; \exists k \in \mathbb{N},\; n = 2^k.
   $$
:::

::: proof
第 1 项在 `orbit_relation_determines_iff` 中：若同轨关系唯一决定 $t$，由于逆置换 $t^{-1}$ 与 $t$ 恒有相同的同轨关系（`sameCycle_inv`），故必有 $t^{-1} = t$，即 $t^2 = 1$；反之，若 $t^2 = 1$，则每个轨道至多含两个元素 $\{x, t(x)\}$，任何保持并反映该轨道划分的置换 $s$ 在二元轨道上若固定 $x$ 则由双射性无法与 $t$ 在 $\{x, t(x)\}$ 上共享非平凡同轨对，故逐点必有 $s(x) = t(x)$。第 2 项在 `rightEdge_cube` 中：定义三角形内部第 $d$ 层第 $j$ 列的异或格点函数 $\mathrm{cell}(f, d, j)$ 及斜边旋转算子 $\mathrm{turn}_n(f)(j) := \mathrm{cell}(f, j, n-j)$，通过归纳证明重心坐标置换恒等式 $\mathrm{cell}(\mathrm{turn}_n(f), a, b) = \mathrm{cell}(f, b, c)$（其中 $a+b+c=n$）；连续作用三次 $\mathrm{turn}_n$ 将三角形的三条边依次轮换一周（$3 \times 120^\circ = 360^\circ$），从而逐位恢复原始序列 $w$。第 3 项在 `ValueOne.result` 中：证明定长左边缘映射 $\mathrm{leftEdge}\;k$ 与二进制解码 $\mathrm{decode}$ 均为单射，并验证形如 $2^k$ 的二进制位串 `[true, false, ..., false]` 在右边缘下保持单位解码值 $1$；由单射性知任何满足 $a(n)=1$ 的正整数必具有 $2^k$ 的位串形式。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch02-orbit-involution-and-xor-triangle-period]` 将两个截然不同的二元动力学层次清晰区分开来：

- **单次掩码变爻与错综对合（周期 2）**：在 $\mathbb{F}_2^6$ 上，任何固定变爻掩码 $T_m(x) = x \oplus m$、错卦 $C(x) = x \oplus \mathbf{1}$ 与综卦 $Z$ 都满足 $T^2 = \mathrm{id}$。由 `orbit_relation_determines_iff`，唯有这类二阶对合算子，其无向配对图（轨道划分）本身就携带了算子的全部动力学信息。
- **异或差分三角形边缘旋转（周期 3）**：当我们不再对固定掩码作平移，而是将一卦的各爻依次作相邻异或 $b_j \oplus b_{j+1}$ 生成差分金字塔并读取右斜边 $R(w)$ 时，算子 $R$ 在 $\mathbb{F}_2^L$ 上不再是对合（$R^2 \neq \mathrm{id}$），而是对应等边异或三角形的三重旋转对称，$R^3 = \mathrm{id}$！同时，定理第 3 项表明，邵雍“加一倍法”序列 $n = 2^k \in \{1, 2, 4, 8, 16, 32, 64\}$ 恰好是全部正整数中唯一一族使其异或三角形右边缘整数读数恒为太极基数 $a(2^k) = 1$ 的阈值标度。

::: {.viz src="hexagram-cube" preset="power" height="500"}
二进制读数 $a(n)$。时间轴让 $n$ 从 $1$ 走到 $64$，图中是 $n = 16 = 10000_2$ 的异或三角形：左斜边全是 $1$，其余全是 $0$，所以右斜边自右上角读到顶点是 $00001$，按二进制读回得 $a(16) = 1$。下方 $64$ 格中青色的是 $a(n) = 1$ 的 $n$，恰为 $1, 2, 4, 8, 16, 32, 64$。这只是对 $n \le 64$ 的逐一枚举，一般情形由定理第 3 项保证。
:::

---

## 2.2 二元生成角色最小维数充分性与双色分拆非负性定理

在六维布尔超立方体 $\mathbb{F}_2^6$（或任意 $\mathbb{F}_2$-模 $V$）中，一个核心的线性代数问题是：如果给定一组候选变爻算子或二元特征角色集 $\mathcal{C} \subseteq V$（例如京房八宫卦变中的单爻变生成元或某组复合变爻掩码），我们要从候选集 $\mathcal{C}$ 中挑选一个最小的子集 $\mathcal{B} \subseteq \mathcal{C}$，使其在 $\mathbb{F}_2$-线性异或组合下能够张成与整个 $\mathcal{C}$ 完全相同的状态子空间，这个最小子集的基数是多少？此外，在带有阴阳双色标记的整数分拆计数中，其特定 $q$-级数展开系数是否恒保持非负？

以下两条形式化定理分别从 $\mathbb{F}_2$-模的秩与双色分拆的海涅（Heine）变换给出了严格证明。

::: {#thm-xuan-ch02-two-color-partition-and-binary-rank .theorem lean="D5/S3/Combinatorics/TwoColorPartition/AndrewsElBachraouiThree.result D5/S3/ConceptDynamics/LinearSufficiency/BinaryRoleMinimumCardinality.binary_role_minimum_cardinality" title="二元角色族最小生成基数定理与双色分拆 q-级数系数非负性定理"}
在概念动力学线性充分性模块 `BinaryRoleMinimumCardinality` 与双色整数分拆组合模块 `AndrewsElBachraouiThree` 中，以下两条定理成立：

1. **二元角色族最小充分生成基数等于子空间维数（`binary_role_minimum_cardinality`）**：设 $V$ 为二元域 $\mathbb{F}_2 = \mathrm{ZMod}\;2$ 上的任意模（向量空间），$\mathrm{candidates} \subseteq V$ 为任意候选二元角色子集。在所有满足 $\mathrm{chosen} \subseteq \mathrm{candidates}$ 且与 $\mathrm{candidates}$ 张成相同 $\mathbb{F}_2$-子空间（$\mathrm{span}_{\mathbb{F}_2}(\mathrm{chosen}) = \mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})$）的选定子族中，其基数 $|\mathrm{chosen}|$ 的精确最小值（`IsLeast`）恒等于该张成子空间在 $\mathbb{F}_2$ 上的秩（维数）：
   $$
   \min\bigl\{|\mathrm{chosen}| \;\big|\; \mathrm{chosen} \subseteq \mathrm{candidates} \;\wedge\; \mathrm{span}_{\mathbb{F}_2}(\mathrm{chosen}) = \mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})\bigr\} = \mathrm{rank}_{\mathbb{F}_2}\bigl(\mathrm{span}_{\mathbb{F}_2}(\mathrm{candidates})\bigr).
   $$
2. **双色分拆级数系数全局非负定理（`AndrewsElBachraouiThree.result`）**：对于 Andrews–El Bachraoui 双色分拆形式幂级数族（其第 $n$ 阶截断定义为 $dTrunc(2,2,n) = \sum_{j=0}^n X^{2(2j+2)}\prod_{i=0}^n (1-X^{2j+4+2i})(1-X^{2j+6+2i})\,\mathrm{geom}(2j+3+2i)^2$），其第 $n$ 项系数 $D'(2,2,n) := \mathrm{dCoeff}\;2\;2\;n$ 对一切自然数 $n \in \mathbb{N}$ 恒为非负整数：
   $$
   \forall n \in \mathbb{N}, \qquad 0 \le \mathrm{dCoeff}\;2\;2\;n.
   $$
:::

::: proof
第 1 项在 `binary_role_minimum_cardinality` 中：应用 $\mathbb{F}_2$-向量空间的极大线性无关子集存在定理 `exists_linearIndependent (ZMod 2) candidates`，从候选集 `candidates` 中提取一个线性无关且张成相同子空间的基底子集 `chosen`；由 `rank_span_set` 知该线性无关集的基数恰等于张成子空间的维数（证明最小值可达），再由 `rank_span_le` 知任何张成同一子空间的候选子族 `other` 的基数均不小于该维数（证明下界普遍成立）。第 2 项在 `AndrewsElBachraouiThree.result` 中：通过在幂零商环 $\mathbb{Z}[[X]]/(X^{n+1})$ 上建立 $q$-二项式定理与 Heine 变换，将系数化归为 $D'(2,2,n) = (n + 3) - \mathrm{coeff}_n(P) - d(2n+5)$（其中 $d(2n+5)$ 为奇数 $2n+5$ 的正因子个数，$\mathrm{coeff}_n(P)$ 为同奇偶三角数对计数）；当 $n \ge 172$ 时利用解析上界完成实数不等式放缩，当 $n < 172$ 时分为四个有限区间通过 `decide` 逐项完成有限算术核验。完整证明由 Lean 内核检查。
:::

根据定理 `[@thm-xuan-ch02-two-color-partition-and-binary-rank]` 的第 1 项，由于六十四卦超立方体 $V = \mathbb{F}_2^6$ 的维数为 $6$，任何能够从乾卦 $(1,1,1,1,1,1)$ 出发遍历全部 $2^6 = 64$ 卦的变爻生成元子集（如六个单爻翻转算子 $e_1, \dots, e_6$），其最小充分基数严格等于 $\mathrm{rank}_{\mathbb{F}_2}(\mathbb{F}_2^6) = 6$，少于 $6$ 个独立变爻角色必有至少一半卦象无法企及。与此相对，互卦算子 $H(x_1,\dots,x_6) = (x_2,x_3,x_4,x_3,x_4,x_5)$ 是 $\mathbb{F}_2^6 \to \mathbb{F}_2^6$ 的 $\mathbb{F}_2$-线性映射，其像空间仅由 $(x_2,x_3,x_4,x_5)$ 四个独立坐标决定（$\mathrm{rank}_{\mathbb{F}_2}(\mathrm{Im}\,H) = 4$），故一次互卦最多只能落入 $2^4 = 16$ 卦（“十六互卦”），而二次互卦 $H^2(x) = (x_3,x_4,x_3,x_4,x_3,x_4)$ 的秩进一步降为 $2$，此后所有卦都落在乾、坤、既济、未济这 $2^2 = 4$ 卦上（乾、坤不动，既济与未济在 $H$ 下互换）！

::: {.viz src="hexagram-cube" preset="nuclear" height="500"}
互卦 $H$ 的迭代。$64$ 枚筹码从各自的卦出发，作用一次聚到 $16$ 个互卦上，每卦 $4$ 枚；再作用一次聚到乾、坤、既济、未济，每卦 $16$ 枚。图为第三次作用之后：乾、坤不动，既济与未济的筹码互换了位置，所以 $H^3 \neq H^2$，而 $H^4 = H^2$；在这四卦上，$H$ 有两个不动点和一个 $2$-循环。互卦没有对应的 Lean 定理，这里的计数只是页面的有限枚举。
:::

---

## 2.3 变爻汉明壳层与八卦异或三角形三阶循环手工算例

下面我们对六十四卦的两种变爻汉明分布（相对固定参考卦的六爻汉明壳层与上下卦之间的三爻汉明分布），以及八卦 $\mathbb{F}_2^3$ 在异或三角形右边缘映射 $R$ 下的三阶循环轨道进行完整手算核验。

::: {#ex-xuan-ch02-hamming-shells-and-three-line-xor-cube .example title="六十四卦帕斯卡汉明壳层、上下卦距离分布与八卦异或三角形 R³ = id 全枚举（NUM）"}
1. **相对固定参考卦（如乾卦 $111111$）的六爻变爻汉明壳层**：
   在 $\mathbb{F}_2^6$ 中，与任意选定本卦 $x_0$ 恰好相差 $k$ 个变爻（$d_H(x_0, x) = k$，$0 \le k \le 6$）的之卦个数由帕斯卡二项式系数 $\binom{6}{k}$ 给出：
   $$
   \bigl(\binom{6}{0},\, \binom{6}{1},\, \binom{6}{2},\, \binom{6}{3},\, \binom{6}{4},\, \binom{6}{5},\, \binom{6}{6}\bigr) = (1,\, 6,\, 15,\, 20,\, 15,\, 6,\, 1), \qquad \sum_{k=0}^6 \binom{6}{k} = 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.
   $$
   其中 $k=0$ 为本卦（$1$ 卦），$k=1$ 为单爻变（$6$ 卦），$k=2$ 为二爻变（$15$ 卦），$k=3$ 为三爻变（$20$ 卦），$k=6$ 为唯一的六爻全变错卦 $C(x_0)$（$1$ 卦）。

2. **六十四卦中下卦 $\boldsymbol{\alpha}$ 与上卦 $\boldsymbol{\beta}$ 之间的三爻汉明距离分布**：
   若考察每个重卦 $x = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^3 \times \mathbb{F}_2^3$ 内部下卦与上卦之间的相异爻数 $h = d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \{0, 1, 2, 3\}$，则对 $8$ 个下卦 $\boldsymbol{\alpha}$ 中的每一个，满足 $d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) = h$ 的上卦 $\boldsymbol{\beta}$ 有 $\binom{3}{h}$ 个，总卦数分布为：
   $$
   N_h = 8\binom{3}{h} \;\Longrightarrow\; (N_0,\, N_1,\, N_2,\, N_3) = \bigl(8\binom{3}{0},\, 8\binom{3}{1},\, 8\binom{3}{2},\, 8\binom{3}{3}\bigr) = (8,\, 24,\, 24,\, 8), \qquad 8 + 24 + 24 + 8 = 64.
   $$
   其中 $h=0$ 的 $8$ 卦即上下卦相同的**八纯卦**（乾、坤、震、艮、离、坎、兑、巽），$h=3$ 的 $8$ 卦即上下卦全反的**八交错重卦**（泰、否、既济、未济、恒、益、损、咸）。

3. **三画八卦 $w = [b_0, b_1, b_2] \in \mathbb{F}_2^3$ 上的异或三角形右边缘映射 $R^3 = \mathrm{id}$ 显式证明与全表核验**：
   对任意三爻序列 $w = [b_0, b_1, b_2]$，其三层异或差分三角形为：
   - 第 $0$ 层（顶行，长 $3$）：$[b_0,\; b_1,\; b_2]$；
   - 第 $1$ 层（一阶相邻异或，长 $2$）：$[b_0 \oplus b_1,\; b_1 \oplus b_2]$；
   - 第 $2$ 层（二阶异或顶点，长 $1$）：$[b_0 \oplus b_1 \oplus b_1 \oplus b_2] = [b_0 \oplus b_2]$（因在 $\mathbb{F}_2$ 中 $b_1 \oplus b_1 = 0$）。
   自右上角向顶点读取右斜边，得到右边缘线性算子 $R : \mathbb{F}_2^3 \to \mathbb{F}_2^3$ 的显式代数公式：
   $$
   R(b_0, b_1, b_2) = \bigl(b_2,\; b_1 \oplus b_2,\; b_0 \oplus b_2\bigr).
   $$
   现在连续迭代 $R$ 第二次与第三次（利用 $\mathbb{F}_2$ 中 $x \oplus x = 0$）：
   $$
   \begin{aligned}
   R^2(b_0, b_1, b_2) &= R\bigl(b_2,\; b_1 \oplus b_2,\; b_0 \oplus b_2\bigr) = \bigl(b_0 \oplus b_2,\; (b_1 \oplus b_2) \oplus (b_0 \oplus b_2),\; b_2 \oplus (b_0 \oplus b_2)\bigr) = \bigl(b_0 \oplus b_2,\; b_0 \oplus b_1,\; b_0\bigr), \\
   R^3(b_0, b_1, b_2) &= R\bigl(b_0 \oplus b_2,\; b_0 \oplus b_1,\; b_0\bigr) = \bigl(b_0,\; (b_0 \oplus b_1) \oplus b_0,\; (b_0 \oplus b_2) \oplus b_0\bigr) = (b_0,\, b_1,\, b_2).
   \end{aligned}
   $$
   我们在全部 $8$ 个三画八卦上逐一列出 $R$ 的轨道分解（2 个不动点 + 2 条三阶循环轨道 $= 8$ 卦）：

| 初始八卦 $w = [b_0, b_1, b_2]$ | 一次右边缘 $R(w) = [b_2, b_1\oplus b_2, b_0\oplus b_2]$ | 二次右边缘 $R^2(w) = [b_0\oplus b_2, b_0\oplus b_1, b_0]$ | 三次右边缘 $R^3(w)$ | 轨道周期 |
| :---: | :---: | :---: | :---: | :---: |
| **$000$（坤）** | $000$（坤） | $000$（坤） | $000$（坤 ✓） | $1$（不动点） |
| **$010$（坎）** | $010$（坎） | $010$（坎） | $010$（坎 ✓） | $1$（不动点） |
| **$001$（艮）** | $111$（乾） | $100$（震） | $001$（艮 ✓） | $3$（艮 $\to$ 乾 $\to$ 震 $\to$ 艮） |
| **$111$（乾）** | $100$（震） | $001$（艮） | $111$（乾 ✓） | $3$（乾 $\to$ 震 $\to$ 艮 $\to$ 乾） |
| **$100$（震）** | $001$（艮） | $111$（乾） | $100$（震 ✓） | $3$（震 $\to$ 艮 $\to$ 乾 $\to$ 震） |
| **$011$（巽）** | $101$（离） | $110$（兑） | $011$（巽 ✓） | $3$（巽 $\to$ 离 $\to$ 兑 $\to$ 巽） |
| **$101$（离）** | $110$（兑） | $011$（巽） | $101$（离 ✓） | $3$（离 $\to$ 兑 $\to$ 巽 $\to$ 离） |
| **$110$（兑）** | $011$（巽） | $101$（离） | $110$（兑 ✓） | $3$（兑 $\to$ 巽 $\to$ 离 $\to$ 兑） |

同时，检验邵雍生成序列 $n = 2^k$ 的无填充 MSB 二进制词 `sourceRow`：对 $n = 1 = (1)_2$、$n = 2 = (10)_2$、$n = 4 = (100)_2$、$n = 8 = (1000)_2$，其异或三角形右边缘恒为 `[false, ..., false, true]`，解码自然数值恒为 $a(2^k) = 1$；而对非二的幂如 $n = 3 = (11)_2$，右边缘为 $[1, 0]$，解码值为 $a(3) = 2 \neq 1$，与定理 `[@thm-xuan-ch02-orbit-involution-and-xor-triangle-period]` 第 3 项完全吻合。
:::

::: {.viz src="hexagram-cube" preset="trigrams" height="500"}
表中的三爻情形。图中是艮 $001$ 的三角形，右斜边读出 $111$，是乾；时间轴每走一步把三角形转 $120^\circ$，右斜边成为新的顶行：艮 $\to$ 乾 $\to$ 震 $\to$ 艮，转三次回到原样。右侧是 $R$ 在八卦上的全部轨道：坤 $000$ 与坎 $010$ 不动，艮、乾、震与巽、离、兑各成一个三循环。$R^2$ 与 $R$ 轨道相同，却不是同一个映射：这正是定理第 1 项中轨道不能决定非对合置换的情形。
:::

---

## 2.4 周易象数范畴与布尔超立方组合代数对照表

| 序号 | 传统易学象数范畴 | 布尔超立方与组合代数对象 | 核心公式或计数不变量 | Lean 4 冻结定理或核验依据 | 证据层级 |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **加一倍法（四象、八卦、六十四卦）** | 布尔向量空间 $\mathbb{F}_2^2, \mathbb{F}_2^3, \mathbb{F}_2^6$ 及 $n=2^k$ 幂次标度 | $|\mathbb{F}_2^d| = 2^d$，$a(n) = 1 \Longleftrightarrow \exists k,\, n = 2^k$ | `XorTriangle/ValueOne.result` | `LEAN ✓` + `MODEL` |
| **2** | **六爻生成基与变爻充分性** | $\mathbb{F}_2$-模候选生成子族的最小基数 | $\min|\mathrm{chosen}| = \mathrm{rank}_{\mathbb{F}_2}(\mathrm{span}\,\mathrm{candidates})$ | `binary_role_minimum_cardinality` | `LEAN ✓` + `MODEL` |
| **3** | **错卦与综卦（非覆即变配对）** | 超立方体上的二阶对合置换 $C^2 = Z^2 = \mathrm{id}$ | 同轨关系 `SameCycle` 唯一还原置换 $\Longleftrightarrow t^2 = 1$ | `orbit_relation_determines_iff` | `LEAN ✓` + `MODEL` |
| **4** | **爻差金字塔三转复原** | 布尔异或差分三角形右边缘映射 $R = \mathrm{rightEdge}$ | $\forall w \in \mathrm{List}\;\mathrm{Bool},\; R(R(R(w))) = w$ | `ReversibleSideMap.rightEdge_cube` | `LEAN ✓` + `NUM` |
| **5** | **本卦之卦变爻壳层与双色计数** | 帕斯卡汉明壳层 $\binom{6}{k}$ 与双色分拆系数 $D'(2,2,n)$ | $\sum_{k=0}^6 \binom{6}{k} = 64$，$\forall n,\, \mathrm{dCoeff}\;2\;2\;n \ge 0$ | `AndrewsElBachraouiThree.result` + 二项式定理 | `LEAN ✓` + `NUM` |

表中的变爻壳层、错综配对与爻差金字塔都可以在下面的完整实验里逐一操作：超立方场景看变爻壳层与京房乾宫，方图场景看错综配对与互卦，三角形场景看右斜边的三转复原与 $a(n)$。

::: {.viz src="hexagram-cube" height="500"}
完整的六爻超立方实验。三个场景共用一条时间轴，左侧的实验卡就是本章与 2.1、2.2 两节引用的图；页面上的数字都来自对有限集合的逐一枚举，只是数值演示，定理依据是右侧列出的冻结声明。
:::

::: {#rem-xuan-ch02-shaoyong-jingfang-and-boolean-cube .remark title="易学史评注：京房八宫格雷码路径、邵雍先天方圆图与超立方几何"}
中国象数易学史上最重要的两大六十四卦排列系统，恰好对应布尔超立方体 $\mathbb{F}_2^6$ 上的两种经典组合结构：

1. **西汉京房“八宫卦变”（游魂、归魂）与超立方体局部格雷码（Gray Code）路径**：京房将六十四卦按八纯卦分为八宫，每宫从本卦 $x^{(0)}$ 出发，依次翻转初爻、二爻、三爻、四爻、五爻得到一世至五世卦（五步单爻变，$d_H(x^{(t-1)}, x^{(t)}) = 1$），接着第六步不翻上爻（否则将跳入别宫纯卦），而是倒退翻转第四爻得**游魂卦** $x^{(6)}$，最后第七步将下卦三爻整体翻转（$x^{(7)} = x^{(6)} \oplus (1,1,1,0,0,0)$）得**归魂卦**。在 $\mathbb{F}_2^6$ 上，掩码序列 $m_1=e_1, m_2=e_2, m_3=e_3, m_4=e_4, m_5=e_5, m_6=e_4, m_7=e_1\oplus e_2\oplus e_3$ 的累积异或给出同一组 $8$ 个偏移 $D$（含 $0$），每一宫都是 $D$ 被本宫纯卦平移的像 $(\boldsymbol{\alpha}, \boldsymbol{\alpha}) \oplus D$。$D$ 的 $8$ 个元素两两落在八纯卦对角子群 $\Delta(\mathbb{F}_2^3)$ 的不同陪集中，恰为一组陪集代表元，所以八宫两两不交、恰好铺满 $64$ 卦；一宫本身不是 $\Delta$ 的陪集，各宫同一世位的 $8$ 卦合起来才是 $\Delta$ 的一个陪集。
2. **北宋邵雍《伏羲六十四卦方圆图》与字典序笛卡尔积 $\mathbb{F}_2^3 \times \mathbb{F}_2^3$**：邵雍的六十四卦方图将下卦 $\boldsymbol{\alpha} \in \mathbb{F}_2^3$ 作为行指标、上卦 $\boldsymbol{\beta} \in \mathbb{F}_2^3$ 作为列指标，按二进制字典序排成 $8 \times 8$ 矩阵。此时方图的主对角线恰好是 $h = d_H(\boldsymbol{\alpha},\boldsymbol{\beta}) = 0$ 的八纯卦（乾至坤），而副对角线恰好是 $h = 3$ 的八对互错卦（泰与否、既济与未济等）。布尔超立方体 $\mathbb{F}_2^6$ 无需借助任何连续物理旋转，仅凭自身的二元线性代数与汉明度量，就将京房八宫与邵雍方圆图统一在同一座严整的离散代数大厦之中。
:::

---

## 2.5 本章分节深化导览

围绕六维布尔超立方体 $Q_6 \cong \mathbb{F}_2^6$ 的图论几何、群作用对称性与异或差分动力学，本章下设两个专节展开深度形式化论证：

- **[2.1 先天八卦与六十四卦：六维布尔超立方、变爻汉明壳层与世应距离](ch02-s01-six-dimensional-hypercube-and-hamming-shell-transitions.md)**：系统剖析邵雍《皇极经世》先天二进制次序与 1701–1703 年白晋—莱布尼茨二进制通信，形式化证明布尔超立方体图的 $n$-正则性（$Q_6$ 度数为 $6$）、总边数公式 $n\cdot 2^{n-1}$（$Q_6$ 共 $192$ 条单爻变边）、单爻翻转邻接律及阳爻支撑集对称差同构（定理 `[@thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip]`），并建立卦域边界方向数恒等式、局部开壳层二元邻接像公式 $|S|(n-|S|) + (|S|\bmod 2)$ 与偶奇部类方向计数完美匹配充要判据（定理 `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`），完整核算京房乾宫八卦的世应距离轨迹。
- **[2.2 错卦、综卦、交互卦与三元异或三角形的三周期可逆演化](ch02-s02-cuogua-zonggua-klein-four-group-and-xor-triangles.md)**：证明单爻翻转二阶对合律、不同爻位翻转交换律、任意变爻掩码异或平移对合律与单步奇偶类反转定理（定理 `[@thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution]`），对通行本《周易》“二二相耦，非覆即变”给出克莱因四元群 $V_4 = \{\mathrm{id}, C, Z, CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ 的精确轨道分类（$56$ 非回文综卦 $+ 8$ 回文错卦 $= 64$ 卦，$28 + 4 = 32$ 对），推导交互卦算子 $H$ 的秩坍缩链 $64 \to 16 \to 4$（收敛于乾、坤、既济、未济四母卦），并通过异或差分三角形三阶可逆定理（定理 `[@thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex]`）手算验证地天泰卦的三周期可逆闭合轨道。
