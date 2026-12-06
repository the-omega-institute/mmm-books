# 1.1 十二因缘依赖偏序、亚历山德罗夫下集拓扑与最小截断支集

在[第一章主章](ch01-single-field-and-indra-net.md)建立了缘起可达性的 Alexandrov 上集开集结构（[@thm-relig-ch01-alexandrov-dependency-and-support-realization]）之后，本节深入早期佛教缘起论的两处奠基性原典——马胜比丘（Assaji）向舍利弗宣说的《缘起法颂》（*Ye dhammā hetuppabhavā*）与佛陀向迦旃延阐明离于“常见（*sassatavāda*）”与“断见（*ucchedavāda*）”中道的《迦旃延氏经》（*Kaccānagotta-sutta*, SN 12.15）——从严密的序理论、拓扑特化对偶（Specialization Duality）与超图截断理论出发，回答三个更为精细的数学问题：

1. **有向因缘图何时构成严格的偏序集（Poset）？** 十二因缘支（*dvādaśāṅga-pratītyasamutpāda*）从无明（*avidyā*）至老死（*jarāmaraṇa*）的顺次支托关系，在怎样的无环条件下保证自反传递闭包满足反对称性，从而排除“果法在同一生成层内倒果为因”的逻辑死循环？
2. **顺观上集（果法极小开邻域）与逆观下集（因缘特化闭包）在拓扑上如何精确对偶？** 在 Alexandrov 依赖拓扑中，为什么一个果法 $x$ 对上游因缘 $y$ 的拓扑特化（$\operatorname{Specializes}(x, y)$）恰好等价于逆向条件可达性 $\mathrm{relation}(y, x)$？
3. **极小缘起支集的“包含极小性”与“单点剥离极小性”何时等价？当候选助缘域不作有限限制时，一个果法是否可能拥有无穷多组彼此独立的极小认证支集？**

## 1.1.1 无环条件边、可达性偏序与 Alexandrov 特化—下集对偶

在《律藏·大品》（*Vinaya Mahāvagga* I.23）中，马胜比丘以一首四句偈浓缩了佛陀教法的核心：“诸法从缘生，亦从因缘灭；我佛大沙门，常作如是说。”而在《相应部·因缘相应·迦旃延氏经》（SN 12.15；汉译《杂阿含经》第 301 经）中，佛陀指出：观察世间集（顺观因缘生起），则不生“世间无”之断见；观察世间灭（逆观因缘止息），则不生“世间常”之常见。

为了在形式化比较模型（**`MODEL`**）中区分“单步直接助缘”与“多步传递支托”，设法相节点类型为 $V$，有向单步条件边为 $\mathrm{edge} : V \to V \to \mathrm{Prop}$。其非空有限步传递闭包记为严格可达关系 $\operatorname{StrictReachable}(\mathrm{edge}) := \operatorname{Relation.TransGen}(\mathrm{edge})$，而包含零步自反项的自反传递闭包记为可达关系 $\operatorname{Reachable}(\mathrm{edge}) := \operatorname{Relation.ReflTransGen}(\mathrm{edge})$。

当有向条件边满足**严格无环性（`AcyclicEdge edge`）**——即对任意节点 $v \in V$，均不存在从 $v$ 出发经过至少一步条件边又回到 $v$ 自身的非空有向环（$\forall v,\ \neg\operatorname{StrictReachable}(\mathrm{edge}, v, v)$）——形式化定理 `reachable_partial_order`（**`LEAN ✓`**）严格证明：$\operatorname{Reachable}(\mathrm{edge})$ 同时满足自反性、传递性与**反对称性（Antisymmetry）**。

在宗教哲学诠释中，这一定理廓清了“同一生成层内的条件依赖偏序”与“跨时间步的轮回流转（将在[第三章](ch03-brahman-axis-and-orthogonal-dream.md)建模为离散动力轨道）”之间的范畴边界：在单次现行生起的条件分析层面上，无明支托行、行支托识……直至生支托老死，构成严格的偏序有向无环图（DAG），绝不会混淆因位与果位。

进一步，在由自反传递关系 $\mathrm{relation}$ 诱导的 Alexandrov 上集拓扑 $\operatorname{upperSetTopology}(\mathrm{relation})$ 下，形式化定理 `upset_minimal_open` 与 `specializes_iff_reverse`（**`LEAN ✓`**）揭示了顺向生起锥与逆向溯源锥的完整拓扑对偶：

- **主上集的极小开邻域性质（`upset_minimal_open`）**：任意包含节点 $x$ 的开集 $U$ 必定包含主上集 $\operatorname{upset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(x, y)\}$。因此，$\operatorname{upset}(\mathrm{relation}, x)$ 是 $x$ 在依赖拓扑中的**唯一极小开邻域**，刻画了条件 $x$ 一旦成就所必然波及的最小下游果法扇区；
- **拓扑特化与逆向因缘可达的等价律（`specializes_iff_reverse`）**：在一般拓扑学中，点 $x$ 特化于点 $y$（$\operatorname{Specializes}(x, y)$，即 $y$ 属于单点集 $\{x\}$ 的拓扑闭包 $\overline{\{x\}}$，等价于所有包含 $y$ 的开集均包含 $x$）精确当且仅当 $\mathrm{relation}(y, x)$ 成立！

把特化关系改写为闭包成员关系，单点集 $\{x\}$ 的拓扑闭包便恒等于其**亚历山德罗夫下集（Downset）**；这一闭包等式本身也由形式化定理 `closure_singleton_eq_downset`（**`LEAN ✓`**）直接给出：

$$
\overline{\{x\}} = \{y \in V \mid \operatorname{Specializes}(x, y)\} = \{y \in V \mid \mathrm{relation}(y, x)\} = \operatorname{downset}(\mathrm{relation}, x).
$$

这一对偶关系赋予了四谛中“顺逆二观”极高的几何直观：顺观（*anuloma*）是沿极小开邻域 $\operatorname{upset}(x)$ 向下游张开的开集运算，而逆观溯源（*paṭiloma*）则是求取果法 $\{x\}$ 的拓扑闭包 $\overline{\{x\}} = \operatorname{downset}(x)$ 的闭集运算！

## 1.1.2 包含极小支集、单点剥离极小性与无穷极小支集反例

在逆观果法 $x$ 的上游条件闭包 $\operatorname{downset}(x)$ 时，修行与因果审计关心的核心问题是：**哪些条件子集构成了生起该果法且不含任何冗余成分的“极小缘起支集”？**

设候选条件坐标类型为 $\mathrm{Coordinate}$（具有可判定相等性），果法成立谓词为 $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$。在因果与证明溯源中，极小性有两种自然的界定方式：

1. **包含极小支集（`InclusionMinimalSupport property S`）**：支集 $S$ 满足 $\mathrm{property}(S)$，且 $S$ 的任何真子集 $S' \subsetneq S$ 均不满足 $\mathrm{property}(S')$（全局无真子集可证）；
2. **单点剥离极小支集（`DeletionMinimalSupport property S`）**：支集 $S$ 满足 $\mathrm{property}(S)$，且从 $S$ 中抹去任意一个单元素 $c \in S$ 后所得的 $S.\mathrm{erase}(c)$ 均不再满足 $\mathrm{property}$（局部无冗余单缘，“缺一不可”）。

在非单调谓词下，单点剥离极小未必能保证移去两个以上元素后仍不可证；然而，形式化定理 `inclusionMinimal_iff_deletionMinimal`（**`LEAN ✓`**）证明：只要因果支托谓词满足**单调性（`MonotoneSupport property`）**，包含极小性与单点剥离极小性就严格等价！结合 `source_cutset_inclusion_minimal_hitting_duality`（**`LEAN ✓`**），任何断灭源割集 $R$ 止息果法的充要条件，正是 $R$ 非空地命中所有规范包含极小（亦即缺一不可的单点剥离极小）支集。

“此灭故彼灭”也可以直接在因缘链的路径层面陈述。设 $\mathrm{edge}$ 为有向条件边，$\mathrm{root}$ 为溯源起点（如无明）。若节点 $u$ 出现在从 $\mathrm{root}$ 到果法 $v$ 的每一条有向路径上，称 $u$ 在 $\mathrm{root}$ 处**支配** $v$（`Dominates root edge u v`）。形式化定理 `dominates_iff_unreachable_after_delete`（**`LEAN ✓`**）证明：只要 $u \neq v$ 或 $\mathrm{root} \neq v$，$u$ 支配 $v$ 当且仅当删去 $u$ 及其全部关联边之后，从 $\mathrm{root}$ 到 $v$ 不再存在任何有向路径。支集—割集对偶在条件集合层面回答“须断哪些缘”，支配点定理则在因缘链层面回答“断哪一支即可断尽其后”；下文十二因缘算例中，在所取的候选源范围内，两种视角给出同一组单点断灭方案。

| 缘起拓扑与支集维度 | 核心形式化定理 | 数学充要判据 | 佛教缘起论与灭谛修道论意义（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **有向因缘无环偏序** | `reachable_partial_order` | $\operatorname{AcyclicEdge}(\mathrm{edge}) \implies \operatorname{Reachable}(\mathrm{edge})$ 自反、传递、反对称 | 单层条件支托图无有向环时构成严格偏序，因支与果支层次分明 |
| **特化与下集闭包对偶** | `upset_minimal_open`, `specializes_iff_reverse`, `closure_singleton_eq_downset` | $\operatorname{Specializes}(x,y) \iff \mathrm{relation}(y,x)$，故 $\overline{\{x\}} = \operatorname{downset}(x)$ | 顺观生起对应极小开邻域 $\operatorname{upset}(x)$，逆观溯源对应单点拓扑闭包 $\operatorname{downset}(x)$ |
| **缺一不可与全局极小** | `inclusionMinimal_iff_deletionMinimal` | 单调性下 $\operatorname{InclusionMinimalSupport} \iff \operatorname{DeletionMinimalSupport}$ | 检验一组因缘是否为极小支集，只需逐一测试剥离每一单缘是否导致果法不生 |
| **规范极小命中割集** | `source_cutset_inclusion_minimal_hitting_duality` | $\operatorname{IsSourceCut}(R) \iff \forall S_{\min},\ (R \cap S_{\min}).\mathrm{Nonempty}$ | 灭谛断惑必须且只需截断每一条包含极小因缘路径的至少一处关节点 |
| **支配点删除截断判据** | `dominates_iff_unreachable_after_delete` | $u \neq v \lor \mathrm{root} \neq v$ 时，$\operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v) \iff$ 删去 $u$ 后不存在 $\mathrm{root} \to v$ 的有向路径 | 关节支恰是断除后果法从源头起再无通路的那一支：断它即断尽其后，断后仍有通路者必非关节（“此灭故彼灭”） |
| **开放域无穷极小支集** | `InfiniteMinimalCertifiedSupports.result` | 存在满足 `SourceLaws` 的可判定证明核，同一目标拥有可数无穷个极小支集 $\{a_n, q\}$ | 若不对候选助缘域作有限约束，同一烦恼果可由无穷多条独立支集引发，故阿毗达磨必须先做有限法相分类 |

最后，为什么佛教阿毗达磨（如《俱舍论》卷九对十二有支的“三世两重因果”或“刹那缘起”分类）坚持将无始轮回的万千助缘归纳为**十二有支**或有限的五蕴、十二处、十八界？形式化反例定理 `InfiniteMinimalCertifiedSupports.result`（**`LEAN ✓`**）给出了深刻的数学理由：如果不预先将候选条件源限制在有限分类域 $\mathrm{Fintype}\,\mathrm{Source}$ 内，那么即便在一个完全满足源可靠性、支集见证性与无矛盾性（`SourceLaws`）的可判定命题核 `kernel` 中，单一目标命题 $q$ 也完全可能拥有**无穷多个**包含极小认证支集 $\operatorname{pair}(n) = \{a_n, q\}$（$n \in \mathbb{N}$）！

这说明：将经验条件约化为有限可判定的十二因缘范畴，并非随意的教义简化，而是防止极小支集族向可数无穷发散、从而使最小断灭割集（灭谛命中集）具有有界可计算复杂度的必要数学前提。

## 1.1.3 形式化定义、定理、十二因缘算例与原典考据

我们将本节的有向无环可达偏序、Alexandrov 特化闭包、单点剥离极小性及无界支集反例汇总如下。

::: {.definition #def-rel-ch01-s01-pratityasamutpada-poset-and-cutset title="有向条件可达偏序、Alexandrov 特化闭包与单点剥离极小支集"}
在比较宗教学的形式化模型（`MODEL`）中，给定条件节点类型 $V$、有向单步条件边 $\mathrm{edge} : V \to V \to \mathrm{Prop}$ 以及有限可判定条件坐标类型 $\mathrm{Coordinate}$：

1. **无环可达关系**：定义严格可达 $\operatorname{StrictReachable}(\mathrm{edge}) := \operatorname{Relation.TransGen}(\mathrm{edge})$，自反传递可达 $\operatorname{Reachable}(\mathrm{edge}) := \operatorname{Relation.ReflTransGen}(\mathrm{edge})$，无环性谓词为 $\operatorname{AcyclicEdge}(\mathrm{edge}) := (\forall v : V,\ \neg\operatorname{StrictReachable}(\mathrm{edge}, v, v))$；
2. **Alexandrov 特化与上下集**：在自反传递关系 $\mathrm{relation} : V \to V \to \mathrm{Prop}$ 诱导的上集拓扑 $\operatorname{upperSetTopology}(\mathrm{relation})$ 下，节点 $x$ 的顺向上集为 $\operatorname{upset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(x, y)\}$，逆向下集为 $\operatorname{downset}(\mathrm{relation}, x) = \{y \mid \mathrm{relation}(y, x)\}$，拓扑特化记为 $\operatorname{Specializes}(x, y)$；
3. **包含极小与单点剥离极小支集**：对果法成立谓词 $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$ 与支集 $S : \mathrm{Finset}\,\mathrm{Coordinate}$，定义包含极小性 $\operatorname{InclusionMinimalSupport}(\mathrm{property}, S) := \mathrm{property}(S) \land (\forall S' \subsetneq S,\ \neg\mathrm{property}(S'))$，以及单点剥离极小性 $\operatorname{DeletionMinimalSupport}(\mathrm{property}, S) := \mathrm{property}(S) \land (\forall c \in S,\ \neg\mathrm{property}(S.\mathrm{erase}(c)))$。

:::

::: {.theorem #thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization title="无环条件可达偏序、极小开上集、特化逆序对偶与单点闭包下集定理" lean="D5/S3/ConceptDynamics/DependencyTopology/DependencyReachabilityOrder.reachable_partial_order D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.upset_minimal_open D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.specializes_iff_reverse D5/S3/ConceptDynamics/DependencyTopology/AlexandrovDependencyTopology.closure_singleton_eq_downset"}
在 [@def-rel-ch01-s01-pratityasamutpada-poset-and-cutset] 的设定下，以下四项序理论与拓扑性质成立：

1. **无环可达关系的偏序三定律（`reachable_partial_order`）**：若有向条件边满足 $\operatorname{AcyclicEdge}(\mathrm{edge})$，则可达关系 $\operatorname{Reachable}(\mathrm{edge})$ 是 $V$ 上的偏序关系，即同时满足自反性、传递性与反对称性：
   $$
   \Big(\forall v,\ \operatorname{Reachable}(\mathrm{edge}, v, v)\Big) \ \wedge\ \Big(\forall u, v, w,\ \operatorname{Reachable}(\mathrm{edge}, u, v) \to \operatorname{Reachable}(\mathrm{edge}, v, w) \to \operatorname{Reachable}(\mathrm{edge}, u, w)\Big)
   $$
   $$
   \wedge\ \Big(\forall u, v,\ \operatorname{Reachable}(\mathrm{edge}, u, v) \to \operatorname{Reachable}(\mathrm{edge}, v, u) \to u = v\Big).
   $$
2. **主上集的极小开邻域性质（`upset_minimal_open`）**：对任意自反传递关系 $\mathrm{relation} : V \to V \to \mathrm{Prop}$、节点 $x \in V$ 及子集 $\mathrm{set} \subseteq V$，若 $\mathrm{set}$ 在 $\operatorname{upperSetTopology}(\mathrm{relation})$ 中为开集且 $x \in \mathrm{set}$，则 $\operatorname{upset}(\mathrm{relation}, x) \subseteq \mathrm{set}$。
3. **拓扑特化与逆向因缘关系的充要等价（`specializes_iff_reverse`）**：在 $\operatorname{upperSetTopology}(\mathrm{relation})$ 下，任意两点 $x, y \in V$ 满足拓扑特化关系当且仅当 $y$ 在 $\mathrm{relation}$ 下顺向可达 $x$（即 $y \in \operatorname{downset}(\mathrm{relation}, x)$）：
   $$
   \forall x, y : V,\ \operatorname{Specializes}_{\operatorname{upperSetTopology}(\mathrm{relation})}(x, y) \leftrightarrow \mathrm{relation}(y, x).
   $$
4. **单点闭包等于逆向下集（`closure_singleton_eq_downset`）**：在 $\operatorname{upperSetTopology}(\mathrm{relation})$ 下，对任意节点 $x \in V$，单点集 $\{x\}$ 的拓扑闭包恰为其下集：
   $$
   \overline{\{x\}} = \operatorname{downset}(\mathrm{relation}, x).
   $$

:::

::: {.proof}
定理的四款结论分别由对应冻结声明证明。

第一，在 `reachable_partial_order` 中，自反性由 `Relation.ReflTransGen.refl` 给出，传递性由 `Relation.ReflTransGen.trans` 给出；对于反对称性，利用 `Relation.reflTransGen_iff_eq_or_transGen` 将 $\operatorname{Reachable}(\mathrm{edge}, u, v)$ 与 $\operatorname{Reachable}(\mathrm{edge}, v, u)$ 拆分为相等或严格可达 $\operatorname{StrictReachable}$：若两者皆为严格可达，则由传递合成 `huvStrict.trans hvuStrict` 得到 $\operatorname{StrictReachable}(\mathrm{edge}, u, u)$，与无环性假设 `acyclic u` 矛盾，故必有 $u = v$。

第二，在 `upset_minimal_open` 中，任取 $y \in \operatorname{upset}(\mathrm{relation}, x)$（即 $\mathrm{relation}(x, y)$），由开集定义 `setOpen xInSet hxy` 直接得到 $y \in \mathrm{set}$。

第三，在 `specializes_iff_reverse` 中，由 `specializes_iff_forall_open` 将 $\operatorname{Specializes}(x, y)$ 展开为“凡包含 $y$ 的开集皆包含 $x$”：正向取极小开集 $\operatorname{upset}(\mathrm{relation}, y)$（由自反性知 $y \in \operatorname{upset}(\mathrm{relation}, y)$），立即推出 $x \in \operatorname{upset}(\mathrm{relation}, y)$，即 $\mathrm{relation}(y, x)$；反向由任意含 $y$ 开集的向上封闭性及 $\mathrm{relation}(y, x)$ 直接推出 $x$ 属于该开集。

第四，在 `closure_singleton_eq_downset` 中，对每个 $y$ 用 `specializes_iff_mem_closure` 把 $y \in \overline{\{x\}}$ 改写为 $\operatorname{Specializes}(x, y)$，再代入第三款即得 $\mathrm{relation}(y, x)$，即 $y \in \operatorname{downset}(\mathrm{relation}, x)$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality title="单点剥离极小性等价、规范包含极小支集源割集对偶与支配点删除截断判据定理" lean="D5/S3/ConceptDynamics/DagCompletion/MinimalDependencySupport.inclusionMinimal_iff_deletionMinimal D5/S3/ConceptDynamics/Provenance/SourceCutsetInclusionMinimalHittingDuality.source_cutset_inclusion_minimal_hitting_duality D5/S3/ConceptDynamics/DependencyTopology/DominatorCutCriterion.dominates_iff_unreachable_after_delete"}
对于具有可判定相等性的条件坐标类型上的单调果法谓词，以下两条支集与割集定理成立；第三条给出有向条件图上支配与删点截断的等价判据：

1. **包含极小支集与单点剥离极小支集的等价律（`inclusionMinimal_iff_deletionMinimal`）**：若 $\mathrm{property} : \mathrm{Finset}\,\mathrm{Coordinate} \to \mathrm{Prop}$ 满足单调性 $\operatorname{MonotoneSupport}(\mathrm{property})$，则对任意有限支集 $\mathrm{support} : \mathrm{Finset}\,\mathrm{Coordinate}$，全局包含极小性与局部单点剥离极小性严格等价：
   $$
   \operatorname{InclusionMinimalSupport}(\mathrm{property}, \mathrm{support}) \leftrightarrow \operatorname{DeletionMinimalSupport}(\mathrm{property}, \mathrm{support}).
   $$
2. **源割集与规范包含极小支集命中集的对偶律（`source_cutset_inclusion_minimal_hitting_duality`）**：在有限源类型 $\mathrm{Source}$ 上，若 $\mathrm{provable} : \mathrm{Finset}\,\mathrm{Source} \to \mathrm{Prop}$ 单调，则移除集 $\mathrm{removed}$ 构成源割集当且仅当它非空地命中每一个满足 $\operatorname{InclusionMinimalSupport}(\mathrm{provable}, \mathrm{support})$ 的极小支集，且证明韧性 $\operatorname{proofResilience}(\mathrm{provable})$ 精确等于此类命中集基数在 $\mathbb{N}$ 上的下确界 `sInf`。
3. **支配点删除截断判据（`dominates_iff_unreachable_after_delete`）**：对任意节点类型 $V$、有向边关系 $\mathrm{edge} : V \to V \to \mathrm{Prop}$ 及节点 $\mathrm{root}, u, v \in V$，若 $u \neq v$ 或 $\mathrm{root} \neq v$，则从 $\mathrm{root}$ 到 $v$ 的每一条有向路径都经过 $u$（$\operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v)$），当且仅当在删去 $u$ 的图 $\operatorname{deleteVertex}(\mathrm{edge}, u)$（只保留两端都不等于 $u$ 的边）中从 $\mathrm{root}$ 到 $v$ 不存在有向路径：
   $$
   \operatorname{Dominates}(\mathrm{root}, \mathrm{edge}, u, v) \leftrightarrow \neg\operatorname{Nonempty}\big(\operatorname{DirectedPath}(\operatorname{deleteVertex}(\mathrm{edge}, u), \mathrm{root}, v)\big).
   $$

:::

::: {.proof}
在 `inclusionMinimal_iff_deletionMinimal` 中，正向无需单调性：对任意 $c \in \mathrm{support}$，由于 $\mathrm{support}.\mathrm{erase}(c) \subsetneq \mathrm{support}$（`Finset.erase_ssubset`），由包含极小性即知 $\neg\mathrm{property}(\mathrm{support}.\mathrm{erase}(c))$；反向设 $\mathrm{support}$ 满足单点剥离极小性，任取真子集 $\mathrm{smaller} \subsetneq \mathrm{support}$，由 `Finset.exists_of_ssubset` 取 $c \in \mathrm{support} \setminus \mathrm{smaller}$，则 $\mathrm{smaller} \subseteq \mathrm{support}.\mathrm{erase}(c)$，若 $\mathrm{property}(\mathrm{smaller})$ 成立，则由单调性推出 $\mathrm{property}(\mathrm{support}.\mathrm{erase}(c))$ 成立，与单点剥离极小性矛盾。

在 `source_cutset_inclusion_minimal_hitting_duality` 中，由于规范谓词 `InclusionMinimalSupport` 与 `SourceCutsetHittingDuality.IsMinimalProofSupport` 在定义上 $\alpha$-等价，用 `simpa only` 将 `source_cutset_hitting_duality` 归约至 `InclusionMinimalSupport` 即可证毕。

在 `dominates_iff_unreachable_after_delete` 中，反向：若原图有一条不含 $u$ 的路径 $\mathrm{root} \to v$，则它的每条边两端都不等于 $u$，逐边搬进删点图即得删点图中的 $\mathrm{root} \to v$ 路径，与不可达矛盾，故每条原图路径都经过 $u$。正向分两种情形。$u \neq v$ 时，设删点图中存在路径 $p : \mathrm{root} \to v$；把 $p$ 的每条边映回原图得到原图路径，由支配假设它必经过 $u$；另一方面，对 $p$ 作结构归纳可知映回后的路径不含 $u$（删点图的每条边两端都不等于 $u$，终点 $v \neq u$），两者矛盾。$u = v$ 时，删点图中每条边的终点都不等于 $u$，以 $u$ 为终点的路径只能是平凡路径，其起点 $\mathrm{root}$ 必等于 $v$，与 $\mathrm{root} \neq v$ 矛盾。退化情形 $\mathrm{root} = u = v$ 必须排除：此时平凡路径既经过 $u$，又不用任何边而留在删点图中。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch01-s01-infinite-minimal-certified-supports-refutation title="无界候选域上有限极小认证支集普适断言的反驳定理" lean="D5/S3/ConceptDynamics/DependencyTopology/InfiniteMinimalCertifiedSupports.result"}
定义无条件有限极小支集断言 $\mathrm{claim}$ 为：“对一切满足 $\operatorname{SourceLaws}(k)$ 的证明核 $k : \operatorname{KernelData}(P, \mathrm{Proof}, \mathrm{Ax}, \mathrm{Model})$ 及一切目标命题 $p : P$，其全局包含极小认证支集族 $\operatorname{minimalSupports}(k, p) = \{S \mid \operatorname{Minimal}(\operatorname{Supports}(k, p), S)\}$ 恒为有限集。”则该普适断言不成立：

$$
\neg\,\mathrm{claim}.
$$
:::

::: {.proof}
在 `InfiniteMinimalCertifiedSupports.result` 中，显式构造命题公式域 $\mathrm{Formula}$ 上的可数证明字母表 $\mathrm{Nat} \times \mathrm{Bool}$，定义根公式序列 $a(n) = (\mathrm{atom}(n+1) \to \mathrm{atom}(n+1))$ 与目标重言式 $q = (\neg\mathrm{atom}\,0 \to \neg\mathrm{atom}\,0)$，令证明核 $\mathrm{kernel}$ 在见证 $(n, \mathrm{false})$ 下无前提接受根 $a(n)$，在见证 $(n, \mathrm{true})$ 下以 $\{a(n)\}$ 为唯一引用前提接受目标 $q$。

首先验证该核满足可靠性、认证支集存在性与无矛盾性（`source_laws : SourceLaws kernel`）。其次，对每个 $n \in \mathbb{N}$，二元集 $\operatorname{pair}(n) = \{a(n), q\}$ 均具有严格坐标 $(a(n) \mapsto 0, q \mapsto 1)$ 的无环认证证书（`pair_certificate`），且任何包含 $q$ 的合法认证支集 $S$ 都必须包含其见证所引用的某个根 $a(m)$（`forced_root`），故 $\operatorname{pair}(n)$ 是包含极小支集（`pair_minimal`）。最后由 $n \mapsto \operatorname{pair}(n)$ 的单射性（`pair_injective`）及 `Set.infinite_of_injective_forall_mem` 证明 $\operatorname{minimalSupports}(\mathrm{kernel}, q)$ 为无穷集，直接反驳 $\mathrm{claim}$。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch01-s01-twelve-nidanas-downset-and-minimal-cut title="手算算例：十二因缘有向无环偏序的下集闭包与双路径生死支集的单点剥离检验"}
考虑十二因缘（*dvādaśa-nidānāni*）的经典有向链 $V = \{v_1, v_2, \dots, v_{12}\}$（$v_1=\text{无明}, v_2=\text{行}, v_3=\text{识}, v_4=\text{名色}, v_5=\text{六入}, v_6=\text{触}, v_7=\text{受}, v_8=\text{爱}, v_9=\text{取}, v_{10}=\text{有}, v_{11}=\text{生}, v_{12}=\text{老死}$），单步条件边为 $E = \{(v_i, v_{i+1}) \mid 1 \le i \le 11\}$，并在“受（$v_7$）$\to$ 取（$v_9$）”之间增加一条旁通助缘支（代表由苦受经嗔恚习气 $v_{8'}$ 触发执取的并行路径）：

1. **偏序与 Alexandrov 特化下集计算**：
   由于所有有向边均严格递增下标，图中不存在任何非空有向闭环，满足 $\operatorname{AcyclicEdge}(E)$。由 [@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization]（第 (1) 款），$\operatorname{Reachable}(E)$ 构成偏序。在 $\operatorname{upperSetTopology}(\operatorname{Reachable}(E))$ 下，取节点 $v_8$（爱），其极小开邻域为下游果法锥 $\operatorname{upset}(v_8) = \{v_8, v_9, v_{10}, v_{11}, v_{12}\}$；由 [@thm-rel-ch01-s01-acyclic-reachability-and-alexandrov-specialization]（第 (4) 款），单点集 $\{v_8\}$ 的拓扑闭包恰好是其逆向因缘下集：
   $$
   \overline{\{v_8\}} = \operatorname{downset}(v_8) = \{v_1, v_2, v_3, v_4, v_5, v_6, v_7, v_8\}.
   $$
2. **单点剥离极小性检验与最小截断割集**：
   聚焦于从“触（$v_6$）”到“有（$v_{10}$）”的局部生起子网，设候选可干预条件源为 $\mathrm{Source} = \{v_6, v_7, v_8, v_{8'}, v_9\}$，其中果法 $v_{10}$ 生起当且仅当支集包含贪爱路径 $S_1 = \{v_6, v_7, v_8, v_9\}$ 或嗔习路径 $S_2 = \{v_6, v_7, v_{8'}, v_9\}$。
   对 $S_1$ 施行 [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality]（第 (1) 款）的单点剥离检验：分别抹去 $v_6, v_7, v_8, v_9$ 中的任一元素，剩余三元集既不包含 $S_1$ 也不包含 $S_2$，故 $S_1$ 满足 $\operatorname{DeletionMinimalSupport}$，从而必为全局包含极小支集（同理 $S_2$ 亦然）。
   根据 [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality]（第 (2) 款），任何单元素集 $\{v_6\}$（守护根门/断触）、$\{v_7\}$（正念观受）或 $\{v_9\}$（断取）均落入交集 $S_1 \cap S_2 = \{v_6, v_7, v_9\}$，构成基数为 $1$ 的最小源割集（$\operatorname{proofResilience} = 1$）；而若仅断贪爱 $R = \{v_8\}$ 却不断嗔习 $v_{8'}$，则 $R \cap S_2 = \emptyset$，不能构成源割集。
   在路径层面复核：以无明 $v_1$ 为溯源起点，从 $v_1$ 到 $v_{10}$ 恰有两条有向路径，分别经过 $v_8$ 与 $v_{8'}$，二者都经过 $v_1, \dots, v_7$ 与 $v_9$。由 [@thm-rel-ch01-s01-deletion-minimality-and-canonical-cutset-duality]（第 (3) 款，此处 $u \neq v_{10}$），一个节点在 $v_1$ 处支配 $v_{10}$，当且仅当删去它后 $v_{10}$ 从 $v_1$ 不可达。删去 $v_6, v_7, v_9$ 中任一支，两条路径同时中断，故三者都支配 $v_{10}$；删去 $v_8$ 后路径 $v_1 \to \cdots \to v_7 \to v_{8'} \to v_9 \to v_{10}$ 依然存在，删去 $v_{8'}$ 后贪爱路径依然存在，故 $v_8$ 与 $v_{8'}$ 都不支配 $v_{10}$。限于候选源 $\mathrm{Source}$，两种视角给出同一组单点断灭方案 $\{v_6\}, \{v_7\}, \{v_9\}$；$\mathrm{Source}$ 之外的上游支 $v_1, \dots, v_5$ 同样支配 $v_{10}$，只是不在本例的候选源中。

:::

::: {.remark #rem-rel-ch01-s01-assaji-kaccanagotta-sutta-philology title="文献考据：马胜比丘《缘起法颂》与《相应部·迦旃延氏经》的顺逆中道"}
本节的形式化定理与两处早期佛教核心经典形成了严密的义理对应：

1. **马胜比丘《缘起法颂》（*Assaji's Verse*, *Vinaya Mahāvagga* I.23.5）**：
   巴利律藏《大品》（Vin I 40）记载马胜比丘为舍利弗所说之偈：“诸法从因生，如来说其因；彼法亦因灭，是大沙门说（*Ye dhammā hetuppabhavā, tesaṃ hetuṃ tathāgato āha; tesañ ca yo nirodho, evaṃvādī mahāsamaṇo*）。”此偈在全亚洲佛教考古中被尊为“法身舍利偈”。其中“如来说其因”对应在 Alexandrov 依赖拓扑中求解果法 $x$ 的逆向特化闭包 $\overline{\{x\}} = \operatorname{downset}(x)$（`specializes_iff_reverse`）并识别其缺一不可的极小支集（`inclusionMinimal_iff_deletionMinimal`）；“彼法亦因灭”则对应命中全部极小支集的源割集对偶（`source_cutset_inclusion_minimal_hitting_duality`）。
2. **《相应部·因缘相应·迦旃延氏经》（*Kaccānagotta-sutta*, SN 12.15, SN II 17）**：
   佛陀对迦旃延尊者说：“世人多依于二：或依于有（常见），或依于无（断见）。迦旃延！若以正慧如实知见世间集者，则于世间不生无见；若以正慧如实知见世间灭者，则于世间不生有见……如来离于二边，说于中道：所谓此有故彼有，此生故彼生，谓缘无明有行，乃至纯大苦聚集；无明灭则行灭，乃至纯大苦聚灭。”在我们的形式化模型中，这一“离于断常的中道”得到了清晰的拓扑表述：诸法既非脱离下集闭包 $\operatorname{downset}(x)$ 而自存的常住孤立点（破常见），亦非无顺向上集开邻域 $\operatorname{upset}(x)$ 的虚无断灭（破断见），而是完全由无环可达偏序与支集—割集对偶所刻画的条件拓扑结构。

:::
