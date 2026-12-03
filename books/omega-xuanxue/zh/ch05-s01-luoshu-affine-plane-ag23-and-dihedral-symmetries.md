# 5.1 戴九履一左三右七：洛书三阶幻方、三阶仿射平面与二面体群对称

> *“明堂者，古有之也，凡九室……二九四，七五三，六一八。”* —— 《大戴礼记·明堂》

在第五章导论中，我们看到九宫洛书将 $1$ 至 $9$ 九个自然数排布于 $3 \times 3$ 方格，使得纵横三行、三列与两条主对角线共八条直线的三数之和恒为 $15$。北周甄鸾注《数术记遗》将其概括为“戴九履一，左三右七，二四为肩，六八为足，五居中央”。从现代组合几何与拟阵（Matroid）理论的视角审视，这一古老方阵蕴含着三层严密的代数结构：

1. **三阶有限仿射平面 $\operatorname{AG}(2,3)$ 的零和共线判据**：当我们将九宫格的 $9 = 3^2$ 个宫位视为三元有限域 $\mathbb{F}_3 = \mathrm{ZMod}(3) = \{0, 1, 2\}$ 上的二维仿射平面 $\operatorname{AG}(2,3) \cong \mathbb{F}_3^2$ 时，任意三个互异宫位 $x, y, z \in \mathbb{F}_3^2$ 位于同一条仿射直线上，当且仅当它们的锚定三元势函数求值（或仿射坐标）满足**零和关系** $x + y + z = (0, 0) \pmod 3$。
2. **十二条仿射直线的提升阻碍与循环纤维扩张**：平面 $\operatorname{AG}(2,3)$ 共有 $12$ 条仿射直线（$3$ 行、$3$ 列、$2$ 条穿心主对角线、$4$ 条环绕泛对角线），每条直线包含 $3$ 个点，且任意两点恰由唯一一条直线连接（共 $\binom{9}{2} / \binom{3}{2} = 36 / 3 = 12$ 条线）。将这 $12$ 条共线三元组作为省略非基（Omission Triples）定义 $\mathrm{Fin}(9)$ 上的秩 $3$ 拟阵时，其整系数提升阻碍商群精确同构于 $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$；同时，这套零和共线机制可沿任意正整数模 $s$ 的循环纤维 $\mathrm{ZMod}(s)$ 提升为规模 $3^d s$ 的广义共线三元组族。
3. **从 $\operatorname{AG}(2,3)$ 到正方形二面体群 $D_4$ 的对称破缺与四正四维格点路由**：为何 $\operatorname{AG}(2,3)$ 有 $12$ 条仿射直线，而洛书却只有 $8$ 条幻和为 $15$ 的直线？因为整数加法 $L_{i,j} = 3 A_{i,j} + B_{i,j} + 1$ 没有对进位作模 $3$ 折返，导致 $4$ 条不穿中宫的环绕泛对角线在整数域上的和分裂为 $24, 6, 18, 12$。这一整系数破缺将洛书的保幻和对称群从满仿射群 $\operatorname{AGL}(2, \mathbb{F}_3)$（阶数 $432$）刚性收缩为固定中宫 $(0,0)$ 的**$8$ 阶二面体群 $D_4$**，并把九宫邻接结构自然划分为曼哈顿四正步（`squareAdj`）与强积八邻王步（`kingAdj`）。

---

## 5.1.1 三阶仿射平面 $\operatorname{AG}(2,3)$ 的三元势求值与零和共线判据

在三元域 $\mathbb{F}_3 = \{-1, 0, +1\} \cong \{2, 0, 1\}$ 中，任意三个互异元素必恰好遍历 $\{0, 1, 2\}$ 各一次，其模 $3$ 之和恒为 $0 + 1 + 2 \equiv 0 \pmod 3$；反之，任意三个相同元素的模 $3$ 之和亦为 $a + a + a = 3a \equiv 0 \pmod 3$。因此，在二维仿射平面 $\operatorname{AG}(2,3) = \mathbb{F}_3^2$ 上，三个互异点 $p_1, p_2, p_3 \in \mathbb{F}_3^2$ 共线当且仅当每一个坐标分量要么三点全同、要么三点全异，这等价于向量零和方程：

$$
p_1 + p_2 + p_3 = (0, 0) \quad \text{in } (\mathrm{ZMod}(3))^2.
$$

在形式化拟阵势理论中，哪怕不预先给定坐标，只要在 $3^d$ 个点的有限集 $P$ 上给定满足“任意两个互异点至多属于一个三元组”的单射三元组列表（如 $\operatorname{AG}(2,3)$ 的 $12$ 条直线），锚定三元势空间（Anchored Ternary Potential Space）在维数 $d$ 的基底下的点求值映射（`point_potential_evaluations`）便自动构成 $P \to (\mathrm{ZMod}(3))^d$ 的双射，并将每一条共线三元组的第三点唯一刻画为前两点的负和 $-x - y \equiv 2x + 2y \pmod 3$。

::: {.definition #def-xuan-ch05-s01-ag23-omission-potential-and-loshu-d4 title="三阶仿射平面共线三元组、洛书正交拉丁编码与四正四维邻接图"}
（**MODEL**）在九宫格 $P = \mathrm{Fin}(9) \cong (\mathrm{ZMod}(3))^2$ 与二维整数格 $\mathbb{Z} \times \mathbb{Z}$ 上，定义以下四项代数与图论结构：

1. **锚定三元势空间与零和共线三元组（Omission Potential Triples）**：设有限点集 $P$ 上给定单射三元组族 $\mathcal{L}$（每对互异点至多共线于一个三元组），其 $d$ 维锚定三元势求值映射 $\mathrm{eval} : P \to (\mathrm{ZMod}(3))^d$ 将每个三元组 $\{x, y, z\} \in \mathcal{L}$ 映射为零和三元组 $\mathrm{eval}(x) + \mathrm{eval}(y) + \mathrm{eval}(z) = 0$。当 $d = 2$ 且 $|P| = 9$ 时，$\mathcal{L}$ 恰含 $\operatorname{AG}(2,3)$ 的 $12$ 条仿射直线。
2. **洛书三阶幻方的三进制正交拉丁方表示**：在中心化坐标 $(i, j) \in \{-1, 0, +1\}^2 \cong (\mathrm{ZMod}(3))^2$ 下，定义高位拉丁泛函 $A(i, j) := (i - j + 1) \bmod 3 \in \{0, 1, 2\}$ 与低位拉丁泛函 $B(i, j) := (i + j + 1) \bmod 3 \in \{0, 1, 2\}$，洛书宫数定义为整数值

   $$
   L(i, j) := 3 A(i, j) + B(i, j) + 1 \;\in\; \{1, 2, \dots, 9\}.
   $$

3. **保八线幻和的二面体对称群 $D_4$**：定义洛书的 $8$ 条幻线 $\mathcal{L}_{\mathrm{magic}} \subset \mathcal{L}$ 为 $3$ 条行线、$3$ 条列线与 $2$ 条穿心对角线 $\{i = j\}, \{i = -j\}$。保持 $\mathcal{L}_{\mathrm{magic}}$ 及其整数和 $15$ 不变的双射变换群为正方形二面体群 $D_4 = \langle r, s \mid r^4 = s^2 = 1,\, srs = r^{-1}\rangle$，其中 $r(i, j) = (-j, i)$ 为 $90^\circ$ 旋转，$s(i, j) = (i, -j)$ 为左右翻转。
4. **四正曼哈顿邻接（`squareAdj`）与四维八邻王步邻接（`kingAdj`）**：在整数格 $\mathbb{Z} \times \mathbb{Z}$ 上，两点 $p = (x_1, y_1), q = (x_2, y_2)$ 满足四正邻接 $\mathrm{squareAdj}(p, q)$ 当且仅当 $|x_1 - x_2| + |y_1 - y_2| = 1$（对应洛书四正宫：坎一、震三、兑七、离九的上下左右四邻 `neighbors`）；满足八邻王步邻接 $\mathrm{kingAdj}(p, q)$ 当且仅当 $p \neq q$ 且 $\max(|x_1 - x_2|, |y_1 - y_2|) \le 1$（纳入巽四、坤二、艮八、乾六四维对角邻接）。
:::

上述定义将古典“戴九履一、左三右七、二四为肩、六八为足”的方位口诀直接转化为三元线性代数与格点邻接几何。下面我们先给出锚定三元势空间点求值的核心双射与零和刻画定理。

::: {.theorem #thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line title="三元势空间点求值满射定理与 3ᵈ 点仿射共线零和刻画" lean="D5/S3/Combinatorics/Matroids/RankThreeOmissionPotentialFibers.point_potential_evaluations"}
设有限点集上给定单射三元组列表，使得任意两个互异点至多包含于一个三元组中。若其锚定三元势空间的维数为 $d$，则基底下的点求值映射 $\mathrm{eval}$ 满射到 $(\mathrm{ZMod}(3))^d$ 上，且所有纤维基数相等（等势纤维）。进一步，若点集基数恰为 $3^d$（如九宫格 $d = 2, 3^2 = 9$），则求值映射 $\mathrm{eval}$ 为双射（单射且满射），且列表中任意三元组的第三点由前两点的零和关系 $\mathrm{eval}(x) + \mathrm{eval}(y) + \mathrm{eval}(z) = 0$ 唯一刻画。
:::

::: {.proof}
首先将每个列出的共线三元组转化为三元域 $\mathrm{ZMod}(3)$ 上的零和线性约束，商去三元组生成的关联系数子空间后得到维数为 $d$ 的锚定三元势空间。由于势空间的对偶求值映射对应于 $(\mathrm{ZMod}(3))^d$ 上的仿射平移扩张，其像集充满整个 $(\mathrm{ZMod}(3))^d$ 且每个余集的纤维大小恒等于核空间基数，从而证得满射性与等势纤维性质。当总点数恰好等于 $3^d = |(\mathrm{ZMod}(3))^d|$ 时，等势满射必为每个纤维恰含 $1$ 个元素的双射；此时任意两个互异点的求值向量 $u \neq v \in (\mathrm{ZMod}(3))^d$ 唯一决定第三个零和补点 $w = -(u + v)$，与三元组列表的共线关系完全吻合。完整证明由 Lean 内核检查。
:::

::: {.viz src="luoshu-torus" preset="twelve" height="500"}
**再加四条环绕线：24、6、18、12。** 窗口仍以 $5$ 为中心。把它当作 $\operatorname{AG}(2, 3)$ 时还有四条环绕线：在平面上它们越出窗口一格（虚线框是绕回来的那一格），品红标出，和依次是 $24, 6, 18, 12$，不是 $15$；但右侧的 $(\Sigma A, \Sigma B)$ 仍 $\equiv (0, 0) \pmod 3$。逐一检查窗口的 $84$ 个三点组，零和的恰好就是这十二条线，这是上面定理在九宫格（$3^d = 9$）情形下“第三点由前两点的零和关系决定”的逐一核验。
:::

---

## 5.1.2 十二仿射线的循环纤维提升与整系数提升阻碍分解

当我们将 $\operatorname{AG}(2,3)$ 的 $12$ 条仿射直线放入秩 $3$ 拟阵的框架中考察时，会出现两个深刻的代数结构问题：第一，能否将 $\mathbb{F}_3^d$ 上的零和共线直线族沿任意正整数模 $s$ 的循环群 $\mathrm{ZMod}(s)$ 提升，构造出具有相同势维数 $d$ 且满足精确点对计数上界的广义共线三元组系统？第二，如果我们试图将 $\mathrm{Fin}(9)$ 上以 $\operatorname{AG}(2,3)$ 的 $12$ 条仿射线为非基（省略三元组）的拟阵从三元域 $\mathrm{ZMod}(3)$ 提升到整数环 $\mathbb{Z}$ 上的线性势系统，其整系数提升阻碍（Integral Lifting Obstruction）具有怎样的挠群结构？

下面的定理同时解决了这两个问题：一方面，`exists_lifted_omission_family` 证明了对任意维数 $d$ 与循环纤维大小 $s > 0$，通过零和循环坐标提升可以在 $(\mathrm{ZMod}(3))^d \times \mathrm{ZMod}(s)$ 上构造出势维数为 $d$ 且满足 $6|\mathcal{T}| = 3^d(3^d - 1)s^2$ 的满额单射三元组族；另一方面，`affine_plane_lifting_obstruction_cyclic_factors` 证明了九宫仿射平面拟阵的整系数提升阻碍商群精确分解为 $9$ 个 $\mathrm{ZMod}(9)$ 循环因子与 $2$ 个 $\mathrm{ZMod}(3)$ 循环因子的直积。

::: {.theorem #thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction title="三元仿射共线族的循环纤维提升定理与九宫仿射平面整系数提升阻碍分解" lean="D5/S3/Combinatorics/Matroids/RankThreeOmissionPairCount.exists_lifted_omission_family D5/S3/Combinatorics/Matroids/RankThreeOmissionPotentials.affine_plane_lifting_obstruction_cyclic_factors"}
在秩 $3$ 省略三元组拟阵与三元仿射几何模块中，以下两项结构定理成立：

1. **零和循环纤维的省略三元组族构造（`exists_lifted_omission_family`）**：对任意维数 $d \in \mathbb{N}$ 与正循环纤维规模 $s > 0$，在点集 $(\mathrm{ZMod}(3))^d \times \mathrm{ZMod}(s)$ 上存在有限单射三元组族 $\mathcal{T}$，使得任意两个互异点至多共线于一个三元组，其锚定三元势维数恰为 $d$，且三元组总数的 $6$ 倍满足精确饱和恒等式：

   $$
   6 \cdot |\mathcal{T}| = 3^d (3^d - 1) s^2.
   $$

2. **九宫仿射平面拟阵的整系数提升阻碍循环因子分解（`affine_plane_lifting_obstruction_cyclic_factors`）**：设 $\mathrm{Fin}(9)$ 上的秩 $3$ 拟阵以 $\operatorname{AG}(2,3)$ 的 $12$ 条仿射直线之外的全部三元组为基（即该 $12$ 条仿射直线恰为省略非基三元组），则其整系数提升阻碍商群在 $\mathbb{Z}$-模意义下线性同构于：

   $$
   (\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \;\times\; (\mathrm{Fin}(2) \to \mathrm{ZMod}(3)).
   $$
:::

::: {.proof}
第 1 项（`exists_lifted_omission_family`）在基底 $(\mathrm{ZMod}(3))^d$ 的每一条零和仿射直线 $u + v + w = 0$（$u, v, w$ 互异）上方，配入纤维 $\mathrm{ZMod}(s)$ 中满足 $a + b + c = 0 \pmod s$ 的有序循环三元组 $(a, b, c)$：由于任意两点 $((u,a), (v,b))$（当 $u \neq v$ 时）唯一决定第三点 $(-(u+v), -(a+b))$，每条基底有序三元组恰好提升为 $s^2$ 个纤维三元组，总数满足 $6|\mathcal{T}| = 3^d(3^d-1)s^2$，且纤维零和约束不改变三元势空间的维数 $d$。第 2 项（`affine_plane_lifting_obstruction_cyclic_factors`）对 $\mathrm{Fin}(9)$ 上 $12$ 条仿射直线对应的整系数关联矩阵进行史密斯标准形（Smith Normal Form）与不变因子约化，证明其挠商模消去自由部分后恰好分解为 $9$ 个阶为 $9$ 的循环因子 $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9))$ 与 $2$ 个阶为 $3$ 的循环因子 $(\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$。完整证明由 Lean 内核检查。
:::

---

## 5.1.3 四正宫与四维宫的格点路由：从正交步到王步的旋转对偶与强积分解

在九宫洛书的方位几何中，除中五宫外，其余八宫天然分为两组：

- **四正宫（正北坎一、正东震三、正西兑七、正南离九）**：与中宫 $(0,0)$ 的曼哈顿距离为 $1$，对应整数格 $\mathbb{Z} \times \mathbb{Z}$ 上的正交四邻接 `squareAdj`（上下左右四步 `neighbors`）；
- **四维宫（东南巽四、西南坤二、东北艮八、西北乾六）**：位于方阵四角，与中宫的切比雪夫距离为 $1$、曼哈顿距离为 $2$，连同四正宫一起构成国际象棋王步八邻接 `kingAdj`。

下面的格点路由定理揭示了这两类邻接之间的两个精确代数联系：第一，平面仿射旋转伸缩映射 $\mathrm{rotate}(x, y) = (x + y + 25,\, x - y + 1705)$（将正交坐标轴旋转 $45^\circ$ 并放大 $\sqrt{2}$ 倍后平移）把整格上的正交四正邻接 `squareAdj` 精确转化为像集上的对角王步邻接 `kingAdj`；第二，在任意 $n \times m$ 有限矩形网格（包括 $3 \times 3$ 九宫格）上，两条路径图的**强图积**（Strong Graph Product）$\mathrm{pathGraph}(n) \boxtimes \mathrm{pathGraph}(m)$ 的邻接关系与整数坐标代表元上的王步八邻接 `kingAdj` 完全等价。

::: {.theorem #thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product title="整数格四正邻接刻画、四正—四维旋转对偶与路径强积王步定理" lean="D5/S3/Combinatorics/Graph/Products/LatticeRouting.squareAdj_iff_mem D5/S3/Combinatorics/Graph/Products/LatticeRouting.rotation_adjacency D5/S3/Combinatorics/Graph/Products/LatticeRouting.strong_paths_iff"}
在二维格点路由与图乘积模块中，以下三项图论等价定理成立：

1. **正交四正邻接与四邻集成员等价（`squareAdj_iff_mem`）**：对整数格 $\mathbb{Z} \times \mathbb{Z}$ 上的任意两点 $p, q$，$p$ 与 $q$ 满足曼哈顿正交邻接 $\mathrm{squareAdj}(p, q)$，当且仅当 $q$ 属于 $p$ 的四正邻域列表 $q \in \mathrm{neighbors}(p)$。
2. **四正邻接与王步邻接的 $45^\circ$ 仿射旋转对偶（`rotation_adjacency`）**：在仿射格映射 $\mathrm{rotate}(x, y) = (x + y + 25,\, x - y + 1705)$ 下，任意两点 $p, q \in \mathbb{Z} \times \mathbb{Z}$ 的像满足王步邻接，当且仅当原像满足正交四正邻接：
   $$
   \mathrm{kingAdj}\bigl(\mathrm{rotate}(p),\, \mathrm{rotate}(q)\bigr) \;\Longleftrightarrow\; \mathrm{squareAdj}(p, q).
   $$
3. **有限矩形网格上路径强积与王步八邻接等价（`strong_paths_iff`）**：对任意维度 $n, m \in \mathbb{N}$ 与有限网格点 $p, q \in \mathrm{Fin}(n) \times \mathrm{Fin}(m)$，两条路径图的强图积满足邻接关系，当且仅当其整数代表元满足王步邻接：
   $$
   \bigl(\mathrm{strongProduct}(\mathrm{pathGraph}(n), \mathrm{pathGraph}(m))\bigr).\mathrm{Adj}(p, q) \;\Longleftrightarrow\; \mathrm{kingAdj}\bigl((p_1, p_2),\, (q_1, q_2)\bigr).
   $$
:::

::: {.proof}
第 1 项（`squareAdj_iff_mem`）通过展开单位曼哈顿距离 $|x_1 - x_2| + |y_1 - y_2| = 1$ 的整数解，直接验证其充要条件为 $(x_2 - x_1, y_2 - y_1) \in \{(\pm 1, 0), (0, \pm 1)\}$，即 $q \in \mathrm{neighbors}(p)$。第 2 项（`rotation_adjacency`）记 $\Delta x = x_2 - x_1, \Delta y = y_2 - y_1$，则 $\mathrm{rotate}(q) - \mathrm{rotate}(p) = (\Delta x + \Delta y,\, \Delta x - \Delta y)$；由于 $\max(|\Delta x + \Delta y|, |\Delta x - \Delta y|) = |\Delta x| + |\Delta y|$，像点间的切比雪夫距离为 $1$ 当且仅当原像点间的曼哈顿距离 $|\Delta x| + |\Delta y| = 1$。第 3 项（`strong_paths_iff`）展开强图积定义：两点在 $\mathrm{pathGraph}(n) \boxtimes \mathrm{pathGraph}(m)$ 中相邻当且仅当 $(p_1, p_2) \neq (q_1, q_2)$ 且在每一坐标上要么相等、要么在路径图中相邻（$|p_1 - q_1| \le 1$ 且 $|p_2 - q_2| \le 1$），这恰为整数代表元上的切比雪夫距离为 $1$（即 `kingAdj`）。完整证明由 Lean 内核检查。
:::

---

## 5.1.4 算例审计：$\operatorname{AG}(2,3)$ 十二仿射线零和表与 $D_4$ 八种洛书等价图全枚举

我们在下面的算例中，完整列出 $\operatorname{AG}(2,3)$ 的 $12$ 条仿射直线在洛书九宫中的数字分布，校验为何其中 $8$ 条直线整数和为 $15$、其余 $4$ 条环绕泛对角线仅在模 $3$ 下为零和而在整数下偏离 $15$，并显式写出二面体群 $D_4$ 作用生成的全部 $8$ 个三阶正规幻方。

::: {.example #ex-xuan-ch05-s01-ag23-twelve-lines-and-d4-eight-squares title="AG(2,3) 十二仿射线零和审计与二面体群 D₄ 作用下的八种三阶正规幻方全表"}
1. **$\operatorname{AG}(2,3)$ 的 $12$ 条仿射直线在模 $3$ 与整数域 $\mathbb{Z}$ 上的双重求和审计**：
   以中心化坐标 $(i, j) \in \{-1, 0, +1\}^2 \cong \mathbb{F}_3^2$ 标记洛书 $\mathbf{L} = \begin{pmatrix}4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6\end{pmatrix}$，按直线方向向量 $(di, dj) \in \mathbb{P}^1(\mathbb{F}_3)$ 的 $4$ 个斜率分类计算 $12$ 条仿射直线：

   | 仿射斜率分类 | 直线方程（$\bmod\, 3$） | 所含三宫位（卦名与洛书数） | $(\mathbf{A}, \mathbf{B})$ 坐标三元组 | $\bmod\, 3$ 坐标和 | 整数幻和 $\sum L$ | 是否为洛书幻线 |
   | :--- | :---: | :--- | :---: | :---: | :---: | :---: |
   | **水平三行** | $i \equiv +1$ | 巽 $4$、离 $9$、坤 $2$ | $(1,0),(2,2),(0,1)$ | $(0,0)$ | $4+9+2 = 15$ | **是**（上行） |
   | （斜率 $0$） | $i \equiv 0$ | 震 $3$、中 $5$、兑 $7$ | $(0,2),(1,1),(2,0)$ | $(0,0)$ | $3+5+7 = 15$ | **是**（中行） |
   | | $i \equiv -1$ | 艮 $8$、坎 $1$、乾 $6$ | $(2,1),(0,0),(1,2)$ | $(0,0)$ | $8+1+6 = 15$ | **是**（下行） |
   | **竖直三列** | $j \equiv +1$ | 巽 $4$、震 $3$、艮 $8$ | $(1,0),(0,2),(2,1)$ | $(0,0)$ | $4+3+8 = 15$ | **是**（左列） |
   | （斜率 $\infty$） | $j \equiv 0$ | 离 $9$、中 $5$、坎 $1$ | $(2,2),(1,1),(0,0)$ | $(0,0)$ | $9+5+1 = 15$ | **是**（中列） |
   | | $j \equiv -1$ | 坤 $2$、兑 $7$、乾 $6$ | $(0,1),(2,0),(1,2)$ | $(0,0)$ | $2+7+6 = 15$ | **是**（右列） |
   | **主对角平行族** | $i - j \equiv 0$ | 巽 $4$、中 $5$、乾 $6$ | $(1,0),(1,1),(1,2)$ | $(0,0)$ | $4+5+6 = 15$ | **是**（主对角） |
   | （斜率 $+1$） | $i - j \equiv -1$ | 震 $3$、坎 $1$、坤 $2$ | $(0,2),(0,0),(0,1)$ | $(0,0)$ | $3+1+2 = 6 \neq 15$ | **否**（泛对角，$\mathbf{A}\equiv 0$） |
   | | $i - j \equiv +1$ | 离 $9$、兑 $7$、艮 $8$ | $(2,2),(2,0),(2,1)$ | $(0,0)$ | $9+7+8 = 24 \neq 15$ | **否**（泛对角，$\mathbf{A}\equiv 2$） |
   | **反对角平行族** | $i + j \equiv 0$ | 坤 $2$、中 $5$、艮 $8$ | $(0,1),(1,1),(2,1)$ | $(0,0)$ | $2+5+8 = 15$ | **是**（反对角） |
   | （斜率 $-1$） | $i + j \equiv -1$ | 巽 $4$、兑 $7$、坎 $1$ | $(1,0),(2,0),(0,0)$ | $(0,0)$ | $4+7+1 = 12 \neq 15$ | **否**（泛对角，$\mathbf{B}\equiv 0$） |
   | | $i + j \equiv +1$ | 离 $9$、震 $3$、乾 $6$ | $(2,2),(0,2),(1,2)$ | $(0,0)$ | $9+3+6 = 18 \neq 15$ | **否**（泛对角，$\mathbf{B}\equiv 2$） |

   由表可见：全部 $12$ 条直线在 $\mathbb{F}_3^2$ 上均满足 [@thm-xuan-ch05-s01-ternary-point-potential-and-zero-sum-line] 的模 $3$ 零和律 $(A_1+A_2+A_3, B_1+B_2+B_3) \equiv (0,0) \pmod 3$；但 $4$ 条环绕泛对角线分别对应高位 $A$ 恒为常数 $0, 2$ 或低位 $B$ 恒为常数 $0, 2$ 的等势线，其整数和偏离 $15$ 达 $\pm 9$（$3\times(\pm 3)$）或 $\pm 3$（$1\times(\pm 3)$）。此外，由 [@thm-xuan-ch05-s01-lifted-omission-family-and-lifting-obstruction]（第 (1) 款），取 $d = 2, s = 1$ 时，$6|\mathcal{T}| = 3^2(3^2 - 1)\cdot 1^2 = 72$，对应 $|\mathcal{T}| = 12$ 条无向仿射直线（或 $72$ 个有序共线三元组）；而（第 (2) 款）中的整系数提升阻碍因子 $(\mathrm{Fin}(9) \to \mathrm{ZMod}(9)) \times (\mathrm{Fin}(2) \to \mathrm{ZMod}(3))$ 恰好反映了从模 $3$ 仿射零和过渡到整数加法时的挠率障碍。
2. **$D_4$ 二面体群生成的全部 $8$ 种三阶正规幻方**：
   记顶行、中行、底行三元字符串为 `abc / def / ghi`，在 $D_4 = \{e, r, r^2, r^3, s, sr, sr^2, sr^3\}$ 作用下，洛书生成全部 $8$ 个三阶正规幻方（中宫恒为 $5$，四正宫 $\{1,3,7,9\}$ 在正交十字位循环，四维宫 $\{2,4,6,8\}$ 在四角位循环，对应 [@thm-xuan-ch05-s01-lattice-square-king-rotation-and-strong-product] 的四正／四维分划）：

   - $e$（标准洛书，戴九履一左三右七）：`492 / 357 / 816`；
   - $s$（左右镜像，左七右三）：`294 / 753 / 618`（《大戴礼记·明堂》原文次序）；
   - $r$（逆时针 $90^\circ$）：`276 / 951 / 438`；
   - $sr$（主对角线转置）：`438 / 951 / 276`；
   - $r^2$（$180^\circ$ 中心反演，戴一履九）：`618 / 753 / 294`；
   - $sr^2$（上下翻转）：`816 / 357 / 492`；
   - $r^3$（顺时针 $90^\circ$）：`834 / 159 / 672`；
   - $sr^3$（反对角线转置）：`672 / 159 / 834`。

   直接逐一核验即可确认：任何满足 $1 \sim 9$ 不重不漏且八线之和皆为 $15$ 的 $3 \times 3$ 矩阵，必属于上述 $D_4$ 轨道中的这 $8$ 个矩阵之一。
:::

::: {.viz src="luoshu-torus" preset="eight" height="500"}
**穷举 9!：恰有 8 个幻方。** 把 $1$ 到 $9$ 的 $9! = 362880$ 种排列逐个试过，三行、三列与两条对角线都等于 $15$ 的恰有 $8$ 个。图中依次加入洛书本身、三次旋转与四次翻转得到的 $8$ 个正方形，琥珀色框是刚加入的一个；它们两两不同，正好就是这 $8$ 个，中心总是 $5$，青色的奇数总在十字上，偶数总在四角。
:::

::: {.remark #rem-xuan-ch05-s01-mingtang-zhengxuan-and-affine-matroids title="文献考据：《大戴礼记·明堂》“二九四”次序、四正四维分划与有限仿射拟阵"}
值得注意的是，《大戴礼记·明堂》记载的九室数字次序“二九四，七五三，六一八”（`294 / 753 / 618`）与后世宋代朱熹、蔡元定《易学启蒙》流行的“戴九履一，左三右七”（`492 / 357 / 816`）恰好相差一次左右镜像反射 $s \in D_4$：这是因为古代明堂天子“负斧依南乡而立”（坐北朝南俯视臣民），其“左（东）三、右（西）七”在读者平面正视图中对应左东右西（`492 / 357 / 816`），而若按天子自身左右手方向书写则成 `294 / 753 / 618`。在现代组合数学中，九宫格的 $12$ 条零和直线构成了阶为 $3$ 的有限仿射平面 $\operatorname{AG}(2,3)$（亦即唯一的参数为 $S(2, 3, 9)$ 的施泰纳三元系 Steiner Triple System），它是秩 $3$ 拟阵表示论与正交拉丁方设计的最小非平凡原型。
:::
