# 4.1 莱布尼茨不可分辨者同一、部分论粘合与局部—整体阻断

在[第四章](ch04-metaphysics-identity-and-causation.md)的导论中，我们指出形而上学关于“存在与同一”的追问始终围绕三个层层递进的结构问题展开：**第一，什么样的属性族足以把两个不同的实体区分开来？第二，当我们在观察之外引入实验操作时，哪些新增操作真正扩展了本体论分辨力，哪些仅仅是同义标签的冗余重复？第三，当我们掌握了各个局部区域或成对子系统上的相容描述时，何时能把这些局部片段唯一粘合（gluing）为一个统一的整体世界，何时又会遭遇不可逾越的拓扑或组合阻断？**

本节将这三个经典形而上学论题置入概念动力学与范畴层论（sheaf theory）的严格框架之中：

1. **莱布尼茨不可分辨者同一原理（PII）与布莱克对称双球宇宙**：莱布尼茨在《形而上学谈》（§9）与《单子论》（§9）中主张，自然界中绝不存在两个在一切内在属性上完全不可分辨却在数值上相异的个体。1952 年，马克斯·布莱克（Max Black）在《不可分辨者的同一性》（*The Identity of Indiscernibles*）中构造了一个著名的反例：设想一个除了两颗在化学成分、质量、形状及彼此相对距离上完全对称的铁球 $a$ 和 $b$ 之外空无一物的宇宙。在仅包含纯粹定性（非索引性）谓词的观察族 $\{q_i\}_{i \in I}$ 下，$a$ 与 $b$ 的一切读出完全重合。这迫使我们将莱布尼茨原理从一条“形而上学独断公理”转化为一条关于观察族 $\{q_i\}_{i \in I}$ 的**联合忠实性（joint faithfulness）三等价判据**：一个概念读出族满足莱布尼茨不可分辨者同一律，当且仅当其联合读出映射是单射，亦当且仅当其联合等价核精确退化为状态空间的对角线 $\Delta_X$。
2. **操作本体论的扩张收缩律与冗余动作标签不变性**：在蒯因（W. V. O. Quine）与珀西·布里奇曼（Percy Bridgman）的操作主义视角下，实体通过其在获准动作集 $A$ 下的响应剖面得以个体化。当实验动作集从 $A_0$ 扩张到 $A_1 \supseteq A_0$ 时，不可分辨关系必然反单调收缩，任何被新动作分离的状态对都被剥离出同一等价类。但反过来，如果某个理论家只是为已有的实验操作起了许多花哨的新名字（添加重复延续剖面的冗余动作标签），这种“名义上的动作扩张”能否改变系统的有效本体论空间或信息容量？我们证明：**冗余动作标签在商空间上诱导出严格双射，且以 $2$ 为底的对数有效状态容量保持绝对不变。**
3. **部分论（Mereology）与层论粘合：对偶等化子定理与奇环阻挫阻断**：在部分与整体的形而上学（从胡塞尔《逻辑研究》第三研究、莱斯涅夫斯基的古典部分论，到大卫·刘易斯的无限制组合原理）以及现代局部—全局本体论中，核心难题是局部状态如何拼合为全局状态。在拓扑与范畴层论中，当类型值预层满足覆盖的层条件（sheaf condition）时，全局截面与满足成对重叠相容条件的局部截面族之间存在典范等价——每一个相容局部族都来自**唯一**的全局整体。然而，一旦离开层条件的精确正合性，在一般的局部关系约束（如三元布尔变量上的局部相等与相异定律）中，即便每一对局部定律在单坐标交集上诱导出 $100\%$ 相同的允许值域，整体世界状态依然可以因奇环阻挫而彻底不存在！

## 4.1.1 联合读出忠实性、动作剖面商空间与层等化子的形式定义

我们先定义索引读出族的联合核、操作延续剖面商集、拉回覆盖上的层条件等化子以及局部关系定律的重叠相容性。

::: {.definition #def-wp-ch04-s01-leibniz-operational-and-sheaf-gluing title="联合读出核、动作延续剖面商、层成对等化子与局部定律粘合"}
设 $X$ 为底层状态或个体载体类型。

1. **索引读出族、联合读出与联合等价核**：给定索引集 $I$ 及一族概念读出 $q_i : X \to Y_i$（$i \in I$），其**联合读出**（joint readout）定义为依值乘积映射 $\mathrm{jointReadout}(q) : X \to \prod_{i \in I} Y_i$，$x \mapsto (q_i(x))_{i \in I}$。该读出族的**联合等价核**（joint kernel）定义为：

   $$
   \mathrm{jointKernel}(q) := \{(x, x') \in X \times X \mid \forall i \in I,\ q_i(x) = q_i(x')\},
   $$

   而 $X$ 上的**对角线关系**（diagonal）定义为 $\Delta_X := \{(x, x') \in X \times X \mid x = x'\}$。
2. **操作不可分辨性与动作延续剖面商空间**：
   - 给定状态集 $\mathrm{State}$、动作集 $A$、转移映射 $\mathrm{act} : A \to \mathrm{State} \to \mathrm{State}$ 与观测映射 $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$，状态 $s$ 在动作 $a \in A$ 下的观测输出为 $\mathrm{profile}(s)(a) := \mathrm{observe}(\mathrm{act}(a, s))$；动作集 $A$ 下的**不可分辨关系**为 $\mathrm{Indist}(A) := \{(s_1, s_2) \mid \forall a \in A,\ \mathrm{profile}(s_1)(a) = \mathrm{profile}(s_2)(a)\}$；
   - 设有限原始动作集 $A$ 通过单射 $e : A \hookrightarrow A_{\mathrm{ext}}$ 嵌入有限扩展动作集 $A_{\mathrm{ext}}$，且存在左逆代表元映射 $r : A_{\mathrm{ext}} \to A$（满足 $r \circ e = \mathrm{id}_A$），使得每个扩展动作 $\tilde{a} \in A_{\mathrm{ext}}$ 的完整延续剖面与其代表元 $r(\tilde{a}) \in A$ 完全相同。记 $X / {\sim_A}$ 与 $X / {\sim_{A_{\mathrm{ext}}}}$ 分别为原始与扩展动作剖面等价关系下的**有效本体论商空间**，其以 $2$ 为底的对数信息容量为 $\log_2 |X / {\sim}|$。
3. **拉回覆盖上的预层相容族与层条件（Sheaf Condition）**：设范畴 $\mathcal{C}$ 中的覆盖族 $\{U_i \to U\}_{i \in I}$ 具有两两拉回（重叠交集）$U_i \times_U U_j$，$F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}$ 为类型值预层。**成对重叠等化子**（pairwise equalizer / compatible families）是由局部截面 $s_i \in F(U_i)$ 组成的族 $(s_i)_{i \in I}$，满足在每一对重叠拉回 $U_i \times_U U_j$ 上两侧限制完全相等（$s_i|_{U_i \times_U U_j} = s_j|_{U_i \times_U U_j}$）。
4. **三元布尔局部定律与单坐标重叠投影**：在三元布尔空间 $\mathrm{Bool}^3$ 的三个二元投影平面 $(a,b), (b,c), (a,c)$ 上，定义局部相等定律 $\mathrm{sameLaw} := \{(u,v) \in \mathrm{Bool}^2 \mid u = v\}$ 与局部相异定律 $\mathrm{differentLaw} := \{(u,v) \in \mathrm{Bool}^2 \mid u \neq v\}$。
:::

## 4.1.2 莱布尼茨不可分辨者同一的联合忠实性三等价定理

下面的第一条核心定理给出了莱布尼茨“不可分辨者同一原理”（PII）在任意类型与任意属性读出族上的精确充要刻画。

::: {.theorem #thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae title="莱布尼茨不可分辨者同一的联合忠实性三等价判据（TFAE）" lean="D5/S3/ConceptDynamics/Faithfulness/JointFaithfulnessLeibnizCriterion.joint_faithfulness_tfae"}
对于任意状态载体 $X$ 与任意索引属性读出族 $\{q_i : X \to Y_i\}_{i \in I}$，以下三项命题互相等价（TFAE）：

1. **联合读出单射性（Joint Injectivity）**：联合读出映射 $\mathrm{jointReadout}(q) : X \to \prod_{i \in I} Y_i$ 是单射；
2. **莱布尼茨不可分辨者同一律（Leibniz PII Criterion）**：任意两个在所有成员读出 $q_i$ 下取值皆相等的状态必定在数值上同一：

   $$
   \forall x, y \in X,\quad (\forall i \in I,\ q_i(x) = q_i(y)) \implies x = y;
   $$

3. **联合等价核退化为对角线（Diagonal Kernel）**：读出族的联合等价核精确等于 $X$ 上的相等对角线：

   $$
   \mathrm{jointKernel}(q) = \Delta_X.
   $$
:::

::: {.proof}
$(1) \iff (2)$：依值函数空间 $\prod_{i \in I} Y_i$ 中的相等关系由函数外延性（`funext`）刻画，即 $\mathrm{jointReadout}(q)(x) = \mathrm{jointReadout}(q)(y) \iff (\forall i \in I,\ q_i(x) = q_i(y))$，因此 $\mathrm{jointReadout}(q)$ 的单射定义逐字等价于莱布尼茨条件 (2)。$(2) \iff (3)$：由于自反性恒保证 $\Delta_X \subseteq \mathrm{jointKernel}(q)$，集合相等 $\mathrm{jointKernel}(q) = \Delta_X$ 成立当且仅当反向包含 $\mathrm{jointKernel}(q) \subseteq \Delta_X$ 成立，而后者展开正是 $\forall x, y,\ (\forall i,\ q_i(x) = q_i(y)) \implies x = y$。
:::

定理 [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae] 彻底厘清了围绕莱布尼茨原理长达三百年的争论：不可分辨者同一既不是一条无条件必然成立的逻辑重言式（那属于它的逆命题“同一者不可分辨”，即 $\Delta_X \subseteq \mathrm{jointKernel}(q)$），也不是一条可以被经验轻易证伪的脆弱猜想，而是对**所选属性语汇 $\{q_i\}_{i \in I}$ 是否对载体 $X$ 具有联合忠实性（完备分辨力）**的精确度量。在布莱克的双球宇宙中，纯定性内在谓词族 $I_{\mathrm{qual}}$ 的联合核包含非对角线对 $(a, b) \notin \Delta_X$，表明 $I_{\mathrm{qual}}$ 不具备联合忠实性；一旦加入索引性坐标或破缺对称的关系锚点，联合等价核立即收缩回对角线 $\Delta_X$。

::: {.viz src="same-readings" preset="black" height="500"}
**加上锚点，双球才分得开。** 两颗球 a、b 的质量与形状读数相同，同在一个品红框里，右边联合核矩阵的 $(a, b)$、$(b, a)$ 两格是品红的；加入位置锚点后两球读数分开，品红格消失，联合核只剩青色的对角线（定理 [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae]）。
:::

## 4.1.3 操作本体论：真实验扩张的核收缩律与冗余标签容量不变性

当科学或形而上学通过实验操作（interventions / actions）来探测世界时，增加实验手段与仅仅增加理论术语之间存在本质的代数分野。

::: {.theorem #thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance title="操作扩张收缩不可分辨核定律与冗余动作标签有效空间不变性定理" lean="D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law D5/S3/ConceptDynamics/OperationalOntology/DuplicateActionLabelInvariance.duplicate_action_labels_preserve_effective_space"}
关于操作本体论中动作集的真实验扩张与冗余标签扩张，以下两项结论成立：

1. **动作集扩张的不可分辨核收缩律与新增动作分离律**（`action_expansion_indistinguishability_law`）：
   - **反单调收缩**：当获准动作集从 $A_0$ 扩大至 $A_1 \supseteq A_0$ 时，操作不可分辨关系只能收缩而绝不扩张：$\mathrm{Indist}(A_1) \subseteq \mathrm{Indist}(A_0)$；
   - **新增动作精确剔除**：任何在某个新增获准动作 $a \in A_1 \setminus A_0$ 后产生相异观测输出的原先不可分辨状态对 $(s_1, s_2) \in \mathrm{Indist}(A_0)$，在扩张后的动作集下均被严格剔除出 $\mathrm{Indist}(A_1)$；
   - **严格收缩的布尔见证**：在布尔状态空间上，存在具体操作模型使得扩张动作集后不可分辨核发生严格真包含收缩（$\mathrm{Indist}(A_1) \subsetneq \mathrm{Indist}(A_0)$）。
2. **重复动作标签保持有效本体论商空间与对数容量不变**（`duplicate_action_labels_preserve_effective_space`）：设有限原始动作集 $A$ 嵌入有限扩展动作集 $A_{\mathrm{ext}}$，代表元映射 $r : A_{\mathrm{ext}} \to A$ 为该嵌入的左逆，且每个扩展动作 $\tilde{a} \in A_{\mathrm{ext}}$ 完全复制其代表元 $r(\tilde{a})$ 的延续观测剖面。则：
   - 原始动作剖面商空间与扩展动作剖面商空间之间诱导的自然映射是**双射**（$X / {\sim_{A_{\mathrm{ext}}}} \cong X / {\sim_A}$）；
   - 两者的有效本体论基数及其以 $2$ 为底的对数信息容量完全相等：

     $$
     \log_2 |X / {\sim_{A_{\mathrm{ext}}}}| = \log_2 |X / {\sim_A}|.
     $$
:::

::: {.proof}
第 (1) 款中，全称条件 $\forall a \in A_1$ 蕴含子集上的 $\forall a \in A_0$，若存在 $a \in A_1$ 使 $\mathrm{observe}(\mathrm{act}(a, s_1)) \neq \mathrm{observe}(\mathrm{act}(a, s_2))$ 则直接证伪 $(s_1, s_2) \in \mathrm{Indist}(A_1)$；在 $\mathrm{Bool}$ 上取空动作集 $A_0 = \emptyset$ 与含恒等观测动作的单点集 $A_1$ 即见证严格收缩。第 (2) 款中，因 $e$ 有左逆 $r$ 且每个 $\tilde{a}$ 复制 $r(\tilde{a})$ 的剖面，两状态在 $A_{\mathrm{ext}}$ 下一切动作剖面相等当且仅当它们在 $A$ 下一切动作剖面相等，故两个商集上的等价关系完全一致，诱导商映射为双射，基数与 $\log_2$ 容量恒等。
:::

定理 [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance]（第 (2) 款）是对维也纳学派与蒯因“奥卡姆剃刀”的精确数学实现：如果一个形而上学体系引入了大量新术语或新操作标签 $\tilde{a} \in A_{\mathrm{ext}}$，但每一个新标签在经验延续剖面上都只是既有操作 $r(\tilde{a}) \in A$ 的复制品，那么它对世界的有效本体论划分 $X / {\sim}$ 贡献为零比特（$\Delta \log_2 |X/{\sim}| = 0$）。

::: {.viz src="same-readings" preset="relabel" height="500"}
**改名零比特，新动作一比特。** 四个状态先由 $a_1$ 分成两个品红框（1 bit）；$a_1'$、$a_1''$ 只是 $a_1$ 的新名字，加进来后框一个也没变；读第二位的新动作 $a_2$ 才把它们分成四个青色的单点框，容量升到 2 bit，联合核缩成对角线（定理 [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance]）。
:::

## 4.1.4 层论成对等化子粘合定理与部分论局部定律的全局阻断

现在我们转向部分与整体的核心问题：局部相容的片段何时能够唯一拼合为全局整体？

::: {.theorem #thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction title="层截面成对等化子等价定理与相容局部定律的全局粘合阻断定理" lean="D5/S3/ConceptDynamics/Gluing/SheafPairwiseEqualizer.sheaf_sections_equiv_pairwise_equalizer D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state"}
关于局部数据向全局状态的粘合，正面的层论精确粘合与负面的局部约束奇环阻断形成严格对照：

1. **层条件下的全局截面与成对重叠等化子等价定理**（`sheaf_sections_equiv_pairwise_equalizer`）：对于具有拉回的覆盖族以及满足该覆盖预筛（presieve）层条件的类型值预层 $F$，将全局截面限制到各个覆盖片的操作，给出了**全局截面空间**与**重叠图上的相容局部截面族（成对等化子）**之间的典范等价（双射）；特别地，每一个在所有两两重叠拉回上相容的局部族，都来自**存在且唯一**的一个全局截面。
2. **边缘完全一致的局部定律可完全缺乏全局状态**（`compatible_local_laws_can_lack_global_state`）：在三元布尔坐标 $(a, b, c) \in \mathrm{Bool}^3$ 上，考察三条局部二元约束 $a = b$（$\mathrm{sameLaw}$）、$b = c$（$\mathrm{sameLaw}$）与 $a \neq c$（$\mathrm{differentLaw}$）：
   - **单坐标重叠边缘完全一致**：这三条局部约束在每一个单坐标重叠（$a$、$b$ 或 $c$）上诱导出的允许取值集合完全相同（均为全集 $\{\mathrm{false}, \mathrm{true}\}$）；
   - **全局粘合彻底受阻**：不存在任何全局布尔三元组 $(a, b, c) \in \mathrm{Bool}^3$ 同时满足这三条局部约束。
:::

::: {.proof}
第 (1) 款利用拉回将预筛上的相容匹配族（matching family）化约为覆盖片索引族 $(s_i)_{i \in I}$ 在成对拉回 $U_i \times_U U_j$ 上的等化子条件，再调用预层 $F$ 的层条件（`IsSheafFor`）中唯一粘合点（amalgamation）的存在唯一性，构造全局截面与成对等化子之间的互逆双射。第 (2) 款直接验证 $\mathrm{sameLaw}$ 与 $\mathrm{differentLaw}$ 向第一、第二坐标的投影均为 $\{\mathrm{false}, \mathrm{true}\}$，而若存在全局三元组 $(a,b,c)$ 同时满足 $a = b$、$b = c$ 与 $a \neq c$，则由等号传递性得 $a = c$，与 $a \neq c$ 矛盾。
:::

定理 [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction] 的两款结论并置在一起，揭示了现代形而上学中“部分如何合成整体”的深层几何结构：

- 当局部观察给出的是**满足层条件的具体局部截面族**（第 (1) 款）时，成对交集上的严格相容性（$s_i|_{U_i \times_U U_j} = s_j|_{U_i \times_U U_j}$）就足以在无任何自由度剩余的情况下唯一拼出全局世界；
- 反之，当局部观察仅给出**欠定的局部关系约束集合**（第 (2) 款）时，局部投影边缘的一致性并不能替代成对等化子条件，围绕闭环积累的奇偶反演（holonomy）会形成阻碍任何全局状态存在的拓扑上同调障碍。

::: {.viz src="same-readings" preset="sections" height="500"}
**相容的截面，恰好一个整体。** 三条边上给的是具体取值：a–b 上 (T, F)，b–c 上 (F, T)，a–c 上 (T, T)，它们在三个重叠顶点上两两一致。右边 8 个候选中只有 (T, F, T) 一行三条边都是青色的 ✓，三角形上画的就是粘合出的全局截面（定理 [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction] 第 (1) 款）。把截面换成规律 $a = b$、$b = c$、$a \neq c$，就得到第 (2) 款的阻挫：8 个候选全部落空。
:::

## 4.1.5 显式有限算例：布莱克对称双球、冗余操作商集与层粘合对比手算

我们将本节的三组定理浓缩为三个一目了然的有限手算表。

::: {.example #ex-wp-ch04-s01-black-spheres-action-quotient-and-sheaf-gluing title="布莱克双球联合核、冗余操作对数容量与层等化子粘合手算"}
**算例一：布莱克双球宇宙 $X = \{a, b\}$ 上定性语汇与关系锚定语汇的联合核对比（对应 `joint_faithfulness_tfae`）。**
设宇宙含两颗铁球 $X = \{a, b\}$（$a \neq b$）。考察两套属性读出族：

- **纯内在定性读出族 $\Gamma_{\mathrm{qual}} = \{q_{\mathrm{mass}}, q_{\mathrm{shape}}\}$**：两球质量均为 $1$、形状均为球形，故 $q_{\mathrm{mass}}(a) = q_{\mathrm{mass}}(b) = 1$，$q_{\mathrm{shape}}(a) = q_{\mathrm{shape}}(b) = \mathrm{Sphere}$。此时联合读出 $\mathrm{jointReadout}(a) = (1, \mathrm{Sphere}) = \mathrm{jointReadout}(b)$ 不是单射，联合核为全关系 $\mathrm{jointKernel}(\Gamma_{\mathrm{qual}}) = \{(a,a), (b,b), (a,b), (b,a)\} \neq \Delta_X$，莱布尼茨 PII 在 $\Gamma_{\mathrm{qual}}$ 下不成立。
- **并入不对称历史洗礼/位置锚点读出 $q_{\mathrm{anchor}}$ 后的扩展族 $\Gamma_{\mathrm{full}}$**：令 $q_{\mathrm{anchor}}(a) = 0,\ q_{\mathrm{anchor}}(b) = 1$。此时联合读出将 $a \mapsto (1, \mathrm{Sphere}, 0)$、$b \mapsto (1, \mathrm{Sphere}, 1)$，成为严格单射，联合核收缩为对角线 $\mathrm{jointKernel}(\Gamma_{\mathrm{full}}) = \{(a,a), (b,b)\} = \Delta_X$，PII 恢复成立。

**算例二：四状态系统上真实验扩张与冗余标签扩张的对数容量对比（对应 `action_expansion_indistinguishability_law` 与 `duplicate_action_labels_preserve_effective_space`）。**
设四状态空间 $X = \{s_{00}, s_{01}, s_{10}, s_{11}\}$（下标为二元隐状态 $(b_1, b_2) \in \{0,1\}^2$）。定义动作 $a_1$ 读出第一坐标 $b_1$，动作 $a_2$ 读出第二坐标 $b_2$，冗余动作标签 $a_1', a_1''$ 完全复制 $a_1$ 的观测剖面（$r(a_1') = r(a_1'') = a_1$）：

| 动作集配置 | 包含的动作 | 动作剖面等价类划分 $X / {\sim}$ | 商空间基数 $|X/{\sim}|$ | 有效本体论容量 $\log_2 |X/{\sim}|$ | 本体论诊断 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **基线动作集 $A_0$** | $\{a_1\}$ | $\{\{s_{00}, s_{01}\},\ \{s_{10}, s_{11}\}\}$ | $2$ | $\log_2 2 = 1\text{ bit}$ | 仅能分辨第一坐标 $b_1$ |
| **冗余标签扩张 $A_{\mathrm{dup}}$** | $\{a_1, a_1', a_1''\}$ | $\{\{s_{00}, s_{01}\},\ \{s_{10}, s_{11}\}\}$ | $2$ | $\log_2 2 = 1\text{ bit}$ | 商集双射不变，零新增本体论信息 |
| **真实验扩张 $A_1$** | $\{a_1, a_2\}$ | $\{\{s_{00}\}, \{s_{01}\}, \{s_{10}\}, \{s_{11}\}\}$ | $4$ | $\log_2 4 = 2\text{ bits}$ | 不可分辨核严格收缩至对角线 $\Delta_X$ |

**算例三：三变量布尔覆盖上的层等化子唯一粘合 vs. 奇环阻挫（对应 `sheaf_sections_equiv_pairwise_equalizer` 与 `compatible_local_laws_can_lack_global_state`）。**
将全局三元布尔状态 $(a,b,c) \in \mathrm{Bool}^3$ 视为底空间 $U = \{1,2,3\}$ 上的截面 $s : U \to \mathrm{Bool}$，覆盖片为三个双点集 $U_1 = \{1,2\}$、$U_2 = \{2,3\}$、$U_3 = \{1,3\}$：

1. **满足成对等化子的具体局部截面族（层条件唯一粘合）**：给定三个具体的局部截面 $s_1 = (\mathrm{true}, \mathrm{false}) \in \mathrm{Bool}^{U_1}$、$s_2 = (\mathrm{false}, \mathrm{true}) \in \mathrm{Bool}^{U_2}$、$s_3 = (\mathrm{true}, \mathrm{true}) \in \mathrm{Bool}^{U_3}$。检查重叠交集：

   - 在 $U_1 \cap U_2 = \{2\}$ 上：$s_1(2) = \mathrm{false} = s_2(2)$；
   - 在 $U_2 \cap U_3 = \{3\}$ 上：$s_2(3) = \mathrm{true} = s_3(3)$；
   - 在 $U_1 \cap U_3 = \{1\}$ 上：$s_1(1) = \mathrm{true} = s_3(1)$。

   因为函数预层 $V \mapsto \mathrm{Bool}^V$ 满足层条件，这一成对等化子族唯一粘合为全局截面 $(a,b,c) = (\mathrm{true}, \mathrm{false}, \mathrm{true})$！
2. **仅要求“关系集合边缘相容”时的奇环阻断**：在 `compatible_local_laws_can_lack_global_state` 中，我们并未固定单值截面 $(s_1, s_2, s_3)$，而是给定局部允许集合 $R_{12} = \{a = b\}$、$R_{23} = \{b = c\}$、$R_{13} = \{a \neq c\}$。虽然它们的单点投影集相等，但在挑选具体截面时，只要满足前两个重叠，第三个重叠必然失败（$a = b = c \implies \neg(a \neq c)$），因此成对等化子为空集 $\emptyset$。
:::

## 4.1.6 哲学史坐标与形式证据边界评注

::: {.remark #rem-wp-ch04-s01-leibniz-black-quine-sheaf-boundaries title="从莱布尼茨单子论与布莱克双球到现代层论形而上学"}
本节的五条机器验证定理为形而上学中的个体化（individuation）与部分—整体组合（composition）划定了清晰的数学边界：

- **莱布尼茨原理的语汇相对化**：定理 [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae] 表明，关于“不可分辨者是否必定同一”的争论，本质上是关于所选观察读出族 $\{q_i\}_{i \in I}$ 的联合核 $\mathrm{jointKernel}(q)$ 是否等于对角线 $\Delta_X$ 的争论。这消解了先验理性主义与布莱克反例之间的表面冲突。
- **操作主义的去冗余判据**：定理 [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance] 将“奥卡姆剃刀”（如无必要勿增实体与词汇）提升为严格的商集双射与对数容量不变性定理：唯有切开既有不可分辨对的新实验操作才能扩大有效本体论空间，同义重复的操作标签绝不改变商结构。
- **层条件作为局部—全局形而上学的分水岭**：定理 [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction] 揭示了为何当分析哲学家讨论“局部物理事实如何决定全局世界”（如刘易斯的休谟超验性 Humean supervenience）时，必须区分**具体截面的层粘合**（由 `sheaf_sections_equiv_pairwise_equalizer` 保证唯一存在）与**局部欠定关系定律的全局可满足性**（可被 `compatible_local_laws_can_lack_global_state` 中的奇环阻挫彻底摧毁）。
:::
