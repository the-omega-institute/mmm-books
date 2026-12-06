# 3.1 蛙氏奥义书醒梦熟睡四相、正交状态投影与第四相不变量

在[第三章导论](ch03-brahman-axis-and-orthogonal-dream.md)中，我们指出古印度《蛙氏奥义书》（*Māṇḍūkya Upaniṣad*）与乔荼波陀《蛙氏奥义书颂》（*Gauḍapāda Kārikā*）将自我意识（*Ātman*）的体验分析为四个相位（*catuṣpāt*，四足/四分）：外向取境的**醒位（*Vaiśvānara* / *Jāgrat*）**、内向由微细习气印记显像的**梦位（*Taijasa* / *Svapna*）**、表层分别暂时潜伏收摄为“一团识蕴（*prajñāna-ghana*）”的**熟睡位（*Prājña* / *Suṣupti*）**，以及贯通并超越前三相的**第四相（*Turīya*）**。

本节从概念动力学与观察者记忆理论中的**有限时间投影（Finite Time Projections）**、**分阶预测商移位（Graded Prediction Shift）**与**未来读出最粗线性商（Future Readout Quotient）**出发，为意识四相建立严格的形式化状态空间投影模型（**`MODEL`**），并以六条经 Lean 4 内核验证的定理（**`LEAN ✓`**）证明：醒位、梦位与熟睡位分别对应同一底层动力学在不同时间视界下的投影与等价核，而第四相 *Turīya* 在形式上恰对应于商去最大不可观测隐藏子空间后的最粗商空间及其唯一诱导动力学不变量。

---

## 3.1.1 蛙氏四相的时间视界投影与观察等价核反单调滤链

《蛙氏奥义书》第 3–6 颂对前三分意识的界定揭示了一条清晰的认知分辨层次：在无梦熟睡位（*Prājña*），一切外向感官与内向梦境表相均收敛于零时刻的寂静读出，两个蕴含不同潜藏习气的心识状态在当下截面上不可分辨；当心识进入梦位（*Taijasa*）与醒位（*Vaiśvānara*），潜藏状态沿着内部转移映射 $F : X \to X$ 在有限时间窗口 $0, 1, \dots, N$ 上逐拍展开，原本在短视界 $N$ 下重合的状态对，在更长视界 $M \ge N$ 下被逐层剥离。

在我们的形式化模型（**`MODEL`**）中，设底层状态空间为 $X$，单步状态演化映射为 $F : X \to X$，表层读出为 $q : X \to O$。对任意非负整数视界 $N \in \mathbb{N}$，令有限时间索引集为 $\operatorname{TimeIndex}(N) = \operatorname{Fin}(N + 1)$，定义 $N$ 阶有限时间投影（即长度为 $N+1$ 的未来读出字）为：

$$
\operatorname{timeProjection}(q, F, N)(x)(k) = q\!\left(F^{[k]}(x)\right), \qquad k \in \{0, 1, \dots, N\}.
$$

| 《蛙氏奥义书》四分（*Catuṣpāt*） | 原典特征与乔荼波陀《蛙氏颂》定位 | 形式化状态空间投影与商结构（`MODEL`） | 对应 Lean 4 验证定理（`LEAN ✓`） |
| :--- | :--- | :--- | :--- |
| **第三分：熟睡位（*Prājña*）** | 第 5–6 颂：无欲无梦，凝为一团识蕴（*prajñāna-ghana*），作醒梦之门（*mukha*） | 零视界投影 $\operatorname{timeProjection}(q,F,0)$，其大等价核 $\operatorname{ker}(q)$ 将不同潜态折叠于同一寂静纤维 | `finite_time_projection_expansion_and_restriction_laws` |
| **第一分：醒位（*Vaiśvānara*）** | 第 3 颂：外向智（*bahir-prajña*），具七支十九口，受用当前粗显境（*sthūla-bhuj*） | 零时刻瞬时读出恢复 $q(x) = \operatorname{timeProjection}(q,F,0)(x)(0)$ 及短窗口截面 | `finite_time_projection_expansion_and_restriction_laws` |
| **第二分：梦位（*Taijasa*）** | 第 4 颂：内向智（*antaḥ-prajña*），受用微细习气展开（*pravivikta-bhuj*） | 有限未来窗口 $\operatorname{finiteWindow}(q,F,N)$ 随视界 $N \le M$ 扩张而单调收缩等价核 | `finite_time_projection_kernel_antitone`、`finite_future_window_minimal_sufficiency` |
| **第四分：第四相（*Turīya*）** | 第 7 颂：非内智、非外智、非俱智，彻见三相流转全貌的不二本位（*advaita*） | 稳定深度商与线性系统商去隐藏核 $\mathcal{H} = \bigcap_{k\ge 0}\ker(C T^k)$ 的最粗完备商 $V / \mathcal{H}$ | `graded_prediction_shift`、`future_readout_quotient_is_coarsest_with_unique_dynamics` |

当观察视界从 $N$ 扩展到 $M$（$N \le M$）时，自然截断算子 $\operatorname{restrictTime}(h)$ 将长度 $M+1$ 的读出字限制到前 $N+1$ 个坐标。这诱导了一条单调非增（Antitone）的等价核滤链：

$$
\operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, 0)\big) \supseteq \operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, 1)\big) \supseteq \cdots \supseteq \operatorname{ker}\!\big(\operatorname{timeProjection}(q, F, N)\big) \supseteq \cdots \supseteq \bigcap_{k \in \mathbb{N}} \operatorname{ker}\!\big(q \circ F^{[k]}\big).
$$

此外，最小充分性定理 `finite_future_window_minimal_sufficiency` 保证了：长度为 $N+1$ 的有限未来窗口 $\operatorname{finiteWindow}(q, F, N)$ 不仅是精化所有单步轨道目标 $\operatorname{orbitTarget}(q, F, i)$（$0 \le i \le N$）的联合读出，而且在一切能够同时恢复这 $N+1$ 个时刻读出的候选概念 $r : X \to C$ 中，它是**最粗（最小充分）**的规范表示。

---

## 3.1.2 分阶预测商移位与第四相（Turīya）最粗线性商不变量

乔荼波陀在《蛙氏颂》第 1.11–1.16 颂中提出了一个深刻的哲学问题：既然醒位与梦位皆有生灭移易，熟睡位又陷入无知潜伏（*bīja-nidrā*，种子睡眠），为什么第四相 *Turīya* 既不落入任何一相的片面局限，又能无谬地照见并统摄三相的全部流转？

在观察者记忆理论中，这一统摄关系由两座核心定理刻画。第一，考虑按深度 $m$ 的未来读出字相等所作的分阶预测商空间 $\operatorname{PredictionState}(F, q, m) = Y / \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m))$。其上存在两个基本的跨阶算子：

- **分阶动力学移位（`gradedShift`）**：将深度 $m+1$ 的商状态 $[y]_{m+1}$ 映射为一步更新后的深度 $m$ 商状态 $[F(y)]_m$，在代表元字上对应删去零时刻当前坐标的算子 $\operatorname{deleteCurrent}_m$；
- **末项遗忘投影（`forgetLatest`）**：将 $[y]_{m+1}$ 映射为同一状态在深度 $m$ 下的商类 $[y]_m$，在代表元字上对应截断第 $m+1$ 坐标的限制算子 $\operatorname{restrictWord}$。

定理 `graded_prediction_shift` 证明：一旦系统在有限深度 $m$ 处达到**核稳定（Kernel Stabilization）**，即 $\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m)) = \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m+1))$，则遗忘映射 `forgetLatest` 立即成为**双射（Bijective）**，深度 $m$ 的有限商空间通过规范等价 `stableCompletionEquiv` 与无穷未来行程完备商完全等同，且分阶移位退化为商空间上的闭合自更新 `closedUpdate`，与无穷完备更新 `completionUpdate` 严格交织（Intertwine）！

第二，当状态空间为实或复内积空间 $V$（在 `RCLike` 标量域 $\mathbb{K}$ 上有限维）、动力学为线性算子 $T : V \to_{\mathbb{K}} V$、表层读出为线性映射 $C : V \to_{\mathbb{K}} Y$ 时，定义全体未来时刻的**最大不可观测隐藏子空间（Hidden Kernel）**为：

$$
\mathcal{H} = \bigcap_{k \in \mathbb{N}} \ker\!\big(C \circ T^k\big).
$$

“最大”一词有确切含义：定理 `future_kernel_is_maximal_invariant`（**`LEAN ✓`**）证明 $\mathcal{H}$ 包含于当前读出核 $\ker C$、在 $T$ 下不变，并且包含 $\ker C$ 中每一个 $T$ 不变子空间。换言之，凡是现在看不见、演化后也始终留在不可见区域的方向，都已收进 $\mathcal{H}$。

定理 `future_readout_quotient_is_coarsest_with_unique_dynamics` 证明：商空间 $V / \mathcal{H}$ 具有三项泛性质：（1）一切未来时刻 $k \in \mathbb{N}$ 的读出 $C \circ T^k$ 均精确通过商投影 $\pi_{\mathcal{H}} : V \to V / \mathcal{H}$ 因子分解；（2）对于任何足以决定全部未来读出的线性摘要 $\operatorname{summary} : V \to_{\mathbb{K}} Q$，商投影 $\pi_{\mathcal{H}}$ **唯一地**通过 $\operatorname{range}(\operatorname{summary})$ 因子分解，即 $V / \mathcal{H}$ 是保持全体未来显现的**最粗（极小）线性商**；（3）原始演化 $T$ 在 $V / \mathcal{H}$ 上诱导**唯一**的相容线性动力学 $\widetilde{T} : V / \mathcal{H} \to_{\mathbb{K}} V / \mathcal{H}$。在比较宗教学模型（**`MODEL`**）中，$V / \mathcal{H}$ 剥离了一切永不显现的冗余虚妄坐标，又完整保留了醒、梦、熟睡三态在全部时间步上的可观察定律，构成了第四相 *Turīya* 作为“三相不二基底”的精确代数实现。

---

## 3.1.3 形式化定义、核心定理、四维投影算例与文献考据

下面给出本节的形式化定义、两座核心定理、四维状态空间的正交投影手算算例与奥义书文献考据。

::: {.definition #def-rel-ch03-s01-mandukya-quarters-and-time-projections title="有限时间投影、分阶预测商与未来读出线性商空间"}
在意识四相的状态空间投影模型（`MODEL`）中，给定状态载体 $X$（或有限维内积空间 $V$）、单步演化 $F : X \to X$（或线性算子 $T : V \to_{\mathbb{K}} V$）与表层读出 $q : X \to O$（或 $C : V \to_{\mathbb{K}} Y$），定义以下四组形式化对象：

1. **有限时间投影与截断算子**：对视界 $N \in \mathbb{N}$ 与时间索引 $k \in \operatorname{TimeIndex}(N) = \operatorname{Fin}(N+1)$，定义 $\operatorname{timeProjection}(q, F, N)(x)(k) = q(F^{[k]}(x))$（同构于未来读出字 $\operatorname{futureReadoutWord}(F, q, N)$）。当 $h : N \le M$ 时，时间限制算子 $\operatorname{restrictTime}(h) : (\operatorname{TimeIndex}(M) \to O) \to (\operatorname{TimeIndex}(N) \to O)$ 将长视界读出字按自然数坐标嵌入 $\operatorname{Fin.castLE}$ 截断到短视界。
2. **轨道目标与有限未来窗口**：第 $i$ 步轨道目标定义为 $\operatorname{orbitTarget}(q, F, i)(x) = q(F^{[i]}(x))$，深度 $n$ 的有限未来窗口定义为 $\operatorname{finiteWindow}(q, F, n)(x) = (i \in \operatorname{Fin}(n+1) \mapsto q(F^{[i.1]}(x)))$。
3. **分阶预测商与稳定完备化**：记深度 $m$ 预测商空间为 $\operatorname{PredictionState}(F, q, m) = \operatorname{Quotient}(\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F, q, m)))$，其上定义移位映射 $\operatorname{gradedShift}([y]_{m+1}) = [F(y)]_m$ 与末项遗忘映射 $\operatorname{forgetLatest}([y]_{m+1}) = [y]_m$。
4. **全未来隐藏核与最粗线性商**：在线性系统 $(V, T, C)$ 中，定义隐藏子模 $\mathrm{hidden} = \mathop{\sqcap}\limits_{k : \mathbb{N}} \operatorname{LinearMap.ker}(C \circ T^k)$ 及规范商映射 $\mathrm{hidden.mkQ} : V \to_{\mathbb{K}} V / \mathrm{hidden}$。
:::

::: {.theorem #thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone title="有限时间投影限制律、观察核反单调性与未来窗口最小充分性定理" lean="D5/S3/ConceptDynamics/TimeProjection/FiniteTimeProjectionRestrictionLaws.finite_time_projection_expansion_and_restriction_laws D5/S3/ConceptDynamics/TimeProjection/FiniteTimeProjectionKernelAntitone.finite_time_projection_kernel_antitone D5/S3/ConceptDynamics/FutureWindows/FiniteWindowMinimalSufficiency.finite_future_window_minimal_sufficiency"}
在 [@def-rel-ch03-s01-mandukya-quarters-and-time-projections] 的时间投影框架下，对任意状态类型 $X$、读出类型 $O$、演化映射 $F : X \to X$ 与读出 $q : X \to O$，以下三条定理成立：

1. **有限时间投影展开与视界限制律（`finite_time_projection_expansion_and_restriction_laws`）**：对任意视界 $N \le M$（证明记为 $h$）及状态 $x, y \in X$：
   - **逐点展开等价**：$\operatorname{timeProjection}(q, F, N, x) = \operatorname{timeProjection}(q, F, N, y) \leftrightarrow \forall k \le N,\ q(F^{[k]}(x)) = q(F^{[k]}(y))$；
   - **视界截断相容**：$\operatorname{restrictTime}(h)\big(\operatorname{timeProjection}(q, F, M, x)\big) = \operatorname{timeProjection}(q, F, N, x)$；
   - **零视界恢复当前读出**：$\operatorname{timeProjection}(q, F, 0, x)(0) = q(x)$。
2. **有限时间投影等价核的反单调收缩律（`finite_time_projection_kernel_antitone`）**：若 $N \le N'$ 且两状态 $x, y \in X$ 在长视界 $N'$ 下具有相同的未来读出字 $\operatorname{futureReadoutWord}(F, q, N', x) = \operatorname{futureReadoutWord}(F, q, N', y)$，则它们在短视界 $N$ 下亦必具有相同的未来读出字：
   $$
   \operatorname{futureReadoutWord}(F, q, N, x) = \operatorname{futureReadoutWord}(F, q, N, y).
   $$
3. **有限未来窗口的最小充分性（`finite_future_window_minimal_sufficiency`）**：对任意窗口深度 $n \in \mathbb{N}$：
   - 对每个 $i \in \operatorname{Fin}(n+1)$，第 $i$ 步轨道目标的规范读出通过 $\operatorname{finiteWindow}(q, F, n)$ 的规范读出精化分解；
   - 对任意候选读出 $r : \operatorname{Concept}(X, C)$，若所有 $i \in \operatorname{Fin}(n+1)$ 的轨道目标规范读出均通过 $r$ 的规范读出精化分解，则 $\operatorname{finiteWindow}(q, F, n)$ 的规范读出亦必通过 $r$ 的规范读出精化分解。
:::

::: {.proof}
第一款由 `finite_time_projection_expansion_and_restriction_laws` 给出：逐点展开等价的正向对有界索引 $\langle k, \mathrm{Nat.lt\_succ\_iff.mpr}\ hk\rangle$ 应用 `congrFun`，逆向由 `funext index` 归结为 `index.1 <= N`；视界截断与零视界恢复均由坐标定义按 `rfl` 直接成立。第二款由 `finite_time_projection_kernel_antitone` 给出：对任意 $i \in \operatorname{Fin}(N+1)$ 应用 `funext i`，将长视界字相等 `hlong` 作用在嵌入索引 $\operatorname{Fin.castLE}(\mathrm{Nat.succ\_le\_succ}\ h)(i)$ 上并化简 `Fin.val_castLE` 即得。第三款由 `finite_future_window_minimal_sufficiency` 给出：一方面利用坐标投影将第 $i$ 时刻读出表为窗口读出的后处理；另一方面当候选 $r$ 在其值域上恢复每个坐标 $i$ 时，将各坐标解码器逐点拼合为到 $\operatorname{Fin}(n+1) \to O$ 的联合因子映射，即证窗口读出通过 $r$ 分解。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient title="分阶预测商移位稳定化、全未来隐藏核最大不变性与未来读出最粗线性商唯一动力学定理" lean="D5/S3/ObserverMemory/Refinement/GradedPredictionShift.graded_prediction_shift D5/S3/ObserverMemory/Dynamics/MaximalUnobservableSubspace.future_kernel_is_maximal_invariant D5/S3/ObserverMemory/Dynamics/FutureReadoutQuotient.future_readout_quotient_is_coarsest_with_unique_dynamics"}
关于分阶预测商空间在核稳定后的闭合演化以及有限维内积空间上隐藏核与未来读出商的泛性质，以下三条定理成立：

1. **分阶预测移位与核稳定完备等同定理（`graded_prediction_shift`）**：对任意状态类型 $Y$、输出类型 $O$、更新映射 $F : Y \to Y$、读出 $q : Y \to O$ 与阶数 $m \in \mathbb{N}$：
   - 在代表元与商类上恒有 $\operatorname{gradedShift}([y]_{m+1}) = [F(y)]_m$、$\operatorname{forgetLatest}([y]_{m+1}) = [y]_m$、$\operatorname{deleteCurrent}_m(\operatorname{futureReadoutWord}(F,q,m+1,y)) = \operatorname{futureReadoutWord}(F,q,m,F(y))$ 及 $\operatorname{restrictWord}(\operatorname{futureReadoutWord}(F,q,m+1,y)) = \operatorname{futureReadoutWord}(F,q,m,y)$；
   - 若相邻两阶等价核稳定（`hstable`：$\operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F,q,m)) = \operatorname{Setoid.ker}(\operatorname{futureReadoutWord}(F,q,m+1))$），则遗忘映射 $\operatorname{forgetLatest}$ 是双射，稳定完备等价 $\operatorname{stableCompletionEquiv}$ 将 $[y]_m$ 映为无穷完备投影 $\operatorname{completionProjection}(F,q,y)$，分阶移位分解为 $\operatorname{gradedShift}(s) = \operatorname{closedUpdate}(\operatorname{stageIdentification}(s))$，且 $\operatorname{closedUpdate}$ 与无穷完备更新 $\operatorname{completionUpdate}$ 通过 $\operatorname{stableCompletionEquiv}$ 严格交换。
2. **全未来隐藏核是读出核内的最大不变子空间（`future_kernel_is_maximal_invariant`）**：设 $\mathbb{K}$ 为 `RCLike` 标量域，$V, Y$ 为 $\mathbb{K}$ 上的有限维内积空间，$T : V \to_{\mathbb{K}} V$ 与 $C : V \to_{\mathbb{K}} Y$ 为线性映射，令隐藏子空间为 $\mathrm{hidden} = \mathop{\sqcap}\limits_{k : \mathbb{N}} \operatorname{LinearMap.ker}(C \circ T^k)$。则 $\mathrm{hidden} \le \operatorname{LinearMap.ker}(C)$，$T$ 把 $\mathrm{hidden}$ 映入自身，并且对任意子模 $M \le \operatorname{LinearMap.ker}(C)$，只要 $T$ 把 $M$ 映入自身，就有 $M \le \mathrm{hidden}$。
3. **未来读出最粗线性商与唯一诱导动力学定理（`future_readout_quotient_is_coarsest_with_unique_dynamics`）**：在第 2 款的同样假设与同一隐藏子空间 $\mathrm{hidden}$ 下：
   - **全未来读出因子分解**：存在商读出族 $\mathrm{readout} : \mathbb{N} \to (V / \mathrm{hidden}) \to_{\mathbb{K}} Y$，使得对一切 $k \in \mathbb{N}$ 与 $x \in V$ 均有 $\mathrm{readout}_k(\mathrm{hidden.mkQ}(x)) = C(T^k x)$；
   - **最粗充分线性商泛性质**：对任何 $\mathbb{K}$-模 $Q$ 与线性摘要 $\operatorname{summary} : V \to_{\mathbb{K}} Q$，若 $\operatorname{summary}(x) = \operatorname{summary}(y) \Rightarrow \forall k,\ C(T^k x) = C(T^k y)$，则存在唯一的线性因子 $\mathrm{factor} : \operatorname{LinearMap.range}(\operatorname{summary}) \to_{\mathbb{K}} (V / \mathrm{hidden})$ 使得 $\mathrm{hidden.mkQ} = \mathrm{factor} \circ \operatorname{summary.rangeRestrict}$；
   - **唯一诱导商动力学**：存在唯一的线性算子 $\mathrm{induced} : (V / \mathrm{hidden}) \to_{\mathbb{K}} (V / \mathrm{hidden})$，使得对一切 $x \in V$ 均有 $\mathrm{induced}(\mathrm{hidden.mkQ}(x)) = \mathrm{hidden.mkQ}(T x)$。
:::

::: {.proof}
在 `graded_prediction_shift` 中，前四项由 `Quotient.map_mk`、`Function.iterate_succ_apply` 与定义自反律 `rfl` 直接给出；当 `hstable` 成立时，归纳引理 `prediction_partition_stable_forever` 证明深度 $m$ 的字等价核已经等于无穷行程完备核，从而 `forget_latest_bijective` 给出双射性，且商归纳 `Quotient.inductionOn'` 直接验证 `closedUpdate` 与 `completionUpdate` 的交织恒等式。在 `future_kernel_is_maximal_invariant` 中，取 $k = 0$ 的交集分量即得 $\mathrm{hidden} \le \ker C$；若 $x$ 满足一切 $C(T^k x) = 0$，则对 $T x$ 取第 $k+1$ 个分量即得 $C(T^k(Tx)) = 0$，故 $\mathrm{hidden}$ 是 $T$ 不变的；对 $\ker C$ 中的 $T$ 不变子模 $M$，对 $k$ 归纳可知 $T^k$ 把 $M$ 映入 $M \subseteq \ker C$，故 $M \le \mathrm{hidden}$。在 `future_readout_quotient_is_coarsest_with_unique_dynamics` 中，首先由 `future_kernel_is_maximal_invariant` 知 $\mathrm{hidden}$ 在 $T$ 下不变（$T(\mathrm{hidden}) \subseteq \mathrm{hidden}$）；第一项对每个 $k$ 由 $\mathrm{hidden} \le \ker(C \circ T^k)$ 应用 `Submodule.liftQ` 构造商读出；第二项由充分性条件推出 $\ker(\operatorname{summary}) \le \mathrm{hidden}$，将 `summary.ker.liftQ` 与第一同构定理 `LinearMap.quotKerEquivRange.symm` 复合即得因子映射，唯一性由值域子类型的满射代表元证明；第三项对 $\mathrm{hidden.mkQ} \circ T$ 应用 `Submodule.liftQ` 构造诱导算子，并由 `Submodule.mkQ_surjective` 证明唯一性。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch03-s01-four-state-mandukya-projection-filtration title="手算算例：四维状态空间上的蛙氏四相正交投影、视界核收缩与最粗线性商"}
考虑四维实向量空间 $V = \mathbb{R}^4$，其坐标 $x = (x_1, x_2, x_3, x_4)^{\mathsf{T}}$ 依次代表：**表层粗显相 $x_1$（醒位读出坐标）**、**浅层梦境习气 $x_2$**、**深层熟睡潜种 $x_3$**，以及**永不进入表层读出的纯冗余噪声坐标 $x_4$**。定义表层线性读出 $C : \mathbb{R}^4 \to \mathbb{R}$ 与单步移位线性算子 $T : \mathbb{R}^4 \to \mathbb{R}^4$ 为：

$$
C(x_1, x_2, x_3, x_4) = x_1, \qquad T(x_1, x_2, x_3, x_4) = (x_2,\ x_3,\ x_2,\ -x_4).
$$

让我们逐阶手算时间视界 $N = 0, 1, 2, 3$ 的投影读出、等价核维度以及最粗线性商 $V / \mathrm{hidden}$：

| 时间视界 $N$ | 未来读出映射 $\operatorname{timeProjection}(C, T, N)(x)$ | 视界等价核 $\ker_N = \bigcap_{k=0}^N \ker(C T^k)$ | 核子空间维数 $\dim(\ker_N)$ | 《蛙氏奥义书》四相结构解释（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| $N = 0$ | $(x_1)$ | $\{x \in \mathbb{R}^4 \mid x_1 = 0\}$ | $3$ | **熟睡位零阶核**：只要当前表相 $x_1=0$，一切潜态 $(0,x_2,x_3,x_4)$ 在当下截面完全不可分辨 |
| $N = 1$ | $(x_1,\ x_2)$ | $\{x \in \mathbb{R}^4 \mid x_1 = x_2 = 0\}$ | $2$ | **一步梦位展开**：浅层习气 $x_2$ 在 $k=1$ 显像，核严格收缩 $\ker_1 \subsetneq \ker_0$ |
| $N = 2$ | $(x_1,\ x_2,\ x_3)$ | $\{x \in \mathbb{R}^4 \mid x_1 = x_2 = x_3 = 0\}$ | $1$ | **二步潜种展露**：深层潜种 $x_3$ 在 $k=2$ 显像，核再次严格收缩 $\ker_2 \subsetneq \ker_1$ |
| $N \ge 3$ | $(x_1,\ x_2,\ x_3,\ x_2,\ x_3, \dots)$ | $\mathrm{hidden} = \{(0, 0, 0, x_4) \mid x_4 \in \mathbb{R}\}$ | $1$（**核稳定**） | **第四相 *Turīya* 稳定商**：在 $m=2$ 处满足 $\ker_2 = \ker_3 = \mathrm{hidden}$，商空间 $V/\mathrm{hidden} \cong \mathbb{R}^3$ |

我们逐项核验定理结论：

1. **视界限制与反单调核收缩（验证 [@thm-rel-ch03-s01-time-projection-restriction-and-kernel-antitone]）**：
   取两个在 $t=0$ 同处熟睡寂静（$x_1 = 0$）且浅层梦习气亦相同（$x_2 = 1$）、但深层潜种不同（$x_3 = 2$ vs $x_3 = 5$）的状态 $u = (0, 1, 2, 9)$ 与 $v = (0, 1, 5, -4)$。在视界 $N=0$ 与 $N=1$ 下，两者的投影字完全相同：
   $$
   \operatorname{timeProjection}(C,T,1)(u) = (0, 1) = \operatorname{timeProjection}(C,T,1)(v),
   $$
   且截断算子满足 $\operatorname{restrictTime}(0 \le 1)(0, 1) = (0) = \operatorname{timeProjection}(C,T,0)(u)$。然而当视界扩展到 $N=2$ 时，$C(T^2 u) = 2 \neq 5 = C(T^2 v)$，两状态被严格分离。核子空间满足反单调链 $\ker_0 \supsetneq \ker_1 \supsetneq \ker_2 = \ker_3$。
2. **分阶核稳定与第四相最粗线性商（验证 [@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient]）**：
   由于 $C(T^3 x) = x_2 = C(T x)$，在深度 $m = 2$ 处等价核达到稳定 $\ker_2 = \ker_3 = \mathrm{hidden} = \operatorname{span}\{e_4\}$。此时末项遗忘映射 $\operatorname{forgetLatest} : V/\ker_3 \to V/\ker_2$ 成为线性同构（双射）。商去隐藏核 $\mathrm{hidden}$ 后的最粗商空间 $V / \mathrm{hidden} \cong \mathbb{R}^3$ 具有坐标 $[x] = (x_1, x_2, x_3)$，其上唯一诱导的闭合线性算子为：
   $$
   \widetilde{T}(x_1, x_2, x_3) = (x_2,\ x_3,\ x_2),
   $$
   完美统摄了从零阶读出到无穷未来行程的全部可观察规律。若另取某个保留全部四维坐标的冗余摘要 $\operatorname{summary} = \mathrm{id}_{\mathbb{R}^4}$，则商映射 $\mathrm{hidden.mkQ}$ 唯一地通过投影因子 $(x_1,x_2,x_3,x_4) \mapsto (x_1,x_2,x_3)$ 分解，印证了 $V/\mathrm{hidden}$ 的极小充分性。隐藏核的最大不变性也可直接核对：$\ker C = \operatorname{span}\{e_2, e_3, e_4\}$ 中的向量 $v = (0, a, b, c)$ 若连同 $Tv = (a, b, a, -c)$ 与 $T^2 v$ 都留在 $\ker C$，则依次得 $a = 0$、$b = 0$，故 $\ker C$ 内任何 $T$ 不变子空间都含于 $\operatorname{span}\{e_4\} = \mathrm{hidden}$，与 `future_kernel_is_maximal_invariant` 一致。
:::

::: {.remark #rem-rel-ch03-s01-mandukya-gaudapada-philology title="文献考据：《蛙氏奥义书》四分梵文原典、乔荼波陀《蛙氏颂》与商羯罗注疏"}
本节将《蛙氏奥义书》意识四相映射为时间视界投影与最粗商不变量时，依据以下梵文原典与注疏传统：

1. **《蛙氏奥义书》（*Māṇḍūkya Upaniṣad* 1–12）的四足（*catuṣpāt*）与字音（*mātrā*）结构**：
   《蛙氏奥义书》属于《阿闼婆吠陀》（*Atharvaveda*）传统，全文仅十二颂，却浓缩了吠檀多不二论（Advaita Vedānta）的核心架构。第 2–7 颂将“此我即为梵（*ayam ātmā brahma*）”划分为四足（*so 'yam ātmā catuṣpāt*），并在第 8–12 颂中将四足依次配准圣音 *Oṃ*（*A-U-M*）的三个音素与无音素第四分（*amātra*）：第一足醒位 *Vaiśvānara* 配音素 *A*（具有遍满 *āpti* 与初起 *ādimattva* 之义，对应零时刻首项恢复 `recover_current_readout`）；第二足梦位 *Taijasa* 配音素 *U*（具有升起/延展 *utkarṣa* 与居于两界之间 *ubhayatva* 之义，对应有限未来窗口的中间过渡展开）；第三足熟睡位 *Prājña* 配音素 *M*（具有度量 *miti* 与收摄归入 *apīti* 之义，对应一切表相坍缩入零视界大等价核 $\ker_0$ 的潜藏态）；第四分 *Turīya* 为无音素（*amātraś caturthaḥ*），超越局部时间截面的增减而又作为前三音素得以显现的共同基底。
2. **乔荼波陀《蛙氏奥义书颂》（*Gauḍapāda Kārikā*）与商羯罗（Śaṅkara）注疏**：
   乔荼波陀（约公元 6–7 世纪）在《蛙氏颂》第一章《圣典品》（*Āgama-prakaraṇa* 1.11–1.16）中明确区分了醒梦二位的“有错觉分别兼无知”与熟睡位的“唯有种子睡眠（*nidrā*）而无显相分别”，指出唯有彻见第四相 *Turīya* 才能从种子睡眠的潜藏等价核中醒觉（1.15–1.16：*anādimāyayā supto yadā jīvaḥ prabudhyate*）。商羯罗在《蛙氏奥义书并颂注》（*Māṇḍūkyopaniṣad-bhāṣya*）中进一步阐明：*Turīya* 并非在醒、梦、熟睡之外排列的“第四个瞬时状态”，而是剥除三相偶然表相变异后恒常不变的见证主体（*sākṣin*）。在我们的形式化模型（`MODEL`）中，这一定位恰与 [@thm-rel-ch03-s01-graded-prediction-shift-and-linear-quotient] 中的稳定商空间 $V / \mathrm{hidden}$ 及其唯一诱导动力学形成严格结构对应。
:::

从《蛙氏奥义书》的熟睡“识蕴种子团（*prajñāna-ghana*）”与乔荼波陀的“种子睡眠（*bīja-nidrā*）”出发，古印度心识哲学自然引出了下一节的核心追问：这些在零阶表层读出下潜伏不现、却决定着未来醒梦分岔的“潜藏种子”，在时间长河中究竟如何与现行活动相互熏习、如何在有限状态空间中涌现出“无始时来”的周期闭环、又如何在端点相同时依靠只增不减的业力账本维持历史可分辨性？这正是大乘佛教唯识学在 **[3.2 唯识阿赖耶识、种子现行双向熏习轨迹与前驱周期链恢复](ch03-s02-yogacara-alaya-vijnana-and-seed-perfuming-cycles.md)** 中展开的精密理论。
