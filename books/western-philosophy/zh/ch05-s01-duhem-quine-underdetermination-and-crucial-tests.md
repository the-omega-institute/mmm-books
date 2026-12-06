# 5.1 迪昂—蒯因非充分决定论、观察等价核与关键实验判据

在[第五章导论](ch05-philosophy-of-science-and-experiment.md)中，我们提出了科学实验方法论的第一对核心张力：弗朗西斯·培根（Francis Bacon）与罗伯特·胡克（Robert Hooke）所寄予厚望的“关键实验”（*experimentum crucis*），如何在皮埃尔·迪昂（Pierre Duhem）与威拉德·蒯因（W. V. O. Quine）的整体论非充分决定论（holistic underdetermination）面前保持逻辑严谨性？本节将这一持续三百余年的科学哲学争论转化为商空间下降、证据相对成对覆盖与有限协议信道容量的严格定理体系。

## 5.1.1 培根指路碑与迪昂—蒯因辅助假说捆绑

1620 年，培根在《新工具》（*Novum Organum*，第二卷第 36 条）中提出了“指路碑实例”（*instantiae crucis*）：当理智在两条或数条同样貌似合理的自然解释之间徘徊时，实验者应当像在分岔路口设立路标一样，设计一项使不同假说必然给出相反可观察预测的实验。胡克在《显微图谱》（*Micrographia*, 1665）中将其凝练为“关键实验”（*experimentum crucis*），牛顿则在 1672 年的《关于光和色的新理论》中以此命名其双棱镜色散实验，试图一举裁决光的微粒说与介质波动修正说。

然而，迪昂在《物理学理论的目的与结构》（*La théorie physique: son objet, sa structure*, 1906）中洞察到：物理学实验从不孤立地检验单一的核心假说 $h \in H$，而是同时检验由核心假说与仪器校准、初始边界条件、背景干扰屏蔽等组成的**辅助假说簇** $a \in A$。当实验结果与预期不符时，演绎逻辑只能告诉我们捆绑状态 $x = (h, a) \in X \subseteq H \times A$ 中至少有一个环节为假，却无法单独指认罪魁祸首。1951 年，蒯因在《经验论的两个教条》（"Two Dogmas of Empiricism"）中将这一命题推广为认识论整体论：我们的信念之网只在边缘处同经验裁判法庭相接触，任何单一核心命题在逻辑上都可以通过调整网络内部的其他辅助赋值来免遭证伪。

在形式化框架中，我们将每一个完整的“核心理论 + 辅助假说捆绑”表示为模型空间 $X$ 中的一个状态 $x \in X$，将所有获准实验协议构成的观测读出族记为 $\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$，并将研究者真正关心的核心理论判断表示为科学目标映射 $\mathrm{target} : X \to Y$（例如自然投影 $\mathrm{target}(h, a) = h$）。由此，迪昂与培根的分歧获得了精确的代数刻画：

- **迪昂—蒯因非充分决定论见证**：若存在两个完整状态 $x_1 = (h_1, a_1)$ 与 $x_2 = (h_2, a_2)$，它们的核心理论结论相反（$\mathrm{target}(x_1) \neq \mathrm{target}(x_2)$），但由于辅助假说 $a_1$ 与 $a_2$ 的补偿效应，它们在当前所有允许的实验协议下产生完全一致的经验读出（$\forall u \in S,\ \mathrm{experiment}(u, x_1) = \mathrm{experiment}(u, x_2)$），则 $(x_1, x_2)$ 同属同一个**观察等价核（observational equivalence kernel）**纤维，目标性质在商空间上无法良定义下降；
- **培根关键实验套件的恢复**：反之，科学客观性并不要求实验把每一个无关的辅助坐标 $a \in A$ 都完全测准（即无需 $\mathrm{jointReadout}$ 在 $X$ 上成为绝对单射）！只要联合实验等价核被完全包含于目标等价核之内（$\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$），即任何具有不同目标值 $h_1 \neq h_2$ 的辅助捆绑对 $(x_1, x_2)$ 都被套件中的至少一项实验切开，核心科学目标就是严格可识别的。

::: {.definition #def-wp-ch05-s01-observational-kernel-and-evidence-cover title="观察等价核、基线相对成对覆盖与有限协议输出容量"}
设 $X$ 为非空候选模型或“理论—辅助假说”捆绑状态空间，$\mathrm{target} : X \to Y$ 为科学目标查询映射。

1. **协议观察等价核与经验商空间**：给定允许的实验协议族 $\mathrm{experiment} : (u : S) \to X \to \mathrm{Response}(u)$，其联合读出定义为 $\mathrm{jointReadout}(\mathrm{experiment})(x) := \lambda u.\,\mathrm{experiment}(u, x)$。两个模型状态 $x, y \in X$ 称为**观察等价的（observationally equivalent）**，若 $(x, y) \in \mathrm{jointKernel}(\mathrm{experiment})$，即对一切协议 $u \in S$ 均有 $\mathrm{experiment}(u, x) = \mathrm{experiment}(u, y)$。记模型空间对观察等价关系作出的商集为 $X / \mathrm{jointKernel}(\mathrm{experiment})$。
2. **证据相对未决分歧对与关键实验覆盖**：给定已有基线证据读出 $\mathrm{baseline} : X \to B$ 以及候选实验集 $\mathrm{selected} : \mathrm{Finset}\,E$（其中每项实验 $e \in E$ 给出读出 $\mathrm{readout}(e) : X \to O_e$），称有序对 $(x, y) \in X \times X$ 为**基线相对未决目标分歧对**，若：

   $$
   \mathrm{baseline}(x) = \mathrm{baseline}(y) \land \mathrm{target}(x) \neq \mathrm{target}(y).
   $$

   称有限实验子集 $\mathrm{selected}$ 构成相对于 $\mathrm{baseline}$ 的**证据相对关键覆盖（evidence-relative crucial cover）**，若对每个满足上式的有序对 $(x, y)$，均存在 $e \in \mathrm{selected}$ 使得 $\mathrm{readout}(e, x) \neq \mathrm{readout}(e, y)$。
3. **有限协议族的实现输出容量**：当状态空间 $X$ 与协议指标集 $\mathrm{Protocol}$ 均为有限非空类型时，记状态总数为 $\mathrm{stateCount} := |X|$，单个协议 $p \in \mathrm{Protocol}$ 的已实现输出基数为 $\mathrm{outputCount}(p) := |\mathrm{range}(\mathrm{readout}(p))|$，联合输出容量上界定义为乘积 $\prod_{p \in \mathrm{Protocol}} \mathrm{outputCount}(p)$。
:::

::: {.theorem #thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability title="经验商下降、实验可识别性三等价与同边缘泛化符号反转定理" lean="D5/S3/ConceptDynamics/EmpiricalIdentifiability.empirical_identifiability D5/S3/ConceptDynamics/Experiment/ExperimentIdentifiability.identifiable_tfae D5/S3/ConceptDynamics/DefinitionEscapeLaws/ScientificGainGeneralizationReversal.scientific_gain_generalization_sign_reversal"}
关于理论性质的经验商空间下降、实验可识别性以及相同边缘证据下的预测泛化分歧，以下三项结论成立：

1. **经验商空间唯一良定义下降判据（`empirical_identifiability`）**：模型性质或目标映射 $\mathrm{target} : X \to Y$ 能够唯一地通过经验观察等价商空间 $X / \mathrm{jointKernel}(\mathrm{experiment})$ 下降为商映射 $\widetilde{\mathrm{target}}$，当且仅当 $\mathrm{target}$ 在每一个观察等价类上保持恒定。只要存在一对观察等价但目标值相异的迪昂—蒯因见证状态 $x_1 \sim_{\mathrm{obs}} x_2$ 且 $\mathrm{target}(x_1) \neq \mathrm{target}(x_2)$，就不存在任何从经验商空间恢复该目标性质的函数。
2. **实验可识别性三等价定理（`identifiable_tfae`）**：在非空状态空间 $X$ 上，以下三个条件彼此等价：

   - （因子分解）存在后处理重构函数 $\mathrm{factor} : (\forall u : S,\ \mathrm{Response}(u)) \to Y$，使得 $\mathrm{target} = \mathrm{factor} \circ \mathrm{jointReadout}(\mathrm{experiment})$；
   - （等价核包含）联合实验等价核包含于目标等价核之内：$\mathrm{jointKernel}(\mathrm{experiment}) \subseteq \mathrm{targetKernel}(\mathrm{target})$；
   - （无分歧碰撞）对任意 $x, y \in X$，若 $\forall u \in S,\ \mathrm{experiment}(u, x) = \mathrm{experiment}(u, y)$，则必有 $\mathrm{target}(x) = \mathrm{target}(y)$。

3. **相同观测边缘下的科学增益泛化符号反转（`scientific_gain_generalization_sign_reversal`）**：存在两个有限联合概率律 $P, Q : \mathrm{Unit} \times \mathrm{Bool} \to \mathbb{R}$、历史观测轨迹 $h^\star$ 与两个候选行动 $a, b \in \mathrm{Bool}$，使得 $P$ 与 $Q$ 在所有观测历史上具有完全相同的边缘分布（$\forall h,\ \mathrm{marginal}(P, h) = \mathrm{marginal}(Q, h) > 0$），且承诺行动 $a$ 在已观测记录 $z^\star$ 上相对于基线行动 $b$ 取得严格的正向科学增益（$\mathrm{ScientificGain}$）；然而在未来的条件期望损失差上，$P$ 与 $Q$ 给出完全相反的符号：

   $$
   \Delta\mathcal{L}_P(h^\star; a, b) < 0 < \Delta\mathcal{L}_Q(h^\star; a, b).
   $$
:::

::: {.proof}
第 1 项利用商集 `Quotient.lift` 的泛性质：函数在商集上良定义且唯一，当且仅当等价关系包含于该函数的核关系；反向由碰撞对 $x_1 \sim_{\mathrm{obs}} x_2$ 导出矛盾。第 2 项中，（i）$\Rightarrow$（ii）由函数复合保持相等直接得出；（ii）$\Leftrightarrow$（iii）为集合包含与逐点蕴含的改写；（iii）$\Rightarrow$（i）通过在 $\mathrm{jointReadout}$ 的像集上选取原像并在像集外利用 $X$ 非空取定常值完成构造。第 3 项通过显式构造在历史边缘上一致、但在未观测未来布尔分支上赋予相反条件权重的两个有限联合分布 $P, Q$，直接核验过去增益与未来条件期望损失差符号反转。完整证明由 Lean 4 内核检验。
:::

## 5.1.2 证据相对关键实验判据、信息容量下界与因果阶梯非充分决定性

在真实科研实践中，科学家并非从零开始设计关键实验，而是在大量既有背景观测（基线证据 $\mathrm{baseline}$）的基础上，挑选有限个新增实验 $\mathrm{selected}$ 来攻克悬而未决的理论分歧。同时，信息论与组合学对关键实验套件施加了刚性的物理约束：如果候选模型空间共有 $|X| = N$ 个必须逐一区分的状态，而每项实验最多只能产生 $b$ 种离散结果（例如布尔成败测试 $b = 2$），那么无论实验设计多么精妙，实验总次数都不可能低于对数容量下界 $\lceil \log_b N \rceil$。

更进一步，当我们将迪昂—蒯因非充分决定论置于珀尔（Judea Pearl）的“观察—干预—反事实”三层因果阶梯（参见[第 4.2 节](ch04-s02-woodward-interventions-and-counterfactual-invariance.md)）中考察时，会发现一种**结构性、不可通过单世界实验消除的非充分决定论**：在确定性布尔结构因果模型中，即便实验者做遍了所有可能的单世界 `do`-干预实验，完全测准了每一个干预边缘分布，个体层面的完整反事实联合表（例如同一个体在“服药则康复”与“不服药亦康复”之间的跨世界耦合）依然无法由全部单世界干预边缘唯一决定！

::: {.theorem #thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity title="证据相对关键实验覆盖判据与有限协议辨识容量下界定理" lean="D5/S3/ConceptDynamics/ExperimentDesign/EvidenceRelativeExperimentCoverCriterion.evidence_relative_experiment_cover_criterion D5/S3/ConceptDynamics/ExperimentBoundary/FiniteIdentificationOutputCapacity.finite_identification_output_capacity"}
设 $X$ 为状态空间，$\mathrm{baseline} : X \to B$ 为基线证据，$\mathrm{target} : X \to Y$ 为目标查询，$\mathrm{selected} : \mathrm{Finset}\,E$ 为所选有限实验族。以下两项定量与定性准则成立：

1. **证据相对关键实验覆盖充要条件（`evidence_relative_experiment_cover_criterion`）**：目标映射 $\mathrm{target}$ 在“基线证据 + 所选有限实验族联合读出”的每一个联合纤维上保持恒定（即 $(\mathrm{baseline}(x), \mathrm{joint}_{\mathrm{selected}}(x)) = (\mathrm{baseline}(y), \mathrm{joint}_{\mathrm{selected}}(y)) \implies \mathrm{target}(x) = \mathrm{target}(y)$），当且仅当 $\mathrm{selected}$ 构成证据相对关键覆盖：

   $$
   \forall x, y \in X,\ \big(\mathrm{baseline}(x) = \mathrm{baseline}(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\big) \implies \exists e \in \mathrm{selected},\ \mathrm{readout}(e, x) \neq \mathrm{readout}(e, y).
   $$

2. **有限实验族辨识容量与最小协议数下界（`finite_identification_output_capacity`）**：设 $X$ 为有限非空状态空间，$\mathrm{Protocol}$ 为有限协议指标集。若协议族联合读出 $\mathrm{jointReadout}(\mathrm{readout})$ 在 $X$ 上是单射（即完全区分所有状态），则：

   $$
   |X| \le \prod_{p \in \mathrm{Protocol}} \mathrm{outputCount}(p), \qquad \log_2 |X| \le \sum_{p \in \mathrm{Protocol}} \log_2\big(\mathrm{outputCount}(p)\big),
   $$

   且若每项协议的实现输出数均不超过整数上界 $b > 1$（即 $\forall p,\ \mathrm{outputCount}(p) \le b$），则协议总数满足紧下界：

   $$
   \left\lceil \log_b |X| \right\rceil \le |\mathrm{Protocol}|.
   $$
:::

::: {.proof}
第 1 项通过将联合纤维上目标恒定的全称蕴含式关于 $\mathrm{target}(x) = \mathrm{target}(y)$ 取逆否命题，并利用有限集 $\mathrm{selected}$ 上函数相等否定等价于存在某坐标不等直接导出。第 2 项中，联合读出将 $X$ 单射映入各协议已实现像集之笛卡尔积 $\prod_{p \in \mathrm{Protocol}} \mathrm{range}(\mathrm{readout}(p))$，由有限集单射基数不等式得 $|X| \le \prod_p \mathrm{outputCount}(p)$；两边取以 $2$ 或 $b$ 为底的对数并利用 $\mathrm{outputCount}(p) \le b$ 推出 $|X| \le b^{|\mathrm{Protocol}|}$，取上取整即得 $\lceil \log_b |X| \rceil \le |\mathrm{Protocol}|$。完整证明由 Lean 4 内核检验。
:::

以上判据默认每项实验的读出没有误差。真实的统计检验会以显著性水平 $\alpha$ 犯第一类错误，即把并无差异的两个捆绑假说判为“已被区分”。如果研究者逐一查看 $k$ 个这样的检验，只要其中一个“显著”就宣告关键实验成功，波普尔意义上的检验严厉性就会随 $k$ 增大而流失。下面的定理给出这种流失的精确形式。

::: {.theorem #thm-wp-ch05-s01-multiple-testing-false-positive-inflation title="多重检验下至少一次假阳性的概率定理" lean="D5/S3/ConceptDynamics/Experiment/MultipleTestingFalsePositive.at_least_one_false_positive"}
设 $\mu$ 为概率测度，$k \in \mathbb{N}$，$0 \le \alpha \le 1$，$F_1, \dots, F_k$ 为可测事件（$F_i$ 表示第 $i$ 个检验给出假阳性），且对每个 $i$ 有 $\mu(F_i) = \alpha$。则：

1. 若 $F_1, \dots, F_k$ 相互独立，则
   - $\mu\big(\bigcap_i F_i^{c}\big) = (1 - \alpha)^k$，且 $\mu\big(\bigcup_i F_i\big) = 1 - (1 - \alpha)^k$；
   - 对一切 $m \le n$，有 $1 - (1 - \alpha)^m \le 1 - (1 - \alpha)^n$；
   - 若 $k \ge 2$ 且 $0 < \alpha < 1$，则 $\alpha < \mu\big(\bigcup_i F_i\big)$。
2. 无论是否独立，都有 $\mu\big(\bigcup_i F_i\big) \le k\alpha$。
:::

::: {.proof}
第 1 项：事件族独立时其补事件族也独立，全部检验都不出错的概率是各项之积 $(1 - \alpha)^k$，取补即得并事件的概率；由 $0 \le 1 - \alpha \le 1$，$(1 - \alpha)^n$ 关于 $n$ 单调不增，得到单调性；当 $k \ge 2$ 且 $0 < \alpha < 1$ 时 $(1 - \alpha)^k < 1 - \alpha$，即 $1 - (1 - \alpha)^k > \alpha$。第 2 项是测度的次可加性（布尔不等式）。完整证明由 Lean 内核检查。
:::

取 $\alpha = 0.05$（`NUM`）：$k = 14$ 时 $1 - 0.95^{14} \approx 0.512$，也就是说，独立地做 14 个其实毫无差异的检验，至少一个“显著”的概率已经超过一半。第 2 项是邦费罗尼校正（Bonferroni correction）的依据：若每个检验的假阳性率都定为 $\alpha / k$，至少一次假阳性的概率就不超过 $\alpha$，而且不需要独立性假设。对迪昂—蒯因问题而言，这意味着关键实验的判决力不仅取决于实验套件能否切开观察等价核，还取决于为了挑出那一次“成功”尝试了多少次；可重复性危机中所说的“分叉小径花园”（格尔曼与洛肯 Andrew Gelman & Eric Loken, 2013）正是这一定理在科研实践中的表现。

## 5.1.3 珀尔因果阶梯与跨世界反事实的深层非充分决定性

当非充分决定论从经验观测协议延伸到因果推理时，皮埃尔·迪昂关于“实验读出无法单凭自身锁定深层结构”的洞见在朱迪亚·珀尔（Judea Pearl）的因果阶梯上得到了最严格的印证。在确定性布尔结构因果模型中，存在三个逐层精细的等价核：

- **第一层（被动观测核）**：在固定事实处理（例如 $\mathrm{treatment} = \mathrm{false}$）下的被动观察结果计数；
- **第二层（主动干预核）**：对治疗变量施加单世界外科手术式干预 $do(T = 0)$ 与 $do(T = 1)$ 所得的干预响应表；
- **第三层（跨世界反事实核）**：每个个体在两种潜在处理下的联合反事实配对 $(Y_0(u), Y_1(u))$。

定理 [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability] 证明了这三层结构之间存在不可逆的单向蕴含链，且哪怕实验者穷尽了第二层的全部单世界干预边缘分布，第三层的完整布尔反事实表依然处于严格的非充分决定状态。

::: {.theorem #thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability title="因果阶梯严格蕴含链与反事实表对单世界干预的不可识别性定理" lean="D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.boolean_counterfactual_not_identifiable"}
在确定性布尔结构因果模型（SCM）与跨世界反事实耦合空间中，以下三项结论刻画了因果层级间的非充分决定性：

1. **观察—干预—反事实单向蕴含与反向非充分决定（`observation_intervention_counterfactual_chain`）**：在确定性布尔结构因果模型中，个体级反事实联合表相等蕴含 `do`-干预分布表相等，后者又蕴含固定事实处理（$\mathrm{treatment} = \mathrm{false}$）下的被动观察结果计数相等；但上述每一步反向蕴含均不成立，且存在显式反例模型对同时见证“同观察而异干预”与“同干预而异反事实”。
2. **反事实目标在边缘纤维上的可识别性充要判据（`counterfactual_identifiable_iff_constant_on_fiber`）**：对于非空目标值域，定义在跨世界耦合上的反事实目标通过可观测边缘数据映射因子分解，当且仅当任何具有相同边缘数据的两个耦合必定具有相同的反事实目标值。
3. **布尔完整反事实表在全体单世界干预下的不可识别性（`boolean_counterfactual_not_identifiable`）**：在确定性布尔因果模型类中，完整的个体级反事实联合响应表无法通过所有单世界干预边缘分布的联合读出进行因子分解。
:::

::: {.proof}
第 1 项通过计算潜在结果对 $(Y_0, Y_1)$ 的边缘投影验证正向蕴含，并构造混杂模型对与异或/同或耦合模型对推翻两个反向蕴含。第 2 项将定理 [@thm-wp-ch05-s01-empirical-quotient-descent-and-identifiability]（第 (2) 款）实例化于跨世界耦合空间与边缘读出映射。第 3 项构造两个具有完全相同单世界干预边缘（在 $do(T=0)$ 与 $do(T=1)$ 下阳性率均为 $1/2$）、但一个满足单调一致（$Y_1 = Y_0$）而另一个满足严格翻转（$Y_1 = \neg Y_0$）的布尔总体，由第 2 项立即证得不可分解。完整证明由 Lean 4 内核检验。
:::

::: {.example #ex-wp-ch05-s01-four-bundle-duhem-quine-crucial-test-table title="四状态“核心假说 + 辅助假说”捆绑空间的关键实验分离与反事实非充分决定手算"}
考虑光学与力学史上的一个典型四状态迪昂—蒯因模型空间 $X = \{x_1, x_2, x_3, x_4\}$，其中每个状态 $x_k = (h_k, a_k)$ 由核心理论假说 $h \in \{h_{\mathrm{W}}\text{（波动说）}, h_{\mathrm{C}}\text{（微粒说）}\}$ 与辅助介质假说 $a \in \{a_0\text{（标准折射辅设）}, a_1\text{（补偿动量辅设）}\}$ 捆绑而成。科学家的核心目标是识别 $\mathrm{target}(h, a) = h$，或者在更精细的层面上完全识别全部 $|X| = 4$ 个捆绑状态。

给定空气中的基线折射观测 $\mathrm{baseline}$ 以及两项候选布尔实验：$e_1$（傅科水中光速比较实验，测试水中光速是否慢于空气）与 $e_2$（辅助介质应力双折射校准实验），各状态下的布尔读出（以 $1$ 表 $\mathrm{true}$，$0$ 表 $\mathrm{false}$）如下表所示：

| 捆绑状态 $x_k = (h_k, a_k)$ | 核心目标 $\mathrm{target}(x_k)$ | 基线证据 $\mathrm{baseline}(x_k)$ | 实验 $e_1$（光速测试） | 实验 $e_2$（辅设校准） | 联合读出 $(e_1, e_2)$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $x_1 = (h_{\mathrm{W}}, a_0)$ | $h_{\mathrm{W}}$ | $1$ | $1$ | $0$ | $(1, 0)$ |
| $x_2 = (h_{\mathrm{W}}, a_1)$ | $h_{\mathrm{W}}$ | $1$ | $1$ | $1$ | $(1, 1)$ |
| $x_3 = (h_{\mathrm{C}}, a_0)$ | $h_{\mathrm{C}}$ | $1$ | $0$ | $0$ | $(0, 0)$ |
| $x_4 = (h_{\mathrm{C}}, a_1)$ | $h_{\mathrm{C}}$ | $1$ | $1$ | $0$ | $(1, 0)$ |

我们按定理 [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity] 与定理 [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability] 逐步手算：

1. **基线未决目标分歧对**：由于四个状态的基线读出均为 $1$，基线无法区分任何一对状态。核心目标 $\mathrm{target}(x_k) \in \{h_{\mathrm{W}}, h_{\mathrm{C}}\}$ 在 $\{x_1, x_2\}$ 与 $\{x_3, x_4\}$ 之间发生分歧，共产生 $2 \times 2 = 4$ 个无序目标分歧对：$\{x_1, x_3\}$、$\{x_1, x_4\}$、$\{x_2, x_3\}$ 与 $\{x_2, x_4\}$。
2. **为什么单凭实验 $e_1$ 会陷入迪昂—蒯因非充分决定论？**
   在标准辅助假说 $a_0$ 下，$e_1(x_1) = 1 \neq 0 = e_1(x_3)$，$e_1$ 确实像培根与阿拉戈设想的那样切开了波动说 $x_1$ 与标准微粒说 $x_3$。然而，若微粒说支持者采纳补偿辅助假说 $a_1$（状态 $x_4$），使得 $e_1(x_4) = 1 = e_1(x_1)$，则 $\{x_1, x_4\}$ 与 $\{x_2, x_4\}$ 在单独运行 $e_1$ 时仍未分离！此时甚至连加入 $e_2$ 后，$x_1$ 与 $x_4$ 的联合读出依然同为 $(1, 0)$，形成真正的迪昂—蒯因观察等价碰撞对 $(x_1, x_4) \in \mathrm{jointKernel}(\{e_1, e_2\})$。
3. **引入第三项相位干涉实验 $e_3$ 恢复证据相对关键覆盖与容量下界验证**：
   若补充干涉及相位延迟实验 $e_3$，其读出为 $e_3(x_1) = 1, e_3(x_2) = 1, e_3(x_3) = 0, e_3(x_4) = 0$，则 $e_3$ 一次性切开全部四个目标分歧对（尽管它本身不区分辅助假说 $x_1$ 与 $x_2$）。若进一步要求完全识别全部 $|X| = 4$ 个捆绑状态，选用布尔实验对 $\{e_2, e_3\}$ 并令 $e_2(x_4)=1$ 时四个输出为 $(0,1), (1,1), (0,0), (1,0)$，恰好达到定理 [@thm-wp-ch05-s01-evidence-relative-crucial-cover-and-output-capacity]（第 (2) 款）的布尔协议数紧下界：

   $$
   |\mathrm{Protocol}| = 2 \ge \left\lceil \log_2 |X| \right\rceil = \left\lceil \log_2 4 \right\rceil = 2.
   $$

4. **同单世界干预边缘下的反事实非充分决定表**：
   考察两个二元个体总体 $M_{\mathrm{id}}$ 与 $M_{\mathrm{flip}}$（个体背景 $u \in \{0, 1\}$ 各占 $1/2$）：在 $M_{\mathrm{id}}$ 中潜在结果为 $Y_0(u) = u,\ Y_1(u) = u$（治疗对任何个体均无作用）；在 $M_{\mathrm{flip}}$ 中潜在结果为 $Y_0(u) = u,\ Y_1(u) = 1 - u$（治疗使 $u=0$ 康复但使 $u=1$ 恶化）。将其完整的个体级反事实联合表与单世界干预边缘对比如下：

   | 结构因果模型总体 | 个体 $u=0$ 反事实 $(Y_0, Y_1)$ | 个体 $u=1$ 反事实 $(Y_0, Y_1)$ | 干预边缘 $\mathbb{P}(Y_{do(T=0)}=1)$ | 干预边缘 $\mathbb{P}(Y_{do(T=1)}=1)$ | 反事实一致率 $\mathbb{P}(Y_0 = Y_1)$ |
   | :--- | :---: | :---: | :---: | :---: | :---: |
   | 单调无效应总体 $M_{\mathrm{id}}$ | $(0, 0)$ | $(1, 1)$ | $1/2$ | $1/2$ | $1$（$100\%$ 同响应） |
   | 跨界翻转总体 $M_{\mathrm{flip}}$ | $(0, 1)$ | $(1, 0)$ | $1/2$ | $1/2$ | $0$（$100\%$ 异响应） |

   在单世界干预 $do(T=0)$ 与 $do(T=1)$ 下，两个总体的边缘治愈率完全相同，均为 $(1/2, 1/2)$，因此位于同一个单世界干预等价核纤维内：

   $$
   \mathrm{interventionMarginal}(M_{\mathrm{id}}) = \left(\frac{1}{2}, \frac{1}{2}\right) = \mathrm{interventionMarginal}(M_{\mathrm{flip}}),
   $$

   但个体反事实一致率 $\mathbb{P}(Y_0 = Y_1)$ 在 $M_{\mathrm{id}}$ 中为 $1$，在 $M_{\mathrm{flip}}$ 中却为 $0$，直观展现了定理 [@thm-wp-ch05-s01-causal-ladder-underdetermination-and-counterfactual-nonidentifiability]（第 (3) 款）的结构性不可识别性。
:::

::: {.remark #rem-wp-ch05-s01-bacon-duhem-quine-historical-scope title="历史文献坐标与形式化方法论边界"}
本节的形式化结果澄清了科学哲学史上的一个长期误解：迪昂（1906）与蒯因（1951）对“孤立假说关键实验”的批判，并非宣告经验科学的破产，而是揭示了**实验可识别性永远是目标相对与套件联合的**。只要实验套件 $\{e \in \mathrm{selected}\}$ 的分离对覆盖了核心目标 $\mathrm{target}$ 的分歧对（`evidence_relative_experiment_cover_criterion`），即使辅助假说之间仍存在残余的观察等价核，核心科学结论依然在商空间上唯一确定（`empirical_identifiability`）。反之，当两个竞争模型在当前全部观测与单世界干预边缘上严格等价时（如 `scientific_gain_generalization_sign_reversal` 与 `boolean_counterfactual_not_identifiable`），任何越出等价核的目标推断都必须显式引入新的实验通道或结构先验。在下一节（[第 5.2 节](ch05-s02-fisher-sufficiency-and-causal-transportability.md)）中，我们将从“如何区分竞争理论”转向“如何无损压缩实验数据并将其因果结论迁移到外部总体”。
:::
