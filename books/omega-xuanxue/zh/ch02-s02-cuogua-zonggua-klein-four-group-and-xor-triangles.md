# 2.2 错卦、综卦、交互卦与三元异或三角形的三周期可逆演化

通行本《周易》六十四卦的排列次序（即后世所称“文王六十四卦序”，由《序卦传》阐发其义理脉络，由《杂卦传》总结其成对特质：“乾刚坤柔，比乐师忧……”）蕴含着一套极为严整的组合配对律——唐代孔颖达《周易正义》称之为**“二二相耦，非覆即变”**，明代易学家来知德在《周易集注》中则将其系统概括为**“错”**（阴阳爻全变，古称旁通）与**“综”**（卦体上下倒置，古称反卦或覆卦）。在通行本三十二对卦中，凡上下翻转后异于自身的 $56$ 个非回文卦，一律按综卦配为 $28$ 对（如屯与蒙、需与讼、泰与否）；凡上下翻转后仍与自身重合的 $8$ 个回文对称卦（乾、坤、颐、大过、坎、离、中孚、小过），则一律改按错卦配为 $4$ 对，合计 $56 + 8 = 64$ 卦、$28 + 4 = 32$ 对。

与此同时，《系辞下传》提出“杂物撰德，辩是与非，则非其中爻不备”，汉代京房、郑玄与虞翻据此发展出**“互体（互卦／交互卦）”**之学：除去一卦的初爻与上爻，以二、三、四爻为下互卦，以三、四、五爻为上互卦，组合成一个新的六画重卦。如果说错卦与综卦生成了保持六维超立方体 $Q_6 = \mathbb{F}_2^6$ 度量的刚体对称群，那么交互卦与逐层相邻异或（adjacent XOR）则构成了两类截然不同的内部代数动力学：前者是维数逐级坍缩（$64 \to 16 \to 4$）的幂零加权投影，后者则是周期严格等于 $3$（$R^3 = \mathrm{id}$）的离散异或三角形可逆旋转。

本节结合 `BalancedCriticalSpectrum`、`BalancedCubeGirth`、`BinaryCubeSwapConjugation`、`EightCubeBits`、`ReversibleSideMap` 与 `ValueOne` 六个形式化模块，严格建立错综克莱因四元群 $V_4 \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ 的轨道分类、交互卦的 $\mathbb{F}_2$-线性核与四卦吸引集（手算），以及六爻异或差分三角形的三周期可逆演化。

---

## 2.2.1 错综克莱因四元群、非覆即变对合、交互卦投影与异或三角形的形式化定义

为了在 $\mathbb{F}_2^6$ 上统一分析坐标翻转交换律、掩码异或平移、错综配对群、互卦线性算子与异或三角形旋转，我们首先建立形式化定义。

::: {#def-xuan-ch02-s02-klein-four-action-and-nuclear-contraction .definition title="掩码异或平移、错综克莱因四元群 V₄、非覆即变配对、交互卦算子与异或三角形旋转"}
在布尔超立方体 $Q_n = (\mathrm{Fin}\;n \to \mathrm{Bool}) \cong \mathbb{F}_2^n$（特别是 $n=6$ 的六十四卦空间 $\mathbb{F}_2^6$）及有限布尔列表 $\mathrm{List}\;\mathrm{Bool}$ 上，我们定义以下五组代数对象：

1. **掩码异或平移与坐标翻转（`translate`、`flip` 与 `toggle`）**：对任意掩码向量 $t \in Q_n$，掩码异或平移算子定义为 $\mathrm{translate}(t)(x) := t \oplus x$（按位布尔异或 `bxor`）；对坐标 $i \in \mathrm{Fin}\;n$，单爻翻转记为 $\mathrm{flip}(x, i)$（在八维具体比特模块 `EightCubeBits` 中记为 $\mathrm{toggle}(x, i)$，其权重奇偶校验读数记为 $\mathrm{parity}(x) \in \mathrm{ZMod}\;2$）。
2. **错卦算子 $C$、综卦算子 $Z$ 与克莱因四元群 $V_4$**：在 $\mathbb{F}_2^6$ 上，全爻取反**错卦算子**为 $C(x) := \mathrm{translate}(\mathbf{1})(x) = x \oplus (1,1,1,1,1,1)$；首尾倒置**综卦算子**为 $Z(x_1,x_2,x_3,x_4,x_5,x_6) := (x_6,x_5,x_4,x_3,x_2,x_1)$；错综复合算子为 $(CZ)(x) = (x_6\oplus 1, \dots, x_1\oplus 1)$。由于 $C^2 = Z^2 = \mathrm{id}$ 且 $CZ = ZC$，四元集合
   $$
   V_4 := \{\mathrm{id},\; C,\; Z,\; CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2
   $$
   构成作用在 $\mathbb{F}_2^6$ 上的**错综克莱因四元群（Klein Four-Group）**。
3. **通行本“非覆即变”无不动点配对对合 $K$**：定义文王卦序配对算子 $K : \mathbb{F}_2^6 \to \mathbb{F}_2^6$ 为分段变换：
   $$
   K(x) := \begin{cases} Z(x), & \text{若 } Z(x) \neq x \quad (\text{非回文卦，共 } 56 \text{ 卦，按综配对}), \\ C(x), & \text{若 } Z(x) = x \quad (\text{回文对称卦，共 } 8 \text{ 卦，按错配对}). \end{cases}
   $$
4. **交互卦（互卦）$\mathbb{F}_2$-线性投影算子 $H$**：定义 $H : \mathbb{F}_2^6 \to \mathbb{F}_2^6$ 为提取中四爻重叠拼合的线性算子：
   $$
   H(x_1, x_2, x_3, x_4, x_5, x_6) := (x_2, x_3, x_4, x_3, x_4, x_5).
   $$
5. **异或差分三角形右边缘算子 $R$ 与重心旋转 $\mathrm{turn}_n$**：对布尔序列 $w = [b_0, \dots, b_{L-1}] \in \mathrm{List}\;\mathrm{Bool}$，记第 $d$ 层第 $j$ 列格点为 $\mathrm{cell}(w, d, j)$（满足递推 $\mathrm{cell}(w, d+1, j) = \mathrm{cell}(w, d, j) \oplus \mathrm{cell}(w, d, j+1)$），右边缘映射 $R(w) = \mathrm{rightEdge}(w)$ 读取斜边 $[\mathrm{cell}(w, 0, L-1),\, \mathrm{cell}(w, 1, L-2),\, \dots,\, \mathrm{cell}(w, L-1, 0)]$。
:::

---

## 2.2.2 坐标翻转对合交换律、掩码异或平移对合律与奇偶翻转定理

为什么在六维超立方体 $\mathbb{F}_2^6$ 上，无论按怎样的先后次序翻转多个爻位，最终得到的之卦都与翻爻次序无关？为什么错卦算子 $C(x) = x \oplus \mathbf{1}$ 以及京房八宫中的任意复合变爻掩码平移 $\mathrm{translate}(t)$ 都必然是二阶对合？以下形式化定理给出了基础算子层的严格保证。

::: {#thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution .theorem lean="D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCriticalSpectrum.flip_flip D5/S3/Combinatorics/Graph/HypercubeCritical/BalancedCubeGirth.flip_comm D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/BinaryCubeSwapConjugation.translate_involutive D5/S3/Combinatorics/Graph/HypercubeCritical/CoordinateHalves/EightCubeBits.toggle_parity" title="单爻翻转二阶对合律、不同爻位翻转交换律、掩码异或平移对合律与单步奇偶反转定理"}
在形式化模块 `BalancedCriticalSpectrum`、`BalancedCubeGirth`、`BinaryCubeSwapConjugation` 与 `EightCubeBits` 中，布尔超立方体上的变爻算子满足以下四条定理：

1. **单爻连续翻转两次的二阶对合还原律（`flip_flip`）**：对任意维度 $n$、任意顶点 $x \in Q_n$ 及任意爻位 $i \in \mathrm{Fin}\;n$，对同一第 $i$ 爻连续翻转两次必精确还原原卦 $x$：
   $$
   \forall x \in Q_n,\; \forall i \in \mathrm{Fin}\;n, \qquad \mathrm{flip}\bigl(\mathrm{flip}(x, i),\, i\bigr) = x.
   $$
2. **任意两爻翻转算子的交换律（`flip_comm`）**：对任意顶点 $x \in Q_n$ 及任意两个爻位指标 $i, j \in \mathrm{Fin}\;n$，先翻第 $i$ 爻再翻第 $j$ 爻，与先翻第 $j$ 爻再翻第 $i$ 爻所得的之卦恒完全相同：
   $$
   \forall x \in Q_n,\; \forall i, j \in \mathrm{Fin}\;n, \qquad \mathrm{flip}\bigl(\mathrm{flip}(x, i),\, j\bigr) = \mathrm{flip}\bigl(\mathrm{flip}(x, j),\, i\bigr).
   $$
3. **任意变爻掩码异或平移的全局对合律（`translate_involutive`）**：对任意固定的变爻掩码 $t \in Q_n$（特例包括全 $1$ 错卦掩码 $t = \mathbf{1}$ 与京房归魂下卦掩码 $t = (1,1,1,0,0,0)$），按位异或平移算子 $\mathrm{translate}(t)(x) = t \oplus x$ 恒为 $Q_n$ 上的二阶对合：
   $$
   \forall t \in Q_n, \qquad \mathrm{Function.Involutive}\bigl(\mathrm{translate}(t)\bigr) \qquad \bigl(\forall x \in Q_n,\; t \oplus (t \oplus x) = x\bigr).
   $$
4. **单步坐标翻转的汉明奇偶类反转律（`toggle_parity`）**：在具体比特超立方体空间上，任意单爻翻转 $\mathrm{toggle}(x, i)$ 必然将顶点的模 $2$ 汉明奇偶校验值 $\mathrm{parity}(x) \in \mathrm{ZMod}\;2$ 加上 $1$（即在偶权重卦与奇权重卦之间发生二分图跨部跃迁）：
   $$
   \forall x,\; \forall i, \qquad \mathrm{parity}\bigl(\mathrm{toggle}(x, i)\bigr) = 1 + \mathrm{parity}(x).
   $$
:::

::: proof
第 (1) 款在 `flip_flip` 中对坐标 $k \in \mathrm{Fin}\;n$ 作函数外延性展开：当 $k = i$ 时两次布尔取反 $!(!x(i)) = x(i)$ 抵消；当 $k \neq i$ 时坐标未被触动。第 (2) 款在 `flip_comm` 中按 $k = i$、$k = j$ 与 $k \notin \{i, j\}$ 逐位比较，无论 $i = j$ 或 $i \neq j$ 两边在每一爻上的布尔值均严格相等。第 (3) 款在 `translate_involutive` 中对每一坐标应用布尔异或结合律与自反消去律 $\mathrm{bxor}(t_k, \mathrm{bxor}(t_k, x_k)) = \mathrm{bxor}(\mathrm{bxor}(t_k, t_k), x_k) = \mathrm{bxor}(\mathrm{false}, x_k) = x_k$。第 (4) 款在 `toggle_parity` 中将单比特翻转分解为支撑集指示量在 $\mathrm{ZMod}\;2$ 上的单点增量 $+1$，证得总校验和恰好偏移 $1 \pmod 2$。完整证明由 Lean 内核检查。
:::

由定理 `[@thm-xuan-ch02-s02-coordinate-flip-commutation-and-xor-translation-involution]` 的第 (1)–(3) 款可知，$n$ 个基本单爻翻转算子 $\{\mathrm{flip}(\cdot, i)\}_{i=1}^n$ 两两交换且平方皆为恒等映射，它们生成的阿贝尔变换群恰与平移群 $(\mathbb{F}_2^n, \oplus)$ 同构。而在 $n = 6$ 时，错卦 $C = \mathrm{translate}(\mathbf{1})$ 与坐标逆序综卦 $Z$ 也满足 $C Z = Z C$（因为先将每一爻取反再倒置次序，与先倒置次序再将每一爻取反逐位恒等），从而严密确立了克莱因四元群 $V_4 = \{\mathrm{id}, C, Z, CZ\} \cong \mathbb{Z}_2 \times \mathbb{Z}_2$ 的群作用结构。

::: {.viz src="hexagram-cube" preset="pairs" height="500"}
方图上的“非覆即变”。行是下卦、列是上卦，品红圈是 $8$ 个回文卦（$Z(x) = x$），橙色圈是 $8$ 个反回文卦（$Z(x) = C(x)$）。倒过来不同的 $56$ 卦按综配成 $28$ 对（青线），回文卦按错配成 $4$ 对（品红线），共 $32$ 对。图为作用一次之后：每枚筹码都停在配对的另一端，再作用一次就回到原处，$K^2 = \mathrm{id}$，且没有不动点。
:::

---

## 2.2.3 异或差分三角形的三周期可逆旋转与二的幂次顶点数论判据

当我们将六画卦 $w = [x_1, x_2, x_3, x_4, x_5, x_6] \in \mathrm{List}\;\mathrm{Bool}$ 视为一维晶格上的初态，并在每一时间步用相邻两爻的异或 $x_j \oplus x_{j+1}$ 更新状态时，历经 $5$ 步差分后收缩至单一顶点，形成一座包含 $6 + 5 + 4 + 3 + 2 + 1 = 21$ 个布尔格点的**六层异或差分三角形**。读取其右侧斜边 $R(w) = \mathrm{rightEdge}(w)$ 为什么不会像交互卦 $H$ 那样丢失首尾信息，反而构成严格周期为 $3$ 的可逆变换？

::: {#thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex .theorem lean="D5/S3/Combinatorics/XorTriangle/ReversibleSideMap.rightEdge_cube D5/S3/Combinatorics/XorTriangle/ValueOne.result" title="布尔异或三角形右边缘映射三阶可逆定理与二的幂次单位读数充要判据"}
在形式化模块 `ReversibleSideMap` 与 `ValueOne` 中，异或差分三角形右边缘算子 $R = \mathrm{rightEdge}$ 满足以下两条核心定理：

1. **任意位宽布尔序列的异或右边缘三周期可逆律（`rightEdge_cube`）**：对任意长度的有限布尔列表 $w \in \mathrm{List}\;\mathrm{Bool}$（特别涵盖长度 $L = 3$ 的八卦与长度 $L = 6$ 的六十四卦），连续作用三次右边缘映射必恒等恢复原序列：
   $$
   \forall w \in \mathrm{List}\;\mathrm{Bool}, \qquad \mathrm{rightEdge}\bigl(\mathrm{rightEdge}\bigl(\mathrm{rightEdge}\;w\bigr)\bigr) = w.
   $$
   因此在六十四卦空间 $\mathbb{F}_2^6$ 上，$R$ 是满足 $R^3 = \mathrm{id}$ 的可逆 $\mathbb{F}_2$-线性自同构，其所有轨道的长度只能是 $1$（不动卦）或 $3$（三元循环卦）。
2. **正整数二进制异或右边缘解码值为 $1$ 的二的幂次判据（`ValueOne.result`）**：对任意正整数 $n \ge 1$，取其无前导零填充的最高位优先二进制位串 $\mathrm{sourceRow}(n)$，其右边缘映射的二进制解码值 $a(n) = \mathrm{decode}(\mathrm{rightEdge}(\mathrm{sourceRow}\;n))$ 等于 $1$，当且仅当 $n$ 是 $2$ 的自然数次幂：
   $$
   \forall n \ge 1, \qquad a(n) = 1 \;\Longleftrightarrow\; \exists k \in \mathbb{N},\; n = 2^k.
   $$
:::

::: proof
第 (1) 款在 `rightEdge_cube` 中：将长度为 $n+1$ 的顶行列表嵌入函数 $f : \mathbb{N} \to \mathrm{Bool}$，利用帕斯卡二项式系数模 $2$ 的卢卡斯对称性与归纳法，证明在重心坐标 $a + b + c = n$ 下，旋转算子 $\mathrm{turn}_n(f)(j) := \mathrm{cell}(f, j, n-j)$ 满足三角轮换恒等式 $\mathrm{cell}(\mathrm{turn}_n(f), a, b) = \mathrm{cell}(f, b, c)$。由此推得三次旋转 $\mathrm{turn}_n^3(f)$ 在 $a = 0, b = j, c = n-j$ 处恒满足 $\mathrm{turn}_n^3(f)(j) = \mathrm{cell}(f, 0, j) = f(j)$，并且 `rightEdge` 严格保持列表长度不变，故 $R(R(R(w))) = w$。第 (2) 款在 `ValueOne.result` 中：一方面对 $n = 2^k$，其位串为长度为 $k+1$ 的 $[1, 0, \dots, 0]$，在异或三角形中左斜边全为 $1$、内部与右斜边除顶点外全为 $0$，故右边缘为 $[0, \dots, 0, 1]$，二进制解码值恰为 $1$；另一方面利用定长边缘映射在同长度位串上的单射性，排除一切非 $2^k$ 的正整数。完整证明由 Lean 内核检查。
:::

---

## 2.2.4 克莱因四元群 $56+8=64$ 轨道普查、交互卦四吸引子与六爻异或三角形手工算例

下面我们在六十四卦空间 $\mathbb{F}_2^6$ 上，对克莱因四元群 $V_4$ 与文王卦序的 $56 + 8 = 64$ 配对分类、交互卦 $H$ 的秩坍缩以及地天泰卦的六层异或三角形三周期循环执行完整手算核验。

::: {#ex-xuan-ch02-s02-klein-four-orbit-census-and-six-line-xor-triangle .example title="六十四卦 V₄ 轨道分类（56 + 8 = 64）、交互卦 64 → 16 → 4 坍缩与泰卦六层异或三角形 R³ = id 核验（NUM）"}
在六十四卦超立方体 $\mathbb{F}_2^6$ 上，我们逐一执行错综轨道普查、交互卦线性核收缩与异或三角形三转回归的有限算术核验：

1. **克莱因四元群 $V_4 = \{\mathrm{id}, C, Z, CZ\}$ 的轨道分解与文王卦序 $56 + 8 = 64$（$28 + 4 = 32$ 对）精确普查**：
   在 $\mathbb{F}_2^6$ 上，由于错卦 $C(x) = x \oplus \mathbf{1}$ 无不动点（$C(x) \neq x$），任一卦 $x$ 在 $V_4$ 下的稳定子群 $\mathrm{Stab}_{V_4}(x)$ 只能是以下三种情形之一：
   - **回文对称卦（$Z(x) = x$，稳定子群 $\{\mathrm{id}, Z\}$）**：要求 $x_1 = x_6,\, x_2 = x_5,\, x_3 = x_4$，自由度为 $3$，故恰有 $2^3 = 8$ 卦（乾 $111111$、坤 $000000$、颐 $100001$、大过 $011110$、坎 $010010$、离 $101101$、中孚 $110011$、小过 $001100$）。在这 $8$ 卦上综卦退化为恒等，文王配对对合 $K(x) = C(x)$ 将它们按**错卦**配成 $8 / 2 = 4$ 对（每个 $V_4$-轨道大小为 $2$）。
   - **反回文交错卦（$Z(x) = C(x)$，即 $CZ(x) = x$，稳定子群 $\{\mathrm{id}, CZ\}$）**：要求 $x_6 = x_1\oplus 1,\, x_5 = x_2\oplus 1,\, x_4 = x_3\oplus 1$，自由度同样为 $3$，故也恰有 $2^3 = 8$ 卦（泰 $111000$、否 $000111$、随 $100110$、蛊 $011001$、渐 $001011$、归妹 $110100$、既济 $101010$、未济 $010101$）。这 $8$ 卦的综卦同时也是其错卦，配成 $8 / 2 = 4$ 对（每个 $V_4$-轨道大小为 $2$）。
   - **一般非对称卦（$Z(x) \neq x$ 且 $Z(x) \neq C(x)$，稳定子群 $\{\mathrm{id}\}$）**：共有 $64 - 8 - 8 = 48$ 卦，分为 $48 / 4 = 12$ 个大小为 $4$ 的自由 $V_4$-轨道 $\{x, Z(x), C(x), CZ(x)\}$，文王卦序将每个四元轨道拆为两对**综卦** $\{x, Z(x)\}$ 与 $\{C(x), CZ(x)\}$（共 $24$ 对）。
   汇总得：非回文卦共 $8 + 48 = 56$ 卦（按综配为 $4 + 24 = 28$ 对），回文卦共 $8$ 卦（按错配为 $4$ 对），总计 $56 + 8 = 64$ 卦、$28 + 4 = 32$ 对（$V_4$-轨道总数为 $4 + 4 + 12 = 20$ 条轨道，满足 $4\times 2 + 4\times 2 + 12\times 4 = 64$）。

2. **交互卦（互卦）算子 $H$ 的核空间与 $64 \xrightarrow{H} 16 \xrightarrow{H} 4$ 吸引子收敛**：
   对线性算子 $H(x_1,x_2,x_3,x_4,x_5,x_6) = (x_2,x_3,x_4,x_3,x_4,x_5)$：
   - 核空间 $\ker H = \{x \in \mathbb{F}_2^6 \mid x_2=x_3=x_4=x_5=0\} = \mathrm{span}_{\mathbb{F}_2}\{e_1, e_6\}$，维数为 $2$（故每个像点恰有 $2^2 = 4$ 个原像卦，凡初爻与上爻不同而中四爻相同的 $4$ 卦共一互卦），一次互卦像集大小 $|\mathrm{Im}(H)| = 2^{6-2} = 16$（传统易学称“十六互卦”）；
   - 二次互卦 $H^2(x) = H(x_2,x_3,x_4,x_3,x_4,x_5) = (x_3,x_4,x_3,x_4,x_3,x_4)$，其像集完全由三、四两爻 $(x_3, x_4) \in \mathbb{F}_2^2$ 决定，大小坍缩为 $|\mathrm{Im}(H^2)| = 2^2 = 4$。再作用一次得 $H^3(x) = (x_4,x_3,x_4,x_3,x_4,x_3)$，即 $H$ 在这 $4$ 卦上交换三、四两爻，所以 $H^3 \neq H^2$ 而 $H^4 = H^2$。这 $4$ 卦构成吸引集，其中乾、坤是不动点，既济与未济互为 $2$-周期：
     - $(x_3,x_4) = (1,1) \implies 111111$（**乾为天**，含 $16$ 个原像卦）；
     - $(x_3,x_4) = (0,0) \implies 000000$（**坤为地**，含 $16$ 个原像卦）；
     - $(x_3,x_4) = (1,0) \implies 101010$（**水火既济**，含 $16$ 个原像卦）；
     - $(x_3,x_4) = (0,1) \implies 010101$（**火水未济**，含 $16$ 个原像卦）。
     注意《周易》六十四卦恰以**乾、坤**开篇，而以**既济、未济**收束全书，与二次互卦像集 $\mathrm{Im}(H^2)$ 的四卦吸引集分毫不差！

3. **六画卦“地天泰” $w = [1,1,1,0,0,0]$ 在异或差分三角形右边缘算子 $R$ 下的三周期循环手算**：
   取地天泰卦（乾下坤上）$w = [1, 1, 1, 0, 0, 0]$，逐层计算其 $6$ 层相邻异或差分三角形，并连续追踪三次右边缘映射 $w \xrightarrow{R} R(w) \xrightarrow{R} R^2(w) \xrightarrow{R} R^3(w)$：
   - **第一次作用（对泰卦 $w = [1,1,1,0,0,0]$ 构造异或三角形）**：
     第 $0$ 层 `[1,1,1,0,0,0]`（右端 $0$）$\to$ 第 $1$ 层 `[0,0,1,0,0]`（右端 $0$）$\to$ 第 $2$ 层 `[0,1,1,0]`（右端 $0$）$\to$ 第 $3$ 层 `[1,0,1]`（右端 $1$）$\to$ 第 $4$ 层 `[1,1]`（右端 $1$）$\to$ 第 $5$ 层顶点 `[0]`（右端 $0$）。
     自上而下读取右斜边，得一次右边缘像：$R(w) = [0, 0, 0, 1, 1, 0]$（坤下兑上，**泽地萃**）。
   - **第二次作用（对萃卦 $R(w) = [0,0,0,1,1,0]$ 构造异或三角形）**：
     第 $0$ 层 `[0,0,0,1,1,0]`（右端 $0$）$\to$ 第 $1$ 层 `[0,0,1,0,1]`（右端 $1$）$\to$ 第 $2$ 层 `[0,1,1,1]`（右端 $1$）$\to$ 第 $3$ 层 `[1,0,0]`（右端 $0$）$\to$ 第 $4$ 层 `[1,0]`（右端 $0$）$\to$ 第 $5$ 层顶点 `[1]`（右端 $1$）。
     自上而下读取右斜边，得二次右边缘像：$R^2(w) = [0, 1, 1, 0, 0, 1]$（巽下艮上，**山风蛊**）。
   - **第三次作用（对蛊卦 $R^2(w) = [0,1,1,0,0,1]$ 构造异或三角形）**：
     第 $0$ 层 `[0,1,1,0,0,1]`（右端 $1$）$\to$ 第 $1$ 层 `[1,0,1,0,1]`（右端 $1$）$\to$ 第 $2$ 层 `[1,1,1,1]`（右端 $1$）$\to$ 第 $3$ 层 `[0,0,0]`（右端 $0$）$\to$ 第 $4$ 层 `[0,0]`（右端 $0$）$\to$ 第 $5$ 层顶点 `[0]`（右端 $0$）。
     自上而下读取右斜边，得三次右边缘像：$R^3(w) = [1, 1, 1, 0, 0, 0] = w$（**地天泰** ✓）！

| 演化步数 | 六爻位串 $[x_1,x_2,x_3,x_4,x_5,x_6]$ | 对应卦名 | 异或三角形顶点值 $\mathrm{cell}(w,5,0)$ | 异或三角形左斜边 $[l_0,\dots,l_5]$ | 右斜边输出（下一态） |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **初态 $w$** | $[1, 1, 1, 0, 0, 0]$ | **地天泰** | $0$ | $[1, 0, 0, 1, 1, 0]$ | $[0, 0, 0, 1, 1, 0]$（萃） |
| **一转 $R(w)$** | $[0, 0, 0, 1, 1, 0]$ | **泽地萃** | $1$ | $[0, 0, 0, 1, 1, 1]$ | $[0, 1, 1, 0, 0, 1]$（蛊） |
| **二转 $R^2(w)$** | $[0, 1, 1, 0, 0, 1]$ | **山风蛊** | $0$ | $[0, 1, 1, 0, 0, 0]$ | $[1, 1, 1, 0, 0, 0]$（泰 ✓） |

核验完毕：泰（$[1,1,1,0,0,0]$）$\to$ 萃（$[0,0,0,1,1,0]$）$\to$ 蛊（$[0,1,1,0,0,1]$）$\to$ 泰（$[1,1,1,0,0,0]$）在六维超立方体 $\mathbb{F}_2^6$ 上形成一条精确的三周期可逆闭合轨道，完美印证了定理 `[@thm-xuan-ch02-s02-xor-triangle-period-three-and-power-of-two-apex]`（第 (1) 款）。
:::

::: {.viz src="hexagram-cube" preset="tai" height="500"}
例中泰卦的三转。泰 $111000$ 的六层异或三角形，右斜边（品红圈）自上而下读出 $000110$，是萃；时间轴把三角形转 $120^\circ$，右斜边成为新的顶行，转后的三角形正是萃的三角形。再转两次依次经过蛊 $011001$，回到泰：$R^3(w) = w$。图为转完三次的状态，右侧一列依次记下 $w, R(w), R^2(w), R^3(w)$。
:::

::: {#rem-xuan-ch02-s02-xugua-zagua-and-reversible-cellular-automata .remark title="易学哲学与组合动力学评注：来知德“错综互变”、首尾四母卦吸引子与可逆元胞自动机"}
将克莱因四元群 $V_4$、交互卦投影 $H$ 与异或三角形旋转 $R$ 并置，我们得以从现代代数动力学视角澄清传统易学中三个长期引人入胜的结构之谜：

1. **为什么通行本《周易》恰好有 $32$ 对“非覆即变”配对？** 因为综卦 $Z$ 是坐标置换对合，在 $\mathbb{F}_2^6$ 上有 $2^3 = 8$ 个回文不动点；而错卦 $C$ 是全 $1$ 掩码平移对合，在 $\mathbb{F}_2^6$ 上无任何不动点，且 $C$ 与 $Z$ 可交换，从而使 $C$ 将 $Z$ 的 $8$ 个不动点内部严格配为 $4$ 对。由此拼接而成的分段配对算子 $K$ 在全部 $64$ 卦上成为一个无不动点的二阶对合（$K^2 = \mathrm{id}$，$56 + 8 = 64$）。
2. **为什么《周易》始于乾坤、终于既济未济？** 交互卦算子 $H$ 剥离初上二爻、聚焦中四爻的动力学过程，在 $\mathbb{F}_2^6$ 上是一条两步秩收缩链 $\mathbb{F}_2^6 \xrightarrow{\text{秩 } 4} \mathrm{Im}(H) \xrightarrow{\text{秩 } 2} \mathrm{Im}(H^2)$（$H$ 并不幂零：$H^4 = H^2 \neq 0$）。二维像空间 $\mathrm{Im}(H^2)$ 的全部 $4$ 卦恰为**乾（$111111$）、坤（$000000$）、既济（$101010$）、未济（$010101$）**，其中乾、坤为 $H$ 的不动点，既济与未济在 $H$ 下互换。
3. **可逆边缘读数与不可逆内部投影的互补**：互卦 $H$ 舍弃首尾边界爻，导致信息不可逆耗散（$64 \to 16 \to 4$）；而异或差分三角形虽然每下一层都作局部相邻异或差分 $x_j \oplus x_{j+1}$（等同于线性元胞自动机演化），但只要沿三角形斜边完整收集全部 $6$ 层边界读数 $R(w)$，全部 $6$ 比特信息便分毫无损地保存在斜边之中，并在三次旋转后实现 $R^3 = \mathrm{id}$ 的可逆回归。至此，第一卷关于太极两仪对合逻辑与周易布尔超立方的形式化构建全部完成。
:::
