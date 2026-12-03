# 第三章 自指、不动点与辩证最小修复：从对角线逃逸到无进位下降与辩证综合

> “辩证法并不是任意推翻概念的怀疑论游戏，而是当现有概念在同一根纤维内遭遇不同演化后果时，以该反例为见证所执行的最小共同精化。”

在第一卷中，我们考察了静态的观察参照、概念切分（第一章）以及视域内部的命名边界与相对否定（第二章）。然而，无论是人类心智的自我反思，还是哲学与科学概念的历史演进，本质上都是**自指的（Self-Referential）**与**动态辩证的（Dialectical）**。

当观察者试图建立一张囊括自身一切判断的“完备自我评估目录”，或者当现有概念切分 $q : X \to B$ 被投放到时间演化与实践过程 $F : X \to X$ 中去预测某个目标特征 $T : X \to C$ 时，思想史上的两大核心张力便正面交锋：

第一重张力是**自指的着陆与逃逸（Landing vs. Escape）**：在逻辑学与心灵哲学中，自我指涉究竟是通向稳定自我认知的基石（如笛卡尔的“我思”、费希特的“自我设定自我”），还是必然引发悖论与无穷逃逸的深渊（如说谎者悖论、康托尔对角线、哥德尔不完备定理与塔斯基真值不可定义定理）？我们将通过 Lawvere 对角线框架的精确形式化证明：这两者实际上是同一个对角线结构在两类不同扭转算子下的严格分岔——一旦扭转对角线被目录中的某一行捕获，它在该行的自指对角坐标处就必然**着陆为严格不动点**（`diagonal_landing_fixed`）；反之，只要输出端施加了无不动点的回避或否定选择器，扭转对角线就必然**逃逸出任何目录的覆盖范围**（`escaped_of_fixedPointFree`、`avoidanceSelector_diagonal_escape`）。

第二重张力是**概念演化的进位矛盾与辩证最小修复（Carry Witness & Minimal Dialectical Repair）**：从柏拉图《巴门尼德篇》的范畴辩证、黑格尔《精神现象学》与《逻辑学》的“正题—反题—合题（扬弃 Aufhebung）”及“规定性否定”（bestimmte Negation），到中国《易传·系辞下》“穷则变，变则通，通则久”的变通哲学，东西方辩证传统都在追问：**究竟什么是推动一个概念体系自我超越的“内在矛盾”？“合题”是主观臆造的修辞折中，还是具有严格泛性质的数学构造？** 本章将给出辩证法的精确形式理论：当现有概念 $q$ 无法沿过程 $F$ 精确下降至目标 $T$ 时，同一根 $q$-纤维内演化出不同 $T$-结果的状态对 $(x, y)$ 构成了具体的**进位见证（Carry Witness，即反题）**；而联合概念 $\operatorname{conceptJoin}(q, T \circ F)$ 则给出了既保留原有区分、又消除进位矛盾的**泛最小辩证修复（合题）**。

---

## 3.1 自指目录的对角线分岔与动态演化的进位见证

让我们首先将“自指目录的对角线作用”与“概念沿动态过程的下降与进位”置于统一的形式定义之下。

在自指问题中，设 $A$ 为地址（或主体、命题编码）类型，$Y$ 为输出评价类型，一张二元目录 $g : A \to A \to Y$ 记录了每个主体 $a \in A$ 对任意目标 $b \in A$ 的评价 $g(a, b)$。当主体 $a$ 评价它自身时，便产生了对角线读出 $a \mapsto g(a, a)$；若再经过一个输出扭转算子 $f : Y \to Y$（例如反思修正或否定回避），就得到**扭转对角线** $\operatorname{diagonal}(f, g)(a) := f(g(a, a))$。

在动态辩证问题中，设观察者当前持有概念切分 $\operatorname{current} : X \to \operatorname{Current}$，世界经历一步演化过程 $\operatorname{process} : X \to X$，而观察者试图在演化后判定目标概念 $\operatorname{target} : X \to \operatorname{Target}$。如果当前概念 $\operatorname{current}$ 已经足够精细，使得演化后的目标读出 $\operatorname{target} \circ \operatorname{process}$ 可以完全由当前读出唯一决定（即存在下降映射 $\operatorname{descended}$ 满足 $\operatorname{target} \circ \operatorname{process} = \operatorname{descended} \circ \operatorname{current}$），那么当前概念就实现了**无进位的精确下降**。反之，一旦存在两个状态 $\operatorname{left}, \operatorname{right} \in X$，它们在当前概念下完全不可分辨（$\operatorname{current}(\operatorname{left}) = \operatorname{current}(\operatorname{right})$），但在演化一步后却展现出截然不同的目标结果（$\operatorname{target}(\operatorname{process}(\operatorname{left})) \ne \operatorname{target}(\operatorname{process}(\operatorname{right}))$），这对状态就暴露出当前概念切分内部的隐藏自由度已经向宏观目标发生了“溢出进位”——这正是驱动辩证精化的**进位见证（Carry Witness）**。

::: {#def-phil-ch03-carry-witness-and-dialectical-synthesis .definition title="扭转对角线、回避选择器、进位见证与一步接口闭合（IsEscaped, IsCarryWitness & InterfaceCongruence）"}
设 $A, Y, X, B, \operatorname{Current}, \operatorname{Target}$ 为类型。

1. **扭转对角线、对角逃逸与回避选择器（`diagonal`, `IsEscaped`, `AvoidanceSelector`）**：
   - 给定输出扭转映射 $f : Y \to Y$ 与二元自应用目录 $g : A \to A \to Y$，定义**扭转对角线**为 $\operatorname{diagonal}(f, g) := \lambda a : A \Rightarrow f(g(a, a))$；称目录 $g$ 被 $f$ **对角逃逸**（`IsEscaped f g`），若 $\operatorname{diagonal}(f, g) \notin \operatorname{Set.range}(g)$。
   - 输出类型 $Y$ 上的一个**回避选择器**（`AvoidanceSelector Y`）由选择映射 $\operatorname{choose} : Y \to Y$ 与逐点回避证明 $\operatorname{avoids} : \forall y \in Y,\; \operatorname{choose}(y) \ne y$ 组成。
2. **进位见证（Carry Witness / 辩证反题，`IsCarryWitness`）**：给定当前概念 $\operatorname{current} : \operatorname{Concept} X \operatorname{Current}$、演化过程 $\operatorname{process} : X \to X$ 与目标概念 $\operatorname{target} : \operatorname{Concept} X \operatorname{Target}$，称状态对 $(\operatorname{left}, \operatorname{right}) \in X \times X$ 构成一个**进位见证**，记作 $\operatorname{IsCarryWitness}(\operatorname{current}, \operatorname{process}, \operatorname{target}, \operatorname{left}, \operatorname{right})$，若：
   $$\operatorname{current}(\operatorname{left}) = \operatorname{current}(\operatorname{right}) \;\land\; \operatorname{target}(\operatorname{process}(\operatorname{left})) \ne \operatorname{target}(\operatorname{process}(\operatorname{right})).$$
3. **辩证最小修复（合题）与一步动态闭合五条件**：
   - 当前概念 $\operatorname{current}$ 相对于过程 $\operatorname{process}$ 与目标 $\operatorname{target}$ 的**辩证综合修复**定义为乘积联合概念 $\operatorname{conceptJoin}(\operatorname{current},\; \operatorname{target} \circ \operatorname{process}) : X \to \operatorname{Current} \times \operatorname{Target}$。
   - 当目标概念即为当前概念自身（$q : X \to B$，过程为 $F : X \to X$）时，定义：
     - **零步与一步商核**：$\operatorname{depthZeroKernel}(q) := \operatorname{Setoid.ker}(q)$，$\operatorname{depthOneKernel}(q, F) := \operatorname{Setoid.ker}(\operatorname{conceptJoin}(q, q \circ F))$；
     - **接口同余（前向不变性，`InterfaceCongruence q F`）**：$\forall x, y \in X,\; q(x) = q(y) \to q(F(x)) = q(F(y))$；
     - **完备轨迹读出（`completeItinerary F q`）**：将状态 $x \in X$ 映为其无穷步观测序列 $n \mapsto q(F^{[n]}(x))$（其中 $n \in \mathbb{N}$）；
     - **有效下降（`EffectiveDescent q F`）**：演化后读出 $q \circ F$ 经由向有效实现像集 $\operatorname{Set.range}(q)$ 的投影 $\operatorname{Set.rangeFactorization}(q)$ 精确分解。
:::

---

## 3.2 对角线着陆不动点与无不动点逃逸的对偶定理

定义 [@def-phil-ch03-carry-witness-and-dialectical-synthesis] 的第一部分让我们能够以零公理的纯粹构造逻辑，严格刻画自指在何时收敛为不动点、何时发散为对角逃逸。

::: {#thm-phil-ch03-diagonal-landing-vs-escape .theorem lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed D5/S0/Diagonal/Lawvere/QualitativeEscape.escaped_of_fixedPointFree D5/S0/Diagonal/Lawvere/QualitativeEscape.exists_captured_listing_of_fixedPoint D5/S3/ConceptDynamics/Negation/ComplementSelectorDiagonal.avoidanceSelector_diagonal_escape" title="对角线着陆不动点定理、Lawvere 无不动点普遍逃逸定理与回避选择器对角逃逸定理"}
设 $A, Y$ 为任意类型（无需任何有穷性假设）。在 Lean 4 形式化内核中，关于自应用目录 $g : A \to A \to Y$ 与输出扭转 $f : Y \to Y$ 的以下四项定理成立（且全部具有零公理纯构造证明 `axioms = []`）：

1. **对角线着陆不动点定理（`diagonal_landing_fixed`）**：若目录 $g$ 中的某一行 $a_0 \in A$ 恰好捕获了扭转对角线，则在该行的自指对角坐标 $(a_0, a_0)$ 处，自应用输出值必然是扭转算子 $f$ 的严格不动点：
   $$g(a_0) = \operatorname{diagonal}(f, g) \implies f\big(g(a_0, a_0)\big) = g(a_0, a_0).$$
2. **Lawvere 无不动点扭转的普遍逃逸定理（`escaped_of_fixedPointFree`）**：若扭转算子 $f : Y \to Y$ 没有任何不动点（$\forall y \in Y,\; f(y) \ne y$），则对**任意**二元目录 $g : A \to A \to Y$，扭转对角线必然逃逸出 $g$ 的行空间：
   $$\big(\forall y \in Y,\; f(y) \ne y\big) \implies \forall g : A \to A \to Y,\; \operatorname{IsEscaped}(f, g).$$
3. **有不动点扭转的目录捕获见证定理（`exists_captured_listing_of_fixedPoint`）**：无不动点假设在逃逸定理中是不可省略的承重前提——存在布尔扭转映射 $f : \operatorname{Bool} \to \operatorname{Bool}$ 与单元目录 $g : \operatorname{Unit} \to \operatorname{Unit} \to \operatorname{Bool}$，使得扭转对角线被该目录成功捕获：
   $$\exists (f : \operatorname{Bool} \to \operatorname{Bool})\; (g : \operatorname{Unit} \to \operatorname{Unit} \to \operatorname{Bool}),\quad \neg \operatorname{IsEscaped}(f, g).$$
4. **回避选择器诱导的对角线逃逸定理（`avoidanceSelector_diagonal_escape`）**：对输出空间 $\operatorname{Output}$ 上的任意回避选择器 $\operatorname{selector} : \operatorname{AvoidanceSelector}\;\operatorname{Output}$ 与任意自评估目录 $\operatorname{catalog} : \operatorname{Address} \to \operatorname{Address} \to \operatorname{Output}$，由 $\operatorname{selector}.\operatorname{choose}$ 扭转的对角线必然逃逸出该目录：
   $$\operatorname{IsEscaped}(\operatorname{selector}.\operatorname{choose},\; \operatorname{catalog}).$$
:::

::: proof
1. 在 `EscapeCount.lean` 中，设 $h : g(a_0) = \operatorname{diagonal}(f, g)$。将函数等式 $h$ 两端同时作用于自指地址 $a_0$（`congrFun h a₀`），左端为 $g(a_0, a_0)$，右端按 `diagonal` 的定义展开为 $f(g(a_0, a_0))$；取等式对称即得 $f(g(a_0, a_0)) = g(a_0, a_0)$。
2. 在 `QualitativeEscape.lean` 中，假定存在某行 $a \in A$ 使得 $g(a) = \operatorname{diagonal}(f, g)$，由 `diagonal_landing_fixed` 立即推出 $f(g(a, a)) = g(a, a)$，这与无不动点前提 $h_f(g(a, a)) : f(g(a, a)) \ne g(a, a)$ 直接矛盾，故 $\operatorname{IsEscaped}(f, g)$ 成立。
3. 在 `QualitativeEscape.lean` 中，显式取恒等扭转 $f = \operatorname{id}_{\operatorname{Bool}}$ 与常真目录 $g = \lambda \_ \; \_ \Rightarrow \operatorname{true}$，则 $\operatorname{diagonal}(f, g)(()) = \operatorname{true} = g(())(())$，即第 $()$ 行精确捕获了对角线，故 $\neg \operatorname{IsEscaped}(f, g)$。
4. 在 `ComplementSelectorDiagonal.lean` 中，由于回避选择器自带逐点无不动点证明 $\operatorname{selector}.\operatorname{avoids} : \forall y,\; \operatorname{selector}.\operatorname{choose}(y) \ne y$，直接将其代入 `escaped_of_fixedPointFree` 即得 $\operatorname{IsEscaped}(\operatorname{selector}.\operatorname{choose}, \operatorname{catalog})$。完整证明由 Lean 内核检查。
:::

---

## 3.3 无进位下降、最小辩证修复与一步闭合五等价定理

定理 [@thm-phil-ch03-diagonal-landing-vs-escape] 阐明了为何任何包含“逐点自我否定/回避”（$\operatorname{choose}(y) \ne y$）的自指系统都无法停留在单一封闭目录内。那么，当一个概念读出 $q$ 在动态过程 $F$ 中遭遇了逃逸出当前商核预测能力的**进位见证（Carry Witness）**时，概念体系应当如何以最小代价完成自我修复？又该如何区分“真正保留了目标区分度的辩证闭合”与“抹杀一切差异的盲目常值闭合”？

::: {#thm-phil-ch03-minimal-dialectical-repair-and-closure .theorem lean="D5/S3/ConceptDynamics/Dialectics/ExactDescentNoCarry.exact_descent_has_no_carry D5/S3/ConceptDynamics/Dialectics/MinimalDialecticalRepair.minimal_dialectical_repair D5/S3/ConceptDynamics/Dialectics/OneStepClosureFivefoldEquivalence.one_step_closure_fivefold_equivalence D5/S3/ConceptDynamics/Dialectics/ConstantObserverClosureContrast.constant_observer_closure_can_be_coarse" title="精确下降无进位定理、泛最小辩证修复定理、一步闭合五等价定理与常值观察者粗化对照定理"}
在 Lean 4 形式化内核中，关于概念动力学的下降、进位、最小辩证修复与动态闭合，以下四项核心定理成立：

1. **精确下降排除一切进位见证定理（`exact_descent_has_no_carry`）**：设源读出 $q_X : X \to B$、目标读出 $q_Y : Y \to C$ 与演化映射 $\operatorname{flow} : X \to Y$ 经由下降映射 $\operatorname{descended} : B \to C$ 精确交换（即 $q_Y \circ \operatorname{flow} = \operatorname{descended} \circ q_X$）。则在同一根 $q_X$-纤维内绝不可能出现任何关于复合目标 $q_Y \circ \operatorname{flow}$ 的进位见证：
   $$q_Y \circ \operatorname{flow} = \operatorname{descended} \circ q_X \implies \forall \operatorname{left}, \operatorname{right} \in X,\quad \neg \operatorname{IsCarryWitness}\big(q_X,\; \operatorname{id}_X,\; q_Y \circ \operatorname{flow},\; \operatorname{left},\; \operatorname{right}\big).$$
2. **泛最小辩证修复与进位证伪定理（`minimal_dialectical_repair`）**：对任意当前概念 $\operatorname{current} : \operatorname{Concept} X \operatorname{Current}$、演化过程 $\operatorname{process} : X \to X$ 与目标概念 $\operatorname{target} : \operatorname{Concept} X \operatorname{Target}$，定义辩证综合概念（合题）为 $\operatorname{synthesis} := \operatorname{conceptJoin}(\operatorname{current},\; \operatorname{target} \circ \operatorname{process})$。则以下四项性质同时成立：
   - (i) **保留正题区分**：$\operatorname{Refines}\;\operatorname{current}\;\operatorname{synthesis}$；
   - (ii) **实现一步目标决定性**：$\operatorname{Refines}\;(\operatorname{target} \circ \operatorname{process})\;\operatorname{synthesis}$；
   - (iii) **辩证修复的泛最小性**：对任意候选概念 $\operatorname{candidate} : \operatorname{Concept} X \operatorname{Candidate}$，只要它同时精化 $\operatorname{current}$ 与 $\operatorname{target} \circ \operatorname{process}$，它就必然精化合题 $\operatorname{synthesis}$：
     $$\operatorname{Refines}\;\operatorname{current}\;\operatorname{candidate} \;\to\; \operatorname{Refines}\;(\operatorname{target} \circ \operatorname{process})\;\operatorname{candidate} \;\to\; \operatorname{Refines}\;\operatorname{synthesis}\;\operatorname{candidate};$$
   - (iv) **进位见证对当前闭合的严格证伪**：只要存在一对进位见证 $(\operatorname{left}, \operatorname{right})$，当前概念就绝对无法单独决定一步演化后的目标：
     $$\operatorname{IsCarryWitness}(\operatorname{current}, \operatorname{process}, \operatorname{target}, \operatorname{left}, \operatorname{right}) \implies \neg \operatorname{Refines}\;(\operatorname{target} \circ \operatorname{process})\;\operatorname{current}.$$
3. **一步自闭合五重等价与严格精化判据定理（`one_step_closure_fivefold_equivalence`）**：对任意概念读出 $q : X \to B$ 与自演化算子 $F : X \to X$，以下五项闭合条件彼此等价（`List.TFAE`）：
   - (i) **零步核等于一步精化核**：$\operatorname{depthZeroKernel}(q) = \operatorname{depthOneKernel}(q, F)$；
   - (ii) **前向接口同余**：$\operatorname{InterfaceCongruence}(q, F)$；
   - (iii) **当前核等于完备无穷轨迹核**：$\operatorname{Setoid.ker}(q) = \operatorname{Setoid.ker}(\operatorname{completeItinerary} F q)$；
   - (iv) **有效像精确下降**：$\operatorname{EffectiveDescent}(q, F)$；
   - (v) **全局无进位见证**：$\forall x, y \in X,\; \neg \operatorname{IsCarryWitness}(q, F, q, x, y)$。
   此外，**存在进位见证当且仅当一步辩证修复在商核上产生严格精化**：
   $$\big(\exists x, y \in X,\; \operatorname{IsCarryWitness}(q, F, q, x, y)\big) \iff \operatorname{depthOneKernel}(q, F) < \operatorname{depthZeroKernel}(q).$$
4. **常值盲目观察者的虚假闭合对照定理（`constant_observer_closure_can_be_coarse`）**：在任意非平凡状态空间 $X$（`[Nontrivial X]`）上，对**任意**动力学演化 $\operatorname{dynamics} : X \to X$，将一切状态映为单元常数的盲目观察者 $q_{\mathrm{const}} := (\lambda \_ : X \Rightarrow ()) : X \to \operatorname{Unit}$ 总是同时满足：
   - (i) **平凡有效下降**：$\operatorname{EffectiveDescent}(q_{\mathrm{const}}, \operatorname{dynamics})$；
   - (ii) **相对于自身无进位**：$\forall \operatorname{left}, \operatorname{right} \in X,\; \neg \operatorname{IsCarryWitness}(q_{\mathrm{const}}, \operatorname{dynamics}, q_{\mathrm{const}}, \operatorname{left}, \operatorname{right})$；
   - (iii) **丧失单射忠实性**：$\neg \operatorname{Function.Injective}(q_{\mathrm{const}})$；
   - (iv) **对一切非平凡目标失效**：对任意至少区分一对状态的目标概念 $\operatorname{target} : X \to \operatorname{Target}$（即 $\exists \operatorname{left}, \operatorname{right},\; \operatorname{target}(\operatorname{left}) \ne \operatorname{target}(\operatorname{right})$），$\operatorname{target}$ 绝不可能经由 $q_{\mathrm{const}}$ 分解（$\neg \operatorname{Function.FactorsThrough}\;\operatorname{target}\;q_{\mathrm{const}}$）。
:::

::: proof
1. 在 `ExactDescentNoCarry.lean` 中，若 $q_Y \circ \operatorname{flow} = \operatorname{descended} \circ q_X$，对满足 $q_X(\operatorname{left}) = q_X(\operatorname{right})$ 的任意两点，有 $(q_Y \circ \operatorname{flow})(\operatorname{left}) = \operatorname{descended}(q_X(\operatorname{left})) = \operatorname{descended}(q_X(\operatorname{right})) = (q_Y \circ \operatorname{flow})(\operatorname{right})$，直接与进位见证的第二条件矛盾。
2. 在 `MinimalDialecticalRepair.lean` 中，(i)、(ii)、(iii) 由第一章的 `concept_join_universal` 直接实例化于 $\operatorname{current}$ 与 $\operatorname{target} \circ \operatorname{process}$ 得到；对于 (iv)，若存在分解因子 $\operatorname{factor}$ 使 $\operatorname{target} \circ \operatorname{process} = \operatorname{factor} \circ \operatorname{current}$，则进位见证 $\operatorname{current}(\operatorname{left}) = \operatorname{current}(\operatorname{right})$ 迫使 $\operatorname{target}(\operatorname{process}(\operatorname{left})) = \operatorname{target}(\operatorname{process}(\operatorname{right}))$，与见证的不等号矛盾。
3. 在 `OneStepClosureFivefoldEquivalence.lean` 中，利用 `deterministic_interface_sixfold_equivalence` 连接 (i)、(ii)、(iv)、(v)；对于 (ii) $\leftrightarrow$ (iii)，若接口同余成立，通过对步数 $n \in \mathbb{N}$ 归纳立得 $q(x) = q(y) \implies \forall n,\; q(F^{[n]}(x)) = q(F^{[n]}(y))$，故 $\operatorname{Setoid.ker}(q) = \operatorname{Setoid.ker}(\operatorname{completeItinerary} F q)$，反之取 $n=1$ 即恢复接口同余。再由核包含定义，$\operatorname{depthOneKernel}(q, F) \le \operatorname{depthZeroKernel}(q)$ 恒成立，其严格小于关系等价于反向包含不成立，即存在 $x, y$ 满足 $q(x) = q(y)$ 但 $q(F(x)) \ne q(F(y))$，恰为 $\exists x, y,\; \operatorname{IsCarryWitness}(q, F, q, x, y)$。
4. 在 `ConstantObserverClosureContrast.lean` 中，$q_{\mathrm{const}}$ 的输出恒为 $()$，故接口同余与无自我进位平凡成立，从而导出 (i) 与 (ii)；但由 `Nontrivial X` 存在 $\operatorname{left} \ne \operatorname{right}$ 却有 $q_{\mathrm{const}}(\operatorname{left}) = () = q_{\mathrm{const}}(\operatorname{right})$，故非单射 (iii)；同理，任何满足 $\operatorname{target}(\operatorname{left}) \ne \operatorname{target}(\operatorname{right})$ 的目标都不可能经由常值映射 $q_{\mathrm{const}}$ 分解，证得 (iv)。完整证明由 Lean 内核检查。
:::

---

## 3.4 三状态演化系统的进位反题与辩证综合算例

下面我们通过一个三状态确定性系统的分步演算，直观展示定理 [@thm-phil-ch03-diagonal-landing-vs-escape] 与 [@thm-phil-ch03-minimal-dialectical-repair-and-closure] 如何运作。

::: {#ex-phil-ch03-carry-antithesis-and-synthesis-table .example title="二元对角线着陆/逃逸对照表与三状态动力学系统的进位反题及最小辩证修复核算"}
**第一部分：二元自应用目录的对角着陆与逃逸（定理 [@thm-phil-ch03-diagonal-landing-vs-escape]）。**
设地址集为二元集 $A = \{0, 1\}$，输出集为 $Y = \{0, 1\}$，考察二元目录 $g : A \to A \to Y$，其第 $0$ 行为常零行 $g(0) = (0, 0)$，第 $1$ 行为常一行 $g(1) = (1, 1)$；主对角线读出为 $(g(0,0), g(1,1)) = (0, 1)$。

- **在无不动点否定扭转 $f_{\neg}(y) = 1 - y$ 下逃逸**：$f_{\neg}$ 是回避选择器（$f_{\neg}(0) = 1 \ne 0, f_{\neg}(1) = 0 \ne 1$）。扭转对角线为
  $$\operatorname{diagonal}(f_{\neg}, g) = \big(f_{\neg}(g(0,0)),\; f_{\neg}(g(1,1))\big) = (1, 0),$$
  它既不等于第 $0$ 行 $(0, 0)$，也不等于第 $1$ 行 $(1, 1)$，故 $\operatorname{IsEscaped}(f_{\neg}, g)$ 成立。
- **在恒等扭转 $f_{\mathrm{id}}(y) = y$ 与常零目录 $g_0(a,b) \equiv 0$ 下着陆**：此时扭转对角线 $\operatorname{diagonal}(f_{\mathrm{id}}, g_0) = (0, 0) = g_0(0)$ 被第 $0$ 行精确捕获，在对角坐标 $(0, 0)$ 处满足不动点方程 $f_{\mathrm{id}}(g_0(0,0)) = 0 = g_0(0,0)$。

**第二部分：三状态演化系统 $X = \{s_0, s_1, s_2\}$ 的进位反题与辩证最小修复（定理 [@thm-phil-ch03-minimal-dialectical-repair-and-closure]）。**
设状态空间 $X = \{s_0, s_1, s_2\}$，演化映射 $F : X \to X$ 定义为循环推进与吸收：
$$F(s_0) = s_1, \qquad F(s_1) = s_2, \qquad F(s_2) = s_2.$$
设观察者最初只持有一把粗粒度的二值概念切分（**正题**）$q : X \to \{A, B\}$，它将 $s_0$ 与 $s_1$ 归入同一根纤维 $A$（例如“表观静止态”），而将 $s_2$ 归入纤维 $B$（“激活态”）：
$$q(s_0) = A, \qquad q(s_1) = A, \qquad q(s_2) = B.$$

1. **暴露进位见证（辩证反题）**：考察同一根 $q$-纤维 $\operatorname{ConceptFiber}(q, A) = \{s_0, s_1\}$ 内部的两个状态 $s_0$ 与 $s_1$。虽然当前读出相同：$q(s_0) = A = q(s_1)$，但经过一步演化 $F$ 后，它们的未来读出却发生了分裂：
   $$q(F(s_0)) = q(s_1) = A \quad \ne \quad B = q(s_2) = q(F(s_1)).$$
   因此，状态对 $(s_0, s_1)$ 构成了一个严格的**进位见证** $\operatorname{IsCarryWitness}(q, F, q, s_0, s_1)$！根据定理 [@thm-phil-ch03-minimal-dialectical-repair-and-closure] 第 2(iv) 款，这直接证伪了当前概念 $q$ 的一步动态闭合性（$\neg \operatorname{Refines}(q \circ F)\; q$）。
2. **构造最小辩证修复（合题 $\operatorname{synthesis}$）**：根据定理 [@thm-phil-ch03-minimal-dialectical-repair-and-closure] 第 2、3 款，观察者无需推倒重来，只需将当前概念 $q$ 与一步演化目标 $q \circ F$ 联合，构造最小共同精化
   $$q_{\mathrm{syn}}(x) := \operatorname{conceptJoin}(q,\, q \circ F)(x) = \big(q(x),\; q(F(x))\big).$$
   我们在下表中完整列出全部三个状态在正题 $q$、一步未来 $q \circ F$、合题 $q_{\mathrm{syn}}$ 以及合题的一步未来 $q_{\mathrm{syn}} \circ F$ 下的精确读出：

| 状态 $x \in X$ | 一步演化 $F(x)$ | 正题当前读出 $q(x)$ | 一步未来读出 $q(F(x))$ | 辩证合题读出 $q_{\mathrm{syn}}(x) = (q(x), q(F(x)))$ | 合题一步未来 $q_{\mathrm{syn}}(F(x))$ | 合题下的精确下降法则 $\operatorname{descended}_{\mathrm{syn}}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| $s_0$ | $s_1$ | $A$（与 $s_1$ 混同） | $A$ | **$(A, A)$**（持续静默态） | $(A, B)$ | $(A, A) \longmapsto (A, B)$ |
| $s_1$ | $s_2$ | $A$（与 $s_0$ 混同） | $B$（进位分裂！） | **$(A, B)$**（临界待发态） | $(B, B)$ | $(A, B) \longmapsto (B, B)$ |
| $s_2$ | $s_2$ | $B$ | $B$ | **$(B, B)$**（稳定激活态） | $(B, B)$ | $(B, B) \longmapsto (B, B)$ |

从上表可以清晰地看到辩证修复的三重成就：

- **严格核收缩**：正题零步核 $\operatorname{depthZeroKernel}(q) = \{\{s_0, s_1\}, \{s_2\}\}$ 被合题一步核 $\operatorname{depthOneKernel}(q, F) = \{\{s_0\}, \{s_1\}, \{s_2\}\}$ 严格精化（$\operatorname{depthOneKernel}(q, F) < \operatorname{depthZeroKernel}(q)$），进位反例 $(s_0, s_1)$ 被合题分裂为“持续静默态 $(A, A)$”与“临界待发态 $(A, B)$”；
- **恢复精确下降与五重闭合**：在合题 $q_{\mathrm{syn}}$ 下，演化映射 $F$ 获得了完全确定的宏观下降律 $(A,A) \mapsto (A,B) \mapsto (B,B) \mapsto (B,B)$，不再有任何进位见证（满足 `one_step_closure_fivefold_equivalence` 的全部五项等价条件）；
- **对比常值盲目观察者 $q_{\mathrm{const}}(x) \equiv ()$**：若观察者为了逃避进位矛盾而退化为拒绝作任何区分的常值映射 $q_{\mathrm{const}}$，虽然也没有进位，但由 `constant_observer_closure_can_be_coarse` 知它彻底丧失了区分目标 $q(s_0) = A \ne B = q(s_2)$ 的能力。真正的辩证超越永远是**向上精化（核收缩 $\sqcap$）**，而非向下退化为混沌！
:::

下面两张图对应这个算例的两部分。先看第一部分的逃逸：

::: {.viz src="diagonal-repair" preset="escape" height="500"}
二元目录 $g$ 的两行是常零行 $(0, 0)$ 与常一行 $(1, 1)$（青色）。紫色框出主对角线 $(g(0,0), g(1,1)) = (0, 1)$，用 $f_{\neg}$ 扭转后得到品红的 $d = (1, 0)$；它与第 $0$ 行在 $b = 0$ 处不同，与第 $1$ 行在 $b = 1$ 处不同，所以不是任何一行。图中另列出 $\{0, 1\}$ 上全部 4 个函数，青色是目录的两行，品红是 $d$。点矩阵中的格子可以换成别的目录：在 $f_{\neg}$ 下 16 张目录全部逃逸；换成恒等扭转与常零目录，对角线就着陆在第 $0$ 行。
:::

第二部分的进位反题与合题：

::: {.viz src="diagonal-repair" preset="synthesis" height="500"}
三个状态在 $F$ 下 $s_0 \to s_1 \to s_2$，$s_2$ 不动（灰色箭头）。下方三行依次是正题 $q = (A, A, B)$、一步未来 $q \circ F = (A, B, B)$ 与合题 $(q, q \circ F)$。$s_0$ 与 $s_1$ 同在纤维 $A$，一步后读数却不同，品红弧标出这对进位见证。合题读作 $(A, A)$、$(A, B)$、$(B, B)$，青色框是它的三个类，进位对被拆开，下降律 $(A, A) \to (A, B) \to (B, B) \to (B, B)$ 是确定的。
:::

---

## 3.5 比较哲学视野：黑格尔规定性否定、费希特自我设定与《易传》变通哲学

::: {#rem-phil-ch03-hegel-fichte-and-comparative-dialectics .remark title="思想史与比较哲学坐标：黑格尔“规定性否定”、费希特自指设定与《易传》“穷则变，变则通”"}
本章的两组定理为东西方哲学史上最核心的辩证与自指命题提供了严密的形式判准：

1. **黑格尔“规定性否定”（bestimmte Negation）与“扬弃”（Aufhebung）的精确代数实现**：在《精神现象学》导论（§79）与《逻辑学》中，黑格尔反复强调，真正的辩证法绝不是抽象怀疑论那种把一切归零的“空洞否定”（那只会退化为定理 `constant_observer_closure_can_be_coarse` 中的常值盲目观察者 $q_{\mathrm{const}}$），而是**具有特定内容的规定性否定**，其结果“扬弃”（Aufhebung）同时兼具“否定旧界限、保存原有规定、提升到更高概念”三重含义。定理 `minimal_dialectical_repair` 逐条兑现了黑格尔的这三重规定：
   - **否定旧闭合**：进位见证 $\operatorname{IsCarryWitness}(\operatorname{current}, \operatorname{process}, \operatorname{target}, \operatorname{left}, \operatorname{right})$ 是一个具体的经验或逻辑反例，它严格证伪了旧概念的自我封闭宣称（$\neg \operatorname{Refines}(\operatorname{target} \circ \operatorname{process})\;\operatorname{current}$）；
   - **保存正题（Aufbewahren）**：合题 $\operatorname{conceptJoin}(\operatorname{current}, \operatorname{target} \circ \operatorname{process})$ 满足 $\operatorname{Refines}\;\operatorname{current}\;\operatorname{synthesis}$，旧概念的一切有效区分都被第一投影完整保留；
   - **提升与泛最小性（Erheben）**：合题不仅解决了目标决定性（$\operatorname{Refines}(\operatorname{target} \circ \operatorname{process})\;\operatorname{synthesis}$），而且在所有同时兼容正题与反题演化后果的候选概念中是**最经济、最普遍的最小精化**。
2. **费希特“自我设定”与 Lawvere 对角线二象性**：费希特在 1794 年《全部知识学的基础》中提出，自我意识的起点既非被动接受外部底物，亦非任意空想，而是自我在反思活动中的“自我设定”（Das Ich setzt sich selbst）与遭遇“非我”限制时的综合推进。定理 `diagonal_landing_fixed` 与 `escaped_of_fixedPointFree` 揭示了自我反思的形式二象性：当反思评价在目录内部被某一行捕获时，它必然着陆为稳定的自我一致不动点 $f(g(a_0, a_0)) = g(a_0, a_0)$；而当反思算子采取逐点回避或超越既定状态的姿态（`avoidanceSelector_diagonal_escape`）时，它必然冲破任何静态目录的束缚，迫使认知主体不断向更精细的概念层级跃迁。
3. **《易传·系辞下》“穷则变，变则通，通则久”与中观论辩结构**：《周易·系辞下》云：“易，穷则变，变则通，通则久。”用定理 `one_step_closure_fivefold_equivalence` 的语言来解读：所谓**“穷”**，正是现有概念切分 $q$ 在过程 $F$ 的推进下出现了同纤维异后果的进位阻塞（$\exists x, y,\; \operatorname{IsCarryWitness}(q, F, q, x, y)$，旧商核无法下降）；所谓**“变”**，正是面对进位见证所执行的严格商核精化 $\operatorname{depthOneKernel}(q, F) < \operatorname{depthZeroKernel}(q)$；所谓**“通则久”**，则是精化后的概念达到了五重等价的动态接口闭合——此时一步闭合等价于无穷轨迹闭合 $\operatorname{Setoid.ker}(q) = \operatorname{Setoid.ker}(\operatorname{completeItinerary} F q)$，系统得以在无限时间流转中保持无进位的贯通与持存。

当观察者不仅通过概念切分认识外部状态，而且在自指与辩证修复中建立起稳定的内部表征时，一个关乎意识本性的问题便无可回避地摆在我们面前：**观察者对自己内部状态的“第一人称直接体验”（感受质 Qualia），与外部他者所能观测到的“第三人称公共因果报告”之间，究竟存在怎样的形式关系？当内部读出被粗化为公共语言报告时，什么信息被保留，什么信息又落入了不可见的纤维内部？** 这正是第四章即将深入探索的第一人称意识与他心问题。
:::

---

## 3.6 本章深入分节导览：自反闭包对角逃逸与最小辩证修复算子

为了进一步展开本章的两大核心脉络，接下来的两个专题分节将从观察拓扑、类型论扩张与有限时间窗下降的角度给出完整深化：

- 在[3.1 自反闭包、对角线见证逃逸与有限语言表达不完备性](ch03-s01-reflexive-closure-and-diagonal-witness-escape.md)中，我们严格区分了“单射状态忠实性”与“同阶自我描述闭包”：定理[@thm-oph-ch03-s01-lossless-reflexive-gap-and-diagonal-escape]证明，即便在完全无损的单射读出下，任何由状态自身索引的实现像布尔谓词目录都必然发生可观测对角逃逸；定理[@thm-oph-ch03-s01-topological-escape-and-type-extension]进一步给出了潜变量相对对角线的四重拓扑完全结算、状态忠实性与自我描述闭包的严格分离，以及费希特“自我设定”与西田几多郎“自觉”场所逻辑的形式刻画。
- 在[3.2 黑格尔扬弃、易传生生之谓易与最小辩证修复算子](ch03-s02-hegelian-aufhebung-and-minimal-dialectical-repair.md)中，我们将一步辩证修复拓展为多步有限观测时间窗理论：定理[@thm-oph-ch03-s02-one-step-repair-and-window-descent]证明了一步读出修复的泛配对分解性质以及 $n$ 阶时间窗商核稳定、接口同余与有效确定性下降的三重等价；定理[@thm-oph-ch03-s02-finite-repair-stabilization-and-underdetermination]则确立了有限状态空间上严格辩证修复的终止步数上界 $|X| - |B_0|$ 与静态反例修补的双向欠决定性，从而在代数上统一了黑格尔《逻辑学》的扬弃螺旋与《周易·系辞》“生生之谓易”的知几变通法则。

本章的三个场景汇总在下面的完整实验中：对角构造、一步修复与有限时间窗。

::: {.viz src="diagonal-repair" height="620"}
对角逃逸与辩证修复实验。“对角”场景沿时间轴依次给出目录、主对角线、扭转后的对角线和逐行比较，16 张目录的结论列在条带里；“修复”场景从正题经进位见证走到合题，也可换成常值观察者对照；“时间窗”场景逐阶并入 $q_0 \circ F^{[i]}$，块数 $2 \to 3 \to 4 \to 4$。左侧的实验卡给出本章与两个小节引用的各个画面。
:::
