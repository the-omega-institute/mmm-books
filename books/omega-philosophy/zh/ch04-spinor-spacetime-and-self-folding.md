# 第四章 第一人称、感受质与他心问题：现象附随性、公共因果判据与读出粗化

在前三章中，我们从参照系与四角色核的概念切分（[第一章](ch01-origin-free-comparison.md)）出发，历经《老子》道名边界与《庄子·齐物论》的相对否定视域（[第二章](ch02-relations-as-entities.md)），并在[第三章](ch03-substrate-free-self-reference.md)中阐明了自指逃逸与辩证最小修复的形式机制。然而，一旦概念切分与自指反思落实到有血有肉的认知主体身上，心灵哲学与东西方比较哲学中最尖锐的难题便迎面而来：**第一人称的主观体验（感受质，Qualia）与第三人称的公共可观测记录之间，究竟具有怎样的形式关系？**

无论是托马斯·内格尔（Thomas Nagel）在《成为一只蝙蝠是什么感觉？》（1974）中追问的第一人称主观视角、弗兰克·杰克逊（Frank Jackson）的“黑白玛丽”知识论证、大卫·查尔默斯（David Chalmers）的“哲学僵尸”（Philosophical Zombies）与约翰·洛克（John Locke）的“颠倒光谱”（Inverted Spectrum），还是《庄子·秋水》篇中庄子与惠子在濠梁之上围绕“子非鱼，安知鱼之乐”展开的千古之辩，争论的焦点都汇聚于同一组结构张力：如果内部现象读出严格精细于外部公共读出，两个公共表现毫无二致的主体能否拥有截然不同的内在体验？反过来，只要内在体验对公共行为与真诚报告具有真实的因果效力，纯粹的“现象僵尸”与“隐秘颠倒光谱”又在何种边界下被逻辑排除？

本章将运用形式概念动力学中的**现象附随性（Phenomenal Supervenience）**、**公共因果活跃性判据（Public Causal Activity Criterion）**、**读出粗化知识空间单调缩减律（Readout Coarsening Knowledge Shrinkage）**以及**有界讨论共同盲区持久性定理（Joint Blind-Spot Persistence）**，为第一人称感受质与他心问题绘制一张严格的形式化地图。

---

## 4.1 濠梁之辩与蝙蝠之问：内省读出、公共读出与现象附随性

让我们把《庄子·秋水》中的濠梁之辩与现代心灵哲学的核心概念并置在同一座形式舞台上。庄子与惠子游于濠梁之上，庄子见鲦鱼出游从容，曰：“是鱼之乐也。”惠子立刻从认知准入与读出边界发起挑战：“子非鱼，安知鱼之乐？”庄子反诘：“子非我，安知我不知鱼之乐？”惠子则顺势推至普遍怀疑论：“我非子，固不知子矣；子固非鱼也，子之不知鱼之乐，全矣！”

如果我们用[第一章](ch01-origin-free-comparison.md)的概念切分语言来刻画这场争论，状态空间 $X$ 中的每一个完整有机体或认知状态 $x \in X$ 同时承受着两类不同粒度的读出映射：

1. **第三人称公共读出（Public Readout）** $q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$：包括鲦鱼“出游从容”的外部运动轨迹、人类的面部表情、生理指标以及在公共语言通道中发出的话语符号；
2. **第一人称现象读出（Phenomenal Readout）** $q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$：即主体在第一人称内省截面上的主观感受质——鱼的悠游之乐、蝙蝠回声定位的体验，或是看到成熟番茄时的红色视觉感受。

惠子的怀疑论与查尔默斯的“哲学僵尸”论证，在代数结构上共享同一个核心前提：假定存在两个状态 $x, y \in X$，它们在公共读出下完全不可分辨（$q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$，处于同一根公共概念纤维内），但在第一人称现象读出下却彼此分离（$q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$）。反之，心灵哲学中的**现象附随性（Phenomenal Supervenience）**则断言：没有公共差异就没有现象差异——现象读出核包含公共读出核（$\ker(q_{\mathrm{pub}}) \subseteq \ker(q_{\mathrm{phen}})$）：

$$
\begin{aligned}
\operatorname{Supervenes}(q_{\mathrm{phen}}, q_{\mathrm{pub}}) &:\iff \forall x, y \in X,\quad q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \implies q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y), \\
\operatorname{ZombieWitness}(q_{\mathrm{phen}}, q_{\mathrm{pub}}, x, y) &:\iff q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \;\land\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y).
\end{aligned}
$$

::: {#def-phil-ch04-phenomenal-supervenience-and-zombie-witness .definition title="现象附随性、哲学僵尸见证、公共因果活跃性与共同盲区"}
设 $X$ 为认知状态空间，$q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$ 为第三人称公共读出映射，$q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$ 为第一人称现象读出映射。

1. **现象附随性（Phenomenal Supervenience）**：称现象读出附随于公共读出，若对任意 $x, y \in X$，只要 $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$，必有 $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$。
2. **哲学僵尸／颠倒光谱见证（Zombie or Inverted-Spectrum Witness）**：称状态对 $(x, y) \in X \times X$ 为一对相对于 $(q_{\mathrm{pub}}, q_{\mathrm{phen}})$ 的僵尸（或现象分裂）见证，若它们具有完全相同的公共读出 $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$，却具有相异的现象读出 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$。
3. **公共因果活跃性（Public Causal Activity）**：在配备演化或探针干预族 $\{F_\alpha\}_{\alpha \in \mathcal{A}}$ 的动态模型中，称现象差异 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ 是**公共因果活跃的**，若存在某次干预或后继步 $\alpha \in \mathcal{A}$，使得演化后的公共读出发生可观测分岔：$q_{\mathrm{pub}}(F_\alpha(x)) \ne q_{\mathrm{pub}}(F_\alpha(y))$。
4. **真诚公共报告与多主体共同盲区（Truthful Report and Joint Blind Spot）**：称报告映射 $r : X \to R_{\mathrm{pub}}$ 为现象忠实的（真诚报告），若其由单射现象编码诱导使得 $r(x) = r(y) \implies q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$；对多主体读出族 $\{q_i\}_{i \in I}$，若两状态 $x \ne y$ 满足对一切 $i \in I$ 均有 $q_i(x) = q_i(y)$，则称 $(x, y)$ 构成该群体的**共同盲区（Joint Blind Spot）**。
:::

---

## 4.2 附随性排中律、公共因果判据与真诚报告对颠倒光谱的阻断

依靠[@def-phil-ch04-phenomenal-supervenience-and-zombie-witness]，我们首先可以在形式上廓清关于感受质与哲学僵尸的三大基本定律。

第一，**现象附随性与僵尸见证严格互斥**（[`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)）：在任何固定读出模型中，要么现象读出完全由公共读出决定（附随性成立），要么至少存在一对公共读出相同而现象读出不同的僵尸见证，两者必居其一且绝不共存。

§4.4 的濠梁四态把这样一对画了出来：$s_0$ 与 $s_1$ 落在同一根公共纤维里，内在读出却一苦一乐。

::: {.viz src="qualia-fibers" preset="zombie" height="500"}
濠梁四态的第 0 轮。左边每一列是一根公共纤维（静态公共读出 $(\mathtt{false}, \mathtt{false})$ 或 $(\mathtt{true}, \mathtt{true})$），青色是苦，品红是乐；同一列里一青一品红的两个状态由红色虚线相连，就是僵尸见证，盲区共有 4 个有序对。右边账本的第一列是每个状态的静态公共读出，它只分出 2 块。
:::

第二，**公共因果活跃性彻底排除动态等价**（[`public_causal_activity_excludes_dynamic_equivalence`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence)）：这一定理击中了“副现象论”（Epiphenomenalism）与“哲学僵尸”在认识论上的阿喀琉斯之踵。如果一个哲学家既声称“我与我的哲学僵尸在一切过去、现在与未来的物理及语言行为上完全动态等价”，又声称“我之所以谈论意识、撰写关于感受质的论文，是因为我的内在感受质在因果上推动了我的报告”，这两项主张在逻辑上是直接矛盾的！只要内在现象差异在哪怕一个干预或时间步下具有公共因果活跃性，两个状态就不可能保持公共动态等价；反过来，若强行假定僵尸与有意识主体在一切动态演化下都保持公共不可分，那么所谓的“感受质”就必须被剥夺一切通往公共语言与行为的因果链条。

第三，**真诚公共报告阻断隐秘颠倒光谱**（[`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement)）：洛克曾设想，甲看紫罗兰产生的内部颜色感受，或许与乙看万寿菊产生的内部感受相同，只是两人都学会了用同一个公共词“紫罗兰色”来称呼它。形式定理指出：一旦公共报告通道对内部现象结构是真诚且忠实的（不仅包含孤立词汇标签，而且忠实编码了现象之间的结构比较或可验证报告），那么公共报告的一致性必然迫使内在现象读出达成一致。

::: {#thm-phil-ch04-supervenience-zombie-and-inverted-spectrum .theorem lean="D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement" title="现象附随性互斥律、公共因果活跃性判据与真诚报告阻断颠倒光谱定理"}
在概念动力学的现象报告与因果检验模型中，以下三项核心性质成立：

1. **现象附随性与僵尸见证的排中互斥律**（[`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)）：对任意现象报告模型，现象附随性成立当且仅当不存在僵尸见证；也就是说，“现象附随于公共读出”与“存在公共同一而现象相异的僵尸见证”构成严格的逻辑异或（互斥且穷尽）。
2. **公共因果活跃性排除动态等价定理**（[`public_causal_activity_excludes_dynamic_equivalence`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.public_causal_activity_excludes_dynamic_equivalence)）：设状态对 $(x, y)$ 具有某种现象差异。若该现象差异在演化或干预下具有公共因果活跃性（即触发至少一步可观测的公共读出差异），则 $x$ 与 $y$ 绝不可能在公共接口上保持动态等价。
3. **真诚公共报告强制现象一致定理**（[`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement)）：若观察者的公共报告通道满足真诚／忠实报告条件（不同现象态产生可区分的公共报告编码），则任何两个给出相同公共报告的状态 $x, y$ 必然具有完全相同的现象读出 $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$，从而排除在该真诚报告通道下发生颠倒光谱的可能。
:::

::: proof
第 1 项展开现象附随性的全称蕴涵定义 $\forall x, y,\; q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \to q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$：其否定恰为存在量词命题 $\exists x, y,\; q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y) \land q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$，即僵尸见证的存在性，故两者在经典与有限可判定域上严格互斥。

第 2 项由反证法直接导出：公共动态等价要求对一切可容许演化步与干预探针 $\alpha$，两状态的后继公共读出恒相等 $q_{\mathrm{pub}}(F_\alpha(x)) = q_{\mathrm{pub}}(F_\alpha(y))$；而公共因果活跃性则给出了使 $q_{\mathrm{pub}}(F_\alpha(x)) \ne q_{\mathrm{pub}}(F_\alpha(y))$ 的具体干预见证 $\alpha$，直接抵触动态等价。

第 3 项利用真诚报告映射在现象读出像集上的单射性（或左逆可恢复性）：由公共报告相等 $\operatorname{report}(x) = \operatorname{report}(y)$ 及报告由现象读出忠实复合而成的结构，立即消去外部编码层得到 $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$。完整证明由 Lean 内核检查。
:::

---

## 4.3 读出粗化缩减知识空间、有限知识容量与有界讨论的共同盲区

如果真诚报告与公共因果活跃性能在一定条件下桥接内省与公共读出，为什么在现实经验中，我们依然感到第一人称体验（如蝙蝠的回声定位感、庄子所说的鱼之乐，或禅宗“如人饮水，冷暖自知”）难以被言辞彻底穷尽？

原因不在于感受质是某种违反自然律的幽灵实体，而在于**从高维内部状态到有限公共符号的读出是一次不可逆的“读出粗化”（Readout Coarsening），且任何受限于既有粗化读出的多主体有界讨论都无法凭空消除群体的共同盲区**。

具体而言，设细粒度读出为 $q_{\mathrm{fine}} : X \to Y_{\mathrm{fine}}$（如有机体完整的神经—感官内省状态），粗粒度读出为 $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}} : X \to Y_{\mathrm{coarse}}$（如有限词汇表上的语言描述）。观察者通过读出映射 $q$ 能够获得的线性知识泛函空间为 $\mathcal{K}(q) = \{f \circ q \mid f : Y \to \mathbb{K}\}$。定理 [`readout_coarsening_shrinks_knowledge`](lean:D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge) 与 [`finite_knowledge_capacity`](lean:D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity) 证明：

$$
q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}} \implies \mathcal{K}(q_{\mathrm{coarse}}) \subseteq \mathcal{K}(q_{\mathrm{fine}}), \qquad \dim \mathcal{K}(q) \le \dim Y.
$$

每一次粗化都单调缩减可通达的知识空间，而被有限通道截断的读出永远只能承载有限维的知识容量！更进一步，当庄子与惠子（或任意有限个观察者）仅凭各自现有的粗化读出展开辩论时，定理 [`bounded_discussion_cannot_remove_joint_blind_spot`](lean:D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot) 给出了一个极为深刻的认识论定论：**只要两个状态 $(x, y)$ 落在所有参与者的初始共同盲区之内，那么无论他们进行多少轮有界的概念讨论与信息交换，这一共同盲区都原封不动地持续存在。** 单纯的言语往返只能求取既有读出的交集与公共不动点，唯有引入切入盲区纤维的新探针或新实践干预（正如庄子提醒惠子回到“请循其本”的濠梁共在境遇与交互观察），才能真正扩展知识空间。

在濠梁四态上让庄子与惠子只凭公共读出交谈，就能逐轮看到这一结论。

::: {.viz src="qualia-fibers" preset="talk" height="500"}
庄子与惠子只看公共读出，轮流说话六轮。右边账本的每一行是一个状态的公共记录：每句话都只取决于此前的记录，所以 $s_0$ 与 $s_1$、$s_2$ 与 $s_3$ 的两行逐字相同（右侧红色括号）。六轮之后盲区仍是 4 个有序对，联合读出仍只分出 2 块。
:::

| 心灵与比较哲学议题 | 形式化模型中的对应结构 | 核心定理裁决 | 哲学意蕴 |
| :--- | :--- | :--- | :--- |
| **哲学僵尸（Chalmers）** | $q_{\mathrm{pub}}(x)=q_{\mathrm{pub}}(y)$ 但 $q_{\mathrm{phen}}(x)\ne q_{\mathrm{phen}}(y)$ | `supervenience_xor_zombie_witness` | 附随性与僵尸见证严格二选一；不可兼得 |
| **副现象论与他心判据** | 现象差异能否触发后继公共转移差异 | `public_causal_activity_excludes_dynamic_equivalence` | 只要感受质对行为有因果效力，僵尸就不可能保持动态等价 |
| **颠倒光谱（Locke）** | 相同公共颜色词背后能否藏着相反感受 | `truthful_public_report_forces_phenomenal_agreement` | 忠实编码现象结构的真诚报告直接锁定现象一致性 |
| **言不尽意与蝙蝠之问** | 粗化读出 $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ 与有限通道 | `readout_coarsening_shrinks_knowledge`、`finite_knowledge_capacity` | 语言报告是内省读出的粗化投影，知识容量受通道维数硬约束 |
| **濠梁纯名辩的极限** | 仅依赖既有粗读出的多轮有界讨论 | `bounded_discussion_cannot_remove_joint_blind_spot` | 不引入新探针或新交互，有界言辞辩论无法消除共同盲区 |

::: {#thm-phil-ch04-readout-coarsening-and-joint-blind-spot .theorem lean="D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot" title="读出粗化知识空间单调缩减、有限知识容量与有界讨论共同盲区持久性定理"}
在观察者知识子空间与多主体有界讨论动力学中，关于读出分辨率与主体间交流边界的以下三项定理成立：

1. **读出粗化单调缩减知识空间定理**（[`readout_coarsening_shrinks_knowledge`](lean:D5/S3/ObserverMemory/Knowledge/ReadoutCoarseningKnowledge.readout_coarsening_shrinks_knowledge)）：若粗粒度读出映射经由细粒度读出映射分解（即存在粗化映射使得 $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$），则观察者通过 $q_{\mathrm{coarse}}$ 可获得的知识子空间单调包含于通过 $q_{\mathrm{fine}}$ 可获得的知识子空间：$\mathcal{K}(q_{\mathrm{coarse}}) \le \mathcal{K}(q_{\mathrm{fine}})$，且其维数满足 $\dim \mathcal{K}(q_{\mathrm{coarse}}) \le \dim \mathcal{K}(q_{\mathrm{fine}})$。
2. **有限读出通道的知识容量上界定理**（[`finite_knowledge_capacity`](lean:D5/S3/ObserverMemory/Knowledge/FiniteCapacity.finite_knowledge_capacity)）：对任意取值于有限维观测空间 $Y$ 的读出映射，其诱导的可通达知识子空间必为有限维，且其知识容量（线性维数）不超过读出值域空间的维数。
3. **有界讨论无法消除共同盲区定理**（[`bounded_discussion_cannot_remove_joint_blind_spot`](lean:D5/S3/ConceptDynamics/Discussion/BoundedDiscussionBlindSpotPersistence.bounded_discussion_cannot_remove_joint_blind_spot)）：在多主体迭代讨论协议中，若每一步消息生成与状态更新均仅依赖于各主体当前可观测的读出，则任意落入全体参与者初始共同盲区的状态对 $(x, y)$，在经过任意有限步 $n \in \mathbb{N}$ 的有界讨论后，依然处于全体参与者的共同盲区之中。
:::

::: proof
第 1 项考察由读出映射拉回形成的知识子空间：任取属于 $\mathcal{K}(q_{\mathrm{coarse}})$ 的知识泛函 $k = f \circ q_{\mathrm{coarse}}$，代入分解式 $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ 即有 $k = (f \circ g) \circ q_{\mathrm{fine}} \in \mathcal{K}(q_{\mathrm{fine}})$，由此立得子空间包含关系 $\mathcal{K}(q_{\mathrm{coarse}}) \le \mathcal{K}(q_{\mathrm{fine}})$ 及有限维数单调不等式。

第 2 项注意到拉回映射 $f \mapsto f \circ q$ 是从有限维观测值域上的泛函空间到状态空间泛函空间的线性映射，其像空间 $\mathcal{K}(q)$ 的维数由线性映射秩—零化度不等式直接受限于定义域（即观测读出空间）的有限维数。

第 3 项对有界讨论的轮数 $n \in \mathbb{N}$ 进行数学归纳：在 $n = 0$ 时，$(x, y)$ 属于初始共同盲区，故所有主体的初始读出在 $x$ 与 $y$ 上均相等；在归纳步 $n \to n+1$ 中，由于第 $n$ 轮双方发出的公共消息与更新算子仅以第 $n$ 轮相等的读出为输入，双方在 $x$ 与 $y$ 下接收到完全相同的消息并更新至完全相同的下一轮读出，故共同盲区对一切 $n \in \mathbb{N}$ 持久保持。完整证明由 Lean 内核检查。
:::

---

## 4.4 濠梁四态算例与东西方他心哲学评注

下面我们通过一个四状态的有限手算模型，直观展示常值报告下的僵尸盲区与因果活跃干预下的现象显影。

::: {#ex-phil-ch04-hao-river-dialogue-and-zombie-table .example title="濠梁四态表：常值公共报告下的僵尸对与因果干预下的现象分离手算审计"}
设有限状态集为 $X = \{s_0, s_1, s_2, s_3\}$，内部现象读出 $q_{\mathrm{phen}} : X \to \{\text{苦}(\mathtt{0}), \text{乐}(\mathtt{1})\}$ 满足 $q_{\mathrm{phen}}(s_0) = q_{\mathrm{phen}}(s_2) = \mathtt{0}$，而 $q_{\mathrm{phen}}(s_1) = q_{\mathrm{phen}}(s_3) = \mathtt{1}$。

1. **情形甲（粗化常值报告与僵尸见证／共同盲区）**：假设初始公共读出只记录静态外观 $q_{\mathrm{pub}}^{(0)} : X \to \{\mathtt{false}, \mathtt{true}\}^2$，使得 $s_0$ 与 $s_1$ 均给出常值公共报告 $(\mathtt{false}, \mathtt{false})$，而 $s_2$ 与 $s_3$ 均给出 $(\mathtt{true}, \mathtt{true})$：
   $$
   q_{\mathrm{pub}}^{(0)}(s_0) = q_{\mathrm{pub}}^{(0)}(s_1) = (\mathtt{false}, \mathtt{false}), \qquad q_{\mathrm{pub}}^{(0)}(s_2) = q_{\mathrm{pub}}^{(0)}(s_3) = (\mathtt{true}, \mathtt{true}).
   $$
   - 此时 $q_{\mathrm{pub}}^{(0)}(s_0) = q_{\mathrm{pub}}^{(0)}(s_1) = (\mathtt{false}, \mathtt{false})$，但 $q_{\mathrm{phen}}(s_0) = \mathtt{0} \ne \mathtt{1} = q_{\mathrm{phen}}(s_1)$。根据[@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum]第 1 项，状态对 $(s_0, s_1)$ 构成一对显式的**僵尸见证**，直接证伪静态外观下的现象附随性。
   - 同时，细粒度联合读出 $q_{\mathrm{fine}} = (q_{\mathrm{pub}}^{(0)}, q_{\mathrm{phen}})$ 在 $X$ 上能区分全部 $4$ 个状态（知识空间维数为 $\dim \mathcal{K}(q_{\mathrm{fine}}) = 4$），而经过投影粗化映射 $g(u, v) = u$ 简化为 $q_{\mathrm{pub}}^{(0)} = g \circ q_{\mathrm{fine}}$ 后只能区分 $2$ 个纤维类（知识空间维数降为 $\dim \mathcal{K}(q_{\mathrm{pub}}^{(0)}) = 2 < 4$），验证了[@thm-phil-ch04-readout-coarsening-and-joint-blind-spot]第 1、2 项。若庄子与惠子仅观测 $q_{\mathrm{pub}}^{(0)}$，则 $(s_0, s_1)$ 落入两人的**共同盲区**，无论进行多少轮纯言语辩论都无法分开 $s_0$ 与 $s_1$（第 3 项）。
2. **情形乙（公共因果活跃干预打破动态等价）**：现在引入一次环境探针干预 $F_{\mathrm{probe}} : X \to X$（如向水中投饵或改变水流边界），在这项干预下，“苦（$\mathtt{0}$）”态保持静止 $F_{\mathrm{probe}}(s_0) = s_0$，而“乐（$\mathtt{1}$）”态因内在趋向而发生跃迁 $F_{\mathrm{probe}}(s_1) = s_3$：
   $$
   q_{\mathrm{pub}}^{(0)}\bigl(F_{\mathrm{probe}}(s_0)\bigr) = q_{\mathrm{pub}}^{(0)}(s_0) = (\mathtt{false}, \mathtt{false}) \;\ne\; (\mathtt{true}, \mathtt{true}) = q_{\mathrm{pub}}^{(0)}(s_3) = q_{\mathrm{pub}}^{(0)}\bigl(F_{\mathrm{probe}}(s_1)\bigr).
   $$
   - 我们将四个状态在静态读出、内在现象与干预后一步公共读出下的完整对照列于下表：

   | 状态 $x \in X$ | 静态公共读出 $q_{\mathrm{pub}}^{(0)}(x)$ | 内在现象读出 $q_{\mathrm{phen}}(x)$ | 探针干预转移 $F_{\mathrm{probe}}(x)$ | 干预后公共读出 $q_{\mathrm{pub}}^{(0)}(F_{\mathrm{probe}}(x))$ | 静态盲区与动态分离诊断 |
   | :---: | :---: | :---: | :---: | :---: | :--- |
   | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | $\mathtt{0}$（苦） | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | 与 $s_1$ 构成静态僵尸对／共同盲区 |
   | $s_1$ | $(\mathtt{false}, \mathtt{false})$ | $\mathtt{1}$（乐） | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | 因果活跃性在一步干预后打破动态等价 |
   | $s_2$ | $(\mathtt{true}, \mathtt{true})$ | $\mathtt{0}$（苦） | $s_0$ | $(\mathtt{false}, \mathtt{false})$ | 干预后退回 $(\mathtt{false}, \mathtt{false})$ |
   | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | $\mathtt{1}$（乐） | $s_3$ | $(\mathtt{true}, \mathtt{true})$ | 干预后维持 $(\mathtt{true}, \mathtt{true})$ |

   - 根据[@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum]第 2 项，内在现象差异 $q_{\mathrm{phen}}(s_0) \ne q_{\mathrm{phen}}(s_1)$ 具备**公共因果活跃性**，瞬间打破了 $s_0$ 与 $s_1$ 的动态等价；而联合一步干预读出 $r(x) = (q_{\mathrm{pub}}^{(0)}(x), q_{\mathrm{pub}}^{(0)}(F_{\mathrm{probe}}(x)))$ 则构成现象忠实的真诚报告通道（第 3 项），将原本潜伏在静态盲区中的感受质差异转化为可公开核验的动态分岔。
:::

把情形乙的投饵探针放回同一块棋盘，就能看到一次干预如何清空盲区。

::: {.viz src="qualia-fibers" preset="probe" height="500"}
第 1 轮改为投饵：探针 $F_{\mathrm{probe}}$ 让苦态留在原处、乐态跃迁（$s_1 \mapsto s_3$，$s_2 \mapsto s_0$），账本中紫色的一列记下 $q_{\mathrm{pub}}^{(0)} \circ F_{\mathrm{probe}}$。并入这一读出后，紫色虚线把两根纤维横向切开，四个状态各成一块，盲区从 4 个有序对降到 0；此后五轮交谈也没有把它们并回去。
:::

::: {#rem-phil-ch04-nagel-chalmers-and-zhuangzi-haoliang .remark title="思想史坐标与证据边界：内格尔、查尔默斯、维特根斯坦与庄子濠梁之辩"}
本章的形式定理将当代分析心灵哲学与先秦道家名辩传统连接为一个有机的整体，同时也划定了严格的证据边界：

1. **内格尔、杰克逊与读出粗化定理**：托马斯·内格尔在 *What Is It Like to Be a Bat?*（*The Philosophical Review* 83(4), 435–450, 1974）与弗兰克·杰克逊在 *Epiphenomenal Qualia*（*The Philosophical Quarterly* 32(127), 127–136, 1982）中指出，仅凭粗粒度的功能或语言描述无法还原第一人称体验。[@thm-phil-ch04-readout-coarsening-and-joint-blind-spot] 的 `readout_coarsening_shrinks_knowledge` 为这一直觉提供了无需诉诸超自然二元论的精确解释：当公共语言报告 $q_{\mathrm{coarse}} = g \circ q_{\mathrm{fine}}$ 是高维感官内省读出 $q_{\mathrm{fine}}$ 的粗化投影时，知识空间 $\mathcal{K}(q_{\mathrm{coarse}}) \subsetneq \mathcal{K}(q_{\mathrm{fine}})$ 必然发生不可逆的维数亏损。所谓“不可言传的感受质余量”，正是粗化映射 $g$ 的非平凡纤维核，而非脱离自然界的心灵幽灵。
2. **查尔默斯僵尸论证与维特根斯坦私人语言批判的形式裁决**：大卫·查尔默斯在 *The Conscious Mind*（Oxford University Press, 1996）中以“物理与行为完全相同但没有意识的哲学僵尸”论证反物理主义；而路德维希·维特根斯坦在《哲学研究》（*Philosophical Investigations*, 1953, §§243–315）的“盒子里的甲虫”比喻中则指出，一个对公共使用与因果过渡毫无作用的内在私物在语言游戏中会被直接约掉。[@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum] 将这两极整合为清晰的条件判断：若现象差异具有公共因果活跃性（`public_causal_activity_excludes_dynamic_equivalence`）或通过真诚报告忠实编码（`truthful_public_report_forces_phenomenal_agreement`），则僵尸与颠倒光谱在动态上被严格排除；反之，若僵尸假说成立，则该现象特征必然退化为对一切公共干预均无响应的因果死角。
3. **庄子濠梁之辩的认识论升华**：在《庄子·秋水》篇末，庄子以“请循其本：子曰‘汝安知鱼乐’云者，既已知吾知之而问我，我知之濠上也”回应惠子。借由 `bounded_discussion_cannot_remove_joint_blind_spot`，我们看清了庄子“请循其本”的深意：如果把认识限制在脱离境遇的抽象名辩（有界讨论）中，共同盲区永远无法靠言辞消除；唯有回到“濠上”的具身交互与动态因果响应中，他心理解才获得真实的经验支点。
:::

至此，我们已经厘清了单个时间截面上第一人称内省与第三人称公共读出的边界。然而，无论是内省感受还是公共报告，都必须在时间中延续：观察者究竟靠什么把“过去的我”与“现在的我”连接为同一个主体？当遗忘抹去了一部分内部区分时，经验时间与信息熵又会发生怎样的不可逆变化？这正是[第五章](ch05-observer-is-universe.md)即将探讨的课题。

---

## 4.5 本章深入分节导览：第一人称现象残差与濠梁他心可识别边界

为了将本章关于第一人称感受质与他心问题的形式论证推向纵深，接下来的两个专题分节将从分区观测拓扑的分离赤字与有限干预实验商集的角度展开严密推演：

- 在[4.1 内格尔第一人称视角、现象附随性残差与物理主义还原鸿沟](ch04-s01-nagel-first-person-perspectives-and-qualia-residuals.md)中，我们对内格尔“蝙蝠之问”、杰克逊“黑白玛丽”知识论证与莱文“解释鸿沟”给出了去神秘化的拓扑刻画：定理[@thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum]确立了双公共坐标下的现象附随性残差律、真诚报告对颠倒光谱的前提证伪以及公共因果惰性下的现象分裂；定理[@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]则证明了拓扑分离赤字联合消减律、候选坐标严格精化判据以及确定性语言后处理对缺失现象区分的保持定理，并与《墨经》“闻知、说知、亲知”的三分认识论相互印证。
- 在[4.2 庄惠濠梁之辩、公共行为轨迹判据与他心可识别边界](ch04-s02-hao-river-debate-and-behavioral-other-minds.md)中，我们将《庄子·秋水》篇的濠梁之辩与维特根斯坦《哲学研究》的“外在标准”转化为实验商集与对话精化理论：定理[@thm-oph-ch04-s02-experimental-quotient-and-dynamic-separation]证明了有限干预实验行为商集的普适轨迹分解、他心目标可识别的充要判据以及静态公共相等下的动态干预分离；定理[@thm-oph-ch04-s02-budget-monotonicity-and-echo-limit]则确立了扩增观测预算对目标识别缺陷的单调缩减律、同源重复言辞回声的破盲极限以及主体间相互承认与共同在场世界见证的等价定理。

三个四态模型可以放在同一块棋盘上对照：同一列是一根公共纤维，同一行是同一个内在读出。下面的实验台汇集本章的濠梁四态、4.1 的黑白玛丽与 4.2 的双比特鱼，可以切换场景、切换第 1 轮做什么，并逐轮拖动。

::: {.viz src="qualia-fibers" height="620"}
三个四态模型的实验台：左边是按公共读出分列、按内在读出分行的四个状态，右边是逐轮的公共记录。只靠交谈时，同一纤维的两行记录逐字相同，盲区保持 4 个有序对；第 1 轮并入不经由公共读出分解的新读出后，盲区归零，块数从 2 变成 4。
:::
