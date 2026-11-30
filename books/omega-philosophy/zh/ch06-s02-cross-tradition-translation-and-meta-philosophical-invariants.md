# 6.2 跨传统概念不可通约性、结构同态保持与比较元哲学不变量

在[第 6.1 节](ch06-s01-confucian-shu-and-mohist-impartial-orbit-averages.md)中，我们证明了在共享角色配置空间内，成对角色换位（恕道）与全排列不变性（兼爱／普遍化）唯一归结为角色置换轨道商分解。然而，当我们的视野从单一传统内部的规范对称扩展到**跨文明、跨范式的比较元哲学（Comparative Metaphilosophy）**时，一系列更为棘手的哲学难题便浮出水面：**当古希腊亚里士多德传统、先秦儒墨道传统、印度佛学传统与现代分析哲学使用各自的概念词汇表切分世界时，不同概念图式之间的“不可通约性”（Incommensurability）在数学上究竟是什么？跨语言翻译在什么条件下必然损失信息、又在什么条件下能够实现联合无损恢复与交商同态下降？即使两个传统对全部经验事实达成完全一致，它们的规范价值判断、跨学派效用标度与概念修复路径是否仍会呈现结构性的不可化约分岔？**

本节围绕托马斯·库恩（Thomas Kuhn）、唐纳德·戴维森（Donald Davidson）与阿拉斯代尔·麦金太尔（Alasdair MacIntyre）关于概念图式与不可通约性的经典争论，证明八项经形式化验证的核心定理，为跨传统比较哲学确立精确的翻译损失单调律、联合无损通信判据、事实—规范分离定律与跨学派尺度翻转定理。

---

## 6.2.1 库恩、麦金太尔与戴维森之争：翻译损失单调性、语言后加工屏障与联合无损判据

在二十世纪科学哲学与比较元哲学中，“概念不可通约性”引发了一场旷日持久的大辩论：

- **托马斯·库恩**在《科学革命的结构》（1962）与**阿拉斯代尔·麦金太尔**在《谁之正义？何种合理性？》（1988）中指出，不同的科学范式或伦理传统拥有各自的词汇分类网（lexical taxonomy）与评价标准，将甲传统的概念硬塞进乙传统的现有词格中，往往会抹去关键的现象区分。
- **唐纳德·戴维森**则在《论“概念图式”这一观念本身》（*On the Very Idea of a Conceptual Scheme*, 1974）中反驳道：如果两个所谓的“概念图式”彻底不可互相翻译，我们甚至无法辨认对方是在进行有意义的言语与理性活动；因此，可理解的跨传统比较必然预设某种共享的底层世界参照与共同结构下降通道。

形式概念动力学通过三项通信与翻译定理，将库恩—麦金太尔的“翻译损失警告”与戴维森的“共同商结构条件”同时精确化为数学定理：

1. **语言后加工无法凭空恢复已丢失的区分（`language_postprocessing_preserves_missing_distinction`）**：设甲传统的语言读出映射为 $L : X \to \mathrm{Language}$，目标现象读出为 $T : X \to \mathrm{Phenomenon}$。如果在底层状态对 $x, y \in X$ 上，语言 $L$ 已经将两者合并为同一词项（$L(x) = L(y)$），而它们在目标现象上截然不同（$T(x) \ne T(y)$），那么**对语言 $L$ 的输出所作的任何确定性词典转换、语法重组或诠释后加工 $g : \mathrm{Language} \to \mathrm{Output}$，都必然在 $x$ 与 $y$ 上给出完全相同的输出 $(g \circ L)(x) = (g \circ L)(y)$**！这就是库恩局部不可通约性的代数本质：一旦源语言的商核在目标现象方向上存在盲区，单靠在词汇表表面做文字转译绝不可能找回已湮灭的现象区分。
2. **翻译损失在确定性后加工下的单调递增律（`translation_loss_monotone`）**：在赋有归一化非负状态质量的有限载体上，对语言读出 $q$ 施加任何确定性翻译或压缩后加工 $g$，不仅只会单调扩大“被读出合并却被目标分离”的翻译缺陷状态对集合（$D(q, T) \subseteq D(g \circ q, T)$），而且**只会单调增加或保持关于目标现象的残余条件香农熵（$H(T \mid q) \le H(T \mid g \circ q)$）**。
3. **跨传统联合无损通信判据与交商唯一满同态下降（`joint_lossless_communication_criterion`）**：那么，如何突破单一语言的局部盲区、实现戴维森与麦金太尔所追寻的跨传统互补会通？该定理给出了四重结构裁决：（i）多传统／多通道联合压缩保持联合行为核无损，**当且仅当**联合压缩映射在已实现的联合记录值域（realized joint range）上是单射；（ii）各局部通道在自身边缘值域上的单射性是联合无损的充分条件；（iii）但**局部单射并非必要条件**——定理显式给出了一个精妙的布尔相关反例：即便单个传统通道的局部压缩不是单射，只要两个传统通道之间的跨通道相关性锁死了联合实现集，联合通信依然可以达到百分之百无损！（iv）更进一步，若两个传统读出商 $\mathrm{Quotient}(\sim_1)$ 与 $\mathrm{Quotient}(\sim_2)$ 均接收来自某共同投射 $W$ 的相容满射，则**存在唯一**从 $W$ 到两者等价核交商（meet quotient）$\mathrm{Quotient}(\sim_1 \sqcap \sim_2)$ 的满同态下降映射 $\operatorname{descend} : W \to \mathrm{Quotient}(\sim_1 \sqcap \sim_2)$！这为“融汇东西方两大传统的分类切口以构造更精细的联合元哲学视野”提供了严格的泛代数保证。

::: {.definition #def-oph-ch06-s02-translation-loss-and-metanormative-scale title="目标相对翻译损失、等价核交商同态下降与跨学派效用标度"}
设 $X$ 为非空状态空间，$p : X \to \mathbb{R}_{\ge 0}$ 为有限情形下的归一化状态质量分布。

1. **翻译合并缺陷集与残余条件熵（Translation Merge Defect and Residual Conditional Entropy）**：给定语言读出 $q : X \to L$ 与目标现象映射 $T : X \to P$，定义**翻译合并缺陷集**为被 $q$ 合并但被 $T$ 区分的状态对集合 $D(q, T) := \{(x, y) \in X \times X \mid q(x) = q(y) \land T(x) \ne T(y)\}$；在有限分布 $p$ 下，定义翻译关于目标的**残余条件熵损失**为 $H(T \mid q)$。

2. **多通道联合压缩与等价核交商（Joint Compression and Setoid Meet Quotient）**：对索引集 $I$ 上的行为读出族 $\{B_i : X \to \mathcal{B}_i\}_{i \in I}$ 与局部压缩词典 $\{c_i : \mathcal{B}_i \to \mathcal{M}_i\}_{i \in I}$，记联合行为读出为 $B_{\mathrm{full}}(x) := (B_i(x))_{i \in I}$，联合压缩消息读出为 $M_{\mathrm{joint}}(x) := (c_i(B_i(x)))_{i \in I}$。对载体 $Y$ 上的两个等价关系（Setoid）$\sim_1, \sim_2$，其**交等价关系（Setoid Meet）**定义为 $(y \sim_{1 \sqcap 2} y') \iff (y \sim_1 y' \land y \sim_2 y')$，对应商空间记为 $\mathrm{Quotient}(\sim_1 \sqcap \sim_2)$。

3. **跨学派基数效用标度与多维修复成本收据（Cross-Doctrine Utility Scales and Vector Repair Cost Receipts）**：在双学派决策模型中，设两个学派 $d \in \{\mathtt{true}, \mathtt{false}\}$ 具有等权先验权重 $\frac{1}{2}$，各自对行动 $a \in \{\mathtt{true}, \mathtt{false}\}$ 的正对角基数效用标度由参数对 $(\alpha, \beta) \in \mathbb{R}_{>0}^2$ 给定。在多维概念修复中，每份修复收据（receipt）携带分量成本向量 $c = (c_{\mathrm{time}}, c_{\mathrm{space}})$，按分量偏序 $c \le c' \iff (c_{\mathrm{time}} \le c'_{\mathrm{time}} \land c_{\mathrm{space}} \le c'_{\mathrm{space}})$ 比较。
:::

::: {.theorem #thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion title="翻译损失单调性、语言后加工盲区保持与跨传统联合无损通信及交商下降定理" lean="D5/S3/ConceptDynamics/Communication/TranslationLossMonotonicity.translation_loss_monotone D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction D5/S3/ConceptDynamics/Communication/JointLosslessCommunicationCriterion.joint_lossless_communication_criterion"}
在跨传统语言翻译、后加工屏障与多通道联合通信理论中，以下三项定理成立：

1. **翻译损失与残余条件熵的单调递增定理**（`translation_loss_monotone`）：在赋有归一化非负状态质量分布的有限载体上，对读出映射施加任意确定性后加工 $g$，只会扩大或保持“被读出合并但被目标分离”的状态对缺陷集合（$D(q, T) \subseteq D(g \circ q, T)$），且只会增加或保持目标的残余条件香农熵（$H(T \mid q) \le H(T \mid g \circ q)$）。
2. **语言后加工无法消除缺失区分定理**（`language_postprocessing_preserves_missing_distinction`）：若两个状态 $x, y \in X$ 具有相同的语言读出 $L(x) = L(y)$ 却对应不同的目标现象 $T(x) \ne T(y)$，则对该语言读出的任何确定性后加工映射 $g : \mathrm{Language} \to \mathrm{Output}$ 均在 $x$ 与 $y$ 上给出相同的输出 $(g \circ L)(x) = (g \circ L)(y)$。
3. **联合无损通信充要判据与交商唯一满同态下降定理**（`joint_lossless_communication_criterion`）：（i）多通道联合压缩保持联合行为等价核（$\ker M_{\mathrm{joint}} = \ker B_{\mathrm{full}}$），当且仅当联合压缩映射在已实现的联合记录值域 $\operatorname{range}(B_{\mathrm{full}})$ 上是单射；（ii）各局部压缩在自身实现值域上的单射性足以保证联合无损，但存在布尔反例表明当局部单射不成立时联合无损判据仍可成立；（iii）对任意通过共同满射投影 $p : Y \to W$ 相容投射到两个商空间 $\mathrm{Quotient}(\sim_1)$ 与 $\mathrm{Quotient}(\sim_2)$ 的结构，存在唯一的满射下降同态 $\operatorname{descend} : W \to \mathrm{Quotient}(\sim_1 \sqcap \sim_2)$ 使得 $\operatorname{descend}(p(y)) = [y]_{\sim_1 \sqcap \sim_2}$。
:::

::: {.proof}
第 (1) 款结合核包含与香农条件熵的数据加工不等式：若 $q(x) = q(y)$，则必有 $g(q(x)) = g(q(y))$，故任何属于 $D(q, T)$ 的状态对 $(x, y)$ 自动属于 $D(g \circ q, T)$；由于后加工读出 $g \circ q$ 的划分纤维是原读出 $q$ 划分纤维的粗化并集，由条件香农熵在纤维合并下的 Jensen 凹性单调律即得 $H(T \mid q) \le H(T \mid g \circ q)$。

第 (2) 款由函数复合的结合律与相等替换直接给出：对任意后加工映射 $g$，由假设 $L(x) = L(y)$ 两边同时作用 $g$，立得 $(g \circ L)(x) = g(L(x)) = g(L(y)) = (g \circ L)(y)$。

第 (3) 款：（i）由于 $M_{\mathrm{joint}} = c_{\mathrm{joint}} \circ B_{\mathrm{full}}$，等式 $\ker(c_{\mathrm{joint}} \circ B_{\mathrm{full}}) = \ker(B_{\mathrm{full}})$ 成立当且仅当对一切 $x, y \in X$，$c_{\mathrm{joint}}(B_{\mathrm{full}}(x)) = c_{\mathrm{joint}}(B_{\mathrm{full}}(y)) \implies B_{\mathrm{full}}(x) = B_{\mathrm{full}}(y)$，这恰好是 $c_{\mathrm{joint}}$ 在实现值域 $\operatorname{range}(B_{\mathrm{full}})$ 上的单射性定义 `Set.InjOn`；（ii）逐坐标单射直接蕴涵乘积映射在乘积子集上单射，而取对角相关行为 $B_{\mathtt{true}}(x) = x,\; B_{\mathtt{false}}(x) = x$ 及将第二通道常值坍缩的压缩器即可构造出局部非单射但联合仍单射的布尔反例；（iii）由满射 $p : Y \to W$ 的商分解条件 $\ker(p) \subseteq \sim_1$ 与 $\ker(p) \subseteq \sim_2$ 可知 $\ker(p) \subseteq (\sim_1 \sqcap \sim_2)$，从而由商映射泛性质唯一诱导出满射下降 $\operatorname{descend} : W \to \mathrm{Quotient}(\sim_1 \sqcap \sim_2)$。完整证明由 Lean 内核检查。
:::

---

## 6.2.2 休谟“是—应当”结构分离与全信息规范分歧：为何事实同构不蕴涵价值合一

假如两个哲学传统通过[@thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion]（第 (3) 款）的联合无损通信与交商下降，已经完全消除了事实层面的翻译盲区——甚至双方都拥有了能够单射区分世界上每一个底层状态的**完备事实信息（Complete Descriptive Information）**——它们在伦理与规范判断上就一定会归于一统吗？

大卫·休谟（David Hume）在《人性论》（1739, III.i.1）中提出了著名的“是—应当问题”（Is-Ought Problem）：从纯粹关于“是什么”的事实描述，不能仅靠逻辑演绎直接推出“应当如何”的规范结论。形式概念动力学通过两项定理，将休谟洞见推进为关于事实与规范独立性的双向结构定理：

1. **固定描述结构不能唯一决定规范扩张（`descriptive_structure_does_not_uniquely_determine_norms`）**：对任意给定的、带锚点的描述性结构（`DescriptiveStructure State Action Description`）及指定行动，恒同时存在两个完全保留该描述结构的规范扩张（`NormativeExtension`）——其中一个将一切状态下的行动判定为**全许可（all-permitted）**，另一个将其判定为**全禁止（none-permitted）**；没有任何从描述结构出发的单值推断函数能够同时输出这两个相反的规范谓词！
2. **完备信息容许规范分歧、非单射信息容许规范共识（`complete_information_permits_normative_divergence`）**：该定理揭示了“事实信息完备性”与“规范价值共识”之间的彻底正交：（i）在非空状态空间上，只要规范价值域至少包含两个不同评价（$v_L \ne v_R$），**即便读出映射是完全单射（观察者拥有百分之百的完备事实信息），也依然存在在某状态处发生正面冲突的两个规范评价函数**；（ii）反之，如果读出映射不是单射（观察者存在事实盲区），却依然可以存在达成完全规范共识（`NormativeConsensus`）的两个布尔规范函数，同时存在一个无法从该粗读出中恢复的事实目标！简言之：**事实全知既不保证价值一致，价值一致也不要求事实全知**：

$$
\begin{aligned}
\operatorname{Injective}(q) \;\land\; v_L \ne v_R &\implies \exists N_L, N_R : X \to U,\; \exists w \in X,\; N_L(w) \ne N_R(w), \\
\neg\operatorname{Injective}(q) &\implies \exists N_1, N_2, T : X \to \mathrm{Bool},\; (N_1 = N_2) \;\land\; \bigl(\neg\exists h,\; T = h \circ q\bigr).
\end{aligned}
$$

---

## 6.2.3 跨学派基数尺度翻转、不可比修复成本与局部协调均衡的非唯一性

进一步地，当多个伦理或元哲学传统试图在多维价值权衡、理论悖论修复与社会礼俗协调中做出具体抉择时，形式概念动力学证明了三项不可回避的**元哲学非唯一性与不可比性边界**：

1. **序数完全一致下的跨学派基数尺度翻转（`normative_scale_choice_reversal_with_metanormative_data`）**：设两个权重相等（各占 $1/2$）的学派分别评估两个行动：学派 `true` 严格偏好行动 `true`（效用 $\alpha > 0$ 对 $0$），学派 `false` 严格偏好行动 `false`（效用 $\beta > 0$ 对 $0$）。定理证明：仅通过调整两个学派之间的跨学派基数效用比例 $(\alpha, \beta)$（例如从 $\alpha_1 > \beta_1$ 变为 $\alpha_2 < \beta_2$），可以在**百分之百保持每个学派内部一切严格序数偏好排序不变**的前提下，使聚合期望效用的最优行动发生**严格翻转**：

   $$
   \begin{aligned}
   EU_{(\alpha, \beta)}(\mathtt{true}) = \frac{\alpha}{2}, \qquad EU_{(\alpha, \beta)}(\mathtt{false}) &= \frac{\beta}{2}, \\
   \alpha_1 > \beta_1 > 0 \implies EU_{(\alpha_1,\beta_1)}(\mathtt{true}) > EU_{(\alpha_1,\beta_1)}(\mathtt{false}), \qquad
   0 < \alpha_2 < \beta_2 &\implies EU_{(\alpha_2,\beta_2)}(\mathtt{false}) > EU_{(\alpha_2,\beta_2)}(\mathtt{true}).
   \end{aligned}
   $$

   而且，若两个学派的绝对许可集合交集为空，则不存在任何联合许可的折中行动。
2. **多维概念修复的帕累托最小成本面不可比性（`incomparable_repairs_no_unique_choice`）**：当一个哲学或科学体系遭遇反例而需要修复时（参见[第三章](ch03-substrate-free-self-reference.md)），修复成本往往是多维的（例如“前向时间复杂度成本”与“前向空间复杂度成本”）。定理证明：显式存在一个最小修复成本面（minimal cost face），其中包含两份截然不同的极小修复收据——一份节省时间但耗费空间，另一份节省空间但耗费时间；两者在逐分量偏序下**互不占优（不可比）**，因而不存在唯一的客观最优修复路径！
3. **对称协调博弈中局部最优响应的非唯一性（`local_best_responses_do_not_select_unique_outcome`）**：在双方达成一致即得收益 $1$、不一致得 $0$ 的二元布尔协调博弈中，两个常值约定配置 $(\mathtt{true}, \mathtt{true})$ 与 $(\mathtt{false}, \mathtt{false})$ 在单边偏离下都是稳定的纳什／局部最优响应均衡。因此，纯粹的局部理性准则无法在多元文化礼俗（如不同文明的礼仪规范或记号约定）之间选出唯一的全局结果。

::: {.theorem #thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability title="描述—规范分离、全信息规范分歧、跨学派基数尺度翻转与不可比修复及协调非唯一性定理" lean="D5/S3/ConceptDynamics/NormativeStructure/DescriptiveNormativeSeparation.descriptive_structure_does_not_uniquely_determine_norms D5/S3/ConceptDynamics/Deliberation/InformationCompleteNormativeDivergence.complete_information_permits_normative_divergence D5/S3/ConceptDynamics/DecisionValueScale/NormativeScaleChoiceReversalWithMeta.normative_scale_choice_reversal_with_metanormative_data D5/S3/ConceptDynamics/DecisionValue/IncomparableRepairCosts.incomparable_repairs_no_unique_choice D5/S3/ConceptDynamics/DecisionValue/CoordinationBestResponseNonuniqueness.local_best_responses_do_not_select_unique_outcome"}
在跨传统规范结构、价值标度聚合、多维修复与协调博弈理论中，以下三项定理成立：

1. **描述结构与规范判断的双向独立性定理**（`descriptive_structure_does_not_uniquely_determine_norms` 与 `complete_information_permits_normative_divergence`）：（i）任何带指定行动的描述结构均同时容许全许可与全禁止两个相异的规范扩张，不存在从描述结构唯一决定规范许可谓词的函数；（ii）在非空状态空间上，任何单射读出（完备事实信息）与两个互异价值均容许发生分歧的规范函数，而任何非单射读出均同时容许达成共识的两个布尔规范函数以及一个无法经由该读出分解的布尔事实目标。
2. **跨学派基数效用尺度翻转与空交不可折中定理**（`normative_scale_choice_reversal_with_metanormative_data`）：在两个等权（各 $1/2$）学派下，正对角效用及相反的跨学派标度不等式（$\alpha_1 > \beta_1$ 与 $\alpha_2 < \beta_2$）保持每个学派内部的全部严格序数偏好排序不变，却使跨行动的期望效用严格最优选择发生完全翻转；且当两学派的许可集交集为空时，不存在联合许可的行动。
3. **不可比最小修复成本与协调博弈局部均衡非唯一性定理**（`incomparable_repairs_no_unique_choice` 与 `local_best_responses_do_not_select_unique_outcome`）：（i）在前向时间对前向空间的显式概念修复模型中，最小成本面包含两份互异的修复收据，每一份在逐分量成本比较下均不小于另一份；（ii）在一致得 $1$、不一致得 $0$ 的双人布尔协调博弈中，两个常值配置 $(\mathtt{true},\mathtt{true})$ 与 $(\mathtt{false},\mathtt{false})$ 对单边偏离均稳定，故不存在唯一的局部稳定结果。
:::

::: {.proof}
第 (1) 款：（i）在固定描述结构 `descriptive` 上，分别将许可字段设为恒真谓词 `fun _ _ => True` 与恒假谓词 `fun _ _ => False`，两者在任意锚点状态与指定行动上取值矛盾，故任何单值函数 `infer` 无法同时等于两者；（ii）在非空载体 $X$ 上取见证点 $w_0 \in X$，定义常值 $v_L$ 与常值 $v_R$ 的规范函数即在 $w_0$ 处分歧；反之，若读出 $q$ 非单射，则存在 $x_1 \ne x_2$ 使 $q(x_1) = q(x_2)$，取相同的常值布尔规范即可达成规范共识，而将 $x_1 \mapsto \mathtt{true}$、其余映为 $\mathtt{false}$ 的目标映射则无法经由 $q$ 分解。

第 (2) 款直接计算等权（$1/2$）期望效用：在标度 $(\alpha, \beta)$ 下，行动 $\mathtt{true}$ 的期望效用为 $\frac{1}{2}\alpha + \frac{1}{2}\cdot 0 = \frac{\alpha}{2}$，行动 $\mathtt{false}$ 的期望效用为 $\frac{1}{2}\cdot 0 + \frac{1}{2}\beta = \frac{\beta}{2}$。只要 $\alpha, \beta > 0$，学派 $\mathtt{true}$ 恒有 $\alpha > 0$（偏好 $\mathtt{true}$），学派 $\mathtt{false}$ 恒有 $\beta > 0$（偏好 $\mathtt{false}$），内部序数排序完全不变；但当取 $\alpha_1 > \beta_1 > 0$ 时 $\frac{\alpha_1}{2} > \frac{\beta_1}{2}$（行动 $\mathtt{true}$ 胜出），取 $0 < \alpha_2 < \beta_2$ 时 $\frac{\beta_2}{2} > \frac{\alpha_2}{2}$（行动 $\mathtt{false}$ 胜出）；许可集交集为空直接排除公共许可行动。

第 (3) 款：（i）对显式给出的前向时间优先收据与前向空间优先收据逐分量比对时间与空间成本坐标，验证双方均严格在一个维度更优而在另一维度更劣，故互不满足分量偏序 $\le$；（ii）在布尔协调博弈中，当双方同取 $\mathtt{true}$（或同取 $\mathtt{false}$）时各得最高支付 $1$，任何一方单边翻转至相反布尔值均使支付降至 $0 \le 1$，故两个常值配置均为局部最优响应稳定点。完整证明由 Lean 内核检查。
:::

---

## 6.2.4 四态跨传统翻译商交、尺度翻转与不可比修复手算审计

下面我们通过一组完整的数值与表格手算，对[@thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion]和[@thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability]中的核心定理逐一核验。

::: {.example #ex-oph-ch06-s02-cross-tradition-meet-and-scale-reversal-audit title="四态跨传统等价核交商下降、基数标度 (3,1)↔(1,3) 决策翻转与不可比修复收据手算审计"}
我们将跨传统联合翻译、跨学派效用聚合与多维概念修复放在三个有限算例中逐项验算：

1. **四态世界上的单传统翻译损失与双传统交商无损恢复（验证[@thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion]（第 (1)–(3) 款））**：

   - 设底层世界包含 $4$ 个状态 $X = \{w_{00}, w_{01}, w_{10}, w_{11}\}$（均匀概率 $p = 1/4$），目标现象 $T(w_{ab}) = (a, b)$ 区分全部 $4$ 个状态（总香农熵 $H(T) = \ln 4 = 2\ln 2$）。
   - 设传统甲的语言读出只记录第一坐标 $L_1(w_{ab}) = a \in \{0, 1\}$，传统乙的语言读出只记录第二坐标 $L_2(w_{ab}) = b \in \{0, 1\}$。
   - **单一传统的翻译盲区与后加工屏障**：在传统甲中，$L_1(w_{00}) = L_1(w_{01}) = 0$，但 $T(w_{00}) \ne T(w_{01})$。根据 `language_postprocessing_preserves_missing_distinction`，对传统甲的词汇做任何单语后加工 $g \circ L_1$ 都必然维持 $(g \circ L_1)(w_{00}) = (g \circ L_1)(w_{01})$，残余条件熵至少为 $H(T \mid L_1) = \ln 2$；若进一步把 $\{0, 1\}$ 粗化合并为单点，则残余条件熵单调增至 $2\ln 2$（`translation_loss_monotone`）。
   - **双传统交商下降与相关无损通信**：当我们将传统甲的等价核 $\sim_1 = \ker(L_1)$（2 块划分 $\{\{w_{00},w_{01}\}, \{w_{10},w_{11}\}\}$）与传统乙的等价核 $\sim_2 = \ker(L_2)$（2 块划分 $\{\{w_{00},w_{10}\}, \{w_{01},w_{11}\}\}$）取交商（Setoid Meet $\sim_1 \sqcap \sim_2$）时，唯一满同态下降 $\operatorname{descend} : X \to \mathrm{Quotient}(\sim_1 \sqcap \sim_2)$ 精确恢复全部 $4$ 个单点块 $\{w_{ab}\}$，$H(T \mid L_1, L_2) = 0$！更有甚者，若真实世界仅在相关对角子集 $\{w_{00}, w_{11}\}$ 上实现，则哪怕传统乙的压缩器 $c_2$ 将 $\{0, 1\} \mapsto 0$ 完全坍缩（局部非单射），联合压缩 $(a, b) \mapsto (a, 0)$ 在已实现对角集 $\{(0,0), (1,1)\}$ 上依然是单射，实现零损失联合通信（验证 `joint_lossless_communication_criterion`）。
   - 下表给出了四态世界 $X$ 在单传统读出、后加工粗化、交商同态下降以及描述—规范正交扩张下的完整对比账本：

   | 底层世界状态 $w_{ab} \in X$ | 目标现象 $T(w_{ab})$ | 传统甲读出 $L_1(w_{ab})$ | 传统乙读出 $L_2(w_{ab})$ | 交商下降 $\operatorname{descend}(w_{ab})$ | 全许可规范扩张 $N_{\mathrm{all}}(w_{ab})$ | 全禁止规范扩张 $N_{\mathrm{none}}(w_{ab})$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $w_{00}$ | $(0, 0)$ | $0$（与 $w_{01}$ 合并） | $0$（与 $w_{10}$ 合并） | $[w_{00}] = (0, 0)$（无损分离） | $\mathtt{true}$ | $\mathtt{false}$ |
   | $w_{01}$ | $(0, 1)$ | $0$（与 $w_{00}$ 合并） | $1$（与 $w_{11}$ 合并） | $[w_{01}] = (0, 1)$（无损分离） | $\mathtt{true}$ | $\mathtt{false}$ |
   | $w_{10}$ | $(1, 0)$ | $1$（与 $w_{11}$ 合并） | $0$（与 $w_{00}$ 合并） | $[w_{10}] = (1, 0)$（无损分离） | $\mathtt{true}$ | $\mathtt{false}$ |
   | $w_{11}$ | $(1, 1)$ | $1$（与 $w_{10}$ 合并） | $1$（与 $w_{01}$ 合并） | $[w_{11}] = (1, 1)$（无损分离） | $\mathtt{true}$ | $\mathtt{false}$ |

2. **等权双学派基数标度 $(\alpha_1, \beta_1) = (3, 1)$ 与 $(\alpha_2, \beta_2) = (1, 3)$ 的聚合翻转（验证[@thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability]（第 (2) 款））**：

   - 设学派 $D_{\mathtt{true}}$ 与学派 $D_{\mathtt{false}}$ 权重均为 $p = 1/2$，评估行动 $a \in \{\mathtt{true}, \mathtt{false}\}$。下表展示在两组正标度下，各学派内部序数排序的完全保持与总期望效用赢家的彻底反转：

   | 标度配置与学派权重 | 学派 $D_{\mathtt{true}}$ 对 $(a=\mathtt{true}, a=\mathtt{false})$ 的效用及内部序 | 学派 $D_{\mathtt{false}}$ 对 $(a=\mathtt{true}, a=\mathtt{false})$ 的效用及内部序 | 行动 $a=\mathtt{true}$ 的期望效用 $EU(\mathtt{true})$ | 行动 $a=\mathtt{false}$ 的期望效用 $EU(\mathtt{false})$ | 跨学派聚合最优裁决 |
   | :--- | :---: | :---: | :---: | :---: | :--- |
   | **标度一** $(\alpha_1, \beta_1) = (3, 1)$ | $(3, 0)$（严格偏好 $\mathtt{true} \succ \mathtt{false}$） | $(0, 1)$（严格偏好 $\mathtt{false} \succ \mathtt{true}$） | $\frac{1}{2}(3) + \frac{1}{2}(0) = \mathbf{1.5}$ | $\frac{1}{2}(0) + \frac{1}{2}(1) = 0.5$ | **行动 $\mathtt{true}$ 严格胜出**（$1.5 > 0.5$） |
   | **标度二** $(\alpha_2, \beta_2) = (1, 3)$ | $(1, 0)$（严格偏好 $\mathtt{true} \succ \mathtt{false}$） | $(0, 3)$（严格偏好 $\mathtt{false} \succ \mathtt{true}$） | $\frac{1}{2}(1) + \frac{1}{2}(0) = 0.5$ | $\frac{1}{2}(0) + \frac{1}{2}(3) = \mathbf{1.5}$ | **行动 $\mathtt{false}$ 严格胜出**（$1.5 > 0.5$，完全翻转！） |

3. **不可比修复成本面与双稳态协调均衡手算（验证[@thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability]（第 (3) 款））**：

   - 在二维成本空间 $(\text{时间成本}, \text{空间成本}) \in \mathbb{N}^2$ 中，两份极小修复收据 $r_{\mathrm{time}} = (1, 2)$ 与 $r_{\mathrm{space}} = (2, 1)$ 满足 $1 < 2$（第一分量 $r_{\mathrm{time}}$ 更小）且 $2 > 1$（第二分量 $r_{\mathrm{space}}$ 更小），故既无 $(1, 2) \le (2, 1)$ 亦无 $(2, 1) \le (1, 2)$（`incomparable_repairs_no_unique_choice`）。
   - 在双人协调博弈支付矩阵 $u(\mathtt{T},\mathtt{T}) = u(\mathtt{F},\mathtt{F}) = 1$、$u(\mathtt{T},\mathtt{F}) = u(\mathtt{F},\mathtt{T}) = 0$ 中，从 $(\mathtt{T},\mathtt{T})$ 单边偏离得 $0 < 1$，从 $(\mathtt{F},\mathtt{F})$ 单边偏离亦得 $0 < 1$，两个文化约定同为严格局部最优响应均衡（`local_best_responses_do_not_select_unique_outcome`）。
:::

::: {.remark #rem-oph-ch06-s02-kuhn-macintyre-davidson-sen-commentary title="思想史坐标与认识论边界：库恩、戴维森、麦金太尔、休谟与阿玛蒂亚·森的元哲学综合"}
本节的八项定理为跨文化比较哲学与社会选择理论绘制了一幅精准的认识论界桩图：

1. **超越“盲目通约”与“极端不可通约”的第三条道路**：在比较哲学中，一种极端是无视语言商核差异的牵强附会（格义失真），另一种极端是宣称不同传统互为封闭孤岛的不可知论。[@thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion] 为这两种倾向同时划出了数学红线：`language_postprocessing_preserves_missing_distinction` 与 `translation_loss_monotone` 警告我们，当单一语言读出 $L$ 已经抹平了某个目标现象区分时，任何停留在 $L$ 内部的二手词汇改写都无法挽回该翻译损失（确认了库恩与麦金太尔对浅层转译的批判）；但与此同时，`joint_lossless_communication_criterion` 证明，通过并置两个传统的读出通道并下降到它们的等价核交商 $\mathrm{Quotient}(\sim_1 \sqcap \sim_2)$，双传统联合视野能够严格切开各自单语无法切开的盲区（实现了戴维森所要求的可理解性共同结构下降）。

2. **休谟法则、阿玛蒂亚·森的人际基数可比性与多元价值理性边界**：阿玛蒂亚·森（Amartya Sen）在《集体选择与社会福利》（*Collective Choice and Social Welfare*, 1970）中指出，当缺乏跨主体或跨价值体系的基数标度锚定时，纯粹的序数偏好无法唯一决定社会聚合结果。[@thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability] 中的 `descriptive_structure_does_not_uniquely_determine_norms`、`complete_information_permits_normative_divergence` 与 `normative_scale_choice_reversal_with_metanormative_data` 将休谟法则与森的洞见铸成了坚不可摧的形式定理：完备的科学事实信息绝不自动消解规范价值分歧，而跨学派的聚合选择高度依赖于元规范的基数权重标度 $(\alpha, \beta)$。连同 `incomparable_repairs_no_unique_choice` 与 `local_best_responses_do_not_select_unique_outcome`，这些定理表明：**真正的元哲学理性，既在于毫不妥协地提炼跨传统的不变商结构与角色对称核，也在于诚实地承认在帕累托不可比前沿与对称协调约定面前，人类文明拥有合法而丰饶的多元选择自由。**
:::

随着跨传统翻译交商判据、描述—规范分离与元规范标度翻转定理的落定，第六章以及本专著三卷十二节的形式论证已全部完成。现在，让我们步入全书的[终章](coda.md)，鸟瞰这幅融汇东西方哲学智慧与形式概念动力学的思想全景。
