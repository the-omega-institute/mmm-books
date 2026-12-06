# 1.1 无原点相对参照系、观察者读出商与视角等价核

在[第一章主章](ch01-origin-free-comparison.md)中，我们已经证明：当候选原点空间 $A$ 上存在非平凡传递对称群作用时，任何对称不变的内部读出都无法重构出绝对原点（[@thm-phil-ch01-no-absolute-origin-and-cut-kernel]）。这一否弃性结论立即引出了关系主义认识论的正向建构问题：**如果观察者永远无法依赖一个凌驾于系统之外的绝对原点，那么多个局部观察者究竟如何通过相对参照系（Relational Reference Frames）建立彼此兼容的全局比较坐标？一个携带准入条件、定位锚点与多维读出通道的完整观察者，又是如何被典范地归约为商空间上的视角等价核（Perspectival Equivalence Kernel）的？**

在 1715—1716 年莱布尼茨与克拉克（Samuel Clarke）的著名论战中，克拉克曾提出一个尖锐的反诘：假如不存在牛顿式的绝对空间容器，为什么测量者仍然能够在不同地点之间一致地累加位移、并在闭合回路上检验坐标的一致性？莱布尼茨在《致克拉克第五封信》第 47 节中给出了关系主义的核心解答：所谓“位置”（Place / *situs*），不是盛装物体的绝对盒子，而是诸多共存事物之间通过转移法则（Rules of Transition）所结成的**共存秩序（Order of Coexistence）**。当我们在不同局部参照系之间传递比较关系时，全局参照系之所以存在，并非因为有一个外在的绝对零点，而是因为局部参照系之间的相对转移算子恰好满足**无挠上边缘相容性条件（Coboundary Compatibility Criterion）**——尤其是在任意连通无环的参照树（Reference Tree）上，沿唯一路径传输的局部等价关系可以典范地平凡化为以任一选定根点为基准的相对坐标！

本节从形式概念动力学出发，将莱布尼茨的“共存转移秩序”与后期墨家《墨经》的“比度之法”严格形式化为三组经由 Lean 4 内核验证的核心定理：其一，局部参照系粘合为全局参照系的上边缘充要判据、树状参照图上的根坐标平凡化以及跨命名范畴的自然不变量截面；其二，完整观察者（含准入域、锚点与读出族）同单读出概念之间的典范商对应，以及从商切分重构原判定核的无损往返幂等律；其三，概念精化在离散划分拓扑下的开集包含刻画、最小共同读出精化以及有限置换下普通概念等价与有界资源精化的非对称分离。

---

## 1.1.1 局部参照转移、观察者读出商与划分拓扑的形式定义

为了精确刻画没有绝对背景原点时的多参照系粘合与观察者商约化，我们在状态空间与参照图上引入以下四项基础构造。

::: {.definition #def-oph-ch01-s01-relational-frames-and-observer-quotients title="相对参照系转移上边缘、观察者联合读出商与划分拓扑（Transition Coboundary, Observer Quotient & Partition Topology）"}
设 $X, V, G, C, D$ 为类型，其中 $G$ 为乘法群（`[Group G]`）。

1. **相对参照转换与上边缘条件（Transition Data & Coboundary）**：在索引集 $I$ 与基点类型 $B$ 上，给定重叠谓词 $\operatorname{overlap} : I \to I \to B \to \mathrm{Prop}$ 与群值相对转移数据 $T : I \to I \to B \to G$。若存在局部标架单位族 $u : I \to B \to G$，使得在一切重叠 $\operatorname{overlap}(i, j, x)$ 处均有
   $$T(i, j, x) = u(i, x)^{-1} \cdot u(j, x),$$
   则称 $T$ 是一个**转移上边缘（Transition Coboundary）**；若存在全局标架系数 $g : I \to B \to G$，使得在一切重叠处局部坐标沿 $T$ 兼容传输（$g(i, x) = T(i, j, x) \cdot g(j, x)$），则称该参照族容许**相容全局参照系（Compatible Global Frame）**。
2. **连通树状参照系上的路径传输（Tree Coordinate Transport）**：设 $\mathcal{T} = (V, E)$ 为以选定顶点 $r \in V$ 为根的有限或无限树图（每对顶点间存在唯一无折返路径），在每个顶点 $v \in V$ 处附着局部纤维 $F(v)$，且每条有向边 $e : u \to v$ 配备满足反向互逆条件的局部等价映射 $\tau_{u \to v} : F(u) \simeq F(v)$。沿从根 $r$ 到任意顶点 $v$ 的唯一树路径复合各边等价，得到**根坐标传输等价** $\Phi_v : F(r) \simeq F(v)$。
3. **一般观察者模型与联合读出商（Observer Model & Joint-Readout Quotient）**：状态空间 $X$ 上的一个**观察者结构** $\mathcal{O}$ 由准入谓词 $\operatorname{admit} : X \to \mathrm{Prop}$、参照锚点 $a \in X$ 以及索引读出坐标族 $\{q_i : X \to B_i\}_{i \in \mathcal{I}}$ 组成。其**联合读出等价核** $\ker(\mathcal{O})$ 将所有在每个坐标通道 $i \in \mathcal{I}$ 上读出完全一致的状态对 $(x, y)$ 视为观察等价：$x \sim_{\mathcal{O}} y \iff \forall i \in \mathcal{I},\; q_i(x) = q_i(y)$。
4. **概念诱导的划分拓扑与有界资源精化（Partition Topology & Resource Refinement）**：
   - 给定概念读出 $q : \operatorname{Concept} X C$，将目标坐标空间 $C$ 赋予离散拓扑 $\bot$，再沿 $q$ 拉回至状态空间 $X$，所得拓扑称为 $q$ 的**划分拓扑（`partitionTopology q`）**：其中子集 $U \subseteq X$ 为开集当且仅当 $U$ 是 $q$ 的若干完整读出纤维之并。
   - 给定转换代价泛函 $\operatorname{cost} : (X \to X) \to \mathbb{N}$ 与资源预算 $B \in \mathbb{N}$，称概念 $q_1$ 在预算 $B$ 内**资源精化（`ResourceRefines cost B`）**概念 $q_2$，若从 $q_2$ 到 $q_1$ 的恢复转换代价不超过 $B$。
:::

---

## 1.1.2 全局参照系粘合判据、树坐标平凡化与自然命名不变量

定义 [@def-oph-ch01-s01-relational-frames-and-observer-quotients] 揭示了关系主义参照系的第一条核心法则：局部观察者无需诉诸任何外部绝对坐标，只要局部参照系之间的相对转换满足上边缘闭路无挠性（或者参照网络构成一棵连通树），局部比较就能严丝合缝地拼接为全局一致的相对坐标体系。

::: {.theorem #thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization title="全局参照系上边缘充要判据、树状参照坐标平凡化、跨命名自然不变量、闭合折线和乐判据与势函数分类定理" lean="D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary D5/S3/ConceptDynamics/Fibers/ConfigurationPathTransport.tree_coordinate_trivialization D5/S0/Naming/NaturalInvariant.naming_natural_invariant_iff_and_integer_witness D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.exists_potential_iff_closed_zigzag_holonomy_eq_one D5/S3/ConceptDynamics/Gluing/ZigzagHolonomyCoboundaryCriterion.potentials_eq_range_component_mul_and_injective"}
在 Lean 4 形式化内核中，关于局部参照系粘合、树路径坐标传输、跨命名范畴不变量、闭合折线和乐与全局标架剩余自由度的以下五项定理成立：

1. **全局参照系存在性的上边缘充要准则（`global_frame_iff_transition_coboundary`）**：对于重叠谓词 $\operatorname{overlap}$ 上的群值相对参照转移数据 $T : I \to I \to B \to G$，存在全局标架系数 $g$ 使得在一切重叠 $(i, j, x)$ 处 $g(i, x) = T(i, j, x) \cdot g(j, x)$，当且仅当存在局部单位族 $u$ 使得在一切重叠处 $T(i, j, x) = u(i, x)^{-1} u(j, x)$。
2. **树状参照网络上的根坐标平凡化定理（`tree_coordinate_trivialization`）**：给定任意树图 $\mathcal{T}$、选定根参照点 $r$ 以及满足反向边互逆关系的边纤维等价族 $\{\tau_{u \to v} : F(u) \simeq F(v)\}$，必然存在从根纤维 $F(r)$ 到每一个顶点纤维 $F(v)$ 的一族坐标等价 $\{\Phi_v : F(r) \simeq F(v)\}_{v \in V}$，使得每一条有向边上的局部传输 $\tau_{u \to v}$ 在拉回至根坐标 $F(r)$ 后都严格化为恒等映射：
   $$\forall (u \to v) \in E,\qquad \Phi_v^{-1} \circ \tau_{u \to v} \circ \Phi_u = \operatorname{id}_{F(r)}.$$
3. **跨命名范畴的自然不变量充要判据与整数常数见证（`naming_natural_invariant_iff_and_integer_witness`）**：对于任意命名范畴 $\mathcal{N}$ 与取值于类型的量值函子 $Q : \mathcal{N} \to \mathrm{Type}$，一族坐标赋值 $\{s_c \in Q(c)\}_{c \in \operatorname{Obj}(\mathcal{N})}$ 构成跨命名不变的自然截面（Section），当且仅当范畴中的每一个重命名态射 $f : c \to d$ 都将源命名下的值精确搬运为目标命名下的值（$Q(f)(s_c) = s_d$）；特别地，取值为整数集 $\mathbb{Z}$ 的常值函子恒具有将每一命名坐标统一赋为 $1 \in \mathbb{Z}$ 的非平凡自然不变量截面。
4. **闭合折线和乐判据（`exists_potential_iff_closed_zigzag_holonomy_eq_one`）**：设 $V$ 为任意箭图，每支箭头 $e : a \to b$ 记录一次直接比较，带有群 $G$ 中的增益 $\gamma(e)$。折线是允许逆着箭头行走的路径：顺走箭头 $e$ 记增益 $\gamma(e)$，逆走记 $\gamma(e)^{-1}$（`signedGain`），折线 $p$ 的和乐 $\operatorname{hol}(p)$ 是沿途增益按行走次序之积。则存在顶点势函数 $f : V \to G$ 使每支箭头满足 $\gamma(e) = f(a)^{-1} f(b)$，当且仅当每条闭合折线的和乐都是单位元：
   $$\Big(\exists f : V \to G,\ \forall (e : a \to b),\ \gamma(e) = f(a)^{-1} f(b)\Big) \iff \Big(\forall a \in V,\ \forall p : a \rightsquigarrow a,\ \operatorname{hol}(p) = 1\Big).$$
5. **势函数的分量左乘分类（`potentials_eq_range_component_mul_and_injective`）**：沿用第 4 项的记号，设 $f$ 是一个势函数，$\pi_0(V)$ 为 $V$ 的弱连通分量集合，$[a]$ 为顶点 $a$ 所在的分量。对 $c : \pi_0(V) \to G$ 令 $\Phi(c)(a) := c([a])\, f(a)$。则全体势函数恰为 $\Phi$ 的像，且 $\Phi$ 是单射：
   $$\{f' \mid \forall (e : a \to b),\ \gamma(e) = f'(a)^{-1} f'(b)\} = \{\Phi(c) \mid c : \pi_0(V) \to G\},\qquad \Phi \text{ 为单射}.$$
:::

::: {.proof}
1. 在 `GlobalFrameCoboundaryCriterion.lean` 中，若全局标架 $g$ 在重叠处满足 $g(i, x) = T(i, j, x) \cdot g(j, x)$，取局部单位 $u(i, x) := g(i, x)^{-1}$，右乘 $g(j, x)^{-1}$ 即得 $T(i, j, x) = g(i, x)\, g(j, x)^{-1} = u(i, x)^{-1} u(j, x)$；反之若在重叠处 $T(i, j, x) = u(i, x)^{-1} u(j, x)$，定义 $g(i, x) := u(i, x)^{-1}$，由结合律与逆元消去律知 $T(i, j, x) \cdot g(j, x) = u(i, x)^{-1} u(j, x) u(j, x)^{-1} = g(i, x)$。
2. 在 `ConfigurationPathTransport.lean` 中，由于树图 $\mathcal{T}$ 中从根 $r$ 到任意顶点 $v$ 的无折返路径唯一，定义 $\Phi_v : F(r) \simeq F(v)$ 为沿该唯一路径的边等价复合。对任意有向边 $e : u \to v$，树路径唯一性意味着：要么从 $r$ 到 $v$ 的唯一路径由从 $r$ 到 $u$ 的路径尾接边 $e$ 而成（此时 $\Phi_v = \tau_{u \to v} \circ \Phi_u$），要么从 $r$ 到 $u$ 的路径尾接反向边 $e^{-1}$ 而成（利用反向边互逆性 $\tau_{v \to u} = \tau_{u \to v}^{-1}$ 仍得 $\Phi_v = \tau_{u \to v} \circ \Phi_u$）。两边左复合 $\Phi_v^{-1}$ 即得 $\Phi_v^{-1} \circ \tau_{u \to v} \circ \Phi_u = \operatorname{id}_{F(r)}$。
3. 在 `NaturalInvariant.lean` 中，截面条件按定义展开即为对所有态射 $f : c \to d$ 的自然性传递方程 $Q(f)(s_c) = s_d$；当 $Q$ 为常值整数函子（对所有态射取恒等映射 $\operatorname{id}_{\mathbb{Z}}$）时，常值族 $s_c := 1$ 显然满足 $\operatorname{id}_{\mathbb{Z}}(1) = 1$。
4. 在 `ZigzagHolonomyCoboundaryCriterion.lean` 中，正向来自折线伸缩律 `potential_iff_forall_weight_eq_inv_mul`：若 $\gamma(e) = f(a)^{-1} f(b)$，逆走一步的增益为 $f(b)^{-1} f(a)$，沿折线逐步相乘时相邻的 $f$ 两两抵消，得 $\operatorname{hol}(p) = f(a)^{-1} f(b)$，闭合时为 $1$。反向在每个弱连通分量中取一个基点 $r$，令 $f(a)$ 为从 $r$ 到 $a$ 的某条折线的和乐；两条这样的折线拼成一条闭合折线，其和乐为 $1$，所以 $f(a)$ 与所选折线无关，再沿箭头 $e : a \to b$ 延长一步即得 $f(b) = f(a)\, \gamma(e)$。
5. 由第 4 项的伸缩等式，两个势函数 $f, f'$ 沿任一条从 $a$ 到 $b$ 的折线给出 $f(a)^{-1} f(b) = f'(a)^{-1} f'(b)$，即 $f'(a)\, f(a)^{-1} = f'(b)\, f(b)^{-1}$，所以 $a \mapsto f'(a)\, f(a)^{-1}$ 在每个弱连通分量上取常值，记为 $c([a])$，于是 $f' = \Phi(c)$；反之，箭头两端同属一个分量，因子 $c([a])$ 在 $\Phi(c)(a)^{-1}\, \Phi(c)(b)$ 中抵消，故 $\Phi(c)$ 仍是势函数。单射性：对分量 $K$ 中任一顶点 $a$，$c(K) = \Phi(c)(a)\, f(a)^{-1}$ 由 $\Phi(c)$ 唯一确定。完整证明由 Lean 内核检查。
:::

定理 [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization] 把“关系参照系如何取代绝对原点”拆解为四个紧密咬合的步骤：

- 在任意无环的**参照生成树** $\mathcal{T}$ 上，观察者只需任意选定一个内部节点作为根点 $r$（类似于《墨经》中工匠选定一件基准母规），`tree_coordinate_trivialization` 就保证一切局部边转移在拉回根纤维后都化为恒等映射；
- 当参照网络中出现**闭合比较回路**时，是否存在全局一致的相对坐标不再是一个形而上学猜测，而是由 `global_frame_iff_transition_coboundary` 完全归约为检验转移算子 $T(i, j)$ 是否构成无挠上边缘 $u(i)^{-1} u(j)$；把固定点处的重叠关系读作以参照系为顶点的箭图（`手工推导`），`exists_potential_iff_closed_zigzag_holonomy_eq_one` 又把这项检验化为逐条核对闭合折线的和乐是否为单位元；
- 一旦跨参照系的态射映射 $Q(f)$ 确定，`naming_natural_invariant_iff_and_integer_witness` 进一步刻画了哪些量值能够在一切命名变换下保持为自然截面不变量；
- 全局标架即使存在也不唯一：`potentials_eq_range_component_mul_and_injective` 表明，势函数的全部自由恰是在每个弱连通分量上整体左乘一个群元，且不同的左乘给出不同的势函数。把这一结论读作莱布尼茨在与克拉克的通信中“整个宇宙整体平移不可观测”论证的代数模型（`MODEL`）：在同一张连通的比较网络内，可观测的只是相对坐标 $f(a)^{-1} f(b)$，绝对零点的选取不携带可观测内容。

---

## 1.1.3 观察者—概念读出对应与商切分核的往返幂等重构

既然多参照系之间的坐标一致性完全取决于相对转移结构，那么当一个具体观察者带着自身的准入域、参照锚点与多维读出进入状态空间时，哪些结构决定了他的“视角等价核”？

::: {.theorem #thm-oph-ch01-s01-observer-readout-and-cut-reconstruction title="观察者—概念读出对应定理与商切分核往返重构幂等律" lean="D5/S3/ConceptDynamics/Fibers/ObserverConceptReadoutCorrespondence.observer_concept_readout_correspondence D5/S3/ConceptDynamics/CIRPT/QuotientCutNormalForm.cutKernel_quotientCut_relation_iff"}
设 $X$ 为状态空间。在 Lean 4 形式化内核中，关于观察者结构与概念切分商核的以下两项定理成立：

1. **观察者与概念读出的典范对应定理（`observer_concept_readout_correspondence`）**：
   - (i) **单读出概念向观察者的典范嵌入**：任意概念读出 $q : \operatorname{Concept} X B$ 均可配备全空间准入谓词（$\operatorname{admit}(x) := \mathrm{True}$）与选定锚点 $a \in X$，典范嵌入为单通道观察者 $\mathcal{O}_q$，且 $\mathcal{O}_q$ 的联合读出相等性严格等于原概念的读出相等性 $q(x) = q(y)$；
   - (ii) **一般观察者向联合读出商的约化**：对任意多通道观察者 $\mathcal{O}$，其观察者商投影精确保持并仅保持联合读出等价核 $\ker(\mathcal{O})$；
   - (iii) **等价核对底层包装差异的不变性**：存在显式构造的有限观察者对 $(\mathcal{O}_1, \mathcal{O}_2)$，它们在准入谓词、选定锚点或多坐标通道拆分方式上互不相同，却诱导出完全相同的联合读出等价核 $\ker(\mathcal{O}_1) = \ker(\mathcal{O}_2)$。
2. **从商切分重构原可判定核的往返恒等定理（`cutKernel_quotientCut_relation_iff`）**：对状态空间 $X$ 上的任意可判定核 $K : \operatorname{DecidableKernel} X$ 及任意状态 $x, y \in X$，先取 $K$ 的典范商切分映射 $K.\operatorname{quotientCut} : X \to \operatorname{Quotient}(K.\operatorname{toSetoid})$，再对该商切分映射重新构造概念切分核 $\operatorname{cutKernel}(K.\operatorname{quotientCut})$，所得新核的等价关系与原核 $K$ 逐点完全一致：
   $$\big(\operatorname{cutKernel}(K.\operatorname{quotientCut})\big).\operatorname{relation}\; x\; y \iff K.\operatorname{relation}\; x\; y.$$
:::

::: {.proof}
1. 在 `ObserverConceptReadoutCorrespondence.lean` 中，将单概念 $q$ 包装为以 `Unit` 索引的单通道读出族，其全称量化 $\forall i : \mathrm{Unit},\; q(x) = q(y)$ 与 $q(x) = q(y)$ 定义性等价，给出 (i)；一般观察者的商映射定义为向联合读出核 `Setoid.ker` 的商投射，由 `Quotient.eq` 直接保持联合读出相等性，给出 (ii)；在布尔状态空间 `Bool` 上显式变动非读出字段（如切换锚点 `false` 与 `true` 或复制冗余读出通道），其联合读出核保持恒等，给出 (iii)。
2. 在 `QuotientCutNormalForm.lean` 中，由 `cutKernel_relation_iff` 知 $(\operatorname{cutKernel}(K.\operatorname{quotientCut})).\operatorname{relation}\; x\; y$ 等价于 $K.\operatorname{quotientCut}(x) = K.\operatorname{quotientCut}(y)$；再与商切分正规形定理 `quotient_cut_kernel_normal_form`（$K.\operatorname{relation}\; x\; y \iff K.\operatorname{quotientCut}(x) = K.\operatorname{quotientCut}(y)$）的对偶方向串联，即得往返等价。完整证明由 Lean 内核检查。
:::

定理 [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction]（第 (1)(iii) 款与第 (2) 款）揭示了一个深刻的哲学事实：两个观察者即便怀有不同的主观背景假定（不同的准入域或锚点标签），或是将同一信息拆解进不同的坐标通道，只要他们的联合读出在状态空间上切出的等价核 $\ker(\mathcal{O})$ 相同，他们在商空间上所看到的客观概念世界就完全同构；而 `cutKernel` 与 `quotientCut` 的互逆幂等性则保证，“用概念做切分”与“用等价核做分类”是同一认知操作的两个无损镜像。

---

## 1.1.4 划分拓扑开集包含、最小共同读出精化与转换资源的非对称性

当两个观察者试图比较或翻译各自的视角时，如何从拓扑与计算资源两个维度衡量“视角精化”与“视角等价”？

::: {.theorem #thm-oph-ch01-s01-partition-topology-and-resource-asymmetry title="划分拓扑开集包含准则、最小共同读出精化与资源非对称概念等价定理" lean="D5/S3/ConceptDynamics/ObservationTopology/ObservationOrderEquivalence.refines_iff_partition_open_inclusion D5/S3/ConceptDynamics/Refinement/LeastCommonReadoutRefinement.least_common_readout_refinement D5/S3/ConceptDynamics/Refinement/ResourceAsymmetricConceptEquivalence.ordinary_equivalence_does_not_imply_resource_equivalence"}
设 $X$ 为状态空间。在 Lean 4 形式化内核中，以下三项关于视角精化拓扑、最小联合视角与有界资源非对称性的定理成立：

1. **概念精化与划分拓扑开集包含的等价定理（`refines_iff_partition_open_inclusion`）**：在非空状态空间 $X$（`[Nonempty X]`）上，细概念 $\operatorname{fine} : \operatorname{Concept} X \operatorname{Fine}$ 精化粗概念 $\operatorname{coarse} : \operatorname{Concept} X \operatorname{Coarse}$，当且仅当粗概念划分拓扑中的每一个开集都是细概念划分拓扑中的开集：
   $$\operatorname{Refines}\;\operatorname{coarse}\;\operatorname{fine} \iff \operatorname{ObservationOpenInclusion}\big(\operatorname{partitionTopology}\;\operatorname{coarse}\big)\big(\operatorname{partitionTopology}\;\operatorname{fine}\big).$$
2. **最小共同读出精化与商核交集定理（`least_common_readout_refinement`）**：对任意两个概念读出 $q_J : \operatorname{Concept} X C$ 与 $q_K : \operatorname{Concept} X D$，它们的乘积联合概念 $\operatorname{conceptJoin}(q_J, q_K)$ 满足：
   $$\operatorname{Refines}\; q_J\; (\operatorname{conceptJoin}\; q_J\; q_K) \;\land\; \operatorname{Refines}\; q_K\; (\operatorname{conceptJoin}\; q_J\; q_K),$$
   且对任何同时精化 $q_J$ 与 $q_K$ 的概念 $q_E$ 均有 $\operatorname{Refines}(\operatorname{conceptJoin}\; q_J\; q_K)\; q_E$，其等价核恰好等于两视角等价核的交集：
   $$\operatorname{Setoid.ker}(\operatorname{conceptJoin}\; q_J\; q_K) = \operatorname{Setoid.ker}(q_J) \;\sqcap\; \operatorname{Setoid.ker}(q_K).$$
3. **普通概念等价不蕴涵有界资源对称等价定理（`ordinary_equivalence_does_not_imply_resource_equivalence`）**：在有限状态空间 $X$（`[Finite X]`）上，设 $\pi : \operatorname{Equiv.Perm} X$ 为一个置换，$\operatorname{cost}$ 为资源代价函数，$B \in \mathbb{N}$ 为资源预算。若正向置换满足 $\operatorname{cost}(\pi) \le B$ 而逆置换超出预算 $\neg(\operatorname{cost}(\pi^{-1}) \le B)$，则恒等读出 $\operatorname{id}_X$ 与置换读出 $\pi$ 在无资源限制下相互等价（$\operatorname{ConceptEquivalent}\;\operatorname{id}_X\;\pi$），但在预算 $B$ 下仅存在单向资源精化：
   $$\operatorname{ResourceRefines}\;\operatorname{cost}\; B\;\pi\;\operatorname{id}_X \;\land\; \neg\,\operatorname{ResourceRefines}\;\operatorname{cost}\; B\;\operatorname{id}_X\;\pi.$$
:::

::: {.proof}
1. 在 `ObservationOrderEquivalence.lean` 中，若 $\operatorname{coarse} = f \circ \operatorname{fine}$，则任何粗划分开集 $\operatorname{coarse}^{-1}(S)$ 均可写为 $\operatorname{fine}^{-1}(f^{-1}(S))$，因而在 $\operatorname{partitionTopology}(\operatorname{fine})$ 中为开集；反之，若粗划分开集皆为细划分开集，则粗概念的每根单点纤维 $\operatorname{coarse}^{-1}(\{c\})$ 作为粗开集必是细纤维的并集，从而细核包含于粗核，利用 `Nonempty X` 构造分段代表元因子即得 $\operatorname{Refines}\;\operatorname{coarse}\;\operatorname{fine}$。
2. 在 `LeastCommonReadoutRefinement.lean` 中，由第一、第二坐标投影给出对 $q_J, q_K$ 的双精化，由积映射泛性质给出最小性，而 $(q_J(x), q_K(x)) = (q_J(y), q_K(y)) \iff q_J(x) = q_J(y) \land q_K(x) = q_K(y)$ 给出等价核交集等式。
3. 在 `ResourceAsymmetricConceptEquivalence.lean` 中，双射 $\pi$ 与 $\operatorname{id}_X$ 互为因子（$\pi = \pi \circ \operatorname{id}_X$ 且 $\operatorname{id}_X = \pi^{-1} \circ \pi$），故 $\operatorname{ConceptEquivalent}\;\operatorname{id}_X\;\pi$ 成立；从 $\operatorname{id}_X$ 计算 $\pi$ 的唯一因子为 $\pi$（代价 $\le B$），而从 $\pi$ 恢复 $\operatorname{id}_X$ 的唯一因子为 $\pi^{-1}$（代价 $> B$），故正向资源精化成立而反向不成立。完整证明由 Lean 内核检查。
:::

---

## 1.1.5 三参照系上边缘粘合与单向资源精化的有限算例

我们通过一个具体的有限算例，手工核验定理 [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization] 至 [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry] 中的全部核心机制。

::: {.example #ex-oph-ch01-s01-three-frame-coboundary-and-observer-quotient title="三观察站 Z/4Z 参照转移上边缘检验、树坐标平凡化与单向密码置换的视角不对称核算"}
**第一部分：三个局部观察站在模 4 循环群 $G = (\mathbb{Z}/4\mathbb{Z}, +)$ 上的参照系粘合（定理 [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization]）。**
设索引集 $I = \{1, 2, 3\}$ 代表三个局部观察站，相对相位转移数据 $T(i, j) \in \mathbb{Z}/4\mathbb{Z}$（加法记号下上边缘条件为 $T(i, j) = u(j) - u(i)$；引用第 4、5 项时，把 $\mathbb{Z}/4\mathbb{Z}$ 读作乘法群 $\operatorname{Multiplicative}(\mathbb{Z}/4\mathbb{Z})$，把每条比较边 $(i, j)$ 读作增益为 $T(i, j)$ 的箭头 $i \to j$，这一步读法是`手工推导`）分两种情形给出：

1. **相容参照网络（树路径延伸为无挠闭路）**：设沿生成树 $1 \to 2 \to 3$ 的局部相对位移为 $T_{\mathrm{coh}}(1, 2) = \bar{1}$，$T_{\mathrm{coh}}(2, 3) = \bar{2}$，且闭路边取 $T_{\mathrm{coh}}(1, 3) = \bar{3}$。选定根点 $r = 1$ 的根坐标基准 $u(1) = \bar{0}$，按 `tree_coordinate_trivialization` 沿唯一树路径积分得：
   $$u(1) = \bar{0}, \qquad u(2) = u(1) + T_{\mathrm{coh}}(1, 2) = \bar{1}, \qquad u(3) = u(2) + T_{\mathrm{coh}}(2, 3) = \bar{3}.$$
   检验闭路边：$u(3) - u(1) = \bar{3} - \bar{0} = \bar{3} = T_{\mathrm{coh}}(1, 3)$，所有 $T_{\mathrm{coh}}(i, j) = u(j) - u(i)$ 均成立。根据 `global_frame_iff_transition_coboundary`，尽管系统没有外部绝对零点，三个观察站仍能完美粘合为全局一致的相对参照系，且拉回至根点 $r = 1$ 后各树边传输皆化为恒等映射 $\bar{0}$。三站同属一个弱连通分量，由 `potentials_eq_range_component_mul_and_injective`，满足 $T_{\mathrm{coh}}(i, j) = u(j) - u(i)$ 的全部 $u$ 恰为整体平移 $u + \bar{c}$（$\bar{c} \in \mathbb{Z}/4\mathbb{Z}$），共 4 组，分别对应根点基准 $u(1)$ 的 4 种取法。
2. **受挫参照网络（非上边缘挠率障碍）**：若保持 $T_{\mathrm{frust}}(1, 2) = \bar{1}$，$T_{\mathrm{frust}}(2, 3) = \bar{2}$，但直接比对边测得 $T_{\mathrm{frust}}(1, 3) = \bar{0} \ne \bar{3}$，则沿三角形回路 $1 \to 2 \to 3 \to 1$ 的净相位和为 $\bar{1} + \bar{2} - \bar{0} = \bar{3} \ne \bar{0}$。这条回路先顺走箭头 $1 \to 2$、$2 \to 3$，再逆走箭头 $1 \to 3$，是一条和乐为 $\bar{3} \neq \bar{0}$ 的闭合折线。由 `exists_potential_iff_closed_zigzag_holonomy_eq_one`，这组转移不是上边缘；再由 `global_frame_iff_transition_coboundary`，该网络不存在全局相容标架。

**第二部分：四状态空间 $X = \{0, 1, 2, 3\}$ 上的观察者等价核、划分拓扑与有界资源非对称性（定理 [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction] 与 [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]）。**
在 $X = \{0, 1, 2, 3\}$ 上考察四个概念/观察者：模 2 奇偶读出 $q_{\mathrm{par}}(x) = x \bmod 2$，半区读出 $q_{\mathrm{half}}(x) = \lfloor x / 2 \rfloor$，联合读出 $q_{\mathrm{join}} = \operatorname{conceptJoin}(q_{\mathrm{par}}, q_{\mathrm{half}})$，以及轮换置换读出 $\pi(x) = (x + 1) \bmod 4$（设正向步进代价 $\operatorname{cost}(\pi) = 1$，而逆向回退需连走三步 $\operatorname{cost}(\pi^{-1}) = 3$，预算取 $B = 1$）：

| 概念 / 观察者读出 | 商核划分（等价类） | 划分拓扑 $\operatorname{partitionTopology}$ 的开集个数 | 与 $\operatorname{id}_X$ 的普通概念等价 | 预算 $B = 1$ 下与 $\operatorname{id}_X$ 的资源关系 |
| :--- | :--- | :---: | :---: | :--- |
| **奇偶视角** $q_{\mathrm{par}}$ | $\{\{0, 2\},\; \{1, 3\}\}$ | $2^2 = 4$ 个开集 | 否（核大小 2） | 不可恢复 $\operatorname{id}_X$ |
| **半区视角** $q_{\mathrm{half}}$ | $\{\{0, 1\},\; \{2, 3\}\}$ | $2^2 = 4$ 个开集 | 否（核大小 2） | 不可恢复 $\operatorname{id}_X$ |
| **最小联合视角** $q_{\mathrm{join}}$ | $\{\{0\},\; \{1\},\; \{2\},\; \{3\}\}$ | $2^4 = 16$ 个开集（包含前两者全部开集） | **是**（核交为离散核 $\bot$） | 双向零代价等价 |
| **移位置换视角** $\pi(x) = (x+1)\bmod 4$ | $\{\{0\},\; \{1\},\; \{2\},\; \{3\}\}$ | $2^4 = 16$ 个开集 | **是**（双射同构） | $\pi$ 在预算 1 内由 $\operatorname{id}_X$ 精化，但反之需代价 $3 > 1$ |

表中清晰展示了定理 [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry] 的两重洞见：首先，$q_{\mathrm{join}}$ 的划分拓扑（16 个开集）同时包含 $q_{\mathrm{par}}$ 的 4 个开集（$\emptyset, \{0,2\}, \{1,3\}, X$）与 $q_{\mathrm{half}}$ 的 4 个开集（$\emptyset, \{0,1\}, \{2,3\}, X$），直观印证了 `refines_iff_partition_open_inclusion` 与 `least_common_readout_refinement`；其次，尽管 $\pi$ 与 $\operatorname{id}_X$ 切出完全相同的单点商核（在纯信息论上无损等价），但在资源预算 $B = 1$ 下，从 $\operatorname{id}_X$ 编码到 $\pi$ 易如反掌（代价 $1 \le 1$），从 $\pi$ 逆向解码回 $\operatorname{id}_X$ 却跨越了资源边界（代价 $3 > 1$），严格复现了 `ordinary_equivalence_does_not_imply_resource_equivalence`。
:::

---

## 1.1.6 比较哲学评注：莱布尼茨的“共存秩序”与视角翻译的计算摩擦力

::: {.remark #rem-oph-ch01-s01-leibniz-relationalism-and-mohist-standards title="莱布尼茨关系位置论、墨家比度共同体与视角转换的资源不对称性"}
本节建立的三组形式定理，从三个递进层面对东西方认识论中的“参照系与视角”问题作出了实质深化：

1. **从“否定绝对原点”到“上边缘粘合的共存秩序”**：在莱布尼茨《致克拉克第五封信》中，空间被界定为“共存事物的相对位置秩序”。定理 [@thm-oph-ch01-s01-frame-coboundary-and-tree-trivialization]（`global_frame_iff_transition_coboundary` 与 `tree_coordinate_trivialization`）为这一哲学纲领提供了精确的数学实现：一个关系主义世界不需要悬设任何宇宙中心，只要局部观察者沿一棵生成树传递比较基准（好比《墨经》中工匠以统一的“规”“矩”“县（悬锤）”在各工地之间传递度量大法），并且闭合回路上的相对转移满足无挠上边缘条件 $T(i, j) = u(i)^{-1} u(j)$，局部比较就能自动涌现出全局统一的坐标标架。
2. **视角的外延核心与表征冗余的剥离**：定理 [@thm-oph-ch01-s01-observer-readout-and-cut-reconstruction]（`observer_concept_readout_correspondence` 与 `cutKernel_quotientCut_relation_iff`）表明，一个观察者真正切入实在的锋刃，既不是他私密的主观标号，也不是他把读出分拆进多少个感官通道，而是他的联合读出在状态空间上所诱导的商切分等价核 $\ker(\mathcal{O})$ 以及相应的划分拓扑 $\operatorname{partitionTopology}$。
3. **跨视角翻译的“认知摩擦力”（Resource Asymmetry）**：在传统分析哲学中，人们往往认为只要两个概念框架具有相同的划分核（外延互译），它们在认识论上就是完全对称的。然而定理 [@thm-oph-ch01-s01-partition-topology-and-resource-asymmetry]（第 (3) 款，`ordinary_equivalence_does_not_imply_resource_equivalence`）提醒我们：在有限认知预算下，两个在无界理想极限下完全等价的视角（$\operatorname{id}_X$ 与 $\pi$），其相互翻译的计算成本可能高度不对称——从一套概念框架翻译到另一套框架可能只需一步直观转换，而逆向还原却需要付出成倍的推理预算。这为理解科学范式转换与跨传统经典诠释中的“单向易懂、逆向难译”现象提供了坚实的形式基础。
:::
