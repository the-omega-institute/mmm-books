# 第二章 中观二谛与依待施设：概念相对同一、操作不可分辨性与双层读出

在[第一章](ch01-single-field-and-indra-net.md)中，我们看到缘起法界的条件支集服从 Alexandrov 上集拓扑与源割集命中对偶律，而因陀罗网中的每一个局部视角都通过概念读出映射 $q : X \to C$ 将全局状态空间 $X$ 分解为依值纤维 $\Sigma_{c:C}\operatorname{ConceptFiber}(q, c)$。这一结构立刻引出了印度与大乘佛教哲学史上最核心的认识论与本体论追问：**当世俗语言、感官经验或名言概念把处于同一读出纤维 $q^{-1}(c)$ 中的不同状态指认为“同一事物”时，这种世俗同一性究竟具有怎样的实在论地位？如果一切日常概念都只是粗粒度读出下的“依待施设（假名）”，我们又该如何理解世俗名言（世俗谛）与终极实相（胜义谛）之间的双层关系？**

围绕这一问题，公元 2 至 3 世纪的大乘中观学派奠基人龙树（Nāgārjuna）在《中论》（*Mūlamadhyamakakārikā*, *MMK*）第 24 品《观四谛品》中提出了著名的**二谛论（Two Truths）**与**三义同构偈**（*MMK* 24.8–10, 24.18）：诸佛依世俗谛（*loka-saṃvṛti-satya*）与第一义谛（*paramārtha-satya*）为众生说法；若不依世俗谛，则不得第一义；而“众因缘生法，我说即是空（*śūnyatā*），亦为是假名（*upādāya prajñapti*），亦是中道义”。与此同时，公元 8 世纪的不二论吠檀多（Advaita Vedānta）集大成者商羯罗（Ādi Śaṅkara）在《梵经注》（*Brahmasūtrabhāṣya*）导言中则以**摩耶（*māyā*）**与**叠加妄执（*adhyāsa*）**剖析经验世界的错觉结构——犹如行人在昏暗光线下将地上的盘绳误认作毒蛇（*rajju-sarpa-nyāya*，绳蛇之喻），或将海滩上的珍珠母贝误认作白银。

本章彻底摒弃将摩耶或二谛附会为量子力学哈密顿本征态或球面几何角盈的物理还原叙事，直接在概念动力学与操作本体论（Operational Ontology）的数学框架内，建立中观二谛、假名施设与吠檀多叠加辨析的形式化比较模型（`MODEL`），并以五条经 Lean 4 内核验证的定理（`LEAN ✓`）阐明概念相对同一、审察动作集扩张、多层投影不可逆性与最小公共精化的精确法则。

## 2.1 依待施设与概念相对同一：为何假名同一严格粗于底层相等

在龙树中观学派的分析中，世俗语言之所以能够有效运作，是因为人们在特定实用语境下采纳了一套共享的分类读出映射 $q : X \to C$（例如按“能否盛水”将不同材质、不同分子构型的器皿统一施设为假名“瓶”）。在我们的形式化模型（**`MODEL`**）中，两个底层状态 $x, y \in X$ 相对于概念读出 $q$ 的**概念相对同一性（Concept-Relative Identity）**定义为：

$$
\operatorname{ConceptIdentity}(q, x, y) \iff q(x) = q(y).
$$

形式化定理 `concept_identity_equivalence`（**`LEAN ✓`**）首先确认：对任意映射 $q : X \to C$，$\operatorname{ConceptIdentity}(q)$ 在状态空间 $X$ 上构成满足自反性、对称性与传递性的严格等价关系（即映射的等价核 `Setoid.ker q`）。正是这一等价关系结构，赋予了世俗谛（*saṃvṛti-satya*）在日常沟通、伦理规范与因果记账中的局部自洽性——只要讨论被限制在仅依赖读出值 $q(x) \in C$ 的粗粒度属性上，处于同一等价类（同一纤维 $q^{-1}(c)$）中的状态就可以彼此代换。

然而，凡夫认知与自性实在论（*svabhāva-vāda*）的根本谬误，在于把“相对于概念 $q$ 的假名同一 $q(x) = q(y)$”越界当作了“脱离一切概念依待的底层本体相等 $x = y$”。形式化定理 `concept_identity_strictly_coarser_than_equality`（**`LEAN ✓`**）以极简而无可辩驳的构造证明了**概念相对同一严格粗于底层相等**的两条定律：

1. **单向蕴含律**：对任意类型 $X, C$、任意概念读出 $q : X \to C$ 及任意 $x, y \in X$，底层相等总是蕴含概念同一（$x = y \implies \operatorname{ConceptIdentity}(q, x, y)$）；
2. **严格粗化反例**：在布尔空间 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 上，存在常值概念读出 $q_{\mathrm{const}} : \mathrm{Bool} \to \mathrm{Unit}$，$b \mapsto ()$，使得 $x = \mathrm{false}$ 与 $y = \mathrm{true}$ 满足 $\operatorname{ConceptIdentity}(q_{\mathrm{const}}, \mathrm{false}, \mathrm{true})$，但两者在底层严格不等（$\mathrm{false} \neq \mathrm{true}$）！

在比较宗教学模型（**`MODEL`**）中，这一严格粗化性（$\operatorname{Id}_X \subsetneq \operatorname{ker}(q)$）同时照亮了中观与吠檀多的核心洞见：对中观而言，既然任何世俗名言 $q$ 都只是对缘起状态空间的一种商集折叠，把商集等价类当成具有独立自性（*svabhāva*）的实体便是“增益执（*samāropa*）”；对商羯罗的不二论而言，把在粗读出 $q$ 下偶然落入同一表观纤维的两种不同存在（如昏暗视觉下的“绳”与“蛇”，或经验自我与无属性梵）混同叠加，正是“阿底亚萨（*adhyāsa*，于非彼处见彼相）”的形式定义。

::: {.viz src="two-truths-fibers" preset="dusk" height="500"}
暮色中只能远观的绳蛇模型（$\Sigma = \{a_0\}$）。四个候选状态按远观轮廓 $q_J$ 折成两条纤维：麻绳、毒蛇、水迹都读作“盘曲”，落在同一条品红虚线纤维里，枯枝单独一条。$6$ 对状态中有 $3$ 对分不开；$q_J$ 不是单射，没有左逆，而真正的危险（只有毒蛇致命）在盘曲纤维上不是常值，所以这一读出回答不了“有没有危险”。
:::

## 2.2 审察动作集扩张与操作不可分辨性收缩定律

既然单一静态读出 $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$ 会把不同的底层状态折叠进同一条纤维，认识主体究竟如何检验并破除世俗错觉？不论是佛教的“毗婆舍那（*vipaśyanā*，内观审察）”还是吠檀多的“辨别智（*viveka*）”，在认识论上都不是凭空跳出一切观察接口的神秘直觉，而是**通过扩展允许施行的审察动作集（Investigative Action Set）来精化操作不可分辨关系**。

设状态空间为 $\mathrm{State}$，基础观察读出为 $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$，可用审察动作的类型为 $\mathrm{Action}$，其状态作用算子为 $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$。对于任一允许的动作子集 $\Sigma \subseteq \mathrm{Action}$，两个状态 $x, y \in \mathrm{State}$ 相对于 $\Sigma$ 的**操作不可分辨关系（Action Indistinguishability）**定义为在 $\Sigma$ 中一切动作作用后均产生相同的观察输出：

$$
(x, y) \in \operatorname{actionIndistinguishability}(\Sigma, \mathrm{act}, \mathrm{observe}) \iff \forall a \in \Sigma,\ \mathrm{observe}(\mathrm{act}(a, x)) = \mathrm{observe}(\mathrm{act}(a, y)).
$$

当认识主体从受限的初始动作集 $\Sigma_{\mathrm{orig}}$（如远距离昏暗瞥视）扩展到更丰富的审察动作集 $\Sigma_{\mathrm{exp}}$（如持灯近前、拨动试探，$\Sigma_{\mathrm{orig}} \subseteq \Sigma_{\mathrm{exp}}$）时，形式化定理 `action_expansion_indistinguishability_law`（**`LEAN ✓`**）严格证明了以下三项操作本体论定律：

1. **不可分辨关系的单调收缩律**：随着允许动作集的扩张（$\Sigma_{\mathrm{orig}} \subseteq \Sigma_{\mathrm{exp}}$），操作不可分辨关系单调收缩：
   $$
   \operatorname{actionIndistinguishability}(\Sigma_{\mathrm{exp}}, \mathrm{act}, \mathrm{observe}) \subseteq \operatorname{actionIndistinguishability}(\Sigma_{\mathrm{orig}}, \mathrm{act}, \mathrm{observe});
   $$
2. **新增分离动作的破迷消去律**：对于任意新增审察动作 $a \in \Sigma_{\mathrm{exp}} \setminus \Sigma_{\mathrm{orig}}$ 以及在原动作集 $\Sigma_{\mathrm{orig}}$ 下不可分辨的任意状态对 $(x, y)$，只要新动作 $a$ 触发了不同的观察读出 $\mathrm{observe}(\mathrm{act}(a, x)) \neq \mathrm{observe}(\mathrm{act}(a, y))$，该状态对 $(x, y)$ 就立刻从扩张后的不可分辨关系中被严格剔除；
3. **反向包含失败的有限严格见证**：在 $\mathrm{Action} = \mathrm{Unit}$、$\mathrm{State} = \mathrm{Output} = \mathrm{Bool}$、$\mathrm{act}((), b) = b$、$\mathrm{observe} = \mathrm{id}$ 的显式有限模型中，取空动作集 $\Sigma_{\mathrm{orig}} = \emptyset \subsetneq \{()\} = \Sigma_{\mathrm{exp}}$，则状态对 $(\mathrm{false}, \mathrm{true})$ 在 $\Sigma_{\mathrm{orig}}$ 下完全不可分辨（空全称量词恒真），但在引入单步观察动作 $()$ 后的 $\Sigma_{\mathrm{exp}}$ 下立即被分离。

这一形式化定律将宗教认识论中的“破迷开悟”去神秘化了：所谓错觉（如视绳为蛇），并非感官读出无中生有地创造了幽灵，而是因为主体局限于过窄的动作集 $\Sigma_{\mathrm{orig}}$，导致不同状态落入同一不可分辨等价类；而所谓觉察，则是引入分离动作 $a \in \Sigma_{\mathrm{exp}} \setminus \Sigma_{\mathrm{orig}}$ 从而将粗糙的世俗等价类切割精化。

::: {.viz src="two-truths-fibers" preset="lamp" height="500"}
持灯近前。时间轴依次走过 $\Sigma = \emptyset, \{a_0\}, \{a_1\}, \{a_0, a_1\}$，分不开的状态对从 $6$ 降到 $3$、$1$、$0$；页面逐一检查 $9$ 组包含关系 $\Sigma \subseteq \Sigma'$，每一组里 $\Sigma'$ 分不开的对都在 $\Sigma$ 中。单看持灯质地 $q_K$ 仍把麻绳与枯枝并在一起，两者联合后四个状态各成一条纤维：$\ker(q_J, q_K) = \ker q_J \cap \ker q_K = \operatorname{Id}_X$。
:::

## 2.3 双层读出架构：非单射层不可逆性与最小公共精化

在中观二谛与跨传统诠释学中，还存在一对看似张力极大的命题：一方面，仅凭低层粗粒度的世俗表相，无法自动、唯一地逆向还原高层义理或精细状态（“单靠世俗言相不能机械推出胜义”）；另一方面，当多种不同的世俗或分析视角共同指向同一对象时，它们又能通过规范的乘积交汇形成最紧致的公共精化（“藉多门世俗名言共同指归实相”）。

这两方面分别由形式化定理 `noninjective_layer_cannot_recover` 与 `least_common_readout_refinement`（**`LEAN ✓`**）精确刻画：

| 双层架构维度 | 核心形式化机制 | 数学假设与精确结论 | 中观二谛与不二论比较诠释（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **自下而上逆向恢复阻断** | `noninjective_layer_cannot_recover` | 若层间投影 $p : S_j \to S_i$ 非单射，则 $p$ 无左逆（$\neg\exists r : S_i \to S_j,\ r \circ p = \mathrm{id}$）；且若价值/规范域 $\mathrm{Norm}$ 含 $n_1 \neq n_2$，必存在两个不等的纤维常值合法商指派 $q_1 \neq q_2$ | 粗粒度世俗表相 $S_i$ 丢失了高层纤维内部区分；仅凭低层投影无法唯一反推高层实相，且允许多个彼此不同但皆与低层相容的规范诠释 |
| **多视角公共精化交汇** | `least_common_readout_refinement` | 联合读出 $\operatorname{conceptJoin}(q_J, q_K)$ 同时精化 $q_J$ 与 $q_K$，是所有公共精化中的最小元，且其等价核等于两分量等价核的交集 $\operatorname{ker}(q_J) \sqcap \operatorname{ker}(q_K)$ | 当不同施设视角 $q_J, q_K$ 联合审察同一缘起法时，它们的不可分辨核相交收缩，在不增设冗余形上假设的前提下逼近最精细的综合分判 |

具体而言，在多层状态系统（`CompatibleFamily`）中，如果从高层状态 $S_j$ 到低层世俗读出 $S_i$ 的投影映射 $p : S_j \to S_i$ 是**非单射的**（即存在 $a \neq b \in S_j$ 使得 $p(a) = p(b)$），那么任何声称能从低层表相 $S_i$ 无损逆推高层状态 $S_j$ 的解码器 $r : S_i \to S_j$（满足 $r(p(x)) = x$）在逻辑上都绝不可能存在！同时，对于任何要求在 $p$-纤维上保持常值（`FiberConstant p q`，即 $\forall a, b,\ p(a) = p(b) \implies q(a) = q(b)$）的高层规范或教义指派 $q : S_j \to \mathrm{Norm}$，只要目标域 $\mathrm{Norm}$ 至少包含两个不同值 $n_1 \neq n_2$，就至少存在两个严格不同的合法商指派 $q_1 \neq q_2$。这就从数学上解释了为何在同一套世俗经验表相之上，中观学派与不二论吠檀多能够分别建立“胜义空性”与“常住梵体”这两种不同却各自在世俗层面上自洽的诠释体系。

反之，若在同一状态域 $X$ 上同时给定两个概念读出 $q_J : X \to C$ 与 $q_K : X \to D$（例如感官形态读出与因果功能读出），它们的规范联合读出 $\operatorname{conceptJoin}(q_J, q_K)(x) = (q_J(x), q_K(x))$ 则满足**最小公共读出精化（Least Common Readout Refinement）**的泛性质：它既精化 $q_J$ 又精化 $q_K$，任何同时精化两者的第三方读出 $q_E : X \to E$ 都必定精化 $\operatorname{conceptJoin}(q_J, q_K)$，且联合读出的概念同一核精确等于两个分量同一核的交集：

$$
\operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{Setoid.ker}(q_J) \sqcap \operatorname{Setoid.ker}(q_K).
$$

## 2.4 形式化定义、核心定理、绳蛇算例与文献考据

我们将本章关于中观二谛、假名施设、操作不可分辨性与双层读出的数学模型汇总为以下定义、两座核心定理、一则绳蛇之喻手算算例与一则文献考据注记。

::: {#def-relig-ch02-conventional-readout-and-dependent-designation .definition title="世俗读出、依待施设同一性、动作集不可分辨与双层投影模型"}
在比较宗教学的形式化模型（`MODEL`）中，**中观二谛与依待施设系统**由以下四组结构定义：

1. **世俗概念读出与相对同一核**：对于状态空间 $X$ 与概念域 $C$，世俗名言施设建模为读出映射 $q : X \to C$，其诱导的概念相对同一关系定义为 $\operatorname{ConceptIdentity}(q, x, y) := (q(x) = q(y))$；
2. **审察动作集与操作不可分辨关系**：给定动作集 $\Sigma \subseteq \mathrm{Action}$、状态作用 $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 与观察读出 $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$，操作不可分辨集定义为 $\operatorname{actionIndistinguishability}(\Sigma, \mathrm{act}, \mathrm{observe}) = \{(x,y) \mid \forall a \in \Sigma,\ \mathrm{observe}(\mathrm{act}(a,x)) = \mathrm{observe}(\mathrm{act}(a,y))\}$；
3. **多层投影与纤维常值商指派**：在高层状态 $S_j$ 与低层读出 $S_i$ 之间，层投影为 $p : S_j \to S_i$；高层规范指派 $q : S_j \to \mathrm{Norm}$ 称为关于 $p$ 的纤维常值商（`FiberConstant p q`），若 $\forall a, b \in S_j,\ p(a) = p(b) \implies q(a) = q(b)$；
4. **双视角联合精化**：对同一状态空间 $X$ 上的两个概念读出 $q_J : X \to C$ 与 $q_K : X \to D$，其规范公共精化为 $\operatorname{conceptJoin}(q_J, q_K) : X \to C \times D$。
:::

::: {#thm-relig-ch02-concept-relative-identity-and-action-expansion .theorem lean="D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law" title="概念相对同一等价性、严格粗于相等律与动作扩张不可分辨收缩定理"}
在[定义 2.1](#def-relig-ch02-conventional-readout-and-dependent-designation) 的架构下，概念相对同一与操作不可分辨性服从以下三条定理：

1. **概念相对同一的等价关系性质（`concept_identity_equivalence`）**：对于任意类型 $X, C$ 与概念读出 $q : X \to C$，二元关系 $\operatorname{ConceptIdentity}(q)$ 是 $X$ 上的等价关系（`Equivalence (ConceptIdentity q)`）。
2. **概念相对同一严格粗于底层相等（`concept_identity_strictly_coarser_than_equality`）**：底层相等恒蕴含概念相对同一，且存在有限布尔模型中的常值读出使两个严格不等的状态具有相同的概念相对同一性：
   $$
   \Big(\forall \{X\ C\}\ (q : X \to C)\ \{x\ y : X\},\ x = y \to \operatorname{ConceptIdentity}(q, x, y)\Big) \ \wedge\ \Big(\exists (q : \mathrm{Bool} \to \mathrm{Unit})\ (x\ y : \mathrm{Bool}),\ \operatorname{ConceptIdentity}(q, x, y) \land x \neq y\Big).
   $$
3. **审察动作集扩张收缩不可分辨关系定律（`action_expansion_indistinguishability_law`）**：对于任意动作子集 $\mathrm{original} \subseteq \mathrm{expanded} \subseteq \mathrm{Action}$、作用 $\mathrm{act}$ 与观察读出 $\mathrm{observe}$，扩张后的操作不可分辨关系包含于原不可分辨关系；任何在原不可分辨状态对上产生不同观察输出的新增动作 $a \in \mathrm{expanded} \setminus \mathrm{original}$ 必将该状态对从扩张不可分辨关系中剔除；且存在显式布尔反例使反向包含严格不成立。
:::

::: proof
定理的三项结论由三条冻结声明直接给出。
第一，在 `concept_identity_equivalence` 中，$\operatorname{ConceptIdentity}(q, x, y)$ 定义为 $q(x) = q(y)$，直接复用 Mathlib 映射核等价构造 `(Setoid.ker q).iseqv` 即得自反性、对称性与传递性（零公理）。
第二，在 `concept_identity_strictly_coarser_than_equality` 中，当 $x = y$ 时由代入替换 `subst y` 与 `rfl` 立即得到 $q(x) = q(y)$；而在 $\mathrm{Bool}$ 上取常值映射 $q = (\mathrm{fun}\ \_ \Rightarrow ())$ 及 $x = \mathrm{false}$、$y = \mathrm{true}$，则 $q(\mathrm{false}) = () = q(\mathrm{true})$ 由 `rfl` 成立，而 $\mathrm{false} \neq \mathrm{true}$ 由 `Bool.false_ne_true` 给出（零公理）。
第三，在 `action_expansion_indistinguishability_law` 中，正向包含直接调用 `action_expansion_shrinks_indistinguishability`（在全称交集上缩小指标集则集合放大，放大指标集则交集收缩）；对于新增动作 $a \in \mathrm{expanded} \setminus \mathrm{original}$，若状态对 `pair.1` 仍属于扩张后的不可分辨交集，则由 `Set.mem_iInter₂.mp` 可提取出它在动作 $a$ 下的观察相等，与分离假设矛盾；最后取 $\mathrm{counterOriginal} = \emptyset \subsetneq \{()\} = \mathrm{counterExpanded}$、$\mathrm{counterAct} = (\mathrm{fun}\ \_ \Rightarrow \mathrm{id})$、$\mathrm{counterObserve} = \mathrm{id}$ 及 $(\mathrm{false}, \mathrm{true})$，化简即证反向包含不成立。完整证明由 Lean 内核检查。
:::

::: {#thm-relig-ch02-multilayer-projection-and-common-refinement .theorem lean="D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement" title="非单射层投影不可逆定理与最小公共读出精化定理"}
关于多层投影的逆向恢复阻断与多视角联合精化，以下两条定理成立：

1. **非单射层投影无左逆及商指派非唯一性（`noninjective_layer_cannot_recover`）**：设层间投影 $p : S_j \to S_i$ 不是单射（$\neg\operatorname{Function.Injective}(p)$），且规范目标类型 $\mathrm{Norm}$ 中存在两个不相等的值 $n_1 \neq n_2$。则 $p$ 不存在任何左逆映射 $r : S_i \to S_j$，且在 $S_j$ 上存在至少两个严格不相等但均在 $p$-纤维上保持常值的合法商指派 $q_1, q_2 : S_j \to \mathrm{Norm}$：
   $$
   \Big(\neg\exists r : S_i \to S_j,\ \operatorname{Function.LeftInverse}(r, p)\Big) \ \wedge\ \Big(\exists q_1\ q_2 : S_j \to \mathrm{Norm},\ \operatorname{FiberConstant}(p, q_1) \land \operatorname{FiberConstant}(p, q_2) \land q_1 \neq q_2\Big).
   $$
2. **最小公共读出精化与等价核交集律（`least_common_readout_refinement`）**：对于同一状态域 $X$ 上的任意两个概念读出 $q_J : X \to C$ 与 $q_K : X \to D$，其规范联合读出 $\operatorname{conceptJoin}(q_J, q_K)$ 同时精化 $q_J$ 与 $q_K$，是所有公共精化读出 $q_E : X \to E$ 的最小下界（泛精化元），且其等价核精确等于两个分量等价核的交集：
   $$
   \operatorname{Refines}(q_J, \operatorname{conceptJoin}(q_J, q_K)) \ \wedge\ \operatorname{Refines}(q_K, \operatorname{conceptJoin}(q_J, q_K))
   $$
   $$
   \wedge\ \Big(\forall \{E\}\ (q_E : X \to E),\ \operatorname{Refines}(q_J, q_E) \to \operatorname{Refines}(q_K, q_E) \to \operatorname{Refines}(\operatorname{conceptJoin}(q_J, q_K), q_E)\Big) \ \wedge\ \operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{Setoid.ker}(q_J) \sqcap \operatorname{Setoid.ker}(q_K).
   $$
:::

::: proof
在 `noninjective_layer_cannot_recover` 中，首先由 `Function.not_injective_iff.mp hp` 提取出碰撞对 $a, b \in S_j$（满足 $p(a) = p(b)$ 且 $a \neq b$）；若存在左逆 $r : S_i \to S_j$，则由 `hr.injective` 知 $p$ 必为单射，与 `hp` 矛盾；其次构造两个常值商指派 $q_1 = (\mathrm{fun}\ \_ \Rightarrow n_1)$ 与 $q_2 = (\mathrm{fun}\ \_ \Rightarrow n_2)$，两者在任何纤维上显然常值（`FiberConstant`），且在碰撞点 $a$ 处取值 $q_1(a) = n_1 \neq n_2 = q_2(a)$，故 $q_1 \neq q_2$。
在 `least_common_readout_refinement` 中，前三项泛性质子句直接由 `concept_join_universal q_J q_K` 的左右投影与通用态射唯一分解给出；第四项等价核交集等式则调用 `concept_kernel_order_duality X` 中的核交集恒等式，证得 $(q_J(x), q_K(x)) = (q_J(y), q_K(y)) \iff (q_J(x) = q_J(y) \land q_K(x) = q_K(y))$（零公理）。完整证明由 Lean 内核检查。
:::

::: {#ex-relig-ch02-rope-snake-and-two-tier-readout .example title="手算算例：经典“绳蛇之喻”的粗读出纤维碰撞、近前审察动作分裂与双层精化"}
我们用印度哲学与佛学共享的经典“绳蛇之喻（*rajju-sarpa-nyāya*）”构造一个四状态有限模型，手算核验[定理 2.1](#thm-relig-ch02-concept-relative-identity-and-action-expansion) 与[定理 2.2](#thm-relig-ch02-multilayer-projection-and-common-refinement)：

设暮色中的庭院地面有四个候选底层状态 $X = \{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stick}}, x_{\mathrm{stream}}\}$，分别代表“盘曲的麻绳”“盘曲的毒蛇”“笔直的枯枝”与“蜿蜒的水迹”。定义两个单属性读出与两步审察动作：

- **昏暗轮廓读出 $q_J : X \to \{\text{盘曲状}, \text{非盘曲状}\}$**（远观动作 $a_0$ 的观察输出）：
  $$
  q_J(x_{\mathrm{rope}}) = \text{盘曲状}, \quad q_J(x_{\mathrm{snake}}) = \text{盘曲状}, \quad q_J(x_{\mathrm{stick}}) = \text{非盘曲状}, \quad q_J(x_{\mathrm{stream}}) = \text{盘曲状}.
  $$
- **近前持灯质地读出 $q_K : X \to \{\text{植物纤维}, \text{活动鳞片}, \text{液态反光}\}$**（新增审察动作 $a_1$ 的观察输出）：
  $$
  q_K(x_{\mathrm{rope}}) = \text{植物纤维}, \quad q_K(x_{\mathrm{snake}}) = \text{活动鳞片}, \quad q_K(x_{\mathrm{stick}}) = \text{植物纤维}, \quad q_K(x_{\mathrm{stream}}) = \text{液态反光}.
  $$

我们逐步审计其纤维与不可分辨核：

1. **昏暗粗读出下的纤维碰撞与叠加妄执（*adhyāsa*）**：
   在仅允许远观动作 $\Sigma_{\mathrm{orig}} = \{a_0\}$ 时，操作不可分辨核就是 $\operatorname{ker}(q_J)$，其“盘曲状”纤维为三元集：
   $$
   \operatorname{ConceptFiber}(q_J, \text{盘曲状}) = \{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stream}}\}.
   $$
   此时 $\operatorname{ConceptIdentity}(q_J, x_{\mathrm{rope}}, x_{\mathrm{snake}})$ 成立，尽管 $x_{\mathrm{rope}} \neq x_{\mathrm{snake}}$（验证 `concept_identity_strictly_coarser_than_equality`）。由于 $q_J$ 非单射，根据 `noninjective_layer_cannot_recover`，不存在任何逆映射 $r$ 能仅凭“盘曲状”这一粗读出断定地面之物究竟是绳是蛇；恐惧的旅人将“有生命危险”指派给整条纤维（商指派 $q_1$），而知情的庭院主人将“无生命危险”指派给同一粗读出（商指派 $q_2$）。
2. **扩张动作集与最小公共精化消除错觉**：
   当旅人扩张审察动作集至 $\Sigma_{\mathrm{exp}} = \{a_0, a_1\}$（即联合读出 $q_{J \vee K} = \operatorname{conceptJoin}(q_J, q_K)$）时，新动作 $a_1$ 给出 $q_K(x_{\mathrm{rope}}) = \text{植物纤维} \neq \text{活动鳞片} = q_K(x_{\mathrm{snake}})$。根据 `action_expansion_indistinguishability_law` 与 `least_common_readout_refinement`，联合等价核收缩为两核之交：
   $$
   \operatorname{ker}(q_J) = \big\{\{x_{\mathrm{rope}}, x_{\mathrm{snake}}, x_{\mathrm{stream}}\},\ \{x_{\mathrm{stick}}\}\big\}, \qquad \operatorname{ker}(q_K) = \big\{\{x_{\mathrm{rope}}, x_{\mathrm{stick}}\},\ \{x_{\mathrm{snake}}\},\ \{x_{\mathrm{stream}}\}\big\},
   $$
   $$
   \operatorname{ker}(\operatorname{conceptJoin}(q_J, q_K)) = \operatorname{ker}(q_J) \sqcap \operatorname{ker}(q_K) = \big\{\{x_{\mathrm{rope}}\},\ \{x_{\mathrm{snake}}\},\ \{x_{\mathrm{stick}}\},\ \{x_{\mathrm{stream}}\}\big\} = \operatorname{Id}_X!
   $$
   有趣的是：单独看 $q_J$（混淆绳、蛇、水迹）或单独看 $q_K$（混淆麻绳与枯枝，因二者同属植物纤维），两者都是非单射的粗粒度世俗施设；然而两者的最小公共精化 $\operatorname{conceptJoin}(q_J, q_K)$ 却将全部四个状态彻底分离为单元素纤维，使“绳”与“蛇”的叠加错觉迎刃而解！
:::

::: {#rem-relig-ch02-nagarjuna-sankara-two-truths-literature .remark title="文献考据：龙树《中论》二谛与三义偈、商羯罗《梵经注》叠加论及梵语词源辨正"}
本章将概念相对同一、操作不可分辨性与双层精化模型用于比较中观二谛与吠檀多摩耶论，需注意以下三项原典定位与教义分殊：

1. **龙树《中论》（*Mūlamadhyamakakārikā*）第 24 品原典定位**：
   鸠摩罗什译《中论》卷四《观四谛品》第二十四（《大正新修大藏经》第 30 册 No. 1564，第 32 页下栏至第 33 页中栏）第 8–10 颂阐述二谛架构：“诸佛依二谛，为众生说法：一以世俗谛（*loka-saṃvṛti-satya*），二第一义谛（*paramārtha-satya*）。若人不能知，分别于二谛，则于深佛法，不知真实义。若不依俗谛，不得第一义（*vyavahāram anāśritya paramārtho na deśyate*）；不得第一义，则不得涅槃。”同品第 18 颂则给出中观宗最著名的“空、假、中”三义统一定义：“众因缘生法，我说即是空，亦为是假名，亦是中道义（*yaḥ pratītyasamutpādaḥ śūnyatāṃ tāṃ pracakṣmahe / sā prajñaptir upādāya pratipat saiva madhyamā*）。”在此，“依待施设（*upādāya prajñapti*，假名）”对应本章定义的概念读出 $q : X \to C$，而“无自性空”则表明没有任何世俗分类等价类拥有脱离依赖与操作语境的孤立自性。
2. **商羯罗《梵经注》导言（*Adhyāsa-bhāṣya*）与“摩耶（*Māyā*）”词源护栏**：
   不二论吠檀多祖师商羯罗在《梵经注》（*Brahmasūtrabhāṣya*）开篇导言中将“叠加（*adhyāsa*）”定义为“于非彼处，由似彼记忆而现起彼相（*smṛti-rūpaḥ paratra pūrvadṛṣṭāvabhāsaḥ*）”，并以绳蛇之喻、螺钿白银之喻说明主体如何将客体属性与主体识性相混淆。在梵语词源学中，*māyā* 与动词词根 $\sqrt{\text{mā}}$（“丈量、标划边界、构造形制”）密切相关（参见《白骡奥义书》*Śvetāśvatara Upaniṣad* 4.9–10），在吠檀多文献中指经验现象界被名色（*nāma-rūpa*）划分并呈现的相对显现力。
3. **中观与不二论的本体论分殊**：
   尽管中观学派与不二论吠檀多在认识论上都利用了“粗粒度世俗读出粗于深层分辨”（[定理 2.1](#thm-relig-ch02-concept-relative-identity-and-action-expansion)）这一相同的形式结构来破除凡夫对日常名相的实在论执著，但两者的终极本体论走向截然不同：商羯罗认为破除绳上之蛇的叠加后，留存的是作为唯一常住基底的无属性梵（*Nirguṇa Brahman*）；而龙树中观则认为，即便在最精细的公共读出下，一切法依然处于无尽的条件因式分解关系网中，不存在任何不依待条件而孤立自存的终极实体（“空亦复空”）。我们的形式化模型忠实保留这一跨传统分殊，不把两者混为一谈。
:::

## 2.5 本章分节深化路线图

在建立了概念相对同一性与双层读出精化的基本框架之后，本章下辖的两个专题分节将进一步深入中观学派从龙树、僧肇到月称的核心论著，展开语境相对同一、观察划分拓扑与二谛商空间的精细证明：

- **[2.1 龙树中论众因缘生法、无自性空与语境相对同一性](ch02-s01-nagarjuna-dependent-designation-and-emptiness-of-svabhava.md)**：围绕《中论》第 15 品、第 24 品、《回诤论》与《那先比丘经》车喻，证明多元同一性概念可在同一状态对上给出相反判断而无逻辑矛盾、且联合读出能将同一粗语境下的正反支持冲突彻底分离（[@thm-rel-ch02-s01-plural-identity-disagreement-and-context-separation]），阐明观察划分拓扑的不可分核与语义定义闭包的拓扑不变性（[@thm-rel-ch02-s01-partition-topology-and-semantic-closure-invariance]），并证明同义重复动作标签的扩张保持有效动作商空间与对数信息容量严格守恒（[@thm-rel-ch02-s01-duplicate-action-labels-preserve-effective-space]）。
- **[2.2 世俗谛与胜义谛双层读出商、操作不可分辨性与不坏假名](ch02-s02-two-truths-quotient-and-soteriological-indistinguishability.md)**：结合月称《显句论》《入中论》与僧肇《不真空论》“不动真际为诸法立处”，证明细读出对粗读出的等价核包含关系充要地给出有效实现像上的唯一交换因子映射（[@thm-rel-ch02-s02-refinement-factorization-and-realized-image-kernel]），构造针对解脱目标族的极小充分商空间并界定任务同一与全局同一的重合准则（[@thm-rel-ch02-s02-target-family-minimal-quotient-and-global-criterion]），最终证明主动控制动作对被动静观的严格精化以及幺半群全控制商作为最粗动态完备本体商的泛极小性（[@thm-rel-ch02-s02-control-refines-passive-and-universal-minimality]）。

上面的绳蛇模型，连同两个分节里的车喻、同义名相、箭喻与顺逆境算例，都放在同一块纤维板上：

::: {.viz src="two-truths-fibers" height="620"}
二谛纤维板。纤维场景有绳蛇、车喻、毒箭、顺逆境四个有限模型，因子场景检查细读出在实现像上唯一地回到粗读出，标签场景给同一动作加同义名。每个数都由页面穷举算出；七张实验卡可以逐一点开。
:::

至此，第一卷已经从静态与操作维度厘清了条件依赖拓扑（[第一章](ch01-single-field-and-indra-net.md)）与世俗读出纤维（本章）。然而，心识与宗教经验不仅在单次审察动作下展开，更在**时间轨迹与潜藏记忆**中延续：为什么两个在当前时刻呈现出完全相同表层体验（$q(x) = q(y)$）的心识状态，会在未来的生命历程中分化出截然不同的善恶果报与觉迷走向？《蛙氏奥义书》的醒、梦、熟睡四相与大乘唯识宗的“阿赖耶识种子熏习”如何在动力系统轨迹上得到精确刻画？让我们步入第二卷——**[第三章：醒梦四相与唯识种子熏习](ch03-brahman-axis-and-orthogonal-dream.md)**。
