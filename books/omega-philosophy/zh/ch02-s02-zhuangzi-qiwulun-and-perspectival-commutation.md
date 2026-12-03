# 2.2 庄子齐物论、彼是方生对偶与跨视角换位不变性

在 [2.1 节](ch02-s01-laozi-nameless-boundary-and-apophatic-cuts.md)与[第二章主章](ch02-relations-as-entities.md)中，我们从《老子》的“有名/无名”之辨出发，揭示了任何名言切分在视域内留下的未名余量以及非饱和概念在粗读出下的正反交叠（[@thm-phil-ch02-dao-boundary-and-relative-complement]）。现在，我们进入《庄子·内篇·齐物论》最核心的视角辩证法——**“彼是方生”**与**“道枢”**：

> “物无非彼，物无非是。自彼则不见，自知则知之。故曰：彼出于是，是亦因彼。彼是方生之说也……彼亦一是非，此亦一是非。果且有彼是乎哉？果且无彼是乎哉？彼是莫得其偶，谓之道枢。枢始得其环中，以应无穷。是亦一无穷，非亦一无穷也。故曰：莫若以明。”

这段千古名文提出了三个层层递进的哲学与形式逻辑问题：

第一，**“彼出于是，是亦因彼”与多元相对同一性（Plural Concept-Relative Identity）**：当观察视域从旧世界 $U_{\mathrm{old}}$ 扩展至新世界 $U_{\mathrm{new}}$ 时，相对否定所新增的“彼之疆域”究竟是什么？当不同学派（如《齐物论》所批评的儒墨之争）各自执持一套概念读出 $q$ 时，为什么同一对命题在一个视角下被判为“同”（同一等价类），在另一个视角下却被判为“异”？

第二，**“道枢”（Pivot of Dao）与跨视角双解释传输（Target-Relative Bi-Interpretation）**：如果不同视角切出的同一性等价关系彼此分歧，观察者怎样才能不陷于某一偏狭视角的固执（“自彼则不见”），而是立于“环中”之“道枢”？在形式概念动力学中，当细视角精化粗视角时，商空间之间存在怎样的唯一满射传输？更有甚者，当两个视角并不存在全局双射同构（各自包含对方忽略的冗余坐标）时，它们在什么条件下依然能够就共同关切的目标问题实现**相互无损的可回答性传输（Target-Relative Bi-Interpretation）**？

第三，**跨视角换位的交换律与非交换信念修正的边界**：在什么条件下，两个不同视角或两次观察更新的先后次序可以自由换位（Perspectival Commutation）而不改变最终的联合读出与状态演化？什么条件下，先后引入两项带有冲突倾向的视角修正却会因为次序不同而导出截然不同的后果（“朝三暮四”与“朝四暮三”背后的次序敏感性）？

本节通过三组经由 Lean 4 内核验证的形式定理，将《庄子·齐物论》的“彼是方生”与“道枢环中”建立在严格的概念动力学与换位不变性基座之上。

---

## 2.2.1 概念相对同一性、针对目标的双解释与互不干扰换位的形式定义

为了精确刻画视角依赖的同一性、跨视角目标恢复以及多观察次序交换律，我们在状态空间上引入以下四项基础定义。

::: {.definition #def-oph-ch02-s02-contextual-identity-and-perspectival-commutation title="概念相对同一性、商精化投影、针对目标的双解释与互不干扰更新（Concept-Relative Identity, Target Bi-Interpretation & Mutual Nondisturbance）"}
设 $X, Y, C, D, T$ 为类型。

1. **概念相对同一性（`ConceptRelativeIdentity`）**：给定概念读出 $q : \operatorname{Concept} X C$，状态空间 $X$ 上相对于概念 $q$ 的**概念同一关系**定义为 $x \equiv_q y :\iff q(x) = q(y)$（即读出等价核 $\operatorname{Setoid.ker}(q)$）。
2. **针对目标的跨视角双解释（`TargetRelativeBiinterpretation`）**：设源系统 $(X, q_X, t_X)$ 与目标系统 $(Y, q_Y, t_Y)$ 分别配备概念读出与目标查询，且存在双向状态转换映射 $\Phi : X \to Y$ 与 $\Psi : Y \to X$。若 $\Phi$ 与 $\Psi$ 在各自读出与目标层面上满足**相互目标恢复假设（Mutual Target Recovery Hypotheses）**——即源目标与目标读出可通过转换映射彼此分解，则称两系统关于目标 $(t_X, t_Y)$ 构成**针对目标的双解释**。
3. **描述性宣告条件化与互不干扰观察更新（Descriptive Announcement & Mutual Nondisturbance）**：
   - 给定准入状态集 $A \subseteq X$ 与描述性谓词 $P \subseteq X$，以 $P$ 对 $A$ 进行**描述性宣告条件化**定义为交集 $\operatorname{descriptiveCondition}(P, A) := A \cap P$。
   - 给定两个观察读出 $q_1 : X \to C_1$、$q_2 : X \to C_2$ 及对应的状态更新算子 $u_1, u_2 : X \to X$，称 $(u_1, u_2)$ 满足**互不干扰条件（Mutual Nondisturbance）**，若 $u_1$ 保持 $q_2$ 的读出不变（$q_2 \circ u_1 = q_2$）且 $u_2$ 保持 $q_1$ 的读出不变（$q_1 \circ u_2 = q_1$），同时各自在先后复合下的读出相容。
4. **冲突信念修正算子（Revision Operators）**：在有限状态空间（如 $\operatorname{Fin} 3 = \{0, 1, 2\}$）上，一步信念修正算子 $R : \operatorname{Set} X \to \operatorname{Set} X$ 将当前候选状态集映射为修正后的存活状态集；若 $R_2(R_1(S)) \ne R_1(R_2(S))$，则称两次修正发生**次序冲突非交换（Revision Conflict Noncommutation）**。
:::

---

## 2.2.2 相对否定增量、概念同一性的严格粗化与多元同一性理论分歧

《庄子·齐物论》云：“彼出于是，是亦因彼。彼是方生之说也。”当观察视域扩张时，“彼（非 $P$）”的新增部分从何而来？而不同视角下的“同”与“异”又遵循怎样的形式规律？

::: {.theorem #thm-oph-ch02-s02-relative-negation-increment-and-plural-identity title="相对否定新增区域定理、概念同一性等价与严格粗化律及多元同一性分歧定理" lean="D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_new_region D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_equivalence D5/S3/ConceptDynamics/Identity/ConceptRelativeIdentity.concept_identity_strictly_coarser_than_equality D5/S3/ConceptDynamics/Identity/PluralIdentityTheoryJudgments.identity_theories_can_disagree_on_distinct_propositions"}
在 Lean 4 形式化内核中，关于视域扩张下的相对否定增量与视角依赖的多元同一性判断，以下四项定理成立：

1. **视域扩张下新旧相对否定之差的精确增量定理（`relative_complement_new_region`）**：设命题 $\operatorname{proposition} \subseteq \operatorname{oldUniverse} \subseteq \operatorname{newUniverse} \subseteq X$。则该命题在新视域中的相对否定与在旧视域中的相对否定之间的集合差，严格等于新开启的视域边疆本身：
   $$\operatorname{relativeNegation}(\operatorname{newUniverse},\; \operatorname{proposition}) \;\setminus\; \operatorname{relativeNegation}(\operatorname{oldUniverse},\; \operatorname{proposition}) = \operatorname{newUniverse} \setminus \operatorname{oldUniverse}.$$
2. **概念相对同一性的等价关系定理（`concept_identity_equivalence`）**：对状态空间 $X$ 上的任意概念读出 $q : \operatorname{Concept} X C$，由读出值相等所诱导的概念同一关系 $x \equiv_q y$（即 $q(x) = q(y)$）恒构成 $X$ 上的一个等价关系（自反、对称、传递）。
3. **概念相对同一性严格粗于绝对相等定理（`concept_identity_strictly_coarser_than_equality`）**：普通绝对相等（$x = y$）恒蕴涵任意概念下的相对同一（$x \equiv_q y$）；反之，从布尔空间 $\mathrm{Bool}$ 到单点类型 $\mathrm{Unit}$ 的常值概念将两个绝不相等的布尔状态（$\mathrm{false} \ne \mathrm{true}$）判定为概念同一（$\mathrm{false} \equiv_{\mathrm{const}} \mathrm{true}$），故概念同一性严格粗于底层绝对相等。
4. **多元同一性理论在相异命题上的分歧定理（`identity_theories_can_disagree_on_distinct_propositions`）**：在布尔载体上存在两个显式构造的不同概念读出 $q_{\mathrm{coarse}}$ 与 $q_{\mathrm{fine}}$，它们诱导出截然不同的同一性理论：第一个视角将 $\mathrm{false}$ 与 $\mathrm{true}$ 判为同一，而第二个视角则将它们严格区分开来。
:::

::: {.proof}
1. 在 `RelativeNegation.lean` 中，由 `relative_complement_expansion` 知新相对否定为 $(\operatorname{oldUniverse} \setminus \operatorname{proposition}) \cup (\operatorname{newUniverse} \setminus \operatorname{oldUniverse})$；因为后一项与 $\operatorname{oldUniverse}$ 不交，从而与前一项不交，从并集中减去前一项即精确剩余 $\operatorname{newUniverse} \setminus \operatorname{oldUniverse}$。
2. 在 `ConceptRelativeIdentity.lean` 中，由等号 `$=$` 的自反性 `Eq.refl`、对称性 `Eq.symm` 与传递性 `Eq.trans` 沿函数 $q$ 拉回，直接构造成等价关系 `Equivalence`。
3. 若 $x = y$，由函数同余 `congrArg q` 立得 $q(x) = q(y)$；而在 $\mathrm{Bool}$ 上取常值映射 $q_{\mathrm{unit}}(b) := ()$，有 $q_{\mathrm{unit}}(\mathrm{false}) = () = q_{\mathrm{unit}}(\mathrm{true})$ 但 $\mathrm{false} \ne \mathrm{true}$。
4. 在 `PluralIdentityTheoryJudgments.lean` 中，对比常值布尔概念 $q_1(b) := \mathrm{true}$ 与恒等布尔概念 $q_2(b) := b$：$q_1(\mathrm{false}) = q_1(\mathrm{true})$ 给出了在视角 $q_1$ 下的同一性，而 $q_2(\mathrm{false}) \ne q_2(\mathrm{true})$ 给出了在视角 $q_2$ 下的相异性。完整证明由 Lean 内核检查。
:::

取主章算例中的四状态视域，可以直接看到第 1 款的增量：

::: {.viz src="dao-name-horizon" preset="expand" height="500"}
名 $P = \{s_1\}$ 不变，视域从 $U_{\mathrm{old}} = \{s_1, s_2, s_3\}$（虚线框）扩到 $U_{\mathrm{new}} = X$（实线框）。相对否定（品红框）从 $\{s_2, s_3\}$ 变为 $\{s_2, s_3, s_4\}$；紫色圈出的新纳入状态 $s_4$ 恰好是新否定减去旧否定：$\{s_4\} = U_{\mathrm{new}} \setminus U_{\mathrm{old}}$。
:::

---

## 2.2.3 相对同一性商精化与“道枢”跨视角双解释传输

既然不同视角（如定理 [@thm-oph-ch02-s02-relative-negation-increment-and-plural-identity] 第 (4) 款中的 $q_1$ 与 $q_2$）对“何为同、何为异”给出不同裁决，观察者如何立于《齐物论》所谓的“道枢”（Pivot of Dao），在不同视角的商空间之间自由往返并传输问题的可回答性？

::: {.theorem #thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation title="相对同一性商空间唯一满射下降定理与跨视角针对目标的双解释传输定理" lean="D5/S0/Rewriting/Quotients/RelativeIdentityRefinement.relative_identity_refinement D5/S3/ConceptDynamics/Transport/TargetRelativeBiinterpretation.target_relative_biinterpretation_transports_answerability"}
在 Lean 4 形式化内核中，关于细粒度与粗粒度视角商空间之间的典范态射以及非双射视角间的双解释传输，以下两项定理成立：

1. **相对同一性精化的商空间唯一满射下降定理（`relative_identity_refinement`）**：若粗读出 $q_{\mathrm{coarse}}$ 通过细读出 $q_{\mathrm{fine}}$ 分解（即 $\operatorname{Refines}\;q_{\mathrm{coarse}}\;q_{\mathrm{fine}}$），则细等价核包含于粗等价核（$\operatorname{Setoid.ker}(q_{\mathrm{fine}}) \le \operatorname{Setoid.ker}(q_{\mathrm{coarse}})$），且从细商空间 $\operatorname{Quotient}(\operatorname{Setoid.ker} q_{\mathrm{fine}})$ 到粗商空间 $\operatorname{Quotient}(\operatorname{Setoid.ker} q_{\mathrm{coarse}})$ 存在**唯一**的满射下降映射 $\pi_{\mathrm{fine} \to \mathrm{coarse}}$，将每个状态 $x$ 的细同一类 $[x]_{\mathrm{fine}}$ 精确映为其粗同一类 $[x]_{\mathrm{coarse}}$。
2. **针对目标的跨视角双解释传输可回答性定理（`target_relative_biinterpretation_transports_answerability`）**：
   - (i) **可回答性的双向无损传输**：在相互目标恢复假设下，若源目标 $t_X$ 可由源读出 $q_X$ 回答（$\operatorname{Refines}\;t_X\;q_X$）当且仅当目标查询 $t_Y$ 可由目标读出 $q_Y$ 回答（$\operatorname{Refines}\;t_Y\;q_Y$），双向翻译映射 $\Phi : X \to Y$ 与 $\Psi : Y \to X$ 在两个视角之间无损传输目标可回答性；
   - (ii) **无需全局双射同构的两坐标具体见证**：存在一个显式的两坐标模型 $(\mathrm{Bool} \times \mathrm{Bool})$，其中双向转换映射 $\Phi, \Psi$ 完美满足针对第一坐标目标的相互恢复条件，但 **$\Phi$ 与 $\Psi$ 均不是双射，且两个双向复合 $\Psi \circ \Phi$ 与 $\Phi \circ \Psi$ 均不等于恒等映射**！
:::

::: {.proof}
1. 在 `RelativeIdentityRefinement.lean` 中，由 $q_{\mathrm{coarse}} = f \circ q_{\mathrm{fine}}$ 知 $q_{\mathrm{fine}}(x) = q_{\mathrm{fine}}(y) \implies q_{\mathrm{coarse}}(x) = q_{\mathrm{coarse}}(y)$；利用 `Quotient.lift` 将粗商投射沿细等价核提升为 $\pi_{\mathrm{fine} \to \mathrm{coarse}}$，由粗商投射的满射性知 $\pi_{\mathrm{fine} \to \mathrm{coarse}}$ 满射，且由商类型归纳法 `Quotient.ind` 保证任何满足 $\pi([x]_{\mathrm{fine}}) = [x]_{\mathrm{coarse}}$ 的映射必然唯一。
2. 在 `TargetRelativeBiinterpretation.lean` 中，利用相互恢复方程将源端分解因子与转换映射复合，直接构造出目标端的分解因子（反之亦然），证得 (i)；在 $\mathrm{Bool} \times \mathrm{Bool}$ 上，令目标与有效读出仅依赖第一比特 $(b_1, b_2) \mapsto b_1$，而令转换映射 $\Phi(b_1, b_2) := (b_1, \mathrm{false})$、$\Psi(b_1, b_2) := (b_1, \mathrm{true})$，则两者皆保持第一比特目标与读出不变，但第二冗余比特被分别重置为常值 $\mathrm{false}$ 与 $\mathrm{true}$，故 $\Phi, \Psi$ 既非单射亦非满射，且 $\Psi(\Phi(b_1, \mathrm{true})) = (b_1, \mathrm{true})$、$\Phi(\Psi(b_1, \mathrm{false})) = (b_1, \mathrm{false})$ 均非全空间恒等映射。完整证明由 Lean 内核检查。
:::

定理 [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation]（第 (2)(ii) 款）是理解庄子“道枢”与跨传统对话的一把金钥匙：两个思想体系或两个观察视角 $X$ 与 $Y$ **根本不需要在所有细枝末节上达成字面的一一双射同构**（$\Psi \circ \Phi = \operatorname{id}$）！只要它们对无关紧要的静默背景坐标（如算例中的第二比特）各自折叠，而在核心关切的目标轴上满足相互恢复条件，站在“道枢”位置上的观察者就能在两个非同构的视角之间自由往返、无损传输一切关于核心目标的真知灼见。

---

## 2.2.4 跨视角换位不变性三判据与冲突信念修正的非交换性

当观察者依次结合两个视角或依次执行两次认识更新时，先后次序何时无关紧要（可交换），何时又会引发不可调和的路径分歧？

::: {.theorem #thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation title="描述性宣告交换律、互不干扰观察次序无关性、忠实观测交换判据与冲突修正非交换定理" lean="D5/S3/ConceptDynamics/Epistemic/DescriptiveAnnouncementCommutation.descriptive_announcement_commutation D5/S3/ConceptDynamics/ObservationOrder/MutualNondisturbanceOrderIndependence.mutual_nondisturbance_order_independence D5/S3/ConceptDynamics/Faithfulness/FaithfulObservationCommutationCriterion.faithful_observation_commutation_criterion D5/S3/ConceptDynamics/Revision/RevisionConflictNoncommutation.revision_conflict_noncommutation"}
在 Lean 4 形式化内核中，关于跨视角换位不变性与次序敏感修正的边界，以下四项定理成立：

1. **描述性宣告条件化的次序交换律（`descriptive_announcement_commutation`）**：对任意准入状态集 $A \subseteq X$ 与任意两个纯描述性谓词 $P, Q \subseteq X$，先后以 $P$ 和 $Q$ 进行条件化与先以 $Q$ 后以 $P$ 进行条件化所得的准入域完全相同：
   $$\operatorname{descriptiveCondition}\big(Q,\; \operatorname{descriptiveCondition}(P, A)\big) = \operatorname{descriptiveCondition}\big(P,\; \operatorname{descriptiveCondition}(Q, A)\big).$$
2. **互不干扰观察更新的联合读出次序无关性定理（`mutual_nondisturbance_order_independence`）**：若两个更新算子 $u_1, u_2 : X \to X$ 与两个观察读出 $q_1, q_2$ 满足互不干扰假设（每个更新均保持另一观察的读出不变），则按 $1 \to 2$ 次序与按 $2 \to 1$ 次序先后执行观察更新所得的有序联合读出完全一致；若 $u_1$ 与 $u_2$ 作为状态函数亦交换，则配对状态输出亦逐点相等。
3. **忠实联合观测下的算子交换充要判据（`faithful_observation_commutation_criterion`）**：若多坐标联合读出 $Q = \{q_i\}_{i \in I}$ 是单射（忠实观测，`Function.Injective`），且每一个坐标通道 $q_i$ 对任意状态 $x \in X$ 观察两个更新的两种复合次序均给出相同读数（$\forall i, x,\; q_i(u_1(u_2(x))) = q_i(u_2(u_1(x)))$），则两个更新算子在底层状态空间上必然严格交换（$u_1 \circ u_2 = u_2 \circ u_1$）。
4. **三状态空间上冲突即重置修正的非交换定理（`revision_conflict_noncommutation`）**：定义修正算子 $\operatorname{Rev}_P(A) := A \cap P$（若 $A \cap P$ 非空），否则 $\operatorname{Rev}_P(A) := P$（旧状态与证据冲突时重置为证据集）。在三元状态空间 $\operatorname{Fin} 3 = \{0, 1, 2\}$ 上取 $A = \{0\}$，$P = \{1, 2\}$，$Q = \{0, 1\}$，则 $\operatorname{Rev}_P(A) = P$，$\operatorname{Rev}_Q(A) = A$，且
   $$\operatorname{Rev}_Q(\operatorname{Rev}_P(A)) = \{1\} \;\ne\; \{1, 2\} = \operatorname{Rev}_P(\operatorname{Rev}_Q(A)),$$
   因而冲突即重置的信念修正不可交换。
:::

::: {.proof}
1. 在 `DescriptiveAnnouncementCommutation.lean` 中，$\operatorname{descriptiveCondition}(Q, \operatorname{descriptiveCondition}(P, A)) = (A \cap P) \cap Q$，由集合交运算的结合律与交换律 $(A \cap P) \cap Q = A \cap (P \cap Q) = A \cap (Q \cap P) = (A \cap Q) \cap P$ 直接证得。
2. 在 `MutualNondisturbanceOrderIndependence.lean` 中，按 $1 \to 2$ 次序采集的读出对为 $(q_1(u_1(x)),\; q_2(u_2(u_1(x))))$，按 $2 \to 1$ 次序采集的读出对为 $(q_1(u_1(u_2(x))),\; q_2(u_2(x)))$；由互不干扰条件 $q_1(u_1(u_2(x))) = q_1(u_1(x))$ 与 $q_2(u_2(u_1(x))) = q_2(u_2(x))$，两有序读出对完全相等。
3. 在 `FaithfulObservationCommutationCriterion.lean` 中，对任意 $x \in X$，因所有坐标分量 $q_i$ 在 $u_1(u_2(x))$ 与 $u_2(u_1(x))$ 处取值相等，联合读出满足 $Q(u_1(u_2(x))) = Q(u_2(u_1(x)))$；再由 $Q$ 的单射性即消去 $Q$ 得 $u_1(u_2(x)) = u_2(u_1(x))$。
4. 在 `RevisionConflictNoncommutation.lean` 中，对三元有限集逐点求值：$A \cap P = \varnothing$，故 $\operatorname{Rev}_P(A) = P = \{1, 2\}$；$A \cap Q = \{0\}$ 非空，故 $\operatorname{Rev}_Q(A) = \{0\}$；再由 $\{1, 2\} \cap \{0, 1\} = \{1\}$ 非空得 $\operatorname{Rev}_Q(\operatorname{Rev}_P(A)) = \{1\}$，由 $\{0\} \cap \{1, 2\} = \varnothing$ 得 $\operatorname{Rev}_P(\operatorname{Rev}_Q(A)) = \{1, 2\}$。因 $2 \in \{1, 2\}$ 而 $2 \notin \{1\}$，故非交换。完整证明由 Lean 内核检查。
:::

---

## 2.2.5 “道枢”双解释传输与三状态修正非交换的有限算例

我们通过两个具体的有限手算模型，展示定理 [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation] 的非双射双解释传输与定理 [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation] 的交换/非交换分界。

::: {.example #ex-oph-ch02-s02-daoshu-biinterpretation-and-three-state-noncommutation title="四状态空间 {0,1}² 上的非双射“道枢”双解释与三状态空间 Fin 3 上的信念修正次序分岔核算"}
**第一部分：非双射视角转换下的“道枢”目标恢复（定理 [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation] 第 (2) 款）。**
设甲、乙两个学派均在四状态空间 $X = Y = \{0, 1\}^2 = \{(0,0), (0,1), (1,0), (1,1)\}$ 上展开讨论，第一比特 $b_1 \in \{0, 1\}$ 代表双方共同关切的核心实质问题（故核心目标 $t_X(b_1, b_2) = t_Y(b_1, b_2) = b_1$，双方有效读出亦为 $q_X(b_1, b_2) = q_Y(b_1, b_2) = b_1$），而第二比特 $b_2 \in \{0, 1\}$ 代表各自学派特有的修辞背景习气。定义甲、乙之间的跨学派诠释映射 $\Phi : X \to Y$ 与 $\Psi : Y \to X$ 为：
$$\Phi(b_1, b_2) := (b_1, 0), \qquad \Psi(b_1, b_2) := (b_1, 1).$$
我们在全部 4 个状态上检验双向往返复合与核心目标恢复：

| 底层状态 $(b_1, b_2)$ | 甲到乙转换 $\Phi(b_1,b_2)$ | 往返复合 $(\Psi \circ \Phi)(b_1,b_2)$ | 乙到甲转换 $\Psi(b_1,b_2)$ | 往返复合 $(\Phi \circ \Psi)(b_1,b_2)$ | 核心目标是否无损恢复 $t_Y(\Phi(s)) = t_X(s)$？ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $(0, 0)$ | $(0, 0)$ | $(0, 1) \ne (0, 0)$ | $(0, 1)$ | $(0, 0)$ | **是**（$t_Y(0,0) = 0 = t_X(0,0)$） |
| $(0, 1)$ | $(0, 0)$ | $(0, 1)$ | $(0, 1)$ | $(0, 0) \ne (0, 1)$ | **是**（$t_Y(0,0) = 0 = t_X(0,1)$） |
| $(1, 0)$ | $(1, 0)$ | $(1, 1) \ne (1, 0)$ | $(1, 1)$ | $(1, 0)$ | **是**（$t_Y(1,0) = 1 = t_X(1,0)$） |
| $(1, 1)$ | $(1, 0)$ | $(1, 1)$ | $(1, 1)$ | $(1, 0) \ne (1, 1)$ | **是**（$t_Y(1,0) = 1 = t_X(1,1)$） |

如表所示：$\Phi$ 的像集只有 $\{(0,0), (1,0)\}$（2 个元素，非满射亦非单射），$\Psi \circ \Phi$ 在 $(0,0)$ 和 $(1,0)$ 处均偏离恒等映射；但因为两者的商切分等价核都精准锁定第一比特 $b_1$，核心目标的可回答性在 $\Phi$ 与 $\Psi$ 下实现了 $100\%$ 的双向无损传输！这就是 `target_relative_biinterpretation_transports_answerability` 所揭示的“得意忘言、立于道枢”。

**第二部分：三状态空间 $\operatorname{Fin} 3 = \{0, 1, 2\}$ 上描述性条件化（可交换）与冲突修正（非交换）的对比（定理 [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation]）。**
在 $X = \{0, 1, 2\}$ 上，从初始候选集 $S_0 = \{0, 1\}$ 出发，对比两类认知操作：

1. **纯描述性宣告条件化（`descriptive_announcement_commutation`）**：设谓词 $P = \{1, 2\}$，$Q = \{0, 1\}$。无论先宣告 $P$ 再宣告 $Q$，还是先宣告 $Q$ 再宣告 $P$，结果皆为交集：
   $$(S_0 \cap P) \cap Q = (\{0, 1\} \cap \{1, 2\}) \cap \{0, 1\} = \{1\} \cap \{0, 1\} = \{1\} = (S_0 \cap Q) \cap P.$$
2. **冲突即重置的信念修正（`revision_conflict_noncommutation`）**：修正算子在交集非空时取交集，否则重置为证据集：$\operatorname{Rev}_P(B) := B \cap P$ 或 $P$。从上面的 $S_0 = \{0, 1\}$ 出发，两种次序都得 $\{1\}$：$\operatorname{Rev}_Q(\operatorname{Rev}_P(S_0)) = \operatorname{Rev}_Q(\{1\}) = \{1\}$，$\operatorname{Rev}_P(\operatorname{Rev}_Q(S_0)) = \operatorname{Rev}_P(\{0, 1\}) = \{1\}$——这里从未发生冲突，修正与条件化无异。改从与 $P$ 冲突的 $A = \{0\}$ 出发：先 $P$ 后 $Q$ 时，$A \cap P = \varnothing$ 触发重置 $\operatorname{Rev}_P(A) = \{1, 2\}$，再得 $\operatorname{Rev}_Q(\{1, 2\}) = \{1\}$；先 $Q$ 后 $P$ 时，$\operatorname{Rev}_Q(A) = \{0\}$，再遇冲突重置为 $\operatorname{Rev}_P(\{0\}) = \{1, 2\}$。两个结果 $\{1\} \ne \{1, 2\}$ 分岔，正是 `revision_conflict_noncommutation` 的陈述：次序敏感性只在冲突触发重置时出现。
:::

---

## 2.2.6 比较哲学评注：庄子“道枢环中”、郭象《庄子注》与视角换位不变量

::: {.remark #rem-oph-ch02-s02-zhuangzi-daoshu-guo-xiang-and-perspectival-invariance title="《庄子·齐物论》“道枢”与“两行”、郭象“各然其所然”及视角换位不变性的形式结构"}
本节的三组形式定理为《庄子·齐物论》及魏晋郭象《庄子注》中最深邃的哲学概念提供了精确的数学坐标：

1. **“彼出于是，是亦因彼”与多元相对同一性（`relative_complement_new_region` 与 `identity_theories_can_disagree_on_distinct_propositions`）**：郭象在注《齐物论》“彼是方生”时写道：“夫物之偏也，皆不见彼之所见，而独自知其所知。自知其所知，则自以为是；不见彼之所见，则彼之所是，我之所非也。”定理 [@thm-oph-ch02-s02-relative-negation-increment-and-plural-identity] 将这一机制分解得一清二楚：每一个视角 $q$ 都合法地在状态空间上定义了一个真正的等价关系 $\equiv_q$（`concept_identity_equivalence`），但它严格粗于底层绝对相等（`concept_identity_strictly_coarser_than_equality`），且不同视角 $q_1, q_2$ 对同一对状态会给出相反的同异裁决（`identity_theories_can_disagree_on_distinct_propositions`）。同时，每当视域从 $U_{\mathrm{old}}$ 推展到 $U_{\mathrm{new}}$，任何既有之“是”的对立面“彼”都会自动吸纳增量 $U_{\mathrm{new}} \setminus U_{\mathrm{old}}$（`relative_complement_new_region`），故“是”与“彼”永远随视域边界同步消长。
2. **“彼是莫得其偶，谓之道枢”与非双射双解释传输（`target_relative_biinterpretation_transports_answerability`）**：许多人误以为庄子的“齐物”是抹杀一切是非区分的虚无主义。定理 [@thm-oph-ch02-s02-quotient-refinement-and-target-biinterpretation] 证明，真正的“道枢”（Pivot of Dao）绝不是退回常值盲目观察，而是掌握**跨视角商投影 $\pi_{\mathrm{fine} \to \mathrm{coarse}}$ 与针对目标的双解释转换 $(\Phi, \Psi)$**！立于“环中”的人之所以能“以应无穷”而“是亦一无穷，非亦一无穷”，正因为他看穿了各家学说在冗余背景坐标（如算例中的第二比特 $b_2$）上的非双射表面分歧，直接握住了在视角转换下保持可回答性不变的目标商核。
3. **“因是因非”的换位边界：互不干扰交换律与冲突修正的次序敏感性**：定理 [@thm-oph-ch02-s02-perspectival-commutation-and-revision-noncommutation] 进一步划定了视角自由换位（“两行”）的精确适用边界：只要两个视角做的是纯描述性的信息交集（`descriptive_announcement_commutation`）或在各自正交的通道上互不干扰（`mutual_nondisturbance_order_independence`），观察者先取视角甲还是先取视角乙完全等价（且在忠实观测下等价于底层状态操作交换 `faithful_observation_commutation_criterion`）；但一旦观察者执行的是带有回退机制的冲突信念修正（`revision_conflict_noncommutation`），修正的先后历史次序就会留下不可抹除的路径依赖痕迹。

至此，我们完成了第一卷对相对参照系、四角色认知核、《老子》道名边界与《庄子》齐物换位逻辑的形式化建构。在接下来的第二卷中，我们将把目光投向观察者与概念体系的**内在自指与辩证演化**：当概念切分转身指涉自身，或当动态流转 `FLOW` 在同一概念纤维内撕开不可回避的“进位矛盾”时，思想如何通过最小辩证修复跃升至更高维度的合题？
:::
