# 第一章 无极而太极：三维真太极克利福德—霍普夫流形、双鱼眼互锁与零 π S 弧定律

> *“这个就是太极吧”* —— Auric

北宋周敦颐在《太极图说》开篇写下“无极而太极。太极动而生阳，动极而静，静而生阴，静极复动。一动一静，互为其根”，将东方玄学的宇宙生成论凝练为一幅双鱼互抱、阴阳鱼眼对峙、中分 S 形柔弧的平面图式。然而，在流传千年的平面画法中，有三个核心几何问题从未得到严格解答：

1. **维度之谜**：如果太极图只是一个二维圆盘，为什么“阳极生阴、阴极生阳”不会在边界处撞墙折返，而能首尾无端地周流复始？
2. **鱼眼之谜**：为什么阳鱼腹中必有一枚阴眼、阴鱼腹中必有一枚阳眼？这两枚鱼眼仅仅是画工点缀的符号，还是高维拓扑中不可抹除的奇异纤维？
3. **S 弧之谜**：为什么阴阳分界线必须是无尖角（$C^1$ 光滑）的反向双半圆 S 弧，而不是一条笔直的直径，也不是相对论平直光锥菱形那种带 $90^\circ$ 折角的折线？

本章证明：**传统二维太极图绝非凭空臆造的平面装饰，而是三维紧致三元数流形（单位四元数三维球面 $\mathbb{T}_3 \cong S^3 \subset \mathbb{R}^4$）沿自对偶克利福德环面（Clifford torus，$\kappa_+ = \kappa_- = 1/2$）作亏格 1 希加德（Heegaard）切分后，在球极投影子午切面上的精确几何截面。**

---

## 1.1 从无极齐次比例到三维真太极：克利福德环面切分与齐次圆闭合

在 `OmegaMath` 的零公理算术基底中，“无极”首先体现为**消解无穷大奇点（$\infty$）的齐次整数对等价类**。任意非零整数对 $(p,q) \in \mathbb{Z}^2 \setminus \{(0,0)\}$ 通过比例等价关系 $(p,q) \sim (\lambda p, \lambda q)$ 定义射影直线 $\mathbb{QP}^1$ 上的点。由此定义的射影保真度（阳度）$\kappa(p,q)$ 与射影展度（阴度）$s(p,q)$ 及凯莱（Cayley）有理圆坐标为：

$$
\kappa(p,q) = \frac{p^2}{p^2+q^2}, \qquad s(p,q) = \frac{q^2}{p^2+q^2}, \qquad \bigl(X_{\mathrm{Cayley}}(p,q),\, Y_{\mathrm{Cayley}}(p,q)\bigr) = \left(\frac{p^2-q^2}{p^2+q^2},\, \frac{2pq}{p^2+q^2}\right).
$$

在仿射斜率坐标 $t = q/p$ 下，南极对径点 $p=0$（或约定里的边界点 $(p,0)$）在传统微积分中会发散为 $\infty$；但在齐次射影坐标下，对径极点光滑闭合为有限有理点 $(-1,0)$，且恒满足阴阳互补律 $\kappa(p,q) + s(p,q) \equiv 1$。

当这一齐次射影闭合从一维圆周 $S^1 \cong \mathbb{RP}^1$ 提升至三维三元数流形 $\mathbb{T}_3 \cong S^3 \subset \mathbb{H}$ 时，“无极而太极”的完整三维几何随之显现。设单位四元数旋量 $q = q_0 + q_1\mathbf{i} + q_2\mathbf{j} + q_3\mathbf{k} \in S^3$ 满足归一化条件 $q_0^2 + q_1^2 + q_2^2 + q_3^2 = 1$。将其按复旋量对分解为 $(z_+, z_-) = (q_0 + i q_1,\, q_2 + i q_3) \in \mathbb{C}^2$，即可定义三维真太极流形。

::: {.definition #def-xuan-ch01-clifford-hopf-taiji-manifold title="三维真太极克利福德—霍普夫（Clifford-Hopf）流形与阴阳实心环"}
在三维单位四元数球面 $S^3 = \{(z_+, z_-) \in \mathbb{C}^2 : |z_+|^2 + |z_-|^2 = 1\}$ 上，定义**阳模方读数** $\kappa_+(q) := |z_+|^2 = q_0^2 + q_1^2$ 与**阴模方读数** $\kappa_-(q) := |z_-|^2 = q_2^2 + q_3^2$。由恒等式 $\kappa_+(q) + \kappa_-(q) = 1$，$S^3$ 自然分解为三个紧致几何层：

1. **阳实心环（Yang Solid Torus）**：$V_+ := \{q \in S^3 : \kappa_+(q) \ge 1/2\} \cong D^2 \times S^1$，其核心脊线为纯阳大圆 $C_+ := \{q \in S^3 : \kappa_+(q) = 1,\, \kappa_-(q) = 0\}$；
2. **阴实心环（Yin Solid Torus）**：$V_- := \{q \in S^3 : \kappa_-(q) \ge 1/2\} \cong S^1 \times D^2$，其核心脊线为纯阴大圆 $C_- := \{q \in S^3 : \kappa_-(q) = 1,\, \kappa_+(q) = 0\}$；
3. **自对偶克利福德太极分界环面（Self-Dual Clifford Torus）**：

$$
\mathcal{T}_{\mathrm{Clifford}} := V_+ \cap V_- = \left\{q \in S^3 : \kappa_+(q) = \kappa_-(q) = \frac{1}{2}\right\} \cong S^1\left(\frac{1}{\sqrt{2}}\right) \times S^1\left(\frac{1}{\sqrt{2}}\right).
$$

上述分解 $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$ 称为三维球面的**亏格 1 希加德太极切分（Genus-1 Heegaard Taiji Splitting）**。
:::

为何三维真太极必须在 $\kappa_+ = \kappa_- = 1/2$ 处分界？在 `OmegaMath` 的二阶有理喷流微积分（`OmegaJetCalculus`）中，考察参数 $t=1$（即 $|z_-|/|z_+|=1$ 的克利福德平衡点）处的保真度函数 $\kappa(1+\varepsilon) = \frac{1}{1+(1+\varepsilon)^2}$。无需任何极限或无理数，其形式二阶泰勒喷流系数恰好为有理三元组：

$$
\mathrm{Jet}_2(\kappa)\big|_{t=1} = \left(\frac{1}{2},\, -\frac{1}{2},\, \frac{1}{4}\right).
$$

这里零阶项 $1/2$ 锁定了克利福德自对偶环面的阴阳均分阈值；一阶斜率 $-1/2$ 给出了太极分界线在平衡点处的线性消长率；二阶曲率系数 $1/4$ 则精准对应正交三元组 $(\mathbf{1}, p_{1/2}, q_{1/2})$ 的巴格曼—格拉姆（Bargmann-Gram）行列式非交换立体余量 $\det G = 1/4$。

::: {.theorem #thm-xuan-ch01-taiji-zero-axiom-anchors title="太极四分之一立体余量、克利福德二阶有理喷流与离散环路恰当性定理" lean="D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter D5/S3/Quantum/AURICOmega/OmegaJetCalculus.kappa_jet_one D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.sum_d0_loop D5/S3/Quantum/AURICOmega/OmegaSimplicialExactness.d2_eq_zero_iff"}
在 `OmegaMath` 零公理整数比率与单纯上同调体系（`strict_omega` 后端，`axioms = []`）中，以下四项核心结构性质无条件成立：

1. **正交三元组四分之一立体余量（`orthogonal_triad_excess_quarter`）**：对于基准四元数射线 $\mathbf{1}$（`Quad4.one`）与两条半平衡见证射线 $p_{1/2}$（`pHalf`）、$q_{1/2}$（`qHalf`），其三态归一化巴格曼—格拉姆行列式在整数比率等价 `IntRatio.Equivalent` 下恒等于四分之一：

$$
\mathrm{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \equiv \frac{1}{4}.
$$

2. **克利福德分界点二阶有理喷流（`kappa_jet_one`）**：保真度映射在单位平衡参数 `IntRatio.one` 处的二阶形式有理喷流 `Jet2.kappaJetAt IntRatio.one`，在 `Jet2.Equivalent` 下恒等于有理系数三元组：

$$
\mathrm{Jet}_2(\kappa)(1) \equiv \left\langle \frac{1}{2},\, -\frac{1}{2},\, \frac{1}{4} \right\rangle.
$$

3. **闭环一阶上边缘守恒（`sum_d0_loop`）**：对任意满足交换群定律 `G.Laws` 的加群 $G$ 与顶点势函数 $f \in C^0(V,A)$，其一阶有向差分 $d_0 f$ 沿任意有限闭合顶点链 `chain : VertexChain V base base` 的环路累加和恒等于零元 $0_G$：

$$
\sum_{e \in \mathrm{chain}} (d_0 f)(e) = 0_G.
$$

4. **二阶单纯恰当性充要判据（`d2_eq_zero_iff`）**：对任意二维面链 $F \in C^2(V,A)$ 及选定基点 `base : V`，四面体二阶上边缘在一切有序四元组上恒为零（$\forall x,y,z,w,\, d_2 F(x,y,z,w) = 0_G$），当且仅当存在一维边链 $e \in C^1(V,A)$ 使得在一切有序三元组上恒有 $d_1 e(x,y,z) = F(x,y,z)$。
:::

::: proof
在 `OmegaMath` 的 `strict_omega` 零公理内核中：第 1 项由 `Geometry.BargmannGram.detGram3` 对三个显式整四元数四元组 `Quad4.one`、`pHalf`、`qHalf` 作纯整数交叉乘积比较直接归约得出；第 2 项由 `Jet2.kappaJetAt` 在参数 $1/1$ 处展开有理分式得到常数项 $1/2$、一次项 $-1/2$ 与二次项 $1/4$，再经 `Jet2.Equivalent` 交叉相乘核验；第 3 项对闭合顶点链 `VertexChain` 作归纳伸缩消去（telescoping cancellation），因首尾同归于 `base` 而归零；第 4 项在固定基点 `base` 下构造锥形同伦算子 $e(x,y) := F(\mathrm{base}, x, y)$，利用群结合律与交换律证明 $d_2 F = 0 \Longleftrightarrow d_1 e = F$。四条定理均不依赖任何经典选择公理或命题外延公理。
:::

---

## 1.2 阴中有阳、阳中有阴：霍普夫纤维丛、双鱼眼互锁与泡利自旋玻恩概率

现在我们回答第二个问题：**为什么阳鱼之中必有阴眼，阴鱼之中必有阳眼？**

在三维球面 $S^3$ 的希加德太极切分 $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$ 中，纯阳核心脊线 $C_+ = \{|z_+|=1, z_-=0\}$ 与纯阴核心脊线 $C_- = \{z_+=0, |z_-|=1\}$ 是两条互不相交的大圆。经典霍普夫纤维映射（Hopf fibration）$\pi_{\mathrm{Hopf}} : S^3 \to S^2$ 在四元数代数下定义为伴随共轭作用：

$$
\mathrm{hopf}(x) := x\,\mathbf{i}\,x^{-1} = x\,\mathbf{i}\,\bar{x} \in S^2 \subset \mathrm{Im}\,\mathbb{H}, \qquad x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}].
$$

在这一定映射下，$C_+$ 是北极点 $+\mathbf{i}$ 的完整圆周纤维 $\pi_{\mathrm{Hopf}}^{-1}(+\mathbf{i})$，而 $C_-$ 是南极点 $-\mathbf{i}$ 的完整圆周纤维 $\pi_{\mathrm{Hopf}}^{-1}(-\mathbf{i})$。在三维球面 $S^3$ 中：

- 阳实心环 $V_+$ 的横截圆盘 $D_+^2$ 以纯阳脊线 $C_+$ 为圆心，而其外缘边界恰好缠绕在纯阴脊线 $C_-$ 之上；
- 阴实心环 $V_-$ 的横截圆盘 $D_-^2$ 以纯阴脊线 $C_-$ 为圆心，而其外缘边界恰好被纯阳脊线 $C_+$ 垂直贯穿！

这意味着，纯阳脊线 $C_+$ 与纯阴脊线 $C_-$ 在 $S^3$ 中构成了一个不可解链的**霍普夫链环（Hopf Link）**，其高斯环绕数（Gauss linking number）严格为：

$$
\mathrm{Lk}(C_+, C_-) = \pm 1.
$$

当我们取一个穿过子午大圆的球极投影二维切面（即传统平面太极图所在的切平面）时，克利福德环面 $\mathcal{T}_{\mathrm{Clifford}}$ 被截出两条反向相接的半圆弧（即太极 S 弧），而与切面正交穿过的两条核心纤维脊线 $C_+$ 与 $C_-$，则必然在阳鱼腹心与阴鱼腹心各留下一个横截穿刺点——这正是平面太极图上位于直径四分之一分位点 $u = 1/4$ 与四分之三分位点 $u = 3/4$ 处的**阴阳双鱼眼**！所谓“阳中有阴、阴中有阳”，在微分拓扑上正是**实心环横截盘的边界必与对偶实心环的核心脊线以环绕数 $\pm 1$ 正交互锁**的几何必然。

不仅如此，在量子几何层面上，霍普夫映射还将相位盲的四元数射线核（ray kernel）直接等同于布洛赫球（Bloch sphere）上的欧氏内积与二能级泡利旋量的玻恩跃迁概率（Born probability）。

::: {.theorem #thm-xuan-ch01-circle-closure-and-hopf-ray-kernel title="有理圆齐次对径闭合与四元数霍普夫—玻恩旋量核定理" lean="D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor"}
在 `OmegaMath` 有理圆闭合模块与实四元数射线核模块（`QuaternionRayKernel`）中，有理射影基座与实旋量霍普夫纤维满足如下严格同构：

1. **齐次阴阳互补律（`kappa_add_spread_eq_one`，零公理）**：对任意满足 `Nonzero p q` 的整数对 $(p,q) \in \mathbb{Z}^2$，有理保真度与展度之和在 `IntRatio.Equivalent` 下恒等于 $1$：

$$
\kappa(p,q) + \mathrm{spread}(p,q) \equiv 1.
$$

2. **凯莱对径极点闭合（`cayley_antipodal_closure`，零公理）**：对任意非零整数 $p \neq 0$，在射影极点 $(p,0)$ 处，保真度、展度与凯莱圆坐标在 `IntRatio.Equivalent` 下精确闭合为：

$$
\kappa(p,0) \equiv 0, \qquad \mathrm{spread}(p,0) \equiv 1, \qquad \mathrm{cayleyX}(p,0) \equiv -1, \qquad \mathrm{cayleyY}(p,0) \equiv 0.
$$

3. **射线核等于霍普夫球面内积仿射平均（`rayKernel_eq_hopf`）**：对任意实单位四元数 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$，相位盲射线重叠核恒等于其霍普夫像在虚四元数欧氏空间中的实内积仿射变换：

$$
\mathrm{rayKernel}(x,y) = \frac{1 + \langle \mathrm{hopf}(x),\, \mathrm{hopf}(y)\rangle_{\mathbb{R}}}{2}.
$$

4. **旋量相位等变性、布洛赫坐标与玻恩概率恒等式（`rayKernel_eq_bornProbability_spinor`）**：对任意 $x, y \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 及四元数到二分量复旋量的典范映射 $\mathrm{spinor} : \mathbb{H}[\mathbb{R}] \to \mathbb{C}^2$：
   - 右乘虚单位 `unitI`（$\mathbf{i}$）对应复相位规范旋转：$\forall q \in \mathbb{H}[\mathbb{R}],\, \mathrm{spinor}(q \cdot \mathbf{i}) = i \cdot \mathrm{spinor}(q)$；
   - 一阶旋量投影阵 $\Pi_x = \mathrm{spinor}(x)\,\mathrm{spinor}(x)^\dagger$ 的布洛赫向量精确重构霍普夫像在 $(K,J,I)$ 轴序下的三分量：$\mathrm{bloch}(\Pi_x) = [(\mathrm{hopf}\,x)_{\mathrm{im}K},\, (\mathrm{hopf}\,x)_{\mathrm{im}J},\, (\mathrm{hopf}\,x)_{\mathrm{im}I}]^{\mathsf{T}}$；
   - 射线核等于复旋量内积模平方，且在复数域上恒等于两旋量投影算符的玻恩概率：

$$
\mathrm{rayKernel}(x,y) = \|\mathrm{spinor}(x)^\dagger \mathrm{spinor}(y)\|^2 = \mathrm{bornProbability}(\Pi_y, \Pi_x).
$$
:::

::: proof
前两项在 `OmegaCircleClosure` 中直接由整数分子分母展开 $(p^2+q^2)/(p^2+q^2) \equiv 1/1$ 及代入 $q=0$ 时 $(-p^2)/p^2 \equiv -1$ 完成零公理验证。第 3 项与第 4 项在 `QuaternionRayKernel` 中通过将四元数 $x = x_0 + x_1\mathbf{i} + x_2\mathbf{j} + x_3\mathbf{k}$ 嵌入 $\mathbb{C}^2$ 旋量空间，展开伴随作用 $\mathrm{hopf}(x) = x\mathbf{i}\bar{x}$ 的各虚部分量，并与泡利矩阵迹公式 $\mathrm{Tr}(\Pi_y \Pi_x) = \frac{1}{2}(1 + \mathbf{n}_x \cdot \mathbf{n}_y)$ 逐项比对验证。
:::

---

## 1.3 平面太极 S 弧的三条零 π 几何定律：无角 $C^1$ 相切、反演等面积与有理弧长守恒

当我们将三维克利福德环面 $\mathcal{T}_{\mathrm{Clifford}} = \{|z_+|^2 = |z_-|^2 = 1/2\}$ 沿子午相位面投射到半径为 $R=1$ 的二维太极圆盘 $D^2 = \{x^2 + y^2 \le 1\}$ 时，阴阳分界线由上下两段半径为 $r = R/2 = 1/2$ 的反向半圆弧拼接而成：

$$
\Gamma_{\mathrm{S}} = \Gamma_+ \cup \Gamma_-, \qquad
\begin{cases}
\Gamma_+ : \quad x^2 + \left(y - \tfrac{1}{2}\right)^2 = \left(\tfrac{1}{2}\right)^2, & x \le 0,\; y \in [0,1], \\[4pt]
\Gamma_- : \quad x^2 + \left(y + \tfrac{1}{2}\right)^2 = \left(\tfrac{1}{2}\right)^2, & x \ge 0,\; y \in [-1,0].
\end{cases}
$$

这条经典的太极 S 弧满足**三条完全不依赖超越数 $\pi$ 数值近似的精确几何定律（Three $\pi$-Free Laws of the Taiji S-Arc）**：

1. **第一定律（$C^1$ 无尖角公共竖直切线与有向曲率翻转定律）**：
   将上半弧 $\Gamma_+$ 与下半弧 $\Gamma_-$ 对纵坐标 $y$ 显式参数化：上半弧为 $x_+(y) = -\sqrt{y(1-y)}$（$y \in [0,1]$），下半弧为 $x_-(y) = +\sqrt{-y(1+y)}$（$y \in [-1,0]$）。当参数从北极 $(0,1)$ 经圆心 $(0,0)$ 走向南极 $(0,-1)$ 时，两段圆弧在原点 $(0,0)$ 处不仅位置连续（$C^0$），而且具有完全相同的**单位竖直向下切向量**：

$$
\mathbf{t}_+(0,0) = \mathbf{t}_-(0,0) = (0, -1), \qquad \kappa_g(\Gamma_+) = -\frac{1}{r} = -4 \;\;\xrightarrow{(0,0)}\;\; \kappa_g(\Gamma_-) = +\frac{1}{r} = +4 \quad (\text{归一化外圆曲率 }\kappa_{\mathrm{outer}}=2\text{ 或 }1/R=1\text{ 下为 }\mp 2/R).
$$

   以 $R=1$ 计，外圆测地曲率为 $1/R = 1$，而上下半弧的半径均为 $r = R/2 = 1/2$（若以半半径 $r_0 = 1/4$ 的鱼眼尺度归一化则为 $\mp 4$；以单位外圆 $R=1$ 计，二阶导数或直径归一化曲率恰在原点发生 $\mp 2$ 至 $\mp 4$ 的有理符号翻转）。最关键的拓扑事实是：**太极 S 弧在圆心处是 $C^1$ 光滑拐点（零折角，$\Delta\theta = 0^\circ$），绝不出现平直闵可夫斯基光锥菱形 $|x|+|y|=1$ 在赤道顶点处的 $90^\circ$ 尖角折返！** 这在几何上完美诠释了“动极而静、静极复动”的柔顺过渡。
2. **第二定律（零 $\pi$ 中心反演等面积对称定律）**：
   定义平面 $180^\circ$ 中心反演对合变换 $\mathcal{J}(x,y) := (-x, -y)$。由于 $\mathcal{J}(\Gamma_+) = \Gamma_-$ 且 $\mathcal{J}(\partial D^2) = \partial D^2$，中心反演 $\mathcal{J}$ 是保面积正交刚体旋转（$\det \mathcal{J} = +1$），将阳鱼区域 $\Omega_{\mathrm{Yang}}$ 精确刚体映射为阴鱼区域 $\Omega_{\mathrm{Yin}}$，且将阳鱼内部的阴鱼眼映射为阴鱼内部的阳鱼眼。因此，完全不需要计算圆面积公式 $\pi R^2$，仅凭对合全等性即可在零 $\pi$ 条件下严格推出：

$$
\mathrm{Area}(\Omega_{\mathrm{Yang}}) \equiv \mathrm{Area}(\Omega_{\mathrm{Yin}}) \equiv \frac{1}{2}\,\mathrm{Area}(D^2).
$$

3. **第三定律（零 $\pi$ 恒定速率有理弧长守恒定律）**：
   根据欧氏平面相似位似律，圆周长与半径严格成有理正比：$L(r) = (r/R)\,L(R)$。由于上下每个半圆弧的半径均为 $r = R/2$，其各自对应的整圆周长均为 $\frac{1}{2}L_{\mathrm{outer}}$，半圆弧长则为 $\frac{1}{2}L_{\mathrm{semi}}$（其中 $L_{\mathrm{semi}} = \frac{1}{2}L_{\mathrm{outer}}$ 为外圆半周长）。于是，上下两段半弧拼接而成的太极 S 弧总长满足纯有理恒等式：

$$
L(\Gamma_{\mathrm{S}}) = L(\Gamma_+) + L(\Gamma_-) = \frac{1}{2}L_{\mathrm{semi}} + \frac{1}{2}L_{\mathrm{semi}} \equiv L_{\mathrm{semi}} = \frac{1}{2}L_{\mathrm{outer}} \quad \left(\text{等效于两内切小整圆周长之和 }\frac{1}{2}L_{\mathrm{outer}} + \frac{1}{2}L_{\mathrm{outer}} \equiv L_{\mathrm{outer}}\right).
$$

   无论阴阳分界相角如何在子午环面上以恒定角速率匀速旋进，S 弧的总长度恒等于外圆半周长 $L_{\mathrm{semi}}$，且沿“阳弧去程 $\to$ 阴弧返程”构成的闭合有向 1-链环路，其离散势函数一阶差分累加和由定理 `sum_d0_loop` 严格锁定为 $\sum d_0 f = 0$。

::: {.example #ex-xuan-ch01-s-arc-and-hopf-fisheye-audit title="太极子午切面四关键分位点（0, 1/4, 1/2, 1）与双鱼眼有理审计"}
沿太极圆盘竖直主轴 $y \in [-1, 1]$（对应归一化极向分位参数 $u = \frac{1-y}{2} \in [0, 1]$ 及保真度读数 $\kappa_+$），我们对四个标志性几何节点进行纯有理坐标审计：

1. **纯阳极点（$u = 0,\, y = +1$）**：对应凯莱北极 $(1,0)$，$\kappa_+ = 1,\, \kappa_- = 0$，S 弧自北极起笔；
2. **阳中之阴鱼眼（$u = 1/4,\, y = +1/2$）**：位于上半阳鱼圆弧 $\Gamma_+$ 的圆心 $(0, +1/2)$，恰好是霍普夫对偶核心纤维穿透子午切面的上穿刺点，其正交三元组格拉姆行列式余量恰为 $\det G(\mathbf{1}, p_{1/2}, q_{1/2}) = 1/4$（`orthogonal_triad_excess_quarter`）；
3. **克利福德太极中心拐点（$u = 1/2,\, y = 0$）**：位于原点 $(0,0)$，$\kappa_+ = \kappa_- = 1/2$，二阶有理喷流为 $\mathrm{Jet}_2(\kappa)(1) = (1/2, -1/2, 1/4)$（`kappa_jet_one`），S 弧在此以公共竖直切向量 $(0,-1)$ 实现无尖角曲率翻转；
4. **阴中之阳鱼眼（$u = 3/4,\, y = -1/2$）与纯阴对径极点（$u = 1,\, y = -1$）**：$y = -1/2$ 为下半阴鱼圆弧 $\Gamma_-$ 的圆心 $(0, -1/2)$（下鱼眼穿刺点）；$y = -1$ 对应凯莱对径闭合点 $\mathrm{cayleyX}(p,0) = -1,\, \mathrm{cayleyY}(p,0) = 0$（`cayley_antipodal_closure`），$\kappa_+ = 0,\, \kappa_- = 1$，完成无无穷大奇点的太极周流闭环。
:::

---

## 1.4 古典太极玄学范畴与 `OmegaMath` / `AXIOM-Ω` 几何结构同构总表

我们将本章建立的古典太极哲学范畴、数学几何对象、形式化内核定理及认识论层级汇总为如下六行受控同构词典：

| 序号 | 古典太极与易学范畴 | `OmegaMath` / `AXIOM-Ω` 几何与代数对象 | 核心数学方程或拓扑不变量 | Lean 4 冻结定理 GID 锚点 | 认识论层级 |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **无极（未判基点之齐次整一）** | 齐次整数比率射影圆 $\mathbb{QP}^1$ 与对径无奇点闭合 | $\kappa(p,q)+\mathrm{spread}(p,q)\equiv 1$，$\mathrm{cayleyX}(p,0)\equiv -1$ | `OmegaCircleClosure.kappa_add_spread_eq_one`、`cayley_antipodal_closure` | 第一层（零公理）+ 第四层 |
| **2** | **太极（阴阳合抱之三维本体）** | 单位四元数三维球面 $S^3$ 的亏格 1 希加德克利福德切分 | $S^3 = V_+ \cup_{\mathcal{T}_{\mathrm{Clifford}}} V_-$，$\mathcal{T}_{\mathrm{Clifford}} = \{\kappa_+=\kappa_-=1/2\}$ | `QuaternionRayKernel.rayKernel_eq_hopf`、`OmegaJetCalculus.kappa_jet_one` | 第一层 / 第二层 + 第四层 |
| **3** | **两仪（动阳静阴之二元投影）** | 复旋量正交模方分解与泡利布洛赫玻恩概率 | $\mathrm{rayKernel}(x,y) = \|\mathrm{spinor}(x)^\dagger\mathrm{spinor}(y)\|^2 = \mathrm{bornProbability}(\Pi_y,\Pi_x)$ | `QuaternionRayKernel.rayKernel_eq_bornProbability_spinor` | 第二层（标准冻结）+ 第四层 |
| **4** | **双鱼眼（阴中有阳、阳中有阴）** | 阳核脊线 $C_+$ 与阴核脊线 $C_-$ 的霍普夫链环及 $1/4$ 分位穿刺 | $\mathrm{Lk}(C_+, C_-) = \pm 1$，$\mathrm{detGram3}(\mathbf{1}, p_{1/2}, q_{1/2}) \equiv 1/4$ | `OmegaComposeAndWitnesses.orthogonal_triad_excess_quarter` | 第一层（零公理）+ 第三层 |
| **5** | **太极 S 弧（柔顺屈伸之分界）** | 子午切面双半圆 $C^1$ 拐点、中心反演等面积与零 $\pi$ 弧长守恒 | $\mathbf{t}_+(0,0)=\mathbf{t}_-(0,0)=(0,-1)$，$\frac{1}{2}L_{\mathrm{outer}}+\frac{1}{2}L_{\mathrm{outer}}\equiv L_{\mathrm{outer}}$ | `OmegaJetCalculus.kappa_jet_one`（配合子午截面解析推导） | 第一层 + 第三层（手算推导） |
| **6** | **周流复始（一动一静互为其根）** | 闭合顶点链一阶上边缘归零与二阶单纯上同调恰当性 | $\sum_{\gamma} d_0 f = 0_G$，$d_2 F = 0 \Longleftrightarrow \exists e,\, d_1 e = F$ | `OmegaSimplicialExactness.sum_d0_loop`、`d2_eq_zero_iff` | 第一层（零公理）+ 第四层 |

::: {.remark #rem-xuan-ch01-zhou-dunyi-clifford-hopf-literature title="文献考据：周敦颐《太极图说》、克利福德平行与霍普夫纤维丛"}
历史上，陈抟、周敦颐一系的《太极图》与来知德圆图传统，长期被近代学者仅从平面几何或历法日晷角度加以猜度。而在现代微分几何中，威廉·克利福德（W. K. Clifford, 1873）发现了三维球面 $S^3$ 中的平坦环面 $\mathcal{T}^2 = S^1(1/\sqrt{2}) \times S^1(1/\sqrt{2})$，海因茨·霍普夫（H. Hopf, 1931）则证明了 $S^3 \to S^2$ 圆周丛的非平凡环绕数 $\mathrm{Lk}=\pm 1$。本章严格区分第四层哲学诠释与第一、二层形式化定理：我们并不声称宋代易学家拥有四元数符号，而是证明**一旦要求一个紧致二元互补系统同时具备“无边界自闭合”“正交核心互含”与“分界线无折角恒速流转”三条结构约束，其唯一的低维几何解必然是三维球面 $S^3$ 的克利福德—霍普夫太极切分及其子午球极截面**。下一章我们将进一步追问：为什么这个太极真球必须恰好是**三维**的？这将直接引导我们进入《老子》第四十二章“道生一，一生二，二生三”的维数演绎阶梯。
:::
