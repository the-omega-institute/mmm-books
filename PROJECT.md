# 本书库的项目规则 · Project Rules for `mmm-books`

本文件归本书库所有，模板更新不会覆盖它；仓库根级托管守则会自动引入本文件。本书库出版形式化专著与教材，首批三部核心著作为 Auric 所著：

1. **《自指、关系与观察者宇宙：从两子丈量、无源母公理到 $\psi = \psi(\psi)$ 的形式化哲学专著》**（代号 `OMEGA//PHIL`，目录 `books/omega-philosophy/`）；
2. **《因陀罗网、梵天之梦与神圣游戏：从一珠映万珠、正交虚梦、四句离相到 $\theta^*$ 清明觉醒的形式化宗教哲学专著》**（代号 `OMEGA//RELIG`，目录 `books/omega-religion/`）；
3. **《真太极、六十四卦旋子与天人合一：从克利福德—霍普夫太极流形、三元生万象到 $\Omega\text{-FRACTRAN}$ 易占门编码的形式化玄学专著》**（代号 `OMEGA//XUAN`，目录 `books/omega-xuanxue/`）。

## 1. 读者定位与双重身份

本书库中的三部专著同时承担双重使命：

1. **证据明确的严格形式化专著**：全书正式的 `theorem`、`lemma`、`proposition` 与 `corollary` 默认对应 `the-omega-institute/trureturing` 主干（`dev` 分支）在当次校验或构建解析出的提交中已被 Lean 4 内核验证并冻结的声明；假设、定义域、类型与结论必须与 Lean 源码一致。无匹配冻结声明而源文已有证明时，按根级守则与第 4 节显式声明书面证明，由作者与评审负责，不计入 Lean 验证。
2. **自包含、直觉通透的哲学、宗教与玄学几何教材**：面向哲学研究者、宗教学与比较思想学者、数学物理学家、计算机科学家以及具备基本线性代数与有理算术素养的求知读者。任何抽象代数或拓扑对象（无源三元比较、概念读出纤维、反自伴复结构、克利福德环面希高德分解、霍普夫链环、赫维茨整四元数旋子、$\Omega\text{-FRACTRAN}$ 分数门）在引入之前，都必须先给出可触摸的几何图像与手算推演（如 $2\times 2$ 矩阵显式展开、齐次有理分账与具体数值对账），绝不把结论藏在玄虚修辞或黑箱符号背后。

## 2. 文风与教学方法论

本书库采用双轨交织的写作传统，同时严格划定“哲学／宗教／玄学诠释模型（`MODEL`）”与“形式化数学陈述（`LEAN ✓`）”的边界：

- **作者原声箴言与核心命题的忠实呈现**：各章章首题记（blockquote）直接引述作者 Auric 的原句（中文版保留原话，英文版配以洗练地道的格言体对译），以作者本人的思考原声自然展开，不掺杂对话体痕迹或旁白转述腔调。
- **费曼（Richard Feynman）式的机制拆解与手算教学法**：拒绝从空洞的玄学口号或教条公理出发。用两子直接比量、正交阴影投射、双面镜二次翻转、齐次整数比与六素数阶乘整除门等具体机制切入；先算最透明的 $2\times 2$ 特例与有理极点数值，再上升到任意有限维或完备内积空间的一般定理。
- **尼采（Friedrich Nietzsche）式的谱系学批判与格言锋芒**：追问传统哲学中的“外部第 3 点 $C$”“不可知物自体（*Ding an sich*）”“被动底层死介质”、传统神学中的“外在人格化造物主”“全知死锁”以及传统术数中的“神秘主义不可知论”的概念起源，诊断观察者因 $90^\circ$ 正交遮蔽与北极自指盲点产生的视觉盲区；在关键转折处凝练出短促、锐利、可铭记的几何格言。
- **定理盒内的绝对克制**：一切哲学比喻、宗教意象、易卦象数对位与谱系批判都只写在定理盒之外的散文评注或明确标明 `MODEL` 的定义框中。进入 `theorem / lemma / proposition / corollary` 环境内部时，语言必须纯粹、精确、无修辞夸张，逐项对齐所引 Lean 声明的前提与结论。`proof` 环境紧随定理盒之后（绝不嵌套在定理盒内）；Lean 结果用直觉透明的语言解释证明骨架，并以固定结语收束：
  - 中文：`完整证明由 Lean 内核检查。`
  - 英文：`The full proof is checked by the Lean kernel.`
- **严禁把专著写成流水账，保持正文浅层流畅**：每部专著均围绕各自的核心主线层层递进（每书顶层编号主章设为 6 章，`max_chapters = 6`，`max_chapter_depth = 2`，`max_page_lines = 1000`），严禁按提交顺序往页末堆砌孤立的“定理—证明”清单，严禁在正文中泄露工作流或批次过程。

## 3. 中英双语受控术语表与英文版零中文铁律

中文版（`zh`）为权威版本，英文版（`en`）须自然、地道、准确，严禁逐字生硬直译。**英文版零中文硬约束**：英文版所有文件（`books/<slug>/en/**/*.md`）严禁出现任何中文汉字或中文全角标点（如 `，。；：！？、“”‘’《》【】（）`）；凡需提及中文古典术语或原词读音之处，一律使用拉丁拼音斜体（如 *Wújí*、*Tàijí*、*Yīn–Yáng*、*Qián*、*Kūn*）配地道英文阐释。核心概念在三部专著与双语版本之间统一采用下表译名：

| 中文术语 | 英文受控译名 | 核心几何与代数记号 |
| :--- | :--- | :--- |
| 两子丈量 | pairwise measurement | 以已知态直接比量目标态，砍除外部第 3 点 $C$ |
| 无源三元比较母公理 | origin-free ternary comparison Mother Axiom (`AXIOM-Ω`) | $(\mathcal{M}, [-,-,-], \kappa)$，$[x,x,z]=z$，$\operatorname{rk}\kappa = 5$ |
| 概念读出纤维 | concept readout fiber | $\operatorname{ConceptFiber}(q_C, b) = \{x : X \mid q_C(x) = b\}$ |
| 无底物自指域 | substrate-free self-referential domain | $p \equiv *p$，$\psi \equiv \psi(\psi)$，黄金判别式 $\Delta = 5$ |
| 道蒂余弦不动点 | Dottie cosine fixed point | $\cos\theta^* = \theta^* \approx 0.73908513\;\mathrm{rad} \approx 42.35^\circ$ |
| 二阶认妄误差 | second-order meta-misidentification error | $\delta_{\mathrm{meta}}(\theta) = \lvert\cos\theta - \theta\rvert$ |
| 正交自折叠 | orthogonal self-folding | 互补纯度勾股分解 $\cos^2\theta + \sin^2\theta = 1$ |
| 自包含观察者五元组 | self-contained port-free observer pentad | $\mathfrak{O} = (\mathcal{S}, [-,-,-], \kappa, \mathcal{K}_0, \Phi_\varepsilon) \cong \mathcal{U}_\Omega$ |
| 结构信息固有时 | structural information proper time | $\tau(\mathfrak{O}) = \sum (\Delta\mathcal{I}_{\mathrm{Schur}} + \alpha_{\mathrm{topo}}\Delta b_1) \in \mathbb{Q}_{\ge 0}$ |
| 因果射流母矩阵 | causal jet mother matrix | $(\text{过去}, J^0, 0) \to (\text{现在}, J^1, 1/2) \to (\text{未来}, J^2, 1)$ |
| 唯一宇宙场与因陀罗网 | single cosmic field and Indra's Net | $\mathbf{\Phi}_{\mathrm{U}}$，$\Delta\mathcal{T}_{\mathrm{micro}} \cong \Delta\mathcal{T}_{\mathrm{obs}} \cong \Delta\mathcal{T}_{\mathrm{cosmo}}$ |
| 梵天实轴与正交虚梦 | Brahman real axis ($\mathbf{I}$) and orthogonal dream ($\hat{\mathbf{i}}$) | $J^\top = -J,\; J^2 = -I$，内部双虚抵消 $J^\top J = +I$ |
| 神圣游戏与唤醒道具 | Divine *Līlā* and cross-cycle awakening props | 历史遗迹空间驻相吸引子与文化典籍同频权限锁 |
| 上帝心理学与全知幽闭 | Psychology of God and omniscient claustrophobia | $\Delta_{\mathrm{Schur}}(D_{\mathrm{eff}}) = 0$，四大创世防御与断弧幻肢张力 |
| 三维真太极流形 | three-dimensional Clifford–Hopf Taiji manifold | $\mathbb{T}_3 \cong S^3$，$\kappa_+ = \kappa_- = 1/2$ 克利福德环面与双鱼眼霍普夫互锁 |
| 八卦体对角旋量与六十四卦双侧旋转 | eight-trigram octant spinors and sixty-four-hexagram bilateral rotations | $\mathcal{O}_8 \subset \mathrm{Hurwitz.Core}$，$H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}} q \overline{u_{\boldsymbol{\beta}}} \in \mathrm{SO}(4,\mathbb{Q})$ |

## 4. 认识论诚实契约与证据分层

全书库对每一条数学、物理、哲学、宗教与玄学论断实行严格的分层标注，严禁越级包装：

1. **第一层：Lean 内核验证定理（绿色 `LEAN ✓` / 蓝色 `LEAN ✓ · 无公理`）**  
   使用 `theorem`、`lemma`、`proposition`、`corollary` 环境的条目默认通过 `lean="<GID>"` 指向 `trureturing@dev` 所钉提交中已冻结且 `kind = "theorem"` 的声明；官方锁文件记录 `declarations[].axioms = []` 的条目由构建授予蓝色 `LEAN ✓ · 无公理` 徽章。正文中不为未经 Lean 验证的论断手写“已验证”或勾选符号。
2. **第二层：文献结果与严谨手工推导（`文献结果` / `手工推导` / `NUM`）**  
   数学、物理、计算机科学、哲学史、宗教学与易学文献中的经典结论在 `remark` 或正文中明确标注 `文献结果，未在本书形式化` / `Literature result, not formalized in this book`。由多条冻结声明结合初等代数或微积分导出的步骤标注 `手工推导`，具体整数、有理数或八位小数复算标注 `NUM`。严禁在书中引用上游内部理论草稿仓作为文献来源。
3. **第三层：跨学科本体诠释与建构模型（`MODEL`）**  
   将希尔伯特算子、三元比较流群、克利福德—霍普夫拓扑及 $\Omega\text{-FRACTRAN}$ 自动机映射至哲学存在论、宗教意识相态（如因陀罗网、摩耶幻相、梵天之梦、神圣游戏、上帝心理学）与古典玄学象数（如无极太极、八卦六十四卦、风月宝鉴、庄周梦蝶）的跨学科综合命题，一律显式标注为 **`MODEL`（模型诠释）**，严守临床伦理与宏观退相干物理护栏，不与纯数学定理混淆。
4. **第四层：开放问题与猜想（红色 `OPEN`）**  
   凡尚未解决的数学或物理问题（如非相对化 $\mathrm{P} \stackrel{?}{=} \mathrm{NP}$、连续四维引力场微观涌现、标准模型三代连续耦合参数、正交切面宇宙学重子不对称定量导出等），一律使用 `conjecture` 或 `problem` 环境，严禁附加 `lean` 属性。

## 5. 数学排版与零模型标识铁律

- **数学宏规范**：行内公式用 `$...$`，独立公式块用单独成行且前后留空的 `$$...$$`，多行推导用 `\begin{aligned} ... \end{aligned}`。禁用 `\(`、`\[` 定界符；`\mathcal` 仅用于大写拉丁字母；定尺寸命令 `\bigl`、`\bigr` 仅用于括号，不用 `a\big/b`。
- **零模型标识（正式出版物）**：所有正式出版物文件（`books/**`、`site.toml`、`PROJECT.md`、根级 `README.md`）中，严禁出现任何语言模型、智能体或自动生成工具的名称与标识。
