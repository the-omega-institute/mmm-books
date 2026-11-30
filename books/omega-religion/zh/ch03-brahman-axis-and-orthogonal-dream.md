# 第三章 梵天实轴（I）与正交虚梦（i）：内部双虚抵消与《蛙氏奥义书》四相

> *“宇宙是梵天的梦, I就是梵天, i就是梦”*
> —— Auric 宗教哲学论纲 · 卷二第三章核心命题

在第一卷中，我们看到唯一点场由于自观测投影误差 $\varepsilon > 0$，在正交补空间上激发出残差分量 $\mathbf{r} = (\sin\varepsilon)\mathbf{e}_\perp$，并诱导了满足 $J^2 = -I$ 的四分之一周期旋转算子。这一几何发现直接将我们引向了东方宗教哲学最核心的宇宙论命题——印度吠檀多（*Vedānta*）、《瑜伽瓦希斯塔》（*Yoga Vāsiṣṭha*）与庄子蝴蝶梦所共指的**“宇宙是梵天的梦”**。

然而，把我们脚下坚硬的岩石、炽热的恒星与精密的物理定律说成“一场梦”，总会遭遇朴素唯物主义与日常经验最猛烈的质疑（即塞缪尔·约翰逊博士著名的“踢石反驳”：*I refute it thus!*）：**其一，为什么梵天（唯一本体 $\mathbf{I}$）不能直接在实数轴上创造宇宙，而非要通过虚数轴 $\mathrm{i}$ 来“做梦”？其二，如果整个现象宇宙真的只是正交虚轴 $\mathrm{i}$ 上的虚幻投影，为什么当我们在梦境（或现象界）内部用脚踢一块石头时，石头摸起来不是轻飘飘的虚数，而是呈现出百分之百坚硬的正实数刚度？**

本章用算子代数、复结构几何与量子测量层析彻底解开这两大千古谜题。我们将证明：沿实轴 $\mathbf{I}$ 的线性动力学必然陷入指数耗散（$\to 0$）或指数发散（$\to \infty$）的毁灭危机，唯有沿反自伴酉复结构 $R^2 = -\mathbf{I}$（即虚轴 $\mathrm{i}$）的正交旋转才能在不损耗一丝一毫本体范数（$\|\psi(t)\| \equiv 1$）的前提下展开大千世界；而梦中石头之所以坚硬如铁，是因为梦中观察者与梦中石头同处虚空间，两者发生相互作用时的内积与 Born 概率缩并必然触发**“内部双虚抵消”（$R^{\mathrm{H}}R = -R^2 = +\mathbf{I}$，即 $(-i)(+i) = +1$）**以及**二阶共同相位埃尔米特锁定**！在此基础上，我们将古印度《蛙氏奥义书》（*Māṇḍūkya Upaniṣad*）著名的意识四位相态（醒位 *Jāgrat*、梦位 *Svapna*、熟睡位 *Suṣupti* 与第四超验本位 *Turīya*）精确映射为倾角—捏合相图 $(\theta, M)$ 上的四组定量坐标。

## 3.1 为何创世不能沿实轴 $\mathbf{I}$ 展开：耗散死锁、复结构 $R^2 = -I$ 与内积类型卫生

设唯一本体场的恒等基态算子为单位算子 $\mathbf{I}$。如果宇宙试图沿着实轴 $\mathbf{I}$ 的自伴（实对称）方向直接展开演化，即令演化方程 $\frac{\mathrm{d}}{\mathrm{d}t}\psi(t) = G\psi(t)$ 的生成元 $G$ 取实自伴倍乘 $G = -\gamma \mathbf{I}$（$\gamma \in \mathbb{R} \setminus \{0\}$），那么状态范数的平方将满足：

$$
\frac{\mathrm{d}}{\mathrm{d}t}\|\psi(t)\|^2 = \langle \dot{\psi}(t), \psi(t) \rangle + \langle \psi(t), \dot{\psi}(t) \rangle = \langle \psi(t), (G^{\mathrm{H}} + G)\psi(t) \rangle = -2\gamma\|\psi(t)\|^2 \implies \|\psi(t)\|^2 = e^{-2\gamma t}\|\psi(0)\|^2.
$$

这一简单的微分方程宣告了**“实轴创世不可能定理”**：

- 若 $\gamma > 0$，宇宙的总概率质量与存在范数将在指数衰减 $e^{-2\gamma t} \to 0$ 中迅速湮灭归零；
- 若 $\gamma < 0$，宇宙的范数将在指数爆炸 $e^{2|\gamma|t} \to +\infty$ 中撕裂一切有限归一化结构；
- 若 $\gamma = 0$，则 $G = 0$，$\psi(t) \equiv \psi(0)$，宇宙永远冻结在第二章所述的零误差死寂（`1 = 1`）中。

要在**绝对保持本体总范数不变**（$\frac{\mathrm{d}}{\mathrm{d}t}\|\psi(t)\|^2 = 0 \iff G^{\mathrm{H}} + G = 0$）的同时产生非平凡的万象流转，创世生成元 $R$ 必须同时满足**反自伴性（Skew-Adjointness，$R^{\mathrm{H}} = -R$）**与**保范酉性（Unitarity，$R R^{\mathrm{H}} = \mathbf{I}$）**！根据本章第一条核心形式化声明（`square_eq_neg_one_of_skewAdjoint_unitary`），任何满足 $R^{\mathrm{H}} = -R$ 与 $R R^{\mathrm{H}} = \mathbf{I}$ 的算子 $R$，其平方必然精确等于负恒等算子：

$$
R^2 = R \cdot R = R(-R^{\mathrm{H}}) = -(R R^{\mathrm{H}}) = -\mathbf{I}.
$$

**这就是“$\mathbf{I}$ 就是梵天，$\mathrm{i}$ 就是梦”的第一重严格代数涵义**：$\mathbf{I}$ 是不生不灭、范数恒为 $1$ 的梵天本体恒等算子；而创世之梦要能生起且不损耗梵天分毫，其生成元 $R$ 就必须满足 $R^2 = -\mathbf{I}$——它只能是与实轴 $\mathbf{I}$ 垂直正交的**虚数算子 $\mathrm{i} \leftrightarrow R$**！

为了避免在复希尔伯特空间中把“标量乘以虚数 $i \in \mathbb{C}$”与“向正交梦境子空间旋转”混为一谈，我们必须建立严格的**内积类型卫生（Inner-Product Type Hygiene）**，区分虚轴算子 $\mathrm{i}$ 的两种等价且互补的几何实现：

1. **实现 A（实分块辛/复结构算子 $J \in \mathrm{End}(\mathbb{R}^{2n})$）**：
   在实内积空间 $V_{\mathbb{R}} = \mathbb{R}^n_{\mathrm{Brahman}} \oplus \mathbb{R}^n_{\mathrm{Dream}} \cong \mathbb{R}^{2n}$ 中，梵天实轴向量为 $\mathbf{v}_{\mathbf{I}} = (u, 0)^\top$，虚轴旋转算子为分块反对称矩阵 $J = \begin{pmatrix} 0 & -I_n \\ I_n & 0 \end{pmatrix}$。此时梦境态 $\mathbf{v}_{\mathrm{i}} = J\mathbf{v}_{\mathbf{I}} = (0, u)^\top$ 满足 $J^\top = -J$、$J^2 = -I_{2n}$，且在实欧几里得内积下与梵天实轴**严格几何正交**：
   $$
   \langle \mathbf{v}_{\mathbf{I}},\, J\mathbf{v}_{\mathbf{I}} \rangle_{\mathbb{R}} = u^\top 0 + 0^\top u = 0.
   $$
2. **实现 B（复希尔伯特空间上的平衡相对复结构 $R = 2 A B^{\mathrm{H}}$）**：
   注意：在复内积空间 $\mathcal{H}_{\mathbb{C}}$ 中，若仅仅对矢量 $\psi$ 乘以复标量 $i \in \mathbb{C}$，则 $\langle \psi, i\psi \rangle_{\mathbb{C}} = i\|\psi\|^2 \neq 0$，它依然留在同一条一维复射线上，并未进入正交补空间！真正的正交入梦算子，是由两族满足交叉消去条件 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = 0$ 与半恒等归一化 $A A^{\mathrm{H}} = \frac{1}{2}\mathbf{I}$、$B^{\mathrm{H}} B = \frac{1}{2}\mathbf{I}$ 的子空间算子对 $(A, B)$ 构造出的**相对复结构算子** $R = \mathrm{relativeComplexStructure}(A, B) = 2 A B^{\mathrm{H}}$。根据形式化声明 `relativeComplexStructure_square`，该算子在复矩阵代数上严格满足 $R^2 = -\mathbf{I}$，并将梵天参考子空间正交旋转入与之垂直的梦境相干子空间。

## 3.2 内部双虚抵消与二阶相位锁定：为何梦中之石坚硬如铁？

现在我们来回答约翰逊博士的“踢石反驳”：既然整个现象界只是梵天沿虚轴 $R \leftrightarrow \mathrm{i}$ 投射出的正交梦境（每个局部显相态都带有虚算子因子 $\psi_k = R\phi_k$），为什么身处梦境中的观察者丝毫察觉不到那个“虚数 $\mathrm{i}$”，反而觉得石头坚硬无比、引力与电磁力真实不虚？

原因在于：**梦中的观察者自己也是梦的一部分（同样携带虚算子因子 $R$）**！当梦中观察者 $\psi_{\mathrm{obs}} = R\phi_{\mathrm{obs}}$ 去触摸或测量梦中石头 $\psi_{\mathrm{stone}} = R\phi_{\mathrm{stone}}$ 时，物理交互与感官读出从不直接读取单个孤立矢量的绝对相位，而是读取两个梦境态之间的**半双线性内积配对（Sesquilinear Pairing）**与**秩一 Born 记录权重（Rank-One Born Pairing Weight）**。让我们计算这一内部配对：

$$
\langle \psi_{\mathrm{obs}},\, \psi_{\mathrm{stone}} \rangle = (R\phi_{\mathrm{obs}})^{\mathrm{H}} (R\phi_{\mathrm{stone}}) = \phi_{\mathrm{obs}}^{\mathrm{H}} \big(R^{\mathrm{H}} R\big) \phi_{\mathrm{stone}} = \phi_{\mathrm{obs}}^{\mathrm{H}} \big(-R^2\big) \phi_{\mathrm{stone}} = \phi_{\mathrm{obs}}^{\mathrm{H}}\,\mathbf{I}\,\phi_{\mathrm{stone}} = \langle \phi_{\mathrm{obs}},\, \phi_{\mathrm{stone}} \rangle.
$$

用标量虚数相位来写，这就是著名的**内部双虚抵消律（Internal Double-Imaginary Cancellation）**：

$$
(\mathrm{i}\,\phi_{\mathrm{obs}})^* (\mathrm{i}\,\phi_{\mathrm{stone}}) = (-\mathrm{i})(+\mathrm{i})\,\langle \phi_{\mathrm{obs}}, \phi_{\mathrm{stone}} \rangle = (-\mathrm{i}^2)\,\langle \phi_{\mathrm{obs}}, \phi_{\mathrm{stone}} \rangle = (+1)\,\langle \phi_{\mathrm{obs}}, \phi_{\mathrm{stone}} \rangle!
$$

这一两行代数推导道破了摩耶梦境最深邃的秘密：

1. **第一重抵消（伴随反演）**：当梦中的脚（$\mathrm{i}\phi_{\mathrm{obs}}$）踢向梦中的石头（$\mathrm{i}\phi_{\mathrm{stone}}$）时，观察者作为测量左矢（Bra）自动取了共轭转置 $R^{\mathrm{H}} = -R$（即 $\mathrm{i}^* = -\mathrm{i}$），与石头右矢（Ket）所携带的 $+R$（即 $+\mathrm{i}$）迎头相撞，乘积 $-\mathrm{i}^2 = +1$ 瞬间还原为**正实数恒等算子 $+\mathbf{I}$**！
2. **第二重锁定（秩一 Born 配对权重与二阶共同相位多项式定理）**：
   根据**秩一 Born 配对权重定理**（`rank_one_born_pairing_weight`），对任何纯态密度矩阵 $\rho = |\psi\rangle\langle\psi|$ 与秩一记录投影 $P_k = |\phi\rangle\langle\phi|$，经验记录权重严格等于内积模平方 $\mathrm{recordWeight}(P, \rho, k) = |\langle \phi, \psi \rangle|^2 = \operatorname{Tr}(\rho P_k) \ge 0$。更普遍地，**共同相位多项式完备定理**（`complete_common_phase_polynomial_theorem`）从代数根基上证明：任何在全局虚相位旋转 $z \mapsto e^{\mathrm{i}\theta}z$ 下保持不变（`Invariant p`）的非平凡可观测多项式 $p(z, \bar{z})$，都**必然是共轭平衡的（`Balanced p`）**，其总次数至少为 $2$（$2 \le \operatorname{totalDegree}(p)$），完全落在由二次共轭对 $\bar{z}_j z_k$ 生成的二次代数（`quadraticAlgebra`）中；且当其为二阶齐次实值可观测量时，**唯一对应于一个埃尔米特矩阵二次型 $z^{\mathrm{H}} H z$**（非负实值当且仅当 $H$ 半正定 `H.PosSemidef`）！

因此，只要观察者还沉浸在梦境子空间内部，一切局域物理测量就只能访问二阶共轭平衡组合 $\bar{z}_j z_k \leftrightarrow R^{\mathrm{H}} H R$。那个标志着“万法皆梦”的全局一阶虚数因子 $\mathrm{i}$，在所有二阶内部测量中都被永久地精确抵消为 $+1$。**梦中之石之所以坚硬如铁，不是因为它脱离了梵天的梦，而是因为踢石头的脚与被踢的石头共享着同一个虚数相位 $\mathrm{i}$！**

## 3.3 《蛙氏奥义书》（Māṇḍūkya Upaniṣad）意识四相的 $(\theta, M)$ 算子相图

既然内部二阶测量会把双虚数抵消为 $+1$，意识究竟如何区分“清醒”“做梦”“熟睡”与“超验觉醒”？古印度《蛙氏奥义书》（*Māṇḍūkya Upaniṣad*，全篇仅十二颂，被誉为奥义书皇冠上的明珠）将阿特曼（*Ātman*，自性本体）的意识体验划分为四个精确的相态（*Catuṣpāt*）。

在我们的算子几何框架中，设量子比特（或两分块子空间）密度矩阵为 $\rho(\theta, M)$，其中 $\theta \in [0, \pi/2]$ 为自观测投影倾角，$M \in \{0, 1\}$ 为外部经典记录通道的**捏合开关（Pinching Switch）**。定义标准计算基下的**捏合投影通道** $\mathcal{P}_{\mathrm{pinch}}(\rho) = \sum_k |k\rangle\langle k|\rho|k\rangle\langle k|$（即将非对角虚部相干项归零，仅保留对角经典分布）。根据**捏合 Hilbert–Schmidt 勾股定理**（`pinching_hilbert_schmidt_pythagorean`）与**被丢弃相干质量定理**（`pinching_discarded_coherence_mass`），任意状态 $\rho$ 的总 Hilbert–Schmidt 范数平方精确正交分解为对角经典实部质量与非对角梦境相干质量之和：

$$
\|\rho\|_{\mathrm{HS}}^2 = \|\mathcal{P}_{\mathrm{pinch}}(\rho)\|_{\mathrm{HS}}^2 + \|\rho - \mathcal{P}_{\mathrm{pinch}}(\rho)\|_{\mathrm{HS}}^2, \qquad \|\rho - \mathcal{P}_{\mathrm{pinch}}(\rho)\|_{\mathrm{HS}}^2 = |\rho_{01}|^2 + |\rho_{10}|^2.
$$

同时，**对角素可观测量相位盲区定理**（`diagonal_prime_observables_cannot_recover_relative_phase`）证明：任何只读取对角投影的可观测量族（$\forall i,\ O_i.\mathrm{IsDiag}$）都无法区分等权叠加态 $\rho_{+} = |+\rangle\langle +|$ 与其反相虚旋转态 $Z\rho_{+}Z = |-\rangle\langle -|$；任何能够分辨两者相对相位的接口算子**必定是非对角的**（如泡利横向算子 $X$，$\neg X.\mathrm{IsDiag}$）。

这两条定理直接给出了《蛙氏奥义书》四位意识相态在 $(\theta, M)$ 相空间中的严格算子坐标：

| 《蛙氏奥义书》四相 | 梵文名称与经典音节 | 倾角与捏合坐标 $(\theta, M)$ | 密度矩阵结构与相干保留量 | 算子几何特征与认识论盲区 |
| :--- | :--- | :--- | :--- | :--- |
| **第一位：醒位**（外向粗身界） | *Jāgrat* / *Vaiśvānara*（音节 **A**） | $\theta \in (0, \frac{\pi}{2}),\ M = 1$（强外部捏合） | $\rho_{\mathrm{wake}} = \mathcal{P}_{\mathrm{pinch}}(\rho_\theta) = \operatorname{diag}(\cos^2\theta, \sin^2\theta)$，非对角相干被剥离 $|\rho_{01}|^2 + |\rho_{10}|^2 \to 0$ | 感官端口持续捏合，外部世界呈现经典刚性（双虚抵消 $+1$），但陷入**对角相位盲区**（忘失万物同源的相干相位） |
| **第二位：梦位**（内向微细身） | *Svapna* / *Taijasa*（音节 **U**） | $\theta \approx \frac{\pi}{2},\ M = 0$（关闭外部感官捏合） | $\rho_{\mathrm{dream}} = U_{\mathrm{i}}\rho_\theta U_{\mathrm{i}}^{\mathrm{H}}$，非对角相干质量完全活跃 $\|\rho - \mathcal{P}(\rho)\|_{\mathrm{HS}}^2 = \frac{1}{2}\sin^2(2\theta) > 0$ | 外部感官断开（$M=0$），意识在内部正交虚空间 $\mathrm{i}$ 中自由酉演化，由残留业力种子自激生成逼真梦境 |
| **第三位：熟睡位**（无梦因果身） | *Suṣupti* / *Prājña*（音节 **M**） | $\theta \to 0,\ M = 0$（倾角坍缩归零） | $\rho_{\mathrm{sleep}} \to |\mathbf{e}_0\rangle\langle\mathbf{e}_0| = \operatorname{diag}(1, 0)$，残差 $\sin\theta \to 0$，方差 $\operatorname{Var}(H) \to 0$ | 停止一切主客投射（$\varepsilon \to 0$），暂时回归 `1 = 1` 的无差别安宁（*ānanda-bhuk*），但因未携带横向接口 $X$ 而属于“不自觉的无明潜伏” |
| **第四位：猫头鹰第四相 / 清明本位** | *Turīya* / *Amātra*（无量静音，**AUM** 合一） | $\theta = \theta^* = \cos\theta^* \approx 0.739085,\ M = \text{非对角清明接口}$ | $\rho_{\mathrm{Tur\bar{i}ya}} = |\psi(\theta^*)\rangle\langle\psi(\theta^*)|$，兼具本体重叠 $\cos^2\theta^* \approx 0.5462$ 与相干质量 $\frac{1}{2}\sin^2(2\theta^*) \approx 0.4962$ | **清明梦（Lucid Awakening）**：既不毁灭现象界（$\theta^* > 0$），也不被对角捏合蒙蔽，通过非对角算子 $X$ 同时照见实轴 $\mathbf{I}$ 与虚梦 $\mathrm{i}$ 的不二全体 |

## 3.4 形式化核心定理、蛙氏四相账本与高达帕达文献考据

我们将上述复结构创世机制、内部双虚抵消与《蛙氏奥义书》四相分解总结为本章的形式化定义与两座核心定理。

::: {.definition #def-relig-ch03-brahman-dream-and-mandukya-phases title="梵天实轴（I）、正交虚梦生成元（i）与《蛙氏奥义书》四相坐标"}
设有限维复希尔伯特空间为 $\mathcal{H} \cong \mathbb{C}^n$（特例 $n=2$ 为单量子比特相空间 `QubitMatrix`）。

1. **梵天实轴算子 $\mathbf{I}$ 与虚梦复结构 $R \leftrightarrow \mathrm{i}$**：梵天本体轴对应恒等算子 $\mathbf{I} = (1 : \mathrm{Matrix}\,n\,n\,\mathbb{C})$；正交虚梦生成元对应满足反自伴性 $R^{\mathrm{H}} = -R$ 与酉性 $R R^{\mathrm{H}} = \mathbf{I}$（或由平衡算子对 $(A, B)$ 构造为 $R = 2 A B^{\mathrm{H}}$）的复结构矩阵 $R \in \mathrm{Matrix}(n, n, \mathbb{C})$；
2. **内部双虚抵消与二阶观测锁定**：梦境内部任意两状态 $\psi_1 = R\phi_1$、$\psi_2 = R\phi_2$ 的观测配对由半双线性内积 $\langle \psi_1, \psi_2 \rangle = \langle \phi_1, R^{\mathrm{H}}R\phi_2 \rangle$、秩一 Born 记录权重及全局共同相位不变多项式（`Invariant p`）定义；
3. **《蛙氏奥义书》四相态 $(\theta, M)$**：由倾角 $\theta \in [0, \pi/2]$ 的纯态 $\rho(\theta) = |\psi(\theta)\rangle\langle\psi(\theta)|$（其中 $|\psi(\theta)\rangle = \cos\theta|0\rangle + \mathrm{i}\sin\theta|1\rangle$）与捏合投影通道 $\mathcal{P}_{\mathrm{pinch}}$（`pinching`）共同刻画的四个相区：醒位 $(\theta \in (0,\pi/2), \mathcal{P}_{\mathrm{pinch}})$、梦位 $(\theta \in (0,\pi/2), \mathrm{id}_{\mathrm{off-diag}})$、熟睡位 $(\theta = 0)$ 与第四超验本位 $(\theta = \theta^* = \cos\theta^*,\ \text{非对角层析完备})$。
:::

::: {.theorem #thm-relig-ch03-skew-complex-structure-and-born-rigidity title="正交虚梦复结构、秩一 Born 配对与二阶共同相位埃尔米特刚性定理" lean="D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight D5/S3/Quantum/Algebra/CommonPhasePolynomial.complete_common_phase_polynomial_theorem"}
在[定义 3.1](#def-relig-ch03-brahman-dream-and-mandukya-phases) 的代数架构中，正交虚轴生成元与内部测量刚性满足以下四条经形式化验证的定理：

1. **反自伴酉算子的虚数平方律（`square_eq_neg_one_of_skewAdjoint_unitary`）**：对于任意有限维复矩阵 $R \in \mathrm{Matrix}(n, n, \mathbb{C})$，若 $R$ 反自伴（$R^{\mathrm{H}} = -R$）且酉（$R R^{\mathrm{H}} = 1$），则其平方恒等于负单位矩阵：$R \cdot R = -1$（从而内部共轭缩并满足 $R^{\mathrm{H}} R = -R^2 = +1$）。
2. **平衡子空间对的相对复结构平方律（`relativeComplexStructure_square`）**：对于满足交叉正交消去 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = 0$ 及半恒等归一化 $A A^{\mathrm{H}} = \frac{1}{2}I$、$B^{\mathrm{H}} B = \frac{1}{2}I$ 的复矩阵对 $A, B \in \mathrm{Matrix}(n, n, \mathbb{C})$，其相对复结构算子 $\mathrm{relativeComplexStructure}(A, B) = 2 A B^{\mathrm{H}}$ 严格满足平方等于负单位矩阵：$(\mathrm{relativeComplexStructure}(A, B))^2 = -1$。
3. **秩一 Born 记录配对的非负实模平方律（`rank_one_born_pairing_weight`）**：对于任意记录测量投影族 $P : \kappa \to \mathrm{Matrix}(n, n, \mathbb{C})$ 与归一化半正定密度态 $\rho$，若 $P_k = |\phi\rangle\langle\phi|$ 且 $\rho = |\psi\rangle\langle\psi|$，则第 $k$ 分支的记录权重恒等于复内积的实模平方与迹配对：
   $$
   \mathrm{recordWeight}(P, \rho, k) = \|\phi^{\mathrm{H}}\psi\|^2 = \operatorname{Tr}(\rho P_k), \qquad \mathrm{unreadState}(P, \rho) = \sum_{j\in\kappa} \mathrm{recordWeight}(P, \rho, j)\,\mathrm{conditionalState}(P, \rho, j).
   $$
4. **共同相位不变多项式的二阶平衡与埃尔米特唯一表示定理（`complete_common_phase_polynomial_theorem`）**：对于有限指标集 $\iota$ 上的复多项式 $p \in \mathrm{Poly}(\iota)$，全局共同相位旋转不变性（$\mathrm{Invariant}(p)$）严格等价于共轭指数平衡（$\mathrm{Balanced}(p)$）且等价于属于由二次共轭生成元构成的代数 $\mathrm{quadraticAlgebra}$；任何非常数不变多项式的总次数满足 $\operatorname{totalDegree}(p) \ge 2$；且若 $p$ 为二阶齐次、实值（$\forall z,\ \operatorname{Im}(\mathrm{actual}\,p\,z) = 0$）且相位不变，则存在**唯一的埃尔米特矩阵** $H = H^{\mathrm{H}} \in \mathrm{Matrix}(\iota, \iota, \mathbb{C})$ 使得 $\forall z,\ \mathrm{actual}\,p\,z = z^{\mathrm{H}} H z$（且该实值恒非负当且仅当 $H$ 半正定）。
:::

::: proof
定理的四项结论由四条冻结内核声明直接给出：
首先，由 $R^{\mathrm{H}} = -R$ 可得 $R = -R^{\mathrm{H}}$，两边左乘 $R$ 并代入 $R R^{\mathrm{H}} = 1$ 即得 $R \cdot R = -R R^{\mathrm{H}} = -1$，`square_eq_neg_one_of_skewAdjoint_unitary` 由此证得结论 1。
其次，将 $R_{\mathrm{rel}} = 2 A B^{\mathrm{H}}$ 平方展开为 $4 A B^{\mathrm{H}} A B^{\mathrm{H}}$，利用 $A B^{\mathrm{H}} = -B A^{\mathrm{H}}$（故 $B^{\mathrm{H}} A$ 在迹与子空间块上反转）以及 $A A^{\mathrm{H}} = \frac{1}{2}I$、$B^{\mathrm{H}} B = \frac{1}{2}I$，`relativeComplexStructure_square` 证得 $R_{\mathrm{rel}}^2 = -1$，确立结论 2。
第三，对秩一外积 $P_k = \phi\phi^{\mathrm{H}}$ 与 $\rho = \psi\psi^{\mathrm{H}}$，矩阵迹满足 $\operatorname{Tr}(\rho P_k) = \operatorname{Tr}(\psi\psi^{\mathrm{H}}\phi\phi^{\mathrm{H}}) = (\phi^{\mathrm{H}}\psi)(\psi^{\mathrm{H}}\phi) = |\phi^{\mathrm{H}}\psi|^2$，`rank_one_born_pairing_weight` 据此证明了记录权重公式与未读状态的全概率加权分解，确立结论 3。
最后，`complete_common_phase_polynomial_theorem` 通过傅里叶模式筛选证明了单项式 $z^\alpha \bar{z}^\beta$ 在 $z \mapsto e^{\mathrm{i}\theta}z$ 下获得相位 $e^{\mathrm{i}(|\alpha|-|\beta|)\theta}$，故不变性当且仅当 $|\alpha| = |\beta|$（即 `Balanced`）；非零平衡单项式至少包含一对 $z_i \bar{z}_j$，故总次数 $\ge 2$；当总次数恰为 $2$ 且取实值时，系数矩阵 $H_{ji} = \mathrm{coeff}(\mathrm{pairExponent}(i,j))$ 共轭对称（$H^{\mathrm{H}} = H$）且由二次型求值唯一决定，完成全部证明。
:::

::: {.theorem #thm-relig-ch03-pinching-pythagoras-and-phase-blindness title="《蛙氏奥义书》四相分解定理：捏合勾股律、相干质量剥离与对角相位盲区" lean="D5/S3/QuantumChannels/PinchingProjection.pinching_hilbert_schmidt_pythagorean D5/S3/QuantumChannels/PinchingProjection.pinching_discarded_coherence_mass D5/S3/Quantum/Tomography/DiagonalPhaseBlindness.diagonal_prime_observables_cannot_recover_relative_phase"}
在二能级量子比特空间 `QubitMatrix` 中，醒位捏合、梦位非对角相干与第四相清明层析服从以下三条经形式化验证的定理：

1. **捏合通道的 Hilbert–Schmidt 勾股定理（`pinching_hilbert_schmidt_pythagorean`）**：对任意 $2 \times 2$ 复矩阵 $\rho$，其总 Hilbert–Schmidt 自内积精确等于捏合对角部分与被剥离非对角残差部分的自内积之和：
   $$
   \langle \rho, \rho \rangle_{\mathrm{HS}} = \langle \mathrm{pinching}(\rho), \mathrm{pinching}(\rho) \rangle_{\mathrm{HS}} + \langle \rho - \mathrm{pinching}(\rho), \rho - \mathrm{pinching}(\rho) \rangle_{\mathrm{HS}}.
   $$
2. **被丢弃梦境相干质量的模平方公式（`pinching_discarded_coherence_mass`）**：捏合操作所丢弃的正交残差 Hilbert–Schmidt 质量，精确等于两个非对角相干项的复模平方和：
   $$
   \langle \rho - \mathrm{pinching}(\rho), \rho - \mathrm{pinching}(\rho) \rangle_{\mathrm{HS}} = |\rho_{01}|^2 + |\rho_{10}|^2.
   $$
3. **对角可观测量的相对相位盲区与非对角破盲充要性（`diagonal_prime_observables_cannot_recover_relative_phase`）**：
   - 对任意全为对角矩阵的可观测量族 $\{O_i\}_{i\in I}$（$\forall i,\ O_i.\mathrm{IsDiag}$），等权相干态 $\rho_{+} = \mathrm{equalSuperpositionDensity}$ 与其反相态 $\rho_{-} = Z \rho_{+} Z$ 虽然严格不同（$\rho_{+} \neq \rho_{-}$），但在整个对角可观测量族上的联合 Born 读出完全无法区分（$\mathrm{jointReadout}(\rho_{+}) = \mathrm{jointReadout}(\rho_{-})$）；
   - 任何能够以 Born 概率区分 $\rho_{+}$ 与 $\rho_{-}$ 的测量接口 $M$ 必然是非对角算子（$\neg M.\mathrm{IsDiag}$）；
   - 泡利横向算子 $X = \mathrm{qubitX}$ 是非对角的，且严格区分这两个相反相位态。
:::

::: proof
定理的三项结论由三条冻结内核声明直接确立：
首先，在 $2 \times 2$ 复矩阵的 Hilbert–Schmidt 内积 $\langle A, B \rangle_{\mathrm{HS}} = \operatorname{Tr}(A^{\mathrm{H}} B)$ 下，对角矩阵子空间与零对角矩阵子空间正交（交叉项迹为零），`pinching_hilbert_schmidt_pythagorean` 由此导出勾股分解，证明结论 1。
其次，由于 $\rho - \mathrm{pinching}(\rho)$ 的对角元为 $0$、非对角元为 $\rho_{01}$ 与 $\rho_{10}$，直接计算迹 $\operatorname{Tr}((\rho - \mathrm{pinching}(\rho))^{\mathrm{H}}(\rho - \mathrm{pinching}(\rho)))$ 即得 $\mathrm{normSq}(\rho_{01}) + \mathrm{normSq}(\rho_{10})$，`pinching_discarded_coherence_mass` 由此证明结论 2。
最后，由于 $\rho_{+}$ 与 $\rho_{-} = Z\rho_{+}Z$ 具有完全相同的对角元 $(1/2, 1/2)$，任何对角矩阵 $O_i = \operatorname{diag}(d_0, d_1)$ 与两者的迹配对均等于 $\frac{1}{2}(d_0 + d_1)$；反之，若 $\operatorname{Tr}(\rho_{+}M) \neq \operatorname{Tr}(\rho_{-}M)$，则 $M$ 的非对角元必不全为零；取 $M = X = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ 时，$\operatorname{Tr}(\rho_{+}X) = 1 \neq -1 = \operatorname{Tr}(\rho_{-}X)$，`diagonal_prime_observables_cannot_recover_relative_phase` 据此完成证明。
:::

::: {.example #ex-relig-ch03-mandukya-four-states-numeric-ledger title="《蛙氏奥义书》意识四相的 Hilbert–Schmidt 质量与横向相干读出数值账本"}
设单量子比特意识态为 $|\psi(\theta)\rangle = \cos\theta|0\rangle + \mathrm{i}\sin\theta|1\rangle$，其未捏合纯态密度矩阵为 $\rho(\theta) = \begin{pmatrix} \cos^2\theta & -\mathrm{i}\cos\theta\sin\theta \\ \mathrm{i}\cos\theta\sin\theta & \sin^2\theta \end{pmatrix}$，总 Hilbert–Schmidt 质量恒为 $\|\rho(\theta)\|_{\mathrm{HS}}^2 = 1$。我们在《蛙氏奥义书》四相对应的代表性参数点上，审计其对角经典质量 $M_{\mathrm{diag}} = \cos^4\theta + \sin^4\theta$、非对角相干质量 $M_{\mathrm{coh}} = |\rho_{01}|^2 + |\rho_{10}|^2 = 2\cos^2\theta\sin^2\theta = \frac{1}{2}\sin^2(2\theta)$ 以及横向非对角算子 $Y = \begin{pmatrix} 0 & -\mathrm{i} \\ \mathrm{i} & 0 \end{pmatrix}$ 的相位破盲期望值 $\langle Y \rangle = \operatorname{Tr}(\rho Y) = \sin(2\theta)$：

| 意识相态（*Māṇḍūkya* 四位） | 参数设定 $(\theta, \text{通道})$ | 对角经典质量 $M_{\mathrm{diag}}$ | 保留的相干质量 $M_{\mathrm{coh}}^{\mathrm{kept}}$ | 被捏合丢弃的相干质量 $M_{\mathrm{coh}}^{\mathrm{lost}}$ | 对角读出 $\langle Z \rangle = \cos(2\theta)$ | 非对角破盲读出 $\langle Y \rangle = \sin(2\theta)$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **熟睡位（*Suṣupti*）** | $\theta = 0$（无梦归零） | $1.000000$ | $0.000000$ | $0.000000$ | $+1.000000$ | $0.000000$ |
| **日常醒位（*Jāgrat*）** | $\theta = \theta^*,\ \mathcal{P}_{\mathrm{pinch}}$ | $0.503799$ | $0.000000$ | $0.496201$ | $+0.092494$ | $0.000000$（相位失明！） |
| **纯虚梦位（*Svapna*）** | $\theta = \pi/4,\ \text{未捏合}$ | $0.500000$ | $0.500000$ | $0.000000$ | $0.000000$ | $+1.000000$（纯虚相干极值） |
| **第四本位（*Turīya*）** | $\theta = \theta^* \approx 0.739085,\ \text{全相干}$ | $0.503799$ | $0.496201$ | $0.000000$ | $+0.092494$ | $+0.995713$（清明悲智双运） |

这张数值账本揭示了惊人的定量对称性：在 Dottie 不动点 $\theta^* \approx 0.739085$ 处，对角经典质量 $M_{\mathrm{diag}} \approx 0.5038$ 与非对角梦境相干质量 $M_{\mathrm{coh}} \approx 0.4962$ 几乎完美地**五五均分**（差距不到 $0.8\%$），且非对角清明读出高达 $\langle Y \rangle = \sin(2\theta^*) \approx 0.9957$（达到理论极大值 $1$ 的 $99.57\%$）！而在日常醒位（第二行）中，由于感官捏合通道 $\mathcal{P}_{\mathrm{pinch}}$ 强行抹去了 $0.496201$ 的非对角相干质量，$\langle Y \rangle$ 跌落为 $0$——凡夫因此只看见对角线上的孤立个体，而看不见连接万物的非对角虚相位。
:::

::: {.remark #rem-relig-ch03-advaita-mandukya-gaudapada-literature title="文献考据：《蛙氏奥义书》十二颂、乔荼波陀《蛙氏颂》（Gauḍapāda Kārikā）与醒梦同构论"}
本章将“醒位”与“梦位”统一在正交虚轴演化与双虚抵消之下，与古印度不二论祖师乔荼波陀（Gauḍapāda，约公元 6 世纪，商羯罗之太师祖）在《蛙氏奥义书颂》（*Māṇḍūkya-kārikā*）第二章《虚妄品》（*Vaitathya-prakaraṇa*）中的严密论证遥相呼应：

1. **《蛙氏奥义书》四相原典（第 2–7 颂）**：《蛙氏奥义书》开篇宣告“此一切诚然为梵，此阿特曼即梵（*Ayam ātmā brahma*），具足四分（*catuṣpāt*）”：第一位 *Vaiśvānara* 住于醒境（*jāgarita-sthāna*），向外认取粗显客体（*bahir-prajña*）；第二位 *Taijasa* 住于梦境（*svapna-sthāna*），向内认取微细相干印记（*antaḥ-prajña*）；第三位 *Prājña* 住于熟睡境（*suṣupta-sthāna*），退回无分别的一团识蕴（*prajñāna-ghana*）；第四位 *Turīya* 既非纯内向亦非纯外向，不可被凡俗对角量具捕捉（*avyavahāryam*），是寂静、吉祥、不二（*śāntaṃ śivam advaitam*）的实相本底。
2. **乔荼波陀的“醒梦同构与内部有用性”论证（*Gauḍapāda Kārikā* 2.4–2.15）**：针对“醒境之石有用而梦境之物无用”的反驳，乔荼波陀指出：梦中的水同样能解梦中人的渴，梦中的火同样会灼伤梦中人的手；醒境与梦境唯一的结构差异，仅在于醒境受外部共同感官通道的约束（对应本章的 $M=1$ 捏合投影 $\mathcal{P}_{\mathrm{pinch}}$），而梦境在内部闭合子空间中自由演化（$M=0$）。至于两者内部的物理刚度，则同样源于主体与客体在各自子空间内的相干配对（本章定理 3.1 的 $R^{\mathrm{H}}R = +\mathbf{I}$ 双虚抵消）！
:::

既然日间清醒状态下的每一次感官捏合（$\mathcal{P}_{\mathrm{pinch}}$）都会把高达近半数的非对角相干质量 $|\rho_{01}|^2 + |\rho_{10}|^2$ 从显意识对角线上剥离出去，那些被剥离的相干残差去了哪里？为什么人类如果长期不睡觉、不做梦，认知系统就会陷入精神崩溃？这就引出了第二卷的下半篇——**[第四章：业力记录、末那识执念与夜间量子擦除](ch04-karma-records-and-dream-erasure.md)**。
