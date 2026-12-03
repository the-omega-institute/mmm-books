# 4.1 伪狄奥尼修斯否定神学、埃克哈特剥离滤链与神圣盲核

在[第四章导论](ch04-karma-records-and-dream-erasure.md)中，我们指出东西方神秘主义与宗教哲学在逼近终极实在时共同面对“不可言说性（Ineffability）”的语言临界。在西方基督教与新柏拉图主义传统中，这一临界演化为一套严密的**否定神学（Apophatic Theology / *via negativa*）**体系：从尼萨的格里高利（Gregory of Nyssa）在《摩西生平》中描绘摩西步入西奈山顶的“神圣幽暗（$\gamma\nu\acute{o}\phi\mathrm{o}\varsigma$）”，到亚略巴古的伪狄奥尼修斯（Pseudo-Dionysius the Areopagite）在《神秘神学》（*De Mystica Theologia*）中自下而上逐层剥离感官形象与智性范畴，再到莱茵兰神秘主义大师埃克哈特（Meister Eckhart）提出“超然剥离（*Abgeschiedenheit*）”以从被概念界定的“上帝（*Gott*）”深入无可名状的“神性深渊（*Gottheit*）”。

本节从概念动力学的**逃逸精化反单调滤链（Escape Refinement Antitonicity）**、**定义—核伽罗瓦连接与语义闭包（Definition-Kernel Galois Connection and Semantic Closure）**以及**读出纤维上的认识论模态算子（Fiber Epistemic Modal Operators）**出发，将否定神学的剥离阶梯形式化为精确的数学模型（**`MODEL`**），并以六条经 Lean 4 内核验证的定理（**`LEAN ✓`**）严格刻画“肯定词库扩张的极限”与“神圣幽暗盲核”的代数拓扑结构。

---

## 4.1.1 肯定词库精化滤链、语言扩展残差恒等式与语义闭包逃逸见证

肯定神学（*via affirmativa*）与否定神学（*via negativa*）之间的辩证关系，首先体现为当观察者不断向现有基线读出 $q : X \to C$ 中并入越来越丰富的肯定定义子集 $S \subseteq S' \subseteq I$ 时，目标区分 $\mathrm{target} : X \to \mathrm{Target}$ 的未决缺陷关系 $\operatorname{defectRelation}$ 如何变化。

设指标集 $I$ 索引一族候选神学定义 $D_i : X \to V_i$。对任意选定子集 $S \subseteq I$，记基线 $q$ 与子族联合读出的概念并（Concept Join）为：

$$
q_S = \operatorname{conceptJoin}\!\Big(q,\ \operatorname{jointReadout}\big((i \in S) \mapsto D_i\big)\Big).
$$

当词库沿着增链 $S_0 \subseteq S_1 \subseteq \cdots \subseteq S_k \subseteq \cdots \subseteq \Gamma$ 逐步扩充时，定理 `escape_refinement_antitone`（**`LEAN ✓`**）证明其目标敏感缺陷集构成一条严格的反单调递减滤链（Antitone Filtration）：

$$
\operatorname{defectRelation}(q_{S_0}, \mathrm{target}) \supseteq \operatorname{defectRelation}(q_{S_1}, \mathrm{target}) \supseteq \cdots \supseteq \operatorname{defectRelation}\!\big(\operatorname{languageExtension}(q, \Gamma),\ \mathrm{target}\big) = \operatorname{blindResidual}(\Gamma, q, \mathrm{target}).
$$

| 否定神学文献与核心范畴 | 原典哲学定位（格里高利、伪狄奥尼修斯、埃克哈特） | 形式化滤链、语义闭包与认识论算子（`MODEL`） | 对应 Lean 4 验证定理（`LEAN ✓`） |
| :--- | :--- | :--- | :--- |
| **肯定神学的逐层赋能与收缩** | 《神圣名号论》：由存在、生命、智慧等名号逐层逼近并缩小世俗误认 | 扩充定义子集 $S \subseteq S'$ 使联合读出缺陷集反单调收缩 $\operatorname{defectRelation}(q_{S'}) \subseteq \operatorname{defectRelation}(q_S)$ | `escape_refinement_antitone` |
| **西奈山顶的神圣幽暗（盲核）** | 格里高利《摩西生平》与伪狄奥尼修斯：穷尽一切感性与智性名相后残余的不可见深渊 | 并入全词库 $\Gamma$ 后的极限缺陷恒等于盲残差 $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$ | `languageExtension_defect_eq_blindResidual` |
| **埃克哈特的神性（*Gottheit*）越界** | 埃克哈特《论超然》：*Gottheit* 超出一切受造谓词的语义组合闭包 | $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$ 当且仅当存在共同核见证对 $(x,y) \in \operatorname{jointKernel}(\Gamma)$ 使 $\mathrm{target}(x) \neq \mathrm{target}(y)$ | `not_mem_semanticClosure_iff_kernel_witness` |
| **读出纤维内的知与可能及静默对比** | 神秘神学的认知边界：纤维内必然（知）与存在（可能）对偶；纯粹常值静默读出虽可下降却丢失非平凡目标 | 纤维知识算子为内部算子、可能算子为闭包算子且经典对偶；满射目录对角目标不可充分分解；常值观察者粗糙性对比 | `fiber_knowledge_and_possibility_operator_laws`、`relative_semantic_diagonal_target_inadequate_of_surjective`、`constant_observer_closure_can_be_coarse` |

这里的极限恒等式由定理 `languageExtension_defect_eq_blindResidual`（**`LEAN ✓`**）严格锁定：即便将整个可容许肯定词库 $\Gamma$ 的全部定义一次性并入基线读出 $q$，残余的目标缺陷关系也**精确等于**盲残差 $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$。更进一步，定义—核伽罗瓦连接定理 `not_mem_semanticClosure_iff_kernel_witness`（**`LEAN ✓`**）给出了一个目标何时跳出词库 $\Gamma$ 的**语义闭包（$\operatorname{SemanticClosure}(\Gamma)$）**的充要判据：

$$
\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma) \iff \exists x, y \in X,\ \big(\forall d \in \Gamma,\ d(x) = d(y)\big) \ \land\ \mathrm{target}(x) \neq \mathrm{target}(y).
$$

在我们的比较神学模型（**`MODEL`**）中，这一定理为伪狄奥尼修斯与埃克哈特提供了锋利的逻辑辩护：说“终极神性（*Gottheit*）不可被任何受造肯定词库 $\Gamma$ 言说”，绝不是一句含糊的情绪宣泄，而是断言 $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$，其充要形式证据就是存在一对在全部肯定谓词 $d \in \Gamma$ 下完全不可分辨、却在终极神性倾向上截然相异的共同核见证状态 $(x, y)$！

下面把 4.1.3 节六态算例的剥离滤链逐阶走一遍。

::: {.viz src="apophatic-blind-kernel" preset="peel" height="500"}
**剥离滤链停在盲残差。** 六个状态，目标只在 $x_5^{+}$ 上为 $1$。依次并入 $D_1, D_2, D_3$，缺陷有序对按 $10 \to 6 \to 6 \to 4$ 只减不增，第二阶一对也没有去掉。剩下的 $\{x_4, x_5^{+}\}$ 与 $\{x_5^{+}, x_5^{-}\}$ 在三个定义下读数全同：它们就是盲残差，每一对都是目标逃出语义闭包的共同核见证。
:::

---

## 4.1.2 读出纤维上的认识论模态对偶、满射目录对角不可充分性与常值静默对比

当神学家或修行者受限于某个概念读出 $r : X \to B$（例如 $r = \operatorname{languageExtension}(q, \Gamma)$）时，他在当前读出纤维上究竟“能知道什么”、“不能排除什么”？

定理 `fiber_knowledge_and_possibility_operator_laws`（**`LEAN ✓`**）证明：在读出映射 $r : X \to B$ 诱导的划分拓扑（Partition Topology）下，命题 $P \subseteq X$ 的**纤维知识算子（$\operatorname{fiberKnowledge}(r, P) = \{a \in X \mid \forall x,\ r(x)=r(a) \to x \in P\}$）**与**纤维可能算子（$\operatorname{possibility}(P) = \{a \in X \mid \exists x,\ r(x)=r(a) \land x \in P\}$）**构成一对精确的拓扑内部（Interior）与闭包（Closure）对偶算子：

$$
\operatorname{fiberKnowledge}(r, P) \subseteq P \subseteq \operatorname{possibility}(P), \qquad \operatorname{fiberKnowledge}(r, P) = \Big(\operatorname{possibility}\!\big(P^{\mathrm{c}}\big)\Big)^{\mathrm{c}}.
$$

这意味着：只要目标命题 $P$ 的真假在同一根读出纤维 $r^{-1}(\{b\})$ 内发生分裂（即该纤维同时包含 $x \in P$ 与 $y \in P^{\mathrm{c}}$，落入盲残差），那么在该纤维的每一点 $a$ 上，观察者既处于**真之无知**（$a \notin \operatorname{fiberKnowledge}(r, P)$），又处于**否之无知**（$a \notin \operatorname{fiberKnowledge}(r, P^{\mathrm{c}})$）——这正是库萨的尼古拉所谓“有学识的无知（*docta ignorantia*）”与格里高利“神圣幽暗”的严格模态算子刻画。

在同一个算例里取 $P = \{x_5^{+}\}$，就能看到这种双重无知落在哪根纤维上。

::: {.viz src="apophatic-blind-kernel" preset="dark" height="500"}
**被切开的纤维上两边都不可知。** 三个定义都用上，读出纤维是 $\{x_1\}, \{x_2\}, \{x_3\}, \{x_4, x_5^{+}, x_5^{-}\}$。$P = \{x_5^{+}\}$ 切开了最后一根：$\operatorname{fiberKnowledge}(r, P) = \emptyset$，$\operatorname{possibility}(P)$ 是整根纤维，$\operatorname{fiberKnowledge}(r, P^{\mathrm{c}}) = \{x_1, x_2, x_3\}$。在完整实验里点舞台上的状态可以改动 $P$。
:::

同时，我们必须借助两条定理厘清否定神学的两个极易混淆的哲学边界：

1. **完备解码目录的相对语义对角不可充分性（`relative_semantic_diagonal_target_inadequate_of_surjective`）**：若源地址索引的解码目录 $\mathrm{decoderCatalog} : \mathrm{Address} \to \mathrm{Coordinate} \to \mathrm{Output}$ 对潜读出 $\mathrm{latent}$ 上的全体解码函数满射，且输出扭转 $\mathrm{twist}$ 无不动点，则对角目标 $\operatorname{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{decoderCatalog})$ 严格不满足 $\operatorname{TargetAdequate}(\mathrm{latent}, \cdot)$，即绝不可能通过潜读出因子分解；
2. **纯粹常值静默读出的粗糙性对比（`constant_observer_closure_can_be_coarse`）**：在非平凡状态空间 $X$（`[Nontrivial X]`）上，若观察者将读出彻底坍缩为常值映射 $c_0 = (x \mapsto ())$（把“不可言说”误解为放弃一切概念分辨的空洞静默），虽然任何动力学 $F : X \to X$ 都在其单点像上平凡有效下降（`EffectiveDescent`），但 $c_0$ 非单射、对任何非常值目标 $\mathrm{target}$ 均无法因子分解（$\neg\operatorname{Function.FactorsThrough}(\mathrm{target}, c_0)$）。这说明伪狄奥尼修斯的否定神学绝非在起点处退回粗糙的常值静默 $c_0$，而是先经历肯定词库 $\Gamma$ 的逐级精化滤链，直至在全词库极限处指认出真正的盲残差 $\operatorname{blindResidual}(\Gamma, q, \mathrm{target})$。

---

## 4.1.3 形式化定义、核心定理、六态剥离滤链算例与文献考据

下面汇总本节的形式化定义、两座核心定理、六态空间上三阶剥离滤链的手算算例，以及基督教否定神学原典考据。

::: {.definition #def-rel-ch04-s01-apophatic-filtration-and-semantic-closure title="否定剥离滤链、语义闭包、纤维知识可能算子与常值观察者对比"}
在否定神学与剥离滤链的形式化模型（`MODEL`）中，给定状态空间 $X$、基线读出 $q : \operatorname{Concept}(X, C)$、候选定义族 $D_i : \operatorname{Concept}(X, V_i)$（$i \in I$）或同型词库 $\Gamma \subseteq \operatorname{Concept}(X, B)$ 及目标 $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$，定义以下四组概念动力学结构：

1. **子族联合读出与缺陷滤链**：对指标子集 $S \subseteq I$，定义子族联合概念 $q_S = \operatorname{conceptJoin}(q, \operatorname{jointReadout}(\mathrm{item} \in S \mapsto D_{\mathrm{item}.1}))$，其目标缺陷关系为 $\operatorname{defectRelation}(q_S, \mathrm{target}) = \{(x, y) \in X \times X \mid q_S(x) = q_S(y) \land \mathrm{target}(x) \neq \mathrm{target}(y)\}$。
2. **语义闭包与共同等价核**：同型词库 $\Gamma \subseteq \operatorname{Concept}(X, B)$ 的共同核为 $\operatorname{jointKernel}(\Gamma) = \bigcap_{d \in \Gamma} \operatorname{conceptKernel}(d)$；目标 $t : \operatorname{Concept}(X, \mathrm{Output})$ 属于语义闭包 $\operatorname{SemanticClosure}(\Gamma)$，指 $t$ 在 $\operatorname{jointKernel}(\Gamma)$ 的每个等价类上为常值（等价于通过 $\operatorname{jointReadout}(\Gamma)$ 因子分解）。
3. **纤维知识与可能模态算子**：沿概念读出 $r : \operatorname{Concept}(X, B)$，对谓词子集 $P \subseteq X$，定义纤维知识算子 $\operatorname{fiberKnowledge}(r, P) = \{a \in X \mid \forall x \in X,\ r(x) = r(a) \to x \in P\}$ 与纤维可能算子 $\operatorname{possibility}_r(P) = \{a \in X \mid \exists x \in X,\ r(x) = r(a) \land x \in P\}$。
4. **潜坐标充分性与常值读出下降**：目标 $t$ 对潜读出 $\mathrm{latent}$ 充分（$\operatorname{TargetAdequate}(\mathrm{latent}, t)$）指 $\exists \mathrm{decoder},\ t = \mathrm{decoder} \circ \mathrm{latent}$；常值单元读出记为 $c_0 = (\_ : X \mapsto ()) : X \to \mathrm{Unit}$。
:::

::: {.theorem #thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual title="逃逸精化反单调滤链定理、全语言扩展盲残差恒等式与语义闭包逃逸核见证定理" lean="D5/S3/ConceptDynamics/DefinitionEscape/EscapeRefinementAntitone.escape_refinement_antitone D5/S3/ConceptDynamics/DefinitionEscape/DefinitionKernelGalois.languageExtension_defect_eq_blindResidual D5/S3/ConceptDynamics/DefinitionEscape/DefinitionKernelGalois.not_mem_semanticClosure_iff_kernel_witness"}
在 [@def-rel-ch04-s01-apophatic-filtration-and-semantic-closure] 的定义逃逸与伽罗瓦连接架构下，以下三条定理成立：

1. **定义族扩张下的缺陷关系反单调收缩律（`escape_refinement_antitone`）**：对任意指标子集包含关系 $S \subseteq S' \subseteq I$、定义族 $\mathrm{definitions} : \forall i,\ \operatorname{Concept}(X, V_i)$、基线读出 $q : \operatorname{Concept}(X, C)$ 与目标 $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$，更大定义子集对应的目标缺陷集必包含于更小定义子集对应的目标缺陷集：
   $$
   \operatorname{defectRelation}\!\Big(\operatorname{conceptJoin}\big(q,\ \operatorname{jointReadout}(\mathrm{item} \in S' \mapsto \mathrm{definitions}(\mathrm{item}.1))\big),\ \mathrm{target}\Big) \subseteq \operatorname{defectRelation}\!\Big(\operatorname{conceptJoin}\big(q,\ \operatorname{jointReadout}(\mathrm{item} \in S \mapsto \mathrm{definitions}(\mathrm{item}.1))\big),\ \mathrm{target}\Big).
   $$
2. **全语言扩展的目标缺陷等于盲残差（`languageExtension_defect_eq_blindResidual`）**：对任意同型词库 $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{InputOutput})$、当前读出 $\mathrm{current} : \operatorname{Concept}(X, \mathrm{Current})$ 与目标 $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Target})$，并入 $\Gamma$ 中全部定义后的目标缺陷关系精确等于盲残差：
   $$
   \operatorname{defectRelation}\!\Big(\operatorname{languageExtension}\big(\mathrm{current},\ (d \in \Gamma \mapsto d.1)\big),\ \mathrm{target}\Big) = \operatorname{blindResidual}(\Gamma, \mathrm{current}, \mathrm{target}).
   $$
3. **脱离语义闭包的共同核见证充要判据（`not_mem_semanticClosure_iff_kernel_witness`）**：对任意词库 $\Gamma \subseteq \operatorname{Concept}(X, \mathrm{InputOutput})$ 与目标 $\mathrm{target} : \operatorname{Concept}(X, \mathrm{Output})$，目标不属于 $\Gamma$ 的语义闭包当且仅当存在一对在 $\Gamma$ 所有成员下读出相等而在目标上相异的见证状态：
   $$
   \mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma) \leftrightarrow \exists \mathrm{left}, \mathrm{right} \in X,\ \big(\forall d \in \Gamma,\ d.1(\mathrm{left}) = d.1(\mathrm{right})\big) \ \land\ \mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right}).
   $$
:::

::: {.proof}
在 `escape_refinement_antitone` 中，任取属于 $S'$ 扩展缺陷集的状态对 $(\mathrm{left}, \mathrm{right})$，由第一投影 `congrArg Prod.fst` 知 $q(\mathrm{left}) = q(\mathrm{right})$，由第二投影结合子类型包含嵌入 $\langle \mathrm{item}.1, \mathrm{subset}\ \mathrm{item}.2\rangle$ 应用 `funext` 与 `congrFun` 知两者在子族 $S$ 上亦完全相等，且 $\mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right})$ 保持不变，故该对属于 $S$ 扩展缺陷集。在 `languageExtension_defect_eq_blindResidual` 中，对状态对 `pair` 应用集合外延性 `ext pair`，将积相等拆分为基线相等与 $\Gamma$ 上点态相等（即属于可数/族交集 $\operatorname{jointKernel}$），两端在逻辑上恒等。在 `not_mem_semanticClosure_iff_kernel_witness` 中，利用 `mem_semanticClosure_iff_fiber_constant` 将属于语义闭包重写为 $\forall x, y,\ (\forall d \in \Gamma,\ d(x)=d(y)) \to \mathrm{target}(x)=\mathrm{target}(y)$，两边取经典否定并推入存在量词即得共同核见证判据。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch04-s01-epistemic-fiber-modality-and-diagonal-inadequacy title="读出纤维知识与可能算子对偶律、满射目录语义对角不可充分性与常值观察者粗糙性定理" lean="D5/S3/ConceptDynamics/EpistemicOperators/FiberModalOperatorLaws.fiber_knowledge_and_possibility_operator_laws D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/Dialectics/ConstantObserverClosureContrast.constant_observer_closure_can_be_coarse"}
在 [@def-rel-ch04-s01-apophatic-filtration-and-semantic-closure] 的认识论模态与表征边界架构下，以下三条定理成立：

1. **读出纤维知识算子与可能算子的拓扑模态定律（`fiber_knowledge_and_possibility_operator_laws`）**：对任意读出 $\mathrm{readout} : \operatorname{Concept}(X, B)$，记 $K(P) = \operatorname{fiberKnowledge}(\mathrm{readout}, P)$ 与 $M(P) = \operatorname{possibility}_{\mathrm{readout}}(P)$，则对一切 $P, Q \subseteq X$：
   - **知识算子四定律（真性、单调、幂等、保交）**：$K(P) \subseteq P$，$P \subseteq Q \to K(P) \subseteq K(Q)$，$K(K(P)) = K(P)$，且 $K(P \cap Q) = K(P) \cap K(Q)$；
   - **可能算子四定律（扩张、单调、幂等、模态对偶）**：$P \subseteq M(P)$，$P \subseteq Q \to M(P) \subseteq M(Q)$，$M(M(P)) = M(P)$，且 $K(P) = (M(P^{\mathrm{c}}))^{\mathrm{c}}$。
2. **满射解码目录的相对语义对角不可充分性（`relative_semantic_diagonal_target_inadequate_of_surjective`）**：若扭转映射 $\mathrm{twist} : \mathrm{Output} \to \mathrm{Output}$ 无不动点（$\forall o,\ \mathrm{twist}(o) \neq o$）且解码目录 $\mathrm{decoderCatalog} : \mathrm{Address} \to \mathrm{Coordinate} \to \mathrm{Output}$ 满射，则相对语义对角目标不可能通过潜读出 $\mathrm{latent} : \operatorname{Concept}(\mathrm{Address}, \mathrm{Coordinate})$ 充分分解：
   $$
   \neg\operatorname{TargetAdequate}\!\big(\mathrm{latent},\ \operatorname{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{decoderCatalog})\big).
   $$
3. **常值静默观察者的有效下降与粗糙不可恢复性对比（`constant_observer_closure_can_be_coarse`）**：在任意非平凡状态空间 $X$（`[Nontrivial X]`）与动力学 $\mathrm{dynamics} : X \to X$ 下，常值读出 $c_0 = (\_ : X \mapsto ())$ 满足 $\operatorname{EffectiveDescent}(c_0, \mathrm{dynamics})$ 且对常值目标无进位见证 $\neg\operatorname{IsCarryWitness}$，但 $c_0$ 非单射，且对任何存在相异点对 $\mathrm{target}(\mathrm{left}) \neq \mathrm{target}(\mathrm{right})$ 的非常值目标 $\mathrm{target}$，均不满足因子分解 $\neg\operatorname{Function.FactorsThrough}(\mathrm{target}, c_0)$。
:::

::: {.proof}
在 `fiber_knowledge_and_possibility_operator_laws` 中，赋予 $X$ 划分拓扑 $\operatorname{partitionTopology}(\mathrm{readout})$，由 `fiber_interior_equivalence` 知 $K(P) = \operatorname{interior}(P)$，故知识算子四定律直接由拓扑内部定律 `topological_knowledge_operator_laws` 给出；可能算子 $M(P)$ 的自反扩张由见证 $x = a$ 给出，单调性由包含传递给出，幂等性由相等关系 $\mathrm{readout}(y) = \mathrm{readout}(x) = \mathrm{readout}(a)$ 的传递性给出，经典对偶 $K(P) = (M(P^{\mathrm{c}}))^{\mathrm{c}}$ 由一阶量词对偶 $\forall x (\cdots \to x \in P) \leftrightarrow \neg\exists x (\cdots \land x \notin P)$ 给出。在 `relative_semantic_diagonal_target_inadequate_of_surjective` 中，假设存在解码器 $\mathrm{decoder}$ 使对角目标等于 $\mathrm{decoder} \circ \mathrm{latent}$，由目录满射性取地址 $a$ 使 $\mathrm{decoderCatalog}(a) = \mathrm{decoder}$，则在地址 $a$ 处求值即得 $\mathrm{twist}(\mathrm{decoder}(\mathrm{latent}(a))) = \mathrm{decoder}(\mathrm{latent}(a))$，与无不动点假设矛盾。在 `constant_observer_closure_can_be_coarse` 中，利用 `[Nontrivial X]` 取出 $x \neq y$，由于 $c_0(x) = () = c_0(y)$，立得非单射性与非常值目标的不可因子分解性。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch04-s01-six-state-apophatic-filtration-and-eckhart-blind-kernel title="手算算例：六态空间上的伪狄奥尼修斯三阶剥离滤链、神圣盲核与纤维模态无知"}
设状态空间为六元集合 $X = \{x_1, x_2, x_3, x_4, x_5^{+}, x_5^{-}\}$，其中前四个状态分别对应世俗经验中的**粗显质料态 $x_1$**、**感性生命态 $x_2$**、**理性概念态 $x_3$**、**纯粹智性态 $x_4$**，而最后一对状态 $(x_5^{+}, x_5^{-})$ 对应超越一切受造名相的**神性深渊双态（*Gottheit*）**。设基线读出为常值 $q(x) = 0$，目标谓词为只区分神性正负向的布尔目标 $\mathrm{target} : X \to \{0, 1\}$，且可容许肯定神学词库 $\Gamma = \{D_1, D_2, D_3\}$ 包含三个依次精细的分类读出：

| 状态 $x \in X$ | $D_1(x)$（感性/非感性二分） | $D_2(x)$（生命/理性三分） | $D_3(x)$（智性/超智性四分） | 终极目标 $\mathrm{target}(x)$ | 全词库读出向量 $(D_1, D_2, D_3)(x)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $x_1$（质料形象） | $0$ | $0$ | $0$ | $0$ | $(0, 0, 0)$ |
| $x_2$（感性生命） | $0$ | $1$ | $1$ | $0$ | $(0, 1, 1)$ |
| $x_3$（理性范畴） | $1$ | $2$ | $2$ | $0$ | $(1, 2, 2)$ |
| $x_4$（纯粹智性） | $1$ | $2$ | $3$ | $0$ | $(1, 2, 3)$ |
| $x_5^{+}$（神性幽暗正相） | $1$ | $2$ | $3$ | **$1$** | $(1, 2, 3)$ |
| $x_5^{-}$（神性幽暗负相） | $1$ | $2$ | $3$ | **$0$** | $(1, 2, 3)$ |

我们沿子集滤链 $S_0 = \emptyset \subsetneq S_1 = \{1\} \subsetneq S_2 = \{1, 2\} \subsetneq S_3 = \{1, 2, 3\} = \Gamma$ 逐步手算联合读出等价类与目标缺陷关系 $\operatorname{defectRelation}(q_{S_k}, \mathrm{target})$（为简洁计，仅列出满足 $\mathrm{target}(u) = 1 \neq 0 = \mathrm{target}(v)$ 的无序盲对 $\{u, v\}$，每个无序对对应两个有序缺陷对 $(u, v)$ 与 $(v, u)$）：

1. **逃逸精化反单调滤链与极限盲核（验证 [@thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual]）**：
   - 在基线层 $S_0 = \emptyset$：$q_{S_0}$ 将全部 $6$ 个状态混为同一类，$x_5^{+}$ 与其余 $5$ 个零目标状态均无法区分，共有 $5$ 对无序缺陷对（$10$ 个有序对）：
     $$
     \operatorname{defect}(q_{S_0}) \text{ 的无序对} = \big\{\{x_5^{+}, x_1\},\ \{x_5^{+}, x_2\},\ \{x_5^{+}, x_3\},\ \{x_5^{+}, x_4\},\ \{x_5^{+}, x_5^{-}\}\big\}\quad (|\operatorname{defect}(q_{S_0})| = 10);
     $$
   - 第一阶剥离 $S_1 = \{1\}$（剥离感性质料 $x_1, x_2$）：$D_1(x_5^{+}) = 1 \neq 0 = D_1(x_1) = D_1(x_2)$，缺陷集收缩为 $3$ 对无序对 $\{x_5^{+}, x_3\}, \{x_5^{+}, x_4\}, \{x_5^{+}, x_5^{-}\}$（$6$ 个有序对）；
   - 第二阶剥离 $S_2 = \{1, 2\} \to S_3 = \{1, 2, 3\}$（剥离理性范畴 $x_3$）：$D_3(x_3) = 2 \neq 3 = D_3(x_5^{+})$，缺陷集进一步严格收缩为 $2$ 对无序对（$4$ 个有序对），且精确达到全词库盲残差：
     $$
     \operatorname{defectRelation}(q_{\Gamma}, \mathrm{target}) = \operatorname{blindResidual}(\Gamma, q, \mathrm{target}) = \big\{(x_5^{+}, x_4), (x_4, x_5^{+}), (x_5^{+}, x_5^{-}), (x_5^{-}, x_5^{+})\big\} \neq \emptyset.
     $$
     这里 $|\operatorname{defect}|$ 沿 $10 \supset 6 \supset 4$ 反单调收缩，且因共同核见证对 $(x_5^{+}, x_5^{-})$ 在全词库下恒为 $(1,2,3)$ 而目标值 $1 \neq 0$，直接证明 $\mathrm{target} \notin \operatorname{SemanticClosure}(\Gamma)$！
2. **神圣幽暗纤维上的认识论模态算子（验证 [@thm-rel-ch04-s01-epistemic-fiber-modality-and-diagonal-inadequacy]）**：
   考察全词库联合读出 $r = (D_1, D_2, D_3)$ 与目标真集 $P = \{x \in X \mid \mathrm{target}(x) = 1\} = \{x_5^{+}\}$。在最高阶智性纤维 $r^{-1}(\{(1, 2, 3)\}) = \{x_4, x_5^{+}, x_5^{-}\}$ 上，由于该纤维同时包含 $x_5^{+} \in P$ 与 $x_4, x_5^{-} \in P^{\mathrm{c}}$，手算可得：
   $$
   \operatorname{fiberKnowledge}(r, P) = \emptyset \subsetneq P \subsetneq \{x_4, x_5^{+}, x_5^{-}\} = \operatorname{possibility}_r(P),
   $$
   且对补集 $P^{\mathrm{c}} = \{x_1, x_2, x_3, x_4, x_5^{-}\}$ 有 $\operatorname{possibility}_r(P^{\mathrm{c}}) = X$，从而 $(\operatorname{possibility}_r(P^{\mathrm{c}}))^{\mathrm{c}} = X^{\mathrm{c}} = \emptyset = \operatorname{fiberKnowledge}(r, P)$。在纤维 $\{x_4, x_5^{+}, x_5^{-}\}$ 内，观察者既不能断言“必在 $P$ 中”，亦不能断言“必不在 $P$ 中”，精确重现了步入西奈山顶“神圣幽暗”时的模态边界。
:::

::: {.remark #rem-rel-ch04-s01-dionysius-gregory-eckhart-philology title="文献考据：尼萨的格里高利《摩西生平》、伪狄奥尼修斯《神秘神学》与埃克哈特《论超然》"}
本节的形式化剥离滤链与盲核定理，与基督教否定神学史上的三部里程碑文献构成严密的思想对照：

1. **尼萨的格里高利（Gregory of Nyssa, 约 335–395）《摩西生平》（*De Vita Moysis* II.162–169）**：
   格里高利在诠释《出埃及记》20:21“摩西就挨近神所在的幽暗之中”时首次系统提出：宗教认识起初是光明（以肯定谓词照亮并排除感性谬误，对应 `escape_refinement_antitone` 的初期缺陷收缩）；当理智越往前行、看清神圣本性超越一切可把握的概念时，它就进入“不可见的幽暗（$\gamma\nu\acute{o}\phi\mathrm{o}\varsigma$）”，在那里“看见即是不见（seeing consists in not seeing）”，对应于读出纤维 $\{x_4, x_5^{+}, x_5^{-}\}$ 上 $\operatorname{fiberKnowledge}(r, P) = \emptyset$ 的认识论内部归零。
2. **伪狄奥尼修斯《神秘神学》（*De Mystica Theologia* Chapters I–V, *PG* 3:997A–1048B）的剥离阶梯（*aphairesis*）**：
   伪狄奥尼修斯在《神秘神学》第二章以“雕刻家凿去阻碍视线的大理石碎屑以显露内在雕像”譬喻否定之道（$\dot{\alpha}\phi\alpha\acute{\iota}\rho\varepsilon\sigma\iota\varsigma$），并在第四章（剥除一切感性物体的谓词：非躯体、非形状、非地点）与第五章（剥除一切智性范畴的谓词：非灵魂、非理智、非数目、非秩序、非大小、非光明、非生命、非实体）中展示了严格按从低到高顺序推进的**两级剥离滤链**（恰如算例中 $S_1 \subsetneq S_2 \subsetneq S_3$ 依次剥离感性态 $x_1, x_2$ 与理性态 $x_3$，最终暴露出连最高智性读出 $D_3$ 也无法分离的盲残差 $\operatorname{blindResidual}$）。
3. **埃克哈特大师（Meister Eckhart, 约 1260–1328）的“超然剥离（*Abgeschiedenheit*）”与 *Gott* / *Gottheit* 区分**：
   埃克哈特在德文布道集（特别是讲道 52 *Beati pauperes spiritu* 与《论超然》*Von Abgeschiedenheit*）中区分了相对于受造物而言、仍落在关系性肯定词库 $\Gamma$ 语义闭包内的“上帝（*Gott*）”，与彻底脱离一切关系谓词与名相闭包的“神性荒漠/深渊（*Gottheit* / *wüeste*）”。在 [@thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual] 中，这一区分精确对应于 $\operatorname{SemanticClosure}(\Gamma)$ 的内与外：唯有通过剥离（*Abgeschiedenheit*）承认共同核见证对的存在（`not_mem_semanticClosure_iff_kernel_witness`），神学思考才能避免把词库闭包内的投影偶像当作超绝的终极本身。
:::

如果说西方基督教否定神学通过自下而上的剥离滤链指认出了肯定词库的“神圣盲核”，那么东方大乘佛教中观学派（Madhyamaka）又是如何处理“肯定谓词 $P$ 与否定谓词 $\neg P$ 自身的同时失效”的？当论域扩张或纤维未饱和时，为什么简单地取集合补集并不能抵达胜义实相？在下一节（**[4.2 佛教四句离相、超绝谓词逃逸与不可坍缩否定链](ch04-s02-catuskoti-tetralemma-and-non-collapsible-predication.md)**）中，我们将深入龙树《中论》与吉藏《大乘玄论》的四句（*catuṣkoṭi*）与四重二谛架构，给出形式化解答。
