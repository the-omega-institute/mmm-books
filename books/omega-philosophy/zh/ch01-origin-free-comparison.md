# 第一章 参照、比较与概念切分：相对位置、四角色核与观察边界

> “如果将整个宇宙中的所有事物沿同一方向整体平移，而万物之间的相互距离与相对秩序保持毫发无损，那么没有任何内部观察能够分辨这两个世界。”

哲学关于“观察者能认识什么”的追问，始于对**参照系（Frame of Reference）**与**概念切分（Conceptual Cut）**的反思。当我们说两个状态“相同”或“不同”时，这种区分究竟依赖一个凌驾于万物之上的绝对坐标原点，还是取决于观察者在状态空间内部所执行的相对比较与分类读出？

1715 年至 1716 年，莱布尼茨（G. W. Leibniz）在与牛顿学派代表克拉克（Samuel Clarke）的通信中提出了一个直击形而上学根基的思想实验：假设空间是一个独立于事物之外的绝对容器，带有某个特权原点 $a_0$；若上帝将宇宙中的全部事物同时向右平移三尺，一切事物之间的相对位置差 $x - y$ 均保持不变。莱布尼茨指出，由于任何内部观察者所能获取的读出都在整体平移下保持不变，这两个被假定具有不同“绝对原点”的世界在一切可能经验与概念判断上完全不可分辨。而在战国时期的中国哲学中，后期墨家在《墨经》（《墨子·经上》《经说上》）中探讨“同异交得”与测量标准“法”时，同样发现一切比较（“比”）都必须通过具体的读出标准（如圆规之于圆、矩尺之于方）在对象之间划出同异边界，而不存在脱离一切比度标准的空洞异同。

::: {.film src="cuts-without-origin"}
动画：把数轴整体平移 $3$，任何平移不变的单点读出都分不清两个世界，数对之差 $x - y$ 却保持不变；四个两比特状态被两把刀各切成两根纤维，联合切分取两核之交，共同粗化则把四个状态串成一条链（[@thm-phil-ch01-no-absolute-origin-and-cut-kernel]、[@thm-phil-ch01-concept-fiber-and-universal-join]）。
:::

本章将莱布尼茨的关系位置论证与墨家的比度分类思想引入形式概念动力学（Formal Concept Dynamics）。我们将首先严格证明：在任何具有非平凡传递对称作用（如整体平移群作用）的原点空间上，一切对称不变的内部读出必然退化为常值函数，既不存在左逆解码器，也不存在复制任意原点的内部过程（`no_absolute_origin_reconstruction`）。随后，我们将建立 **C-IRPT**（概念—界面—余量—过程—拓扑）架构的四角色核（`CUT`、`FLOW`、`ADMIT`、`ANCHOR`）及其商切分正规形（`cutKernel_relation_iff`、`quotient_cut_kernel_normal_form`），并证明依值概念纤维分解（`concept_fiber_decomposition`）、乘积读出的泛最小共同精化（`concept_join_universal`）以及有效概念类与等价关系格的序对偶定理（`concept_kernel_order_duality`）。

---

## 1.1 绝对原点的不可重构性与 C-IRPT 四角色核

为什么处于系统内部的观察者无法重构一个“绝对背景原点”，却能够可靠地认识相对差异与概念边界？

关键在于区分两类截然不同的数学对象：第一类是**单个绝对原点选择空间 $A$**，平移群 $G$ 在其上传递作用（即对任意两个候选原点 $a, b \in A$，总存在对称变换 $g \in G$ 使得 $g \cdot a = b$）；第二类是**由具体读出映射 $q : X \to B$ 在状态空间 $X$ 上切出的商核等价类**。对于第一类对象，只要内部观察者的读出 $\operatorname{readout} : A \to Y$ 遵循对称不变性 $\operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$，群作用的传递性就会立刻抹平一切候选原点之间的读出差异。

而在状态空间 $X$ 内部，观察者并非赤手空拳地面对混沌，而是通过 C-IRPT 架构中的四种基础可判定语义角色（`PrimitiveAxis`）建立等价核（`DecidableKernel`）：

1. **概念切分角色（`CUT`）**：给定目标具有可判定相等性的分类读出 $q : X \to B$，其切分核 `cutKernel q` 将读出值相等的状态归入同一等价类：$x \sim_{\mathrm{cut}} y \iff q(x) = q(y)$。
2. **过程流转角色（`FLOW`）**：给定一步演化或作用算子 $\operatorname{flow} : X \to Y$，其流转核 `flowKernel flow` 将产生相同演化输出的状态归入同一等价类：$x \sim_{\mathrm{flow}} y \iff \operatorname{flow}(x) = \operatorname{flow}(y)$。
3. **域准入角色（`ADMIT`）**：给定可判定准入谓词 $\operatorname{admit} : X \to \mathrm{Prop}$，其准入核 `admitKernel admit` 仅记录两个状态是否共享相同的准入真值：$x \sim_{\mathrm{admit}} y \iff (\operatorname{admit}(x) \leftrightarrow \operatorname{admit}(y))$。
4. **定位锚点角色（`ANCHOR`）**：在具有可判定相等性的状态空间 $X$ 中选定一个具体参照锚点 $a \in X$，其锚点核 `anchorKernel a` 判断状态是否与该锚点重合：$x \sim_{\mathrm{anchor}} y \iff ((x = a) \leftrightarrow (y = a))$。

注意 `ANCHOR` 与“绝对背景原点”的本质区别：锚点 $a \in X$ 是观察者在状态空间内部显式选定的一枚具体见证物（好比测量长度时选定的一根具体木尺），而非凌驾于状态空间之外、要求在对称平移下保持不变的神秘背景原点。更重要的是，无论观察者从上述哪一种角色出发，其可观测内容都可以无损地归约为向商空间投射的**典范商切分（Canonical Quotient Cut）**。

::: {#def-phil-ch01-origin-free-comparison-and-cut .definition title="平移不变读出、C-IRPT 可判定核与概念精化（DecidableKernel, ConceptFiber & Refines）"}
设 $X, A, B, C, D, Y$ 为类型，$G$ 为作用在候选原点空间 $A$ 上的群（`[Group G] [MulAction G A]`）。

1. **传递对称作用与不变读出**：称群作用是**预传递的**（`MulAction.IsPretransitive G A`），若对任意 $a, b \in A$ 均存在 $g \in G$ 使得 $g \cdot a = b$。称读出映射 $\operatorname{readout} : A \to Y$ 是**作用不变的**，若对一切 $g \in G$ 与 $a \in A$ 均有 $\operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$。
2. **可判定核与典范商切分（`DecidableKernel` & `quotientCut`）**：$X$ 上的一个**可判定核** $K : \operatorname{DecidableKernel} X$ 由二元关系 $K.\operatorname{relation} : X \to X \to \mathrm{Prop}$、其等价关系证明 $K.\operatorname{equivalence}$ 以及成对判定过程 $K.\operatorname{decidableRelation}$ 组成。记 $K.\operatorname{toSetoid}$ 为其诱导的等价类结构（`Setoid X`），定义其**典范商切分**为商投射映射
   $$K.\operatorname{quotientCut} : X \to \operatorname{Quotient}(K.\operatorname{toSetoid}), \qquad x \longmapsto [x]_K.$$
3. **概念读出、依值概念纤维与概念精化（`Concept`, `ConceptFiber`, `Refines`, `conceptJoin`）**：
   - 一个**概念**（`Concept X B`）是读出函数 $q_C : X \to B$；其在坐标 $b \in B$ 处的**依值概念纤维**定义为依值对类型 $\operatorname{ConceptFiber}(q_C, b) := \sum_{x : X} (q_C(x) = b)$。
   - 称概念 $q_D : \operatorname{Concept} X D$ **精化**（或粗化自）$q_C : \operatorname{Concept} X C$，记作 $\operatorname{Refines} q_C q_D$，若存在分解因子 $\operatorname{factor} : D \to C$ 使得 $q_C = \operatorname{factor} \circ q_D$（即 $q_C$ 经由更精细的 $q_D$ 分解）。
   - 两个概念 $q_C : \operatorname{Concept} X C$ 与 $q_D : \operatorname{Concept} X D$ 的**联合概念**（`conceptJoin q_C q_D`）定义为乘积读出 $x \mapsto (q_C(x), q_D(x)) \in C \times D$。
   - 一个**有效概念表示**（`EffectiveConcept X`）由坐标类型 $\operatorname{Coordinate}$、读出映射 $\operatorname{readout} : X \to \operatorname{Coordinate}$ 及满射性证明 $\operatorname{effective} : \operatorname{Function.Surjective}(\operatorname{readout})$ 组成；有效概念在相互精化（$C \le D \land D \le C$）下的反对称化等价类记为 $\operatorname{ConceptClass} X$。
:::

---

## 1.2 绝对原点重构障碍与商切分正规形定理

借助定义 [@def-phil-ch01-origin-free-comparison-and-cut]，我们可以将莱布尼茨对绝对原点的认识论批判与 C-IRPT 架构的切分归约严格表述为第一组核心形式定理。

::: {#thm-phil-ch01-no-absolute-origin-and-cut-kernel .theorem lean="D5/S3/Observer/Naturality/InvariantOriginRecoveryObstruction.no_absolute_origin_reconstruction D5/S3/ConceptDynamics/CIRPT/PrimitiveKernel.cutKernel_relation_iff D5/S3/ConceptDynamics/CIRPT/QuotientCutNormalForm.quotient_cut_kernel_normal_form" title="绝对原点重构障碍定理与 C-IRPT 商切分正规形定理"}
在 Lean 4 形式化体系中，关于传递对称群作用下的内部读出以及 C-IRPT 可判定核的商切分归约，以下三项结论成立：

1. **绝对原点重构障碍定理（`no_absolute_origin_reconstruction`）**：设群 $G$ 在非平凡候选原点类型 $A$（`[Nontrivial A]`）上的作用满足预传递性（`[MulAction.IsPretransitive G A]`），且内部读出映射 $\operatorname{readout} : A \to Y$ 在 $G$ 的作用下保持不变（$\forall g \in G,\; \forall a \in A,\; \operatorname{readout}(g \cdot a) = \operatorname{readout}(a)$）。则以下四项结论同时成立：
   - (i) **内部读出恒为常值**：$\forall a, b \in A,\; \operatorname{readout}(a) = \operatorname{readout}(b)$；
   - (ii) **不存在左逆解码器**：$\neg \big(\exists \operatorname{decoder} : Y \to A,\; \operatorname{Function.LeftInverse}\;\operatorname{decoder}\;\operatorname{readout}\big)$；
   - (iii) **不存在原点复制算子**：$\neg \big(\exists \operatorname{duplicate} : Y \to A \times A,\; \forall a \in A,\; \operatorname{duplicate}(\operatorname{readout}(a)) = (a, a)\big)$；
   - (iv) **存在不可分辨的相异原点对**：$\exists a, b \in A,\; a \ne b \;\land\; \operatorname{readout}(a) = \operatorname{readout}(b)$。
2. **概念切分核反射等价律（`cutKernel_relation_iff`）**：设 $B$ 具有可判定相等性（`[DecidableEq B]`），$q : X \to B$ 为任意分类读出映射。则对任意两个状态 $x, y \in X$，它们在切分核 `cutKernel q` 下等价当且仅当它们的读出值严格相等：
   $$(\operatorname{cutKernel} q).\operatorname{relation}\; x\; y \iff q(x) = q(y).$$
3. **可判定核的商切分正规形定理（`quotient_cut_kernel_normal_form`）**：对状态空间 $X$ 上的任意可判定核 $K : \operatorname{DecidableKernel} X$（无论是 `CUT`、`FLOW`、`ADMIT` 还是 `ANCHOR` 诱导的核）及任意 $x, y \in X$，$x$ 与 $y$ 满足原核关系 $K.\operatorname{relation}\; x\; y$ 当且仅当它们在典范商切分 $K.\operatorname{quotientCut}$ 下的商类严格相等：
   $$K.\operatorname{relation}\; x\; y \iff K.\operatorname{quotientCut}(x) = K.\operatorname{quotientCut}(y).$$
:::

::: proof
1. 在 `InvariantOriginRecoveryObstruction.lean` 中，对任意 $a, b \in A$，由预传递性 `MulAction.exists_smul_eq` 取 $g \in G$ 使得 $g \cdot a = b$，则 $\operatorname{readout}(a) = \operatorname{readout}(g \cdot a) = \operatorname{readout}(b)$，证得 (i)。再由 `Nontrivial A`（`exists_pair_ne A`）取一对相异原点 $a \ne b$，结合 (i) 即得 (iv)。若存在左逆解码器 $\operatorname{decoder}$，则 $a = \operatorname{decoder}(\operatorname{readout}(a)) = \operatorname{decoder}(\operatorname{readout}(b)) = b$，与 $a \ne b$ 矛盾，证得 (ii)；若存在复制算子 $\operatorname{duplicate}$，则 $(a, a) = \operatorname{duplicate}(\operatorname{readout}(a)) = \operatorname{duplicate}(\operatorname{readout}(b)) = (b, b)$，取第一分量同样导出 $a = b$ 的矛盾，证得 (iii)。
2. 在 `PrimitiveKernel.lean` 中，`cutKernel q` 的底关系按定义即为 `fun x y => q x = q y`，故双向等价由 `Iff.rfl` 直接给出。
3. 在 `QuotientCutNormalForm.lean` 中，$K.\operatorname{quotientCut}$ 定义为 `Quotient.mk K.toSetoid`；由商类型的相等性基本定理 `Quotient.eq`，两个商元素相等 `K.quotientCut x = K.quotientCut y` 当且仅当底层等价关系 `K.toSetoid x y` 成立，而后者在定义上即 `K.relation x y`。完整证明由 Lean 内核检查。
:::

定理 [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] 将两个深刻的认识论事实并置在一起：一方面，只要“绝对原点”处于一个没有内蕴标记的传递对称轨道上，任何尊重该对称性的观察者都**在数学上不可能**从内部读出中解码或复制出那个绝对原点；另一方面，观察者在状态空间内部所执行的一切有效区分——无论来自静态分类（`CUT`）、动态演化（`FLOW`）、边界准入（`ADMIT`）还是具体参照物（`ANCHOR`）——在形式上都完全等价于某一个商切分映射 $K.\operatorname{quotientCut}$ 的等值核！

障碍定理只说了“不能”的一面。莱布尼茨的关系主义还有“能”的一面：既然对称性抹去了绝对位置，那么一份**随对称变换协同变换**（等变）而非保持不变的描述，又需要多少外部输入才能被完全固定？答案是：只需一个锚点。

::: {#thm-phil-ch01-equivariant-description-fixed-by-one-anchor .theorem lean="D5/S0/Diagonal/Equivariance/EquivariantExposure.equivariant_maps_eq_of_eq_at" title="单锚点决定等变描述定理"}
设群 $G$ 同时作用于类型 $X$ 与 $Y$，且在 $X$ 上的作用预传递（`[MulAction.IsPretransitive G X]`）。若映射 $f, h : X \to Y$ 均为 $G$-等变，即对一切 $g \in G$ 与 $x \in X$ 有 $f(g \cdot x) = g \cdot f(x)$ 且 $h(g \cdot x) = g \cdot h(x)$，并且在某一基点 $x_0 \in X$ 处取值相同（$f(x_0) = h(x_0)$），则 $f = h$。
:::

::: proof
对任意 $x \in X$，由预传递性取 $g \in G$ 使 $g \cdot x_0 = x$，于是 $f(x) = f(g \cdot x_0) = g \cdot f(x_0) = g \cdot h(x_0) = h(g \cdot x_0) = h(x)$。完整证明由 Lean 内核检查。
:::

两条定理合起来给出关系主义参照的完整账目：不变的读出在传递轨道上只能是常值，抹去一切位置信息；等变的描述则只差一个锚点，一旦在一处约定了取值（定义 [@def-phil-ch01-origin-free-comparison-and-cut] 中的 `ANCHOR`），它在整条轨道上就被唯一确定。绝对原点不可恢复，但相对坐标只需一次约定。

---

## 1.3 概念纤维分解、泛联合精化与概念—商核序对偶

既然一切观察区分都可以统一表征为概念切分读出 $q_C : X \to B$，那么一把概念之刀切入状态空间 $X$ 后，究竟把 $X$ 变成了什么结构？当观察者同时结合两把不同的概念之刀 $q_C$ 与 $q_D$ 时，两个概念之间又遵循怎样的代数与序结构法则？

::: {#thm-phil-ch01-concept-fiber-and-universal-join .theorem lean="D5/S3/ConceptDynamics/ConceptFiberDecomposition.concept_fiber_decomposition D5/S3/ConceptDynamics/ConceptJoinUniversal.concept_join_universal D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.concept_kernel_order_duality" title="依值概念纤维分解、乘积联合泛性质与概念—等价核序对偶定理"}
设 $X$ 为状态空间类型。在 Lean 4 形式化内核中，关于概念读出的纤维分解、联合精化与商核对偶的以下三项基本定理成立：

1. **依值概念纤维典范分解定理（`concept_fiber_decomposition`）**：对任意坐标类型 $B$ 与概念读出 $q_C : \operatorname{Concept} X B$，状态空间 $X$ 与其所有概念纤维构成的依值总空间（$\Sigma$-类型）之间存在典范双射等价：
   $$\operatorname{Nonempty}\!\left(X \;\simeq\; \sum_{b : B} \operatorname{ConceptFiber}(q_C, b)\right).$$
2. **乘积联合概念的泛最小共同精化定理（`concept_join_universal`）**：对任意三个概念读出 $q_C : \operatorname{Concept} X C$、$q_D : \operatorname{Concept} X D$ 与候选概念 $q_E : \operatorname{Concept} X E$，乘积联合概念 $\operatorname{conceptJoin}(q_C, q_D) : X \to C \times D$ 满足：
   - (i) **向第一分量的分解**：$\operatorname{Refines}\; q_C\; (\operatorname{conceptJoin}\; q_C\; q_D)$（经由投影 $\operatorname{Prod.fst}$）；
   - (ii) **向第二分量的分解**：$\operatorname{Refines}\; q_D\; (\operatorname{conceptJoin}\; q_C\; q_D)$（经由投影 $\operatorname{Prod.snd}$）；
   - (iii) **共同精化的泛性质**：若 $q_E$ 同时精化 $q_C$ 与 $q_D$，则 $q_E$ 必然精化它们的联合概念：
     $$\operatorname{Refines}\; q_C\; q_E \;\to\; \operatorname{Refines}\; q_D\; q_E \;\to\; \operatorname{Refines}\; (\operatorname{conceptJoin}\; q_C\; q_D)\; q_E.$$
3. **有效概念类与等价关系格的序对偶定理（`concept_kernel_order_duality`）**：在状态空间 $X$ 上，将有效概念在相互精化下的等价类映射为其读出等价核的算子
   $$\operatorname{conceptClassKernel} : \operatorname{ConceptClass} X \longrightarrow \operatorname{OrderDual}(\operatorname{Setoid} X), \qquad [C] \longmapsto \operatorname{Setoid.ker}(C.\operatorname{readout})$$
   满足以下四条结构定律：
   - (i) **双射性**：$\operatorname{Function.Bijective}(\operatorname{conceptClassKernel})$（且构成序同构 $\operatorname{ConceptClass} X \simeq_o \operatorname{OrderDual}(\operatorname{Setoid} X)$）；
   - (ii) **精化与核包含的反向等价**：对任意有效概念 $C, D : \operatorname{EffectiveConcept} X$，$D$ 精化 $C$ 当且仅当 $D$ 的不可分辨核包含于 $C$ 的不可分辨核：
     $$\operatorname{Refines}\; C.\operatorname{readout}\; D.\operatorname{readout} \iff \operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout});$$
   - (iii) **联合概念核等于两核之交**：对任意 $q_C : \operatorname{Concept} X C$ 与 $q_D : \operatorname{Concept} X D$，
     $$\operatorname{Setoid.ker}(\operatorname{conceptJoin}\; q_C\; q_D) = \operatorname{Setoid.ker}(q_C) \;\sqcap\; \operatorname{Setoid.ker}(q_D);$$
   - (iv) **共同粗化核等于两核并集的等价闭包**：令 $\operatorname{commonCoarsening}(q_C, q_D)$ 为向两核上确界 $\operatorname{Setoid.ker}(q_C) \sqcup \operatorname{Setoid.ker}(q_D)$ 的商投射，则其等价核恰为两核并关系的等价生成闭包：
     $$\operatorname{Setoid.ker}(\operatorname{commonCoarsening}\; q_C\; q_D) = \operatorname{Relation.EqvGen.setoid}\big(\lambda x\, y \Rightarrow \operatorname{Setoid.ker} q_C\, x\, y \;\lor\; \operatorname{Setoid.ker} q_D\, x\, y\big).$$
:::

::: proof
1. 在 `ConceptFiberDecomposition.lean` 中，对每个 $b \in B$，依值对纤维 $\operatorname{ConceptFiber}(q_C, b) = \operatorname{PSigma}(\lambda x \Rightarrow q_C(x) = b)$ 通过 `Equiv.psigmaEquivSubtype` 等价于子类型 $\{x : X \mid q_C(x) = b\}$；在右侧纤维上应用 `Equiv.sigmaCongrRight` 并与标准纤维分解 `Equiv.sigmaFiberEquiv q_C` 复合取逆，即构造出显式双射 $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C, b)$。
2. 在 `ConceptJoinUniversal.lean` 中，$q_C = \operatorname{Prod.fst} \circ \operatorname{conceptJoin}(q_C, q_D)$ 与 $q_D = \operatorname{Prod.snd} \circ \operatorname{conceptJoin}(q_C, q_D)$ 按函数外延定义性成立；若 $q_C = f_C \circ q_E$ 且 $q_D = f_D \circ q_E$，则配对因子 $e \mapsto (f_C(e), f_D(e))$ 使 $\operatorname{conceptJoin}(q_C, q_D) = (f_C, f_D) \circ q_E$ 逐点成立。
3. 在 `ConceptKernelOrderDuality.lean` 中，对有效概念 $C, D$，若 $C.\operatorname{readout} = \operatorname{forget} \circ D.\operatorname{readout}$，则 $D.\operatorname{readout}(x) = D.\operatorname{readout}(y)$ 直接蕴涵 $C.\operatorname{readout}(x) = C.\operatorname{readout}(y)$；反之若 $\operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout})$，利用 $D.\operatorname{effective}$ 的满射右逆代表元映射 $\operatorname{representative} = \operatorname{Function.surjInv}(D.\operatorname{effective})$ 构造分解因子 $d \mapsto C.\operatorname{readout}(\operatorname{representative}(d))$，由核包含关系即得 $C.\operatorname{readout} = \operatorname{factor} \circ D.\operatorname{readout}$，证得 (ii)。由此诱导反对称化商上的序同构 `conceptKernelOrderIso`，给出 (i)。对于 (iii)，$(q_C(x), q_D(x)) = (q_C(y), q_D(y))$ 当且仅当两分量分别相等，故联合核等于两核的交集 $\sqcap$；对于 (iv)，利用 `Setoid.ker_mk_eq` 与完备格上确界公式 `Setoid.sup_eq_eqvGen` 直接证得。完整证明由 Lean 内核检查。
:::

---

## 1.4 算术平移不变算例与四状态布尔对的纤维精化审计

定理 [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] 与 [@thm-phil-ch01-concept-fiber-and-universal-join] 的哲学涵义可以通过两个完全初等、无需任何物理背景的手工算例一览无余。

::: {#ex-phil-ch01-translation-invariance-and-four-state-cut .example title="一维平移下相对差值的存活与四状态空间 X = {0,1}² 的概念纤维及联合精化核算"}
**第一部分：整数/有理数轴上的整体平移与相对位置。**
设候选原点空间为整数集 $A = \mathbb{Z}$（或有理数集 $\mathbb{Q}$），加法群 $G = (\mathbb{Z}, +)$ 通过平移 $c \cdot a := a + c$ 作用在 $A$ 上。

- **单点绝对位置的不可恢复性**：由于对任意两个候选原点 $a, b \in \mathbb{Z}$，取平移量 $c = b - a \in \mathbb{Z}$ 即有 $c \cdot a = a + (b - a) = b$，故该作用是严格传递的，且 $\mathbb{Z}$ 非平凡（如 $0 \ne 1$）。根据定理 [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] 第 1 款，任何满足平移不变性 $\operatorname{readout}(a + c) = \operatorname{readout}(a)$ 的单点内部读出都必然满足 $\operatorname{readout}(a) = \operatorname{readout}(0)$（常值），因此绝对坐标 $a$ 本身在平移不变读出下完全不可恢复。
- **成对相对位置差的精确不变性**：现在考察两状态乘积空间 $X = \mathbb{Z} \times \mathbb{Z}$，群 $G = \mathbb{Z}$ 以对角平移 $c \cdot (x, y) := (x + c, y + c)$ 作用其上。定义相对差值概念切分
  $$q_{\mathrm{diff}} : \mathbb{Z} \times \mathbb{Z} \longrightarrow \mathbb{Z}, \qquad (x, y) \longmapsto x - y.$$
  在任意整体平移 $c \in \mathbb{Z}$ 下，有
  $$q_{\mathrm{diff}}(x + c,\, y + c) = (x + c) - (y + c) = x - y = q_{\mathrm{diff}}(x, y).$$
  这说明：虽然单点绝对原点不可重构，但成对状态之间的**有向相对位移** $d = x - y$ 却是严格平移不变的概念切分！在 $q_{\mathrm{diff}}$ 下，每一个相对位移 $d \in \mathbb{Z}$ 对应一根依值概念纤维
  $$\operatorname{ConceptFiber}(q_{\mathrm{diff}}, d) = \big\{(x, y) \in \mathbb{Z}^2 \;\big|\; x - y = d\big\} = \big\{(y + d,\, y) \;\big|\; y \in \mathbb{Z}\big\},$$
  同一纤维内的不同数对（如 $(2, 1)$ 与 $(5, 4)$，皆满足 $d = 1$）仅相差一次不可观测的整体原点平移，而不同纤维（如 $d = 1$ 与 $d = -1$）则被内部观察者清晰地切分开来。

**第二部分：四状态布尔对空间 $X = \{0, 1\}^2$ 上的纤维分解与联合精化。**
设状态空间为四个二元状态组成的集合 $X = \{0, 1\}^2 = \{s_{00}, s_{01}, s_{10}, s_{11}\}$（其中 $s_{ij} = (i, j)$），考察两把单比特概念切分之刀：第一分量读出 $q_1(i, j) = i$ 与第二分量读出 $q_2(i, j) = j$。

1. **单把概念之刀 $q_1$ 的依值纤维分解**：$q_1 : X \to \{0, 1\}$ 是满射（有效概念），它将 4 个状态切分为 2 根各含 2 个状态的纤维：
   $$\operatorname{ConceptFiber}(q_1, 0) = \{s_{00}, s_{01}\}, \qquad \operatorname{ConceptFiber}(q_1, 1) = \{s_{10}, s_{11}\}.$$
   其不可分辨核 $\operatorname{Setoid.ker}(q_1)$ 包含两个二元等价类 $\{\{s_{00}, s_{01}\}, \{s_{10}, s_{11}\}\}$。在 $q_1$ 单独观察下，$s_{00}$ 与 $s_{01}$ 处于同一纤维内部，第二比特的变化表现为相对于 $q_1$ 的“纤维内未区分余量”。
2. **第二把概念之刀 $q_2$ 的横向切割**：$q_2 : X \to \{0, 1\}$ 同样将 $X$ 切分为 2 根纤维：
   $$\operatorname{ConceptFiber}(q_2, 0) = \{s_{00}, s_{10}\}, \qquad \operatorname{ConceptFiber}(q_2, 1) = \{s_{01}, s_{11}\}.$$
3. **乘积联合概念 $\operatorname{conceptJoin}(q_1, q_2)$ 的核交集与单点化**：根据定理 [@thm-phil-ch01-concept-fiber-and-universal-join] 第 2、3 款，联合读出 $q_{12} = \operatorname{conceptJoin}(q_1, q_2) : (i, j) \mapsto (i, j)$ 同时精化 $q_1$ 与 $q_2$，其不可分辨核恰为两核之交：
   $$\operatorname{Setoid.ker}(q_{12}) = \operatorname{Setoid.ker}(q_1) \;\sqcap\; \operatorname{Setoid.ker}(q_2) = \big\{\{s_{00}\},\; \{s_{01}\},\; \{s_{10}\},\; \{s_{11}\}\big\}.$$
   我们可以用下表直观展示从粗概念 $q_1, q_2$ 到最小共同精化 $q_{12}$ 与最大共同粗化 $\operatorname{commonCoarsening}(q_1, q_2)$ 的完整对偶格结构：

| 概念读出 $q$ | 有效坐标域 $\operatorname{Im}(q)$ | 概念纤维划分（商核等价类 $\operatorname{Setoid.ker}(q)$） | 每根纤维的内部余量大小 | 在概念精化序中的位置 |
| :--- | :---: | :--- | :---: | :--- |
| **共同粗化** $q_{\top} = \operatorname{commonCoarsening}(q_1, q_2)$ | $\{\star\}$（1 类） | $\{\{s_{00}, s_{01}, s_{10}, s_{11}\}\}$（全空间连通闭包） | 4 个状态全混同 | 最粗概念（核最大 $\top_{\mathrm{ker}}$） |
| **第一特征切分** $q_1(i,j) = i$ | $\{0, 1\}$（2 类） | $\{\{s_{00}, s_{01}\},\; \{s_{10}, s_{11}\}\}$ | 每纤维 2 个状态 | 中间概念（精化 $q_{\top}$） |
| **第二特征切分** $q_2(i,j) = j$ | $\{0, 1\}$（2 类） | $\{\{s_{00}, s_{10}\},\; \{s_{01}, s_{11}\}\}$ | 每纤维 2 个状态 | 中间概念（精化 $q_{\top}$） |
| **联合精化** $q_{12} = \operatorname{conceptJoin}(q_1, q_2)$ | $\{0, 1\}^2$（4 类） | $\{\{s_{00}\},\; \{s_{01}\},\; \{s_{10}\},\; \{s_{11}\}\}$ | 每纤维 1 个状态（零余量） | 最细联合概念（核最小 $\bot_{\mathrm{ker}}$） |

注意表中第一行对定理 [@thm-phil-ch01-concept-fiber-and-universal-join] 第 3(iv) 款的精妙印证：因为 $s_{00} \sim_{q_1} s_{01}$、$s_{01} \sim_{q_2} s_{11}$、$s_{11} \sim_{q_1} s_{10}$，两核并关系的传递等价闭包 `Relation.EqvGen.setoid` 将全部 4 个状态串成了同一个连通等价类，因此 $q_1$ 与 $q_2$ 的最大共同粗化只能是常值平凡读出 $q_{\top}$！
:::

---

## 1.5 比较哲学视野：莱布尼茨关系主义与《墨经》的“比”与“法”

::: {#rem-phil-ch01-leibniz-clarke-and-mozi-comparison .remark title="思想史与比较哲学坐标：莱布尼茨—克拉克通信、《墨经》同异之辨与四角色核"}
定理 [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] 与 [@thm-phil-ch01-concept-fiber-and-universal-join] 在西方近代关系主义与中国先秦名辩学之间架起了一座严谨的形式桥梁：

1. **莱布尼茨《致克拉克第三、第四封信》的形式澄清**：在 1716 年致克拉克的信中，莱布尼茨用“充足理由律”与“不可分辨者同一律”论证绝对空间原点的虚妄。在传统讨论中，批评者常质疑莱布尼茨是否混淆了“认识论上的不可测”与“本体论上的不存在”。定理 `no_absolute_origin_reconstruction` 将这一争论精确拆解为前提与推论：只要承认候选原点空间 $A$ 上存在预传递对称群作用 $G$，且内部观察者的一切合法读出都必须满足 $G$-不变性，那么“不可解码”（不存在左逆 $\operatorname{decoder}$）与“不可复制”（不存在 $\operatorname{duplicate}$）就是无需任何神学假设的纯逻辑推论。与此同时，算例 [@ex-phil-ch01-translation-invariance-and-four-state-cut] 表明，否定绝对原点绝不意味着滑向相对主义虚无，因为作用在乘积空间上的相对切分 $q_{\mathrm{diff}}(x, y) = x - y$ 完全在对称变换下幸存。
2. **《墨经》的“同异之辨”“比”与“法”**：在《墨子·经上》与《经说上》中，墨家提出了中国哲学史上最精密的比较与分类理论。《经上》云：“同：重、体、合、类”，“异：二、不体、不合、不类”；《经上》第 70 条定义标准（“法”）曰：“法，所若而然也”，《经说上》释曰：“意、规、员（圆），三也俱，可以为法”。在墨家看来，单独谈论两个对象“同”或“异”是没有意义的，必须指明它们是相对于哪一项“法”（即哪一个分类读出 $q_C : X \to B$ 或锚点 `ANCHOR`）而同或异——“俱处于室，合同也”（相对于所在房间这一粗切分 $q_{\mathrm{room}}$ 属于同一纤维），“不外于兼，体同也”，“有以同，类同也”（相对于类特征切分 $q_{\mathrm{class}}$ 满足 `cutKernel_relation_iff`）。
3. **概念精化对偶律对“同异交得”的刻画**：《墨子·经上》第 88 条提出“同异交得，放有无”，《经说上》以一人同时具有不同属性维度为例，指出同一对对象在一种分类标准下为“同”，在另一种分类标准下则为“异”。定理 `concept_kernel_order_duality` 给出了“同异交得”的完整格论刻画：概念越精细（$\operatorname{Refines} C D$，即引入更多维度的“法”如 $\operatorname{conceptJoin}(q_1, q_2)$），其所分辨的坐标像集越大，而其不可分辨的“类同”商核 $\operatorname{Setoid.ker}$ 则反向收缩（$\operatorname{Setoid.ker}(D) \le \operatorname{Setoid.ker}(C)$）。

至此，我们确立了观察者通过概念切分（`CUT`）建立相对参照与同异边界的基础语法。在本章随后的两个深化分节中，我们将沿两条互补轴线展开完整推演：

- 在 [1.1 无原点相对参照系、观察者读出商与视角等价核](ch01-s01-relational-reference-frames-and-observer-cuts.md)中，我们将证明局部参照系粘合为全局参照系的上边缘充要判据与树状参照图上的根坐标平凡化定理（[@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization]）、一般多通道观察者向单读出概念商核的典范约化与商切分往返重构幂等律（[@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction]），以及概念精化的划分拓扑开集包含刻画与有界计算预算下的单向资源非对称性（[@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]）。
- 在 [1.2 四角色认知核分解、可见域—盲区正交与边界稳定性](ch01-s02-four-role-epistemic-nuclei-and-horizon-boundaries.md)中，我们将进一步证明 C-IRPT 四个基础语义角色（`CUT`、`FLOW`、`ADMIT`、`ANCHOR`）的正交独立性、统一缺陷余量的四并集分解与十六格角色签名直方图守恒定律（[@thm-oph-ch01-s02-four-role-independence-and-residual-union]），给出目标概念可恢复性的划分拓扑连续性准则、固定世界下的认知分歧三分法与非空证据纤维对虚妄全知的排除（[@thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy]），并确立相容精化塔中的边界分离持久性与稳定观察线索的逆极限定律（[@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit]）。

紧接着，一个更深层的问题便浮出水面：**当观察者在某个视域 $H$ 内部运用概念进行命名与否定（“是”与“非”、“有”与“无”）时，任何一次命名是否都必然在视域内部留下不可命名的余量？当观察者的视域 $H$ 发生扩张，或者当细粒度的正反概念通过粗粒度的语言投射出去时，“否定”本身会发生怎样的变形？** 这正是[第二章](ch02-relations-as-entities.md)即将探讨的《老子》道名边界与《庄子·齐物论》视角逻辑。
:::
