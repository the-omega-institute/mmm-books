# 附录 A 形式化玄学与易学代数核心声明与零公理索引

本附录汇总《真太极与六十四卦旋量代数》全书六个主章所引用的全部形式化 Lean 4 冻结声明（GID）、所在模块架构、公理依赖分层以及全书编译期自动生成的验证统计表，供读者与形式化审计工具逐条核验。

## A.1 全书形式化验证统计与分章证据分布

本书严格区分三类命题边界：**零自定义公理（`axioms = []`）的 `OmegaInit` / `OmegaMath` 纯有理内核定理**、**标准 Lean 4 数学库（`Mathlib`）冻结定理**，以及**连接古典易学玄学文本与现代代数算符的结构诠释模型（MODEL）**。下表由构建工具从当前锁定的冻结声明索引自动汇总全书的验证统计：

::: {.stats src="summary"}
:::

在各章节的推进过程中，第一章至第三章聚焦于三维真太极流形 $S^3$、齐次射影阴阳闭环、无源流群（Heap）、三元数球面参数化以及伏羲八卦与周易六十四卦的双侧赫维茨有理旋量；第四章至第六章则深入六素数阶乘太极历（$M_6 = 30{,}030$）与四门手征 $\Omega$-FRACTRAN 易占门、模方 5 赫维茨素旋子与五行九宫三值亏量算术，以及庄周梦蝶与《红楼梦》十二宫巴格曼—贝里几何相位铭文。各章节的形式化环境与 Lean 声明分布如下表所示：

::: {.stats src="chapters"}
:::

## A.2 核心形式化声明（GID）按章分类索引与零公理分层

以下按全书六个主章列出各定理环境所绑定的核心冻结声明 GID、数学内涵及其公理闭包属性（凡标注 **`strict_omega` 零公理**者，其冻结状态记录 `axioms = []`，不依赖任何经典选择公理或命题外延公理）：

### 第一章至第三章：真太极流形、道生一二三与六十四卦双侧旋量

| 章节与主题 | 形式化声明 GID | 核心代数与几何结论 | 公理分层 |
| :--- | :--- | :--- | :--- |
| **第一章**：真太极 $S^3$ 与霍普夫投影 | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.q_det_one` | 单位四元数 $2\times 2$ 矩阵表示的行列式恒为 $1$（$S^3 \cong \mathrm{SU}(2)$） | **`strict_omega` 零公理** |
| **第一章**：保真度与亏损守恒 | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.kappa_add_delta` | 纵向保真度 $\kappa$ 与横向亏损 $\Delta$ 满足精确有理守恒 $\kappa + \Delta = 1$ | **`strict_omega` 零公理** |
| **第一章**：霍普夫映射范数平方 | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.hopf_norm_sq` | 四元数霍普夫纤维映射 $\pi_H : \mathbb{H} \to \mathbb{R}^3$ 满足 $\|\pi_H(q)\|^2 = N(q)^2$ | **`strict_omega` 零公理** |
| **第一章**：球极投影互逆双射 | `D5/S3/Geometry/Stereographic/RationalSphereParam.stereoForward_stereoInverse` | 有理参数空间到高维球面非北极点的球极正反投影严格互逆（零 $\pi$ 参数化） | 标准内核定理 |
| **第二章**：射影对合与阴阳倒数 | `D5/S3/Quantum/AURICOmega/OmegaProjectiveAndHeap.involution_involutive` | 齐次射影直线 $\mathbb{Q}\mathbf{P}^1$ 上的阴阳倒数对合算符 $(u:v) \mapsto (v:u)$ 严格二阶自逆且无除零奇点 | **`strict_omega` 零公理** |
| **第二章**：无原点三元堆群律 | `D5/S3/Quantum/AURICOmega/OmegaProjectiveAndHeap.heap_para_assoc` | 三元无源流算符 $[x,y,z] = x - y + z$ 满足堆结合律与幂等律，无需固定坐标原点 | **`strict_omega` 零公理** |
| **第二章**：三元数真球有理覆盖 | `D5/S3/Quantum/AURICOmega/OmegaTernionAndOctant.ternion_sphere_norm` | 三维有理参数 $(u,v,w)$ 生成的三元数四元数坐标模方精确守恒，满秩覆盖三维真太极球 $S^3$ | **`strict_omega` 零公理** |
| **第三章**：伏羲八卦赫维茨核 | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit` | 八卦体对角二倍整四元数 $u_{\boldsymbol{\alpha}} \in \{\,1\pm\mathbf{i}\pm\mathbf{j}\pm\mathbf{k}\,\}$ 的模方恒为 $N(u_{\boldsymbol{\alpha}}) = 4$ | **`strict_omega` 零公理** |
| **第三章**：六十四卦双侧伴随旋转 | `D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.octant_haar_mean_zero` | 八卦体对角旋量与六十四卦双侧有理旋转在满壳层上的离散哈尔平均各向异性严格归零 | **`strict_omega` 零公理** |

### 第四章：六素数阶乘太极历（M₆ = 30,030）与四门手征 Ω-FRACTRAN

| 定理环境 ID | 形式化声明 GID | 核心代数与计算结论 | 公理分层 |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff` | FRACTRAN 单步求值器输出 `.some m` 与首中转移关系 `Step prog n m` 严格等价 | **`strict_omega` 零公理** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic` | 任意程序在给定正整数状态下的单步转移结果唯一确定（$m_1 = m_2$） | **`strict_omega` 零公理** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable` | 一旦到达停机态，任意附加步数 $\mathrm{extra}$ 的演化均锁定在该停机不动点上 | **`strict_omega` 零公理** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22` | 基准程序 `pOmega` 从 $2^{17}=131{,}072$ 出发经 15 步精确停机于 $22 = 2 \times 11$ | **`strict_omega` 零公理** |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals` | 有符号素数指数账本与正有理数乘法群 $\mathbb{Q}_{>0}^\times$ 严格双射同构 | 标准内核定理 |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.no_prime_history_reconstruction` | 任何交换素数多重集均无法重构原始素数指令序列的时间先后次序 | 标准内核定理 |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S0/Computability/Coding/TwoWordCode.injective_iff_noncommuting` | 双门拼接编码单射（无历史碰撞）当且仅当两生成元非交换（$ab \neq ba$） | 标准内核定理 |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation` | 同为模方 $25$ 的正逆序四元数态 $\psi_{XY}$ 与 $\psi_{YX}$ 在右端 $Y$-解旋门下严格分离 | **`strict_omega` 零公理** |

### 第五章：五行生克、模方 5 赫维茨素旋子与九宫算术

| 定理环境 ID | 形式化声明 GID | 核心代数与数论结论 | 公理分层 |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five` | 6 枚 LPS 赫维茨素旋子生成元的模方恒为 $5$，轴向保真度恒为 $\kappa = 1/5$ | **`strict_omega` 零公理** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character` | 五维自旋-2 旋转特征标满足多项式律 $E(k,2) = 16k^2 - 12k + 1$（$k=1/5$ 时为 $-19/25$） | **`strict_omega` 零公理** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces` | $p=5$ 赫克算符前 6 步归一化迹依次为 $-1/5, -19/25, 139/125, -359/625, -1321/3125, 16901/15625$ | **`strict_omega` 零公理** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole` | 三价金 $5d^8$ 开壳层五轨域四极分裂精确为 $\operatorname{diag}(-4/7, -4/7, +8/7) = \frac{12}{7}\mathbf{Q}_{\mathrm{Auric}}$ | **`strict_omega` 零公理** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole` | 满壳层 $5d^{10}$ 五轨域的总电四极张量严格相消为零 $\operatorname{diag}(0,0,0)$ | **`strict_omega` 零公理** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective` | 模方 5 约化字在三维有理空间伴随旋转作用 $\mathrm{Ad}(w) \in \mathrm{SO}(3,\mathbb{Q})$ 下严格单射无碰撞 | **`strict_omega` 零公理** |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S1/Deficit/DeficitThreeValued.deficit_three_valued` | 任意两自然数齐肯多夫黄金加法进位亏量恒取值于三值平衡集 $\{-1, 0, +1\}$ | 标准内核定理 |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective` | 互素模数 $m, n$ 下从 $\mathrm{ZMod}(mn)$ 到 $\mathrm{ZMod}(m)\times\mathrm{ZMod}(n)$ 的中国剩余环同态严格双射 | 标准内核定理 |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant` | 长除法商前缀与余数恒满足精确守恒律 $q \cdot \mathrm{Prefix}_n + \mathrm{rem}_n = b^n p$ | `propext` 单公理 |

### 第六章：庄周梦蝶、风月宝鉴、十二宫贝里铭文与驻相既视感

| 定理环境 ID | 形式化声明 GID | 核心几何相位与动力系统结论 | 公理分层 |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/BargmannImaginaryMaximizers.Latitude.latitude_dot` | 圆锥纬圈旋量内积恒等于 $(1-t) + t\,\overline{z}\,w$ | 标准内核定理 |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product` | 闭合回路巴格曼不变量等于有向相邻站点内积与首尾闭合内积的链式乘积 | 标准内核定理 |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch` | 三站巴格曼不变量的虚部精确等于布洛赫向量标量三重积的四分之一 | 标准内核定理 |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Fourier/FinitePoisson.sum_annihilator_character` | 有限循环群零化子特征标求和在子群外严格归零（锁死十二宫横向非对角相干性 $= 0$） | 标准内核定理 |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification` | 连通图上模去锚定规范上边缘后的相位商群同构于 $(m+k-n)$ 维环面 $(S^1)^{c+a}$ | 标准内核定理 |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/Analytic/Probability/BirkhoffPointwise.birkhoff_pointwise_ergodic` | 保测遍历系统的时间平均几乎处处收敛于空间测度积分（空间吸引子重访律） | 标准内核定理 |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos` | 概念目录条目严格降低信息逃逸率当且仅当其唯一捕获计数严格为正 | 标准内核定理 |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_not_mem_semanticClosureWithout` | 概念目录条目严格降低信息逃逸率当且仅当其原语核不在其余记忆的语义闭包之内 | 标准内核定理 |
