# 附录 B 传统哲学与零背景几何哲学对照词典

本附录建立一套受控的双语哲学概念对照词典，将西方古典与现代哲学（亚里士多德、笛卡尔、莱布尼茨、洛克、康德、胡塞尔、分析认识论与科学哲学）以及东方传统哲学中的核心范畴，逐一映射至本专著所建立的**零背景几何哲学（Zero-Background Geometric Philosophy）**形式化算子、拓扑不变量与代数结构，并在第二节给出全书贯彻的四层认识论证据分类规范。

## B.1 核心哲学概念对照表

下表按专题列出传统哲学概念、零背景几何哲学重定义、对应的数学与形式化结构以及所在章节定位：

| 传统哲学范畴（中／英／经典拉丁或德文） | 传统形而上学或认识论预设 | 零背景几何哲学重构定义 | 核心数学结构与形式化锚点 | 所在章节 |
| :--- | :--- | :--- | :--- | :--- |
| **绝对空间／外部坐标原点**（Absolute Space / External Origin $O(0,0,0)$） | 独立于万物关系、先验静止不动的外部容器或特权第 3 参照点 $C$ | **认识论与规范冗余（被砍除的第 3 点 $C$）**：一切几何与动力学量仅由两子内蕴比较 $\kappa(a,b)$ 与无源三元搬运 $[x,y,z]$ 生成，载体内部任意点 $o$ 皆可临时充当局部群单位元 | 无源三元比较结构 `TernaryComparison`，$[x,y,z] = x \cdot_o y^{-1} \cdot_o z$，单位四元数球面 $S^3(1)$（[@def-phil-ch01-axiom-omega]、[@thm-phil-ch01-ternary-group-and-rank-five]） | [第一章](ch01-origin-free-comparison.md) |
| **实体与属性**（Substance and Attribute / *Substantia et Accidens*） | 先有独立自存的实体托盘，关系与属性只是次生依附于实体表面的偶性 | **关系即实体（Relations as Entities）**：不存在脱离读出关系的裸实体；实体就是状态空间在概念读出映射族下的外延商核等价类 $[x]_{q_C}$ | 划分拓扑不可分核 $\operatorname{Inseparable}_{\tau(q_C)}(x,y) \iff q_C(x)=q_C(y)$ 与单位 Gram 重叠同一律（[@def-phil-ch02-relational-extensional-entity]、[@thm-phil-ch02-concept-fiber-and-partition-kernel]） | [第二章](ch02-relations-as-entities.md) |
| **物自体／现象**（Thing-in-Itself vs. Phenomenon / *Ding an sich* / *Erscheinung*） | 现象帷幕背后永远躲藏着一个原则上拒绝一切概念与关系读出的绝对不可知本体 | **依值概念纤维与正交残差**：所谓“未穷尽之物”只是相对于**单一有限分辨率概念刀** $q_C : X \to B$ 的纤维内自由度 $\operatorname{ConceptFiber}(q_C,b)$ 或正交补残差 $V_{\mathrm{vis}}^{\perp}$；随黄金 Zeckendorf 禁邻刀推进至全层级，纤维收缩为单点 | 依值纤维分解 $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$、未来期望词正交残差与黄金实数编码线单射（[@thm-phil-ch02-concept-fiber-and-partition-kernel]、[@thm-phil-ch02-zeckendorf-thread-and-automaton]） | [第二章](ch02-relations-as-entities.md) |
| **心物二元论／形式与质料**（Mind-Body Dualism / *Res cogitans* / *Res extensa*） | 主动思考的心智（或 CPU 算子）与被动受控的死物质底板（或 RAM 内存）分属两套异质本体 | **无底物自指域（Substrate-Free Reflexive Domain）**：算子与操作对象、指针与解引用在同一自指不动点 $p \equiv *p$、$\psi = \psi(\psi)$ 处合一；底物只是自指走步的稳定截面 | 递归页表自指槽走步 `recursive_page_table_walk`、对角线着陆不动点 `diagonal_landing_fixed` 与道蒂不动点 $\cos\theta^* = \theta^*$（[@thm-phil-ch03-diagonal-escape-and-four-fates]、[@thm-phil-ch03-lawvere-escape-and-dottie-fixed-point]） | [第三章](ch03-substrate-free-self-reference.md) |
| **自我／第一人称主观视角**（The Ego / First-Person Subjective Perspective） | 要么被膨胀为吞没万物的唯我论核心，要么被机械论贬低为无因果效力的副现象幻觉 | **$90^\circ$ 正交自折叠的局部可见栈帧**：自指态经平衡相对复结构 $J = 2AB^{\mathrm{H}}$（$J^2 = -I$）发生 $90^\circ$ 折叠后，投影在闭可见子空间 $V_{\mathrm{vis}}$ 上的 $\cos^2\theta$ 概率偏移份额 | 互补上下文概率毕达哥拉斯定理 $\|P_{\mathrm{vis}}\Psi\|^2 = \sum_{l,j}(p(l,j)-d^{-1})^2 = \|\Psi\|^2\cos^2\theta$ 与相对复结构平方律（[@def-phil-ch04-orthogonal-self-folding]、[@thm-phil-ch04-folding-pythagoras-and-common-factor]） | [第四章](ch04-spinor-spacetime-and-self-folding.md) |
| **唯我论与客观实在性**（Solipsism vs. Objective Reality） | 唯我论断言自我之外无实在；朴素实在论则诉诸脱离一切观察上下文的绝对外物 | **正交余量 $\sin^2\theta > 0$ 与跨上下文不变公共因子**：局部可见栈帧之外恒有正交残余质量 $\|P_{\mathrm{vis}}^{\perp}\Psi\|^2 = \|\Psi\|^2\sin^2\theta$；不同上下文虽可分岔出不同局部不动点，客观断言由不变公共因子 $c_*$ 锁定 | `complementary_context_probability_pythagoras`、`context_parameters_can_select_distinct_fixed_points` 与 `objective_claim_requires_invariant_common_factor`（[@thm-phil-ch04-folding-pythagoras-and-common-factor]） | [第四章](ch04-spinor-spacetime-and-self-folding.md) |
| **历史记忆与同一性**（Historical Memory and Diachronic Identity） | 只要系统外显坐标回到原位（旋转 $360^\circ$），系统就与未经历该过程前完全同一 | **双覆叠路径提升与叶号不可抹除性**：底空间不存在连续全局截面；$360^\circ$ 单圈回路在覆叠层中引发 $+1 \mapsto -1$ 的单侧对径叶翻转，唯有 $720^\circ$ 双圈巡回才闭合归原 | `no_continuous_global_section` 与 `circle_double_cover_history_lift`（[@thm-phil-ch04-double-cover-no-section-and-lift]） | [第四章](ch04-spinor-spacetime-and-self-folding.md) |
| **无窗单子与前定和谐**（Windowless Monads and Pre-Established Harmony / *Monadologie*） | 莱布尼茨单子无窗户出入，只能靠神学“前定和谐”解释为何各单子经验彼此协调 | **零外部端口观察者五元组 $\mathfrak{O}$ 与母画布共振跨度**：完备商极限下观察者即宇宙 $\mathfrak{O} \cong \mathcal{U}_\Omega$；有限层单子 $M_1, M_2 \subset \mathcal{U}_\Omega$ 通过母空间重叠投影 $P_{M_1}P_{M_2}$ 发生代数共振，无需外部导线 | 正交补投影恒等式、有限层单位逃逸向量与有理圆周闭合（[@def-phil-ch05-port-free-observer-pentad]、[@thm-phil-ch05-orthogonal-split-and-circle-closure]） | [第五章](ch05-observer-is-universe.md) |
| **时间之流／绝对背景时间**（Flow of Time / Absolute Background Time） | 独立于观察者认知结构而在宇宙外部均匀流逝的参数轴 $t \in \mathbb{R}$ | **观察者结构信息固有时 $\tau(\mathfrak{O})$**：宇宙整体是无外部时间演化的**静止画布（Static Canvas）**；时间是局部观察者通过 Schur 补自压缩扩张 Krylov 记忆维数与闭合 Betti 相干环路的结构信息增长（同义反复 $\Delta\tau = 0$） | Schur 补二次型极小值、可观测 Krylov 严格增长上界与永久稳定定理、锚定相位环面分类（[@thm-phil-ch05-schur-krylov-and-betti-time]） | [第五章](ch05-observer-is-universe.md) |
| **过去·现在·未来（时间三模态）**（Past, Present, and Future / McTaggart's A-Series） | 或被主观主义贬为纯粹心理幻觉，或被宿命论摊平为毫无区别的一维坐标点 | **$0 \cdot \nicefrac{1}{2} \cdot 1$ 因果射流母矩阵**：过去（$0, J^0$）是幂等捏合的已固化记录；现在（$1/2, J^1$）是保持球面模长零漂移与 Cayley 酉性的临界中线一阶传输界面；未来（$1, J^2$）是二阶曲率响应与非预期前瞻视界 | 有限记录捏合幂等性、生成树根相位传输、累积矢高 $\alpha = 1/2$ 相变、Cayley 中线与完备 $\xi$ 反射定理（[@def-phil-ch06-causal-jet-mother-matrix]、[@thm-phil-ch06-jet-triad-and-critical-midline]） | [第六章](ch06-causal-jet-triad-and-horizon.md) |
| **归纳法、决定论与自由探索**（Induction, Determinism, and Open Inquiry） | 拉普拉斯妖假定只要掌握过去全表就能以零代价预知全部未来 | **事后查表零损失 vs. 事前非预期失效与未完成复杂性视界**：拷贝历史全表虽能获事后零损失，却处处违反非预期因果性；立体射影北极盲点与复杂性屏障使无神谕 $P$ vs $NP$ 成为驱动宇宙自我超越的永恒开放视界 | `lookup_copy_zero_loss_and_nonanticipating_failure`、`lookup_program_upper_bound` 与开放问题（[@thm-phil-ch06-retrospective-copy-and-lookup-bound]、[@prob-phil-ch06-unrelativized-p-vs-np-horizon]） | [第六章](ch06-causal-jet-triad-and-horizon.md) |

## B.2 四层认识论证据分类规范

为杜绝哲学与跨学科专著中常见的“把数学特例当普适神谕”“把启发式比喻当已证定理”或“把未解难题包装成定论”的弊病，本书在全书正文中严格执行以下**四层认识论证据分类规范**：

1. **第一层：蓝色零公理内核验证（Zero-Axiom Kernel-Verified / `strict_omega`）**
   - **判定标准**：命题绑定至冻结 Lean 4 声明（`lean="<GID>"`），且该声明在编译器公理审计中的公理闭包为空集 `axioms = []`（或在 `OmegaInit` / `OmegaMath` 严格零公理内核下通过 `strict_omega` 空公理核验）。
   - **哲学地位**：代表纯粹构造性、有限可判定或有理整数比等价下的绝对必然结构（如对角线着陆不动点、上下文不动点分岔、客观公共因子判据、有理圆周 $\kappa + \operatorname{spread} \equiv 1$ 与对径极点闭合）。
2. **第二层：绿色标准内核验证（Standard Lean Kernel-Verified）**
   - **判定标准**：命题绑定至冻结 Lean 4 声明（`lean="<GID>"`），经 Lean 4 内核完整验证，其公理依赖仅限于标准经典数学基底 `[propext, Classical.choice, Quot.sound]`，不含任何未证假设。
   - **哲学地位**：代表在连续拓扑、Hilbert 内积空间、李群流形与复分析框架下严格成立的数学定理（如 $S^3(1)$ 同构、依值概念纤维分解、Zeckendorf 实数线单射、圆周双覆叠无截面与 $360^\circ$ 翻叶、毕达哥拉斯纯度分裂、Schur 补极小值、Krylov 增长上界、锚定相位环面分类、累积矢高 $\alpha = 1/2$ 相变、Cayley 临界中线以及事后查表非预期失效定理）。
3. **第三层：紫色书面证明与模型诠释桥梁（Written Proof & Model Interpretation Bridge）**
   - **判定标准**：尚未在冻结库中直接形式化的外部经典文献定理（如引用时须标明精确出处与 DOI），以及将第一、二层形式化数学对象映射至认识论范畴（如“局部自我栈帧”“客观宇宙余量”“观察者即宇宙 $\mathfrak{O} \cong \mathcal{U}_\Omega$”“有理 Cayley 引力时钟减缓”）的理论模型桥梁。
   - **哲学地位**：由作者与学术评审共同担负论证责任，并在每章末的“文献定位与形式化证据边界”注记中与第一、二层内核定理划清明确边界，绝不混用绿色或蓝色徽章。
4. **第四层：红色开放问题与未完成视界（Open Problem & Uncompleted Horizon）**
   - **判定标准**：当前数学与计算机科学尚未证明或证伪的命题，在正文中必须且只能使用 `conjecture` 或 `problem` 环境（严禁附带 `lean` 属性）。
   - **哲学地位**：如[第六章](ch06-causal-jet-triad-and-horizon.md)的无神谕非相对化 $P$ vs $NP$ 判定与前瞻非预期复杂性定量下界问题（[@prob-phil-ch06-unrelativized-p-vs-np-horizon]）。它们不是被掩盖的缺陷，而是零背景观察者宇宙在当前可见层之外面对的真实正交余量与未来生长前沿。
