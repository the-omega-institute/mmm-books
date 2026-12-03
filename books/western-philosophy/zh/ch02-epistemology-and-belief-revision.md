# 第二章 知识论与信念修正：盖梯尔反例、模态知识算子、有界理性与公共宣告

在柏拉图的《美诺篇》（*Meno* 97a–98a）中，苏格拉底提出了一个奠定西方知识论走向的问题：一个对前往拉里萨（Larissa）的道路抱有正确意见（*orthē doxa*）却从未走过那条路的人，同样能把同伴引向正确的目的地；那么**知识（*epistēmē*）究竟为何比真信念更为珍贵？**苏格拉底的回答是：真信念如同代达罗斯（Daedalus）的雕像，若不用“原因的核算”（*aitias logismos*）将其捆绑固定，便容易在动摇中逃逸。随后在《泰阿泰德篇》（*Theaetetus* 201d–210a）中，柏拉图进一步考察了“带有逻各斯（*logos*，辩护/说明）的真判断即知识”这一定义。这一古老传统在二十世纪分析哲学中被凝练为经典的**JTB 三元分析**：主体 $S$ 知道命题 $P$，当且仅当（i）$P$ 为真，（ii）$S$ 相信 $P$，且（iii）$S$ 相信 $P$ 是得到合理辩护的（Justified True Belief）。

然而，1963 年埃德蒙·盖梯尔（Edmund Gettier）发表了仅三页的经典论文《得到辩护的真信念就是知识吗？》（*Is Justified True Belief Knowledge?*），彻底打破了 JTB 充分性假设。在盖梯尔的“史密斯与琼斯竞聘工作”案例中，史密斯有充分证据相信“琼斯将得到工作且琼斯口袋里有十枚硬币”，并由此合乎逻辑地推出 $P$：“将得到工作的人口袋里有十枚硬币”；结果史密斯自己意外得到了工作，且他自己口袋里恰好也有十枚硬币。此时 $P$ 在现实世界为真，史密斯相信 $P$ 且其信念基于所掌握的证据得到了辩护，但史密斯并不**知道** $P$——因为他的证据同样容许那个“琼斯而非史密斯得职、或得职者口袋无硬币”的可能世界，其成真只是认识论运气（epistemic luck）。

将这一认识论危机形式化，引出了现代形式知识论与信念动力学的四条核心脉络：

1. **盖梯尔反例的证据纤维结构**：当主体通过证据读出映射 $e : X \to B$ 观察世界时，现实锚点状态 $x_0 \in X$ 所在的**证据纤维** $\{x \in X \mid e(x) = e(x_0)\}$ 包含了与当前证据不可分辨的全部候选状态。盖梯尔现象的本质在于：在锚点 $x_0$ 处 $P(x_0)$ 为真、被相信且证据 $e(x_0)$ 为 $P$ 提供辩护，但**同一证据纤维内仍存在某个容许的反例状态 $w$ 使得 $e(w) = e(x_0)$ 而 $\neg P(w)$**。
2. **辛提卡模态知识算子与拓扑内部语义**：辛提卡（Jaakko Hintikka, 1962）在《知识与信念》（*Knowledge and Belief*）中将“知道”处理为可能世界上的全称模态算子 $K$。当不可分辨关系由读出映射 $q : X \to B$ 的等价核给出时，$K(P)$ 恰为 $P$ 在划分拓扑（partition topology）下的 McKinsey–Tarski **拓扑内部**（$\mathrm{interior}(P)$），满足公理 $T$（真理性 $K P \subseteq P$）、公理 $4$（正内省 $K K P = K P$）、合取分配以及公理 $5$（负内省 $\neg K P \implies K \neg K P$）。但一旦离开等价划分、进入一般拓扑空间（如 Sierpiński 空间），负内省公理便不再普遍成立。
3. **逻辑全知难题与计算资源有界知识**：标准可能世界语义隐含了“逻辑全知”（logical omniscience）：凡在证据纤维上恒真的命题，无论识别它需要多高的计算复杂度，主体都被判定为“自动知道”。引入预序资源预算 $r \in R$ 与可用分类器程序族 $\mathrm{programs}(r)$ 后，我们可以严格区分**信息结构可识别性**（`structuralKnowledge`）与**资源预算内可判定性**（`boundedKnowledge`）。
4. **动态认知逻辑、AGM 信念修正与证据四相律**：普拉萨（Jan Plaza, 1989）的公共宣告逻辑（PAL）刻画了真实宣告如何通过收缩可能世界子类型直接生成多主体**共同知识**（common knowledge）；而阿尔库隆、加登福斯与马金森（AGM, 1985）的信念修正理论则揭示了当新证据与先验信念发生冲突时，采用“相容则交、冲突则重置”的修正算子将导致**修正顺序不可交换**（non-commutativity）。

## 一、 证据纤维、模态知识算子、有界知识与信念修正的形式定义

我们在统一的状态—证据读出框架下给出本章六个核心形式概念的定义（`MODEL`）。

::: {#def-wphil-ch02-epistemic-fibers-and-gettier .definition title="盖梯尔见证、纤维知识算子、有界知识、公共宣告与 AGM 冲突修正"}
设 $X$ 为可能世界（或状态）类型，$B$ 为证据（或观察读出）类型，$e : X \to B$ 为证据读出映射：

1. **盖梯尔谓词（Gettier Witness）**：给定命题 $P : X \to \mathrm{Prop}$、证据映射 $e : X \to B$、信念算子 $\mathrm{belief}$、辩护关系 $\mathrm{justified} : B \to (X \to \mathrm{Prop}) \to \mathrm{Prop}$、容许域 $\mathrm{admissible} : X \to \mathrm{Prop}$ 与现实锚点 $x_0 \in X$，称锚点 $x_0$ 处于**盖梯尔状态**（$\mathrm{gettier}(P, e, \mathrm{belief}, \mathrm{justified}, \mathrm{admissible}, x_0)$），若 $P(x_0)$ 为真、$\mathrm{belief}(e, P, x_0)$ 成立、$\mathrm{justified}(e(x_0), P)$ 成立，且存在容许状态 $w \in X$ 满足 $e(w) = e(x_0)$ 及 $\neg P(w)$。
2. **纤维知识算子、对偶可能性与划分拓扑**：对于读出概念 $q : X \to B$ 与事件 $P \subseteq X$，**纤维知识算子**定义为整个等价纤维皆落入 $P$ 的状态集合：

   $$\mathrm{fiberKnowledge}(q, P) := \{a \in X \mid \forall x \in X,\, q(x) = q(a) \implies x \in P\},$$

   其对偶**可能性算子**为 $\mathrm{possibility}(q, P) := \{a \in X \mid \exists x \in X,\, q(x) = q(a) \land x \in P\}$。由读出纤维的任意并集作为开集生成的拓扑称为 $X$ 上的**划分拓扑**（$\mathrm{partitionTopology}(q)$）。
3. **结构知识与资源有界知识**：给定容许域 $A : X \to \mathrm{Prop}$、证据 $e : X \to B$、命题 $P : X \to \mathrm{Prop}$ 与锚点 $x_0 \in X$，**结构知识**（$\mathrm{structuralKnowledge}(A, e, P, x_0)$）要求 $A(x_0) \land P(x_0)$ 且存在理想解码器 $g : B \to \mathrm{Prop}$ 在全空间满足 $\forall x,\, P(x) \leftrightarrow g(e(x))$；给定预序预算类型 $(R, \le)$ 与程序族 $\mathrm{programs} : R \to \mathcal{P}(B \to \mathrm{Prop})$，预算 $r \in R$ 下的**有界知识**（$\mathrm{boundedKnowledge}(\mathrm{programs}, A, e, P, x_0, r)$）进一步要求该解码器必须属于当前预算可达的程序集：$g \in \mathrm{programs}(r)$。
4. **公共宣告与共同知识可达性**：对于多主体可达关系 $\mathrm{access} : \mathrm{Agent} \to \mathrm{State} \to \mathrm{State} \to \mathrm{Prop}$ 与被宣告的事实谓词 $P : \mathrm{State} \to \mathrm{Prop}$，宣告后模型 $\mathrm{announcedModel}(P) := \{s : \mathrm{State} \mid P(s)\}$ 将世界限制在满足 $P$ 的子类型上；**宣告后一步可达**（$\mathrm{announcementStep}$）由任一主体在保留世界间的可达边给出，其自反传递闭包 $\mathrm{Relation.ReflTransGen}$ 刻画群体共同知识视域。
5. **冲突重置信念修正算子与演化—条件化**：对于先验信念集 $A \subseteq X$ 与新证据集 $P \subseteq X$，当 $A \cap P \neq \emptyset$ 时修正取交集 $\mathrm{conditioning}(P, A) = A \cap P$，当 $A \cap P = \emptyset$（证据冲突）时回退重置为新证据集 $P$，此合成规则记作 $\mathrm{revision}(P, A)$。
6. **有限证据纤维的四相分类**：对有限证据纤维 $F \in \mathrm{Finset}\, X$ 与可判定谓词 $P : X \to \mathrm{Prop}$，定义四个证据相（$\mathrm{EvidencePhase}$）：**不可能相**（$\mathrm{impossible}$，$F = \emptyset$）、**稳定真相**（$\mathrm{stableTrue}$，$F \neq \emptyset \land \forall x \in F,\, P(x)$）、**稳定假相**（$\mathrm{stableFalse}$，$F \neq \emptyset \land \forall x \in F,\, \neg P(x)$）与**未决混合相**（$\mathrm{undecided}$，$\exists x \in F,\, P(x)$ 且 $\exists y \in F,\, \neg P(y)$）。
:::

## 二、 盖梯尔反例刻画、S5 模态知识定律与拓扑内部语义

下面的定理给出了盖梯尔状态的充要展开与具体算术见证，并证明了纤维知识算子的 S4/S5 模态代数定律、McKinsey–Tarski 内部等价性，以及划分拓扑与一般拓扑在负内省公理上的严格分水岭（`LEAN ✓`）。

::: {#thm-wphil-ch02-gettier-and-modal-knowledge-laws .theorem lean="D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_iff D5/S3/ConceptDynamics/Epistemic/GettierWitness.gettier_concrete_examples D5/S3/ConceptDynamics/EpistemicOperators/FiberModalOperatorLaws.fiber_knowledge_and_possibility_operator_laws D5/S3/ConceptDynamics/Epistemic/PartitionKnowledgeNegativeIntrospection.partition_knowledge_negative_introspection D5/S3/ConceptDynamics/Epistemic/PartitionAndGeneralNegativeIntrospectionContrast.partition_and_general_negative_introspection_contrast D5/S3/ConceptDynamics/Epistemic/FiberInteriorEquivalence.fiber_interior_equivalence" title="盖梯尔纤维见证、S5 模态知识定律与拓扑内部对比定理"}
在状态—证据读出框架下，以下六项认识论定理成立：

1. **盖梯尔状态的充要分解**（`gettier_iff`，无公理 `[]`）：锚点 $x_0 \in X$ 构成盖梯尔状态，当且仅当 JTB 三条件在 $x_0$ 成立，且同一证据纤维内存在容许反例见证 $w$：

   $$\mathrm{gettier}(P, e, \mathrm{belief}, \mathrm{justified}, \mathrm{admissible}, x_0) \iff P(x_0) \land \mathrm{belief}(e, P, x_0) \land \mathrm{justified}(e(x_0), P) \land \big(\exists w,\, \mathrm{admissible}(w) \land e(w) = e(x_0) \land \neg P(w)\big).$$

2. **盖梯尔现象与非盖梯尔现象的具体见证**（`gettier_concrete_examples`）：在自然数载体 $\mathbb{N}$ 上取 $P(n) := (n = 0)$、常值证据 $e(n) := 7$、辩护条件 $\mathrm{justified}(v, \_) := (v = 7)$ 与容许域 $\mathrm{admissible}(n) := (n = 1)$，则在锚点 $0$ 处：当信念函数取 $\mathrm{beliefAtZero}(\_, \_, n) := (n = 0)$ 时构成严格的盖梯尔状态；当信念函数改为 $\mathrm{beliefAtOne}(\_, \_, n) := (n = 1)$ 时非盖梯尔状态。
3. **纤维知识与可能性算子的模态代数定律**（`fiber_knowledge_and_possibility_operator_laws`）：对任意读出映射 $q : X \to B$，纤维知识算子 $K := \mathrm{fiberKnowledge}(q)$ 与对偶可能性算子 $M := \mathrm{possibility}(q)$ 满足：
   - **真理性（公理 $T$）与扩张性**：$\forall P \subseteq X,\, K(P) \subseteq P$ 且 $P \subseteq M(P)$；
   - **单调性与合取保持**：$P \subseteq Q \implies K(P) \subseteq K(Q)$，$P \subseteq Q \implies M(P) \subseteq M(Q)$，且 $K(P \cap Q) = K(P) \cap K(Q)$；
   - **正内省幂等律（公理 $4$）**：$\forall P \subseteq X,\, K(K(P)) = K(P)$ 且 $M(M(P)) = M(P)$；
   - **模态对偶律**：$\forall P \subseteq X,\, K(P) = (M(P^c))^c$。
4. **划分知识的负内省定律（公理 $5$）**（`partition_knowledge_negative_introspection`）：对任意读出 $q : X \to B$ 与命题 $P \subseteq X$，未知集合 $(K(P))^c$ 在划分拓扑 $\mathrm{partitionTopology}(q)$ 中为开集，且每一点只要不知道 $P$，便必然知道自己不知道 $P$：

   $$\forall x \in X,\, x \notin K(P) \implies x \in K\big((K(P))^c\big).$$

5. **划分拓扑与一般拓扑在负内省上的分水岭**（`partition_and_general_negative_introspection_contrast`）：虽然负内省公理对一切由读出映射生成的划分拓扑恒成立，但在命题空间 $\mathrm{Prop}$ 的一般拓扑（Sierpiński 拓扑，开集为 $\emptyset, \{\mathrm{True}\}, \mathrm{Prop}$）中，内部算子 $\mathrm{interior}$ **不满足**负内省律：

   $$\neg \Big(\forall x : \mathrm{Prop},\, x \notin \mathrm{interior}(\{\mathrm{True}\}) \implies x \in \mathrm{interior}\big((\mathrm{interior}(\{\mathrm{True}\}))^c\big)\Big).$$

6. **McKinsey–Tarski 纤维知识与拓扑内部等价定理**（`fiber_interior_equivalence`）：在划分拓扑 $\mathrm{partitionTopology}(q)$ 下，状态 $x$ 属于命题 $P$ 的拓扑内部当且仅当 $x$ 拥有对 $P$ 的纤维知识：

   $$x \in \mathrm{interior}_{\mathrm{partitionTopology}(q)}(P) \iff \forall y \in X,\, q(y) = q(x) \implies y \in P.$$
:::

::: proof
第 1 项由 `gettier` 定义直接展开；第 2 项在锚点 $0$ 处代入见证 $w = 1$ 核验 $e(1) = 7 = e(0)$ 且 $1 \neq 0$；第 3 项利用等价关系 $q(x) = q(a)$ 的自反性证 $K(P) \subseteq P$、传递性证 $K(K(P)) = K(P)$、全称量词对合取的分配律证 $K(P \cap Q) = K(P) \cap K(Q)$、德摩根律证 $K(P) = (M(P^c))^c$；第 4 项由等价关系对称性与传递性保证：若 $x \notin K(P)$，则与 $x$ 同纤维的任一 $y$ 共享同一纤维故亦满足 $y \notin K(P)$；第 5 项在 Sierpiński 拓扑中取 $x = \mathrm{False}$，此时 $\mathrm{interior}(\{\mathrm{True}\}) = \{\mathrm{True}\}$，其补集 $\{\mathrm{False}\}$ 不是非空开集故内部为空集 $\emptyset$，从而 $\mathrm{False} \notin \emptyset$；第 6 项由划分拓扑开基恰为读出等价类直接导出。完整证明由 Lean 内核检查。
:::

第 5 项对比具有极高的哲学价值：在当代知识论争论中，威廉姆森（Timothy Williamson）等哲学家强烈质疑负内省公理（$5$: $\neg K P \to K \neg K P$），指出主体在边界情形下未必知道自己不知道。我们的形式定理精确指出了原因：**公理 $4$（正内省）只需要拓扑内部算子的幂等性（这对任意拓扑空间皆成立，对应 S4 模态逻辑），而公理 $5$（负内省）则要求开集的补集仍为开集（即既开又闭的等价划分拓扑，对应 S5 模态逻辑）**。一旦证据具有类似 Sierpiński 空间的非对称半可判定性（真时可确证为开集 $\{\mathrm{True}\}$、假时无法与未决分离），负内省便立即失效。

::: {.viz src="fiber-knowledge" preset="partition" height="500"}
**证据切成纤维时，不知道也被知道。** 六个世界被证据切成三条纤维，$P$ 只在 $w_4$ 处为假。时间轴逐行算出 $K(P) = \{w_0, w_1, w_5\}$、它的补集、补集上的 $K$ 与二阶无知：不知道 $P$ 的恰好是整条纤维 $\{w_2, w_3, w_4\}$，$K$ 作用在它上面不变，二阶无知为空。这是 [@thm-wphil-ch02-gettier-and-modal-knowledge-laws] 第 4 项的负内省；在实验室里换到 Sierpiński 框架，就能看到第 5 项的另一面。
:::

## 三、 资源有界知识、公共宣告共同知识与 AGM 信念修正非交换律

接下来，我们解决逻辑全知难题，并转向多主体公共宣告、信念修正与证据提炼的动态定律（`LEAN ✓`）。

::: {#thm-wphil-ch02-bounded-knowledge-announcement-and-revision .theorem lean="D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.resource_monotone_bounded_knowledge D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.bounded_knowledge_implies_structural_knowledge D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.structural_knowledge_not_bounded_counterexample D5/S3/ConceptDynamics/PublicAnnouncement/CommonKnowledgeAfterAnnouncement.true_public_announcement_is_common_knowledge D5/S3/ConceptDynamics/PublicAnnouncement/AdmissibleAnnouncementCommonKnowledge.true_public_announcement_is_common_knowledge_on_admitted_domain D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation D5/S3/ConceptDynamics/Revision/EvolutionConditioningNoncommutation.evolution_and_conditioning_do_not_commute D5/S3/ConceptDynamics/Evidence/ActualEvidenceRefinementStability.actual_evidence_refinement_stability D5/S3/ConceptDynamics/Evidence/EvidenceFourPhaseLaw.finite_classical_four_phase_law" title="有界理性、公共宣告共同知识、信念修正非交换律与证据四相定理"}
关于资源有界认知、动态宣告与证据修正，以下九项定理成立：

1. **有界知识的资源单调性**（`resource_monotone_bounded_knowledge`）：若可用分类程序族 $\mathrm{programs} : R \to \mathcal{P}(B \to \mathrm{Prop})$ 随预算预序单调递增，则当预算从 $r$ 提升至 $s$（$r \le s$）时，有界知识保持不失：

   $$r \le s \implies \big(\mathrm{boundedKnowledge}(\mathrm{programs}, A, e, P, x_0, r) \implies \mathrm{boundedKnowledge}(\mathrm{programs}, A, e, P, x_0, s)\big).$$

2. **有界知识蕴涵结构知识**（`bounded_knowledge_implies_structural_knowledge`）：任意预算 $r$ 下的有界知识必蕴涵忽略资源限制的结构知识：$\mathrm{boundedKnowledge}(\mathrm{programs}, A, e, P, x_0, r) \implies \mathrm{structuralKnowledge}(A, e, P, x_0)$。
3. **结构知识不蕴涵有界知识（反逻辑全知定理）**（`structural_knowledge_not_bounded_counterexample`，无公理 `[]`）：存在具体状态空间与命题（如 $\mathrm{Bool}$ 上的恒真命题 $\top$），使得主体在信息结构上完全可识别该命题（`structuralKnowledge` 成立），但在受限程序预算下（如零预算程序集为空 $\emptyset$）**不具备**有界知识（`boundedKnowledge` 不成立）。
4. **真实公共宣告生成共同知识**（`true_public_announcement_is_common_knowledge`）：若被宣告的事实谓词 $P$ 在现实状态 $x_0$ 为真（$P(x_0)$），则 $x_0$ 可嵌入宣告后子模型 $\mathrm{announcedModel}(P)$ 为锚点 $\hat{x}_0$，且从 $\hat{x}_0$ 沿任意主体可达关系的任意有限步路径（$\mathrm{Relation.ReflTransGen}$）到达的一切状态 $t$ 均满足 $P(t.1)$。
5. **容许域上的公共宣告共同知识定理**（`true_public_announcement_is_common_knowledge_on_admitted_domain`，无公理 `[]`）：在已受先验容许域 $A \subseteq \mathrm{State}$ 限制的模型中，只要现实锚点满足 $x_0 \in A$ 且 $x_0 \in P$，则限制在描述性条件更新域 $A \cap P$ 上的一切多主体有限步可达状态均满足 $P$。
6. **AGM 冲突信念修正的顺序非交换定理**（`revision_conflict_noncommutation`）：在三状态空间 $\mathrm{Fin}\, 3 = \{0, 1, 2\}$ 上，取先验信念集 $A = \{0\}$、新证据 $P = \{1, 2\}$ 与 $Q = \{0, 1\}$，则两次序贯修正的结果严格依赖于证据到达的先后次序：

   $$\mathrm{revision}(Q, \mathrm{revision}(P, A)) = \{1\} \neq \{1, 2\} = \mathrm{revision}(P, \mathrm{revision}(Q, A)).$$

7. **状态演化与证据条件化的非交换定理**（`evolution_and_conditioning_do_not_commute`）：存在状态空间 $X$、集合演化算子 $F : \mathcal{P}(X) \to \mathcal{P}(X)$、证据集 $P$ 与先验集 $A$，使得“先条件化过滤再演化”与“先演化再条件化过滤”严格不等：$F(A \cap P) \neq F(A) \cap P$。
8. **实际证据提炼下的稳定性与分岔消解**（`actual_evidence_refinement_stability`，无公理 `[]`）：若精细证据 $e'$ 提炼粗糙证据 $e$（$\mathrm{Refines}(e, e')$）且锚点 $x_0$ 容许，则粗糙证据纤维上的稳定真（或稳定假）在提炼后的精细纤维上严格保持；若粗糙纤维内同时存在真见证 $w_+$ 与假见证 $w_-$，则并入针对性判别读出 $(x = w_+)$ 或 $(x = w_-)$ 可分别在对应锚点处消除未决性，而并入常值冗余读出则保持混合未决状态。
9. **有限经典证据纤维的四相唯一分类定律**（`finite_classical_four_phase_law`）：对任意有限证据纤维 $F \in \mathrm{Finset}\, X$ 与可判定谓词 $P : X \to \mathrm{Prop}$，在 $\{\mathrm{impossible}, \mathrm{stableTrue}, \mathrm{stableFalse}, \mathrm{undecided}\}$ 四相中，存在且仅存在唯一一个相 $\mathrm{phase}$ 使得 $\mathrm{PhaseHolds}(F, P, \mathrm{phase})$ 成立。
:::

::: proof
第 1 项由程序集单调包含 $\mathrm{programs}(r) \subseteq \mathrm{programs}(s)$ 直接传递存在见证；第 2 项忘却程序属于 $\mathrm{programs}(r)$ 的约束；第 3 项取常值真解码器证结构知识，并用空集无元素反证有界知识；第 4、5 项利用子类型 $\{s \mid P(s)\}$（或 $\{s \mid s \in A \cap P\}$）的元素投影在任意可达路径终点处自带性质 $P$；第 6 项在 $\mathrm{Fin}\, 3$ 上直接计算交集与空交重置；第 7 项在 $\mathrm{Bool}$ 上取 $A = \{\mathrm{false}\},\, P = \{\mathrm{true}\}$ 及将非空集映为全集的饱和演化 $F$；第 8 项利用 $\mathrm{Refines}(e, e')$ 导出精细纤维是粗糙纤维的子集，并对三种合成读出逐一验证；第 9 项对 $F = \emptyset$、全真、全假及存在真假混合四分支作互斥与穷举检验。完整证明由 Lean 内核检查。
:::

## 四、 具体算例：二状态盖梯尔纤维与三状态 AGM 信念修正表

我们通过两个完整展开的有限模型，将定理中的形式机制转化为一目了然的哲学算例（`手工推导`）。

::: {#ex-wphil-ch02-gettier-and-three-state-agm-revision .example title="二状态盖梯尔反例验算与三状态 AGM 信念修正的顺序敏感性"}
**算例一：证据值 $7$ 下的二状态盖梯尔反例（对应 `gettier_concrete_examples`）。**
考虑子集 $\{0, 1\} \subset \mathbb{N}$，其中 $0$ 是现实世界（“史密斯自己得职且口袋有十枚硬币”），$1$ 是容许的替代世界（“琼斯得职但口袋只有三枚硬币”）。命题 $P(n) := (n = 0)$，证据读出 $e(0) = e(1) = 7$（两世界向史密斯呈现完全相同的表面证据 $7$）。

| 状态 $n$ | 命题真值 $P(n)$ | 证据读出 $e(n)$ | 容许性 $\mathrm{admissible}(n)$ | 锚点信念 $\mathrm{beliefAtZero}$ | 证据辩护 $\mathrm{justified}(7, P)$ | 纤维知识 $0 \in K(P)$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **现实锚点 $0$** | $\mathrm{True}$ ($0=0$) | $7$ | $\mathrm{False}$ | $\mathrm{True}$ | $\mathrm{True}$ ($7=7$) | **$\mathrm{False}$**（因 $e(1)=7$ 但 $\neg P(1)$） |
| **反例见证 $1$** | $\mathrm{False}$ ($1\neq 0$) | $7$ | $\mathrm{True}$ ($1=1$) | — | $\mathrm{True}$ ($7=7$) | — |

在现实锚点 $0$ 处，JTB 的三个条件全部满足，但因为证据纤维 $e^{-1}(7) = \{0, 1\}$ 中包含容许反例状态 $1$，纤维知识被击穿，精准复现了盖梯尔结构。

**算例二：三状态 $\mathrm{Fin}\, 3$ 上 AGM 冲突修正的非交换路径（对应 `revision_conflict_noncommutation`）。**
设可能世界集为 $\{0, 1, 2\}$，主体初始信念集为 $A = \{0\}$。现有两份新证据：$P = \{1, 2\}$（与初始信念 $A$ 冲突，因 $\{0\} \cap \{1, 2\} = \emptyset$）和 $Q = \{0, 1\}$（与初始信念 $A$ 相容，因 $\{0\} \cap \{0, 1\} = \{0\} \neq \emptyset$）。比较两种证据接收顺序：

1. **路径甲（先收到冲突证据 $P$，后收到相容证据 $Q$）**：
   - 第一步：用 $P = \{1, 2\}$ 修正 $A = \{0\}$。由于 $A \cap P = \emptyset$，触发冲突重置，信念集更新为 $\mathrm{revision}(P, A) = P = \{1, 2\}$。
   - 第二步：再用 $Q = \{0, 1\}$ 修正 $\{1, 2\}$。此时 $\{1, 2\} \cap \{0, 1\} = \{1\} \neq \emptyset$，无冲突直接取交，最终信念集为 $\mathrm{revision}(Q, \mathrm{revision}(P, A)) = \{1\}$。
2. **路径乙（先收到相容证据 $Q$，后收到冲突证据 $P$）**：
   - 第一步：用 $Q = \{0, 1\}$ 修正 $A = \{0\}$。由于 $\{0\} \cap \{0, 1\} = \{0\} \neq \emptyset$，信念集保持为 $\mathrm{revision}(Q, A) = \{0\}$。
   - 第二步：再用 $P = \{1, 2\}$ 修正 $\{0\}$。由于 $\{0\} \cap \{1, 2\} = \emptyset$，触发冲突重置，早先 $Q$ 原本能够排除世界 $2$ 的约束被彻底抹除，最终信念集为 $\mathrm{revision}(P, \mathrm{revision}(Q, A)) = \{1, 2\}$。

由此可见 $\{1\} \neq \{1, 2\}$：在信念修正中，“在旧理论被推翻之前收到一条原本相容的辅助证据 $Q$”，与“在旧理论被 $P$ 推翻重建之后再收到同一条证据 $Q$”，会产生截然不同的认识论后果。
:::

::: {.viz src="fiber-knowledge" preset="gettier" height="500"}
**算例一的盖梯尔状态，逐个世界复算。** 证据恒为 $7$，状态 $0, 1, 2, 3$ 同在一条证据纤维里；紫环标出唯一的容许状态 $1$，品红虚环标出它就是见证：与锚点 $0$ 证据相同，而 $P(1)$ 为假。下方两行算出 $K(P) = \emptyset$：锚点 $0$ 处 $P$ 真、被相信、有辩护，却不是知识。把信念换成“$n = 1$”，或让证据把 $0$ 单独分开，盖梯尔状态随之消失。
:::

同一个实验室的“次序”场景把算例二的两条路径并排放置：上方是初始信念 $A$ 与两份证据，下方两条路径逐步更新。

::: {.viz src="fiber-knowledge" preset="agm" height="500"}
**算例二的两条修正路径。** 先收到 $P$ 的路径在第 1 步遇到冲突（品红箭头），重置为 $\{1, 2\}$，再用 $Q$ 取交得 $\{1\}$；先收到 $Q$ 的路径第 1 步保持 $\{0\}$，第 2 步遇到冲突，重置为 $\{1, 2\}$。两个终点 $\{1\} \neq \{1, 2\}$，与 [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision] 第 6 项一致。
:::

## 五、 哲学史与认识论文献坐标评注

::: {#rem-wphil-ch02-plato-gettier-hintikka-agm-literature .remark title="从柏拉图与克利福德证据主义到动态认知逻辑的形式边界"}
本章的十五条形式化定理为四个长期争论的认识论议题划定了清晰的逻辑边界（`文献结果` / `OPEN`）：

1. **外在主义安全性（Safety）与无假前提要求**：后盖梯尔知识论提出了“无假引理”（no false lemmas）、诺齐克（Robert Nozick）的敏感性（Sensitivity）与索萨（Ernest Sosa）、威廉姆森的安全性（Safety：在邻近可能世界中不轻易犯错）。本章的 `fiberKnowledge` 与 `actual_evidence_refinement_stability`（无公理 `[]`）给出了安全性在证据纤维上的精确表达：真知识要求在当前证据所能锁定的一切容许可能世界上命题恒真；一旦纤维处于 `undecided` 混合相，无论主观辩护多强，都存在被格蒂尔化的风险。
2. **克利福德与科尼—费尔德曼的证据主义（Evidentialism）**：克利福德（W. K. Clifford, 1877）主张“在证据不足时相信任何事情在任何时候都是错误的”，科尼与费尔德曼（Conee & Feldman, 1985）主张认知态度（相信、拒斥或悬置判断）应当严格契合证据。定理 `finite_classical_four_phase_law` 为这一规范要求提供了定性分类基石：在有限容许纤维上，每一命题唯一地处于**不可能相**、**稳定真相**（支持相信）、**稳定假相**（支持拒斥）或**未决混合相**（要求悬置判断或寻求提炼证据）。
3. **摩尔句（Moore Sentences）与动态公共宣告的边界**：在 `true_public_announcement_is_common_knowledge` 中，被宣告的 `predicate : State → Prop` 是关于客观世界状态的**描述性（外延固定）谓词**，宣告后必然成为共同知识。然而在普拉萨的完整 PAL 文献中，若宣告的是包含认知算子的摩尔句“$p$ 为真，但你还不知道 $p$”（$p \land \neg K_b p$），该句在宣告前为真，但恰恰因为它的公开宣告消除了所有 $\neg p$ 世界、使听者知道了 $p$，该摩尔句本身在宣告后的更新模型中反而变为**假**！区分**状态描述性谓词的宣告稳定性**与**高阶认知公式的自挫性（self-defeating announcement）**，是连接本章定理与动态认知逻辑文献的关键桥梁。
:::

## 六、 本章分节深化路线图

围绕模态内省边界与动态信念修正两条主线，本章在以下两个专题分节中展开系统深化与具体算例验算：

1. **[2.1 克里普克认知框架、正内省公理与高阶无知边界](ch02-s01-kripke-frames-and-kk-failure.md)**：系统剖析克里普克关系框架、麦金西—塔斯基拓扑内部语义与反怀疑论局部闭合定律。定理 [@thm-wp-ch02-s01-topological-s4-and-sierpinski-ignorance] 证明了一般拓扑知识算子 $K_{\mathcal{T}} = \mathrm{interior}$ 的四条 S4 基本定律（含正内省幂等律 $K_{\mathcal{T}}(K_{\mathcal{T}}(P)) = K_{\mathcal{T}}(P)$）、划分拓扑内部与读出纤维知识的逐点等价性，以及 Sierpiński 拓扑空间上负内省的失效与二阶无知集 $\mathrm{Ign}^2_K(P)$ 的非空见证（并与非传递误差阈值框架下 $K P \to K K P$ 的失效作精确对比）；定理 [@thm-wp-ch02-s01-vacuous-omniscience-factivity-and-fiber-closure] 则证明了空证据纤维上的空洞全知退化、稳健知识（`robustKnowledge`）的锚点真理性，以及局部证据纤维蕴涵（`fiberImplication`）在不具备全局逻辑蕴涵时依然保持稳健知识闭合的反怀疑论定理。
2. **[2.2 AGM 信念收缩、有界证据核与动态公共宣告](ch02-s02-agm-belief-contraction-and-dynamic-updates.md)**：深入刻画 AGM 信念变化、贝尔纳普—邓恩双边四值证据核以及群体讨论的盲区上界。定理 [@thm-wp-ch02-s02-trichotomy-commutation-and-pullback] 证明了客观世界不变时认知结论变化的归因三分律（容许域、证据读出或推理映射必有一变）、纯描述性条件更新的顺序交换律以及确定性状态演化与未来证据逆像拉回的恒等式 $f(A \cap f^{-1}(E_{\mathrm{fut}})) = f(A) \cap E_{\mathrm{fut}}$；定理 [@thm-wp-ch02-s02-conflicting-evidence-and-nonexplosion] 证明了双边四值证据格 $\mathrm{Bool} \times \mathrm{Bool}$ 中反面证据驱动纯正支持向过决定冲突态 $\mathrm{bothSupported} = (\mathrm{true}, \mathrm{true})$ 的单调跃迁以及双边正支持蕴涵的非爆炸性（$\varphi, \neg\varphi \not\models_+ \psi$）；定理 [@thm-wp-ch02-s02-announcement-reachability-and-blind-spot] 则证明了原状态载体上的公共宣告共同知识可达性，以及纯粹基于既有联合证据读出的有界讨论永远无法消除群体联合盲区的不可能性定理。

上面三张图与 2.1、2.2 节的图都取自同一个完整实验室。实验室里还可以改写命题、换成误差裕度或 Sierpiński 框架、改写两份证据，或把讨论的第 3 轮换成一次实验。

::: {.viz src="fiber-knowledge" height="620"}
**证据纤维上的知识实验室。** 三个场景：分辨不出的范围与逐层算出的知识、两份证据的两种次序、两人讨论后的联合读出；八张实验卡分别对应本章与 2.1、2.2 节的算例。
:::
