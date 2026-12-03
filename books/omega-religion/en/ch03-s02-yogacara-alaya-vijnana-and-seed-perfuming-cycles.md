# 3.2 Yogacara Alaya-Vijnana, Seed-Manifestation Perfuming Trajectories, and Predecessor Cycle Recovery

In [Section 3.1](ch03-s01-mandukya-four-quarters-and-state-space-projections.md), we analyzed the four quarters of consciousness in the *Māṇḍūkya Upaniṣad* through finite time-horizon projections and antitone kernel contractions. Moving into Mahāyāna Yogācāra Buddhism—across Asaṅga's *Mahāyānasaṃgraha*, Vasubandhu's *Triṃśikā-vijñaptimātratā*, and Xuanzang's *Cheng Weishi Lun* (*Vijñaptimātratāsiddhi*)—a deeper dynamical problem emerges: when the six surface consciousnesses are temporarily interrupted during dreamless sleep, fainting, or the meditative equipoise of cessation (*nirodha-samāpatti*), what underlying formal structure preserves the imprints of past actions (*karman*) and sustains beginningless (*anādi-kāla*) causal continuity?

The Yogācāra answer is the eighth, **storehouse consciousness (*ālaya-vijñāna*)** together with the bidirectional cycle of **seed-manifestation perfuming (*bīja-vāsanā*)**. Formally, we establish two complementary mechanisms: first, under iterated self-maps on a finite state carrier $Y$, the reachable image cardinalities shrink antitonically and stabilize after at most $|Y|$ steps at the **periodic core**, where every periodic state anchors a unique **bilateral periodic trajectory** extending infinitely backward and forward; second, when two distinct causal histories converge on the exact same present surface state $x$, every endpoint-only readout is blind to their difference, whereas an **append-only record ledger** and the **unifilar predictive update** on future-law quotients rigorously preserve history distinguishability.

---

## 3.2.1 Antitone Image Contraction, the Stable Periodic Core, and Beginningless Bilateral Trajectories

Book II of the *Cheng Weishi Lun* cites the foundational verse of the *Abhidharma-mahāyāna-sūtra*: "The element since beginningless time (*anādi-kāliko dhātuḥ*) is the equal support of all dharmas; given its presence, all destinies and the attainment of Nirvāṇa exist." In finite deterministic state spaces, the distinction between transient tributary habits and beginningless cyclic recurrence admits a sharp mathematical characterization.

Let $Y$ be a finite state carrier (`[Fintype Y]` of cardinality $|Y| = \operatorname{Fintype.card}(Y)$) equipped with a single-step seed-manifestation update $F : Y \to Y$. Consider the sequence of $t$-step reachable image sets $\operatorname{Set.range}(F^{[t]})$:

$$
Y = \operatorname{range}\!\big(F^{[0]}\big) \supseteq \operatorname{range}\!\big(F^{[1]}\big) \supseteq \cdots \supseteq \operatorname{range}\!\big(F^{[t]}\big) \supseteq \cdots
$$

| Yogācāra Category (*Mahāyānasaṃgraha*, *Cheng Weishi Lun*) | Doctrinal Definition and the Six Characteristics of Seeds | Formal Inverse-Limit and Record-Ledger Structure (`MODEL`) | Verified Lean 4 Theorem (`LEAN ✓`) |
| :--- | :--- | :--- | :--- |
| **Transient Attrition and Continuous Accompaniment** | Seeds cease momentarily (*kṣaṇika*) while the storehouse stream accompanies continuously (*anuṣaṅga*): transient tributaries drain into recurrent cycles | Image cardinalities $\operatorname{ncard}(\operatorname{range}(F^{[t]}))$ are antitone and stabilize for all $t \ge |Y|$ at the periodic core $\operatorname{periodicPts}(F)$ | `iterate_range_card_antitone_and_stable` |
| **Beginningless Element (*Anādi-dhātu*) & Bilateral Cycles** | Every cyclic state in *saṃsāra* generates future manifestations and admits a beginningless predecessor chain | Every infinite compatible backward orbit lies in $\operatorname{periodicPts}(F)$, and each periodic point uniquely anchors one $\operatorname{BilateralPeriodicTrajectory}(F)$ | `finite_bilateral_trajectory` |
| **Identical Surface State with Distinct Karmic Ledgers** | Two beings share the same present manifest endpoint $x$ while carrying distinct accumulated karmic seed ledgers $\lambda \neq \lambda'$ | Histories with common endpoint $x$ agree on all state-only readouts, and are separated by record readout $q_2$ iff $q_2(\lambda) \neq q_2(\lambda')$ | `state_record_readout_distinguishability` |
| **Forgetting-Recall Audit & Unifilar Predictive Update** | A temporarily forgotten object retains an indelible audit mark upon later recall without colliding with misremembering | `initialRemember` reaches `recalledAfterForgetting` preserving `ForgottenLogged` and `ClaimsCompatible`; future-law quotients admit a unifilar update | `remember_forget_recall_certificate`, `unifilar_predictive_update` |

The theorem `iterate_range_card_antitone_and_stable` (**`LEAN ✓`**) proves that the cardinality function $t \mapsto \operatorname{ncard}(\operatorname{range}(F^{[t]}))$ is antitone, and that for every $t \ge \operatorname{Fintype.card}(Y)$ the reachable image $\operatorname{range}(F^{[t]})$ coincides identically with the set of periodic points $\operatorname{Function.periodicPts}(F)$. Building on this, `finite_bilateral_trajectory` (**`LEAN ✓`**) proves that on any finite carrier $Y$, every time coordinate $n \in \mathbb{N}$ of every infinite compatible backward orbit $\mathrm{orbit} \in \operatorname{BackwardOrbit}(F)$ belongs to $\operatorname{periodicPts}(F)$, and conversely every periodic point $y \in \operatorname{periodicPts}(F)$ serves as coordinate zero of a **unique** bilateral periodic trajectory $\operatorname{BilateralPeriodicTrajectory}(F)$ whose backward half satisfies $F(\mathrm{orbit}(n+1)) = \mathrm{orbit}(n)$ and whose forward half is generated by $F^{[n]}(y)$.

In the six-state calculation of Section 3.2.3, the tributary $y_1 \to y_2 \to y_3$ drains into the 3-cycle $c_0 \to c_1 \to c_2 \to c_0$:

::: {.viz src="seed-itineraries" preset="core" height="500"}
The six-state system at $t = 6$. The image sizes run $6, 5, 4, 3, 3, 3, 3$; from $t = 3$ on, the image is the periodic core $\{c_0, c_1, c_2\}$, and all six tokens circulate on it. The backward search gives $y_1$, $y_2$, $y_3$ chains of length $0$, $1$, $2$ and the three core states infinite chains.
:::

---

## 3.2.2 Append-Only Record Distinguishability, the Forgetting-Recall Certificate, and Unifilar Predictive Updates

Why does Yogācāra psychology insist that the six sensory consciousnesses and the self-grasping *manas* are insufficient without an eighth storehouse consciousness (*ālaya-vijñāna*)? In Chapter I of the *Mahāyānasaṃgraha*, Asaṅga argues that if there were no storehouse accumulating past perfumed impressions, two practitioners arriving at the same immediate surface mental state $x \in \mathrm{State}$ (such as a moment of neutral quiescence) would lose all distinction between their prior wholesome and unwholesome karmic paths.

Three theorems in observer-memory theory formalize this exact mechanism:

1. **State-Endpoint Blindness versus Append-Only Record Distinguishability (`state_record_readout_distinguishability`)**: Let the record carrier carry an append-only structure $\operatorname{AppendOnlyOps}(\mathrm{Record}, \mathrm{Reading})$ (satisfying prefix monotonicity `prefix_append`), and let an observer consist of a primary reading $q_1$, a controlled state update, and a secondary record readout $q_2 : \mathrm{Record} \to \mathrm{SecondOutput}$. If two histories $\mathrm{first}, \mathrm{second} \in \mathrm{History}$ terminate at the exact same state endpoint $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$ while storing distinct record images $\lambda \neq \lambda'$, then **every** state-only readout $\mathrm{stateReadout} : \mathrm{State} \to \mathrm{StateOutput}$ yields identical values on both histories, whereas the composite record readout $q_2 \circ \operatorname{recordImage}$ distinguishes them **if and only if** $q_2(\lambda) \neq q_2(\lambda')$:
   $$
   \operatorname{endpoint}(\mathrm{first}) = \operatorname{endpoint}(\mathrm{second}) = x \implies \forall \mathrm{stateReadout},\ \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{first})) = \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{second})).
   $$
2. **Coherent Remember-Forget-Recall Finite History Certificate (`remember_forget_recall_certificate`)**: On the epistemic certificate state machine $\operatorname{CertificateState}(\mathrm{Reason})$, starting from the coherent initial state `initialRemember`, a two-step permitted transition history (`FiniteHistory`) via `.forget` (which closes active claims and logs `forgottenLogged = true`) followed by `.recall` reaches `recalledAfterForgetting`. The resulting state permanently retains the audit mark `ForgottenLogged` while enforcing the invariant `ClaimsCompatible` ($\neg(\mathrm{misrememberOpen} \land \mathrm{recallOpen})$), ensuring that accurate recall and erroneous misremembering are never simultaneously asserted.
3. **Unifilar Predictive-State Update on Future-Law Quotients (`unifilar_predictive_update`)**: Over a countable measurable symbol alphabet $\mathrm{Symbol}$, when extending a history $h$ by a positive-probability next symbol $a$ updates its infinite future probability law $\mathrm{futureLaw}(h)$ to the normalized conditional tail law on the cylinder $\{u \mid u(0) = a\}$:
   $$
   \mu_{\operatorname{extendHistory}(h, a)} = \big(\mu_h(\{u \mid u(0) = a\})\big)^{-1} \cdot \operatorname{Measure.map}\big(u \mapsto (k \mapsto u(k+1))\big)\big(\mu_h\big|_{\{u \mid u(0) = a\}}\big),
   $$
   history extension descends to a single-valued deterministic update $\mathrm{update}$ on the predictive quotient $\operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$, computing $[\operatorname{extendHistory}(h, a)]$ on every positive-probability symbol and hence almost everywhere (`∀ᵐ`) under the next-symbol marginal law.

The two histories of the calculation in Section 3.2.3 both end at $c_0$:

::: {.viz src="seed-itineraries" preset="ledger" height="500"}
Two three-step histories at $t = 3$: $y_1 \to y_2 \to y_3 \to c_0$ and $c_0 \to c_1 \to c_2 \to c_0$. Both end at $c_0$, so none of the $64$ readouts $Y \to \mathrm{Bool}$ of the endpoint separates them; the append-only ledgers $\lambda = [y_1, y_2, y_3]$ and $\lambda' = [c_0, c_1, c_2]$ differ, and the record readout "the ledger contains $y_1$" answers yes for one and no for the other.
:::

---

## 3.2.3 Formal Definitions, Core Theorems, Six-State Tributary and Ledger Calculation, and Philological Remarks

We now present the formal definition, the two Lean-verified theorem packages, an explicit six-state hand calculation combining transient contraction with append-only ledger discrimination, and the philological citations from the Yogācāra corpus.

::: {.definition #def-rel-ch03-s02-alaya-periodic-core-and-record-ledger title="Periodic Core, Bilateral Periodic Trajectories, Append-Only Record Ledgers, and Predictive Quotients"}
In our formal comparative model (`MODEL`) of storehouse consciousness (*ālaya-vijñāna*) and seed perfuming, we define four mathematical structures:

1. **Iterated Reachable Images and Bilateral Periodic Trajectories**: For an endomap $F : Y \to Y$ on a finite carrier $Y$, the $t$-step reachable image is $\operatorname{Set.range}(F^{[t]})$ and the periodic core is $\operatorname{Function.periodicPts}(F)$. The type of bilateral periodic trajectories is $\operatorname{BilateralPeriodicTrajectory}(F) = \{\mathrm{orbit} : \operatorname{BackwardOrbit}(F) \mathrel{//} \forall n,\ \mathrm{orbit}.1(n) \in \operatorname{Function.periodicPts}(F)\}$.
2. **Append-Only Record Operations and History Evolution Interface**: An append-only structure $\operatorname{AppendOnlyOps}(\mathrm{Record}, \mathrm{Reading})$ provides $\operatorname{append}$, a prefix relation $\operatorname{IsPrefix}$, and the prefix law $\forall r, a,\ \operatorname{IsPrefix}(r, \operatorname{append}(r, a))$. A $\operatorname{HistoryEvolution}$ interface assigns to each history $h \in \mathrm{History}$ its final state $\operatorname{endpoint}(h) \in \mathrm{State}$ and accumulated record $\operatorname{recordImage}(h) \in \mathrm{Record}$.
3. **Remember-Forget-Recall Certificate Ledger**: A certificate state $\operatorname{CertificateState}(\mathrm{Reason})$ pairs a cognitive mode $\mathrm{cognition} \in \{\mathrm{.remember}, \mathrm{.misremember}, \mathrm{.forgotten}, \mathrm{.recall}, \mathrm{.accessRevoked}\}$ with an audit ledger $\mathrm{ledger}$, where $\operatorname{ForgottenLogged}(s) \iff s.\mathrm{ledger.forgottenLogged} = \mathrm{true}$ and $\operatorname{ClaimsCompatible}(s) \iff \neg(s.\mathrm{ledger.misrememberOpen} \land s.\mathrm{ledger.recallOpen})$.
4. **Predictive-State Future-Law Quotient**: Given $\mathrm{futureLaw} : \mathrm{History} \to \operatorname{ProbabilityMeasure}(\mathbb{N} \to \mathrm{Symbol})$, the predictive quotient is $\operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$.
:::

::: {.theorem #thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories title="Antitone Iterated-Image Stabilization at the Periodic Core and Unique Bilateral Periodic Trajectory Theorem" lean="D5/S3/ObserverMemory/InverseLimits/StableImagePeriodicCore.iterate_range_card_antitone_and_stable D5/S3/ObserverMemory/InverseLimits/FiniteBilateralTrajectory.finite_bilateral_trajectory"}
Under [@def-rel-ch03-s02-alaya-periodic-core-and-record-ledger], for any finite state carrier $Y$ and deterministic endomap $F : Y \to Y$, the following two theorems hold:

1. **Antitone Image Cardinalities and Stabilization at the Periodic Core (`iterate_range_card_antitone_and_stable`)**: Under `[Fintype Y]`, the cardinality map $t \mapsto \operatorname{Set.ncard}(\operatorname{Set.range}(F^{[t]}))$ is antitone, and for every $t \ge \operatorname{Fintype.card}(Y)$ the $t$-step image equals the periodic core:
   $$
   \operatorname{Antitone}\!\Big(t \mapsto \big(\operatorname{Set.range}(F^{[t]})\big).\operatorname{ncard}\Big) \ \land\ \Big(\forall t \in \mathbb{N},\ \operatorname{Fintype.card}(Y) \le t \to \operatorname{Set.range}\!\big(F^{[t]}\big) = \operatorname{Function.periodicPts}(F)\Big).
   $$
2. **Periodic-Core Confinement and Unique Zero-Coordinate Anchoring of Bilateral Trajectories (`finite_bilateral_trajectory`)**: Under `[Finite Y]`, every coordinate of every infinite compatible backward orbit belongs to $\operatorname{Function.periodicPts}(F)$, and every periodic point $\mathrm{point} \in \{y : Y \mathrel{//} y \in \operatorname{Function.periodicPts}(F)\}$ is coordinate zero of a **unique** bilateral periodic trajectory:
   $$
   \big(\forall \mathrm{orbit} : \operatorname{BackwardOrbit}(F),\ \forall n : \mathbb{N},\ \mathrm{orbit}.1(n) \in \operatorname{Function.periodicPts}(F)\big) \ \land\ \big(\forall \mathrm{point},\ \exists! \mathrm{trajectory} : \operatorname{BilateralPeriodicTrajectory}(F),\ \mathrm{trajectory}.1.1(0) = \mathrm{point}.1\big).
   $$
:::

::: {.proof}
In `iterate_range_card_antitone_and_stable`, the inclusion $\operatorname{range}(F^{[n]}) \subseteq \operatorname{range}(F^{[m]})$ for $m \le n$ follows from $F^{[n]}(x) = F^{[m]}(F^{[n-m]}(x))$ and yields antitonicity of `ncard` via `Set.ncard_le_ncard`; for $t \ge |Y|$, given $y = F^{[t]}(x)$, the finite pigeonhole principle `Fintype.exists_ne_map_eq_of_card_lt` on the first $|Y| + 1$ iterates produces $i < j \le |Y|$ with $F^{[i]}(x) = F^{[j]}(x)$, making $F^{[i]}(x)$ periodic of period $j - i > 0$ and hence pushing periodicity forward to $F^{[|Y|]}(x)$ and $y = F^{[t]}(x)$; the reverse inclusion follows from `Function.periodicPts_subset_range`. In `finite_bilateral_trajectory`, the first clause applies `backward_orbit_coordinate_periodic orbit n`; the second clause applies the bijection `backward_orbit_eval_zero_bijective F` between backward orbits and the periodic-point subtype, using surjectivity for existence and injectivity for uniqueness. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate title="State-Record Readout Distinguishability, Remember-Forget-Recall Certificate, and Unifilar Predictive Update Theorem" lean="D5/S3/ObserverMemory/Trajectories/StateRecordReadoutDistinguishability.state_record_readout_distinguishability D5/S3/ObserverMemory/FiniteForgettingCertificate.remember_forget_recall_certificate D5/S3/ObserverMemory/ContextUpdates/PredictiveStateUnifilarUpdate.unifilar_predictive_update"}
Under [@def-rel-ch03-s02-alaya-periodic-core-and-record-ledger], the following three theorems govern append-only record discrimination, forgetting-recall audit ledgers, and predictive-state updates:

1. **Endpoint Blindness and Record-Readout Distinguishability (`state_record_readout_distinguishability`)**: Given $\mathrm{recordOps}$, $\mathrm{observer}$, and $\mathrm{historyOps}$, if two histories $\mathrm{first}, \mathrm{second} \in \mathrm{History}$ satisfy $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$ while storing distinct record images $\operatorname{recordImage}(\mathrm{first}) = \lambda \neq \lambda' = \operatorname{recordImage}(\mathrm{second})$, then:
   $$
   \big(\forall \mathrm{stateReadout} : \operatorname{Concept}(\mathrm{State}, \mathrm{StateOutput}),\ \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{first})) = \mathrm{stateReadout}(\operatorname{endpoint}(\mathrm{second}))\big) \ \land\ \big(\neg\operatorname{Setoid.ker}(\mathrm{observer}.q_2 \circ \operatorname{recordImage})\ \mathrm{first}\ \mathrm{second} \leftrightarrow \mathrm{observer}.q_2(\lambda) \neq \mathrm{observer}.q_2(\lambda')\big).
   $$
2. **Coherent Remember-Forget-Recall Certificate (`remember_forget_recall_certificate`)**: For any reason type $\mathrm{Reason}$, the canonical initial state $\mathrm{initialRemember}$ and post-forgetting recall state $\mathrm{recalledAfterForgetting}$ satisfy:
   $$
   \operatorname{Coherent}(\mathrm{initialRemember}) \ \land\ \operatorname{FiniteHistory}(\mathrm{initialRemember}, \mathrm{recalledAfterForgetting}) \ \land\ \operatorname{ForgottenLogged}(\mathrm{recalledAfterForgetting}) \ \land\ \operatorname{ClaimsCompatible}(\mathrm{recalledAfterForgetting}).
   $$
3. **Unifilar Predictive-State Update (`unifilar_predictive_update`)**: Over a countable measurable symbol type $\mathrm{Symbol}$ with measurable singletons, if extending any history $h$ by a symbol $a$ of positive cylinder measure $\mu_h(\{u \mid u(0) = a\}) > 0$ yields the normalized shifted conditional measure on that cylinder, then there exists a deterministic update $\mathrm{update} : \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw})) \to \mathrm{Symbol} \to \operatorname{Quotient}(\operatorname{Setoid.ker}(\mathrm{futureLaw}))$ such that $\mathrm{update}([h], a) = [\operatorname{extendHistory}(h, a)]$ holds for every positive-probability symbol $a$ and almost surely (`∀ᵐ`) under the next-symbol marginal law of each history.
:::

::: {.proof}
In `state_record_readout_distinguishability`, the first conjunct applies `congrArg stateReadout` to $\operatorname{endpoint}(\mathrm{first}) = x = \operatorname{endpoint}(\mathrm{second})$; the second rewrites $\neg\operatorname{Setoid.ker}(\mathrm{observer}.q_2 \circ \operatorname{recordImage})\ \mathrm{first}\ \mathrm{second}$ as $\mathrm{observer}.q_2(\operatorname{recordImage}(\mathrm{first})) \neq \mathrm{observer}.q_2(\operatorname{recordImage}(\mathrm{second}))$ and substitutes $\lambda$ and $\lambda'$. In `remember_forget_recall_certificate`, initial coherence, `ForgottenLogged`, and `ClaimsCompatible` reduce definitionally by `simp` and `rfl`, while the two-step `FiniteHistory` is built via `Relation.ReflTransGen.tail` from the `.forget` and `.recall` transitions. In `unifilar_predictive_update`, `Quotient.lift` defines $\mathrm{update}([h], a) = [\operatorname{extendHistory}(h, a)]$ when $\mu_h(\{u \mid u(0) = a\}) > 0$ and $[h]$ otherwise; well-definedness across histories with identical future measures follows from `Quotient.sound` and `ProbabilityMeasure.toMeasure_injective`, and `ae_iff_of_countable` converts positive-symbol agreement into almost-sure agreement under the next-symbol marginal. The full proof is checked by the Lean kernel.
:::

::: {.example #ex-rel-ch03-s02-six-state-tributary-and-append-only-ledger title="Hand Calculation: Transient Tributary Contraction, the Three-Cycle Periodic Core, and Append-Only Ledger Discrimination on a Six-State System"}
Consider the six-element state space $Y = \{y_1, y_2, y_3, c_0, c_1, c_2\}$ ($|Y| = 6$) equipped with the deterministic seed-manifestation update $F : Y \to Y$:

$$
F(y_1) = y_2, \quad F(y_2) = y_3, \quad F(y_3) = c_0, \qquad F(c_0) = c_1, \quad F(c_1) = c_2, \quad F(c_2) = c_0.
$$

Here $y_1 \to y_2 \to y_3 \to c_0$ models a **transient newly-perfumed habit tributary**, while $c_0 \to c_1 \to c_2 \to c_0$ models a **three-element recurrent periodic core** in the storehouse consciousness. We compute the iterated reachable images $\operatorname{range}(F^{[t]})$ and their cardinalities step by step:

| Step $t$ | Reachable Image $\operatorname{Set.range}(F^{[t]})$ | Cardinality $\operatorname{ncard}$ | Equal to Periodic Core $\operatorname{periodicPts}(F)$? | Yogācāra Seed-Perfuming and Bilateral-Orbit Diagnosis (`MODEL`) |
| :--- | :--- | :--- | :--- | :--- |
| $t = 0$ | $\{y_1, y_2, y_3, c_0, c_1, c_2\}$ | $6$ | No (contains $3$ transient states) | Full initial carrier including the predecessor-free boundary state $y_1$ |
| $t = 1$ | $\{y_2, y_3, c_0, c_1, c_2\}$ | $5$ | No ($y_1$ eliminated) | After $1$ step, $y_1$ vanishes from the reachable image |
| $t = 2$ | $\{y_3, c_0, c_1, c_2\}$ | $4$ | No ($y_2$ eliminated) | After $2$ steps, the transient tributary contracts further |
| $t \ge 3$ (including $t = 6 = |Y|$) | $\{c_0, c_1, c_2\} = \operatorname{periodicPts}(F)$ | $3$ (**Stabilized**) | **Yes** (exact 3-cycle periodic core) | All transient states have drained into the 3-cycle; each $c_i$ anchors a unique bilateral periodic trajectory |

We verify both theorem packages by hand:

1. **Antitone Contraction to the Periodic Core and Unique Bilateral Orbits (verifying [@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories])**:
   The image cardinalities follow $6 > 5 > 4 > 3 = 3 = \cdots$, which is strictly antitone until stabilizing at $\{c_0, c_1, c_2\} = \operatorname{periodicPts}(F)$ for all $t \ge 3$ (and in particular at $t = |Y| = 6$). At the periodic point $c_0$, its uniquely anchored bilateral periodic trajectory has backward half:
   $$
   \mathrm{orbit}(0) = c_0,\quad \mathrm{orbit}(1) = c_2,\quad \mathrm{orbit}(2) = c_1,\quad \mathrm{orbit}(3) = c_0, \dots
   $$
   Even though the one-step preimage $F^{-1}(\{c_0\}) = \{y_3, c_2\}$ contains two branches, choosing the transient branch $y_3 \leftarrow y_2 \leftarrow y_1$ terminates after three backward steps because $F^{-1}(\{y_1\}) = \emptyset$. Thus the **unique** infinite backward orbit anchored at $\mathrm{orbit}(0) = c_0$ is the pure periodic sequence $(c_0, c_2, c_1, c_0, c_2, c_1, \dots)$, confirming `finite_bilateral_trajectory`.
2. **Append-Only Ledger Discrimination of Same-Endpoint Histories (verifying [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate], clause (1))**:
   Compare two three-step histories that both terminate at the present state endpoint $x = c_0$: the tributary history $\mathrm{first} = (y_1 \to y_2 \to y_3 \to c_0)$ with append-only ledger $\lambda = [y_1, y_2, y_3]$, and the cyclic history $\mathrm{second} = (c_0 \to c_1 \to c_2 \to c_0)$ with append-only ledger $\lambda' = [c_0, c_1, c_2]$. Because $\operatorname{endpoint}(\mathrm{first}) = c_0 = \operatorname{endpoint}(\mathrm{second})$, **every** endpoint-only readout $\mathrm{stateReadout}(c_0)$ assigns the exact same value to both histories:
   $$
   \mathrm{stateReadout}\big(\operatorname{endpoint}(\mathrm{first})\big) = \mathrm{stateReadout}(c_0) = \mathrm{stateReadout}\big(\operatorname{endpoint}(\mathrm{second})\big).
   $$
   By contrast, the record readout $q_2$ (for example, testing whether the ledger contains the initial tributary vow $y_1$, so $q_2(\lambda) = \mathrm{true} \neq \mathrm{false} = q_2(\lambda')$) separates the two histories cleanly.
3. **Remember-Forget-Recall Audit Certificate (verifying [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate], clauses (2)–(3))**:
   On the certificate state machine, starting from $\mathrm{initialRemember} = (\mathrm{.remember},\ \langle\mathrm{true}, \mathrm{false}, \mathrm{false}, \mathrm{false}, \mathrm{none}\rangle)$, applying `.forget` yields $(\mathrm{.forgotten},\ \langle\mathrm{false}, \mathrm{false}, \mathrm{false}, \mathrm{true}, \mathrm{none}\rangle)$ (clearing active surface claims while setting `forgottenLogged = true`), and applying `.recall` yields $\mathrm{recalledAfterForgetting} = (\mathrm{.recall},\ \langle\mathrm{false}, \mathrm{false}, \mathrm{true}, \mathrm{true}, \mathrm{none}\rangle)$. The final state retains `forgottenLogged = true` while satisfying $\neg(\mathrm{misrememberOpen} \land \mathrm{recallOpen}) = \neg(\mathrm{false} \land \mathrm{true}) = \mathrm{true}$.
:::

::: {.remark #rem-rel-ch03-s02-asanga-vasubandhu-xuanzang-cheng-weishi-lun title="Philological Citations: Asanga's Mahayanasamgraha, Vasubandhu's Trimsika, and Xuanzang's Cheng Weishi Lun on the Six Seed Criteria"}
Our formalization of the periodic core, bilateral trajectories, and append-only record discrimination corresponds directly to three foundational doctrines in the Sanskrit and Chinese Yogācāra canon:

1. **The Six Characteristics of Seeds (*Bīja-ṣaḍ-arthāḥ*) and the Storehouse Ledger in the *Mahāyānasaṃgraha* and *Cheng Weishi Lun***:
   In Book II of the *Cheng Weishi Lun* (Xuanzang's synthesis of Dharmapāla and nine other commentators on Vasubandhu's *Triṃśikā*, *Taishō Tripiṭaka* Vol. 31, No. 1585, pp. 9a–9b; expanding Asaṅga's *Mahāyānasaṃgraha* I.23), seeds (*bīja*) in the *ālaya-vijñāna* are defined by six formal conditions: (i) **momentary cessation (*kṣaṇika*)**, excluding static unchanging substances; (ii) **simultaneous coexistence with fruit (*phala-sahabhū*)**; (iii) **continuous accompaniment (*santānānuvṛtti*)** until final liberation, corresponding to the persistent periodic core in [@thm-rel-ch03-s02-periodic-core-and-bilateral-trajectories]; (iv) **determinate moral quality (*svabhāva-niyama*)**; (v) **dependence on auxiliary conditions (*pratyayāpekṣā*)**; and (vi) **generation of their own homogeneous fruit (*svaphala-ākṣepa*)**. Book III further demonstrates why neither the six fluctuating surface consciousnesses (which drop out during the five mindless states, *pañcācittikā avasthāḥ*) nor the seventh *manas* can serve as the seed ledger: only the *ālaya-vijñāna* operates as an append-only repository ($\operatorname{recordImage}$ in [@thm-rel-ch03-s02-record-distinguishability-and-forgetting-certificate]) that distinguishes histories sharing an identical present surface state.
2. **Dharmapāla's Synthesis of Innate Seeds (*Prakṛtistha-bīja*) and Newly Perfumed Seeds (*Paribhāvita-bīja*)**:
   Book II of the *Cheng Weishi Lun* (*Taishō* Vol. 31, pp. 8a–9a) records the celebrated Nālandā debate between Candrapāla (who held that all seeds exist innately since beginningless time) and Jinasena (who held that all seeds originate from fresh perfuming), culminating in Dharmapāla's authoritative synthesis that **both beginningless innate seeds and newly perfumed seeds jointly condition manifestation**. In our formal model (`MODEL`), beginningless innate seeds correspond to the bilateral periodic trajectories $\operatorname{BilateralPeriodicTrajectory}(F)$ anchored on the periodic core in `finite_bilateral_trajectory`, whereas newly perfumed seeds correspond to append-only record increments (`AppendOnlyOps.append`) and symbol-driven quotient transitions in `unifilar_predictive_update`.
3. **Transformation of the Basis (*Āśraya-parāvṛtti*) and Model Scope**:
   Within our formal model (`MODEL`), the periodic core and append-only ledger characterize contaminated (*sāsrava*) cyclic continuity under a fixed transition rule $F$; by contrast, the soteriological transformation of the basis (*āśraya-parāvṛtti*) through non-conceptual wisdom (*nirvikalpa-jñāna*) corresponds to reconfiguring the transition operator and stepping beyond the closure of conventional conceptual readouts.
:::

With the time-horizon projections of the *Māṇḍūkya* four quarters and the bilateral periodic trajectories of Yogācāra seed perfuming established, Chapter 3 completes our formal inquiry into temporal consciousness and latent memory. In **[Chapter 4: Apophatic Theology and Ineffability](ch04-karma-records-and-dream-erasure.md)**, we turn from temporal trajectories to the structural limits of conceptual predication itself—examining why finite affirmative vocabularies inevitably leave a non-empty blind kernel before transcendent distinctions, and how Pseudo-Dionysian apophasis and the Buddhist tetralemma (*catuṣkoṭi*) operate as structured negation escape chains.
