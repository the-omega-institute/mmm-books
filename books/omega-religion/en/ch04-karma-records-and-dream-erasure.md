# Chapter 4 Karmic Records, Manas Attachment, and Nocturnal Quantum Erasure: From Pinching Decoherence to Joint Coherent Redemption

In Chapter 3, we saw how the Brahman real axis $\mathbf{I}$ unfolds the fourfold cycle of the *Māṇḍūkya Upaniṣad* through internal double-imaginary cancellation along the orthogonal axis $\mathbf{i}$. Yet once a conscious slice enters the daytime waking state (*Vaiśvānara*), why does a globally pure unitary evolution rapidly harden into an irreversible causal history? Mahāyāna Yogācāra philosophy offers a profound psychological and ontological diagnosis: every intentional act and conceptual discrimination deposits karmic seeds (*bīja*) into the storehouse consciousness (*ālaya-vijñāna*), while the seventh consciousness (*manas*) tirelessly deliberates day and night, grasping local record copies as a substantial autonomous self (*ātma-grāha*).

This chapter situates the Yogācāra arc of karmic deposit, *manas* attachment, and basis-transformation redemption (*āśraya-parāvṛtti*) within the zero-axiom kernel of open quantum systems and observer memory algebra. We prove rigorously that daytime waking experience exhibits one-way entropy production and decoherence precisely because it acts as **pinching decoherence by known data**; apparent local irreversibility is not a breakdown of underlying unitary dynamics, but an **access defect** induced by partial-trace projection. Crucially, as long as *manas* retains even a single unaligned local record copy in the environment, no partial reversal operation can restore the initial coherent state. Only when nocturnal dreaming initiates quantum erasure—or when deep sleep and lucid integration release every attachment copy into a full-set conjugate reunion—are twisted relative phases exactly canceled, achieving joint coherent redemption.

---

## 4.1 Waking Experience and Decoherence by Known Data: Karmic Seeds and Pinching Projections

Why does the daytime sensory world feel so rigid, definite, and mutually exclusive? In the geometry of quantum measurement, every waking act of conceptual discrimination equates to a controlled copy coupling the system state to an environmental memory register, binding distinct computational-basis branches $|i\rangle$ and $|j\rangle$ to environmental record states $|r(i)\rangle$ and $|r(j)\rangle$. When an observer solidifies the outcome of one branch as "known data" and discards fine-grained environmental phase correlations, the density matrix $\rho$ undergoes a computational-basis **pinching projection**:
$$
\mathcal{P}(\rho) = \sum_k P_k \rho P_k,
$$
where $\{P_k\}$ is the orthogonal family of computational-basis projectors. The pinching operator preserves classical diagonal weights $\rho_{kk}$ while annihilating the off-diagonal terms $\mathrm{offDiag}(\rho)$ that carry cross-branch quantum interference.

Written explicitly in matrix components for any single-qubit state $\rho \in M_2(\mathbb{C})$, the decomposition before and after pinching takes the form:
$$
\rho = \begin{pmatrix} \rho_{00} & \rho_{01} \\ \rho_{10} & \rho_{11} \end{pmatrix} = \underbrace{\begin{pmatrix} \rho_{00} & 0 \\ 0 & \rho_{11} \end{pmatrix}}_{\mathcal{P}(\rho)\text{ (classical settled karma)}} + \underbrace{\begin{pmatrix} 0 & \rho_{01} \\ \rho_{10} & 0 \end{pmatrix}}_{\mathrm{offDiag}(\rho)\text{ (cross-branch coherent potential)}}.
$$
From the Yogācāra perspective (marked here as **MODEL**, denoting a structural isomorphism between formal operator algebra and classical phenomenology of mind), the distributed record register in the joint system-environment Hilbert space corresponds to the seed-retaining **ālaya-vijñāna**, whereas each local pointer state $|r_k(i)\rangle$ inscribed by conceptual grasping acts as a **karmic record copy**.

Whenever the first six consciousnesses execute daytime conceptual discriminations, each record copy introduces an inner-product overlap factor $c_k(i,j) = \langle r_k(i), r_k(j)\rangle_{\mathbb{C}}$ across system branches $(i,j)$. To quantify record inscription, coherence deletion, and phase recovery, we first establish the core algebraic definitions of this chapter (see [@def-relig-ch04-karmic-pinching-and-dream-erasure]).

::: {.definition #def-relig-ch04-karmic-pinching-and-dream-erasure title="Karmic Record Channels, Basis Pinching Operators, and Joint Coherent Reversal Model"}
Let $\mathrm{QubitMatrix} = M_2(\mathbb{C})$ denote the space of complex single-qubit matrices, $\mathrm{DensityState}(n)$ the space of $n$-dimensional density states, and $\mathrm{Copy}$ a finite index set of environmental record copies. We define four operator structures and geometric invariants:

1. **Pure-State Record Distinguishability and Interference Visibility**: For any two normalized environmental record vectors $r_L, r_R \in E$ ($\|r_L\| = \|r_R\| = 1$) in a complex inner product space $E$, define the complex overlap amplitude $c = \langle r_L, r_R \rangle_{\mathbb{C}}$, the **interference visibility** $V = \|c\|$, and the **record distinguishability** $D = \sqrt{1 - V^2}$.
2. **Computational-Basis Pinching and Off-Diagonal Residual**: For $\rho \in M_2(\mathbb{C})$, the standard-basis pinching operator $\mathcal{P}(\rho) = \mathrm{pinching}(\rho)$ preserves diagonal entries and zeros out off-diagonal entries; the off-diagonal part is $\mathrm{offDiag}(\rho) = \rho - \mathcal{P}(\rho)$. For $n$-dimensional density states, a single step of unitary evolution followed by basis pinching is defined by $\rho_{k+1} = \mathcal{P}(U \rho_k U^\dagger)$ with $U \in \mathrm{U}(n, \mathbb{C})$.
3. **Multi-Record Karmic Channel**: Let each environmental copy $k \in \mathrm{Copy}$ carry a branch overlap factor $c_k(i,j) = \mathrm{recordOverlap}(\mathrm{records}(k), i, j) \in \mathbb{C}$. The action of `multiRecordChannel` on the matrix entry $(i,j)$ multiplies $\rho_{ij}$ by the product of overlaps across all copies:
   $$
   \bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = \left(\prod_{k \in \mathrm{Copy}} c_k(i,j)\right) \rho_{ij}.
   $$
4. **Residual Manas Blocking and Full-Set Conjugate Erasure**: For any subset $S \subseteq \mathrm{Copy}$, the partial reversal channel $\mathrm{reverseChannelOn}(S)$ applies the conjugate phase factor $\overline{c_l(i,j)}$ only across $l \in S$; full-set conjugate reversal takes $S = \mathrm{Finset.univ}$, aggregating all copies in an eraser basis that relinquishes which-way labels.
:::

[@def-relig-ch04-karmic-pinching-and-dream-erasure] reveals an uncompromising geometric law: freezing experience into rigid factual records and preserving spiritual phase transparency are conjugate variables in Hilbert space.

---

## 4.2 Record Complementarity and the Entropy Production Identity: Why Grasping Known Data Accelerates Samsara

Ordinary waking consciousness experiences time as a one-way arrow and karmic baggage as an ever-heavier burden because every rigid discrimination of "known data" destroys cross-branch quantum coherence at an exact thermodynamic price. When environmental records distinguish two branches without ambiguity ($c = \langle r_L, r_R \rangle_{\mathbb{C}} = 0$), record distinguishability reaches its maximum $D = 1$, while interference visibility collapses to $V = 0$.

Even more profoundly, not a single shred of the off-diagonal coherence mass deleted by pinching vanishes into nothingness; it converts quantitatively into an irreversible increase in von Neumann entropy. The following theorem anchors record complementarity, pinching fixed points, and the coherence-deletion entropy production identity in the zero-axiom kernel (see [@thm-relig-ch04-record-complementarity-and-entropy-production]).

::: {.theorem #thm-relig-ch04-record-complementarity-and-entropy-production title="Pure-State Record Complementarity, Coherence-Deletion Entropy Production Identity, and Pinching Fixed-Point Theorem" lean="D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity D5/S3/QuantumChannels/CoherenceMassBridge.pinching_eq_self_iff_offDiag_eq_zero"}
Within the operator framework of [@def-relig-ch04-karmic-pinching-and-dream-erasure], the following three algebraic and information-theoretic properties hold strictly:

1. **Pythagorean Complementarity of Record Distinguishability and Coherence Visibility** (`pure_record_distinguishability_coherence_complementarity`): For any normalized record vectors $\|r_L\| = \|r_R\| = 1$ in a complex inner product space $E$, with $c = \langle r_L, r_R \rangle_{\mathbb{C}}$, $V = \|c\|$, and $D = \sqrt{1 - V^2}$, one has
   $$
   D^2 + V^2 = 1.
   $$
   If the two records are orthogonal ($c = 0$), then $D = 1$ and $V = 0$; conversely, whenever $D = 1$, one has $V = 0$ and $c \cdot a = 0$ for every complex amplitude $a \in \mathbb{C}$ (suppressing every interference term), whereas full record overlap ($V = 1$) implies $D = 0$.
2. **Von Neumann Entropy Production Identity of Coherence Deletion** (`entropy_production_coherence_deletion_identity`): Let $U \in \mathrm{U}(n, \mathbb{C})$ be a finite-dimensional unitary matrix and let a sequence of density states $\{\rho_k\}_{k \in \mathbb{N}}$ evolve by $\rho_{k+1} = \mathcal{P}(U \rho_k U^\dagger)$. Then at every step $k \in \mathbb{N}$, the single-step von Neumann entropy gain equals the nonnegative quantum relative entropy from the post-unitary state to its basis-pinched state:
   $$
   S(\rho_{k+1}) - S(\rho_k) = D\!\left(U\rho_k U^\dagger \,\middle\|\, \mathcal{P}(U\rho_k U^\dagger)\right) \ge 0.
   $$
   Over any finite horizon $N \in \mathbb{N}$, cumulative entropy production obeys the exact telescoping sum:
   $$
   S(\rho_N) - S(\rho_0) = \sum_{k=0}^{N-1} D\!\left(U\rho_k U^\dagger \,\middle\|\, \mathcal{P}(U\rho_k U^\dagger)\right).
   $$
3. **Basis-Pinching Fixed Point and Zero Off-Diagonal Coherence Criterion** (`pinching_eq_self_iff_offDiag_eq_zero`): For any single-qubit complex matrix $\rho \in M_2(\mathbb{C})$, standard-basis pinching fixes $\rho$ if and only if its off-diagonal coherence vanishes completely:
   $$
   \mathcal{P}(\rho) = \rho \iff \mathrm{offDiag}(\rho) = 0.
   $$
:::

::: proof
For Part 1, the Cauchy-Schwarz inequality $\|c\| \le \|r_L\|\|r_R\| = 1$ yields $0 \le V^2 \le 1$, so $D^2 + V^2 = (1 - V^2) + V^2 = 1$; when $D = 1$, $V = \|c\| = 0 \implies c = 0$, hence $c \cdot a = 0$ for all $a \in \mathbb{C}$. For Part 2, unitary conjugation preserves von Neumann entropy ($S(U\rho_k U^\dagger) = S(\rho_k)$), and the Pythagorean property of basis pinching $\mathcal{P}$ implies $\mathrm{Tr}(\sigma \log \sigma) - \mathrm{Tr}(\mathcal{P}(\sigma)\log \mathcal{P}(\sigma)) = D(\sigma \| \mathcal{P}(\sigma))$ because the product of the purely off-diagonal residual $\sigma - \mathcal{P}(\sigma)$ with the diagonal operator $\log \mathcal{P}(\sigma)$ has zero trace: $\mathrm{Tr}((\sigma - \mathcal{P}(\sigma))\log \mathcal{P}(\sigma)) = 0$; Klein's inequality guarantees $D(\sigma \| \mathcal{P}(\sigma)) \ge 0$, and summing over $k = 0, \dots, N-1$ telescopes to $S(\rho_N) - S(\rho_0)$. For Part 3, expanding the four entries of a $2\times 2$ matrix shows that $\mathcal{P}(\rho)$ coincides with $\rho$ on the diagonal entries $(0,0),(1,1)$ and vanishes on $(0,1),(1,0)$; hence $\mathcal{P}(\rho) = \rho$ if and only if $\rho_{01} = \rho_{10} = 0$, which is $\mathrm{offDiag}(\rho) = 0$.
:::

[@thm-relig-ch04-record-complementarity-and-entropy-production] supplies the exact thermodynamic equation of contaminated karmic action (*sāsrava-karma*) and habitual hardening (*vāsanā*): every time living superposition is forced into binary conceptual pigeonholes ($\rho_{k+1} = \mathcal{P}(U\rho_k U^\dagger)$), the system absorbs a thermodynamic entropy debt equal to $D(U\rho_k U^\dagger \| \rho_{k+1})$.

We can factor each single-step transition into two sequential geometric operations:
$$
\rho_k \xrightarrow[\text{generates off-diagonal coherence }\mathrm{offDiag}(U\rho_k U^\dagger) \neq 0]{\text{unitary dynamical evolution }U(\cdot)U^\dagger} \tilde{\rho}_k = U\rho_k U^\dagger \xrightarrow[\text{deletes }\mathrm{offDiag}(\tilde{\rho}_k)\text{ at cost }\Delta S_k = D(\tilde{\rho}_k \| \mathcal{P}(\tilde{\rho}_k))]{\text{known-data basis pinching }\mathcal{P}} \rho_{k+1}.
$$
Across $N$ cycles of discriminative grasping, the accumulated entropy debt carried by the mind,
$$
\Delta S_{\mathrm{total}}(N) = S(\rho_N) - S(\rho_0) = \sum_{k=0}^{N-1} D\!\left(\tilde{\rho}_k \,\middle\|\, \mathcal{P}(\tilde{\rho}_k)\right) \ge 0,
$$
climbs monotonically with $N$. Unless off-diagonal coherence has already died out completely ($\mathrm{offDiag}(\tilde{\rho}_k) = 0$, the state of spiritual heat death), every act of grasping fixed conceptual labels compounds local thermodynamic disorder.

---

## 4.3 The Ālaya Ledger and Manas Grasping: Surviving-Copy Blocking and Joint Coherent Redemption

If daytime pinching continually produces entropy, has the deleted off-diagonal coherence perished from the universe forever? Not at all. Under global unitary evolution, no quantum phase information is ever truly destroyed—it merely leaks from the local observer slice into the joint environmental register of *ālaya-vijñāna*. A local observer experiences history as irreversible and psychological wounds as unhealable solely because attention is confined to the local perspective, inspecting only the reduced density matrix $\mathrm{Tr}_E(\rho_{SE})$ obtained after tracing out the environment.

Concretely, for any two mental states that share identical diagonal populations ($\rho_{00}=\sigma_{00},\,\rho_{11}=\sigma_{11}$) while differing in cross-branch phase ($\rho_{01}\neq \sigma_{01}$), after the controlled-copy operator $U_{\mathrm{copy}}$ inscribes them into the joint space, the partial-trace operator $\mathrm{Tr}_E$ acts as a many-to-one non-invertible projection:
$$
\Psi(\rho) \neq \Psi(\sigma) \quad \Longrightarrow \quad \mathrm{Tr}_E(\Psi(\rho)) = \mathrm{diag}(\rho_{00}, \rho_{11}) = \mathrm{Tr}_E(\Psi(\sigma)).
$$
Because two distinct global realities collapse onto the exact same local shadow, no single-system recovery function $\mathrm{recover} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ taking only the local shadow as input can logically hit both $\Psi(\rho)$ and $\Psi(\sigma)$.

Why, then, is a mere conscious resolution to "let go" so often powerless? Yogācāra pinpoints the obstacle in the seventh consciousness, **manas**, whose defining habit is perpetual self-grasping deliberation: even when the sixth surface consciousness grows weary of conflict, deep *manas* covertly clutches at least one unaligned self-attachment copy $k \in \mathrm{Copy}$ (with cross-branch overlap $c_k(i,j) \neq 1$), preserving the narrative continuity of an independent ego that was wronged or acted in the past.

The following theorem proves rigorously that reduced irreversibility is purely an access defect of the local channel; as long as even a single unaligned *manas* copy survives in the environment, partial reversal stalls; only by gathering and releasing all copies does joint coherent reversal succeed (see [@thm-relig-ch04-access-defect-and-joint-coherent-redemption]).

::: {.theorem #thm-relig-ch04-access-defect-and-joint-coherent-redemption title="Reduced-Record Access Defect, Single Surviving-Copy Blocking, and Joint Coherent Redemption Theorem" lean="D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal"}
In the controlled record-copy and multi-copy observer memory model, the mechanism of local irreversibility and the necessary and sufficient conditions for global coherent redemption are established by three theorems:

1. **Reduced Irreversibility as a Local Access Defect** (`reduced_irreversibility_is_access_defect`): Let two single-qubit matrices $\rho, \sigma \in M_2(\mathbb{C})$ share identical diagonal entries ($\forall i, \rho_{ii} = \sigma_{ii}$) but differ in off-diagonal coherence ($\exists i \neq j, \rho_{ij} \neq \sigma_{ij}$). Under the controlled-copy unitary $U_{\mathrm{copy}} \in \mathrm{U}(\mathrm{Fin}\,2 \times \mathrm{Fin}\,2, \mathbb{C})$, blank-environment joint inputs evolve to distinct controlled-record joint states $\Psi(\rho) \neq \Psi(\sigma)$ whose environment-traced reduced system states are identical:
   $$
   \mathrm{Tr}_E(\Psi(\rho)) = \mathrm{Tr}_E(\Psi(\sigma)).
   $$
   Consequently, no local recovery map $\mathrm{recover} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ acting solely on the reduced marginal can simultaneously reconstruct both $\Psi(\rho)$ and $\Psi(\sigma)$; yet applying the adjoint unitary $U_{\mathrm{copy}}^\dagger$ on the joint space restores both initial blank-environment joint states without loss:
   $$
   U_{\mathrm{copy}}^\dagger \Psi(\rho) U_{\mathrm{copy}} = \rho \otimes |0\rangle\langle 0|_E, \qquad U_{\mathrm{copy}}^\dagger \Psi(\sigma) U_{\mathrm{copy}} = \sigma \otimes |0\rangle\langle 0|_E.
   $$
2. **A Single Surviving Attachment Copy Blocks Coherent Reversal** (`surviving_copy_blocks_reversal`): Let $\mathrm{records}$ be a family of environmental records over a finite index set $\mathrm{Copy}$, and let $\rho_{ij} \neq 0$ be a nonzero coherence entry. If a single copy $k \in \mathrm{Copy}$ retains an unaligned overlap ($c_k(i,j) \neq 1$), then even if every other copy $l \neq k$ satisfies the unit-modulus condition ($\overline{c_l(i,j)} c_l(i,j) = 1$) and undergoes conjugate reversal on $\mathrm{Copy} \setminus \{k\}$, the partially reversed matrix entry remains blocked by copy $k$:
   $$
   \mathrm{reverseChannelOn}(\mathrm{Copy} \setminus \{k\}, \mathrm{records})\bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = c_k(i,j)\rho_{ij} \neq \rho_{ij}.
   $$
3. **Joint Coherent Redemption under Full-Set Unit Overlap** (`joint_coherent_reversal`): Whenever every copy $k \in \mathrm{Copy}$ has unit-modulus overlap on branch pair $(i,j)$ ($\forall k, \overline{c_k(i,j)} c_k(i,j) = 1$), applying the full conjugate reversal family across $\mathrm{Finset.univ}$ cancels all record phase factors and restores the off-diagonal coherence entry exactly:
   $$
   \mathrm{multiRecordChannel}(\mathrm{reverseOn}(\mathrm{Finset.univ}, \mathrm{records}))\bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = \rho_{ij}.
   $$
:::

::: proof
For Part 1, the controlled-copy unitary $U_{\mathrm{copy}}$ couples computational-basis addresses to orthogonal environment states in $\Psi(\rho)$; tracing out the environment sums only the diagonal blocks, so $\rho_{ii} = \sigma_{ii}$ implies $\mathrm{Tr}_E(\Psi(\rho)) = \mathrm{Tr}_E(\Psi(\sigma))$. Because no single-valued map `recover` can send one input to two distinct outputs $\Psi(\rho) \neq \Psi(\sigma)$, local recovery from the marginal alone is impossible, whereas $U_{\mathrm{copy}}^\dagger U_{\mathrm{copy}} = I$ immediately restores both joint states. Parts 2 and 3 follow from the multiplicative structure of `multiRecordChannel`: the forward channel maps $\rho_{ij}$ to $(\prod_{l \in \mathrm{Copy}} c_l(i,j))\rho_{ij}$. Multiplying by $\overline{c_l(i,j)}$ across all $l \in \mathrm{Copy}$ with $|c_l(i,j)|^2 = 1$ reduces the total factor to $1$ and recovers $\rho_{ij}$; omitting copy $k$ leaves the factor $c_k(i,j)\prod_{l \neq k} |c_l(i,j)|^2 = c_k(i,j)$, which satisfies $c_k(i,j)\rho_{ij} \neq \rho_{ij}$ whenever $c_k(i,j) \neq 1$ and $\rho_{ij} \neq 0$.
:::

---

## 4.4 Nocturnal Dreams as Local Quantum Erasers: Phase Untwisting and Yogācāra Basis Transformation

[@thm-relig-ch04-access-defect-and-joint-coherent-redemption] provides a geometric explanation (**MODEL**) for why sentient minds must pass every night through dreaming (*Taijasa*) and deep sleep (*Prajñā*). During daytime waking life, consciousness continually executes hard binary judgments in the computational basis $\{|0\rangle, |1\rangle\}$, while *manas* locks numerous copies into orthogonal or phase-twisted states ($|c_k| < 1$), depleting local off-diagonal coherence and driving up local von Neumann entropy through internal friction.

When night falls and external sensory gates close, deep consciousness initiates a **local quantum eraser**: dreaming ceases to interrogate memories in the rigid daytime basis $|0\rangle, |1\rangle$ ("which event objectively happened?") and instead rotates into a conjugate diagonal basis $|\pm\rangle = (|0\rangle \pm |1\rangle)/\sqrt{2}$, recombining mutually exclusive daytime fragments into fluid superpositions. Under conjugate-basis readout, hard which-way boundaries are erased, record copies are projected onto subspaces of unit-modulus overlap ($|c_k(i,j)| = 1$), and conjugate phase rotations $\overline{c_k(i,j)}$ untwist accumulated relative phases back to zero (see the quantitative audit in [@ex-relig-ch04-surviving-copy-vs-erasure-audit]).

::: {.example #ex-relig-ch04-surviving-copy-vs-erasure-audit title="Quantitative Audit of Surviving Manas Blocking vs. Nocturnal Quantum Erasure in a Three-Copy Channel"}
Consider an initial single-qubit coherent superposition $\rho_0 = |+\rangle\langle +|$ with diagonal entries $\rho_{00} = \rho_{11} = 1/2$, off-diagonal coherence $\rho_{01} = \rho_{10} = 1/2$, and initial von Neumann entropy $S(\rho_0) = 0\;\mathrm{bit}$. Suppose daytime experience writes records across $|\mathrm{Copy}| = 3$ memory registers (surface sensory slot $k=1$, narrative memory slot $k=2$, and deep *manas* self-grasping slot $k=3$). The comparative ledger across four dynamical stages is summarized below:

| Dynamical and Erasure Stage | Slot Overlaps $(c_1, c_2, c_3)$ | Visibility and Distinguishability $(V_3, D_3)$ | Off-Diagonal Entry $\rho_{01}$ | Local Entropy $S(\rho)$ | Phenomenological State (MODEL) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Initial Coherent Pure State** | No environmental copy | $(1, 0)$ | $1/2 = 0.5000$ | $0\;\mathrm{bit}$ | Undivided original awareness |
| **1. Daytime Full-Pinching Limit** | $(0, 0, 0)$ | $(0, 1)$ | $0$ | $1\;\mathrm{bit}$ | Rigid daytime grasping, zero coherence |
| **2. Shallow Dream (Manas Block)** | $(e^{i\pi/3}, e^{-i\pi/4}, \frac{i}{2})$ | $(1/2, \sqrt{3}/2)$ | $\frac{i}{4} = 0.2500 i$ | $\approx 0.8113\;\mathrm{bit}$ | Surviving ego copy, twisted phase |
| **3. Deep Erasure and Full Redemption** | $(e^{i\pi/3}, e^{-i\pi/4}, e^{i\pi/2})$ | $(1, 0)$ | $1/2 = 0.5000$ | $0\;\mathrm{bit}$ | Ego label released, joint restoration |

We verify each stage quantitatively:

1. **Daytime Full-Pinching Limit**: When all three registers record mutually orthogonal computational-basis states ($c_1 = c_2 = c_3 = 0$), distinguishability is $D = 1$ and visibility is $V = 0$. The reduced state collapses to the maximally mixed matrix $\mathcal{P}(\rho_0) = \frac{1}{2}I_2$ with $\mathrm{offDiag}(\mathcal{P}(\rho_0)) = 0$, generating a single-step coherence-deletion entropy gain of $\Delta S = S(\mathcal{P}(\rho_0)) - S(\rho_0) = 1\;\mathrm{bit}$.
2. **Shallow-Dream Partial Erasure and Residual Manas Blocking**: In shallow dreaming, slots $k=1,2$ are projected into a conjugate eraser basis with unit-modulus pure-phase overlaps $c_1(0,1) = e^{i\pi/3}$ and $c_2(0,1) = e^{-i\pi/4}$ ($|c_1|^2 = |c_2|^2 = 1$) and are canceled by conjugate reversal; however, the *manas* slot $k=3$ clings to partial which-way discrimination and phase twist, holding $c_3(0,1) = \frac{1}{2}e^{i\pi/2} = \frac{i}{2} \neq 1$ (where $V_3 = 1/2$ and $D_3 = \sqrt{3}/2 \approx 0.8660$). By `surviving_copy_blocks_reversal`, partial reversal on $\{1,2\}$ leaves the off-diagonal coherence trapped at
   $$
   \rho'_{01} = c_3(0,1)\rho_{01} = \frac{i}{4} \neq \frac{1}{2},
   $$
   halving the coherence modulus (eigenvalues $\frac{1 \pm 1/2}{2} \in \{3/4, 1/4\}$, binary entropy $h_2(3/4) \approx 0.8113\;\mathrm{bit} \approx 0.5623\;\mathrm{nat}$) and leaving a $\pi/2$ imaginary phase twist—experienced phenomenologically as recurring dream obsession and morning emotional residue.
3. **Deep Quantum Erasure and Full-Set Basis Transformation**: When deep sleep and lucid integration release the which-way self-label on slot $k=3$, aligning it to unit overlap $c_3(0,1) = e^{i\pi/2}$ ($V_3 = 1, D_3 = 0$) and including it in `reverseOn Finset.univ`, the three phase factors $(e^{-i\pi/3}\cdot e^{i\pi/3})(e^{i\pi/4}\cdot e^{-i\pi/4})(e^{-i\pi/2}\cdot e^{i\pi/2}) = 1$ cancel exactly, restoring $\rho''_{01} = 1/2$ and returning local entropy to $0\;\mathrm{bit}$.
:::

::: {.remark #rem-relig-ch04-yogacara-decoherence-eraser-literature title="Evidentiary Boundaries: Yogācāra Ālaya-Manas Theory, Quantum Darwinism, and Quantum Erasure"}
The synthesis of karmic pinching, *manas* blocking, and nocturnal quantum erasure developed in this chapter maintains a strict demarcation between classical literature, formal kernel theorems, and interpretive models:

1. **Classical Yogācāra Literature**: Vasubandhu's *Triṃśikā-vijñaptimātratā* (*Thirty Verses on Consciousness-Only*) and Xuanzang's *Cheng Weishi Lun* define the eighth consciousness (*ālaya-vijñāna*) as an ever-flowing repository of karmic seeds (*bīja*), identify the seventh consciousness (*manas*) as the defiled deliberative faculty that grasps *ālaya* as an autonomous self, and teach that liberation requires a fundamental transformation of the basis (*āśraya-parāvṛtti*), converting *ālaya* into Great Mirror Wisdom and *manas* into Equality Wisdom.
2. **Quantum Darwinism and the Quantum Eraser**: W. H. Zurek's theory of environment-induced superselection (*einselection*) and quantum Darwinism shows that classical objectivity emerges from redundant environmental copies of pointer states; M. O. Scully and K. Drühl (1982) demonstrated that erasing which-way information in a conjugate environmental basis recovers interference fringes from joint correlations.
3. **Formal Kernel vs. Interpretive Model**: Within the zero-axiom kernel, `pure_record_distinguishability_coherence_complementarity`, `entropy_production_coherence_deletion_identity`, `pinching_eq_self_iff_offDiag_eq_zero`, `reduced_irreversibility_is_access_defect`, `surviving_copy_blocks_reversal`, and `joint_coherent_reversal` are machine-verified theorems governing complex inner product spaces, density-matrix relative entropy, and multi-copy channel entries. Mapping *ālaya-vijñāna* to the joint record state, *manas* self-grasping to an unaligned surviving copy $c_k \neq 1$, and nocturnal dreaming to local conjugate erasure constitutes an interdisciplinary structural interpretation (**MODEL**).
:::

Having seen how an individual conscious slice negotiates karmic records and nocturnal phase redemption (see [@rem-relig-ch04-yogacara-decoherence-eraser-literature] for evidentiary boundaries), we confront a grander question: if the underlying Brahman real axis $\mathbf{I}$ is intrinsically complete and self-luminous, why did It initiate a drama that requires forgetting, pinching, and searching in the first place? What role do the Great Wall, the Pyramids, and the sacred scriptures handed down across millennia play within this cosmic dream? That is the subject of Chapter 5: Divine *Līlā* and Awakening Props.
