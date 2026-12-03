# 4.1 内格尔第一人称视角、现象附随性残差与物理主义还原鸿沟

在[第四章导论](ch04-spinor-spacetime-and-self-folding.md)中，我们将心智与认识状态空间 $X$ 上的读出区分为第三人称公共读出 $q_{\mathrm{pub}} : X \to B_{\mathrm{pub}}$ 与第一人称现象读出 $q_{\mathrm{phen}} : X \to B_{\mathrm{phen}}$，并确立了现象附随性与哲学僵尸见证之间的排中互斥律（[@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum]）。然而，当代分析心灵哲学围绕**“感受质（Qualia）”**与**“解释鸿沟（Explanatory Gap）”**的核心争论，还包含一个更为精细的结构问题：**为什么即便我们掌握了关于一个有机体的详尽第三人称公共描述，并在该公共语言内部进行了任意复杂的逻辑推理与形式后处理，第一人称的主观体验视角却依然呈现出不可还原的“现象残差”？而这一现象残差在何时表现为彻底的因果惰性，在何时又能通过并入新的观测坐标而被精确消解？**

1974 年，托马斯·内格尔（Thomas Nagel）在经典论文《成为一只蝙蝠是什么感觉？》（*What Is It Like to Be a Bat?*）中指出：无论声呐物理学家和神经生物学家对蝙蝠回声定位系统的客观功能机制了解得多么透彻，他们所掌握的都是“去视角化的第三人称公共坐标”；而“成为一只蝙蝠的主观体验”则绑定于蝙蝠自身的第一人称指称视角（first-person indexical perspective）。1982 年，弗兰克·杰克逊（Frank Jackson）进一步提出著名的**“黑白玛丽”（Mary's Room）知识论证**：色彩科学家玛丽自幼生活在只有黑白灰三色的房间里，通过黑白教材与屏幕穷尽了关于人类色彩视觉的一切第三人称物理、光学与神经生理学知识；然而，当她走出房间、第一次亲眼看到一颗红熟的番茄时，她依然学到了某种全新的知识——“看到红色究竟是什么感觉”。约瑟夫·莱文（Joseph Levine, 1983）则将第三人称功能描述与第一人称定性体验之间的这一认知断层命名为**“解释鸿沟”**。

本节将运用概念动力学中的**现象附随性残差与真诚报告定理**、**公共因果惰性下的现象分裂定理**、**分离赤字联合消减律（Separation Deficit Join Law）**以及**语言后处理盲区保持定理（Language Postprocessing Obstruction）**证明：内格尔的第一人称视角与杰克逊的“黑白玛丽”鸿沟，根本无需诉诸超自然的二元论实体；它们是**分区观测拓扑（Partition Observation Topology）中的分离赤字**与**确定性语言后处理的商核不变性**在数学上的必然结果。

---

## 4.1.1 第一人称现象读出、分离赤字与语言后处理算子

为了在形式上精确刻画“黑白玛丽在房间内拥有的一切公共知识”与“她走出房间后获得的直接色彩体验”之间的拓扑关系，我们首先引入公共坐标联合、拓扑分离赤字、公共因果惰性以及语言后处理算子的严格定义。

设 $X$ 为包含认知主体与环境完整配置的非空状态空间（`[Nonempty X]`）。观察者在第三人称公共通道中可以获取一个或多个公共坐标读出（例如神经发放读出 $q_1 : X \to C_1$ 与外部声学／光学刺激读出 $q_2 : X \to C_2$），它们的乘积联合构成了当前的**综合公共读出** $q_{\mathrm{pub}} := \operatorname{conceptJoin}(q_1, q_2) : X \to C_1 \times C_2$。与此同时，主体在第一人称内省截面上拥有**现象读出** $q_{\mathrm{phen}} : X \to P$。

如果存在两个状态 $x, y \in X$，它们在当前公共读出 $q_{\mathrm{pub}}$ 下落在同一根概念纤维内（$q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$），但在第一人称现象读出下却具有截然不同的定性值（$q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$），那么状态对 $(x, y)$ 就构成了公共读出相对于现象目标的一对**现象附随性残差（Phenomenal Supervenience Residual）**。从观测拓扑的角度看，公共读出 $q_{\mathrm{pub}}$ 在状态空间 $X$ 上诱导了**分区观测拓扑** $\operatorname{partitionTopology}(q_{\mathrm{pub}})$；任何一对被目标 $q_{\mathrm{phen}}$ 区分、却在 $\operatorname{partitionTopology}(q_{\mathrm{pub}})$ 中无法被任何开集分离的状态对 $(x, y)$，都属于当前公共视角相对于现象目标的**分离赤字** $\operatorname{separationDeficit}(q_{\mathrm{pub}}, q_{\mathrm{phen}})$。

更进一步，当黑白房间里的玛丽在她的公共教材语言 $q_{\mathrm{lang}} : X \to L$ 上进行逻辑推演、数学建模或符号变换时，她所执行的任何确定性计算都是一个**语言后处理映射** $\operatorname{postprocess} : L \to O$，其复合读出为 $\operatorname{postprocess} \circ q_{\mathrm{lang}} : X \to O$。

::: {.definition #def-oph-ch04-s01-qualia-residual-and-separation-deficit title="第一人称现象附随性残差、拓扑分离赤字、公共因果惰性与语言后处理"}

设 $X, C_1, C_2, P, L, O$ 为类型，$q_{\mathrm{phen}} : \operatorname{Concept} X P$ 为第一人称现象读出。

1. **双坐标现象附随性与僵尸残差见证（Supervenience & Residual Witness）**：

   - 给定两个第三人称公共坐标读出 $q_1 : \operatorname{Concept} X C_1$ 与 $q_2 : \operatorname{Concept} X C_2$，称现象读出 $q_{\mathrm{phen}}$ **附随于公共联合读出** $\operatorname{conceptJoin}(q_1, q_2)$，若 $q_{\mathrm{phen}}$ 经由 $\operatorname{conceptJoin}(q_1, q_2)$ 精确分解（$\operatorname{Refines}\;q_{\mathrm{phen}}\;(\operatorname{conceptJoin}(q_1, q_2))$）。
   - 称状态对 $(x, y) \in X \times X$ 为相对于 $(q_1, q_2)$ 的**现象附随性残差（或僵尸／颠倒光谱见证）**，若 $q_1(x) = q_1(y)$、$q_2(x) = q_2(y)$，但 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$。

2. **公共因果惰性（Public Causal Inertia）**：

   - 在配备可容许干预族 $\mathcal{I} \subseteq (X \to X)$ 的模型中，称一对现象相异的状态 $(x, y)$（$q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$）处于**公共因果惰性**，若对一切可容许干预 $\iota \in \mathcal{I}$，干预后的公共读出恒保持相等：$q_{\mathrm{pub}}(\iota(x)) = q_{\mathrm{pub}}(\iota(y))$，即不存在任何能够公开分离它们的容许干预。

3. **拓扑分离赤字与候选坐标联合（`separationDeficit` & Candidate Join）**：

   - 当前读出 $q_{\mathrm{cur}} : \operatorname{Concept} X C$ 相对于目标读出 $q_{\mathrm{phen}} : \operatorname{Concept} X P$ 的**分离赤字**定义为：
     $$\operatorname{separationDeficit}(q_{\mathrm{cur}}, q_{\mathrm{phen}}) := \big\{(x, y) \in X \times X \;\big|\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y) \;\land\; \operatorname{TopologicallyIndistinguishable}_{\operatorname{partitionTopology}(q_{\mathrm{cur}})}(x, y)\big\}.$$
   - 当观察者并入一个新的候选视角或感官坐标 $q_{\mathrm{cand}} : \operatorname{Concept} X C'$ 时，新的联合读出为 $\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}})$。

4. **确定性语言后处理（Deterministic Language Postprocessing）**：

   - 给定公共语言读出 $q_{\mathrm{lang}} : \operatorname{Concept} X L$ 与任意后处理函数 $\operatorname{postprocess} : L \to O$，其诱导的**后处理读出**为复合映射 $\operatorname{postprocess} \circ q_{\mathrm{lang}} : X \to O$。

:::

---

## 4.1.2 现象附随性残差、颠倒光谱前提证伪与公共因果惰性定理

依靠[@def-oph-ch04-s01-qualia-residual-and-separation-deficit]，我们首先在形式上厘清：在什么条件下公共坐标留有现象残差，在什么条件下残差消失，以及为什么“颠倒光谱”与“副现象论式的因果惰性”各自需要付出怎样的严格逻辑代价。

::: {.theorem #thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum title="双坐标现象附随性残差律、颠倒光谱前提证伪定理与公共因果惰性现象分裂定理" lean="D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.inverted_spectrum_requires_premise_failure D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.phenomenal_difference_with_public_inertia"}

在概念动力学的现象报告、颠倒光谱与公共因果活跃性模块中，以下三项核心定理成立：

1. **双公共坐标下的现象附随性互斥律与坐标升级消解见证**（[`supervenience_xor_zombie_witness`](lean:D5/S3/ConceptDynamics/Reporting/PhenomenalSupervenience.supervenience_xor_zombie_witness)）：在任意非空状态类型 $X$ 上，第一人称现象读出 $q_{\mathrm{phen}}$ 经由两个公共读出的联合 $\operatorname{conceptJoin}(q_1, q_2)$ 分解，当且仅当不存在任何在 $(q_1, q_2)$ 上取值相同而在 $q_{\mathrm{phen}}$ 上取值相异的残差见证对。具体到二元布尔状态空间 $\operatorname{Bool}$（赋予恒等现象读出 $q_{\mathrm{phen}} = \operatorname{id}_{\operatorname{Bool}}$）：

   - 当两个公共坐标均为常值读出时，显式存在现象残差见证 $(\mathtt{false}, \mathtt{true})$；
   - 一旦将第一个公共坐标升级为单射恒等读出 $\operatorname{id}_{\operatorname{Bool}}$，现象残差见证立即彻底消失，现象附随性严格恢复。

2. **真诚报告强制一致与颠倒光谱的前提证伪定理**（[`truthful_public_report_forces_phenomenal_agreement`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.truthful_public_report_forces_phenomenal_agreement) 与 [`inverted_spectrum_requires_premise_failure`](lean:D5/S3/ConceptDynamics/Reporting/TruthfulReportBlocksInvertedSpectrum.inverted_spectrum_requires_premise_failure)）：

   - 若现象读出 $q_{\mathrm{phen}}$ 可由公共读出 $q_{\mathrm{pub}}$ 经由某个全函数精确恢复（即 $q_{\mathrm{phen}} = r \circ q_{\mathrm{pub}}$），则任何具有相同公共读出的状态对 $x, y$ 必具有完全相同的现象读出 $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$；
   - 对偶地，任何一对满足 $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ 但 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ 的**颠倒光谱见证对**，都直接证伪“现象值在每一根公共纤维上保持常值（可由公共报告唯一恢复）”的全称前提。

3. **公共因果惰性下的现象分裂模型定理**（[`phenomenal_difference_with_public_inertia`](lean:D5/S3/ConceptDynamics/Reporting/PublicCausalActivityCriterion.phenomenal_difference_with_public_inertia)）：在二元状态空间 $\operatorname{Bool}$ 上，若现象读出为恒等映射 $\operatorname{id}_{\operatorname{Bool}}$、联合公共读出为常值映射，且可容许干预族仅包含恒等干预 $\{\operatorname{id}_{\operatorname{Bool}}\}$，则状态对 $(\mathtt{false}, \mathtt{true})$ 同时满足四项性质：

   - (i) **真实现象差异**：$q_{\mathrm{phen}}(\mathtt{false}) \ne q_{\mathrm{phen}}(\mathtt{true})$；
   - (ii) **公共决定性失效**：见证现象读出无法由公共读出决定；
   - (iii) **全干预公共保持一致**：在一切可容许干预后公共读出依然相等；
   - (iv) **无公共分离干预**：不存在任何能够公开分离两状态的可容许干预（即该现象差异处于纯粹的公共因果惰性）。

:::

::: {.proof}

第 (1) 款在 `PhenomenalSupervenience.lean` 中证出：在非空类型 $X$ 上，映射 $q_{\mathrm{phen}}$ 经由 $\operatorname{conceptJoin}(q_1, q_2)$ 分解等价于核包含关系 $\operatorname{Setoid.ker}(\operatorname{conceptJoin}(q_1, q_2)) \le \operatorname{Setoid.ker}(q_{\mathrm{phen}})$，其逻辑否定恰为存在 $(x, y)$ 满足 $(q_1(x), q_2(x)) = (q_1(y), q_2(y))$ 且 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$。在 $X = \operatorname{Bool}$ 上，当 $q_1, q_2$ 均为常值时，$x = \mathtt{false}$ 与 $y = \mathtt{true}$ 给出显式残差见证；当 $q_1 = \operatorname{id}_{\operatorname{Bool}}$ 时，$\operatorname{conceptJoin}(q_1, q_2)$ 的第一投影已直接恢复 $q_{\mathrm{phen}} = \operatorname{id}_{\operatorname{Bool}}$，故残差见证集为空。

第 (2) 款在 `TruthfulReportBlocksInvertedSpectrum.lean` 中给出：若 $q_{\mathrm{phen}} = r \circ q_{\mathrm{pub}}$，则 $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ 两端同取 $r$ 即得 $q_{\mathrm{phen}}(x) = q_{\mathrm{phen}}(y)$；反之，若已知 $q_{\mathrm{pub}}(x) = q_{\mathrm{pub}}(y)$ 且 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$，则该状态对直接构成全称命题 $\forall u, v,\; q_{\mathrm{pub}}(u) = q_{\mathrm{pub}}(v) \to q_{\mathrm{phen}}(u) = q_{\mathrm{phen}}(v)$ 的反例。

第 (3) 款在 `PublicCausalActivityCriterion.lean` 中通过对 $\operatorname{Bool}$ 上的显式模型逐项核验得出：由于 $q_{\mathrm{phen}} = \operatorname{id}_{\operatorname{Bool}}$，有 $\mathtt{false} \ne \mathtt{true}$ (i)；由于公共读出在 $\mathtt{false}$ 与 $\mathtt{true}$ 上取同一常值，公共决定性失效 (ii)；由于唯一可容许干预 $\operatorname{id}_{\operatorname{Bool}}$ 保持状态不变且公共读出为常值，干预后公共读出恒相等 (iii)，从而不存在任何可容许的公共分离干预 (iv)。完整证明由 Lean 内核检查。

:::

---

## 4.1.3 分离赤字联合消减律、坐标不充分性与语言后处理盲区保持定理

现在我们来回答“黑白玛丽”与“内格尔蝙蝠”最核心的认识论之谜：**为什么玛丽在黑白房间里对物理学教材做任何逻辑推演都无法消除关于“红色体验”的分离赤字？而当她走出房间、引入第一人称色彩视觉坐标 $q_{\mathrm{cand}}$ 时，她的观测拓扑与分离赤字究竟发生了怎样的数学变化？**

::: {.theorem #thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction title="拓扑分离赤字联合消减律、候选坐标严格拓扑精化判据与语言后处理盲区保持定理" lean="D5/S3/ConceptDynamics/ObservationTopology/ResidualSeparationTopology.separationDeficit_join_law D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction"}

在概念动力学的残差分离拓扑、冗余坐标拓扑与语言后处理障碍模块中，以下三项核心定理成立：

1. **拓扑分离赤字联合消减律**（[`separationDeficit_join_law`](lean:D5/S3/ConceptDynamics/ObservationTopology/ResidualSeparationTopology.separationDeficit_join_law)）：设当前读出为 $q_{\mathrm{cur}} : \operatorname{Concept} X C$，目标现象读出为 $q_{\mathrm{phen}} : \operatorname{Concept} X P$，并入的新候选坐标读出为 $q_{\mathrm{cand}} : \operatorname{Concept} X C'$。则并入 $q_{\mathrm{cand}}$ 之后的剩余分离赤字，精确等于**原本处于 $q_{\mathrm{cur}}$ 分离赤字中、且在新候选坐标的分区拓扑 $\operatorname{partitionTopology}(q_{\mathrm{cand}})$ 下依然不可分辨的状态对集合**：

   $$\operatorname{separationDeficit}\big(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}),\; q_{\mathrm{phen}}\big) = \big\{(x, y) \in \operatorname{separationDeficit}(q_{\mathrm{cur}}, q_{\mathrm{phen}}) \;\big|\; \operatorname{TopologicallyIndistinguishable}_{\operatorname{partitionTopology}(q_{\mathrm{cand}})}(x, y)\big\}.$$

2. **坐标不充分性与严格观测拓扑精化的等价判据定理**（[`coordinate_inadequate_iff_strict_join_refinement`](lean:D5/S3/ConceptDynamics/ObservationTopology/RedundantCoordinateTopology.coordinate_inadequate_iff_strict_join_refinement)）：在任意非空状态空间 $X$（`[Nonempty X]`）上，将候选视角读出 $q_{\mathrm{cand}}$ 并入当前读出 $q_{\mathrm{cur}}$ 能够在分区观测拓扑上产生**严格精化**，当且仅当候选读出 $q_{\mathrm{cand}}$ 无法经由当前读出 $q_{\mathrm{cur}}$ 分解（即当前坐标对候选视角是不充分的）：

   $$\neg \operatorname{Refines}(q_{\mathrm{cand}},\; q_{\mathrm{cur}}) \iff \operatorname{StrictObservationRefinement}\big(\operatorname{partitionTopology}(q_{\mathrm{cur}}),\; \operatorname{partitionTopology}(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))\big).$$

3. **语言后处理无法恢复缺失现象区分定理**（[`language_postprocessing_preserves_missing_distinction`](lean:D5/S3/ConceptDynamics/Communication/LanguagePostprocessingObstruction.language_postprocessing_preserves_missing_distinction)）：设公共语言读出为 $q_{\mathrm{lang}} : \operatorname{Concept} X L$，现象读出为 $q_{\mathrm{phen}} : \operatorname{Concept} X P$。若存在两个状态 $x, y \in X$ 共享同一个语言读出而具有不同的现象读出（即 $q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y) \land q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$），则对**任意**确定性后处理函数 $\operatorname{postprocess} : L \to O$，复合读出在 $x$ 与 $y$ 上的输出恒相等：

   $$\big(q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y) \;\land\; q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)\big) \implies \forall \operatorname{postprocess} : L \to O,\quad (\operatorname{postprocess} \circ q_{\mathrm{lang}})(x) = (\operatorname{postprocess} \circ q_{\mathrm{lang}})(y).$$

:::

::: {.proof}

第 (1) 款在 `ResidualSeparationTopology.lean` 中利用分区拓扑的交集性质证出：在分区拓扑中，两个状态 $(x, y)$ 拓扑不可分辨当且仅当它们具有相同的读出值。对于联合读出 $\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}})$，$(x, y)$ 在其分区拓扑下不可分辨当且仅当 $q_{\mathrm{cur}}(x) = q_{\mathrm{cur}}(y)$ 且 $q_{\mathrm{cand}}(x) = q_{\mathrm{cand}}(y)$，即 $(x, y)$ 同时在 $\operatorname{partitionTopology}(q_{\mathrm{cur}})$ 与 $\operatorname{partitionTopology}(q_{\mathrm{cand}})$ 下不可分辨；与目标分离条件 $q_{\mathrm{phen}}(x) \ne q_{\mathrm{phen}}(y)$ 结合，立即导出赤字筛除等式。

第 (2) 款在 `RedundantCoordinateTopology.lean` 中证出：由于 $\operatorname{Refines}(q_{\mathrm{cur}}, \operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))$ 恒成立，联合拓扑总是包含原拓扑 $\operatorname{partitionTopology}(q_{\mathrm{cur}}) \subseteq \operatorname{partitionTopology}(\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}}))$。该包含关系是严格的，当且仅当反向包含不成立，即 $\operatorname{conceptJoin}(q_{\mathrm{cur}}, q_{\mathrm{cand}})$ 不被 $q_{\mathrm{cur}}$ 精化，而这在非空状态空间上恰等价于 $\neg \operatorname{Refines}(q_{\mathrm{cand}}, q_{\mathrm{cur}})$。

第 (3) 款在 `LanguagePostprocessingObstruction.lean` 中由函数复合的相等性保持法则（`congrArg`）一举证出：给定 $h : q_{\mathrm{lang}}(x) = q_{\mathrm{lang}}(y)$，对等式两端同施任意函数 $\operatorname{postprocess} : L \to O$，即有 $\operatorname{postprocess}(q_{\mathrm{lang}}(x)) = \operatorname{postprocess}(q_{\mathrm{lang}}(y))$。完整证明由 Lean 内核检查。

:::

在走出房间之前，玛丽对教材读出做多少步推演，都只是在 $q_{\mathrm{lang}}$ 的同一根纤维里打转。

::: {.viz src="qualia-fibers" preset="room" height="500"}
黑白玛丽的四个状态：左右两列是教材读出 $q_{\mathrm{lang}} = \mathtt{0}$ 与 $\mathtt{1}$，青色是无色觉 $\mathtt{A}$，品红是见红 $\mathtt{B}$。玛丽在房内推演六轮，每一步都是此前记录的函数，$w_0$ 与 $w_1$、$w_2$ 与 $w_3$ 的记录逐字相同：分离赤字仍是 4 个有序对，分区拓扑仍只有 $2^2 = 4$ 个开集。
:::

---

## 4.1.4 黑白玛丽四状态模型的拓扑分离赤字与坐标联合手算审计

让我们通过一个四状态的有限手算模型，完整重现“黑白玛丽”在走出房间前后的分离赤字消减与观测拓扑扩张。

::: {.example #ex-oph-ch04-s01-mary-room-separation-deficit-audit title="黑白玛丽四状态审计：语言后处理的盲区不变性与直接色觉坐标下的分离赤字归零"}

设认知状态空间包含四个状态 $X = \{w_0, w_1, w_2, w_3\}$，由两个二元维度构成：

- **第三人称黑白教材读出** $q_{\mathrm{lang}} : X \to \{\mathtt{0}(\text{暗光波长描述}),\; \mathtt{1}(\text{650nm 红光波长描述})\}$，满足 $q_{\mathrm{lang}}(w_0) = q_{\mathrm{lang}}(w_1) = \mathtt{0}$ 且 $q_{\mathrm{lang}}(w_2) = q_{\mathrm{lang}}(w_3) = \mathtt{1}$。
- **第一人称色觉通道读出** $q_{\mathrm{chrom}} : X \to \{\mathtt{A}(\text{黑白室内的无色觉激活}),\; \mathtt{B}(\text{走出房间亲见番茄的红色觉激活})\}$，满足 $q_{\mathrm{chrom}}(w_0) = q_{\mathrm{chrom}}(w_2) = \mathtt{A}$ 且 $q_{\mathrm{chrom}}(w_1) = q_{\mathrm{chrom}}(w_3) = \mathtt{B}$。
- **完整第一人称现象目标** $q_{\mathrm{phen}} : X \to \{\mathtt{0}, \mathtt{1}\} \times \{\mathtt{A}, \mathtt{B}\}$ 为两者的完整体验结合 $q_{\mathrm{phen}}(w) = (q_{\mathrm{lang}}(w), q_{\mathrm{chrom}}(w))$，它在四个状态上取值两两不同。

1. **第一阶段：玛丽在黑白房间内的分离赤字与后处理极限（[@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]（第 (1)、(3) 款））**：在走出房间前，玛丽仅持有教材语言读出 $q_{\mathrm{cur}} = q_{\mathrm{lang}}$。其分区拓扑 $\mathcal{T}_{\mathrm{lang}} = \operatorname{partitionTopology}(q_{\mathrm{lang}})$ 仅由两根纤维 $F_{\mathtt{0}} = \{w_0, w_1\}$ 与 $F_{\mathtt{1}} = \{w_2, w_3\}$ 生成，共有 $2^2 = 4$ 个开集：$\{\varnothing, \{w_0, w_1\}, \{w_2, w_3\}, X\}$。状态 $w_2$（“在黑白室内读懂 650nm 教材但无红色觉”）与状态 $w_3$（“读懂 650nm 教材且亲眼体验到红色觉”）共享相同的语言读出 $q_{\mathrm{lang}}(w_2) = \mathtt{1} = q_{\mathrm{lang}}(w_3)$，但现象读出不同：$q_{\mathrm{phen}}(w_2) = (\mathtt{1}, \mathtt{A}) \ne (\mathtt{1}, \mathtt{B}) = q_{\mathrm{phen}}(w_3)$。同理 $(w_0, w_1)$ 也在 $F_{\mathtt{0}}$ 内分裂。因此，初始分离赤字包含 $4$ 个有序状态对 $\operatorname{separationDeficit}(q_{\mathrm{lang}}, q_{\mathrm{phen}}) = \{(w_0, w_1), (w_1, w_0), (w_2, w_3), (w_3, w_2)\} \ne \varnothing$。根据 `language_postprocessing_preserves_missing_distinction`，无论玛丽在黑白房间里对教材符号做多么高深的逻辑推演 $\operatorname{postprocess} : \{\mathtt{0}, \mathtt{1}\} \to O$，永远有 $(\operatorname{postprocess} \circ q_{\mathrm{lang}})(w_2) = \operatorname{postprocess}(\mathtt{1}) = (\operatorname{postprocess} \circ q_{\mathrm{lang}})(w_3)$——没有任何纯符号后处理能替她劈开 $(w_2, w_3)$！
2. **第二阶段：玛丽走出房间，并入第一人称色觉坐标 $q_{\mathrm{cand}} = q_{\mathrm{chrom}}$（[@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]（第 (1)、(2) 款））**：由于 $q_{\mathrm{chrom}}(w_2) = \mathtt{A} \ne \mathtt{B} = q_{\mathrm{chrom}}(w_3)$，色觉坐标不经由教材读出分解（$\neg \operatorname{Refines}(q_{\mathrm{chrom}}, q_{\mathrm{lang}})$）。根据 `separationDeficit_join_law`，并入 $q_{\mathrm{chrom}}$ 后的新分离赤字只保留那些在 $q_{\mathrm{chrom}}$ 下依然不可分辨的旧赤字对；但所有 $4$ 个旧赤字对均被 $q_{\mathrm{chrom}}$ 严格劈开！我们在下表中汇总这一消减过程：

| 状态 $w \in X$ | 教材语言读出 $q_{\mathrm{lang}}(w)$ | 室内任意后处理 $(p \circ q_{\mathrm{lang}})(w)$ | 亲历色觉坐标 $q_{\mathrm{chrom}}(w)$ | 出室后联合读出 $\operatorname{conceptJoin}(q_{\mathrm{lang}}, q_{\mathrm{chrom}})(w)$ | 分离赤字与拓扑精化审计 |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $w_0$ | $\mathtt{0}$ | $p(\mathtt{0})$（与 $w_1$ 恒相等） | $\mathtt{A}$ | **$(\mathtt{0}, \mathtt{A})$** | 旧赤字对 $(w_0, w_1)$ 被 $q_{\mathrm{chrom}}$ 劈开 |
| $w_1$ | $\mathtt{0}$ | $p(\mathtt{0})$（与 $w_0$ 恒相等） | $\mathtt{B}$ | **$(\mathtt{0}, \mathtt{B})$** | 旧赤字对 $(w_1, w_0)$ 被 $q_{\mathrm{chrom}}$ 劈开 |
| $w_2$ | $\mathtt{1}$ | $p(\mathtt{1})$（与 $w_3$ 恒相等） | $\mathtt{A}$ | **$(\mathtt{1}, \mathtt{A})$** | 室内玛丽态：已知波长 $\mathtt{1}$，未历红觉 $\mathtt{B}$ |
| $w_3$ | $\mathtt{1}$ | $p(\mathtt{1})$（与 $w_2$ 恒相等） | $\mathtt{B}$ | **$(\mathtt{1}, \mathtt{B})$** | 出室玛丽态：赤字归零，开集从 $4$ 跃升至 $16$ |

并入 $q_{\mathrm{chrom}}$ 后，剩余分离赤字精确归零：$\operatorname{separationDeficit}(\operatorname{conceptJoin}(q_{\mathrm{lang}}, q_{\mathrm{chrom}}), q_{\mathrm{phen}}) = \varnothing$，分区拓扑从 $4$ 个开集严格精化为离散拓扑的 $2^4 = 16$ 个开集（`coordinate_inadequate_iff_strict_join_refinement`）。

:::

把第二阶段放回同一块棋盘，可以看到这一刀切在哪里。

::: {.viz src="qualia-fibers" preset="outside" height="500"}
第 1 轮玛丽走出房间，账本中紫色的一列记下色觉坐标 $q_{\mathrm{chrom}}$。它不经由 $q_{\mathrm{lang}}$ 分解，紫色虚线把两根纤维横向切开：四个旧赤字对全部被劈开，赤字归零，块数从 2 变成 4，开集从 4 个变成 $2^4 = 16$ 个。
:::

---

## 4.1.5 比较哲学评注：内格尔视角性、莱文解释鸿沟与先秦名实之辨

我们将本节的形式化结果与当代分析心灵哲学及先秦《墨经》认识论的对照汇总于下表：

| 心灵哲学与《墨经》范畴 | 形式化模型中的对应结构 | 核心定理裁决 | 哲学与认识论意蕴 |
| :--- | :--- | :--- | :--- |
| **黑白玛丽在室内的“闻知／说知”** | 语言读出 $q_{\mathrm{lang}}$ 与推理后处理 $p \circ q_{\mathrm{lang}}$ | `language_postprocessing_preserves_missing_distinction` | 确定性后处理无法打破符号通道 $\ker(q_{\mathrm{lang}})$ 的纤维盲区 |
| **走出房间的“亲知”（身观焉）** | 并入不经由旧坐标分解的新坐标 $q_{\mathrm{chrom}}$ | `separationDeficit_join_law`、`coordinate_inadequate_iff_strict_join_refinement` | 新感官坐标筛除残差对，严格扩大分区观测拓扑 |
| **颠倒光谱（Inverted Spectrum）** | $q_{\mathrm{pub}}(x)=q_{\mathrm{pub}}(y)$ 但 $q_{\mathrm{phen}}(x)\ne q_{\mathrm{phen}}(y)$ | `truthful_public_report_forces_phenomenal_agreement`、`inverted_spectrum_requires_premise_failure` | 与“现象可由真诚公共报告恢复”严格互斥 |
| **副现象论（Epiphenomenalism）** | 恒等干预下公共常值的现象分裂 | `phenomenal_difference_with_public_inertia` | 唯有彻底剥夺公共分离干预，现象残差才保持因果惰性 |

::: {.remark #rem-oph-ch04-s01-nagel-jackson-levine-structural-horizon title="去神秘化的第一人称视角：内格尔、杰克逊、莱文与《公孙龙子》“指物”及《墨经》“亲知”"}

本节的形式化定理为当代心灵哲学的“解释鸿沟”与中国古代名辩学的“闻知／说知／亲知”提供了统一的拓扑澄清：

1. **内格尔“视角性事实”与杰克逊“新知识”的拓扑定位**：为什么玛丽走出房间时确实获得了新知识，但这并不意味着世界上有超自然的“非物理灵魂实体”？[@thm-oph-ch04-s01-separation-deficit-join-and-postprocessing-obstruction]给出了最简洁的回答：只要房间内的符号通道 $q_{\mathrm{lang}}$ 相对于包含主体感官状态的配置空间 $X$ 是非单射的粗化投影（$q_{\mathrm{lang}}(w_2) = q_{\mathrm{lang}}(w_3)$），那么由 `language_postprocessing_preserves_missing_distinction` 知，对符号教材的任何推理后处理都无法逾越 $\ker(q_{\mathrm{lang}})$ 的纤维边界。玛丽走出房间所获得的，正是一个不经由 $q_{\mathrm{lang}}$ 分解的**新读出坐标** $q_{\mathrm{chrom}}$（$\neg \operatorname{Refines}(q_{\mathrm{chrom}}, q_{\mathrm{lang}})$）；由 `coordinate_inadequate_iff_strict_join_refinement` 与 `separationDeficit_join_law` 知，这一新坐标将她的分区观测拓扑严格扩大，并消除了分离赤字 $(w_2, w_3)$。这是一种**观察拓扑分辨率的严格精化**，而非本体论上的二元分裂。
2. **莱文“解释鸿沟”与副现象论的两难裁决**：约瑟夫·莱文在 *Materialism and Qualia: The Explanatory Gap*（1983）中追问，为什么任何物理—功能报告似乎都留有“为何此功能伴随此感受”的残差？[@thm-oph-ch04-s01-supervenience-residual-and-inverted-spectrum]将这一追问拆解为两条清晰的定理边界：如果某个定性差异真正处于**公共因果惰性**（`phenomenal_difference_with_public_inertia`），那么它在一切可容许干预下都无法产生任何公共分离，此时它确实无法由公共坐标决定，但也因此沦为连主体自己的口头报告都无法触及的因果孤岛；反之，只要主体能够通过真诚公共报告忠实传达其现象区分（`truthful_public_report_forces_phenomenal_agreement`），任何颠倒光谱或僵尸残差都必须以打破该真诚恢复前提为代价（`inverted_spectrum_requires_premise_failure`）。
3. **《墨经》“闻知、说知、亲知”的三分法印证**：《墨子·经上》第 80 条将知识来源严格区分为三类：“知：传受之，闻也；方不障，说也；身观焉，亲也。”用本节的形式语言来看：玛丽在黑白房间里阅读教材是**“闻知”**（获取语言读出 $q_{\mathrm{lang}}$）；她在房间里根据教材做逻辑推演是**“说知”**（执行跨越空间阻隔的确定性后处理 $\operatorname{postprocess} \circ q_{\mathrm{lang}}$，受限于 $\ker(q_{\mathrm{lang}})$）；而她走出房间亲眼目睹红番茄则是**“亲知”**（“身观焉”，直接接入第一人称感官坐标 $q_{\mathrm{chrom}}$ 以消减分离赤字）。《墨经》早在两千多年前便已洞察：哪怕“闻知”与“说知”推演至极，也无法替代“身观焉”的“亲知”对观测拓扑的直接精化。而当两个主体都拥有各自的“亲知”并试图在公共行为中辨认彼此的心智时，我们便进入了下一节（[4.2 节](ch04-s02-hao-river-debate-and-behavioral-other-minds.md)）的庄惠濠梁之辩与他心可识别性理论。

:::
