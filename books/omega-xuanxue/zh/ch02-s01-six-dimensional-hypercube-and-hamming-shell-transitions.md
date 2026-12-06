# 2.1 先天八卦与六十四卦：六维布尔超立方、变爻汉明壳层与世应距离

北宋邵雍（1011–1077）在《皇极经世·观物外篇》中将《周易·系辞上传》的生成序列提炼为著名的“加一倍法”：“太极既分，两仪立矣。阳上交于阴，阴下交于阳，而四象生矣。阳交于阴、阴交于阳，而生天之四象；刚交于柔、柔交于刚，而生地之四象，于是八卦成矣。八卦相错，然后万物生焉。是故一分为二，二分为四，四分为八，八分为十六，十六分为三十二，三十二分为六十四。”按照这一递归二分法则，邵雍绘制了《伏羲先天八卦次序图》与《伏羲先天六十四卦次序图》《伏羲先天六十四卦方圆图》。

1701 年 11 月 4 日，来华耶稣会士白晋（Joachim Bouvet）自北京致信莱布尼茨（Gottfried Wilhelm Leibniz），随信附上了邵雍的《伏羲六十四卦方位图》。莱布尼茨惊喜地发现，若将阴爻（`--`）记作二进制数字 $0$、将阳爻（`—`）记作二进制数字 $1$，邵雍先天图从坤卦（$000000_2 = 0$）、剥卦（$000001_2 = 1$）、比卦（$000010_2 = 2$）直至夬卦（$111110_2 = 62$）、乾卦（$111111_2 = 63$）的六十四卦排列，恰好是 $6$ 位二进制整数从 $0$ 到 $63$ 的严格字典序排列！这一跨文明的数学共鸣直接促成了莱布尼茨于 1703 年在巴黎法兰西科学院发表《二进制算术阐释》（*Explication de l'Arithmétique Binaire*）。

然而，六十四卦不仅是静态的 $6$ 位二进制数表 $\{0, 1, \dots, 63\}$，更是一座由“爻变”连接起来的动态网络：当某一卦的单个爻发生阴阳翻转（单爻变）时，本卦跃迁为相邻的之卦。在现代组合图论中，以全部 $2^n$ 个二元位串为顶点、以单爻翻转（汉明距离为 $1$）为边构成的简单无向图，正是**$n$ 维布尔超立方体（$n$-Dimensional Boolean Hypercube $Q_n$）**。本节結合 `Hypercube`、`BalancedCriticalSpectrum`、`BinaryCubeKernelSupport`、`BalancedCubeComponentBoundary`、`BinaryCubePartialShell` 与 `DirectionMatching` 六个形式化模块，严格建立六维超立方体 $Q_6$ 的正则度数、$192$ 条单爻变边、局部开壳层 $\mathbb{F}_2$-邻接计数、偶奇方向完美匹配定理，以及西汉京房八宫卦变中的**世应距离**几何。

---

## 2.1.1 先天二进制字典序、布尔超立方图 $Q_n$ 与京房世应配对的形式化定义

为了在任意维数 $n$（特别是三画八卦 $n=3$ 与六画六十四卦 $n=6$）上精确刻画单爻翻转、阳爻支撑集、局部变爻开壳层与世应关系，我们先给出形式化定义。

::: {#def-xuan-ch02-s01-hypercube-graph-and-shiying-distance .definition title="布尔超立方图、单爻翻转对称差、局部开壳层算子与京房世应距离"}
设维数 $n \in \mathbb{N}$，布尔超立方体顶点空间为 $Q_n := (\mathrm{Fin}\;n \to \mathrm{Bool}) \cong \mathbb{F}_2^n$。我们在 Lean 4 形式化模块中定义以下五组结构：

1. **布尔超立方体简单图（`hypercube n`）**：在顶点集 $Q_n$ 上，两个二元顶点 $u, v \in Q_n$ 之间连有一条无向边（$\mathrm{Adj}\;u\;v$），当且仅当它们在恰有一个坐标（爻位）上相异，即汉明距离 $d_H(u, v) = \#\{i \in \mathrm{Fin}\;n \mid u(i) \neq v(i)\} = 1$。
2. **单爻翻转算子与阳爻支撑集双射（`flip` 与 `cubeFinsetEquiv`）**：对顶点 $x \in Q_n$ 与爻位指标 $i \in \mathrm{Fin}\;n$，第 $i$ 爻翻转算子定义为
   $$
   \mathrm{flip}(x, i)(j) := \begin{cases} !x(i), & j = i, \\ x(j), & j \neq i; \end{cases}
   $$
   阳爻支撑集等价映射 $\mathrm{cubeFinsetEquiv}_n : Q_n \simeq \mathrm{Finset}(\mathrm{Fin}\;n)$ 将每个卦象 $x$ 映为其全体阳爻（取值为 $\mathrm{true}$）所在的爻位有限集 $\{i \in \mathrm{Fin}\;n \mid x(i) = \mathrm{true}\}$。
3. **选定变爻方向集上的局部开壳层与二元邻接像（`partialShell` 与 `adjMap`）**：给定中心参考卦 $c \in Q_n$ 与允许变动的爻位子集 $S \subseteq \mathrm{Fin}\;n$，其**一阶局部开壳层**定义为 $\mathrm{partialShell}(c, S) := \{\mathrm{flip}(c, i) \mid i \in S\}$；在 $\mathbb{F}_2 = \mathrm{ZMod}\;2$ 系数下，超立方邻接算子将局部开壳层指示函数映射为二元叠加场 $\mathrm{adjMap}(\mathbf{1}_{\mathrm{partialShell}(c, S)}) : Q_n \to \mathrm{ZMod}\;2$（计入模 $2$ 奇偶相消后的非零波及顶点）。
4. **偶奇汉明权重层与方向计数匹配（`ParityClass`）**：按顶点阳爻总数的奇偶性将 $Q_n$ 划分为偶奇两个二分图部类 $\mathrm{ParityClass}(n, 0)$ 与 $\mathrm{ParityClass}(n, 1)$（在 $n=6$ 时各有 $2^5 = 32$ 卦）。
5. **京房八宫世爻、应爻与世应距离（*Shi-Ying* Pairing and Distance）**：在六画重卦 $x = (x_1, x_2, x_3, x_4, x_5, x_6) = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^3 \times \mathbb{F}_2^3$ 中，下卦第 $r$ 爻与上卦第 $r+3$ 爻（$r \in \{1, 2, 3\}$）构成三对**同位感应爻**：初与四（$(1,4)$）、二与五（$(2,5)$）、三与上（$(3,6)$）。京房八宫为每一卦指定一个主爻为**世爻** $i_{\text{世}} \in \{1,\dots,6\}$，则**应爻**唯一确定为与世爻相隔三位的同位爻 $i_{\text{应}} \equiv i_{\text{世}} + 3 \pmod 6$（满足 $|i_{\text{世}} - i_{\text{应}}| = 3$）；称 $d_{\text{世应}}(x) := x_{i_{\text{世}}} \oplus x_{i_{\text{应}}} \in \{0, 1\}$ 为世应极性距离（$1$ 为阴阳相应，$0$ 为同性敌应），而上下卦三对同位爻的总异或和 $d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) = \sum_{r=1}^3 (x_r \oplus x_{r+3}) \in \{0, 1, 2, 3\}$ 为**上下卦错位距离**。
:::

---

## 2.1.2 超立方体正则度、$192$ 条变爻边与阳爻支撑集对称差定理

在六十四卦超立方体 $Q_6$ 上，任一卦通过单爻变可以通向多少个邻卦？整个六十四卦网络总共包含多少条无向单爻变通道？当第 $i$ 爻发生阴阳翻转时，该卦的阳爻支撑集发生怎样的集合论代数运算？

::: {#thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip .theorem lean="D5/S3/Combinatorics/Graph/Hypercube.hypercube_regular D5/S3/Combinatorics/Graph/Hypercube.hypercube_edge_count D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCriticalSpectrum.flip_adj D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubeKernelSupport.cubeFinsetEquiv_flip" title="布尔超立方体 n-正则律、总边数公式、单爻翻转邻接律与支撑集对称差定理"}
在形式化模块 `Hypercube`、`BalancedCriticalSpectrum` 与 `BinaryCubeKernelSupport` 中，任意维数 $n$ 的布尔超立方体 $Q_n$ 满足以下四条严格定理：

1. **单爻翻转邻接定理（`flip_adj`）**：对任意卦象顶点 $x \in Q_n$ 及任意爻位 $i \in \mathrm{Fin}\;n$，翻转第 $i$ 爻所得的顶点 $\mathrm{flip}(x, i)$ 必与原顶点 $x$ 在超立方体图上相邻（汉明距离严格为 $1$）：
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad (\mathrm{hypercube}\;n).\mathrm{Adj}\;x\;\bigl(\mathrm{flip}(x, i)\bigr).
   $$
2. **超立方体图的 $n$-正则性定理（`hypercube_regular`）**：$n$ 维布尔超立方体图 `hypercube n` 是严格度数为 $n$ 的正则图，即每个顶点 $v \in Q_n$ 恰好拥有 $n$ 个单爻变邻居：
   $$
   \forall v \in Q_n, \qquad \deg_{Q_n}(v) = n.
   $$
   特别地，在三画八卦 $Q_3$ 上每卦恰有 $3$ 个单爻变邻卦；在六画六十四卦 $Q_6$ 上每卦恰有 $6$ 个单爻变邻卦。
3. **超立方体总边数定理（`hypercube_edge_count`）**：$n$ 维布尔超立方体图的无向边总数为
   $$
   \# E(\mathrm{hypercube}\;n) = n \cdot 2^{n - 1}.
   $$
   特别地，三画八卦图 $Q_3$ 共有 $3 \times 2^2 = 12$ 条单爻变边，六画六十四卦图 $Q_6$ 共有 $6 \times 2^5 = 192$ 条单爻变边。
4. **单爻翻转与阳爻支撑集对称差同构定理（`cubeFinsetEquiv_flip`）**：在阳爻支撑集双射 $\mathrm{cubeFinsetEquiv}_n : Q_n \simeq \mathrm{Finset}(\mathrm{Fin}\;n)$ 下，对卦象 $x$ 翻转第 $i$ 爻，严格对应于对其阳爻支撑集与单元素集 $\{i\}$ 取集合论对称差（$\Delta$）：
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad \mathrm{cubeFinsetEquiv}_n\bigl(\mathrm{flip}(x, i)\bigr) = \mathrm{cubeFinsetEquiv}_n(x) \;\Delta\; \{i\}.
   $$
:::

::: proof
第 (1) 款在 `flip_adj` 中验证 $\mathrm{flip}(x, i)$ 与 $x$ 相异的坐标集合恰好是单点集 $\{i\}$，其基数为 $1$，满足超立方邻接定义。第 (2) 款在 `hypercube_regular` 中构造从指标集 $\mathrm{Fin}\;n$ 到顶点 $v$ 的邻域 $\mathrm{neighborFinset}(v)$ 的显式双射 $i \mapsto \mathrm{flip}(v, i)$，从而证得每个顶点的度数恒为 $|\mathrm{Fin}\;n| = n$。第 (3) 款在 `hypercube_edge_count` 中应用图论握手引理 $\sum_{v \in Q_n} \deg(v) = 2 \cdot \#E(Q_n)$，代入 $|Q_n| = 2^n$ 与常值度数 $n$，两边同除以 $2$ 即得 $\#E(Q_n) = n \cdot 2^{n-1}$。第 (4) 款在 `cubeFinsetEquiv_flip` 中对任意坐标 $j \in \mathrm{Fin}\;n$ 检验成员关系：当 $j \neq i$ 时两边成员资格皆保持 $x(j) = \mathrm{true}$ 不变；当 $j = i$ 时，左边为 $(!x(i) = \mathrm{true}) \leftrightarrow \neg(x(i) = \mathrm{true})$，右边在与 $\{i\}$ 作对称差 `symmDiff` 后同样反转 $i$ 的成员资格。完整证明由 Lean 内核检查。
:::

---

## 2.1.3 变爻区域边界计数、局部开壳层二步传播与偶奇方向完美匹配定理

在易学占断与超立方组合动力学中，我们经常不仅关心全部 $6$ 个爻位同时开放的完全汉明球，更关心**受限变爻子集**（例如仅允许下卦三爻变或某 $s = |S|$ 个特定动爻变化）在两步跃迁后的模 $2$ 波及范围，以及将 $32$ 个偶权重卦与 $32$ 个奇权重卦沿着各爻位方向配对时的精确流量约束。

::: {#thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency .theorem lean="D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCubeComponentBoundary.directions_card D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubePartialShell.partial_shell_outside_card D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubePartialShell.partial_shell_image_card D5/S3/Combinatorics/Graph/Hypercube/DirectionMatching.exact_matching_directions" title="卦域边界方向数恒等式、局部开壳层二元邻接像公式与偶奇部类方向完美匹配判据"}
在形式化模块 `BalancedCubeComponentBoundary`、`BinaryCubePartialShell` 与 `DirectionMatching` 中，以下四条定理严格成立：

1. **卦象子集内的单爻变方向数与图邻点基数恒等式（`directions_card`）**：对超立方体 $Q_n$ 中的任意卦象区域 $C \subseteq Q_n$ 及任意顶点 $x \in Q_n$，从 $x$ 出发翻转后落入 $C$ 的爻位方向个数，严格等于 $x$ 在超立方体图中属于 $C$ 的邻居卦个数：
   $$
   \#\{i \in \mathrm{Fin}\;n \mid \mathrm{flip}(x, i) \in C\} = \#\bigl(\mathrm{neighbors}(x) \cap C\bigr).
   $$
2. **局部开壳层在二元邻接传播下的中心外非零支撑计数（`partial_shell_outside_card`）**：给定中心本卦 $c \in Q_n$ 与动爻方向子集 $S \subseteq \mathrm{Fin}\;n$，记 $s = |S|$。对局部一阶开壳层 $\{\mathrm{flip}(c, i) \mid i \in S\}$ 作用 $\mathbb{F}_2$-邻接求和算子后，在中心本卦 $c$ 之外具有非零模 $2$ 幅度的之卦总数严格等于动爻数与静爻数的乘积：
   $$
   \#\bigl(\mathrm{supp}_{\mathbb{F}_2}(\mathrm{adjMap}\;\mathbf{1}_{\mathrm{partialShell}(c,S)}) \setminus \{c\}\bigr) = |S| \cdot (n - |S|).
   $$
3. **局部开壳层在二元邻接传播下的全空间非零支撑计数（`partial_shell_image_card`）**：计入中心本卦 $c$ 自身的回流叠加后，上述局部开壳层二元邻接像的总非零支撑卦数为
   $$
   \#\mathrm{supp}_{\mathbb{F}_2}(\mathrm{adjMap}\;\mathbf{1}_{\mathrm{partialShell}(c,S)}) = |S| \cdot (n - |S|) + (|S| \bmod 2).
   $$
4. **偶奇权重卦之间的给定方向计数完美匹配充要判据（`exact_matching_directions`）**：在维数 $n + 2$（如六十四卦 $n+2 = 6$）的超立方体上，设 $d : \mathrm{Fin}(n+2) \to \mathbb{N}$ 为满足总和 $\sum_{i} d(i) = 2^{n+1}$ 的各爻位方向配对配额。存在一个从偶权重卦部类 $\mathrm{ParityClass}(n+2, 0)$ 到奇权重卦部类 $\mathrm{ParityClass}(n+2, 1)$ 的单爻变完美匹配双射 $F$，使得沿每个第 $i$ 爻方向配对的卦对数恰好等于 $d(i)$，当且仅当每个方向配额 $d(i)$ 均为偶数：
   $$
   \bigl(\exists F, \mathrm{dir},\; (\forall p,\, F(p) = \mathrm{flipToOdd}(p, \mathrm{dir}(p))) \wedge (\forall i,\, \#\mathrm{dir}^{-1}(i) = d(i))\bigr) \;\Longleftrightarrow\; \forall i \in \mathrm{Fin}(n+2),\; \mathrm{Even}\bigl(d(i)\bigr).
   $$
:::

::: proof
第 (1) 款在 `directions_card` 中证明映射 $i \mapsto \mathrm{flip}(x, i)$ 在方向子集 $\{i \mid \mathrm{flip}(x, i) \in C\}$ 与邻点交集 $\mathrm{neighbors}(x) \cap C$ 之间建立双射。第 (2)、(3) 款在 `partial_shell_outside_card` 与 `partial_shell_image_card` 中分析从 $c$ 先翻一个动爻 $i \in S$ 再翻任意一爻 $j \in \mathrm{Fin}\;n$ 的二步路径 $c \oplus e_i \oplus e_j$：当 $j = i$ 时（共 $|S|$ 条回退路径）全部汇集回中心本卦 $c$，故中心 $c$ 处的模 $2$ 系数为 $|S| \bmod 2$；当 $j \in S$ 且 $j \neq i$ 时（两个皆为动爻），每个二爻变目标卦 $c \oplus e_i \oplus e_j$ 恰好被 $(i, j)$ 与 $(j, i)$ 两条路径各到达一次，在 $\mathbb{F}_2 = \mathrm{ZMod}\;2$ 下 $1 + 1 = 0$ 完全干涉相消；当 $j \notin S$ 时（一个动爻 $i \in S$、一个静爻 $j \in S^c$），每个目标卦 $c \oplus e_i \oplus e_j$ 仅有唯一一条来自 $S$ 的到达路径（系数为 $1 \in \mathrm{ZMod}\;2$），故中心外恰好留下 $|S| \cdot (n - |S|)$ 个非零顶点。第 (4) 款在 `exact_matching_directions` 中：正向利用沿方向 $i$ 翻转改变除第 $i$ 爻外其余坐标的二部图子立方体结构，通过对偶奇校验和作模 $2$ 同余证明每个方向的匹配边数必为偶数；反向当所有 $d(i)$ 均为偶数时，将超立方体分解为 $2$-维四元环面片并在每个四元片上按偶数配额显式指派水平或垂直匹配方向。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`（第 (2)、(3) 款）揭示了一个极为精妙的 $\mathbb{F}_2$ 干涉效应：在六十四卦超立方体 $Q_6$ 上，如果我们从本卦 $c$ 出发激活 $|S| = s$ 个动爻的一阶邻壳，再向前推演一步单爻邻接，那么由两个动爻共同张成的 $\binom{s}{2}$ 个二爻变卦会因为 $(i \to j)$ 与 $(j \to i)$ 两条对称路径的偶次重合而在 $\mathbb{F}_2$ 上全部归零，唯有“一动一静”交叉耦合产生的 $s(6-s)$ 个二爻变卦保持奇数次非零响应！

第 (1) 款计的是一个卦向某片卦域伸出的方向数。反过来问整片卦域：任取一组卦 $W$（比如占者关心的某类卦），它与其余的卦之间至少隔着多少条单爻变边？下面的边扩张定理给出一个与 $W$ 的形状无关的下界：至少等于 $W$ 与其补集中较小一方的卦数。

::: {#thm-xuan-ch02-s01-hypercube-edge-expansion .theorem lean="D5/S3/Combinatorics/Graph/Hypercube/EdgeExpansion.edge_expansion" title="布尔超立方体的边扩张下界"}
设 $\mathrm{Vertex}(n)$ 为按坐标递归构造的 $n$ 维布尔立方体顶点集（$\mathrm{Vertex}(0)$ 为单点，$\mathrm{Vertex}(n+1) = \mathrm{Bool} \times \mathrm{Vertex}(n)$，共 $2^n$ 个顶点），两顶点相邻当且仅当它们恰有一个坐标不同。对任意顶点子集 $W \subseteq \mathrm{Vertex}(n)$，记 $\partial W$ 为满足“$x$ 与 $y$ 相邻、$x \in W$、$y \notin W$”的有序顶点对 $(x, y)$ 之集，则

$$
\min\bigl(|W|,\; 2^n - |W|\bigr) \;\le\; |\partial W|.
$$
:::

::: proof
按第一个坐标把立方体切成两个 $n-1$ 维半立方体，$W$ 相应分成两片 $W_0, W_1$。$W$ 的边界边分成三部分：$W_0$ 在下半立方体内的边界边、$W_1$ 在上半立方体内的边界边，以及连接两半的匹配边中恰好一端在 $W$ 内的那些，后者条数等于 $|W_0 \,\Delta\, W_1|$。对两半分别使用归纳假设，再用一个关于两个有限集对称差的匹配不等式把三部分合并，即得 $n$ 维情形的下界。完整证明由 Lean 内核检查。
:::

在六十四卦 $Q_6$ 上，下界可以取到等号：取 $W$ 为初爻为阳的 $32$ 卦，每一卦只有翻初爻这一条边离开 $W$，故 $|\partial W| = 32 = \min(32, 32)$。单取乾卦一卦时，$|\partial W| = 6$，远大于下界 $1$（`NUM`）。

---

## 2.1.4 乾宫八卦格雷码游走、世应距离与局部开壳层手工算例

下面我们在六十四卦超立方体 $Q_6 = \mathbb{F}_2^6$ 上，对帕斯卡变爻壳层、京房乾宫八卦的变爻轨迹与世应距离，以及局部开壳层公式 $|S|(6-|S|) + (|S|\bmod 2)$ 进行完整手算核验。

::: {#ex-xuan-ch02-s01-qian-palace-shiying-walk-and-partial-shells .example title="六维超立方 Q₆ 的 192 条变爻边、京房乾宫八卦世应轨迹与局部开壳层奇偶相消核验（NUM）"}
我们在六维布尔超立方体 $Q_6 = \mathbb{F}_2^6$ 上依次执行以下三项显式组合计算：

1. **$Q_6$ 的度数、边数与六阶帕斯卡汉明壳层**：
   由定理 `[@thm-xuan-ch02-s01-hypercube-regularity-edges-and-support-flip]`，$Q_6$ 有 $2^6 = 64$ 个顶点，每个卦象度数为 $\deg(v) = 6$，总单爻变边数为 $\#E(Q_6) = 6 \times 2^5 = 192$。以坤卦 $000000$（邵雍二进制值 $0$）为原点，按阳爻个数（汉明权重 $k \in \{0,\dots,6\}$）分层，各壳层卦数为 $\binom{6}{k} = (1, 6, 15, 20, 15, 6, 1)$（一般地，冻结声明 [`weight_class_card`](lean:D5/S3/Quantum/Measurement/DetectorSensorDickeOptimality.weight_class_card) 证明 $\{0,1\}^n$ 中汉明权重恰为 $k$ 的向量共 $\binom{n}{k}$ 个，此处取 $n = 6$），其中偶权重卦有 $\binom{6}{0}+\binom{6}{2}+\binom{6}{4}+\binom{6}{6} = 1+15+15+1 = 32$ 卦，奇权重卦有 $\binom{6}{1}+\binom{6}{3}+\binom{6}{5} = 6+20+6 = 32$ 卦。由定理 `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`（第 (4) 款），若要将这 $32$ 个偶卦与 $32$ 个奇卦按 $6$ 个爻位方向作均衡配对，由于 $32 = 6 + 6 + 5 + 5 + 5 + 5$ 不可能写成 $6$ 个相等整数之和，任何合法的方向配额 $(d_1,\dots,d_6)$ 必须全为偶数，例如 $(6, 6, 6, 6, 4, 4)$（和为 $32$，每项皆偶 ✓），而含奇数的配额如 $(6, 6, 5, 5, 5, 5)$ 则在代数上绝无完美匹配解！

2. **京房“乾宫八卦”的超立方体游走、先天二进制值与世应距离全表**：
   从八纯卦之首**乾为天** $x^{(0)} = 111111$ 出发，沿京房八宫规则依次生成乾宫八卦，我们逐卦计算其二进制位串 $x_1 x_2 x_3 x_4 x_5 x_6$、邵雍先天整数值 $\sum_{i=1}^6 x_i 2^{6-i}$、距本宫乾卦的汉明距离 $d_H(x^{(0)}, x^{(t)})$、世爻与应爻位置 $(i_{\text{世}}, i_{\text{应}})$、世应极性距离 $d_{\text{世应}} = x_{i_{\text{世}}}\oplus x_{i_{\text{应}}}$，以及上下卦错位距离 $d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$：

| 宫内次序 $t$ | 卦名（下卦/上卦） | 六爻位串 $x_1 x_2 x_3\, x_4 x_5 x_6$ | 先天二进制值 | 单步翻转掩码 | 距乾卦 $d_H(x^{(0)},x^{(t)})$ | 世爻 / 应爻 $(i_{\text{世}}, i_{\text{应}})$ | 世应极性 $x_{\text{世}}\oplus x_{\text{应}}$ | 上下卦距离 $d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **$0$（本宫）** | **乾为天**（乾下乾上） | $111\,111$ | $63$ | — | $0$ | 上爻 $6$ / 三爻 $3$ | $1\oplus 1 = \mathbf{0}$（敌应） | $0$（八纯卦） |
| **$1$（一世）** | **天风姤**（巽下乾上） | $011\,111$ | $31$ | $\oplus e_1$（翻初爻） | $1$ | 初爻 $1$ / 四爻 $4$ | $0\oplus 1 = \mathbf{1}$（相应） | $1$ |
| **$2$（二世）** | **天山遁**（艮下乾上） | $001\,111$ | $15$ | $\oplus e_2$（翻二爻） | $2$ | 二爻 $2$ / 五爻 $5$ | $0\oplus 1 = \mathbf{1}$（相应） | $2$ |
| **$3$（三世）** | **天地否**（坤下乾上） | $000\,111$ | $7$ | $\oplus e_3$（翻三爻） | $3$ | 三爻 $3$ / 上爻 $6$ | $0\oplus 1 = \mathbf{1}$（相应） | $3$（天地相错） |
| **$4$（四世）** | **风地观**（坤下巽上） | $000\,011$ | $3$ | $\oplus e_4$（翻四爻） | $4$ | 四爻 $4$ / 初爻 $1$ | $0\oplus 0 = \mathbf{0}$（敌应） | $2$ |
| **$5$（五世）** | **山地剥**（坤下艮上） | $000\,001$ | $1$ | $\oplus e_5$（翻五爻） | $5$ | 五爻 $5$ / 二爻 $2$ | $0\oplus 0 = \mathbf{0}$（敌应） | $1$ |
| **$6$（游魂）** | **火地晋**（坤下离上） | $000\,101$ | $5$ | $\oplus e_4$（回翻四爻） | $4$ | 四爻 $4$ / 初爻 $1$ | $1\oplus 0 = \mathbf{1}$（相应） | $2$ |
| **$7$（归魂）** | **火天大有**（乾下离上） | $111\,101$ | $61$ | $\oplus(e_1\oplus e_2\oplus e_3)$ | $1$ | 三爻 $3$ / 上爻 $6$ | $1\oplus 1 = \mathbf{0}$（敌应） | $1$ |

表中清晰可见：一世至三世翻动下卦三爻，使下卦与上卦始终在世爻位异号（世应极性距离恒为 $1$，“阴阳正应”）；四世至五世继续翻动上卦第四、五爻，使世爻与下卦已翻过的初、二爻再度同为阴爻（世应极性距离变为 $0$，“同性无应”）；至第六步游魂卦回翻第四爻，世爻（四爻阳）与应爻（初爻阴）重获阴阳正应（$1\oplus 0 = 1$）；第七步归魂卦将下卦整体翻回本宫乾卦，距本卦汉明距离从 $4$ 一步收敛回 $1$！

3. **局部开壳层二元邻接像公式 $|S|(6-|S|) + (|S|\bmod 2)$ 的全范围核验**：
   在 $Q_6$（$n=6$）上，令动爻集合 $S \subseteq \{1,\dots,6\}$ 的大小 $|S| = s$ 从 $0$ 取到 $6$，按定理 `[@thm-xuan-ch02-s01-boundary-directions-and-partial-shell-adjacency]`（第 (2)、(3) 款）逐项计算并列成完整对照表：
   - 当 $s = 1$（单动爻）：中心外非零卦数 $1 \times 5 = 5$，中心回流 $1 \bmod 2 = 1$，总非零支撑 $5 + 1 = 6$ 卦；
   - 当 $s = 2$（双动爻）：中心外非零卦数 $2 \times 4 = 8$，中心回流 $2 \bmod 2 = 0$（两条回退路径模 $2$ 相消），总非零支撑 $8 + 0 = 8$ 卦；
   - 当 $s = 3$（三动爻，如下卦三爻 $S=\{1,2,3\}$）：中心外非零卦数 $3 \times 3 = 9$（恰为下卦翻一爻且上卦翻一爻的 $9$ 个卦，而仅在下卦内部翻两爻的 $\binom{3}{2}=3$ 个卦全部偶数次相消！），中心回流 $3 \bmod 2 = 1$，总非零支撑 $9 + 1 = 10$ 卦（达到全范围峰值）；
   - 当 $s = 4$（四动爻）：中心外非零卦数 $4 \times 2 = 8$，中心回流 $4 \bmod 2 = 0$，总非零支撑 $8 + 0 = 8$ 卦；
   - 当 $s = 5$（五动爻）：中心外非零卦数 $5 \times 1 = 5$，中心回流 $5 \bmod 2 = 1$，总非零支撑 $5 + 1 = 6$ 卦；
   - 当 $s = 6$（全六爻开放）：中心外非零卦数 $6 \times 0 = 0$（所有 $\binom{6}{2}=15$ 个二爻变卦在 $\mathbb{F}_2$ 下全部被 $2$ 条路径偶数次抵消！），中心回流 $6 \bmod 2 = 0$，总非零支撑恒为 $0$！

| 动爻个数 $s = |S|$ | $s=0$ | $s=1$ | $s=2$ | $s=3$（上下三分峰值） | $s=4$ | $s=5$ | $s=6$（全壳干涉相消） |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **中心外非零卦数 $s(6-s)$** | $0$ | $5$ | $8$ | **$9$** | $8$ | $5$ | $0$ |
| **中心回流奇偶 $s \bmod 2$** | $0$ | $1$ | $0$ | **$1$** | $0$ | $1$ | $0$ |
| **总非零支撑卦数** | **$0$** | **$6$** | **$8$** | **$10$** | **$8$** | **$6$** | **$0$** |

核验完毕：当且仅当动爻数恰为六爻之半（$s = 3$，对应三画内卦或三画外卦）时，局部开壳层的二步模 $2$ 波及范围达到全局最大值 $10$ 卦。
:::

::: {#rem-xuan-ch02-s01-shaoyong-bouvet-leibniz-and-jingfang .remark title="思想史与数学史评注：从邵雍先天图、白晋—莱布尼茨通信到超立方体编码几何"}
邵雍在《皇极经世》中创立的先天六十四卦次序与方圆图，以及白晋与莱布尼茨在 1701–1703 年间的著名通信，常被大众读物简化为“中国古人发明了二进制记数法”。然而，通过本节的形式化定理，我们能够看到一个更为深邃的数学全貌：

1. **邵雍先天序是字典序全序，京房八宫序是局部格雷码（Gray Code）与陪集游走**：邵雍先天图展示的是 $\mathbb{F}_2^6$ 与整数区间 $\{0, 1, \dots, 63\}$ 之间的位值制字典序双射；而早于邵雍一千余年的西汉京房八宫卦变，则是在超立方体图 $Q_6$ 的 $192$ 条边上沿着单爻翻转邻接边（`flip_adj`）穿行的哈密顿式局部游走。
2. **世应三爻相隔的编码几何意义**：在六画重卦 $x = (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \mathbb{F}_2^3 \times \mathbb{F}_2^3$ 中，京房规定世爻与应爻恒相隔三位（$|i_{\text{世}} - i_{\text{应}}| = 3$），实质上是将六维超立方体分解为两个三维子立方体的笛卡尔积，并在同一局部坐标轴 $r \in \{1, 2, 3\}$ 上比对内卦状态 $\alpha_r$ 与外卦状态 $\beta_r$ 的异或耦合 $\alpha_r \oplus \beta_r$。这一内禀的乘积超立方结构，为下一节研究错卦、综卦、克莱因四元群与交互卦提供了完备的几何舞台。
:::
