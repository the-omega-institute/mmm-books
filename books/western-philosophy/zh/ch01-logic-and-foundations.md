# 第一章 逻辑与基础：从亚里士多德三段论、弗雷格谓词演算到集合论与对角线否定

在《前分析篇》（*Prior Analytics* 24b18–22）中，亚里士多德将“三段论”（*syllogismos*）定义为这样一种论说：在其中预先设定某些东西，便有另一些与之不同的东西**仅凭这些已设定的东西**必然随之得出。以第一格 Barbara 式为例：“凡人皆死；凡希腊人皆人；故凡希腊人皆死。”亚里士多德洞察到，该推理的有效性并不取决于“苏格拉底”或“希腊人”的具体经验内容，而完全取决于词项之间的形式包含结构。与此同时，在《形而上学》（*Metaphysics* $\Gamma$.7, 1011b23–29）中，他又给出了关于真假与否定的著名界定：说存在者不存在或不存在者存在是假的，说存在者存在和不存在者不存在是真的；在矛盾命题之间不允许存在中间项。

然而，从古希腊词项逻辑通往现代数理逻辑与分析哲学的道路，要求解决三个在主谓词项框架下无法彻底澄清的基础问题：

1. **量词结构与变元绑定**：当句子包含多目关系与重定量词时，“对每一 $x$ 存在一 $y$ 使得 $R(x,y)$”（$\forall x \exists y\, R(x,y)$）与“存在同一 $y$ 对每一 $x$ 满足 $R(x,y)$”（$\exists y \forall x\, R(x,y)$）具有截然不同的逻辑力量。1879 年，弗雷格（Gottlieb Frege）在《概念文字》（*Begriffsschrift*）中用函数—论元分解取代主谓分解，引入了清晰的量词辖域。在形式语法中，这一突破要求严格区分**自由变元**（可被外部环境指派或替换的参数）与**约束变元**（仅在量词内部指称绑定槽位的索引），从而防止替换时的“变元捕获”（variable capture）。
2. **语法可证性、古典/直觉主义否定与语义真值**：根岑（Gerhard Gentzen）的相继式演算刻画了从前提集合 $\Gamma$ 形式推导出 $\varphi$（记作 $\Gamma \vdash \varphi$），而塔斯基（Alfred Tarski）的模型论真值定义刻画了结构 $\mathcal{M}$ 满足公式 $\varphi$（记作 $\mathcal{M} \models \varphi$）。在布劳威尔（L. E. J. Brouwer）与海廷（Arend Heyting）开启的直觉主义逻辑中，从 $\varphi$ 与 $\sim\varphi$ 推出矛盾（无矛盾性）并不等价于从“加入 $\sim\varphi$ 会导致不一致”反推出 $\varphi$ 本身的可证性；后者恰恰是古典双重否定消去律（DNE）与排中律（LEM）的专属特征，并可通过克里普克（Saul Kripke）偏序可能世界上的强迫关系（$w \Vdash \varphi$）加以分离。
3. **概括原则的边界与对角线不动点逃逸**：弗雷格在《算术基本规律》中预设的无限制概括原则，于 1901 年遭遇罗素悖论（$R = \{x \mid x \notin x\}$）的致命冲击。策梅洛—弗兰克尔集合论（ZFC）通过分离公理限制集合生成，并要求在通过唯一存在性（$\exists! x\, P(x)$）引入新函数符号或定义扩充时证明相对于原语言的**定义保守性**（definitional conservativity）。更深层地，劳维尔（F. William Lawvere, 1969）证明了：康托尔幂集定理、罗素悖论、哥德尔第一不完全性定理与塔斯基真之不可定义性定理，都是同一个**无不动点自同态诱导对角线逃逸**定理在不同范畴与语言载体上的投影。

## 一、 一阶语法、推导系统与对角线结构的形式定义

为了在统一的类型论底座上刻画上述古典与分析哲学范畴，我们先引入本章核心的六个形式结构（`MODEL`）。

::: {#def-wphil-ch01-syntax-entailment-and-diagonal .definition title="一阶语法、推导演算、语义强迫与对角线逃逸结构"}
设 $\mathcal{L}$ 为带有函数符号族 $\mathcal{L}.\mathrm{Func}$ 与关系符号族 $\mathcal{L}.\mathrm{Rel}$ 的一阶语言，$\xi$ 为自由变元类型，$n \in \mathbb{N}$ 为当前量词嵌套深度：

1. **de Bruijn 半项与否定范式半公式**：半项类型 $\mathrm{Semiterm}(\mathcal{L}, \xi, n)$ 由约束变元索引 $\#i$（其中 $i \in \mathrm{Fin}\, n$）、自由变元 $\&x$（其中 $x \in \xi$）以及函数作用复合生成；半公式类型 $\mathrm{Semiformula}(\mathcal{L}, \xi, n)$ 采用否定范式（NNF）归纳生成，包含 $\top, \bot$、正负原子关系 $\mathrm{rel} / \mathrm{nrel}$、合取 $\varphi \curlywedge \psi$、析取 $\varphi \curlyvee \psi$ 以及将绑定深度从 $n+1$ 降为 $n$ 的全称量词 $\forall^1 \varphi$ 与存在量词 $\exists^1 \varphi$。语法否定 $\mathrm{neg}(\varphi)$ 通过递归对偶所有联结词与量词给出。
2. **单侧相继式与语境推导**：设 $F$ 为公式类型，$\mathfrak{D} : \mathrm{List}\, F \to \mathrm{Type}$ 为根岑式单侧 LK 推导树族。主系统可证性 $\mathcal{P} \vdash \varphi$ 表示存在 $\mathfrak{D}[\varphi]$ 的推导；语境系统可证性 $\mathcal{S} \vdash \varphi$ 表示存在取自公理集 $\mathcal{S}$ 的有限前提列表 $\Gamma$，使得 $\mathfrak{D}(\varphi :: \sim\Gamma)$ 非空。系统 $\mathcal{S}$ **不一致**（$\mathrm{Inconsistent}(\mathcal{S})$）指其可证一切公式（在具演绎爆炸律时等价于 $\mathcal{S} \vdash \bot$）。
3. **塔斯基语义与克里普克强迫语义**：塔斯基语义指派满足关系 $\mathcal{M} \models \varphi$，使逻辑联结词直接对应元语言真值运算；直觉主义克里普克框架 $(W, R, \Vdash)$ 则要求强迫关系沿可达关系 $R$ 单调保持，且蕴涵与否定由未来可达世界全体界定：

   $$w \Vdash (\varphi \to \psi) \iff \forall v \in W,\, (R(w,v) \land v \Vdash \varphi \implies v \Vdash \psi), \qquad w \Vdash \sim\varphi \iff \forall v \in W,\, (R(w,v) \implies v \not\Vdash \varphi).$$

4. **定义扩充与拉回演算**：给定基础语言句子类型 $\mathrm{Base}$、扩充语言句子类型 $\mathrm{Extended}$、定义展开映射 $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ 与嵌入映射 $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$，若对任意旧语言句子 $s$ 均有 $\mathrm{expand}(\mathrm{embed}(s)) = s$（截面律），则由 $\mathrm{expand}$ 拉回旧公理与推理规则所得的演算称为**定义扩充演算**。
5. **原子否定与过程—概念伴随**：载体 $X$ 上的**原子否定**（$\mathrm{AtomicNegation}(X)$）是一映射 $\mathrm{neg} : X \to X$，满足每一点 $x$ 拥有唯一相异替代点 $y \neq x$ 且 $\mathrm{neg}(x)$ 恰为该唯一替代点。对于过程映射 $f : X \to Y$，状态读出概念上的等价核预序 $C \le D$（$C$ 可经 $D$ 分解）诱导**拉回概念**（$\mathrm{pullbackConcept}$）与**前推概念**（$\mathrm{pushforwardConcept}$）。
6. **劳维尔对角线逃逸与推论闭包算子**：给定编码/地址类型 $A$、真值/输出类型 $Y$、自映射 $f : Y \to Y$ 与目录映射 $g : A \to A \to Y$，称对角线函数 $d(a) := f(g(a,a))$ **逃逸目录 $g$**（$\mathrm{IsEscaped}(f, g)$），若不存在任何地址 $a \in A$ 使得 $g(a) = d$。公式集上的**推论闭包算子** $\mathrm{Cn} : \mathcal{P}(\mathrm{Formula}) \to \mathcal{P}(\mathrm{Formula})$ 是满足扩张性（$S \subseteq \mathrm{Cn}(S)$）、单调性与幂等性（$\mathrm{Cn}(\mathrm{Cn}(S)) = \mathrm{Cn}(S)$）的闭包算子；满足 $\mathrm{Cn}(S) \subseteq S$ 的集合称为**演绎理论**（$\mathrm{IsTheory}(\mathrm{Cn}, S)$）。
:::

## 二、 证明论、模型论与免捕获量词语法的核心定理

下面的定理汇总了形式化证明内核中关于相继式语境推导、古典反证法、直觉主义无矛盾律、塔斯基与克里普克双条件语义、否定范式对合性、约束变元零自由度、免捕获重写交换律、唯一存在见证以及定义扩充保守性的十条核心形式化结果（`LEAN ✓`）。

::: {#thm-wphil-ch01-entailment-semantics-and-quantifiers .theorem lean="D5/S3/ConceptDynamics/ZfcEntailment/CalculusTwo.iff_context D5/S3/ConceptDynamics/ZfcPropositional/ClEntailment.provable_iff_inconsistent_adjoin D5/S3/ConceptDynamics/ZfcPropositional/IntEntailmentTwo.inconsistent_of_provable_of_unprovable D5/S3/ConceptDynamics/ZfcLogic/Semantics.models_iff D5/S3/ConceptDynamics/ZfcLogic/ForcingRelation.iff D5/S3/ConceptDynamics/ZfcSyntax/FormulaOne.neg_neg D5/S3/ConceptDynamics/ZfcPredicate/Term.freeVariables_bvar D5/S3/ConceptDynamics/ZfcTermRewriting/RewFour.free_rewrite_eq D5/S3/ConceptDynamics/ZfcSupport/UniqueChoice.choose_uniq D5/S3/ConceptDynamics/Transport/DefinitionalConservativity.definitional_conservativity" title="推导演算、语义满足、免捕获替换与定义保守性基本定理"}
在一阶逻辑与抽象推导系统架构下，以下十项性质严格成立：

1. **单侧演算与有限语境可证性等价**（`iff_context`）：在具备切割规则（Cut）与德摩根对偶的单侧 LK 演算 $\mathfrak{D}$ 中，语境系统 $\mathcal{S}$ 可证 $\varphi$ 当且仅当在关联主系统 $\mathcal{P}$ 下可从 $\mathcal{S}$ 的公理集有限推导出 $\varphi$：

   $$\mathcal{S} \vdash \varphi \iff \mathrm{AdjunctiveSet.set}(\mathcal{S}) *{\vdash}[\mathcal{P}]\, \varphi.$$

2. **古典逻辑的反证法充要判据**（`provable_iff_inconsistent_adjoin`）：在满足演绎定理与双重否定消去律的古典公理化系统 $\mathcal{S}$ 中，公式 $\varphi$ 可证当且仅当将 $\sim\varphi$ 并入 $\mathcal{S}$ 后所得的扩充系统不一致：

   $$\mathcal{S} \vdash \varphi \iff \mathrm{Inconsistent}(\mathrm{adjoin}(\sim\varphi, \mathcal{S})).$$

3. **直觉主义矛盾爆炸律**（`inconsistent_of_provable_of_unprovable`）：在直觉主义推导系统 $\mathcal{S}$ 中，若同一公式 $\varphi$ 与其否定 $\sim\varphi$ 同时可证（$\mathcal{S} \vdash \varphi$ 且 $\mathcal{S} \vdash \sim\varphi$），则系统 $\mathcal{S}$ 陷入不一致（$\mathrm{Inconsistent}(\mathcal{S})$）。
4. **塔斯基模型论双条件满足律**（`models_iff`）：在任意塔斯基语义模型 $\mathcal{M}$ 中，对象语言等价式 $\varphi \leftrightarrow \psi$ 被满足当且仅当两个子公式在元语言中同真同假：$\mathcal{M} \models (\varphi \leftrightarrow \psi) \iff (\mathcal{M} \models \varphi \leftrightarrow \mathcal{M} \models \psi)$。
5. **克里普克强迫语义双条件律**（`ForcingRelation.iff`）：在直觉主义克里普克框架 $(W, R)$ 中，世界 $w$ 强迫 $\varphi \leftrightarrow \psi$ 当且仅当在一切 $R$-可达的未来世界 $v$ 上两者强迫地位一致：

   $$w \Vdash (\varphi \leftrightarrow \psi) \iff \forall v \in W,\, R(w,v) \implies (v \Vdash \varphi \leftrightarrow v \Vdash \psi).$$

6. **否定范式语法对合律**（`neg_neg`，无公理 `[]`）：对任意深度 $n$ 的一阶半公式 $\varphi \in \mathrm{Semiformula}(\mathcal{L}, \xi, n)$，连续施行两次语法否定恒还原为同一棵语法树：$\mathrm{neg}(\mathrm{neg}(\varphi)) = \varphi$。
7. **约束变元零自由度**（`freeVariables_bvar`）：对任意 de Bruijn 约束变元项 $\#x \in \mathrm{Semiterm}(\mathcal{L}, \xi, n)$，其自由变元有限集恒为空集：$(\#x).\mathrm{freeVariables} = \emptyset$。
8. **开启量词绑定与自由重写交换律**（`free_rewrite_eq`）：设 $f : \mathbb{N} \to \mathrm{SyntacticTerm}(\mathcal{L})$ 为替换映射，$\varphi \in S(1)$ 为带有一层绑定变元的语法对象，将约束提升重写作用后再通过 $\mathrm{free}$ 释放顶层绑定变元，严格等于先释放绑定变元再以保索引映射 $(\&0 :>_{\mathbb{N}} \lambda x.\, \mathrm{shift}(f(x)))$ 重写：

   $$\mathrm{free}\big((\mathrm{Rew.rewrite}(\lambda x.\, \mathrm{Rew.bShift}(f(x)))) \triangleright \varphi\big) = \mathrm{Rew.rewrite}(\&0 :>_{\mathbb{N}} \lambda x.\, \mathrm{Rew.shift}(f(x))) \triangleright \mathrm{free}(\varphi).$$

9. **唯一存在性的经典见证唯一律**（`choose_uniq`）：若谓词 $p : \alpha \to \mathrm{Prop}$ 满足唯一存在性 $h : \exists! x,\, p(x)$，则任意满足 $p(x)$ 的元素 $x$ 必恒等于由选择算子提取的规范见证：$p(x) \implies x = \mathrm{choose!}(h)$。
10. **定义扩充的严格保守性定理**（`definitional_conservativity`，无公理 `[]`）：若定义展开映射 $\mathrm{expand} : \mathrm{Extended} \to \mathrm{Base}$ 与旧语言嵌入 $\mathrm{embed} : \mathrm{Base} \to \mathrm{Extended}$ 满足截面律 $\forall s,\, \mathrm{expand}(\mathrm{embed}(s)) = s$，则任何在拉回扩充演算中可证的旧语言句子 $\mathrm{embed}(s)$，在原基础演算中已直接可证。
:::

::: proof
第 1 项结合单侧语境演算展开式与 `disj₂` 归并切割导出；第 2 项正向由公理并入与直觉主义矛盾爆炸（第 3 项）给出，反向由演绎定理导出 $\mathcal{S} \vdash \sim\varphi \to \bot$ 再应用古典双重否定消去 `of_NN!`；第 4、5 项由双条件定义展开为基础联结词与可达世界全称量化；第 6 项对半公式语法树作结构归纳；第 7 项由 `freeVariables` 在 `#_` 分支上的定义直接自反成立；第 8 项通过重写代数单子作用的外延相等性在各变元槽位逐一核验；第 9 项调用唯一存在假设的唯一性分量；第 10 项对严格推导归纳构造翻译函子并用截面律消去 $\mathrm{expand}(\mathrm{embed}(s))$。完整证明由 Lean 内核检查。
:::

值得特别指出的是第 6 项 `neg_neg` 与第 2 项 `provable_iff_inconsistent_adjoin` 之间的哲学区分：前者表明在采用德摩根对偶的否定范式表示中，$\mathrm{neg}(\mathrm{neg}(\varphi)) = \varphi$ 是纯粹的**语法树恒等式**（公理闭包为 `[]`）；但对象演算中能否从 $\sim\varphi \to \bot$ 推出 $\varphi$，则取决于推理系统是否采纳了古典双重否定消去公理。同样，第 10 项 `definitional_conservativity`（公理闭包为 `[]`）从纯构造角度保证了：像在 ZFC 中引入有序对 $(a,b) = \{\{a\},\{a,b\}\}$ 这样的显式定义扩充，绝不会在旧语言中凭空创造出原本不可证的新定理。

## 三、 原子否定刚性、概念伴随与劳维尔对角线不动点定理

从语法与演绎进一步走向逻辑哲学：为什么古典逻辑恰好以二值布尔集 $\mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$ 为真值载体？概念沿着过程演化时，未来的可预测性与当下的概念区分度如何相互制约？为什么从康托尔、罗素到哥德尔和塔斯基，“自我指涉加否定”总是表现为不可完备或不可定义？下面的定理给出了这三个问题的严格代数解答（`LEAN ✓`）。

::: {#thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal .theorem lean="D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.involutive D5/S3/ConceptDynamics/InvolutionLogic/AtomicNegationRigidity.nonempty_iff_equiv_bool D5/S3/ConceptDynamics/Adjunction/ProcessConceptAdjunction.process_concept_adjunction D5/S3/ConceptDynamics/Adjunction/ProcessConceptAdjunction.process_concept_galois_connection D5/S0/Diagonal/Lawvere/QualitativeEscape.escaped_of_fixedPointFree D5/S0/Diagonal/Lawvere/TheoryIsConsequenceFixedPoint.theory_iff_consequence_fixedPoint D5/S0/Diagonal/Lawvere/TheoryIsConsequenceFixedPoint.consequenceClosure_isLeast_fixedPoint_above" title="原子否定二值刚性、过程—概念伴随与劳维尔对角线不动点定理"}
关于否定对合结构、概念伴随与对角线逃逸，以下七项定理成立：

1. **原子否定对合律**（`AtomicNegationRigidity.involutive`，无公理 `[]`）：载体 $X$ 上的任意原子否定 $\mathrm{negation} : \mathrm{AtomicNegation}(X)$ 必为对合映射，即对一切 $x \in X$ 有 $\mathrm{neg}(\mathrm{neg}(x)) = x$。
2. **原子否定二值刚性定理**（`nonempty_iff_equiv_bool`）：在非空载体 $X$ 上，存在原子否定结构当且仅当 $X$ 与二元布尔类型 $\mathrm{Bool}$ 之间存在双射等价：

   $$\mathrm{Nonempty}(\mathrm{AtomicNegation}(X)) \iff \mathrm{Nonempty}(X \simeq \mathrm{Bool}).$$

3. **过程—概念拉回与前推伴随律**（`process_concept_adjunction`）：对任意状态演化过程 $\mathrm{process} : X \to Y$、未来读出概念 $D : \mathrm{ReadoutConcept}(Y)$ 与当前读出概念 $C : \mathrm{ReadoutConcept}(X)$，未来概念拉回后可由当前概念预测，当且仅当未来概念受控于当前概念的前推极小商包络：

   $$\mathrm{pullbackConcept}(\mathrm{process}, D) \le C \iff D \le \mathrm{pushforwardConcept}(\mathrm{process}, C).$$

4. **过程—概念 Galois 连接**（`process_concept_galois_connection`）：对任意过程 $\mathrm{process} : X \to Y$，函子对 $(\mathrm{pullbackConcept}(\mathrm{process}),\, \mathrm{pushforwardConcept}(\mathrm{process}))$ 在两端的读出概念预序间构成严格的 Galois 连接。
5. **劳维尔定性对角线逃逸定理**（`escaped_of_fixedPointFree`，无公理 `[]`）：设 $f : Y \to Y$ 为任意无不动点自映射（$\forall y \in Y,\, f(y) \neq y$）。则对任意地址类型 $A$ 与任意目录映射 $g : A \to A \to Y$，扭转对角线 $d(a) = f(g(a,a))$ 必然逃逸该目录，即 $\mathrm{IsEscaped}(f, g)$ 恒成立（$\forall a \in A,\, g(a) \neq d$）。
6. **演绎理论的推论算子不动点刻画**（`theory_iff_consequence_fixedPoint`）：给定公式类型上的推论闭包算子 $\mathrm{Cn}$，公式集合 $S$ 构成演绎理论当且仅当 $S$ 是 $\mathrm{Cn}$ 的不动点：

   $$\mathrm{IsTheory}(\mathrm{Cn}, S) \iff S \in \mathrm{Function.fixedPoints}(\mathrm{Cn}).$$

7. **推论闭包作为最小超集不动点**（`consequenceClosure_isLeast_fixedPoint_above`）：对任意公理集合 $S$，其推论闭包 $\mathrm{Cn}(S)$ 恰为包含 $S$ 的所有 $\mathrm{Cn}$-不动点（演绎理论）中的最小元：

   $$\mathrm{IsLeast}\,\{T \mid S \subseteq T \land T \in \mathrm{Function.fixedPoints}(\mathrm{Cn})\}\, (\mathrm{Cn}(S)).$$
:::

::: proof
第 1、2 项利用“每一点拥有唯一相异替代点”的唯一性：任取基点 $x_0$ 及其唯一替代点 $\mathrm{neg}(x_0)$，任何第三点若异于 $x_0$ 则必等于 $\mathrm{neg}(x_0)$，由此构造与 $\mathrm{Bool}$ 的显式双射；第 3、4 项通过积空间商集构造前推概念的普遍泛性质并验证伴随等价；第 5 项若存在某行 $a$ 使 $g(a) = d$，则在自坐标 $a$ 处求值即得 $g(a,a) = d(a) = f(g(a,a))$，与 $\forall y,\, f(y) \neq y$ 直接矛盾；第 6、7 项由推论闭包算子的扩张性、单调性与幂等性直接导出。完整证明由 Lean 内核检查。
:::

上述第 2 项揭示了一个深刻的逻辑哲学事实：亚里士多德与古典逻辑之所以表现为二值结构，其精确的代数前提是“每个真值都有且仅有一个与之相异的对立真值”；一旦像海廷三值链 $0 < a < 1$ 或克里普克多世界框架那样允许多个非真状态，唯一相异替代前提即告破裂。而第 5 项 `escaped_of_fixedPointFree`（完全无公理 `[]`）则表明：对角线悖论并不需要完整的否定对合，**只要输出空间上存在一个无不动点扭转算子 $f$，任何用 $A$ 编码 $A \to Y$ 的目录都必定漏掉对角线对象**。

::: {.viz src="diagonal-escape" preset="census" height="500"}
**全部 16 张 $2 \times 2$ 目录，一张也列不出自己的 $d$。** 扭转取否定 $f = \neg$，逐张检查：品红框标出没有列出 $d$ 的目录，计数从头到尾是 $0$，与目录长什么样无关。这是 [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal] 第 5 项在最小有限情形里的样子。
:::

## 四、 具体算例：二世界克里普克排中律反例与 $2 \times 2$ 劳维尔对角线表

为了直观展现上述定理的边界，我们在最小有限载体上进行两组手工验算（`手工推导`）。

::: {#ex-wphil-ch01-kripke-excluded-middle-and-diagonal-table .example title="二世界克里普克框架拒斥排中律与二元目录的对角线逃逸"}
**算例一：二世界克里普克模型对排中律 $p \curlyvee \sim p$ 的反驳。**
取两世界集合 $W = \{w, v\}$，配备自反偏序可达关系 $R$：$R(w,w), R(w,v), R(v,v)$（其中 $w$ 代表当前尚不完备的知识状态，$v$ 代表未来获得新证据后的扩展状态）。设原子命题 $p$ 仅在 $v$ 处被证实：$w \not\Vdash p$ 且 $v \Vdash p$（满足单调性）。我们来核验 $w$ 处是否强迫排中律 $p \curlyvee \sim p$：

1. 按定义，$w \Vdash (p \curlyvee \sim p) \iff (w \Vdash p) \lor (w \Vdash \sim p)$。已知 $w \not\Vdash p$。
2. 考察否定分支：由克里普克否定条款，$w \Vdash \sim p \iff \forall u \in W,\, (R(w,u) \implies u \not\Vdash p)$。但 $R(w,v)$ 成立且 $v \Vdash p$，故 $w \not\Vdash \sim p$。
3. 因此 $w \not\Vdash (p \curlyvee \sim p)$。然而在未来世界 $v$ 的所有可达世界（仅 $v$ 自身）中 $p$ 皆成立，故 $w \Vdash \sim\sim p$ 依然成立。这具体展示了为何直觉主义逻辑承认 $p \to \sim\sim p$ 却拒斥 $\sim\sim p \to p$ 与 $p \curlyvee \sim p$。

**算例二：$2 \times 2$ 布尔目录上的劳维尔对角线逃逸。**
取二元地址集 $A = \{a_0, a_1\}$，二元输出集 $Y = \{\mathrm{F}, \mathrm{T}\}$，无不动点扭转映射取布尔翻转 $f(\mathrm{F}) = \mathrm{T},\, f(\mathrm{T}) = \mathrm{F}$。任意给定一个 $2 \times 2$ 目录矩阵 $g : A \to A \to Y$，例如：

| 目录行 $g(a_i, a_j)$ | 列 $a_0$ | 列 $a_1$ | 对角元 $g(a_i, a_i)$ | 扭转对角线 $d(a_i) = f(g(a_i, a_i))$ |
| :--- | :---: | :---: | :---: | :---: |
| **行 $a_0$** | $\mathrm{T}$ | $\mathrm{F}$ | $g(a_0, a_0) = \mathrm{T}$ | $d(a_0) = f(\mathrm{T}) = \mathrm{F}$ |
| **行 $a_1$** | $\mathrm{T}$ | $\mathrm{T}$ | $g(a_1, a_1) = \mathrm{T}$ | $d(a_1) = f(\mathrm{T}) = \mathrm{F}$ |

所得对角线函数为 $d = (\mathrm{F}, \mathrm{F})$：它在坐标 $a_0$ 处与第 $a_0$ 行 $(\mathrm{T}, \mathrm{F})$ 相异（$\mathrm{F} \neq \mathrm{T}$），在坐标 $a_1$ 处与第 $a_1$ 行 $(\mathrm{T}, \mathrm{T})$ 相异（$\mathrm{F} \neq \mathrm{T}$），故 $d$ 严格不在目录 $\{g(a_0), g(a_1)\}$ 之中。
:::

::: {.viz src="diagonal-escape" preset="table2" height="500"}
**算例二的目录，逐行读出。** 琥珀色的格是正在读的对角格，它的值经 $f = \neg$ 落进底部品红的 $d$；每读完一行，那一行的对角格上出现品红三角，标出 $d$ 与它不同的位置。两行读完，$d = (\mathrm{F}, \mathrm{F})$ 与两行都不同；右侧四种可能的行里目录只列出两种，$d$ 在没列出的两种之中。
:::

## 五、 哲学史与逻辑文献坐标评注

::: {#rem-wphil-ch01-frege-tarski-lawvere-literature .remark title="康托尔、罗素、哥德尔与塔斯基在劳维尔对角线下的统一及形式化边界"}
将定理 `escaped_of_fixedPointFree`（$g : A \to A \to Y$，$f : Y \to Y$）中的参数实例化为四组经典哲学对象，即可看清四大基础定理的同构性与边界（`文献结果` / `OPEN`）：

| 历史定理 | 地址/对象域 $A$ | 真值/输出域 $Y$ | 目录求值 $g(a, b)$ | 无不动点扭转 $f : Y \to Y$ | 哲学与基础结论 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **康托尔定理** (1891) | 集合 $X$ | 二元集 $\{\mathrm{F}, \mathrm{T}\}$ | 候选满射 $g(x)(y)$ | 布尔否定 $\neg$ | 幂集 $\mathcal{P}(X)$ 的基数严格大于 $X$ |
| **罗素悖论** (1901) | 朴素集合论宇宙 $V$ | 二元集 $\{\mathrm{F}, \mathrm{T}\}$ | 属于关系 $b \in a$ | 布尔否定 $\neg$ | 无限制概括公理不一致，迫使转向类型论或 ZFC 分离公理 |
| **哥德尔第一不完全性** (1931) | 一阶算术单变元公式编码 | 句子模理论等价类 | 对角代入 $\varphi(\ulcorner \psi \urcorner)$ | 加上不可证谓词 $\neg \mathrm{Prov}_T(\cdot)$ | 一致且含充分算术的递归公理化理论 $T$ 必存在不可判定句 |
| **塔斯基不可定义性** (1933) | 算术公式哥德尔数 | 算术真值 $\{\mathrm{F}, \mathrm{T}\}$ | 公式在编码上的真值 | 布尔否定 $\neg$ | 算术标准模型的真命题集无法在该语言内部由公式定义 |

**形式化边界提示**：本章冻结的 `escaped_of_fixedPointFree` 严格证明了任意类型上的集合论/函数目录逃逸核心引理，而 `theory_iff_consequence_fixedPoint` 刻画了抽象推论闭包算子 $\mathrm{Cn}$ 的不动点；若要在对象算术语言内部完整导出哥德尔不完全性或塔斯基不可定义性，还需额外叠加哥德尔配数（arithmetization）与对象语言对角线引理。区分这一抽象代数骨架与具体算术编码，正是类型论证明内核赋予逻辑哲学的精确标尺。
:::

## 六、 本章分节深化路线图

围绕上述词项切分对偶与对角线不动点逃逸两条主线，本章在以下两个专题分节中展开更为深入的构造性证明与有限模型验算：

1. **[1.1 布尔对合、德摩根对偶与三段论切分判据](ch01-s01-boolean-duality-and-syllogistic-cuts.md)**：深入考察亚里士多德《解释篇》与《前分析篇》向布尔—德摩根代数逻辑的演进。定理 [@thm-wp-ch01-s01-atomic-negation-and-orbit-transversal] 证明了原子否定下的单点集余集定律、谓词逐点翻转与对合轨道横截集（`OrbitTransversal`）的充要等价性、双翻转可观测量的逐点异或不变性以及对合横截集正像余集对偶律；定理 [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts] 则确立了一阶半公式的德摩根代数实例、论域从 $U$ 扩张至 $V$ 时的相对否定分解方程 $V \setminus P = (U \setminus P) \cup (V \setminus U)$、有效读出提炼与布尔问题代数包含（$\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$）的 Stone 式对偶判据，以及驱动三段论第一格中词消去的读出提炼传递律。
2. **[1.2 康托尔对角线、罗素悖论与拉维尔不动点逃逸](ch01-s02-cantor-diagonal-and-lawvere-fixed-points.md)**：系统展开拉维尔对角线二象性的正反两翼与自反类型壁垒。定理 [@thm-wp-ch01-s02-lawvere-landing-and-cantor-stream-escape] 证明了目录行捕获扭转对角线时的拉维尔正向着陆不动点方程 $f(g(a_0, a_0)) = g(a_0, a_0)$、有不动点扭转下的目录捕获存在性见证，以及康托尔反历史布尔流对任意无穷布尔流目录与全可计算二元枚举器的严格超越；定理 [@thm-wp-ch01-s02-semantic-undefinability-and-reflexive-barrier] 则证明了满射解码目录上的相对语义对角线不可分解定理、塔斯基式布尔语义对角线 $\neg \delta(L(\delta))$ 相对于任意潜在坐标读出 $L$ 的不可回答性，以及一阶状态忠实性（$\mathrm{id}_{\mathrm{Bool}}$ 单射）与自反自描述闭包（内部二元求值器满射）之间的严格分离。

上面两张图取自同一个完整实验室。实验室里还有康托尔流、求值器、潜在坐标与对合翻转的实验卡；可以改写目录的任何一格、换成恒等扭转，或在普查里逐张查看 $3 \times 3$ 的全部 512 张目录。

::: {.viz src="diagonal-escape" height="620"}
**对角线逃逸实验室。** 三个场景：一张目录的逐行读出、全部小目录的普查、对合翻转下的轨道横截集；九张实验卡分别对应本章与 1.1、1.2 节的算例。
:::
