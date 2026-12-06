# 第一章 缘起法界与华严因陀罗网：依赖拓扑、有限支集实现与局部粘合阻断

在比较宗教学与形而上学的历史长河中，佛教哲学对人类思想最独特的贡献，在于它彻底拒绝以“孤立、常住、自足的实体（自性，*svabhāva*）”作为世界秩序的根基，转而将一切经验现象、认知概念与因果律建立在**条件依存关系（缘起，*pratītyasamutpāda*）**之上。从早期巴利圣典《中部》《相应部》所确立的“此有故彼有，此生故彼生；此无故彼无，此灭故彼灭”四句缘起总纲，到中国唐代华严宗三祖法藏大师（643–712）在《华严一乘教义分齐章》（《华严五教章》）与《华严金师子章》中借帝释天宫殿**因陀罗网（Indra's Net）**所构建的“主伴重重、相即相入”的法界缘起论，佛教思想家实际上提出了一套极其精密的关系本体论与条件拓朴学。

然而，若仅停留在文学譬喻层面，“万物互为因缘”与“一珠映万珠”极易被误解为模糊的整体论口号，甚至掩盖了三个关乎缘起论生死存亡的形式结构追问：

1. **条件传播的拓扑与代数法则是什么？** 当一个现象或概念读出依赖于另一组条件时，这种依赖关系在拓扑空间与映射因式分解上究竟服从怎样的开集传播律与合成推理规则？
2. **众缘和合（集谛）与断缘止息（灭谛）的精确组合对偶是什么？** 当同一苦果或结论可以由多组不同的极小条件支集（Minimal Proof Supports）共同引发时，修行或干预必须移除怎样的条件割集（Source Cut），才能确保该结果彻底止息？
3. **局部宝珠的相互映现何时能粘合为全局法界，何时又会遭遇全局阻断？** 在因陀罗网中，如果每一对相邻局部视角都在各自交叠处保持完全相容的局部法则，这是否自动保证存在一个无矛盾的全局状态？

本章摒弃一切将因陀罗网附会为基本粒子物理或连续统场论的做法，直接从离散序拓扑、范畴因式分解、有限超图支集与上同调粘合理论出发，建立缘起法界与因陀罗网的形式化模型（`MODEL`），并以六条经 Lean 4 内核形式化验证的定理（`LEAN ✓`）给出上述三大追问的严格解答。

## 1.1 缘起可达性的 Alexandrov 依赖拓扑与概念因式分解规则

早期佛教缘起公式的前半联——“此有故彼有，此生故彼生（*imasmiṃ sati idaṃ hoti, imass' uppādā idaṃ uppajjati*）”——刻画了条件支集向后续果法的正向传播；后半联——“此无故彼无，此灭故彼灭（*imasmiṃ asati idaṃ na hoti, imassa nirodhā idaṃ nirujhati*）”——则刻画了上游基底条件的缺失对下游果法的阻断。

在我们的形式化比较模型（**`MODEL`**）中，设条件与法相的节点集合为 $V$，其上的自反、传递依赖可达关系记为 $\mathrm{relation} : V \to V \to \mathrm{Prop}$（例如由有向条件边 $\mathrm{edge}$ 生成的可达预序 $\mathrm{Reachable}(\mathrm{edge})$），其中 $\mathrm{relation}(x, y)$ 表示“节点 $y$ 在生成或成立上受节点 $x$ 的顺次缘起支托”。这一预序在 $V$ 上自然诱导出 **Alexandrov 上集依赖拓扑（Upper-Set Dependency Topology）**：一个子集 $U \subseteq V$ 被定义为开集（`IsOpen`），当且仅当它对顺向缘起传播封闭：

$$
\operatorname{IsOpen}(U) \iff \forall x, y \in V,\ \big(x \in U \land \mathrm{relation}(x, y) \implies y \in U\big).
$$

在此拓扑下，任给一处缘起支点 $x \in V$，其顺向果法锥（上集）与逆向因缘锥（下集）分别定义为：

$$
\operatorname{upset}(\mathrm{relation}, x) = \{y \in V \mid \mathrm{relation}(x, y)\}, \qquad \operatorname{downset}(\mathrm{relation}, x) = \{y \in V \mid \mathrm{relation}(y, x)\}.
$$

形式化声明 `upset_isOpen`（**`LEAN ✓`**）直接根据传递性证明：对任意 $x \in V$，主上集 $\operatorname{upset}(\mathrm{relation}, x)$ 恒为依赖拓扑中的开邻域。[第 1.1 节](ch01-s01-pratityasamutpada-dependency-posets-and-minimal-cutsets.md)进一步证明它是包含 $x$ 的最小开集；与之对偶，单点集 $\{x\}$ 的拓扑闭包恰好等于其逆向因缘下集 $\overline{\{x\}} = \operatorname{downset}(\mathrm{relation}, x)$（[@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization]）。这意味着：在依赖拓扑中，任何包含果法 $x$ 的开集都必须回溯性地容纳其上游依赖条件，而从条件 $x$ 生起的全部下游效应则构成一个完整的开集扇区。

当我们将视野从离散节点转向认识论上的**概念读出（Concept Readout）**——即把对底层状态空间 $X$ 的某种观察、分类或名言施设表示为映射 $q_A : X \to A$——“概念 $q_B$ 依待于概念 $q_A$ 而立”在数学上就被精确表述为**精化与因式分解（Refinement by Factorization）**：

$$
\operatorname{Refines}(q_B, q_A) \iff \exists f : A \to B,\ q_B = f \circ q_A.
$$

若进一步定义两个概念读出的规范乘积交汇（联合读出）为 $\operatorname{conceptJoin}(q_A, q_B) : X \to A \times B$，$x \mapsto (q_A(x), q_B(x))$，形式化定理 `basic_dependency_rules`（**`LEAN ✓`**）一次性验证了概念因式分解依赖所服从的**七条基本依赖推理律**（关系数据库理论中 Armstrong 公理系在任意类型读出上的泛化）：

1. **自反律（Reflexivity）**：$\operatorname{Refines}(q_A, q_A)$；
2. **联合投影律（Join Projections）**：$\operatorname{Refines}(q_A, \operatorname{conceptJoin}(q_A, q_B))$ 且 $\operatorname{Refines}(q_B, \operatorname{conceptJoin}(q_A, q_B))$；
3. **传递律（Transitivity）**：$\operatorname{Refines}(q_B, q_A) \land \operatorname{Refines}(q_C, q_B) \implies \operatorname{Refines}(q_C, q_A)$；
4. **增广律（Augmentation）**：$\operatorname{Refines}(q_B, q_A) \implies \operatorname{Refines}(\operatorname{conceptJoin}(q_B, q_C), \operatorname{conceptJoin}(q_A, q_C))$；
5. **合并律（Merge）**：$\operatorname{Refines}(q_B, q_A) \land \operatorname{Refines}(q_C, q_A) \implies \operatorname{Refines}(\operatorname{conceptJoin}(q_B, q_C), q_A)$；
6. **分解律（Decomposition）**：$\operatorname{Refines}(\operatorname{conceptJoin}(q_B, q_C), q_A) \implies \operatorname{Refines}(q_B, q_A) \land \operatorname{Refines}(q_C, q_A)$；
7. **伪传递律（Pseudotransitivity）**：$\operatorname{Refines}(q_B, q_A) \land \operatorname{Refines}(q_D, \operatorname{conceptJoin}(q_B, q_C)) \implies \operatorname{Refines}(q_D, \operatorname{conceptJoin}(q_A, q_C))$。

在比较宗教学模型（**`MODEL`**）中，这七条规则表明：“诸法相依”绝非不可捉摸的玄谈，而是严格服从乘积泛性质与态射复合的代数演算——每当一个复合名相 $q_D$ 依赖于中间缘起支 $q_B$ 与助缘 $q_C$ 的和合（$\operatorname{conceptJoin}(q_B, q_C)$），而 $q_B$ 自身又由更根本的因缘 $q_A$ 所决定时，伪传递律便保证 $q_D$ 的成立可沿因式分解链严格回溯至 $(q_A, q_C)$。

## 1.2 集谛与灭谛的组合刻画：有限支集模式实现与源割集命中对偶

在阿毗达磨（Abhidharma）与中观、华严的缘起分析中，任何一法的生起皆非“单因单果”，而是由多条助缘构成的**支集（Support Set）**协同成就；且同一果法往往具有多条并行的成因路径（例如苦蕴既可由贪爱支集引发，亦可由嗔恚或慢执支集引发）。

为了在形式化层面刻画这种“有限条件支集族”，设候选条件索引为 $\mathrm{Fin}\,n$，其子集族 $\mathcal{F} \subseteq \mathcal{P}(\mathrm{Fin}\,n)$ 满足**有限可达并集支集模式（`Pattern F`）**的三条公理：

$$
\emptyset \in \mathcal{F}, \qquad \forall A, B \in \mathcal{F},\ A \cup B \in \mathcal{F}, \qquad \forall A \in \mathcal{F},\ \big(A \neq \emptyset \implies \exists x \in A,\ A \setminus \{x\} \in \mathcal{F}\big).
$$

第三条“逐步可剥离性（Accessibility）”具有深刻的缘起论意涵：任何一个合法的复合条件支集 $A \in \mathcal{F}$，都不是从虚空中突然跳出的不可分整体，而是可以从空支集 $\emptyset$ 出发、沿着无环的严格依赖阶梯（Strict Dependency Rank）逐一添入合法助缘而渐次生成的。形式化定理 `finite_support_pattern_realization`（**`LEAN ✓`**）严格证明：对任意满足 `Pattern F` 的有限支集族 $\mathcal{F}$，都存在一个由普通命题逻辑语法 `Formula`（含原子变量、假值 $\bot$ 与蕴涵 $\to$）和可判定合法证明符号 `ProofSymbol F` 构成的显式命题证明核 `kernel F`，它不仅满足源可靠性、可证支集见证性与无矛盾性（`SourceLaws (kernel F)`），而且其认证支集族 $\operatorname{supportFamily}(\mathrm{kernel}\,F)$ **不增不减地精确实现** $\mathcal{F}$ 中每一支集在重言式嵌入 $e(x) = (\mathrm{atom}\,x \to \mathrm{atom}\,x)$ 下的像集！

更进一步，这一支集结构直接导出了佛教四圣谛中**集谛（*samudaya*，苦之生成支集）**与**灭谛（*nirodha*，苦之断除止息）**之间的核心组合对偶定理。设有限条件源集合为 $\mathrm{Source}$，单调可证性（或果法生起谓词）为 $\mathrm{provable} : \mathrm{Finset}\,\mathrm{Source} \to \mathrm{Prop}$（满足 $S_1 \subseteq S_2 \land \mathrm{provable}(S_1) \implies \mathrm{provable}(S_2)$）。我们定义：

- **极小证明支集（`IsMinimalProofSupport provable S`）**：条件集 $S$ 足以令果法生起（$\mathrm{provable}(S)$），且其任何真子集 $S' \subsetneq S$ 均不足以令该果法生起（$\neg\mathrm{provable}(S')$）；
- **源割集 / 断灭集（`IsSourceCut provable R`）**：当从全集 $\mathrm{univ}$ 中移除（断除）条件子集 $R$ 后，剩余条件不再能引发该果法，即 $\neg\mathrm{provable}(\mathrm{univ} \setminus R)$；
- **全极小支集命中集（`HitsEveryMinimalProofSupport provable R`）**：对每一个极小证明支集 $S$，移除集 $R$ 与 $S$ 的交集均非空（$(R \cap S).\mathrm{Nonempty}$）。

形式化定理 `source_cutset_hitting_duality`（**`LEAN ✓`**）证明了**源割集与极小支集命中集的精确对偶律**：在任何有限单调溯源系统中，移除集 $R$ 构成止息果法的源割集，**当且仅当** $R$ 命中了该果法的每一个极小证明支集；因此，系统的证明韧性（最小割集基数 `proofResilience`）严格等于极小支集超图的最小命中集基数（`minimumHittingCardinality`）。在比较宗教学模型（**`MODEL`**）中，这一定理为“为何局部断恶往往不能止息轮回苦果，唯有在根本处截断所有极小因缘支集（如断除作为共同支点的无明或渴爱）方能证得灭谛”提供了严丝合缝的超图对偶证明。

## 1.3 华严因陀罗网的局部映现与全局粘合阻断

现在我们转向法藏大师在《华严五教章》与《华严金师子章》中极力阐发的**因陀罗网境界**。华严宗主张“一即一切，一切即一”：帝网中的每一颗摩尼宝珠都作为一面局部视角之镜，将全网的状态收纳于自身的映现之中。在形式化模型（**`MODEL`**）里，我们应当如何严格区分“从统一法界投射出的局部视角重构”与“无全局基底的局部相容拼贴”？

一方面，设存在一个统一的全局状态域 $X$，而某颗宝珠（或某个局部观察视角）的读出映射为 $q : X \to B$。对于每一个局部读出值 $b \in B$，其对应的**概念纤维（Concept Fiber）**定义为该读出值下的全部候选状态子类型：

$$
\operatorname{ConceptFiber}(q, b) = \{x : X \mid q(x) = b\}.
$$

形式化定理 `whole_dependent_fiber_form`（**`LEAN ✓`**）给出了**规范依值纤维等价（Canonical Dependent-Fiber Equivalence）** $X \simeq \Sigma_{b : B} \operatorname{ConceptFiber}(q, b)$：正向映射将任意全局状态 $x \in X$ 精确记录为其局部宝珠读出 $q(x)$ 与其在对应纤维中的带证位置 $\langle x, \mathrm{rfl}\rangle$ 的依值对 $\langle q(x), \langle x, \mathrm{rfl}\rangle\rangle$；逆向映射则从该依值对中直接恢复原始全局状态 $x$。这表明：只要一颗局部宝珠不仅记录了粗粒度的表层读出 $b = q(x)$，而且在纤维内部完整保留了区分同纤维其他状态的内部条件坐标，那么局部依值纤维总空间与全局法界 $X$ 在类型论上就是严格同构的。

另一方面，如果不存在预先给定的全局状态 $x \in X$，而只有分布在各个局部宝珠对之间的**局部相容法则（Pairwise Compatible Local Laws）**，我们能否总把这些局部映现粘合（Glue）为一个统一的全局状态？形式化定理 `compatible_local_laws_can_lack_global_state`（**`LEAN ✓`**）给出了一个极具警示意义的反例：考虑由三颗布尔宝珠 $(x_1, x_2, x_3) \in \mathrm{Bool}^3$ 构成的三角环网，令同相局部律为 $\mathrm{sameLaw} = \{(u, v) \in \mathrm{Bool}^2 \mid u = v\}$，反相局部律为 $\mathrm{differentLaw} = \{(u, v) \in \mathrm{Bool}^2 \mid u \neq v\}$。

| 局部宝珠对 / 交叠节点 | 施加的局部关系法则 | 允许的局部布尔状态对 | 左边缘单节点投影 $\pi_1$ | 右边缘单节点投影 $\pi_2$ | 全局三元组粘合可解性 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 宝珠对 $(x_1, x_2)$ | $\mathrm{sameLaw}\ (x_1 = x_2)$ | $\{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | 局部完全自洽 |
| 宝珠对 $(x_2, x_3)$ | $\mathrm{sameLaw}\ (x_2 = x_3)$ | $\{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | 局部完全自洽 |
| 宝珠对 $(x_1, x_3)$ | $\mathrm{differentLaw}\ (x_1 \neq x_3)$ | $\{(\mathrm{false},\mathrm{true}), (\mathrm{true},\mathrm{false})\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | $\{\mathrm{false}, \mathrm{true}\}$ | 局部完全自洽 |
| **全局法界 $(x_1,x_2,x_3)$** | $x_1 = x_2 \land x_2 = x_3 \land x_1 \neq x_3$ | $\emptyset$（传递性导出 $x_1 = x_3$，矛盾！） | 单点交叠处处相容 | 单点交叠处处相容 | **全局粘合阻断（无解）** |

如上表所示，`sameLaw` 与 `differentLaw` 在所有单节点交叠投影上都等于全集 $\{\mathrm{false}, \mathrm{true}\}$（局部边缘分布百分之百一致），但没有任何一个全局三元组 $(x_1, x_2, x_3) \in \mathrm{Bool}^3$ 能同时满足这三条局部律！这一上同调式的**局部律粘合阻断（Local-Law Gluing Obstruction）**为华严法界论划定了不可或缺的数学护栏：因陀罗网的“相即相入、重重无尽”，之所以不会坍缩为自相矛盾的悖论网，恰恰因为华严宗的各颗宝珠是同一全局法界（或无环树宽交叠结构）的投影纤维，而非任意拼凑的局部二元约束。

::: {.film src="indra-net-cutsets"}
讲解视频：取无明、触、妄想分别、爱取四个条件，十六个子集中恰有两组极小支集；单断触不够，同断触与妄想分别要移除两个，单断无明或爱取一个即足，因为移除集是割集当且仅当它命中每一组极小支集；再看三颗宝珠，三条局部法则在每处交叠都相容，八个全局状态却没有一个同时满足（[@thm-relig-ch01-alexandrov-dependency-and-support-realization]，[@thm-relig-ch01-dependent-fiber-and-gluing-obstruction]）。把宝珠互映读作同一本体的读出是诠释，不是定理。
:::

同一现象可以换成群值转移数据来叙述。设各宝珠在交叠处以群元 $t_{ij}$ 相互换算，形式化定理 `global_frame_iff_transition_coboundary`（**`LEAN ✓`**）证明：存在与全部转移相容的整体系数 $g$（$g_i = t_{ij}\,g_j$）当且仅当转移数据是某组局部单位的上边缘 $t_{ij} = u_i^{-1}u_j$。固定一个底点 $x$，把在 $x$ 处的每个交叠 $(i, j)$ 读作一支从宝珠 $i$ 指向宝珠 $j$、增益为 $t_{ij}(x)$ 的箭头，上边缘条件就成了这张箭图上的势函数条件（这一步读法是`手工推导`）。形式化定理 `exists_potential_iff_closed_zigzag_holonomy_eq_one`（**`LEAN ✓`**）证明：势函数存在，当且仅当每条允许逆着箭头行走的闭合折线，其沿途转移之积（和乐，逆走一步取逆元）都是单位元。所以只要某个底点处有一条闭合折线的和乐不是单位元，整体标架就不存在；底空间只有一点时，全部闭合折线的和乐平凡也足以保证整体标架存在。下文算例二给出三宝珠的具体核算。

## 1.4 形式化定义、核心定理、手算算例与文献考据

我们将本章建立的缘起拓扑、支集割集对偶与因陀罗网粘合模型凝聚为以下形式化定义、两座核心验证定理、一则具体算例与一则文献考据注记。

::: {#def-relig-ch01-dependency-topology-and-support .definition title="缘起依赖拓扑、有限支集模式与因陀罗网局部纤维粘合模型"}
在比较宗教学的形式化模型（`MODEL`）中，**缘起依赖与因陀罗网系统**由以下四组数学对象构成：

1. **Alexandrov 依赖拓扑空间**：在带有自反传递依赖关系 $\mathrm{relation} : V \to V \to \mathrm{Prop}$ 的节点类型 $V$ 上，由上集开集条件 $\forall x, y,\ (x \in U \land \mathrm{relation}(x,y) \implies y \in U)$ 定义的拓扑空间 $\mathrm{upperSetTopology}(\mathrm{relation})$，其中单点顺向果法锥为 $\operatorname{upset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(x,y)\}$；
2. **概念读出因式分解依赖**：在状态类型 $X$ 上，概念读出 $q_A : X \to A$ 对 $q_B : X \to B$ 的精化依赖谓词 $\operatorname{Refines}(q_B, q_A) := (\exists f : A \to B,\ q_B = f \circ q_A)$，以及联合读出 $\operatorname{conceptJoin}(q_A, q_B)(x) = (q_A(x), q_B(x))$；
3. **有限缘起支集模式与断灭割集**：满足空集包含、并集封闭与逐步可剥离性的有限支集族 $\operatorname{Pattern}(\mathcal{F})$（$\mathcal{F} \subseteq \mathcal{P}(\mathrm{Fin}\,n)$），以及有限单调可证性谓词 $\mathrm{provable} : \mathrm{Finset}\,\mathrm{Source} \to \mathrm{Prop}$ 下的极小证明支集 $\operatorname{IsMinimalProofSupport}$ 与源割集 $\operatorname{IsSourceCut}$；
4. **局部宝珠依值纤维与局部关系网**：读出 $q : X \to B$ 诱导的依值纤维分解 $\Sigma_{b:B}\operatorname{ConceptFiber}(q, b)$，以及局部配对状态集上的相容二元约束族（如 $\mathrm{sameLaw}$ 与 $\mathrm{differentLaw}$）。
:::

::: {#thm-relig-ch01-alexandrov-dependency-and-support-realization .theorem lean="D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.upset_isOpen D5/S3/ConceptDynamics/Dependency/BasicDependencyRules.basic_dependency_rules D5/S3/ConceptDynamics/DependencyTopology/FiniteSupportPatternRealization.finite_support_pattern_realization D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality" title="缘起依赖拓扑、因式分解七律、有限支集实现与源割集命中对偶定理"}
在[定义 1.1](#def-relig-ch01-dependency-topology-and-support) 的数学架构下，下列四项关于依赖拓扑、概念精化与条件支集的命题成立：

1. **顺向依赖锥的 Alexandrov 开集性（`upset_isOpen`）**：对于任意具有自反性（`Std.Refl relation`）与传递性（`IsTrans V relation`）的二元关系 $\mathrm{relation} : V \to V \to \mathrm{Prop}$ 及任意节点 $x \in V$，其顺向上集 $\operatorname{upset}(\mathrm{relation}, x)$ 在上集拓扑 $\mathrm{upperSetTopology}(\mathrm{relation})$ 下恒为开集。
2. **概念因式分解依赖的七条基本法则（`basic_dependency_rules`）**：对于任意状态类型 $X$ 与概念读出 $q_A : X \to A$、$q_B : X \to B$、$q_C : X \to C$、$q_D : X \to D$，精化关系 $\operatorname{Refines}$ 与联合读出 $\operatorname{conceptJoin}$ 同时满足自反律、左右联合投影律、传递律、增广律、合并律、分解律与伪传递律。
3. **有限可达并集支集模式的精确命题核实现（`finite_support_pattern_realization`）**：对于 $\mathrm{Fin}\,n$ 子集构成的任意有限族 $F : \mathrm{Finset}(\mathrm{Finset}(\mathrm{Fin}\,n))$，若 $F$ 满足 $\operatorname{Pattern}(F)$（含空集、对二元并封闭、每个非空集均可逐元剥离且留存于 $F$），则其显式可判定命题证明核 $\mathrm{kernel}(F)$ 满足源法则 $\operatorname{SourceLaws}(\mathrm{kernel}(F))$，且其认证支集族精确等于 $F$ 在重言式映射 $e : \mathrm{Fin}\,n \to \mathrm{Formula}$ 下的像族：
   $$
   \operatorname{supportFamily}(\mathrm{kernel}(F)) = \big\{Y \subseteq \mathrm{Formula} \ \big|\ \exists A \in F,\ Y = \uparrow(A.\mathrm{image}\,e)\big\}.
   $$
4. **源割集与极小支集命中集的对偶性（`source_cutset_hitting_duality`）**：对于有限可判定源类型 $\mathrm{Source}$ 上的任意单调可证性谓词 $\mathrm{provable} : \mathrm{Finset}\,\mathrm{Source} \to \mathrm{Prop}$（$\operatorname{Monotone}(\mathrm{provable})$），任意移除集 $\mathrm{removed} : \mathrm{Finset}\,\mathrm{Source}$ 构成源割集当且仅当它非空地命中每一个极小证明支集，且最小源割集基数等于极小支集族的最小命中集基数：
   $$
   \Big(\forall \mathrm{removed},\ \operatorname{IsSourceCut}(\mathrm{provable}, \mathrm{removed}) \leftrightarrow \operatorname{HitsEveryMinimalProofSupport}(\mathrm{provable}, \mathrm{removed})\Big) \ \wedge\ \operatorname{proofResilience}(\mathrm{provable}) = \operatorname{minimumHittingCardinality}(\mathrm{provable}).
   $$
:::

::: proof
定理的四项结论分别由四条冻结声明逐步给出。
第一，在 `upset_isOpen` 中，任取 $y \in \operatorname{upset}(\mathrm{relation}, x)$ 及满足 $\mathrm{relation}(y, z)$ 的 $z \in V$，由 `IsTrans.trans x y z` 立即推出 $\mathrm{relation}(x, z)$，即 $z \in \operatorname{upset}(\mathrm{relation}, x)$，满足 `upperSetTopology` 的开集定义。
第二，在 `basic_dependency_rules` 中，自反律由恒等因子 $\mathrm{id}$ 见证；左右投影律与合并律直接调用 `concept_join_universal` 的泛性质投影与唯一态射分解；传递律由复合因子调用 `refinement_transitive`；增广律由因子 $f : A \to B$ 构造乘积映射 $(a, c) \mapsto (f(a), c)$；分解律与伪传递律则由联合投影与增广律经传递复合导出。
第三，在 `finite_support_pattern_realization` 中，对任意 $A \in F$ 施行关于集合基数的强归纳法（`ranked_witnesses`），利用 $\operatorname{Pattern}(F)$ 的逐元剥离条件选出末位元素 $x \in A$ 与前驱支集 $B = A.\mathrm{erase}(x) \in F$，赋予 $x$ 严格高于 $B$ 中所有元素的秩坐标 $|B|$，从而构造出满足严格无环性（`acyclic_of_strictCoordinate`）的认证节点集 $C.\mathrm{nodes} = A.\mathrm{image}\,e$（`feasible_certificate`）；反之，对任意合法认证支集 $C$，利用每个被接受节点局部引用的合法性及 $F$ 对有限并（`Finset.sup`）的封闭性，证明必存在 $A \in F$ 使得 $C.\mathrm{nodes} = A.\mathrm{image}\,e$（`certificate_feasible`）。
第四，在 `source_cutset_hitting_duality` 中，若 $\mathrm{removed}$ 是源割集，则任何极小支集 $S$ 都不可能完全包含于剩余集 $\mathrm{univ} \setminus \mathrm{removed}$（否则由单调性知剩余集仍可证），故 $S \cap \mathrm{removed} \neq \emptyset$；反之，若剩余集仍可证，用 `Nat.find` 在 $\mathrm{univ} \setminus \mathrm{removed}$ 内部取基数最小的可证子集 $S_{\min}$，则 $S_{\min}$ 必为极小证明支集且与 $\mathrm{removed}$ 不相交，与全命中假设矛盾。由双向等价对基数集合取下确界 `sInf`，即得 `proofResilience` 与 `minimumHittingCardinality` 相等。完整证明由 Lean 内核检查。
:::

::: {#thm-relig-ch01-dependent-fiber-and-gluing-obstruction .theorem lean="D5/S3/ConceptDynamics/Fibers/CanonicalDependentFiberEquivalence.whole_dependent_fiber_form D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.potential_iff_forall_weight_eq_inv_mul D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.exists_potential_iff_closed_zigzag_holonomy_eq_one" title="规范依值纤维分解、局部相容律全局粘合阻断、整体标架上边缘判据与闭合折线和乐判据定理"}
关于局部读出纤维与全局状态重构，以下五项定理成立：

1. **规范依值纤维等价的记录与恢复律（`whole_dependent_fiber_form`）**：对于任意状态类型 $X$、读出目标类型 $B$ 与概念读出 $q : X \to B$，规范依值纤维等价映射 $\operatorname{canonicalDependentFiberEquiv}(q) : X \simeq \Sigma_{b:B}\operatorname{ConceptFiber}(q, b)$ 将任意状态 $x \in X$ 映射为其读出与自身纤维位置的依值对，而其逆映射则抹去读出记录并无损恢复原状态：
   $$
   \Big(\forall x : X,\ \operatorname{canonicalDependentFiberEquiv}(q)(x) = \langle q(x), \langle x, \mathrm{rfl}\rangle\rangle\Big) \ \wedge\ \Big(\forall z : \Sigma_{b:B}\operatorname{ConceptFiber}(q, b),\ (\operatorname{canonicalDependentFiberEquiv}(q)).\mathrm{symm}(z) = z.2.1\Big).
   $$
2. **两两边缘相容的局部法则可缺乏全局状态（`compatible_local_laws_can_lack_global_state`）**：在布尔对 $\mathrm{Bool} \times \mathrm{Bool}$ 上定义相等局部律 $\mathrm{sameLaw} = \{p \mid p.1 = p.2\}$ 与不等局部律 $\mathrm{differentLaw} = \{p \mid p.1 \neq p.2\}$，则两者在所有单坐标边缘投影上完全一致，但不存在任何全局三元布尔状态能同时满足两条相等律与一条不等律构成的闭环：
   $$
   \Big(\pi_2''(\mathrm{sameLaw}) = \pi_1''(\mathrm{sameLaw}) \land \pi_1''(\mathrm{sameLaw}) = \pi_1''(\mathrm{differentLaw}) \land \pi_2''(\mathrm{sameLaw}) = \pi_2''(\mathrm{differentLaw})\Big) \ \wedge\ \neg\exists (s_1, s_2, s_3) \in \mathrm{Bool}^3,\ (s_1, s_2) \in \mathrm{sameLaw} \land (s_2, s_3) \in \mathrm{sameLaw} \land (s_1, s_3) \in \mathrm{differentLaw}.
   $$
3. **整体标架存在当且仅当转移数据为上边缘（`global_frame_iff_transition_coboundary`）**：对任意指标类型 $\mathrm{Index}$、底类型 $\mathrm{Base}$、群 $G$、交叠谓词 $\mathrm{overlap} : \mathrm{Index} \to \mathrm{Index} \to \mathrm{Base} \to \mathrm{Prop}$ 与转移数据 $t : \mathrm{Index} \to \mathrm{Index} \to \mathrm{Base} \to G$，下列两条等价：
   $$
   \Big(\exists g,\ \forall i, j, x,\ \mathrm{overlap}(i, j, x) \to g_i(x) = t_{ij}(x)\, g_j(x)\Big) \iff \Big(\exists u,\ \forall i, j, x,\ \mathrm{overlap}(i, j, x) \to t_{ij}(x) = u_i(x)^{-1}\, u_j(x)\Big),
   $$
   其中 $g, u : \mathrm{Index} \to \mathrm{Base} \to G$。
4. **折线伸缩律（`potential_iff_forall_weight_eq_inv_mul`）**：设 $V$ 为任意箭图，每支箭头 $e : a \to b$ 带有群 $G$ 中的增益 $\gamma(e)$。折线是允许逆着箭头行走的路径：顺走箭头 $e$ 记增益 $\gamma(e)$，逆走记 $\gamma(e)^{-1}$（`signedGain`），折线 $p$ 的和乐 $\operatorname{hol}(p)$ 是沿途增益按行走次序之积。对任意 $f : V \to G$，下列两条等价：
   $$
   \Big(\forall (e : a \to b),\ \gamma(e) = f(a)^{-1} f(b)\Big) \iff \Big(\forall a, b \in V,\ \forall p : a \rightsquigarrow b,\ \operatorname{hol}(p) = f(a)^{-1} f(b)\Big).
   $$
5. **闭合折线和乐判据（`exists_potential_iff_closed_zigzag_holonomy_eq_one`）**：沿用第 4 项的记号，存在 $f : V \to G$ 使每支箭头满足 $\gamma(e) = f(a)^{-1} f(b)$，当且仅当每条闭合折线的和乐都是单位元：
   $$
   \Big(\exists f : V \to G,\ \forall (e : a \to b),\ \gamma(e) = f(a)^{-1} f(b)\Big) \iff \Big(\forall a \in V,\ \forall p : a \rightsquigarrow a,\ \operatorname{hol}(p) = 1\Big).
   $$
:::

::: proof
在 `whole_dependent_fiber_form` 中，`canonicalDependentFiberEquiv` 由 Mathlib 的原语 `Equiv.sigmaFiberEquiv` 构造，其正向映射 `toFun x` 与逆映射 `invFun z` 在定义上直接化简为 $\langle q(x), \langle x, \mathrm{rfl}\rangle\rangle$ 与第一纤维分量 $z.2.1$，故两款等式均由定义自反性 `rfl` 直接证毕。
在 `compatible_local_laws_can_lack_global_state` 中，对任意布尔值 $v \in \mathrm{Bool}$，由于 $(v, v) \in \mathrm{sameLaw}$ 且 $(v, \neg v), (\neg v, v) \in \mathrm{differentLaw}$（由 `Bool.not_ne_self` 保证），故 $\mathrm{sameLaw}$ 与 $\mathrm{differentLaw}$ 在 $\mathrm{Prod.fst}$ 与 $\mathrm{Prod.snd}$ 下的像集均等于全集 $\mathrm{Set.univ}$，三个边缘相等子句成立；另一方面，若存在全局三元组 $(s_1, s_2, s_3)$ 同时满足 $s_1 = s_2$、$s_2 = s_3$ 与 $s_1 \neq s_3$，则由等号传递性 `sameFirst.trans sameSecond` 得 $s_1 = s_3$，与 `differentOuter` 直接矛盾。
在 `global_frame_iff_transition_coboundary` 中，两个方向都是取逆换元：由相容整体系数 $g$ 取 $u_i(x) = g_i(x)^{-1}$，在 $g_i = t_{ij}\,g_j$ 两边右乘 $g_j^{-1}$ 即得 $t_{ij} = u_i^{-1}u_j$；反之由 $u$ 取 $g_i(x) = u_i(x)^{-1}$，代入 $t_{ij} = u_i^{-1}u_j$ 后用群的结合律与消去律化简即得相容条件。
在 `potential_iff_forall_weight_eq_inv_mul` 中，正向对折线长度归纳：顺走箭头 $e : b \to c$ 乘上 $f(b)^{-1} f(c)$，逆走箭头 $e : c \to b$ 乘上 $\bigl(f(c)^{-1} f(b)\bigr)^{-1} = f(b)^{-1} f(c)$，相邻的 $f(b)$ 与 $f(b)^{-1}$ 抵消，从 $a$ 出发的累积和乐始终等于 $f(a)^{-1}$ 乘以当前终点处的 $f$ 值；反向把单支箭头看成长度为 1 的折线即得。在 `exists_potential_iff_closed_zigzag_holonomy_eq_one` 中，正向由伸缩律在闭合时取 $b = a$ 得 $f(a)^{-1} f(a) = 1$；反向在每个弱连通分量中取一个基点 $r$，令 $f(a)$ 为从 $r$ 到 $a$ 的某条折线的和乐，两条这样的折线拼成一条闭合折线，和乐为 $1$，所以 $f(a)$ 与所选折线无关，再沿箭头 $e : a \to b$ 延长一步即得 $f(b) = f(a)\, \gamma(e)$。完整证明由 Lean 内核检查。
:::

::: {#ex-relig-ch01-twelve-links-cutset-and-three-jewel-gluing .example title="手算算例：四条件缘起支集的断灭最小命中集与三宝珠奇环粘合阻断"}
我们通过两个完全可手算的有限算例，分别验证[定理 1.1](#thm-relig-ch01-alexandrov-dependency-and-support-realization) 的灭谛割集对偶与[定理 1.2](#thm-relig-ch01-dependent-fiber-and-gluing-obstruction) 的因陀罗网粘合判据：

1. **算例一（四条件缘起超图的最小断灭割集计算）**：
   设某烦恼苦果 $E$ 的候选助缘源集为 $\mathrm{Source} = \{c_0, c_1, c_2, c_3\}$，其中 $c_0$ 代表“根本无明（*avidyā*）”，$c_1$ 代表“外境六尘接触（*sparśa*）”，$c_2$ 代表“宿习妄想分别（*vikalpa*）”，$c_3$ 代表“染污爱取（*taṇhā*）”。设果法 $E$ 生起的单调可证性谓词 $\mathrm{provable}(S)$ 当且仅当 $S$ 至少包含以下两组**极小证明支集**之一：
   $$
   S^{(1)} = \{c_0, c_1, c_3\} \quad (\text{无明 + 外境触 + 爱取}), \qquad S^{(2)} = \{c_0, c_2, c_3\} \quad (\text{无明 + 内妄想 + 爱取}).
   $$
   同时，包含 $\{ \emptyset, \{c_0\}, \{c_0,c_3\}, S^{(1)}, S^{(2)}, \{c_0,c_1,c_2,c_3\} \}$ 的向下可达族构成满足 $\operatorname{Pattern}(\mathcal{F})$ 的可剥离并集模式。现在考察不同修行对治方案（移除条件集 $R \subseteq \mathrm{Source}$）能否达成灭谛（$\operatorname{IsSourceCut}(\mathrm{provable}, R)$）：
   - **方案甲（仅回避外境，$R_1 = \{c_1\}$）**：$R_1 \cap S^{(1)} = \{c_1\} \neq \emptyset$，但 $R_1 \cap S^{(2)} = \emptyset$（未命中第二组极小支集）。剩余条件 $\mathrm{univ} \setminus R_1 = \{c_0, c_2, c_3\} = S^{(2)}$ 依然能生起苦果 $E$，故 $R_1$ 不是源割集！
   - **方案乙（同时断外境与内妄想，$R_2 = \{c_1, c_2\}$）**：$R_2 \cap S^{(1)} = \{c_1\} \neq \emptyset$ 且 $R_2 \cap S^{(2)} = \{c_2\} \neq \emptyset$，命中全部极小支集，故 $R_2$ 是合法源割集，但基数为 $|R_2| = 2$。
   - **方案丙（断除无明 $R_3 = \{c_0\}$ 或断除爱取 $R_4 = \{c_3\}$）**：由于 $c_0 \in S^{(1)} \cap S^{(2)}$ 且 $c_3 \in S^{(1)} \cap S^{(2)}$，单元素集 $\{c_0\}$ 与 $\{c_3\}$ 均同时命中 $S^{(1)}$ 与 $S^{(2)}$！根据 `source_cutset_hitting_duality`，系统的最小断灭韧性为：
     $$
     \operatorname{proofResilience}(\mathrm{provable}) = \operatorname{minimumHittingCardinality}(\mathrm{provable}) = 1.
     $$
     这从组合数学上解释了为何佛教十二缘起论不以“物理消灭一切外境接触（$c_1$）”为解脱道，而将灭谛精准锚定于截断所有苦果支集的公共命中点——“无明灭则行灭……乃至爱灭则取灭、有灭”。
2. **算例二（三宝珠网络中树状粘合与奇环粘合阻断的对比）**：
   在三颗布尔宝珠 $(x_1, x_2, x_3) \in \mathbb{F}_2^3$ 上，若仅在开链 $(x_1, x_2)$ 与 $(x_2, x_3)$ 上施加局部律 $x_1 - x_2 = 0$ 与 $x_2 - x_3 = 0$（无环树结构），则由边缘相容性立即粘合出两个全局法界状态 $(0,0,0)$ 与 $(1,1,1)$。但一旦在首尾宝珠 $(x_1, x_3)$ 之间闭合一条反相约束 $x_1 - x_3 = 1 \pmod 2$（即 `differentLaw`），三条边上规定的差值 $c_{12} = 0$、$c_{23} = 0$、$c_{13} = 1$ 沿环路的代数和（环路障碍）为：
   $$
   \omega(\mathcal{C}_3) = c_{12} + c_{23} - c_{13} \equiv 0 + 0 - 1 \equiv 1 \neq 0 \pmod 2.
   $$
   任何全局状态都满足恒等式 $(x_1 - x_2) + (x_2 - x_3) - (x_1 - x_3) = 0$，故非零的环路障碍 $\omega(\mathcal{C}_3) = 1$ 直接阻断了任何全局截面 $(x_1, x_2, x_3)$ 的存在，复现了 `compatible_local_laws_can_lack_global_state` 的反例。换成乘法写法：取群 $\{+1, -1\}$、单点底空间与转移 $t_{12} = t_{23} = +1$、$t_{13} = -1$，把三个交叠读作箭头 $1 \to 2$、$2 \to 3$、$1 \to 3$（`手工推导`）。先顺走 $1 \to 2 \to 3$，再逆走箭头 $1 \to 3$ 回到宝珠 $1$，得到一条闭合折线，其和乐为 $t_{12}\,t_{23}\,t_{13}^{-1} = (+1)(+1)(-1) = -1 \neq +1$（`NUM`）。由 `exists_potential_iff_closed_zigzag_holonomy_eq_one`，这组转移不是上边缘；等价地，若有上边缘 $t_{ij} = u_i^{-1}u_j$，把 `potential_iff_forall_weight_eq_inv_mul` 用于折线 $1 \to 2 \to 3$ 得 $t_{12}\,t_{23} = u_1^{-1}u_3 = t_{13}$，即 $+1 = -1$，矛盾。再由 `global_frame_iff_transition_coboundary`，与这组转移相容的整体系数 $g$ 不存在。
:::

::: {#rem-relig-ch01-fazang-pratityasamutpada-literature .remark title="文献考据：阿含缘起公式与法藏《华严五教章》《华严金师子章》的因陀罗网原典"}
本章所建构的形式化模型，严格植根于早期佛教与华严宗的两组核心原典文献：

1. **早期佛教缘起四句公式（*Imasmiṃ sati idaṃ hoti*）**：
   巴利三藏《中部》第 38 经《大爱尽经》（*Mahātaṇhāsaṅkhaya Sutta*, MN I 262–264）、第 115 经《多界经》（*Bahudhātuka Sutta*, MN III 63）以及《相应部·因缘相应》（*Nidānasaṃyutta*, SN II 28）反复记载了佛陀对缘起通则的界定（汉译对应《杂阿含经》卷十二第 298 经，《大正藏》第 2 册第 85 页中栏）：“若此有则彼有，若此生则彼生；若此无则彼无，若此灭则彼灭（谓缘无明行，乃至纯大苦聚集；无明灭故行灭，乃至纯大苦聚灭）。”本章[定理 1.1](#thm-relig-ch01-alexandrov-dependency-and-support-realization) 中的 `upset_isOpen` 与 `source_cutset_hitting_duality` 分别对应该经文中的顺观生起（*anuloma*）与逆观还灭（*paṭiloma*）。
2. **法藏《华严五教章》与《华严金师子章》中的因陀罗网**：
   唐代法藏大师在《华严一乘教义分齐章》（通称《华严五教章》，《大正新修大藏经》第 45 册 No. 1866，第 503 页上栏至第 507 页）卷四“十玄缘起无碍法门”中，将“因陀罗网境界门”列为阐明法界相入相即的核心玄门；并在《华严经金师子章》（《大正藏》第 45 册 No. 1881，第 669 页下栏 06–12 行）第七“因陀罗网境界门”中写道：“谓帝网天珠，一一珠中，现一切珠影；所现珠影中，复现一切珠影，重重无尽。由天珠明彻，互相现影，喻金师子，一一毛头，现一切师子；一切毛头所现师子，复现一切师子，重重无尽。”法藏在此强调的“金体同一，故诸毛头能互相涉入”，恰恰对应于本章[定理 1.2](#thm-relig-ch01-dependent-fiber-and-gluing-obstruction) 所揭示的数学事实：各颗宝珠之所以能无矛盾地重重互映，前提是它们皆为同一全局基底（“同一金体” $X$）下的依值纤维读出（`whole_dependent_fiber_form`），从而天然免疫了无基底局部约束环的粘合阻断（`compatible_local_laws_can_lack_global_state`）。
:::

## 1.5 本章分节深化路线图

围绕本章确立的缘起拓扑与因陀罗网架构，随后的两个专题分节将从序理论、超图极小割集、范畴层论等化子与流交树解码四个方向展开系统深化：

- **[1.1 十二因缘依赖偏序、亚历山德罗夫下集拓扑与最小截断支集](ch01-s01-pratityasamutpada-dependency-posets-and-minimal-cutsets.md)**：结合马胜比丘《缘起法颂》与《相应部·迦旃延氏经》，证明严格无环条件边诱导的可达性偏序三定律及拓扑特化与逆向因缘下集闭包的精确对偶（[@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization]），建立单调果法谓词下全局包含极小支集与局部单点剥离极小支集的充要等价及规范命中割集对偶（[@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality]），并以显式可数证明核反例证明若不将候选条件源限制在有限分类域内，单一果法可拥有无穷多组包含极小认证支集（[@thm-rel-ch01-s01-infinite-minimal-certified-supports-refutation]）。
- **[1.2 华严因陀罗网重重无尽、相即相入自同态与局部粘合阻断](ch01-s02-huayan-indra-net-and-sheaf-gluing-obstructions.md)**：结合法藏《华严五教章》“六相圆融”与《妄尽还源观》“海印三昧”，证明类型值层（Sheaf of Types）的全局截面与两两拉回等化子截面双射等价、且满足流交性质（Running Intersection）的有限视域树具有无损还原所有局部行的显式解码器（[@thm-rel-ch01-s02-sheaf-pairwise-equalizer-and-tree-decode]）；进而证明在长度 $n \ge 4$ 的无弦诱导环、基数 $|C| \ge 3$ 的非共形团（[@thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction]）以及违背流交性质的三节点路径树（[@thm-rel-ch01-s02-running-intersection-necessity-refutation]）上，即便两两交叠投影完全一致，全局粘合依然会遭遇严格阻断。

既然法界万物皆依条件支集而缘起、且每一个局部视角都通过概念读出映射 $q : X \to B$ 将底层状态归入特定的依值纤维，那么一个更尖锐的认识论与本体论问题便随之浮现：**在同一条粗粒度读出纤维内部被归为“同一名称”的诸多状态，是否真的具有内禀不变的自性同一？当世俗语言与感官读出把原本不同的实在混淆为同一假名时，我们如何通过扩展审察动作与双层读出精化来分辨世俗谛与胜义谛？** 这正是下一章——**[第二章：中观二谛与依待施设](ch02-self-observation-error-and-maya.md)**——的核心主题。
