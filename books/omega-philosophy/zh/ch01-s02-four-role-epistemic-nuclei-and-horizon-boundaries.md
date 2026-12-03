# 1.2 四角色认知核分解、可见域—盲区正交与边界稳定性

在 [1.1 节](ch01-s01-relational-reference-frames-and-observer-cuts.md)与[第一章主章](ch01-origin-free-comparison.md)中，我们看到任何可判定核 $K$ 都可以归约为典范商切分 $K.\operatorname{quotientCut}$。然而，在真实的哲学反思与经验探究中，观察者用来打破旧切分盲区的力量并非铁板一块：我们在[主章 1.1 节](ch01-origin-free-comparison.md)中曾列举了 C-IRPT 架构的四项基础语义角色——**概念切分（`CUT`）**、**过程流转（`FLOW`）**、**域准入（`ADMIT`）**与**定位锚点（`ANCHOR`）**。这就引出了三个关乎认识论底层架构的结构性追问：

第一，**这四种角色究竟是彼此独立的原初认知维度，还是某种可以互相还原的表象变体？** 当现有概念切分 $q$ 面对新的目标、演化、准入与锚点束时，它的总体未解余量（Residual Defect）如何分解到这四个角色维度上？是否每一个非对角状态对都拥有唯一的四比特角色失效签名？

第二，**给定观察者当前的读出视角 $q$，哪些目标概念落在其“可见域”之内，哪些则处于正交的“盲区”之中？** 当一个新候选坐标被并入视角时，观察视界严格扩张的拓扑判据是什么？而在世界状态固定不变的前提下，两个认知主体得出不同结论的根源必然暴露在哪几个认识论组件之上？

第三，**当观察者沿着一条无穷或有界的精化塔 $\{q_k\}_{k \in \mathbb{N}}$ 不断提升分辨率时，曾在低阶层 $k$ 被切开的概念边界是否会在更高阶层 $m \ge k$ 重新坍缩？** 跨越所有观察层级的稳定观察线索（Stable Observation Threads）又满足怎样的逆极限（Inverse Limit）代数定律？

本节通过三组经由 Lean 4 内核验证的定理逐一回答上述问题，建立 C-IRPT 四角色认知核的正交分解与精化边界稳定理论。

---

## 1.2.1 四角色原语束、失效签名直方图与精化逆极限的形式定义

为了对观察者的未解余量与层级精化进行精确定量分析，我们在有限与一般状态空间上引入四角色原语束、四比特角色签名以及相容精化塔的形式定义。

::: {.definition #def-oph-ch01-s02-four-role-nucleus-and-refinement-tower title="C-IRPT 四角色原语束、角色失效签名与相容读出精化塔（PrimitiveBundle, RoleSignature & Compatible Readout Tower）"}
设 $X$ 为状态空间，配备当前可判定切分核 $K$（或当前分类读出 $q : X \to B$）。

1. **C-IRPT 四角色原语束与统一余量（`PrimitiveBundle` & `UnifiedResidual`）**：一个**四角色原语束** $\mathcal{B}$ 由目标概念读出 $q_{\mathrm{tar}} : X \to B_{\mathrm{tar}}$（`CUT`）、被观测一步流转映射 $q_{\mathrm{flow}} : X \to B_{\mathrm{flow}}$（`FLOW`）、可判定准入谓词 $\operatorname{admit} : X \to \mathrm{Prop}$（`ADMIT`）以及参照锚点指示器 $\mathbb{I}_{a} : X \to \mathrm{Bool}$（`ANCHOR`，检验 $x = a$）组成。状态对 $(x, y) \in X \times X$ 落入某角色的**单项缺陷余量集** $R_r(q)$（$r \in \{\mathrm{cut}, \mathrm{flow}, \mathrm{admit}, \mathrm{anchor}\}$），当且仅当 $(x, y)$ 在当前读出 $q$ 下位于同一纤维（$q(x) = q(y)$），却在该角色 $r$ 的读出下呈现出相异的值。
2. **四比特角色签名与签名直方图（`RoleSignature` & `residualSignatureHistogram`）**：在有限可判定状态空间 $X$ 上，对每个非对角有序状态对 $(x, y)$（$x \ne y$），其**四比特角色签名** $\sigma(x, y) = (b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}}) \in \{0, 1\}^4$ 逐位记录 $(x, y)$ 在四个角色维度上的区分或缺陷状态；签名取值为 $\vec{b} \in \{0, 1\}^4$ 的非对角状态对总数记为 $\operatorname{residualSignatureHistogram}(\vec{b})$。
3. **纤维级知识算子（`fiberKnowledge`）**：给定准入谓词 $\operatorname{admissible} : X \to \mathrm{Prop}$、证据读出 $\operatorname{evidence} : X \to B$ 及观测读数 $b \in B$，主体在读数 $b$ 处对谓词 $P : X \to \mathrm{Prop}$ 具有**纤维知识**，记作 $\operatorname{fiberKnowledge}(\operatorname{admissible}, \operatorname{evidence}, b, P)$，若所有满足 $\operatorname{admissible}(x)$ 且 $\operatorname{evidence}(x) = b$ 的状态 $x$ 均满足 $P(x)$。
4. **相容读出精化塔与稳定观察线索（Compatible Readout Tower & Stable Observation Threads）**：一族按层级 $k \in \mathbb{N}$ 索引的读出 $\{q_k : X \to C_k\}_{k \in \mathbb{N}}$ 称为**相容精化塔**，若对任意 $k \le m$ 均存在限制转移映射 $\rho_{m \to k} : C_m \to C_k$ 使得 $q_k = \rho_{m \to k} \circ q_m$。序列 $\{c_k \in C_k\}_{k \in \mathbb{N}}$ 若对一切相邻层级满足 $\rho_{k+1 \to k}(c_{k+1}) = c_k$，则称为一条**稳定观察线索**。
:::

---

## 1.2.2 四角色独立性、统一余量并集分解与十六格签名划分

为什么认识论必须同时保留概念切分（`CUT`）、过程流转（`FLOW`）、域准入（`ADMIT`）与定位锚点（`ANCHOR`）四个维度，而不能将它们合并为单一的扁平属性？下面的定理给出了严格的形式证明。

::: {.theorem #thm-oph-ch01-s02-four-role-independence-and-residual-union title="C-IRPT 四角色相互独立性、统一余量四并分解与角色签名直方图守恒定理" lean="D5/S3/ConceptDynamics/Fibers/FourRoleIndependence.four_role_independence D5/S3/ConceptDynamics/CIRPT/UnifiedResidual.four_role_residual_eq_union D5/S3/ConceptDynamics/CIRPT/RoleSignature.four_role_signature_partition"}
在 Lean 4 形式化内核中，关于 C-IRPT 架构四个基础语义角色的独立性与余量分解，以下三项定理成立：

1. **四角色坐标相互独立分离定理（`four_role_independence`）**：在布尔载体上存在显式的分离实例族，分别独立改变切分（`CUT`）、流转（`FLOW`）、准入（`ADMIT`）与锚点（`ANCHOR`）四个坐标中的任意一项，而同时使其余三项显示前提保持非空且恒定不变。
2. **四角色统一余量等于单项缺陷集之并定理（`four_role_residual_eq_union`）**：设目标读出、流转观测与状态载体具有可判定相等性，准入谓词可判定。则现有概念切分 $q$ 相对于联合四角色读出（目标概念、观测流转、域准入及锚点指示器）的总体未解余量集 $R_{\mathrm{joint}}(q)$，严格等于四个角色各自缺陷集 $R_{\mathrm{cut}}(q), R_{\mathrm{flow}}(q), R_{\mathrm{admit}}(q), R_{\mathrm{anchor}}(q)$ 的并集：
   $$R_{\mathrm{joint}}(q) = R_{\mathrm{cut}}(q) \;\cup\; R_{\mathrm{flow}}(q) \;\cup\; R_{\mathrm{admit}}(q) \;\cup\; R_{\mathrm{anchor}}(q).$$
3. **四比特角色签名直方图的非对角状态对精确划分定理（`four_role_signature_partition`）**：对于任意有限可判定状态类型 $X$（`[Fintype X] [DecidableEq X]`）、当前可判定核 $K$ 与四角色原语束 $\mathcal{B}$，将角色签名直方图 $\operatorname{residualSignatureHistogram}(\vec{b})$ 遍历全部 $2^4 = 16$ 种四比特角色签名 $\vec{b} \in \{0, 1\}^4$ 求和，其总和恰好等于状态空间上有序非对角状态对 $(x, y)$（$x \ne y$）的总数：
   $$\sum_{\vec{b} \in \{0, 1\}^4} \operatorname{residualSignatureHistogram}(\vec{b}) = |\{(x, y) \in X \times X \mid x \ne y\}| = |X|(|X| - 1).$$
:::

::: {.proof}
1. 在 `FourRoleIndependence.lean` 中，通过在有限布尔状态集上逐一构造四对见证配置：第一对仅翻转目标切分映射而在流转、准入与锚点上完全重合；第二对仅变更一步流转映射；第三对仅切换准入子集；第四对仅移动选定锚点，由可判定检验直接验证四个维度的正交独立性。
2. 在 `UnifiedResidual.lean` 中，状态对 $(x, y)$ 属于联合读出余量 $R_{\mathrm{joint}}(q)$，当且仅当 $q(x) = q(y)$ 且四元乘积读出在 $x$ 与 $y$ 处不相等；由四元组不相等的德摩根定律（$\neg(A \land B \land C \land D) \iff \neg A \lor \neg B \lor \neg C \lor \neg D$）与合取对析取的分配律，该条件逐点等价于 $(x, y)$ 落入四个单项缺陷集中的至少一个。
3. 在 `RoleSignature.lean` 中，每个非对角状态对 $(x, y) \in X^2 \setminus \Delta_X$ 被确定性地赋予唯一的四比特签名 $\sigma(x, y) \in \{0, 1\}^4$；因此按签名纤维对非对角集作有限无交划分，利用 `Finset.card_biUnion` 即得 16 个签名桶的计数之和严格等于非对角状态对总数。完整证明由 Lean 内核检查。
:::

定理 [@thm-oph-ch01-s02-four-role-independence-and-residual-union] 确立了 C-IRPT 架构的诊断完备性：`four_role_independence` 保证没有任何一个角色是多余的；`four_role_residual_eq_union` 保证只要联合四角色读出发现了现有概念 $q$ 的盲区，该盲区必然至少在 `CUT`、`FLOW`、`ADMIT`、`ANCHOR` 之一中显露为单项缺陷；而 `four_role_signature_partition` 则把所有非对角状态对无遗漏、无重叠地装入 $2^4 = 16$ 个诊断签名格中。

---

## 1.2.3 可见域—盲区拓扑正交判据、认知变更三分法与非空纤维排除虚妄全知

当观察者站在当前读出 $q$ 的视界内审视一个目标概念 $\operatorname{target}$ 或新增一个候选坐标 $\operatorname{candidate}$ 时，如何刻画“可见”与“盲区”的精确分界线？

::: {.theorem #thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy title="目标分解连续性准则、冗余坐标严格扩张判据、认知结论变更三分法与非空纤维排除虚妄全知定理" lean="D5/S3/ConceptDynamics/ObservationTopology/TargetContinuityFactorization.target_factors_iff_continuous_partition D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement D5/S3/ConceptDynamics/Epistemic/EpistemicChangeTrichotomy.changed_conclusion_exposes_epistemic_component D5/S3/ConceptDynamics/Epistemic/VacuousOmniscience.nonempty_fiber_excludes_vacuous_omniscience"}
设 $X$ 为状态空间。在 Lean 4 形式化内核中，以下四项关于观察边界、视界扩张与认知推理组件的定理成立：

1. **目标概念可恢复性的划分拓扑连续性充要定理（`target_factors_iff_continuous_partition`）**：在非空状态空间 $X$（`[Nonempty X]`）上，目标概念 $\operatorname{target} : \operatorname{Concept} X \operatorname{Target}$ 可由当前读出 $\operatorname{readout} : \operatorname{Concept} X \operatorname{Coordinate}$ 精确恢复（即 $\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout}$），当且仅当 $\operatorname{target}$ 作为从划分拓扑 $\operatorname{partitionTopology}(\operatorname{readout})$ 到离散目标空间 $\bot$ 的映射是拓扑连续的：
   $$\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout} \iff \operatorname{Continuous}_{\operatorname{partitionTopology}(\operatorname{readout}) \to \bot}(\operatorname{target}).$$
2. **候选坐标不可恢复与联合划分拓扑严格精化的等价定理（`coordinate_inadequate_iff_strict_join_refinement`）**：在非空状态空间 $X$ 上，候选读出 $\operatorname{candidate}$ 无法由当前读出 $\operatorname{current}$ 恢复（即处于当前视角的盲区 $\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current}$），当且仅当将 $\operatorname{candidate}$ 并入 $\operatorname{current}$ 后严格扩大了划分拓扑的开集族：
   $$\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current} \iff \operatorname{StrictObservationRefinement}\big(\operatorname{partitionTopology}\;\operatorname{current}\big)\big(\operatorname{partitionTopology}(\operatorname{conceptJoin}\;\operatorname{current}\;\operatorname{candidate})\big).$$
3. **固定世界下结论分歧暴露认知组件的三分定理（`changed_conclusion_exposes_epistemic_component`）**：设左、右两个认知主体面对同一个客观世界（$\operatorname{leftWorld} = \operatorname{rightWorld}$）并共用同一结论聚合算子 $\operatorname{conclude}$。若两主体得出了相异的结论，则它们必然在**域准入谓词（Admission）**、**证据读出映射（Evidence）**或**推理映射（Inference）**三者中的至少一项上存在实质分歧：
   $$\operatorname{leftAdmission} \ne \operatorname{rightAdmission} \;\lor\; \operatorname{leftEvidence} \ne \operatorname{rightEvidence} \;\lor\; \operatorname{leftInference} \ne \operatorname{rightInference}.$$
4. **非空证据纤维排除虚妄全知定理（`nonempty_fiber_excludes_vacuous_omniscience`）**：若在某证据读数 $b \in B$ 处存在至少一个受准入的见证状态 $x \in X$（即 $\operatorname{admissible}(x) \land \operatorname{evidence}(x) = b$），则必然存在某个状态谓词 $P : X \to \mathrm{Prop}$，使得观察者在该读数 $b$ 处不具有关于 $P$ 的纤维知识：
   $$\big(\exists x \in X,\; \operatorname{admissible}(x) \land \operatorname{evidence}(x) = b\big) \longrightarrow \exists P : X \to \mathrm{Prop},\; \neg\,\operatorname{fiberKnowledge}(\operatorname{admissible}, \operatorname{evidence}, b, P).$$
:::

::: {.proof}
1. 在 `TargetContinuityFactorization.lean` 中，到离散拓扑 $\bot$ 的连续性等价于目标的每根单点原像 $\operatorname{target}^{-1}(\{t\})$ 在 $\operatorname{partitionTopology}(\operatorname{readout})$ 中为开集（即由 $\operatorname{readout}$ 的完整纤维组成），这等价于 $\operatorname{Setoid.ker}(\operatorname{readout}) \le \operatorname{Setoid.ker}(\operatorname{target})$，而在非空空间 $X$ 上这恰与 $\operatorname{Refines}\;\operatorname{target}\;\operatorname{readout}$ 等价。
2. 在 `RedundantCoordinateTopology.lean` 中，联合读出 $\operatorname{conceptJoin}(\operatorname{current}, \operatorname{candidate})$ 的划分拓扑恒包含 $\operatorname{current}$ 的划分拓扑；该包含关系为严格包含，当且仅当反向精化 $\operatorname{Refines}(\operatorname{conceptJoin}\;\operatorname{current}\;\operatorname{candidate})\;\operatorname{current}$ 不成立，而由乘积分解泛性质，这恰好等价于 $\neg\,\operatorname{Refines}\;\operatorname{candidate}\;\operatorname{current}$。
3. 在 `EpistemicChangeTrichotomy.lean` 中，若 $\operatorname{leftAdmission} = \operatorname{rightAdmission}$、$\operatorname{leftEvidence} = \operatorname{rightEvidence}$ 且 $\operatorname{leftInference} = \operatorname{rightInference}$，结合假设 $\operatorname{leftWorld} = \operatorname{rightWorld}$，纯函数 $\operatorname{conclude}$ 的等量代换直接导出两侧结论相等，与结论相异的前提矛盾。
4. 在 `VacuousOmniscience.lean` 中，取恒假谓词 $P_{\bot}(x) := \mathrm{False}$；由于读数 $b$ 的准入证据纤维中存在见证点 $x_0$，若 $\operatorname{fiberKnowledge}$ 对 $P_{\bot}$ 成立，将全称条件实例化于 $x_0$ 即可导出 $\mathrm{False}$ 的矛盾。完整证明由 Lean 内核检查。
:::

---

## 1.2.4 精化塔中的边界分离持久性与稳定观察逆极限定律

当观察者沿着一条相容精化塔 $\{q_k\}_{k \in \mathbb{N}}$ 持续引入新探针以消解盲区余量时，已建立的概念边界在后续精化中是否牢固？

::: {.theorem #thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit title="相容精化塔中的精度分离持久性定理与稳定观察逆极限定律" lean="D5/S3/ConceptDynamics/RefinementGeometry/PrecisionSeparationPersistence.precision_separation_persists D5/S3/ConceptDynamics/RefinementGeometry/StableObservationInverseLimit.stable_observation_inverse_limit_laws"}
在 Lean 4 形式化内核中，关于相容读出精化塔与跨层级稳定观察线索的以下两项定理成立：

1. **相容读出塔中的精度分离持久性定理（`precision_separation_persists`）**：在一族相容的层级读出塔 $\{q_k\}_{k \in \mathbb{N}}$ 中，若两个状态 $x, y \in X$ 在较低精度层级 $k$ 已被切分开来（即 $q_k(x) \ne q_k(y)$），则对一切更高的精度层级 $m \ge k$，它们在层级 $m$ 的读出下必然保持严格分离：
   $$\forall k \le m,\qquad q_k(x) \ne q_k(y) \longrightarrow q_m(x) \ne q_m(y).$$
2. **稳定观察逆极限的四重结构定律（`stable_observation_inverse_limit_laws`）**：由单调递增的操作观测族所诱导的层级观察体系同时满足：
   - (i) **观察等价核的反单调收缩性**：随层级 $k \le m$ 升高，不可分辨观察核反单调收缩（$K_m \le K_k$）；
   - (ii) **相邻商层之间限制映射的良定义性**：从第 $k+1$ 层商空间向第 $k$ 层商空间的相邻限制投影 $\rho_{k+1 \to k}$ 良定义且与商投射交换；
   - (iii) **跨层限制映射的恒等律与函子复合律**：同层限制 $\rho_{k \to k} = \operatorname{id}$，且对 $k \le m \le n$ 满足传递复合 $\rho_{m \to k} \circ \rho_{n \to m} = \rho_{n \to k}$；
   - (iv) **稳定观察线索的跨层相容截断**：每一条全局稳定观察线索在任意有限层级截断下均保持限制相容性。
:::

::: {.proof}
1. 在 `PrecisionSeparationPersistence.lean` 中，由相容塔条件知对 $k \le m$ 存在限制因子 $\rho_{m \to k}$ 满足 $q_k = \rho_{m \to k} \circ q_m$。若 $q_m(x) = q_m(y)$，两边同取 $\rho_{m \to k}$ 即得 $q_k(x) = \rho_{m \to k}(q_m(x)) = \rho_{m \to k}(q_m(y)) = q_k(y)$，取逆否命题即得 $q_k(x) \ne q_k(y) \implies q_m(x) \ne q_m(y)$。
2. 在 `StableObservationInverseLimit.lean` 中，操作集随层级单调递增，因此在更高层全称量化的等价条件蕴涵较低层的等价条件，证得 (i)；利用 `Quotient.lift` 由核包含关系诱导良定义的商层限制映射，证得 (ii)；在商代表元上直接由复合定义展开验证 $\rho_{k \to k} = \operatorname{id}$ 与 $\rho_{m \to k} \circ \rho_{n \to m} = \rho_{n \to k}$，证得 (iii)，并由归纳传递性把相邻层线索相容性推广至任意跨层限制，证得 (iv)。完整证明由 Lean 内核检查。
:::

---

## 1.2.5 四状态空间上的十六格角色签名直方图与精化塔持久性核算

我们通过一个四状态有限算例，对定理 [@thm-oph-ch01-s02-four-role-independence-and-residual-union] 至 [@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit] 进行逐对核验。

::: {.example #ex-oph-ch01-s02-four-role-signature-histogram-and-tower-persistence title="四状态空间 X = {s₀, s₁, s₂, s₃} 上的四角色缺陷分解、签名计数守恒与三级精化塔边界持久性验算"}
设有限状态空间为 $X = \{s_0, s_1, s_2, s_3\}$（共 $|X| = 4$ 个状态，非对角有序对总数为 $|X|(|X|-1) = 4 \times 3 = 12$ 对）。设第 0 级初始粗切分 $q_0 : X \to \{0, 1\}$ 为：
$$q_0(s_0) = q_0(s_1) = q_0(s_2) = 0, \qquad q_0(s_3) = 1.$$
即 $q_0$ 有一根三元混合纤维 $F_0 = \{s_0, s_1, s_2\}$（含 $3 \times 2 = 6$ 个同纤维非对角有序对）和一根单点纤维 $F_1 = \{s_3\}$（与 $F_0$ 之间构成 $2 \times 3 \times 1 = 6$ 个跨纤维非对角有序对）。

现在引入四角色原语束 $\mathcal{B}$，考察混合纤维 $F_0 = \{s_0, s_1, s_2\}$ 内部的三对状态如何被不同角色切开：

- **目标切分 `CUT`**：设 $q_{\mathrm{tar}}(s_0) = q_{\mathrm{tar}}(s_1) = 0$，$q_{\mathrm{tar}}(s_2) = q_{\mathrm{tar}}(s_3) = 1$（仅在 $F_0$ 内将 $s_2$ 与 $\{s_0, s_1\}$ 切开）；
- **流转观测 `FLOW`**：设一步演化读出 $q_{\mathrm{flow}}(s_0) = 0$，$q_{\mathrm{flow}}(s_1) = q_{\mathrm{flow}}(s_2) = q_{\mathrm{flow}}(s_3) = 1$（在 $F_0$ 内将 $s_0$ 与 $\{s_1, s_2\}$ 切开）；
- **域准入 `ADMIT`**：设 $\operatorname{admit}(s_0) = \operatorname{admit}(s_1) = \mathrm{True}$，$\operatorname{admit}(s_2) = \operatorname{admit}(s_3) = \mathrm{False}$；
- **定位锚点 `ANCHOR`**：选定锚点 $a = s_0$，则指示器 $\mathbb{I}_{s_0}(s_0) = 1$，其余状态均为 $0$。

下表完整列出全部 12 个非对角有序状态对在当前切分 $q_0$ 下的同纤维状态、四角色缺陷位 $(b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}})$（其中 $1$ 表示该对属于对应角色的未解余量 $R_r(q_0)$，$0$ 表示无该项余量）以及在三级相容精化塔 $q_0 \preceq q_1 \preceq q_2$（其中 $q_1 = \operatorname{conceptJoin}(q_0, q_{\mathrm{tar}})$，$q_2 = \operatorname{conceptJoin}(q_1, q_{\mathrm{flow}})$）中的分离层级：

| 有序非对角状态对组 | 包含有序对个数 | 在 $q_0$ 下是否同纤维？ | 四角色缺陷签名 $\vec{b} = (b_{\mathrm{cut}}, b_{\mathrm{flow}}, b_{\mathrm{admit}}, b_{\mathrm{anchor}})$ | 首次被切开的精化塔层级 $k^*$ | 在更高层级 $m \ge k^*$ 是否保持分离？ |
| :--- | :---: | :---: | :---: | :---: | :---: |
| $(s_3, s_i)$ 与 $(s_i, s_3)$（$i \in \{0,1,2\}$） | $6$ 对 | 否（已由 $q_0$ 分离） | $(0, 0, 0, 0)$（无同纤维余量） | $k^* = 0$ | **是**（在 $q_1, q_2$ 下恒分离） |
| $(s_1, s_2)$ 与 $(s_2, s_1)$ | $2$ 对 | 是（皆在 $F_0$ 内） | $(1, 0, 1, 0)$（`CUT` 与 `ADMIT` 缺陷） | $k^* = 1$（由 $q_1$ 切开） | **是**（在 $q_2$ 下恒分离） |
| $(s_0, s_1)$ 与 $(s_1, s_0)$ | $2$ 对 | 是（皆在 $F_0$ 内） | $(0, 1, 0, 1)$（`FLOW` 与 `ANCHOR` 缺陷） | $k^* = 2$（由 $q_2$ 切开） | **是**（达全离散核 $\bot$） |
| $(s_0, s_2)$ 与 $(s_2, s_0)$ | $2$ 对 | 是（皆在 $F_0$ 内） | $(1, 1, 1, 1)$（四角色全缺陷） | $k^* = 1$（由 $q_1$ 切开） | **是**（在 $q_2$ 下恒分离） |

核对表中各项数字：

1. **签名直方图总和守恒（`four_role_signature_partition`）**：四个非零签名桶的计数之和为 $6 + 2 + 2 + 2 = 12 = 4 \times 3$，与非对角有序对总数毫厘不差。
2. **统一余量四并分解（`four_role_residual_eq_union`）**：$R_{\mathrm{cut}}(q_0) = \{(s_1,s_2), (s_2,s_1), (s_0,s_2), (s_2,s_0)\}$（4 对），而 $(s_0, s_1)$ 与 $(s_1, s_0)$ 虽然在静态目标 `CUT` 与准入 `ADMIT` 上毫无差异（$b_{\mathrm{cut}} = b_{\mathrm{admit}} = 0$），却被动态流转 `FLOW` 与锚点 `ANCHOR` 捕获进 $R_{\mathrm{flow}}(q_0) \cup R_{\mathrm{anchor}}(q_0)$，使联合余量 $R_{\mathrm{joint}}(q_0)$ 恰好覆盖 $F_0$ 内部的全部 $4 + 2 = 6$ 个同纤维混同对！
3. **拓扑严格扩张与分离持久性（`coordinate_inadequate_iff_strict_join_refinement` 与 `precision_separation_persists`）**：由于 $q_{\mathrm{tar}}$ 在 $q_0$-纤维 $F_0$ 上不恒定，$\neg\,\operatorname{Refines}\;q_{\mathrm{tar}}\;q_0$，并入 $q_{\mathrm{tar}}$ 后划分拓扑从 $2^2 = 4$ 个开集严格扩张为 $q_1$ 的 $2^3 = 8$ 个开集；再并入 $q_{\mathrm{flow}}$ 后严格扩张为 $q_2$ 的 $2^4 = 16$ 个开集，且在每一层 $k^*$ 已分离的状态对在所有更高层 $m \ge k^*$ 中永不复合。
:::

下图逐格画出表中 $12$ 个有序对在当前核 $q_0$ 下的签名。

::: {.viz src="observer-cuts" preset="roles" height="500"}
四角色签名。左边四个状态排成一行，框住的组是 $q_0$ 的纤维 $\{s_0, s_1, s_2\}$ 与 $\{s_3\}$。右边的矩阵里，同一纤维内的有序对画成四个小格（左上 `CUT`、右上 `FLOW`、左下 `ADMIT`、右下 `ANCHOR`），某个角色把这一对分开时对应的小格点亮；跨纤维的格签名为 $0000$，只写出它首次被切开的层级。琥珀色框出 $(s_1, s_2)$，签名为 $1010$。标题下方给出签名合计 $12 = 4 \times 3$。
:::

沿精化塔再往上切两层，已经分开的对不会再合上：

::: {.viz src="observer-cuts" preset="tower" height="500"}
三级精化塔 $q_0 \preceq q_1 \preceq q_2$。左边嵌套的框是各层的纤维，最亮的一层是当前读出；品红的刀依次切开 $s_1 \mid s_2$（并入 $q_{\mathrm{tar}}$）与 $s_0 \mid s_1$（并入 $q_{\mathrm{flow}}$）。纤维从 $2$ 根到 $3$ 根再到 $4$ 根，开集从 $4$ 个到 $8$ 个再到 $16$ 个；矩阵里已分开的格写着首次切开的层级 $k^*$，之后不再变化。
:::

---

## 1.2.6 比较哲学评注：墨家“三表法”、康德感性—知性分工与认识论视界

::: {.remark #rem-oph-ch01-s02-epistemic-horizons-and-comparative-cognition title="《墨子·非命》三表法、康德知识双源论与 C-IRPT 四角色认知核的比较哲学坐标"}
本节的形式定理将认识论中“观察者如何发现自身概念盲区并稳步扩展视界”的过程，还原为清晰的代数与拓扑结构：

1. **《墨子·非命上》“三表法”与 C-IRPT 四角色核的跨时空呼应**：在《墨子·非命上》中，墨子提出检验言论真伪是非的“三表”准则——“有本之者”（溯源历史与先王圣迹之具体锚点，对应 `ANCHOR` 与受准入的历史经验域 `ADMIT`）、“有原之者”（察看百姓耳目实测之分类证据，对应 `CUT`）、“有用之者”（检验发为政事刑政后在社会运行中的实际流转后果，对应 `FLOW`）。定理 [@thm-oph-ch01-s02-four-role-independence-and-residual-union]（`four_role_independence` 与 `four_role_residual_eq_union`）从形式上证明了墨家这一多维检验纲领的深刻性：正如算例 [@ex-oph-ch01-s02-four-role-signature-histogram-and-tower-persistence] 中状态对 $(s_0, s_1)$ 在静态分类 `CUT` 下完全不可分辨、唯有通过过程演化后果 `FLOW`（“有用之者”）才能暴露其差异，四个角色维度彼此独立、缺一不可。
2. **固定世界下的认知分歧解剖（`changed_conclusion_exposes_epistemic_component`）**：在哲学与科学争论中，人们面对同一客观事态（$\operatorname{leftWorld} = \operatorname{rightWorld}$）却得出截然相反的结论时，常容易陷入笼统的相对主义指责。定理 [@thm-oph-ch01-s02-visible-blind-orthogonality-and-epistemic-trichotomy]（第 (3) 款）提供了精确定位分歧来源的“认识论解剖刀”：分歧必定且只能源于三处之一——要么双方准入的合法经验边界不同（`ADMIT`：$\operatorname{leftAdmission} \ne \operatorname{rightAdmission}$），要么双方提取特征的证据读出镜头不同（`CUT`：$\operatorname{leftEvidence} \ne \operatorname{rightEvidence}$），要么从证据到信念的推理规则不同（$\operatorname{leftInference} \ne \operatorname{rightInference}$）。
3. **拒斥空洞全知与累积式精化的不可逆性**：定理 `nonempty_fiber_excludes_vacuous_omniscience` 指出，只要观察者置身于真实的非空经验纤维之中（而非退居于无任何准入世界的空洞逻辑真空），他的当前视角就绝不可能宣称“无所不知”；但与此同时，定理 [@thm-oph-ch01-s02-boundary-separation-persistence-and-inverse-limit]（`precision_separation_persists` 与 `stable_observation_inverse_limit_laws`）又赋予了人类认识论坚实的乐观主义基石——只要新的观察与实验沿着相容精化塔 $\rho_{m \to k}$ 推进，每一次真正切开盲区的概念区分都会在一切更高精度层级中永久保存，并在逆极限中收敛为稳定的客观认识线索。
:::
