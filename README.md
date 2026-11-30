# MMM 书库 · MMM Books

**显式区分 Lean 内核验证、文献与手工论证、模型诠释（`MODEL`）与开放问题（`OPEN`）的哲学、宗教与玄学形式化双语专著书库。**  
*Bilingual formalized monographs on Philosophy, Religion, and Metaphysics that rigorously distinguish Lean kernel verification, literature and hand derivations, model interpretations (`MODEL`), and open problems (`OPEN`).*

本书库中的每一部专著均明确声明形式结论的证据：Lean 验证定理按全局标识符（GID）绑定至 [trureturing](https://github.com/the-omega-institute/trureturing) 的 `dev` 分支中已经 Lean 4 内核验证并冻结的声明（其中官方公理闭包为空集的零公理声明获授蓝色 `LEAN ✓ · 无公理` 徽章）；哲学、宗教与古典玄学的跨学科本体综合显式标定为 `MODEL`；未解科学前沿标定为红色 `OPEN`。同一份中英双语源码同步导出为在线 HTML（构建期 KaTeX 渲染与源码永久链接）、PDF（深色屏幕版、白底印刷版与 A4 单栏学术预印本）及兼容 Apple Books 的 EPUB 3。

Every formal theorem in this library declares its evidence: Lean-verified results bind by global identifier (GID) to declarations checked by the Lean 4 kernel and frozen on the `dev` branch of [trureturing](https://github.com/the-omega-institute/trureturing) (with zero-axiom declarations receiving the blue `LEAN ✓ · Axiom-Free` badge); cross-disciplinary philosophical, religious, and metaphysical syntheses are explicitly labeled `MODEL`; unresolved scientific frontiers are marked as red `OPEN` problems. A single bilingual Chinese–English source exports to online HTML, screen/print/academic-preprint PDFs, and MathML-enabled EPUB 3.

提交 Issue、PR 和创建工作分支前，请阅读 [贡献与协作规范](CONTRIBUTING.md) 与 [项目规则](PROJECT.md)。

---

## 在编三部曲 · Featured Trilogy

### 1. 哲学卷：《自指、关系与观察者宇宙：从两子丈量、无源母公理到 $\psi = \psi(\psi)$ 的形式化哲学专著》
***Self-Reference, Relational Ontology, and the Observer Universe: A Formalized Philosophical Monograph from Pairwise Measurement and AXIOM-Ω to $\psi = \psi(\psi)$***

- **作者 / Author**：Auric
- **代号 / Code**：`OMEGA//PHIL`
- **路径 / Path**：[`books/omega-philosophy/`](books/omega-philosophy/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 破妄与立基：无源比较与关系实体**：第一章《砍掉第 3 点 C：两子丈量与无源母公理 AXIOM-Ω》；第二章《终结物自体：关系即实体、概念读出纤维与外延商核》。
  - **第二卷 自指与织空：无底物不动点与旋量自折叠**：第三章《无底物自指域：从 $p \equiv *p$、黄金四命运到道蒂不动点》；第四章《旋量织空与正交自折叠：$720^\circ$ 单侧双覆叠与破除唯我论》。
  - **第三卷 归元与视界：观察者即宇宙与因果射流母矩阵**：第五章《观察者即宇宙：零外部端口五元组、结构信息固有时与静止画布》；第六章《过去·现在·未来 $0 \cdot 1/2 \cdot 1$ 因果射流母矩阵与未完成复杂性视界》。

### 2. 宗教卷：《因陀罗网、梵天之梦与神圣游戏：从一珠映万珠、正交虚梦、四句离相到 $\theta^*$ 清明觉醒的形式化宗教哲学专著》
***Indra's Net, Dream of Brahman, and Divine Lila: A Formalized Monograph on Religious Ontology from Mutual Reflection and Orthogonal Dreams to Lucid Integration***

- **作者 / Author**：Auric
- **代号 / Code**：`OMEGA//RELIG`
- **路径 / Path**：[`books/omega-religion/`](books/omega-religion/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 法界与显相：唯一宇宙场、因陀罗网与摩耶误差**：第一章《唯一宇宙场与华严因陀罗网：单粒子八度闭合与一珠映万珠》；第二章《唯一点场自观测误差与摩耶显影：零误差寂静与静态—动态二分》。
  - **第二卷 梵梦与业果：正交虚空间、四位意识相态与夜间量子擦除**：第三章《梵天实轴（$\mathbf{I}$）与正交虚梦（$\hat{\mathbf{i}}$）：内部双虚抵消与〈蛙氏奥义书〉四相》；第四章《业力记录、末那识执念与夜间量子擦除：从捏合退相干到联合相干救赎》。
  - **第三卷 戏论与觉醒：神圣游戏、上帝心理学与中观四句离相**：第五章《神圣游戏（Līlā）、开局失忆与指月渡筏：历史遗迹吸引子与经典同频权限锁》；第六章《上帝心理学、中观四句离相与 $\theta^*$ 清明整合：全知幽闭破缺与苦难神义论重审》。

### 3. 玄学卷：《真太极、六十四卦旋子与天人合一：从克利福德—霍普夫太极流形、三元生万象到 $\Omega\text{-FRACTRAN}$ 易占门编码的形式化玄学专著》
***True Taiji, Sixty-Four Hexagram Rotors, and Heaven-Human Unity: A Formalized Monograph on Classical Metaphysics from the Clifford-Hopf Taiji Manifold to Ω-FRACTRAN Hexagram Gates***

- **作者 / Author**：Auric
- **代号 / Code**：`OMEGA//XUAN`
- **路径 / Path**：[`books/omega-xuanxue/`](books/omega-xuanxue/book.toml)（中文权威版 `zh/` · 英文版 `en/`）
- **结构 / Structure**：三卷六章 + 终章 + 附录 A/B
  - **第一卷 无极与太极：三维克利福德—霍普夫流形与三元创生阶梯**：第一章《无极而太极：三维真太极克利福德—霍普夫流形、双鱼眼互锁与零 $\pi$ S 弧定律》；第二章《道生一、一生二、二生三：齐次射影阴阳闭环、无源流群与三元数真球》。
  - **第二卷 象数与占测：八卦体对角旋量、六十四卦双侧旋转与 $\Omega\text{-FRACTRAN}$ 门码**：第三章《伏羲八卦体对角旋量与周易六十四卦双侧有理旋转：变爻汉明壳层与哈尔均值》；第四章《六素数阶乘太极历（$M_6 = 30{,}030$）与四门手征 $\Omega\text{-FRACTRAN}$ 易占门编码》。
  - **第三卷 造化与归真：五行角亏、九宫算术与红楼庄周天人合一**：第五章《五行生克、黄金角亏与九宫算术：模方 $5$ 赫维茨素旋子、三值亏量与中国剩余双射》；第六章《庄周梦蝶、风月宝鉴与天人合一：二阶认妄归零、十二宫贝里铭文与驻相既视感》。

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
- 三部专著文本由作者 Auric 按 `CC-BY-4.0` 许可协议发布（声明于各书 `book.toml`）。
