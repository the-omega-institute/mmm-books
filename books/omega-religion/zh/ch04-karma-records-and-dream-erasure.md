# 第四章 否定神学与不可言说性：伪狄奥尼修斯、定义逃逸盲核与结构化否定链

在前三章中，我们考察了佛教缘起依赖拓扑、中观二谛的依待施设，以及《蛙氏奥义书》四相与唯识种子熏习的轨迹移位。然而，无论在东方的佛教中观、道家玄学，还是在西方的犹太—基督教与新柏拉图主义神学传统中，当概念与名言推进至终极实在或胜义境（*paramārtha*）时，都会遭遇一道根本的语言边界——**不可言说性（Ineffability）**。

基督教与新柏拉图主义传统发展出了系统的**否定神学（Apophatic Theology / *via negativa*）**：从普罗提诺（Plotinus）论“太一（The One）”超越一切存在与谓词，到尼萨的格里高利（Gregory of Nyssa）、亚略巴古的伪狄奥尼修斯（Pseudo-Dionysius the Areopagite）在《神秘神学》（*Mystical Theology*）第一章与第五章中逐层剥落感官名相与理智范畴，再到埃克哈特大师（Meister Eckhart）与库萨的尼古拉（Nicholas of Cusa）的“有学识的无知（*docta ignorantia*）”。与之遥相呼应，龙树（Nāgārjuna）在《中论》（*Mūlamadhyamakakārikā* 18.8, 22.11）中以**四句离相（*catuṣkoṭi*）**拆解“有、无、亦有亦无、非有非无”四类概念戏论（*prapañca*），《道德经》首章亦直言“道可道，非常道；名可名，非常名”。

本章将“不可言说性”与“否定之道”从含混的神秘主义修辞转化为严格的形式化概念动力学定理。我们证明：不可言说性并非拒绝逻辑，而是**目标区分相对于可容许肯定词库 $\Gamma$ 的定义逃逸（Definition Escape）与非空盲核阻断（Blind Kernel Obstruction）**。我们将依次刻画：盲残差如何阻断一切有限或任意子词库的语义因子分解；完备解码目录在对角扭转下如何必然产生逃逸目标；拉回原像如何保持相对补集；隐藏对合对称性如何生成结构化否定逃逸链；以及预算包络的渐近下确界极限与紧致残差集上的有限完备化定理。

---

## 4.1 肯定神学词库、定义逃逸与盲核阻断

在神学与宗教哲学中，**肯定神学（Cataphatic Theology / *via affirmativa*）**试图通过一族可容许的正面谓词或概念读出 $\Gamma \subseteq \mathrm{Concept}(X, B)$（如“善”“智”“有”“常”）联合基线语境读出 $q : X \to C$ 来逼近目标区分 $\mathrm{target} : X \to \mathrm{Target}$。如果词库 $\Gamma$ 中的某些有限组合足以完全刻画目标，那么不可言说性就只是暂时的修辞；反之，如果存在一对状态 $(x, y) \in X \times X$，它们在基线读出 $q$ 下相同、在可容许词库 $\Gamma$ 的**每一个**肯定谓词 $d \in \Gamma$ 下也都给出完全相同的读出，偏偏在目标区分上 $\mathrm{target}(x) \neq \mathrm{target}(y)$，那么这对状态就落入了该词库的**盲残差（Blind Residual）**。

更进一步，即便观察者试图枚举基于整个语言扩展 $q \bowtie \mathrm{jointReadout}(\Gamma)$ 的所有可能解码器并汇编成完备目录（Complete Decoder Catalog），只要目标层存在一个无不动点的否定扭转算子（Fixed-Point-Free Twist），相对语义对角化（Relative Semantic Diagonalization）就必然构造出一个使盲残差非空的内生逃逸目标。

在比较宗教学的脉络中（标注为 **MODEL**），这一对偶张力贯穿了东西方三大经典传统：

- **新柏拉图主义与基督教否定神学**：普罗提诺在《九章集》（*Enneads* VI.9）中指出“太一”不可被任何存在范畴分割；尼萨的格里高利在《摩西生平》中以“神圣幽暗（Divine Darkness）”刻画感官与概念读出耗尽后的盲核；伪狄奥尼修斯与埃克哈特大师则进一步区分了“概念之内的匮乏否定”与“超越整个词库闭包的超绝否定”。
- **中观四句离相（*Catuṣkoṭi*）**：龙树在《中论》中针对每一个形上学谓词 $P$，依次排除肯定（$P$）、域内相对否定（$\neg P$）、合取并列（$P \land \neg P$）与二元双遣（$\neg(P \lor \neg P)$），其逻辑实质并非违背排中律，而是揭示胜义目标无法通过世俗谓词族 $\Gamma$ 的任何布尔后处理（Post-processing）因子分解。
- **道家“常道无名”**：老子“道可道，非常道”与庄子“言者所以在意，得意而忘言”，同样指向可枚举命名目录（Decoder Catalog）面对自指扭转时的内生逃逸。

下面给出本章的核心形式化定义（参见 [@def-relig-ch04-apophatic-blind-kernel-and-escape]）。

::: {#def-relig-ch04-apophatic-blind-kernel-and-escape .definition title="可容许肯定词库、盲残差、结构化对合否定与预算逃逸谱"}
设状态空间为非空类型 $X$，基线读出为 $q : \mathrm{Concept}(X, C)$，目标区分为 $\mathrm{target} : \mathrm{Concept}(X, \mathrm{Target})$，可容许词库为 $\Gamma \subseteq \mathrm{Concept}(X, B)$。定义以下四组形式化概念动力学结构：

1. **语言扩展与盲残差（Blind Residual）**：记基线与词库族的联合读出扩展为 $\mathrm{languageExtension}(q, \Gamma) = q \bowtie \mathrm{jointReadout}(\Gamma)$。目标相对于 $(q, \Gamma)$ 的**盲残差**定义为基线缺陷关系与词库共同等价核的交集：
   $$
   \mathrm{blindResidual}(\Gamma, q, \mathrm{target}) = \mathrm{defectRelation}(q, \mathrm{target}) \cap \mathrm{jointKernel}(\Gamma),
   $$
   即满足 $q(x)=q(y)$、$\forall d \in \Gamma,\, d(x)=d(y)$ 但 $\mathrm{target}(x) \neq \mathrm{target}(y)$ 的状态对集合。若存在 $n \in \mathbb{N}$、有限子族 $d_1,\dots,d_n \in \Gamma$ 与恢复映射 $\mathrm{recover}$ 使 $\mathrm{target} = \mathrm{recover} \circ \mathrm{languageExtension}(q, d)$，则称**有限选择充分**（$\mathrm{finiteSelectionSufficient}$）；若全词库点态扩展充分但任何有限选择均不充分，则称**需要紧致化**（$\mathrm{compactificationRequired}$）。
2. **相对补集与隐藏对合否定**：对环境域 $U \subseteq Y$ 与子集 $A \subseteq Y$，定义相对补集 $\mathrm{relativeComplement}(U, A) = U \setminus A$。设 $\nu = (\mathrm{neg}, \mathrm{involutive})$ 为 $X$ 上的对合否定结构（$\forall x,\, \mathrm{neg}(\mathrm{neg}(x)) = x$）。若读出 $r$ 满足 $\forall x,\, r(\mathrm{neg}(x)) = r(x)$，称 $r$ 对该对合**隐藏不变**（$\mathrm{HiddenReadout}$）；若词库 $\Gamma$ 中每个谓词皆隐藏该对合，记为 $\mathrm{FamilyHidden}(\nu, \Gamma)$；若布尔读出 $t : X \to \mathrm{Bool}$ 满足 $\forall x,\, t(\mathrm{neg}(x)) = \neg t(x)$，称 $t$ 为**翻转否定读出**（$\mathrm{NegatingReadout}$）。
3. **相对语义对角目标**：给定无不动点扭转 $\mathrm{twist} : \mathrm{Output} \to \mathrm{Output}$（$\forall o,\, \mathrm{twist}(o) \neq o$）、潜读出 $\mathrm{latent} : X \to \mathrm{Coordinate}$ 与解码目录 $\mathrm{catalog} : X \to \mathrm{Coordinate} \to \mathrm{Output}$，定义相对语义对角概念为 $\mathrm{relativeSemanticDiagonal}(\mathrm{twist}, \mathrm{latent}, \mathrm{catalog})(x) = \mathrm{twist}(\mathrm{catalog}(x, \mathrm{latent}(x)))$。
4. **有限预算包络与逃逸谱（Escape Spectrum）**：设候选指标集 $\Gamma \subseteq I$ 上带有概念族 $D_i : X \to V_i$、非负代价 $c : I \to \mathbb{R}$ 与单调逃逸权重 $\mathrm{weight}$。对有限子集 $S \in \mathrm{Finset}(\Gamma)$，记补充读出后的残差质量为 $\mathrm{finiteResidualMass}(S)$；在预算 $B \in \mathbb{R}_{\ge 0}$ 下可负担的最小残差质量下确界记为**有限预算包络** $\mathrm{finiteBudgetEnvelope}(B)$，除以基线缺陷质量 $\mathrm{weight.mass}(\mathrm{defectRelation}(q, \mathrm{target}))$ 后记为**有限逃逸谱** $\mathrm{finiteEscapeSpectrum}(B)$。
:::

---

## 4.2 盲核阻断定理、相对语义对角化与结构化否定逃逸链

借助 [@def-relig-ch04-apophatic-blind-kernel-and-escape]，我们可以精确解释为何伪狄奥尼修斯在《神秘神学》中强调：对超越概念边界的终极目标，任何肯定名相的有限堆砌都无法消除盲区，而必须借助结构化的否定阶梯（*via negativa*）。

首先，当盲残差 $\mathrm{blindResidual}(\Gamma, q, \mathrm{target})$ 为空集时，全词库点态扩展足以恢复目标，此时要么某个有限谓词组合已经充分，要么需要无穷词库的紧致化极限；反之，一旦盲残差非空，不仅任何有限谓词组合 $d : \mathrm{Fin}\,n \to \Gamma$ 无法因子分解目标，甚至任何任意子集 $\Delta \subseteq \Gamma$ 的无穷点态扩展也同样宣告失败！其次，当否定运作在给定论域 $U$ 内时，沿读出映射 $q$ 的原像拉回严格保持相对补集 $q^{-1}(U \setminus A) = q^{-1}(U) \setminus q^{-1}(A)$；而当整个肯定词库 $\Gamma$ 与基线 $q$ 共同隐藏了某个底层对合 $\nu$，目标与新引入的否定候选谓词却沿 $\nu$ 发生布尔翻转时，立即触发由“非空盲残差 $\to$ 生产性分离（Productive Separation）$\to$ 原始语义逃逸（Primitive Escape）”构成的三阶结构化否定链：
$$
\left.\begin{array}{c}
\mathrm{HiddenReadout}(\nu, \mathrm{current}),\quad \mathrm{FamilyHidden}(\nu, \Gamma) \\
\mathrm{NegatingReadout}(\nu, \mathrm{target}),\quad \mathrm{NegatingReadout}(\nu, \mathrm{candidate})
\end{array}\right\}
\implies
\begin{cases}
\mathrm{blindResidual}(\Gamma, \mathrm{current}, \mathrm{target}) \neq \emptyset, \\
\mathrm{ProductiveSeparation}(\Gamma, \mathrm{current}, \mathrm{target}, \mathrm{candidate}), \\
\mathrm{PrimitiveEscape}(\Gamma, \mathrm{candidate}).
\end{cases}
$$
这一链条说明：真正的神学否定（*via negativa*）绝非在原有肯定词库 $\Gamma$ 内部做平庸的集合取补，而是引入一个打破词库隐藏对称性 $\nu$ 的新维度，从而在肯定词库完全失明的盲核点对 $(x, \nu(x))$ 上实现生产性分离（参见 [@thm-relig-ch04-blind-kernel-and-semantic-diagonal]）。

::: {#thm-relig-ch04-blind-kernel-and-semantic-diagonal .theorem lean="D5/S3/ConceptDynamics/DefinitionEscape/BlindKernelObstruction.blind_kernel_obstruction D5/S3/ConceptDynamics/DefinitionEscape/RelativeSemanticDiagonal.complete_catalog_diagonal_blindResidual_nonempty D5/S3/ConceptDynamics/Negation/RelativeComplement.preimage_relativeComplement D5/S3/ConceptDynamics/Negation/InvolutiveBlindResidual.structured_negation_escape_chain" title="定义逃逸盲核阻断、完备目录语义对角化、相对补拉回与结构化否定链定理"}
在 [@def-relig-ch04-apophatic-blind-kernel-and-escape] 的概念动力学框架下，设状态空间 $X$ 非空，则以下四条定理成立：

1. **盲核阻断与有限—紧致二分定理**（`blind_kernel_obstruction`）：
   - 若盲残差为空集 $\mathrm{blindResidual}(\Gamma, q, \mathrm{target}) = \emptyset$，则存在全词库恢复函数 $\mathrm{recover}$ 使得 $\mathrm{target} = \mathrm{recover} \circ \mathrm{languageExtension}(q, \Gamma)$，且系统严格满足二分法：$\mathrm{finiteSelectionSufficient}(\Gamma, q, \mathrm{target}) \lor \mathrm{compactificationRequired}(\Gamma, q, \mathrm{target})$；
   - 若盲残差非空 $\mathrm{blindResidual}(\Gamma, q, \mathrm{target}).\mathrm{Nonempty}$，则对任意有限选择 $n \in \mathbb{N}$ 与 $d : \mathrm{Fin}\,n \to \Gamma$，均不存在恢复映射使 $\mathrm{target}$ 通过 $\mathrm{languageExtension}(q, d)$ 分解；对任意子词库 $\Delta \subseteq \Gamma$，亦不存在恢复映射使 $\mathrm{target}$ 通过 $\mathrm{languageExtension}(q, \Delta)$ 分解；特别地，$\neg\mathrm{finiteSelectionSufficient}(\Gamma, q, \mathrm{target})$。
2. **完备解码目录的相对语义对角盲残差非空定理**（`complete_catalog_diagonal_blindResidual_nonempty`）：设扭转映射 $\mathrm{twist} : \mathrm{Output} \to \mathrm{Output}$ 无不动点（$\forall o,\, \mathrm{twist}(o) \neq o$），且针对全语言扩展读出 $L = \mathrm{languageExtension}(\mathrm{current}, \Gamma)$ 的解码目录 $\mathrm{decoderCatalog} : X \to (C \times (\Gamma \to B)) \to \mathrm{Output}$ 是满射（完备目录）。则其构造的相对语义对角目标 $T_{\mathrm{diag}} = \mathrm{relativeSemanticDiagonal}(\mathrm{twist}, L, \mathrm{decoderCatalog})$ 相对于 $(\Gamma, \mathrm{current})$ 必然具有非空盲残差：
   $$
   \bigl(\mathrm{blindResidual}(\Gamma, \mathrm{current}, T_{\mathrm{diag}})\bigr).\mathrm{Nonempty}.
   $$
3. **相对补集（受限域否定）的原像拉回保持律**（`preimage_relativeComplement`）：对任意概念读出映射 $q : X \to Y$ 以及目标论域 $U \subseteq Y$、谓词子集 $A \subseteq Y$，沿 $q$ 的拉回原像与相对补集精确可交换：
   $$
   q^{-1}\bigl(\mathrm{relativeComplement}(U, A)\bigr) = \mathrm{relativeComplement}\bigl(q^{-1}(U),\, q^{-1}(A)\bigr).
   $$
4. **隐藏对合下的结构化否定逃逸链定理**（`structured_negation_escape_chain`）：设 $\nu$ 为 $X$ 上的对合否定，基线读出 $\mathrm{current}$ 与词库 $\Gamma$ 均隐藏 $\nu$（即 $\mathrm{HiddenReadout}(\nu, \mathrm{current})$ 且 $\mathrm{FamilyHidden}(\nu, \Gamma)$），而布尔目标 $\mathrm{target} : X \to \mathrm{Bool}$ 与候选否定概念 $\mathrm{candidate} : X \to \mathrm{Bool}$ 均沿 $\nu$ 翻转（$\mathrm{NegatingReadout}$）。则三项结论同时成立：
   $$
   \bigl(\mathrm{blindResidual}(\Gamma, \mathrm{current}, \mathrm{target})\bigr).\mathrm{Nonempty} \;\land\; \mathrm{ProductiveSeparation}(\Gamma, \mathrm{current}, \mathrm{target}, \mathrm{candidate}) \;\land\; \mathrm{PrimitiveEscape}(\Gamma, \mathrm{candidate}).
   $$
:::

::: proof
第一部分通过证明全语言扩展 $L = \mathrm{languageExtension}(q, \Gamma)$ 的缺陷关系 $\mathrm{defectRelation}(L, \mathrm{target})$ 恒等于 $\mathrm{blindResidual}(\Gamma, q, \mathrm{target})$，结合非空空间上的目标恢复判据 `target_recovery_criterion` 导出：当盲残差为空时全扩展可恢复目标并按排中律分成有限充分或紧致化；当盲残差含某对 $(x,y)$ 时，该对在任意有限子族或子集 $\Delta \subseteq \Gamma$ 上读出皆相等而目标值相异，故一切子族扩展的缺陷集均非空，阻断因子分解。第二部分利用满射解码目录的相对对角不可恢复性 `relative_semantic_diagonal_target_inadequate_of_surjective`，由 `target_recovery_criterion` 将不可因子分解转化为全语言扩展缺陷集非空，再由缺陷恒等式化为盲残差非空。第三部分由集合差运算的原像定义 $x \in q^{-1}(U \setminus A) \iff q(x) \in U \land q(x) \notin A$ 按定义自反律 `rfl` 直接成立。第四部分在非空空间 $X$ 中任取见证元 $x$，由 $\mathrm{current}$ 与 $\Gamma$ 对 $\mathrm{neg}(x)$ 保持不变而 $\mathrm{target}(\mathrm{neg}(x)) = \neg\mathrm{target}(x) \neq \mathrm{target}(x)$，证得对偶点对 $(x, \mathrm{neg}(x))$ 属于盲残差；同时 $\mathrm{candidate}$ 在该盲残差点对上亦翻转分离，构成生产性分离，进而脱离 $\Gamma$ 的语义闭包而实现原始逃逸。完整证明由 Lean 内核检查。
:::

---

## 4.3 预算包络渐近完备化与紧致残差有限完备化

在比较宗教学与神学认识论中，并非所有超越当前日常语言的范畴都处于同一种“不可言说”层级。库萨的尼古拉在《论有学识的无知》中以“内接多边形逼近圆”譬喻人类理智对神圣真理的无穷渐近，而在另一些具有良好拓扑分离性质与空盲核的教义语境中，引入有限条关键否定或界定命题即可彻底消除歧义残差。

概念动力学的**逃逸谱理论（Escape Spectrum Theory）**将这两种认识论机制严格区分开来：对于一般非负预算层级，预算包络 $\mathrm{finiteBudgetEnvelope}(B)$ 随预算 $B$ 单调非增，其全局下确界与 $B \to \infty$ 渐近极限精确收敛于一切有限候选子族的残差下确界 $\mathrm{allFiniteResidualInfimum}$（无需假定任何有限子族能达到该下确界）；而当且仅当基线缺陷残差集满足**拓扑紧致性（Compactness）**、候选词库的**共同盲核为空**且每个候选概念的分离集在残差子空间中**相对开（Relatively Open）**时，博雷尔—勒贝格有限子覆盖定理保证：存在有限子集 $S \in \mathrm{Finset}(\Gamma)$ 与有限非负预算 $B$，使得补充 $S$ 后的缺陷残差**精确归零**（参见 [@thm-relig-ch04-escape-spectrum-and-compact-completion]）。

::: {#thm-relig-ch04-escape-spectrum-and-compact-completion .theorem lean="D5/S3/ConceptDynamics/EscapeSpectrum/BudgetEnvelopeCompletion.budget_envelope_infimum_and_limit D5/S3/ConceptDynamics/EscapeSpectrum/CompactResidualFiniteCompletion.compact_residual_finite_completion" title="预算包络下确界极限与紧致残差有限完备化定理"}
设候选概念池 $\Gamma \subseteq I$ 带有概念族 $D_i : X \to V_i$、代价函数 $c : I \to \mathbb{R}$ 与逃逸权重 $\mathrm{weight} : \mathrm{EscapeWeight}(X \times X)$。以下两条完备化定理成立：

1. **预算包络的单调性、全局下确界与大预算渐近极限**（`budget_envelope_infimum_and_limit`）：若基线缺陷质量严格为正 $0 < M_0 = \mathrm{weight.mass}(\mathrm{defectRelation}(q, \mathrm{target}))$ 且权重函数单调（$\mathrm{Monotone}(\mathrm{weight.mass})$），则：
   - 有限预算包络 $\mathrm{finiteBudgetEnvelope}$ 关于预算 $B \in \mathbb{R}_{\ge 0}$ 单调非增（$\mathrm{Antitone}$），且对一切 $B$ 满足边界约束 $0 \le \mathrm{finiteBudgetEnvelope}(B) \le M_0$；
   - 预算包络的值域下确界及其在 $B \to \infty$（`atTop`）处的极限均精确等于全体有限子族的残差质量下确界 $I_\infty = \mathrm{allFiniteResidualInfimum}$：
     $$
     \inf_{B \ge 0} \mathrm{finiteBudgetEnvelope}(B) = I_\infty, \qquad \lim_{B \to \infty} \mathrm{finiteBudgetEnvelope}(B) = I_\infty;
     $$
   - 归一化有限逃逸谱 $\mathrm{finiteEscapeSpectrum}(B) = \mathrm{finiteBudgetEnvelope}(B) / M_0$ 的下确界与 $B \to \infty$ 极限亦精确等于 $I_\infty / M_0$。
2. **紧致残差集上的有限选择零逃逸完备化**（`compact_residual_finite_completion`）：设 $X \times X$ 赋予拓扑结构，若同时满足四项条件：（i）基线缺陷集 $\mathrm{defectRelation}(q, \mathrm{target})$ 紧致；（ii）共同盲核为空集 $\mathrm{defectRelation}(q, \mathrm{target}) \cap \mathrm{jointKernel}(\Gamma) = \emptyset$；（iii）每个候选概念 $d \in \Gamma$ 的分离集 $\{p \in \mathrm{defectRelation}(q, \mathrm{target}) \mid p \notin \mathrm{conceptKernel}(d)\}$ 在缺陷子空间中为开集；（iv）候选代价非负（$\forall i \in \Gamma,\, 0 \le c(i)$）。则必存在有限选择 $S \in \mathrm{Finset}(\Gamma)$ 与有限非负预算 $B \in \mathbb{R}_{\ge 0}$，使得 $B$ 等于 $S$ 的总代价，且补充 $S$ 后的残差缺陷与有限逃逸谱同时精确归零：
   $$
   \mathrm{defectRelation}\bigl(q \bowtie \mathrm{finiteSelectionSupplement}(S),\, \mathrm{target}\bigr) = \emptyset, \qquad \mathrm{finiteEscapeSpectrum}(B) = 0.
   $$
:::

::: proof
第一部分利用逃逸权重非负性与子集单调性证明每个有限选择 $S$ 的残差质量满足 $0 \le \mathrm{mass}(S) \le M_0$，并由空选择 $\emptyset$ 的零代价确保任意非负预算层非空；预算增大时可行有限选择集扩张，故下确界函数 $\mathrm{finiteBudgetEnvelope}$ 单调非增（`Antitone`）。由于任意有限选择 $S$ 的代价均可被某个非负预算 $B = \max(\mathrm{cost}(S), 0)$ 覆盖，预算层在全体有限选择中是共尾的（Cofinal），从而两者的下确界恒等，再由单调有界滤波收敛定理 `tendsto_atTop_isGLB` 导出 $B \to \infty$ 极限等于 $I_\infty$，除以正数 $M_0$ 即得归一化逃逸谱结论。第二部分将空盲核条件转化为全体候选分离集对缺陷残差集的完备开覆盖，在紧致子空间上应用 `IsCompact.elim_finite_subcover` 提取出有限子覆盖 $S \in \mathrm{Finset}(\Gamma)$；凡属于基线缺陷集的状态对必被某 $d \in S$ 分离，故联合读出 $q \bowtie \mathrm{finiteSelectionSupplement}(S)$ 的缺陷集为空集，其残差质量为 $\mathrm{weight.empty\_mass} = 0$，在对应非负预算 $B = \mathrm{finiteSelectionCost}(S)$ 下包络与逃逸谱精确等于 $0$。完整证明由 Lean 内核检查。
:::

---

## 4.4 四态对合盲核算例与东西方否定神学文献考据

下面我们通过一个四态有限空间上的显式手算算例，演示肯定神学词库如何在对合对称性下留下永久盲残差，以及结构化否定谓词如何实现生产性分离与原始语义逃逸（参见 [@ex-relig-ch04-apophatic-chain-and-blind-pair]）。

::: {#ex-relig-ch04-apophatic-chain-and-blind-pair .example title="四态对合空间上的肯定词库盲核与结构化否定逃逸手算算例"}
设状态空间为四元集 $X = \{s_0^+, s_0^-, s_1^+, s_1^-\} \cong \mathrm{Bool} \times \mathrm{Bool}$，其中每一点写作 $x = (a, b)$：$a \in \{0, 1\}$ 表征世俗范畴可观测的“形相层级”（如有限存在物的秩序度），$b \in \{+, -\} \cong \{\mathrm{true}, \mathrm{false}\}$ 表征超越形相的“神学否定方向”。定义 $X$ 上的对合变换 $\tau(a, b) = (a, \neg b)$，显然 $\tau(\tau(a, b)) = (a, b)$。

设基线读出为常值映射 $q(a, b) = ()$，可容许肯定词库 $\Gamma = \{d_0, d_1, d_2, d_3\}$ 由全部只依赖第一坐标 $a$ 的四个布尔谓词构成：$d_0(a,b)=0$，$d_1(a,b)=1$，$d_2(a,b)=a$，$d_3(a,b)=\neg a$。目标区分为第二坐标 $\mathrm{target}(a, b) = b$。我们在四个状态上逐点审计词库核与盲残差：

| 状态对 $(x, y)$ | 基线读出 $q(x), q(y)$ | 肯定词库读出 $(d_2(x), d_3(x))$ vs $(d_2(y), d_3(y))$ | 是否属于词库共同核 $\mathrm{jointKernel}(\Gamma)$ | 目标区分 $\mathrm{target}(x)$ vs $\mathrm{target}(y)$ | 盲残差与分离诊断（MODEL） |
| :--- | :--- | :--- | :--- | :--- | :--- |
| $(s_0^+, s_1^+)$ | $(), ()$ | $(0, 1)$ vs $(1, 0)$ | 否（被肯定谓词 $d_2, d_3$ 分离） | $+$ vs $+$（相等） | 肯定谓词可分辨的世俗形相差异 |
| $(s_0^+, s_0^-)$ | $(), ()$ | $(0, 1)$ vs $(0, 1)$ | **是**（全体 $d \in \Gamma$ 恒同） | $+$ vs $-$（**相异**） | **落入盲残差** $\mathrm{blindResidual}$ |
| $(s_1^+, s_1^-)$ | $(), ()$ | $(1, 0)$ vs $(1, 0)$ | **是**（全体 $d \in \Gamma$ 恒同） | $+$ vs $-$（**相异**） | **落入盲残差** $\mathrm{blindResidual}$ |

手算核验如下：

1. **肯定词库的盲核阻断**：对任意 $d \in \Gamma$ 及任意状态 $x = (a, b)$，均有 $d(\tau(a,b)) = d(a, \neg b) = d(a, b)$，即整个肯定词库满足隐藏对合条件 $\mathrm{FamilyHidden}(\tau, \Gamma)$。共同等价核为 $\mathrm{jointKernel}(\Gamma) = \{((a,b), (a',b')) \mid a = a'\}$。由于在对合点对 $(s_0^+, s_0^-)$ 与 $(s_1^+, s_1^-)$ 上 $a = a'$ 而 $b \neq b'$，盲残差集精确包含四个有序对：
   $$
   \mathrm{blindResidual}(\Gamma, q, \mathrm{target}) = \bigl\{(s_0^+, s_0^-),\, (s_0^-, s_0^+),\, (s_1^+, s_1^-),\, (s_1^-, s_1^+)\bigr\} \neq \emptyset.
   $$
   根据 [@thm-relig-ch04-blind-kernel-and-semantic-diagonal] 第 1 款（`blind_kernel_obstruction`），无论从 $\Gamma$ 中抽取多少谓词作合取或组合，永远无法在 $(s_0^+, s_0^-)$ 之间拉开区分，有限肯定选择严格不充分。
2. **结构化否定逃逸链**：现在引入满足对合翻转条件 $\mathrm{candidate}(\tau(x)) = \neg\mathrm{candidate}(x)$ 的否定神学候选读出（如 $\mathrm{candidate}(a,b) = a \oplus b$ 或 $\neg b$）。根据 `structured_negation_escape_chain`，$\mathrm{candidate}$ 在盲残差点对 $(s_0^+, s_0^-)$ 上取值相反，实现了对盲核的**生产性分离（Productive Separation）**，并且严格逃逸出肯定词库 $\Gamma$ 的语义闭包（$\mathrm{candidate} \notin \mathrm{SemanticClosure}(\Gamma)$）。
:::

把上面的手算放到舞台上：依次并入 $d_0, d_1, d_2, d_3$，可以看到缺陷有序对在哪一步减少、又停在哪里。

::: {.viz src="apophatic-blind-kernel" preset="twist" height="500"}
**名号用尽，盲对仍在。** 四个状态 $(a, b)$，目标是 $b$。词库 $\Gamma = \{0, 1, a, \neg a\}$ 只看 $a$，在 $\tau(a, b) = (a, \neg b)$ 下不变；四个名号依次并入后，缺陷有序对从 $8$ 降到 $4$ 便停住。剩下的四对两两由 $\tau$ 连着，就是上面算出的 $\mathrm{blindResidual}(\Gamma, q, \mathrm{target})$。
:::

再并入一个被 $\tau$ 翻转的候选谓词，这两对盲对才被分开。

::: {.viz src="apophatic-blind-kernel" preset="escape" height="500"}
**翻转的候选分开盲对。** 并入 $a \oplus b$ 后，它在 $(s_0^+, s_0^-)$ 与 $(s_1^+, s_1^-)$ 上都取不同的值，缺陷从 $4$ 降到 $0$。在完整实验里把候选换成 $a$：它在 $\tau$ 下不变，缺陷仍停在 $4$。
:::

::: {#rem-relig-ch04-dionysius-cusa-and-catuskoti-literature .remark title="文献考据与模型边界：伪狄奥尼修斯《神秘神学》、库萨的尼古拉与龙树四句"}
本章将东西方否定神学与离言哲学对齐到定义逃逸与结构化否定定理时，严格遵守以下文献依据与模型边界：

1. **伪狄奥尼修斯与库萨的尼古拉**：亚略巴古的伪狄奥尼修斯（约公元 5–6 世纪）在《神秘神学》（*De Mystica Theologia*）第 1 章与第 5 章中区分了自上而下赋予名相的肯定神学（*kataphatikē*）与自下而上剥除一切感性及智性谓词的否定神学（*apophatikē*），指出终极神圣本原“既非灵魂亦非理智，既非数目亦非秩序，既非光明亦非黑暗，既不作肯定亦不作流俗否定”；库萨的尼古拉（1401–1464）在《论有学识的无知》（*De Docta Ignorantia* I.1–4）中则将有限理智对无限真理的认识刻画为多边形向圆的无穷逼近。
2. **龙树中观四句与道家无名**：龙树《中论》第 18 品第 8 颂与第 22 品第 11 颂（“空则不可说，非空不可说，共不共叵说，但以假名说”）通过四句否定拆解将世俗谓词强加于胜义空的语义越界；《道德经》第 1 章与王弼《老子指略》亦阐明“名号生乎形状，未形无名不可得而定”。
3. **形式化定理与模型分界**：在 Lean 4 内核中，`blind_kernel_obstruction`、`complete_catalog_diagonal_blindResidual_nonempty`、`preimage_relativeComplement`、`structured_negation_escape_chain`、`budget_envelope_infimum_and_limit` 与 `compact_residual_finite_completion` 是关于概念读出映射、等价核交集、对合变换与紧致拓扑子覆盖的纯数学定理。将 $\Gamma$ 阐释为肯定神学词库、将盲残差阐释为不可言说性边界、将预算包络与紧致完备化对照于“无穷渐近”与“有限破执”，属于显式界定的比较神学形式化模型（**MODEL**）。
:::

---

## 4.5 本章分节深化导览：伪狄奥尼修斯剥离滤链与中观四句四重二谛

本章随后的两个专题分节分别沿着西方基督教否定神学与东方佛教中观学派两条经典脉络，将定义逃逸、盲残差与结构化否定理论推向纵深：

- **[4.1 伪狄奥尼修斯否定神学、埃克哈特剥离滤链与神圣盲核](ch04-s01-pseudo-dionysius-via-negativa-and-apophatic-filtrations.md)**：聚焦尼萨的格里高利《摩西生平》、伪狄奥尼修斯《神秘神学》与埃克哈特大师的“超然剥离（*Abgeschiedenheit*）”，证明肯定词库扩张下的目标缺陷反单调收缩律、全语言扩展缺陷与盲残差的恒等式，以及目标跳出语义闭包 $\operatorname{SemanticClosure}(\Gamma)$ 的共同核见证充要判据（[@thm-rel-ch04-s01-escape-antitone-and-galois-blind-residual]）；同时建立读出纤维上的知识内部算子与可能闭包算子对偶律、满射目录语义对角不可充分性，以及与粗糙常值静默读出的严格对比（[@thm-rel-ch04-s01-epistemic-fiber-modality-and-diagonal-inadequacy]）；
- **[4.2 佛教四句离相、超绝谓词逃逸与不可坍缩否定链](ch04-s02-catuskoti-tetralemma-and-non-collapsible-predication.md)**：聚焦龙树《中论》的四句（*catuṣkoṭi*）与吉藏《大乘玄论》的四重二谛，证明有限证据纤维上的经典四相唯一划分律（`stableTrue`、`stableFalse`、`undecided`、`impossible`）、留有余数的可容许表达必为视界真子集、以及满射读出下直接像保补的纤维饱和充要定理（[@thm-rel-ch04-s02-four-phase-law-and-proper-part-boundary]），并进一步证明论域扩张下的相对否定不相交分解律、截面补集提升成为总空间对合的左逆充要判据及档案语境扩展下的补集荷差定理（[@thm-rel-ch04-s02-relative-complement-expansion-and-section-lift]）。

本章的四态算例与两个分节的算例放在同一个实验里，可以随时切换对照：

::: {.viz src="apophatic-blind-kernel" height="500"}
**否定盲核实验。** 四个场景对应四个有限算例：“扭转”是 4.4 节的四态盲对与逃逸候选，“剥离”是分节 4.1 的六态剥离滤链与纤维模态，“四相”与“四重”是分节 4.2 的四相划分、像补饱和与吉藏扩域否定。每张卡把实验放到正文讲到的那一步；右栏的数都由页面在有限状态上逐一算出，绿色框只列本章各节引用的 Lean 定理，神学读法标为模型诠释。
:::

既然任何静态名言词库面对终极范畴都存在定义逃逸与盲核边界，宗教共同体与修行传统如何在历史时间中维系跨世代的实践承诺、戒律誓愿与经典传承？当外在礼仪或文字界面无法穷尽未来的具体伦理情境时，信仰与见证信任又是如何复合传递的？这正是下一章“盟约、誓愿与见证信靠”所要展开的核心主题。
