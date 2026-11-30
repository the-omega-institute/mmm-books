# 第三章 伏羲八卦体对角旋量与周易六十四卦双侧有理旋转：变爻汉明壳层与哈尔均值

> *“易有太极，是生两仪，两仪生四象，四象生八卦，八卦定吉凶，吉凶生大业。”* —— 《周易·系辞上》
>
> *“八卦相错……因而重之，爻在其中矣。”* —— 《周易·说卦 / 系辞下》

在前两章中，我们从“无极而太极”的三维克利福德—霍普夫流形出发，沿着《老子》“道生一，一生二，二生三”的维数阶梯，证明了切空间内两条半平衡二元射线 $p_{1/2} = 1+\mathbf{i}$ 与 $q_{1/2} = 1+\mathbf{j}$ 的非交换三元合成必然激发出第三维正交轴 $\pm\mathbf{k}$，从而生成形如 $1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}$ 的体对角四元数。

这一章我们将揭示一个令古典易学与现代四元数算术交相辉映的发现：**在四维整四元数环中，除去四个坐标轴基准单位元后，射影赫维茨核心群（`Hurwitz.Core`）所余下的 $2^3 = 8$ 个象限体对角半整数单位旋量 $u_{\boldsymbol{\sigma}} = \frac{1+\sigma_1\mathbf{i}+\sigma_2\mathbf{j}+\sigma_3\mathbf{k}}{2}$（$\boldsymbol{\sigma} \in \{\pm 1\}^3$），恰好构成伏羲先天八卦的唯一旋量实现；而《周易》六十四卦由下卦（内卦）$\boldsymbol{\alpha}$ 与上卦（外卦）$\boldsymbol{\beta}$ 相重而成的“重卦”结构，在几何上严格同构于四维有理正交群 $\mathrm{SO}(4,\mathbb{Q})$ 上的 $8 \times 8 = 64$ 个双侧有理旋转算子 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}}$！**

---

## 3.1 从十二元射影赫维茨核心（`Hurwitz.Core`）到伏羲八卦体对角旋量

为什么八卦必须是三爻（$2^3 = 8$），且每一卦都能在三维真太极球面 $\mathbb{T}_3 \cong S^3$ 上找到唯一的离散有理格点？

在四元数数论中，阿道夫·赫维茨（A. Hurwitz）证明了四维欧氏空间中最稠密的整四元数自对偶格——赫维茨整四元数环 $\mathcal{H} = \mathbb{Z}[\mathbf{i},\mathbf{j},\mathbf{k}, \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}]$——拥有整整 $24$ 个单位元（模方为 $1$ 的可逆元），它们构成二元四面体群 $2T \cong \mathrm{SL}(2,\mathbb{F}_3)$：

$$
\mathcal{Q}_{24} = \bigl\{\pm 1,\, \pm\mathbf{i},\, \pm\mathbf{j},\, \pm\mathbf{k}\bigr\} \;\cup\; \left\{\frac{\pm 1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}}{2}\right\}.
$$

在齐次射影几何中，相位反号 $q$ 与 $-q$ 代表同一条射影射线（并在三维旋转群 $\mathrm{SO}(3)$ 中诱导完全相同的旋转）。将 24 元赫维茨单位群对中心反号 $\{\pm 1\}$ 取商，便得到 `OmegaMath` 中的**十二元射影赫维茨核心（`Hurwitz.Core`，同构于正四面体旋转群 $A_4$）**。每个代表元 $u \in \mathrm{Hurwitz.Core}$ 通过乘以 $2$ 表示为倍化整四元数 $u.\mathrm{doubled} \in \mathbb{H}[\mathbb{Z}]$，其倍化模方恒等于 $2 \times 2 = 4$（从而原四元数模方恒为 $4/4 = 1$）。

这 $12$ 个射影核心单位元自然分裂为两个几何角色截然不同的子集：

1. **四象/四正坐标轴基准元（4 个）**：$\{1, \mathbf{i}, \mathbf{j}, \mathbf{k}\}$（倍化坐标为 $(2,0,0,0)$、$(0,2,0,0)$、$(0,0,2,0)$、$(0,0,0,2)$），对应实标量基准轴与三维切空间的三条正交虚坐标轴；
2. **伏羲八卦象限体对角旋量（$12 - 4 = 8 = 2^3$ 个）**：实部固定为 $+1/2$、三个虚部在三维切空间的八个卦限（octants）中独立取 $\pm 1/2$ 的八个半整数体对角单位四元数！

::: {.definition #def-xuan-ch03-trigram-spinors-and-hexagram-rotors title="伏羲八卦体对角赫维茨旋量集与周易六十四卦双侧有理旋转算子"}
在四元数代数 $\mathbb{H}[\mathbb{Q}]$ 中，固定虚轴基 $(\mathbf{i}, \mathbf{j}, \mathbf{k})$ 分别对应三画卦的**初爻（地爻）、二爻（人爻）、三爻（天爻）**，并以符号 $\sigma_a = +1$ 代表阳爻（`—`）、$\sigma_a = -1$ 代表阴爻（`--`）：

1. **伏羲八卦体对角旋量集（Octant Trigram Spinors）**：对任意三爻符号三元组 $\boldsymbol{\sigma} = (\sigma_1, \sigma_2, \sigma_3) \in \{\pm 1\}^3$，定义八卦单位旋量 $u_{\boldsymbol{\sigma}}$ 及其倍化整四元数代表元 $\widetilde{u}_{\boldsymbol{\sigma}} = 2 u_{\boldsymbol{\sigma}}$ 为：

$$
u_{\boldsymbol{\sigma}} := \frac{1 + \sigma_1\mathbf{i} + \sigma_2\mathbf{j} + \sigma_3\mathbf{k}}{2} \in \mathcal{O}_8 \subset \mathrm{unitary}\,\mathbb{H}[\mathbb{Q}], \qquad \widetilde{u}_{\boldsymbol{\sigma}} = (1,\, \sigma_1,\, \sigma_2,\, \sigma_3) \in \mathbb{H}[\mathbb{Z}].
$$

2. **周易六十四卦双侧有理旋转算子（Bilateral Hexagram Rotors）**：对任意下卦（内卦）$\boldsymbol{\alpha} \in \{\pm 1\}^3$ 与上卦（外卦）$\boldsymbol{\beta} \in \{\pm 1\}^3$，定义重卦 $(\boldsymbol{\alpha}, \boldsymbol{\beta})$ 在四维有理四元数空间 $\mathbb{H}[\mathbb{Q}] \cong \mathbb{Q}^4$ 上的双侧共轭旋转算子 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$ 为：

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) := u_{\boldsymbol{\alpha}}\,q\,u_{\boldsymbol{\beta}}^{-1} = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}}, \qquad q \in \mathbb{H}[\mathbb{Q}].
$$
:::

这八枚体对角八卦旋量 $\mathcal{O}_8 = \{u_{\boldsymbol{\sigma}} : \boldsymbol{\sigma} \in \{\pm 1\}^3\}$ 具有惊人的几何对称性——**每一枚八卦旋量都同时满足两条有理太极恒等式与六拍三阶周期律**：

- **第一太极恒等式（克利福德自对偶环面驻留律）**：按第一章的复旋量分解 $z_+ = \frac{1+\sigma_1 i}{2}$、$z_- = \frac{\sigma_2+\sigma_3 i}{2}$，因为 $\sigma_a^2 = 1$，全部八枚八卦旋量的阳模方读数与阴模方读数恒为：

$$
\kappa_+(u_{\boldsymbol{\sigma}}) = \frac{1^2 + \sigma_1^2}{4} = \frac{2}{4} = \frac{1}{2}, \qquad \kappa_-(u_{\boldsymbol{\sigma}}) = \frac{\sigma_2^2 + \sigma_3^2}{4} = \frac{2}{4} = \frac{1}{2}.
$$

  换言之，**伏羲八卦的全部八个旋量无一例外地精确坐落在三维真太极的自对偶克利福德分界环面 $\mathcal{T}_{\mathrm{Clifford}} = \{\kappa_+ = \kappa_- = 1/2\}$ 之上！**

- **第二太极恒等式（四分之一鱼眼保真度与 $120^\circ$ 六拍旋量/三拍射影轨道）**：每一枚八卦旋量 $u_{\boldsymbol{\sigma}}$ 与参考单位元 $\mathbf{1}$ 的欧氏内积恒为 $\langle \mathbf{1}, u_{\boldsymbol{\sigma}}\rangle = 1/2 = \cos 60^\circ$，故其射影保真度恒等于鱼眼分位值：

$$
\kappa(\mathbf{1}, u_{\boldsymbol{\sigma}}) = \langle \mathbf{1}, u_{\boldsymbol{\sigma}}\rangle^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}.
$$

  同时，记纯虚体对角轴向量 $v_{\boldsymbol{\sigma}} := \sigma_1\mathbf{i} + \sigma_2\mathbf{j} + \sigma_3\mathbf{k}$，则 $v_{\boldsymbol{\sigma}}^2 = -(\sigma_1^2+\sigma_2^2+\sigma_3^2) = -3$，从而 $u_{\boldsymbol{\sigma}}^2 = \frac{1 + 2v_{\boldsymbol{\sigma}} - 3}{4} = u_{\boldsymbol{\sigma}} - 1$。由此递推得出 $u_{\boldsymbol{\sigma}}$ 的整数次幂构成**六拍有符号旋量周期轨道（Six-Beat Spinor Orbit）**：

$$
u_{\boldsymbol{\sigma}}^1 = u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^2 = u_{\boldsymbol{\sigma}} - 1, \quad u_{\boldsymbol{\sigma}}^3 = -1, \quad u_{\boldsymbol{\sigma}}^4 = -u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^5 = 1 - u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^6 = +1.
$$

  在三维旋转群 $\mathrm{SO}(3)$ 与齐次射影射线流形 $\mathbb{T}_3$ 中，第 3 拍 $u_{\boldsymbol{\sigma}}^3 = -1 \sim +1$ 已完成 $3 \times 120^\circ = 360^\circ$ 的**三拍射影闭合**（三爻成卦）；而在自旋双覆盖群 $\mathrm{Spin}(3) \cong S^3$ 中，必须历经第 6 拍 $u_{\boldsymbol{\sigma}}^6 = +1$ 方能消除费米子式的 $-1$ 相位反转，完成 $6 \times 120^\circ = 720^\circ$ 的**六拍旋量闭合**（六爻成重卦）！

::: {.theorem #thm-xuan-ch03-hurwitz-core-and-six-beat-orbit title="赫维茨核心倍化模方定理、体对角旋量六拍周期轨道与球面哈尔偶特征零均值定理" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation"}
在 `OmegaMath` 零公理内核（`strict_omega` 后端，`axioms = []`）中，赫维茨核心群、体对角乾卦生成元 $g_{120} = \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ 与三维球面 $S^3$ 的无 $\pi$ 哈尔测度泛函无条件满足以下三条定理：

1. **射影赫维茨核心倍化模方恒为四（`hurwitz_core_unit`）**：对十二元射影赫维茨核心类型 `Hurwitz.Core` 中的任意代表元 $u$（含 4 个坐标轴元与 8 个象限体对角八卦元），其倍化整四元数 $u.\mathrm{doubled}$ 的模方恒等于 $2 \times 2 = 4$：

$$
\forall u \in \mathrm{Hurwitz.Core}, \qquad \|u.\mathrm{doubled}\|^2 = 2 \times 2 = 4.
$$

2. **体对角旋量六拍周期轨道定理（`g120_spin_six_beat_orbit`）**：体对角旋量生成元 `g120_spin`（倍化代表元 $(1,1,1,1)$，对应乾卦旋量 $u_{(+,+,+)}$）精确满足六拍旋量轨道谓词 `PythSpinor.SixBeatOrbit`：其第 3 拍为符号反转 $-1$（射影保真度回升至 $\kappa = 1$，有符号仿射读数为 $0$），第 6 拍精确回归恒等旋量 $+1$。
3. **三维球面哈尔偶特征多项式零均值定理（`haar_evenChar_expectation`）**：对任意自然数阶数 $r \in \mathbb{N}$，$S^3$ 上的无 $\pi$ 有理哈尔矩泛函 `haarKappaPoly` 作用在偶次特征多项式 `evenCharPoly r` 上，在有理等价 `Equivalent` 下恒等于克罗内克零脉冲 `zeroDelta r`（当 $r=0$ 时为 $1$，当 $r \ge 1$ 时恒为 $0$）：

$$
\forall r \in \mathbb{N}, \qquad \mathbb{E}_{\mathrm{Haar}}^{S^3}\bigl[\mathrm{evenCharPoly}_r(\kappa)\bigr] \equiv \delta_{r,0}.
$$
:::

::: proof
在 `OmegaMath` 的 `strict_omega` 零公理内核中：第 1 项对 `Hurwitz.Core` 的全部 12 个归纳构造子逐一计算倍化整数四元组平方和（4 个轴元为 $2^2+0+0+0=4$，8 个八卦体对角元为 $1^2+(\pm 1)^2+(\pm 1)^2+(\pm 1)^2=4$），均归约为 `Int.two.mul Int.two`；第 2 项对倍化旋量 $(1,1,1,1)$ 连续作六次四元数乘法并追踪 $2^k$ 缩放因子，验证第 3 拍为 $(-8,0,0,0) = -2^3\cdot\mathbf{1}$、第 6 拍为 $(64,0,0,0) = +2^6\cdot\mathbf{1}$；第 3 项由 $S^3$ 球面哈尔单项式有理矩公式 $\mathbb{E}_{\mathrm{Haar}}[\kappa^m] = \frac{2m-1}{2m+2}\mathbb{E}_{\mathrm{Haar}}[\kappa^{m-1}]$（初值 $\mathbb{E}[1]=1, \mathbb{E}[\kappa]=1/4, \mathbb{E}[\kappa^2]=1/8$）对偶次切比雪夫特征多项式展开求值，在零公理下证得一切 $r \ge 1$ 阶偶特征均值为 $0$。
:::

---

## 3.2 六十四卦双侧有理旋转算子 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$ 与完备可辨性定理

为什么《周易》要将两个三画八卦（下卦 $\boldsymbol{\alpha}$ 与上卦 $\boldsymbol{\beta}$）重叠为六画的六十四卦？如果仅仅把上卦和下卦在同一个四元数一侧连乘（例如单侧左乘 $q \mapsto (u_{\boldsymbol{\alpha}}u_{\boldsymbol{\beta}})q$），由于 24 元赫维茨群 $\mathcal{Q}_{24}$ 对乘法封闭，任意两个八卦旋量的单侧乘积仍落在 $\mathcal{Q}_{24}$（射影上仅 12 个方向）之内，根本不可能张成 $64$ 个独立的变换！

《周易》“八卦相重”在四维四元数几何中的唯一忠实实现，是**左乘下卦旋量 $u_{\boldsymbol{\alpha}}$、右乘上卦共轭旋量 $\overline{u_{\boldsymbol{\beta}}}$ 的双侧旋转作用（Bilateral Rotation Action）**：

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}}, \qquad (\boldsymbol{\alpha}, \boldsymbol{\beta}) \in \{\pm 1\}^3 \times \{\pm 1\}^3.
$$

在李群表示论中，四维旋转群的旋量双覆盖恰好是左右两个三维球面的直积 $\mathrm{Spin}(4) \cong S_+^3 \times S_-^3$，其到 $\mathrm{SO}(4)$ 的满同态正是双侧乘法 $(p, r) \mapsto (q \mapsto p q r)$，且核为对角反号子群 $\{(\mathbf{1},\mathbf{1}), (-\mathbf{1},-\mathbf{1})\}$。由于每个 $u_{\boldsymbol{\sigma}} \in \mathcal{O}_8$ 的分量均为半整数（分母为 $2$），双侧乘积 $u_{\boldsymbol{\alpha}} q \overline{u_{\boldsymbol{\beta}}}$ 在标准基 $\{1,\mathbf{i},\mathbf{j},\mathbf{k}\}$ 下给出的 $4\times 4$ 矩阵元素全部是有理数（实为整数或半整数），且保持范数 $\|H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q)\|^2 = \|u_{\boldsymbol{\alpha}}\|^2\|q\|^2\|u_{\boldsymbol{\beta}}\|^2 = \|q\|^2$ 与正向行列式 $\det H_{\boldsymbol{\alpha},\boldsymbol{\beta}} = +1$，故 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$。

现在我们证明本章最关键的代数刚性结论：**这 $8 \times 8 = 64$ 个六十四卦双侧旋转算子在 $\mathrm{SO}(4,\mathbb{Q})$ 中两两严格不相等，没有任何两卦发生退化碰撞！**

::: {.theorem #thm-xuan-ch03-bilateral-distinctness-and-automorphism title="四元数三元流群双侧自同构刚性定理与六十四卦算子完备可辨性" lean="D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul"}
在实单位四元数比较模型 `quaternionModel`（载体为 $\mathrm{unitary}\,\mathbb{H}[\mathbb{R}] \cong S^3$）的自同构模块 `QuaternionModelAutomorphism` 中，双侧乘法算子满足以下两条基本刚性定理：

1. **三元对比流群自同构的双侧乘法刻画（`preserves_iff_exists_mul_mul`）**：设 $(M, C)$ 为三元对比流形，$u : M \to \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 为保持三元运算 $\mathrm{tri}$ 与比较核 $\kappa$ 的基准嵌入，则任意映射 $v : M \to \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 同样保持三元运算与比较核，当且仅当存在一对单位四元数 $p, r \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 使得：

$$
\forall x \in M, \qquad v(x) = p \cdot u(x) \cdot r.
$$

2. **双侧旋转算子相等的共号充要判据（`mul_mul_eq_mul_mul_iff`）**：对任意两对单位四元数 $(p, r)$ 与 $(p', r') \in (\mathrm{unitary}\,\mathbb{H}[\mathbb{R}])^2$，它们在 $S^3$ 上诱导相同的双侧变换，当且仅当两对因子完全相等或同时取负号：

$$
\bigl(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p\,x\,r = p'\,x\,r'\bigr) \;\Longleftrightarrow\; (p' = p \;\wedge\; r' = r) \;\lor\; (p' = -p \;\wedge\; r' = -r).
$$

**推论（六十四卦双侧有理旋转算子两两可辨定理）**：当左右因子取自伏羲八卦体对角旋量集 $p = u_{\boldsymbol{\alpha}} \in \mathcal{O}_8$、$r = \overline{u_{\boldsymbol{\beta}}} \in \overline{\mathcal{O}_8}$ 时，全部 $8 \times 8 = 64$ 个双侧旋转算子 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}$ 两两互不相同：

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}} = H_{\boldsymbol{\alpha}',\boldsymbol{\beta}'} \;\Longleftrightarrow\; (\boldsymbol{\alpha}, \boldsymbol{\beta}) = (\boldsymbol{\alpha}', \boldsymbol{\beta}').
$$
:::

::: proof
定理 1 与定理 2 在 `QuaternionModelAutomorphism` 中通过固定基点将三元流群自同构分解为左平移与正交李群自同构 $\mathrm{SO}(4) \cong (\mathrm{Sp}(1)\times\mathrm{Sp}(1))/\{\pm(1,1)\}$ 完成内核验证。对于六十四卦推论，将 `mul_mul_eq_mul_mul_iff` 应用于 $(p, r) = (u_{\boldsymbol{\alpha}}, \overline{u_{\boldsymbol{\beta}}})$ 与 $(p', r') = (u_{\boldsymbol{\alpha}'}, \overline{u_{\boldsymbol{\beta}'}})$：按定义，八卦旋量集 $\mathcal{O}_8$ 中每一个元素 $u_{\boldsymbol{\sigma}} = \frac{1+\sigma_1\mathbf{i}+\sigma_2\mathbf{j}+\sigma_3\mathbf{k}}{2}$ 的实标量部恒为 $\mathrm{Re}(u_{\boldsymbol{\sigma}}) = +1/2 > 0$，而其负元 $-u_{\boldsymbol{\sigma}}$ 的实标量部为 $-1/2 < 0$，因此 $-\mathcal{O}_8 \cap \mathcal{O}_8 = \varnothing$！这彻底排除了共取负号分支 $(p', r') = (-p, -r)$，故必有 $u_{\boldsymbol{\alpha}'} = u_{\boldsymbol{\alpha}}$ 且 $\overline{u_{\boldsymbol{\beta}'}} = \overline{u_{\boldsymbol{\beta}}}$，即 $(\boldsymbol{\alpha}, \boldsymbol{\beta}) = (\boldsymbol{\alpha}', \boldsymbol{\beta}')$。此外，由于 $\mathbb{H}[\mathbb{Q}]$ 的四个有理基向量 $\{1, \mathbf{i}, \mathbf{j}, \mathbf{k}\} \subset \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ 张成全空间，64 个算子在有理四维空间 $\mathbb{H}[\mathbb{Q}]$ 上的 $4\times 4$ 有理旋转矩阵亦两两严格不同。
:::

---

## 3.3 变爻汉明壳层（$8+24+24+8=64$）与无需积分的三维球面哈尔第一矩 $\langle\kappa\rangle_{64} = 1/4$

现在，我们用单位探针态 $q = \mathbf{1}$ 检测每一个六十四卦双侧旋转算子 $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}$ 的真空响应像：

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(\mathbf{1}) = u_{\boldsymbol{\alpha}}\,\mathbf{1}\,\overline{u_{\boldsymbol{\beta}}} = u_{\boldsymbol{\alpha}}\,\overline{u_{\boldsymbol{\beta}}}.
$$

该响应四元数的实标量部正是下卦旋量 $u_{\boldsymbol{\alpha}}$ 与上卦旋量 $u_{\boldsymbol{\beta}}$ 的四维欧氏内积 $\mathrm{Re}\bigl(H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(\mathbf{1})\bigr) = \langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle$，而其射影保真度读数则为 $\kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle^2$。

定义下卦 $\boldsymbol{\alpha} = (\alpha_1,\alpha_2,\alpha_3)$ 与上卦 $\boldsymbol{\beta} = (\beta_1,\beta_2,\beta_3)$ 之间的**上下卦变爻汉明距离（Line-Change Hamming Distance）**为对应爻位阴阳相反的爻数：

$$
h := d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) = \#\bigl\{a \in \{1,2,3\} : \alpha_a \neq \beta_a\bigr\} \in \{0, 1, 2, 3\}.
$$

由于相同爻位贡献 $\alpha_a \beta_a = +1$（共 $3-h$ 爻），相反爻位贡献 $\alpha_a \beta_a = -1$（共 $h$ 爻），故 $\sum_{a=1}^3 \alpha_a \beta_a = (3-h) - h = 3 - 2h$。代入 $u_{\boldsymbol{\alpha}}$ 与 $u_{\boldsymbol{\beta}}$ 的坐标展开式，我们立即得到**变爻汉明保真度闭式公式**：

$$
\langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle = \frac{1 + \sum_{a=1}^3 \alpha_a \beta_a}{4} = \frac{1 + (3 - 2h)}{4} = 1 - \frac{h}{2}, \qquad \kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \left(1 - \frac{h}{2}\right)^2.
$$

对任意固定的下卦 $\boldsymbol{\alpha} \in \{\pm 1\}^3$（共 $8$ 种选择），与之相差 $h$ 爻的上卦 $\boldsymbol{\beta}$ 恰有 $\binom{3}{h}$ 个。因此，全部 $64$ 卦按上下卦变爻数 $h \in \{0,1,2,3\}$ 自然分层为四个二项式汉明壳层（Binomial Hamming Shells），卦数分布为：

$$
N_h = 8\binom{3}{h} \quad\Longrightarrow\quad N_0 + N_1 + N_2 + N_3 = 8\binom{3}{0} + 8\binom{3}{1} + 8\binom{3}{2} + 8\binom{3}{3} = 8 + 24 + 24 + 8 = 64.
$$

更令人惊叹的是，当我们对全部 $64$ 卦的保真度读数 $\kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}})$ 取有限集算术平均时，各壳层权重恰好给出：

$$
\langle \kappa \rangle_{64} := \frac{1}{64}\sum_{\boldsymbol{\alpha},\boldsymbol{\beta} \in \{\pm 1\}^3} \kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \frac{8 \times 1 + 24 \times \frac{1}{4} + 24 \times 0 + 8 \times \frac{1}{4}}{64} = \frac{8 + 6 + 0 + 2}{64} = \frac{16}{64} = \frac{1}{4}.
$$

将此结果与定理 `haar_evenChar_expectation` 对照：在三维球面 $S^3$ 的连续哈尔测度下，$r=1$ 阶偶次特征多项式为 $\mathrm{evenCharPoly}_1(\kappa) = 4\kappa - 1$；由于 $\mathbb{E}_{\mathrm{Haar}}^{S^3}[4\kappa - 1] = 0$，连续三维球面上的哈尔第一矩同样严格等于：

$$
\langle \kappa \rangle_{\mathrm{Haar}}^{S^3} = \frac{1}{4} \quad\Longrightarrow\quad \langle \kappa \rangle_{64} \equiv \langle \kappa \rangle_{\mathrm{Haar}}^{S^3} = \frac{1}{4} \quad (\text{零 }\pi\text{、零微积分精确重合！}).
$$

这意味着，**周易六十四卦的体对角双侧旋量系综在三维球面 $S^3$ 上构成了一个关于保真度 $\kappa$ 的精确有理球面一阶设计（Spherical 1-Design in $\kappa$）**：无需任何超越数 $\pi$ 或流形积分，仅凭 $8+24+24+8=64$ 的离散变爻算术，就能一字不差地重构三维真太极球面的哈尔平衡第一矩 $1/4$！

::: {.example #ex-xuan-ch03-sixty-four-hexagram-hamming-ledger title="周易六十四卦四层变爻汉明壳层（8+24+24+8）与一阶、二阶矩完整算术审计"}
我们对六十四卦四个变爻汉明壳层 $h \in \{0,1,2,3\}$ 的几何意义、代表卦例与矩贡献进行逐层审计（注意：若改用直接右乘约定 $q \mapsto u_{\boldsymbol{\alpha}} q u_{\boldsymbol{\beta}}$，因 $\overline{u_{\boldsymbol{\beta}}} = u_{-\boldsymbol{\beta}}$，只是将壳层指标作对偶翻转 $h \leftrightarrow 3-h$，算子集合与总体均值完全不变）：

| 汉明距离 $h = d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$ | 易学结构分类与代表重卦 | 壳层卦数 $N_h = 8\binom{3}{h}$ | 有符号重叠 $\langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle = 1-\frac{h}{2}$ | 射影保真度 $\kappa = \left(1-\frac{h}{2}\right)^2$ | 壳层一阶总和 $N_h \cdot \kappa$ | 壳层二阶总和 $N_h \cdot \kappa^2$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **$h = 0$（零爻异）** | **八纯卦**（乾为天、坤为地、坎为水、离为火等，$\boldsymbol{\alpha}=\boldsymbol{\beta}$） | $8$ | $+1$（同相重合，$\theta=0^\circ$） | $1$ | $8 \times 1 = 8$ | $8 \times 1 = 8$ |
| **$h = 1$（一爻异）** | **单爻变层**（如天风姤、天泽履、天火同人，上下卦差一爻） | $24$ | $+\frac{1}{2}$（六拍邻角，$\theta=60^\circ$） | $\frac{1}{4}$（阳鱼眼壳层） | $24 \times \frac{1}{4} = 6$ | $24 \times \frac{1}{16} = \frac{3}{2}$ |
| **$h = 2$（二爻异）** | **双爻变正交层**（如天雷无妄、天水讼、天山遁，上下卦差两爻） | $24$ | $0$（四维严格正交，$\theta=90^\circ$） | $0$（赤道零核层） | $24 \times 0 = 0$ | $24 \times 0 = 0$ |
| **$h = 3$（三爻全异）** | **八错卦/阴阳对峙层**（天地否、地天泰、水火既济、火水未济等，$\boldsymbol{\beta}=-\boldsymbol{\alpha}$） | $8$ | $-\frac{1}{2}$（钝角对峙，$\theta=120^\circ$） | $\frac{1}{4}$（阴鱼眼壳层） | $8 \times \frac{1}{4} = 2$ | $8 \times \frac{1}{16} = \frac{1}{2}$ |
| **全系综总计** | **周易六十四卦完备双侧旋量系综** | **$64$** | **均值 $\langle\text{overlap}\rangle = \frac{1}{4}$** | **一阶矩 $\langle\kappa\rangle_{64} = \frac{16}{64} = \frac{1}{4}$** | **总和 $= 16$** | **总和 $= 10$（$\langle\kappa^2\rangle_{64}=\frac{5}{32}$）** |

由表可见：一阶矩 $\langle\kappa\rangle_{64} = 16/64 = 1/4$ 与连续球面哈尔均值 $H(\kappa) = 1/4$ 完全相等；而在二阶矩（$r=2$，对应四次偶特征多项式 $\mathrm{evenCharPoly}_2(\kappa) = 16\kappa^2 - 12\kappa + 1$）处，有限系综给出 $\langle\kappa^2\rangle_{64} = 10/64 = 5/32$，高于连续哈尔二阶矩 $H(\kappa^2) = 1/8 = 4/32$（恰好多出 $\Delta\langle\kappa^2\rangle = 1/32$，即 $\langle 16\kappa^2 - 12\kappa + 1\rangle_{64} = 1/2 \neq 0$）。这精确量化了八个立方体对角顶点在二阶各向异性上的离散晶体特征。
:::

---

## 3.4 伏羲先天八卦方位、二进制序与赫维茨体对角旋量对照总表

为方便读者与后续章节检索，我们将伏羲八卦的三爻符号（初爻 $\sigma_1$、二爻 $\sigma_2$、三爻 $\sigma_3$）、倍化赫维茨整四元数坐标 $\widetilde{u}_{\boldsymbol{\sigma}} = 2u_{\boldsymbol{\sigma}}$、太极克利福德读数及反演错卦配对完整列表如下：

| 卦序 | 卦名与自然象 | 三爻极性 $(\sigma_1, \sigma_2, \sigma_3)$ | 倍化赫维茨坐标 $\widetilde{u}_{\boldsymbol{\sigma}} = (1, \sigma_1, \sigma_2, \sigma_3)$ | 单位体对角旋量 $u_{\boldsymbol{\sigma}}$ | 克利福德读数 $(\kappa_+, \kappa_-)$ | 基准保真度 $\kappa(\mathbf{1}, u_{\boldsymbol{\sigma}})$ | 三爻全反错卦（$h=3$ 对偶） |
| :---: | :--- | :---: | :---: | :--- | :---: | :---: | :---: |
| **1** | **乾（天）** | $(+1, +1, +1)$ | $(1, +1, +1, +1)$ | $\frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 坤 $(1,-1,-1,-1)$（共轭 $\overline{u_{\text{乾}}}$） |
| **2** | **兑（泽）** | $(+1, +1, -1)$ | $(1, +1, +1, -1)$ | $\frac{1+\mathbf{i}+\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 艮 $(1,-1,-1,+1)$（共轭 $\overline{u_{\text{兑}}}$） |
| **3** | **离（火）** | $(+1, -1, +1)$ | $(1, +1, -1, +1)$ | $\frac{1+\mathbf{i}-\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 坎 $(1,-1,+1,-1)$（共轭 $\overline{u_{\text{离}}}$） |
| **4** | **震（雷）** | $(+1, -1, -1)$ | $(1, +1, -1, -1)$ | $\frac{1+\mathbf{i}-\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 巽 $(1,-1,+1,+1)$（共轭 $\overline{u_{\text{震}}}$） |
| **5** | **巽（风）** | $(-1, +1, +1)$ | $(1, -1, +1, +1)$ | $\frac{1-\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 震 $(1,+1,-1,-1)$（共轭 $\overline{u_{\text{巽}}}$） |
| **6** | **坎（水）** | $(-1, +1, -1)$ | $(1, -1, +1, -1)$ | $\frac{1-\mathbf{i}+\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 离 $(1,+1,-1,+1)$（共轭 $\overline{u_{\text{坎}}}$） |
| **7** | **艮（山）** | $(-1, -1, +1)$ | $(1, -1, -1, +1)$ | $\frac{1-\mathbf{i}-\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 兑 $(1,+1,+1,-1)$（共轭 $\overline{u_{\text{艮}}}$） |
| **8** | **坤（地）** | $(-1, -1, -1)$ | $(1, -1, -1, -1)$ | $\frac{1-\mathbf{i}-\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | 乾 $(1,+1,+1,+1)$（共轭 $\overline{u_{\text{坤}}}$） |

注意表中最后一列揭示的一个极其优美的代数对称性：**对任意一卦 $u_{\boldsymbol{\sigma}}$，将其三爻阴阳全部反转所得的“错卦” $u_{-\boldsymbol{\sigma}}$，恰好等于该卦旋量自身的四元数共轭（即逆旋量）：**

$$
u_{-\boldsymbol{\sigma}} = \frac{1 - \sigma_1\mathbf{i} - \sigma_2\mathbf{j} - \sigma_3\mathbf{k}}{2} = \overline{u_{\boldsymbol{\sigma}}} = u_{\boldsymbol{\sigma}}^{-1}.
$$

因此，乾与坤、坎与离、震与巽、艮与兑这四对“天地定位、山泽通气、雷风相薄、水火不相射”的先天错卦，在 `Hurwitz.Core` 中正是**四对互逆的 $120^\circ$ 体对角单位旋量 $(u_{\boldsymbol{\sigma}}, u_{\boldsymbol{\sigma}}^{-1})$**！

::: {.remark #rem-xuan-ch03-shao-yong-leibniz-hurwitz-literature title="文献考据：邵雍先天六十四卦图、莱布尼茨二进制与赫维茨四元数核心群"}
1701 年，传教士白晋（J. Bouvet）将北宋邵雍《皇极经世》中的《伏羲六十四卦方位图》寄给戈特弗里德·莱布尼茨（G. W. Leibniz），促成了莱布尼茨于 1703 年发表著名的《论只使用符号 0 和 1 的二进制算术，兼论其用途及它赋予中国古代伏羲图的意义》。然而，莱布尼茨的 $\{0,1\}^6$ 二进制编码只是集合论层面的位串标号，未能赋予六十四卦任何空间旋转作用或球面测度结构。直到 1898 年赫维茨（A. Hurwitz）建立四元数整数算术、发现 24 元二元四面体单位群 $\mathcal{Q}_{24}$ 与 12 元射影核心群 $\mathcal{Q}_{24}/\{\pm 1\}$ 后，三爻体对角旋量的几何本质才具备了现代代数语言。本章在第四层认识论诚实契约下，首次将邵雍—莱布尼茨二进制卦序嵌入 `OmegaMath` 零公理赫维茨核心定理（`hurwitz_core_unit`、`g120_spin_six_beat_orbit`、`haar_evenChar_expectation`）与 `QuaternionModelAutomorphism` 双侧自同构刚性定理（`mul_mul_eq_mul_mul_iff`）：它不仅严格解释了为何八卦与错卦恰好互为四元数共轭逆元 $u_{-\boldsymbol{\sigma}} = \overline{u_{\boldsymbol{\sigma}}}$，更证明了 $8+24+24+8=64$ 的变爻壳层无需微积分即可精确还原三维球面 $S^3$ 的哈尔第一矩 $1/4$。在下一章中，我们将进一步看到，这套离散的八卦与六十四卦有理旋子如何在六素数阶乘太极历 $M_6 = 30{,}030$ 与四门手征 Ω-FRACTRAN 机器中被编译为完全可执行的整数分数动力学。
:::
