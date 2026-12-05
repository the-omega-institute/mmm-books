# 1.1 太极生两仪：原子否定刚性、无不动点布尔对合与极性唯一性

《周易·系辞上传》开篇立论：“是故易有太极，是生两仪，两仪生四象，四象生八卦。”这一命题奠定了中国古典自然哲学与玄学本体论的最高纲领。魏晋之际，王弼在《周易略例·明彖》中提出“夫众不能治众，治众者，至寡者也”，并在《老子指略》中剖析“无”与“有”的生成关系：作为万有宗主的本体（太极／无）绝不与任何一个具体的经验局部并列，而一旦进入具体规定的现象界（有），事物必然在相互对待、彼此否定中成对显现。至北宋，周敦颐在《太极图说》中将这一本体分判表述得更为凝练：“太极动而生阳，动极而静，静而生阴，静极复动。一动一静，互为其根；分阴分阳，两仪立焉。”

从现代形式逻辑与离散代数的视角审视，王弼与周敦颐的论述指向了一个极为深刻的**基数刚性（Cardinality Rigidity）**问题：为什么从无差别的“太极”迈向有差别的规定性时，第一个稳定的分化层级必然是二元的“两仪”（$|X| = 2$），而不是三元、四元或无穷多元？在尚未预设数字 $2$ 与布尔代数 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 的一般状态集合 $X$ 上，怎样的纯粹定性否定公理会迫使状态空间退化且唯一锁定为二元极性结构？

本节在第一章总论的基础上，深入展开 `AtomicNegationRigidity`、`SingletonRelativeComplementCriterion`、`InvolutiveNegation`、`BooleanFlipNoFixedPoint` 与 `RelativeNegation` 五个形式化模块的内部代数机制，严格证明：只要要求“任一状态在全空间中的补集恰好收缩为唯一的异己对立状态”，宇宙的基数就被唯一锁定为 $2$，任何第三个互异状态的介入都会即刻摧毁单点对立的封闭性。

---

## 1.1.1 单元素相对补集公理与原子否定的代数构造

在一般集合论中，设全集（或给定论域）为 $\Omega \subseteq X$，对于其中任一具体状态 $t \in \Omega$，所有异于 $t$ 的状态构成相对补集
$$
\Omega \setminus \{t\} = \{y \in \Omega \mid y \neq t\}.
$$
在日常经验或多态系统中，“非 $t$”通常是一个边界模糊、包含众多异质选项的集合。例如在四季中，“非春”包含夏、秋、冬三季；在五行中，“非木”包含火、土、金、水四行。然而，“太极生两仪”所刻画的原初极性分化（动与静、刚与柔、阴与阳）具有一个独一无二的逻辑特征：**非此即彼，别无第三途**——否定一个状态 $t$，不仅排除了 $t$ 自身，而且直接、唯一地指向它的对立极 $s = \mathrm{neg}(t)$。

为了将“非此即彼”完全形式化，我们在 Lean 4 中把点态双向判据 $y \neq x \leftrightarrow y = \mathrm{neg}(x)$ 与集合论的单元素相对补集性质严格对齐。

::: {#def-xuan-ch01-s01-atomic-negation-and-singleton-complement .definition title="单元素补集否定、相对否定算子与布尔极性翻转"}
设 $X$ 为任意状态类型，我们在形式化库中定义以下四类核心结构与运算：

1. **原子否定与单元素补集性质（`AtomicNegation` 与 `SingletonComplementing`）**：映射 $\mathrm{neg} : X \to X$ 构成原子否定，若对一切 $x, y \in X$ 恒有
   $$
   y \neq x \;\Longleftrightarrow\; y = \mathrm{neg}(x);
   $$
   等价地，称映射 $\mathrm{neg} : X \to X$ 满足**单元素补集性质**（`SingletonComplementing neg`），若对每个状态 $x \in X$，单点集 $\{\mathrm{neg}(x)\}$ 恰好等于单点集 $\{x\}$ 在全空间 $X$ 中的集合论补集：
   $$
   \forall x \in X, \qquad \{\mathrm{neg}(x)\} = \{x\}^c.
   $$
2. **论域相对否定算子（`relativeNegation`）**：给定任意环境论域 $\Omega \subseteq X$ 与命题子集 $A \subseteq X$，$A$ 在论域 $\Omega$ 内部的**相对否定**定义为差集
   $$
   \mathrm{relativeNegation}(\Omega, A) := \Omega \setminus A = \{x \in \Omega \mid x \notin A\}.
   $$
3. **有限类型上的两仪基数（`Fintype.card X`）**：当状态空间 $X$ 装备有限类型实例 `[Fintype X]` 时，其状态总数记为 $\mathrm{Fintype.card}\;X \in \mathbb{N}$。
4. **标准布尔极性翻转（`boolFlip`）**：在二元布尔类型 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 上，极性翻转算子定义为 $\mathrm{boolFlip}(b) := !b$（即将 $\mathrm{false}$ 映为 $\mathrm{true}$，将 $\mathrm{true}$ 映为 $\mathrm{false}$）。
:::

定义 `[@def-xuan-ch01-s01-atomic-negation-and-singleton-complement]` 把传统玄学中“动极而静，静极复动，分阴分阳”的哲学直觉提炼为精确的集合论方程 $\{\mathrm{neg}(x)\} = \{x\}^c$：在两仪层面上，“否定”不是漫无目的的排斥，而是从单点 $\{x\}$ 到其唯一补集单点 $\{\mathrm{neg}(x)\}$ 的确定性跃迁。

---

## 1.1.2 两仪基数锁定定理与单元素相对补集充要判据

在第一章定理 `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` 中，我们已经看到原子否定自动蕴含无不动点性（$\mathrm{neg}(x) \neq x$）、二阶对合性（$\mathrm{neg}(\mathrm{neg}(x)) = x$）以及非空载体与 $\mathrm{Bool}$ 的双射等价。现在我们进一步追问：在有限类型算术与一般子集论域 $\Omega \subseteq X$ 中，这一结构如何直接锁定基数 $\mathrm{card}(X) = 2$，并与单元素补集方程实现双向互推？

::: {#thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.card_eq_two D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.compl_singleton_eq_singleton D5/S3/ConceptDynamics/InvolutionLogic/SingletonRelativeComplementCriterion.singleton_relative_complement_iff_two_point_universe" title="原子否定单点补集恒等式、二元基数锁定与二元论域相对补集充要判据"}
在形式化模块 `AtomicNegationRigidity` 与 `SingletonRelativeComplementCriterion` 中，以下三条定理严格成立：

1. **原子否定的单元素补集恒等式（`compl_singleton_eq_singleton`）**：对任意原子否定结构 $\mathrm{negation} : \mathrm{AtomicNegation}\,X$ 及任意状态 $x \in X$，单点集 $\{x\}$ 的全空间补集严格等于其否定态构成的单点集：
   $$
   \{x\}^c = \{\mathrm{negation.neg}(x)\}.
   $$
2. **有限非空原子否定空间的二元基数锁定定理（`card_eq_two`）**：若有限非空状态空间 $X$（满足 `[Fintype X]` 与 `[Nonempty X]`）上存在一个原子否定结构 $\mathrm{negation} : \mathrm{AtomicNegation}\,X$，则 $X$ 的基数必严格等于 $2$：
   $$
   \mathrm{Fintype.card}\;X = 2.
   $$
3. **单元素相对补集与二元两仪论域的充要等价律（`singleton_relative_complement_iff_two_point_universe`）**：对任意子集论域 $\Omega \subseteq X$ 及已给定的基态 $t \in \Omega$，基态 $t$ 在 $\Omega$ 中的相对补集 $\Omega \setminus \{t\}$ 退化为某个异于 $t$ 的单点集 $\{s\}$（其中 $s \in \Omega,\, s \neq t$），当且仅当整个论域 $\Omega$ 恰好是由 $t$ 与 $s$ 组成的二元两仪集合：
   $$
   \bigl(\exists s \in \Omega,\; s \neq t \;\wedge\; \Omega \setminus \{t\} = \{s\}\bigr) \;\Longleftrightarrow\; \bigl(\exists s \in \Omega,\; s \neq t \;\wedge\; \Omega = \{t, s\}\bigr).
   $$
:::

::: proof
第 (1) 款在 `AtomicNegation.compl_singleton_eq_singleton` 中对任意元素 $y \in X$ 展开集合外延性：$y \in \{x\}^c \leftrightarrow y \neq x$，由原子否定公理 `other_iff` 直接等价于 $y = \mathrm{negation.neg}(x) \leftrightarrow y \in \{\mathrm{negation.neg}(x)\}$。第 (2) 款在 `AtomicNegation.card_eq_two` 中调用双射构造 `equivBool negation` 建立类型等价 $X \simeq \mathrm{Bool}$，随后应用 `Fintype.card_congr` 将 $\mathrm{Fintype.card}\;X$ 化归为标准布尔类型基数 $\mathrm{Fintype.card}\;\mathrm{Bool} = 2$。第 (3) 款在 `singleton_relative_complement_iff_two_point_universe` 中：正向设 $\Omega \setminus \{t\} = \{s\}$，对任意 $x \in \Omega$ 按排中律分 $x = t$ 与 $x \neq t$ 讨论，若 $x \neq t$ 则 $x \in \Omega \setminus \{t\} = \{s\}$ 故 $x = s$，证得 $\Omega = \{t, s\}$；反向设 $\Omega = \{t, s\}$ 且 $s \neq t$，直接验证从 $\{t, s\}$ 中剔除 $\{t\}$ 恰好余下唯一元素 $\{s\}$。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]`（第 (3) 款）给出了一个极其透彻的本体论判据：不论外围潜在背景空间 $X$ 有多么庞大，只要我们在某个闭合论域 $\Omega \subseteq X$ 中确立了一个基准态 $t \in \Omega$（如“阳”或“动”），并要求其在此论域内的余集 $\Omega \setminus \{t\}$ 凝聚为唯一确定的配对态 $\{s\}$（如“阴”或“静”），那么该闭合论域 $\Omega$ 在逻辑上就只能是二元集合 $\{t, s\}$。

---

## 1.1.3 三态阻塞定理、无不动点布尔翻转与论域扩张方程

如果有人试图在保持“每一状态皆有唯一单点补集对立面”的前提下，向系统引入第三个互异状态（例如在阴阳之外假设某种独立的第三极 $z$），会发生什么？如果我们将论域从原本的二元两仪空间 $\Omega_{\mathrm{old}}$ 扩张为包含更多现象的更大论域 $\Omega_{\mathrm{new}}$，原本的相对否定又会如何变化？

下面的定理从反面与动态扩张两个角度给出了严密的代数封锁线。

::: {#thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip .theorem lean="D5/S3/ConceptDynamics/Negation/InvolutiveNegation.no_singletonComplementing_of_three_distinct D5/S3/ConceptDynamics/GovernanceFixedPoint/BooleanFlipNoFixedPoint.bool_flip_has_no_fixed_point D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion" title="三互异点对单点补集否定的代数阻塞、布尔翻转无不动点律与相对否定扩张方程"}
在模块 `InvolutiveNegation`、`BooleanFlipNoFixedPoint` 与 `RelativeNegation` 中，以下三条定理严格成立：

1. **三互异状态对单元素补集否定的不可能性阻塞（`no_singletonComplementing_of_three_distinct`）**：若状态空间 $X$ 中存在三个两两互异的状态 $x, y, z \in X$（满足 $x \neq y$、$y \neq z$ 且 $x \neq z$），则 $X$ 上绝不存在任何满足单元素补集性质的否定映射 $\mathrm{neg} : X \to X$：
   $$
   (x \neq y \;\wedge\; y \neq z \;\wedge\; x \neq z) \;\Longrightarrow\; \neg\,\exists\,\mathrm{neg} : X \to X,\; \mathrm{SingletonComplementing}\;\mathrm{neg}.
   $$
2. **标准布尔极性翻转的全局无不动点律（`bool_flip_has_no_fixed_point`）**：在二元两仪载体 $\mathrm{Bool}$ 上，极性翻转算子 $\mathrm{boolFlip}$ 不容许任何自同不动点（即不存在既阴且阳、自身等于自身否定的平衡死点）：
   $$
   \neg\,\exists\,\mathrm{status} : \mathrm{Bool},\; \mathrm{status} = \mathrm{boolFlip}(\mathrm{status}).
   $$
3. **论域扩张下的相对否定分解方程（`relative_complement_expansion`）**：设命题子集 $P \subseteq \Omega_{\mathrm{old}}$ 且旧论域包含于新论域 $\Omega_{\mathrm{old}} \subseteq \Omega_{\mathrm{new}} \subseteq X$，则 $P$ 在新论域中的相对否定严格等于其在旧论域中的相对否定与新增论域差集 $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$ 的并集：
   $$
   \mathrm{relativeNegation}(\Omega_{\mathrm{new}}, P) = \mathrm{relativeNegation}(\Omega_{\mathrm{old}}, P) \cup (\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}).
   $$
:::

::: proof
第 (1) 款在 `no_singletonComplementing_of_three_distinct` 中采用反证法：假设存在满足 $\forall u,\, \{\mathrm{neg}(u)\} = \{u\}^c$ 的算子 $\mathrm{neg}$。对基点 $x$ 而言，因 $y \neq x$ 故 $y \in \{x\}^c = \{\mathrm{neg}(x)\}$，从而 $y = \mathrm{neg}(x)$；同理因 $z \neq x$ 故 $z \in \{x\}^c = \{\mathrm{neg}(x)\}$，从而 $z = \mathrm{neg}(x)$。联立两式得 $y = \mathrm{neg}(x) = z$，与假设 $y \neq z$ 直接矛盾！第 (2) 款在 `bool_flip_has_no_fixed_point` 中对 $\mathrm{status} \in \{\mathrm{false}, \mathrm{true}\}$ 作二元穷举分析（`cases status`）：当 $\mathrm{status} = \mathrm{false}$ 时 $\mathrm{boolFlip}(\mathrm{false}) = \mathrm{true} \neq \mathrm{false}$；当 $\mathrm{status} = \mathrm{true}$ 时 $\mathrm{boolFlip}(\mathrm{true}) = \mathrm{false} \neq \mathrm{true}$，两种情形均导出矛盾。第 (3) 款在 `relative_complement_expansion` 中对任意元素 $x \in X$ 展开成员关系：因 $P \subseteq \Omega_{\mathrm{old}} \subseteq \Omega_{\mathrm{new}}$，任何属于新增区域 $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$ 的点必不属于 $P$，故 $(\Omega_{\mathrm{old}} \setminus P) \cup (\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}) = \Omega_{\mathrm{new}} \setminus P$。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]` 的第 (1) 款与第 (3) 款共同解释了易学从“两仪”迈向“四象、八卦”的必然构造方式：

- 根据第 (3) 款，一旦状态空间从二元论域 $\Omega_{\mathrm{old}} = \{0, 1\}$ 扩张为包含新状态的 $\Omega_{\mathrm{new}}$（即 $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}} \neq \varnothing$），任何单点 $P = \{t\}$ 的相对否定都会额外吸纳新增区域 $\Omega_{\mathrm{new}} \setminus \Omega_{\mathrm{old}}$，从而不再是单点集；
- 根据第 (1) 款，任何包含 $3$ 个或更多状态的单一扁平集合都无法维持全局单点补集否定。因此，为了在多态系统中继续保持二元阴阳极性的完备对待，系统**不能**靠在同一个一维集合中简单堆砌第 $3, 4, \dots$ 个扁平状态，而**必须**采用笛卡尔乘积（张量积）$\mathrm{Bool} \times \mathrm{Bool} \times \cdots \times \mathrm{Bool} = \mathbb{F}_2^n$——让每一个独立的坐标轴（每一爻）各自维持严格的二元原子否定！这正是“太极生两仪，两仪生四象，四象生八卦”在代数上必须走 $2^1 \to 2^2 \to 2^3$ 乘积幂次阶梯的根本原因。

第 (2) 款只说明翻转一步不会停在原处。若把阴阳互易看作逐拍推进的演化，还需要知道它回到原态要走几步：两步之内必然复归，而且两步已是最短的回归时间。

::: {#thm-xuan-ch01-s01-boolean-flip-minimal-period-two .theorem lean="D5/S1/Dynamics/PeriodicOrbits/BooleanReversal.boolean_reversal_has_minimal_period_two" title="布尔翻转演化的精确最小周期二定理"}
对任意布尔状态 $\mathrm{state} \in \mathrm{Bool}$，布尔否定映射 $\mathrm{Bool.not}$ 在该点的最小正周期恰为 $2$：

$$
\operatorname{Function.minimalPeriod}(\mathrm{Bool.not},\, \mathrm{state}) = 2.
$$
:::

::: proof
先对 $\mathrm{state} \in \{\mathrm{false}, \mathrm{true}\}$ 逐一计算，得到 $\mathrm{Bool.not}^{[2]}(\mathrm{state}) = \mathrm{state}$，即该点是 $2$-周期点，因而最小周期为正。若最小周期等于 $1$，该点就是 $\mathrm{Bool.not}$ 的不动点，与 $\mathrm{Bool.not}(b) \neq b$ 矛盾。最小周期整除 $2$、为正且不等于 $1$，故等于 $2$。完整证明由 Lean 内核检查。
:::

---

## 1.1.4 二元两仪与三元集合上的单点补集对比手工算例

下面我们通过显式的有限集合运算，直观检验二元空间与三元空间在单点补集和论域扩张下的截然不同表现。

::: {#ex-xuan-ch01-s01-two-point-vs-three-point-complement-audit .example title="二元两仪论域 Ω₂ = {0, 1} 与三元扩张论域 Ω₃ = {0, 1, 2} 的相对否定及碰撞核验（NUM）"}
设背景空间包含三个符号 $X = \{0, 1, 2\}$，考察旧论域（两仪空间）$\Omega_2 = \{0, 1\}$ 与扩张后的新论域（三才／三态空间）$\Omega_3 = \{0, 1, 2\}$：

1. **在二元两仪论域 $\Omega_2 = \{0, 1\}$ 上的封闭原子否定**：
   计算每个单点子集在 $\Omega_2$ 中的相对否定 $\mathrm{relativeNegation}(\Omega_2, \{x\}) = \Omega_2 \setminus \{x\}$：
   $$
   \Omega_2 \setminus \{0\} = \{1\}, \qquad \Omega_2 \setminus \{1\} = \{0\}.
   $$
   每一个单点集的相对补集都是唯一的异己单点集。定义 $\mathrm{neg}(0) = 1$、$\mathrm{neg}(1) = 0$，则对一切 $x \in \Omega_2$ 恒有 $\mathrm{neg}(x) \neq x$ 且 $\mathrm{neg}(\mathrm{neg}(x)) = x$，满足定理 `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]` 的全部结论。

2. **在三元扩张论域 $\Omega_3 = \{0, 1, 2\}$ 上的论域扩张分解与碰撞阻塞**：
   令命题子集为 $P = \{0\} \subseteq \Omega_2 \subseteq \Omega_3$。应用定理 `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`（第 (3) 款）的相对否定扩张公式：
   $$
   \mathrm{relativeNegation}(\Omega_3, \{0\}) = \mathrm{relativeNegation}(\Omega_2, \{0\}) \cup (\Omega_3 \setminus \Omega_2) = \{1\} \cup \{2\} = \{1, 2\}.
   $$
   此时，$\{0\}$ 在 $\Omega_3$ 中的补集基数为 $|\{1, 2\}| = 2 \neq 1$。若强行假设存在算子 $\mathrm{neg} : \Omega_3 \to \Omega_3$ 满足 $\{\mathrm{neg}(0)\} = \Omega_3 \setminus \{0\} = \{1, 2\}$，则因 $1 \in \{1, 2\}$ 与 $2 \in \{1, 2\}$ 必须同时等于单点集生成元 $\mathrm{neg}(0)$，立即推出荒谬等式
   $$
   1 = \mathrm{neg}(0) = 2 \quad (\text{矛盾！}),
   $$
   逐字印证了定理 `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`（第 (1) 款）中的三点阻塞机制。

3. **二元对合映射的唯一性清点**：
   在 $\Omega_2 = \{0, 1\}$ 的全部 $2^2 = 4$ 个自映射中：

| 自映射 $f : \{0,1\} \to \{0,1\}$ | $f(0)$ | $f(1)$ | 是否对合（$f^2 = \mathrm{id}$） | 是否无不动点（$\forall x,\, f(x)\neq x$） | 是否构成原子否定 `AtomicNegation` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $f_{\mathrm{const},0}$（常值阴） | $0$ | $0$ | 否（$f^2(1)=0\neq 1$） | 否（$f(0)=0$） | 否 |
| $f_{\mathrm{const},1}$（常值阳） | $1$ | $1$ | 否（$f^2(0)=1\neq 0$） | 否（$f(1)=1$） | 否 |
| $\mathrm{id}$（恒等映射） | $0$ | $1$ | 是（$\mathrm{id}^2 = \mathrm{id}$） | 否（$0,1$ 皆为不动点） | 否 |
| $\mathrm{boolFlip}$（阴阳互易） | $1$ | $0$ | **是**（$\mathrm{boolFlip}^2 = \mathrm{id}$） | **是**（无任何不动点） | **是（唯一解 ✓）** |

核验完毕：在二元状态空间上，除了恒等映射外，无不动点的布尔翻转 $\mathrm{boolFlip}$ 是唯一的对合自同构，也是唯一的原子否定结构。
:::

::: {#rem-xuan-ch01-s01-zhoudunyi-taijitushuo-and-polarity-uniqueness .remark title="玄学与理学评注：周敦颐《太极图说》“一动一静，互为其根”与极性唯一性"}
周敦颐在《太极图说》中写道：“太极动而生阳，动极而静，静而生阴，静极复动。一动一静，互为其根；分阴分阳，两仪立焉。”朱熹在《太极图说解》中注云：“静者为主而动者为客，动静无端，阴阳无始。”借助本节的形式化定理，我们可以清晰地解读这段经典话语中的三层代数意涵：

1. **“动而生阳，静而生阴”与无不动点律（`neg_ne`、`bool_flip_has_no_fixed_point`）**：在现象分化层面，状态永远处于动（阳）或静（阴）的极性之中，不存在一个停留在二元状态空间内部的静止不动点（$\neg\exists b \in \mathrm{Bool},\, b = !b$）。
2. **“动极而静，静极复动，互为其根”与自动对合律（`involutive`）**：阳之极限（否定）即是阴，阴之极限（再否定）复归于阳（$\mathrm{neg}(\mathrm{neg}(x)) = x$）；由 [@thm-xuan-ch01-s01-boolean-flip-minimal-period-two]，这一“复动”的最短回归时间恰为两拍。两仪并非两个孤立的实体，而是同一个对合算子 $\mathrm{neg}$ 相互生成的闭环。
3. **“分阴分阳，两仪立焉”与二元基数刚性（`card_eq_two`、`no_singletonComplementing_of_three_distinct`）**：由于唯独二元集合 $\{t, s\}$ 能够使“非动即静、非静即动”（$\Omega \setminus \{t\} = \{s\}$）严丝合缝地成立，两仪的“二”不是人为挑选的经验数字，而是单元素相对补集公理在逻辑上的唯一不动基数。
:::
