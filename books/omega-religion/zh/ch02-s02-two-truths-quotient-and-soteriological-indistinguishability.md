# 2.2 世俗谛与胜义谛双层读出商、操作不可分辨性与不坏假名

在[第 2.1 节](ch02-s01-nagarjuna-dependent-designation-and-emptiness-of-svabhava.md)阐明概念同一性的语境相对性与定义闭包的拓扑不变性之后，我们迎来了中观哲学最精微的方法论课题：**既然一切世俗名言皆无自性，为什么中观宗坚决反对毁弃世俗语言与伦理因果（“恶取空”），反而主张“不坏假名而说实相”？在形式化概念动力学中，精细的审察读出（胜义审察层）如何一方面严格收缩粗粒度读出（世俗名言层）的不可分辨核，另一方面又在有效实现像（Realized Image）与解脱目标商空间（Sufficiency Quotient）上唯一且无损地支撑世俗层面的有效法则？**

围绕这一核心课题，公元 7 世纪印度中观应成派（Prāsaṅgika-Madhyamaka）大师月称（Candrakīrti）在《显句论》（*Prasannapadā*）与《入中论》（*Madhyamakāvatāra* 6.23–28）中对“世俗谛（*saṃvṛti-satya*）”作出了经典的三重训释，并强调世俗名言在未经胜义量越界拆毁时具有完整的世间因果效能；而中国东晋高僧僧肇（384–414）在《肇论·不真空论》中更以“不动真际，为诸法立处；非离真而立处，立处即真也”道出了胜义实相与世俗假名在商空间分解上的同构统一。本节以七条经 Lean 4 内核验证的形式化定理（`LEAN ✓`）建立二谛双层商空间的完整数学理论。

## 2.2.1 读出精化的不可分辨收缩律与有效像上的唯一核因式分解

为什么深入审察（从粗读出 $q$ 进入细读出 $r$）既能破除粗层的混同妄执，又不会破坏粗层名言原本赖以运作的确定性法则？

在我们的形式化比较模型（**`MODEL`**）中，设粗粒度世俗读出为 $q : X \to \mathrm{Coarse}$，精细审察读出为 $r : X \to \mathrm{Fine}$。若粗读出通过细读出因式分解（即 $\operatorname{Refines}(q, r)$，存在因子映射 $f : \mathrm{Fine} \to \mathrm{Coarse}$ 使得 $q = f \circ r$），形式化定理 `refinement_shrinks_indistinguishability`（**`LEAN ✓`**）首先给出**精化传递相等律**：任何在细读出下具有相同观察值的状态对（$r(x) = r(y)$），在粗读出下必然也具有相同的世俗名言指派（$q(x) = q(y)$）！用等价核的偏序语言说，就是细读出的不可分辨核包含于粗读出的不可分辨核：$\operatorname{Setoid.ker}(r) \le \operatorname{Setoid.ker}(q)$。

更进一步，为了剔除概念余域中从未被任何实际状态触及的“空名虚位”，考察两个读出在状态空间 $X$ 上的**实际实现像（Realized Image）** $\operatorname{Set.range}(r)$ 与 $\operatorname{Set.range}(q)$，以及满射值域限制映射 $\operatorname{Set.rangeFactorization}(r) : X \to \operatorname{Set.range}(r)$ 与 $\operatorname{Set.rangeFactorization}(q) : X \to \operatorname{Set.range}(q)$。形式化定理 `realized_image_unique_factorization_iff_reverse_kernel`（**`LEAN ✓`**）证明了一条极其优美的**有效像唯一因式分解充要准则**：从细读出的实现像 $\operatorname{Set.range}(r)$ 到粗读出的实现像 $\operatorname{Set.range}(q)$ 存在**唯一**的交换因子映射 $\mathrm{factor}$（满足 $\operatorname{rangeFactorization}(q) = \mathrm{factor} \circ \operatorname{rangeFactorization}(r)$），**当且仅当**细读出的等价核包含于粗读出的等价核：

$$
\Big(\exists! \mathrm{factor} : \operatorname{Set.range}(r) \to \operatorname{Set.range}(q),\ \operatorname{rangeFactorization}(q) = \mathrm{factor} \circ \operatorname{rangeFactorization}(r)\Big) \iff \operatorname{Setoid.ker}(r) \le \operatorname{Setoid.ker}(q).
$$

在二谛论的哲学模型中，这一充要定理正是**“不坏假名”的数学基石**：胜义审察 $r$ 虽然把世俗读出 $q$ 的粗大纤维进一步细分（$\operatorname{ker}(r) \le \operatorname{ker}(q)$），但它绝不会使世俗层面的合法判断陷入混乱；恰恰相反，核包含关系保证在真实出现的经验现象域（实现像）上，存在**唯一确定**的投影法则 $\mathrm{factor}$ 将细层审察结果准确无误地映射回世俗名言！

::: {.viz src="two-truths-fibers" preset="factor" height="500"}
实现像上的唯一因子，以第二章的绳蛇模型为例。左列是细读出 $r = (a_0, a_1)$ 实际取到的 $4$ 个值，右列是粗读出 $q = a_0$ 的 $2$ 个值；每个左框只连向一个右框，$\ker r \le \ker q$，页面在实现像之间的 $16$ 个映射中数出恰有 $1$ 个交换。$r$ 的值域里还有 $2$ 个未实现的组合（虚线框），它们可以随意指派，把它们算上，交换的映射就有 $4$ 个。时间轴上的 $a_0 \to a_1$ 与 $a_1 \to a_0$ 两对出现分叉，没有任何映射交换。
:::

## 2.2.2 解脱目标族的极小充分商与“任务同一 vs. 全局同一”判准

佛教说法常强调“法尚应舍，何况非法”（《金刚经》筏喻）：修行者之所以建立名言分别，并非为了穷尽宇宙间一切与解脱无关的琐碎差异（如数清沙粒或考证箭羽材质，见《中部·箭喻经》*Cūḷamālunkya-sutta*, MN 63），而是为了准确回答一族关乎苦乐因果与解脱导向的**目标问题族（Target Family）** $\mathrm{targets} : \Pi i : I,\ X \to Y(i)$。

设联合目标剖面为 $\mathrm{profile} = \operatorname{jointReadout}(\mathrm{targets}) : X \to \Pi i : I,\ Y(i)$，其诱导的**规范目标商投影（Canonical Target-Profile Quotient Projection）**为：

$$
\mathrm{projection} : X \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{profile})), \qquad x \mapsto [x]_{\operatorname{ker}(\mathrm{profile})}.
$$

| 二谛商空间与控制维度 | 核心形式化定理 | 数学泛性质与核恒等式 | 中观“依俗得真、不坏假名”比较诠释（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **有效像唯一因式分解** | `refinement_shrinks_indistinguishability`, `realized_image_unique_factorization_iff_reverse_kernel` | $\big(\exists! f : \operatorname{range}(r) \to \operatorname{range}(q)\big) \iff \operatorname{ker}(r) \le \operatorname{ker}(q)$ | 深层审察 $r$ 精化世俗读出 $q$ 时，在真实经验像上唯一决定世俗名相，不坏世俗法则 |
| **目标族极小充分商** | `target_family_minimal_quotient` | $\forall i,\ \exists! d_i,\ \mathrm{targets}_i = d_i \circ \mathrm{proj}$，且凡充分读出均满足 $\operatorname{ker}(\mathrm{readout}) \le \operatorname{ker}(\mathrm{proj})$ | 针对解脱目标族 $\mathrm{targets}$，商空间 $X/\operatorname{ker}(\mathrm{profile})$ 是刚好够用且最精简的极小名言商 |
| **任务同一与全局同一** | `task_identity_global_identity_criterion` | $\operatorname{Injective}(\mathrm{taskIdentity}) \iff \operatorname{ker}(\mathrm{profile}) = \bot$；常值目标族严格分离两者 | 只要目标族无需区分无记琐事，解脱任务同一（商等价）就比底层绝对同一更经济 |
| **主动控制精化被动静观** | `control_identity_refines_passive`, `reverse_control_refinement_can_fail` | $\mathrm{passive} \subseteq \mathrm{control} \implies \operatorname{Refines}(\mathrm{id}_{\mathrm{pas}}, \mathrm{id}_{\mathrm{ctrl}})$，且存在二态模型使反向精化失败 | 仅靠被动静观可能抹除潜伏习气差异；引入主动对治控制动作才能分辨真伪解脱态 |
| **全动作控制商泛极小性** | `control_quotient_universal_minimality` | `ControlQuotient` 恢复当前读出、承载幺半群作用、决定一切动作结果，且 $\operatorname{ker}(\mathrm{controlProfile}) = \operatorname{ker}(\mathrm{DynClosure})$ | 在一切有限修行干预词下不可分辨的状态商，构成承载完备因果动力学的最简本体商 |

形式化定理 `target_family_minimal_quotient` 与 `task_identity_global_identity_criterion`（**`LEAN ✓`**）共同刻画了这一**解脱目标导向的极小商空间**：

1. **目标族唯一商下沉与极小充分性（`target_family_minimal_quotient`）**：每一个目标问题 $\mathrm{targets}(i)$ 都通过规范商投影 $\mathrm{projection}$ **唯一地**下沉分解（$\exists! \mathrm{descend}_i,\ \mathrm{targets}(i) = \mathrm{descend}_i \circ \mathrm{projection}$）；而且，对于任何足以回答全部目标问题的候选世俗读出 $\mathrm{readout} : X \to O$，其等价核必定比目标商投影更细（$\operatorname{Setoid.ker}(\mathrm{readout}) \le \operatorname{Setoid.ker}(\mathrm{projection})$）。换言之，$X / \operatorname{ker}(\mathrm{profile})$ 是能够完整回答全部解脱目标且**不含任何多余名相区分的最简商空间**！
2. **任务同一性与全局底层同一性的充要边界（`task_identity_global_identity_criterion`）**：两个状态在任务商投影下同一（$\mathrm{taskIdentity}(x) = \mathrm{taskIdentity}(y)$），当且仅当所有目标问题在它们之上给出完全相同的答案；任务商投影与全局底层相等完全重合（$\operatorname{Injective}(\mathrm{taskIdentity})$），当且仅当目标族联合忠实（$\operatorname{Setoid.ker}(\mathrm{profile}) = \bot$）；而在非忠实的常值目标族下，两个底层严格不等的状态（$x \neq y$）具有完全相同的任务同一性。这就为佛教“置答十四无记（不作无益于解脱的形上戏论区分）”提供了坚实的泛代数依据。

2.2.4 节算例一的箭喻在纤维板上是这样：

::: {.viz src="two-truths-fibers" preset="arrow" height="500"}
毒箭之喻。四个状态是苦或灭与竹箭或木箭的组合。只读苦灭 $r_1$ 时，四态折成两类，箭杆材质被并掉，解脱目标在每类上仍是常值；只读箭杆 $r_2$ 则不够。$X$ 的 $15$ 个划分中，目标在块上为常值的有 $4$ 个，都比这两类更细，所以这两类就是唯一最粗的充分商；目标剖面不是单射，任务同一严格粗于全局同一。
:::

## 2.2.3 主动控制商对被动读出的严格精化与动态闭包泛极小性

最后，当我们将静态读出扩展为包含践行与试炼的**动态动作系统**时，形式化定理 `control_identity_refines_passive` 与 `reverse_control_refinement_can_fail`（**`LEAN ✓`**）证明：若被动观察动作集是完整控制动作集的子集（$\mathrm{passive} \subseteq \mathrm{control}$），则全控制动作诱导的同一性读出必然精化被动同一性读出；反之，在布尔二状态模型中，若被动动作 $a = \mathrm{false}$ 将一切状态重置为 $\mathrm{false}$（如顺境安逸下烦恼潜伏不现），而主动控制动作 $a = \mathrm{true}$ 保持原状态（如逆境试炼下激发潜藏习气），则被动读出将 $\mathrm{false}$ 与 $\mathrm{true}$ 彻底混同，**反向精化严格失败**！

::: {.viz src="two-truths-fibers" preset="retreat" height="500"}
顺境与逆境。$x_0$ 是已断嗔根的阿罗汉，$x_1$ 是嗔种潜伏的凡夫。顺境动作 $p$（$a = \mathrm{false}$）把一切状态重置为 $\mathrm{false}$，两者都平静，落在同一条纤维；逆境动作 $t$（$a = \mathrm{true}$）保持原状，$x_1$ 动怒。时间轴走过 $\Sigma = \emptyset, \{p\}, \{t\}, \{p, t\}$：控制集 $\{p, t\}$ 下分不开的对含于被动集 $\{p\}$ 下的，而从被动读出到控制读出的 $2$ 个候选映射没有一个交换，反向精化失败。
:::

进而，当动作集构成作用在状态空间 $X$ 上的幺半群（`[Monoid M] [MulAction M X]`，代表任意有限步相继施行的修证动作复合）时，形式化定理 `control_quotient_universal_minimality`（**`LEAN ✓`**）证明：按全控制剖面 $\operatorname{controlProfile}(\mathrm{readout})(x)(m) = \mathrm{readout}(m \cdot x)$ 相等所作的商空间 $\operatorname{ControlQuotient}(\mathrm{readout})$，不仅能无损恢复当前读出、在商空间上良定义地承载幺半群状态转移作用、并决定任意动作后的公共结果，而且它是所有具备这三项闭环性质的候选概念读出在实现像上的**唯一泛极小商（最粗完备商）**，其等价核与任意有限干预词动态闭包 $\operatorname{DynClosure}$ 的等价核严格相等！

## 2.2.4 形式化定义、定理、箭喻与顺逆境算例及月称僧肇文献考据

我们将本节关于有效像唯一因式分解、目标极小充分商以及幺半群全控制商的结论汇总如下。

::: {.definition #def-rel-ch02-s02-two-truths-quotient-and-control-profile title="有效像因式分解、目标族充分商、主动控制同一性与幺半群控制商"}
在比较宗教学的形式化模型（`MODEL`）中，**二谛双层商与操作控制完备系统**包含以下四组核心构造：

1. **有效实现像与值域分解**：对任意概念读出 $q : \operatorname{Concept}(X, C)$，其实践实现像为子类型 $\operatorname{Set.range}(q) = \{c : C \mid \exists x : X,\ q(x) = c\}$，满射值域分解为 $\operatorname{Set.rangeFactorization}(q) : X \to \operatorname{Set.range}(q)$；
2. **目标族联合剖面与任务同一商**：对目标问题族 $\mathrm{targets} : \Pi i : I,\ X \to Y(i)$，联合剖面为 $\mathrm{profile} = \operatorname{jointReadout}(\mathrm{targets})$，任务同一商投影为 $\mathrm{taskIdentity}(x) = \operatorname{Quotient.mk}(\operatorname{Setoid.ker}(\mathrm{profile}), x)$；
3. **动作子集诱导的操作同一性读出**：对允许动作集 $\mathrm{allowed} \subseteq \mathrm{Action}$、作用 $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 与观察 $\mathrm{observe} : \operatorname{Concept}(\mathrm{State}, \mathrm{Output})$，定义动作同一性读出 $\operatorname{actionIdentity}(\mathrm{allowed}, \mathrm{act}, \mathrm{observe})(x)(a) = \mathrm{observe}(\mathrm{act}(a.1, x))$；
4. **幺半群全控制剖面与控制商**：在幺半群作用 `[Monoid M] [MulAction M X]` 与基础读出 $\mathrm{readout} : \operatorname{Concept}(X, O)$ 下，全控制剖面为 $\operatorname{controlProfile}(\mathrm{readout})(x)(m) = \mathrm{readout}(m \cdot x)$，控制商类型为 $\operatorname{ControlQuotient}(\mathrm{readout}) := \operatorname{Quotient}(\operatorname{Setoid.ker}(\operatorname{controlProfile}(\mathrm{readout})))$，商投影为 $\operatorname{controlProjection}(\mathrm{readout})$。

:::

::: {.theorem #thm-rel-ch02-s02-refinement-factorization-and-realized-image-kernel title="精化收缩不可分辨核定理与实现像唯一因式分解充要定理" lean="D5/S3/ConceptDynamics/RefinementFactorization/RefinementShrinksIndistinguishability.refinement_shrinks_indistinguishability D5/S3/ConceptDynamics/RefinementFactorization/RealizedImageKernelFactorization.realized_image_unique_factorization_iff_reverse_kernel"}
在 [@def-rel-ch02-s02-two-truths-quotient-and-control-profile] 的设定下，粗细双层读出之间的因式分解与等价核服从以下两条定理：

1. **精化读出相等蕴含粗读出相等（`refinement_shrinks_indistinguishability`）**：若粗读出 $q_C : \operatorname{Concept}(X, C)$ 通过细读出 $q_D : \operatorname{Concept}(X, D)$ 因式分解（$\operatorname{Refines}(q_C, q_D)$），则对任意 $x, y \in X$，$q_D(x) = q_D(y)$ 蕴含 $q_C(x) = q_C(y)$。
2. **实现像上的唯一因子映射与反向核包含充要等价（`realized_image_unique_factorization_iff_reverse_kernel`）**：对任意粗读出 $q : \operatorname{Concept}(X, \mathrm{Coarse})$ 与细读出 $r : \operatorname{Concept}(X, \mathrm{Fine})$，从 $\operatorname{Set.range}(r)$ 到 $\operatorname{Set.range}(q)$ 存在唯一的映射与值域分解交换，当且仅当 $r$ 的等价核包含于 $q$ 的等价核：
   $$
   \Big(\exists! \mathrm{factor} : \operatorname{Set.range}(r) \to \operatorname{Set.range}(q),\ \operatorname{Set.rangeFactorization}(q) = \mathrm{factor} \circ \operatorname{Set.rangeFactorization}(r)\Big) \leftrightarrow \operatorname{Setoid.ker}(r) \le \operatorname{Setoid.ker}(q).
   $$

:::

::: {.proof}
在 `refinement_shrinks_indistinguishability` 中，展开 $\operatorname{Refines}(q_C, q_D)$ 取因子 $\mathrm{factor} : D \to C$ 满足 $q_C = \mathrm{factor} \circ q_D$，由 `congrFun` 与 `congrArg factor sameFineReadout` 立即得到 $q_C(x) = \mathrm{factor}(q_D(x)) = \mathrm{factor}(q_D(y)) = q_C(y)$（零公理）。

在 `realized_image_unique_factorization_iff_reverse_kernel` 中，将 $\operatorname{Set.rangeFactorization}(q)$ 与 $\operatorname{Set.rangeFactorization}(r)$ 包装为满射有效概念 `qEffective` 与 `rEffective`（由 `Set.rangeFactorization_surjective` 证其满射性），调用 `effective_refines_iff_reverse_kernel` 并利用 `Set.rangeFactorization_eq_rangeFactorization_iff` 识别值域分解核与原读出核，即得存在性等价于 $\operatorname{Setoid.ker}(r) \le \operatorname{Setoid.ker}(q)$；至于因子映射的唯一性，由 $\operatorname{Set.rangeFactorization}(r)$ 的满射性对任意像点取原像 $x \in X$ 即可逐点固定因子值。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch02-s02-target-family-minimal-quotient-and-global-criterion title="目标族极小充分商定理与任务同一性等于全局同一性充要判准" lean="D5/S3/ConceptDynamics/SufficiencyQuotient/TargetFamilyMinimalQuotient.target_family_minimal_quotient D5/S3/ConceptDynamics/SufficiencyQuotient/TaskIdentityGlobalIdentityCriterion.task_identity_global_identity_criterion"}
对于索引目标问题族 $\mathrm{targets} : \Pi i : I,\ X \to Y(i)$ 及其联合剖面 $\mathrm{profile} = \operatorname{jointReadout}(\mathrm{targets})$，以下两条商空间定理成立：

1. **目标族唯一商下沉与充分读出核极小性（`target_family_minimal_quotient`）**：若读出 $\mathrm{readout} : X \to O$ 足以恢复每一个目标（$\forall i,\ \exists f_i : O \to Y(i),\ \mathrm{targets}(i) = f_i \circ \mathrm{readout}$），则对每个指标 $i \in I$，目标 $\mathrm{targets}(i)$ 均唯一地通过规范商投影 $\mathrm{projection} : X \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{profile}))$ 下沉分解，且 $\mathrm{readout}$ 的等价核同时包含于 $\mathrm{profile}$ 与 $\mathrm{projection}$ 的等价核：
   $$
   \Big(\forall i,\ \exists! \mathrm{descend} : \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{profile})) \to Y(i),\ \mathrm{targets}(i) = \mathrm{descend} \circ \mathrm{projection}\Big)
   $$
   $$
   \wedge\ \operatorname{Setoid.ker}(\mathrm{readout}) \le \operatorname{Setoid.ker}(\mathrm{profile}) \ \wedge\ \operatorname{Setoid.ker}(\mathrm{readout}) \le \operatorname{Setoid.ker}(\mathrm{projection}).
   $$
2. **任务同一与全局同一的重合准则及分离见证（`task_identity_global_identity_criterion`）**：任意两状态 $x, y \in X$ 具有相同的任务商等价类（$\mathrm{taskIdentity}(x) = \mathrm{taskIdentity}(y)$）当且仅当所有目标在它们之上取值相同（$\forall i,\ \mathrm{targets}(i)(x) = \mathrm{targets}(i)(y)$）；任务商投影是单射当且仅当联合剖面单射（亦即 $\operatorname{Setoid.ker}(\mathrm{profile}) = \bot$）；且存在布尔状态域上的常值目标族使两个严格不等的状态具有相同的任务同一性。

:::

::: {.proof}
在 `target_family_minimal_quotient` 中，对每个指标 $i$ 用 `Quotient.lift (targets i)` 构造商下沉映射 $\mathrm{descend}$，并由 `Quotient.inductionOn` 证明唯一性；若 $\mathrm{readout}(x) = \mathrm{readout}(y)$，则由充分性假设 $\mathrm{targets}(i) = f_i \circ \mathrm{readout}$ 知每个目标分量皆相等，故 $(x, y) \in \operatorname{Setoid.ker}(\mathrm{profile})$，再由 `Quotient.sound` 得 $(x, y) \in \operatorname{Setoid.ker}(\mathrm{projection})$（零公理）。

在 `target_family_minimal_quotient` 的基础上，`task_identity_global_identity_criterion` 的第一部分由 `Quotient.exact`、`Quotient.sound` 与 `Setoid.injective_iff_ker_bot` 直接给出；第二部分调用 `constant_concept_family_not_jointly_faithful` 在 $\mathrm{Bool}$ 上的常值目标见证，证明 $\mathrm{false} \neq \mathrm{true}$ 在任务商中合并为同一类（零公理）。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch02-s02-control-refines-passive-and-universal-minimality title="主动控制同一性精化被动读出定理、反向失败反例与全控制商泛极小定理" lean="D5/S3/ConceptDynamics/Control/ControlIdentityRefinesPassive.control_identity_refines_passive D5/S3/ConceptDynamics/Control/ControlIdentityRefinesPassive.reverse_control_refinement_can_fail D5/S3/ConceptDynamics/Control/ControlQuotientUniversalMinimality.control_quotient_universal_minimality"}
在动态操作与幺半群控制作用下，以下三条定理成立：

1. **全控制同一性精化被动同一性（`control_identity_refines_passive`）**：若被动动作集包含于控制动作集（$\mathrm{passive} \subseteq \mathrm{control}$），则控制动作同一性读出精化被动动作同一性读出，且控制不可分辨关系包含于被动不可分辨关系：
   $$
   \operatorname{Refines}\big(\operatorname{actionIdentity}(\mathrm{passive}, \mathrm{act}, \mathrm{observe}),\ \operatorname{actionIdentity}(\mathrm{control}, \mathrm{act}, \mathrm{observe})\big) \ \wedge\ \operatorname{actionIndistinguishability}(\mathrm{control}) \subseteq \operatorname{actionIndistinguishability}(\mathrm{passive}).
   $$
2. **被动同一性无法反向恢复全控制同一性的有限见证（`reverse_control_refinement_can_fail`）**：在布尔状态与动作域 $\mathrm{Bool}$ 上，令 $\mathrm{passive} = \{\mathrm{false}\} \subseteq \mathrm{Set.univ} = \mathrm{control}$，作用为 $\mathrm{act}(a, s) = (\text{if } a \text{ then } s \text{ else } \mathrm{false})$，观察为 $\mathrm{observe} = \mathrm{id}$。则全控制同一性严格精化被动同一性，而反向精化不成立（$\neg\operatorname{Refines}(\mathrm{id}_{\mathrm{control}}, \mathrm{id}_{\mathrm{passive}})$）。
3. **幺半群全控制商的闭环完备性与泛极小性（`control_quotient_universal_minimality`）**：在幺半群作用 `[Monoid M] [MulAction M X]` 下，控制商投影 $\operatorname{controlProjection}(\mathrm{readout}) : X \to \operatorname{ControlQuotient}(\mathrm{readout})$ 通过 $\operatorname{controlReadout}$ 恢复当前读出、通过 $\operatorname{controlAction}(m)$ 与每个动作转移交换、并通过 $\operatorname{controlOutcome}(m)$ 决定每个动作后的观察结果；任何同时满足这三项性质的候选概念读出 $\mathrm{candidate} : \operatorname{Concept}(X, B)$，其在实现像上的值域分解均**唯一地**映射至控制商投影的实现像；且全控制剖面的等价核恒等于有限干预词动态闭包的等价核：
   $$
   \operatorname{Setoid.ker}\big(\operatorname{controlProfile}(\mathrm{readout})\big) = \operatorname{Setoid.ker}\big(\operatorname{DynClosure}(\mathrm{readout}, (\cdot \bullet \cdot))\big).
   $$

:::

::: {.proof}
在 `control_identity_refines_passive` 中，由子类型嵌入 $a \in \mathrm{passive} \mapsto a \in \mathrm{control}$ 直接构造限制因子，第二子句复用 `action_expansion_shrinks_indistinguishability`。在 `reverse_control_refinement_can_fail` 中，由于唯一被动动作 $a = \mathrm{false}$ 将状态 $\mathrm{false}$ 与 $\mathrm{true}$ 均映射为 $\mathrm{false}$，两状态在 $\mathrm{passive}$ 下具有完全相同的动作同一性剖面；但主动动作 $a = \mathrm{true}$ 保持状态不变，从而在 $\mathrm{control}$ 下区分 $\mathrm{false}$ 与 $\mathrm{true}$，故任何因子映射均不可能从被动剖面恢复控制剖面。

在 `control_quotient_universal_minimality` 中，当前读出恢复（在幺元 $1 \in M$ 处利用 `one_smul` 求值）、商动作交换（利用结合律 `mul_smul` 将延续动作左乘复合）与单步结果决定均由定义自反性 `rfl` 成立；对任意满足三条件的候选读出 $\mathrm{candidate}$，若 $\mathrm{candidate}(x) = \mathrm{candidate}(y)$，则由第三条件知对一切 $m \in M$ 均有 $\mathrm{readout}(m \cdot x) = \mathrm{readout}(m \cdot y)$，即 $\operatorname{Setoid.ker}(\mathrm{candidate}) \le \operatorname{Setoid.ker}(\operatorname{controlProjection})$，调用 `realized_image_unique_factorization_iff_reverse_kernel` 立即给出实现像上的唯一因子映射！最后，对有限动作词 $w \in \operatorname{List}(M)$ 施行归纳法，利用幺半群乘法将词轨迹归约为单元素作用，证得 $\operatorname{controlProfile}$ 与 $\operatorname{DynClosure}$ 的等价核完全相等。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch02-s02-soteriological-quotient-and-active-vs-passive-readout title="手算算例：《箭喻经》解脱目标极小商折叠与“顺境静坐 vs. 逆境试炼”的控制商分离"}
我们通过两个四状态与二状态手算算例，直观展示目标极小商与主动控制商的运作机制：

1. **算例一（《中部·箭喻经》解脱目标极小充分商的手算折叠）**：
   设某中毒箭者面临四个经验状态 $X = \{s_{(\text{苦},\text{竹箭})},\ s_{(\text{苦},\text{木箭})},\ s_{(\text{灭},\text{竹箭})},\ s_{(\text{灭},\text{木箭})}\}$，其中第一坐标记录“身心是否仍在受毒箭之苦（苦/灭）”，第二坐标记录“箭杆是竹制还是木制（无记戏论属性）”。若考察全细节读出 $r = \mathrm{id}_X$，其等价核为离散相等 $\operatorname{ker}(r) = \bot$（4 个单点类）；若解脱目标族仅关心拔箭止苦单一目标 $\mathrm{target}(s) \in \{\text{苦}, \text{灭}\}$，则联合目标剖面的等价核将不同箭杆材质折叠为两个二元等价类：
   $$
   X / \operatorname{ker}(\mathrm{target}) = \Big\{\big\{s_{(\text{苦},\text{竹箭})}, s_{(\text{苦},\text{木箭})}\big\},\ \big\{s_{(\text{灭},\text{竹箭})}, s_{(\text{灭},\text{木箭})}\big\}\Big\}.
   $$
   由 [@thm-rel-ch02-s02-target-family-minimal-quotient-and-global-criterion]，$X/\operatorname{ker}(\mathrm{target})$ 是唯一能无损决定拔箭救度目标且滤除一切无记材质戏论的**极小充分商空间**；在此商空间内，$s_{(\text{苦},\text{竹箭})}$ 与 $s_{(\text{苦},\text{木箭})}$ 具有完全相同的任务同一性，无需为箭杆材质浪费分秒。
2. **算例二（潜伏习气在被动静观与主动逆境试炼下的控制商分离）**：
   考察两位修行者的心相状态：$x_0 = \mathrm{false}$（已断除根本嗔根的阿罗汉心）与 $x_1 = \mathrm{true}$（仅在顺境禅定中暂时伏住嗔火、但潜藏嗔种未断的凡夫心）。设当前公开情绪读出为 $\mathrm{observe} : \mathrm{Bool} \to \{\text{平静}, \text{嗔怒}\}$（$\mathrm{false} \mapsto \text{平静}, \mathrm{true} \mapsto \text{嗔怒}$）。在被动顺境动作 $a_{\mathrm{passive}} = \mathrm{false}$ 下，顺境安养使两人的表层现行均处于平静态 $\mathrm{act}(\mathrm{false}, s) = \mathrm{false}$，故在 $\mathrm{passive} = \{\mathrm{false}\}$ 下，$\mathrm{observe}(\mathrm{act}(\mathrm{false}, x_0)) = \text{平静} = \mathrm{observe}(\mathrm{act}(\mathrm{false}, x_1))$，两人在被动静观下**完全不可分辨**；而在主动逆境违缘试炼动作 $a_{\mathrm{test}} = \mathrm{true}$ 下，违缘触发潜藏状态 $\mathrm{act}(\mathrm{true}, s) = s$，此时 $\mathrm{observe}(\mathrm{act}(\mathrm{true}, x_0)) = \text{平静} \neq \text{嗔怒} = \mathrm{observe}(\mathrm{act}(\mathrm{true}, x_1))$！
   这精确复现了 [@thm-rel-ch02-s02-control-refines-passive-and-universal-minimality]（第 (2) 与第 (3) 款）：唯有将一切允许的干预试炼动作纳入幺半群控制商 $\operatorname{ControlQuotient}$，才能将“真断惑”与“假伏惑”在最简完备商空间中彻底分辨。

:::

::: {.remark #rem-rel-ch02-s02-candrakirti-prasannapada-and-sengzhao-bu-zhen-kong-lun title="文献考据：月称《显句论》《入中论》二谛释义与僧肇《不真空论》“立处即真”"}
本节的形式化定理与印汉中观传统的两部核心典籍形成了高度契合的文献印证：

1. **月称《显句论》（*Prasannapadā* 492.10–12）与《入中论》（*Madhyamakāvatāra* 6.23–28）的二谛与不坏世俗**：
   月称在《入中论》卷六第 23 颂中指出：“由于诸法见真妄，故得诸法有二体；说见真境即真谛，所见虚妄名俗谛。”并在《显句论》（注释《中论》24.8）中给出世俗（*saṃvṛti*）的三义：一者障覆实性（无明覆障），二者互相依待（缘起相依），三者世间名言共许（*saṃketa / loka-vyavahāra*）。月称极力强调：在世间共许的商空间内，农夫耕种得谷、造业感果的世俗法则秩然不乱；胜义审察只是破除将世俗商等价类妄执为自性实体的越界增益，而非抹杀世俗商映射本身。本节 [@thm-rel-ch02-s02-refinement-factorization-and-realized-image-kernel] 的 `realized_image_unique_factorization_iff_reverse_kernel` 从数学上证实了这一点：当细读出 $r$ 的核包含于世俗读出 $q$ 的核时，世俗实现像上的因子映射 $\mathrm{factor}$ 不仅存在而且**唯一**，故深层空性审察非但不破坏世俗名言法则，反而为其提供了唯一的商因式分解保证。
2. **僧肇《肇论·不真空论》的“不动真际为诸法立处”**：
   鸠摩罗什门下四哲之首僧肇在《不真空论》（《大正新修大藏经》第 45 册 No. 1858，第 152 页上栏至第 153 页上栏）中批评了当时玄学化的“本无、即色、心无”三家偏解，写道：“《放光》云：‘诸法假号不真。’譬如幻夫，非无幻夫，幻夫非真夫也。夫以名求物，物无当名之实；以物求名，名无得物之功……然则《道行》云‘心亦不有亦不无’，《中观》云‘物从因缘故不有，缘起故不无’，寻理即其然矣……故《成具》云：‘菩萨处计常之中而演非常之教；不动真际，为诸法立处。’非离真而立处，立处即真也。”在我们的形式化模型中，“物无当名之实”即读出等价核严格粗于底层相等（无孤立自性），而“不动真际，为诸法立处”则对应 [@thm-rel-ch02-s02-target-family-minimal-quotient-and-global-criterion] 与 [@thm-rel-ch02-s02-control-refines-passive-and-universal-minimality] 中的泛极小目标商与控制商：诸法名相之“立处”，恰恰是同一实相状态空间在特定解脱目标与控制动作幺半群下生成的规范极小商投影。

:::
