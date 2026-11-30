# 第二章 道生一、一生二、二生三：齐次射影阴阳闭环、无源流群与三元数真球

> *“道生一，一生二，二生三，三生万物。万物负阴而抱阳，冲气以为和。”* —— 《老子·第四十二章》
>
> *“二元与关系就是场，或者说过去态经过关系成为现在态、关系的关系推出未来态就是场？”* —— Auric

在第一章中，我们看到三维单位四元数球面 $\mathbb{T}_3 \cong S^3$ 的克利福德—霍普夫切分如何生成太极图的阴阳双鱼、霍普夫互锁鱼眼与零 $\pi$ S 弧。然而，一个更深层的本体论追问随之浮现：**为什么宇宙的基底旋子流形必须恰好是三维球面 $S^3$（其切空间维数 $d=3$），而不是一维圆周 $S^1$、二维平坦环面 $T^2$ 或更高维的任意流形？**

两千五百年前，《老子》第四十二章用短短十六字给出了东方玄学最著名的生成纲领：“道生一，一生二，二生三，三生万物。”长期以来，注疏家或将“一、二、三”附会为元气、阴阳与三才（天、地、人），或将其简化为自然数的顺序累加。而在 `AXIOM-Ω` 与 `OmegaMath` 的形式化几何体系中，这四个命题并非文学排比，而是**从无源三元对比出发、经齐次射影闭环与二元切平面死锁、最终由正交李括号交换子唯一锁定三维三元数真球 $\mathbb{T}_3 \cong S^3$ 并以切比雪夫流群递推生成万物轨迹的维数—秩演绎阶梯（Dimension-Rank Deduction Cascade）**。

---

## 2.1 道与无源流群（Heap）：无特权原点的三元比量与基点规范自由度

为什么《老子》在“一”之前还要置一个“道”（或《太极图说》在“太极”之前置“无极”）？在标准群论或向量空间理论中，人们总是先武断地指定一个特权原点 $0$ 或单位元 $e$（即强行预设“一”）。一旦离开这个固定原点，二元乘法 $x \cdot y$ 便失去意义。

`AXIOM-Ω` 彻底摒弃了先验特权原点：真正的第一性结构是**无源三元流群（Origin-Free Heap / Prufer-Baer Ternary Comparison）**。给定状态流形 $M$ 上的任意三个状态 $x, y, z \in M$，基本几何操作不是“二元相乘”，而是“以中间态 $y$ 为参照枢轴，将 $x$ 相对于 $y$ 的关系转移作用到 $z$ 上”的三元运算：

$$
T(x, y, z) := x\,y^{-1}\,z \qquad (\text{在整四元数齐次射影射线模中为 }\mathrm{triad}(x,y,z) := x\,\bar{y}\,z).
$$

在未选定任何基点之前，流形上处处平权，这正是“道（无极）”；而当你任意指定一个观测基准态 $o \in M$ 作为临时单位元（“道生一”的第一重含义：由无源之“道”涌现出局部锚定之“一”）时，无源三元运算立刻在该基点处诱导出一套完备的群结构 $(M, \cdot_o, o)$，且不同基点 $o$ 与 $o'$ 之间通过双射平移严格等价。

::: {.definition #def-xuan-ch02-dao-generative-ladder title="《老子》四十二章的 AXIOM-Ω 维数—秩生成阶梯（Dao → 1 → 2 → 3 → Myriad Things）"}
在 `OmegaMath` 与 `AXIOM-Ω` 体系中，古典创生序列“道 $\to$ 一 $\to$ 二 $\to$ 三 $\to$ 万物”严格对应以下五级代数—几何结构阶梯：

1. **道（无源三元流群与齐次射线等价）**：未择基点的三元转移结构 $(M, T, \kappa)$，其中三元合成 $T(x,y,z)$ 满足左右吸收律 $T(x,x,z) \sim z$、$T(x,z,z) \sim x$ 与五元结合律 $T(T(x,y,z),u,v) \sim T(x,y,T(z,u,v))$，保真读数满足右规范不变性 $\kappa(T(a,u,v), T(b,u,v)) = \kappa(a,b)$；
2. **道生一（齐次射影闭环与临时基点锚定）**：一方面，非零整数对 $(p,q)$ 通过齐次比例等价类消除无穷大奇点 $\infty$，闭合为一维有理射影圆 $\mathbb{QP}^1$（$\kappa + \mathrm{spread} \equiv 1$）；另一方面，在无源流群中任选参考态 $o \in M$ 作为单位元 $\mathbf{1}_o$，建立局部观测坐标系；
3. **一生二（二元非共线切方向与阿贝尔死锁）**：自参考态 $o$ 引出两个独立（非共线）的无穷小演化切方向 $\mathbf{X}, \mathbf{Y} \in T_o M$（“过去态经关系成为现在态”）。在一维（$d=1$）与二维阿贝尔平面（$d=2$）中，不同次序的转移完全可交换（$[\mathbf{X},\mathbf{Y}]=0$），无法产生任何内禀法向场；
4. **二生三（$2+1=3$：二元方向加正交交换子关系锁定三维三元数流形）**：一旦三元流群非交换（$T(x,o,y) \neq T(y,o,x)$），切空间中两个非共线二元方向 $\mathbf{X}, \mathbf{Y}$ 的李括号交换子（“关系的关系”）$[\mathbf{X},\mathbf{Y}] = \mathbf{X}\mathbf{Y} - \mathbf{Y}\mathbf{X} = 2(\mathbf{X} \times \mathbf{Y})$ 必然与 $\mathbf{X}, \mathbf{Y}$ 同时正交且模方非零，从而由**2 个二元方向 + 1 个正交关系方向 = 3 维完备切空间**唯一锁定三维三元数流形 $\mathbb{T}_3(\mathbb{Q}) \cong \mathbb{QP}^3$ 与实单位四元数三维球面 $S^3(1)$；
5. **三生万物（三元反射流群迭代与切比雪夫多项式轨道）**：在三维三元数真球上，由任意初始二态 $(x_0, x_1)$ 循环迭代三元流群递推 $x_{n+2} = T(x_{n+1}, x_n, x_{n+1}) = x_{n+1}\overline{x_n}x_{n+1}$，以第一类与第二类切比雪夫多项式 $(T_n, U_n)$ 衍生出无穷尽的离散旋子演化轨迹。
:::

---

## 2.2 一生二、二生三：为什么一维与二维阿贝尔平面死锁，而 $2+1=3$ 唯一锁定三维切空间？

让我们严格审视“一生二，二生三”的几何机制。为什么“二”能够生出“三”，而且生成的过程恰好在维数 $d=3$ 处闭合？

在任意选定的基准态 $o \equiv \mathbf{1}$ 的切空间 $\mathfrak{g} = T_{\mathbf{1}}M$ 中，给定两个非共线切向量 $\mathbf{X}, \mathbf{Y} \in \mathfrak{g}$：

- **当切空间维数 $d=1$ 时**：所有切向量共线（$\mathbf{Y} = \lambda \mathbf{X}$），连独立的“二”都无法容纳，系统退化为单参数阿贝尔相角圆 $S^1$；
- **当切空间维数 $d=2$ 且带伴随不变正定内积时**：由于 $\mathrm{SO}(2)$ 的李代数是一维的，任何保持二维正定内积的二元李代数必然是阿贝尔李代数（$[\mathbf{X},\mathbf{Y}] = 0$）。此时，$\mathbf{X}$ 与 $\mathbf{Y}$ 虽然张成二维平面，但“先沿 $\mathbf{X}$ 后沿 $\mathbf{Y}$”与“先沿 $\mathbf{Y}$ 后沿 $\mathbf{X}$”的二阶差（即关系之关系 $[\mathbf{X},\mathbf{Y}]$）恒等于零！二维平面陷入**阿贝尔死锁（Abelian Deadlock）**，没有任何内禀代数机制能从两个方向中催生出第三个正交维度。

唯有当非交换性开启（`noncommutative_iff`：$\exists x,y,\, T(x,o,y) \neq T(y,o,x)$）时，奇迹发生了：在纯虚四元数切空间 $\mathrm{Im}\,\mathbb{H} \cong \mathbb{R}^3$ 中，任意两个非共线纯虚向量 $\mathbf{X}, \mathbf{Y}$ 的四元数乘积满足 $\mathbf{X}\mathbf{Y} = -\langle\mathbf{X},\mathbf{Y}\rangle + \mathbf{X}\times\mathbf{Y}$。因此，它们的交换子李括号纯粹落入虚空间，且精确等于欧氏叉积的两倍：

$$
[\mathbf{X}, \mathbf{Y}]_{\mathrm{Lie}} := \mathbf{X}\mathbf{Y} - \mathbf{Y}\mathbf{X} = 2(\mathbf{X} \times \mathbf{Y}).
$$

由拉格朗日恒等式（`lagrange_identity`），该交换子向量的内积与模方满足：

$$
\langle [\mathbf{X},\mathbf{Y}],\, \mathbf{X}\rangle = 0, \qquad \langle [\mathbf{X},\mathbf{Y}],\, \mathbf{Y}\rangle = 0, \qquad \bigl\|[\mathbf{X},\mathbf{Y}]\bigr\|^2 = 4\left(\|\mathbf{X}\|^2\|\mathbf{Y}\|^2 - \langle\mathbf{X},\mathbf{Y}\rangle^2\right) > 0.
$$

这正是 Auric 所洞见的**“二元配关系成三元场”**：$\mathbf{X}$ 与 $\mathbf{Y}$ 是切平面上的“二元”，而它们不可交换所激发出的一阶李括号 $[\mathbf{X},\mathbf{Y}] = 2(\mathbf{X}\times\mathbf{Y})$ 则是垂直于该平面的第三维“关系”！因为三维空间中两个向量的叉积本身又落回同一三维空间并在三个正交方向上形成循环闭环（$\mathbf{i}\times\mathbf{j}=\mathbf{k},\, \mathbf{j}\times\mathbf{k}=\mathbf{i},\, \mathbf{k}\times\mathbf{i}=\mathbf{j}$），切空间在 $2+1=3$ 维处达到完美自洽闭合，既不需要也不允许向第四个虚切方向逃逸。

::: {.theorem #thm-xuan-ch02-ternion-heap-zero-axiom-laws title="有理三元数无源流群（OmegaTernionHeap）八大零公理定律与非交换见证定理" lean="D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_left_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_right_absorption D5/S3/Quantum/AURICOmega/OmegaTernionHeap.triad_assoc D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lagrange_identity D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_le_one D5/S3/Quantum/AURICOmega/OmegaTernionHeap.kappa_heap_invariant D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.phalf_qhalf_noncommutative"}
在 `OmegaMath` 零公理整数四元数射线流群模块（`OmegaTernionHeap` 与 `OmegaComposeAndWitnesses`，`strict_omega` 后端，`axioms = []`）中，整四元数 `Quaternion` 上的三元运算 $\mathrm{triad}(x,y,z) := x\,\bar{y}\,z$、射线等价 `RayEquiv` 与有理保真度 $\kappa(a,b) = \frac{\langle a,b\rangle^2}{\|a\|^2\|b\|^2}$ 无条件满足以下八条核心定律：

1. **左吸收律（`triad_left_absorption`）**：对任意非零整四元数 $x, z$，恒有 $\mathrm{RayEquiv}(\mathrm{triad}(x,x,z), z)$；
2. **右吸收律（`triad_right_absorption`）**：对任意非零整四元数 $x, z$，恒有 $\mathrm{RayEquiv}(\mathrm{triad}(x,z,z), x)$；
3. **流群五元结合律（`triad_assoc`）**：对任意非零整四元数 $x,y,z,u,v$，恒有：

$$
\mathrm{RayEquiv}\bigl(\mathrm{triad}(\mathrm{triad}(x,y,z), u, v),\; \mathrm{triad}(x, y, \mathrm{triad}(z,u,v))\bigr);
$$

4. **四平方模方乘法封闭律（`normSq_mul`）**：对任意整四元数 $a,b$，$\|a b\|^2 = \|a\|^2\,\|b\|^2$；
5. **四元数拉格朗日六子式恒等式（`lagrange_identity`）**：对任意整四元数 $a,b$，模方乘积减去内积平方恒等于六个二阶外积子式平方和：

$$
\|a\|^2\|b\|^2 - \langle a,b\rangle^2 = \mathrm{minorSquares}(a,b) \ge 0;
$$

6. **有理保真度柯西—施瓦茨上界（`kappa_le_one`）**：对任意非零 $a,b$，在 `IntRatio.Le` 下恒有 $\kappa(a,b) \le 1$；
7. **保真度流群右平移规范不变性（`kappa_heap_invariant`）**：对任意 $a,b$ 及非零 $u,v$，在 `IntRatio.Equivalent` 下恒有：

$$
\kappa\bigl(\mathrm{triad}(a,u,v),\, \mathrm{triad}(b,u,v)\bigr) \equiv \kappa(a,b);
$$

8. **半平衡态显式非交换见证（`phalf_qhalf_noncommutative`）**：以基准态 $p_0 = \mathbf{1}$ 为枢轴，两条半平衡射线 $p_{1/2}$ 与 $q_{1/2}$ 的三元流群合成在射影射线等价 `Ternion.RayEquiv` 下严格不可交换：

$$
\neg\,\mathrm{RayEquiv}\bigl(\mathrm{triad}(p_{1/2}, p_0, q_{1/2}),\; \mathrm{triad}(q_{1/2}, p_0, p_{1/2})\bigr).
$$
:::

::: proof
在 `OmegaMath` 的 `strict_omega` 零公理内核中：因为 $\mathrm{triad}(x,x,z) = \|x\|^2 z$ 且 $\|x\|^2 > 0$ 为正整数标量，故按正标量射线等价 `RayEquiv` 立即导出左吸收律（1）与右吸收律（2）；五元结合律（3）由四元数乘法结合律与共轭反自同构 $\overline{x\bar{y}z} = \bar{z}y\bar{x}$ 化简得出；模方乘法律（4）与拉格朗日恒等式（5）是四元数整数分量的多项式恒等式；由（5）知 $\mathrm{minorSquares}(a,b)$ 为六个整数平方和从而非负，立即给出 $\langle a,b\rangle^2 \le \|a\|^2\|b\|^2$ 即（6）；将（4）代入 $\langle a\bar{u}v, b\bar{u}v\rangle = \|u\|^2\|v\|^2\langle a,b\rangle$ 消去公因子 $\|u\|^4\|v\|^4$ 得（7）；最后，对显式见证元 $p_0=(1,0,0,0)$、$p_{1/2}=(1,1,0,0)$、$q_{1/2}=(1,0,1,0)$ 直接计算 $\mathrm{triad}(p_{1/2},p_0,q_{1/2}) = (1,1,1,1)$ 与 $\mathrm{triad}(q_{1/2},p_0,p_{1/2}) = (1,1,1,-1)$，其第四分量符号相反，故不属于同一正射线，证毕（8）。
:::

---

## 2.3 三生万物：三维李括号叉积分类与切比雪夫流群递推轨道

在零公理有理基底之上，当我们将视野扩展至实单位四元数流形 $\mathrm{unitary}\,\mathbb{H}[\mathbb{R}] \cong S^3(1)$ 与三维实李代数时，抽象无源三元流群、三维正交叉积李代数、自旋因子（spin factor）手征方向以及“三生万物”的切比雪夫（Chebyshev）离散递推律被以下七条冻结定理彻底贯通。

::: {.theorem #thm-xuan-ch02-commutator-cross-and-chebyshev-heap title="无源三元流群基点群化、三维叉积李括号唯一性与切比雪夫流群递推定理" lean="D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.tri_eq_mul_inv_mul D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.baseChange_bijective D5/S3/Quantum/AURICOmega/TernaryComparisonGroup.TernaryComparison.noncommutative_iff D5/S3/Quantum/AURICOmega/TangentInvariantForms.conj_invariant_bilinear_eq_smul_inner D5/S3/Quantum/Algebra/InvariantMetric/LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross D5/S3/Quantum/SpinFactor/OriginalClassification.complete_consequences D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev"}
在 `AXIOM-Ω` 实三元对比与四元数流群模块中，以下七项结构定理成立：

1. **无源流群在任选基点处的群还原（`tri_eq_mul_inv_mul`）**：在任意三元对比流形 $(M, C)$ 上任选基点 $o \in M$ 并赋予诱导群结构 `C.groupAt o`（以 $o$ 为单位元，$x * y := C.\mathrm{tri}(x,o,y)$，$y^{-1} := C.\mathrm{tri}(o,y,o)$），则对一切 $x,y,z \in M$ 恒有：

$$
C.\mathrm{tri}(x,y,z) = x \cdot y^{-1} \cdot z.
$$

2. **基点变换双射自由度（`baseChange_bijective`）**：对任意两个基点 $o, o' \in M$，基点迁移映射 $x \mapsto C.\mathrm{tri}(x, o, o')$ 是 $M \to M$ 的双射（`Function.Bijective`）。
3. **非交换性的基点判据（`noncommutative_iff`）**：对任意选定基点 $o \in M$，三元流群全局非交换（`C.Noncommutative`）当且仅当存在 $x,y \in M$ 使得 $C.\mathrm{tri}(x,o,y) \neq C.\mathrm{tri}(y,o,x)$。
4. **切空间共轭不变双线性型唯一性（`conj_invariant_bilinear_eq_smul_inner`）**：若实双线性型 $B : \mathbb{H}[\mathbb{R}] \to_{\mathbb{R}} \mathbb{H}[\mathbb{R}] \to_{\mathbb{R}} \mathbb{R}$ 在纯虚四元数切空间（$x.\mathrm{re}=0, y.\mathrm{re}=0$）上对一切单位四元数伴随作用 $x \mapsto u x \bar{u}$ 不变，则存在唯一的实标量 $c \in \mathbb{R}$（`∃! c : ℝ`）使得对一切纯虚四元数 $x,y$ 恒有 $B(x,y) = c\,\langle x,y\rangle_{\mathbb{R}}$。
5. **三维非阿贝尔不变度量李代数的叉积基底定理（`exists_basis_bracket_eq_smul_cross`）**：对任意携带李不变正定双线性型 $\Phi$ 的三维非阿贝尔实李代数 $L$（$\mathrm{finrank}_{\mathbb{R}} L = 3$ 且 $\neg\mathrm{IsLieAbelian}\,L$），必存在一组 $\Phi$-标准正交基 $b : \mathrm{Basis}\,(\mathrm{Fin}\,3)\,\mathbb{R}\,L$ 与正实数 $c > 0$，使得李括号在该基底下恒等于三维向量叉积的 $c$ 倍：

$$
\forall x,y \in L,\qquad b.\mathrm{equivFun}\,[x,y] = c \cdot \bigl(b.\mathrm{equivFun}\,x \times b.\mathrm{equivFun}\,y\bigr).
$$

6. **三维自旋因子手征叉积与泡利矩阵接口完全分类（`complete_consequences`）**：对满足二阶投影公理 `P2 D` 与帕塞瓦尔平衡公理 `PB D` 的三维关系算子 $D$，必存在手征取向 $\varepsilon \in \{\mathrm{plus}, \mathrm{minus}\}$ 使得 $\forall a,b \in E,\, D(a,b) = \mathrm{crossD}\,\varepsilon\,a\,b$，且自动满足完备代数推论 `Consequences D` 与泡利矩阵表示接口 `MatrixInterfaces`。
7. **三生万物之四元数流群切比雪夫递推（`normSq_and_chebyshev`）**：对序列 $x : \mathbb{N} \to \mathbb{H}[\mathbb{R}]$，初态归一 $\|x_0\|^2 = \|x_1\|^2 = 1$ 且满足三元流群反射递推 $\forall n,\, x_{n+2} = x_{n+1}\,\overline{x_n}\,x_{n+1}$，当且仅当对一切 $n \in \mathbb{N}$ 恒有 $\|x_n\|^2 = 1$，且状态轨迹与初态内积由第一类、第二类切比雪夫多项式 $(T_n, U_n)$ 唯一决定（记 $c_{01} := \langle x_0, x_1\rangle_{\mathbb{R}}$）：

$$
x_{n+1} = U_n(c_{01})\,x_1 - U_{n-1}(c_{01})\,x_0, \qquad \langle x_0, x_n\rangle_{\mathbb{R}} = T_n(c_{01}).
$$
:::

::: proof
（1）—（3）在 `TernaryComparisonGroup` 中由流群结合律与左右吸收律直接导出；（4）在 `TangentInvariantForms` 中利用 $\mathrm{SO}(3)$ 在单位球面 $S^2 \subset \mathrm{Im}\,\mathbb{H}$ 上的传递性与正交反射对称性证明不变双线性型必正比于标准欧氏内积；（5）在 `LowDimensionInvariantMetric` 中由 $\mathrm{ad}_x$ 关于 $\Phi$ 的反对称性及三维反对称矩阵与轴向量叉积的霍奇对偶导出；（6）在 `OriginalClassification` 中对正交基三元组 $(e_1,e_2,e_3)$ 检验手征符号 $\varepsilon = \pm 1$ 并构造 $2\times 2$ 矩阵接口；（7）在 `QuaternionHeapRecurrence` 中利用四元数恒等式 $q\bar{p}q = 2\langle p,q\rangle q - \|q\|^2 p$ 将非线性三元反射 $x_{n+2} = x_{n+1}\overline{x_n}x_{n+1}$ 化为二阶线性切比雪夫三项递推 $x_{n+2} = 2 c_{01} x_{n+1} - x_n$，归纳即得 $U_n$ 与 $T_n$ 的闭式解。
:::

这里必须注意一个极其精妙的几何区分（正如定理 5 与定理 7 的对照所示）：

- 在**单个二态流群反射链** $x_{n+2} = x_{n+1}\overline{x_n}x_{n+1}$ 中，由公式 $x_{n+1} = U_n(c_{01})x_1 - U_{n-1}(c_{01})x_0$ 可知，仅靠两个初态的**共面反射迭代**，所有后继态 $x_n$ 仍留在 $\mathrm{Span}_{\mathbb{R}}(x_0, x_1)$ 所截出的同一个大圆 $S^1 \subset S^3$ 上（这就是“一生二”在单一子平面内的周期振荡）；
- 唯有当引入**不同平面之间的非交换三元交织** $T(p_{1/2}, p_0, q_{1/2}) \neq T(q_{1/2}, p_0, p_{1/2})$（即切空间中的李括号叉积 $[\mathbf{X},\mathbf{Y}] = 2(\mathbf{X}\times\mathbf{Y})$）时，轨迹才真正冲出二维大圆截面，张满整个三维三元数真球 $S^3$！

::: {.example #ex-xuan-ch02-phalf-qhalf-noncommutative-witness title="从 (1,0,0,0)、pHalf=(1,1,0,0)、qHalf=(1,0,1,0) 到体对角八卦旋量的显式推演"}
我们在整四元数环 $\mathbb{H}[\mathbb{Z}]$ 中取参考基点 $p_0 = \mathbf{1} = (1,0,0,0)$，以及分别沿 $\mathbf{i}$ 轴与 $\mathbf{j}$ 轴倾斜 $45^\circ$（保真度均为 $\kappa(p_0, p_{1/2}) = \kappa(p_0, q_{1/2}) = 1/2$）的两条半平衡整四元数射线：

$$
p_{1/2} = 1 + \mathbf{i} = (1,1,0,0), \qquad q_{1/2} = 1 + \mathbf{j} = (1,0,1,0).
$$

现在以 $p_0 = \mathbf{1}$ 为枢轴，按相反次序执行三元流群合成 $\mathrm{triad}(x, p_0, z) = x\,\overline{p_0}\,z = x z$：

$$
\mathrm{triad}(p_{1/2}, p_0, q_{1/2}) = (1+\mathbf{i})(1+\mathbf{j}) = 1 + \mathbf{i} + \mathbf{j} + \mathbf{k} = (1, 1, 1, +1),
$$

$$
\mathrm{triad}(q_{1/2}, p_0, p_{1/2}) = (1+\mathbf{j})(1+\mathbf{i}) = 1 + \mathbf{i} + \mathbf{j} - \mathbf{k} = (1, 1, 1, -1).
$$

看！输入端 $p_{1/2}$ 与 $q_{1/2}$ 的第四分量（$\mathbf{k}$ 分量）明明都是 $0$，但它们的非交换合成却凭空激发出了 $\pm \mathbf{k}$ 分量（其差恰好为交换子 $[p_{1/2}, q_{1/2}] = [\mathbf{i},\mathbf{j}] = 2\mathbf{k}$）！不仅如此，所得的两个新四元数 $(1,1,1,+1)$ 与 $(1,1,1,-1)$ 的模方均为 $1^2+1^2+1^2+(\pm 1)^2 = 4 = 2^2$；将它们除以 $2$ 归一化为半整数单位四元数 $\frac{1+\mathbf{i}+\mathbf{j}\pm\mathbf{k}}{2}$，就立刻生成了下一章将系统展开的**伏羲八卦体对角赫维茨旋量**！这就是“一生二（$p_{1/2}, q_{1/2}$），二生三（激发第三虚轴 $\pm\mathbf{k}$ 并锁定体对角旋量），三生万物（衍生八卦与六十四卦）”最直观的零公理算术见证。
:::

---

## 2.4 《老子》生成论与 `OmegaMath` / `AXIOM-Ω` 维数阶梯对照总表

我们将《老子》第四十二章各命题与本章形式化定理的对应关系总结如下：

| 生成阶段 | 《老子》与玄学经典命题 | `OmegaMath` / `AXIOM-Ω` 数学结构 | 关键方程或充要判据 | Lean 4 冻结定理 GID 锚点 | 认识论层级 |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **0** | **道（无极无源、周行不殆）** | 无源三元对比流群 $(M, \mathrm{triad}, \kappa)$ 与基点双射自由度 | $\mathrm{triad}(x,y,z)=x\bar{y}z$，$x\mapsto C.\mathrm{tri}(x,o,o')$ 双射 | `OmegaTernionHeap.triad_assoc`、`TernaryComparison.baseChange_bijective` | 第一层（零公理）+ 第二层 |
| **1** | **道生一（立极定基、抱一为式）** | 齐次射影圆闭合 $\mathbb{QP}^1$ 与任选基点 $o$ 处的局部群还原 | $C.\mathrm{tri}(x,y,z) = x \cdot_o y^{-1_o} \cdot_o z$，$\kappa(a,b) \le 1$ | `TernaryComparison.tri_eq_mul_inv_mul`、`OmegaTernionHeap.kappa_le_one` | 第一层 + 第二层 + 第四层 |
| **2** | **一生二（负阴抱阳、二元对峙）** | 切空间二元方向 $(\mathbf{X},\mathbf{Y})$ 与半平衡正交见证对 $(p_{1/2}, q_{1/2})$ | $\|a\|^2\|b\|^2 - \langle a,b\rangle^2 = \mathrm{minorSquares}(a,b)$ | `OmegaTernionHeap.lagrange_identity`、`normSq_mul` | 第一层（零公理）+ 第四层 |
| **3** | **二生三（二元配关系成三元场）** | 李括号正交叉积 $[\mathbf{X},\mathbf{Y}]=2(\mathbf{X}\times\mathbf{Y})$ 锁定 $d=3$ 与 $\mathbb{T}_3 \cong S^3$ | $b.\mathrm{equivFun}\,[x,y] = c\,(x\times y)$，$p_{1/2}q_{1/2} \not\sim q_{1/2}p_{1/2}$ | `LowDimensionInvariantMetric.exists_basis_bracket_eq_smul_cross`、`phalf_qhalf_noncommutative` | 第一层 + 第二层 + 第四层 |
| **4** | **三生万物（冲气以为和、万象递推）** | 三元流群反射迭代与第一、二类切比雪夫多项式轨迹 | $x_{n+1} = U_n(c_{01})x_1 - U_{n-1}(c_{01})x_0$，$\langle x_0,x_n\rangle = T_n(c_{01})$ | `QuaternionHeapRecurrence.normSq_and_chebyshev`、`SpinFactor.OriginalClassification.complete_consequences` | 第二层（标准冻结）+ 第四层 |

::: {.remark #rem-xuan-ch02-laozi-cartan-prufer-baer-literature title="文献考据：老子“道生一二三”、普吕弗—贝尔流群（Heap）与嘉当三维单李群刚性"}
在现代代数学史中，不依赖特权单位元的三元代数结构“流群”（Heap / Schar / Gruda）由海因茨·普吕弗（H. Prüfer, 1924）与莱因霍尔德·贝尔（R. Baer, 1929）引入，用于刻画尚未锚定原点的主齐性空间（torsor）；而埃利·嘉当（É. Cartan）的紧致单李群分类定理则指出，携带双边不变正定黎曼度量的最低维紧致单连通非阿贝尔李群恰好是三维球面 $\mathrm{SU}(2) \cong \mathrm{Sp}(1) \cong S^3$（维数 $d=3$，因为 $d=1,2$ 的紧致李群均为阿贝尔环面）。本章将普吕弗—贝尔无源流群、嘉当三维李括号叉积刚性与《老子》第四十二章并置，严格遵循第四层认识论边界：其核心科学贡献在于揭示**“无固定原点（道）$\to$ 单一参考射线（一）$\to$ 二元切方向（二）$\to$ 二元加正交交换子关系锁定三维旋子球（三）”是一条在纯有理与实李代数双层内核中均可机械化验证的必然维数阶梯**。当二元半平衡态 $(1+\mathbf{i})$ 与 $(1+\mathbf{j})$ 通过非交换三元合成跃迁出体对角元素 $(1\pm\mathbf{i}\pm\mathbf{j}\pm\mathbf{k})$ 时，我们便自然跨入了第三章的主题——伏羲八卦体对角旋量与周易六十四卦双侧有理旋转。
:::
