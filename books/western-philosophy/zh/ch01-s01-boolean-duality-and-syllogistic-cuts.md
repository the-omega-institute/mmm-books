# 1.1 布尔对合、德摩根对偶与三段论切分判据

在《解释篇》（*De Interpretatione* 17a25–37）与《前分析篇》（*Prior Analytics* 24a10–25b31）中，亚里士多德为西方形式逻辑奠定了两块相互咬合的基石：其一是**矛盾对立（contradictory opposition）与二值排中边界**，即对于任何单一主词的肯定命题与否定命题，必有一真一假，二者对状态空间构成无重叠且无遗漏的二分切分；其二是**三段论的中词消去（middle-term elimination）与传递包含**，即当小词项 $A$ 的分类切分完全受控于中词项 $B$、而中词项 $B$ 的切分又完全受控于大词项 $C$ 时，$A$ 到 $C$ 的判断可通过中词 $B$ 唯一合成。

十九世纪中叶，布尔（George Boole, 1854）在《思维规律研究》（*An Investigation of the Laws of Thought*）中将亚里士多德的词项切分提升为基于“论域 $1$”（Universe of Discourse）的布尔代数运算，而德摩根（Augustus De Morgan, 1847）则在《形式逻辑》（*Formal Logic*）中系统阐述了合取与析取在否定对合下的对偶变换律。从当代概念动力学与类型论视角审视，从亚里士多德词项逻辑向布尔—德摩根代数逻辑的演进，本质上归结为四个精确的数学问题：

1. **原子否定与对合横截集（Orbit Transversal）的几何结构**：在任意状态空间 $X$ 上，一个把真假逐点翻转的对合自映射 $f : X \to X$ 如何把布尔可观测量精确刻画为其二元轨道的横截集？当两个可观测量同时随 $f$ 翻转时，它们之间会涌现出何种高阶不变结构？
2. **相对论域扩张下的否定漂移**：亚里士多德曾区分“狭义相对匮乏”（在同一属 $U$ 内部的否定 $U \setminus P$）与“无限否定”（在更广存在域 $V \supseteq U$ 下的否定 $V \setminus P$）。当德摩根论域从 $U$ 扩张到 $V$ 时，相对余集如何发生可加分解？
3. **布尔问题代数与有效读出提炼的 Stone 式对偶**：一个精细词项读出 $q_{\mathrm{fine}}$ 能够决定粗糙词项读出 $q_{\mathrm{coarse}}$，在布尔二值问题构成的代数上究竟等价于什么判据？
4. **三段论第一格（Barbara / Celarent）的因子分解传递律**：中词消去规则如何在任意类型载体上表示为读出提炼关系的结合传递律？

## 一、 对合横截集、相对余集与问题代数对偶的形式定义

我们在类型论框架下给出本节的核心形式结构，将原子否定、对合翻转可观测量、相对论域余集以及三段论读出提炼统一到同一套代数语言中。

::: {.definition #def-wp-ch01-s01-involution-transversal-and-syllogistic-cut title="对合轨道横截集、相对否定、布尔问题集与三段论读出提炼"}
设 $X$ 为状态（或个体）载体类型，$f : X \to X$ 为自映射，$U, V \subseteq X$ 为论域子集：

1. **谓词翻转与轨道横截集**：给定谓词 $P : X \to \mathrm{Prop}$，称 $P$ 沿自映射 $f$ **逐点翻转**（$\mathrm{PropFlip}(f, P)$），若对一切 $x \in X$ 均有 $P(f(x)) \leftrightarrow \neg P(x)$。对于集合 $S \subseteq X$，称 $S$ 为 $f$ 的**轨道横截集**（$\mathrm{OrbitTransversal}(f, S)$），若对一切 $x \in X$，$x$ 与 $f(x)$ 中恰有一者属于 $S$，即 $f(x) \in S \leftrightarrow x \notin S$。
2. **逐点异或可观测量**：对两个谓词 $P, Q : X \to \mathrm{Prop}$，定义它们的**逐点异或**（exclusive-or）为 $\mathrm{XorPred}(P, Q)(x) := \neg(P(x) \leftrightarrow Q(x))$。
3. **相对否定（相对余集）与德摩根半公式语法**：对嵌套论域 $P \subseteq U \subseteq V$，$P$ 在旧论域 $U$ 内的**相对否定**定义为差集 $U \setminus P := \{x \in U \mid x \notin P\}$，在扩张论域 $V$ 内的相对否定定义为 $V \setminus P$。在一阶半公式类型 $\mathrm{Semiformula}(\mathcal{L}, \xi, n)$ 上，德摩根结构通过递归互换 $\top/\bot$、$\mathrm{rel}/\mathrm{nrel}$、$\curlywedge/\curlyvee$ 及 $\forall^1/\exists^1$ 定义语法否定 $\sim\varphi$，并将实质蕴涵展开为 $\varphi \to \psi := \sim\varphi \curlyvee \psi$。
4. **读出提炼与可回答布尔问题集**：设 $q : X \to \alpha$ 与 $q' : X \to \beta$ 为两个概念读出映射。称粗糙读出 $q$ **可由精细读出 $q'$ 提炼/因子分解**（$\mathrm{Refines}(q, q')$），若存在链接映射 $h : \beta \to \alpha$ 使得 $q = h \circ q'$；限制在各自实际取值值域 $\mathrm{range}(q)$ 与 $\mathrm{range}(q')$ 上的分解称为**有效提炼**（$\mathrm{EffectiveRefines}(q, q')$）。读出 $q$ 所能回答的**布尔问题代数**定义为一切由 $q$ 的二值后处理生成的特征真值集族：

   $$\mathcal{Q}_{\mathrm{Bool}}(q) := \big\{\{x \in X \mid k(q(x)) = \mathrm{true}\} \;\big|\; k : \alpha \to \mathrm{Bool}\big\} \subseteq \mathcal{P}(X).$$

:::

## 二、 原子否定补集、对合横截集与异或不变性定理

回顾第一章主定理 [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal]（第 (1)–(2) 款），非空载体上的原子否定 $\mathrm{AtomicNegation}(X)$ 强制 $X \simeq \mathrm{Bool}$ 且自身严格对合。下面的定理进一步刻画了原子否定对单点集的补集作用，以及一般状态空间 $X$ 上任意对合对称变换 $f : X \to X$ 如何通过轨道横截集支配布尔可观测量的翻转与不变量。

::: {.theorem #thm-wp-ch01-s01-atomic-negation-and-orbit-transversal title="原子否定单点补集、对合轨道横截集与翻转异或不变性定理" lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.compl_singleton_eq_singleton D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.propFlip_iff_orbitTransversal D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips D5/S3/ConceptDynamics/InvolutionLogic/InvolutionTransversal.image_eq_compl_of_orbitTransversal"}
在配备原子否定或对合自映射的状态载体 $X$ 上，以下四条布尔对偶定律严格成立：

1. **原子否定下的单点集余集定理**（`compl_singleton_eq_singleton`）：若载体 $X$ 配备原子否定 $\mathrm{neg} : \mathrm{AtomicNegation}(X)$，则任意单点集 $\{x\} \subseteq X$ 在全空间中的集合论补集恰为其否定像所构成的单点集：

   $$\{x\}^c = \{\mathrm{neg}(x)\}.$$

2. **谓词翻转与轨道横截集充要等价律**（`propFlip_iff_orbitTransversal`，无公理 `[]`）：对任意自映射 $f : X \to X$ 与谓词 $P : X \to \mathrm{Prop}$，$P$ 沿 $f$ 逐点翻转真值，当且仅当 $P$ 的外延真值集 $\{x \in X \mid P(x)\}$ 构成 $f$ 的一个轨道横截集：

   $$\mathrm{PropFlip}(f, P) \iff \mathrm{OrbitTransversal}\big(f, \{x \in X \mid P(x)\}\big).$$

3. **双翻转谓词的异或不变性定理**（`xor_invariant_of_flips`）：若两个谓词 $P, Q : X \to \mathrm{Prop}$ 在同一自映射 $f : X \to X$ 下均逐点翻转真值（$\mathrm{PropFlip}(f, P)$ 且 $\mathrm{PropFlip}(f, Q)$），则它们的逐点异或 $\mathrm{XorPred}(P, Q)$ 在 $f$ 作用下严格保持不变：

   $$\forall x \in X,\quad \mathrm{XorPred}(P, Q)(f(x)) \leftrightarrow \mathrm{XorPred}(P, Q)(x).$$

4. **对合横截集的正像余集对偶律**（`image_eq_compl_of_orbitTransversal`）：若 $f : X \to X$ 为对合映射（$\forall x \in X,\, f(f(x)) = x$），且子集 $S \subseteq X$ 是 $f$ 的轨道横截集，则 $S$ 在 $f$ 下的正像 $f(S) := \{f(x) \mid x \in S\}$ 严格等于 $S$ 在 $X$ 中的集合补集：

   $$f(S) = S^c.$$

:::

::: {.proof}
第 1 项利用原子否定的唯一相异替代性质：任取 $y \in X$，$y \in \{x\}^c \iff y \neq x$，而由 `AtomicNegation.unique` 知 $y \neq x \iff y = \mathrm{neg}(x)$，外延性直接给出 $\{x\}^c = \{\mathrm{neg}(x)\}$。第 2 项直接展开 `PropFlip` 与 `OrbitTransversal` 在外延隶属关系 $x \in \{z \mid P(z)\} \leftrightarrow P(x)$ 下的定义，二者逐字同一。第 3 项对任意 $x \in X$ 利用 $P(f(x)) \leftrightarrow \neg P(x)$ 与 $Q(f(x)) \leftrightarrow \neg Q(x)$，由经典双否定与等价变形立得 $(P(f(x)) \leftrightarrow Q(f(x))) \leftrightarrow (\neg P(x) \leftrightarrow \neg Q(x)) \leftrightarrow (P(x) \leftrightarrow Q(x))$，两边取否定即得异或不变性。第 4 项对任意 $y \in X$，若 $y = f(x)$ 且 $x \in S$，由横截集定义知 $f(x) \notin S$ 即 $y \in S^c$；反之若 $y \in S^c$，因 $f$ 对合故取 $x = f(y)$，由 $y \notin S$ 及横截集性质得 $x = f(y) \in S$，且 $f(x) = f(f(y)) = y$，故 $y \in f(S)$。完整证明由 Lean 4 内核检验。
:::

上述定理从算子代数角度阐明了布尔否定的几何本质：在具有对合对称 $f$（例如将每个事态映为其反面事态）的逻辑空间中，一个命题 $P$ 成为“对合敏感的二元切分”，当且仅当其真值集 $S$ 恰好从每个二元轨道 $\{x, f(x)\}$ 中拣选唯一代表元（第 2、4 项）；而一旦我们把两个同样沿 $f$ 翻转的切分 $P, Q$ 通过异或算子组合起来，符号翻转相互抵消，$\mathrm{XorPred}(P, Q)$ 便退化为在轨道上恒定的偶宇称不变量（第 3 项）。

## 三、 德摩根语法对偶、相对否定扩张与三段论切分传递定理

接下来，我们将视野转向一阶语法中的德摩根律、布尔论域扩张时的相对否定修正，以及亚里士多德三段论推理的读出因子分解与布尔问题代数判据。

::: {.theorem #thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts title="德摩根对偶实例、相对否定论域扩张与三段论问题代数对偶定理" lean="D5/S3/ConceptDynamics/ZfcSyntax/FormulaOne.instDeMorgan D5/S3/ConceptDynamics/InvolutionLogic/RelativeNegation.relative_complement_expansion D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.effective_refinement_iff_question_inclusion D5/S3/ConceptDynamics/Refinement/RefinementTransitivity.refinement_transitive"}
关于一阶语法对偶、论域扩张与概念读出切分，以下四项定理成立：

1. **一阶否定范式半公式的德摩根代数实例**（`FormulaOne.instDeMorgan`，无公理 `[]`）：一阶半公式类型 $\mathrm{Semiformula}(\mathcal{L}, \xi, n)$ 严格构成德摩根逻辑联结词代数（`LogicalConnective.DeMorgan`），其语法否定满足定义级德摩根互换律：

   $$\sim\top = \bot,\quad \sim\bot = \top,\quad \sim(\varphi \curlywedge \psi) = (\sim\varphi) \curlyvee (\sim\psi),\quad \sim(\varphi \curlyvee \psi) = (\sim\varphi) \curlywedge (\sim\psi),\quad (\varphi \to \psi) = (\sim\varphi) \curlyvee \psi.$$

2. **论域扩张下的相对否定余集分解定律**（`relative_complement_expansion`）：设命题外延 $P$ 与旧、新两个论域满足包含链 $P \subseteq U \subseteq V \subseteq X$。则 $P$ 在扩张论域 $V$ 下的相对否定，严格等于其在旧论域 $U$ 下的相对否定与新增论域边界 $V \setminus U$ 的并集：

   $$V \setminus P = (U \setminus P) \cup (V \setminus U).$$

3. **有效读出提炼与布尔问题包含的对偶充要判据**（`effective_refinement_iff_question_inclusion`）：对同一载体 $X$ 上的任意两个概念读出 $q_{\mathrm{coarse}} : X \to \alpha$ 与 $q_{\mathrm{fine}} : X \to \beta$，粗糙读出在有效值域上可经精细读出因子分解，当且仅当粗糙读出所能回答的一切布尔二值问题皆可由精细读出回答：

   $$\mathrm{EffectiveRefines}(q_{\mathrm{coarse}}, q_{\mathrm{fine}}) \iff \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}).$$

4. **三段论切分提炼的传递合成律**（`refinement_transitive`，无公理 `[]`）：对载体 $X$ 上的任意三个读出概念 $q : X \to \alpha$、$q' : X \to \beta$ 与 $q'' : X \to \gamma$，若中间词项读出 $q'$ 可经小词项读出 $q''$ 分解（$\mathrm{Refines}(q', q'')$），且大词项读出 $q$ 可经中间词项读出 $q'$ 分解（$\mathrm{Refines}(q, q')$），则大词项读出 $q$ 必然可经小词项读出 $q''$ 直接分解：

   $$\mathrm{Refines}(q', q'') \land \mathrm{Refines}(q, q') \implies \mathrm{Refines}(q, q'').$$

:::

::: {.proof}
第 1 项由 `Semiformula.neg` 在各构造子上的模式匹配方程直接按定义自反核验。第 2 项对任意元素 $x \in X$ 作集合外延分析：若 $x \in V \setminus P$，按排中律讨论 $x \in U$ 或 $x \notin U$，前者给出 $x \in U \setminus P$，后者给出 $x \in V \setminus U$；反之，若 $x \in U \setminus P$，由 $U \subseteq V$ 知 $x \in V \setminus P$；若 $x \in V \setminus U$，由 $P \subseteq U$ 知 $x \notin P$，故亦有 $x \in V \setminus P$。第 3 项正向将任意粗糙布尔问题 $k \circ q_{\mathrm{coarse}}$ 沿着分解因子 $h : \mathrm{range}(q_{\mathrm{fine}}) \to \mathrm{range}(q_{\mathrm{coarse}})$ 拉回为精细布尔问题；反向则对粗糙读出的每个可达纤维 $\{x \mid q_{\mathrm{coarse}}(x) = a\}$ 构造特征布尔指示问题 $k_a$，利用 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$ 提取精细布尔解答，证明 $q_{\mathrm{fine}}(x) = q_{\mathrm{fine}}(y) \implies q_{\mathrm{coarse}}(x) = q_{\mathrm{coarse}}(y)$，进而诱导良定义的值域商分解映射。第 4 项设 $q' = h_1 \circ q''$ 且 $q = h_2 \circ q'$，取复合因子 $h := h_2 \circ h_1 : \gamma \to \alpha$，由函数复合结合律立得 $q(x) = h_2(h_1(q''(x))) = (h_2 \circ h_1)(q''(x))$。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts]（第 (3)–(4) 款）将亚里士多德三段论第一格（Barbara 与 Celarent）置于极度清晰的现代代数透视之下：每一个词项（或概念集群）本质上是一个状态读出 $q : X \to \alpha$，其外延切分由可回答布尔问题族 $\mathcal{Q}_{\mathrm{Bool}}(q)$ 完全刻画。大前提（中词 $q'$ 的问题族包含大词 $q$ 的问题族：$\mathcal{Q}_{\mathrm{Bool}}(q) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q')$）与小前提（小词 $q''$ 的问题族包含中词 $q'$ 的问题族：$\mathcal{Q}_{\mathrm{Bool}}(q') \subseteq \mathcal{Q}_{\mathrm{Bool}}(q'')$）通过第 (3) 款对偶转化为读出提炼链 $\mathrm{EffectiveRefines}(q, q')$ 与 $\mathrm{EffectiveRefines}(q', q'')$，再由第 (4) 款 `refinement_transitive` 消去中词 $q'$，直接导出结论 $\mathcal{Q}_{\mathrm{Bool}}(q) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q'')$。

## 四、 具体算例：四状态对合横截集与三段论问题代数验算

我们通过一个包含四个个体的有限论域，对本节的对合横截集、异或不变性、相对否定扩张以及三段论问题包含判据进行完整手工验算。

::: {.example #ex-wp-ch01-s01-syllogistic-barbara-celarent-and-orbit-cut title="四状态空间上的对合横截集、异或偶不变量与三段论切分链"}
设总状态空间为四元集 $V = \{x_0, x_1, x_2, x_3\}$，分别代表四个个体或事态：

- $x_0$：雅典哲学家（如苏格拉底，属希腊人、属人、会死）；
- $x_1$：无机矿石甲（非希腊人、非人、不会死，作为 $x_0$ 的对合镜像）；
- $x_2$：波斯学者（非希腊人、属人、会死）；
- $x_3$：无机矿石乙（非希腊人、非人、不会死，作为 $x_2$ 的对合镜像）。

**第一步：对合轨道横截集与双翻转异或不变性验算（对应 [@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal]）。**
定义对合映射 $f : V \to V$ 为交换每一对生灵与矿石：$f(x_0) = x_1,\, f(x_1) = x_0,\, f(x_2) = x_3,\, f(x_3) = x_2$。显然 $f(f(x)) = x$ 且 $f$ 有两个二元轨道 $O_1 = \{x_0, x_1\}$ 与 $O_2 = \{x_2, x_3\}$。考察两个谓词：

- $P$（“有生命/会死”）：真值集为 $S_P = \{x_0, x_2\}$。在每个轨道中，$S_P$ 恰含一个元素（$x_0 \in O_1,\, x_2 \in O_2$），故 $S_P$ 是 $f$ 的轨道横截集，其对合正像为 $f(S_P) = \{f(x_0), f(x_2)\} = \{x_1, x_3\} = S_P^c$。
- $Q$（“在首轨道为正、次轨道为负的极性指标”）：真值集为 $S_Q = \{x_0, x_3\}$。同样地，$S_Q$ 从 $O_1$ 取 $x_0$、从 $O_2$ 取 $x_3$，亦为 $f$ 的轨道横截集，满足 $\mathrm{PropFlip}(f, Q)$。

现在逐点计算两者的异或可观测量 $\mathrm{XorPred}(P, Q)$：

| 状态 $x$ | 对合像 $f(x)$ | $P(x)$ | $Q(x)$ | $\mathrm{XorPred}(P,Q)(x)$ | $\mathrm{XorPred}(P,Q)(f(x))$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $x_0$ | $x_1$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{F}$ |
| $x_1$ | $x_0$ | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{F}$ |
| $x_2$ | $x_3$ | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{T}$ | $\mathrm{T}$ |
| $x_3$ | $x_2$ | $\mathrm{F}$ | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ |

表中最后两列完全一致：尽管 $P$ 与 $Q$ 各自在 $f$ 下翻转，它们的异或却在轨道 $O_1 = \{x_0, x_1\}$ 上恒为 $\mathrm{F}$、在轨道 $O_2 = \{x_2, x_3\}$ 上恒为 $\mathrm{T}$，精确印证了 `xor_invariant_of_flips`。

**第二步：论域扩张下的相对否定分解与三段论切分链（对应 [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts]）。**
令小词项集合 $G = \{x_0\}$（“希腊人”），旧论域取人类集合 $U = \{x_0, x_2\}$（“人”），扩张论域取全集 $V = \{x_0, x_1, x_2, x_3\}$，使得 $G \subseteq U \subseteq V$：

1. **相对否定分解**：在人类旧论域 $U$ 内，“非希腊人”为 $U \setminus G = \{x_2\}$（波斯学者）；当论域从 $U$ 扩张到包含矿石的全集 $V$ 时，新增边界为 $V \setminus U = \{x_1, x_3\}$。于是全论域下的“非希腊人”精确分解为：

   $$V \setminus G = \{x_1, x_2, x_3\} = \{x_2\} \cup \{x_1, x_3\} = (U \setminus G) \cup (V \setminus U).$$

2. **三段论问题代数包含链**：在全集 $V$ 上定义三个分类读出：
   - 大词读出 $q_{\mathrm{mortal}} : V \to \mathrm{Bool}$，将 $\{x_0, x_2\}$ 映为 $\mathrm{T}$、$\{x_1, x_3\}$ 映为 $\mathrm{F}$；其可回答布尔问题族为 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) = \{\emptyset, \{x_0, x_2\}, \{x_1, x_3\}, V\}$（共 $4$ 个集合）。
   - 中词读出 $q_{\mathrm{human}} : V \to \{0, 1, 2\}$，将 $x_0, x_2 \mapsto 1$，$x_1 \mapsto 0$，$x_3 \mapsto 2$（区分两块矿石但合并所有人类）；其布尔问题族 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}})$ 包含 $2^3 = 8$ 个集合，且显然 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}})$。
   - 小词精细读出 $q_{\mathrm{indiv}} : V \to \{0, 1, 2, 3\}$，将四个状态一一分开（因而能单独切分出希腊人 $\{x_0\}$）；其布尔问题族为全幂集 $\mathcal{P}(V)$（共 $16$ 个集合）。

由于 $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{mortal}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{human}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{indiv}})$，根据 `effective_refinement_iff_question_inclusion` 与 `refinement_transitive`，大词读出 $q_{\mathrm{mortal}}$ 必然通过合成因子 $h = h_2 \circ h_1$ 直接由 $q_{\mathrm{indiv}}$ 决定。

| 读出层级 $q$ | 状态映射 $(x_0, x_1, x_2, x_3)$ | 等价核划分 $\ker(q)$ | 可回答布尔问题数 $|\mathcal{Q}_{\mathrm{Bool}}(q)|$ | 向下链接映射 $h$ |
| :---: | :---: | :---: | :---: | :---: |
| 小词读出 $q_{\mathrm{indiv}}$ | $(0, 1, 2, 3)$ | $\{\{x_0\}, \{x_1\}, \{x_2\}, \{x_3\}\}$ | $2^4 = 16$ | $h_1 : (0,1,2,3) \mapsto (1,0,1,2)$ |
| 中词读出 $q_{\mathrm{human}}$ | $(1, 0, 1, 2)$ | $\{\{x_0, x_2\}, \{x_1\}, \{x_3\}\}$ | $2^3 = 8$ | $h_2 : (0,1,2) \mapsto (\mathrm{F}, \mathrm{T}, \mathrm{F})$ |
| 大词读出 $q_{\mathrm{mortal}}$ | $(\mathrm{T}, \mathrm{F}, \mathrm{T}, \mathrm{F})$ | $\{\{x_0, x_2\}, \{x_1, x_3\}\}$ | $2^2 = 4$ | $h = h_2 \circ h_1 : (0,1,2,3) \mapsto (\mathrm{T},\mathrm{F},\mathrm{T},\mathrm{F})$ |
:::

::: {.viz src="diagonal-escape" preset="orbits" height="500"}
**第一步的四个状态，沿 $f$ 搬一遍。** 每块面板的两列是两条轨道 $O_1 = \{x_0, x_1\}$ 与 $O_2 = \{x_2, x_3\}$，虚框是搬运之前的真值集。青色的 $S_P = \{x_0, x_2\}$ 与品红的 $S_Q = \{x_0, x_3\}$ 搬过 $f$ 后各自落在补集上，而 $P \oplus Q$ 搬完不变：在 $O_1$ 上为 $\mathrm{F}$，在 $O_2$ 上为 $\mathrm{T}$（[@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal]）。
:::

## 五、 哲学史与逻辑文献坐标评注

::: {.remark #rem-wp-ch01-s01-aristotle-boole-demorgan-stone-coordinates title="亚里士多德、布尔、德摩根与斯通对偶在概念动力学中的统一"}
本节的八条形式化定理将西方逻辑史上跨越两千年的三次范式转换焊接为一个严密的代数整体：

1. **亚里士多德《解释篇》中的矛盾对立与无限名（Indefinite Names）**：亚里士多德严格区分了以现有实体属 $U$ 为前提的相对否定（如在“人”的范围内说“非雅典人”，即 $U \setminus P$）与不预设属范围的“无限名”（如“非人”，涵盖石头、数字乃至虚构物，即 $V \setminus P$）。定理 `relative_complement_expansion` 给出了这一区分的精确集合论方程 $V \setminus P = (U \setminus P) \cup (V \setminus U)$：每当分析哲学讨论“背景论域随语境扩张”（contextual domain expansion）时，所有否定命题的外延都会自动吸附新增的边界区域 $V \setminus U$。
2. **布尔《思维规律研究》与德摩根《形式逻辑》**：德摩根提出“论域”（Universe of Discourse）概念并发现合取/析取对偶律（`FormulaOne.instDeMorgan`），布尔则将命题演算与类演算统一于满足 $x^2 = x$ 与 $1 - (1 - x) = x$ 的二元代数。定理 `compl_singleton_eq_singleton` 与 `image_eq_compl_of_orbitTransversal` 揭示了布尔补运算 $1 - x$ 在对合变换下的动力学生成机制：只有当基础载体具备原子否定（双点布尔域）或选取了对合轨道横截集时，代数取反才与集合求补严格重合。
3. **斯通对偶（Stone Duality, 1936）与三段论的信息论重述**：斯通（Marshall Stone）证明了布尔代数与零维紧 Hausdorff 空间（Stone 空间）之间的反变对偶性。定理 `effective_refinement_iff_question_inclusion` 正是离散态空间上的建设性 Stone 对偶：状态空间上的商映射提炼序（外延视角下的状态等价核细化）与布尔二值问题代数的子代数包含序（内涵视角下的可回答问题扩张）互为充要条件；而亚里士多德三段论第一格的中词消去，恰恰对应于这一对偶范畴中的态射复合传递律 `refinement_transitive`。
:::
