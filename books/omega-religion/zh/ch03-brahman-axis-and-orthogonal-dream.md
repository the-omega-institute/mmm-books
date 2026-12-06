# 第三章 醒梦四相与唯识种子熏习：轨迹移位、前驱周期链与相干记录恢复

在第一卷（[第一章](ch01-single-field-and-indra-net.md)与[第二章](ch02-self-observation-error-and-maya.md)）中，我们从静态依赖拓扑与双层概念读出 $q : X \to B$ 的角度，剖析了条件支集与世俗假名施设的形式结构。然而，无论是古印度奥义书传统还是大乘佛教唯识学（Yogācāra），都拒绝把心识（*citta* / *vijñāna*）仅仅看作静态截面上的瞬时分类器：心识在时间中流转，经历清醒、梦境与无梦熟睡的交替，并在表层显像看似中断的间隙里，依靠潜藏的习气与种子维持跨期因果的连续性。

这一关于“心识跨期连续性与潜藏条件动力学”的思考，在东方宗教哲学史上孕育了两座高峰：

1. **《蛙氏奥义书》（*Māṇḍūkya Upaniṣad*）与乔荼波陀《蛙氏颂》（*Gauḍapāda Kārikā*）的意识四相论**：将自我意识体验划分为外向取境的**醒位（*Vaiśvānara* / *Jāgrat*）**、内向由习气印记显像的**梦位（*Taijasa* / *Svapna*）**、一切表层分别暂时潜伏收摄为“一团识蕴（*prajñāna-ghana*）”的**熟睡位（*Prājña* / *Suṣupti*）**，以及超越三相生灭起伏的**第四相（*Turīya*）**；
2. **无著《摄大乘论》（*Mahāyānasaṃgraha*）与世亲《唯识三十颂》（*Triṃśikā-vijñaptimātratā*）的阿赖耶识种子熏习论**：提出第八**阿赖耶识（*ālaya-vijñāna*，藏识）**含藏一切潜藏**种子（*bīja*）**，第七**末那识（*manas*）**恒审思量执藏识为自内我，前六转识的现行活动（*samudācāra*）不断将习气**熏习（*vāsanā*）**回阿赖耶识中（“种子生现行，现行熏种子”），直至通过修道位的条件重构实现**转依（*āśraya-parāvṛtti*）**。

本章从离散动力系统轨迹、迭代拉回核交集、有限内射周期链与有界相干记录通道的数学理论出发，建立醒梦四相与唯识种子熏习的形式化比较模型（`MODEL`），并以五条经 Lean 4 内核验证的定理（`LEAN ✓`）给出严格论证。

## 3.1 蛙氏四相与种子—现行耦合轨迹：行程移位与行为完备核

为什么两个在当前时刻具有完全相同表层体验的心识状态（例如同处无梦熟睡的寂静、或在当前一瞬呈现相同的平静外相），会在随后的梦境或醒觉时刻涌现出截然不同的心行与果报？

::: {.film src="seed-perfuming-orbits"}
讲解视频：在种子 $s$ 与现行 $e$ 各取 $0$ 或 $1$ 的四个状态上取更新 $F(s, e) = (s \oplus e, s)$；$(0,1)$ 与 $(1,1)$ 此刻现行都是 $1$，一步之后分岔为 $0$ 对 $1$，走一步所得的行程正是原行程去掉首项，而此刻的现行核与拉回一步的核之交已把四个状态全部分开；$(0,0)$ 停在自身，其余三态绕成三元环，所以每个状态都有无穷前驱链，换成会遗忘的规则 $G(s, e) = (0, s)$ 后，$(1,1)$ 没有前驱，$(0,1)$ 回溯一步即断，二者都不是周期点（[@thm-relig-ch03-itinerary-shift-and-completion-kernel]，[@thm-relig-ch03-backward-chain-periodicity-and-record-recovery]）。把种子读作阿赖耶识所藏、把“无始”读作周期，是诠释，不是定理。
:::

在我们的形式化比较模型（**`MODEL`**）中，令心识的完整状态空间为耦合乘积（或含潜变量的复合载体）$X$，其中每个状态 $x = (s, e) \in X$ 由**潜藏种子/习气构型 $s$（*bīja*）**与**当前显现读出 $e$（现行表相）**共同组成。设单步动力学更新映射为 $F : X \to X$（刻画“种子起现行、现行熏新种”的联合演化），而当前表层可观察读出仅为投影映射 $q : X \to B$（例如 $q(s, e) = e$）。

| 意识与唯识维度 | 《蛙氏奥义书》与乔荼波陀原典定位 | 唯识宗（《摄大乘论》《三十颂》）概念 | 形式化轨迹与记忆模型（`MODEL`） |
| :--- | :--- | :--- | :--- |
| **醒位现行** | 第一分 *Vaiśvānara*（外向感官粗显境，*bahir-prajña*） | 前六转识在外部对境助缘下的现行读出 | 当前时刻零阶读出 $q(x_t) = \operatorname{itineraryHead}(\operatorname{completeItinerary}(F,q,x_t))$ |
| **梦位自激** | 第二分 *Taijasa*（内向习气印记显像，*antaḥ-prajña*） | 无外境输入时，阿赖耶识潜藏种子在内部状态更新下生起似境现行 | 内部更新步 $x_{t+1} = F(x_t)$ 驱动未来行程左移一位 $\operatorname{Stream'.tail}$ |
| **熟睡潜藏** | 第三分 *Prājña*（表层分别归零，凝为识蕴种子团） | 前六识现行暂伏（$q(x)=e_0$ 常值），但阿赖耶识种子流 $s$ 恒转不息 | 零阶核 $\operatorname{ker}(q)$ 碰撞（表相不可分），但高阶拉回核 $(F^{[n]}\times F^{[n]})^{-1}(\operatorname{ker}(q))$ 保留潜藏区分 |
| **第四相 / 转依** | 第四分 *Turīya*（照见三相流转全貌的不二本位） | 阿赖耶识舍染得净的**转依（*āśraya-parāvṛtti*）** | 由完整行为完备核 $\bigcap_{n\ge 0}(F^{[n]}\times F^{[n]})^{-1}(\operatorname{ker}(q))$ 彻见全体轨迹并重构更新条件 |

对于任意初始状态 $x \in X$，更新映射 $F$ 与当前读出 $q$ 共同生成一条无穷时间序列上的**完整未来行程（Complete Future Itinerary）**：

$$
\operatorname{completeItinerary}(F, q) : X \to (\mathbb{N} \to B), \qquad \operatorname{completeItinerary}(F, q)(x)(n) = q\!\left(F^{[n]}(x)\right).
$$

围绕这一完整行程映射，三条经 Lean 4 内核形式化验证的轨迹定理（**`LEAN ✓`**）揭示了“当前现行”与“潜藏种子未来展露”之间的精确代数关系：

1. **当前读出的零时刻恢复律（`recover_current_readout`）**：定义行程首项提取算子为 $\operatorname{itineraryHead}(u) = u(0)$，则当前表层读出映射 $q$ 精确等于完整行程映射与首项提取的复合：
   $$
   q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
   $$
2. **单步状态更新的未来行程移位律（`future_itinerary_shift`）**：当心识状态经历一步熏习更新 $x \mapsto F(x)$ 时，新状态 $F(x)$ 的完整未来行程精确等于原状态 $x$ 完整行程剥去首项后的尾流（`Stream'.tail`）：
   $$
   \operatorname{completeItinerary}(F, q, F(x)) = \operatorname{Stream'.tail}\!\big(\operatorname{completeItinerary}(F, q, x)\big).
   $$
3. **行为完备核的迭代拉回交集表示定理（`completion_kernel_eq_iterated_pullback_intersection`）**：两个状态 $x, y \in X$ 具有完全相同的无穷未来读出行程（即在行为完备化下不可分辨），**当且仅当**对一切未来步数 $n \in \mathbb{N}$，它们经 $n$ 次迭代更新后的状态对 $(F^{[n]}(x), F^{[n]}(y))$ 均落入当前读出 $q$ 的等价核 $\operatorname{Setoid.ker}(q)$ 之中：
   $$
   \big\{(x, y) \in X \times X \ \big|\ \operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))\ x\ y\big\} = \bigcap_{n \in \mathbb{N}} \big(F^{[n]} \times F^{[n]}\big)^{-1}\!\big(\{(u, v) \mid \operatorname{Setoid.ker}(q)\ u\ v\}\big).
   $$

第三条定理在比较宗教学模型（**`MODEL`**）中具有决定性意义：当两个主体处于熟睡位（*Suṣupti*）或无想定中时，它们的 $n=0$ 阶当前读出完全一致（$q(x) = q(y)$，同属零阶核 $\operatorname{ker}(q)$）；但只要它们阿赖耶识中潜藏的种子 $s_x \neq s_y$ 在随后的第 $n \ge 1$ 步演化中驱动出不同的现行 $q(F^{[n]}(x)) \neq q(F^{[n]}(y))$，这对状态就会在第 $n$ 层拉回核 $(F^{[n]} \times F^{[n]})^{-1}(\operatorname{ker}(q))$ 处被严格分离！因此，阿赖耶识种子的形式化本质，正是**使得行为完备核 $\operatorname{ker}(\operatorname{completeItinerary}(F, q))$ 严格细于瞬时现行核 $\operatorname{ker}(q)$ 的高阶拉回记忆坐标**。

## 3.2 无始前驱链的周期性判据与相干记录恢复

在唯识学与印度轮回论中，还有两个争论上千年的核心理论问题：其一，《摄大乘论》与《唯识三十颂》所引《阿毗达磨大乘经》著名的“无始时来界，一切法等依”中，“无始（*anādi*）相续的前驱因果链”在有限状态空间中究竟对应什么动力学属性？其二，当既往心行在多个记录载体上留下印记时，单纯的逆向操作在什么条件下能够恢复原有矩阵元，在什么条件下又会遭遇严格阻断？

针对第一个问题，设有限状态载体为 $Y$（满足 `[Finite Y]`），确定性演化自映射为 $\tau : Y \to Y$。状态 $y \in Y$ 称为承认一条**无穷相容前驱链（`InfiniteBackwardChain tau y`）**，如果存在一条逆向轨道 $(y_k)_{k \in \mathbb{N}} \in \operatorname{BackwardOrbit}(\tau)$（满足对一切 $k \in \mathbb{N}$ 均有 $\tau(y_{k+1}) = y_k$）使得零时刻端点恰为 $y_0 = y$。形式化定理 `infinite_backward_chain_iff_periodic`（**`LEAN ✓`**）给出了一个极其干净的充要判据：

$$
\operatorname{InfiniteBackwardChain}(\tau, y) \iff y \in \operatorname{Function.periodicPts}(\tau).
$$

即：**在任何有限确定性状态空间中，一个状态拥有无穷无始的相容前驱历史链，当且仅当该状态是演化算子 $\tau$ 的周期点（存在 $m \ge 1$ 使得 $\tau^{[m]}(y) = y$）！** 这一纯数学定理为唯识学提供了清晰的分类视野：

- **周期吸引子上的轮回相续态（$y \in \operatorname{periodicPts}(\tau)$）**：一旦种子—现行更新落入有限状态空间中的周期闭环，该状态不仅向未来无限循环（轮回流转），而且向过去也天然拥有可无限回溯的相容前驱链（“无始时来相续”）；
- **非周期瞬态（$y \notin \operatorname{periodicPts}(\tau)$）**：处于进入周期环之前的分支瞬态，向过去回溯有限步后必然抵达无前驱的边界点，无法构成无穷逆向相容链。形式化定理 `backward_chain_and_layer_iff_periodic`（**`LEAN ✓`**）把这一点写成逐层判据：记 $k$ 步前驱层为 $\{x \mid \tau^{[k]}(x) = y\}$，则所有前驱层都非空当且仅当 $y$ 是周期点；因此非周期瞬态必有某个深度 $k$，其 $k$ 步前驱层为空。这个深度不超过状态数：[`iterate_range_card_antitone_and_stable`](lean:D5/S3/ObserverMemory/InverseLimits/StableImagePeriodicCore.iterate_range_card_antitone_and_stable) 证明 $t \ge |Y|$ 时 $\operatorname{range}(\tau^{[t]}) = \operatorname{periodicPts}(\tau)$，非周期的 $y$ 不在 $\tau^{[|Y|]}$ 的像中，故其 $|Y|$ 步前驱层已为空，即 $k \le |Y|$（`手工推导`）。

针对第二个问题，我们引入一个严格界定在有限维二能级记录模型上的辅助比较基准。设有限可判定记录拷贝集为 $\mathrm{Copy}$，环境记录族为 $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$，二能级状态矩阵为 $\rho \in \mathrm{QubitMatrix}$，指定矩阵元索引为 $(i, j) \in \mathrm{Fin}\,2 \times \mathrm{Fin}\,2$。形式化定理 `phase_record_recovery_criterion`（**`LEAN ✓`**）精确刻画了该指定矩阵元 $\rho_{ij}$ 在多拷贝记录通道 `multiRecordChannel` 与共轭逆转操作下的**三分恢复行为**：

1. **全单位模重叠下的联合共轭恢复**：若对所有拷贝 $k \in \mathrm{Copy}$，记录重叠因子均保持单位复模长（$\forall k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| = 1$），则对全体拷贝同时施行共轭逆记录通道 `reverseOn Finset.univ records`，能精确无损地恢复该矩阵元 $\rho_{ij}$；
2. **严格收缩拷贝下的平方模衰减与不可恢复性**：若存在某个拷贝 $k$ 的记录重叠模长严格小于 $1$（$\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| < 1$），则即便对该拷贝紧接着施行匹配的共轭逆通道 `reverseRecord`，该矩阵元也会被乘以严格小于 $1$ 的实平方因子 $\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\|^2 < 1$，从而当 $\rho_{ij} \neq 0$ 时严格无法恢复原值；
3. **遗漏单个非平凡拷贝的恢复阻断**：若除拷贝 $k$ 外其余所有拷贝 $l \neq k$ 均具有单位模重叠，而拷贝 $k$ 的重叠因子不等于 $1$（$\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \neq 1$），则仅在补集 $\mathrm{Finset.univ.erase}\,k$ 上施行逆转通道 `reverseChannelOn` 必然无法恢复任何非零矩阵元 $\rho_{ij} \neq 0$。

在我们的比较宗教学模型（**`MODEL`**，严格限定于上述有限矩阵与重叠假设，绝不外推为生物睡眠的宏观物理假说）中，这三分判据提供了一个精确的结构对照：当习气记录过程已经发生耗散收缩（第二款，$\|c_k\| < 1$）或仍有未触及的执著残余拷贝（第三款，如末那识恒审思量的未逆转分支）时，企图靠单纯“倒退回过去”来抹除既往痕迹在数学上是不可能的；正因如此，唯识宗的**转依（*āśraya-parāvṛtti*）**不是对既往时间步的机械倒带，而是通过闻思修慧改变种子更新法则与目标读出结构（这将在第六章的目标闭包反射定理中得到进一步印证）。

## 3.3 形式化定义、核心定理、双比特种子熏习算例与文献考据

我们将本章建立的种子—现行行程模型、前驱周期律与相干记录恢复判据汇总为以下形式化定义、两座核心定理、一则 $\mathbb{F}_2 \times \mathbb{F}_2$ 双比特手算算例与一则文献考据注记。

::: {#def-relig-ch03-seed-itinerary-and-backward-chain .definition title="种子—现行耦合状态、完整未来行程、前驱周期链与多拷贝记录恢复模型"}
在比较宗教学的形式化模型（`MODEL`）中，**意识四相与唯识种子熏习动力学系统**由以下四组数学对象构成：

1. **种子—现行状态更新与完整行程**：在耦合状态空间 $X$（典型模型为潜藏种子与显现表相的乘积 $x = (s, e)$）上，给定确定性演化更新 $F : X \to X$ 与当前表层读出 $q : X \to B$，完整未来行程映射定义为 $\operatorname{completeItinerary}(F, q)(x)(n) = q(F^{[n]}(x))$，其零时刻首项算子为 $\operatorname{itineraryHead}(u) = u(0)$；
2. **行为完备核（Completion Kernel）**：由完整未来行程相等诱导的状态等价核 $\operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))$；
3. **无穷相容前驱链**：在有限状态空间 $Y$ 与演化自映射 $\tau : Y \to Y$ 下，基于状态 $y \in Y$ 的无穷后退链谓词 $\operatorname{InfiniteBackwardChain}(\tau, y) := (\exists \mathrm{orbit} : \operatorname{BackwardOrbit}(\tau),\ \mathrm{orbit}.1\ 0 = y)$；
4. **有界多拷贝相干记录通道**：在有限可判定拷贝类型 $\mathrm{Copy}$、环境记录族 $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$ 与二能级矩阵 $\rho \in \mathrm{QubitMatrix}$ 上，由重叠因子 $\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \in \mathbb{C}$ 支配的多拷贝记录通道 $\operatorname{multiRecordChannel}$ 与子集逆转通道 $\operatorname{reverseChannelOn}$。
:::

::: {#thm-relig-ch03-itinerary-shift-and-completion-kernel .theorem lean="D5/S3/ObserverMemory/Trajectories/FutureItineraryShift.future_itinerary_shift D5/S3/ObserverMemory/Trajectories/CurrentReadoutRecovery.recover_current_readout D5/S3/ObserverMemory/Trajectories/CompletionKernelIntersection.completion_kernel_eq_iterated_pullback_intersection" title="未来行程移位律、当前读出零时刻恢复律与行为完备核迭代拉回交集定理"}
在[定义 3.1](#def-relig-ch03-seed-itinerary-and-backward-chain) 的轨迹架构下，对于任意状态类型 $X$、读出类型 $B$、更新映射 $F : X \to X$ 与当前读出 $q : X \to B$，以下三条定理成立：

1. **单步更新的未来行程移位律（`future_itinerary_shift`）**：对任意状态 $\mathrm{state} \in X$，经一步更新后的完整未来行程等于当前完整未来行程的尾流：
   $$
   \operatorname{completeItinerary}(F, q, F(\mathrm{state})) = \operatorname{Stream'.tail}\!\big(\operatorname{completeItinerary}(F, q, \mathrm{state})\big).
   $$
2. **当前读出的零时刻恢复律（`recover_current_readout`）**：在零时刻对完整未来行程求值恒恢复当前读出映射：
   $$
   q = \operatorname{itineraryHead} \circ \operatorname{completeItinerary}(F, q).
   $$
3. **行为完备核等于迭代拉回核的可数交集（`completion_kernel_eq_iterated_pullback_intersection`）**：两个状态具有相同的完整未来行程，当且仅当它们在一切非负整数步迭代 $(F^{[n]}, F^{[n]})$ 下的像对均属于当前读出 $q$ 的等价核：
   $$
   \big\{\mathrm{pair} : X \times X \ \big|\ \operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, q))\ \mathrm{pair}.1\ \mathrm{pair}.2\big\} = \bigcap_{n : \mathbb{N}} \big(\operatorname{Prod.map}\ (F^{[n]})\ (F^{[n]})\big)^{-1}\!\big\{\mathrm{pair} : X \times X \ \big|\ \operatorname{Setoid.ker}(q)\ \mathrm{pair}.1\ \mathrm{pair}.2\big\}.
   $$
:::

::: proof
定理的三项结论由三条冻结声明直接给出。
第一，在 `future_itinerary_shift` 中，对时间步指标 $n \in \mathbb{N}$ 应用函数外延性 `funext n`；在坐标 $n$ 处，右端 $\operatorname{Stream'.tail}$ 取原行程的第 $n+1$ 项 $q(F^{[n+1]}(\mathrm{state}))$，由 Mathlib 迭代恒等式 `Function.iterate_succ_apply` 知 $F^{[n+1]}(\mathrm{state}) = F^{[n]}(F(\mathrm{state}))$，两边作用 $q$ 即与左端相等。
第二，在 `recover_current_readout` 中，对任意 $x \in X$ 应用 `funext x`；右端在 $n=0$ 处计算 $q(F^{[0]}(x))$，根据零次迭代的定义归约 $F^{[0]}(x) = x$，直接由 `rfl` 证得等于 $q(x)$。
第三，在 `completion_kernel_eq_iterated_pullback_intersection` 中，对状态对 $\mathrm{pair} = (x, y) \in X \times X$ 应用集合外延性 `ext pair`，将等价核与可数交集成员关系展开为 $\operatorname{completeItinerary}(F, q, x) = \operatorname{completeItinerary}(F, q, y) \leftrightarrow \forall n : \mathbb{N},\ q(F^{[n]}(x)) = q(F^{[n]}(y))$；正向由 `congrFun h n` 给出，逆向由 `funext n` 给出。完整证明由 Lean 内核检查。
:::

::: {#thm-relig-ch03-backward-chain-periodicity-and-record-recovery .theorem lean="D5/S3/ObserverMemory/BackwardChains/BackwardChainPeriodicity.infinite_backward_chain_iff_periodic D5/S3/ObserverMemory/BackwardChains/BackwardChainLayerPeriodicity.backward_chain_and_layer_iff_periodic D5/S3/ObserverMemory/CoherentReversal/PhaseRecordRecoveryCriterion.phase_record_recovery_criterion" title="有限系统无穷前驱链与前驱层周期性充要定理与有限相干记录恢复三分判据"}
关于有限状态系统的无穷逆向历史链与有界多拷贝记录矩阵元的恢复条件，以下两条定理成立：

1. **无穷相容前驱链的周期点充要判据（`infinite_backward_chain_iff_periodic`）**：在任意有限类型 $Y$（`[Finite Y]`）与确定性演化映射 $\tau : Y \to Y$ 下，状态 $y \in Y$ 存在无穷相容前驱链当且仅当 $y$ 是 $\tau$ 的周期点：
   $$
   \operatorname{InfiniteBackwardChain}(\tau, y) \leftrightarrow y \in \operatorname{Function.periodicPts}(\tau).
   $$
   进一步（`backward_chain_and_layer_iff_periodic`），在同样假设下，记 $\operatorname{PredecessorLayer}(\tau, y, k) = \{x \in Y \mid \tau^{[k]}(x) = y\}$，则上述等价与下列逐层等价同时成立：
   $$
   \big(\forall k \in \mathbb{N},\ \operatorname{PredecessorLayer}(\tau, y, k) \neq \emptyset\big) \leftrightarrow y \in \operatorname{Function.periodicPts}(\tau).
   $$
2. **有限相干记录恢复的三分判据（`phase_record_recovery_criterion`）**：对于有限可判定拷贝类型 $\mathrm{Copy}$ 上的记录族 $\mathrm{records} : \mathrm{Copy} \to \mathrm{EnvironmentRecord}$、二能级矩阵 $\rho : \mathrm{QubitMatrix}$ 及矩阵元索引 $i, j : \mathrm{Fin}\,2$：
   - **全单位模可逆性**：若 $\forall k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| = 1$，则对全体拷贝施行共轭逆通道完全恢复该矩阵元：$\operatorname{multiRecordChannel}(\operatorname{reverseOn}\,\mathrm{Finset.univ}\,\mathrm{records}, \operatorname{multiRecordChannel}(\mathrm{records}, \rho))\ i\ j = \rho\ i\ j$；
   - **严格收缩平方衰减**：若 $\exists k,\ \|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\| < 1$，则对该拷贝依次施行记录通道与共轭逆通道后，矩阵元变为 $\|\operatorname{recordOverlap}(\mathrm{records}\,k, i, j)\|^2 \cdot \rho_{ij}$，且当 $\rho_{ij} \neq 0$ 时严格不等于原值 $\rho_{ij}$；
   - **未逆转残余拷贝阻断**：对任意拷贝 $k$，若其余所有拷贝 $l \neq k$ 均满足 $\|\operatorname{recordOverlap}(\mathrm{records}\,l, i, j)\| = 1$，而 $\operatorname{recordOverlap}(\mathrm{records}\,k, i, j) \neq 1$ 且 $\rho_{ij} \neq 0$，则仅在 $\mathrm{Finset.univ.erase}\,k$ 上施行逆转通道后的 $(i, j)$ 矩阵元严格不等于 $\rho_{ij}$。
:::

::: proof
在 `infinite_backward_chain_iff_periodic` 中，若存在逆向轨道 $\mathrm{orbit} \in \operatorname{BackwardOrbit}(\tau)$ 满足 $\mathrm{orbit}.1\ 0 = y$，直接调用有限逆极限核心引理 `backward_orbit_coordinate_periodic orbit 0`（利用有限集鸽巢原理与确定性前向迭代消去）即证 $y$ 为周期点；反之，若 $y \in \operatorname{Function.periodicPts}(\tau)$，利用零坐标求值在逆向轨道空间与周期点子类型之间的双射定理 `backward_orbit_eval_zero_bijective tau` 的满射性，立即取出以 $y$ 为零坐标的无穷逆向轨道。
在 `backward_chain_and_layer_iff_periodic` 中，若各层均非空，取深度 $k = |Y|$ 的前驱即知 $y$ 落在 $\tau^{[|Y|]}$ 的像中，而有限系统的迭代像在 $|Y|$ 步后稳定为周期点集；反之，周期点的无穷逆向轨道第 $k$ 个坐标即为 $k$ 步前驱层中的元素。
在 `phase_record_recovery_criterion` 中，第一款利用复数共轭乘积恒等式 $\bar{z} z = \|z\|^2 = 1$ 并调用 `joint_coherent_reversal` 证得全拷贝逆转无损恢复；第二款由 $\|z\| < 1$ 及 `sq_lt_one_iff₀` 推出 $\|z\|^2 < 1$，故 $(\|z\|^2 - 1)\rho_{ij} \neq 0$（当 $\rho_{ij} \neq 0$ 时）；第三款则将除 $k$ 外的单位模条件化为共轭乘积等于 $1$，直接调用 `surviving_copy_blocks_reversal` 证得单个未逆转非平凡拷贝足以阻断恢复。完整证明由 Lean 内核检查。
:::

::: {#ex-relig-ch03-two-bit-seed-perfuming-and-periodic-cycle .example title="手算算例：双比特种子—现行系统 F(s,e) = (s ⊕ e, s) 的轨迹分岔与周期前驱链"}
我们在四状态布尔空间 $X = \mathbb{F}_2 \times \mathbb{F}_2 = \{(0,0), (0,1), (1,0), (1,1)\}$ 上构造一个完全可手算的唯识种子熏习动力系统，其中第一坐标 $s \in \mathbb{F}_2$ 代表阿赖耶识中的**潜藏种子（*bīja*）**，第二坐标 $e \in \mathbb{F}_2$ 代表前六识的**当前显现读出（现行表相）**。定义当前读出映射 $q : X \to \mathbb{F}_2$ 与单步熏习更新映射 $F : X \to X$ 为：

$$
q(s, e) = e, \qquad F(s, e) = (s \oplus e,\ s) \pmod 2.
$$

这一更新规则具有清晰的唯识学涵义：下一时刻的新现行 $e_{t+1} = s_t$ 由当前潜藏种子生起（**“种子生现行”**），而下一时刻的新种子 $s_{t+1} = s_t \oplus e_t$ 则由当前种子与当前现行共同交互熏习而成（**“现行熏种子”**）。让我们逐一计算全部四个状态的演化轨迹、拉回核与前驱周期链：

| 初始状态 $x_0 = (s_0, e_0)$ | $t=0$ 现行 $q(x_0)$ | $t=1$ 状态 $F(x_0)$ 及现行 $q(F(x_0))$ | $t=2$ 状态 $F^{[2]}(x_0)$ 及现行 | $t=3$ 状态 $F^{[3]}(x_0)$ 及现行 | 完整未来现行行程 $\operatorname{completeItinerary}(F,q,x_0)$ | 最小周期与无穷前驱链存在性 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, 0)$（无漏寂静不动点） | $0$ | $(0, 0) \mapsto 0$ | $(0, 0) \mapsto 0$ | $(0, 0) \mapsto 0$ | $(0, 0, 0, 0, 0, 0, \dots)$ | 周期 $1$（自环无穷前驱链） |
| $(0, 1)$（习气初起，种子为 $0$） | $1$ | $(1, 0) \mapsto 0$ | $(1, 1) \mapsto 1$ | $(0, 1) \mapsto 1$ | $(1, 0, 1, 1, 0, 1, \dots)$ | 周期 $3$（三元环无穷前驱链） |
| $(1, 1)$（现行同为 $1$，种子为 $1$） | $1$ | $(0, 1) \mapsto 1$ | $(1, 0) \mapsto 0$ | $(1, 1) \mapsto 1$ | $(1, 1, 0, 1, 1, 0, \dots)$ | 周期 $3$（三元环无穷前驱链） |
| $(1, 0)$（现行暂伏为 $0$，种子为 $1$） | $0$ | $(1, 1) \mapsto 1$ | $(0, 1) \mapsto 1$ | $(1, 0) \mapsto 0$ | $(0, 1, 1, 0, 1, 1, \dots)$ | 周期 $3$（三元环无穷前驱链） |

从这张手算表可以直接读出三项关键结论：

1. **当前表相相同而因潜藏种子不同在未来分岔**：
   比较状态 $x = (0, 1)$ 与 $y = (1, 1)$。在当前时刻 $t = 0$，两者的表层现行读出完全相同：$q(0, 1) = 1 = q(1, 1)$，故 $(x, y) \in \operatorname{ker}(q)$。然而，由于它们阿赖耶识中潜藏的种子不同（$s_x = 0 \neq 1 = s_y$），仅仅经过一步更新到 $t = 1$，它们的表层现行就发生分岔：
   $$
   q(F(0, 1)) = q(1, 0) = 0 \ \neq\ 1 = q(0, 1) = q(F(1, 1))!
   $$
   同样地，状态 $(0, 0)$ 与 $(1, 0)$ 在 $t = 0$ 时表层现行皆为 $0$（例如同处无梦熟睡的暂伏态），但在 $t = 1$ 时，无种子态 $(0, 0)$ 继续保持寂静 $0$，而含藏种子的 $(1, 0)$ 则生起现行 $1$。将零阶核 $\operatorname{ker}(q) = \{\{(0,0),(1,0)\}, \{(0,1),(1,1)\}\}$ 与一阶拉回核 $(F \times F)^{-1}(\operatorname{ker}(q)) = \{\{(0,0),(0,1)\}, \{(1,0),(1,1)\}\}$ 相交，就已经把四个状态完全分离为单点集（验证 `completion_kernel_eq_iterated_pullback_intersection`）。
2. **行程移位与三元轮回周期环的无穷前驱链**：
   观察表格中 $(1, 1)$ 的行程 $(1, 1, 0, 1, 1, 0, \dots)$，剥去首项 $1$ 后的尾流 $\operatorname{Stream'.tail}$ 恰为 $(1, 0, 1, 1, 0, \dots)$，与 $F(1, 1) = (0, 1)$ 的完整行程完全吻合（验证 `future_itinerary_shift`）。此外，由于 $F^{[3]}(s, e) = (s, e)$ 对全体四状态成立，非零三元组 $(0,1) \to (1,0) \to (1,1) \to (0,1)$ 构成周期为 $3$ 的流转闭环，根据 `infinite_backward_chain_iff_periodic`，其上每一点都拥有无穷无始的相容前驱链；若将动力学换为非单射吸收集映射 $\tilde{F}(s, e) = (0, s)$，则瞬态 $(1, 1) \mapsto (0, 1) \mapsto (0, 0) \mapsto (0, 0)$ 不是周期点，向后最多只能回溯一步（$(1, 1)$ 无前驱），从而严格不具有无穷前驱链。逐层核对：$(0,1)$ 的 1 步前驱层为 $\{(1,0), (1,1)\}$，而 $\tilde{F}$ 的像只含首坐标为 $0$ 的状态，故其 2 步前驱层为空，与 `backward_chain_and_layer_iff_periodic` 的逐层判据一致。
:::

::: {#rem-relig-ch03-mandukya-vasubandhu-trimsika-literature .remark title="文献考据：《蛙氏奥义书》十二颂、乔荼波陀《蛙氏颂》与无著《摄大乘论》、世亲《唯识三十颂》"}
本章所建立的轨迹移位、完备核交集与前驱周期链模型，对应于印度奥义书与大乘唯识学的两组经典文献：

1. **《蛙氏奥义书》（*Māṇḍūkya Upaniṣad* 2–12）与乔荼波陀《蛙氏奥义书颂》（*Gauḍapāda Kārikā* 2.4–2.15）**：
   《蛙氏奥义书》第 3–7 颂依次界定意识四分（*catuṣpāt*）：第一位醒境（*Vaiśvānara* / *jāgarita-sthāna*）外向受用粗境；第二位梦境（*Taijasa* / *svapna-sthāna*）内向受用微细习气印记；第三位熟睡境（*Prājña* / *suṣupta-sthāna*）不起诸欲、不见诸梦，一切分别收摄为“一团识蕴（*ekī-bhūtaḥ prajñāna-ghana eva*）”，作为生起醒梦二境的潜藏因位；第四位（*Turīya*）则超越三相而又贯通三相。乔荼波陀在《蛙氏颂》第二章《虚妄品》（2.4–2.15）中进一步指出，醒境与梦境在结构上同属由内部条件（*hetu*）激发的显相序列。在本章[定理 3.1](#thm-relig-ch03-itinerary-shift-and-completion-kernel) 中，熟睡位对应零时刻读出 $q(x)$ 的同一纤维折叠，而其后醒梦二位的展开则对应高阶迭代读出 $q(F^{[n]}(x))$。
2. **无著《摄大乘论》与世亲《唯识三十颂》的种子熏习与转依原典**：
   无著在《摄大乘论本》卷上《所知依分》第一（玄奘译，《大正新修大藏经》第 31 册 No. 1594，第 133 页中栏至第 135 页下栏）中系统提出阿赖耶识与诸法“更互为缘”的熏习定义（种子六义：刹那灭、果俱有、恒随转、性决定、待众缘、引自果）。世亲在《唯识三十颂》（玄奘译，《大正藏》第 31 册 No. 1586，第 60 页上栏至第 61 页中栏）第 2–4 颂界定阿赖耶识（“初阿赖耶识，异熟一切种”），第 5–7 颂界定恒审思量的第七末那识，第 18–19 颂阐述种子与现行展转相续（“由一切种识，如是如是变，以展转力故，彼彼分别生；由诸业习气，二取习气俱，前异熟既尽，复生余异熟”），并在第 28–30 颂阐明修道位舍离二取习气的**转依（*āśraya-parāvṛtti*）**。需要强调的是：本章将 `phase_record_recovery_criterion` 仅作为有限维记录矩阵元在单位模重叠与严格收缩下的有界数学对照，而将“转依”严格定位为改变条件支集与读出闭包的宗教解脱论范畴。
:::

## 3.4 本章分节深化导览：时间视界投影商与唯识周期核账本

本章随后的两个专题分节将从有限时间视界投影商与逆极限记录账本两个维度，对上述意识四相与唯识种子熏习模型作进一步的形式化展开：

- **[3.1 蛙氏奥义书醒梦熟睡四相、正交状态投影与第四相不变量](ch03-s01-mandukya-four-quarters-and-state-space-projections.md)**：深入《蛙氏奥义书》与乔荼波陀《蛙氏颂》的意识四相论，证明有限时间投影展开与视界限制律、观察核反单调收缩律及有限未来窗口最小充分性（[@thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone]），并建立分阶预测商在核稳定后的双射闭合演化与商去全未来隐藏核 $\mathcal{H} = \bigcap_{k\ge 0}\ker(C T^k)$ 的最粗线性商唯一诱导动力学定理（[@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient]），给出第四相 *Turīya* 的精确代数不变量刻画；
- **[3.2 唯识阿赖耶识、种子现行双向熏习轨迹与前驱周期链恢复](ch03-s02-yogacara-alaya-vijnana-and-seed-perfuming-cycles.md)**：围绕无著《摄大乘论》、世亲《唯识三十颂》与玄奘《成唯识论》的种子六义及新旧熏习之争，证明有限载体自映射迭代像基数的反单调收缩与周期核稳定律、双边周期轨迹在周期点上的唯一零坐标锚定定理（[@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories]），以及同端点异历史在纯状态读出下的盲区与阿赖耶识追加式记录账本的分辨充要判据、记—忘—忆有限历史相容证书和未来法则商上的单叶预测状态更新定理（[@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate]）。

至此，我们已经考察了心识如何在给定读出词库与状态更新下沿着时间轨迹流转。然而，无论是《蛙氏奥义书》第 7 颂对第四相 *Turīya* 连用一串否定词（“非内智、非外智、非俱智、非识聚、不可见、不可言说、不可把捉、无相、不可思议、不可指称”），还是大乘佛学的“言语道断、心行处灭”与基督教伪狄奥尼修斯的《神秘神学》，东西方宗教都在抵达终极实在的临界点时撞上了同一堵高墙——**语言与有限概念词库的绝对边界**。为什么任何有限神学词库在面对超越性目标区分时都会出现“定义逃逸盲核”？“域内相对否定”与“破除整个概念框架的结构化遮诠”在数学上有何本质区别？让我们进入第二卷的下半篇——**[第四章：否定神学与不可言说性](ch04-karma-records-and-dream-erasure.md)**。
