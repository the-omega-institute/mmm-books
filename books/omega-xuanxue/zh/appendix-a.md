# 附录 A 形式化声明与公理边界索引

本附录汇总全书六章与终章所锚定的 Lean 4 冻结形式化声明（GID）、各章核心定理与开放问题的证据边界，以及编译期由锁定声明索引自动生成的全书形式化统计视图。

---

## A.1 全书形式化统计与分章证据分布

在本书的形式化验证架构中，每一条带有 `lean="..."` 属性的定理环境均在当前所钉提交（`[{commit}](trureturing:)`）下对应经过 Lean 4 内核类型检查并冻结的 `theorem` 声明（零 `sorryAx`、零领域特设公理）。下方首先由构建工具自动嵌入全书唯一声明数与证据环境的汇总简表：

::: {.stats src="summary"}
:::

从[第一章](ch01-taiji-and-yin-yang-involution.md)太极两仪的对合否定逻辑、[第二章](ch02-dao-one-two-three-ternions.md)八卦与六十四卦的布尔超立方与异或差分三角形、[第三章](ch03-eight-trigrams-and-sixty-four-hexagrams.md)五行生克的五阶循环群自同构与素因子阶剥离，到[第四章](ch04-sexagenary-periods-and-residues.md)天干地支六十甲子的斜积最小周期与中国剩余抹除恢复、[第五章](ch05-five-phases-golden-deficit-and-luoshu.md)九宫洛书的 $\mathbb{F}_3^2$ 正交拉丁方与三值进位亏量，以及[第六章](ch06-zhuangzi-red-chamber-and-unity.md)大运流年有限未来窗口与孟子“知命立命”控制边界下降，各主章与终章的引用分布如下表所示：

::: {.stats src="chapters"}
:::

---

## A.2 分章核心定理、开放问题与形式化证据边界总览

下表按章节顺序列出全书 12 个核心定理环境与终章开放问题环境、所绑定的冻结声明 GID、核心数学结论以及形式化证明与古典玄学／易学诠释模型（**MODEL**）之间的精确边界：

| 章节 | 书内编号条目 | 绑定的冻结声明 GID | 核心离散代数、组合与控制论结论 | 证据等级与模型边界说明 |
| :--- | :--- | :--- | :--- | :--- |
| [第一章](ch01-taiji-and-yin-yang-involution.md) | [@thm-xuan-ch01-atomic-negation-rigidity-two-modes] | `AtomicNegationRigidity.neg_ne`；`AtomicNegationRigidity.involutive`；`AtomicNegationRigidity.nonempty_iff_equiv_bool`；`InvolutiveNegation.imageSet_involutive` | 点态单元素补集公理自动导出无不动点性、二阶对合律、非空空间与 $\mathrm{Bool}$ 的双射等价，以及幂集像对合律 | `LEAN ✓` 内核验证；将“唯一异己对立锁定布尔二元集”映射为“太极生两仪”属结构诠释模型（`MODEL`） |
| [第一章](ch01-taiji-and-yin-yang-involution.md) | [@thm-xuan-ch01-orbit-transversal-and-xor-invariance] | `BooleanInvolutionObservables.propFlip_iff_orbitTransversal`；`InvolutionTransversal.orbitTransversal_iff_preimage_eq_compl`；`BooleanInvolutionObservables.xor_invariant_of_flips`；`InvolutionTransversalCount.nat_card_orbitTransversal_eq` | 极性翻转可观测量真值集等价于轨道横截 $J^{-1}(S)=S^c$；两个极性翻转可观测量的点态异或必为对合不变量；有限对合有不动点时无横截，否则恰有 $2^{|X|/2}$ 个横截 | `LEAN ✓` 内核验证；将轨道横截与异或偶宇称守恒对应于“分阴分阳”与“同气相求”属 `MODEL` |
| [第二章](ch02-dao-one-two-three-ternions.md) | [@thm-xuan-ch02-orbit-involution-and-xor-triangle-period] | `OrbitSymmetryDynamics.orbit_relation_determines_iff`；`ReversibleSideMap.rightEdge_cube`；`XorTriangle/ValueOne.result` | 同轨关系唯一决定置换当且仅当 $t^2=1$；布尔异或三角形右边缘映射满足 $R^3=\mathrm{id}$；二进制右边缘值为 $1 \iff n=2^k$ | `LEAN ✓` 内核验证；刻画错卦／综卦的对合唯一性、爻差三角形三阶循环与邵雍“加一倍法”二的幂次判据 |
| [第二章](ch02-dao-one-two-three-ternions.md) | [@thm-xuan-ch02-two-color-partition-and-binary-rank] | `BinaryRoleMinimumCardinality.binary_role_minimum_cardinality`；`AndrewsElBachraouiThree.result` | $\mathbb{F}_2$-模候选生成子族的最小基数等于张成子空间维数；Andrews–El Bachraoui 双色分拆系数 $\mathrm{dCoeff}\;2\;2\;n \ge 0$ | `LEAN ✓` 内核验证；锁定六十四卦超立方体 $\mathbb{F}_2^6$ 最小变爻生成基数为 $6$ 及双色分拆非负性 |
| [第三章](ch03-eight-trigrams-and-sixty-four-hexagrams.md) | [@thm-xuan-ch03-prime-factor-order-and-cyclic-synchronization] | `VerifiedPrimeFactorStripping.stripFactors_correct`；`HalfOrderSynchronization.failure_count_le` | 沿覆盖素因子列表剥离冗余因子精确求取群元阶 $\mathrm{orderOf}\;x$；有限循环群直积的半周期对合同步态受 $2^{|I|-1}$ 指数上界约束 | `LEAN ✓` 内核验证；配合 $\mathbb{Z}_5$ 初等模算术核验五行生克双哈密顿圈无子周期退化及多通道半阶同步率 |
| [第三章](ch03-eight-trigrams-and-sixty-four-hexagrams.md) | [@thm-xuan-ch03-power-map-separation-and-jordan-contrast] | `PowerMapSeparation.result`；`IdentityJordanGeneratorContrastPackage.identity_jordan_generator_contrast_package` | $4374$ 阶反例群中各整数幂分别共轭不蕴含平方与立方联合共轭；同特征多项式 $(X-1)^2$ 的恒等与若尔当生成元极小多项式不同且不共轭 | `LEAN ✓` 内核验证；为 $\mathbb{Z}_5$ 倍步共轭与周期谱分析划定防过度外推的严格反例边界 |
| [第四章](ch04-sexagenary-periods-and-residues.md) | [@thm-xuan-ch04-skew-period-and-chinese-remainder] | `SkewZModOrder.skew_minimalPeriod_zmod`；`ChineseRemainder.chinese_remainder_bijective` | 循环纤维斜积最小周期等于 $p \cdot q/\gcd(q,S)$；互素模数下 $\mathrm{ZMod}(mn) \to \mathrm{ZMod}(m)\times\mathrm{ZMod}(n)$ 为严格双射 | `LEAN ✓` 内核验证；严格导出十天干（$p=10$）与十二地支（$q=12, S=10$）的六十甲子最小周期 $60$ 与互素分解 |
| [第四章](ch04-sexagenary-periods-and-residues.md) | [@thm-xuan-ch04-residue-capacity-and-erasure-recovery] | `RetainedResidueRecoveryCriterion.retained_residue_recovery_iff_product_capacity`；`ArbitraryCoordinateErasureCriterion.arbitrary_coordinate_erasure_criterion` | 保留互素余数集唯一恢复 $\mathrm{Fin}\,K \iff K \le \prod_{i\in S} m_i$；任意 $s$ 坐标抹除可恢复 $\iff K \le \prod_{j=0}^{r-s-1} m_j$ | `LEAN ✓` 内核验证；给出历简残片与多模余数通道在坐标抹除下的精确容错恢复阈值 |
| [第五章](ch05-five-phases-golden-deficit-and-luoshu.md) | [@thm-xuan-ch05-torus-gcd-descent-and-coxeter-magic] | `KageyKeehnRectangularTorus.rectangular_torus_gcd_descent`；`ElekMagicWordConverseRefutation.result` | 具换轴二面体对称的 $n\times m$ 矩形环面着色必平面等价于 $\gcd(n,m)$ 正方形环面；$B_2 \cong D_4$ 超立方体布鲁哈特区间无埃莱克幻字 | `LEAN ✓` 内核验证；配合手算核验九宫洛书的 $\mathbb{F}_3^2$ 正交拉丁分解、八线幻和 $=15$ 及 $D_4$ 对称群 |
| [第五章](ch05-five-phases-golden-deficit-and-luoshu.md) | [@thm-xuan-ch05-three-valued-carry-deficit-and-division] | `DeficitThreeValued.deficit_three_valued`；`RepeatingDecimalQuotient.long_division_invariant`；`RepeatingDecimalPeriodOrder.remainder_periodic_iff`；`RepeatingDecimalPeriodOrder.digit_periodic_iff` | 齐肯多夫黄金基加法归一化进位亏量恒取值于 $\{-1,0,1\}$；任意基数长除法前缀与余数满足 $q \cdot \mathrm{Prefix}_n + \mathrm{rem}_n = b^n p$；当 $p < q$ 时，余数流（及 $b > 0$ 时的数字流）的周期恰为 $b$ 模 $q/\gcd(p,q)$ 的乘法阶的倍数 | `LEAN ✓` 内核验证；刻画跨尺度递推中的三值有界进位涨落与长除法余数周期守恒 |
| [第六章](ch06-zhuangzi-red-chamber-and-unity.md) | [@thm-xuan-ch06-future-window-and-same-prediction-opposite-optima] | `FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency`；`SamePredictionOppositeOptima.same_prediction_opposite_unique_optima` | 有限未来轨道窗口 $W_n$ 是捕获 $0\dots n$ 拍观测的最小充分统计量；同一预测律下不同损失尺度导出严格相反的唯一最优布尔行动 | `LEAN ✓` 内核验证；从决策论底层证明有限命理预测窗口绝不强制唯一行动（“同占异断”） |
| [第六章](ch06-zhuangzi-red-chamber-and-unity.md) | [@thm-xuan-ch06-safe-policy-reachability-and-control-descent] | `DeterministicSafePolicyExistence.deterministic_safe_policy_exists_iff`；`FiniteHorizonReachability.finite_horizon_reachability`；`BoundaryRelativeAgency.boundary_relative_agency`；`MoralLuckDescent.moral_luck_descent_iff` | 确定性安全策略存在 $\iff$ 各观察纤维具公共合法行动；$n$ 步必胜域等价于有界可达策略；评价无道德运气下降 $e=\bar{e}\circ c \iff$ 同控制同评价 | `LEAN ✓` 内核验证；为孟子“知命不立危墙”与“求在我者 vs 求在外者（立命）”提供严格控制边界判据 |
| [终章](coda.md) | [@prob-xuan-coda-combinatorial-divination-overfitting-horizon] | *无（开放问题，禁止 `lean` 属性）* | 高自由度衍生算子族与弹性语义词典的事后叙事过拟合最小描述长度（MDL）相变阈值与非预期前瞻分离判据 | **开放问题（红色视界）**：标定事后查表诠释与非预期周期预测之间的算法信息论前沿 |

---

## A.3 冻结声明源码链接索引与验证契约

下方由构建系统根据全书正文实际引用的冻结声明，自动生成带源码永久链接的声明级索引表：

::: {.stats src="declarations"}
:::

::: {#rem-xuan-appa-verification-contract .remark title="形式化证据分级与零自定义公理审计契约"}
本专著在证据标注上严格执行以下三项核验纪律：

1. **Lean 内核验证（`LEAN ✓`）**：全书各定理环境所引用的唯一冻结声明（数目以 A.1 的自动统计为准）在 `trureturing.lock.json` 所钉提交上均满足 `kind == "theorem"`，由 Lean 4 内核完成完整类型检查，不依赖任何未证假设（`sorryAx` 为零）或领域自定义公理。
2. **有限算术手算核验（`NUM`）与结构解释模型（`MODEL`）的透明区分**：对于具体有限表（如四象异或表、八卦 $R^3=\mathrm{id}$ 轨道表、五行 $K_5$ 共轭表、六十甲子六旬表、洛书八线幻和与 $\mathbb{F}_3^2$ 正交拉丁方表、双主体期望损失与孟子四历史表），均在各章 `example` 环境中给出可逐项复核的初等算术验算；而将上述代数定理与《周易》《尚书·洪范》《孙子算经》《大戴礼记》《孟子》《论衡》等古典文献范畴相连接的桥梁，则统一在 `definition` 与 `remark` 中界定为解释模型（`MODEL`）。
3. **开放问题诚实标定**：凡属尚未在形式化库中建立定理的算法信息论与统计过拟合阈值问题（如 [@prob-xuan-coda-combinatorial-divination-overfitting-horizon]），一律使用不带 `lean` 属性的 `problem` 环境（红色开放问题徽章），绝不以定性比喻冒充已证定理。
:::
