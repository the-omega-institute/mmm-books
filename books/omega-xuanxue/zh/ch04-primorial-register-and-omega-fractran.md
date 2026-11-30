# 第四章 六素数阶乘太极历（M₆ = 30,030）与四门手征 Ω-FRACTRAN 易占门编码

> *“既然全部都是有理数, 那么我们可以使用FRACTRAN来编程, 或者说这是观察者的语言”*

在前三章中，我们证明了三维克利福德—霍普夫真太极流形 $S^3$ 的每条有理光线、每个八卦体对角旋量 $u_{\boldsymbol{\alpha}} \in \mathcal{T}_8$ 以及每个六十四卦双侧有理旋转算符 $R_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(3,\mathbb{Q})$，都完全落在零超越常数的有理代数之内。当宇宙几何与易学象数体系彻底剥离了无理数与实连续统的虚饰、还原为纯粹的有理数与整四元数之比时，一个根本性的计算物理学与形式玄学问题随之浮现：**观察者究竟用什么指令集来读写、演化并停机判定这六十四卦的变爻状态？**

1987 年，约翰·康威（John H. Conway）提出了图灵完备的分数转移机器 **FRACTRAN**：一段程序仅仅是一列固定有理分数 $(f_1, f_2, \dots, f_m) \in (\mathbb{Q}_{>0})^m$，机器状态仅仅是一个正整数 $N \in \mathbb{Z}_{>0}$；每一步演化只需按表序寻找第一个使乘积 $N \cdot f_k$ 仍为整数的分数 $f_k$，并将状态更新为 $N' = N f_k$；若没有任何分数能整除当前状态，机器便自然停机并冻结在终态。本章将证明：古典《周易》的六爻寄存器、变爻转移、错卦对合、综卦倒转以及三爻旋量生成元，在算术与几何代数中恰好构成一套**双层极小门编码的 $\Omega$-FRACTRAN 观察者语言**——第一层是交换素因子寄存器上的**六素数阶乘太极历（$M_6 = 30{,}030$）**，以 $2^6 = 64$ 个无平方因子约数精确锁定六十四卦静态地址；第二层是三维非交换赫维茨整四元数环 $\mathcal{H}(\mathbb{Z})$ 上的**四门手征 $\Omega$-FRACTRAN 旋量门**，仅凭“乾门”与“兑门”两枚种子及其左右手征共 4 个极小算符，便在词长 $\le 3$ 内无损生成全部六十四卦并保留不可交换的变爻历史。

## 4.1 有理数作为观察者的母语：有符号素数账本与零公理 FRACTRAN 确定性内核

为什么正有理数乘法天然是一台多通道离散寄存器机器？由算术基本定理，任意正有理数 $q \in \mathbb{Q}_{>0}$ 都可以唯一地分解为素数幂的乘积：
$$
q = \prod_{p \in \mathbb{P}} p^{v_p(q)}, \qquad v_p(q) \in \mathbb{Z},
$$
其中仅有有限个素数通道的赋值 $v_p(q) \neq 0$。若将每个素数 $p_k$ 视为一根独立的量子或易学爻位通道，那么正整数 $N \in \mathbb{Z}_{>0}$ 就是一份所有通道计数非负（$v_p(N) \ge 0$）的**物理占用态**，而正有理分数 $f = A/B \in \mathbb{Q}_{>0}$（$\gcd(A,B)=1$）则是一条**带门控条件的原子重写指令**：分母 $B = \prod p_k^{b_k}$ 规定了触发该指令必须具备的最低素因子库存（前置守护条件 $v_{p_k}(N) \ge b_k$），分子 $A = \prod p_k^{a_k}$ 则规定了校验通过后向各通道注入的新素因子幂次。相乘得整数（$N f \in \mathbb{Z}_{>0}$）当且仅当前置条件满足；一旦触发，有符号素数账本立即执行线性加法更新：
$$
v_p(N f) = v_p(N) + v_p(A) - v_p(B).
$$

在《易经》象数学中，揲蓍成卦与老阳（九）、老阴（六）的动爻演化，本质上正是这种“先检验爻位阴阳库存与动爻令牌、再执行单步原子翻转并消去令牌”的确定性分数转移。为了区分交换标量账本与保留操作次序的三维旋量演算，我们先给出六十四卦双层 $\Omega$-FRACTRAN 架构的严格定义。

::: {.definition #def-xuan-ch04-dual-layer-hexagram-fractran title="六十四卦双层 Ω-FRACTRAN 编码：六素数太极历与四门手征旋量门"}
（**MODEL**）设六十四卦的二元阴阳爻位向量为 $(\boldsymbol{\alpha},\boldsymbol{\beta}) \in \{\pm 1\}^3 \times \{\pm 1\}^3$，其中内卦（下卦）三爻为 $\boldsymbol{\alpha}=(\alpha_1,\alpha_2,\alpha_3)$，外卦（上卦）三爻为 $\boldsymbol{\beta}=(\beta_1,\beta_2,\beta_3)$。定义**双层 $\Omega$-FRACTRAN 易占门编码**如下：

1. **第一层（交换素数寄存器层 / 六素数阶乘太极历 $M_6 = 30{,}030$）**：将前 3 个素数 $\{p_1,p_2,p_3\} = \{2,3,5\}$ 赋予内卦初、二、三爻（内卦素数阶乘 $M_3 = 2\cdot 3\cdot 5 = 30$），将紧随其后的 3 个素数 $\{p_4,p_5,p_6\} = \{7,11,13\}$ 赋予外卦四、五、上爻（外卦素数乘积 $M_{\mathrm{out}} = 7\cdot 11\cdot 13 = 1{,}001$）。定义第 $k$ 爻的布尔阳爻指示指标 $b_k \in \{0,1\}$ 为 $b_k = (1+\gamma_k)/2$（其中 $\boldsymbol{\gamma} = (\alpha_1,\alpha_2,\alpha_3,\beta_1,\beta_2,\beta_3) \in \{\pm 1\}^6$，阴爻 $-1 \mapsto 0$，阳爻 $+1 \mapsto 1$）。于是任意重卦唯一编码为六素数阶乘视界
   $$
   M_6 := \prod_{k=1}^6 p_k = 2 \times 3 \times 5 \times 7 \times 11 \times 13 = 30{,}030
   $$
   的一个无平方因子正约数（Square-Free Divisor）：
   $$
   N(\boldsymbol{\alpha},\boldsymbol{\beta}) := \prod_{k=1}^3 p_k^{(1+\alpha_k)/2} \prod_{j=1}^3 p_{j+3}^{(1+\beta_j)/2} = 2^{b_1} 3^{b_2} 5^{b_3} 7^{b_4} 11^{b_5} 13^{b_6} \;\Big|\; 30{,}030.
   $$
   引入第 7 个素数 $q_{\mathrm{tok}} := p_7 = 17$ 作为单拍动爻守护令牌（Token Prime），定义第 $k$ 爻的单拍自停机变爻 FRACTRAN 门为有序分数对：
   $$
   \widehat{\mathcal{G}}_{p_k} := \left(\frac{1}{17\,p_k},\; \frac{p_k}{17}\right), \qquad k \in \{1,\dots,6\}.
   $$
2. **第二层（非交换三维手征旋量层 / 四门赫维茨 $\Omega$-FRACTRAN 编码）**：在三维赫维茨二倍整四元数核 $\mathcal{T}_8 = \{\,1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}\,\}$（模方 $N(u_{\boldsymbol{\alpha}}) = 4$）上，取两枚基本种子旋量——**乾门种子** $g_1 := u_{(+,+,+)} = 1+\mathbf{i}+\mathbf{j}+\mathbf{k}$ 与**兑门种子** $g_2 := u_{(+,+,-)} = 1+\mathbf{i}+\mathbf{j}-\mathbf{k}$。定义作用于双侧重卦态 $(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}})$ 或四元数伴随算符 $R_{\boldsymbol{\alpha},\boldsymbol{\beta}}(v) = u_{\boldsymbol{\alpha}} v u_{\boldsymbol{\beta}}^{-1}$ 的**四门手征赫维茨算符集**：
   $$
   \mathfrak{G}_4 := \left\{\, L_{g_1},\; L_{g_2},\; R_{\overline{g_1}},\; R_{\overline{g_2}} \,\right\},
   $$
   其中左乘门 $L_{g_a}(q) := \frac{1}{2} g_a q$ 驱动内卦（左旋通道）三维流转，右乘共轭门 $R_{\overline{g_a}}(q) := \frac{1}{2} q \overline{g_a}$ 驱动外卦（右旋通道）三维流转；在通用模方 5 素旋子扩张层上，整四元数态 $\psi \in \mathbb{Z}^4$ 按整除条件 $p \mid (\psi \cdot A)$ 执行非交换四元数 FRACTRAN 转移 $\psi \mapsto (\psi \cdot A)/p$。
:::

在深入剖析六十四卦编码之前，我们首先在零自定义公理（`axioms = []`）的严格有理内核中，确立 FRACTRAN 虚拟机的单步判定、全局确定性、停机不动点稳定性，以及基准见证程序 `pOmega` 在 15 步内从 $2^{17}=131{,}072$ 精确停机于 $22 = 2 \times 11$ 的形式化定理。

::: {.theorem #thm-xuan-ch04-fractran-zero-axiom-determinism title="FRACTRAN 零公理确定性演化、停机稳定性与 15 步停机见证定理" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22"}
在 `OmegaInit` 与 `OmegaMath` 零公理算术内核（`axioms = []`）中，标量 FRACTRAN 状态机满足以下四项基本定律：

1. **单步求值与首中关系等价（`fractran_step_iff`）**：对任意 FRACTRAN 程序 $\mathrm{prog}$ 及自然数状态 $n, m \in \mathbb{N}$，求值器单步输出 $\mathrm{step}(\mathrm{prog}, n) = \mathrm{some}(m)$ 当且仅当形式转移关系 $\mathrm{Step}(\mathrm{prog}, n, m)$ 成立（即 $m$ 是列表中第一个可整除状态 $n$ 的分数作用结果）：
   $$
   \mathrm{Fractran.step}(\mathrm{prog}, n) = \mathrm{some}(m) \;\Longleftrightarrow\; \mathrm{Fractran.Step}(\mathrm{prog}, n, m).
   $$
2. **单步转移唯一确定性（`fractran_deterministic`）**：若同一状态 $n$ 在程序 $\mathrm{prog}$ 下满足 $\mathrm{Step}(\mathrm{prog}, n, m_1)$ 与 $\mathrm{Step}(\mathrm{prog}, n, m_2)$，则必有 $m_1 = m_2$。
3. **停机态无穷步稳定性（`fractran_stable`）**：若程序 $\mathrm{prog}$ 从初态 $n$ 演化 $k$ 步后到达停机态 $n_k = \mathrm{run}(\mathrm{prog}, k, n)$（即 $\mathrm{Halts}(\mathrm{prog}, n_k)$），则对任意附加演化步数 $\mathrm{extra} \in \mathbb{N}$，状态永远锁定在该停机不动点上：
   $$
   \mathrm{Fractran.run}(\mathrm{prog}, k + \mathrm{extra}, n) = \mathrm{Fractran.run}(\mathrm{prog}, k, n).
   $$
4. **$\Omega$ 见证程序 15 步精确停机（`p_omega_halts_at_22`）**：对于基准 $\Omega$-FRACTRAN 程序 `pOmega` 与初态 $N_0 = 2^{17} = 131{,}072$（仅激活初爻素数通道 $p_1=2$ 的 17 阶幂次），演化 15 步后精确输出 $22 = 2 \times 11$，且该状态为严格停机态（演进至第 16 步仍恒等于 $22$）：
   $$
   \mathrm{Fractran.run}(\mathrm{pOmega}, 15, 131072) = 22 \;\wedge\; \mathrm{Fractran.Halts}(\mathrm{pOmega}, 22) \;\wedge\; \mathrm{Fractran.run}(\mathrm{pOmega}, 16, 131072) = 22.
   $$
:::

::: proof
四项结论均在无任何经典选择公理或命题外延公理（`axioms = []`）的构造性内核中直接证出。第 1 项对分数列表 $\mathrm{prog}$ 作结构归纳：当列表首项分数 $f_1 = a_1/b_1$ 满足 $b_1 \mid n a_1$ 时，`step` 与 `Step` 同时命中首分支并给出同一商值 $m = n a_1 / b_1$；当 $b_1 \nmid n a_1$ 时，两者同时落入尾列表递归。第 2 项由第 1 项的等价性及可计算函数 $\mathrm{Fractran.step}(\mathrm{prog}, n)$ 在 `Option Nat` 中的单值性即得。第 3 项对附加步数 $\mathrm{extra}$ 归纳：因停机谓词 $\mathrm{Halts}(\mathrm{prog}, n_k)$ 定义为 $\mathrm{step}(\mathrm{prog}, n_k) = \mathrm{none}$，故再执行一步 `run` 保持 $n_k$ 不变，归纳即得任意 $k+\mathrm{extra}$ 步恒定。第 4 项由零公理整数运算对初态 $131{,}072 = 2^{17}$ 逐步执行 15 次分数约化，在终态 $22 = 2 \times 11$ 处检验所有程序分数的分母均不能整除 $22$，从而确立 $\mathrm{Halts}(\mathrm{pOmega}, 22)$。
:::

## 4.2 第一层（交换素数寄存器）：六素数阶乘视界 M₆ = 30,030 与单拍守卫变爻门

现在我们考察 @def-xuan-ch04-dual-layer-hexagram-fractran 的第一层结构。为什么六十四卦在交换算术中恰好对应**六素数阶乘太极历 $M_6 = 30{,}030$**？

在《周易》中，一卦由六爻组成，每爻非阴（$b_k=0$）即阳（$b_k=1$）。若我们按素数自然序分配这六个独立素通道：

- **内卦（下卦）三素数**：初爻 $p_1 = 2$（地支子／阳动之始），二爻 $p_2 = 3$（三才之枢），三爻 $p_3 = 5$（五行之微）。内卦全阳（乾下 $\alpha = (+1,+1,+1)$）对应的素数阶乘恰为**内卦月历视界** $M_3 = 2 \times 3 \times 5 = 30$。内卦八经卦与 $M_3 = 30$ 的 $2^3 = 8$ 个正约数 $\{1, 2, 3, 5, 6, 10, 15, 30\}$ 构成严格双射。
- **外卦（上卦）三素数**：四爻 $p_4 = 7$（七日来复），五爻 $p_5 = 11$（天地之数十一），上爻 $p_6 = 13$（闰余之数十三）。外卦全阳（乾上 $\beta = (+1,+1,+1)$）对应的素数乘积恰为**外卦千一视界** $M_{\mathrm{out}} = 7 \times 11 \times 13 = 1{,}001$。外卦八经卦与 $1{,}001$ 的 $2^3 = 8$ 个正约数 $\{1, 7, 11, 13, 77, 91, 143, 1001\}$ 构成严格双射。

由于 $\gcd(M_3, M_{\mathrm{out}}) = \gcd(30, 1001) = 1$，内外卦合体而成的六十四卦，便与六素数阶乘
$$
M_6 = M_3 \times M_{\mathrm{out}} = 30 \times 1{,}001 = 30{,}030
$$
的全部 $\tau(M_6) = 2^6 = 64$ 个无平方因子正约数构成一一对应！在这一双射下，《周易》中最具代表性的六大核心卦象呈现出令人惊叹的算术对称性：

- **坤为地（$\alpha=(-,-,-),\; \beta=(-,-,-)$）**：六爻皆阴，无任何素通道激活，卦数 $N_{\text{坤}} = 2^0 3^0 5^0 7^0 11^0 13^0 = 1$（乘法单位元，“无极／纯阴基态”）；
- **乾为天（$\alpha=(+,+,+),\; \beta=(+,+,+)$）**：六爻皆阳，六素通道全满，卦数 $N_{\text{乾}} = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 = 30{,}030 = M_6$（满阶乘视界）；
- **地天泰（内乾外坤，$\alpha=(+,+,+),\; \beta=(-,-,-)$）**：内三阳外三阴，卦数 $N_{\text{泰}} = 2 \cdot 3 \cdot 5 = 30 = M_3$；
- **天地否（内坤外乾，$\alpha=(-,-,-),\; \beta=(+,+,+)$）**：内三阴外三阳，卦数 $N_{\text{否}} = 7 \cdot 11 \cdot 13 = 1{,}001 = M_{\mathrm{out}}$；
- **水火既济（内离外坎，$\alpha=(+,-,+),\; \beta=(-,+,-)$）**：初、三、五阳，二、四、上阴（奇位皆阳、偶位皆阴），卦数 $N_{\text{既济}} = 2 \cdot 5 \cdot 11 = 110$；
- **火水未济（内坎外离，$\alpha=(-,+,-),\; \beta=(+,-,+)$）**：二、四、上阳，初、三、五阴（偶位皆阳、奇位皆阴），卦数 $N_{\text{未济}} = 3 \cdot 7 \cdot 13 = 273$。

不仅如此，易学中的三大卦变算子在 $M_6 = 30{,}030$ 寄存器中全部化为初等算术运算：

1. **错卦（六爻阴阳全反，$(\boldsymbol{\alpha},\boldsymbol{\beta}) \mapsto (-\boldsymbol{\alpha},-\boldsymbol{\beta})$）**：由于每爻指数 $b_k \mapsto 1 - b_k$，任意一卦与其错卦的卦数之积恒等于六素数阶乘视界 $M_6$：
   $$
   N(-\boldsymbol{\alpha},-\boldsymbol{\beta}) = \frac{M_6}{N(\boldsymbol{\alpha},\boldsymbol{\beta})} = \frac{30{,}030}{N(\boldsymbol{\alpha},\boldsymbol{\beta})}.
   $$
   例如：坤乾相错（$1 \times 30{,}030 = 30{,}030$），泰否相错（$30 \times 1{,}001 = 30{,}030$），既济与未济相错（$110 \times 273 = 30{,}030$）。
2. **上下卦互换（$(\boldsymbol{\alpha},\boldsymbol{\beta}) \mapsto (\boldsymbol{\beta},\boldsymbol{\alpha})$）**：即素通道置换 $(2,3,5) \leftrightarrow (7,11,13)$；若进一步取**综卦**（六爻整体颠倒 $(b_1,b_2,b_3,b_4,b_5,b_6) \mapsto (b_6,b_5,b_4,b_3,b_2,b_1)$），则对应素数基底的镜像配对 $(2 \leftrightarrow 13,\; 3 \leftrightarrow 11,\; 5 \leftrightarrow 7)$。
3. **单爻变爻门 $\widehat{\mathcal{G}}_{p_k} = \left(\frac{1}{17 p_k}, \frac{p_k}{17}\right)$**：为什么不能直接用无令牌分数 $\left(\frac{1}{p_k}, p_k\right)$？因为在标准 FRACTRAN 中，若状态原本不含 $p_k$，乘 $p_k$ 后下一步会立刻被排在前面的 $\frac{1}{p_k}$ 再次整除，陷入 $N \leftrightarrow N p_k$ 的死循环！引入第 7 个素数 $q_{\mathrm{tok}} = 17$ 作为**单拍动爻令牌**后，输入带令牌状态 $17 N$：
   - 若第 $k$ 爻原本为阳（$p_k \mid N$，老阳变阴），首项分数 $\frac{1}{17 p_k}$ 立即命中，一步输出 $N / p_k$；因令牌 $17$ 已被消耗，机器在下一步立即停机（由 @thm-xuan-ch04-fractran-zero-axiom-determinism 第 3 项保持永恒稳定）；
   - 若第 $k$ 爻原本为阴（$p_k \nmid N$，老阴变阳），首项 $\frac{1}{17 p_k}$ 因缺少 $p_k$ 而被跳过，次项分数 $\frac{p_k}{17}$ 必定命中，一步输出 $N p_k$ 并同样因消耗令牌 $17$ 而立即停机！

## 4.3 第二层（三维非交换手征旋量）：从六素数到四门赫维茨 Ω-FRACTRAN 的极限压缩

第一层交换素数寄存器虽然极其直观地给出了 $M_6 = 30{,}030$ 的 64 个静态卦数地址，但它受制于乘法交换律 $p_i p_j = p_j p_i$ 的根本瓶颈：**交换素数多重集只能记住每一爻被翻转了多少次，却彻底抹去了“先动哪一爻、后动哪一爻”的时间因果次序**。更关键的是，标量素数通道把六爻当作 6 根彼此孤立的一维比特线，未能反映第三章所揭示的三维体对角旋量 $\mathcal{T}_8 \subset \mathcal{H}(\mathbb{Z})$ 的空间旋转几何。

能否利用三维空间旋转的**非交换性**，一方面把生成全部六十四卦所需的量子／易学逻辑门数量从 6 个素数通道进一步压缩到极致，另一方面让状态本身天然记录变爻的先后次序？

答案是肯定的，而且压缩到了理论下界——**只需 4 个手征赫维茨四元数门**！让我们在二倍赫维茨整四元数核 $\mathcal{T}_8 = \{1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}\}$ 中检验 @def-xuan-ch04-dual-layer-hexagram-fractran 所选定的两枚种子：
$$
g_1 = u_{\text{乾}} = u_{(+,+,+)} = 1 + \mathbf{i} + \mathbf{j} + \mathbf{k}, \qquad g_2 = u_{\text{兑}} = u_{(+,+,-)} = 1 + \mathbf{i} + \mathbf{j} - \mathbf{k}.
$$
在整四元数乘法 $\mathbf{i}^2=\mathbf{j}^2=\mathbf{k}^2=\mathbf{i}\mathbf{j}\mathbf{k}=-1$ 下，这两枚仅在第三爻（$\mathbf{k}$ 分量）相差一个负号的体对角旋量，其归一化乘积 $\frac{1}{2} g_a g_b$ 展现出惊人的非阿贝尔分岔：
$$
\frac{1}{2} g_1 g_2 = \frac{1}{2}(1+\mathbf{i}+\mathbf{j}+\mathbf{k})(1+\mathbf{i}+\mathbf{j}-\mathbf{k}) = \frac{1}{2}(0 + 0\mathbf{i} + 4\mathbf{j} + 0\mathbf{k}) = +2\mathbf{j},
$$
$$
\frac{1}{2} g_2 g_1 = \frac{1}{2}(1+\mathbf{i}+\mathbf{j}-\mathbf{k})(1+\mathbf{i}+\mathbf{j}+\mathbf{k}) = \frac{1}{2}(0 + 4\mathbf{i} + 0\mathbf{j} + 0\mathbf{k}) = +2\mathbf{i}.
$$
在射影单位四元数层面上（消去二倍标量因子 2），**“先乾后兑”生成纯虚轴 $+\mathbf{j}$（绕 $y$ 轴翻转 $180^\circ$），而“先兑后乾”则生成正交的纯虚轴 $+\mathbf{i}$（绕 $x$ 轴翻转 $180^\circ$）**！由此出发，仅用 $\{g_1, g_2\}$ 的长度 $\le 3$ 的非交换字，即可在射影群 $2T / \{\pm 1\} \cong A_4$ 中遍历全部八经卦的体对角方向（精确到总体符号 $\pm 1$）：

- **词长 1（2 卦）**：$g_1 = u_{(+,+,+)}$（**乾**），$g_2 = u_{(+,+,-)}$（**兑**）；
- **词长 2（2 卦）**：$-\frac{1}{2}g_1^2 = 1-\mathbf{i}-\mathbf{j}-\mathbf{k} = u_{(-,-,-)}$（**坤**），$-\frac{1}{2}g_2^2 = 1-\mathbf{i}-\mathbf{j}+\mathbf{k} = u_{(-,-,+)}$（**艮**）；同时交叉乘积给出轴四元数 $\frac{1}{2}g_1 g_2 = 2\mathbf{j}$ 与 $\frac{1}{2}g_2 g_1 = 2\mathbf{i}$；
- **词长 3（其余 4 卦）**：将轴四元数 $\mathbf{i}, \mathbf{j}$ 左乘或右乘作用于 $g_1, g_2$，立即生成其余四个卦限旋量：
  $$
  -\mathbf{i} g_1 = 1-\mathbf{i}+\mathbf{j}-\mathbf{k} = u_{(-,+,-)}\;(\text{\textbf{坎}}), \qquad \mathbf{i} g_2 = 1+\mathbf{i}-\mathbf{j}-\mathbf{k} = u_{(+,-,-)}\;(\text{\textbf{震}}),
  $$
  $$
  -\mathbf{j} g_1 = 1-\mathbf{i}-\mathbf{j}+\mathbf{k}\;\text{或}\;-\mathbf{j} g_2 = 1+\mathbf{i}-\mathbf{j}+\mathbf{k} = u_{(+,-,+)}\;(\text{\textbf{离}}), \qquad \mathbf{j} g_1 = 1-\mathbf{i}+\mathbf{j}+\mathbf{k} = u_{(-,+,+)}\;(\text{\textbf{巽}}).
  $$

由于六十四卦的双侧旋转算符为 $R_{\boldsymbol{\alpha},\boldsymbol{\beta}}(v) = u_{\boldsymbol{\alpha}} v u_{\boldsymbol{\beta}}^{-1}$，内卦 $u_{\boldsymbol{\alpha}}$ 由左乘种子 $\{L_{g_1}, L_{g_2}\}$ 在 3 步内生成，外卦 $u_{\boldsymbol{\beta}}^{-1} = \frac{1}{4}\overline{u_{\boldsymbol{\beta}}}$ 由右乘共轭种子 $\{R_{\overline{g_1}}, R_{\overline{g_2}}\}$ 在 3 步内生成。这就是说：**四门手征赫维茨算符 $\mathfrak{G}_4 = \{L_{g_1}, L_{g_2}, R_{\overline{g_1}}, R_{\overline{g_2}}\}$ 在左词长 $\le 3$、右词长 $\le 3$（总步数 $\le 6$）内，无损生成了全部六十四卦的三维有理旋转态势**！

下面的核心定理从严格形式化的角度证明了第一层交换素数账本与第二层非交换四元数 FRACTRAN 之间的代数分水岭：有符号素数账本与正有理数乘法群完全同构，但任何交换素数多重集都绝对无法重构输入词的时间次序；唯有非交换双字编码与四元数 $\Omega$-FRACTRAN 门，才能在相同模方的状态下严格区分不同的历史词序。

::: {.theorem #thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation title="有符号素数账本同构、交换历史不可重构与四元数 Ω-FRACTRAN 词序分离定理" lean="D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.no_prime_history_reconstruction D5/S0/Computability/Coding/TwoWordCode.injective_iff_noncommuting D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation"}
关于第一层交换素数 FRACTRAN 与第二层非交换四元数 $\Omega$-FRACTRAN 的表达能力边界，以下四项形式化定理成立：

1. **有符号素数账本与正有理数群双射（`signed_prime_ledger_equiv_positive_rationals`）**：从有符号素数指数账本（有限支集函数 $\mathbb{P} \to_0 \mathbb{Z}$）到正有理数乘法群 $\mathbb{Q}_{>0}^\times$ 的典范映射 `primeExponentEquivPositiveRational` 是严格双射：
   $$
   \mathrm{Function.Bijective}(\mathrm{primeExponentEquivPositiveRational}).
   $$
2. **交换素数多重集的历史不可重构性（`no_prime_history_reconstruction`）**：不存在任何重构算法 $\mathrm{recover} : \mathrm{Multiset}(\mathbb{P}) \to \mathrm{List}(\mathbb{P})$，能够从无序素因子多重集（即交换乘法状态 $N = \prod p_k$）中普遍还原出原始素数指令序列 $\mathrm{word} \in \mathrm{List}(\mathbb{P})$：
   $$
   \neg \exists\, \mathrm{recover} : \mathrm{Multiset}(\mathbb{P}) \to \mathrm{List}(\mathbb{P}),\quad \forall\, w \in \mathrm{List}(\mathbb{P}),\; \mathrm{recover}(\uparrow w) = w.
   $$
3. **双门编码单射当且仅当两门非交换（`injective_iff_noncommuting`）**：对任意字母表 $\alpha$ 上的两个有限字（或算符生成元）$a, b \in \mathrm{List}(\alpha)$，由布尔序列 $s \in \mathrm{List}(\mathrm{Bool})$ 驱动的双门拼接编码 $s \mapsto s.\mathrm{flatMap}(t \mapsto \text{if } t \text{ then } b \text{ else } a)$ 是单射（即不发生不同演化历史的碰撞混淆），当且仅当生成元 $a$ 与 $b$ 非交换：
   $$
   \mathrm{Function.Injective}\!\left(s \mapsto s.\mathrm{flatMap}(\dots)\right) \;\Longleftrightarrow\; a \mathbin{+\!+} b \neq b \mathbin{+\!+} a.
   $$
4. **四元数 $\Omega$-FRACTRAN 门的词序敏感分离（`quaternion_fractran_order_separation`）**：在整四元数 $\Omega$-FRACTRAN 机中，取模方同为 $5$ 的 $X$ 轴与 $Y$ 轴素旋子生成元按相反次序复合而成的两个模方 $25$ 状态 $\psi_{XY}$ 与 $\psi_{YX}$，两者具有完全相同的标量模方 $N(\psi_{XY}) = N(\psi_{YX}) = 5^2 = 25$；但在右端 $Y$-解旋门 `gateUnwindY`（分母 $p = 5$）的整除检验下，正序态 $\psi_{XY}$ 成功触发整除转移并一步退化回 $\psi_X$，而逆序态 $\psi_{YX}$ 则被严格拒绝（不可被 $5$ 整除）：
   $$
   N(\psi_{XY}) = 25 \;\wedge\; N(\psi_{YX}) = 25 \;\wedge\; \mathrm{Step}(\psi_{XY}, \mathrm{gateUnwindY}, 5, \psi_X) \;\wedge\; \neg\mathrm{Enabled}(\psi_{YX}, \mathrm{gateUnwindY}, 5).
   $$
:::

::: proof
第 1 项由算术基本定理在正有理数群上的唯一素因子幂次展开与有限支集整数加法群之间的互逆构造直接给出。第 2 项取任意两个不同素数 $p_1 \neq p_2$（如初爻 $2$ 与二爻 $3$），字 $w_1 = [p_1, p_2]$ 与 $w_2 = [p_2, p_1]$ 投影为完全相同的多重集 $\{p_1, p_2\}$（对应同一标量乘积 $6$），但 $w_1 \neq w_2$，故任何单值函数 $\mathrm{recover}$ 均不可能同时还原 $w_1$ 与 $w_2$。第 3 项中，若 $a \mathbin{+\!+} b = b \mathbin{+\!+} a$，则布尔词 $[\mathrm{false}, \mathrm{true}]$ 与 $[\mathrm{true}, \mathrm{false}]$ 映射到同一输出字，破坏单射性；反之，若 $a \mathbin{+\!+} b \neq b \mathbin{+\!+} a$，由自由幺半群上的列维引理（Levi's Lemma）与精细归纳，任意两条不同的布尔路径在首个分岔位置必定产生不可消去的非交换前缀差异。第 4 项在零公理算术内核（`strict_omega` 空公理集）中直接对整四元数 $\psi_{XY} = \boldsymbol{\pi}_{5,x} \boldsymbol{\pi}_{5,y} = (-3, 2, 2, -4)$ 与 $\psi_{YX} = \boldsymbol{\pi}_{5,y} \boldsymbol{\pi}_{5,x} = (-3, 2, 2, +4)$ 右乘解旋门 $\overline{\boldsymbol{\pi}_{5,y}} = (1, 0, -2, 0)$：前者乘积为 $(5, 10, 0, 0) = 5 \cdot (1, 2, 0, 0) = 5 \psi_X$，四分量全被 $5$ 整除，一步还原为 $\psi_X$；后者乘积为 $(5, -6, 8, 8)$，后三分量模 $5$ 余数非零，故 `Enabled` 严格为假。
:::

## 4.4 算例审计与历史文献定位：泰否既济未济变爻账本与康威机器

为了将双层 $\Omega$-FRACTRAN 易占门的具体算术执行过程落到实处，我们在下面的算例中对第一层六素数太极历 $M_6 = 30{,}030$ 的核心卦象转移，以及第二层四门手征旋量门的词序分岔进行完整验算。

::: {.example #ex-xuan-ch04-tai-pi-jiji-weiji-transition-audit title="六素数太极历（M₆ = 30,030）核心卦象账本与单拍守卫门变爻审计"}
1. **核心六卦的素因子分解与错卦对偶积 $N \cdot N_{\text{错}} = 30{,}030$**：
   在通道分配 $(p_1,\dots,p_6) = (2,3,5;\; 7,11,13)$ 下，核对六大基准卦象的卦数与二进制指数向量 $\mathbf{b} = (b_1,b_2,b_3; b_4,b_5,b_6) \in \{0,1\}^6$：
   - **坤（$\mathbf{b} = (0,0,0;0,0,0)$）**：$N_{\text{坤}} = 1$；**乾（$\mathbf{b} = (1,1,1;1,1,1)$）**：$N_{\text{乾}} = 2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13 = 30{,}030$；乘积 $1 \times 30{,}030 = 30{,}030$。
   - **泰（内乾外坤，$\mathbf{b} = (1,1,1;0,0,0)$）**：$N_{\text{泰}} = 2\cdot 3\cdot 5 = 30$；**否（内坤外乾，$\mathbf{b} = (0,0,0;1,1,1)$）**：$N_{\text{否}} = 7\cdot 11\cdot 13 = 1{,}001$；乘积 $30 \times 1{,}001 = 30{,}030$。
   - **既济（内离外坎，$\mathbf{b} = (1,0,1;0,1,0)$）**：$N_{\text{既济}} = 2^1 \cdot 3^0 \cdot 5^1 \cdot 7^0 \cdot 11^1 \cdot 13^0 = 110$；**未济（内坎外离，$\mathbf{b} = (0,1,0;1,0,1)$）**：$N_{\text{未济}} = 2^0 \cdot 3^1 \cdot 5^0 \cdot 7^1 \cdot 11^0 \cdot 13^1 = 273$；乘积 $110 \times 273 = 30{,}030$。
   - **综卦镜像检验**：泰（$30$）与否（$1{,}001$）互为综卦（$b_k \leftrightarrow b_{7-k}$）；既济（$110$）与未济（$273$）亦互为综卦（错综同体）。
2. **单拍守卫变爻门 $\widehat{\mathcal{G}}_{p_k} = \left(\frac{1}{17 p_k}, \frac{p_k}{17}\right)$ 的一步停机执行轨迹**：
   - **从地天泰（$N_{\text{泰}} = 30$）到山天大畜（内乾外艮，$\mathbf{b}=(1,1,1;0,0,1)$，$N_{\text{大畜}} = 30 \times 13 = 390$）**：上爻（$p_6 = 13$）老阴动而变阳。注入令牌 $17$ 得初态 $N_0 = 17 \times 30 = 510$，送入上爻变爻门 $\widehat{\mathcal{G}}_{13} = \left(\frac{1}{221}, \frac{13}{17}\right)$。因 $221 \nmid 510$，首项跳过；次项 $510 \times \frac{13}{17} = 30 \times 13 = 390 = N_{\text{大畜}}$，由于 $390$ 不含素因子 $17$，第 2 步起无分数可整除，机器在 $N_{\text{大畜}} = 390$ 处精确停机。
   - **从地天泰（$N_{\text{泰}} = 30$）到地泽临（内兑外坤，$\mathbf{b}=(1,1,0;0,0,0)$，$N_{\text{临}} = 30 / 5 = 6$）**：三爻（$p_3 = 5$）老阳动而变阴。注入令牌 $17$ 得初态 $N_0 = 17 \times 30 = 510$，送入三爻变爻门 $\widehat{\mathcal{G}}_5 = \left(\frac{1}{85}, \frac{5}{17}\right)$。首项 $\frac{1}{85}$ 立即整除：$510 / 85 = 6 = 2 \times 3 = N_{\text{临}}$，令牌消去并在 $6$ 处一步停机。
3. **第二层四门手征旋量的非交换次序检验**：
   在四元数层中，从乾卦基态 $u_{\text{乾}} = g_1 = (1,1,1,1)$ 出发，若先施兑门左乘 $L_{g_2}$ 再施乾门左乘 $L_{g_1}$，与先施 $L_{g_1}$ 再施 $L_{g_2}$，分别得到正交轴旋量 $+\mathbf{i}$ 与 $+\mathbf{j}$；而在第一层交换素数账本中，两次操作对应的素因子乘积完全交换，无法区分先后。
:::

::: {.remark #rem-xuan-ch04-conway-fractran-yijing-literature title="莱布尼茨二进制、康威 FRACTRAN 与四元数非交换易占门的方法论对照"}
将《周易》六十四卦与现代计算理论对接的历史上，1703 年戈特弗里德·莱布尼茨（Gottfried Wilhelm Leibniz）在致白晋（Joachim Bouvet）的信与法兰西科学院论文《论只用 0 与 1 的二进制算术兼论中国古代伏羲图的意义》中，首次将六爻阴阳映射为 6 位二进制整数 $000000_2 \sim 111111_2$（$0 \sim 63$）；1987 年约翰·康威（John H. Conway）在《Open Problems in Communication and Computation》中提出 FRACTRAN，证明仅靠正有理分数乘法与整除测试即可实现全部递归函数计算。本章的双层 $\Omega$-FRACTRAN 模型（MODEL）把这两大传统推向了三维非交换几何代数的新高度：第一层通过哥德尔—康威素数寄存器将莱布尼茨的加法位串提升为六素数阶乘视界 $M_6 = 30{,}030$ 的乘法约数晶格，使错卦互补化为完美倒数对偶 $N \cdot N_{\text{错}} = 30{,}030$；第二层则借助 @thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation 严格验证的非交换双字编码与四元数词序分离定理，证明当六十四卦被还原为 $S^3$ 上的赫维茨有理旋量时，生成元可进一步从 6 个交换素数压缩为 4 个手征四元数门 $\mathfrak{G}_4$，从而令易学变爻同时具备零公理的可执行性与不可抹除的时间因果历史。
:::
