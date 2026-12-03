# 6.2 霍菲尔德权利对偶、罗尔斯无知之幕置换不变性与佩蒂特共和可争辩性

在[第 6.1 节](ch06-s01-aristotelian-practical-syllogism-and-moral-luck.md)中，我们形式化了个体实践理性、休谟实然—应然分离以及康德控制原则与威廉姆斯道德运气之间的商空间张力。当哲学视野从单个行动者的道德归责扩展至**政治与法律哲学（Political and Legal Philosophy）**时，理性秩序的核心课题转化为三个制度层面的结构性追问：

- 第一，韦斯利·纽科姆·霍菲尔德（Wesley Newcomb Hohfeld, 1919）的**权利相关项与对偶矩阵（jural correlatives and opposites）**，以及罗伯特·诺齐克（Robert Nozick, 1974）的**权利边际约束（side-constraints）**，如何在消极不侵害权（negative right of non-infringement）与积极实现权（positive right of realization）之间划出精确边界？制度执法器何时能仅凭审计日志准确识别侵权？
- 第二，约翰·罗尔斯（John Rawls, 1971）在《正义论》中提出的**原初状态（original position）**与**无知之幕（veil of ignorance）**，如何通过角色置换群 $\mathrm{Equiv.Perm}(I)$ 下的轨道分解、普遍价值核心不变性、合作剩余对称分配以及集体责任均匀归属得到严格代数刻画？
- 第三，菲利普·佩蒂特（Philip Pettit, 1997）的**共和主义非支配自由（freedom as non-domination）**与**民主可争辩性（contestability）**，在面对规则可解释性（explainability）、程序完备性（procedural completeness）以及孔多塞—阿罗（Condorcet–Arrow）多数投票循环与议程操纵时，揭示了怎样的宪制设计铁律？

本节通过三组 Lean 4 内核定理与显式手算矩阵，将这三大政治与法哲学支柱统一到概念动力学的商与群作用框架之中。

## 6.2.1 霍菲尔德权利对偶、消极与积极权利分离及侵权日志可执行性

1919 年，霍菲尔德在《司法推理中应用的基本法律概念》（*Fundamental Legal Conceptions as Applied in Judicial Reasoning*）中指出，法律话语中笼统使用的“权利”（right）一词混淆了四组截然不同的基本规范关系，它们通过**关联项（correlatives）**与**对立项（opposites）**构成著名的霍菲尔德矩阵：

- **请求权（Claim-right）$\leftrightarrow$ 义务（Duty）**：甲对乙享有某项请求权，当且仅当乙对甲负有相应的履行或不侵害义务（其对立项为“无权利 no-right”）；
- **特权/自由（Privilege / Liberty）$\leftrightarrow$ 无权利（No-right）**：甲享有做某事的特权，当且仅当甲对乙不负有不做该事的义务（其对立项为“义务 duty”）；
- **权力（Power）$\leftrightarrow$ 责任/受制（Liability）**，以及**豁免（Immunity）$\leftrightarrow$ 无能力（Disability）**。

在当代政治哲学中，以赛亚·伯林（Isaiah Berlin, 1958）与诺齐克（1974）进一步强调了**消极权利（作为禁止越界边际约束的不受侵害权）**与**积极权利（确保某一实质目标事态得以实现的请求权）**之间的区分。一个常见的理论诱惑是认为“只要没有任何禁令被违反（零侵害），权利目标就自然得到满足”。

定理 [@thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability] 的第一项结论（`no_action_state_separates_rights`）在最极端也最纯粹的退化点——**无可用行动状态（empty allowed-action state）**——严格证伪了消极权利与积极权利的等价性：当允许行动集 $\mathrm{Allowed} = \varnothing$ 且当前状态处于目标集 $\mathrm{Goal}$ 之外时，任何已选行动子集与任何受禁子集的交集均为空集，因此**消极不侵害条件平凡地 $100\%$ 满足**；然而，由于根本不存在任何可将该状态推入 $\mathrm{Goal}$ 的获准行动，**积极实现权与实质目标同时彻底落空**！

紧接着，定理 [@thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability] 的后两项给出了权利保护的动态不变性与执法可识别性：

1. **有限行动序列的权利安全区不变性（`finite_action_sequence_preserves_rights`）**：只要每一项获准原子行动都将权利安全集 $\mathrm{safe}$ 映入其自身，任何有限行动序列的左折叠执行都绝不会越出权利边界；
2. **侵权可强制执行的日志细化判据（`violation_enforceability_criterion`）**：霍菲尔德义务的履行需要制度化的监督与执行。一个仅读取审计日志 $\mathrm{auditLog} : \mathrm{Event} \to \mathrm{Log}$ 的执法器能够零误差地裁决布尔侵权谓词 $\mathrm{violation} : \mathrm{Event} \to \mathrm{Bool}$，当且仅当 $\mathrm{violation}$ 通过 $\mathrm{auditLog}$ 因子分解；只要存在一个合规事件与一个侵权事件产生相同的日志记录，任何基于日志的执法机制都必然在其中至少一端发生冤假错判。

::: {.definition #def-wp-ch06-s02-hohfeldian-correlatives-veil-orbits-and-contestability title="霍菲尔德消极与积极权利、罗尔斯无知之幕角色轨道、合作剩余分配与制度可争辩性"}
设 $X$ 为社会状态或事件空间，$I$ 为社会主体或角色指标集。

1. **消极不侵害权与积极实现权**：给定当前状态 $s \in \mathrm{State}$、允许行动集 $\mathrm{Allowed} \subseteq \mathrm{Action}$、受禁侵害行动集 $\mathrm{Forbidden} \subseteq \mathrm{Allowed}$、实际采取行动集 $\mathrm{Chosen} \subseteq \mathrm{Allowed}$ 以及权利目标状态集 $\mathrm{Goal} \subseteq \mathrm{State}$：

   - **消极不侵害条件（Non-Infringement）**：$\mathrm{Chosen} \cap \mathrm{Forbidden} = \varnothing$；
   - **积极权利可实现条件（Positive Right Realizable）**：$\exists a \in \mathrm{Allowed},\ \mathrm{step}(s, a) \in \mathrm{Goal}$。

2. **罗尔斯无知之幕角色置换不变性与轨道投影**：对角色集 $I$ 上的任意置换 $\sigma \in \mathrm{Equiv.Perm}(I)$，称人际规范准入谓词 $\mathrm{admission} : X \to U \to I \to I \to \mathrm{Prop}$ 满足**无知之幕角色不变性**，若对一切状态 $x$、行动 $u$ 及施动者—受动者对 $(i, j) \in I^2$，均有：

   $$
   \mathrm{admission}\big(x, u, \sigma(i), \sigma(j)\big) \leftrightarrow \mathrm{admission}(x, u, i, j).
   $$

   记 $(x, u, i, j)$ 在对称群 $\mathrm{Equiv.Perm}(I)$ 对角作用下的典范轨道商投影为 $\mathrm{roleOrbitProjection}$。
3. **谈判分歧点与合作剩余分配**：在双人合作博弈中，设 $(d_1, d_2) \in \mathbb{R}^2$ 为双方的分歧点（disagreement payoffs），满足可行性条件 $d_1 + d_2 \le 1$。称收益分配 $(u_1, u_2) \in \mathbb{R}^2$ 为**有效且等增益的（efficient and equal-gain）**，若 $u_1 + u_2 = 1$ 且双方相对于各自分歧点的净合作收益相等：$u_1 - d_1 = u_2 - d_2$。
4. **程序完备性（Procedural Completeness）与制度可争辩性**：给定案件事实读出 $\mathrm{facts}$、规则读出 $\mathrm{rules}$ 与真实裁决目标 $\mathrm{truth}$，称制度裁决 $\mathrm{judgment}$ 是**程序完备的**，若 $\mathrm{judgment}$ 完全通过联合程序接口 $\mathrm{conceptJoin}(\mathrm{facts}, \mathrm{rules})$ 因子分解；称制度是**完全可争辩的（`FullyContestable`）**，若每个错误裁决状态 $s$ 均存在适用且有效的异议挑战 $c$ 使得复审裁决恢复真实目标 $\mathrm{judgment}(c, s) = \mathrm{target}(s)$。
:::

::: {.theorem #thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability title="消极与积极权利分离、侵权日志可执行判据与有限行动序列权利保持定理" lean="D5/S3/ConceptDynamics/ActionStateRightsSeparation.no_action_state_separates_rights D5/S3/ConceptDynamics/Rights/ViolationEnforceabilityCriterion.violation_enforceability_criterion D5/S3/ConceptDynamics/Rights/FiniteActionRightsInvariance.finite_action_sequence_preserves_rights"}
关于霍菲尔德—诺齐克权利结构中的消极与积极权利边界、审计日志执法与动态行动序列，以下三项定理成立：

1. **无行动状态对消极与积极权利的严格分离（`no_action_state_separates_rights`）**：若在状态 $s \notin \mathrm{Goal}$ 处允许行动集为空（$\mathrm{Allowed} = \varnothing$），且已选行动集满足 $\mathrm{Chosen} \subseteq \mathrm{Allowed}$，则对 $\mathrm{Allowed}$ 的任意受禁子集 $\mathrm{Forbidden}$ 均满足消极不侵害条件；然而此时不存在任何可实现积极权利的允许行动，且目标状态保持未实现。该定理严格推翻了“消极不侵害”与“积极权利实现”在该状态下的等价性。
2. **侵权裁决的审计日志可执行性充要判据（`violation_enforceability_criterion`）**：在非空事件空间上，存在仅依赖审计日志的执法函数 $\mathrm{enforcer} : \mathrm{Log} \to \mathrm{Bool}$ 精确恢复布尔侵权裁决（$\mathrm{violation} = \mathrm{enforcer} \circ \mathrm{auditLog}$），当且仅当规范侵权目标通过 $\mathrm{auditLog}$ 因子分解。任何具有相同日志却具有相反侵权真值的事件对都会迫使一切日志执法器在至少一个事件上出错，且存在显式布尔反例见证此类不充分审计接口。
3. **有限行动序列的权利安全集保持定理（`finite_action_sequence_preserves_rights`）**：若每一个原子行动均将受权利保护的安全状态集 $\mathrm{safe} \subseteq \mathrm{State}$ 映入其自身（$\mathrm{MapsTo}$），则通过左折叠（`List.foldl`）顺序执行任意有限行动列表同样将 $\mathrm{safe}$ 映入其自身。
:::

::: {.proof}
第 1 项由 $\mathrm{Allowed} = \varnothing$ 及 $\mathrm{Chosen} \subseteq \mathrm{Allowed}$ 直接推出 $\mathrm{Chosen} = \varnothing$，故 $\mathrm{Chosen} \cap \mathrm{Forbidden} = \varnothing$ 恒成立；但存在量词 $\exists a \in \varnothing$ 为假且 $s \notin \mathrm{Goal}$，从而消极合规为真而积极实现为假。第 2 项将普适充分性因子分解定理应用于布尔侵权目标 $\mathrm{violation}$，并在碰撞对 $\mathrm{auditLog}(e_1) = \mathrm{auditLog}(e_2)$ 上利用 $\mathrm{enforcer}(\mathrm{auditLog}(e_1)) = \mathrm{enforcer}(\mathrm{auditLog}(e_2))$ 导出与 $\mathrm{violation}(e_1) \neq \mathrm{violation}(e_2)$ 的矛盾。第 3 项对有限列表的长度作结构归纳：空列表对应恒等映射，非空列表首步保持在 $\mathrm{safe}$ 内，再由归纳假设完成尾部折叠。完整证明由 Lean 4 内核检验。
:::

## 6.2.2 罗尔斯无知之幕置换对称性、普世价值核心与合作剩余公平分配

1971 年，约翰·罗尔斯在《正义论》（*A Theory of Justice*）中设计了现代政治哲学最著名的思想实验——**无知之幕（veil of ignorance）**：在原初状态中，签约各方被剥夺了关于自身特定社会地位、阶级出身、天赋才能乃至特定善观念的私人索引信息。从群论与类型论的视角看，剥夺特定身份标签意味着：**任何正当的制度准入规则、普遍道德核心或利益与责任分配方案，都必须在角色类型 $I$ 的对称群 $\mathrm{Equiv.Perm}(I)$ 作用下保持不变（invariant）或等变（equivariant）**！

定理 [@thm-wp-ch06-s02-rawlsian-veil-orbit-symmetry-and-fair-division] 将无知之幕的对称性威力展现得淋漓尽致：

1. **角色置换轨道分解与有限对换生成（`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`）**：人际规范准入谓词在全体角色置换下不变，当且仅当它完全通过角色轨道商投影 $\mathrm{roleOrbitProjection}$ 因子分解；且当社会角色集 $I$ 有限时，仅需检验一切**成对角色互换（pairwise role transposition，即“易地而处”）**不变性，就能自动保证全群置换下的完全无偏性！
2. **结构性普遍价值核心的置换普适性（`structural_universal_core_is_universal`）**：由“平等地位（equal standing）、互惠性（reciprocity）、不伤害（non-harm）与诚实对待（truthful treatment）”四大关系合取而成的结构性普遍价值核心，在角色类型的任意置换重标号下严格保持不变。
3. **合作剩余的唯一等增益分配与对称集体责任的均匀归属（`symmetric_gain_allocation`, `symmetric_responsibility_is_uniform`, `symmetric_event_admits_no_equivariant_culprit`）**：在双人合作谈判中，只要分歧点之和 $d_1 + d_2 \le 1$，满足总体有效性（$u_1 + u_2 = 1$）与对称等增益（$u_1 - d_1 = u_2 - d_2$）的分配方案存在且唯一，每人恰好获得各自基线加上一半合作剩余 $d_k + \frac{1 - d_1 - d_2}{2} \ge d_k$（纳什谈判解与罗尔斯互惠核心的有限原型）。而在 $n$ 个主体的完全置换对称集体事件中，任何总质量为 $1$ 的等变非负责任分配都必然赋予每个主体完全均等的权重 $1/n$；且当 $n \ge 2$ 时，绝不存在任何满足置换等变性的“唯一替罪羊挑选规则”！

::: {.theorem #thm-wp-ch06-s02-rawlsian-veil-orbit-symmetry-and-fair-division title="无知之幕角色轨道分解、普遍价值核心不变性、合作剩余分配与对称集体责任定理" lean="D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.structural_universal_core_is_universal D5/S3/ConceptDynamics/Aggregation/SymmetricGainAllocation.symmetric_gain_allocation D5/S3/ConceptDynamics/Attribution/SymmetricResponsibilityAllocation.symmetric_responsibility_is_uniform D5/S3/ConceptDynamics/Attribution/SymmetricEventNoUniqueCulprit.symmetric_event_admits_no_equivariant_culprit"}
关于罗尔斯无知之幕下的角色置换对称性、合作收益分配与集体责任归属，以下五项定理成立：

1. **全角色置换不变与轨道商分解及有限对换生成（`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`）**：在任意角色类型 $I$ 上，准入谓词 $\mathrm{admission}$ 在施动者与受动者的同步角色置换下不变，当且仅当它通过典范角色轨道投影 $\mathrm{roleOrbitProjection}$ 因子分解；当 $I$ 为有限类型时，全置换群不变性等价于对任意两角色对换 $\mathrm{roleSwap}(i, j)$ 不变。
2. **结构性普遍价值核心的角色置换不变性（`structural_universal_core_is_universal`）**：在角色类型的任意置换 $\sigma \in \mathrm{Equiv.Perm}(I)$ 下，对许可（permission）、伤害（harm）与诚实对待（truthful-treatment）关系同步重标号，严格保持该关系廓线是否同时满足平等地位、互惠性、不伤害与诚实对待四大普遍核心条件。
3. **分歧点上的唯一对称等增益合作剩余分配（`symmetric_gain_allocation`）**：对任意满足 $d_1 + d_2 \le 1$ 的实数分歧点收益 $d_1, d_2 \in \mathbb{R}$，存在唯一的分配对 $(u_1, u_2) \in \mathbb{R} \times \mathbb{R}$ 同时满足总和耗尽 $u_1 + u_2 = 1$ 与净增益相等 $u_1 - d_1 = u_2 - d_2$，其显式解为：

   $$
   u_1 = d_1 + \frac{1 - d_1 - d_2}{2}, \qquad u_2 = d_2 + \frac{1 - d_1 - d_2}{2}, \qquad u_1 - d_1 = u_2 - d_2 = \frac{1 - d_1 - d_2}{2} \ge 0.
   $$

4. **对称事件的均匀责任分配定理（`symmetric_responsibility_is_uniform`）**：对于 $n$ 个主体上的完全置换对称事件，任何总质量为 $1$ 的等变非负实数责任分配在主体重标号下保持不变，且必赋予每个主体精确相等的责任权重 $1/n$。
5. **对称集体事件无等变唯一替罪羊定理（`symmetric_event_admits_no_equivariant_culprit`）**：当主体数 $n \ge 2$ 时，完全置换对称事件与任何从中挑选唯一罪魁祸首（unique culprit）的等变归责规则在逻辑上不相容（必导出矛盾）。
:::

::: {.proof}
第 1 项通过群作用轨道商集 `Quotient.lift` 以及有限对称群由对换生成的归纳法证明。第 2 项利用置换 $\sigma$ 的双射性，将全称量词 $\forall i, j \in I$ 沿 $\sigma$ 作变量代换，验证四大合取项逐一保持。第 3 项由线性方程组 $u_1 + u_2 = 1$ 与 $u_1 - u_2 = d_1 - d_2$ 的唯一求解及 $d_1 + d_2 \le 1 \implies (1 - d_1 - d_2)/2 \ge 0$ 直接证得。第 4 项利用对换等变性证得任意两主体 $i, j$ 的责任权重相等 $w(i) = w(j)$，再结合 $\sum_{i=1}^n w(i) = 1$ 得 $w(i) = 1/n$。第 5 项在 $n \ge 2$ 时取异于被选替罪羊 $c$ 的另一主体 $c' \neq c$，作用对换 $(c\ c')$ 后由等变性迫使唯一替罪羊同时为 $c$ 与 $c'$，矛盾。完整证明由 Lean 4 内核检验。
:::

## 6.2.3 佩蒂特共和主义可争辩性、程序正义盲区与民主投票不可能边界

在民主宪政与公共行政层面，菲利普·佩蒂特（1997）提出的**共和主义可争辩性（republican contestability）**要求公权力向公民异议敞开有效的纠错通道。本节的第三组定理首先完成了对可争辩性、可解释性与程序正义的完整二维正交剖析：

- 在导论中我们已看到**“可解释却不可争辩”**（`explainable_not_contestable`）；本节进一步证明其对偶定理——**“可争辩却缺乏规则解释”**（`contestable_outcome_can_lack_rule_explanation`）：当上诉渠道直接绑定实质正义目标时，即使行政日志是常值映射（完全无法解释原初规则），上诉机制依然能 $100\%$ 恢复正确裁决！这证明**规则可解释性（explainability）与结果可争辩性（contestability）在逻辑上是完全相互独立的两个制度维度**。
- 更深刻的是**程序完备性不保证实质结果正确（`procedural_completeness_permits_wrong_outcome`）**：哪怕一项司法或行政裁决 $100\%$ 遵循了既定程序（即完全通过“采集事实 + 适用规则”的联合接口分解），只要该程序接口本身对两个真实应得结果相反的案件发生了观测碰撞（不可见缺陷），任何程序完备的裁决都必然在至少一个案件上产生实质不公！

最后，为什么共和主义宪政必须依靠权利边际约束与个人上诉可争辩性，而不能把一切正义裁决简单交给无约束的**多数投票（majority voting）**？定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits] 的后四项结论给出了马基雅维利、孔多塞（Marquis de Condorcet, 1785）与肯尼思·阿罗（Kenneth Arrow, 1951）社会选择理论的精确代数见证：即使每个投票者各自拥有完全传递、完备的理性偏好序，三选民三候选人的成对多数决也会产生严格的**孔多塞循环**（$0 \succ_{\mathrm{maj}} 1 \succ_{\mathrm{maj}} 2 \succ_{\mathrm{maj}} 0$），不存在任何实数或全序效用标度表示（`individual_rationality_majority_cycle`, `majority_cycle_not_scalar_order`）；在循环多数关系下，掌握投票顺序的议程设定者（agenda setter）可以通过合法调整两两淘汰议程，让**任何一个候选人当选**（`agenda_power`）；甚至在最简单的两人二元投票平局中，也不存在任何同时满足选民匿名性（anonymity）与选项中立性（neutrality）的确定性裁决规则（`symmetric_tie_impossibility`）。

::: {.viz src="luck-and-agenda" preset="cycle" height="500"}
**三张传递的选票，多数成环。** 三位选民的选票 $0 \succ 1 \succ 2$、$1 \succ 2 \succ 0$、$2 \succ 0 \succ 1$ 各自传递且完备。时间轴逐对计票，三角形上的三条青色箭头都是 $2 : 1$，由胜者指向败者，合起来成环 $0 \succ 1 \succ 2 \succ 0$；右侧 $6$ 种严格排序每种都违反其中一条，连同允许平局的排序在内，$13$ 种排序没有一种能表示多数关系（定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits] 第 4 项）。
:::

::: {.theorem #thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits title="共和主义可争辩性正交分离、程序正义盲区与多数投票循环及议程权力定理" lean="D5/S3/ConceptDynamics/Contestability/FullContestability.full_contestability_yields_correct_review D5/S3/ConceptDynamics/Contestability/InvisibleDefectUnrepairable.correct_challenge_blind_review_exists_iff_coverage D5/S3/ConceptDynamics/Appeal/ExplainableNotContestable.explainable_not_contestable D5/S3/ConceptDynamics/Appeal/ContestabilityWithoutRuleExplanation.contestable_outcome_can_lack_rule_explanation D5/S3/ConceptDynamics/InstitutionalCapture/ProceduralJusticeNotOutcomeCorrect.procedural_completeness_permits_wrong_outcome D5/S3/ConceptDynamics/Aggregation/IndividualRationalityMajorityCycle.individual_rationality_majority_cycle D5/S3/ConceptDynamics/Aggregation/MajorityCycleNotScalarOrder.majority_cycle_not_scalar_order D5/S3/ConceptDynamics/Aggregation/AgendaPower.agenda_power D5/S3/ConceptDynamics/Aggregation/SymmetricTieImpossibility.symmetric_tie_impossibility"}
关于共和主义可争辩复审、程序完备性局限以及集体多数决聚合的不可能性边界，以下五项定理成立：

1. **完全可争辩复审与挑战覆盖充要条件（`full_contestability_yields_correct_review`, `correct_challenge_blind_review_exists_iff_coverage`）**：若每个错误状态均容许一个适用且有效、裁决等于真实目标的异议挑战，则在错误状态集上存在精确恢复真实目标的挑战盲复审函数；在全空间上，处处正确的挑战盲复审器存在当且仅当任何对所有挑战给出相同回答的状态对均具有相同的要求结果。
2. **规则可解释性与上诉可争辩性的双向正交分离（`explainable_not_contestable`, `contestable_outcome_can_lack_rule_explanation`）**：在布尔对空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上，（i）存在规则完全通过公共语言分解（可解释）、但目标无法通过案卷与上诉联合读出恢复（不可争辩）的制度见证；（ii）对任意布尔目标，亦存在案卷与上诉联合读出精确恢复目标（可争辩）、但常值解释日志无法恢复非常值原规则（不可解释）的制度见证。
3. **程序完备性容许实质错误结果定理（`procedural_completeness_permits_wrong_outcome`）**：存在事实读出 $\mathrm{facts}$、规则读出 $\mathrm{rules}$、真实目标 $\mathrm{truth}$ 与程序完备裁决 $\mathrm{judgment}$，使得联合程序接口 $\mathrm{conceptJoin}(\mathrm{facts}, \mathrm{rules})$ 与 $\mathrm{truth}$ 之间存在非空缺陷关系，且**每一个**程序完备的候选裁决函数都在至少一个案件上违背真实目标（$\exists c,\ \mathrm{candidate}(c) \neq \mathrm{truth}(c)$）。
4. **个体理性下的多数决循环、不可标度化与完全议程操纵（`individual_rationality_majority_cycle`, `majority_cycle_not_scalar_order`, `agenda_power`）**：在三选民、三候选人（$\mathrm{Fin}\,3$）的拉丁方偏好廓线下，每个选民的偏好均严格传递且完备，但成对多数决形成循环 $0 \succ_{\mathrm{maj}} 1 \succ_{\mathrm{maj}} 2 \succ_{\mathrm{maj}} 0$，违反传递性且无法映入任何线性序效用标度 $\mathrm{Utility}$；在此多数循环下，对任意期望当选者 $d \in \mathrm{Fin}\,3$，均存在合法的顺序淘汰议程 $\mathrm{agenda}$ 使其获胜。
5. **二元平局下匿名性与中立性的不可能定理（`symmetric_tie_impossibility`）**：不存在任何二选民布尔聚合规则 $\mathrm{rule} : \mathrm{Bool} \times \mathrm{Bool} \to \mathrm{Bool}$ 同时满足选民对换不变性（$\mathrm{rule}(p_2, p_1) = \mathrm{rule}(p_1, p_2)$）与选项翻转等变性（$\mathrm{rule}(\neg p_1, \neg p_2) = \neg\mathrm{rule}(p_1, p_2)$）。
:::

::: {.proof}
第 1 项通过选择见证挑战并在挑战回答商集上应用核包含判据证得。第 2 项（i）取第一投影为规则/语言/案卷、常值假为上诉、第二投影为目标；（ii）令上诉读出直接等于目标、解释日志为到 `Unit` 的常值映射。第 3 项在 $\mathrm{Bool}$ 上令 $\mathrm{facts}$ 与 $\mathrm{rules}$ 均为到 `PUnit` 的常值映射，令 $\mathrm{truth} = \mathrm{id}_{\mathrm{Bool}}$，则任何程序完备候选函数必为常值，从而在 $\mathrm{true}$ 或 $\mathrm{false}$ 上出错。第 4 项对 $\mathrm{Fin}\,3$ 上的循环廓线 $(0 \succ 1 \succ 2),\ (1 \succ 2 \succ 0),\ (2 \succ 0 \succ 1)$ 穷举核验：任何满足 $u(0) > u(1) > u(2) > u(0)$ 的全序值均违反反自反性，而顺序淘汰议程先让指定获胜者 $d$ 的手下败将淘汰克星即可保送 $d$ 胜出。第 5 项在平局廓线 $(\mathrm{true}, \mathrm{false})$ 上结合匿名性与中立性推出 $\mathrm{rule}(\mathrm{true}, \mathrm{false}) = \mathrm{rule}(\mathrm{false}, \mathrm{true}) = \neg\mathrm{rule}(\mathrm{true}, \mathrm{false})$，在 $\mathrm{Bool}$ 上无不动点。完整证明由 Lean 4 内核检验。
:::

::: {.viz src="luck-and-agenda" preset="agenda" height="500"}
**定顺序的人定结果。** 同样的三张选票，依次走完六个两两淘汰议程：前两位先比，胜者再对第三位。表格前三行就是下面手算例的议程 $[1, 2, 0]$、$[2, 0, 1]$、$[0, 1, 2]$，分别选出 $0$、$1$、$2$；在这个循环下，六个议程的赢家都是最后进场的候选人，选票一张没改，议程就能让任何一位候选人当选（定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits] 第 4 项）。
:::

::: {.example #ex-wp-ch06-s02-hohfeld-empty-action-rawls-surplus-and-pettit-appeal-matrix title="霍菲尔德空行动分离、罗尔斯合作剩余分配、孔多塞议程操纵与可解释—可争辩四象限手算"}
我们通过三个精炼的有限算例，手算展示本节的三组定理：

1. **罗尔斯对称合作剩余分配与集体责任均匀归属手算（定理 [@thm-wp-ch06-s02-rawlsian-veil-orbit-symmetry-and-fair-division]，第 (3)–(5) 款）**：
   设甲、乙两人在无知之幕后订立合作契约，归一化合作总产出为 $1$，若谈判破裂则各自获得分歧点收益 $d_1 = 0.2$、$d_2 = 0.4$（总和 $d_1 + d_2 = 0.6 \le 1$，净合作剩余为 $S = 1 - 0.6 = 0.4$）。根据 `symmetric_gain_allocation`，唯一满足有效性与对称等增益的分配为：

   $$
   u_1 = 0.2 + \frac{0.4}{2} = 0.4, \qquad u_2 = 0.4 + \frac{0.4}{2} = 0.6, \qquad u_1 - d_1 = u_2 - d_2 = 0.2 \ge 0.
   $$

   而在 $n = 3$ 个对称合谋主体共同造成的损害事件中，`symmetric_responsibility_is_uniform` 强制每人承担精确的 $1/3$ 责任份额；若法官试图用满足主体对称性的规则挑出 $1$ 个“唯一替罪羊”，`symmetric_event_admits_no_equivariant_culprit` 证明该规则在数学上不存在。
2. **孔多塞循环下的 100% 议程操纵手算（定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits]，第 (4) 款）**：
   在成对多数循环 $0 \succ_{\mathrm{maj}} 1 \succ_{\mathrm{maj}} 2 \succ_{\mathrm{maj}} 0$ 下，考察两轮淘汰制议程（先令前两位对决，胜者再与第三位决赛）：

   - **议程 $A = [1, 2, 0]$**：第一轮 $1$ 对决 $2$，$1$ 胜出；决赛 $1$ 对决 $0$，**候选人 $0$ 夺冠**；
   - **议程 $B = [2, 0, 1]$**：第一轮 $2$ 对决 $0$，$2$ 胜出；决赛 $2$ 对决 $1$，**候选人 $1$ 夺冠**；
   - **议程 $C = [0, 1, 2]$**：第一轮 $0$ 对决 $1$，$0$ 胜出；决赛 $0$ 对决 $2$，**候选人 $2$ 夺冠**。

   在选民偏好分毫不改的情况下，议程设定者仅凭改变表决顺序即可钦定任意赢家！
3. **霍菲尔德空行动分离与侵权日志碰撞手算（定理 [@thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability]，第 (1)–(2) 款）**：
   在状态 $s \notin \mathrm{Goal}$ 处，若制度剥夺了主体的全部可用行动（$\mathrm{Allowed} = \varnothing$），则 $\mathrm{Chosen} = \varnothing$，对于任何禁令子集 $\mathrm{Forbidden} \subseteq \varnothing$ 均有 $\mathrm{Chosen} \cap \mathrm{Forbidden} = \varnothing$（消极不侵害 $100\%$ 满足），但积极权利实现集 $\{a \in \mathrm{Allowed} \mid \mathrm{step}(s,a) \in \mathrm{Goal}\} = \varnothing$（积极权利 $0\%$ 实现）。而在审计执法中，若合规事件 $e_0$ 与侵权事件 $e_1$（$\mathrm{violation}(e_0)=\mathrm{false} \neq \mathrm{true}=\mathrm{violation}(e_1)$）产生相同的粗粒度日志 $\mathrm{auditLog}(e_0) = \mathrm{auditLog}(e_1) = \ell_0$，则无论执法器设定 $\mathrm{enforcer}(\ell_0) = \mathrm{true}$ 还是 $\mathrm{false}$，都在 $\{e_0, e_1\}$ 之一上发生错误。
4. **规则可解释性与上诉可争辩性的 $2 \times 2$ 正交四象限表（定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits]，第 (2) 款）**：
   在四态案件空间 $(b_1, b_2) \in \mathrm{Bool}^2$（真实应得结果 $\mathrm{target}(b_1, b_2) = b_2$）上，比较四种制度配置：

   | 制度配置类型 | 原规则 $\mathrm{rule}$ 与语言 $\mathrm{lang}$ | 案卷 $\mathrm{case}$ 与上诉 $\mathrm{appeal}$ | 规则可解释？ | 结果可争辩？ |
   | :--- | :---: | :---: | :---: | :---: |
   | I. 形式透明但实质申诉无门 | $\mathrm{rule} = b_1,\ \mathrm{lang} = b_1$ | $\mathrm{case} = b_1,\ \mathrm{appeal} = \mathrm{false}$ | **是**（$b_1$ 可由 $\mathrm{lang}$ 恢复） | **否**（抹除 $b_2$，`explainable_not_contestable`） |
   | II. 实质纠错但原规则黑箱 | $\mathrm{rule} = b_1,\ \mathrm{lang} = ()$ | $\mathrm{case} = (),\ \mathrm{appeal} = b_2$ | **否**（常值日志无法恢复 $b_1$） | **是**（上诉直接恢复 $b_2$，`contestable_outcome_can_lack_rule_explanation`） |
   | III. 专断黑箱且申诉无门 | $\mathrm{rule} = b_1,\ \mathrm{lang} = ()$ | $\mathrm{case} = b_1,\ \mathrm{appeal} = \mathrm{false}$ | **否** | **否**（双重缺陷） |
   | IV. 共和主义理想法治 | $\mathrm{rule} = b_2,\ \mathrm{lang} = (b_1,b_2)$ | $\mathrm{case} = b_1,\ \mathrm{appeal} = b_2$ | **是** | **是**（完全可解释且完全可争辩） |
:::

::: {.remark #rem-wp-ch06-s02-hohfeld-rawls-condorcet-pettit-scope title="从霍菲尔德、罗尔斯到佩蒂特的宪制方法论总结"}
本节将分析法学、社会契约论、社会选择理论与共和主义宪政哲学熔铸为一个严密的演绎整体：为什么一个正义的共同体既需要罗尔斯无知之幕下的对称契约规则（`full_role_invariance_iff_orbit_factorization`, `symmetric_gain_allocation`），又需要霍菲尔德—诺齐克的权利边际约束（`finite_action_sequence_preserves_rights`）与佩蒂特的个体化上诉可争辩渠道（`full_contestability_yields_correct_review`）？答案正由本节的不可能定理给出：因为一方面，纯粹的集体多数决投票会陷入孔多塞循环、议程操纵与对称平局死锁（`individual_rationality_majority_cycle`, `agenda_power`, `symmetric_tie_impossibility`），因而必须由不可逾越的基本权利安全集来划定多数权力的边界；另一方面，再完备的一般行政程序与再透明的公共规则解释，都可能因有限表格的观测核碰撞而遗漏具体个案的实质正义（`procedural_completeness_permits_wrong_outcome`, `explainable_not_contestable`），唯有赋予公民在个案中引入新证据以切开碰撞核的**实质可争辩权**，法治才能真正实现非支配的自由。在接下来的[终章](coda.md)中，我们将站在全书六章的顶峰，审视形式化证明内核与哲学反思平衡的终极汇合。
:::
