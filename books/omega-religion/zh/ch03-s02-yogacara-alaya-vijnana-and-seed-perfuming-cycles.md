# 3.2 唯识阿赖耶识、种子现行双向熏习轨迹与前驱周期链恢复

在[上一节](ch03-s01-mandukya-four-quarters-and-state-space-projections.md)中，我们从时间视界投影与观察核收缩的角度分析了《蛙氏奥义书》的意识四相。进入大乘佛教唯识学（Yogācāra）的视野，无著《摄大乘论》、世亲《唯识三十颂》与玄奘揉译《成唯识论》进一步追问：当表层前六转识在无心睡眠、闷绝或灭尽定中暂时间断时，是什么底层结构在持存过往行为（业，*karman*）的印记，并使“无始时来（*anādi-kāla*）”的因果相续成为可能？

唯识宗的核心回答是建立第八**阿赖耶识（*ālaya-vijñāna*，藏识/异熟识）**及其**种子—现行双向熏习（*bīja-vāsanā*）**机制：一方面，有限状态空间在自映射迭代下经过至多 $|Y|$ 步后，其值域单调收缩并精确稳定于**周期核（Periodic Core）**，其上每一个周期点都唯一锚定一条向过去与未来双向无限延伸的**双边周期轨迹（Bilateral Periodic Trajectory）**；另一方面，当两条不同的历史轨迹汇聚于同一个当前表层状态端点 $x$ 时，一切仅依赖当前端点的状态读出均无法区分它们，唯有阿赖耶识只增不减的**追加式记录账本（Append-Only Record Ledger）**与未来法则商空间上的**单叶预测更新（Unifilar Predictive Update）**能够精确承载跨期历史分辨。

---

## 3.2.1 迭代值域的反单调收缩、稳定周期核与无始双边轨迹

《成唯识论》卷二引《阿毗达磨大乘经》颂曰：“无始时来界，一切法等依；由此有诸趣，及涅槃证得。”在有限状态动力系统中，“无始时来相续流转”与“从暂时迷执的分支流入轮回常轨”具有极其清晰的数学对应。

设有限状态载体为 $Y$（满足 `[Fintype Y]`，基数记为 $|Y| = \operatorname{Fintype.card}(Y)$），单步种子—现行联合更新自映射为 $F : Y \to Y$。考察第 $t$ 步迭代后的可达状态像集 $\operatorname{Set.range}(F^{[t]})$：

$$
Y = \operatorname{range}\!\big(F^{[0]}\big) \supseteq \operatorname{range}\!\big(F^{[1]}\big) \supseteq \cdots \supseteq \operatorname{range}\!\big(F^{[t]}\big) \supseteq \cdots
$$

| 唯识学范畴（《摄大乘论》《成唯识论》） | 经典教义界定与种子六义对应 | 形式化逆极限与记录记忆结构（`MODEL`） | 对应 Lean 4 验证定理（`LEAN ✓`） |
| :--- | :--- | :--- | :--- |
| **瞬态支流淘汰与恒随转** | 种子六义之“刹那灭、恒随转”：非周期暂态经有限步演化后汇入稳定循环 | 迭代值域基数 $\operatorname{ncard}(\operatorname{range}(F^{[t]}))$ 反单调非增，在 $t \ge |Y|$ 时精确稳定于周期点集 $\operatorname{periodicPts}(F)$ | `iterate_range_card_antitone_and_stable` |
| **无始时来界与轮回双边链** | “无始时来界”：每一在轨轮回态既向未来生起现行，亦向过去具足无始前驱 | 有限载体上每条兼容逆向轨道皆落入周期核，且每个周期点唯一锚定一条双边周期轨迹 $\operatorname{BilateralPeriodicTrajectory}(F)$ | `finite_bilateral_trajectory` |
| **异熟果同而宿业熏习异** | 当前六识现行端点 $x$ 相同，但阿赖耶识所藏既往业种账本 $\lambda \neq \lambda'$ 不同 | 端点相同而记录像相异的两条历史在一切纯状态读出下恒同，唯由记录读出 $q_2(\lambda) \neq q_2(\lambda')$ 分离 | `state_record_readout_distinguishability` |
| **记忘追忆账本与单叶更新** | 曾习境虽暂忘失，阿赖耶识仍留存遗忘审计印记，且正忆念与错谬忆持互不相容 | 记—忘—忆有限历史证书保持 `ForgottenLogged` 与 `ClaimsCompatible`；未来分布相等商诱导单叶更新 | `remember_forget_recall_certificate`、`unifilar_predictive_update` |

定理 `iterate_range_card_antitone_and_stable`（**`LEAN ✓`**）证明：映射 $t \mapsto \operatorname{ncard}(\operatorname{range}(F^{[t]}))$ 是单调非增（`Antitone`）的，且对一切 $t \ge \operatorname{Fintype.card}(Y)$，第 $t$ 步可达像集精确等于 $F$ 的周期点集合 $\operatorname{Function.periodicPts}(F)$！紧接着，定理 `finite_bilateral_trajectory`（**`LEAN ✓`**）进一步指出：在有限载体 $Y$ 上，任何无穷逆向轨道 $\mathrm{orbit} \in \operatorname{BackwardOrbit}(F)$ 的每一个时间坐标 $n \in \mathbb{N}$ 都必然属于周期核 $\operatorname{periodicPts}(F)$；反之，周期核中的每一点 $y \in \operatorname{periodicPts}(F)$ 都作为第 $0$ 坐标**唯一确定**一条双边周期轨迹 $\operatorname{BilateralPeriodicTrajectory}(F)$（其过去半轨由逆向相容条件 $\forall n,\ F(\mathrm{orbit}(n+1)) = \mathrm{orbit}(n)$ 唯一决定，未来半轨由前向更新 $F^{[n]}(y)$ 唯一决定）。

由此出现一种前后不对称。定理 `identity_future_completion_exceeds_past_core`（**`LEAN ✓`**）证明：若有限自映射 $F$ 不是双射，则在恒等读出下，按完整未来行程分类所得的预测完备商与全体状态 $Y$ 一一对应，而全部无穷逆向轨道只与周期核一一对应，且周期核的基数严格小于 $|Y|$。换言之，向前看，每个状态都留下可辨认的未来；向后看，只有落在轮回环上的状态才拥有无始的过去。

---

## 3.2.2 阿赖耶识追加式记录分辨律、遗忘追忆证书与单叶预测更新

为什么唯识学坚持必须在六识与末那识之外建立第八阿赖耶识作为“持种依”？《摄大乘论》指出：若无藏识持存过往熏习记录，两个当前处于同一表层心行状态 $x \in \mathrm{State}$ 的有情，其过往造作的善恶业道便会因当前端点的重合而彻底湮灭。

在观察者记忆理论中，这一论断由三条定理给出严格刻画：

1. **状态端点盲区与记录账本分辨定理（`state_record_readout_distinguishability`）**：设记录载体配备只增不减的追加算子 $\operatorname{AppendOnlyOps}(\mathrm{Record}, \mathrm{Reading})$（满足前缀保持律 `prefix_append`），观察者由第一阶采录读出 $q_1$、受控状态更新与第二阶记录读出 $q_2 : \mathrm{Record} \to \mathrm{SecondOutput}$ 组成。若两条演化历史 $\mathrm{first}, \mathrm{second} \in \mathrm{History}$ 抵达完全相同的当前状态端点 $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$，但累积了不同的记录像 $\lambda \neq \lambda'$，则**任何**仅依赖当前状态的读出 $\mathrm{stateReadout} : \mathrm{State} \to \mathrm{StateOutput}$ 在两条历史上必定给出完全相同的输出；而复合记录读出 $q_2 \circ \operatorname{recordImage}$ 能够区分这两条历史，**当且仅当** $q_2(\lambda) \neq q_2(\lambda')$：
   $$
   \operatorname{endpoint}(\mathrm{first}) = \operatorname{endpoint}(\mathrm{second}) = x \implies \forall \mathrm{stateReadout},\ \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{first})) = \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{second})).
   $$
2. **记忆—遗忘—追忆的有限历史相容证书（`remember_forget_recall_certificate`）**：在认知证书状态机 $\operatorname{CertificateState}(\mathrm{Reason})$ 中，从规范的初始正念状态 `initialRemember` 出发，经由 `.forget`（表层暂忘，同时关闭活跃主张并在账本上写入不可抹除的 `forgottenLogged = true` 印记）与 `.recall`（如理追忆），存在一条合法的有限演化历史 `FiniteHistory` 抵达追忆态 `recalledAfterForgetting`；该终态既永久保留了曾历经遗忘的审计印记 `ForgottenLogged`，又严格满足有效追忆与颠倒错忆互不共存的相容不变量 `ClaimsCompatible`（$\neg(\mathrm{misrememberOpen} \land \mathrm{recallOpen})$）。
3. **未来法则商空间上的单叶预测状态更新（`unifilar_predictive_update`）**：当历史扩展面对可数可测符号表 $\mathrm{Symbol}$ 上的随机未来流时，若按正概率下一符号 $\mathrm{symbol}$ 扩展历史后的未来法则等于原未来法则在该柱集上的归一化条件尾分布：
   $$
   \mu_{\operatorname{extendHistory}(h, a)} = \big(\mu_h(\{u \mid u(0) = a\})\big)^{-1} \cdot \operatorname{Measure.map}\big(u \mapsto (k \mapsto u(k+1))\big)\big(\mu_h\big|_{\{u \mid u(0) = a\}}\big),
   $$
   则在按“无穷未来概率法则相等”所取的预测状态商空间 $\operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$ 上，存在确定的单叶状态更新映射 $\mathrm{update}$，在一切正概率符号上（从而在下一符号边缘分布下几乎处处 `∀ᵐ`）精确计算扩展后的预测商类。

---

## 3.2.3 形式化定义、核心定理、六态支流与账本算例及文献考据

下面汇总本节的形式化定义、两座核心定理、六态有限系统支流收缩与追加账本手算算例，以及《摄大乘论》《唯识三十颂》《成唯识论》文献考据。

::: {.definition #def-rel-ch03-s02-alaya-periodic-core-and-record-ledger title="稳定周期核、双边周期轨迹、追加式记录观察者与预测状态商"}
在唯识阿赖耶识与种子熏习的形式化模型（`MODEL`）中，定义以下四组核心结构：

1. **迭代可达像与双边周期轨迹**：对有限载体 $Y$ 上的自映射 $F : Y \to Y$，第 $t$ 步可达像为 $\operatorname{Set.range}(F^{[t]})$，周期点集为 $\operatorname{Function.periodicPts}(F)$。双边周期轨迹类型定义为 $\operatorname{BilateralPeriodicTrajectory}(F) = \{\mathrm{orbit} : \operatorname{BackwardOrbit}(F) \mathrel{//} \forall n,\ \mathrm{orbit}.1(n) \in \operatorname{Function.periodicPts}(F)\}$。
2. **追加式记录算子与历史演化接口**：追加操作结构 $\operatorname{AppendOnlyOps}(\mathrm{Record}, \mathrm{Reading})$ 包含追加映射 $\operatorname{append}$、前缀关系 $\operatorname{IsPrefix}$ 及单步前缀不变量 $\forall r, a,\ \operatorname{IsPrefix}(r, \operatorname{append}(r, a))$；历史演化接口 $\operatorname{HistoryEvolution}$ 为每条历史 $h \in \mathrm{History}$ 提供当前状态端点 $\operatorname{endpoint}(h) \in \mathrm{State}$ 与累积记录像 $\operatorname{recordImage}(h) \in \mathrm{Record}$。
3. **记忆—遗忘—追忆证书账本**：证书状态 $\operatorname{CertificateState}(\mathrm{Reason})$ 由认知相位 $\mathrm{cognition} \in \{\mathrm{.remember}, \mathrm{.misremember}, \mathrm{.forgotten}, \mathrm{.recall}, \mathrm{.accessRevoked}\}$ 与布尔审计账本 $\mathrm{ledger}$ 组成，其中 $\operatorname{ForgottenLogged}(s) \iff s.\mathrm{ledger.forgottenLogged} = \mathrm{true}$，$\operatorname{ClaimsCompatible}(s) \iff \neg(s.\mathrm{ledger.misrememberOpen} \land s.\mathrm{ledger.recallOpen})$。
4. **预测等价商空间**：对历史到无穷符号流概率测度的映射 $\mathrm{futureLaw} : \mathrm{History} \to \operatorname{ProbabilityMeasure}(\mathbb{N} \to \mathrm{Symbol})$，预测商空间定义为 $\operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$。
:::

::: {.theorem #thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories title="有限自映射迭代像反单调稳定周期核定理、双边周期轨迹唯一锚定定理与恒等读出未来—过去基数间隙定理" lean="D5/S3/ObserverMemory/InverseLimits/StableImagePeriodicCore.iterate_range_card_antitone_and_stable D5/S3/ObserverMemory/InverseLimits/FiniteBilateralTrajectory.finite_bilateral_trajectory D5/S3/ObserverMemory/InverseLimits/IdentityFuturePastGap.identity_future_completion_exceeds_past_core"}
在 [@def-rel-ch03-s02-alaya-periodic-core-and-record-ledger] 的有限动力系统架构下，对任意有限状态类型 $Y$ 与演化自映射 $F : Y \to Y$，以下三条定理成立：

1. **迭代值域基数反单调性与周期核稳定律（`iterate_range_card_antitone_and_stable`）**：在 `[Fintype Y]` 下，$t \mapsto \operatorname{Set.ncard}(\operatorname{Set.range}(F^{[t]}))$ 是反单调函数（`Antitone`），且当迭代步数达到载体基数后，可达像集精确稳定于周期点集：
   $$
   \operatorname{Antitone}\!\Big(t \mapsto \big(\operatorname{Set.range}(F^{[t]})\big).\operatorname{ncard}\Big) \ \land\ \Big(\forall t \in \mathbb{N},\ \operatorname{Fintype.card}(Y) \le t \to \operatorname{Set.range}\!\big(F^{[t]}\big) = \operatorname{Function.periodicPts}(F)\Big).
   $$
2. **双边周期轨迹的周期核归属与零坐标唯一存在定理（`finite_bilateral_trajectory`）**：在 `[Finite Y]` 下，任意逆向兼容轨道 $\mathrm{orbit} \in \operatorname{BackwardOrbit}(F)$ 的所有坐标均属于周期点集；且对每个周期点 $\mathrm{point} \in \{y : Y \mathrel{//} y \in \operatorname{Function.periodicPts}(F)\}$，存在**唯一**的双边周期轨迹以该点为零时刻坐标：
   $$
   \big(\forall \mathrm{orbit} : \operatorname{BackwardOrbit}(F),\ \forall n : \mathbb{N},\ \mathrm{orbit}.1(n) \in \operatorname{Function.periodicPts}(F)\big) \ \land\ \big(\forall \mathrm{point},\ \exists! \mathrm{trajectory} : \operatorname{BilateralPeriodicTrajectory}(F),\ \mathrm{trajectory}.1.1(0) = \mathrm{point}.1\big).
   $$
3. **恒等读出下未来完备商超出过去周期核（`identity_future_completion_exceeds_past_core`）**：在 `[Fintype Y]` 下，设 $F$ 不是双射。记预测完备商 $\operatorname{PredictionCompletion}(F, \mathrm{id}) = Y / \operatorname{Setoid.ker}(\operatorname{completeItinerary}(F, \mathrm{id}))$，周期核 $\operatorname{PeriodicCore}(F) = \{y : Y \mathrel{//} y \in \operatorname{Function.periodicPts}(F)\}$。则：两状态在恒等读出下未来不可分辨当且仅当它们相等；存在等价 $\operatorname{PredictionCompletion}(F, \mathrm{id}) \simeq Y$ 与 $\operatorname{BackwardOrbit}(F) \simeq \operatorname{PeriodicCore}(F)$；并且
   $$
   \operatorname{Nat.card}(\operatorname{PeriodicCore}(F)) < \operatorname{Nat.card}(Y) \ \land\ \operatorname{Nat.card}(\operatorname{BackwardOrbit}(F)) < \operatorname{Nat.card}(\operatorname{PredictionCompletion}(F, \mathrm{id})).
   $$
:::

::: {.proof}
在 `iterate_range_card_antitone_and_stable` 中，先由 $F^{[n]}(x) = F^{[m]}(F^{[n-m]}(x))$（$m \le n$）证得值域包含链 $\operatorname{range}(F^{[n]}) \subseteq \operatorname{range}(F^{[m]})$，应用 `Set.ncard_le_ncard` 即得基数反单调；当 $t \ge |Y|$ 时，对任意 $y = F^{[t]}(x) \in \operatorname{range}(F^{[t]})$，在 $\operatorname{Fin}(|Y|+1) \to Y$ 的前 $|Y|+1$ 个轨道点上应用有限鸽巢原理 `Fintype.exists_ne_map_eq_of_card_lt` 取得碰撞 $i < j \le |Y|$，从而 $F^{[i]}(x)$ 以 $j - i > 0$ 为周期，再前推至第 $|Y|$ 步并进而至第 $t$ 步即证 $y \in \operatorname{periodicPts}(F)$；反向包含由周期点的幂次迭代自返性 `Function.periodicPts_subset_range` 直接给出。在 `finite_bilateral_trajectory` 中，第一项对任意逆向轨道坐标 $n$ 直接调用 `backward_orbit_coordinate_periodic orbit n`；第二项利用零坐标求值在逆向轨道与周期点子类型之间的双射定理 `backward_orbit_eval_zero_bijective F`，由满射性构造锚定于 `point.1` 的双边轨迹，由单射性证明唯一性。在 `identity_future_completion_exceeds_past_core` 中，恒等读出的完整行程在第 $0$ 坐标就是状态本身，故未来不可分辨即相等，`Setoid.quotientKerEquivRange` 与零坐标求值给出 $\operatorname{PredictionCompletion}(F, \mathrm{id}) \simeq Y$；逆向轨道与周期核的等价同样来自 `backward_orbit_eval_zero_bijective`；若周期核取遍全体状态，则由 `Function.injective_iff_periodicPts_eq_univ` 知 $F$ 单射，有限集上单射即双射，与假设矛盾，故周期核基数严格小于 $|Y|$，再沿两个等价传递即得末条不等式。完整证明由 Lean 内核检查。
:::

::: {.theorem #thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate title="状态端点与追加记录分辨定理、记忘追忆有限历史证书与单叶预测状态更新定理" lean="D5/S3/ObserverMemory/Trajectories/StateRecordReadoutDistinguishability.state_record_readout_distinguishability D5/S3/ObserverMemory/FiniteForgettingCertificate.remember_forget_recall_certificate D5/S3/ObserverMemory/ContextUpdates/PredictiveStateUnifilarUpdate.unifilar_predictive_update"}
在 [@def-rel-ch03-s02-alaya-periodic-core-and-record-ledger] 的记录账本与预测更新架构下，以下三条定理成立：

1. **同端点异账本的状态盲区与记录分辨充要条件（`state_record_readout_distinguishability`）**：给定追加记录结构 $\mathrm{recordOps}$、观察者 $\mathrm{observer}$ 与历史演化接口 $\mathrm{historyOps}$，若两条历史 $\mathrm{first}, \mathrm{second} \in \mathrm{History}$ 满足 $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$，而记录像分别为 $\operatorname{recordImage}(\mathrm{first}) = \lambda$、$\operatorname{recordImage}(\mathrm{second}) = \lambda'$ 且 $\lambda \neq \lambda'$，则：
   $$
   \big(\forall \mathrm{stateReadout} : \operatorname{Concept}(\mathrm{State}, \mathrm{StateOutput}),\ \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{first})) = \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{second}))\big) \ \land\ \big(\neg\operatorname{Setoid.ker}(\mathrm{observer}.q_2 \circ \operatorname{recordImage})\ \mathrm{first}\ \mathrm{second} \leftrightarrow \mathrm{observer}.q_2(\lambda) \neq \mathrm{observer}.q_2(\lambda')\big).
   $$
2. **记忆—遗忘—追忆有限历史与相容性证书（`remember_forget_recall_certificate`）**：对任意原因类型 $\mathrm{Reason}$，规范初态 $\mathrm{initialRemember}$ 与经遗忘后再追忆的终态 $\mathrm{recalledAfterForgetting}$ 同时满足四项性质：
   $$
   \operatorname{Coherent}(\mathrm{initialRemember}) \ \land\ \operatorname{FiniteHistory}(\mathrm{initialRemember}, \mathrm{recalledAfterForgetting}) \ \land\ \operatorname{ForgottenLogged}(\mathrm{recalledAfterForgetting}) \ \land\ \operatorname{ClaimsCompatible}(\mathrm{recalledAfterForgetting}).
   $$
3. **未来概率法则商上的单叶预测更新（`unifilar_predictive_update`）**：设可数符号类型 $\mathrm{Symbol}$ 满足 `[MeasurableSpace Symbol]` 与 `[MeasurableSingletonClass Symbol]`。若每当首项柱集测度 $\mu_h(\{u \mid u(0) = a\}) > 0$ 时，扩展历史 $\operatorname{extendHistory}(h, a)$ 的未来法则等于 $\mu_h$ 在该柱集上限制并左移一位后的条件概率测度，则存在商更新映射 $\mathrm{update} : \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw})) \to \mathrm{Symbol} \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$，使得在一切正概率符号上（且在下一符号边缘测度下几乎处处 `∀ᵐ`）均有 $\mathrm{update}([h], a) = [\operatorname{extendHistory}(h, a)]$。
:::

::: {.proof}
在 `state_record_readout_distinguishability` 中，第一部分由端点相等 $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$ 应用 `congrArg stateReadout` 直接得证；第二部分将等价核否定展开为 $\mathrm{observer}.q_2(\operatorname{recordImage}(\mathrm{first})) \neq \mathrm{observer}.q_2(\operatorname{recordImage}(\mathrm{second}))$，代入 $\lambda$ 与 $\lambda'$ 即得充要等价。在 `remember_forget_recall_certificate` 中，初态相干性、遗忘日志标记与终态主张相容性均由布尔记录字段归约简化，而两步可达历史由自反传递闭包 `Relation.ReflTransGen.tail` 串联动作 `.forget` 与 `.recall` 构造。在 `unifilar_predictive_update` 中，利用 `Quotient.lift` 将正概率符号映为 $[\operatorname{extendHistory}(h, a)]$、零概率符号映为 $[h]$；由于拥有相同未来测度的两个历史具有相同的柱集测度与条件尾测度，`Quotient.sound` 与 `ProbabilityMeasure.toMeasure_injective` 保证良定义性，再由可数空间几乎处处判据 `ae_iff_of_countable` 导出边缘测度下的几乎处处更新恒等式。完整证明由 Lean 内核检查。
:::

::: {.example #ex-rel-ch03-s02-six-state-tributary-and-append-only-ledger title="手算算例：六态种子—现行系统的瞬态支流收缩、三元周期核与同端点追加账本分辨"}
我们在六元有限状态集 $Y = \{y_1, y_2, y_3, c_0, c_1, c_2\}$（$|Y| = 6$）上构造一个带有瞬态支流与周期吸引核的确定性演化映射 $F : Y \to Y$：

$$
F(y_1) = y_2, \quad F(y_2) = y_3, \quad F(y_3) = c_0, \qquad F(c_0) = c_1, \quad F(c_1) = c_2, \quad F(c_2) = c_0.
$$

这里 $y_1 \to y_2 \to y_3 \to c_0$ 代表尚未稳固的**瞬态新熏习气支流**，而 $c_0 \to c_1 \to c_2 \to c_0$ 代表阿赖耶识中恒随转的**三元等流周期核**。让我们逐拍手算迭代可达像集 $\operatorname{range}(F^{[t]})$ 及其基数：

| 迭代步数 $t$ | 可达状态像集 $\operatorname{Set.range}(F^{[t]})$ | 基数 $\operatorname{ncard}$ | 是否已达周期核 $\operatorname{periodicPts}(F)$ | 唯识种子熏习与双边轨迹诊断（`MODEL`） |
| :--- | :--- | :--- | :--- | :--- |
| $t = 0$ | $\{y_1, y_2, y_3, c_0, c_1, c_2\}$ | $6$ | 否（含 $3$ 个非周期瞬态） | 初始全体可能心识状态（含无前驱边界点 $y_1$） |
| $t = 1$ | $\{y_2, y_3, c_0, c_1, c_2\}$ | $5$ | 否（淘汰无前驱态 $y_1$） | 一步熏习后，$y_1$ 因无上游前驱而从可达像中消失 |
| $t = 2$ | $\{y_3, c_0, c_1, c_2\}$ | $4$ | 否（淘汰 $y_2$） | 二步熏习后，支流前端继续收缩 |
| $t \ge 3$（含 $t = 6 = |Y|$） | $\{c_0, c_1, c_2\} = \operatorname{periodicPts}(F)$ | $3$（**稳定**） | **是**（精确等于三元周期核） | 支流全部汇入三元轮回环，每一点唯一锚定一条双边周期轨迹 |

手算验证本节的两组核心结论：

1. **迭代像反单调收缩与双边周期轨迹（验证 [@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories]）**：
   可达像基数序列为 $6 > 5 > 4 > 3 = 3 = \cdots$，满足反单调性（本例前三步严格下降），且在 $t = 3 \le |Y| = 6$ 处已稳定于周期核 $\{c_0, c_1, c_2\}$。对于周期核中的点 $c_0$，其唯一锚定的双边周期轨迹的逆向半轨为：
   $$
   \mathrm{orbit}(0) = c_0,\quad \mathrm{orbit}(1) = c_2,\quad \mathrm{orbit}(2) = c_1,\quad \mathrm{orbit}(3) = c_0, \dots
   $$
   尽管单步原像 $F^{-1}(\{c_0\}) = \{y_3, c_2\}$ 有两个分支，但若选瞬态分支 $y_3$，回溯至 $y_1$ 在第 $3$ 步即因 $F^{-1}(\{y_1\}) = \emptyset$ 断绝前驱，无法延展为无穷逆向轨道。这直观展示了为何一切无穷逆向轨道只能落在周期核内部。由于 $F(y_3) = F(c_2) = c_0$，$F$ 不是单射，从而不是双射；在恒等读出下预测完备商有 $6$ 个类，而无穷逆向轨道只有 $3$ 条（分别锚定于 $c_0, c_1, c_2$），即 $3 < 6$（`NUM`），与 `identity_future_completion_exceeds_past_core` 一致。
2. **同端点异历史追加账本分辨（验证 [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate]（第 (1) 款））**：
   比较两条同样在当前时刻抵达状态端点 $x = c_0$ 的三步演化历史：第一条历史 $\mathrm{first}$ 从瞬态支流进入（$y_1 \to y_2 \to y_3 \to c_0$），其追加式种子账本记录为 $\lambda = [y_1, y_2, y_3]$；第二条历史 $\mathrm{second}$ 一直在周期核内循环（$c_0 \to c_1 \to c_2 \to c_0$），其追加式账本记录为 $\lambda' = [c_0, c_1, c_2]$。在当前时刻，由于 $\operatorname{endpoint}(\mathrm{first}) = c_0 = \operatorname{endpoint}(\mathrm{second})$，**任何**仅观测当前状态 $c_0$ 的表层读出 $\mathrm{stateReadout}(c_0)$ 在两者上完全相等：
   $$
   \mathrm{stateReadout}\big(\operatorname{endpoint}(\mathrm{first})\big) = \mathrm{stateReadout}(c_0) = \mathrm{stateReadout}\big(\operatorname{endpoint}(\mathrm{second})\big).
   $$
   唯有读取阿赖耶识追加账本的读出 $q_2$（如检查账本首项是否含支流初发心印记 $y_1$：$q_2(\lambda) = \mathrm{true} \neq \mathrm{false} = q_2(\lambda')$）能够将两条同端点历史严格区分开来。
3. **记—忘—忆审计证书与单叶预测更新（验证 [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate]（第 (2)、(3) 款））**：
   在证书状态机上，从初态 $\mathrm{initialRemember} = (\mathrm{.remember},\ \langle\mathrm{true}, \mathrm{false}, \mathrm{false}, \mathrm{false}, \mathrm{none}\rangle)$ 出发，施行动作 `.forget` 到达中间遗忘态 $(\mathrm{.forgotten},\ \langle\mathrm{false}, \mathrm{false}, \mathrm{false}, \mathrm{true}, \mathrm{none}\rangle)$（此时表层活跃主张清零，但 `forgottenLogged` 翻转为 `true`），再施行 `.recall` 到达终态 $\mathrm{recalledAfterForgetting} = (\mathrm{.recall},\ \langle\mathrm{false}, \mathrm{false}, \mathrm{true}, \mathrm{true}, \mathrm{none}\rangle)$。终态同时满足 `forgottenLogged = true`（曾忘审计印记不失）与 $\neg(\mathrm{misrememberOpen} \land \mathrm{recallOpen}) = \neg(\mathrm{false} \land \mathrm{true}) = \mathrm{true}$（正忆与错忆绝不混同）。
:::

::: {.remark #rem-rel-ch03-s02-asanga-vasubandhu-xuanzang-cheng-weishi-lun title="文献考据：无著《摄大乘论》、世亲《唯识三十颂》与玄奘《成唯识论》的种子六义与新旧熏习"}
本节建立的周期核双边轨迹、追加式记录分辨与记忘追忆账本模型，直接植根于唯识宗三大核心论典：

1. **无著《摄大乘论本》与玄奘《成唯识论》的“种子六义”与持种依**：
   《成唯识论》卷二（玄奘揉译护法等十师释，《大正藏》第 31 册 No. 1585，第 9 页上栏至中栏）系统阐释阿赖耶识中种子的六项形式条件：（一）**刹那灭**（有为法才生即灭，对应离散状态更新映射 $F$ 的非静态性）；（二）**果俱有**（能熏与所熏、种与现行同一时刻和合关联）；（三）**恒随转**（阿赖耶识种子一类相续，至究竟位方尽，对应 [@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories] 中收敛并稳定于周期核的持久轨道）；（四）**性决定**（随善恶无记因性决定果性）；（五）**待众缘**（须待根、境、作意等助缘合集方起现行）；（六）**引自果**（色心各引自类等流果）。《成唯识论》卷三进一步证明：前六转识有间断（在五无心位暂伏），第七末那识无覆无记且坚执不改，皆不能受熏持种；唯有第八阿赖耶识“恒转如暴流”，具足能藏、所藏、执藏三义，恰如 [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate] 中的追加式记录账本 $\operatorname{recordImage}$，在表层现行端点重合时仍完整保存不同因果路径的历史区分。
2. **护法与护月关于“本有种子”与“新熏种子”的论争及其逆极限映射**：
   《成唯识论》卷二记载了那烂陀寺唯识诸师的著名论争：护月（Candrapāla）主张一切种子皆本有（无始法尔相续），胜军（Jinasena）主张一切种子皆由现行新熏而生，而护法（Dharmapāla，玄奘所宗正义）则折衷提出**“本有与新熏合生”**——既承认无始时来法尔展转相续的本有周期链（对应 `finite_bilateral_trajectory` 中唯一延展至无始过去的周期核双边轨迹 $\operatorname{BilateralPeriodicTrajectory}$），又承认新起现行向藏识账本不断追加写入的新熏增量（对应 `AppendOnlyOps.append` 与 `unifilar_predictive_update` 中由新符号驱动的预测商类迁移）。
3. **转依（*Āśraya-parāvṛtti*）与模型边界**：
   在本模型（`MODEL`）中，有限自映射的周期核与追加式账本刻画的是世俗有漏心识（异熟识）在固定转移规则下的流转相续；而唯识修道位通过无分别智断除二取习气、转八识成四智的“转依”，则对应于打破原有封闭转移算子 $F$ 与有限世俗读出词库的限制。
:::

至此，第三章的两个分节已经完整刻画了心识在时间中的投影展开与种子熏习动力学。在下一章（**[第四章：否定神学与不可言说性](ch04-karma-records-and-dream-erasure.md)**）中，我们将从时间轨迹转向概念语言的极限，探讨当宗教哲学试图以有限肯定谓词指称超越性终极目标时，为何必然遭遇定义逃逸的盲核阻断，以及基督教否定神学与佛教四句离相如何通过结构化否定链突破词库闭包。
