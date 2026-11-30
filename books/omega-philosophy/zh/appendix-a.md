# 附录 A 形式化哲学核心声明与公理边界索引

本附录汇集《自指、关系与观察者宇宙》全书六章所锚定的形式化定理体系、公理闭包分级与各章证据边界，并通过编译期自动生成的统计视图呈现全书的形式化覆盖结构。

## A.1 分章冻结声明与公理依赖总览

在本书的形式化验证架构中，每一条带有 `lean="..."` 属性的定理环境均对应上游形式化仓库在当前所钉提交（`[{commit}](trureturing:)`）下经 Lean 4 内核类型检查并冻结的 `theorem` 声明。按照底层证明所依赖的公理闭包（axiom closure），全书引用的形式化声明分为两个严格层级：

1. **零公理纯构造／`strict_omega` 层（空公理闭包 `axioms = []`）**：证明完全由类型论定义展开、项归约、整数比交叉相乘或有限可判定归纳完成，不依赖命题外延（`propext`）、商类型公理（`Quot.sound`）或经典选择公理（`Classical.choice`）。其中包括：
   - [第三章](ch03-substrate-free-self-reference.md)的对角线着陆不动点定理（`diagonal_landing_fixed`）与 Lawvere 自应用逃逸与捕获四联包定理（`self_application_fragment_package`）；
   - [第四章](ch04-spinor-spacetime-and-self-folding.md)的上下文参数驱动解释不动点分岔定理（`context_parameters_can_select_distinct_fixed_points`）与客观断言不变公共因子判据（`objective_claim_requires_invariant_common_factor`）；
   - [第五章](ch05-observer-is-universe.md)在 `OmegaInit` / `OmegaMath` 严格零公理内核（`strict_omega`）下验证的有理圆周曲率与展度归一闭合定理（`kappa_add_spread_eq_one`）及 Cayley 射影对径极点闭合定理（`cayley_antipodal_closure`）。
2. **标准经典数学公理闭包层（`[propext, Classical.choice, Quot.sound]`）**：涉及实／复内积空间完备投影、紧拓扑流形维数下界、单位四元数三维球面 $S^3(1)$ 同构、黄金分割实数编码线、幂级数收敛半径、有限维矩阵 Schur 补与 Krylov 子空间维数以及完备 Riemann $\xi$ 函数的定理，运行于标准 Mathlib 拓扑与分析基座之上，其公理闭包仅限于 Lean 4 标准库的三条基础公理，不引入任何未证物理假设或特设自定义公理（`sorryAx` 为零）。

下表按章节顺序列出全书核心定理与开放问题环境、所承载的哲学主题、公理闭包等级以及形式化结论与哲学诠释之间的精确边界：

| 章节 | 书内编号条目 | 核心形式化主题与代数／拓扑构件 | 公理闭包与证据等级 | 形式化边界与哲学桥梁说明 |
| :--- | :--- | :--- | :--- | :--- |
| [第一章](ch01-origin-free-comparison.md) | [@thm-phil-ch01-ternary-group-and-rank-five] | 无源三元比较局部群还原 $x \cdot_o y^{-1} \cdot_o z$、基变换双射、非交换流形维数下界 $d \ge 3$ 与 Gram 特征秩下界 $r \ge 5$ | Lean 内核验证（标准拓扑与李群基座） | 严格证明任意内部点可充当局部群单位元及 $(d,r) \ge (3,5)$ 刚性下界；“砍掉外部第 3 点 $C$”为基于该群还原的认识论命题 |
| [第一章](ch01-origin-free-comparison.md) | [@thm-phil-ch01-quaternion-isomorphism-and-completion] | 单位四元数球面 $S^3(1)$ 弦距公式、条件性同构定理、稠密子群判据与有理球面子群不完备反例 | Lean 内核验证（标准度量与拓扑群基座） | 证明在非交换、链连通、触零、特征秩 $5$ 与读出完备五项前提下唯一同构于 $S^3(1)$，且可数稠密子群提供不完备反例 |
| [第二章](ch02-relations-as-entities.md) | [@thm-phil-ch02-concept-fiber-and-partition-kernel] | 依值概念纤维 $\Sigma$-分解、划分拓扑不可分核、未来期望词正交残差 $V_{\mathrm{vis}}^{\perp}$ 与纯态单位 Gram 重叠同一律 | Lean 内核验证（依值类型论与内积空间基座） | 证明不可分性等价于同一读出核或正交补残差；将康德“物自体”解构为相对于单一有限概念刀的纤维内余量 |
| [第二章](ch02-relations-as-entities.md) | [@thm-phil-ch02-zeckendorf-thread-and-automaton] | 二元禁邻（禁 `11`）部分自动机合法字判据与黄金分割 Zeckendorf 全层级实数编码线单射定理 | Lean 内核验证（自动机与阿基米德实数基座） | 证明 $\lfloor \varphi^n x \rfloor_+$ 的典范 Zeckendorf 编码序列唯一锁定非负实数 $x \in \mathbb{R}_{\ge 0}$，兑现“无刀则无晶” |
| [第三章](ch03-substrate-free-self-reference.md) | [@thm-phil-ch03-diagonal-escape-and-four-fates] | 对角线着陆不动点、递归页表自指槽任意深度走步（$p \equiv *p$）与 16 个二元分式矩阵的黄金四命运分类（$\Delta = 5$） | Lean 内核验证（其中 `diagonal_landing_fixed` 为**零公理** `[]`） | 证明递归自指槽不崩塌且 $\operatorname{GL}_2(\mathbb{F}_2)$ 中唯一活命运家族锁定于黄金分割 $\varphi$；消解“算子—死底物”二元分立 |
| [第三章](ch03-substrate-free-self-reference.md) | [@thm-phil-ch03-lawvere-escape-and-dottie-fixed-point] | Lawvere 无不动点逃逸四联包、完备解码目录拓扑分离赤字非空与道蒂余弦不动点 $\cos\theta^* = \theta^*$ 有理逆级数收敛 | Lean 内核验证（其中 `self_application_fragment_package` 为**零公理** `[]`） | 严格区分无不动点否定扭转的必然逃逸与连续余弦自指的唯一不动点 $\theta^* \in (0,1)$ |
| [第四章](ch04-spinor-spacetime-and-self-folding.md) | [@thm-phil-ch04-double-cover-no-section-and-lift] | 圆周平方双覆叠 $z \mapsto z^2$ 无连续全局截面阻碍、连续路径唯一初值提升与单圈 $360^\circ$ 回路 $1 \mapsto -1$ 翻叶 | Lean 内核验证（代数拓扑覆叠映射基座） | 证明底空间瞬时读数无法连续单值还原覆叠态且 $360^\circ$ 翻转叶号；与四维物理旋量时空的对应由 Fierz 双线性模型桥接 |
| [第四章](ch04-spinor-spacetime-and-self-folding.md) | [@thm-phil-ch04-folding-pythagoras-and-common-factor] | 互补上下文概率毕达哥拉斯分裂、反伴随酉算子与平衡相对复结构 $J^2 = -I$、上下文不动点分岔与客观公共因子 | Lean 内核验证（后两项概念不动点定理为**零公理** `[]`） | 证明可见投影与正交余量守恒分解及 $90^\circ$ 复结构平方反演；以正交余量 $\sin^2\theta > 0$ 与不变公共因子批驳唯我论与机械论 |
| [第五章](ch05-observer-is-universe.md) | [@thm-phil-ch05-schur-krylov-and-betti-time] | Schur 补分块二次型极小值、可观测 Krylov 记忆塔严格增长上界与一旦稳定即永久停滞、有限多图锚定相位环面分类 | Lean 内核验证（复矩阵、线性算子与拓扑群基座） | 为结构固有时 $\tau(\mathfrak{O})$ 的两个齿轮（Schur—Krylov 维数增长与 Betti 环路秩 $c = m+1-n$）及“同义反复零时间”提供严格数学证明 |
| [第五章](ch05-observer-is-universe.md) | [@thm-phil-ch05-orthogonal-split-and-circle-closure] | 闭子空间正交补投影完备恒等式、有限层单位正交逃逸向量、有理圆周 $\kappa + \operatorname{spread} \equiv 1$ 与 Cayley 对径极点闭合 | Lean 内核验证（后两项圆周定理具**零公理 `strict_omega`** 证据） | 证明正交余量非零时必有距离为 $1$ 的单位逃逸向量，以及射影极点 $[1:0]$ 处无 $\infty$ 闭合，支撑静止画布与有理 Cayley 时钟模型 |
| [第六章](ch06-causal-jet-triad-and-horizon.md) | [@thm-phil-ch06-jet-triad-and-critical-midline] | 有限记录未读捏合幂等性、命名生成树一阶根相位传输、累积矢高 $\alpha = 1/2$ 三分相变、Cayley 临界中线与完备 $\xi$ 反射对称 | Lean 内核验证（矩阵条件化、渐近分析与解析数论基座） | 锚定 $0 \cdot \nicefrac{1}{2} \cdot 1$ 因果射流母矩阵的过去幂等性、现在 $1/2$ 临界中线与 $0 \leftrightarrow 1$ 端点对称（$\xi(0)=\xi(1)=1/2$） |
| [第六章](ch06-causal-jet-triad-and-horizon.md) | [@thm-phil-ch06-retrospective-copy-and-lookup-bound] | 全表拷贝事后零损失、记录级非预期性处处失效、事后零损失不保前瞻正收益与查表编译器复杂度上界 | Lean 内核验证（概念裁决与可计算性描述复杂度基座） | 证明把历史数据硬编码进查表程序虽能取得事后零损失，却必然违反非预期因果律，划清过去查表与未来预测的界限 |
| [第六章](ch06-causal-jet-triad-and-horizon.md) | [@prob-phil-ch06-unrelativized-p-vs-np-horizon] | 越过相对化、自然证明与代数化屏障的无神谕 $P$ vs $NP$ 判定与非预期前瞻复杂度定量下界 | **开放问题（红色视界，无 `lean` 属性）** | 诚实标定人类尚未解决的复杂性边界：追寻压缩是观察者的方法论方向，但绝不将未完视界伪称或夸大为已证定理 |

## A.2 实时形式化统计

以下全书形式化汇总简表在构建时由工具链根据正文实际引用的冻结声明与环境实时生成，分别统计唯一 Lean 声明数、已验证定理环境、定义环境与开放问题条目：

::: {.stats src="summary"}
:::

除总体计数外，构建系统亦按主章粒度自动聚合每一章所引用的形式化声明与证据环境分布。核对具体命题的数学假设与适用范围时，请始终以对应章节正文中的定理陈述、证明与证据边界注记为准：

::: {.stats src="chapters"}
:::
