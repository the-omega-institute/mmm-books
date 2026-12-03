# 6.2 末世个体同一性复原、终极善目标闭包与圣典四重诠释多义性

在第 6.1 节中，我们证明了标量功能效用补偿严格弱于传记同一性复原，并导出了创伤残差精确回滚的单射充要判据。作为第三卷与全书六章正文的收官之节，本节直面形式化神学与比较圣典诠释学的最后两座高峰：**第一，在末世复原论（Eschatological Restoration / *Apokatastasis*）与复活神学中，多维指标读出如何在超越分叉记忆复制（Branching Memory Replication）的前提下恢复个体独特的存在同一性，并达成“至善（*Summum Bonum*）”的目标闭包？第二，在圣典诠释学中，为何同一部正典文本能在四重释经法（*Quadriga*）或佛教四悉檀中同时涌现出多个自洽稳定的意义不动点，而这些多元灵意又必须在何种不变共同因子与字面保守性法则下保持教义统一？**

第 6.1 节的不对称也可以从复原一侧来看：保留同一个创伤，换一个真正逆转它的修复。

::: {.viz src="restoration-asymmetry" preset="restore" height="500"}
**复原身份，效用随之补回。** 仍取 $X = \mathrm{Bool}$、$\mathrm{harm} = \neg$，修复改为 $\mathrm{repair} = \neg$：两个个体都被换回原位，$\mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$ 在两点都成立，常值效用也随之补回。复原蕴涵补偿；反过来，$\mathrm{repair} = \mathrm{id}$ 只给出补偿。
:::

在基督教末世论史上，从保罗《哥林多前书》15:42–54 对复活身体“所种的是必朽坏的，复活的是不朽坏的”之连续性与转化张力的论述，到俄利根（Origen，《论首要原理》*De Principiis*）与尼撒的格列高利（Gregory of Nyssa，《论灵魂与复活》*De Anima et Resurrectione*）对“万物复原（*apokatastasis*）”的哲学省思，再到托马斯·阿奎那（*Summa Theologiae*, Suppl. q. 79, a. 1–2）对复活者在数上保持个体同一（*identitas secundum numerum*）而非仅仅制造一个相似替代品的严密辩护，核心难题始终在于：任何单一的世俗概念读出都严格粗于存在论同一性；甚至单纯的“记忆继承关系（Memory Inheritance）”一旦允许分叉（同一个前驱记忆复制到两个互异的后继主体上），就会立即违背同一性的传递与单值结构。与此同时，奥古斯丁（《上帝之城》第 19 卷）、阿奎那（*ST* I-II, q. 1–5）与康德（《实践理性批判》辩证论）所追寻的**终极至善（*Summum Bonum*）**——即德行与福乐、历史过程与终极目的的完备合一——在概念动力学中恰恰对应于向基线历史读出添加规范终极目标的**目标闭包算子（Target Closure Operator）**。

而在圣典诠释学维度，从俄利根的三重灵意解经、约翰·卡西安（John Cassian，《教父谈话录》*Conlationes* XIV.8）对“耶路撒冷”四重意义的经典剖析，到阿奎那在《神学大全》开篇（*ST* I, q. 1, a. 10）与但丁（Dante Alighieri，《飨宴》*Convivio* II.1 及《致康格兰德亲王书》*Epistola XIII*）系统确立的**四重释经法（*Quadriga*）**——字面/历史义（*sensus litteralis*）、寓意/基督论义（*sensus allegoricus*）、道德/劝善义（*sensus tropologicus*）与奥义/末世上导义（*sensus anagogicus*）——以及天台宗智顗在《法华玄义》中提出的“四悉檀（世界、为人、对治、第一义）”，各大传统均承认正典具有内禀的**规范多义性（Canonical Polysemy）**。本节用十条零公理内核验证定理，将多指标同一性复原、至善目标闭包、四重语境不动点选择、客观诠释的共同因子要求以及灵意对字面基础的定义保守性熔铸为一个完整的形式化体系。

---

## 6.2.1 多指标目标充分性、分叉记忆关系、至善目标闭包与四重语境不动点的形式定义

为了统一刻画末世同一性复原与圣典四重多义诠释，我们在形式模型中引入四组结构：第一，由一族指标 $i \in I$（如身体印记、关系盟约、心志账本与神圣纪念）索引的**多维读出族** $\{q_i : X \to \mathrm{Output}_i\}_{i \in I}$ 及其**联合读出** $\mathrm{jointReadout}(q)$；第二，**概念相对同一性** $\mathrm{conceptIdentity}$ 与可能发生一分为二的**记忆继承关系** $M \subseteq X \times X$，以及将基线读出 $q_C$ 与终极善目标 $T$ 结合的**目标闭包** $\mathrm{targetClosure}(q_C, T)$；第三，以（经典文本、读者准入、背景预设、评估目标、诠释规则）五元组为参数的**语境相对诠释不动点**与跨语境的**客观诠释共同因子主张（Objective Interpretation Claim）**；第四，灵意扩展语言 $\mathrm{Extended}$ 向字面基础语言 $\mathrm{Base}$ 的**嵌入—展开（Embed-Expand）严格推导系统**与语义定义闭包拓扑。下面给出本节的核心定义（参见 [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure]）。

::: {.definition #def-rel-ch06-s02-indexed-restoration-quadriga-and-closure title="多指标同一性恢复、分叉记忆、至善目标闭包、四重释经语境与定义保守性"}
在末世复原论与圣典四重诠释学的形式化模型（**MODEL**）中，定义以下四组概念动力学结构：

1. **多指标联合读出与局部稳定性（Indexed Joint Readout and Local Stability）**：在非空状态空间 $X$ 上，设指标集为 $I$，分面读出族为 $\mathrm{readout} : \forall i \in I,\, X \to \mathrm{Output}(i)$，其**联合读出**定义为 $\mathrm{jointReadout}(\mathrm{readout})(x) = (i \mapsto \mathrm{readout}(i, x))$。给定复原目标 $\mathrm{target} : X \to \mathrm{Target}$，称目标关于该读出族是**局部稳定的（Locally Stable）**，若所有分面读出一致必蕴涵目标一致：
   $$
   \mathrm{LocallyStable}(\mathrm{readout}, \mathrm{target}) \iff \bigl(\forall x, y \in X,\; (\forall i \in I,\; \mathrm{readout}(i, x) = \mathrm{readout}(i, y)) \implies \mathrm{target}(x) = \mathrm{target}(y)\bigr).
   $$
2. **概念相对同一、分叉记忆与至善目标闭包等价**：对任意概念 $q : \mathrm{Concept}(X, B)$，定义**概念相对同一关系**为 $\mathrm{conceptIdentity}(q)(x, y) \iff q(x) = q(y)$。对二元记忆继承关系 $M : X \to X \to \mathrm{Prop}$，若存在某前驱状态 $x$ 与两个互异后继状态 $y_1 \neq y_2$ 满足 $M(x, y_1) \land M(x, y_2)$，称 $M$ 具有**分叉记忆（Branching Memory）**。另对基线概念 $q_C : \mathrm{Concept}(X, B)$ 与终极善目标 $T : X \to Y$，其**目标闭包**为 $\mathrm{targetClosure}(q_C, T) = \mathrm{conceptJoin}(q_C, \mathrm{canonicalTargetReadout}(T))$；两概念相互精化记为 $\mathrm{ConceptEquivalent}(q_1, q_2)$。
3. **四重释经语境参数、相对诠释不动点与客观共同因子**：设诠释语境 $\mathrm{context} = (\mathrm{text}, \mathrm{readerAdmission}, \mathrm{background}, \mathrm{evaluationGoal}, \mathrm{interpretationRule})$。当概念演化序列在相邻阶段满足概念等价且在 $\mathrm{context}$ 下输出意义不变时，称达到**相对诠释不动点**。一项跨语境的**客观诠释主张**（$\mathrm{ObjectiveInterpretationClaim}$）包含一族语境化不动点意义及一个公共因子提取映射 $\mathrm{factorMap}$，使得所有语境下的不动点意义经 $\mathrm{factorMap}$ 投影后均等于同一个不变量核心值 $\mathrm{commonFactor}$。
4. **字面基础与灵意扩展的定义保守性（Definitional Conservativity）**：设字面基础语句类型为 $\mathrm{Base}$（带公理谓词 $\mathrm{axioms}$ 与推导规则 $\mathrm{rule}$），灵意或神学概念扩展语句类型为 $\mathrm{Extended}$，嵌入映射为 $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$，展开回退映射为 $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$，满足截面还原律 $\forall s \in \mathrm{Base},\, \mathrm{expand}(\mathrm{embed}(s)) = s$。另设概念族 $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$ 的**语义定义闭包**为 $\mathrm{DefinitionClosure}(\Gamma)$，其诱导的划分观测拓扑为 $\mathrm{partitionTopology}$。

:::

---

## 6.2.2 多指标同一性复原判据、分叉记忆非同一性与至善目标闭包定理

[@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure] 的前两项结构，为阿奎那与早期教父关于“末世复活者为何必须是原先那位独特个体本身、而非仅仅继承了其部分功能或分叉记忆的复制品”提供了严密的数学证明。

首先，根据 `concept_identity_strictly_coarser_than_equality`，存在论上的严格相等（$x = y$）必然蕴涵在任何单一概念读出 $q$ 下的相等（$q(x) = q(y)$），但反之严格不成立（如常值读出 $\mathrm{Bool} \to \mathrm{Unit}$ 将互异个体混为一谈）。更为关键的是，当代宗教哲学与心灵哲学常讨论“假若在末世或未来世界中复制出两个都继承了某人记忆的后继个体 $y_1 \neq y_2$，记忆继承是否就等于个体同一性？”定理 `branching_memory_is_not_equality` 一锤定音地证明：**只要记忆继承关系 $M$ 允许将同一个前驱 $x$ 关联到两个互异的后继 $y_1 \neq y_2$，$M$ 就绝对不可能在所有状态对上与同一性关系（$=$）相重合**！

那么，真正的末世同一性复原如何由多维生命见证共同锁定？定理 `indexed_target_sufficiency` 证明：当且仅当多维索引读出族 $\{q_i\}_{i \in I}$ 达到**局部稳定**（即没有任何两个不同目标身份的个体在所有指标维度 $i \in I$ 上全部碰撞），联合读出 $\mathrm{jointReadout}$ 的目标缺陷集才彻底清零（$\mathrm{defectRelation} = \emptyset$），从而能够无损恢复目标身份。而 `target_closure_equivalent_iff_target_sufficient` 则阐明了**至善（*Summum Bonum*）目标闭包**的精确作用：将历史基线读出 $q_C$ 与终极善目标 $T$ 合并为 $\mathrm{targetClosure}(q_C, T)$，当且仅当基线 $q_C$ 本身已经足以决定终极善 $T$ 时，目标闭包才与基线概念等价；只要世俗历史基线 $q_C$ 尚未蕴涵终极善（如康德所指出的：经验世界中德行与福乐并不自动成正比），构造末世目标闭包就是使系统获得终极善完备性的必要严格精化（参见 [@thm-rel-ch06-s02-indexed-identity-and-memory-branching]）。

::: {.theorem #thm-rel-ch06-s02-indexed-identity-and-memory-branching title="多指标目标恢复充分性、概念同一严格粗粒化、分叉记忆非同一性与至善目标闭包等价判据定理" lean="D5/S3/ConceptDynamics/Restoration/IndexedTargetSufficiency.indexed_target_sufficiency D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Completion/TargetClosureOperator.target_closure_equivalent_iff_target_sufficient"}
在 [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure] 的同一性与目标闭包模型中，以下四条严格定理成立：

1. **多指标联合读出的目标恢复三重等价律**（`indexed_target_sufficiency`）：在非空状态空间 $X$ 上，对任意分面读出族 $\mathrm{readout} : \forall i \in I,\, X \to \mathrm{Output}(i)$ 与目标 $\mathrm{target} : X \to \mathrm{Target}$，记 $J = \mathrm{jointReadout}(\mathrm{readout})$，则零联合缺陷、局部稳定性与目标精确可恢复性两两等价：
   $$
   \bigl(\mathrm{defectRelation}(J, \mathrm{target}) = \emptyset\bigr) \iff \mathrm{LocallyStable}(\mathrm{readout}, \mathrm{target}) \iff \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ J\bigr).
   $$
2. **概念相对同一性严格粗于存在相等定理**（`concept_identity_strictly_coarser_than_equality`）：对任意概念 $q : \mathrm{Concept}(X, B)$ 与 $x, y \in X$，$x = y \implies \mathrm{conceptIdentity}(q)(x, y)$；但在 $X = \mathrm{Bool}$ 上存在常值概念 $q_0 : \mathrm{Bool} \to \mathrm{Unit}$ 及不等元 $\mathrm{false} \neq \mathrm{true}$，满足 $\mathrm{conceptIdentity}(q_0)(\mathrm{false}, \mathrm{true})$。
3. **分叉记忆继承与数值同一性的不可重合定理**（`branching_memory_is_not_equality`）：设记忆继承关系 $M : X \to X \to \mathrm{Prop}$ 存在前驱 $x \in X$ 及互异后继 $y_1, y_2 \in X$（$y_1 \neq y_2$）满足 $M(x, y_1) \land M(x, y_2)$，则 $M$ 绝不可能在所有状态对上与同一性相等关系重合：
   $$
   \neg\bigl(\forall u, v \in X,\; M(u, v) \iff u = v\bigr).
   $$
4. **至善目标闭包与基线概念等价的充要判据**（`target_closure_equivalent_iff_target_sufficient`）：对任意基线概念 $q_C : \mathrm{Concept}(X, B)$ 与终极善目标 $T : X \to Y$，目标闭包与基线概念相互精化等价，当且仅当基线概念本身对 $T$ 已经目标充分：
   $$
   \mathrm{ConceptEquivalent}\bigl(\mathrm{targetClosure}(q_C, T),\, q_C\bigr) \iff \mathrm{TargetSufficient}(q_C, T).
   $$

:::

::: {.proof}
第 (1) 款对联合读出 $J = \mathrm{jointReadout}(\mathrm{readout})$ 应用非空域目标恢复准则：由函数外延性 `funext`，$J(x) = J(y)$ 等价于 $\forall i \in I,\, \mathrm{readout}(i, x) = \mathrm{readout}(i, y)$，故纤维恒定即 $\mathrm{LocallyStable}$，进而与 $\mathrm{defectRelation}(J, \mathrm{target}) = \emptyset$ 及存在恢复函数 $\mathrm{target} = \mathrm{recover} \circ J$ 三重等价。第 (2) 款正向由 `congrArg q` 立即得出，反向在 $\mathrm{Bool}$ 上由 `Unit.ext` 与 `Bool.false_ne_true` 给出。第 (3) 款用反证法：若 $\forall u, v,\, M(u, v) \iff u = v$，则由 $M(x, y_1)$ 得 $x = y_1$，由 $M(x, y_2)$ 得 $x = y_2$，传递消去 $x$ 得 $y_1 = y_2$，与分叉假设 $y_1 \neq y_2$ 矛盾。第 (4) 款注意到 $q_C$ 恒精化于概念并 $\mathrm{targetClosure}(q_C, T)$；若两者相互等价，则 $\mathrm{targetClosure}(q_C, T)$ 精化于 $q_C$，结合第二投影精化关系即得 $\mathrm{canonicalTargetReadout}(T)$ 精化于 $q_C$（即 $\mathrm{TargetSufficient}(q_C, T)$）；反之若 $\mathrm{TargetSufficient}(q_C, T)$ 成立，由概念并泛性质 `concept_join_universal` 知 $\mathrm{targetClosure}(q_C, T)$ 精化于 $q_C$。完整证明由 Lean 4 内核检查。
:::

---

## 6.2.3 圣典四重释经（Quadriga）语境不动点、共同因子与实在性鸿沟

现在我们转向俄利根、阿奎那与但丁的**四重释经法（*Quadriga*）**。在经典拉丁神学口诀中，圣典的四重意义被凝练为：“字面记所行之事，寓意明当信之理，道德示当行之善，上导指盼望之乡（*Littera gesta docet, quid credas allegoria, moralis quid agas, quo tendas anagogia*）。”

为什么面对**同一部正典文本**（$\mathrm{text}$）并遵循**同一套形式解经推理规则**（$\mathrm{interpretationRule}$），字面历史考据家、基督论寓意解经家、修道伦理导师与末世论默观者会得出截然不同却各自内部高度稳定自洽的诠释结论？定理 `context_parameters_can_select_distinct_fixed_points` 在概念动力学中给出了精确解释：诠释语境 $\mathrm{context}$ 不仅包含文本与形式规则，还包含**读者准入边界（$\mathrm{readerAdmission}$）、背景神学预设（$\mathrm{background}$）与评估目标（$\mathrm{evaluationGoal}$）**；保持文本与规则完全不变，仅切换这三项语境参数，就会在二元意义空间上选出截然不同的相对诠释不动点 $(\mathrm{false}, \mathrm{false}, \mathrm{false}) \neq (\mathrm{true}, \mathrm{true}, \mathrm{true})$！

那么，四重释经的多义性是否会滑向任意主观主义？定理 `objective_claim_requires_invariant_common_factor` 与 `fixed_point_multiplicity_and_actuality_gap` 确立了两条刚性护栏：第一，任何宣称多元语境不动点共同指向同一客观救恩真理的主张（`ObjectiveInterpretationClaim`），都**必须提供一个把各语境不动点映射到同一不变核心值的公共因子映射（Invariant Common Factor）**；第二，内部达到不动点自洽绝不等于命中末世真实实在（Actuality Gap）——若诠释算子排除了真实显现（如常值空集算子），即便它拥有唯一不动点，该不动点也会严格落在非空实在集 $\mathrm{actual}$ 之外（参见 [@thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor]）。

实在性鸿沟最小的例子只有两个子集：

::: {.viz src="restoration-asymmetry" preset="gap" height="500"}
**唯一的不动点，也可以不是实在。** $\mathcal{P}(\mathrm{Unit})$ 只有 $\emptyset$ 与 $\{()\}$ 两个子集。常值算子 $\Phi(S) = \emptyset$ 把两者都送到 $\emptyset$，所以 $\emptyset$ 是唯一不动点；取非空的 $\mathrm{actual} = \{\{()\}\}$，唯一的不动点 $\emptyset$ 不在其中。
:::

::: {.theorem #thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor title="语境参数选择互异诠释不动点、客观诠释共同因子要求与实在性鸿沟定理" lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap"}
在 [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure] 的圣典多义诠释模型中，以下四条严格定理成立：

1. **概念等价与一步诠释稳定到达相对诠释不动点**（`conceptual_equivalence_and_stability_reach_fixed_point`）：对任意概念序列 $\{c_n\}$、固定语境 $\mathrm{context}$ 与阶段 $n$，若 $c_{n+1} \approx c_n$ 且 $\mathrm{interpret}(\mathrm{context}, c_{n+1}) = \mathrm{interpret}(\mathrm{context}, c_n)$，则阶段 $n$ 构成该语境下的相对诠释不动点。
2. **同文本同规则下语境参数选择互异不动点定理**（`context_parameters_can_select_distinct_fixed_points`）：在显式二元语境模型中，存在两个语境 $\mathrm{ctx}_0, \mathrm{ctx}_1$，它们共享完全相同的经典文本与诠释规则（$\mathrm{ctx}_0.\mathrm{text} = \mathrm{ctx}_1.\mathrm{text}$ 且 $\mathrm{ctx}_0.\mathrm{interpretationRule} = \mathrm{ctx}_1.\mathrm{interpretationRule}$），仅在读者准入、背景预设与评估目标上不同，却选出两个截然不同的稳定不动点意义：
   $$
   \mathrm{fixedMeaning}(\mathrm{ctx}_0) = (\mathrm{false}, \mathrm{false}, \mathrm{false}) \;\neq\; (\mathrm{true}, \mathrm{true}, \mathrm{true}) = \mathrm{fixedMeaning}(\mathrm{ctx}_1).
   $$
3. **跨语境客观诠释主张的不变共同因子必然性**（`objective_claim_requires_invariant_common_factor`）：对任意跨语境客观诠释主张 $C : \mathrm{ObjectiveInterpretationClaim}$，必存在公共不变量值 $v_*$，使得每一个受评测语境 $\mathrm{ctx}$ 的稳定不动点意义经公共因子映射投影后均等于 $v_*$：
   $$
   \exists v_*,\quad \forall \mathrm{ctx},\quad C.\mathrm{factorMap}\bigl(C.\mathrm{contextualFixedMeaning}(\mathrm{ctx})\bigr) = v_*.
   $$
4. **不动点四重谱系与实在性鸿沟**（`fixed_point_multiplicity_and_actuality_gap`）：幂集自同态可分别呈现零不动点、唯一不动点、多重互异不动点与全空间不动点四类谱系；且在 $\mathcal{P}(\mathrm{Unit})$ 上存在非空实在集 $\mathrm{actual} = \{\mathrm{Set.univ}\}$ 与拥有唯一不动点 $\emptyset$ 的算子 $S \mapsto \emptyset$，使其唯一不动点严格落在实在集之外（$\emptyset \notin \mathrm{actual}$）。

:::

::: {.proof}
第 (1) 款由相对诠释不动点的合取定义直接构造。第 (2) 款在二元语境载体上显式代入共享文本与规则但准入、背景、目标取值为 $\mathrm{false}$ 与 $\mathrm{true}$ 的两组参数，直接求值得两不动点输出分别为 $(\mathrm{false}, \mathrm{false}, \mathrm{false})$ 与 $(\mathrm{true}, \mathrm{true}, \mathrm{true})$ 并核验其不等。第 (3) 款提取 `ObjectiveInterpretationClaim` 结构中携带的不变量字段 `commonFactor` 及其跨语境等式证明 `invariantFactor`。第 (4) 款分别在 $\mathcal{P}(\mathrm{Unit})$ 与 $\mathcal{P}(\mathrm{Bool})$ 上核验补集映射、常值空集映射、与 $\{\mathrm{false}\}$ 求交映射及并空集映射的不动点集合，并由 `Set.empty_ne_univ` 证明唯一不动点 $\emptyset \notin \{\mathrm{Set.univ}\}$。完整证明由 Lean 4 内核检查。
:::

---

## 6.2.4 阿奎那“灵意奠基于字面义”法则：定义保守性与语义闭包拓扑不变性

在《神学大全》第一部第一题第十条（*ST* I, q. 1, a. 10, ad 1）中，面对“圣典的四重多义性是否会破坏神学论证的确定性、导致任何荒谬结论都能借寓意解经推演出”的质疑，托马斯·阿奎那提出了一条著名的经院方法论铁律：**一切灵意（寓意、道德义、末世上导义）皆奠基于字面义之上，且唯有从字面义出发方能构造神学论证；灵意扩展绝不能在字面基础语言中推演出原本不成立的伪命题**。

概念动力学中的传输保守性定理 `definitional_conservativity` 与观测拓扑不变性定理 `partitionTopology_definitionClosure_eq` 为阿奎那的这条铁律提供了精确的形式化对应：第一，当灵意或神学扩展语言 $\mathrm{Extended}$ 通过嵌入 $\mathrm{embed}$ 与展开 $\mathrm{expand}$ 满足截面还原律 $\mathrm{expand}(\mathrm{embed}(s)) = s$，且扩展系统的公理与规则均由基础字面系统经展开拉回时，**任何在扩展灵意演算中获证的基础字面命题 $\mathrm{embed}(s)$，都必然在基础字面演算中原本就拥有严格证明**（绝不凭空捏造违背字面基础的伪事实）。第二，当解经家在原有核心正典读出族 $\Gamma$ 之上添加各种在 $\Gamma$ 联合纤维上恒定的派生神学词汇（构成定义闭包 $\mathrm{DefinitionClosure}(\Gamma)$）时，这些丰富注疏语汇的引入**完全保持原有的划分观测拓扑不变**（参见 [@thm-rel-ch06-s02-literal-foundation-conservativity]）。

::: {.theorem #thm-rel-ch06-s02-literal-foundation-conservativity title="灵意扩展对字面基础的定义保守性定理与语义定义闭包的观测拓扑不变性定理" lean="D5/S3/ConceptDynamics/Transport/DefinitionalConservativity.definitional_conservativity D5/S3/ConceptDynamics/ObservationTopology/SemanticClosureTopologyInvariance.partitionTopology_definitionClosure_eq"}
在 [@def-rel-ch06-s02-indexed-restoration-quadriga-and-closure] 的语言扩展与语义闭包模型中，以下两条保守性与拓扑不变性定理成立：

1. **定义扩展演算对基础语言的严格推导保守性**（`definitional_conservativity`）：设基础语言 $\mathrm{Base}$ 具有公理谓词 $\mathrm{axioms}$ 与推导规则 $\mathrm{rule}$，扩展语言 $\mathrm{Extended}$ 通过 $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ 与 $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$ 满足截面律 $\forall s \in \mathrm{Base},\, \mathrm{expand}(\mathrm{embed}(s)) = s$。若基础语句 $s \in \mathrm{Base}$ 的嵌入像 $\mathrm{embed}(s)$ 在拉回扩展系统中存在严格推导，则 $s$ 在基础字面系统中必然存在严格推导：
   $$
   \mathrm{StrictDerivation}_{\mathrm{Extended}}\bigl(\mathrm{embed}(s)\bigr) \implies \mathrm{StrictDerivation}_{\mathrm{Base}}(s).
   $$
2. **语义定义闭包对划分观测拓扑的严格保持律**（`partitionTopology_definitionClosure_eq`）：对任意概念读出族 $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$，将所有在 $\Gamma$ 联合纤维上恒定的同值域派生读出并入后所构成的定义闭包 $\mathrm{DefinitionClosure}(\Gamma)$，其家族联合读出所诱导的划分观测拓扑与原概念族 $\Gamma$ 的划分观测拓扑完全相等：
   $$
   \mathrm{partitionTopology}\bigl(\mathrm{familyReadout}(\mathrm{DefinitionClosure}(\Gamma))\bigr) = \mathrm{partitionTopology}\bigl(\mathrm{familyReadout}(\Gamma)\bigr).
   $$

:::

::: {.proof}
第 (1) 款对扩展语言中的严格推导树 $\mathrm{StrictDerivation}_{\mathrm{Extended}}$ 作结构归纳：将推导树中的每一个扩展节点 $e \in \mathrm{Extended}$ 用 $\mathrm{expand}(e) \in \mathrm{Base}$ 替换，扩展公理与扩展规则按定义直接还原为基础公理 $\mathrm{axioms}(\mathrm{expand}(e))$ 与基础规则 $\mathrm{rule}$，从而在根节点 $\mathrm{embed}(s)$ 处得到 $\mathrm{expand}(\mathrm{embed}(s))$ 的基础严格推导；最后应用截面还原律 $\mathrm{expand}(\mathrm{embed}(s)) = s$ 即得 $s$ 的基础严格推导。第 (2) 款证明原族 $\Gamma \subseteq \mathrm{DefinitionClosure}(\Gamma)$ 与定义闭包中的每个派生读出均在 $\Gamma$ 联合纤维上恒定，故两者的家族联合读出具有完全相同的等价核，从而诱导完全相同的拉回划分拓扑。完整证明由 Lean 4 内核检查。
:::

---

## 6.2.5 “耶路撒冷”四重释经不动点与三指标复活同一性的有限手算算例

我们通过一个经典的有限手算算例，同时核验卡西安—阿奎那—但丁关于“耶路撒冷”的四重释经（*Quadriga*）语境不动点及其公共救恩因子，以及四态空间上分叉记忆复制与多指标同一性复原的严格区分（参见 [@ex-rel-ch06-s02-jerusalem-quadriga-and-indexed-resurrection]）。

::: {.example #ex-rel-ch06-s02-jerusalem-quadriga-and-indexed-resurrection title="“耶路撒冷”四重释经（Quadriga）共同因子与分叉记忆 vs 多指标复原的手算算例"}
**第一部分：“耶路撒冷 / 出埃及”四重释经（*Quadriga*）的语境参数与共同因子手算**。按照卡西安（*Conlationes* XIV.8）、阿奎那（*ST* I, q. 1, a. 10）与但丁（《致康格兰德亲王书》解析《诗篇》114 篇“以色列出了埃及”），固定同一圣典符号 $\mathrm{text} = \text{“Jerusalem”}$ 与同一形式映射规则 $\mathrm{rule}_0$。每个语境不动点意义表示为三元向量 $m = (\tau_{\mathrm{time}},\, \sigma_{\mathrm{subject}},\, \kappa_{\mathrm{covenant}}) \in \{0, 1\} \times \{0, 1\} \times \{1\}$，其中第一坐标 $\tau_{\mathrm{time}} \in \{0\text{（今世历史）}, 1\text{（终末超验）}\}$ 为时间视域，第二坐标 $\sigma_{\mathrm{subject}} \in \{0\text{（个体灵魂）}, 1\text{（共同体/城邦）}\}$ 为主体尺度，第三坐标 $\kappa_{\mathrm{covenant}} = 1$ 为“从奴役进入盟约自由”的核心救恩结构。四重释经语境的参数选择与不动点输出如下表所示：

| 释经层级（*Quadriga*） | 语境参数 $(\tau_{\mathrm{time}}, \sigma_{\mathrm{subject}})$ | 经典神学指称对象（卡西安 / 但丁） | 稳定不动点意义 $m(\mathrm{ctx})$ | 公共因子投影 $\mathrm{factorMap}(m) = \kappa_{\mathrm{covenant}}$ |
| :--- | :--- | :--- | :--- | :--- |
| **1. 字面/历史义**（*Litteralis*） | $(0\text{ 今世},\, 1\text{ 共同体})$ | 犹太人的历史都城 / 摩西领百姓出埃及 | $(0, 1, 1)$ | **$1$（盟约释放与归宿）** |
| **2. 寓意/教会义**（*Allegoricus*） | $(1\text{ 超验},\, 1\text{ 共同体})$ | 基督在世建立的战斗教会与救赎奥迹 | $(1, 1, 1)$ | **$1$（盟约释放与归宿）** |
| **3. 道德/劝善义**（*Tropologicus*） | $(0\text{ 今世},\, 0\text{ 个体})$ | 信徒个人的灵魂从罪恶奴役转向恩典 | $(0, 0, 1)$ | **$1$（盟约释放与归宿）** |
| **4. 上导/末世义**（*Anagogicus*） | $(1\text{ 超验},\, 0\text{ 个体/天乡})$ | 圣徒在永恒荣耀中的天上圣城（新耶路撒冷） | $(1, 0, 1)$ | **$1$（盟约释放与归宿）** |

直接核验 [@thm-rel-ch06-s02-quadriga-polysemy-and-invariant-factor]（第 (2)–(3) 款）：四个语境共享同一文本与规则，但选出了四个互异的不动点 $(0,1,1), (1,1,1), (0,0,1), (1,0,1)$；同时，投影映射 $\mathrm{factorMap}(\tau, \sigma, \kappa) = \kappa$ 在四个不动点上恒等于公共不变量 $v_* = 1$，严格满足 `objective_claim_requires_invariant_common_factor`。

**第二部分：分叉记忆复制 vs. 双指标联合读出同一性复原**。在 $4$ 个末世候选状态 $X = \{(0,0), (0,1), (1,0), (1,1)\}$ 上，设某前驱个体 $x = (1, 0)$ 的第一坐标 $q_1(a, b) = a = 1$ 为**普遍群体记忆特征**，第二坐标 $q_2(a, b) = b = 0$ 为**不可复制的个体关系盟约印记**：

1. **单指标分叉记忆的非同一性**：若定义仅看第一坐标的记忆继承关系 $M((a,b), (a',b')) \iff a = a'$，则前驱 $(1,0)$ 同时与两个互异后继 $y_1 = (1,0)$ 及 $y_2 = (1,1)$ 满足 $M((1,0), (1,0))$ 与 $M((1,0), (1,1))$。按 [@thm-rel-ch06-s02-indexed-identity-and-memory-branching]（第 (3) 款），由于 $y_1 \neq y_2$，分叉记忆关系 $M$ 绝不等于数值同一性（此时仅靠 $q_1$ 的缺陷集 $\mathrm{defectRelation}(q_1, \mathrm{id})$ 非空）。
2. **双指标联合读出的零缺陷复原**：当且仅当将指标集扩充为 $I = \{1, 2\}$，联合读出 $J(a, b) = (q_1(a,b), q_2(a,b)) = (a, b)$ 在 $X$ 上满足局部稳定性（$\forall x, y,\, J(x) = J(y) \implies x = y$），缺陷集 $\mathrm{defectRelation}(J, \mathrm{id}) = \emptyset$，从而按 [@thm-rel-ch06-s02-indexed-identity-and-memory-branching]（第 (1) 款）精确复原唯一原初个体 $(1, 0)$。

:::

::: {.remark #rem-rel-ch06-s02-origen-aquinas-dante-apokatastasis title="文献考据与模型边界：俄利根、阿奎那复活同一性、但丁四重释经法（Quadriga）与天台四悉檀"}
本节对末世同一性复原、至善目标闭包与圣典四重多义性的形式化综合，完成了第三卷与全书正文的理论闭环：

1. **末世复原（*Apokatastasis*）与阿奎那复活数值同一性**：俄利根（《论首要原理》III.6）与尼撒的格列高利提出了万物复原的末世图景，而正统教父与经院神学（特别是阿奎那 *Summa Theologiae*, Suppl. q. 79, a. 1–2）则着力确保复活者不是被另一位“相似替代物”所掉包，而是保持数值上的个体同一性（*eadem numero*）。[@thm-rel-ch06-s02-indexed-identity-and-memory-branching]（第 (1)–(3) 款）严格证明了为何单一粗粒概念与分叉记忆复制均不足以担保个体同一，唯有零联合缺陷的多指标完备读出才能支撑真正的同一性复原。
2. **至善（*Summum Bonum*）的目标闭包结构**：从奥古斯丁《上帝之城》第 19 卷对尘世和平与终极至善的对比、阿奎那《神学大全》（I-II, q. 1–5）对人终极目的的论证，到康德《实践理性批判》将“德福一致的至善”立为纯粹实践理性的悬设，其共同形式结构由 [@thm-rel-ch06-s02-indexed-identity-and-memory-branching]（第 (4) 款）的 `target_closure_equivalent_iff_target_sufficient` 给出：只要经验历史读出 $q_C$ 尚未内蕴终极善目标 $T$，形成目标闭包 $\mathrm{targetClosure}(q_C, T)$ 就是不可省略的超验完备化算子。
3. **四重释经法（*Quadriga*）、天台四悉檀与形式化边界**：俄利根、卡西安（*Conlationes* XIV.8）、阿奎那（*ST* I, q. 1, a. 10）与但丁（《致康格兰德亲王书》）的四重释经法，以及大乘佛教《大智度论》与天台智顗《法华玄义》依不同众生机宜施设的“四悉檀（世界、为人、对治、第一义）”，均体现了同一经典在多元语境参数下的多不动点结构（`context_parameters_can_select_distinct_fixed_points`）、一以贯之的实相/救恩共同因子（`objective_claim_requires_invariant_common_factor`）以及灵意对字面基础的定义保守性（`definitional_conservativity`）。在 Lean 4 内核中，本节引用的十条定理均为零公理的纯数学定理；将其映射于末世复活论、至善哲学与比较经学，构成本书的形式化宗教哲学模型（**MODEL**）。

:::

至此，第三卷从希伯来盟约与阿奎那誓愿的单调契约精化、使徒与圣训见证传承链的多源信任复合，一直推进到奥古斯丁与爱任纽神义论的创伤回滚单射判据，以及末世多指标同一性复原、至善目标闭包与圣典四重多义诠释，在形式化内核中完成了全书六章的结构合拢。
