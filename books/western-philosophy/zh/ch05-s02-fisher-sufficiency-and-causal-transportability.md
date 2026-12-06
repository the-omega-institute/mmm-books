# 5.2 费希尔充分统计量、信息无损压缩与跨总体外部效度迁移

在[第 5.1 节](ch05-s01-duhem-quine-underdetermination-and-crucial-tests.md)中，我们确定了实验套件在何时足以切开竞争假说的观察等价核。当实验观测数据已经采集完毕后，科学哲学面临另外两项同等根本的方法论挑战：第一，研究者在将高维原始观测记录压缩为低维统计摘要或宏观状态时，怎样保证对目标科学结论**毫无信息损失**（罗纳德·费希尔 R. A. Fisher 与耶日·奈曼 Jerzy Neyman 的充分统计量理论）？第二，在受控实验室、源总体或当前历史行为策略（on-policy）下获得的因果效应与预测规律，满足什么精确条件才能合法地外推并**迁移（transport）**到外部目标总体、新干预策略（off-policy）或宏观动力学层级（南希·卡特赖特 Nancy Cartwright 的外部效度批判与朱迪亚·珀尔 Judea Pearl、伊莱亚斯·巴伦博伊姆 Elias Bareinboim 的跨总体可迁移性理论）？本节用商分解、脱策残差核与测量非扰动交换律统一回答这两个问题。

## 5.2.1 费希尔—奈曼充分性因子分解、目标相对性与最小预测信念商

1922 年，费希尔在《论理论统计学的数学基础》（"On the Mathematical Foundations of Theoretical Statistics"）中提出：一个统计量若吸纳了样本中关于未知参数的全部信息，使得在给定该统计量的条件下样本的条件分布不再依赖未知参数，则该统计量是**充分的（sufficient）**。1935 年，奈曼与哈尔莫斯—萨维奇（Halmos & Savage, 1949）进一步将其刻画为密度函数的因子分解定理。在更普遍的确定性与概率概念动力学中，倘若我们将原始高维状态或完整历史空间记为 $X$，将实验者提取的数据摘要（统计量或宏观读出）记为 $q_C : X \to B$，并将科学查询目标记为 $T : X \to Y$，那么“摘要 $q_C$ 对目标 $T$ 无损”意味着什么？

答案是严格的商分解：摘要 $q_C$ 对目标 $T$ 充分，当且仅当规范目标像读出 $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{TargetImage}(T)$ 通过 $q_C$ 因子分解，也当且仅当目标 $T$ 在摘要 $q_C$ 的每一个等值纤维上保持恒定（`universal_sufficiency_factorization`）。更进一步，当科学家面对一族目标查询 $\{T_i : X \to Y_i\}_{i \in I}$（或者面对所有可能的未来观测查询 $\{\mathrm{possibleObservation}(q) : \mathrm{History} \to \mathrm{Observation}(q)\}_{q \in \mathrm{Query}}$）时，任何充分摘要 $q_C$ 的等价核都必定包含于联合目标廓线的等价核之内；而由联合目标廓线诱导的商空间 $X / \mathrm{ker}(\mathrm{jointReadout}(T))$，恰好构成了同时保留该目标族全部信息的**典范最小充分商（canonical minimal sufficient quotient）**与**最小预测信念状态（minimal prediction belief state）**。

尤为关键的哲学洞见在于：**信息无损压缩从来不是绝对的，而是严格相对于目标查询的**（`sufficiency_is_target_relative`）。同一个压缩接口可以在第一个科学目标下 $100\%$ 充分无损，却在第二个更精细的目标下造成不可逆的信息坍缩：

1. **决策充分性与完整收益表的分离**：决策接口可以完美恢复每个状态下的最优行动集，却彻底丢失各行动的具体收益数值廓线；
2. **干预边缘充分性与个体反事实联合表的分离**：单世界 `do`-干预边缘分布表对其自身完全充分，却无法恢复跨世界个体级反事实耦合表；
3. **有限窗口充分性与无穷未来的分离**：长度至多为 $n$ 的未来有限观测窗口对其自身范围内的一切读出完全充分，却无法唯一定位无穷时间流上的完整轨迹。

::: {.definition #def-wp-ch05-s02-sufficiency-quotient-and-transport-residual title="目标相对充分性、目标族最小商、脱策残差与宏观干预进位缺陷"}
设 $X$ 为非空状态或模型空间。

1. **目标相对充分性与目标族联合廓线**：给定摘要读出 $q_C : X \to B$ 与目标映射 $T : X \to Y$，记规范目标像映射为 $\mathrm{canonicalTargetReadout}(T) : X \to \mathrm{range}(T)$。称 $q_C$ 对 $T$ 是**充分的**，若存在映射 $\mathrm{factor} : B \to \mathrm{range}(T)$ 使得 $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$。对目标族 $\{T_i : X \to Y_i\}_{i \in I}$，其联合目标廓线定义为 $\mathrm{profile}(x) := \lambda i.\,T_i(x)$，诱导等价核 $\mathrm{ker}(\mathrm{profile}) = \{(x, x') \in X^2 \mid \forall i \in I,\ T_i(x) = T_i(x')\}$。
2. **跨总体迁移缺陷关系与脱策残差集（Off-Policy Residual）**：在模型类 $\mathrm{Model}$ 上，给定已实现证据或行为策略分布映射 $\mathrm{behaviorLaw} : \mathrm{Model} \to \mathrm{Behavior}$ 与目标总体或目标策略分布映射 $\mathrm{targetPolicyLaw} : \mathrm{Model} \to \mathrm{TargetLaw}$，定义**脱策残差（或跨总体迁移缺陷集）**为：

   $$
   \mathrm{offPolicyResidual}(\mathrm{behaviorLaw}, \mathrm{targetPolicyLaw}) := \big\{(m_1, m_2) \in \mathrm{Model}^2 \;\big|\; \mathrm{behaviorLaw}(m_1) = \mathrm{behaviorLaw}(m_2) \land \mathrm{targetPolicyLaw}(m_1) \neq \mathrm{targetPolicyLaw}(m_2)\big\}.
   $$

3. **宏观干预闭合与进位缺陷（Macro-Intervention Carry）**：给定微观状态空间 $X$、宏观读出 $q : X \to M$ 与微观干预自映射 $do_X : X \to X$，若存在宏观映射 $\widetilde{do}_M : M \to M$ 使得 $q \circ do_X = \widetilde{do}_M \circ q$，则称微观干预在宏观读出 $q$ 上诱导**环境宏观干预（ambient macro-intervention）**；若存在 $x_1, x_2 \in X$ 满足干预前同宏观读出 $q(x_1) = q(x_2)$ 而干预后异宏观读出 $q(do_X(x_1)) \neq q(do_X(x_2))$，则称 $(x_1, x_2)$ 为宏观干预的**进位缺陷对（carry defect pair）**。
:::

::: {.theorem #thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient title="普适充分性因子分解、目标相对性三联证与最小充分信念商定理" lean="D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.sufficiency_is_target_relative D5/S3/ConceptDynamics/SufficiencyQuotient/TargetFamilyMinimalQuotient.target_family_minimal_quotient D5/S3/ConceptDynamics/SufficiencyQuotient/MinimalPredictionBeliefState.minimal_prediction_belief_state"}
关于统计与概念摘要的充分性分解、目标相对性及最小商状态，以下四项定理成立：

1. **普适充分性因子分解定理（`universal_sufficiency_factorization`）**：在非空状态空间 $X$ 上，摘要读出 $q_C : X \to B$ 细化规范目标像读出 $\mathrm{canonicalTargetReadout}(T)$，当且仅当存在重构映射 $\mathrm{factor} : B \to \mathrm{range}(T)$ 满足 $\mathrm{canonicalTargetReadout}(T) = \mathrm{factor} \circ q_C$，亦当且仅当目标 $T$ 在 $q_C$ 的每个纤维上恒定（$\forall x, y \in X,\ q_C(x) = q_C(y) \implies T(x) = T(y)$）。
2. **充分性的目标相对性三联定理（`sufficiency_is_target_relative`）**：充分性随目标查询而异：（i）决策接口对最优决策目标充分，但对完整收益廓线不充分；（ii）单世界干预边缘表对其自身充分，但对个体级反事实联合表不充分；（iii）每个有限未来时间窗对其窗口内的观测读出充分，但对完整无穷未来轨迹不充分。
3. **目标族最小充分商的泛性质（`target_family_minimal_quotient`）**：若目标族 $\{T_i : X \to Y_i\}_{i \in I}$ 中的每一个目标 $T_i$ 均通过摘要读出 $\mathrm{readout} : X \to O$ 因子分解，则每个 $T_i$ 均唯一下降到联合目标廓线商空间 $X / \mathrm{ker}(\mathrm{profile})$，且任何充分读出的等价核均细化该最小廓线商核：

   $$
   \mathrm{ker}(\mathrm{readout}) \le \mathrm{ker}(\mathrm{profile}) = \mathrm{ker}(\mathrm{projection}).
   $$

4. **精确预测的最小信念状态定理（`minimal_prediction_belief_state`）**：设历史摘要 $\mathrm{summary} : \mathrm{History} \to \mathrm{Summary}$ 对可能观测查询族 $\mathrm{possibleObservation}$ 精确充分（即 $\mathrm{jointReadout}(\mathrm{possibleObservation}) = \mathrm{predictor} \circ \mathrm{summary}$）。则任何具有相同摘要的两段历史在预测廓线商空间中完全同一，且在一切基于预测廓线的经验目标函数 $\mathrm{empiricalObjective}$ 下取值相等；同时存在从已实现摘要像集 $\mathrm{range}(\mathrm{summary})$ 到预测廓线商空间的唯一满射因子映射。
:::

::: {.proof}
第 1 项由值域子类型 $\mathrm{range}(T)$ 上的良定义性与商下降等价性直接给出。第 2 项通过构造三个显式反例见证：共享最优行动集但具体收益数值不同的二态收益矩阵、共享单世界干预边缘但跨世界耦合相反的布尔结构因果模型，以及在有限前缀 $n$ 上一致但在第 $n+1$ 步分岔的无穷序列。第 3 项由商集 `Quotient.lift` 的唯一性以及 $\forall i,\ T_i = f_i \circ \mathrm{readout} \implies \mathrm{ker}(\mathrm{readout}) \le \bigcap_i \mathrm{ker}(T_i) = \mathrm{ker}(\mathrm{profile})$ 导出。第 4 项将第 3 项应用于历史预测查询族，并在 $\mathrm{range}(\mathrm{summary})$ 上验证因子映射的满射性与唯一性。完整证明由 Lean 4 内核检验。
:::

充分性回答的是“压缩会不会丢信息”；与之对偶的问题是“多收集信息会不会有害”。卡尔纳普（Rudolf Carnap, 1947）的总证据原则要求理性主体使用全部可得证据，古德（I. J. Good, 1967）为它给出了决策论理由：免费且可以忽略的信息不会降低最优期望价值。布莱克威尔（David Blackwell, 1953）的实验比较则说，更精细的实验对任何决策问题都至少同样有价值。

::: {.theorem #thm-wp-ch05-s02-good-total-evidence-and-refinement-value title="古德免费信息价值非负定理与读出精化的价值单调性定理" lean="D5/S3/ConceptDynamics/DecisionValue/FreeInformationValue.free_ignorable_information_value_nonnegative D5/S3/ConceptDynamics/DecisionValue/InformationValueMonotonicity.free_information_refinement_value_monotone"}
设 $X$ 为状态类型，$A$ 为行动类型，$u : X \to A \to \mathbb{R}$ 为效用，$\mathbb{E}$ 为把每个收益函数 $X \to \mathbb{R}$ 映为实数的期望泛函（不要求线性）。对证据读出 $o : X \to \mathrm{Ev}$、观测后的世界演化 $w : \mathrm{Ev} \to X \to X$、信息成本 $c$ 与策略 $\pi : \mathrm{Ev} \to A$，记知情价值 $V(\pi) := \mathbb{E}\big(\lambda x.\, u(w(o(x), x), \pi(o(x)))\big) - c$，行动 $a$ 的不知情价值 $V_0(a) := \mathbb{E}(\lambda x.\, u(x, a))$。称一个策略**可采纳**，若它属于候选策略集，且在每个证据下都选取该证据下的可用行动。

1. **古德定理**（`free_ignorable_information_value_nonnegative`）：设 (i) $c = 0$；(ii) 观测不改变世界：$w(\mathrm{ev}, x) = x$；(iii) 观测前每个可用行动 $a$ 对应的常值策略 $\lambda\_.\, a$ 都属于候选策略集；(iv) 每个证据下的可用行动集都包含观测前的可用行动集。若 $v_0$ 是 $V_0$ 在观测前可用行动上的最大值，$v$ 是 $V$ 在可采纳策略上的最大值，则 $v_0 \le v$。
2. **精化的价值单调性**（`free_information_refinement_value_monotone`）：设细读出 $o_{\mathrm{fine}}$ 的信息免费且不改变世界，并存在 $\mathrm{forget}$ 使 $o_{\mathrm{coarse}} = \mathrm{forget} \circ o_{\mathrm{fine}}$、每个细证据 $\mathrm{ev}$ 下的可用行动集等于粗证据 $\mathrm{forget}(\mathrm{ev})$ 下的可用行动集，且每个候选粗策略 $\pi$ 的复合 $\pi \circ \mathrm{forget}$ 都是候选细策略。若 $v_{\mathrm{coarse}}$ 是粗读出（零成本、世界不变）下可采纳策略的最优价值，$v_{\mathrm{fine}}$ 是细读出下可采纳策略的最优价值，则 $v_{\mathrm{coarse}} \le v_{\mathrm{fine}}$。
:::

::: {.proof}
第 1 项取达到 $v_0$ 的行动 $a$：常值策略 $\lambda\_.\, a$ 是可采纳策略，并且在 (i)(ii) 下其知情价值恰为 $V_0(a) = v_0$，故 $v_0 \le v$。第 2 项同理：取达到 $v_{\mathrm{coarse}}$ 的粗策略 $\pi$，则 $\pi \circ \mathrm{forget}$ 是可采纳的细策略，且由 $o_{\mathrm{coarse}} = \mathrm{forget} \circ o_{\mathrm{fine}}$ 及信息免费、世界不变，它的价值与 $\pi$ 相同，故 $v_{\mathrm{coarse}} \le v_{\mathrm{fine}}$。两处都没有用到期望泛函的线性。完整证明由 Lean 内核检查。
:::

两项证明用的都是同一个“模仿”论证：掌握更多信息的一方总可以忽略新信息，照搬信息较少一方的选择。因此前提缺一不可。信息若有成本，观测若会改变世界（见第 5.2.3 节的测量扰动），或者获知信息后某些行动不再可用，信息的价值都可能为负。这也与定理 [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient] 形成对照：充分压缩保证对给定目标不丢价值，精化单调性则保证对任何决策问题不减价值。在有限情形，布莱克威尔把这一单调性推进为完整刻画：一个实验对一切决策问题都不比另一个差，恰好当后者可由前者经随机后处理模拟出来。

::: {.theorem #thm-wp-ch05-s02-finite-blackwell-comparison title="有限实验的布莱克威尔比较定理" lean="D5/S3/Estimation/DecisionRisk/FiniteBayesRiskDominanceCriterion.finite_bayes_risk_dominance_iff_postprocessing"}
设状态类型 $\Theta$ 有限且非空，观测类型 $S, T$ 有限。称 $K : U \to V \to \mathbb{R}$ 为**行随机核**，若各项非负且每行之和为 $1$。设源实验 $P : \Theta \to S \to \mathbb{R}$ 与目标实验 $Q : \Theta \to T \to \mathbb{R}$ 都是行随机核。对有限行动类型 $A$、先验 $\pi : \Theta \to \mathbb{R}$、损失 $\ell : \Theta \to A \to \mathbb{R}$ 与行随机决策规则 $\delta : S \to A \to \mathbb{R}$，记 Bayes 代价

$$
R_{\pi,\ell}(P, \delta) = \sum_{\theta \in \Theta} \pi(\theta) \sum_{a \in A} \Big(\sum_{s \in S} P(\theta, s)\,\delta(s, a)\Big)\,\ell(\theta, a).
$$

则以下两条等价：

1. 存在行随机核 $M : S \to T \to \mathbb{R}$，使 $Q(\theta, t) = \sum_{s \in S} P(\theta, s)\,M(s, t)$ 对一切 $\theta, t$ 成立；
2. 对一切有限行动类型 $A$、一切非负且总和为 $1$ 的先验 $\pi$ 与一切实值损失 $\ell$，

   $$
   \inf_{\delta} R_{\pi,\ell}(P, \delta) \le \inf_{\delta'} R_{\pi,\ell}(Q, \delta'),
   $$

   其中 $\delta$ 与 $\delta'$ 分别取遍 $S \to A$ 与 $T \to A$ 的行随机决策规则。
:::

::: {.proof}
由 1 推 2 仍是模仿论证：目标实验上的任一决策规则 $\delta'$ 与模拟核 $M$ 复合，得到源实验上的决策规则 $(s, a) \mapsto \sum_t M(s, t)\,\delta'(t, a)$，其 Bayes 代价与 $\delta'$ 相同，因此源实验的最小代价不超过目标实验。由 2 推 1 用反证：若 $Q$ 不能由 $P$ 模拟，则全部模拟结果 $\theta \mapsto \sum_s P(\theta, s)\,M(s, \cdot)$ 构成有限维空间中的紧凸集（行随机核之集是单纯形之积，其线性像仍紧凸），而 $Q$ 在其外。几何 Hahn–Banach 定理给出严格分离 $Q$ 与该集合的线性泛函；取行动类型 $A = T$、均匀先验，并由泛函系数构造损失，则目标实验配上恒等决策规则的代价严格低于源实验的一切决策规则，与 2 矛盾。完整证明由 Lean 内核检查。
:::

## 5.2.2 卡特赖特—珀尔跨总体可迁移性、脱策残差与测量顺序非扰动律

现在转向南希·卡特赖特（2011）提出的外部效度难题：在一项具备高度内部效度的随机对照试验（源总体）中证实的因果效应，或者在当前历史行为策略（behavior policy）下采集的观测数据，何时能够合法地迁移到外部目标总体或尚未执行的新目标策略（target policy）？同时，在顺序执行多项实验测量时，物理或心理测量仪器对系统状态的扰动（measurement disturbance）何时会导致“测量顺序效应”，何时又能保证顺序无关性？

在讨论外部效度之前，先要确认随机对照试验的内部效度从何而来。费希尔（1925, 1935）主张随机分配处理，其理由可以用潜在结果语言精确写出：随机化使处理变量与整个潜在结果过程独立，于是处理组内观察到的结果分布，就等于对全体施加该处理时的结果分布。

::: {.theorem #thm-wp-ch05-s02-fisher-randomization-bridge-and-necessity title="费希尔随机化桥定理及其两条前提的必要性" lean="D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.randomization_bridge D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.positive_treatment_probability_is_necessary D5/S3/ConceptDynamics/InterventionsExchange/RandomizationBridge.random_assignment_is_necessary"}
设 $(U, \mu)$ 为测度空间，$T : U \to X$ 为处理变量（$X$ 的单点集可测），$Y : U \to X \to Y'$ 为潜在结果过程（$Y(u, x)$ 是个体 $u$ 在处理 $x$ 下的结果）。记事实结果 $Y_{\mathrm{obs}}(u) := Y(u, T(u))$；**条件结果律** $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = x)$ 为 $\mu$ 在事件 $\{T = x\}$ 上的条件测度经 $Y_{\mathrm{obs}}$ 的前推；**潜在结果律** $\mathrm{Law}(Y(\cdot, x))$ 为 $\mu$ 经 $u \mapsto Y(u, x)$ 的前推；完美干预 $do(x)$ 下的结果即 $Y(\cdot, x)$，其**干预结果律** $\mathrm{Law}(Y \mid do(x))$ 为同一前推。

1. **随机化桥**（`randomization_bridge`）：若 $\mu$ 为有限测度，$T$ 与 $Y$ 可测，$T$ 与 $Y$ 相互独立（随机分配），且 $\mu(T = x) > 0$（正性），则

   $$\mathrm{Law}(Y_{\mathrm{obs}} \mid T = x) = \mathrm{Law}(Y(\cdot, x)) = \mathrm{Law}(Y \mid do(x)).$$

2. **正性不可省**（`positive_treatment_probability_is_necessary`）：取 $U = \mathrm{Bool}$ 上的均匀分布、常值处理 $T \equiv \mathrm{false}$ 与常值结果 $Y \equiv \mathrm{false}$，则随机分配成立、$\mu(T = \mathrm{true}) = 0$，而 $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = \mathrm{true}) \neq \mathrm{Law}(Y(\cdot, \mathrm{true}))$。
3. **随机分配不可省**（`random_assignment_is_necessary`）：取 $U = \mathrm{Bool}$ 上的均匀分布、$T(u) := u$ 与 $Y(u, x) := u$，则 $T$ 与 $Y$ 可测、$\mu(T = \mathrm{true}) > 0$、随机分配不成立，而 $\mathrm{Law}(Y_{\mathrm{obs}} \mid T = \mathrm{true}) \neq \mathrm{Law}(Y(\cdot, \mathrm{true}))$。
:::

::: {.proof}
第 1 项：在事件 $\{T = x\}$ 上，事实结果与潜在结果 $Y(\cdot, x)$ 重合，所以条件结果律等于给定 $T = x$ 时 $Y(\cdot, x)$ 的条件律；随机分配推出 $T$ 与 $Y(\cdot, x)$ 独立，结合正性，这一条件律等于无条件律；干预结果律按定义等于潜在结果律。第 2 项：$\{T = \mathrm{true}\}$ 是零测集，条件结果律在全集上的质量为 $0$，而潜在结果律的质量为 $1$。第 3 项：$T = \mathrm{true}$ 时必有 $u = \mathrm{true}$，条件结果律集中在 $\mathrm{true}$ 上，而 $Y(\cdot, \mathrm{true}) = u$ 在 $\mathrm{Bool}$ 上均匀分布。完整证明由 Lean 内核检查。
:::

第 1 项是费希尔随机化论证的精确内容：它把第一层的“组间观察差异”提升为第二层的“干预效应”；第 2、3 项表明随机分配与正性这两条前提都不能删去。但这座桥只连接**同一总体内部**的观察与干预：$\mu$ 是源总体的分布，定理对目标总体只字未提。卡特赖特的批评正落在这里：内部效度并不蕴含外部效度。

定理 [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability] 与定理 [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence] 给出了一套严密的判别法则：

- **跨总体与脱策可迁移性判据**：无论是从源总体向目标总体迁移（`model_class_transportability_criterion`），还是从行为策略向目标策略外推（`target_policy_identifiable_iff_off_policy_residual_empty`），抑或是将微观干预提升为宏观干预（`macro_intervention_carry_characterization`），可迁移性的充要条件都是对应的**迁移缺陷集、脱策残差集或进位缺陷对严格为空集**；
- **测量非扰动与顺序无关性判据**：当两台观测仪器 $A, B$ 带有状态更新映射时，只要每台仪器的状态更新不改变另一台仪器的读出值（相互非扰动），先后测量的联合读出就完全与顺序无关（`mutual_nondisturbance_order_independence`）；反之，只要实验中观察到了真实的测量顺序效应（先测 $A$ 后测 $B$ 与先测 $B$ 后测 $A$ 的读出不同），就必定证明至少有一台仪器不是纯粹的无扰动被动读出，而是对系统施加了非恒等的状态改变（`pure_readout_order_independence`）。

::: {.theorem #thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability title="模型类跨总体可迁移性、脱策残差判据与宏观干预进位刻画定理" lean="D5/S3/ConceptDynamics/Transportability/ModelClassTransportabilityCriterion.model_class_transportability_criterion D5/S3/ConceptDynamics/Experiment/OffPolicyResidualIdentifiability.target_policy_identifiable_iff_off_policy_residual_empty D5/S3/ConceptDynamics/Transportability/MacroInterventionCarryCharacterization.macro_intervention_carry_characterization"}
关于跨总体因果迁移、脱策（off-policy）策略评估与宏观干预良定义性，以下三项充要判据成立：

1. **模型类跨总体可迁移性充要判据（`model_class_transportability_criterion`）**：在给定模型类 $\mathrm{Model}$ 上，存在从已实现证据集到已实现目标集的唯一迁移计算映射 $\mathrm{compute} : \mathrm{range}(\mathrm{evidence}) \to \mathrm{range}(\mathrm{target})$ 恢复每个模型的目标值，当且仅当不存在“同证据而异目标”的迁移缺陷对（$\mathrm{defectRelation}(\mathrm{evidence}, \mathrm{target}) = \varnothing$），亦当且仅当证据核包含于目标核（$\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$）。
2. **脱策目标策略可识别的零残差判据（`target_policy_identifiable_iff_off_policy_residual_empty`）**：目标策略分布律 $\mathrm{targetPolicyLaw}$ 在行为策略分布律 $\mathrm{behaviorLaw}$ 的每个纤维上保持恒定（从而可由在策观测数据唯一确定），当且仅当脱策残差集为空：

   $$
   \mathrm{offPolicyResidual}(\mathrm{behaviorLaw}, \mathrm{targetPolicyLaw}) = \varnothing.
   $$

3. **宏观干预闭合与进位缺陷刻画（`macro_intervention_carry_characterization`）**：若微观干预 $do_X : X \to X$ 在宏观读出 $q : X \to M$ 上诱导环境宏观干预 $\widetilde{do}_M : M \to M$，则必不存在进位缺陷对（即 $\forall x_1, x_2 \in X,\ q(x_1) = q(x_2) \implies q(do_X(x_1)) = q(do_X(x_2))$）；反之，无进位缺陷对保证微观干预在已实现宏观读出像集 $\mathrm{range}(q)$ 上唯一地下降为良定义的宏观干预算子，而任何单个进位缺陷对都直接否决环境宏观干预的存在性。
:::

::: {.proof}
第 1 项通过在值域子类型 $\mathrm{range}(\mathrm{evidence})$ 上构造商提升映射证明：核包含 $\mathrm{ker}(\mathrm{evidence}) \le \mathrm{ker}(\mathrm{target})$ 与缺陷关系为空互为逆否，且满射因子 $\mathrm{rangeFactorization}(\mathrm{evidence})$ 保证了提升映射 $\mathrm{compute}$ 的唯一性。第 2 项对任意（含空）模型类直接展开纤维恒定条件与残差对集合为空的逻辑否定等价性。第 3 项中，若 $q \circ do_X = \widetilde{do}_M \circ q$，则 $q(x_1) = q(x_2)$ 蕴含 $q(do_X(x_1)) = \widetilde{do}_M(q(x_1)) = \widetilde{do}_M(q(x_2)) = q(do_X(x_2))$；反向在 $\mathrm{range}(q)$ 上由无碰撞条件给出唯一商下降。完整证明由 Lean 4 内核检验。
:::

## 5.2.3 多仪器序贯测量扰动与顺序无关性的代数判据

在实验设计与跨总体数据采集中，研究者往往需要对同一受试系统依次运行多台测量仪器 $I_1$ 与 $I_2$（例如先做问卷基线测评再做生理压力测试，或先做非破坏性光谱扫描再做化学探针检测）。如果仪器的测量过程对系统状态施加了扰动更新 $\mathrm{update}_k : X \to X$，那么“先测 $I_1$ 后测 $I_2$”与“先测 $I_2$ 后测 $I_1$”是否会给出相互矛盾的联合数据摘要？

定理 [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence] 证明了：**测量顺序无关性**无需苛求仪器绝对不改变微观状态（即无需 $\mathrm{update}_k = \mathrm{id}_X$），而仅需满足**跨通道读出核保持（相互非扰动）**——即每台仪器的状态更新都落在另一台仪器读出映射的等值纤维之内：

- **只读通道的零顺序效应**：当两台仪器均为纯粹的只读映射（$\mathrm{update}_1 = \mathrm{update}_2 = \mathrm{id}_X$）时，联合读出恒与测量顺序无关；
- **顺序效应的扰动反推判据**：一旦在某次联合实验中观测到了真实的顺序效应，由逆否命题即可演绎断定，至少有一台测量仪器对被测系统施加了非恒等的状态扰动。

::: {.theorem #thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence title="测量相互非扰动顺序无关性与纯读出零顺序效应定理" lean="D5/S3/ConceptDynamics/ObservationOrder/MutualNondisturbanceOrderIndependence.mutual_nondisturbance_order_independence D5/S3/ConceptDynamics/ObservationOrder/PureReadoutOrderIndependence.pure_readout_order_independence"}
设系统状态空间为 $X$，两台测量仪器 $I_1 = (\mathrm{read}_1, \mathrm{update}_1)$ 与 $I_2 = (\mathrm{read}_2, \mathrm{update}_2)$ 分别包含读出映射 $\mathrm{read}_k : X \to O_k$ 与测量后状态更新映射 $\mathrm{update}_k : X \to X$。以下两条测量顺序定律成立：

1. **相互非扰动下的测量顺序无关性（`mutual_nondisturbance_order_independence`）**：若每台仪器的状态更新均保持另一台仪器的读出不变（即 $\forall x \in X,\ \mathrm{read}_2(\mathrm{update}_1(x)) = \mathrm{read}_2(x)$ 且 $\mathrm{read}_1(\mathrm{update}_2(x)) = \mathrm{read}_1(x)$），则先测 $I_1$ 后测 $I_2$ 与先测 $I_2$ 后测 $I_1$ 得到的对齐联合读出对完全一致；若此外两个状态更新映射可交换（$\mathrm{update}_2 \circ \mathrm{update}_1 = \mathrm{update}_1 \circ \mathrm{update}_2$），则两种测量顺序不仅给出相同的联合读出，还留下完全相同的测量后终态。
2. **纯读出零顺序效应与扰动逆否判据（`pure_readout_order_independence`）**：若两台仪器均为不改变系统状态的纯读出（$\mathrm{update}_1 = \mathrm{id}_X$ 且 $\mathrm{update}_2 = \mathrm{id}_X$），则绝不可能出现任何测量顺序效应；反之，只要在某初始状态 $x \in X$ 上观测到两种测量顺序给出的对齐联合读出不一致，就必然有 $\mathrm{update}_1 \neq \mathrm{id}_X$ 或 $\mathrm{update}_2 \neq \mathrm{id}_X$。
:::

::: {.proof}
第 1 项中，顺序 $(I_1 \to I_2)$ 在状态 $x$ 上产生对齐读出 $(\mathrm{read}_1(x), \mathrm{read}_2(\mathrm{update}_1(x)))$，顺序 $(I_2 \to I_1)$ 产生对齐读出 $(\mathrm{read}_1(\mathrm{update}_2(x)), \mathrm{read}_2(x))$；代入相互非扰动等式立即得两者逐坐标相等，再代入更新交换律即得终态 $\mathrm{update}_2(\mathrm{update}_1(x)) = \mathrm{update}_1(\mathrm{update}_2(x))$。第 2 项将 $\mathrm{update}_1 = \mathrm{update}_2 = \mathrm{id}_X$ 代入第 1 项的前提（显然满足相互非扰动与交换律），立得读出恒等；其逆否命题即为存在顺序效应必蕴含至少一个更新算子非恒等。完整证明由 Lean 4 内核检验。
:::

::: {.example #ex-wp-ch05-s02-target-relative-compression-and-transport-defect-calc title="目标相对充分压缩、宏观干预进位缺陷、跨总体迁移残差与测量顺序效应的四态手算"}
考虑一个包含四个微观医疗总体状态 $X = \{s_1, s_2, s_3, s_4\}$ 的有限模型类，其中每个状态由“基线生物标志物 $b \in \{0, 1\}$”与“隐性代谢修饰因子 $u \in \{0, 1\}$”组成，即 $s_1 = (0,0), s_2 = (0,1), s_3 = (1,0), s_4 = (1,1)$。临床试验仅采集粗粒度的宏观标志物摘要 $q(b, u) = b$。我们同时考察三个目标查询：

- 目标 $T_{\mathrm{dose}}(b, u) = b$（基于标志物的推荐给药方向）；
- 目标 $T_{\mathrm{eff}}(b, u) = b \oplus u$（外部目标总体中的真实净疗效，受隐性修饰因子 $u$ 翻转）；
- 微观给药干预映射 $do_X(b, u) = (b \lor u,\ u)$（当 $u = 1$ 时干预会激活标志物 $b$）。

各状态下的函数取值如下表所示：

| 微观状态 $s_k = (b, u)$ | 宏观摘要 $q(s_k) = b$ | 给药目标 $T_{\mathrm{dose}}(s_k)$ | 外部疗效 $T_{\mathrm{eff}}(s_k)$ | 微观干预后状态 $do_X(s_k)$ | 干预后宏观读出 $q(do_X(s_k))$ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $s_1 = (0, 0)$ | $0$ | $0$ | $0$ | $(0, 0) = s_1$ | $0$ |
| $s_2 = (0, 1)$ | $0$ | $0$ | $1$ | $(1, 1) = s_4$ | $1$ |
| $s_3 = (1, 0)$ | $1$ | $1$ | $1$ | $(1, 0) = s_3$ | $1$ |
| $s_4 = (1, 1)$ | $1$ | $1$ | $0$ | $(1, 1) = s_4$ | $1$ |

我们逐项核验本节定理：

1. **充分性的目标相对性（定理 [@thm-wp-ch05-s02-universal-sufficiency-and-minimal-quotient]，第 (1)–(2) 款）**：
   宏观摘要 $q$ 将四态空间划分为两个纤维：$q^{-1}(0) = \{s_1, s_2\}$ 与 $q^{-1}(1) = \{s_3, s_4\}$。在每个纤维内部，给药目标 $T_{\mathrm{dose}}$ 完全恒定（在 $\{s_1, s_2\}$ 上恒为 $0$，在 $\{s_3, s_4\}$ 上恒为 $1$），故 $q$ 对 $T_{\mathrm{dose}}$ 是 **$100\%$ 充分统计量**；但对于外部净疗效 $T_{\mathrm{eff}}$，由于 $q(s_1) = q(s_2) = 0$ 而 $T_{\mathrm{eff}}(s_1) = 0 \neq 1 = T_{\mathrm{eff}}(s_2)$，$q$ 对 $T_{\mathrm{eff}}$ **不充分**。
2. **跨总体迁移缺陷集与脱策残差（定理 [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]，第 (1)–(2) 款）**：
   若研究者试图仅凭源研究中的标志物证据 $\mathrm{evidence} = q$ 向目标总体迁移预测真实疗效 $T_{\mathrm{eff}}$，则迁移缺陷关系（或脱策残差集）非空：

   $$
   \mathrm{defectRelation}(q, T_{\mathrm{eff}}) = \big\{(s_1, s_2), (s_2, s_1), (s_3, s_4), (s_4, s_3)\big\} \neq \varnothing.
   $$

   这精确对应卡特赖特所警告的外部效度断裂：除非补充测量隐性修饰因子 $u$（将证据升级为 $(b, u)$ 从而清空残差集），否则不存在任何能从 $q$ 准确推算外部疗效的迁移公式 $\mathrm{compute}$。
3. **宏观干预进位缺陷（定理 [@thm-wp-ch05-s02-cross-population-transportability-and-off-policy-identifiability]，第 (3) 款）**：
   观察表格最后一列：在干预前，$s_1$ 与 $s_2$ 具有相同的宏观读出 $q(s_1) = q(s_2) = 0$；但施加微观干预 $do_X$ 后，它们的宏观读出分裂为 $q(do_X(s_1)) = 0 \neq 1 = q(do_X(s_2))$！因此 $(s_1, s_2)$ 构成显式的**进位缺陷对**，直接证明微观干预 $do_X$ 无法在粗粒度读出 $q$ 上闭合为良定义的宏观干预算子 $\widetilde{do}_M$。
4. **双仪器测量非扰动与顺序效应对比（定理 [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence]）**：
   设仪器 $I_1$ 读取第一坐标 $\mathrm{read}_1(b, u) = b$（且 $\mathrm{update}_1 = \mathrm{id}_X$），仪器 $I_2$ 读取第二坐标 $\mathrm{read}_2(b, u) = u$。我们在初始状态 $s_2 = (0, 1)$ 上对比“无扰动模式”（$\mathrm{update}_2 = \mathrm{id}_X$）与“扰动触发模式”（$\mathrm{update}_2 = do_X$，即测量 $u=1$ 时会顺带激活 $b$ 通道）下的两种执行顺序：

   | 仪器 $I_2$ 状态更新模式 | 顺序 $(I_1 \to I_2)$ 对齐读出 | 顺序 $(I_2 \to I_1)$ 对齐读出 | 测量后终态 $((I_1 \to I_2),\ (I_2 \to I_1))$ | 是否存在顺序效应？ |
   | :--- | :---: | :---: | :---: | :---: |
   | 模式 A：非扰动 $\mathrm{update}_2 = \mathrm{id}_X$ | $(0, 1)$ | $(0, 1)$ | $((0, 1),\ (0, 1))$ | **否**（相互非扰动且交换） |
   | 模式 B：跨通道扰动 $\mathrm{update}_2 = do_X$ | $(0, 1)$ | $(1, 1)$ | $((1, 1),\ (1, 1))$ | **是**（违反 $\mathrm{read}_1 \circ \mathrm{update}_2 = \mathrm{read}_1$） |

   在模式 B 下，先测 $I_1$ 后测 $I_2$ 与先测 $I_2$ 后测 $I_1$ 的对齐读出满足：

   $$
   \big(\mathrm{read}_1(s_2),\ \mathrm{read}_2(\mathrm{update}_1(s_2))\big) = (0, 1) \neq (1, 1) = \big(\mathrm{read}_1(\mathrm{update}_2(s_2)),\ \mathrm{read}_2(s_2)\big),
   $$

   由定理 [@thm-wp-ch05-s02-measurement-nondisturbance-and-order-independence]（第 (2) 款）的逆否命题，该顺序差异直接演绎证实了 $\mathrm{update}_2 \neq \mathrm{id}_X$ 的物理扰动。
:::

::: {.remark #rem-wp-ch05-s02-fisher-neyman-cartwright-pearl-scope title="费希尔、卡特赖特与珀尔的方法论汇流"}
本节的定理揭示了费希尔（1922）的统计充分性、卡特赖特（2011）的外部效度分析与珀尔—巴伦博伊姆（2014）的可迁移性演算实际上共享同一个代数核心——**等价核包含与零残差商下降**。数据压缩的无损性要求摘要核包含于目标核（$\mathrm{ker}(q_C) \le \mathrm{ker}(T)$）；跨总体与脱策外推的合法性要求观测证据核包含于外部目标策略核（$\mathrm{offPolicyResidual} = \varnothing$）；宏观因果干预的良定义性要求读出核在微观干预下保持前向不变（无进位缺陷对）；而多仪器联合实验的无顺序偏差则要求各仪器的状态更新对彼此的读出核保持非扰动。另外两条定理补上了这一核心之外的两个前提：古德定理说明免费且可忽略的信息不会降低决策价值，费希尔随机化桥说明内部效度来自处理与潜在结果的独立性。至此，我们完成了对理论理性与经验科学方法论的形式化考察；从[第六章](ch06-ethics-agency-and-political-philosophy.md)开始，我们将步入实践理性、道德归责与政治制度哲学的领域。
:::
