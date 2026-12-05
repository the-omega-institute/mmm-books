# 6.2 孟子知命立命与王充论衡：同预测异最优决策与控制边界下的理性作为

> *“莫非命也，顺受其正；是故知命者不立乎严墙之下。尽其道而死者，正命也；桎梏死者，非正命也。”* —— 《孟子·尽心上》

在上一节中，我们从信息论与概念等价核的角度阐明了有限未来预测窗口的最小充分性及其分辨率边界。现在，我们直面中国古典哲学关于“命”与“主体理性作为”的核心命题：**即便观察者面对某种给定的预测分布或外部境遇，客观预测究竟如何转化为理性的行动决断？人应当如何在不可控的外在命运与完全可控的内在心性之间划定“正命”的界限？**

从《孟子·尽心上》（7A.1–2）的“知命—立命—正命”三联论，到荀子《天论》“制天命而用之”与东汉王充《论衡》对迷信宿命论的系统批判，中国先哲早已洞察到预测信息与主体决断之间的三层严格的数学结构：

1. **同预测异最优决策与预测—决策充分性分离**：为什么精确的客观预测绝不等于宿命论？**同预测异最优定理**（`same_prediction_opposite_unique_optima` 与 `arbitrary_prediction_opposite_unique_optima`）证明：哪怕在任意给定的同一套预测概率分布（PMF 接口）下，只要决策主体的价值损失函数不同（如孟子之“义”与功利之“利”），其期望损失最小化就会在每一个状态处给出**严格相反且各自唯一的布尔最优行动**（$\{\mathrm{false}\}$ 与 $\{\mathrm{true}\}$）！反之，对于一个固定的价值损失尺度，决定预测分布虽然足以决定最优行动集（`prediction_law_sufficiency_implies_decision_sufficiency`），但**决定最优行动甚至根本不需要完整预测整个收益分布**（`decision_sufficiency_without_full_prediction`）——当不同状态下各有一套截然不同的收益曲线却共享同一个占优行动（如“无论顺逆皆当修身守正”）时，常数读出即足以决定最优行动！
2. **控制原则（Control Principle）、最大控制相容评价商与外在预测下的反思自主性**：孟子区分“尽其道而死（正命）”与“桎梏死（非正命）”、王充《论衡·命禄》区分“操行（内生控制）”与“遭遇（外在运气）”，在代数上对应着**道德运气下降判据**（`moral_luck_descent_iff`）：一个评价函数 $e$ 能穿过主体的控制读出 $c$ 分解，当且仅当不存在两个控制读出相同而评价不同的状态。当一个原本掺杂了外在运气的评价读出 $E$ 与控制读出 $C$ 并存时，**有效最大控制相容评价定理**（`maximal_control_compatible_evaluation`）证明：由两者等价核之并（Join，$\ker(E) \vee \ker(C)$）导出的商读出，是同时穿过评价与控制的最精细（极大）有效评价！不仅如此，**外部预测与反思自主相容定理**（`external_prediction_compatible_with_reflective_autonomy`）还证明：即便主体的内在理由读出穿过外部可观测读出分解，主体依然可以同时满足行动可用性、内在核准（approval）以及在自我反思映射下的不变量稳定性！
3. **带弃权的二元最优决断、安全相容分划、必胜域外无保证补救与四重不确定性独立定理**：在《孟子》“知命者不立乎严墙之下”的审慎决策中，当后验概率 $p \in [0, 1]$ 落在中间模糊区间 $(\lambda, 1 - \lambda)$（其中弃权代价 $0 < \lambda < 1/2$）时，理性主体应当选择**暂缓决断／弃权（`none`，即“君子于其所不知，盖阙如也”）**，仅在边界区间 $p \le \lambda$ 或 $p \ge 1 - \lambda$ 时果断抉择（`optimal_binary_answer_with_abstention`）。同时，规模为 $k$ 的观测字母表能支撑确定性安全策略当且仅当存在具有公共合法行动的安全相容 $k$-分划（`supports_deterministic_safe_policy_iff_safe_compatible_partition`）；而在有限步必胜可达域的并集之外，没有任何有界策略能保证化险为夷（`no_guaranteed_remedy_outside_winning_region`）。最后，认知（epistemic）、偶然（aleatoric）、模型（model）与规范（normative）四类不确定性在有限布尔构造下可实现全部 $2^4 = 16$ 种真值组合（`four_uncertainties_have_all_truth_profiles`），彻底澄清了命理与决策中四类不确定性的正交独立性。

---

## 6.2.1 同预测异最优定理与无需完整预测的决策充分性

宿命论的根本迷思，在于把“对未来状态分布的预测接口 $P$”混同于“主体的最优行动映射 $a^*$”。在形式化决策理论中，行动 $a \in A$ 的期望损失由预测分布 $P(x)$ 与主体的价值损失函数 $L(a, \omega)$ 共同决定。下面的四项定理完整刻画了预测接口与最优决策之间的双向逻辑关系。

::: {.definition #def-xuan-ch06-s02-predictive-decision-and-control-compatible-evaluation title="预测概率接口、最大控制相容评价商、带弃权二元决策与四维不确定性"}
（**MODEL**）在概念动力学、概率测度决策与受控系统中，定义以下四项核心结构：

1. **预测 PMF 接口与期望损失极小化集**：设状态空间为 $X$，可测结果空间为 $\Omega$（单点集可测），行动集为 $A$。预测接口 $P : X \to \mathrm{PMF}(\Omega)$ 为每个状态 $x \in X$ 指派结果空间上的概率质量函数；在损失函数 $L : A \to \Omega \to \mathbb{R}$ 下，状态 $x$ 的最优行动集为使期望损失积分 $\mathbb{E}_{\omega \sim P(x)}[L(a, \omega)]$ 达到最小的行动集合 $\mathrm{OptimalSet}(P, L, x) \subseteq A$。
2. **控制下降与最大控制相容商读出（Maximal Control-Compatible Quotient）**：对有效（满射）评估读出 $E : X \to V$ 与有效控制读出 $C : X \to U$，若 $E$ 穿过 $C$ 分解（$\ker(C) \subseteq \ker(E)$），则称 $E$ 满足**无道德运气控制下降**；在一般情形下，以两者的等价核在等价关系格中的并（传递闭包 $\ker(E) \vee \ker(C)$）构造商映射 $Q_{\max} : X \to X / (\ker(E) \vee \ker(C))$，称为最大控制相容有效评价。
3. **带弃权的二元贝叶斯行动选择器（`preferredBinaryAction`）**：对后验概率 $p \in [0, 1]$ 与弃权代价 $\lambda \in (0, 1/2)$，可选行动为 $\mathrm{Option}(\mathrm{Bool}) = \{\mathrm{some\ false},\, \mathrm{none},\, \mathrm{some\ true}\}$（其中 $\mathrm{none}$ 表示审慎弃权／待机），选择器返回最小化后验风险的行动。
4. **安全相容分划（`SafeCompatiblePartition`）与四类不确定性真值谱**：对合法行动集映射 $\mathrm{legal} : X \to \mathcal{P}(A)$ 与字母表大小 $k \in \mathbb{N}$，若状态空间存在基数不超过 $k$ 的分划且每一分划块内均存在公共合法行动，则称其具有安全相容 $k$-分划；四维不确定性谱则由认知不确定性（证据非单射）、偶然不确定性（同一状态行动下未来支撑集含多个结果）、模型不确定性（相容模型给出不同预测）与规范不确定性（不同价值学说对行动偏好逆转）四个布尔谓词构成。
:::

上述定义把预测、价值、控制边界与不确定性分类整合为一套严密的决策代数。下面我们先给出预测与最优决策之间关系的四项核心定理。

::: {.theorem #thm-xuan-ch06-s02-opposite-optima-and-decision-sufficiency title="任意预测下的相反唯一最优行动定理、预测律决策充分性与无完整预测决策充分性定理" lean="D5/S3/ConceptDynamics/Decision/SamePredictionOppositeOptima.same_prediction_opposite_unique_optima D5/S3/ConceptDynamics/Decision/ArbitraryPredictionOppositeOptima.arbitrary_prediction_opposite_unique_optima D5/S3/ConceptDynamics/Decision/PredictionLawDecisionSufficiency.prediction_law_sufficiency_implies_decision_sufficiency D5/S3/ConceptDynamics/DecisionValue/DecisionWithoutFullPrediction.decision_sufficiency_without_full_prediction"}
在预测决策与收益价值模块中，以下四项定理成立：

1. **同一预测接口下的相反唯一最优行动（`same_prediction_opposite_unique_optima`）**：在布尔状态空间与单点结果空间上，存在同一个预测 PMF 接口及布尔行动上的两个损失函数，使得两者在每一个状态处的期望损失极小化集分别为单点集 $\{\mathrm{false}\}$ 与 $\{\mathrm{true}\}$。
2. **任意预测 PMF 接口下的相反唯一最优行动（`arbitrary_prediction_opposite_unique_optima`）**：对单点可测结果类型上的**任意**预测 PMF 接口，存在两个与结果无关的 $0$–$1$ 布尔行动损失函数，它们在该同一预测接口下的所有状态处分别给出严格相反的唯一布尔极小化子 $\{\mathrm{false}\}$ 与 $\{\mathrm{true}\}$。
3. **预测律充分性蕴含决策充分性（`prediction_law_sufficiency_implies_decision_sufficiency`）**：在固定损失函数与单点可测结果类型下，任何能够决定预测 PMF 的读出接口，也必然决定各行动损失的期望积分剖面以及最小化该剖面的最优行动集。
4. **无需完整收益预测的决策充分性（`decision_sufficiency_without_full_prediction`）**：在给定的两状态、两行动收益表中，常数概念读出足以决定两个状态下的收益最大化最优行动集（$\mathrm{Refines}(\mathrm{optimalActions}, \mathrm{constantConcept})$），尽管完整收益剖面在两个状态之间严格变化（$\neg\mathrm{Refines}(\mathrm{fullPayoffProfile}, \mathrm{constantConcept})$）。
:::

::: {.proof}
第 1 项（`same_prediction_opposite_unique_optima`）与第 2 项（`arbitrary_prediction_opposite_unique_optima`）利用概率测度的归一性 $\sum_{\omega} P(x)(\omega) = 1$：对任意预测接口 $P$，取损失函数 $L_1(a, \omega) := \mathbf{1}_{a = \mathrm{true}}$（惩罚盲目妄动）与 $L_2(a, \omega) := \mathbf{1}_{a = \mathrm{false}}$（惩罚消极退缩），则对一切状态 $x$，在 $L_1$ 下 $\mathrm{false}$ 的期望损失为 $0 < 1$（唯一极小化集为 $\{\mathrm{false}\}$），而在 $L_2$ 下 $\mathrm{true}$ 的期望损失为 $0 < 1$（唯一极小化集为 $\{\mathrm{true}\}$）。第 3 项（`prediction_law_sufficiency_implies_decision_sufficiency`）由函数复合传递性证明：既然期望损失剖面与极小化子集仅通过预测分布 $P(x)$ 依赖于状态 $x$，任何决定 $P(x)$ 的读出自然通过复合决定期望损失剖面与最优行动集。第 4 项（`decision_sufficiency_without_full_prediction`）在两状态收益表中直接核验两个状态虽有不同收益数值却拥有同一个唯一占优行动，故最优行动集为常值映射（穿过常数读出分解），而完整收益剖面非常值（不穿过常数读出分解）。完整证明由 Lean 内核检查。
:::

这一组四联定理从正反两面彻底解构了“知命即宿命”的逻辑谬误：

- **为何精确预测不锁死行动（第 (1)、(2) 款）**：即使天象、历法或博弈模型给出了完全确定的预测分布 $P(x)$，不同价值取向的主体（君子之义与小人之利）在面对同一分布时，其唯一最优行动可以处处相反。
- **为何道德修身无需算尽天机（第 (3)、(4) 款）**：当某种行动准则（如孟子之“居仁由义”或荀子之“强本节用”）在不同外在状态下均严格占优时，最优行动集 $\mathrm{optimalActions}$ 关于常数概念读出已经是充分的，根本不需要去窥测完整的外在收益剖面 $\mathrm{fullPayoffProfile}$！

---

## 6.2.2 孟子“正命”控制原则、最大控制相容评价商与反思自主性

孟子曰：“尽其道而死者，正命也；桎梏死者，非正命也。”王充《论衡·命禄》亦力辨“操行”与“遭遇”之别：一个人是否修身尽道、是否犯罪受桎梏，属于主体自身的控制读出 $C(x)$；而修身者是否遭遇天灾疫疠，则属于外在偶然运气。如果我们要求一套道德或人生评价体系遵循**控制原则**（Control Principle，即“绝不因主体无法控制的外在运气差异而对相同操行作出不同评判”），那么评价读出 $E$ 与控制读出 $C$ 必须满足怎样的代数关系？当原初评价 $E$ 含有外在运气噪声时，如何提取其中最大可保留的控制相容成分？

此外，宿命论与决定论争辩中常有一个哲学疑问：**如果一个旁观者（或命理推步模型）能够从外部观测读出预测主体的行动，这是否就剥夺了主体的“反思自主性（Reflective Autonomy）”？** 下面的定理（`external_prediction_compatible_with_reflective_autonomy`）给出严格的肯定相容证明：外部可预测性与主体基于内在理由（Reason）作决断、并在自我反思下保持核准稳定，在数学上完全相容！

::: {.theorem #thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient title="道德运气下降充要判据、有效最大控制相容评价商泛性质与外部预测—反思自主相容定理" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/MoralLuck/EffectiveMaximalControlCompatibleEvaluation.maximal_control_compatible_evaluation D5/S3/ConceptDynamics/Agency/ExternalPredictionReflectiveAutonomy.external_prediction_compatible_with_reflective_autonomy"}
在道德运气控制边界与主体反思自主性模块中，以下三项定理成立：

1. **有限类型上的道德运气下降充要判据（`moral_luck_descent_iff`）**：对有限状态、控制与评价类型（其中状态空间非空），评价读出穿过控制读出分解，当且仅当不存在两个具有相同控制读出却具有不同评价的状态。
2. **有效最大控制相容评价的泛性质（`maximal_control_compatible_evaluation`）**：对任意有效（满射）评价读出 $E$ 与有效控制读出 $C$，状态空间关于两者等价核之并（Join，$\ker(E) \vee \ker(C)$）的商读出同时穿过 $E$ 与 $C$ 分解；且任何同时穿过 $E$ 与 $C$ 分解的有效读出，都必然穿过这一商读出分解。
3. **外部预测与反思自主性的相容定理（`external_prediction_compatible_with_reflective_autonomy`）**：

   - **理由策略的外部因子分解**：对任意状态、理由、外部观测与行动类型，若内在理由读出 $\mathrm{reason}$ 穿过外部读出 $\mathrm{external}$ 分解（$\mathrm{Refines}(\mathrm{reason}, \mathrm{external})$），则存在因子映射 $\mathrm{factor} : \mathrm{External} \to \mathrm{Reason}$ 使得 $\mathrm{reason} = \mathrm{factor} \circ \mathrm{external}$，且任意基于理由的行动策略 $\mathrm{policy} : \mathrm{Reason} \to \mathrm{Action}$ 均满足 $\mathrm{policy} \circ \mathrm{reason} = (\mathrm{policy} \circ \mathrm{factor}) \circ \mathrm{external}$；
   - **反思核准与稳定性共存见证**：在布尔状态空间上，存在内在理由与外部读出、策略映射、可用行动集 $\mathrm{available}$、核准关系 $\mathrm{approves}$、反思自映射 $\mathrm{reflect}$ 及实际状态 $\mathrm{actual}$，使得行动既可由外部读出预测，又完全由内在理由驱动，且在当前状态与反思后状态下同时满足行动可用、主体内在核准与反思行动不变性（$\mathrm{action}(\mathrm{reflect}(\mathrm{actual})) = \mathrm{action}(\mathrm{actual})$）。
:::

::: {.proof}
第 1 项（`moral_luck_descent_iff`）由有限非空集上的商映射分解直接给出：$\ker(C) \subseteq \ker(E)$ 与纤维常值性等价。第 2 项（`maximal_control_compatible_evaluation`）在等价关系完备格中考察核包含关系：一个有效读出 $R$ 同时穿过 $E$ 和 $C$ 分解，当且仅当 $\ker(E) \subseteq \ker(R)$ 且 $\ker(C) \subseteq \ker(R)$，这按上确界（Join）的泛性质等价于 $\ker(E) \vee \ker(C) \subseteq \ker(R)$，即 $R$ 穿过商读出 $X / (\ker(E) \vee \ker(C))$ 分解。第 3 项（`external_prediction_compatible_with_reflective_autonomy`）利用函数复合结合律 $(\mathrm{policy} \circ \mathrm{factor}) \circ \mathrm{external} = \mathrm{policy} \circ (\mathrm{factor} \circ \mathrm{external})$，并在 $\mathrm{Bool}$ 上显式构造满足全部七项合取条件的反思不动点见证。完整证明由 Lean 内核检查。
:::

这一组定理从代数商空间与函数分解的高度，回答了孟子“正命”学说的两个核心哲学问题：

- **如何从混杂运气的世俗成败中提炼“正命”（第 (1)、(2) 款）**：当世俗评价 $E$ 将同属“尽道守义”控制纤维的颜回与显达者区别对待时，等价核并运算 $\ker(E) \vee \ker(C)$ 自动将所有通过相同控制纤维相连的状态黏合为同一个“正命”等价类，给出了不违背控制原则的最精细有效评价。
- **为何可被预测不等于丧失主体自由（第 (3) 款）**：一位君子“见义必为”虽然可被旁观者根据外部情境 $\mathrm{external}$ 准确预测，但该预测恰恰是通过其内在道义理由 $\mathrm{reason} = \mathrm{factor} \circ \mathrm{external}$ 传导实现的，且在主体自我反思 $\mathrm{reflect}$ 下完全自洽、自主核准！

孟子又区分两类追求：“求则得之，舍则失之，是求有益于得也，求在我者也；求之有道，得之有命，是求无益于得也，求在外者也。”什么情形下“求无益于得”？下面的定理给出一个充分条件：若当下每一个可行行动都不改变某个概念读出，那么由这个概念算出的结果对一切可行行动保持不变，任何别的结果都无法靠可行行动达到。

::: {.theorem #thm-xuan-ch06-s02-invariant-concept-precludes-remedy title="不变概念排除结果补救定理" lean="D5/S3/ConceptDynamics/Control/InvariantConceptPrecludesOutcomeRemedy.invariant_concept_precludes_outcome_remedy"}
设 $\mathrm{allowed} \subseteq \mathrm{Action}$ 为可行行动集，$\mathrm{step} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 为行动转移，$\mathrm{concept} : \mathrm{State} \to \mathrm{ConceptValue}$ 为概念读出，$\mathrm{evaluate} : \mathrm{ConceptValue} \to \mathrm{Outcome}$ 为结果评价，$\mathrm{actual} \in \mathrm{State}$ 为实际状态。若对每个 $a \in \mathrm{allowed}$ 都有 $\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$，则：

1. 对每个 $a \in \mathrm{allowed}$，$\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$；
2. 对每个 $\mathrm{desired} \neq \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$，不存在 $a \in \mathrm{allowed}$ 使 $\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{desired}$。
:::

::: {.proof}
第 1 款把假设两边同时代入 $\mathrm{evaluate}$ 即得。第 2 款设有可行行动 $a$ 达到 $\mathrm{desired}$，由第 1 款，该结果就等于 $\mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$，与 $\mathrm{desired}$ 不等于它矛盾。完整证明由 Lean 内核检查。
:::

在这一读法下，“在外者”是所有可行行动都保持不变的概念，“命”是由它决定的结果；对这样的结果，再努力的“求”也只能得到原来的值。把孟子的“命”读作这种不变量，属诠释模型（`MODEL`）；定理本身只说明，结果若只经由一个不受可行行动影响的读出而定，就不可能用这些行动补救。

---

## 6.2.3 审慎弃权区间、最小安全观测字母表、必胜域外无补救与四重不确定性独立

在复杂的现实境遇中，孟子强调“知命者不立乎严墙之下”，孔子强调“多闻阙疑，慎言其余”；荀子《天论》与王充《论衡》则进一步区分了“人不知（认知局限）”、“偶会（客观随机）”、“术数歧说（模型分歧）”与“义利之争（规范价值分歧）”。下面的四项定理为这四个维度的实践智慧给出了精确的数学界定。

::: {.theorem #thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties title="带弃权二元最优行动区间定理、最小安全观测分划判据、必胜域外无保证补救与四重不确定性独立定理" lean="D5/S3/ConceptDynamics/DecisionValue/OptimalBinaryAbstention.optimal_binary_answer_with_abstention D5/S3/ConceptDynamics/Agency/MinimumSafeObservationAlphabet.supports_deterministic_safe_policy_iff_safe_compatible_partition D5/S3/ConceptDynamics/Control/NoGuaranteedRemedyOutsideWinningRegion.no_guaranteed_remedy_outside_winning_region D5/S3/ConceptDynamics/Uncertainty/FourWayIndependence.four_uncertainties_have_all_truth_profiles"}
在审慎弃权决策、安全观测分划、受控可达域边界与不确定性分类模块中，以下四项定理成立：

1. **带弃权代价的二元最优行动三区间定律（`optimal_binary_answer_with_abstention`）**：设后验概率 $p \in [0, 1]$，弃权代价满足 $0 < \lambda < 1/2$。则最优二元行动选择器 `preferredBinaryAction` 满足如下三分律：

   - **低概率果断否决**：若 $p \le \lambda$，则 $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{some\ false}$；
   - **中间模糊区审慎弃权（阙疑待机）**：若 $\lambda < p < 1 - \lambda$，则 $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{none}$；
   - **高概率果断采纳**：若 $1 - \lambda \le p$，则 $\mathrm{preferredBinaryAction}(p, \lambda) = \mathrm{some\ true}$。

2. **支撑确定性安全策略与安全相容分划等价（`supports_deterministic_safe_policy_iff_safe_compatible_partition`）**：对合法行动集映射 $\mathrm{legal} : X \to \mathcal{P}(A)$ 与观测字母表容量 $k \in \mathbb{N}$，存在字母表大小为 $k$ 的满射观测读出能支撑确定性一步安全策略，当且仅当状态空间存在大小为 $k$ 且每块均含公共合法行动的安全相容分划：

   $$
   \mathrm{SupportsDeterministicSafePolicy}(\mathrm{legal}, k) \;\Longleftrightarrow\; \mathrm{SafeCompatiblePartition}(\mathrm{legal}, k).
   $$

3. **有限视界必胜域外无保证补救策略（`no_guaranteed_remedy_outside_winning_region`）**：在受控系统 $\mathrm{system}$ 与目标集 $\mathrm{goal} \subseteq \mathrm{State}$ 中，若状态 $s$ 落在所有有限步必胜域的并集之外（$s \notin \bigcup_{n \in \mathbb{N}} \mathrm{winningRegion}(\mathrm{system}, \mathrm{goal}, n)$），则不存在任何有限步数 $n$ 的有界可达策略 $\mathrm{BoundedReachStrategy}$ 能保证从 $s$ 抵达目标；即便给定一个原本处于目标集内的反事实目标状态 $\mathrm{counterfactual} \in \mathrm{goal}$，从 $s$ 出发也同样不存在任何有界保证补救策略。
4. **认知、偶然、模型与规范四重不确定性的 $16$ 种真值谱完备独立实现（`four_uncertainties_have_all_truth_profiles`）**：对任意给定的四维布尔真值剖面 $\mathrm{profile} : \mathrm{Fin}(4) \to \mathrm{Bool}$（共 $2^4 = 16$ 种组合），存在显式构造的有限布尔证据、未来支撑关系、相容模型预测与价值偏好关系，使得认知不确定性（$\mathrm{epistemicUncertainty}$）、偶然不确定性（$\mathrm{aleatoricUncertainty}$）、模型不确定性（$\mathrm{modelUncertainty}$）与规范不确定性（$\mathrm{normativeUncertainty}$）的真假恰好逐项等于 $\mathrm{profile}(0), \mathrm{profile}(1), \mathrm{profile}(2), \mathrm{profile}(3)$。
:::

::: {.proof}
第 1 项（`optimal_binary_answer_with_abstention`）比较三种行动的后验错误风险：选 $\mathrm{some\ false}$ 的期望风险为 $p$，选 $\mathrm{some\ true}$ 的期望风险为 $1 - p$，选弃权 $\mathrm{none}$ 的固定代价为 $\lambda \in (0, 1/2)$；由于 $\lambda < 1 - \lambda$，在 $[0, \lambda]$ 上 $p \le \lambda < 1 - p$，在 $(\lambda, 1 - \lambda)$ 上 $\lambda < \min(p, 1 - p)$，在 $[1 - \lambda, 1]$ 上 $1 - p \le \lambda < p$，直接导出三区间最优解。第 2 项（`supports_deterministic_safe_policy_iff_safe_compatible_partition`）利用满射读出 $O : X \to \mathrm{Fin}(k)$ 与状态空间 $k$-分划的双射对应：每个纤维 $O^{-1}(i)$ 拥有公共合法行动 $\pi(i) \in \bigcap_{x \in O^{-1}(i)} \mathrm{legal}(x)$ 当且仅当对应的 $k$-分划是安全相容的。第 3 项（`no_guaranteed_remedy_outside_winning_region`）由有限视界可达定理（$s \in \mathrm{winningRegion}(n) \iff \mathrm{BoundedReachStrategy}(n, s)$）对一切 $n \in \mathbb{N}$ 取反即得，且反事实目标状态的存在性无法改变当前状态 $s$ 的不可达性。第 4 项（`four_uncertainties_have_all_truth_profiles`）将四个维度的构造相互解耦（证据映射仅依赖 $\mathrm{profile}(0)$，未来多结果支撑仅依赖 $\mathrm{profile}(1)$，双模型预测分歧仅依赖 $\mathrm{profile}(2)$，双学说偏好反转仅依赖 $\mathrm{profile}(3)$），从而对全部 $16$ 个布尔向量逐项验证等价。完整证明由 Lean 内核检查。
:::

[@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties] 第 (2) 款要求的是“纤维内有公共合法行动”，而不只是“每个状态各有合法行动”。两者的差别并非吹毛求疵：知命者之所以不立危墙之下，正因为他分不清墙会不会倒，只能选一个在两种情形下都安全的行动。下面的定理给出最小的反例，说明逐点合法推不出纤维安全。

::: {.theorem #thm-xuan-ch06-s02-epistemic-compulsion-witness title="认知强制见证：逐点合法不蕴含纤维安全" lean="D5/S3/ConceptDynamics/Decision/EpistemicCompulsionWitness.epistemic_compulsion_witness"}
存在观察读出 $\mathrm{observation} : \mathrm{Bool} \to \mathrm{Unit}$、合法关系 $\mathrm{legal} : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Prop}$ 与观察值 $z \in \mathrm{Unit}$，使得：

1. 每个状态都至少有一个合法行动：$\forall s,\; \exists a,\; \mathrm{legal}(s, a)$；
2. $\mathrm{legal}(s, a) \iff a = s$；
3. 每个状态的观察值都是 $z$；
4. 不存在在整个纤维 $\{s \mid \mathrm{observation}(s) = z\}$ 上处处合法的行动：$\neg\,\exists a,\; \forall s,\; \mathrm{observation}(s) = z \to \mathrm{legal}(s, a)$。
:::

::: {.proof}
取常值观察 $\mathrm{observation}(s) = ()$ 与 $\mathrm{legal}(s, a) :\iff a = s$。前三款直接成立。若有行动 $a$ 在整个纤维上合法，则 $a = \mathrm{false}$ 且 $a = \mathrm{true}$，矛盾。完整证明由 Lean 内核检查。
:::

两种状态在观察上无从区分，各自的合法行动又恰好相反，于是观察者手中没有任何确定性安全策略，尽管每个状态单独看都有路可走。由 [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties] 第 (2) 款，补救之道只能是加细观察、把这两个状态分进不同的纤维。

---

## 6.2.4 算例审计：最大控制相容评价商、审慎弃权阈值与四维不确定性解耦核验

我们在下面的算例中，通过有限手算演示如何从掺杂外在运气的世俗评价中提取最大控制相容评价商，计算带弃权代价的最优决断区间，并对照古典命理争议区分四类正交的不确定性。

::: {.example #ex-xuan-ch06-s02-zhengming-control-quotient-and-abstention-audit title="孟子“正命”最大控制相容商提取、审慎弃权阈值区间与四重不确定性手算审计"}
1. **从掺杂运气的评价 $E$ 与控制 $C$ 提取最大控制相容评价商 $Q_{\max}$**：
   设四状态空间 $X = \{x_1\text{（守义得禄）},\, x_2\text{（守义困厄）},\, x_3\text{（尽职受诬）},\, x_4\text{（桎梏受刑）}\}$。

   - **主体控制读出 $C$（操行边界）**：将状态分为三类等价核纤维：$\ker(C) = \bigl\{\{x_1, x_2\}\text{（君子守义）},\, \{x_3\}\text{（尽职无过）},\, \{x_4\}\text{（违法桎梏）}\bigr\}$；
   - **原始世俗评价 $E$（含运气与待遇）**：将 $x_1$ 评为“显达”，将 $\{x_2, x_3\}$ 同评为“失意”，将 $x_4$ 评为“凶咎”，故 $\ker(E) = \bigl\{\{x_1\},\, \{x_2, x_3\},\, \{x_4\}\bigr\}$。
   - 显然 $\ker(C) \not\subseteq \ker(E)$（因 $x_1, x_2$ 同属“君子守义”纤维，世俗评价却一显一晦），故 $E$ 违反控制原则。现在按 [@thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient]（第 (2) 款）计算两者等价核的并（传递闭包）：由于 $x_1 \sim_C x_2$ 且 $x_2 \sim_E x_3$，传递闭包将 $\{x_1, x_2, x_3\}$ 合并为一个等价类，得到最大控制相容等价核：

     $$
     \ker(Q_{\max}) = \ker(E) \vee \ker(C) = \bigl\{\{x_1,\, x_2,\, x_3\}\text{（正命：尽道无咎）},\; \{x_4\}\text{（非正命：桎梏自取）}\bigr\}.
     $$

     这一商读出 $Q_{\max}$ 精确对应《孟子·尽心上》“尽其道而死者，正命也；桎梏死者，非正命也”的二元正命分划——它剥离了 $x_1, x_2, x_3$ 之间的外在际遇差异，保留了同时相容于控制边界 $C$ 与评价结构 $E$ 的最精细理性判断！

2. **带弃权代价的二元审慎决断区间手算**：
   按 [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties]（第 (1) 款），设某险道渡河决策中，一旦判断失误（误判安全而覆舟，或误判危险而坐失救援良机）的归一化损失为 $1$，而暂缓渡河、派人探水（弃权待机 `none`）的固定时间成本为 $\lambda = 0.25 \in (0, 0.5)$。则三个后验概率区间的最优行动分别为：

   - 当安全概率 $p \le 0.25$ 时，风险 $\min(p, \lambda, 1-p) = p \le 0.25$，最优抉择为 $\mathrm{some\ false}$（果断不渡）；
   - 当安全概率处于模糊区间 $0.25 < p < 0.75$（如占得吉凶参半之 $p = 0.5$）时，强行选渡或退的期望风险均为 $0.5 > \lambda = 0.25$，此时唯一最优行动是 $\mathrm{none}$（阙疑待机、增派侦察以细化证据纤维）；
   - 当安全概率 $p \ge 0.75$ 时，风险 $1 - p \le 0.25$，最优抉择为 $\mathrm{some\ true}$（果断济河）。

3. **四重不确定性的正交解耦对照**：
   由 [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties]（第 (4) 款），传统占断中的争议可严格解耦为四个互不蕴含的独立布尔维度：

   | 不确定性维度 | 形式化数学定义 | 传统象数与命理实践中的典型场景 | 消除或应对的理性途径 |
   | :--- | :--- | :--- | :--- |
   | **认知不确定性**（Epistemic） | 证据读出非单射（$\neg\mathrm{Injective}(\mathrm{evidence})$） | 八字同盘而实情未明、信息采集不全 | 增补观测通道（细化等价核 $\ker(D)$） |
   | **偶然不确定性**（Aleatoric） | 同一状态行动下未来支撑集含 $\ge 2$ 种结果 | 王充所谓“偶会、遭历”之客观随机扰动 | 无法靠细化当下去除，需靠多步鲁棒安全策略抵御 |
   | **模型不确定性**（Model） | 两个相容推步模型对同一目标给出相反预测 | 纳甲、奇门或不同流派口诀对同一局推算分歧 | 用墨子“三表法”经验回测淘汰失效模型 |
   | **规范不确定性**（Normative） | 两个价值学说对行动 $u, v$ 的偏好次序严格反转 | 孟子“守义致命”与纵横家“趋利避害”的价值分歧 | 由主体自身的道德立命准则（损失函数 $L$）自主抉择 |
:::

::: {.remark #rem-xuan-ch06-s02-mencius-xunzi-wangchong-and-control-agency title="文献考据：荀子《天论》“制天命”、王充《论衡》反迷信与现代控制原则"}
在先秦至两汉的理性主义高峰中，《孟子·尽心上》奠定了道德主体性的内控边界（“修身以俟之，所以立命也”），《荀子·天论》进一步将自然运行（“天行有常，不为尧存，不为桀亡”）与人类社会治理的控制策略彻底分开，提出“大天而思之，孰与物畜而制之！从天而颂之，孰与制天命而用之！”到了东汉，王充在《论衡》（《命禄》《气寿》《偶会》《卜筮》《辨祟》诸篇）中，以系统的经验反例批判了当时流行的“吉凶祟祸皆由鬼神与日辰禁忌所定”的迷信观念，指出卜筮与时日符号充其量只是有限的态势参考，而人的寿夭穷达是内生禀赋操行与外在客观偶然（“偶会”）交织的产物。本节的 [@thm-xuan-ch06-s02-opposite-optima-and-decision-sufficiency]、[@thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient] 与 [@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties] 将这一深邃的古典理性传统铸造为经过形式化验证的数学定理：预测绝不替代价值决断，控制商映射精确剥离外在道德运气，而在四重独立不确定性面前，审慎的边界识别与安全分划才是“知命立命”的真正科学内核。
:::
