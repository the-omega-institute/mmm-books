# 第五章 记忆、遗忘与经验时间：最早未来见证、钟表时间与精化深度的分离

在[第四章](ch04-spinor-spacetime-and-self-folding.md)中，我们围绕第一人称感受质与第三人称公共读出，确立了现象附随性、公共因果活跃性与读出粗化的形式边界。然而，一个观察者不仅在单一时间截面上感知世界，更在时间之流中通过**记忆（Memory）**与**遗忘（Forgetting）**维持并重塑自身的历时同一性。由此引出了认识论与比较哲学中一组极为深邃的追问：**为什么我们需要记忆？记忆在动力学与预测结构中的本质是什么？外部滴答作响的钟表时间（Clock Time），为什么不等于观察者内在体验到的经验时间与认知精化深度（Refinement Depth）？而当主体主动或被动地遗忘某些区分时，其信息熵与后续概念精化能力又会遵循怎样的严格法则？**

在西方哲学史上，约翰·洛克（John Locke）在《人类理解论》（第二卷第二十七章）中将个人同一性锚定于意识与记忆的延展；埃德蒙德·胡塞尔（Edmund Husserl）在《内在时间意识现象学》中揭示了每一个活生生的当下都由“滞留”（Retention，对刚逝去者的保持）、“原印象”（Urimpression）与“前摄”（Protention，对即将到来者的预期）共同织就；亨利·柏格森（Henri Bergson）则力辨机械均匀的“钟表时间”与不可分割、饱含记忆厚度的“绵延”（durée）。而在东方传统中，《庄子·大宗师》借颜回之口提出了著名的“坐忘”工夫——“堕肢体，黜聪明，离形去知，同于大通，此谓坐忘”：通过主动悬置琐碎的感官执着与概念分别，实现心智负担的卸载与精神自由。

::: {.film src="memory-for-the-future"}
讲解视频：三态过程 $0 \mapsto 0$、$1 \mapsto 2$、$2 \mapsto 2$ 在读出 $q = (A, A, B)$ 下没有任何宏观规则能预测下一步读出；状态 $0$ 与 $1$ 的未来读出在第 $1$ 步首次分歧，恰好一步记忆就能分开它们；只有一次可见闪光的四态循环说明钟表步数决定不了精化深度；从分布 $(\frac{1}{4}, \frac{1}{4}, \frac{1}{2})$ 出发，把状态 $1$ 并入 $0$ 的遗忘使熵从 $\frac{3}{2}\ln 2$ 降到 $\ln 2$，降幅 $\frac{1}{2}\ln 2$ 恰为被遗忘过去的条件熵（[@thm-phil-ch05-memory-witness-and-clock-depth-separation]，[@thm-phil-ch05-deterministic-forgetting-and-entropy-step]）。把这一遗忘读作庄子“坐忘”是诠释，不是定理。
:::

本章将证明：在形式概念动力学中，**记忆绝不是面向过去的怀旧装饰，而是分离两个当前表象相同、未来走向却截然不同的状态的“最早未来见证”（Earliest Future Witness）**；外部钟表步数与观察者的内在精化深度严格分离；而在确定性遗忘映射下，精细状态的条件熵与被抹除的纤维不确定性共同服从精确的香农熵一步分解律，且任何已被彻底遗忘的区分都无法在不引入新观测的前提下凭空恢复。

---

## 5.1 为何过去只为未来而存：最早未来见证与三态宏观马尔可夫崩塌

在日常直觉里，记忆似乎只是一本朝向过去的档案册：我们记住昨天的事，仅仅因为它们曾经发生。然而，从观察者面对世界进行预测与行动的动力学视角来看，如果两个具有不同历史来源的内部状态 $x, y \in X$ 在当前以及未来的每一步演化中都给出完全相同的可观测读出，那么区分这两段历史对观察者的未来生存与判断便毫无作用。

反之，什么时候观察者**必须**动用内部记忆？恰恰是在当前宏观读出完全相同（$q(x) = q(y)$，即胡塞尔所说的当前“原印象”无法区分），但沿着确定性演化算子 $F : X \to X$ 走下去，在未来的某一步 $k \ge 1$ 处两者的可观测读出突然分道扬镳（$q(F^k(x)) \ne q(F^k(y))$）的时候！胡塞尔现象学中“滞留”（记忆）之所以必然与“前摄”（未来预期）锁在一起，是因为记忆在数学上正是**最早未来分岔见证（Earliest Future Witness）**的精确度量：

$$
\begin{aligned}
q_0(x) = q_0(y) \;\land\; \exists m \ge 1,\; q_m(x) \ne q_m(y) \implies k^*(x, y) &:= \min\bigl\{k \in \mathbb{N} \;\big|\; q(F^k(x)) \ne q(F^k(y))\bigr\}, \\
\forall j < k^*(x, y),\quad q(F^j(x)) = q(F^j(y)) \quad &\text{且}\quad q\bigl(F^{k^*(x,y)}(x)\bigr) \ne q\bigl(F^{k^*(x,y)}(y)\bigr).
\end{aligned}
$$

如果一个观察者拒绝保留这层内部记忆，坚持只用当前的粗粒度宏观读出 $q(x) \in B$ 来直接预测下一步的宏观读出 $q(F(x)) \in B$（即试图构造无记忆的宏观闭合动力学 $\bar{F} : B \to B$ 使得 $\bar{F} \circ q = q \circ F$），会发生什么？定理 [`deterministic_three_state_process_has_no_macro_factorization`](lean:D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization) 证明：哪怕在仅含 $3$ 个底层状态、演化完全确定性的极简系统中，同一根当前宏观纤维内的两个状态也可以走向不同的未来纤维，从而彻底摧毁无记忆的宏观确定性分解！

::: {#def-phil-ch05-earliest-future-witness-and-refinement-depth .definition title="最早未来见证、钟表步数与观测精化深度"}
设 $X$ 为状态空间，$F : X \to X$ 为确定性一步演化算子，$q : X \to B$ 为当前观测读出映射。

1. **未来读出轨迹与最早未来见证（Earliest Future Witness）**：状态 $x \in X$ 在演化步 $k \in \mathbb{N}$ 处的未来读出定义为 $q_k(x) := q(F^k(x))$。对当前同纤维但未来可分的两个状态 $x, y \in X$（即 $q_0(x) = q_0(y)$ 且存在 $m \ge 1$ 使 $q_m(x) \ne q_m(y)$），称使 $q_k(x) \ne q_k(y)$ 成立的最小正整数 $k^* = \min\{k \in \mathbb{N} \mid q_k(x) \ne q_k(y)\}$ 为分离 $(x, y)$ 的**最早未来见证深度**。
2. **宏观无记忆分解（Macro Factorization）**：称演化结构 $(X, F, q)$ 具有无记忆宏观确定性分解，若存在宏观转移映射 $\bar{F} : B \to B$ 使得对一切 $x \in X$ 恒有 $q(F(x)) = \bar{F}(q(x))$（即[第三章](ch03-substrate-free-self-reference.md)中相对于目标 $q$ 的零进位精确下降）。
3. **外部钟表时间与预测完备化深度（Clock Time vs. Completion Depth）**：设 $t \in \mathbb{N}$ 为外部钟表走过的步数，即算子 $F$ 被迭代的次数。在有限状态空间上，对每一对未来读出终将分岔的状态选定一个分岔时刻，取其在全部状态对上的最大值，记为**预测完备化深度** $\operatorname{completionDepth}(F, q)$：两状态的读出词只要在这一深度之内一致，其全部未来读出便一致。它是系统 $(X, F, q)$ 自身的属性，与钟表已经走过多少步无关。
:::

---

## 5.2 钟表时间与精化深度的分离：柏格森“绵延”的形式化证明

柏格森在《时间与自由意志》中提出过一个影响深远的哲学命题：物理学家笔下的钟表时间 $t$ 只是把时间空间化为均匀排列的刻度，而意识所体验到的真实“绵延”（durée）则是质的不断生成与记忆层次的实质深化。一段在钟表上同样持续十秒钟的经历，在毫无新意的机械重复中可能只在意识里留下一瞬的空白，而在惊心动魄的顿悟或高密度认知探索中却能展开深邃的层次。

在形式概念动力学中，这一洞见不再只是文学化的直觉，而是由定理 [`clock_time_does_not_determine_refinement_depth`](lean:D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth) 严格确立的数学事实：**外部钟表时间 $t$ 不能唯一决定观察者的内在精化深度！** 具体而言，一个单态系统可以让钟表走任意多步，其预测完备化深度却恒为 $0$；而一个四态延迟循环（只有第四个状态在读出上可见）的完备化深度至少为 $2$。钟表步数相同，读出所需的前瞻深度却可以截然不同。外部钟表记录的只是算子迭代的次数，而经验时间的厚度则取决于最早未来见证不断将潜伏余量转化为显式概念区分的精化深度。

::: {#thm-phil-ch05-memory-witness-and-clock-depth-separation .theorem lean="D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization" title="记忆即最早未来见证、钟表时间与精化深度分离及三态宏观分解不可能性定理"}
在观察者记忆动力学与预测证书模型中，以下三项基本定理成立：

1. **记忆深度等价于最早未来见证定理**（[`memory_is_earliest_future_witness`](lean:D5/S3/ObserverMemory/PredictionCertificates/EarliestFutureWitness.memory_is_earliest_future_witness)）：对任意两条在当前读出下不可分辨但在有限未来可区分的轨迹，观察者为在预测中分离它们所需的最小内部记忆证书深度，精确等于两者未来读出首次发生分岔的**最早未来见证**时刻 $k^*$（在该时刻 $k^*$ 处两轨迹读出相异，且对一切 $j < k^*$ 读出恒相等）。
2. **外部钟表时间不决定预测完备化深度定理**（[`clock_time_does_not_determine_refinement_depth`](lean:D5/S3/ObserverMemory/PredictionCertificates/ClockTimeVersusRefinementDepth.clock_time_does_not_determine_refinement_depth)）：（i）存在单态系统 $(\tau, q)$，对一切钟表步数 $n$ 都有 $\tau^n(\star) = \star$，而其完备化深度为 $0$；（ii）存在四态延迟系统 $(\tau, q)$，其状态 $\mathtt{zero}$ 一步推进到 $\mathtt{one}$，而其完备化深度至少为 $2$。
3. **三态确定性过程无宏观分解定理**（[`deterministic_three_state_process_has_no_macro_factorization`](lean:D5/S3/ObserverMemory/FiniteCountermodels/MinimalMacroFactorizationCounterexample.deterministic_three_state_process_has_no_macro_factorization)）：在三元状态集 $\operatorname{Fin} 3 = \{0, 1, 2\}$ 上，存在完全确定性的演化映射 $F$ 与二值宏观读出 $q$，使得不存在任何无记忆宏观转移函数 $\bar{F}$ 满足对所有 $x \in \operatorname{Fin} 3$ 均有 $q(F(x)) = \bar{F}(q(x))$。
:::

::: proof
第 1 项利用自然数良序性（`Nat.find`）：当存在未来时刻 $m$ 分离两轨迹读出时，最小分离时刻 $k^*$ 唯一存在，在 $k^*$ 处给出分离见证 $q_{k^*}(x) \ne q_{k^*}(y)$，且由极小性保证一切严格早于 $k^*$ 的前缀步 $j < k^*$ 均满足 $q_j(x) = q_j(y)$，故长度为 $k^*$ 的前瞻／滞留证书恰为最小充分记忆见证。

第 2 项通过显式构造两个有限系统：单态系统中不存在可分岔的状态对，完备化深度为 $0$，无论钟表走多少步都不改变；四态循环 $\mathtt{zero} \to \mathtt{one} \to \mathtt{two} \to \mathtt{reveal} \to \mathtt{zero}$ 中只有 $\mathtt{reveal}$ 的读出与众不同，于是状态 $\mathtt{zero}$ 与 $\mathtt{one}$ 的读出直到第 $2$ 步之后才分岔，完备化深度至少为 $2$。

第 3 项在 $\operatorname{Fin} 3 = \{0, 1, 2\}$ 上取确定性转移 $0 \mapsto 0,\; 1 \mapsto 2,\; 2 \mapsto 2$ 及将 $\{0, 1\}$ 并入同一宏观标签而将 $2$ 映为另一标签的读出 $q$：由于 $q(0) = q(1)$，若存在 $\bar{F}$ 满足 $\bar{F}(q(x)) = q(F(x))$，则必有 $q(0) = q(F(0)) = \bar{F}(q(0)) = \bar{F}(q(1)) = q(F(1)) = q(2)$，与 $q(0) \ne q(2)$ 矛盾。完整证明由 Lean 内核检查。
:::

---

## 5.3 确定性遗忘的香农熵一步法则、完备化熵极小与庄子“坐忘”

如果记忆是为了应对未来分岔而保留内部区分，那么**遗忘（Forgetting）**在形式上又是什么？

当观察者执行一次确定性粗化或遗忘映射 $f : X \to Y$，把若干精细状态合并为同一个粗状态 $y = f(x)$ 时，系统经历了不可逆的概念合并。在信息论层面，定理 [`pushforward_entropy_lt_iff_not_injective_on_support`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyEquality.pushforward_entropy_lt_iff_not_injective_on_support) 指出：确定性遗忘使香农熵严格下降，当且仅当它在支撑集上合并了两个具有正概率的状态；定理 [`deterministic_entropy_step`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step) 则对确定性演化的每一步给出**香农熵一步链式分解恒等式**：一步前后的熵差 $H(X_t) - H(X_{t+1})$ 精确等于由新状态反推旧状态的条件熵 $H(X_t \mid X_{t+1})$（即各像点纤维内部剩余不确定性的加权和）。进一步，定理 [`completion_conditional_entropy_le_of_factorization`](lean:D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization) 证明：若一个完备化读出是另一个完备化经满射因子粗化而得，则在给定观测下，它的剩余条件熵不超过后者；而定理 [`forgotten_distinction_precludes_refinement`](lean:D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement) 则从概念动力学角度指出：**一旦某项区分被所有可用读出通道遗忘（抹平在同一根纤维内），任何仅建立在遗忘后读出之上的后续加工或讨论都永远无法重建该区分。**

这一组定理为我们理解《庄子·大宗师》的“坐忘”与人类认知的取舍提供了极富启发性的双面视角：

| 认知操作与哲学传统 | 形式映射与熵变特征 | 正面功能（认知减负与坐忘超脱） | 反面代价（不可逆精化屏障） |
| :--- | :--- | :--- | :--- |
| **精细滞留（Locke / Husserl）** | 保持细粒度记忆读出 $q_{\mathrm{fine}}$，$H(X \mid Y_{\mathrm{fine}}) = 0$ | 完整保留最早未来见证，实现零进位精准前摄预测 | 观察者必须承担全部精细状态的存储与香农熵负载 $H(X)$ |
| **非单射确定性遗忘** | 粗化映射 $Y = f(X)$，熵降 $\Delta H = H(X) - H(Y) = H(X \mid Y) > 0$ | 卸载纤维内部噪声与琐碎分别，将主体的认知熵负载压缩至 $H(Y)$ | 任何依赖被抹除区分的目标概念均失去精确下降通道 |
| **庄子“坐忘”（《大宗师》）** | 主动将与大通目标无关的功利名利切分并入同一等价核 | “离形去知”：消解人为强加的焦虑分岔，使内部条件熵负载归零 | 主动放弃世俗机心算计的局部预测区分（`forgotten_distinction_precludes_refinement`） |

::: {#thm-phil-ch05-deterministic-forgetting-and-entropy-step .theorem lean="D5/S3/Entropy/Forgetting/DeterministicEntropyEquality.pushforward_entropy_lt_iff_not_injective_on_support D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement" title="确定性遗忘香农熵一步分解、完备化条件熵单调性与遗忘阻断后续精化定理"}
在有限概率分布的香农熵遗忘代数与概念精化动力学中，以下三项定理成立：

1. **确定性遗忘的熵降判据与一步分解定理**（[`pushforward_entropy_lt_iff_not_injective_on_support`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyEquality.pushforward_entropy_lt_iff_not_injective_on_support) 与 [`deterministic_entropy_step`](lean:D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step)）：
   - (i) 设 $X, Y$ 为有限类型，$p$ 为 $X$ 上的概率分布，$f : X \to Y$ 为任意确定性映射。则推出分布的熵严格下降 $H(f_* p) < H(p)$，当且仅当 $f$ 在支撑集 $\{x \mid p(x) \ne 0\}$ 上不是单射。
   - (ii) 设 $Y$ 为有限类型，$F : Y \to Y$ 为确定性更新，$p_t$ 为初始分布沿 $F$ 演化 $t$ 步后的分布。则对一切 $t \in \mathbb{N}$：$H(p_t) - H(p_{t+1})$ 等于转移联合分布的条件熵 $H(X_t \mid X_{t+1}) \ge 0$；并且熵差为 $0$ 当且仅当 $F$ 在 $p_t$ 的支撑集上是单射。
2. **完备化粗化的条件熵单调性定理**（[`completion_conditional_entropy_le_of_factorization`](lean:D5/S3/Entropy/Forgetting/CompletionEntropyMinimality.completion_conditional_entropy_le_of_factorization)）：设 $Y, O, W, Z$ 为有限类型（$O, W, Z$ 非空），$p$ 为 $Y$ 上的概率分布，$o : Y \to O$ 为观测，$c' : Y \to W$ 与 $c : Y \to Z$ 为两个完备化读出，且存在满射 $\varphi : W \to Z$ 使 $c = \varphi \circ c'$。则在给定观测下，较粗完备化的条件熵不超过较细完备化：$H(c \mid o) \le H(c' \mid o)$。
3. **被遗忘区分阻断后续概念精化定理**（[`forgotten_distinction_precludes_refinement`](lean:D5/S3/ConceptDynamics/Discussion/ForgottenDistinctionPrecludesRefinement.forgotten_distinction_precludes_refinement)）：若两个底层状态 $x \ne y$ 之间的区分已被当前读出映射 $q$ 遗忘（即 $q(x) = q(y)$），则任何完全经由 $q$ 分解的后续概念更新、推理或讨论算子都无法将 $x$ 与 $y$ 重新分离，因而永远无法精化任何在 $x$ 与 $y$ 上取不同值的目标概念。
:::

::: proof
第 1 项 (i) 由链式法则 $H(p) = H(f_* p) + H(X \mid f(X))$ 与“条件熵为零当且仅当每根正概率纤维内只有一个正概率点”得出；(ii) 是同一分解在确定性更新一步上的特例。链式法则的联合分布形式 $H(p_{YX}) = H(p_Y) + H(X \mid Y)$ 是冻结声明 [`entropy_chain_rule`](lean:D5/S3/Entropy/ConditionalEntropy.entropy_chain_rule)；把 $p$ 嵌入联合律 $p_{YX}(y, x) = p(x)\,[f(x) = y]$ 后，联合熵仍等于 $H(p)$，第一坐标边缘恰为 $f_* p$，即得上式（`手工推导`）。具体地，按确定性映射 $f : X \to Y$ 的纤维 $f^{-1}(y)$ 对香农熵求和式 $-\sum_{x \in X} p(x)\ln p(x)$ 进行分组重排：在每个粗状态概率 $p_Y(y) = \sum_{x \in f^{-1}(y)} p(x) > 0$ 的纤维上，利用对数恒等式 $\ln p(x) = \ln p_Y(y) + \ln(p(x)/p_Y(y))$ 将总和拆分为粗分布熵 $H(Y) = -\sum_y p_Y(y)\ln p_Y(y)$ 与各纤维内部条件熵加权和 $H(X \mid Y) = -\sum_y p_Y(y)\sum_{x \in f^{-1}(y)} \frac{p(x)}{p_Y(y)}\ln\frac{p(x)}{p_Y(y)} \ge 0$。

第 2 项利用香农熵在确定性后处理下不增：在每根观测纤维 $o^{-1}(a)$ 内，$c$ 的条件分布正是 $c'$ 的条件分布经 $\varphi$ 的推出，故其熵不超过后者；对观测纤维加权求和即得 $H(c \mid o) \le H(c' \mid o)$。

第 3 项由函数复合的核包含性质直接给出：若后续概念读出 $q'$ 满足 $q' = h \circ q$，则由 $q(x) = q(y)$ 必有 $q'(x) = h(q(x)) = h(q(y)) = q'(y)$；若目标概念 $T$ 满足 $T(x) \ne T(y)$，则 $\ker(q') \not\subseteq \ker(T)$，故 $q'$ 绝不可能精化 $T$。完整证明由 Lean 内核检查。
:::

---

## 5.4 三态记忆与遗忘熵降手算算例及哲学评注

下面我们在同一个三态确定性系统上，对[@thm-phil-ch05-memory-witness-and-clock-depth-separation]与[@thm-phil-ch05-deterministic-forgetting-and-entropy-step]执行完整的手算核验。

::: {#ex-phil-ch05-three-state-memory-and-forgetting-entropy .example title="三态确定性过程 0↦0, 1↦2, 2↦2 的最早未来见证与 ln 2 遗忘熵降手算审计"}
考虑三元状态空间 $X = \{0, 1, 2\}$，确定性一步演化算子 $F : X \to X$ 定义为

$$
F(0) = 0, \qquad F(1) = 2, \qquad F(2) = 2,
$$

当前二值宏观读出 $q : X \to \{A, B\}$ 定义为 $q(0) = q(1) = A$，$q(2) = B$。

1. **无记忆宏观分解的崩溃与最早未来见证 $k^* = 1$**：
   - 在当前时刻 $k = 0$，状态 $0$ 与状态 $1$ 具有完全相同的读出 $q_0(0) = q_0(1) = A$（处于同一根当前概念纤维 $q^{-1}(A) = \{0, 1\}$ 中）。
   - 推进一步到 $k = 1$：$q_1(0) = q(F(0)) = q(0) = A$，而 $q_1(1) = q(F(1)) = q(2) = B \ne A$！
   - 这首先证明不存在任何宏观函数 $\bar{F} : \{A, B\} \to \{A, B\}$ 满足 $\bar{F}(q(x)) = q(F(x))$，因为 $\bar{F}(A)$ 无法同时等于 $A$（在 $x=0$ 处）和 $B$（在 $x=1$ 处）（验证[@thm-phil-ch05-memory-witness-and-clock-depth-separation]第 3 项）。其次，分离状态 $0$ 与状态 $1$ 的**最早未来见证**恰好在 $k^* = 1$ 处出现（第 1 项）：只要观察者保留一步滞留／前瞻记忆 $(q_0, q_1)$，状态 $0 \mapsto (A, A)$、状态 $1 \mapsto (A, B)$、状态 $2 \mapsto (B, B)$ 便被完全切开。
2. **钟表时间与精化深度的分离**：
   - 若系统从初态 $0$（或 $2$）出发演化 $t = 100$ 个外部钟表步，轨迹恒停留在不动点 $0$（或 $2$），新切开的纤维数为 $0$（精化深度为 $0$）；而从跨纤维叠加或对比集 $\{0, 1\}$ 出发仅走 $t = 1$ 步，读出序列即把 $\{0, 1\}$ 精化拆分为 $\{0\}$ 与 $\{1\}$（精化深度 $+1$），这是与[@thm-phil-ch05-memory-witness-and-clock-depth-separation]第 2 项同一机制的手算示意（该项的 Lean 见证是单态系统与四态延迟循环）。
3. **遗忘映射合并 $\{0, 1\} \mapsto A$ 的 $\ln 2$ 香农熵降核算**：
   - 设 $X = \{0, 1, 2\}$ 上给定初始概率分布 $p(0) = \frac{1}{4},\; p(1) = \frac{1}{4},\; p(2) = \frac{1}{2}$。则精细分布的香农熵为
     $$
     H(X) = -\frac{1}{4}\ln\frac{1}{4} - \frac{1}{4}\ln\frac{1}{4} - \frac{1}{2}\ln\frac{1}{2} = \frac{1}{2}\ln 4 + \frac{1}{2}\ln 2 = \frac{3}{2}\ln 2.
     $$
   - 当观察者执行遗忘映射 $q : X \to \{A, B\}$ 将 $\{0, 1\}$ 合并为 $A$（故 $p_Y(A) = \frac{1}{4} + \frac{1}{4} = \frac{1}{2}$，$p_Y(B) = \frac{1}{2}$）时，粗分布的香农熵变为
     $$
     H(Y) = -\frac{1}{2}\ln\frac{1}{2} - \frac{1}{2}\ln\frac{1}{2} = \ln 2.
     $$
   - 纤维 $q^{-1}(A) = \{0, 1\}$ 内部的条件分布为 $(\frac{1}{2}, \frac{1}{2})$（条件熵为 $\ln 2$），纤维 $q^{-1}(B) = \{2\}$ 为单点（条件熵为 $0$），故加权条件熵为 $H(X \mid Y) = p_Y(A)\ln 2 + p_Y(B)\cdot 0 = \frac{1}{2}\ln 2$。总熵精确满足 $H(X) - H(Y) = \frac{3}{2}\ln 2 - \ln 2 = \frac{1}{2}\ln 2 = H(X \mid Y)$；而在仅分布在 $\{0, 1\}$ 上的均匀态 $p'(0)=p'(1)=\frac{1}{2}$ 下，将 $\{0,1\}$ 合并为单点 $A$ 则直接使香农熵从 $\ln 2$ 降至 $0$（净降 $\Delta H = \ln 2$），同时彻底阻断了对未来一拍是停在 $A$ 还是跳向 $B$ 的精化预测（对照[@thm-phil-ch05-deterministic-forgetting-and-entropy-step]第 1 (i) 项与第 3 项：$q$ 在支撑集上合并了两个正概率状态，故熵严格下降；链式分解的具体数值为 `NUM` 手算）。
   - 下表汇总了三态过程在当前读出、未来一步读出、两步滞留记忆与遗忘条件熵上的完整审计账本：

   | 底层状态 $x \in X$ | 一步转移 $F(x)$ | 当前宏观读出 $q_0(x)$ | 未来一步读出 $q_1(x) = q(F(x))$ | 滞留记忆对 $(q_0(x), q_1(x))$ | 初始分布 $p(x)$ | 纤维内条件概率 $p(x \mid q(x))$ | 纤维内条件熵贡献 |
   | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
   | $0$ | $0$ | $A$ | $A$ | $(A, A)$ | $1/4$ | $p(0 \mid A) = 1/2$ | $\frac{1}{2}\ln 2$（在纤维 $A$ 内） |
   | $1$ | $2$ | $A$ | $B$（$k^*=1$ 分岔！） | $(A, B)$ | $1/4$ | $p(1 \mid A) = 1/2$ | $\frac{1}{2}\ln 2$（在纤维 $A$ 内） |
   | $2$ | $2$ | $B$ | $B$ | $(B, B)$ | $1/2$ | $p(2 \mid B) = 1$ | $0$（单点纤维 $B$） |

   - 表中清晰可见：纤维 $q^{-1}(A) = \{0, 1\}$ 内部的 $\ln 2$ 条件熵恰恰对应于“下一步是留在 $A$ 还是跳向 $B$”的预测分岔信息；保留这一比特记忆即可实现零误差前摄预测，而遗忘它则使系统熵负载下降 $H(X \mid Y) = \frac{1}{2}\ln 2$（在纤维 $A$ 内净降 $\ln 2$），代价是永远丧失在宏观层面上区分 $0$ 与 $1$ 的精化能力。
:::

::: {#rem-phil-ch05-locke-husserl-bergson-and-zuowang .remark title="思想史坐标与证据边界：洛克同一性、胡塞尔时间意识、柏格森绵延与庄子坐忘"}
本章的两组定理为东西方关于记忆、遗忘与时间体验的四大经典学说建立了统一的数学坐标系：

1. **洛克个人同一性与胡塞尔“滞留—前摄”耦合**：洛克在 *An Essay Concerning Human Understanding*（1690/1694, II.xxvii.9–10）中主张，自我同一性随着意识与记忆所能触及的范围而延展；胡塞尔在 *Vorlesungen zur Phänomenologie des inneren Zeitbewußtseins*（1928）中则指出，没有对刚过去之物的“滞留”与对将至之物的“前摄”，单纯的瞬时点无法构成一条可理解的旋律。[@thm-phil-ch05-memory-witness-and-clock-depth-separation] 的 `memory_is_earliest_future_witness` 揭示了这两者的共同动力学根基：主体之所以必须把过去的差异保留为内部记忆，正是因为当前瞬时截面 $q_0$ 存在着不可马尔可夫分解的同纤维异未来状态（`deterministic_three_state_process_has_no_macro_factorization`）；记忆的实质宽度，就是为了守护未来预测相干性所需跨越的最早未来见证深度 $k^*$。
2. **柏格森“绵延”（durée）与钟表时间的严格分离**：柏格森在 *Essai sur les données immédiates de la conscience*（1889）中批判把经验时间等同于空间化钟表计数的还原论。定理 `clock_time_does_not_determine_refinement_depth` 在形式上证明了外部钟表步数 $t$ 与内在观测精化深度的解耦：没有新的概念纤维被切开时，外部钟表走过再多步也不会增加认知精化深度。
3. **庄子“坐忘”的信息论诠释与证据边界**：在《庄子·大宗师》中，颜回从“忘仁义”“忘礼乐”直至“坐忘”。对照[@thm-phil-ch05-deterministic-forgetting-and-entropy-step]，我们必须保持高度的认识论诚实：`pushforward_entropy_lt_iff_not_injective_on_support`、`deterministic_entropy_step` 与 `forgotten_distinction_precludes_refinement` 严格证明的是：确定性映射下熵严格下降当且仅当在支撑集上合并了正概率状态，确定性更新一步的熵降等于条件熵 $H(X_t \mid X_{t+1})$，以及已被抹除的区分无法由遗忘后的读出恢复。将这一数学机制用来阐释“坐忘”，旨在说明**遗忘是一把双刃剑**：当被抹除的区分是未来预测所必需的关键见证（如[@ex-phil-ch05-three-state-memory-and-forgetting-entropy]中的 $\{0,1\}$）时，遗忘会造成预测失明；但当被放下的区分只是人为强加、徒增精神内耗的冗余标签时，主动粗化恰恰通过消去冗余条件熵 $H(X \mid Y)$ 实现了心智的澄明与减负。
:::

在本章接下来的两个专题分节中，我们将沿上述两条主线展开深入的形式化推演与手算审计：在[5.1 洛克人格同一性、胡塞尔内时间滞留链与最早未来见证](ch05-s01-locke-husserl-memory-chains-and-retention-windows.md)中，我们证明分岔记忆非恒等与有限滞留窗口的泛极小充分性定理（[@thm-oph-ch05-s01-branching-memory-and-window-sufficiency]），并确立最早未来见证判据、有限历史一步永久稳定与延迟脉冲预测的 $m+2$ 态记忆容量下界（[@thm-oph-ch05-s01-earliest-witness-stability-and-pulse-gap]）；在[5.2 庄子坐忘、遗忘不可逆商投影与精化深度同钟表时间的分离](ch05-s02-zhuangzi-zuowang-forgetting-entropy-and-refinement-depth.md)中，我们进一步证明二时纤维遗忘反例判据、记忆—遗忘—追忆证书链与钟表—精化深度分离定理（[@thm-oph-ch05-s02-two-time-forgetting-and-clock-depth-separation]），以及有限态稳定深度、下一步条件预测熵归零判据与“坐忘”极小预测记忆的香农熵下界定理（[@thm-oph-ch05-s02-stable-depth-and-predictive-entropy-bound]）。

至此，我们已经从个体观察者的概念切分、道名边界、辩证自指、第一人称感受质一路走到了历时记忆与经验时间。在全书压轴的[第六章](ch06-causal-jet-triad-and-horizon.md)中，我们将迈出最后、也是最辽阔的一步：当多个拥有各自视角、记忆与偏好的观察者相遇在同一个社会与跨文化世界中时，从儒家的“恕道”、墨家的“兼爱”到康德的普遍法则与跨传统经典诠释，普遍的道德与元哲学客观性究竟如何从**角色置换的不变轨道**中涌现出来？
