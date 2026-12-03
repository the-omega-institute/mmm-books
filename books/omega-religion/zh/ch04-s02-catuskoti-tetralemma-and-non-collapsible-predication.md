# 4.2 佛教四句离相、超绝谓词逃逸与不可坍缩否定链

在[上一节](ch04-s01-pseudo-dionysius-via-negativa-and-apophatic-filtrations.md)中，我们从西方否定神学的定义剥离滤链出发，刻画了肯定词库的共同盲核。在东方佛教逻辑与中观学派（Madhyamaka）传统中，对名言局限性的拆解采取了一套更为精巧的形式架构——**四句（*catuṣkoṭi*，四句百非）**：针对任意待审谓词 $P$，考察“有（$P$）、无（$\neg P$）、亦有亦无（兼含正反）、非有非无（俱无正反）”四种论断，并在隋代三论宗大师吉藏（Jizang, 549–623）的《大乘玄论》中进一步上升为层层扩域的**四重二谛（Four Levels of Two Truths）**。

长久以来，比较逻辑学界围绕“四句究竟是否违反经典二值逻辑的排中律与不矛盾律”争论不休。本节以六条经 Lean 4 内核验证的定理（**`LEAN ✓`**）建立四句离相与四重二谛的严格概念动力学模型（**`MODEL`**），证明：**一旦把谓词评估从孤立单点提升到概念读出的有限证据纤维（Finite Evidence Fiber），并把否定理解为随认知视界扩张的相对补集（Relative Negation）与截面提升（Section Lift），佛教四句与四重二谛不仅完全遵守经典逻辑，而且精确刻画了未饱和纤维与扩张语境下的不可坍缩否定动力学！**

---

## 4.2.1 有限证据纤维上的经典四相划分律、真子集言诠边界与直接像补集饱和律

为什么对于同一个经典可判定谓词 $P : X \to \mathrm{Prop}$，一个受限于世俗读出纤维 $\mathrm{fiber} \in \operatorname{Finset}(X)$ 的观察者会自然遇到恰好四种互斥穷尽的认知相位？

定理 `finite_classical_four_phase_law`（**`LEAN ✓`**）给出了一个零歧义的数学回答。对可判定相等类型 $X$ 上的任意有限证据纤维 $\mathrm{fiber} : \operatorname{Finset}(X)$ 与可判定谓词 $P$，定义四个认知相位 $\operatorname{EvidencePhase}$：

1. **第一相：稳真（`stableTrue`，对应第一句“有/真”）**：纤维非空，且纤维内每一点皆满足 $P$（$\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ P(x)$）；
2. **第二相：稳假（`stableFalse`，对应第二句“无/非真”）**：纤维非空，且纤维内每一点皆满足 $\neg P$（$\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ \neg P(x)$）；
3. **第三相：双显未决（`undecided`，对应第三句“亦有亦无/亦真亦假”）**：纤维在底层状态上发生了**分裂（未饱和）**，其内部同时存在一个满足 $P(x)$ 的正见证点 $x \in \mathrm{fiber}$ 与一个满足 $\neg P(y)$ 的负见证点 $y \in \mathrm{fiber}$；
4. **第四相：空纤不可得（`impossible`，对应第四句“非有非无/预设落空”）**：当前概念预设对应的证据纤维本身为空集（$\mathrm{fiber} = \emptyset$），因此既不存在满足 $P$ 的见证，亦不存在满足 $\neg P$ 的见证！

| 中观四句（*Catuṣkoṭi*）与吉藏四重二谛 | 龙树《中论》与吉藏《大乘玄论》定位 | 形式化证据纤维、相对补与截面提升（`MODEL`） | 对应 Lean 4 验证定理（`LEAN ✓`） |
| :--- | :--- | :--- | :--- |
| **四句四相互斥穷尽（*Catuṣkoṭi*）** | 《中论》18.8：“一切实非实，亦实亦非实，非实非非实” | 有限纤维 $\mathrm{fiber}$ 在谓词 $P$ 下唯一落入 `stableTrue`、`stableFalse`、`undecided`、`impossible` 四相之一 | `finite_classical_four_phase_law` |
| **言诠真子集与未饱和补集失真** | 《中论》22.11 及道家言诠边界：每一可容许名相皆留有视界余数；未饱和集合下直接像不保补 | 每个留有非空余数的表达仅指称视界真子集 $\operatorname{meaning}(e) \subset U$；$f(A^{\mathrm{c}}) = (f(A))^{\mathrm{c}} \leftrightarrow A = f^{-1}(f(A))$ | `admissible_expressions_are_proper_parts`、`image_complement_iff_saturated` |
| **吉藏四重二谛的扩域相对否定** | 《大乘玄论》卷一：前重真俗并作后重俗谛，否定随论域 $U \subseteq V$ 扩张而吸纳新域 $V \setminus U$ | 扩域相对否定分解：$(V \setminus P) = (U \setminus P) \sqcup (V \setminus U)$；档案语境嵌入下补集读出相差新域荷 | `relative_complement_expansion`、`context_extension_complement_spec` |
| **纤维自由度阻断截面否定对合** | 仅在表层标签空间 $Q$ 上作对合否定并取截面代表元，当存在隐藏纤维自由度时无法在总空间 $X$ 上闭合为对合 | 截面提升 $\operatorname{sectionLift}(q, \neg_Q, s)$ 为总空间对合 $\iff$ 截面 $s$ 同时是 $q$ 的左逆（$s \circ q = \mathrm{id}_X$） | `sectionLift_involutive_iff_leftInverse` |

定理 `finite_classical_four_phase_law` 证明：对任意有限纤维 $\mathrm{fiber}$ 与谓词 $P$，**存在且仅存在唯一一个相位（`∃! phase, PhaseHolds fiber P phase`）成立**。这彻底消解了所谓“中观四句违背经典逻辑”的迷思：第三相“亦有亦无”并非在同一个点 $x$ 上同时断言 $P(x) \land \neg P(x)$，而是揭示谓词 $P$ 切割了世俗读出纤维（$\exists x, y \in \mathrm{fiber},\ P(x) \land \neg P(y)$）；第四相“非有非无”则是指出问句所预设的世俗自性纤维为空集（$\mathrm{fiber} = \emptyset$，如同追问“石女之子是黑是白”）。

在 4.2.3 节的五态算例里，四相同时出现。

::: {.viz src="apophatic-blind-kernel" preset="four" height="500"}
**每根纤维恰落一相。** 读出 $f$ 把 $s_1, s_2, s_3, s_4, s_5$ 依次送到 $b_1, b_2, b_3, b_3, b_3$，$b_4$ 没有原像；谓词的真集是 $A = \{s_1, s_3\}$。$b_1$ 的纤维全在 $A$ 中（稳真），$b_2$ 的全不在（稳假），$b_3$ 的两边都有（未决），$b_4$ 的纤维为空（不可得）。
:::

不仅如此，定理 `admissible_expressions_are_proper_parts`（**`LEAN ✓`**）证明：只要每一个可容许名言表达 $e \in \mathrm{Expression}$ 所指称的外延 $\operatorname{meaning}(e) \subseteq \mathrm{horizon}$ 都在终极视界内留下非空余数 $(\mathrm{horizon} \setminus \operatorname{meaning}(e)).\mathrm{Nonempty}$，则每个表达都只能指称视界的**严格真子集**（$\operatorname{meaning}(e) \subset \mathrm{horizon}$）。而直接像补集饱和定理 `image_complement_iff_saturated`（**`LEAN ✓`**）则揭示了为何世俗表层语言中的“取反”常常失效：对于满射读出 $f : X \to B$ 与底层子集 $A \subseteq X$，表层像的补集等于底层补集的表层像，**当且仅当** $A$ 是完整读出纤维的饱和并集：

$$
f\!\big(A^{\mathrm{c}}\big) = \big(f(A)\big)^{\mathrm{c}} \iff A = f^{-1}\!\big(f(A)\big).
$$

一旦底层区分 $A$ 切割了某根读出纤维（即落入第三相 `undecided`，未饱和 $A \subsetneq f^{-1}(f(A))$），表层标签空间中的否定 $(f(A))^{\mathrm{c}}$ 就会与底层真实补集的投影 $f(A^{\mathrm{c}})$ 发生严格偏离！

把 $b_3$ 纤维里缺的点逐个补进 $A$，可以看到两边何时重新相等。

::: {.viz src="apophatic-blind-kernel" preset="saturate" height="500"}
**补满纤维，取补与取像才可交换。** 补集都在像 $f(X) = \{b_1, b_2, b_3\}$ 中取。$A = \{s_1, s_3\}$ 时，$f(A^{\mathrm{c}}) = \{b_2, b_3\} \neq \{b_2\} = (f(A))^{\mathrm{c}}$；把 $s_4$、$s_5$ 依次补进 $A$，补完后 $A = f^{-1}(f(A))$ 饱和，$b_3$ 变为稳真，两边都等于 $\{b_2\}$。
:::

---

## 4.2.2 吉藏四重二谛的扩域相对否定分解与截面提升非对合阻断

中国三论宗集大成者吉藏在《大乘玄论》卷一与《二谛义》中创立了著名的**“四重二谛”**阶梯：

- **第一重**：说“有”为世俗谛，说“空（无）”为真谛；
- **第二重**：以“有、无”二边皆属名言对待，合为世俗谛，以“非有非无（不二中道）”为真谛；
- **第三重**：以“二（有、无）”与“不二（非有非无）”犹存二与不二之对待，并合为世俗谛，以“非二非不二”为真谛；
- **第四重**：将前三重一切言教阶梯悉数收归方便世俗谛，以“言忘虑绝”为究竟真谛。

为什么第二重的“非无”不能简单坍缩回第一重的“有”？为什么第四重的否定不会退化为第二重的重复？概念动力学中的**扩域相对否定定理**、**语境扩展补集荷差规格定理**与**截面提升对合判据**给出了精确的代数机制：

1. **论域扩张下的相对否定分解律（`relative_complement_expansion`）**：设命题 $P$ 包含于旧论域 $U$，而认知升级将论域从 $U$ 严格扩张为新论域 $V$（即 $P \subseteq U \subseteq V$）。此时，命题 $P$ 在新论域 $V$ 中的相对否定 $\operatorname{relativeNegation}(V, P) = V \setminus P$ 精确分解为旧论域内的相对否定与**新准入超绝区域 $V \setminus U$** 的不相交并：
   $$
   \operatorname{relativeNegation}(V, P) = \operatorname{relativeNegation}(U, P) \cup (V \setminus U), \qquad \operatorname{Disjoint}\big(U \setminus P,\ V \setminus U\big).
   $$
   在吉藏的四重二谛中，每一重向更高一重的跃迁都对应一次论域扩张 $U_k \subsetneq U_{k+1}$：高一重的否定每次都吸纳了一个在前一重言诠视界中根本不可见的新区域 $U_{k+1} \setminus U_k$，因此四重否定链永远不会按经典固定域内的双重否定律 $\neg\neg P = P$ 坍缩回起点！
2. **档案语境嵌入下的补集分解与荷差定律（`context_extension_complement_spec`）**：在带荷（Charge）的事件语境嵌入 $j : C \hookrightarrow D$ 下，选择集 $a \in \operatorname{Selection}(C)$ 嵌入后的直接读出保持不变 $q(D, \operatorname{mapSelection}(j, a)) = q(C, a)$，但**补集** $D.\mathrm{current} \setminus j(a)$ 却多出了不相交的新区域 $\operatorname{newRegion}(j)$，导致补集读出发生精确的荷差偏移：
   $$
   q\big(D, \operatorname{complement}(\operatorname{mapSelection}(j, a))\big) - q\big(C, \operatorname{complement}(a)\big) = \operatorname{charge}_D\big(\operatorname{newRegion}(j)\big),
   $$
   且新旧补集相等当且仅当 $\operatorname{newRegion}(j) = \emptyset$，补集读出相等当且仅当新区域荷为零（在 $C, D$ 皆平衡 `Balanced` 时自动成立）。
3. **截面提升否定的对合充要判据（`sectionLift_involutive_iff_leftInverse`）**：设表层商空间 $Q$ 上带有对合否定 $\neg_Q : Q \to Q$（$\neg_Q \circ \neg_Q = \mathrm{id}_Q$），且 $s : Q \to X$ 是读出 $q : X \to Q$ 的右逆截面（$q \circ s = \mathrm{id}_Q$）。定义通过表层否定再取截面代表元的提升算子 $\operatorname{sectionLift}(q, \neg_Q, s)(x) = s(\neg_Q(q(x)))$。定理证明：该提升算子在总空间 $X$ 上构成对合（即双重否定能精确还原每一个状态 $x$），**当且仅当**截面 $s$ 同时也是 $q$ 的**左逆**（$s \circ q = \mathrm{id}_X$，即 $q$ 为双射、不存在任何隐藏纤维自由度）！只要世俗读出 $q$ 折叠了多于一点的纤维，表层双重否定提升就会永久丢失纤维内部的结构坐标。

第一条分解律可以在 4.2.3 节的扩域链上逐重看到。

::: {.viz src="apophatic-blind-kernel" preset="jizang" height="500"}
**每一重吸纳一块新域。** $P_0 = \{s_1\}$，论域 $U_1 \subsetneq U_2 \subsetneq U_3 \subsetneq U_4$ 每重多一个状态。每一重的相对否定都拆成旧的一份与新准入的一份，例如 $\operatorname{relativeNegation}(U_4, P_0) = \{s_2, s_3, s_4\} \cup \{s_5\}$。第一重的 $\{s_2\} = U_1 \setminus P_0$ 与此后各重新准入的 $\{s_3\}, \{s_4\}, \{s_5\}$ 两两不交，没有一重绕回 $P_0$。
:::

---

## 4.2.3 形式化定义、核心定理、四重二谛手算算例与文献考据

下面汇总本节的形式化定义、两座核心定理、有限纤维四相与吉藏四重二谛扩域手算算例，以及龙树与吉藏文献考据。

::: {.definition #def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift title="证据纤维四相、相对否定、截面提升算子与语境扩展补集"}
在佛教四句离相与四重二谛的形式化模型（`MODEL`）中，定义以下四组概念动力学结构：

1. **有限证据纤维四相（`EvidencePhase` 与 `PhaseHolds`）**：对有限集 $\mathrm{fiber} : \operatorname{Finset}(X)$ 与谓词 $P : X \to \mathrm{Prop}$，定义四相语义 $\operatorname{PhaseHolds}(\mathrm{fiber}, P, \cdot)$：
   - `.impossible`：$\mathrm{fiber} = \emptyset$；
   - `.stableTrue`：$\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ P(x)$；
   - `.stableFalse`：$\mathrm{fiber}.\mathrm{Nonempty} \land \forall x \in \mathrm{fiber},\ \neg P(x)$；
   - `.undecided`：$\exists x \in \mathrm{fiber},\ \exists y \in \mathrm{fiber},\ P(x) \land \neg P(y)$。
2. **言诠视界余数与相对否定**：给定视界 $\mathrm{horizon} \subseteq X$ 与表达外延映射 $\operatorname{meaning} : \mathrm{Expression} \to \operatorname{Set}(X)$，余数为 $\mathrm{horizon} \setminus \operatorname{meaning}(e)$。对任意环境域 $U \subseteq X$ 与命题集 $P \subseteq X$，相对否定定义为 $\operatorname{relativeNegation}(U, P) = U \setminus P$。
3. **截面补集提升（`sectionLift`）**：给定读出 $q : X \to Q$、底空间对合否定 $\mathrm{baseNegation} : Q \to Q$ 与右逆截面 $\mathrm{sect} : Q \to X$，定义 $\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})(x) = \mathrm{sect}(\mathrm{baseNegation}(q(x)))$。
4. **档案语境嵌入与新区域荷**：对维度 $d \in \mathbb{N}$ 的语境嵌入 $j : \operatorname{ContextEmbedding}(C, D)$ 与选择 $a : \operatorname{Selection}(C)$，新准入当前事件区域记为 $\operatorname{newRegion}(j) = D.\mathrm{current} \setminus C.\mathrm{current}.\operatorname{map}(\operatorname{mapEvent}(j))$，其荷记为 $\operatorname{charge}_D(\operatorname{newRegion}(j))$。
:::

::: {.theorem #thm-rel-ch04-s02-four-phase-law-and-proper-part-boundary title="有限证据纤维经典四相唯一划分律、可容许表达真子集边界与直接像补集饱和充要定理" lean="D5/S3/ConceptDynamics/Evidence/EvidenceFourPhaseLaw.finite_classical_four_phase_law D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.admissible_expressions_are_proper_parts D5/S3/ConceptDynamics/Negation/DirectImageComplementSaturation.image_complement_iff_saturated"}
在 [@def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift] 的纤维四相与言诠边界架构下，以下三条定理成立：

1. **有限证据纤维的经典四相唯一性定律（`finite_classical_four_phase_law`）**：对任意具有可判定相等性（`[DecidableEq X]`）的类型 $X$、有限证据纤维 $\mathrm{fiber} : \operatorname{Finset}(X)$ 与可判定谓词 $P : X \to \mathrm{Prop}$（`[DecidablePred P]`），存在且仅存在唯一一个认知相位成立：
   $$
   \exists! \mathrm{phase} : \operatorname{EvidencePhase},\ \operatorname{PhaseHolds}(\mathrm{fiber}, P, \mathrm{phase}).
   $$
2. **留有余数的可容许表达必为视界真子集（`admissible_expressions_are_proper_parts`）**：若每个可容许表达 $e \in \mathrm{Expression}$ 的外延均包含于视界（$\forall e,\ \operatorname{meaning}(e) \subseteq \mathrm{horizon}$）且均在视界内留下非空余数（$\forall e,\ (\mathrm{horizon} \setminus \operatorname{meaning}(e)).\mathrm{Nonempty}$），则每个可容许表达的外延都是视界的严格真子集：
   $$
   \forall e : \mathrm{Expression},\ \operatorname{meaning}(e) \subset \mathrm{horizon}.
   $$
3. **满射读出下直接像与补集可交换的纤维饱和充要判据（`image_complement_iff_saturated`）**：设读出映射 $f : X \to B$ 满射（$\operatorname{Function.Surjective}(f)$），$A \subseteq X$ 为任意源子集。则 $A$ 的补集的直接像等于 $A$ 的直接像的补集，当且仅当 $A$ 是完整读出纤维的饱和并集：
   $$
   f '' \big(A^{\mathrm{c}}\big) = \big(f '' A\big)^{\mathrm{c}} \leftrightarrow A = f^{-1}\!\big(f '' A\big).
   $$
:::

::: {.proof}
在 `finite_classical_four_phase_law` 中，先按 $\mathrm{fiber} = \emptyset$ 分情况讨论：若为空集，则 `.impossible` 成立，其余三相因要求非空或存在成员而由 `Finset.notMem_empty` 排除；若非空，则考察过滤子集 $\mathrm{trueFiber} = \mathrm{fiber}.\operatorname{filter}(P)$ 与 $\mathrm{falseFiber} = \mathrm{fiber}.\operatorname{filter}(\neg P)$ 的非空性：若两者皆非空，则取出正负见证 $x, y \in \mathrm{fiber}$ 唯一实现 `.undecided`；若 $\mathrm{trueFiber}$ 非空而 $\mathrm{falseFiber}$ 为空，则唯一实现 `.stableTrue`；若 $\mathrm{trueFiber}$ 为空，则由纤维非空知全体成员满足 $\neg P$，唯一实现 `.stableFalse`。在 `admissible_expressions_are_proper_parts` 中，对任意 $e$，由包含关系 $\operatorname{meaning}(e) \subseteq \mathrm{horizon}$ 及差集非空取出 $x \in \mathrm{horizon} \setminus \operatorname{meaning}(e)$，证得反向包含不成立，即 $\operatorname{meaning}(e) \subset \mathrm{horizon}$。在 `image_complement_iff_saturated` 中，正向利用反证法：若 $x \in f^{-1}(f '' A)$ 而 $x \notin A$，则 $f(x) \in f '' A^{\mathrm{c}} = (f '' A)^{\mathrm{c}}$ 与 $f(x) \in f '' A$ 矛盾；逆向代入饱和等式 $A = f^{-1}(f '' A)$，由 `Set.image_compl_preimage` 与满射条件 $\operatorname{range}(f) = \mathrm{univ}$ 即得 $f '' A^{\mathrm{c}} = (f '' A)^{\mathrm{c}}$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch04-s02-relative-complement-expansion-and-section-lift title="扩域相对补集分解律、截面提升对合左逆充要定理与语境扩展补集荷差定理" lean="D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/Negation/ComplementFiberLift.sectionLift_involutive_iff_leftInverse D5/S3/ConceptDynamics/Spacetime/ContextExtensionComplement.context_extension_complement_spec"}
在 [@def-rel-ch04-s02-catuskoti-evidence-phases-and-complement-lift] 的扩域否定与截面提升架构下，以下三条定理成立：

1. **论域扩张下的相对否定分解律（`relative_complement_expansion`）**：对任意集合包含链 $\mathrm{proposition} \subseteq \mathrm{oldUniverse} \subseteq \mathrm{newUniverse} \subseteq X$，新论域中的相对否定精确等于旧论域中的相对否定并上新准入区域：
   $$
   \operatorname{relativeNegation}(\mathrm{newUniverse}, \mathrm{proposition}) = \operatorname{relativeNegation}(\mathrm{oldUniverse}, \mathrm{proposition}) \cup (\mathrm{newUniverse} \setminus \mathrm{oldUniverse}).
   $$
2. **截面补集提升的总空间对合充要判据（`sectionLift_involutive_iff_leftInverse`）**：设 $q : X \to Q$ 为读出映射，$\mathrm{baseNegation} : Q \to Q$ 为 $Q$ 上的对合（$\operatorname{Function.Involutive}(\mathrm{baseNegation})$），$\mathrm{sect} : Q \to X$ 为 $q$ 的右逆截面（$\operatorname{Function.RightInverse}(\mathrm{sect}, q)$）。则截面提升 $\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})$ 在总空间 $X$ 上为对合，当且仅当 $\mathrm{sect}$ 同时也是 $q$ 的左逆：
   $$
   \operatorname{Function.Involutive}\!\big(\operatorname{sectionLift}(q, \mathrm{baseNegation}, \mathrm{sect})\big) \leftrightarrow \operatorname{Function.LeftInverse}(\mathrm{sect}, q).
   $$
3. **语境扩展补集分解与荷差规格定理（`context_extension_complement_spec`）**：对任意档案语境嵌入 $j : \operatorname{ContextEmbedding}(C, D)$ 与选择 $a : \operatorname{Selection}(C)$：
   - **正向选择读出不变与补集不相交分解**：$q(D, \operatorname{mapSelection}(j, a)) = q(C, a)$，且 $D.\mathrm{current} \setminus a.\mathrm{val}.\operatorname{map}(\operatorname{mapEvent}(j)) = (C.\mathrm{current} \setminus a.\mathrm{val}).\operatorname{map}(\operatorname{mapEvent}(j)) \sqcup \operatorname{newRegion}(j)$；
   - **补集读出荷差公式与精确保持充要条件**：$q(D, \operatorname{complement}(\operatorname{mapSelection}(j, a))) - q(C, \operatorname{complement}(a)) = \operatorname{charge}_D(\operatorname{newRegion}(j))$；新旧补集集合相等 $\leftrightarrow \operatorname{newRegion}(j) = \emptyset$；新旧补集读出相等 $\leftrightarrow \operatorname{charge}_D(\operatorname{newRegion}(j)) = 0$（当 $\operatorname{Balanced}(C) \land \operatorname{Balanced}(D)$ 时恒成立）。
:::

::: {.proof}
在 `relative_complement_expansion` 中，对任意 $x \in X$ 应用集合外延性 `ext x`：若 $x \in \mathrm{newUniverse} \setminus \mathrm{proposition}$，按 $x \in \mathrm{oldUniverse}$ 与否作排中律分拆即落入右端两项之一；反之，若 $x \in \mathrm{oldUniverse} \setminus \mathrm{proposition}$，由 $\mathrm{oldUniverse} \subseteq \mathrm{newUniverse}$ 知其属于左端；若 $x \in \mathrm{newUniverse} \setminus \mathrm{oldUniverse}$，由 $\mathrm{proposition} \subseteq \mathrm{oldUniverse}$ 知 $x \notin \mathrm{proposition}$，故亦属于左端。在 `sectionLift_involutive_iff_leftInverse` 中，先由右逆性 $q(\mathrm{sect}(y)) = y$ 与底空间对合性计算提升的平方：对任意 $x \in X$，$\operatorname{sectionLift}(\operatorname{sectionLift}(x)) = \mathrm{sect}(\mathrm{baseNegation}(q(\mathrm{sect}(\mathrm{baseNegation}(q(x)))))) = \mathrm{sect}(\mathrm{baseNegation}(\mathrm{baseNegation}(q(x)))) = \mathrm{sect}(q(x))$（引理 `sectionLift_square`）；由此立见 $\forall x,\ \operatorname{sectionLift}(\operatorname{sectionLift}(x)) = x \leftrightarrow \forall x,\ \mathrm{sect}(q(x)) = x$。在 `context_extension_complement_spec` 中，七个合取项依次由 `q_map`、`complement_decomposition`、`complement_map_disjoint_newRegion`、`q_complement_charge_difference`、`complement_decomposition_exact_iff`、`q_complement_readout_exchange_iff` 与 `balanced_newRegion_charge_zero` 组装而成。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch04-s02-jizang-fourfold-two-truths-and-four-phase-fibers title="手算算例：五态空间上的四句证据纤维四相、未饱和补集失真与吉藏四重二谛扩域链"}
我们在五元状态集 $X = \{s_1, s_2, s_3, s_4, s_5\}$ 上构造一个同时展示“四句四相”、“未饱和直接像补集失真”与“吉藏四重二谛扩域相对否定”的手算模型。设世俗读出映射 $f : X \to \{b_1, b_2, b_3, b_4\}$（在 $\{b_1,b_2,b_3\}$ 上满射）及底层谓词真集 $A = \{x \in X \mid P(x)\} = \{s_1, s_3\}$ 定义如下：

$$
f(s_1) = b_1, \quad f(s_2) = b_2, \quad f(s_3) = b_3, \quad f(s_4) = b_3, \quad f(s_5) = b_3, \qquad A = \{s_1, s_3\}.
$$

我们首先在四个表层标签 $b_1, b_2, b_3, b_4$ 对应的有限证据纤维 $\mathrm{fiber}_k = f^{-1}(\{b_k\})$ 上逐一手算 `finite_classical_four_phase_law` 的唯一四相归属：

| 表层标签 $b_k$ | 证据纤维 $\mathrm{fiber}_k = f^{-1}(\{b_k\})$ | 纤维内正见证 $\mathrm{fiber}_k \cap A$ | 纤维内负见证 $\mathrm{fiber}_k \cap A^{\mathrm{c}}$ | 唯一成立相位 `EvidencePhase`（`LEAN ✓`） | 佛教四句（*Catuṣkoṭi*）对应诊断（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $b_1$ | $\{s_1\}$ | $\{s_1\}$（非空） | $\emptyset$ | `.stableTrue` | **第一句（有/实）**：该纤维内谓词 $P$ 恒真 |
| $b_2$ | $\{s_2\}$ | $\emptyset$ | $\{s_2\}$（非空） | `.stableFalse` | **第二句（无/非实）**：该纤维内谓词 $\neg P$ 恒真 |
| $b_3$ | $\{s_3, s_4, s_5\}$ | $\{s_3\}$（非空） | $\{s_4, s_5\}$（非空） | `.undecided` | **第三句（亦有亦无）**：纤维未饱和，内部兼含 $P(s_3)$ 与 $\neg P(s_4)$ |
| $b_4$ | $\emptyset$（空概念预设） | $\emptyset$ | $\emptyset$ | `.impossible` | **第四句（非有非无）**：预设自性纤维为空集，正反见证皆不可得 |

接着，我们在满射像域 $B = \{b_1, b_2, b_3\}$ 上手算核验另外三项核心定理：

1. **未饱和纤维的直接像补集失真与截面提升非对合（验证 [@thm-rel-ch04-s02-four-phase-law-and-proper-part-boundary]（第 (3) 款）与 [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift]（第 (2) 款））**：
   由于 $A = \{s_1, s_3\}$ 仅取了纤维 $f^{-1}(\{b_3\}) = \{s_3, s_4, s_5\}$ 的一部分，其纤维饱和包为 $f^{-1}(f(A)) = f^{-1}(\{b_1, b_3\}) = \{s_1, s_3, s_4, s_5\} \neq A$（未饱和）。直接手算两边像集：
   $$
   f\!\big(A^{\mathrm{c}}\big) = f\big(\{s_2, s_4, s_5\}\big) = \{b_2, b_3\} \ \neq\ \{b_2\} = \{b_1, b_3\}^{\mathrm{c}} = \big(f(A)\big)^{\mathrm{c}}!
   $$
   同时，若在 $B$ 上取对合或者在二元粗商 $Q = \{[b_1], [b_3]\}$ 上取交换对合 $\neg_Q$ 并选右逆截面 $\mathrm{sect}([b_1]) = s_1,\ \mathrm{sect}([b_3]) = s_3$，则对状态 $s_4$ 施行两次截面提升得到 $\operatorname{sectionLift}^2(s_4) = \mathrm{sect}(q(s_4)) = s_3 \neq s_4$，因为 $\mathrm{sect}$ 不是左逆，双重表层否定无法还原隐藏纤维坐标 $s_4$。
2. **吉藏四重二谛的扩域相对否定非坍缩链（验证 [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift]（第 (1) 款））**：
   令初始命题为 $P_0 = \{s_1\}$（执实有），并沿严格扩张的论域链 $U_1 = \{s_1, s_2\} \subsetneq U_2 = \{s_1, s_2, s_3\} \subsetneq U_3 = \{s_1, s_2, s_3, s_4\} \subsetneq U_4 = X$ 依次计算相对否定：
   - **第一重真谛**（在 $U_1$ 内否定 $P_0$）：$N_1 = \operatorname{relativeNegation}(U_1, P_0) = U_1 \setminus P_0 = \{s_2\}$；
   - **扩域至 $U_2$ 的相对否定分解**：$\operatorname{relativeNegation}(U_2, P_0) = (U_1 \setminus P_0) \sqcup (U_2 \setminus U_1) = \{s_2\} \sqcup \{s_3\} = \{s_2, s_3\}$；
   - **第二重至第四重逐级吸纳新域**：每当把前一重已表诠的旧论域 $U_k$ 作为新世俗谛并在扩展视界 $U_{k+1}$ 中取相对否定时，所得真谛区域精确等于新准入的超绝区域 $U_{k+1} \setminus U_k = \{s_{k+1}\}$（$k = 1, 2, 3, 4$），各层两两不相交，绝不坍缩回旧域！
:::

::: {.remark #rem-rel-ch04-s02-nagarjuna-jizang-sichong-erdi-philology title="文献考据：龙树《中论》四句偈、清辨与月称之争及吉藏《大乘玄论》四重二谛"}
本节将佛教四句（*catuṣkoṭi*）与四重二谛形式化为证据纤维四相律与扩域相对否定分解时，依据以下印汉中观学原典：

1. **龙树《中论》（*Mūlamadhyamakakārikā*）的四句结构与施设分齐**：
   龙树在《中论》第 1 品第 1 颂（八不中道，破自生、他生、共生、无因生四句）、第 18 品《观法品》第 8 颂（“一切实非实，亦实亦非实，非实非非实，诸佛之说法”，梵文：*sarvaṃ tathyaṃ na vā tathyaṃ tathyaṃ cātathyam eva ca / naivātathyaṃ naiva tathyam etad buddhānuśāsanam*）及第 22 品《观如来品》第 11 颂（“空则不可说，非空不可说，共不共叵说，但以假名说”）中展示了四句的两种运用：在《观法品》18.8 中，随顺众生根机的不同读出纤维依次成立四相（对应 `finite_classical_four_phase_law` 的四种证据纤维相位）；而在《观如来品》22.11 中，当追问“如来灭度后是否有自性存在”时，由于自性如来的预设纤维为空集（或胜义目标落入世俗词库盲核），四句被悉数遮遣（*prasajya-pratiṣedha*，无遮否定，不立反面自性假设）。
2. **吉藏《大乘玄论》卷一与《二谛义》的“四重二谛”阶梯**：
   吉藏在《大乘玄论》卷一《二谛义》（《大正藏》第 45 册 No. 1853，第 15 页中栏至第 16 页上栏）中针对毗昙师、成实师与地论师执着固定真俗界限的弊病，提出渐次破执的四重二谛：“初明说有为世谛、于无为真谛；第二明说有说无二并世谛、说非有非无不二为真谛；第三明二与不二犹是二边并名世谛、说非二非不二为真谛；第四明此三种二谛皆是教门，说此三门为令悟不三，无所依得始名为理。”在本节 [@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift] 中，`relative_complement_expansion` 与 `context_extension_complement_spec` 揭示了这一阶梯之所以能层层递进而不陷入原地循环的形式根据：每一次从第 $k$ 重向第 $k+1$ 重的否定跃迁，都伴随着论域视界从 $U_k$ 向 $U_{k+1}$ 的扩张，从而将新准入区域 $U_{k+1} \setminus U_k$ 纳入真谛视野。
:::
