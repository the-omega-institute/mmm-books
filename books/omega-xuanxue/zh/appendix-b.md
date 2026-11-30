# 附录 B 传统易学玄学术数范畴与离散代数结构对照词典

本附录建立中国传统易学、魏晋玄学、五行历算与先秦宋明命理哲学中的核心范畴，与本书形式化离散代数、组合设计、模算术编码及决策控制论结构之间的**双语受控对照词典**。词典严格区分经 Lean 4 内核验证的形式化数学对象（已在[附录 A](appendix-a.md) 锁定冻结声明 GID）与连接古典文献意象的解释模型（**MODEL**），确保每一项古典术语均具备精确的代数指称与清晰的认识论边界。

---

## B.1 太极两仪、八卦六十四卦与五行生克代数对照表（第一至第三章）

| 传统易学与玄学范畴（中／英） | 经典文献出处 | 离散代数与组合数学结构 | 核心数学表达式、不变量与对应模块 |
| :--- | :--- | :--- | :--- |
| **太极与两仪（阴阳）**<br>*Taiji* & Two Modes (*Yin-Yang*) | 《周易·系辞上》“易有太极，是生两仪”；王弼《周易略例》 | 非空类型上的原子否定结构 `AtomicNegation X` 与二元布尔类型 $\mathrm{Bool} \cong \mathbb{F}_2$ | 点态单元素补集 $(\forall x,y,\, y\neq x \leftrightarrow y=\neg x)$ 自动导出 $\neg x \neq x$、$\neg(\neg x)=x$ 及双射 $X \simeq \mathrm{Bool}$（`AtomicNegationRigidity`） |
| **分阴分阳（轨道横截）**<br>Polarity Split / Orbit Transversal | 《周易·系辞上》“一阴一阳之谓道”；《说卦》“分阴分阳” | 对合变换 $J : X \to X$ 下的极性翻转可观测量 `PropFlip J P` 与轨道横截 `OrbitTransversal J S` | $P(J(x)) \leftrightarrow \neg P(x) \Longleftrightarrow J^{-1}(S_P) = S_P^c$；在每条二元阴阳轨道 $\{x, J(x)\}$ 中恰取一端（`BooleanInvolutionObservables`） |
| **同气相求、异气相感**<br>Parity Resonance & XOR Invariance | 《周易·乾文言》“同声相应，同气相求”；《咸·彖》 | 两个极性翻转可观测量 $P, Q$ 的点态异或复合 `xorObservable P Q` | $\mathrm{PropFlip}\,J\,P \wedge \mathrm{PropFlip}\,J\,Q \Longrightarrow \mathrm{PropInvariant}\,J\,(P \oplus Q)$；双重否定在布尔异或下相消为偶宇称守恒量 |
| **四象、八卦与六十四卦（加一倍法）**<br>Four Images, Eight Trigrams & 64 Hexagrams | 《周易·系辞上》；邵雍《皇极经世》“一分为二”加一倍法 | 二元域 $\mathbb{F}_2$ 上的布尔超立方体 $\mathbb{F}_2^2$（$4$）、$\mathbb{F}_2^3$（$8$）、$\mathbb{F}_2^6 \cong \mathbb{F}_2^3 \times \mathbb{F}_2^3$（$64$） | $|\mathbb{F}_2^d| = 2^d$；正整数无填充二进制异或三角形右边缘值 $a(n) = 1 \iff \exists k \in \mathbb{N},\, n = 2^k$（`XorTriangle/ValueOne`） |
| **本卦、之卦与变爻汉明壳层**<br>Line Changes & Binomial Hamming Shells | 《周易》揲蓍变爻；京房《京氏易传》八宫卦变 | 按位异或变爻平移 $T_m(x) = x \oplus m$ 与汉明距离 $d_H(x,y) = \mathrm{wt}(x \oplus y)$ | 距本卦 $k$ 爻变的壳层容量为 $\binom{6}{k} \in \{1,6,15,20,15,6,1\}$；上下卦间距离分布为 $8\binom{3}{h} \in \{8,24,24,8\}$；最小生成基数 $=\mathrm{rank}_{\mathbb{F}_2}$（`BinaryRoleMinimumCardinality`） |
| **错卦（旁通）、综卦（反覆）与互卦**<br>Complement (*Cuò*), Reversal (*Zōng*) & Nuclear (*Hù*) | 《周易·序卦》“非覆即变”；虞翻旁通法；来知德《周易集注》 | 全爻取反 $C(x)=x\oplus\mathbf{1}$、位序倒置 $Z(x_1\dots x_6)=(x_6\dots x_1)$ 与线性互投影 $H$ | 同轨等价关系 `t.SameCycle` 唯一还原置换当且仅当置换为二阶对合 $t^2 = 1$（`OrbitSymmetryDynamics`）；互卦秩降 $6 \to 4 \to 2$ |
| **爻差异或金字塔（三转回归）**<br>Boolean XOR Difference Triangle | 二元爻列逐层相邻异或差分结构 | 布尔异或差分三角形右边缘算子 $R = \mathrm{rightEdge} : \mathrm{List}\,\mathrm{Bool} \to \mathrm{List}\,\mathrm{Bool}$ | 对任意布尔爻列 $w$，三次迭代恒等还原 $R(R(R(w))) = w$（$R^3 = \mathrm{id}$）；在八卦 $\mathbb{F}_2^3$ 上分解为 $2$ 个不动点与 $2$ 条三阶圈（`ReversibleSideMap`） |
| **五行（相生与相克双环）**<br>Five Phases (*Wǔxíng* Generation & Overcoming) | 《尚书·洪范》；邹衍《终始五德》；董仲舒《春秋繁露》 | 素数五阶循环群 $\mathbb{Z}_5 = \{0:\text{木},1:\text{火},2:\text{土},3:\text{金},4:\text{水}\}$ 上的平移置换 $g, k$ | 相生 $g(x)=x+1 \pmod 5$，相克 $k(x)=g^2(x)=x+2 \pmod 5$；将完全图 $K_5$ 的 $10$ 条边正交分解为两条边不相交的五阶哈密顿圈 |
| **生克同源（自同构共轭与群阶剥离）**<br>Generation-Overcoming Conjugacy & Order Stripping | 《素问》“亢则害，承乃制，制则生化”；隋·萧吉《五行大义》 | 自同构群 $\mathrm{Aut}(\mathbb{Z}_5) \cong \mathbb{F}_5^\times \cong \mathbb{Z}_4$ 生成元 $A(x)=2x \pmod 5$ 与素因子剥离 `stripFactors` | $A \circ g \circ A^{-1} = k$（$A^{-1}(x)=3x$）；由 `stripFactors_correct` 验证奇素数阶群无真子周期；多通道半周期对合同步受 $2^{|I|-1}$ 指数约束（`HalfOrderSynchronization`） |

---

## B.2 干支历法、九宫洛书与知命立命控制论对照表（第四至第六章）

| 传统历算、数术与命理哲学范畴（中／英） | 经典文献出处 | 模算术、组合设计与决策控制论结构 | 核心数学表达式、不变量与对应模块 |
| :--- | :--- | :--- | :--- |
| **十天干、十二地支与六十甲子**<br>Ten Stems, Twelve Branches & Sexagenary Cycle | 殷商干支纪日表；《太初历》；《三统历》 | 循环纤维斜积步进 $\mathrm{skewStep}(f,\phi)$ 在 $\mathrm{ZMod}(10) \times \mathrm{ZMod}(12)$ 上的同奇偶轨道 $\mathcal{G}_{60}$ | 阴阳同偶不变量 $a \equiv b \pmod 2$；基底周期 $p=10$、纤维模 $q=12$、旬增量 $S=10$ 导出最小周期 $10 \cdot \frac{12}{\gcd(12,10)} = 60$（`SkewZModOrder`） |
| **六甲旬空（空亡）与大衍求一术**<br>Six-Decade Void (*Xúnkōng*) & Chinese Remainder Bijection | 《孙子算经》“物不知数”；秦九韶《数书九章》大衍总术 | 互素中国剩余环同构 $\mathrm{ZMod}(mn) \xrightarrow{\sim} \mathrm{ZMod}(m) \times \mathrm{ZMod}(n)$ 与六十甲子显式反解 | $\mathbb{Z}_{60} \cong \mathbb{Z}_5 \times \mathbb{Z}_{12} \cong \mathbb{Z}_3 \times \mathbb{Z}_4 \times \mathbb{Z}_5$（`ChineseRemainder`）；旬首每旬逆退二支 $\Delta b \equiv -2 \pmod{12}$；反解式 $t = a + 10((5\frac{b-a}{2})\bmod 6)$ |
| **残柱校勘与多模余数抹除恢复**<br>Damaged Pillar Reconstruction & Residue Erasure Recovery | 出土历简残片校勘；传统术数残缺通道推步 | 两两互素模系 $\mathbf{m}=(m_0,\dots,m_{r-1})$ 上的保留余数读出 `retainedResidue` 与抗抹除恢复 | 保留子集 $S$ 唯一恢复 $\mathrm{Fin}\,K \iff K \le \prod_{i\in S} m_i$；任意 $s$ 坐标抹除可恢复 $\iff K \le \prod_{j=0}^{r-s-1} m_j$（`RetainedResidueRecoveryCriterion`、`ArbitraryCoordinateErasureCriterion`） |
| **九宫洛书（戴九履一、五居中央）**<br>Nine Palaces Lo Shu Magic Square | 《大戴礼记·明堂》；甄鸾《数术记遗》；杨辉《续古摘奇算法》 | 有限仿射平面 $\mathbb{F}_3^2$ 上的正交拉丁方分解 $\mathbf{L}-\mathbf{J}_3 = 3\mathbf{A}+\mathbf{B}$ 与 $D_4$ 二面体对称 | 中宫 $L_{0,0}=5$，对顶合十 $L_{i,j}+L_{-i,-j}=10$，八线幻和 $=15$；环绕泛对角线和为 $24$ 或 $6 \neq 15$，将保幻线对称群由仿射群收缩为 $8$ 阶二面体群 $D_4$ |
| **纵横周期方格对称与考克斯特超立方体**<br>Periodic Grid Symmetry & Coxeter Bruhat Hypercube | 九宫方阵旋转反射对称及其向矩形环面的推广 | 矩形环面着色换轴对称下的 GCD 周期下降与 $B_2 \cong D_4$ 布鲁哈特区间 `[s₂, w₂]` | 具备换轴二面体对称的 $n\times m$ 环面着色必平面等价于 $g\times g$ 正方形环面（$g=\gcd(n,m)$，`KageyKeehnRectangularTorus`）；$B_2$ 超立方体区间无幻字（`ElekMagicWordConverseRefutation`） |
| **损有余补不足（进位亏量与气朔余分）**<br>Carry Deficit & Intercalary Remainder Conservation | 《老子》七十七章；古历法气朔大余小余长除推步 | 齐肯多夫黄金基加法的归一化进位亏量 `deficit` 与任意基数长除法前缀—余数守恒 | $\forall v_1,v_2 \in \mathbb{N},\, \mathrm{deficit}(v_1,v_2) \in \{-1, 0, +1\}$（`DeficitThreeValued`）；长除法恒等式 $q \cdot \mathrm{Prefix}_n + \mathrm{rem}_n = b^n p$（`RepeatingDecimalQuotient`） |
| **大运流年窗口与“同占异断”**<br>Destiny Horizon Windows & Opposite Optimal Decisions | 《周易·系辞》“动则观其变而玩其占”；干支大运流年阶段读出 | 有限未来轨道窗口 $W_n(x)=(q(F^i x))_{i=0}^n$ 与同一预测律下的异损期望极小化 | $W_n$ 为捕获 $0\dots n$ 拍观测的最小充分统计量（`FiniteWindowMinimalSufficiency`）；同一预测分布下审慎损失与冒险损失导出相反唯一最优行动（`SamePredictionOppositeOptima`） |
| **知命不立危墙、修身立命与义命分离**<br>Mencian Knowing vs. Establishing Fate & Moral-Luck Descent | 《孟子·尽心上》“知命者不立乎严墙之下”“求在我者 vs 求在外者”；《论衡》；《了凡四训》 | 观察纤维安全策略、有限步必胜可达域 $\mathrm{winRegion}(n)$、边界相对能动性与道德运气下降 | 安全策略存在 $\iff$ 每条观察纤维具公共合法行动（`DeterministicSafePolicyExistence`）；评价无道德运气下降 $e = \bar{e}\circ c \iff$ 同控制同评价（`MoralLuckDescent`、`BoundaryRelativeAgency`） |

::: {#rem-xuan-appb-methodology .remark title="词典编纂的方法论准则：形式化内核定理与古典文献模型的严格解耦"}
在使用本对照词典时，读者与研究者应始终遵循两条方法论准则：

1. **代数属性归内核，历史诠释归模型**：表中右侧两列所载的数学恒等式、充要判据与反例构造，均由 Lean 4 形式化模块（如 `InvolutionLogic`、`XorTriangle`、`VerifiedPrimeFactorStripping`、`SkewZModOrder`、`ChineseRemainder`、`ResidueCoding`、`KageyKeehnRectangularTorus`、`DeficitThreeValued`、`FutureWindows`、`Decision`、`Agency`、`MoralLuck`）严格保证；而将布尔二元对合对应于“两仪”、将 $\mathbb{Z}_5$ 平移对应于“五行生克”、将控制边界下降对应于孟子“求在我者”，则是本专著建立的理性形式化重构模型（**MODEL**）。
2. **禁止反向夸大与概念越界**：任何形式化定理的适用范围均严格受其类型签名与前提假设约束。例如，`arbitrary_coordinate_erasure_criterion` 证明的是两两互素模系在容量界 $K \le \prod_{j=0}^{r-s-1} m_j$ 下的算术状态恢复，绝不意味着残缺八字能算尽人生成败；`same_prediction_opposite_unique_optima` 与 `moral_luck_descent_iff` 则从根本上证明了即使给定预测分布，最优行动依然取决于主体的价值损失函数，且唯有内生操行评价才能脱离外部偶然运气——这从数学底层阻断了任何宿命论的滥用。
:::
