# 4.2 庄惠濠梁之辩、公共行为轨迹判据与他心可识别边界

在[第 4.1 节](ch04-s01-nagel-first-person-perspectives-and-qualia-residuals.md)中，我们从第一人称主体内部考察了现象附随性残差、拓扑分离赤字以及语言后处理的盲区不变性（[@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]）。现在，我们将视角反转到认识论与比较哲学中与之对偶的另一极——**他心问题（The Problem of Other Minds）**：**当我们面对另一个有机体、另一位对话者或《庄子·秋水》篇中濠梁之下的鲦鱼时，我们究竟凭什么从可观测的公共行为轨迹与交互响应中，识别出对方内部的某项心智或感受目标？他心可识别性的严格数学充要条件是什么？为什么脱离了新交互探针的纯粹言语回声永远无法突破他心盲区？**

《庄子·秋水》记载了中国哲学史上最著名的他心论辩——**濠梁之辩**：

- **庄子之断（由出游轨迹推断鱼之乐）**：“鲦鱼出游从容，是鱼之乐也。”
- **惠子之疑（异类主体的读出隔离挑战）**：“子非鱼，安知鱼之乐？”
- **庄子之反诘（将怀疑论反诸惠子自身）**：“子非我，安知我不知鱼之乐？”
- **惠子之推极（普遍他心不可知论）**：“我非子，固不知子矣；子固非鱼也，子之不知鱼之乐，全矣！”
- **庄子之返本（回到濠上共在的交互可实现见证）**：“请循其本。子曰‘汝安知鱼乐’云者，既已知吾知之而问我。我知之濠上也。”

在二十世纪分析哲学中，路德维希·维特根斯坦（Ludwig Wittgenstein）在《哲学研究》（*Philosophical Investigations*, 1953）中对“私人语言”与“他心标准”做出了与庄子遥相呼应的决断：一方面，若把内在感受当成与一切外部交互彻底割裂的“盒子里的甲虫”（§293），它在公共语言游戏中就将因缺乏可分辨轨迹而直接抵消；另一方面，“一个‘内在过程’需要外在标准”（§580，*An 'inner process' stands in need of outward criteria*）。

本节将运用概念动力学中的**实验商集刻画定理（Experimental Quotient Characterization）**、**干预律目标分解定理（Intervention Target Factorization）**、**观测预算扩增单调缩减目标缺陷定理（Indexed Target Defect Monotonicity）**、**同源重复回声极限（Common-Source Echo Limit）**以及**相互承认即联合可实现性定理（Mutual Recognition Is Joint Realizability）**，为庄惠濠梁之辩与维特根斯坦外在标准论建立严密的数学判据。

---

## 4.2.1 有限干预轨迹商集、观测预算目标缺陷与同源回声结构

为了精确界定“他心目标何时可由公共行为与交互轨迹识别”，我们首先将“有限干预序列下的可观测行为轨迹”、“实验等价商集”、“相对于观测预算的目标缺陷”以及“多主体相互承认”置于统一的形式定义之下。

设 $X$ 为被观测主体（如鲦鱼或他者）的完整内部状态空间，$q_{\mathrm{pub}} : X \to O$ 为静态初始公共读出，而 $\Sigma$ 为观察者可施加的**交互干预或环境探针字母表**（每个探针 $\sigma \in \Sigma$ 诱导状态转移 $F_\sigma : X \to X$）。当观察者依次施加一个有限干预序列 $w = (\sigma_1, \sigma_2, \dots, \sigma_k) \in \operatorname{List}(\Sigma)$ 时，系统从初始状态 $x \in X$ 出发，在初始时刻及每一步干预之后产生一条**可观测行为轨迹（Experimental Trace）** $\operatorname{trace}(x, w)$。

如果两个内部状态 $x, y \in X$ 在**所有**有限干预序列 $w \in \operatorname{List}(\Sigma)$ 下都产生完全相同的公共观测轨迹，我们就称 $x$ 与 $y$ 处于同一个**实验行为等价类**中；由该等价关系对状态空间 $X$ 取商，便得到**实验行为商集（Experimental Quotient）** $X / {\sim_{\mathrm{exp}}}$。观察者试图推断的他心特征是一个目标映射 $T : X \to V$（例如鱼的“苦／乐”或对话者的“真知／不知”）。

::: {.definition #def-oph-ch04-s02-experimental-quotient-and-target-defect title="有限干预实验商集、观测预算目标缺陷、同源对话转录与相互承认"}

设 $X, O, V, S$ 为类型，$T : X \to V$ 为待识别的他心目标映射。

1. **有限干预轨迹与实验行为商集（Experimental Trace & Experimental Quotient）**：

   - 给定公共读出 $q_{\mathrm{pub}} : X \to O$ 与干预转移族 $\{F_\sigma : X \to X\}_{\sigma \in \Sigma}$，每个有限干预序列 $w \in \operatorname{List}(\Sigma)$ 诱导轨迹读出 $\operatorname{trace}_w : X \to \operatorname{Trace}(O)$（包含初始观测及沿 $w$ 各步的公共读出）。
   - 定义状态空间 $X$ 上的**实验轨迹等价核**为 $x \sim_{\mathrm{exp}} y :\iff \forall w \in \operatorname{List}(\Sigma),\; \operatorname{trace}_w(x) = \operatorname{trace}_w(y)$；其对应的商空间 $\mathcal{Q}_{\mathrm{exp}} := \operatorname{Quotient}(\sim_{\mathrm{exp}})$ 称为**实验行为商集**。

2. **索引观测预算与目标识别缺陷（Observation Budget & `TargetDefect`）**：

   - 设 $\{q_i : X \to B_i\}_{i \in I}$ 为由索引集 $I$ 标记的可用公共观测／干预通道族。对任意有限观测预算子集 $J \subseteq I$，其**联合预算读出**为 $q_J(x) := (q_j(x))_{j \in J}$。
   - 预算 $J$ 相对于他心目标 $T : X \to V$ 的**目标缺陷（Target Defect）**定义为所有被目标 $T$ 区分、却被联合预算读出 $q_J$ 混同的状态对集合：
     $$\operatorname{TargetDefect}(J, T) := \big\{(x, y) \in X \times X \;\big|\; q_J(x) = q_J(y) \;\land\; T(x) \ne T(y)\big\}.$$

3. **同源消息族与联合对话转录（Common-Source Echo & Joint Transcript）**：

   - 设 $s : X \to S$ 为一个固定的静态公共源读出，消息族 $\{m_k : X \to M_k\}_{k \in K}$ 记录辩论中发出的各轮言辞，其**联合对话转录**为 $\operatorname{jointReadout}(m) : X \to \prod_{k \in K} M_k$。若对每个 $k \in K$ 均有 $\operatorname{Refines}(m_k, s)$，则称该对话为**同源重复回声**。

4. **可容许域上的相互承认（`MutuallyRecognized`）**：

   - 在世界空间 $W$ 的可容许域 $\operatorname{Adm} \subseteq W$ 上，给定两位主体的读出概念 $C_1 : W \to B_1$ 与 $C_2 : W \to B_2$，称一对读出值 $(b_1, b_2) \in B_1 \times B_2$ 达成**相互承认**，记作 $\operatorname{MutuallyRecognized}(\operatorname{Adm}, C_1, C_2, (b_1, b_2))$，若它们在可容许域内共同指向同一个在场世界见证。

:::

---

## 4.2.2 实验商集普适分解、干预律可识别性与静态盲区的动态破除

借助[@def-oph-ch04-s02-experimental-quotient-and-target-defect]，我们首先证明他心问题在概念动力学中的第一组核心定理：**一个内在目标 $T$ 何时能够从公共行为轨迹中被唯一识别？为什么“静态外观相同”绝不等于“动态他心不可知”？**

::: {.theorem #thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation title="实验商集刻画定理、干预律目标分解定理与静态相等下的动态分离定理" lean="D5/S3/ConceptDynamics/InterventionLaws/ExperimentalQuotientCharacterization.experimental_quotient_characterization D5/S3/ConceptDynamics/RefinementFactorization/InterventionTargetFactorization.intervention_target_factorization D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.static_public_equality_with_dynamic_separation D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_activity_with_phenomenal_agreement"}

在概念动力学的实验商集、干预分解与公共因果活跃性模块中，以下三项核心定理成立：

1. **实验行为商集的普适轨迹分解与他心目标可识别性充要条件**（[`experimental_quotient_characterization`](lean:D5/S3/ConceptDynamics/InterventionLaws/ExperimentalQuotientCharacterization.experimental_quotient_characterization)）：

   - (i) **轨迹泛分解**：包括初始静态观测在内的每一个有限干预序列 $w \in \operatorname{List}(\Sigma)$ 的观测轨迹 $\operatorname{trace}_w$，都唯一地经由实验行为商集投影 $\pi_{\mathrm{exp}} : X \to \mathcal{Q}_{\mathrm{exp}}$ 分解；
   - (ii) **可识别性充要判据**：他心目标映射 $T : X \to V$ 唯一地经由实验行为商集 $\mathcal{Q}_{\mathrm{exp}}$ 分解，当且仅当 $T$ 在每一个实验轨迹等价类上保持常值（即 $\forall x, y \in X,\; x \sim_{\mathrm{exp}} y \to T(x) = T(y)$）；
   - (iii) **类内分裂不可识别**：只要存在同一个实验等价类中的一对状态 $(x, y)$ 使得 $x \sim_{\mathrm{exp}} y$ 而 $T(x) \ne T(y)$，目标 $T$ 就绝不存在经由实验行为商集的分解因子。

2. **模型类干预律剖面的目标唯一分解定理**（[`intervention_target_factorization`](lean:D5/S3/ConceptDynamics/RefinementFactorization/InterventionTargetFactorization.intervention_target_factorization)）：在模型空间上，目标特征 $T$ 在联合干预律剖面的实现像上拥有唯一分解因子，当且仅当任何两个在全部可容许干预律上表现一致的模型在目标 $T$ 上也必然一致。
3. **静态公共相等下的动态分离与公共差异下的现象同一正交定理**（[`static_public_equality_with_dynamic_separation`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.static_public_equality_with_dynamic_separation) 与 [`public_activity_with_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_activity_with_phenomenal_agreement)）：

   - **静态盲区的动态破除**（`static_public_equality_with_dynamic_separation`）：在二元布尔乘积空间 $\operatorname{Bool} \times \operatorname{Bool}$ 上，赋予仅读取第一比特的静态公共读出 $q_{\mathrm{pub}}(b_1, b_2) = b_1$，状态 $(\mathtt{false}, \mathtt{false})$ 与 $(\mathtt{false}, \mathtt{true})$ 在静态公共观测下完全相等；但只要引入将第二比特复制到第一比特的可容许干预 $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$，它们的干预后公共输出就立即发生可观测分离（$\mathtt{false} \ne \mathtt{true}$），从而严格排除公共动态等价！
   - **公共行为差异与粗粒度现象同一的共存**（`public_activity_with_phenomenal_agreement`）：在 $\operatorname{Bool}$ 上赋予恒等公共读出、恒等干预与常值现象读出时，可容许动作能够公开区分 $\mathtt{false}$ 与 $\mathtt{true}$ 的行为输出，而粗粒度现象读出对两者赋予相同的现象值。

:::

::: {.proof}

第 (1) 款在 `ExperimentalQuotientCharacterization.lean` 中由商类型泛性质（`Quotient.lift`）证出：因为等价关系 $\sim_{\mathrm{exp}}$ 的定义正是 $\forall w,\; \operatorname{trace}_w(x) = \operatorname{trace}_w(y)$，每个 $\operatorname{trace}_w$ 在 $\sim_{\mathrm{exp}}$-等价类上天然良定，故唯一下降到商集 $\mathcal{Q}_{\mathrm{exp}}$ (i)；同理，任意目标 $T : X \to V$ 经由满射投影 $\pi_{\mathrm{exp}} : X \to \mathcal{Q}_{\mathrm{exp}}$ 唯一分解当且仅当 $\ker(\pi_{\mathrm{exp}}) \subseteq \ker(T)$，即 $T$ 在每个等价类上为常值 (ii)；若类内存在 $x \sim_{\mathrm{exp}} y$ 且 $T(x) \ne T(y)$，则任何满足 $T = \bar{T} \circ \pi_{\mathrm{exp}}$ 的因子都会导出 $T(x) = \bar{T}(\pi_{\mathrm{exp}}(x)) = \bar{T}(\pi_{\mathrm{exp}}(y)) = T(y)$ 的矛盾，故无分解因子 (iii)。

第 (2) 款在 `InterventionTargetFactorization.lean` 中将商核分解判据应用于实现像分解 $\operatorname{Set.rangeFactorization}$：目标在实现像上存在唯一因子当且仅当联合干预律读出核包含于目标核。

第 (3) 款在 `PublicCausalActivityCriterion.lean` 中直接通过显式布尔对核验：对于 $x = (\mathtt{false}, \mathtt{false})$ 与 $y = (\mathtt{false}, \mathtt{true})$，静态第一比特满足 $\operatorname{Prod.fst}(x) = \mathtt{false} = \operatorname{Prod.fst}(y)$，而作用 $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$ 后第一比特变为 $\operatorname{Prod.fst}(\iota_{\mathrm{copy}}(x)) = \mathtt{false} \ne \mathtt{true} = \operatorname{Prod.fst}(\iota_{\mathrm{copy}}(y))$，证得动态分离；第二部分在 $\operatorname{Bool}$ 上取恒等公共读出与常值现象读出即得。完整证明由 Lean 内核检查。

:::

---

## 4.2.3 观测预算单调缩减缺陷、同源回声极限与相互承认定理

当惠子以“子非鱼，安知鱼之乐”向庄子发难，而两人在濠梁上展开往复言辞辩论时，为什么**单纯靠重复引用同一个静态观测源的言辞回声**绝不可能解开他心盲区？而庄子最终指向“既已知吾知之而问我，我知之濠上也”的**在场相互承认与观测预算扩增**，又具有怎样的形式结构？

::: {.theorem #thm-oph-ch04-s02-budget-monotonicity-and-echo-limit title="有效概念商核反序对偶、观测预算扩增缩减目标缺陷、同源回声极限与相互承认联合见证定理" lean="D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel D5/S3/ConceptDynamics/RefinementFactorization/IndexedTargetDefectMonotonicity.larger_observation_budget_shrinks_target_defect D5/S3/ConceptDynamics/Discussion/CommonSourceEchoLimit.common_source_repetition_cannot_resolve_blind_target D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.mutually_recognized_iff_joint_witness"}

在概念精化对偶、索引目标缺陷、同源讨论极限与主体间相互承认模块中，以下四项定理成立：

1. **有效读出精化与商核反序对偶定理**（[`effective_refines_iff_reverse_kernel`](lean:D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel)）：对于同一状态空间上的任意有效概念读出 $C$ 与 $D$，$C.\operatorname{readout}$ 经由 $D.\operatorname{readout}$ 分解（$\operatorname{Refines}\;C\;D$），当且仅当它们的等价关系商核满足反向包含关系：

   $$\operatorname{Refines}\;C\;D \iff \operatorname{Setoid.ker}(D.\operatorname{readout}) \le \operatorname{Setoid.ker}(C.\operatorname{readout}).$$

2. **扩增观测与干预预算单调缩减目标缺陷定理**（[`larger_observation_budget_shrinks_target_defect`](lean:D5/S3/ConceptDynamics/RefinementFactorization/IndexedTargetDefectMonotonicity.larger_observation_budget_shrinks_target_defect)）：设有限观测或干预索引子集满足 $J \subseteq K$。则任何在较大预算 $K$ 的联合读出下仍被混同、但在他心目标 $T$ 上相异的状态对，在较小预算 $J$ 的联合读出下也必然被混同；即**扩增观测预算单调缩小目标识别缺陷**：

   $$J \subseteq K \implies \operatorname{TargetDefect}(K, T) \subseteq \operatorname{TargetDefect}(J, T).$$

3. **同源重复回声无法消解盲区目标定理**（[`common_source_repetition_cannot_resolve_blind_target`](lean:D5/S3/ConceptDynamics/Discussion/CommonSourceEchoLimit.common_source_repetition_cannot_resolve_blind_target)）：设公共源读出 $s : X \to S$ 对规范目标读出 $\operatorname{canonicalTargetReadout}(T)$ 存在盲区（即 $\neg \operatorname{Refines}(\operatorname{canonicalTargetReadout}(T), s)$），且对话消息族 $\{m_k : X \to M_k\}_{k \in K}$ 由各轮话语组成。则：

   - (i) **同源回声保持不可识别**：若每一轮消息 $m_k$ 都仅仅经由该静态源 $s$ 分解（$\forall k,\; \operatorname{Refines}(m_k, s)$），则汇总全部对话的联合转录 $\operatorname{jointReadout}(m)$ 也绝对无法恢复目标 $T$：
     $$\big(\forall k,\; \operatorname{Refines}(m_k, s)\big) \implies \neg \operatorname{Refines}\big(\operatorname{canonicalTargetReadout}(T),\; \operatorname{jointReadout}(m)\big);$$
   - (ii) **成功破盲迫使跳出同源分解**：反之，若联合对话转录成功恢复了目标 $T$，则必然存在至少一轮消息 $m_{k_0}$ 突破了原静态源 $s$ 的分解边界（$\exists k_0,\; \neg \operatorname{Refines}(m_{k_0}, s)$，例如接入了新的交互探针或情境读出）。

4. **主体间相互承认与共同世界见证等价定理**（[`mutually_recognized_iff_joint_witness`](lean:D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.mutually_recognized_iff_joint_witness)）：在可容许世界域 $\operatorname{Adm} \subseteq W$ 上，两位观察者 $C_1 : W \to B_1$ 与 $C_2 : W \to B_2$ 的读出对 $(b_1, b_2)$ 达成相互承认，当且仅当存在同一个可容许在场世界 $w \in \operatorname{Adm}$ 同时实现两者的读出：

   $$\operatorname{MutuallyRecognized}\big(\operatorname{Adm}, C_1, C_2, (b_1, b_2)\big) \iff \exists w \in \operatorname{Adm},\quad C_1(w) = b_1 \;\land\; C_2(w) = b_2.$$

:::

::: {.proof}

第 (1) 款在 `ConceptKernelOrderDuality.lean` 中由商集分解基本定理给出：在有效像（满射）读出下，$C$ 经由 $D$ 分解当且仅当 $D$ 同相等蕴涵 $C$ 同相等，即 $\ker(D) \le \ker(C)$。

第 (2) 款在 `IndexedTargetDefectMonotonicity.lean` 中证出：当 $J \subseteq K$ 时，小预算读出 $q_J$ 是大预算读出 $q_K$ 的限制投影，故 $q_K(x) = q_K(y) \implies q_J(x) = q_J(y)$。任取 $(x, y) \in \operatorname{TargetDefect}(K, T)$，由定义有 $q_K(x) = q_K(y)$ 且 $T(x) \ne T(y)$，从而必有 $q_J(x) = q_J(y)$ 且 $T(x) \ne T(y)$，即 $(x, y) \in \operatorname{TargetDefect}(J, T)$。

第 (3) 款在 `CommonSourceEchoLimit.lean` 中利用联合读出的泛最小性证出：若对一切 $k \in K$ 均有 $\operatorname{Refines}(m_k, s)$，则由乘积泛性质知联合转录也经由 $s$ 分解：$\operatorname{Refines}(\operatorname{jointReadout}(m), s)$。假定目标 $T$ 能经由 $\operatorname{jointReadout}(m)$ 分解，由精化传递性（`Refines.trans`）将推出 $\operatorname{Refines}(\operatorname{canonicalTargetReadout}(T), s)$，直接与源盲区前提 `targetBlind` 矛盾，证得 (i)；对 (i) 取逆否命题即得 (ii)。

第 (4) 款在 `MutualRecognitionIsJointRealizability.lean` 中展开主体间相互承认的关系交集定义：第一主体的可容许纤维 $C_1^{-1}(b_1) \cap \operatorname{Adm}$ 与第二主体的可容许纤维 $C_2^{-1}(b_2) \cap \operatorname{Adm}$ 非空相交，当且仅当存在共同世界见证 $w \in \operatorname{Adm}$ 同时满足 $C_1(w) = b_1$ 与 $C_2(w) = b_2$。完整证明由 Lean 内核检查。

:::

在濠梁双比特上，同源回声的极限可以逐轮看到。

::: {.viz src="qualia-fibers" preset="echo" height="500"}
双比特鱼：左右两列是静态位置 $q_1 = b_1$，青色是受惊（$b_2 = \mathtt{0}$），品红是从容（$b_2 = \mathtt{1}$）。每轮话语都只是 $b_1$ 与此前话语的函数，六轮之后 $(\mathtt{0},\mathtt{0})$ 与 $(\mathtt{0},\mathtt{1})$、$(\mathtt{1},\mathtt{0})$ 与 $(\mathtt{1},\mathtt{1})$ 的记录仍逐字相同：目标缺陷保持 4 个有序对。
:::

---

## 4.2.4 濠梁双比特状态空间的同源回声与干预预算扩增手算审计

下面我们在二元布尔乘积空间 $X = \operatorname{Bool} \times \operatorname{Bool}$ 上，对濠梁之辩中的“静态源盲区”、“同源言辞回声”与“交互探针预算扩增”进行精确的有限手算审计。

::: {.example #ex-oph-ch04-s02-haoliang-intervention-quotient-and-budget-audit title="濠梁双比特手算表：同源回声的缺陷锁定与复制探针下的目标缺陷归零"}

设鲦鱼的完整状态空间为 $X = \operatorname{Bool} \times \operatorname{Bool} = \{(\mathtt{0},\mathtt{0}),\; (\mathtt{0},\mathtt{1}),\; (\mathtt{1},\mathtt{0}),\; (\mathtt{1},\mathtt{1})\}$（记 $\mathtt{0} := \mathtt{false}, \mathtt{1} := \mathtt{true}$），其中：

- 第一分量 $b_1 \in \{\mathtt{0}, \mathtt{1}\}$ 表示**瞬时水面静态位置**（$q_1(b_1, b_2) = b_1$）；
- 第二分量 $b_2 \in \{\mathtt{0}(\text{受惊拘束}),\; \mathtt{1}(\text{从容悠游之乐})\}$ 表示**内在生机／感受目标**（$T(b_1, b_2) = b_2$）。

1. **阶段一：仅凭静态位置预算 $J = \{q_1\}$ 与同源名辩回声（[@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit]（第 (2)、(3) 款））**：在仅包含静态读出 $s = q_1$ 的初始预算 $J = \{q_1\}$ 下，$q_1(\mathtt{0},\mathtt{0}) = \mathtt{0} = q_1(\mathtt{0},\mathtt{1})$ 且 $q_1(\mathtt{1},\mathtt{0}) = \mathtt{1} = q_1(\mathtt{1},\mathtt{1})$，但目标 $T$ 在这两对状态内部均取值相异。因此初始目标缺陷包含 $4$ 个有序对 $\operatorname{TargetDefect}(J, T) = \{((\mathtt{0},\mathtt{0}), (\mathtt{0},\mathtt{1})), ((\mathtt{0},\mathtt{1}), (\mathtt{0},\mathtt{0})), ((\mathtt{1},\mathtt{0}), (\mathtt{1},\mathtt{1})), ((\mathtt{1},\mathtt{1}), (\mathtt{1},\mathtt{0}))\} \ne \varnothing$。假如辩论双方发出的每一轮话语 $m_k(b_1, b_2) = h_k(q_1(b_1, b_2))$ 都只围绕静态位置 $q_1$ 打转（同源回声 $\forall k,\; \operatorname{Refines}(m_k, q_1)$），那么由 `common_source_repetition_cannot_resolve_blind_target`，无论往复辩论多少轮，联合转录 $\operatorname{jointReadout}(m)$ 的商核依然粗于 $\ker(q_1)$，目标缺陷原封不动！
2. **阶段二：接入濠上交互探针 $q_2 = q_1 \circ \iota_{\mathrm{copy}}$，扩增预算至 $K = \{q_1, q_2\}$（[@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation]（第 (1)、(3) 款）与[@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit]（第 (2) 款））**：在濠水流速变化的自然探针 $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$ 下，鱼的内在状态 $b_2$ 驱动其下一步游动位置：$q_2(b_1, b_2) := q_1(\iota_{\mathrm{copy}}(b_1, b_2)) = b_2$。显然 $q_2$ 不经由静态源 $q_1$ 分解（$\neg \operatorname{Refines}(q_2, q_1)$），突破了同源回声极限！我们将四个状态在静态预算 $J$、同源回声以及扩增交互预算 $K = \{q_1, q_2\}$ 下的完整核算列于下表：

| 状态 $x = (b_1, b_2)$ | 他心目标 $T(x) = b_2$ | 静态预算 $J$: $q_1(x)$ | 任意同源言辞回声 $m_k(x) = h_k(b_1)$ | 探针后位置 $q_2(x) = q_1(\iota_{\mathrm{copy}}(x))$ | 扩增预算 $K$: $q_K(x) = (q_1(x), q_2(x))$ | 实验商集 $\mathcal{Q}_{\mathrm{exp}}$ 与目标缺陷审计 |
| :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| $(\mathtt{0}, \mathtt{0})$ | $\mathtt{0}$（拘束） | $\mathtt{0}$ | $h_k(\mathtt{0})$（与 $(\mathtt{0},\mathtt{1})$ 混同） | $\mathtt{0}$ | **$(\mathtt{0}, \mathtt{0})$** | 静态与 $(\mathtt{0},\mathtt{1})$ 同纤维；动态轨迹分离 |
| $(\mathtt{0}, \mathtt{1})$ | $\mathtt{1}$（从容之乐） | $\mathtt{0}$ | $h_k(\mathtt{0})$（与 $(\mathtt{0},\mathtt{0})$ 混同） | $\mathtt{1}$ | **$(\mathtt{0}, \mathtt{1})$** | `static_public_equality_with_dynamic_separation` |
| $(\mathtt{1}, \mathtt{0})$ | $\mathtt{0}$（拘束） | $\mathtt{1}$ | $h_k(\mathtt{1})$（与 $(\mathtt{1},\mathtt{1})$ 混同） | $\mathtt{0}$ | **$(\mathtt{1}, \mathtt{0})$** | 静态与 $(\mathtt{1},\mathtt{1})$ 同纤维；动态轨迹分离 |
| $(\mathtt{1}, \mathtt{1})$ | $\mathtt{1}$（从容之乐） | $\mathtt{1}$ | $h_k(\mathtt{1})$（与 $(\mathtt{1},\mathtt{0})$ 混同） | $\mathtt{1}$ | **$(\mathtt{1}, \mathtt{1})$** | $\operatorname{TargetDefect}(K, T) = \varnothing \subsetneq \operatorname{TargetDefect}(J, T)$ |

在扩增预算 $K = \{q_1, q_2\}$ 下，实验行为商集 $\mathcal{Q}_{\mathrm{exp}}$ 的等价类全部收缩为单点集，目标缺陷从 $4$ 个有序对严格缩减为空集 $\operatorname{TargetDefect}(K, T) = \varnothing$，他心目标 $T(b_1, b_2) = b_2$ 经由实验行为商集获得唯一精确分解（`experimental_quotient_characterization`）。

:::

把阶段二的复制探针放回同一块棋盘，预算扩增的效果一目了然。

::: {.viz src="qualia-fibers" preset="copy" height="500"}
第 1 轮施加复制探针 $\iota_{\mathrm{copy}}(b_1, b_2) = (b_2, b_2)$，账本中紫色的一列记下 $q_2 = q_1 \circ \iota_{\mathrm{copy}} = b_2$。预算从 $\{q_1\}$ 扩到 $\{q_1, q_2\}$ 后，紫色虚线把两根纤维横向切开，四个状态各成一块，目标缺陷从 4 个有序对降为空集。
:::

---

## 4.2.5 比较哲学评注：庄子“我知之濠上也”与维特根斯坦“外在标准”

我们将庄惠濠梁之辩的各个回合、维特根斯坦《哲学研究》的外在标准论与本节的形式化定理汇总于下表：

| 濠梁之辩回合与分析哲学范畴 | 形式化模型中的对应结构 | 核心定理裁决 | 哲学与认识论意蕴 |
| :--- | :--- | :--- | :--- |
| **庄子：“鲦鱼出游从容，是鱼之乐也”** | 动态交互轨迹与扩增预算 $K = \{q_1, q_2\}$ | `static_public_equality_with_dynamic_separation`、`larger_observation_budget_shrinks_target_defect` | 动态交互探针劈开静态位置盲区，单调缩减目标缺陷 |
| **惠子：“子固非鱼也，子之不知鱼之乐，全矣”** | 局限于静态源 $s = q_1$ 的同源言辞回声 $m_k$ | `common_source_repetition_cannot_resolve_blind_target` | 不接入越界新读出，同源重复名辩永远无法恢复盲区目标 |
| **庄子：“既已知吾知之而问我，我知之濠上也”** | 可容许域 $\operatorname{Adm}$ 上的共同在场世界 $w$ | `mutually_recognized_iff_joint_witness` | 惠子的发问已预设庄惠二人在“濠上”共在世界的联合可实现性 |
| **维特根斯坦：“内在过程需要外在标准”（§580）** | 实验行为商集 $\mathcal{Q}_{\mathrm{exp}} = X / {\sim_{\mathrm{exp}}}$ | `experimental_quotient_characterization`、`intervention_target_factorization` | 他心目标可识别当且仅当其在实验行为商集的每个等价类上为常值 |

::: {.remark #rem-oph-ch04-s02-zhuangzi-huizi-wittgenstein-criteria title="庄惠濠梁之辩的三重形式解构与维特根斯坦《哲学研究》的外在标准论"}

结合本节的四项形式定理，传承两千三百余年的庄惠濠梁之辩呈现出令人惊叹的现代数学清晰度：

1. **惠子“子非鱼”的有效边界——静态商核盲区与同源回声极限**：惠子之所以断言“子固非鱼也，子之不知鱼之乐，全矣”，其形式依据在于：如果观察者仅持有一幅剥离了动态交互的静态快照 $s = q_1$，且在该静态快照下“鱼之乐与不乐”具有非空的目标缺陷 $\operatorname{TargetDefect}(\{q_1\}, T) \ne \varnothing$，那么根据[@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit]（第 (3) 款）的 `common_source_repetition_cannot_resolve_blind_target`，任何局限于该静态源的名辩推演（同源回声 $\operatorname{Refines}(m_k, s)$）确实永远无法恢复目标 $T$。在这个受限前提下，惠子的怀疑论指出了同源概念推演的真实上限。
2. **庄子“出游从容”与“我知之濠上也”的翻盘——动态干预轨迹与相互承认见证**：庄子在篇首观察到的并非一张静止照片，而是“鲦鱼**出游从容**”——这是一条在濠水环境探针下展开的**动态行为轨迹**！根据[@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation]（第 (1)、(3) 款）的 `static_public_equality_with_dynamic_separation` 与 `experimental_quotient_characterization`，即便两个状态在静态瞬时截面上不可分，只要内在倾向（从容与受惊）在环境交互下产生不同的动态轨迹（扩增观测预算 $J \subsetneq K$），目标缺陷就会单调缩减乃至归零（`larger_observation_budget_shrinks_target_defect`）。更精妙的是庄子最后的“请循其本”：当惠子发问“汝安知鱼乐”时，惠子的话语预设了“庄子有所知（$C_1(w) = b_1$）”与“惠子在濠上与庄子共处于同一可容许交谈世界（$C_2(w) = b_2$）”的联合可实现性——由[@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit]（第 (4) 款）的 `mutually_recognized_iff_joint_witness`，惠子在向庄子发问的那一刻，已经承认了共同在场世界 $w \in \operatorname{Adm}$（“濠上”）作为主体间相互承认的联合见证！
3. **维特根斯坦“内在过程需要外在标准”的形式精确化**：维特根斯坦在《哲学研究》§580 名言“一个‘内在过程’需要外在标准”，曾被早期行为主义误读为否认内在体验的存在，又被笛卡尔式二元论误读为不可逾越的鸿沟。定理 `experimental_quotient_characterization` 与 `intervention_target_factorization` 给出了不偏不倚的形式裁决：外在标准（实验行为商集 $\mathcal{Q}_{\mathrm{exp}}$）既不是将内在目标 $T$ 取消，也不是无条件万能的透视镜；它的精确数学含义是——**他心目标 $T$ 在公共语言与交互实践中具有可识别的客观意义，当且仅当 $T$ 在实验行为商集 $\mathcal{Q}_{\mathrm{exp}}$ 的每个等价类上保持常值（从而唯一分解为 $T = \bar{T} \circ \pi_{\mathrm{exp}}$）**。

至此，我们在第二卷（第三、四章）中完成了从自指对角逃逸、黑格尔—《易传》最小辩证修复，到第一人称感受质残差与庄惠濠梁他心可识别性的完整形式化建构。在接下来的第三卷中，我们将把时间与主体间性的维度推向纵深：在[第五章](ch05-observer-is-universe.md)中探讨**记忆、遗忘与经验时间**（洛克—胡塞尔记忆滞留链、庄子“坐忘”与精化深度同钟表时间的分离），并在[第六章](ch06-causal-jet-triad-and-horizon.md)中迈向**儒家恕道、墨家兼爱与跨传统普遍价值**的对称群轨道分解理论。

:::
