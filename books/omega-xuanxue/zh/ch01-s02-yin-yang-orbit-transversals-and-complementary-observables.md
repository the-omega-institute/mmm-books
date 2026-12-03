# 1.2 一阴一阳之谓道：对合轨道分解、商横截选代表与互补可观测量

《周易·系辞上传》第五章提出中国哲学史上最著名的本体与动力学界定：“一阴一阳之谓道，继之者善也，成之者性也。”韩康伯、孔颖达以及北宋张载、程颐对此作出了深远阐发：程颐在《易传》与《遗书》中强调，“道”既不是孤立静止的“阴”，也不是孤立静止的“阳”，而是令万象在阴阳两极之间往复交感、不滞于一隅的**对合转换关系与生成法则**（“所以一阴一阳者，道也”）；张载《正蒙·太和》亦言：“两不立则一不可见，一不可见则两之用息。”

在上一节（第 1.1 节）中，我们证明了纯粹单点补集公理将原初极性载体刚性地锁定为二元布尔集合 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$。然而，真实世界与易学象数体系（如四象、八卦、六十四卦乃至一般物理与概念状态空间 $X$）包含远远不止两个状态。在这类多态空间 $X$ 上，“一阴一阳之谓道”如何体现为严格的代数结构？具体而言：

1. **对合轨道分解与商横截选代表**：当非空状态空间 $X$ 装备一个无不动点对合否定算子 $N = (\mathrm{neg}, \mathrm{involutive}, \mathrm{no\_fixed\_point})$ 时，$X$ 被无重叠地分解为若干二元阴阳轨道 $\{x, \mathrm{neg}(x)\}$。一个子集 $S \subseteq X$ 在何种充要条件下能够从每一条二元阴阳轨道中“选阳舍阴”，从而把全空间分解为互不相交的正反两半 $X = S \sqcup \mathrm{neg}''(S)$？布尔值读数 $r : X \to \mathrm{Bool}$ 又如何与轨道横截一一对应？
2. **互补可观测量的 $\mathbb{Z}_2$-分次代数与商空间下沉**：在 $(X, J)$ 上，极性翻转可观测量（奇扇区）与对合不变可观测量（偶扇区）为何绝对互斥？它们在逻辑等价（$\leftrightarrow$）与异或（$\oplus$）复合下遵循怎样的奇偶乘法表？当观测者通过满射读数 $c : X \to Y$ 进行粗粒化观测时，底层阴阳对合在何种条件下能无损下沉为观测坐标空间 $Y$ 上的无不动点对合？

本节结合 `OrbitOrientation`、`BooleanInvolutionObservables` 与 `InvolutionDescent` 三个形式化模块，对上述问题给出完整的机器验证解答。

---

## 1.2.1 轨道定向、布尔翻转读数与对合下沉的形式化定义

为了在任意装备对合否定 $N : \mathrm{InvolutiveNegation}\,X$ 的状态空间上同时处理命题型判词（$X \to \mathrm{Prop}$）与可计算布尔读数（$X \to \mathrm{Bool}$），并刻画跨层观测投影，我们先建立以下形式化定义。

::: {#def-xuan-ch01-s02-orbit-orientation-and-involution-descent .definition title="布尔翻转读数、真值支撑集、横截指示读数与概念投影下沉"}
设 $X$ 为状态空间，$N : \mathrm{InvolutiveNegation}\,X$ 为捆绑了二阶对合律与无不动点律的对合否定结构（其底层映射记为 $N.\mathrm{neg} : X \to X$，子集像记为 $\mathrm{imageSet}(N, S) = N.\mathrm{neg}''(S)$），我们在 Lean 4 中定义以下四组概念：

1. **布尔读数的真值支撑集与极性翻转读数（`trueSupport` 与 `NegatingReadout`）**：对任意布尔值读数 $r : X \to \mathrm{Bool}$，其**真值支撑集**（阳极支撑集）定义为
   $$
   \mathrm{trueSupport}(r) := \{x \in X \mid r(x) = \mathrm{true}\};
   $$
   称 $r$ 为关于 $N$ 的**布尔极性翻转读数**（`NegatingReadout N r`），若对一切 $x \in X$ 恒有
   $$
   r\bigl(N.\mathrm{neg}(x)\bigr) = \,!r(x).
   $$
2. **轨道横截诱导的经典布尔指示读数（`transversalReadout`）**：给定任意子集 $S \subseteq X$，借由经典排中律可判定性构造其布尔特征读数 $\mathrm{transversalReadout}(S) : X \to \mathrm{Bool}$，使得 $x \in S$ 时取值为 $\mathrm{true}$，$x \notin S$ 时取值为 $\mathrm{false}$。
3. **翻转与不变命题的等价与异或复合（`iffObservable` 与 `xorObservable`）**：对任意变换 $J : X \to X$ 与命题型可观测量 $P, Q : X \to \mathrm{Prop}$，定义它们的点态逻辑等价复合为 $(\mathrm{iffObservable}\,P\,Q)(x) := (P(x) \leftrightarrow Q(x))$，点态异或复合为 $(\mathrm{xorObservable}\,P\,Q)(x) := \mathrm{Xor}(P(x), Q(x))$。
4. **概念读数上的对合下沉（`Concept` 与 `InvolutionDescent`）**：设 $c : X \to Y$ 为从底层状态空间 $X$ 到观测坐标空间 $Y$ 的概念读数映射（`Concept X Y`），$T : X \to X$ 为底层变换，$\bar{T} : Y \to Y$ 为坐标层变换。若合成方程 $\bar{T} \circ c = c \circ T$ 成立，则称 $T$ 沿读数 $c$ **下沉（或共轭因子化）**为 $\bar{T}$。
:::

定义 `[@def-xuan-ch01-s02-orbit-orientation-and-involution-descent]` 搭建了“选代表子集 $S \subseteq X$”与“二元极性读数 $r : X \to \mathrm{Bool}$”之间的精确桥梁：为系统中每一条二元阴阳轨道 $\{x, N.\mathrm{neg}(x)\}$ 定向（指认哪一端为阳、哪一端为阴），在集合论上就是选取一个轨道横截 $S$，在观测论上就是构造一个满足 $r(N.\mathrm{neg}(x)) = !r(x)$ 的布尔翻转读数。

---

## 1.2.2 阴阳无交并分解定理与布尔翻转读数的横截表示

在第一章总论定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` 中，我们证明了轨道横截满足原像—补集方程 $J^{-1}(S) = S^c$。当变换来自对合否定 $N : \mathrm{InvolutiveNegation}\,X$ 时，原像与正向像完全重合（$N.\mathrm{neg}^{-1}(S) = N.\mathrm{neg}''(S)$），由此导出一系列关于全空间无交并分解与布尔读数二分律的核心定理。

::: {#thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation .theorem lean="D5/S3/ConceptDynamics/Negation/OrbitOrientation.orbitTransversal_iff_disjoint_union D5/S3/ConceptDynamics/Negation/OrbitOrientation.negatingReadout_iff_trueSupport_transversal D5/S3/ConceptDynamics/Negation/OrbitOrientation.transversalReadout_negating D5/S3/ConceptDynamics/Negation/OrbitOrientation.boolean_orbit_exactly_one" title="阴阳轨道横截的无交并分解、布尔翻转读数双向表征与轨道二分排中定理"}
设 $X$ 为状态空间，$N : \mathrm{InvolutiveNegation}\,X$ 为对合否定结构。在形式化模块 `OrbitOrientation` 中，以下四条定理严格成立：

1. **轨道横截的全空间无交并分解充要判据（`orbitTransversal_iff_disjoint_union`）**：子集 $S \subseteq X$ 构成 $N.\mathrm{neg}$ 的轨道横截，当且仅当 $S$ 与其对合像 $\mathrm{imageSet}(N, S) = N.\mathrm{neg}''(S)$ 互不相交且共同覆盖整个状态空间 $X$：
   $$
   \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;S \;\Longleftrightarrow\; \bigl(\mathrm{Disjoint}\;S\;\mathrm{imageSet}(N, S) \;\wedge\; S \cup \mathrm{imageSet}(N, S) = X\bigr).
   $$
2. **布尔翻转读数与真值支撑集横截的充要等价律（`negatingReadout_iff_trueSupport_transversal`）**：布尔读数 $r : X \to \mathrm{Bool}$ 是关于 $N$ 的极性翻转读数，当且仅当其真值支撑集 $\mathrm{trueSupport}(r)$ 是 $N.\mathrm{neg}$ 的轨道横截：
   $$
   \mathrm{NegatingReadout}\;N\;r \;\Longleftrightarrow\; \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;\bigl(\mathrm{trueSupport}(r)\bigr).
   $$
3. **横截指示读数的极性翻转保证（`transversalReadout_negating`）**：反之，若子集 $S \subseteq X$ 是 $N.\mathrm{neg}$ 的轨道横截，则由 $S$ 诱导的布尔指示读数 $\mathrm{transversalReadout}(S)$ 必为关于 $N$ 的极性翻转读数：
   $$
   \mathrm{OrbitTransversal}\;N.\mathrm{neg}\;S \;\Longrightarrow\; \mathrm{NegatingReadout}\;N\;\bigl(\mathrm{transversalReadout}(S)\bigr).
   $$
4. **任意布尔读数在单条阴阳轨道上的严格二分排中律（`boolean_orbit_exactly_one`）**：对**任意**布尔读数 $r : X \to \mathrm{Bool}$（无需预先假定 $r$ 具有整体对称性）及任意状态 $x \in X$，其对合伙伴 $N.\mathrm{neg}(x)$ 处的读数必满足且仅满足“与原读数相同”或“与原读数相反”二者之一：
   $$
   \forall x \in X, \qquad \Bigl(r\bigl(N.\mathrm{neg}(x)\bigr) = r(x) \;\wedge\; r\bigl(N.\mathrm{neg}(x)\bigr) \neq \,!r(x)\Bigr) \;\vee\; \Bigl(r\bigl(N.\mathrm{neg}(x)\bigr) = \,!r(x) \;\wedge\; r\bigl(N.\mathrm{neg}(x)\bigr) \neq r(x)\Bigr).
   $$
:::

::: proof
第 (1) 款在 `orbitTransversal_iff_disjoint_union` 中：利用对合性证明 $x \in \mathrm{imageSet}(N, S) \leftrightarrow N.\mathrm{neg}(x) \in S$；若 $S$ 为轨道横截，则 $N.\mathrm{neg}(x) \in S \leftrightarrow x \notin S$，故 $S$ 与 $\mathrm{imageSet}(N, S)$ 恰好互为全集补集，自然互不相交且并集为全空间 $\mathrm{ Set.univ} = X$；反之亦然。第 (2) 款在 `negatingReadout_iff_trueSupport_transversal` 中将布尔等式 $r(N.\mathrm{neg}(x)) = !r(x)$ 逐点转化为真值条件 $r(N.\mathrm{neg}(x)) = \mathrm{true} \leftrightarrow r(x) \neq \mathrm{true}$，此即 $N.\mathrm{neg}(x) \in \mathrm{trueSupport}(r) \leftrightarrow x \notin \mathrm{trueSupport}(r)$。第 (3) 款在 `transversalReadout_negating` 中将 $\mathrm{trueSupport}(\mathrm{transversalReadout}(S)) = S$ 代入第 (2) 款即得。第 (4) 款在 `boolean_orbit_exactly_one` 中对二元布尔值 $r(x)$ 与 $r(N.\mathrm{neg}(x))$ 作四重真值表穷举（`cases r x <;> cases r (N.neg x)`），在每种情形下验证相等分支与取反分支恰有一真一假。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]` 把“一阴一阳之谓道”的集合论几何图像刻画得淋漓尽致：

- 第 (1) 款证明，任何一种合法的“分阴分阳”方案（轨道横截 $S$），都会将宇宙不重不漏地劈成互为镜像的两半：$S$（阳半区）与 $N.\mathrm{neg}''(S)$（阴半区），满足 $S \cap N.\mathrm{neg}''(S) = \varnothing$ 且 $S \cup N.\mathrm{neg}''(S) = X$；
- 第 (2)、(3) 款证明，商空间 $X / \{x \sim N.\mathrm{neg}(x)\}$ 上的所有截面选择器（轨道横截 $S$）与所有奇宇称布尔可观测量（`NegatingReadout`）之间存在完美的一一对应；
- 第 (4) 款进一步指出，哪怕是一个局部任意给定的二元读数 $r : X \to \mathrm{Bool}$，在限制到任何一条具体的二元轨道 $\{x, N.\mathrm{neg}(x)\}$ 上时，也必然要么在该轨道上守恒（$r(N.\mathrm{neg}(x)) = r(x)$），要么在该轨道上翻转（$r(N.\mathrm{neg}(x)) = !r(x)$），绝无第三种模糊态。

::: {.viz src="taiji-transversal" preset="cube" height="500"}
八卦上的对合 $x \mapsto x \oplus 111$。四条虚线对角线是四条轨道：坤—乾、震—巽、坎—离、艮—兑。判词“初爻为阳”的真值集（震、兑、离、乾）用青色环标出，其余四卦为品红环。$J$ 作用之后每个小圆点都落在相反颜色的环下：青色半区与品红半区不交，并起来是全部八卦，读数在每条轨道上都翻转。
:::

---

## 1.2.3 互补可观测量的 $\mathbb{Z}_2$-奇偶乘法表与粗粒化对合下沉

当我们在同一个对合空间 $(X, J)$ 上同时考察多个极性翻转可观测量（奇可观测量，`PropFlip`）与对合不变可观测量（偶可观测量，`PropInvariant`）时，它们在逻辑连接词下构成怎样的代数结构？当我们通过粗粒化读数 $c : X \to Y$ 观察系统时，底层的阴阳对合又在何时能传递到宏观读数空间 $Y$？

::: {#thm-xuan-ch01-s02-complementary-observable-algebra-and-descent .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.not_flip_and_invariant D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.iff_invariant_of_flips D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_flip_of_flip_invariant D5/S3/ConceptDynamics/ObservationTopology/InvolutionDescent.involutive_descends D5/S3/ConceptDynamics/ObservationTopology/InvolutionDescent.descended_fixedPointFree_iff" title="翻转与不变可观测量互斥律、奇偶复合乘法表与满射读数对合下沉定理"}
在形式化模块 `BooleanInvolutionObservables` 与 `InvolutionDescent` 中，以下五条定理严格成立：

1. **非空空间上极性翻转与对合不变的绝对互斥律（`not_flip_and_invariant`）**：在任意非空状态空间 $[Nonempty\;X]$ 上，没有任何命题型可观测量 $P : X \to \mathrm{Prop}$ 能够关于同一变换 $J : X \to X$ 同时既翻转极性又保持不变：
   $$
   \neg\bigl(\mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropInvariant}\,J\,P\bigr).
   $$
2. **双极性翻转可观测量的逻辑等价不变律（`iff_invariant_of_flips`）**：若 $P, Q : X \to \mathrm{Prop}$ 均为关于 $J$ 的极性翻转可观测量（奇 $\times$ 奇 $\to$ 偶），则它们的点态逻辑等价复合 $\mathrm{iffObservable}\,P\,Q$ 必为关于 $J$ 的不变可观测量：
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropFlip}\,J\,Q \;\Longrightarrow\; \mathrm{PropInvariant}\,J\,\bigl(\mathrm{iffObservable}\,P\,Q\bigr).
   $$
3. **翻转可观测量与不变可观测量的异或翻转律（`xor_flip_of_flip_invariant`）**：若 $P$ 为关于 $J$ 的极性翻转可观测量，而 $Q$ 为关于 $J$ 的不变可观测量（奇 $\times$ 偶 $\to$ 奇），则它们的点态异或复合 $\mathrm{xorObservable}\,P\,Q$ 必仍为关于 $J$ 的极性翻转可观测量：
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropInvariant}\,J\,Q \;\Longrightarrow\; \mathrm{PropFlip}\,J\,\bigl(\mathrm{xorObservable}\,P\,Q\bigr).
   $$
4. **满射读数下对合性质的保持下沉律（`involutive_descends`）**：设概念读数 $c : X \to Y$ 为满射（$\mathrm{Function.Surjective}\;c$），底层变换 $T : X \to X$ 为对合（$T(T(x)) = x$），且坐标变换 $\bar{T} : Y \to Y$ 满足共轭因子化方程 $\bar{T} \circ c = c \circ T$，则下沉变换 $\bar{T}$ 在坐标空间 $Y$ 上也必为二阶对合：
   $$
   \forall y \in Y, \qquad \bar{T}\bigl(\bar{T}(y)\bigr) = y.
   $$
5. **下沉变换无不动点的读数可分辨充要判据（`descended_fixedPointFree_iff`）**：在上述满射因子化 $\bar{T} \circ c = c \circ T$ 下，宏观坐标变换 $\bar{T} : Y \to Y$ 无不动点，当且仅当读数 $c$ 能够严格分辨每一个底层状态 $x$ 与其对合变换态 $T(x)$：
   $$
   \bigl(\forall y \in Y,\; \bar{T}(y) \neq y\bigr) \;\Longleftrightarrow\; \bigl(\forall x \in X,\; c(T(x)) \neq c(x)\bigr).
   $$
:::

::: proof
第 (1) 款在 `not_flip_and_invariant` 中：由 $[Nonempty\;X]$ 取一点 $x_0 \in X$；若 $P$ 同时满足 $\mathrm{PropFlip}\,J\,P$ 与 $\mathrm{PropInvariant}\,J\,P$，则在 $x_0$ 处传递连接 $P(x_0) \leftrightarrow P(J(x_0)) \leftrightarrow \neg P(x_0)$，导出命题与其自身否定等价的逻辑矛盾 `not_iff_self`。第 (2) 款在 `iff_invariant_of_flips` 中展开 $(\mathrm{iffObservable}\,P\,Q)(J(x)) = (P(J(x)) \leftrightarrow Q(J(x)))$，代入翻转假设化为 $(\neg P(x) \leftrightarrow \neg Q(x))$，由 `not_iff_not` 还原为 $(P(x) \leftrightarrow Q(x))$。第 (3) 款在 `xor_flip_of_flip_invariant` 中将 $(\mathrm{xorObservable}\,P\,Q)(J(x))$ 化为 $\mathrm{Xor}(\neg P(x), Q(x))$，利用异或单侧取反重言式证明其等价于 $\neg\mathrm{Xor}(P(x), Q(x))$。第 (4) 款在 `involutive_descends` 中：对任意 $y \in Y$，由满射性取 $x \in X$ 使 $c(x) = y$，连续两次应用因子化得 $\bar{T}(\bar{T}(c(x))) = \bar{T}(c(T(x))) = c(T(T(x))) = c(x) = y$。第 (5) 款在 `descended_fixedPointFree_iff` 中：利用满射 $y = c(x)$ 与因子化等式 $\bar{T}(c(x)) = c(T(x))$，条件 $\forall y,\, \bar{T}(y) \neq y$ 直接等价于 $\forall x,\, c(T(x)) \neq c(x)$。完整证明由 Lean 内核检查。
:::

把第一章定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]`（第 (3) 款）与本节定理 `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]` 的第 (1)–(3) 款合并，我们便得到了布尔对合可观测量的完整 **$\mathbb{Z}_2$-奇偶分次规则**：

- **奇扇区（$\mathrm{PropFlip}$，记作奇度 $1 \in \mathbb{Z}_2$）**与**偶扇区（$\mathrm{PropInvariant}$，记作偶度 $0 \in \mathbb{Z}_2$）**严格无交（第 (1) 款）；
- 在异或运算 $\oplus$ 下，奇度相加遵循模 $2$ 加法：$\text{奇}(1) \oplus \text{奇}(1) = \text{偶}(0)$（`xor_invariant_of_flips`），$\text{奇}(1) \oplus \text{偶}(0) = \text{奇}(1)$（`xor_flip_of_flip_invariant`）；
- 第 (4)、(5) 款则指出：如果一个粗粒化概念读数 $c : X \to Y$ 把某条阴阳轨道上的两个对立状态 $x$ 与 $T(x)$ 混淆为同一个读数（$c(T(x)) = c(x)$，即“阴阳不辨”），那么宏观层面的下沉变换 $\bar{T}$ 就会在该读数上退化出静止不动点 $\bar{T}(y) = y$；反之，唯有处处分辨阴阳配对（$c(T(x)) \neq c(x)$）的读数，才能将底层无不动点的阴阳对合完整继承到宏观概念空间！

::: {.viz src="taiji-transversal" preset="blur" height="500"}
偶差读数 $c_2(x) = (x_1 \oplus x_2,\, x_2 \oplus x_3)$。左边八卦按轨道排成四列，每列上下两卦互为错卦；右边是四象 $\mathbb{F}_2^2$。每卦连到它的读数：每对错卦连到同一个点，读数分不出对立面，于是下沉后的 $\bar{T}$ 是恒等映射，右边四个点都是不动点（虚线圈）。在完整实验里把读数换成 $c_1(x) = (x_1, x_2)$，每对错卦就连到两个不同的点，$\bar{T}$ 没有不动点。
:::

---

## 1.2.4 三画八卦 $\mathbb{F}_2^3$ 上的四轨道横截、奇偶乘法与读数下沉手工算例

下面我们在三画八卦状态空间 $X = \mathbb{F}_2^3$（共 $8$ 卦）上，对上述两条核心定理进行逐项显式算术核验。

::: {#ex-xuan-ch01-s02-eight-trigram-orbits-and-parity-grading .example title="三画八卦 F₂³ 的 4 条阴阳轨道、2⁴ = 16 种横截定向、奇偶复合与粗粒化下沉核验（NUM）"}
设状态空间为三画八卦 $X = \mathbb{F}_2^3 = \{x_1 x_2 x_3 \mid x_i \in \{0,1\}\}$，阴阳对合否定算子为三爻全变（错卦）$N.\mathrm{neg}(x_1 x_2 x_3) := (x_1\oplus 1)(x_2\oplus 1)(x_3\oplus 1) = x \oplus 111$。

1. **四条二元阴阳轨道分解与 $2^4 = 16$ 种轨道横截**：
   全空间 $8$ 卦在 $N.\mathrm{neg}$ 下无不动点地分解为 $m = 4$ 条互不相交的二元阴阳轨道：
   $$
   \mathcal{O}_1 = \{000\,\text{(坤)},\; 111\,\text{(乾)}\},\quad \mathcal{O}_2 = \{100\,\text{(震)},\; 011\,\text{(巽)}\},\quad \mathcal{O}_3 = \{010\,\text{(坎)},\; 101\,\text{(离)}\},\quad \mathcal{O}_4 = \{001\,\text{(艮)},\; 110\,\text{(兑)}\}.
   $$
   根据定理 `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]`（第 (1)–(3) 款），任一轨道横截 $S \subseteq \mathbb{F}_2^3$ 必须从 $\mathcal{O}_1, \mathcal{O}_2, \mathcal{O}_3, \mathcal{O}_4$ 中各选恰好一卦为阳（$|S| = 4$），其余四卦构成阴半区 $N.\mathrm{neg}''(S) = S^c$（满足 $S \sqcup S^c = \mathbb{F}_2^3$），故共有 $2^4 = 16$ 种轨道横截（对应 $16$ 个布尔极性翻转读数）。其中最经典的两类易学横截为：
   - **按初爻分阴阳** $S_{\text{初爻}} = \{x \mid x_1 = 1\} = \{100\,\text{(震)}, 110\,\text{(兑)}, 101\,\text{(离)}, 111\,\text{(乾)}\}$；
   - **按奇偶爻数（说卦传“阳卦多阴，阴卦多阳”之汉明权重奇偶）分阴阳** $S_{\text{权重奇}} = \{x \mid x_1 \oplus x_2 \oplus x_3 = 1\} = \{100\,\text{(震)}, 010\,\text{(坎)}, 001\,\text{(艮)}, 111\,\text{(乾)}\}$（恰为乾与震坎艮三男四阳卦！其对合补集 $S_{\text{权重奇}}^c = \{000\,\text{(坤)}, 011\,\text{(巽)}, 101\,\text{(离)}, 110\,\text{(兑)}\}$ 恰为坤与巽离兑三女四阴卦！）。

2. **奇偶可观测量复合乘法表的逐态核验**：
   取奇可观测量 $P(x) := (x_1 = 1)$（初爻为阳，翻转）、奇可观测量 $R(x) := (x_3 = 1)$（上爻为阳，翻转），以及偶可观测量 $Q_{\mathrm{inv}}(x) := (x_1 \oplus x_2 = 1)$（初二爻异性，不变）。按定理 `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`（第 (2)、(3) 款）：
   - 奇 $\leftrightarrow$ 奇复合：$I(x) := (P(x) \leftrightarrow R(x)) \equiv (x_1 = x_3)$（初上两爻同性）。对任意卦 $x$，对合后 $(x_1\oplus 1 = x_3\oplus 1) \leftrightarrow (x_1 = x_3)$，在全部 $4$ 条轨道上恒定不变（偶可观测量 ✓）；
   - 奇 $\oplus$ 偶复合：$F(x) := P(x) \oplus Q_{\mathrm{inv}}(x) = x_1 \oplus (x_1 \oplus x_2) = x_2$（恰还原为中爻 $x_2 = 1$！）。在对合 $x \mapsto x \oplus 111$ 下，$x_2 \mapsto x_2 \oplus 1$，在全部 $4$ 条轨道上严格翻转极性（奇可观测量 ✓）。

| 阴阳轨道 $\{x,\, x\oplus 111\}$ | 奇量 $P(x)=x_1$ | 奇量 $R(x)=x_3$ | 偶量 $Q_{\mathrm{inv}}(x)=x_1\oplus x_2$ | 奇$\leftrightarrow$奇：$I(x)=(x_1=x_3)$ | 奇$\oplus$偶：$F(x)=P\oplus Q_{\mathrm{inv}}=x_2$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$\mathcal{O}_1$: $000 \leftrightarrow 111$** | $0 \leftrightarrow 1$（翻） | $0 \leftrightarrow 1$（翻） | $0 \leftrightarrow 0$（不变） | $\mathbf{1 \leftrightarrow 1}$（不变 ✓） | $\mathbf{0 \leftrightarrow 1}$（翻转 ✓） |
| **$\mathcal{O}_2$: $100 \leftrightarrow 011$** | $1 \leftrightarrow 0$（翻） | $0 \leftrightarrow 1$（翻） | $1 \leftrightarrow 1$（不变） | $\mathbf{0 \leftrightarrow 0}$（不变 ✓） | $\mathbf{0 \leftrightarrow 1}$（翻转 ✓） |
| **$\mathcal{O}_3$: $010 \leftrightarrow 101$** | $0 \leftrightarrow 1$（翻） | $0 \leftrightarrow 1$（翻） | $1 \leftrightarrow 1$（不变） | $\mathbf{1 \leftrightarrow 1}$（不变 ✓） | $\mathbf{1 \leftrightarrow 0}$（翻转 ✓） |
| **$\mathcal{O}_4$: $001 \leftrightarrow 110$** | $0 \leftrightarrow 1$（翻） | $1 \leftrightarrow 0$（翻） | $0 \leftrightarrow 0$（不变） | $\mathbf{0 \leftrightarrow 0}$（不变 ✓） | $\mathbf{0 \leftrightarrow 1}$（翻转 ✓） |

3. **满射概念读数上的对合下沉与无不动点检验**：
   考察两个从八卦 $X = \mathbb{F}_2^3$ 到四象坐标 $Y = \mathbb{F}_2^2$ 的满射投影读数：
   - **保极性投影** $c_1(x_1, x_2, x_3) := (x_1, x_2)$（读取下二爻）：因 $c_1(x \oplus 111) = (x_1\oplus 1, x_2\oplus 1) \neq (x_1, x_2)$ 处处分辨对合伙伴，故下沉变换 $\bar{T}_1(y_1, y_2) = (y_1\oplus 1, y_2\oplus 1)$ 在 $\mathbb{F}_2^2$ 上既是二阶对合又**无不动点**；
   - **偶差投影** $c_2(x_1, x_2, x_3) := (x_1\oplus x_2,\, x_2\oplus x_3)$（仅读取相邻爻异同）：因对一切 $x$ 有 $c_2(x \oplus 111) = c_2(x)$（无法分辨任何一对错卦），下沉变换被迫退化为恒等映射 $\bar{T}_2(y) = y$，所有 $4$ 个坐标点皆沦为不动点！这精确印证了定理 `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`（第 (4)、(5) 款）。
:::

::: {.viz src="taiji-transversal" preset="sons" height="500"}
判词换成 $x_1 \oplus x_2 \oplus x_3 = 1$，即阳爻个数为奇数。青色环是乾与震、坎、艮，品红环是坤与巽、离、兑；每条轨道上恰有一个青色环，所以真值集是轨道横截，$J$ 作用之后每个小圆点都落在相反颜色的环下。交换三爻的位置不改变这个划分。
:::

::: {#rem-xuan-ch01-s02-yiyin-yiyang-and-z2-graded-observables .remark title="易学哲学评注：《说卦传》乾坤父母三男三女横截与“一阴一阳之谓道”"}
算例 `[@ex-xuan-ch01-s02-eight-trigram-orbits-and-parity-grading]` 揭示了一个令人拍案叫绝的古典象数事实：《周易·说卦传》第十章将八卦划分为**乾父、震长男、坎中男、艮少男**（四阳卦）与**坤母、巽长女、离中女、兑少女**（四阴卦）。在三位二进制表示中，乾（$111$，权重 $3$）与三男（震 $100$、坎 $010$、艮 $001$，权重皆为 $1$）恰好是全部**奇数个阳爻**的集合 $S_{\text{权重奇}} = \{x \in \mathbb{F}_2^3 \mid x_1 \oplus x_2 \oplus x_3 = 1\}$；而坤（$000$，权重 $0$）与三女（巽 $011$、离 $101$、兑 $110$，权重皆为 $2$）恰好是全部**偶数个阳爻**的集合 $S_{\text{权重奇}}^c$！由于三爻全变算子 $x \mapsto x \oplus 111$ 每次改变 $3$ 个爻（奇数个位），它必然反转汉明权重的奇偶性：$(x_1\oplus 1)\oplus(x_2\oplus 1)\oplus(x_3\oplus 1) = (x_1\oplus x_2\oplus x_3) \oplus 1$。因此，《说卦传》的“乾坤父母与三男三女”分类法，在严格代数意义上正是八卦对合空间 $(\mathbb{F}_2^3, \oplus 111)$ 上的**奇偶轨道横截**。对坐标置换群 $S_3$ 全对称的轨道横截共有 $4$ 个：轨道 $\{000, 111\}$ 任取一卦，其余三条轨道统一取权重 $1$ 或统一取权重 $2$。奇偶横截及其补集是其中仅有的两个由 $\mathbb{F}_2$-线性泛函 $x_1 \oplus x_2 \oplus x_3$ 切出的横截；另外两个按多数爻划分（权重至多 $1$ 对至少 $2$），不是仿射子空间。
:::
