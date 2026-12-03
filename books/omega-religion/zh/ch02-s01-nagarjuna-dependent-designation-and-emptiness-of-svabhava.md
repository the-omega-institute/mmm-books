# 2.1 龙树中论众因缘生法、无自性空与语境相对同一性

在[第二章主章](ch02-self-observation-error-and-maya.md)中，我们证明了概念相对同一关系 $\operatorname{ConceptIdentity}(q)$ 构成状态空间上的等价关系且严格粗于底层相等（[@thm-relig-ch02-concept-relative-identity-and-action-expansion]）。本节进一步深入大乘中观学派祖师龙树（Nāgārjuna，约公元 150–250 年）在《中论》（*Mūlamadhyamakakārikā*, *MMK*）第 15 品《观有无品》、第 24 品《观四谛品》及《回诤论》（*Vigrahavyāvartanī*）中对**“自性（*svabhāva*）”**的系统破斥，以及早期佛教《那先比丘经》（*Milindapañha*）著名的“车与车轮之喻”，从形式化概念动力学与观察拓扑学出发，解答三个关乎“无自性空（*niḥsvabhāva*）”与“假名施设（*upādāya prajñapti*）”的核心理论问题：

1. **为什么不同学派或不同语境对“同一对事物是同是异”会给出相反判断，而这并不构成形式逻辑矛盾？** 当一个粗粒度名相纤维内部出现相反的因果或解脱支持谓词（$\mathrm{support}(x) \land \neg\mathrm{support}(y)$）时，引入第二重语境读出 $q_D$ 如何将表面悖论分离到不同的精化语境坐标中？
2. **假名施设的“观察拓扑不可分性”与“语义定义闭包”遵循怎样的拓扑不变量？** 如果我们在已有概念族 $\Gamma$ 之上不断添加可由 $\Gamma$ 决定的派生名相（如注疏家层出不穷的同义训释与复合定义），这种名相词汇的膨胀会改变底层的观察划分拓扑吗？
3. **在操作本体论中，当不同传统对同一操作行为赋予多重同义名言标签（Duplicate Action Labels）时，系统的有效状态商空间与信息容量（$\log_2$ 基数）是否保持严格不变？**

## 2.1.1 多元同一性判准的语境索引与粗粒度冲突的精化分离

在《中论》第 15 品第 1–2 颂中，龙树提出中观学派界定“自性（*svabhāva*）”的经典判准：“众缘中有性，是事则不然；性从众缘出，即名为作法。性若是作者，云何有是事？性名为无作，不待异法成（*akṛtrimaḥ svabhāvo hi nirapekṣaḥ paratra ca*）。”也就是说，若某物拥有真正的自性，它的同一性与体性就必须脱离一切观察语境、分类读出与他缘依待而孤立自决。然而在实际的哲学与日常论辩中，对于同一对底层状态 $(x, y)$，甲理论断定“$x$ 与 $y$ 同一”，乙理论却断定“$x$ 与 $y$ 相异”——自性实在论者往往将此视为必有一方违背矛盾律的本体论冲突。

在我们的形式化比较模型（**`MODEL`**）中，定理 `identity_theories_can_disagree_on_distinct_propositions`（**`LEAN ✓`**）直接戳穿了这一自性幻相：在布尔状态域 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 上，存在两个不同的概念读出 $q_1 \neq q_2 : \mathrm{Bool} \to \mathrm{Bool}$（具体为常值映射 $q_1(\_) = \mathrm{false}$ 与恒等映射 $q_2 = \mathrm{id}$），使得它们诱导的概念相对同一关系严格不等（$\operatorname{ConceptIdentity}(q_1) \neq \operatorname{ConceptIdentity}(q_2)$），且对同一状态对 $(\mathrm{false}, \mathrm{true})$ 同时成立：

$$
\operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true}) \quad \wedge \quad \neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true}).
$$

这一定理表明：“$x$ 与 $y$ 是同是异”根本不是悬挂在真空中的单一无下标命题，而是被概念读出 $q$ 显式索引的关系族 $\operatorname{ConceptIdentity}(q, x, y)$。甲说“车与拆散的轮轴在木材重量读出 $q_1$ 下同一”，乙说“车与拆散的轮轴在载人功能读出 $q_2$ 下不同一”，两项判断分别指向不同的等价核命题，既不构成同一谓词内部的自相矛盾，也证明了脱离施设读出 $q$ 的“绝对自性同一”子虚乌有。

更进一步，当一个过粗的世俗读出 $q_C : X \to C$ 将两个底层状态 $x, y \in X$ 归入同一个粗语境值 $q_C(x) = q_C(y)$，而某个关乎修证或因果的关键支持谓词 $\mathrm{support} : X \to \mathrm{Prop}$ 在 $x$ 上为真（$\mathrm{support}(x)$）、在 $y$ 上为假（$\neg\mathrm{support}(y)$）时，表面上就会出现“同一世俗名相下既支持又不支持”的语境冲突（例如同被称为“布施”的两种行为，一者生福解脱，一者夹杂我慢反增系缚）。形式化定理 `context_refinement_separates_conflict`（**`LEAN ✓`**）严格证明：只要引入一个能够区分 $x$ 与 $y$ 的辅助语境读出 $q_D : X \to D$（满足 $q_D(x) \neq q_D(y)$），那么：

1. 规范联合读出必然分离两状态：$\operatorname{conceptJoin}(q_C, q_D)(x) \neq \operatorname{conceptJoin}(q_C, q_D)(y)$；
2. 在联合语境空间 $C \times D$ 中，**绝不存在**任何一个同时承载 $\mathrm{support}(x)$ 与 $\neg\mathrm{support}(y)$ 的碰撞联合语境 `joinedContext`；
3. 原先隐匿在同一粗语境 $c_0 = q_C(x) = q_C(y)$ 下的正反支持判断，被精确拆解为 $(c_0, d_+) \neq (c_0, d_-)$ 两个互不重叠的精化语境坐标！

2.1.3 节算例一的车喻把这三条落在两个状态上：

::: {.viz src="two-truths-fibers" preset="chariot" height="500"}
那先车喻。组装的车与拆散的零件在材质读出 $q_C$ 下都取 $c_0$，同一条品红虚线纤维里既能载人又不能载人；加入结构读出 $q_D$ 后，两态落到联合语境 $(c_0, d_+) \neq (c_0, d_-)$，各成一条青色纤维，没有一个联合语境同时承载两者。读数里还列出划分拓扑：开集有 $2^f$ 个，两点不可分当且仅当同在一条纤维，加入全部纤维常值的派生读出后开集不变。
:::

## 2.1.2 观察划分拓扑、定义闭包不变性与冗余动作标签的容量守恒

龙树在《中论》24.18 中将“空性（*śūnyatā*）”与“假名施设（*upādāya prajñapti*）”相提并论，引发了后世中观哲学中一个极为关键的诠释学问题：**当论师们在基础名言施设之上构建出庞繁的阿毗达磨定义体系或同义施设词汇时，这些派生定义是否创造了新的本体论分层？**

| 依待施设的形式维度 | 核心形式化定理 | 数学恒等式与充要判据 | 中观“假名无自性”比较诠释（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **多元同一性非矛盾律** | `identity_theories_can_disagree_on_distinct_propositions` | $q_1 \neq q_2 \implies \operatorname{ConceptIdentity}(q_1, 0, 1) \land \neg\operatorname{ConceptIdentity}(q_2, 0, 1)$ | “同与异”依概念读出 $q$ 而施设，不同语境的相反判断无逻辑矛盾 |
| **粗语境冲突的精化分离** | `context_refinement_separates_conflict` | $q_C(x)=q_C(y) \land q_D(x)\neq q_D(y) \implies \operatorname{conceptJoin}(q_C,q_D)(x)\neq \operatorname{conceptJoin}(q_C,q_D)(y)$ | 同一假名下的表面义理冲突，通过增补第二语境坐标 $q_D$ 即完全消解 |
| **划分拓扑不可分性核** | `partition_inseparable_iff_kernel` | $\operatorname{Inseparable}_{\operatorname{partitionTopology}(q)}(x, y) \iff q(x) = q(y)$ | 观察拓扑中的点不可分性完全由读出映射 $q$ 的等价核决定，无隐藏内禀拓扑 |
| **语义定义闭包拓扑不变** | `partitionTopology_definitionClosure_eq` | $\operatorname{partitionTopology}(\operatorname{familyReadout}(\operatorname{DefinitionClosure}\Gamma)) = \operatorname{partitionTopology}(\operatorname{familyReadout}\Gamma)$ | 在已有概念族 $\Gamma$ 的联合纤维上添加任意派生定义，不改变底层观察拓扑 |
| **重复动作标签容量守恒** | `duplicate_action_labels_preserve_effective_space` | 延续剖面商映射双射，且 $\log_2 |\mathrm{Quot}(\operatorname{ker}\mathrm{profile})| = \log_2 |\mathrm{Quot}(\operatorname{ker}\mathrm{extProfile})|$ | 添加行为剖面相同的同义动作名相，有效操作商空间与信息容量严格守恒 |

我们的三座形式化定理从拓扑学与信息容量两个角度给出了干脆利落的回答：

第一，对于任意概念读出 $\mathrm{readout} : X \to B$，在其目标域 $B$ 赋予离散拓扑 $\bot$ 后拉回至状态空间 $X$ 所得的**划分观察拓扑（`partitionTopology readout`）**中，定理 `partition_inseparable_iff_kernel`（**`LEAN ✓`**）证明：两个状态 $x, y \in X$ 在拓扑上不可分（`@Inseparable X (partitionTopology readout) x y`，即拥有完全相同的开邻域族）**当且仅当** $\mathrm{readout}(x) = \mathrm{readout}(y)$。这意味着世俗名言在状态空间上诱导的拓扑分辨力，百分之百取决于读出纤维的等价核，不存在任何游离于读出核之外的神秘“自性拓扑”。

第二，给定一族基础概念读出 $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{Output})$，其**语义定义闭包（`DefinitionClosure Gamma`）**包含了所有在 $\Gamma$ 的联合等价核（`jointKernel`）纤维上保持常值的同类型派生概念。形式化定理 `partitionTopology_definitionClosure_eq`（**`LEAN ✓`**）证明：将概念族从 $\Gamma$ 扩张到整个语义定义闭包 $\operatorname{DefinitionClosure}(\Gamma)$，其联合读出诱导的观察划分拓扑**恒等不变**：

$$
\operatorname{partitionTopology}\big(\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))\big) = \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\Gamma)\big).
$$

在佛教哲学中，这就是“名相戏论（*prapañca*）不增损实相分辨力”的严格拓扑表述：只要派生名相没有引入跨越原联合纤维的新观测维度，一切同义复合与逻辑重组在观察拓扑上都是零增量的！

第三，在操作本体论层面，如果我们将有限动作标签集 $\mathrm{Action}$ 扩充为更大的标签集 $\mathrm{ExtendedAction}$（例如用梵语、巴利语、汉文或不同部派术语为同一禅观操作冠以多重名称），只要保留嵌入 $\mathrm{retain} : \mathrm{Action} \to \mathrm{ExtendedAction}$ 具有左逆代表元映射 $\mathrm{representative} : \mathrm{ExtendedAction} \to \mathrm{Action}$（`retracts`），且每个扩展标签的延续结果剖面都复制其代表元的行为（$\forall a,\ \mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$），形式化定理 `duplicate_action_labels_preserve_effective_space`（**`LEAN ✓`**）就证明：规范动作商集映射 `actionLabelQuotientMap` 是严格双射，且有效动作商空间的对数信息容量（以 $2$ 为底的 $\operatorname{Real.logb}\,2$）严格守恒！

::: {.viz src="two-truths-fibers" preset="labels" height="500"}
同义动作标签。止与观两个基本动作的剖面不同（心是否安住、是否生起洞见），有效类 $2$ 个，容量 $\log_2 2 = 1$ bit。时间轴每步加入一个同义标签（奢摩他、毗婆舍那、samatha、vipaśyanā），其剖面等于它的代表元：标签从 $2$ 个增到 $6$ 个，有效类始终是 $2$ 个，由保留原标签诱导的类映射是双射，容量仍是 $1$ bit。
:::

## 2.1.3 形式化定义、定理、那先车喻算例与中观文献考据

我们将本节关于多元同一性判断、语境精化冲突分离、观察划分拓扑不变性及重复标签商空间的结论汇总如下。

::: {.definition #def-rel-ch02-s01-plural-designation-and-context-refinement title="多元概念同一理论、语境精化分离、观察划分拓扑与同义动作商映射"}
在比较宗教学的形式化模型（`MODEL`）中，**依待施设与语境相对同一系统**由以下四组数学对象构成：

1. **多元概念同一判断**：在同一底层载体 $X$ 上，由不同概念读出 $q_1, q_2 : X \to B$ 分别诱导的概念同一谓词 $\operatorname{ConceptIdentity}(q_1)$ 与 $\operatorname{ConceptIdentity}(q_2)$；
2. **粗语境支持冲突与精化坐标**：粗读出 $q_C : X \to C$、细化辅助读出 $q_D : X \to D$ 与支持谓词 $\mathrm{support} : X \to \mathrm{Prop}$ 在联合读出 $\operatorname{conceptJoin}(q_C, q_D) : X \to C \times D$ 下的语境分离结构；
3. **划分观察拓扑与语义定义闭包**：由离散拓扑拉回定义的观察拓扑 $\operatorname{partitionTopology}(q) := \operatorname{TopologicalSpace.induced}(q, \bot)$，以及概念族 $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{Output})$ 在联合等价核上封闭生成的定义闭包 $\operatorname{DefinitionClosure}(\Gamma)$ 与族联合读出 $\operatorname{familyReadout}(\Gamma)$；
4. **重复动作标签商映射**：对于延续剖面 $\mathrm{profile} : \mathrm{Action} \to \mathrm{Continuation} \to \mathrm{Output}$ 与满足左逆收缩 $\operatorname{Function.LeftInverse}(\mathrm{representative}, \mathrm{retain})$ 及行为复制 $\mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$ 的扩展标签系，诱导的商空间映射 $\operatorname{actionLabelQuotientMap} : \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{profile})) \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{extendedProfile}))$。

:::

::: {.theorem #thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation title="多元同一性理论分歧非矛盾定理与语境精化冲突分离定理" lean="D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions D5/S3/ConceptDynamics/ContextRefinementConflictSeparation.context_refinement_separates_conflict"}
在 [@def-rel-ch02-s01-plural-designation-and-context-refinement] 的架构下，关于概念同一性的语境相对性与冲突消解，以下两条定理成立：

1. **不同同一性概念可在同一状态对上给出相反判断（`identity_theories_can_disagree_on_distinct_propositions`）**：存在两个不相等的布尔概念读出 $\mathrm{firstConcept}, \mathrm{secondConcept} : \mathrm{Bool} \to \mathrm{Bool}$，其诱导的同一性关系严格不同，且对同一状态对 $(\mathrm{false}, \mathrm{true})$ 分别给出“同一”与“不同一”的判断：
   $$
   \exists q_1, q_2 : \mathrm{Bool} \to \mathrm{Bool},\ q_1 \neq q_2 \ \wedge\ \operatorname{ConceptIdentity}(q_1) \neq \operatorname{ConceptIdentity}(q_2) \ \wedge\ \operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true}) \ \wedge\ \neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true}).
   $$
2. **语境精化分离粗粒度支持冲突（`context_refinement_separates_conflict`）**：设状态 $x, y \in X$ 在粗读出 $q_C : X \to C$ 下取值相同（$q_C(x) = q_C(y)$），对支持谓词 $\mathrm{support} : X \to \mathrm{Prop}$ 呈现相反真值（$\mathrm{support}(x) \land \neg\mathrm{support}(y)$），而在第二读出 $q_D : X \to D$ 下被区分（$q_D(x) \neq q_D(y)$）。则联合读出严格分离两状态（$\operatorname{conceptJoin}(q_C, q_D)(x) \neq \operatorname{conceptJoin}(q_C, q_D)(y)$），不存在任何同时满足两状态联合读出并承载相反支持真值的单一联合语境 $\mathrm{joinedContext} \in C \times D$，且存在同一粗语境 $c_0 \in C$ 下的两个相异细化语境 $d_+ \neq d_- \in D$ 分别无冲突地承载正反支持判断。

:::

::: {.proof}
在 `identity_theories_can_disagree_on_distinct_propositions` 中，显式取 $q_1 = (\mathrm{fun}\ \_ \Rightarrow \mathrm{false})$ 与 $q_2 = \mathrm{id}$。在输入 $\mathrm{true}$ 处 $q_1(\mathrm{true}) = \mathrm{false} \neq \mathrm{true} = q_2(\mathrm{true})$，故 $q_1 \neq q_2$；$q_1(\mathrm{false}) = \mathrm{false} = q_1(\mathrm{true})$ 由 `rfl` 给出 $\operatorname{ConceptIdentity}(q_1, \mathrm{false}, \mathrm{true})$，而 $q_2(\mathrm{false}) \neq q_2(\mathrm{true})$ 由 `Bool.false_ne_true` 给出 $\neg\operatorname{ConceptIdentity}(q_2, \mathrm{false}, \mathrm{true})$，同时证明两个关系谓词不等（零公理）。

在 `context_refinement_separates_conflict` 中，若 $\operatorname{conceptJoin}(q_C, q_D)(x) = \operatorname{conceptJoin}(q_C, q_D)(y)$，对有序对取第二投影 `congrArg Prod.snd` 即得 $q_D(x) = q_D(y)$，与假设 `separated` 矛盾，故第一款与第二款（无公共 `joinedContext`）成立；直接取 $c_0 = q_C(x)$、$d_+ = q_D(x)$、$d_- = q_D(y)$ 并利用 `sameCoarse.symm` 即构造出第三款与第四款的分离语境见证（零公理）。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance title="观察划分拓扑不可分核定理与语义定义闭包拓扑不变性定理" lean="D5/S3/ConceptDynamics/ObservationTopology/PartitionTopologyKernel.partition_inseparable_iff_kernel D5/S3/ConceptDynamics/ObservationTopology/SemanticClosureTopologyInvariance.partitionTopology_definitionClosure_eq"}
关于概念读出诱导的观察划分拓扑及其在语义定义扩张下的不变性，以下两条定理成立：

1. **划分观察拓扑不可分性与读出等价核的充要等价（`partition_inseparable_iff_kernel`）**：对任意状态类型 $X$、输出类型 $B$、概念读出 $\mathrm{readout} : \operatorname{Concept}(X, B)$ 及任意状态 $x, y \in X$，两点在 $\operatorname{partitionTopology}(\mathrm{readout})$ 下拓扑不可分当且仅当它们的读出相等：
   $$
   \operatorname{Inseparable}_{\operatorname{partitionTopology}(\mathrm{readout})}(x, y) \leftrightarrow \mathrm{readout}(x) = \mathrm{readout}(y).
   $$
2. **语义定义闭包的观察拓扑不变性（`partitionTopology_definitionClosure_eq`）**：对任意概念读出族 $\Gamma : \mathrm{Set}(\operatorname{Concept}(X, \mathrm{Output}))$，将 $\Gamma$ 扩张为其语义定义闭包 $\operatorname{DefinitionClosure}(\Gamma)$ 后，族联合读出诱导的划分观察拓扑保持严格不变：
   $$
   \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))\big) = \operatorname{partitionTopology}\big(\operatorname{familyReadout}(\Gamma)\big).
   $$

:::

::: {.proof}
在 `partition_inseparable_iff_kernel` 中，将目标类型 $B$ 赋予离散拓扑 $\bot$。正向用反证法：若 $\mathrm{readout}(x) \neq \mathrm{readout}(y)$，则单点原像纤维 $F_x = \mathrm{readout}^{-1}(\{\mathrm{readout}(x)\})$ 在诱导拓扑 $\operatorname{partitionTopology}(\mathrm{readout})$ 中为开集（因为 $\{\mathrm{readout}(x)\}$ 在离散拓扑中为开集）且 $x \in F_x, y \notin F_x$，这与拓扑不可分点对必须同属一切开集（`Inseparable.mem_open_iff`）矛盾；反向若 $\mathrm{readout}(x) = \mathrm{readout}(y)$，由于诱导拓扑中的任意开集均形如 $\mathrm{readout}^{-1}(U)$（$U \subseteq B$），故 $x \in \mathrm{readout}^{-1}(U) \iff \mathrm{readout}(x) \in U \iff \mathrm{readout}(y) \in U \iff y \in \mathrm{readout}^{-1}(U)$，由 `inseparable_iff_forall_isOpen` 得证。

在 `partitionTopology_definitionClosure_eq` 中，调用 `partitionTopology_eq_of_kernel_iff`，只需证明 $\operatorname{familyReadout}(\operatorname{DefinitionClosure}(\Gamma))$ 与 $\operatorname{familyReadout}(\Gamma)$ 具有相同的等价核；而由 `jointKernel_definitionClosure Gamma` 知，定义闭包中新增的任何读出均在原族 $\Gamma$ 的联合核 `jointKernel` 上保持常值，故两者的联合核完全相等。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space title="重复同义动作标签保持有效动作商空间与对数信息容量定理" lean="D5/S3/ConceptDynamics/OperationalOntology/DuplicateActionLabelInvariance.duplicate_action_labels_preserve_effective_space"}
设有限动作标签类型 $\mathrm{Action}$ 与有限扩展标签类型 $\mathrm{ExtendedAction}$ 上的延续结果剖面分别为 $\mathrm{profile} : \mathrm{Action} \to \mathrm{Continuation} \to \mathrm{Output}$ 与 $\mathrm{extendedProfile} : \mathrm{ExtendedAction} \to \mathrm{Continuation} \to \mathrm{Output}$。若保留映射 $\mathrm{retain} : \mathrm{Action} \to \mathrm{ExtendedAction}$ 与代表元映射 $\mathrm{representative} : \mathrm{ExtendedAction} \to \mathrm{Action}$ 满足左逆条件 $\operatorname{Function.LeftInverse}(\mathrm{representative}, \mathrm{retain})$，且每个扩展标签的行为剖面均等于其代表元的剖面（$\forall a,\ \mathrm{extendedProfile}(a) = \mathrm{profile}(\mathrm{representative}(a))$），则诱导的商空间映射是双射，且有效动作商空间的对数容量严格不变：

$$
\operatorname{Function.Bijective}\big(\operatorname{actionLabelQuotientMap}(\dots)\big) \ \wedge\ \operatorname{Real.logb}\,2\,\big(\operatorname{Nat.card}(\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{profile}))\big) = \operatorname{Real.logb}\,2\,\big(\operatorname{Nat.card}(\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{extendedProfile}))\big).
$$
:::

::: {.proof}
在 `duplicate_action_labels_preserve_effective_space` 中，利用 `Quotient.map representative` 构造反向商映射 `returnToOriginal`。对原商空间中的任意等价类 $[a]$，由 `retracts a` 知 $\mathrm{profile}(\mathrm{representative}(\mathrm{retain}(a))) = \mathrm{profile}(a)$，故 `Quotient.sound` 给出左逆性质 `leftInverse`；对扩展商空间中的任意等价类 $[\tilde{a}]$，由 `duplicates` 与 `retracts (representative \tilde{a})` 知 $\mathrm{extendedProfile}(\mathrm{retain}(\mathrm{representative}(\tilde{a}))) = \mathrm{extendedProfile}(\tilde{a})$，故 `Quotient.sound` 给出右逆性质 `rightInverse`。

左右逆共同确立 `actionLabelQuotientMap` 的双射性 `quotientMapBijective`，最后由 `Equiv.ofBijective` 与 `Nat.card_congr` 直接推出两侧商集的基数及 $\operatorname{Real.logb}\,2$ 容量严格相等。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch02-s01-chariot-designation-and-synonymous-action-labels title="手算算例：《那先比丘经》车与零件的双语境分离及同义禅修名相的商容量计算"}
我们通过两个显式有限模型手算验证本节的三座核心定理：

1. **算例一（《那先比丘经》“车喻”的多元同一性与语境精化冲突分离）**：
   设某木匠工坊中有两个底层构件状态：$x_{\mathrm{assembled}}$（按规制组装完好的战车）与 $x_{\mathrm{disassembled}}$（拆散堆放的同一套轮、轴、辕、轭）。定义材质清单读出 $q_C : X \to \{\text{三十六件榆木铜饰}\}$ 为 $q_C(x_{\mathrm{assembled}}) = q_C(x_{\mathrm{disassembled}}) = c_0$；结构装配读出 $q_D : X \to \{\text{已组装成乘具}, \text{散件堆叠}\}$ 为 $q_D(x_{\mathrm{assembled}}) = d_+ \neq d_- = q_D(x_{\mathrm{disassembled}})$；可乘载驰行谓词 $\mathrm{support}(x)$ 为 $\mathrm{support}(x_{\mathrm{assembled}}) = \mathrm{True}$、$\mathrm{support}(x_{\mathrm{disassembled}}) = \mathrm{False}$。
   根据 [@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation]（第 (1) 款），在材质读出 $q_C$ 下两状态满足概念相对同一 $\operatorname{ConceptIdentity}(q_C, x_{\mathrm{assembled}}, x_{\mathrm{disassembled}})$，而在装配读出 $q_D$ 下两者严格不同一。当有人仅看粗语境 $c_0$ 而困惑于“为何同一堆车材有时能载人（$\mathrm{support}$）、有时不能载人（$\neg\mathrm{support}$）”时，[@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation]（第 (2) 款）指出：联合读出 $\operatorname{conceptJoin}(q_C, q_D)$ 将两者精确分离至 $(c_0, d_+) \neq (c_0, d_-)$。所谓“车（*ratha*）”，既非离开轮轴之外的独立自性实体，亦非单纯的散木清单 $q_C$，而是依待装配结构读出 $(c_0, d_+)$ 而施设的假名（*upādāya prajñapti*）！
2. **算例二（同义动作标签扩张下的有效商空间对数容量守恒）**：
   设某禅修审察系统有 $2$ 个基础操作 $\mathrm{Action} = \{a_{\mathrm{calm}}, a_{\mathrm{inquire}}\}$（止观二法），在延续域上产生 $2$ 种不同的结果剖面，故 $|\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{profile})| = 2$，有效对数容量为 $\log_2(2) = 1\ \text{bit}$。现将动作标签集扩充为包含巴利语、梵语与汉文同义词的 $6$ 元集 $\mathrm{ExtendedAction} = \{\text{奢摩他}, \text{samatha}, \text{止}, \text{毗婆舍那}, \text{vipaśyanā}, \text{观}\}$，其中前三个标签均映射至代表元 $a_{\mathrm{calm}}$，后三个标签均映射至代表元 $a_{\mathrm{inquire}}$。尽管表面名相数量膨胀了 $3$ 倍（从 $2$ 增至 $6$），由 [@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space]，扩展后的有效动作商空间仍与原商空间双射同构，其信息容量恒为：
   $$
   \log_2\big|\operatorname{Quotient}(\operatorname{Setoid.ker}\,\mathrm{extendedProfile})\big| = \log_2(2) = 1\ \text{bit}.
   $$

:::

::: {.remark #rem-rel-ch02-s01-nagarjuna-mmk-vigrahavyavartani-and-milindapanha title="文献考据：《那先比丘经》车喻、龙树《中论》第 15 与 24 品及《回诤论》无自性语义学"}
本节建立的形式化定理对应于佛教思想史上关于“假名”与“无自性”的三部经典文献：

1. **《那先比丘经》（*Milindapañha* II.1.1, PTS 25–28）的“车喻（*Rathūpamā*）”**：
   在早期佛教经典《弥兰王问经》（汉译《那先比丘经》，《大正藏》第 32 册 No. 1670，第 696 页上栏；对应巴利《相应部·金刚经》*Vajirā-sutta*, SN 5.10, SN I 135）中，那先比丘以战车反问弥兰陀王：辕是车耶？轴是车耶？轮是车耶？诸材合聚离形制外别有车耶？王皆答“非也”。那先总结道：“因辕、轴、轮、舆诸缘和合，假号为车（*ratha iti saṅkhā samaññā paññatti vohāro nāmaṃ*）；如是因五蕴和合，假名为人。”这正是本节以依待于特定功能语境的概念读出 $q : X \to C$ 刻画假名施设（*prajñapti*）的文献源头。
2. **龙树《中论》第 15 品《观有无品》与第 24 品《观四谛品》**：
   龙树在《中论》15.1–2（《大正藏》第 30 册第 19 页下栏）中将自性（*svabhāva*）界定为“非造作（*akṛtrima*）、不待他缘（*nirapekṣaḥ paratra ca*）”，随即论证凡依因缘与语境而立之法皆无此孤立自性；并在 24.18（第 33 页中栏）将缘起、空性、假名施设（*upādāya prajñapti*）与中道四者严格等同。本节 [@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation] 与 [@thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance] 从数学上证明：由于任何观察拓扑的不可分性都完全绑定于所选读出映射的等价核（`partition_inseparable_iff_kernel`），脱离读出映射 $q$ 的“无条件自性同一”在概念动力学中根本不存在。
3. **龙树《回诤论》（*Vigrahavyāvartanī*）第 22–29 颂的语言无自性功能论**：
   在《回诤论》（后魏毗目智仙共瞿昙流支译，《大正藏》第 32 册 No. 1631，第 18 页中栏）中，针对实在论者“若一切法及语言皆无自性，则汝破自性之语亦应不能破自性”的责难，龙树回答：恰如化人制止化人、幻师所作幻象能成办世间遮止之用，名言概念正因为没有僵死不变的自性，才能在不同语境商空间中灵活承担表诠与遮诠的功能。本节 [@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space] 揭示的“同义标签商集不变性”正是这一语言功能论的精确体现：真正决定名言有效性的不是词语标签本身的表层增殖，而是其在延续结果剖面上诱导的商空间等价类。

:::
