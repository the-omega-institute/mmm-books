# 5.2 见证传承链、信靠认知风险有界性与多源信任复合

在第 5.1 节中，我们考察了立约主体如何通过假设—保证精化与誓愿账本追加在时间中约束自身的行为。然而，任何跨越数百年乃至数千年的宗教传统，都不仅依赖个体在当下的自我约束，更依赖一套跨越世代的**见证传承链（Testimony Chains）与受托信靠（Fiduciary Trust / *Fides*）**：后世信徒并未亲临西奈山、菩提树下或五百罗汉结集现场，他们之所以将生命托付于某项盟约或解脱道，是因为信靠一条由先知、使徒、圣门弟子或历代祖师构成的见证传递网络。

在神学认识论史上，这一结构曾引发两场影响深远的经典辩难。第一场是奥古斯丁（Augustine）于公元 391 年撰写的《论信之有益》（*De utilitate credendi*）：针对摩尼教徒宣称“不经纯粹理性自证便绝不轻信任何权威”的唯理主义口号，奥古斯丁严格区分了盲目轻信（*credulitas*）与有根基的受托信靠（*fides* / *credere*）——人类社会的一切亲子关系、历史知识与修道入门，都必须建立在对可信见证者（Witnesses）的理性信靠之上；若拒绝一切见证传递，人类认知将在起点处彻底瘫痪。第二场是约翰·亨利·纽曼（John Henry Newman）在 1870 年《信仰赞同论》（*An Essay in Aid of a Grammar of Assent*）中提出的“推论感（Illative Sense）”与多源证据收敛理论：单条历史证言或许存在传递损耗，但当多条真正独立的见证链如钢索般交织收敛时，信靠的认知风险（Epistemic Risk）便受到严格的结构性约束。

在跨宗教文献学中，各传统为管控见证链的认知风险发展出了高度精密的形式检验机制：基督教早期教父（如爱任纽《驳异端》*Adversus Haereses* III.1–4）强调公开可溯的使徒传承链（*paradosis*，$\pi\alpha\rho\acute{\alpha}\delta\omicron\sigma\iota\varsigma$）；伊斯兰圣训学（*ʿulūm al-ḥadīth*）要求同时核验传述文本（*matn*）与传述人谱系链（*isnād*），并严格区分多条独立路径印证的“众传圣训（*mutawātir*）”与单线孤证的“单传圣训（*āḥād*）”；佛教三藏结集则以阿难尊者“如是我闻（*evaṃ mayā śrutam*）”的亲闻溯源与大众共同审定（*saṃgīti*）作为入藏准入判据。本节运用概念动力学中的带类型信任复合、有向无环溯源公式、源截断集—击中集对偶以及共同溯源阈值坍缩定理，为见证信靠的认知风险有界性与多源复合建立经 Lean 内核验证的形式化模型。

---

## 5.2.1 见证传递链、无环溯源图、最小击中韧性与共同溯源捕获的形式定义

为了在数学上刻画见证传承的可靠性，我们需要将“纵向多级传递”与“横向多源印证”统一到同一个概念动力学框架中：纵向维度考察报告链 $\mathrm{State} \to B\text{-}\mathrm{Report} \to C\text{-}\mathrm{Report}$ 的界面纤维对齐、溯源签名准入以及追加式注疏日志的可回答性单调保持；横向维度则将多源传承建模为有限无环规则图（Acyclic Provenance Graph），利用**源截断集（Source Cutset）与最小证明集击中数（Hitting Cardinality）的对偶性**度量传承网络的抗损毁韧性，并对比“$n$ 条独立溯源通道”与“表面 $n$ 路分流、实则共享单一上游母本”在制度捕获阈值（Capture Number）上的悬殊分野。下面给出本节的核心定义（参见 [@def-rel-ch05-s02-testimony-dag-provenance-and-capture]）。

::: {.definition #def-rel-ch05-s02-testimony-dag-provenance-and-capture title="带类型见证链、无环溯源准入、源截断击中对偶与多角共同溯源捕获阈值"}
在宗教见证传承、圣典准入与受托信靠的形式化模型（**MODEL**）中，定义以下四组核心结构：

1. **带类型见证对齐与溯源签名准入（Typed Alignment and Provenance Admission）**：设源状态空间为 $\mathrm{State}$，见证报告为 $\mathrm{report} : \mathrm{Concept}(\mathrm{State}, \mathrm{Report})$，救度或教义目标为 $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$。若在 $\mathrm{report}$ 的每个等值纤维上 $\mathrm{target}$ 恒定，称**报告与目标界面对齐**（$\mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target})$）。对携带布尔命题内容 $\mathrm{content}(r) \in \mathrm{Bool}$ 与溯源签名核验标记 $\mathrm{signatureVerified}(r) \in \mathrm{Bool}$ 的见证记录 $r$，入藏准入规则 $\mathrm{admitted}(r)$ 同时依赖内容与溯源核验标记。另对历史注疏扩展日志 $\mathrm{newLog}$ 与旧日志 $\mathrm{oldLog}$，若存在投影 $\mathrm{projection}$ 使 $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$，记该日志扩展满足**追加式分解**。
2. **有限无环溯源图与递归溯源公式（Acyclic Provenance Rule Graph）**：在有限节点集上，设无环传承规则图规定了初始亲证源节点集 $\mathrm{AvailableSources}$ 与推导规则（每条规则在其全部前提节点获证时可触发）。对任意目标结论节点 $c$，递归构造其**布尔溯源公式** $\mathrm{sourceFormula}(c)$，以及仅使用可用源标签的有效推导树谓词 $\mathrm{ValidSourceProof}(\mathrm{AvailableSources}, c)$。
3. **单调可证性、源截断集与击中对偶韧性（Source Cutset-Hitting Duality）**：在有限源见证集 $S$ 上，设教义可证性谓词 $\mathrm{Provable} : \mathrm{Finset}(S) \to \mathrm{Prop}$ 满足单调性（源集扩大不破坏可证性）。包含关系下极小的可证源子集称为**极小证明见证集（Minimal Proving Sets）**。若移除源子集 $K \subseteq S$ 后剩余源集不再可证（$\neg\mathrm{Provable}(S \setminus K)$），称 $K$ 为**源截断集（Source Cutset）**；若 $C \subseteq S$ 与每一个极小证明见证集均有非空交集，称 $C$ 为**击中集（Hitting Set）**。最小截断集基数定义为**传承网络证明韧性（Proof Resilience）**。
4. **多角色见证架构、共同溯源捕获阈值与审计日志强制性**：在具有 $n > 0$ 个见证角色（Branches）的多源印证体系中，若源通道集合 $U$ 使得每个角色的读出都能通过 $U$ 中至少一条源通道因子分解，称 $U$ **捕获（Captures）**全体见证分支，最小捕获源集基数称为**捕获阈值（Capture Number）**。另在非空事件空间 $E$ 上，设受托职责违规目标为 $\mathrm{violation} : E \to \mathrm{Bool}$，制度审计日志为 $\mathrm{auditLog} : E \to L$。

:::

---

## 5.2.2 带类型信任复合、同内容异溯源准入反例与追加日志单调性

借助 [@def-rel-ch05-s02-testimony-dag-provenance-and-capture]，我们首先澄清奥古斯丁《论信之有益》中的核心认识论区分：**受托信靠（*Fides*）绝不是不问来源地照单全收字面命题，而是对保持了救度目标纤维对齐的合法传承链的认取**。

具体而言，第一，`typed_trust_composes_iff_interfaces_align` 证明了跨世代见证链 $\mathrm{State} \to B\text{-}\mathrm{Report} \to C\text{-}\mathrm{Report}$ 的信任传递律：只要次级传述 $C$ 精化初级见证 $B$ 的有效区分，且救度目标精化于 $B$，信靠就能无损复合传递；反之，若某级制度简报只保留了外在宗派归属范围（$\mathrm{scope} = \mathrm{Prod.fst}$）而抹平了核心解脱目标（$\mathrm{target} = \mathrm{Prod.snd}$），信任链便在此处发生范围—目标断裂。第二，为什么佛教结集坚持核验“如是我闻”的传述源流、伊斯兰圣训学坚持核验传述链 *isnād*、早期教会坚持辨别伪托使徒书信？定理 `equal_content_does_not_determine_admission` 给出了严格的数学反例：**两份字面命题内容完全相同的报告（$\mathrm{content}(r_1) = \mathrm{content}(r_2)$），可以因为溯源签名核验标记不同（一真一伪），而在准入判据下一者获准入藏、一者被严格拒斥**——单纯的内容文本比对永远无法替代溯源链核验！第三，当后代注疏家在不抹除早期原文的前提下采用“追加式注疏”（如儒释道与经院神学的“经—注—疏”合刻体系）时，`append_only_answerability_monotone` 证明了凡是旧日志能回答的教义目标，在追加扩展后的新日志中必然保持可回答性单调不减（参见 [@thm-rel-ch05-s02-typed-trust-and-provenance-admission]）。

::: {.theorem #thm-rel-ch05-s02-typed-trust-and-provenance-admission title="带类型见证信任复合、同内容异溯源准入分离与追加式日志可回答性单调定理" lean="D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align D5/S3/ConceptDynamics/ProvenanceAdmissionCountermodel.equal_content_does_not_determine_admission D5/S3/ConceptDynamics/History/AppendOnlyAnswerabilityMonotonicity.append_only_answerability_monotone"}
在 [@def-rel-ch05-s02-testimony-dag-provenance-and-capture] 的纵向见证链与日志模型中，以下三条严格定理成立：

1. **带类型见证信任的传递复合、界面对齐等价与范围—目标分离见证**（`typed_trust_composes_iff_interfaces_align`）：对任意报告映射 $\mathrm{reportC}$、$\mathrm{reportB}$ 与非空值域目标 $\mathrm{target}$，精化沿对齐链传递且等价于纤维对齐：
   $$
   \mathrm{Refines}(\mathrm{reportB}, \mathrm{reportC}) \;\land\; \mathrm{Refines}(\mathrm{target}, \mathrm{reportB}) \implies \mathrm{Refines}(\mathrm{target}, \mathrm{reportC}), \qquad \mathrm{Refines}(\mathrm{target}, \mathrm{report}) \iff \mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target});
   $$
   而在 $\mathrm{Bool} \times \mathrm{Bool}$ 上取 $\mathrm{reportB} = \mathrm{id}$、$\mathrm{reportC} = \mathrm{Prod.fst}$、$\mathrm{scope} = \mathrm{Prod.fst}$、$\mathrm{target} = \mathrm{Prod.snd}$，满足 $\mathrm{Refines}(\mathrm{target}, \mathrm{reportB})$ 且 $\mathrm{Refines}(\mathrm{scope}, \mathrm{reportC})$，但 $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$。
2. **相同字面内容不决定准入的溯源反例定理**（`equal_content_does_not_determine_admission`）：在带有内容与溯源签名标记的布尔报告空间中，存在两份报告 $r_{\mathrm{valid}}, r_{\mathrm{forged}}$，字面内容相同而溯源核验标记相异，使得准入结果严格相反：
   $$
   \mathrm{content}(r_{\mathrm{valid}}) = \mathrm{content}(r_{\mathrm{forged}}) \;\land\; \mathrm{admitted}(r_{\mathrm{valid}}) = \mathrm{true} \;\land\; \mathrm{admitted}(r_{\mathrm{forged}}) = \mathrm{false}.
   $$
3. **追加式传承日志的可回答性单调保持律**（`append_only_answerability_monotone`）：设旧日志读出为 $\mathrm{oldLog} : \mathrm{Concept}(\mathrm{HistoryIndex}, \mathrm{OldLog})$，扩展新日志读出为 $\mathrm{newLog} : \mathrm{Concept}(\mathrm{HistoryIndex}, \mathrm{NewLog})$。若存在投影映射 $\mathrm{projection} : \mathrm{NewLog} \to \mathrm{OldLog}$ 使得 $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$，则对任意目标值域 $\mathrm{TargetValue}$：
   $$
   \mathrm{AnswerableTargets}(\mathrm{oldLog}) \subseteq \mathrm{AnswerableTargets}(\mathrm{newLog}).
   $$

:::

::: {.proof}
第 (1) 款由精化传递律 `refinement_transitive`、非空值域因子分解等价律 `Function.factorsThrough_iff` 以及 $\mathrm{Bool} \times \mathrm{Bool}$ 上点对 $(\mathrm{false}, \mathrm{false})$ 与 $(\mathrm{false}, \mathrm{true})$ 在第一坐标重合而在第二坐标分离直接证得。第 (2) 款显式构造两份布尔报告，令两者内容同为 $\mathrm{true}$，而溯源签名核验位分别为 $\mathrm{true}$ 与 $\mathrm{false}$；在要求签名核验通过的准入规则下，两者准入结果一真一假，直接阻断通过 $\mathrm{content}$ 的因子分解。第 (3) 款对任意属于 $\mathrm{AnswerableTargets}(\mathrm{oldLog})$ 的目标 $T$，提取恢复函数 $f : \mathrm{OldLog} \to \mathrm{TargetValue}$ 使 $T = f \circ \mathrm{oldLog}$；将 $\mathrm{oldLog} = \mathrm{projection} \circ \mathrm{newLog}$ 代入得 $T = (f \circ \mathrm{projection}) \circ \mathrm{newLog}$，故 $T \in \mathrm{AnswerableTargets}(\mathrm{newLog})$。完整证明由 Lean 内核检查。
:::

---

## 5.2.3 无环溯源图正确性、截断—击中韧性对偶与共同溯源阈值坍缩

在解决了纵向单链的对齐与准入之后，我们进入纽曼《信仰赞同论》与圣训学“众传（*tawātur*）”理论的核心：**横向多源见证如何将认知风险控制在有界范围内？什么情况下表面看似声势浩大的“多方印证”会瞬间坍缩为单点脆弱结构？**

这里有三条环环相扣的形式化定律。第一，`source_formula_iff_valid_source_proof` 保证了在有限无环传承规则图（DAG）中，结论节点的递归布尔溯源公式求值为真，当且仅当存在一棵仅使用真实可用源头的有效证明树。第二，`source_cutset_hitting_duality` 建立了传承网络抗污染/抗轶失韧性的精确对偶律：**要彻底摧毁一项教义结论的可证性（构成源截断集），当且仅当被移除或污染的源集合击中了该结论的每一个极小证明见证集**；因此，传承网络的最小破坏代价（证明韧性）精确等于极小证明见证集族的**最小击中集基数（Minimum Hitting Cardinality）**。第三，`threshold_collapse_by_common_provenance` 揭示了文献批评学（如圣经源流批评与圣训伪链辨析）中最深刻的陷阱：如果 $n$ 个见证角色拥有**真正独立的源头**，要同时篡改或捕获全部 $n$ 个分支的读出，至少需要控制全部 $n$ 个源通道（捕获阈值 $= n$）；但若这 $n$ 个看似并立的见证分支在底层**共享同一个单点上游母本（Shared Common Provenance）**，则只需篡改该单一上游通道，全部 $n$ 个分支就会同时沦陷，捕获阈值从 $n$ 瞬间坍缩为 $1$（参见 [@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]）。

::: {.theorem #thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse title="无环溯源公式正确性、源截断—击中集韧性对偶与共同溯源捕获阈值坍缩定理" lean="D5/S3/ConceptDynamics/Provenance/AcyclicSourceFormulaCorrectness.source_formula_iff_valid_source_proof D5/S3/ConceptDynamics/Provenance/SourceCutsetHittingDuality.source_cutset_hitting_duality D5/S3/ConceptDynamics/InstitutionalCapture/ThresholdCollapseByCommonProvenance.threshold_collapse_by_common_provenance"}
在 [@def-rel-ch05-s02-testimony-dag-provenance-and-capture] 的无环传承图与多源印证模型中，以下三条结构定理成立：

1. **有限无环传承图的递归溯源公式与有效源证明等价律**（`source_formula_iff_valid_source_proof`）：在任意有限无环规则图中，对给定的可用源节点集合 $\mathrm{AvailableSources}$ 与任意结论节点 $c$，递归溯源公式在 $\mathrm{AvailableSources}$ 下成立，当且仅当存在仅使用 $\mathrm{AvailableSources}$ 中源标签的有效推导树：
   $$
   \mathrm{evalSourceFormula}(\mathrm{AvailableSources},\, c) \iff \mathrm{ValidSourceProof}(\mathrm{AvailableSources},\, c).
   $$
2. **源截断集与极小证明集击中对偶及证明韧性等式**（`source_cutset_hitting_duality`）：对有限源集 $S$ 上的任意单调可证性谓词 $\mathrm{Provable}$，移除源子集 $K \subseteq S$ 破坏可证性，当且仅当 $K$ 与每一个极小证明见证集均有非空交集，且最小源截断集基数等于最小击中集基数：
   $$
   \mathrm{IsSourceCutset}(\mathrm{Provable}, K) \iff \mathrm{IsHittingSet}\bigl(\mathrm{MinimalProvingSets}(\mathrm{Provable}),\, K\bigr), \qquad \mathrm{proofResilience}(\mathrm{Provable}) = \mathrm{minHittingCard}(\mathrm{Provable}).
   $$
3. **独立多源印证与共同溯源下的捕获阈值坍缩定理**（`threshold_collapse_by_common_provenance`）：对任意见证分支数 $n > 0$，独立溯源架构 $\mathcal{D}_{\mathrm{ind}}(n)$ 与共同溯源架构 $\mathcal{D}_{\mathrm{shared}}(n)$ 的制度捕获阈值分别为：
   $$
   \mathrm{captureNumber}\bigl(\mathcal{D}_{\mathrm{ind}}(n)\bigr) = n, \qquad \mathrm{captureNumber}\bigl(\mathcal{D}_{\mathrm{shared}}(n)\bigr) = 1.
   $$

:::

::: {.proof}
第 (1) 款沿有限无环规则图的拓扑深度作良基归纳：源叶节点处公式求值直接对应源标签属于 $\mathrm{AvailableSources}$；内部结论节点处，析取分支对应存在一条适用规则使其全体前提的归纳假设均成立，从而双向构造或拆解有效源证明树。第 (2) 款由有限偏序集极小元性质证明：若剩余集 $S \setminus K$ 仍可证，则必包含某个极小证明见证集 $M \subseteq S \setminus K$，等价于 $K \cap M = \emptyset$；两边取否定即得“$K$ 为截断集 $\iff \forall M,\, K \cap M \neq \emptyset$”，进而在有限集基数最小值上导出证明韧性等于最小击中基数。第 (3) 款对独立架构 $\mathcal{D}_{\mathrm{ind}}(n)$ 利用第 $i$ 分支仅依赖第 $i$ 独立源坐标的性质，证明任何少于 $n$ 个源的子集必漏掉至少一个分支，故捕获数为 $n$；而在共同溯源架构 $\mathcal{D}_{\mathrm{shared}}(n)$ 中，全部 $n$ 个分支均通过唯一的共同上游通道因子分解，故单点源集即捕获全部分支，捕获数为 $1$。完整证明由 Lean 内核检查。
:::

---

## 5.2.4 传述人历史声誉充分性与受托职责违规的审计日志可强制性

在具体的历史运作中，宗教共同体如何甄别某位传述人（*rāwī*）或受托教职人员是否值得信赖，又如何通过制度审计日志（Audit Log）执行受托职责违规（Duty Violation）的问责？

在圣训学的人物评鉴学（*ʿilm al-rijāl* / *al-jarḥ wa-l-taʿdīl*，贬损与公正评定）与教会牧职监督中，共同体根据传述人既往言行档案 $\mathrm{history}(x)$ 计算出声誉等级 $\mathrm{reputation}(x) = \mathrm{score}(\mathrm{history}(x))$，并依据制度审计日志 $\mathrm{auditLog}(e)$ 裁定某事件 $e \in E$ 是否构成背信违规 $\mathrm{violation}(e) \in \mathrm{Bool}$。下面的定理将这两项制度实践浓缩为两条等价判据：声誉评分足以无损预测真实可信度，当且仅当规范可信度读出精化于声誉评分；审计日志足以精确执行布尔违规分类，当且仅当审计日志对违规目标是充分的——一旦存在两个真实违规状态相反（一者守信、一者隐秘背信）却在审计日志中留下完全相同记录的事件，**任何仅依赖该审计日志的裁判器都必然在至少一个事件上误判**（参见 [@thm-rel-ch05-s02-reputation-and-audit-enforceability]）。

日志不足以精确裁判时，共同体还有一条退路：从实际传述场合的分布中独立抽取全新的检核点，逐一比对传述内容与应有内容。形式化定理 `fresh_independent_checkpoint_deployment_guarantee`（**`LEAN ✓`**）给出这种抽检的风险界：若一位传述人在抽检之前已经固定其传述方式，而其传述在部署分布下偏离应有内容的概率至少为 $\varepsilon$，则他通过 $m$ 个独立检核点的概率恰为“单次通过概率”的 $m$ 次幂，并且不超过 $e^{-\varepsilon m}$。这一界只覆盖检核点独立同分布、且受检方不能根据检核点调整说法的情形（`MODEL`）；对能够预知或适应抽检的受检方，它不提供保证。

::: {.theorem #thm-rel-ch05-s02-reputation-and-audit-enforceability title="传述人历史声誉充分性判据、受托职责违规的审计日志可强制性与独立新鲜抽检风险界定理" lean="D5/S3/ConceptDynamics/Trust/ReputationSufficiencyCriterion.reputation_sufficiency_criterion D5/S3/ConceptDynamics/Rights/ViolationEnforceabilityCriterion.violation_enforceability_criterion D5/S3/ConceptDynamics/Interpretation/FreshIndependentCheckpointGuarantee.fresh_independent_checkpoint_deployment_guarantee"}
在 [@def-rel-ch05-s02-testimony-dag-provenance-and-capture] 的声誉评鉴与受托审计模型中，以下充要判据、碰撞阻断性质与独立抽检风险界成立：

1. **历史声誉对真实可信度的预测充分性判据**（`reputation_sufficiency_criterion`）：设历史声誉为 $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history} : X \to \mathrm{Score}$，真实可信度为 $\mathrm{trustworthiness} : X \to \mathrm{Trustworthiness}$。则存在声誉预测器逐点恢复每个状态的真实可信度，当且仅当规范目标读出精化于声誉：
   $$
   \Bigl(\exists \mathrm{predictor},\; \forall x \in X,\; \bigl(\mathrm{predictor}(\mathrm{reputation}(x))\bigr).1 = \mathrm{trustworthiness}(x)\Bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}),\, \mathrm{reputation}\bigr).
   $$
   若存在状态对 $x, y \in X$ 使得 $\mathrm{reputation}(x) = \mathrm{reputation}(y)$ 而 $\mathrm{trustworthiness}(x) \neq \mathrm{trustworthiness}(y)$，则 $\mathrm{Setoid.ker}(\mathrm{reputation}) \neq \mathrm{Setoid.ker}(\mathrm{trustworthiness})$。
2. **受托职责违规的审计日志可强制性充要判据**（`violation_enforceability_criterion`，前半部分）：在非空事件空间 $E$ 上，设审计日志为 $\mathrm{auditLog} : E \to L$，布尔违规目标为 $\mathrm{violation} : E \to \mathrm{Bool}$。则存在仅基于日志的违规分类器精确判定每个事件，当且仅当规范违规读出精化于审计日志：
   $$
   \bigl(\exists \mathrm{classifier} : L \to \mathrm{Bool},\; \mathrm{violation} = \mathrm{classifier} \circ \mathrm{auditLog}\bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{violation}),\, \mathrm{auditLog}\bigr).
   $$
3. **同日志异违规碰撞下的分类器必错律**（`violation_enforceability_criterion`，后半部分）：若存在事件对 $e_1, e_2 \in E$ 满足 $\mathrm{auditLog}(e_1) = \mathrm{auditLog}(e_2)$ 且 $\mathrm{violation}(e_1) \neq \mathrm{violation}(e_2)$，则对**任意**日志分类器 $\mathrm{classifier} : L \to \mathrm{Bool}$，必有 $\mathrm{classifier}(\mathrm{auditLog}(e_1)) \neq \mathrm{violation}(e_1)$ 或 $\mathrm{classifier}(\mathrm{auditLog}(e_2)) \neq \mathrm{violation}(e_2)$。
4. **独立新鲜检核点的部署风险界**（`fresh_independent_checkpoint_deployment_guarantee`）：设输入类型 $\mathrm{Input}$ 可数且单点集可测，$D$ 为 $\mathrm{Input}$ 上的概率质量函数（部署分布），$\mathrm{implementation}, \mathrm{expected} : \mathrm{Input} \to \mathrm{Output}$，$m \in \mathbb{N}$，$0 \le \varepsilon \le 1$，且 $\varepsilon \le D(\{u \mid \mathrm{implementation}(u) \neq \mathrm{expected}(u)\})$。在 $m$ 个检核点的乘积律 $D^{\otimes m}$ 下，记全部通过事件为 $\mathrm{allPass} = \{s : \mathrm{Fin}\,m \to \mathrm{Input} \mid \forall i,\ \mathrm{implementation}(s_i) = \mathrm{expected}(s_i)\}$，则
   $$
   D^{\otimes m}(\mathrm{allPass}) = D\bigl(\{u \mid \mathrm{implementation}(u) = \mathrm{expected}(u)\}\bigr)^m \ \land\ D^{\otimes m}(\mathrm{allPass}) \le e^{-\varepsilon m}.
   $$

:::

::: {.proof}
第 (1) 款利用值域子类型 $\mathrm{TargetImage}(\mathrm{trustworthiness})$ 的外延性 `Subtype.ext`，将逐点恢复等式等价转化为规范目标读出的因子分解式，并在碰撞对 $(x,y)$ 上证明等价核分离。第 (2) 款在非空事件类型 $E$ 上将全值域布尔因子分解 $\mathrm{violation} = \mathrm{classifier} \circ \mathrm{auditLog}$ 与规范目标读出精化双向互推。第 (3) 款对任意分类器 $\mathrm{classifier}$，由于 $\mathrm{auditLog}(e_1) = \mathrm{auditLog}(e_2)$，分类器在两点上的输出必相等 $\mathrm{classifier}(\mathrm{auditLog}(e_1)) = \mathrm{classifier}(\mathrm{auditLog}(e_2))$，而真实违规值 $\mathrm{violation}(e_1) \neq \mathrm{violation}(e_2)$ 互异，故同一个布尔输出绝不可能同时等于两个不同的布尔真值，必在至少一点处失准。第 (4) 款中，全部通过事件是乘积测度下的矩形 $\prod_{i} \{u \mid \mathrm{implementation}(u) = \mathrm{expected}(u)\}$，由 `Measure.pi_pi` 其概率等于单次通过质量的 $m$ 次幂；通过集是失败集的补集，故单次通过质量不超过 $1 - \varepsilon$，再由仓库定理 `independent_sampling_exponential_bound` 给出的 $(1-\varepsilon)^m \le e^{-\varepsilon m}$ 即得指数界。完整证明由 Lean 内核检查。
:::

---

## 5.2.5 三源见证图的击中韧性与共同母本阈值坍缩手算算例

我们通过一个 $n = 3$ 见证通道的显式有限手算算例，对比“独立多源众传（*mutawātir* / 纽曼收敛钢索）”与“共享单一伪托母本的伪多源分流”在最小击中截断韧性与捕获阈值上的定量差异（参见 [@ex-rel-ch05-s02-four-witness-dag-and-common-source-collapse]）。

::: {.example #ex-rel-ch05-s02-four-witness-dag-and-common-source-collapse title="三路见证传承图的截断—击中韧性对偶与共同母本阈值坍缩手算算例"}
设某项核心教义结论 $c$ 在历史上传承于三个地区性见证角色（如三大教区、三支圣训传述系或三处律藏诵本）$R_1, R_2, R_3$。只要至少有一个见证分支保持有效源证明，共同体即可确认结论 $c$。我们对比两种底层的无环溯源图结构 $\mathcal{G}_{\mathrm{ind}}$ 与 $\mathcal{G}_{\mathrm{shared}}$：

1. **架构 A（三源独立传承 $\mathcal{G}_{\mathrm{ind}}$，对应众传 *tawātur* 与纽曼独立证据链）**：设初级亲证源集合为 $S = \{s_1, s_2, s_3\}$，每个见证角色 $R_i$ 各自独立溯源至 $s_i$（推导规则为 $s_i \to R_i \to c$）。此时结论 $c$ 的递归布尔溯源公式为 $\mathrm{sourceFormula}_{\mathrm{ind}}(c) = s_1 \lor s_2 \lor s_3$，极小证明见证集族为三个单点集 $\mathcal{M}_{\mathrm{ind}} = \{\{s_1\}, \{s_2\}, \{s_3\}\}$。按 [@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]（第 (2)–(3) 款），任何源截断集 $K \subseteq S$ 必须同时击中 $\{s_1\}$、$\{s_2\}$ 与 $\{s_3\}$，因此唯一的最小击中截断集为全集 $K^* = \{s_1, s_2, s_3\}$：
   $$
   \mathrm{proofResilience}(\mathcal{G}_{\mathrm{ind}}) = \mathrm{minHittingCard}(\mathcal{M}_{\mathrm{ind}}) = |\{s_1, s_2, s_3\}| = 3, \qquad \mathrm{captureNumber}(\mathcal{G}_{\mathrm{ind}}) = 3.
   $$
   即便其中两条传承线因战乱轶失或遭篡改（$|K| = 2$），剩余一条独立源头仍能支撑结论。
2. **架构 B（共享单一上游母本的伪三路传承 $\mathcal{G}_{\mathrm{shared}}$，对应共同溯源分流）**：表面上仍有三个地区的见证角色 $R_1, R_2, R_3$，且三者字面内容完全一致（$\mathrm{content}(R_1)=\mathrm{content}(R_2)=\mathrm{content}(R_3)=1$）；但文献溯源显示，$R_1, R_2, R_3$ 全部抄自同一个中间孤本编纂者 $s_0$（推导规则为 $s_0 \to R_i \to c$，$i=1,2,3$）。此时唯一的极小证明见证集退化为 $\{s_0\}$，证明韧性与捕获阈值坍缩为 $1$。
3. **同内容异溯源准入核验**：若另有第 4 份抄本 $R_{\mathrm{forged}}$，其字面经文与正统抄本 $R_1$ 完全相同（$\mathrm{content} = 1$），但无法连接至任何有效源节点（溯源签名位 $\mathrm{sig} = 0$），按 [@thm-rel-ch05-s02-typed-trust-and-provenance-admission]（第 (2) 款），准入规则给出 $\mathrm{admitted}(R_1) = 1 \neq 0 = \mathrm{admitted}(R_{\mathrm{forged}})$。

两种传承图架构的各项风险指标汇总如下表：

| 传承图架构 | 表面见证角色数 $n$ | 递归溯源公式 $\mathrm{sourceFormula}(c)$ | 极小证明见证集族 $\mathcal{M}$ | 最小击中截断集 $K^*$ | 证明韧性 / 捕获阈值 | 认知风险审计诊断（MODEL） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **架构 A：$\mathcal{G}_{\mathrm{ind}}$** | $3$（$R_1, R_2, R_3$） | $s_1 \lor s_2 \lor s_3$ | $\{\{s_1\}, \{s_2\}, \{s_3\}\}$ | $\{s_1, s_2, s_3\}$ | **$3$** | **真多源收敛**：需同时破坏 3 个独立源头才失效 |
| **架构 B：$\mathcal{G}_{\mathrm{shared}}$** | $3$（$R_1, R_2, R_3$） | $s_0 \lor s_0 \lor s_0 \equiv s_0$ | $\{\{s_0\}\}$ | $\{s_0\}$ | **$1$** | **共同溯源阈值坍缩**：单点母本 $s_0$ 失真即三路全毁 |

:::

::: {.remark #rem-rel-ch05-s02-augustine-newman-isnad-paradosis title="文献考据与模型边界：奥古斯丁《论信之有益》、纽曼《信仰赞同论》、圣训传述链（Isnād）与佛典结集"}
本节对见证传承链与受托信靠的形式化建模，连接了东西方四大经典神学与文献学传统，并严守数学模型的边界：

1. **奥古斯丁《论信之有益》（*De utilitate credendi*）与受托信靠（*Fides*）**：奥古斯丁在《论信之有益》（尤其是第 10–12 章）与《论看不见的事物之信》（*De fide rerum quae non videntur*）中指出，见证信靠并非理性的反面，而是有限认知主体进入超越真理的必要阶梯。[@thm-rel-ch05-s02-typed-trust-and-provenance-admission]（第 (1) 款）将这种“不失救度目标的合理信靠”刻画为满足界面纤维对齐（`InterfacesAlign`）的带类型精化复合。
2. **纽曼《信仰赞同论》（*Grammar of Assent*）与多源收敛风险有界性**：约翰·亨利·纽曼在《信仰赞同论》（1870，第 8–9 章）中提出，宗教与历史层面的“实在赞同（Real Assent）”并非依赖单一形式三段论，而是依靠多条独立或然证据链的收敛（如多股钢丝绞合成钢缆）。[@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]（第 (2)–(3) 款）从组合数学上证明了这一钢缆效应成立的精确前提：各股见证链必须拥有互不重合的极小证明源集（此时最小击中韧性 $= n$），一旦各股见证在底层共享单一瓶颈源头，抗捕获阈值便会坍缩至 $1$。
3. **圣训传述链（*Isnād*）、使徒传承（*Paradosis*）与佛典“如是我闻”**：伊斯兰圣训学家（如巴格达迪 al-Khaṭīb al-Baghdādī 与伊本·哈杰尔 Ibn Ḥajar al-ʿAsqalānī）对“众传（*mutawātir*）”与“单传（*āḥād*）”的拓扑区分、对传述人道德与记忆声誉（*ʿadāla* 与 *ḍabṭ*）的评鉴，以及佛教结集对亲闻源头与僧团共审的双重核验，分别对应于本节的 `source_cutset_hitting_duality`、`equal_content_does_not_determine_admission` 与 `reputation_sufficiency_criterion`。在 Lean 4 内核中，上述定理均为关于有限有向无环图、单调集族击中集、概念精化商核与布尔分类器的纯数学定理；将其映射于各宗教传统的经典传承学，属于显式声明的形式比较宗教学模型（**MODEL**）。

:::

至此，第五章完整建立起了盟约自约束精化与多源见证信任复合的双重支柱。然而，当持守盟约与信靠见证的共同体在历史中遭遇无辜苦难与不可逆丧失时，神义论与末世复原论如何回应？这正是下一章所要展开的核心主题。
