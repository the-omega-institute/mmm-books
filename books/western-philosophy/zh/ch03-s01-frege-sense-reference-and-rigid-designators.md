# 3.1 弗雷格涵义与指称、克里普克严格指示词与跨世界追踪

在[第三章](ch03-language-reference-and-interpretation.md)的导论中，我们看到弗雷格（Gottlob Frege）在《论涵义与指称》（*Über Sinn und Bedeutung*, 1892）中通过“晨星就是暮星”（Hesperus is Phosphorus）这一天文学命题，将语言表达式的**指称**（*Bedeutung*，即外延指向的对象）与**涵义**（*Sinn*，即对象借以呈现的认知方式或信息视角）严格区分开来。这一区分奠定了现代分析语言哲学的基石，但也立即引发了一场横跨整个二十世纪的指称论争：

1. **弗雷格涵义与多元同一性判据**：若“涵义”被形式化为从底层状态载体 $X$ 到概念读出空间 $C$ 的投影映射 $q : X \to C$，那么不同的呈现方式（涵义 $q_1, q_2$）何时诱导出彼此冲突的同一性判断？当某一语言层将两个在现象上截然不同的状态合并为同一读出时，纯粹在语言符号内部进行的后处理（postprocessing）能否恢复失去的区分？
2. **罗素确定摹状词与局部—整体命名图册（Naming Atlas）**：罗素（Bertrand Russell）在《论指称》（*On Denoting*, 1905）中拒绝将非指称词项或复合摹状词视为直接指称某种柏拉图式的“涵义实体”，而是将“那个满足属性族 $\{q_i\}$ 的唯一对象”还原为存在性（existence）与唯一性（uniqueness）的合取量化。在精化几何中，这等价于追问：由一族局部相容的坐标读出构成的**命名图册**（atlas of compatible readouts），在什么充要条件下能与底层真实对象建立一一对应？
3. **克里普克严格指示词、离散命名边界与历史路径提升**：克里普克（Saul Kripke）在《命名与必然性》（*Naming and Necessity*, 1972）中对弗雷格—罗素的摹状词簇理论发起了反击。他指出，日常专名（如“亚里士多德”或“金星”）并非定性摹状词的缩写，而是**严格指示词**（rigid designators）：即使在某个可能世界或反事实历史中，金星不再作为清晨最后一颗亮星出现，专名“金星”依然刚性地追踪当初在洗礼命名仪式（initial baptism）上被锁定的那同一个体。从拓扑与历史几何的视角看，为什么静态的定性快照选择器无法在连续演化的变形空间上充当全局连续名称？因果—历史传递链又如何通过**连续路径提升**（history path lifting）唯一锁定被追踪的指称对象？
4. **跨语境语义漂移与目标相对双解释**：当专名与理论词汇跨越不同的科学共同体或历史阶段传递时（普特南 Hilary Putnam, 1975；蒯因 W. V. O. Quine, 1960），确定性的翻译后处理如何单调地增加条件语义熵？而在两个互不构成双射的异质概念框架之间，如何通过**目标相对双解释**（target-relative bi-interpretation）无损传递特定哲学或科学问题的可回答性？

本节将上述四条语言哲学脉络铸造为严格的概念动力学定理，并通过有限坐标图册与圆周双覆叠单值性（monodromy）算例予以直观印证。

## 3.1.1 涵义读出、相容命名图册、历史提升与目标双解释的形式定义

我们先给出多元涵义同一性、局部—整体坐标线程、历史同构以及目标相对双解释的形式定义。

::: {.definition #def-wp-ch03-s01-sense-atlas-and-history-lift title="涵义诱导同一性、相容坐标图册、历史路径提升与目标相对双解释"}
设 $X$ 为底层状态或个体载体类型。

1. **涵义读出诱导的同一性理论与语言后处理**：给定概念读出（呈现方式/涵义）$q : X \to C$，其诱导的**概念相对同一关系**为 $(x \sim_q y) :\Longleftrightarrow q(x) = q(y)$。若在状态对 $(x, y) \in X \times X$ 上，语言读出 $\mathrm{language} : X \to L$ 与现象读出 $\mathrm{phenomenon} : X \to P$ 满足 $\mathrm{language}(x) = \mathrm{language}(y)$ 且 $\mathrm{phenomenon}(x) \neq \mathrm{phenomenon}(y)$，则称 $(x, y)$ 为语言相对于现象的**缺失区分对**（missing distinction）；任意函数 $\mathrm{postprocess} : L \to \mathrm{Output}$ 与 $\mathrm{language}$ 的复合 $\mathrm{postprocess} \circ \mathrm{language}$ 称为**纯语言后处理**。
2. **相容命名图册与坐标线程（Compatible Coordinate Threads）**：设 $\{C_n\}_{n \in \mathbb{N}}$ 为一列分层读出空间，$\pi_n : C_{n+1} \to C_n$ 为层间粗化投影。一族读出 $q_n : X \to C_n$ 若满足 $\forall n, x,\ \pi_n(q_{n+1}(x)) = q_n(x)$，则称为**相容命名图册**。图册上的一个**相容坐标线程**（compatible thread）是满足 $\forall n,\ \pi_n(t_{n+1}) = t_n$ 的序列 $t = (t_n)_{n \in \mathbb{N}} \in \prod_{n \in \mathbb{N}} C_n$；典范图册映射 $\Phi : X \to \mathrm{Threads}$ 将每个状态 $x$ 映为其读出线程 $(q_n(x))_{n \in \mathbb{N}}$。
3. **离散命名空间、双覆叠历史提升与历史同构**：

   - 将离散拓扑赋予名称集 $N$，从连通拓扑空间 $X$ 到离散命名空间 $N$ 的映射 $f : X \to N$ 称为**离散命名映射**；
   - 在单位圆周 $S^1 \subset \mathbb{C}$ 的平方覆叠映射 $p : S^1 \to S^1$（$z \mapsto z^2$）下，给定基空间上的连续历史路径 $\gamma : [0,1] \to S^1$ 与覆叠层上的初始命名锚点 $z_0 \in S^1$（满足 $p(z_0) = \gamma(0)$），满足 $\tilde{\gamma}(0) = z_0$ 且 $p \circ \tilde{\gamma} = \gamma$ 的连续路径 $\tilde{\gamma} : [0,1] \to S^1$ 称为 $\gamma$ 的**因果—历史提升轨迹**；
   - 两个历史结构 $\mathcal{H}_1, \mathcal{H}_2$ 之间的**历史同构**（historical isomorphism）是保持事件档案（archive）、当前事件集（current events）与选定事件（selected events）的双射变换，而每个事件自带的底层编码记为 $\mathrm{richCode}$。

4. **翻译损失单调性与目标相对双解释**：

   - 在赋有归一化非负状态质量 $w$ 的有限状态空间 $X$ 上，读出 $q : X \to C$ 对目标 $T : X \to Y$ 的**缺陷对集合**为 $\mathrm{Defect}(q, T) := \{(x, x') \mid q(x) = q(x') \land T(x) \neq T(x')\}$，条件香农熵记为 $H(T \mid q)$；
   - 给定源空间 $X$ 与目标空间 $Y$ 之间的双向翻译映射 $f : X \to Y$ 与 $g : Y \to X$，若对于选定的源端目标问题族 $\mathcal{T}_X$ 中的每个目标 $T : X \to A$，往返变换 $g \circ f$ 均保持 $T$ 不变（即 $T \circ (g \circ f) = T$），且对目标端选定问题族 $\mathcal{T}_Y$ 中的每个 $S : Y \to B$ 均有 $S \circ (f \circ g) = S$，则称 $(f, g)$ 构成相对于 $(\mathcal{T}_X, \mathcal{T}_Y)$ 的**目标相对双解释**。
:::

## 3.1.2 弗雷格多元涵义判据、罗素图册精确性与纯语言后处理极限

下面的定理将弗雷格关于“不同涵义诱导出不同认知同一性”的洞见、纯语言符号推演的分辨极限，以及罗素确定摹状词在命名图册中的存在—唯一性分解统一为三条机器检验定理。

::: {.theorem #thm-wp-ch03-s01-sense-identity-and-atlas-exactness title="多元涵义同一性分歧、纯语言后处理阻碍与局部—整体图册精确性定理" lean="D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction D5/S3/ConceptDynamics/RefinementGeometry/LocalGlobalAtlasExactness.local_global_atlas_exactness"}
关于涵义读出、纯语言后处理与相容命名图册，以下三项结论成立：

1. **多元涵义读出在相异个体上的同一性判断分歧**（`identity_theories_can_disagree_on_distinct_propositions`）：在二元状态载体 $\mathrm{Bool}$ 上，存在两个不同的概念读出（呈现方式）$q_{\mathrm{coarse}}, q_{\mathrm{fine}} : \mathrm{Bool} \to \mathrm{Bool}$，使得对于相异状态对 $(\mathrm{false}, \mathrm{true})$，$q_{\mathrm{coarse}}$ 判定二者相对于该涵义同一（$q_{\mathrm{coarse}}(\mathrm{false}) = q_{\mathrm{coarse}}(\mathrm{true})$），而 $q_{\mathrm{fine}}$ 判定二者相异（$q_{\mathrm{fine}}(\mathrm{false}) \neq q_{\mathrm{fine}}(\mathrm{true})$）。
2. **纯语言后处理无法修复缺失的现象区分**（`language_postprocessing_preserves_missing_distinction`）：若状态对 $x, y \in X$ 构成语言读出 $\mathrm{language}$ 相对于现象 $\mathrm{phenomenon}$ 的缺失区分对（即 $\mathrm{language}(x) = \mathrm{language}(y) \land \mathrm{phenomenon}(x) \neq \mathrm{phenomenon}(y)$），则对**任意**后处理函数 $\mathrm{postprocess} : \mathrm{Language} \to \mathrm{Output}$，必有：

   $$
   (\mathrm{postprocess} \circ \mathrm{language})(x) = (\mathrm{postprocess} \circ \mathrm{language})(y).
   $$

3. **局部—整体命名图册精确性的罗素双条件定理**（`local_global_atlas_exactness`）：对于任意相容读出塔 $\{q_n : X \to C_n\}_{n \in \mathbb{N}}$，典范图册映射 $\Phi : X \to \mathrm{Threads}$ 是双射（即图册坐标与底层对象精确一一对应），当且仅当同时满足以下两条罗素式条件：
   - **唯一性（Joint Separation / 联合分离性）**：具有相同坐标线程的状态必定相等（$\forall x, y \in X,\ \Phi(x) = \Phi(y) \implies x = y$）；
   - **存在性（Thread Realization / 线程可实现性）**：每一个局部相容的坐标线程都至少由一个真实状态实现（$\forall t \in \mathrm{Threads},\ \exists x \in X,\ \Phi(x) = t$）。

   此外，在 $\mathrm{Bool}$ 上的两个具体读出塔分别独立证伪了“存在性蕴含唯一性”与“唯一性蕴含存在性”：这两条条件在逻辑上完全相互独立。
:::

::: {.proof}
第 (1) 款在 $\mathrm{Bool}$ 上取常值读出 $q_{\mathrm{coarse}}(b) = \mathrm{false}$ 与恒等读出 $q_{\mathrm{fine}}(b) = b$，直接核验二者在 $(\mathrm{false}, \mathrm{true})$ 上的等价判断相反。第 (2) 款由函数复合的等式替换 $\mathrm{language}(x) = \mathrm{language}(y) \implies \mathrm{postprocess}(\mathrm{language}(x)) = \mathrm{postprocess}(\mathrm{language}(y))$ 一步得出。第 (3) 款将双射 $\mathrm{Bijective}(\Phi)$ 展开为单射（唯一性）与满射（存在性）的合取，并在 $\mathrm{Bool}$ 上分别用常值单点塔（满射但非单射）与嵌入更大余域的恒等塔（单射但非满射）见证两条件独立。
:::

定理 [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness]（第 (2) 款）揭示了为何单纯的“内部符号定义重排”无法解决指称盲区：一旦基础词汇表将两个相异现象压入同一等价类纤维，任何纯语法或辞典式的再加工都只能在商空间上打转。而第 (3) 款则将罗素 1905 年对确定摹状词 $(\iota x)\,\varphi(x)$ 的分析推广到了无穷分层图册：摹状词簇要想无歧义地充当指称代理，既不能因分辨力不足而发生“多物共线”（违反单射），也不能因局部属性拼贴过度而指向“空无对象”（违反满射，犹如罗素笔下“当今的法国国王”）。

## 3.1.3 克里普克严格指示词、连续变形空间与因果—历史路径提升

为什么克里普克坚持认为专名不是摹状词簇的缩写，而是依靠“初始命名仪式 + 因果历史传递链”运作的严格指示词？设想一个个体在连续的参数空间（如时间流或可能世界连续变形族）中演化。如果我们试图仅凭每个时刻的静态外在定性快照来赋名，或者在存在对称简并的状态空间上选取局部截面，会发生什么？以下三条定理从拓扑与历史几何角度给出了深刻解答。

::: {.theorem #thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity title="连通空间离散命名突变、圆周双覆叠历史提升与历史同构编码分离定理" lean="D5/S3/ConceptDynamics/Topology/ConnectedDiscreteNamingDiscontinuity.connected_discrete_naming_discontinuity D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift D5/S3/ConceptDynamics/Spacetime/HistoricalEquivalence.historical_iso_is_not_code_equality"}
关于连续变形空间上的离散命名、历史轨迹提升与历史同构，以下三项结论成立：

1. **连通空间上离散命名的常值性或边界突变律**（`connected_discrete_naming_discontinuity`）：从连通拓扑空间 $X$ 到离散命名空间 $N$ 的任何连续映射必为常值映射；等价地，若命名映射 $f : X \to N$ 为 $X$ 中的两个不同状态分配了相异的名称（$\exists x, y \in X,\ f(x) \neq f(y)$），则 $f$ 在拓扑上必然是不连续的（在命名边界处存在突变跳跃）。
2. **圆周双覆叠上的唯一因果—历史路径提升与全局快照选择器不可能性**（`circle_double_cover_history_lift`）：在圆周平方覆叠 $p : S^1 \to S^1$（$z \mapsto z^2$）中：
   - **全局连续快照选择器不存在**：不存在连续的全局截面 $s : S^1 \to S^1$ 满足 $p \circ s = \mathrm{id}_{S^1}$（无法仅凭当前基态快照连续、无歧义地指派个体身份）；
   - **给定初始锚点的历史路径唯一提升**：对于任意连续基路径 $\gamma : [0,1] \to S^1$ 及满足 $p(z_0) = \gamma(0)$ 的初始洗礼锚点 $z_0 \in S^1$，存在**唯一**的连续历史提升路径 $\tilde{\gamma} : [0,1] \to S^1$ 满足 $\tilde{\gamma}(0) = z_0$ 且 $p \circ \tilde{\gamma} = \gamma$；
   - **单值性翻转（Monodromy）**：当基路径 $\gamma$ 从 $1 \in S^1$ 出发沿正向绕行完整一圈回到基态 $\gamma(1) = 1$ 时，以 $z_0 = 1$ 为起点的唯一连续历史提升在终点抵达 $\tilde{\gamma}(1) = -1 \neq 1$。
3. **历史结构同构与底层个体编码的分离**（`historical_iso_is_not_code_equality`）：对任意维度参数 $d$，由事件编码 $\mathrm{natCode}(0)$ 与 $\mathrm{natCode}(1)$ 生成的两个单事件历史结构在历史关系上完全同构（该同构精确保持事件档案、当前事件与选定事件），但两者的底层个体编码 $\mathrm{richCode}$ 严格相异。
:::

::: {.proof}
第 (1) 款利用离散空间中单点集皆既开又闭的性质：若 $f$ 连续，则 $f^{-1}(\{f(x)\})$ 为连通空间 $X$ 中的非空既开又闭子集，故必等于全空间 $X$。第 (2) 款由覆叠空间的唯一路径提升性质给出：基路径 $\gamma(t) = e^{2\pi i t}$ 以 $z_0 = 1$ 为起点的唯一连续提升为 $\tilde{\gamma}(t) = e^{\pi i t}$，在 $t = 1$ 处取值 $e^{\pi i} = -1$；若存在全局连续平方根截面 $s$，则 $\gamma$ 的复合 $s \circ \gamma$ 在 $t=0$ 与 $t=1$ 处必须取相同值 $s(1)$，这与唯一提升在终点跳变为 $-s(1)$ 矛盾。第 (3) 款通过在两个单点历史之间构造显式双射并比对 `natCode 0` 与 `natCode 1` 的 `richCode` 字段完成。
:::

定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity]（第 (2) 款与第 (3) 款）为克里普克反对定性摹状词主义提供了极佳的几何模型：在覆叠映射 $p(z) = z^2$ 中，基空间点 $w \in S^1$ 代表个体在当前世界呈现的**全部定性外貌快照**，而覆叠纤维 $p^{-1}(w) = \{+z, -z\}$ 中的两个点则是共享同一外貌快照的两个不同个体（犹如克里普克著名的“孪生地球”或两个定性不可分辨的同卵双生子）。因为不存在连续的全局截面 $s : S^1 \to S^1$，任何试图仅凭当前定性属性簇来锁定指称的规则都必然在某处发生断裂；相反，只要我们在起点 $t = 0$ 通过初始命名仪式锚定了个体 $z_0 = +1$，并沿着连续的因果—历史轨迹 $\gamma$ 追踪其唯一提升 $\tilde{\gamma}$，哪怕系统经历了一整圈演变使两个个体彻底互换了定性位置（单值性翻转 $+1 \mapsto -1$），因果历史链依然能刚性、无歧义地锁定当初被命名的那个对象！

::: {.viz src="naming-loop" preset="monodromy" height="500"}
**外貌绕一圈回来，两个名字换了边。** 覆叠圆周上的点 $z$ 经 $z \mapsto z^2$ 落到基圆上的外貌 $w(t) = e^{2\pi i t}$；$t = 0$ 时把 $+1$ 处的个体叫甲、$-1$ 处的叫乙。页面每走一小步，都在 $w$ 的两个平方根中取离上一点近的那个，于是甲的历史只走了半圈：$t = 1$ 时外貌回到 $1$，甲却在 $-1$、乙在 $+1$。这是定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity] 第 (2) 款的单值性翻转。
:::

## 3.1.4 跨语境翻译的熵增单调律与目标相对双解释

当指称与概念跨越不同的语言共同体或理论范式时，翻译既可能带来信息损耗，也可能在非同构的理论之间保持核心问题的可回答性。

::: {.theorem #thm-wp-ch03-s01-translation-drift-and-biinterpretation title="翻译后处理缺陷与条件熵单调递增律及目标相对双解释定理" lean="D5/S3/ConceptDynamics/Communication/TranslationLossMonotonicity.translation_loss_monotone D5/S3/ConceptDynamics/Transport/TargetRelativeBiinterpretation.target_relative_biinterpretation_transports_answerability"}
关于确定性翻译后处理的信息损耗与跨框架目标双解释，以下两项结论成立：

1. **翻译后处理的缺陷扩张与条件熵单调递增律**（`translation_loss_monotone`）：在赋有归一化非负状态质量分布的有限状态空间上，对任意原始读出 $q : X \to C$、目标 $T : X \to Y$ 以及确定性翻译后处理 $f : C \to C'$：
   - 原读出下的一切缺陷状态对在后处理读出 $f \circ q$ 下悉数保留：$\mathrm{Defect}(q, T) \subseteq \mathrm{Defect}(f \circ q, T)$；
   - 给定读出后关于目标的条件不确定性（条件香农熵）弱单调递增：$H(T \mid q) \le H(T \mid f \circ q)$。
2. **非双射框架间的目标相对双解释传递可回答性**（`target_relative_biinterpretation_transports_answerability`）：设双向翻译 $f : X \to Y$ 与 $g : Y \to X$ 在源端目标集 $\mathcal{T}_X$ 与目标端目标集 $\mathcal{T}_Y$ 上构成目标相对双解释。则：
   - $\mathcal{T}_X$ 中的每个源端目标 $T$ 均可通过正向翻译 $f$ 精确分解（即存在解码映射使 $T$ 成为 $f(x)$ 的函数）；
   - $\mathcal{T}_Y$ 中的每个目标端目标 $S$ 均可通过反向翻译 $g$ 精确分解；
   - 在四状态布尔乘积空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上，存在两个**既非单射也非满射**、且往返复合 $g \circ f \neq \mathrm{id}$、$f \circ g \neq \mathrm{id}$ 的翻译映射，却在双向往返中精确保持第一坐标目标 $\pi_1(b_1, b_2) = b_1$ 的无损可回答性。
:::

::: {.proof}
第 (1) 款中，$q(x) = q(x') \implies f(q(x)) = f(q(x'))$ 直接给出缺陷集包含关系，而纤维合并上的琴生不等式（数据处理不等式）给出条件熵 $H(T \mid q) \le H(T \mid f \circ q)$。第 (2) 款中，由往返不变性 $T = T \circ g \circ f = (T \circ g) \circ f$，直接取解码器 $d := T \circ g$ 即证 $T$ 经由 $f$ 分解；在 $\mathrm{Bool} \times \mathrm{Bool}$ 上取抹除第二坐标的投影 $f(b_1, b_2) = (b_1, \mathrm{false})$ 与 $g(b_1, b_2) = (b_1, \mathrm{false})$，两者均非双射且往返不等于恒等，但第一坐标 $\pi_1$ 在双向往返下完全保持不变。
:::

## 3.1.5 显式有限算例：命名图册双条件独立性与双覆叠路径提升手算

下面我们通过两个完全显式的算例，手算定理 [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness]（第 (3) 款）的罗素双条件独立性与定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity]（第 (2) 款）的圆周双覆叠历史追踪。

::: {.example #ex-wp-ch03-s01-atlas-threads-and-double-cover-lift title="命名图册存在—唯一性独立反例表与圆周双覆叠历史路径提升手算"}
**算例一：二元状态载体 $X = \mathrm{Bool}$ 上命名图册“唯一性”与“存在性”的独立性（对应 `local_global_atlas_exactness`）。**
我们在 $X = \{\mathrm{false}, \mathrm{true}\}$ 上构造两个二层相容读出塔 $(q_0, q_1)$，其中层间投影 $\pi_0 : C_1 \to C_0$ 均为恒等映射（因此相容坐标线程空间 $\mathrm{Threads} \cong C_0$）：

| 图册模型 | 读出余域 $C_n$ | 读出映射 $q_n(x)$ | 相容线程空间 $\mathrm{Threads}$ | 唯一性（$\Phi$ 单射） | 存在性（$\Phi$ 满射） | 罗素摹状词诊断 |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **图册 A（粗化合并塔）** | $\mathrm{Unit} = \{()\}$ | $q_n(\mathrm{false}) = ()$，$q_n(\mathrm{true}) = ()$ | $\{(( ), ( ), \dots)\}$（共 $1$ 条线程） | **违反**（$\mathrm{false}$ 与 $\mathrm{true}$ 共享同一线程） | **满足**（唯一线程被实现） | 摹状词过度宽泛（“存在但不唯一”） |
| **图册 B（空位扩张塔）** | $\mathrm{Fin}\,3 = \{0,1,2\}$ | $q_n(\mathrm{false}) = 0$，$q_n(\mathrm{true}) = 1$ | $\{(0,0,\dots), (1,1,\dots), (2,2,\dots)\}$（共 $3$ 条线程） | **满足**（不同状态具有不同线程） | **违反**（线程 $(2,2,\dots)$ 无对应状态） | 含空摹状词 $t=2$（“唯一但部分不存在”） |
| **图册 C（精确双射塔）** | $\mathrm{Bool} = \{0,1\}$ | $q_n(x) = x$ | $\{(0,0,\dots), (1,1,\dots)\}$（共 $2$ 条线程） | **满足** | **满足** | 精确命名图册（$\Phi$ 为双射） |

**算例二：圆周双覆叠 $p(z) = z^2$ 上的历史追踪与单值性翻转（对应 `circle_double_cover_history_lift`）。**
考虑两个在每个时刻 $t \in [0,1]$ 都处于中心对称位置的同质粒子，其未标记的定性外貌配置由基空间圆周 $S^1$ 上的复数 $w(t) = e^{2\pi i t}$ 编码，而已标记身份的个体位置居住在覆叠圆周 $z \in S^1$ 上，满足投影 $p(z) = z^2 = w$。我们在五个离散采样时刻 $t \in \{0, \tfrac{1}{4}, \tfrac{1}{2}, \tfrac{3}{4}, 1\}$ 上手算基态快照与两条因果—历史提升轨迹 $\tilde{\gamma}_+(t) = e^{\pi i t}$（初始锚点 $z_0 = +1$）和 $\tilde{\gamma}_-(t) = -e^{\pi i t}$（初始锚点 $z_0 = -1$）：

1. **$t = 0$（初始洗礼仪式）**：基态外貌为 $w(0) = e^0 = 1$。纤维 $p^{-1}(1) = \{+1, -1\}$。我们将位于 $+1$ 的个体命名为“晨星甲”（$\tilde{\gamma}_+(0) = +1$），将位于 $-1$ 的个体命名为“暮星乙”（$\tilde{\gamma}_-(0) = -1$）。
2. **$t = \tfrac{1}{4}$**：基态演变为 $w(\tfrac{1}{4}) = e^{i\pi/2} = i$。唯一连续历史提升给出 $\tilde{\gamma}_+(\tfrac{1}{4}) = e^{i\pi/4} = \tfrac{\sqrt{2}}{2}(1 + i)$，$\tilde{\gamma}_-(\tfrac{1}{4}) = -\tfrac{\sqrt{2}}{2}(1 + i)$。
3. **$t = \tfrac{1}{2}$**：基态演变为 $w(\tfrac{1}{2}) = e^{i\pi} = -1$。连续提升给出 $\tilde{\gamma}_+(\tfrac{1}{2}) = i$，$\tilde{\gamma}_-(\tfrac{1}{2}) = -i$。
4. **$t = 1$（绕行一周回到原定性快照）**：基态外貌完全恢复为初始状态 $w(1) = e^{2\pi i} = 1 = w(0)$！然而，沿着连续历史轨迹唯一追踪的结果却是：

   $$
   \tilde{\gamma}_+(1) = e^{\pi i} = -1, \qquad \tilde{\gamma}_-(1) = -e^{\pi i} = +1.
   $$

如果使用任何只看当前定性快照 $w$ 的摹状词选择器 $s : S^1 \to S^1$，由于 $w(1) = w(0) = 1$，它必定在 $t = 1$ 时将处在 $+1$ 位置的“暮星乙”误判为“晨星甲”（$s(w(1)) = s(w(0)) = +1$）。唯有克里普克式的因果—历史路径提升 $\tilde{\gamma}_+$，才能穿过整个演化过程，在 $t = 1$ 时准确指认出已移至 $-1$ 位置的“晨星甲”。

**算例三：四元乘积空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上的非双射目标相对双解释（对应 `target_relative_biinterpretation_transports_answerability`）。**
设源概念框架与目标概念框架的状态空间均为 $X = Y = \mathrm{Bool} \times \mathrm{Bool} = \{(0,0), (0,1), (1,0), (1,1)\}$。定义正向翻译 $f : X \to Y$ 与反向翻译 $g : Y \to X$ 为抹除第二坐标的退化投影：

$$
f(b_1, b_2) = (b_1, 0), \qquad g(b_1, b_2) = (b_1, 0).
$$

我们来逐项检验 $(f, g)$ 的全局性质与目标相对性质：

- **全局非双射且往返非恒等**：对状态 $(1, 1)$，往返复合给出 $(g \circ f)(1, 1) = g(1, 0) = (1, 0) \neq (1, 1)$，故 $g \circ f \neq \mathrm{id}_X$ 且 $f \circ g \neq \mathrm{id}_Y$。两个框架在第二坐标 $b_2$（辅助背景特征）上发生了不可逆的翻译损耗。
- **核心目标 $\pi_1(b_1, b_2) = b_1$ 的无损双解释**：对第一坐标目标 $T = \pi_1$，在全部四个状态 $(b_1, b_2)$ 上均有：

  $$
  (\pi_1 \circ (g \circ f))(b_1, b_2) = \pi_1(b_1, 0) = b_1 = \pi_1(b_1, b_2).
  $$

因此，尽管两个理论框架之间不存在全局同构，但关于核心目标 $T = \pi_1$ 的一切真值判断均可通过解码器 $d_T = \pi_1 \circ g$ 跨越翻译边界无损传递。
:::

::: {.viz src="naming-loop" preset="snapshot" height="500"}
**算例二中只看快照的规则，在 $t = 1$ 认错了人。** 图中把晨星甲、暮星乙简记为甲、乙。快照规则在 $w$ 的两个平方根中取辐角落在 $[0^\circ, 180^\circ)$ 的那个，叫它甲：$t < 1$ 时它恰好跟着历史上的甲；$t = 1$ 时外貌与 $t = 0$ 相同，它仍指 $+1$，而那里现在是乙。覆叠圆周外的色带标出规则对每一点的命名，色带上的刻度是它的跳变处。
:::

这些跳变不是切口选得不好造成的。定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity] 第 (1) 款说，从连通的圆周到离散名字集合的连续映射只能是常值，所以凡是两个名字都用上的快照规则，必定在某处跳变。把切口移到 $180^\circ$，跳变挪了位置，但不会消失。

::: {.viz src="naming-loop" preset="namecut" height="500"}
**切口放在 $180^\circ$：两个名字，两处跳变。** 规则把覆叠圆周右半边的点叫甲、左半边的叫乙，在 $90^\circ$ 与 $270^\circ$ 处跳变。甲沿历史走到 $90^\circ$ 时跨过跳变点，规则从此把乙叫作甲。这是定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity] 第 (1) 款在覆叠圆周上的样子：用上两个名字的命名不可能处处连续。
:::

## 3.1.6 哲学史坐标与形式证据边界评注

::: {.remark #rem-wp-ch03-s01-frege-russell-kripke-quine-boundaries title="弗雷格—罗素摹状词传统与克里普克历史指称论的综合边界"}
本节的八条机器检验定理澄清了语言哲学中长期对立的“摹状词主义”（descriptivism）与“因果—历史严格指称论”（causal-historical rigid designation）各自的精确适用域：

- **摹状词图册的适用域**：定理 [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness]（第 (3) 款）表明，当观察读出塔能够联合分离所有底层状态且无悬空虚构线程时，罗素—卡尔纳普式的定性坐标图册确实足以在同构意义下重构对象。
- **严格指示词与历史提升的不可替代性**：定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity]（第 (2) 款与第 (3) 款）则证明，一旦状态空间存在非平凡的拓扑单值性（如双覆叠对称旋转）或共享相同事件关系结构的历史同构体，纯定性快照便无法提供连续的全局选择器。此时，指称的跨时间与跨情境刚性追踪必须依赖**初始命名锚点 $z_0$ 加上连续历史路径提升 $\tilde{\gamma}$**。
- **跨框架可译性的精确挽救**：面对蒯因的“不可测知指称”与库恩的“不可通约性”，定理 [@thm-wp-ch03-s01-translation-drift-and-biinterpretation]（第 (2) 款）给出了一个极其稳健的中间立场：两个理论框架无需建立全局双射同构（允许在无关自由度上存在翻译损耗 $H(T \mid q) \le H(T \mid f \circ q)$），只要在关切的核心目标问题集 $\mathcal{T}$ 上满足往返不变的目标相对双解释，科学共同体之间的问答可回答性就能无损传递。
:::
