# 3.2 Gadamer's Hermeneutic Circle, Semantic Fixed Points, and Erotetic Pragmatics

Whereas the analytic tradition of Frege, Russell, and Kripke examined in [Section 3.1](ch03-s01-frege-sense-reference-and-rigid-designators.md) asks how singular terms anchor onto extra-linguistic objects across contexts, the continental tradition of philosophical **hermeneutics**—running from Friedrich Schleiermacher and Wilhelm Dilthey through Martin Heidegger to Hans-Georg Gadamer—confronts an equally fundamental puzzle of meaning: **When the meaning of individual passages depends on an anticipatory grasp of the whole text, while the meaning of the whole can only be revised through step-by-step engagement with its parts, how is coherent or intersubjectively shared understanding possible at all?**

In *Truth and Method* (*Wahrheit und Methode*, 1960), Gadamer integrated this classical **hermeneutic circle** with R. G. Collingwood's **logic of question and answer**, advancing four theses that admit exact formalization in concept dynamics:

1. **Prior understanding (*Vorverstandnis*), horizon parameters, and interpretive fixed points**: In *Being and Time* (§32), Heidegger argued that interpretation never starts from a presuppositionless blank slate, but operates through a dynamic revision of fore-having (*Vorhabe*), fore-sight (*Vorsicht*), and fore-conception (*Vorgriff*). Formally, a stable reading of a text is a **relative interpretation fixed point** of an interpretive update operator parameterized by the reader's **horizon context** (reader admission, background presuppositions, and evaluation goal). This immediately raises sharp structural questions: Holding the text and the interpretive rule completely fixed, can shifting the reader's horizon parameters steer convergence to diametrically opposite fixed points? And across general state updates, how does the multiplicity spectrum of fixed points relate to actual truth (the **actuality gap**)?
2. **Fusion of horizons (*Horizontverschmelzung*) and joint realizability of mutual recognition**: Gadamer characterized genuine dialogue as a fusion of horizons in which two interlocutors reach a shared understanding of the subject matter (*die Sache*). In formal communication, if two interpreters' reported judgments are each separately realizable in some admissible world within the shared domain $\mathrm{Adm}$, does separate justification guarantee **mutual recognition**—the existence of a single common world in $\mathrm{Adm}$ that realizes both interpretations simultaneously?
3. **Erotetic question-algebra duality and semantic-closure escape**: In Part III of *Truth and Method*, Gadamer famously declared that "to understand a text is to understand the **question** to which that text is an answer." Within the formal erotetic logic developed by Nuel Belnap (1976), Jaakko Hintikka, and Jeroen Groenendijk and Martin Stokhof (1984), this insight becomes an exact **duality theorem between effective conceptual refinement and inclusion of answerable Boolean question algebras**: one interpretive horizon refines another if and only if it answers every Boolean question answerable by the coarser horizon, and it strictly deepens understanding if and only if it unlocks at least one newly answerable question by escaping the **semantic closure** of the old vocabulary.
4. **The coboundary criterion for global narrative coherence and multi-channel lossless communication**: When a complex text or historical narrative consists of overlapping passages connected by perspective-transition operators $t_{ij}(x)$, under what necessary and sufficient condition do local interpretations glue into a **global interpretive frame**? And when an interpreter synthesizes multiple lossy communication channels, when does the joint message preserve the full behavioral distinction kernel without requiring every individual channel to be injective?

This section establishes nine machine-checked theorems answering these four questions and works through explicit finite calculations of horizon non-fusion, erotetic Boolean question algebras, and $\mathbb{Z}_2$ narrative coboundaries.

## 3.2.1 Formal Definitions of Hermeneutic Fixed Points, Mutual Recognition, Question Algebras, and Coboundaries

We first define interpretive fixed points, mutual recognition across admissible worlds, answerable Boolean question sets, semantic closure, and group-valued transition coboundaries.

::: {.definition #def-wp-ch03-s02-hermeneutic-erotetic-and-coboundary title="Hermeneutic Fixed Points, Mutual Recognition, Answerable Question Algebras, Semantic Closure, and Transition Coboundaries"}
Let $X$ be an underlying carrier type of possible worlds or textual states.

1. **Hermeneutic contexts, relative interpretation fixed points, and the actuality gap**:
   - An **interpretation context** ($\mathrm{InterpretationContext}$) is a five-field record $(\mathrm{text}, \mathrm{readerAdmission}, \mathrm{background}, \mathrm{evaluationGoal}, \mathrm{interpretationRule})$; a conceptual sequence $c : \mathbb{N} \to \mathrm{Concept}$ reaches a **relative interpretation fixed point** at stage $n$ ($\mathrm{IsRelativeInterpretationFixedPoint}$) if $c(n+1)$ is conceptually equivalent to $c(n)$ under the supplied relation and both receive identical interpreted meanings in $\mathrm{context}$;
   - For a set-valued update operator $F : \mathcal{P}(S) \to \mathcal{P}(S)$, a subset $A \subseteq S$ satisfying $F(A) = A$ is a **fixed point**; an operator exhibits an **actuality gap** relative to a nonempty family of actual states $\mathrm{actual} \subseteq \mathcal{P}(S)$ if $F$ possesses a unique fixed point $A^*$ that lies outside $\mathrm{actual}$ ($A^* \notin \mathrm{actual}$).
2. **Mutual recognition of two horizon reports**: Given an admissible world set $\mathrm{Adm} \subseteq X$, two interpreters' concept readouts $C_1, C_2 : X \to \mathrm{Bool}$, and a pair of reported values $(b_1, b_2) \in \mathrm{Bool} \times \mathrm{Bool}$, the pair $(b_1, b_2)$ achieves **mutual recognition** on $\mathrm{Adm}$ ($\mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$) if a **single common admissible world** $w \in \mathrm{Adm}$ realizes both reports simultaneously:

   $$
   \exists w \in \mathrm{Adm},\quad C_1(w) = b_1 \;\land\; C_2(w) = b_2.
   $$

3. **Effective readout refinement, answerable Boolean question algebras, and semantic closure**:
   - Restricting the codomain of a readout $q : X \to C$ to its realized image $\mathrm{range}(q)$ yields the surjective **effective readout** $q_{\mathrm{eff}} : X \to \mathrm{range}(q)$; a fine readout $q_{\mathrm{fine}}$ **effectively refines** a coarse readout $q_{\mathrm{coarse}}$ ($\mathrm{EffectiveRefines}(q_{\mathrm{coarse}}, q_{\mathrm{fine}})$) if $q_{\mathrm{coarse,eff}} = h \circ q_{\mathrm{fine,eff}}$ for some map $h : \mathrm{range}(q_{\mathrm{fine}}) \to \mathrm{range}(q_{\mathrm{coarse}})$;
   - The **answerable Boolean question set** of $q : X \to C$ is $\mathcal{Q}_{\mathrm{Bool}}(q) := \{p : X \to \mathrm{Bool} \mid \exists d : C \to \mathrm{Bool},\ p = d \circ q\}$, consisting of all yes/no questions recoverable from $q$;
   - For a concept family $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$ with joint equality kernel $\mathrm{jointKernel}(\Gamma) := \{(x,y) \in X \times X \mid \forall d \in \Gamma,\ d(x) = d(y)\}$, the **semantic closure** $\mathrm{SemanticClosure}(\Gamma)$ is the set of all readouts $X \to \mathrm{Output}$ that are constant on every equivalence class of $\mathrm{jointKernel}(\Gamma)$.
4. **Narrative transition coboundaries and multi-channel joint communication**:
   - Let $G$ be a group of perspective transformations over an indexed family of textual passages $I$. Given transition coefficients $t_{ij}(x) \in G$ on declared overlaps $(i,j)$ at $x$, a **global interpretive frame** is a family of local frame coefficients $g_i(x) \in G$ satisfying $g_i(x) = t_{ij}(x) \cdot g_j(x)$ on every declared overlap; the transition data form a **transition coboundary** if there exist local units $u_i(x) \in G$ satisfying $t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x)$ on every declared overlap;
   - Given multi-channel behavior readouts $\{\mathrm{behavior}_i : X \to B_i\}_{i \in I}$ and channel encoders $\mathrm{compress}_i : B_i \to M_i$, the full behavior profile is $\mathrm{fullBehavior}(x) = (\mathrm{behavior}_i(x))_{i \in I}$ and the compressed joint message is $\mathrm{jointMessage}(x) = (\mathrm{compress}_i(\mathrm{behavior}_i(x)))_{i \in I}$.
:::

## 3.2.2 Fixed-Point Multiplicity, Horizon Bifurcation, and the Mutual-Recognition Obstruction

Our first theorem bundle formalizes adjacent-stage convergence in the hermeneutic circle, the bifurcation of fixed meanings under shifted horizon parameters, the four-phase multiplicity spectrum with its actuality gap, and the failure of separate realizability to guarantee mutual recognition.

::: {.theorem #thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion title="Hermeneutic Fixed-Point Convergence, Horizon Parameter Bifurcation, Actuality Gap, and Mutual-Recognition Obstruction" lean="D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.conceptual_equivalence_and_stability_reach_fixed_point D5/S3/ConceptDynamics/Interpretation/InterpretationFixedPoint.context_parameters_can_select_distinct_fixed_points D5/S3/ConceptDynamics/Interpretation/FixedPointMultiplicity.fixed_point_multiplicity_and_actuality_gap D5/S3/ConceptDynamics/Communication/MutualRecognitionIsJointRealizability.separate_realizability_does_not_imply_mutual_recognition"}
For interpretive fixed-point dynamics, horizon parameter selection, and intersubjective mutual recognition, the following four theorems hold:

1. **Adjacent-stage conceptual equivalence and semantic stability reach a relative fixed point** (`conceptual_equivalence_and_stability_reach_fixed_point`): At any stage $n$, if the concept at stage $n+1$ is equivalent to the concept at stage $n$ under the supplied equivalence relation and both receive equal interpreted meanings in the same context, then stage $n$ satisfies $\mathrm{IsRelativeInterpretationFixedPoint}$.
2. **Horizon context parameters select distinct fixed points for a fixed text and rule** (`context_parameters_can_select_distinct_fixed_points`): In a finite model holding both $\mathrm{text}$ and $\mathrm{interpretationRule}$ fixed, two contexts $\mathrm{baselineContext}$ and $\mathrm{alternateContext}$ differing solely in reader admission, background presuppositions, and evaluation goal select distinct fixed meanings—namely the all-false triple $(\mathrm{false}, \mathrm{false}, \mathrm{false})$ and the all-true triple $(\mathrm{true}, \mathrm{true}, \mathrm{true})$.
3. **Four-phase fixed-point multiplicity spectrum and the actuality gap** (`fixed_point_multiplicity_and_actuality_gap`): Concrete set-update operators exhibit **(i) no fixed point**, **(ii) a unique fixed point**, **(iii) multiple fixed points**, and **(iv) every state fixed**; moreover, there exists a nonempty set of actual states $\mathrm{actual}$ together with an update operator possessing a **unique** fixed point that lies strictly outside $\mathrm{actual}$.
4. **Separate realizability does not imply mutual recognition** (`separate_realizability_does_not_imply_mutual_recognition`): On the Boolean world carrier $\mathrm{Bool}$, there exist an admissible set $\mathrm{Adm} \subseteq \mathrm{Bool}$, two Boolean readouts $C_1, C_2 : \mathrm{Bool} \to \mathrm{Bool}$, and reported values $(b_1, b_2)$ such that $C_1$ realizes $b_1$ at some admissible world $w_1 \in \mathrm{Adm}$ and $C_2$ realizes $b_2$ at some admissible world $w_2 \in \mathrm{Adm}$, yet the pair fails mutual recognition ($\neg \mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$: no single world $w \in \mathrm{Adm}$ realizes both simultaneously).
:::

::: {.proof}
Clause (1) unfolds the record definition of $\mathrm{IsRelativeInterpretationFixedPoint}$ at stages $n$ and $n+1$. Clause (2) evaluates the fixed interpretive rule on the two finite horizon records to confirm that $(\mathrm{false},\mathrm{false},\mathrm{false})$ and $(\mathrm{true},\mathrm{true},\mathrm{true})$ are their respective fixed points. Clause (3) constructs complementation $s \mapsto s^c$ and constant-empty $s \mapsto \emptyset$ on $\mathcal{P}(\mathrm{Unit})$, intersection $s \mapsto s \cap \{\mathrm{false}\}$ on $\mathcal{P}(\mathrm{Bool})$, and identity $s \mapsto s \cup \emptyset$, witnessing the actuality gap by pairing $s \mapsto \emptyset$ with $\mathrm{actual} = \{\mathrm{Set.univ}\}$. Clause (4) sets $\mathrm{Adm} = \{\mathrm{false}, \mathrm{true}\}$ with readouts and target reports requiring $w = \mathrm{true}$ for $C_1$ and $w = \mathrm{false}$ for $C_2$, which are realized separately at $w_1 = \mathrm{true}$ and $w_2 = \mathrm{false}$ but have empty intersection.
:::

Theorem [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion], clause (4) diagnoses why two scholarly readings can each be "textually supported" in isolation while failing to achieve a Gadamerian fusion of horizons: interpreter 1 cites admissible evidence world $w_1 \in \mathrm{Adm}$ where $C_1(w_1) = b_1$, and interpreter 2 cites admissible evidence world $w_2 \in \mathrm{Adm}$ where $C_2(w_2) = b_2$, yet $w_1 \neq w_2$ and their presupposed background worlds are mutually incompatible ($\mathrm{Adm} \cap C_1^{-1}(b_1) \cap C_2^{-1}(b_2) = \emptyset$).

## 3.2.3 Collingwood–Gadamer Erotetic Duality and Semantic-Closure Escape

We next formalize Gadamer's thesis that an interpretive horizon is defined by the questions it can answer, proving the exact duality between effective readout refinement and Boolean question inclusion together with the semantic-closure criterion for strict conceptual novelty.

::: {.theorem #thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty title="Question-Algebra Duality, Strict Refinement via New Questions, and Semantic-Closure Novelty Criterion" lean="D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.effective_refinement_iff_question_inclusion D5/S3/ConceptDynamics/DefinitionEscape/QuestionAlgebraDuality.strict_effective_refinement_iff_new_question D5/S3/ConceptDynamics/DefinitionEscapeLaws/SemanticClosureStrictNoveltyCriterion.semantic_closure_strict_novelty_criterion"}
For effective readout refinement, answerable Boolean question algebras, and semantic closure, the following three theorems hold:

1. **Duality between effective readout refinement and Boolean question inclusion** (`effective_refinement_iff_question_inclusion`): After restricting the codomains of $q_{\mathrm{coarse}}$ and $q_{\mathrm{fine}}$ to the labels actually attained on $X$, the coarse effective readout factors through the fine effective readout if and only if every Boolean question answerable from $q_{\mathrm{coarse}}$ is answerable from $q_{\mathrm{fine}}$:

   $$
   \mathrm{EffectiveRefines}(q_{\mathrm{coarse}}, q_{\mathrm{fine}}) \iff \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}).
   $$

2. **Strict effective refinement is equivalent to unlocking a newly answerable Boolean question** (`strict_effective_refinement_iff_new_question`): Strict refinement of the effective readouts holds if and only if $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$ together with at least one Boolean question $p : X \to \mathrm{Bool}$ that is answerable from $q_{\mathrm{fine}}$ but unanswerable from $q_{\mathrm{coarse}}$ ($p \in \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}}) \setminus \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}})$).
3. **Strict novelty criterion via escape from semantic closure** (`semantic_closure_strict_novelty_criterion`): For any existing concept family $\Gamma \subseteq \mathrm{Concept}(X, \mathrm{Output})$ and candidate concept $\mathrm{candidate} : X \to \mathrm{Output}$, adjoining $\mathrm{candidate}$ strictly shrinks the joint indistinguishability kernel if and only if $\mathrm{candidate}$ lies outside the semantic closure of $\Gamma$:

   $$
   \mathrm{jointKernel}(\Gamma \cup \{\mathrm{candidate}\}) \subsetneq \mathrm{jointKernel}(\Gamma) \iff \mathrm{candidate} \notin \mathrm{SemanticClosure}(\Gamma).
   $$
:::

::: {.proof}
In Clause (1), forward factorization $q_{\mathrm{coarse,eff}} = h \circ q_{\mathrm{fine,eff}}$ composes with any coarse question decoder $d$ to give $d \circ q_{\mathrm{coarse,eff}} = (d \circ h) \circ q_{\mathrm{fine,eff}}$; conversely, if $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subseteq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$, testing the indicator Boolean questions $\chi_c(x) := (q_{\mathrm{coarse}}(x) == c)$ for each attained label $c \in \mathrm{range}(q_{\mathrm{coarse}})$ forces $q_{\mathrm{fine}}(x) = q_{\mathrm{fine}}(y) \implies q_{\mathrm{coarse}}(x) = q_{\mathrm{coarse}}(y)$, inducing the unique factor map $h$ on the attained range. Clause (2) combines Clause (1) with its contrapositive on the reverse refinement direction to extract the witnessing new question $p$. Clause (3) notes that $\mathrm{jointKernel}(\Gamma \cup \{\mathrm{candidate}\}) = \mathrm{jointKernel}(\Gamma) \cap \ker(\mathrm{candidate})$ is a strict subset of $\mathrm{jointKernel}(\Gamma)$ if and only if $\mathrm{candidate}$ separates at least one pair $(x,y) \in \mathrm{jointKernel}(\Gamma)$, which is the exact negation of $\mathrm{candidate} \in \mathrm{SemanticClosure}(\Gamma)$.
:::

## 3.2.4 The Coboundary Criterion for Narrative Coherence and Joint Lossless Communication

Finally, we determine when local perspective shifts across overlapping sections of a text assemble into a globally coherent frame, and when multi-channel communication preserves the full distinction kernel of a system.

::: {.theorem #thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication title="Global Frame Transition Coboundary Criterion and Joint Lossless Communication Criterion" lean="D5/S3/ConceptDynamics/Gluing/GlobalFrameCoboundaryCriterion.global_frame_iff_transition_coboundary D5/S3/ConceptDynamics/Communication/JointLosslessCommunicationCriterion.joint_lossless_communication_criterion"}
For group-valued overlap transitions and multi-channel communication, the following two theorems hold:

1. **Coboundary criterion for the existence of a global interpretive frame** (`global_frame_iff_transition_coboundary`): For group-valued transition data $\{t_{ij}(x)\}$ across declared overlaps, global frame coefficients $\{g_i(x)\}$ satisfying $g_i(x) = t_{ij}(x) \cdot g_j(x)$ on every declared overlap exist if and only if there exist local units $\{u_i(x)\}$ factoring the transitions as a coboundary on every declared overlap:

   $$
   t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x).
   $$

2. **Criterion for joint lossless multi-channel communication and non-injective channel counterexample** (`joint_lossless_communication_criterion`): For an indexed family of behavior readouts $\{\mathrm{behavior}_i\}_{i \in I}$ and channel compressors $\{\mathrm{compress}_i\}_{i \in I}$:
   - **Joint injectivity equivalence**: The joint message preserves the full behavior kernel ($\ker(\mathrm{jointMessage}) = \ker(\mathrm{fullBehavior})$) if and only if the combined encoder $\mathrm{jointCompression}$ is injective on the realized behavior profile range $\mathrm{range}(\mathrm{fullBehavior})$;
   - **Sufficiency without necessity of channelwise injectivity**: Injectivity of each $\mathrm{compress}_i$ on $\mathrm{range}(\mathrm{behavior}_i)$ suffices for joint losslessness, but an explicit two-channel Boolean counterexample achieves joint losslessness even though not every channel compressor is injective on its range;
   - **Unique surjective descent to the meet quotient**: Whenever two setoids $\mathrm{first}, \mathrm{second}$ receive compatible surjective factorizations from a surjection $\mathrm{projection} : Y \to W$, there exists a unique surjective descent map $W \to \mathrm{Quotient}(\mathrm{first} \sqcap \mathrm{second})$.
:::

::: {.proof}
In Clause (1), given a global frame with $g_i(x) = t_{ij}(x) \cdot g_j(x)$, setting $u_i(x) := g_i(x)^{-1}$ gives $u_i(x)^{-1} \cdot u_j(x) = g_i(x) \cdot g_j(x)^{-1} = t_{ij}(x)$; conversely, given $t_{ij}(x) = u_i(x)^{-1} \cdot u_j(x)$, setting $g_i(x) := u_i(x)^{-1}$ satisfies all overlap equations. In Clause (2), kernel equality unfolds directly to injectivity on $\mathrm{range}(\mathrm{fullBehavior})$, and on $I = X = \mathrm{Bool}$ taking $\mathrm{behavior}_i(x) = x$ with $\mathrm{compress}_{\mathrm{false}} = \mathrm{id}$ (injective) and $\mathrm{compress}_{\mathrm{true}}(b) = \mathrm{false}$ (constant, non-injective) preserves the full diagonal profile losslessly via the first channel alone.
:::

## 3.2.5 Worked Examples: Horizon Non-Fusion, Erotetic Boolean Algebras, and $\mathbb{Z}_2$ Narrative Coboundaries

We now work through by hand the mutual-recognition countermodel, the erotetic question algebra on a three-state domain, and the $\mathbb{Z}_2$ narrative coboundary test.

::: {.example #ex-wp-ch03-s02-horizon-mutual-recognition-and-coboundary-table title="Hand Calculation of Mutual-Recognition Failure, Three-State Question Algebras, and Z2 Narrative Coboundaries"}
**Calculation 1: Separate realizability without mutual recognition on $\mathrm{Bool}$ (`separate_realizability_does_not_imply_mutual_recognition`).**
Let the set of admissible textual worlds be $\mathrm{Adm} = \{w_0, w_1\} = \{\mathrm{false}, \mathrm{true}\}$, and let both interpreters use the identity readout $C_1(w) = C_2(w) = w$ while reporting opposite claims $b_1 = \mathrm{false}$ and $b_2 = \mathrm{true}$:

- **Interpreter 1's separate witness**: At $w_0 = \mathrm{false} \in \mathrm{Adm}$, $C_1(w_0) = \mathrm{false} = b_1$ holds;
- **Interpreter 2's separate witness**: At $w_1 = \mathrm{true} \in \mathrm{Adm}$, $C_2(w_1) = \mathrm{true} = b_2$ holds;
- **Joint mutual-recognition check**: Testing both worlds in $\mathrm{Adm}$ against the joint requirement $C_1(w) = b_1 \land C_2(w) = b_2$:
  - At $w_0 = \mathrm{false}$: $C_1(w_0) = b_1$ holds, but $C_2(w_0) = \mathrm{false} \neq b_2$;
  - At $w_1 = \mathrm{true}$: $C_2(w_1) = b_2$ holds, but $C_1(w_1) = \mathrm{true} \neq b_1$.

Because $\mathrm{Adm} \cap C_1^{-1}(b_1) \cap C_2^{-1}(b_2) = \emptyset$, the two readings fail $\mathrm{MutuallyRecognized}(\mathrm{Adm}, C_1, C_2, (b_1, b_2))$.

**Calculation 2: Erotetic Boolean question duality and semantic closure on a 3-state text space $X = \{s_0, s_1, s_2\}$ (`strict_effective_refinement_iff_new_question` and `semantic_closure_strict_novelty_criterion`).**
Compare a coarse interpretive readout $q_{\mathrm{coarse}} : X \to \{A, B\}$ mapping $\{s_0, s_1\} \mapsto A$ and $\{s_2\} \mapsto B$ with a fine readout $q_{\mathrm{fine}} : X \to \{0, 1, 2\}$ separating all three states. Representing each Boolean question $p : X \to \mathrm{Bool}$ as a truth table triple $(p(s_0), p(s_1), p(s_2)) \in \{0,1\}^3$:

| Horizon Level | Kernel Partition | Size $|\mathcal{Q}_{\mathrm{Bool}}|$ | Answerable Boolean Questions $(p(s_0), p(s_1), p(s_2))$ | Semantic Closure Diagnosis |
| :--- | :---: | :---: | :---: | :--- |
| **Coarse Horizon $q_{\mathrm{coarse}}$** | $\{\{s_0, s_1\}, \{s_2\}\}$ | $2^2 = 4$ | $(0,0,0),\ (1,1,0),\ (0,0,1),\ (1,1,1)$ | Every concept with $p(s_0)=p(s_1)$ lies in the semantic closure |
| **Fine Horizon $q_{\mathrm{fine}}$** | $\{\{s_0\}, \{s_1\}, \{s_2\}\}$ | $2^3 = 8$ | The $4$ above $+$ $4$ new questions: $(1,0,0), (0,1,0), (1,0,1), (0,1,1)$ | The question $p^*(s) = (s == s_0) = (1,0,0)$ escapes the coarse closure |

Here $\mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{coarse}}) \subsetneq \mathcal{Q}_{\mathrm{Bool}}(q_{\mathrm{fine}})$, and the newly answerable question $p^* = (1,0,0)$ is precisely a concept outside $\mathrm{SemanticClosure}(\{q_{\mathrm{coarse}}\})$ that splits the merged block $\{s_0, s_1\}$.

**Calculation 3: Narrative coherence across three overlapping chapters under the irony group $G = \mathbb{Z}_2 = \{+1, -1\}$ (`global_frame_iff_transition_coboundary`).**
Consider a philosophical dialogue with three pairwise overlapping chapters $I = \{1, 2, 3\}$, where each chapter carries either a literal reading ($+1$) or an ironic inversion ($-1$), linked by overlap transitions $t_{ij} \in \{+1, -1\}$:

1. **Coboundary-compatible narrative**: Suppose $t_{12} = -1$ (Chapters 1 and 2 invert perspective), $t_{23} = -1$ (Chapters 2 and 3 invert perspective), and $t_{13} = +1$ (Chapters 1 and 3 agree). Choosing local units $u_1 = +1, u_2 = -1, u_3 = +1$ factors every transition as $t_{ij} = u_i^{-1} u_j$ and yields the globally coherent frame $g_1 = +1$ (literal), $g_2 = -1$ (ironic), $g_3 = +1$ (literal).
2. **Frustrated non-coboundary narrative**: If every pairwise overlap demands an ironic inversion ($t_{12} = t_{23} = t_{13} = -1$), the holonomy product around the triangle is $t_{12} t_{23} t_{31} = (-1)^3 = -1 \neq +1$. Because any coboundary satisfies $(u_1^{-1} u_2)(u_2^{-1} u_3)(u_3^{-1} u_1) = +1$, no global interpretive frame $(g_1, g_2, g_3) \in \mathbb{Z}_2^3$ exists.
:::

::: {.viz src="naming-loop" preset="coboundary" height="500"}
**Case 1 of Calculation 3: the three chapters make one book.** The three vertices of the triangle are the three chapters, and the edges carry the transitions $t_{12} = -1$, $t_{23} = -1$, $t_{13} = +1$. The arrows start from the reading $+1$ of chapter 1, pass $-1$ to chapter 2 and $+1$ to chapter 3, and back at chapter 1 they require $+1$, as at the start. Checking the eight readings one by one, exactly two, $u = (+1, -1, +1)$ and $(-1, +1, -1)$, satisfy $t_{ij} = u_i^{-1} u_j$. This is the side of Theorem [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication] where the transitions are a coboundary and a global frame exists.
:::

Make the third transition an ironic flip as well, and the product round the loop turns from $+1$ to $-1$: the three chapters no longer fit together.

::: {.viz src="naming-loop" preset="frustrated" height="500"}
**Case 2 of Calculation 3: three ironic flips, and the loop contradicts itself.** Starting from $+1$ at chapter 1, chapter 2 gets $-1$ and chapter 3 gets $+1$, and back at chapter 1 the loop requires $-1$. The product round the loop is $t_{12} t_{23} t_{31} = (-1)^3 = -1$, while every coboundary gives $+1$; none of the eight readings fits, and no global frame exists.
:::

## 3.2.6 Philosophical History Coordinates and Formal Evidence Boundaries

::: {.remark #rem-wp-ch03-s02-schleiermacher-gadamer-hintikka-boundaries title="Bridging Continental Hermeneutics and Analytic Erotetic Logic"}
The nine machine-checked theorems in this section forge a direct mathematical bridge between continental hermeneutics and analytic philosophy of language:

- **Demystifying the hermeneutic circle**: In Heidegger and Gadamer, the circular interplay between fore-conception and textual revision is often presented as lying beyond formal logic. Theorem [@thm-wp-ch03-s02-hermeneutic-fixed-points-and-horizon-fusion] demonstrates that stagewise convergence, horizon-dependent fixed-point selection, the actuality gap between internal coherence and external truth, and the joint-witness condition for horizon fusion all admit axiom-free (`axioms = []`) constructive characterizations.
- **Collingwood and Gadamer's question-answer thesis as a mathematical duality**: Collingwood's (*An Autobiography*, 1939) and Gadamer's (*Truth and Method*, 1960) claim that a conceptual horizon is individuated by the questions it can answer is proved in Theorem [@thm-wp-ch03-s02-erotetic-duality-and-semantic-novelty] (`effective_refinement_iff_question_inclusion` and `strict_effective_refinement_iff_new_question`) to be an exact mathematical duality between effective readout refinement and Boolean question-algebra inclusion.
- **Cohomological obstructions to textual unity**: Theorem [@thm-wp-ch03-s02-narrative-coherence-coboundary-and-joint-communication] (`global_frame_iff_transition_coboundary`) identifies global narrative coherence across overlapping passages with the $1$-coboundary condition $t_{ij} = u_i^{-1} u_j$, previewing the sheaf-theoretic and mereological gluing obstructions that we investigate systematically in [Section 4.1](ch04-s01-leibniz-indiscernibility-and-mereological-gluing.md).
:::
