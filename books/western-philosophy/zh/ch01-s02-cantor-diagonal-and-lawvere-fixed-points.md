# 1.2 康托尔对角线、罗素悖论与拉维尔不动点逃逸

1891 年，康托尔（Georg Cantor）在《论集合论的一个基本问题》（*Über eine elementare Frage der Mannigfaltigkeitslehre*）中提出对角线论证，证明了任何集合 $A$ 到其幂集 $\mathcal{P}(A)$（等价于特征函数空间 $A \to \mathrm{Bool}$）都不存在满射。十年后的 1901 年，罗素（Bertrand Russell）将完全相同的对角线构造施用于弗雷格《算术基本规律》的无限制概括原则（Axiom V），构造出罗素类 $R = \{x \mid x \notin x\}$，引发了第三次数学基础危机。到了 1930 年代，哥德尔（Kurt Gödel, 1931）将属于关系替换为“一阶算术公式对其自身哥德尔编码的可证性”，证明了第一不完全性定理；塔斯基（Alfred Tarski, 1933）则在《形式化语言中的真概念》中将可证性进一步替换为语义真值，证明了足够丰富的对象语言无法在内部定义自身的真谓词。

为什么这四座横跨集合论、证明论与语义学的里程碑会呈现出惊人的同构性？1969 年，拉维尔（F. William Lawvere）在《笛卡尔闭范畴中的对角线论证与不动点定理》（*Diagonal Arguments and Cartesian Closed Categories*）中指出：上述所有定理都是同一个正反二象性原理的推论——

- **正向不动点着陆（Diagonal Landing）**：若二元目录 $g : A \to A \to Y$ 对某种扭转自映射 $f : Y \to Y$ 的扭转对角线 $d(a) = f(g(a,a))$ 能够被某一行 $a_0 \in A$ 捕获（即 $g(a_0) = d$），则对角交叉值 $y_0 = g(a_0, a_0)$ **必定是 $f$ 的一个不动点**（$f(y_0) = y_0$）。
- **反向无不动点逃逸（Qualitative Escape）**：反之，只要输出空间上的扭转算子 $f : Y \to Y$ **没有任何不动点**（如布尔否定 $\neg : \mathrm{Bool} \to \mathrm{Bool}$），扭转对角线 $d$ 就必然逃逸一切以 $A$ 为索引的目录 $g$。

本节在第一章主定理 [@thm-wphil-ch01-involution-adjunction-and-lawvere-diagonal]（第 (5) 款）的基础上，进一步形式化拉维尔正反二象性的另外两翼：当对角线着陆或 $f$ 具有不动点时如何构造被捕获的目录，康托尔无穷布尔序列流如何突破任意历史与可计算枚举器，罗素悖论为何只能借助否定、程序层面的罗杰斯不动点与赖斯不可判定性如何对应着陆与逃逸，以及塔斯基语义对角线如何阻断任何潜在坐标读出与类型内部的自反描述闭包。

## 一、 对角线着陆、布尔流历史与相对语义对角线的形式定义

我们先定义对角线着陆见证、无穷布尔流目录、相对于潜在坐标读出的语义对角线，以及状态忠实性与自描述闭包的区分。

::: {.definition #def-wp-ch01-s02-diagonal-landing-and-reflexive-closure title="拉维尔对角线着陆、布尔流目录、相对语义对角线与自描述闭包"}
设 $A$ 为地址（或编码）类型，$X$ 为概念状态载体，$C$ 为潜在坐标类型，$Y$ 为输出（或真值）类型：

1. **扭转对角线与目录着陆见证**：给定扭转映射 $f : Y \to Y$ 与二元目录 $g : A \to A \to Y$，其**扭转对角线**定义为 $d_{f,g}(a) := f(g(a,a))$。若存在某个地址 $a_0 \in A$ 使得第 $a_0$ 行恰好等于该扭转对角线（即 $g(a_0) = d_{f,g}$），则称 $a_0$ 为扭转对角线在目录 $g$ 中的**着陆地址**（landing witness），而交叉项 $g(a_0, a_0) \in Y$ 称为其**对角自求值点**。
2. **自然数索引布尔流目录与反历史对角流**：以自然数 $\mathbb{N}$ 为历史编号与时间步的二元布尔映射 $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ 称为**布尔流历史目录**（其中每一行 $P(h) : \mathbb{N} \to \mathrm{Bool}$ 是一条无穷布尔序列）。其**反历史对角流**定义为：

   $$\mathrm{diagStream}(P)(h) := \neg P(h, h) \quad (h \in \mathbb{N}).$$

3. **相对语义对角线与潜在坐标解码器**：给定状态载体 $X$ 上的**潜在坐标读出**（latent readout）$L : X \to C$、编码映射 $\alpha : X \to A$、地址索引的**解码器目录** $D : A \to (C \to Y)$ 以及输出扭转 $f : Y \to Y$，定义状态空间 $X$ 上的**相对语义对角线目标**为：

   $$\mathrm{semDiag}_{f, D, \alpha, L}(x) := f\big(D(\alpha(x))(L(x))\big).$$

   特别地，当状态空间本身取全体布尔解码器类型 $X = (C \to \mathrm{Bool})$ 且潜在坐标指派为 $L : (C \to \mathrm{Bool}) \to C$ 时，**布尔语义对角线问题**定义为 $\mathrm{boolSemDiag}(L)(\delta) := \neg \delta(L(\delta))$。
4. **状态忠实性与自反自描述闭包**：若概念读出 $q : X \to C$ 为单射（$\mathrm{Function.Injective}(q)$），即不同状态必有不同读出，则称 $q$ 具备**状态忠实性**（state faithfulness）。若载体 $X$ 上存在内部二元求值器 $E : X \to (X \to X)$ 满射覆盖 $X$ 上的全体自映射（$\mathrm{Function.Surjective}(E)$），则称 $X$ 具备**自反自描述闭包**（self-description closure）。
:::

## 二、 拉维尔对角线着陆定理、有不动点捕获与康托尔布尔流逃逸

为什么布尔否定 $\neg$ 会引发悖论，而恒等映射或单调闭包算子却会生成良定义的不动点？下面的第一组定理将着陆不动点方程、有不动点时的目录捕获见证以及康托尔在无穷布尔流与可计算流上的严格超越性结合在一起。

::: {.theorem #thm-wp-ch01-s02-lawvere-landing-and-cantor-stream-escape title="拉维尔对角线着陆不动点、有不动点捕获见证与康托尔布尔流逃逸定理" lean="D5/S0/Diagonal/EscapeCount.diagonal_landing_fixed D5/S0/Diagonal/Lawvere/QualitativeEscape.exists_captured_listing_of_fixedPoint D5/S0/Computability/Diagonalization/BooleanStreamDiagonal.boolean_stream_diagonal_exceeds_every_history"}
在一般类型目录与布尔流空间上，以下三条对角线基本定律成立：

1. **拉维尔对角线着陆不动点定律**（`diagonal_landing_fixed`）：对任意地址类型 $A$、输出类型 $Y$、目录 $g : A \to A \to Y$、扭转映射 $f : Y \to Y$ 及候选地址 $a_0 \in A$，只要第 $a_0$ 行捕获了扭转对角线（$g(a_0) = d_{f,g}$），则其对角自求值点 $g(a_0, a_0)$ 必定是 $f$ 的不动点：

   $$g(a_0) = (\lambda a.\, f(g(a,a))) \implies f\big(g(a_0, a_0)\big) = g(a_0, a_0).$$

2. **有不动点扭转下的目录捕获存在性定理**（`exists_captured_listing_of_fixedPoint`）：无不动点条件对于普遍对角线逃逸是不可省去的——在布尔载体 $\mathrm{Bool}$ 上，存在具有不动点的扭转映射 $f : \mathrm{Bool} \to \mathrm{Bool}$ 以及单点类型 $\mathrm{Unit}$ 索引的目录 $g : \mathrm{Unit} \to \mathrm{Unit} \to \mathrm{Bool}$，使得其扭转对角线**不逃逸**该目录（$\neg \mathrm{IsEscaped}(f, g)$，即被目录某行精确捕获）。
3. **康托尔布尔流对角线超越一切历史与可计算枚举器定理**（`boolean_stream_diagonal_exceeds_every_history`）：
   - 对任意布尔流历史目录 $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ 与任意行号 $h \in \mathbb{N}$，反历史对角流 $\mathrm{diagStream}(P)$ 在第 $h$ 个时间步上的取值与第 $h$ 行严格相反，因而整条流异于第 $h$ 行，且目录 $P$ 到流空间 $\mathbb{N} \to \mathrm{Bool}$ 绝非满射：

     $$\forall h \in \mathbb{N},\quad \mathrm{diagStream}(P)(h) \neq P(h, h) \;\land\; \mathrm{diagStream}(P) \neq P(h) \;\land\; \neg \mathrm{Function.Surjective}(P);$$

   - 在可计算性层面，不存在任何全可计算二元求值程序 $E : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$，能够以行的方式枚举出全体可计算布尔流 $\{s : \mathbb{N} \to \mathrm{Bool} \mid \mathrm{Computable}(s)\}$。
:::

::: {.proof}
第 1 项对函数相等假设 $h : g(a_0) = (\lambda a.\, f(g(a,a)))$ 在参数 $a_0$ 处应用 `congrFun h a₀`，立即得到 $g(a_0, a_0) = f(g(a_0, a_0))$，取对称即证。第 2 项显式取恒等扭转 $f = \mathrm{id}_{\mathrm{Bool}}$（其两个元素均为不动点）与常值真目录 $g(\_,\_) = \mathrm{true}$：在唯一地址 $() \in \mathrm{Unit}$ 处，第 $()$ 行与扭转对角线同为常值 $\mathrm{true}$，故 $g(()) = d_{f,g}$，从而 $\neg \mathrm{IsEscaped}(f, g)$。第 3 项对任意 $h \in \mathbb{N}$ 利用布尔翻转无不动点性质 $\neg b \neq b$ 得 $\mathrm{diagStream}(P)(h) = \neg P(h,h) \neq P(h,h)$；若 $\mathrm{diagStream}(P) = P(h)$，则在坐标 $h$ 处求值即陷入矛盾，故 $P$ 非满射；最后，若某全可计算二元映射 $E$ 能覆盖一切可计算一元布尔流，则由于复合对角流 $n \mapsto \neg E(n,n)$ 本身也是全可计算布尔流，它必须等于某一行 $E(h)$，再次与前一款矛盾。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch01-s02-lawvere-landing-and-cantor-stream-escape]（第 (1)–(2) 款）揭示了哥德尔与塔斯基之间的精妙分野。`diagonal_landing_fixed` 本身并不制造着陆，它说的是：**一旦**扭转对角线在某一行着陆，交叉值就必定是 $f$ 的不动点。哥德尔对角线引理的作用，正是在算术编码中保证这种着陆，从而为“不可证”这一扭转造出自指不动点句（文献结果，未在本书形式化）；而当 $f$ 是严格无不动点的真值取反算子 $\neg$ 时，着陆根本不可能，结论便转化为塔斯基的不可定义性或康托尔的不可枚举性（第 (3) 款）。

上面这句“唯有否定才逃逸”可以精确化。在集合论层面，康托尔与罗素的论证只用到一个同层语义关系与谓词的否定；在真值层面，能对一切目录的一切对角值都作出翻转的布尔算子，恰好只有布尔否定本身。

::: {.theorem #thm-wp-ch01-s02-cantor-russell-and-boolean-negation-uniqueness title="同层谓词不可枚举与布尔否定作为唯一普遍对角翻转定理" lean="D5/S0/Computability/SyntaxSemanticsBoundary.same_layer_predicates_not_enumerable D5/S0/Computability/Diagonalization/BooleanSwapLoad.boolean_swap_carries_diagonal_escape"}
以下两项成立：

1. **同层谓词不可枚举**（`same_layer_predicates_not_enumerable`）：对任意类型 $\mathrm{Code}$ 与任意同层语义 $\mathrm{semantics} : \mathrm{Code} \to \mathrm{Code} \to \mathrm{Prop}$，并非每个谓词都是某个编码的语义：

   $$\neg\big(\forall P : \mathrm{Code} \to \mathrm{Prop},\ \exists c \in \mathrm{Code},\ \mathrm{semantics}(c) = P\big).$$

2. **布尔否定是唯一的普遍对角翻转**（`boolean_swap_carries_diagonal_escape`）：对任意布尔算子 $\sigma : \mathrm{Bool} \to \mathrm{Bool}$，下面两条等价：
   - 对一切类型 $H$、一切布尔目录 $V : H \to H \to \mathrm{Bool}$ 与一切 $h \in H$，都有 $\sigma(V(h,h)) \neq V(h,h)$；
   - 对一切 $b \in \mathrm{Bool}$，都有 $\sigma(b) = \neg b$。

   此外，恒等算子不满足前一条。
:::

::: {.proof}
第 1 项是康托尔的对角论证：若每个谓词都有编码，取 $P(c) := \neg\,\mathrm{semantics}(c)(c)$，设其编码为 $c_0$，则 $\mathrm{semantics}(c_0)(c_0) \leftrightarrow \neg\,\mathrm{semantics}(c_0)(c_0)$，矛盾。第 2 项的正向取常值目录 $V(\_,\_) = b$：$\sigma$ 必须改变 $b$，而布尔值只有两个，故 $\sigma(b) = \neg b$；反向由 $\neg b \neq b$ 直接得到；恒等算子在常值目录 $V(\_,\_) = \mathrm{false}$ 上不改变对角值。完整证明由 Lean 内核检查。
:::

取 $\mathrm{Code}$ 为朴素集合论的宇宙、$\mathrm{semantics}(a)(b) := (b \in a)$，第 1 项就是罗素悖论的形式内核：无限制概括原则要求每个谓词 $P$ 都有外延 $\{x \mid P(x)\}$，即要求 $\mathrm{semantics}$ 覆盖全部谓词，而第 1 项说这不可能。第 2 项解释了悖论为什么总是借助否定：在二值真值上，除否定之外的三个布尔算子（恒等、常真、常假）都至少有一个不动点，因而都可能像第 (2) 款 `exists_captured_listing_of_fixedPoint` 那样被某个目录捕获。

反方向的“正面着陆”也有可计算性版本。在部分递归程序的层面，对应哥德尔对角线引理的是克莱尼—罗杰斯不动点定理：任何可计算的程序变换都至少保持一个程序的行为。与之配对的是赖斯定理，它把着陆反过来变成逃逸。

::: {.theorem #thm-wp-ch01-s02-rogers-fixed-point-and-rice-undecidability title="罗杰斯程序不动点定理与赖斯行为性质不可判定定理" lean="D5/S0/Computability/CodeFixedPoint.code_fixed_point D5/S0/Computability/ClosureUndecidable.closure_reading_unreachable"}
设 $\mathrm{Code}$ 为部分递归函数的程序编码类型，$\mathrm{eval}$ 把每个程序映为它计算的部分函数 $\mathbb{N} \rightharpoonup \mathbb{N}$。以下两项成立：

1. **罗杰斯不动点定理**（`code_fixed_point`）：对任意可计算的程序变换 $F : \mathrm{Code} \to \mathrm{Code}$，存在程序 $e$ 使 $\mathrm{eval}(e) = \mathrm{eval}(F(e))$。
2. **赖斯定理**（`closure_reading_unreachable`）：设程序集合 $\mathrm{Closed} \subseteq \mathrm{Code}$ 只依赖程序的行为，即 $\mathrm{eval}(c_1) = \mathrm{eval}(c_2)$ 蕴含 $c_1 \in \mathrm{Closed} \leftrightarrow c_2 \in \mathrm{Closed}$；又设它非平凡，即存在 $c_{\mathrm{in}} \in \mathrm{Closed}$ 与 $c_{\mathrm{out}} \notin \mathrm{Closed}$。则谓词 $c \mapsto (c \in \mathrm{Closed})$ 不是可计算判定谓词。
:::

::: {.proof}
第 1 项是 Mathlib 中罗杰斯不动点定理的直接改写，其证明本身就是一次对角线构造：借助 s-m-n 定理写出“先在自身编码上运行、再交给 $F$ 变换”的程序，再把它施用于自身的编码，所得程序便着陆为 $F$ 的行为不动点。第 2 项应用 Mathlib 中的赖斯定理：若某个可计算读数判定了 $\mathrm{Closed}$，就能写出一个在自身编码上查询该读数、再执行相反行为的程序，不动点使它的行为同时属于又不属于 $\mathrm{Closed}$，矛盾。完整证明由 Lean 内核检查。
:::

两项合起来补全了本节的正反二象性。第 1 项是可计算层面的着陆：程序变换无法在行为层面“处处无不动点”，所以对角程序总能着陆。第 2 项把着陆变成逃逸：一旦有可计算的判定读数，就能造出“读取对自己的判决、再反着做”的程序，这一扭转没有不动点，于是任何非平凡的行为性质（例如“对每个输入都停机”）都逃逸一切可计算判定。对心智哲学而言，被严格证明的只是这一条：以程序为载体的系统无法用可计算的方式判定程序的非平凡行为性质。由此能否推出“心灵不是机器”，属于定理之外的哲学争论。

## 三、 塔斯基相对语义不可定义性与自描述闭包的类型壁垒

在分析哲学与心智哲学中，人们常产生一种直觉误区：只要一个表征系统能够**无损且忠实地编码每一个底层状态**（即状态读出 $q : X \to C$ 是单射），该系统似乎就能在同一表征层级内部完备地描述自身之上的一切函数与语义评价。下面的第二组定理严格驳斥了这一混淆，给出了塔斯基式语义逃逸与类型扩展壁垒的精确判据。

::: {.theorem #thm-wp-ch01-s02-semantic-undefinability-and-reflexive-barrier title="相对语义对角线逃逸、布尔解码不可回答性与自描述闭包类型壁垒定理" lean="D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.relative_semantic_diagonal_target_inadequate_of_surjective D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.boolean_semantic_diagonal_not_answerable D5/S3/ConceptDynamics/Representation/DiagonalEscapeNeedsTypeExtension.state_faithfulness_not_self_description_closure"}
关于潜在坐标读出、语义解码器目录与自反表征边界，以下三项定理成立：

1. **满射解码目录上的相对语义对角线不可分解定理**（`relative_semantic_diagonal_target_inadequate_of_surjective`）：设 $L : X \to C$ 为潜在坐标读出，$\alpha : X \to A$ 为具有右逆截面 $\sigma : A \to X$（$\forall a,\, \alpha(\sigma(a)) = a$）的编码映射，$D : A \to (C \to Y)$ 为满射覆盖一切坐标解码器 $C \to Y$ 的目录，且输出扭转 $f : Y \to Y$ 无不动点。则相对语义对角线目标 $\mathrm{semDiag}_{f,D,\alpha,L} : X \to Y$ **不可能**经由潜在坐标读出 $L$ 因子分解：

   $$\neg \mathrm{Refines}\big(\mathrm{semDiag}_{f,D,\alpha,L},\, L\big).$$

2. **塔斯基式布尔语义对角线不可回答性定理**（`boolean_semantic_diagonal_not_answerable`）：对任意坐标类型 $C$ 以及解码器空间 $(C \to \mathrm{Bool})$ 上的任意潜在坐标指派 $L : (C \to \mathrm{Bool}) \to C$，将每个解码器在其自身潜在坐标上的求值取反所得的布尔语义对角线问题 $\mathrm{boolSemDiag}(L)(\delta) := \neg \delta(L(\delta))$，严格不属于 $L$ 所能回答的布尔问题代数：

   $$\big\{\delta : C \to \mathrm{Bool} \;\big|\; \neg \delta(L(\delta)) = \mathrm{true}\big\} \notin \mathcal{Q}_{\mathrm{Bool}}(L).$$

3. **状态忠实性与自反自描述闭包的严格分离定理**（`state_faithfulness_not_self_description_closure`）：在二元布尔载体 $\mathrm{Bool}$ 上，恒等读出 $\mathrm{id}_{\mathrm{Bool}} : \mathrm{Bool} \to \mathrm{Bool}$ 是严格单射（状态完全忠实），但**不存在任何二元内部求值器** $E : \mathrm{Bool} \to (\mathrm{Bool} \to \mathrm{Bool})$ 能够满射覆盖 $\mathrm{Bool}$ 上的全部四个自映射：

   $$\mathrm{Function.Injective}(\mathrm{id}_{\mathrm{Bool}}) \;\land\; \forall E : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Bool},\; \neg \mathrm{Function.Surjective}(E).$$

:::

::: {.proof}
第 1 项采用反证法：若存在某个候选坐标解码器 $h : C \to Y$ 使得 $\mathrm{semDiag}_{f,D,\alpha,L} = h \circ L$，由于目录 $D : A \to (C \to Y)$ 是满射，必存在某个地址 $a_0 \in A$ 使得 $D(a_0) = h$。现取截面状态 $x_0 := \sigma(a_0) \in X$，利用 $\alpha(x_0) = \alpha(\sigma(a_0)) = a_0$ 在 $x_0$ 处计算对角目标，一方面按定义有 $\mathrm{semDiag}_{f,D,\alpha,L}(x_0) = f(D(\alpha(x_0))(L(x_0))) = f(D(a_0)(L(x_0))) = f(h(L(x_0)))$；另一方面按分解假设有 $\mathrm{semDiag}_{f,D,\alpha,L}(x_0) = h(L(x_0))$，故 $f(h(L(x_0))) = h(L(x_0))$，与 $f$ 无不动点矛盾。第 2 项将第 1 项实例化于 $X = A = (C \to \mathrm{Bool})$、$Y = \mathrm{Bool}$、恒等目录 $D = \mathrm{id}$、恒等编码 $\alpha = \sigma = \mathrm{id}$ 与布尔否定 $f = \mathrm{Bool.not}$，再结合 [@thm-wp-ch01-s01-demorgan-relative-negation-and-syllogistic-cuts]（第 (3) 款）的问题包含准则立得不可回答性。第 3 项首分支由恒等映射单射性自明；次分支对任意 $E : \mathrm{Bool} \to \mathrm{Bool} \to \mathrm{Bool}$ 构造扭转对角自映射 $d(b) := \neg E(b,b)$，若 $E(b_0) = d$ 则在 $b_0$ 处求值给出 $E(b_0, b_0) = \neg E(b_0, b_0)$，矛盾。完整证明由 Lean 4 内核检验。
:::

定理 [@thm-wp-ch01-s02-semantic-undefinability-and-reflexive-barrier]（第 (2)–(3) 款）把塔斯基不可定义性定理剥离到了最纯粹的组合骨骼：哪怕状态载体只有两个布尔值 $\mathrm{Bool} = \{\mathrm{F}, \mathrm{T}\}$、哪怕观察读出 $\mathrm{id}_{\mathrm{Bool}}$ 已经做到了百分之百无损的状态区分，状态空间 $X$ 的基数（$|X| = 2$）依然严格小于其自映射空间 $X \to X$ 的基数（$|X \to X| = 2^2 = 4$）。因此，任何企图在不抬升类型阶数的前提下、用底层坐标 $C$ 给所有高层语义解码器 $C \to \mathrm{Bool}$ 指派“内部代理坐标” $L(\delta) \in C$ 的尝试，都必然在自否定对角问题 $\neg \delta(L(\delta))$ 上崩塌。

## 四、 具体算例：四元布尔自映射表与塔斯基潜在坐标逃逸验算

我们以 $C = \mathrm{Bool} = \{\mathrm{F}, \mathrm{T}\}$ 上的四个布尔解码器（自映射）为具体对象，逐步手工推演 `state_faithfulness_not_self_description_closure` 与 `boolean_semantic_diagonal_not_answerable`。

::: {.example #ex-wp-ch01-s02-four-boolean-endomaps-and-tarski-decoder-escape title="四元布尔解码器空间上的潜在坐标碰撞与语义对角线逃逸"}
在二元坐标域 $C = \{\mathrm{F}, \mathrm{T}\}$ 上，解码器空间 $X = (C \to \mathrm{Bool})$ 恰由以下 $2^2 = 4$ 个布尔函数组成：

- $\delta_0$（常假函数）：$\delta_0(\mathrm{F}) = \mathrm{F},\; \delta_0(\mathrm{T}) = \mathrm{F}$；
- $\delta_1$（恒等函数）：$\delta_1(\mathrm{F}) = \mathrm{F},\; \delta_1(\mathrm{T}) = \mathrm{T}$；
- $\delta_2$（取反函数）：$\delta_2(\mathrm{F}) = \mathrm{T},\; \delta_2(\mathrm{T}) = \mathrm{F}$；
- $\delta_3$（常真函数）：$\delta_3(\mathrm{F}) = \mathrm{T},\; \delta_3(\mathrm{T}) = \mathrm{T}$。

**算例一：状态忠实读出无法实现自描述闭包（对应 `state_faithfulness_not_self_description_closure`）。**
在 $\mathrm{Bool}$ 上，恒等读出 $\mathrm{id}_{\mathrm{Bool}}(\mathrm{F}) = \mathrm{F},\, \mathrm{id}_{\mathrm{Bool}}(\mathrm{T}) = \mathrm{T}$ 是双射（完全状态忠实）。现在任取一个用 $\mathrm{Bool}$ 编码自映射的二元求值器 $E : \mathrm{Bool} \to (\mathrm{Bool} \to \mathrm{Bool})$，例如令 $E(\mathrm{F}) = \delta_1$（恒等）、$E(\mathrm{T}) = \delta_3$（常真）。我们来计算其反自求值对角函数 $d(b) := \neg E(b)(b)$：

1. 在 $b = \mathrm{F}$ 处：$E(\mathrm{F})(\mathrm{F}) = \delta_1(\mathrm{F}) = \mathrm{F}$，故 $d(\mathrm{F}) = \neg \mathrm{F} = \mathrm{T}$；
2. 在 $b = \mathrm{T}$ 处：$E(\mathrm{T})(\mathrm{T}) = \delta_3(\mathrm{T}) = \mathrm{T}$，故 $d(\mathrm{T}) = \neg \mathrm{T} = \mathrm{F}$。

可见 $d = \delta_2$（取反函数），恰不在 $E$ 的枚举值域 $\{E(\mathrm{F}), E(\mathrm{T})\} = \{\delta_1, \delta_3\}$ 中。无论怎样选取 $E(\mathrm{F})$ 与 $E(\mathrm{T})$，至多只能覆盖 $4$ 个自映射中的 $2$ 个，扭转对角线 $d$ 永远落在被遗漏的补集内。

**算例二：康托尔布尔流历史表的前三步反历史对角流验算（对应 `boolean_stream_diagonal_exceeds_every_history`）。**
考虑布尔流目录 $P : \mathbb{N} \to \mathbb{N} \to \mathrm{Bool}$ 在前三个历史编号 $h \in \{0, 1, 2\}$ 与前三个时间步 $t \in \{0, 1, 2\}$ 上的 $3 \times 3$ 截断窗口：

| 历史行 $P(h, t)$ | 时间步 $t = 0$ | 时间步 $t = 1$ | 时间步 $t = 2$ | 对角元 $P(h, h)$ | 反历史对角流 $\mathrm{diagStream}(P)(h) = \neg P(h, h)$ |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **历史 $h = 0$** | $\mathrm{T}$ | $\mathrm{F}$ | $\mathrm{T}$ | $P(0,0) = \mathrm{T}$ | $\neg \mathrm{T} = \mathrm{F}$ |
| **历史 $h = 1$** | $\mathrm{F}$ | $\mathrm{F}$ | $\mathrm{T}$ | $P(1,1) = \mathrm{F}$ | $\neg \mathrm{F} = \mathrm{T}$ |
| **历史 $h = 2$** | $\mathrm{T}$ | $\mathrm{T}$ | $\mathrm{T}$ | $P(2,2) = \mathrm{T}$ | $\neg \mathrm{T} = \mathrm{F}$ |

由此生成的反历史对角流前缀为 $(\mathrm{F}, \mathrm{T}, \mathrm{F}, \dots)$：

- 在 $t = 0$ 处，$\mathrm{diagStream}(P)(0) = \mathrm{F} \neq \mathrm{T} = P(0, 0)$，从而与第 $0$ 行历史分离；
- 在 $t = 1$ 处，$\mathrm{diagStream}(P)(1) = \mathrm{T} \neq \mathrm{F} = P(1, 1)$，从而与第 $1$ 行历史分离；
- 在 $t = 2$ 处，$\mathrm{diagStream}(P)(2) = \mathrm{F} \neq \mathrm{T} = P(2, 2)$，从而与第 $2$ 行历史分离。

这一逐点翻转机制在每一个 $h \in \mathbb{N}$ 处同步生效，保证了整条无穷流逃逸目录 $P$ 的所有行。

**算例三：塔斯基布尔语义对角线击穿潜在坐标读出（对应 `boolean_semantic_diagonal_not_answerable`）。**
现在试图为每个解码器 $\delta \in \{\delta_0, \delta_1, \delta_2, \delta_3\}$ 指派一个底层潜在坐标 $L(\delta) \in \{\mathrm{F}, \mathrm{T}\}$——例如，取探针求值指派 $L(\delta) := \delta(\mathrm{T})$（用解码器在 $\mathrm{T}$ 处的输出作为该解码器的“哥德尔坐标”）。我们在全部四个解码器上逐项核算潜在坐标 $L(\delta)$ 与布尔语义对角线问题 $\mathrm{boolSemDiag}(L)(\delta) = \neg \delta(L(\delta))$：

| 解码器 $\delta$ | 函数表 $(\delta(\mathrm{F}), \delta(\mathrm{T}))$ | 潜在坐标 $L(\delta) = \delta(\mathrm{T})$ | 自坐标求值 $\delta(L(\delta))$ | 语义对角问题 $\neg \delta(L(\delta))$ |
| :---: | :---: | :---: | :---: | :---: |
| $\delta_0$（常假） | $(\mathrm{F}, \mathrm{F})$ | $\mathrm{F}$ | $\delta_0(\mathrm{F}) = \mathrm{F}$ | $\mathrm{T}$ |
| $\delta_1$（恒等） | $(\mathrm{F}, \mathrm{T})$ | $\mathrm{T}$ | $\delta_1(\mathrm{T}) = \mathrm{T}$ | $\mathrm{F}$ |
| $\delta_2$（取反） | $(\mathrm{T}, \mathrm{F})$ | $\mathrm{F}$ | $\delta_2(\mathrm{F}) = \mathrm{T}$ | $\mathrm{F}$ |
| $\delta_3$（常真） | $(\mathrm{T}, \mathrm{T})$ | $\mathrm{T}$ | $\delta_3(\mathrm{T}) = \mathrm{T}$ | $\mathrm{F}$ |

观察潜在坐标 $L(\delta) = \mathrm{F}$ 所在的同一条读出纤维 $L^{-1}(\mathrm{F}) = \{\delta_0, \delta_2\}$：

- 对于 $\delta_0$，它有 $L(\delta_0) = \mathrm{F}$，且语义对角线问题给出 $\mathrm{boolSemDiag}(L)(\delta_0) = \mathrm{T}$；
- 对于 $\delta_2$，它同样具有潜在坐标 $L(\delta_2) = \mathrm{F}$，但语义对角线问题却给出 $\mathrm{boolSemDiag}(L)(\delta_2) = \mathrm{F}$！

因为 $\delta_0$ 与 $\delta_2$ 拥有完全相同的潜在坐标读出 $L(\delta_0) = L(\delta_2) = \mathrm{F}$，却在 $\mathrm{boolSemDiag}(L)$ 上取相反的布尔真值（$\mathrm{T} \neq \mathrm{F}$），没有任何后处理函数 $k : \mathrm{Bool} \to \mathrm{Bool}$ 能满足 $\mathrm{boolSemDiag}(L) = k \circ L$。因此，真值集 $\{\delta_0\}$ 严格不属于可回答问题代数 $\mathcal{Q}_{\mathrm{Bool}}(L) = \{\emptyset, \{\delta_0, \delta_2\}, \{\delta_1, \delta_3\}, X\}$。
:::

## 五、 哲学史与逻辑文献坐标评注

::: {.remark #rem-wp-ch01-s02-russell-ramified-types-tarski-hierarchy-and-lawvere title="罗素分支类型论、塔斯基元语言层级与无类型不动点域的对比"}
本节的十条形式化定理为二十世纪三大基础方案提供了清晰的比较坐标：

1. **罗素分支类型论（Ramified Theory of Types, 1908）与类型提升壁垒**：为了消解罗素悖论与理查德悖论，罗素与怀特海在《数学原理》（*Principia Mathematica*）中规定：任何命题函数不能以自身或同阶函数作为论元，谓词必须按阶（order）与类型（type）严格分层。定理 `state_faithfulness_not_self_description_closure` 从信息容量角度解释了这一禁令的必然性：在经典集合或有限布尔类型上，单射读出（一阶状态忠实性）绝不提供对高阶自映射空间 $X \to X$ 的满射编码；要吸纳对角线新概念 $\mathrm{boolSemDiag}(L)$，必须进行真正的类型扩展（Type Extension）。
2. **塔斯基语义真之层级（Hierarchy of Metalanguages, 1933）**：塔斯基证明了，若对象语言 $\mathcal{L}_0$ 试图同时包含自身句子的语法编码与完整的语义真值谓词 $\mathrm{True}_0$，则通过说谎者对角句就会直接撞上 `boolean_semantic_diagonal_not_answerable` 的不可回答壁垒。因此，$\mathcal{L}_0$ 的语义解码器只能居住在更高一阶的元语言 $\mathcal{L}_1$ 中，如此递进形成无穷元语言塔 $\mathcal{L}_0 \subset \mathcal{L}_1 \subset \mathcal{L}_2 \subset \cdots$。
3. **斯科特域论（Dana Scott, 1969）如何通过限制态射恢复自反闭包**：既然在完全函数空间上 $X \simeq (X \to X)$ 对 $|X| \ge 2$ 不可能成立，无类型 $\lambda$ 演算如何才能拥有不动点组合子 $Y$？拉维尔的二象性定理（`diagonal_landing_fixed` 对照 `escaped_of_fixedPointFree`）指明了唯一出路：斯科特将允许的函数空间 $[D \to D]$ 严格限制在带有底元 $\perp$（代表未终止/无定义计算）的偏序完备域上的**Scott 连续单调映射**。在此限制下，原本无不动点的布尔取反因为不单调而被排除在 $[D \to D]$ 之外，所有合法自同态 $f \in [D \to D]$ 皆拥有最小不动点，从而将罗素式的“悖论逃逸”顺利转化为递归程序设计的“不动点着陆”（斯科特域的最小不动点定理为文献结果，未在本书形式化）。同一出路在可计算性层面已有冻结的版本：部分递归程序允许不停机，相当于允许取值 $\perp$，于是罗杰斯不动点定理 `code_fixed_point` 保证每个可计算程序变换都有行为不动点。
:::
