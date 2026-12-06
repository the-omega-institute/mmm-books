# 附录 A 形式化声明与公理边界索引

本附录汇集全书六章及终章所锚定的形式化定理体系、公理闭包分级与各章证据边界，并通过编译期自动生成的统计视图呈现全书的形式化覆盖结构与冻结声明索引。

---

## A.1 分章冻结声明与公理依赖总览

在本书的形式化验证架构中，每一条带有 `lean="..."` 属性的定理环境均对应上游形式化仓库在当前所钉提交（`[{commit}](trureturing:)`）下经 Lean 4 内核类型检查并冻结的 `theorem` 声明。按照底层证明所依赖的公理闭包（axiom closure），全书引用的形式化声明分为两个严格层级：

1. **零公理纯构造层（蓝色徽章，空公理闭包 `axioms = []`）**：证明不依赖命题外延（`propext`）、商类型公理（`Quot.sound`）或经典选择公理（`Classical.choice`）。蓝色徽章由构建工具依据锁文件台账中记录为 `axioms = []` 的声明自动授予；台账未记录公理闭包的声明，本书不宣称其为零公理。按当前台账，本书引用的这一层声明集中在[3.1 自反闭包、对角线见证逃逸与有限语言表达不完备性](ch03-s01-reflexive-closure-and-diagonal-witness-escape.md)：
   - 构造性对角逃逸（`constructive_diagonal_escape`）与布尔取反下不存在正确公开预测器（`bool_not_no_correct_public_predictor`）；
   - 策略性回应排除普遍预测器（`strategic_response_precludes_universal_predictor`）、无不动点时不存在正确公开预测器（`no_correct_public_predictor`）与有不动点时存在正确公开预测器（`exists_correct_public_predictor_of_fixed_point`）。
2. **标准经典数学公理闭包层（绿色徽章，`[propext, Classical.choice, Quot.sound]`）**：涉及商类型泛分解（`Quotient.lift` / `Quotient.eq`）、有效概念类与等价关系完备格的序同构、幂集布尔子代数唯一表示、有限维线性知识子空间维数、自然数良序最小未来见证（`Nat.find`）、实对数香农条件熵分解以及有限对称群对换生成轨道分解的定理，运行于标准 Mathlib 逻辑与代数基座之上，其公理闭包严格限制在 Lean 4 标准库的三条基础公理以内，不引入任何未证特设公理（`sorryAx` 为零）。

::: {#rem-phil-appa-verification-contract .remark title="形式化声明核验与证据边界审计契约"}
在审阅下表及全书定理时，读者与评审者可依据三条硬核准则随时复核每一项结论的证据等级：第一，凡标有 `lean="..."` 的定理环境，其数学陈述中的前提条件、量词结构与结论均与所钉提交下的 Lean 4 源码签名严格对齐；第二，凡属将数学定理映射至《老子》《庄子》《论语》《墨子》或莱布尼茨、康德、黑格尔、胡塞尔、内格尔等哲学原典的比较诠释，均在各章末尾的评注（`remark`）中与纯数学结论划清边界；第三，凡属跨传统实质可通约性等尚未由形式系统闭合的前沿课题，一律使用不带 `lean` 属性的红色开放问题环境（`problem`）呈现。
:::

下表按章节顺序列出全书 12 个核心定理环境与 1 个开放问题环境、所承载的哲学与形式化主题、公理闭包等级以及形式化边界说明：

| 章节 | 书内编号条目 | 核心形式化主题与概念动力学构件 | 公理闭包与证据等级 | 形式化边界与比较哲学桥梁说明 |
| :--- | :--- | :--- | :--- | :--- |
| [第一章](ch01-origin-free-comparison.md) | [@thm-phil-ch01-no-absolute-origin-and-cut-kernel] | 传递对称群下绝对原点重构障碍（常值、无左逆、无复制）、概念切分核反射等价与 C-IRPT 商切分正规形 | Lean 内核验证（群作用与商类型基座） | 严格证明传递对称轨道上的单点绝对原点不可恢复，而四角色可判定核统一归约为商切分；诠释莱布尼茨—克拉克通信与《墨经》之“法” |
| [第一章](ch01-origin-free-comparison.md) | [@thm-phil-ch01-concept-fiber-and-universal-join] | 依值概念纤维 $\Sigma$-分解、乘积联合概念的泛最小共同精化与有效概念类—等价核序对偶 | Lean 内核验证（依值类型与完备格序同构基座） | 证明 $X \simeq \sum_{b:B}\operatorname{ConceptFiber}(q_C,b)$ 及概念精化与商核包含的反向同构；刻画《墨经》“同异交得” |
| [第二章](ch02-relations-as-entities.md) | [@thm-phil-ch02-dao-boundary-and-relative-complement] | 道名边界非空余量充要条件、视域扩张下的相对否定分解与满射读出下直像补集保持的纤维饱和判据 | Lean 内核验证（集合代数与满射原像基座） | 证明 $C \subset H \iff C \subseteq H \land (H \setminus C).\operatorname{Nonempty}$ 及非饱和混合纤维导致正反表象交叠；诠释《老子》道名边界、《齐物论》与康德界限概念 |
| [第二章](ch02-relations-as-entities.md) | [@thm-phil-ch02-observable-event-algebra-duality] | 可观测事件对读出纤维的分离判据、有效像精化与事件代数包含对偶、可观测事件布尔代数唯一幂集表示 | Lean 内核验证（布尔子代数与序同构基座） | 证明经由 $q$ 可观测的事件布尔代数唯一同构于有效实现像的幂集 $\mathcal{P}(\operatorname{Set.range} q)$ |
| [第三章](ch03-substrate-free-self-reference.md) | [@thm-phil-ch03-diagonal-landing-vs-escape] | 对角线被捕获着陆不动点、Lawvere 无不动点普遍逃逸、有不动点捕获见证与回避选择器对角逃逸 | Lean 内核验证（对角线与 Lawvere 逃逸基座；公理依赖以锁文件台账为准） | 证明自指目录被捕获必成不动点、无不动点扭转必逃逸；统一费希特自我设定与对角线超越 |
| [第三章](ch03-substrate-free-self-reference.md) | [@thm-phil-ch03-minimal-dialectical-repair-and-closure] | 精确下降排除进位见证、泛最小辩证修复 $(q, T \circ F)$、一步自闭合五重等价与常值盲目观察者粗化对照 | Lean 内核验证（概念动力学与商核精化基座） | 证明同纤维异结果进位见证构成具体反题，乘积联合给出最小辩证合题，并严格排除常值观察者的虚假闭合；会通黑格尔“扬弃”与《易传》“穷则变” |
| [第四章](ch04-spinor-spacetime-and-self-folding.md) | [@thm-phil-ch04-supervenience-zombie-and-inverted-spectrum] | 现象附随性与哲学僵尸见证排中互斥律、公共因果活跃性排除动态等价、真诚公共报告阻断颠倒光谱 | Lean 内核验证（现象报告与因果检验基座） | 证明只要感受质对公共行为具有因果活跃性或经由真诚报告编码，僵尸与颠倒光谱即被动态排除；对话查尔默斯、洛克与维特根斯坦 |
| [第四章](ch04-spinor-spacetime-and-self-folding.md) | [@thm-phil-ch04-readout-coarsening-and-joint-blind-spot] | 读出粗化单调缩减知识子空间、有限读出的知识容量等于读出取值个数、两方有界讨论下共同盲区持久性 | Lean 内核验证（线性知识子空间与联合读出基座） | 证明粗化读出不增加知识维数，且每条消息都能由双方联合读出算出的有界讨论无法消除共同盲区；连接内格尔蝙蝠之问与庄子濠梁之辩 |
| [第五章](ch05-observer-is-universe.md) | [@thm-phil-ch05-memory-witness-and-clock-depth-separation] | 记忆深度等价于最早未来分岔见证 $k^*$、外部钟表时间不决定观测精化深度、三态确定性过程无宏观分解 | Lean 内核验证（预测证书与有限反例基座） | 证明记忆面向最早未来分岔，外部钟表步数与内在精化深度解耦；会通洛克同一性、胡塞尔“滞留—前摄”与柏格森“绵延” |
| [第五章](ch05-observer-is-universe.md) | [@thm-phil-ch05-deterministic-forgetting-and-entropy-step] | 确定性遗忘的香农熵一步分解 $H(X)=H(Y)+H(X\mid Y)$、分解下完备化条件熵极小与被遗忘区分阻断后续精化 | Lean 内核验证（香农信息熵与概念精化基座） | 证明确定性粗化精确卸载纤维条件熵 $H(X\mid Y)$ 同时阻断对该区分的后续精化；提供庄子“坐忘”的双面信息论分析 |
| [第六章](ch06-causal-jet-triad-and-horizon.md) | [@thm-phil-ch06-reciprocity-role-swap-orbit-factorization] | 成对角色对换、全排列 $\operatorname{Perm}(I)$ 不变与角色轨道商分解三等价，对换生成轨道分解与镜像行动规则可读性判据 | Lean 内核验证（对称群作用与轨道商基座） | 证明成对角色换位（孔子恕道）与全角色置换不变（墨家兼爱／康德普遍法）在轨道商空间上完全等价，且施动者能否只凭自身读出执行镜像检验由一个相容条件精确刻画 |
| [第六章](ch06-causal-jet-triad-and-horizon.md) | [@thm-phil-ch06-cross-tradition-interpretation-and-common-factor] | 语境参数（准入、背景、目标）驱动诠释不动点分岔、客观断言的不变共同因子判据、公共规则下裁决一致与规则分歧持存 | Lean 内核验证（诠释不动点与公共规则基座） | 显式见证同一文本与规则下，语境参数不同的传统可分岔出不同局部不动点，而跨传统客观断言必须锚定不变共同商因子 $c_*$ |
| [终章](coda.md) | [@prob-phil-coda-cross-tradition-commensurability-horizon] | 跨传统非平凡共同因子的存在性判别准则与具身工夫实践在粗化翻译下的可通约性视界 | **开放问题（红色视界，无 `lean` 属性）** | 坦诚标定形式化比较元哲学的前沿边界：不将未闭合的跨文化生活世界可译性难题伪称为已证定理 |

---

## A.2 实时形式化统计与冻结声明索引

以下全书形式化汇总简表在构建时由工具链根据正文实际引用的冻结声明与环境实时生成，分别统计唯一 Lean 声明数、已验证定理环境（含无公理与依赖公理明细）、定义环境与开放问题条目：

::: {.stats src="summary"}
:::

除总体计数外，构建系统亦按主章粒度自动聚合每一章所引用的形式化声明与证据环境分布。核对具体命题的数学假设与适用范围时，请始终以对应章节正文中的定理陈述、证明与证据边界评注为准：

::: {.stats src="chapters"}
:::

最后，下表列出全书正文所引用的全部上游冻结声明及其源码定位索引：

::: {.stats src="declarations"}
:::
