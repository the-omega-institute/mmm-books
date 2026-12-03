# 4.2 伍德沃德操纵主义干预、反事实不变性与过度决定分离

在[第四章](ch04-metaphysics-identity-and-causation.md)的前半部分与[第 4.1 节](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md)中，我们考察了实体如何通过属性读出与操作剖面获得同一性，以及局部片段如何粘合为全局状态。然而，形而上学不仅要刻画世界静态的“存在之网”，还要解释事件之间动态的**因果生成（causal production）**。自休谟（David Hume）在《人性论》与《人类理解研究》中对“必然联系”发起经验主义质疑以来，现代因果哲学经历了三次深刻的范式跃迁：

1. **从休谟恒常联结到珀尔—伍德沃德外科手术式干预（Surgical Interventions）**：休谟将因果还原为感官印象的前后相继与恒常联结（constant conjunction），但这无法区分“气压计读数下降导致暴风雨”与“大气压下降共同导致气压计下降和暴风雨”。朱迪亚·珀尔（Judea Pearl,《因果性》*Causality*, 2000）与詹姆斯·伍德沃德（James Woodward,《让事情发生》*Making Things Happen*, 2003）指出，因果关系的核心不在于被动观察到的相关性，而在于**当且仅当我们对原因变量 $X$ 施加理想外科手术式干预 $do(X = x)$（切断 $X$ 原有的全部父节点机制，而保持系统中其余所有结构机制原封不动）时，结果变量 $Y$ 会发生怎样的系统性改变**。在形式结构因果模型中，硬干预的有效性（effectiveness）、软干预的局部机制替换模块化公式（modularity）、递归冗余赋值的复合不变性，以及微观更新能否无进位下降为宏观概念干预，构成了操纵主义因果论的四大代数支柱。
2. **干预等价下的反事实对立（Counterfactual Opposition）**：大卫·刘易斯（David Lewis,《因果性》*Causation*, 1973）将因果分析建立在跨可能世界的反事实条件句（“若 $C$ 未发生，则 $E$ 也不会发生”）之上。一个自然的问题是：如果我们已经通过伍德沃德式的完美随机对照干预掌握了所有单世界干预下的内生变量联合分布，这是否足以唯一决定刘易斯式的跨世界个体反事实关系？我们通过“稳态模型（stable model）”与“翻转模型（flip model）”的严格对比定理证明：**两个模型可以在一切完美单世界干预下具有完全相同的内生联合分布，却在跨处方潜在结果上呈现概率为 $1$ 的极端反事实对立！**
3. **因果先占（Preemption）与对称过度决定（Symmetric Overdetermination）的归因极限**：刘易斯本人以及当代因果归因理论（Halpern & Pearl, 2005）面临的最棘手哲学反例，是**因果先占**（如苏茜与比利先后向酒瓶投掷石块，先击中者打碎酒瓶并阻断后至者）与**对称过度决定**（如行刑队的多名枪手在完全对称的条件下同时开枪击中靶心）。如果仅凭结果的二元终态（酒瓶是否破碎），能否逆向识别出哪一个充分触发器才是真正的“生效原因”（active cause）？而在对称过度决定中，是否存在任何满足对称置换等变性（permutation equivariance）的“单一罪魁祸首”（single culprit）归因规则？

本节将上述三大因果形而上学难题严格铸造为八条机器检验定理，并通过三节点软干预模块化分解、先占轨迹终态盲区以及对称行刑队不动点矛盾的有限手算算例加以直观展示。

## 4.2.1 外科干预、软替换模块化、稳态/翻转耦合与归因轨迹的形式定义

我们首先给出父序结构模型中的硬干预与软干预、宏观干预传递、稳态与翻转布尔反事实模型，以及先占轨迹与等变单一归因的形式定义。

::: {.definition #def-wp-ch04-s02-surgical-interventions-and-overdetermination title="硬/软外科干预、宏观干预下降、稳态/翻转反事实模型与因果归因算子"}
设有限有向无环图（DAG）或有序结构模型的节点集为 $V = \mathrm{Fin}\,n$。

1. **硬外科干预求值、软干预局部替换与递归干预扩张**：
   - 在带有父节点优先拓扑序的有限结构模型 $M$ 中，给定外生输入 $u$、干预节点集 $I \subseteq V$ 及指定赋值向量 $a : V \to X$，**硬外科干预完成求值**（completed evaluation）生成的内生状态向量 $x^* : V \to X$ 在 $v \in I$ 处直接取干预值 $a(v)$，在 $v \notin I$ 处由结构方程 $f_v(x^*_{\mathrm{pa}(v)}, u)$ 递归算出；
   - 在具有乘积联合质量 $P(x) = \prod_{v \in V} m_v(x_{\mathrm{pa}(v)}, x_v)$ 的有限父序 DAG 上，对选定干预节点集 $I \subseteq V$ 实施将原局部机制质量 $m_v$ 替换为新机制质量 $\tilde{m}_v$ 的操作，称为**模块化软干预**（soft intervention）；
   - 若坐标 $v_0 \in V$ 在当前干预集 $I$ 下的求值结果已恰好等于指定值（$x^*(v_0) = a(v_0)$），将干预集扩充为 $I' = I \cup \{v_0\}$ 的操作称为**冗余干预复合**。
2. **微观状态更新向宏观概念读出的干预传递（Macro-Intervention Carry）**：给定底层状态更新 $F : X \to X$ 与宏观概念读出 $C : X \to Y$，若存在宏观更新映射 $\bar{F} : Y \to Y$（或定义在 $\mathrm{range}(C)$ 上的更新）使得交换图 $\bar{F} \circ C = C \circ F$ 成立，则称微观干预 $F$ 可**无进位传递（carry-free descent）**为宏观概念干预；若存在状态对 $(x_1, x_2)$ 在更新前具有相同宏观读出（$C(x_1) = C(x_2)$）而在更新后宏观读出分裂（$C(F(x_1)) \neq C(F(x_2))$），则称该状态对构成**宏观进位分裂对**。
3. **稳态（Stable）与翻转（Flip）布尔反事实耦合模型**：在均匀二元外生总体 $U = \mathrm{Bool}$（质量各为 $\tfrac{1}{2}$）上，设内生处方与结果对为 $(X, Y) \in \mathrm{Bool}^2$：
   - **稳态模型 $M_{\mathrm{stable}}$**：潜在结果恒保持外生单元状态 $Y_x(u) = u$（无论施加处方 $x = \mathrm{false}$ 或 $x = \mathrm{true}$，个体结果均不翻转）；
   - **翻转模型 $M_{\mathrm{flip}}$**：在 $x = \mathrm{false}$ 时 $Y_{\mathrm{false}}(u) = u$，而在 $x = \mathrm{true}$ 时 $Y_{\mathrm{true}}(u) = \neg u$（处方将每个外生单元的状态彻底反转）。
4. **因果先占轨迹（Preemption Traces）与对称事件的等变单一归因**：
   - 设两个独立充分触发器 $A, B$ 按先后顺序激发，轨迹 $\tau_{AB}$ 表示“$A$ 先激发并触发结果，$B$ 后到达而被先占阻断”，轨迹 $\tau_{BA}$ 表示“$B$ 先激发并触发结果，$A$ 后到达而被先占阻断”；两条轨迹的**生效原因**（$\mathrm{activeCause}$）分别为首个激发的触发器 $A$ 与 $B$，而两者的布尔**终态结果**（$\mathrm{endState}$，结果最终是否发生）均为 $\mathrm{true}$；
   - 设主体集合 $S$ 至少含两个相异个体（$|S| \ge 2$），事件 $e \in E$ 在对称群 $\mathrm{Perm}(S)$ 的一切置换 $\sigma$ 作用下保持不变（$\forall \sigma,\ \sigma \cdot e = e$）。一个**单一罪魁祸首归因规则**是映射 $\mathrm{culprit} : E \to S$；若对一切置换 $\sigma \in \mathrm{Perm}(S)$ 均有 $\mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e))$，则称该规则满足**置换等变性**（equivariance）。
:::

## 4.2.2 珀尔—伍德沃德外科干预的有效性、软替换模块化与宏观传递判据

下面的第一组定理确立了伍德沃德操纵主义与珀尔结构因果演算的四大基础定律：外科硬干预的精确生效、软干预的局部因子替换公式、冗余干预的递归复合不变性，以及微观干预何时能够上升为良定义的宏观因果定律。

::: {.theorem #thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition title="外科干预有效性、软干预局部替换公式、递归干预复合与宏观干预传递定理" lean="D5/S3/ConceptDynamics/Causal/InterventionEffectiveness.intervention_effectiveness D5/S3/ConceptDynamics/Causal/SoftInterventionModularity.local_replacement_formula D5/S3/ConceptDynamics/Causal/RecursiveInterventionComposition.recursive_intervention_composition D5/S3/ConceptDynamics/Transportability/MacroInterventionCarryCharacterization.macro_intervention_carry_characterization"}
在有限有序结构因果模型与概念读出层次上，以下四项定理成立：

1. **硬外科干预的有效性定理**（`intervention_effectiveness`）：在有限有序结构模型的任一硬干预完成求值中，属于干预集合 $I$ 的每一个目标坐标 $v \in I$ 均精确取得其被指定的干预赋值 $x^*(v) = a(v)$。
2. **软干预模块化的局部机制替换公式**（`local_replacement_formula`）：在赋有乘积联合质量的有限父序 DAG 中，对节点集 $I \subseteq V$ 施加软干预后的新联合质量分布，精确等于被选中节点 $v \in I$ 上的替换机制质量乘积与未选中节点 $v \notin I$ 上的原始机制质量乘积之积：

   $$
   P_{\mathrm{soft}(I, \tilde{m})}(x) = \left(\prod_{v \in I} \tilde{m}_v(x_{\mathrm{pa}(v)}, x_v)\right) \cdot \left(\prod_{v \notin I} m_v(x_{\mathrm{pa}(v)}, x_v)\right).
   $$

3. **递归冗余干预的复合不变性定理**（`recursive_intervention_composition`）：在相同模型、相同外生输入 $u$ 与相同赋值函数 $a$ 的完成求值下，若向干预集 $I$ 中追加一个在原求值中已取值为 $a(v_0)$ 的坐标 $v_0$（即 $x^*(v_0) = a(v_0)$），则扩充干预集 $I \cup \{v_0\}$ 下的每一个输出坐标均与原求值完全相等。
4. **宏观概念干预无进位传递的充要判据**（`macro_intervention_carry_characterization`）：对于微观状态更新 $F : X \to X$ 与宏观概念读出 $C : X \to Y$：
   - 任何与 $F$ 交换的宏观层更新映射（$\bar{F} \circ C = C \circ F$）都必然排除宏观进位分裂对（即不允许存在满足 $C(x_1) = C(x_2)$ 但 $C(F(x_1)) \neq C(F(x_2))$ 的状态对）；
   - 若不存在此类进位分裂对，则存在**唯一**的从 $C$ 的可达像集 $\mathrm{range}(C)$ 到余域 $Y$ 的交换宏观更新映射；反之，只要存在**哪怕一对**进位分裂状态，就彻底排除了在全余域 $Y$ 上构造交换宏观更新的可能性。
:::

::: {.proof}
第 (1) 款直接由完成求值见证在 $v \in I$ 分支上的定义读取。第 (2) 款将有限集 $V$ 沿谓词 $v \in I$ 拆分为不相交并 $I \sqcup I^c$，应用有限乘积的划分恒等式 `Finset.prod_ite` 即将修改后的局部因子分离为两部分乘积。第 (3) 款沿父节点优先拓扑序作强归纳：对新增干预点 $v_0$，新求值直接取 $a(v_0) = x^*(v_0)$，而其余节点因所有前驱父节点归纳保持不变，结构方程输出亦逐点不变。第 (4) 款利用商集分解泛性质：$C \circ F$ 经由 $C$ 分解当且仅当 $\ker(C) \subseteq \ker(C \circ F)$，其否定恰为存在宏观进位分裂对 $(x_1, x_2)$。
:::

定理 [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition]（第 (2) 款与第 (4) 款）为伍德沃德在《让事情发生》中倡导的“模块化（modularity）”与“高层因果自主性”提供了坚实的数学基石：第 (2) 款表明，真正具有因果解释力的结构机制分解必须允许我们像外科医生一样只替换局部节点 $v \in I$ 的机制 $\tilde{m}_v$，而不破坏其余节点 $v \notin I$ 的机制不变性；第 (4) 款则给出了统计物理、经济学或心理学等宏观科学何时拥有自身封闭的宏观干预定律（$\bar{F} \circ C = C \circ F$）的精确判据——当且仅当微观演化 $F$ 不把同一个宏观等价类撕裂到不同的未来宏观分支上。

## 4.2.3 单世界干预等价与跨世界反事实的极端对立

为什么大卫·刘易斯的跨可能世界反事实条件句处于珀尔因果阶梯的最高层（第三层），而无法被伍德沃德式的总体干预试验（第二层）所吞并？下面的定理给出了最尖锐的概率与代数证明。

::: {.theorem #thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence title="稳态与翻转模型的单世界干预等价与反事实极端对立定理及纤维可识别判据" lean="D5/S3/ConceptDynamics/InterventionsExchange/StableFlipCounterfactualOpposition.stable_flip_intervention_equivalent_counterfactual_opposite D5/S3/ConceptDynamics/Interventions/CounterfactualIdentifiabilityCriterion.counterfactual_identifiable_iff_constant_on_fiber"}
关于单世界干预分布与跨世界个体反事实剖面的关系，以下两项结论成立：

1. **稳态与翻转布尔模型的干预等价与反事实对立**（`stable_flip_intervention_equivalent_counterfactual_opposite`）：比较二元外生均匀总体上的稳态模型 $M_{\mathrm{stable}}$ 与翻转模型 $M_{\mathrm{flip}}$：
   - **一切单世界完美干预下的内生联合律相等**：在每一个完美单世界干预（无论固定处方 $do(X = \mathrm{false})$、$do(X = \mathrm{true})$ 还是观测基线）下，两个模型诱导出的内生变量联合概率分布完全相等；
   - **跨处方潜在结果的极端对立**：在稳态模型中，同一外生单元在两种处方下的潜在结果以**概率 $1$ 完全相同**（$P_{\mathrm{stable}}(Y_{\mathrm{false}} = Y_{\mathrm{true}}) = 1$）；而在翻转模型中，同一外生单元在两种处方下的潜在结果以**概率 $1$ 完全相反**（$P_{\mathrm{flip}}(Y_{\mathrm{false}} \neq Y_{\mathrm{true}}) = 1$）；
   - **保持单元的反事实剖面严格相异**：两者的个体级反事实联合剖面严格不等。
2. **反事实查询从边缘数据可识别的纤维恒定充要条件**（`counterfactual_identifiable_iff_constant_on_fiber`）：对于从跨世界耦合空间 $\mathrm{Coupling}$ 到可观测边缘数据 $\mathrm{Data}$ 的投影 $\mathrm{marginals} : \mathrm{Coupling} \to \mathrm{Data}$ 以及取值于非空类型 $\mathrm{Value}$ 的反事实查询 $Q : \mathrm{Coupling} \to \mathrm{Value}$，$Q$ 可由边缘数据的某个函数恢复（$\exists f : \mathrm{Data} \to \mathrm{Value},\ Q = f \circ \mathrm{marginals}$），当且仅当 $Q$ 在 $\mathrm{marginals}$ 的每一个等数据纤维上保持恒定：

   $$
   \forall c_1, c_2 \in \mathrm{Coupling},\quad \mathrm{marginals}(c_1) = \mathrm{marginals}(c_2) \implies Q(c_1) = Q(c_2).
   $$
:::

::: {.proof}
第 (1) 款中，外生变量 $u \in \{\mathrm{false}, \mathrm{true}\}$ 服从均匀分布（各为 $\tfrac{1}{2}$），由于布尔取反 $u \mapsto \neg u$ 是保持均匀测度的双射，在 $x = \mathrm{true}$ 下 $M_{\mathrm{stable}}$（输出 $u$）与 $M_{\mathrm{flip}}$（输出 $\neg u$）生成的内生边缘分布均为 $(\tfrac{1}{2}, \tfrac{1}{2})$；但在同一个体 $u$ 上比较跨世界对 $(Y_{\mathrm{false}}(u), Y_{\mathrm{true}}(u))$ 时，$M_{\mathrm{stable}}$ 给出 $(u, u)$（100% 相等），$M_{\mathrm{flip}}$ 给出 $(u, \neg u)$（100% 相异）。第 (2) 款由函数经由投影映射分解的等价核包含充要条件及非空余域上的常值延拓给出。
:::

::: {.viz src="same-readings" preset="stableflip" height="500"}
**干预分布全同，反事实相反。** 左表是稳态（无效应）模型 $Y = u$，右表是翻转模型；每一行是一个个体，两格是它在 $x = \mathrm{F}$、$x = \mathrm{T}$ 下的潜在结果。两种处方下两张表都是一个 T、一个 F，阶梯的 Obs 与 Int 两级都是青色的“=”；左表每一行两格相同，$P(Y_{\mathrm{F}} = Y_{\mathrm{T}}) = 1$，右表每一行都由紫色连线标出翻转，这一概率为 0，CF 一级是品红的“≠”（定理 [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence] 第 (1) 款）。
:::

## 4.2.4 因果先占的终态盲区与对称过度决定的等变归因不可能性

在法律归责、道德判断与历史解释中，我们不仅关心“如果改变某变量未来会怎样”（前瞻干预），更关心“在已经发生的这起具体事件中，究竟是谁导致了结果”（回溯实际因果归因 actual causation）。当多个充分原因同时在场时，以下两条定理揭示了纯终态归因与对称单一归因的根本不可能边界。

::: {.theorem #thm-wp-ch04-s02-preemption-and-symmetric-overdetermination title="因果先占的终态不可恢复定理与对称过度决定无等变单一归因定理" lean="D5/S3/ConceptDynamics/Attribution/EndStateOmitsPreemptingCause.end_state_omits_preempting_cause D5/S3/ConceptDynamics/Attribution/SymmetricEventNoUniqueCulprit.symmetric_event_admits_no_equivariant_culprit"}
关于因果先占（preemption）与对称过度决定（symmetric overdetermination）中的责任与因果归因，以下两项不可能性定理成立：

1. **布尔终态无法恢复先占生效原因**（`end_state_omits_preempting_cause`）：存在两条有序因果轨迹 $\tau_1, \tau_2$，它们反转了两个独立充分触发器的激发先后顺序：
   - 两条轨迹在结果是否最终发生的布尔终态上完全一致（$\mathrm{endState}(\tau_1) = \mathrm{endState}(\tau_2) = \mathrm{true}$）；
   - 真正的生效原因（首个到达并完成触发的原因）在两条轨迹中严格相异（$\mathrm{activeCause}(\tau_1) \neq \mathrm{activeCause}(\tau_2)$）；
   - 因此，**不存在**任何仅依赖布尔终态的函数 $g : \mathrm{Bool} \to \mathrm{Cause}$ 能够恢复生效原因（$\neg \exists g,\ \mathrm{activeCause} = g \circ \mathrm{endState}$）。
2. **对称过度决定事件不存在置换等变的单一罪魁祸首规则**（`symmetric_event_admits_no_equivariant_culprit`）：设主体类型 $S$ 至少包含两个相异主体（$\exists s_1, s_2 \in S,\ s_1 \neq s_2$）。若某个过度决定事件 $e \in E$ 在主体集的一切置换 $\sigma \in \mathrm{Perm}(S)$ 下保持不变（$\forall \sigma,\ \sigma \cdot e = e$），则**不存在**任何在该事件上满足置换等变性的单一罪魁祸首归因规则 $\mathrm{culprit} : E \to S$（任何满足 $\forall \sigma,\ \mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e))$ 的单值归因均导出逻辑矛盾）。
:::

::: {.proof}
第 (1) 款中，若存在 $g : \mathrm{Bool} \to \mathrm{Cause}$ 使得 $\mathrm{activeCause}(\tau) = g(\mathrm{endState}(\tau))$，则由 $\mathrm{endState}(\tau_1) = \mathrm{endState}(\tau_2)$ 必有 $\mathrm{activeCause}(\tau_1) = g(\mathrm{endState}(\tau_1)) = g(\mathrm{endState}(\tau_2)) = \mathrm{activeCause}(\tau_2)$，直接与两条先占轨迹的首发原因相异矛盾。第 (2) 款中，设某等变规则将对称事件 $e$ 归咎于某个特定主体 $c^* := \mathrm{culprit}(e) \in S$。由 $|S| \ge 2$，可取另一个相异主体 $s' \neq c^*$，并构造对换置换 $\sigma = \mathrm{swap}(c^*, s') \in \mathrm{Perm}(S)$。一方面，因事件对称不变（$\sigma \cdot e = e$），有 $\mathrm{culprit}(\sigma \cdot e) = \mathrm{culprit}(e) = c^*$；另一方面，由归因规则的等变性，有 $\mathrm{culprit}(\sigma \cdot e) = \sigma(\mathrm{culprit}(e)) = \sigma(c^*) = s'$。两式联立迫使 $c^* = s'$，与 $s' \neq c^*$ 矛盾！
:::

定理 [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination] 一举击中了反事实因果理论的两大阿喀琉斯之踵：

- 第 (1) 款证明，在苏茜与比利先后掷石打碎酒瓶的“先占”案例中，如果只看事件结束时的静态结果（酒瓶碎了，$\mathrm{endState} = \mathrm{true}$），或者只看粗粒度的“若苏茜不扔，比利也会打碎酒瓶”的终态反事实，就无法区分是谁先击中了酒瓶。**实际因果归因本质上是历史路径敏感的（path-sensitive）**，必须记录因果过程的时间序或结构传播链条。
- 第 (2) 款则证明，在两名枪手同时开枪击中靶心的“对称过度决定”案例中，任何试图挑出**唯一一个**“真正原因”同时又不偏袒任何一方（满足姓名对换等变性）的归因规则，在群论上都是不可能的（因为对换群在 $S$ 上没有不动点）。唯一自洽的出路是将归因余域从单一主体 $S$ 提升为非空子集族 $\mathcal{P}(S)$（共同归因于集合 $\{s_1, s_2\}$）或对称分摊份额 $(\tfrac{1}{2}, \tfrac{1}{2})$。

## 4.2.5 显式有限算例：三节点软干预模块化、先占轨迹表与对称行刑队手算

下面我们通过三个具体算例，手算定理 [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition]、定理 [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence] 与定理 [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination] 的核心数学机制。

::: {.example #ex-wp-ch04-s02-soft-modularity-preemption-and-firing-squad title="三节点链软干预局部替换、苏茜—比利先占轨迹与对称行刑队对换手算"}
**算例一：三节点因果链 $X_1 \to X_2 \to X_3$ 上的软干预模块化替换公式（对应 `local_replacement_formula`）。**
设三元布尔链 $V = \{1, 2, 3\}$ 的原始局部机制质量为：根节点 $m_1(x_1) = \tfrac{1}{2}$；中间节点 $m_2(x_1, x_2) = 0.8$（当 $x_2 = x_1$）与 $0.2$（当 $x_2 \neq x_1$）；终端节点 $m_3(x_2, x_3) = 0.9$（当 $x_3 = x_2$）与 $0.1$（当 $x_3 \neq x_2$）。
现在仅对中间节点 $I = \{2\}$ 施加软干预，将其机制替换为偏向常值真的机制 $\tilde{m}_2(x_1, \mathrm{true}) = 0.95,\ \tilde{m}_2(x_1, \mathrm{false}) = 0.05$。计算状态 $x = (\mathrm{false}, \mathrm{true}, \mathrm{true})$ 在干预前后的联合质量：

1. **原始联合质量**：

   $$
   P_{\mathrm{orig}}(\mathrm{false}, \mathrm{true}, \mathrm{true}) = m_1(\mathrm{false}) \cdot m_2(\mathrm{false}, \mathrm{true}) \cdot m_3(\mathrm{true}, \mathrm{true}) = 0.5 \times 0.2 \times 0.9 = 0.09.
   $$

2. **软干预后联合质量（应用模块化局部替换公式）**：保持未干预节点 $v \in \{1, 3\}$ 的因子 $m_1(\mathrm{false}) = 0.5$ 与 $m_3(\mathrm{true}, \mathrm{true}) = 0.9$ 完全不变，仅替换 $v = 2$ 的因子为 $\tilde{m}_2(\mathrm{false}, \mathrm{true}) = 0.95$：

   $$
   P_{\mathrm{soft}}(\mathrm{false}, \mathrm{true}, \mathrm{true}) = \tilde{m}_2(\mathrm{false}, \mathrm{true}) \cdot \big(m_1(\mathrm{false}) \cdot m_3(\mathrm{true}, \mathrm{true})\big) = 0.95 \times (0.5 \times 0.9) = 0.4275.
   $$

**算例二：因果先占（苏茜与比利掷石）与对称过度决定（双人行刑队）的归因对比表（对应 `end_state_omits_preempting_cause` 与 `symmetric_event_admits_no_equivariant_culprit`）。**
设主体集为 $S = \{\text{Suzy}, \text{Billy}\}$：

| 因果场景与轨迹 | 激发时间序 / 对称群作用 | 终态结果 $\mathrm{endState}$ | 真实生效原因 / 候选单一归因 | 形式化定理诊断 |
| :--- | :---: | :---: | :---: | :--- |
| **先占轨迹 $\tau_1$（苏茜先中）** | $t_1: \text{Suzy} \to \text{Hit}$；$t_2: \text{Billy}$（扑空） | $\mathrm{true}$（瓶碎） | $\mathrm{activeCause}(\tau_1) = \text{Suzy}$ | 终态与 $\tau_2$ 完全相同，凭 $\mathrm{endState}$ 无法区分 |
| **先占轨迹 $\tau_2$（比利先中）** | $t_1: \text{Billy} \to \text{Hit}$；$t_2: \text{Suzy}$（扑空） | $\mathrm{true}$（瓶碎） | $\mathrm{activeCause}(\tau_2) = \text{Billy}$ | $\mathrm{activeCause}(\tau_1) \neq \mathrm{activeCause}(\tau_2)$，证伪纯终态归因 |
| **对称过度决定 $e_{\mathrm{sym}}$（同时命中）** | 对换 $\sigma = (\text{Suzy}\;\text{Billy})$ 保持 $\sigma \cdot e_{\mathrm{sym}} = e_{\mathrm{sym}}$ | $\mathrm{true}$（中靶） | 若设 $\mathrm{culprit}(e_{\mathrm{sym}}) = \text{Suzy}$，等变性迫使 $\text{Suzy} = \sigma(\text{Suzy}) = \text{Billy}$（矛盾！） | 单值等变归因彻底不可能；必须提升为集合归因 $\{\text{Suzy}, \text{Billy}\}$ |

**算例三：三状态微观空间 $X = \{0, 1, 2\}$ 上宏观概念干预的无进位下降与进位分裂对比（对应 `macro_intervention_carry_characterization`）。**
设宏观概念读出 $C : \{0, 1, 2\} \to \{\mathrm{Low}, \mathrm{High}\}$ 将微观状态 $\{0, 1\}$ 合并为宏观态 $\mathrm{Low}$，将 $\{2\}$ 映为宏观态 $\mathrm{High}$：

- **可无进位下降的微观更新 $F_{\mathrm{good}}$**：令 $F_{\mathrm{good}}(0) = 1,\ F_{\mathrm{good}}(1) = 0,\ F_{\mathrm{good}}(2) = 2$。由于同一宏观纤维 $\{0, 1\}$ 内的状态在更新后仍落在 $\{0, 1\}$ 内（$C(F_{\mathrm{good}}(0)) = \mathrm{Low} = C(F_{\mathrm{good}}(1))$），不存在进位分裂对，故唯一诱导出交换宏观更新 $\bar{F}(\mathrm{Low}) = \mathrm{Low},\ \bar{F}(\mathrm{High}) = \mathrm{High}$。
- **产生进位分裂的微观更新 $F_{\mathrm{split}}$**：令 $F_{\mathrm{split}}(0) = 0,\ F_{\mathrm{split}}(1) = 2,\ F_{\mathrm{split}}(2) = 2$。此时微观状态对 $(0, 1)$ 在更新前共享宏观读出 $C(0) = C(1) = \mathrm{Low}$，更新后却分裂为 $C(F_{\mathrm{split}}(0)) = \mathrm{Low} \neq \mathrm{High} = C(F_{\mathrm{split}}(1))$！这一对进位分裂状态直接阻断了任何满足 $\bar{F} \circ C = C \circ F_{\mathrm{split}}$ 的宏观更新函数 $\bar{F}$ 的存在。
:::

## 4.2.6 哲学史坐标与形式证据边界评注

::: {.remark #rem-wp-ch04-s02-hume-lewis-pearl-woodward-boundaries title="从休谟与刘易斯到珀尔—伍德沃德结构因果框架的证据边界"}
本节的八条机器检验定理将当代因果形而上学的三大焦点锁定在严格的数学定理之上：

- **伍德沃德操纵主义的模块化核心**：定理 [@thm-wp-ch04-s02-surgical-effectiveness-modularity-and-composition] 证明了硬外科干预的有效性、软干预的局部因子替换律以及微观动作上升为宏观概念干预的无进位充要条件（`macro_intervention_carry_characterization`），解释了为什么高层特殊科学（如宏观经济学或认知心理学）只有在微观分叉不跨出宏观等价类时才拥有稳定的因果自治性。
- **刘易斯跨世界反事实的不可还原性**：定理 [@thm-wp-ch04-s02-counterfactual-opposition-under-interventional-equivalence]（`stable_flip_intervention_equivalent_counterfactual_opposite`）以最简洁的二元模型证明，即便掌握了所有单世界干预下的精确内生分布，跨处方潜在结果的相关性依然可以在 $+1$（稳态）与 $-1$（翻转）之间自由摆动。
- **超越粗粒度反事实的过程追踪与集合归因**：定理 [@thm-wp-ch04-s02-preemption-and-symmetric-overdetermination] 表明，无论是面对先占（preemption）还是对称过度决定（symmetric overdetermination），单纯依赖终态快照或强求对称等变的单一罪魁祸首都会撞上严格的不可能性定理；这不仅从数学上解释了为何刘易斯晚年不得不转向“影响（influence）”理论而珀尔—哈尔彭必须引入结构路径固定（contingency fixing），也自然引出了我们在[第五章](ch05-philosophy-of-science-and-experiment.md)对科学实验设计、统计充分性与跨总体因果迁移的系统探讨。
:::
