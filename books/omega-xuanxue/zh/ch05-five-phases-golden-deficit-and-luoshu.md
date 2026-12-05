# 第五章 九宫洛书、环面铺砖与进位亏量：三阶幻方对称、矩形环面最大公约数下降与三值进位亏量

> *“九宫之义，法以灵龟：二四为肩，六八为足，左三右七，戴九履一，五居中央。”* —— 北周·甄鸾《数术记遗》注

在前四章中，我们依次确立了太极两仪的原子否定与对合横截、八卦与六十四卦在布尔超立方体 $\mathbb{F}_2^6$ 上的离散对称与异或三角形循环、五行生克在 $\mathbb{Z}_5$ 上的双哈密顿圈自同构共轭，以及十天干十二地支在六十甲子历法中的斜积周期与中国剩余容错编码。当中国古典象数学把“五行之枢（$5$）”与“八方之位（$8$）”投射到二维空间方阵时，便诞生了先秦《大戴礼记·明堂》与汉唐九宫算术中最著名的组合结构——**九宫洛书**（三阶正规幻方）。

围绕九宫洛书与二维周期方格，三个核心的代数与组合设计问题自然浮现：

1. **三阶幻方的仿射分解与二面体对称群 $D_4$**：为什么以 $5$ 为中宫、纵横与主对角线八线之和皆为 $15$ 的三阶正规幻方在刚体旋转与反射下本质唯一（恰好衍生出 $8$ 种等价方位图）？当把九宫格提升为三元有限域仿射平面 $\mathbb{F}_3^2$ 时，为什么它的保线对称群会从满仿射群缩减为 $8$ 阶二面体群 $D_4$（同构于 $B_2$ 型外尔群）？
2. **矩形环面铺砖的最大公约数下降与 $B_2$ 超立方体区间**：在更一般的二维周期方格（矩形环面 $\mathrm{ZMod}(n) \times \mathrm{ZMod}(m)$）上，一旦图案具备坐标轴互换类的二面体对称（$90^\circ$ 旋转或对角线反射），其周期晶格如何刚性退化为边长 $\gcd(n,m)$ 的正方形环面？而同样在 $8$ 阶二面体群（$B_2$ 型考克斯特系统）中，为什么一个同构于布尔超立方体的布鲁哈特（Bruhat）区间却不存在单射的埃莱克（Elek）幻字（magic word）参数化？
3. **跨尺度递推中的进位亏量与长除法余数守恒**：当离散算术从固定模数的周期方格迈向跨尺度进位与分数展开时，为什么黄金基加法的归一化 $\beta$-进位亏量永远被严格锁定在 $\{-1, 0, +1\}$ 三个离散值之内，而任意基数长除法的前缀与余数又满足怎样的精确守恒恒等式？

本章将九宫洛书的正交拉丁方分解、矩形环面最大公约数下降定理（`rectangular_torus_gcd_descent`）、$B_2$ 型考克斯特超立方体对埃莱克幻字逆命题的反驳（`ElekMagicWordConverseRefutation.result`），以及黄金加法三值进位亏量定理（`deficit_three_valued`）与长除法前缀—余数不变量（`long_division_invariant`）融为一炉，揭示古典九宫象数与现代组合代数之间的严格对应。

::: {.film src="luoshu-torus"}
讲解视频：洛书每条线和为 15，是因为减 1 后拆成两个三进制拉丁方；粘成环面后四条绕回的斜线和为 6、24、12、18，穷举 $9!$ 种排法恰得洛书的 8 种旋转与翻转；再看横向周期 10、纵向周期 12 的图案如何在换轴对称下降到 $\gcd(10, 12) = 2$（[@thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic]）。九宫方位与卦名只是文化诠释，不是数学。
:::

在本章接下来的两个专题分节中，我们将进一步展开这套二维组合与跨尺度进位体系：在 [5.1 戴九履一左三右七：洛书三阶幻方、三阶仿射平面与二面体群对称](ch05-s01-luoshu-affine-plane-ag23-and-dihedral-symmetries.md) 中，我们从秩 $3$ 拟阵的三元势空间求值双射与零和共线判据（[@thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line]）出发，证明三元仿射共线族的循环纤维提升定理与九宫仿射平面 $\operatorname{AG}(2,3)$ 的整系数提升阻碍循环因子分解（[@thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction]），并建立九宫四正曼哈顿邻接与四维王步邻接的 $45^\circ$ 仿射旋转对偶及路径强积等价定理（[@thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product]）；在 [5.2 九宫飞星环面步进、矩形环面铺砖最大公约数下降与进位亏量三值定理](ch05-s02-torus-tiling-gcd-descent-and-three-valued-carry-deficit.md) 中，我们将九宫飞星轨迹推广至矩形环面最大公约数下降、二维环面六行公共核模覆盖纤维与格点返回递推（[@thm-xuan-ch05-s02-torus-gcd-descent-and-modular-fibers]），进而证明黄金进位亏量的三值封闭性、整值带号进位计数同一性与双面桥接恒等式（[@thm-xuan-ch05-s02-three-valued-integer-carry-deficit-and-bridge]），以及带号进位荷的黄金相位三分法判据与固定模数不可判定性定理（[@thm-xuan-ch05-s02-carry-phase-classifier-and-modulus-indeterminacy]）。

---

## 5.1 九宫洛书与 $\mathbb{F}_3^2$ 仿射平面：正交拉丁方分解与 $D_4$ 二面体对称

在古典《大戴礼记·明堂》（“二九四，七五三，六一八”）与《数术记遗》记载的洛书九宫方阵中，$1$ 至 $9$ 九个自然数排成如下 $3 \times 3$ 矩阵：

$$
\mathbf{L}_{\text{洛书}} = \begin{pmatrix} 4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6 \end{pmatrix}.
$$

这一方阵具有三项基本的代数结构性质：

1. **中宫定五与对顶合十（中心反演不变性）**：方阵几何中心固定为 $L_{0,0} = 5$（以 $i, j \in \{-1, 0, +1\} \cong \mathbb{F}_3$ 标记中心化行列坐标）。任意一对关于中心 $(0,0)$ 对称的宫位之和恒等于 $10 = 2 \times 5$：
   $$
   L_{i,j} + L_{-i,-j} = 10 \quad\Longleftrightarrow\quad (L_{i,j} - 5) + (L_{-i,-j} - 5) = 0,
   $$
   即中心偏差矩阵 $\Delta\mathbf{L} := \mathbf{L}_{\text{洛书}} - 5\mathbf{J}_3 = \begin{pmatrix}-1 & +4 & -3 \\ -2 & 0 & +2 \\ +3 & -4 & +1\end{pmatrix}$ 在二维中心反演 $(i,j) \mapsto (-i,-j)$ 下是严格奇对称（反对称）的。
2. **三进制正交拉丁方分解与 $\mathbb{F}_3^2$ 仿射线性编码**：将九宫数减去 $1$ 化为 $0 \sim 8$ 的三进制双位整数 $\mathbf{L}_{\text{洛书}} - \mathbf{J}_3 = 3\mathbf{A} + \mathbf{B}$（其中高位三进制数字矩阵 $\mathbf{A}$ 与低位三进制数字矩阵 $\mathbf{B}$ 的元素均取值于 $\{0, 1, 2\} \cong \mathbb{F}_3$）：
   $$
   \mathbf{L}_{\text{洛书}} - \mathbf{J}_3 = \begin{pmatrix} 3 & 8 & 1 \\ 2 & 4 & 6 \\ 7 & 0 & 5 \end{pmatrix} = 3\begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 2 & 1 \\ 2 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix} = 3\mathbf{A} + \mathbf{B}.
   $$
   在中心坐标 $(i,j) \in \mathbb{F}_3^2$ 下（$i$ 为行偏移，上行 $i = -1$；$j$ 为列偏移，左列 $j = -1$），高位阵与低位阵恰好是 $\mathbb{F}_3^2$ 上的两个正交仿射线性泛函：$A_{i,j} \equiv 1 - i + j \pmod 3$，$B_{i,j} \equiv 1 - i - j \pmod 3$。由于行列式 $\det\begin{pmatrix}-1 & 1 \\ -1 & -1\end{pmatrix} = 2 \equiv -1 \neq 0 \pmod 3$，映射 $(i,j) \mapsto (A_{i,j}, B_{i,j})$ 是 $\mathbb{F}_3^2 \to \mathbb{F}_3^2$ 的仿射双射，故 $\mathbf{A}$ 与 $\mathbf{B}$ 构成一对**正交三阶拉丁方（Graeco-Latin Square）**：每行、每列均恰好遍历 $\{0,1,2\}$ 各一次（和为 $0+1+2=3$）；在两条主对角线上，一个阵遍历 $\{0,1,2\}$，另一个阵取常值 $1$（主对角线上 $A \equiv 1$，反对角线上 $B \equiv 1$），三元和同样为 $3$。从而洛书八线之和恒为 $3\times 3 + 3 + 3\times 1 = 15$（`NUM`）！同时，由第四章的**中国剩余定理双射**（`chinese_remainder_bijective`），模 $15 = 3 \times 5$ 的环同构 $\mathrm{ZMod}(15) \cong \mathrm{ZMod}(3) \times \mathrm{ZMod}(5)$ 将洛书九数唯一编码为九个互异的二元剩余坐标，且每一条幻线之和 $15 \mapsto (0,0)$ 在模 $3$ 与模 $5$ 双通道上同时归零。
3. **从仿射平面 $\mathbb{F}_3^2$ 到正方形二面体群 $D_4$ 的对称破缺**：虽然有限仿射平面 $\mathbb{F}_3^2$ 总共有 $12$ 条仿射直线（$3$ 行、$3$ 列、$2$ 条主对角线以及 $4$ 条折返环绕的泛对角线），但在整数加法（不模 $3$）下，那 $4$ 条环绕泛对角线的三数之和并不等于 $15$（分别为 $24$、$6$、$18$、$12$）。因此，保持洛书 $8$ 条幻线之和恒为 $15$ 的网格对称变换，不能包含任意的 $\mathbb{F}_3^2$ 环面平移，而必须固定中宫 $(0,0)$ 并保持两条主对角线集合 $\{i=j\} \cup \{i=-j\}$ 不变——这恰好将对称群精确收缩为正方形的 **$8$ 阶二面体群 $D_4$**（$4$ 个旋转与 $4$ 个反射），给出洛书的 $8$ 种刚体等价形态。三阶正规幻方在 $D_4$ 作用下唯一，即全部三阶正规幻方恰是这 $8$ 种，属文献结果，未在本书形式化。

我们将洛书九宫的方位、后天八卦配属、中心化坐标 $(i,j)$、三进制正交拉丁坐标 $(A_{i,j}, B_{i,j}) \in \mathbb{F}_3^2$ 以及模 $15$ 中国剩余坐标 $(x \bmod 3, x \bmod 5)$ 汇总如下：

| 洛书宫数 $L_{i,j}$ | 九宫方位与后天八卦 | 中心坐标 $(i, j)$ | 中心偏差 $L_{i,j}-5$ | 正交拉丁对 $(A_{i,j}, B_{i,j})$ | 模 15 剩余对 $(L\bmod 3, L\bmod 5)$ | 对顶宫位与合十校验 |
| :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **$1$** | 北方·坎一宫（水） | $(+1, 0)$ | $-4$ | $(0,\, 0)$ | $(1,\, 1)$ | 对顶离九（$1+9=10$） |
| **$2$** | 西南·坤二宫（土） | $(-1, +1)$ | $-3$ | $(0,\, 1)$ | $(2,\, 2)$ | 对顶艮八（$2+8=10$） |
| **$3$** | 东方·震三宫（木） | $(0, -1)$ | $-2$ | $(0,\, 2)$ | $(0,\, 3)$ | 对顶兑七（$3+7=10$） |
| **$4$** | 东南·巽四宫（木） | $(-1, -1)$ | $-1$ | $(1,\, 0)$ | $(1,\, 4)$ | 对顶乾六（$4+6=10$） |
| **$5$** | 中央·中五宫（土） | $(0, 0)$ | $0$ | $(1,\, 1)$ | $(2,\, 0)$ | 中枢自对偶（$5+5=10$） |
| **$6$** | 西北·乾六宫（金） | $(+1, +1)$ | $+1$ | $(1,\, 2)$ | $(0,\, 1)$ | 对顶巽四（$6+4=10$） |
| **$7$** | 西方·兑七宫（金） | $(0, +1)$ | $+2$ | $(2,\, 0)$ | $(1,\, 2)$ | 对顶震三（$7+3=10$） |
| **$8$** | 东北·艮八宫（土） | $(+1, -1)$ | $+3$ | $(2,\, 1)$ | $(2,\, 3)$ | 对顶坤二（$8+2=10$） |
| **$9$** | 南方·离九宫（火） | $(-1, 0)$ | $+4$ | $(2,\, 2)$ | $(0,\, 4)$ | 对顶坎一（$9+1=10$） |

---

## 5.2 矩形环面最大公约数下降与 $B_2$ 型考克斯特超立方体的幻字反例

当我们把九宫方格的二面体对称性推广到任意周期网格与有限反射群（考克斯特群）时，离散几何展现出两条深刻的刚性定理：

- **矩形环面铺砖的最大公约数（GCD）周期下降**：设二维整数格 $\mathbb{Z} \times \mathbb{Z}$ 上的着色或铺砖图案 $F : \mathbb{Z} \times \mathbb{Z} \to T$ 来自一个 $n \times m$ 矩形环面 $f : \mathrm{ZMod}(n) \times \mathrm{ZMod}(m) \to T$（即水平周期为 $n$、竖直周期为 $m$）。如果该图案在某一个**交换横纵坐标轴的二面体右作用** $a \in \mathrm{RightAction}$（即 $90^\circ$ 旋转 `r`、$270^\circ$ 旋转 `r3` 或两条对角线反射 `rf`、`r3f`，它们正是 $D_4$ 中不属于保轴子群 $\mathbb{Z}_2 \times \mathbb{Z}_2$ 的四个换轴元素）配合平移与色置换 $\rho : T \to T$ 下保持不变，那么原本沿 $x$ 轴的周期 $n$ 必然被搬运到 $y$ 轴上，原本沿 $y$ 轴的周期 $m$ 必然被搬运到 $x$ 轴上！于是两个坐标轴方向同时拥有周期 $n$ 与 $m$，由裴蜀（Bézout）整除性质，两个轴向的最小公共周期立即下降为最大公约数 $g = \gcd(n, m)$，整幅图案平面等价于 $g \times g$ 正方形环面上的铺砖！特别地，若 $\gcd(n,m)=1$（如天干 $10$ 或五行 $5$ 与三才 $3$ 的互素网格），任何试图强加对角反射或 $90^\circ$ 旋转对称的周期着色都必然坍缩为 $1 \times 1$ 的常数单色图案。
- **$B_2$ 型考克斯特群（$D_4$）中的超立方体布鲁哈特区间与埃莱克幻字反例**：在考克斯特群（Coxeter group）理论中，$8$ 阶二面体群 $D_4$ 恰为 $B_2$ 型（即 $I_2(4)$ 型）考克斯特系统，由两个单反射 $s_0, s_1$ 生成（满足 $(s_0 s_1)^4 = 1$）。加博尔·埃莱克（Gábor Elek）曾证明：若布鲁哈特偏序（Bruhat order）下的区间 $[u, v]$ 拥有一个“幻字”（Magic Word，即顶部元素 $v$ 的某个约化字 $Q$，使得删除 $Q$ 中若干字母的布尔掩码子字与区间 $[u,v]$ 内的元素构成双射并保持包含偏序），则该区间必同构于布尔超立方体格。人们自然会问其**逆命题**是否成立：**只要一个布鲁哈特区间同构于布尔超立方体，它就一定存在幻字编码吗？** 在 $B_2 \cong D_4$ 中，从单反射 $s_2 = s_0$ 到长度 $3$ 元素 $w_2 = s_0 s_1 s_0$ 的区间 $[s_2, w_2]$ 恰好包含 $4$ 个元素，其偏序结构与二维布尔超立方体 $\{0,1\}^2$ 完全同构；然而，顶部元素 $w_2$ 只有唯一一个长度 $3$ 的约化字 $Q = [0, 1, 0]$，而在该字上，掩码 $[\mathrm{true}, \mathrm{false}, \mathrm{false}]$（保留首字母 $s_0$）与掩码 $[\mathrm{false}, \mathrm{false}, \mathrm{true}]$（保留末字母 $s_0$）乘积皆等于底部元素 $s_0$（发生双射碰撞）！因此 $[s_2, w_2]$ 虽为超立方体，却不存在任何幻字，一举否证了埃莱克定理的逆命题。

我们将洛书仿射拉丁分解、矩形环面铺砖以及考克斯特幻字结构统一为如下定义，并给出严格的形式化定理。

::: {#def-xuan-ch05-loshu-affine-plane-and-torus-tiling .definition title="九宫洛书仿射拉丁方分解、矩形环面换轴对称与考克斯特幻字区间"}
（**MODEL**）在二维周期网格与有限反射群组合学中，定义以下三项核心结构：

1. **三阶洛书幻方的 $\mathbb{F}_3^2$ 正交拉丁分解**：在中心化坐标 $i, j \in \{-1, 0, +1\} \cong \mathbb{F}_3$ 下，定义三阶洛书矩阵 $L_{i,j} := 3 A_{i,j} + B_{i,j} + 1$，其中（$i$ 为行偏移、上行取 $-1$，$j$ 为列偏移、左列取 $-1$）高位拉丁方 $A_{i,j} = (1 - i + j) \bmod 3$ 与低位拉丁方 $B_{i,j} = (1 - i - j) \bmod 3$ 为 $\mathbb{F}_3^2$ 上的正交线性拉丁方，其保八线幻和（$S = 15$）的网格对称群为 $8$ 阶二面体群 $D_4$。
2. **矩形环面平面提升（`PlaneLift`）与换轴右作用（`RightAction`）**：对正整数 $n, m > 0$ 与环面着色 $f : \mathrm{ZMod}(n) \to \mathrm{ZMod}(m) \to T$，其整数平面提升定义为 $F(x,y) = f(x \bmod n, y \bmod m)$，周期格为 $\mathrm{Period}(F) := \{p \in \mathbb{Z}^2 : \forall z,\, F(z + p) = F(z)\}$。换轴线性作用 $\mathrm{linear}(a) : \mathbb{Z}^2 \to \mathbb{Z}^2$（$a \in \{\mathrm{r}, \mathrm{r3}, \mathrm{rf}, \mathrm{r3f}\}$）将 $(x,y)$ 映射为 $(\pm y, \pm x)$。
3. **考克斯特布鲁哈特超立方体区间与幻字（`MagicFor`）**：在考克斯特系统 $\mathrm{cs}$ 中，若区间 $[u, w] = \{x : \mathrm{BruhatLE}(\mathrm{cs}, u, x) \wedge \mathrm{BruhatLE}(\mathrm{cs}, x, w)\}$ 与布尔子集格同构，则称其满足 $\mathrm{IsHypercube}(\mathrm{cs}, u, w)$；若存在 $w$ 的约化字 $Q$，其子字保留掩码映射在 $[u, w]$ 上诱导出保序双射，则称 $Q$ 为该区间的幻字 $\mathrm{MagicFor}(\mathrm{cs}, u, w, Q)$。
:::

::: {#thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic .theorem lean="D5/S3/Combinatorics/TorusTilings/KageyKeehnRectangularTorus.rectangular_torus_gcd_descent D5/S3/FiniteGroups/CoxeterMagic/ElekMagicWordConverseRefutation.result" title="矩形环面换轴对称的最大公约数下降定理与 B₂ 超立方体幻字逆命题反例"}
在环面组合铺砖与有限考克斯特群模块中，以下两项定理成立：

1. **矩形环面着色的最大公约数下降定理（`rectangular_torus_gcd_descent`）**：设 $n, m > 0$，矩形环面着色 $f : \mathrm{ZMod}(n) \to \mathrm{ZMod}(m) \to T$ 的平面提升为 $F : \mathbb{Z} \times \mathbb{Z} \to T$（满足 $\forall x, y,\, F(x,y) = f(x \bmod n, y \bmod m)$）。若存在换轴二面体作用 $a \in \mathrm{RightAction}$、格平移 $\mathrm{shift}, \mathrm{center} \in \mathbb{Z} \times \mathbb{Z}$ 及色变换 $\rho : T \to T$，使得对一切 $z \in \mathbb{Z} \times \mathbb{Z}$ 恒有
   $$
   F\bigl(\mathrm{linear}(a)(z + \mathrm{shift}) + \mathrm{center}\bigr) = \rho(F(z)),
   $$
   则必存在边长为 $g = \gcd(n, m) > 0$ 的正方形环面着色 $H : \mathrm{ZMod}(g) \to \mathrm{ZMod}(g) \to T$，使得 $F$ 与 $\mathrm{PlaneLift}(H)$ 平面等价（$\mathrm{PlaneEquivalent}(F, \mathrm{PlaneLift}(H))$）。
2. **$B_2$ 型布鲁哈特超立方体区间对埃莱克幻字逆命题的反驳（`ElekMagicWordConverseRefutation.result`）**：在源自嘉当矩阵（$\mathrm{CartanOrigin}$）的 $B_2 \cong I_2(4)$ 型考克斯特系统 $\mathrm{cs}_2$ 中，区间 $[s_2, w_2]$（其中 $s_2 = s_0$，$w_2 = s_0 s_1 s_0$）满足 $\mathrm{BruhatLE}(\mathrm{cs}_2, s_2, w_2)$ 且同构于布尔超立方体 $\mathrm{IsHypercube}(\mathrm{cs}_2, s_2, w_2)$，但不存在任何约化字 $Q$ 满足 $\mathrm{MagicFor}(\mathrm{cs}_2, s_2, w_2, Q)$；从而埃莱克幻字逆命题不成立（$\neg\mathrm{claim}$）。
:::

::: proof
第 1 项中，由 $F$ 为 $f$ 的提升知 $((n,0)) \in \mathrm{Period}(F)$ 且 $((0,m)) \in \mathrm{Period}(F)$。利用对称方程 $F(\mathrm{linear}(a)(z+\mathrm{shift})+\mathrm{center}) = \rho(F(z))$ 及 $\mathrm{linear}(a)$ 的满射可加性，周期向量 $p \in \mathrm{Period}(F)$ 经 $\mathrm{linear}(a)$ 作用后仍属于 $\mathrm{Period}(F)$（`transport_period`）。因 $a \in \mathrm{RightAction}$ 交换横纵坐标并仅附带符号 $\pm 1$，故将 $((n,0))$ 搬运为 $((0,n)) \in \mathrm{Period}(F)$，将 $((0,m))$ 搬运为 $((m,0)) \in \mathrm{Period}(F)$。在加法子群 $\mathrm{Period}(F)$ 中，同一轴向上同时具有周期 $n$ 与 $m$ 蕴含其最大公约数 $((g,0)) \in \mathrm{Period}(F)$ 与 $((0,g)) \in \mathrm{Period}(F)$（$g = \gcd(n,m)$，`gcd_axis_periods`），故 $F$ 穿过 $\mathrm{ZMod}(g) \times \mathrm{ZMod}(g)$ 商映射唯一分解为正方形环面着色 $H$。第 2 项中，在 $I_2(4)$ 二面体表示下证明 $w_2 = s_0 s_1 s_0$ 的长度恰为 $3$ 且具有唯一约化字 $Q = [0, 1, 0]$（`length_and_unique_reduced`）；枚举 $[s_2, w_2]$ 的 $4$ 个元素 $\{s_0,\, s_0 s_1,\, s_1 s_0,\, s_0 s_1 s_0\}$ 证明其布鲁哈特偏序与二维超立方体 $\mathcal{P}(\mathrm{Fin}\,2)$ 保序同构（`b2Cube_order`）；但对唯一约化字 $[0,1,0]$，两个不同的单字母保留掩码 $[\mathrm{true},\mathrm{false},\mathrm{false}]$ 与 $[\mathrm{false},\mathrm{false},\mathrm{true}]$ 均求值为 $s_0$（`collision`），破坏了幻字所需的掩码单射性，从而证伪逆命题。完整证明由 Lean 内核检查。
:::

---

## 5.3 黄金加法三值进位亏量与循环长除法余数守恒律

在古典九宫与五行数术中，除了固定模数下的周期循环外，还包含两类基本的算术递推机制：一是相邻层级的归并进位与借位消长（“损有余而补不足”），二是整数相除产生余数并在固定基数下周流循环（如古历法中的气朔余分与循环小数展开）。

这两类算术过程在形式化内核中分别对应两条零歧义的守恒定律：

1. **齐肯多夫（Zeckendorf）黄金加法的三值进位亏量定理（`deficit_three_valued`）**：在以斐波那契递推 $\beta^2 = \beta + 1$（黄金比例基底，判别式 $\Delta = 5$）定义的规范非相邻二进制（齐肯多夫表示，严禁相邻两位同时为 $1$）中，任意自然数 $v \in \mathbb{N}$ 具有唯一的非零位权计数。当两个自然数 $v_1, v_2 \in \mathbb{N}$ 相加并经由进位归约 $F_k + F_{k+1} = F_{k+2}$ 与同位分裂 $2F_k = F_{k+1} + F_{k-2}$ 恢复规范形式时，尽管理论上进位波可以沿位串双向级联任意多步，但内核定义的**归一化 $\beta$-进位亏量 $\mathrm{deficit}(v_1, v_2)$ 永远只取 $-1, 0, +1$ 三个离散值**！这一严格的三值有界性表明，黄金递推基底下的加法相互作用具有内禀的局部涨落封顶机制（归并减一 $-1$、守恒持平 $0$、分裂增一 $+1$），绝不会发生失控的高阶亏量发散。
2. **任意基数长除法的前缀—余数精确守恒不变量（`long_division_invariant`）**：对任意进位基数 $b \in \mathbb{N}$、被除数 $p \in \mathbb{N}$ 与除数 $q \in \mathbb{N}$，在展开至第 $n$ 步时，商前缀整数 $\mathrm{longDivisionPrefix}(b, p, q, n)$ 与第 $n$ 步余数 $\mathrm{remainder}(b, p, q, n)$ 恒满足恒等式：
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
   每推进一位（$n \to n+1$），上一拍的余数 $r_n$ 被放大 $b$ 倍，随即由欧几里得带余除法精确拆分为新商位 $d_{n+1} = \lfloor b r_n / q \rfloor$ 与新余数 $r_{n+1} = (b r_n) \bmod q$，毫厘不爽地守恒于总尺度 $b^n p$。

::: {#thm-xuan-ch05-three-valued-carry-deficit-and-division .theorem lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant D5/S3/Arith/RepeatingDecimal/RepeatingDecimalPeriodOrder.remainder_periodic_iff D5/S3/Arith/RepeatingDecimal/RepeatingDecimalPeriodOrder.digit_periodic_iff" title="黄金加法三值进位亏量定律、长除法前缀—余数精确守恒与循环节精确周期定理"}
在离散进位亏量与有理数循环展开模块中，以下三项算术定理成立：

1. **黄金进位亏量的三值封闭定律（`deficit_three_valued`）**：对任意两个自然数 $v_1, v_2 \in \mathbb{N}$，其归一化黄金加法进位亏量函数 $\mathrm{deficit}(v_1, v_2) \in \mathbb{Z}$ 恒取值于三元集 $\{-1, 0, 1\}$：
   $$
   \forall\, v_1, v_2 \in \mathbb{N},\qquad \mathrm{deficit}(v_1, v_2) = -1 \;\lor\; \mathrm{deficit}(v_1, v_2) = 0 \;\lor\; \mathrm{deficit}(v_1, v_2) = 1.
   $$
2. **长除法商前缀与余数守恒不变量（`long_division_invariant`）**：对任意进位基数 $b \in \mathbb{N}$、被除数 $p \in \mathbb{N}$、除数 $q \in \mathbb{N}$ 及展开步数 $n \in \mathbb{N}$，$n$ 步商前缀 $\mathrm{longDivisionPrefix}(b, p, q, n)$ 与第 $n$ 步余数 $\mathrm{remainder}(b, p, q, n)$ 恒满足：
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
3. **余数流与数字流的精确周期（`remainder_periodic_iff`、`digit_periodic_iff`）**：对任意 $b, p, q, k \in \mathbb{N}$，若 $p < q$，记 $m = q / \gcd(p, q)$，$\operatorname{ord}_m(b)$ 为 $b$ 在 $\mathbb{Z}/m\mathbb{Z}$ 中的乘法阶（$b$ 模 $m$ 不可逆时为 $0$），则
   $$
   \bigl(\forall n,\ \mathrm{remainder}(b, p, q, n + k) = \mathrm{remainder}(b, p, q, n)\bigr) \iff \operatorname{ord}_m(b) \mid k;
   $$
   若再有 $b > 0$，则对第 $n$ 位商数字 $\mathrm{digit}(b, p, q, n) = \lfloor b \cdot \mathrm{remainder}(b, p, q, n) / q \rfloor$ 同样有
   $$
   \bigl(\forall n,\ \mathrm{digit}(b, p, q, n + k) = \mathrm{digit}(b, p, q, n)\bigr) \iff \operatorname{ord}_m(b) \mid k.
   $$
:::

::: proof
第 1 项通过将自然数对 $(v_1, v_2)$ 在黄金基 $\beta$ 下的加法归约过程建模为有限状态进位转换器：每一次局部进位消除都将单位 $\beta$-权保持不变，而低位边界在截断归约时吸收的残余权重被严格夹逼在开区间 $(-\beta^2, \beta^2)$ 对应的整数格点内，经分情况归纳验证其归一化亏量必属于 $\{-1, 0, 1\}$。第 2 项对步数 $n \in \mathbb{N}$ 作数学归纳：$n = 0$ 时，$\mathrm{longDivisionPrefix}(b,p,q,0) = 0$ 且 $\mathrm{remainder}(b,p,q,0) = p$，等式化为 $q \cdot 0 + p = 1 \cdot p$；设第 $n$ 步成立 $q P_n + r_n = b^n p$，则第 $n+1$ 步由递归定义 $P_{n+1} = b P_n + (b r_n) / q$ 与 $r_{n+1} = (b r_n) \bmod q$，利用自然数带余除法恒等式 $q \cdot ((b r_n)/q) + (b r_n) \bmod q = b r_n$，立得 $q P_{n+1} + r_{n+1} = b(q P_n + r_n) = b^{n+1} p$。第 3 项中，从第 $k$ 位起的长除法正是以 $r_k$ 为被除数重新做的长除法，故 $k$ 是余数流的周期当且仅当 $r_k = r_0 = p$；由第 2 项，$r_k \equiv b^k p \pmod q$，两侧约去 $\gcd(p, q)$ 即得 $b^k \equiv 1 \pmod m$，亦即 $\operatorname{ord}_m(b) \mid k$（余数都小于 $q$，只用于把同余还原为相等）。余数流的周期自然是数字流的周期；反向在 $b > 1$ 时用到数字流的有限单射性：当 $m \le b^j$ 时，生成同样前 $j$ 位数字的两个约化余数必定相等，于是数字流的周期也是余数流的周期；$b = 1$ 时两条流都是常值，$\operatorname{ord}_m(1) = 1$。完整证明由 Lean 内核检查。
:::

---

## 5.4 算例审计与历史文献定位：洛书八线核验、泛对角破缺与长除法周期审计

我们在下面的算例中对九宫洛书的 $8$ 条幻线、$4$ 对中心对顶数、$\mathbb{F}_3^2$ 正交拉丁方分解、环绕泛对角线的对称破缺（$24 \neq 15$），以及长除法守恒律进行逐项手算审计。

::: {#ex-xuan-ch05-loshu-eight-lines-and-f3-decomposition .example title="九宫洛书八线幻和、F₃² 正交拉丁分解、泛对角破缺与长除法守恒手算审计"}
1. **九宫洛书的 $8$ 条幻线（和 $= 15$）与 $4$ 对中心对顶宫（和 $= 10$）全检**：
   对洛书矩阵 $\mathbf{L}_{\text{洛书}} = \begin{pmatrix}4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6\end{pmatrix}$：
   - **三行之和**：第一行 $4 + 9 + 2 = 15$；第二行 $3 + 5 + 7 = 15$；第三行 $8 + 1 + 6 = 15$。
   - **三列之和**：第一列 $4 + 3 + 8 = 15$；第二列 $9 + 5 + 1 = 15$；第三列 $2 + 7 + 6 = 15$。
   - **两条主对角线之和**：主对角线（巽四 $\to$ 中五 $\to$ 乾六）$4 + 5 + 6 = 15$；反对角线（坤二 $\to$ 中五 $\to$ 艮八）$2 + 5 + 8 = 15$。
   - **四对过中心对顶之和**：坎一与离九 $1 + 9 = 10$；震三与兑七 $3 + 7 = 10$；坤二与艮八 $2 + 8 = 10$；巽四与乾六 $4 + 6 = 10$；中宫自对偶 $5 + 5 = 10$。
2. **三进制正交拉丁方分解 $\mathbf{L}_{\text{洛书}} - \mathbf{J}_3 = 3\mathbf{A} + \mathbf{B}$ 与环绕泛对角线破缺（为何对称群是 $D_4$ 而非 $\mathbb{F}_3^2 \rtimes \mathrm{GL}_2(\mathbb{F}_3)$）**：
   - 检查高位拉丁方 $\mathbf{A} = \begin{pmatrix}1 & 2 & 0 \\ 0 & 1 & 2 \\ 2 & 0 & 1\end{pmatrix}$ 与低位拉丁方 $\mathbf{B} = \begin{pmatrix}0 & 2 & 1 \\ 2 & 1 & 0 \\ 1 & 0 & 2\end{pmatrix}$：将两矩阵对应位置配对为二元组 $(A_{i,j}, B_{i,j})$，得到
     $$
     (\mathbf{A}, \mathbf{B}) = \begin{pmatrix} (1,0) & (2,2) & (0,1) \\ (0,2) & (1,1) & (2,0) \\ (2,1) & (0,0) & (1,2) \end{pmatrix},
     $$
     恰将 $\mathbb{F}_3 \times \mathbb{F}_3$ 的全部 $3 \times 3 = 9$ 个有序对不重不漏地遍历一次，证毕 $\mathbf{A} \perp \mathbf{B}$ 为正交拉丁方！
   - 现在考察在 $\mathbb{F}_3^2$ 环面上环绕但不穿过中宫 $(1,1)$ 的**泛对角线（Broken Diagonals）**：例如沿主对角平行方向取三格 $(0,1) \to (1,2) \to (2,0)$（对应洛书数字 $9, 7, 8$），在低位拉丁方 $\mathbf{B}$ 中其三元为 $(2, 0, 1)$（和为 $3$），但在高位拉丁方 $\mathbf{A}$ 中其三元全部落在同一个数字 $(2, 2, 2)$ 上（和为 $6 \neq 3$）！因此该环绕泛对角线的洛书三数之和为：
     $$
     9 + 7 + 8 = 3 \times (2 + 2 + 2) + (2 + 0 + 1) + 3 = 18 + 3 + 3 = 24 \neq 15,
     $$
     而另一条平行泛对角线 $(1,0) \to (2,1) \to (0,2)$（对应数字 $3, 1, 2$）在 $\mathbf{A}$ 中全落在 $(0,0,0)$ 上，其和为 $3 + 1 + 2 = 6 \neq 15$。同理，反对角方向的环绕泛对角线 $9 + 3 + 6 = 18 \neq 15$、$7 + 1 + 4 = 12 \neq 15$。正因为这 $4$ 条环绕泛对角线在普通整数加法下不等于 $15$，任何破坏中宫不动点 $(5)$ 的环面平移都会破坏主对角线幻和，从而将洛书的保幻线对称群严格锁定在正方形二面体群 $D_4$（共 $8$ 个变换）之内。
3. **长除法前缀—余数守恒律在除数 $q = 7$（兑七宫）下的手算验证**：
   由 [@thm-xuan-ch05-three-valued-carry-deficit-and-division] 第 2 项，取十进制基数 $b = 10$，被除数 $p = 1$，除数 $q = 7$（洛书兑七宫，与 $10$ 互素）：
   - $n = 1$：$\mathrm{Prefix}_1 = \lfloor 10/7 \rfloor = 1$，$r_1 = 3$（震三宫），$7 \times 1 + 3 = 10 = 10^1 \times 1$；
   - $n = 2$：$\mathrm{Prefix}_2 = \lfloor 100/7 \rfloor = 14$，$r_2 = 2$（坤二宫），$7 \times 14 + 2 = 100 = 10^2 \times 1$；
   - $n = 3$：$\mathrm{Prefix}_3 = \lfloor 1000/7 \rfloor = 142$，$r_3 = 6$（乾六宫），$7 \times 142 + 6 = 1000 = 10^3 \times 1$；
   - $n = 6$：$\mathrm{Prefix}_6 = 142{,}857$，$r_6 = 1$（回归坎一宫），$7 \times 142857 + 1 = 1{,}000{,}000 = 10^6 \times 1$，余数序列 $(1, 3, 2, 6, 4, 5)$ 在洛书宫位间循环。由第 3 项，$\gcd(1, 7) = 1$，$m = 7$，而 $10^1, \dots, 10^6 \equiv 3, 2, 6, 4, 5, 1 \pmod 7$，故 $\operatorname{ord}_7(10) = 6$：余数流的周期恰为 $6$ 的倍数，$6$ 是最小正周期；数字流 $1, 4, 2, 8, 5, 7, \dots$ 亦然。
:::

::: {#rem-xuan-ch05-hetu-loshu-and-combinatorial-design .remark title="文献考据：明堂九室、杨辉“纵横图”与欧拉正交拉丁方设计"}
洛书九宫在文献中最早见于战国至西汉的《大戴礼记·明堂》（“明堂者，古有之也，凡九室……二九四，七五三，六一八”）与《灵枢·九宫八风》，东汉郑玄注《易纬·乾凿度》提出“太乙下行九宫”之法，北周甄鸾注《数术记遗》则以“戴九履一”四句口诀定型。至南宋杨辉《续古摘奇算法》（1275 年），不仅将洛书命名为“纵横图”并给出“九子斜排，上下对易，左右相更，四维挺出”的通用构造算法，还系统构作了四阶至十阶幻方。在现代组合数学中，莱昂哈德·欧拉（Leonhard Euler, 1782）提出了正交拉丁方（Graeco-Latin squares）理论，将三阶正交拉丁方 $\mathbb{F}_3^2$ 确立为射影平面与区组设计的基石；而本章 [@thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic] 与 [@thm-xuan-ch05-three-valued-carry-deficit-and-division] 则从环面铺砖的最大公约数周期下降、$B_2 \cong D_4$ 考克斯特超立方体区间以及离散进位亏量三个维度，阐明了二维周期方格与跨尺度进位算术的严格代数边界。
:::
