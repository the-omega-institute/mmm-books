# 第二章 道可道与名可名：老子道名边界、庄子齐物视角与相对否定扩张

> “道可道，非常道；名可名，非常名。”
> ——《老子》第一章
>
> “物无非彼，物无非是。自彼则不见，自知则知之。故曰：彼出于是，是亦因彼。”
> ——《庄子·内篇·齐物论》

在第一章中，我们看到观察者通过概念切分 $q : X \to B$ 将状态空间划分为依值概念纤维，并用商切分等价核来界定“同”与“异”。然而，一旦观察者不仅满足于被动分类，而且试图用语言中的“名”（Name / Expression）去指称某个特定的概念子集 $C \subseteq X$，并用“非”（Negation / Complement）去划定它的对立面，两个困扰东西方哲学两千余年的核心难题便接踵而至：

第一个难题是**命名的边界与未名余量**：为什么《老子》开篇便断言一切可被言说、可被界定的“名”都无法穷尽“常道”？在形式逻辑中，一个具有实际区分力的概念命名需要满足什么条件？如果一个名字试图囊括整个视域而毫无排除，或者如果每一个容许的表达都在视域内留下非空余量，命名的形式边界在哪里？

第二个难题是**视域依赖的否定与粗粒化投影下的“是非混同”**：《庄子·齐物论》深刻指出，人们在争辩“是”与“彼（非）”时，往往忘记了“否定”总是相对于某个隐含的观察视域（Ambient Horizon）和特定的读出分辨率而言的。当观察视域从旧世界 $U_{\mathrm{old}}$ 扩张到更广阔的新世界 $U_{\mathrm{new}}$ 时，原本对一个命题 $P$ 的否定会发生什么变化？更有甚者，当两个观察者通过一个粗粒化的满射读出 $f : X \twoheadrightarrow B$ 去观察底层概念 $A \subseteq X$ 及其补集 $A^c$ 时，什么条件下“反面的表象” $f(A^c)$ 才会恰好等于“表象的反面” $(f(A))^c$？什么条件下两者又会相互重叠，从而在表象层面上呈现出庄子所谓的“彼亦一是非，此亦一是非”？

::: {.film src="name-and-remainder"}
动画：在三状态视域 $H$ 中，名 $C$ 是真部分当且仅当余量 $H \setminus C$ 非空；视域扩张、准入 $s_4$ 后，$P = \{s_1\}$ 的相对否定随之变大；三词读出把 $s_2, s_3$ 归入同一根混合纤维，于是 $A = \{s_1, s_2\}$ 的补集之像严格大于像之补，而十六个子集中恰有八个可观测事件（[@thm-phil-ch02-dao-boundary-and-relative-complement]、[@thm-phil-ch02-observable-event-algebra-duality]）。
:::

本章将运用形式概念动力学中的道名边界特化（`DaoConceptBoundarySpecialization`）、相对否定扩张（`RelativeNegation`）、直像补集饱和（`DirectImageComplementSaturation`）以及可观测事件布尔代数表示定理（`ObservableEventAlgebraRepresentation`），对上述两个问题给出经由 Lean 4 内核验证的精确解答。

---

## 2.1 视域内的道名边界与相对否定扩张

在古典逻辑中，人们习惯于假设存在一个固定不变、无所不包的全集 $X$，并把概念 $C$ 的否定简单写成绝对补集 $C^c = X \setminus C$。然而，任何一个具体的观察者或历史中的话语共同体，在实际进行命名与判断时，都只能在一个特定的**观察视域（Horizon / Ambient Universe）** $H \subseteq X$ 内部运作。

当我们把视域 $H$ 显式写进定义时，《老子》第一章中“可名之名”与“视域整体”之间的张力便立刻获得了清晰的集合论表征：

- 若一个概念 $C$ 要在视域 $H$ 内部成为一个**有界限、有规定性的特定部分**（即真子集 $C \subset H$，斯宾诺莎所谓“一切规定都是否定” *Omnis determinatio est negatio*），它就必须一方面落在视域之内（$C \subseteq H$），另一方面在视域内部留下一个**非空的相对余量** $(H \setminus C).\operatorname{Nonempty}$。
- 反之，若某人企图造出一个囊括整个视域的全称大名 $C = H$，虽然余量消失了（$H \setminus H = \emptyset$），但这个名字在视域 $H$ 内部也失去了任何排除与区分对立面的能力（不再是 $H$ 的真部分 $C \subset H$）；而只要一个语言体系中的所有容许表达 $\operatorname{meaning}(e)$ 都必须在视域 $H$ 内借由排除某个非空对立面来获得规定性（$\forall e,\; (H \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$），那么没有任何一个单一表达——包括被命名为“道”的那个语词符号 $\operatorname{daoName}$ 本身——能够穷尽整个视域 $H$！

更进一步，当观察者通过新的经验、新的准入条件（`ADMIT`）将视域从旧视域 $U_{\mathrm{old}}$ 扩张到新视域 $U_{\mathrm{new}}$（满足 $P \subseteq U_{\mathrm{old}} \subseteq U_{\mathrm{new}}$）时，同一个正命题 $P$ 的**相对否定** $\operatorname{relativeNegation}(U, P) := U \setminus P$ 并不会停留在原地，而是精确地分裂为两部分的不交并：
$$U_{\mathrm{new}} \setminus P = (U_{\mathrm{old}} \setminus P) \;\cup\; (U_{\mathrm{new}} \setminus U_{\mathrm{old}}).$$
换言之，每当视域向外推开一层，任何既有概念的“反面”都会自动吸纳新开启的未知边疆 $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$。

::: {#def-phil-ch02-dao-horizon-and-relative-negation .definition title="观察视域、相对否定、纤维饱和与可观测事件代数（relativeNegation & observableEventAlgebra）"}
设 $X, O, Q, B$ 为类型。我们在状态空间 $X$ 上定义以下四组核心结构：

1. **视域内的概念真部分与相对否定（`relativeNegation`）**：给定观察视域（环境全集）$U \subseteq X$ 与概念（或命题子集）$P \subseteq X$，定义 $P$ 在视域 $U$ 内的**相对否定**为集合差
   $$\operatorname{relativeNegation}(U, P) := U \setminus P = \{x \in X \mid x \in U \;\land\; x \notin P\}.$$
   称概念 $C$ 在视域 $H$ 内具有**非平凡概念边界**，若 $C$ 是 $H$ 的真子集（$C \subset H$）。
2. **读出纤维饱和（Fiber Saturation）**：给定读出映射 $f : X \to B$ 与子集 $A \subseteq X$，称 $A$ 沿着 $f$ 的纤维是**饱和的**（即为完整读出纤维之并），若 $A$ 等于其直像的原像：
   $$A = f^{-1}(f(A)) \quad \text{（在 Lean 4 中记作 } A = f \mathbin{{}^{-1}\!'} (f \mathbin{''} A) \text{）}.$$
3. **可观测事件族与可观测事件布尔子代数（`observableEventAlgebra` & `observableEventBooleanAlgebra`）**：给定概念读出 $q : \operatorname{Concept} X O$，称事件子集 $E \subseteq X$ 是**经由 $q$ 可观测的**，若 $E$ 的成员关系在 $q$ 的每一根读出纤维上保持恒定：
   $$\operatorname{observableEventAlgebra}(q) := \big\{E \subseteq X \;\big|\; \forall x, y \in X,\; q(x) = q(y) \to (x \in E \leftrightarrow y \in E)\big\}.$$
   由于纤维恒定性质在有限并（$\cup$）、有限交（$\cap$）、补集（${}^c$）及空集（$\emptyset$）下封闭，`observableEventAlgebra q` 构成幂集布尔代数 $\mathcal{P}(X) = \operatorname{Set} X$ 的一个布尔子代数，记为 $\operatorname{observableEventBooleanAlgebra}(q) : \operatorname{BooleanSubalgebra}(\operatorname{Set} X)$。
4. **有效值域分解（`Set.rangeFactorization`）**：记 $\operatorname{Set.range}(q) = \{o \in O \mid \exists x \in X,\; q(x) = o\}$ 为概念 $q$ 的实际实现像集（有效坐标子类型），$\operatorname{Set.rangeFactorization}(q) : X \twoheadrightarrow \operatorname{Set.range}(q)$ 为把每个状态 $x$ 映为其实现值 $\langle q(x), \langle x, \operatorname{rfl}\rangle\rangle$ 的典范满射。
:::

---

## 2.2 道名边界定理、相对补集扩张定理与直像补集饱和律

下面的定理将道家视域中的命名边界、视域扩张下的相对否定分解，以及粗粒化满射投影下“表象之反面”与“反面之表象”重合的充要条件，封装为三条经过 Lean 4 内核验证的形式定律。

::: {#thm-phil-ch02-dao-boundary-and-relative-complement .theorem lean="D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.concept_boundary_iff_nonempty_remainder D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/Negation/RelativeComplement.relativeComplement_domain_extension_disjoint D5/S3/ConceptDynamics/Negation/DirectImageComplementSaturation.image_complement_iff_saturated" title="道名边界特化定理、相对否定视域扩张定理与直像补集纤维饱和充要条件"}
设 $X, B$ 为类型。在 Lean 4 形式化内核中，以下三项关于概念边界、相对否定与满射读出下补集保持的定理成立：

1. **道名边界与非空相对余量充要定理（`concept_boundary_iff_nonempty_remainder`）**：对状态空间 $X$ 上的任意观察视域 $\operatorname{horizon} \subseteq X$ 与概念子集 $\operatorname{concept} \subseteq X$，该概念成为视域的真部分，当且仅当它包含于视域之内且在视域中留下非空的未名相对余量：
   $$\operatorname{concept} \subset \operatorname{horizon} \iff \operatorname{concept} \subseteq \operatorname{horizon} \;\land\; (\operatorname{horizon} \setminus \operatorname{concept}).\operatorname{Nonempty}.$$
2. **视域扩张下的相对否定分解定理（`relative_complement_expansion`）**：设命题子集 $\operatorname{proposition} \subseteq X$ 包含于旧视域 $\operatorname{oldUniverse}$ 内（$\operatorname{proposition} \subseteq \operatorname{oldUniverse}$），且旧视域包含于扩张后的新视域 $\operatorname{newUniverse}$ 内（$\operatorname{oldUniverse} \subseteq \operatorname{newUniverse}$）。则该命题在新视域中的相对否定精确分解为它在旧视域中的相对否定与新准入区域之并：
   $$\operatorname{relativeNegation}(\operatorname{newUniverse},\; \operatorname{proposition}) = \operatorname{relativeNegation}(\operatorname{oldUniverse},\; \operatorname{proposition}) \;\cup\; (\operatorname{newUniverse} \setminus \operatorname{oldUniverse}).$$
   并且这两部分互不相交（`relativeComplement_domain_extension_disjoint`）：对任意集合 $A, U, V \subseteq X$，旧相对补 $U \setminus A$ 与新准入区域 $V \setminus U$ 不交，故上式是一个不交并。
3. **满射读出下直像与补集可交换的纤维饱和充要定理（`image_complement_iff_saturated`）**：设 $f : X \to B$ 为满射读出（$\operatorname{Function.Surjective} f$），$A \subseteq X$ 为任意状态子集。则 $A$ 的补集在 $f$ 下的直像等于 $A$ 的直像在 $B$ 中的补集，当且仅当 $A$ 是 $f$ 的若干完整读出纤维之并（即满足纤维饱和性 $A = f^{-1}(f(A))$）：
   $$f \mathbin{''} A^c = (f \mathbin{''} A)^c \iff A = f \mathbin{{}^{-1}\!'} (f \mathbin{''} A).$$
:::

::: proof
1. 在 `DaoConceptBoundarySpecialization.lean` 中，由真子集的集合论刻画 `Set.ssubset_iff_exists`，$\operatorname{concept} \subset \operatorname{horizon}$ 等价于 $\operatorname{concept} \subseteq \operatorname{horizon}$ 且存在见证点 $x \in \operatorname{horizon}$ 满足 $x \notin \operatorname{concept}$；而后者按差集与非空性的定义恰为 $(\operatorname{horizon} \setminus \operatorname{concept}).\operatorname{Nonempty}$。
2. 在 `RelativeNegation.lean` 中，对任意点 $x \in X$ 检验成员关系：若 $x \in \operatorname{newUniverse} \setminus \operatorname{proposition}$，按排中律对 $x \in \operatorname{oldUniverse}$ 分情况讨论——若 $x \in \operatorname{oldUniverse}$ 则 $x \in \operatorname{oldUniverse} \setminus \operatorname{proposition}$，否则 $x \in \operatorname{newUniverse} \setminus \operatorname{oldUniverse}$；反之，若 $x$ 属于右端第一项，由 $\operatorname{oldUniverse} \subseteq \operatorname{newUniverse}$ 知 $x \in \operatorname{newUniverse} \setminus \operatorname{proposition}$；若 $x \in \operatorname{newUniverse} \setminus \operatorname{oldUniverse}$，由 $\operatorname{proposition} \subseteq \operatorname{oldUniverse}$ 知 $x \notin \operatorname{proposition}$，故同样属于左端。不交性只需注意 $U \setminus A \subseteq U$，而 $V \setminus U$ 与 $U$ 不交。
3. 在 `DirectImageComplementSaturation.lean` 中，由于恒有 $A \subseteq f^{-1}(f(A))$（`Set.subset_preimage_image`），若 $f(A^c) = (f(A))^c$，对任意 $x \in f^{-1}(f(A))$（即 $f(x) \in f(A)$），假定 $x \notin A$ 则有 $f(x) \in f(A^c) = (f(A))^c$，与 $f(x) \in f(A)$ 矛盾，故 $x \in A$，证得 $A = f^{-1}(f(A))$。反之，若 $A = f^{-1}(f(A))$，则 $f(A^c) = f((f^{-1}(f(A)))^c) = \operatorname{Set.range}(f) \setminus f(A)$（`Set.image_compl_preimage`）；因 $f$ 满射，$\operatorname{Set.range}(f) = B$，故 $\operatorname{Set.range}(f) \setminus f(A) = (f(A))^c$。完整证明由 Lean 内核检查。
:::

定理 [@thm-phil-ch02-dao-boundary-and-relative-complement] 第 3 款（`image_complement_iff_saturated`）为理解《庄子·齐物论》提供了一个极其锋利的数学透镜：为什么在日常言语与争辩中，人们常常陷入“彼亦一是非，此亦一是非”的悖论？因为说话者所使用的语言读出 $f : X \twoheadrightarrow B$ 是粗粒化的！对任意底层状态集 $A \subseteq X$，由于 $f$ 满射，$(f(A))^c \subseteq f(A^c)$ 恒成立；但只要 $A$ **未能饱和 $f$ 的某一根读出纤维** $f^{-1}(b)$——即同一根表象纤维 $f^{-1}(b)$ 中既有属于 $A$（“是”）的底层状态 $x_1$，又有属于 $A^c$（“非/彼”）的底层状态 $x_2$——那么表象值 $b$ 就**同时属于正方表象 $f(A)$ 与反方表象 $f(A^c)$**！此时 $f(A) \cap f(A^c) \ne \emptyset$，$f(A^c)$ 严格大于 $(f(A))^c$：在粗读出 $f$ 的层面上，“是”的表象与“非”的表象在混合纤维 $b$ 处发生了不可分割的交叠。

这一不对称值得单独写成定理：沿读出把视域与命题**拉回**到底层状态时，相对否定毫发无损；把底层命题**推出**为表象时，补集却可能失真。

::: {#thm-phil-ch02-pullback-preserves-relative-negation .theorem lean="D5/S3/ConceptDynamics/Negation/RelativeComplement.preimage_relativeComplement D5/S3/ConceptDynamics/Negation/RelativeComplement.image_complement_counterexample" title="原像保持相对否定与直像补集失真反例"}
1. **原像保持相对否定（`preimage_relativeComplement`）**：对任意映射 $q : X \to Y$ 与集合 $U, A \subseteq Y$，
   $$q^{-1}(U \setminus A) = q^{-1}(U) \setminus q^{-1}(A).$$
2. **直像不保持补集（`image_complement_counterexample`）**：取满射读出 $q = \operatorname{Prod.fst} : \operatorname{Bool} \times \operatorname{Bool} \to \operatorname{Bool}$ 与单点集 $A = \{(\mathtt{false}, \mathtt{false})\}$，则 $q(A^c) \ne (q(A))^c$。
:::

::: proof
第 1 项逐点展开：$x \in q^{-1}(U \setminus A)$ 当且仅当 $q(x) \in U$ 且 $q(x) \notin A$，即 $x \in q^{-1}(U)$ 且 $x \notin q^{-1}(A)$。第 2 项中 $(\mathtt{false}, \mathtt{true}) \in A^c$ 而 $q(\mathtt{false}, \mathtt{true}) = \mathtt{false}$，故 $\mathtt{false} \in q(A^c)$；但 $\mathtt{false} = q(\mathtt{false}, \mathtt{false}) \in q(A)$，故 $\mathtt{false} \notin (q(A))^c$。这里的 $A$ 只占据纤维 $q^{-1}(\mathtt{false})$ 的一半，正是第 3 款所说的非饱和情形。完整证明由 Lean 内核检查。
:::

在“彼是”之争中，这意味着：只要争论双方回到同一组底层状态去核对（拉回），“非是”在任何视域内都有确定的所指；分歧只发生在把底层状态压缩成粗表象之后（推出）。

---

## 2.3 可观测事件代数对偶与布尔表示定理

既然非饱和子集会在粗读出 $f$ 下造成正反表象的交叠，那么哪些事件或命题才是在概念读出 $q : \operatorname{Concept} X O$ 下真正具有确定真值的**可观测事件（Observable Events）**？当一个观察者的概念读出从 $q$ 精化为 $r$ 时，他所能确切判断的可观测事件布尔代数又如何随之演化？

::: {#thm-phil-ch02-observable-event-algebra-duality .theorem lean="D5/S3/ConceptDynamics/RefinementAlgebra/EventSeparationCharacterization.event_separation_characterization D5/S3/ConceptDynamics/RefinementAlgebra/ObservableEventAlgebraDuality.observable_event_algebra_duality D5/S3/ConceptDynamics/RefinementAlgebra/ObservableEventAlgebraRepresentation.observable_event_algebra_representation" title="可观测事件分离判据、精化—事件代数对偶定理与布尔代数唯一表示定理"}
设 $X, O, Q$ 为同一宇宙层级中的类型，$q : \operatorname{Concept} X O$ 与 $r : \operatorname{Concept} X Q$ 为状态空间 $X$ 上的概念读出。在 Lean 4 形式化内核中，以下三项定理成立：

1. **可观测事件对读出纤维的逐点分离特征定理（`event_separation_characterization`）**：对任意两个状态 $x, y \in X$，它们位于概念 $q$ 的同一根读出纤维中（即满足等价核关系 $\operatorname{Setoid.ker} q\; x\; y$，亦即 $q(x) = q(y)$），当且仅当经由 $q$ 可观测的一切事件对 $x$ 与 $y$ 给出完全相同的成员真值：
   $$\operatorname{Setoid.ker} q\; x\; y \iff \forall \operatorname{event} \in \operatorname{observableEventAlgebra}(q),\; (x \in \operatorname{event} \leftrightarrow y \in \operatorname{event}).$$
2. **有效像精化、商核包含与可观测事件代数包含的三重等价定理（`observable_event_algebra_duality`）**：将 $q$ 与 $r$ 投影至各自的实际实现像集 $\operatorname{Set.rangeFactorization}(q)$ 与 $\operatorname{Set.rangeFactorization}(r)$，则以下两对双向等价同时成立：
   - (i) **有效像精化等价于商核反向包含**：
     $$\operatorname{Refines}\big(\operatorname{Set.rangeFactorization} q\big)\big(\operatorname{Set.rangeFactorization} r\big) \iff \operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q;$$
   - (ii) **商核反向包含等价于可观测事件代数正向包含**：
     $$\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q \iff \operatorname{observableEventAlgebra}(q) \subseteq \operatorname{observableEventAlgebra}(r).$$
3. **可观测事件布尔代数的幂集唯一表示定理（`observable_event_algebra_representation`）**：存在**唯一**的布尔子代数序同构
   $$\operatorname{representation} : \operatorname{observableEventBooleanAlgebra}(q) \;\simeq_o\; \operatorname{Set}(\operatorname{Set.range} q),$$
   使得对每一个可观测事件 $\operatorname{event} \in \operatorname{observableEventBooleanAlgebra}(q)$，其表示像恰好由有效值域投影的直像计算法则给出：
   $$\forall \operatorname{event},\quad \operatorname{representation}(\operatorname{event}) = \operatorname{Set.rangeFactorization} q \mathbin{''} (\operatorname{event} : \operatorname{Set} X).$$
:::

::: proof
1. 在 `EventSeparationCharacterization.lean` 中，若 $q(x) = q(y)$，由 `observableEventAlgebra q` 的定义，任何可观测事件在 $x$ 与 $y$ 上具有相同成员真值；反之，取单根读出纤维 $\operatorname{fiber} := \{\operatorname{state} \in X \mid q(\operatorname{state}) = q(x)\}$，显然 $\operatorname{fiber} \in \operatorname{observableEventAlgebra}(q)$ 且 $x \in \operatorname{fiber}$，由假设知 $y \in \operatorname{fiber}$，即 $q(x) = q(y)$。
2. 在 `ObservableEventAlgebraDuality.lean` 中，由于 $\operatorname{Set.rangeFactorization} q$ 与 $\operatorname{Set.rangeFactorization} r$ 均为满射（有效概念），且其商核分别与 $\operatorname{Setoid.ker} q$、$\operatorname{Setoid.ker} r$ 完全相等，应用第一章的 `effective_refines_iff_reverse_kernel` 即得 (i)。对于 (ii)，若 $\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} q$，则 $r(x) = r(y) \implies q(x) = q(y)$，故对 $q$ 纤维恒定的事件必然对 $r$ 纤维恒定；反之，若 $\operatorname{observableEventAlgebra}(q) \subseteq \operatorname{observableEventAlgebra}(r)$，对满足 $r(x) = r(y)$ 的任意两点，考察可观测纤维事件 $\{\operatorname{state} \mid q(\operatorname{state}) = q(x)\} \in \operatorname{observableEventAlgebra}(q) \subseteq \operatorname{observableEventAlgebra}(r)$，立得 $q(x) = q(y)$。
3. 在 `ObservableEventAlgebraRepresentation.lean` 中，正向映射将纤维恒定事件 $\operatorname{event}$ 映为 $\operatorname{Set.rangeFactorization} q \mathbin{''} \operatorname{event}$，逆映射将实现像子集 $\operatorname{observed} \subseteq \operatorname{Set.range} q$ 拉回为原像 $(\operatorname{Set.rangeFactorization} q)^{-1}(\operatorname{observed})$。因 $\operatorname{event}$ 在 $q$ 的每根纤维上恒定，它是饱和集，故原像与直像复合恒等；又因 $\operatorname{Set.rangeFactorization} q$ 满射，直像与原像复合亦恒等（`Set.image_preimage_eq`），且双向保持包含序，故构成序同构 `observableEventRepresentation q`。任何满足同一逐点计算公式的序同构按外延性 `OrderIso.ext` 必与之完全相等，证得唯一性 `∃!`。完整证明由 Lean 内核检查。
:::

---

## 2.4 《齐物论》混合纤维算例与视域扩张的有限验算

我们用一个具体的有限状态空间算例，同时演示定理 [@thm-phil-ch02-dao-boundary-and-relative-complement] 与 [@thm-phil-ch02-observable-event-algebra-duality] 如何把《老子》的“未名余量”与《庄子·齐物论》的“彼是相因”化为可逐项核验的有限集合运算。

::: {#ex-phil-ch02-qiwulun-horizon-expansion-and-fiber-mix .example title="四状态视域扩张下的相对否定漂移与三输出满射读出下的混合纤维“彼是交叠”核算"}
设底层状态全集为四元集 $X = \{s_1, s_2, s_3, s_4\}$。

**第一部分：视域扩张如何改变同一个概念的“相对否定”（定理 [@thm-phil-ch02-dao-boundary-and-relative-complement] 第 1、2 款）。**
假设某观察者在初阶观察中只能准入三个状态构成的旧视域 $U_{\mathrm{old}} = \{s_1, s_2, s_3\}$，并在其中命名了一个正概念 $P = \{s_1\}$（例如“昼/明”）。

- **旧视域内的道名边界**：因为 $P = \{s_1\} \subseteq U_{\mathrm{old}}$ 且相对余量 $U_{\mathrm{old}} \setminus P = \{s_2, s_3\} \ne \emptyset$，根据 `concept_boundary_iff_nonempty_remainder`，$P$ 是 $U_{\mathrm{old}}$ 的真部分（$P \subset U_{\mathrm{old}}$），它在旧视域内的相对否定为
  $$\operatorname{relativeNegation}(U_{\mathrm{old}}, P) = U_{\mathrm{old}} \setminus P = \{s_2, s_3\}.$$
- **视域扩张后的否定增长**：当观察者的视域扩张至包含第四个状态 $s_4$ 的新视域 $U_{\mathrm{new}} = \{s_1, s_2, s_3, s_4\}$ 时，正概念 $P = \{s_1\}$ 本身的外延并未改变，但它在扩张视域中的相对否定根据 `relative_complement_expansion` 精确扩张为：
  $$\operatorname{relativeNegation}(U_{\mathrm{new}}, P) = (U_{\mathrm{old}} \setminus P) \;\cup\; (U_{\mathrm{new}} \setminus U_{\mathrm{old}}) = \{s_2, s_3\} \;\cup\; \{s_4\} = \{s_2, s_3, s_4\}.$$
  这清楚地表明：即使正名 $P$ 的定义只字未改，“非 $P$”的含义也严格依赖于当前准入的观察视域 $U$。

**第二部分：粗粒化满射读出下的混合纤维与“彼是交叠”（定理 [@thm-phil-ch02-dao-boundary-and-relative-complement] 第 3 款与定理 [@thm-phil-ch02-observable-event-algebra-duality]）。**
现在固定全视域 $X = \{s_1, s_2, s_3, s_4\}$，设公共语言读出 $f : X \twoheadrightarrow B = \{b_{\mathrm{this}}, b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ 是一个三值满射，其纤维划分为：
$$f(s_1) = b_{\mathrm{this}}, \qquad f(s_2) = f(s_3) = b_{\mathrm{mix}}, \qquad f(s_4) = b_{\mathrm{that}}.$$
即 $f$ 具有两根单点纤维 $f^{-1}(b_{\mathrm{this}}) = \{s_1\}$、$f^{-1}(b_{\mathrm{that}}) = \{s_4\}$，以及一根包含两个底层状态的**混合纤维** $f^{-1}(b_{\mathrm{mix}}) = \{s_2, s_3\}$。根据定理 [@thm-phil-ch02-observable-event-algebra-duality] 第 3 款（`observable_event_algebra_representation`），经由 $f$ 可观测的事件布尔代数同构于 $\mathcal{P}(B)$，共有 $2^{|B|} = 2^3 = 8$ 个纤维饱和事件（远少于底层幂集 $\mathcal{P}(X)$ 的 $2^4 = 16$ 个子集）。

对比以下两个底层子集 $A_{\mathrm{sat}}$（纤维饱和集）与 $A_{\mathrm{mix}}$（切割了混合纤维的非饱和集）在读出 $f$ 下的正反表象：

| 考察子集 $A \subseteq X$ | 底层补集 $A^c = X \setminus A$ | 饱和原像 $f^{-1}(f(A))$ | 正像之补 $(f(A))^c$ | 补集之像 $f(A^c)$ | 是否满足 $f(A^c) = (f(A))^c$？ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **饱和集** $A_{\mathrm{sat}} = \{s_1, s_2, s_3\}$ | $\{s_4\}$ | $\{s_1, s_2, s_3\} = A_{\mathrm{sat}}$ | $\{b_{\mathrm{this}}, b_{\mathrm{mix}}\}^c = \{b_{\mathrm{that}}\}$ | $f(\{s_4\}) = \{b_{\mathrm{that}}\}$ | **是**（$A_{\mathrm{sat}} \in \operatorname{observableEventAlgebra}(f)$） |
| **非饱和集** $A_{\mathrm{mix}} = \{s_1, s_2\}$ | $\{s_3, s_4\}$ | $\{s_1, s_2, s_3\} \supsetneq A_{\mathrm{mix}}$ | $\{b_{\mathrm{this}}, b_{\mathrm{mix}}\}^c = \{b_{\mathrm{that}}\}$ | $f(\{s_3, s_4\}) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ | **否**（在 $b_{\mathrm{mix}}$ 处正反交叠！） |

看表中第二行非饱和集 $A_{\mathrm{mix}} = \{s_1, s_2\}$ 的精确定量结果：

- 在底层状态中，$s_2 \in A_{\mathrm{mix}}$（属于“是”），$s_3 \in A_{\mathrm{mix}}^c$（属于“彼/非”），两者本不相交；
- 但因为公共读出 $f$ 将 $s_2$ 与 $s_3$ 投射到同一个混合表象标签 $b_{\mathrm{mix}}$（即 $A_{\mathrm{mix}}$ 的饱和包 $f^{-1}(f(A_{\mathrm{mix}})) = \{s_1, s_2, s_3\} \ne A_{\mathrm{mix}}$），导致正方表象 $f(A_{\mathrm{mix}}) = \{b_{\mathrm{this}}, b_{\mathrm{mix}}\}$ 与反方表象 $f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\}$ 在 $b_{\mathrm{mix}}$ 处正面相撞：
  $$f(A_{\mathrm{mix}}) \cap f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}\} \ne \emptyset, \qquad f(A_{\mathrm{mix}}^c) = \{b_{\mathrm{mix}}, b_{\mathrm{that}}\} \supsetneq \{b_{\mathrm{that}}\} = (f(A_{\mathrm{mix}}))^c.$$
只有当观察者将读出从 $f$ 精化为能够拆开 $\{s_2, s_3\}$ 的细读出 $r$（使得 $\operatorname{Setoid.ker} r \le \operatorname{Setoid.ker} f$），根据 `observable_event_algebra_duality`，$A_{\mathrm{mix}}$ 才会进入扩张后的可观测事件布尔代数 $\operatorname{observableEventAlgebra}(r)$，从而恢复无交叠的布尔补运算。
:::

---

## 2.5 比较哲学视野：老子“有名无名”、庄子“齐物”与康德“界限概念”

::: {#rem-phil-ch02-laozi-zhuangzi-and-kant-limit-concepts .remark title="思想史与比较哲学坐标：《老子》首章、《庄子·齐物论》与康德《纯粹理性批判》的界限概念"}
将本章的形式定理放回东西方哲学原典的对话脉络中，可以澄清三项关乎语言、视角与形而上学边界的核心洞见：

1. **《老子》首章“无名天地之始，有名万物之母”的形式结构**：《老子》第一章并非主张彻底废弃语言，而是揭示了“无名之视域整体”与“有名之概念切分”的互补共生关系。在 `DaoConceptBoundarySpecialization.lean` 中，伴随定理 `concept_boundary_iff_nonempty_remainder` 的还有两条边界引理：空概念的相对反面是整个视域（`empty_concept_opposite_is_whole`：$H \setminus \emptyset = H$），而把整个视域当作单一概念则不留任何相对余量（`whole_horizon_leaves_no_remainder`：$H \setminus H = \emptyset$），且任何真部分概念与其相对反面共同覆盖视域（`relative_opposite_and_concept_cover_horizon`：$(H \setminus C) \cup C = H$）。唯有承认每一个具体的“名” $C \subset H$ 都是视域内部的真部分（必留未名余量 $H \setminus C \ne \emptyset$），“有名”才能真正发挥区分“万物”的功能（“有名万物之母”），而不至于把某个局部概念僭越为封闭僵化的终极大全（“名可名，非常名”）。
2. **《庄子·齐物论》“道行之而成，物谓之而然”与纤维饱和条件**：庄子在《齐物论》中批判儒墨之争（“儒墨之是非，以是其所非，而非其所是”），指出“物固有所然，物固有所可；无物不然，无物不可”。用定理 `image_complement_iff_saturated` 与 `observable_event_algebra_representation` 的语言来说，“物谓之而然”正是指出：每一个可判定的“然/不然”事件布尔代数 $\operatorname{observableEventBooleanAlgebra}(q)$，都是由特定的称谓与观察切分 $q$ 所诱导的（严格同构于该切分有效像的幂集 $\mathcal{P}(\operatorname{Set.range} q)$）。当争论双方各自依据尚未在公共语言 $f$ 下达到纤维饱和的私自切分 $A$ 与 $A^c$ 强行作全局否定判断时，就会在混合纤维 $b_{\mathrm{mix}}$ 上产生 $f(A) \cap f(A^c) \ne \emptyset$ 的纠缠；庄子的“莫若以明”与“照之于天”，在形式上正是要求跳出单一粗切分纤维的执着，看清不同切分核 $\operatorname{Setoid.ker} q$ 与可观测事件代数之间的对偶依赖关系。
3. **与康德《纯粹理性批判》“界限概念”（Grenzbegriff / Noumenon）的跨传统比较**：在《纯粹理性批判》“一切一般对象区分为现象与本体（Phaenomena und Noumena）的根据”一章（A255/B310–311）中，康德明确指出：消极意义上的“本体/物自体”（Noumenon）并不是感性直观之外某种可以用知性范畴去正面认识的特殊对象，而是一个**“界限概念”（Grenzbegriff）**，其唯一合法的认识论功能是**限制感性经验的僭妄**，提醒知性不要把当前经验视域 $U_{\mathrm{old}}$ 内部的现象表征误认为存在之全体。这一界限概念与定理 `concept_boundary_iff_nonempty_remainder` 及 `relative_complement_expansion` 形成了深刻的跨文化共鸣：无论是老子的“常道/无名”还是康德消极意义上的“界限概念”，在形式模型（`MODEL`）中都对应于“使当前概念 $C$ 保持为真部分、并允许视域从 $U_{\mathrm{old}}$ 向 $U_{\mathrm{new}}$ 开放扩张的非空余量边界 $H \setminus C$ 与 $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$”。两者的差异仅在于：康德将人类感性直观的形式（时空与十二范畴）视为固定不变的单一视域边界，而老庄与概念动力学则强调视域 $U$ 与概念切分 $q$ 本身处于生生不息的动态流转与精化之中。

既然概念切分与观察视域并非一成不变的静态模具，我们在本章随后的两个深化分节中，将《老子》的道名边界与《庄子·齐物论》的视角换位逻辑推进至完整的技术深度：

- 在 [2.1 老子有名无名之辨、名言切分极限与定义逃逸核](ch02-s01-laozi-nameless-boundary-and-apophatic-cuts.md)中，我们将证明分层命名系统的可数性、无原子连续统上可数命名族的暗面测度守恒律与无限制稠密命名边界的失效（[@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation]），给出普遍有分前提下特指“道名”（`daoName`）自身的真部分特化、全视域零余量退化、局部—全局图册精确性判据与三层量词分离反例（[@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness]），并建立定义族盲核余量障碍与相对语义对角线逃逸定理（[@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal]），从形式上印证《老子》第三十二章“知止不殆”与王弼《老子指略》“有分则有不兼”。
- 在 [2.2 庄子齐物论、彼是方生对偶与跨视角换位不变性](ch02-s02-zhuangzi-qiwulun-and-perspectival-commutation.md)中，我们将证明视域扩张下相对否定的精确边疆增量、概念相对同一性的严格粗化律与多元同一性理论分歧（[@thm-oph-ch02-s02-relative-negation-increment-and-plural-identity]），建立商空间唯一满射下降与无需全局双射同构的“道枢”跨视角双解释可回答性传输定理（[@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation]），并划定描述性宣告交换律、互不干扰观察次序无关性、忠实观测交换判据同三状态冲突信念修正非交换定理之间的精确边界（[@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation]）。

在此基础之上，**当一个概念或观察者把命名的矛头转向自身（自指），或者当现有概念切分 $q$ 在现实过程 $F$ 的流转中遭遇了“同纤维却导致不同后果”的内在矛盾时，概念体系如何突破旧边界、完成自我修复与辩证跃迁？** 这将我们直接引向第二卷[第三章](ch03-substrate-free-self-reference.md)：自指、不动点与辩证最小修复。
:::
