# 5.2 庄子坐忘、遗忘不可逆商投影与精化深度同钟表时间的分离

在[第 5.1 节](ch05-s01-locke-husserl-memory-chains-and-retention-windows.md)中，我们从洛克人格同一性与胡塞尔“滞留—前摄”时间意识出发，证明了保留内部记忆的唯一动力学理由是分离未来读出发生分岔的最早未来见证。然而，如果一个有限观察者试图抗拒一切遗忘，把过往经验中的每一个偶然标签、每一丝世俗名利计较都悉数保存在内部状态中，他的心智不仅会被高昂的香农熵负载压垮，更会陷入《庄子》所批判的“机心”与“成心”之累。

本节转向历时意识的对偶维度——**遗忘（Forgetting）与经验时间精化深度（Refinement Depth）**。我们将《庄子·大宗师》的“坐忘”与《庄子·人间世》的“心斋”置于观察者记忆动力学与信息熵定理的聚光灯下，严格证明关于二时知识遗忘纤维反例、记忆—遗忘—追忆有限证书链、外部钟表时间与内在精化深度的非单调分离、有限态稳定深度、预测稳定深度的零条件熵判据以及预测记忆香农熵下界的六项核心定理。

---

## 5.2.1 《庄子》“坐忘”与“心斋”：二时知识纤维合并反例与记忆—遗忘—追忆证书链

在先秦道家哲学中，《庄子》对“忘”的探讨达到了空前的哲学深度。《庄子·人间世》借仲尼之口提出**“心斋”**：“若一志，无听之以耳而听之以心，无听之以心而听之以气！听止于耳，心止于符。气也者，虚而待物者也。唯道集虚。虚者，心斋也。”《庄子·大宗师》则通过颜回三次进境的对话，给出了**“坐忘”**的经典界定：颜回先曰“回益矣，忘仁义矣”，次曰“回益矣，忘礼乐矣”，最终曰“堕肢体，黜聪明，离形去知，同于大通，此谓坐忘”。

为什么道家把主动的“忘”视为认知的跃迁而非心智的退化？要回答这一问题，我们首先必须在形式认识论中精确界定：**在两个先后时刻 $t_0 < t_1$ 之间，“观察者遗忘了某项事件”究竟意味着什么？**

设观察者在预序时间域上沿着时间截面 $t_0 < t_1$ 演化，事件 $E$ 在闭区间 $[t_0, t_1]$ 内始终留在世界账本（ledger）中：

1. **二时知识遗忘的纤维合并充要反例判据（`forgot_iff_later_fiber_counterexample`）**：观察者在较早时刻 $t_0$ 知道事件 $E$ 的真值、而在较晚时刻 $t_1$ 遗忘了该事件，**当且仅当** $t_0 < t_1$、事件 $E$ 在 $[t_0, t_1]$ 全程在册、在 $t_0$ 的每一根读出纤维上事件 $E$ 的值均为常数（故 $t_0$ 的读出完备决定 $E$），但在 $t_1$ 的**同一根读出纤维内出现了两个具有不同事件值的可能世界 $(w_1, w_2)$**！换言之，遗忘在代数上就是**读出商核在时间推移中的局部粗化（纤维合并）**：原本在 $t_0$ 被切分在不同纤维中的两个世界，在 $t_1$ 的商投影下被并入了同一个等价类。
2. **记忆—遗忘—追忆的有限证书链（`remember_forget_recall_certificate`）**：一旦某个区分在内部读出纤维中被合并，观察者是否还能借助外部铭文或补充线索“追忆”（Recall）起曾被遗忘的内容，同时诚实地保留“自己曾经历过遗忘”的认知印记？定理 `remember_forget_recall_certificate` 证明：在有限遗忘证书状态机模型中，存在一条从相干的记住态（`Remember`）经由遗忘态（`Forgotten`）抵达追忆态（`Recall`）的完整合法历史轨迹；其终态既恢复了相容的目标断言，又在证书日志中不可磨灭地保留了曾发生遗忘的审计标记。

::: {.definition #def-oph-ch05-s02-two-time-forgetting-and-predictive-entropy title="二时读出纤维遗忘、预测稳定深度与预测记忆条件熵"}
设 $X$ 为有限状态空间，$F : X \to X$ 为确定性一步更新算子，$q : X \to O$ 为有限观测读出映射，$p : X \to \mathbb{R}_{\ge 0}$ 为归一化非负状态概率分布。

1. **二时纤维遗忘（Two-Time Fiberwise Forgetting）**：在预序时间域上，设事件 $E$ 在时刻 $t_0 < t_1$ 间在册。若 $E$ 在时刻 $t_0$ 的每个读出纤维 $q_{t_0}^{-1}(o)$ 上取常值（在 $t_0$ 可知），而在时刻 $t_1$ 存在同一读出纤维 $q_{t_1}(w_1) = q_{t_1}(w_2)$ 内的两个世界满足 $E(w_1) \ne E(w_2)$，则称观察者在 $[t_0, t_1]$ 上经历了关于 $E$ 的**纤维合并遗忘**。

2. **预测稳定深度（Prediction Stability Depth）**：记截至步长 $m \in \mathbb{N}$ 的读出词映射为 $W_m(x) = (q(x), q(F(x)), \dots, q(F^m(x)))$。称有限系统达到**稳定深度** $m_{\mathrm{stab}} \in \mathbb{N}$，若在 $m = m_{\mathrm{stab}}$ 处，有限读出词相等关系 $\ker(W_m)$ 与无穷完整读出轨迹（complete itinerary）相等关系完全重合。

3. **下一步预测条件香农熵与典范预测记忆（Next-Step Conditional Prediction Entropy and Canonical Predictive Memory）**：在步长 $m$ 处，给定读出词 $W_m$ 预测下一步读出 $q_{m+1}$ 的条件香农熵记为 $H(q_{m+1} \mid W_m)$。对任意同时决定当前读出 $q$ 与自身一步更新值的内部记忆映射 $M : X \to \mathcal{M}$，其在当前读出 $q$ 下的条件香农熵记为 $H(M \mid q)$，而由完整未来预测等价核诱导的商投影记为**典范预测投影** $\pi_{\mathrm{pred}}$。
:::

---

## 5.2.2 钟表滴答与认知绵延的非单调分离：有限态稳定深度与精化完成步数

在[第五章导论](ch05-observer-is-universe.md)中，我们已经提到亨利·柏格森（Henri Bergson）对机械“钟表时间”与内在“绵延”的区分。现在，我们结合《庄子》的“坐忘”与有限态预测证书理论，揭示外部钟表步数 $t$ 与内在精化完成深度（completion depth）之间的严格定量关系：

- **钟表步数与精化深度的双向解耦（`clock_time_does_not_determine_refinement_depth`）**：该定理同时给出了两个方向上的极端反例——（i）在一个单态（或已进入大通不动点）的系统中，外部物理钟表可以任意迭代 $t = 1, 2, \dots, 10^6$ 步，但系统的观测精化完成深度恒为 $0$（“坐忘”进入无分岔稳态后，外在时间的流逝不再增加任何认知切分负担）；（ii）反之，在一个包含四个状态 `{zero, one, two, three}` 的链式推进系统中，仅经过**一步**从 `.zero` 到 `.one` 的单步演化，系统的全局观测精化完成深度却至少为 $2$！这证明外部钟表走了多少步，既不能给出内在精化深度的上界，也不能给出其下界。
- **有限状态空间的有限稳定深度保证（`finite_state_has_stable_depth`）**：尽管钟表时间与精化深度分离，但在任何有限状态类型 $X$ 上，对任意确定性更新算子与任意有限观测指标集，必然存在一个有限的稳定视界 $m_{\mathrm{stab}} < \infty$，使得在该视界处的有限联合读出词相等关系 $\ker(W_{m_{\mathrm{stab}}})$ 精确等于无穷全轨迹相等关系！这意味着有限观察者绝不需要携带无穷长的历史账本：一旦抵达稳定深度 $m_{\mathrm{stab}}$，一切更久远的过去细节都可以被安全“坐忘”而不损失任何未来预测能力。

::: {.theorem #thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation title="二时纤维遗忘反例判据、记忆—遗忘—追忆证书链与钟表时间同精化深度分离定理" lean="D5/S3/ObserverMemory/TwoTimeKnowledge.forgot_iff_later_fiber_counterexample D5/S3/ObserverMemory/FiniteForgettingCertificate.remember_forget_recall_certificate D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth"}
在观察者二时知识、有限遗忘证书与预测精化深度模型中，以下三项定理成立：

1. **二时遗忘的后期同纤维反例充要定理**（`forgot_iff_later_fiber_counterexample`）：在预序时间类型上，观察者在时刻 $t_0$ 至 $t_1$ 之间发生关于某事件的遗忘，当且仅当 $t_0 < t_1$、该事件在闭区间 $[t_0, t_1]$ 全程在册、其值在每个 $t_0$ 读出纤维上为常数，且在某个单一的 $t_1$ 读出纤维内存在两个世界具有不同的事件值。
2. **记忆—遗忘—追忆有限证书存在性定理**（`remember_forget_recall_certificate`）：在有限遗忘证书模型中，显式存在一条从相干记住态（`Remember`）经由遗忘态（`Forgotten`）到达追忆态（`Recall`）的合法演化历史；其终态同时保留了日志中的遗忘发生标记（forgetting mark）并具有相容的认识断言。
3. **外部钟表时间不决定精化完成深度定理**（`clock_time_does_not_determine_refinement_depth`）：（i）存在一个可任意迭代外部钟表步的单态观测系统，其精化完成深度恒为 $0$；（ii）存在一个四态观测系统，其中状态 `.zero` 在单步内推进至 `.one`，而系统的精化完成深度至少为 $2$。
:::

::: {.proof}
第 (1) 款直接展开二时纤维知识的定义：$t_0$ 处已知等价于事件在每个 $t_0$ 读出纤维上取常值（无同纤维异值对）；$t_1$ 处不再知道（被遗忘）则由否定全称量词等价于在某个 $t_1$ 读出纤维内存在一对同读出但事件值相异的反例世界 $(w_1, w_2)$，与 $t_0 < t_1$ 及在册条件合取即得充要等价式。

第 (2) 款在有限证书状态空间上显式构造三阶段转移轨迹 $\sigma_0 (\mathtt{Remember}) \to \sigma_1 (\mathtt{Forgotten}) \to \sigma_2 (\mathtt{Recall})$，并逐步核验转移有效性与终态谓词：在 $\sigma_1$ 处抹除直接提取通道并写入遗忘日志位，在 $\sigma_2$ 处通过合法恢复转移重建目标断言，同时保留单调日志中的遗忘标记位。

第 (3) 款分别对单态载体 `Unit` 与四态载体 `{zero, one, two, three}` 计算划分核稳定步数：单态系统在初始时刻 $0$ 即已闭合（完成深度为 $0$，与迭代钟表步数无关）；四态移位系统在一步从 `.zero` 到 `.one` 后，仍需至少两步读出扩展才能将延迟显现的静默态完全分离（完成深度 $\ge 2$）。完整证明由 Lean 内核检查。
:::

§5.2.4 的四态系统给出第 (1) 款最直接的图像。

::: {.viz src="retention-windows" preset="merge" height="500"}
四态坐忘，钟表走到 $t = 1$。左侧箭头是 $F$：$x_0$ 与 $x_1$ 都指向 $x_0$，圆盘显示一步之后两者的质量都落在 $x_0$（共 $\tfrac12$）。在 $t = 0$ 区分得开的两个世界，在 $t = 1$ 已是同一个状态，事件“起点是 $x_1$”就在这两个时刻之间被遗忘；底行 $H(p_k)$ 从 $2 \ln 2$ 降到 $\ln 2$。
:::

---

## 5.2.3 预测稳定深度的零条件熵判据与预测记忆香农熵下界

现在我们可以用信息论的严格语言，回答《庄子》“心斋”与“坐忘”最核心的哲学问题：**一个追求“虚而待物”（以最小的心智负担应对世界变化）的观察者，究竟应该忘掉什么、保留什么？内部记忆的香农熵究竟能压缩到什么极限？**

定理 `prediction_stability_depth_eq_conditional_entropy_zero` 与定理 `predictive_memory_entropy_lower_bound` 给出了两个奠基性的定量定律：

1. **预测稳定深度恒等于下一步条件熵归零的最小视界（`prediction_stability_depth_eq_conditional_entropy_zero`）**：在每个状态均具有严格正概率质量的有限状态与有限读出系统上，组合意义下的预测稳定深度 $m_{\mathrm{stab}}$，**精确等于使“给定前 $m$ 步读出词 $W_m$ 时下一步读出 $q_{m+1}$ 的条件香农熵 $H(q_{m+1} \mid W_m)$ 降为零”的自然数视界下确界（infimum）**！

   $$
   m_{\mathrm{stab}} = \inf\bigl\{m \in \mathbb{N} \;\big|\; H(q_{m+1} \mid W_m) = 0\bigr\}.
   $$

   这一定理将拓朴／代数上的商核稳定（$\ker W_m = \ker W_{m+1}$）与信息论上的零条件熵（$H(q_{m+1} \mid W_m) = 0$）完美画上了等号：当且仅当每一根历史窗口纤维内部的下一步读出不再有任何不确定性时，条件香农熵归零，观察者的滞留窗口达到完备稳定深度。
2. **预测记忆的条件香农熵下界与“坐忘”极小投影（`predictive_memory_entropy_lower_bound`）**：设观察者维持某个内部记忆表征 $M : X \to \mathcal{M}$，要求 $M$ 能够决定当前读出 $q$ 且具有自洽的一步动态更新（即 $M(F(x))$ 由 $M(x)$ 决定，从而足以支撑全部未来预测）。定理证明：**任何此类自洽预测记忆 $M$ 在给定当前读出 $q$ 下的条件香农熵，恒不小于典范预测投影 $\pi_{\mathrm{pred}}$ 的条件香农熵**：

   $$
   H(M \mid q) \ge H(\pi_{\mathrm{pred}} \mid q), \qquad \Delta H_{\mathrm{ego}}(M) := H(M \mid q) - H(\pi_{\mathrm{pred}} \mid q) \ge 0.
   $$

   这里的非负差值 $\Delta H_{\mathrm{ego}}(M) = H(M \mid \pi_{\mathrm{pred}}) \ge 0$ 就是观察者在预测必需信息之外多背负的**冗余成心／自我执着熵（Redundant Ego-Attachment Entropy）**！《庄子》的“心斋”（唯道集虚）与“坐忘”（离形去知），在信息论上正是将臃肿的内部记忆 $M$ 沿着不可逆遗忘商映射投影到极小典范预测商 $\pi_{\mathrm{pred}}$（甚至在放弃世俗功利预测目标时进一步投影到更粗的大通商核）：它把冗余内耗熵 $\Delta H_{\mathrm{ego}}(M)$ 彻底清零，使心智达到“虚而待物”的香农熵理论下界 $H(\pi_{\mathrm{pred}} \mid q)$！

::: {.theorem #thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound title="有限状态稳定深度存在性、预测稳定深度零条件熵等价与预测记忆香农熵下界定理" lean="D5/S3/ObserverMemory/PredictionCertificates/FiniteStableDepth.finite_state_has_stable_depth D5/S3/ObserverMemory/Prediction/ConditionalEntropyStability.prediction_stability_depth_eq_conditional_entropy_zero D5/S3/ConceptDynamics/Prediction/PredictiveMemoryEntropyLowerBound.predictive_memory_entropy_lower_bound"}
在有限载体上的观察者预测稳定性与记忆香农熵理论中，以下三项定理成立：

1. **有限状态系统的有限稳定深度存在性定理**（`finite_state_has_stable_depth`）：对任意有限状态类型 $X$、任意确定性演化更新算子 $F : X \to X$ 以及任意有限观测索引集，恒存在有限视界 $m_{\mathrm{stab}} \in \mathbb{N}$，使得在该视界上有限联合读出词相等关系与无穷完整联合轨迹相等关系完全重合。
2. **预测稳定深度等于零条件熵下确界定理**（`prediction_stability_depth_eq_conditional_entropy_zero`）：对每个状态均赋有严格正概率质量（$\forall x \in X,\; p(x) > 0$）的有限状态与有限读出系统，其组合预测稳定深度精确等于使下一步读出关于截至步 $m$ 读出词的条件香农熵 $H(q_{m+1} \mid W_m) = 0$ 成立的自然数视界 $m$ 的下确界。
3. **自洽预测记忆的条件香农熵下界定理**（`predictive_memory_entropy_lower_bound`）：在赋有非负状态质量分布的有限载体上，任何既能决定当前读出 $q$ 又能决定自身一步更新值的内部记忆映射 $M$，其在给定当前读出 $q$ 下的条件香农熵恒满足 $H(M \mid q) \ge H(\pi_{\mathrm{pred}} \mid q)$，其中 $\pi_{\mathrm{pred}}$ 为典范预测商投影。
:::

::: {.proof}
第 (1) 款利用有限集 $X \times X$ 上等价关系降链的有限性：随着窗口长度 $m = 0, 1, 2, \dots$ 增加，等价核序列 $\ker(W_0) \supseteq \ker(W_1) \supseteq \ker(W_2) \supseteq \dots$ 在有限集 $X \times X$（最多 $|X|^2$ 个有序对）中单调收缩，故必在至多 $|X|$ 步内达到某个 $m_{\mathrm{stab}}$ 满足 $\ker(W_{m_{\mathrm{stab}}}) = \ker(W_{m_{\mathrm{stab}}+1})$；再由一步永久稳定定理即知该有限核与无穷全轨迹核完全一致。

第 (2) 款建立全支撑分布下零条件香农熵与纤维内确定性的双向等价：由于每个状态 $x \in X$ 的概率质量严格为正（$p(x) > 0$），条件熵 $H(q_{m+1} \mid W_m) = 0$ 当且仅当在每一个实现的窗口纤维 $W_m^{-1}(w)$ 上，下一步读出 $q_{m+1}$ 以概率 $1$（从而在该纤维的所有状态上逐点）取唯一常值，即 $\ker(W_m) \subseteq \ker(q_{m+1})$，这等价于 $\ker(W_m) = \ker(W_{m+1})$。取满足该条件的最小自然数 $m$，两侧下确界即严格相等。

第 (3) 款利用典范预测投影的泛因子化性质与条件香农熵的数据加工单调性：由于记忆 $M$ 决定当前读出 $q$ 且在一步更新下自洽闭合，归纳可知 $M(x)$ 唯一决定状态 $x$ 的完整未来读出序列 $W_\infty(x) = \pi_{\mathrm{pred}}(x)$，即典范预测投影 $\pi_{\mathrm{pred}}$ 必然经由 $M$ 因子化分解（$\pi_{\mathrm{pred}} = h \circ M$）。由于 $M$ 与 $\pi_{\mathrm{pred}}$ 均细于当前读出 $q$，在给定 $q$ 的条件下应用确定性映射 $h$ 只会减少或保持香农熵，故 $H(M \mid q) \ge H(h(M) \mid q) = H(\pi_{\mathrm{pred}} \mid q)$。完整证明由 Lean 内核检查。
:::

---

## 5.2.4 四态坐忘商投影、预测熵下界与钟表—深度分离手算审计

下面我们在一个具体的四态演化系统上，亲手计算过载记忆 $M_{\mathrm{ego}}$ 与庄子“坐忘／心斋”极小预测记忆 $\pi_{\mathrm{pred}}$ 的条件香农熵差值、逐步条件预测熵 $H(q_{m+1} \mid W_m)$ 的归零过程，以及二时遗忘的同纤维反例。

::: {.example #ex-oph-ch05-s02-four-state-zuowang-and-predictive-entropy-audit title="四态系统中冗余成心记忆与坐忘极小预测投影的 ln 2 熵差及零条件熵稳定深度手算审计"}
考虑四元状态空间 $X = \{x_0, x_1, x_2, x_3\}$，赋有均匀先验概率分布 $p(x_i) = \frac{1}{4}$（$i = 0, 1, 2, 3$，满足严格正质量假设）。设确定性一步演化 $F : X \to X$ 与二值当前观测读出 $q : X \to \{A, B\}$ 定义为：

$$
F(x_0) = x_0, \quad F(x_1) = x_0, \quad F(x_2) = x_3, \quad F(x_3) = x_3, \qquad q(x_0) = q(x_1) = q(x_2) = A, \quad q(x_3) = B.
$$

在这四个状态中，$x_0$ 与 $x_1$ 的当前读出均为 $A$，且它们在未来每一步都永远停留在 $x_0$（读出恒为 $A$）——也就是说，$x_0$ 与 $x_1$ 之间的差异仅仅是一个**对未来毫无因果与预测影响的过往虚荣标签**（例如“昨日曾受虚名褒奖 $x_0$”与“昨日未受褒奖 $x_1$”）；而 $x_2$ 虽然当前读出也是 $A$，下一步却会跳入 $x_3$（读出变为 $B$）。

1. **逐步条件预测熵 $H(q_{m+1} \mid W_m)$ 与稳定深度 $m_{\mathrm{stab}} = 1$ 的核算（验证[@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound]（第 (1)、(2) 款））**：

   - 在 $m = 0$ 时，窗口 $W_0 = q_0$ 的纤维为 $W_0^{-1}(A) = \{x_0, x_1, x_2\}$（总概率 $\frac{3}{4}$）与 $W_0^{-1}(B) = \{x_3\}$（总概率 $\frac{1}{4}$）。在纤维 $A$ 内部，下一步读出 $q_1(x_0) = q_1(x_1) = A$（占纤维内条件概率 $\frac{2}{3}$），而 $q_1(x_2) = B$（占纤维内条件概率 $\frac{1}{3}$）！因此 $m = 0$ 时的下一步条件预测熵严格大于零：

     $$
     H(q_1 \mid W_0) = \frac{3}{4}\left(-\frac{2}{3}\ln\frac{2}{3} - \frac{1}{3}\ln\frac{1}{3}\right) + \frac{1}{4}\cdot 0 = \frac{3}{4}\ln 3 - \frac{1}{2}\ln 2 > 0.
     $$

   - 推进到 $m = 1$ 时，一步窗口 $W_1 = (q_0, q_1)$ 将状态集划分为三根纤维：$W_1^{-1}(A, A) = \{x_0, x_1\}$（概率 $\frac{1}{2}$）、$W_1^{-1}(A, B) = \{x_2\}$（概率 $\frac{1}{4}$）、$W_1^{-1}(B, B) = \{x_3\}$（概率 $\frac{1}{4}$）。在纤维 $\{x_0, x_1\}$ 上，第 $2$ 步读出恒为 $q_2(x_0) = q_2(x_1) = A$（确定无疑，纤维内熵为 $0$）；其余两根单点纤维的下一步读出也完全确定。故在 $m = 1$ 处条件预测熵首次归零：

     $$
     H(q_2 \mid W_1) = \frac{1}{2}\cdot 0 + \frac{1}{4}\cdot 0 + \frac{1}{4}\cdot 0 = 0 \implies m_{\mathrm{stab}} = \inf\{m \mid H(q_{m+1} \mid W_m) = 0\} = 1.
     $$

2. **“成心过载记忆” $M_{\mathrm{ego}}$ 与“坐忘极小预测记忆” $\pi_{\mathrm{pred}}$ 的条件熵下界对比（验证[@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound]（第 (3) 款））**：

   - 设怀有世俗“成心”的观察者采用全精细恒等记忆 $M_{\mathrm{ego}}(x) = x$（死死记住 $x_0$ 与 $x_1$ 的过往虚名差别），而修习“心斋／坐忘”的观察者采用典范预测商投影 $\pi_{\mathrm{pred}} = W_1$（主动遗忘并合并对未来无差别的 $\{x_0, x_1\} \mapsto [x_{01}]$，仅保留预测必需的三元商集 $\{[x_{01}], [x_2], [x_3]\}$）。
   - 计算两者在给定当前读出 $q_0 \in \{A, B\}$ 下的条件香农熵：
     在纤维 $q_0^{-1}(A) = \{x_0, x_1, x_2\}$（概率 $\frac{3}{4}$）内，$M_{\mathrm{ego}}$ 的条件分布为 $(\frac{1}{3}, \frac{1}{3}, \frac{1}{3})$，而 $\pi_{\mathrm{pred}}$ 的条件分布为 $(p([x_{01}]\mid A) = \frac{2}{3},\; p([x_2]\mid A) = \frac{1}{3})$；在单点纤维 $q_0^{-1}(B) = \{x_3\}$ 内两者条件熵均为 $0$。因此：

     $$
     H(M_{\mathrm{ego}} \mid q_0) = \frac{3}{4}\ln 3, \qquad H(\pi_{\mathrm{pred}} \mid q_0) = \frac{3}{4}\left(-\frac{2}{3}\ln\frac{2}{3} - \frac{1}{3}\ln\frac{1}{3}\right) = \frac{3}{4}\ln 3 - \frac{1}{2}\ln 2.
     $$

   - 比较两者立得精确不等式：

     $$
     H(M_{\mathrm{ego}} \mid q_0) - H(\pi_{\mathrm{pred}} \mid q_0) = \frac{1}{2}\ln 2 > 0 \quad (\text{在状态集 } \{x_0, x_1\} \text{ 内部净卸载 } \ln 2 \text{ 的冗余成心熵！}).
     $$

   - 下表汇总了四个状态在两种记忆策略下的完整轨迹与条件熵账本：

   | 底层状态 $x \in X$ | 一步转移 $F(x)$ | 当前读出 $q_0(x)$ | 无穷未来轨迹 $W_\infty(x)$ | 成心全记忆 $M_{\mathrm{ego}}(x)$ | 坐忘预测商投影 $\pi_{\mathrm{pred}}(x)$ | 二时演化 $t_0=0 \to t_1=1$ 后的位置 |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $x_0$（虚名标签 0） | $x_0$ | $A$ | $(A, A, A, \dots)$ | $x_0$（保留冗余区分） | $[x_{01}] = (A, A)$（坐忘合并） | $F(x_0) = x_0$ |
   | $x_1$（虚名标签 1） | $x_0$ | $A$ | $(A, A, A, \dots)$ | $x_1$（保留冗余区分） | $[x_{01}] = (A, A)$（坐忘合并） | $F(x_1) = x_0$（同纤维合并！） |
   | $x_2$（活跃潜变态） | $x_3$ | $A$ | $(A, B, B, \dots)$ | $x_2$ | $[x_2] = (A, B)$（保留未来见证） | $F(x_2) = x_3$ |
   | $x_3$（稳态目标 B） | $x_3$ | $B$ | $(B, B, B, \dots)$ | $x_3$ | $[x_3] = (B, B)$ | $F(x_3) = x_3$ |

3. **二时纤维遗忘反例的直接验证（验证[@thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation]（第 (1) 款））**：

   - 取历史来源事件 $E(x) \iff (x = x_1)$。若在初始时刻 $t_0 = 0$ 观察者持有精细读出 $M_{\mathrm{ego}}$，则 $E$ 在每个 $t_0$ 单点纤维上均为常数（在 $t_0$ 知道自己是不是 $x_1$）；经过一步演化到 $t_1 = 1$ 后，由于 $F(x_0) = F(x_1) = x_0$，世界 $w_1 = x_0$ 与世界 $w_2 = x_1$ 在 $t_1$ 落入同一根当前状态纤维 $\{x_0, x_1\}$，而 $E(x_0) = \mathtt{false} \ne \mathtt{true} = E(x_1)$，构成 `forgot_iff_later_fiber_counterexample` 的精确反例对 $(x_0, x_1)$。
:::

这份账本的三组数字都在下图里。

::: {.viz src="retention-windows" preset="zuowang" height="500"}
四态坐忘，钟表走到 $t = 5$。$x_0$ 与 $x_1$ 的整行读数完全相同，任何窗口都分不开它们。底部“H(下一读数)”一行是 $H(q_{k+1} \mid W_k)$：$k = 0$ 时为 $\tfrac34 \ln 3 - \tfrac12 \ln 2$，从 $k = 1$ 起归零，稳定深度为 1。右侧 $H(X \mid W)$ 停在 $\tfrac12 \ln 2$，正是成心全记忆比坐忘预测投影多背的那份熵。
:::

::: {.remark #rem-oph-ch05-s02-zhuangzi-xinzhai-zuowang-and-information-bottleneck title="思想史坐标与认识论边界：庄子“坐忘”“心斋”、郭象玄学与现代极小充分预测"}
本节的六项定理为道家心性论与现代认识论的对话提供了清晰的数学边界：

1. **“唯道集虚”与极小充分预测记忆（Information Bottleneck / Minimal Predictive Quotient）**：《庄子·人间世》言“唯道集虚。虚者，心斋也”，郭象《庄子注》阐发“坐忘”云：“夫坐忘者，奚所不忘哉！既忘其迹，又忘其所以迹者，内不觉其一身，外不知有天地，然后旷然与变化为体而无不通也。”在[@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound]（第 (3) 款）的 `predictive_memory_entropy_lower_bound` 中，“虚”获得了严格的数学刻画：对任何给定的行动或适应视域，最优的心智状态绝不是把一切历史陈迹（“迹”）塞满记忆库（那会使 $H(M \mid q)$ 膨胀到最大），而是将所有不产生未来差异的同轨迹状态全部商掉，使内部记忆精准落在条件熵下界 $H(\pi_{\mathrm{pred}} \mid q)$ 上——既不丢失任何应对变化的灵活性（“与变化为体”），又不残留半分多余的内耗（$\Delta H_{\mathrm{ego}} = 0$）。

2. **钟表时间、精化深度与诚实适用范围**：定理 `clock_time_does_not_determine_refinement_depth` 与 `prediction_stability_depth_eq_conditional_entropy_zero` 严格证明了物理钟表计数与认知精化深度的分离，以及稳定深度与下一步条件预测熵归零的等价性。同时，恪守本专著的四层认识论诚实契约，我们应当指出：数学定理本身只区分“相对于目标读出 $q$ 具有未来见证价值的区分”与“相对于 $q$ 无未来见证价值的冗余区分”；至于在人生实践中，究竟应当以世俗功利为目标 $q_{\mathrm{util}}$，还是以《庄子》超脱生死的“大通／齐物”为目标 $q_{\mathrm{Dao}}$，这属于观察者对顶层目标函数 $q$ 的价值抉择——而当主体选定更宏阔的“大通”读出时，原本在世俗目标下看似紧要的名利分岔便转化为可被“坐忘”卸载的纤维内冗余熵。
:::

至此，第五章已经完整建立起观察者在时间之流中的记忆链、滞留窗口、最早未来见证、钟表—精化深度分离以及坐忘遗忘熵下界的形式理论。在接下来的[第六章](ch06-causal-jet-triad-and-horizon.md)中，我们将从单一观察者的内时间意识迈向多主体共处的伦理与跨文化世界，探究儒家恕道、墨家兼爱与跨传统哲学翻译的普遍不变量。
