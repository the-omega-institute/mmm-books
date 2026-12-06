# 5.2 九宫飞星环面步进、矩形环面铺砖最大公约数下降与进位亏量三值定理

> *“太一下行九宫，从坎宫始，坎中男，始亦言无偏也，自此而从于坤宫……”* —— 东汉·郑玄《易纬·乾凿度》注

在上一节中，我们证明了洛书九宫在有限仿射平面 $\operatorname{AG}(2,3) \cong (\mathrm{ZMod}(3))^2$ 上的正交拉丁分解及其 $8$ 阶二面体对称群 $D_4$。当中国古典数术将静态的九宫方阵转化为动态的历法与空间巡行轨迹（即郑玄《乾凿度》注所谓的“太一下行九宫”与后世紫白“九宫飞星”顺逆飞布）时，二维方格上的算术演化立即引出三个核心的组合与数论问题：

1. **九宫飞星的环面步进与矩形环面铺砖的最大公约数（GCD）下降**：在一般的矩形环面 $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$ 上，若一个周期着色或飞星轨迹的平面提升 $F : \mathbb{Z} \times \mathbb{Z} \to T$ 在任一交换横纵坐标轴的二面体对称作用（$90^\circ$ 旋转或对角线反射）下保持不变（直至色标签映射 $\rho$），为什么它的二维周期晶格必然刚性退化为边长等于最大公约数 $g = \gcd(n, m)$ 的正方形环面？
2. **跨尺度算术中的三值进位亏量与整值桥接恒等式**：当九宫与历法推步从固定模数的环面步进迈向跨层级的进位与置闰归并（“损有余而补不足”）时，在黄金递推基底 $\beta^2 = \beta + 1$（齐肯多夫非相邻规范表示）下，任意两个自然数 $v_1, v_2 \in \mathbb{N}$ 相加的归一化进位亏量 $c(v_1, v_2) := \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2)$ 为什么不仅恒为精确整数（与原始数位和的带号进位计数完全相等，且在扩张面与共轭收缩面上严格一致），而且永远被锁定在三元集合 $\{-1, 0, +1\}$ 之内？
3. **进位亏量的相位三分法判据与固定模数不可判定性**：这一三值进位亏量 $c(v_1, v_2) \in \{-1, 0, +1\}$ 如何由两个加数的黄金相位之和在区间 $[0, \varphi^{-1})$、$[\varphi^{-1}, \varphi)$ 与 $[\varphi, 2)$ 中的落点精确分类？为什么对于任意固定的模数 $m \ge 2$，仅凭模 $m$ 同余类 $(v_1 \bmod m, v_2 \bmod m)$ 永远无法唯一决定跨尺度进位亏量？

---

## 5.2.1 九宫飞星环面步进、矩形环面 GCD 周期下降与模覆盖纤维

在传统九宫飞星（紫白飞星）算法中，无论以哪一数 $k_0 \in \mathrm{ZMod}(9)$ 入中宫 $(0, 0)$，其“顺飞”（洛书数字递增方向）或“逆飞”（洛书数字递减方向）都是沿着洛书九宫的本征坐标序列作仿射环面步进：记洛书第 $m$ 宫（$m \in \{1, \dots, 9\}$）在 $(\mathrm{ZMod}(3))^2$ 中的正交拉丁坐标为 $(A_m, B_m)$，则入中宫数为 $k_0$ 时第 $t$ 步宫位的数字为 $k(t) \equiv k_0 + \varepsilon t \pmod 9$（$\varepsilon \in \{+1, -1\}$）。

当我们把这种周期网格推广到 $n \times m$ 矩形环面 $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$ 时，**矩形环面最大公约数下降定理**（`rectangular_torus_gcd_descent`）揭示了二面体换轴对称与周期晶格之间的严格制约：任何具备换轴二面体对称的矩形环面图案，其真实周期必然坍缩到 $g \times g$（$g = \gcd(n, m)$）正方形环面上。与此同时，在一般的二维环面模覆盖与格点游走中，**六行公共核环面纤维定理**（`original_six_fibers`）给出了平移模纤维基数的精确整除判据，而**格点返回递推原理**（`LatticeReturnsRecurrence.result`）则刻画了中心二项式偏离序列 $a_n = 4^n - \binom{2n}{n}$ 的三项整系数线性递推。

::: {.definition #def-xuan-ch05-s02-jiugong-torus-walk-and-golden-carry-deficit title="九宫飞星环面步进、矩形环面平面提升与三值进位亏量"}
（**MODEL**）在二维周期环面与跨尺度进位算术中，定义以下三项核心结构：

1. **九宫飞星环面轨迹与矩形环面平面提升（`PlaneLift`）**：在三阶洛书环面 $(\mathrm{ZMod}(3))^2$ 上，给定入中宫初值 $k_0 \in \mathrm{ZMod}(9)$ 与顺逆飞步长 $\varepsilon \in \{\pm 1\}$，九宫飞星映射将每个洛书本征宫位 $m \in \{1, \dots, 9\}$ 赋值为 $(k_0 + \varepsilon(m - 5) - 1) \bmod 9 + 1$。更一般地，对 $n, m > 0$ 与矩形环面装饰 $f : \mathrm{ZMod}(n) \times \mathrm{ZMod}(m) \to T$，其整数平面提升定义为 $F(x, y) := f(x \bmod n, y \bmod m)$。
2. **归一化进位亏量（Normalized Carry Deficit）与带号进位计数**：对任意自然数加数 $v_1, v_2 \in \mathbb{N}$，定义其归一化 $\beta$-进位亏量为

   $$
   c(v_1, v_2) := \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2),
   $$

   其中 $\beta(v)$ 为自然数 $v$ 在规范齐肯多夫（Zeckendorf）非相邻展开 $v = \sum_k F_k$ 下的黄金权重 $\beta(v) := \sum_k \varphi^k$（每个斐波那契位 $F_k$ 换成黄金幂 $\varphi^k$），带号进位计数（`carrySignedCount`）记录原始数位相加归约至规范非相邻形式过程中的净归并减分裂步数。
3. **黄金相位和分类区间（Golden Phase Sum Intervals）**：记黄金分割比 $\varphi = \frac{1 + \sqrt{5}}{2}$ 及其倒数 $\varphi^{-1} = \varphi - 1 = \frac{\sqrt{5} - 1}{2}$，每个自然数 $v \in \mathbb{N}$ 对应黄金相位 $\theta(v) := \operatorname{frac}\bigl((v + 1)\varphi\bigr) \in (0, 1)$，并记黄金 Beatty 读数 $s(v) := \lfloor (v + 1)\varphi \rfloor - 1$；两个加数的相位和 $\theta(v_1) + \theta(v_2) \in (0, 2)$ 按阈值 $\varphi^{-1}$ 与 $\varphi$ 划分为三个不相交区间 $(0, \varphi^{-1})$、$[\varphi^{-1}, \varphi)$ 与 $[\varphi, 2)$。
:::

上述定义将二维环面上的周期步进与跨尺度进位中的亏量涨落置于统一的离散代数框架之下。下面我们先给出矩形环面最大公约数下降定理、模覆盖环面纤维定理以及格点返回递推定理。

::: {.theorem #thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers title="矩形环面换轴对称 GCD 下降定理、模覆盖环面纤维整除律与格点返回递推" lean="D5/S3/Combinatorics/TorusTilings/KageyKeehnRectangularTorus.rectangular_torus_gcd_descent D5/S3/Arith/Covering/Erdos203TorusFibers.original_six_fibers D5/S3/Combinatorics/LatticeReturnsRecurrence.result"}
在环面组合铺砖、模覆盖纤维与格点游走模块中，以下三项定理成立：

1. **矩形环面换轴对称的最大公约数下降定理（`rectangular_torus_gcd_descent`）**：设 $n, m > 0$，$F : \mathbb{Z} \times \mathbb{Z} \to T$ 为 $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$ 上环面装饰的平面提升。若 $F$ 在某一换轴二面体作用（配以指定平移偏移）下与对 $F$ 施加标签映射 $\rho : T \to T$ 完全一致，则 $g = \gcd(n, m) > 0$，且存在正方形环面 $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$ 上的装饰，其平面提升与 $F$ 完全相等。
2. **二维环面六行公共核的平移模纤维基数公式（`original_six_fibers`）**：在二维周期环面 $\mathrm{Torus} = (\mathrm{ZMod}(\mathrm{period}))^2$ 的六行公共核子群 $\mathrm{sixTorus}$（指数 $\mathrm{sixTorus}.\mathrm{index} = 8640$，满足 $|\mathrm{sixTorus}| \cdot 8640 = \mathrm{period}^2$）上，对每一行参数 $r = \mathrm{rows}(i)$（$i \in \mathrm{Fin}(252)$）及最大公约数 $g = \gcd(r.e, \gcd(360 r.a, 228 r.a + 24 r.b))$，限制映射 $F$ 的像集大小恰为 $r.e / g$，且对任意平移基点 $t$ 与目标余数 $c \in \mathrm{ZMod}(r.e)$，平移纤维基数满足精确二值整除律：

   $$
   r.e \cdot 8640 \cdot \bigl|\{z \in \mathrm{sixTorus} \mid \mathrm{originalMap}_i(t + z) = c\}\bigr| = \begin{cases} \mathrm{period}^2 \cdot g, & \text{若 } g \mid (c - \mathrm{originalMap}_i(t)).\mathrm{val}, \\ 0, & \text{否则}. \end{cases}
   $$

3. **格点返回差序列的三项整系数递推方程（`LatticeReturnsRecurrence.result`）**：与格点往返游走相关的整数序列 $a_n := 4^n - \binom{2n}{n} \in \mathbb{Z}$ 对一切 $n \ge 2$ 恒满足二阶整系数线性齐次递推关系：

   $$
   n\, a_n + 2(3 - 4n)\, a_{n-1} + 8(2n - 3)\, a_{n-2} = 0.
   $$
:::

::: {.proof}
第 1 项（`rectangular_torus_gcd_descent`）利用换轴二面体作用将水平周期 $(n, 0)$ 与竖直周期 $(0, m)$ 互换搬运至两个坐标轴上，使每个坐标轴方向同时具备周期 $n$ 与 $m$；由整数加法子群的裴蜀整除闭性，两轴均以 $g = \gcd(n, m)$ 为基本周期，从而 $F$ 直接下降为 $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$ 上的正方形环面装饰。第 2 项（`original_six_fibers`）通过核子群 $\mathrm{sixTorus}$ 的指数关系 $|\mathrm{sixTorus}| \cdot 8640 = \mathrm{period}^2$ 及群同态基本定理，将平移纤维归结为仿射同余方程在循环商群（阶为 $r.e / g$）上的陪集计数：当目标偏差被 $g$ 整除时纤维基数恒等于核大小除以 $(r.e / g)$，否则为空集。第 3 项（`LatticeReturnsRecurrence.result`）利用中心二项式系数满足的一阶递推 $n \binom{2n}{n} = 2(2n - 1)\binom{2n-2}{n-1}$ 与指数项 $4^n = 4 \cdot 4^{n-1}$ 的消去算子 $(E - 4)\bigl(n E - 2(2n-1)\bigr)$，展开后直接验证对一切 $n \ge 2$ 恒等于零。完整证明由 Lean 内核检查。
:::

---

## 5.2.2 进位亏量三值定理、整值同一性与黄金双面桥接恒等式

在固定模数的环面步进（如模 $9$ 飞星或模 $60$ 甲子）内部，加法的余数只是在环面上作无亏量的刚体平移；然而一旦涉及跨尺度的进位累加（如历法中的置闰归并或黄金基数位归一化），两个规范展开式相加后必须通过进位与分裂重新归约为规范形式。

下面的定理集成了三项核心结论：第一（`deficit_three_valued`），对一切自然数加数 $v_1, v_2 \in \mathbb{N}$，归一化进位亏量 $c(v_1, v_2) = \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2)$ 严格取值于 $\{-1, 0, +1\}$；第二（`deficit_integer`），扩张亏量与共轭收缩亏量处处相等，其公共值必为嵌入实数域 $\mathbb{R}$ 的精确整数，且恒等于原始规范数位和的带号进位计数；第三（`golden_carry_deficit_bridge`），在黄金扩张面与共轭收缩面上，内部邻接与倍增恒等式同时成立，两面的亏量均等于该带号进位整数，且两面亏量之差除以 $\sqrt{5}$ 恒等于 $0$。

::: {.theorem #thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge title="进位亏量三值定理、整值带号进位恒等式与黄金双面桥接定理" lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S1/Deficit/DeficitInteger.deficit_integer D5/S1/Deficit/Carry/GoldenCarryDeficitBridge.golden_carry_deficit_bridge"}
在黄金进位亏量与双面桥接模块中，以下三项算术定理对一切自然数加数 $v_1, v_2 \in \mathbb{N}$ 成立：

1. **归一化进位亏量的三值封闭性（`deficit_three_valued`）**：对任意自然数 $v_1, v_2 \in \mathbb{N}$，归一化 $\beta$-亏量恒属于三元集合 $\{-1, 0, 1\}$：

   $$
   \beta(v_1) + \beta(v_2) - \beta(v_1 + v_2) \;\in\; \{-1,\, 0,\, 1\}.
   $$

2. **扩张与共轭收缩亏量的整值同一性（`deficit_integer`）**：对每一对自然数加数 $(v_1, v_2)$，其黄金扩张亏量与共轭收缩亏量完全相等，该公共值是嵌入 $\mathbb{R}$ 中的精确整数，且恒等于两者原始规范数位之和的带号进位计数（`carrySignedCount`）。
3. **黄金双面进位亏量桥接恒等式（`golden_carry_deficit_bridge`）**：对任意重写规则指标及自然数对 $(v_1, v_2)$，内部邻接归并恒等式与同位倍增分裂恒等式在黄金主扩张面与伽罗瓦共轭面上同时成立，两面的归一化亏量均等于带号进位整数，且两面亏量之差除以 $\sqrt{5}$ 恒等于 $0$。
:::

::: {.proof}
第 2 项（`deficit_integer`）与第 3 项（`golden_carry_deficit_bridge`）追踪原始数位相加后归约为规范齐肯多夫非相邻形式的每一步重写规则：由于黄金基 $\varphi$ 与其共轭根 $\bar{\varphi} = -\varphi^{-1}$ 均满足特征方程 $x^2 = x + 1$，每一次内部邻接进位 $F_k + F_{k+1} = F_{k+2}$ 与内部同位分裂 $2F_k = F_{k+1} + F_{k-2}$ 在两面上都严格保持多项式求值不变，唯有低位边界处的每次基本进位消解在两面上同步产生同一个整数偏移 $\pm 1$，故两面亏量恒等于带号进位计数整数，其差除以 $\sqrt{5}$ 恒为 $0$。第 1 项（`deficit_three_valued`）进一步证明该带号进位整数的绝对值严格小于 $2$，从而只能取值于 $\{-1, 0, 1\}$。完整证明由 Lean 内核检查。
:::

---

## 5.2.3 进位亏量的黄金相位三分法与固定模数不可判定性

既然进位亏量 $c(v_1, v_2)$ 永远只取 $-1, 0, +1$ 三个整数值，那么究竟是什么几何量在精确控制它取哪一个值？下面的定理给出了完整的充要分类（`carrySignedCount_phase_classifier`），并证明了一个深刻的反面定理（`carryCharge_not_determined_by_fixed_modulus`）：**没有任何固定模数 $m \ge 2$ 的周期同余系统能够单独决定进位亏量**！第 3 项（`carrySignedCount_eq_beattyDeficit`）把带号进位计数改写为黄金 Beatty 读数的加法余项，它是前两项的计算入口，也让下文算例中的每个亏量都可以用一行取整运算复核。

::: {.theorem #thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy title="带号进位计数的黄金相位三分法判据、固定模数不可判定定理与 Beatty 表示" lean="D5/S1/Deficit/ChargedCarryPath.carrySignedCount_phase_classifier D5/S1/Deficit/ChargedCarryPath.carryCharge_not_determined_by_fixed_modulus D5/S1/Deficit/ChargedCarryPath.carrySignedCount_eq_beattyDeficit"}
在带荷进位路径与相位分类模块中，以下三项定理成立：

1. **带号进位计数的黄金相位和三分法判据（`carrySignedCount_phase_classifier`）**：对任意两个自然数加数 $v_1, v_2 \in \mathbb{N}$，记其黄金相位分别为 $\theta(v_1), \theta(v_2)$，则带号进位计数 $c(v_1, v_2) \in \{-1, 0, +1\}$ 由相位和 $\Theta = \theta(v_1) + \theta(v_2)$ 按如下三条充要判据唯一决定：

   - $c(v_1, v_2) = +1 \;\Longleftrightarrow\; \theta(v_1) + \theta(v_2) < \varphi^{-1}$；
   - $c(v_1, v_2) = 0 \;\Longleftrightarrow\; \varphi^{-1} \le \theta(v_1) + \theta(v_2) < \varphi$；
   - $c(v_1, v_2) = -1 \;\Longleftrightarrow\; \varphi \le \theta(v_1) + \theta(v_2)$。

2. **带号进位荷对任意固定模数的不可判定性（`carryCharge_not_determined_by_fixed_modulus`）**：对任意固定的整数模数 $m \ge 2$，必存在两对自然数加数 $(v_1, v_2)$ 与 $(v_1', v_2')$，它们在两个分量上分别模 $m$ 同余（$v_1 \equiv v_1' \pmod m$ 且 $v_2 \equiv v_2' \pmod m$），但它们的带号进位计数却严格不同（$c(v_1, v_2) \neq c(v_1', v_2')$）。
3. **带号进位计数的黄金 Beatty 表示（`carrySignedCount_eq_beattyDeficit`）**：对任意 $v_1, v_2 \in \mathbb{N}$，两加数规范展开之和的带号进位计数等于 Beatty 读数的加法余项：

   $$
   c(v_1, v_2) = s(v_1) + s(v_2) - s(v_1 + v_2), \qquad s(v) = \lfloor (v + 1)\varphi \rfloor - 1.
   $$
:::

::: {.proof}
第 3 项（`carrySignedCount_eq_beattyDeficit`）由整值亏量恒等式 `deficit_integer` 与亏量的 Beatty 表示 `deficit_eq_beattyDeficit` 两式衔接而得。第 1 项（`carrySignedCount_phase_classifier`）先用第 3 项把带号进位计数换成 Beatty 余项，再作取整运算：记 $a_k = (v_k + 1)\varphi$，因 $a_1 + a_2 = (v_1 + v_2 + 1)\varphi + \varphi$，有 $c = \lfloor a_1 \rfloor + \lfloor a_2 \rfloor - \lfloor a_1 + a_2 - \varphi \rfloor - 1 = -\lfloor \theta(v_1) + \theta(v_2) - \varphi \rfloor - 1$。相位和落在 $[0, 2)$ 内，按 $\varphi^{-1} = \varphi - 1$ 与 $\varphi$ 两个阈值，这个取整分别等于 $-2$、$-1$、$0$，对应 $c = +1, 0, -1$。第 2 项（`carryCharge_not_determined_by_fixed_modulus`）利用 $\varphi$ 的无理性：$m$ 的倍数 $mn$ 的黄金相位在 $(0, 1)$ 中稠密，于是可取 $n$ 与 $n'$，使 $(1, mn)$ 的相位和小于 $\varphi^{-1}$，而 $(1, mn')$ 的相位和落在 $[\varphi^{-1}, \varphi)$ 中。两对加数分量模 $m$ 同余，带号进位计数却分别为 $+1$ 与 $0$。完整证明由 Lean 内核检查。
:::

这一定理深刻揭示了为什么在传统历法与数术中，任何固定周期的干支或九宫循环表（模 $m$ 同余系统）都必须辅以连续累积的余分相位与跨层级置闰规则：固定模数 $m$ 只能捕捉局部的周期位置，唯有相位和相对于黄金阈值 $\varphi^{-1}$ 与 $\varphi$ 的区间划分，才能完备决定跨尺度加法的三值进位荷。

---

## 5.2.4 算例审计：九宫飞星顺逆环面轨迹与洛书宫数进位亏量全表

我们在下面的算例中，手算验证九宫飞星的环面平移轨迹、矩形环面 GCD 周期下降、格点返回差序列的三项递推，以及洛书九宫数相加时的三值进位亏量与相位三分法判据。

::: {.example #ex-xuan-ch05-s02-taiyi-nine-palace-flight-and-carry-deficit-audit title="九宫飞星顺逆步进、矩形环面 GCD 下降与洛书九数齐肯多夫三值进位亏量手算审计"}
1. **九宫飞星（入中顺飞）环面步进与模 $15$ 幻和偏移**：
   按 [@def-xuan-ch05-s02-jiugong-torus-walk-and-golden-carry-deficit]（第 (1) 款），取七赤金星入中宫（$k_0 = 7$，顺飞 $\varepsilon = +1$），即对标准洛书每宫加 $7 - 5 = 2$（模 $9$ 取 $\{1,\dots,9\}$）：原洛书 `492 / 357 / 816` 变为飞星盘 `624 / 579 / 138`（中宫为 $7$，乾六宫飞入 $6+2=8$，兑七宫飞入 $7+2=9$，艮八宫飞入 $(8+2-1)\bmod 9 + 1 = 1$）。在模 $9$ 环面上，八条幻线的模 $9$ 之和恒为 $3 k_0 = 21 \equiv 3 \pmod 9$；而在整数加法下，由于数字 $1$（原艮八宫加 $2$ 逢九进一发生一次模 $9$ 折返亏量 $-9$）与数字 $2$（原离九宫加 $2$ 发生一次折返亏量 $-9$）分布在顶行、中列、底行、左列与反对角线上（右列 $4 + 9 + 8 = 21$ 不含折返宫），各线整数和精确等于 $15 + 3\times 2 - 9 \times (\text{折返宫数}) \in \{21, 12\}$。
2. **矩形环面换轴对称的 GCD 下降与格点返回递推手算核验**：

   - 由 [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]（第 (1) 款），若在“十天干 $\times$ 十二地支”矩形环面 $\mathrm{ZMod}(10) \times \mathrm{ZMod}(12)$ 上构造一幅关于主对角线反射 $(x, y) \mapsto (y, x)$ 不变的铺砖图案 $F$，则水平周期 $10$ 与竖直周期 $12$ 同时作用于两轴，最小正周期立即下降为 $g = \gcd(10, 12) = 2$（仅剩阴阳奇偶 $2 \times 2$ 棋盘格）；若在“九宫 $9 \times$ 五行 $5$”矩形环面上要求换轴对称，则因 $\gcd(9, 5) = 1$，图案必坍缩为 $1 \times 1$ 的单色常数。
   - 由 [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]（第 (2) 款），在二维环面六行公共核 $\mathrm{sixTorus}$ 上，当目标余数偏移 $(c - \mathrm{originalMap}_i(t)).\mathrm{val}$ 被最大公约数 $g$ 整除时，平移模纤维基数恒为 $\frac{\mathrm{period}^2 \cdot g}{8640 \cdot r.e}$，否则严格为 $0$。
   - 由 [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]（第 (3) 款），计算格点返回差序列 $a_n = 4^n - \binom{2n}{n}$ 的前四项：

     $$
     a_0 = 1 - 1 = 0,\qquad a_1 = 4 - 2 = 2,\qquad a_2 = 16 - 6 = 10,\qquad a_3 = 64 - 20 = 44.
     $$

     代入 $n = 2$ 的递推式：$2 a_2 + 2(3 - 8)a_1 + 8(4 - 3)a_0 = 2(10) - 10(2) + 8(0) = 20 - 20 = 0$；代入 $n = 3$ 的递推式：$3 a_3 + 2(3 - 12)a_2 + 8(6 - 3)a_1 = 3(44) - 18(10) + 24(2) = 132 - 180 + 48 = 0$，精确吻合！

3. **洛书宫数在齐肯多夫黄金基下的三值进位亏量手算表**：
   以斐波那契位权 $(F_2, F_3, F_4, F_5, F_6) = (1, 2, 3, 5, 8)$ 写出洛书宫数的规范非相邻表示：$1 = F_2$，$2 = F_3$，$3 = F_4$，$4 = F_4 + F_2$，$5 = F_5$，$6 = F_5 + F_2$，$7 = F_5 + F_3$，$8 = F_6$，$9 = F_6 + F_2$。在黄金权重 $\beta$ 下，内部邻接归并 $F_k + F_{k+1} \to F_{k+2}$ 与内部同位分裂 $2F_k \to F_{k+1} + F_{k-2}$（$k \ge 4$）都不改变价值（因 $\varphi^k + \varphi^{k+1} = \varphi^{k+2}$，$2\varphi^k = \varphi^{k+1} + \varphi^{k-2}$）；只有底部两条规则带荷：$2F_2 \to F_3$ 记 $+1$（$2\varphi^2 - \varphi^3 = 1$），$2F_3 \to F_4 + F_2$ 记 $-1$（$2\varphi^3 - \varphi^4 - \varphi^2 = -1$）。据此审计代表性宫数对（对应 [@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge] 与 [@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy]），末列用第 3 项的 Beatty 余项与第 1 项的相位和复核（`NUM`）：

   | 加数对 $(v_1, v_2)$ | 齐肯多夫规范展开 $(Z(v_1),\, Z(v_2))$ | 原始叠加与进位／分裂归约过程 | 和数规范展开 $Z(v_1+v_2)$ | 带荷的底部规则 | 亏量 $c$；相位和 $\theta(v_1) + \theta(v_2)$ |
   | :---: | :--- | :--- | :--- | :--- | :---: |
   | **$(2, 3)$**（坤二 $+$ 震三） | $F_3 + F_4$ | 内部邻接归并：$F_3 + F_4 \to F_5$ | $Z(5) = F_5$ | 无 | **$0$**；$\approx 1.326$ |
   | **$(1, 5)$**（坎一 $+$ 中五） | $F_2 + F_5$ | 无相邻冲突，直接并列 | $Z(6) = F_5 + F_2$ | 无 | **$0$**；$\approx 0.944$ |
   | **$(3, 3)$**（震三自加） | $F_4 + F_4 = 2F_4$ | 内部同位分裂：$2F_4 \to F_5 + F_2$ | $Z(6) = F_5 + F_2$ | 无 | **$0$**；$\approx 0.944$ |
   | **$(4, 6)$**（巽四 $+$ 乾六） | $(F_4+F_2) + (F_5+F_2)$ | $2F_2 \to F_3$，$F_3 + F_4 \to F_5$，$2F_5 \to F_6 + F_3$ | $Z(10) = F_6 + F_3$ | $2F_2 \to F_3$ 一次 | **$+1$**；$\approx 0.416$ |
   | **$(7, 8)$**（兑七 $+$ 艮八） | $(F_5+F_3) + F_6$ | 内部邻接归并：$F_5 + F_6 \to F_7$ | $Z(15) = F_7 + F_3$ | 无 | **$0$**；$\approx 1.507$ |
   | **$(1, 1)$**（坎一自加） | $F_2 + F_2 = 2F_2$ | 底部进位：$2F_2 \to F_3$ | $Z(2) = F_3$ | $2F_2 \to F_3$ 一次 | **$+1$**；$\approx 0.472$ |
   | **$(2, 2)$**（坤二自加） | $F_3 + F_3 = 2F_3$ | 底部分裂：$2F_3 \to F_4 + F_2$ | $Z(4) = F_4 + F_2$ | $2F_3 \to F_4 + F_2$ 一次 | **$-1$**；$\approx 1.708$ |

   以 $(4, 6)$ 为例：Beatty 读数 $s(4) = \lfloor 5\varphi \rfloor - 1 = 7$，$s(6) = \lfloor 7\varphi \rfloor - 1 = 10$，$s(10) = \lfloor 11\varphi \rfloor - 1 = 16$，余项 $7 + 10 - 16 = 1$；相位和 $0.090 + 0.326 \approx 0.416 < \varphi^{-1} \approx 0.618$，同样给出 $+1$。凑成洛书幻和 $15 = F_7 + F_3$ 的组合 $(7, 8)$ 说明，位权从三项收缩为两项的归并若完全发生在内部，亏量仍为 $0$；亏量的正负只由底部规则决定，并且无论加数如何选取都落在 $\{-1, 0, +1\}$ 之内。
:::

::: {.remark #rem-xuan-ch05-s02-qianzaodu-calendrical-intercalation-and-torus-tilings title="文献考据：太乙九宫巡行、古历置闰“盈缩消长”与现代环面组合学"}
东汉郑玄注《易纬·乾凿度》所详述的“太一下行九宫”与唐代《黄帝阴符经》遁甲九宫飞布，是中国数学史上最早在有限二维网格 $\mathrm{ZMod}(3) \times \mathrm{ZMod}(3)$ 上构造的分段仿射动力系统；而在传统天文历法（如汉《太初历》、唐《大衍历》、元郭守敬《授时历》）中，固定周期的干支环面步进（平气平朔）必须与跨尺度的余分进位及盈缩置闰（每隔若干周期触发一次 $\{-1, 0, +1\}$ 式的闰月或气差修正）耦合运作。本节的 [@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]、[@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge] 与 [@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy] 从数学上阐明了这两套机制的互补本质：固定模数的环面几何受制于最大公约数周期下降律，而跨尺度的进位亏量虽然无法由任何固定模数同余表决定（`carryCharge_not_determined_by_fixed_modulus`），却由连续黄金相位区间精确锁定在 $\{-1, 0, +1\}$ 三个离散层级之内。
:::
