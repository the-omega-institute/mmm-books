# 4.1 十天干与十二地支：同奇偶耦合轨道、斜积最小周期与旬空结构

在[第四章导论](ch04-sexagenary-periods-and-residues.md)中，我们提出了古典干支历法最核心的代数特征：**十天干**（$\mathbb{Z}/10\mathbb{Z}$）与**十二地支**（$\mathbb{Z}/12\mathbb{Z}$）的笛卡尔积共有 $10 \times 12 = 120$ 个有序对，但同步步进算子 $T(s, b) = (s+1 \bmod 10,\; b+1 \bmod 12)$ 从原点“甲子” $(0, 0)$ 出发，却严格只遍历其中 $60$ 个同奇偶状态（即指数为 $2$ 的子群 $\mathcal{G}_{60}$），并在每一旬（$10$ 步天干周期）末尾产生恰好 $2$ 个轮空地支——此即传统历算、六爻纳甲与奇门遁甲中著名的**“旬空（空亡）”**结构。

本节将天干地支耦合置于有限循环群直积、挠群同态刚性（Torsion-Free Homomorphism Rigidity）与模矩阵周期回归理论的严格框架下：首先分析 $\mathbb{Z}/10\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$ 与 $\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ 的二进奇偶同余守恒 $s \equiv b \pmod 2$；其次结合 Lean 4 形式化定理证明典范步进生成元在 $m=10$ 与 $m=12$ 下的精确周期、有限循环历法群向无挠单向时间轴的同态零化刚性，以及模周期序列的全局周期性与初态回归时间的等价定律；最后给出六甲旬空位移算子与 $120$ 态双轨道陪集分解的完整手算审计。

---

## 4.1.1 十干十二支的内部群分解、奇偶差商映射与六甲旬空算子

为什么天干取十、地支取十二？从第三章与前两章的代数结构来看：

- **十天干 $\mathbb{Z}/10\mathbb{Z}$** 是**阴阳两仪**（$\mathbb{Z}/2\mathbb{Z}$）与**五行生克**（$\mathbb{Z}/5\mathbb{Z}$）的直积扩张 $\mathbb{Z}/10\mathbb{Z} \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$：甲乙属木（阳木 $0$、阴木 $1$）、丙丁属火（阳火 $2$、阴火 $3$）、戊己属土（阳土 $4$、阴土 $5$）、庚辛属金（阳金 $6$、阴金 $7$）、壬癸属水（阳水 $8$、阴水 $9$）。
- **十二地支 $\mathbb{Z}/12\mathbb{Z}$** 是**四时四象**（$\mathbb{Z}/4\mathbb{Z}$）与**孟仲季三才**（$\mathbb{Z}/3\mathbb{Z}$）的直积扩张 $\mathbb{Z}/12\mathbb{Z} \cong \mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$，同时包含一个二阶奇偶商群 $\mathbb{Z}/12\mathbb{Z} \twoheadrightarrow \mathbb{Z}/2\mathbb{Z}$。

当两个系统以相同节拍 $+1$ 同步推进时，它们共享的最大公约数因子 $\gcd(10, 12) = 2$ 充当了横跨天干与地支的**阴阳宇称锁（Parity Lock）**。

::: {.definition #def-xuan-ch04-s01-ganzhi-parity-subgroup-and-xunkong title="天干地支乘积空间、奇偶守恒子群 G₆₀、最小公倍周期与旬空映射"}
（**MODEL**）在天干循环群 $\mathbb{Z}/10\mathbb{Z}$ 与地支循环群 $\mathbb{Z}/12\mathbb{Z}$ 的直积群 $G_{120} := (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ 上，定义以下四组历法代数对象：

1. **同步日步生成元与最小公倍回归周期**：定义单位同步步进元 $\gamma := (1 \bmod 10,\; 1 \bmod 12) \in G_{120}$。对任意时间步 $t \in \mathbb{N}$，第 $t$ 步状态为 $\gamma_t = (t \bmod 10,\; t \bmod 12)$，其同时回归原点 $(0, 0)$ 的充要条件为 $10 \mid t$ 且 $12 \mid t$，故最小正回归周期为
   $$
   T_{\min} = \operatorname{lcm}(10, 12) = \frac{10 \times 12}{\gcd(10, 12)} = \frac{120}{2} = 60.
   $$
2. **奇偶差商同态与六十甲子合法子群（$\mathcal{G}_{60}$）**：定义奇偶差映射 $\pi_2 : G_{120} \to \mathbb{Z}/2\mathbb{Z},\; (s, b) \mapsto (b - s) \bmod 2$。其核（Kernel）即为指数 $[G_{120} : \mathcal{G}_{60}] = 2$ 的**六十甲子同奇偶子群**：
   $$
   \mathcal{G}_{60} := \ker(\pi_2) = \bigl\{(s, b) \in (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z}) \;\big|\; s \equiv b \pmod 2\bigr\}, \qquad |\mathcal{G}_{60}| = 60,
   $$
   而其非平凡陪集 $\mathcal{G}_{60}^{\mathrm{odd}} := \pi_2^{-1}(\{1\}) = \{(s, b) \mid s \not\equiv b \pmod 2\}$ 则包含全部 $60$ 个被奇偶守恒律排除的“阴阳失配禁戒态”（如甲丑 $(0,1)$、乙子 $(1,0)$ 等）。
3. **六甲旬分解与旬空（空亡）二支映射（`xunkong`）**：将甲子轨道 $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$ 按天干周期 $p = 10$ 划分为 $6$ 旬（旬序 $u \in \{0, 1, 2, 3, 4, 5\}$，旬内天干相位 $s \in \{0, \dots, 9\}$，时刻 $t = 10u + s$）。第 $u$ 旬的**旬首（甲日）地支**为 $b_{\mathrm{head}}(u) := 10u \equiv -2u \pmod{12}$；该旬 $10$ 日所遍历的地支集为 $\{(-2u + s) \bmod 12 \mid 0 \le s \le 9\}$，而在该旬内未被任何天干配对的两个互补地支定义为第 $u$ 旬的**旬空（空亡）二支**：
   $$
   \operatorname{Xunkong}(u) := \bigl\{\,(-2u + 10) \bmod 12,\; (-2u + 11) \bmod 12\,\bigr\} = \bigl\{\,(-2u - 2) \bmod 12,\; (-2u - 1) \bmod 12\,\bigr\}.
   $$
4. **模周期动力系统的回归点判据（`IsPeriodicPt`）**：对状态空间上的演化步进映射 $F : X \to X$、初始状态 $x_0 \in X$ 及正步数 $k \in \mathbb{N}$，若 $F^{[k]}(x_0) = x_0$，则称 $x_0$ 以 $k$ 为回归周期（$\operatorname{Function.IsPeriodicPt}\,F\,k\,x_0$）。
:::

---

## 4.1.2 循环生成元阶、循环群无挠同态刚性与周期回归等价定理

在建立干支耦合的严格理论时，我们需要在 Lean 4 中锚定三个基础代数事实：第一，天干生成元 $(1 \in \mathbb{Z}/10\mathbb{Z})$ 与地支生成元 $(1 \in \mathbb{Z}/12\mathbb{Z})$ 的精确阶分别为 $10$ 与 $12$；第二，任何试图把有限循环历法群 $\mathbb{Z}/n\mathbb{Z}$（如地支 $\mathbb{Z}/12\mathbb{Z}$ 或甲子 $\mathbb{Z}/60\mathbb{Z}$）通过保持加法的群同态直接嵌入单向无挠线性时间轴（如整数 $\mathbb{Z}$、有理数 $\mathbb{Q}$ 或实数 $\mathbb{R}$）的映射必然恒等于零（即循环历法时间与线性无挠时间之间不存在非平凡线性同态，必须通过商投影或非同态截断连接）；第三，在模 $n$ 递推动力系统中，全局序列以 $k$ 为周期当且仅当 $k$ 是初态序对的精确回归步数。

::: {.theorem #thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity lean="D5/S3/FiniteGroups/CyclicPrimePowerAction.generator_order D5/S3/Arith/Congruence/CyclicTorsionFreeHomRigidity.zmod_hom_to_torsion_free_eq_zero" title="循环步进生成元精确阶定理与有限循环群向无挠群的同态零化刚性定理"}
在模块 `CyclicPrimePowerAction` 与 `CyclicTorsionFreeHomRigidity` 中，有限循环历法群满足以下两条严格定理：

1. **天干与地支生成元的精确周期阶（`generator_order`）**：对任意自然数模数 $m \in \mathbb{N}$，乘法循环群 $\operatorname{Cyclic}(m) = \operatorname{Multiplicative}(\operatorname{ZMod}\,m)$ 的典范单位步进生成元 $\operatorname{generator}(m) = \operatorname{ofAdd}(1)$ 的精确阶恒等于 $m$：
   $$
   \forall m \in \mathbb{N}, \qquad \operatorname{orderOf}\bigl(\operatorname{generator}(m)\bigr) = m.
   $$
   特化于 $m = 10$ 与 $m = 12$，十天干单步生成元与十二地支单步生成元的最小正周期分别精确等于 $10$ 与 $12$。
2. **有限循环群向无挠交换幺半群的同态零化刚性（`zmod_hom_to_torsion_free_eq_zero`）**：设模数 $n \neq 0$，且 $A$ 为任意加法无挠交换幺半群（$[\operatorname{AddCommMonoid}\,A]$ 且 $[\operatorname{IsAddTorsionFree}\,A]$，例如单向累积时间轴 $\mathbb{N}$、$\mathbb{Z}$ 或 $\mathbb{R}$）。则从模 $n$ 循环加群 $\operatorname{ZMod}\,n$ 到 $A$ 的任意加法同态 $f : \operatorname{ZMod}\,n \to_+ A$ 必恒等于零同态：
   $$
   \forall n \neq 0, \quad \forall f : \operatorname{ZMod}\,n \to_+ A, \qquad f = 0 \quad \bigl(\forall x \in \operatorname{ZMod}\,n,\; f(x) = 0_A\bigr).
   $$
:::

::: {.proof}
第 (1) 款在 `generator_order` 中直接由模 $m$ 加群单位元 $1 \in \operatorname{ZMod}\,m$ 的加法阶恒等式 `ZMod.addOrderOf_one m` 证毕。第 (2) 款在 `zmod_hom_to_torsion_free_eq_zero` 中：对任意相位 $x \in \operatorname{ZMod}\,n$，在模 $n$ 循环群中有特征倍乘恒等式 $n \cdot x = 0$（`ZModModule.char_nsmul_eq_zero n x`）。将加法同态 $f$ 作用于该式两端，由同态保持倍乘（`map_nsmul`）与零元（`map_zero`）得 $n \cdot f(x) = f(n \cdot x) = f(0) = 0_A$。因为目标空间 $A$ 是加法无挠的（`IsAddTorsionFree A`）且 $n \neq 0$，由无挠消去律 `nsmul_eq_zero_iff_right hn` 立即导出 $f(x) = 0_A$，故 $f = 0$。完整证明由 Lean 内核检查。
:::

定理 [@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity]（第 (2) 款）揭示了一个深刻的历法哲学与数学事实：为什么古典历法必须将“上元积年”（无挠线性累计年数 $\mathbb{Z}$）与“六十甲子纪年”（有限挠群 $\operatorname{ZMod}\,60$）明确区分？因为单向商同态 $\mathbb{Z} \twoheadrightarrow \operatorname{ZMod}\,60$ 是满射，但反方向的任何保持加法的同态 $\operatorname{ZMod}\,60 \to_+ \mathbb{Z}$ 都因 `zmod_hom_to_torsion_free_eq_zero` 而强制坍缩为零！换言之，仅凭模 $60$ 的循环干支读数，不可能线性同态地反推出绝对历史纪年，除非额外给定所在的“元／纪／蔀／旬”商坐标。

天干与地支各自的周期已由生成元阶锁定。把两者并排同步推进，即在乘积空间上作用 $g_{10} \times g_{12}$，回归问题就变成计数问题：走 $t$ 步后有多少个干支对回到原位？下面的定理说明，乘积映射的 $t$ 步不动点数等于两个因子各自 $t$ 步不动点数之积。

::: {.theorem #thm-xuan-ch04-s01-product-fixed-point-count lean="D5/S1/Dynamics/PeriodicOrbits/ProductClosure.fixed_count_prodMap" title="乘积动力系统不动点计数的乘法律"}
设 $X, Y$ 为有限类型，$f : X \to X$、$g : Y \to Y$，并记 $\operatorname{fixedCount}(h, n) := \#\{z \mid h^{[n]}(z) = z\}$。则对一切 $n \in \mathbb{N}$，

$$
\operatorname{fixedCount}\bigl(\operatorname{Prod.map}(f, g),\, n\bigr) = \operatorname{fixedCount}(f, n) \cdot \operatorname{fixedCount}(g, n).
$$
:::

::: {.proof}
乘积映射的 $n$ 次迭代按分量作用，故 $(x, y)$ 被 $\operatorname{Prod.map}(f, g)^{[n]}$ 固定，当且仅当 $x$ 被 $f^{[n]}$ 固定且 $y$ 被 $g^{[n]}$ 固定。这给出乘积映射 $n$ 步不动点集与两个因子 $n$ 步不动点集之积之间的显式双射，两边计数即得乘法律。完整证明由 Lean 内核检查。
:::

把定理用于 $f = g_{10}$、$g = g_{12}$（各自加 $1$）：$g_{10}^{[t]}$ 在 $\mathbb{Z}/10\mathbb{Z}$ 上的不动点数在 $10 \mid t$ 时为 $10$、否则为 $0$，地支同理。于是同步步进的 $t$ 步不动点数为 $120$（当 $60 \mid t$）或 $0$（其余情形），全部 $120$ 个干支对同时以 $60$ 为最小回归周期（`手工推导`）。

接下来，我们进一步考察模 $n$ 平面 $\operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$ 上斐波那契二元状态步进的周期回归定律。它不是干支步进本身，而是“整体周期由单个初态的回归时间决定”这一原理的另一个已形式化实例。

::: {.theorem #thm-xuan-ch04-s01-periodic-return-and-companion-order lean="D5/S3/Arith/PisanoMatrixBridge.period_iff_return D5/S3/Arith/PisanoMatrixBridge.pisanoPeriod_eq_matrix_order" title="模算术序列全局周期与二元状态初态回归等价律及伴随矩阵群阶定理"}
在模算术周期动力学模块 `PisanoMatrixBridge` 中，设模数 $n \in \mathbb{N}$，二元状态步进映射为斐波那契步进 $\operatorname{step} : \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n \to \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$，$\operatorname{step}(a, b) = (b,\, a + b)$，以下两条定理成立：

1. **全局平移周期性与初态二元回归等价定理（`period_iff_return`）**：对任意自然数模数 $n$ 与步数 $k \in \mathbb{N}$，斐波那契数列模 $n$ 在所有时刻 $m \in \mathbb{N}$ 上满足全局 $k$-周期同余 $\operatorname{fib}(m + k) \bmod n = \operatorname{fib}(m) \bmod n$，当且仅当步数 $k$ 是初态序对 $(0, 1) \in \operatorname{ZMod}\,n \times \operatorname{ZMod}\,n$ 在状态步进映射 $\operatorname{step}$ 下的周期回归点：
   $$
   \bigl(\forall m \in \mathbb{N},\; \operatorname{fib}(m + k) \bmod n = \operatorname{fib}(m) \bmod n\bigr) \;\Longleftrightarrow\; \operatorname{Function.IsPeriodicPt}\bigl(\operatorname{step},\, k,\, (0, 1)\bigr).
   $$
2. **最小模周期与二维伴随矩阵乘法群阶恒等式（`pisanoPeriod_eq_matrix_order`）**：对任意模数 $n > 1$，斐波那契数列模 $n$ 的最小正周期（皮萨诺周期） $\operatorname{pisanoPeriod}(n)$ 精确等于二维伴随生成矩阵 $Q = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} \in \operatorname{Matrix}(\operatorname{Fin}\,2, \operatorname{Fin}\,2, \operatorname{ZMod}\,n)$ 的乘法阶：
   $$
   \forall n > 1, \qquad \operatorname{pisanoPeriod}(n) = \operatorname{orderOf}\!\begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix}.
   $$
:::

::: {.proof}
第 (1) 款在 `period_iff_return` 中：首先由引理 `iterate_fib` 证明二元步进映射的第 $k$ 次迭代满足 $\operatorname{step}^{[k]}(0, 1) = (\operatorname{fib}(k) \bmod n,\, \operatorname{fib}(k+1) \bmod n)$。正向若对一切 $m$ 有 $\operatorname{fib}(m+k) \equiv \operatorname{fib}(m) \pmod n$，分别取 $m=0$ 与 $m=1$ 即得 $\operatorname{step}^{[k]}(0,1) = (0,1)$；反向若 $\operatorname{step}^{[k]}(0,1) = (0,1)$，则对任意 $m$ 有 $\operatorname{step}^{[m+k]}(0,1) = \operatorname{step}^{[m]}(\operatorname{step}^{[k]}(0,1)) = \operatorname{step}^{[m]}(0,1)$，比较第一分量即得 $\operatorname{fib}(m+k) \equiv \operatorname{fib}(m) \pmod n$。第 (2) 款在 `pisanoPeriod_eq_matrix_order` 中：通过单射环同态 `goldenMatrixHom` 将连续状态对嵌入 $2\times 2$ 矩阵环，证明初态回归 $\operatorname{step}^{[k]}(0,1) = (0,1)$ 等价于矩阵幂回归 $Q^k = I_2$（`hstep_matrix`），再由整除反对称性 `Nat.dvd_antisymm` 证得最小正回归期 $\operatorname{minimalPeriod}$ 精确等于矩阵乘法阶 $\operatorname{orderOf}(Q)$。完整证明由 Lean 内核检查。
:::

定理 [@thm-xuan-ch04-s01-periodic-return-and-companion-order] 与主章的斜积最小周期定理（[@thm-xuan-ch04-skew-period-and-chinese-remainder]，第 (1) 款，`skew_minimalPeriod_zmod`）相互印证：无论是干支斜积空间 $\mathbb{Z}/10\mathbb{Z} \times \mathbb{Z}/12\mathbb{Z}$ 上的平移步进 $T(s, b) = (s+1, b+1)$，还是模 $n$ 二维状态空间上的斐波那契伴随矩阵步进，**整个无限时间轨道的全局周期性完全等价于单个基准初态序对的回归步数**。两者分别由不同的定理给出，把它们并列为同一原理属结构类比（`MODEL`）。

---

## 4.1.3 六甲旬空位移、奇偶陪集分割与六十甲子周期手算审计

我们在下面的算例中对 $\mathbb{Z}/10\mathbb{Z} \times \mathbb{Z}/12\mathbb{Z}$ 的双陪集分解、最小公倍周期 $60$ 以及六旬“旬空”二支的逆退位移律进行完整手算核验。

::: {.example #ex-xuan-ch04-s01-six-xun-parity-and-void-branches title="120 干支序对的奇偶双陪集分解、lcm(10,12)=60 回归验证与六甲旬空算术推演（NUM）"}
1. **同时回归条件与最小正周期 $\operatorname{lcm}(10, 12) = 60$**：
   由 [@thm-xuan-ch04-s01-cyclic-step-orders-and-torsion-rigidity]（第 (1) 款），天干步进生成元 $1 \in \mathbb{Z}/10\mathbb{Z}$ 的阶为 $10$，地支步进生成元 $1 \in \mathbb{Z}/12\mathbb{Z}$ 的阶为 $12$。从甲子原点 $(0, 0)$ 出发，经过 $t$ 步到达 $(t \bmod 10,\; t \bmod 12)$。该状态回归 $(0, 0)$ 当且仅当：
   $$
   \begin{cases}
   t \equiv 0 \pmod{10} \iff 10 \mid t, \\
   t \equiv 0 \pmod{12} \iff 12 \mid t
   \end{cases}
   \;\Longleftrightarrow\; \operatorname{lcm}(10, 12) \mid t.
   $$
   因为 $10 = 2 \times 5$，$12 = 2^2 \times 3$，故 $\gcd(10, 12) = 2$，最小正周期为 $\operatorname{lcm}(10, 12) = \frac{10 \times 12}{2} = 60$。用主章斜积周期公式（`skew_minimalPeriod_zmod`）复核：基底周期 $p = 10$，纤维模数 $q = 12$，一旬内的纤维总增量为 $S = 10 \times 1 = 10 \pmod{12}$，故联合最小周期同样为 $p \cdot \frac{q}{\gcd(q, S)} = 10 \times \frac{12}{\gcd(12, 10)} = 10 \times 6 = 60$。再用 [@thm-xuan-ch04-s01-product-fixed-point-count] 计数复核：$t = 30$ 时天干因子的不动点数为 $10$、地支因子为 $0$，乘积为 $0$；$t = 60$ 时两者为 $10$ 与 $12$，乘积为 $120$，即全部干支对同时回归。

2. **$120$ 个理论序对的 $60 + 60$ 奇偶陪集分解验证**：
   在全乘积群 $G_{120} = (\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ 中，按天干奇偶（$s \bmod 2 \in \{0:\text{阳干}, 1:\text{阴干}\}$）与地支奇偶（$b \bmod 2 \in \{0:\text{阳支}, 1:\text{阴支}\}$）将 $120$ 个序对划分为四个 $5 \times 6 = 30$ 元区块：

| 天干极性 $\backslash$ 地支极性 | **阳支（偶数 $b \in \{0,2,4,6,8,10\}$：子寅辰午申戌，$6$ 支）** | **阴支（奇数 $b \in \{1,3,5,7,9,11\}$：丑卯巳未酉亥，$6$ 支）** |
| :---: | :---: | :---: |
| **阳干（偶数 $s \in \{0,2,4,6,8\}$：甲丙戊庚壬，$5$ 干）** | **阳干配阳支：$5 \times 6 = 30$ 态**（属合法甲子子群 $\mathcal{G}_{60}$，$b-s \equiv 0 \pmod 2$） | **阳干配阴支：$5 \times 6 = 30$ 态**（属禁戒奇陪集 $\mathcal{G}_{60}^{\mathrm{odd}}$，如甲丑 $(0,1)$） |
| **阴干（奇数 $s \in \{1,3,5,7,9\}$：乙丁己辛癸，$5$ 干）** | **阴干配阳支：$5 \times 6 = 30$ 态**（属禁戒奇陪集 $\mathcal{G}_{60}^{\mathrm{odd}}$，如乙子 $(1,0)$） | **阴干配阴支：$5 \times 6 = 30$ 态**（属合法甲子子群 $\mathcal{G}_{60}$，$b-s \equiv 0 \pmod 2$） |

   主对角线两个区块之和为 $30 + 30 = 60$ 个同奇偶态，构成单一循环轨道 $\mathcal{G}_{60} = \langle (1, 1) \rangle$；副对角线两个区块之和为 $30 + 30 = 60$ 个异奇偶态，构成平移陪集 $\mathcal{G}_{60}^{\mathrm{odd}} = (0, 1) + \mathcal{G}_{60}$。两条轨道互不相交，各自周期均为 $60$。

3. **六甲旬空（空亡）二支的模 $12$ 算术推演**：
   在第 $u$ 旬（$u \in \{0,1,2,3,4,5\}$）中，天干遍历 $s = 0, 1, \dots, 9$，地支从旬首 $b_{\mathrm{head}}(u) = (-2u) \bmod 12$ 连续走过 $10$ 个位置，剩下的两个未访问地支即为 $\operatorname{Xunkong}(u) = \{(-2u-2)\bmod 12,\; (-2u-1)\bmod 12\}$：

   - $u=0$（甲子旬，$t=0\dots 9$）：旬首 $b = 0$（子），走过 $0\dots 9$（子至酉），**旬空为 $\{10:\text{戌},\; 11:\text{亥}\}$**；
   - $u=1$（甲戌旬，$t=10\dots 19$）：旬首接上一旬之首空支 $b = 10$（戌），走过 $10,11,0\dots 7$（戌至未），**旬空为 $\{8:\text{申},\; 9:\text{酉}\}$**；
   - $u=2$（甲申旬，$t=20\dots 29$）：旬首 $b = 8$（申），走过 $8\dots 5$（申至巳），**旬空为 $\{6:\text{午},\; 7:\text{未}\}$**；
   - $u=3$（甲午旬，$t=30\dots 39$）：旬首 $b = 6$（午），走过 $6\dots 3$（午至卯），**旬空为 $\{4:\text{辰},\; 5:\text{巳}\}$**；
   - $u=4$（甲辰旬，$t=40\dots 49$）：旬首 $b = 4$（辰），走过 $4\dots 1$（辰至丑），**旬空为 $\{2:\text{寅},\; 3:\text{卯}\}$**；
   - $u=5$（甲寅旬，$t=50\dots 59$）：旬首 $b = 2$（寅），走过 $2\dots 11$（寅至亥），**旬空为 $\{0:\text{子},\; 1:\text{丑}\}$**。

   由此可见，“旬空”毫无神秘色彩：它纯粹是因为纤维模数 $q = 12$ 比基底周期 $p = 10$ 大 $2$（$12 - 10 = 2$），导致每一次从 $\mathbb{Z}/10\mathbb{Z}$ 到 $\mathbb{Z}/12\mathbb{Z}$ 的单旬等步长嵌入都必然留下一个基数为 $12 - 10 = 2$ 的余集，且该二元余集随旬序 $u$ 以步长 $-2 \pmod{12}$ 均匀逆移，在 $6$ 旬内恰好将 $\mathbb{Z}/12\mathbb{Z}$ 划分为 $6$ 个互不相交的相邻阳阴二支对！
:::

我们将六甲旬首、旬内时间区间、模 $12$ 位移公式以及旬空二支与奇门“六仪”的对应关系汇总如下表：

| 旬序 $u \in \mathbb{Z}/6\mathbb{Z}$ | 旬首甲日 $(s=0, b_{\mathrm{head}})$ | 六十甲子序号区间 $t = 10u + s$ | 旬终癸日 $(s=9, b_{\mathrm{tail}})$ | 旬空二支 $\operatorname{Xunkong}(u)$ | 奇门遁甲“六甲遁六仪”对应 |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **$u = 0$** | **甲子** $(0, 0)$ | $0 \le t \le 9$ | 癸酉 $(9, 9)$ | **戌、亥** $\{10, 11\}$ | 甲子戊 |
| **$u = 1$** | **甲戌** $(0, 10)$ | $10 \le t \le 19$ | 癸未 $(9, 7)$ | **申、酉** $\{8, 9\}$ | 甲戌己 |
| **$u = 2$** | **甲申** $(0, 8)$ | $20 \le t \le 29$ | 癸巳 $(9, 5)$ | **午、未** $\{6, 7\}$ | 甲申庚 |
| **$u = 3$** | **甲午** $(0, 6)$ | $30 \le t \le 39$ | 癸卯 $(9, 3)$ | **辰、巳** $\{4, 5\}$ | 甲午辛 |
| **$u = 4$** | **甲辰** $(0, 4)$ | $40 \le t \le 49$ | 癸丑 $(9, 1)$ | **寅、卯** $\{2, 3\}$ | 甲辰壬 |
| **$u = 5$** | **甲寅** $(0, 2)$ | $50 \le t \le 59$ | 癸亥 $(9, 11)$ | **子、丑** $\{0, 1\}$ | 甲寅癸 |

上表展示了斜积群 $\mathcal{G}_{60} \cong \mathbb{Z}/60\mathbb{Z}$ 在基底 $\mathbb{Z}/10\mathbb{Z}$ 与商空间 $\mathbb{Z}/6\mathbb{Z}$ 之间的精确纤维丛分解：六个旬首与六对旬空二支在模 $12$ 环上均以步长 $-2 \equiv 10 \pmod{12}$ 构成六阶循环轨道。

---

::: {.remark #rem-xuan-ch04-s01-oracle-bone-jiazi-and-xunkong-geometry title="文献考据：殷墟甲骨六十甲子表、“旬”字纪日制度与奇门六仪遁甲的商群几何"}
干支纪日与“旬”的制度可以追溯至中国最早的成文史料——殷商甲骨文：

1. **殷墟甲骨六十甲子表与十日为一旬**：在殷墟出土的完整干支表牛胛骨（如《合集》37986）上，六十甲子已按六旬六列整齐刻写，每列以“甲子、甲戌、甲申、甲午、甲辰、甲寅”为首、以“癸酉、癸未、癸巳、癸卯、癸丑、癸亥”为尾。商人以十日为“一旬”，卜辞中常见的“旬亡祸”（一旬十日内无灾祸）正是以基底群 $\mathbb{Z}/10\mathbb{Z}$ 的一个完整周期为基本预测窗口。
2. **“六甲遁于六仪”与旬空余集配分**：在后世《太乙》《奇门遁甲》与《六壬》三式术数中，由于十天干（十神）配九宫或十二支时存在基数差，术家将六个旬首（六甲：甲子、甲午、甲寅、甲申、甲辰、甲戌）隐遁于“戊、己、庚、辛、壬、癸”六仪之下，而以“乙、丙、丁”为三奇（$6 + 3 = 9$ 恰好填满洛书九宫），同时以每旬余下的两个“空亡”地支作为相位亏缺标记。本节通过定义 [@def-xuan-ch04-s01-ganzhi-parity-subgroup-and-xunkong] 与算例 [@ex-xuan-ch04-s01-six-xun-parity-and-void-branches] 证明：无论是“六十甲子折半于百二十”，还是“一旬二支空亡、六旬退位周遍十二支”，皆是斜积群 $(\mathbb{Z}/10\mathbb{Z}) \times (\mathbb{Z}/12\mathbb{Z})$ 在公约数 $\gcd(10, 12) = 2$ 与余差 $12 - 10 = 2$ 下的必然算术推论。在下一节 [4.2](ch04-s02-sunzi-chinese-remainder-bijection-and-erasure-decoding.md) 中，我们将进一步运用《孙子算经》与秦九韶的中国剩余定理，将 $\mathbb{Z}/60\mathbb{Z}$ 完全解耦为两两互素的三通道 $\mathbb{Z}/4\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/5\mathbb{Z}$，并严格证明冗余余数编码在抹除与误差下的唯一解码定理。
:::
