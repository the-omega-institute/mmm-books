# 第五章 科学哲学与实验：关键实验、非充分决定论、充分统计量与外部效度可迁移性

在[第四章](ch04-metaphysics-identity-and-causation.md)中，我们建立了概念相对同一性、操作不可分辨核与珀尔“观察—干预—反事实”三层因果阶梯。当科学家走入实验室，试图通过有限次观测与干预在相互竞争的理论假说之间作出裁决时，形而上学的因果阶梯便转化为**科学哲学（Philosophy of Science）**的四大核心问题：

- 第一，培根（Francis Bacon）与胡克（Robert Hooke）所倡导的“关键实验”（*experimentum crucis*）在面对迪昂（Pierre Duhem）与蒯因（W. V. O. Quine）的“理论非充分决定论”（underdetermination of theory by evidence）时，究竟满足怎样的充要边界？
- 第二，波普尔（Karl Popper）的证伪主义与休谟归纳问题在有限样本与无穷极限之间存在何种不可逾越的鸿沟？
- 第三，布莱克威尔（David Blackwell）实验比较、序贯自适应设计与费希尔—奈曼（Fisher–Neyman）充分统计量在何时是无损的？
- 第四，实验室内部获得的因果结论凭什么迁移（transport）到外部目标总体（南希·卡特赖特 Nancy Cartwright 的外部效度难题）？

本章用两组形式化定理体系严格回答上述四个问题，并通过三模型关键实验套件与自适应早停代价的显式手算，展示实验设计如何以成对分离覆盖克服单一测试的局部盲区。在本章总览之后，两个专题分节将进一步展开深度形式化推演：

- 在[5.1 迪昂—蒯因非充分决定论、观察等价核与关键实验判据](ch05-s01-duhem-quine-underdetermination-and-crucial-tests.md)中，我们将“核心假说 + 辅助假说”捆绑空间上的观察等价核下降（定理 [@thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability]）、证据相对关键实验覆盖与有限协议对数输出容量下界（定理 [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity]），以及因果阶梯上单世界干预对完整布尔反事实表的结构性非充分决定性（定理 [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability]）整合为统一的判别体系；
- 在[5.2 费希尔充分统计量、信息无损压缩与跨总体外部效度迁移](ch05-s02-fisher-sufficiency-and-causal-transportability.md)中，我们证明普适充分性因子分解、目标相对性三联证与最小预测信念商（定理 [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient]），建立跨总体模型类可迁移性、脱策（off-policy）残差核与宏观干预进位缺陷的充要判据（定理 [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]），并给出多仪器测量相互非扰动与顺序无关性的代数刻画（定理 [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence]）。

## 5.1 培根指路碑、迪昂—蒯因非充分决定论与休谟—波普尔有限样本鸿沟

弗朗西斯·培根在《新工具》（*Novum Organum*, 1620, II.36）中将能够一举裁决竞争假说的实验称为“指路碑实例”（*instantiae crucis*），罗伯特·胡克在《显微图谱》（*Micrographia*, 1665）与牛顿在光学棱镜实验中将其正式命名为“关键实验”（*experimentum crucis*）。然而，皮埃尔·迪昂在《物理学理论的目的与结构》（1906）以及蒯因在《经验论的两个教条》（1951）中指出：任何经验观测都伴随着辅助假说（auxiliary hypotheses）。当我们将“核心理论 + 辅助假说”视为模型空间 $X$ 中的一个完整状态 $x \in X$ 时，若两个不同的模型状态 $x, y \in X$ 在当前实验族 $\{e_u\}_{u \in S}$ 下给出完全相同的联合响应（$\forall u \in S,\ e_u(x) = e_u(y)$），却在科学目标量 $\mathrm{target} : X \to Y$ 上取值相异（$\mathrm{target}(x) \neq \mathrm{target}(y)$），则该实验族在逻辑上无法识别目标量。

我们的形式化定理首先将培根的关键实验与迪昂—蒯因非充分决定论统一为**核包含与成对覆盖判据**：

1. 在非空模型类 $X$ 上，目标量 $\mathrm{target}$ 可由实验族唯一识别，当且仅当联合实验核包含于目标核：

   $$
   \mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target}).
   $$

2. 特别地，在有限模型类 $\mathrm{Fin}\,n$ 上，无需苛求某一个单枪匹马的“全能关键实验”：只要所选有限实验套件 $\mathrm{selected}$ 的分离对并集恰好覆盖基线证据尚未解决、且目标量存在分歧的全部无序模型对（pair cover），该实验套件整体就构成了相对于目标量的联合关键实验，哪怕辅助假说之间的无关分歧依然保留！
3. 反之，一项新实验协议 $\mathrm{protocolLaw}$ 能带来实质性的判别创新（protocol innovation），当且仅当它严格切开了当前读出纤维内部的至少一对同读出模型。

::: {.viz src="crucial-pairs" preset="paircover" height="500"}
**两项实验各留一对，合起来盖满。** 三个模型 $0, 1, 2$ 的基线读数相同，目标是认出模型本身，三条连线就是三个要分开的对子。`changeX` 切开 $\{0, 1\}$ 与 $\{1, 2\}$，只留下品红虚线 $\{0, 2\}$；加入 `changeY` 后三条线全部变成青色，旁边标出切开它们的实验；去掉任何一项都会漏掉一对（定理 [@thm-wphil-ch05-underdetermination-crucial-suite-and-induction] 第 2 项，定理 [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] 第 1 项）。
:::

更深刻的是**精确分布可识别性（identifiability）**与**有限样本可估计性（finite-sample estimability）**之间的裂谷。卡尔·波普尔在《科学发现的逻辑》（1934）中试图以演绎证伪绕开休谟归纳问题，但在随机实验流中，即使两个状态 $\mathrm{false}$ 与 $\mathrm{true}$ 诱导的无穷观测流测度相互奇异（$\mathrm{stateLaw}(\mathrm{false}) \perp_m \mathrm{stateLaw}(\mathrm{true})$，因而在无穷极限下完全可识别），它们在任意有限前缀长度 $m \in \mathbb{N}$ 上的边缘分布却可以相互绝对连续（$\ll$），共享完全相同的零测集！

这意味着没有任何正有限样本容量 $n$ 能够提供对两个状态同时几乎必然零误差的精确估计器（`identifiable_not_finite_sample_accurate`）。这与休谟归纳核心定理（`hume_inductive_core`）相呼应：仅凭抹除状态差异的有限过去记录，绝不可能在逻辑上强制导出唯一的未来预测律；唯有当预测映射通过已实现历史像集下降（descent）时，从过去到未来的归纳推理才具备严格的函数分解基础。

::: {#def-wphil-ch05-identifiability-and-pair-cover .definition title="联合实验核、目标成对覆盖、统计充分性与跨总体迁移缺陷关系"}
设 $X$ 为非空模型或状态空间，$S$ 为候选实验指标类型，$\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$ 为实验读出族，$\mathrm{target} : X \to Y$ 为科学查询目标。

1. **联合读出与等价核**：定义联合实验读出 $\mathrm{jointReadout}(\mathrm{experiment})(x) := \lambda u.\,\mathrm{experiment}(u, x)$；其等价核为 $\mathrm{jointKernel}(\mathrm{experiment}) := \{(x,y) \in X \times X \mid \forall u,\ \mathrm{experiment}(u,x) = \mathrm{experiment}(u,y)\}$，目标等价核为 $\mathrm{targetKernel}(\mathrm{target}) := \{(x,y) \in X \times X \mid \mathrm{target}(x) = \mathrm{target}(y)\}$。
2. **基线未决目标分歧对与实验分离集**：给定基线证据 $\mathrm{baseline} : \mathrm{Fin}\,n \to \mathrm{Evidence}$，定义未决分歧对集合为：

   $$
   \mathcal{U}_{\mathrm{base},\mathrm{target}} := \{\{i, j\} \in \mathrm{Sym2}(\mathrm{Fin}\,n) \mid \mathrm{baseline}(i) = \mathrm{baseline}(j) \land \mathrm{target}(i) \neq \mathrm{target}(j)\},
   $$

   单个实验 $e$ 的分离对集合为 $\mathcal{S}_e := \{\{i, j\} \in \mathcal{U}_{\mathrm{base},\mathrm{target}} \mid \mathrm{readout}(e, i) \neq \mathrm{readout}(e, j)\}$。
3. **目标相对充分性与迁移缺陷关系**：称概念摘要 $q_C : X \to B$ 对目标 $T : X \to Y$ 是**充分的（sufficient）**，若规范目标读出 $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{TargetImage}(T)$ 通过 $q_C$ 分解（记作 $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C)$）。在跨总体迁移问题中，给定源与目标总体的联合证据映射 $\mathrm{evidence} : \mathrm{Model} \to \mathrm{Evidence}$ 与目标总体查询 $\mathrm{target} : \mathrm{Model} \to \mathrm{Target}$，其**迁移缺陷关系**定义为：

   $$
   \mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) := \{(m_1, m_2) \in \mathrm{Model}^2 \mid \mathrm{evidence}(m_1) = \mathrm{evidence}(m_2) \land \mathrm{target}(m_1) \neq \mathrm{target}(m_2)\}.
   $$
:::

::: {#thm-wphil-ch05-underdetermination-crucial-suite-and-induction .theorem lean="D5/S3/ConceptDynamics/Experiment/ExperimentIdentifiability.identifiable_tfae D5/S3/ConceptDynamics/Experiment/FiniteExperimentCoverCriterion.finite_experiment_cover_criterion D5/S3/ConceptDynamics/ExperimentBoundary/ProtocolInnovationCriterion.protocol_innovation_iff_separates_current_fiber D5/S3/ConceptDynamics/ExperimentBoundary/FinitePrefixInfiniteCompletionSeparation.finite_prefix_infinite_completion_separation D5/S3/ConceptDynamics/Identifiability/IdentifiabilityEstimabilityComputation.identifiable_not_finite_sample_accurate D5/S3/ConceptDynamics/Refinement/HumeInductiveCore.hume_inductive_core" title="实验可识别性三等价、关键实验成对覆盖、协议创新与有限样本归纳边界定理"}
关于科学理论的实验可识别性、关键实验套件、随机前缀分离与休谟归纳边界，以下六项结论成立：

1. **实验可识别性三等价判据（`identifiable_tfae`）**：在非空模型类 $X$ 上，以下三命题等价：（i）存在重建因子 $\mathrm{factor} : (\forall u,\ \mathrm{Response}(u)) \to Y$ 使得 $\mathrm{target} = \mathrm{factor} \circ \mathrm{jointReadout}(\mathrm{experiment})$；（ii）$\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$；（iii）对任意 $x, y \in X$，若所有实验读出均一致，则 $\mathrm{target}(x) = \mathrm{target}(y)$。
2. **有限关键实验套件的成对覆盖充要条件（`finite_experiment_cover_criterion`）**：在有限模型类 $\mathrm{Fin}\,n$ 上，基线证据与所选实验子集 $\mathrm{selected}$ 的联合读出唯一决定 $\mathrm{target}$，当且仅当所选各实验的分离对集合之并恰好覆盖全部基线未决目标分歧对：

   $$
   \mathcal{U}_{\mathrm{base},\mathrm{target}} = \bigcup_{e \in \mathrm{selected}} \mathcal{S}_e.
   $$

3. **实验协议创新的纤维分离判据（`protocol_innovation_iff_separates_current_fiber`）**：并入新实验协议律 $\mathrm{protocolLaw}$ 严格缩小当前等价核（$\mathrm{ker}(\mathrm{conceptJoin}(\mathrm{current}, \mathrm{protocolLaw})) \subset \mathrm{ker}(\mathrm{current})$），当且仅当存在 $x, y \in X$ 满足 $\mathrm{current}(x) = \mathrm{current}(y)$ 且 $\mathrm{protocolLaw}(x) \neq \mathrm{protocolLaw}(y)$。
4. **有限前缀相互绝对连续与无穷完备相互奇异的分离（`finite_prefix_infinite_completion_separation`）**：存在二态概率过程 $\mathrm{stateLaw}$，其在任意有限观测前缀 $m \in \mathbb{N}$ 上的边缘测度相互绝对连续（$\mathrm{map}(\mathrm{finiteTranscript}(m), \mathrm{stateLaw}(\mathrm{false})) \ll \mathrm{map}(\mathrm{finiteTranscript}(m), \mathrm{stateLaw}(\mathrm{true}))$ 且反向亦然），而其无穷流完备测度相互奇异（$\mathrm{stateLaw}(\mathrm{false}) \perp_m \mathrm{stateLaw}(\mathrm{true})$）。
5. **精确分布可识别但非有限样本零误差可估（`identifiable_not_finite_sample_accurate`）**：上述布尔状态在完整证据分布律 $\mathrm{stateLaw}$ 下精确可识别（$\mathrm{Identifiable}$），但在任何有限样本记录族 $\mathrm{finiteTranscript}$ 下均不可实现零误差有限样本估计（$\neg\mathrm{Estimable}$）。
6. **休谟归纳核心定理（`hume_inductive_core`）**：常值过去读出 $\mathrm{constantPast} : \mathrm{Bool} \to \mathrm{Unit}$ 在 $\mathrm{false}$ 与 $\mathrm{true}$ 上具有相同过去记录却对应相异的恒等未来律 $\mathrm{identityFuture}$，故未来律无法通过已实现过去像集细化分解；反之，对任意系统，只要预测映射 $\mathrm{predict}$ 通过历史映射 $\mathrm{history}$ 分解（$\mathrm{FactorsThrough}$），就必可由已实现历史像集 $\mathrm{rangeFactorization}(\mathrm{history})$ 唯一重构。
:::

::: proof
第 1 项由商集良定义映射与非空值域延拓给出三者循环蕴含。第 2 项将全称条件 $\forall i, j,\ (\mathrm{baseline}(i), \mathrm{joint}(i)) = (\mathrm{baseline}(j), \mathrm{joint}(j)) \implies \mathrm{target}(i) = \mathrm{target}(j)$ 转化为逆否命题：任何 $\mathrm{baseline}(i) = \mathrm{baseline}(j) \land \mathrm{target}(i) \neq \mathrm{target}(j)$ 的无序对 $\{i,j\} \in \mathrm{Sym2}(\mathrm{Fin}\,n)$ 必须在某个 $e \in \mathrm{selected}$ 上满足 $\mathrm{readout}(e,i) \neq \mathrm{readout}(e,j)$。第 3 项由交核严格包含的定义展开即得。第 4、5 项由显式伯努利乘积测度在有限前缀上全支撑（无空零测差异）而在无穷乘积空间上集中于不相交频率集证明。第 6 项由 $(\mathrm{false},\mathrm{true})$ 的显式反例见证与归纳充分性判据直接导出。完整证明由 Lean 内核检查。
:::

## 5.2 布莱克威尔实验设计、费希尔—奈曼充分统计量与卡特赖特—珀尔外部效度

当单个实验无法分辨全部竞争模型时，科学家应当如何设计实验组合？大卫·布莱克威尔（1951, 1953）开创了实验的信息序比较，而序贯分析（sequential analysis，亚伯拉罕·瓦尔德 Abraham Wald）进一步提问：固定一次性做完所有测试的**静态设计（static design）**，与根据前一步观测结果决定是否提前停止的**自适应设计（adaptive early stopping）**相比，究竟能节省多少实验成本？定理 [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] 的前两项给出了严格回答：在三模型空间 $\mathrm{Fin}\,3$ 上，两项各自非单射的布尔测试 `changeX` 与 `changeY` 组合成精确静态设计，且任何能识别全部模型的固定子集都必须同时包含这两项测试（静态代价恒为 $2$）；但在三态先验分布 $(1-2\varepsilon, \varepsilon, \varepsilon)$（$0 < \varepsilon < 1/2$）下，自适应早停协议在保持完全单射可识别性的同时，将期望测试次数严格降至 $1 + 2\varepsilon < 2$。

::: {.viz src="crucial-pairs" preset="adaptive" height="500"}
**先问一个问题：期望 1.2 次。** 取 $\varepsilon = 0.1$，三个状态 none、some false、some true 的先验是 $(0.8, 0.1, 0.1)$。左边的决策树先问 isNone，分支粗细与概率成正比，答“是”就停；右边按先验累加测试次数：静态设计恒为 $2$，自适应设计为 $0.8 \times 1 + 0.2 \times 2 = 1.2$，两种记录都把三个状态完全分开（定理 [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] 第 2 项）。
:::

在数据降维与理论简化方面，罗纳德·费希尔（R. A. Fisher, 1922）与耶日·奈曼（Jerzy Neyman, 1935）提出了**充分统计量（sufficient statistic）**概念：一个数据摘要若保留了关于目标参数的全部信息，则称为充分的。我们在概念动力学中证明了**普适充分性因子分解定理**（`universal_sufficiency_factorization`）：概念摘要 $q_C : X \to B$ 对目标 $T : X \to Y$ 充分，当且仅当 $T$ 在 $q_C$ 的每个纤维上恒定：

$$
\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C) \iff \left(\exists \mathrm{factor} : B \to \mathrm{TargetImage}(T),\ \mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C\right) \iff \left(\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)\right).
$$

同时，我们严格证明了**充分性的目标相对性**（`interventional_marginal_sufficient_but_counterfactual_joint_not`）：在确定性布尔因果模型类中，干预边缘分布表对自己本身是完全充分的，但对于联合反事实分布目标却**不充分**！这从统计压缩的角度再次印证了第四章的结论：将实验数据压缩为总体边缘均值会永久丢弃个体级反事实耦合信息。

最后，南希·卡特赖特在《从随机对照试验到有效性的漫漫长路》（2011）中尖锐批评了将实验室内部效度（internal validity）直接等同于现实世界外部效度（external validity）的做法；朱迪亚·珀尔与伊莱亚斯·巴伦博伊姆（Elias Bareinboim, 2014）则建立了跨总体**可迁移性（transportability）**的形式判据。我们的最后两项定理将外部效度严格归结为两条可检验义务：

- 其一，目标总体效应可由已实现证据唯一计算，当且仅当跨总体模型类的迁移缺陷集为空：

  $$
  \mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing \iff \mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target});
  $$

- 其二，若源总体中已证实的性质 $P \circ h$ 要通过迁移映射 $h : X \to Y$ 有效反映到目标总体的所有获准状态（$\forall y,\ \mathrm{targetAdmissible}(y) \implies P(y)$），则 $h$ 必须在获准子域上满足**满射覆盖条件**（`admissionSurjective`）：

  $$
  \forall y \in Y,\ \mathrm{targetAdmissible}(y) \implies \exists x \in X,\ \mathrm{sourceAdmissible}(x) \land h(x) = y.
  $$

任何未被源实验覆盖的目标获准状态，都是外部效度推理中必须显式修补的逻辑缺口。

::: {#thm-wphil-ch05-experiment-design-sufficiency-and-transportability .theorem lean="D5/S3/ConceptDynamics/ExperimentDesign/StaticExactExperimentDesign.static_exact_design D5/S3/ConceptDynamics/ExperimentDesign/ThreeStateAdaptiveEarlyStopping.three_state_adaptive_early_stopping_strict_advantage D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.interventional_marginal_sufficient_but_counterfactual_joint_not D5/S3/ConceptDynamics/Transportability/ModelClassTransportabilityCriterion.model_class_transportability_criterion D5/S3/ConceptDynamics/TransportValidity/AdmittedValidityReflection.validity_reflected_by_admitted_surjection" title="静态与自适应实验设计、充分性因子分解、目标相对充分性与外部可迁移性定理"}
关于实验设计优化、统计充分性分解与跨总体外部效度迁移，以下六项命题同时成立：

1. **双测试静态最小精确实验设计（`static_exact_design`）**：在三模型空间 $\mathrm{Fin}\,3$ 上，令 $\mathrm{changeX}(m) := \mathrm{decide}(m = 1)$，$\mathrm{changeY}(m) := \mathrm{decide}(m = 2)$。则任何单一测试均非单射，两者的联合读出为单射，且任意能唯一识别模型的静态子集 $\mathrm{selected} \subseteq \mathrm{Bool}$ 必等于全集 $\{\mathrm{false}, \mathrm{true}\}$。
2. **三态序贯自适应早停的严格期望代价优势（`three_state_adaptive_early_stopping_strict_advantage`）**：在三态空间 $\mathrm{State} := \mathrm{Option}\,\mathrm{Bool}$ 上，对任意 $0 < \varepsilon < 1/2$，赋予先验质量 $\pi(\mathrm{none}) = 1 - 2\varepsilon$、$\pi(\mathrm{some}\,\mathrm{false}) = \pi(\mathrm{some}\,\mathrm{true}) = \varepsilon$。若第一读出检验 $\mathrm{isNone}$ 并在结果为真时立即停止，否则继续执行区分 $\mathrm{some}\,\mathrm{true}$ 与 $\mathrm{some}\,\mathrm{false}$ 的第二读出，则静态记录与自适应记录均为单射（完全识别三态），且自适应期望测试次数为 $1 + 2\varepsilon$，严格小于静态设计的期望测试次数 $2$。
3. **普适充分性因子分解判据（`universal_sufficiency_factorization`）**：在非空空间 $X$ 上，概念摘要 $q_C : X \to B$ 对目标 $T : X \to Y$ 充分（$\mathrm{Refines}(\mathrm{canonicalTargetReadout}(T), q_C)$），当且仅当存在因子 $\mathrm{factor} : B \to \mathrm{TargetImage}(T)$ 使 $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$，亦当且仅当 $\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)$。
4. **充分性的目标相对性定理（`interventional_marginal_sufficient_but_counterfactual_joint_not`）**：在确定性布尔因果模型空间上，干预边缘分布摘要 $\mathrm{interventionMarginal}$ 对其自身目标完全充分，但对个体级联合反事实目标 $\mathrm{counterfactualJoint}$ 不充分：

   $$
   \mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{interventionMarginal}), \mathrm{interventionMarginal}) \land \neg\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{counterfactualJoint}), \mathrm{interventionMarginal}).
   $$

5. **跨总体模型类可迁移性充要条件（`model_class_transportability_criterion`）**：在已实现证据集到已实现目标集之间存在唯一的迁移计算映射 $\mathrm{compute} : \mathrm{range}(\mathrm{evidence}) \to \mathrm{range}(\mathrm{target})$ 满足 $\mathrm{compute} \circ \mathrm{rangeFactorization}(\mathrm{evidence}) = \mathrm{rangeFactorization}(\mathrm{target})$，当且仅当迁移缺陷关系为空 $\mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing$，亦当且仅当 $\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$。
6. **获准子域满射覆盖下的外部效度反映定理（`validity_reflected_by_admitted_surjection`）**：设源获准谓词为 $\mathrm{sourceAdmissible} : X \to \mathrm{Prop}$，目标获准谓词为 $\mathrm{targetAdmissible} : Y \to \mathrm{Prop}$，迁移映射为 $h : X \to Y$。若对每个获准目标状态 $y$ 均存在获准源状态 $x$ 满足 $h(x) = y$（`admissionSurjective`），且拉回命题 $(P \circ h)(x)$ 在所有获准源状态上有效，则 $P(y)$ 在所有获准目标状态上普遍有效。
:::

::: proof
第 1 项通过穷举 $\mathrm{Fin}\,3 = \{0,1,2\}$ 及子集 $\mathrm{selected} \subseteq \{\mathrm{false},\mathrm{true}\}$ 直接验证：缺少 `changeX` 则 $0$ 与 $1$ 撞车，缺少 `changeY` 则 $0$ 与 $2$ 撞车。第 2 项中，先验之和为 $(1-2\varepsilon) + \varepsilon + \varepsilon = 1$；自适应长度在 $\mathrm{none}$ 上为 $1$，在 $\mathrm{some}\,b$ 上为 $2$，故期望值为 $(1-2\varepsilon)\cdot 1 + 2\varepsilon \cdot 2 = 1 + 2\varepsilon < 2$（因 $\varepsilon < 1/2$）。第 3 项由商映射分解定理直接给出。第 4 项引用第四章中具有相同干预边缘但不同联合反事实表的两个布尔结构因果模型反例。第 5 项由子类型值域上的唯一商下降与核包含等价性导出。第 6 项对任意获准 $y$ 取满射前像 $x$，将源有效性 $(P \circ h)(x)$ 代入 $h(x) = y$ 即得 $P(y)$。完整证明由 Lean 内核检查。
:::

::: {#ex-wphil-ch05-three-model-crucial-suite-and-adaptive-cost .example title="三模型关键实验套件成对覆盖与自适应早停期望收益手算"}
我们用定理 [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] 中的三模型空间 $\mathrm{Fin}\,3 = \{0, 1, 2\}$（分别对应同分异构体空间 $\mathrm{Option}\,\mathrm{Bool}$ 中的 $\mathrm{none}, \mathrm{some}\,\mathrm{false}, \mathrm{some}\,\mathrm{true}$）手算关键实验套件的成对覆盖表与序贯早停代价：

1. **为什么没有任何单一实验是“关键实验”，但双测试对构成最小精确覆盖？**
   假设基线证据 $\mathrm{baseline}$ 对三个竞争模型 $0, 1, 2$ 给出了相同的读数，因此基线未决模型对共有 $\binom{3}{2} = 3$ 对：$\{0,1\}$、$\{0,2\}$ 与 $\{1,2\}$。考察两项实验 `changeX` 与 `changeY` 在三个模型上的输出及各自解决的模型对集合：

   | 竞争模型 $m \in \mathrm{Fin}\,3$ | 实验 $e_1 = \mathrm{changeX}(m)$ | 实验 $e_2 = \mathrm{changeY}(m)$ | 联合读出 $(e_1(m), e_2(m))$ |
   | :--- | :---: | :---: | :---: |
   | 模型 $m = 0$（基线无效应） | $\mathrm{false}$ | $\mathrm{false}$ | $(\mathrm{false}, \mathrm{false})$ |
   | 模型 $m = 1$（仅 $X$ 路径激活） | $\mathrm{true}$ | $\mathrm{false}$ | $(\mathrm{true}, \mathrm{false})$ |
   | 模型 $m = 2$（仅 $Y$ 路径激活） | $\mathrm{false}$ | $\mathrm{true}$ | $(\mathrm{false}, \mathrm{true})$ |

   计算每个实验的分离对集合 $\mathcal{S}_e$：

   - $\mathcal{S}_{\mathrm{changeX}} = \{\{0, 1\}, \{1, 2\}\}$（因为 $e_1(0) = e_1(2) = \mathrm{false}$，无法区分 $\{0,2\}$）；
   - $\mathcal{S}_{\mathrm{changeY}} = \{\{0, 2\}, \{1, 2\}\}$（因为 $e_2(0) = e_2(1) = \mathrm{false}$，无法区分 $\{0,1\}$）。

   单独看，两项实验都留下一对竞争模型处于迪昂—蒯因非充分决定状态；但取两者的并集：

   $$
   \mathcal{S}_{\mathrm{changeX}} \cup \mathcal{S}_{\mathrm{changeY}} = \{\{0,1\}, \{1,2\}\} \cup \{\{0,2\}, \{1,2\}\} = \{\{0,1\}, \{0,2\}, \{1,2\}\} = \mathcal{U}_{\mathrm{base},\mathrm{target}},
   $$

   恰好 $100\%$ 覆盖全部三对分歧，且去掉任何一项都会漏掉 $\{0,2\}$ 或 $\{0,1\}$。
2. **自适应早停如何削减期望实验次数？**
   若我们将上述三态重编码为 $\mathrm{none}$（先验概率 $1-2\varepsilon$）、$\mathrm{some}\,\mathrm{false}$（先验 $\varepsilon$）与 $\mathrm{some}\,\mathrm{true}$（先验 $\varepsilon$），并先做第一项测试 $r_1 = \mathrm{isNone}$：

   - 当观测到 $r_1 = \mathrm{true}$（发生概率为 $1-2\varepsilon$）时，状态已被唯一锁定为 $\mathrm{none}$，实验立即停止（仅耗费 $1$ 次测试）；
   - 仅当观测到 $r_1 = \mathrm{false}$（发生总概率为 $2\varepsilon$）时，才追加第二项测试 $r_2$ 以区分 $\mathrm{some}\,\mathrm{false}$ 与 $\mathrm{some}\,\mathrm{true}$（耗费 $2$ 次测试）。

   例如取 $\varepsilon = 0.1$，静态设计无论如何固定消耗 $2$ 次实验，而自适应设计的期望消耗仅为 $1 + 2(0.1) = 1.2$ 次，节省了 $40\%$ 的实验预算且不损失任何模型辨识度。
:::

::: {#rem-wphil-ch05-bacon-duhem-quine-fisher-cartwright-literature .remark title="经典文献定位与形式化证据边界"}
本章将培根《新工具》（1620）、胡克《显微图谱》（1665）、迪昂《物理学理论的目的与结构》（1906）、波普尔《科学发现的逻辑》（1934）、蒯因《经验论的两个教条》（1951）、布莱克威尔《实验的等价比较》（1953）、费希尔《理论统计学的数学基础》（1922）、卡特赖特《从随机对照试验到有效性的漫漫长路》（2011）以及珀尔与巴伦博伊姆《外部效度：从 do-演算到跨总体可迁移性》（2014）的核心命题纳入了统一的 Lean 4 证明框架。在证据边界上：

- 第一，`validity_reflected_by_admitted_surjection` 具有**零公理闭包（`axioms = []`，且通过 `strict_omega` 严格零公理检验）**；
- 第二，`identifiable_not_finite_sample_accurate` 中的 `Estimable` 谓词刻画的是固定正有限样本下的几乎必然零误差恢复，它严格区分了“精确分布层面的理论可识别性”与“有限次经验观测的绝对确定性”，至于渐近一致性与置信区间收敛速率则属于统计估计论的定量扩展；
- 第三，外部效度可迁移性定理明确指出，数学本身不替研究者免费附赠跨总体不变性——唯有当选择图（selection diagram）或实验覆盖假设保证了 $\mathrm{defectRelation} = \varnothing$ 或获准满射覆盖时，实验室结论向现实社会的迁移才具备演绎合法性。当这种迁移进入伦理决策、法律问责与公共制度时，我们便迎来了[第六章](ch06-ethics-agency-and-political-philosophy.md)的实践哲学主题。
:::

本章的关键实验套件、迪昂—蒯因四捆绑、临床四态与自适应早停共用一个交互实验室：可以换模型空间、目标与实验，逐步播放成对覆盖，也可以拖动 $\varepsilon$ 看期望测试次数如何变化。

::: {.viz src="crucial-pairs" height="620"}
**关键对子：完整实验室。** “成对覆盖”场景逐项加入实验，看基线留下的目标分歧对何时被盖满，点一条连线可以查看这一对由谁切开；“自适应”场景把三个状态依次送进早停决策树，并按先验累加测试次数（定理 [@thm-wphil-ch05-underdetermination-crucial-suite-and-induction]、定理 [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability]）。
:::
