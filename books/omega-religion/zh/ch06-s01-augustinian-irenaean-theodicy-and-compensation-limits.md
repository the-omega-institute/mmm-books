# 6.1 奥古斯丁与爱任纽神义论、功能效用补偿与不可抹除创伤残差

在第六章导论中，我们提出了一个贯穿比较宗教学与形式化神学的核心追问：面对历史中的无辜苦难与不可逆丧失，宗教传统所许诺的“救赎”究竟是标量效用账本上的**功能补偿（Functional Compensation）**，还是对具体受苦者与破裂关系本身的**个体同一性复原（Identity Restoration）**？本节深入神义论（Theodicy）的两大古典范式——**奥古斯丁（Augustine）的善之匮乏与自由意志神义论**、**爱任纽（Irenaeus）与约翰·希克（John Hick）的灵魂塑造（Soul-Making）神义论**，以及**莱布尼茨（G. W. Leibniz）的全局效用最优化神义论**，在概念动力学中严格证明功能补偿与同一性复原的结构不对称性，并导出创伤残差回滚的单射充要判据。

在宗教思想史上，神义论的第一重张力爆发于《约伯记》：约伯的三位朋友（以利法、比勒达、琐法）坚持一套封闭的“道德报应律”，断言外在苦难必然由受苦者自身的可控罪责所引起；而《约伯记》全书首先彻底否定了这种抹杀“道德运气（Moral Luck）”裂隙的机械折算，继而在尾声（42:10–17）留下了著名的诠释难题——即便约伯获得了双倍的牛羊财产与新生的十名儿女（宏观功利分值完全恢复甚至翻倍），先前在狂风中死去的十名独特儿女本身并未因此被复原。神义论的第二重张力则体现在基督教神学传统内部的两条主线之间：奥古斯丁在《忏悔录》（VII.12）、《手册》（*Enchiridion* 11–14）与《上帝之城》（XI–XII）中将恶界定为“善的匮乏（*privatio boni*）”，并将道德评价锚定于主体的自由意志控制（*liberum arbitrium*）；而里昂的爱任纽在《驳异端》（*Adversus Haereses* IV.37–39）中提出的教育学视野（后由约翰·希克在 1966 年《恶与仁爱之神》*Evil and the God of Love* 中系统重构为“灵魂塑造神义论”）则将世间磨难视为不完备受造物逐步消除缺陷、迈向灵性成熟的有限步修复过程。到了近代，莱布尼茨在 1710 年《神义论》（*Essais de Théodicée*）中更试图把两种不同神学维度的价值合并为单一标量效用泛函，声称现实世界在全局期望效用上达到了唯一最优。

本节通过概念动力学与信息熵的八条经 Lean 内核验证的定理，对上述四大神义论命题作出一一对应的结构审计：第一，证明同一性复原单向蕴涵功能补偿而逆命题严格不成立，精确回滚原始生命状态当且仅当“更新态与记忆日志的概念并”保持单射，并给出确定性更新单步熵损失的精确公式；第二，证明爱任纽—希克式有限缺陷修复在单调不引入新缺陷且严格缩减非空缺陷集时的有限步终止定理，同时证明当一切内在允许行动都保持被评价概念不变时，单步内在行动绝无可能达成期望救济；第三，给出道德运气不存在性的控制下降充要判据，并证明在多教义维度下，仅改变正比例标度权重即可逆转莱布尼茨式的全局期望效用最优排序。

---

## 6.1.1 传记同一性、联合记忆回滚、有限缺陷修复与多维效用标度的形式定义

为了把《约伯记》、奥古斯丁、爱任纽与莱布尼茨的论证置于统一的形式框架下，我们在状态空间 $X$ 上区分四种核心映射：个体的**具体传记同一性读出** $\mathrm{identity}$ 与粗粒化的**标量功能效用读出** $\mathrm{value}$；创伤后的**外部状态更新** $U : X \to Y$ 与**创伤记忆日志** $L : X \to M$ 的联合记录；爱任纽式灵魂塑造过程中的**有限缺陷集修复算子**；以及奥古斯丁自由意志责任论中的**可控性读出** $\mathrm{control}$ 与**道德评价读出** $\mathrm{evaluation}$。下面给出本节的核心形式化定义（参见 [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale]）。

::: {.definition #def-rel-ch06-s01-theodicy-compensation-rollback-and-scale title="传记同一性复原、功能补偿、联合记忆回滚、有限缺陷修复与道德运气控制判据"}
在神义论、创伤修复与价值标度聚合的形式化模型（**MODEL**）中，定义以下四组核心结构：

1. **传记同一性复原与标量功能效用补偿**：设生命与关系状态空间为 $X$，不可替代的传记同一性概念为 $\mathrm{identity} : \mathrm{Concept}(X, \mathrm{IdentityValue})$，标量或粗粒化功能效用概念为 $\mathrm{value} : \mathrm{Concept}(X, \mathrm{FunctionalValue})$，且功能效用由身份决定（$\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$）。在创伤变换 $\mathrm{harm} : X \to X$ 与修复变换 $\mathrm{repair} : X \to X$ 下，若 $\forall x \in X,\, \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$，称实现**传记同一性复原**；若仅满足 $\forall x \in X,\, \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)$，称仅实现**功能效用补偿**。
2. **创伤更新与记忆日志的联合回滚（Exact Rollback via Joint Record）**：设非空原始状态空间为 $X$，创伤或历史演化后的当前可见状态映射为 $U : X \to Y$，保留的传记记忆或历史见证日志映射为 $L : X \to M$。两者的联合记录定义为概念并 $\mathrm{conceptJoin}(U, L) : X \to Y \times M$。若存在回滚恢复映射 $R : Y \times M \to X$ 使得 $\forall x \in X,\, R(\mathrm{conceptJoin}(U, L)(x)) = x$，称系统具备**精确全态回滚能力**。
3. **爱任纽式有限缺陷集修复与不变概念救济阻断**：在有限缺陷类型 $D$ 的幂集上，设缺陷演化序列为 $D_n \subseteq D$（对应迭代修复算子作用）。若每一步修复不引入任何新缺陷且对一切非空缺陷集严格产生变化，称其为**单调进展缺陷修复**。另设状态空间 $\mathrm{State}$ 上的允许行动集为 $\mathrm{allowed} \subseteq \mathrm{Action}$，一步转移为 $\mathrm{step} : \mathrm{Action} \to \mathrm{State} \to \mathrm{State}$，核心境遇概念为 $\mathrm{concept} : \mathrm{State} \to \mathrm{ConceptValue}$，价值裁定为 $\mathrm{evaluate} : \mathrm{ConceptValue} \to \mathrm{Outcome}$。
4. **自由意志控制原则（Control Principle）与道德运气见证（Moral-Luck Witness）**：在有限非空状态空间 $X$ 上，设主体的自由意志可控读出为 $\mathrm{control} : X \to B$，道德或报应评价读出为 $\mathrm{evaluation} : X \to L$。若 $\mathrm{evaluation}$ 通过 $\mathrm{control}$ 因子分解，称满足**控制原则**（$\mathrm{ControlPrinciple}(\mathrm{control}, \mathrm{evaluation})$）；若存在两个状态 $x, y \in X$ 具有相同的可控意志表现 $\mathrm{control}(x) = \mathrm{control}(y)$ 却遭受不同的评价 $\mathrm{evaluation}(x) \neq \mathrm{evaluation}(y)$，称存在**道德运气见证**（$\mathrm{MoralLuckWitness}(\mathrm{control}, \mathrm{evaluation})$）。

:::

---

## 6.1.2 复原—补偿不对称性、联合记忆回滚单射判据与创伤残差定理

[@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale] 的第一与第二项结构，直接揭示了为什么《约伯记》尾声的世俗财物翻倍不能被等同于末世复活论的完全救赎：

首先，`identity_restoration_implies_compensation_with_converse_countermodel` 从逻辑上锁定了复原与补偿的单向不对称性：由于功能效用 $\mathrm{value}$ 通过传记身份 $\mathrm{identity}$ 因子分解，任何真正复原了逝去者或破裂关系身份的修复（$\mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)$），必然自动恢复其全部功能效用；但反过来，如果评价体系只盯住粗粒化的总体效用分值（如常值读出 $\mathrm{Bool} \to \mathrm{Unit}$），那么当创伤 $\mathrm{harm} = \mathrm{Bool.not}$ 彻底翻转或抹杀了具体个体的身份而修复 $\mathrm{repair} = \mathrm{id}$ 毫无作为时，效用账本依然显示“零损失（已完全补偿）”，而传记同一性却留下了不可抹除的创伤残差！

其次，在什么条件下，经历深重历史创伤后的个体或共同体能够被**精确无损地回滚恢复（Exact Rollback）**到其原始真实身份 $x \in X$？定理 `exact_rollback_iff_joint_record_injective` 与 `target_recovery_criterion` 给出了充要判据：存在从创伤后状态 $U(x)$ 与记忆日志 $L(x)$ 恢复原始状态 $x$ 的总回滚映射 $R : Y \times M \to X$，**当且仅当联合记录映射 $\mathrm{conceptJoin}(U, L) : X \to Y \times M$ 是单射**（等价于联合记录关于恒等目标的缺陷关系 $\mathrm{defectRelation}$ 为空集）。换言之，一旦创伤既摧毁了当下外在状态 $U$ 的区分，又抹除了传记记忆日志 $L$ 中的差异，使得两个不同的生命历史在 $(U, L)$ 下发生碰撞，任何仅靠世俗余留痕迹与残缺记忆的内在修复都不可能找回原有的独特生命——除非有超越性的神圣记忆（如《玛拉基书》3:16 的“纪念册”或阿赖耶识不失不坏的种子记录）将联合记录补足为单射（参见 [@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity]）。

第三，这一残差可以定量。定理 `deterministic_entropy_step`（**`LEAN ✓`**）证明：确定性更新每走一步，状态分布的香农熵恰好减少 $H(X_t \mid X_{t+1})$，即只看见更新后状态时，对更新前状态仍然剩下的不确定性；这一损失非负，并且等于零当且仅当更新在当前分布的支撑集上单射。因此，只要创伤把两个都有正概率的不同生命状态合并为同一状态，熵损失就严格为正，仅凭更新后的状态无法消除这部分不确定性，必须另有记录补足。熵在这里只度量状态分布的信息量，并不是对苦难轻重的伦理度量（`MODEL`）。

::: {.theorem #thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity title="同一性复原与功能补偿严格不对称、联合记忆回滚单射判据、目标缺陷清零与确定性更新熵损失定理" lean="D5/S3/ConceptDynamics/Restoration/RestorationCompensationAsymmetry.identity_restoration_implies_compensation_with_converse_countermodel D5/S3/ConceptDynamics/Reversibility/ExactRollbackInjectivityCriterion.exact_rollback_iff_joint_record_injective D5/S3/ConceptDynamics/Restoration/TargetRecoveryCriterion.target_recovery_criterion D5/S3/Entropy/Forgetting/DeterministicEntropyStep.deterministic_entropy_step"}
在 [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale] 的创伤修复与回滚模型中，以下四条严格定理成立：

1. **传记同一性复原对功能效用补偿的单向蕴涵与逆向反例**（`identity_restoration_implies_compensation_with_converse_countermodel`）：对任意满足 $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ 的概念对与变换 $\mathrm{harm}, \mathrm{repair} : X \to X$，同一性复原必然蕴涵功能效用补偿：
   $$
   \bigl(\forall x \in X,\; \mathrm{identity}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{identity}(x)\bigr) \implies \bigl(\forall x \in X,\; \mathrm{value}(\mathrm{repair}(\mathrm{harm}(x))) = \mathrm{value}(x)\bigr);
   $$
   而在 $X = \mathrm{Bool}$ 上取 $\mathrm{counterIdentity} = \mathrm{id}$、常值效用 $\mathrm{counterValue} : \mathrm{Bool} \to \mathrm{Unit}$、翻转创伤 $\mathrm{counterHarm} = \mathrm{Bool.not}$ 与恒等修复 $\mathrm{counterRepair} = \mathrm{id}$，则处处满足功能补偿，但传记同一性复原在每一点处均失败。
2. **创伤更新与记忆日志的精确回滚单射充要律**（`exact_rollback_iff_joint_record_injective`）：在非空原始状态空间 $X$ 上，给定状态更新映射 $U : X \to Y$ 与记忆日志映射 $L : X \to M$，存在总回滚恢复映射逐点复原每个原始状态，当且仅当联合记录映射是单射：
   $$
   \Bigl(\exists R : Y \times M \to X,\; \forall x \in X,\; R\bigl(\mathrm{conceptJoin}(U, L)(x)\bigr) = x\Bigr) \iff \mathrm{Function.Injective}\bigl(\mathrm{conceptJoin}(U, L)\bigr).
   $$
3. **过程读出的目标恢复与零创伤缺陷等价判据**（`target_recovery_criterion`）：在非空状态空间 $X$ 上，目标 $\mathrm{target} : \mathrm{Concept}(X, \mathrm{Target})$ 能从过程读出 $\mathrm{process} : \mathrm{Concept}(X, \mathrm{ProcessState})$ 中被精确恢复，当且仅当 $\mathrm{target}$ 在 $\mathrm{process}$ 的每个纤维上恒定，亦当且仅当目标缺陷关系为空集：
   $$
   \bigl(\exists \mathrm{recover},\; \mathrm{target} = \mathrm{recover} \circ \mathrm{process}\bigr) \iff \mathrm{defectRelation}(\mathrm{process}, \mathrm{target}) = \emptyset.
   $$
4. **确定性更新的单步熵损失与支撑集单射判据**（`deterministic_entropy_step`）：设 $Y$ 为有限类型，$\mathrm{update} : Y \to Y$，初始分布 $p_0 : Y \to \mathbb{R}$ 非负且总和为 $1$。记 $p_t$ 为 $p_0$ 经 $\mathrm{update}$ 前推 $t$ 次所得的分布，$J_t(y', y) = p_t(y)\,[\mathrm{update}(y) = y']$ 为 $(X_{t+1}, X_t)$ 的联合分布，$H(X_t \mid X_{t+1})$ 为 $J_t$ 以第一坐标为条件的条件熵（单位为奈特），$H$ 为香农熵。则对一切 $t \in \mathbb{N}$：
   $$
   H(p_t) - H(p_{t+1}) = H(X_t \mid X_{t+1}) \ \land\ 0 \le H(X_t \mid X_{t+1}) \ \land\ \Bigl(H(p_t) - H(p_{t+1}) = 0 \iff \mathrm{Set.InjOn}\bigl(\mathrm{update},\ \{y \mid p_t(y) \neq 0\}\bigr)\Bigr).
   $$

:::

::: {.proof}
第 (1) 款正向由 $\mathrm{Refines}(\mathrm{value}, \mathrm{identity})$ 提取因子函数 $f$ 使 $\mathrm{value} = f \circ \mathrm{identity}$，两边对身份复原等式作用 $f$ 即得效用相等；逆向反例在 $x = \mathrm{false}$ 处求值得 $\mathrm{id}(\neg\mathrm{false}) = \mathrm{true} \neq \mathrm{false}$，由 `Bool.false_ne_true` 证伪。第 (2) 款正向：若存在左逆 $R$ 使 $R(\mathrm{conceptJoin}(U, L)(x)) = x$，则对任意满足 $\mathrm{conceptJoin}(U, L)(x_1) = \mathrm{conceptJoin}(U, L)(x_2)$ 的点对，两边作用 $R$ 立得 $x_1 = x_2$，故为单射；反向：当非空域 $X$ 上的映射 $\mathrm{conceptJoin}(U, L)$ 为单射时，直接由 `Function.injective_iff_hasLeftInverse` 构造左逆回滚映射 $R$。第 (3) 款由非空域上的可回答性判据 `answerability_criterion` 直接建立因子分解、纤维恒定与 $\mathrm{defectRelation} = \emptyset$ 的等价。第 (4) 款的等式取自仓库定理 `deterministic_trajectory_entropy_telescoping` 的单步部分：$J_t$ 的第一坐标边缘分布就是 $p_{t+1}$，整体熵等于 $H(p_t)$（图支撑联合分布与 $p_t$ 逐点对应），由熵链式法则即得 $H(p_t) = H(p_{t+1}) + H(X_t \mid X_{t+1})$；非负性来自条件熵非负；等号成立的判据调用前推熵相等当且仅当在支撑集上单射的引理 `pushforward_entropy_eq_iff_injective_on_support`。完整证明由 Lean 内核检查。
:::

---

## 6.1.3 爱任纽—希克灵魂塑造的有限步终止与内在不变概念的救济阻断

接下来我们审视爱任纽（*Adversus Haereses* IV.37–39）与约翰·希克（*Evil and the God of Love*）的**灵魂塑造（Soul-Making）神义论**：如果把受造界在历史中的磨难与修持视为逐步克服灵性缺陷的教化过程，这一过程在什么条件下必然在有限步内终止于零缺陷状态？反之，在什么条件下，仅靠受造物在既有堕落或苦难视域内的内在行动（Immanent Actions），永远无法实现自我救济？

定理 `finite_defect_repairs_terminate` 与 `invariant_concept_precludes_outcome_remedy` 划定了灵魂塑造神义论的精确成败边界：一方面，在有限缺陷集 $D$ 上，如果每一步灵性教化或修持都不引入新的缺陷（单调不增）且对任何非空缺陷集都能切实消除至少一项缺陷，则缺陷集必定在不超过初始缺陷基数 $|D_0|$ 的有限步数内彻底清零（$D_k = \emptyset$）。另一方面，如果主体被困在某种深层结构性困境中（如奥古斯丁所论原罪束缚下的意志无能，或佛教所论无明漏种未破的轮回态势），使得主体当前一切允许的原子行动 $a \in \mathrm{allowed}$ 都无法改变被评估的核心境遇概念（$\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$），那么**任何允许的一步内在行动都绝无可能达到不同于当前苦难结局的期望救济状态**——此时必须引入突破既有不变概念核的恩典干预或出世间转依（参见 [@thm-rel-ch06-s01-defect-termination-and-remedy-obstruction]）。

::: {.theorem #thm-rel-ch06-s01-defect-termination-and-remedy-obstruction title="爱任纽式有限缺陷修复的有限步终止律与不变概念下的内在救济阻断定理" lean="D5/S3/ConceptDynamics/Termination/FiniteDefectTermination.finite_defect_repairs_terminate D5/S3/ConceptDynamics/Control/InvariantConceptPrecludesOutcomeRemedy.invariant_concept_precludes_outcome_remedy"}
在 [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale] 的缺陷修复与行动控制模型中，以下三条严格性质成立：

1. **有限缺陷单调修复的有限步终止定理**（`finite_defect_repairs_terminate`）：在有限类型 $D$ 的子集演化中，设每一步修复算子均不引入新缺陷（$D_{n+1} \subseteq D_n$），且对一切非空缺陷集均产生严格改变（$D_n \neq \emptyset \implies D_{n+1} \neq D_n$），则必存在不超过初始缺陷集基数 $|D_0|$ 的阶段使缺陷集彻底清零：
   $$
   \exists k \le |D_0|,\quad D_k = \emptyset.
   $$
2. **核心概念不变性下的评估结果恒定律**（`invariant_concept_precludes_outcome_remedy`，前半部分）：设在当前实际状态 $\mathrm{actual} \in \mathrm{State}$ 下，每个允许行动 $a \in \mathrm{allowed}$ 均保持被评估的概念读出不变（$\forall a \in \mathrm{allowed},\, \mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$），则对一切允许行动 $a \in \mathrm{allowed}$，行动后的评估结果恒等于当前结果：$\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$。
3. **核心概念不变性对一步内在救济的绝对阻断**（`invariant_concept_precludes_outcome_remedy`，后半部分）：在上述概念不变前提下，对任意不同于当前评估结果的期望救济目标，不存在任何允许行动能达成该救济：
   $$
   \forall \mathrm{desired} \neq \mathrm{evaluate}\bigl(\mathrm{concept}(\mathrm{actual})\bigr),\quad \neg\exists a \in \mathrm{allowed},\; \mathrm{evaluate}\bigl(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))\bigr) = \mathrm{desired}.
   $$

:::

::: {.proof}
第 (1) 款对初始有限缺陷集 $D_0$ 的基数 $|D_0| \in \mathbb{N}$ 作强归纳：若 $D_0 = \emptyset$，取 $k = 0$ 即成立；若 $D_0 \neq \emptyset$，由不引入新缺陷 $D_1 \subseteq D_0$ 与非空必改变 $D_1 \neq D_0$ 可知 $D_1 \subset D_0$ 为真子集，故有限集基数严格递减 $|D_1| < |D_0|$，对 $D_1$ 应用归纳假设即得在至多 $|D_0|$ 步内到达 $\emptyset$。第 (2) 款直接对假设等式 $\mathrm{concept}(\mathrm{step}(a, \mathrm{actual})) = \mathrm{concept}(\mathrm{actual})$ 两边作用函数 $\mathrm{evaluate}$。第 (3) 款若存在 $a \in \mathrm{allowed}$ 使 $\mathrm{evaluate}(\mathrm{concept}(\mathrm{step}(a, \mathrm{actual}))) = \mathrm{desired}$，代入第 (2) 款恒等式即得 $\mathrm{evaluate}(\mathrm{concept}(\mathrm{actual})) = \mathrm{desired}$，与前提 $\mathrm{desired} \neq \mathrm{evaluate}(\mathrm{concept}(\mathrm{actual}))$ 直接矛盾。完整证明由 Lean 内核检查。
:::

---

## 6.1.4 道德运气控制下降判据与莱布尼茨多维效用标度的非唯一性

最后，我们从形式上裁决《约伯记》对机械报应论的批判以及莱布尼茨《神义论》全局标量效用折算的内在脆弱性。

在《约伯记》中，约伯三友的核心教条是“受苦或蒙福的评价 $\mathrm{evaluation}(x)$ 完全由受苦者自身的可控道德意志 $\mathrm{control}(x)$ 所决定（即满足控制原则 $\mathrm{ControlPrinciple}$）”。定理 `moral_luck_descent_iff` 证明：在有限非空状态空间上，评价读出能通过控制读出因子分解，**当且仅当系统中不存在任何道德运气见证（$\neg\mathrm{MoralLuckWitness}$）**。只要现实世界中存在两个在自由意志可控敬虔度上完全相同（如《约伯记》1:1 认证约伯“完全正直，敬畏神，远离恶事”，与平安顺遂的义人具有相同的 $\mathrm{control}$ 值）、却在历史境遇评价或苦难降临上截然不同的状态，任何把苦难直接逆推为个体隐秘罪责的报应公式都会在数学上崩溃。

更进一步，当莱布尼茨式的理性神义论试图把两个不可通约的神学价值维度（例如教义维度 $\mathrm{doctrine} = \mathrm{true}$ 代表“彰显公义与自由意志秩序”，$\mathrm{doctrine} = \mathrm{false}$ 代表“免除受造物剧烈苦痛”）按等权重聚合为单一标量期望效用时，`normative_scale_choice_nonuniqueness` 证明了一个深刻的标度非唯一性定理：**在完全保持每一个单一教义维度内部严格偏好序不变的前提下，仅仅改变两个正实数效用标度因子 $(\alpha, \beta)$，就能使全局期望效用对两个候选创世或治理行动（$\mathrm{action} = \mathrm{true}$ vs $\mathrm{action} = \mathrm{false}$）的最优排序发生彻底翻转**（参见 [@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness]）。

::: {.theorem #thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness title="道德运气控制下降充要判据与多教义效用标度选择的全局最优逆转定理" lean="D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff D5/S3/ConceptDynamics/DecisionValueScale/NormativeScaleChoiceNonuniqueness.normative_scale_choice_nonuniqueness"}
在 [@def-rel-ch06-s01-theodicy-compensation-rollback-and-scale] 的责任控制与多维效用聚合模型中，以下三条严格性质成立：

1. **控制原则与无道德运气见证的充要等价律**（`moral_luck_descent_iff`）：在有限非空状态空间 $X$ 及有限值域 $B, L$ 上，评价映射 $\mathrm{evaluation} : X \to L$ 通过自由意志控制映射 $\mathrm{control} : X \to B$ 因子分解，当且仅当不存在同控制异评价的道德运气见证对：
   $$
   \mathrm{ControlPrinciple}(\mathrm{control},\, \mathrm{evaluation}) \iff \neg\mathrm{MoralLuckWitness}(\mathrm{control},\, \mathrm{evaluation}).
   $$
2. **双教义维度下正效用标度变换的单维偏好序保持律**（`normative_scale_choice_nonuniqueness`，前半部分）：在等权重（$p(\mathrm{true}) = p(\mathrm{false}) = 1/2$）的双教义维度 $\mathrm{doctrine} \in \mathrm{Bool}$ 与双行动 $\mathrm{action} \in \mathrm{Bool}$ 模型中，设效用矩阵为 $u(\alpha, \beta)(\mathrm{true}, \mathrm{true}) = \alpha$、$u(\alpha, \beta)(\mathrm{false}, \mathrm{false}) = \beta$、其余项为 $0$，则存在两组严格为正的标度参数 $(\alpha_1, \beta_1)$ 与 $(\alpha_2, \beta_2)$，在每一个单一教义维度 $d \in \mathrm{Bool}$ 内部诱导完全相同的严格偏好序：
   $$
   \forall d, a_L, a_R \in \mathrm{Bool},\quad u(\alpha_1, \beta_1)(d, a_L) > u(\alpha_1, \beta_1)(d, a_R) \iff u(\alpha_2, \beta_2)(d, a_L) > u(\alpha_2, \beta_2)(d, a_R).
   $$
3. **正效用标度变换对全局期望效用最优排序的逆转律**（`normative_scale_choice_nonuniqueness`，后半部分）：对于上述保持各维内部严格序的两组正标度参数 $(\alpha_1, \beta_1)$ 与 $(\alpha_2, \beta_2)$，它们的全局期望效用 $E_{\alpha, \beta}(a) = \frac{1}{2}u(\alpha, \beta)(\mathrm{true}, a) + \frac{1}{2}u(\alpha, \beta)(\mathrm{false}, a)$ 最优行动严格相反：
   $$
   E_{\alpha_1, \beta_1}(\mathrm{true}) > E_{\alpha_1, \beta_1}(\mathrm{false}) \;\land\; E_{\alpha_2, \beta_2}(\mathrm{false}) > E_{\alpha_2, \beta_2}(\mathrm{true}).
   $$

:::

::: {.proof}
第 (1) 款在有限非空类型上应用商分解引理：$\mathrm{evaluation}$ 通过 $\mathrm{control}$ 分解等价于在 $\mathrm{control}$ 的每个等值纤维上恒定（$\forall x, y,\, \mathrm{control}(x) = \mathrm{control}(y) \implies \mathrm{evaluation}(x) = \mathrm{evaluation}(y)$），而这正是存在道德运气见证对 $\exists x, y,\, \mathrm{control}(x) = \mathrm{control}(y) \land \mathrm{evaluation}(x) \neq \mathrm{evaluation}(y)$ 的逻辑否定。第 (2) 款与第 (3) 款显式取正实数标度 $(\alpha_1, \beta_1) = (2, 1)$ 与 $(\alpha_2, \beta_2) = (1, 2)$：对任意 $\alpha > 0, \beta > 0$，在 $d = \mathrm{true}$ 下恒有 $\alpha > 0$（偏好 $a = \mathrm{true}$），在 $d = \mathrm{false}$ 下恒有 $\beta > 0$（偏好 $a = \mathrm{false}$），故两套标度在各维内部的严格序完全一致；然而计算全局期望效用得 $E_{2,1}(\mathrm{true}) = 1 > 1/2 = E_{2,1}(\mathrm{false})$，而 $E_{1,2}(\mathrm{false}) = 1 > 1/2 = E_{1,2}(\mathrm{true})$，通过 `norm_num` 算术核验完成证明。完整证明由 Lean 内核检查。
:::

---

## 6.1.5 约伯账本回滚与莱布尼茨效用标度逆转的有限手算算例

我们用一个包含“四态传记回滚审计”与“双维度标度逆转手算”的组合算例，定量验证本节的三组核心定理（参见 [@ex-rel-ch06-s01-job-ledger-rollback-and-scale-reversal]）。

::: {.example #ex-rel-ch06-s01-job-ledger-rollback-and-scale-reversal title="约伯式传记创伤回滚单射审计与莱布尼茨双维效用标度逆转手算算例"}
**第一部分：四态传记空间上的功能补偿 vs. 联合记忆精确回滚**。设状态空间 $X = \{(w, c) \mid w \in \{0, 1\},\, c \in \{A, B\}\}$ 包含 $4$ 个生命状态，其中第一坐标 $w \in \{0, 1\}$ 表示**外在财富与儿女总数达标与否**（宏观功利读出 $\mathrm{value}(w, c) = w$），第二坐标 $c \in \{A, B\}$ 表示**具体不可替代的儿女代际传记身份**（完整身份读出 $\mathrm{identity}(w, c) = (w, c)$）。设初始状态为 $x_0 = (1, A)$（财富充盈且初代儿女 $A$ 健在）。一场灾难 $\mathrm{harm}(1, A) = (0, A)$ 夺去了外在生计；随后世俗赔偿方案 $\mathrm{repair}_{\mathrm{comp}}(0, A) = (1, B)$ 赐予了新财富与新代际 $B$。此时宏观效用完全恢复：$\mathrm{value}(1, B) = 1 = \mathrm{value}(1, A)$，但传记身份 $\mathrm{identity}(1, B) = (1, B) \neq (1, A)$ 未获复原！

考察创伤后可见财富读出 $U(w, c) = w$ 与两种记忆日志读出：粗略世俗账本 $L_{\mathrm{coarse}}(w, c) = 0$（遗忘逝去者的独特名字 $c$）与神圣纪念册日志 $L_{\mathrm{sacred}}(w, c) = c$（完整铭记传记坐标 $c$）。按 [@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity]（第 (2)–(3) 款）审计两者的回滚能力如下表：

| 原始状态 $x = (w, c)$ | 可见状态 $U(x) = w$ | 方案 1：粗略联合记录 $(U, L_{\mathrm{coarse}})(x)$ | 方案 1 缺陷集与回滚诊断 | 方案 2：神圣联合记录 $(U, L_{\mathrm{sacred}})(x)$ | 方案 2 缺陷集与回滚诊断 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, A)$ | $0$ | $(0, 0)$ | 与 $(0, B)$ 碰撞：**非单射，不可回滚** | $(0, A)$ | 唯一编码：**单射，精确回滚 $(0, A)$** |
| $(0, B)$ | $0$ | $(0, 0)$ | 与 $(0, A)$ 碰撞：**非单射，不可回滚** | $(0, B)$ | 唯一编码：**单射，精确回滚 $(0, B)$** |
| $(1, A)$ | $1$ | $(1, 0)$ | 与 $(1, B)$ 碰撞：**非单射，不可回滚** | $(1, A)$ | 唯一编码：**单射，精确回滚 $(1, A)$** |
| $(1, B)$ | $1$ | $(1, 0)$ | 与 $(1, A)$ 碰撞：**非单射，不可回滚** | $(1, B)$ | 唯一编码：**单射，精确回滚 $(1, B)$** |

在方案 1 下，缺陷集 $\mathrm{defectRelation}((U, L_{\mathrm{coarse}}), \mathrm{identity})$ 包含 $4$ 对碰撞状态，残差不可消除；唯有方案 2 使联合记录 $\mathrm{conceptJoin}(U, L_{\mathrm{sacred}})$ 成为单射（缺陷集为 $\emptyset$），从而存在精确回滚映射 $R(w, c) = (w, c)$。熵损失也可逐项核算（`NUM`）：取 $X$ 上的均匀初始分布 $p_0$ 与抹去代际坐标的更新 $\mathrm{update}(w, c) = (w, A)$，则 $p_1$ 在 $(0, A)$ 与 $(1, A)$ 上各为 $1/2$，$H(p_0) - H(p_1) = \ln 4 - \ln 2 = \ln 2 \approx 0.693$ 奈特；每个更新后状态恰有两个等可能的前像，故 $H(X_0 \mid X_1) = \ln 2$，与 [@thm-rel-ch06-s01-compensation-asymmetry-and-rollback-injectivity]（第 (4) 款）一致，且由于 $\mathrm{update}$ 在支撑集上不单射，损失严格为正。

**第二部分：莱布尼茨双神学维度的标度逆转手算**。设神义论权衡两个等权重（$p = 1/2$）的价值维度：$d = \mathrm{true}$（自由意志秩序维度）偏好允许风险的行动 $a = \mathrm{true}$（效用 $\alpha > 0$ vs $0$）；$d = \mathrm{false}$（无苦安宁维度）偏好无苦保护行动 $a = \mathrm{false}$（效用 $\beta > 0$ vs $0$）。对比标度一 $(\alpha_1, \beta_1) = (2, 1)$ 与标度二 $(\alpha_2, \beta_2) = (1, 2)$：
$$
\begin{aligned}
\text{标度一 } (2, 1): &\quad E_{\alpha, \beta}(\mathrm{true}) = \tfrac{1}{2}(2) + \tfrac{1}{2}(0) = \mathbf{1.0} \;>\; \mathbf{0.5} = \tfrac{1}{2}(0) + \tfrac{1}{2}(1) = E_{\alpha, \beta}(\mathrm{false}), \\
\text{标度二 } (1, 2): &\quad E_{\alpha, \beta}(\mathrm{true}) = \tfrac{1}{2}(1) + \tfrac{1}{2}(0) = \mathbf{0.5} \;<\; \mathbf{1.0} = \tfrac{1}{2}(0) + \tfrac{1}{2}(2) = E_{\alpha, \beta}(\mathrm{false}).
\end{aligned}
$$
按 [@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness]（第 (2)–(3) 款），在未预先固定跨维度不可通约单位的汇率 $(\alpha/\beta)$ 之前，“哪一个可能世界在总体效用上最优”根本没有独立于标度选择的唯一答案。
:::

::: {.remark #rem-rel-ch06-s01-augustine-irenaeus-hick-leibniz-boundaries title="文献考据与模型边界：《约伯记》、奥古斯丁、爱任纽—希克灵魂塑造与莱布尼茨《神义论》"}
本节对古典与现代神义论的形式化剖析，在神学原典、数学定理与现实伦理之间保持严格界限：

1. **《约伯记》与反报应主义道德运气判据**：《约伯记》第 4–31 章中约伯对三友的驳斥，核心在于指出人间苦难分布并不通过个体的道德可控读出（`control`）因子分解。[@thm-rel-ch06-s01-moral-luck-and-scale-nonuniqueness]（第 (1) 款）将这一圣经智慧结晶为 `moral_luck_descent_iff`：只要存在一例无辜受苦的道德运气见证，任何将苦难等同于罪罚的机械报应论都在逻辑上不成立。
2. **奥古斯丁善之匮乏论与爱任纽—希克灵魂塑造论**：奥古斯丁在《论自由意志》（*De libero arbitrio*）与《上帝之城》中强调自由意志责任与恩典救赎的必要性（对应 `invariant_concept_precludes_outcome_remedy` 对纯粹内在自救边界的刻画）；而爱任纽（*Adversus Haereses* IV.37–39）与约翰·希克（*Evil and the God of Love*, 1966）的灵魂塑造模型则对应于 `finite_defect_repairs_terminate` 中的有限缺陷单调消减过程。当代宗教哲学家玛丽莲·麦考德·亚当斯（Marilyn McCord Adams，《可怖之恶与上帝之善》*Horrendous Evils and the Goodness of God*, 1999）与埃莉诺·斯汤普（Eleonore Stump，《暗夜漂泊》*Wandering in Darkness*, 2010）进一步论证，面对摧毁生命意义框架的创伤，唯有包含个体传记记忆的同一性复原（而非莱布尼茨式宏观效用折算）才具有神义论效力。
3. **形式化内核与伦理边界**：`identity_restoration_implies_compensation_with_converse_countermodel`、`exact_rollback_iff_joint_record_injective`、`target_recovery_criterion`、`deterministic_entropy_step`、`finite_defect_repairs_terminate`、`invariant_concept_precludes_outcome_remedy`、`moral_luck_descent_iff` 与 `normative_scale_choice_nonuniqueness` 是经 Lean 内核检查的纯数学定理。将其应用于神义论比较构成形式神学模型（**MODEL**），且绝不能被滥用于为现实中的不义辩护或替代对受苦者的实际救助。

:::

既然标量效用补偿不足以抹除传记创伤残差，那么末世论中的“万物复原（*apokatastasis*）”与“至善（*summum bonum*）”如何通过多指标读出与目标闭包真正复原独特个体的存在同一性？经典文本在四重释经法（*Quadriga*）下的多义性又遵循何种形式法则？这正是第 6.2 节的收官课题。
