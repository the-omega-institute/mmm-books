# 第六章 恕道、墨家兼爱与跨传统普遍价值：角色置换轨道分解与比较元哲学

在前五章中，我们从个体观察者的无源比较与四角色概念切分出发，历经道名边界、自指辩证修复、第一人称感受质与历时记忆，建立了一整套关于认知主体如何切分世界、更新概念与持存自我的形式哲学体系。然而，任何一个观察者都不是孤立生活在真空中的独白者；他始终处在由多个自我与他人交织而成的社会角色网络与多元文明传统之中。这就将全书的论证推向了伦理学与比较元哲学的最高峰：**当不同的行动者站在各自的角色位置（如施动者与受动者、君与臣、己与人）和各自的文化语境中作出价值判断时，超越特定私利与单一视角的“普遍道德法则”与“跨传统客观诠释”究竟是如何可能的？**

在人类伦理思想史上，孔子在《论语·卫灵公》中以一个“恕”字概括终身可行之道：“己所不欲，勿施于人”；《墨子·兼爱》则主张“视人之身，若视其身”“兼相爱，交相利”，要求在己与人、家与国的角色交换中保持无差等的道德权衡；而在西方伦理学中，伊曼努尔·康德（Immanuel Kant）在《道德形而上学奠基》（1785）中提出定言令式的普遍法则公式，理查德·黑尔（R. M. Hare）则在《自由与理性》（1963）中将道德判断的可普遍化性归结为“角色互换检验”（Role-Reversal Test）。

::: {.film src="two-orbits-of-reciprocity"}
讲解视频：只许“己”行动的特权规范，在己与人对调名字后便偏向“人”；三个角色的九个角色对在六个置换下落入两条轨道（$3 + 6$），三个对换复合可达全部置换，所以九对上的 $2^9 = 512$ 条是非规则中恰有 $2^2 = 4$ 条通过全部对换检验，正是每条轨道只作一次回答的规则；文本与规则相同、读者与背景不同的两个语境给出不同的不动意义（[@thm-phil-ch06-reciprocity-role-swap-orbit-factorization]，[@thm-phil-ch06-cross-tradition-interpretation-and-common-factor]）。把儒家对调、墨家兼爱与康德普遍法则读作共享“只看轨道”的因子，是诠释，不是定理。
:::

本章将证明：在形式概念动力学中，**孔子的成对角色对调（恕道，Pairwise Role Transposition）与墨子的全角色无差等对称（兼爱，Full Permutation Invariance）在有限角色集上具有惊人的代数等价性**——由成对角色对换生成的对称群作用，使任何满足角色互换不变性的规范准入谓词都经由**角色置换轨道商空间（Role-Swap Orbit Quotient）**分解为商上的谓词；同时，施动者能否只凭自身读出执行“勿施于人”的镜像检验，由一个精确的相容条件刻画。在此基础上，我们进一步引入语境不动点分岔、客观共同因子判据与公共规则信息收敛定理，为跨文化哲学比较确立既尊重多元语境、又拒绝虚无相对主义的形式化元哲学基石。

---

## 6.1 从“己所不欲，勿施于人”到对称群生成：成对角色互换与全排列轨道分解

为什么孔子只谈“己”与“人”两个角色之间的成对互换（“己所不欲，勿施于人”），却能撑起涵盖整个社会共同体的一般伦理秩序？

让我们用有限群作用与概念商核的语言来剖析这一结构。设社会或道德情境中涉及有限个主体或社会角色，构成有限集 $I$（例如 $I = \{1, 2, \dots, n\}$），而一条行动记录 $(s, a, i, j)$ 由外部状态 $s \in S$、行动 $a \in U$、施动者 $i \in I$ 与受动者 $j \in I$ 组成。记行动记录空间为 $X := S \times U \times I \times I$，角色对称群 $\operatorname{Perm}(I)$ 在其上对两个角色槽对角作用：$\sigma \cdot (s, a, i, j) := (s, a, \sigma(i), \sigma(j))$。一个**规范评价概念（Normative Evaluation Concept）**是准入谓词 $V : X \to \mathrm{Prop}$（判定施动者 $i$ 在状态 $s$ 下对受动者 $j$ 施行行动 $a$ 是否“可许”）。

- **成对角色对换不变性（儒家“恕道”／黑尔二元角色互换）**：对任意两个角色 $i, j \in I$，将角色 $i$ 与角色 $j$ 的位置对调（施加对换置换 $\tau_{ij} = \operatorname{swap}(i, j) \in \operatorname{Perm}(I)$），规范评价保持不变：$V(\tau_{ij} \cdot x) = V(x)$。
- **全角色置换不变性（墨家“兼爱”／康德普遍去索引化）**：对角色集上的**任意**全体重排置换 $\sigma \in \operatorname{Perm}(I)$，规范评价均保持不变：$V(\sigma \cdot x) = V(x)$，即评价完全不依赖于特定专名标签（“我”“你”“甲”“乙”）。

在群论与概念动力学中，由于有限集 $I$ 上的全体对称群 $\operatorname{Perm}(I)$ 恰由所有成对对换 $\{\operatorname{swap}(i, j)\}_{i, j \in I}$ 生成，定理 [`role_swap_full_invariance_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization)、[`full_role_invariance_iff_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization) 与 [`transposition_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeStructure/TranspositionOrbitFactorization.transposition_orbit_factorization) 给出了一个极其优美的三位一体等价律：**成对角色对换不变性 $\iff$ 全角色对称群 $\operatorname{Perm}(I)$ 不变性 $\iff$ 评价谓词经由角色置换轨道商空间 $X / \operatorname{Perm}(I)$ 分解！**

$$
\begin{aligned}
\bigl(\forall i, j \in I,\; \forall x \in X,\; V(\tau_{ij} \cdot x) = V(x)\bigr) &\iff \bigl(\forall \sigma \in \operatorname{Perm}(I),\; \forall x \in X,\; V(\sigma \cdot x) = V(x)\bigr) \\
&\iff \bigl(\exists \bar{V} : X / \operatorname{Perm}(I) \to \mathrm{Prop},\; V = \bar{V} \circ \pi_{\mathrm{orb}}\bigr).
\end{aligned}
$$

而且，当我们针对具体的二元行动规则考察“施动者将行动镜像反射到自身是否同样可被接受”这一恕道可普遍化检验时，定理 [`observer_action_rule_decidability`](lean:D5/S3/ConceptDynamics/NormativeStructure/ObserverActionRuleDecidability.observer_action_rule_decidability) 回答的是另一个问题：施动者能否**只凭自己的读出**执行“己所不欲，勿施于人”这条镜像检验？答案由一个相容条件精确刻画：“若对方对我施行此事，我将处于何种状态”这一镜像后果，必须是我当前输入读出（自身状态读出、行动与对方身份）的函数。

::: {#def-phil-ch06-role-swap-and-orbit-quotient .definition title="成对角色对换、全角色对称不变性与角色置换轨道商分解"}
设 $I$ 为有限角色集，$X = S \times U \times I \times I$ 为行动记录空间（$\operatorname{Perm}(I)$ 对两个角色槽对角作用），$V : X \to \mathrm{Prop}$ 为准入谓词。

1. **成对角色对换不变性（Pairwise Role-Swap Invariance）**：称 $V$ 满足成对角色对换不变性，若对任意两角色 $i, j \in I$ 及任意情境 $x \in X$，在对换 $\tau_{ij} = \operatorname{swap}(i, j)$ 下恒有 $V(\tau_{ij} \cdot x) = V(x)$。
2. **全角色置换不变性（Full Role Permutation Invariance）**：称 $V$ 满足全角色置换不变性，若对一切置换 $\sigma \in \operatorname{Perm}(I)$ 及一切 $x \in X$，恒有 $V(\sigma \cdot x) = V(x)$。
3. **角色置换轨道商分解（Role-Orbit Quotient Factorization）**：记轨道等价关系为 $x \sim_{\mathrm{orb}} y \iff \exists \sigma \in \operatorname{Perm}(I),\; \sigma \cdot x = y$，商投影为 $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$。称 $V$ 经由角色轨道商分解，若存在轨道评价谓词 $\bar{V} : X / \operatorname{Perm}(I) \to \mathrm{Prop}$ 使得 $V = \bar{V} \circ \pi_{\mathrm{orb}}$。
:::

::: {#thm-phil-ch06-reciprocity-role-swap-orbit-factorization .theorem lean="D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization D5/S3/ConceptDynamics/NormativeStructure/TranspositionOrbitFactorization.transposition_orbit_factorization D5/S3/ConceptDynamics/NormativeStructure/ObserverActionRuleDecidability.observer_action_rule_decidability" title="成对角色互换与全角色对称轨道分解等价定理及观察者镜像行动规则可读性定理"}
在有限角色集的规范结构与角色置换轨道模型中，关于道德互惠与角色对称的以下四项核心定理同时成立：

1. **成对角色对换、全排列不变与轨道商分解三等价定理**（[`role_swap_full_invariance_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization)）：对有限角色集 $I$ 上的准入谓词 $V : S \times U \times I \times I \to \mathrm{Prop}$，以下三项陈述相互等价：（i）$V$ 在任意成对角色对换 $\operatorname{swap}(i, j)$ 下保持不变；（ii）$V$ 在全体角色置换群 $\operatorname{Perm}(I)$ 下保持不变；（iii）$V$ 经由角色轨道商映射 $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$ 分解。
2. **全角色不变性与轨道分解充要判据**（[`full_role_invariance_iff_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization)）：对任意（不必有限的）角色类型 $I$，准入谓词 $V$ 满足全角色置换群 $\operatorname{Perm}(I)$ 不变性，当且仅当存在商空间上的谓词 $\bar{V} : X / \operatorname{Perm}(I) \to \mathrm{Prop}$ 使得对一切 $x \in X$ 均有 $V(x) = \bar{V}(\pi_{\mathrm{orb}}(x))$。
3. **二元对换生成轨道分解定理**（[`transposition_orbit_factorization`](lean:D5/S3/ConceptDynamics/NormativeStructure/TranspositionOrbitFactorization.transposition_orbit_factorization)）：在有限角色集 $I$ 的行动记录空间 $S \times U \times I \times I$ 上，准入谓词在一切对换重标记下真值不变，当且仅当它在一切置换重标记下真值不变；而后者又当且仅当它下降为 $\operatorname{Perm}(I)$ 轨道商上的谓词。
4. **观察者镜像行动规则的可读性定理**（[`observer_action_rule_decidability`](lean:D5/S3/ConceptDynamics/NormativeStructure/ObserverActionRuleDecidability.observer_action_rule_decidability)）：给定各主体的状态读出 $\operatorname{readout}_k : S \to B_k$ 与转移 $\operatorname{transition} : S \to U \to I \to I \to S$（$\operatorname{transition}(s, a, i, j)$ 为 $i$ 对 $j$ 施行 $a$ 后的状态），固定施动者 $k$。称 $S \times U \times I$ 上的一条规则对 $k$ **可读**，若它经由 $k$ 的输入读出 $(s, a, j) \mapsto (\operatorname{readout}_k(s), a, j)$ 分解；记镜像转移 $\operatorname{mir}(s, a, j) := \operatorname{transition}(s, a, j, k)$（对方 $j$ 对 $k$ 施行 $a$），实际转移 $\operatorname{act}(s, a, j) := \operatorname{transition}(s, a, k, j)$。则：
   - (i) $\operatorname{readout}_k \circ \operatorname{mir}$ 对 $k$ 可读，当且仅当对每个经由 $\operatorname{readout}_k$ 分解的愿望 $w : S \to \mathrm{Prop}$，“勿施”规则 $\neg w(\operatorname{mir}(\cdot))$ 都对 $k$ 可读；
   - (ii) 在上述相容条件下，对任意经由 $\operatorname{readout}_k$ 分解的愿望 $w$ 与对 $k$ 可读的能力条件 $c$，“施”规则 $w(\operatorname{mir}(\cdot)) \land c$ 对 $k$ 可读；
   - (iii) 对任意受动者愿望族 $\{w_j\}_{j \in I}$，以实际转移表述的规则 $\neg w_j(\operatorname{act}(\cdot))$ 对 $k$ 可读，当且仅当其肯定形式 $w_j(\operatorname{act}(\cdot))$ 对 $k$ 可读。
:::

::: proof
第 1 项至第 3 项结合了对称群的对换生成定理与商类型泛性质（`Quotient.lift`）：在有限集 $I$ 上，对称群 $\operatorname{Perm}(I)$ 由全体成对对换 $\operatorname{swap}(i, j)$ 生成（任何置换均可分解为有限个对换的乘积）。因此，若评价映射 $V$ 在每个对换下不变，对对换乘积的长度进行归纳即可推知 $V$ 在任意置换 $\sigma \in \operatorname{Perm}(I)$ 下不变；反之，对换本身属于 $\operatorname{Perm}(I)$，故全排列不变直接蕴涵成对对换不变。再由商映射的泛分解性质，$V$ 在群作用轨道等价关系 $x \sim_{\mathrm{orb}} y$ 下取相同值，当且仅当 $V$ 下降为轨道商空间 $X / \operatorname{Perm}(I)$ 上的谓词 $\bar{V}$。

第 4 项 (i) 的正向：若镜像后果 $\operatorname{readout}_k \circ \operatorname{mir}$ 是输入读出的函数，而 $w$ 是 $\operatorname{readout}_k$ 的函数，则 $\neg w(\operatorname{mir}(\cdot))$ 作为两者的复合也是输入读出的函数；反向取 $w$ 为“镜像后果等于某个给定读出值”这类愿望即可逐点恢复镜像后果。(ii) 同理由复合与合取保持可读性得出。(iii) 只用到“谓词可读当且仅当其否定可读”。完整证明由 Lean 内核检查。
:::

---

## 6.2 跨传统比较元哲学：语境不动点分岔、不变共同因子与公共规则信息收敛

角色置换轨道分解解决了同一规范框架内的主体间互惠，但比较哲学还面临一个更高阶的元哲学追问：**当儒家、墨家、道家、佛教与西方康德主义、分析哲学面对同一部经典或同一个人类处境时，为什么不同传统会演化出截然不同的诠释体系？承认这种语境分岔，是否意味着比较哲学只能滑向“各说各话、无所谓客观真假”的文化相对主义？**

形式概念动力学通过三项定理给出了既彻底尊重多元传统、又坚守跨传统客观性的元哲学解答：

1. **语境参数驱动的不动点分岔**（[`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)）：即使底层的经典文本（`text`）与基本推理规则（`interpretationRule`）完全相同，只要两个诠释传统在**读者准入边界（`readerAdmission`）**、**历史背景预设（`background`）**与**核心问题目标（`evaluationGoal`）**这三个语境参数上有所差异，它们就会合法地收敛到截然不同的诠释不动点（例如 $(\mathtt{false}, \mathtt{false}, \mathtt{false})$ 与 $(\mathtt{true}, \mathtt{true}, \mathtt{true})$）。这在形式上解释了为何不同哲学流派面对同一世界或同一文本会产生深刻分歧。
2. **客观诠释断言的不变共同因子判据**（[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：然而，分岔绝不等于相对主义！任何有资格被称为**跨传统客观断言（`ObjectiveInterpretationClaim`）**的比较哲学命题，都必须显式指明一个商因子投影 $\operatorname{factor} : \mathrm{Meaning} \to \mathrm{Factor}$，使得不同语境 $C_1, C_2$ 下的局部不动点意义 $m_1 \ne m_2$ 在该因子映射下严格收敛于同一个不变量 $\operatorname{factor}(m_1) = \operatorname{factor}(m_2) = c_*$（正如孔子的“恕”、墨子的“兼爱”与康德的“普遍法则”虽有各自的文化语境分岔，却在“角色置换轨道商分解”这一共同形式因子 $c_*$ 上完全合一）。
3. **公共规则与事实披露**（[`common_rule_information_convergence`](lean:D5/S3/ConceptDynamics/CommonRuleInformationConvergence.common_rule_information_convergence)）：两位观察者若都掌握了正确的事实值并套用同一条决策规则，裁决必然一致；反之，若两条不同的规则在已经完全披露的事实值上给出不同裁决，那么这一分歧在真实状态上依然存在。换言之，充分披露事实只能消除源于事实的分歧，不能消除源于规则的分歧。

客观断言的要求（第 2 条）可写成：

$$
\begin{aligned}
\operatorname{ObjectiveInterpretationClaim}(\operatorname{isFixedMeaning}, \operatorname{factor}) \;\land\; \operatorname{isFixedMeaning}(C_1, m_1) \;\land\; \operatorname{isFixedMeaning}(C_2, m_2) \\
\implies \operatorname{factor}(m_1) = \operatorname{factor}(m_2) = c_* \in \mathrm{Factor}.
\end{aligned}
$$

| 伦理与比较元哲学命题 | 形式化代数结构 | 对应冻结定理 | 对比较哲学的方法论裁决 |
| :--- | :--- | :--- | :--- |
| **孔子“恕道”（己$\leftrightarrow$人）** | 成对角色对换 $\tau_{ij} = \operatorname{swap}(i,j)$ 不变性 | `transposition_orbit_factorization` | 仅需成对角色换位，即可生成全局对称群作用 |
| **墨家“兼爱”与康德普遍法** | 全对称群 $\operatorname{Perm}(I)$ 不变与轨道商分解 | `role_swap_full_invariance_orbit_factorization` | 证明局部成对恕道与全局无差等角色对称在轨道商上严格等价 |
| **恕道镜像检验的可操作性** | 镜像转移后施动者自身读出的可读性 | `observer_action_rule_decidability` | 施动者能只凭自身读出执行“勿施”检验，当且仅当镜像后果对其可读 |
| **跨传统经典诠释分歧** | 准入、背景与评估目标三元组选择不同不动点 | `context_parameters_can_select_distinct_fixed_points` | 显式见证：同一文本与规则下，问题意识不同的语境可以选出不同的局部不动点 |
| **跨文化普遍价值的客观性** | 跨语境不动点的不变共同因子 $\operatorname{factor}(m) = c_*$ | `objective_claim_requires_invariant_common_factor` | 真客观性不是抹杀语境差异，而是提炼不变共同商因子 |

::: {#thm-phil-ch06-cross-tradition-interpretation-and-common-factor .theorem lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor D5/S3/ConceptDynamics/CommonRuleInformationConvergence.common_rule_information_convergence" title="语境参数驱动的不动点分岔、客观断言不变共同因子与公共规则信息收敛定理"}
在跨语境概念诠释不动点与公共规则动力学模型中，以下三项元哲学核心定理成立：

1. **语境参数驱动的诠释不动点分岔定理**（[`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)）：存在共享完全相同的文本（`text`）与相同的解释演化规则（`interpretationRule`）的两个语境 `baselineContext` 与 `alternateContext`，由于其读者准入条件（`readerAdmission`）、背景预设（`background`）与评估目标（`evaluationGoal`）不同，两者分别选出截然不同的二值稳定不动点意义 $(\mathtt{false}, \mathtt{false}, \mathtt{false}) \ne (\mathtt{true}, \mathtt{true}, \mathtt{true})$。
2. **客观诠释断言的不变共同因子判据**（[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：对任意固定意义谓词 $\operatorname{isFixedMeaning} : \mathrm{Context} \to \mathrm{Meaning} \to \mathrm{Prop}$ 与因子映射 $\operatorname{factor} : \mathrm{Meaning} \to \mathrm{Factor}$，只要客观诠释断言 $\operatorname{ObjectiveInterpretationClaim}(\operatorname{isFixedMeaning}, \operatorname{factor})$ 成立，就必存在跨语境不变量 $c_* \in \mathrm{Factor}$，使得对一切满足 $\operatorname{isFixedMeaning}(C, m)$ 的语境 $C$ 与不动点意义 $m$，恒有 $\operatorname{factor}(m) = c_*$。
3. **公共规则一致与规则分歧持存定理**（[`common_rule_information_convergence`](lean:D5/S3/ConceptDynamics/CommonRuleInformationConvergence.common_rule_information_convergence)）：设目标事实读出为 $T : X \to Z$，共享规则与两条个人规则为 $r, r_L, r_R : Z \to D$。（i）对任意状态 $x$ 与事实值 $z_L, z_R$，若 $z_L = T(x)$ 且 $z_R = T(x)$，则 $r(z_L) = r(z_R)$；（ii）对任意状态 $x$ 与已披露事实值 $z$，若 $T(x) = z$ 且 $r_L(z) \ne r_R(z)$，则 $r_L(T(x)) \ne r_R(T(x))$。
:::

::: proof
第 1 项通过对 `baselineContext` 与 `alternateContext` 的记录字段及 `IsBinaryFixedMeaning` 谓词直接归约核验，显式构造出同文本同规则下的双不动点分岔见证；第 2 项直接解构 `ObjectiveInterpretationClaim` 记录，提取其内含的 `commonFactor` 见证与跨语境恒等式证明。

第 3 项是等式代入：(i) 中 $z_L = T(x) = z_R$，同一函数 $r$ 作用于相等的值给出相等的裁决；(ii) 中把 $T(x) = z$ 代入不等式 $r_L(z) \ne r_R(z)$ 即得。完整证明由 Lean 内核检查。
:::

---

## 6.3 三角色置换轨道手算算例与比较伦理学评注

让我们在一个包含 $3$ 个社会角色的具体模型上，亲手验算成对恕道对换如何生成全部 $S_3$ 对称群，并将 $3 \times 3 = 9$ 种二元人际关系精确分解为两条不可约的角色轨道。

::: {#ex-phil-ch06-three-role-reciprocity-and-mirrored-test .example title="三角色集 I = {1, 2, 3} 上的 S₃ 对换生成、二元关系双轨道分解与特权规则对换检验算例"}
设有限角色集为 $I = \{1, 2, 3\}$（例如分别代表“自我 $1$”“邻人 $2$”“远人 $3$”），考察二元人际行动配置空间 $X = I \times I$（共 $3 \times 3 = 9$ 个有序对 $(i, j)$，表示角色 $i$ 对角色 $j$ 的对待方式），对称群 $\operatorname{Perm}(I) = S_3$（共 $3! = 6$ 个置换）在对角作用下定义为 $\sigma \cdot (i, j) = (\sigma(i), \sigma(j))$。

1. **成对恕道对换生成整个 $S_3$**：
   - 仅取两个相邻的成对角色换位（恕道基本操作）$\tau_{12} = \operatorname{swap}(1, 2)$ 与 $\tau_{23} = \operatorname{swap}(2, 3)$。
   - 它们的复合立即生成三元轮换 $\tau_{12}\tau_{23} = (1\;2\;3)$ 与 $\tau_{23}\tau_{12} = (1\;3\;2)$，以及第三个对换 $\tau_{13} = \tau_{12}\tau_{23}\tau_{12} = \operatorname{swap}(1, 3)$，连同恒等置换 $\mathrm{id}$ 恰好穷尽全体 $6$ 个全角色置换 $S_3$。这直观展示了为何孔子只需规定“两两之间的己人换位”，就在代数上锁定了墨子涉及全体成员的对称性！
2. **$I \times I$ 的双轨道精确分解**：
   - 在 $S_3$ 作用下，$9$ 个二元配置 $(i, j) \in I \times I$ 被精确划分为两条不相交的置换轨道（即商空间 $(I \times I) / S_3$ 仅含 $2$ 个元素）：
     $$
     \mathcal{O}_{\mathrm{self}} = \{(1,1),\; (2,2),\; (3,3)\} \quad (\text{自反轨道，基数 } 3),
     $$
     $$
     \mathcal{O}_{\mathrm{other}} = \{(1,2),\; (2,1),\; (1,3),\; (3,1),\; (2,3),\; (3,2)\} \quad (\text{人际互惠轨道，基数 } 6),
     $$
     两者基数之和 $3 + 6 = 9 = |I \times I|$。
   - 根据[@thm-phil-ch06-reciprocity-role-swap-orbit-factorization]第 1–3 项，任何满足角色互换不变性的准入谓词 $V : I \times I \to \mathrm{Prop}$（取外部状态与行动类型为单点），在自反轨道 $\mathcal{O}_{\mathrm{self}}$ 上必取同一个常数 $v_{\mathrm{self}}$（一切主体对自身的正当持守一视同仁），在人际轨道 $\mathcal{O}_{\mathrm{other}}$ 上必取同一个常数 $v_{\mathrm{other}}$（不论是 $1$ 对 $2$、$2$ 对 $1$ 还是 $1$ 对 $3$，人际规范标准完全同一）。
3. **特权规则的对换检验**：
   - 若某自我中心主义者提出一条特权规则 $R_{\mathrm{ego}}(i, j) \iff (i = 1)$（“只有角色 $1$ 有权向他人索取”），我们在 $(1, 2)$ 处执行对换 $\tau_{12}$ 检验：$R_{\mathrm{ego}}(1, 2) = \mathtt{true} \ne \mathtt{false} = R_{\mathrm{ego}}(2, 1)$，一次对换检验即裁定该规则违反角色置换不变性，因而不经由轨道商分解（对照[@thm-phil-ch06-reciprocity-role-swap-orbit-factorization]第 1–3 项）。
   - 反之，任何仅依赖于轨道投影 $\pi_{\mathrm{orb}}(i, j) \in \{\mathcal{O}_{\mathrm{self}}, \mathcal{O}_{\mathrm{other}}\}$ 的规则——例如儒墨共同认可的“人际互惠不侵害律” $R_{\mathrm{rec}}(i, j) = \mathtt{true}$（或按自反轨道与人际轨道分别赋值的二值函数 $\bar{V} : (I \times I)/S_3 \to \mathrm{Prop}$）——在全部 $6$ 个置换下恒保持严格不变：
     $$
     V(i, j) = \bar{V}\bigl(\pi_{\mathrm{orb}}(i, j)\bigr) = \begin{cases} v_{\mathrm{self}}, & \text{若 } i = j \text{（自反轨道 } \mathcal{O}_{\mathrm{self}}\text{，共 3 项）}, \\ v_{\mathrm{other}}, & \text{若 } i \ne j \text{（人际轨道 } \mathcal{O}_{\mathrm{other}}\text{，共 6 项）}. \end{cases}
     $$
   - 我们将 $I \times I$ 上 $9$ 个二元角色对的轨道归属、成对恕道生成元作用以及特权规则与互惠规则的判定对比汇总如下表：

   | 角色配置子集 | 包含的有序角色对 $(i, j) \in I \times I$ | 轨道基数 | 对换 $\tau_{12}, \tau_{23}$ 作用闭合性 | 特权规则 $R_{\mathrm{ego}}(i,j) \iff (i=1)$ | 轨道分解互惠规则 $\bar{V}(\pi_{\mathrm{orb}}(i,j))$ |
   | :--- | :--- | :---: | :--- | :--- | :--- |
   | **自反轨道** $\mathcal{O}_{\mathrm{self}}$ | $(1,1),\; (2,2),\; (3,3)$ | $3$ | $\tau_{12}: (1,1)\leftrightarrow(2,2)$；$\tau_{23}: (2,2)\leftrightarrow(3,3)$ | 在 $(1,1)$ 为真，在 $(2,2),(3,3)$ 为假（**破缺**） | 恒取同一自反值 $v_{\mathrm{self}}$（**全排列不变**） |
   | **人际互惠轨道** $\mathcal{O}_{\mathrm{other}}$ | $(1,2),\; (2,1),\; (1,3),\; (3,1),\; (2,3),\; (3,2)$ | $6$ | $\tau_{12}: (1,2)\leftrightarrow(2,1),\; (1,3)\leftrightarrow(2,3)$ 等连通全轨道 | 在 $(1,2),(1,3)$ 为真，在 $(2,1),(3,1)$ 为假（**破缺**） | 恒取同一人际值 $v_{\mathrm{other}}$（**全排列不变**） |

4. **语境不动点分岔与共同因子的具体对应**：
   - 当儒家语境 $C_{\mathrm{Conf}}$ 与墨家语境 $C_{\mathrm{Moh}}$ 分别评估上述三角色伦理秩序时，不同的历史背景与评估目标可使两者在带亲疏图扩展空间上选出不同的局部不动点 $m_{\mathrm{Conf}} \ne m_{\mathrm{Moh}}$（[@thm-phil-ch06-cross-tradition-interpretation-and-common-factor]第 1 项）；但在同侪无差等子集上的角色对换商因子映射 $\operatorname{factor}$ 下，两者严格共享同一个不变共同因子 $\operatorname{factor}(m_{\mathrm{Conf}}) = \operatorname{factor}(m_{\mathrm{Moh}}) = c_*$（第 2 项）。
:::

::: {#rem-phil-ch06-confucius-mozi-kant-and-comparative-philosophy .remark title="思想史坐标与证据边界：孔子恕道、墨子兼爱、康德定言令式与跨传统元哲学"}
本章的两组定理为东西方比较伦理学与元哲学争论提供了清晰的数学甄别：

1. **儒墨之辨与康德、黑尔普遍化原则的形式会通**：在先秦思想史中，儒家强调由己及人、由亲及疏的“恕”（《论语·卫灵公》15.24、《论语·雍也》6.30“能近取譬”），墨家强调无差等的“兼相爱，交相利”（《墨子·兼爱中》），西方传统中康德强调准则的普遍法则化（*Grundlegung zur Metaphysik der Sitten*, 1785, Ak. 4:421），黑尔（R. M. Hare, *Freedom and Reason*, Oxford University Press, 1963）强调普遍规定主义的角色互换。[@thm-phil-ch06-reciprocity-role-swap-orbit-factorization] 的 `role_swap_full_invariance_orbit_factorization` 证明：当角色集合 $I$ 给定且不附加额外的非对称关系权重时，**成对角色对换不变性（恕）与全角色置换不变性（兼爱／普遍化）在数学上完全等价**，都归结为轨道商映射 $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$。那么儒墨的分歧究竟在哪里？恰恰在于状态空间 $X$ 是否显式包含一张给定的“亲疏关系图”作为背景结构！如果不带亲疏图，则在 $I \times I$ 上成对换位直接导出无差等兼爱（单一人际轨道 $\mathcal{O}_{\mathrm{other}}$）；如果状态空间包含亲疏距离层，则角色置换是在保持关系图距离同构的自同构群下按距离轨道分解。形式定理不仅统一了儒、墨、康德的对称核心，更把儒墨之争精准定位为“作用空间 $X$ 是否携带关系距离图”的模型选择差异。
2. **形式化定理与价值内容的诚实边界**：必须向读者坦诚交代，[@thm-phil-ch06-reciprocity-role-swap-orbit-factorization] 证明的是规范评价在角色对换下的**结构对称性与商空间分解定理**（形式普遍性），而并不替人类预先决定在轨道 $\mathcal{O}_{\mathrm{other}}$ 上具体应当选取哪一个实质道德值 $v_{\mathrm{other}}$。正如黑格尔对康德形式主义的批评所提醒的那样，单靠角色对称本身需要与具体的欲求、苦乐读出（如第四章的感受质报告与第五章的长期记忆福祉）相结合，才能充实为完整的实质伦理学。同样，[@thm-phil-ch06-cross-tradition-interpretation-and-common-factor] 给出了语境参数分岔的显式见证与客观断言对不变共同因子 $c_*$ 的结构要求，为比较哲学提供了抵御虚无相对主义的严格判据。
:::

在本章随后的两个专题分节中，我们将分别深入角色对称的定量分配理论与跨传统比较元哲学的不可通约性边界：在[6.1 儒家恕道推己及人、墨家兼爱无差等与对称群轨道分解](ch06-s01-confucian-shu-and-mohist-impartial-orbit-averages.md)中，我们证明四元结构普遍核心的角色同构自然性、具名特权的非普遍性与成对角色对换轨道商分解定理（[@thm-oph-ch06-s01-universal-core-and-orbit-factorization]），并确立对称事件的 $1/n$ 均匀责任分配、对合互补平均、双人合作剩余平分与二元对称投票平局不可能性定理（[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility]）；在[6.2 跨传统概念不可通约性、结构同态保持与比较元哲学不变量](ch06-s02-cross-tradition-translation-and-meta-philosophical-invariants.md)中，我们证明翻译损失单调性、语言后加工盲区保持与跨传统联合无损通信及等价核交商下降定理（[@thm-oph-ch06-s02-translation-loss-and-joint-lossless-criterion]），进而证明休谟描述—规范分离、完备信息下的规范分歧、跨学派基数效用标度翻转以及多维概念修复不可比性与协调均衡非唯一性定理（[@thm-oph-ch06-s02-descriptive-normative-and-scale-incomparability]）。

随着角色置换轨道分解与跨传统不变共同因子判据的确立，本专著三卷六章的形式哲学之旅已全部合龙。在接下来的[终章](coda.md)中，我们将把六章的核心命题融汇为一幅完整的“观察者、视角与东西比较哲学全景图”，并直面跨传统形式可通约性的开放前沿问题。
