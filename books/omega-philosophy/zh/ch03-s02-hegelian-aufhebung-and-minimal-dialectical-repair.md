# 3.2 黑格尔扬弃、易传生生之谓易与最小辩证修复算子

在[第 3.1 节](ch03-s01-reflexive-closure-and-diagonal-witness-escape.md)中，我们证明了同阶自描述目录必然遭遇对角线见证逃逸与拓扑分离赤字（[@thm-oph-ch03-s01-topological-escape-and-type-extension]）。当这一结构性张力从静态自指目录延展到时间与实践中的概念动力学时，它便转化为中西辩证哲学最核心的命题：**当一个既有概念切分 $q : X \to B$ 在世界演化过程 $F : X \to X$ 中遭遇了“同一概念纤维产生相异后继结果”的内在矛盾（进位见证）时，概念体系究竟如何通过有规律的“扬弃”（*Aufhebung*）与“生生之变”实现自我超越？**

在西方哲学史上，格奥尔格·威廉·弗里德里希·黑格尔（G. W. F. Hegel）在《逻辑学》（*Wissenschaft der Logik*）第一卷“存在论”中提出，“扬弃”（*Aufhebung*）并非将原有规定一笔勾销的虚无主义毁灭，而是同时包含**否定（解除旧概念的虚假自足性）**、**保存（留存旧概念已确立的有效区分）**与**提升（进入兼容正反两面的更高概念统一体）**三重环节的概念算子。在中国哲学史上，《周易·系辞上》第五章提出“生生之谓易”，《系辞下》第二章更指出“易，穷则变，变则通，通则久”：当卦爻所表征的态势在流转中达到既有格局的“穷尽（阻塞）”时，系统便吸纳未来变动之几（“知几其神乎”），生成新的爻变切分，直至在有限步内达成“无进位阻塞”的贯通稳态。

本节将运用概念动力学中的**一步读出修复泛分解定理**、**有限时间窗核稳定与确定性下降三等价定理**、**有限严格修复终止上界定理**以及**反例修复欠决定性定理**，将黑格尔的“扬弃”与《易传》的“生生变通”铸造为严格的代数与不动点理论。

---

## 3.2.1 一步辩证修复算子、有限时间窗商核与反例诊断集合

让我们首先把“一步读出修复算子”、“长度 $n$ 的有限时间窗读出”以及“逻辑反例集合的双向修正”精确地形式化。

设状态空间为 $X$，演化算子为 $F : X \to X$，观察者当前持有的概念读出为 $q : \operatorname{Concept} X B$。当存在状态对 $(x, y) \in X \times X$ 满足 $q(x) = q(y)$ 但 $q(F(x)) \ne q(F(y))$ 时，当前读出 $q$ 发生了向一步未来的“进位溢出”。为了消除这一进位，观察者将一步未来读出 $q \circ F$ 与当前读出 $q$ 拼合，定义**一步辩证修复算子**

$$\mathcal{R}_F(q) := \operatorname{conceptJoin}(q,\; q \circ F) : X \to B \times B, \qquad x \longmapsto \big(q(x),\; q(F(x))\big).$$

如果一步修复后依然存在更高阶的未来进位（例如 $q(x) = q(y)$ 且 $q(F(x)) = q(F(y))$，但 $q(F(F(x))) \ne q(F(F(y)))$），观察者便继续迭代这一扬弃过程，从而展开截至时间步 $n \in \mathbb{N}$ 的**有限观测时间窗读出** $\operatorname{finiteWindow}(q, F, n)$：

$$\operatorname{finiteWindow}(q, F, n)(x) := \big(q(x),\; q(F(x)),\; \dots,\; q(F^{[n]}(x))\big).$$

::: {.definition #def-oph-ch03-s02-one-step-repair-and-window-descent title="一步读出修复算子、有限观测时间窗商核与反例修复操作"}

设 $X, B, C, \operatorname{Model}$ 为类型，$q : \operatorname{Concept} X B$ 为概念读出，$F : X \to X$ 为演化自映射。

1. **一步读出修复与泛配对分解（One-Step Readout Repair）**：

   - 读出 $q$ 沿演化 $F$ 的**一步辩证修复**定义为乘积联合读出 $\operatorname{conceptJoin}(q, q \circ F) : X \to B \times B$。
   - 若候选概念 $r : \operatorname{Concept} X C$ 配备两个恢复映射 $a, b : C \to B$ 使得 $q = a \circ r$ 且 $q \circ F = b \circ r$，则它们的**配对分解因子**为 $\lambda c : C \Rightarrow (a(c), b(c)) : C \to B \times B$。

2. **有限时间窗读出与商核链（`finiteWindow` & `finiteWindowKernel`）**：

   - 对时间步 $n \in \mathbb{N}$，**$n$ 阶有限时间窗读出** $\operatorname{finiteWindow}(q, F, n)$ 记录状态 $x \in X$ 从时刻 $0$ 到时刻 $n$ 的轨迹片段；其诱导的等价关系商核记作 $\operatorname{finiteWindowKernel}(q, F, n) := \operatorname{Setoid.ker}(\operatorname{finiteWindow}(q, F, n))$。
   - 时间窗序列构成单调递减（逐级精化）的商核链：$\operatorname{finiteWindowKernel}(q, F, n+1) \le \operatorname{finiteWindowKernel}(q, F, n)$。

3. **假设—结论反例集与双向收缩（Countermodel Set & Bilateral Repair）**：

   - 在模型空间 $\operatorname{Model}$ 上，给定假设集 $\operatorname{assumptions} \subseteq \operatorname{Model}$ 与结论集 $\operatorname{conclusion} \subseteq \operatorname{Model}$，其**反例集**为差集 $\operatorname{assumptions} \setminus \operatorname{conclusion}$。
   - 针对具体反例 $m \in \operatorname{assumptions} \setminus \operatorname{conclusion}$，**收缩假设修复**为 $\operatorname{assumptions}_{-\!m} := \{c \in \operatorname{assumptions} \mid c \ne m\}$，**扩张结论修复**为 $\operatorname{conclusion}_{+\!m} := \{c \in \operatorname{Model} \mid c \in \operatorname{conclusion} \lor c = m\}$。

:::

---

## 3.2.2 一步读出修复泛性质与有限时间窗稳定下降定理

为什么黑格尔式的“合题”必须采取乘积联合 $\operatorname{conceptJoin}(q, q \circ F)$ 的形式，而不能随意挑选其他修补方案？当迭代修复推进到第 $n$ 步时，观察者又如何判断概念体系已经彻底消除了进位、达到了“变则通，通则久”的闭合稳态？以下定理给出了精确的范畴泛性质与三等价判据。

::: {.theorem #thm-oph-ch03-s02-one-step-repair-and-window-descent title="一步读出修复泛分解定理、无进位精确下降定理与有限时间窗稳定下降三等价定理" lean="D5/S3/ConceptDynamics/Dialectics/OneStepReadoutRepair.one_step_readout_repair D5/S3/ConceptDynamics/Dialectics/MinimalDialecticalRepair.minimal_dialectical_repair D5/S3/ConceptDynamics/Dialectics/ExactDescentNoCarry.exact_descent_has_no_carry D5/S3/ConceptDynamics/Dialectics/FiniteWindowStabilityIsDescent.finite_window_stability_congruence_descent_tfae"}

设 $X, Y, B, C$ 为类型，$q : \operatorname{Concept} X B$ 为概念读出，$F : X \to X$ 为演化映射。在 Lean 4 形式化内核中，以下三项核心定理成立：

1. **一步读出修复的泛配对分解定理**（[`one_step_readout_repair`](lean:D5/S3/ConceptDynamics/Dialectics/OneStepReadoutRepair.one_step_readout_repair) 与 [`minimal_dialectical_repair`](lean:D5/S3/ConceptDynamics/Dialectics/MinimalDialecticalRepair.minimal_dialectical_repair)）：一步联合读出 $\operatorname{conceptJoin}(q, q \circ F)$ 同时精化当前读出 $q$ 与一步后继读出 $q \circ F$；并且对**任意**候选概念 $r : \operatorname{Concept} X C$ 及恢复映射 $a, b : C \to B$，只要 $q = a \circ r$ 且 $q \circ F = b \circ r$，一步联合读出就必然经由 $r$ 按配对映射显式分解：

   $$\operatorname{Refines}\;q\;\big(\operatorname{conceptJoin}(q, q \circ F)\big) \;\land\; \operatorname{Refines}\;(q \circ F)\;\big(\operatorname{conceptJoin}(q, q \circ F)\big),$$

   $$\forall (r : \operatorname{Concept} X C)\;(a\;b : C \to B),\quad q = a \circ r \to q \circ F = b \circ r \to \operatorname{conceptJoin}(q, q \circ F) = \big(\lambda c \Rightarrow (a(c), b(c))\big) \circ r.$$

2. **精确下降排除一切进位见证定理**（[`exact_descent_has_no_carry`](lean:D5/S3/ConceptDynamics/Dialectics/ExactDescentNoCarry.exact_descent_has_no_carry)）：对源读出 $q_X : X \to B$、目标读出 $q_Y : Y \to C$ 与演化流 $\operatorname{flow} : X \to Y$，只要存在宏观下降律 $\operatorname{descended} : B \to C$ 使得 $q_Y \circ \operatorname{flow} = \operatorname{descended} \circ q_X$，则任何满足 $q_X(\operatorname{left}) = q_X(\operatorname{right})$ 的状态对在流作用后必满足 $q_Y(\operatorname{flow}(\operatorname{left})) = q_Y(\operatorname{flow}(\operatorname{right}))$，从而不存在任何进位见证。
3. **有限观测时间窗的核稳定、接口同余与有效下降三等价定理**（[`finite_window_stability_congruence_descent_tfae`](lean:D5/S3/ConceptDynamics/Dialectics/FiniteWindowStabilityIsDescent.finite_window_stability_congruence_descent_tfae)）：对任意读出 $q : X \to O$、演化算子 $F : X \to X$ 与时间窗阶数 $n \in \mathbb{N}$，以下三项命题彼此等价（`List.TFAE`）：

   - (i) **$n$ 阶与 $n+1$ 阶时间窗商核稳定**：$\operatorname{finiteWindowKernel}(q, F, n) = \operatorname{finiteWindowKernel}(q, F, n + 1)$；
   - (ii) **$n$ 阶时间窗读出的前向接口同余**：$\operatorname{InterfaceCongruence}\big(\operatorname{finiteWindow}(q, F, n),\; F\big)$；
   - (iii) **演化 $F$ 在 $n$ 阶时间窗实现像上的有效确定性下降**：$\operatorname{EffectiveDescent}\big(\operatorname{finiteWindow}(q, F, n),\; F\big)$。

:::

::: {.proof}

第 (1) 款在 `OneStepReadoutRepair.lean` 与 `MinimalDialecticalRepair.lean` 中给出：第一投影 $\operatorname{Prod.fst}$ 与第二投影 $\operatorname{Prod.snd}$ 分别给出 $q = \operatorname{Prod.fst} \circ \operatorname{conceptJoin}(q, q \circ F)$ 与 $q \circ F = \operatorname{Prod.snd} \circ \operatorname{conceptJoin}(q, q \circ F)$；当 $q = a \circ r$ 且 $q \circ F = b \circ r$ 时，对任意 $x \in X$ 逐点展开即有 $\operatorname{conceptJoin}(q, q \circ F)(x) = (q(x), q(F(x))) = (a(r(x)), b(r(x))) = ((\lambda c \Rightarrow (a(c), b(c))) \circ r)(x)$，由函数外延性 `funext` 立得泛分解等式。

第 (2) 款在 `ExactDescentNoCarry.lean` 中由交换图等式 $q_Y(\operatorname{flow}(\operatorname{left})) = \operatorname{descended}(q_X(\operatorname{left})) = \operatorname{descended}(q_X(\operatorname{right})) = q_Y(\operatorname{flow}(\operatorname{right}))$ 直接排除进位分裂。

第 (3) 款在 `FiniteWindowStabilityIsDescent.lean` 中证出：注意到 $n+1$ 阶时间窗 $\operatorname{finiteWindow}(q, F, n+1)$ 在核等价意义下恰等于 $n$ 阶时间窗 $W_n := \operatorname{finiteWindow}(q, F, n)$ 与其一步演化 $W_n \circ F$ 的联合 $\operatorname{conceptJoin}(W_n, W_n \circ F)$。因此，$n$ 阶核等于 $n+1$ 阶核 (i) 当且仅当 $W_n(x) = W_n(y) \implies q(F^{[n+1]}(x)) = q(F^{[n+1]}(y))$，这连同前 $n$ 个分量的移位恒等式 $q(F^{[k]}(F(x))) = q(F^{[k+1]}(x))$（$0 \le k < n$）恰好等价于 $W_n(x) = W_n(y) \implies W_n(F(x)) = W_n(F(y))$，即接口同余 (ii)；而由商集泛性质，接口同余又与演化在实现像 $\operatorname{Set.range}(W_n)$ 上的唯一确定性下降 $\operatorname{EffectiveDescent}(W_n, F)$ (iii) 严格等价。完整证明由 Lean 内核检查。

:::

---

## 3.2.3 有限严格辩证修复终止定理与反例诊断欠决定性定理

在无限状态空间中，时间窗精化链可能无限延续；但在任何有限状态空间中，辩证扬弃的严格精化能否无限进行下去？另一方面，如果我们不采用保留全部既有区分的乘积联合算子 $\operatorname{conceptJoin}$，而是仅仅试图在静态假设与结论之间“抹掉一个反例”，会发生什么？以下两项定理给出了严格解答。

::: {.theorem #thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination title="有限严格辩证修复终止上界定理、一步闭合五等价与反例修复欠决定性定理" lean="D5/S1/FixedPoints/FiniteRepairTermination.finite_strict_repairs_stabilize D5/S3/ConceptDynamics/Dialectics/OneStepClosureFivefoldEquivalence.one_step_closure_fivefold_equivalence D5/S3/ConceptDynamics/Audits/CountermodelRepairUnderdetermination.countermodel_diagnosis_is_underdetermined"}

在概念动力学的有限修复终止模块与反例审计模块中，以下两项核心定理成立：

1. **有限状态空间上严格辩证修复的必然终止与步数上界定理**（[`finite_strict_repairs_stabilize`](lean:D5/S1/FixedPoints/FiniteRepairTermination.finite_strict_repairs_stabilize) 与 [`one_step_closure_fivefold_equivalence`](lean:D5/S3/ConceptDynamics/Dialectics/OneStepClosureFivefoldEquivalence.one_step_closure_fivefold_equivalence)）：在具有可判定相等性的有限状态类型 $X$（`[Fintype X] [DecidableEq X]`）上，任何每一步后继都严格精化前驱的分区序列（对应于存在进位见证时触发的严格商核收缩 $\operatorname{depthOneKernel} < \operatorname{depthZeroKernel}$）必然在有限步内到达不动点并稳定；且发生严格精化的总步数 $\operatorname{strictSteps}$ 受到状态总数减去初始分区块数 $|B_0|$ 的硬性上界约束：

   $$\operatorname{strictSteps} \;\le\; \operatorname{Fintype.card}(X) - |B_0|.$$

   一旦在步数 $n$ 达到核稳定，由 `one_step_closure_fivefold_equivalence` 知，该阶时间窗读出的当前核立即等于其无穷步完备轨迹核（$\operatorname{Setoid.ker}(W_n) = \operatorname{Setoid.ker}(\operatorname{completeItinerary} F W_n)$）。
2. **反例诊断与静态修复方向的欠决定性定理**（[`countermodel_diagnosis_is_underdetermined`](lean:D5/S3/ConceptDynamics/Audits/CountermodelRepairUnderdetermination.countermodel_diagnosis_is_underdetermined)）：设模型类型 $\operatorname{Model}$ 上的假设集 $\operatorname{assumptions}$ 与结论集 $\operatorname{conclusion}$ 存在反例 $m \in \operatorname{assumptions} \setminus \operatorname{conclusion}$。则仅凭该反例的存在，修复方向在“收缩假设”与“扩张结论”之间是严格欠决定的——两种单向操作都能严格缩小反例集：

   $$\operatorname{assumptions}_{-\!m} \subsetneq \operatorname{assumptions} \;\land\; (\operatorname{assumptions}_{-\!m} \setminus \operatorname{conclusion}) \subsetneq (\operatorname{assumptions} \setminus \operatorname{conclusion}),$$

   $$\operatorname{conclusion} \subsetneq \operatorname{conclusion}_{+\!m} \;\land\; (\operatorname{assumptions} \setminus \operatorname{conclusion}_{+\!m}) \subsetneq (\operatorname{assumptions} \setminus \operatorname{conclusion}).$$

:::

::: {.proof}

第 (1) 款在 `FiniteRepairTermination.lean` 中通过分区块数（等价类个数）的单调严格递增性证出：在有限集 $X$ 上，每一次严格分区精化（由 `one_step_closure_fivefold_equivalence` 中存在进位见证 $\iff \operatorname{depthOneKernel} < \operatorname{depthZeroKernel}$ 所触发）都至少将一个等价类分裂为两个非空子类，使分区块数至少增加 $1$；而分区块数的绝对上界是单点划分下的状态总数 $\operatorname{Fintype.card}(X)$。因此，严格精化至多发生 $\operatorname{Fintype.card}(X) - |B_0|$ 步即告终止，此后一步核与当前核相等，五重闭合条件全部生效。

第 (2) 款在 `CountermodelRepairUnderdetermination.lean` 中通过集合论包含与差集严格性证出：由于 $m \in \operatorname{assumptions}$ 且 $m \notin \operatorname{conclusion}$，从 $\operatorname{assumptions}$ 中删去 $m$ 得到真子集 $\operatorname{assumptions}_{-\!m} \subsetneq \operatorname{assumptions}$，向 $\operatorname{conclusion}$ 中并入 $m$ 得到真超集 $\operatorname{conclusion} \subsetneq \operatorname{conclusion}_{+\!m}$；在这两种对称操作下，反例 $m$ 均从差集 $\operatorname{assumptions} \setminus \operatorname{conclusion}$ 中被移除，而其余反例保持不变，故差集在两个方向上均严格缩小。完整证明由 Lean 内核检查。

:::

---

## 3.2.4 四状态延迟吸收链的多步扬弃与时间窗稳定手算审计

为了直观看到[@thm-oph-ch03-s02-one-step-repair-and-window-descent]与[@thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination]如何协同运作，我们考察一个需要**连续两轮辩证扬弃**才能达到时间窗闭合的四状态延迟吸收系统。

::: {.example #ex-oph-ch03-s02-four-state-delay-chain-window-stabilization title="四状态移位吸收链的两步辩证扬弃、时间窗稳定与基数上界手算审计"}

设有限状态空间为 $X = \{s_0, s_1, s_2, s_3\}$（基数 $|X| = 4$），确定性演化算子 $F : X \to X$ 为三步移位后在 $s_3$ 处吸收不动：

$$F(s_0) = s_1, \qquad F(s_1) = s_2, \qquad F(s_2) = s_3, \qquad F(s_3) = s_3.$$

设初始概念切分（$0$ 阶时间窗读出 $W_0 = q_0 : X \to \{\mathtt{0}, \mathtt{1}\}$）仅能区分“尚未到达终态（$\mathtt{0}$）”与“已达终态（$\mathtt{1}$）”：

$$q_0(s_0) = \mathtt{0}, \qquad q_0(s_1) = \mathtt{0}, \qquad q_0(s_2) = \mathtt{0}, \qquad q_0(s_3) = \mathtt{1}.$$

此时初始商核为 $\ker(W_0) = \{\{s_0, s_1, s_2\}, \{s_3\}\}$，初始分区块数为 $|B_0| = 2$。根据[@thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination]（第 (1) 款），严格辩证修复的总步数绝不会超过 $|X| - |B_0| = 4 - 2 = 2$ 步！让我们逐阶追踪时间窗读出 $W_n = \operatorname{finiteWindow}(q_0, F, n)$ 的演化：

1. **第 $1$ 轮辩证扬弃（$n = 0 \to 1$）**：在 $W_0$-纤维 $\{s_0, s_1, s_2\}$ 内部，$q_0(s_1) = \mathtt{0} = q_0(s_2)$，但一步演化后 $q_0(F(s_1)) = q_0(s_2) = \mathtt{0} \ne \mathtt{1} = q_0(s_3) = q_0(F(s_2))$，故 $(s_1, s_2)$ 构成第 $1$ 轮**进位见证**。执行一步读出修复 $W_1(x) = (q_0(x), q_0(F(x)))$，将 $s_2$ 从纤维中分离出来：$W_1(s_0) = (\mathtt{0}, \mathtt{0})$，$W_1(s_1) = (\mathtt{0}, \mathtt{0})$，$W_1(s_2) = (\mathtt{0}, \mathtt{1})$，$W_1(s_3) = (\mathtt{1}, \mathtt{1})$。商核严格收缩为 $\ker(W_1) = \{\{s_0, s_1\}, \{s_2\}, \{s_3\}\}$（块数增至 $3$）。
2. **第 $2$ 轮辩证扬弃（$n = 1 \to 2$）**：在剩余的二元纤维 $\{s_0, s_1\}$ 上，$W_1(s_0) = (\mathtt{0}, \mathtt{0}) = W_1(s_1)$，但一步演化后 $W_1(F(s_0)) = W_1(s_1) = (\mathtt{0}, \mathtt{0}) \ne (\mathtt{0}, \mathtt{1}) = W_1(s_2) = W_1(F(s_1))$！状态对 $(s_0, s_1)$ 构成对 $W_1$ 的**二阶进位见证**。再次执行一步修复升至 $2$ 阶时间窗 $W_2(x) = (q_0(x), q_0(F(x)), q_0(F^{[2]}(x)))$：此时四个状态的读出依次为 $(\mathtt{0},\mathtt{0},\mathtt{0}), (\mathtt{0},\mathtt{0},\mathtt{1}), (\mathtt{0},\mathtt{1},\mathtt{1}), (\mathtt{1},\mathtt{1},\mathtt{1})$，商核严格收缩为单点离散核 $\ker(W_2) = \{\{s_0\}, \{s_1\}, \{s_2\}, \{s_3\}\}$（块数达到上界 $4$）。
3. **第 $3$ 步核稳定与有效下降（$n = 2 \to 3$，终止！）**：再并入第 $3$ 步读出 $q_0(F^{[3]}(x))$ 得到 $W_3$ 时，由于 $\ker(W_2)$ 已是离散核，$\ker(W_2) = \ker(W_3)$ 严格成立！根据[@thm-oph-ch03-s02-one-step-repair-and-window-descent]（第 (3) 款），此时接口同余与有效确定性下降同时达成。全部四阶时间窗的完整核算汇总如下表：

| 状态 $x$ | $W_0(x)$（$2$ 块） | $W_1(x)$（第 $1$ 轮合题，$3$ 块） | $W_2(x)$（第 $2$ 轮合题，$4$ 块） | $W_3(x)$（核稳定 $\ker W_2 = \ker W_3$） | $W_2$ 下的确定性下降律 $\operatorname{descended}_2$ |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $s_0$ | $\mathtt{0}$ | $(\mathtt{0}, \mathtt{0})$（与 $s_1$ 产生二阶进位） | **$(\mathtt{0}, \mathtt{0}, \mathtt{0})$** | $(\mathtt{0}, \mathtt{0}, \mathtt{0}, \mathtt{1})$ | $(\mathtt{0}, \mathtt{0}, \mathtt{0}) \longmapsto (\mathtt{0}, \mathtt{0}, \mathtt{1})$ |
| $s_1$ | $\mathtt{0}$ | $(\mathtt{0}, \mathtt{0})$（与 $s_0$ 混同） | **$(\mathtt{0}, \mathtt{0}, \mathtt{1})$** | $(\mathtt{0}, \mathtt{0}, \mathtt{1}, \mathtt{1})$ | $(\mathtt{0}, \mathtt{0}, \mathtt{1}) \longmapsto (\mathtt{0}, \mathtt{1}, \mathtt{1})$ |
| $s_2$ | $\mathtt{0}$ | $(\mathtt{0}, \mathtt{1})$（由第 $1$ 轮进位分离） | **$(\mathtt{0}, \mathtt{1}, \mathtt{1})$** | $(\mathtt{0}, \mathtt{1}, \mathtt{1}, \mathtt{1})$ | $(\mathtt{0}, \mathtt{1}, \mathtt{1}) \longmapsto (\mathtt{1}, \mathtt{1}, \mathtt{1})$ |
| $s_3$ | $\mathtt{1}$ | $(\mathtt{1}, \mathtt{1})$ | **$(\mathtt{1}, \mathtt{1}, \mathtt{1})$** | $(\mathtt{1}, \mathtt{1}, \mathtt{1}, \mathtt{1})$ | $(\mathtt{1}, \mathtt{1}, \mathtt{1}) \longmapsto (\mathtt{1}, \mathtt{1}, \mathtt{1})$ |

严格精化步数恰好为 $\operatorname{strictSteps} = 2 = 4 - 2 = |X| - |B_0|$，精确触达理论上界并实现无穷时间域上的无进位下降。

:::

上面的时间窗可以沿时间轴逐阶观察：

::: {.viz src="diagonal-repair" preset="window" height="500"}
四个状态沿 $F$ 移位，在 $s_3$ 吸收（灰色箭头）。下方各行是 $q_0$、$q_0 \circ F$、$q_0 \circ F^{[2]}$、$q_0 \circ F^{[3]}$ 的读数，已并入 $W_n$ 的行显示为青色；青色框是 $\ker W_n$ 的块，品红弧是 $W_n$ 的进位见证。时间轴取 $n = 0, 1, 2, 3$ 时块数依次为 $2, 3, 4, 4$：严格修复两次，等于 $|X| - |B_0| = 2$，此后 $\ker W_2 = \ker W_3$，图中已无进位见证。
:::

---

## 3.2.5 比较哲学评注：黑格尔《逻辑学》的扬弃螺旋与《易传》“生生之谓易”

我们将本节的形式定理与黑格尔辩证法、《周易》变通哲学及科学哲学反例修补的对照列于下表：

| 辩证与科学哲学范畴 | 形式化模型中的对应结构 | 核心定理裁决 | 哲学与方法论意蕴 |
| :--- | :--- | :--- | :--- |
| **黑格尔“扬弃”（Aufhebung）** | 一步乘积联合 $\operatorname{conceptJoin}(q, q \circ F)$ | `one_step_readout_repair`、`minimal_dialectical_repair` | 同时保存旧规定、消解进位反例，并具备泛配对分解极小性 |
| **《易传》“知几”与“生生之谓易”** | 有限时间窗读出 $W_n = \operatorname{finiteWindow}(q, F, n)$ | `finite_window_stability_congruence_descent_tfae` | 吸纳后继变化入当前概念；核稳定即获无穷未来的确定性下降 |
| **有限范畴螺旋的收敛性** | 严格分区精化链 $B_0 \prec B_1 \prec \dots \prec B_k$ | `finite_strict_repairs_stabilize` | 严格扬弃步数受限于 $|X| - |B_0|$，绝不陷入无穷空转 |
| **杜恒—奎因静态反例修补** | $\operatorname{assumptions}_{-\!m}$ 与 $\operatorname{conclusion}_{+\!m}$ | `countermodel_diagnosis_is_underdetermined` | 静态集合删改在双向均能缩小反例集，缺乏泛分解唯一性 |

::: {.remark #rem-oph-ch03-s02-hegel-logic-and-yijing-shengsheng title="黑格尔《逻辑学》的概念螺旋、《易传》“生生之谓易”与泛辩证修复的方法论意义"}

本节的四项定理将东西方两大辩证法传统的深层结构统一在同一个可验证的形式框架之中：

1. **为什么“扬弃”（*Aufhebung*）优于特设性的“打补丁”（Ad-Hoc Patching）**：在科学哲学与日常论辩中，当一个全称假说 $\operatorname{assumptions} \subseteq \operatorname{conclusion}$ 遭遇反例 $m \in \operatorname{assumptions} \setminus \operatorname{conclusion}$ 时，人们往往陷入奎因（W. V. O. Quine）和拉卡托斯（Imre Lakatos）所描述的困惑：究竟应当把 $m$ 踢出假设集（$\operatorname{assumptions}_{-\!m}$，特设性免责条款），还是修改结论以迁就 $m$（$\operatorname{conclusion}_{+\!m}$）？[@thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination]（第 (2) 款）的 `countermodel_diagnosis_is_underdetermined` 证明，单纯的静态集合修补在两个方向上都是欠决定的。而黑格尔式的辩证修复（[@thm-oph-ch03-s02-one-step-repair-and-window-descent]（第 (1) 款）的 `one_step_readout_repair`）之所以优越，是因为它不作任意删削，而是通过乘积联合 $\operatorname{conceptJoin}(q, q \circ F)$ 将“当前状态规定”与“演化后继后果”配对保存，并以泛分解映射 $c \mapsto (a(c), b(c))$ 成为一切相容理论的**唯一泛极小基准**。
2. **黑格尔《逻辑学》中有限范畴螺旋的收敛保证**：批评黑格尔辩证法的人常担心，正反合的迭代会陷入永无休止的无穷倒退。[@thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination]（第 (1) 款）的 `finite_strict_repairs_stabilize` 结合[@thm-oph-ch03-s02-one-step-repair-and-window-descent]（第 (3) 款）的 `finite_window_stability_congruence_descent_tfae` 给出了坚实的收敛保证：在任何有限状态域上，每一次由真实进位见证驱动的辩证扬弃都严格收缩商核，因此最多经过 $|X| - |B_0|$ 次扬弃就必然抵达满足 $\operatorname{finiteWindowKernel}(q, F, n) = \operatorname{finiteWindowKernel}(q, F, n+1)$ 的闭合概念；而在该点上，有限时间窗已经足以唯一决定整个无穷未来的宏观演化律（`EffectiveDescent`）。
3. **《易传》“生生之谓易”与“知几”的时间窗诠释**：《周易·系辞上》云：“富有之谓大业，日新之谓盛德，生生之谓易。”《系辞下》第五章又云：“几者，动之微，吉之先见者也。”在算例[@ex-oph-ch03-s02-four-state-delay-chain-window-stabilization]中，三个表面处于同一静默纤维 $\mathtt{0}$ 的状态 $s_0, s_1, s_2$，唯有通过展开时间窗读出 $W_2(x) = (q_0(x), q_0(F(x)), q_0(F^{[2]}(x)))$，才能洞察其中潜藏的“动之微”（$s_2$ 一步即变，$s_1$ 两步将变，$s_0$ 三步方变）。所谓“生生之谓易”，正是概念切分在时间演化中不断吸纳后继变化、化隐微之进位为显明之概念维度的生成过程；而一旦时间窗深度覆盖了系统的内在延迟阶数，变易就与恒常在确定性下降律 $\operatorname{descended}$ 中合而为一。

:::
