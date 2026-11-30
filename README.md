# MMM 书库 · MMM Books

**显式区分 Lean 内核验证、文献与手工论证、模型诠释（`MODEL`）与开放问题（`OPEN`）的西方哲学、东西比较哲学、宗教学与传统玄学形式化双语专著书库。**\
*Bilingual formalized monographs on Western Philosophy, Comparative Philosophy, Religion, and Classical Chinese Metaphysics that rigorously distinguish Lean kernel verification, literature and hand derivations, model interpretations (`MODEL`), and open problems (`OPEN`).*

本书库中的每一部专著均明确声明形式结论的证据：Lean 验证定理按全局标识符（GID）绑定至 [trureturing](https://github.com/the-omega-institute/trureturing) 的 `dev` 分支中已经 Lean 4 内核验证并冻结的声明（其中官方公理闭包为空集的零公理声明获授蓝色 `LEAN ✓ · 无公理` 徽章）；哲学、宗教学与古典玄学的跨学科概念建模显式标定为 `MODEL`；未解理论前沿标定为红色 `OPEN`。同一份中英双语源码同步导出为在线 HTML（构建期 KaTeX 渲染与源码永久链接）、PDF（深色屏幕版、白底印刷版与 A4 单栏学术预印本）及兼容 Apple Books 的 EPUB 3。

Every formal theorem in this library declares its evidence: Lean-verified results bind by global identifier (GID) to declarations checked by the Lean 4 kernel and frozen on the `dev` branch of [trureturing](https://github.com/the-omega-institute/trureturing) (with zero-axiom declarations receiving the blue `LEAN ✓ · Axiom-Free` badge); philosophical, religious, and metaphysical conceptual models are explicitly labeled `MODEL`; unresolved theoretical frontiers are marked as red `OPEN` problems. A single bilingual Chinese–English source exports to online HTML, screen/print/academic-preprint PDFs, and MathML-enabled EPUB 3.

提交 Issue、PR 和创建工作分支前，请阅读 [贡献与协作规范](CONTRIBUTING.md) 与 [项目规则](PROJECT.md)。

---

## 在编四部专著 · Featured Monographs

### 1. 西方哲学卷：《形式化西方哲学：逻辑、知识、语言、形而上学与实践理性》
***Formalized Western Philosophy: Logic, Epistemology, Language, Metaphysics, and Practical Reason***

- **代号 / Code**：`WESTERN//PHILOSOPHY`
- **路径 / Path**：[`books/western-philosophy/`](books/western-philosophy/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：两卷六章 + 终章 + 附录 A/B
  - **第一卷 逻辑、知识与语言：形式基础与分析传统**：第一章《逻辑与基础：从亚里士多德三段论、弗雷格谓词演算到集合论与对角线否定》；第二章《知识论与信念修正：盖梯尔反例、模态知识算子、有界理性与公共宣告》；第三章《语言、指称与解释：命名图谱、诠释循环、定义逃逸与问答语用学》。
  - **第二卷 形而上学、科学与实践理性：存在、因果与规范秩序**：第四章《形而上学、同一性与因果：不可分辨者同一、操作本体论、局部粘合与反事实干预》；第五章《科学哲学与实验：关键实验、非充分决定论、充分统计量与外部效度可迁移性》；第六章《伦理学、行动与政治哲学：实践推理、道德运气、角色对称、权利与制度可争辩性》。

### 2. 比较哲学卷：《观察者、自指与东西比较哲学：从概念切分、道名边界、辩证修复到主体间互惠的形式化专著》
***Observers, Self-Reference, and Comparative Philosophy: A Formalized Monograph from Conceptual Cuts, Dao-Name Boundaries, and Dialectical Repair to Intersubjective Reciprocity***

- **代号 / Code**：`OMEGA//PHIL`
- **路径 / Path**：[`books/omega-philosophy/`](books/omega-philosophy/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 视角、概念切分与道名边界**：第一章《参照、比较与概念切分：相对位置、四角色核与观察边界》；第二章《道可道与名可名：老子道名边界、庄子齐物视角与相对否定扩张》。
  - **第二卷 自指、辩证综合与第一人称意识**：第三章《自指、不动点与辩证最小修复：从对角线逃逸到无进位下降与辩证综合》；第四章《第一人称、感受质与他心问题：现象附随性、公共因果判据与读出粗化》。
  - **第三卷 记忆、经验时间与跨传统普遍价值**：第五章《记忆、遗忘与经验时间：最早未来见证、钟表时间与精化深度的分离》；第六章《恕道、墨家兼爱与跨传统普遍价值：角色置换轨道分解与比较元哲学》。

### 3. 宗教卷：《缘起、二谛、否定神学与盟约复原：比较宗教学与神学结构的 Lean 4 形式化专著》
***Dependent Origination, Two Truths, Apophatic Theology, and Covenantal Restoration: A Lean 4 Formalized Monograph on Comparative Religion and Theology***

- **代号 / Code**：`OMEGA//RELIG`
- **路径 / Path**：[`books/omega-religion/`](books/omega-religion/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 缘起法界与中观二谛：依赖拓扑与依待施设**：第一章《缘起法界与华严因陀罗网：依赖拓扑、有限支集实现与局部粘合阻断》；第二章《中观二谛与依待施设：概念相对同一、操作不可分辨性与双层读出》。
  - **第二卷 唯识熏习与否定神学：轨迹移位与言诠边界**：第三章《醒梦四相与唯识种子熏习：轨迹移位、前驱周期链与相干记录恢复》；第四章《否定神学与不可言说性：伪狄奥尼修斯、定义逃逸盲核与结构化否定链》。
  - **第三卷 盟约信靠与末世复原：契约精化与神义论结构**：第五章《盟约、誓愿与见证信靠：契约精化、未来义务不完备性与认知信任复合》；第六章《神义论、补偿与末世复原：同一性复原与功能补偿的不对称、目标闭包与诠释多重性》。

### 4. 玄学卷：《阴阳对合、周易超立方、干支余数与知命立命：传统玄学与术数代数的 Lean 4 形式化专著》
***Yin–Yang Involution, the Yijing Hypercube, Sexagenary Residues, and Fate versus Agency: A Lean 4 Formalized Monograph on Classical Chinese Metaphysics and Symbolic Algebra***

- **代号 / Code**：`OMEGA//XUAN`
- **路径 / Path**：[`books/omega-xuanxue/`](books/omega-xuanxue/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 太极、两仪与周易超立方：对合逻辑与布尔组合学**：第一章《太极与两仪：原子否定刚性、布尔对合可观测量与阴阳轨道横截》；第二章《四象、八卦与六十四卦：布尔超立方、变爻汉明壳层与异或三角形可逆映射》。
  - **第二卷 五行生克与干支历法：有限循环群与中国剩余编码**：第三章《五行生克与循环群代数：五阶循环置换、群阶素因子剥离与幂映射分离》；第四章《天干地支与六十甲子历法：斜积最小周期定律、中国剩余双射与余数抹除恢复判据》。
  - **第三卷 九宫洛书与知命立命：环面组合与控制边界下的能动性**：第五章《九宫洛书、环面铺砖与进位亏量：三阶幻方对称、矩形环面最大公约数下降与三值进位亏量》；第六章《命理窗口与知命立命：有限未来窗口最小充分性、同预测异最优决策与控制边界下的主体能动性》。

---

## 本地校验与构建 · Local Verification & Build

```bash
./tbook doctor
./tbook pin --refresh
./tbook check
./tbook build html site
```

详见 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)、[docs/AUTHORING.md](docs/AUTHORING.md) 与 [docs/VERIFICATION.md](docs/VERIFICATION.md)。

## 许可协议 · License

- 书库构建框架与工具代码采用 `Apache-2.0` 许可协议发布（见 [LICENSE](LICENSE)）。
- 四部专著文本按 `CC-BY-4.0` 许可协议发布（声明于各书 `book.toml`）。
