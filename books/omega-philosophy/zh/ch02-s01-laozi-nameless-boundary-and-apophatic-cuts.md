# 2.1 老子有名无名之辨、名言切分极限与定义逃逸核

在[第二章主章](ch02-relations-as-entities.md)中，我们以《老子》首章“道可道，非常道；名可名，非常名”为切入点，证明了视域 $H$ 内的任何概念 $C$ 要具有真部分边界（$C \subset H$），当且仅当它在视域内留下非空未名余量 $(H \setminus C).\operatorname{Nonempty}$（[@thm-phil-ch02-dao-boundary-and-relative-complement]）。本节将这一洞察推进至《老子》第一、三十二章及王弼《老子指略》《老子注》的核心命题：**当人类不仅使用单个名言，而是构筑起分层的“命名图册”（Naming Atlas）、无穷精化线索乃至完备的形式定义目录（Definition Catalog）时，名言切分的极限究竟在哪里？为什么“道常无名，朴虽小，天下莫能臣”与“始制有名，名亦既有，夫亦将知止，知止可以不殆”（《老子》第三十二章）在数学上体现为命名测度守恒、局部—全局图册精确性障碍与定义逃逸核（Definition Escape Kernel）？**

魏晋玄学奠基人王弼在《老子指略》中曾对“名”的内在界限作过一段极为精辟的逻辑剖析：“夫不能辩名，则不可与言理；不能定名，则不可与论实。凡名生于形，未有形生于名者也。故有此名，必有此形；有此形，必有其分。仁不得谓之圣，智不得谓之仁，则各有其实矣……故名号生乎形状，称谓出乎官司。名必有所分，称必有所由。有分则有不兼，有由则有不尽；不兼则大殊其真，不尽则不可以名，此可演而明也。”在王弼看来，一切“名”之所以有效，正因为它依循特定的“分”（概念切分 `CUT`）与“由”（生成规则或解码路径）；而只要“有分”就必然“有不兼”，只要“有由”就必然“有不尽”——甚至连“道”这个至高称谓本身，也只是“取乎万物之所由”的假名，一旦被当作实指概念放进语言系统，同样受制于“名必有所分”的边界法则。

本节通过三组经由 Lean 4 内核验证的形式定理，将《老子》与王弼的“有分则有不兼，有由则有不尽”严格刻画为命名系统的可数性、暗面测度守恒、道名真部分特化、局部—全局图册精确性判据以及盲核障碍与相对语义对角线逃逸定理。

---

## 2.1.1 分层命名系统、局部—全局图册与盲核余量的形式定义

为了度量任何命名体系与定义族在状态载体上的覆盖极限，我们引入分层命名系统、状态线索映射、定义族盲核余量以及相对语义对角线目标的形式定义。

::: {.definition #def-oph-ch02-s01-naming-atlas-and-definition-escape-kernel title="分层命名系统、局部—全局状态线索图册与定义逃逸盲核（NamingSystem, Atlas Thread Map & Blind Kernel Residual）"}
设 $X$ 为底层状态载体类型。

1. **分层命名系统与已命名域（`NamingSystem` & `namedSet`）**：载体 $X$ 上的一个**命名系统** $\mathcal{N}$ 由名称类型 $\operatorname{Name}$、名称高度函数 $h : \operatorname{Name} \to \mathbb{N}$ 以及部分指称映射 $\operatorname{assign} : \operatorname{Name} \to \operatorname{Option} X$ 组成，满足每一有限高度层 $L_n := \{w : \operatorname{Name} \mid h(w) \le n\}$ 均为有限集。记被该系统实际命名的载体子集为 $\operatorname{named}(\mathcal{N}) := \{x \in X \mid \exists w : \operatorname{Name},\; \operatorname{assign}(w) = \operatorname{some}(x)\}$。
2. **特指“道名”与表达式语义视域（`daoName` & Horizon Semantics）**：设语言表达式类型 $\operatorname{Expr}$ 配备语义指称映射 $\operatorname{meaning} : \operatorname{Expr} \to \operatorname{Set} X$ 及特指表达 $\operatorname{daoName} \in \operatorname{Expr}$。若每个表达式的指称均落在视域 $H \subseteq X$ 之内且留下非空相对余量（$\forall e,\; \operatorname{meaning}(e) \subseteq H \land (H \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$），称该语义体系满足**普遍有分不兼前提**。
3. **精化图册的状态—线索映射（State-Thread Atlas Map）**：给定相容读出系统 $\{q_k : X \to C_k\}$，将每个底层状态 $x \in X$ 映为其全层级读出轨迹 $\{q_k(x)\}_k$ 的映射 $\Theta : X \to \operatorname{Thread}$ 称为**局部—全局图册线索映射**。
4. **定义族盲核余量与相对语义对角线（`blindResidual` & `relativeSemanticDiagonal`）**：
   - 给定当前读出 $q : X \to B$、候选定义族 $\Gamma = \{d_i : X \to D_i\}_{i \in I}$ 以及目标概念 $\operatorname{target} : X \to T$，其**定义盲核余量** $\operatorname{blindResidual}(\Gamma, q, \operatorname{target})$ 由所有满足以下条件的状态对 $(x, y) \in X \times X$ 组成：它们在当前读出 $q$ 及定义族 $\Gamma$ 的全部定义下均完全不可分辨（$q(x) = q(y) \land \forall i \in I,\; d_i(x) = d_i(y)$），却在目标概念下相异（$\operatorname{target}(x) \ne \operatorname{target}(y)$）。
   - 给定解码器目录空间 $\mathcal{D}$ 上的潜在概念（Latent Concept）$L : \mathcal{D} \to C$、解码评估映射 $\operatorname{eval} : \mathcal{D} \to (C \to V)$ 以及值空间 $V$ 上的无不动点扭转映射 $\tau : V \to V$（$\forall v,\; \tau(v) \ne v$），定义**相对语义对角线目标**为 $T_{\mathrm{diag}}(d) := \tau(\operatorname{eval}(d)(L(d)))$。
:::

---

## 2.1.2 命名系统的可数性、暗面测度守恒与稠密边界失效

任何由有限符号层逐步生成的命名体系（无论词汇表如何无限递推扩展），在面对不可数连续统载体时究竟能照亮多大比例的存在？

::: {.theorem #thm-oph-ch02-s01-naming-countability-and-dark-side-conservation title="命名层有限覆盖可数性、暗面测度守恒律与无限制稠密命名边界失效定理" lean="D5/S0/Naming/NamingSystem.name_layer_finite D5/S0/Naming/NamingSystem.named_countable D5/S0/Naming/NamingSystem.dark_side_conservation D5/S0/Naming/DenseNamingBoundary.unrestricted_dense_boundary_fails"}
在 Lean 4 形式化内核中，关于分层命名系统的覆盖极限与边界拓扑，以下四项定理成立：

1. **名称空间的分层有限可数性定理（`name_layer_finite`）**：任何命名系统 $\mathcal{N}$ 的名称类型 $\operatorname{Name}$ 皆由一列各自有限的高度层 $\{L_n\}_{n \in \mathbb{N}}$ 完全覆盖，因而名称类型 $\operatorname{Name}$ 恒为可数类型（`Countable Name`）。
2. **已命名载体域的可数性定理（`named_countable`）**：在任意载体 $X$ 上，被命名系统 $\mathcal{N}$ 的部分指称映射 $\operatorname{assign}$ 所触及的已命名点集 $\operatorname{named}(\mathcal{N}) \subseteq X$ 恒为可数集（`Set.Countable`）。
3. **可数命名族下的暗面测度守恒定理（`dark_side_conservation`）**：设载体 $X$ 为不可数类型（`[Uncountable X]`），配备无原子（Atomless）、$\sigma$-有限的体积测度 $\mu$，且 $\{\mathcal{N}_k\}_{k \in \mathbb{N}}$ 为任意可数多个命名系统组成的命名图册族。则该命名族所能命名的全部点集之并 $\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)$ 的测度恒严格为零，从而未命名的“暗面余量”全测度守恒：
   $$\mu\!\left(\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)\right) = 0.$$
4. **无限制布尔命名下的稠密边界失效定理（`unrestricted_dense_boundary_fails`）**：存在一族布尔命名映射与相应的边界集，使得每个命名映射在各自边界外处处连续、且任意两个相异布尔状态均在某坐标下被严格分离，但所有这些命名边界的并集在载体空间中依然不是稠密的。
:::

::: {.proof}
1. 在 `NamingSystem.lean` 中，由于每个名称 $w \in \operatorname{Name}$ 具有有限自然数高度 $h(w) \in \mathbb{N}$，全类型 $\operatorname{Name} = \bigcup_{n \in \mathbb{N}} L_n$ 是可数多个有限层 $L_n$ 的并集，故可数。
2. 已命名集 $\operatorname{named}(\mathcal{N})$ 包含于可数名称集在部分函数 $\operatorname{assign}$ 下的像，由可数集在函数下的像仍可数（`Set.Countable.image`）立得 `named_countable`。
3. 在无原子测度空间上，每个单点集 $\{x\}$ 的测度为 $0$；因每个 $\operatorname{named}(\mathcal{N}_k)$ 可数，可数多个可数集之并 $\bigcup_{k \in \mathbb{N}} \operatorname{named}(\mathcal{N}_k)$ 仍为可数集，由测度的可数可加性知其总测度为 $\sum 0 = 0$。
4. 在 `DenseNamingBoundary.lean` 中，在离散与有限布尔乘积模型上显式构造空边界（$\emptyset$）分离读出族：因离散空间上空集之外处处连续，且坐标投影足以分离相异布尔点，但空边界之并仍为空集 $\emptyset$，在非空布尔空间中绝不稠密。完整证明由 Lean 内核检查。
:::

定理 [@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation] 为《老子》第三十二章“道常无名，朴虽小，天下莫能臣”提供了震撼的测度论注脚：只要人类的命名系统遵循“有限符号、分层构造”的语法（`name_layer_finite`），哪怕我们将可数无穷多套命名字典汇集在一起，它们在无原子连续统上所捕获的“有名之域”测度依然为 $0$（`dark_side_conservation`），那未被名言穷尽的“无名之朴”在测度上恒占满整体！

---

## 2.1.3 “道名”的真部分特化与局部—全局图册精确性判据

既然名言无法在体积上穷尽无名之域，那么在概念视域 $H$ 内部，当我们勉强为整体起一个字号叫做“道”（`daoName`）时，或者当我们试图用局部观察线索拼接全局状态时，会遇到怎样的形式法则？

::: {.theorem #thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness title="道名真部分特化、全视域零余量、局部—全局图册精确性判据与三层量词分离定理" lean="D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.dao_name_is_a_proper_part_under_the_same_premises D5/S3/ConceptDynamics/Negation/DaoConceptBoundarySpecialization.whole_horizon_leaves_no_remainder D5/S3/ConceptDynamics/RefinementGeometry/LocalGlobalAtlasExactness.local_global_atlas_exactness D5/S3/ConceptDynamics/RefinementGeometry/ThreeLevelQuantifierSeparation.compatible_family_exists_does_not_imply_global_source"}
在 Lean 4 形式化内核中，关于“道名”边界特化与局部—全局图册粘合，以下四项定理成立：

1. **普遍有分前提下“道名”自身的真部分特化定理（`dao_name_is_a_proper_part_under_the_same_premises`）**：若语言体系中的每一个表达式 $e \in \operatorname{Expr}$ 的指称 $\operatorname{meaning}(e)$ 均落在视域 $\operatorname{horizon} \subseteq X$ 之内并在视域中留下非空相对余量，则哪怕是被特指为“道”的那个名称符号 $\operatorname{daoName} \in \operatorname{Expr}$，其形式指称也必然只是该视域的一个真子集：
   $$\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}.$$
2. **全视域无余量退化引理（`whole_horizon_leaves_no_remainder`）**：对任意视域 $\operatorname{horizon} \subseteq X$，若将整个视域当作单一概念从自身中扣除，其相对未名余量恒为空集：
   $$\operatorname{relativeNegation}(\operatorname{horizon},\; \operatorname{horizon}) = \operatorname{horizon} \setminus \operatorname{horizon} = \emptyset.$$
3. **局部—全局图册精确性的核与值域双重准则（`local_global_atlas_exactness`）**：精化系统的局部—全局状态线索映射 $\Theta : X \to \operatorname{Thread}$ 为双射，当且仅当其等价核为最细相等关系（$\operatorname{Setoid.ker}(\Theta) = \bot$，无全局重影）且其实现像集充满全部相容线索空间（$\operatorname{Set.range}(\Theta) = \top$，无虚悬线索）；在布尔载体上存在单射非满射与满射非单射的显式分离反例。
4. **局部相容族存在不蕴涵全局源状态实现定理（`compatible_family_exists_does_not_imply_global_source`）**：在恒等转移约束下，全真两坐标局部读出族 $\operatorname{allTrueFamily}$ 构成合法的局部相容族，但常假读出系统虽严格遵守同一恒等转移约束，却不存在任何全局源状态能够实现该局部相容族。
:::

::: {.proof}
1. 在 `DaoConceptBoundarySpecialization.lean` 中，将全称前提 $\forall e,\; \operatorname{meaning}(e) \subseteq \operatorname{horizon} \land (\operatorname{horizon} \setminus \operatorname{meaning}(e)).\operatorname{Nonempty}$ 实例化于特指符号 $e := \operatorname{daoName}$，再直接调用 `concept_boundary_iff_nonempty_remainder` 的右向左方向，即得 $\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}$。
2. 由集合差的自反消去律 `Set.diff_self`，$\operatorname{horizon} \setminus \operatorname{horizon} = \emptyset$ 恒成立。
3. 在 `LocalGlobalAtlasExactness.lean` 中，函数 $\Theta$ 单射当且仅当 $\operatorname{Setoid.ker}(\Theta) = \bot$，满射当且仅当 $\operatorname{Set.range}(\Theta) = \operatorname{Set.univ}$；在 `Bool` 上构造嵌入与坍缩映射即分别给出单射非满射与满射非单射的见证。
4. 在 `ThreeLevelQuantifierSeparation.lean` 中，恒等转移下 $(\mathrm{true}, \mathrm{true})$ 满足相容方程 $\mathrm{id}(\mathrm{true}) = \mathrm{true}$，而常假读出在一切状态上均输出 $(\mathrm{false}, \mathrm{false}) \ne (\mathrm{true}, \mathrm{true})$，故无全局实现源。完整证明由 Lean 内核检查。
:::

---

## 2.1.4 定义逃逸盲核障碍与相对语义对角线不完备定理

如果观察者面对一个未知的目标概念 $\operatorname{target}$，试图从某个候选定义库 $\Gamma$ 中挑选有限条定义来捕捉它，或者试图寻找一个“万能潜在概念”（Universal Latent Concept）$L$ 来统摄一切语义解码，何时会遭遇不可逾越的定义逃逸（Definition Escape）？

::: {.theorem #thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal title="定义盲核障碍二分定理与相对语义对角线逃逸定理" lean="D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.no_fixed_latent_is_universally_adequate"}
在 Lean 4 形式化内核中，关于定义族盲核余量与相对语义对角线逃逸，以下三项定理成立：

1. **定义盲核余量的可恢复性二分障碍定理（`blind_kernel_obstruction`）**：在非空状态空间 $X$（`[Nonempty X]`）上，给定当前读出 $q$、候选定义族 $\Gamma$ 与目标概念 $\operatorname{target}$：
   - (i) **零盲核蕴涵全扩张可恢复**：若盲核余量为空（$\operatorname{blindResidual}(\Gamma, q, \operatorname{target}) = \emptyset$），则 $\operatorname{target}$ 必然可由并入全部 $\Gamma$ 后的完整语言扩张精确恢复，且系统要么满足有限定义选择充分性，要么需要无穷紧化；
   - (ii) **非空盲核阻断一切有限定义子集**：反之，只要盲核余量非空（$\operatorname{blindResidual}(\Gamma, q, \operatorname{target}).\operatorname{Nonempty}$），则从 $\Gamma$ 中选取的**任何有限定义列表或任意子族**都绝对无法恢复 $\operatorname{target}$，有限选择充分性必然失败。
2. **满射解码目录上的相对语义对角线逃逸定理（`relative_semantic_diagonal_target_inadequate_of_surjective`）**：若解码器目录评估映射 $\operatorname{eval} : \mathcal{D} \to (C \to V)$ 是满射且值空间扭转映射 $\tau : V \to V$ 无不动点，则由对角线构造的目标概念 $T_{\mathrm{diag}}(d) = \tau(\operatorname{eval}(d)(L(d)))$ 绝不可能通过潜在概念 $L : \mathcal{D} \to C$ 分解（即不存在 $g : C \to V$ 使得 $T_{\mathrm{diag}} = g \circ L$）。
3. **不存在普遍充足的固定潜在概念定理（`no_fixed_latent_is_universally_adequate`）**：对于任意具有无不动点扭转 $\tau : V \to V$ 的输出空间以及解码器空间上的**任意固定潜在概念** $L$，恒存在一个显式构造的目标概念 $T$，使得 $T$ 无法通过该潜在概念 $L$ 分解（即没有任何单一潜在概念能穷尽一切目标语义）。
:::

::: {.proof}
1. 在 `BlindKernelObstruction.lean` 中，当 $\operatorname{blindResidual}(\Gamma, q, \operatorname{target}) = \emptyset$ 时，全语言扩张 $(q, \Gamma)$ 的等价核包含于 $\operatorname{target}$ 的等价核，利用 `Nonempty X` 选取代表元即构造出全局恢复映射，并按经典排中律分为有限子族已足够或需无穷紧化两支，证得 (i)；当 $\operatorname{blindResidual}(\Gamma, q, \operatorname{target})$ 含有见证对 $(x_0, y_0)$ 时，$x_0$ 与 $y_0$ 在 $q$ 及 $\Gamma$ 的所有定义上取值均相同，故在任何有限子列表或子族上取值亦相同，但 $\operatorname{target}(x_0) \ne \operatorname{target}(y_0)$，直接阻断任何因子分解，证得 (ii)。
2. 在 `RelativeSemanticDiagonal.lean` 中，假定存在因子 $g : C \to V$ 使得 $T_{\mathrm{diag}} = g \circ L$。由 $\operatorname{eval}$ 的满射性，取解码器 $d_* \in \mathcal{D}$ 使得 $\operatorname{eval}(d_*) = g$；在 $d_*$ 处求值得 $g(L(d_*)) = T_{\mathrm{diag}}(d_*) = \tau(\operatorname{eval}(d_*)(L(d_*))) = \tau(g(L(d_*)))$，从而 $g(L(d_*)) \in V$ 成为 $\tau$ 的不动点，与 $\tau$ 无不动点矛盾！
3. 对任意给定的潜在概念 $L$，直接取恒等满射解码目录上的对角线目标 $T_{\mathrm{diag}}$ 并调用第 2 款，即证不存在对一切目标普遍充足的固定潜在概念 $L$。完整证明由 Lean 内核检查。
:::

盲核障碍回答了“能不能恢复”，但没有说明并入一条定义时余量究竟怎样收缩，也没有说明同时追问多个目标时盲区怎样叠加。下面三条定理补上这本细账。记读出 $q$ 相对目标 $T$ 的**缺陷关系**为 $\operatorname{defect}(q, T) := \{(x, y) \in X \times X \mid q(x) = q(y) \land T(x) \ne T(y)\}$；盲核余量 $\operatorname{blindResidual}(\Gamma, q, T)$ 正是 $\operatorname{defect}(q, T)$ 中在 $\Gamma$ 的每条定义上取值都相同的状态对。

::: {.theorem #thm-oph-ch02-s01-residual-join-and-multi-target-residual title="缺陷关系联合律、潜在概念充足性的缺陷判据与多目标盲核并集律" lean="D5/S3/ConceptDynamics/DefinitionEscape/ResidualJoinLaw.residual_join_law D5/S3/ConceptDynamics/DefinitionEscape/LatentAdequacyCriterion.target_inadequate_iff_defect_nonempty D5/S3/ConceptDynamics/DefinitionEscape/MultiTargetBlindResidual.familyBlindResidual_eq_iUnion"}
1. **缺陷关系联合律（`residual_join_law`）**：对任意读出 $q : X \to C$、单条定义 $d : X \to D$ 与目标 $T : X \to V$，
   $$\operatorname{defect}\big(\operatorname{conceptJoin}(q, d),\; T\big) = \operatorname{defect}(q, T) \cap \{(x, y) \mid d(x) = d(y)\}.$$
2. **充足性的缺陷判据（`target_inadequate_iff_defect_nonempty`）**：在非空状态空间 $X$（`[Nonempty X]`）上，目标 $T$ 不能经由潜在读出 $L$ 分解（$\neg \operatorname{Refines}(T, L)$），当且仅当 $\operatorname{defect}(L, T)$ 非空。
3. **多目标盲核并集律（`familyBlindResidual_eq_iUnion`）**：对定义族 $\Gamma$、当前读出 $q$ 与以 $I$ 为索引的目标族 $\{T_i\}_{i \in I}$，联合目标 $(T_i)_{i \in I}$ 的盲核余量等于各分量盲核余量之并：
   $$\operatorname{blindResidual}\big(\Gamma, q, (T_i)_{i \in I}\big) = \bigcup_{i \in I} \operatorname{blindResidual}(\Gamma, q, T_i).$$
:::

::: {.proof}
第 1 项逐对展开：$(x, y)$ 落在左端，当且仅当 $(q(x), d(x)) = (q(y), d(y))$ 且 $T(x) \ne T(y)$，即 $(x, y) \in \operatorname{defect}(q, T)$ 且 $d(x) = d(y)$。第 2 项中，缺陷对 $(x, y)$ 使任何因子 $g$ 都须同时满足 $g(L(x)) = T(x)$ 与 $g(L(y)) = T(y)$，而 $L(x) = L(y)$、$T(x) \ne T(y)$，矛盾；反之缺陷为空时 $T$ 在 $L$ 的每根纤维上取常值，借 `Nonempty X` 选代表元即可构造因子。第 3 项中，联合目标在一对状态上取值不同，当且仅当某个分量目标取值不同。完整证明由 Lean 内核检查。
:::

第 1 项把“并入一条定义”变成一次集合求交：余量只会被新定义的等值核裁剪，不会凭空生长。第 3 项则说明，同时追问多个目标时盲区只会叠加，不会相互抵消：只要有一个分量目标逃逸，联合目标就逃逸。

---

## 2.1.5 命名层预算、盲核余量与相对语义对角线逃逸的有限算例

我们用一个四状态空间与二元潜在概念的显式算例，将定理 [@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation] 至 [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal] 落实为一目了然的有限表格运算。

::: {.example #ex-oph-ch02-s01-naming-layer-budget-and-blind-kernel-escape title="四状态空间上的定义族盲核障碍验算与二元潜在概念 C = {0,1} 上的相对语义对角线逃逸构造"}
**第一部分：候选定义族 $\Gamma = \{d_1, d_2\}$ 的盲核余量审计（定理 [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal] 第 (1) 款）。**
设状态空间为 $X = \{s_1, s_2, s_3, s_4\}$，当前粗读出为 $q(s_1) = q(s_2) = q(s_3) = 0$，$q(s_4) = 1$。观察者手头拥有一个包含两条布尔定义的候选定义库 $\Gamma = \{d_1, d_2\}$：
$$d_1(s_1) = 0,\quad d_1(s_2) = d_1(s_3) = d_1(s_4) = 1; \qquad d_2(s_1) = 1,\quad d_2(s_2) = d_2(s_3) = d_2(s_4) = 0.$$
注意在 $(q, d_1, d_2)$ 的联合扫描下，$s_2$ 与 $s_3$ 的全定义读出向量完全重合：
$$(q(s_2), d_1(s_2), d_2(s_2)) = (0, 1, 0) = (q(s_3), d_1(s_3), d_2(s_3)).$$
现在对比两个不同的目标概念 $T_{\mathrm{vis}}$（可见目标）与 $T_{\mathrm{esc}}$（逃逸目标）：

- **可见目标 $T_{\mathrm{vis}}$**：设 $T_{\mathrm{vis}}(s_1) = 0$，$T_{\mathrm{vis}}(s_2) = T_{\mathrm{vis}}(s_3) = 1$，$T_{\mathrm{vis}}(s_4) = 2$。此时由于 $T_{\mathrm{vis}}(s_2) = 1 = T_{\mathrm{vis}}(s_3)$，盲核余量 $\operatorname{blindResidual}(\Gamma, q, T_{\mathrm{vis}}) = \emptyset$；由 `blind_kernel_obstruction` 第 (i) 款，$T_{\mathrm{vis}}$ 可由完整语言扩张恢复。事实上单条定义已足够：$\operatorname{defect}(q, T_{\mathrm{vis}}) = \{(s_1, s_2), (s_2, s_1), (s_1, s_3), (s_3, s_1)\}$，而 $d_1$ 在这四对上取值都不同，由 [@thm-oph-ch02-s01-residual-join-and-multi-target-residual] 第 1 项得 $\operatorname{defect}(\operatorname{conceptJoin}(q, d_1), T_{\mathrm{vis}}) = \emptyset$，再由第 2 项，$T_{\mathrm{vis}}$ 经由 $(q(x), d_1(x)) \mapsto T_{\mathrm{vis}}(x)$ 分解。
- **逃逸目标 $T_{\mathrm{esc}}$**：设 $T_{\mathrm{esc}}(s_1) = 0$，$T_{\mathrm{esc}}(s_2) = 1$，**$T_{\mathrm{esc}}(s_3) = 2$**，$T_{\mathrm{esc}}(s_4) = 3$。此时状态对 $(s_2, s_3)$ 与 $(s_3, s_2)$ 落入盲核余量：
  $$\operatorname{blindResidual}(\Gamma, q, T_{\mathrm{esc}}) = \{(s_2, s_3),\; (s_3, s_2)\} \ne \emptyset.$$
  由 `blind_kernel_obstruction` 第 (ii) 款，无论观察者如何组合 $\Gamma$ 中的定义（取 $\{d_1\}$、$\{d_2\}$ 或全集 $\{d_1, d_2\}$），都绝不可能分辨 $s_2$ 与 $s_3$，$T_{\mathrm{esc}}$ 从定义库 $\Gamma$ 中彻底逃逸！

**第二部分：二元潜在概念 $C = \{0, 1\}$ 上的相对语义对角线逃逸（定理 [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal] 第 (2)、(3) 款）。**
设潜在概念坐标空间为 $C = \{0, 1\}$，输出值空间为 $V = \{0, 1\}$，无不动点扭转为比特翻转 $\tau(v) = 1 - v$。从 $C$ 到 $V$ 的全部可能解码函数共有 $2^2 = 4$ 个，记解码器目录为 $\mathcal{D} = \{g_{00}, g_{01}, g_{10}, g_{11}\}$（其中 $g_{ab}(0) = a, g_{ab}(1) = b$）。任意固定一个潜在概念分类映射 $L : \mathcal{D} \to \{0, 1\}$，例如令：
$$L(g_{00}) = 0, \qquad L(g_{01}) = 0, \qquad L(g_{10}) = 1, \qquad L(g_{11}) = 1.$$
按照 `relative_semantic_diagonal_target_inadequate_of_surjective` 构造相对语义对角线目标 $T_{\mathrm{diag}}(d) = 1 - d(L(d))$，逐项计算如下表：

| 解码器 $d \in \mathcal{D}$ | 解码表 $(d(0), d(1))$ | 潜在概念读出 $L(d) \in C$ | 自身评估值 $d(L(d))$ | 对角线逃逸目标 $T_{\mathrm{diag}}(d) = 1 - d(L(d))$ | 为何 $T_{\mathrm{diag}} \ne d \circ L$？ |
| :--- | :---: | :---: | :---: | :---: | :--- |
| $g_{00}$ | $(0, 0)$ | $0$ | $g_{00}(0) = 0$ | $1 - 0 = 1$ | 在 $d = g_{00}$ 处 $T_{\mathrm{diag}}(g_{00}) = 1 \ne 0 = g_{00}(L(g_{00}))$ |
| $g_{01}$ | $(0, 1)$ | $0$ | $g_{01}(0) = 0$ | $1 - 0 = 1$ | 在 $d = g_{01}$ 处 $T_{\mathrm{diag}}(g_{01}) = 1 \ne 0 = g_{01}(L(g_{01}))$ |
| $g_{10}$ | $(1, 0)$ | $1$ | $g_{10}(1) = 0$ | $1 - 0 = 1$ | 在 $d = g_{10}$ 处 $T_{\mathrm{diag}}(g_{10}) = 1 \ne 0 = g_{10}(L(g_{10}))$ |
| $g_{11}$ | $(1, 1)$ | $1$ | $g_{11}(1) = 1$ | $1 - 1 = 0$ | 在 $d = g_{11}$ 处 $T_{\mathrm{diag}}(g_{11}) = 0 \ne 1 = g_{11}(L(g_{11}))$ |

看表中最后一列：对于全部 4 个候选解码函数 $g_{ab}$，$T_{\mathrm{diag}}$ 都精准地在对应的对角见证点 $d = g_{ab}$ 处与 $g_{ab} \circ L$ 唱反调（更为直观的是，$L(g_{10}) = L(g_{11}) = 1$，但 $T_{\mathrm{diag}}(g_{10}) = 1 \ne 0 = T_{\mathrm{diag}}(g_{11})$，直接撕裂了 $L$ 的纤维）！这以最简练的有限算术证实了 `no_fixed_latent_is_universally_adequate`：没有任何固定潜在概念 $L$ 能统摄一切目标语义。
:::

---

## 2.1.6 比较哲学评注：王弼《老子指略》“名必有所分”与否定神学边界

::: {.remark #rem-oph-ch02-s01-laozi-wang-bi-and-apophatic-philosophy title="《老子》第三十二章“知止不殆”、王弼《老子指略》与定义逃逸的形式会通"}
本节的三组形式定理将《老子》与王弼玄学中关于“有名”与“无名”的哲学思辨，转化为可严格审计的数学结构：

1. **王弼“有分则有不兼，有由则有不尽”的形式对应**：王弼在《老子指略》中指出，连“道”这一最高范畴，只要作为一个名号（`daoName`）进入话语体系，也是“取乎万物之所由”的称谓，绝不能与那无所不包的无名整体混为一谈。定理 [@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness]（第 (1)、(2) 款）将王弼的论证刻画得淋漓尽致：若把概念强行撑满全视域（$C = H$），则 `whole_horizon_leaves_no_remainder` 表明它不再留下任何对立面余量，从而丧失一切概念辨析力；反之，只要语言系统遵循“名必有所分”（每个表达都在视域内留有非空余量），`dao_name_is_a_proper_part_under_the_same_premises` 就严格证明 $\operatorname{meaning}(\operatorname{daoName}) \subset \operatorname{horizon}$——被说出的“道名”永远只是视域的真部分，这就是“道可道，非常道；名可名，非常名”的精确逻辑内核。
2. **《老子》第三十二章“始制有名，名亦既有，夫亦将知止”与盲核诊断**：《老子》既承认“始制有名”对于建构人间秩序与知识分类（`NamingSystem`）的必要性，又谆谆告诫“名亦既有，夫亦将知止，知止可以不殆”。何谓“知止”？在定理 [@thm-oph-ch02-s01-naming-countability-and-dark-side-conservation]（`dark_side_conservation`）与定理 [@thm-oph-ch02-s01-blind-kernel-obstruction-and-semantic-diagonal]（`blind_kernel_obstruction`、`no_fixed_latent_is_universally_adequate`）的照耀下，“知止”绝不是反智主义的放弃思考，而是清醒地认识到：**任何有限生成或固定潜在概念 $L$ 的定义图册都存在非空的盲核余量与对角线逃逸目标 $T_{\mathrm{diag}}$**。知道现有定义体系的盲核边界在哪里，不在盲核非空时强行用旧教条裁剪新现象，正是“知止可以不殆”的方法论智慧。
3. **局部相容名言与全局源实在的分离（`local_global_atlas_exactness` 与 `compatible_family_exists_does_not_imply_global_source`）**：王弼在《老子指略》中还批评当时名家与形名学派误以为“只要多方名言在逻辑上彼此相合，便已握住天下之实”。定理 [@thm-oph-ch02-s01-dao-name-proper-part-and-atlas-exactness]（第 (3)、(4) 款）从精化几何学角度证明了王弼这大批判断的深刻性：局部读出线索即便在所有转移规则下完美相容（`CompatibleFamilyExists`），若状态—线索图册映射 $\Theta$ 未能同时满足核为零（$\operatorname{Setoid.ker}(\Theta) = \bot$）与值域满射（$\operatorname{Set.range}(\Theta) = \top$），局部相容的名言拼图依然可能悬空而找不到任何全局源状态（`Not (GlobalSource ...)`）。
:::
