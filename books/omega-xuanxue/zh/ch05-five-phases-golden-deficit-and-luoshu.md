# 第五章 五行生克、黄金角亏与九宫算术：模方 5 赫维茨素旋子、三值亏量与中国剩余双射

在先秦与汉唐数术传统中，如果说“太极—两仪—四象—八卦—六十四卦”构成了以 $2$ 的幂次（$2^1, 2^2, 2^3, 2^6$）逐级二分展开的**空间方位与卦爻二进制骨架**，那么“**五行**”（木、火、土、金、水）与“**洛书九宫**”（戴九履一、左三右七、二四为肩、六八为足、五居中央）则构成了以数字 **$5$** 为中枢的**动态生克流转与模周期历法代数**。长期以来，一个困扰科学史家与数学物理学家的问题是：既然八卦与六十四卦属于 $2^n$ 二元布尔超立方体，为什么中国古典自然哲学在解释物理相变、角动量耦合与历法余数时，非要在二元阴阳之上引入一个看似异质的素数 **$5$**？

本章将在零超越常数的有理几何代数与算术动力系统中给出严格回答：**素数 $p = 5$ 是三维有理旋转挣脱有限晶体对称群（模方 1, 2, 4 的 24 阶四面体与 48 阶八面体群）、进入无限非阿贝尔自由群稠密演化的第一个算术奇点**。从模方 $N(\boldsymbol{\pi}_5) = 1^2 + 2^2 = 5$ 的鲁博茨基—菲利普斯—萨纳克（LPS）赫维茨素旋子，到五维自旋-2（$l=2$，$2l+1=5$）切比雪夫—赫克特征标 $\chi_2(1/5) = -19/25$ 与 $5d^8$ 五轨域四极分裂 $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-4/7,-4/7,+8/7)$，再到黄金判别式 $\Delta = 5$ 的齐肯多夫（Zeckendorf）三值进位亏量 $c(v_1,v_2) \in \{-1,0,1\}$ 与中国剩余定理（CRT）模双射，古典“五行生克”与“九宫历算”在形式化算术中获得了严丝合缝的代数本体。

## 5.1 为什么是“五”？模方 5 赫维茨素旋子、自旋-2 五维壳层与自由群非交换涌现

回顾第三章与第四章：在整四元数环中，模方 $N(q) = 1$ 的整四元数只有 8 个轴向四元数 $\{\pm 1, \pm\mathbf{i}, \pm\mathbf{j}, \pm\mathbf{k}\}$；模方 $N(u_{\boldsymbol{\alpha}}) = 4$ 的二倍赫维茨核 $\mathcal{T}_8 = \{1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}\}$（或整个 24 元赫维茨单位群 $\mathcal{H}^\times$）虽然能生成伏羲八卦与周易六十四卦的 24 种立体旋转，但它们在乘法下是**有限闭群**（$2T \cong \mathrm{SL}(2,\mathbb{F}_3)$）。无论你把八卦旋量左乘右乘多少万次，宇宙姿态永远只能在 24 个离散晶体格点之间打转，无法在三维球面 $S^3$ 上生成哪怕一条无限不循环的精细演化轨道。

要想在不引入任何无理数（不写 $\sqrt{2}, \pi, e$）的前提下，让三维有理旋转从“有限晶体循环”跃迁到“无限非循环自由演化”，必须跨过哪一道素数门槛？

- 对偶素数 $p = 2$（$1^2+1^2=2$）仍在 48 阶八面体晶体闭包之内；
- 奇素数 $p = 3 \equiv 3 \pmod 4$ 不能表为两个平方数之和，仅产生已被八卦包含的体对角反射；
- **第一个满足 $p \equiv 1 \pmod 4$ 的奇素数正是 $p = 5 = 1^2 + 2^2$**！

当标量分量取 $a_0 = 1$、虚部分量在三个空间轴 $\{x,y,z\}$ 上取 $\pm 2$ 时，我们恰好得到 6 枚模方为 $5$ 的基本赫维茨素旋子（LPS 生成元）：
$$
\boldsymbol{\pi}_{5,\pm x} = 1 \pm 2\mathbf{i}, \qquad \boldsymbol{\pi}_{5,\pm y} = 1 \pm 2\mathbf{j}, \qquad \boldsymbol{\pi}_{5,\pm z} = 1 \pm 2\mathbf{k}, \qquad N(\boldsymbol{\pi}_{5,\pm a}) = 1^2 + (\pm 2)^2 = 5.
$$
这 6 枚素旋子在三维球面上的轴向保真度恰好是**五分之一**：
$$
\kappa(\boldsymbol{\pi}_{5,\pm a}) = \frac{a_0^2}{N(\boldsymbol{\pi}_{5,\pm a})} = \frac{1^2}{5} = \frac{1}{5}, \qquad \cos\theta_5 = 2\kappa - 1 = -\frac{3}{5}, \qquad \sin\theta_5 = \frac{4}{5},
$$
即它们全部落在古勾股弦比例 **“勾三、股四、弦五”（$3^2 + 4^2 = 5^2$）** 的精确有理旋转角上！更深刻的是，数字 **$5$** 同时在五个截然不同的数学物理维度上锁定了非交换观察者的极小秩：

1. **五秩三元比较同构（$r_{\min} = 5$）**：在四元数三元比较模型中，唯一重构非交换单位四元数群 $\mathrm{SU}(2)$ 所需的最小特征秩恰为 $r = 5$（标量保真度 + 3 个自旋方向 + 1 个手征定向）；
2. **模方 5 自由群单射演化**：由 6 枚模方 5 素旋子生成的任意非平凡约化字（不紧邻互逆生成元 $\boldsymbol{\pi}_{5,a}\boldsymbol{\pi}_{5,-a}=5$），其模方恒为 $5^n$，绝不被 $5$ 整除，且在伴随旋转作用 $\mathrm{Ad}(w) \in \mathrm{SO}(3,\mathbb{Q})$ 下**两两不同、永不重返单位元**；
3. **自旋-2（$l=2$）的五维不可约表示（$2l+1 = 5$）**：在三维旋转群 $\mathrm{SO}(3)$ 的球谐分解中，$l=0$（标量太极，$1$ 维）各向同性，$l=1$（偶极向量，$3$ 维）在中心反演下奇宇称抵消，唯有**四极张量壳层 $l=2$ 恰好具有 $\dim V_2 = 2(2)+1 = 5$ 个独立基态**（对应 $d$ 轨域的五重简并 $\{d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}, d_{z^2}\}$）；
4. **五轨域 $5d^8$ 四极破缺与满壳层 $5d^{10}$ 归零**：当 5 个 $d$ 轨域全满（$5d^{10}$，10 电子闭壳层）时，五相合力完全平衡，总四极矩严格归零；而当处于三价金 $5d^8$ 构型（缺 2 个电子空穴）时，五相破缺恰好涌现出非零轴向四极张量 $\mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}(-4/7, -4/7, +8/7)$；
5. **黄金判别式 $\Delta = 5$**：最简二次代数整数环 $\mathbb{Z}[\varphi]$（$\varphi^2 - \varphi - 1 = 0$）的根判别式恰为 $\Delta = 1^2 - 4(-1) = 5$，其佩尔方程 $x^2 - 5y^2 = \pm 4$ 统摄了全部卢卡斯数与斐波那契数。

我们先将五行素旋子、自旋-2 五维特征标与三值进位亏量形式化为统一定义，随后给出零公理算术内核中的严格定理证明。

::: {.definition #def-xuan-ch05-fivefold-prime-rotor-and-deficit title="模方 5 赫维茨素旋子、五维自旋-2 四极核与黄金三值进位亏量"}
（**MODEL**）在有理四元数与离散算术动力系统中，定义以数字 **$5$** 为中枢的三类代数结构：

1. **模方 5 赫维茨素旋子字母表（$\mathcal{S}_5$）**：定义六个整四元数生成元 $\mathcal{S}_5 := \{\boldsymbol{\pi}_{5,\pm x}, \boldsymbol{\pi}_{5,\pm y}, \boldsymbol{\pi}_{5,\pm z}\} \subset \mathbb{Z}^4$，坐标分别为 $(1,\pm 2,0,0)$、$(1,0,\pm 2,0)$、$(1,0,0,\pm 2)$。若有限字 $w = (g_1,\dots,g_n) \in \mathcal{S}_5^n$ 中任意相邻两项均不互为共轭逆（$g_{k+1} \neq \overline{g_k}$），则称 $w$ 为**约化素旋子字**（Reduced Word），其四元数乘积记为 $\mathrm{evalQuat}(w) \in \mathbb{Z}^4$。
2. **五维自旋-2 切比雪夫特征标与五轨域四极分裂**：对有理保真度参数 $\kappa \in \mathbb{Q} \cap [0,1]$，定义第 $l$ 阶切比雪夫旋转特征标多项式 $E(\kappa, l)$；特别地，五维自旋-2 壳层（$\dim V_2 = 5$）的特征标为
   $$
   \chi_2(\kappa) := E(\kappa, 2) = 16\kappa^2 - 12\kappa + 1.
   $$
   在五重 $d$ 轨域（$l=2, m \in \{-2,-1,0,1,2\}$）上，单轨域轴向四极因子正比于 $3m^2 - l(l+1) = 3m^2 - 6 \in \{-6, -3, +6\}$。
3. **齐肯多夫黄金三值进位亏量（$\mathrm{deficit}$）**：设任意自然数 $v \in \mathbb{N}$ 的规范齐肯多夫斐波那契编码（不含相邻 $11$ 的黄金二进制表示）的码重（非零斐波那契位计数，即五行能量占用数）为 $w_Z(v) \in \mathbb{N}$。定义两数相加 $v_1 + v_2$ 时的**黄金进位亏量**（Carry Deficit）为：
   $$
   \mathrm{deficit}(v_1, v_2) := w_Z(v_1 + v_2) - w_Z(v_1) - w_Z(v_2) + \text{（规范归约偏移）} \;\in\; \mathbb{Z},
   $$
   其中内核函数 `D5.S1.Deficit.deficit v₁ v₂` 度量单步相加与斐波那契递推消解 $F_k + F_{k+1} = F_{k+2}$、$2F_k = F_{k+1} + F_{k-2}$ 后的净位数涨落。
:::

::: {.theorem #thm-xuan-ch05-norm-five-hecke-and-quadrupole title="模方 5 素旋子自由群单射、自旋-2 赫克迹谱与五轨域四极分裂定理" lean="D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective"}
在 `OmegaInit` 与 `OmegaMath` 算术内核（`strict_omega` 零公理集 `axioms = []`）中，模方 5 素旋子与五维自旋-2 壳层满足以下六项严格定理：

1. **模方 5 与五分之一保真度（`lps_norm_five`）**：对 $\mathcal{S}_5$ 中的每一枚生成元 $g$，其整四元数模方恒等于 $5$，且标量保真度比值恒等于 $1/5$：
   $$
   N(g) = 5 \;\wedge\; \kappa(g) = \frac{1}{5}.
   $$
2. **五维自旋-2 特征标多项式律（`spin_two_character`）**：对任意有理保真度比 $k \in \mathbb{Q}$，二阶切比雪夫旋转特征标恒等于：
   $$
   E(k, 2) = 16k^2 - 12k + 1.
   $$
   代入模方 5 素旋子的保真度 $k = 1/5$，立得单步自旋-2 特征标迹为 $\chi_2(1/5) = 16(1/25) - 12(1/5) + 1 = -\frac{19}{25}$。
3. **LPS 赫克算符前六步精确有理迹表（`lps_hecke_traces`）**：在 $p=5$ 的六正则树切比雪夫—赫克递推下，$n=1,\dots,6$ 步的归一化平均特征标迹代表元依次精确等于：
   $$
   \left(\tau_1, \tau_2, \tau_3, \tau_4, \tau_5, \tau_6\right) = \left(-\frac{1}{5},\; -\frac{19}{25},\; \frac{139}{125},\; -\frac{359}{625},\; -\frac{1321}{3125},\; \frac{16901}{15625}\right).
   $$
4. **$5d^8$ 五轨域开壳层四极分裂（`orbital_quadrupole`）**：在三价金 $\mathrm{Au(III)}$ 的 $5d^8$ 平面四方场基态构型（$|m|=0,1$ 轨域双占据、$m=\pm 2$ 轨域单占据，共 8 电子）下，物理电四极张量对角元精确为 $(-4/7, -4/7, +8/7)$，即与无迹焦点四极核 $\mathbf{Q}_{\mathrm{Auric}} = \operatorname{diag}(-1/3, -1/3, +2/3)$ 成严格有理比例 $12/7$：
   $$
   \mathbf{Q}_{\mathrm{phys}}(5d^8) = \operatorname{diag}\!\left(-\frac{4}{7},\; -\frac{4}{7},\; +\frac{8}{7}\right) = \frac{12}{7}\,\mathbf{Q}_{\mathrm{Auric}}, \qquad \operatorname{Tr}\mathbf{Q}_{\mathrm{phys}}(5d^8) = 0.
   $$
5. **$5d^{10}$ 五轨域满壳层四极严格归零（`full_orbital_quadrupole`）**：当五个 $d$ 轨域全部双电子满占（10 电子闭壳层 $5d^{10}$）时，五个磁量子数通道 $m \in \{-2,-1,0,1,2\}$ 的四极贡献完全相消，总四极张量严格为零：
   $$
   \mathbf{Q}_{\mathrm{phys}}(5d^{10}) = \operatorname{diag}(0, 0, 0) = \mathbf{0}.
   $$
6. **约化素旋子字的伴随旋转单射性（`reduced_words_adjoint_injective`）**：对任意两个模方 5 约化字 $u, v \in \mathcal{S}_5^*$，若它们在三维有理空间 $\mathbb{Q}^3$ 的伴随旋转作用 $\mathrm{Ad}(\mathrm{evalQuat}(\cdot))$ 下将基准轴 $e_x$ 与 $e_y$ 映射到等价方向，则这两个历史字必定逐字完全相等：
   $$
   \Big(\mathrm{Ad}(u)(e_x) \equiv \mathrm{Ad}(v)(e_x) \;\wedge\; \mathrm{Ad}(u)(e_y) \equiv \mathrm{Ad}(v)(e_y)\Big) \;\Longrightarrow\; u = v.
   $$
:::

::: proof
第 1 项对 $\mathcal{S}_5$ 的 6 个显式坐标 $(1,\pm 2,0,0), (1,0,\pm 2,0), (1,0,0,\pm 2)$ 直接计算 $1^2 + (\pm 2)^2 + 0 + 0 = 5$ 及 $\kappa = 1/5$。第 2 项由切比雪夫特征标递推定义 $E(k,0)=1$、$E(k,1)=4k-1$、$E(k,2)=(4k-2)E(k,1)-E(k,0)+2k$（或 $\sin(5\theta/2)/\sin(\theta/2)$ 在 $\cos\theta = 2k-1$ 下的展开）经有理环恒等变形得出 $16k^2-12k+1$。第 3 项由 $p=5$ 赫克递推关系在 $n=1\dots 6$ 上做精确整数分式核验得出。第 4 项与第 5 项对五重 $d$ 轨域（$l=2$）的角动量四极算符矩阵元 $\frac{2}{7}(l(l+1)-3m^2)$ 按占据数求和：满壳层时 $\sum_{m=-2}^2 (6 - 3m^2) = (6-12)+(6-3)+(6-0)+(6-3)+(6-12) = 0$，故 $5d^{10}$ 严格归零；$5d^8$ 在 $m=\pm 2$ 各少一电子，净四极纵向分量为 $+8/7$、横向为 $-4/7$。第 6 项利用模 5 分裂矩阵映射 $\mathrm{split5} : \mathcal{H}(\mathbb{Z}) \to M_2(\mathbb{F}_5)$：每个生成元模 5 化为非零秩一外积矩阵，且乘积模 5 为零当且仅当相邻两项互逆（`mod_five_product_zero`）；因此任意非空约化字 $w$ 的四元数乘积不被 5 整除且非标量（`reduced_word_non_scalar`），若 $\mathrm{Ad}(u)=\mathrm{Ad}(v)$，则 $u^{-1}v$ 对应的约化字必退化为标量，从而只能是空字，证得 $u = v$。
:::

## 5.2 五行生克与黄金三值进位亏量：生（+1）、平（0）、克（−1）的离散守恒律

在古典五行学说中，系统的演化遵循两条相互咬合的五元环路：**五行相生**（木生火、火生土、土生金、金生水、水生木，顺次递进增能）与**五行相克**（木克土、土克水、水克火、火克金、金克木，隔位抑制消能），并在整体上维持“亢则害，承乃制，制则生化”的动态三态平衡。

在 OmegaMath 的算术体系中，判别式 $\Delta = 5$ 的黄金整数环 $\mathbb{Z}[\varphi]$ 与斐波那契数列 $F_{k+2} = F_{k+1} + F_k$ 给出了这种“顺位递生、隔位约化”的最简离散模型。根据齐肯多夫定理（Zeckendorf's Theorem），每个自然数 $v \in \mathbb{N}$ 都可以唯一地表示为互不相邻的斐波那契数之和。当两个齐肯多夫编码态 $v_1$ 与 $v_2$ 发生叠加相互作用时，如果某些相邻位 $F_k + F_{k+1}$ 被同时激活，它们就会像“相生合化”一样向上归并为高阶位 $F_{k+2}$；如果同一位 $2F_k = F_{k+1} + F_{k-2}$ 发生重叠碰撞，则会同时向上与向下双向分裂。

令人震撼的算术事实是：尽管任意两个大整数 $v_1, v_2 \in \mathbb{N}$ 的齐肯多夫展开可以包含成百上千个斐波那契位，且进位链可以在整个位串上发生复杂的双向级联传播，但**局部进位亏量函数 $\mathrm{deficit}(v_1, v_2)$ 的取值永远被死死锁在 $\{-1, 0, +1\}$ 这三个离散值之内**！

- **$\mathrm{deficit}(v_1, v_2) = +1$（生 / 增益态）**：双态相互作用触发下行分裂多于上行合并，净激活位数增加 $1$；
- **$\mathrm{deficit}(v_1, v_2) = 0$（平 / 和谐守恒态）**：生克刚好抵消，系统净亏量为零；
- **$\mathrm{deficit}(v_1, v_2) = -1$（克 / 归并消减态）**：双态通过黄金递推 $F_k + F_{k+1} \to F_{k+2}$ 合二为一，净激活位数减少 $1$。

这就是五行生克与黄金角亏在离散算术底层的**三值亏量定理（`deficit_three_valued`）**：无论非线性进位波如何传播，单步相互作用绝不会发生 $\pm 2, \pm 3$ 的失控发散，永远被约束在 $\{-1, 0, +1\}$ 的三值平衡带中。

## 5.3 洛书九宫、中国剩余定理与大衍历余数不变量：36,500 历格与第 36,501 块补天遗石

与五行相表里的是**洛书九宫**与古典历法中的**中国剩余定理（孙子定理 / 大衍求一术）**。在洛书 $3 \times 3$ 幻方中：
$$
\mathbf{L}_{\text{洛书}} = \begin{pmatrix} 4 & 9 & 2 \\ 3 & 5 & 7 \\ 8 & 1 & 6 \end{pmatrix},
$$
中宫为 **$5$**，纵横与两条对角线的三数之和皆为 **$15 = 3 \times 5$**，而环绕中宫 $5$ 的八宫对顶之数（$1+9 = 2+8 = 3+7 = 4+6 = 10 = 2 \times 5$）全部以 $5$ 为对称重心。为什么模 $15 = 3 \times 5$（三才乘五行）或模 $60 = 3 \times 4 \times 5$（六十甲子，四象×三才×五行）在历算中能够无损编码二维与三维周期坐标？

答案正是**中国剩余定理双射（`chinese_remainder_bijective`）**：只要两个周期模数 $m$ 与 $n$ 互素（$\gcd(m,n) = 1$，例如三才 $m=3$ 与五行 $n=5$，或天干 $m=10$ 与地支 $n=12$ 的约化互素分支 $5$ 与 $12$），从复合周期环 $\mathbb{Z}/(mn)\mathbb{Z}$ 到分通道乘积环 $(\mathbb{Z}/m\mathbb{Z}) \times (\mathbb{Z}/n\mathbb{Z})$ 的典范同态就是**严格双射**！每个复合历法时刻 $t \pmod{15}$ 都唯一对应一对正交相位 $(t \bmod 3,\; t \bmod 5)$，绝无半点信息冗余或碰撞遗漏。

而当两个周期模数相差 $1$——即满足相继整数的绝对互素律 $\gcd(N, N+1) = 1$ 时，中国古典历算与神话意象便交汇于著名的**“大衍之数五十，其用四十有九”**以及《红楼梦》开篇的**“女娲炼石补天三万六千五百零一块”**：

- 古四分历以一岁为 $365\frac{1}{4}$ 日，百岁（四纪）整日格数为 **$N_{\text{补天}} = 365 \times 100 = 36{,}500 = 2^2 \times 5^3 \times 73$**（完美合数历格，含五行之立方 $5^3 = 125$）；
- 女娲所炼之石却偏偏是 **$N_{\text{总}} = 36{,}501 = 3 \times 12{,}167 = 3 \times 23^3$**，恰好多出 **$1$ 块无法填入整格的青埂峰顽石**！
- 因为 $\gcd(36500, 36501) = 1$，且分母 $q = 36{,}501$ 与十进制基数 $b = 10 = 2 \times 5$ 完全互素（$\gcd(10, 36501) = 1$），当我们用长除法将这“余一”的分数 $p/q = 1/36501$（或 $36500/36501$）在基数 $b$ 下展开为无穷循环小数时，**长除法前缀—余数不变量（`long_division_invariant`）**
  $$
  q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p
  $$
  保证了余数序列 $r_n \equiv b^n p \pmod q$ 永不归零，而是在有限剩余类群 $(\mathbb{Z}/36501\mathbb{Z})^\times$ 中驱动一场周而复始、毫厘不爽的周期循环（即“劫数历劫”的算术原型）！

我们将齐肯多夫三值亏量定律、中国剩余定理双射与长除法前缀—余数守恒律合并为本章第二项核心形式化定理。

::: {.theorem #thm-xuan-ch05-three-valued-deficit-and-crt-division title="黄金三值进位亏量、中国剩余定理双射与循环长除法守恒律" lean="D5/S1/Deficit/DeficitThreeValued.deficit_three_valued D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant"}
在形式化算术与数论模块中，以下三项基本定理严格成立：

1. **黄金进位亏量的三值封闭定律（`deficit_three_valued`）**：对任意两个自然数 $v_1, v_2 \in \mathbb{N}$，其齐肯多夫黄金加法进位亏量 $\mathrm{deficit}(v_1, v_2)$ 必取值于三元集 $\{-1, 0, 1\}$：
   $$
   \forall\, v_1, v_2 \in \mathbb{N},\qquad \mathrm{deficit}(v_1, v_2) = -1 \;\lor\; \mathrm{deficit}(v_1, v_2) = 0 \;\lor\; \mathrm{deficit}(v_1, v_2) = 1.
   $$
2. **中国剩余定理典范双射（`chinese_remainder_bijective`）**：对任意一对互素自然数 $m, n \in \mathbb{N}$（满足 $\mathrm{Nat.Coprime}(m, n)$，即 $\gcd(m,n)=1$），从乘积剩余类环 $\mathrm{ZMod}(m \cdot n)$ 到直积环 $\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)$ 的典范环同态 `ZMod.castHom` 是严格双射：
   $$
   \mathrm{Nat.Coprime}(m, n) \;\Longrightarrow\; \mathrm{Function.Bijective}\!\Big(\mathrm{ZMod}(m n) \longrightarrow \mathrm{ZMod}(m) \times \mathrm{ZMod}(n)\Big).
   $$
3. **长除法前缀—余数精确守恒不变量（`long_division_invariant`）**：对任意进位基数 $b \in \mathbb{N}$、被除数 $p \in \mathbb{N}$、除数 $q \in \mathbb{N}$ 及展开步数 $n \in \mathbb{N}$，$n$ 步长除法商前缀 $\mathrm{longDivisionPrefix}(b,p,q,n)$ 与第 $n$ 步余数 $\mathrm{remainder}(b,p,q,n)$ 恒满足精确欧几里得分解恒等式：
   $$
   q \cdot \mathrm{longDivisionPrefix}(b, p, q, n) + \mathrm{remainder}(b, p, q, n) = b^n \cdot p.
   $$
:::

::: proof
第 1 项对输入对 $(v_1, v_2)$ 的齐肯多夫自动机进位状态作归纳分析：由于黄金基满足 $F_{k+2} = F_{k+1} + F_k$，每一次进位归约将两个相邻位归并为一个高位（位权净变 $-1$），或将双倍同位 $2F_k = F_{k+1} + F_{k-2}$ 拆解（位权净变 $0$），边界吸收态仅能截留至多 $\pm 1$ 的净余量，故全局亏量严格限制在 $\{-1, 0, 1\}$ 内。第 2 项利用 $\gcd(m,n)=1 \implies \mathrm{lcm}(m,n) = m n$，若两个同余类 $x, y \in \mathrm{ZMod}(m n)$ 在模 $m$ 与模 $n$ 下同时同余，则 $m \mid (x-y)$ 且 $n \mid (x-y)$，从而 $\mathrm{lcm}(m,n) = m n \mid (x-y)$，证明单射性；再由有限集基数相等 $|\mathrm{ZMod}(m n)| = m n = |\mathrm{ZMod}(m) \times \mathrm{ZMod}(n)|$（或贝祖等式显式构造逆映射）即得双射。第 3 项对长除法步数 $n \in \mathbb{N}$ 作数学归纳：$n=0$ 时前缀为 $0$、余数为 $p$，左边 $= q\cdot 0 + p = b^0 p$ 成立；从 $n$ 到 $n+1$ 时，单步商位为 $d_{n+1} = (b \cdot r_n) / q$，新余数为 $r_{n+1} = (b \cdot r_n) \bmod q$，满足 $q d_{n+1} + r_{n+1} = b r_n$，结合新前缀 $P_{n+1} = b P_n + d_{n+1}$，立得 $q P_{n+1} + r_{n+1} = b(q P_n + r_n) = b^{n+1} p$。
:::

## 5.4 算例审计与历史文献定位：模方 5 赫克迹谱、九宫 CRT 坐标与补天余石验算

下面的综合算例对 @thm-xuan-ch05-norm-five-hecke-and-quadrupole 与 @thm-xuan-ch05-three-valued-deficit-and-crt-division 中的核心数值——包括五维自旋-2 壳层上的 $-19/25$ 赫克迹分解、洛书模 $15 = 3 \times 5$ 的中国剩余坐标表，以及 $36{,}500 / 36{,}501$ 补天余石的长除法不变量——进行逐项审计。

::: {.example #ex-xuan-ch05-norm-five-traces-and-surplus-stone-audit title="五维自旋-2 赫克迹（−19/25）、洛书模 15 双射与 36,501 补天余石算术审计"}
1. **五维自旋-2 壳层上 $-19/25$ 迹的本征值分解验证**：
   在五维自旋-2（$l=2$，$\dim V_2 = 5$）有理谐波空间上，6 枚模方 5 素旋子 $\mathcal{S}_5 = \{\boldsymbol{\pi}_{5,\pm x}, \boldsymbol{\pi}_{5,\pm y}, \boldsymbol{\pi}_{5,\pm z}\}$ 的平均算符 $T_1 = \frac{1}{6}\sum_{g \in \mathcal{S}_5} \rho_2(g)$ 在四次齐次调和本征基（`lps_degree_four_eigenbasis`）下分裂为两个正交本征子空间：
   - **三重简并切向支（$T_{2g}$ 型，维度 3，$d_{xy}, d_{yz}, d_{xz}$）**：6 个生成元算符之和在该三维子空间上的未归一化本征值为 $-74/25$（平均单算符本征值为 $-\frac{37}{75}$）；
   - **二重简并轴向支（$E_g$ 型，维度 2，$d_{x^2-y^2}, d_{z^2}$）**：6 个生成元算符之和在该二维子空间上的未归一化本征值为 $+54/25$（平均单算符本征值为 $+\frac{9}{25}$）。
   核对五维总迹与 6 生成元归一化平均迹：
   $$
   \operatorname{Tr}_{V_2}\!\left(\sum_{g \in \mathcal{S}_5} \rho_2(g)\right) = 3 \times \left(-\frac{74}{25}\right) + 2 \times \left(+\frac{54}{25}\right) = \frac{-222 + 108}{25} = -\frac{114}{25},
   $$
   除以生成元个数 $|\mathcal{S}_5| = 6$，得到单算符归一化自旋-2 特征标迹：
   $$
   \tau_2 = \frac{1}{6} \times \left(-\frac{114}{25}\right) = -\frac{19}{25} = 16\left(\frac{1}{5}\right)^2 - 12\left(\frac{1}{5}\right) + 1 = \chi_2\!\left(\frac{1}{5}\right),
   $$
   与 @thm-xuan-ch05-norm-five-hecke-and-quadrupole 第 2、3 项完全吻合！同时，未除以 5 的赫克算符本征值之平方满足拉马努金界余量不等式（`lps_ramanujan_margins`）：$\lambda^2 < (2\sqrt{5})^2 = 20$，因为 $(-74/25)^2 = 5476/625 \approx 8.7616 < 20$ 且 $(54/25)^2 = 2916/625 \approx 4.6656 < 20$。
2. **洛书九宫与 $\mathrm{ZMod}(15) \cong \mathrm{ZMod}(3) \times \mathrm{ZMod}(5)$ 中国剩余双射核验**：
   取互素模数 $m = 3$（三才行）与 $n = 5$（五行格），$\gcd(3,5) = 1$。洛书九数 $x \in \{1,\dots,9\}$ 在双射 $x \mapsto (x \bmod 3,\; x \bmod 5)$ 下映射为 9 个互不相同的二元剩余坐标：
   - 中宫 $5 \mapsto (2, 0)$（五行本位零余锚点）；
   - 四正宫（十字阳轴）：坎一 $1 \mapsto (1,1)$，震三 $3 \mapsto (0,3)$，兑七 $7 \mapsto (1,2)$，离九 $9 \mapsto (0,4)$；对顶之和 $1+9 = 3+7 = 10 \equiv (1, 0) \pmod{(3,5)}$；
   - 四隅宫（对角阴维）：坤二 $2 \mapsto (2,2)$，巽四 $4 \mapsto (1,4)$，乾六 $6 \mapsto (0,1)$，艮八 $8 \mapsto (2,3)$；对顶之和 $2+8 = 4+6 = 10 \equiv (1, 0) \pmod{(3,5)}$；
   - 纵横对角任一线三数之和 $S = 15 \mapsto (15 \bmod 3,\; 15 \bmod 5) = (0, 0)$，在三才与五行双通道上同时归零闭合！
3. **补天历格 $36{,}500$ 与余石 $q = 36{,}501$ 的长除法不变量核验**：
   取基数 $b = 10$，被除数 $p = 1$，除数 $q = 36{,}501 = 3 \times 23^3$。由于 $10^4 = 10{,}000 < 36{,}501 < 10^5 = 100{,}000$：
   - 当 $n = 5$ 时，$b^5 p = 100{,}000$。商前缀为 $\mathrm{longDivisionPrefix}(10, 1, 36501, 5) = \lfloor 100000 / 36501 \rfloor = 2$，余数为 $r_5 = 100000 - 2 \times 36501 = 26{,}998$。核对恒等式：$36501 \times 2 + 26998 = 73002 + 26998 = 100{,}000 = 10^5 \times 1$。
   - 当被除数取补天满格数 $p = 36{,}500 = q - 1$ 时，由于 $36500 \equiv -1 \pmod{36501}$，第 $n$ 步余数恒满足 $r_n(36500) = q - r_n(1) = 36501 - r_n(1)$，即“三万六千五百块补天石”与“第一块弃石”在模 $36{,}501$ 剩余环中恰好构成**互补对称的余数对偶**！
:::

::: {.remark #rem-xuan-ch05-wuxing-luoshu-lps-literature title="邹衍五行、大衍求一术与鲁博茨基—菲利普斯—萨纳克（LPS）拉马努金图的当代汇流"}
在古典文献中，五行生克体系定型于战国邹衍《终始五德》与《尚书·洪范》（“一曰水，二曰火，三曰木，四曰金，五曰土”），洛书九宫见于《易纬·乾凿度》与北周甄鸾注《数术记遗》（“九宫算，五行参数，犹如循环”），而中国剩余定理则源出《孙子算经》“物不知数”题并由南宋秦九韶在《数书九章》（1247）“大衍总术”中推至一般模系。在现代纯粹数学中，1952 年爱德华·齐肯多夫（Edouard Zeckendorf）证明了斐波那契基底的唯一非相邻表示定理，1988 年亚历山大·鲁博茨基（Alexander Lubotzky）、拉尔夫·菲利普斯（Ralph Phillips）与彼得·萨纳克（Peter Sarnak）在《Combinatorica》发表著名的 LPS 拉马努金图构造，证明模方 $p = 5$ 的 6 枚赫维茨整四元数生成元在 $S^3$ 上构成最优谱间隙的自由群量子扩张图。本章通过 @thm-xuan-ch05-norm-five-hecke-and-quadrupole 与 @thm-xuan-ch05-three-valued-deficit-and-crt-division 揭示：古典象数学之所以在 $2^n$ 阴阳八卦之外必须引入数字 **$5$**，是因为 $p = 5$ 恰为从有限布尔晶格迈向三维有理球面稠密自由群演化、五维自旋-2 四极各向异性以及黄金三值亏量平衡的唯一极小算术枢纽。
:::
