# 第六章 命理窗口与知命立命：有限未来窗口最小充分性、同预测异最优决策与控制边界下的主体能动性

> *“求则得之，舍则失之，是求有益于得也，求在我者也。求之有道，得之有命，是求无益于得也，求在外者也。”* —— 《孟子·尽心上》

在前五章中，我们建立了一整套关于古典象数符号体系的形式化代数：太极两仪的原子否定刚性与对合奇偶不变量、八卦与六十四卦在布尔超立方体 $\mathbb{F}_2^6$ 上的变爻壳层与异或三角形循环、五行生克在循环群 $\mathbb{Z}_5$ 上的自同构共轭、十天干十二地支在六十甲子历法中的斜积周期与余数恢复，以及九宫洛书在 $\mathbb{F}_3^2$ 仿射平面上的正交拉丁分解与三值进位亏量。然而，一切象数推步与历法周期在传统中国哲学中最终都要汇入那个关乎人类实践理性的终极之问：**既然天干地支、卦爻流转与大运流年构成了一套可计算的有限周期窗口，那么“知命”究竟会不会导致消极顺受的宿命论？人在节律约束与外在偶然性面前，究竟凭什么“立命”？**

从孔子“不知命，无以为君子也”（《论语·尧曰》）、孟子“尽其心者，知其性也……殀寿不贰，修身以俟之，所以立命也”（《孟子·尽心上》），到墨子《非命》篇对宿命论（“命富则富，命贫则贫”）的激烈批判、东汉王充《论衡·命禄》对内生操行与外在遭遇的区分，再到明代袁了凡《了凡四训》以躬行自省突破邵雍《皇极经世》铁板定数的实践哲学，两千五百年的“命—义之辨”围绕着三个核心理论问题展开：

1. **大运流年作为有限未来观测窗口的最小充分性**：当术数与历法模型把时间演化观察限制在有限步视界 $n$（如一旬十年“大运”或一岁“流年”）之内时，什么样的状态摘要恰好不增不减地捕获了该有限未来窗口内的全部可观测信息？
2. **为何哪怕拥有百分之百准确的预测，也绝不导向宿命论（同占异断）**：如果两位观察者面对**完全相同的未来态势预测分布**，为什么他们仅因自身的价值尺度与损失权重（孟子所谓“义”与“利”、君子之忧与小人之计）不同，就会得出**截然相反且各自唯一的最优行动抉择**？
3. **“求在我者”与“求在外者”的控制边界代数（知命与立命的分水岭）**：在有限观测纤维与外部环境扰动下，主体何时存在确定性的安全行动策略？有限步内主体的能动策略究竟能保证抵达哪些目标？而在包含“道德运气（Moral Luck / 外在遭遇）”的历史空间中，价值评价在什么充要条件下才能完全脱离外在侥幸、下降为主体自身控制边界（心性修持）的纯粹函数？

本章将概念动力学与决策控制理论中的六项核心形式化定理——**有限未来窗口最小充分性定理**（`finite_future_window_minimal_sufficiency`）、**同预测异最优决策定理**（`same_prediction_opposite_unique_optima`）、**确定性安全策略存在充要判据**（`deterministic_safe_policy_exists_iff`）、**有限视界可达性定理**（`finite_horizon_reachability`）、**边界相对能动性定理**（`boundary_relative_agency`）以及**道德运气下降充要判据**（`moral_luck_descent_iff`）——与古典儒墨道命理哲学深度会通，在数学上彻底厘清“知命”与“立命”的理性边界。

在本章随后的两个专题分节中，我们将沿“占测信息边界”与“控制原则下的理性作为”两条主线深入展开：在 [6.1 占卜窗口与信息边界：有限未来预测窗口最小充分性与征兆观察等价核](ch06-s01-finite-horizon-sufficiency-and-omen-equivalence.md) 中，我们证明实现未来窗口、原始观测元组与多目标联合元组的最小充分性泛性质（[@thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency]），建立普遍充分性三款等价分解与有效读出观察等价核的逆序对偶定理（[@thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality]），并揭示资源单调受限知识与有限预算下语义充分性的抽屉分离鸿沟（[@thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap]）；在 [6.2 孟子知命立命与王充论衡：同预测异最优决策与控制边界下的理性作为](ch06-s02-mencius-zhengming-control-principle-and-action-divergence.md) 中，我们将同预测异最优扩展至任意预测 PMF 接口并证明预测律决策充分性与无完整收益预测的决策充分性（[@thm-xuan-ch06-s02-opposite-optima-and-decision-sufficiency]），确立孟子“正命”控制原则下的道德运气下降、有效最大控制相容评价商泛性质以及外部预测与反思自主性的相容定理（[@thm-xuan-ch06-s02-moral-luck-descent-and-maximal-control-quotient]），最后证明带弃权代价的二元最优决断三区间律、最小安全观测相容分划、必胜域外无保证补救以及认知／偶然／模型／规范四重不确定性的 $16$ 种真值谱完备独立实现（[@thm-xuan-ch06-s02-abstention-safe-partition-and-four-uncertainties]）。

---

## 6.1 大运流年与有限未来窗口最小充分性：占断为何不等于宿命？

在传统命理学与《周易》占断中，推步者并不会去企图穷尽无穷未来的每一个微观细节，而是设定一个**有限未来观测窗口**（Finite Future Horizon）：例如以当前流年 $t_0$ 为起点，考察未来 $n$ 岁（或一部十年大运 $n = 10$）内某一概念读出映射 $q : X \to B$（如干支五行生克态势、卦象吉凶悔吝等级或气候丰歉指标）在动力学转移 $F : X \to X$ 下的联合轨迹序列：

$$
W_n(x) := \bigl(q(x),\, q(F(x)),\, q(F^2(x)),\, \dots,\, q(F^n(x))\bigr) \;\in\; B^{n+1}.
$$

在信息论与概念动力学中，这个有限未来窗口读出 $W_n$ 具有怎样的地位？**有限未来窗口最小充分性定理**（`finite_future_window_minimal_sufficiency`）指出：$W_n$ 不仅完备捕获了从时刻 $0$ 到时刻 $n$ 的每一拍未来观测 $q \circ F^{[i]}$，而且在所有能够捕获这 $n+1$ 拍观测的候选摘要映射 $r : X \to C$ 中，$W_n$ 是**最小充分统计量（Minimal Sufficient Summary）**——任何能决定这 $n+1$ 拍未来走势的命理盘面或状态摘要 $r$，都必然唯一地通过 $W_n$ 分解！

然而，许多宿命论者在此犯下了一个致命的逻辑跳跃：**他们误以为一旦未来观测窗口 $W_n$ 的预测律被确定，主体的行动选择也就随之被唯一锁死。**

**同预测异最优决策定理**（`same_prediction_opposite_unique_optima`）从决策论底层粉碎了这一宿命论幻觉：即便给定**完全同一套未来预测分布**，只要两个决策主体所秉持的价值损失矩阵（Loss Function）不同——例如一方以“守义持正、防患底线”为准则（君子审慎损失 $\mathcal{L}_A$），另一方以“逐利冒险、博取侥幸”为准则（功利冒险损失 $\mathcal{L}_B$）——那么在完全相同的预测输入下，两者的期望损失最小化问题将分别给出**严格相反且各自唯一的布尔最优行动**（$a_A^* = \mathrm{false}$ 与 $a_B^* = \mathrm{true}$）！正如《周易·系辞》所言“君子居则观其象而玩其辞，动则观其变而玩其占”，占测只负责提供客观的态势窗口（知命），而如何根据自身的道义准则在态势中作出决断（择义立命），永远掌握在主体自己的价值天平之中。

::: {.viz src="fate-window" preset="opposite" height="500"}
**同一份预测，相反的唯一最优。** 横轴是险境的概率 $p$，琥珀色竖线停在 $p = 1/3$，即算例中顺境与险境的权重 $2 : 1$。青色是审慎者 $A$、品红是冒险者 $B$ 的期望损失，实线为敛藏 $\mathrm{false}$，虚线为扩张 $\mathrm{true}$；右侧两张损失表就是 [@ex-xuan-ch06-mencius-yi-ming-and-opposite-optima] 中的 $\mathcal{L}_A$ 与 $\mathcal{L}_B$。在这条竖线上，$A$ 的敛藏 $1$ 低于扩张 $5/3$，$B$ 的扩张 $2/3$ 低于敛藏 $3$，乘以 $3$ 就是算例中的 $3 < 5$ 与 $2 < 9$；浅色带标出两人最优相反的区间 $1/5 < p < 4/5$。
:::

::: {#def-xuan-ch06-future-window-and-agency-boundary .definition title="有限未来窗口、观察纤维安全策略与控制边界下降模型"}
（**MODEL**）在离散动力系统、部分可观测决策与控制边界框架下，定义“知命”与“立命”的四类核心形式化结构：

1. **有限未来轨道窗口（`futureOrbitWindow`）**：给定状态空间 $X$、单步演化映射 $F : X \to X$、概念读出 $q : X \to B$ 及有限视界步数 $n \in \mathbb{N}$，定义 $n$ 步未来轨道窗口为映射 $W_n : X \to (\mathrm{Fin}(n+1) \to B)$，其中 $W_n(x)(i) := q(F^{[i]}(x))$。对于传统干支流年与十年大运参考模型，取流年相位 $y(t) = t \bmod 60$ 与大运阶段读出 $d(t) = \bigl(d_0 + \varepsilon\lfloor(t-t_0)/10\rfloor\bigr) \bmod 12$（$\varepsilon \in \{\pm 1\}$ 为顺逆行方向），$W_n$ 即列出未来 $n$ 拍的联合干支大运态势。
2. **同预测下的异损最优行动（Decision under Shared Prediction）**：在二元行动空间 $A = \mathrm{Bool} = \{\mathrm{false}, \mathrm{true}\}$（如“退守修身”与“进取妄动”）与固定预测分布下，主体在损失尺度 $L$ 下的唯一最优行动定义为使期望损失严格最小的布尔值 $a^* \in \mathrm{Bool}$。
3. **观察纤维上的确定性安全策略与有限步可达域**：设状态集为 $S$，主体观测映射为 $\mathrm{obs} : S \to O$，状态依赖的合法／安全行动谓词为 $\mathrm{Legal} : S \to A \to \mathrm{Prop}$。若策略 $\pi : O \to A$ 对一切 $s \in S$ 满足 $\mathrm{Legal}(s, \pi(\mathrm{obs}(s)))$，则称 $\pi$ 为**确定性安全策略**；在带环境分支的多步转移下，能够在 $n$ 步内确保不论环境如何演化均能进入目标集的状态集合称为**$n$ 步必胜／可达域** $\mathrm{winRegion}(n)$。
4. **控制边界（Control Boundary）与道德运气下降（Moral Luck Descent）**：设完整历史空间为 $H$（含主体内生抉择与外在环境遭遇），主体的控制读出映射为 $c : H \to C$（孟子所谓“求在我者”：仁义礼智之操行），价值评估映射为 $e : H \to V$。若存在纯控制评估函数 $\bar{e} : C \to V$ 使得 $e = \bar{e} \circ c$，则称评估 $e$ **无道德运气地下降至控制边界 $C$**；反之，若存在两条控制分量完全相同（$c(h_1) = c(h_2)$）却因外在遭遇不同而导致 $e(h_1) \neq e(h_2)$ 的历史 $(h_1, h_2)$，则称 $(h_1, h_2)$ 为评估 $e$ 相对于控制边界 $c$ 的**道德运气见证对（Moral-Luck Witness）**。
:::

::: {#thm-xuan-ch06-future-window-and-same-prediction-opposite-optima .theorem lean="D5/S3/ConceptDynamics/FutureWindows/FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency D5/S3/ConceptDynamics/Decision/SamePredictionOppositeOptima.same_prediction_opposite_unique_optima" title="有限未来窗口最小充分性定理与同预测异最优决策定理"}
在未来窗口信息论与预测决策模块中，以下两项基本定理成立：

1. **有限未来轨道窗口的最小充分性（`finite_future_window_minimal_sufficiency`）**：对任意演化映射 $F : X \to X$、读出映射 $q : X \to B$ 及视界 $n \in \mathbb{N}$，有限未来窗口 $W_n = \mathrm{futureOrbitWindow}(F, q, n)$ 满足：
   - **完备捕获性**：对每一时间拍 $i \in \mathrm{Fin}(n+1)$，$W_n$ 均捕获第 $i$ 步未来读出 $x \mapsto q(F^{[i]}(x))$；
   - **最小充分泛性质**：对任意能够同时捕获全部 $i \in \mathrm{Fin}(n+1)$ 步未来读出的候选映射 $r : X \to C$，$r$ 必然捕获整个未来窗口 $W_n$（即 $W_n$ 可通过 $r$ 分解，$\mathrm{Captures}(r, W_n)$）。
2. **同一预测律下不同损失尺度的相反唯一最优行动（`same_prediction_opposite_unique_optima`）**：在同一预测律（`sharedPrediction`）下，存在两套不同的价值损失函数 `lossA` 与 `lossB`，使得在 `lossA` 下行动 $\mathrm{false}$ 是严格唯一最优解（期望损失严格小于 $\mathrm{true}$），而在 `lossB` 下行动 $\mathrm{true}$ 是严格唯一最优解（期望损失严格小于 $\mathrm{false}$）。
:::

::: proof
第 1 项中，对任意 $i \in \mathrm{Fin}(n+1)$，投影函数 $\pi_i : (\mathrm{Fin}(n+1) \to B) \to B,\, w \mapsto w(i)$ 满足 $\pi_i(W_n(x)) = q(F^{[i]}(x))$，故 $W_n$ 捕获每一步读出；反之，若候选摘要 $r : X \to C$ 捕获每一步读出，即对每个 $i \in \mathrm{Fin}(n+1)$ 均存在解码函数 $g_i : C \to B$ 使得 $q(F^{[i]}(x)) = g_i(r(x))$，则定义联合解码映射 $G : C \to (\mathrm{Fin}(n+1) \to B)$ 为 $G(c)(i) := g_i(c)$，立得对一切 $x \in X$ 有 $G(r(x)) = W_n(x)$，证得 $\mathrm{Captures}(r, W_n)$。第 2 项通过在共享预测权重下显式构造非对称损失表 `lossA` 与 `lossB`，直接核验 `expectedLoss sharedPrediction lossA false < expectedLoss sharedPrediction lossA true` 与 `expectedLoss sharedPrediction lossB true < expectedLoss sharedPrediction lossB false` 同时成立，从而在零额外假设下证明同一预测绝不唯一决定最优行动。完整证明由 Lean 内核检查。
:::

---

## 6.2 知命与立命的控制边界：安全策略纤维判据、有限步可达性与道德运气剥离

既然相同的未来预测在不同的价值准则下会导向不同的行动，那么当一个理性主体在充满不确定性与部分观测的世界中践行“修身立命”时，他的**能动性边界（Agency Boundary）**究竟在哪里？孟子在《尽心上》中给出了中国哲学史上最精辟的控制边界划分：

- **“求则得之，舍则失之，是求有益于得也，求在我者也”**（仁、义、礼、智之内省与道德抉择，完全处于主体控制边界 $c(h)$ 之内）；
- **“求之有道，得之有命，是求无益于得也，求在外者也”**（富贵、穷达、毁誉、寿夭之外在境遇，受制于环境分支与偶发遭遇，越出了主体控制边界）。

下面四条形式化定理从观察纤维、多步控制、边界相对性与道德运气下降四个角度，将这一古典心性—命理哲学刻画为严密的数学判据：

1. **观察纤维上的确定性安全策略存在判据（`deterministic_safe_policy_exists_iff`）**：观察者只能根据当前可见的征兆 $\mathrm{obs}(s) = o$（如卦象或局势读出）来选择行动 $\pi(o) \in A$。什么时候存在一个确定性策略 $\pi : O \to A$ 能够保证在一切可能隐态 $s \in S$ 下都走合法安全之步（“君子不立于危墙之下”）？**当且仅当在每一个观测等价类（观察纤维 $\mathrm{obs}^{-1}(o)$）内部，都存在至少一个对该纤维内全部可能隐态同时合法的公共行动 $a \in A$！** 如果某一个征兆 $o$ 背后混淆了两个需求完全互斥的隐态 $s_1, s_2$（在 $s_1$ 必须进、在 $s_2$ 必须退，无公共安全行动），那么任何仅依赖粗粒化征兆 $o$ 的铁板口诀都注定无法保证万全。
2. **有限视界可达性的多步鲁棒策略充要条件（`finite_horizon_reachability`）**：在带有环境对抗或随机扰动的多步演化中，初态 $s$ 属于 $n$ 步可达／必胜域，当且仅当主体存在一棵深度 $\le n$ 的有界可达策略树（`ReachWithin`），使得在每一步主体选定行动后，**无论外部环境在允许转移集内如何分支，下一步后继态仍全部落回 $n-1$ 步必胜域**（“修身以俟之”的多步归纳保证）。
3. **边界相对能动性与道德运气传递阻碍（`boundary_relative_agency`）**：设主体的外显行动 $a(h) = f(d(h))$ 是其内在决断 $d(h)$ 的函数。一方面，任何在“外显行动层”受控的评价必然在“内在决断层”受控；另一方面，如果某一世俗结果评价 $e(h)$ 在内在决断层已经存在**道德运气见证对**（即两次历史 $h_1, h_2$ 的内在尽心决断完全相同 $d(h_1)=d(h_2)$，却因外部遭遇不同而结果迥异 $e(h_1)\neq e(h_2)$），且从决断到行动的映射 $f$ 是单射，那么该结果评价在外显行动层同样**绝不可能受控**！
4. **道德运气剥离与纯控制评价下降判据（`moral_luck_descent_iff`）**：在有限非空历史空间 $H$ 上，一个价值评估函数 $e : H \to V$ 能够彻底剥离外在偶然运气、唯一地通过主体的控制边界 $c : H \to C$ 分解（$e = \bar{e} \circ c$），**当且仅当对一切控制分量相等的历史 $h_1, h_2 \in H$，只要 $c(h_1) = c(h_2)$ 就必有 $e(h_1) = e(h_2)$**！这就是王充《论衡》区分“操行（$c$）”与“禄命遭遇（外在噪声）”以及孟子“殀寿不贰，修身以俟之，所以立命也”的终极代数表达：为什么君子只以“仁义是否尽心”作为立命的唯一评价尺度 $e_{\text{义}}$？因为在一切评估函数中，**唯有对相同心性操行赋予相同评价的道义尺度，才能百分之百下降到主体自身的控制边界之内，彻底免疫于外在祸福运气的摆布**！

::: {#thm-xuan-ch06-safe-policy-reachability-and-control-descent .theorem lean="D5/S3/ConceptDynamics/Agency/DeterministicSafePolicyExistence.deterministic_safe_policy_exists_iff D5/S3/ConceptDynamics/Control/FiniteHorizonReachability.finite_horizon_reachability D5/S3/ConceptDynamics/Agency/BoundaryRelativeAgency.boundary_relative_agency D5/S3/ConceptDynamics/MoralLuck/MoralLuckDescent.moral_luck_descent_iff" title="确定性安全策略存在判据、有限步可达性、边界相对能动性与道德运气下降定理"}
在主体能动性、有限视界控制与道德运气模块中，以下四项定理成立：

1. **确定性安全策略存在的观察纤维充要判据（`deterministic_safe_policy_exists_iff`）**：对观测映射 $\mathrm{obs} : S \to O$ 与安全合法行动谓词 $\mathrm{Legal} : S \to A \to \mathrm{Prop}$，存在确定性观测策略 $\pi : O \to A$ 使得 $\forall s \in S,\, \mathrm{Legal}(s, \pi(\mathrm{obs}(s)))$，当且仅当每一个观测值 $o \in O$ 的观察纤维均拥有公共合法行动：
   $$
   \Big(\exists\, \pi : O \to A,\; \forall s \in S,\; \mathrm{Legal}\bigl(s, \pi(\mathrm{obs}(s))\bigr)\Big) \;\Longleftrightarrow\; \Big(\forall o \in O,\; \exists a \in A,\; \forall s \in S,\; \mathrm{obs}(s) = o \implies \mathrm{Legal}(s, a)\Big).
   $$
2. **有限视界必胜域与有界可达策略等价（`finite_horizon_reachability`）**：在多步受控转移系统中，状态 $s$ 属于 $n$ 步必胜可达域 $s \in \mathrm{winRegion}(n)$，当且仅当存在 $n$ 步有界可达见证 $\mathrm{ReachWithin}(n, s)$，使其在每一步选定控制行动后对一切允许的环境后继分支均能归纳保持可达。
3. **边界相对能动性与单射行动下的道德运气传递（`boundary_relative_agency`）**：设外显行动通过内在决断分解为 $\mathrm{action} = f \circ \mathrm{decision}$。则：
   - 任何在 $\mathrm{action}$ 边界下受控的评价在 $\mathrm{decision}$ 边界下必受控；
   - 若某评价在 $\mathrm{decision}$ 边界下存在道德运气见证对，且 $f$ 为单射（$\mathrm{Function.Injective}(f)$），则该评价在 $\mathrm{action}$ 边界下必然不受控（失控传递）。
4. **有限历史空间上的道德运气下降充要判据（`moral_luck_descent_iff`）**：在有限非空历史空间 $H$ 上，给定控制读出 $c : H \to C$ 与评估函数 $e : H \to V$，评估 $e$ 可通过控制边界分解（$\exists \bar{e} : C \to V,\; e = \bar{e} \circ c$），当且仅当一切具有相同控制读出的历史均获得相同评估：
   $$
   \Big(\exists\, \bar{e} : C \to V,\; e = \bar{e} \circ c\Big) \;\Longleftrightarrow\; \Big(\forall h_1, h_2 \in H,\; c(h_1) = c(h_2) \implies e(h_1) = e(h_2)\Big).
   $$
:::

::: proof
第 1 项中，正向若策略 $\pi : O \to A$ 处处合法，则对每个 $o \in O$ 直接取 $a = \pi(o)$ 即满足纤维内一切 $\mathrm{obs}(s)=o$ 的状态 $\mathrm{Legal}(s, a)$；反向若每个观测值 $o \in O$ 均存在满足纤维合法性的行动 $a_o$，由选择函数构造 $\pi(o) := a_o$，对任意 $s \in S$ 取 $o = \mathrm{obs}(s)$ 即得 $\mathrm{Legal}(s, \pi(\mathrm{obs}(s)))$。第 2 项对步数视界 $n \in \mathbb{N}$ 作结构归纳：$n=0$ 时必胜域与零步可达同为目标集 $T$；$n = k+1$ 时，一步受控前驱算子要求要么当前已在目标集，要么存在可用行动使一切环境后继均落入 $k$ 步必胜域，与 $\mathrm{ReachWithin}(k+1, s)$ 的递归构造子逐项吻合。第 3 项中，若 $e = g \circ \mathrm{action}$，代入 $\mathrm{action} = f \circ \mathrm{decision}$ 得 $e = (g \circ f) \circ \mathrm{decision}$；反之，若 $(h_1, h_2)$ 满足 $\mathrm{decision}(h_1) = \mathrm{decision}(h_2)$ 但 $e(h_1) \neq e(h_2)$，则 $\mathrm{action}(h_1) = f(\mathrm{decision}(h_1)) = f(\mathrm{decision}(h_2)) = \mathrm{action}(h_2)$（此处甚至无需逆映射，单射性还进一步保证行动层不会合并异决断纤维），故不存在任何 $g$ 使 $e = g \circ \mathrm{action}$。第 4 项即是商映射分解泛性质在有限非空类型上的实现：核条件 $\ker(c) \subseteq \ker(e)$ 成立当且仅当在像集上按代表元求值良定义，并用非空默认元延拓至全控制空间 $C$。完整证明由 Lean 内核检查。
:::

::: {.viz src="fate-window" preset="yi" height="500"}
**君子立命：评价下降到操行。** 四格是孟子的四段历史：操行守义（$c = 1$）或舍义（$c = 0$），时运亨通（$\omega = 1$）或困顿（$\omega = 0$）。君子立命的评价给守义的两段历史都记 $1$、舍义的两段都记 $0$。时间轴逐一检查六对历史，琥珀色框是正在检查的一对，青色连线连接操行相同、评价也相同的两段；六对里没有道德运气见证，右侧求得 $\bar{e}(1) = 1$、$\bar{e}(0) = 0$，即第 4 项中 $e = \bar{e} \circ c$ 的分解。
:::

---

## 6.3 算例审计与历史文献定位：同占异断损益表、观察纤维安全校验与孟子“义—命”四历史分解

为了将先秦至明清关于“命”与“主体能动性”的核心哲学命题与本章六条形式化定理建立逐项对应，我们先将这一理论体系总括如下表：

| 古典命理与心性哲学命题 | 代表文献与核心论断 | 概念动力学与决策控制形式化结构 | 核心充要判据与定理锚点 |
| :--- | :--- | :--- | :--- |
| **推步窗口（大运／流年）** | 干支岁运推步、《周易》观象玩占 | 有限未来轨道窗口 $W_n(x) = (q(F^i x))_{i=0}^n$ | 捕获 $0\dots n$ 拍观测的最小充分统计量（`finite_future_window_minimal_sufficiency`） |
| **同占异断（知命而后择义）** | 《周易·系辞》“君子动则观其变而玩其占” | 同一预测分布下异损函数的期望损失极小化 | 同一预测律下 `lossA` 与 `lossB` 导出相反唯一最优行动（`same_prediction_opposite_unique_optima`） |
| **不立危墙（审时知止）** | 《孟子·尽心上》“知命者不立乎严墙之下” | 粗粒化观测映射 $\mathrm{obs} : S \to O$ 上的确定性安全策略 $\pi$ | 存在安全策略 $\pi$ 当且仅当每个观察纤维 $\mathrm{obs}^{-1}(o)$ 具公共合法行动（`deterministic_safe_policy_exists_iff`） |
| **修身以俟（多步鲁棒立命）** | 《孟子》“修身以俟之”、《了凡四训》改命之学 | 对抗／随机环境分支下的有限视界必胜域 $\mathrm{winRegion}(n)$ | $s \in \mathrm{winRegion}(n) \iff$ 存在应付一切允许后继的 $n$ 步可达策略（`finite_horizon_reachability`） |
| **求在我者 vs 求在外者** | 《孟子》义命之辨、王充《论衡》操行与遭遇 | 控制边界 $c : H \to C$、行动分解 $a = f \circ d$ 与评价下降 $e = \bar{e} \circ c$ | 道德运气在单射行动下不可消除（`boundary_relative_agency`）；评价下降 $\iff$ 同控制同评价（`moral_luck_descent_iff`） |

在此基础上，我们在下面的算例中通过三个具体的有限手算模型，直观验证 [@thm-xuan-ch06-future-window-and-same-prediction-opposite-optima] 的“同占异断”机制与 [@thm-xuan-ch06-safe-policy-reachability-and-control-descent] 的“观察纤维安全策略”及“义—命分离”判据。

::: {#ex-xuan-ch06-mencius-yi-ming-and-opposite-optima .example title="“同占异断”双主体期望损失审计、观察纤维安全判据与孟子“求在我者 vs 求在外者”四历史分解表"}
1. **同一流年预测下的相反唯一最优决策（同占异断手算核验）**：
   设某流年窗口 $W_1$ 对未来岁运给出**完全相同的二元态势预测律**：风调雨顺（状态 $s_0$，权重 $p_0 = 2$）与岁荒险阻（状态 $s_1$，权重 $p_1 = 1$）。二元行动集为 $a \in \{\mathrm{false}\text{（敛藏守正）},\; \mathrm{true}\text{（激进扩张）}\}$。考察两位秉持不同价值尺度的决策者：
   - **审慎君子主体 $A$（底线防患损失 $\mathcal{L}_A$）**：在顺境 $s_0$ 下，敛藏 $\mathrm{false}$ 损失为 $1$，扩张 $\mathrm{true}$ 损失为 $0$；但在险境 $s_1$ 下，敛藏 $\mathrm{false}$ 损失为 $1$，而激进扩张 $\mathrm{true}$ 招致倾覆重损 $5$。其加权期望损失为：
     $$
     E_A(\mathrm{false}) = 2 \times 1 + 1 \times 1 = 3 \;<\; E_A(\mathrm{true}) = 2 \times 0 + 1 \times 5 = 5 \quad\Longrightarrow\quad a_A^* = \mathrm{false}\text{（唯一最优：敛藏守正）}.
     $$
   - **逐利冒险主体 $B$（机会主义损失 $\mathcal{L}_B$）**：在顺境 $s_0$ 下，错失扩张机会（选 $\mathrm{false}$）的踏空损失高达 $4$，选 $\mathrm{true}$ 损失为 $0$；在险境 $s_1$ 下，选 $\mathrm{false}$ 损失为 $1$，选 $\mathrm{true}$ 损失为 $2$。在与主体 $A$ **分毫不差的同一预测权重 $(2, 1)$** 下，其加权期望损失为：
     $$
     E_B(\mathrm{true}) = 2 \times 0 + 1 \times 2 = 2 \;<\; E_B(\mathrm{false}) = 2 \times 4 + 1 \times 1 = 9 \quad\Longrightarrow\quad a_B^* = \mathrm{true}\text{（唯一最优：激进扩张）}.
     $$
   这严格印证了 [@thm-xuan-ch06-future-window-and-same-prediction-opposite-optima] 第 2 项：预测窗口本身从不替人作决定；在同一占断下，价值函数（义利之辨）才是决定最优行动的枢机。
2. **观察纤维上的安全策略判据手算验证（“不立乎严墙之下”）**：
   设隐态空间 $S = \{s_1, s_2, s_3\}$，行动集 $A = \{\text{进},\, \text{退},\, \text{守}\}$。各隐态的合法安全行动集分别为：
   $$
   \mathrm{Legal}(s_1) = \{\text{进},\, \text{守}\}, \qquad \mathrm{Legal}(s_2) = \{\text{退},\, \text{守}\}, \qquad \mathrm{Legal}(s_3) = \{\text{进},\, \text{退}\}.
   $$
   - 若粗粒化观测 $\mathrm{obs}_1$ 将 $\{s_1, s_2\}$ 归入同一征兆纤维 $o_{\mathrm{A}}$（将 $s_3$ 归入 $o_{\mathrm{B}}$）：由于纤维交集 $\mathrm{Legal}(s_1) \cap \mathrm{Legal}(s_2) = \{\text{守}\} \neq \varnothing$ 且 $\mathrm{Legal}(s_3) \neq \varnothing$，由 [@thm-xuan-ch06-safe-policy-reachability-and-control-descent] 第 1 项，存在确定性安全策略 $\pi(o_{\mathrm{A}}) = \text{守}$、$\pi(o_{\mathrm{B}}) = \text{进}$。
   - 若观测更为模糊，将 $\{s_1, s_2, s_3\}$ 全部混淆为单一征兆 $o_*$：由于三态交集 $\mathrm{Legal}(s_1) \cap \mathrm{Legal}(s_2) \cap \mathrm{Legal}(s_3) = \varnothing$，任何单一行动都会在至少一个隐态下触雷，故确定性安全策略严格不存在——此时必须先增进辨识（细化观测分解纤维）或避开该盲区。
   - **两步有限视界可达域核验**：若目标集为 $T = \{s_1\}$，且在状态 $s_2$ 下采取合法行动“守”时，环境允许的后继分支集为 $\{s_1, s_2\}$（可能原地滞留 $s_2$），而在状态 $s_2$ 下采取合法行动“退”时，环境后继唯一确定为 $\{s_1\} \subseteq T$，则由 [@thm-xuan-ch06-safe-policy-reachability-and-control-descent] 第 2 项，$s_2 \in \mathrm{winRegion}(1)$ 由行动“退”见证；反之，若在状态 $s_3$ 下无论选“进”还是“退”，环境后继均包含一个无法在 $1$ 步内抵御的陷阱分支，则 $s_3 \notin \mathrm{winRegion}(2)$。
3. **孟子“求在我者（操行控制 $c$）”与“求在外者（境遇结果 $e$）”的四历史矩阵审计**：
   设历史空间 $H = \{h_{00}, h_{01}, h_{10}, h_{11}\}$ 由主体的内生道德控制 $c(h) \in \{0\text{（舍义苟且）},\, 1\text{（尽心守义）}\}$ 与外在偶然境遇 $\omega(h) \in \{0\text{（时运不济）},\, 1\text{（时运亨通）}\}$ 共同张成。对比世俗成败评价 $e_{\text{禄}}(h)$ 与君子立命评价 $e_{\text{义}}(h)$：

   | 历史轨迹 $h \in H$ | 主体操行控制 $c(h)$（求在我者） | 外在时运遭遇 $\omega(h)$（求在外者） | 世俗禄命结果 $e_{\text{禄}}(h)$ | 君子立命评估 $e_{\text{义}}(h)$ | 控制边界下降与道德运气审计 |
   | :---: | :---: | :---: | :---: | :---: | :--- |
   | **$h_{11}$** | $1$（修身守义） | $1$（时运亨通） | $+10$（得志行道） | $+1$（仰不愧天） | 与 $h_{10}$ 同控制 $c=1$，但 $e_{\text{禄}}(h_{11}) \neq e_{\text{禄}}(h_{10})$ |
   | **$h_{10}$** | $1$（修身守义） | $0$（困顿厄穷） | $-5$（颜回箪瓢） | $+1$（穷不失义） | $(h_{11}, h_{10})$ 构成 $e_{\text{禄}}$ 的**道德运气见证对** |
   | **$h_{01}$** | $0$（舍义枉道） | $1$（侥幸得势） | $+8$（小人得志） | $0$（失其本心） | 与 $h_{00}$ 同控制 $c=0$，但 $e_{\text{禄}}(h_{01}) \neq e_{\text{禄}}(h_{00})$ |
   | **$h_{00}$** | $0$（舍义枉道） | $0$（事败身裂） | $-10$（进退失据） | $0$（自取其辱） | $e_{\text{义}}(h) \equiv \bar{e}_{\text{义}}(c(h))$ **零道德运气精确下降**！ |

   由 [@thm-xuan-ch06-safe-policy-reachability-and-control-descent] 第 3、4 项：世俗禄命评价 $e_{\text{禄}}$ 因存在道德运气见证对 $(h_{11}, h_{10})$（颜回守仁而早夭、善人尽心而遇饥荒），无法通过主体控制边界 $c$ 分解（“得之有命，求在外者也”）；而君子立命评价 $e_{\text{义}}$ 在每个控制纤维 $c^{-1}(1) = \{h_{11}, h_{10}\}$ 与 $c^{-1}(0) = \{h_{01}, h_{00}\}$ 上恒为常数，故唯一分解为 $e_{\text{义}} = \bar{e}_{\text{义}} \circ c$（“求则得之，求在我者也”）！
:::

::: {.viz src="fate-window" preset="agree" height="500"}
**险境概率到 0.9，两人都敛藏。** 损失表仍是算例第 1 项中的 $\mathcal{L}_A$ 与 $\mathcal{L}_B$，琥珀色竖线移到 $p = 0.9$：$A$ 的敛藏 $1$ 低于扩张 $4.5$，$B$ 的敛藏 $1.3$ 也低于扩张 $1.8$，两人的最优相同。两张表只在浅色带 $1/5 < p < 4/5$ 内给出相反的最优，切换点 $p = 1/5$ 与 $p = 4/5$ 由两条线的交点算出。[@thm-xuan-ch06-future-window-and-same-prediction-opposite-optima] 第 2 项断言的是存在一个预测与两套损失使最优相反，并不是说任意两张损失表在任意预测下都相反。
:::

::: {#rem-xuan-ch06-mencius-mozi-wangchong-liaofan-literature .remark title="文献考据：孟子“知命立命”、墨子《非命》、王充《论衡》与袁了凡《了凡四训》的理性脉络"}
中国思想史上关于“命”与“人（能动性）”的辩证交锋，构成了世界哲学中最悠久的理性反宿命论传统之一。战国时期，墨子在《墨子·非命上/中/下》中首次提出检验宿命论的三大认识论准则（“三表法”：本之于古者圣王之事、原察百姓耳目之实、发以为刑政观其中国家百姓人民之利），指出宿命论将“强必治、不强必乱”的控制因果曲解为先天定数，实乃“天下之大害”；孟子在《孟子·尽心上》中则区分了认识论上的**“知命”**（认清外在环境的客观规律与不受控边界，故“知命者不立乎严墙之下”，对应观察纤维安全策略 `deterministic_safe_policy_exists_iff`）与实践伦理学上的**“立命”**（将价值评估从不可控的外在境遇收归完全可控的内在心性修持，对应道德运气剥离定理 `moral_luck_descent_iff`）。至东汉，王充在《论衡·命禄／偶会／初禀》中系统剖析了内生德行才智（操行）与外部偶然碰撞（遭遇、幸偶）的正交独立性；明代万历年间，袁黄（了凡）在《了凡四训·立命之学》（约 1602 年）中更以亲身经历阐明：邵雍皇极数所能算准的，仅是不加自省、随顺习气惯性滑行的固定动力学轨道 $F^{[k]}(x_0)$；一旦主体引入反思控制与价值重构，固定轨道预测便被受控可达流所改写。本章的形式化定理为这一跨越两千年的“知命—立命”传统提供了严格的现代决策与控制论注脚。
:::

本章的未来窗口、同预测异最优与控制边界都可以在下面的完整实验里逐一操作：窗口场景可以点表格翻转四象的吉凶读出，决断场景可以改两张损失表里的每一个数并拖动预测 $p$，立命场景可以改四段历史的评价，看道德运气见证与分解 $\bar{e}$ 如何此消彼长。

::: {.viz src="fate-window" height="500"}
命理窗口的完整实验。三个场景共用一条时间轴，左侧的实验卡就是本章与 6.1、6.2 两节引用的图；纤维与解码表、期望损失与切换点、六对历史的检查都由页面实时算出，只是数值演示，定理的依据是右侧列出的冻结声明。
:::
