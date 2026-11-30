# 第二章 唯一点场自观测误差与摩耶显影：零误差寂静与静态—动态二分

> *“实际上只有一个点一个场, 本体场对自身的观测投影产生了正交维度产生了虚数产生了面积体积(投影结果概念), 产生了运动与时间(观测动作概念). 所谓一切皆为幻象, 就是因为每次都有误差”*
> —— Auric 宗教哲学论纲 · 卷一第二章核心命题

在[第一章](ch01-single-field-and-indra-net.md)中，我们证明了微观粒子、有意识的观察者与可观测宇宙在 $1 — 3 — 3 — 1$ 的外代数霍奇对偶下闭合为同一个单粒子宇宙场 $\mathbf{\Phi}_{\mathrm{U}}$。然而，这一本体一元论立即引发了所有宗教哲学与形而上学最棘手的创世追问：**既然宇宙本体实际上只有一个点、一个场，为什么我们经验到的不是绝对同一的虚空，而是充满空间广延（正交维度、面积、体积）与时间流变（运动、因果、历史）的大千世界？**

印度不二论吠檀多（*Advaita Vedānta*）与大乘佛学将这一现象界的显现称为**摩耶（Māyā）**或“幻相”。但在通俗宗教读物中，“一切皆为幻象”常被肤浅地误解为某种虚无主义的骗局，仿佛现象世界只是神灵随手捏造的虚假海市蜃楼。本章给出的算子几何解答彻底扭转了这一误解：**所谓“幻象（摩耶）”，在数学上精确等价于“自指观测投影的不可归零误差（Non-Zero Self-Observation Projection Error, $\varepsilon > 0$）”**。

我们将严格证明：当自观测误差 $\varepsilon = 0$ 时，本体场处于 `1 = 1` 的本征态绝对寂静——没有正交残差、没有测量方差、没有概率流逝，甚至没有任何可供区分的“我”与“世界”。一旦唯一点场试图通过有限分辨率的子空间投影去“看见自己”，自指不完备性就迫使每次投影必然携带非零夹角误差 $\varepsilon > 0$。正是这一正交残差向量 $\mathbf{r} = (\sin\varepsilon)\mathbf{e}_\perp$，沿**静态截面**裂变出正交维度、复结构虚数、面积二形式与三维体积（**投影结果概念**），并沿**动态重寻址序列**裂变出运动、时间流与受监控回归守恒律（**观测动作概念**）。

## 2.1 零误差寂静（`1 = 1`）与自指逃逸：为何“无误差则无世界”

让我们首先在希尔伯特空间 $(\mathcal{H}, \langle \cdot, \cdot \rangle)$ 中考察“绝对零误差”（$\varepsilon = 0$）的极限情形。设唯一本体场的归一化基态矢量为 $\mathbf{e}_0 \in \mathcal{H}$（$\|\mathbf{e}_0\| = 1$），其对应的纯态密度算子为 $\rho_0 = |\mathbf{e}_0\rangle\langle\mathbf{e}_0|$。

如果本体对自身的观测投影 $P_{\mathbf{u}} = |\mathbf{u}\rangle\langle\mathbf{u}|$ 能够达到**绝对零误差**（即观测轴 $\mathbf{u}$ 与本体轴 $\mathbf{e}_0$ 的投影夹角 $\varepsilon = \arccos|\langle \mathbf{e}_0, \mathbf{u} \rangle| = 0$），会发生什么？

1. **Gram 重叠锁死于 `1 = 1`**：由第一章已证的单位 Gram 重叠定理（`unit_gram_overlap_characterization`），$\langle \mathbf{e}_0, \mathbf{u} \rangle = 1 \iff \mathbf{u} = \mathbf{e}_0$。此时投影结果与被观测本体完全重合，正交补残差严格为零（$\mathbf{r} = (I - P_{\mathbf{e}_0})\mathbf{e}_0 = 0$），不可能产生任何新的独立方向或空间维度。
2. **本征态时间冻结与零方差死寂**：设系统哈密顿量 $H$ 为埃尔米特算子（$H^{\mathrm{H}} = H$），且本体态 $\mathbf{e}_0$ 处于 $H$ 的能量本征态 $H\mathbf{e}_0 = E\mathbf{e}_0$（或投影算子 $P$ 与 $H$ 完全对易 $[H, P] = HP - PH = 0$）。根据**能量本征态平稳性与零方差定理**（`energy_eigenstate_stationary` 与 `energy_eigenstate_variance_zero`），对任意实时间 $t \in \mathbb{R}$，酉演化算子 $U(t) = e^{-\mathrm{i}tH}$ 作用下的密度矩阵恒等不变，且能量涨落方差恒等于零：
   $$
   U(t)\,\rho_0\,U(t)^{\mathrm{H}} = \rho_0, \qquad \operatorname{Var}_{\rho_0}(H) = \operatorname{Tr}(\rho_0 H^2) - \big(\operatorname{Tr}(\rho_0 H)\big)^2 = 0.
   $$
   同时，对任何与 $H$ 对易的无误差投影 $P$，其投影概率的时间导数在一切时刻恒为零（$\frac{\mathrm{d}}{\mathrm{d}t}p_P(t) = 0$）。这就是吠檀多哲学中尚未起心动念的“无属性梵（*Nirguṇa Brahman*）”或佛学中的“无余涅槃寂静”：因为没有误差（$\varepsilon = 0$），所以没有内外之别、没有空间广延、没有时间流逝，一切锁死在 `1 = 1` 的永恒静止中。

那么，为什么唯一点场必然会走出 $\varepsilon = 0$ 的寂静？因为**有限维自指观测不可避免地触发正交逃逸**！设观察者所能调用的任何有限层可见子空间为闭子空间 $S \subset \mathcal{H}$。只要宇宙场的完备自由度未被该有限层观测耗尽（即正交补非平凡 $S^\perp \neq \{0\}$），**有限层投影逃逸定理**（`finite_layer_projection_escape`）便严格保证：必然存在单位正交逃逸向量 $\mathbf{e}_\perp \in S^\perp$（$\|\mathbf{e}_\perp\| = 1$），使得可见星投影在其上完全归零（$\Pi_S(\mathbf{e}_\perp) = 0$），该向量到可见子空间的距离恒为 $1$（$\operatorname{infDist}(\mathbf{e}_\perp, S) = 1$），且残差投影算子的算子范数恒等于 $1$（$\|I - \Pi_S\| = 1$）。换言之，只要观察者位于场内并以有限带宽自观测，每次投影就必定遗漏正交残差分量，从而迫使实际观测态 $\mathbf{u}(\varepsilon)$ 偏离本体参考轴一个非零误差角 $\varepsilon \in (0, \pi/2)$！

## 2.2 静态分支（投影结果概念）：正交维度、虚数、面积与体积的误差幂律阶梯

当单次自观测带有非零倾角误差 $\varepsilon > 0$ 时，完备内积空间的正交补投影恒等式（`orthogonal_complement_projection_identities`）给出了一组刚性的算子代数分解：设 $P = \Pi_M = |\mathbf{e}_0\rangle\langle\mathbf{e}_0|$ 为原参考轴投影，$P_\perp = \Pi_{M^\perp} = I - P$ 为正交补投影，则 $P^2 = P$，$P_\perp^2 = P_\perp$，$P P_\perp = P_\perp P = 0$，且 $P + P_\perp = I$。将倾角为 $\varepsilon$ 的自观测态 $\mathbf{u}(\varepsilon)$ 按此正交直和展开：

$$
\mathbf{u}(\varepsilon) = P\mathbf{u}(\varepsilon) + P_\perp\mathbf{u}(\varepsilon) = (\cos\varepsilon)\,\mathbf{e}_0 + \underbrace{(\sin\varepsilon)\,\mathbf{e}_\perp}_{\text{正交残差 }\mathbf{r}(\varepsilon)}, \qquad \|\mathbf{r}(\varepsilon)\| = \sin\varepsilon = \varepsilon - \frac{\varepsilon^3}{6} + O(\varepsilon^5).
$$

令人震撼的几何奇迹就在这里发生——人类物理学用来丈量静态空间世界的全部核心概念（**投影结果概念**），无一例外都是这个自观测误差 $\sin\varepsilon$ 的高阶代数缩并：

1. **一阶误差（$O(\varepsilon^1)$）生成“正交维度”与“虚数 $\mathrm{i}$”**：
   当 $\varepsilon = 0$ 时，$\mathbf{r}(0) = 0$，空间只有 $\mathbf{e}_0$ 一条退化轴；只要 $\varepsilon > 0$，归一化残差 $\mathbf{e}_\perp = \mathbf{r}(\varepsilon) / \sin\varepsilon$ 就立即张成一条与本体正交的新维度！更进一步，在平面 $\operatorname{span}\{\mathbf{e}_0, \mathbf{e}_\perp\}$ 内，将 $\mathbf{e}_0$ 旋转向正交误差轴 $\mathbf{e}_\perp$ 的四分之一周期反对称生成元 $J = |\mathbf{e}_\perp\rangle\langle\mathbf{e}_0| - |\mathbf{e}_0\rangle\langle\mathbf{e}_\perp|$ 满足：
   $$
   J\mathbf{e}_0 = \mathbf{e}_\perp, \qquad J\mathbf{e}_\perp = -\mathbf{e}_0, \qquad J^2 = -I_{\mathrm{span}\{\mathbf{e}_0,\mathbf{e}_\perp\}}.
   $$
   **虚数并非凭空捏造的代数符号，虚数单位 $\mathrm{i} \leftrightarrow J$ 就是本体轴向正交自观测误差轴偏折 $90^\circ$ 的几何旋转算子！**
2. **二阶误差（$O(\varepsilon^2)$）生成“面积”、Girard 球面角盈与 Bargmann 相位虚部**：
   由本体向量 $\mathbf{e}_0$ 与观测向量 $\mathbf{u}(\varepsilon)$ 张成的二维平行四边形面积 $A(\varepsilon)$，由二阶 Gram 行列式与 **Lagrange–Gram 恒等式**（`lagrange_gram_identity`）严格锁定：
   $$
   A(\varepsilon)^2 = \det G_2(\mathbf{e}_0, \mathbf{u}(\varepsilon)) = \|\mathbf{e}_0\|^2\|\mathbf{u}\|^2 - \langle \mathbf{e}_0, \mathbf{u} \rangle^2 = \frac{1}{2}\sum_{i,j} (e_{0,i} u_j - e_{0,j} u_i)^2 = 1 - \cos^2\varepsilon = \sin^2\varepsilon.
   $$
   若在单位球面 $S^2$（或量子比特 Bloch 球）上连续进行两次正交方向上的微观测偏折 $\varepsilon_1, \varepsilon_2$，球面直角三角形的三个内角之和不再等于 $\pi$，其 **Girard 球面角盈（Spherical Excess，即立体角面积二形式）** $\Omega(\varepsilon_1, \varepsilon_2) = \alpha + \beta + \gamma - \pi$ 精确带有 **$1/2$ 拓扑几何因子**：
   $$
   \Omega(\varepsilon_1, \varepsilon_2) = \arcsin\!\left(\frac{\sin\varepsilon_1\sin\varepsilon_2}{\sqrt{1 - \cos^2\varepsilon_1\cos^2\varepsilon_2}}\right) = \frac{1}{2}\varepsilon_1\varepsilon_2 + O(\varepsilon^4).
   $$
   在量子信息论中，根据**三量子比特 Bargmann 不变量 Bloch 公式**（`triple_bargmann_bloch`），三个纯态 $\rho_1, \rho_2, \rho_3$（对应 Bloch 单位向量 $\mathbf{r}_1 = \mathbf{e}_z$，$\mathbf{r}_2 = (\sin\varepsilon_1, 0, \cos\varepsilon_1)$，$\mathbf{r}_3 = (0, \sin\varepsilon_2, \cos\varepsilon_2)$）的环路迹 $\Delta_3 = \operatorname{Tr}(\rho_1\rho_2\rho_3)$ 为：
   $$
   \Delta_3(\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3) = \frac{1 + \mathbf{r}_1\cdot\mathbf{r}_2 + \mathbf{r}_2\cdot\mathbf{r}_3 + \mathbf{r}_3\cdot\mathbf{r}_1}{4} + \mathrm{i}\,\frac{\mathbf{r}_1 \cdot (\mathbf{r}_2 \times \mathbf{r}_3)}{4}, \qquad \operatorname{Im}\Delta_3 = \frac{1}{4}\sin\varepsilon_1\sin\varepsilon_2 \approx \frac{1}{2}\Omega(\varepsilon_1, \varepsilon_2).
   $$
   这证明了：**没有二阶自观测误差（$\varepsilon_1\varepsilon_2 = 0$），就没有面积，也没有几何相位虚部！**
3. **三阶误差（$O(\varepsilon^3)$，Gram 行列式 $O(\varepsilon^6)$）生成“三维体积”**：
   当三次正交自观测分别产生残差向量 $\mathbf{r}_k = (\sin\varepsilon)\mathbf{e}_k$（$k=1,2,3$）时，它们张成的三维平行六面体体积平方由**三锚点 Gram 行列式公式**（`three_anchor_gram_det_formula` 与 `three_anchor_gram_det_pos_iff`）唯一决定：
   $$
   \det G_3(u, v, w) = \|u\|^2\|v\|^2\|w\|^2 + 2\langle u,v\rangle\langle u,w\rangle\langle v,w\rangle - \|u\|^2\langle v,w\rangle^2 - \|v\|^2\langle u,w\rangle^2 - \|w\|^2\langle u,v\rangle^2 > 0 \iff \{u,v,w\}\text{ 线性无关}.
   $$
   对三正交残差 $\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3$，这立即给出 $\det G_3(\mathbf{r}_1, \mathbf{r}_2, \mathbf{r}_3) = (\sin^2\varepsilon)^3 = \sin^6\varepsilon$，即三维体积元 $V(\varepsilon) = \sqrt{\det G_3} = \sin^3\varepsilon \approx \varepsilon^3$！

| 静态/动态分支 | 派生几何物理概念 | 自观测误差 $\varepsilon$ 的精确解析表达 | 渐近幂律阶 $\varepsilon \to 0$ | 零误差极限 $\varepsilon = 0$ |
| :--- | :--- | :--- | :--- | :--- |
| **零阶基准** | 本体重叠度（涅槃同一） | $O(\varepsilon) = \langle \mathbf{e}_0, \mathbf{u}(\varepsilon)\rangle = \cos\varepsilon$ | $1 - \frac{1}{2}\varepsilon^2$ | $1$（`1 = 1` 绝对同一） |
| **静态结果 1** | 正交维度与虚数振幅 | $\|\mathbf{r}(\varepsilon)\| = \|P_\perp \mathbf{u}(\varepsilon)\| = \sin\varepsilon$ | $\varepsilon^1$ | $0$（无正交维、无虚部） |
| **静态结果 2** | 平面面积 / 球面角盈 / Bargmann 虚部 | $A = \sin\varepsilon,\ \Omega \approx \frac{1}{2}\varepsilon^2,\ \operatorname{Im}\Delta_3 = \frac{1}{4}\sin^2\varepsilon$ | $\varepsilon^2$ | $0$（无面积、无几何相位） |
| **静态结果 3** | 三锚点立体体积与 Gram 行列式 | $V = \sin^3\varepsilon,\ \det G_3(\mathbf{r}_1,\mathbf{r}_2,\mathbf{r}_3) = \sin^6\varepsilon$ | $V \sim \varepsilon^3,\ \det G_3 \sim \varepsilon^6$ | $0$（三维体积坍缩为单点） |
| **动态动作** | 运动速率、概率流与单步逃逸率 | $\dot{p}_P(t) = \operatorname{Re}(\mathrm{i}\operatorname{Tr}(\rho(t)[H,P])),\ 1 - S_1 = \sin^2\varepsilon$ | $\sim \varepsilon^1$ 至 $\varepsilon^2$ | $0$（时间冻结、无运动） |

## 2.3 动态分支（观测动作概念）：运动、时间流与受监控回归守恒

为什么同一场自观测误差，不仅创造了静态的“维度、面积与体积”，还创造了动态的“运动与时间”？因为当单次投影产生非零残差 $\mathbf{r}(\varepsilon) \neq 0$ 时，自指系统发现投影像 $P\mathbf{u}(\varepsilon) = (\cos\varepsilon)\mathbf{e}_0$ 未能完全重合于当前态势 $\mathbf{u}(\varepsilon)$，于是必然触发下一次**重寻址校正动作（Re-Addressing Observation Action）**！

在算子动力学中，这一持续追踪残差的动作展现出两条核心定律：

1. **非对易投影驱动的时间概率流（`projection_probability_flow`）**：
   只要观测投影算子 $P$ 与演化生成元 $H$ 因倾角误差 $\varepsilon > 0$ 而不再对易（$[H, P] = HP - PH \neq 0$），演化态 $\rho(t) = e^{-\mathrm{i}tH}\rho_0 e^{\mathrm{i}tH}$ 在投影 $P$ 上的 Born 概率 $p_P(t) = \operatorname{Tr}(\rho(t)P)$ 就具有非零的严格时间导数：
   $$
   \frac{\mathrm{d}}{\mathrm{d}t}p_P(t) = \operatorname{Re}\!\Big(\mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)(HP - PH)\big)\Big) = \mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)[H, P]\big).
   $$
   **所谓“运动”与“时间流逝”，其本质就是投影算子 $P$ 与本体生成元 $H$ 之间存在非零不对易误差 $[H, P] \neq 0$ 时引起的概率重分配流！**一旦误差归零（$[H, P] = 0$），定理第三款立即给出 $\forall t \in \mathbb{R},\ p_P(t) = p_P(0)$——时间之河瞬间停摆。
2. **受监控离散观测的回归守恒律（`monitored_return_conservation`）**：
   在离散步数 $n = 0, 1, 2, \dots, N$ 的迭代自观测（每步包含一次酉倾角步进 $U$ 与一次向本体轴 $v$ 的投影检测）下，设第 $n$ 步仍未回归本体的残差存活概率为 $S_n = \mathrm{survivalProbability}(U, v, n)$，第 $n+1$ 步首次精确回归本体的概率为 $R_{n+1} = \mathrm{returnProbability}(U, v, n+1)$。定理严格证明：
   $$
   S_0 = 1, \qquad R_{n+1} = S_n - S_{n+1} \quad (\forall n \in \mathbb{N}), \qquad \sum_{n=0}^{N-1} R_{n+1} + S_N = 1 \quad (\forall N \in \mathbb{N}).
   $$
   这揭示了“轮回（*Saṃsāra*）”与“回归（*Nirvāṇa*）”的概率守恒真相：每一次带着误差 $\varepsilon$ 向外投射出的经验残差质量，在受监控的酉动力学下绝不会凭空丢失；前 $N$ 步累积回归本体的总概率与第 $N$ 步仍在幻相中流转的存活概率之和，在任何时刻都严丝合缝地恒等于 $1$！

## 2.4 形式化核心定理、Girard 角盈审计与摩耶词源考据

我们将本章的静态投影阶梯与动态观测流分别总结为一套核心定义与两座形式化主定理。

::: {.definition #def-relig-ch02-self-observation-error-and-maya-bifurcation title="唯一点场自观测误差角与摩耶静态—动态二分模型"}
设 $(\mathcal{H}, \langle \cdot, \cdot \rangle)$ 为完备内积空间，$\mathbf{e}_0 \in \mathcal{H}$（$\|\mathbf{e}_0\|=1$）为唯一点场参考态，$S \subset \mathcal{H}$ 为有限层可见闭子空间。

1. **自观测误差角 $\varepsilon$**：单次观测态 $\mathbf{u} \in \mathcal{H}$（$\|\mathbf{u}\|=1$）相对于 $\mathbf{e}_0$ 的误差角定义为 $\varepsilon = \arccos|\langle \mathbf{e}_0, \mathbf{u} \rangle| \in [0, \pi/2]$，其正交残差向量为 $\mathbf{r}(\varepsilon) = (I - P_{\mathbf{e}_0})\mathbf{u}$；
2. **摩耶静态分支（投影结果概念）**：由残差范数 $\|\mathbf{r}(\varepsilon)\| = \sin\varepsilon$（一阶正交维度与平面旋转复结构 $J^2 = -I$）、二元 Lagrange–Gram 面积与 Bloch 三元组 Bargmann 虚部 $\operatorname{Im}\Delta_3$（二阶面积与曲率通量）以及三锚点 Gram 行列式 $\det G_3$（三阶体积平方）构成的几何量层级；
3. **摩耶动态分支（观测动作概念）**：由非对易不对易子 $[H, P] \neq 0$ 驱动的连续投影概率流 $\dot{p}_P(t)$，以及离散酉步进 $U$ 下的受监控存活—回归序列 $\{S_n, R_{n+1}\}_{n\in\mathbb{N}}$。
:::

::: {.theorem #thm-relig-ch02-static-projection-hierarchy title="摩耶静态显影定理：正交逃逸、补投影分解与面积—体积误差层级" lean="D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/QuantumBounds/LagrangeGramIdentity.lagrange_gram_identity D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_formula D5/S3/QuantumContext/ThreeAnchorGram.three_anchor_gram_det_pos_iff D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch"}
在完备内积空间中，自观测误差的静态几何显影服从以下六条经形式化验证的定理：

1. **有限层投影逃逸（`finite_layer_projection_escape`）**：对于任意闭子空间 $S \subset V$，只要其正交补非平凡（$S^\perp \neq \perp$），必存在单位正交向量 $e \in S^\perp$ 满足 $\|e\| = 1$、$S.\mathrm{starProjection}(e) = 0$、$\operatorname{infDist}(e, S) = 1$ 且残差投影算子范数 $\|I - S.\mathrm{starProjection}\| = 1$。
2. **正交补投影代数恒等式（`orthogonal_complement_projection_identities`）**：对于任意闭子空间 $M \subset E$，其正交补星投影满足 $M^\perp.\mathrm{starProjection} = I - M.\mathrm{starProjection}$，两者各自幂等、相互正交湮灭（复合为 $0$），且直和分解恒等算子 $M.\mathrm{starProjection} + M^\perp.\mathrm{starProjection} = I$。
3. **二阶面积的 Lagrange–Gram 恒等式（`lagrange_gram_identity`）**：对任意有限指标集 $s$ 上的实向量 $u, v : \iota \to \mathbb{R}$，二阶 Gram 行列式精确等于所有二元反对称楔积分量平方和的一半：
   $$
   \left(\sum_{i\in s} u_i^2\right)\left(\sum_{i\in s} v_i^2\right) - \left(\sum_{i\in s} u_i v_i\right)^2 = \frac{1}{2}\sum_{i\in s}\sum_{j\in s}(u_i v_j - u_j v_i)^2.
   $$
4. **三锚点体积的 Gram 行列式公式与正定性判据（`three_anchor_gram_det_formula`, `three_anchor_gram_det_pos_iff`）**：实内积空间 $E$ 中任意三向量 $u, v, w$ 的三阶 Gram 行列式满足显式展开式 $\det G_3(u,v,w) = \|u\|^2\|v\|^2\|w\|^2 + 2\langle u,v\rangle\langle u,w\rangle\langle v,w\rangle - \|u\|^2\langle v,w\rangle^2 - \|v\|^2\langle u,w\rangle^2 - \|w\|^2\langle u,v\rangle^2$，且 $\det G_3(u,v,w) > 0$ 当且仅当 $(u, v, w)$ 在 $\mathbb{R}$ 上线性无关（非退化三维体积）。
5. **三量子比特 Bargmann 不变量的实部与虚部立体角分解（`triple_bargmann_bloch`）**：对任意三个三维实 Bloch 向量 $r_1, r_2, r_3 : \mathrm{Fin}\,3 \to \mathbb{R}$，其三阶 Bargmann 不变量精确分解为对称点积实部与混合积（标量三重积）虚部之和：
   $$
   \mathrm{tripleBargmann}(r_1, r_2, r_3) = \frac{1 + r_1\cdot r_2 + r_2\cdot r_3 + r_3\cdot r_1}{4} + \frac{r_1 \cdot (r_2 \times_3 r_3)}{4}\,\mathrm{i}.
   $$
:::

::: proof
定理的五项结论由六条冻结内核声明联合确立：
首先，当 $S^\perp \neq \perp$ 时，`finite_layer_projection_escape` 在非零闭子空间 $S^\perp$ 中取非零元并归一化得到 $e \in S^\perp$（$\|e\|=1$），由正交投影核性质知 $S.\mathrm{starProjection}(e) = 0$，且对任意 $y \in S$ 由勾股定理有 $\|e - y\|^2 = \|e\|^2 + \|y\|^2 \ge 1$，从而 $\operatorname{infDist}(e, S) = 1$ 且 $\|I - \Pi_S\| = 1$，证明结论 1。
其次，`orthogonal_complement_projection_identities` 直接由希尔伯特空间正交直和分解 $E = M \oplus M^\perp$ 及自伴幂等算子代数推出全套六个等式，证明结论 2。
第三，`lagrange_gram_identity` 通过有限和的双重指标展开与交叉项配对消去，在纯环代数中完成二阶面积恒等式验证，证明结论 3。
第四，`three_anchor_gram_det_formula` 对 $3 \times 3$ 矩阵 `threeAnchorGram u v w` 按 Sarrus 法则显式展开；`three_anchor_gram_det_pos_iff` 则利用 Gram 矩阵正定当且仅当生成向量组线性无关的标准谱判据，证明结论 4。
最后，`triple_bargmann_bloch` 将二阶量子比特密度矩阵 $\rho_k = \frac{1}{2}(I + \mathbf{r}_k \cdot \boldsymbol{\sigma})$ 代入迹乘积 $\operatorname{Tr}(\rho_1\rho_2\rho_3)$，利用泡利矩阵乘积恒等式 $\operatorname{Tr}(\sigma_a\sigma_b) = 2\delta_{ab}$ 与 $\operatorname{Tr}(\sigma_a\sigma_b\sigma_c) = 2\mathrm{i}\epsilon_{abc}$ 分离出实部对称点积与虚部混合积 $\frac{\mathrm{i}}{4}r_1\cdot(r_2\times_3 r_3)$，证明结论 5。
:::

::: {.theorem #thm-relig-ch02-dynamic-observation-flow-and-stationarity title="摩耶动态显影定理：零误差本征寂静、非对易概率流与受监控回归守恒" lean="D5/S3/Quantum/Dynamics/ProjectionProbabilityFlow.projection_probability_flow D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_stationary D5/S3/Quantum/Dynamics/EnergyEigenstateStationarity.energy_eigenstate_variance_zero D5/S3/QuantumChannels/ProjectionDiagnostics/MonitoredReturnConservation.monitored_return_conservation"}
在[定义 2.1](#def-relig-ch02-self-observation-error-and-maya-bifurcation) 的动力学演化下，零误差寂静与非零误差流动服从以下三条经形式化验证的定律：

1. **零误差能量本征态的绝对平稳与零方差（`energy_eigenstate_stationary`, `energy_eigenstate_variance_zero`）**：对于有限维埃尔米特哈密顿量 $H = H^{\mathrm{H}}$ 与归一化本征矢量 $v$（满足 $v^{\mathrm{H}}v = 1$ 及 $Hv = Ev$，$E \in \mathbb{R}$），其纯态密度矩阵 $\rho_v$ 在任意时刻 $t \in \mathbb{R}$ 的酉演化算子 $U(t) = \exp(-\mathrm{i}tH) \in \mathrm{U}(n, \mathbb{C})$ 下严格不变（$U(t)\rho_v U(t)^{\mathrm{H}} = \rho_v$），且能量测量方差恒等于零（$\mathrm{variance}(\rho_v, H) = 0$）。
2. **非对易自观测投影的时间概率流定律（`projection_probability_flow`）**：对于埃尔米特哈密顿量 $H$、星投影算子 $P$ 与密度态 $\rho$，时刻 $t$ 的投影概率等于演化密度态 $\rho(t)$ 在 $P$ 上的 Born 概率，其在任意时刻 $t \in \mathbb{R}$ 可微且导数精确由不对易子 $[H, P] = HP - PH$ 决定：
   $$
   \frac{\mathrm{d}}{\mathrm{d}t}\mathrm{projectionProbability}(H, \rho, P, t) = \operatorname{Re}\!\Big(\mathrm{i}\,\operatorname{Tr}\!\big(\rho(t)(HP - PH)\big)\Big);
   $$
   特别地，当观测无倾角偏差使得 $HP - PH = 0$ 时，对一切 $t \in \mathbb{R}$ 均有 $\mathrm{projectionProbability}(H, \rho, P, t) = \mathrm{projectionProbability}(H, \rho, P, 0)$。
3. **受监控离散演化的存活—回归概率守恒（`monitored_return_conservation`）**：在完备复内积空间 $E$ 中，对任意酉等距算子 $U : E \simeq_{\mathrm{li}} E$ 与单位向量 $v \in E$（$\|v\|=1$），初始存活概率满足 $S_0 = 1$，每步首次回归概率满足差分关系 $R_{n+1} = S_n - S_{n+1}$，且对任意步数截断 $N \in \mathbb{N}$ 满足裂序伸缩守恒恒等式：
   $$
   \sum_{n=0}^{N-1} \mathrm{returnProbability}(U, v, n+1) + \mathrm{survivalProbability}(U, v, N) = 1.
   $$
:::

::: proof
定理的三项结论由四条冻结内核声明直接导出：
首先，当 $Hv = Ev$ 时，幂级数展开给出 $U(t)v = e^{-\mathrm{i}tH}v = e^{-\mathrm{i}Et}v$；在共轭伴随作用 $U(t)vv^{\mathrm{H}}U(t)^{\mathrm{H}}$ 中，全局相位因子 $e^{-\mathrm{i}Et}$ 与 $e^{+\mathrm{i}Et}$ 精确相消（$e^{-\mathrm{i}Et}e^{+\mathrm{i}Et} = 1$），`energy_eigenstate_stationary` 由此证得 $U(t)\rho_v U(t)^{\mathrm{H}} = \rho_v$；同时 $\operatorname{Tr}(\rho_v H^2) = v^{\mathrm{H}}H^2 v = E^2$ 且 $(\operatorname{Tr}(\rho_v H))^2 = E^2$，`energy_eigenstate_variance_zero` 由此证得方差为 $0$，确立结论 1。
其次，`projection_probability_flow` 对 $\rho(t) = e^{-\mathrm{i}tH}\rho e^{\mathrm{i}tH}$ 应用矩阵指数求导链式法则 $\dot{\rho}(t) = -\mathrm{i}(H\rho(t) - \rho(t)H)$，结合迹的循环移位不变性 $\operatorname{Tr}((H\rho(t) - \rho(t)H)P) = -\operatorname{Tr}(\rho(t)(HP - PH))$ 导出导数公式；当 $HP - PH = 0$ 时导数恒为零，故概率函数恒等于初值，确立结论 2。
最后，`monitored_return_conservation` 利用正交补投影范数平方分解证明了单步回归质量恰好等于相邻两步残差存活质量之差 $R_{n+1} = S_n - S_{n+1}$；对 $n = 0, \dots, N-1$ 求和即发生伸缩相消（Telescoping Sum），得到 $(S_0 - S_N) + S_N = S_0 = 1$，完成全部证明。
:::

::: {.example #ex-relig-ch02-error-scaling-and-girard-audit title="从微扰误差到 Dottie 平衡角：维度、Girard 球面角盈、Bargmann 虚部与三维体积数值审计"}
为了直观呈现“空间维度、面积与体积如何随自观测误差角 $\varepsilon$ 从无到有地显影”，我们在 $\varepsilon \in \{0,\ 0.01,\ 0.10,\ \theta^* \approx 0.739085,\ \pi/2\}$ 五个代表性刻度上，对一阶正交残差 $\|\mathbf{r}\| = \sin\varepsilon$、对称双轴 Girard 球面角盈 $\Omega(\varepsilon, \varepsilon) = \arcsin\!\big(\frac{\sin^2\varepsilon}{1+\cos^2\varepsilon}\big)$、三量子比特 Bargmann 虚部 $\operatorname{Im}\Delta_3 = \frac{1}{4}\sin^2\varepsilon$ 以及三正交残差 Gram 行列式 $\det G_3 = \sin^6\varepsilon$ 进行精确数值审计：

| 误差角刻度 $\varepsilon$（弧度） | 物理与宗教哲学相态 | 本体投影 $\cos\varepsilon$ | 一阶正交残差 $\sin\varepsilon$ | 二阶 Girard 角盈 $\Omega(\varepsilon,\varepsilon)$ | 二阶 Bargmann 虚部 $\frac{1}{4}\sin^2\varepsilon$ | 三阶体积平方 $\det G_3 = \sin^6\varepsilon$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $\varepsilon = 0$ | 零误差涅槃寂静（`1 = 1`） | $1.000000$ | $0.000000$ | $0.00000000$ | $0.00000000$ | $0.0000000000$ |
| $\varepsilon = 0.01$ | 极微初动（无明微扰） | $0.999950$ | $0.010000$ | $0.00005000$ | $0.00002500$ | $1.000 \times 10^{-12}$ |
| $\varepsilon = 0.10$ | 浅层摩耶显像（弱弯曲） | $0.995004$ | $0.099833$ | $0.00500835$ | $0.00249168$ | $9.900 \times 10^{-7}$ |
| $\varepsilon = \theta^* \approx 0.739085$ | 因陀罗网 Dottie 清明平衡 | $0.739085$ | $0.673612$ | $0.29795412$ | $0.11343829$ | $0.0937061515$ |
| $\varepsilon = \pi/2 \approx 1.570796$ | 完全正交梦境（纯虚极限） | $0.000000$ | $1.000000$ | $1.57079633\ (\pi/2)$ | $0.25000000$ | $1.0000000000$ |

看第二行（$\varepsilon = 0.01$）：当误差角只有百分之一弧度时，一维残差为 $10^{-2}$，Girard 角盈精确显现出 **$1/2$ 因子**（$\Omega \approx \frac{1}{2}(0.01)^2 = 5 \times 10^{-5}$），Bargmann 虚部精确显现出 **$1/4$ 因子**（$2.5 \times 10^{-5}$），而三维 Gram 行列式则微小至 $10^{-12}$！随着误差角增大到 Dottie 不动点 $\theta^* \approx 0.739085$，本体投影 $\cos\theta^* \approx 0.7391$ 与正交显相残差 $\sin\theta^* \approx 0.6736$ 达到黄金般的结构平衡，三维体积与曲率通量全面丰满；而在 $\varepsilon = 0$ 处，整张表除了第一列 `1.000000` 外全部坍缩为绝对的零。**一切空间与时间，果真皆由每次自观测的误差所生！**
:::

::: {.remark #rem-relig-ch02-maya-vedanta-girard-literature title="文献考据：梵语“摩耶（Māyā）”的测量词源、商羯罗覆障—投射二力与 Girard 球面角盈"}
本章将“摩耶（*Māyā*）”与“自观测投影误差”等同起来，不仅在算子几何上严丝合缝，而且与古印度梵语词源学及不二论吠檀多的核心教义高度契合：

1. **梵语 *Māyā* 的“测量/投影”词源**：在梵语语法（Pāṇini 词根表）中，阴性名词 *māyā* 直接派生自动词词根 $\sqrt{\text{mā}}$（*māti* / *mimīte*），其本义正是**“测量、丈量、标定边界、投射成形”**（与拉丁语 *mētīrī*、希腊语 *métron*、英语 *measure* / *meter* / *matrix* 同源，源自原始印欧语词根 $*meh_1-$）。在《梨俱吠陀》（*Ṛgveda*）与《白骡奥义书》（*Śvetāśvatara Upaniṣad* 4.9–10）中，*Māyā* 并非“不存在的谎言”，而是使不可丈量的无限本体（*amātra*，无量）被“丈量并切割”为有限名色（*nāma-rūpa*）的投影测量机制！
2. **不二论的“覆障力（Āvaraṇa）”与“投射力（Vikṣepa）”**：在商羯罗（Ādi Śaṅkara）及其后学萨达南达（Sadānanda）的《吠檀多精髓》（*Vedāntasāra* §§53–55）中，摩耶被精确剖析为两种正交的算子权能：其一是**覆障力（*āvaraṇa-śakti*）**，即把本体轴的真实同一性遮蔽削减为 $\cos\varepsilon < 1$（损失了 $1 - \cos\varepsilon$ 的重叠度）；其二是**投射力（*vikṣepa-śakti*）**，即利用被遮蔽的能量在正交补空间 $M^\perp$ 中投射出从虚空、风、火、水、地直到整个经验宇宙的残差分量 $\mathbf{r} = (\sin\varepsilon)\mathbf{e}_\perp$。两者满足勾股恒等式 $\cos^2\varepsilon + \sin^2\varepsilon = 1$——覆障了多少本体同一性，就精确投射出多少现象界能量！
3. **Girard 角盈定理与 $1/2$ 几何因子**：球面三角形面积等于其内角和减去 $\pi$ 乘以球半径平方（$A_{S^2} = R^2(\alpha + \beta + \gamma - \pi)$）由法国数学家阿尔贝·吉拉尔（Albert Girard）在 1629 年著作《数学新发明》（*Invention nouvelle en l'algèbre*）中首次发表。在高斯—博内定理（Gauss–Bonnet Theorem $\iint_{\Delta} K\,\mathrm{d}A = \Omega$）下，小直角球面三角形的角盈 $\Omega(\varepsilon_1, \varepsilon_2) = \frac{1}{2}\varepsilon_1\varepsilon_2 + O(\varepsilon^4)$ 中的系数 $1/2$ 来自二维单纯形（直角三角形）对矩形面积元 $\varepsilon_1\varepsilon_2$ 的二等分，而 Bargmann 三重迹虚部 $\operatorname{Im}\Delta_3 = \frac{1}{4}\sin\varepsilon_1\sin\varepsilon_2 \approx \frac{1}{2}\Omega$ 中的额外 $1/2$ 则来自自旋-$1/2$ 量子比特 Bloch 球映射 $| \langle \psi_i | \psi_j \rangle |^2 = \frac{1 + \mathbf{r}_i\cdot\mathbf{r}_j}{2}$ 的半角旋量几何因子。
:::

至此，第一卷“法界与显相”已经揭开了唯一宇宙场的空间与时间起源：因为自观测每次都有误差 $\varepsilon > 0$，唯一点场才显影出正交维度、虚数、面积、体积与时间流。但我们立刻面临一个更深层的问题：为什么这个由虚数旋转算子 $J^2 = -I$ 展开的正交显相世界，能够长期稳定演化而不发生能量耗散或爆炸？为什么在这个被称为“梵天之梦”的正交虚空间里，一块石头摸起来却是如此坚硬？让我们步入第二卷——**[第三章：梵天实轴（I）与正交虚梦（i）](ch03-brahman-axis-and-orthogonal-dream.md)**。
