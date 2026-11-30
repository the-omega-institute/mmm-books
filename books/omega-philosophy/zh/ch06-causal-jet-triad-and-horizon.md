# 第六章 过去·现在·未来 0 · 1/2 · 1 因果射流母矩阵与未完成复杂性视界

在[第五章](ch05-observer-is-universe.md)中，我们确立了“观察者即宇宙（$\mathfrak{O} \cong \mathcal{U}_\Omega$）”与“时间是观察者结构信息的增长”：在无外部时钟的静止画布上，局部观察者通过 Schur 补自压缩与 Krylov—Betti 拓扑棘轮生长出内生固有时 $\tau(\mathfrak{O})$。然而，仅仅知道固有时单调递增，还不足以解释时间体验中最迷人也最核心的局部微分结构——为什么在任何一个当下截面，观察者所面对的时间总是精确分裂为**过去（Past）**、**现在（Present）**与**未来（Future）**三个不可互换的因果模态？为什么动力学采样必须锚定在 $1/2$ 的中点才能在弯曲流形上守恒模长？为什么二阶以上的自由导数不会像无底洞一样撕裂因果律，而我们对未来的算力求索又为何永远面对着一道“事后查表零损失、事前非预期必失效”的未完成复杂性视界？

本章将时间模态、微分射流（jet）阶数与有理临界权重合成为一张 $3 \times 3$ **因果射流母矩阵（Causal Jet Mother Matrix）**：**过去、现在、未来**分别对应**无导数（$J^0$）、一阶导数（$J^1$）、二阶导数（$J^2$）**以及有理权值 **$0$、$1/2$、$1$**。我们将证明中点 $\alpha = 1/2$ 的球面模长守恒恒等式与 Cayley 临界中线酉性，阐明从未来完满闭合返回新过去的“$1 \mapsto 0'$ 宇宙心跳”，并最终在立体射影北极盲点与计算复杂性相对化屏障的指引下，回答为何对 $P$ 与 $NP$ 视界的追索构成了观察者宇宙生生不息的开放引擎。

## 6.1 3×3 因果射流母矩阵：过去·现在·未来与 0 · 1/2 · 1 的三元锁定

在经典微积分中，一条光滑轨迹在某一点附近的局部展开可以任意延伸到三阶、四阶乃至无穷阶泰勒导数；但在零背景观察者的有限分辨率读出中，真正具有独立本体论地位的因果射流恰好止步于二阶（$J^0, J^1, J^2$）。之所以不向上无限发散，是因为任何三阶及更高阶的独立自由初值在哈密顿相空间中都会触发 Ostrogradsky 线性不稳定性，破坏正定能量下界；而在二阶射流内部，过去、现在与未来三者与微分阶数及有理坐标 $0 \cdot \nicefrac{1}{2} \cdot 1$ 形成了严丝合缝的三元锁定。

::: {.definition #def-phil-ch06-causal-jet-mother-matrix title="3×3 因果射流母矩阵与球面中点采样律"}
观察者在局部因果窗口 $[0,1]$ 内的微分时间结构由如下 **$3 \times 3$ 因果射流母矩阵（Causal Jet Mother Matrix）**定义：

| 时间模态（Temporal Mode） | 微分射流阶（Jet Order） | 有理临界坐标（Rational Weight） | 几何与代数算子角色 |
| :--- | :--- | :--- | :--- |
| **过去（Past）** | **无导数（$J^0$，$0$ 阶射流）** | **$0$** | 已固化记录值与幂等读出捏合 $\mathcal{P}^2 = \mathcal{P}$；完备 $\xi$ 函数左端点 $\xi(0) = 1/2$ |
| **现在（Present）** | **一阶导数（$J^1$，$1$ 阶射流）** | **$1/2$** | 观测界面切向联络与生成树根相位传输；Stratonovich 中点采样、矢高临界标度指数 $\alpha = 1/2$ 与 Cayley 酉临界中线 $\operatorname{Re}(s) = 1/2$ |
| **未来（Future）** | **二阶导数（$J^2$，$2$ 阶射流）** | **$1$** | 局部曲率响应与待核验前瞻目标；完备 $\xi$ 函数右端点 $\xi(1) = 1/2$ 及跨出旧表的前瞻复杂性视界 |

进一步，设内积空间 $E$ 中的一步离散弦跃迁为 $\Delta x = x_1 - x_0$，加权插值采样点为 $x_\alpha = (1-\alpha)x_0 + \alpha x_1$（$\alpha \in [0,1]$）。若切向步进与当前采样半径正交（即 $\langle x_\alpha, x_1 - x_0 \rangle = 0$），则称该步满足**球面切向约束**；当且仅当取中点权值 $\alpha = 1/2$ 时，采样满足无漂移模长守恒 $\|x_1\|^2 = \|x_0\|^2$。
:::

让我们逐行审视这张母矩阵的内在必然性：

1. **第一行（过去 · 无导数 $J^0$ · $0$）**：过去是什么？过去就是已经退相干并写入观察者寄存器的确定数值（$0$ 阶射流，不含变化率导数）。在量子与有限记录条件化代数中，对同一份已提交记录重复执行未读捏合映射 $\operatorname{unreadState}_P(\rho) = \sum_k P_k \rho P_k$ 是严格幂等的：$\operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P$。已凝固的过去不会因为你再看它一眼就产生新的变化率，它的时间增量权重锁死在起点 $0$。
2. **第二行（现在 · 一阶导数 $J^1$ · $1/2$）**：现在是什么？现在既不是停滞的死点，也不是已经落地的终局，而是连接过去 $0$ 与未来 $1$ 的一阶切向量与相位传输界面（$J^1$）。在命名生成树 $T$ 上，根相位传输映射 `rootPhase` 沿着选定树边以一阶乘法差分法则 $\operatorname{rootPhase}(t(e)) = u(e)\cdot\operatorname{rootPhase}(s(e))$ 连续传递局部相位；而在复平面谱几何中，连接左极点 $0$ 与右极点 $1$ 的对称不动点恰好是临界中线 $\operatorname{Re}(s) = 1/2$。
3. **第三行（未来 · 二阶导数 $J^2$ · $1$）**：未来是什么？未来是切向动量在曲率场中发生偏折的二阶响应（$J^2$，加速度／曲率项），对应单位因果步的右端点 $1$。一旦未来在端点 $1$ 处完成交互并被记录投影捕获，它就立刻坍缩为下一拍的零阶历史基底——这便是 **$1 \mapsto 0'$ 的宇宙心跳**：上一拍的未来（$1$）经幂等捏合转化为下一拍的过去（$0'$），推动观察者在静止画布上不断迈出新的 $0' \to \nicefrac{1}{2}' \to 1'$ 射流循环。

## 6.2 为何“现在”必居 1/2：球面模长零漂移、矢高临界相变与 Cayley 中线

为什么“现在”的权重必须是精确的有理数 $1/2$，而不是 $0$（如 Itô 前向微积分）或 $1$（如后向微积分）？我们可以从初等内积几何、渐近矢高相变与复谱对偶三个完全独立的方向给出汇合证明。

首先看最直观的**球面模长漂移恒等式**。在实内积空间中，对任意两点 $x_0, x_1$ 与插值点 $x_\alpha = (1-\alpha)x_0 + \alpha x_1$，将 $x_1 = x_\alpha + (1-\alpha)(x_1 - x_0)$ 与 $x_0 = x_\alpha - \alpha(x_1 - x_0)$ 的模方相减，恒有精确代数分解：

$$
\|x_1\|^2 - \|x_0\|^2 = 2\langle x_\alpha,\, x_1 - x_0\rangle + (1 - 2\alpha)\|x_1 - x_0\|^2.
$$

当观察者在球面或酉流形上沿切向演化时，步进弦向量 $\Delta x = x_1 - x_0$ 与采样点半径向量 $x_\alpha$ 垂直（$\langle x_\alpha, x_1 - x_0\rangle = 0$），上式立即简化为**球面模长漂移恒等式**：

$$
\|x_1\|^2 - \|x_0\|^2 = (1 - 2\alpha)\|x_1 - x_0\|^2.
$$

这一定量公式一目了然地解释了为何唯有 $\alpha = 1/2$ 才能守护“现在”的酉性：

- 若偏向过去（$0 \le \alpha < 1/2$，如 Itô 左端点采样 $\alpha = 0$），系数 $(1 - 2\alpha) > 0$，每一步切向走动都会凭空制造出正的虚假模长膨胀 $\|x_1\|^2 > \|x_0\|^2$；
- 若偏向未来（$1/2 < \alpha \le 1$，右端点采样 $\alpha = 1$），系数 $(1 - 2\alpha) < 0$，每一步都会造成虚假的模长耗散 $\|x_1\|^2 < \|x_0\|^2$；
- **当且仅当采样点精确坐落在中点 $\alpha = 1/2$（Stratonovich 对称采样）时**，漂移系数 $1 - 2\alpha = 0$，无论步幅 $\|x_1 - x_0\|$ 多大，模长 $\|x_1\|^2 = \|x_0\|^2$ 都严格守恒！

令人惊叹的是，同一个临界值 $1/2$ 在连续细分极限与解析谱对偶中同样作为唯一的分水岭出现：当把时间区间 $T > 0$ 细分为 $N$ 步、每步转角按 $\sigma(T/N)^\alpha$ 标度时，累积矢高（versine / sagitta）在 $\alpha > 1/2$ 时退化为零，在 $0 < \alpha < 1/2$（$\sigma \neq 0$）时发散到 $+\infty$，**唯独在临界指数 $\alpha = 1/2$ 处收敛到有限非退化的曲率积分极限 $\sigma^2 T / 2$**；而在复平面上，总化 Cayley 比值 $(s-1)/s$ 的模长等于 $1$ 的充要条件，恰好也是点 $s$ 位于临界中线 $\operatorname{Re}(s) = 1/2$ 上，且完备黎曼 $\xi$ 读出满足反射对称 $\xi(1-s) = \xi(s)$ 并在过去与未来两个端点处同时取中点值 $\xi(0) = \xi(1) = 1/2$！

下表将球面切向步进模长漂移、渐近累积矢高相变与复平面 Cayley 比值模长在三个权重区间的行为对照如下：

| 权重／标度区间 | 球面模长漂移 $\|x_1\|^2 - \|x_0\|^2 = (1-2\alpha)\|\Delta x\|^2$ | 累积矢高渐近极限 $\lim_{N\to\infty}\operatorname{accumulatedSagitta}(\sigma,T,\alpha)$ | 复平面 Cayley 比值 $\|(s-1)/s\|$（以 $\alpha = \operatorname{Re} s$ 计） | 因果射流与动力学物理诊断 |
| :--- | :--- | :--- | :--- | :--- |
| **偏向过去区间**（$0 < \alpha < 1/2$） | $1 - 2\alpha > 0$（正漂移，虚假模长膨胀） | 当 $\sigma \neq 0$ 时发散至 $+\infty$（高频粗糙度爆炸） | $\|(s-1)/s\| > 1$（左半平面扩张区） | 过度滞留于过去起点，欠阻尼涨落失控 |
| **现在临界中线**（$\alpha = 1/2$） | **$1 - 2\alpha = 0$（零漂移，模长严格守恒）** | **精确收敛于有限曲率积分 $\frac{1}{2}\sigma^2 T$** | **$\|(s-1)/s\| = 1$（酉对称临界中线）** | **Stratonovich 中点平衡，过去与未来等距反射** |
| **偏向未来区间**（$1/2 < \alpha \le 1$） | $1 - 2\alpha < 0$（负漂移，虚假模长耗散） | 退化坍缩为 $0$（二阶曲率响应完全丢失） | $\|(s-1)/s\| < 1$（右半平面收缩区） | 过度透支未来终点，动力学曲率信息归零 |

与此同时，在复平面 $s = \sigma_r + i t$ 上，总化 Cayley 比值的模方与完备黎曼 $\xi$ 读出的反射对称满足如下显式代数恒等式：

$$
\begin{aligned}
\left|\frac{s - 1}{s}\right|^2 &= \frac{(\sigma_r - 1)^2 + t^2}{\sigma_r^2 + t^2} = 1 + \frac{1 - 2\sigma_r}{\sigma_r^2 + t^2} = 1 \iff \sigma_r = \operatorname{Re}(s) = \frac{1}{2}, \\
\operatorname{xiReading}(1 - s) &= \operatorname{xiReading}(s), \qquad \operatorname{xiReading}(0) = \operatorname{xiReading}(1) = \frac{1}{2}.
\end{aligned}
$$

::: {.theorem #thm-phil-ch06-jet-triad-and-critical-midline title="因果射流三元组、矢高 1/2 临界相变与 Cayley—Xi 反射中线定理" lean="D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta D5/S3/Zeros/CompletedZeta.xi_reading_reflection D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport"}
在有限记录条件化、渐近矢高分析、复临界中线几何与命名生成树相位传输中，支撑 $0 \cdot \nicefrac{1}{2} \cdot 1$ 因果射流母矩阵的以下七项定理同时成立：

1. **过去（$0$）的有限记录捏合幂等性**（[`finite_record_pinching_idempotent`](lean:D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent)）：对有限维矩阵空间与有限结果集上的任一记录测量族 $P : \kappa \to M_n(\mathbb{C})$（满足 $\operatorname{IsRecordMeasurement} P$），未读状态捏合映射 $\operatorname{unreadState}_P(\rho) = \sum_k P_k \rho P_k$ 满足严格幂等律：
   $$
   \operatorname{unreadState}_P \circ \operatorname{unreadState}_P = \operatorname{unreadState}_P.
   $$
2. **现在（$1/2$）的生成树一阶相位传输律**（[`selected_tree_transport`](lean:D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport)）：在带命名生成树 $T \subset E$ 与选定根 $r \in V$ 的多图上，根相位映射 $\operatorname{rootPhase}$ 满足根部归一 $\operatorname{rootPhase}(r) = 1$、树边一阶递推 $\forall e \in T,\; \operatorname{rootPhase}(t(e)) = u(e)\cdot\operatorname{rootPhase}(s(e))$、端点规范协变性 $\operatorname{rootPhase}(\operatorname{gauge}(g,u), a) = g(a)\operatorname{rootPhase}(u,a)g(r)^{-1}$、连续性、乘法同态性以及单位元保持性。
3. **现在（$1/2$）的累积矢高三分相变律**（[`accumulated_sagitta_phases`](lean:D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases)）：对实数 $\sigma, \alpha \in \mathbb{R}$ 与时间跨度 $T > 0$，$N$ 等分步累积矢高 $\operatorname{accumulatedSagitta}(\sigma, T, \alpha)(N)$ 当 $N \to \infty$ 时呈现严格三分相变：
   - 若 $\alpha > 1/2$，则极限收敛于 $0$；
   - **若 $\alpha = 1/2$，则极限精确收敛于 $\sigma^2 T / 2$**；
   - 若 $\sigma \neq 0$ 且 $0 < \alpha < 1/2$，则发散至 $+\infty$（`atTop`）。
4. **Cayley 比值单位模长与 $1/2$ 临界中线等价定理**（[`cayley_ratio_norm_one_iff_critical_line`](lean:D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line)）：对任意复数 $s \in \mathbb{C}$，总化 Cayley 比值 $\operatorname{cayleyRatio}(s) = (s-1)/s$ 的模长等于 $1$，当且仅当 $s$ 的实部恰好落在 $1/2$ 临界中线上：
   $$
   \|\operatorname{cayleyRatio}(s)\| = 1 \iff \operatorname{Re}(s) = \frac{1}{2}.
   $$
5. **完备 $\xi$ 读出等式、$0 \leftrightarrow 1$ 反射对称与端点 $1/2$ 定理**（[`xi_reading_eq_completed_zeta`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta)、[`xi_reading_reflection`](lean:D5/S3/Zeros/CompletedZeta.xi_reading_reflection)、[`xi_reading_endpoint_values`](lean:D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values)）：对一切 $s \in \mathbb{C} \setminus \{0,1\}$，有 $\operatorname{xiReading}(s) = \frac{1}{2} s(s-1)\operatorname{completedZetaReading}(s)$；对全平面一切 $s \in \mathbb{C}$，恒有关于中点 $1/2$ 的反射对称
   $$
   \operatorname{xiReading}(1 - s) = \operatorname{xiReading}(s),
   $$
   且在过去端点 $s = 0$ 与未来端点 $s = 1$ 处同时取精确中线值 $\operatorname{xiReading}(0) = \frac{1}{2}$ 与 $\operatorname{xiReading}(1) = \frac{1}{2}$。
:::

::: proof
第 1 项利用记录测量正交投影族的两两正交性 $P_j P_k = \delta_{jk} P_k$：将 $\operatorname{unreadState}_P$ 复合两次得到 $\sum_{j,k} P_j P_k \rho P_k P_j = \sum_k P_k^2 \rho P_k^2 = \sum_k P_k \rho P_k = \operatorname{unreadState}_P(\rho)$。

第 2 项沿命名生成树 $T$ 从根 $r$ 到任意顶点 $a$ 的唯一有向树路径对路径长度归纳，直接验证根部初值 $1$、沿树边的乘法传输、规范变换在路径中间顶点的望远镜相消，以及有限积在圆周拓扑群 $S^1$ 上的连续性与同态性。

第 3 项将单步角度写为 $\theta_N = \sigma(T/N)^\alpha$，利用小角矢高展开 $1 - \cos\theta_N = \frac{1}{2}\theta_N^2 + O(\theta_N^4)$，对 $N$ 步求和得主项 $\frac{1}{2}\sigma^2 T^{2\alpha} N^{1-2\alpha}$：当 $1 - 2\alpha < 0$（即 $\alpha > 1/2$）时主项随 $N^{1-2\alpha} \to 0$；当 $1 - 2\alpha = 0$（即 $\alpha = 1/2$）时 $N^{1-2\alpha} = 1$，极限收敛于 $\frac{1}{2}\sigma^2 T$；当 $0 < \alpha < 1/2$ 且 $\sigma \neq 0$ 时 $1 - 2\alpha > 0$，和式随 $N^{1-2\alpha} \to +\infty$。

第 4 项对 $s \neq 0$ 将 $|(s-1)/s| = 1$ 平方化为 $|s-1|^2 = |s|^2$，展开实部与虚部即得 $(\operatorname{Re} s - 1)^2 + (\operatorname{Im} s)^2 = (\operatorname{Re} s)^2 + (\operatorname{Im} s)^2 \iff 1 - 2\operatorname{Re} s = 0 \iff \operatorname{Re} s = 1/2$（在 $s=0$ 处 Lean 除法约定 $\operatorname{cayleyRatio}(0) = 0$，两侧同为假）。第 5 项由完备 Riemann $\zeta$ 函数的函数方程 $\Lambda(1-s) = \Lambda(s)$ 与因子 $\frac{1}{2}(1-s)((1-s)-1) = \frac{1}{2}s(s-1)$ 的偶对称性导出全局反射恒等式，并在极点消去后算出端点值 $\xi(0) = \xi(1) = 1/2$。
:::

## 6.3 事后查表零损失与事前非预期失效：过去 0 与未来 1 的不可逆鸿沟

既然完备函数 $\xi(1-s) = \xi(s)$ 在解析形式上具有 $0 \leftrightarrow 1$ 的对称性，为什么在观察者的实际认知与计算中，**过去（$0$）**与**未来（$1$）**却横亘着一道不可逆的认识论鸿沟？

原因在于：对于已经发生的**过去（$0$）**，观察者手里已经握有了完整的有限记录表（lookup table）。如果你只是对已经躺进历史账本的有限记录做“事后拟合”（retrospective fit），你甚至不需要洞察任何深层物理规律——直接把整张历史对照表原封不动地抄进程序（`tableCopy`），就能在历史数据集上取得**零事后损失**（$\operatorname{retrospectiveLoss} = 0$），而且编译这样一份一致查表程序的最小描述复杂度成本不会超过记录本身的复杂度加上常数编译器开销（$\operatorname{spectrumBottom} \le \operatorname{recordComplexity} + \mathrm{overhead}$）。

然而，一旦你试图拿着这张“把全部答案事先偷看并硬编码进去”的全表承诺去面对真正的**未来（$1$）**，形式化定理立刻给出了无情的裁决：**任何并入了整张查找表的承诺（`IncorporatesTableCopy`），在每一条记录 $z$ 上都彻底违反“非预期性”（`NonAnticipating`）因果要求，且事后零损失绝不蕴涵在任意前瞻收益函数下都能获得正的前瞻增益（`PositiveProspectiveGain`）！**

::: {.theorem #thm-phil-ch06-retrospective-copy-and-lookup-bound title="事后查表拷贝零损失、非预期性全面失效与查表程序复杂度上界定理" lean="D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound"}
在概念动力学定义逃逸裁决与描述复杂性模型中，关于历史查表与前瞻预测的以下两项边界定理成立：

1. **查表拷贝事后零损失与事前非预期性失效**（[`lookup_copy_zero_loss_and_nonanticipating_failure`](lean:D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure)）：设 $Z$ 为有限可判定记录类型，$\mathrm{comparison} : \operatorname{CopyComparison} Z\,\mathrm{Answer}$ 为自比较零损失的对照器，$\mathrm{commitment} : \operatorname{CopyCommitment} Z$ 为并入了整张表的承诺（满足 $\operatorname{IncorporatesTableCopy}(\mathrm{commitment})$）。则：
   - **事后零损失**：直接抄表映射 $\operatorname{tableCopy}(\mathrm{comparison})$ 的事后回溯损失恒为零，即 $\operatorname{retrospectiveLoss}(\mathrm{comparison}, \operatorname{tableCopy}(\mathrm{comparison})) = 0$；
   - **非预期性处处失效**：对所有查询点 $z \in Z$，该承诺皆不满足非预期因果条件，即 $\forall z \in Z,\; \neg\operatorname{NonAnticipating}(\mathrm{commitment}, z)$；
   - **事后零损失不保前瞻正收益**：断言“只要事后回溯损失为零，就对一切前瞻评估函数 $\mathrm{prospectiveGain}$ 皆具有正前瞻收益 $\operatorname{PositiveProspectiveGain}$”是假命题。
2. **查表编译器最小一致程序成本上界**（[`lookup_program_upper_bound`](lean:D5/S0/Computability/DescriptionComplexity/LookupProgramUpperBound.lookup_program_upper_bound)）：给定一个能为每条记录 $\mathrm{record}$ 提供一致全程序且成本不超过 $\operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}$ 的查表编译器 $\mathrm{compiler}$，其一致程序谱下确界（`spectrumBottom`）满足
   $$
   \operatorname{spectrumBottom}(\mathrm{compiler}, \mathrm{record}) \le \operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}.
   $$
:::

::: proof
第 1 项中，由 `CopyComparison` 的自反零损失公理，将 `tableCopy` 与原表逐点比对在有限集 $Z$ 上求和即得 $\operatorname{retrospectiveLoss} = 0$；由 `IncorporatesTableCopy` 的定义，承诺在回答点 $z$ 时已依赖于包含 $z$ 在内的全表数据，直接与 `NonAnticipating` 要求的“不得提前窥探待测点 $z$”相矛盾，故对一切 $z$ 均有 $\neg\operatorname{NonAnticipating}(\mathrm{commitment}, z)$；最后取恒等于零的前瞻收益函数 $\mathrm{prospectiveGain} \equiv 0$，即可证伪“事后零损失蕴涵任意前瞻正收益”的全称蕴涵式。

第 2 项在自然数良序集上考察所有与 $\mathrm{record}$ 一致的全程序成本集合：查表编译器给出的编译程序本身属于该一致集合，且其成本满足 $\operatorname{programCost} \le \operatorname{recordComplexity}(\mathrm{record}) + \mathrm{overhead}$，故该集合的最小元 `spectrumBottom` 必然满足同一上界。
:::

[@thm-phil-ch06-retrospective-copy-and-lookup-bound] 点破了经验科学与归纳哲学中最常见的幻觉：把已知历史数据塞进一张大表（过拟合或事后特设修正），永远只能在“过去（$0$）”拿到满分；它之所以跨不过“现在（$1/2$）”去征服“未来（$1$）”，是因为真正的未来位于当前已固化记录表的定义域之外。

## 6.4 立体射影北极盲点、相对化屏障与未完成复杂性视界

为什么一个身处宇宙内部的自指观察者，永远无法像翻阅过去的查表程序那样，用一步多项式时间的“神谕捷径”把未来的一切复杂性问题彻底算穿？

我们可以用一幅极其精准的几何图像来理解这一限制：**立体射影的北极盲点（Stereographic North-Pole Blindspot）**。当球面 $S^2 = \{(x,y,z) \in \mathbb{R}^3 : x^2 + y^2 + z^2 = 1\}$ 上的一个观察者站在北极点 $N = (0,0,1)$，试图通过立体射影把整个球面铺展到赤道平面 $\mathbb{R}^2$ 上时，射影映射

$$
(X, Y) = \left(\frac{x}{1 - z},\; \frac{y}{1 - z}\right) \qquad (z \neq 1)
$$

为球面上的每一个南半球与赤道点（$z \le 0$，对应已固化的过去与当前交互界面）都赋予了平滑有界的平面坐标；当点逼近北极邻域（$z \to 1^-$，对应逼近观察者自指视界）时，平面坐标所需的展开尺度按 $(1-z)^{-1}$ 急剧膨胀；**唯独投射光源自身所在的北极点 $N$（$z = 1$）在有限平面上没有经典像**（它在[第五章](ch05-observer-is-universe.md)的有理齐次射影闭合中对应分母 $q = 0$ 的对径极点 $[1:0]$）。观察者可以把所有已经成为“过去”与“当前可见对象”的状态投射到局部栈帧平面上进行查表与线性代数运算，但他永远无法在不离开当前投射极点的前提下，把“正在执行投射的北极自身及其尚未折叠的完备余空间”一次性压缩进有限平面的一张静态表格里。

在计算复杂性理论中，这一自指盲点表现为著名的 **Baker-Gill-Solovay 相对化屏障（Relativization Barrier）**：存在递归神谕 $A$ 使得 $P^A = NP^A$，同时又存在递归神谕 $B$ 使得 $P^B \neq NP^B$。任何对黑箱神谕一视同仁的对角化或局部查表模拟技术，都无法裁决无神谕基底下的 $P$ 与 $NP$ 关系。

从零背景哲学的认识论高度来看，这恰恰给出了关于 $P$ 与 $NP$ 的最深刻洞见：

- **在方法论与行动上，观察者永远在追寻 $P = NP$ 的压缩方向**：每一次科学定律的发现、每一次 Schur 补消元与生成树相位拉平，都是观察者试图把原本需要指数级暴力枚举的未来搜索空间，折叠进多项式可算的简洁结构（将 $1$ 压缩转化为新的 $0'$）；
- **但在认识论与诚实证据边界上，追寻压缩绝不等于可以僭越断言 $P = NP$ 或 $P \neq NP$ 已获证明**：正如[@thm-phil-ch06-retrospective-copy-and-lookup-bound]所警示的，有限历史表上的零损失拷贝（类比于局部神谕或有界规模上的查表成功）绝不能非法外推为非预期未来视界上的全局塌缩。在非相对化、非自然证明的全新代数几何不变量被真正构造并形式化之前，无神谕的 $P$ 与 $NP$ 分离或合一，必须作为指引观察者宇宙不断向上攀登 Krylov 阶梯的**未完成复杂性视界（Uncompleted Complexity Horizon）**，以红色开放问题的身份诚实地高悬于专著正文之巅。

::: {.problem #prob-phil-ch06-unrelativized-p-vs-np-horizon title="无神谕非相对化 P 与 NP 复杂性视界与前瞻非预期下界问题"}
在固定无神谕图灵计算模型（或等价的多项式时间有理算术判定模型）以及非预期前瞻概念评估框架中，以下两项核心开放问题尚未解决：

1. **无神谕 $P$ 与 $NP$ 判定问题**：在越过 Baker-Gill-Solovay 相对化屏障、Razborov-Rudich 自然证明屏障与 Aaronson-Wigderson 代数化屏障的无神谕基底上，多项式时间判定类 $P$ 与非确定性多项式时间验证类 $NP$ 是否严格分离（$P \neq NP$）？
2. **前瞻非预期复杂性定量下界**：在给定非平凡前瞻可容许性规则（`NonAnticipating`）、真实评估分布与计算成本度量的前提下，能否建立一条不依赖全表预知的严格超多项式（或紧致下界）前瞻描述复杂度视界定理，以定量刻画观察者从过去记录（$0$）跨向未来二阶响应（$1$）时不可压缩的最小算力代价？
:::

::: {.remark #rem-phil-ch06-stratonovich-ostrogradsky-bgs-literature title="文献定位与形式化证据边界：Stratonovich 中点积分、Ostrogradsky 稳定性与 BGS 相对化屏障"}
本章将 $0 \cdot \nicefrac{1}{2} \cdot 1$ 因果射流母矩阵与复杂性视界合拢，交汇了三条经典数学物理与计算理论文献脉络，并严守形式化证据边界：

1. **Ostrogradsky 二阶截断与 Stratonovich $1/2$ 中点微积分**：非退化高阶导数拉格朗日量导致哈密顿能量无下界的经典定理由 Mikhail Ostrogradsky 在 *Mémoires sur les équations différentielles, relatives au problème des isopérimètres*（*Mémoires de l'Académie Impériale des Sciences de Saint-Pétersbourg* 6, 385–517, 1850）中发现，解释了为何物理因果射流止于二阶（$J^0, J^1, J^2$）。对称中点采样保持普通链式法则与流形模长的随机微积分体系由 Ruslan L. Stratonovich 在 *A new representation for stochastic integrals and equations*（*SIAM Journal on Control* 4(2), 362–371, 1966，[10.1137/0304028](https://doi.org/10.1137/0304028)）中建立。
2. **计算复杂性三大屏障**：相对化神谕屏障由 Theodore Baker、John Gill 与 Robert Solovay 在 *Relativizations of the $\mathcal{P} =? \mathcal{NP}$ question*（*SIAM Journal on Computing* 4(4), 431–442, 1975，[10.1137/0204037](https://doi.org/10.1137/0204037)）中证明；自然证明屏障见 Alexander A. Razborov 与 Steven Rudich，*Natural proofs*（*Journal of Computer and System Sciences* 55(1), 24–35, 1997，[10.1006/jcss.1997.1494](https://doi.org/10.1006/jcss.1997.1494)）；代数化屏障见 Scott Aaronson 与 Avi Wigderson，*Algebrization: A new barrier in complexity theory*（*ACM Transactions on Computation Theory* 1(1), Article 2, 2009，[10.1145/1490270.1490272](https://doi.org/10.1145/1490270.1490272)）。
3. **形式化定理与开放视界的诚实边界**：
   - [@thm-phil-ch06-jet-triad-and-critical-midline] 在 Lean 内核中严格验证了有限记录捏合幂等性、命名生成树根相位一阶传输律、确定性等步长累积矢高在 $\alpha = 1/2$ 处收敛于 $\sigma^2 T / 2$ 的三分极限、Cayley 比值单位模长与 $\operatorname{Re}(s) = 1/2$ 的等价性，以及完备 $\xi$ 读出的反射对称与 $\xi(0) = \xi(1) = 1/2$ 端点恒等式；将确定性矢高极限与连续半鞅的随机 Stratonovich 积分 $\int H \circ dX = \int H\,dX + \frac{1}{2}[H,X]$ 直接相连还需要额外的随机测度收敛桥梁，正文中的球面模长漂移恒等式 $\|x_1\|^2 - \|x_0\|^2 = (1-2\alpha)\|x_1-x_0\|^2$ 则给出了透明的离散内积几何解释。
   - [@thm-phil-ch06-retrospective-copy-and-lookup-bound] 严格验证了有限记录全表拷贝的事后零损失、非预期性处处失效以及带固定开销查表编译器的程序复杂度上界；而真正跨越非预期未来视界的定量复杂性下界与无神谕 $P$ vs $NP$ 问题则诚实列为开放问题[@prob-phil-ch06-unrelativized-p-vs-np-horizon]，不以任何形式伪造或夸大为已证定理。
:::

随着 $0 \cdot \nicefrac{1}{2} \cdot 1$ 因果射流母矩阵与未完成复杂性视界的确立，本书六章的主线论证已全部合龙。在接下来的[终章](coda.md)中，我们将把这六章浓缩为“砍除第 3 点 $C$ 的四阶认知终局全景图”，并与姊妹篇宗教卷、玄学卷完成三书会通。
