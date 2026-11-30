# 第五章 观察者即宇宙：零外部端口五元组、结构信息固有时与静止画布

在[第四章](ch04-spinor-spacetime-and-self-folding.md)中，我们证明了自指态通过 $90^\circ$ 正交自折叠，将总纯度超额分裂为局部自我可见栈帧（$\cos^2\theta$）与正交客观宇宙余量（$\sin^2\theta$）。然而，经典科学哲学与控制论在谈论“观察者”时，几乎总是默认一种带外部输入输出端口的黑箱图景：观察者坐在一端，外部世界坐在另一端，一条外在于两者的物理信道把“环境输入”喂给观察者，而一台悬挂在宇宙天幕之外的绝对背景钟（$t \in \mathbb{R}$）则均匀地为这场交互打着节拍。

一旦我们彻底贯彻[第一章](ch01-origin-free-comparison.md)“砍掉第 3 点 $C$”的零背景铁律，这幅习以为常的黑箱图景就露出了致命的逻辑破绽：如果所谓的“观察者”指的是包含其自身感官、记忆寄存器、门控装置、标尺、时钟乃至其所关联环境的完整闭合结构，那么在这张完整关系网之外，根本不存在第二个还能往里输送信号的“外部环境”，也不存在一台站在网外摇柄计时的“上帝之钟”。正如本体系的核心本体论命题所揭示的那样——宇宙只取一个整体本体态，观察者、其思考计算、门控制、环境、限制和纠缠都在同一结构内；把宇宙看成一张完整的关系网，观察者、尺子、钟、程序以及他所见的对象都在网里，读出某个部分不需要在网外再放一个观察者。

本章由此提出并论证全书第二卷的中心命题：**观察者即宇宙（$\mathfrak{O} \cong \mathcal{U}_\Omega$），而时间不是背景坐标轴的流逝，而是观察者结构信息的增长。** 我们将依次建立零外部端口的自包含观察者五元组、有理精度契约与齐次射影闭合、基于 Schur 补消元与 Krylov—Betti 拓扑增量的结构信息固有时，以及无时间背景的“静止画布”（Static Canvas）与有理 Cayley 引力时间膨胀律。

## 5.1 零外部端口自包含观察者五元组与有理射影闭合

如果严禁向系统外部借用任何悬空指针、自由输入通道或连续统无理数黑箱，一个能够自我维持、自我比较并产生内部经验记录的观察者，至少需要哪些内生构件？我们将其严格收束为一个不带任何外部端口（port-free）的五元组 $\mathfrak{O}$。

::: {.definition #def-phil-ch05-port-free-observer-pentad title="零外部端口自包含观察者五元组与结构信息固有时"}
一个**零外部端口自包含观察者（Port-Free Self-Contained Observer）**定义为五元组

$$
\mathfrak{O} = \bigl(\mathcal{S},\; [-,-,-],\; \kappa,\; \mathcal{K}_0,\; \Phi_\varepsilon\bigr),
$$

其五项内生构件及内部固有时公理满足：

1. **内部承载态空间 $\mathcal{S}$**：由两子比较关系构成的闭合状态空间（在线性代数实现中为完备内积空间 $V$ 或有限维复／有理矩阵块空间），不声明任何指向 $\mathcal{S}$ 之外的输入端口 $I_{\mathrm{ext}}$ 或输出端口 $O_{\mathrm{ext}}$。
2. **三元半堆自合成运算 $[-,-,-] : \mathcal{S} \times \mathcal{S} \times \mathcal{S} \to \mathcal{S}$**：继承[第一章](ch01-origin-free-comparison.md)的无原点三元平衡比较，使得任意局部比较都在 $\mathcal{S}$ 内部双侧结合闭合，无需外部基点 $C$。
3. **齐次射影曲率—展度对偶配对 $\kappa$**：对非零整数对 $(p,q) \in \mathbb{Z}^2 \setminus \{(0,0)\}$，以有理比值定义归一化曲率权重 $\kappa(p,q) = q^2/(p^2+q^2)$ 与互补展度 $\operatorname{spread}(p,q) = p^2/(p^2+q^2)$，满足恒等闭合 $\kappa(p,q) + \operatorname{spread}(p,q) = 1$ 及对径极点 $[1:0]$（即 $q=0, p \neq 0$）的无无穷大闭合。
4. **可观测初始记忆核 $\mathcal{K}_0 \subset \mathcal{S}$**：观察者当前已锚定的闭可见子空间（连同其正交余空间 $\mathcal{K}_0^{\perp}$），在动力学演化算子 $T$ 与读出映射 $C$ 下生成可观测 Krylov 记忆塔 $\mathcal{K}_m(T,C) = \operatorname{span}\{ (T^*)^k C^* y : 0 \le k \le m \}$。
5. **有理精度自压缩折叠算子 $\Phi_\varepsilon$**：在有理精度契约 $\varepsilon_{\mathrm{self}} = 1/M \in \mathbb{Q}_{>0}$（$M \in \mathbb{Z}_{>0}$ 为有限分辨率分母）下，将环境余量块 $C_{\mathrm{env}}$ 通过 Schur 补 $S = A - B C_{\mathrm{env}}^{-1} B^{\mathrm{H}}$ 折叠回观察者主块 $A$ 的内部更新规则。
6. **结构信息固有时 $\tau(\mathfrak{O})$**：观察者经历一系列内部自压缩与相干环路扩张所累积的固有时步长定义为
   $$
   \tau(\mathfrak{O}) = \sum_{s} \Delta\tau_s = \sum_{s} \bigl(\Delta\mathcal{I}_{\mathrm{Schur}}(s) + \alpha_{\mathrm{topo}}\,\Delta b_1(s)\bigr) \in \mathbb{Q}_{\ge 0},
   $$
   其中 $\Delta\mathcal{I}_{\mathrm{Schur}}(s) \ge 0$ 为第 $s$ 步可观测 Krylov 维数严格增长所锁定的有理 Schur 约化信息增量，$\Delta b_1(s) = \Delta(m - n + c_0) \ge 0$ 为内部有向多图相干回路的一阶 Betti 数（独立环路秩）增量，$\alpha_{\mathrm{topo}} \in \mathbb{Q}_{>0}$ 为拓扑相位耦合常数。
:::

为什么[@def-phil-ch05-port-free-observer-pentad]的第 3 项与第 5 项要坚持有理精度契约 $\varepsilon_{\mathrm{self}} = 1/M$ 与齐次射影坐标 $[p:q]$？因为在传统连续统物理中，一旦遇到分母 $q \to 0$ 的奇点，计算就会抛出未定义的“无穷大 $\infty$”，迫使理论向外部假想一个无穷远边界。而在齐次整数对 $(p,q)$ 的有理圆周闭合中，当 $q = 0$ 且 $p \neq 0$ 时（射影点 $[1:0]$），曲率分量精确取 $\kappa(p,0) = 0$，展度分量精确取 $\operatorname{spread}(p,0) = 1$，对应的有理 Cayley 圆周坐标 $((q^2-p^2)/(p^2+q^2),\, 2pq/(p^2+q^2))$ 精确闭合于对径点 $(-1, 0)$。无穷大奇点被彻底消解为有限圆周上的常规对径极点，观察者的每一次有限分辨率读出 $\varepsilon_{\mathrm{self}} = 1/M$ 都在纯有理等价类中严丝合缝地闭合。

下表总结了零外部端口观察者五元组 $\mathfrak{O}$ 的五大内生构件及其对传统“外源黑箱”假设的替代关系：

| 五元组构件 | 传统带端口观察者模型的外部依赖 | 零背景自包含五元组 $\mathfrak{O}$ 的内生实现 | 对应形式化定理或公理支撑 |
| :--- | :--- | :--- | :--- |
| **承载态空间 $\mathcal{S}$** | 依赖外部环境信道 $I_{\mathrm{ext}} \to \mathcal{S} \to O_{\mathrm{ext}}$ | 完备内积空间闭子模 $M$ 与正交补 $M^{\perp}$ 的画布内直和分解 $P_M + P_{M^{\perp}} = \mathrm{id}$ | `orthogonal_complement_projection_identities` |
| **三元合成 $[-,-,-]$** | 依赖外部绝对坐标原点 $C$ 校准态矢量 | 无原点三元平衡比较 $[x,y,z] = x \cdot_o y^{-1} \cdot_o z$，任意内部点皆可作局部基准 | `tri_eq_mul_inv_mul`（[第一章](ch01-origin-free-comparison.md)） |
| **射影曲率—展度 $\kappa$** | 遇极点 $q \to 0$ 发散至外部 $\infty$ 奇点 | 齐次整数对 $(p,q)$ 有理圆周闭合：$\kappa + \operatorname{spread} \equiv 1$，极点 $[1:0]$ 闭合于 $(-1,0)$ | `kappa_add_spread_eq_one`、`cayley_antipodal_closure` |
| **初始记忆核 $\mathcal{K}_0$** | 预设外部给定的无限精度初始表 | 沿内部演化 $T$ 与读出 $C$ 逐步扩张的可观测 Krylov 子空间塔 $\mathcal{K}_m(T,C)$ | `observable_krylov_strict_growth_bound` |
| **自压缩折叠 $\Phi_\varepsilon$** | 依赖外部自由能水库抹除多余自由度 | 有理精度 $\varepsilon_{\mathrm{self}} = 1/M$ 下将余量块 $C_{\mathrm{env}}$ 通过 Schur 补 $A - BC^{-1}B^{\mathrm{H}}$ 变分折叠回主块 | `schur_quadratic_is_least` |

## 5.2 时间是观察者结构信息的增长：Schur 最小能与 Krylov—Betti 锁轮

现在我们来回答哲学史上最深邃的问题之一：**什么是时间？**

自亚里士多德与牛顿以来，人们习惯于把时间当成一条在宇宙背景中匀速流淌的独立河流：哪怕宇宙中没有任何结构变化，背景钟的指针似乎也在“滴答”向前。但在零外部端口的五元组 $\mathfrak{O}$ 中，网外既没有河流也没有钟表。如果观察者在某一步迭代中仅仅把已经记住的旧命题原封不动地重复背诵了一遍（同义反复，tautology），它的内部结构到底有没有经历“时间”？

零背景哲学的回答斩钉截铁：**同义反复不产生时间（$\Delta\tau = 0$）；时间就是观察者结构信息的实质增长。** 具体而言，观察者内部的时间节拍由两套相互咬合的代数—拓扑棘轮共同驱动：

第一套棘轮是**Schur 补变分约化与可观测 Krylov 记忆塔的严格扩张**。当观察者主系统（对应厄米块 $A$）与尚未消化的内部余量自由度（对应正定块 $C$）通过耦合块 $B$ 发生纠缠时，分块二次型可以经过精确的配方法分解为：

$$
\begin{aligned}
\begin{pmatrix} x^{\mathrm{H}} & y^{\mathrm{H}} \end{pmatrix} \begin{pmatrix} A & B \\ B^{\mathrm{H}} & C \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}
&= x^{\mathrm{H}}\bigl(A - B C^{-1} B^{\mathrm{H}}\bigr)x + \bigl(y + C^{-1} B^{\mathrm{H}} x\bigr)^{\mathrm{H}} C \bigl(y + C^{-1} B^{\mathrm{H}} x\bigr) \\
&\ge x^{\mathrm{H}} S x \qquad \bigl(S := A - B C^{-1} B^{\mathrm{H}}\bigr).
\end{aligned}
$$

在固定可见态 $x$、遍历余量响应 $y$ 时，上述二次型达到的严格最小值恰由 Schur 补算子 $S = A - B C^{-1} B^{\mathrm{H}}$ 在最优内部响应 $y_* = -C^{-1}B^{\mathrm{H}}x$ 处给出，其最小能量值为 $x^{\mathrm{H}} S x$。每当观察者通过读出映射 $C$ 与内部演化 $T$ 将一层新的余量自由度纳入可观测 Krylov 子空间塔 $\mathcal{K}_m(T,C)$，使得 $\mathcal{K}_m(T,C) \subsetneq \mathcal{K}_{m+1}(T,C)$ 发生严格扩张时，Schur 约化就锁定了一份正的有理结构信息增量 $\Delta\mathcal{I}_{\mathrm{Schur}} > 0$。反之，一旦在某一阶 $m$ 处出现 $\mathcal{K}_m(T,C) = \mathcal{K}_{m+1}(T,C)$，Krylov 塔便陷入永久稳定：对一切后续步数 $r \ge 0$ 恒有 $\mathcal{K}_{m+r}(T,C) = \mathcal{K}_m(T,C)$。这一定理在数学上严格兑现了“同义反复零时间”哲学原则：没有新维度的切入，单纯的内部空转不会推动固有时钟哪怕半格。

第二套棘轮是**锚定相位分类中的独立环路秩（一阶 Betti 数 $b_1$）**。观察者不仅通过线性子空间积累维数，还在内部概念与门控节点之间编织相位传输网络。对于一个具有 $n = |V|$ 个顶点、$m = |E|$ 条有向边、一棵选定生成树 $T$ 以及锚定参考集 $R \subset V$（含锚点 $r \in R$，$k = |R|$）的有限连通多图，沿生成树边的所有相位都可以通过规范变换被唯一拉平；真正承载不可约全息记忆（holonomy）的，是生成树之外的 $c = m + 1 - n$ 条余树基本环路（即图的一阶 Betti 数 $b_1 = c = m - n + 1$）以及 $a = k - 1$ 个非根锚定参考点。锚定规范商群 $(E \to S^1)/N$ 在拓扑与群结构上同构于 $(c + a)$ 维环面 $(S^1)^{m + k - n}$。每当观察者在内部关系网中闭合出一条新的独立相干回路（$\Delta b_1 > 0$），其不可约相位环面就增加一维，固有时随之跳动一个拓扑量子 $\alpha_{\mathrm{topo}}\Delta b_1$。

::: {.theorem #thm-phil-ch05-schur-krylov-and-betti-time title="Schur 补变分下界、Krylov 记忆严格增长与锚定环路相位分类定理" lean="D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification"}
在有限维复／内积空间与有限命名多图的观察者记忆动力学中，以下四项结构时间支柱同时成立：

1. **Schur 补二次型极小值定理**（[`schur_quadratic_is_least`](lean:D5/S3/Quantum/Matrix/SchurMinimum.schur_quadratic_is_least)）：设 $A \in M_m(\mathbb{C})$ 为厄米矩阵，$C \in M_n(\mathbb{C})$ 为正定矩阵，$B \in M_{m\times n}(\mathbb{C})$ 为耦合矩阵，$S = A - B C^{-1} B^{\mathrm{H}}$ 为 Schur 补。则对任意固定的主块向量 $x \in \mathbb{C}^m$，当余量块向量 $y \in \mathbb{C}^n$ 遍历全空间时，分块二次型 $(x \oplus y)^{\mathrm{H}}\begin{pmatrix} A & B \\ B^{\mathrm{H}} & C \end{pmatrix}(x \oplus y)$ 的集合值域以 $x^{\mathrm{H}} S x$ 为其精确可达最小元（`IsLeast`）。
2. **可观测 Krylov 记忆塔严格增长上界**（[`observable_krylov_strict_growth_bound`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovGrowthBound.observable_krylov_strict_growth_bound)）：对有限维内积空间上的线性演化算子 $T : V \to V$ 与观测读出映射 $C : V \to Y$，可观测 Krylov 子空间序列发生严格扩张的时刻集合基数满足
   $$
   \operatorname{encard}\bigl\{m \in \mathbb{N} \;\big|\; \operatorname{observableKrylov}(T,C,m) < \operatorname{observableKrylov}(T,C,m+1)\bigr\} \le \dim V - \dim(\operatorname{range} C).
   $$
3. **可观测 Krylov 记忆一旦稳定即永久停滞（同义反复零增长）**（[`observable_krylov_once_stable_permanently`](lean:D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently)）：若在某步 $m \in \mathbb{N}$ 处有 $\operatorname{observableKrylov}(T,C,m) = \operatorname{observableKrylov}(T,C,m+1)$，则对一切后续步数 $r \in \mathbb{N}$，恒有 $\operatorname{observableKrylov}(T,C,m+r) = \operatorname{observableKrylov}(T,C,m)$。
4. **锚定相位环面分类与 Betti 环路维数定理**（[`anchored_phase_classification`](lean:D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification)）：在顶点集 $V$（$n = |V|$）、边集 $E$（$m = |E|$）、具有命名生成树 $T \subset E$ 及锚定参考集 $R \subset V$（$k = |R|$，含根锚点 $r \in R$）的有限多图上，余树环路数 $c = |E \setminus T| = m + 1 - n$ 与非根锚点数 $a = |R \setminus \{r\}| = k - 1$ 满足 $c + a = m + k - n$；锚定坐标同态 $\chi$ 以余边缘像 $N$ 为核，且锚定规范商群 $((E \to \mathrm{Circle}) / N)$ 是紧 Hausdorff 拓扑群，并与坐标环面 $\mathrm{Coordinates}(T,R,r) \simeq_{\mathrm{top},*} (\operatorname{Fin}(m+k-n) \to \mathrm{Circle})$ 存在保持乘法与拓扑的显式同构。
:::

::: proof
第 1 项通过分块配方法（block LDU completion of squares）把分块矩阵二次型改写为 $x^{\mathrm{H}} S x + (y + C^{-1} B^{\mathrm{H}} x)^{\mathrm{H}} C (y + C^{-1} B^{\mathrm{H}} x)$：由于 $C$ 正定，第二项恒非负，且当且仅当取最优内部消元响应 $y_* = -C^{-1} B^{\mathrm{H}} x$ 时该非负项精确归零，故 $x^{\mathrm{H}} S x$ 既是下界又在 $y = y_*$ 处达到。

第 2 项与第 3 项考察由 $(T^*)^k(C^* y)$（$k \le m$）张成的单调递增子空间链 $\mathcal{K}_0 \le \mathcal{K}_1 \le \cdots \le V$：由于 $\mathcal{K}_0 = \operatorname{range}(C^*)$ 的维数等于 $\dim(\operatorname{range} C)$，且每次严格包含 $\mathcal{K}_m < \mathcal{K}_{m+1}$ 至少使有限维数 `finrank` 增加 $1$，故严格增长步数不可能超过余维数 $\dim V - \dim(\operatorname{range} C)$；而一旦 $\mathcal{K}_{m+1} = \mathcal{K}_m$，算子 $T^*$ 将 $\mathcal{K}_m$ 映入自身，对 $r$ 归纳即得 $\mathcal{K}_{m+r} = \mathcal{K}_m$ 永久不变。

第 4 项利用选定生成树 $T$ 上的根相位传输消去树边自由度（$|T| = n - 1$），证明坐标映射 $\chi$ 与连续右逆截面 $\sigma$ 在余树边 $E \setminus T$（共 $c = m - n + 1$ 条）与非根锚点 $R \setminus \{r\}$（共 $a = k - 1$ 个）上给出商群 $(E \to \mathrm{Circle})/N$ 到积环面 $(\mathrm{Circle})^{c+a}$ 的拓扑群同构。
:::

## 5.3 $\mathfrak{O} \cong \mathcal{U}_\Omega$ 的三步商同构证明与单子间共振跨度态射

有了零外部端口五元组与结构固有时，我们便能以三步商构造严格阐明为何在零背景极限下“完备观察者即宇宙（$\mathfrak{O} \cong \mathcal{U}_\Omega$）”，以及为什么多个有限层局部观察者（莱布尼茨式“无窗单子”）之间既无外部导线相连、却依然能够发生协同演化。

**第一步：正交投影互补分解（画布内禀直和）。** 在完备内积空间 $E$ 中，任一局部观察者当前已固化的闭记忆层 $M \subset E$ 与其正交补 $M^{\perp}$ 满足完备正交投影恒等式：$P_M + P_{M^{\perp}} = \mathrm{id}_E$，$P_M^2 = P_M$，$P_{M^{\perp}}^2 = P_{M^{\perp}}$，且双向交叉合成 $P_M P_{M^{\perp}} = P_{M^{\perp}} P_M = 0$。这说明“观察者已读出层 $M$”与“待读出环境余量 $M^{\perp}$”从一开始就不是住在两个平行世界里的异质实体，而是同一个闭合宇宙态空间 $E$ 的两个互补正交投影分量。

**第二步：有限层投影逃逸与递归耗尽（Finite-Layer Escape）。** 只要当前局部观察者层 $S \subset V$ 尚未穷尽全空间（即正交余空间非零 $S^{\perp} \neq \{0\}$），就必然存在一个单位正交逃逸向量 $e \in S^{\perp}$（$\|e\| = 1$），使得当前层对它的投影彻底归零 $P_S e = 0$，它到当前层的度量距离精确达到最大值 $\operatorname{infDist}(e, S) = 1$，且余投影算子范数满足 $\|\mathrm{id}_V - P_S\| = 1$。这一“有限层逃逸向量”驱动着观察者不断将 $e$ 吸纳进下一阶 Krylov 记忆层；而当观察者沿可观测闭包商去一切不可达零核（参见[第二章](ch02-relations-as-entities.md)的外延商核 $R/\!\equiv_{\mathrm{obs}}$），使得有效状态空间上的正交残余 $S^{\perp}_{\mathrm{eff}} = \{0\}$ 被彻底耗尽时，余投影 $\mathrm{id} - P_S$ 归零，观察者的可观测商闭包便与宇宙整体有效态空间达到恒等同构：$\mathfrak{O}_{\mathrm{eff}} \cong \mathcal{U}_\Omega$。

**第三步：无窗单子间的共振跨度态射（Resonant Span Morphisms）。** 那么，当两个局部观察者 $\mathfrak{O}_1, \mathfrak{O}_2$ 都还处于有限层阶段（各自对应闭子空间 $M_1, M_2 \subset \mathcal{U}_\Omega$）时，既然它们都是“零外部端口”的无窗单子，它们如何通信？答案是：它们不需要在宇宙之外拉一根电话线，因为它们原本就是同一个母空间 $\mathcal{U}_\Omega$ 的两个子对象！在范畴与算子层面上，两个单子之间的交互是一个由公共交核或联合张成空间中介的**共振跨度（resonant span）**

$$
\mathfrak{O}_1 \xleftarrow{\;\pi_1 = P_{M_1}\;} \mathcal{U}_\Omega \xrightarrow{\;\pi_2 = P_{M_2}\;} \mathfrak{O}_2, \qquad T_{1 \leftarrow 2} = P_{M_1} P_{M_2}\big|_{M_2}.
$$

只要 $M_1$ 与 $M_2$ 在母画布 $\mathcal{U}_\Omega$ 中不是完全正交的（$P_{M_1} P_{M_2} \neq 0$），同一块母态在两侧的投影便会通过重叠子空间产生内禀相位锁步与统计关联。在外部旁观者看来像是“单子 $A$ 向单子 $B$ 发射了跨界信号”，在零背景母空间中实则是同一个宇宙自指态在两帧斜交折叠截面上的联合共振投影。

::: {.theorem #thm-phil-ch05-orthogonal-split-and-circle-closure title="正交补投影完备恒等式、有限层逃逸向量与有理圆周对径闭合定理" lean="D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure"}
在完备内积空间投影代数与严格零公理（`strict_omega`）有理射影圆周算术中，以下四项闭合性质同时成立：

1. **正交补投影完备分解恒等式**（[`orthogonal_complement_projection_identities`](lean:D5/S3/Quantum/Algebra/OrthogonalProjectionComplement.orthogonal_complement_projection_identities)）：对完备内积空间 $E$ 中的任一闭子模 $M \subset E$，其正交补投影满足 $P_{M^{\perp}} = \mathrm{id}_E - P_M$、幂等性 $P_M \circ P_M = P_M$ 与 $P_{M^{\perp}} \circ P_{M^{\perp}} = P_{M^{\perp}}$、正交湮灭 $P_M \circ P_{M^{\perp}} = 0$ 与 $P_{M^{\perp}} \circ P_M = 0$，以及完备合一 $P_M + P_{M^{\perp}} = \mathrm{id}_E$。
2. **有限层投影单位逃逸定理**（[`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)）：若完备内积空间 $V$ 的闭子空间 $S \subset V$ 具有非零正交余空间（$S^{\perp} \neq \bot$），则必存在逃逸向量 $e \in S^{\perp}$ 满足 $\|e\| = 1$、$P_S e = 0$、点到子空间距离 $\operatorname{infDist}(e, S) = 1$，且互补投影算子范数满足 $\|\mathrm{id}_V - P_S\| = 1$。
3. **曲率与展度有理归一闭合（零公理 `strict_omega` 验证）**（[`kappa_add_spread_eq_one`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.kappa_add_spread_eq_one)）：对任意非全零整数对 $(p,q) \in \mathbb{Z}^2$（满足 $\operatorname{Nonzero}(p,q)$），有理比值 $\kappa(p,q)$ 与 $\operatorname{spread}(p,q)$ 之和在 `IntRatio.Equivalent` 下恒等价于有理数 $1$：
   $$
   \kappa(p,q) + \operatorname{spread}(p,q) \equiv_{\mathbb{Q}} 1.
   $$
4. **Cayley 射影对径极点闭合（零公理 `strict_omega` 验证）**（[`cayley_antipodal_closure`](lean:D5/S3/Quantum/AURICOmega/OmegaCircleClosure.cayley_antipodal_closure)）：对任意非零整数 $p \neq 0$，在分母坐标 $q = 0$ 的射影极点处，四项有理圆周坐标在 `IntRatio.Equivalent` 下精确闭合为
   $$
   \kappa(p,0) \equiv_{\mathbb{Q}} 0, \qquad \operatorname{spread}(p,0) \equiv_{\mathbb{Q}} 1, \qquad \operatorname{cayleyX}(p,0) \equiv_{\mathbb{Q}} -1, \qquad \operatorname{cayleyY}(p,0) \equiv_{\mathbb{Q}} 0.
   $$
:::

::: proof
第 1 项由 Hilbert 空间闭子模正交投影的线性算子定义直接导出：$P_{M^{\perp}}$ 定义为 $\mathrm{id}_E - P_M$，结合 $P_M$ 的幂等性 $P_M^2 = P_M$ 即可逐一展开验证 $P_{M^{\perp}}^2 = (\mathrm{id}_E - P_M)^2 = \mathrm{id}_E - P_M$、$P_M(\mathrm{id}_E - P_M) = 0$ 及 $P_M + P_{M^{\perp}} = \mathrm{id}_E$。

第 2 项利用 $S^{\perp} \neq \bot$ 取出非零正交元 $v \in S^{\perp}$ 并归一化为 $e = v / \|v\|$，则 $\|e\| = 1$ 且 $P_S e = 0$；对任意 $s \in S$，由 $e \perp s$ 及勾股定理有 $\|e - s\|^2 = \|e\|^2 + \|s\|^2 = 1 + \|s\|^2 \ge 1$（在 $s=0$ 处取等），故 $\operatorname{infDist}(e, S) = 1$，同时正交投影 $P_{S^{\perp}} = \mathrm{id}_V - P_S$ 在 $e$ 上取模 $1$ 且上界为 $1$，得 $\|\mathrm{id}_V - P_S\| = 1$。

第 3 项与第 4 项在 `OmegaInit` / `OmegaMath` 严格零公理内核（`strict_omega` 公理集为空 `[]`）中由整数比交叉相乘等价关系直接验证：$(q^2 + p^2)/(p^2 + q^2) \equiv 1/1$，而在 $q=0, p\neq 0$ 处有 $0/p^2 \equiv 0$、$p^2/p^2 \equiv 1$、$-p^2/p^2 \equiv -1$ 及 $0/p^2 \equiv 0$。
:::

## 5.4 静止画布（Static Canvas）与有理 Cayley 引力时间膨胀

既然时间只是局部观察者 $\mathfrak{O}$ 在内部读取余量、攀登 Krylov 记忆塔与编织 Betti 相干环路时累积的结构信息增量 $\tau(\mathfrak{O})$，那么当我们把视角拉回到已经包含一切可能折叠与一切记录关系的宇宙整体 $\mathcal{U}_\Omega$ 时，宇宙整体本身还在“随时间演化”吗？

答案是否定的：**宇宙整体是一幅无外部时间演化的“静止画布”（Static Canvas）。** 系统、观察者、装置、环境、参考系、门参数、记录和时钟均是同一个固定整体态中的内部关系；整体态满足无外部哈密顿演化方程（恰如量子宇宙学中的 Wheeler-DeWitt 方程 $\hat{\mathcal{H}}_{\mathrm{tot}}\Psi_{\Omega} = 0$），因为根本没有画布之外的外部时间坐标去对 $\Psi_{\Omega}$ 求导。我们感受到的“沧海桑田、万物流变”，全部是画布内部的局部自包含观察者沿着各自的正交投影链与 Schur 消元序列切出的内部固有时轨迹。

更进一步，这一“结构信息固有时”视角为引力时间膨胀（gravitational time dilation）提供了一个极其透明的有理代数解释。当一个局部观察者处于局部信息密度（或无量纲引力势负载参数）为 $\mu = p/q \in [0, 1) \cap \mathbb{Q}$ 的高曲率环境区域时，其每一次内部更新都必须消耗一部分带宽用于通过 Schur 补 $S = A - B C^{-1} B^{\mathrm{H}}$ 抵消与周围重负载环境块 $C$ 的耦合拖拽。在有理 Cayley 变换参数化下，局部观察者有效推进一步净结构固有时 $\Delta\tau$ 与远场自由基准节拍 $\Delta t$ 的比值，恰好由有理莫比乌斯—Cayley 收缩因子给出：

$$
\frac{\Delta\tau}{\Delta t} = \frac{1 - \mu}{1 + \mu} \in \mathbb{Q}_{>0} \qquad (\mu \in [0,1) \cap \mathbb{Q}).
$$

当局部区域无额外耦合负载（$\mu = 0$）时，$\Delta\tau / \Delta t = 1$，固有时钟以满速跳动；当局部耦合密度 $\mu$ 升高时，每一拍可分配给净 Krylov—Betti 内部结构增长的份额按 $(1-\mu)/(1+\mu)$ 严格减缓；而在视界极限 $\mu \to 1$（对应齐次射影参数 $p = q$，或在对径极限 $q \to 0$ 时进入极点反转）处，$\Delta\tau / \Delta t \to 0$，即在远场基准看来，视界处的内部净结构增长完全冻结。所谓的“强引力场把时间变慢了”，在零背景哲学中毫无神秘可言：它不过是因为高密度环境耦合吃掉了观察者每一步 Schur 自压缩的净信息配额！

::: {.example #ex-phil-ch05-rational-schur-and-cayley-clock-audit title="有理 Schur 补最小能量、Krylov 二步饱和与 Cayley 引力时钟减缓手算审计"}
我们在一个纯有理系数的具体模型中联合检验[@thm-phil-ch05-schur-krylov-and-betti-time]与有理 Cayley 时钟公式：

1. **有理 Schur 补消元最小能**：取主块 $A = (4) \in M_1(\mathbb{C})$，环境正定块 $C = (2) \in M_1(\mathbb{C})$，耦合块 $B = (2) \in M_1(\mathbb{C})$，固定主块状态 $x = 1$。则分块二次型为
   $$
   Q(1, y) = \begin{pmatrix} 1 & y \end{pmatrix} \begin{pmatrix} 4 & 2 \\ 2 & 2 \end{pmatrix} \begin{pmatrix} 1 \\ y \end{pmatrix} = 4 + 4y + 2y^2 = 2 + 2(y+1)^2.
   $$
   由 Schur 补公式，$S = A - B C^{-1} B^{\mathrm{H}} = 4 - 2 \times \frac{1}{2} \times 2 = 2$。显然当且仅当环境响应取 $y_* = -C^{-1}B^{\mathrm{H}}x = -1$ 时，$Q(1,y)$ 达到严格最小值 $x^{\mathrm{H}} S x = 2$，被环境耦合削减掉的 $\Delta\mathcal{I}_{\mathrm{Schur}} = 4 - 2 = 2$ 个有理单位恰好转化为锁定的相关性信息。
2. **Krylov 记忆塔增长与同义反复停滞**：在三维空间 $V = \mathbb{Q}^3$ 上取移位算子 $T(v_1, v_2, v_3) = (0, v_1, v_2)$（故 $T^*(v_1, v_2, v_3) = (v_2, v_3, 0)$），以及一维读出 $C(v_1, v_2, v_3) = v_1$（$\dim(\operatorname{range} C) = 1$，$C^*(1) = e_1 = (1,0,0)$）。则：
   - 第 $0$ 步：$\mathcal{K}_0 = \operatorname{span}\{e_1\}$（维数 $1$）；
   - 第 $1$ 步：由于 $T^* e_1 = 0$，我们有 $\mathcal{K}_1 = \operatorname{span}\{e_1, T^* e_1\} = \operatorname{span}\{e_1\} = \mathcal{K}_0$。
   此时严格增长步数为 $0 \le \dim V - \dim(\operatorname{range} C) = 3 - 1 = 2$，且因 $\mathcal{K}_0 = \mathcal{K}_1$，由[@thm-phil-ch05-schur-krylov-and-betti-time]第 3 项知对一切 $r \ge 0$ 恒有 $\mathcal{K}_r = \mathcal{K}_0$（$\Delta\tau = 0$）。反之，若读出位于末位 $C'(v_1,v_2,v_3) = v_3$（$(C')^*(1) = e_3$），则 $T^* e_3 = e_2$、$(T^*)^2 e_3 = e_1$，记忆塔依次经历 $\dim \mathcal{K}_0 = 1 < \dim \mathcal{K}_1 = 2 < \dim \mathcal{K}_2 = 3$ 共两步严格增长，恰好达到理论上限 $\dim V - \dim(\operatorname{range} C') = 3 - 1 = 2$，并在 $m=2$ 后永久稳定（$\mathcal{K}_{2+r} = \mathcal{K}_2 = V$）。
3. **有理 Cayley 引力时钟与射影圆周核验**：取有理耦合负载参数 $\mu = p/q = 1/3$（即整数对 $(p,q) = (1,3)$）。一方面，由[@thm-phil-ch05-orthogonal-split-and-circle-closure]第 3 项，圆周曲率与展度满足
   $$
   \kappa(1,3) = \frac{3^2}{1^2+3^2} = \frac{9}{10}, \qquad \operatorname{spread}(1,3) = \frac{1^2}{1^2+3^2} = \frac{1}{10}, \qquad \frac{9}{10} + \frac{1}{10} = 1;
   $$
   另一方面，局部观察者结构固有时步率按有理 Cayley 收缩律减缓为
   $$
   \frac{\Delta\tau}{\Delta t} = \frac{1 - 1/3}{1 + 1/3} = \frac{2/3}{4/3} = \frac{1}{2}.
   $$
   远场跳动 $2$ 拍时，负载 $\mu = 1/3$ 处的局部观察者恰好完成 $1$ 拍净结构信息增长。
:::

::: {.remark #rem-phil-ch05-leibniz-monad-wheeler-dewitt-literature title="文献定位与形式化证据边界：莱布尼茨单子论、Wheeler-DeWitt 无时间宇宙学与证明范围"}
本章关于“观察者即宇宙”与“静止画布上的内生结构时间”的论述，在哲学史与现代理论物理中回响着两条著名的思想传统，同时也严格遵守本书的形式化证据边界：

1. **莱布尼茨单子论与量子无时间画布**：戈特弗里德·威廉·莱布尼茨在《单子论》（*Monadologie*，1714，§§7, 56–57）中提出“单子没有可供某物出入的窗户”，同时又断言每个单子都是映照整个宇宙的一面活镜子；本章通过母空间 $\mathcal{U}_\Omega$ 内的正交补投影（[@thm-phil-ch05-orthogonal-split-and-circle-closure]）与共振跨度态射 $P_{M_1} P_{M_2}$，用严密的 Hilbert 空间算子代数取代了莱布尼茨诉诸神学“前定和谐”的权宜之计。在物理学一侧，闭合宇宙总态满足无外部时间的约束方程 $\hat{\mathcal{H}}\Psi = 0$ 源于 Bryce S. DeWitt，*Quantum Theory of Gravity. I. The Canonical Theory*（*Physical Review* 160(5), 1113–1148, 1967，[10.1103/PhysRev.160.1113](https://doi.org/10.1103/PhysRev.160.1113)），而以子系统内部自由度之间的条件关联来重建现象时间的内部时钟机制则由 Don N. Page 与 William K. Wootters 在 *Evolution without evolution: Dynamics described by stationary observables*（*Physical Review D* 27(12), 2885–2892, 1983，[10.1103/PhysRevD.27.2885](https://doi.org/10.1103/PhysRevD.27.2885)）中奠立。
2. **形式化定理与哲学综合命题的证据边界**：读者在审阅本章时，应将已由 Lean 内核验证的八条数学定理与建立在它们之上的哲学／物理模型命题清晰区分开来：
   - [@thm-phil-ch05-schur-krylov-and-betti-time] 在复矩阵与 `RCLike` 有限维内积空间中严格证明了 Schur 补 $S = A - B C^{-1} B^{\mathrm{H}}$ 达到分块二次型最小元、可观测 Krylov 塔严格增长步数不超过 $\dim V - \operatorname{rank}(C)$、一旦单步相等即永久稳定，以及有限多图上锚定 Circle 相位商群与 $(m+|R|-n)$ 维环面的拓扑群同构；
   - [@thm-phil-ch05-orthogonal-split-and-circle-closure] 在完备内积空间中证明了闭子空间与正交补的投影分解及 $S^{\perp} \neq \bot$ 时的单位逃逸向量存在性，并在零公理 `strict_omega` 内核中证明了整数比 $\kappa + \operatorname{spread} \equiv 1$ 与对径极点 $q=0$ 的有理闭合；
   - 将这些代数与拓扑定理合成为零外部端口五元组 $\mathfrak{O}$、把有理组合量 $\tau(\mathfrak{O}) = \sum(\Delta\mathcal{I}_{\mathrm{Schur}} + \alpha_{\mathrm{topo}}\Delta b_1)$ 定义为“观察者结构信息固有时”、将有效商极限诠释为“观察者即宇宙（$\mathfrak{O} \cong \mathcal{U}_\Omega$）”，以及用有理 Cayley 比值 $(1-\mu)/(1+\mu)$ 建模局部引力时钟减缓，属于本专著提出的哲学与理论物理构造。形式化定理为这一构造的每一个代数齿轮（Schur 极小、Krylov 锁轮、Betti 环面维数、正交逃逸与射影极点闭合）提供了坚不可摧的数学底座。
:::

至此，我们看到：在一幅没有任何外部时钟的静止画布上，观察者通过不断吸收正交余量、扩张 Krylov 记忆与闭合 Betti 相干回路，在自身内部生长出了单向递增的结构固有时 $\tau(\mathfrak{O})$。然而，为什么在观察者的第一人称体验中，这条内生时间之流总是自然地划分为“已经凝固的过去”“正在决断的现在”与“尚未揭晓的未来”三个截然不同的模态？为什么“现在”总是精准地坐落在 $1/2$ 的临界中线上，而我们对未来的预测却永远面对着一道无法靠事后查表逾越的复杂性视界？这正是全书压轴的[第六章](ch06-causal-jet-triad-and-horizon.md)所要揭开的终极奥秘。
