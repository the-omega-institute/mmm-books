# 第四章 形而上学、同一性与因果：不可分辨者同一、操作本体论、局部粘合与反事实干预

在前三章中，我们从逻辑演算与对角线否定（[第一章](ch01-logic-and-foundations.md)）出发，考察了知识纤维、有界理性与信念修正（[第二章](ch02-epistemology-and-belief-revision.md)），并追溯了语言指称、诠释循环与定义逃逸的边界（[第三章](ch03-language-reference-and-interpretation.md)）。当语言与认知面向外部世界时，西方哲学最古老的核心领域——**形而上学（Metaphysics）**——便浮出水面：究竟什么是“同一事物”？一个理论承诺了哪些实体的存在？局部相容的现象片段能否拼合成统一的整体世界？而我们在经验中观察到的前后相继，又凭什么被称为“因果关系”？

本章将分析形而上学的四条主干脉络纳入统一的概念动力学与结构因果框架：

- 其一，莱布尼茨（Gottfried Wilhelm Leibniz）的同一律二分、帕菲特（Derek Parfit）的分支人格同一性悖论与多层级非还原论；
- 其二，蒯因（W. V. O. Quine）的本体论承诺判据、操作本体论（operational ontology）、属性束纤维分解与梅雷奥洛吉（mereology，部分—整体理论）中的层粘合阻断；
- 其三，休谟（David Hume）恒常联结规律论与康德（Immanuel Kant）《纯粹理性批判》“经验第二类比”的因果秩序之争；
- 其四，刘易斯（David Lewis）的可能世界反事实因果论、珀尔（Judea Pearl）的“观察—干预—反事实”三层因果阶梯，以及伍德沃德（James Woodward）的操纵主义（manipulationism）干预不变性理论。

## 4.1 莱布尼茨同一律、帕菲特分支阻断与多层非还原论

在《形而上学谈》（*Discourse on Metaphysics*, §9）与《莱布尼茨与克拉克论战书信》中，莱布尼茨提出了两条影响深远却逻辑地位截然不同的原理：

1. **同一者不可分辨原理（Indiscernibility of Identicals）**：若 $x = y$，则对于一切属性读出 $q$，必有 $q(x) = q(y)$；
2. **不可分辨者同一原理（Identity of Indiscernibles）**：若两个对象在所选属性族下具有完全相同的读出，则它们在数值上同一（$x = y$）。

在类型论中，给定状态载体 $X$ 与概念读出映射 $q : X \to C$，**相对于概念 $q$ 的同一关系**定义为：

$$
\mathrm{ConceptIdentity}(q)(x,y) :\Longleftrightarrow q(x) = q(y).
$$

这一关系天然满足自反性、对称性与传递性，因而是 $X$ 上的合法等价关系；然而，除非读出族 $q$ 对 $X$ 具有联合单射性（joint faithfulness），否则概念同一性严格粗于底层数值相等。例如，在最简单的布尔读出 $q : \mathrm{Bool} \to \mathrm{Unit}$ 下，$\mathrm{false}$ 与 $\mathrm{true}$ 在 $q$ 下不可分辨，却并非同一布尔值。这为马克斯·布莱克（Max Black, 1952）著名的“两个完全对称的铁球宇宙”思想实验提供了类型论解释：当概念读出仅记录内在关系对称属性时，两个不同个体完全可以落入同一概念纤维中。

这一区分直接澄清了当代形而上学中关于**跨时间持续（persistence）**与**人格同一性（personal identity）**的核心争论。帕菲特在《理与人》（*Reasons and Persons*, 1984）中借大脑半球分裂移植思想实验指出：若前驱状态 $x$ 同时与两个互异的后继状态 $y \neq z$ 保持心理连续性，那么连续性关系可以分支，但**严格的数值同一性绝不可能分支**：

$$
y \neq z \implies \neg(y = x \land z = x).
$$

一旦允许 $y = x$ 且 $z = x$，由相等关系的对称性与传递性将立即推出 $y = z$ 的矛盾。因此，帕菲特主张“在分裂中重要的不是数值同一性，而是心理连续性与关联性（Relation R）”，这在形式上对应于放弃单值相等而改用多值关系或商类追踪。

同一论证也击中了洛克（John Locke）《人类理解论》（第二版，1694，第二卷第二十七章）的记忆标准：“能把意识回溯到多远，人格就延伸到多远”。伯纳德·威廉姆斯（Bernard Williams, 1956）的复制论证指出，记忆继承在逻辑上允许两个后继者同等地继承同一前驱的记忆，因而不能拿来定义同一性。这一论证的数学骨架只需要关系的“右唯一性”：

::: {#thm-wphil-ch04-branching-memory-not-identity .theorem lean="D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_memory_is_not_equality D5/S3/ConceptDynamics/Identity/MemoryInheritanceNotIdentity.branching_not_right_unique" title="可分支的记忆继承关系不是数值同一定理"}
设 $M$ 为类型 $\mathrm{Person}$ 上的任意二元关系（$M(a, b)$ 读作“$b$ 继承 $a$ 的记忆”）。称 $M$ **允许分支**，若存在 $x, y, z$ 使 $M(x, y)$、$M(x, z)$ 且 $y \neq z$。若 $M$ 允许分支，则：

1. **记忆继承与数值同一不重合**（`branching_memory_is_not_equality`）：$\neg\big(\forall a, b,\ M(a, b) \leftrightarrow a = b\big)$；
2. **记忆继承不是右唯一的**（`branching_not_right_unique`）：并非对一切 $a, b, c$ 都有 $M(a, b) \land M(a, c) \implies b = c$。
:::

::: {.proof}
第 2 项把右唯一性施于分支见证，得到 $y = z$，与 $y \neq z$ 矛盾。第 1 项：若 $M$ 与相等重合，则 $M(a, b)$ 与 $M(a, c)$ 分别给出 $a = b$ 与 $a = c$，从而 $b = c$，即 $M$ 右唯一，与第 2 项矛盾。完整证明由 Lean 内核检查。
:::

定理 [@thm-wphil-ch04-branching-memory-not-identity] 只否定“记忆继承就是同一”，并不否定记忆继承可以作为同一性的证据，也不否定帕菲特所说的心理连续性才是“重要的东西”；后两点属于哲学诠释（`MODEL`），而不是这条定理的结论。

同理，在物理主义与特殊科学（心理学、生物学、社会学）的层际还原争论中（普特南 Hilary Putnam 与福多 Jerry Fodor 的多重可实现性论证），若高层状态空间 $S_j$ 向低层读出空间 $S_i$ 的投影 $p : S_j \to S_i$ 不是单射，则 $p$ 绝不存在左逆恢复映射 $r : S_i \to S_j$（$r \circ p = \mathrm{id}_{S_j}$）。更进一步，在任何包含两个相异规范值 $n_1 \neq n_2$ 的规范空间 $\mathrm{Norm}$ 上，必定存在两个各自在 $p$-纤维上逐点恒定（fiber-constant）却彼此相异的规范赋值 $q_1 \neq q_2$。

## 4.2 蒯因操作本体论、依值纤维属性束与局部层粘合阻断

蒯因在《论何物存在》（*On What There Is*, 1948）中提出“存在就是成为约束变元的值”（to be is to be the value of a bound variable），并在《本体论相对性》（*Ontological Relativity*, 1969）中补充了另一句格言：“没有同一性就没有实体”（no entity without identity）。当一门科学或形而上学理论不仅依赖静态观察 $q : \mathrm{State} \to \mathrm{Output}$，还允许通过操作集合 $A \subseteq \mathrm{Action}$ 对状态施加转移 $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 时，两个状态 $s_1, s_2$ 的**操作不可分辨性（action indistinguishability）**定义为对一切获准操作 $a \in A$ 均有 $q(\mathrm{act}(a, s_1)) = q(\mathrm{act}(a, s_2))$。当实验手段从原操作集 $A_0$ 扩张至 $A_1 \supseteq A_0$ 时，不可分辨关系呈严格反单调收缩：任何在某个新增操作 $a \in A_1 \setminus A_0$ 下产生相异观测输出的状态对，都会立即从不可分辨等价类中被剥离。

与此同时，传统的“实体—属性”之争在依值类型论中获得了精确的几何表达。洛克（John Locke）假定属性必须依附于某种不可知的“底层托盘”（substratum），而休谟与罗素（Bertrand Russell）的**属性束理论（bundle theory）**则主张个体由共现的属性束构成。给定概念读出 $q : X \to B$，每个属性值 $b \in B$ 上方的**概念纤维** $\mathrm{ConceptFiber}(q, b) := \{x : X \mid q(x) = b\}$ 收集了实现该属性束的全部载体实例，而总空间 $X$ 与依值总和类型（$\Sigma$-type）之间存在典范双射：

$$
X \simeq \sum_{b : B} \mathrm{ConceptFiber}(q, b), \qquad x \longmapsto \langle q(x), \langle x, \mathrm{rfl}\rangle \rangle.
$$

只有当每个已实现纤维都退化为单点集（即 $q$ 为单射）时，属性束本身才与个体严格一一对应；否则，纤维内部的余量正是同一属性束下的个体化残差（haecceitistic or realization residue）。

更进一步，在部分与整体的形而上学（mereology）中，我们常常只能掌握若干局部视域或成对变量之间的局部规律（local laws），并试图将它们“粘合”（gluing）为统一的全局世界状态。在范畴论与拓扑层论（sheaf theory）中，若预层满足层条件，则重叠区域上相容的局部截面唯一粘合为全局截面；但在一般的约束与概率结构中，**成对局部边缘相容绝不保证全局状态的存在**。正如下文定理与手算算例所示，三个布尔变量上的局部相等与相异约束可以在每一个单变量投影边缘上完全一致（均覆盖 $\{\mathrm{false}, \mathrm{true}\}$），却因奇环阻挫（frustration cycle）而不存在任何全局三元组状态。

::: {#def-wphil-ch04-relative-identity-and-scm-hierarchy .definition title="概念相对同一性、操作不可分辨核与布尔结构因果三层阶梯"}
设 $X, C$ 为类型，$q : X \to C$ 为概念读出映射。

1. **概念相对同一性与依值纤维**：定义二元关系 $\mathrm{ConceptIdentity}(q)(x,y) :\Longleftrightarrow q(x) = q(y)$；对任意基点 $b : C$，其依值纤维为子类型 $\mathrm{ConceptFiber}(q,b) := \{x : X // q(x) = b\}$。
2. **操作不可分辨关系**：给定动作集 $A \subseteq \mathrm{Action}$、状态转移 $\mathrm{act} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 与观测映射 $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$，定义：

   $$
   \mathrm{actionIndistinguishability}(A, \mathrm{act}, \mathrm{observe}) := \{(s_1, s_2) : \mathrm{State} \times \mathrm{State} \mid \forall a \in A,\ \mathrm{observe}(\mathrm{act}(a, s_1)) = \mathrm{observe}(\mathrm{act}(a, s_2))\}.
   $$

3. **确定性布尔结构因果模型（`DeterministicBoolSCM`）与珀尔三层算子**：一个确定性布尔结构因果模型 $M$ 由潜在结果响应函数 $M.\mathrm{outcome} : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Bool}$ 给出（第一个参数为外生个体单元 $u \in \mathrm{Bool}$，第二个参数为施加的干预处方 $x \in \mathrm{Bool}$）。在其上定义三层因果读出：
   - **反事实层（Counterfactual layer）** $\mathrm{CF}(M)(u, x_{\mathrm{fact}}, x_{\mathrm{alt}}) := M.\mathrm{outcome}(u, x_{\mathrm{alt}})$，完整记录每个固定外生单元 $u$ 在替代干预 $x_{\mathrm{alt}}$ 下的个体级反事实结果；
   - **干预层（Interventional layer）** $\mathrm{Int}(M)(x, y) := \mathbb{I}[M.\mathrm{outcome}(\mathrm{false}, x) = y] + \mathbb{I}[M.\mathrm{outcome}(\mathrm{true}, x) = y] \in \{0,1,2\}$，记录在两单元均匀总体上施加外科干预 $do(X = x)$ 后结果 $Y = y$ 的总体频数分布；
   - **观察层（Observational layer）** $\mathrm{Obs}(M)(y) := \mathrm{Int}(M)(\mathrm{false}, y)$，记录在已知事实基线处方 $X = \mathrm{false}$ 下观察到的结果边缘计数。
:::

::: {#thm-wphil-ch04-identity-operational-ontology-and-gluing .theorem lean="D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/StrictIdentityBranchImpossibility.strict_identity_branch_impossible D5/S3/ConceptDynamics/Identity/MultilayerIdentityInsufficiency.noninjective_layer_cannot_recover D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishability.action_expansion_shrinks_indistinguishability D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law D5/S3/ConceptDynamics/Fibers/CanonicalDependentFiberEquivalence.whole_dependent_fiber_form D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state" title="相对同一性、分支阻断、操作本体论收缩与局部粘合阻断定理"}
关于形而上学同一性、多层级还原、操作本体论与局部—全局粘合，以下八项命题同时成立：

1. **概念相对同一性的等价关系与严格粗化（`concept_identity_equivalence`, `concept_identity_strictly_coarser_than_equality`）**：对任意 $q : X \to C$，$\mathrm{ConceptIdentity}(q)$ 是 $X$ 上的等价关系；数值相等蕴含一切概念下的相对同一（$x = y \implies \mathrm{ConceptIdentity}(q)(x,y)$），但存在布尔读出 $q : \mathrm{Bool} \to \mathrm{Unit}$ 及 $x \neq y$ 使得 $\mathrm{ConceptIdentity}(q)(x,y)$ 成立。
2. **严格同一性分支不可能性（`strict_identity_branch_impossible`）**：在任意载体类型 $\mathrm{Carrier}$ 中，若两个后继状态相异（$y \neq z$），则必有 $\neg(y = x \land z = x)$。
3. **非单射层际投影的不可恢复性与规范分岔（`noninjective_layer_cannot_recover`）**：若层间投影 $p : S_j \to S_i$ 不是单射，则不存在左逆 $r : S_i \to S_j$ 满足 $\mathrm{LeftInverse}(r, p)$；且若规范空间 $\mathrm{Norm}$ 含两个相异值 $n_1 \neq n_2$，则存在两个在 $p$-纤维上逐点恒定的映射 $q_1, q_2 : S_j \to \mathrm{Norm}$ 满足 $q_1 \neq q_2$。
4. **操作扩张收缩不可分辨核定律（`action_expansion_shrinks_indistinguishability`, `action_expansion_indistinguishability_law`）**：若动作集满足 $A_0 \subseteq A_1$，则 $\mathrm{actionIndistinguishability}(A_1, \mathrm{act}, \mathrm{observe}) \subseteq \mathrm{actionIndistinguishability}(A_0, \mathrm{act}, \mathrm{observe})$；任何在新增动作 $a \in A_1 \setminus A_0$ 下产生相异观测的状态对均被严格剔除，且存在从空动作集到单点动作集的显式布尔模型使不可分辨核严格缩小。
5. **典范依值纤维等价分解（`whole_dependent_fiber_form`）**：对任意概念 $q : X \to B$，典范依值纤维映射 $\mathrm{canonicalDependentFiberEquiv}(q) : X \simeq \sum_{b:B} \mathrm{ConceptFiber}(q,b)$ 将每个 $x$ 映射为 $\langle q(x), \langle x, \mathrm{rfl}\rangle \rangle$，且其逆映射精确还原底层对象 $z.2.1$。
6. **局部相容规律的全局粘合阻断（`compatible_local_laws_can_lack_global_state`）**：令 $\mathrm{sameLaw} := \{(a,b) \in \mathrm{Bool}^2 \mid a = b\}$，$\mathrm{differentLaw} := \{(a,b) \in \mathrm{Bool}^2 \mid a \neq b\}$。尽管两者在第一、第二坐标上的边缘投影集完全相等，但不存在全局三元状态 $(a,b,c) \in \mathrm{Bool}^3$ 同时满足 $(a,b) \in \mathrm{sameLaw}$、$(b,c) \in \mathrm{sameLaw}$ 与 $(a,c) \in \mathrm{differentLaw}$。
:::

::: proof
第 1 项由等号的自反、对称、传递性及 `Bool → Unit` 上 $\mathrm{false} \neq \mathrm{true}$ 的显式见证直接给出。第 2 项中，若 $y = x$ 且 $z = x$，则 $y = x = z$，与 $y \neq z$ 矛盾。第 3 项中，任何具有左逆的映射必为单射，故 $\neg \mathrm{Injective}(p)$ 排除左逆；取常值映射 $q_1 \equiv n_1$ 与 $q_2 \equiv n_2$ 即得纤维恒定且相异的规范对。第 4 项由全称量词对子集的限制（$A_0 \subseteq A_1$）及新增动作处输出不等的反证给出。第 5 项由 $\Sigma$-类型的构造子与投影归约验证。第 6 项中，若存在全局状态 $(a,b,c)$，则由前两式得 $a = b = c$，与第三式 $a \neq c$ 冲突。完整证明由 Lean 内核检查。
:::

## 4.3 休谟与康德的因果之争、刘易斯反事实与珀尔—伍德沃德干预阶梯

在《人类理解研究》（*An Enquiry Concerning Human Understanding*, §VII）中，休谟指出我们在感官经验中只能观察到事件的前后相继与恒常联结（constant conjunction），却从未直接观察到所谓“必然联系”（necessary connection）；因此，仅凭单一被动观察机制下的经验记录，无法在逻辑上决定系统在未经历条件下的表现。康德在《纯粹理性批判》“经验第二类比”（A189/B232）中回应道：客观的时间先后与主观知觉序列的区分，恰恰预设了服从规则的因果依序生成结构。

在我们的形式化体系中，这两方面都得到了精确印证：

- 一方面，**观察核严格弱于干预核**（`observation_kernel_strictness_witness`）证明了存在两个结构因果模型 $M, N$，它们在事实观察机制下给出完全相同的分布（$\mathrm{Obs}(M) = \mathrm{Obs}(N)$），但在施加主动干预后立即分离（$\mathrm{Int}(M) \neq \mathrm{Int}(N)$）；
- 另一方面，一旦给定具有父节点优先拓扑序（topological order）的有限结构因果模型，任何外生状态与外科干预赋值都唯一决定整个系统的因果求值轨迹（`parent_ordered_structure_evaluation_semantics`）。

::: {.film src="seeing-doing-imagining"}
动画：两个个体、一个开关、四张布尔结果表：模型 A（结果恒为假）与模型 B（结果照抄开关）在事实处方 $X = \mathrm{false}$ 下观察相同，干预后分离；模型 C（$Y = u$）与模型 D（开关打开即翻转个体值）在每种干预下都给出一假一真，却在个体 $u = \mathrm{false}$ 的反事实上分离；穷举全部 $16$ 个布尔模型，反事实、干预、观察三层分别得到 $16$、$9$、$3$ 个等价类（[@thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions]）。
:::

20 世纪下半叶，分析形而上学与人工智能因果推理完成了决定性的合流。大卫·刘易斯在《因果性》（*Causation*, 1973）中用可能世界间的反事实依赖（“若原因 $C$ 未发生，则结果 $E$ 也不会发生”）定义因果；朱迪亚·珀尔在《因果性》（*Causality*, 2000）中将因果推理严格划分为三层阶梯（Causal Hierarchy / Ladder of Causation）：第一层是**观察（Seeing / $\mathrm{Obs}$）**，第二层是**干预（Doing / $\mathrm{Int}$）**，第三层是**反事实想象（Imagining / $\mathrm{CF}$）**；詹姆斯·伍德沃德则在《让事情发生》（*Making Things Happen*, 2003）中提出操纵主义因果论，指出因果解释的本质在于明确系统在理想外科干预序列下的不变量与响应商空间。

以下定理给出了珀尔三层因果阶梯的完整包含链与双向严格分离证明，并确立了反事实查询可识别的纤维恒定充要条件以及伍德沃德实验商空间的泛性质。

::: {#thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions .theorem lean="D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_kernel_strictness_witness D5/S3/ConceptDynamics/Causal/ObservationInterventionCounterfactualChain.observation_intervention_counterfactual_chain D5/S3/ConceptDynamics/Causal/ParentOrderedStructuralEvaluationSemantics.parent_ordered_structure_evaluation_semantics D5/S3/ConceptDynamics/Interventions/InterventionCounterfactualSeparation.intervention_strictly_weaker_than_counterfactual D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber D5/S3/ConceptDynamics/Interventions/ExperimentalQuotientUniversality.experimental_quotient_universality" title="珀尔三层因果阶梯严格分离、拓扑序结构求值与伍德沃德实验商泛性质定理"}
关于结构因果模型的三层因果阶梯、反事实可识别性与干预商空间，以下四项结论成立：

1. **观察—干预—反事实三层因果阶梯的蕴含链与双向严格分离（`observation_kernel_strictness_witness`, `intervention_strictly_weaker_than_counterfactual`, `observation_intervention_counterfactual_chain`）**：在 `DeterministicBoolSCM` 上，等价核满足严格的单向精细化链：

   $$
   (\mathrm{CF}(M) = \mathrm{CF}(N)) \implies (\mathrm{Int}(M) = \mathrm{Int}(N)) \implies (\mathrm{Obs}(M) = \mathrm{Obs}(N)),
   $$

   且两个反向蕴含均不成立：存在模型对满足 $\mathrm{Obs}(M) = \mathrm{Obs}(N)$ 但 $\mathrm{Int}(M) \neq \mathrm{Int}(N)$，亦存在模型对满足 $\mathrm{Int}(M) = \mathrm{Int}(N)$ 但 $\mathrm{CF}(M) \neq \mathrm{CF}(N)$。
2. **父序结构因果模型求值的唯一存在性（`parent_ordered_structure_evaluation_semantics`）**：在具备显式父节点优先拓扑序证书 $\mathrm{TopologicalOrder}(\mathrm{model})$ 的有限结构模型中，对任意选定的外科干预节点集 $\mathrm{intervention} \subseteq \mathrm{Fin}\,n$、干预赋值 $\mathrm{assigned} : \mathrm{Fin}\,n \to X$ 与外生背景状态 $u : U$，存在唯一的全局内生状态赋值 $\mathrm{result} : \mathrm{Fin}\,n \to X$ 满足结构方程求值见证 $\mathrm{EvaluationWitness}$。
3. **反事实查询可识别的纤维恒定充要条件（`counterfactual_identifiable_iff_constant_on_fiber`）**：设值域 $\mathrm{Value}$ 非空，边缘数据映射为 $\mathrm{marginals} : \mathrm{Coupling} \to \mathrm{Data}$，反事实查询为 $Q : \mathrm{Coupling} \to \mathrm{Value}$。则 $Q$ 可由边缘数据唯一决定（即 $\exists f : \mathrm{Data} \to \mathrm{Value},\ Q = f \circ \mathrm{marginals}$），当且仅当 $Q$ 在 $\mathrm{marginals}$ 的每个等价纤维上保持恒定：

   $$
   \forall c, c' : \mathrm{Coupling},\ \mathrm{marginals}(c) = \mathrm{marginals}(c') \implies Q(c) = Q(c').
   $$

4. **伍德沃德实验商空间的泛分解定理（`experimental_quotient_universality`）**：给定干预转移 $\mathrm{intervene} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$ 与观测映射 $\mathrm{observe} : \mathrm{State} \to \mathrm{Observation}$，任何有限干预序列 $\mathrm{actions} : \mathrm{List}\,\mathrm{Action}$ 诱导的实验轨迹 $\mathrm{experimentTrace}$ 均唯一通过经验等价商空间 $\mathrm{EmpiricalQuotient}$ 分解；且任意目标量 $\mathrm{target} : \mathrm{State} \to \mathrm{Target}$ 能唯一通过该实验商空间下降，当且仅当任意在一切有限干预序列下实验轨迹完全相同的状态对 $x, y$ 均满足 $\mathrm{target}(x) = \mathrm{target}(y)$。
:::

::: proof
第 1 项中，由 $\mathrm{CF}(M) = \mathrm{CF}(N)$ 逐点相等可直接求和得到 $\mathrm{Int}(M) = \mathrm{Int}(N)$，再限制到基线处方 $X = \mathrm{false}$ 即得 $\mathrm{Obs}(M) = \mathrm{Obs}(N)$；观察层与干预层的分离由常值假模型 $M_{\mathrm{const}}(u,x) = \mathrm{false}$ 与跟随处方模型 $M_{\mathrm{treat}}(u,x) = x$ 给出，干预层与反事实层的分离由无效应模型 $M_{\mathrm{no}}(u,x) = u$ 与翻转效应模型 $M_{\mathrm{flip}}(u,x) = \text{if } x \text{ then } \neg u \text{ else } u$ 给出。第 2 项沿拓扑序对节点列表作归纳：被干预节点取 $\mathrm{assigned}(v)$，未被干预节点仅依赖已求值的父节点与 $u$，故每步求值唯一确定。第 3 项由商集分解与非空值域在像集外部的常值延拓给出。第 4 项由商类型 `Quotient.lift` 的存在唯一性直接证明。完整证明由 Lean 内核检查。
:::

::: {#ex-wphil-ch04-gluing-frustration-and-counterfactual-separation .example title="三变量布尔奇环粘合阻挫与干预—反事实分离的显式手算"}
我们用两个完全显式的有限算例，分别验证定理 [@thm-wphil-ch04-identity-operational-ontology-and-gluing] 的局部粘合阻断与定理 [@thm-wphil-ch04-pearl-lewis-causal-hierarchy-and-interventions] 的干预—反事实分离：

1. **三变量布尔奇环阻挫（Frustration Cycle）**：
   设三个布尔变量 $(x, y, z) \in \mathrm{Bool}^3$ 上的三条局部二元规律分别为：

   $$
   R_{xy} = \{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}, \quad R_{yz} = \{(\mathrm{false},\mathrm{false}), (\mathrm{true},\mathrm{true})\}, \quad R_{xz} = \{(\mathrm{false},\mathrm{true}), (\mathrm{true},\mathrm{false})\}.
   $$

   检查它们在各自重叠单变量上的边缘投影：
   - 在变量 $x$ 上，$\pi_1(R_{xy}) = \{\mathrm{false}, \mathrm{true}\} = \pi_1(R_{xz})$；
   - 在变量 $y$ 上，$\pi_2(R_{xy}) = \{\mathrm{false}, \mathrm{true}\} = \pi_1(R_{yz})$；
   - 在变量 $z$ 上，$\pi_2(R_{yz}) = \{\mathrm{false}, \mathrm{true}\} = \pi_2(R_{xz})$。

   每一条局部规律非空，且在任意交集变量上的边缘可能性集合 $100\%$ 重合。然而，若假设存在全局状态 $(x,y,z)$ 同时满足三条局部规律，则由 $(x,y) \in R_{xy}$ 得 $x = y$，由 $(y,z) \in R_{yz}$ 得 $y = z$，传递即得 $x = z$，这与 $(x,z) \in R_{xz}$（要求 $x \neq z$）直接矛盾！
2. **相同干预分布下的反事实异质性分离**：
   考察均匀两单元总体 $u \in \{\mathrm{false}, \mathrm{true}\}$ 上的两个布尔结构因果模型 $M_{\mathrm{no}}$ 与 $M_{\mathrm{flip}}$：
   - 在无效应模型 $M_{\mathrm{no}}$ 中，$Y(u, x) = u$（无论处方 $X = \mathrm{false}$ 还是 $X = \mathrm{true}$，结果恒等于个体基线 $u$）；
   - 在翻转模型 $M_{\mathrm{flip}}$ 中，$Y(u, \mathrm{false}) = u$，而 $Y(u, \mathrm{true}) = \neg u$（处方 $X = \mathrm{true}$ 将每个个体的状态翻转：使 $\mathrm{false}$ 受益变为 $\mathrm{true}$，同时使 $\mathrm{true}$ 受损变为 $\mathrm{false}$）。

   现在手算两者在总体干预 $do(X = \mathrm{false})$ 与 $do(X = \mathrm{true})$ 下的结果计数表 $\mathrm{Int}(\cdot)(x, y)$：

   | 模型与处方 | $u = \mathrm{false}$ 的结果 | $u = \mathrm{true}$ 的结果 | 计数 $\mathrm{Int}(\cdot)(x, \mathrm{false})$ | 计数 $\mathrm{Int}(\cdot)(x, \mathrm{true})$ |
   | :--- | :---: | :---: | :---: | :---: |
   | $M_{\mathrm{no}}$，$do(X = \mathrm{false})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{flip}}$，$do(X = \mathrm{false})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{no}}$，$do(X = \mathrm{true})$ | $\mathrm{false}$ | $\mathrm{true}$ | $1$ | $1$ |
   | $M_{\mathrm{flip}}$，$do(X = \mathrm{true})$ | $\mathrm{true}$ | $\mathrm{false}$ | $1$ | $1$ |

   可以看到，对一切 $(x, y) \in \mathrm{Bool}^2$，恒有 $\mathrm{Int}(M_{\mathrm{no}})(x, y) = \mathrm{Int}(M_{\mathrm{flip}})(x, y) = 1$——两者的总体随机对照干预分布**逐点完全相等**！但对于外生个体 $u = \mathrm{false}$ 在替代处方 $x_{\mathrm{alt}} = \mathrm{true}$ 下的个体级反事实结果，却有：

   $$
   \mathrm{CF}(M_{\mathrm{no}})(\mathrm{false}, \mathrm{false}, \mathrm{true}) = \mathrm{false} \neq \mathrm{true} = \mathrm{CF}(M_{\mathrm{flip}})(\mathrm{false}, \mathrm{false}, \mathrm{true}).
   $$

   这直观解释了为何即使拥有完美的随机对照试验（第二层 $\mathrm{Int}$），若不借助跨处方的外生耦合结构假设，依然无法点识别个体级反事实效应（第三层 $\mathrm{CF}$）。
:::

::: {#rem-wphil-ch04-leibniz-quine-hume-lewis-pearl-literature .remark title="经典文献定位与形式化证据边界"}
本章将莱布尼茨《形而上学谈》（1686）、休谟《人类理解研究》（1748）、康德《纯粹理性批判》（1781/1787）、蒯因《从逻辑的观点看》（1953）、帕菲特《理与人》（1984）、刘易斯《因果性》（1973）、珀尔《因果性》（2000）与伍德沃德《让事情发生》（2003）中的核心论题锚定为 Lean 4 内核定理。在证据边界上须注意三点：

- 第一，`concept_identity_equivalence`、`concept_identity_strictly_coarser_than_equality` 与 `strict_identity_branch_impossible` 刻画的是给定读出下的概念同一关系，并不替读者选定哪一个读出才是人格或实体的真正同一标准；它们的公理依赖以书末账本为准，账本未记录者标为“公理依赖未知”（见[附录 A](appendix-a.md)）；
- 第二，父序结构求值定理中的拓扑序证书 `TopologicalOrder` 是显式数学前提，它印证了康德“因果秩序赋予客观状态唯一确定性”的内部结构机制，但并不声称从纯经验归纳中自动导出先验范畴；
- 第三，珀尔三层阶梯分离定理针对显式构造的有限确定性布尔结构因果模型族，其存在性反例足以在逻辑上证伪“观察决定干预”与“干预边缘决定个体反事实”的普适还原论，并为[第五章](ch05-philosophy-of-science-and-experiment.md)探讨科学实验的可识别性与统计充分性奠定了基础。
:::

## 4.4 本章分节深化导览：从联合忠实性与层论粘合到外科干预与过度决定归因

在本章确立的形而上学同一性与三层因果阶梯框架之上，以下两节将分别对**个体化、操作本体论与部分论层粘合**以及**伍德沃德操纵主义干预、反事实对立与过度决定因果归因**展开全面深化：

- 在 **[4.1 莱布尼茨不可分辨者同一、部分论粘合与局部—整体阻断](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md)** 中，我们首先证明莱布尼茨不可分辨者同一原理（PII）与属性读出族的联合单射性及对角线联合核之间的三等价判据（定理 [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae]），以此解析布莱克对称双球宇宙；随后在操作本体论中建立真实验动作扩张收缩不可分辨核与重复动作标签保持有效商空间及对数容量 $\log_2 |X/{\sim}|$ 不变的对比定理（定理 [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance]）；最后证明范畴层论中全局截面与成对重叠等化子的典范等价定理，并与三变量局部定律奇环阻挫形成精确对照（定理 [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction]）。
- 在 **[4.2 伍德沃德操纵主义干预、反事实不变性与过度决定分离](ch04-s02-woodward-interventions-and-counterfactual-invariance.md)** 中，我们证明珀尔—伍德沃德硬外科干预的有效性、软干预的模块化局部机制替换公式、冗余干预递归复合不变性，以及微观更新能否无进位下降为宏观概念干预的充要判据（定理 [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition]）；进而通过稳态与翻转布尔模型证明两个系统可以在一切单世界完美干预下具有相同内生联合律、却在跨处方潜在结果上呈现概率为 $1$ 的反事实对立（定理 [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence]）；最后针对因果先占（preemption）与对称过度决定（symmetric overdetermination），证明布尔终态无法恢复先占生效原因，且任何对称不变的过度决定事件均不存在满足置换等变性的单一罪魁祸首归因规则（定理 [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination]）。
