# 2.2 AGM 信念收缩、有界证据核与动态公共宣告

1985 年，阿尔库隆（Carlos Alchourrón）、加登福斯（Peter Gärdenfors）与马金森（David Makinson）在《知识集与法规中理论变化的逻辑》（*On the Logic of Theory Change: Partial Meet Contraction and Revision Functions*）中提出了著名的 **AGM 信念变化公设体系**。AGM 理论的核心哲学洞见在于：当理性主体面对与既有信念集 $K$ 相冲突的新证据 $\varphi$（即 $\neg\varphi \in K$）时，不能直接将 $\varphi$ 并入 $K$（否则在经典演绎闭包下会触发矛盾爆炸律，使主体相信一切荒谬结论），而必须通过**列维恒等式（Levi Identity）**：

$$K * \varphi \;=\; (K \div \neg\varphi) + \varphi$$

先施行**信念收缩**（contraction $K \div \neg\varphi$：放弃对 $\neg\varphi$ 的承诺，从模型论视角看即**扩张容许可能世界集** $A$ 以重新纳入部分满足 $\varphi$ 的世界），然后再施行**信念扩张**（expansion $+\,\varphi$：与新证据集合取交集）。

在第二章主定理 [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision]（第 (6)–(7) 款）中，我们已经看到：一旦引入冲突重置修正算子 $\mathrm{revision}(P, A)$，两次序贯修正将不再满足交换律，且时间演化 $F$ 与事后条件化过滤也不交换。为了完整刻画动态信念更新、多源冲突证据聚合以及群体公共宣告（Plaza 1989; Baltag–Moss–Solecki 1998）的认知边界，本节进一步推进四个核心形式问题：

1. **信念变化的三分定位与描述性条件化的交换性基准**：当客观世界保持不变而主体的认知结论发生改变时，变化究竟发生在容许域（对应 AGM 收缩/扩张）、证据读出映射还是推理算子？为什么纯描述性条件更新（无冲突重置的交运算）严格可交换？
2. **前向演化与未来证据拉回的精确对偶**：虽然集合演化 $f(A)$ 与未来证据过滤 $E_{\mathrm{fut}}$ 在直接复合下不交换，但通过逆像拉回 $f^{-1}(E_{\mathrm{fut}})$ 如何建立“先拉回过滤再演化”与“先演化再事后过滤”的严格恒等式？
3. **贝尔纳普—邓恩（Belnap–Dunn）双边四值证据核与非爆炸性**：在触发 AGM 信念收缩之前，多源传感器或证词往往同时提供支持 $\varphi$ 的正证据与支持 $\neg\varphi$ 的负证据。如何在双边布尔支持格 $\mathrm{Bool} \times \mathrm{Bool}$ 中刻画从一致正支持向过决定冲突态 $(\mathrm{true}, \mathrm{true})$ 的跃迁，并证明正支持蕴涵绝不会对无关命题 $\psi$ 发生演绎爆炸？
4. **原状态空间上的公共宣告共同知识与有界讨论的联合盲区持久性**：公共宣告如何在不改变底层类型的前提下将原状态空间的可达路径锁定于宣告谓词内部？如果一个多主体群体的联合证据核存在共同盲区，纯粹基于既有证据读出的有限或无限轮内部讨论能否消除该盲区？

## 一、 认知变化三分结构、双边四值证据格与讨论协议的形式定义

我们将认知决策三分架构、描述性条件更新、贝尔纳普四值双边证据支持格以及原状态宣告可达性与多主体有界讨论统一定义为以下四个形式结构。

::: {.definition #def-wp-ch02-s02-agm-contraction-evidence-lattice-and-pal title="认知决策三分结构、双边四值证据支持格、原状态宣告可达与有界讨论"}
设 $X, Y$ 为状态（可能世界）类型，$B$ 为证据读出类型：

1. **认知结论算子与描述性条件更新**：给定容许世界谓词 $\mathrm{Adm} : X \to \mathrm{Prop}$、证据读出 $e : X \to B$、推理映射 $\mathrm{infer} : I_{\mathrm{ep}} \to \mathrm{Belief}$ 及决策合成算子 $\mathrm{conclude}$，主体在世界 $x \in X$ 处的认知输出记为 $\mathrm{conclude}(\mathrm{Adm}, e, \mathrm{infer}, x)$。对于固定描述性命题外延 $P \subseteq X$，**描述性条件化算子**定义为 $\mathrm{descriptiveCondition}_P(A) := A \cap P$（其对偶的 AGM 收缩则对应于在交集前先行拓宽容许集 $A$）。
2. **双边布尔证据支持格（Belnap–Dunn 四值核）**：定义**双边证据值**类型为 $\mathrm{EvidenceValue} := \mathrm{Bool} \times \mathrm{Bool}$，其中第一分量 $v.1$ 记录是否有正面支持证据，第二分量 $v.2$ 记录是否有反面（支持否定）证据。四个典范证据态为：
   - $\mathrm{neither} := (\mathrm{false}, \mathrm{false})$（无证据悬置）、$\mathrm{trueOnly} := (\mathrm{true}, \mathrm{false})$（纯正支持）、$\mathrm{falseOnly} := (\mathrm{false}, \mathrm{true})$（纯负支持）、$\mathrm{bothSupported} := (\mathrm{true}, \mathrm{true})$（正负冲突过决定）。
   - **证据聚合**按坐标取布尔析取：$\mathrm{aggregateEvidence}(u, v) := (u.1 \lor v.1,\, u.2 \lor v.2)$；**信息序**定义为 $\mathrm{InformationLe}(u, v) \iff (u.1 = \mathrm{true} \implies v.1 = \mathrm{true}) \land (u.2 = \mathrm{true} \implies v.2 = \mathrm{true})$；**证据一致性**定义为 $\mathrm{EvidenceConsistent}(v) \iff \neg(v.1 = \mathrm{true} \land v.2 = \mathrm{true})$。
3. **原状态空间上的宣告受限可达关系**：给定多主体可达关系 $\mathrm{access} : \mathrm{Agent} \to X \to X \to \mathrm{Prop}$ 与被宣告谓词 $P : X \to \mathrm{Prop}$，原状态载体 $X$ 上的**宣告受限一步可达**定义为：

   $$\mathrm{originalAnnouncementStep}(\mathrm{access}, P)(x, y) :=\; P(x) \land P(y) \land \exists a : \mathrm{Agent},\, \mathrm{access}(a, x, y).$$

4. **多主体联合读出与有界讨论协议**：给定主体族 $i \in I$ 的各自初始证据读出 $q_i : X \to B_i$，其**初始联合读出**为 $J(x) := \lambda i.\, q_i(x)$。若一族讨论消息 $m_k : X \to M_k$（$k \in K$）中的每一条消息皆可经由初始联合读出 $J$ 因子分解（$\forall k \in K,\, \mathrm{Refines}(m_k, J)$），则并入全部讨论消息记录后的扩充读出记为 $J_{\mathrm{discussed}}(x) := \big(J(x),\, \lambda k.\, m_k(x)\big)$。
:::

## 二、 认知结论变化三分定理、描述性宣告交换律与演化拉回恒等式

我们的第一组定理刻画了认知结论变化的归因三分律、无冲突描述性宣告的顺序无关性，以及动态状态演化下未来证据的逆像拉回恒等式。

::: {.theorem #thm-wp-ch02-s02-trichotomy-commutation-and-pullback title="认知变化归因三分律、描述性宣告交换律与演化证据拉回恒等式" lean="D5/S3/ConceptDynamics/Epistemic/EpistemicChangeTrichotomy.changed_conclusion_exposes_epistemic_component D5/S3/ConceptDynamics/Epistemic/DescriptiveAnnouncementCommutation.descriptive_announcement_commutation D5/S3/ConceptDynamics/Revision/EvolutionEvidencePullbackIdentity.evolution_evidence_pullback_identity"}
在状态—证据与信念修正框架下，以下三条基本定律成立：

1. **认知结论变化的三分归因定理**（`changed_conclusion_exposes_epistemic_component`）：在保持客观世界不变（$x_L = x_R$）且结论合成规则 $\mathrm{conclude}$ 固定的前提下，若两次认知评估产生了不同的结论 $\mathrm{conclude}(\mathrm{Adm}_L, e_L, \mathrm{infer}_L, x_L) \neq \mathrm{conclude}(\mathrm{Adm}_R, e_R, \mathrm{infer}_R, x_R)$，则必有以下至少一项发生实质改变：
   - 容许世界域发生改变：$\mathrm{Adm}_L \neq \mathrm{Adm}_R$（如施行了 AGM 信念收缩或扩张）；
   - 证据读出核发生改变：$e_L \neq e_R$（如获得了新的实验或观察通道）；
   - 推理映射发生改变：$\mathrm{infer}_L \neq \mathrm{infer}_R$（如更换了归纳或决策阈值）。
2. **描述性公共宣告的顺序交换律**（`descriptive_announcement_commutation`）：对任意状态空间上的两个外延固定描述性命题 $P, Q \subseteq X$，相应的描述性条件更新算子在复合下严格可交换：

   $$\mathrm{descriptiveCondition}_P \circ \mathrm{descriptiveCondition}_Q \;=\; \mathrm{descriptiveCondition}_Q \circ \mathrm{descriptiveCondition}_P.$$

3. **状态演化与未来证据拉回的严格恒等式**（`evolution_evidence_pullback_identity`）：对任意确定性状态演化映射 $f : X \to Y$、当前容许信念集 $A \subseteq X$ 与未来状态空间上的证据集 $E_{\mathrm{fut}} \subseteq Y$，将演化后的前推信念集 $f(A)$ 用未来证据 $E_{\mathrm{fut}}$ 进行事后条件化过滤，严格等于先用拉回证据集 $f^{-1}(E_{\mathrm{fut}}) := \{x \in X \mid f(x) \in E_{\mathrm{fut}}\}$ 在当前状态空间过滤 $A$ 再施行前推演化：

   $$f\big(A \cap f^{-1}(E_{\mathrm{fut}})\big) \;=\; f(A) \cap E_{\mathrm{fut}}.$$

:::

::: {.proof}
第 1 项采用逆否反证：若 $\mathrm{Adm}_L = \mathrm{Adm}_R$、$e_L = e_R$、$\mathrm{infer}_L = \mathrm{infer}_R$ 且 $x_L = x_R$ 同时成立，则由函数全等替换立得两次结论相等，与结论改变的假设矛盾，通过经典析取重排即得三分结论。第 2 项对任意容许集 $A \subseteq X$ 展开复合算子，利用集合交运算的结合律与交换律得 $(A \cap Q) \cap P = A \cap (Q \cap P) = A \cap (P \cap Q) = (A \cap P) \cap Q$。第 3 项对任意未来状态 $y \in Y$ 作集合外延等价推导：$y \in f(A \cap f^{-1}(E_{\mathrm{fut}})) \iff \exists x \in X,\, (x \in A \land f(x) \in E_{\mathrm{fut}} \land f(x) = y) \iff (\exists x \in A,\, f(x) = y) \land y \in E_{\mathrm{fut}} \iff y \in f(A) \cap E_{\mathrm{fut}}$。完整证明由 Lean 4 内核检验。
:::

将定理 [@thm-wp-ch02-s02-trichotomy-commutation-and-pullback]（第 (2)–(3) 款）与第二章主定理 [@thm-wphil-ch02-bounded-knowledge-announcement-and-revision]（第 (6)–(7) 款）并置对照，立即看清了动态信念修正的两大结构根源：其一，纯交集式的描述性更新之所以可交换（`descriptive_announcement_commutation`），恰恰因为它从未触发 $A \cap P = \emptyset$ 时的 AGM 冲突收缩/重置；一旦发生冲突重置，容许域 $\mathrm{Adm}$ 被迫按第 (1) 款先行重构，顺序敏感性随之产生。其二，演化与条件化的表面非交换（$F(A \cap P) \neq F(A) \cap P$）源于混同了不同时刻的证据坐标；一旦按第 (3) 款将未来证据沿动力学轨迹精确拉回为 $f^{-1}(E_{\mathrm{fut}})$，动态预测与证据条件化的交换性便在拉回意义下完美恢复。

## 三、 双边冲突证据聚合、正支持非爆炸律与联合盲区持久性定理

当主体尚未完成 AGM 信念收缩、而多个信息源已同时送来正负冲突证据时，如何防止认知系统瞬间崩溃？而在多主体群体通过公共宣告交换各自观察时，内部讨论的信息上限又在哪里？下面的两组定理给出了严格解答。

::: {.theorem #thm-wp-ch02-s02-conflicting-evidence-and-nonexplosion title="双边冲突证据聚合跃迁与正支持非爆炸定理" lean="D5/S3/ConceptDynamics/Evidence/ConflictingEvidenceAggregation.negative_evidence_moves_true_only_to_both D5/S3/ConceptDynamics/Evidence/PositiveSupportNonexplosion.positive_support_nonexplosion"}
在双边布尔证据支持格 $\mathrm{EvidenceValue} = \mathrm{Bool} \times \mathrm{Bool}$ 上，以下两条次协调证据定律成立：

1. **反面证据驱动纯正支持向过决定冲突态的单调跃迁**（`negative_evidence_moves_true_only_to_both`）：设初始证据处于一致的纯正支持态 $\mathrm{trueOnly} = (\mathrm{true}, \mathrm{false})$，新增证据源 $s \in \mathrm{EvidenceValue}$ 携带反面支持（$s.2 = \mathrm{true}$）。则聚合后的证据态 $v_{\mathrm{agg}} := \mathrm{aggregateEvidence}(\mathrm{trueOnly}, s)$ 满足：
   - 精确落入正负双支持冲突态：$v_{\mathrm{agg}} = \mathrm{bothSupported} = (\mathrm{true}, \mathrm{true})$；
   - 在信息序上严格扩展两个输入源：$\mathrm{InformationLe}(\mathrm{trueOnly}, v_{\mathrm{agg}}) \land \mathrm{InformationLe}(s, v_{\mathrm{agg}}) \land \mathrm{trueOnly} \neq v_{\mathrm{agg}}$；
   - 从证据一致态跨越到证据不一致态：$\mathrm{EvidenceConsistent}(\mathrm{trueOnly}) \land \neg \mathrm{EvidenceConsistent}(v_{\mathrm{agg}})$。
2. **双边正支持蕴涵的非爆炸定理（反邓斯·司各脱律）**（`positive_support_nonexplosion`）：对任意三个互异的公式标签 $\varphi, \neg\varphi, \psi \in \mathrm{Formula}$（其中否定赋值满足正负支持坐标互换 $V(\neg\varphi) = \mathrm{swap}(V(\varphi))$），存在合法的双边证据赋值 $V : \mathrm{Formula} \to \mathrm{EvidenceValue}$，使得 $\varphi$ 与 $\neg\varphi$ 同时获得正面证据支持（$V(\varphi).1 = \mathrm{true}$ 且 $V(\neg\varphi).1 = \mathrm{true}$），但无关结论 $\psi$ 保持零支持 $V(\psi) = (\mathrm{false}, \mathrm{false})$（$V(\psi).1 = \mathrm{false}$）。因此，局部证据冲突绝不导出全局正支持爆炸：

   $$\varphi,\, \neg\varphi \;\not\models_+\; \psi.$$

:::

::: {.proof}
第 1 项由 $\mathrm{trueOnly} = (\mathrm{true}, \mathrm{false})$ 与 $s.2 = \mathrm{true}$ 直接按布尔析取计算聚合第一分量 $\mathrm{true} \lor s.1 = \mathrm{true}$、第二分量 $\mathrm{false} \lor \mathrm{true} = \mathrm{true}$，故 $v_{\mathrm{agg}} = (\mathrm{true}, \mathrm{true}) = \mathrm{bothSupported}$；信息序 $\mathrm{InformationLe}$、不等性 $(\mathrm{true}, \mathrm{false}) \neq (\mathrm{true}, \mathrm{true})$ 以及一致性翻转均由二元布尔分量核验直接得出。第 2 项显式构造分段双边赋值 $V$：令 $V(\varphi) := \mathrm{bothSupported} = (\mathrm{true}, \mathrm{true})$，对一切异于 $\varphi$ 的公式（包括 $\neg\varphi$ 与 $\psi$）按情况赋值，使 $V(\neg\varphi) := \mathrm{swap}(V(\varphi)) = (\mathrm{true}, \mathrm{true})$，而对异于 $\varphi, \neg\varphi$ 的其余公式（含 $\psi$）赋以 $\mathrm{neither} = (\mathrm{false}, \mathrm{false})$。利用三个公式标签两两相异的假设，核验 $V(\varphi).1 = \mathrm{true}$、$V(\neg\varphi).1 = \mathrm{true}$ 且 $V(\psi).1 = \mathrm{false}$，从而否证了“凡正支持 $\varphi$ 与 $\neg\varphi$ 的赋值必正支持 $\psi$”的爆炸蕴涵式。完整证明由 Lean 4 内核检验。
:::

接下来，我们在多主体交互层面上证明原状态空间上的公共宣告共同知识可达性，以及有界讨论无法消除群体联合盲区的不可能性定理。

::: {.theorem #thm-wp-ch02-s02-announcement-reachability-and-blind-spot title="原状态公共宣告共同知识可达与有界讨论联合盲区持久性定理" lean="D5/S3/ConceptDynamics/PublicAnnouncement/OriginalStateAnnouncementReachability.true_public_announcement_is_common_knowledge_on_original_states D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot"}
在多主体认知可达与群体讨论框架下，以下两项定理成立：

1. **原状态空间上的真实公共宣告共同知识定理**（`true_public_announcement_is_common_knowledge_on_original_states`）：设被宣告谓词 $P : X \to \mathrm{Prop}$ 在现实锚点 $x_0 \in X$ 处为真（$P(x_0)$）。则对于原状态载体 $X$ 中的任意状态 $y \in X$，只要 $y$ 可从 $x_0$ 沿着宣告受限一步可达关系 $\mathrm{originalAnnouncementStep}(\mathrm{access}, P)$ 的有限步自反传递闭包路径到达，终点 $y$ 就必然满足 $P(y)$：

   $$P(x_0) \;\land\; \mathrm{Relation.ReflTransGen}\big(\mathrm{originalAnnouncementStep}(\mathrm{access}, P)\big)(x_0, y) \implies P(y).$$

2. **有界讨论无法消除群体联合盲区定理**（`bounded_discussion_cannot_remove_joint_blind_spot`）：设目标概念 $T : X \to Y$ 无法经由群体初始联合证据读出 $J(x) = \lambda i.\, q_i(x)$ 因子分解（即群体对 $T$ 存在初始联合盲区：$\neg \mathrm{Refines}(T, J)$）。若群体在讨论过程中交换的每一条消息 $m_k : X \to M_k$（$k \in K$）都只能基于群体已有的初始联合读出生成（$\forall k \in K,\, \mathrm{Refines}(m_k, J)$），则即使将全部讨论消息并入联合读出得到 $J_{\mathrm{discussed}}$，目标 $T$ 依然无法被因子分解（联合盲区严格持久）：

   $$\neg \mathrm{Refines}(T, J) \;\land\; \big(\forall k \in K,\, \mathrm{Refines}(m_k, J)\big) \implies \neg \mathrm{Refines}\big(T, J_{\mathrm{discussed}}\big).$$

:::

::: {.proof}
第 1 项对自反传递闭包路径 $\mathrm{ReflTransGen}$ 作结构归纳：零步自反情形 $y = x_0$ 直接由锚点假设 $P(x_0)$ 给出；归纳步设路径最后一步为 $\mathrm{originalAnnouncementStep}(\mathrm{access}, P)(z, y)$，按该步定义直接提取第二个合取项 $P(y)$。第 2 项利用概念并算子（`conceptJoin`）的普遍分解性质：由于每一条讨论消息 $m_k$ 皆满足 $\mathrm{Refines}(m_k, J)$（即 $m_k = h_k \circ J$），扩充读出 $J_{\mathrm{discussed}}(x) = (J(x), \lambda k.\, h_k(J(x)))$ 本身完全可经由初始联合读出 $J$ 因子分解（$\mathrm{Refines}(J_{\mathrm{discussed}}, J)$）。若 $\mathrm{Refines}(T, J_{\mathrm{discussed}})$ 成立，则由第一章 [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts]（第 (4) 款）的提炼传递律 `refinement_transitive` 立即导出 $\mathrm{Refines}(T, J)$，与初始联合盲区假设 $\neg \mathrm{Refines}(T, J)$ 矛盾。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch02-s02-announcement-reachability-and-blind-spot]（第 (2) 款）揭示了公共宣告与群体慎思（deliberation）的一条铁律：公共宣告之所以能消除个体无知（例如在“泥孩谜题”中让每个孩子通过他人发言推知自身状态），前提是**目标信息已经分散蕴含在群体的初始联合证据读出 $J = (q_1, \dots, q_n)$ 之中**（即 $\mathrm{Refines}(T, J)$ 已成立，只是尚未为单个个体 $q_i$ 所知）；一旦某个命题连群体的联合证据核 $J$ 都无法区分（$\neg \mathrm{Refines}(T, J)$），那么无论群体进行多少轮理性的苏格拉底式对话或高阶公共宣告，只要没有引入新的外部实验读出，该联合盲区就永远不可能通过内部讨论消除。

联合盲区限制的是讨论能**增加**什么。当信念带有概率权重时，还有两条反方向的约束：更新不能让信念在期望上偏离先验，而共享先验的主体一旦把各自的后验变成共同知识，就不能继续“同意彼此有分歧”。

::: {.theorem #thm-wp-ch02-s02-bayes-plausibility-and-aumann-agreement title="后验平均恢复先验与共同先验下共同知识后验一致定理" lean="D5/S3/ConceptDynamics/ObservationOrder/BayesPlausibility.bayes_plausibility D5/S3/ConceptDynamics/ObservationOrder/CommonPriorPosteriorAgreement.common_knowledge_posteriors_agree"}
设世界集 $W$ 与信号集 $S$ 均为有限类型。以下两项成立：

1. **贝叶斯可行性**（`bayes_plausibility`）：设 $\pi$ 为 $W$ 上的先验分布，$\kappa$ 把每个世界 $w$ 映为 $S$ 上的信号分布 $\kappa(w)$。令联合质量 $J(s, w) := \pi(w)\,\kappa(w)(s)$，信号权重 $m(s) := \sum_{w \in W} J(s, w)$，后验 $\mathrm{post}(s, w) := J(s, w) / m(s)$（按实数除法约定，$m(s) = 0$ 时取 $0$）。则对每个 $w \in W$：

   $$\sum_{s \in S} m(s)\, \mathrm{post}(s, w) = \pi(w).$$

2. **奥曼一致定理**（`common_knowledge_posteriors_agree`）：设 $W$ 上的共同先验 $p : W \to \mathbb{R}$ 处处为正且 $\sum_{w \in W} p(w) = 1$，$E \subseteq W$ 为事件，$C \subseteq W$ 为非空的共同知识胞，$\mathcal{P}_1, \mathcal{P}_2$ 为 $C$ 的两个有限划分（两位主体的信息胞）。对胞 $c$ 记 $\mathrm{post}(E \mid c) := p(E \cap c) / p(c)$。若存在实数 $q_1, q_2$，使 $\mathcal{P}_1$ 的每个胞上 $\mathrm{post}(E \mid c) = q_1$，$\mathcal{P}_2$ 的每个胞上 $\mathrm{post}(E \mid c) = q_2$，则 $q_1 = q_2$。
:::

::: {.proof}
第 1 项对固定的 $w$ 逐个信号核算：若 $m(s) > 0$，则 $m(s)\,\mathrm{post}(s, w) = J(s, w)$；若 $m(s) = 0$，则作为非负项之和中的一项，$J(s, w) = 0$。于是左边等于 $\sum_{s} \pi(w)\,\kappa(w)(s) = \pi(w)$。第 2 项在 $\mathcal{P}_1$ 的每个胞上有 $p(E \cap c) = q_1\, p(c)$，对全部胞求和得 $p(E \cap C) = q_1\, p(C)$；同理 $p(E \cap C) = q_2\, p(C)$。$C$ 非空且先验处处为正，故 $p(C) > 0$，从而 $q_1 = q_2$。完整证明由 Lean 内核检查。
:::

第 2 项是奥曼（Robert Aumann, 1976）“不能同意分歧”（agreeing to disagree）的有限版本。它为当代知识论的同侪分歧（peer disagreement）争论给出了一份前提清单：若两位理性主体的分歧持续存在，那么或者先验并不共同，或者后验并未成为共同知识，或者至少一方没有按条件化更新。第 1 项则说明，在执行任何实验之前，主体对后验的期望恰好等于先验：主体可以期待自己学到东西，却不能期待自己朝预定方向改变看法。它与联合盲区定理一起，从两侧限定了交流能改变什么。

## 四、 具体算例：贝尔纳普四值证据表与四状态群体联合盲区验算

我们通过两个有限模型，对手工计算双边四值证据聚合、演化证据拉回以及双主体联合盲区在讨论下的不变性。

::: {.example #ex-wp-ch02-s02-belnap-four-value-contraction-and-blind-spot title="双边四值冲突证据非爆炸表、演化拉回与四状态群体讨论盲区"}
**算例一：三命题上的贝尔纳普双边四值证据聚合与非爆炸验算（对应 [@thm-wp-ch02-s02-conflicting-evidence-and-nonexplosion]）。**
考虑三个互异命题：$\varphi$（“证人甲报告嫌犯在场”）、$\neg\varphi$（“证人乙报告嫌犯不在场”）以及完全无关的命题 $\psi$（“明天将发生日食”）。

1. **初始阶段（单一正证据源）**：仅收到证人甲的报告时，赋值 $V_0$ 为 $V_0(\varphi) = \mathrm{trueOnly} = (\mathrm{T}, \mathrm{F})$，$V_0(\neg\varphi) = \mathrm{swap}(\mathrm{T}, \mathrm{F}) = (\mathrm{F}, \mathrm{T})$，$V_0(\psi) = \mathrm{neither} = (\mathrm{F}, \mathrm{F})$。此时 $\mathrm{EvidenceConsistent}(V_0(\varphi)) = \mathrm{True}$。
2. **聚合阶段（并入反面冲突证据源 $s = (\mathrm{F}, \mathrm{T})$）**：收到证人乙对 $\varphi$ 的反面证词 $s = (\mathrm{F}, \mathrm{T})$ 后，按坐标析取聚合得到新赋值 $V_1$：

| 公式标签 | 初始证据 $V_0$ | 新增对 $\varphi$ 的证据 $s$ | 聚合后证据 $V_1 = V_0 \sqcup s$ | 正支持标志 $V_1(\cdot).1$ | 证据一致性 $\mathrm{EvidenceConsistent}$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\varphi$ | $(\mathrm{T}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{T})$ | $(\mathrm{T} \lor \mathrm{F},\, \mathrm{F} \lor \mathrm{T}) = (\mathrm{T}, \mathrm{T})$ | **$\mathrm{T}$** | **$\mathrm{False}$**（触发冲突警报） |
| $\neg\varphi$ | $(\mathrm{F}, \mathrm{T})$ | $\mathrm{swap}(s) = (\mathrm{T}, \mathrm{F})$ | $\mathrm{swap}(\mathrm{T}, \mathrm{T}) = (\mathrm{T}, \mathrm{T})$ | **$\mathrm{T}$** | **$\mathrm{False}$**（触发冲突警报） |
| $\psi$（无关结论） | $(\mathrm{F}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{F})$ | $(\mathrm{F}, \mathrm{F})$ | **$\mathrm{F}$**（绝不爆炸） | **$\mathrm{True}$** |

表格清楚显示：在触发 AGM 收缩以决断采信甲还是乙之前，四值双边核将冲突局部隔离在 $\{\varphi, \neg\varphi\}$ 的 $(\mathrm{T}, \mathrm{T})$ 槽位内，而无关命题 $\psi$ 的正支持标志严格保持为 $\mathrm{F}$。

**算例二：四状态空间上的演化拉回与双主体讨论盲区（对应 `evolution_evidence_pullback_identity` 与 `bounded_discussion_cannot_remove_joint_blind_spot`）。**
设状态空间为二元比特对 $X = \{0, 1\} \times \{0, 1\} = \{(0,0), (0,1), (1,0), (1,1)\}$：

1. **演化与未来证据拉回**：定义确定性演化 $f : X \to X$ 为翻转第一比特而抹平第二比特：$f(x_1, x_2) := (1 - x_1,\, 0)$。取当前容许集 $A = \{(0,0), (0,1), (1,0)\}$，未来证据集 $E_{\mathrm{fut}} = \{(1,0)\}$：
   - **先演化后过滤**：$f(A) = \{f(0,0), f(0,1), f(1,0)\} = \{(1,0), (0,0)\}$，与 $E_{\mathrm{fut}}$ 取交得 $f(A) \cap E_{\mathrm{fut}} = \{(1,0)\}$；
   - **先拉回过滤后演化**：逆像拉回为 $f^{-1}(E_{\mathrm{fut}}) = \{(x_1, x_2) \mid (1 - x_1, 0) = (1,0)\} = \{(0,0), (0,1)\}$，先过滤得 $A \cap f^{-1}(E_{\mathrm{fut}}) = \{(0,0), (0,1)\}$，再施行前推演化得 $f(\{(0,0), (0,1)\}) = \{(1,0)\}$。两端结果精确相等。
2. **双主体联合盲区在讨论下的持久性**：设主体 $1$ 和主体 $2$ 的观察通道都只能看到第一比特，而对第二比特完全失明：$q_1(x_1, x_2) = x_1$，$q_2(x_1, x_2) = x_1$。于是群体的初始联合读出为 $J(x_1, x_2) = (x_1, x_1)$，其等价核将 $(0,0)$ 与 $(0,1)$ 粘合在同一条联合纤维 $J^{-1}(0,0) = \{(0,0), (0,1)\}$ 中。
   - 取目标问题为第二比特 $T(x_1, x_2) := x_2$。由于 $T(0,0) = 0 \neq 1 = T(0,1)$，而 $J(0,0) = (0,0) = J(0,1)$，显然 $\neg \mathrm{Refines}(T, J)$。
   - 现在允许两主体进行任意多轮公共讨论：无论每轮消息 $m_k = h_k \circ J$ 如何编码各自的一阶或高阶信念，在 $(0,0)$ 与 $(0,1)$ 处必有 $m_k(0,0) = h_k(J(0,0)) = h_k(J(0,1)) = m_k(0,1)$。因此讨论后的总读出依然满足 $J_{\mathrm{discussed}}(0,0) = J_{\mathrm{discussed}}(0,1)$，第二比特 $T$ 永远无法从内部讨论中浮现。

**算例三：描述性公共宣告交换律与原状态宣告可达图验算（对应 `descriptive_announcement_commutation` 与 `true_public_announcement_is_common_knowledge_on_original_states`）。**
仍在四状态集 $X = \{(0,0), (0,1), (1,0), (1,1)\}$ 上，取初始容许域 $A = X$，被宣告的两个描述性事实为 $P = \{(0,0), (0,1), (1,0)\}$（“至多一个比特为 $1$”）与 $Q = \{(0,0), (1,0), (1,1)\}$（“若第一比特为 $0$ 则第二比特也为 $0$”）：

1. **顺序无关交换性**：先宣告 $P$ 再宣告 $Q$ 得到 $(A \cap P) \cap Q = \{(0,0), (0,1), (1,0)\} \cap \{(0,0), (1,0), (1,1)\} = \{(0,0), (1,0)\}$；先宣告 $Q$ 再宣告 $P$ 得到 $(A \cap Q) \cap P = \{(0,0), (1,0)\}$，两者严格相等。
2. **原状态共同知识可达路径**：在宣告 $P \cap Q = \{(0,0), (1,0)\}$ 后，任何从现实锚点 $x_0 = (0,0)$ 出发、沿着 $\mathrm{originalAnnouncementStep}$ 保留下来的可达边只能在 $(0,0)$ 与 $(1,0)$ 之间游走，所有原本通往 $(0,1)$ 或 $(1,1)$ 的跨界可达边均被宣告条件切断，故任意有限步可达终点皆满足 $P \cap Q$。
:::

## 五、 哲学史与认识论文献坐标评注

::: {.remark #rem-wp-ch02-s02-agm-levi-harper-belnap-and-bms-del title="AGM 信念收缩、贝尔纳普四值认识论与 BMS 动态动作模型"}
本节的九条形式化定理将信念修正理论、次协调证据逻辑与动态认知逻辑（DEL）连接为一个有机的整体：

1. **AGM 理论（1985）、列维恒等式与哈珀恒等式（Harper Identity）**：在 AGM 框架中，列维恒等式 $K * \varphi = (K \div \neg\varphi) + \varphi$ 将信念修正分解为“先收缩旧否定、再扩张新证据”，而哈珀恒等式 $K \div \varphi = K \cap (K * \neg\varphi)$ 则反过来用修正定义收缩。定理 `changed_conclusion_exposes_epistemic_component` 与 `descriptive_announcement_commutation` 指出了这一分解的几何实质：纯扩张（描述性交集更新）在固定容许域内满足交换律，但当交集为空时，主体必须先修改容许域谓词 $\mathrm{Adm}$（施行模型论收缩，重新放回被排除的可能世界），然后才能吸纳新证据。
2. **贝尔纳普（Nuel Belnap, 1977）《计算机应当如何思考》与次协调证据缓冲层**：经典 AGM 理论假设信念库 $K$ 在每一步都处于经典演绎闭包 $\mathrm{Cn}(K)$ 下，因而一旦在收缩完成前混入矛盾就会立即崩溃。贝尔纳普提出的四值逻辑（$\mathbf{FDE}$ / Belnap–Dunn 四值格）正是定理 `negative_evidence_moves_true_only_to_both` 与 `positive_support_nonexplosion` 所刻画的**前收缩证据缓冲层**：当反面证据把某个命题推入过决定冲突态 $\mathrm{bothSupported} = (\mathrm{T}, \mathrm{T})$ 时，`positive_support_nonexplosion` 保证了冲突被严格限制在该命题局部，为主体随后调用 AGM 收缩算子清理冲突赢得了安全的计算窗口。
3. **普拉萨（1989）、巴尔塔格—莫斯—索莱茨基（BMS, 1998）与群体讨论的认识论边界**：从普拉萨的公共宣告逻辑（`true_public_announcement_is_common_knowledge_on_original_states`）到 BMS 的动作模型逻辑（Action Model Logic），动态认知逻辑展示了公开交流如何把群体的**分布式知识**（distributed knowledge，即由联合读出 $J$ 决定的命题）转化为**共同知识**（common knowledge）。定理 `bounded_discussion_cannot_remove_joint_blind_spot` 则从反面划定了所有纯粹交流动作的硬上界：**公共宣告与群体讨论最多只能把已存在于联合证据核 $\ker(J)$ 中的分布式区分提升为公共知识，而绝不可能创造出跨越 $\ker(J)$ 的新经验区分**。打破联合盲区的唯一途径，是走出纯语言讨论、引入像第五章所述的那样能够切分当前联合纤维的新实验协议。在概率层面，`common_knowledge_posteriors_agree` 补上了奥曼的另一半结论：共同知识一旦覆盖到后验本身，共享先验的主体便不能保持不同的后验；`bayes_plausibility` 则说明，在条件化更新下，任何一方都无法事先设计出在期望上把信念推向预定方向的实验，因为后验的期望恒等于先验。
:::
