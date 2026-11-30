# 附录 B 东西方宗教学、佛学与神学形式化结构对照词典

为了在佛教（早期缘起论、华严宗、中观学派、唯识宗）、奥义书与吠檀多哲学、道家思想以及犹太—基督教神学（否定神学、盟约与誓愿神学、神义论与末世复原论）同现代形式化概念动力学之间建立严谨、可溯源的跨学科对话，本附录提供全书统一的**双语结构对照词典（Bilingual Glossary of Comparative Religious and Theological Formal Structures）**。

词典分为两部分：**B.1 东西方宗教学、佛学与神学核心概念与形式化模型对照总表**，以及 **B.2 形式化概念动力学核心原语、算子与证据分级速查表**。

---

## B.1 东西方宗教学、佛学与神学核心概念与形式化模型对照总表

下表将本专著第一至第六章涉及的十组核心宗教与神学概念、古典文献出处、形式化概念动力学模型（**MODEL**）以及对应的 Lean 4 冻结模块与定理逐条对齐：

| 宗教与神学传统核心术语（中 / 英 / 古典语） | 古典文献出处与教义原义 | 形式化概念动力学结构模型（MODEL） | 对应 Lean 4 模块与核心定理 | 章节 |
| :--- | :--- | :--- | :--- | :--- |
| **缘起（Dependent Origination / *Pratītyasamutpāda*）与集灭对偶** | 《中部》《相应部》：“此有故彼有，此生故彼生；此无故彼无，此灭故彼灭”；四圣谛之集谛（*samudaya*）与灭谛（*nirodha*） | 预序可达关系诱导的亚历山德罗夫上集开拓扑、概念因式分解的七条依赖推理律、有限可达并集支集模式实现，以及止息果法必须命中一切极小证明支集的源割集对偶 | `AlexandrovDependencyTopology.upset_isOpen`、`BasicDependencyRules.basic_dependency_rules`、`FiniteSupportPatternRealization.finite_support_pattern_realization`、`SourceCutsetHittingDuality.source_cutset_hitting_duality` | 第一章 |
| **华严因陀罗网（Huayan Indra's Net / *Indra-jāla*）** | 《华严经》、法藏《华严五教章》《华严金师子章》：帝释天宝网珠珠互映、主伴重重、局部与全体相即相入 | 局部读出映射诱导的规范依值纤维等价 $X \simeq \Sigma_{b:B}\mathrm{ConceptFiber}(q,b)$，以及三布尔节点局部相容法则（$x=y, y=z, x\neq z$）缺乏全局一致状态的上同调粘合阻断 | `CanonicalDependentFiberEquivalence.whole_dependent_fiber_form`、`LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state` | 第一章 |
| **中观二谛（Madhyamaka Two Truths）与依待施设（*Upādāya Prajñapti*）** | 龙树《中论》24.8–10（世俗谛 *saṃvṛti-satya* 与胜义谛 *paramārtha-satya*）及 24.18（“众因缘生法，我说即是空，亦为是假名”） | 世俗假名作为粗粒化读出 $q$ 诱导的概念相对同一关系 $q(x)=q(y)$（严格粗于底层相等）；扩充可容许探究动作集单调收缩操作不可分辨关系 | `ConceptRelativeIdentity.concept_identity_equivalence`、`concept_identity_strictly_coarser_than_equality`、`ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law` | 第二章 |
| **叠置错觉（Superimposition / *Adhyāsa*）与双层读出精化** | 商羯罗《梵经注》导言与佛教唯识/中观“绳蛇之喻”：在昏暗粗读出下将绳误认为蛇，凑近查验后破除错觉 | 非单射粗粒化读出层无法单凭自身逆向恢复细粒度区分；结合补充观察读出构造最小公共读出精化（概念并）以分裂碰撞纤维 | `MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover`、`LeastCommonReadoutRefinement.least_common_readout_refinement` | 第二章 |
| **四位心识（*Māṇḍūkya* Four Quarters / *Catuṣpāda*）与轨迹完备核** | 《蛙氏奥义书》2–12 颂与乔荼波陀《蛙氏颂》2.4–2.15：醒位（*Vaiśvānara*）、梦位（*Taijasa*）、熟睡位（*Prājña*）与第四境（*Turīya*） | 确定性演化 $F$ 与当下一刻现行读出 $q$ 生成的完整未来轨迹：首项恢复当前读出，一步演化对应轨迹尾移，轨迹完备等价核等于各阶迭代拉回核的交集 $\bigcap_{n\ge 0}(F^n,F^n)^{-1}\ker(q)$ | `FutureItineraryShift.future_itinerary_shift`、`CurrentReadoutRecovery.recover_current_readout`、`CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection` | 第三章 |
| **唯识阿赖耶识（*Ālaya-vijñāna*）、种子（*Bīja*）、熏习（*Vāsanā*）与转依（*Āśraya-parāvṛtti*）** | 无著《摄大乘论》、世亲《唯识三十颂》：潜伏种子与现行果法互为因缘展转相熏；无始轮回与转识成智 | 潜伏状态 $s$ 与现行读出 $e$ 的耦合动力学 $x=(s,e)$；有限确定性自映射中状态拥有无限相容前驱链当且仅当该状态为周期态；多副本相位记录在全集单位模长重叠下共轭恢复，单份未对齐副本阻断恢复 | `BackwardChainPeriodicity.infinite_backward_chain_iff_periodic`、`PhaseRecordRecoveryCriterion.phase_record_recovery_criterion` | 第三章 |
| **否定神学（Apophatic Theology / *Via Negativa*）与有学识的无知（*Docta Ignorantia*）** | 普罗提诺、尼萨的格里高利、伪狄奥尼修斯《神秘神学》第 1 与第 5 章、埃克哈特大师、库萨的尼古拉《论有学识的无知》 | 目标区分相对于可容许肯定词库 $\Gamma$ 的定义逃逸：非空盲残差阻断一切有限或任意子词库因子分解；完备解码目录在对角扭转下必生非空盲残差；预算包络渐近下确界极限与紧致残差有限零逃逸完备化 | `BlindKernelObstruction.blind_kernel_obstruction`、`RelativeSemanticDiagonal.complete_catalog_diagonal_blindResidual_nonempty`、`BudgetEnvelopeCompletion.budget_envelope_infimum_and_limit`、`CompactResidualFiniteCompletion.compact_residual_finite_completion` | 第四章 |
| **四句离相（*Catuṣkoṭi*）与结构化对合否定链** | 龙树《中论》18.8, 22.11 四句否定（非有、非无、非亦有亦无、非非有非非无）及道家《道德经》“常道无名” | 受限论域内拉回原像保持相对补集 $q^{-1}(U\setminus A)=q^{-1}(U)\setminus q^{-1}(A)$；当肯定词库 $\Gamma$ 隐藏底层对合 $\nu$ 而目标与否定候选沿 $\nu$ 翻转时，形成“非空盲残差 $\to$ 生产性分离 $\to$ 原始语义逃逸”三阶链 | `RelativeComplement.preimage_relativeComplement`、`InvolutiveBlindResidual.structured_negation_escape_chain` | 第四章 |
| **圣经盟约（Covenant / *Berīt*）、阿奎那誓愿（*Votum*）与菩萨誓愿（*Praṇidhāna*）** | 《耶利米书》31:31–34 新约内化、阿奎那《神学大全》II-II q. 88 誓愿论、大乘菩萨四弘誓愿 | 假设—保证契约精化（假设放宽 $A\subseteq A'$ 且保证收紧 $G'\subseteq G$ 时强契约涵摄弱契约）；非单射外在仪文界面对未来布尔义务必然不完备；核验碰撞阻断精确义务契约 | `ContractRefinement.strong_contract_refines_weak`、`FutureObligationIncompleteness.nonfaithful_interface_future_incomplete`、`VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete` | 第五章 |
| **佛教筏喻（Parable of the Raft）与见证信靠链（Testimonial Faith）** | 《中部·蛇喻经》（MN 22）、《金刚经》“法尚应舍，何况非法”；使徒与祖师见证传承链 | 字面查表拷贝（`tableCopy`）回溯损失为零，但在每一点违反非预见性且不保证前瞻正收益；带类型见证信任沿纤维对齐界面传递，历史声誉当且仅当被规范目标精化时方具预测充分性 | `RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure`、`TypedTrustComposition.typed_trust_composes_iff_interfaces_align`、`ReputationSufficiencyCriterion.reputation_sufficiency_criterion` | 第五章 |
| **神义论（Theodicy）、功利补偿（Compensation）与末世同一性复原（Restoration / *Apokatastasis*）** | 《约伯记》、奥古斯丁、莱布尼茨《神义论》、《哥林多前书》第 15 章、《启示录》21:1–5 与佛教苦灭谛 | 个体同一性复原蕴涵功能价值补偿，但逆命题在布尔翻转反例下严格失败；目标可恢复等价于过程纤维恒定与空缺陷集；目标闭包 $q_C\bowtie\mathrm{canonicalTargetReadout}(T)$ 具有泛反射性质；诠释不动点具四重重数与实在性鸿沟 | `RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel`、`TargetRecoveryCriterion.target_recovery_criterion`、`TargetClosureReflection.target_closure_reflection_universal`、`FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap` | 第六章 |

---

## B.2 形式化概念动力学核心原语、算子与证据分级速查表

下表汇总本专著各章定理与算例中使用的核心形式化符号与证据分级标识（跨语言术语规范参见 [@rem-relig-appb-methodology]）：

| 形式化符号或原语 | 类型签名或数学定义 | 在比较宗教学与形式化神学中的结构含义 |
| :--- | :--- | :--- |
| $\mathrm{Concept}(X, B)$ | $X \to B$ | 状态空间 $X$ 上的概念读出、分类施设或核验界面 |
| $\mathrm{Refines}(q_B, q_A)$ | $\exists f : A \to B,\; q_B = f \circ q_A$ | 概念 $q_B$ 依待于（精化于）概念 $q_A$ 而立；$q_A$ 的等价核细于 $q_B$ |
| $\mathrm{conceptJoin}(q_A, q_B)$ / $q_A \bowtie q_B$ | $x \mapsto (q_A(x), q_B(x)) : X \to A \times B$ | 两个概念读出的规范乘积并（最小公共读出精化） |
| $\mathrm{defectRelation}(q, \mathrm{target})$ | $\{(x, y) \in X \times X \mid q(x) = q(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\}$ | 基线读出 $q$ 无法分辨而目标 $\mathrm{target}$ 加以区分的缺陷状态对集合 |
| $\mathrm{blindResidual}(\Gamma, q, \mathrm{target})$ | $\mathrm{defectRelation}(q, \mathrm{target}) \cap \mathrm{jointKernel}(\Gamma)$ | 基线 $q$ 与整个可容许肯定词库 $\Gamma$ 共同失明的目标盲残差（否定神学盲核） |
| $\mathrm{finiteBudgetEnvelope}(B)$ | $\inf\{\mathrm{finiteResidualMass}(S) \mid \mathrm{cost}(S) \le B\}$ | 在非负概念代价预算 $B$ 下有限候选词库所能达到的最小残差质量下确界 |
| $\mathrm{tableCopy}(\mathrm{comparison})$ | $\mathrm{comparison.observedAnswer} : Z \to \mathrm{Answer}$ | 字面照搬既有历史答案表的查表拷贝器（回溯零损失，但处处违反 `NonAnticipating`） |
| $\mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target})$ | $\forall x, y,\; \mathrm{report}(x) = \mathrm{report}(y) \implies \mathrm{target}(x) = \mathrm{target}(y)$ | 见证报告界面与救度目标纤维对齐（带类型见证信任得以无损传递的充要条件） |
| $\mathrm{targetClosure}(q_C, T)$ | $\mathrm{conceptJoin}(q_C, \mathrm{canonicalTargetReadout}(T))$ | 将规范目标读出并入基线概念生成的最小目标充分完备化闭包 |
| **LEAN ✓ / MODEL / OPEN** | 三级证据与边界标识 | **LEAN ✓** 标 Lean 4 内核验证定理；**MODEL** 标比较宗教学与神学结构模型；**OPEN** 标开放问题 |

::: {#rem-relig-appb-methodology .remark title="双语术语转写规范与跨传统形式化对照方法论"}
在本专著的中英双语版本中，所有梵文（Sanskrit）、巴利文（Pāli）、希伯来文、希腊文与拉丁文神学术语均采用国际标准学术转写（如 *pratītyasamutpāda*、*saṃvṛti-satya*、*paramārtha-satya*、*upādāya prajñapti*、*ālaya-vijñāna*、*bīja*、*vāsanā*、*āśraya-parāvṛtti*、*catuṣkoṭi*、*via negativa*、*docta ignorantia*、*berīt*、*votum*、*praṇidhāna*、*apokatastasis*）。在比较方法论上，本词典坚持“结构同态而非教义混同”：不同宗教传统各自保有其独特的历史语境与救度实践，而形式化概念动力学则提供了一套中立、精确的公共元语言，使我们能够看清它们在面对“条件依赖”“言诠边界”“承诺传递”与“创伤复原”时所共享的深层数学骨架。
:::
