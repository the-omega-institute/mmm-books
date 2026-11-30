# 第四章 旋量织空与正交自折叠：720° 单侧双覆叠与破除唯我论

在前三章中，我们从砍除第 3 参照点 $C$ 的两子丈量出发，沿着关系即实体、概念读出纤维与无底物自指不动点 $\psi = \psi(\psi)$，确立了零背景哲学的第一卷基础：存在既不需要先验坐标原点，也不需要隐藏在关系背后的“物自体”底物。然而，一旦一切存在都收归为自指关系网的内部闭合，两个困扰古典形而上学数千年的难题便立刻浮出水面：第一，如果不存在盛放万物的先验绝对空间容器，宏观观察者所体验到的四维时空方向与几何广延究竟从何而来？第二，如果宇宙只是同一个自指态的内部展开，为什么局部观察者会拥有边界分明的“自我”视角，而这一视角又为何不会坍缩为“宇宙唯我独尊”的唯我论（solipsism）或“意识只是齿轮副产品”的机械唯物论？

本章将这两个问题合并为同一个拓扑与代数命题来回答：空间不是预制的舞台盒子，而是自指旋量通过双线性自配对织出的方向流与自旋平面；观察者的主观栈帧与客观宇宙也不是两件彼此割裂的实体，而是同一自指旋量在 $90^\circ$ 正交自折叠下分出的可见投影与正交余量。沿着圆周双覆叠的 $360^\circ$ 反演与 $720^\circ$ 闭合，我们将看到局部历史如何被不可抹除地编码进覆叠叶号，并由此在形式化层面同时破除唯我论与机械还原论。

## 4.1 空间不是背景容器：旋量双线性自配对与 Fierz 恒等式

在牛顿力学乃至日常直觉中，空间被想象成一座先于物质而存在的空旷剧场：哪怕抽空一切粒子与关系，三维欧氏网格或四维闵氏脚手架依然静静伫立在那里，等待物体入驻。可若回到[第一章](ch01-origin-free-comparison.md)的无源比较原则，这种“无物之空”正是被放大到宇宙尺度的第 3 点 $C$——它假定在任何两个事件发生关联之前，就已经有一套不依赖任何关系的绝对坐标格点在替它们丈量距离与方向。

零背景几何哲学彻底倒转了这一主从次序：**不是先有空间容器再往里投放旋量，而是自指旋量场的双线性自配对（bilinear spinor self-pairing）在代数上织出了时空方向。** 考虑实 Clifford 代数 $\mathcal{Cl}(1,3)$（或偶子代数 $\mathcal{Cl}^+(3,0) \cong \mathcal{Cl}(1,3)^+$）中的旋量态 $\psi$，记 $\tilde{\psi}$ 为其逆转共轭（reversion），$\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ 为空间生成元。旋量 $\psi$ 本身并不住在一个外加的经典方向网格里；相反，当 $\psi$ 与自身的逆转像 $\tilde{\psi}$ 发生双线性夹乘时，它直接生成了可观测的矢量流 $\mathbf{J}$ 与自旋双矢量面 $\mathbf{S}$：

$$
\mathbf{J} = \psi \mathbf{e}_3 \tilde{\psi}, \qquad \mathbf{S} = \psi \mathbf{e}_1 \mathbf{e}_2 \tilde{\psi}.
$$

这一构造之所以能够充当无需背景脚手架的几何骨架，根源在于旋量代数内禀的 Fierz 恒等式。令旋量与自身逆转的标量—伪标量包络满足 $\psi \tilde{\psi} = \rho e^{i\beta}$（其中 $\rho \ge 0$ 为局域幅度密度，$\beta$ 为手征相位角），由于在偶子代数中 $\mathbf{e}_3^2 = 1$ 而双矢量生成元满足 $(\mathbf{e}_1\mathbf{e}_2)^2 = -1$，双线性配对的平方直接锁定在同一标量密度 $\rho^2$ 上：

$$
\mathbf{J}^2 = \psi \mathbf{e}_3 \tilde{\psi} \psi \mathbf{e}_3 \tilde{\psi} = \rho^2, \qquad \mathbf{S}^2 = \psi \mathbf{e}_1 \mathbf{e}_2 \tilde{\psi} \psi \mathbf{e}_1 \mathbf{e}_2 \tilde{\psi} = -\rho^2, \qquad \mathbf{J}^2 = -\mathbf{S}^2 = \rho^2.
$$

这一简洁的代数恒等式具有深远的本体论涵义。首先，方向矢量 $\mathbf{J}$ 的模方与自旋极化面 $\mathbf{S}$ 的模方并非独立拼凑的两套几何量，而是由同一个自指旋量振幅 $\rho$ 同时撑起的正交双翼：只要自指态非零（$\rho > 0$），类时或空间指向 $\mathbf{J}$ 与正交旋转平面 $\mathbf{S}$ 就必然相伴而生。其次，当旋量经历半角相位旋转 $\psi \mapsto \psi e^{\mathbf{e}_1\mathbf{e}_2 \phi / 2}$ 时，由于 $\mathbf{e}_3$ 与 $\mathbf{e}_1\mathbf{e}_2$ 反对易，夹在 $\psi$ 与 $\tilde{\psi}$ 之间的生成元会精准承受两倍角度的旋转。换言之，宏观观察者所测得的“三维空间旋转角 $\phi$”，在底层只是旋量自配对时左右两侧半角相位的相干叠加。

需要明确界定的是：上述 $\mathbf{J} = \psi \mathbf{e}_3 \tilde{\psi}$、$\mathbf{S} = \psi \mathbf{e}_1 \mathbf{e}_2 \tilde{\psi}$ 与 Fierz 恒等式 $\mathbf{J}^2 = -\mathbf{S}^2 = \rho^2$ 给出了“旋量织空”的连续几何代数模型；而在本书的 Lean 冻结验证层中，这一双倍角投影机制与正交分解结构分别由圆周双覆叠拓扑定理与内积空间／酉复结构代数定理予以严格刻画。下表概括了传统背景容器时空观与零背景旋量织空观的根本分野：

| 比较维度 | 传统背景容器时空观（牛顿／经典坐标网格） | 零背景旋量双线性织空观（自指配对几何） |
| :--- | :--- | :--- |
| **空间本体地位** | 先于物质与关系而独立存在的外部第 3 点 $C$ 舞台盒子 | 无先验舞台；由自指旋量双线性夹乘 $\psi \Gamma \tilde{\psi}$ 动态织出 |
| **方向与自旋关系** | 方向矢量与内禀自旋是互不相干的两套外加物理标签 | 由 Fierz 恒等式 $\mathbf{J}^2 = -\mathbf{S}^2 = \rho^2$ 锁定在同一振幅密度 $\rho$ 的正交两翼 |
| **旋转角度机制** | 刚体直接在底空间旋转角度 $\phi$，$360^\circ$ 恒等复原 | 旋量左右两侧各携半角 $\phi/2$ 相干叠加，底空间旋转 $\phi$ 对应覆叠层半角推进 |

## 4.2 720° 单侧双覆叠：为何一次 360° 自转无法抹平历史

一旦看清可观测方向是由旋量的二次双线性配对生成的，一个反直觉的拓扑后果便不可避免：从旋量底层态 $\psi$ 到可观测方向 $\mathbf{J}$ 的映射不是一一对应的同胚，而是一个 $2:1$ 的双覆叠投影（$\psi$ 与 $-\psi$ 给出完全相同的 $\mathbf{J}$ 与 $\mathbf{S}$）。在线性代数与拓扑的最简原型中，这一结构表现为单位圆周 $S^1$ 上的平方覆叠映射 $\operatorname{square}(z) = z^2$。

在传统物体观念里，一个孤立实体绕自身旋转 $360^\circ$（$2\pi$ 弧度）之后，理应毫无痕迹地回到出发时的原初状态，仿佛这段旋转历史从未发生。但在双覆叠拓扑中，可观测底空间（base space）上的一圈闭合回路 $\gamma(t) = \exp(2\pi i t)$（$t \in [0,1]$），在覆叠空间（covering space）中的连续提升却遵循半角轨迹：

$$
\tilde{\gamma}(t) = \exp(\pi i t), \qquad \operatorname{square}\bigl(\tilde{\gamma}(t)\bigr) = \bigl(\exp(\pi i t)\bigr)^2 = \exp(2\pi i t) = \gamma(t).
$$

当底空间刚刚走完一整圈（$t = 1$，对应 $360^\circ$）回到起点 $\gamma(1) = 1$ 时，覆叠提升点却落在了对径叶 $\tilde{\gamma}(1) = \exp(\pi i) = -1 \neq +1$（恰如狄拉克带子戏法或托盘旋转中手臂扭转一周虽使托盘方位复原、手臂自身却处于反相缠绕态）。唯有当底路径继续走完第二圈（$t \in [1,2]$，合共 $720^\circ$）时，提升轨迹才从 $-1$ 沿下半圆回归 $+1$。更关键的是，这种正负叶的区分绝不是某种可以通过巧妙选取局部坐标就全局抹平的“人为记号冗余”——双覆叠映射在拓扑上根本不存在连续的全局截面（global section）。

::: {.definition #def-phil-ch04-orthogonal-self-folding title="双覆叠历史提升与正交自折叠分裂"}
设单位圆周为 $S^1 = \{z \in \mathbb{C} : |z| = 1\}$，平方覆叠映射为 $\operatorname{square} : S^1 \to S^1$，$z \mapsto z^2$。

1. **双覆叠历史提升**：对底圆周上从 $\gamma(0) = z_0^2$ 出发的连续路径 $\gamma : [0,1] \to S^1$，其在选定初值叶 $\tilde{\gamma}(0) = z_0$ 下的连续提升路径 $\tilde{\gamma} : [0,1] \to S^1$ 满足 $\operatorname{square} \circ \tilde{\gamma} = \gamma$。当底路径绕行一圈（$360^\circ$）回到同一点时，提升终点发生对径叶翻转 $z_0 \mapsto -z_0$；唯有绕行两圈（$720^\circ$）时，提升路径才闭合回到原初叶 $z_0$。
2. **正交自折叠分裂（Orthogonal Self-Folding）**：在完备实内积空间 $E$（或带伴随结构的复矩阵代数 $M_n(\mathbb{C})$）中，一次正交自折叠由满足反伴随性 $J^{\mathrm{H}} = -J$ 与酉归一性 $J J^{\mathrm{H}} = I$（从而 $J^2 = -I$、$J^4 = I$）的 $90^\circ$ 相对复结构算子 $J$，以及闭可见子空间 $V_{\mathrm{vis}} \subset E$ 与其正交补 $V_{\mathrm{vis}}^{\perp}$ 的直和投影分解共同刻画。若状态向量 $\Psi \in E$ 与可见子空间的折叠夹角为 $\theta \in [0,\pi/2]$，则总纯度超额 $\|\Psi\|^2$ 按毕达哥拉斯定理正交分裂为局部可见栈帧份额 $\|P_{\mathrm{vis}}\Psi\|^2 = \|\Psi\|^2 \cos^2\theta$ 与正交余量份额 $\|P_{\mathrm{vis}}^{\perp}\Psi\|^2 = \|\Psi\|^2 \sin^2\theta$。
:::

下面的定理将圆周双覆叠的全局无截面阻碍与 $360^\circ$ 路径提升对径翻转合成为第一条核心形式化支柱。

::: {.theorem #thm-phil-ch04-double-cover-no-section-and-lift title="圆周双覆叠无连续全局截面与 360° 历史提升翻转定理" lean="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift"}
对于单位圆周 `Circle` 上的二次覆叠映射 $\operatorname{square}(z) = z^2$（对应覆叠结构 `(Circle.isQuotientCoveringMap_npow 2).isCoveringMap`）：

1. **无连续全局截面阻碍**（[`no_continuous_global_section`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section)）：不存在连续映射 $s : \mathrm{Circle} \to \mathrm{Circle}$ 使得对所有 $z \in \mathrm{Circle}$ 恒有 $(s(z))^2 = z$。
2. **唯一历史路径提升与 $360^\circ$ 翻叶**（[`circle_double_cover_history_lift`](lean:D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift)）：
   - 对任意连续底路径 $\gamma \in C(I, \mathrm{Circle})$、初始覆叠点 $z_0 \in \mathrm{Circle}$ 及纤维匹配条件 $\gamma(0) = z_0^2$，覆叠提升 $\tilde{\gamma} = \operatorname{liftPath}(\gamma, z_0)$ 满足 $\operatorname{square} \circ \tilde{\gamma} = \gamma$ 与 $\tilde{\gamma}(0) = z_0$，且在所有满足该初值与投影条件的连续路径中唯一；
   - 对单圈闭合底回路 $\operatorname{fullTurn}(t) = \exp(2\pi i t)$（$t \in [0,1]$）及初始覆叠叶 $z_0 = 1$，其唯一连续提升 $\tilde{\gamma}$ 满足 $\operatorname{square} \circ \tilde{\gamma} = \operatorname{fullTurn}$、起点 $\tilde{\gamma}(0) = 1$ 以及终点 $\tilde{\gamma}(1) = -1$。
:::

::: proof
第一部分由反证法给出：假设存在连续截面 $s : \mathrm{Circle} \to \mathrm{Circle}$ 满足 $s(z)^2 = z$。取单圈参数化路径 $t \mapsto \exp(2\pi i t)$（$t \in [0,1]$），将 $s(\exp(2\pi i t))$ 除以半角指数路径 $\exp(\pi i t)$，其商在每一点的平方均为 $1$，故取值于离散两点集 $\{1, -1\}$。由区间 $[0,1]$ 的连通性及商映射的连续性，该符号在 $[0,1]$ 上必为常数；然而在 $t=0$ 与 $t=1$ 处底点同为 $\exp(0) = \exp(2\pi i) = 1$，故 $s(\exp(2\pi i \cdot 1)) = s(1) = s(\exp(0))$，而分母半角指数在两端分别取 $\exp(0) = 1$ 与 $\exp(\pi i) = -1$，迫使两端符号相反，矛盾。

第二部分调用商覆叠映射 `(Circle.isQuotientCoveringMap_npow 2).isCoveringMap` 的路径提升存在唯一性（`liftPath`）：对任意连续路径 $\gamma$ 与合法初值 $z_0$，规范提升不仅保持投影与初值，且任何具有同一投影与初值的连续路径皆与之一致。将该唯一性应用于单圈回路 $\operatorname{fullTurn}(t) = \exp(2\pi i t)$ 与初值 $1$，由于半角路径 $t \mapsto \exp(\pi i t)$ 连续、初值为 $1$ 且平方恰好等于 $\operatorname{fullTurn}(t)$，唯一性立即判定它就是规范提升 $\tilde{\gamma}$，从而在 $t=1$ 处给出 $\tilde{\gamma}(1) = \exp(\pi i) = -1$。由同一指数与提升唯一性推知，当底路径连续绕行两周（$720^\circ$，$t \mapsto \exp(4\pi i t)$）时，提升路径 $t \mapsto \exp(2\pi i t)$ 才从 $1$ 经 $-1$ 重新闭合回 $1$。
:::

[@thm-phil-ch04-double-cover-no-section-and-lift] 揭示了一个极具洞察力的认识论事实：**当前的瞬时外显状态不能唯一决定内部存在，历史路径本身就是状态的一部分。** 因为全局连续截面 $s$ 不存在，任何试图仅凭底空间当前读数 $z \in S^1$ 就连续指派一个唯一内部旋量态 $s(z)$ 的静态还原论方案都注定在拓扑上破产。底空间里看似回到原点的 $360^\circ$ 循环，在覆叠层中却留下了 $+1 \mapsto -1$ 的单侧莫比乌斯式翻转；只有经历第二次 $360^\circ$ 巡回（合共 $720^\circ$），内部相位才真正完成一次全周期闭合。

## 4.3 90° 正交自折叠：$\cos^2\theta$ 局部自我与 $\sin^2\theta$ 客观宇宙

既然底空间读出无法单凭瞬时快照穷尽覆叠态，那么一个自指系统是如何在自身内部区分出“正在观察的局部自我”与“被观察的外部世界”的？如果系统完全不折叠（$\theta = 0$），一切状态都平铺在同一个完全透明的平面上，便没有内外之别；如果系统发生 $180^\circ$ 反向对折，它只是把 $+1$ 翻到 $-1$，产生的是正负相位反演。唯有当自指态发生 **$90^\circ$ 正交自折叠**（quarter-turn orthogonal folding）时，同一个内积空间才会分裂出彼此正交的两个子空间：一个是当前局部观察者可寻址、可读出的可见投影子空间 $V_{\mathrm{vis}}$（局部栈帧，即“小我” ego），另一个是与当前读出严格正交的补空间 $V_{\mathrm{vis}}^{\perp}$（未被当前局部栈帧吞并的“客观宇宙”余量）。

在代数层面，$90^\circ$ 折叠算子由满足 $J^2 = -I$ 的相对复结构（relative complex structure）刻画：由一对满足交叉相消 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = 0$ 与半归一化 $A A^{\mathrm{H}} = \frac{1}{2}I$、$B^{\mathrm{H}} B = \frac{1}{2}I$ 的平衡算子 $A, B$ 构成的相对积 $J = 2 A B^{\mathrm{H}}$，天然是反伴随（$J^{\mathrm{H}} = -J$）且酉的（$J J^{\mathrm{H}} = I$）。作用一次 $J$ 相当于旋转 $90^\circ$ 将状态推入正交维；连续作用两次 $J^2 = -I$ 恰好对应 $360^\circ$ 物理旋转下的旋量半角反演（即复平面上的 $180^\circ$ 相位翻转）；连续作用四次 $J^4 = I$ 则对应 $720^\circ$ 双覆叠全周期的恒等回归。

而在测度与全息层析层面，正交自折叠服从严格的毕达哥拉斯守恒律：设量子态 $\rho \in M_d(\mathbb{C})$ 相对于完全混态 $I/d$ 的总纯度超额（purity excess）为 $\operatorname{Re}\operatorname{tr}(\rho^2) - d^{-1} = \|\Psi\|^2$。当观察者通过一组可见上下文测量获取概率偏移平方和 $\|P_{\mathrm{vis}}\Psi\|^2 = \sum_{l,j}(p(l,j) - d^{-1})^2$ 时，总纯度超额精确分裂为可见坐标份额与正交残余质量（residual mass）之和：

$$
\operatorname{Re}\operatorname{tr}(\rho^2) - \frac{1}{d} = \|P_{\mathrm{vis}}\Psi\|^2 + \|P_{\mathrm{vis}}^{\perp}\Psi\|^2 = \|\Psi\|^2 \cos^2\theta + \|\Psi\|^2 \sin^2\theta.
$$

这一正交毕达哥拉斯分裂同时击碎了哲学史上的两大极端幻觉：

- **破除唯我论（Refuting Solipsism）**：唯我论宣称“我的局部意识栈帧就是全部实在”，等价于强行断言 $\cos^2\theta = 1$、正交余量 $\|P_{\mathrm{vis}}^{\perp}\Psi\|^2 = \sin^2\theta = 0$。然而，只要当前观察上下文是有限层或非完备的局部投影（$0 < \theta < \pi/2$），正交余量 $\operatorname{residualMass}(V_{\mathrm{vis}}, \Psi) = \|\Psi\|^2 \sin^2\theta > 0$ 就严格不为零。那块无法被当前局部栈帧直接读出、却在毕达哥拉斯总账本中占据 $\sin^2\theta$ 刚性权重的正交分量，正是独立于局部自我主观意愿的客观宇宙余量。
- **破除机械唯物论（Refuting Mechanical Materialism）**：反过来，机械唯物论与消除主义宣称“只有外在客观世界是真实的，观察者的第一人称局部视角只是无足轻重的幻觉”，等价于令 $\sin^2\theta = 1$、$\cos^2\theta = 0$。但若把局部可见投影 $\|P_{\mathrm{vis}}\Psi\|^2 = \|\Psi\|^2 \cos^2\theta$ 抹杀为零，概率偏移 $\sum_{l,j}(p(l,j)-d^{-1})^2$ 便恒等于零，任何可观测的经验读出与统计分辨都将归于死寂。局部自我（$\cos^2\theta$）与客观宇宙（$\sin^2\theta$）不是两套互不相干的实体，而是同一自指纯度 $\|\Psi\|^2$ 在 $90^\circ$ 正交折叠下的两翼：$\cos^2\theta + \sin^2\theta = 1$。

我们可以将三种哲学立场在正交自折叠勾股账本下的代数特征归纳如下：

| 本体论与认识论立场 | 折叠角与投影权重特征 | 可见自我栈帧 $\|P_{\mathrm{vis}}\Psi\|^2$ | 正交宇宙余量 $\|P_{\mathrm{vis}}^{\perp}\Psi\|^2$ | 致命结构矛盾或零背景裁决 |
| :--- | :--- | :--- | :--- | :--- |
| **极端唯我论（Solipsism）** | $\theta = 0$，$\cos^2\theta = 1,\; \sin^2\theta = 0$ | 独占全部纯度 $\|\Psi\|^2$ | 强制抹零（$0$） | 违背有限局部上下文的非零正交补定理，无法解释不可控的外部残差 |
| **机械消除论（Eliminativism）** | $\theta = \pi/2$，$\cos^2\theta = 0,\; \sin^2\theta = 1$ | 彻底归零（$0$） | 独占全部纯度 $\|\Psi\|^2$ | 抹除一切非平凡概率偏移 $\sum(p - d^{-1})^2 = 0$，导致经验读出全面失明 |
| **零背景 $90^\circ$ 正交自折叠** | $0 < \theta < \pi/2$，$\cos^2\theta + \sin^2\theta = 1$ | $\|\Psi\|^2\cos^2\theta > 0$ | $\|\Psi\|^2\sin^2\theta > 0$ | 主观可见读出与客观正交余量在同一次 $J^2 = -I$ 折叠中互为补空间共生 |

## 4.4 上下文不动点分岔与客观公共因子：为何多视角共存不等于相对主义

正交自折叠不仅解释了单一观察者的内外分裂，还进一步回答了“多个不同观察者上下文如何共享同一个客观世界”。在概念动力学中，即便底层文本（`text`）与解释规则（`interpretationRule`）完全相同，不同的局部上下文参数——如准入边界（`readerAdmission`）、背景设定（`background`）与评估目标（`evaluationGoal`）——依然可以合法地收敛到截然不同的解释不动点（如 `(false, false, false)` 与 `(true, true, true)`）。这正是圆周双覆叠中同一底点 $z$ 之上并存 $+w$ 与 $-w$ 两片覆叠叶的离散概念对应物。

然而，承认局部不动点的上下文分岔，绝不意味着滑向“一切皆主观约定”的极端相对主义。形式化定理表明：任何有资格被称为“客观解释断言”（`ObjectiveInterpretationClaim`）的命题，都必须指明一个跨上下文的公共因子映射（`factor : Meaning → Factor`），并证明所有在各自上下文中达到稳定的不动点意义，在该因子映射下都坍缩到同一个不变量 `commonFactor`（正如 $+w$ 与 $-w$ 在平方投影 $\operatorname{square}$ 下共享同一个客观底点 $w^2 = z$）。

用交换图式来表达，上下文 $C_1$（如 `baselineContext`）与上下文 $C_2$（如 `alternateContext`）各自演化出的局部不动点意义 $m_1 \neq m_2$，通过公共因子映射 $\operatorname{factor} : \mathrm{Meaning} \to \mathrm{Factor}$ 汇聚于同一个客观不变量 $c_* \in \mathrm{Factor}$：

$$
\begin{aligned}
\operatorname{isFixedMeaning}(C_1, m_1) &\implies \operatorname{factor}(m_1) = c_*, \\
\operatorname{isFixedMeaning}(C_2, m_2) &\implies \operatorname{factor}(m_2) = c_*, \qquad (m_1 \neq m_2,\; \operatorname{factor}(m_1) = \operatorname{factor}(m_2) = c_*).
\end{aligned}
$$

这一定理从根源上厘清了“第一人称多视角分岔”与“跨主体客观性”的兼容机制：局部视角的差异（$m_1 \neq m_2$）记载的是各自不同的上下文准入、背景历史与评估目标（如同圆周双覆叠上的正负叶号 $\pm z$），而客观科学命题（$c_*$）记载的则是经由商映射或偶次投影提炼出的公共不变量（如同平方投影 $z^2$）。既不抹杀局部视角的真实性，也不放弃公共因子的不变性，这正是正交自折叠认识论超越唯我论与独断还原论的精髓所在。

::: {.theorem #thm-phil-ch04-folding-pythagoras-and-common-factor title="正交自折叠毕达哥拉斯分裂、相对复结构与客观公共因子定理" lean="D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor"}
在完备实内积空间、复矩阵酉代数与概念解释不动点模型中，以下五项结构性质同时成立：

1. **互补上下文概率毕达哥拉斯分裂**（[`complementary_context_probability_pythagoras`](lean:D5/S3/Quantum/Tomography/ComplementaryContextProbabilityPythagoras.complementary_context_probability_pythagoras)）：设 $E$ 为完备实内积空间，$V_{\mathrm{vis}} \subset E$ 为闭子空间，$\rho \in M_d(\mathbb{C})$ 为矩阵，$\Psi \in E$ 为状态向量，$p : L \to d \to \mathbb{R}$ 为上下文概率族。若纯度超额满足 $\operatorname{Re}\operatorname{tr}(\rho^2) - d^{-1} = \|\Psi\|^2$ 且可见投影坐标满足 $\|P_{V_{\mathrm{vis}}}\Psi\|^2 = \sum_{l \in L}\sum_{j \in d}(p(l,j) - d^{-1})^2$，则
   $$
   \operatorname{Re}\operatorname{tr}(\rho^2) - \frac{1}{|d|} = \sum_{l \in L}\sum_{j \in d}\left(p(l,j) - \frac{1}{|d|}\right)^2 + \operatorname{residualMass}(V_{\mathrm{vis}}, \Psi).
   $$
2. **反伴随酉算子的平方反演**（[`square_eq_neg_one_of_skewAdjoint_unitary`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.square_eq_neg_one_of_skewAdjoint_unitary)）：对任意有限维复方阵 $R \in M_n(\mathbb{C})$，若 $R$ 满足反伴随性 $R^{\mathrm{H}} = -R$ 与右酉性 $R R^{\mathrm{H}} = I$，则必有 $R^2 = -I$。
3. **平衡相对复结构的 $90^\circ$ 自折叠平方律**（[`relativeComplexStructure_square`](lean:D5/S3/Quantum/Algebra/Unitary/BalancedUnitaryComplexStructure.relativeComplexStructure_square)）：设 $A, B \in M_n(\mathbb{C})$ 满足交叉正交相消 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = 0$ 及半单位归一化 $A A^{\mathrm{H}} = \frac{1}{2}I$、$B^{\mathrm{H}} B = \frac{1}{2}I$，则相对复结构算子 $J = \operatorname{relativeComplexStructure}(A,B) = 2 A B^{\mathrm{H}}$ 满足 $J^2 = -I$。
4. **上下文参数驱动的不动点分岔（零公理验证）**（[`context_parameters_can_select_distinct_fixed_points`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points)）：存在具有完全相同文本与相同解释规则的两个二值上下文 `baselineContext` 与 `alternateContext`，由于其准入条件、背景与评估目标三元组不同，二者分别选出截然不同的二值固定意义 $( \mathrm{false}, \mathrm{false}, \mathrm{false} ) \neq ( \mathrm{true}, \mathrm{true}, \mathrm{true} )$。
5. **客观断言的不变公共因子判据（零公理验证）**（[`objective_claim_requires_invariant_common_factor`](lean:D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.objective_claim_requires_invariant_common_factor)）：对任意固定意义谓词 $\operatorname{isFixedMeaning} : \mathrm{Context} \to \mathrm{Meaning} \to \mathrm{Prop}$ 与因子映射 $\operatorname{factor} : \mathrm{Meaning} \to \mathrm{Factor}$，只要客观解释断言 $\operatorname{ObjectiveInterpretationClaim}(\operatorname{isFixedMeaning}, \operatorname{factor})$ 成立，就必存在不变量 $c_* \in \mathrm{Factor}$，使得对一切满足 $\operatorname{isFixedMeaning}(C, m)$ 的上下文 $C$ 与意义 $m$，恒有 $\operatorname{factor}(m) = c_*$。
:::

::: proof
第 1 项在完备实内积空间 $E$ 中利用闭子空间 $V_{\mathrm{vis}}$ 的正交投影 $P_{V_{\mathrm{vis}}}$ 与其余投影 $P_{V_{\mathrm{vis}}^{\perp}} = \mathrm{id}_E - P_{V_{\mathrm{vis}}}$ 的正交勾股分解 $\|\Psi\|^2 = \|P_{V_{\mathrm{vis}}}\Psi\|^2 + \|P_{V_{\mathrm{vis}}^{\perp}}\Psi\|^2$：将假设 $\operatorname{Re}\operatorname{tr}(\rho^2) - |d|^{-1} = \|\Psi\|^2$、$\|P_{V_{\mathrm{vis}}}\Psi\|^2 = \sum_{l,j}(p(l,j)-|d|^{-1})^2$ 以及定义 $\operatorname{residualMass}(V_{\mathrm{vis}}, \Psi) = \|P_{V_{\mathrm{vis}}^{\perp}}\Psi\|^2$ 代入即得。

第 2 项在 $R R^{\mathrm{H}} = I$ 中代入反伴随条件 $R^{\mathrm{H}} = -R$，立得 $R(-R) = -R^2 = I$，两边取负即证 $R^2 = -I$。第 3 项令 $J = 2 A B^{\mathrm{H}}$，由 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = 0$ 得 $J^{\mathrm{H}} = 2 B A^{\mathrm{H}} = -2 A B^{\mathrm{H}} = -J$；又由 $A A^{\mathrm{H}} = \frac{1}{2}I$ 与 $B^{\mathrm{H}} B = \frac{1}{2}I$ 算得 $J J^{\mathrm{H}} = 4 A (B^{\mathrm{H}} B) A^{\mathrm{H}} = 2 A A^{\mathrm{H}} = I$，故直接归约为第 2 项的结论 $J^2 = -I$。

第 4 项与第 5 项不依赖任何经典非构造公理（空公理闭包）：第 4 项通过显式核验 `baselineContext` 与 `alternateContext` 的记录字段相等性、不等性及 `IsBinaryFixedMeaning` 谓词，直接构造出分岔见证；第 5 项展开 `ObjectiveInterpretationClaim` 的结构定义，提取其中携带的公共因子见证 `commonFactor` 及其在所有固定意义上的恒等式。
:::

为了把旋量 Fierz 恒等式、相对复结构 $J^2 = -I$ 与毕达哥拉斯纯度分裂放在同一个可手算的有限维舞台上检验，我们看下面这个具体算例。

::: {.example #ex-phil-ch04-spinor-fierz-and-purity-split title="二维平衡矩阵的 90° 相对复结构与量子比特纯度正交分裂算例"}
先在 $2\times 2$ 实／复矩阵代数中检验[@thm-phil-ch04-folding-pythagoras-and-common-factor]的第 2、3 项。取一对缩放酉矩阵

$$
A = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B = \frac{1}{\sqrt{2}}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}.
$$

直接验算可知 $A A^{\mathrm{H}} = \frac{1}{2}I_2$，$B^{\mathrm{H}} B = \frac{1}{2}I_2$，且交叉项 $A B^{\mathrm{H}} + B A^{\mathrm{H}} = \frac{1}{2}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix} + \frac{1}{2}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = 0$。于是相对复结构算子为

$$
J = 2 A B^{\mathrm{H}} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}.
$$

它在二维实平面 $\mathbb{R}^2$ 上正是逆时针旋转 $90^\circ$ 的正交折叠算子：作用一次将基向量 $e_1 = (1,0)^{\mathsf{T}}$ 折向正交轴 $J e_1 = (0,1)^{\mathsf{T}} = e_2$；作用两次给出 $J^2 = -I_2$（对应旋量旋转 $360^\circ$ 时的半角叶翻转 $e_1 \mapsto -e_1$）；作用四次给出 $J^4 = I_2$（对应 $720^\circ$ 双覆叠全周期回归）。

再检验单量子比特（$d = 2$）的毕达哥拉斯纯度分裂。设纯态布洛赫向量在实内积空间 $E = \mathbb{R}^3$ 中表示为 $\Psi = \frac{1}{\sqrt{2}}(\cos\theta, 0, \sin\theta)$（取 $\theta = \pi/3$，即 $60^\circ$ 折叠角），其总纯度超额为 $\operatorname{Re}\operatorname{tr}(\rho^2) - \frac{1}{2} = 1 - \frac{1}{2} = \frac{1}{2} = \|\Psi\|^2$。若局部观察者仅能读出沿第一坐标轴的可见子空间 $V_{\mathrm{vis}} = \operatorname{span}\{(1,0,0)\}$，则：

- **局部自我可见栈帧份额**：$\|P_{V_{\mathrm{vis}}}\Psi\|^2 = \frac{1}{2}\cos^2(\pi/3) = \frac{1}{2} \times \frac{1}{4} = \frac{1}{8}$，恰好等于该测量上下文下正负结果概率 $p_{\pm} = \frac{1}{2} \pm \frac{1}{4}$ 偏离均匀基准 $\frac{1}{2}$ 的平方和 $\left(\frac{1}{4}\right)^2 + \left(-\frac{1}{4}\right)^2 = \frac{1}{8}$；
- **正交客观宇宙余量**：$\operatorname{residualMass}(V_{\mathrm{vis}}, \Psi) = \|P_{V_{\mathrm{vis}}^{\perp}}\Psi\|^2 = \frac{1}{2}\sin^2(\pi/3) = \frac{1}{2} \times \frac{3}{4} = \frac{3}{8} > 0$。

两项相加 $\frac{1}{8} + \frac{3}{8} = \frac{1}{2} = \|\Psi\|^2$。局部观察者既拥有非零的可读出坐标（$\frac{1}{8} > 0$，否定机械取消论），又面对着三倍于自身可见份额的正交客观余量（$\frac{3}{8} > 0$，否定唯我论）。
:::

::: {.remark #rem-phil-ch04-cartan-hestenes-solipsism-literature title="文献定位与形式化证据边界：Cartan 旋量、Hestenes 几何代数与反唯我论的范围"}
本章将旋量拓扑与认识论合流，衔接了三条深厚的学术脉络，同时也严格划定了形式化定理的证据边界：

1. **旋量双覆叠与双线性时空流**：旋量作为旋转群双覆叠表示的几何起源由 Élie Cartan 在 *The Theory of Spinors*（Hermann，1938；Dover 英译本 1966）中系统奠定；用实 Clifford 代数中的双线性夹乘 $\mathbf{J} = \psi \gamma_0 \tilde{\psi}$、$\mathbf{S} = \psi i\gamma_3 \tilde{\psi}$ 及 Fierz 恒等式重构物理时空方向与自旋平面的纲领，详见 David Hestenes，*Space-Time Algebra*（Gordon and Breach，1966；第 2 版 Birkhäuser，2015，[10.1007/978-3-319-18413-5](https://doi.org/10.1007/978-3-319-18413-5)）以及 *Real Spinor Fields*（*Journal of Mathematical Physics* 8(4), 798–808, 1967，[10.1063/1.1705279](https://doi.org/10.1063/1.1705279)）。
2. **形式化定理与模型诠释的诚实边界**：必须向读者坦诚区分哪些结论已由 Lean 内核验证、哪些属于本章的哲学与物理诠释桥梁。[@thm-phil-ch04-double-cover-no-section-and-lift] 在拓扑上严格证明了单位圆周平方覆叠 $z \mapsto z^2$ 不存在连续全局截面、任意连续底路径具有唯一初值提升，且单圈 $360^\circ$ 底回路从 $1$ 提升至 $-1$；将这一圆周双覆叠解释为“三维／四维物理旋量时空的织造机制”，还需要额外引入 $\operatorname{Spin}(1,3) \to \operatorname{SO}^+(1,3)$ 表示同态与时空度规对应。同样，[@thm-phil-ch04-folding-pythagoras-and-common-factor] 严格证明了完备内积空间在给定纯度与坐标识别假设（`hpurity`、`hcoordinates`）下的毕达哥拉斯余量分解、平衡矩阵积 $J = 2AB^{\mathrm{H}}$ 的 $J^2 = -I$ 性质，以及概念不动点的上下文分岔与公共因子存在性；将可见子空间诠释为“局部自我栈帧”、将正交余量与公共因子诠释为“对唯我论的批驳”，是建立在这些代数—拓扑不变量之上的哲学结构论证，而非宣称仅凭这几条抽象定理便在经验心理学意义上直接证明了“他心存在”或“独立于一切心灵的物理底物”。相反，在零背景哲学中，我们之所以不需要退回康德式的不可知物自体，正是因为客观性已经被精确重构为“局部可见投影之外的正交余量 $\sin^2\theta > 0$”与“跨上下文不动点之间的不变公共因子 $c_*$”。
:::

至此，我们已经看清：局部观察者既不是吞没一切的唯我论暴君，也不是外在于宇宙的旁观幽灵，而是自指宇宙经 $90^\circ$ 正交折叠分出的一帧可见投影。但这立即引出了下一个更根本的追问：如果观察者连同其测量仪器、记忆记录与时钟全部都住在同一个没有任何外部输入输出端口的闭合宇宙关系网之内，我们该如何严格定义这样一个“零外部端口观察者”？当宇宙整体没有外部背景钟可以拨动时，观察者所体验到的“时间流逝”究竟是什么？这正是[第五章](ch05-observer-is-universe.md)要正面攻克的中心课题。
