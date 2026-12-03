# 1.2 华严因陀罗网重重无尽、相即相入自同态与局部粘合阻断

在[第一章主章](ch01-single-field-and-indra-net.md)第 1.3 节中，我们通过规范依值纤维等价与三宝珠奇环反例（[@thm-relig-ch01-dependent-fiber-and-gluing-obstruction]）初步揭示了华严宗因陀罗网（*Indrajāla*，帝释天宝珠网）的核心张力：当各颗摩尼宝珠是同一全局法界基底的纤维投影时，它们自然圆融无碍；而当缺乏统一基底时，局部两两相容的规则可能遭遇全局粘合阻断。本节深入唐代华严宗三祖法藏大师（643–712）在《华严五教章》《华严游心法界记》与《妄尽还源观》中所建立的**“六相圆融”**与**“相即相入”**教理，从范畴论中的**类型值层（Sheaf of Types）等化子理论**与**超图无环树流交性质（Running Intersection Property）**出发，彻底解决三个决定因陀罗网数学可解性的深层问题：

1. **相即相入的范畴层论条件是什么？** 在一个带有两两拉回（Pairwise Pullbacks）的局部视域覆盖网中，局部宝珠截面族在交叠拉回处的一致性（“主伴互映”）何时能唯一地粘合为一个全局法界截面（“总相”）？
2. **当局部宝珠网包含长度 $\ge 4$ 的无弦诱导环（Induced Cycle）或不被任何单一宝珠收摄的高阶团（Nonconformal Clique）时，为何两两交叠处的百分之百一致仍会遭遇全局空解阻断？**
3. **即便宝珠网的连接图是一棵无环树（Tree），如果违背了“流交性质（Running Intersection）”，仅靠树边上的完全投影匹配能否保证全局法界状态的存在？**

## 1.2.1 范畴层等化子与流交树解码：相即相入与总别圆融的正面构造

法藏大师在《华严一乘教义分齐章》（卷四）中以“相即（*xiangji*，自体空与他的本体层面同一）”与“相入（*xiangru*，有力摄持与无力潜入的作用交映）”解释因陀罗网中每一颗宝珠（别相）如何映射并参与构造成就整个法界（总相）。在范畴论与预层（Presheaf）语言中，这一“总相与别相、同相与异相、成相与坏相”的六相圆融结构，恰恰对应于**站点覆盖上的局部截面等化子（Pairwise Equalizer of Local Sections）向全局截面的唯一粘合**。

在我们的形式化比较模型（**`MODEL`**）中，设法界视域范畴为 $\mathcal{C}$，全局对象为 $U \in \mathcal{C}$，各颗摩尼宝珠的局部观察视域构成 $U$ 的一个带两两拉回（`E.HasPullbacks`）的预零阶超覆盖（`PreZeroHypercover U`）$E$，而状态或法相赋值则建模为逆变类型值预层 $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$。两颗宝珠视域在交叠拉回处具有相同的映现影相，精确定义为它们属于一对多余跨度指标的**成对等化子截面类型** $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$。

形式化定理 `sheaf_sections_equiv_pairwise_equalizer`（**`LEAN ✓`**）严格证明：只要预层 $F$ 对覆盖预筛 $E.\mathrm{presieve}_0$ 满足**层条件（Sheaf Condition，`IsSheafFor F`）**，那么从全局法界截面 $F.\mathrm{obj}(\mathrm{op}\,U)$ 到局部相容宝珠截面族的规范限制映射 `toSections` 就是一个**严格的双射等价（Equivalence）**，且每一个在两两拉回交叠处相容的局部宝珠截面族都存在**唯一**的全局法界截面（`∃! globalSection`）将其无损统摄！

在华严哲学中，这就是“总相即是别相之成，别相不离总相而立”的范畴论定理：层条件正是保证“多珠互映（成对等化子）”与“一法界心（全局截面）”严格同构的数学公理。若将后来华严宗四祖清凉澄观（738–839）在《华严法界玄镜》中总结的**“四法界”**投射到这一层论框架中，四重境界的数学分工便一目了然：

- **事法界（*shi fajie*，诸法差别界）**：对应于未施加全局粘合约束时的各个局部视域对象 $U_i$ 及其局部截面集合 $F(U_i)$；
- **理法界（*li fajie*，真如平等界）**：对应于承载整个站点覆盖的底层全局基底对象 $U$ 与统一的层公理规则 `IsSheafFor F`；
- **理事无碍法界（*lishi wuai fajie*）**：对应于从全局截面 $F(U)$ 向各局部宝珠视域的无损限制映射 `toSections` 及其唯一粘合逆映射（全局理体与局部事相之间的双向双射同构）；
- **事事无碍法界（*shishi wuai fajie*）**：对应于在成对拉回等化子 $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$ 中，任意两颗局部宝珠截面无需退回抽象虚空、直接通过交叠拉回 $U_i \times_U U_j$ 彼此印证并共同决定全局截面的重重互映网络！

更进一步，在有限离散变量域 $\mathrm{Var}$ 与有限节点域 $\mathrm{Node}$ 上，我们如何给出一个**无需存在性神谕、完全可计算的显式全局粘合解码器**？设宝珠节点图 $T : \operatorname{SimpleGraph}(\mathrm{Node})$ 是一棵树（`T.IsTree`），每颗宝珠 $n \in \mathrm{Node}$ 观察的变量视域为 $S(n) \subseteq \mathrm{Var}$，且视域族满足**流交性质（`RunningIntersection T S`）**——即对于任意共享同一变量 $x \in S(p) \cap S(q)$ 的两颗宝珠 $p, q$，$x$ 必定出现在树 $T$ 中连接 $p$ 与 $q$ 的唯一路径上的每一颗中间宝珠视域内（“中间不隔断”）。

$$
\forall p, q \in \mathrm{Node},\ \forall x \in S(p) \cap S(q),\ \forall m \in \operatorname{Path}(T, p, q),\ x \in S(m).
$$

形式化定理 `decode_spec`（**`LEAN ✓`**）证明：对于任何在每颗宝珠处选定一条合法局部行 $a(n) \in \mathrm{rows}(n)$ 且在每条树边分隔集 $S(p) \cap S(q)$ 上相互一致的有限证书（`Valid T S rows a`），显式有限查找解码器 $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a)$ 所构造的全局赋值，在每一颗宝珠视域 $S(n)$ 上的限制都**分毫不差地还原**该宝珠选定的局部行 $a(n)$！

::: {.viz src="nidana-indra-net" preset="ritree" height="500"}
流交树的解码。弦 $v_0 v_2$（虚线，分隔集 $\{v_0, v_2\}$）把四珠环剖成两颗三变量宝珠 $n_1 = \{v_0, v_1, v_2\}$ 与 $n_2 = \{v_0, v_2, v_3\}$，证书取 $a(n_1) = 111$、$a(n_2) = 110$，两行在分隔集上一致。琥珀色的珠子是解码结果 $g = (1, 1, 1, 0)$：两颗宝珠都满足，下方一排小格里它是 $16$ 个赋值中唯一的满格。
:::

## 1.2.2 诱导长环阻断、非共形团阻断与欠缺流交的树边匹配失效

如果局部宝珠网违背了无环树结构或流交性质，仅凭“任意两颗宝珠在全部共享交叠变量上的投影集合完全相等”这一强局部相容性，能否保证全局法界状态的存在？本节通过三座形式化阻断定理给出全面否定，揭示出三种截然不同的拓扑与组合障碍：

| 局部粘合阻断类型 | 核心形式化定理 | 造成全局阻断的几何/超图结构根源 | 局部相容强度与全局后果（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **层论与流交树正面粘合** | `sheaf_sections_equiv_pairwise_equalizer`, `decode_spec` | 满足层条件 `IsSheafFor` 或满足树上流交性质 `RunningIntersection T S` | 两两交叠一致的局部宝珠截面**唯一**解码恢复为全局法界截面（成相圆融） |
| **无弦长环奇偶相位阻断** | `two_row_cycle_obstruction` | 变量构成长度 $n \ge 4$ 的无弦诱导环（相邻点同属某视域，非相邻点不同属任何视域） | 每视域至多 $2$ 条布尔行，任意两视域在**完整交集** $S(e) \cap S(f)$ 上投影集完全相等，但全局汇合为空 |
| **非共形团鸽笼容量阻断** | `nonconformal_clique_obstruction` | 基数 $|C| \ge 3$ 的变量团中任两点同属某视域，但无单一视域完整包含 $C$ | 取值于 $\mathrm{Fin}(|C|-1)$ 的局部单射行在任意交叠处完全相容，但全局因鸽笼原理无解 |
| **无流交性质的树边盲区阻断** | `edge_matching_without_ri_is_false` | 三节点路径树 $0 - 1 - 2$ 上，首尾视域共享变量 $x_0$ 但中间视域不含 $x_0$（违背 `RunningIntersection`） | 树边交叠均为空集（边匹配恒真），但首尾节点对 $x_0$ 赋相反值，导致全局无解 |

这三类阻断在比较宗教学与形式本体论中具有各自独特的结构意涵：

1. **第一类障碍：任意长度 $n \ge 4$ 的无弦诱导环阻断（`two_row_cycle_obstruction`，`LEAN ✓`）**。
   [第一章主章](ch01-single-field-and-indra-net.md)展示的是长度 $n=3$ 的三角形环网；有人或许猜测，若将环拉长或要求任意两个视域 $e, f$ 在其**完整交集** $S(e) \cap S(f)$（不论多高维）上的投影集完全相等，环路阻断是否会消失？`two_row_cycle_obstruction` 证明：只要存在长度 $n \ge 4$ 的无弦环 $c : \mathrm{Fin}\,n \hookrightarrow V$（每对连续环顶点被某视域覆盖，且没有任何视域同时包含非连续的弦顶点对），就必定存在在每个视域 $S(e)$ 上仅含 $1$ 或 $2$ 条布尔赋值行的局部关系族 $R(e) = \{r_0, r_1\}$，使得**任意两个视域 $e, f$ 在完整交集 $S(e) \cap S(f)$ 上的限制投影集合严格相等**，但沿环路绕行一周的异或荷（XOR Phase Charge）产生奇偶翻转，导致没有任何全局布尔映射 $g : V \to \mathrm{Bool}$ 能同时落入所有 $R(e)$！
2. **第二类障碍：非共形团（Nonconformal Clique）的鸽笼阻断（`nonconformal_clique_obstruction`，`LEAN ✓`）**。
   即便所有小环都被消除，如果存在一个基数 $|C| \ge 3$ 的变量子集 $C \subseteq V$，其中任意两个不同变量 $x \neq y \in C$ 都在某个局部宝珠视域 $S(e)$ 中同时出现（成对全可见），却没有任何一颗宝珠的视域能将整个 $C$ 一次性尽收眼底（$\forall e,\ \neg(C \subseteq S(e))$，超图理论中称为**非共形性**），会发生什么？`nonconformal_clique_obstruction` 在取值域 $\mathrm{Fin}(|C|-1)$ 上构造了非空局部关系族 $R(e)$（要求在 $S(e) \cap C$ 上单射）：由于每个视域至少漏掉 $C$ 的一个元素，$|S(e) \cap C| \le |C| - 1$，故每个局部视域都绰绰有余地容纳单射行，且任意两视域 $e, f$ 在交叠处都可通过置换扩张（`Equiv.Perm.exists_extending_pair`）达成完全相等的投影集；然而在全局法界上，将 $|C|$ 个元素单射映入 $|C|-1$ 个值直接违背有限基数鸽笼原理（`Fintype.card_le_of_injective`）！这为华严宗“总相统摄诸别相”提供了绝佳的数学注脚：若存在一组两两互涉的要素 $C$ 却缺乏一个统摄全体的总相视域，局部无碍必在全局容量上碰壁。
3. **第三类障碍：无流交性质的树边断裂阻断（`edge_matching_without_ri_is_false`，`LEAN ✓`）**。
   即便连接图是无环树 $T = \mathrm{pathGraph}\,3$（节点 $0 - 1 - 2$），若视域指派为 $S(0) = \{0\}$、$S(1) = \{1\}$、$S(2) = \{0\}$，则共享变量 $0$ 在中间节点 $1$ 处“断流”，违背了 `RunningIntersection`。此时两条树边 $(0,1)$ 与 $(1,2)$ 的视域交集皆为空集 $\emptyset$，故任何局部单行赋值（如节点 $0$ 令 $x_0 = 0$，节点 $2$ 令 $x_0 = 1$）在所有树边交叠上的限制都平凡相等（同为空映射）；但首尾两颗宝珠对同一变量 $x_0$ 的直接冲突使全局合流为空！

三类阻断都可以在同一个检查器里逐一看到。第一类取 $n = 4$，宝珠的行与 1.2.3 节算例第 1 项相同：

::: {.viz src="nidana-indra-net" preset="square" height="500"}
四珠无弦环。珠子 $v_0, \dots, v_3$ 只取 $0$ 与 $1$；宝珠 $e_0, e_1, e_2$ 只允许 $\{00, 11\}$，$e_3$ 只允许 $\{01, 10\}$，满足时为青色，违反时为品红。$6$ 对宝珠在完整交集上的投影都相同；时间轴走过全部 $16$ 个赋值，下方一排小格显示每个赋值最多满足 $3$ 颗宝珠，没有满格，全局态为 $0$ 个。
:::

第二类把环换成三个变量两两成对的团，值域只剩 $\mathrm{Fin}(3-1) = \{0, 1\}$：

::: {.viz src="nidana-indra-net" preset="clique" height="500"}
三变量团。每颗宝珠看两颗珠，只允许单射行 $\{01, 10\}$；任意两颗宝珠的交叠是一颗珠，投影都是 $\{0, 1\}$。可是三颗珠要两两不同，值却只有两个：$8$ 个赋值中最好的也只满足 $2$ 颗宝珠。
:::

第三类发生在一棵树上，问题出在共享变量中途断流：

::: {.viz src="nidana-indra-net" preset="nori" height="500"}
断流树 $n_0 - n_1 - n_2$。$n_0$ 要 $x_0 = 0$，$n_1$ 要 $x_1 = 0$，$n_2$ 要 $x_0 = 1$；两条树边的交叠都是空集，边边相容。但中间的 $n_1$ 不含 $x_0$，两端对 $x_0$ 的要求从未相遇：$4$ 个赋值中最好的也只满足 $2$ 颗宝珠，全局态为 $0$ 个。
:::

## 1.2.3 形式化定义、定理、四宝珠环网算例与华严文献考据

我们将本节的预层成对等化子、流交树证书解码以及三种超图粘合阻断归纳为以下形式化体系。

::: {.definition #def-rel-ch01-s02-indra-net-presheaf-and-running-intersection title="因陀罗网预层等化子、流交树证书与无弦环/非共形团阻断模型"}
在比较宗教学的形式化模型（`MODEL`）中，**因陀罗网局部—全局粘合系统**包含以下三层架构：

1. **范畴层覆盖与成对拉回等化子**：在范畴 $\mathcal{C}$ 的对象 $U$ 上，给定具有两两拉回的预零阶超覆盖 $E : \operatorname{PreZeroHypercover}(U)$ 与类型值预层 $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$，局部相容截面族定义为多叉分叉图 $(E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections}$，规范限制映射为 $(E.\mathrm{toPreOneHypercover}.\mathrm{multifork}\,F).\mathrm{toSections}$；
2. **流交树局部证书与显式解码器**：在有限树 $T : \operatorname{SimpleGraph}(\mathrm{Node})$（`T.IsTree`）与满足流交性质 $\operatorname{RunningIntersection}(T, S)$ 的视域族 $S : \mathrm{Node} \to \mathrm{Set}\,\mathrm{Var}$ 上，局部行选定族 $a : \Pi n,\ \operatorname{Assignment}(O, S(n))$ 称为合法证书（`Valid T S rows a`），若 $\forall n,\ a(n) \in \mathrm{rows}(n)$ 且对一切相邻节点 $T.\mathrm{Adj}(p, q)$，$a(p)$ 与 $a(q)$ 在交叠分隔集 $S(p) \cap S(q)$ 上的限制相等；显式解码器 $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a)$ 通过遍历节点列表查找每个变量的首次出现位置并读出对应局部值；
3. **无弦环与非共形团视域超图**：视域映射 $S : E \to \mathrm{Set}\,V$ 上的长度 $n \ge 4$ 无弦诱导环 $c : \mathrm{Fin}\,n \hookrightarrow V$（仅连续顶点对同属某视域），以及基数 $|C| \ge 3$ 的非共形团 $C : \mathrm{Finset}\,V$（任两不同点同属某视域，但 $\forall e,\ \neg(C \subseteq S(e))$）。

:::

::: {.theorem #thm-rel-ch01-s02-sheaf-pairwise-equalizer-and-tree-decode title="类型值层成对等化子唯一粘合定理与流交树证书无损解码定理" lean="D5/S3/ConceptDynamics/Gluing/SheafPairwiseEqualizer.sheaf_sections_equiv_pairwise_equalizer D5/S3/ConceptDynamics/Gluing/FiniteRunningIntersection.decode_spec"}
在 [@def-rel-ch01-s02-indra-net-presheaf-and-running-intersection] 的架构下，正面全局粘合服从以下两条定理：

1. **类型值层的全局截面与成对拉回等化子等价（`sheaf_sections_equiv_pairwise_equalizer`）**：若预层 $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}^*$ 对具有两两拉回的超覆盖预筛 $E.\mathrm{presieve}_0$ 满足层条件 `IsSheafFor F`，则规范限制映射诱导全局截面与局部相容等化子截面之间的双射等价，且每个局部相容截面族都具有唯一的全局粘合截面：
   $$
   \exists \mathrm{equiv} : F.\mathrm{obj}(\mathrm{op}\,U) \simeq (E.\mathrm{toPreOneHypercover}.\mathrm{multicospanIndex}\,F).\mathrm{sections},
   $$
   $$
   \Big(\forall s,\ \mathrm{equiv}(s) = \mathrm{toSections}(s)\Big) \ \wedge\ \Big(\forall c,\ \exists! s : F.\mathrm{obj}(\mathrm{op}\,U),\ \mathrm{toSections}(s) = c\Big).
   $$
2. **有限流交树证书的显式全局解码精确性（`decode_spec`）**：在满足 `T.IsTree` 与 `RunningIntersection T S` 的有限视域树上，给定覆盖全部节点的列表 $\mathrm{nodes}$ 及任意合法边相容局部行证书 $a$（`Valid T S rows a`），显式解码函数 $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a)$ 在每个节点 $n \in \mathrm{Node}$ 视域 $S(n)$ 上的限制严格等于原局部行 $a(n)$：
   $$
   \forall n : \mathrm{Node},\ \operatorname{restrictAssignment}\big(\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a), S(n)\big) = a(n).
   $$

:::

::: {.proof}
在 `sheaf_sections_equiv_pairwise_equalizer` 中，首先由 Mathlib 定理 `PreZeroHypercover.isLimit_toPreOneHypercover_type_iff` 将层条件 `hSheaf` 转化为多叉分叉图 `multifork F` 的极限锥性质（`Nonempty (IsLimit ...)`），再由 `Multifork.isLimit_types_iff` 提取出规范限制映射 `toSections` 的双射性 `restrictionBijective`；由 `Equiv.ofBijective` 构造等价映射，满射性给出全局截面存在性，单射性给出唯一性。

在 `decode_spec` 中，先由流交树扩张引理 `certificate_extends`（调用 `local_row_extends_raw_join` 对单元素关系族 `{a n}` 的扩张）证明存在全局赋值 $j$ 在每个节点 $n$ 上限制为 $a(n)$；由于 $\operatorname{decode}$ 在任意变量 $x$ 处通过 `nodes.chooseX` 选出某个包含 $x$ 的节点 $n_x$ 并赋值 $a(n_x)(x) = j(x)$，故由函数外延性 `funext` 知 $\operatorname{decode}(S, \mathrm{nodes}, \mathrm{hNodes}, a) = j$，从而在一切节点 $n$ 上限制回 $a(n)$。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction title="无弦长环二行相位粘合阻断定理与非共形团鸽笼粘合阻断定理" lean="D5/S3/ConceptDynamics/Gluing/TwoRowCycleObstruction.two_row_cycle_obstruction D5/S3/ConceptDynamics/Gluing/NonconformalCliqueObstruction.nonconformal_clique_obstruction"}
当局部视域超图 $S : E \to \mathrm{Set}\,V$ 含有无弦长环或非共形团时，即使所有视域对在完整交集上的投影完全一致，全局粘合仍可失败：

1. **长度 $n \ge 4$ 无弦诱导环的二行布尔阻断（`two_row_cycle_obstruction`）**：设 $n \ge 4$，单射 $c : \mathrm{Fin}\,n \to V$ 的每对连续顶点 $(c(i), c(\operatorname{finRotate}\,n\,i))$ 同属某视域 $S(e)$，且任何视域 $S(e)$ 中出现的环顶点对均为环上相邻顶点（无弦性）。则存在布尔局部关系族 $R : \Pi e : E,\ \mathrm{Set}(S(e) \to \mathrm{Bool})$，使得每个 $R(e)$ 仅由至多两条行 $\{r_0, r_1\}$ 构成，任意两视域 $e, f$ 在完整交集 $S(e) \cap S(f)$ 上的投影集完全相等，但不存在任何全局布尔赋值 $g : V \to \mathrm{Bool}$ 在所有视域上落入 $R(e)$。
2. **基数 $|C| \ge 3$ 非共形团的有限域单射阻断（`nonconformal_clique_obstruction`）**：在有限变量域 $V$ 上，设有限子集 $C : \mathrm{Finset}\,V$ 满足 $|C| \ge 3$，其中任意两不同元素 $x \neq y \in C$ 同属某视域 $S(e)$，但没有任何视域包含整个 $C$（$\forall e,\ \neg(C \subseteq S(e))$）。则在取值域 $\mathrm{Fin}(|C|-1)$ 上存在有限关系族 $R : \Pi e : E,\ \mathrm{Finset}(S(e) \to \mathrm{Fin}(|C|-1))$，使得每个 $R(e)$ 非空、任意两视域在 $S(e) \cap S(f)$ 上的投影集完全相等，但不存在任何全局赋值 $g : V \to \mathrm{Fin}(|C|-1)$ 在所有视域上落入 $R(e)$。

:::

::: {.proof}
在 `two_row_cycle_obstruction` 中，对每个视域 $A = S(e)$ 定义局部相位函数 $\operatorname{phase}(A, c(0), c(n-1), x) := \operatorname{decide}(c(0) \in A \land x = c(n-1))$，从而只在同时跨过环首 $c(0)$ 与环尾 $c(n-1)$ 的闭合边视域上于终点处翻转布尔相位；令 $R(e)$ 为基值 $b \in \{\mathrm{false}, \mathrm{true}\}$ 与局部相位异或所得的两条行 $\{r_{\mathrm{false}}, r_{\mathrm{true}}\}$。由无弦性引理 `endpoints` 与 `overlap_charge`，任意两视域交叠上的相位差为常数，故任一行均可沿交叠无损延拓至另一视域（`extend_row`），保证两两完整交集投影集严格相等；但若存在全局赋值 $g : V \to \mathrm{Bool}$，沿 $i = 0, \dots, n-2$ 递推得 $g(c(n-1)) = g(c(0))$，而在首尾闭合视域上相位翻转迫使 $g(c(n-1)) = \neg g(c(0))$，矛盾！

在 `nonconformal_clique_obstruction` 中，令 $q = |C| - 1 > 0$，定义 $R(e) = \operatorname{cliqueRows}(C, S(e), q)$ 为在 $S(e) \cap C$ 上单射而在 $C$ 外自由取值的映射集。因 $\neg(C \subseteq S(e))$，故 $|S(e) \cap C| \le |C| - 1 = q$，嵌入引理 `scope_embedding` 保证 $R(e)$ 非空；对任意两视域 $e, f$，利用有限集合上两个单射的部分置换延拓定理 `Equiv.Perm.exists_extending_pair`（`extend_overlap`），证得交叠投影完全相等；但若存在全局解 $g : V \to \mathrm{Fin}(|C|-1)$，由于 $C$ 中任两点同属某视域 $S(e)$，$g$ 限制在 $C$ 上必为单射，由 `Fintype.card_le_of_injective` 导出 $|C| \le |C| - 1$，矛盾！完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch01-s02-running-intersection-necessity-refutation title="缺乏流交性质时树边投影匹配蕴含全局合流断言的反驳定理" lean="D5/S3/ConceptDynamics/Gluing/RunningIntersectionNecessity.edge_matching_without_ri_is_false"}
定义无流交树边匹配充分性断言 $\mathrm{EdgeMatchingSufficesWithoutRI}$ 为：“在三节点树 $T : \operatorname{SimpleGraph}(\mathrm{Fin}\,3)$ 与二元变量视域 $S : \mathrm{Fin}\,3 \to \mathrm{Set}(\mathrm{Fin}\,2)$ 上，只要局部非空关系族 $\Gamma$ 满足树边投影一致性 $\operatorname{EdgeProjectionConsistency}(T, S, \Gamma)$，其全局合流 $\operatorname{rawJoin}$ 必非空。”则该断言为假：

$$
\neg\,\mathrm{EdgeMatchingSufficesWithoutRI}.
$$
:::

::: {.proof}
在 `edge_matching_without_ri_is_false` 中，取三节点路径图 $T = \operatorname{pathGraph}(3)$（由 `literal_tree` 证其为树），定义视域 $S(0) = \{0\}$、$S(1) = \{1\}$、$S(2) = \{0\}$，以及单元素局部行 $\mathrm{rows}(0) = \{x_0 \mapsto 0\}$、$\mathrm{rows}(1) = \{x_1 \mapsto 0\}$、$\mathrm{rows}(2) = \{x_0 \mapsto 1\}$。

在相邻树边 $(0,1)$ 与 $(1,2)$ 上，视域交集 $S(p) \cap S(q) = \emptyset$（`empty_separators`），故两侧在空分隔集上的限制同为空映射，满足 `EdgeProjectionConsistency`（`literal_matching`）；但任何全局赋值 $j \in \operatorname{rawJoin}$ 必须同时满足 $j(0) = 0$（由节点 $0$ 约束）与 $j(0) = 1$（由节点 $2$ 约束），导出 $(0 : \mathrm{Fin}\,2) = 1$ 的矛盾（`no_global_row`）。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch01-s02-four-jewel-cycle-vs-running-intersection-tree title="手算算例：四宝珠无弦环二行阻断、三变量非共形团与添加总相弦后的流交树解码"}
设法界中有四个局部布尔特征变量 $V = \{v_0, v_1, v_2, v_3\}$，考察三种不同的宝珠视域配置：

1. **四宝珠无弦环配置（验证 [@thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction] 第 (1) 款）**：
   设四颗宝珠的视域沿四元环排列：$S(e_0) = \{v_0, v_1\}$、$S(e_1) = \{v_1, v_2\}$、$S(e_2) = \{v_2, v_3\}$、$S(e_3) = \{v_3, v_0\}$。该环长度 $n=4 \ge 4$ 且无任何对角弦。按 `two_row_cycle_obstruction` 的显式公式赋予每颗宝珠两条布尔行：
   $$
   R(e_0) = R(e_1) = R(e_2) = \{(0,0), (1,1)\}, \qquad R(e_3) = \{(0,1), (1,0)\}.
   $$
   手算检验任意两颗宝珠 $e_j, e_k$ 在交叠集 $S(e_j) \cap S(e_k)$ 上的投影：若两宝珠相邻（单变量交叠 $\{v_m\}$），两侧投影皆为全集 $\{0, 1\}$；若两宝珠相对（如 $e_0$ 与 $e_2$，交叠为 $\emptyset$），两侧投影皆为单点空映射 $\{()\}$。因此**所有 $\binom{4}{2} = 6$ 对宝珠在完整交集上的投影集百分之百相等**！但沿环串联 $v_0 = v_1 = v_2 = v_3 \neq v_0$，全局合流为 $\emptyset$。
2. **三变量非共形团配置（验证 [@thm-rel-ch01-s02-induced-cycle-and-nonconformal-clique-obstruction] 第 (2) 款）**：
   取三元团 $C = \{v_0, v_1, v_2\}$（$|C|=3$），取值域为二元集 $\mathrm{Fin}(3-1) = \{0, 1\}$，三颗宝珠视域为 $S(e_{01})=\{v_0,v_1\}$、$S(e_{12})=\{v_1,v_2\}$、$S(e_{02})=\{v_0,v_2\}$。每颗宝珠仅含 $C$ 的 $2$ 个变量，故均可赋予单射行 $\{(0,1), (1,0)\}$ 且两两单点边缘投影皆为 $\{0,1\}$；但没有任何全局映射 $g : \{v_0,v_1,v_2\} \to \{0,1\}$ 能在三点上两两不同（3 只鸽子无法单射放入 2 个鸽笼）。
3. **引入“总相”弦化为流交树后的显式解码（验证 [@thm-rel-ch01-s02-sheaf-pairwise-equalizer-and-tree-decode] 第 (2) 款）**：
   若在四宝珠网中将视域重整为包含公共对角分隔集 $\{v_0, v_2\}$ 的二节点流交树：$S(n_1) = \{v_0, v_1, v_2\}$ 与 $S(n_2) = \{v_0, v_2, v_3\}$，树边分隔集为 $S(n_1) \cap S(n_2) = \{v_0, v_2\}$，满足 `RunningIntersection`。此时只要选定一条在 $\{v_0, v_2\}$ 上一致的局部行对：
   $$
   a(n_1) = (v_0 \mapsto 1,\ v_1 \mapsto 1,\ v_2 \mapsto 1), \qquad a(n_2) = (v_0 \mapsto 1,\ v_2 \mapsto 1,\ v_3 \mapsto 0),
   $$
   解码器 $\operatorname{decode}$ 立即输出全局无矛盾法界状态 $g = (1, 1, 1, 0)$，其限制到 $S(n_1)$ 与 $S(n_2)$ 分别精确还原 $a(n_1)$ 与 $a(n_2)$。

:::

::: {.remark #rem-rel-ch01-s02-fazang-ten-mysterious-gates-and-calming-contemplation title="文献考据：法藏《华严五教章》六相十玄与《妄尽还源观》海印森罗"}
本节的层论等化子与超图阻断定理，精准澄清了华严宗原典中的两项核心义理：

1. **《华严五教章》“十玄门”与“六相圆融”的局部—全局法则**：
   法藏在《华严一乘教义分齐章》卷四（《大正藏》第 45 册 No. 1866，第 507 页下栏至第 509 页上栏）以金师子及舍宅六相（总相、别相、同相、异相、成相、坏相）阐明：“总相者，一舍也；别相者，诸缘也；同相者，诸缘和合不相违也；异相者，诸缘各各不同也；成相者，由此诸缘舍得成也；坏相者，诸缘各住自法本不作也。”在本节模型（`MODEL`）中，“别相各异”对应各局部视域 $S(e)$ 的独立坐标，“同相不相违”对应两两交叠拉回处的等化子相容条件，“成相得成总相”则对应在层条件（`sheaf_sections_equiv_pairwise_equalizer`）或流交树条件（`decode_spec`）下由局部截面唯一粘合成全局截面 $F.\mathrm{obj}(\mathrm{op}\,U)$。
2. **《修华严奥旨妄尽还源观》的“海印森罗常住用”与流交连通性**：
   在《妄尽还源观》（《大正藏》第 45 册 No. 1876，第 637 页下栏）中，法藏提出“一体”（自性清净圆明体）起“二用”（海印森罗常住用、法界圆明自在用），强调万象森罗之所以能在因陀罗网中“主伴具足、入重重无尽之界”，前提是万象从未脱离海印三昧的同一全体基底。本节的 `two_row_cycle_obstruction`、`nonconformal_clique_obstruction` 与 `edge_matching_without_ri_is_false` 从反面证明了这一前提的不可省略性：一旦抽掉统一的全局基底或截断中间传递的流交连通性（`RunningIntersection`），哪怕局部节点之间维持表面上的两两一致，系统也会立刻陷入高阶环路或非共形团的全局撕裂。

:::
