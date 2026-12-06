# 第六章 伦理学、行动与政治哲学：实践推理、道德运气、角色对称、权利与制度可争辩性

从逻辑演算（[第一章](ch01-logic-and-foundations.md)）、模态知识论（[第二章](ch02-epistemology-and-belief-revision.md)）、语言诠释学（[第三章](ch03-language-reference-and-interpretation.md)）到形而上学因果阶梯（[第四章](ch04-metaphysics-identity-and-causation.md)）与科学实验可识别性（[第五章](ch05-philosophy-of-science-and-experiment.md)），我们考察了理性主体如何认识世界、命名对象并检验自然规律。然而，哲学追问从未止步于“世界是什么”（理论理性），而是必然走向“我们应当做什么”与“何种制度秩序是正当的”（**实践理性 Practical Reason**）。

本章将西方伦理学、行动哲学与政治—法律哲学的三大核心传统纳入严格的 Lean 4 形式化证明体系：

- 其一，亚里士多德（Aristotle）的实践智慧（*phronesis*）、安斯康姆（G. E. M. Anscombe）与戴维森（Donald Davidson）的意图与理由理论、布拉特曼（Michael Bratman）的自我承诺规划理论，以及休谟（David Hume）在完全事实信息下的“实然—应然”（is–ought）规范分歧；
- 其二，康德（Immanuel Kant）的道德控制原则（Control Principle）与威廉斯（Bernard Williams, 1976）、内格尔（Thomas Nagel, 1976）的“道德运气”（Moral Luck）悖论，以及可普遍化性（universalizability）在角色置换群轨道下的分解判据；
- 其三，霍菲尔德（Wesley Newcomb Hohfeld）的权利相关项、诺齐克（Robert Nozick）的边际约束（side-constraints）、德沃金（Ronald Dworkin）的“作为王牌的权利”与冲突权利最小碰集修复，霍布斯、洛克、卢梭、罗尔斯（John Rawls）与斯坎伦（T. M. Scanlon）的社会契约精化与核验碰撞不完备性，以及佩蒂特（Philip Pettit）的共和主义非支配自由、民主可争辩性（contestability）与正当程序上诉（due-process appeal）。

在本章的全景式定理体系之后，两个专题分节将深入剖析个人实践推理与政治法律制度的形式细节：

- 在[6.1 亚里士多德实践三段论、康德应当蕴含能够与威廉姆斯道德运气](ch06-s01-aristotelian-practical-syllogism-and-moral-luck.md)中，我们证明无完全预测的实践决策充分性与跨学说规范标度翻转（定理 [@thm-wp-ch06-s01-practical-decision-sufficiency-and-scale-nonuniqueness]）、描述性结构对规范许可的非唯一决定性与历史敏感评价对纯结果约简的阻断（定理 [@thm-wp-ch06-s01-descriptive-normative-separation-and-history-sensitivity]），以及康德控制原则下降判据与威廉姆斯“高更难题”的最大控制相容商坍缩（定理 [@thm-wp-ch06-s01-kantian-control-descent-and-moral-luck-quotient]）；
- 在[6.2 霍菲尔德权利对偶、罗尔斯无知之幕置换不变性与佩蒂特共和可争辩性](ch06-s02-hohfeldian-rights-and-rawlsian-veil-of-ignorance.md)中，我们证明无行动状态对消极与积极权利的严格分离及侵权日志可执行性（定理 [@thm-wp-ch06-s02-hohfeldian-negative-positive-separation-and-enforceability]）、罗尔斯无知之幕角色轨道分解、结构性普遍价值核心、合作剩余等增益分配与对称集体责任均匀归属（定理 [@thm-wp-ch06-s02-rawlsian-veil-orbit-symmetry-and-fair-division]），以及可解释性与可争辩性的双向正交分离、程序完备性盲区和孔多塞多数循环与议程操纵边界（定理 [@thm-wp-ch06-s02-republican-contestability-and-democratic-aggregation-limits]）。

## 6.1 实践推理、自我承诺、休谟实然—应然鸿沟与康德—内格尔道德运气

在《尼各马可伦理学》（第 3、6 卷）中，亚里士多德指出实践智慧（*phronesis*）既关乎目的，也关乎在具体情境中选择通向目的的恰当手段。安斯康姆在《意图》（*Intention*, 1957）中揭示了行动在特定描述（under a description）下的意向性结构，戴维森在《行动、理由与原因》（1963）中论证了理由同时是对行动的合理化解释与因果产生机制。这引发了行动哲学的经典张力：如果外部观察者的读出已经能够预测主体的行动，主体是否还拥有反思性自主（reflective autonomy）？

我们的定理 `external_prediction_compatible_with_reflective_autonomy` 证明了**外部预测与反思性自主的相容性**：当主体的理由读出 $\mathrm{reason}$ 通过外部读出 $\mathrm{external}$ 分解时，外部观察者固然能预测策略 $\mathrm{policy} \circ \mathrm{reason}$，但主体在反思映射 $\mathrm{reflect}$ 前后对该行动的认可（$\mathrm{approves}$）与可用性选择依然完好成立。同时，布拉特曼在《意图、计划与实践理性》（1987）中强调，先前的意图与承诺如同账本（ledger）中的约束，会单调收缩后续可容许的行动空间——这恰由自我约束单调性定理（`appended_record_shrinks_consistent_actions`）给出：向承诺账本追加新记录 $\mathrm{oldLedger} \mathbin{+\!+} [\mathrm{newRecord}]$，只会使一致行动集单调缩小。

然而，哪怕主体掌握了关于世界的**完全事实信息**（即观察概念 $q : X \to I$ 为严格单射，能分辨每一个世界状态），休谟在《人性论》（3.1.1）中指出的“是”（is）与“应当”（ought）之间的逻辑鸿沟依然不可靠纯粹收集事实来填平：`complete_information_permits_normative_divergence` 证明了在任何非空载体上，即便事实读出是单射，只要规范值域含两个不同评价 $u_1 \neq u_2$，依然存在发生实质冲突的规范评价函数。

当规范评价面对偶然外生结果时，康德伦理学与当代分析伦理学爆发了著名的**道德运气（Moral Luck）**之争。康德在《道德形而上学奠基》（1785）开篇断言：“善良意志并不因它所促成或达成的效果而善，而是仅凭意愿本身而善。”这一信念被总结为**控制原则（Control Principle）**：道德评价 $\mathrm{evaluation} : X \to L$ 应当只取决于主体所能控制的因素 $\mathrm{control} : X \to B$（即 $\mathrm{evaluation}$ 通过 $\mathrm{control}$ 分解）。然而，伯纳德·威廉斯与托马斯·内格尔在 1976 年的同题论文《道德运气》中指出，日常与法律的道德判断无处不受到四类偶然性的支配：

1. **结果运气（Resultant luck）**：行动所引发的外部偶然结果（如同样鲁莽的司机是否恰好撞上行人）；
2. **境遇运气（Circumstantial luck）**：主体所面临的道德考验与历史处境；
3. **构成运气（Constitutive luck）**：主体的禀赋、性格与倾向；
4. **因果运气（Causal luck）**：决定行动的先行因果条件。

我们的道德运气下降定理（`moral_luck_descent_iff`）给出了精确充要判据：控制原则成立当且仅当不存在“同控制而异评价”的道德运气见证对：

$$
\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation}).
$$

而当道德运气确实存在时，若我们既要保留原评价与控制读出共同认可的区分，又要强制满足康德控制原则，能保留的最大评价结构恰好是两者的**最大公共粗化商空间**（`maximal_control_compatible_evaluation`），其等价核由“同评价或同控制”关系的等价闭包生成：

$$
\mathrm{fairKernel}(\mathrm{evaluation}, \mathrm{control}) = \mathrm{EqvGen}\big(\{(x,y) \in X^2 \mid \mathrm{evaluation}(x) = \mathrm{evaluation}(y) \lor \mathrm{control}(x) = \mathrm{control}(y)\}\big).
$$

::: {.film src="reckless-drivers"}
动画：三位司机 A、B、C 的控制读出 $c$ 为 $\mathtt{Reckless}, \mathtt{Reckless}, \mathtt{Careful}$，结果敏感评价 $e$ 为 $\mathtt{MinorFault}, \mathtt{SevereGuilt}, \mathtt{Blameless}$；A 与 B 控制相同而评价不同，构成道德运气见证，因此不存在规则 $g$ 使 $e = g \circ c$；对三种情形、两个控制值、三个评价值的全部 $216$ 张表穷举，控制原则成立恰好对应没有见证；“同评价或同控制”的等价闭包给出两个公正类 $\{A, B\}$ 与 $\{C\}$（[@thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry]）。
:::

与此同时，从黄金律、康德普遍法则公式到黑尔（R. M. Hare）的普遍规定主义与罗尔斯的无知之幕，规范伦理学一再要求道德准入规则满足**角色对称性（role symmetry / impartiality）**：把施动者（actor）与受动者（recipient）的身份标签互换或任意重排，规范准入判定不应因纯粹的身份特权而改变。我们的角色轨道分解定理（`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`）证明了：准入谓词 $\mathrm{admission} : X \to U \to I \to I \to \mathrm{Prop}$ 在对称群 $\mathrm{Equiv.Perm}(I)$ 的全体角色置换下不变，当且仅当它完全通过角色轨道投影 $\mathrm{roleOrbitProjection}$ 分解；而在有限角色集 $I$ 上，**仅需检验一切成对角色对换（role swap）不变性**，即可等价推出全置换群下的完全公正性：

$$
\big(\forall i, j \in I,\ \mathrm{RoleInvariant}(\mathrm{admission}, \mathrm{roleSwap}(i,j))\big) \iff \big(\forall \sigma \in \mathrm{Equiv.Perm}(I),\ \mathrm{RoleInvariant}(\mathrm{admission}, \sigma)\big).
$$

::: {#def-wphil-ch06-control-principle-and-contestability .definition title="康德控制原则、道德运气见证、角色置换轨道与制度可争辩性"}
设 $X$ 为情境或状态类型。

1. **康德控制原则与道德运气见证**：给定控制读出 $\mathrm{control} : X \to B$ 与道德评价 $\mathrm{evaluation} : X \to L$，称其满足**控制原则** $\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation})$，若存在映射 $g : B \to L$ 使得 $\mathrm{evaluation} = g \circ \mathrm{control}$；称存在**道德运气见证** $\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$，若 $\exists x_1, x_2 \in X,\ \mathrm{control}(x_1) = \mathrm{control}(x_2) \land \mathrm{evaluation}(x_1) \neq \mathrm{evaluation}(x_2)$。
2. **角色置换不变性**：对准入规则 $\mathrm{admission} : X \to U \to I \to I \to \mathrm{Prop}$ 与角色置换 $\sigma \in \mathrm{Equiv.Perm}(I)$，定义：

   $$
   \mathrm{RoleInvariant}(\mathrm{admission}, \sigma) :\Longleftrightarrow \forall x, u, i, j,\ \mathrm{admission}(x, u, \sigma(i), \sigma(j)) \leftrightarrow \mathrm{admission}(x, u, i, j).
   $$

3. **完全可争辩性与挑战盲审**：给定错误状态谓词 $\mathrm{Erroneous} : \mathrm{State} \to \mathrm{Prop}$、挑战适用性 $\mathrm{Applicable}$、有效性 $\mathrm{Valid}$、裁决映射 $\mathrm{judgment} : \mathrm{Challenge} \to \mathrm{State} \to \mathrm{Outcome}$ 与真实目标 $\mathrm{target} : \mathrm{State} \to \mathrm{Outcome}$，称制度是**完全可争辩的（`FullyContestable`）**，若对每个错误状态 $s$，均存在挑战 $c$ 同时满足 $\mathrm{Applicable}(s,c)$、$\mathrm{Valid}(s,c)$ 且 $\mathrm{judgment}(c,s) = \mathrm{target}(s)$。称复审函数 $\mathrm{review} : \mathrm{State} \to \mathrm{Outcome}$ 是**挑战盲的（`ChallengeBlind`）**，若它仅依赖挑战问答记录（即对一切挑战响应相同的状态对给出相同复审结果）。
:::

::: {#thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry .theorem lean="D5/S3/ConceptDynamics/Agency/BoundaryRelativeAgency.boundary_relative_agency D5/S3/ConceptDynamics/Agency/ExternalPredictionReflectiveAutonomy.external_prediction_compatible_with_reflective_autonomy D5/S3/ConceptDynamics/Agency/SelfConstraintMonotonicity.appended_record_shrinks_consistent_actions D5/S3/ConceptDynamics/Deliberation/InformationCompleteNormativeDivergence.complete_information_permits_normative_divergence D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/MaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization" title="边界相对行动、自我承诺单调性、实然—应然分歧、道德运气下降与角色对称轨道分解定理"}
关于实践推理、道德运气与角色对称性，以下六项命题同时成立：

1. **边界相对行动与决策控制传递（`boundary_relative_agency`）**：若行动由过去选择经决策更新驱动（$\mathrm{action} = \mathrm{actionFromDecision} \circ (\mathrm{update} \circ \mathrm{pastChoice})$），则观察者对决策满足控制原则蕴含其对下游行动满足控制原则；反之，若决策层存在道德运气见证且 $\mathrm{actionFromDecision}$ 为单射，则行动层必违反控制原则。
2. **外部预测与反思性自主的相容性（`external_prediction_compatible_with_reflective_autonomy`）**：若理由读出通过外部观察细化（$\mathrm{Refines}(\mathrm{reason}, \mathrm{external})$），则任何基于理由的策略均可由外部观察预测；且存在显式布尔模型，使外部可预测的行动同时满足可用性以及反思前后的主体认可（$\mathrm{approves}$）。
3. **自我承诺账本的单调收缩律（`appended_record_shrinks_consistent_actions`）**：在任意状态 $s$ 下，向承诺记录列表追加新承诺后，满足全部记录的一致行动集单调缩小：

   $$
   \{a \mid \forall r \in \mathrm{oldLedger} \mathbin{+\!+} [\mathrm{newRecord}],\ \mathrm{consistent}(s,r,a)\} \subseteq \{a \mid \forall r \in \mathrm{oldLedger},\ \mathrm{consistent}(s,r,a)\}.
   $$

4. **完全事实信息下的实然—应然规范分歧（`complete_information_permits_normative_divergence`）**：在非空载体 $X$ 上，即便事实概念 $q : X \to I$ 为单射（完全区分所有事实状态），只要规范值域含两个相异值 $u_1 \neq u_2$，仍存在两个规范评价在某见证状态上分歧；而当 $q$ 非单射时，即便两个规范评价达成完全共识（$\mathrm{NormativeConsensus}$），仍存在无法由该事实读出重构的布尔目标。
5. **康德控制原则与道德运气的对偶判据及最大控制相容商（`moral_luck_descent_iff`, `maximal_control_compatible_evaluation`）**：在非空有限载体上，$\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$；在任意非空载体上，由同评价或同控制等价闭包诱导的公正评价商 $\mathrm{fairEvaluation}$ 同时被 $\mathrm{evaluation}$ 与 $\mathrm{control}$ 细化，且是满足该性质的最精细（泛最大）控制相容评价。
6. **角色对称性的轨道因子分解与有限对换生成定理（`full_role_invariance_iff_orbit_factorization`, `role_swap_full_invariance_orbit_factorization`）**：准入规则在全置换群 $\mathrm{Equiv.Perm}(I)$ 下角色不变，当且仅当它通过角色轨道投影 $\mathrm{roleOrbitProjection}$ 分解；若角色集 $I$ 有限，则全置换群不变性等价于对任意成对角色对换 $\mathrm{roleSwap}(\mathrm{actor}, \mathrm{recipient})$ 不变。
:::

::: proof
第 1 项由函数复合的因子传递与单射保持不等性直接导出。第 2 项由细化因子复合及布尔恒等反思模型验证。第 3 项由列表成员关系 $r \in \mathrm{oldLedger} \implies r \in \mathrm{oldLedger} \mathbin{+\!+} [\mathrm{newRecord}]$ 给出子集包含。第 4 项前半部分取常值规范映射 $u_1, u_2$，后半部分在非单射碰撞对上构造区分该对的布尔目标。第 5 项由商集分解与 `Relation.EqvGen.setoid` 的泛性质证明。第 6 项由对称群轨道商分解以及有限对称群由对换（transpositions）生成的基本代数性质导出。完整证明由 Lean 内核检查。
:::

## 6.2 权利边际约束、社会契约精化与佩蒂特共和主义可争辩性

当规范结构从个人道德进入政治与法律哲学时，首当其冲的是**权利（Rights）**的形式结构。霍菲尔德（1919）将广义权利拆解为请求权（claim-right）、特权、权力与豁免；诺齐克在《无政府、国家与乌托邦》（1974）中将权利刻画为行动空间上的**边际约束（side-constraints）**——不论集体目标多么诱人，任何行动序列都不得越过受权利保护的安全区 `safe`；德沃金在《认真对待权利》（1977）中则将权利称为压倒功利计算的“王牌”（trumps）。定理 [@thm-wphil-ch06-rights-contracts-and-republican-contestability] 的前三条声明严格刻画了权利的保持、执行与冲突修复：

- **有限行动序列的权利保持不变性（`finite_action_sequence_preserves_rights`）**：只要每一个获准原子行动都将权利安全区 $\mathrm{safe} \subseteq \mathrm{State}$ 映入其自身（$\mathrm{MapsTo}$），则任意有限长行动序列 $\mathrm{actions}.\mathrm{foldl}$ 必保持在安全区内；
- **侵权可强制执行的日志细化充要条件（`violation_enforceability_criterion`）**：精确的仅凭审计日志的执法器 $\mathrm{enforcer} : \mathrm{Log} \to \mathrm{Bool}$ 存在，当且仅当侵权谓词 $\mathrm{violation}$ 通过审计日志 $\mathrm{auditLog}$ 分解；一旦合规事件与侵权事件产生相同日志（碰撞），任何执法器都必然在其中至少一端误判；
- **权利冲突修复的最小冲突核碰集定理（`repair_hits_every_conflict_core`）**：当权利族的可满足性满足向下封闭（downward closed）时，任何能恢复可满足性的权利豁免或修订集 $\mathrm{modified}$，都必须与每一个不可满足的冲突核（conflict core）有非空交集（即构成冲突核族的 hitting set）。

在讨论契约如何精化之前，先看契约为什么必要。霍布斯《利维坦》（1651）第十三至十七章描述的自然状态，以及休谟《人性论》（第三卷第二部分第七节）中“两个邻人可以商定排干一片草地，一千个人却难以做到”的对比，都可以写成一个 $n$ 人公共物品博弈：每人决定是否贡献，一份贡献的成本 $c$ 由贡献者独自承担，它产出的收益 $b$ 却由全部 $n$ 人均分。

::: {#thm-wphil-ch06-public-goods-dilemma-and-incentive-threshold .theorem lean="D5/S3/ConceptDynamics/DecisionValueScale/PublicGoodsDominanceWelfareContrast.public_goods_dominance_welfare_contrast D5/S3/ConceptDynamics/DecisionValue/ContributionIncentiveThreshold.contribution_incentive_threshold" title="公共物品困境与贡献激励阈值定理"}
设 $n \ge 2$，实数 $b, c$ 满足 $c < b$（贡献对社会有益）且 $b / n < c$（贡献对个人有成本）。对行动组合 $a : \{1, \dots, n\} \to \mathrm{Bool}$（$a_j = \mathrm{true}$ 表示主体 $j$ 贡献）与补偿额 $s \in \mathbb{R}$，记主体 $i$ 的效用

$$u_i^{s}(a) := \frac{b}{n} \sum_{j=1}^{n} [a_j] - c\,[a_i] + s\,[a_i],$$

其中 $[a_j]$ 在 $a_j = \mathrm{true}$ 时取 $1$，否则取 $0$。

1. **搭便车占优与福利对比**（`public_goods_dominance_welfare_contrast`）：在无补偿（$s = 0$）时，
   - 对任一主体 $i$ 与任一行动组合 $a$，把 $a_i$ 改为不贡献所得效用严格高于改为贡献；
   - 总福利满足 $\sum_i u_i^{0}(a) = (b - c) \sum_j [a_j]$；
   - 总福利在全体贡献时取得最大值；
   - 全体贡献的总福利严格大于全体不贡献的总福利。
2. **贡献激励阈值**（`contribution_incentive_threshold`）：
   - 贡献弱占优（对一切 $i$ 与 $a$，把 $a_i$ 改为贡献不劣于改为不贡献）当且仅当 $s \ge c - b / n$；
   - 若 $s > c - b / n$，则贡献严格占优；
   - $c - b / n$ 是使贡献弱占优的最小补偿额。
:::

::: {.proof}
在他人行动不变时，主体 $i$ 从不贡献改为贡献，自身效用的变化为 $b / n - c + s$。第 1 项取 $s = 0$：由 $b / n < c$ 这一变化为负，故不贡献严格占优；对 $i$ 求和时，每份贡献给全体带来 $n \cdot (b / n) = b$ 的收益并耗费 $c$，得总福利 $(b - c) \sum_j [a_j]$，由 $c < b$ 知它在全体贡献时最大，且严格大于零贡献时的 $0$。第 2 项：贡献弱占优当且仅当 $b / n - c + s \ge 0$，严格占优当 $b / n - c + s > 0$，满足弱占优的最小补偿额即 $c - b / n$。完整证明由 Lean 内核检查。
:::

第 1 项是霍布斯自然状态的精确骨架：每个人都按自身利益行事的结局（全体不贡献，总福利为 $0$）严格劣于人人合作的结局（总福利 $n(b - c)$），而这一劣势不依赖任何人的恶意或非理性，只依赖“成本私有、收益公共”的结构。第 2 项给出了执行机构的最小职责：只要对每位贡献者给予不少于 $c - b / n$ 的净激励，贡献就成为占优策略（手工推导：对不贡献者处以同额罚款，效果相同）。这种激励应当由绝对主权者（霍布斯）、有限政府（洛克）还是公意（卢梭）来提供，属于定理之外的规范选择（`MODEL`）。

一旦需要契约，问题就转向契约的内容。在**社会契约论**（霍布斯《利维坦》、洛克《政府论》、卢梭《社会契约论》、罗尔斯《正义论》与斯坎伦《我们彼此负有什么义务》）中，制度契约可以形式化为“假设集 $A \subseteq I$ — 保障集 $G \subseteq O$”对：若强契约接纳更大的输入境遇集（$A \subseteq A'$）并承诺更严格的保障集（$G' \subseteq G$），则履行强契约的制度实现必然自动履行弱契约（`strong_contract_refines_weak`）：

$$
(A \subseteq A' \land G' \subseteq G \land \forall i \in A',\ \mathrm{implementation}(i) \in G') \implies \forall i \in A,\ \mathrm{implementation}(i) \in G.
$$

然而，契约条款的证成并不等于契约的可核验执行：若两个社会状态 $x, y$ 具有完全相同的公共核验证据（$\mathrm{verification}(x) = \mathrm{verification}(y)$），却承载不同的契约义务（$\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$），则不存在任何仅依赖该核验接口的完备契约函数（`verification_collision_contract_incomplete`）。

最后，菲利普·佩蒂特在《共和主义：一种自由与政府的理论》（1997）中提出：自由不仅是“无干预”，更是**非支配（non-domination）**——公共权力必须受到制度化的**民主可争辩性（contestability）**约束，公民不仅有权要求政府给出理由（explainability），更必须拥有在发生错误裁决时通过有效异议获得实质纠正的救济渠道（appeal）。我们的最后三条定理揭示了可争辩性与可解释性之间的深刻非对称性：

1. 当制度满足完全可争辩性时，错误子类型上必定存在精确的挑战复审机制（`full_contestability_yields_correct_review`）；
2. 全状态挑战盲审精确成立，当且仅当挑战问答覆盖了所有目标分歧对（`correct_challenge_blind_review_exists_iff_coverage`）：

   $$
   \left(\exists \mathrm{review} : \mathrm{State} \to \mathrm{Outcome},\ \mathrm{ChallengeBlind}(\mathrm{ask}, \mathrm{review}) \land \forall s,\ \mathrm{review}(s) = \mathrm{required}(s)\right) \iff \left(\forall s, t,\ (\forall c,\ \mathrm{ask}(c,s) = \mathrm{ask}(c,t)) \implies \mathrm{required}(s) = \mathrm{required}(t)\right);
   $$

3. 但令人警醒的是，**可解释绝不等于可争辩**（`explainable_not_contestable`）——一个行政或算法决策规则可以在公共语言中 $100\%$ 透明可解释，却因案件记录与上诉渠道抹除了关键状态维度，导致受害者即便完全听懂了规则，也永远无法在上诉中推翻错误裁决！

::: {#thm-wphil-ch06-rights-contracts-and-republican-contestability .theorem lean="D5/S3/ConceptDynamics/Rights/FiniteActionRightsInvariance.finite_action_sequence_preserves_rights D5/S3/ConceptDynamics/Rights/ViolationEnforceabilityCriterion.violation_enforceability_criterion D5/S3/ConceptDynamics/Rights/ConflictRepairHittingSet.repair_hits_every_conflict_core D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete D5/S3/ConceptDynamics/Contestability/FullContestability.full_contestability_yields_correct_review D5/S3/ConceptDynamics/Contestability/InvisibleDefectUnrepairable.correct_challenge_blind_review_exists_iff_coverage D5/S3/ConceptDynamics/Appeal/ExplainableNotContestable.explainable_not_contestable" title="权利边际约束、冲突核碰集修复、社会契约精化与共和主义可争辩性定理"}
关于权利保护、社会契约核验、共和主义可争辩性与正当程序上诉，以下六项命题同时成立：

1. **诺齐克边际约束的有限序列不变性（`finite_action_sequence_preserves_rights`）**：若每个获准原子行动 $a$ 均保持权利安全集 $\mathrm{MapsTo}(\mathrm{act}(a), \mathrm{safe}, \mathrm{safe})$，则任意有限行动序列 $\mathrm{actions} : \mathrm{List}\,\mathrm{Action}$ 的折叠执行 $\mathrm{foldl}$ 亦满足 $\mathrm{MapsTo}(\cdot, \mathrm{safe}, \mathrm{safe})$。
2. **霍菲尔德侵权可强制执行判据（`violation_enforceability_criterion`）**：在非空事件空间上，存在精确日志执法器 $\mathrm{enforcer} : \mathrm{Log} \to \mathrm{Bool}$ 使 $\mathrm{violation} = \mathrm{enforcer} \circ \mathrm{auditLog}$，当且仅当 $\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{violation}), \mathrm{auditLog})$；在任何满足 $\mathrm{auditLog}(e) = \mathrm{auditLog}(e') \land \mathrm{violation}(e) \neq \mathrm{violation}(e')$ 的碰撞对上，任何执法器必在 $e$ 或 $e'$ 上出错。
3. **权利冲突修复的碰集必要条件（`repair_hits_every_conflict_core`）**：若权利集合的可满足性谓词 $\mathrm{Satisfiable}$ 向下封闭，且从权利集 $\mathrm{rights}$ 中移除修订集 $\mathrm{modified}$ 后恢复可满足（$\mathrm{Satisfiable}(\mathrm{rights} \setminus \mathrm{modified})$），则对任意不可满足子集（冲突核）$\mathrm{core} \subseteq \mathrm{rights}$（$\neg\mathrm{Satisfiable}(\mathrm{core})$），必有 $(\mathrm{modified} \cap \mathrm{core}).\mathrm{Nonempty}$。
4. **社会契约的假设—保障单调精化与核验碰撞不完备性（`strong_contract_refines_weak`, `verification_collision_contract_incomplete`）**：若 $A \subseteq A'$、$G' \subseteq G$ 且实现映射满足 $\forall i \in A',\ \mathrm{implementation}(i) \in G'$，则必有 $\forall i \in A,\ \mathrm{implementation}(i) \in G$；反之，若存在状态 $x, y$ 满足 $\mathrm{verification}(x) = \mathrm{verification}(y)$ 但 $\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$，则不存在契约映射 $\mathrm{contract}$ 使 $\mathrm{obligation} = \mathrm{contract} \circ \mathrm{verification}$。
5. **共和主义完全可争辩性复审与不可见缺陷判据（`full_contestability_yields_correct_review`, `correct_challenge_blind_review_exists_iff_coverage`）**：若制度满足 $\mathrm{FullyContestable}$，则在错误状态子类型上存在挑战选择函数与挑战盲复审映射 $\mathrm{review}$ 逐点精确恢复真实目标 $\mathrm{target}$；在全状态空间上，存在处处正确的挑战盲复审函数当且仅当挑战问答区分了每一对要求不同结果的状态（$\forall s, t,\ (\forall c,\ \mathrm{ask}(c,s) = \mathrm{ask}(c,t)) \implies \mathrm{required}(s) = \mathrm{required}(t)$）。
6. **公共可解释性与上诉可争辩性的严格分离（`explainable_not_contestable`）**：在四态空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上，存在决策规则读出 $\mathrm{ruleReadout}$、公共语言读出 $\mathrm{languageReadout}$、案卷读出 $\mathrm{caseReadout}$、上诉读出 $\mathrm{appealReadout}$ 与应得结果 $\mathrm{target}$，使得规则在公共语言中完全可解释（$\mathrm{Refines}(\mathrm{ruleReadout}, \mathrm{languageReadout})$），但 $\mathrm{target}$ 无法通过案卷与上诉的联合证据分解（$\neg\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{target}), \mathrm{conceptJoin}(\mathrm{caseReadout}, \mathrm{appealReadout}))$），且存在两状态具有相同的案卷与上诉记录却要求相反的目标结果。
:::

::: proof
第 1 项对列表 $\mathrm{actions}$ 作结构归纳。第 2 项由充分性因子分解定理及碰撞对上常值输出的鸽巢矛盾导出。第 3 项中，若 $\mathrm{modified} \cap \mathrm{core} = \varnothing$，则 $\mathrm{core} \subseteq \mathrm{rights} \setminus \mathrm{modified}$，由向下封闭性知 $\mathrm{core}$ 可满足，与 $\neg\mathrm{Satisfiable}(\mathrm{core})$ 矛盾。第 4 项前半部分由子集包含链 $i \in A \implies i \in A' \implies \mathrm{implementation}(i) \in G' \implies \mathrm{implementation}(i) \in G$ 给出，后半部分由复合函数相等蕴含同核导出。第 5 项前半部分由选择公理从每个错误状态的非空有效挑战集中选取见证，后半部分由商集良定义性证明。第 6 项在 $\mathrm{Bool} \times \mathrm{Bool}$ 上取第一坐标为规则、语言与案卷读出，取常值假为上诉读出，取第二坐标为真实目标，在 $(\mathrm{false},\mathrm{false})$ 与 $(\mathrm{false},\mathrm{true})$ 上直接验证分离。完整证明由 Lean 内核检查。
:::

::: {#ex-wphil-ch06-nagel-driver-luck-and-explainable-uncontestable .example title="内格尔鲁莽司机道德运气商坍缩与“可解释却不可上诉”四态算例手算"}
我们通过两个显式算例，直观演练定理 [@thm-wphil-ch06-agency-is-ought-moral-luck-and-role-symmetry] 的道德运气商坍缩与定理 [@thm-wphil-ch06-rights-contracts-and-republican-contestability] 的“可解释却不可争辩”反例：

1. **内格尔鲁莽司机的结果运气与最大控制相容商坍缩**：
   按照内格尔（1976）的经典案例，设情境空间 $X = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}, x_{\mathrm{careful}}\}$ 包含三种驾车情境：

   - $x_{\mathrm{safe}}$：司机甲未检查刹车鲁莽驾驶（控制读出 $c(x_{\mathrm{safe}}) = \mathtt{Reckless}$），但街上恰好没有行人，平安到家（结果导向的道德/法律评价 $e(x_{\mathrm{safe}}) = \mathtt{MinorFault}$）；
   - $x_{\mathrm{hit}}$：司机乙作出完全相同的鲁莽决定（控制读出 $c(x_{\mathrm{hit}}) = \mathtt{Reckless}$），但路口恰好有行人横穿，造成严重伤亡（结果评价 $e(x_{\mathrm{hit}}) = \mathtt{SevereGuilt}$）；
   - $x_{\mathrm{careful}}$：司机丙谨慎检查刹车并遵守交规（控制读出 $c(x_{\mathrm{careful}}) = \mathtt{Careful}$），平安到家（结果评价 $e(x_{\mathrm{careful}}) = \mathtt{Blameless}$）。

   | 驾车情境 $x \in X$ | 控制读出 $c(x)$ | 结果敏感评价 $e(x)$ | 最大控制相容商 $\mathrm{fairEvaluation}(x)$ |
   | :--- | :---: | :---: | :---: |
   | $x_{\mathrm{safe}}$（鲁莽未撞人） | $\mathtt{Reckless}$ | $\mathtt{MinorFault}$ | $[x_{\mathrm{safe}}] = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$ |
   | $x_{\mathrm{hit}}$（鲁莽撞伤人） | $\mathtt{Reckless}$ | $\mathtt{SevereGuilt}$ | $[x_{\mathrm{hit}}] = \{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$ |
   | $x_{\mathrm{careful}}$（谨慎守规） | $\mathtt{Careful}$ | $\mathtt{Blameless}$ | $[x_{\mathrm{careful}}] = \{x_{\mathrm{careful}}\}$ |

   由于 $c(x_{\mathrm{safe}}) = c(x_{\mathrm{hit}}) = \mathtt{Reckless}$ 而 $e(x_{\mathrm{safe}}) \neq e(x_{\mathrm{hit}})$，$(x_{\mathrm{safe}}, x_{\mathrm{hit}})$ 构成了显式的**道德运气见证**（$\mathrm{MoralLuckWitness}(c, e)$），故结果评价 $e$ 违反康德控制原则。当我们构造最大控制相容评价 $\mathrm{fairEvaluation}(e, c)$ 时，等价核 $\mathrm{fairKernel}$ 将一切满足 $e(x) = e(y) \lor c(x) = c(y)$ 的状态粘合在同一等价类中：于是 $x_{\mathrm{safe}}$ 与 $x_{\mathrm{hit}}$ 被强制合并为同一个等价类 $\{x_{\mathrm{safe}}, x_{\mathrm{hit}}\}$（对应纯粹针对“鲁莽意愿/行为本身”的康德式归责），而 $x_{\mathrm{careful}}$ 保持为独立等价类 $\{x_{\mathrm{careful}}\}$。
2. **“100% 可解释却 0% 可上诉”的行政/算法裁决算例**：
   设案件全状态为 $x = (b_1, b_2) \in \mathrm{Bool} \times \mathrm{Bool}$，其中 $b_1$ 是行政表格登记的表面特征，$b_2$ 是决定当事人实质权益的真实隐含事实（故应得裁决目标为 $\mathrm{target}(b_1, b_2) = b_2$）。行政机关公布的规则是 $\mathrm{publicRule}(b_1, b_2) = b_1$，公共语言解释读出也是 $\mathrm{languageReadout}(b_1, b_2) = b_1$——因此规则在公共语言中是**完全透明、无黑箱可解释的**（$\mathrm{publicRule} = \mathrm{id} \circ \mathrm{languageReadout}$）。然而，案卷记录 $\mathrm{coarseCase}(b_1, b_2) = b_1$ 只采集了第一坐标，而形式主义的上诉程序 $\mathrm{noAppealEvidence}(b_1, b_2) = \mathrm{false}$ 不允许引入新的案外事实证据。比较两个当事人状态 $x_1 = (\mathrm{false}, \mathrm{false})$ 与 $x_2 = (\mathrm{false}, \mathrm{true})$：

   - 他们的实质应得结果截然相反：$\mathrm{target}(x_1) = \mathrm{false} \neq \mathrm{true} = \mathrm{target}(x_2)$；
   - 但他们在“案卷 + 上诉”联合接口下的证据完全相同：$(\mathrm{coarseCase}(x_1), \mathrm{noAppealEvidence}(x_1)) = (\mathrm{false}, \mathrm{false}) = (\mathrm{coarseCase}(x_2), \mathrm{noAppealEvidence}(x_2))$。

   当事人 $x_2$ 被告知了极其清晰的官方解释（“因为你的表格第一项 $b_1 = \mathrm{false}$，按照公开规则裁定为 $\mathrm{false}$”），但在上诉庭上，由于渠道拒绝读取 $b_2$，没有任何复审函数能将 $x_2$ 与 $x_1$ 区分开并纠正其冤屈。
:::

::: {#rem-wphil-ch06-kant-williams-nagel-rawls-pettit-literature .remark title="经典文献定位与形式化证据边界"}
本章将亚里士多德《尼各马可伦理学》、休谟《人性论》（1739）、康德《道德形而上学奠基》（1785）、霍菲尔德《司法推理中应用的基本法律概念》（1919）、安斯康姆《意图》（1957）、戴维森《行动、理由与原因》（1963）、罗尔斯《正义论》（1971）、诺齐克《无政府、国家与乌托邦》（1974）、威廉斯与内格尔《道德运气》（1976）、德沃金《认真对待权利》（1977）、布拉特曼《意图、计划与实践理性》（1987）、佩蒂特《共和主义》（1997）与斯坎伦《我们彼此负有什么义务》（1998）中的核心论证转化为 Lean 4 定理。在证据边界上：

- 第一，`external_prediction_compatible_with_reflective_autonomy`、`appended_record_shrinks_consistent_actions`、`finite_action_sequence_preserves_rights`、`strong_contract_refines_weak`、`verification_collision_contract_incomplete` 与 `correct_challenge_blind_review_exists_iff_coverage` 共六条核心定理都是对显式模型或给定谓词的结构陈述，它们的公理依赖以书末账本为准，账本未记录者标为“公理依赖未知”（见[附录 A](appendix-a.md)）；
- 第二，角色置换轨道分解定理严格刻画了身份标签置换下的对称公正性（impartiality under role relabeling），至于康德定言命令中关于“准则能否无矛盾地被意欲为普遍自然律”的实质价值权衡，以及罗尔斯原初状态中关于风险规避与差别原则的分配正义论证，则属于需要作为规范前提输入到准入谓词或契约保障集 $G$ 中的实质哲学判断。在接下来的[终章](coda.md)中，我们将汇总全书六章的方法论脉络，并考察当制度规则发生宪制自指、否决死锁与信息俘获时的终极结构边界。
:::
