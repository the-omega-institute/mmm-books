# 第三章 语言、指称与解释：命名图谱、诠释循环、定义逃逸与问答语用学

1892 年，弗雷格在《论涵义与指称》（*Über Sinn und Bedeutung*）开篇提出了一个深刻塑造现代语言哲学的问题：同一性陈述 $a = a$ 与 $a = b$ 为何具有截然不同的认知价值？“晨星就是晨星”是一条先验分析的同义反复，而“晨星就是暮星”（Hesperus is Phosphorus）却是一项伟大的天文学发现。弗雷格指出，尽管“晨星”与“暮星”具有相同的**指称**（*Bedeutung*，即金星这颗天体），但它们呈现该指称的方式——即它们的**涵义**（*Sinn*）——却并不相同。

从这一指称与意义的张力出发，二十世纪分析哲学、大陆诠释学与形式语用学沿着四条主线展开了深入探索：

1. **命名图谱、摹状词、历史传递链与翻译容差**：罗素在《论指称》（*On Denoting*, 1905）中将确定摹状词“那个 $F$”（如“有限集 $S$ 之外的最小自然数”）分析为存在性、唯一性与谓词满足的量化合取；克里普克（Saul Kripke）在《命名与必然性》（*Naming and Necessity*, 1972）中论证专名是跨可能世界锁定同一对象的**严格指示词**（rigid designator），并通过因果—历史命名链传递指称；普特南（Hilary Putnam, 1975）则提出“意义不在头脑中”的语义外在论与语言分工。然而，当跨语系翻译或概念演化带入微小语义位移时，蒯因（W. V. O. Quine）在《词与对象》（*Word and Object*, 1960）中揭示了**彻底翻译的不确定性**——局部在 $\varepsilon$-容差内可接受的语义变换，在复合时并不构成封闭的传递群。
2. **彻底解释与诠释学循环的不动点结构**：在大陆哲学传统中，海德格尔与伽达默尔（Hans-Georg Gadamer，《真理与方法》，1960）强调理解始终在部分与整体、文本与读者“前理解”（*Vorverständnis*）或“视域”（*Horizont*）的**诠释学循环**中运行；在分析传统中，戴维森（Donald Davidson, 1973）则探讨“彻底解释”（radical interpretation）如何通过宽容原则（Principle of Charity）同时锁定说话者的信念与句子的真值条件。用形式动力学的语言说，一次自洽的解释是解释算子在给定视域参数下的**不动点**（fixed point）；但这立即引出三个尖锐的哲学追问：不动点何时达成？不同视域参数是否会选出彼此冲突的不动点？内部自洽的不动点与客观现实（actuality）之间是否存在不可忽视的鸿沟？
3. **开放纹理、家族相似、概念拉伸与定义逃逸盲核**：魏斯曼（Friedrich Waismann, 1945）指出经验概念具有永远无法被有限定义穷尽的“开放纹理”（open texture）；维特根斯坦（Ludwig Wittgenstein, 1953）在《哲学研究》中用交叠的“家族相似”（family resemblances）取代本质主义定义；拉卡托斯（Imre Lakatos, 1976）则在《证明与反驳》中展示了数学家与哲学家面对反例（“怪物”）时如何通过补充定义条款来“拉伸概念”或“排斥怪物”。在我们的等价核几何中，每引入一条新定义 $d$，未决缺陷残差便与 $d$ 的等价核取交（`residual_join_law`）；多条交叠定义捕获的残差质量遵循**子模收益递减律**（`capture_weight_submodular`）；而当整个可用语言包对某对目标相异的状态完全失明时，便形成了任何有限或任意子族扩展都无法消解的**盲核阻碍**（`blind_kernel_obstruction`）。
4. **格赖斯会话语用学与问答划分语义**：格赖斯（H. P. Grice, 1975）将合作原则分解为**质量准则**（说真话/诚实报告）与**数量准则**（提供足以回答目标问题的信息量）；格罗内迪克与斯托克霍夫（Groenendijk & Stokhof, 1984）则将问句的语义建模为可能世界空间上的目标划分（partition semantics）。

## 一、 命名系统、诠释语境、定义逃逸与问答通信的形式定义

弗雷格从两个名字怎样指向同一颗星问起。现在把问题倒过来。两个人的手指落在地图上的同一个点，他们约定见面的地方就一定相同吗？

**原典（文献结果，未在本书形式化）**　霍布斯在《利维坦》（1651）第一部[第三章](https://www.gutenberg.org/files/3207/3207-h/3207-h.htm#link2HCH0003)用 *Mentall Discourse* 指思绪相续，即一个念头引出另一个念头，并将它与言辞的相续区别开来。思绪可以漫游，也可以受目的引导。譬如，想到一个结果，回头去找达成它的手段，霍布斯认为人和动物都会这样做。

[第四章](https://www.gutenberg.org/files/3207/3207-h/3207-h.htm#link2H_4_0018)区分了名称的两种用途。我用名称记下推论，日后忘了还可以借此想起来。这样用的名称是私人记忆的标记（*Markes*）。我们共用一些词，凭词的联结和次序把各自所想告诉对方，这些词就充当彼此传意的符号（*Signes*）。到[第五章](https://www.gutenberg.org/files/3207/3207-h/3207-h.htm#link2H_4_0029)，霍布斯把理性界定为一种推算，即通过加减来演算约定通名的后果。这个界定的范围比第三章的思绪相续窄，不能由此推出没有语言就没有思绪。

::: {#ex-wphil-ch03-ferry-map .example title="甲乙的渡口图"}
**教学模型（`MODEL`）**　这段河上只有两处渡口。甲在地图左边的渡口旁画了个黑点，记下自己从哪里过了河。甲记得图的左边是上游，重访时便能认回原处。乙也认得河上的两处渡口，知道黑点代表甲过河的地方。可他收到的局部图裁去了方向标记，除黑点外，只剩一段直河道和左右对称的两个渡口符号。

**手算（`NUM`）**　按图上从左到右的次序，乙可以写下 2 种配法。第一种是“上游、下游”，第二种是“下游、上游”。两种配法都把点留在纸的左边，却把乙带到不同的渡口。甲再说一遍“有点的那个”，两种都说得通。甲说“图的左边是上游”，就只剩 1 种配法，黑点指向上游渡口。若两人约好用箭头表示水流方向，甲在图上添一支向右的箭头也有同样的效果。
:::

再看[《观察者、自指与东西比较哲学》§5.1 的延迟脉冲算例](https://github.com/the-omega-institute/mmm-books/blob/789286597b95e8a3d1d9bc8aafb035cb45d0e49d/books/omega-philosophy/zh/ch05-s01-locke-husserl-memory-chains-and-retention-windows.md?plain=1#L89-L117)。其中两个状态的前两次读出都是零，第三次读出才显出差别。这里，乙把图上的点看多少遍也无济于事。能排除一种配法的是图上左右与河上水流方向的关系。

::: {#prob-wphil-ch03-common-reference .problem title="从私人标记到共同指称"}
假如乙碰巧走对了，甲怎样知道两人对这个点的理解是否一致？换一张朝向不同的图，双方还需共享哪些可以核对的关系，才能发现彼此指的是两处渡口，并纠正误指？
:::

列出可用的名称和候选对象之后，还要问哪一种指派符合双方掌握的线索。下面的六个结构（`MODEL`）从给定的指称指派出发，进而考察解释所用的背景，以及一份报告能让听者回答哪些问题。

::: {#def-wphil-ch03-naming-interpretation-and-escape .definition title="命名图谱、语义容差、诠释不动点、盲核残差与问答报告剖析"}
1. **命名指派图谱与最小漏失洞（First Hole）**：设 $A$ 为名称类型，$B$ 为指称对象类型，$f : A \to B$ 为指称指派映射。其关系图谱诱导名称侧行剖面 $a \mapsto (b \mapsto f(a) = b)$ 与对象侧列剖面 $b \mapsto (a \mapsto f(a) = b)$。对自然数有限子集 $S \in \mathrm{Finset}\, \mathbb{N}$，其**最小漏失洞** $\mathrm{firstHole}(S) \in \mathbb{N}$ 定义为不属于 $S$ 的最小自然数（罗素确定摹状词 $(\iota n \in \mathbb{N})(n \notin S \land \forall m < n,\, m \in S)$ 的算术实现）。
2. **度量命名翻译链与局部语义容差集**：伪度量与测度载体 $X, Y$ 之间的**命名翻译** $\mathrm{Translation}(\mathrm{source}, \mathrm{target}, \varepsilon, \mu)$ 由定义域、名称转换映射 $\mathrm{toFun}$、等距嵌入 $\mathrm{embedding}$、语义误差上界 $\varepsilon \ge 0$ 与资源模函数 $\mu : \mathbb{N} \to \mathbb{N}$ 组成。对于幺半群 $P$ 在句子空间 $S$ 上的偏作用 $\mathrm{act} : P \to S \to \mathrm{Option}\, S$ 及语义映射 $\mathrm{meaning} : S \to M$，基句 $s \in S$ 在阈值 $\varepsilon$ 下的**语义容差集**定义为：

   $$\mathrm{toleranceSet}(\mathrm{act}, \mathrm{meaning}, \varepsilon, s) := \{p \in P \mid \exists s' \in S,\, \mathrm{act}(p, s) = \mathrm{some}(s') \land \mathrm{dist}(\mathrm{meaning}(s'), \mathrm{meaning}(s)) \le \varepsilon\}.$$

3. **诠释语境与相对解释不动点**：**诠释语境** $\mathrm{InterpretationContext}$ 封装了文本（$\mathrm{text}$）、读者准入（$\mathrm{readerAdmission}$）、背景预设（$\mathrm{background}$）、评价目标（$\mathrm{evaluationGoal}$）与解释规则（$\mathrm{interpretationRule}$）五个坐标。给定概念演化序列 $c : \mathbb{N} \to \mathrm{Concept}$ 与解释算子 $\mathrm{interpret}$，若在第 $n$ 步有概念等价 $c(n+1) \approx c(n)$ 且 $\mathrm{interpret}(\mathrm{ctx}, c(n+1)) = \mathrm{interpret}(\mathrm{ctx}, c(n))$，则称其在阶段 $n$ 达成**相对解释不动点**（$\mathrm{IsRelativeInterpretationFixedPoint}$）。
4. **缺陷残差、盲核与语言扩展**：设基线读出为 $q : X \to C$，目标概念为 $T : X \to \mathrm{Target}$。基线**缺陷关系**（$\mathrm{defectRelation}(q, T)$）为基线不可分辨但目标值相异的状态对集合 $\{(x, y) \in X \times X \mid q(x) = q(y) \land T(x) \neq T(y)\}$。给定候选定义包 $\Gamma \subseteq \mathrm{Concept}(X, B)$，其**盲核残差**（$\mathrm{blindResidual}(\Gamma, q, T)$）定义为基线缺陷关系与 $\Gamma$ 全体定义共同等价核的交集：

   $$\mathrm{blindResidual}(\Gamma, q, T) := \mathrm{defectRelation}(q, T) \cap \bigcap_{d \in \Gamma} \{(x,y) \in X \times X \mid d(x) = d(y)\}.$$

5. **捕获权重（Capture Weight）**：边集 $\Omega$ 上的捕获权重 $\nu : \mathrm{CaptureWeight}(\Omega)$ 是取值于广义非负实数 $[0, \infty]$（`ENNReal`）的集函数 $\nu.\mathrm{mass}$，满足对任意 $L, R, W \subseteq \Omega$，若 $W \subseteq L \cap R$ 则 $\nu.\mathrm{mass}(L \cup R) + \nu.\mathrm{mass}(W) \le \nu.\mathrm{mass}(L) + \nu.\mathrm{mass}(R)$。
6. **格赖斯报告剖析与格罗内迪克—斯托克霍夫回答集**：**报告剖析** $\mathrm{ReportProfile}(\mathrm{State}, \mathrm{Message}, \mathrm{Target})$ 包含目标映射 $\mathrm{target}$、真实报告机制 $\mathrm{trueReport}$、实际发送机制 $\mathrm{sentReport}$ 与听者解码器 $\mathrm{decode}$。对问句目标 $T : \mathrm{World} \to \mathrm{Answer}$ 与当前存活可能世界集 $S \subseteq \mathrm{World}$，**候选回答集**为像集 $\mathrm{Ans}(T, S) := T''(S)$；读出 $q : X \to C$ 的**可回答目标集** $\mathrm{AnswerableTargets}(q)$ 为一切可经 $q$ 精确分解的目标映射 $T : X \to Y$ 的集合。
:::

## 二、 命名图谱分离、历史翻译链与诠释学循环不动点定理

下面的定理汇集了形式化证明库中关于指称图谱分离、罗素最小漏失数、翻译链复合、蒯因容差非群性以及诠释学不动点与现实性鸿沟的八项核心定理（`LEAN ✓`）。

::: {#thm-wphil-ch03-naming-translation-and-hermeneutic-fixed-points .theorem lean="D5/S0/Naming/GraphPairingCriterion.graph_pairing_separating_iff D5/S0/Naming/FirstHoleBound.firstHole_le_card_and_eq_iff D5/S0/Naming/TranslationComposition.translation_composition D5/S0/Naming/ToleranceNonGroup.tolerance_non_group D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap" title="命名图谱分离、翻译复合、容差非群性与诠释学循环不动点定理"}
关于命名指称、翻译传递与文本解释不动点，以下八项定理成立：

1. **命名指派图谱的双侧分离充要判据**（`graph_pairing_separating_iff`）：指派映射 $f : A \to B$ 的行剖面能分离一切名称且列剖面能分离一切对象，当且仅当 $f$ 是单射（无同指称异名）且未被命名的对象至多只有一个：

   $$\big(\mathrm{Injective}(a \mapsto (b \mapsto f(a)=b)) \land \mathrm{Injective}(b \mapsto (a \mapsto f(a)=b))\big) \iff \big(\mathrm{Injective}(f) \land (\mathrm{range}(f))^c.\mathrm{Subsingleton}\big).$$

2. **有限支撑最小漏失自然数的上界与紧致判据**（`firstHole_le_card_and_eq_iff`）：对任意有限自然数集 $S \in \mathrm{Finset}\, \mathbb{N}$，其最小漏失数满足 $\mathrm{firstHole}(S) \le |S|$，且等号成立当且仅当 $S$ 恰为前 $|S|$ 个自然数的无间断初始段：

   $$\mathrm{firstHole}(S) \le S.\mathrm{card} \;\land\; \big(\mathrm{firstHole}(S) = S.\mathrm{card} \iff S = \mathrm{Finset.range}(S.\mathrm{card})\big).$$

3. **命名翻译链的复合定理**（`translation_composition`）：若从源命名系统经中间系统到目标系统的两段翻译 $T_1(\varepsilon_1, \mu_1)$ 与 $T_2(\varepsilon_2, \mu_2)$ 满足语义可复合性（$\mathrm{SemanticallyComposable}$），则存在复合翻译 $T(\varepsilon_1 + \varepsilon_2, \mu_2 \circ \mu_1)$，其转换映射与等距嵌入分别为两段映射的复合，语义误差相加且资源模函数顺序复合。
4. **局部语义容差的非群性定理**（`tolerance_non_group`）：对任意幺半群偏作用与非负阈值 $\varepsilon \ge 0$，恒等变换 $1$ 必属于 $\mathrm{toleranceSet}(\mathrm{act}, \mathrm{meaning}, \varepsilon, s)$；但在三元排列群 $S_3 = \mathrm{Equiv.Perm}(\mathrm{Fin}\, 3)$ 作用于三元词序句子 $\mathrm{abc} = [0, 1, 2]$ 的具体模型中，存在两个在基句 $\mathrm{abc}$ 处均具零语义误差（$\varepsilon = 0$）的对换 $p_1, p_2$，其复合 $p_2 \cdot p_1$ 却逃逸出零容差集；对一般复合步，三角不等式仅给出上界 $\mathrm{dist}(\mathrm{meaning}(s_2), \mathrm{meaning}(s)) \le \mathrm{dist}(\mathrm{meaning}(s_2), \mathrm{meaning}(s_1)) + \varepsilon$。
5. **概念等价与阶段稳定达成相对解释不动点**（`conceptual_equivalence_and_stability_reach_fixed_point`）：若概念序列在相邻阶段 $n$ 与 $n+1$ 满足概念等价且在语境 $\mathrm{context}$ 下解释意义相等，则该序列在阶段 $n$ 构成相对解释不动点。
6. **诠释视域参数分岔选择相异不动点**（`context_parameters_can_select_distinct_fixed_points`）：存在保持文本（$\mathrm{text}$）与解释规则（$\mathrm{interpretationRule}$）完全相同、仅改变读者准入、背景预设与评价目标的两个诠释语境 $\mathrm{baselineContext}$ 与 $\mathrm{alternateContext}$，它们各自选出截然不同的二元不动点意义 $( \mathrm{false}, \mathrm{false}, \mathrm{false} ) \neq ( \mathrm{true}, \mathrm{true}, \mathrm{true} )$。
7. **客观解释声称的不变共同因子判据**（`objective_claim_requires_invariant_common_factor`）：若某项解释声称对因子投影 $\mathrm{factor} : \mathrm{Meaning} \to \mathrm{Factor}$ 具有跨语境客观性（$\mathrm{ObjectiveInterpretationClaim}$），则必然存在唯一共同因子 $c \in \mathrm{Factor}$，使得一切语境下的一切不动点意义在投影后均恒等于 $c$。
8. **解释更新算子的不动点重数谱与现实性鸿沟**（`fixed_point_multiplicity_and_actuality_gap`）：在幂集状态空间上，自更新算子可分别呈现**零个不动点**（如补集翻转 $s \mapsto s^c$）、**唯一不动点**（如常值空集映射 $s \mapsto \emptyset$）、**多个不动点**（如与 $\{\mathrm{false}\}$ 取交）以及**全空间皆不动点**（如恒等并空集）；更关键的是，存在非空现实性集合 $\mathrm{actual}$，使得更新算子虽拥有唯一不动点，该唯一不动点却严格落在现实集之外（$\mathrm{state} \notin \mathrm{actual}$）。
:::

::: proof
第 1 项对行剖面单射展开函数外延性得 $f$ 单射，对列剖面分析未命名对象的全假剖面得值域补集至多含一点；第 2 项利用鸽巢原理与 `Finset.range` 的基数刻画；第 3 项由三角不等式与等距嵌入复合直接构造；第 4 项在 $\mathrm{Fin}\, 3 \to \mathrm{Fin}\, 3$ 上取 $\mathrm{swapLast} = (1\; 2)$ 与 $\mathrm{swapFirst} = (0\; 1)$ 验证复合将 $\mathrm{abc}$ 映为 $\mathrm{cab}$；第 5、6、7 项由结构体投影与可判定布尔核验直接给出；第 8 项在 $\mathcal{P}(\mathrm{Unit})$ 与 $\mathcal{P}(\mathrm{Bool})$ 上分别构造四个算子，并取 $\mathrm{actual} = \{\mathrm{Set.univ}\}$ 分离唯一不动点 $\emptyset$。完整证明由 Lean 内核检查。
:::

定理第 1 项以极简的组合数学挑明了弗雷格《论涵义与指称》的形式起点：纯外延的指称图谱 $b \mapsto (f(a) = b)$ 无法区分指向同一对象的两个不同专名（因 $f(a_1) = f(a_2)$ 迫使两行完全重合），因此“晨星”与“暮星”的认知差异必然居住在指派函数 $f$ 的外延图谱之外。而第 6、7、8 项则为伽达默尔与戴维森的争论提供了清晰的数学裁决：同一文本与同一规则在不同视域参数下完全可以收敛到不同的诠释不动点（第 6 项），且仅靠解释内部的自洽收敛（唯一不动点）绝不能自动保证符合现实真值（第 8 项的“现实性鸿沟”），这就是为何戴维森必须引入锚定共同世界真值的“宽容原则”。

::: {.film src="morning-star-tolerance-drift"}
动画：命名映射把暮星与晨星都送到第二颗行星，图谱中两行完全相同；行与列同时分离恰当 $f$ 单射且无名对象至多一个，三名到三物的 $27$ 个映射中恰有 $6$ 个通过，两名到四物的 $16$ 个映射无一通过；在三词句子上，两次各自在 $\mathrm{abc}$ 处零误差的对换复合后落到 $\mathrm{cab}$，意义由 $0$ 跳到 $1$（[@thm-wphil-ch03-naming-translation-and-hermeneutic-fixed-points]、[@ex-wphil-ch03-quine-tolerance-and-grice-four-profiles]）。
:::

片中的三词排列正是下文算例一的 $S_3$ 模型；片中另在 $\mathrm{abc}$ 处的全部 $25$ 对被容许的重排上逐一复算，其中恰有 $4$ 对的复合逃出零容差集，并对至多三个名字到至多四个对象的全部 $145$ 个映射核对了第 1 项判据的两侧。

## 三、 定义逃逸、盲核阻碍、格赖斯语用学与问答逻辑定理

当既有概念面对新奇案例或反例冲击时，我们如何通过补充定义来捕获残差？当说话者与提问者开展对话时，诚实、信息充分性与问题可回答性遵循怎样的代数规律？以下六条定理给出了完整解答（`LEAN ✓`）。

::: {#thm-wphil-ch03-definition-escape-grice-and-erotetic-logic .theorem lean="D5/S3/ConceptDynamics/DefinitionEscape/ResidualJoinLaw.residual_join_law D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction D5/S3/ConceptDynamics/DefinitionCapture/MeasureCapture.capture_weight_submodular D5/S3/ConceptDynamics/Communication/TruthfulnessSufficiencyIndependence.truthfulness_sufficiency_independence D5/S3/ConceptDynamics/Answering/InformationRefinementShrinksAnswers.answer_set_antitone_in_information D5/S3/ConceptDynamics/Answering/AnswerableTargetMonotonicity.answerable_target_monotone" title="定义逃逸残差交律、盲核阻碍、子模捕获、格赖斯准则独立性与问答单调性定理"}
在概念演化、定义捕获与问答通信模型下，以下六项定理成立：

1. **定义补充的残差交运算律**（`residual_join_law`）：在基线概念 $q : X \to C$ 上并入一条新定义 $d : X \to D$ 后，相对于目标 $T : X \to \mathrm{Target}$ 的未决缺陷残差，精确等于原缺陷残差与新定义等价核的交集：

   $$\mathrm{defectRelation}(\mathrm{conceptJoin}(q, d), T) = \mathrm{defectRelation}(q, T) \cap \{(x,y) \in X \times X \mid d(x) = d(y)\}.$$

2. **定义逃逸的盲核阻碍与紧致化二分定理**（`blind_kernel_obstruction`）：在非空状态空间 $X$ 上，对候选定义包 $\Gamma \subseteq \mathrm{Concept}(X, B)$、基线 $q$ 与目标 $T$：
   - **当盲核为空（$\mathrm{blindResidual}(\Gamma, q, T) = \emptyset$）时**：全语言包扩展足以精确恢复目标 $T$，且必然落入“存在有限子族即充分”（$\mathrm{finiteSelectionSufficient}$）或“严格需要无穷紧致化”（$\mathrm{compactificationRequired}$）二者之一；
   - **当盲核非空（$(\mathrm{blindResidual}(\Gamma, q, T)).\mathrm{Nonempty}$）时**：从 $\Gamma$ 中选取的**任何有限定义序列** $\mathrm{Fin}\, n \to \Gamma$ 乃至**任何任意子包** $\Delta \subseteq \Gamma$，均无法使目标 $T$ 通过扩展语言分解（有限搜索与子包扩展全面受阻）。
3. **定义捕获质量的子模收益递减律**（`capture_weight_submodular`）：设 $\nu : \mathrm{CaptureWeight}(\mathrm{Edge})$ 为任意捕获权重，$\mathrm{residual}$ 为基线残差边集，$\mathrm{cut}(d)$ 为定义 $d$ 所切开的边集。定义集合 $S$ 的捕获集为 $\mathrm{captured}(S) := \mathrm{residual} \cap \bigcup_{d \in S} \mathrm{cut}(d)$，则对任意两个定义族 $A, B$，其捕获质量满足子模不等式：

   $$\nu.\mathrm{mass}(\mathrm{captured}(A \cup B)) + \nu.\mathrm{mass}(\mathrm{captured}(A \cap B)) \le \nu.\mathrm{mass}(\mathrm{captured}(A)) + \nu.\mathrm{mass}(\mathrm{captured}(B)).$$

4. **格赖斯质量准则（诚实性）与数量准则（信息充分性）的正交独立定理**（`truthfulness_sufficiency_independence`）：
   - **联合传递律**：若说话者诚实发送报告（$\mathrm{sentReport} = \mathrm{trueReport}$）且真实报告对目标充分（$\mathrm{target} = \mathrm{decode} \circ \mathrm{trueReport}$），则听者可从所收报告无损恢复目标（$\mathrm{target} = \mathrm{decode} \circ \mathrm{sentReport}$）；
   - **四象限完全独立见证**：在布尔状态空间 $\mathrm{Bool}$ 上，存在四个具体报告剖析，分别实现“诚实但不充分”“充分但不诚实”“既诚实又充分”与“既不诚实也不充分”全部四种组合。
5. **信息提炼收缩候选回答集（反单调律）**（`answer_set_antitone_in_information`）：对固定问句目标 $T : \mathrm{World} \to \mathrm{Answer}$，当存活可能世界集因新信息从 $S$ 收缩提炼为 $S' \subseteq S$ 时，候选回答集单调缩小：$\mathrm{Ans}(T, S') \subseteq \mathrm{Ans}(T, S)$。
6. **读出提炼扩大可回答问题域（单调律）**（`answerable_target_monotone`）：若精细观察 $q_D : X \to D$ 提炼粗糙观察 $q_C : X \to C$（$\mathrm{Refines}(q_C, q_D)$），则一切能由 $q_C$ 确定回答的目标问题均可由 $q_D$ 确定回答：$\mathrm{AnswerableTargets}(q_C) \subseteq \mathrm{AnswerableTargets}(q_D)$。
:::

::: proof
第 1 项展开配对读出相等 $(q(x), d(x)) = (q(y), d(y)) \leftrightarrow (q(x) = q(y) \land d(x) = d(y))$；第 2 项先证全语言扩展的缺陷关系恒等于 $\mathrm{blindResidual}(\Gamma, q, T)$，盲核为空时调用目标恢复判据给出全语言分解并按排中律二分，盲核非空时取盲核中的状态对 $(x,y)$ 证明其在任何有限或任意子族下仍同读出而异目标；第 3 项验证 $\mathrm{captured}(A \cup B) = \mathrm{captured}(A) \cup \mathrm{captured}(B)$ 及 $\mathrm{captured}(A \cap B) \subseteq \mathrm{captured}(A) \cap \mathrm{captured}(B)$，再应用 $\nu.\mathrm{mass\_union\_add\_lower\_le}$；第 4 项通过函数替换与四个布尔显式构造逐一核验；第 5、6 项分别由像集单调性与分解映射复合直接给出。完整证明由 Lean 内核检查。
:::

## 四、 具体算例：蒯因 $S_3$ 排列容差反例与格赖斯四象限真值表

我们把定理中的两个标志性有限反例完整展开为手工演算表（`手工推导`）。

::: {#ex-wphil-ch03-quine-tolerance-and-grice-four-profiles .example title="S3 词序排列的局部容差非传递反例与格赖斯诚实—充分性四象限剖析"}
**算例一：$S_3$ 排列在基句 $\mathrm{abc}$ 上的零容差复合逃逸（对应 `tolerance_non_group`）。**
设句子空间为三元位置排列 $\mathrm{Sentence} := \mathrm{Fin}\, 3 \to \mathrm{Fin}\, 3$，群 $S_3 = \mathrm{Equiv.Perm}(\mathrm{Fin}\, 3)$ 通过右逆重排位置：$\mathrm{act}(p, s) = s \circ p^{-1}$。取四个句子：

$$\mathrm{abc} = [0, 1, 2], \quad \mathrm{acb} = [0, 2, 1], \quad \mathrm{bac} = [1, 0, 2], \quad \mathrm{cab} = [2, 0, 1].$$

定义语义赋值 $\mathrm{sentenceMeaning}(s) \in \mathbb{R}$：仅在 $s = \mathrm{cab}$ 时取 $1$，其余三句均取 $0$。考察两个相邻位置对换 $p_1 = \mathrm{swapLast} = (1\; 2)$ 与 $p_2 = \mathrm{swapFirst} = (0\; 1)$ 在基句 $\mathrm{abc}$ 处、阈值 $\varepsilon = 0$ 下的表现：

1. **单独施行 $p_1 = (1\; 2)$**：$\mathrm{act}(p_1, \mathrm{abc}) = \mathrm{acb}$。由于 $|\mathrm{meaning}(\mathrm{acb}) - \mathrm{meaning}(\mathrm{abc})| = |0 - 0| = 0 \le 0$，故 $p_1 \in \mathrm{toleranceSet}(0, \mathrm{abc})$。
2. **单独在基句 $\mathrm{abc}$ 上施行 $p_2 = (0\; 1)$**：$\mathrm{act}(p_2, \mathrm{abc}) = \mathrm{bac}$。由于 $|\mathrm{meaning}(\mathrm{bac}) - \mathrm{meaning}(\mathrm{abc})| = |0 - 0| = 0 \le 0$，故 $p_2 \in \mathrm{toleranceSet}(0, \mathrm{abc})$。
3. **顺序复合施行 $p_2 \cdot p_1$**：先由 $p_1$ 将 $\mathrm{abc}$ 移至中间句 $s_1 = \mathrm{acb}$，再在 $s_1 = \mathrm{acb}$ 上施行 $p_2 = (0\; 1)$（交换位置 $0$ 与位置 $1$ 的元素 $0$ 和 $2$），得到 $s_2 = [2, 0, 1] = \mathrm{cab}$！此时：

   $$\mathrm{dist}(\mathrm{meaning}(\mathrm{cab}), \mathrm{meaning}(\mathrm{abc})) = |1 - 0| = 1 > 0 \implies p_2 \cdot p_1 \notin \mathrm{toleranceSet}(0, \mathrm{abc}).$$

这表明：$p_2$ 在基句 $\mathrm{abc}$ 处拿到的“零误差通行证”，并不能控制它在已被 $p_1$ 挪动后的中间句 $\mathrm{acb}$ 处诱发的语义突变。局部可容忍的翻译微调一旦链式叠加，即可产生全局语义断裂。

**算例二：布尔状态空间上的格赖斯诚实性（质量）与充分性（数量）四象限表（对应 `truthfulness_sufficiency_independence`）。**
设真实状态 $x \in \mathrm{Bool}$，目标恒为 $\mathrm{target}(x) = x$：

| 剖析类型 | 消息空间 | 真实机制 $\mathrm{trueReport}(x)$ | 发送机制 $\mathrm{sentReport}(x)$ | 解码器 $\mathrm{decode}(m)$ | 质量准则（诚实性 $\mathrm{sent}=\mathrm{true}$） | 数量准则（充分性 $\mathrm{target}=\mathrm{decode}\circ\mathrm{true}$） |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. 诚实但不充分** | $\mathrm{Unit}$ | $\lambda \_.\, ()$ | $\lambda \_.\, ()$ | $\lambda \_.\, \mathrm{false}$ | **满足**（如实发送 $()$） | **违反**（$x=\mathrm{true}$ 时解码为 $\mathrm{false}$） |
| **2. 充分但不诚实** | $\mathrm{Bool}$ | $\lambda x.\, x$ | $\lambda x.\, \neg x$ | $\lambda m.\, m$ | **违反**（系统性说谎翻转） | **满足**（真实机制本可完全解码） |
| **3. 既诚实又充分** | $\mathrm{Bool}$ | $\lambda x.\, x$ | $\lambda x.\, x$ | $\lambda m.\, m$ | **满足** | **满足**（听者无损获知目标 $x$） |
| **4. 既不诚实也不充分** | $\mathrm{Bool}$ | $\lambda \_.\, \mathrm{false}$ | $\lambda \_.\, \mathrm{true}$ | $\lambda m.\, m$ | **违反**（常值 $\mathrm{true} \neq \mathrm{false}$） | **违反**（常值机制抹除状态区分） |
:::

## 五、 哲学史与语言哲学文献坐标评注

::: {#rem-wphil-ch03-frege-kripke-quine-gadamer-literature .remark title="从弗雷格、克里普克与蒯因到维特根斯坦与拉卡托斯的形式坐标"}
本章的十四条形式化定理将分析语言哲学与大陆诠释学的核心洞见锚定在精确的数学边界上（`文献结果` / `OPEN`）：

1. **弗雷格涵义、罗素摹状词与克里普克—普特南外在论的分工**：定理 `graph_pairing_separating_iff` 标定了纯指称外延的分辨极限；定理 `firstHole_le_card_and_eq_iff` 展示了当论域具备良序结构（如 $\mathbb{N}$）时，罗素式确定摹状词如何无需预设神秘对象即可唯一锁定“最小漏失坐标”；而 `translation_composition` 则将克里普克的因果—历史传递链与普特南的跨共同体指称保持定理化为：只要每一步局部锚定满足语义可复合性，指称即可沿嵌入链传递，但每一次跨越都会累加语义漂移 $\varepsilon_1 + \varepsilon_2$ 并复合计算复杂度 $\mu_2 \circ \mu_1$。
2. **维特根斯坦家族相似与拉卡托斯概念拉伸的代数几何**：维特根斯坦在《哲学研究》（§§65–67）中指出，“游戏”等日常概念并非由单一共同本质界定，而是由众多交叠交叉的相似性纤维织成。定理 `capture_weight_submodular` 为此提供了精确的测度论与计数刻画：每条定义准则 $d$ 切开一部分原本混淆的状态对 $\mathrm{cut}(d)$，当我们将多条家族相似准则合并时，由于它们在已解决案例上存在重叠，其总捕获质量必然呈现**子模边际收益递减**。而 `residual_join_law` 与 `blind_kernel_obstruction` 则为拉卡托斯《证明与反驳》中的数学概念演进提供了诊断判据：只要新引入的引理或定义在反例对 $(x,y)$ 上依然给出相同读出（$d(x) = d(y)$），该反例对就依然留在残差核中；若整个可用词汇表 $\Gamma$ 都无法分离 $(x,y)$，则无论在 $\Gamma$ 内部如何重组定义，都无法消除这一盲核，唯有引入突破既有词汇表 $\Gamma$ 的全新观察维度才能实现真正的概念跃迁。
:::

## 六、 本章分节深化导览：从严格指示词追踪到问答逻辑对偶

围绕上述语言哲学与诠释学的核心张力，本章以下两节将分别沿**分析指称论**与**大陆诠释学—问答语用学**展开深入的形式化推演与手算验证：

- 在 **[3.1 弗雷格涵义与指称、克里普克严格指示词与跨世界追踪](ch03-s01-frege-sense-reference-and-rigid-designators.md)** 中，我们从多元涵义读出在相异个体上的同一性判断分歧、纯语言后处理阻碍与罗素式相容命名图册的双条件精确性定理（定理 [@thm-wp-ch03-s01-sense-identity-and-atlas-exactness]）出发，进一步证明连通变形空间上离散命名的突变律、圆周双覆叠上的唯一因果—历史路径提升与单值性翻转定理（定理 [@thm-wp-ch03-s01-rigid-lifting-and-naming-discontinuity]），刻画克里普克严格指示词如何凭借初始洗礼锚点与连续历史轨迹超越静态定性摹状词选择器，并建立翻译后处理条件熵单调递增律与非双射框架间的目标相对双解释定理（定理 [@thm-wp-ch03-s01-translation-drift-and-biinterpretation]）。
- 在 **[3.2 伽达默尔诠释学循环、语义不动点与问答逻辑语用学](ch03-s02-gadamer-hermeneutic-circle-and-erotetic-pragmatics.md)** 中，我们将施莱尔马赫、海德格尔与伽达默尔的诠释学循环形式化为不动点收敛、前理解视域参数分岔与单独可实现性无法保证“视域融合”（相互承认）的严格定理（定理 [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion]），进而证明柯林武德—伽达默尔问答逻辑与贝尔纳普—辛提卡问题代数之间的有效精化对偶定理及语义闭包逃逸判据（定理 [@thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty]），最后给出跨段落全局叙事标架存在的群值上边缘充要条件与多通道联合无损通信准则（定理 [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication]）。
