# 6.1 占卜窗口与信息边界：有限未来预测窗口最小充分性与征兆观察等价核

> *“探赜索隐，钩深致远，以定天下之吉凶，成天下之亹亹者，莫大乎蓍龟。”* —— 《周易·系辞上》

在第六章导论中，我们提出了一个贯穿中国象数哲学与现代信息论的核心命题：无论是《周易》的六十四卦占断，还是干支历法的“十年大运、一岁流年”，任何基于有限符号的推步系统都不可能、也不必去透视无穷未来的全部微观细节，而是对某个给定的**有限未来预测窗口**（Finite Future Prediction Horizon）与选定的**可观测读出**（Observation Readout）构造充分接口。

《周易·系辞上》所谓“探赜索隐，钩深致远”，以及“彰往而察来，而微显阐幽”，如果剥离一切神秘主义修饰，在概念动力学与统计充分性（Sufficiency）理论中究竟对应着怎样精确的数学边界？本节从三个递进的信息论定理出发，对占卜符号系统的能力与极限给出零歧义的刻画：

1. **有限未来窗口与多目标元组的最小充分性**：给定确定性状态更新 $F : X \to X$、目标读出 $q : X \to B$ 与有限未来视界 $n \in \mathbb{N}$，为什么从时刻 $0$ 到时刻 $n$ 的联合轨道窗口 $W_n(x) = \bigl(q(x), q(F(x)), \dots, q(F^n(x))\bigr)$ 恰好是预测该视界内一切观测走势的**唯一最小充分接口**（Minimal Sufficient Interface）？更一般地，对于任意可能相互依赖的指标化目标族 $\{q_i\}_{i \in I}$，为什么一个征兆读出能决定族中每一个目标，当且仅当它能决定整个目标元组？
2. **普遍充分性分解与征兆观察等价核的对偶序**：一个盘面或卦象读出 $D$ 在什么充要条件下足以决定某一未来吉凶目标读出 $C$？**普遍充分性分解定理**（`universal_sufficiency_factorization`）与**概念核序对偶定理**（`effective_refines_iff_reverse_kernel`）证明：目标 $C$ 能通过征兆 $D$ 分解（$D$ 细化 $C$），当且仅当在 $D$ 的每一个**观察等价核纤维**（Omen Equivalence Fiber，即给出完全相同卦象或八字盘面的全部微观状态集合）上，目标 $C$ 的取值恒为常数（$\ker(D) \subseteq \ker(C)$）。这意味着：**任何符号占卜系统的分辨率绝对不可能超越其自身观察等价核的粗细边界**！
3. **资源受限知识的单调性与语义充分—有限算力分离定理**：即便一个征兆接口 $D$ 在信息论（语义核包含 $\ker(D) \subseteq \ker(C)$）意义上已经完备包含了目标 $C$ 的全部信息，推步者在有限的计算或解卦规则预算 $r$ 下能否一定把 $C$ 解码出来？**资源单调受限知识定理**与**语义资源分离定理**证明：虽然可用分类器预算从 $r$ 增至 $s \ge r$ 时可辨识知识单调不减，但只要有限预算内负担得起的解码函数族规模小于征兆像集上的全函数空间，就**必然存在信息上完全可由征兆决定、却在有限推步预算内无法解码的目标谓词**！

---

## 6.1.1 有限未来轨道窗口与多目标元组的最小充分性泛性质

在传统象数推步中，设宇宙或社会人事的完整微观状态空间为 $X$，单步时间演化（如一岁流年或一时辰更替）为确定性映射 $F : X \to X$，而推步者关心的宏观态势读出（如岁运丰歉、干支生克或爻位吉凶）为概念映射 $q : X \to B$。在有限视界 $n \in \mathbb{N}$ 内，状态 $x \in X$ 激发的未来观测轨迹为 $(n+1)$-元组 $(q(F^0 x), q(F^1 x), \dots, q(F^n x))$。

人们常问：为什么易学需要六爻（$2^6 = 64$ 卦）、干支需要四柱八字，而不是仅用一个单一标量符号来概括整个未来窗口？下面的最小充分性定理给出严格解答：任何能够无损预测 $0 \le i \le n$ 每一拍观测走势 $q(F^i x)$ 的征兆接口 $r : X \to R$，都必须作为联合未来窗口 $W_n$ 的加细（即 $W_n$ 必然唯一地穿过 $r$ 的实现像集进行分解）。因此，$W_n$ 在所有充分预测接口中具有最小的信息体积——任何比 $W_n$ 更粗的压缩都会丢失至少一拍未来信息，而任何比 $W_n$ 更细的盘面细节对于该 $n$ 步窗口的读出而言都是冗余的。

::: {.definition #def-xuan-ch06-s01-finite-horizon-window-and-omen-kernel title="有限未来预测窗口、征兆观察等价核与资源受限分类器"}
（**MODEL**）在非空状态空间 $X$、确定性演化 $F : X \to X$ 与概念读出框架下，定义以下四项形式化结构：

1. **实现未来联合窗口（Realized Future Window）与原始观测元组**：给定观测读出 $q : X \to B$ 与视界步数 $n \in \mathbb{N}$，定义 $n$ 步未来窗口读出为 $W_n(x) := \bigl(q(F^0 x), q(F^1 x), \dots, q(F^n x)\bigr) \in (\mathrm{Fin}(n+1) \to B)$；其制限到实际可达像集 $\mathrm{Im}(W_n)$ 上的满射接口称为实现联合窗口。
2. **征兆观察等价核（Omen Equivalence Kernel）与细化关系（`Refines`）**：对任意征兆或盘面读出映射 $D : X \to Y_D$，其观察等价核定义为二元等价关系

   $$
   \ker(D) := \bigl\{(x_1, x_2) \in X \times X \;\big|\; D(x_1) = D(x_2)\bigr\}.
   $$

   称读出 $D$ **细化**（或决定）目标读出 $C : X \to Y_C$，记作 $\mathrm{Refines}(C, D)$，若存在因子解码映射 $f : Y_D \to Y_C$ 使得 $C = f \circ D$（即 $C$ 穿过 $D$ 分解）。
3. **多目标联合元组（Multi-Target Tuple）**：对任意指标集 $I$ 及可能相互耦合的目标读出族 $\{C_i : X \to Y_i\}_{i \in I}$，其联合元组读出定义为 $\mathbf{C}_I : X \to \prod_{i \in I} Y_i$，$\mathbf{C}_I(x)(i) := C_i(x)$。
4. **资源受限统一分类器（Resource-Bounded Classifier）**：给定证据读出 $E : X \to Y_E$、预算参数 $r$ 及随预算单调增长的可负担分类程序集 $\mathcal{P}(r) \subseteq (Y_E \to \mathrm{Bool})$，若对状态谓词 $P : X \to \mathrm{Bool}$ 存在程序 $g \in \mathcal{P}(r)$ 使得 $P = g \circ E$，则称 $P$ 在预算 $r$ 下通过证据 $E$ 具有统一有界分类器。
:::

上述定义为衡量一切占测与预测模型的“信息容量”与“分辨极限”提供了严格的数学标尺。下面我们先陈述有限未来窗口与多目标元组的最小充分性定理。

::: {.theorem #thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency title="有限未来预测窗口最小充分性定理与多目标联合元组分解定理" lean="D5/S3/ConceptDynamics/FutureWindows/FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency D5/S3/ConceptDynamics/Sufficiency/FiniteWindowMinimalSufficiency.finite_window_minimal_sufficiency D5/S3/ConceptDynamics/Refinement/MultiTargetMinimalSufficiency.multi_target_minimal_sufficiency"}
在未来窗口与多目标充分性模块中，以下三项最小充分性泛性质定理成立：

1. **实现未来窗口的最小充分性（`finite_future_window_minimal_sufficiency`）**：对任意观测读出 $q$、确定性演化更新 $F$ 与有限视界 $n \in \mathbb{N}$，每一拍实现观测 $x \mapsto q(F^i x)$（$0 \le i \le n$）均穿过实现联合窗口分解；反之，若每一拍实现观测均穿过某一候选接口 $r$ 的实现像集分解，则整个实现联合窗口也必然穿过 $r$ 的实现像集分解。
2. **非空状态空间上原始观测元组的最小充分性（`finite_window_minimal_sufficiency`）**：在非空状态类型 $X$ 上，从时刻 $0$ 到时刻 $n$ 的原始观测元组 $W_n(x) = (q(F^i x))_{i=0}^n$ 决定每一拍实现轨道观测；同时，原始元组 $W_n$ 穿过任何其原始坐标类型能够决定每一拍实现观测的接口 $r$ 分解。
3. **任意指标化多目标族的联合元组最小充分性（`multi_target_minimal_sufficiency`）**：对任意指标化（且各分量间可能存在相依关系）的目标族 $\{C_i\}_{i \in I}$，一个读出接口 $r$ 决定族中的每一个目标成员 $C_i$，当且仅当 $r$ 决定所有目标值构成的联合元组 $\mathbf{C}_I$；该联合元组决定每一个分量，并穿过一切联合充分接口分解。
:::

::: {.proof}
第 1 项（`finite_future_window_minimal_sufficiency`）与第 2 项（`finite_window_minimal_sufficiency`）利用积类型的泛性质：在正向，第 $i$ 个坐标投影 $\pi_i$ 直接从联合窗口元组中提取第 $i$ 拍轨道读出 $q(F^i x)$；在反向，若对每个 $i \in \mathrm{Fin}(n+1)$ 均存在因子映射 $g_i$ 从候选接口 $r$ 的像集（或非空状态空间延拓后的完整坐标类型）恢复 $q(F^i x) = g_i(r(x))$，则将各分量因子拼装为映射 $G(z)(i) := g_i(z)$，即得 $G(r(x)) = W_n(x)$，证明联合窗口穿过 $r$ 分解。第 3 项（`multi_target_minimal_sufficiency`）将上述有限时间窗口 $\{0, \dots, n\}$ 推广至任意指标集 $I$ 上的依值乘积 $\prod_{i \in I} Y_i$，证明逐分量可分解性与乘积元组可分解性完全等价。完整证明由 Lean 内核检查。
:::

---

## 6.1.2 普遍充分性分解与征兆观察等价核的逆序对偶

在传统术数实践中，人们常常争论不同占法（如纳甲六爻、梅花易数、四柱八字、奇门九宫）的优劣。从数学本质上看，任何一种占法或盘面读出 $D : X \to Y_D$ 所做的唯一事情，就是将状态空间 $X$ 划分为若干个互不相交的**观察等价纤维**（Equivalence Fibers）$D^{-1}(y)$：凡是落在同一个纤维内的两个真实状态 $x_1, x_2 \in X$，在盘面上呈现的卦象或干支符号分毫不差（$D(x_1) = D(x_2)$）。

下面的普遍充分性分解定理与概念核序对偶定理指出：**一个征兆读出 $D$ 能够无歧义地决定目标读出 $C$，当且仅当 $D$ 的观察等价核比 $C$ 的等价核更细（$\ker(D) \subseteq \ker(C)$），即在每一个同卦或同八字的纤维内部，目标结果 $C$ 绝不发生分歧**！

::: {.theorem #thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality title="普遍充分性三款等价分解定理与有效概念读出的等价核逆序对偶定理" lean="D5/S3/ConceptDynamics/Sufficiency/UniversalSufficiencyFactorization.universal_sufficiency_factorization D5/S3/ConceptDynamics/Refinement/ConceptKernelOrderDuality.effective_refines_iff_reverse_kernel"}
在概念充分性与等价核对偶模块中，以下两项核心结构定理成立：

1. **普遍充分性三款等价定理（`universal_sufficiency_factorization`）**：在非空状态类型 $X$ 上，对任意候选读出 $D$ 与目标读出 $C$，以下三项陈述互相等价：

   - **正则目标细化**：读出 $D$ 细化正则目标读出 $C$；
   - **全坐标因子映射存在性**：存在从读出 $D$ 的整个坐标类型到实现目标像集 $\mathrm{Im}(C)$ 的因子映射 $f$，使得在全域上恢复 $C$；
   - **读出纤维上的目标常值性**：目标 $C$ 在读出 $D$ 的每一个观察纤维上恒为常数（即 $\forall x_1, x_2 \in X,\; D(x_1) = D(x_2) \implies C(x_1) = C(x_2)$）。

2. **有效满射读出的细化与等价核逆序对偶（`effective_refines_iff_reverse_kernel`）**：对任意有效（满射）概念读出 $C$ 与 $D$，目标 $C$ 穿过征兆 $D$ 分解（$D$ 细化 $C$），当且仅当每一对具有相同 $D$ 读出的状态必具有相同的 $C$ 读出：

   $$
   \bigl(\exists\, f,\; C = f \circ D\bigr) \;\Longleftrightarrow\; \bigl(\forall x_1, x_2 \in X,\; D(x_1) = D(x_2) \implies C(x_1) = C(x_2)\bigr).
   $$
:::

::: {.proof}
第 1 项（`universal_sufficiency_factorization`）与第 2 项（`effective_refines_iff_reverse_kernel`）揭示了商映射泛性质的精确对偶：若存在因子 $f$ 满足 $C = f \circ D$，则当 $D(x_1) = D(x_2)$ 时必有 $C(x_1) = f(D(x_1)) = f(D(x_2)) = C(x_2)$，故目标在 $D$-纤维上恒为常数；反之，若 $\ker(D) \subseteq \ker(C)$，则在 $D$ 的实现像集 $\mathrm{Im}(D)$ 上，对每个实现值 $y = D(x)$ 指派 $f(y) := C(x)$ 是与代表元 $x$ 选取无关的良定义映射（在有效满射情形下 $\mathrm{Im}(D) = Y_D$ 已覆盖全坐标域；在一般非空状态空间情形下，对 $Y_D \setminus \mathrm{Im}(D)$ 上的未实现坐标指派由非空状态见证生成的默认目标像元），即得全域因子分解 $C = f \circ D$。完整证明由 Lean 内核检查。
:::

为了直观展现各常见占测体系的观察等价核容量，我们将《周易》与传统干支术数的符号空间基数、等价核划分粒度及适用视界对比如下：

| 传统符号推步接口 $D$ | 符号实现像集规模 $|\mathrm{Im}(D)|$ | 观察等价核 $\ker(D)$ 的最大分辨块数 | 超过该等价核时的信息论后果 |
| :--- | :---: | :---: | :--- |
| **太极／两仪单爻读出** | $2^1 = 2$ | $2$ 个等价核纤维（阴／阳） | 无法分辨任何 $\ge 3$ 状态的未来轨迹 |
| **四象／八卦单经卦** | $2^2 = 4$ ／ $2^3 = 8$ | $4$ 个或 $8$ 个等价核纤维 | 仅能覆盖短视界或高度对称的粗粒化目标 |
| **周易六十四重卦（本卦）** | $2^6 = 64$ | $64$ 个本卦等价核纤维 | 同卦纤维内若目标非常值，必发生占断混叠 |
| **本卦配之卦（六爻动变）** | $64 \times 64 = 4{,}096$ | $4{,}096$ 个本之卦联合纤维 | 对应两拍联合窗口 $W_1$，显著收紧等价核 |
| **六十甲子四柱（八字）** | $\le 60^4 = 12{,}960{,}000$ | 约 $5.18 \times 10^5$ 个实际可达历法纤维 | 同八字同纤维内的一切个体在盘面上绝对不可区分 |

由表可见：哪怕把符号接口扩展到四柱八字的数十万个等价类，只要现实世界的状态空间 $X$ 严格大于盘面像集 $|\mathrm{Im}(D)|$，观察等价核 $\ker(D)$ 的每一个纤维内部就必然包含大量盘面完全相同而真实轨迹迥异的微观状态——这就是为什么古今“同年同月同日同时生人”在盘面读出 $D$ 上处于同一等价核纤维，而任何越出 $\ker(D)$ 常值范围的个体命运差异都绝对不可能单靠盘面符号推导出来。

这一判断可以落实为一个关于断语错误的下界。设两个真实状态落在同一个盘面纤维里，却分属一吉一凶。无论断法如何精巧，只要它只看盘面，就必须对这两个状态给出同一断语，于是至少错一个；而且这个下界无法再改进，常值断语恰好只错一个。

::: {.theorem #thm-xuan-ch06-s01-mixed-fiber-decision-error title="混合证据纤维上的零错误不可能定理与误差下界紧性" lean="D5/S3/ConceptDynamics/Decision/MixedFiberZeroErrorImpossible.mixed_fiber_zero_error_impossible D5/S3/ConceptDynamics/Decision/MixedFiberZeroErrorImpossible.mixed_fiber_error_bound_is_tight"}
设 $\mathrm{evidence} : \mathrm{State} \to \mathrm{Evidence}$ 为证据读出，$\mathrm{label} : \mathrm{State} \to \mathrm{Bool}$ 为真实标签。若状态 $x, y$ 满足 $\mathrm{evidence}(x) = \mathrm{evidence}(y)$、$\mathrm{label}(x) = \mathrm{true}$ 且 $\mathrm{label}(y) = \mathrm{false}$，则：

1. **零错误不可能（`mixed_fiber_zero_error_impossible`）**：对每一条只依赖证据的确定性判定规则 $\mathrm{decide} : \mathrm{Evidence} \to \mathrm{Bool}$，都有 $\mathrm{decide}(\mathrm{evidence}(x)) \neq \mathrm{label}(x)$ 或 $\mathrm{decide}(\mathrm{evidence}(y)) \neq \mathrm{label}(y)$。
2. **误差下界紧（`mixed_fiber_error_bound_is_tight`）**：记 $\mathrm{pairErrorCount}(\mathrm{decide}; x, y)$ 为规则在 $x$ 与 $y$ 上的出错次数之和，则对每条规则都有 $1 \le \mathrm{pairErrorCount}(\mathrm{decide}; x, y)$，并且存在一条规则使 $\mathrm{pairErrorCount}(\mathrm{decide}; x, y) = 1$。
:::

::: {.proof}
因证据相同，规则在两点给出同一个布尔值 $\mathrm{decide}(\mathrm{evidence}(x)) = \mathrm{decide}(\mathrm{evidence}(y))$。若它在 $x$ 处正确，该值为 $\mathrm{true}$，在 $y$ 处便与 $\mathrm{false}$ 不符；否则它在 $x$ 处已错。紧性由常值规则见证：恒判 $\mathrm{true}$ 的规则在 $x$ 处正确、在 $y$ 处出错，恰错一次。完整证明由 Lean 内核检查。
:::

套用于上表：同一八字纤维里只要既有发达者也有困顿者，任何仅凭八字的吉凶断法都至少断错其中一人。这不是推步者功力不足，而是盘面接口本身的信息上限。

---

## 6.1.3 有限算力下的解卦瓶颈：资源单调受限知识与语义—资源分离定理

既然只要观察等价核满足 $\ker(D) \subseteq \ker(C)$，征兆 $D$ 就已经在信息论（语义充分性）意义上决定了目标 $C$，那么这是否意味着任何掌握了盘面 $D(x)$ 的推步者都能在实际操作中算出 $C(x)$？

下面的定理打破了“信息存在即等于可计算知晓”的朴素假设：哪怕目标谓词在证据纤维上完全恒定（结构上百分之百可辨识），只要推步者手中可负担的解卦分类器集合 $\mathcal{P}(r)$ 受限于有限预算 $r$，就必然存在语义上已由盘面唯一决定、却超出有限规则库解码能力的盲区！

::: {.theorem #thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap title="资源单调受限知识定理、结构知识与零预算分离反例及语义—有限资源分离定理" lean="D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.resource_monotone_bounded_knowledge D5/S3/ConceptDynamics/BoundedKnowledge/ResourceMonotoneBoundedKnowledge.structural_knowledge_not_bounded_counterexample D5/S3/ConceptDynamics/Refinement/SemanticResourceSeparation.semantic_sufficiency_can_exceed_finite_resources"}
在受限知识与语义—资源分离模块中，以下三项定理成立：

1. **资源单调下的受限知识保持定理（`resource_monotone_bounded_knowledge`）**：若可用分类器集合随预算单调增长（$r \le s \implies \mathcal{P}(r) \subseteq \mathcal{P}(s)$），则在可容许锚点 $x^*$ 处为真且在预算 $r$ 下通过证据具有统一分类器的谓词，在任意更高预算 $s \ge r$ 下仍然具有受限知识。
2. **结构知识不蕴含受限知识的反例（`structural_knowledge_not_bounded_counterexample`）**：在布尔状态空间上，存在一个在可容许锚点处为真且在证据纤维上严格常值的谓词（因而具备完备的结构／语义知识），但在零预算的空程序族下不存在受限知识分类器。
3. **语义充分性超越有限资源预算定理（`semantic_sufficiency_can_exceed_finite_resources`）**：设实现读出像集 $\mathrm{Im}(D)$ 与非空有限输出类型 $Y$ 满足 $|Y| \ge 2$。若有限可负担因子映射集 $\mathcal{F}_{\mathrm{budget}}$ 的基数严格小于从 $\mathrm{Im}(D)$ 到 $Y$ 的全部函数空间基数 $|Y|^{|\mathrm{Im}(D)|}$，则必存在某个在语义上完全穿过读出 $D$ 分解的目标读出 $C$，它在预算集合 $\mathcal{F}_{\mathrm{budget}}$ 内不存在任何可负担的解码因子。
:::

::: {.proof}
第 1 项（`resource_monotone_bounded_knowledge`）直接由分类器族的单调包含关系 $\mathcal{P}(r) \subseteq \mathcal{P}(s)$ 将预算 $r$ 下的统一分类器见证提升为预算 $s$ 下的见证。第 2 项（`structural_knowledge_not_bounded_counterexample`）在 $\mathrm{Bool}$ 上取恒等证据读出（纤维为单点集，任何谓词在纤维上自动常值），而取预算 $0$ 的可用分类程序族为空集 $\varnothing$，从而直接分离结构常值性与资源受限可计算性。第 3 项（`semantic_sufficiency_can_exceed_finite_resources`）应用有限集抽屉原理（Pigeonhole Principle）：每一个从实现像集 $\mathrm{Im}(D)$ 到 $Y$ 的函数 $g : \mathrm{Im}(D) \to Y$ 都通过复合 $C_g := g \circ D$ 定义了一个语义上穿过 $D$ 分解的目标读出，且不同函数 $g_1 \neq g_2$ 在 $\mathrm{Im}(D)$ 上必至少在某一点 $D(x)$ 处取值不同（即 $C_{g_1} \neq C_{g_2}$）；当 $|\mathcal{F}_{\mathrm{budget}}| < |Y|^{|\mathrm{Im}(D)|}$ 时，必有至少一个语义充分目标 $C_g$ 落在 $\mathcal{F}_{\mathrm{budget}}$ 的覆盖范围之外。完整证明由 Lean 内核检查。
:::

这一组三联定理将传统术数中常见的两类认识论混淆彻底廓清：

- **第一重边界（观察等价核盲区）**：当 $\ker(D) \not\subseteq \ker(C)$ 时，同一卦象或八字纤维内部本身就包含着吉凶相反的真实状态，此时不是“解卦功力不够”，而是符号接口 $D$ 在信息论上根本不包含区分它们的信息；
- **第二重边界（有限算力解码盲区）**：即使 $\ker(D) \subseteq \ker(C)$（信息上已可唯一决定），只要推步者依赖的经验口诀库 $\mathcal{F}_{\mathrm{budget}}$ 规模有限，面对指数级膨胀的函数空间 $|Y|^{|\mathrm{Im}(D)|}$，也必然存在语义充分却在有限预算内不可解码的盲区。

---

## 6.1.4 算例审计：四状态卦爻未来窗口、等价核包含校验与有限口诀表容量盲区

我们在下面的算例中，对一个具体的 $4$ 状态演化系统手算构造 $2$ 步未来预测窗口 $W_2$，利用等价核包含关系 $\ker(D) \subseteq \ker(C)$ 检验不同占测读出的充分性，并定量演示为何有限条断卦口诀无法覆盖全部语义充分目标。

::: {.example #ex-xuan-ch06-s01-yijing-horizon-window-and-kernel-refinement-audit title="四象状态两步未来窗口最小充分性、等价核纤维常值判据与有限口诀抽屉盲区手算审计"}
1. **四状态演化下的两步未来窗口 $W_2$ 最小充分性手算**：
   设状态空间为四象 $X = \{s_{00}\text{（老阴）},\, s_{01}\text{（少阳）},\, s_{10}\text{（少阴）},\, s_{11}\text{（老阳）}\}$，确定性演化 $F : X \to X$ 为循环移位 $s_{00} \mapsto s_{01} \mapsto s_{11} \mapsto s_{10} \mapsto s_{00}$，单步吉凶读出 $q : X \to \{0\text{（平）}, 1\text{（吉）}\}$ 定义为 $q(s_{00}) = 0, q(s_{01}) = 1, q(s_{11}) = 1, q(s_{10}) = 0$。考察 $n = 1$（两拍视界 $t = 0, 1$）与 $n = 2$（三拍视界 $t = 0, 1, 2$）的未来轨道窗口：

   | 初始状态 $x \in X$ | 当下读出 $q(x)$ | 一拍后 $q(F x)$ | 两拍后 $q(F^2 x)$ | 一步窗口 $W_1(x)$ | 两步窗口 $W_2(x)$ | $W_1$ 等价核纤维 |
   | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
   | **$s_{00}$（老阴）** | $0$ | $1$ | $1$ | $(0, 1)$ | $(0, 1, 1)$ | $\{s_{00}\}$（单点可辨） |
   | **$s_{01}$（少阳）** | $1$ | $1$ | $0$ | $(1, 1)$ | $(1, 1, 0)$ | $\{s_{01}\}$（单点可辨） |
   | **$s_{11}$（老阳）** | $1$ | $0$ | $0$ | $(1, 0)$ | $(1, 0, 0)$ | $\{s_{11}\}$（单点可辨） |
   | **$s_{10}$（少阴）** | $0$ | $0$ | $1$ | $(0, 0)$ | $(0, 0, 1)$ | $\{s_{10}\}$（单点可辨） |

   - 若仅观测当下单步读出 $D_0(x) = q(x)$：其观察等价核将状态划分为两个双元纤维 $\ker(D_0) = \bigl\{\{s_{00}, s_{10}\},\, \{s_{01}, s_{11}\}\bigr\}$。因为在纤维 $\{s_{00}, s_{10}\}$ 内部，下一拍读出分别为 $q(F s_{00}) = 1 \neq q(F s_{10}) = 0$（非常值），由 [@thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality]，仅看当下吉凶 $D_0$ **绝不足以**决定下一拍走势！
   - 若升级为一步联合窗口 $W_1(x) = (q(x), q(Fx))$：表中四个状态的 $W_1(x)$ 恰好取遍 $\{0,1\}^2$ 的四个互异二元组，等价核细化为离散对角核 $\ker(W_1) = \Delta_X$。由 [@thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency]，$W_1$ 不仅对一拍视界最小充分，甚至已经能够通过解码映射 $f(a, b) = (a, b, 1-a)$ 唯一决定两步窗口 $W_2(x)$！

2. **语义充分性与有限口诀预算的抽屉分离手算**：
   设某六爻占测盘面 $D : X \to Y_D$ 在真实世界上共有 $|\mathrm{Im}(D)| = 64$ 种可实现的互异本卦像，目标二元吉凶判断取自 $Y = \{0, 1\}$（$|Y| = 2$）。则在语义上完全穿过这 $64$ 卦分解的二元目标函数总共有 $|Y|^{|\mathrm{Im}(D)|} = 2^{64} \approx 1.84 \times 10^{19}$ 个。若一部传统断卦口诀书最多只收录了 $|\mathcal{F}_{\mathrm{budget}}| = 10{,}000$ 条固定判词规则，则由 [@thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap]（第 (3) 款），至少有 $2^{64} - 10^4$ 个在信息论上完全由卦象唯一决定的目标态势，无法被这本有限口诀书中的任何一条规则无误解码。
:::

::: {.remark #rem-xuan-ch06-s01-xici-goushen-zhiyuan-and-sufficient-statistics title="文献考据：《系辞》“彰往察来”、京房纳甲多目标编码与费希尔—哈尔莫斯充分统计量"}
《周易·系辞下》云：“易之为书也，原始要终，以为质也；六爻相杂，唯其时物也。”从汉代京房将天干、地支、五行、六亲、世应同时装配到六爻卦体上（旨在细化征兆读出 $D$ 的观察等价核 $\ker(D)$，以同时覆盖多个未来目标 $\{C_i\}_{i \in I}$），到宋代邵雍《皇极经世》按元会运世分级截取有限时间窗口，中国古典象数学一直在直觉地探索“如何用最小符号接口捕获有限未来视界”。在现代数理统计与动力系统理论中，罗纳德·费希尔（Ronald Fisher, 1922）与保罗·哈尔莫斯—伦纳德·萨维奇（Halmos & Savage, 1949）创立了充分统计量与最小充分性因子分解理论；本节的 [@thm-xuan-ch06-s01-future-window-and-raw-tuple-minimal-sufficiency]、[@thm-xuan-ch06-s01-universal-sufficiency-and-omen-kernel-duality] 与 [@thm-xuan-ch06-s01-bounded-knowledge-monotonicity-and-resource-gap] 则在无概率假设的纯集合与概念动力学底层，严格界定了占卜符号系统的最小充分窗口、观察等价核盲区与有限算力鸿沟。
:::
