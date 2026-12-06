# 2.1 克里普克认知框架、正内省公理与高阶无知边界

1962 年，辛提卡（Jaakko Hintikka）在《知识与信念》（*Knowledge and Belief*）中首次将克里普克（Saul Kripke）的可能世界可达关系引入分析知识论，将“主体知道 $P$”（$K P$）定义为：$P$ 在当前世界所能通达的一切认知替代世界（epistemic alternatives）中皆为真。紧随其后，围绕“知道是否必然蕴涵知道自己知道”——即著名的**正内省公理（$KK$ 原则 / 公理 $4$：$K P \to K K P$）**——以及“不知道是否必然蕴涵知道自己不知道”——即**负内省公理（公理 $5$：$\neg K P \to K \neg K P$）**——西方知识论展开了长达半个多世纪的激烈交锋。

在这场争论中，威廉姆森（Timothy Williamson, 2000）在《知识及其限度》（*Knowledge and Its Limits*）中提出了著名的“反明晰性论证”（anti-luminosity / margin-of-error argument）：当主体对连续变化环境的感知存在有限分辨误差阈值时，认知可达关系 $R$ 虽然自反且对称，却**不再具有传递性**，从而导致 $K P \to K K P$ 在误差边界处失效。与此同时，在麦金西与塔斯基（McKinsey & Tarski, 1944）创立的模态拓扑语义中，知识算子被诠释为拓扑空间的**内部算子**（$\mathrm{interior}$）：由于任何拓扑空间的内部算子都天然满足幂等性 $\mathrm{interior}(\mathrm{interior}(P)) = \mathrm{interior}(P)$，拓扑知识算子构成了使正内省公理 $K K P = K P$ 普遍成立的精确不变量边界，但与此同时，一旦拓扑空间不是由等价类生成的既开又闭划分拓扑（例如半可判定的 Sierpiński 拓扑），负内省公理便会破裂，涌现出“**不知道自己不知道**”的**二阶无知**（second-order ignorance）。

此外，从盖梯尔反例（参见第二章主定理 [@thm-wphil-ch02-gettier-and-modal-knowledge-laws]，第 (1)–(2) 款）走向反怀疑论的知识闭合争论（Dretske 1970; Nozick 1981），还必须澄清三个精细的基础问题：

1. **空证据纤维上的空洞全知（Vacuous Omniscience）与锚点真理性**：如果仅用全称条件句“凡落入证据纤维 $e^{-1}(b)$ 的容许世界皆满足 $P$”定义知识，当某个证据值 $b$ 根本没有容许世界支持时会发生什么？如何通过绑定现实锚点的**稳健知识**（`robustKnowledge`）阻断空洞全知？
2. **划分拓扑、一般拓扑与高阶无知的精确分界**：为什么基于读出等价核的划分知识能够消灭一切二阶无知，而在一般拓扑内部知识下二阶无知却可以非空？
3. **局部纤维蕴涵下的知识闭合与全局蕴涵的分离**：主体能否在不需要“$P$ 在一切逻辑可能世界（含非容许怀疑论世界）中蕴涵 $Q$”的前提下，仅凭当前证据纤维内的局部蕴涵实现从知道 $P$ 到知道 $Q$ 的演绎闭合？

## 一、 拓扑知识算子、高阶无知与稳健纤维知识的形式定义

我们将关系框架知识、拓扑内部知识、高阶无知层级以及带容许域约束的稳健纤维知识统一定义为以下四个形式结构。

::: {.definition #def-wp-ch02-s01-topological-knowledge-and-robust-fibers title="克里普克关系知识、拓扑内部知识、高阶无知层级与稳健证据纤维知识"}
设 $X$ 为可能世界（或状态）载体类型，$B$ 为证据读出类型，$e : X \to B$ 为证据读出映射，$\mathrm{Adm} : X \to \mathrm{Prop}$ 为容许世界谓词：

1. **克里普克关系知识与拓扑内部知识算子**：在克里普克认知框架 $(X, R)$（其中 $R : X \to X \to \mathrm{Prop}$ 为认知可达关系）上，命题 $P \subseteq X$ 的**关系知识算子**定义为：

   $$K_R(P) := \{x \in X \mid \forall y \in X,\, R(x,y) \implies y \in P\}.$$

   在拓扑空间 $(X, \mathcal{T})$ 上，命题 $P \subseteq X$ 的**拓扑知识算子**定义为拓扑内部（包含于 $P$ 的最大开集）：

   $$K_{\mathcal{T}}(P) := \mathrm{interior}_{\mathcal{T}}(P).$$

2. **一阶无知与二阶无知边界**：对于任意知识算子 $K : \mathcal{P}(X) \to \mathcal{P}(X)$ 与命题 $P \subseteq X$，主体对 $P$ 的**一阶无知集**定义为未知状态集 $\mathrm{Ign}^1_K(P) := (K(P))^c$；主体对 $P$ 的**二阶无知集**（即“不知道 $P$，且不知道自己不知道 $P$”）定义为：

   $$\mathrm{Ign}^2_K(P) := (K(P))^c \cap \Big(K\big((K(P))^c\big)\Big)^c.$$

3. **条件纤维知识与锚点稳健知识**：对于固定证据读出值 $b \in B$ 与谓词 $P : X \to \mathrm{Prop}$，**条件纤维知识**定义为该证据纤维内一切容许世界均满足 $P$：

   $$\mathrm{fiberKnowledge}(\mathrm{Adm}, e, b, P) := \forall x \in X,\, \big(\mathrm{Adm}(x) \land e(x) = b\big) \implies P(x).$$

   在具体锚点世界 $x_0 \in X$ 处，**稳健知识**（$\mathrm{robustKnowledge}$）进一步要求锚点本身容许且命题在锚点处为真：

   $$\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0) := \mathrm{Adm}(x_0) \land P(x_0) \land \mathrm{fiberKnowledge}(\mathrm{Adm}, e, e(x_0), P).$$

4. **证据纤维上的局部蕴涵**：在锚点 $x_0 \in X$ 处，从前提谓词 $P$ 到结论谓词 $Q$ 的**局部纤维蕴涵**定义为：

   $$\mathrm{fiberImplication}(\mathrm{Adm}, e, P, Q, x_0) := \forall x \in X,\, \big(\mathrm{Adm}(x) \land e(x) = e(x_0) \land P(x)\big) \implies Q(x).$$

:::

## 二、 拓扑内部 S4 定律、划分等价性与 Sierpiński 二阶无知定理

下面的第一组定理确立了拓扑知识算子的四条 S4 基本定律（特别是正内省幂等律 $K_{\mathcal{T}}(K_{\mathcal{T}}(P)) = K_{\mathcal{T}}(P)$），证明了它在划分拓扑下与读出纤维知识严格重合，并在 Sierpiński 拓扑空间上构造出负内省失效与二阶无知非空的精确见证。

::: {.theorem #thm-wp-ch02-s01-topological-s4-and-sierpinski-ignorance title="拓扑内部知识 S4 定律、划分内部等价与 Sierpiński 二阶无知边界定理" lean="D5/S3/ConceptDynamics/Epistemic/TopologicalKnowledgeOperator.topological_knowledge_operator_laws D5/S3/ConceptDynamics/Epistemic/FiberInteriorEquivalence.fiber_interior_equivalence D5/S3/ConceptDynamics/Epistemic/PartitionAndGeneralNegativeIntrospectionContrast.partition_and_general_negative_introspection_contrast"}
关于拓扑知识算子 $K_{\mathcal{T}} = \mathrm{interior}_{\mathcal{T}}$ 与读出划分知识 $K_q = \mathrm{fiberKnowledge}(q)$，以下三项定理成立：

1. **一般拓扑知识算子的 S4 代数定律**（`topological_knowledge_operator_laws`）：在任意拓扑空间 $(X, \mathcal{T})$ 中，拓扑知识算子 $K_{\mathcal{T}}(P) := \mathrm{interior}_{\mathcal{T}}(P)$ 普遍满足：
   - **真理性（公理 $T$）**：$\forall P \subseteq X,\; K_{\mathcal{T}}(P) \subseteq P$；
   - **协变单调性**：$\forall P, Q \subseteq X,\; P \subseteq Q \implies K_{\mathcal{T}}(P) \subseteq K_{\mathcal{T}}(Q)$；
   - **有限合取分配律**：$\forall P, Q \subseteq X,\; K_{\mathcal{T}}(P \cap Q) = K_{\mathcal{T}}(P) \cap K_{\mathcal{T}}(Q)$；
   - **正内省幂等律（$KK$ 定律 / 公理 $4$）**：$\forall P \subseteq X,\; K_{\mathcal{T}}\big(K_{\mathcal{T}}(P)\big) = K_{\mathcal{T}}(P)$。
2. **划分拓扑内部与读出纤维知识的逐点等价律**（`fiber_interior_equivalence`）：当 $X$ 配备由读出映射 $q : X \to B$ 诱导的划分拓扑 $\mathrm{partitionTopology}(q)$ 时，任意状态 $x \in X$ 属于 $P$ 的拓扑内部，当且仅当与 $x$ 具有相同读出 $q(y) = q(x)$ 的一切状态 $y \in X$ 均满足 $y \in P$：

   $$x \in \mathrm{interior}_{\mathrm{partitionTopology}(q)}(P) \iff x \in \mathrm{fiberKnowledge}(q, P).$$

3. **划分知识与一般拓扑知识在高阶无知上的严格分野**（`partition_and_general_negative_introspection_contrast`）：
   - 在任意读出划分拓扑 $\mathrm{partitionTopology}(q)$ 下，未知集合 $(K_q(P))^c$ 恒为开集，且负内省公理普遍成立，因而二阶无知集恒为空集（$\mathrm{Ign}^2_{K_q}(P) = \emptyset$）；
   - 反之，在配备 Sierpiński 拓扑 $\mathcal{T}_{\mathrm{Sierp}} = \{\emptyset, \{\mathrm{True}\}, \mathrm{Prop}\}$ 的命题载体 $\mathrm{Prop}$ 上，取目标命题 $P = \{\mathrm{True}\}$，状态 $x = \mathrm{False}$ 既不具备对 $P$ 的拓扑知识，也不具备对“自身不知道 $P$”的拓扑知识，即二阶无知集非空：

     $$\mathrm{False} \notin \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{True}\}) \;\land\; \mathrm{False} \notin \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}\Big(\big(\mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{True}\})\big)^c\Big).$$

:::

::: {.proof}
第 1 项直接调用拓扑内部算子的四条基本性质：`interior_subset` 给出 $K_{\mathcal{T}}(P) \subseteq P$，`interior_mono` 给出单调性，`interior_inter` 给出 $K_{\mathcal{T}}(P \cap Q) = K_{\mathcal{T}}(P) \cap K_{\mathcal{T}}(Q)$，`interior_interior` 给出正内省幂等律 $K_{\mathcal{T}}(K_{\mathcal{T}}(P)) = K_{\mathcal{T}}(P)$。第 2 项利用划分拓扑的开集定义（开集恰为读出等价纤维的并集）：若 $x \in \mathrm{interior}(P)$，则包含 $x$ 的开邻域包含整条纤维 $\{y \mid q(y) = q(x)\} \subseteq P$；反之整条纤维本身即为包含于 $P$ 的开集。第 3 项首分支由读出等价关系的对称性与传递性保证 $(K_q(P))^c$ 是纤维的并集（因而既开又闭）；次分支在 Sierpiński 拓扑中计算知 $\{\mathrm{True}\}$ 是开集，故 $\mathrm{interior}(\{\mathrm{True}\}) = \{\mathrm{True}\}$，其补集 $\{\mathrm{False}\}$ 不含任何非空开子集（因唯一非空真开集为 $\{\mathrm{True}\}$），故 $\mathrm{interior}(\{\mathrm{False}\}) = \emptyset$，从而 $\mathrm{False} \notin \emptyset$。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch02-s01-topological-s4-and-sierpinski-ignorance] 澄清了一个核心知识论洞见：正内省公理（$K P \to K K P$）的真假完全取决于“被知道的状态集合 $K(P)$ 是否自动构成认知空间中的开集（自明邻域）”。只要知识算子具有拓扑内部结构（自反且传递的 S4 预序框架），$K(P)$ 本身就是开集，故 $K(K(P)) = K(P)$ 恒成立；而一旦像威廉姆森的感知误差模型那样令可达关系 $R$ 失去传递性，$K_R(P)$ 不再是拓扑内部，$K_R(P) \to K_R(K_R(P))$ 便会在边界点处被击穿。

## 三、 空纤维空洞全知、稳健知识真理性与局部纤维演绎闭合定理

现在我们考察容许域 $\mathrm{Adm}$ 与证据读出 $e : X \to B$ 的交互，严格证明空纤维上的空洞全知退化、稳健知识的锚点真理性，以及反怀疑论的局部纤维演绎闭合定理。

::: {.theorem #thm-wp-ch02-s01-vacuous-omniscience-factivity-and-fiber-closure title="空纤维空洞全知、稳健知识真理性与非全局局部纤维闭合定理" lean="D5/S3/ConceptDynamics/Epistemic/VacuousOmniscience.empty_fiber_knows_everything D5/S3/ConceptDynamics/Epistemic/RobustKnowledgeFactivity.robust_knowledge_factivity D5/S3/ConceptDynamics/Epistemic/KnowledgeClosureUnderFiberImplication.fiber_implication_not_global_counterexample"}
在带容许域 $\mathrm{Adm} : X \to \mathrm{Prop}$ 的状态—证据框架下，以下三条认识论定理成立：

1. **空证据纤维上的空洞全知定理**（`empty_fiber_knows_everything`）：若某个证据读出值 $b \in B$ 在容许域内没有任何实现见证（即 $\forall x \in X,\, \mathrm{Adm}(x) \implies e(x) \neq b$），则在该空纤维上，条件纤维知识对**一切**命题谓词 $P : X \to \mathrm{Prop}$（包括永假命题与矛盾命题对）皆空洞成立：

   $$\big(\forall x \in X,\, \mathrm{Adm}(x) \implies e(x) \neq b\big) \implies \forall P : X \to \mathrm{Prop},\; \mathrm{fiberKnowledge}(\mathrm{Adm}, e, b, P).$$

2. **稳健知识的锚点真理性定理**（`robust_knowledge_factivity`）：对任意锚点 $x_0 \in X$ 与命题 $P : X \to \mathrm{Prop}$，一旦主体在 $x_0$ 处具备稳健知识 $\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0)$，则锚点 $x_0$ 必为容许世界（使证据纤维 $e^{-1}(e(x_0))$ 非空）且 $P(x_0)$ 在现实锚点处严格为真：

   $$\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0) \implies P(x_0).$$

3. **局部纤维蕴涵闭合与全局蕴涵的严格分离定理**（`fiber_implication_not_global_counterexample`）：在二元布尔世界 $X = \mathrm{Bool}$ 上，取容许域 $\mathrm{Adm}(x) := (x = \mathrm{true})$、常值单点证据 $e(x) := ()$、前提命题 $P(x) := \mathrm{True}$ 与结论命题 $Q(x) := (x = \mathrm{true})$，则在现实锚点 $x_0 = \mathrm{true}$ 处同时满足：
   - 主体对 $P$ 具备稳健知识：$\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, \mathrm{true})$；
   - $P$ 到 $Q$ 的局部纤维蕴涵成立：$\mathrm{fiberImplication}(\mathrm{Adm}, e, P, Q, \mathrm{true})$；
   - $P$ 到 $Q$ 的**全局无条件蕴涵不成立**：$\neg (\forall x \in \mathrm{Bool},\, P(x) \to Q(x))$；
   - 主体对结论 $Q$ 依然具备稳健知识：$\mathrm{robustKnowledge}(\mathrm{Adm}, e, Q, \mathrm{true})$。
:::

::: {.proof}
第 1 项任取谓词 $P$、状态 $x \in X$ 及前提 $\mathrm{Adm}(x) \land e(x) = b$，由空纤维假设 $\mathrm{Adm}(x) \implies e(x) \neq b$ 直接与 $e(x) = b$ 产生矛盾，按爆炸律导出 $P(x)$。第 2 项直接提取 $\mathrm{robustKnowledge}$ 合取式中的第二个合取分量 $P(x_0)$。第 3 项在 $X = \mathrm{Bool}$ 上逐项核验：锚点 $\mathrm{true}$ 满足 $\mathrm{Adm}(\mathrm{true})$、$P(\mathrm{true})$ 与 $Q(\mathrm{true})$；对任意满足 $\mathrm{Adm}(x) \land e(x) = ()$ 的世界 $x$，由 $\mathrm{Adm}(x)$ 定义必有 $x = \mathrm{true}$，故 $Q(x)$ 恒成立，这同时证明了 $\mathrm{fiberImplication}$ 与对 $Q$ 的 $\mathrm{robustKnowledge}$；而在非容许世界 $x = \mathrm{false}$ 处，$P(\mathrm{false}) = \mathrm{True}$ 成立但 $Q(\mathrm{false}) = (\mathrm{false} = \mathrm{true})$ 为假，从而驳倒了全局蕴涵 $\forall x,\, P(x) \to Q(x)$。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch02-s01-vacuous-omniscience-factivity-and-fiber-closure]（第 (3) 款）为当代知识论中的**德雷茨克—诺齐克闭合难题**（Dretske–Nozick closure debate）提供了精确的解决方案：要从“知道 $P$（例如：那是一匹斑马）”演绎闭合地推出“知道 $Q$（例如：那不是一头精心伪装成斑马的骡子）”，并不需要 $P \to Q$ 在包括荒谬怀疑论世界（$x = \mathrm{false} \notin \mathrm{Adm}$）在内的全体逻辑可能世界上普遍有效，而只需要在当前证据锁定的**容许证据纤维**上满足局部蕴涵 $\mathrm{fiberImplication}$。

单前提闭合之外还有多前提闭合。凯伯格（Henry Kyburg, 1961）的彩票悖论与梅金森（David Makinson, 1965）的序言悖论表明：如果把“合理接受”理解为“概率超过某个阈值”，主体可以对每张彩票都接受“它不会中奖”，却不能接受这些命题的合取。稳健知识不受这一困扰，因为它要求命题在整条容许证据纤维上逐点为真，而逐点为真对合取封闭。

::: {.theorem #thm-wp-ch02-s01-robust-knowledge-conjunction-closure title="稳健知识的合取闭合定理" lean="D5/S3/ConceptDynamics/Epistemic/RobustKnowledgeConjunction.robust_knowledge_conjunction"}
设 $\mathrm{Adm} : X \to \mathrm{Prop}$ 为容许域，$e : X \to B$ 为证据读出，$P, Q : X \to \mathrm{Prop}$ 为命题，$x_0 \in X$ 为锚点。若 $\mathrm{robustKnowledge}(\mathrm{Adm}, e, P, x_0)$ 与 $\mathrm{robustKnowledge}(\mathrm{Adm}, e, Q, x_0)$ 同时成立，则

$$\mathrm{robustKnowledge}\big(\mathrm{Adm}, e, \lambda x.\, P(x) \land Q(x), x_0\big).$$
:::

::: {.proof}
两条前提给出同一锚点的容许性 $\mathrm{Adm}(x_0)$；锚点处的 $P(x_0)$ 与 $Q(x_0)$ 合取得 $P(x_0) \land Q(x_0)$；对纤维上任一满足 $\mathrm{Adm}(x) \land e(x) = e(x_0)$ 的状态 $x$，两条前提分别给出 $P(x)$ 与 $Q(x)$。完整证明由 Lean 内核检查。
:::

这条闭合律与彩票悖论并不冲突，它划出了两类认知概念的界线：阈值式接受在每次合取中都可能累积一点出错概率，稳健知识则不容许纤维上存在任何反例世界，因而没有可以累积的误差。代价同样清楚（手工推导）：在彩票模型里，若证据无法区分哪张票中奖，那么对每张票 $i$，纤维中都有“第 $i$ 张中奖”的容许世界，主体对“第 $i$ 张不会中奖”根本不具备稳健知识。

## 四、 具体算例：三世界误差阈值 $KK$ 反例与 Sierpiński 二阶无知表

我们通过两个完全展开的有限算例，对比非传递误差框架下正内省 $K P \to K K P$ 的失效，以及 Sierpiński 拓扑框架下正内省保持与负内省（二阶无知）的破裂。

::: {.example #ex-wp-ch02-s01-margin-of-error-kk-failure-and-sierpinski-ignorance title="三世界误差阈值模型对正内省的击穿与 Sierpiński 拓扑的二阶无知"}
**算例一：三世界感知误差阈值框架下正内省 $K_R(P) \to K_R(K_R(P))$ 的失效。**
设可能世界集为 $W = \{w_0, w_1, w_2\}$（例如代表一棵树的真实高度分别为 $10\text{ m}, 11\text{ m}, 12\text{ m}$）。主体肉眼目测的分辨误差阈值为 $\pm 1\text{ m}$，即两个世界在认知上不可分辨（$R(w_i, w_j)$）当且仅当 $|i - j| \le 1$。该可达关系 $R$ 是自反且对称的，但**不传递**（因为 $R(w_0, w_1)$ 且 $R(w_1, w_2)$，但 $\neg R(w_0, w_2)$）。

考察命题 $P = \{w_0, w_1\}$（“树的高度不超过 $11\text{ m}$”）。我们逐个世界计算可达邻域 $R(w_i)$、一阶知识 $K_R(P)$ 与二阶知识 $K_R(K_R(P))$：

| 世界 $w_i$ | 可达认知替代集 $R(w_i)$ | $w_i \in P$ | 一阶知识 $w_i \in K_R(P)$（即 $R(w_i) \subseteq P$） | 二阶知识 $w_i \in K_R(K_R(P))$（即 $R(w_i) \subseteq K_R(P)$） |
| :---: | :---: | :---: | :---: | :---: |
| $w_0$ | $\{w_0, w_1\}$ | $\mathrm{T}$ | **$\mathrm{T}$**（因 $\{w_0, w_1\} \subseteq \{w_0, w_1\}$） | **$\mathrm{F}$**（因 $w_1 \in R(w_0)$ 但 $w_1 \notin K_R(P)$） |
| $w_1$ | $\{w_0, w_1, w_2\}$ | $\mathrm{T}$ | **$\mathrm{F}$**（因 $w_2 \in R(w_1)$ 但 $w_2 \notin P$） | **$\mathrm{F}$**（因 $R(w_1) \not\subseteq \{w_0\}$） |
| $w_2$ | $\{w_1, w_2\}$ | $\mathrm{F}$ | **$\mathrm{F}$**（因 $w_2 \notin P$） | **$\mathrm{F}$**（因 $R(w_2) \not\subseteq \{w_0\}$） |

由表可见：$K_R(P) = \{w_0\}$，而 $K_R(K_R(P)) = \emptyset$。在现实世界 $w_0$ 处，主体**知道** $P$（因为与 $10\text{ m}$ 不可分辨的只有 $10\text{ m}$ 和 $11\text{ m}$，两者皆满足 $P$），但主体**不知道自己知道 $P$**（因为在认知可通达的 $w_1 = 11\text{ m}$ 世界里，主体无法排除 $w_2 = 12\text{ m}$，因而不知道 $P$）。这精确展示了非传递可达关系如何破坏拓扑内部的幂等性，从而击穿 $K P \to K K P$。

**算例二：Sierpiński 拓扑空间上的正内省保持与二阶无知（对应 `partition_and_general_negative_introspection_contrast`）。**
现在转向二元载体 $X = \{\mathrm{False}, \mathrm{True}\}$ 上的 Sierpiński 拓扑 $\mathcal{T}_{\mathrm{Sierp}} = \{\emptyset, \{\mathrm{True}\}, X\}$（对应于传递但非对称的预序可达关系：$R(\mathrm{True}, \mathrm{True})$，而 $\mathrm{False}$ 可通达 $\{\mathrm{False}, \mathrm{True}\}$）。取知识算子 $K(S) := \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(S)$ 与目标命题 $P = \{\mathrm{True}\}$：

1. **一阶知识与正内省**：由于 $\{\mathrm{True}\}$ 是开集，$K(P) = \{\mathrm{True}\}$，再次取内部得 $K(K(P)) = \mathrm{interior}(\{\mathrm{True}\}) = \{\mathrm{True}\} = K(P)$。故正内省公理 $K K P = K P$ 在全空间严格成立。
2. **一阶无知与二阶无知**：一阶无知集为 $\mathrm{Ign}^1_K(P) = (K(P))^c = \{\mathrm{False}\}$。为了计算主体是否“知道自己不知道 $P$”，求 $\{\mathrm{False}\}$ 的拓扑内部：在 $\mathcal{T}_{\mathrm{Sierp}}$ 的三个开集 $\emptyset, \{\mathrm{True}\}, X$ 中，包含于 $\{\mathrm{False}\}$ 的最大开集只能是空集 $\emptyset$，故：

   $$K\big((K(P))^c\big) = \mathrm{interior}_{\mathcal{T}_{\mathrm{Sierp}}}(\{\mathrm{False}\}) = \emptyset.$$

3. **结论**：二阶无知集为 $\mathrm{Ign}^2_K(P) = \{\mathrm{False}\} \cap \emptyset^c = \{\mathrm{False}\} \neq \emptyset$。处于 $\mathrm{False}$ 状态的主体不知道 $\{\mathrm{True}\}$，同时由于缺乏可证伪的开集证据，也完全不知道自己正处于不知道的状态。

**算例三：布尔二世界上的局部纤维蕴涵闭合与非全局蕴涵表（对应 `fiber_implication_not_global_counterexample`）。**
在 $X = \{\mathrm{false}, \mathrm{true}\}$ 上，取容许域 $\mathrm{Adm}(x) := (x = \mathrm{true})$（例如 $\mathrm{true}$ 为“眼前是斑马”的正常观察世界，$\mathrm{false}$ 为“眼前是伪装成斑马的骡子”的非容许怀疑论世界），常值证据 $e(x) = ()$，前提 $P(x) = \mathrm{True}$，结论 $Q(x) = (x = \mathrm{true})$：

| 世界 $x$ | 容许性 $\mathrm{Adm}(x)$ | 证据 $e(x)$ | 前提 $P(x)$ | 结论 $Q(x)$ | 实质蕴涵 $P(x) \to Q(x)$ | 容许纤维蕴涵 $\mathrm{Adm}(x) \land P(x) \to Q(x)$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| $\mathrm{true}$（现实锚点） | $\mathrm{T}$ | $()$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ |
| $\mathrm{false}$（怀疑论世界） | $\mathrm{F}$ | $()$ | $\mathrm{T}$ | $\mathrm{F}$ | **$\mathrm{F}$** | **$\mathrm{T}$**（因 $\mathrm{Adm}(\mathrm{false}) = \mathrm{F}$） |

表格最后两列清晰显示：尽管无条件实质蕴涵 $P(x) \to Q(x)$ 在怀疑论世界 $\mathrm{false}$ 处破裂，但受容许域保护的局部纤维蕴涵在全空间恒真，从而使锚点 $\mathrm{true}$ 对 $Q$ 保持完整的稳健知识。
:::

## 五、 哲学史与认识论文献坐标评注

::: {.remark #rem-wp-ch02-s01-hintikka-williamson-luminosity-and-dretske-closure title="辛提卡、威廉姆森反明晰性论证与德雷茨克相关替代理论"}
本节的七条形式化定理为当代分析知识论的三大核心争论绘制了精确的逻辑边界图：

1. **辛提卡《知识与信念》（1962）与模态认知逻辑谱系（B vs S4 vs S5）**：辛提卡主张知识算子满足 S4 公理（含 $T$ 与 $4$: $K P \to K K P$），而经济博弈论中的奥曼（Robert Aumann, 1976）划分模型则进一步采纳 S5 公理（追加 $5$: $\neg K P \to K \neg K P$）。定理 `topological_knowledge_operator_laws` 与 `fiber_interior_equivalence` 证明了：S4 恰对应于一般拓扑空间的内部算子（自反传递预序框架），而 S5 则对应于每个开集同时也是闭集的等价类划分拓扑。
2. **威廉姆森《知识及其限度》（2000）的误差裕度与高阶无知**：威廉姆森通过索里特（Sorites）连续滑坡论证指出，凡涉及非平凡感知分辨率的心理或环境状态皆非“明晰的”（luminous），从而在自反对称但非传递的误差框架（算例一）中反驳了 $K P \to K K P$。而定理 `partition_and_general_negative_introspection_contrast`（算例二）则补充了另一条正交路径：即使我们保留传递性（从而保住 S4 正内省 $K K P = K P$），只要证据呈现半可判定的 Sierpiński 非对称性（肯定证据可观测、缺乏证据本身不可直接确证），负内省就会失效，使二阶无知 $\mathrm{Ign}^2_K(P)$ 成为必然结果。
3. **德雷茨克（Fred Dretske, 1970）的相关替代理论（Relevant Alternatives）**：面对笛卡尔式的“桶中之脑”怀疑论，德雷茨克提出知识只需要排除“相关的替代可能性”（即在容许域 $\mathrm{Adm}$ 内的替代世界），而无需排除遥远的非容许怀疑论世界。定理 `fiber_implication_not_global_counterexample` 与 `robust_knowledge_factivity` 为相关替代理论提供了严格的建设性模型：只要前提 $P$ 到结论 $Q$ 的蕴涵在当前证据纤维的容许子集上成立（`fiberImplication`），稳健知识就完全保持闭合，绝不会因为非容许世界（$x = \mathrm{false}$）违反 $P \to Q$ 而导致知识崩溃。`robust_knowledge_conjunction` 再把这一闭合推广到多前提情形：与凯伯格彩票悖论中的阈值式接受不同，稳健知识对合取封闭。
:::
