# 5.1 洛克人格同一性、胡塞尔内时间滞留链与最早未来见证

在[第五章导论](ch05-observer-is-universe.md)中，我们提出了观察者在时间之流中持存的核心命题：记忆并非朝向过去的静态陈列馆，而是分离“当前表象相同、未来演化却分道扬镳”的两个内部状态的**最早未来见证（Earliest Future Witness）**。为了把这一命题建立在严格的代数与预测动力学地基之上，本节深入考察西方近代与现代哲学中最重要的两条历时意识脉络——约翰·洛克（John Locke）的**记忆人格同一性**与埃德蒙德·胡塞尔（Edmund Husserl）的**内在时间意识滞留—前摄链**，并证明关于分岔记忆、有限滞留窗口极小充分性、有限历史永久稳定与延迟脉冲记忆鸿沟的六项核心定理。

---

## 5.1.1 洛克记忆链与里德—帕菲特分岔反例：记忆继承为何不是严格数值相等

1694 年，约翰·洛克在《人类理解论》（*An Essay Concerning Human Understanding*）第二版新增的第二卷第二十七章《论同一性与差异》中提出了一项震动近代形而上学的论断：人格同一性（Personal Identity）并不取决于某种不可观测的“灵魂实体”或固定不变的物质原子，而完全取决于**意识与记忆向过去经验的回溯延展**——只要现在的自我能够通过内在记忆链条触及过去某次行动或感知，现在的自我就与当时的自我是同一个“人格”。

然而，洛克的记忆准则很快就遭遇了两个著名的逻辑挑战：

1. **托马斯·里德（Thomas Reid）的“勇敢军官”传递性悖论（1785）**：年老的将军记得自己中年时在战场上夺取敌军旗帜，中年的军官记得自己童年时在学校因偷摘果子受罚，但年老的将军却完全不记得童年的那次受罚。这说明单步“直接记忆可及关系”未必满足等价关系的传递性。
2. **德里克·帕菲特（Derek Parfit）的“心理连续性分岔”反例（1984）**：在《理与人》（*Reasons and Persons*）第十二章中，帕菲特设想了一个大脑半球移植或意识复制的思想实验——如果同一个前驱状态 $x \in X$ 的全部记忆被对称地继承到了两个在空间或未来行为上彼此独立的后继状态 $y_1 \ne y_2$ 中（即两者都与 $x$ 具有完备的记忆继承关系 $M(x, y_1)$ 与 $M(x, y_2)$），那么洛克的记忆继承关系 $M$ 还能直接等同于严格数值同一性（Numerical Equality，$=$）吗？

形式概念动力学通过定理 `branching_memory_is_not_equality` 给出了毫不含糊的否定裁决：**只要记忆继承关系 $M \subseteq X \times X$ 允许哪怕一个前驱状态 $x$ 分岔出两个不相等的后继状态 $y_1 \ne y_2$，该记忆继承关系在逻辑上就绝不可能与严格相等关系（$\mathrm{Eq}$）逐点重合！** 这一看似简明的定理深刻揭示了“心理记忆连接”（Parfit 所说的关系 $R$）与“严格数值同一”之间的代数鸿沟：记忆继承本质上是由有限历史读出诱导的**有向动力学投射或前向商核**，只有在后续轨迹无分岔（单射确定性恢复）的条件下，它才能退化为数值相等。

::: {.definition #def-oph-ch05-s01-memory-inheritance-and-retention-window title="分岔记忆继承关系、胡塞尔有限滞留窗口与最早未来见证距离"}
设 $X$ 为非空底层状态空间，$F : X \to X$ 为确定性一步时间演化算子，$q : X \to O$ 为单步观测读出映射。对每个时间步 $k \in \mathbb{N}$，记第 $k$ 步演化后的读出为 $q_k(x) := q(F^k(x))$。

1. **分岔记忆继承关系（Branching Memory-Inheritance Relation）**：设 $M : X \to X \to \mathrm{Prop}$ 为从前驱状态指向后继状态的二元记忆继承谓词。若存在某个前驱状态 $x \in X$ 以及两个互异的后继状态 $y_1, y_2 \in X$（$y_1 \ne y_2$），使得 $M(x, y_1)$ 与 $M(x, y_2)$ 同时成立，则称 $M$ 在 $x$ 处具有**记忆分岔（Memory Branching）**。

2. **胡塞尔有限滞留—前摄读出窗口（Finite Retention-Protention Readout Window）**：对任意有限时间跨度 $n \in \mathbb{N}$，定义跨度为 $n$ 的联合读出窗口映射 $W_n : X \to O^{n+1}$ 为

   $$
   W_n(x) := \bigl(q_0(x),\; q_1(x),\; \dots,\; q_n(x)\bigr) = \bigl(q(x),\; q(F(x)),\; \dots,\; q(F^n(x))\bigr),
   $$

   其诱导的有限历史等价核记为 $\ker(W_n) = \{(x, y) \in X \times X \mid \forall k \le n,\; q_k(x) = q_k(y)\}$。

3. **最早未来见证距离（Earliest Future Witness Distance）**：对当前读出相同（$q_0(x) = q_0(y)$）但未来某步读出相异的两个状态 $x, y \in X$，定义其**最早未来见证距离** $\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ 为满足 $d > 0$、$q_d(x) \ne q_d(y)$ 且对一切 $0 \le j < d$ 均有 $q_j(x) = q_j(y)$ 的唯一正整数 $d \in \mathbb{N}^+$。
:::

---

## 5.1.2 胡塞尔“滞留—原印象—前摄”三元组：有限滞留窗口的极小充分性与目标相对性

如果洛克所关注的记忆不是静态的实体贴签，那么它在意识的时间结构中究竟扮演什么角色？1905 年，埃德蒙德·胡塞尔在哥廷根大学讲授《内在时间意识现象学》（*Vorlesungen zur Phänomenologie des inneren Zeitbewußtseins*）时，以聆听一段音乐旋律为例，提出了一个极具洞察力的现象学分析：假如意识在每一瞬间都只拥有孤立的当前感官刺激（“原印象”，*Urimpression*），而完全没有对刚刚逝去音符的结构化保持（“滞留”，*Retention*），我们就永远听不到一段“旋律”，而只能听到一串互不相干的瞬时噪音；反之，正是因为意识在当下保持了一条有限深度的滞留链，主体才能同时形成对即将到来音符的规范预期（“前摄”，*Protention*）。

在[@def-oph-ch05-s01-memory-inheritance-and-retention-window]的形式化框架中，胡塞尔的“原印象—滞留—前摄”结构恰好对应于沿着演化轨道展开的**有限读出窗口 $W_n = (q_0, q_1, \dots, q_n)$**（在平稳动力学下，持有过去 $n$ 步的滞留轨迹与决定未来 $n$ 步的前摄窗口在等价核上同构）。围绕这一窗口，我们必须回答两个核心认识论问题：

- **第一，在给定有限视界 $n$ 内，联合窗口 $W_n$ 是否是预测该窗口内所有时间截面目标的“最经济（极小充分）”表征？** 定理 `finite_window_minimal_sufficiency` 证明：在非空状态空间上，联合窗口 $W_n$ 不仅完备决定窗口内每一时刻 $k \in \{0, \dots, n\}$ 的典范读出目标，而且任何能够逐点决定窗口内各时刻典范目标的内部记忆表征 $R : X \to C$，都必然唯一地将联合窗口 $W_n$ 作为其商因子（即 $W_n$ 经由 $R$ 分解）。换言之，胡塞尔的滞留窗口 $W_n$ 是覆盖有限视界 $\{0, \dots, n\}$ 的**泛极小充分记忆（Universal Minimal Sufficient Memory）**。
- **第二，任何有限宽度的滞留窗口 $W_n$ 能否一劳永逸地穷尽无穷未来的全部演化信息？** 定理 `finite_window_sufficient_but_all_future_not` 揭示了**充分性的目标相对性（Target-Relativity of Sufficiency）**：对无穷布尔流空间 $\{0, 1\}^{\mathbb{N}}$ 与任意有限视界 $n \in \mathbb{N}$，长度 $n+1$ 的前缀窗口对自己视界内的典范目标是充分的，但无穷未来全流（all-future stream）绝不能经由任何有限前缀窗口 $W_n$ 分解！这从数学上解释了胡塞尔为何强调“前摄始终带有开放的未定视域”：没有任何有限滞留窗口能够消除未知远期的分岔可能。

::: {.theorem #thm-oph-ch05-s01-branching-memory-and-window-sufficiency title="分岔记忆非恒等、有限滞留窗口极小充分性与全未来不可分解定理" lean="D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Sufficiency/FiniteWindowMinimalSufficiency.finite_window_minimal_sufficiency D5/S3/ConceptDynamics/Sufficiency/SufficiencyIsTargetRelative.finite_window_sufficient_but_all_future_not"}
在观察者记忆链、人格同一性与有限滞留窗口模型中，以下三项定理成立：

1. **分岔记忆继承不等于数值同一性定理**（`branching_memory_is_not_equality`）：设 $M : X \to X \to \mathrm{Prop}$ 为状态空间 $X$ 上的记忆继承关系。若存在前驱状态 $x \in X$ 与两个不同的后继状态 $y_1 \ne y_2$ 同时满足 $M(x, y_1)$ 与 $M(x, y_2)$，则 $M$ 不可能与数值相等关系（$\mathrm{Eq}$）一致（即 $\neg \forall u, v \in X,\; (M(u, v) \leftrightarrow u = v)$）。
2. **有限读出窗口的泛极小充分性定理**（`finite_window_minimal_sufficiency`）：在非空状态空间 $X$ 上，时间步 $0$ 至 $n$ 的联合读出窗口 $W_n = (q_0, \dots, q_n)$ 对每个时刻 $k \le n$ 的典范目标均是充分的；且对任意其他能够逐个决定 $0 \le k \le n$ 各时刻典范目标的读出映射 $R : X \to C$，$W_n$ 必然经由 $R$ 因子化分解（即 $W_n$ 是该有限时间窗口上的极小充分统计量）。
3. **有限滞留窗口对自身充分但对无穷未来不充分定理**（`finite_window_sufficient_but_all_future_not`）：在无穷布尔序列状态空间 $X = (\mathbb{N} \to \mathrm{Bool})$ 上，对任意有限视界 $n \in \mathbb{N}$，截取 $0$ 至 $n$ 的有限前缀窗口对其自身的典范窗口目标是充分的，但完整的无穷未来流恒无法经由该有限前缀窗口分解。
:::

::: {.proof}
第 (1) 款采用反证法：假设对一切 $u, v \in X$ 均有 $M(u, v) \leftrightarrow u = v$。将分岔假设 $M(x, y_1)$ 与 $M(x, y_2)$ 代入该等价式，立即得出 $x = y_1$ 且 $x = y_2$；由相等关系的对称性与传递性即得 $y_1 = y_2$，与分岔前提 $y_1 \ne y_2$ 直接矛盾。

第 (2) 款利用乘积类型的泛映射性质：由于联合窗口 $W_n(x)$ 的第 $k$ 个坐标分量恰为 $q_k(x)$，从 $W_n(x)$ 向第 $k$ 个分量的投影映射直接恢复时刻 $k$ 的目标；反之，若另一读出 $R$ 对每个 $k \le n$ 均存在恢复函数 $g_k$ 满足 $q_k = g_k \circ R$，则将 $(g_0, \dots, g_n)$ 逐点拼合为元组映射 $g(c) := (g_0(c), \dots, g_n(c))$，即有 $W_n = g \circ R$，证得 $W_n$ 的极小泛性质。

第 (3) 款构造两条在前 $n+1$ 个时刻（$0 \le k \le n$）完全取值 $\mathtt{false}$、但在第 $n+1$ 个时刻分别取 $\mathtt{false}$ 与 $\mathtt{true}$ 的无穷布尔序列 $s_0, s_1 \in (\mathbb{N} \to \mathrm{Bool})$：两条序列具有完全相同的长度 $n+1$ 前缀窗口 $W_n(s_0) = W_n(s_1)$，但作为完整无穷流 $s_0(n+1) \ne s_1(n+1)$，故无穷全流绝不可能经由 $W_n$ 因子化。完整证明由 Lean 内核检查。
:::

---

## 5.1.3 最早未来见证、有限历史永久稳定与延迟脉冲记忆鸿沟

既然在一般无穷流上有限窗口不能穷尽未来（[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]（第 (3) 款）），那么在一个受确定性演化算子 $F : X \to X$ 支配的动力学系统中，有限滞留窗口何时能够锁死全部未来？观察者为预测未来事件又必须付出多大的定量记忆代价？以下三项定理给出了精确刻画：

1. **最早未来见证的充要刻画（`memory_is_earliest_future_witness`）**：对当前读出相同（$q_0(x) = q_0(y)$）的两个状态，其最短未来分离距离 $\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ 当且仅当 $d > 0$、在第 $d$ 步演化后读出首次不同（$q_d(x) \ne q_d(y)$），且在一切严格更小的步数 $0 \le j < d$ 上读出完全一致（$q_j(x) = q_j(y)$）。这意味着：任何能够把 $x$ 与 $y$ 区分开来的预测证书，其回溯／前瞻跨度至少要达到 $d$ 步。
2. **有限历史关系的永久稳定判据（`finite_history_relation_stable_forever`）**：在确定性系统 $(X, F, q)$ 中，如果将滞留窗口从步长 $m$ 扩展到 $m+1$ 没有切开任何新的状态对（即对一切 $x, y \in X$，$W_m(x) = W_m(y) \iff W_{m+1}(x) = W_{m+1}(y)$，等价核在一步内停止收缩），那么**该有限窗口等价关系将在未来永远保持稳定**：对任意自然数 $r \in \mathbb{N}$，恒有 $W_m(x) = W_m(y) \iff W_{m+r}(x) = W_{m+r}(y)$！一旦滞留链在深度 $m$ 处达到一步闭合，演化算子 $F$ 就已经在商空间 $X/\ker(W_m)$ 上诱导出无进位的精确下降（呼应[第三章](ch03-substrate-free-self-reference.md)的辩证闭合定理），此后无论再往未来推演多少步，都不会再涌现出新的未来见证。
3. **延迟脉冲预测的定量记忆鸿沟（`delayed_pulse_memory_gap`）**：设系统在延迟步 $m \in \mathbb{N}$ 处产生一个单位脉冲信号，要求预测误差严格小于半数阈值（$0 \le \varepsilon < 1/2$）。定理严格证明：若仅对有限视界 $H$ 进行静态标签预测，观察者恰好需要 $\min(H, m) + 2$ 个区分标签；而若要用一个不随外部时间显式改变规则的**自治内部状态更新机**在所有时刻正确预测脉冲，观察者至少（且恰好）需要 $m + 2$ 个内部记忆状态！这为胡塞尔的“滞留链长度”提供了硬性的信息论下界：延迟 $m$ 步爆发的未来事件，必然要求观察者在当下维持一条容量不少于 $m+2$ 态的内部滞留计数器。

::: {.theorem #thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap title="最早未来见证判据、有限历史一步永久稳定与延迟脉冲记忆状态计数定理" lean="D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness D5/S3/ObserverMemory/PredictionCertificates/FiniteHistoryPermanentStability.finite_history_relation_stable_forever D5/S3/ObserverMemory/Prediction/DelayedPulseMemoryGap.delayed_pulse_memory_gap"}
在观察者预测证书与记忆容量下界理论中，以下三项定理成立：

1. **最早未来见证等价判据定理**（`memory_is_earliest_future_witness`）：对满足当前读出相同 $q(x) = q(y)$ 的任意两状态 $x, y \in X$，$\operatorname{shortestDistance}(x, y) = \operatorname{some}(d)$ 成立，当且仅当 $d > 0$、第 $d$ 步更新后的读出不同 $q(F^d(x)) \ne q(F^d(y))$，且对一切 $0 \le j < d$ 均有 $q(F^j(x)) = q(F^j(y))$。
2. **有限历史等价核永久稳定定理**（`finite_history_relation_stable_forever`）：对确定性演化算子 $F : X \to X$ 与读出 $q : X \to O$，若在某一窗口深度 $m \in \mathbb{N}$ 处，任意两状态在步 $m$ 内的读出词相等当且仅当在步 $m+1$ 内的读出词相等（$\ker(W_m) = \ker(W_{m+1})$），则对一切 $r \in \mathbb{N}$，步 $m$ 内的读出词相等恒等价于步 $m+r$ 内的读出词相等（$\ker(W_m) = \ker(W_{m+r})$）。
3. **延迟脉冲预测的精确记忆状态鸿沟定理**（`delayed_pulse_memory_gap`）：对于在时刻索引 $m \in \mathbb{N}$ 处触发的延迟单位脉冲信号及任意容许误差 $0 \le \varepsilon < 1/2$：（i）截至有限视界 $H \in \mathbb{N}$ 的静态预测器所需的最小标签数为 $\min(H, m) + 2$；（ii）在所有时刻均保持有效预测的固定状态更新预测机所需的最小内部记忆状态数为 $m + 2$；且显式构造同时达到这两个下界。
:::

::: {.proof}
第 (1) 款由最短未来分离距离的定义与自然数良序极小元性质直接导出：当且仅当存在某个正步数分离两轨迹且 $d$ 是其中最小的一个时，$\operatorname{shortestDistance}$ 返回 $\operatorname{some}(d)$，这与“$d > 0$、在 $d$ 处分离且在一切 $j < d$ 处重合”双向等价。

第 (2) 款对附加步数 $r \in \mathbb{N}$ 进行数学归纳：$r = 0$ 平凡成立，$r = 1$ 即为假设 $\ker(W_m) = \ker(W_{m+1})$。假设对 $r$ 成立，即 $W_m(x) = W_m(y) \iff W_{m+r}(x) = W_{m+r}(y)$；注意到 $W_{m+r}(x) = W_{m+r}(y)$ 蕴涵平移一步后的子窗口 $W_{m+r-1}(F(x)) = W_{m+r-1}(F(y))$（特别是 $W_m(F^r(x)) = W_m(F^r(y))$），应用一步稳定假设于状态对 $(F^r(x), F^r(y))$ 可得第 $m+1$ 步读出亦相等，即 $q_{m+r+1}(x) = q_{m+1}(F^r(x)) = q_{m+1}(F^r(y)) = q_{m+r+1}(y)$，从而归纳推进至 $r+1$。

第 (3) 款通过抽屉原理（Pigeonhole Principle）与显式计数器构造证明：由于误差阈值 $\varepsilon < 1/2$ 要求预测器在脉冲到达前（$0 \le t < m$）、脉冲到达瞬间（$t = m$）及脉冲过后（$t > m$）的各个不同剩余倒计时距离上不能混淆状态，若内部状态数少于 $m + 2$，则在前 $m + 2$ 个时刻 $\{0, 1, \dots, m+1\}$ 中必有两个不同时刻落入同一内部记忆态，导致确定性状态更新陷入提前周期循环或与脉冲后静默态冲突；反之，含 $m+2$ 个状态的倒计时链 $0 \to 1 \to \dots \to m \to (m+1)\circlearrowleft$ 精确达到该下界。完整证明由 Lean 内核检查。
:::

把延迟脉冲的四个状态按完整轨迹排成四行，第 (2)、(3) 款的计数就落在同一张表上。

::: {.viz src="retention-windows" preset="pulse" height="500"}
延迟脉冲 $s_0 \to s_1 \to s_2 \to s_3 \circlearrowleft$，只有 $s_2$ 读出 $1$，钟表走到 $t = 5$。窗口块数 $2 \to 3 \to 4$，第 3 步不再切出新块，之后也不再切：精化深度 2，即 $\ker W_2 = \ker W_{2+r}$。各步块数恰为 $\min(t, 2) + 2$。琥珀色标出最难分的一对 $s_0$、$s_3$，它们要等到第 2 格（$k^* = 2$）。
:::

---

## 5.1.4 延迟脉冲计数器的四步滞留链与分岔记忆手算审计

下面我们通过一个延迟步数 $m = 2$ 的四态脉冲系统与分岔记忆链的具体算例，对[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]和[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]的全部结论进行逐项手算核验。

::: {.example #ex-oph-ch05-s01-delayed-pulse-and-branching-fission-audit title="延迟脉冲 m = 2 的四态滞留链、最早未来见证距离与分岔记忆非恒等手算审计"}
设延迟参数为 $m = 2$。根据[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]（第 (3) 款），自治预测机所需的最小内部状态数为 $m + 2 = 2 + 2 = 4$。我们显式构造四元状态空间 $X = \{s_0, s_1, s_2, s_3\}$，其确定性一步演化 $F : X \to X$ 与当前脉冲读出 $q : X \to \{0, 1\}$ 定义为：

$$
F(s_0) = s_1, \quad F(s_1) = s_2, \quad F(s_2) = s_3, \quad F(s_3) = s_3, \qquad q(s_0) = q(s_1) = q(s_3) = 0, \quad q(s_2) = 1.
$$

这里 $s_0$ 表示“距离脉冲爆发还有 $2$ 步”，$s_1$ 表示“距离脉冲爆发还有 $1$ 步”，$s_2$ 表示“当前正处于脉冲爆发（$q=1$）”，$s_3$ 表示“脉冲已过、永久静默的不动点”。

1. **最早未来见证距离 $d^*$ 的逐对核算（验证[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]（第 (1) 款））**：

   - 在当前时刻 $k = 0$，三个静默状态 $s_0, s_1, s_3$ 具有完全相同的原印象读出：$q_0(s_0) = q_0(s_1) = q_0(s_3) = 0$。
   - 推演一步至 $k = 1$：$q_1(s_0) = q(s_1) = 0$，$q_1(s_1) = q(s_2) = 1$，$q_1(s_3) = q(s_3) = 0$。此时 $s_1$ 与 $\{s_0, s_3\}$ 首次分离！故 $\operatorname{shortestDistance}(s_0, s_1) = \operatorname{some}(1)$，$\operatorname{shortestDistance}(s_1, s_3) = \operatorname{some}(1)$。
   - 推演两步至 $k = 2$：$q_2(s_0) = q(s_2) = 1$，而 $q_2(s_3) = q(s_3) = 0$。状态 $s_0$ 与 $s_3$ 在 $k = 0, 1$ 处读出均为 $0$，直到 $k = 2$ 处才首次分离（$1 \ne 0$），故 $\operatorname{shortestDistance}(s_0, s_3) = \operatorname{some}(2)$。

2. **滞留窗口在深度 $m = 2$ 处达到永久稳定（验证[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]（第 (2) 款）与[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]（第 (2) 款））**：

   - 考察各深度 $n$ 下的胡塞尔滞留—前摄读出窗口 $W_n(x) = (q_0(x), \dots, q_n(x))$：

   | 内部记忆状态 $x \in X$ | 一步转移 $F(x)$ | 原印象 $W_0(x) = (q_0)$ | 一步窗口 $W_1(x) = (q_0, q_1)$ | 两步窗口 $W_2(x) = (q_0, q_1, q_2)$ | 三步窗口 $W_3(x) = (q_0, q_1, q_2, q_3)$ | 与 $s_3$ 的最早未来见证距离 $d^*(x, s_3)$ |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
   | $s_0$（倒计时 2 步） | $s_1$ | $(0)$ | $(0, 0)$ | $(0, 0, 1)$ | $(0, 0, 1, 0)$ | $d^* = 2$（在 $k=2$ 分离） |
   | $s_1$（倒计时 1 步） | $s_2$ | $(0)$ | $(0, 1)$ | $(0, 1, 0)$ | $(0, 1, 0, 0)$ | $d^* = 1$（在 $k=1$ 分离） |
   | $s_2$（脉冲爆发态） | $s_3$ | $(1)$ | $(1, 0)$ | $(1, 0, 0)$ | $(1, 0, 0, 0)$ | 当前已分（$q_0(s_2)\ne q_0(s_3)$） |
   | $s_3$（脉冲后静默） | $s_3$ | $(0)$ | $(0, 0)$ | $(0, 0, 0)$ | $(0, 0, 0, 0)$ | $\operatorname{none}$（自身恒重合） |

   - 从表中可直接读出划分核的收缩链：
     $n = 0$ 时，$\ker(W_0)$ 将状态集划分为 $2$ 块 $\{\{s_0, s_1, s_3\}, \{s_2\}\}$；$n = 1$ 时，$\ker(W_1)$ 严格细化为 $3$ 块 $\{\{s_0, s_3\}, \{s_1\}, \{s_2\}\}$；$n = 2$ 时，$\ker(W_2)$ 严格细化为 $4$ 个单点块 $\{\{s_0\}, \{s_1\}, \{s_2\}, \{s_3\}\}$（单射完美分离）；$n = 3$ 时，$\ker(W_3) = \ker(W_2)$（仍是 $4$ 个单点块）。根据[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]（第 (2) 款），由于在 $m = 2$ 处 $\ker(W_2) = \ker(W_3)$，此后对一切 $r \ge 0$ 恒有 $\ker(W_{2+r}) = \ker(W_2)$！同时，若静态预测视界仅为 $H = 1$，则只需区分 $\{s_0, s_3\}$、$\{s_1\}$、$\{s_2\}$ 共 $\min(1, 2) + 2 = 3$ 个标签；而全时域自治预测则恰好需要全部 $m + 2 = 4$ 个状态（第 (3) 款）。

3. **分岔记忆继承与数值相等的冲突手算（验证[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]（第 (1) 款））**：

   - 假设观察者仅保留长度 $1$ 的粗滞留窗口 $W_1$，并将“具有相同的 $W_1$ 历史标签 $(0, 0)$”定义为从某个初始经验锚点 $a = s_3$ 出发的记忆继承关系 $M(u, v) \iff W_1(u) = W_1(v)$。
   - 那么前驱 $a = s_3$ 同时与两个不同的状态 $y_1 = s_0$ 和 $y_2 = s_3$ 满足记忆继承关系：$M(s_3, s_0)$ 为真且 $M(s_3, s_3)$ 为真（因为 $W_1(s_0) = W_1(s_3) = (0, 0)$）。
   - 然而 $s_0 \ne s_3$（它们在未来第 $2$ 步的命运截然不同：$q_2(s_0) = 1 \ne 0 = q_2(s_3)$）！这直观印证了 `branching_memory_is_not_equality`：当记忆窗口不足以覆盖最早未来见证深度（$1 < d^* = 2$）或发生历史分岔时，记忆等价关系 $M$ 必然包含非恒等分岔对 $(s_3, s_0)$，绝不能等同于严格数值同一性。
:::

第 3 项的分岔可以停在一步窗口上看。

::: {.viz src="retention-windows" preset="branch" height="500"}
只留一步窗口 $W_1$：$s_3$ 与 $s_0$ 的窗口都是 $(0, 0)$，被同一个紫色括号框住（标 $M$）。把“窗口相同”读作记忆继承 $M$，$M(s_3, s_0)$ 与 $M(s_3, s_3)$ 同时成立，而 $s_0 \ne s_3$；琥珀色虚线圈出的第 2 格就是分开它们的最早未来见证，窗口还没伸到那里。
:::

::: {.remark #rem-oph-ch05-s01-locke-reid-parfit-husserl-commentary title="思想史坐标与认识论边界：洛克、里德、帕菲特与胡塞尔时间现象学的形式汇通"}
本节的六项定理将近代经验论的人格同一性争论与现代现象学的内时间意识理论整合进了同一个形式结构：

1. **从洛克记忆说、里德军官悖论到帕菲特关系 $R$**：洛克（*Essay*, II.xxvii.9）试图用记忆直接定义人格的数值同一性；里德（*Essays on the Intellectual Powers of Man*, 1785, Essay III, Ch. 6）指出有限记忆窗口的传递性破缺；帕菲特（*Reasons and Persons*, Oxford University Press, 1984, pp. 245–280）则提出著名的结论：“真正重要的不是数值同一性（Identity），而是可分岔的心理连续性与连接性（Relation $R$）。”[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]（第 (1) 款）的 `branching_memory_is_not_equality` 为帕菲特的论证提供了最简洁的形式化定理证明：只要关系 $M$ 允许单前驱双后继分岔，它就与数值相等（$\mathrm{Eq}$）在逻辑上不相容；而[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]（第 (2) 款）的 `finite_history_relation_stable_forever` 则进一步指明，只有当滞留窗口跨度 $m$ 已经越过系统的全局稳定深度（$\ker W_m = \ker W_{m+1}$）时，有限记忆窗口才能在轨道商空间上恢复确定性的一对一演化。

2. **胡塞尔“滞留—前摄”现象学的数学落点**：胡塞尔在《内在时间意识现象学》中强调，滞留不是对过去的被动复制，而是使当前感知得以在时间视域中定位并指向前摄的结构条件。定理 `finite_window_minimal_sufficiency` 与 `memory_is_earliest_future_witness` 赋予了这一现象学洞见精确的泛性质解释：滞留窗口 $W_n$ 之所以存在，是因为它是支撑未来 $n$ 步前摄预测的**极小充分因子**；而定理 `finite_window_sufficient_but_all_future_not` 与 `delayed_pulse_memory_gap` 则划定了任何有限滞留链的认识论边界——面对延迟 $m$ 步才显现的远期因果脉冲，任何宽度不足 $m+2$ 态的记忆系统都必然遭遇预测失明。

3. **从“执持记忆”向“庄子坐忘”的辩证过渡**：既然保留记忆是为了分离未来见证，那么反过来，为什么一个有限的观察者不能把历史上发生过的一切细枝末节全部塞进记忆里？当某些内部区分对目标预测毫无贡献、或者主体主动选择放下这些区分时，遗忘的代数与信息熵结构又是怎样的？这正是下一节（[5.2 庄子坐忘、遗忘不可逆商投影与精化深度同钟表时间的分离](ch05-s02-zhuangzi-zuowang-forgetting-entropy-and-refinement-depth.md)）即将展开的主题。
:::

至此，我们完成了从洛克记忆链、帕菲特分岔反例到胡塞尔有限滞留窗口与延迟脉冲记忆鸿沟的形式化建构。接下来，让我们转入记忆的对偶面——遗忘、商投影与经验时间的精化深度。
