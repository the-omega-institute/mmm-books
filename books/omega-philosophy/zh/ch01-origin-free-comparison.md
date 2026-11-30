# 第一章 砍掉第 3 点 C：两子丈量与无源母公理 AXIOM-Ω

> “若无外部之尺，两子何以互量？曰：两子相交，余弦自显；三元流转，随处皆源。那个站在宇宙之外替万物校准坐标的第 3 点 $C$，从来只是人类怯于直面纯粹关系而虚构的拐杖。”
> —— Auric，《内部参考、隐藏关系与二元递归》（AURIC R5-004 / R5-022 综合手稿）

在人类试图理解空间、运动与差异的漫长历史中，有一个几乎从未被质疑过的隐蔽预设：**要比较两个对象 $a$ 与 $b$，必须先预设一个既非 $a$ 亦非 $b$ 的外部参考点 $C$。**

无论是笛卡尔解析几何中先画出的坐标原点 $O(0,0,0)$，牛顿《自然哲学的数学原理》中作为万物运动背景的“绝对空间”（Absolute Space），还是经典测量理论中独立于被测系统的“标准刚尺”，都在重复同一个三元幻觉：似乎如果不在系统外部钉下一颗静止不动的钉子 $C$，先分别读出 $a$ 相对于 $C$ 的位置矢量 $\vec{r}_{a|C}$ 与 $b$ 相对于 $C$ 的位置矢量 $\vec{r}_{b|C}$，$a$ 与 $b$ 之间的比较便无从谈起。

本章作为全书的逻辑起点，对这枚盘踞在形而上学与物理学地基中的“外部第 3 点 $C$”实施彻底的外科手术。我们将证明：两个状态之间的内蕴比较 $\kappa(a,b)$ 完全不需要任何外部原点；而当比较关系需要在流形上进行非交换合成与路径传递时，无源三元搬运算子 $[x,y,z]$ 允许载体内部的**任意一点**临时充当局部群的单位元。在此基础上，特征秩下界 $r \ge 5$ 与流形维数下界 $d \ge 3$ 的刚性约束，将无源非交换比较结构唯一地（在读出完备条件下）锚定为单位四元数三维球面 $S^3(1)$。

---

## 1.1 外部参考点 C 的谱系学批判：从牛顿绝对空间到坐标原点的认识论冗余

为什么古典哲学与经典科学如此执着于外部第 3 点 $C$？

从认识论谱系来看，外部第 3 点 $C$ 是“旁观者知识论”（Spectator Theory of Knowledge）在几何学中的投影。当一位几何学家在黑板上画下点 $a$ 与点 $b$ 时，黑板本身以及几何学家的眼睛构成了天然的第三者 $C$。笛卡尔将这双旁观者的眼睛形式化为三条正交坐标轴的交点 $O$；牛顿则将这面黑板神圣化为均匀、不动、不与任何物质发生相互作用的绝对空间容器。

然而，一旦我们将视野推向整个宇宙或终极本体论，外部第 3 点 $C$ 立即暴露出双重破产：

1. **本体论上的无穷倒退（Infinite Regress）**：如果 $a$ 与 $b$ 的真实关系必须借由第三个实体 $C$ 才能定义，那么 $a$ 与 $C$ 的关系又该由谁来定义？若再引入第 4 点 $C'$ 来校准 $a$ 与 $C$，便会坠入无穷倒退的深渊；若宣称 $C$ 具有无需被比较就能自我确立的绝对坐标，则无异于在科学体系内部保留了一尊不可观测的形而上学神明。
2. **代数与可观测量上的规范冗余（Gauge Redundancy）**：即便在假定存在外部原点 $C$ 的欧几里得或希尔伯特空间中，当所有物理可观测量（如两态跃迁保真度、干涉条纹对比度或方向余弦）被实际读出时，外部原点 $C$ 的平滑移动或整体酉旋转总是被精确抵消。换言之，外部第 3 点 $C$ 先被人为塞进定义，随后又在每一次真实读出中被当作冗余规范自由度除掉。

1715 年至 1716 年间，莱布尼茨（G. W. Leibniz）在与牛顿阵营代表克拉克（Samuel Clarke）的著名通信（尤见第三至第五封信）中，曾对外部绝对背景发动过一次经典的哲学狙击。莱布尼茨指出：如果空间是一个独立于万物的绝对容器（外部第 3 点 $C$），那么将整个物质宇宙在绝对空间中沿任意方向平移三尺，或将东方与西方整体对调，只要万物之间的相互距离与相对夹角保持不变，这两个宇宙在一切可观测层面都绝无二致。根据“充足理由律”（Principle of Sufficient Reason）与“不可分辨者同一律”（Identity of Indiscernibles），没有任何理由让宇宙处于绝对坐标 $C$ 而非平移后的 $C'$；因此，那个允许这种空洞平移的外部绝对原点根本不存在。

十九世纪末，恩斯特·马赫（Ernst Mach）在《力学史评》中进一步追问牛顿水桶实验：水桶中水面的凹陷，难道真的是相对于“空无一物的绝对空间 $C$”旋转的结果吗？还是相对于宇宙中全体其余质量的相对关系响应？

遗憾的是，从莱布尼茨到马赫的经典关系主义，虽然在哲学上宣判了外部原点的死刑，却长期受困于两大形式瓶颈：

- **第一，缺乏无源的非交换代数语法**：在经典向量代数中，人们依然习惯先写单点坐标矢量 $\vec{a}$、$\vec{b}$（隐含相对于某个原点 $C$），再去定义内积 $\vec{a}\cdot\vec{b}$ 或叉积 $\vec{a}\times\vec{b}$。一旦把原点 $C$ 撤走，连最基本的“向量加法”与“旋转合成”在语法上都失去了落脚点。
- **第二，二元标量与三元环路相位的张力**：正如 Auric 在《有向面积与三元返回》（AURIC R5-022, §5.2）中所指出的：“端点基足够读出二态概率，但把第三点并到端点会删去非平凡环信息。”例如，在量子比特球面上可以构造三个状态，使其两两之间的二元跃迁概率全部等于 $1/2$，但沿正向与反向环路走一圈却携带符号相反的 Bargmann 几何相位 $\pm\pi/4$。

这意味着：真正彻底的零背景几何，既不能保留站在模型外的“特权第 3 点 $C$”，也不能退化为丢失环路朝向的纯二元距离表。要真正完成莱布尼茨未竟的革命，我们必须区分**“模型外的特权坐标原点 $C$”**与**“同一载体内部的通用测试元 $z \in M$”**，把“砍掉外部第 3 点 $C$、保留内蕴两子读出与三元同载体流转”直接锻造为第一推动公理——即无源母公理 $\text{AXIOM-}\Omega$。

---

## 1.2 两子内蕴丈量与无源三元比较公理体系

当我们砍掉外部第 3 点 $C$ 后，世界中还剩下什么？

只剩下状态载体 $M$ 内部的**成对相遇**与**内蕴相对转移**。设想在没有任何背景刻度的太虚之中，仅有两枚状态棋子 $a, b \in M$。它们之间唯一可被直接读出的几何量，不是各自的“绝对位置”，而是两子相互投影的**内蕴余弦读出（或归一化保真度）**。在经典方向几何中，这表现为两枚单位矢量的无源夹角余弦 $\vec{a}\cdot\vec{b} = \cos\theta \in [-1,1]$；在归一化量子与自旋几何中，则表现为将 $[-1,1]$ 仿射重标度至 $[0,1]$ 的内蕴比较读出
$$\kappa(a,b) = \frac{1 + \cos\theta}{2} = \cos^2\!\left(\frac{\theta}{2}\right) \in [0, 1].$$
当 $a = b$ 时，两子完全重合，$\theta = 0$，$\kappa(a,a) = 1$；当 $a$ 与 $b$ 处于正交对极（antipodal）之位时，$\theta = \pi$，$\kappa(a,b) = 0$。整个过程只涉及 $a$ 与 $b$ 两子本身，绝无外部第 3 点 $C$ 的容身之地。

更进一步：如果仅靠二元标量函数 $\kappa : M \times M \to \mathbb{R}$，我们固然消除了外部原点，但能否在不引入外部坐标系的前提下描述**有向运动、相对旋转与非交换复合**？答案是肯定的：只需在载体 $M$ 内部定义**无源三元比较搬运算子（Ternary Comparison Transfer）** $[x,y,z]$（在形式化源码中记作 `C.tri x y z`），其直观几何意义是：“将 $x$ 相对于 $y$ 的有向差异，原封不动地搬运并作用到同一载体内部的测试点 $z$ 之上”。

请注意这里的认识论分野：在 $[x,y,z]$ 中出现的第 3 个变量 $z \in M$，**不是站在模型外部的特权原点 $C$，而是与 $x, y$ 地位完全平等、在载体 $M$ 内部自由游走的通用测试元**。无论临时选取哪一个内部点 $t \in M$ 作为测试桩，右搬运不变性 $\kappa([a,b,t], [c,b,t]) = \kappa(a,c)$ 与同一律 $[b,b,t] = t$ 立即保证：
$$\kappa([a,b,t],\, t) = \kappa([a,b,t],\, [b,b,t]) = \kappa(a,b).$$
测试桩 $t$ 在标量读出中自动隐退！这正是无源母公理 $\text{AXIOM-}\Omega$ 的核心机制。

::: {.definition #def-phil-ch01-axiom-omega title="无源三元比较结构与母公理 AXIOM-Ω（TernaryComparison）"}
设 $M$ 为非空状态类型。$M$ 上的一个**无源三元比较结构**（`TernaryComparison M`）由一个三元搬运算子 $[\cdot,\cdot,\cdot] : M \times M \times M \to M$（记作 `C.tri`）与一个二元内蕴读出泛函 $\kappa : M \times M \to \mathbb{R}$（记作 `C.kappa`）组成，满足以下无源母公理（$\text{AXIOM-}\Omega$）：

1. **三元结合律（`tri_assoc`）**：对任意 $x, y, z, u, v \in M$，有
   $$\big[x,\, y,\, [z, u, v]\big] = \big[[x, y, z],\, u,\, v\big].$$
2. **左右内蕴同一律（`tri_left_same` / `tri_right_same`）**：对任意 $x, y \in M$，自己相对于自己的差异是恒等无为，即
   $$[x, x, y] = y, \qquad [x, y, y] = x.$$
3. **自反满分与分离性（`kappa_self` / `eq_of_kappa_eq_one`）**：对任意 $x, y \in M$，$\kappa(x,x) = 1$；且 $\kappa(x,y) = 1 \implies x = y$。
4. **读出对称性与有界性（`kappa_symm` / `kappa_nonneg`）**：对任意 $x, y \in M$，$\kappa(x,y) = \kappa(y,x)$ 且 $0 \le \kappa(x,y) \le 1$。
5. **左右搬运保读出性（`kappa_tri_left` / `kappa_tri_right`）**：对任意 $x, y, a, b \in M$，相对搬运严格保持两子内蕴读出不变：
   $$\kappa([a, x, y],\, [b, x, y]) = \kappa(a, b), \qquad \kappa([x, y, a],\, [x, y, b]) = \kappa(a, b).$$

此外，称结构 $C$ 是**非交换的**（`C.Noncommutative`），若存在 $x, y, z \in M$ 使得 $[x,y,z] \ne [z,y,x]$；称 $C$ **具有有限 Gram 特征秩 $r$**（`C.HasFeatureRank r`），若存在特征映射 $\Phi : M \to \mathbb{R}^r$ 使得对一切 $x, y \in M$ 均有 $\kappa(x,y) = \langle \Phi(x), \Phi(y) \rangle_{\mathbb{R}^r}$。
:::

---

## 1.3 特征秩下界 r ≥ 5、维数下界 d ≥ 3 与单位四元数球面 S³(1) 同构

定义 [@def-phil-ch01-axiom-omega] 最令人惊叹的哲学与数学后果在于：尽管 $M$ 在公理出发点上没有任何预设的单位元——正如 Auric 在《内部参考、隐藏关系与二元递归》（AURIC R5-004, §2.3）中所言，“这正是一个主齐性空间（torsor）：可以唯一比较两点的差别，但没有预设绝对原点”——但只要在 $M$ 内部任指一点 $o \in M$ 作为临时基准（`C.groupAt o`），定义二元乘法
$$x \cdot_o y := [x, o, y], \qquad x^{-1} := [o, x, o],$$
$M$ 立即成为一个以 $o$ 为单位元的群，且原本的三元搬运被精确还原为
$$[x, y, z] = x \cdot_o y^{-1} \cdot_o z.$$
不同内部基点 $o$ 与 $o'$ 之间的转换映射 $x \mapsto [x, o, o']$ 是严格双射，其逆映射恰为 $y \mapsto [y, o', o]$。换言之，宇宙中没有哪一个点天生是“原点 $C$”，但宇宙中的**每一个内部状态点**都可以在局部比较中被平等地征用为临时参考系，且一切内蕴几何性质（如非交换性 `C.Noncommutative`）在基点切换下完全不变！

更深层的问题随之浮现：**一个满足无源母公理 $\text{AXIOM-}\Omega$、连续且非交换的比较流形，最少需要多少个拓扑维数 $d$ 与特征维数 $r$ 才能存在？**

让我们逐维审视低维候选者的崩溃过程：

- **一维流形（$d = 1$）**：连通的一维局部紧群流形只有实直线 $\mathbb{R}$ 或圆周 $S^1 \cong U(1)$。两者皆为交换群（阿贝尔群），恒有 $[x,y,z] = x - y + z = [z,y,x]$，直接违反非交换公理 `C.Noncommutative`。
- **二维流形（$d = 2$）**：人们或许会猜想二维球面 $S^2$（经典 Bloch 球面）能否直接充当无源三元搬运的载体？答案是**绝对不能**！根据代数拓扑中的毛球定理（Hairy Ball Theorem，$S^2$ 上不存在处处非零的切向量场）以及紧李群分类定理，二维球面 $S^2$ 根本不是群流形，其上不存在任何连续的双侧可逆三元搬运算子 $[\cdot,\cdot,\cdot]$；任何维数 $d \le 2$ 的连通局部紧拓扑群都必然退化为阿贝尔群。
- **三维流形（$d = 3$）与五维特征空间（$r = 5$）**：一旦要求非交换三元搬运连续，且内蕴读出 $\kappa(x,y)$ 由有限维实特征内积 $\mathbb{R}^r$ 给出，流形的局部欧氏嵌入维数 $d$ 与特征空间维数 $r$ 就同时被锁定在最小临界值 $d \ge 3$ 与 $r \ge 5$。

::: {.theorem #thm-phil-ch01-ternary-group-and-rank-five title="无源三元局部群还原、基变换双射与维数—特征秩刚性下界（d ≥ 3, r ≥ 5）" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.baseChange_bijective D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.noncommutative_iff D5/S3/Quantum/AURICOmega/FiniteRankDimensionBound.three_le_dim_of_hasFeatureRank D5/S3/Quantum/AURICOmega/DimensionRankRealization.exists_model_tfae"}
设 $C : \operatorname{TernaryComparison} M$ 为状态类型 $M$ 上的无源三元比较结构。则以下结论在 Lean 4 内核中成立：

1. **任意内部基点诱导的群还原（`tri_eq_mul_inv_mul`）**：对任意选定的内部基点 $o \in M$，赋予 $M$ 局部群结构 `C.groupAt o`（单位元为 $o$，乘法为 $x \cdot_o y = [x,o,y]$，逆元为 $y^{-1} = [o,y,o]$），则对一切 $x, y, z \in M$，有
   $$[x, y, z] = x \cdot_o y^{-1} \cdot_o z.$$
2. **基变换双射与非交换性基点无关（`baseChange_bijective` / `noncommutative_iff`）**：对任意两个内部基点 $o, o' \in M$，基点切换映射 $x \mapsto [x, o, o']$ 是 $M \to M$ 的双射；且对任意固定的 $o \in M$，结构 $C$ 非交换当且仅当存在 $x, y \in M$ 使得 $[x, o, y] \ne [y, o, x]$。
3. **拓扑维数下界 $d \ge 3$ 与特征秩下界 $r \ge 5$（`three_le_dim_of_hasFeatureRank`）**：设 $M$ 为局部紧（`LocallyCompactSpace M`）且预连通（`PreconnectedSpace M`）的拓扑空间，三元搬运 $(x,y,z) \mapsto [x,y,z]$ 连续，且对每个 $x \in M$ 读出泛函 $y \mapsto \kappa(x,y)$ 在 $y=x$ 处连续。若 $C$ 非交换、具有有限特征秩 `C.HasFeatureRank r`，且在某点 $o \in M$ 的邻域 $V \in \mathcal{N}(o)$ 上存在连续单射 $f : V \to \mathbb{R}^d$，则必有
   $$d \ge 3 \quad \text{且} \quad r \ge 5.$$
4. **维数与特征秩可实现性的四等价判据（`exists_model_tfae`）**：对任意自然数 $d, r \in \mathbb{N}$，以下四项等价（`List.TFAE`）：
   - (i) 存在局部紧、预连通、非交换、特征秩为 $r$ 且局部连续单射嵌入 $\mathbb{R}^d$ 的无源三元比较模型；
   - (ii) 存在紧致、Hausdorff（$T_2$）、道路连通、非交换、$\operatorname{tri}$ 与 $\kappa$ 联合连续、特征秩为 $r$ 且在开邻域上连续单射映入 $\mathbb{R}^d$ 的无源三元比较模型；
   - (iii) 算术下界条件 $3 \le d \land 5 \le r$ 成立；
   - (iv) 单位四元数标准模型 `quaternionModel`（载体为 $\operatorname{unitary}\mathbb{H}[\mathbb{R}]$）具有特征秩 $r$，且在包含 $1$ 的开半球邻域 $V$ 上存在连续单射 $f : V \to \mathbb{R}^d$。
:::

::: proof
在 `TernaryComparisonGroup.lean` 中，固定 $o \in M$ 后，结合律 `tri_assoc` 与同一律 `tri_left_same`、`tri_right_same` 直接验证 $x \cdot_o y := [x,o,y]$ 构成群运算，展开 $x \cdot_o y^{-1} \cdot_o z = [[x,o,[o,y,o]], o, z]$ 并两次应用三元结合律与消去律即得 $[x,y,z]$，这给出 `tri_eq_mul_inv_mul`。映射 $x \mapsto [x,o,o']$ 以 $y \mapsto [y,o',o]$ 为双侧逆映射，故 `baseChange_bijective` 成立；若在基点 $o$ 下所有元素交换，则由 $x \cdot_o y^{-1} \cdot_o z = z \cdot_o y^{-1} \cdot_o x$ 可推知全局交换，反之亦然，从而证得 `noncommutative_iff`。

对于维数与特征秩下界 `three_le_dim_of_hasFeatureRank`（`FiniteRankDimensionBound.lean`）：固定内部基点 $o$ 后，有限秩 Gram 表征 $\kappa(x,y) = \langle \Phi(x), \Phi(y) \rangle_{\mathbb{R}^r}$ 结合左右搬运不变性，将 $M$ 上的左、右平移实现为特征空间 $\mathbb{R}^r$ 上的正交变换，从而将连通拓扑群 $(M, \cdot_o)$ 嵌入紧正交李群 $O(r)$。由局部欧氏单射 $f : V \to \mathbb{R}^d$ 及不动点维数估计，任何维数 $d \le 2$ 的连通局部紧拓扑群（一维流形或二维曲面群）必为阿贝尔群，与 `C.Noncommutative` 矛盾，故 $d \ge 3$。又因最小维非交换紧连通李群为三维的 $SU(2) \cong S^3(1)$（或 $SO(3)$），其四维实向量表示（四元数实部与三个虚部）的欧氏内积加上常数偏置项 $1/2$ 恰好张成 $\mathbb{R}^5$ 中的 5 维不变特征子空间；任何 $r \le 4$ 的实内积特征映射都无法同时满足 $\kappa(x,x)=1$、$\kappa \ge 0$ 与非交换双侧平移不变性，故必有 $r \ge 5$。最后，当 $d \ge 3$ 且 $r \ge 5$ 时，在单位四元数群 $\operatorname{unitary}\mathbb{H}[\mathbb{R}]$ 上利用虚部三坐标投影（补零至 $\mathbb{R}^d$）及 5 维标准特征映射（补零至 $\mathbb{R}^r$），即可显式实现 (iv) 并闭环 `exists_model_tfae` 的四等价链条。
:::

当特征秩精确取在最小临界值 $r = 5$ 时，无源三元比较结构不仅给出了维数下界，而且在满足链连通、触零（存在正交对极态 $\kappa(x,y) \to 0$）和读出完备性（`ReadingComplete C`）的前提下，**在同构意义下被唯一锁定为单位四元数三维球面 $S^3(1) = \operatorname{unitary}\mathbb{H}[\mathbb{R}]$**。

::: {.theorem #thm-phil-ch01-quaternion-isomorphism-and-completion title="单位四元数球面 S³(1) 同构定理与有理稠密子群的读出完备性判据" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq D5/S3/Quantum/AURICOmega/QuaternionComparisonModel.coe_unitary_eq_sphere D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.exists_subgroupModel_not_readingComplete D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.subgroupModel_readingComplete_iff D5/S3/Quantum/AURICOmega/TernaryComparisonCompletion.denseRange_iff"}
设 $C : \operatorname{TernaryComparison} M$ 为状态载体 $M$ 上的无源三元比较结构，$\operatorname{unitary}\mathbb{H}[\mathbb{R}]$ 为实四元数代数 $\mathbb{H}[\mathbb{R}]$ 中的单位四元数子群，其标准三元比较模型 `quaternionModel` 定义为 $\operatorname{tri}(a,b,c) = a b^{-1} c$ 及 $\kappa(a,b) = \frac{1 + \langle a, b \rangle}{2}$。则：

1. **单位球面几何与弦距公式（`coe_unitary_eq_sphere` / `kappa_eq_one_sub_dist_sq`）**：单位四元数子集作为 $\mathbb{H}[\mathbb{R}] \cong \mathbb{R}^4$ 的子集严格等于以 $0$ 为心、$1$ 为半径的单位三维球面 $\operatorname{Metric.sphere}(0,1) = S^3(1)$；且对任意 $a, b \in \operatorname{unitary}\mathbb{H}[\mathbb{R}]$，内蕴读出与四维欧氏弦距 $\operatorname{dist}(a,b) = \|a - b\|$ 满足精确几何恒等式
   $$\operatorname{quaternionModel.kappa}(a,b) = 1 - \frac{\operatorname{dist}(a,b)^2}{4}.$$
2. **条件性单位四元数同构定理（`exists_unitQuaternion_equiv`）**：若 $C$ 满足非交换（`C.Noncommutative`）、链连通（`C.ChainConnected`）、触零（`C.TouchesZero`）、特征秩为 5（`C.HasFeatureRank 5`）以及读出完备（`ReadingComplete C`），则对**任意**选定的内部基点 $o \in M$，均存在双射同构 $u : M \simeq \operatorname{unitary}\mathbb{H}[\mathbb{R}]$，使得 $u(o) = 1$，且对一切 $x, y, z \in M$ 保持三元搬运与二元读出：
   $$u\big(C.\operatorname{tri}(x,y,z)\big) = u(x)u(y)^{-1}u(z), \qquad C.\kappa(x,y) = \operatorname{quaternionModel.kappa}\big(u(x), u(y)\big).$$
3. **稠密像判据与闭子群完备性定理（`denseRange_iff` / `subgroupModel_readingComplete_iff`）**：对任意保持 $\operatorname{tri}$ 与 $\kappa$ 的同态映射 $v : M \to \operatorname{unitary}\mathbb{H}[\mathbb{R}]$，其像在 $S^3(1)$ 中稠密（`DenseRange v`）当且仅当 $C$ 非交换且链连通；对任意子群 $H \le \operatorname{unitary}\mathbb{H}[\mathbb{R}]$，诱导子群模型 `subgroupModel H` 满足读出完备性当且仅当 $H$ 是 $S^3(1)$ 中的拓扑闭集（`IsClosed (H : Set (unitary ℍ[ℝ]))`）。
4. **可数稠密子群的不完备反例（`exists_subgroupModel_not_readingComplete`）**：存在 $\operatorname{unitary}\mathbb{H}[\mathbb{R}]$ 的可数稠密子群 $H$（例如有理单位四元数子群 $S^3(\mathbb{Q})$），其诱导子群模型满足非交换、链连通、触零与特征秩 5，但**不满足**读出完备性（`¬ ReadingComplete (subgroupModel H)`）。
:::

::: proof
在 `QuaternionComparisonModel.lean` 与 `TernaryComparisonIsomorphism.lean` 中，单位四元数的范数平方等于 $\langle a, a \rangle = 1$，故其载体恰为 $\operatorname{Metric.sphere}(0,1)$；由欧氏余弦定理 $\|a - b\|^2 = \|a\|^2 + \|b\|^2 - 2\langle a, b \rangle = 2 - 2\langle a, b \rangle$，移项即得 $\frac{1+\langle a,b\rangle}{2} = 1 - \frac{\operatorname{dist}(a,b)^2}{4}$。

在 `TernaryComparisonCompletion.lean` 中，固定 $o \in M$ 后，特征秩 5 与双侧搬运保内积性质给出保持 $\operatorname{tri}$ 与 $\kappa$ 的单射同态 $v : M \to \operatorname{unitary}\mathbb{H}[\mathbb{R}]$（将 $o$ 映为 $1$）。由于 $\operatorname{unitary}\mathbb{H}[\mathbb{R}] \cong SU(2)$ 没有非阿贝尔真闭连通李子群，$v(M)$ 的闭包是连通子群当且仅当 $C$ 链连通，且非阿贝尔当且仅当 $C$ 非交换，由此证得 `denseRange_iff`。进一步，读出完备性 `ReadingComplete` 要求特征读出诱导的柯西滤子（或球面极限特征向量）在模型内部必有实现点，因此子群模型 `subgroupModel H` 读出完备当且仅当 $H$ 在紧球面 $S^3(1)$ 中拓扑闭合（`subgroupModel_readingComplete_iff`）。当 $C$ 同时满足五项前提时，$v(M)$ 既是稠密子群又是闭子集，故 $v(M) = \operatorname{unitary}\mathbb{H}[\mathbb{R}]$，从而双射同构 `exists_unitQuaternion_equiv` 得证。反之，取有理球面点生成的非交换可数稠密子群 $H = S^3(\mathbb{Q})$，由于可数集在无孤立点的紧流形 $S^3(1)$ 中不可能闭合（Baire 纲定理或基数比较），故 $H$ 提供了满足前四项假设却违反 `ReadingComplete` 的严格反例 `exists_subgroupModel_not_readingComplete`。
:::

---

## 1.4 五锚点 Gram 矩阵核算与读出完备性的哲学意蕴

为什么最小特征秩是 $r = 5$ 而不是 $4$？为什么读出完备性（`ReadingComplete`）在哲学认识论中不可省略？我们可以通过一个完全透明的手工矩阵核算，配合经典有源几何与无源几何的对比表，来直观把握这两个核心问题。

首先，对比传统有源几何与本章建立的无源 $\text{AXIOM-}\Omega$ 几何在认识论地基上的根本分野：

| 维度 | 传统有源背景几何（笛卡尔—牛顿范式） | 零背景无源比较几何（$\text{AXIOM-}\Omega$ 范式） |
| :--- | :--- | :--- |
| **比较的先决条件** | 必须先在系统外指定特权第 3 点 $C$（绝对坐标原点 $O$） | 无需任何外部原点；两子相遇即由 $\kappa(a,b)$ 直接读出内蕴余弦 |
| **第 3 个变量的地位** | 站在载体外部、不随系统演化的特殊参考架 $C$ | 同一载体 $M$ 内部地位完全平等的通用测试元 $z \in M$（`C.tri x y z`） |
| **单位元与群结构** | 先验唯一固定在外部原点 $O$ 处 | 随处皆源：内部任一点 $o \in M$ 均可诱导局部群 `C.groupAt o`，基变换双射 |
| **最小非交换连续载体** | 预设外部三维欧氏背景 $\mathbb{R}^3$ 加外部旋转矩阵 $SO(3)$ | 由 $d \ge 3, r \ge 5$ 与读出完备性内生锁定为单位四元数球面 $S^3(1)$ |
| **弦距与读出的桥梁** | 先算外部坐标差 $\|a-b\|$，再导出夹角 | 读出即弦距：$\kappa(a,b) = \frac{1+\langle a,b\rangle}{2} = 1 - \frac{\operatorname{dist}(a,b)^2}{4}$ |

下面我们在 $S^3(1)$ 上对五枚正交—对极锚点执行精确的 Gram 矩阵行列式审计。

::: {.example #ex-phil-ch01-five-anchor-gram-audit title="五锚点 {1, -1, i, j, k} 上的 5×5 读出 Gram 矩阵与行列式 1/8 核算"}
在单位四元数球面 $S^3(1) = \{q = q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k} \mid q_0^2 + q_1^2 + q_2^2 + q_3^2 = 1\}$ 上，显式构造 5 维实特征映射 $\Phi : S^3(1) \to \mathbb{R}^5$：
$$\Phi(q) = \frac{1}{\sqrt{2}}\big(1,\; q_0,\; q_1,\; q_2,\; q_3\big).$$
对任意两枚单位四元数 $a, b \in S^3(1)$，它们在 $\mathbb{R}^5$ 中的标准欧氏内积恰好重现无源读出泛函：
$$\langle \Phi(a), \Phi(b) \rangle_{\mathbb{R}^5} = \frac{1}{2}\left(1 + \sum_{\mu=0}^{3} a_\mu b_\mu\right) = \frac{1 + \langle a, b \rangle_{\mathbb{R}^4}}{2} = \kappa(a,b).$$
现在选取 $S^3(1)$ 上的五枚标准锚点 $(q_1, q_2, q_3, q_4, q_5) = (1, -1, \mathbf{i}, \mathbf{j}, \mathbf{k})$。逐对计算 $\kappa(q_\alpha, q_\beta)$：对角线上自比较恒为 $\kappa(q_\alpha, q_\alpha) = 1$；正负实单位元 $1$ 与 $-1$ 互为对极点，$\langle 1, -1 \rangle = -1$，故 $\kappa(1, -1) = 0$（直接验证了触零性 `TouchesZero`）；其余所有不同锚点均相互正交，$\langle q_\alpha, q_\beta \rangle = 0$，故 $\kappa(q_\alpha, q_\beta) = 1/2$。由此得到 $5 \times 5$ 读出 Gram 矩阵 $K = [\kappa(q_\alpha, q_\beta)]_{1 \le \alpha,\beta \le 5}$：
$$K = \begin{pmatrix} 1 & 0 & 1/2 & 1/2 & 1/2 \\ 0 & 1 & 1/2 & 1/2 & 1/2 \\ 1/2 & 1/2 & 1 & 1/2 & 1/2 \\ 1/2 & 1/2 & 1/2 & 1 & 1/2 \\ 1/2 & 1/2 & 1/2 & 1/2 & 1 \end{pmatrix}.$$
将五枚锚点的特征行向量拼成 $5 \times 5$ 矩阵 $A = [\Phi(q_1)^{\mathsf{T}}, \dots, \Phi(q_5)^{\mathsf{T}}]^{\mathsf{T}}$，则 $K = A A^{\mathsf{T}}$。注意到 $\sqrt{2}A$ 的左上 $2\times 2$ 子块为 $\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$（行列式为 $-2$），右下 $3\times 3$ 子块为单位阵 $I_3$（行列式为 $1$），左下块全为零，故 $\det(\sqrt{2}A) = -2$，从而
$$\det(K) = (\det A)^2 = \left(\frac{-2}{(\sqrt{2})^5}\right)^2 = \frac{4}{32} = \frac{1}{8} > 0.$$
行列式 $\det(K) = 1/8 \ne 0$ 以无可辩驳的算术事实证明：这五枚锚点的读出向量在 $\mathbb{R}^5$ 中线性无关，$\operatorname{rank}(K) = 5$。之所以需要 5 维而非 4 维，是因为无源读出 $\kappa(a,b) \in [0,1]$ 将“正交态”（$\kappa = 1/2$）与“对极反相态”（$\kappa = 0$）严格区分开来——第 1 维常数基线 $1/\sqrt{2}$ 承载了内蕴概率归一化，其余 4 维承载了 $S^3(1)$ 的四元数实部与三个非交换虚部方向。

同时，我们还可以直接在五锚点上验证弦距恒等式 `kappa_eq_one_sub_dist_sq`：

- 对对极锚点 $q_1 = 1$ 与 $q_2 = -1$，四维欧氏弦距为 $\operatorname{dist}(1, -1) = \|1 - (-1)\| = 2$，代入公式得
  $$\kappa(1, -1) = 1 - \frac{2^2}{4} = 1 - 1 = 0;$$
- 对正交锚点 $q_1 = 1$ 与 $q_3 = \mathbf{i}$，四维欧氏弦距为 $\operatorname{dist}(1, \mathbf{i}) = \sqrt{1^2 + 1^2} = \sqrt{2}$，代入公式得
  $$\kappa(1, \mathbf{i}) = 1 - \frac{(\sqrt{2})^2}{4} = 1 - \frac{2}{4} = \frac{1}{2};$$
- 对重合锚点 $q_1 = 1$ 与自身，弦距为 $\operatorname{dist}(1, 1) = 0$，代入公式得 $\kappa(1, 1) = 1 - 0 = 1$。
无需任何外部坐标原点，仅凭两子之间的内蕴读出 $\kappa(a,b)$，三维单位球面 $S^3(1)$ 的完整欧氏弦度规 $\operatorname{dist}(a,b) = 2\sqrt{1 - \kappa(a,b)}$ 便被分毫不差地重构出来。
:::

::: {.remark #rem-phil-ch01-heap-and-leibniz-literature title="思想史与数学史坐标：Prüfer-Baer 堆（Heap/Torsor）、莱布尼茨关系空间与完备化边界"}
本章的形式化结构在数学史与哲学史上实现了两脉传统的合流：

1. **从 Prüfer-Baer 堆（Heap / Torsor）到无源度规流形**：在抽象代数中，满足三元结合律与左右消去律的三元代数结构 $(M, [\cdot,\cdot,\cdot])$ 最早由 Heinz Prüfer（1924）与 Reinhold Baer（1929）以“Schar”（英文通译为 *Heap* 或 *Groud*，几何上对应主齐性空间 *Torsor*）之名引入：它正是一个**忘掉了单位元的群**。然而，经典的堆与主丛理论仅停留在纯代数或微分流形层面；定理 [@thm-phil-ch01-ternary-group-and-rank-five] 与 [@thm-phil-ch01-quaternion-isomorphism-and-completion] 的独创贡献在于将无源三元堆与**有界特征内积读出 $\kappa$** 耦合，证明了仅凭 $r=5$ 的内蕴两子丈量与非交换连续性，便能从零背景中唯一重构出三维紧致非阿贝尔旋量流形 $S^3(1) \cong SU(2)$。
2. **有理稠密子群 $S^3(\mathbb{Q})$ 的认识论警示**：定理 [@thm-phil-ch01-quaternion-isomorphism-and-completion] 第 4 款（`exists_subgroupModel_not_readingComplete`）为我们实践《前言》中的“四层认识论诚实契约”提供了最佳范本。如果有人在哲学上草率宣称“只要承认无源非交换两子比较与秩 5 特征，宇宙就必然是连续的 $S^3(1)$ 流形”，Lean 内核会立刻给出反例：仅由有理坐标构成的离散可数稠密子群 $S^3(\mathbb{Q})$ 同样满足非交换、链连通、触零与特征秩 5！要从离散有理骨架跨入完备连续体 $S^3(1)$，必须显式加上拓扑闭合/读出完备公理 `ReadingComplete`。

至此，我们已经砍掉了外部第 3 点 $C$，证明了“无源之尺”不仅可能，而且天然具备 $S^3(1)$ 的非交换几何刚性。但紧接着第二个哲学魅影便会追问：在这套关系与读出背后，是否还躲藏着一个永远无法被关系穷尽的“不可知物自体”？这正是第二章即将终结的目标。
:::
