# 6.1 儒家恕道推己及人、墨家兼爱无差等与对称群轨道分解

在[第六章导论](ch06-causal-jet-triad-and-horizon.md)中，我们指出：当哲学思考从单一观察者的内时间意识迈入由众多自我与他人交织而成的社会伦理世界时，伦理学最核心的结构性问题便是**如何从带有自我中心索引（“我”“你”“彼”）的局部视角中，提炼出超越特定身份标签的普遍道德规范**。

在先秦哲学与西方伦理学史上，围绕这一核心问题形成了三座巍峨的思想高峰：孔子在《论语·卫灵公》（15.24）与《论语·雍也》（6.30）中提出的**“恕道”与“能近取譬”**（成对角色换位）、《墨子·兼爱》中提出的**“兼相爱，交相利”**（全角色无差等对称与合作互利），以及伊曼努尔·康德（Immanuel Kant）在《道德形而上学奠基》中提出的**定言令式普遍法则公式**。本节在形式概念动力学框架下证明八项核心定理，将这三大伦理传统纳入精确的对称群作用、角色轨道商分解与定量公平分配理论之中。

---

## 6.1.1 《论语》“恕道”与《墨子》“兼爱”：角色自然普遍核心与具名特权的非普遍性

子贡尝问孔子：“有一言而可以终身行之者乎？”子曰：“其恕乎！己所不欲，勿施于人。”（《论语·卫灵公》15.24）在《论语·雍也》（6.30）中，孔子又从正面阐述仁的实践方法：“夫仁者，己欲立而立人，己欲达而达人。能近取譬，可谓仁之方也已。”所谓“能近取譬”，正是将施动者（己）与受动者（人）在二元关系中的角色位置作一次镜像对调，检验一项行动准则在角色对换后是否依然成立。

那么，在任意多主体的规范结构中，哪些基本伦理性质能够在一切主体重命名（角色类型等价变换）下保持严格自然不变？反之，如果某条规范将特权绑定在某一个固定具名角色身上（例如“唯独角色 `false` 有权对一切受动者采取行动”），它能否通过普遍化检验？

形式概念动力学通过两项基础定理给出了清晰解答：

1. **四元结构普遍核心的角色自然性（`structural_universal_core_is_role_natural`）**：定义主体类型上的规范画像（Normative Profile），其**结构普遍核心（Structural Universal Core）**由四项基本公理的合取构成——**平等地位（Equal Standing）**、**互惠性（Reciprocity，即许可关系在交换施动者与受动者时的对称性）**、**不加害（Non-Harm）**与**诚实相待（Truthful Treatment）**。定理证明：沿着主体类型之间的任意双射等价映射（角色重命名与同构传输）搬运规范画像，恒保持并反射这四项普遍核心的合取！这说明平等、互惠、不害与诚实完全不依赖于主体的专名标签，而是内蕴于角色关系拓扑中的自然不变量（Role-Natural Invariant）。
2. **绑定固定具名角色的特权绝非普遍法则（`named_privilege_is_not_universal`）**：考察二值角色集 $\mathrm{Bool} = \{\mathtt{false}, \mathtt{true}\}$ 上的具名特权图式 `NamedPrivilege false`（即规定固定角色 $\mathtt{false}$ 可以对任何受动者施动，而剥夺对偶角色的同等地位）。定理严格证明：在将两个角色同时重命名的非平凡置换（布尔取反 $\neg$）下，该具名特权图式的真值发生翻转，因而**严格违反角色置换普遍性（`¬IsUniversalSchema (NamedPrivilege false)`）**。这正是康德定言令式（禁止把“我自己”作为普遍法则的例外）与儒墨反私利原则的最简代数原型。

::: {.definition #def-oph-ch06-s01-normative-profile-orbit-and-symmetric-allocation title="规范普遍核心、角色对换轨道商、等变责任分配与对称剩余分配"}
设 $I$ 为角色集合（在有限情形下取 $I = \operatorname{Fin} n$），$\operatorname{Perm}(I)$ 为 $I$ 上的全体对称置换群。

1. **结构普遍核心与具名特权图式（Structural Universal Core and Named Privilege Schema）**：在主体类型 $A$ 的规范画像中，**互惠性（Reciprocity）**定义为二元许可谓词 $\operatorname{permitted} : A \to A \to \mathrm{Prop}$ 在施动者与受动者交换下的对称性（$\forall a, b \in A,\; \operatorname{permitted}(a, b) \leftrightarrow \operatorname{permitted}(b, a)$）；**结构普遍核心**定义为平等地位、互惠性、不加害与诚实相待四者的合取。**普遍图式（Universal Schema）**是指在任意角色置换重命名下真值保持不变的规范图式；`NamedPrivilege false` 则指仅赋予固定布尔角色 $\mathtt{false}$ 单向普遍行动许可的特权图式。

2. **对角角色置换作用与角色轨道商（Diagonal Role Permutation Action and Role-Orbit Quotient）**：在保持外部状态 $s$ 与行动 $a$ 固定、同时重命名施动者与受动者角色的对角群作用 $\sigma \cdot (s, a, i, j) := (s, a, \sigma(i), \sigma(j))$ 下，记成对角色对换为 $\tau_{ij} = \operatorname{swap}(i, j) \in \operatorname{Perm}(I)$，记轨道等价关系 $x \sim_{\mathrm{orb}} y \iff \exists \sigma \in \operatorname{Perm}(I),\; \sigma \cdot x = y$ 的典范商投影为 $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$。

3. **等变责任分配与二元合作剩余分配（Equivariant Responsibility Allocation and Cooperative Surplus Allocation）**：在承受对称群 $\operatorname{Perm}(\operatorname{Fin} n)$ 作用的事件集 $\mathcal{E}$ 上，称映射 $w : \mathcal{E} \to \operatorname{Fin} n \to \mathbb{R}$ 为**归一化等变责任分配**，若对一切事件 $e \in \mathcal{E}$ 与角色 $i \in \operatorname{Fin} n$ 均有 $w(e, i) \ge 0$、$\sum_{i=1}^n w(e, i) = 1$，且对一切置换 $\sigma$ 满足等变性 $w(\sigma \cdot e, \sigma(i)) = w(e, i)$。在总额为 $1$ 的双人分配中，给定谈判基准线（disagreement baselines）$d_1, d_2 \in \mathbb{R}$（$d_1 + d_2 \le 1$），各方相对于基准线的净收益定义为 $g_k := x_k - d_k$（$k = 1, 2$）。
:::

---

## 6.1.2 成对角色对换与全排列轨道商分解：对称群生成如何连接推己及人与天下兼爱

在先秦思想史上，儒家与墨家常被视为针锋相对的两派：儒家讲“能近取譬”，从眼前两个人的成对换位（己与人、施与受）推演出去；墨家在《墨子·兼爱》中则讲“视人之国若视其国，视人之家若视其家，视人之身若视其身”，要求对天下一切角色的一体置换保持完全不偏不倚的对称。

然而，在有限角色集 $I$ 上，**“两两成对角色换位不变”（恕道基本操作）与“全体角色任意重排不变”（无差等兼爱／康德普遍去索引化）之间究竟存在怎样的代数关系？**

定理 `role_swap_full_invariance_orbit_factorization` 与定理 `full_role_invariance_iff_orbit_factorization` 证明了一个深刻的等价律：在保持状态与行动固定、同时重命名施动者与受动者的对称群作用下，对于有限角色类型上的任何准入或评价谓词 $P : X \to \mathrm{Prop}$：

$$
\begin{aligned}
\bigl(\forall i, j \in I,\; P \circ \tau_{ij} = P\bigr) &\iff \bigl(\forall \sigma \in \operatorname{Perm}(I),\; P \circ \sigma = P\bigr) \\
&\iff \bigl(\exists \bar{P} : X / \operatorname{Perm}(I) \to \mathrm{Prop},\; P = \bar{P} \circ \pi_{\mathrm{orb}}\bigr).
\end{aligned}
$$

为什么局部的“两两换位”能够锁死全局的“全群不变”？因为有限集合 $I$ 上的全体对称群 $\operatorname{Perm}(I)$ 恰好由所有的成对对换 $\{\tau_{ij}\}$ 生成！只要一项道德准则在任意两个人的成对换位下都不偏私，通过有限次换位的链式传递（由己及邻、由邻及远），它就必然在全社会所有角色的任意置换下保持不变，从而唯一且充要地分解为**角色置换轨道商空间 $X / \operatorname{Perm}(I)$** 上的函数！

::: {.theorem #thm-oph-ch06-s01-universal-core-and-orbit-factorization title="结构普遍核心自然性、具名特权非普遍性与成对角色对换轨道商分解定理" lean="D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.structural_universal_core_is_role_natural D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.named_privilege_is_not_universal D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization"}
在规范结构角色不变性与角色置换轨道分解理论中，以下三项定理成立：

1. **结构普遍核心的角色同构自然性定理**（`structural_universal_core_is_role_natural`）：沿着主体类型之间的任意等价关系（`Equiv`）传输规范画像，恒保持并反射“平等地位、施受互惠对称、不加害与诚实相待”四元结构普遍核心的合取。
2. **具名角色特权的非普遍性定理**（`named_privilege_is_not_universal`）：将单向普遍行动特权固定赋予布尔角色 $\mathtt{false}$ 的具名特权图式 `NamedPrivilege false`，在同时重命名双方的角色置换下不保持真值不变（`¬IsUniversalSchema (NamedPrivilege false)`）。
3. **成对角色对换、全排列不变与轨道商分解充要等价定理**（`role_swap_full_invariance_orbit_factorization` 与 `full_role_invariance_iff_orbit_factorization`）：在任意角色类型上，准入谓词在施动者与受动者的所有同时置换下不变，当且仅当它经由典范角色轨道商投影 $\pi_{\mathrm{orb}}$ 分解；特别地，在有限角色类型上，“在一切成对角色对换 $\tau_{ij}$ 下不变”“在全体角色置换 $\operatorname{Perm}(I)$ 下不变”与“经由角色轨道商因子化分解”三者互为充要条件。
:::

::: {.proof}
第 (1) 款利用类型等价 `e : A ≃ B` 的双射性质：由于 `e` 及其逆映射 `e.symm` 在全称量词与二元谓词复合下给出逻辑等价转换，平等地位、对称互惠（$\operatorname{permitted}(a,b) \leftrightarrow \operatorname{permitted}(b,a)$）、不加害与诚实相待四项合取式在 `e` 传输前后逐项双向保持。

第 (2) 款取布尔角色类型上的翻转等价置换 `Equiv.Perm.swap false true`（即布尔否定）：在原图式 `NamedPrivilege false` 下，角色 $\mathtt{false}$ 对 $\mathtt{true}$ 的行动被许可，而 $\mathtt{true}$ 对 $\mathtt{false}$ 的行动不被许可；施加对换重命名后两者的许可真值恰好对调，产生明确反例，证得其非普遍图式。

第 (3) 款结合商类型的泛分解性质与有限对称群的对换生成定理：在一般角色类型上，$P(\sigma \cdot x) = P(x)$ 对一切 $\sigma \in \operatorname{Perm}(I)$ 成立，当且仅当 $P$ 在轨道等价类 $x \sim_{\mathrm{orb}} y$ 上取常值，故等价于存在商函数 $\bar{P}$ 使 $P = \bar{P} \circ \pi_{\mathrm{orb}}$（`full_role_invariance_iff_orbit_factorization`）。当角色集有限时，任意置换 $\sigma \in \operatorname{Perm}(I)$ 均可表为有限个成对对换 $\tau_{ij}$ 的复合；沿复合链归纳即得成对对换不变与全排列不变的等价性（`role_swap_full_invariance_orbit_factorization`）。完整证明由 Lean 内核检查。
:::

具名特权一次对换就会破缺。下图在三个角色上演示，与 6.1.4 第 1 项的 $\operatorname{Fin} 3$ 算例相同。

::: {.viz src="role-orbits" preset="privilege" height="500"}
页面把 $\operatorname{Fin} 3$ 的角色 $0, 1, 2$ 记作 $1, 2, 3$，所以特权规则 $R(i, j) \iff i = 1$ 就是 `NamedPrivilege 0`，$\tau_{12}$ 就是 $\tau_{01}$。第一次对换把 $(1, 2)$ 送到 $(2, 1)$：$R(1, 2) = \mathtt{T}$，$R(2, 1) = \mathtt{F}$，连同第 1、2 两行共 $6$ 格破缺，这条规则不是普遍规则。
:::

---

## 6.1.3 墨家“交相利”的定量对称律：均匀责任分配、对合互补平均与对称平局不可能性

除了定性的行动准入谓词，墨家的“兼相爱，交相利”与现代分配正义理论还要求在**定量的责任分担、利益分配与公共决策**中贯彻角色对称。形式概念动力学中的四项定量定理为此划定了精确的数学法则（同时我们也恪守证据边界：一般 $n$ 人墨家福利泛函的数值轨道平均尚未在当前检索范围内形式化，此处严格陈述已获冻结验证的四项定量对称定理）：

1. **对称事件上的等变责任分配必然均匀化（`symmetric_responsibility_is_uniform`）**：设某个集体行动或公共结果事件 $e \in \mathcal{E}$ 在 $\operatorname{Fin} n$ 的全体角色置换下保持不动（即所有 $n$ 个参与者在该事件中处于完全对称的因果与角色地位）。定理证明：任何非负、总和归一化为 $1$ 且在“事件—角色”置换下满足等变性（不偏袒任何具名标签）的责任分配映射，在该对称事件 $e$ 上必然是置换不变的，且**赋予每一个角色完全相等的均匀权重 $w(e, i) = \frac{1}{n}$**！
2. **标量对合互补平均恒为二分之一（`symmetricAverage_eq_half`）**：在二元对称切分中，对任意实数份额 $\theta \in \mathbb{R}$，将其与对合互补份额 $1 - \theta$ 取等权轨道平均 $\frac{\theta + (1 - \theta)}{2}$，结果恒精确等于对称不动点 $\frac{1}{2}$。
3. **带基准线的双人对称收益（剩余平分）定理（`symmetric_gain_allocation`）**：在“交相利”的双边合作博弈中，若甲、乙两方的各自保底基准线（disagreement baselines）为 $d_1, d_2 \in \mathbb{R}$，满足可合作条件 $d_1 + d_2 \le 1$，则**存在唯一**的总额为 $1$ 的分配方案 $(x_1, x_2)$（$x_1 + x_2 = 1$）使双方获得完全相等的净合作收益 $x_1 - d_1 = x_2 - d_2$！在此唯一解下，各方获得的净收益精确等于非负合作总剩余的一半：

   $$
   g_1 = g_2 = \frac{1 - d_1 - d_2}{2} \ge 0, \qquad x_1 = d_1 + \frac{1 - d_1 - d_2}{2} = \frac{1 + d_1 - d_2}{2}, \quad x_2 = d_2 + \frac{1 - d_1 - d_2}{2} = \frac{1 - d_1 + d_2}{2}.
   $$

   特别地，当双方基准线对称（$d_1 = d_2$）时，唯一公平解即退化为对合平均 $x_1 = x_2 = \frac{1}{2}$。
4. **双投票者匿名中性确定性裁决的不可能性（`symmetric_tie_impossibility`）**：如果社会制度不仅要求角色对换对称，还要求在离散二值投票（$\mathrm{Bool} \times \mathrm{Bool} \to \mathrm{Bool}$）中同时满足**角色匿名性**（交换甲乙选票结果不变：$f(b_1, b_2) = f(b_2, b_1)$）与**议题中性／取反翻转性**（当甲乙同时将选票取反时，汇总输出也随之取反：$f(\neg b_1, \neg b_2) = \neg f(b_1, b_2)$），能否构造出一个确定性的二值规则？定理证明：**绝对不可能！** 因为在甲乙意见相左的平局配置 $(\mathtt{true}, \mathtt{false})$ 上，交换选票恰好等于将两张选票同时取反：匿名性要求 $f(\mathtt{true}, \mathtt{false}) = f(\mathtt{false}, \mathtt{true})$，而中性要求 $f(\mathtt{false}, \mathtt{true}) = \neg f(\mathtt{true}, \mathtt{false})$，在二值布尔域上无不动点！这说明纯粹的对称性在离散一拍表决中遇到平局时，必须引入轮值历史、扩充协调选项或随机对称化才能打破僵局。

::: {.theorem #thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility title="对称责任均匀分配、对合互补平均、合作剩余平分与二元对称平局不可能性定理" lean="D5/S3/ConceptDynamics/Attribution/SymmetricResponsibilityAllocation.symmetric_responsibility_is_uniform D5/S3/ConceptDynamics/PartialIdentification/ComplementSymmetryProjection.symmetricAverage_eq_half D5/S3/ConceptDynamics/Aggregation/SymmetricGainAllocation.symmetric_gain_allocation D5/S3/ConceptDynamics/Aggregation/SymmetricTieImpossibility.symmetric_tie_impossibility"}
在定量规范归责、对合对称投影与对称社会聚合模型中，以下三项定理成立：

1. **对称事件的责任均匀分配定理**（`symmetric_responsibility_is_uniform`）：对于被 $\operatorname{Fin} n$ 的每一个置换所保持不变的对称事件 $e$，任何关于事件与角色等变的非负归一化责任分配映射，在该事件处必然是角色置换不变的，并赋予每个角色精确的均匀权重 $\frac{1}{n}$。
2. **对合互补平均与对称净收益唯一分配定理**（`symmetricAverage_eq_half` 与 `symmetric_gain_allocation`）：（i）对任意实数 $\theta \in \mathbb{R}$，$\theta$ 与其互补值 $1 - \theta$ 的等权平均恒等于 $\frac{1}{2}$；（ii）对满足 $d_1 + d_2 \le 1$ 的实数基准线 $d_1, d_2 \in \mathbb{R}$，存在唯一的总和为 $1$ 的分配方案赋予双方相等的净收益，且各方所得净收益均为非负总剩余的一半 $\frac{1 - d_1 - d_2}{2} \ge 0$。
3. **二元匿名中性确定性聚合不可能性定理**（`symmetric_tie_impossibility`）：不存在任何确定性二输入布尔聚合规则 $f : \mathrm{Bool} \times \mathrm{Bool} \to \mathrm{Bool}$，能够同时满足在交换两个投票者时输出不变（角色对换对称）且在两个布尔输入同时取反时输出翻转（取反中性）。
:::

::: {.proof}
第 (1) 款利用等变性 $w(\sigma \cdot e, \sigma(i)) = w(e, i)$ 与事件对称假设 $\sigma \cdot e = e$：对任意两角色 $i, j \in \operatorname{Fin} n$，取对换 $\sigma = \operatorname{swap}(i, j)$，即有 $w(e, j) = w(\sigma \cdot e, \sigma(i)) = w(e, i)$，故所有 $n$ 个角色的权重相等，记为常值 $c$；代入归一化条件 $\sum_{i=1}^n w(e, i) = n \cdot c = 1$，立得 $w(e, i) = \frac{1}{n}$。

第 (2) 款由实数域上的线性算术给出：$\frac{\theta + (1 - \theta)}{2} = \frac{1}{2}$；对于总额约束 $x_1 + x_2 = 1$ 与等净收益约束 $x_1 - d_1 = x_2 - d_2$，联立唯一解出 $x_1 = d_1 + \frac{1 - d_1 - d_2}{2}$ 与 $x_2 = d_2 + \frac{1 - d_1 - d_2}{2}$，其净收益 $g_1 = g_2 = \frac{1 - d_1 - d_2}{2}$ 由 $d_1 + d_2 \le 1$ 保证非负。

第 (3) 款在分裂选票配置 $(\mathtt{true}, \mathtt{false})$ 上求值：由角色对换不变性有 $f(\mathtt{true}, \mathtt{false}) = f(\mathtt{false}, \mathtt{true})$；但 $(\mathtt{false}, \mathtt{true}) = (\neg\mathtt{true}, \neg\mathtt{false})$，由双输入取反翻转性又有 $f(\mathtt{false}, \mathtt{true}) = \neg f(\mathtt{true}, \mathtt{false})$，联立导致 $f(\mathtt{true}, \mathtt{false}) = \neg f(\mathtt{true}, \mathtt{false})$，在 $\mathrm{Bool}$ 上矛盾。完整证明由 Lean 内核检查。
:::

第 (1) 款的等变要求可以逐个置换检查。

::: {.viz src="role-orbits" preset="uniform" height="500"}
三个角色同样参与的事件 $e^*$ 在每个置换下不动，等变性要求 $w(e^*, \sigma(i)) = w(e^*, i)$。实心柱是 $w(i)$，虚框是置换后的份额 $w(\sigma(i))$。偏置分配 $(\tfrac12, \tfrac13, \tfrac16)$ 在第一次对换就有 $2$ 个角色对不上；均匀分配 $\tfrac13$ 走完 $S_3$ 的全部置换都不破缺。偏置分配是页面取的对照例。
:::

---

## 6.1.4 三主体责任均分、剩余平分与对称投票不可能性手算审计

下面我们通过三个具体的有限算例，对[@thm-oph-ch06-s01-universal-core-and-orbit-factorization]和[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility]进行完整的手算审计。

::: {.example #ex-oph-ch06-s01-three-role-responsibility-and-surplus-audit title="三角色责任均分 1/3、非对称基准剩余平分与二元对称投票平局锁死手算审计"}
我们依次对定性准入轨道、定量责任与剩余分配、以及离散二值聚合三类场景执行具体数值核算：

1. **三角色集 $\operatorname{Fin} 3 = \{0, 1, 2\}$ 上的对换生成与具名特权破缺（验证[@thm-oph-ch06-s01-universal-core-and-orbit-factorization]（第 (2)、(3) 款））**：

   - 在二元施受空间 $\operatorname{Fin} 3 \times \operatorname{Fin} 3$（共 $9$ 个角色对 $(i, j)$）上，若某人主张具名特权规则 `NamedPrivilege 0`（“唯独角色 $0$ 可以对任意 $j$ 施动”：$P(i, j) \iff i = 0$），则在对换 $\tau_{01} = \operatorname{swap}(0, 1)$ 下，$P(0, 1) = \mathtt{true}$ 被映为 $P(1, 0) = \mathtt{false}$，当场违反成对恕道检验。
   - 反之，若准入谓词 $P$ 在两个生成对换 $\tau_{01}$ 与 $\tau_{12}$ 下均不变，则它在整个 $S_3$ 下不变，并唯一分解为自反轨道 $\mathcal{O}_{\mathrm{self}} = \{(0,0),(1,1),(2,2)\}$ 与互惠轨道 $\mathcal{O}_{\mathrm{other}} = \{(i,j) \mid i \ne j\}$ 上的商函数 $\bar{P}$。
   - 当三名角色共同完成一项完全对称的公共水利工程事件 $e^*$（对一切 $\sigma \in S_3$ 有 $\sigma \cdot e^* = e^*$）时，由[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility]（第 (1) 款），等变性强制 $w(e^*, 0) = w(e^*, 1) = w(e^*, 2)$，结合总和为 $1$ 唯一锁定均匀责任／功劳权重 $w(e^*, i) = \frac{1}{3}$。

2. **墨家“交相利”合作剩余平分算例（验证[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility]（第 (2) 款））**：

   - 设甲、乙两家合作生产总价值为 $1$ 的粮食。若不合作，甲单干可得保底基准线 $d_1 = 0.2$，乙单干可得保底基准线 $d_2 = 0.4$（满足 $d_1 + d_2 = 0.6 \le 1$，合作创造的总净剩余为 $S = 1 - 0.2 - 0.4 = 0.4 \ge 0$）。
   - 根据 `symmetric_gain_allocation`，使双方相对于各自保底基准获得相等净收益（$g_1 = g_2 = S/2 = 0.2$）的唯一总和为 $1$ 的分配方案为：

     $$
     x_1 = d_1 + \frac{1 - d_1 - d_2}{2} = 0.2 + 0.2 = 0.4, \qquad x_2 = d_2 + \frac{1 - d_1 - d_2}{2} = 0.4 + 0.2 = 0.6.
     $$

   - 若忽略合作只看甲的毛份额 $\theta = 0.4$ 与其对合互补份额 $1 - \theta = 0.6$，它们在无基准线对合置换 $\theta \leftrightarrow 1 - \theta$ 下的轨道平均恰为 $\frac{0.4 + 0.6}{2} = \frac{1}{2} = 0.5$（`symmetricAverage_eq_half`）。

3. **二元布尔投票 $2^4 = 16$ 种规则的穷举淘汰（验证[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility]（第 (3) 款））**：

   - 对任意二输入布尔规则 $f : \{\mathtt{T}, \mathtt{F}\}^2 \to \{\mathtt{T}, \mathtt{F}\}$，其真值表由四个输入配置 $(\mathtt{T},\mathtt{T}), (\mathtt{T},\mathtt{F}), (\mathtt{F},\mathtt{T}), (\mathtt{F},\mathtt{F})$ 完全决定：

   | 输入选票配置 $(b_1, b_2)$ | 角色对换 $\tau_{12}(b_1, b_2) = (b_2, b_1)$ | 双输入取反 $\neg(b_1, b_2) = (\neg b_1, \neg b_2)$ | 匿名性（恕道换位）要求 | 中性（正反对称）要求 | 联立相容性审计 |
   | :---: | :---: | :---: | :--- | :--- | :--- |
   | $(\mathtt{T}, \mathtt{T})$（全赞成） | $(\mathtt{T}, \mathtt{T})$ | $(\mathtt{F}, \mathtt{F})$ | 无额外跨项约束 | $f(\mathtt{F}, \mathtt{F}) = \neg f(\mathtt{T}, \mathtt{T})$ | 相容（由 $f(\mathtt{T},\mathtt{T})$ 决定 $f(\mathtt{F},\mathtt{F})$） |
   | $(\mathtt{F}, \mathtt{F})$（全反对） | $(\mathtt{F}, \mathtt{F})$ | $(\mathtt{T}, \mathtt{T})$ | 无额外跨项约束 | $f(\mathtt{T}, \mathtt{T}) = \neg f(\mathtt{F}, \mathtt{F})$ | 相容 |
   | $(\mathtt{T}, \mathtt{F})$（甲赞乙反） | $(\mathtt{F}, \mathtt{T})$ | $(\mathtt{F}, \mathtt{T})$ | $f(\mathtt{T}, \mathtt{F}) = f(\mathtt{F}, \mathtt{T})$ | $f(\mathtt{F}, \mathtt{T}) = \neg f(\mathtt{T}, \mathtt{F})$ | **矛盾！** $f(\mathtt{T}, \mathtt{F}) = \neg f(\mathtt{T}, \mathtt{F})$ 无布尔解 |
   | $(\mathtt{F}, \mathtt{T})$（甲反乙赞） | $(\mathtt{T}, \mathtt{F})$ | $(\mathtt{T}, \mathtt{F})$ | $f(\mathtt{F}, \mathtt{T}) = f(\mathtt{T}, \mathtt{F})$ | $f(\mathtt{T}, \mathtt{F}) = \neg f(\mathtt{F}, \mathtt{T})$ | **矛盾！** 在全部 $16$ 个布尔函数中存活数为 $0$ |
:::

第 2 项的剩余平分在下图中按比例画出。

::: {.viz src="role-orbits" preset="surplus" height="500"}
基准线 $d_1 = 0.2$、$d_2 = 0.4$，合作剩余 $1 - 0.2 - 0.4 = 0.4$。剩余平分后各得净收益 $0.2$，$x = (0.4, 0.6)$；下方的小三角标出 $x_1$ 与 $1 - x_1$ 的平均 $0.5$。
:::

第 3 项的穷举淘汰也可以逐步观看：交换两张选票先淘汰 $8$ 条规则，两张选票同时取反再淘汰其余 $8$ 条。

::: {.viz src="role-orbits" preset="tie" height="500"}
二人二值投票的全部 $16$ 条规则。第 1 步施加角色对换（匿名），$f(\mathtt{T}, \mathtt{F}) \ne f(\mathtt{F}, \mathtt{T})$ 的 $8$ 条被淘汰；第 2 步施加双输入取反（中性），剩下 $8$ 条全被淘汰。左侧是选中规则在四种配置上的输出：对分裂票 $(\mathtt{T}, \mathtt{F})$ 与 $(\mathtt{F}, \mathtt{T})$，对换要求两者相同，取反要求两者相反。
:::

::: {.remark #rem-oph-ch06-s01-confucius-mozi-kant-rawls-commentary title="思想史坐标与证据边界：孔子恕道、墨子兼爱交相利、罗尔斯无知之幕与纳什谈判解"}
本节的八项形式定理将东西方伦理学与政治哲学的核心对称原则锚定在同一个群作用与商空间框架下：

1. **儒家“恕道”、墨家“兼爱”与罗尔斯“无知之幕”的轨道商统一**：约翰·罗尔斯（John Rawls）在《正义论》（*A Theory of Justice*, 1971）中用“无知之幕”（Veil of Ignorance）抹去行动者对自己特定社会角色标签的知晓；在[@thm-oph-ch06-s01-universal-core-and-orbit-factorization]中，这一定性操作就是从带有角色坐标的配置空间 $X$ 向角色对称群轨道商空间 $X / \operatorname{Perm}(I)$ 的典范投影 $\pi_{\mathrm{orb}}$。更为精妙的是，`role_swap_full_invariance_orbit_factorization` 证明了：要到达这一去索引化的轨道商空间，并不需要一开始就俯瞰全社会的所有置换，只需像孔子所说的“能近取譬”那样在每一对相邻角色之间坚持成对换位不变（$\tau_{ij}$），对称群生成性质就会自动将其扩展为墨子的全群不变性。

2. **墨家“交相利”与纳什对称合作博弈及诚实边界**：在定量层面上，[@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility] 中的 `symmetric_responsibility_is_uniform` 与 `symmetric_gain_allocation` 分别给出了对称归责下的均匀权重 $1/n$ 以及双人合作中高于各自基准线 $(d_1, d_2)$ 的净剩余平分律 $(1 - d_1 - d_2)/2$（对应合作博弈论中的对称线性纳什谈判解）。同时，恪守本专著的证据边界，我们明确指出：当前已获冻结验证的定量定理涵盖了准入谓词的任意角色集轨道商分解、$n$ 角色对称事件的均匀责任分配以及双人合作净收益平分，而一般 $n$ 主体非对称墨家福利泛函的数值轨道平均算子则不在此处声称已证之列。此外，`symmetric_tie_impossibility` 提醒我们：当两个角色在二值抉择中迎面相撞时，单步静态角色对称无法在不偏袒任何一方的前提下选出单一布尔赢家——这也预示了我们在下一节（[6.2 跨传统概念不可通约性、结构同态保持与比较元哲学不变量](ch06-s02-cross-tradition-translation-and-meta-philosophical-invariants.md)）中即将探讨的跨传统协调均衡非唯一性与价值尺度难题。
:::

至此，我们完成了从成对角色换位（恕道）到全排列轨道分解（兼爱）与定量合作对称的严格证明。接下来，让我们在[第 6.2 节](ch06-s02-cross-tradition-translation-and-meta-philosophical-invariants.md)中迈向全书最后的高峰：当不同的哲学传统各自拥有不同的语言读出与价值标度时，跨传统的翻译损失、结构同态与元哲学不变量遵循怎样的铁律？
