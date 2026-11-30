# 本书库的项目规则 · Project Rules for `mmm-books`

本文件归本书库所有，模板更新不会覆盖它；仓库根级托管守则会自动引入本文件。本书库出版形式化专著与教材，目前收录四部核心双语专著：

1. **《形式化西方哲学：逻辑、知识、语言、形而上学与实践理性》**（代号 `WESTERN//PHILOSOPHY`，目录 `books/western-philosophy/`）；
2. **《观察者、自指与东西比较哲学：从概念切分、道名边界、辩证修复到主体间互惠的形式化专著》**（代号 `OMEGA//PHIL`，目录 `books/omega-philosophy/`）；
3. **《缘起、二谛、否定神学与盟约复原：比较宗教学与神学结构的 Lean 4 形式化专著》**（代号 `OMEGA//RELIG`，目录 `books/omega-religion/`）；
4. **《阴阳对合、周易超立方、干支余数与知命立命：传统玄学与术数代数的 Lean 4 形式化专著》**（代号 `OMEGA//XUAN`，目录 `books/omega-xuanxue/`）。

## 1. 读者定位与双重身份

本书库中的四部专著同时承担双重使命：

1. **证据明确的严格形式化专著**：全书正式的 `theorem`、`lemma`、`proposition` 与 `corollary` 默认对应 `the-omega-institute/trureturing` 主干（`dev` 分支）在当次校验或构建解析出的提交中已被 Lean 4 内核验证并冻结的声明；假设、定义域、类型与结论必须与 Lean 源码一致。无匹配冻结声明而源文已有证明时，按根级守则与第 4 节显式声明书面证明，由作者与评审负责，不计入 Lean 验证。
2. **自包含、直觉通透的形式化哲学、宗教学与传统术数代数教材**：面向西方古典与分析哲学研究者、东西比较哲学学者、宗教学与神学研究者、象数易学研究者，以及具备基本集合论、离散代数、模态逻辑与概率决策素养的求知读者。任何抽象代数、拓扑或逻辑结构（一阶谓词推演、拉维尔对角线不动点、模态知识算子、概念读出核与纤维、局部—全局粘合阻断、结构因果干预层级、亚历山德罗夫依赖拓扑、定义逃逸盲核、布尔超立方与有限循环群、中国剩余编码及有限视界控制策略）在引入之前，都必须先给出清晰的哲学或原典问题动机与显式有限状态手算算例，绝不把结论藏在空洞修辞或黑箱符号背后。

## 2. 文风与教学方法论

本书库采用“经典原典问题驱动 + 严格类型论与离散模型对账”的写作传统，同时严格划定“哲学／宗教／玄学诠释模型（`MODEL`）”与“形式化数学陈述（`LEAN ✓`）”的边界：

- **直接回应经典哲学、宗教学与玄学原典的核心难题**：从亚里士多德三段论、弗雷格谓词演算、盖梯尔反例、克里普克与蒯因的指称与翻译、莱布尼茨同一性、休谟与珀尔的因果层级、杜恒—蒯因非充分决定论、威廉斯与内格尔的道德运气、罗尔斯与佩蒂特的制度可争辩性，到老庄的道名边界与齐物视角、孔墨的恕道与兼爱、佛教缘起与中观二谛、唯识种子熏习、伪狄奥尼修斯否定神学、阿奎那盟约誓愿，再到《周易》太极两仪六十四卦、五行生克循环群、干支六十甲子余数编码、九宫洛书幻方对称与孟子“知命立命”的行动边界，每一章都从真实的人文与思想史核心问题出发。
- **有限状态手算对账法**：拒绝从空洞口号或未经界定的比喻出发。每一章均配以完全透明的有限状态、布尔表格、模算术或有理期望手算实例（`example`），让读者能够用纸笔逐行核验定理的前提、反例与边界条件。
- **定理盒内的绝对克制**：一切哲学诠释、宗教意象、易卦象数对位与思想史评述都只写在定理盒之外的散文评注或明确标明 `MODEL` 的定义框中。进入 `theorem / lemma / proposition / corollary` 环境内部时，语言必须纯粹、精确、无修辞夸张，逐项对齐所引 Lean 声明的前提与结论。`proof` 环境紧随定理盒之后（绝不嵌套在定理盒内）；Lean 结果用直觉透明的语言解释证明骨架，并以固定结语收束：
  - 中文：`完整证明由 Lean 内核检查。`
  - 英文：`The full proof is checked by the Lean kernel.`
- **严禁把专著写成流水账，保持正文浅层流畅**：每部专著均围绕各自的核心主线层层递进（每书顶层编号主章设为 6 章，`max_chapter_depth = 2`，`max_page_lines = 1000`），严禁按提交顺序往页末堆砌孤立的“定理—证明”清单，严禁在正文中泄露工作流或批次过程。

## 3. 中英双语受控术语表与英文版零中文铁律

中文版（`zh`）为权威版本，英文版（`en`）须自然、地道、准确，严禁逐字生硬直译。**英文版零中文硬约束**：英文版所有文件（`books/<slug>/en/**/*.md`）严禁出现任何中文汉字或中文全角标点（如 `，。；：！？、“”‘’《》【】（）`）；凡需提及中文古典术语或原词读音之处，一律使用拉丁拼音或梵文转写斜体（如 *Dào*、*Míng*、*Qíwù*、*Shù*、*Jiān'ài*、*Tàijí*、*Yīn–Yáng*、*Wǔxíng*、*Gānzhī*、*Luòshū*、*pratītyasamutpāda*、*śūnyatā*）配地道英文阐释。核心形式化概念在四部专著与双语版本之间统一采用下表译名：

| 中文术语 | 英文受控译名 | 核心逻辑与代数记号 |
| :--- | :--- | :--- |
| 概念读出与读出纤维 | concept readout and readout fiber | $q : X \to B$，$\operatorname{ConceptFiber}(q, b) = \{x \in X \mid q(x) = b\}$ |
| 概念相等核与精化偏序 | concept equality kernel and refinement preorder | $\ker(q) = \{(x,y) \mid q(x)=q(y)\}$，$\operatorname{Refines}(q_C, q_D) \iff \exists f,\; q_C = f \circ q_D$ |
| 联合读出与最小公共精化 | joint readout and least common refinement | $\operatorname{conceptJoin}(q_C, q_D) = (q_C, q_D)$，$\ker(q_C, q_D) = \ker(q_C) \cap \ker(q_D)$ |
| 拉维尔对角线逃逸与推论不动点 | Lawvere diagonal escape and consequence fixed point | $d(a) = f(g(a,a))$，$\operatorname{IsTheory}(\mathrm{Cn}, S) \iff \mathrm{Cn}(S) = S$ |
| 纤维模态知识与盖梯尔见证 | fiber modal knowledge and Gettier witness | $K_q(P) = \{x \mid \forall y,\; q(y)=q(x) \to y \in P\}$，$\operatorname{gettier}(P, e, B, J, A, a)$ |
| 定义捕获与定义逃逸盲核 | definition capture and blind kernel of definition escape | $\operatorname{defectRelation}(q, T) \cap \bigcap_{d \in \Gamma} \ker(d)$ |
| 进位见证与辩证最小修复 | carry witness and minimal dialectical repair | $q(x)=q(y) \land T(F(x)) \neq T(F(y))$，修复读出 $(q, T \circ F)$ |
| 观测—干预—反事实因果层级 | observation–intervention–counterfactual causal hierarchy | $\mathrm{CF}(M)=\mathrm{CF}(N) \Rightarrow \mathrm{Int}(M)=\mathrm{Int}(N) \Rightarrow \mathrm{Obs}(M)=\mathrm{Obs}(N)$ |
| 实验可识别性与样本对覆盖 | experimental identifiability and pairwise model cover | $\bigcap_{u \in S} \ker(e_u) \subseteq \ker(T)$ |
| 控制原则与道德运气商评估 | Control Principle and moral-luck quotient evaluation | $\operatorname{ControlPrinciple}(c, e) \iff \neg\operatorname{MoralLuckWitness}(c, e)$ |
| 角色置换不变性与轨道商分解 | role-swap invariance and role-orbit quotient factorization | $\forall \sigma \in \operatorname{Perm}(I),\; \operatorname{RoleInvariant}(A, \sigma)$ |
| 亚历山德罗夫依赖拓扑与最小支集 | Alexandrov dependency topology and minimal support | $\operatorname{upset}(R, x)$，$\operatorname{HitsEveryMinimalProofSupport}$ |
| 原子否定刚性与对合轨道横截 | atomic negation rigidity and involution orbit transversal | $\operatorname{AtomicNegation}(X) \implies X \simeq \mathrm{Bool}$，$\operatorname{OrbitTransversal}(J, S)$ |
| 五行循环群与干支中国剩余双射 | Five Phases cyclic group and sexagenary CRT bijection | $g(x)=x+1,\; k(x)=x+2 \pmod 5$，$\mathbb{Z}_{60} \cong \mathbb{Z}_5 \times \mathbb{Z}_{12}$ |

## 4. 认识论诚实契约与证据分层

全书库对每一条数学、逻辑、哲学、宗教与玄学论断实行严格的分层标注，严禁越级包装：

1. **第一层：Lean 内核验证定理（绿色 `LEAN ✓` / 蓝色 `LEAN ✓ · 无公理`）**  
   使用 `theorem`、`lemma`、`proposition`、`corollary` 环境的条目默认通过 `lean="<GID>"` 指向 `trureturing@dev` 所钉提交中已冻结且 `kind = "theorem"` 的声明；官方锁文件记录 `declarations[].axioms = []` 的条目由构建授予蓝色 `LEAN ✓ · 无公理` 徽章。正文中不为未经 Lean 验证的论断手写“已验证”或勾选符号。
2. **第二层：文献结果与严谨手工推导（`文献结果` / `手工推导` / `NUM`）**  
   数学、逻辑学、哲学史、宗教学与易学文献中的经典结论在 `remark` 或正文中明确标注 `文献结果，未在本书形式化` / `Literature result, not formalized in this book`。由多条冻结声明结合初等代数或有限算术导出的步骤标注 `手工推导`，具体整数、有理数或有限表复算标注 `NUM`。严禁在书中引用上游内部理论草稿仓作为文献来源。
3. **第三层：跨学科哲学、宗教学与术数建构模型（`MODEL`）**\
   将一阶逻辑、模态与动态知识算子、概念读出核与纤维、结构因果模型、依赖拓扑、定义逃逸代数、有限循环群及布尔超立方映射至哲学传统、宗教教义结构与古典玄学象数的跨学科综合命题，一律显式标注为 **`MODEL`（模型诠释）**，不与纯数学定理混淆。
4. **第四层：开放问题与猜想（红色 `OPEN`）**  
   凡尚未解决的形式化哲学、跨传统可通约性、救赎实践与符号过拟合边界问题，一律使用 `conjecture` 或 `problem` 环境，严禁附加 `lean` 属性。

## 5. 数学排版与零模型标识铁律

- **数学宏规范**：行内公式用 `$...$`，独立公式块用单独成行且前后留空的 `$$...$$`，多行推导用 `\begin{aligned} ... \end{aligned}`。禁用 `\(`、`\[` 定界符；`\mathcal` 仅用于大写拉丁字母；定尺寸命令 `\bigl`、`\bigr` 仅用于括号，不用 `a\big/b`。
- **零模型标识（正式出版物）**：所有正式出版物文件（`books/**`、`site.toml`、`PROJECT.md`、根级 `README.md`）中，严禁出现任何语言模型、智能体或自动生成工具的名称与标识。
