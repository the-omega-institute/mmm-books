# 第五章 盟约、誓愿与见证信靠：契约精化、未来义务不完备性与认知信任复合

在第四章中，我们证明了面对超越性目标区分，任何静态肯定词库都存在定义逃逸与盲核边界。然而，宗教传统从来不只是静态的形上学命名目录，它更是一套跨越历史世代的**规范性承诺（Normative Commitment）与见证传承系统**：在希伯来与基督教传统中，它是立约之神与共同体之间的**盟约（*berīt* / $\delta\iota\alpha\theta\acute{\eta}\kappa\eta$）**以及托马斯·阿奎那（Thomas Aquinas）在《神学大全》（*Summa Theologiae* II-II, q. 88）中系统阐发的**誓愿（*votum*）**；在大乘佛教中，它是菩萨面向无尽众生立下的**誓愿（*praṇidhāna*，四弘誓愿）**与戒律持守；在印度梵学中，它亦与《梵经》（*Brahma Sūtra* 2.1.33）所论自发无匮乏的创世秩序（*līlā*）相呼应。

当这些神圣盟约、修道誓愿与经典教言落实为具体的历史制度时，一切宗教传统都会遭遇两道根本的形式化难题：

1. **仪文字句与未来义务的张力（Letter versus Spirit）**：为什么仅凭外在可核验的礼仪动作、字面条文或既往判例查表拷贝（`tableCopy`），永远无法穷尽未来涌现的真实伦理与解脱义务？这正是《耶利米书》31:31–34“将律法写在心上”的新约神学、保罗“字句叫人死，精意叫人活”以及佛教《中部·蛇喻经》（*Alagaddūpama Sutta*, MN 22）与《金刚经》**“筏喻（Parable of the Raft）”**共同聚焦的结构性问题。
2. **跨世代见证与信靠的传递（Testimonial Faith and Trust Composition）**：从先知、佛陀或祖师的亲证，到经典结集、注疏传译与信众信受，认知信靠（Epistemic Trust）与历史声誉（Reputation）在什么精确条件下才能沿多级报告链复合传递而不失落救度目标？

本章将概念动力学中的**契约精化（Contract Refinement）**、**未来义务不完备性**、**回溯查表非预见性破缺**以及**带类型信任复合与声誉充分性判据**引入比较神学，为盟约、筏喻与见证信靠建立零公理内核验证的形式化模型。

---

## 5.1 盟约与誓愿的假设—保证精化及外在仪文界面

在阿奎那的誓愿神学（*ST* II-II, q. 88, a. 1–2）与大乘菩萨戒论中，一项有效的宗教誓愿或盟约并非盲目的口号，而是一份带有**前置境遇假设（Assumption $A \subseteq I$）**与**履约行动保证（Guarantee $G \subseteq O$）**的规范性契约：当行者处于境遇集合 $A$ 时，其行动实现映射 $\mathrm{implementation} : I \to O$ 必须落入合宜果位或善行集合 $G$。当高阶誓愿（如菩萨戒或内化新约）要求在**更宽广的境遇域** $A' \supseteq A$ 中承担责任，并承诺**更严格的善行产出** $G' \subseteq G$ 时，强契约自然精化并涵摄弱契约的一切义务。

然而，在宗教共同体的日常治理中，完整的心志状态 $x \in X$ 往往只能通过某种外在可核验的**礼仪或字面界面（Verification / Ritual Interface）** $q : X \to B$ 被观察。如果两个内在意向截然不同、所承担的真实未来义务 $\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$ 的状态在礼仪界面上发生了碰撞（$q(x) = q(y)$），外在制度契约就会出现结构性不完备。更进一步，若修行者将经典字句当作静态答案表做字面拷贝（$\mathrm{tableCopy}$），虽然能在既有档案上取得零回溯损失，却会在每一个鲜活境遇中彻底丧失非预见性（Non-Anticipation）。下面给出本章的核心形式化定义（参见 [@def-relig-ch05-covenant-interface-and-typed-trust]）。

::: {#def-relig-ch05-covenant-interface-and-typed-trust .definition title="盟约假设—保证契约、外在核验碰撞、查表承诺与带类型信任链"}
在盟约神学、经典诠释与见证传承的形式化模型（**MODEL**）中，定义以下四组核心结构：

1. **假设—保证契约与精化（Contract Refinement）**：设境遇输入类型为 $I$，行动输出类型为 $O$，实践映射为 $\mathrm{implementation} : I \to O$。一个契约由假设集 $A \subseteq I$ 与保证集 $G \subseteq O$ 组成，满足契约记为 $\forall i \in A,\, \mathrm{implementation}(i) \in G$。若另一契约 $(A', G')$ 满足假设放宽 $A \subseteq A'$ 且保证收紧 $G' \subseteq G$，则称 $(A', G')$ 为 $(A, G)$ 的**强精化契约**。
2. **外在核验界面与碰撞分离义务**：设心志与境遇状态空间为 $X$，外在仪文或核验界面为 $\mathrm{interface} : \mathrm{Concept}(X, B)$。对特定状态 $x \in X$，定义指示该状态的**布尔碰撞分离义务** $\mathrm{collisionObligation}(x) : X \to \mathrm{Bool}$，当状态等于 $x$ 时取 $\mathrm{true}$，否则取 $\mathrm{false}$。
3. **回溯查表拷贝与非预见性承诺**：在有限问题域 $Z$ 与答案集 $\mathrm{Answer}$ 上，设比较基准 $\mathrm{comparison}$ 给出观测答案 $\mathrm{observedAnswer} : Z \to \mathrm{Answer}$ 及满足自损失为零（$\mathrm{selfLoss}$）的逐点损失。字面查表拷贝定义为 $\mathrm{tableCopy}(\mathrm{comparison}) = \mathrm{observedAnswer}$，总回溯损失为 $\mathrm{retrospectiveLoss} = \sum_{z \in Z} \mathrm{pointwiseLoss}(\mathrm{candidate}(z), \mathrm{observedAnswer}(z))$。若承诺结构 $\mathrm{commitment}$ 的证据依赖集包含全集 $Z$（记为 $\mathrm{IncorporatesTableCopy}$），则在点 $z \in Z$ 处要求“事前冻结且 $z$ 不在证据依赖集中”的**非预见性**记为 $\mathrm{NonAnticipating}(\mathrm{commitment}, z)$。
4. **带类型报告对齐与历史声誉评分**：设状态空间为 $\mathrm{State}$，见证报告为 $\mathrm{report} : \mathrm{Concept}(\mathrm{State}, \mathrm{Report})$，救度或教义目标为 $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$。若报告纤维上目标恒定（$\forall x, y,\, \mathrm{report}(x) = \mathrm{report}(y) \implies \mathrm{target}(x) = \mathrm{target}(y)$），称**报告与目标界面对齐**（$\mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target})$）。给定历史读出 $\mathrm{history} : X \to \mathrm{History}$ 与评分函数 $\mathrm{score} : \mathrm{History} \to \mathrm{Score}$，复合映射 $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$ 称为**历史声誉**。
:::

---

## 5.2 契约精化、外在仪文不完备性与佛教“筏喻”的非预见性定理

[@def-relig-ch05-covenant-interface-and-typed-trust] 将宗教伦理史上的三大经典命题纳入了同一组形式化定理：

第一，为什么更深层的盟约或菩萨大愿能够涵盖初阶律法？因为当行者扩充了适用境遇（$A \subseteq A'$，例如从同族互助扩展至普度一切众生）并收紧了行为准则（$G' \subseteq G$，从外在免罚收紧至内心不害）时，`strong_contract_refines_weak` 保证了任何履行强誓愿的实践自动满足弱契约。

第二，为什么《耶利米书》31:31–34 与经院神学都断言“仅靠外在礼仪字句（Letter）不足以完备规定未来神圣义务”？根据 `nonfaithful_interface_future_incomplete` 与 `verification_collision_contract_incomplete`，只要外在仪文界面 $\mathrm{interface} : X \to B$ 不是单射（非忠实界面），就必然存在两个不同状态 $x \neq y$ 具有完全相同的外在礼仪表现 $\mathrm{interface}(x) = \mathrm{interface}(y)$，却在区分义务 $\mathrm{collisionObligation}(x)$ 上截然相反；任何仅依赖外在仪文 $B$ 的制度契约 $\mathrm{contract} : B \to \mathrm{Obligation}$ 都无法精确实现真实义务映射。反之，要想让一切未来布尔义务都能通过界面因子分解，该界面**必须是单射（完全忠实于内在状态）**！

这条界限可以在四个状态 $x = (a, b)$ 上逐个核对：$a$ 是外在合仪，$b$ 是内在诚意，仪文界面只读 $a$。

::: {.viz src="covenant-testimony" preset="letter" height="500"}
**仪文只承载四个义务。** $X = \mathrm{Bool} \times \mathrm{Bool}$ 上共有 $16$ 个布尔义务。时间轴逐个检查它们能否写成 $c \circ q$，其中 $q(a, b) = a$：只有在两根纤维 $\{(0,0), (0,1)\}$ 与 $\{(1,0), (1,1)\}$ 上各自恒定的 $4$ 个可以。$(1,0)$ 与 $(1,1)$ 读数相同，只在 $(1,1)$ 处为真的碰撞义务 $\mathrm{collisionObligation}(1,1)$（页面记作 $\delta_{11}$）就没有契约能实现。在完整实验里把界面换成 $(a, b)$，$16$ 个全部可分解。
:::

第三，为什么佛陀在《蛇喻经》与《金刚经》中告诫弟子“知我说法，如筏喻者；法尚应舍，何况非法”？定理 `lookup_copy_zero_loss_and_nonanticipating_failure` 严格证明：把经典文本当作现成答案表进行字面照搬（$\mathrm{tableCopy}$），虽然在已经发生的历史考题上必然取得零回溯损失（$\mathrm{retrospectiveLoss} = 0$），但由于它把全部事后记录预先塞进了依赖集（$\mathrm{IncorporatesTableCopy}$），它在**每一个**境遇点 $z \in Z$ 上都违反了非预见性（$\neg\mathrm{NonAnticipating}$），且零回溯损失绝不蕴涵对一切前瞻评估泛函都能获得正收益。

我们可以将盟约精化、仪文核验阻断与查表非预见性破缺的逻辑结构对照如下：
$$
\begin{aligned}
\text{盟约与誓愿精化：} &\quad (A \subseteq A') \;\land\; (G' \subseteq G) \;\land\; (\forall i \in A',\, f(i) \in G') \implies \forall i \in A,\, f(i) \in G, \\
\text{仪文碰撞不完备：} &\quad q(x) = q(y) \;\land\; \mathrm{obligation}(x) \neq \mathrm{obligation}(y) \implies \neg\exists c,\; \mathrm{obligation} = c \circ q, \\
\text{字面查表筏喻界：} &\quad \mathrm{IncorporatesTableCopy}(C) \implies \mathrm{retrospectiveLoss}(\mathrm{tableCopy}) = 0 \;\land\; \forall z,\, \neg\mathrm{NonAnticipating}(C, z).
\end{aligned}
$$
下面给出这四项性质的形式化联合定理（参见 [@thm-relig-ch05-contract-refinement-and-letter-incompleteness]）。

::: {#thm-relig-ch05-contract-refinement-and-letter-incompleteness .theorem lean="D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Contracts/FutureObligationIncompleteness.nonfaithful_interface_future_incomplete D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure" title="契约精化、非忠实仪文界面未来不完备性、核验碰撞阻断与查表非预见性破缺定理"}
在 [@def-relig-ch05-covenant-interface-and-typed-trust] 的契约与裁决模型中，以下四条严格定理成立：

1. **强假设—保证契约对弱契约的精化涵摄律**（`strong_contract_refines_weak`）：设输入集满足 $A \subseteq A' \subseteq I$，输出集满足 $G' \subseteq G \subseteq O$。若实现映射 $\mathrm{implementation} : I \to O$ 满足强契约（$\forall i \in A',\, \mathrm{implementation}(i) \in G'$），则它必然满足弱契约：
   $$
   \forall i \in A,\quad \mathrm{implementation}(i) \in G.
   $$
2. **非忠实界面的未来义务不完备性与完备单射充要律**（`nonfaithful_interface_future_incomplete`）：对任意概念界面 $\mathrm{interface} : \mathrm{Concept}(X, B)$：
   - 若 $\mathrm{interface}$ 非单射（$\neg\mathrm{Function.Injective}(\mathrm{interface})$），则必存在碰撞点对 $x \neq y \in X$ 满足 $\mathrm{interface}(x) = \mathrm{interface}(y)$，其碰撞分离义务满足 $\mathrm{collisionObligation}(x)(x) \neq \mathrm{collisionObligation}(x)(y)$，且不存在任何因子映射 $\mathrm{factor} : B \to \mathrm{Bool}$ 使得 $\mathrm{collisionObligation}(x) = \mathrm{factor} \circ \mathrm{interface}$；
   - 反之，若每一个布尔义务 $\mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool})$ 都能通过 $\mathrm{interface}$ 因子分解，则 $\mathrm{interface}$ 必定是单射（$\mathrm{Function.Injective}(\mathrm{interface})$）。
3. **外在核验碰撞对精确义务契约的阻断定理**（`verification_collision_contract_incomplete`）：对任意核验映射 $\mathrm{verification} : \mathrm{State} \to \mathrm{Verification}$ 与义务映射 $\mathrm{obligation} : \mathrm{State} \to \mathrm{Obligation}$，只要存在状态对 $x, y \in \mathrm{State}$ 满足外在核验相同 $\mathrm{verification}(x) = \mathrm{verification}(y)$ 而真实义务相异 $\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$，就不存在任何仅依赖核验读出的契约 $\mathrm{contract} : \mathrm{Verification} \to \mathrm{Obligation}$ 能实现该义务：
   $$
   \neg\exists \mathrm{contract} : \mathrm{Verification} \to \mathrm{Obligation},\quad \mathrm{obligation} = \mathrm{contract} \circ \mathrm{verification}.
   $$
4. **字面查表拷贝的回溯零损失与前瞻非预见性破缺定理**（`lookup_copy_zero_loss_and_nonanticipating_failure`）：在有限可判定域 $Z$ 上，对任意比较基准 $\mathrm{comparison} : \mathrm{CopyComparison}(Z, \mathrm{Answer})$ 与捆绑了全表拷贝（$\mathrm{IncorporatesTableCopy}(\mathrm{commitment})$）的承诺结构，以下三项结论同时成立：
   $$
   \begin{aligned}
   &\mathrm{retrospectiveLoss}\bigl(\mathrm{comparison},\, \mathrm{tableCopy}(\mathrm{comparison})\bigr) = 0, \\
   &\forall z \in Z,\quad \neg\mathrm{NonAnticipating}(\mathrm{commitment}, z), \\
   &\neg\Bigl(\mathrm{retrospectiveLoss}(\mathrm{comparison}, \mathrm{tableCopy}(\mathrm{comparison})) = 0 \implies \forall G,\; \mathrm{PositiveProspectiveGain}(G, \mathrm{tableCopy}(\mathrm{comparison}))\Bigr).
   \end{aligned}
   $$
:::

::: proof
第一部分对任意 $i \in A$，先由 $A \subseteq A'$ 得 $i \in A'$，应用强契约假设得 $\mathrm{implementation}(i) \in G'$，再由 $G' \subseteq G$ 得 $\mathrm{implementation}(i) \in G$。第二部分前半段由 `Function.not_injective_iff` 提取满足 $\mathrm{interface}(x) = \mathrm{interface}(y)$ 且 $x \neq y$ 的碰撞对，此时 $\mathrm{collisionObligation}(x)$ 在 $x$ 处为 $\mathrm{true}$、在 $y$ 处为 $\mathrm{false}$，代入披露缺陷定理 `informed_disclosure_defect` 即证无法通过 $\mathrm{interface}$ 因子分解；后半段用反证法，若 $x \neq y$ 而 $\mathrm{interface}(x) = \mathrm{interface}(y)$，则完备假设给出的 $\mathrm{collisionObligation}(x)$ 因子分解与前半段矛盾。第三部分直接将同核验异义务点对 $(x,y)$ 代入任意值域的 `informed_disclosure_defect` 得到无契约因子分解结论。第四部分利用逐点自损失恒等式 $\mathrm{selfLoss}$ 在有限集 $Z$ 上求和得回溯损失为 $0$；由 $z \in \mathrm{Set.univ} \subseteq \mathrm{evidenceDependencies}$ 直接证伪要求 $z \notin \mathrm{evidenceDependencies}$ 的 `NonAnticipating`；再取常值零前瞻收益泛函 $G \equiv 0$ 证伪“零回溯损失蕴涵一切前瞻收益严格为正”的普遍蕴涵式。完整证明由 Lean 内核检查。
:::

---

## 5.3 见证信靠的带类型复合与历史声誉充分性判据

在宗教文献学与神学认识论中（如使徒见证传承、圣训传述链 *isnād* 或禅宗师徒印可），信徒并非直接观测全部历史状态 $\mathrm{State}$，而是通过多级见证报告链 $\mathrm{State} \xrightarrow{\mathrm{reportB}} B\text{-}\mathrm{Report} \xrightarrow{\dots} C\text{-}\mathrm{Report}$ 来认取终极救度目标 $\mathrm{target} : \mathrm{State} \to \mathrm{Target}$。

什么时候这种跨级信靠是可靠的？什么时候即便次级见证者 $C$ 忠实保留了初阶一般范围（Scope），却依然遗失了核心救度目标（Target）？下面的定理给出了充要判据：带类型信任沿报告链传递，当且仅当每一级报告界面都与目标保持**纤维对齐（Interface Alignment）**；而在历史声誉评估 $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$ 中，声誉评分足以无损预测未来可信度（Trustworthiness）的充要条件是规范目标读出精化于声誉读出——一旦两个状态拥有相同的历史声誉得分却具有不同的真实可信度，声誉等价核与可信度等价核即发生断裂（参见 [@thm-relig-ch05-testimonial-trust-composition-and-sufficiency]）。

::: {#thm-relig-ch05-testimonial-trust-composition-and-sufficiency .theorem lean="D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align D5/S3/ConceptDynamics/Trust/ReputationSufficiencyCriterion.reputation_sufficiency_criterion" title="带类型见证信任复合、界面对齐充要律与历史声誉充分性判据定理"}
在 [@def-relig-ch05-covenant-interface-and-typed-trust] 的认知信任框架下，见证传递与声誉充分性满足以下两条严格定理：

1. **带类型见证信任的传递复合、界面对齐等价性与范围—目标失配反例**（`typed_trust_composes_iff_interfaces_align`）：
   - **信任沿对齐链传递**：对任意报告映射 $\mathrm{reportC} : \mathrm{Concept}(\mathrm{State}, C\text{-}\mathrm{Report})$、$\mathrm{reportB} : \mathrm{Concept}(\mathrm{State}, B\text{-}\mathrm{Report})$ 与目标 $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$，若 $\mathrm{reportB}$ 精化于 $\mathrm{reportC}$ 且 $\mathrm{target}$ 精化于 $\mathrm{reportB}$，则 $\mathrm{target}$ 必然精化于 $\mathrm{reportC}$：
     $$
     \mathrm{Refines}(\mathrm{reportB}, \mathrm{reportC}) \;\land\; \mathrm{Refines}(\mathrm{target}, \mathrm{reportB}) \implies \mathrm{Refines}(\mathrm{target}, \mathrm{reportC});
     $$
   - **目标精化与界面纤维对齐等价**：当目标类型 $\mathrm{Target}$ 非空时，$\mathrm{target}$ 通过 $\mathrm{report}$ 因子分解当且仅当报告与目标界面对齐：
     $$
     \mathrm{Refines}(\mathrm{target}, \mathrm{report}) \iff \mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target});
     $$
   - **一般范围保持而救度目标丢失的显式见证**：在状态空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上，存在两级报告 $\mathrm{reportB} = \mathrm{id}$、$\mathrm{reportC} = \mathrm{Prod.fst}$ 以及范围概念 $\mathrm{scope} = \mathrm{Prod.fst}$、目标概念 $\mathrm{target} = \mathrm{Prod.snd}$，使得 $\mathrm{Refines}(\mathrm{target}, \mathrm{reportB})$ 且 $\mathrm{Refines}(\mathrm{scope}, \mathrm{reportC})$，但 $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$。
2. **历史声誉对可信度预测的充分性判据与碰撞阻断**（`reputation_sufficiency_criterion`）：设历史映射为 $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$，评分规则为 $\mathrm{score} : \mathrm{History} \to \mathrm{Score}$，真实可信度为 $\mathrm{trustworthiness} : X \to \mathrm{Trustworthiness}$，记历史声誉为 $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$。则：
   - 存在声誉预测器 $\mathrm{predictor} : \mathrm{Score} \to \mathrm{TargetImage}(\mathrm{trustworthiness})$ 逐点恢复每个状态的真实可信度，当且仅当规范目标读出精化于声誉：
     $$
     \Bigl(\exists \mathrm{predictor},\; \forall x \in X,\; \bigl(\mathrm{predictor}(\mathrm{reputation}(x))\bigr).1 = \mathrm{trustworthiness}(x)\Bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}),\, \mathrm{reputation}\bigr);
     $$
   - 若存在碰撞点对 $x, y \in X$ 使得 $\mathrm{reputation}(x) = \mathrm{reputation}(y)$ 而 $\mathrm{trustworthiness}(x) \neq \mathrm{trustworthiness}(y)$，则规范目标读出无法精化于声誉，且两者的等价核严格不等：$\mathrm{Setoid.ker}(\mathrm{reputation}) \neq \mathrm{Setoid.ker}(\mathrm{trustworthiness})$。
:::

::: proof
第一部分第 1 款直接调用概念精化关系的传递律 `refinement_transitive`；第 2 款在非空目标类型下应用 `Function.factorsThrough_iff`，将存在因子映射 $\mathrm{target} = f \circ \mathrm{report}$ 等价转化为纤维上恒定 $\mathrm{InterfacesAlign}$；第 3 款在 $\mathrm{Bool} \times \mathrm{Bool}$ 上取第一坐标投影 $\mathrm{reportC}(a,b) = a$ 与第二坐标目标 $\mathrm{target}(a,b) = b$，由于点对 $(\mathrm{false}, \mathrm{false})$ 与 $(\mathrm{false}, \mathrm{true})$ 在 $\mathrm{reportC}$ 下同取 $\mathrm{false}$ 而在 $\mathrm{target}$ 下分别为 $\mathrm{false} \neq \mathrm{true}$，故 $\mathrm{target}$ 不能通过 $\mathrm{reportC}$ 分解。第二部分前半段通过子类型值域 $\mathrm{TargetImage}(\mathrm{trustworthiness})$ 的外延相等性 `Subtype.ext`，验证逐点预测等式与规范目标读出合成式 $\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}) = \mathrm{predictor} \circ \mathrm{reputation}$ 的双向互推；后半段在碰撞点对 $(x,y)$ 上调用 `judgment_relative_analogy_criterion` 证伪精化关系，并由 $(x,y) \in \mathrm{Setoid.ker}(\mathrm{reputation})$ 但 $(x,y) \notin \mathrm{Setoid.ker}(\mathrm{trustworthiness})$ 证得两等价核不等。完整证明由 Lean 内核检查。
:::

---

## 5.4 仪文字句碰撞与三阶见证链手算算例及文献考据

我们在四态空间 $\mathrm{Bool} \times \mathrm{Bool}$ 上给出一个具体的手算算例，同时展示“外在礼仪界面碰撞导致未来义务契约不完备”与“三阶见证传承链保持一般教门范围却丢失核心心印目标”的精确机制（参见 [@ex-relig-ch05-letter-vs-spirit-and-testimony-chain]）。

::: {#ex-relig-ch05-letter-vs-spirit-and-testimony-chain .example title="Bool × Bool 上的仪文字句碰撞与三阶见证链失配手算算例"}
设修行或立约主体的状态空间为 $X = \mathrm{Bool} \times \mathrm{Bool} = \{(0,0), (0,1), (1,0), (1,1)\}$，其中每个状态写作 $x = (a, b)$：第一坐标 $a \in \{0, 1\}$ 表示**外在可见的礼仪合范性或教门归属范围**（$\mathrm{scope}(a,b) = a$），第二坐标 $b \in \{0, 1\}$ 表示**内在真实的立约诚意与解脱心印**（$\mathrm{target}(a,b) = b$）。

考察三阶传承链 $A \to B \to C$：源头亲证态 $A$ 拥有完整状态 $(a,b)$；初级完备记录 $B$ 通过恒等读出 $\mathrm{reportB}(a,b) = (a,b)$ 保存内外双坐标；而次级外在简报或历史声誉评分 $C$ 仅按外在礼仪表现打分，取投影读出 $\mathrm{reportC}(a,b) = q(a,b) = a$。四个状态在各级界面下的读出与义务核验如下表所示：

| 状态 $x = (a, b)$ | 初级完备见证 $\mathrm{reportB}(x)$ | 外在礼仪/声誉界面 $q(x) = \mathrm{reportC}(x)$ | 教门范围 $\mathrm{scope}(x) = a$ | 核心救度义务/目标 $\mathrm{target}(x) = b$ | 碰撞分离义务 $\mathrm{collisionObligation}(1,1)(x)$ | 契约与见证审计诊断（MODEL） |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, 0)$ | $(0, 0)$ | $0$ | $0$ | $0$ | $0$（$\mathrm{false}$） | 外在失仪且内在未证 |
| $(0, 1)$ | $(0, 1)$ | $0$ | $0$ | $1$ | $0$（$\mathrm{false}$） | 外相未显而内具诚意（与 $(0,0)$ 礼仪碰撞） |
| $(1, 0)$ | $(1, 0)$ | **$1$** | $1$ | **$0$** | **$0$（$\mathrm{false}$）** | **法利赛式伪善：外在合仪 $a=1$ 而内无诚意 $b=0$** |
| $(1, 1)$ | $(1, 1)$ | **$1$** | $1$ | **$1$** | **$1$（$\mathrm{true}$）** | **身心合一持守：外在合仪 $a=1$ 且内具诚意 $b=1$** |

手算核验两条核心结论：

1. **仪文字句契约的不完备性**：比较状态 $x_1 = (1, 1)$ 与 $x_2 = (1, 0)$。两者在外在礼仪与历史声誉界面上发生严格碰撞：$q(1,1) = 1 = q(1,0)$。然而，它们的真实内在义务截然相反：$\mathrm{target}(1,1) = 1 \neq 0 = \mathrm{target}(1,0)$，且针对 $(1,1)$ 的碰撞分离义务满足 $\mathrm{collisionObligation}(1,1)(1,1) = 1 \neq 0 = \mathrm{collisionObligation}(1,1)(1,0)$。根据 `verification_collision_contract_incomplete` 与 `reputation_sufficiency_criterion`，由于任何外在契约 $\mathrm{contract} : \mathrm{Bool} \to \mathrm{Bool}$ 在输入 $1$ 上只能输出唯一固定值 $\mathrm{contract}(1)$，它绝不可能同时等于 $\mathrm{target}(1,1)=1$ 与 $\mathrm{target}(1,0)=0$，且声誉等价核 $\mathrm{ker}(q) = \{((a,b),(a',b')) \mid a=a'\}$ 与目标等价核 $\mathrm{ker}(\mathrm{target}) = \{((a,b),(a',b')) \mid b=b'\}$ 严格不等。
2. **三阶见证链的范围—目标分离**：在见证链 $X \xrightarrow{\mathrm{reportB}} \mathrm{Bool}\times\mathrm{Bool} \xrightarrow{\mathrm{Prod.fst}} \mathrm{Bool}$ 中，一般教门范围 $\mathrm{scope}(a,b) = a$ 精确通过 $\mathrm{reportC}$ 因子分解（$\mathrm{scope} = \mathrm{id} \circ \mathrm{reportC}$），因此外在宗派谱系得以无损传承；但核心解脱目标 $\mathrm{target}(a,b) = b$ 在 $\mathrm{reportC}$ 的纤维 $q^{-1}(1) = \{(1,0), (1,1)\}$ 上不恒定（违反 `InterfacesAlign`），导致 $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$——若后世徒众仅凭外在简报 $\mathrm{reportC}$ 作字面查表拷贝（`tableCopy`），虽能维持宗派形式零偏差，却彻底遗失了第二坐标的活句心印。
:::

算例第 2 条的见证链也可以放到同样的四个状态上看。

::: {.viz src="covenant-testimony" preset="relay" height="500"}
**见证链保住范围，丢了目标。** $\mathrm{reportB}(a, b) = (a, b)$ 完整记录，$\mathrm{reportC}(a, b) = a$ 只记外在合仪。范围 $\mathrm{scope} = a$ 经 $\mathrm{reportC}$ 分解；目标 $\mathrm{target} = b$ 经 $\mathrm{reportB}$ 分解，却在纤维 $\{(1,0), (1,1)\}$ 上不恒定，所以不经 $\mathrm{reportC}$ 分解。右栏的“见证链”一行给出这三项判定。
:::

::: {#rem-relig-ch05-aquinas-covenant-and-raft-parable .remark title="文献考据与模型边界：圣经盟约神学、阿奎那誓愿论与佛教筏喻"}
本章对盟约、誓愿、经典查表与见证信靠的形式化分析，严格区分了古典宗教文献与概念动力学定理的职责边界：

1. **希伯来盟约与阿奎那誓愿神学**：希伯来圣经中的“盟约（*berīt*）”与《耶利米书》31:31–34 的“新约（New Covenant）”核心在于将外在石版条文转化为内在心志结构（“我要将我的律法放在他们里面，写在他们心上”）；托马斯·阿奎那在《神学大全》（*Summa Theologiae* II-II, q. 88, a. 1–12）中将誓愿（*votum*）界定为向神作出的关乎更善之事的理性承诺，并详细讨论了普遍誓愿与特定处境义务之间的精化与豁免边界。
2. **大乘菩萨誓愿与佛教“筏喻”**：大乘佛教的菩萨誓愿（*praṇidhāna*）在《华严经·普贤行愿品》与寂天《入菩萨行论》中体现为假设域无限扩张（普覆一切众生界）的契约精化；而巴利三藏《中部》第 22 经《蛇喻经》（*Alagaddūpama Sutta*）与鸠摩罗什译《金刚般若波罗蜜经》（“知我说法，如筏喻者；法尚应舍，何况非法”）则深刻揭示了执着字面教条（`tableCopy`）对当下非预见性般若活句的窒息。
3. **形式化定理与模型分界**：在 Lean 4 内核中，`strong_contract_refines_weak`、`nonfaithful_interface_future_incomplete`、`verification_collision_contract_incomplete`、`lookup_copy_zero_loss_and_nonanticipating_failure`、`typed_trust_composes_iff_interfaces_align` 与 `reputation_sufficiency_criterion` 是关于集合包含、函数单射因子分解、有限集求和依赖闭集与等价核商映射的普遍数学定理。将它们映射于盟约精化、仪文字句不完备、经典筏喻及师徒见证链，构成了显式声明的比较神学结构模型（**MODEL**）。
:::

本章与两个分节的四个有限算例放在同一个实验里，可以随时切换对照：

::: {.viz src="covenant-testimony" height="500"}
**盟约与见证实验。** 四个场景对应四个有限算例：“誓愿”与“终态”是分节 5.1 的三阶誓愿账本与同终态的两条历史，“界面”是 5.4 节 $\mathrm{Bool} \times \mathrm{Bool}$ 上的仪文界面与见证链，“溯源”是分节 5.2 的三路见证图与伪本准入。每张卡把实验放到正文讲到的那一步；右栏的数都由页面在有限模型上逐一算出，绿色框只列本章各节引用的 Lean 定理，神学读法标为模型诠释。
:::

在接下来的两个分节中，我们将把本章的总纲展开为两项深入的专题形式化研究：在 [5.1 希伯来圣经盟约传统、阿奎那誓愿神学与单调契约精化](ch05-s01-biblical-covenant-refinement-and-vow-binding.md) 中，我们结合希伯来圣经盟约（*berīt*）、阿奎那《神学大全》（II-II, q. 88）的誓愿论（*votum*）与大乘菩萨四弘誓愿（*praṇidhāna*），证明追加式誓愿账本的单调自约束定理（[@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]）、同物理终态下的承诺规范状态并泛性质与历史敏感评价不可约定理（[@thm-rel-ch05-s01-normative-join-and-history-irreducibility]），以及非忠实仪文界面的未来义务不完备性与当下同意边界（[@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit]）；在 [5.2 见证传承链、信靠认知风险有界性与多源信任复合](ch05-s02-apostolic-testimony-chains-and-fiduciary-trust.md) 中，我们结合奥古斯丁《论信之有益》、纽曼《信仰赞同论》以及使徒传承（*paradosis*）、圣训传述链（*isnād*）与佛典结集传统，证明同内容异溯源准入反例与追加式日志单调性（[@thm-rel-ch05-s02-typed-trust-and-provenance-admission]）、无环溯源图的截断—击中韧性对偶与共同溯源阈值坍缩定理（[@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]），以及传述人声誉充分性与受托违规的审计日志可强制性判据（[@thm-rel-ch05-s02-reputation-and-audit-enforceability]）。

既然盟约与誓愿指向跨越历史时间的伦理与救度承诺，当立约共同体或修行者在历史中遭遇深重的无辜苦难、盟约破裂与不可逆丧失时，宗教传统所应许的“救赎”与“末世复原”究竟意味着什么？用一笔同等的功利效用赔偿（Compensation）去替代逝去的独特生命，能否算作真正的复原（Restoration）？这就将我们引向全书的收官主章——第六章：神义论、补偿与末世复原。
