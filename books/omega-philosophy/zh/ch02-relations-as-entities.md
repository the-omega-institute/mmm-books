# 第二章 终结物自体：关系即实体、概念读出纤维与外延商核

> “无刀则无晶，关系即实体。余纤维不是‘缺失信息’的模糊隐喻，而是概念值固定以后仍可变化的完整依赖类型；这只证明相对于特定概念 $C$ 有未区分余量，绝不证明存在一个永远逃逸在一切关系之外的神秘物自体。”
> —— Auric，《形式概念动力学与构造性界面—余量哲学》（§6, §24）

在第一章砍掉外部第 3 点 $C$ 后，我们确立了无需外部坐标原点即可运转的无源比较流形。然而，传统形而上学立刻会退守到第二道防线：**“就算你用两子比较与关系网络穷尽了可观测的现象，那些被比较、被关系连接起来的‘东西本身’（Thing-in-Itself / Ding an sich）总得先独立存在吧？关系难道不是附着在实体之上的次生属性吗？”**

这道防线便是自洛克（John Locke）的“不可知实体托盘”至康德（Immanuel Kant）《纯粹理性批判》以来统治近代认识论两百余年的**物自体神像**。在康德看来，人类一切感性直观与知性范畴都只能触及现象界（Erscheinung）的关系表征；而在现象帷幕的背后，永远盘踞着一个既支撑现象、又在原则上不可被任何认知关系读出的“物自体”（Noumenon / Ding an sich）。

本章将运用形式概念动力学（Formal Concept Dynamics）、观测划分拓扑、黄金分割 Zeckendorf 实数编码线以及量子内积空间的几何商核定理，彻底拆毁物自体神像。我们将严格证明：所谓“现象背后的不可知余量”，在类型论与拓扑学中不过是**相对于单一粗粒化概念读出 $q_C : X \to B$ 的依值概念纤维（Concept Fiber）或正交残差子空间（Orthogonal Residual）**；而在外延商核与完备黄金分割编码线之下，对象的数学身份完全由其关系读出纤维所穷尽——**无刀则无晶，关系即实体**。

---

## 2.1 康德“物自体”的认识论死结与概念切割的反转

康德设立“物自体”的初衷，是为了给经验科学划定边界，防止独断论形而上学妄谈超越经验的对象。然而，当他把“现象”与“物自体”劈成两个截然异质的本体论领域时，却陷入了一个无法自圆其说的认识论死结：

一方面，如果物自体在定义上拒绝进入任何关系、拒绝响应任何观测探针与概念读出，那么“存在两个具有完全相同关系读出、但在物自体层面却不相同的对象 $x \ne y$”这一命题，在逻辑上究竟意味着什么？如果全宇宙一切可容许的作用、投影、内积与未来演化词在 $x$ 与 $y$ 上都给出分毫不差的结果，那么声称它们背后藏着两枚不同的“物自体灵魂”，就只是在能指层面贴上两张无法兑现的空头标签。

另一方面，人们之所以在日常经验与科学实践中产生“现象背后还有未穷尽之物”的强烈直觉，其真正根源并不是因为存在一个绝对不可知的物自体，而是因为**任何一次具体的概念读出 $q_C : X \to B$ 都是一把有限分辨率的切割之刀**。

当我们用一把只区分“质量大小”的概念之刀去切割状态空间 $X$ 时，同为 1 千克的铁球与铜球落入同一根读出纤维 $q_{\text{mass}}^{-1}(1\;\mathrm{kg})$；此时，颜色、晶格与磁化率构成了相对于 $q_{\text{mass}}$ 的“纤维内余量”。传统形而上学的致命谬误，是把**相对于单把概念之刀 $q_C$ 的未区分余量（Relative Fiber Remainder）**，错误地本体化为**逃逸于一切可能概念之刀以外的绝对物自体（Absolute Thing-in-Itself）**！

一旦看穿这一层偷换，主体、概念与实体的关系便发生哥白尼式的反转：不是先有一块自带天然接缝的神秘物自体，等着概念去被动临摹；而是概念读出 $q_C : X \to B$ 的切入（“刀”），在状态空间上诱导了不可分核与外延商类（“晶”）。没有概念与关系的切割，就没有离散可辨的晶体边界；而当概念族联合忠实（Jointly Faithful）时，关系读出本身就无余量地锁定了实体。

正如 Auric 在《形式概念动力学与构造性界面—余量哲学》（§24, §26, §29.2）中所精辟总结的：“不可分辨者同一原则是概念族联合忠实的条件，而不是脱离概念族的无条件逻辑律”；当某个读出概念 $S$ 在过程族 $\mathcal{F}$ 的演化下满足 $S(Fx) = S(x)$ 时，“$S$ 就是该过程族下的实体身份概念”，而商空间只保留实现像集 $\operatorname{Im}(q_C)$ 或对象上的分类等价类。我们可以将这一谱系跃迁总结为下表：

| 哲学传统与范式 | 对“现象 / 关系读出”的定位 | 对“实体 / 未区分余量”的定位 | 形式化诊断 |
| :--- | :--- | :--- | :--- |
| **洛克“性质托盘”论** | 依附于托盘表面的第一性与第二性性质 | 抽去一切性质后剩下的“不知何物”（I know not what） | 将抽空一切概念纤维后的空约束误认为独立实体 |
| **康德“物自体”二元论** | 感性与知性综合构成的经验现象界（Erscheinung） | 永远不可被任何概念读出的绝对物自体（Ding an sich） | 将相对于单一概念 $q_C$ 的纤维内余量错误绝对化 |
| **朴素唯名论** | 任意主观命名的语言符号标签 | 否认客观关系结构，视分类为纯粹约定 | 忽视了量子正交投影与禁邻自动机的内在几何刚性 |
| **零背景概念纤维哲学** | 概念之刀 $q_C : X \to B$ 切出的实现像 $\operatorname{Im}(q_C)$ 与可见投影 $P_{V_{\text{vis}}}$ | 特定读出值 $b$ 下的依值纤维 $\operatorname{ConceptFiber}(q_C,b)$ 与正交残差 $V_{\text{res}}$ | $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$；联合忠实读出下余量归零 |

---

## 2.2 依值概念纤维分解、划分拓扑不可分核与量子正交残差

为了将上述哲学洞见铸造为不可动摇的数学定理，我们在类型论与希尔伯特空间几何中同时考察一般概念读出、有限未来期望词以及归一化纯态记录的商核结构。

::: {.definition #def-phil-ch02-relational-extensional-entity title="概念读出、依值概念纤维与关系外延实体（ConceptFiber & Extensional Quotient）"}
设 $X$ 为状态类型，$B$ 为观测读出值类型。

1. **概念读出与依值概念纤维**：一个**概念**（`Concept X B`）定义为读出映射 $q_C : X \to B$。对任意给定的读出标签 $b \in B$，$q_C$ 在 $b$ 处的**依值概念纤维**（`ConceptFiber q_C b`）定义为由所有读出值等于 $b$ 的状态及其相等证据构成的依值对类型（$\Sigma$-类型）：
   $$\operatorname{ConceptFiber}(q_C, b) := \sum_{x : X} \big(q_C(x) = b\big) = \{x : X \mid q_C(x) = b\}.$$
2. **划分拓扑与读出不可分核**：在 $X$ 上由读出映射 $q_C : X \to B$ 拉回 $B$ 上的离散拓扑（$\bot$），所得诱导拓扑称为 $q_C$ 的**划分拓扑**（`partitionTopology q_C := TopologicalSpace.induced q_C ⊥`）。若两个状态 $x, y \in X$ 在该拓扑下属于完全相同的开集族，则称它们是**观测不可分的**（`Inseparable x y`）。
3. **关系外延实体（Extensional Entity under $q_C$）**：状态空间 $X$ 对读出不可分关系 $x \sim_{q_C} y \iff q_C(x) = q_C(y)$ 取商所得的等价类 $[x]_{q_C} \in X / {\sim_{q_C}}$（典范双射于实现像集 $\operatorname{Im}(q_C) \subseteq B$），称为概念 $q_C$ 切割下的**关系外延实体**。
:::

借由定义 [@def-phil-ch02-relational-extensional-entity]，我们可以将类型论中的依值纤维分解、拓扑学中的划分不可分核、量子代数中的未来期望词正交残差以及纯态单位 Gram 重叠判据统一收束为以下核心定理。

::: {.theorem #thm-phil-ch02-concept-fiber-and-partition-kernel title="依值概念纤维分解、划分拓扑不可分核与量子商核特征定理" lean="D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel D5/S3/Quantum/Algebra/FutureWordOrthogonalResidual.future_word_orthogonal_residual D5/S3/Quantum/PureState/UnitGramIndistinguishability.unit_gram_overlap_characterization"}
在 Lean 4 形式化体系中，关于概念读出、观测拓扑与内积空间商核的以下四项基本定律成立：

1. **依值概念纤维典范分解定理（`concept_fiber_decomposition`）**：对任意状态类型 $X$、读出类型 $B$ 与概念读出 $q_C : \operatorname{Concept} X B$，状态空间 $X$ 与其所有概念纤维的依值总空间（$\Sigma$-类型）之间存在典范类型等价（`Nonempty (X ≃ Σ b : B, ConceptFiber q_C b)`）：
   $$X \simeq \sum_{b : B} \operatorname{ConceptFiber}(q_C, b).$$
2. **划分拓扑不可分性与读出核严格等价定理（`partition_inseparable_iff_kernel`）**：对任意读出映射 $\operatorname{readout} : \operatorname{Concept} X B$ 及任意两状态 $x, y \in X$，它们在划分拓扑 `partitionTopology readout` 下拓扑不可分，当且仅当它们的读出值完全相等：
   $$\operatorname{Inseparable}_{\tau(\operatorname{readout})}(x, y) \iff \operatorname{readout}(x) = \operatorname{readout}(y).$$
3. **未来期望词正交残差与可见投影定理（`future_word_orthogonal_residual`）**：设 $E$ 为数域 $\mathbb{K} \in \{\mathbb{R}, \mathbb{C}\}$ 上的有限维内积空间，$\operatorname{effect} : \operatorname{Fin}(m+1) \to E$ 为有限观测效应族，$X : \operatorname{State} \to E$ 为状态表征映射。定义状态 $\rho$ 的未来期望词第 $i$ 分量为 $\langle X(\rho), \operatorname{effect}(i) \rangle_{\mathbb{K}}$，可见效应子空间为 $V_{\text{vis}} = \operatorname{span}_{\mathbb{K}}(\operatorname{range}(\operatorname{effect}))$，未来残差子空间为其正交补 $V_{\text{res}} = V_{\text{vis}}^\perp$。则对任意两状态 $\rho, \sigma \in \operatorname{State}$：
   $$\operatorname{futureExpectationWord}(\rho) = \operatorname{futureExpectationWord}(\sigma) \iff X(\rho) - X(\sigma) \in V_{\text{res}} \iff P_{V_{\text{vis}}}(X(\rho)) = P_{V_{\text{vis}}}(X(\sigma)),$$
   其中 $P_{V_{\text{vis}}}$ 为向可见效应子空间上的正交星投影（`starProjection`）。
4. **归一化纯态记录的单位 Gram 重叠同一律（`unit_gram_overlap_characterization`）**：在任意内积空间 $E$ 中，设 $\operatorname{record} : \operatorname{Index} \to E$ 为满足 $\forall i,\; \|\operatorname{record}(i)\| = 1$ 的归一化状态记录族。则两记录的标量内积重叠等于 $1$ 当且仅当两记录向量严格相等，且该条件在指标集 $\operatorname{Index}$ 上构成严格的等价关系：
   $$\big(\forall i, j,\; \langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1 \iff \operatorname{record}(i) = \operatorname{record}(j)\big) \;\land\; \operatorname{Equivalence}\big(\lambda i\, j \Rightarrow \langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1\big).$$
:::

::: proof
1. 在 `ConceptFiberDecomposition.lean` 中，定义正向映射 $x \mapsto \langle q_C(x), \langle x, \operatorname{rfl} \rangle \rangle$ 与逆向投影 $\langle b, \langle x, h \rangle \rangle \mapsto x$。由依值对类型的展开法则，两者的双向复合均定义性约化为恒等映射，故等价类型非空。
2. 在 `PartitionTopologyKernel.lean` 中，`partitionTopology readout` 的开集恰由 $B$ 中任意子集 $S \subseteq B$ 的原像 $\operatorname{readout}^{-1}(S)$ 构成。两点 $x, y$ 属于相同的原像开集族，当且仅当对单点集 $S = \{\operatorname{readout}(x)\}$ 亦有 $y \in \operatorname{readout}^{-1}(\{\operatorname{readout}(x)\})$，即 $\operatorname{readout}(x) = \operatorname{readout}(y)$。
3. 在 `FutureWordOrthogonalResidual.lean` 中，未来期望词相等意味着对所有 $i \in \operatorname{Fin}(m+1)$ 有 $\langle X(\rho) - X(\sigma), \operatorname{effect}(i) \rangle_{\mathbb{K}} = 0$。由内积线性性，这等价于差向量 $X(\rho) - X(\sigma)$ 正交于生成元集 $\operatorname{range}(\operatorname{effect})$ 张成的子空间 $V_{\text{vis}}$，即属于正交补 $V_{\text{res}} = V_{\text{vis}}^\perp$；在有限维完备子空间上，差向量属于正交补当且仅当两者在 $V_{\text{vis}}$ 上的正交投影 $P_{V_{\text{vis}}}(X(\rho))$ 与 $P_{V_{\text{vis}}}(X(\sigma))$ 完全重合。
4. 在 `UnitGramIndistinguishability.lean` 中，对单位向量 $u = \operatorname{record}(i)$ 与 $v = \operatorname{record}(j)$，直接展开范数恒等式 $\|u - v\|^2 = \|u\|^2 + \|v\|^2 - 2\operatorname{Re}\langle u, v \rangle_{\mathbb{K}} = 2 - 2\operatorname{Re}\langle u, v \rangle_{\mathbb{K}}$。当 $\langle u, v \rangle_{\mathbb{K}} = 1$ 时，$\|u - v\|^2 = 0 \implies u = v$；反之若 $u = v$ 则 $\langle u, u \rangle_{\mathbb{K}} = \|u\|^2 = 1$。由于 $\langle \operatorname{record}(i), \operatorname{record}(j) \rangle_{\mathbb{K}} = 1$ 严格等价于向量相等 $\operatorname{record}(i) = \operatorname{record}(j)$，它自然继承了相等关系的自反性、对称性与传递性。
:::

定理 [@thm-phil-ch02-concept-fiber-and-partition-kernel] 给了康德“物自体”最精确的数学解剖刀：

- 第 1 款与第 2 款告诉我们：任何概念读出 $q_C$ 都把世界 $X$ 无损地拆解为“外部可读标签 $b \in B$”与“标签固定后的纤维内部变元 $\operatorname{ConceptFiber}(q_C,b)$”。在划分拓扑 `partitionTopology` 下，拓扑不可分性（`Inseparable`）与读出商核 $\operatorname{readout}(x) = \operatorname{readout}(y)$ 严格重合。
- 第 3 款把这种“纤维内余量”在线性量子代数中具象化为**正交残差子空间 $V_{\text{res}} = V_{\text{vis}}^\perp$**：设内积空间为 $E = \mathbb{R}^3$，若当前观测仪器仅配备两个效应向量 $\operatorname{effect}(0) = e_1$ 与 $\operatorname{effect}(1) = e_2$，则可见效应子空间为水平面 $V_{\text{vis}} = \operatorname{span}(e_1, e_2)$，而未来残差子空间恰为垂直轴 $V_{\text{res}} = \mathbb{R} e_3$。两个状态 $\rho, \sigma$ 的未来期望词相等，当且仅当它们的水平可见投影完全重合（$P_{V_{\text{vis}}}(X(\rho)) = P_{V_{\text{vis}}}(X(\sigma))$），而其差向量 $X(\rho) - X(\sigma)$ 完全落入尚未被当前效应探针照亮的垂直正交补 $V_{\text{res}}$ 中。一旦增补第三把探针 $\operatorname{effect}(2) = e_3$，$V_{\text{vis}}$ 扩张为全空间 $E$，残差子空间立即坍缩为零子空间 $V_{\text{res}} = \{0\}$！
- 第 4 款则表明：一旦进入完备归一化的内积记录空间，只要两枚状态记录（`‖record i‖ = 1`）的内蕴标量重叠达到单位满分
  $$\langle \operatorname{record}(i),\, \operatorname{record}(j) \rangle_{\mathbb{K}} = 1,$$
  由柯西—施瓦茨等号条件与范数展开 $\|\operatorname{record}(i) - \operatorname{record}(j)\|^2 = 0$，它们之间就**没有任何残余的“物自体差异”**，状态记录向量本身严格同一（$\operatorname{record}(i) = \operatorname{record}(j)$）！注意这里的形式边界同样高度诚实：标量内积等于 $1$ 刻画的是含相位的严格记录向量相等（若要刻画射影射线等价，则需改用模平方 $|\langle u, v \rangle|^2 = 1$）。

---

## 2.3 无刀则无晶：黄金分割 Zeckendorf 实数线与禁邻自动机

既然单一有限分辨率的读出总会留下纤维内正交残差，那么是否存在一把**可数层级的离散语法之刀**，仅仅通过一层层合法的 0-1 离散切分，就能将连续统 $\mathbb{R}_{\ge 0}$ 中的每一个实数切割为单点纤维，使任何两个不同实数都无法躲进同一个“物自体黑箱”？

答案正是基于黄金分割比 $\varphi = \frac{1+\sqrt{5}}{2}$ 的 **Zeckendorf 实数编码线（Zeckendorf Real Thread）**与**二元禁邻自动机（Binary Zeckendorf Automaton）**。

在经典二进制或十进制小数展开中，$0.1000\dots$ 与 $0.0111\dots$（或 $0.5000\dots$ 与 $0.4999\dots$）存在边界重码歧义，原因在于基数 $2$ 的幂次缺乏内在的语法排斥力。而在斐波那契—黄金分割编码中，由于递推关系 $F_{k+2} = F_{k+1} + F_k$ 以及黄金代数方程 $\varphi^2 = \varphi + 1$，任何两个相邻的 $1$（即子串 `11`）都会自动向高位坍缩进位。

在 Lean 4 模块 `BinaryZeckendorfLanguage.lean` 中，这把“语法之刀”被精确实现为一个两状态部分确定性有限自动机（Partial DFA）`binaryZeckendorfBase`：

- **自动机状态集**：仅包含两个内部记忆状态——`previousZero`（上一拍读入的是 $0$ 或处于初态）与 `previousOne`（上一拍刚读入 $1$）。
- **部分转移函数（Partial Transition Table）**：
  - 在 `previousZero` 状态下：读入比特 $0$ 保持为 `some previousZero`；读入比特 $1$ 跃迁至 `some previousOne`。
  - 在 `previousOne` 状态下：读入比特 $0$ 安全复位为 `some previousZero`；**一旦读入比特 $1$（出现相邻双一 `11`），转移直接坍缩为未定义 `none`（语法拒绝）！**

正因为这道刚性的局部禁令，任何通过 `binaryZeckendorfBase` 检验的二元字都天然消除了进位重码。只要用这把禁止相邻双一（`NoAdjacentOnes`，禁 `11`）的语法之刀进行裁切，每一个自然数都唯一结晶为一串不含 `11` 的有限 0-1 晶格字；而当我们将这把刀沿着黄金尺度 $\lfloor \varphi^n x \rfloor_+$ 逐层推进至所有层级 $n \in \mathbb{N}$ 时，连续非负实数 $x \in \mathbb{R}_{\ge 0}$ 就被唯一锁定！

::: {.theorem #thm-phil-ch02-zeckendorf-thread-and-automaton title="黄金分割 Zeckendorf 实数编码线单射定理与二元禁邻自动机特征定理" lean="D5/S3/Observer/GoldenCoding/ZeckendorfRealThread.zeckendorf_real_thread_injective D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes"}
在 Lean 4 形式化体系中，关于二元 Zeckendorf 语法自动机与黄金分割实数编码线的以下两项核心定理成立：

1. **二元禁邻自动机合法性等价定理（`base_success_iff_noAdjacentOnes`）**：设 `binaryZeckendorfBase` 为从初态 `previousZero` 出发、在读入连续两个 $1$ 时发生转移未定义（拒绝）的部分确定性有限自动机（Partial DFA）。则对任意二元字 $\operatorname{word} \in \operatorname{List}(\operatorname{Fin} 2)$，该自动机成功停机于某合法状态，当且仅当该二元字满足局部禁邻约束 `NoAdjacentOnes word`（即链上任意相邻两比特满足 $a = 0 \lor b = 0$，不含子串 `11`）：
   $$\big(\exists \text{state},\; \operatorname{binaryZeckendorfBase.eval}(\operatorname{word}) = \operatorname{some}(\text{state})\big) \iff \operatorname{NoAdjacentOnes}(\operatorname{word}).$$
2. **黄金分割 Zeckendorf 实数编码线单射定理（`zeckendorf_real_thread_injective`）**：对任意非负实数 $x \in \mathbb{R}_{\ge 0}$（`NNReal`）与层级 $n \in \mathbb{N}$，定义第 $n$ 层黄金量化整数为 $\operatorname{goldenQuantization}(n, x) := \lfloor \varphi^n x \rfloor_+$（其中 $\varphi = \frac{1+\sqrt{5}}{2}$ 为 `Real.goldenRatio`），并令 $\operatorname{zeckendorfRealThread}(x)(n) := \operatorname{wEncoding}(\lfloor \varphi^n x \rfloor_+)$ 为其典范 Zeckendorf 字编码。则全层级编码线映射 $\operatorname{zeckendorfRealThread} : \mathbb{R}_{\ge 0} \to (\mathbb{N} \to \operatorname{WDigitString})$ 是严格单射：
   $$\operatorname{Function.Injective}(\operatorname{zeckendorfRealThread}), \quad \text{即} \quad \big(\forall n \in \mathbb{N},\; \operatorname{zeckendorfRealThread}(x)(n) = \operatorname{zeckendorfRealThread}(y)(n)\big) \implies x = y.$$
:::

::: proof
在 `BinaryZeckendorfLanguage.lean` 中，对二元字 $\operatorname{word}$ 的长度进行结构归纳：空字与单比特字显然不含相邻的 $1$ 且在 `binaryZeckendorfBase` 中从 `previousZero` 一步抵达合法状态；在归纳步中，当前状态为 `previousOne` 时唯有读入 $0$ 才返回 `some previousZero`，读入 $1$ 则返回 `none`，这与 `IsChain (fun a b => a = 0 ∨ b = 0)` 的首部转移条件完全等价，故 `base_success_iff_noAdjacentOnes` 得证。

在 `ZeckendorfRealThread.lean` 中，若两个非负实数 $x, y \in \mathbb{R}_{\ge 0}$ 具有相同的编码线 $\operatorname{zeckendorfRealThread}(x) = \operatorname{zeckendorfRealThread}(y)$，则对每一层级 $n \in \mathbb{N}$ 均有 $\operatorname{wEncoding}(\lfloor \varphi^n x \rfloor_+) = \operatorname{wEncoding}(\lfloor \varphi^n y \rfloor_+)$。由于自然数上的典范 Zeckendorf 编码 $\operatorname{wEncoding}$ 是单射，故对所有 $n \in \mathbb{N}$ 有 $\lfloor \varphi^n x \rfloor_+ = \lfloor \varphi^n y \rfloor_+$。由取整函数性质，$|\varphi^n x - \varphi^n y| < 1$，两边同除以 $\varphi^n > 0$ 得 $|x - y| < \varphi^{-n}$。由于黄金分割比 $\varphi = \frac{1+\sqrt{5}}{2} > 1$，当 $n \to \infty$ 时 $\varphi^{-n} \to 0$，在阿基米德实数域中这迫使 $|x - y| = 0$，即 $x = y$。
:::

---

## 2.4 黄金编码线分离算例与米田嵌入的哲学回响

让我们通过一个具体的数值算例，亲眼见证“无刀则无晶”的黄金编码线如何将两个极其接近的连续实数在有限层级上一刀切开，并随着层级延伸将纤维收缩为绝对单点。

::: {.example #ex-phil-ch02-golden-thread-separation title="黄金分割编码线对邻近实数的逐层切割与纤维单点化核算"}
考察两个邻近的非负实数 $x = 1$ 与 $y = 1 + \frac{1}{10} = 1.1$，其中黄金分割比 $\varphi = \frac{1+\sqrt{5}}{2} \approx 1.61803399$，斐波那契基底为 $(F_2, F_3, F_4, F_5, F_6) = (1, 2, 3, 5, 8)$。

- **第 $n = 0$ 层切割（分辨率 $\varphi^0 = 1$）**：
  $$\lfloor \varphi^0 x \rfloor_+ = \lfloor 1 \rfloor_+ = 1 = F_2 \mapsto \texttt{1}, \qquad \lfloor \varphi^0 y \rfloor_+ = \lfloor 1.1 \rfloor_+ = 1 = F_2 \mapsto \texttt{1}.$$
  在第 $0$ 层概念刀下，$x=1$ 与 $y=1.1$ 给出完全相同的 Zeckendorf 晶格字 $\texttt{1}$，它们处于同一根概念纤维 $\operatorname{ConceptFiber}(q_0, \texttt{1}) = [1, 2)$ 中，差值 $0.1$ 表现为尚未被第 $0$ 刀暴露的纤维内余量。
- **第 $n = 1, 2$ 层切割（分辨率 $\varphi^1 \approx 1.618,\; \varphi^2 = \varphi + 1 \approx 2.618$）**：
  当 $n=1$ 时，$\lfloor 1.618 \times 1 \rfloor_+ = 1 \mapsto \texttt{1}$，$\lfloor 1.618 \times 1.1 \rfloor_+ = \lfloor 1.7798 \rfloor_+ = 1 \mapsto \texttt{1}$（仍未分离）；
  当 $n=2$ 时，$\lfloor 2.61803 \times 1 \rfloor_+ = 2 = F_3 \mapsto \texttt{10}$，$\lfloor 2.61803 \times 1.1 \rfloor_+ = \lfloor 2.8798 \rfloor_+ = 2 = F_3 \mapsto \texttt{10}$（仍在同一纤维 $[2/\varphi^2, 3/\varphi^2) \approx [0.7639, 1.1459)$ 内）。
- **第 $n = 3$ 层切割（分辨率 $\varphi^3 = 2\varphi + 1 \approx 4.236068$）——分水岭出现！**
  $$\lfloor \varphi^3 x \rfloor_+ = \lfloor 4.236068 \times 1 \rfloor_+ = 4 = 3 + 1 = F_4 + F_2 \mapsto \texttt{101},$$
  $$\lfloor \varphi^3 y \rfloor_+ = \lfloor 4.236068 \times 1.1 \rfloor_+ = \lfloor 4.65967 \rfloor_+ = 4 \mapsto \texttt{101};$$
  继续推进至 **第 $n = 4$ 层（分辨率 $\varphi^4 = 3\varphi + 2 \approx 6.854102$）**：
  $$\lfloor \varphi^4 x \rfloor_+ = \lfloor 6.854102 \times 1 \rfloor_+ = 6 = 5 + 1 = F_5 + F_2 \mapsto \texttt{1001},$$
  $$\lfloor \varphi^4 y \rfloor_+ = \lfloor 6.854102 \times 1.1 \rfloor_+ = \lfloor 7.53951 \rfloor_+ = 7 = 5 + 2 = F_5 + F_3 \mapsto \texttt{1010}.$$
  在第 $n = 4$ 刀落下的瞬间，$x = 1$ 结晶为禁邻合法字 $\texttt{1001}$，而 $y = 1.1$ 结晶为禁邻合法字 $\texttt{1010}$（注意两字均严格遵守 `NoAdjacentOnes`，不含子串 `11`）！原本潜伏在纤维内部的 $0.1$ 余量被第 $4$ 层概念刀彻底切开。

我们将前五层（$n = 0, 1, 2, 3, 4$）的概念切割轨迹汇总如下：

| 黄金层级 $n$ | 放大倍率 $\varphi^n$ | $\lfloor \varphi^n \cdot 1.0 \rfloor_+$ | $x=1.0$ 的 Zeckendorf 晶格字 | $\lfloor \varphi^n \cdot 1.1 \rfloor_+$ | $y=1.1$ 的 Zeckendorf 晶格字 | 纤维分离状态 |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| $n = 0$ | $1.000000$ | $1 = F_2$ | $\texttt{1}$ | $1 = F_2$ | $\texttt{1}$ | 同纤维（未分离余量 $0.1$） |
| $n = 1$ | $1.618034$ | $1 = F_2$ | $\texttt{1}$ | $1 = F_2$ | $\texttt{1}$ | 同纤维（纤维宽度 $\approx 0.618$） |
| $n = 2$ | $2.618034$ | $2 = F_3$ | $\texttt{10}$ | $2 = F_3$ | $\texttt{10}$ | 同纤维（纤维宽度 $\approx 0.382$） |
| $n = 3$ | $4.236068$ | $4 = F_4 + F_2$ | $\texttt{101}$ | $4 = F_4 + F_2$ | $\texttt{101}$ | 临界同纤维（宽度 $\approx 0.236$） |
| **$n = 4$** | **$6.854102$** | **$6 = F_5 + F_2$** | **$\texttt{1001}$** | **$7 = F_5 + F_3$** | **$\texttt{1010}$** | **精确切开（晶体边界形成）** |

当层级 $n$ 遍取全体自然数 $\mathbb{N}$ 时，纤维直径 $\varphi^{-n} \to 0$，每一个实数都成为唯一一束无穷禁邻晶格线的交点，再无半点“不可知物自体”可以藏身。
:::

::: {.remark #rem-phil-ch02-kant-yoneda-literature title="思想史与数学史坐标：从康德物自体、莱布尼茨同一律到范畴论米田嵌入"}
将定理 [@thm-phil-ch02-concept-fiber-and-partition-kernel] 与 [@thm-phil-ch02-zeckendorf-thread-and-automaton] 置于现代数学与哲学史的坐标系中，我们可以清晰地看到三条思想脉络的终极汇合：

1. **对康德《纯粹理性批判》的构造性消解**：康德把“现象”与“物自体”设为绝对二元对立，是因为十八世纪的逻辑学缺乏**依值类型（Dependent Types）**与**商核拓扑（Quotient/Partition Topology）**的语言。在 `concept_fiber_decomposition` 的视角下，$X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$ 表明“现象标签 $b$”与“余量纤维 $\operatorname{ConceptFiber}(q_C,b)$”根本不是两个异质的世界，而是同一个状态空间在特定概念投影下的底空间与纤维丛分解。
2. **莱布尼茨“不可分辨者同一律”的严格条件化**：莱布尼茨曾将“不可分辨者同一”（Identity of Indiscernibles）奉为无条件形而上学公理。本章的形式定理给出了更诚实、更精确的判据：相对于非单射的粗粒化读出（如有限个效应向量 $\operatorname{effect}$），不可分辨性只给出模去正交残差 $V_{\text{res}}$ 的外延商等价（`partition_inseparable_iff_kernel` 与 `future_word_orthogonal_residual`）；唯有当概念读出族达到**联合忠实（Joint Faithfulness / Injectivity）**——正如全层级 Zeckendorf 黄金编码线（`zeckendorf_real_thread_injective`）或完备内积空间中的单位 Gram 重叠（`unit_gram_overlap_characterization`）——不可分辨才在本体上严格蕴涵 $x = y$。
3. **范畴论米田引理（Yoneda Lemma）与外延商核的本体论闭环**：在现代范畴论中，米田嵌入
   $$Y : \mathcal{C} \hookrightarrow [\mathcal{C}^{\mathrm{op}}, \mathbf{Set}], \qquad A \longmapsto \operatorname{Hom}_{\mathcal{C}}(-, A)$$
   证明了任何范畴对象 $A$ 在同构意义下完全由它与同范畴一切对象的态射关系函子所唯一决定。定理 [@thm-phil-ch02-concept-fiber-and-partition-kernel] 中的外延双射
   $$X / {\sim_{q_C}} \;\xrightarrow{\;\sim\;}\; \operatorname{Im}(q_C), \qquad [x]_{q_C} \longmapsto q_C(x)$$
   正是米田关系主义在概念动力学中的精确投影：
   - 当我们只持有一把粗粒化概念之刀 $q_C$ 时，被确立的实体就是商核等价类 $[x]_{q_C}$，而纤维 $\operatorname{ConceptFiber}(q_C, b)$ 则是尚未被当前概念切开的内部自由度；
   - 当我们持有一族联合单射的概念之刀——如定理 [@thm-phil-ch02-zeckendorf-thread-and-automaton] 中的全层级黄金分割编码线 $\operatorname{zeckendorfRealThread}$——每一根实现纤维都坍缩为单点集 $\{x\}$，关系读出序列本身即与对象 $x$ 严格同构。
   用本章的格言来说，这就是**“无刀则无晶，关系即实体”**：脱离了关系态射与概念读出纤维，既没有晶体的边界，也没有独立自存的物自体。

然而，当我们将外部原点 $C$（第一章）与不可知物自体（第二章）悉数清除之后，第三个、也是最顽固的二元问题随即浮出水面：**那把挥动概念之刀、执行读出与比较的“算子”或“心智”，难道不需要一块被动等待切割的“外部死底物”吗？如果连被动底物也一并废除，让关系之刀直接切割它自己，系统会崩溃为悖论，还是会涌现出稳定的自指不动点？** 这将我们直接引向第二卷第三章的无底物自指域。
:::
