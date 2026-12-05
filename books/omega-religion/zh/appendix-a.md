# 附录 A 形式化声明与公理审计索引

本附录汇总本专著各章所引用的 Lean 4 形式化内核冻结声明、自动生成的验证统计视图以及逐章定理与开放问题导航索引。根据本丛书的形式化验证契约，书中凡带有 `lean="<GID>"` 属性的定理环境（`theorem`、`proposition`、`lemma`、`corollary`），均在所钉提交上解析为一条已经过 Lean 4 内核类型检查并冻结的 `theorem` 声明；定义（`definition`）、算例（`example`）、评注（`remark`）与开放问题（`problem`）则按各自职责显式区分，不混入内核验证计数。

---

## A.1 全书形式化验证汇总与分章统计

全书的形式化声明计数、环境分布与公理闭包状态由构建工具直接从源文件与 `trureturing.lock.json` 编译生成，不在正文中手工维护静态数字副本。下方首先嵌入全书汇总统计视图：

::: {.stats src="summary"}
:::

为了进一步核查从第一卷“缘起法界与中观二谛”（第一至二章）、第二卷“唯识熏习与否定神学”（第三至四章）到第三卷“盟约信靠与末世复原”（第五至六章）及终章的逐章证据分布，下方嵌入按章节聚合的验证统计表：

::: {.stats src="chapters"}
:::

---

## A.2 全书十三座核心定理与终章开放问题逐章导航索引

下表列出全书六章导言页的 13 座核心定理环境锚点与终章的 1 项开放问题锚点、其所绑定的 38 条 Lean 4 冻结声明全局标识（GID）以及在比较宗教学与形式化神学中的结构模型角色：

| 章节 | 书内环境锚点与跳转链接 | 所绑定的 Lean 4 冻结声明（GID） | 比较宗教学与形式化神学模型角色（MODEL） |
| :--- | :--- | :--- | :--- |
| **第一章** | [@thm-relig-ch01-alexandrov-dependency-and-support-realization]（[`#thm-relig-ch01-alexandrov-dependency-and-support-realization`](ch01-single-field-and-indra-net.md#thm-relig-ch01-alexandrov-dependency-and-support-realization)） | `D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.upset_isOpen`、`D5/S3/ConceptDynamics/Dependency/BasicDependencyRules.basic_dependency_rules`、`D5/S3/ConceptDynamics/DependencyTopology/FiniteSupportPatternRealization.finite_support_pattern_realization`、`D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality` | 佛教缘起顺向开集、七条因式分解依赖规则、集谛有限支集实现与灭谛源割集命中对偶 |
| **第一章** | [@thm-relig-ch01-dependent-fiber-and-gluing-obstruction]（[`#thm-relig-ch01-dependent-fiber-and-gluing-obstruction`](ch01-single-field-and-indra-net.md#thm-relig-ch01-dependent-fiber-and-gluing-obstruction)） | `D5/S3/ConceptDynamics/Fibers/CanonicalDependentFiberEquivalence.whole_dependent_fiber_form`、`D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state`、`D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary`、`D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.potential_iff_forall_weight_eq_inv_mul`、`D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.exists_potential_iff_closed_zigzag_holonomy_eq_one` | 华严因陀罗网局部宝珠依值纤维等价重构、三节点两两相容局部法则的全局粘合阻断、整体标架的上边缘判据、折线伸缩律与闭合折线和乐判据 |
| **第二章** | [@thm-relig-ch02-concept-relative-identity-and-action-expansion]（[`#thm-relig-ch02-concept-relative-identity-and-action-expansion`](ch02-self-observation-error-and-maya.md#thm-relig-ch02-concept-relative-identity-and-action-expansion)） | `D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence`、`D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality`、`D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law` | 中观世俗谛假名施设（概念相对同一粗于绝对相等）与探究动作集扩张收缩不可分辨关系 |
| **第二章** | [@thm-relig-ch02-multilayer-projection-and-common-refinement]（[`#thm-relig-ch02-multilayer-projection-and-common-refinement`](ch02-self-observation-error-and-maya.md#thm-relig-ch02-multilayer-projection-and-common-refinement)） | `D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover`、`D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement` | 非单射粗粒化读出层的不可逆性与双层读出最小公共精化（吠檀多绳蛇叠置破除） |
| **第三章** | [@thm-relig-ch03-itinerary-shift-and-completion-kernel]（[`#thm-relig-ch03-itinerary-shift-and-completion-kernel`](ch03-brahman-axis-and-orthogonal-dream.md#thm-relig-ch03-itinerary-shift-and-completion-kernel)） | `D5/S3/ObserverMemory/Trajectories/FutureItineraryShift.future_itinerary_shift`、`D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout`、`D5/S3/ObserverMemory/Trajectories/CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection` | 《蛙氏奥义书》四相与唯识种子—现行耦合演化的完整轨迹移位、当前读出恢复与完备核交集 |
| **第三章** | [@thm-relig-ch03-backward-chain-periodicity-and-record-recovery]（[`#thm-relig-ch03-backward-chain-periodicity-and-record-recovery`](ch03-brahman-axis-and-orthogonal-dream.md#thm-relig-ch03-backward-chain-periodicity-and-record-recovery)） | `D5/S3/ObserverMemory/BackwardChains/BackwardChainPeriodicity.infinite_backward_chain_iff_periodic`、`D5/S3/ObserverMemory/BackwardChains/BackwardChainLayerPeriodicity.backward_chain_and_layer_iff_periodic`、`D5/S3/ObserverMemory/CoherentReversal/PhaseRecordRecoveryCriterion.phase_record_recovery_criterion` | 无始轮回前驱链与逐层前驱的周期性充要判据与多副本记录共轭恢复及单未对齐副本阻断 |
| **第四章** | [@thm-relig-ch04-blind-kernel-and-semantic-diagonal]（[`#thm-relig-ch04-blind-kernel-and-semantic-diagonal`](ch04-karma-records-and-dream-erasure.md#thm-relig-ch04-blind-kernel-and-semantic-diagonal)） | `D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction`、`D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.complete_catalog_diagonal_blindResidual_nonempty`、`D5/S3/ConceptDynamics/Negation/RelativeComplement.preimage_relativeComplement`、`D5/S3/ConceptDynamics/Negation/InvolutiveBlindResidual.structured_negation_escape_chain` | 伪狄奥尼修斯否定神学与中观四句：盲核阻断、完备目录语义对角化、相对补拉回与结构化否定逃逸链 |
| **第四章** | [@thm-relig-ch04-escape-spectrum-and-compact-completion]（[`#thm-relig-ch04-escape-spectrum-and-compact-completion`](ch04-karma-records-and-dream-erasure.md#thm-relig-ch04-escape-spectrum-and-compact-completion)） | `D5/S3/ConceptDynamics/EscapeSpectrum/BudgetEnvelopeCompletion.budget_envelope_infimum_and_limit`、`D5/S3/ConceptDynamics/EscapeSpectrum/CompactResidualFiniteCompletion.compact_residual_finite_completion` | 库萨“有学识的无知”预算包络渐近下确界极限与紧致残差集上的有限零逃逸完备化 |
| **第五章** | [@thm-relig-ch05-contract-refinement-and-letter-incompleteness]（[`#thm-relig-ch05-contract-refinement-and-letter-incompleteness`](ch05-divine-lila-and-awakening-props.md#thm-relig-ch05-contract-refinement-and-letter-incompleteness)） | `D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak`、`D5/S3/ConceptDynamics/Contracts/FutureObligationIncompleteness.nonfaithful_interface_future_incomplete`、`D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete`、`D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure` | 圣经盟约与阿奎那誓愿精化、外在仪文界面未来义务不完备性与佛教“筏喻”查表非预见性破缺 |
| **第五章** | [@thm-relig-ch05-testimonial-trust-composition-and-sufficiency]（[`#thm-relig-ch05-testimonial-trust-composition-and-sufficiency`](ch05-divine-lila-and-awakening-props.md#thm-relig-ch05-testimonial-trust-composition-and-sufficiency)） | `D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align`、`D5/S3/ConceptDynamics/Trust/ReputationSufficiencyCriterion.reputation_sufficiency_criterion` | 跨世代见证传承链的带类型信任传递、界面纤维对齐充要律与历史声誉充分性判据 |
| **第六章** | [@thm-relig-ch06-restoration-compensation-asymmetry-and-recovery]（[`#thm-relig-ch06-restoration-compensation-asymmetry-and-recovery`](ch06-psychology-of-god-and-catuskoti.md#thm-relig-ch06-restoration-compensation-asymmetry-and-recovery)） | `D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel`、`D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion`、`D5/S3/ConceptDynamics/Completion/TargetClosureReflection.target_closure_reflection_universal` | 《约伯记》与末世神义论：个体同一性复原与功利补偿的不对称、目标恢复判据与目标闭包泛反射 |
| **第六章** | [@thm-relig-ch06-target-closure-information-cost]（[`#thm-relig-ch06-target-closure-information-cost`](ch06-psychology-of-god-and-catuskoti.md#thm-relig-ch06-target-closure-information-cost)） | `D5/S3/ConceptDynamics/Completion/CompletionInformationCost.completion_information_cost`、`D5/S3/ConceptDynamics/Completion/CompletionInformationCost.zero_conditional_entropy_not_global_factorization`、`D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization` | 末世完备化的信息代价：补全代价等于条件熵、零条件熵不保证零权重个体的复原、较粗补全的条件熵不超过较细补全 |
| **第六章** | [@thm-relig-ch06-hermeneutic-fixed-point-multiplicity]（[`#thm-relig-ch06-hermeneutic-fixed-point-multiplicity`](ch06-psychology-of-god-and-catuskoti.md#thm-relig-ch06-hermeneutic-fixed-point-multiplicity)） | `D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point`、`D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap` | 教义诠释相对不动点可达性、不动点四重重数谱系与唯一不动点偏离实在集的实在性鸿沟 |
| **终章** | [@prob-relig-coda-soteriological-actuality-horizon]（[`#prob-relig-coda-soteriological-actuality-horizon`](coda.md#prob-relig-coda-soteriological-actuality-horizon)） | 开放问题（无 `lean` 属性，不计入内核已验证定理） | 第三人称结构形式化模型与第一人称救度实践转化（转依、神秘合一、心志更新）的接口边界 |

---

## A.3 冻结声明完整索引与公理审计规范

全书引用的全部 Lean 4 冻结声明及其源码定位由下方声明索引块自动生成：

::: {.stats src="declarations"}
:::

关于冻结声明的公理依赖元数据与跨学科证据分级规范，见下方说明（参见 [@rem-relig-appa-verification-contract]）。

::: {#rem-relig-appa-verification-contract .remark title="形式化验证契约、公理闭包元数据与跨学科模型边界"}
在阅读本附录与正文的统计视图时，请遵循以下三项验证契约规定：

1. **Lean 4 内核冻结验证**：每个带有 `lean="<GID>"` 的定理环境均对应所钉提交下 `Golden/Frozen/state/<module>.lean.json` 中的公有 `theorem` 声明，其类型签名与正文的假设和结论逐项对应。
2. **公理依赖元数据（Axiom Metadata）的三分口径**：汇总统计表在“Lean 已验证”总数下按锁文件记录的 `axioms` 字段区分三类状态：（i）**明确无公理**（`axioms = []`，纯构造演算验证）；（ii）**依赖标准公理**（显式记录了 `propext`、`Quot.sound` 或 `Classical.choice` 等标准基础公理）；（iii）**公理依赖未知**（当上游冻结状态片省略了 `axioms` 字段时，工具诚实标记为未知，而不武断宣称无公理）。
3. **形式证明与宗教学模型的严格区分**：内核徽章只证明定理框内的数学命题；一切将数学结构映射至佛教、吠檀多、道家及犹太—基督教神学原典的比较分析，均作为显式声明的结构模型（**MODEL**）由作者与学术评审负责。
:::
