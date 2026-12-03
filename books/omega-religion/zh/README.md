# 前言

## 0.1 从隐喻神学与物理还原论到形式化比较宗教学

人类思想史上最深邃的形而上学、认识论与伦理学追问，往往凝聚在各大宗教与神学传统的经典体系之中。早期佛教以“此有故彼有，此生故彼生；此无故彼无，此灭故彼灭”的缘起律（*pratītyasamutpāda*）取代孤立不变的实体观，华严宗法藏大师（643–712）进一步以帝释天因陀罗网（Indra's Net）譬喻法界条件网络的相互依存与重重映现。龙树（Nāgārjuna）在中观学派（Madhyamaka）中建立世俗谛（*saṃvṛti-satya*）与胜义谛（*paramārtha-satya*）的二谛架构，将“空性（*śūnyatā*）”界定为“众因缘生法”与“假名施设（*upādāya prajñapti*）”，并与不二论吠檀多（Advaita Vedānta）商羯罗（Śaṅkara）关于摩耶（*māyā*）及妄执叠加（*adhyāsa*）的辨析形成跨传统对话。

在心识与语言哲学层面，《蛙氏奥义书》（*Māṇḍūkya Upaniṣad*）与乔荼波陀（Gauḍapāda）剖析醒、梦、熟睡与第四相（*Turīya*）的意识体验连续统，而无著（Asaṅga）与世亲（Vasubandhu）的瑜伽行派唯识学（Yogācāra）则构建了阿赖耶识（*ālaya-vijñāna*）潜藏种子（*bīja*）、现行熏习（*vāsanā*）与转依（*āśraya-parāvṛtti*）的精细心识动力学。在西方基督教与新柏拉图主义传统中，伪狄奥尼修斯（Pseudo-Dionysius the Areopagite）与库萨的尼古拉（Nicholas of Cusa）发展出严密的否定神学（Apophatic Theology），探问有限言诠如何通过结构化否定逼近不可言说的终极实在。希伯来圣经与托马斯·阿奎那（Thomas Aquinas）的经院神学围绕盟约（*berīt*）、誓愿（*votum*）与见证信靠（*fides ex auditu*）建立了跨时间的承诺与信任体系；而围绕苦难、神义论（Theodicy）与末世论（Eschatology）的跨宗教省思，则直面“功能性代价补偿”与“受损存在同一性复原”之间的根本张力。

在现当代学术语境中，这些跨越东西方的经典传统常面临两种同样偏狭的对待方式：

1. **孤立语文学或不可言说神秘主义**：将各宗教传统视为彼此封闭的历史文献孤岛或纯粹主观的神秘体验，拒绝任何跨传统的形式化结构比较与逻辑可证伪分析；
2. **粗糙的物理还原论与科学比附**：试图把佛教缘起、奥义书意识四相或神义论强行解释为缺乏证据的粒子物理、宇宙学或睡眠生理假说，既扭曲了物理学边界，又消解了宗教哲学的本有义理。

这两种路径都错失了宗教哲学与神学体系最核心的理论价值——**它们本质上是关于依赖拓扑、概念相对同一性、潜藏记忆轨迹、语言定义边界、契约信任传递与受损系统复原的高阶形式结构理论**。本专著《缘起、二谛、否定神学与盟约复原：比较宗教学与神学结构的 Lean 4 形式化专著》开辟了一条纯粹、独立且严密的比较宗教学与形式神学路径。我们彻底摒弃将宗教传统还原为推测性粒子物理的做法，直接从东西方原典的义理问题出发，通过显式界定的数学模型（`MODEL`）与经 Lean 4 定理证明器内核验证的形式化定理（`LEAN ✓`）配对，在六个核心维度上建立可检验、可审计的结构会通：

| 章节 | 宗教与神学传统及核心原典 | 核心宗教学与神学问题 | 形式化数学模型（`MODEL`） | Lean 4 验证定理族（`LEAN ✓`） |
| :--- | :--- | :--- | :--- | :--- |
| **第一章** | 早期佛教缘起论、华严宗法藏《五教章》《金师子章》 | 诸法如何依条件支集生灭？局部视角何时能或不能粘合为全局法界？ | Alexandrov 上集依赖拓扑、因式分解依赖、有限支集模式、极小支集割集对偶、局部律粘合 | `upset_isOpen`、`basic_dependency_rules`、`finite_support_pattern_realization`、`source_cutset_hitting_duality`、`whole_dependent_fiber_form`、`compatible_local_laws_can_lack_global_state` |
| **第二章** | 龙树《中论》二谛与假名、商羯罗不二论摩耶与绳蛇叠加 | 世俗名言如何把不同状态归为同一概念？扩展审察动作如何破除错觉？ | 概念读出核 $q(x)=q(y)$、动作集扩张不可分辨关系、多层非单射投影与最小公共精化 | `concept_identity_equivalence`、`concept_identity_strictly_coarser_than_equality`、`action_expansion_indistinguishability_law`、`noninjective_layer_cannot_recover`、`least_common_readout_refinement` |
| **第三章** | 《蛙氏奥义书》四相、无著《摄大乘论》与世亲《唯识三十颂》 | 当前显现相同的心识如何因潜藏种子不同而在未来分岔？无始轮回与转依条件为何？ | 种子—现行状态 $x=(s,e)$、未来行程移位、行为完备核迭代拉回交集、无穷前驱链周期律 | `future_itinerary_shift`、`recover_current_readout`、`completion_kernel_eq_iterated_pullback_intersection`、`infinite_backward_chain_iff_periodic`、`phase_record_recovery_criterion` |
| **第四章** | 伪狄奥尼修斯《神秘神学》、库萨的尼古拉、中观四句（*catuṣkoṭi*） | 为何有限神学词库无法穷尽超越性目标？域内否定与遮诠逃逸有何区别？ | 定义逃逸盲核、完备目录对角逃逸、相对补集拉回、对合盲残差否定链、逃逸谱预算包络 | `blind_kernel_obstruction`、`complete_catalog_diagonal_blindResidual_nonempty`、`preimage_relativeComplement`、`structured_negation_escape_chain`、`budget_envelope_infimum_and_limit`、`compact_residual_finite_completion` |
| **第五章** | 希伯来圣经盟约、阿奎那《神学大全》誓愿论、佛教筏喻经 | 盟约与誓愿如何跨期精化？为何字面查表与外在积分无法穷尽未来信靠义务？ | 假设—保证契约 $(A,G)$、非单射接口未来义务不完备、静态查表非预期性失败、带类型信任复合 | `strong_contract_refines_weak`、`nonfaithful_interface_future_incomplete`、`lookup_copy_zero_loss_and_nonanticipating_failure`、`typed_trust_composes_iff_interfaces_align`、`reputation_sufficiency_criterion` |
| **第六章** | 《约伯记》《启示录》末世复原、大乘回向救赎、经院与现代神义论 | 为何功能性赔偿不等于受损存在同一性的复原？遗忘熵损后如何构造最小目标闭包？ | 同一性复原与功能补偿不对称、目标恢复判据、目标闭包反射 $q \vee T$、条件熵极小与诠释不动点 | `identity_restoration_implies_compensation_with_converse_countermodel`、`target_recovery_criterion`、`target_closure_reflection_universal`、`deterministic_entropy_step`、`completion_conditional_entropy_le_of_factorization`、`contractive_interpretation_unique_fixed_point`、`multiple_consistent_interpretations` |

## 0.2 认识论诚实契约与四层证据边界

跨传统比较宗教学与形式化数学的结合，最核心的方法论准则是**界限分明**：既不让形式化代码越俎代庖去充当历史文献考据，也不让未经检验的文学比喻冒充数学定理。

试举一例说明本书如何运作这一准则。在[第二章](ch02-self-observation-error-and-maya.md)中，设底层状态空间为 $X$，世俗概念读出映射为 $q : X \to C$，动作集 $\Sigma$ 作用下的操作不可分辨关系定义为：

$$
(x, y) \in \operatorname{Indist}(\Sigma, \mathrm{act}, q) \iff \forall a \in \Sigma,\ q(\mathrm{act}(a, x)) = q(\mathrm{act}(a, y)).
$$

形式化声明 `concept_identity_strictly_coarser_than_equality` 与 `action_expansion_indistinguishability_law` 在 Lean 4 内核中严格证明（标记为 **`LEAN ✓`**）：

$$
(x = y \implies q(x) = q(y)), \qquad \Sigma \subseteq \Sigma' \implies \operatorname{Indist}(\Sigma', \mathrm{act}, q) \subseteq \operatorname{Indist}(\Sigma, \mathrm{act}, q),
$$

且当新动作 $a^* \in \Sigma' \setminus \Sigma$ 分离了原本在 $\Sigma$ 下不可分辨的状态对 $(x,y)$ 时，该状态对在扩张后的动作集下被严格排除。紧随其后，正文在显式标注的解释模型（**`MODEL`**）中，将粗读出 $q$ 诠释为特定世俗名言或有限感官情境下的“依待假名施设”，将同一纤维 $q^{-1}(c)$ 内的混淆对照于吠檀多哲学昏暗光线下“视绳为蛇”的叠加显相（*adhyāsa*），并将引入新动作 $a^*$（如持灯近前审视）后纤维的分裂对照于破除错觉的认识论精化，最后在文献注记中引证龙树《中论》第 24 品与商羯罗《梵经注》的原始出处。数学定理的成立完全独立于哲学诠释，而哲学诠释则因为有了精确的核、纤维与动作扩张结构而不再停留在模糊的修辞。

同样地，在跨传统的伦理与救赎论分析中，本书通过两个互补的形式化方程将“消极解脱（灭苦）”与“积极复原（救赎）”置于同一套严格的数学审视之下：

$$
\operatorname{IsSourceCut}(\mathrm{provable}, R) \iff \forall S \in \mathcal{M}_{\min}(\mathrm{provable}),\ (R \cap S) \neq \emptyset,
$$

$$
\big(A_{\mathrm{weak}} \subseteq A_{\mathrm{strong}} \ \wedge\ G_{\mathrm{strong}} \subseteq G_{\mathrm{weak}}\big) \implies \big(\operatorname{Satisfies}(f, A_{\mathrm{strong}}, G_{\mathrm{strong}}) \implies \operatorname{Satisfies}(f, A_{\mathrm{weak}}, G_{\mathrm{weak}})\big).
$$

前一公式（[第一章](ch01-single-field-and-indra-net.md)的源割集—极小支集命中对偶律）刻画了佛教缘起灭谛的结构性要求：要彻底止息某一苦果或妄执结论的生起，所断除的助缘集合 $R$ 必须非空地命中该结果赖以成立的**每一组**极小充分因缘支集 $S$；后一公式（[第五章](ch05-divine-lila-and-awakening-props.md)的契约逆变—协变精化律）则刻画了亚伯拉罕宗教与经院神学中盟约和誓愿的更新准则：一个更强、更完备的盟约承诺必须能涵盖更宽广的受众处境（$A_{\mathrm{weak}} \subseteq A_{\mathrm{strong}}$），同时提供更严格、更确定的救赎保证（$G_{\mathrm{strong}} \subseteq G_{\mathrm{weak}}$）。通过这种方式，东方解脱论的“断集证灭”与西方盟约神学的“履约复原”在同一形式化座标系下既展现出各自的逻辑严密性，又保持了清晰的教义边界。

为了使每一处论证的证据权重一目了然，全书严格执行**四层证据边界契约（Four-Tier Evidence Boundary Contract）**：

1. **第一层：Lean 4 内核形式化验证定理（`LEAN ✓` / 绿色与零公理蓝色徽章）**
   凡带有 `lean="<GID>"` 属性的定理环境（`theorem`、`lemma`、`proposition`、`corollary`），其数学命题均在所钉提交下由 Lean 4 内核完成形式化类型检查并载入冻结状态索引。定理框内只陈述该形式化声明实际证明的数学假设与结论，紧随其后的 `::: proof` 块解释其构造与推理脉络。关于底层基础公理（如 `propext`、`Classical.choice`、`Quot.sound`），本书在[附录 A](appendix-a.md) 中依据声明级审计数据照实披露：当冻结元数据显式给出空公理列表 `[]` 时标示为零公理，当给出非空列表时逐项列出，当冻结状态摘要省略了 `axioms` 字段时则诚实注明其公理闭包在该元数据层未显式记录，绝不作未经证实的“全书零公理”夸大宣称。
2. **第二层：宗教与神学原典文献考据（`remark` 与原典定位锚点）**
   各章涉及的早期佛教《中部》《相应部》、法藏《华严五教章》《华严金师子章》、龙树《中论》（*Mūlamadhyamakakārikā*）、《蛙氏奥义书》与乔荼波陀《蛙氏颂》、无著《摄大乘论》与世亲《唯识三十颂》、伪狄奥尼修斯《神秘神学》（*De Mystica Theologia*）、库萨的尼古拉《论有学识的无知》、希伯来圣经《耶利米书》《约伯记》、新约《哥林多前书》《启示录》以及阿奎那《神学大全》（*Summa Theologiae*），均在结构化注记（`remark`）中给出准确的经典卷品、颂号或《大正新修大藏经》册页定位，严格尊重各传统的历史语境与义理边界。
3. **第三层：形式化比较宗教学诠释模型（`MODEL` / `definition` 与 `example`）**
   将各宗教传统中的结构性概念（如“缘起支集与断集割集”“世俗读出与概念相对同一”“种子—现行状态更新”“言诠词库与定义逃逸盲核”“盟约假设—保证契约”“同一性复原与功能补偿”）转化为明确定义的数学结构（`definition`）与可手算核验的有限状态算例（`example`）。这些模型展示的是**跨传统的形式结构对应关系**，而非宣称古代宗教文献作者曾使用现代集合论或类型论符号。
4. **第四层：方法论护栏与跨传统不可通约边界（比较宗教学反思）**
   形式化建模不仅揭示不同传统之间的结构共鸣（例如中观四句否定与基督教否定神学在排斥有限谓词穷尽性上的同构），也同样清晰地标出它们之间的**本体论分殊**（例如佛教“诸法无我、缘起性空”的去实体化底色，与亚伯拉罕宗教及托马斯主义神学中“自有永有的位格立约者与末世个体同一性复原”的实在论承诺）。形式化工具的作用是让这些同构与分殊变得精确可辨，而非强行抹平各大宗教传统的终极关怀差异。

::: {#rem-relig-preface-epistemic-boundary .remark title="形式化内核声明与比较宗教学诠释的认识论分界"}
在阅读本书各章的形式化定理与宗教义理分析时，请始终把握以下三条方法论原则：

- **内核管数学推演，模型管宗教学诠释**：例如在[第一章](ch01-single-field-and-indra-net.md)中，`source_cutset_hitting_duality` 严格证明了有限单调溯源语义下“移除源集合阻断结论可证性当且仅当该集合命中每一个极小证明支集”；将其对应于佛教四圣谛中“灭谛（断除苦果必须截断每一组极小集谛助缘支集）”属于[定义 1.1](ch01-single-field-and-indra-net.md#def-relig-ch01-dependency-topology-and-support) 建立的形式化比较模型（`MODEL`），而非要求定理证明器对宗教教义作出裁决。
- **去物理比附与去神秘化并重**：本书既拒绝诉诸超自然魔法，也拒绝用未经证实的粒子物理或宇宙学假说去附会宗教经典。一切分析均建立在清晰透明的离散数学、序拓扑、范畴因式分解、有限状态动力系统与信息熵模型之上，任何读者均可凭纸笔与逻辑独立复核书中的每一个算例。
- **声明级公理审计透明性**：全书引用的全部 29 条 Lean 4 冻结定理声明均通过编译产物的声明统计视图在[附录 A](appendix-a.md) 中集中索引，并明确区分显式空公理列表、显式非空公理列表与元数据未记录公理闭包三种状态。
:::

## 0.3 三卷六章结构导图

全书按“**缘起与二谛 $\to$ 熏习与遮诠 $\to$ 盟约与复原**”的内在义理逻辑，分为三卷六章、一篇终章与两篇专题附录：

- **第一卷：缘起法界与中观二谛——依赖拓扑与依待施设**
  - **[第一章：缘起法界与华严因陀罗网：依赖拓扑、有限支集实现与局部粘合阻断](ch01-single-field-and-indra-net.md)**
    从早期佛教缘起公式与法藏《华严五教章》《金师子章》的因陀罗网意象出发，建立预序可达关系上的 Alexandrov 上集依赖拓扑（`upset_isOpen`）、概念因式分解的七条基本依赖规则（`basic_dependency_rules`）、有限支集模式的可判定命题核实现（`finite_support_pattern_realization`）以及源割集与极小支集命中集的对偶性（`source_cutset_hitting_duality`）；进而通过规范依值纤维等价（`whole_dependent_fiber_form`）与三节点布尔局部相容律无全局态定理（`compatible_local_laws_can_lack_global_state`），阐明局部视角与全局法界粘合的精确边界。
  - **[第二章：中观二谛与依待施设：概念相对同一、操作不可分辨性与双层读出](ch02-self-observation-error-and-maya.md)**
    围绕龙树《中论》第 24 品的二谛论与“众因缘生法，我说即是空，亦为是假名”以及商羯罗的叠加（*adhyāsa*）理论，证明概念相对同一的等价关系性质（`concept_identity_equivalence`）及其严格粗于底层相等的定理（`concept_identity_strictly_coarser_than_equality`）；进一步通过动作扩张收缩不可分辨关系定理（`action_expansion_indistinguishability_law`）、非单射层投影不可逆与商指派非唯一性定理（`noninjective_layer_cannot_recover`）以及最小公共读出精化泛性质（`least_common_readout_refinement`），并以经典“绳蛇之喻”的有限纤维分裂算例加以印证。
- **第二卷：唯识熏习与否定神学——轨迹移位与言诠边界**
  - **[第三章：醒梦四相与唯识种子熏习：轨迹移位、前驱周期链与相干记录恢复](ch03-brahman-axis-and-orthogonal-dream.md)**
    对照《蛙氏奥义书》的醒、梦、熟睡、第四相（*Turīya*）与无著《摄大乘论》、世亲《唯识三十颂》的阿赖耶识种子熏习学说，在潜藏种子与显现读出耦合状态 $x=(s,e)$ 上证明未来行程移位律（`future_itinerary_shift`）、当前读出恢复律（`recover_current_readout`）与行为完备核的迭代拉回交集定理（`completion_kernel_eq_iterated_pullback_intersection`）；并利用无穷前驱链周期性充要条件（`infinite_backward_chain_iff_periodic`）与相干记录恢复判据（`phase_record_recovery_criterion`），通过 $\mathbb{F}_2 \times \mathbb{F}_2$ 上的双比特种子熏习手算模型揭示潜藏差异如何在未来现行中显露。
  - **[第四章：否定神学与不可言说性：伪狄奥尼修斯、定义逃逸盲核与结构化否定链](ch04-karma-records-and-dream-erasure.md)**
    汇聚伪狄奥尼修斯《神秘神学》、库萨的尼古拉与中观四句（*catuṣkoṭi*），以定义逃逸盲核阻断定理（`blind_kernel_obstruction`）与完备解码目录对角盲残差非空定理（`complete_catalog_diagonal_blindResidual_nonempty`）证明有限概念词库面对超越性目标区分时的内禀盲区；通过相对补集拉回交换律（`preimage_relativeComplement`）、对合盲残差结构化否定逃逸链（`structured_negation_escape_chain`）、预算包络下确界极限（`budget_envelope_infimum_and_limit`）与紧致残差有限完备化定理（`compact_residual_finite_completion`），形式化剖析肯定神学（表诠）与否定神学（遮诠）的交互结构。
- **第三卷：盟约信靠与末世复原——契约精化与神义论结构**
  - **[第五章：盟约、誓愿与见证信靠：契约精化、未来义务不完备性与认知信任复合](ch05-divine-lila-and-awakening-props.md)**
    考察希伯来圣经盟约传统、阿奎那《神学大全》的誓愿论与佛教“法喻如筏”的渡河契约，证明强契约精化弱契约定理（`strong_contract_refines_weak`）、非单射接口对未来布尔义务的不完备性（`nonfaithful_interface_future_incomplete`）以及静态查表复写违背非预期性定理（`lookup_copy_zero_loss_and_nonanticipating_failure`）；结合带类型信任复合充要条件（`typed_trust_composes_iff_interfaces_align`）与历史声誉充分性判据（`reputation_sufficiency_criterion`），阐明见证信靠链与外在律法积分的界限。
  - **[第六章：神义论、补偿与末世复原：同一性复原与功能补偿的不对称、目标闭包与诠释多重性](ch06-psychology-of-god-and-catuskoti.md)**
    聚焦神义论与末世复原论（《约伯记》《启示录》与大乘普度救赎观），证明同一性复原与功能价值补偿的不对称定理（`identity_restoration_implies_compensation_with_converse_countermodel`）以及从过程读出恢复目标同一性的充要判据（`target_recovery_criterion`）；并借助目标闭包反射泛性质（`target_closure_reflection_universal`）、确定性遗忘步的条件熵跌落定律（`deterministic_entropy_step`）、完备化条件熵极小性（`completion_conditional_entropy_le_of_factorization`）与诠释不动点二分定理，给出神义论复原与经典多元诠释的形式化收束。
- **终章与附录**
  - **[终章：比较宗教学与形式化神学的边界与会通](coda.md)** 系统总结三卷六章的形式化模型与跨传统对照，厘清结构同构与教义分殊的方法论边界；
  - **[附录 A：形式化声明与公理审计索引](appendix-a.md)** 提供全书形式化统计摘要与声明级公理审计说明；
  - **[附录 B：东西方宗教学、佛学与神学形式化结构对照词典](appendix-b.md)** 提供原典概念、梵巴希拉原语、形式化模型对象与对应章节定理的双语受控索引。

循着这一导图，读者既可以按卷章顺序由缘起依赖拓扑一路推演至末世同一性复原，也可以从任一具体宗教哲学传统切入，在形式化模型与原典文献的双向互证中，勘定人类神学与宗教理性所能抵达的精确结构疆界。

::: {.film src="from-cutset-to-restoration"}
视频《从断集到复原》：六章各取一条核心结论，各配一个能用纸笔核对的有限小例子；定理由 Lean 检验，例子当场算出，宗教对位只是模型诠释，不是对任何教义的裁决。
:::
