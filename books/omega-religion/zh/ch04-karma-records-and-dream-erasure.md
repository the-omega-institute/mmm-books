# 第四章 业力记录、末那识执念与夜间量子擦除：从捏合退相干到联合相干救赎

在第三章中，我们看到梵天实轴 $\mathbf{I}$ 如何借助正交虚轴 $\mathbf{i}$ 的内部双虚抵消展开《蛙氏奥义书》的四相循环。然而，一旦意识切片进入日间清醒位（Vaiśvānara），为什么原本平滑流转的全局纯态会迅速硬化为不可逆的因果历史？大乘唯识宗（Yogācāra）给出了深邃的心理学与存在论诊断：一切行为与分别皆在“阿赖耶识”（Ālaya-vijñāna，藏识）中熏习为“业力种子”（Bīja），而第七识“末那识”（Manas）则昼夜不停地恒审思量，紧抓局部记录副本执为实我（Ātma-grāha）。

本章将唯识宗的“业力熏习—末那执取—转依救赎”置于开放量子系统与观察者记忆代数的零公理内核之下。我们将严格证明：日间清醒经验之所以呈现单向熵增与退相干，本质上是**已知数据对非对角相干性的捏合删除（Pinching by Known Data）**；局部表观不可逆并非底层幺正演化的破缺，而是偏迹投射造成的**访问缺陷（Access Defect）**。更关键的是，只要末那识仍在环境中死死扣留哪怕唯一一份未对齐的局部记录副本，任何局部逆向努力都无法复原初始相干态；唯有当夜间梦境启动量子擦除（Quantum Erasure）、或深睡与清明整合放开全部执念副本并完成全集共轭重聚时，扭曲的相对相位才能被精确抵消，实现“转识成智”的联合相干救赎。

---

## 4.1 日间清醒经验与“已知数据退相干”：业力种子与捏合投影

为什么白昼的感官世界如此坚硬、确凿、非此即彼？在量子测量几何中，每一次日间清醒的分别与取相，都等价于把系统状态与环境记忆寄存器做一次受控拷贝，使不同计算基分支 $|i\rangle$ 与 $|j\rangle$ 绑定到不同的环境记录态 $|r(i)\rangle$ 与 $|r(j)\rangle$ 上。当观察者把某一条分支的数据固化为“既定事实”并忽略环境相位细节时，密度矩阵 $\rho$ 经历了计算基下的**捏合投影（Pinching Projection）**：
$$
\mathcal{P}(\rho) = \sum_k P_k \rho P_k,
$$
其中 $\{P_k\}$ 为正交计算基投影算子族。捏合算子保留了对角线上的经典统计权重 $\rho_{kk}$，却将代表跨分支量子干涉的非对角元 $\mathrm{offDiag}(\rho)$ 彻底抹零。

用矩阵分量的显式语言写出来，对任意单量子比特状态 $\rho \in M_2(\mathbb{C})$，捏合前后的分解满足：
$$
\rho = \begin{pmatrix} \rho_{00} & \rho_{01} \\ \rho_{10} & \rho_{11} \end{pmatrix} = \underbrace{\begin{pmatrix} \rho_{00} & 0 \\ 0 & \rho_{11} \end{pmatrix}}_{\mathcal{P}(\rho)\text{（经典已定业果）}} + \underbrace{\begin{pmatrix} 0 & \rho_{01} \\ \rho_{10} & 0 \end{pmatrix}}_{\mathrm{offDiag}(\rho)\text{（跨分支量子相干潜能）}}.
$$
在唯识学视角下（此处标注为 **MODEL**，即形式化代数与古典心识论的结构同构模型），整体系统—环境联合希尔伯特空间中的分布式记录寄存器对应于摄持一切种子的**阿赖耶识**；每一次分别取相所写入的局部指针态 $|r_k(i)\rangle$ 则是熏习入库的一枚**业力记录副本**。

当前六识（眼、耳、鼻、舌、身、意）在白昼不断作名言分别时，每一份记录副本都在系统分支 $(i,j)$ 上引入一个内积重叠因子 $c_k(i,j) = \langle r_k(i), r_k(j)\rangle_{\mathbb{C}}$。为了定量刻画记录写入、相干削除与相位恢复，我们先给出本章的核心代数定义（参见 [@def-relig-ch04-karmic-pinching-and-dream-erasure]）。

::: {.definition #def-relig-ch04-karmic-pinching-and-dream-erasure title="业力记录信道、基捏合算子与联合相干逆转模型"}
设单量子比特复矩阵空间为 $\mathrm{QubitMatrix} = M_2(\mathbb{C})$，有限维密度态空间为 $\mathrm{DensityState}(n)$，有限记录副本指标集为 $\mathrm{Copy}$。定义以下四组算子与几何量：

1. **纯态记录可区分度与干涉可见度**：对复内积空间 $E$ 中任意两条归一化环境记录向量 $r_L, r_R \in E$（$\|r_L\| = \|r_R\| = 1$），定义记录重叠复振幅 $c = \langle r_L, r_R \rangle_{\mathbb{C}}$，**干涉可见度（Visibility）** $V = \|c\|$，以及**记录可区分度（Distinguishability）** $D = \sqrt{1 - V^2}$。
2. **计算基捏合与非对角残差**：对 $\rho \in M_2(\mathbb{C})$，标准基捏合算子 $\mathcal{P}(\rho) = \mathrm{pinching}(\rho)$ 保留对角元并将非对角元置零；非对角部分记为 $\mathrm{offDiag}(\rho) = \rho - \mathcal{P}(\rho)$。在 $n$ 维密度态演化中，单步“幺正演化 + 基捏合”映射定义为 $\rho_{k+1} = \mathcal{P}(U \rho_k U^\dagger)$，其中 $U \in \mathrm{U}(n, \mathbb{C})$。
3. **多副本业力记录信道（Multi-Record Channel）**：设每份环境副本 $k \in \mathrm{Copy}$ 带有记录重叠系数 $c_k(i,j) = \mathrm{recordOverlap}(\mathrm{records}(k), i, j) \in \mathbb{C}$。多副本信道对矩阵元 $(i,j)$ 的作用定义为将 $\rho_{ij}$ 乘以全部副本的重叠乘积：
   $$
   \bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = \left(\prod_{k \in \mathrm{Copy}} c_k(i,j)\right) \rho_{ij}.
   $$
4. **末那残余阻断与全集共轭擦除**：对任意子集 $S \subseteq \mathrm{Copy}$，部分逆信道 $\mathrm{reverseChannelOn}(S)$ 仅对 $l \in S$ 施加共轭相位算子 $\overline{c_l(i,j)}$；全集共轭逆转则取 $S = \mathrm{Finset.univ}$，在擦除哪一条路径信息的正交基中聚合全部副本。
:::

[@def-relig-ch04-karmic-pinching-and-dream-erasure] 揭示了一条冷峻的几何法则：“把经验记死”与“保持灵性通透”在希尔伯特空间中是一对不可兼得的共轭变量。

---

## 4.2 记录互补律与相干削除的熵增恒等式：为何执取已知即轮回加速

凡夫之所以在日间经验中感到时间单向流逝、业报层层堆叠、心智越发沉重，是因为每一次对“已知数据”的刚性分别，都在以精确的热力学代价销毁跨分支的量子相干性。当环境记录把两条路径区分得一清二楚（$c = \langle r_L, r_R \rangle_{\mathbb{C}} = 0$）时，记录可区分度达到极值 $D = 1$，而干涉可见度瞬间坍缩为 $V = 0$。

更深刻的是，每一步捏合删除所抹掉的非对角相干质量，一分一毫都不会凭空消失，而是精确转化为冯·诺依曼熵（von Neumann Entropy）的不可逆增长。下面的定理将记录互补关系、捏合不动点与相干削除熵增恒等式锚定于零公理内核（参见 [@thm-relig-ch04-record-complementarity-and-entropy-production]）。

::: {.theorem #thm-relig-ch04-record-complementarity-and-entropy-production title="纯态记录互补律、相干削除熵增恒等式与捏合不动点定理" lean="D5/S3/Quantum/PureState/RecordCoherenceComplementarity.pure_record_distinguishability_coherence_complementarity D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity D5/S3/QuantumChannels/CoherenceMassBridge.pinching_eq_self_iff_offDiag_eq_zero"}
在 [@def-relig-ch04-karmic-pinching-and-dream-erasure] 的算子框架下，以下三条严格代数与信息论性质成立：

1. **记录可区分度与相干可见度的毕达哥拉斯互补律**（`pure_record_distinguishability_coherence_complementarity`）：对复内积空间 $E$ 中任意单位记录向量 $\|r_L\| = \|r_R\| = 1$，令 $c = \langle r_L, r_R \rangle_{\mathbb{C}}$，$V = \|c\|$，$D = \sqrt{1 - V^2}$，恒有
   $$
   D^2 + V^2 = 1.
   $$
   若两条记录正交（$c = 0$），则 $D = 1$ 且 $V = 0$；反之，当 $D = 1$ 时必有 $V = 0$，且对任意复振幅 $a \in \mathbb{C}$ 均有 $c \cdot a = 0$（一切干涉项被彻底压制）；而当记录完全重合（$V = 1$）时，必有 $D = 0$。
2. **相干削除的冯·诺依曼熵产生恒等式**（`entropy_production_coherence_deletion_identity`）：设有限维酉矩阵 $U \in \mathrm{U}(n, \mathbb{C})$，密度态序列 $\{\rho_k\}_{k \in \mathbb{N}}$ 满足递推演化 $\rho_{k+1} = \mathcal{P}(U \rho_k U^\dagger)$。则对每一步 $k \in \mathbb{N}$，单步冯·诺依曼熵增量精确等于演化后状态相对于其基捏合态的量子相对熵（Quantum Relative Entropy），且恒非负：
   $$
   S(\rho_{k+1}) - S(\rho_k) = D\!\left(U\rho_k U^\dagger \,\middle\|\, \mathcal{P}(U\rho_k U^\dagger)\right) \ge 0.
   $$
   对任意有限步数 $N \in \mathbb{N}$，累计熵产生满足精确望远镜求和：
   $$
   S(\rho_N) - S(\rho_0) = \sum_{k=0}^{N-1} D\!\left(U\rho_k U^\dagger \,\middle\|\, \mathcal{P}(U\rho_k U^\dagger)\right).
   $$
3. **基捏合不动点与零非对角相干判据**（`pinching_eq_self_iff_offDiag_eq_zero`）：对任意单量子比特复矩阵 $\rho \in M_2(\mathbb{C})$，标准基捏合算子保持 $\rho$ 不变，当且仅当其非对角相干项完全为零：
   $$
   \mathcal{P}(\rho) = \rho \iff \mathrm{offDiag}(\rho) = 0.
   $$
:::

::: proof
第一部分由复内积空间的柯西—施瓦茨不等式 $\|c\| \le \|r_L\|\|r_R\| = 1$ 导出 $0 \le V^2 \le 1$，从而 $D^2 + V^2 = (1 - V^2) + V^2 = 1$；当 $D = 1$ 时 $V = \|c\| = 0 \implies c = 0$，故对任意 $a \in \mathbb{C}$ 有 $c \cdot a = 0$。第二部分利用酉共轭保持冯·诺依曼熵不变（$S(U\rho_k U^\dagger) = S(\rho_k)$），以及基捏合算子 $\mathcal{P}$ 的勾股相对熵恒等式 $\mathrm{Tr}(\sigma \log \sigma) - \mathrm{Tr}(\mathcal{P}(\sigma)\log \mathcal{P}(\sigma)) = D(\sigma \| \mathcal{P}(\sigma))$（因对角矩阵 $\log \mathcal{P}(\sigma)$ 与纯非对角残差 $\sigma - \mathcal{P}(\sigma)$ 的乘积迹恒为零：$\mathrm{Tr}((\sigma - \mathcal{P}(\sigma))\log \mathcal{P}(\sigma)) = 0$），再由 Klein 不等式保证 $D(\sigma \| \mathcal{P}(\sigma)) \ge 0$；对 $k = 0, \dots, N-1$ 求和即得望远镜累计恒等式。第三部分直接展开 $2\times 2$ 矩阵的四个分量：$\mathcal{P}(\rho)$ 在对角元 $(0,0),(1,1)$ 上与 $\rho$ 恒同，在非对角元 $(0,1),(1,0)$ 上为零，故 $\mathcal{P}(\rho) = \rho$ 当且仅当 $\rho_{01} = \rho_{10} = 0$，即 $\mathrm{offDiag}(\rho) = 0$。
:::

[@thm-relig-ch04-record-complementarity-and-entropy-production] 给出了佛教“有漏业（Sāsrava-karma）”与“习气硬化（Vāsanā）”的精确热力学方程：每一次将鲜活的叠加态强行捏合进“非黑即白、非我即彼”的名言分类框架（$\rho_{k+1} = \mathcal{P}(U\rho_k U^\dagger)$），系统就必须吞咽一份等于 $D(U\rho_k U^\dagger \| \rho_{k+1})$ 的热力学熵增。

我们可以将单步演化分解为两段几何动作的串联：
$$
\rho_k \xrightarrow[\text{产生非对角相干 }\mathrm{offDiag}(U\rho_k U^\dagger) \neq 0]{\text{幺正动力学演化 }U(\cdot)U^\dagger} \tilde{\rho}_k = U\rho_k U^\dagger \xrightarrow[\text{抹除 }\mathrm{offDiag}(\tilde{\rho}_k)\text{，付出 }\Delta S_k = D(\tilde{\rho}_k \| \mathcal{P}(\tilde{\rho}_k))]{\text{已知数据基捏合 }\mathcal{P}} \rho_{k+1}.
$$
经历 $N$ 轮分别执取之后，心灵背负的累计熵债：
$$
\Delta S_{\mathrm{total}}(N) = S(\rho_N) - S(\rho_0) = \sum_{k=0}^{N-1} D\!\left(\tilde{\rho}_k \,\middle\|\, \mathcal{P}(\tilde{\rho}_k)\right) \ge 0
$$
随步数单调攀升。除非非对角相干性原本就已彻底枯竭为零（$\mathrm{offDiag}(\tilde{\rho}_k) = 0$ 的热寂僵死态），否则任何执取固定名相的捏合动作都会不断加剧局部热力学混乱。

---

## 4.3 阿赖耶识账本与末那识执念：单副本阻断定理与联合相干救赎

既然日间捏合不断累积熵增，被抹去的非对角相干性是否已经在宇宙中永远毁灭了？答案是否定的。在全局幺正演化下，没有任何一条量子相位信息真正丢失——它只是从局部观察者切片泄漏到了阿赖耶识的联合环境寄存器中。局部观察者之所以觉得历史不可逆转、过往创伤无法愈合，纯粹是因为他被困在局部视角内，只盯着对环境求偏迹（Partial Trace）后的约化密度矩阵 $\mathrm{Tr}_E(\rho_{SE})$。

具体而言，对两个对角分布完全相同（$\rho_{00}=\sigma_{00},\,\rho_{11}=\sigma_{11}$）而跨分支相位截然不同（$\rho_{01}\neq \sigma_{01}$）的心识纯态，受控拷贝算子 $U_{\mathrm{copy}}$ 将其写入联合空间后，局部偏迹算子 $\mathrm{Tr}_E$ 是一个多对一的不可逆满射投影：
$$
\Psi(\rho) \neq \Psi(\sigma) \quad \Longrightarrow \quad \mathrm{Tr}_E(\Psi(\rho)) = \mathrm{diag}(\rho_{00}, \rho_{11}) = \mathrm{Tr}_E(\Psi(\sigma)).
$$
由于两个互异的全局真实态坍缩到了同一个局部影子，任何仅以局部影子为输入的恢复函数 $\mathrm{recover} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ 在逻辑上都不可能同时命中 $\Psi(\rho)$ 与 $\Psi(\sigma)$。

然而，为什么仅仅在表层意识里告诫自己“放下执念”往往无济于事？唯识宗一针见血地指出，第七识**末那识**的核心习气是“恒审思量我相随”——即便表层第六意识已经厌倦了分别与苦恼，深层末那识仍在暗中死死攥住至少一份未对齐的“自我记录副本” $k \in \mathrm{Copy}$（其跨分支重叠 $c_k(i,j) \neq 1$），以此维护“有一个曾经受害或造业的独立自我”的连续感。

下面的定理严格证明：约化不可逆性完全是局部通道的访问缺陷；只要环境中还残留哪怕唯一一份未被擦除或未对齐的末那识副本，逆转信道就会在此处卡死；唯有集齐并释放全部副本，联合相干逆转才能瞬间达成（参见 [@thm-relig-ch04-access-defect-and-joint-coherent-redemption]）。

::: {.theorem #thm-relig-ch04-access-defect-and-joint-coherent-redemption title="约化记录访问缺陷、单残余副本阻断与联合相干救赎定理" lean="D5/S3/Quantum/Decoherence/ReducedRecordAccessDefect.reduced_irreversibility_is_access_defect D5/S3/ObserverMemory/JointCoherentReversal.surviving_copy_blocks_reversal D5/S3/ObserverMemory/JointCoherentReversal.joint_coherent_reversal"}
在受控记录拷贝与观察者多副本记忆模型中，局部不可逆的机制与全局相干救赎的充要条件由以下三项定理给出：

1. **约化不可逆性即局部访问缺陷**（`reduced_irreversibility_is_access_defect`）：设两个单量子比特矩阵 $\rho, \sigma \in M_2(\mathbb{C})$ 具有完全相同的对角元（$\forall i, \rho_{ii} = \sigma_{ii}$）但不同的非对角相干项（$\exists i \neq j, \rho_{ij} \neq \sigma_{ij}$）。在受控拷贝酉算子 $U_{\mathrm{copy}} \in \mathrm{U}(\mathrm{Fin}\,2 \times \mathrm{Fin}\,2, \mathbb{C})$ 作用下，空白环境初态分别演化为两个互异的受控记录联合态 $\Psi(\rho) \neq \Psi(\sigma)$，但两者对环境求偏迹后的约化系统态完全恒同：
   $$
   \mathrm{Tr}_E(\Psi(\rho)) = \mathrm{Tr}_E(\Psi(\sigma)).
   $$
   因此，不存在任何仅依赖约化态的局部恢复映射 $\mathrm{recover} : M_2(\mathbb{C}) \to M_4(\mathbb{C})$ 能同时还原 $\Psi(\rho)$ 与 $\Psi(\sigma)$；然而，在联合空间上直接作用伴随酉算子 $U_{\mathrm{copy}}^\dagger$，即可对两个状态同时实现精确无损还原：
   $$
   U_{\mathrm{copy}}^\dagger \Psi(\rho) U_{\mathrm{copy}} = \rho \otimes |0\rangle\langle 0|_E, \qquad U_{\mathrm{copy}}^\dagger \Psi(\sigma) U_{\mathrm{copy}} = \sigma \otimes |0\rangle\langle 0|_E.
   $$
2. **单一残余执念副本阻断相干逆转**（`surviving_copy_blocks_reversal`）：设有限副本集 $\mathrm{Copy}$ 上的记录族为 $\mathrm{records}$，待恢复的非零相干元为 $\rho_{ij} \neq 0$。若存在某一特定副本 $k \in \mathrm{Copy}$ 的重叠系数未对齐（$c_k(i,j) \neq 1$），即便其余所有副本 $l \neq k$ 均已满足单位模长条件（$\overline{c_l(i,j)} c_l(i,j) = 1$）并在 $\mathrm{Copy} \setminus \{k\}$ 上完成了精确共轭逆转，部分逆转后的矩阵元仍被第 $k$ 份残余副本锁死：
   $$
   \mathrm{reverseChannelOn}(\mathrm{Copy} \setminus \{k\}, \mathrm{records})\bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = c_k(i,j)\rho_{ij} \neq \rho_{ij}.
   $$
3. **全集单位重叠下的联合相干救赎**（`joint_coherent_reversal`）：若对全部副本 $k \in \mathrm{Copy}$，分支 $(i,j)$ 上的记录重叠均具有单位模长（$\forall k, \overline{c_k(i,j)} c_k(i,j) = 1$），则在全集 $\mathrm{Finset.univ}$ 上施加共轭逆转族信道后，所有记录相位因子逐一相消，非对角相干元精确复原：
   $$
   \mathrm{multiRecordChannel}(\mathrm{reverseOn}(\mathrm{Finset.univ}, \mathrm{records}))\bigl(\mathrm{multiRecordChannel}(\mathrm{records}, \rho)\bigr)_{ij} = \rho_{ij}.
   $$
:::

::: proof
第一部分中，受控拷贝酉算子 $U_{\mathrm{copy}}$ 将联合基变换为系统与环境同址关联态 $\Psi(\rho)$；对环境求偏迹只保留对角块之和，故当 $\rho_{ii} = \sigma_{ii}$ 时 $\mathrm{Tr}_E(\Psi(\rho)) = \mathrm{Tr}_E(\Psi(\sigma))$。由于同一输入不可能被任何单值映射 $\mathrm{recover}$ 同时映射到两个不等的输出 $\Psi(\rho) \neq \Psi(\sigma)$，局部恢复映射不存在；而 $U_{\mathrm{copy}}^\dagger U_{\mathrm{copy}} = I$ 保证了全局伴随演化的精确可逆性。第二部分与第三部分直接由多副本记录信道的乘法结构导出：正向信道将 $\rho_{ij}$ 映射为 $(\prod_{l \in \mathrm{Copy}} c_l(i,j))\rho_{ij}$；当对全部 $l \in \mathrm{Copy}$ 乘以共轭因子 $\overline{c_l(i,j)}$ 且 $|c_l(i,j)|^2 = 1$ 时，总乘积化为 $1$，得到 $\rho_{ij}$；若遗漏第 $k$ 份副本，剩余乘积为 $c_k(i,j)\prod_{l \neq k} |c_l(i,j)|^2 = c_k(i,j)$，当 $c_k(i,j) \neq 1$ 且 $\rho_{ij} \neq 0$ 时必有 $c_k(i,j)\rho_{ij} \neq \rho_{ij}$。
:::

---

## 4.4 夜间梦境作为局部量子擦除器：扭曲相位的重整与唯识转依

[@thm-relig-ch04-access-defect-and-joint-coherent-redemption] 为人类为何必须经历每夜的睡眠与梦境（Taijasa）提供了极具洞察力的几何解释（**MODEL**）。在白昼清醒期，意识不断在计算基 $\{|0\rangle, |1\rangle\}$ 中作硬性是非判断，末那识将无数副本锁定在正交可区分状态（$|c_k| < 1$ 或 $c_k = 0$），导致心智系统的局部非对角相干性濒临枯竭，内耗与刚性执念推高了局部冯·诺依曼熵。

当夜晚降临、外部感官输入切断时，深层心识启动了一场**局部量子擦除实验（Quantum Eraser）**：梦境不再沿用白昼的刚性计算基 $|0\rangle, |1\rangle$ 去追问“哪一件事在客观上发生了”，而是旋转到共轭对角基 $|\pm\rangle = (|0\rangle \pm |1\rangle)/\sqrt{2}$ 中，将白昼看似互斥的记忆碎片进行自由重组与叠合。在共轭基读出下，“哪条路径（Which-Way）”的硬边界被主动抹除，原本在白昼正交或错位的记录副本被投影到具有单位模长相位重叠（$|c_k(i,j)| = 1$）的子空间中，并通过共轭相位旋转 $\overline{c_k(i,j)}$ 逐一把扭曲的相对相位拉平归零（参见 [@ex-relig-ch04-surviving-copy-vs-erasure-audit] 的定量核算）。

::: {.example #ex-relig-ch04-surviving-copy-vs-erasure-audit title="三副本业力信道中末那残余阻断与夜间量子擦除的定量审计"}
考察一个单量子比特初始相干叠加态 $\rho_0 = |+\rangle\langle +|$，其密度矩阵满足 $\rho_{00} = \rho_{11} = 1/2$，非对角相干元为 $\rho_{01} = \rho_{10} = 1/2$，初始冯·诺依曼熵为 $S(\rho_0) = 0\;\mathrm{bit}$。设日间经验在 $|\mathrm{Copy}| = 3$ 个环境记忆槽（表层感官槽 $k=1$、叙事记忆槽 $k=2$、末那识深层自我执取槽 $k=3$）中写入记录，三种演化阶段的对照账本如下：

| 演化与擦除阶段 | 各槽重叠因子 $(c_1, c_2, c_3)$ | 可见度与可区分度 $(V_3, D_3)$ | 非对角相干元 $\rho_{01}$ | 局部冯·诺依曼熵 $S(\rho)$ | 对应心识状态（MODEL） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **初始清净叠加态** | 无环境拷贝 | $(1, 0)$ | $1/2 = 0.5000$ | $0\;\mathrm{bit}$ | 未起分别之本觉纯态 |
| **1. 日间完全捏合极限** | $(0, 0, 0)$ | $(0, 1)$ | $0$ | $1\;\mathrm{bit}$ | 白昼刚性取相、相干抹零 |
| **2. 浅梦部分擦除（末那阻断）** | $(e^{i\pi/3}, e^{-i\pi/4}, \frac{i}{2})$ | $(1/2, \sqrt{3}/2)$ | $\frac{i}{4} = 0.2500 i$ | $\approx 0.8113\;\mathrm{bit}$ | 末那扣留单副本，相位扭曲 |
| **3. 深层擦除与全集转依** | $(e^{i\pi/3}, e^{-i\pi/4}, e^{i\pi/2})$ | $(1, 0)$ | $1/2 = 0.5000$ | $0\;\mathrm{bit}$ | 放开我执标签，联合相干复原 |

具体核验如下：

1. **日间完全捏合极限**：当三处记录在计算基下完全正交（$c_1 = c_2 = c_3 = 0$）时，可区分度 $D = 1$，可见度 $V = 0$。约化态退化为最大混合态 $\mathcal{P}(\rho_0) = \frac{1}{2}I_2$，非对角元 $\mathrm{offDiag}(\mathcal{P}(\rho_0)) = 0$，单步相干削除产生熵增 $\Delta S = S(\mathcal{P}(\rho_0)) - S(\rho_0) = 1\;\mathrm{bit}$。
2. **浅梦部分擦除与末那残余阻断**：在浅层梦境中，前两个记忆槽通过共轭基投影恢复了纯相位单位重叠 $c_1(0,1) = e^{i\pi/3}$、$c_2(0,1) = e^{-i\pi/4}$（均满足 $|c_1|^2 = |c_2|^2 = 1$）并被共轭逆转抵消；但末那识槽 $k=3$ 仍死死扣留半分路径分辨与相位扭曲，令 $c_3(0,1) = \frac{1}{2}e^{i\pi/2} = \frac{i}{2} \neq 1$（此时 $V_3 = 1/2$，$D_3 = \sqrt{3}/2 \approx 0.8660$）。根据 `surviving_copy_blocks_reversal`，在 $\{1,2\}$ 上完成部分逆转后，非对角元仍被锁死在
   $$
   \rho'_{01} = c_3(0,1)\rho_{01} = \frac{i}{4} \neq \frac{1}{2},
   $$
   不仅模长衰减了一半（本征值为 $\frac{1 \pm 1/2}{2} \in \{3/4, 1/4\}$，对应二元熵 $h_2(3/4) \approx 0.8113\;\mathrm{bit} \approx 0.5623\;\mathrm{nat}$），且残留了 $\pi/2$ 的虚部扭曲相位，表现为梦魇中的执念循环与晨起后的情绪滞留。
3. **深层量子擦除与全集转依**：当深度睡眠与清明梦境彻底松开第 $3$ 槽的“我执”路径标签，使其投影到单位重叠态 $c_3(0,1) = e^{i\pi/2}$（$V_3 = 1, D_3 = 0$）并纳入全集逆转 `reverseOn Finset.univ` 时，三项相位因子 $(e^{-i\pi/3}\cdot e^{i\pi/3})(e^{i\pi/4}\cdot e^{-i\pi/4})(e^{-i\pi/2}\cdot e^{i\pi/2}) = 1$ 精确抵消，非对角相干元完全复原为 $\rho''_{01} = 1/2$，局部熵重归于零。
:::

::: {.remark #rem-relig-ch04-yogacara-decoherence-eraser-literature title="唯识宗阿赖耶—末那学说、量子达尔文主义与量子擦除的文献边界"}
本章建立的“业力捏合—末那阻断—梦境擦除”体系，在古典宗教文献与现代量子基础理论之间划定了清晰的证据边界：

1. **唯识古学文献**：世亲（Vasubandhu）《唯识三十颂》（*Triṃśikā-vijñaptimātratā*）与玄奘《成唯识论》将第八阿赖耶识界定为“恒转如暴流”的种子总账本，将第七末那识界定为“恒审思量”、执阿赖耶见分为自内我的染污意，并提出唯有通过“阿赖耶识转舍、转得（Āśraya-parāvṛtti，转依）”方能转第八识为大圆镜智、转第七识为平等性智。
2. **量子达尔文主义与量子擦除**：W. H. Zurek 的环境诱导超选择（Einselection）与量子达尔文主义指出，宏观客观性源于环境对指针态的冗余多副本拷贝；M. O. Scully 与 K. Drühl（1982）提出的量子擦除器证明，只要在共轭基中擦除环境的路径分辨信息，即可从联合关联中重新提取干涉条纹。
3. **形式化内核与模型边界**：在零公理内核中，`pure_record_distinguishability_coherence_complementarity`、`entropy_production_coherence_deletion_identity`、`pinching_eq_self_iff_offDiag_eq_zero`、`reduced_irreversibility_is_access_defect`、`surviving_copy_blocks_reversal` 与 `joint_coherent_reversal` 是关于复内积空间、密度态相对熵与多副本信道矩阵元的严格数学定理；将阿赖耶识对应于联合记录态、将末那识我执对应于未对齐残余副本 $c_k \neq 1$、将夜间梦境对应于局部共轭擦除，则是建立在这些定理之上的跨学科结构阐释模型（**MODEL**）。
:::

至此，我们看清了个体意识如何在日夜交替之间处理业力记录与相干救赎（文献与模型边界参见 [@rem-relig-ch04-yogacara-decoherence-eraser-literature]）。但一个更宏大的问题随之浮现：如果宇宙底层的梵天实轴 $\mathbf{I}$ 本自清净完满，祂为何要开启这场必然伴随遗忘、捏合与寻觅的漫长戏剧？人类文明中的万里长城、金字塔与世代传诵的宗教典籍，在这场大梦中究竟扮演着什么角色？这正是第五章“神圣游戏（Līlā）与觉醒道具”的核心主题。
