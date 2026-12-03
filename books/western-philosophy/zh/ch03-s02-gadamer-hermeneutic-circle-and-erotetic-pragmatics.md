# 3.2 伽达默尔诠释学循环、语义不动点与问答逻辑语用学

如果说[第 3.1 节](ch03-s01-frege-sense-reference-and-rigid-designators.md)探讨的弗雷格、罗素与克里普克传统聚焦于“词项如何跨越语境锚定外部对象”，那么自施莱尔马赫（Friedrich Schleiermacher）、狄尔泰（Wilhelm Dilthey）经海德格尔（Martin Heidegger）到伽达默尔（Hans-Georg Gadamer）的大陆哲学诠释学（hermeneutics），则直面文本、历史与对话中另一个更为曲折的问题：**当局部词句的意义依赖于整体语境的先行领会，而整体的意义又只能通过局部词句的逐层展开来修正时，客观或主体间可共享的“理解”究竟是如何可能的？**

在《真理与方法》（*Wahrheit und Methode*, 1960）中，伽达默尔将这一古老的**诠释学循环**（hermeneutic circle）与柯林武德（R. G. Collingwood）的**问答逻辑**（logic of question and answer）结合起来，提出了四项极具形式化潜力的哲学论题：

1. **前理解、视域参数与诠释不动点**：海德格尔在《存在与时间》（§32）中指出，诠释绝非无预设的白板投射，而是建立在先行具有（*Vorhabe*）、先行见到（*Vorsicht*）与先行掌握（*Vorgriff*）之上的动态修正。在概念动力学中，一次文本解读达成的自洽稳态正是解释更新算子在给定**诠释视域参数**（读者准入、背景预设、评价目标）下的**相对解释不动点**。但这立即引出形式追问：保持文本与语法规则完全不变，单纯改变读者的前理解视域参数，是否会稳定收敛到截然相反的不动点？内部自洽的不动点与客观事实（actuality）之间存在怎样的重数谱与现实性鸿沟？
2. **视域融合（*Horizontverschmelzung*）与相互承认的联合可实现性**：伽达默尔认为，成功的对话并非一方消融于另一方，而是双方视域的融合。在形式通信中，若对话双方各自报告的诠释判断在准入世界集 $\mathrm{Adm}$ 中分别都有某个可能世界予以支持（单独可实现），这是否足以保证双方达成了共享同一可能世界的**相互承认**（mutual recognition）？
3. **问答逻辑对偶性与语义闭包逃逸**：伽达默尔在《真理与方法》第三部分提出一条著名论断：“理解一个文本，就是理解该文本作为回答所针对的那个**问题**。”在贝尔纳普（Nuel Belnap, 1976）、辛提卡（Jaakko Hintikka）与格罗内迪克—斯托克霍夫（Groenendijk & Stokhof, 1984）的形式问答逻辑（erotetic logic）中，这一洞见转化为**有效概念精化与可回答布尔问题集之间的精确对偶定理**：一套诠释框架比另一套更为深邃，当且仅当它能回答后者所能回答的一切问题，并至少开启一个后者无法回答的新问题；而引入新概念之所以能打破既有视域的僵局，当且仅当该概念逃逸出既有概念族的**语义闭包**（semantic closure）。
4. **叙事一致性的上边缘（Coboundary）判据与多通道联合无损交流**：当一部长篇经典或历史叙事由多个相互重叠的局部章节组成，且不同章节之间存在视角转换因子 $t_{ij}(x)$ 时，何时才能将这些局部诠释拼合为全局一致的**叙事标架**（global interpretive frame）？当读者通过多条本身有损的局部阅读通道同时接收信息时，何时能够无损重构作品的完整意义剖面？

本节将这四大诠释学与问答语用学核心问题严格铸造为九条机器验证定理，并给出视域融合失败、问答代数对偶及上边缘叙事拼合的完整有限手算。

## 3.2.1 诠释视域不动点、相互承认、问题代数与叙事上边缘的形式定义

我们首先定义诠释语境不动点、双报告相互承认、可回答布尔问题代数、语义闭包以及局部转换数据的上边缘条件。

::: {.definition #def-wp-ch03-s02-hermeneutic-erotetic-and-coboundary title="诠释不动点、相互承认、可回答布尔问题集、语义闭包与叙事上边缘"}
设 $X$ 为可能世界或文本底层状态载体。

1. **诠释语境、相对解释不动点与现实性鸿沟**：
   - **诠释语境** $\mathrm{InterpretationContext}$ 由五元组 $(\mathrm{text}, \mathrm{readerAdmission}, \mathrm{background}, \mathrm{evaluationGoal}, \mathrm{interpretationRule})$ 构成；概念演化序列 $c : \mathbb{N} \to \mathrm{Concept}$ 在阶段 $n$ 达成**相对解释不动点**（$\mathrm{IsRelativeInterpretationFixedPoint}$），是指 $c(n+1)$ 与 $c(n)$ 概念等价且在当前语境下赋予相同的解释意义；
   - 对状态集更新算子 $F : \mathcal{P}(S) \to \mathcal{P}(S)$，满足 $F(A) = A$ 的子集 $A \subseteq S$ 称为**集合不动点**；若非空现实状态集 $\mathrm{actual} \subseteq \mathcal{P}(S)$ 不包含 $F$ 的唯一不动点 $A^*$（即 $A^* \notin \mathrm{actual}$），则称 $F$ 存在**现实性鸿沟**（actuality gap）。
2. **双视域报告的相互承认（Mutual Recognition）**：给定准入世界集合 $\mathrm{Adm} \subseteq X$、两位解释者的概念读出 $C_1, C_2 : X \to \mathrm{Bool}$ 以及各自的报告值 $(b_1, b_2) \in \mathrm{Bool} \times \mathrm{Bool}$，称报告对 $(b_1, b_2)$ 在 $\mathrm{Adm}$ 下达成**相互承认**（$\mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$），如果存在**同一个**共同准入世界 $w \in \mathrm{Adm}$ 同时实现两项报告：

   $$
   \exists w \in \mathrm{Adm},\quad C_1(w) = b_1 \;\land\; C_2(w) = b_2.
   $$

3. **有效读出精化、可回答布尔问题代数与语义闭包**：
   - 将读出 $q : X \to C$ 的余域限制到其实际达到的像集 $\mathrm{range}(q)$，所得满射 $q_{\mathrm{eff}} : X \to \mathrm{range}(q)$ 称为 $q$ 的**有效读出**；若存在转换映射 $h : \mathrm{range}(q_{\mathrm{fine}}) \to \mathrm{range}(q_{\mathrm{coarse}})$ 使得 $q_{\mathrm{coarse,eff}} = h \circ q_{\mathrm{fine,eff}}$，则称 $q_{\mathrm{fine}}$ **有效精化**（effectively refines）$q_{\mathrm{coarse}}$；
   - 读出 $q$ 的**可回答布尔问题集** $\mathcal{Q}_{\mathrm{Bool}}(q) := \{p : X \to \mathrm{Bool} \mid \exists d : C \to \mathrm{Bool},\ p = d \circ q\}$ 是全部可由 $q$ 的读出值唯一决定的二元是非问题集合；
   - 给定已有概念包 $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$，其联合等价核为 $\mathrm{jointKernel}(\Gamma) := \{(x,y) \in X \times X \mid \forall d \in \Gamma,\ d(x) = d(y)\}$；在 $\mathrm{jointKernel}(\Gamma)$ 的每个等价类上保持恒定的候选概念集合称为 $\Gamma$ 的**语义闭包**（$\mathrm{SemanticClosure}(\Gamma)$）。
4. **叙事转换上边缘（Transition Coboundary）与多通道联合无损通信**：
   - 设群 $G$ 为诠释视角变换群。在局部段落索引集 $I$ 的重叠声明对 $(i,j)$ 及重叠点 $x$ 上，给定转换系数 $t_{ij}(x) \in G$。若存在一族局部标架系数 $g_i(x) \in G$ 满足在一切声明重叠处均有 $g_i(x) = t_{ij}(x) \cdot g_j(x)$，则称该叙事系统存在**全局诠释标架**（global frame）；若存在局部单位元 $u_i(x) \in G$ 使得 $t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x)$，则称转换数据构成**群值上边缘**（transition coboundary）；
   - 设多通道行为读出为 $\{\mathrm{behavior}_i : X \to B_i\}_{i \in I}$，各通道压缩器为 $\mathrm{compress}_i : B_i \to M_i$，其联合行为读出为 $\mathrm{fullBehavior}(x) = (\mathrm{behavior}_i(x))_{i \in I}$，联合消息读出为 $\mathrm{jointMessage}(x) = (\mathrm{compress}_i(\mathrm{behavior}_i(x)))_{i \in I}$。
:::

## 3.2.2 诠释学循环的不动点重数谱、前理解分岔与视域融合阻碍定理

下面的第一组定理刻画了诠释学循环何时收敛、前理解视域参数如何分岔出相异不动点、内部自洽为何不等于客观真实，以及为何两位各自言之有据的对话者仍可能无法达成伽达默尔式的“视域融合”。

::: {.theorem #thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion title="诠释循环不动点收敛、视域参数分岔、现实性鸿沟与相互承认阻碍定理" lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.separate_realizability_does_not_imply_mutual_recognition"}
关于文本解释的循环收敛、视域参数选择与主体间相互承认，以下四项结论成立：

1. **相邻阶段概念等价与意义稳定达成相对解释不动点**（`conceptual_equivalence_and_stability_reach_fixed_point`）：在任意阶段 $n$，若第 $n+1$ 阶段的概念 $c(n+1)$ 与第 $n$ 阶段的概念 $c(n)$ 在所给等价关系下概念等价，且两者在同个语境 $\mathrm{context}$ 下具有相同的解释意义，则阶段 $n$ 满足相对解释不动点谓词 $\mathrm{IsRelativeInterpretationFixedPoint}$。
2. **前理解视域参数在固定文本与规则下分岔选择相异不动点**（`context_parameters_can_select_distinct_fixed_points`）：在保持文本（$\mathrm{text}$）与解释规则（$\mathrm{interpretationRule}$）完全固定的有限模型中，存在仅在读者准入、背景预设与评价目标三个视域参数上相异的两个语境 $\mathrm{baselineContext}$ 与 $\mathrm{alternateContext}$，它们各自拥有唯一的不动点意义，但前者为全假三元组 $(\mathrm{false}, \mathrm{false}, \mathrm{false})$，后者为全真三元组 $(\mathrm{true}, \mathrm{true}, \mathrm{true})$。
3. **诠释更新算子的不动点重数四相谱与现实性鸿沟**（`fixed_point_multiplicity_and_actuality_gap`）：在具体集合状态空间上，自更新算子可分别呈现**(i) 无不动点**、**(ii) 唯一不动点**、**(iii) 多个不动点**与**(iv) 全状态皆为不动点**四种相态；更进一步，存在非空的现实状态集合 $\mathrm{actual}$，使得某更新算子虽拥有**唯一**的自洽不动点，该不动点却严格落在 $\mathrm{actual}$ 之外。
4. **单独可实现性不蕴含视域融合的相互承认**（`separate_realizability_does_not_imply_mutual_recognition`）：在布尔世界载体 $\mathrm{Bool}$ 上，存在准入世界集 $\mathrm{Adm} \subseteq \mathrm{Bool}$、两个概念读出 $C_1, C_2 : \mathrm{Bool} \to \mathrm{Bool}$ 以及报告值 $(b_1, b_2)$，使得 $C_1$ 的报告在某准入世界 $w_1 \in \mathrm{Adm}$ 中得以实现（$C_1(w_1) = b_1$），$C_2$ 的报告也在某准入世界 $w_2 \in \mathrm{Adm}$ 中得以实现（$C_2(w_2) = b_2$），但二者**不满足相互承认**（$\neg \mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$，不存在任何共同世界 $w \in \mathrm{Adm}$ 同时满足两方报告）。
:::

::: {.proof}
第 (1) 款由相对不动点记录字段的定义展开直接验证。第 (2) 款在三元布尔意义空间上固定同一文本与同一规则，对两组不同背景与目标参数求值，直接验证 $(\mathrm{false},\mathrm{false},\mathrm{false})$ 与 $(\mathrm{true},\mathrm{true},\mathrm{true})$ 分别为各自语境的不动点且二者不等。第 (3) 款在 $\mathcal{P}(\mathrm{Unit})$ 与 $\mathcal{P}(\mathrm{Bool})$ 上分别取补集翻转、常值空集、与 $\{\mathrm{false}\}$ 取交、恒等映射见证四相重数谱，并取 $\mathrm{actual} = \{\mathrm{Set.univ}\}$ 使常值空集算子的唯一不动点 $\emptyset \notin \mathrm{actual}$。第 (4) 款取 $\mathrm{Adm} = \{\mathrm{false}, \mathrm{true}\}$、恒等读出 $C_1(w) = w$、否定读出 $C_2(w) = \neg w$（或同读出下相反报告 $b_1 = \mathrm{true}, b_2 = \mathrm{false}$），则 $w_1 = \mathrm{true}$ 实现前者，$w_2 = \mathrm{false}$ 实现后者，但无单一 $w$ 能同时令 $w = \mathrm{true}$ 且 $w = \mathrm{false}$。
:::

定理 [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion]（第 (4) 款）精准刻画了诠释学对话中的“表面兼容而深层分裂”：两位批评家或历史学家各自援引准入证据集 $\mathrm{Adm}$ 中的某个真实案例来支撑自己的解读（单独可实现），但因为他们所依赖的隐含背景世界 $w_1 \neq w_2$ 互不相容，两套解读无法在任何一个统一的客观世界中共同成立。真正的“视域融合”绝非各自孤立举证的简单并列，而是要求非空的纤维交集 $\mathrm{Adm} \cap C_1^{-1}(b_1) \cap C_2^{-1}(b_2) \neq \emptyset$。

## 3.2.3 柯林武德—伽达默尔问答对偶性与概念严格新颖性判据

为什么伽达默尔说“文本的意义由它所回答的问题域所界定”？在形式问答逻辑中，一个概念读出 $q : X \to C$ 的认知力量，恰恰由它所能确定回答的二元是非问题集合 $\mathcal{Q}_{\mathrm{Bool}}(q)$ 所刻画。下面的第二组定理证明了概念精化序与可回答问题包含序之间的严格范畴对偶，并给出了新概念何时才能真正打破既有诠释盲区的充要判据。

::: {.theorem #thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty title="问题代数对偶定理、严格有效精化新问题判据与语义闭包逃逸定理" lean="D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.effective_refinement_iff_question_inclusion D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.strict_effective_refinement_iff_new_question D5/S3/ConceptDynamics/DefinitionEscapeLaws/SemanticClosureStrictNoveltyCriterion.semantic_closure_strict_novelty_criterion"}
关于概念读出的有效精化、可回答布尔问题代数以及概念扩张的严格新颖性，以下三项结论成立：

1. **有效读出精化与可回答布尔问题集包含的对偶等价**（`effective_refinement_iff_question_inclusion`）：将粗糙读出 $q_{\mathrm{coarse}}$ 与精细读出 $q_{\mathrm{fine}}$ 的余域分别限制到其实际达到的像集后，粗糙有效读出可经由精细有效读出分解（即 $q_{\mathrm{fine}}$ 有效精化 $q_{\mathrm{coarse}}$），当且仅当每一个能由 $q_{\mathrm{coarse}}$ 回答的布尔问题都能由 $q_{\mathrm{fine}}$ 回答：

   $$
   \mathrm{EffectiveRefines}(q_{\mathrm{coarse}}, q_{\mathrm{fine}}) \iff \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}).
   $$

2. **严格有效精化当且仅当开启全新可回答问题**（`strict_effective_refinement_iff_new_question`）：精细有效读出**严格**精化粗糙有效读出，当且仅当 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$ 且存在至少一个布尔问题 $p : X \to \mathrm{Bool}$，它能由 $q_{\mathrm{fine}}$ 确定回答，却无法由 $q_{\mathrm{coarse}}$ 回答（$p \in \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}) \setminus \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}})$）。
3. **语义闭包逃逸的严格新颖性判据**（`semantic_closure_strict_novelty_criterion`）：向既有概念包 $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$ 中并入一个候选概念 $\mathrm{candidate} : X \to \mathrm{Output}$ 时，扩展包 $\Gamma \cup \{\mathrm{candidate}\}$ 的联合不可分辨核严格缩小（即真正增加了对世界状态的分辨力），当且仅当 $\mathrm{candidate}$ 不属于 $\Gamma$ 的语义闭包：

   $$
   \mathrm{jointKernel}(\Gamma \cup \{\mathrm{candidate}\}) \subsetneq \mathrm{jointKernel}(\Gamma) \iff \mathrm{candidate} \notin \mathrm{SemanticClosure}(\Gamma).
   $$
:::

::: {.proof}
第 (1) 款正向由复合结合律 $(d \circ h) \circ q_{\mathrm{fine,eff}} = d \circ (h \circ q_{\mathrm{fine,eff}}) = d \circ q_{\mathrm{coarse,eff}}$ 给出问题集包含；反向对粗糙像集中的每个可达标签 $c \in \mathrm{range}(q_{\mathrm{coarse}})$ 考察其特征指示布尔问题 $\chi_c(x) := (q_{\mathrm{coarse}}(x) == c)$，由 $\chi_c \in \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$ 可知精细读出相等必迫使粗糙读出相等，从而在可达像集上唯一诱导出分解映射 $h$。第 (2) 款将严格精化拆解为单向精化加反向不精化，并对反向不精化应用第 (1) 款的逆否命题即得新布尔问题见证 $p$。第 (3) 款利用 $\mathrm{jointKernel}(\Gamma \cup \{\mathrm{candidate}\}) = \mathrm{jointKernel}(\Gamma) \cap \ker(\mathrm{candidate})$：交集为真子集当且仅当存在 $(x,y) \in \mathrm{jointKernel}(\Gamma)$ 满足 $\mathrm{candidate}(x) \neq \mathrm{candidate}(y)$，即 $\mathrm{candidate} \notin \mathrm{SemanticClosure}(\Gamma)$。
:::

## 3.2.4 叙事全局一致性的上边缘判据与多通道联合无损交流

一部复杂的哲学著作或历史文献往往包含多个局部视角或多重表达通道。何时局部视角的转换能够拼合成全局统一的诠释框架？何时多条各自有损的阅读通道合在一起能无损还原作者的完整意图？

::: {.theorem #thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication title="全局叙事标架上边缘充要判据与多通道联合无损通信定理" lean="D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary D5/S3/ConceptDynamics/Communication/JointLosslessCommunicationCriterion.joint_lossless_communication_criterion"}
关于跨段落群值视角转换的全局一致性与多通道联合通信，以下两项结论成立：

1. **全局诠释标架存在的转换上边缘充要条件**（`global_frame_iff_transition_coboundary`）：对于取值于群 $G$ 的局部重叠转换数据 $\{t_{ij}(x)\}$，存在满足所有重叠相容方程 $g_i(x) = t_{ij}(x) \cdot g_j(x)$ 的全局标架族 $\{g_i(x)\}$，当且仅当该转换数据是上边缘——即存在一族局部单位元素 $u_i(x) \in G$，使得在每一处声明重叠上均有：

   $$
   t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x).
   $$

2. **多通道联合无损通信准则与单通道非单射反例**（`joint_lossless_communication_criterion`）：设多通道行为读出为 $\{\mathrm{behavior}_i\}_{i \in I}$，各通道消息压缩映射为 $\{\mathrm{compress}_i\}_{i \in I}$：
   - **联合无损充要条件**：联合消息读出保持完整行为等价核（$\ker(\mathrm{jointMessage}) = \ker(\mathrm{fullBehavior})$），当且仅当联合压缩映射 $\mathrm{jointCompression}$ 在实际实现的行为剖面值域 $\mathrm{range}(\mathrm{fullBehavior})$ 上是单射；
   - **单通道无损是充分但非必要条件**：若每个通道压缩器 $\mathrm{compress}_i$ 在各自通道值域上均为单射，则联合通信必无损；然而，在布尔双通道模型 $I = X = \mathrm{Bool}$ 中，存在使联合通信**完全无损**、但单个通道压缩器在各自值域上**并非皆为单射**的显式反例；
   - **交等价关系的唯一满射下降**：对满足满射投影兼容条件的两个等价关系 $\mathrm{first}, \mathrm{second}$，存在唯一的满射下降映射通向其交商空间 $\mathrm{Quotient}(\mathrm{first} \sqcap \mathrm{second})$。
:::

::: {.proof}
第 (1) 款中，若存在全局标架满足 $g_i(x) = t_{ij}(x) \cdot g_j(x)$，取局部单位 $u_i(x) := g_i(x)^{-1}$ 即得 $u_i(x)^{-1} \cdot u_j(x) = g_i(x) \cdot g_j(x)^{-1} = t_{ij}(x)$；反之，若 $t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x)$，直接令 $g_i(x) := u_i(x)^{-1}$ 即满足全部重叠方程。第 (2) 款通过展开等价核相等与值域上单射的定义证明第一部分；在 $I = X = \mathrm{Bool}$ 上，令两通道行为均为恒等映射 $\mathrm{behavior}_i(x) = x$，第一通道压缩器为恒等 $\mathrm{compress}_{\mathrm{false}}(b) = b$（单射），第二通道压缩器为常值映射 $\mathrm{compress}_{\mathrm{true}}(b) = \mathrm{false}$（非单射），由于实现的行为剖面都在对角线 $\{(0,0), (1,1)\}$ 上，第一通道已将其完全分离，故联合通信无损而第二通道有损。
:::

## 3.2.5 显式有限算例：视域融合阻碍、问答精化表与 $\mathbb{Z}_2$ 叙事上边缘手算

我们通过三个有限算例，逐项手算定理 [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion]、定理 [@thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty] 与定理 [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication] 的核心构造。

::: {.example #ex-wp-ch03-s02-horizon-mutual-recognition-and-coboundary-table title="双视域相互承认阻碍表、四状态问答代数对偶与 Z2 叙事上边缘手算"}
**算例一：单独可实现但无法达成视域融合（相互承认）的二元模型（对应 `separate_realizability_does_not_imply_mutual_recognition`）。**
设文本涉及的历史可能世界集为 $\mathrm{Adm} = \{w_0, w_1\} = \{\mathrm{false}, \mathrm{true}\}$。解释者甲与解释者乙采用相同的概念读出 $C_1(w) = C_2(w) = w$，但甲根据文献片段主张报告 $b_1 = \mathrm{false}$，乙根据另一片段主张报告 $b_2 = \mathrm{true}$：

- **甲的单独可实现性**：在准入世界 $w_0 = \mathrm{false} \in \mathrm{Adm}$ 中，$C_1(w_0) = \mathrm{false} = b_1$，故甲的解读有准入世界支撑；
- **乙的单独可实现性**：在准入世界 $w_1 = \mathrm{true} \in \mathrm{Adm}$ 中，$C_2(w_1) = \mathrm{true} = b_2$，故乙的解读亦有准入世界支撑；
- **联合相互承认测试**：检查 $\mathrm{Adm}$ 中的每个世界是否同时满足 $C_1(w) = b_1 \land C_2(w) = b_2$：
  - 在 $w_0 = \mathrm{false}$ 处：$C_1(w_0) = b_1$ 成立，但 $C_2(w_0) = \mathrm{false} \neq b_2$；
  - 在 $w_1 = \mathrm{true}$ 处：$C_2(w_1) = b_2$ 成立，但 $C_1(w_1) = \mathrm{true} \neq b_1$。

联合纤维交集为空集 $\emptyset$，故 $\neg \mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$。

**算例二：三状态空间 $X = \{s_0, s_1, s_2\}$ 上的问答代数对偶与语义闭包逃逸（对应 `strict_effective_refinement_iff_new_question` 与 `semantic_closure_strict_novelty_criterion`）。**
设粗糙读出 $q_{\mathrm{coarse}} : X \to \{A, B\}$ 将状态划分为 $\{s_0, s_1\} \mapsto A$ 与 $\{s_2\} \mapsto B$；精细读出 $q_{\mathrm{fine}} : X \to \{0, 1, 2\}$ 将三个状态完全分离。我们来清点两者的可回答布尔问题集 $\mathcal{Q}_{\mathrm{Bool}}$（写成真值元组 $(p(s_0), p(s_1), p(s_2)) \in \{0,1\}^3$）：

| 读出层级 | 等价核划分 | 可回答布尔问题数 $|\mathcal{Q}_{\mathrm{Bool}}|$ | 可回答布尔问题列表 $(p(s_0), p(s_1), p(s_2))$ | 语义闭包诊断 |
| :--- | :---: | :---: | :---: | :--- |
| **粗糙视域 $q_{\mathrm{coarse}}$** | $\{\{s_0, s_1\}, \{s_2\}\}$ | $2^2 = 4$ 个 | $(0,0,0),\ (1,1,0),\ (0,0,1),\ (1,1,1)$ | 凡满足 $p(s_0)=p(s_1)$ 的概念皆在闭包内 |
| **精细视域 $q_{\mathrm{fine}}$** | $\{\{s_0\}, \{s_1\}, \{s_2\}\}$ | $2^3 = 8$ 个 | 上述 $4$ 个 $+$ 新增 $4$ 个：$(1,0,0), (0,1,0), (1,0,1), (0,1,1)$ | 问题 $p^*(s) = (s == s_0) = (1,0,0)$ 逃逸出粗糙闭包 |

可以看到，$\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subsetneq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$，且逃逸出粗糙语义闭包的新问题 $p^* = (1,0,0)$ 恰恰切开了原本粘连在等价类 $A = \{s_0, s_1\}$ 中的两个状态。

**算例三：三章节重叠叙事在二元翻转群 $G = \mathbb{Z}_2 = \{+1, -1\}$ 上的上边缘可拼合性手算（对应 `global_frame_iff_transition_coboundary`）。**
设一部哲学对话录含三个两两重叠的章节 $I = \{1, 2, 3\}$，每个章节可取正面字面解读（$+1$）或反讽解读（$-1$），跨章节视角转换系数 $t_{ij} \in \{+1, -1\}$：

1. **上边缘相容情形**：设 $t_{12} = -1$（第 1 章与第 2 章视角相反），$t_{23} = -1$（第 2 章与第 3 章视角相反），$t_{13} = +1$（第 1 章与第 3 章视角相同）。取局部单位 $u_1 = +1, u_2 = -1, u_3 = +1$，则对所有重叠对均有 $t_{ij} = u_i^{-1} u_j$，由此给出全局一致的诠释标架 $g_1 = +1$（正面）、$g_2 = -1$（反讽）、$g_3 = +1$（正面）。
2. **非上边缘阻挫情形**：若三个重叠处的转换系数皆为反讽翻转 $t_{12} = t_{23} = t_{13} = -1$，则沿闭环乘积为 $t_{12} t_{23} t_{31} = (-1)^3 = -1 \neq +1$。由于任何上边缘的闭环乘积恒为 $(u_1^{-1} u_2)(u_2^{-1} u_3)(u_3^{-1} u_1) = +1$，该三章节反讽环违反上边缘条件，故**不存在**任何全局自洽的诠释标架。
:::

::: {.viz src="naming-loop" preset="coboundary" height="500"}
**算例三第 1 种情形：三章拼成一部书。** 三角形的三个顶点是三章，边上标着转换系数 $t_{12} = -1$、$t_{23} = -1$、$t_{13} = +1$。箭头从第 1 章的 $+1$ 出发，传到第 2 章得 $-1$、第 3 章得 $+1$，回到第 1 章仍要求 $+1$，与出发时一致。逐一检验八种读法，恰有 $u = (+1, -1, +1)$ 与 $(-1, +1, -1)$ 两种满足 $t_{ij} = u_i^{-1} u_j$。这对应定理 [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication] 中转换系数为上边缘、全局标架存在的一侧。
:::

把第三处转换也改成反讽翻转，绕环乘积就由 $+1$ 变成 $-1$，三章再也拼不起来。

::: {.viz src="naming-loop" preset="frustrated" height="500"}
**算例三第 2 种情形：三处反讽翻转，绕一圈回来自相矛盾。** 从第 1 章的 $+1$ 出发，第 2 章得 $-1$、第 3 章得 $+1$，回到第 1 章却要求 $-1$。绕环乘积 $t_{12} t_{23} t_{31} = (-1)^3 = -1$，而任何上边缘的绕环乘积都是 $+1$，八种读法无一相容，全局标架不存在。
:::

## 3.2.6 哲学史坐标与形式证据边界评注

::: {.remark #rem-wp-ch03-s02-schleiermacher-gadamer-hintikka-boundaries title="从施莱尔马赫与伽达默尔到贝尔纳普—辛提卡问答逻辑的形式桥梁"}
本节的九条定理将大陆诠释学与分析语用学这两支长期各自发展的哲学传统焊接在同一个类型论内核之上：

- **诠释学循环的去神秘化**：在施莱尔马赫、海德格尔与伽达默尔那里，“部分与整体的诠释学循环”常被视为一种无法用形式逻辑刻画的本源存在论结构。定理 [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion] 证明，诠释循环的收敛性、前理解视域参数对不动点的多值选择，以及内部融贯性与外部现实性之间的张力（actuality gap），全部可以在精确的不动点动力学中得到无公理（`axioms = []`）的构造性刻画。
- **问答逻辑作为诠释学的代数骨架**：柯林武德在《自传》（1939）与伽达默尔在《真理与方法》（1960）中提出“只有重构文本所回答的问题才能理解文本”，而定理 [@thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty]（`effective_refinement_iff_question_inclusion` 与 `strict_effective_refinement_iff_new_question`）证明了这一命题在数学上是一个**严格的对偶定理**：概念视域的精化关系与可回答布尔问题集的包含关系互为充要条件。
- **上同调视角下的文本融贯性**：定理 [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication]（`global_frame_iff_transition_coboundary`）将“局部段落解读能否拼合为全书统一立意”归结为群值转换系数的 $1$-上边缘判据，从而把文学与哲学诠释中的“反讽悖论环”直接纳入了与[第 4.1 节](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md)形而上学层论粘合完全同构的代数拓扑框架之中。
:::
