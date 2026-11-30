# 附录 A 形式化声明与公理边界索引

本附录汇集《形式化西方哲学：逻辑、知识、语言、形而上学与实践理性》全书六章与终章所锚定的 13 组核心形式化定理环境、公理闭包分级与各章证据边界，并通过编译期实时生成的统计块呈现全书的形式化覆盖结构。

## A.1 Lean 4 验证契约与公理闭包分级

在本书的形式化验证架构中，每一条带有 `lean="..."` 属性的定理环境均直接绑定至上游形式化库在当前所钉提交（`[{commit}](trureturing:)`）下经 Lean 4 内核类型检查并冻结的 `theorem` 声明。按照底层证明所依赖的传递公理闭包（transitive axiom closure），全书引用的形式化声明严格划分为两个层级：

1. **零公理纯构造层（空公理闭包 `axioms = []`，蓝色/无公理标记）**：证明完全由依值类型论定义展开、项归约、归纳类型结构递归或有限布尔情况穷举完成，不依赖命题外延（`propext`）、商类型健全性（`Quot.sound`）或经典选择公理（`Classical.choice`）。例如：
   - [第一章](ch01-logic-and-foundations.md)的洛维尔对角线无不动点逃逸定理（`escaped_of_fixedPointFree`）；
   - [第二章](ch02-epistemology-and-belief-revision.md)的盖梯尔充要展开定理（`gettier_iff`）、结构知识与有界知识分离反例（`structural_knowledge_not_bounded_counterexample`）、获准定义域公共宣告共同知识定理（`true_public_announcement_is_common_knowledge_on_admitted_domain`）及实际证据细化稳定性定理（`actual_evidence_refinement_stability`）；
   - [第三章](ch03-language-reference-and-interpretation.md)的伽达默尔诠释不动点上下文分岔与客观不变公共因子定理（`context_parameters_can_select_distinct_fixed_points`, `objective_claim_requires_invariant_common_factor`）、格赖斯真诚与充分性独立定理（`truthfulness_sufficiency_independence`）及可回答目标单调性定理（`answerable_target_monotone`）；
   - [第四章](ch04-metaphysics-identity-and-causation.md)的概念相对同一性等价定理（`concept_identity_equivalence`）、严格粗于相等定理（`concept_identity_strictly_coarser_than_equality`）与帕菲特严格同一性分支不可能性定理（`strict_identity_branch_impossible`）；
   - [第五章](ch05-philosophy-of-science-and-experiment.md)的获准子域满射覆盖外部效度反映定理（`validity_reflected_by_admitted_surjection`）；
   - [第六章](ch06-ethics-agency-and-political-philosophy.md)的外部预测与反思性自主相容定理（`external_prediction_compatible_with_reflective_autonomy`）、承诺账本单调收缩律（`appended_record_shrinks_consistent_actions`）、诺齐克权利边际约束有限序列保持定理（`finite_action_sequence_preserves_rights`）、社会契约精化与核验碰撞不完备性定理（`strong_contract_refines_weak`, `verification_collision_contract_incomplete`）及挑战盲审覆盖充要定理（`correct_challenge_blind_review_exists_iff_coverage`）；
   - [终章](coda.md)的宪制自指翻转无不动点定理（`bool_flip_has_no_fixed_point`）。
2. **标准经典数学公理闭包层（`⊆ [propext, Quot.sound, Classical.choice]`，绿色内核验证标记）**：涉及商类型下降（`Quotient.lift`）、集合外延性、拓扑内部算子、测度论绝对连续与相互奇异、群作用轨道分解以及存在性挑战选择函数的定理，运行于 Lean 4 标准库与 Mathlib 基座之上，其公理依赖严格限于上述三条基础公理，零自定义特设公理、零未完成证明（`sorryAx` 为零）。

::: {#rem-wphil-appa-verification-contract .remark title="形式化验证契约、证据颜色编码与审查边界"}
本书严格执行四色证据分级契约：**蓝色／绿色**代表已通过 Lean 4 内核验证并在 `trureturing.lock.json` 中冻结的定理（蓝色特指空公理闭包 `axioms = []`，绿色指标准经典数学公理闭包）；**紫色**代表外部经典文献结果或将形式结构映射为哲学范畴的建模诠释桥梁（由作者与学术评审负责，不计入 Lean 验证计数）；**红色**（`problem` / `conjecture` 环境，不带 `lean` 属性）代表尚未解决的开放哲学与形式化问题。构建与校验工具链在每次编译时自动核对所有 `lean` 属性中的全局标识符（GID）在所钉提交的 `Golden/Frozen/state/` 下存在且 `kind == "theorem"`。
:::

## A.2 实时编译形式化统计

以下三组统计视图由构建工具链根据本书源码实际引用的冻结声明与环境在编译期自动生成，不在正文手写维护任何副本：

::: {.stats src="summary" format="markdown"}
:::

各章的数据可用于比较正文与附录的证据分布。

::: {.stats src="chapters" format="markdown"}
:::

冻结声明清单提供逐条核对定理来源的链接。

::: {.stats src="declarations" display="link" group="theorems" format="html"}
:::

## A.3 全书 13 组核心定理与开放问题分章索引表

下表按章节顺序列出全书 13 个核心定理锚点与终章开放问题锚点、所涵盖的哲学传统、关键 Lean 4 模块及其形式化证据边界：

| 章节 | 书内定理／问题锚点 | 核心西方哲学论题与代表人物 | 代表性冻结 Lean 4 模块（`D5/...`） | 公理闭包与哲学边界说明 |
| :--- | :--- | :--- | :--- | :--- |
| [第一章](ch01-logic-and-foundations.md) | [@thm-wphil-ch01-entailment-semantics-and-quantifiers] | 亚里士多德三段论、弗雷格量化变元作用域、塔斯基语义满足、克里普克直觉主义力迫、ZFC 唯一选择与定义保守性 | `ZfcEntailment/CalculusTwo`、`ZfcLogic/Semantics`、`ZfcLogic/ForcingRelation`、`ZfcPredicate/Term`、`Transport/DefinitionalConservativity` | 严格连接语法可导 $\vdash$、经典满足 $\models$ 与直觉主义力迫 $\Vdash$，确立显式定义扩展不产生越界新定理 |
| [第一章](ch01-logic-and-foundations.md) | [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal] | 经典双重否定对合刚性、过程—概念伽罗瓦伴随、洛维尔对角线不动点逃逸与演绎理论后承不动点 | `InvolutionLogic/AtomicNegationRigidity`、`Adjunction/ProcessConceptAdjunction`、`Diagonal/Lawvere/QualitativeEscape`、`TheoryIsConsequenceFixedPoint` | `escaped_of_fixedPointFree` 为**零公理** `[]`；以单一范畴化对角线引理统一罗素悖论、哥德尔不完备与塔斯基不可定义性 |
| [第二章](ch02-epistemology-and-belief-revision.md) | [@thm-wphil-ch02-gettier-and-modal-knowledge-laws] | 柏拉图《泰阿泰德篇》JTB 分析、盖梯尔反例见证、辛提卡 S4/S5 模态知识定律与麦金西—塔斯基拓扑内部语义 | `Epistemic/GettierWitness`、`EpistemicOperators/FiberModalOperatorLaws`、`Epistemic/PartitionAndGeneralNegativeIntrospectionContrast`、`FiberInteriorEquivalence` | `gettier_iff` 为**零公理** `[]`；严格证明划分拓扑恒满足 S5 负内省（公理 5），而一般拓扑内部在谢尔宾斯基空间上失效 |
| [第二章](ch02-epistemology-and-belief-revision.md) | [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision] | 逻辑全知难题与资源有界知识、普拉萨公共宣告共同知识、AGM 信念修正冲突非交换律与证据四相分类 | `BoundedKnowledge/ResourceMonotoneBoundedKnowledge`、`PublicAnnouncement/CommonKnowledgeAfterAnnouncement`、`Revision/RevisionConflictNoncommutation`、`Evidence/EvidenceFourPhaseLaw` | 包含 3 条**零公理**声明；证明有界知识蕴含结构知识但反之不然，且先后冲突证据的 AGM 修正顺序敏感 |
| [第三章](ch03-language-reference-and-interpretation.md) | [@thm-wphil-ch03-naming-translation-and-hermeneutic-fixed-points] | 弗雷格涵义与指称、罗素摹状词最小空洞、克里普克—普特南命名图分离、蒯因翻译容忍非传递性与伽达默尔诠释不动点 | `Naming/GraphPairingCriterion`、`Naming/FirstHoleBound`、`Naming/ToleranceNonGroup`、`Interpretation/InterpretationFixedPoint`、`FixedPointMultiplicity` | 2 条诠释不动点定理为**零公理** `[]`；证明局部语义容忍不构成等价关系，客观断言需跨上下文不变公共因子 |
| [第三章](ch03-language-reference-and-interpretation.md) | [@thm-wphil-ch03-definition-escape-grice-and-erotetic-logic] | 魏斯曼开放纹理、维特根斯坦家族相似、拉卡托斯定义逃逸盲核与次模捕获、格赖斯质／量准则与问答划分语义 | `DefinitionEscape/ResidualJoinLaw`、`BlindKernelObstruction`、`DefinitionCapture/MeasureCapture`、`Communication/TruthfulnessSufficiencyIndependence`、`Answering/InformationRefinementShrinksAnswers` | 2 条通信与问答定理为**零公理** `[]`；证明有限定义序列无法消灭非空盲核，且格赖斯真诚性与信息充分性正交独立 |
| [第四章](ch04-metaphysics-identity-and-causation.md) | [@thm-wphil-ch04-identity-operational-ontology-and-gluing] | 莱布尼茨同一律二分、帕菲特人格同一性分支阻断、多层非还原论、蒯因操作本体论收缩律、依值纤维束与局部层粘合阻断 | `Identity/ConceptRelativeIdentity`、`StrictIdentityBranchImpossibility`、`MultilayerIdentityInsufficiency`、`OperationalOntology/ActionExpansionIndistinguishabilityLaw`、`Gluing/LocalLawGluingObstruction` | 前 3 条同一性定理为**零公理** `[]`；证明严格同一性不可分支、操作集扩张收缩不可分辨核，且三变量布尔奇环局部相容却无全局态 |
| [第四章](ch04-metaphysics-identity-and-causation.md) | [@thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions] | 休谟恒常联结 vs. 康德第二类比、刘易斯反事实因果、珀尔三层因果阶梯严格分离与伍德沃德操纵主义实验商 | `Causal/ObservationInterventionCounterfactualChain`、`ParentOrderedStructuralEvaluationSemantics`、`Interventions/InterventionCounterfactualSeparation`、`CounterfactualIdentifiabilityCriterion`、`ExperimentalQuotientUniversality` | 严格证明观察 $\preceq$ 干预 $\preceq$ 反事实两处包含均不可逆，给出反事实纤维恒定判据与实验等价商的泛分解性质 |
| [第五章](ch05-philosophy-of-science-and-experiment.md) | [@thm-wphil-ch05-underdetermination-crucial-suite-and-induction] | 培根—胡克关键实验、迪昂—蒯因非充分决定论、实验协议创新、波普尔证伪与有限样本不可估及休谟归纳核心 | `Experiment/ExperimentIdentifiability`、`FiniteExperimentCoverCriterion`、`ExperimentBoundary/ProtocolInnovationCriterion`、`FinitePrefixInfiniteCompletionSeparation`、`Identifiability/IdentifiabilityEstimabilityComputation`、`Refinement/HumeInductiveCore` | 证明有限关键实验套件等价于未决目标分歧对的成对覆盖，且无穷流相互奇异（可识别）可与任意有限前缀相互绝对连续并存 |
| [第五章](ch05-philosophy-of-science-and-experiment.md) | [@thm-wphil-ch05-experiment-design-sufficiency-and-transportability] | 布莱克威尔实验比较、静态最小设计与序贯自适应早停、费希尔—奈曼充分性因子分解及卡特赖特—珀尔跨总体外部效度 | `ExperimentDesign/StaticExactExperimentDesign`、`ThreeStateAdaptiveEarlyStopping`、`Sufficiency/UniversalSufficiencyFactorization`、`SufficiencyIsTargetRelative`、`Transportability/ModelClassTransportabilityCriterion`、`TransportValidity/AdmittedValidityReflection` | `validity_reflected_by_admitted_surjection` 具**零公理 `strict_omega`** 证据；证明自适应早停将期望测试数从 $2$ 降至 $1+2\varepsilon$，且充分性严格相对目标 |
| [第六章](ch06-ethics-agency-and-political-philosophy.md) | [@thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry] | 亚里士多德—安斯康姆—戴维森理由与行动、布拉特曼承诺单调性、休谟实然—应然分歧、康德—威廉斯—内格尔道德运气与角色对称轨道 | `Agency/BoundaryRelativeAgency`、`ExternalPredictionReflectiveAutonomy`、`SelfConstraintMonotonicity`、`Deliberation/InformationCompleteNormativeDivergence`、`MoralLuck/MoralLuckDescent`、`MaximalControlCompatibleEvaluation`、`NormativeOrbits/RoleSwapOrbitFactorization` | 2 条行动与承诺定理为**零公理** `[]`；建立道德运气最大控制相容商，并证明有限角色集上对换不变性等价于全置换群公正性 |
| [第六章](ch06-ethics-agency-and-political-philosophy.md) | [@thm-wphil-ch06-rights-contracts-and-republican-contestability] | 霍菲尔德权利执行、诺齐克边际约束、德沃金冲突权利最小碰集修复、罗尔斯—斯坎伦契约精化与佩蒂特共和主义可争辩性 | `Rights/FiniteActionRightsInvariance`、`ViolationEnforceabilityCriterion`、`ConflictRepairHittingSet`、`Contracts/ContractRefinement`、`VerificationCollisionContractIncompleteness`、`Contestability/FullContestability`、`InvisibleDefectUnrepairable`、`Appeal/ExplainableNotContestable` | 4 条权利、契约与盲审定理为**零公理** `[]`；证明权利修复必命中每个冲突核，且公共语言 $100\%$ 可解释规则仍可在上诉中不可争辩 |
| [终章](coda.md) | [@thm-wphil-coda-governance-fixed-point-and-capture] | 哈特—罗斯宪制自指翻转无不动点、双规则否决死锁判据与孟德斯鸠—麦迪逊分权信息俘获数上下界 | `GovernanceFixedPoint/BooleanFlipNoFixedPoint`、`DualRuleDeadlockCriterion`、`InstitutionalCapture/CommonSourceCaptureCollapse`、`IndependentSourceCaptureLowerBound` | `bool_flip_has_no_fixed_point` 为**零公理** `[]`；证明同源信息使多分支制度俘获数坍缩为 $1$，独立必需源则保证俘获下界 $\ge |\mathrm{Branch}|$ |
| [终章](coda.md) | [@prob-wphil-coda-normative-reflective-equilibrium-horizon] | 古德曼—罗尔斯—丹尼尔斯广义反思平衡、库恩跨范式概念重编码与实质规范权重平衡的动态类型论形式化 | **开放问题（红色视界，无 `lean` 属性）** | 标定固定载体商下降之外的跨框架概念生成与规范权衡前沿，区分已验证条件定理与开放哲学探索 |
