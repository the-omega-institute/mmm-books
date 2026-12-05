# 第一章 太极与两仪：原子否定刚性、布尔对合可观测量与阴阳轨道横截

《周易·系辞上传》提出中国古典哲学最核心的生成命题：“易有太极，是生两仪。”又言：“一阴一阳之谓道。”魏晋玄学家王弼在《周易略例·明彖》与《老子指略》中进一步阐发：统御万象的“太极”或“无”本身不偏居于任何一个具体局部状态，而是在万有进入具体显现（“有”）的瞬间，必然以相互否定、奇偶对待的“两仪”（阴阳）方式成对展开；韩康伯注《系辞》亦云：“太极者，无称之称，不可得而名，取有之所极，况之太极者也。”

从现代离散数学与形式逻辑的视角审视，这里隐藏着两个极其深刻的代数结构问题：

1. **两仪的二元刚性问题**：在尚未预设数字 $2$ 的一般状态集合 $X$ 上，如果规定“每一个具体状态 $x \in X$ 都拥有唯一一个异于自身的对立状态 $\neg x$”（即“非此即彼、无第三态”的纯粹对待关系），为什么这一纯粹定性的逻辑公理能够无需任何额外假设，自动推导出否定算子的无不动点性（$\neg x \neq x$）、二阶对合可逆性（$\neg(\neg x) = x$），并强制将整个非空状态空间同构锁定为二元布尔集合 $X \simeq \mathrm{Bool}$？
2. **多态空间中的阴阳横截与偶合守恒问题**：当状态空间 $X$ 扩展为包含诸多具体事物的复杂系统（如四象、八卦、六十四卦或任意装备阴阳对合变换 $J : X \to X$ 的空间）时，一个命题型可观测量 $P : X \to \mathrm{Prop}$ 在何种充要条件下表现为“随阴阳转换而反转真假”的极性量？当两个极性可观测量复合时，为何它们的异或（$\mathrm{XOR}$）必然转化为跨阴阳轨道恒定不变的守恒量？

本章使用 Lean 4 形式化对合逻辑（Involution Logic）严格回答上述两个问题，将古典太极两仪之辨建立在坚实的离散代数基础之上。

---

## 1.1 原子否定刚性与两仪二元定理：为何“唯一异己对立”必然锁定布尔两仪？

在传统哲学讨论中，“阴阳两仪”常被视作经验归纳的产物（如昼与夜、寒与暑、刚与柔）。然而，在抽象集合论与概念动力学中，两仪的二元基数 $|X| = 2$ 实际上是**点态单元素补集封闭性（Singleton Complementation）**的唯一代数解。

::: {.film src="only-opposite"}
讲解视频：只要求每个状态恰有一个异于自身的状态，三个状态就已自相矛盾，两个状态时四个自映射中只有翻转合格；在四象上，两爻全变把状态配成两条轨道，翻转读数恰是轨道横截，两个翻转读数的异或保持不变（[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]，[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]）。把两个值称作阴阳只是诠释，不是定理。
:::

设 $X$ 为任意类型（状态空间）。对于任一状态 $x \in X$，所有异于 $x$ 的状态构成点补集区域 $\{y \in X \mid y \neq x\}$。一般而言，当 $X$ 含有三个或更多状态时，“非 $x$”是一个包含多个异质候选态的弥散集合，无法由单一对立点代表。唯有当算子 $\mathrm{neg} : X \to X$ 满足“对任意 $x, y \in X$，$y \neq x$ 当且仅当 $y = \mathrm{neg}(x)$”时，每一个单点集 $\{x\}$ 的集合论补集 $\{x\}^c$ 才恰好收缩为另一个单点集 $\{\mathrm{neg}(x)\}$。这一结构在形式化库中称为**原子否定（`AtomicNegation`）**，而在一般无不动点二阶可逆变换下则称为**对合否定（`InvolutiveNegation`）**。

::: {#def-xuan-ch01-atomic-negation-and-orbit-transversal .definition title="原子否定、对合否定、轨道横截与布尔对合可观测量"}
设 $X$ 为状态空间，我们在 Lean 4 形式化模块中定义以下四组核心对合逻辑概念：

1. **原子否定（`AtomicNegation X`）**：由映射 $\mathrm{neg} : X \to X$ 及双向充要公理
   $$
   \forall x, y \in X, \qquad y \neq x \;\Longleftrightarrow\; y = \mathrm{neg}(x)
   $$
   组成的结构。它刻画“任一状态在全空间中都有且仅有一个异于自身的对立状态”。
2. **对合否定与子集诱导作用（`InvolutiveNegation X` 与 `imageSet`）**：由映射 $\mathrm{neg} : X \to X$ 配合**对合性**（$\forall x,\, \mathrm{neg}(\mathrm{neg}(x)) = x$）与**无不动点性**（$\forall x,\, \mathrm{neg}(x) \neq x$）组成的结构；其在幂集 $\mathcal{P}(X)$ 上诱导的子集像作用定义为 $\mathrm{imageSet}(\mathrm{neg}, S) := \mathrm{neg}''(S) = \{\mathrm{neg}(x) \mid x \in S\}$。
3. **轨道横截（`OrbitTransversal J S`）**：给定变换 $J : X \to X$ 与子集 $S \subseteq X$，若对一切 $x \in X$ 恒有
   $$
   J(x) \in S \;\Longleftrightarrow\; x \notin S,
   $$
   则称 $S$ 为变换 $J$ 的一个轨道横截（即 $S$ 在每个二元配对 $\{x, J(x)\}$ 中不重不漏地恰好选取一侧）。
4. **翻转可观测量、不变可观测量与异或复合（`PropFlip`、`PropInvariant` 与 `xorObservable`）**：对命题型可观测量 $P, Q : X \to \mathrm{Prop}$ 与变换 $J : X \to X$：
   - 若 $\forall x \in X,\, P(J(x)) \leftrightarrow \neg P(x)$，称 $P$ 为关于 $J$ 的**极性翻转可观测量**（`PropFlip J P`）；
   - 若 $\forall x \in X,\, P(J(x)) \leftrightarrow P(x)$，称 $P$ 为关于 $J$ 的**对合不变可观测量**（`PropInvariant J P`）；
   - 两个可观测量的点态**异或可观测量**定义为 $(\mathrm{xorObservable}\,P\,Q)(x) := \mathrm{Xor}(P(x), Q(x))$。
:::

上述定义揭示了一个令人赞叹的逻辑现象：在 `AtomicNegation X` 的定义中，我们**并未显式假定** $\mathrm{neg}(\mathrm{neg}(x)) = x$，也**并未显式假定** $X$ 只有两个元素；全部信息仅在于“异于 $x$ 者唯有 $\mathrm{neg}(x)$”。然而，正是这一条极简公理，在 Lean 4 内核中直接锁死了两仪的所有代数属性。

::: {#thm-xuan-ch01-atomic-negation-rigidity-two-modes .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.neg_ne D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.involutive D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.nonempty_iff_equiv_bool D5/S3/ConceptDynamics/Negation/InvolutiveNegation.imageSet_involutive" title="原子否定刚性、布尔两仪双射与子集对合提升定理"}
在形式化对合逻辑模块 `AtomicNegationRigidity` 与 `InvolutiveNegation` 中，任意类型 $X$ 上的否定结构满足以下四项严格定理：

1. **原子否定无不动点律（`neg_ne`）**：对任意原子否定结构 $\mathrm{negation} : \mathrm{AtomicNegation}\,X$ 及任意状态 $x \in X$，其否定态必异于自身：
   $$
   \mathrm{negation.neg}(x) \neq x.
   $$
2. **原子否定自动对合律（`involutive`）**：任意原子否定映射必自动为二阶对合变换（即“再否定即复归本态”）：
   $$
   \forall x \in X, \qquad \mathrm{negation.neg}\bigl(\mathrm{negation.neg}(x)\bigr) = x.
   $$
3. **非空原子否定空间的布尔两仪刚性（`nonempty_iff_equiv_bool`）**：在任意非空类型 $[Nonempty\;X]$ 上，存在原子否定结构当且仅当 $X$ 与二元布尔类型 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 之间存在双射等价：
   $$
   \mathrm{Nonempty}\bigl(\mathrm{AtomicNegation}\,X\bigr) \;\Longleftrightarrow\; \mathrm{Nonempty}\bigl(X \simeq \mathrm{Bool}\bigr).
   $$
4. **对合否定在幂集上的提升对合律（`imageSet_involutive`）**：对任意对合否定结构 $\mathrm{negation} : \mathrm{InvolutiveNegation}\,X$ 及任意状态子集 $S \subseteq X$，子集像算子连续作用两次必恒等还原 $S$：
   $$
   \mathrm{imageSet}\bigl(\mathrm{negation},\, \mathrm{imageSet}(\mathrm{negation}, S)\bigr) = S.
   $$
:::

::: proof
第 1 项在 `AtomicNegation.neg_ne` 中取 $y = \mathrm{neg}(x)$，将自反等式 $\mathrm{neg}(x) = \mathrm{neg}(x)$ 代入公理 `other_iff` 的右向左蕴含，立即得出 $\mathrm{neg}(x) \neq x$。第 2 项在 `AtomicNegation.involutive` 中由 $\mathrm{neg}(x) \neq x$ 的对称性得 $x \neq \mathrm{neg}(x)$，再对基点 $\mathrm{neg}(x)$ 应用 `other_iff` 的左向右蕴含，即得 $x = \mathrm{neg}(\mathrm{neg}(x))$。第 3 项在 `AtomicNegation.nonempty_iff_equiv_bool` 中：正向任取非空锚点 $a \in X$，将 $a$ 映射为 $\mathrm{false}$、将其唯一对立态 $\mathrm{neg}(a)$ 映射为 $\mathrm{true}$，由 `other_iff` 知任一 $x \neq a$ 必等于 $\mathrm{neg}(a)$，从而构造出显式双射 $X \simeq \mathrm{Bool}$；反向则将 $\mathrm{Bool}$ 上的标准布尔取反 `!` 沿双射 $X \simeq \mathrm{Bool}$ 拉回至 $X$。第 4 项在 `InvolutiveNegation.imageSet_involutive` 中利用等价刻画 $x \in \mathrm{imageSet}(\mathrm{neg}, S) \leftrightarrow \mathrm{neg}(x) \in S$，迭代两次并代入对合律 $\mathrm{neg}(\mathrm{neg}(x)) = x$ 即证。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` 为“太极生两仪”提供了最纯粹的逻辑基石：一旦在本体论上要求“一物有一正一反、除正反之外别无他物”，则该宇宙不仅天然具备阴阳互根的无不动点对合对称性，而且在基数上被刚性地锁定为二元布尔集合 $\mathrm{Bool} \cong \mathbb{F}_2 = \{0, 1\}$。

---

## 1.2 布尔对合可观测量、阴阳轨道横截与异或奇偶不变性

当易学体系从“两仪”继续推演至四象（$2^2=4$）、八卦（$2^3=8$）与六十四卦（$2^6=64$）时，状态空间 $X$ 的基数已大于 $2$。此时，空间上虽然不再存在全局的 `AtomicNegation`（因为三个以上互异点会阻塞单元素补集），但依然天然携带无不动点的**阴阳对合变换** $J : X \to X$（例如将卦象的每一爻阴阳互换的“错卦”算子 $J(x) = x \oplus \mathbf{1}$）。

在这样的一般状态空间 $(X, J)$ 上，我们如何从代数上区分“属阴／属阳的极性判词”与“跨阴阳恒常不变的公共义理”？以下定理给出了完整的充要判据。

::: {#thm-xuan-ch01-orbit-transversal-and-xor-invariance .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.propFlip_iff_orbitTransversal D5/S3/ConceptDynamics/InvolutionLogic/InvolutionTransversal.orbitTransversal_iff_preimage_eq_compl D5/S3/ConceptDynamics/InvolutionLogic/BooleanInvolutionObservables.xor_invariant_of_flips D5/S3/ConceptDynamics/InvolutionLogic/InvolutionTransversalCount.nat_card_orbitTransversal_eq" title="极性翻转可观测量的轨道横截刻画、双翻转异或不变与轨道横截计数定理"}
设 $X$ 为状态空间，$J : X \to X$ 为任意状态变换，在 `BooleanInvolutionObservables`、`InvolutionTransversal` 与 `InvolutionTransversalCount` 模块中，以下四条定理严格成立，其中第 4 条另需 $X$ 有限、$J$ 为对合：

1. **极性翻转与轨道横截等价律（`propFlip_iff_orbitTransversal`）**：任意命题型可观测量 $P : X \to \mathrm{Prop}$ 在 $J$ 下翻转极性，当且仅当其真值子集 $\{x \in X \mid P(x)\}$ 构成 $J$ 的一个轨道横截：
   $$
   \mathrm{PropFlip}\,J\,P \;\Longleftrightarrow\; \mathrm{OrbitTransversal}\,J\,\{x \in X \mid P(x)\}.
   $$
2. **轨道横截的原像—补集方程（`orbitTransversal_iff_preimage_eq_compl`）**：子集 $S \subseteq X$ 构成变换 $J$ 的轨道横截，当且仅当 $S$ 在 $J$ 下的原像严格等于 $S$ 在全空间中的集合论补集：
   $$
   \mathrm{OrbitTransversal}\,J\,S \;\Longleftrightarrow\; J^{-1}(S) = S^c.
   $$
3. **双极性翻转可观测量的异或不变律（`xor_invariant_of_flips`）**：若两个可观测量 $P, Q : X \to \mathrm{Prop}$ 均在变换 $J$ 下翻转极性（即 $\mathrm{PropFlip}\,J\,P$ 且 $\mathrm{PropFlip}\,J\,Q$），则它们的点态异或复合 $\mathrm{xorObservable}\,P\,Q$ 必为关于 $J$ 的严格不变量：
   $$
   \mathrm{PropFlip}\,J\,P \;\wedge\; \mathrm{PropFlip}\,J\,Q \;\Longrightarrow\; \mathrm{PropInvariant}\,J\,(\mathrm{xorObservable}\,P\,Q).
   $$
4. **对合轨道横截的精确计数（`nat_card_orbitTransversal_eq`）**：若 $X$ 为有限类型，$J$ 为对合（$J(J(x)) = x$），记 $|X|$ 为 $X$ 的元素个数、$|X|/2$ 为自然数整除，则 $J$ 的轨道横截个数为
   $$
   \#\{S \subseteq X \mid \mathrm{OrbitTransversal}\,J\,S\} = \begin{cases} 0, & \exists x,\ J(x) = x, \\ 2^{|X|/2}, & \text{否则}. \end{cases}
   $$
:::

::: proof
第 1 项在 `propFlip_iff_orbitTransversal` 中直接由定义展开验证：$\mathrm{PropFlip}\,J\,P$ 要求对一切 $x$ 有 $P(J(x)) \leftrightarrow \neg P(x)$，这与真值集 $S = \{x \mid P(x)\}$ 满足 $J(x) \in S \leftrightarrow x \notin S$（即 `OrbitTransversal J S`）在定义上完全同一（`rfl`）。第 2 项在 `orbitTransversal_iff_preimage_eq_compl` 中由集合外延性公理 `Set.ext_iff` 将点态条件 $\forall x,\, J(x) \in S \leftrightarrow x \notin S$ 改写为集合等式 $J^{-1}(S) = S^c$。第 3 项在 `xor_invariant_of_flips` 中对任意 $x \in X$ 展开 $(\mathrm{xorObservable}\,P\,Q)(J(x)) = \mathrm{Xor}(P(J(x)), Q(J(x)))$，利用假设将两项同时替换为否定式 $\mathrm{Xor}(\neg P(x), \neg Q(x))$，再应用命题逻辑重言式 `xor_not_not`（两个命题同时取反时其异或真值不变），即证 $\mathrm{Xor}(P(J(x)), Q(J(x))) \leftrightarrow \mathrm{Xor}(P(x), Q(x))$。第 4 项在 `nat_card_orbitTransversal_eq` 中分两种情形。若 $J(x) = x$，横截条件在 $x$ 处化为 $x \in S \leftrightarrow x \notin S$，无法成立，故横截个数为 $0$。若 $J$ 无不动点，先借助良序在每条轨道 $\{x, J(x)\}$ 上取较小的一端，得到参照横截 $R$；任一横截 $S$ 在每条轨道上要么保留 $R$ 的一端、要么保留其对合像，于是 $S \mapsto S \cap R$ 是横截全体到 $R$ 的子集全体的双射，横截个数为 $2^{|R|}$；又因 $J$ 把 $R$ 一一映满其补集，$|X| = 2|R|$，即 $|R| = |X|/2$。完整证明由 Lean 内核检查。
:::

定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` 具有鲜明的易学与玄学解释力：

- **何为“分阴分阳”？** 在包含 $2m$ 个状态的有限无不动点对合空间 $(X, J)$ 中，全空间分裂为 $m$ 条互不相交的二元阴阳轨道 $\{x, J(x)\}$。定理第 1、2 项指出，任何能够充当“阴阳判准”的极性可观测量 $P$，其真值集 $S$ 都必须满足 $J^{-1}(S) = S^c$，即在每一条二元轨道 $\{x, J(x)\}$ 中**恰好选定一端为阳（$x \in S$）、另一端为阴（$J(x) \notin S$）**。因此，一个具有 $m$ 条二元轨道的系统，恰好存在 $2^m$ 种合法的轨道横截（即 $2^m$ 种自洽的阴阳极性划分方案）。
- **何为“同气相求，异气相感”？** 定理第 3 项表明，单独观测一个极性特征 $P$ 或 $Q$ 时，其真值随阴阳对合 $J$ 而翻转（奇宇称扇区）；但一旦考察两个极性特征之间的**相对异同关系**——即异或 $P(x) \oplus Q(x)$（两者是一阴一阳之“异气”，还是同阴同阳之“同气”）——双重否定在布尔异或下精确抵消（$(\neg P) \oplus (\neg Q) \equiv P \oplus Q$），使得相对耦合关系跃迁入跨阴阳不变的偶宇称守恒扇区！

---

## 1.3 四象状态空间上的轨道横截与异或守恒手工算例

为了直观展示定理 `[@thm-xuan-ch01-atomic-negation-rigidity-two-modes]` 与定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` 的运作机制，我们在两爻“四象”状态空间上执行完整的有限算术核验。

::: {#ex-xuan-ch01-yin-yang-orbits-and-xor-parity .example title="四象状态空间 {00, 01, 10, 11} 上的阴阳轨道、2² = 4 种轨道横截与异或奇偶守恒（NUM）"}
考虑由两爻二元位串构成的四象状态空间 $X = \mathbb{F}_2^2 = \{00, 01, 10, 11\}$（其中 $00$ 为太阴、$01$ 为少阳、$10$ 为少阴、$11$ 为太阳），定义按位取反（两爻全变）算子为阴阳对合 $J : X \to X$：
$$
J(x_1 x_2) := (x_1 \oplus 1)(x_2 \oplus 1) = x \oplus 11.
$$

1. **二元阴阳轨道分解**：
   直接计算可见 $J(00) = 11$，$J(11) = 00$；$J(01) = 10$，$J(10) = 01$。因此 $J$ 无不动点且满足 $J(J(x)) = x$，将 $4$ 个状态分解为 $m = 2$ 条二元轨道：
   $$
   \mathcal{O}_1 = \{00,\, 11\} \quad (\text{太阴}\leftrightarrow\text{太阳}), \qquad \mathcal{O}_2 = \{01,\, 10\} \quad (\text{少阳}\leftrightarrow\text{少阴}).
   $$

2. **全部 $2^2 = 4$ 个轨道横截（极性翻转可观测量真值集）的显式构造**：
   根据定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]`，子集 $S \subseteq X$ 满足 $J^{-1}(S) = S^c$ 当且仅当 $S$ 从 $\mathcal{O}_1$ 中任取一元、从 $\mathcal{O}_2$ 中任取一元；$J$ 无不动点且 $|X| = 4$，由同一定理第 4 项，横截恰有 $2^{4/2} = 4$ 个。逐一列出如下：
   - $S_{1} = \{10, 11\}$：恰好对应“初爻为阳”可观测量 $P_1(x_1 x_2) := (x_1 = 1)$，补集为 $S_1^c = \{00, 01\} = J^{-1}(S_1)$；
   - $S_{2} = \{01, 11\}$：恰好对应“二爻为阳”可观测量 $P_2(x_1 x_2) := (x_2 = 1)$，补集为 $S_2^c = \{00, 10\} = J^{-1}(S_2)$；
   - $S_{3} = \{00, 01\} = S_1^c$：对应“初爻为阴”可观测量 $\neg P_1$；
   - $S_{4} = \{00, 10\} = S_2^c$：对应“二爻为阴”可观测量 $\neg P_2$。

3. **双翻转可观测量异或不变性的逐态核验**：
   取两个极性翻转可观测量 $P_1(x) = (x_1 = 1)$ 与 $P_2(x) = (x_2 = 1)$，其异或可观测量 $Q_{\oplus}(x) := \mathrm{Xor}(P_1(x), P_2(x)) \equiv (x_1 \oplus x_2 = 1)$ 刻画“初爻与二爻是否阴阳相异”。我们在全部 $4$ 个状态上逐一核验 $J$ 作用前后的真值表：

| 状态 $x = x_1 x_2$ | 对合像 $J(x) = x \oplus 11$ | $P_1(x)$ 与 $P_1(J(x))$ | $P_2(x)$ 与 $P_2(J(x))$ | 异或 $Q_{\oplus}(x) = P_1(x)\oplus P_2(x)$ | 对合后异或 $Q_{\oplus}(J(x))$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$00$（太阴）** | $11$（太阳） | $0 \xrightarrow{J} 1$（翻转） | $0 \xrightarrow{J} 1$（翻转） | $0 \oplus 0 = \mathbf{0}$（二爻同性） | $1 \oplus 1 = \mathbf{0}$（不变 ✓） |
| **$01$（少阳）** | $10$（少阴） | $0 \xrightarrow{J} 1$（翻转） | $1 \xrightarrow{J} 0$（翻转） | $0 \oplus 1 = \mathbf{1}$（二爻异性） | $1 \oplus 0 = \mathbf{1}$（不变 ✓） |
| **$10$（少阴）** | $01$（少阳） | $1 \xrightarrow{J} 0$（翻转） | $0 \xrightarrow{J} 1$（翻转） | $1 \oplus 0 = \mathbf{1}$（二爻异性） | $0 \oplus 1 = \mathbf{1}$（不变 ✓） |
| **$11$（太阳）** | $00$（太阴） | $1 \xrightarrow{J} 0$（翻转） | $1 \xrightarrow{J} 0$（翻转） | $1 \oplus 1 = \mathbf{0}$（二爻同性） | $0 \oplus 0 = \mathbf{0}$（不变 ✓） |

核验完毕：$P_1$ 与 $P_2$ 各自在对合 $J$ 下百分之百翻转真值，而它们的异或 $Q_{\oplus} = P_1 \oplus P_2$ 在轨道 $\mathcal{O}_1 = \{00, 11\}$ 上恒为 $0$（同气同相），在轨道 $\mathcal{O}_2 = \{01, 10\}$ 上恒为 $1$（异气相感），完美印证了定理 `[@thm-xuan-ch01-orbit-transversal-and-xor-invariance]` 的第 3 项。
:::

---

## 1.4 传统太极两仪哲学范畴与对合逻辑结构对照表

我们将本章涉及的古典易学与玄学命题、离散对合逻辑对象、形式化定理与证据层级归纳如下：

| 序号 | 古典易学与玄学范畴 | 离散对合逻辑与集合论对象 | 核心形式化命题或代数方程 | Lean 4 冻结定理或核验依据 | 证据层级 |
| :---: | :--- | :--- | :--- | :--- | :---: |
| **1** | **太极生两仪（唯一对待生二元）** | 非空类型上的原子否定结构 `AtomicNegation X` | $(\forall x,y,\, y\neq x \leftrightarrow y=\neg x) \Longrightarrow X \simeq \mathrm{Bool}$ | `AtomicNegationRigidity.nonempty_iff_equiv_bool` | `LEAN ✓` + `MODEL` |
| **2** | **阴阳不自同、物极必反** | 原子否定的无不动点律与二阶对合律 | $\neg x \neq x$，$\neg(\neg x) = x$，$\mathrm{imageSet}^2(S) = S$ | `AtomicNegationRigidity.neg_ne`、`involutive`、`imageSet_involutive` | `LEAN ✓` + `MODEL` |
| **3** | **分阴分阳（刚柔立本）** | 极性翻转可观测量 `PropFlip` 与轨道横截 `OrbitTransversal` | $P(J(x)) \leftrightarrow \neg P(x) \Longleftrightarrow J^{-1}(S_P) = S_P^c$ | `propFlip_iff_orbitTransversal`、`orbitTransversal_iff_preimage_eq_compl` | `LEAN ✓` + `MODEL` |
| **4** | **同气相求、异气相感** | 两个极性翻转可观测量的点态异或 `xorObservable` | $\mathrm{PropFlip}\,J\,P \wedge \mathrm{PropFlip}\,J\,Q \Longrightarrow \mathrm{PropInvariant}\,J\,(P\oplus Q)$ | `BooleanInvolutionObservables.xor_invariant_of_flips` | `LEAN ✓` + `NUM` + `MODEL` |

::: {#rem-xuan-ch01-xici-wangbi-and-leibniz-binary .remark title="思想史评注：王弼“崇本息末”、邵雍“一分为二”与现代布尔对合代数"}
在魏晋玄学中，王弼强调“夫众不能治众，治众者，至寡者也”（《周易略例·明彖》），指出纷繁的卦爻辞必须收摄于简明的阴阳对待律。到了北宋，邵雍在《皇极经世·观物外篇》中提出“太极既分，两仪立矣……一分为二，二分为四，四分为八”，并在 1701 年通过白晋寄给莱布尼茨的《伏羲六十四卦方位图》，启发了莱布尼茨于 1703 年将阴爻与阳爻解释为二进制数字 $0$ 与 $1$。本章的形式化工作表明，比二进制记数法更底层的是**对合逻辑（Involution Logic）**：原子否定定理解释了为什么“唯一对立”在逻辑上必然产生二元布尔域 $\mathrm{Bool}$，而轨道横截与异或不变定理则揭示了二元对合如何在高维复合状态空间中诱导出奇偶分明的翻转扇区与守恒扇区。在下一章中，我们将沿着这一布尔对合阶梯正式进入三画八卦 $\mathbb{F}_2^3$ 与六画六十四卦超立方体 $\mathbb{F}_2^6$ 的组合动力学。
:::

---

## 1.5 本章分节深化导览

在本章总论的基础上，以下两个专节对“太极生两仪”的二元基数锁定机制与“一阴一阳之谓道”的轨道横截分次代数展开完整的形式化推演与手算核验：

- **[1.1 太极生两仪：原子否定刚性、无不动点布尔对合与极性唯一性](ch01-s01-atomic-negation-rigidity-and-boolean-involutions.md)**：结合王弼《周易略例》与周敦颐《太极图说》，证明单元素补集恒等式、有限非空空间的二元基数锁定定理 $\mathrm{Fintype.card}\;X = 2$ 以及单元素相对补集充要判据（定理 `[@thm-xuan-ch01-s01-atomic-negation-cardinality-and-singleton-complement]`），并建立三互异点对单点补集否定的代数阻塞、布尔极性翻转无不动点律与相对否定论域扩张方程（定理 `[@thm-xuan-ch01-s01-three-point-obstruction-and-boolean-flip]`）。
- **[1.2 一阴一阳之谓道：对合轨道分解、商横截选代表与互补可观测量](ch01-s02-yin-yang-orbit-transversals-and-complementary-observables.md)**：在一般对合状态空间上证明轨道横截的全空间无交并分解 $X = S \sqcup \mathrm{imageSet}(N, S)$、布尔翻转读数与真值支撑集横截的双向等价及单轨道二分排中律（定理 `[@thm-xuan-ch01-s02-orbit-transversal-partition-and-readout-orientation]`），进而给出极性翻转与不变可观测量的 $\mathbb{Z}_2$-奇偶乘法表以及满射概念读数上的对合下沉判据（定理 `[@thm-xuan-ch01-s02-complementary-observable-algebra-and-descent]`），并在三画八卦 $\mathbb{F}_2^3$ 上验证《说卦传》乾坤父母与三男三女分类恰为唯一的坐标全对称典范轨道横截。
