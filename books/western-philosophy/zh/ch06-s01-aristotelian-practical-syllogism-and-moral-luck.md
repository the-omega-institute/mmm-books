# 6.1 亚里士多德实践三段论、康德应当蕴含能够与威廉姆斯道德运气

在[第六章导论](ch06-ethics-agency-and-political-philosophy.md)中，我们开启了从理论理性（世界是什么）向实践理性（我们应当做什么）的哲学转向。这一转向在西方伦理学与行动哲学史上凝聚为三座里程碑：

- 第一，亚里士多德（Aristotle）的**实践三段论（practical syllogism）**与安斯康姆（G. E. M. Anscombe）、戴维森（Donald Davidson）的意向行动理论：主体的欲求或规范大前提与关于情境可行手段的认知小前提如何共同导出行动结论？实践决策是否必须以对世界全部细节的完备预测为前提？
- 第二，休谟（David Hume）的**实然—应然鸿沟（is–ought gap）**与路径依赖的价值评估：完全的描述性事实信息能否唯一决定规范许可？相同的终局结果是否足以决定两条不同历史路径的道德价值？
- 第三，康德（Immanuel Kant）的**“应当蕴含能够”（*ought implies can*）**与**控制原则（Control Principle）**，在面对伯纳德·威廉姆斯（Bernard Williams）的“高更难题”与托马斯·内格尔（Thomas Nagel）的“鲁莽司机”**道德运气（moral luck）**悖论时，满足怎样的充要下降边界？

本节通过三组经过 Lean 4 内核检验的形式化定理与四路径显式手算算例，逐一给出严格解答。

## 6.1.1 亚里士多德实践三段论、安斯康姆—戴维森意向行动与无完全预测的决策充分性

在《尼各马可伦理学》（第 6、7 卷）与《论动物运动》（*De Motu Animalium*, 701a）中，亚里士多德提出了**实践三段论**的经典结构：

- **大前提（规范/目的前提）**：设定何种状态或善值得追求（例如“人应当摄取干燥食物”或特定学说的效用标度 $u(d, a)$）；
- **小前提（描述/认知前提）**：对当前具体处境 $x \in X$ 及可用行动手段的知觉读出 $q(x)$（例如“眼前的这份食物是干燥的”）；
- **结论（行动）**：当无意志薄弱（*akrasia*）阻断时，大前提与小前提的结合直接落实为理性选择的最优或获准行动 $a^\star \in \mathrm{Argmax}_{a \in A} u(x, a)$。

1957 年，安斯康姆在《意图》（*Intention*）中指出，同一个物理动作在不同描述下具有不同的意向性结构，而实践三段论本质上是从目的到手段的理性计算（practical calculation）。1963 年，戴维森在《行动、理由与原因》（"Actions, Reasons, and Causes"）中进一步将实践三段论重构为**基本理由（primary reason）**——即主体的赞成态度（pro-attitude，对应大前提的价值标度）与信念读出（belief readout，对应小前提的情境概念 $q : X \to B$）的配对。

这里浮现出实践理性的第一个基础问题：为了在具体情境中作出正确的实践三段论结论（选出最大化目标价值的行动集合），小前提中的认知读出 $q(x)$ 是否必须精细到能重构整个世界的完整收益廓线？同时，如果两个道德学说内部对所有行动的严格优劣排序保持不变，仅仅对基数效用标度作正比例缩放，跨学说聚合后的实践结论是否依然唯一？

定理 [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness] 揭示了一正一反两条深刻法则：

1. **行动决策对完整预测的解耦（`decision_sufficiency_without_full_prediction`）**：实践理性比理论全知更加经济。只要不同世界状态下的最优行动集合一致，哪怕认知读出 $q$ 是极度粗粒度的常值映射（完全无法预测具体的收益数值廓线），它对于“应当采取哪一个最优行动”这一实践目标而言依然是 $100\%$ 充分的！
2. **基数规范标度选择的非唯一性（`normative_scale_choice_nonuniqueness`）**：反之，当主体在不确定性下权衡两个竞争规范学说（例如先验权重各为 $1/2$ 的义务论学说 $\mathrm{true}$ 与后果论学说 $\mathrm{false}$）时，即便两套正向效用标度 $(\alpha_1, \beta_1)$ 与 $(\alpha_2, \beta_2)$ 在每个学说内部都严格保持相同的行动优劣序，跨学说的期望效用最优行动却可以因标度系数的选取而发生 $180^\circ$ 翻转。

::: {.definition #def-wp-ch06-s01-practical-syllogism-control-and-path-evaluation title="实践三段论决策目标、描述—规范扩张、历史路径评估与康德控制原则"}
设 $X$ 为非空状态或情境空间，$A$ 为候选行动类型。

1. **实践三段论与最优行动集目标**：给定状态—行动收益映射 $u : X \to A \to \mathbb{R}$（代表实践大前提的价值评估）与情境认知读出 $q : X \to B$（代表实践小前提的信念接口），定义每个状态 $x \in X$ 的最优行动集目标为：

   $$
   T_{\mathrm{opt}}(x) := \big\{a \in A \;\big|\; \forall a' \in A,\ u(x, a') \le u(x, a)\big\},
   $$

   完整收益廓线目标为 $T_{\mathrm{full}}(x) := \lambda a.\,u(x, a)$。称小前提读出 $q$ 对实践决策充分，若 $T_{\mathrm{opt}}$ 通过 $q$ 因子分解。
2. **描述性结构与规范许可扩张**：给定固定描述性结构 $\mathcal{D} : \mathrm{DescriptiveStructure}(\mathrm{State}, \mathrm{Action}, \mathrm{Description})$，其**规范扩张（normative extension）** $\mathcal{N}$ 在保持底层描述结构 $\mathcal{N}.\mathrm{descriptive} = \mathcal{D}$ 的同时，指派一个二元行动许可谓词 $\mathcal{N}.\mathrm{permitted} : \mathrm{State} \to \mathrm{Action} \to \mathrm{Prop}$。
3. **历史路径与终局结果约简**：设 $\mathrm{Path}$ 为行动历史路径空间，$\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$ 为终局结果映射，$\mathrm{evaluation} : \mathrm{Path} \to \mathrm{Evaluation}$ 为规范评价映射。若存在 $g : \mathrm{Outcome} \to \mathrm{Evaluation}$ 使得 $\mathrm{evaluation} = g \circ \mathrm{endpoint}$，则称该评价是**纯结果可约简的（outcome-reducible）**；若存在两条路径 $p_1, p_2 \in \mathrm{Path}$ 具有相同终局 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 却获得相异评价 $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$，则称该评价是**历史敏感的（history-sensitive）**。
4. **康德控制原则与道德运气见证**：给定主体的可控因素读出 $\mathrm{control} : X \to B$（刻画主体“能够”自主决定的范围）与道德评价 $\mathrm{evaluation} : X \to L$（刻画主体所承受的“应当/归责”裁决），称系统满足**康德控制原则**，若存在映射 $g : B \to L$ 使得 $\mathrm{evaluation} = g \circ \mathrm{control}$；称状态对 $(x_1, x_2) \in X^2$ 为**道德运气见证**，若 $\mathrm{control}(x_1) = \mathrm{control}(x_2)$ 且 $\mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)$。
:::

::: {.theorem #thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness title="无完全预测的实践决策充分性与跨学说规范标度翻转定理" lean="D5/S3/ConceptDynamics/DecisionValue/DecisionWithoutFullPrediction.decision_sufficiency_without_full_prediction D5/S3/ConceptDynamics/DecisionValueScale/NormativeScaleChoiceNonuniqueness.normative_scale_choice_nonuniqueness"}
关于亚里士多德实践三段论中的小前提信息需求与大前提规范标度聚合，以下两项定理成立：

1. **无完全预测的实践决策充分性（`decision_sufficiency_without_full_prediction`）**：在指定的二状态、二行动收益模型中，两个状态共享完全相同的最大化行动集 $T_{\mathrm{opt}}$，但具有不同的完整收益廓线 $T_{\mathrm{full}}$。因此，常值认知读出 $q$ 对最优行动集目标 $T_{\mathrm{opt}}$ 是完全充分的（可无损导出正确的实践行动结论），尽管它无法恢复完整的理论收益廓线 $T_{\mathrm{full}}$。
2. **规范效用标度选择的聚合非唯一性（`normative_scale_choice_nonuniqueness`）**：在二学说（$\mathrm{doctrine} \in \mathrm{Bool}$，先验概率各为 $1/2$）、二行动（$\mathrm{action} \in \mathrm{Bool}$）模型中，设效用矩阵为 $u_{\alpha,\beta}(\mathrm{true}, \mathrm{true}) = \alpha$、$u_{\alpha,\beta}(\mathrm{false}, \mathrm{false}) = \beta$，其余项为 $0$。则存在两组严格为正的标度参数 $\alpha_1, \beta_1 > 0$ 与 $\alpha_2, \beta_2 > 0$，它们在每个单一学说内部诱导出完全相同的严格行动序：

   $$
   \forall d, a_L, a_R \in \mathrm{Bool},\quad u_{\alpha_1,\beta_1}(d, a_L) > u_{\alpha_1,\beta_1}(d, a_R) \iff u_{\alpha_2,\beta_2}(d, a_L) > u_{\alpha_2,\beta_2}(d, a_R),
   $$

   但在跨学说期望效用下却导出完全相反的最优行动选择：

   $$
   \mathbb{E}[u_{\alpha_1,\beta_1}(\cdot, \mathrm{true})] > \mathbb{E}[u_{\alpha_1,\beta_1}(\cdot, \mathrm{false})], \qquad \mathbb{E}[u_{\alpha_2,\beta_2}(\cdot, \mathrm{false})] > \mathbb{E}[u_{\alpha_2,\beta_2}(\cdot, \mathrm{true})].
   $$
:::

::: {.proof}
第 1 项通过显式核验两个状态下的行动收益在最高点处达到相同的最大化子集，故 $T_{\mathrm{opt}}$ 在整个二状态空间上为常值映射，从而自然通过常值读出分解；而两状态的收益数值不同，故 $T_{\mathrm{full}}$ 在常值纤维上非常值，无法分解。第 2 项中，只要 $\alpha, \beta > 0$，学说 $\mathrm{true}$ 下必有 $u(\mathrm{true},\mathrm{true}) = \alpha > 0 = u(\mathrm{true},\mathrm{false})$，学说 $\mathrm{false}$ 下必有 $u(\mathrm{false},\mathrm{false}) = \beta > 0 = u(\mathrm{false},\mathrm{true})$，故任意两组正参数均保持完全一致的学说内序数偏好；取 $(\alpha_1, \beta_1) = (2, 1)$ 与 $(\alpha_2, \beta_2) = (1, 2)$，则期望效用分别为 $\frac{1}{2}\alpha_1 = 1 > \frac{1}{2} = \frac{1}{2}\beta_1$ 与 $\frac{1}{2}\beta_2 = 1 > \frac{1}{2} = \frac{1}{2}\alpha_2$，严格翻转。完整证明由 Lean 4 内核检验。
:::

::: {.viz src="luck-and-agenda" preset="reversal" height="500"}
**排序不变，换标度选择就翻转。** 两个学说各占 $1/2$，$u(\mathrm{true}, \mathrm{true}) = \alpha$、$u(\mathrm{false}, \mathrm{false}) = \beta$，其余为 $0$。时间轴把标度从本节手算例的 $(3, 1)$ 沿虚线换到 $(1, 3)$：右侧收益表里每个学说偏好的格子始终不变（$8$ 项严格比较全部相同），期望效用却从 $(1.5, 0.5)$ 变成 $(0.5, 1.5)$，最优行动由 $\mathrm{true}$ 翻成 $\mathrm{false}$。平面上的对角线 $\alpha = \beta$ 是平局线，小方块标出 Lean 证明所用的 $(2, 1)$ 与 $(1, 2)$（定理 [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness] 第 2 项）。
:::

## 6.1.2 休谟实然—应然分离、历史敏感评价与规范标度非唯一性

休谟在《人性论》（第三卷第一章第一节）中提出了著名的“实然—应然”（is–ought）诘难：我们不能从纯粹陈述“是什么”的描述性命题中，直接演绎出“应当做什么”的规范性命题。在实践三段论的语言里，这意味着：**小前提（哪怕是完备无遗的事实描述）永远无法单独充当或唯一决定大前提（规范许可或价值评判）**。

不仅如此，在伦理学内部，边沁与密尔的**功利主义/纯后果论（consequentialism）**主张行为的道德评价完全取决于其产生的终局事态（$\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$），而亚里士多德的美德伦理学、康德的动机义务论以及诺齐克的历史权利论则坚持**历史敏感性（history sensitivity）**：两条通往同一终局状态的路径 $p_1, p_2$（例如“通过诚实劳动获得财富”与“通过欺诈获得同等财富”，或者威廉姆斯笔下“以背弃道德义务为代价绘出杰作”与“在不侵害他人义务的前提下绘出杰作”），因其履历与意图轨迹不同，具有截然不同的道德评价。定理 [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity] 严格证明了这两条不可约简性边界。

::: {.theorem #thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity title="完备事实下的规范分歧、描述—规范分离与历史敏感评价不可约简定理" lean="D5/S3/ConceptDynamics/Deliberation/InformationCompleteNormativeDivergence.complete_information_permits_normative_divergence D5/S3/ConceptDynamics/NormativeStructure/DescriptiveNormativeSeparation.descriptive_structure_does_not_uniquely_determine_norms D5/S3/ConceptDynamics/NormativeStructure/HistorySensitiveOutcomeReductionObstruction.history_sensitive_evaluation_not_outcome_reducible"}
关于事实描述与规范评价之间的逻辑边界以及历史路径与终局结果的分离，以下三项定理成立：

1. **完备事实信息下的规范分歧定理（`complete_information_permits_normative_divergence`）**：在任意非空状态类型 $X$ 上，即便事实认知读出 $q : X \to I$ 是严格单射（提供完备无遗的事实信息），只要规范值域中存在两个不同的规范评价值 $u_1 \neq u_2$，就必定存在两个规范评价函数在某状态上发生分歧；反之，对于任何非单射读出 $q$，存在两个达成完全规范共识的布尔规范以及一个无法通过 $q$ 分解的独立布尔目标。
2. **描述性结构不唯一决定规范许可定理（`descriptive_structure_does_not_uniquely_determine_norms`）**：对任意给定的描述性结构 $\mathcal{D} : \mathrm{DescriptiveStructure}(\mathrm{State}, \mathrm{Action}, \mathrm{Description})$ 及任意行动 $a \in \mathrm{Action}$，均存在两个具有完全相同底层描述结构（$\mathcal{N}_1.\mathrm{descriptive} = \mathcal{D} = \mathcal{N}_2.\mathrm{descriptive}$）的规范扩张 $\mathcal{N}_1, \mathcal{N}_2$，其中 $\mathcal{N}_1$ 允许一切状态下的所有行动（$\forall s, a,\ \mathcal{N}_1.\mathrm{permitted}(s, a)$），而 $\mathcal{N}_2$ 禁止一切状态下的所有行动（$\forall s, a,\ \neg\mathcal{N}_2.\mathrm{permitted}(s, a)$）。因此，不存在任何从描述性结构到规范许可谓词的推理算子 $\mathrm{infer}$ 能同时导出或调和两者。
3. **历史敏感评价的结果约简阻断定理（`history_sensitive_evaluation_not_outcome_reducible`）**：设终局映射为 $\mathrm{endpoint} : \mathrm{Path} \to \mathrm{Outcome}$，路径规范评价为 $\mathrm{evaluation} : \mathrm{Path} \to \mathrm{Evaluation}$。只要存在两条路径 $p_1, p_2 \in \mathrm{Path}$ 共享相同的终局结果 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 却具有不同的规范评价 $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$，就不存在任何仅依赖终局结果的后果论评价函数 $\mathrm{outcomeEvaluation} : \mathrm{Outcome} \to \mathrm{Evaluation}$ 满足 $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$。
:::

::: {.proof}
第 1 项前半部分在非空载体 $X$ 上直接取常值映射 $\lambda \_.\,u_1$ 与 $\lambda \_.\,u_2$，其分歧与 $q$ 是否为单射无关；后半部分利用非单射读出 $q$ 的碰撞对 $q(x_1) = q(x_2)$（$x_1 \neq x_2$）构造在该对上取值相反的布尔目标。第 2 项对给定的 $\mathcal{D}$ 显式填入全真谓词 $\lambda s\,a.\,\mathrm{True}$ 与全假谓词 $\lambda s\,a.\,\mathrm{False}$ 构成 $\mathcal{N}_1, \mathcal{N}_2$，在给定行动 $a$ 上验证 $\mathcal{N}_1.\mathrm{permitted} \neq \mathcal{N}_2.\mathrm{permitted}$，从而任何单值函数 $\mathrm{infer}(\mathcal{D})$ 均不可能同时等于两者。第 3 项由函数复合的核包含性质直接得出：若 $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$，则 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 必强制 $\mathrm{evaluation}(p_1) = \mathrm{evaluation}(p_2)$，与历史敏感见证对矛盾。完整证明由 Lean 4 内核检验。
:::

::: {.viz src="luck-and-agenda" preset="history" height="500"}
**同一终局，评价不同：只看结果不够。** 本节后面手算例中高更的四条路径，按（艺术终局，评价）排列：$p_{\mathrm{G,succ}}$ 与 $p_{\mathrm{D,succ}}$ 同在 $\mathtt{Masterpiece}$ 一列，评价却是 $\mathtt{VindicatedFault}$ 与 $\mathtt{AdmirableVirtue}$；$p_{\mathrm{G,fail}}$ 与 $p_{\mathrm{D,fail}}$ 同在 $\mathtt{NoMasterpiece}$ 一列，评价也不同。两条品红线是两个历史敏感见证，$9$ 个 $g$ 中没有一个满足 $\mathrm{evaluation} = g \circ \mathrm{endpoint}$；按同终局或同评价粘合，四条路径并成一个类（定理 [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity] 第 3 项）。
:::

## 6.1.3 康德“应当蕴含能够”、控制原则与威廉姆斯—内格尔道德运气商

在《纯粹理性批判》（A548/B576，A807/B835）与《道德形而上学奠基》（1785）中，康德确立了现代义务论的两块基石：其一是**“应当蕴含能够”（*Sollen impliziert Können* / *ought implies can*）**——道德律令对主体提出的任何规范要求或责任归属，都必须落在主体能够自主控制与履行的能力边界之内；其二是由此派生的**控制原则（Control Principle）**——主体只有在两个情境中作出了不同的自主意志决定（即控制读出 $\mathrm{control}(x_1) \neq \mathrm{control}(x_2)$）时，才应当承受不同的道德褒贬（$\mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)$）。用概念动力学的语言表述，康德的“应当蕴含能够”与控制原则严格等价于：**道德评价映射 $\mathrm{evaluation} : X \to L$ 必须通过主体的可控能力与意志读出 $\mathrm{control} : X \to B$ 进行因子分解**（$\mathrm{evaluation} = g \circ \mathrm{control}$）。

然而，1976 年伯纳德·威廉姆斯与托马斯·内格尔在亚里士多德学会同题研讨会论文《道德运气》（"Moral Luck"）中指出，人类现实的伦理与法律评价深刻地违背了这一分解要求：

- 威廉姆斯考察了画家**高更（Gauguin）**抛妻弃子前往塔希提岛作画的决定（内在追认运气，intrinsic/retrospective justification luck）：高更在出发时刻所能控制的抉择 $\mathrm{control}$ 是固定的，但如果他最终成为伟大的画家，世界（乃至他自己的回顾性伦理评判）对其决定的评价，与他因旅途染病或才华枯竭而沦为失败者时的评价截然不同；
- 内格尔则将道德运气系统划分为**结果运气**（鲁莽司机是否撞上行人）、**境遇运气**（普通公民是否生于纳粹统治时期而面临严酷道德考验）、**构成运气**（天生的嫉妒或仁慈性格）与**因果运气**。只要剥离掉一切不受主体控制的运气成分，$\mathrm{control}$ 的范围就会急剧坍缩。

定理 [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient] 不仅证明了有限空间上“控制原则成立”与“无道德运气见证”的严格对偶，更给出了解决这一伦理困境的**泛商构造**：当一个现有的道德或法律评价体系 $\mathrm{evaluation}$ 混入了运气成分时，我们可以对状态空间取由“$\mathrm{evaluation}(x) = \mathrm{evaluation}(y)$ 或 $\mathrm{control}(x) = \mathrm{control}(y)$”生成的等价闭包商空间 $X / \mathrm{fairKernel}$。由此得到的商评价 $\mathrm{fairEvaluation}$ 是**既消除了全部道德运气不公（严格通过 $\mathrm{control}$ 分解）、又最大程度保留了原评价区分度**的唯一泛商结构！

::: {.theorem #thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient title="康德控制原则下降充要判据与最大控制相容公正评价商定理" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/MaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation"}
设 $X$ 为非空状态空间，$\mathrm{control} : X \to B$ 为主体的可控因素读出，$\mathrm{evaluation} : X \to L$ 为规范评价映射。以下两项定理成立：

1. **康德控制原则下降充要定理（`moral_luck_descent_iff`）**：当状态空间 $X$、控制值域 $B$ 与评价值域 $L$ 均为有限类型且 $X$ 非空时，规范评价 $\mathrm{evaluation}$ 通过可控读出 $\mathrm{control}$ 因子分解（满足康德控制原则 $\exists g : B \to L,\ \mathrm{evaluation} = g \circ \mathrm{control}$），当且仅当空间中不存在任何“同控制而异评价”的道德运气见证对：

   $$
   \big(\exists g : B \to L,\ \mathrm{evaluation} = g \circ \mathrm{control}\big) \iff \neg\big(\exists x_1, x_2 \in X,\ \mathrm{control}(x_1) = \mathrm{control}(x_2) \land \mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)\big).
   $$

2. **最大控制相容评价商的泛性质（`maximal_control_compatible_evaluation`）**：在任意非空状态类型 $X$ 上，令 $\mathrm{fairKernel}(\mathrm{evaluation}, \mathrm{control})$ 为由二元关系 $R(x, y) :\Longleftrightarrow \mathrm{evaluation}(x) = \mathrm{evaluation}(y) \lor \mathrm{control}(x) = \mathrm{control}(y)$ 生成的等价闭包，并记商投影为 $\mathrm{fairEvaluation} : X \to X / \mathrm{fairKernel}$。则：

   - $\mathrm{fairEvaluation}$ 同时通过原评价 $\mathrm{evaluation}$ 与可控读出 $\mathrm{control}$ 因子分解（即既忠实于原评价的粗化，又严格满足康德控制原则）；
   - （泛最大性）对任何同时通过 $\mathrm{evaluation}$ 与 $\mathrm{control}$ 分解的候选公正评价 $\mathrm{candidate} : X \to Q$，它必定唯一地通过 $\mathrm{fairEvaluation}$ 因子分解。
:::

::: {.proof}
第 1 项中，正向由 $\mathrm{evaluation} = g \circ \mathrm{control}$ 在 $\mathrm{control}(x_1) = \mathrm{control}(x_2)$ 两端作用 $g$ 即得无运气见证；反向在已实现控制像集 $\mathrm{range}(\mathrm{control})$ 上由纤维恒定性唯一定义 $g$，并在像集外利用 $X$ 非空与 $L$ 非空取定默认元素完成延拓。第 2 项中，根据生成等价关系 `Relation.EqvGen` 的定义，$\mathrm{evaluation}(x) = \mathrm{evaluation}(y)$ 与 $\mathrm{control}(x) = \mathrm{control}(y)$ 分别直接蕴含 $(x, y) \in \mathrm{fairKernel}$，故 $\mathrm{ker}(\mathrm{evaluation}) \le \mathrm{fairKernel}$ 且 $\mathrm{ker}(\mathrm{control}) \le \mathrm{fairKernel}$，从而商投影 $\mathrm{fairEvaluation}$ 同时通过两个读出分解；反之，若候选映射 $\mathrm{candidate}$ 同时通过两者分解，则其等价核 $\mathrm{ker}(\mathrm{candidate})$ 同时包含 $\mathrm{ker}(\mathrm{evaluation})$ 与 $\mathrm{ker}(\mathrm{control})$，由等价闭包的最小性知 $\mathrm{fairKernel} \le \mathrm{ker}(\mathrm{candidate})$，故 $\mathrm{candidate}$ 通过商空间 $X / \mathrm{fairKernel}$ 分解。完整证明由 Lean 4 内核检验。
:::

::: {.example #ex-wp-ch06-s01-practical-syllogism-gauguin-luck-and-scale-reversal title="威廉姆斯“高更难题”四路径道德运气商坍缩与跨学说效用标度翻转手算"}
我们通过两个显式有限算例，手算核验本节的全部核心定理：

1. **威廉姆斯“高更难题”的历史敏感性、道德运气见证与康德控制商坍缩**：
   构建一个包含四条人生历史路径的空间 $\mathrm{Path} = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}, p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$，分别代表画家在面临家庭责任与艺术追求冲突时的四种境遇：

   - $p_{\mathrm{G,succ}}$：高更选择抛弃家庭义务赴岛作画（可控抉择 $\mathrm{control} = \mathtt{AbandonDuty}$），且幸运地避开疾病、创作成就传世杰作（艺术终局 $\mathrm{endpoint} = \mathtt{Masterpiece}$，世俗/回顾性评价 $\mathrm{eval} = \mathtt{VindicatedFault}$）；
   - $p_{\mathrm{G,fail}}$：高更作出完全相同的抛弃义务抉择（$\mathrm{control} = \mathtt{AbandonDuty}$），但途中遭遇海难或疾病导致创作失败（艺术终局 $\mathrm{endpoint} = \mathtt{NoMasterpiece}$，回顾性评价 $\mathrm{eval} = \mathtt{UnforgivenGuilt}$）；
   - $p_{\mathrm{D,succ}}$：恪守义务的画家留在家人身边履行责任（$\mathrm{control} = \mathtt{FulfillDuty}$），同时凭借本地题材同样创作成就传世杰作（$\mathrm{endpoint} = \mathtt{Masterpiece}$，评价 $\mathrm{eval} = \mathtt{AdmirableVirtue}$）；
   - $p_{\mathrm{D,fail}}$：恪守义务的画家履行了家庭责任（$\mathrm{control} = \mathtt{FulfillDuty}$），但因精力分散未能画出杰作（$\mathrm{endpoint} = \mathtt{NoMasterpiece}$，评价 $\mathrm{eval} = \mathtt{AdmirableVirtue}$）。

   | 历史路径 $p \in \mathrm{Path}$ | 可控意志读出 $\mathrm{control}(p)$ | 艺术终局 $\mathrm{endpoint}(p)$ | 回顾性评价 $\mathrm{eval}(p)$ | 最大控制相容商 $\mathrm{fairEvaluation}(p)$ |
   | :--- | :---: | :---: | :---: | :---: |
   | $p_{\mathrm{G,succ}}$（弃责且成杰作） | $\mathtt{AbandonDuty}$ | $\mathtt{Masterpiece}$ | $\mathtt{VindicatedFault}$ | $[p_{\mathrm{G}}] = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ |
   | $p_{\mathrm{G,fail}}$（弃责且未成作） | $\mathtt{AbandonDuty}$ | $\mathtt{NoMasterpiece}$ | $\mathtt{UnforgivenGuilt}$ | $[p_{\mathrm{G}}] = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ |
   | $p_{\mathrm{D,succ}}$（守责且成杰作） | $\mathtt{FulfillDuty}$ | $\mathtt{Masterpiece}$ | $\mathtt{AdmirableVirtue}$ | $[p_{\mathrm{D}}] = \{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ |
   | $p_{\mathrm{D,fail}}$（守责且未成作） | $\mathtt{FulfillDuty}$ | $\mathtt{NoMasterpiece}$ | $\mathtt{AdmirableVirtue}$ | $[p_{\mathrm{D}}] = \{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$ |

   - **历史敏感评价不可约简为终局结果（定理 [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity]，第 (3) 款）**：比较 $p_{\mathrm{G,succ}}$ 与 $p_{\mathrm{D,succ}}$，两者达到了完全相同的艺术终局 $\mathrm{endpoint} = \mathtt{Masterpiece}$，但由于历史路径中的义务履行不同，$\mathrm{eval}(p_{\mathrm{G,succ}}) = \mathtt{VindicatedFault} \neq \mathtt{AdmirableVirtue} = \mathrm{eval}(p_{\mathrm{D,succ}})$，故任何纯结果评价函数都无法恢复 $\mathrm{eval}$。
   - **道德运气见证与最大控制相容商（定理 [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient]）**：比较 $p_{\mathrm{G,succ}}$ 与 $p_{\mathrm{G,fail}}$，高更的可控抉择完全一致（$\mathrm{control} = \mathtt{AbandonDuty}$），但外生运气使回顾性评价分裂为 $\mathtt{VindicatedFault} \neq \mathtt{UnforgivenGuilt}$，构成显式的道德运气见证。当我们取等价闭包商 $\mathrm{fairEvaluation}$ 时，$\mathrm{control}(p_{\mathrm{G,succ}}) = \mathrm{control}(p_{\mathrm{G,fail}})$ 强制将两者粘合为单一等价类 $[p_{\mathrm{G}}] = \{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$，而 $\mathrm{eval}(p_{\mathrm{D,succ}}) = \mathrm{eval}(p_{\mathrm{D,fail}})$（以及同控制）将后两者粘合为 $[p_{\mathrm{D}}] = \{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$——精准还原了康德纯粹按善良意志与义务履行划分的两类道德评价！

2. **无完全预测的实践决策充分性与跨学说规范标度翻转手算（定理 [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness]）**：
   先看二状态收益表：设状态 $s_1$ 下两行动收益为 $u(s_1, a_{\mathrm{true}}) = 10 > 2 = u(s_1, a_{\mathrm{false}})$，状态 $s_2$ 下收益为 $u(s_2, a_{\mathrm{true}}) = 4 > 1 = u(s_2, a_{\mathrm{false}})$。尽管常值小前提读出 $q(s_1) = q(s_2) = ()$ 无法区分完整收益廓线 $(10, 2) \neq (4, 1)$，但两状态下的最优行动集恒为 $T_{\mathrm{opt}}(s_1) = T_{\mathrm{opt}}(s_2) = \{a_{\mathrm{true}}\}$，故常值读出对实践三段论选出 $a_{\mathrm{true}}$ 完全充分。

   再看跨学说标度：设学说 $d \in \{\mathrm{true}, \mathrm{false}\}$ 先验概率各为 $1/2$。在两组正标度 $(\alpha_1, \beta_1) = (3, 1)$ 与 $(\alpha_2, \beta_2) = (1, 3)$ 下，对比期望效用：

   | 规范标度参数 $(\alpha, \beta)$ | 学说 $\mathrm{true}$ 下行动 $(\mathrm{true}, \mathrm{false})$ 收益 | 学说 $\mathrm{false}$ 下行动 $(\mathrm{true}, \mathrm{false})$ 收益 | 期望效用 $\big(\mathbb{E}[u(\cdot,\mathrm{true})],\ \mathbb{E}[u(\cdot,\mathrm{false})]\big)$ | 最优行动选择 |
   | :--- | :---: | :---: | :---: | :---: |
   | 标度一 $(\alpha_1, \beta_1) = (3, 1)$ | $(3, 0)$（严格偏好 $\mathrm{true}$） | $(0, 1)$（严格偏好 $\mathrm{false}$） | $(1.5,\ 0.5)$ | $\mathrm{true}$ |
   | 标度二 $(\alpha_2, \beta_2) = (1, 3)$ | $(1, 0)$（严格偏好 $\mathrm{true}$） | $(0, 3)$（严格偏好 $\mathrm{false}$） | $(0.5,\ 1.5)$ | $\mathrm{false}$ |

   在每个单一学说内部的严格偏好序毫无改变的前提下，跨学说聚合的最优行动却由 $\mathrm{true}$ 彻底翻转为 $\mathrm{false}$。
:::

::: {.viz src="luck-and-agenda" preset="gauguin" height="500"}
**四条人生路径粘成两类。** 按（可控抉择，评价）排列上面的四条路径：同样弃责的 $p_{\mathrm{G,succ}}$ 与 $p_{\mathrm{G,fail}}$ 同列而评价不同，构成道德运气见证。时间轴逐对粘合同控制或同评价的路径，粘到底剩下两个青色对角块 $\{p_{\mathrm{G,succ}}, p_{\mathrm{G,fail}}\}$ 与 $\{p_{\mathrm{D,succ}}, p_{\mathrm{D,fail}}\}$，正是表中的 $\mathrm{fairEvaluation}$。四条路径的 $15$ 种划分中只有 $2$ 种同时粗于评价核与控制核，它们都粗于这两类（定理 [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient]）。
:::

::: {.remark #rem-wp-ch06-s01-aristotle-anscombe-davidson-kant-williams-scope title="亚里士多德、康德与威廉姆斯的形式化对话边界"}
本节的定理体系清晰地划定了个人实践理性与道德归责的形式边界：首先，亚里士多德的实践三段论与安斯康姆—戴维森的理由解释无需建立在理论全知之上——只要信念读出 $q$ 的等价核细化了最优行动集 $T_{\mathrm{opt}}$ 的等价核，不完全预测下的理性行动就具备完全充分性（`decision_sufficiency_without_full_prediction`）。其次，休谟的实然—应然分离（`descriptive_structure_does_not_uniquely_determine_norms`）与跨学说基数标度的非唯一性（`normative_scale_choice_nonuniqueness`）表明，从事实描述到规范行动结论的跃迁必然包含不可由纯粹观察替代理性主体承担的规范承诺。最后，康德的“应当蕴含能够”与威廉姆斯—内格尔的道德运气并非不可调和的死结：`moral_luck_descent_iff` 与 `maximal_control_compatible_evaluation` 给出了精确测量道德运气缺口并将其正交投影到最大控制相容商空间 $\mathrm{fairEvaluation}$ 的典范算子。在下一节（[第 6.2 节](ch06-s02-hohfeldian-rights-and-rawlsian-veil-of-ignorance.md)）中，我们将从个体的行动与归责走向人际权利结构、罗尔斯无知之幕与民主制度的可争辩性。
:::
