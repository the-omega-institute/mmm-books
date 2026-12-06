# 3.1 五行相生相克：五阶循环群、双生成元图与自同构共轭等价

在[第三章导论](ch03-eight-trigrams-and-sixty-four-hexagrams.md)中，我们指出古典五行学说并非经验化学分类，而是建立在五阶素数循环群 $\mathbb{Z}/5\mathbb{Z}$ 上的离散动力系统。从《尚书·洪范》“五行：一曰水，二曰火，三曰木，四曰金，五曰土”的五材功能列举，经战国邹衍“五德终始”的历史周期推演，到西汉董仲舒《春秋繁露·五行相生》与《五行相胜》确立“比相生而间相胜”的闭合反馈公理，木、火、土、金、水五相被锁入一张无始无终的有向完全图 $K_5$ 之中。

本节从有限循环群的生成元、凯莱图（Cayley graph）与乘法自同构群 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$ 出发，严格证明“比相生”（单位步长 $+1$）与“间相胜”（倍步长 $+2$）在自同构群作用下共轭等价，并将五重旋转对称推广至交错群 $A_5$ 的正二十面体五重循环轴共轭轨道。

---

## 3.1.1 从《洪范》五材到《春秋繁露》的“比相生而间相胜”

董仲舒在《春秋繁露·五行之义》中将五行秩序概括为一条极简的位移定则：“天有五行，一曰木，二曰火，三曰土，四曰金，五曰水。木，五行之始也；水，五行之终也；土，五行之中也，此其天次之序也。”在此“天次之序”下：

- **比相生（邻位递进）**：木生火、火生土、土生金、金生水、水生木，每一次相生皆沿天次向前推进一步（$+1 \pmod 5$）；
- **间相胜（隔位克制）**：木胜土、土胜水、水胜火、火胜金、金胜木，每一次相克（相胜）皆跨越相邻之子相而克制隔一位之孙相（$+2 \pmod 5$）。

在代数语言中，“天次之序”赋予五相一个典范循环群坐标 $\mathbb{Z}/5\mathbb{Z} = \{0, 1, 2, 3, 4\}$，而“比”与“间”则恰好对应循环群 $\mathbb{Z}/5\mathbb{Z}$ 的两组非平凡生成元步长 $\{\pm 1\}$ 与 $\{\pm 2\}$。

::: {.definition #def-xuan-ch03-s01-wuxing-cayley-and-automorphism title="五行循环群 Z/5Z、生克有向凯莱图与自同构共轭作用"}
（**MODEL**）在模 $5$ 剩余类加群 $\mathbb{Z}/5\mathbb{Z}$ 及其乘法同构载体 $\operatorname{Cyclic}(5) = \operatorname{Multiplicative}(\operatorname{ZMod}\,5)$ 上，定义以下四项代数与图论结构：

1. **五行天次编码与典范生成元（`generator 5`）**：将五相映射为 $\mathbb{Z}/5\mathbb{Z}$ 的五个剩余类
   $$
   0 \leftrightarrow \text{木}, \qquad 1 \leftrightarrow \text{火}, \qquad 2 \leftrightarrow \text{土}, \qquad 3 \leftrightarrow \text{金}, \qquad 4 \leftrightarrow \text{水},
   $$
   其乘法载体 $\operatorname{Cyclic}(m)$ 的典范生成元定义为 $\operatorname{generator}(m) := \operatorname{Multiplicative.ofAdd}(1)$。
2. **相生与相克有向凯莱子图（Generation and Overcoming Cayley Graphs）**：以顶点集 $V = \mathbb{Z}/5\mathbb{Z}$ 构造四个有向哈密顿圈：
   $$
   E_{+1} = \{(x, x+1) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{我生}), \qquad E_{+2} = \{(x, x+2) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{我克}),
   $$
   $$
   E_{+3} = \{(x, x+3) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{克我}), \qquad E_{+4} = \{(x, x+4) \mid x \in \mathbb{Z}/5\mathbb{Z}\}\;(\text{生我}).
   $$
3. **自同构群与无不动点倍乘共轭（`MulAut` 与 `FixedPointFree`）**：群 $\mathbb{Z}/5\mathbb{Z}$ 的自同构群为 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times = \{1, 2, 3, 4\} \cong \mathbb{Z}/4\mathbb{Z}$，由倍乘算子 $A_u(x) := u \cdot x \pmod 5$（$u \in \{1,2,3,4\}$）给出；一般群 $N$ 上的乘法自同构 $\alpha \in \operatorname{MulAut}(N)$ 称为**无不动点的**（$\operatorname{MonoidHom.FixedPointFree}\,\alpha$），若满足 $\forall x \in N,\; \alpha(x) = x \implies x = 1$。
4. **交错群 $A_5$ 中的循环轴与轴共轭（`CyclicAxes` 与 `axesAreConjugate`）**：在五元交错群 $A_5 = \operatorname{alternatingGroup}(\operatorname{Fin}\,5)$ 中，素数阶 $p \in \{2, 3, 5\}$ 的典范循环轴族记为 $\operatorname{CyclicAxes}(p)$；两个 $p$ 阶轴代表元 $g, h$ 称为**轴共轭**（$\operatorname{axesAreConjugate}\,p\,g\,h$），若存在 $x \in A_5$ 及幂指数 $1 \le k < p$ 使得 $x g x^{-1} = h^k$。
:::

---

## 3.1.2 五阶循环生成定理与素数阶自同构的无不动点刚性

为什么在 $\mathbb{Z}/5\mathbb{Z}$ 中，不仅单位步长 $+1$（相生）能遍历全部五相，而且倍步 $+2$（相克）、三步 $+3$（被克）、四步 $+4$（被生）也各自独立生成完整的五相循环，且任何非恒等自同构 $A_u$（$u \in \{2,3,4\}$）除原点 $0$（乘法单位元 $1$）外绝不固定任何其他五行相位？

以下两条 Lean 4 形式化定理分别从一般循环群生成元性质与素数阶群自同构刚性给出严格证明。

::: {.theorem #thm-xuan-ch03-s01-cyclic-generator-order-and-card lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_generates D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_order D5/S3/FiniteGroups/CyclicPrimePowerAction.cyclic_card" title="循环群典范生成元全生成律、生成元阶恒等式与载体基数定理"}
在有限群模块 `CyclicPrimePowerAction` 中，对任意自然数模数 $m \in \mathbb{N}$ 及循环群载体 $\operatorname{Cyclic}(m) = \operatorname{Multiplicative}(\operatorname{ZMod}\,m)$，以下三项性质成立：

1. **典范生成元整数幂全覆盖（`generator_generates`）**：$\operatorname{Cyclic}(m)$ 中的任意元素 $x$ 均属于典范生成元 $\operatorname{generator}(m) = \operatorname{ofAdd}(1)$ 生成的整数幂循环子群：
   $$
   \forall m \in \mathbb{N}, \quad \forall x \in \operatorname{Cyclic}(m), \qquad x \in \operatorname{Subgroup.zpowers}\bigl(\operatorname{generator}(m)\bigr).
   $$
2. **典范生成元精确阶恒等式（`generator_order`）**：典范生成元 $\operatorname{generator}(m)$ 的乘法阶精确等于模数 $m$：
   $$
   \forall m \in \mathbb{N}, \qquad \operatorname{orderOf}\bigl(\operatorname{generator}(m)\bigr) = m.
   $$
3. **非零模数循环群基数公式（`cyclic_card`）**：对任意非零自然数 $m$（满足 $[\operatorname{NeZero}\,m]$），循环群载体的基数精确等于 $m$：
   $$
   \forall m \in \mathbb{N}\; [\operatorname{NeZero}\,m], \qquad \operatorname{Nat.card}\bigl(\operatorname{Cyclic}(m)\bigr) = m.
   $$
:::

::: {.proof}
第 (1) 款在 `generator_generates` 中：对任意 $x \in \operatorname{Cyclic}(m)$，由模 $m$ 整数投射的满射性 `ZMod.intCast_surjective` 取整数 $z \in \mathbb{Z}$ 使得 $(z : \operatorname{ZMod}\,m) = \operatorname{toAdd}(x)$；在乘法群记号下，$\operatorname{generator}(m)^z = \operatorname{ofAdd}(z \cdot 1) = \operatorname{ofAdd}(z) = x$，故 $x \in \operatorname{zpowers}(\operatorname{generator}(m))$。第 (2) 款在 `generator_order` 中直接化约为加法群生成元 $1 \in \operatorname{ZMod}\,m$ 的加法阶定理 `ZMod.addOrderOf_one m`。第 (3) 款在 `cyclic_card` 中通过 `Nat.card_eq_fintype_card`、`Fintype.card_multiplicative` 与 `ZMod.card` 展开即得 $\operatorname{Nat.card}(\operatorname{Cyclic}(m)) = m$。完整证明由 Lean 内核检查。
:::

当我们将 [@thm-xuan-ch03-s01-cyclic-generator-order-and-card] 特化于素数模 $m = 5$ 时，由于 $\operatorname{Cyclic}(5)$ 的基数为素数 $5$，拉格朗日定理强制其每一个非单位元 $x \neq 1$ 都生成整个五阶群。这一素数基数条件进一步锁定了自同构群的无不动点性与交错群 $A_5$ 中五重循环轴的单一共轭轨道结构。

::: {.theorem #thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.prime_automorphism_fixedPointFree D5/S3/Arith/IcosahedralAxisDecomposition.icosahedral_axis_orbits" title="素数阶群非平凡自同构无不动点定理与 A₅ 五重循环轴共轭轨道定理"}
在模块 `CyclicPrimePowerAction` 与 `IcosahedralAxisDecomposition` 中，素数阶循环对称满足以下两条严格定理：

1. **素数阶群非恒等自同构的无不动点刚性（`prime_automorphism_fixedPointFree`）**：设 $N$ 为基数 $\operatorname{Nat.card}(N)$ 是素数的有限群。对 $N$ 的任意非恒等乘法自同构 $\alpha \in \operatorname{MulAut}(N)$（$\alpha \neq 1$），$\alpha$ 必为无不动点自同构（即除单位元 $1_N$ 外不固定任何元素）：
   $$
   \alpha \neq 1 \;\Longrightarrow\; \operatorname{MonoidHom.FixedPointFree}(\alpha) \quad \bigl(\forall x \in N,\; \alpha(x) = x \longrightarrow x = 1_N\bigr).
   $$
2. **交错群 $A_5$ 中五重、三重与二重循环轴的基数与共轭传递性（`icosahedral_axis_orbits`）**：在五元交错群 $A_5 = \operatorname{alternatingGroup}(\operatorname{Fin}\,5)$ 中，五重循环轴族 $\operatorname{FivefoldAxes}$、三重循环轴族 $\operatorname{ThreefoldAxes}$ 与二重循环轴族 $\operatorname{TwofoldAxes}$ 的基数分别为 $6$、$10$ 与 $15$，且每一族内的任意两条同阶循环轴均在 $A_5$ 内相互共轭：
   $$
   \begin{aligned}
   &|\operatorname{FivefoldAxes}| = 6 \;\wedge\; |\operatorname{ThreefoldAxes}| = 10 \;\wedge\; |\operatorname{TwofoldAxes}| = 15 \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{FivefoldAxes},\; \operatorname{axesAreConjugate}\,5\,g\,h\bigr) \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{ThreefoldAxes},\; \operatorname{axesAreConjugate}\,3\,g\,h\bigr) \\
   &\quad\wedge\; \bigl(\forall g, h \in \operatorname{TwofoldAxes},\; \operatorname{axesAreConjugate}\,2\,g\,h\bigr).
   \end{aligned}
   $$
:::

::: {.proof}
第 (1) 款在 `prime_automorphism_fixedPointFree` 中：任取满足 $\alpha(x) = x$ 的元素 $x \in N$，反证假设 $x \neq 1$。因为 $\operatorname{Nat.card}(N)$ 为素数，非单位元 $x$ 的整数幂生成全群（`mem_zpowers_of_prime_card`）：$\forall y \in N,\, y \in \operatorname{zpowers}(x)$。由于自同构 $\alpha$ 与恒等自同构 $1$ 在全群生成元 $x$ 上取值相等（$\alpha(x) = x = 1(x)$），由生成元唯一决定同态定理 `MulEquiv.eq_iff_eq_on_generator` 知 $\alpha = 1$，与假设 $\alpha \neq 1$ 矛盾！故必有 $x = 1$。第 (2) 款在 `icosahedral_axis_orbits` 中：在有限群 $A_5$（阶为 $60$）上通过可判定有限搜索（`decide`）穷举验证全部 $24$ 个五阶元配成 $6$ 条五重轴（正规化子阶为 $10$，$60/10=6$）、$20$ 个三阶元配成 $10$ 条三重轴（正规化子阶为 $6$，$60/6=10$）、$15$ 个二阶对合元配成 $15$ 条二重轴（正规化子阶为 $4$，$60/4=15$），且各族在共轭作用下均构成单一传递轨道。完整证明由 Lean 内核检查。
:::

定理 [@thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy] 深刻揭示了五行生克对称群的内在几何：

1. 在五阶群 $N = \mathbb{Z}/5\mathbb{Z}$ 上，自同构群 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) = \{A_1, A_2, A_3, A_4\} \cong \mathbb{Z}/4\mathbb{Z}$ 中除恒等变换 $A_1$ 外的三个非平凡自同构 $A_2(x)=2x$、$A_3(x)=3x$、$A_4(x)=4x$ 均为**无不动点自同构**（仅固定原点 $0$）。它们在四个非零步长 $\{+1, +2, +3, +4\}$ 上正则传递作用，将“我生（$+1$）”“我克（$+2$）”“克我（$+3$）”“生我（$+4$）”四个有向五边形圈在固定原点 $0$（木）的前提下严格共轭互换。
2. 当把五行的五阶循环视为五元置换群中的五重轴时，$S_5$ 中的 $24$ 个五阶循环恰好划分为 $24 / 4 = 6$ 条无向五重循环轴（每条轴包含 $g, g^2, g^3, g^4$ 四个生成元，即一条轴同时承载了一对正逆相生圈 $g, g^4$ 与一对正逆相克圈 $g^2, g^3$），且由 `icosahedral_axis_orbits` 知全部 $6$ 条五重轴在偶置换群 $A_5$ 下彼此共轭。

---

## 3.1.3 自同构四元轨道与六亲（十神）群环差值手工算例

下面我们对自同构群 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$ 的四个算子以及完全图 $K_5$ 的五类相生相克关系进行完整算术核验。

::: {.example #ex-xuan-ch03-s01-wuxing-cayley-automorphism-audit title="Aut(Z/5Z) 四阶自同构群对生克四圈的共轭传递作用与 K₅ 邻接矩阵分解（NUM）"}
令 $\mathbb{Z}/5\mathbb{Z} = \{0:\text{木},\; 1:\text{火},\; 2:\text{土},\; 3:\text{金},\; 4:\text{水}\}$，基本平移生成元为 $g_u(x) := x + u \pmod 5$（$u \in \{1, 2, 3, 4\}$），自同构算子为 $A_v(x) := v \cdot x \pmod 5$（$v \in \{1, 2, 3, 4\}$）。

1. **共轭恒等式 $A_v \circ g_1 \circ A_v^{-1} = g_v$ 的统一验证**：
   对任意 $v \in (\mathbb{Z}/5\mathbb{Z})^\times$ 及任意相位 $x \in \mathbb{Z}/5\mathbb{Z}$，有
   $$
   (A_v \circ g_1 \circ A_v^{-1})(x) \equiv v \cdot \bigl(v^{-1} x + 1\bigr) \equiv (v \cdot v^{-1}) x + v \equiv x + v = g_v(x) \pmod 5.
   $$
   因此，倍乘自同构 $A_v$ 将单位相生平移 $g_1$ 精确共轭为步长 $v$ 的平移 $g_v$！

2. **四阶自同构群 $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) = \langle A_2 \rangle \cong \mathbb{Z}/4\mathbb{Z}$ 的完整置换表**：

| 自同构算子 $A_v$ | 在 $\mathbb{Z}/5\mathbb{Z}$ 上的映射 $(0,1,2,3,4) \mapsto$ | 轮换分解（仅固定 $0:\text{木}$） | 乘法阶 $\operatorname{orderOf}(A_v)$ | 将相生圈 $g_1$ 共轭为 $A_v g_1 A_v^{-1}$ | 传统五行／六亲关系语义 |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **$A_1(x) = x$** | $(0,\, 1,\, 2,\, 3,\, 4)$ | $(0)(1)(2)(3)(4)$ | $1$ | $g_1(x) = x + 1$ | **我生**（食伤／子孙圈） |
| **$A_2(x) = 2x$** | $(0,\, 2,\, 4,\, 1,\, 3)$ | $(0)(1\;2\;4\;3)$ | $4$ | $g_2(x) = x + 2$ | **我克**（妻财圈） |
| **$A_4(x) = 4x \equiv -x$** | $(0,\, 4,\, 3,\, 2,\, 1)$ | $(0)(1\;4)(2\;3)$ | $2$ | $g_4(x) = x + 4 \equiv x - 1$ | **生我**（印绶／父母圈） |
| **$A_3(x) = 3x \equiv -2x$** | $(0,\, 3,\, 1,\, 4,\, 2)$ | $(0)(1\;3\;4\;2)$ | $4$ | $g_3(x) = x + 3 \equiv x - 2$ | **克我**（官鬼圈） |

3. **群环 $\mathbb{Z}[\mathbb{Z}/5\mathbb{Z}]$ 中的循环置换矩阵分解**：
   令 $P$ 为相生置换 $g_1(x) = x+1 \pmod 5$ 对应的 $5 \times 5$ 循环移位矩阵（满足 $P^5 = I_5$）。则五行之间的五类全关系矩阵分别为：

   - **同我（比和）矩阵**：$P^0 = I_5$（对角线 $5$ 个自环）；
   - **我生（顺生）矩阵**：$P^1 = P$；**生我（逆生）矩阵**：$P^4 = P^{-1} = P^{\mathsf{T}}$；
   - **我克（隔克）矩阵**：$P^2$；**克我（反克）矩阵**：$P^3 = P^{-2} = (P^2)^{\mathsf{T}}$。

   它们的总和恰为 $5 \times 5$ 全 $1$ 矩阵 $J_5$（对应完全有向图 $K_5$ 加上对角线）：
   $$
   I_5 + P + P^2 + P^3 + P^4 = J_5, \qquad (P + P^4) + (P^2 + P^3) = J_5 - I_5 = A(K_5),
   $$
   其中 $A_{\text{生}} = P + P^4$ 是无向相生五边形圈 $C_5^{(1)}$ 的邻接矩阵，$A_{\text{克}} = P^2 + P^3$ 是无向相克五角星圈 $C_5^{(2)}$ 的邻接矩阵。两者特征值在实二次域 $\mathbb{Q}(\sqrt{5})$ 上由黄金分割比 $\varphi = \frac{1+\sqrt{5}}{2}$ 给出：两者的谱相同，都是 $\{2,\; \varphi - 1,\; \varphi - 1,\; -\varphi,\; -\varphi\}$（其中 $2\cos\frac{2\pi}{5} = \varphi - 1$，$2\cos\frac{4\pi}{5} = -\varphi$）。区别在于同一个傅里叶模 $\chi_1(x) = e^{2\pi i x/5}$ 上，$A_{\text{生}}$ 取 $\varphi - 1$，$A_{\text{克}}$ 取 $-\varphi$；群自同构 $A_2 : P \mapsto P^2$ 把这两种分配互换，在特征值上表现为伽罗瓦自同构 $\sqrt{5} \mapsto -\sqrt{5}$（`NUM`）。谱本身可由冻结声明推出：[`realCirculant_charpoly`](lean:D5/S3/Quantum/Matrix/CirculantCharpoly.realCirculant_charpoly) 对系数满足 $f_{2m+1-k} = f_k$ 的 $2m+1$ 阶实循环矩阵给出特征多项式 $(X - c_0)\prod_{j=1}^{m}(X - c_j)^2$，其中 $c_j = f_0 + 2\sum_{l=1}^{m} f_l \cos\frac{2\pi jl}{2m+1}$。取 $m = 2$：$A_{\text{生}}$ 的系数为 $(f_0, \dots, f_4) = (0, 1, 0, 0, 1)$，得 $c_j = 2\cos\frac{2\pi j}{5}$；$A_{\text{克}}$ 的系数为 $(0, 0, 1, 1, 0)$，得 $c_j = 2\cos\frac{4\pi j}{5}$。再用 [`pentagon_golden_cosines`](lean:D5/S3/Constants/PentagonCosines.pentagon_golden_cosines) 的 $2\cos\frac{\pi}{5} = \varphi$、$2\cos\frac{2\pi}{5} = \varphi^{-1} = \varphi - 1$ 与 $\cos\frac{4\pi}{5} = -\cos\frac{\pi}{5}$，即得上述谱（`手工推导`）。
:::

算例 [@ex-xuan-ch03-s01-wuxing-cayley-automorphism-audit] 清晰表明，传统术数的“五亲（十神）”范畴并非随意拼凑的民俗标签，而是五阶循环群环 $\mathbb{Z}[\mathbb{Z}/5\mathbb{Z}]$ 在五维置换表示下的五个标准基底幂 $\{I_5, P, P^2, P^3, P^4\}$。

算例第 3 款中的黄金特征值是数值手算。它们有一个不依赖小数近似的推论可以交给 Lean 检查：给相生五边形的每条边加权 $t$，问加权矩阵 $I_5 + t A_{\text{生}}$ 何时半正定。

::: {.theorem #thm-xuan-ch03-s01-pentagon-circulant-semidefinite title="五边形循环矩阵半正定的多项式判据" lean="D5/S3/FiniteGroups/GroupAlgebra/PentagonCirculant.pentagonCirculant_posSemidef_iff"}
设 $R$ 为带平凡星运算的严格有序交换环（例如 $\mathbb{Q}$ 或 $\mathbb{R}$），$t \in R$。记 $\operatorname{pentagonCirculant}(t)$ 为首行 $(1, t, 0, 0, t)$ 的 $5 \times 5$ 循环矩阵。则

$$
\operatorname{pentagonCirculant}(t) \text{ 半正定} \iff 0 \le 1 + 2t \;\wedge\; t^2 + t \le 1.
$$
:::

::: {.proof}
必要性用两个试验向量：全 $1$ 向量给出二次型值 $5(1 + 2t) \ge 0$；向量 $(-1, 1, -t, 0, t)$ 的二次型值经化简给出 $t^2 + t \le 1$。充分性先由矩阵对称得到厄米性，再把二次型乘以正数 $25(2 - t)$，写成五个平方项、$(1 - t - t^2)$ 乘一个平方和、以及 $5(2 - t)(1 + 2t)$ 乘坐标和平方之和；在两个条件下每一项都非负。完整证明由 Lean 内核检查。
:::

首行 $(1, t, 0, 0, t)$ 的循环矩阵正是 $I_5 + t(P + P^4) = I_5 + t A_{\text{生}}$。由算例第 3 款的谱，它的特征值是 $1 + 2t$ 与 $1 + t(\varphi - 1)$、$1 - t\varphi$（后两者各重两次），而 $t^2 + t \le 1$ 恰等价于 $-\varphi \le t \le \varphi^{-1}$（`手工推导`）。于是定理的阈值 $t = \varphi^{-1}$ 正是相生五边形最小特征值 $-\varphi$ 的痕迹。相克五角星 $A_{\text{克}} = P^2 + P^3$ 由置换 $A_2$ 共轭得到，$I_5 + t A_{\text{克}}$ 服从同一判据（`手工推导`）。


::: {.remark #rem-xuan-ch03-s01-hongfan-chunqiu-fanlu-history title="文献考据：从《尚书·洪范》“水火木金土”到《春秋繁露》生胜闭合圈的代数演进"}
梳理先秦至两汉文献可以清晰看到五行从“无向分类集”向“五阶循环群 $\mathbb{Z}/5\mathbb{Z}$”演化的三步历史轨迹：

1. **《尚书·洪范》的自然属性枚举**：《洪范》按“一曰水，二曰火，三曰木，四曰金，五曰土”排序，并以“水曰润下，火曰炎上，木曰曲直，金曰从革，土爰稼穑”界定五种物性形态，此时尚未显式赋予群加法群运算。
2. **邹衍“五德终始”与单向相胜圈（$g_2$ 或 $g_3$）**：战国邹衍提出朝代更替依“土德$\to$木德$\to$金德$\to$火德$\to$水德”循环（所谓“从所不胜”），首次将五相组织为五阶循环置换群的一条单向有向圈。
3. **《春秋繁露》的双生成元完备化（$g_1$ 与 $g_2 = g_1^2$）**：董仲舒在《春秋繁露》中正式将“木$\to$火$\to$土$\to$金$\to$水”固定为天次基序（生成元 $g_1$），并提出“比相生而间相胜”，将相胜（相克）定义为相生基序上的二阶复合 $g_2 = g_1^2$。至此，五相的代数结构才真正完备为完全图 $K_5$ 的双哈密顿圈正交分解，并获得了 [@thm-xuan-ch03-s01-cyclic-generator-order-and-card] 与 [@thm-xuan-ch03-s01-prime-automorphism-and-fivefold-axis-conjugacy] 所刻画的自同构共轭对称性。在下一节 [3.2](ch03-s02-prime-factor-peeling-and-power-map-separation.md) 中，我们将进一步探讨如何通过素因子剥离算法验证群元阶，以及为何高维群上的幂映射共轭会出现分离现象。
:::
