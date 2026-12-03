# 5.1 希伯来圣经盟约传统、阿奎那誓愿神学与单调契约精化

在第五章导论中，我们将宗教传统的跨世代伦理架构概括为假设—保证契约与见证传递系统。本节深入考察这一规范架构的第一根支柱：**盟约（Covenant）与誓愿（Vow）如何通过单调自约束（Monotone Self-Constraint）在时间中塑造行为主体，以及为什么盟约承诺的规范状态绝不能被简化为纯粹的物理终态或外在仪文字句**。

在希伯来圣经传统中，“盟约（*berīt*，七十士译本译作 $\delta\iota\alpha\theta\acute{\eta}\kappa\eta$）”并非一次性的世俗商业互易，而是沿着救赎历史逐步扩展假设域、收紧内在保证集的单调契约精化序列：从《创世记》第 9 章面向一切受造活物的挪亚之约、第 15 与 17 章确立信靠谱系的亚伯拉罕之约、《出埃及记》第 19–24 章以石版十诫与会幕法度划定神圣共同体的西奈之约，一直推进到《耶利米书》31:31–34 所宣告的“新约”——“我要将我的律法放在他们里面，写在他们心上”。在中世纪经院神学中，托马斯·阿奎那（Thomas Aquinas）于《神学大全》（*Summa Theologiae* II-II, q. 88, a. 1–12）中对“誓愿（*votum*）”给出了严密的形式剖析：誓愿并非向神提供神所匮乏的信息，而是理性主体向神作出的“关乎更善之事（*de meliori bono*）”的自由承诺；正是通过将誓愿追加进自身的规范账本，主体将原本可做可不做的劝谕性善行转化为具有不可移动意志约束的义务（*ST* II-II, q. 88, a. 6）。在东方大乘佛教中，菩萨由发起“四弘誓愿（*praṇidhāna*）”到受持《梵网经》《瑜伽师地论·菩萨地》的三聚净戒（摄律仪戒、摄善法戒、饶益有情戒），同样展现出从有限不害向无尽众生境遇单调扩展的自约束轨迹。

为什么阿奎那断言“凭誓愿行善比不立誓愿而行完全相同的外在善事具有更高的道德与宗教价值”（*ST* II-II, q. 88, a. 6）？为什么西奈石版的字面核验界面必然在《耶利米书》31:33 的内化新约面前显出未来义务不完备性？本节通过概念动力学中的契约精化、自约束单调性、承诺规范状态并以及非忠实界面不完备性定理，给出零公理内核验证的形式化解答。

---

## 5.1.1 盟约假设—保证精化、誓愿账本自约束与规范状态并的形式定义

为了严格刻画盟约演进与誓愿约束，我们需要同时追踪四个层面：第一，契约在境遇输入域 $I$ 与行动输出域 $O$ 上的**假设放宽与保证收紧**；第二，主体在状态 $x \in X$ 下向其承诺账本（Ledger）追加新誓愿条目时，**相容行动集（Consistent Actions）的单调收缩**以及安全权利不变量集在有限行动序列下的保持；第三，两条不同历史轨迹到达同一物理终态（Physical Endpoint）却携带不同已承诺许可集（Committed Permissions）时，**物理终态与承诺许可的概念并（Normative State Join）**；第四，外在礼仪界面或粗粒化历史读出在面对**碰撞分离义务**与**当下真实同意（Current Consent）**时的结构边界。下面给出本节的核心形式化定义（参见 [@def-rel-ch05-s01-covenant-ledger-and-normative-join]）。

::: {.definition #def-rel-ch05-s01-covenant-ledger-and-normative-join title="盟约契约精化、誓愿自约束账本、承诺规范状态并与权利不变性"}
在盟约神学、阿奎那誓愿论与菩萨戒律的形式化模型（**MODEL**）中，定义以下四组核心结构：

1. **假设—保证盟约精化与安全权利不变集**：设处境输入类型为 $I$，行动输出类型为 $O$，实践映射为 $\mathrm{implementation} : I \to O$。对于弱盟约 $(A, G)$ 与强盟约 $(A', G')$（其中 $A, A' \subseteq I$ 为假设境遇集，$G, G' \subseteq O$ 为保证善行集），若满足假设域扩张 $A \subseteq A'$ 且保证域收紧 $G' \subseteq G$，则称强盟约**精化**弱盟约。另设状态空间为 $X$，受盟约保护的**安全权利集**为 $S \subseteq X$；若每个原子许可行动 $a \in \mathcal{A}_{\mathrm{perm}}$ 均满足 $\forall x \in S,\, a(x) \in S$，称该原子行动保持安全权利。
2. **追加式誓愿账本与相容行动集（Appended Vow Ledger）**：设誓愿记录条目类型为 $R$，每一条目 $r \in R$ 在状态 $x \in X$ 处规定一个允许行动谓词 $\mathrm{compatible}(r, x, a)$。对任意有限誓愿账本 $L : \mathrm{List}(R)$，主体在状态 $x$ 下与账本全部既有誓愿相容的**可行行动集**定义为：
   $$
   \mathrm{consistentActions}(L, x) = \bigl\{a \in \mathrm{Action} \;\big|\; \forall r \in L,\; \mathrm{compatible}(r, x, a)\bigr\}.
   $$
3. **历史物理终态与承诺规范状态并（Commitment Normative State Join）**：设历史轨迹空间为 $\mathrm{History}$，物理终态读出为 $\mathrm{endpoint} : \mathrm{Concept}(\mathrm{History}, \mathrm{PhysicalState})$，由历史立约承诺所决定的许可策略集合读出为 $\mathrm{committedPermissions} : \mathrm{Concept}(\mathrm{History}, \mathrm{Set}(\mathrm{Policy}))$。两者的**承诺规范状态并**定义为概念并运算：
   $$
   \mathrm{normativeJoin} = \mathrm{conceptJoin}(\mathrm{endpoint},\, \mathrm{committedPermissions}) : \mathrm{History} \to \mathrm{PhysicalState} \times \mathrm{Set}(\mathrm{Policy}).
   $$
   另对路径评价映射 $\mathrm{evaluation} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Evaluation})$，若存在两条路径 $p_1, p_2$ 满足 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 而 $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$，称该规范评价是**历史敏感的（History-Sensitive）**。
4. **外在礼仪界面碰撞与当下同意读出（Current Consent Readout）**：设内在心志状态空间为 $X$，外在仪文核验界面为 $\mathrm{interface} : \mathrm{Concept}(X, B)$，针对状态 $x \in X$ 的布尔碰撞分离义务为 $\mathrm{collisionObligation}(x) : X \to \mathrm{Bool}$。另设历史档案读出为 $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$，主体在当下处境中的真实立约同意读出为 $\mathrm{currentConsent} : \mathrm{Concept}(X, \mathrm{Bool})$。

:::

---

## 5.1.2 单调契约精化、誓愿追加自约束与安全权利不变性定理

[@def-rel-ch05-s01-covenant-ledger-and-normative-join] 的第一与第二项结构，直接揭示了盟约史与修道戒律中的“层累成全”法则。在基督教神学中，《马太福音》5:17–48 的登山宝训多次以“你们听见有吩咐古人的话……只是我告诉你们”的句式推进：旧约律法要求在同胞交往境遇 $A$ 中不杀人、不背假誓（保证集 $G$），而内化盟约则将假设境遇扩展至包括对待仇敌与内心动念的一切处境 $A' \supseteq A$，并将保证集收紧至不起恨意、不发虚誓的清净心行 $G' \subseteq G$。同样，在大乘菩萨戒中，声闻别解脱戒要求在特定僧团生活处境 $A$ 中持守不害律仪 $G$，而菩萨三聚净戒则将假设境遇扩展至十方三世一切有情处境 $A'$，并将行为保证收紧至饶益一切有情的无住涅槃行 $G'$。

更进一步，当修行者或立约者在生命历程中逐条立下誓愿（如从初发心归依、受持五戒十善，到追加受持出家具足戒或阿奎那所论的贞洁、神贫、顺命三绝愿），每一次向规范账本 $L$ 追加一条新誓愿记录 $r$，都会在固定状态 $x$ 处单调收缩其相容行动集 $\mathrm{consistentActions}(L \mathbin{+\!+} [r], x) \subseteq \mathrm{consistentActions}(L, x)$。这种自由选择的行动空间收缩并非自由的毁灭，而是为了确保主体在任意有限步行动序列 $a_1, a_2, \dots, a_k$ 的复合演化下，始终将共同体与自身驻留于盟约保护的安全权利集 $S$ 之内（参见 [@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]）。

取 5.1.5 算例中的四个行动与三条记录，把记录依次追加进账本：

::: {.viz src="covenant-testimony" preset="vows" height="500"}
**每立一愿，少一条路。** 处境 $x_0$ 下有四个行动：$a_1$ 损他利己、$a_2$ 中立自保、$a_3$ 随缘施予、$a_4$ 立愿恒常施予。$r_1$ 排除 $a_1$，$r_2$ 排除 $a_2$，$r_3$ 排除 $a_3$。账本从 $L_0 = []$ 追加到 $L_3 = [r_1, r_2, r_3]$，相容行动 $\mathrm{consistentActions}(L_k, x_0)$ 从 $4$ 个收窄到 $1$ 个，每一阶都是上一阶的子集。
:::

::: {.theorem #thm-rel-ch05-s01-monotone-refinement-and-vow-ledger title="盟约强弱契约精化、誓愿账本追加单调收缩与有限行动序列权利不变性定理" lean="D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Agency/SelfConstraintMonotonicity.appended_record_shrinks_consistent_actions D5/S3/ConceptDynamics/Rights/FiniteActionRightsInvariance.finite_action_sequence_preserves_rights"}
在 [@def-rel-ch05-s01-covenant-ledger-and-normative-join] 的盟约与誓愿账本模型中，以下三条单调精化与不变性定理严格成立：

1. **强假设—保证盟约对弱盟约的精化涵摄律**（`strong_contract_refines_weak`）：设假设境遇集满足 $A \subseteq A' \subseteq I$，保证产出集满足 $G' \subseteq G \subseteq O$。若行为实现映射 $\mathrm{implementation} : I \to O$ 满足强盟约（$\forall i \in A',\, \mathrm{implementation}(i) \in G'$），则它必然满足弱盟约：
   $$
   \forall i \in A,\quad \mathrm{implementation}(i) \in G.
   $$
2. **追加誓愿记录对相容行动集的单调收缩律**（`appended_record_shrinks_consistent_actions`）：对任意状态 $x \in X$、既有誓愿账本 $L : \mathrm{List}(R)$ 以及新追加的誓愿记录 $r \in R$，追加后的账本 $L \mathbin{+\!+} [r]$ 所允许的相容行动集必然是原账本相容行动集的子集：
   $$
   \mathrm{consistentActions}(L \mathbin{+\!+} [r],\, x) \subseteq \mathrm{consistentActions}(L,\, x).
   $$
3. **有限许可行动序列对安全权利集的归纳保持律**（`finite_action_sequence_preserves_rights`）：设安全权利不变量集为 $S \subseteq X$。若有限行动列表 $\mathrm{actions} : \mathrm{List}(X \to X)$ 中的每一个原子行动 $a \in \mathrm{actions}$ 均将 $S$ 映入 $S$ 自身（$\forall x \in S,\, a(x) \in S$），则按顺序依次施行该列表中的全部行动仍将 $S$ 映入 $S$ 自身：
   $$
   \forall x \in S,\quad \mathrm{applySequence}(\mathrm{actions}, x) \in S.
   $$

:::

::: {.proof}
第 (1) 款对任意输入 $i \in A$，先由包含关系 $A \subseteq A'$ 推知 $i \in A'$，再调用强盟约履约假设得 $\mathrm{implementation}(i) \in G'$，最后由保证集收紧条件 $G' \subseteq G$ 得出 $\mathrm{implementation}(i) \in G$。第 (2) 款展开相容行动集的子集定义：对任意行动 $a \in \mathrm{consistentActions}(L \mathbin{+\!+} [r], x)$ 及原账本中的任意条目 $r_0 \in L$，由列表拼接成员关系 `List.mem_append_left` 知 $r_0 \in L \mathbin{+\!+} [r]$，从而 $\mathrm{compatible}(r_0, x, a)$ 成立，故 $a \in \mathrm{consistentActions}(L, x)$。第 (3) 款对有限行动列表 $\mathrm{actions}$ 作结构归纳：空列表 `[]` 作恒等映射，显然保持 $x \in S$；归纳步设首行动 $a$ 将 $x \in S$ 映为 $a(x) \in S$，再对剩余尾部列表应用归纳假设，即得复合序列终态仍属于 $S$。完整证明由 Lean 4 内核检查。
:::

---

## 5.1.3 阿奎那誓愿绑定问题：承诺规范状态并与历史敏感评价的不可约性

现在我们用形式化定理正面回答托马斯·阿奎那在《神学大全》（*ST* II-II, q. 88, a. 6）中提出的经典神学难题：**为什么凭誓愿而施舍或禁食，与不立誓愿而作出完全相同的外在施舍或禁食，在规范结构上截然不同？**

如果一位观察者只记录行为在物质世界留下的瞬时物理终态 $\mathrm{endpoint}(h) \in \mathrm{PhysicalState}$（例如：某日捐赠了十枚银币，或某日未进肉食），那么立过誓愿的历史轨迹 $h_1$ 与未立誓愿的历史轨迹 $h_2$ 具有完全相同的物理终态：$\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$。然而，由于 $h_1$ 在历史中立下了具有规范约束力的誓愿，它在当前及后续状态下的已承诺许可集 $\mathrm{committedPermissions}(h_1)$ 已经排除了随意撤回或违背承诺的策略，因而与未立誓者的自由许可集严格不同：$\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$。

定理 `commitment_normative_state_join` 与 `history_sensitive_evaluation_not_outcome_reducible` 严格证明：一旦存在这样的同终态异承诺历史对 $(h_1, h_2)$，**规范许可集与盟约履约评价就绝对不可能通过单纯的物理终态因子分解**；任何既要掌握当下物理处境、又要忠实反映盟约义务的规范状态读出 $\mathrm{normativeState}$，都必须精化物理终态与承诺许可集的**概念并** $\mathrm{conceptJoin}(\mathrm{endpoint}, \mathrm{committedPermissions})$（参见 [@thm-rel-ch05-s01-normative-join-and-history-irreducibility]）。

5.1.5 算例里的两条历史正是这样一对：

::: {.viz src="covenant-testimony" preset="endpoint" height="500"}
**同一终态，两种承诺。** $h_{\mathrm{free}}$ 持账本 $L_2$ 选 $a_3$，$h_{\mathrm{vowed}}$ 持账本 $L_3$ 选 $a_4$，两者都捐出十枚银币，物理终态同为 $e_0$。时间轴依次换三种读出：只读终态时两条历史读数相同而评价不同，页面试遍只读终态的 $\mathrm{statePermissions}$ 的 $16$ 个候选，没有一个成立；读承诺许可 $\{a_3, a_4\}$ 与 $\{a_4\}$ 时两者分开；读二者的概念并时同样分开，评价可以由它读出。
:::

::: {.theorem #thm-rel-ch05-s01-normative-join-and-history-irreducibility title="承诺规范状态并泛性质与历史敏感盟约评价对物理终态的不可约定理" lean="D5/S3/ConceptDynamics/NormativeStructure/CommitmentNormativeStateJoin.commitment_normative_state_join D5/S3/ConceptDynamics/NormativeStructure/HistorySensitiveOutcomeReductionObstruction.history_sensitive_evaluation_not_outcome_reducible"}
在 [@def-rel-ch05-s01-covenant-ledger-and-normative-join] 的历史承诺与路径评价模型中，以下三条不可约性与泛结合性质成立：

1. **承诺许可对物理终态的不可分解性**（`commitment_normative_state_join`，前半部分）：若存在两条历史轨迹 $h_1, h_2 \in \mathrm{History}$ 到达同一物理终态 $\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$，但具有不同的已承诺许可策略集 $\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$，则不存在任何仅依赖物理终态的许可提取映射：
   $$
   \neg\exists \mathrm{statePermissions} : \mathrm{PhysicalState} \to \mathrm{Set}(\mathrm{Policy}),\quad \mathrm{committedPermissions} = \mathrm{statePermissions} \circ \mathrm{endpoint}.
   $$
2. **承诺规范状态并的最小泛精化性质**（`commitment_normative_state_join`，后半部分）：对任意规范状态概念 $\mathrm{normativeState} : \mathrm{Concept}(\mathrm{History}, \mathrm{NormativeState})$，只要它同时精化物理终态与已承诺许可集，它就必然精化两者的概念并：
   $$
   \mathrm{Refines}(\mathrm{endpoint}, \mathrm{normativeState}) \;\land\; \mathrm{Refines}(\mathrm{committedPermissions}, \mathrm{normativeState}) \implies \mathrm{Refines}\bigl(\mathrm{conceptJoin}(\mathrm{endpoint}, \mathrm{committedPermissions}),\, \mathrm{normativeState}\bigr).
   $$
3. **历史敏感盟约评价对单纯结果读出的不可化约定理**（`history_sensitive_evaluation_not_outcome_reducible`）：设路径结果映射为 $\mathrm{endpoint} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Outcome})$，盟约评价映射为 $\mathrm{evaluation} : \mathrm{Concept}(\mathrm{Path}, \mathrm{Evaluation})$。若存在路径对 $p_1, p_2 \in \mathrm{Path}$ 满足 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 且 $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$，则不存在任何仅建立在结果之上的评价函数能还原路径评价：
   $$
   \neg\exists \mathrm{outcomeEvaluation} : \mathrm{Outcome} \to \mathrm{Evaluation},\quad \mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}.
   $$

:::

::: {.proof}
第 (1) 款采用反证法：若存在 $\mathrm{statePermissions}$ 使得 $\mathrm{committedPermissions} = \mathrm{statePermissions} \circ \mathrm{endpoint}$，则在 $h_1, h_2$ 处代入 $\mathrm{endpoint}(h_1) = \mathrm{endpoint}(h_2)$ 立即推出 $\mathrm{committedPermissions}(h_1) = \mathrm{committedPermissions}(h_2)$，与假设 $\mathrm{committedPermissions}(h_1) \neq \mathrm{committedPermissions}(h_2)$ 矛盾。第 (2) 款直接由概念并的泛映射性质 `concept_join_universal` 给出。第 (3) 款同样取满足 $\mathrm{endpoint}(p_1) = \mathrm{endpoint}(p_2)$ 而 $\mathrm{evaluation}(p_1) \neq \mathrm{evaluation}(p_2)$ 的见证对 $(p_1, p_2)$，若存在因子映射 $\mathrm{outcomeEvaluation}$ 使 $\mathrm{evaluation} = \mathrm{outcomeEvaluation} \circ \mathrm{endpoint}$，两边在 $p_1, p_2$ 求值将导出 $\mathrm{evaluation}(p_1) = \mathrm{evaluation}(p_2)$ 的矛盾。完整证明由 Lean 4 内核检查。
:::

---

## 5.1.4 外在仪文界面的未来义务不完备性与历史档案的当下同意边界

如果盟约规范状态不能脱离历史承诺而化约为瞬时物理结果，那么反过来，**仅靠外在可见的礼仪条文界面或冻结的既往历史档案，能否完全锁定主体的未来神圣义务与当下真实立约同意？**

《耶利米书》31:31–34 对西奈旧约的诊断与阿奎那对“心志之愿高于口唇之愿”（*ST* II-II, q. 88, a. 1）的辨析，在概念动力学中对应于一对相互补充的边界定理：一方面，`nonfaithful_interface_future_incomplete` 证明了只要外在仪文核验界面 $\mathrm{interface} : X \to B$ 不是单射（即存在“外在守礼而内心背约”与“外在守礼且内心诚敬”的碰撞对），就必然存在无法通过该外在界面因子分解的未来布尔义务；要想让一切未来布尔义务无损分解，规范界面**必须是单射**——这正是“将律法写在心上”（直接以完整心志状态 $X$ 为单射基底）的严格数学表述。另一方面，`current_consent_not_history_only` 证明了当主体的当下真实立约同意（$\mathrm{currentConsent}$）未能在粗粒化历史档案（$\mathrm{history}$）上因子分解时，任何仅凭既往档案做机械推演的制度系统都无法精确复现当下鲜活的立约同意（参见 [@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit]）。

在第五章 5.4 节的四个状态上，单射这一半可以直接看到：

::: {.viz src="covenant-testimony" preset="heart" height="500"}
**写在心上：单射界面。** 心志界面 $q(a, b) = (a, b)$ 把四个状态各放在自己的纤维里，没有碰撞对，$X = \mathrm{Bool} \times \mathrm{Bool}$ 上的 $16$ 个布尔义务全都能写成 $c \circ q$。换回仪文界面 $q(a, b) = a$，只剩 $4$ 个。
:::

::: {.theorem #thm-rel-ch05-s01-interface-incompleteness-and-consent-limit title="非忠实仪文界面的未来义务不完备性与当下立约同意对历史档案的不可约定理" lean="D5/S3/ConceptDynamics/Contracts/FutureObligationIncompleteness.nonfaithful_interface_future_incomplete D5/S3/ConceptDynamics/NormativeStructure/CurrentConsentFactorization.current_consent_not_history_only"}
在 [@def-rel-ch05-s01-covenant-ledger-and-normative-join] 的外在核验界面与历史档案模型中，以下三条边界性质成立：

1. **非忠实界面的未来碰撞分离义务不完备性**（`nonfaithful_interface_future_incomplete`，前半部分）：对任意概念界面 $\mathrm{interface} : \mathrm{Concept}(X, B)$，若 $\mathrm{interface}$ 非单射（$\neg\mathrm{Function.Injective}(\mathrm{interface})$），则必存在状态对 $x \neq y \in X$ 满足 $\mathrm{interface}(x) = \mathrm{interface}(y)$ 且 $\mathrm{collisionObligation}(x)(x) \neq \mathrm{collisionObligation}(x)(y)$，使得不存在任何因子映射实现该义务：
   $$
   \neg\exists \mathrm{factor} : B \to \mathrm{Bool},\quad \mathrm{collisionObligation}(x) = \mathrm{factor} \circ \mathrm{interface}.
   $$
2. **未来布尔义务完备分解的心志单射充要律**（`nonfaithful_interface_future_incomplete`，后半部分）：反之，若每一个布尔义务 $\mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool})$ 都能通过 $\mathrm{interface}$ 因子分解，则 $\mathrm{interface}$ 必定是单射：
   $$
   \bigl(\forall \mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool}),\; \mathrm{Refines}(\mathrm{obligation}, \mathrm{interface})\bigr) \implies \mathrm{Function.Injective}(\mathrm{interface}).
   $$
3. **当下真实立约同意对不充分历史档案的不可复制律**（`current_consent_not_history_only`）：设历史档案读出为 $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$，当下立约同意为 $\mathrm{currentConsent} : \mathrm{Concept}(X, \mathrm{Bool})$。若 $\mathrm{currentConsent}$ 不能通过 $\mathrm{history}$ 精化分解，则不存在任何精化于 $\mathrm{history}$ 的判定系统能复现 $\mathrm{currentConsent}$：
   $$
   \neg\mathrm{Refines}(\mathrm{currentConsent},\, \mathrm{history}) \implies \neg\exists \mathrm{system} : \mathrm{Concept}(X, \mathrm{Bool}),\quad \mathrm{Refines}(\mathrm{system}, \mathrm{history}) \;\land\; \mathrm{system} = \mathrm{currentConsent}.
   $$

:::

::: {.proof}
第 (1) 款由非单射假设提取 $x \neq y$ 且 $\mathrm{interface}(x) = \mathrm{interface}(y)$，此时碰撞分离义务 $\mathrm{collisionObligation}(x)$ 在 $x$ 处取 $\mathrm{true}$、在 $y$ 处取 $\mathrm{false}$，代入披露缺陷引理 `informed_disclosure_defect` 即证任何通过 $\mathrm{interface}$ 的分解均不可能。第 (2) 款对任意满足 $\mathrm{interface}(x) = \mathrm{interface}(y)$ 的点对，若 $x \neq y$ 则与 $\mathrm{collisionObligation}(x)$ 可分解矛盾，故必有 $x = y$。第 (3) 款对存在性量词作反证：若存在满足 $\mathrm{Refines}(\mathrm{system}, \mathrm{history})$ 且 $\mathrm{system} = \mathrm{currentConsent}$ 的系统，将等式代入精化谓词即得 $\mathrm{Refines}(\mathrm{currentConsent}, \mathrm{history})$，与前提 $\neg\mathrm{Refines}(\mathrm{currentConsent}, \mathrm{history})$ 直接矛盾。完整证明由 Lean 4 内核检查。
:::

---

## 5.1.5 三阶誓愿账本收缩与同终态规范并的有限手算算例

我们用一个四行动伦理空间上的有限手算算例，直观展示“追加誓愿单调收缩相容行动集”与“同物理终态下的承诺规范状态并分离”（参见 [@ex-rel-ch05-s01-three-stage-vow-ledger-and-endpoint-collision]）。

::: {.example #ex-rel-ch05-s01-three-stage-vow-ledger-and-endpoint-collision title="四行动空间上的三阶誓愿账本单调收缩与阿奎那同终态誓愿分离手算算例"}
设修行者在特定处境状态 $x_0 \in X$ 下面临四个候选行动构成的集合 $\mathrm{Action} = \{a_1, a_2, a_3, a_4\}$：

- $a_1$：**损他利己**（违背基本道德底线）；
- $a_2$：**中立自保**（不损他，亦不主动施予）；
- $a_3$：**随缘施予**（当下行善施舍，但保留日后随时停止或改作他用的自由）；
- $a_4$：**立愿恒常施予**（当下行善施舍，并以不可撤回的誓愿绑定持续救济义务）。

**第一步：三阶誓愿账本追加与相容行动集收缩**。考察三条逐步追加的规范记录：$r_1$ 为十诫/五戒底线（禁止损他，排除 $a_1$）；$r_2$ 为菩萨摄善法戒/福音劝谕（要求积极行善，排除消极自保 $a_2$）；$r_3$ 为阿奎那所论的正式誓愿 *votum* 或菩萨大愿 *praṇidhāna*（要求将善行纳入不可退转的恒常承诺，排除临时随缘后退 $a_3$）。按 [@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]（第 (2) 款）逐级手算相容行动集：
$$
\begin{aligned}
L_0 = [] &\implies \mathrm{consistentActions}(L_0, x_0) = \{a_1, a_2, a_3, a_4\} \quad (\text{基数 } 4), \\
L_1 = [r_1] &\implies \mathrm{consistentActions}(L_1, x_0) = \{a_2, a_3, a_4\} \quad (\text{基数 } 3), \\
L_2 = [r_1, r_2] &\implies \mathrm{consistentActions}(L_2, x_0) = \{a_3, a_4\} \quad (\text{基数 } 2), \\
L_3 = [r_1, r_2, r_3] &\implies \mathrm{consistentActions}(L_3, x_0) = \{a_4\} \quad (\text{基数 } 1).
\end{aligned}
$$
由此直接验证严格单调包含链：$\{a_4\} \subset \{a_3, a_4\} \subset \{a_2, a_3, a_4\} \subset \{a_1, a_2, a_3, a_4\}$。

**第二步：阿奎那同物理终态下的规范状态并分离**。比较两条历史轨迹 $h_{\mathrm{free}}$（持账本 $L_2$ 并选择 $a_3$，当下捐出十枚银币）与 $h_{\mathrm{vowed}}$（持账本 $L_3$ 并选择 $a_4$，当下同样捐出十枚银币）。两者的瞬时物理终态与规范状态并对照如下：

| 历史轨迹 $h$ | 既有誓愿账本 $L$ | 当下物理终态 $\mathrm{endpoint}(h)$ | 后续已承诺许可策略集 $\mathrm{committedPermissions}(h)$ | 规范状态并 $\mathrm{normativeJoin}(h)$ | 阿奎那誓愿论评价 $\mathrm{evaluation}(h)$ |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $h_{\mathrm{free}}$ | $L_2 = [r_1, r_2]$ | **已捐 10 银币**（$e_0$） | $\{a_3, a_4\}$（允许后续停止） | $\bigl(e_0,\, \{a_3, a_4\}\bigr)$ | 单纯外在善工（*opus sine voto*） |
| $h_{\mathrm{vowed}}$ | $L_3 = [r_1, r_2, r_3]$ | **已捐 10 银币**（$e_0$） | $\{a_4\}$（锁定恒常履约） | $\bigl(e_0,\, \{a_4\}\bigr)$ | 誓愿圣化善工（*opus ex voto*） |

由于 $\mathrm{endpoint}(h_{\mathrm{free}}) = e_0 = \mathrm{endpoint}(h_{\mathrm{vowed}})$，而 $\mathrm{committedPermissions}(h_{\mathrm{free}}) = \{a_3, a_4\} \neq \{a_4\} = \mathrm{committedPermissions}(h_{\mathrm{vowed}})$，按 [@thm-rel-ch05-s01-normative-join-and-history-irreducibility]（第 (1)–(3) 款），任何只看外在捐款数额 $e_0$ 的映射都无法区分两者的许可边界与誓愿评价；唯有取概念并 $\mathrm{normativeJoin}(h) = (\mathrm{endpoint}(h), \mathrm{committedPermissions}(h))$，才能完整保留阿奎那所强调的“连树木与果实一同献上”（*ST* II-II, q. 88, a. 6）的规范结构。
:::

::: {.remark #rem-rel-ch05-s01-berit-votum-pranidhana-historiography title="文献考据与模型边界：希伯来盟约（Berīt）、阿奎那誓愿论（Votum）与菩萨四弘誓愿（Praṇidhāna）"}
本节建立的盟约与誓愿形式化模型，在宗教文献学与数学内核之间划定了明确的对应与边界：

1. **希伯来圣经盟约传统（*Berīt*）的内化轨迹**：希伯来圣经中的盟约从西奈法典（《出埃及记》19–24 章、《申命记》5–6 章）演进至先知文献对“徒具外在献祭仪文而内心背约”的批判（《以赛亚书》1:11–17、《阿摩司书》5:21–24），最终在《耶利米书》31:31–34 与《以西结书》36:26–27 达到“将律法写在心上”的内化高峰。[@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit]（第 (1)–(2) 款）将这一先知神学洞察精确表述为：非单射的外在礼仪界面对未来碰撞分离义务必然是不完备的，完备的盟约界面要求对内在心志状态的单射忠实性。
2. **阿奎那《神学大全》誓愿神学（*Votum*）**：托马斯·阿奎那在 *Summa Theologiae* II-II, q. 88 中系统论述了誓愿的本质（a. 1–2）、约束力来源（a. 3）以及为何立誓行善优于无誓行善（a. 6）。阿奎那指出，立誓不仅奉献了当下的单次行为（如果实），更将主体未来的意志自由固定在善的方向上（如连果树一并奉献）。[@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]（第 (2) 款）与 [@thm-rel-ch05-s01-normative-join-and-history-irreducibility]（第 (1)–(2) 款）严格刻画了这一“连同未来许可策略集一并收缩并入规范状态”的数学机制。
3. **大乘佛教誓愿（*Praṇidhāna*）与模型边界**：大乘佛教的总愿（四弘誓愿）与别愿（如阿弥陀佛四十八愿、普贤十大愿王）通过扩展假设域 $A \subseteq A'$ 与收紧保证集 $G' \subseteq G$，实现了从自求解脱向普度众生的单调契约精化。在 Lean 4 形式化内核中，`strong_contract_refines_weak`、`appended_record_shrinks_consistent_actions`、`finite_action_sequence_preserves_rights`、`commitment_normative_state_join`、`history_sensitive_evaluation_not_outcome_reducible`、`nonfaithful_interface_future_incomplete` 与 `current_consent_not_history_only` 均为无公理依赖的集合论与概念动力学定理；将其阐释为圣经盟约、经院誓愿与菩萨戒律的结构比较，属于显式声明的形式神学模型（**MODEL**）。

:::

既然盟约与誓愿在个体与共同体内部建立了跨越时间的规范绑定，这一规范承诺又如何跨越世代、经由多级历史见证人的口耳与文本传述而为后人所信受？这就将我们引向第 5.2 节对使徒与圣训见证传承链及受托信靠认知风险有界性的探讨。
