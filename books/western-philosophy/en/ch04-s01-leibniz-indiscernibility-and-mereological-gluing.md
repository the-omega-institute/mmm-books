# 4.1 Leibniz's Identity of Indiscernibles, Mereological Gluing, and Local-to-Global Obstructions

In the introduction to [Chapter 4](ch04-metaphysics-identity-and-causation.md), we saw that metaphysical inquiry into being and identity revolves around three progressively deeper structural questions: **First, when is a family of properties rich enough to individuate every distinct entity in a domain? Second, when we move from passive observation to active experimental manipulation, which new actions genuinely expand our ontological resolution, and which merely relabel existing continuation profiles redundantly? Third, when we possess locally compatible descriptions across overlapping parts or subsystems, when do those local fragments glue uniquely into a coherent global whole, and when does a topological or combinatorial obstruction block global realization?**

This section places these three classical metaphysical problems onto an exact concept-dynamics and sheaf-theoretic foundation:

1. **Leibniz's Principle of the Identity of Indiscernibles (PII) and Max Black's two spheres**: In his *Discourse on Metaphysics* (§9) and *Monadology* (§9), Gottfried Wilhelm Leibniz maintained that no two substances in nature can share all their qualitative properties while remaining numerically distinct. In 1952, Max Black (*The Identity of Indiscernibles*) challenged the necessity of PII with a famous countermodel: a radially symmetric universe containing nothing except two qualitatively identical iron spheres $a$ and $b$ at a fixed distance from each other. Relative to any family of purely qualitative (non-indexical) readouts $\{q_i\}_{i \in I}$, every property of $a$ equals the corresponding property of $b$. Rather than treating PII as a dogmatic axiom or discarding it outright, we formulate it as a **three-way equivalence criterion (TFAE) for the joint faithfulness of an observational repertoire $\{q_i\}_{i \in I}$**: a family of property readouts satisfies Leibniz's PII if and only if its joint readout map is injective, and if and only if its joint equality kernel collapses to the diagonal $\Delta_X$.
2. **Operational ontology contraction versus invariance under duplicate action labels**: Following W. V. O. Quine's (*Ontological Relativity*, 1969) maxim "no entity without identity" and Percy Bridgman's operationalism, entities in an operational ontology are individuated by their continuation profiles across an allowed repertoire of actions $A$. Expanding the allowed action repertoire from $A_0$ to $A_1 \supseteq A_0$ monotonically shrinks the operational indistinguishability relation, removing every pair of states separated by a newly allowed action. Conversely, what happens if a theory inflates its action vocabulary by adding duplicate action labels that merely copy the continuation profiles of existing representative actions? We prove that **duplicate action labels induce a canonical bijection on the effective action-profile quotient space and leave its base-two logarithmic ontological capacity completely invariant.**
3. **Mereological and sheaf-theoretic gluing: pairwise equalizer equivalence versus frustration obstructions**: Across the metaphysics of part and whole—from Edmund Husserl's Third *Logical Investigation* and Stanislaw Lesniewski's classical mereology to contemporary debates on local-to-global supervenience—the central challenge is determining when local states amalgamate into a global state. In category-theoretic sheaf theory, whenever a type-valued presheaf satisfies the sheaf condition over a pullback cover, restriction induces a canonical equivalence between global sections and the pairwise equalizer of compatible local sections: every compatible family comes from a **unique** global section. By contrast, for relational local laws lacking sheaf exactness, pairwise marginal agreement on every single-coordinate overlap can still be globally obstructed by an odd frustration cycle!

## 4.1.1 Formal Definitions of Joint Faithfulness, Action-Profile Quotients, and Sheaf Equalizers

We first define the joint kernel of an indexed family of readouts, action-profile quotients under duplicate action extensions, the pairwise overlap equalizer of a presheaf, and pairwise Boolean local laws.

::: {.definition #def-wp-ch04-s01-leibniz-operational-and-sheaf-gluing title="Joint Readout Kernels, Action-Profile Quotients, Sheaf Pairwise Equalizers, and Local Law Overlaps"}
Let $X$ be an underlying carrier type of states or particulars.

1. **Indexed readout families, joint readouts, and joint equality kernels**: Given an index type $I$ and an indexed family of concept readouts $q_i : X \to Y_i$ ($i \in I$), the **joint readout** is the dependent product map $\mathrm{jointReadout}(q) : X \to \prod_{i \in I} Y_i$ defined by $x \mapsto (q_i(x))_{i \in I}$. Its **joint kernel** is the binary relation:

   $$
   \mathrm{jointKernel}(q) := \{(x, x') \in X \times X \mid \forall i \in I,\ q_i(x) = q_i(x')\},
   $$

   and the **diagonal relation** on $X$ is $\Delta_X := \{(x, x') \in X \times X \mid x = x'\}$.
2. **Operational indistinguishability and action-profile quotients**:
   - Given a state carrier $\mathrm{State}$, an action set $A$, a transition map $\mathrm{act} : A \to \mathrm{State} \to \mathrm{State}$, and an observation map $\mathrm{observe} : \mathrm{State} \to \mathrm{Output}$, the continuation profile of state $s$ at action $a \in A$ is $\mathrm{profile}(s)(a) := \mathrm{observe}(\mathrm{act}(a, s))$, and the **operational indistinguishability relation** is $\mathrm{Indist}(A) := \{(s_1, s_2) \mid \forall a \in A,\ \mathrm{profile}(s_1)(a) = \mathrm{profile}(s_2)(a)\}$;
   - Let a finite original action set $A$ embed via $e : A \hookrightarrow A_{\mathrm{ext}}$ into a finite extended action set $A_{\mathrm{ext}}$ equipped with a left-inverse representative map $r : A_{\mathrm{ext}} \to A$ ($r \circ e = \mathrm{id}_A$) such that every extended action $\tilde{a} \in A_{\mathrm{ext}}$ duplicates the full continuation profile of its representative $r(\tilde{a}) \in A$. Denote the resulting **action-profile quotient spaces** by $X / {\sim_A}$ and $X / {\sim_{A_{\mathrm{ext}}}}$, with base-two logarithmic ontological capacity $\log_2 |X / {\sim}|$.
3. **Compatible local families and the pairwise overlap equalizer of a presheaf**: For a cover $\{U_i \to U\}_{i \in I}$ with pullbacks $U_i \times_U U_j$ in a category $\mathcal{C}$ and a type-valued presheaf $F : \mathcal{C}^{\mathrm{op}} \to \mathrm{Type}$, the **pairwise equalizer** (space of compatible local families in the overlap diagram) consists of tuples of local sections $(s_i \in F(U_i))_{i \in I}$ whose restrictions to every pairwise pullback agree ($s_i|_{U_i \times_U U_j} = s_j|_{U_i \times_U U_j}$).
4. **Pairwise Boolean local laws and one-coordinate overlap marginals**: On the three pairwise coordinate planes $(a,b), (b,c), (a,c)$ of $\mathrm{Bool}^3$, define the local equality constraint $\mathrm{sameLaw} := \{(u,v) \in \mathrm{Bool}^2 \mid u = v\}$ and the local disequality constraint $\mathrm{differentLaw} := \{(u,v) \in \mathrm{Bool}^2 \mid u \neq v\}$.
:::

## 4.1.2 The Threefold Equivalence Criterion for Leibniz's Identity of Indiscernibles

Our first theorem establishes the exact threefold equivalence between joint readout injectivity, Leibniz's Principle of the Identity of Indiscernibles, and diagonal collapse of the joint equality kernel.

::: {.theorem #thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae title="Threefold Equivalence Criterion for Joint Faithfulness and Leibniz's PII (TFAE)" lean="D5/S3/ConceptDynamics/Faithfulness/JointFaithfulnessLeibnizCriterion.joint_faithfulness_tfae"}
For any state carrier $X$ and any indexed family of property readouts $\{q_i : X \to Y_i\}_{i \in I}$, the following three statements are equivalent (TFAE):

1. **Injectivity of the Joint Readout**: The combined map $\mathrm{jointReadout}(q) : X \to \prod_{i \in I} Y_i$ is injective;
2. **Leibniz's Identity of Indiscernibles Relative to $\{q_i\}_{i \in I}$**: Agreement under every member readout in the family implies numerical identity of states:

   $$
   \forall x, y \in X,\quad (\forall i \in I,\ q_i(x) = q_i(y)) \implies x = y;
   $$

3. **Collapse of the Joint Kernel to the Diagonal**: The joint equality kernel of the family equals the identity diagonal on $X$:

   $$
   \mathrm{jointKernel}(q) = \Delta_X.
   $$
:::

::: {.proof}
$(1) \iff (2)$: By function extensionality (`funext`) on the dependent product $\prod_{i \in I} Y_i$, $\mathrm{jointReadout}(q)(x) = \mathrm{jointReadout}(q)(y)$ holds if and only if $\forall i \in I,\ q_i(x) = q_i(y)$; unfolding injectivity of $\mathrm{jointReadout}(q)$ yields Statement (2) verbatim. $(2) \iff (3)$: Because reflexivity of equality always guarantees $\Delta_X \subseteq \mathrm{jointKernel}(q)$, set equality $\mathrm{jointKernel}(q) = \Delta_X$ holds if and only if $\mathrm{jointKernel}(q) \subseteq \Delta_X$, which unpacks directly to Statement (2).
:::

Theorem [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae] clarifies the logical status of Leibniz's PII: whereas the *Indiscernibility of Identicals* ($\Delta_X \subseteq \mathrm{jointKernel}(q)$) holds unconditionally by substitution of equals, the *Identity of Indiscernibles* ($\mathrm{jointKernel}(q) \subseteq \Delta_X$) is the exact mathematical test of whether the chosen property repertoire $\{q_i\}_{i \in I}$ is **jointly faithful** on the domain $X$. In Max Black's two-sphere universe, the repertoire of pure qualitative predicates $I_{\mathrm{qual}}$ leaves $(a,b) \in \mathrm{jointKernel}(I_{\mathrm{qual}}) \setminus \Delta_X$; adjoining a symmetry-breaking relational or historical coordinate shrinks the joint kernel to $\Delta_X$.

::: {.viz src="same-readings" preset="black" height="500"}
**Only an anchor parts the two spheres.** Mass and shape read the same on the spheres a and b, which therefore share one magenta frame, and the cells $(a, b)$ and $(b, a)$ of the joint-kernel matrix on the right are magenta; once the position anchor is added the readings part, the magenta cells vanish, and only the cyan diagonal is left (Theorem [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae]).
:::

## 4.1.3 Operational Ontology: Action-Expansion Contraction versus Duplicate-Label Invariance

When ontology is probed through active operations rather than static predicates, adding genuinely new experimental interventions contrasts sharply with adding synonymous action labels.

::: {.theorem #thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance title="Action-Expansion Indistinguishability Law and Duplicate-Action-Label Invariance" lean="D5/S3/ConceptDynamics/OperationalOntology/ActionExpansionIndistinguishabilityLaw.action_expansion_indistinguishability_law D5/S3/ConceptDynamics/OperationalOntology/DuplicateActionLabelInvariance.duplicate_action_labels_preserve_effective_space"}
For operational indistinguishability under genuine action expansion versus duplicate action relabeling, the following two theorems hold:

1. **Monotone shrinkage of operational indistinguishability under action expansion** (`action_expansion_indistinguishability_law`):
   - **Antitone contraction**: Increasing the allowed action set from $A_0$ to $A_1 \supseteq A_0$ can only shrink the set of state pairs whose observed outputs agree after every allowed action: $\mathrm{Indist}(A_1) \subseteq \mathrm{Indist}(A_0)$;
   - **Exact removal of separated pairs**: Any formerly indistinguishable pair $(s_1, s_2) \in \mathrm{Indist}(A_0)$ that yields distinct observed outputs under some newly allowed action $a \in A_1 \setminus A_0$ is removed from $\mathrm{Indist}(A_1)$;
   - **Strict Boolean shrinkage witness**: An explicit Boolean action model exhibits strict inclusion $\mathrm{Indist}(A_1) \subsetneq \mathrm{Indist}(A_0)$.
2. **Invariance of the effective ontological space under duplicate action labels** (`duplicate_action_labels_preserve_effective_space`): For finite original and extended action sets $A \hookrightarrow A_{\mathrm{ext}}$, assume the representative map $r : A_{\mathrm{ext}} \to A$ is a left inverse to the embedding $e$ and each extended action $\tilde{a} \in A_{\mathrm{ext}}$ duplicates its representative's full continuation profile. Then:
   - The induced canonical map between action-profile quotients is **bijective** ($X / {\sim_{A_{\mathrm{ext}}}} \cong X / {\sim_A}$);
   - Their quotient cardinalities and base-two logarithmic ontological capacities are identical:

     $$
     \log_2 |X / {\sim_{A_{\mathrm{ext}}}}| = \log_2 |X / {\sim_A}|.
     $$
:::

::: {.proof}
In Clause (1), universal quantification over $A_1$ restricts to $A_0 \subseteq A_1$, and any separating action $a \in A_1 \setminus A_0$ directly refutes membership in $\mathrm{Indist}(A_1)$; expanding from the empty action set to a singleton readout action on $\mathrm{Bool}$ witnesses strict shrinkage. In Clause (2), because $r \circ e = \mathrm{id}_A$ and every $\tilde{a} \in A_{\mathrm{ext}}$ duplicates the continuation profile of $r(\tilde{a}) \in A$, two states agree across all actions in $A_{\mathrm{ext}}$ if and only if they agree across all actions in $A$; hence the quotient equivalence relations coincide, inducing a bijection of finite quotients and equality of $\log_2$ cardinalities.
:::

Theorem [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance], clause (2) formalizes a quantitative version of Ockham's Razor: proliferating theoretical action labels $\tilde{a} \in A_{\mathrm{ext}}$ whose empirical continuation profiles merely duplicate existing operations $r(\tilde{a}) \in A$ adds zero bits ($\Delta \log_2 |X/{\sim}| = 0$) to the effective ontological state space.

::: {.viz src="same-readings" preset="relabel" height="500"}
**New names add no bit, a new action adds one.** The action $a_1$ first splits the four states into two magenta frames (1 bit); $a_1'$ and $a_1''$ are only new names for $a_1$, and adding them changes no frame; only the new action $a_2$, which reads the second bit, splits them into four cyan singletons, raising the capacity to 2 bits and shrinking the joint kernel to the diagonal (Theorem [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance]).
:::

## 4.1.4 Sheaf Pairwise Equalizer Gluing versus Mereological Local-Law Obstructions

We now turn to the mereological question of part and whole: when do locally compatible descriptions glue into a unique global reality?

::: {.theorem #thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction title="Sheaf Pairwise Equalizer Equivalence and Local-Law Gluing Obstruction" lean="D5/S3/ConceptDynamics/Gluing/SheafPairwiseEqualizer.sheaf_sections_equiv_pairwise_equalizer D5/S3/ConceptDynamics/Gluing/LocalLawGluingObstruction.compatible_local_laws_can_lack_global_state"}
For local-to-global amalgamation, exact sheaf gluing and relational frustration obstructions stand in sharp contrast:

1. **Equivalence between global sheaf sections and the pairwise overlap equalizer** (`sheaf_sections_equiv_pairwise_equalizer`): For a cover with pullbacks and a type-valued presheaf $F$ satisfying the sheaf condition for the cover's presieve, restriction induces an equivalence (bijection) between **global sections** and **compatible local families in the pairwise overlap equalizer diagram**; in particular, every family of local sections that agrees on all pairwise pullback overlaps comes from **exactly one** global section.
2. **Pairwise overlap-compatible local laws can lack any global state** (`compatible_local_laws_can_lack_global_state`): On three Boolean variables $(a, b, c) \in \mathrm{Bool}^3$, the three pairwise local constraints $a = b$ ($\mathrm{sameLaw}$), $b = c$ ($\mathrm{sameLaw}$), and $a \neq c$ ($\mathrm{differentLaw}$) satisfy:
   - **Identical one-coordinate overlap marginals**: On every single-coordinate overlap ($a$, $b$, or $c$), the sets of allowed Boolean values induced by the incident local constraints coincide identically with $\{\mathrm{false}, \mathrm{true}\}$;
   - **Complete global obstruction**: No global Boolean triple $(a, b, c) \in \mathrm{Bool}^3$ satisfies all three local constraints simultaneously.
:::

::: {.proof}
In Clause (1), pullbacks reduce the presieve matching-family condition to pairwise equality on $U_i \times_U U_j$, and the sheaf condition (`IsSheafFor`) supplies existence and uniqueness of the global amalgamation for each compatible tuple, yielding mutually inverse maps between global sections and the pairwise equalizer. In Clause (2), both $\mathrm{sameLaw}$ and $\mathrm{differentLaw}$ project onto $\{\mathrm{false}, \mathrm{true}\}$ in each coordinate, whereas any global triple $(a,b,c)$ satisfying $a = b$ and $b = c$ must satisfy $a = c$ by transitivity, contradicting $a \neq c$.
:::

Juxtaposing the two clauses of Theorem [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction] illuminates the exact geometry of mereological composition:

- When local descriptions specify **concrete local sections of a sheaf** agreeing on pairwise pullback overlaps (Clause (1)), the pairwise equalizer condition guarantees a unique, ambiguity-free global amalgamation;
- When local descriptions specify only **underdetermined relational constraint sets** (Clause (2)), agreement of one-coordinate marginal projections cannot substitute for a compatible section family, and non-trivial cycle parity (holonomy) blocks every candidate global world state.

::: {.viz src="same-readings" preset="sections" height="500"}
**Compatible sections, exactly one whole.** The edges carry definite values, (T, F) on a–b, (F, T) on b–c and (T, T) on a–c, which agree pairwise at the three overlapping vertices. Of the 8 candidates on the right only the row (T, F, T) has three cyan ✓, and the triangle shows this glued global section (Theorem [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction], clause (1)). Replace the sections by the laws $a = b$, $b = c$, $a \neq c$ and the frustration of clause (2) appears: all 8 candidates fail.
:::

## 4.1.5 Worked Examples: Black's Spheres, Action-Profile Quotients, and Sheaf Gluing

We verify all three theorems by explicit finite hand calculation.

::: {.example #ex-wp-ch04-s01-black-spheres-action-quotient-and-sheaf-gluing title="Hand Calculation of Black's Two Spheres, Action-Profile Capacities, and Sheaf versus Frustrated Gluing"}
**Calculation 1: Joint kernels on Max Black's two-sphere universe $X = \{a, b\}$ (`joint_faithfulness_tfae`).**
Let the domain consist of two distinct spheres $X = \{a, b\}$ ($a \neq b$). Compare two readout families:

- **Purely qualitative intrinsic repertoire $\Gamma_{\mathrm{qual}} = \{q_{\mathrm{mass}}, q_{\mathrm{shape}}\}$**: Both spheres have mass $1$ and spherical shape, so $\mathrm{jointReadout}(a) = (1, \mathrm{Sphere}) = \mathrm{jointReadout}(b)$. The joint readout fails injectivity, and $\mathrm{jointKernel}(\Gamma_{\mathrm{qual}}) = \{(a,a), (b,b), (a,b), (b,a)\} \neq \Delta_X$, violating Leibniz's PII relative to $\Gamma_{\mathrm{qual}}$.
- **Anchored repertoire $\Gamma_{\mathrm{full}} = \Gamma_{\mathrm{qual}} \cup \{q_{\mathrm{anchor}}\}$**: Adjoining a baptismal or relational orientation readout $q_{\mathrm{anchor}}(a) = 0,\ q_{\mathrm{anchor}}(b) = 1$ yields $\mathrm{jointReadout}(a) = (1, \mathrm{Sphere}, 0) \neq (1, \mathrm{Sphere}, 1) = \mathrm{jointReadout}(b)$, collapsing $\mathrm{jointKernel}(\Gamma_{\mathrm{full}})$ to the diagonal $\Delta_X = \{(a,a), (b,b)\}$ and restoring PII.

**Calculation 2: Action expansion versus duplicate action labels on a 4-state system (`action_expansion_indistinguishability_law` and `duplicate_action_labels_preserve_effective_space`).**
Let $X = \{s_{00}, s_{01}, s_{10}, s_{11}\}$ have hidden bits $(b_1, b_2) \in \{0,1\}^2$. Let action $a_1$ observe bit $b_1$, action $a_2$ observe bit $b_2$, and duplicate action labels $a_1', a_1''$ replicate $a_1$'s continuation profile ($r(a_1') = r(a_1'') = a_1$):

| Action Repertoire | Allowed Actions | Quotient Partition $X / {\sim}$ | Quotient Size $|X/{\sim}|$ | Ontological Capacity $\log_2 |X/{\sim}|$ | Operational Diagnosis |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Baseline $A_0$** | $\{a_1\}$ | $\{\{s_{00}, s_{01}\},\ \{s_{10}, s_{11}\}\}$ | $2$ | $\log_2 2 = 1\text{ bit}$ | Resolves first bit $b_1$ only |
| **Duplicate Extension $A_{\mathrm{dup}}$** | $\{a_1, a_1', a_1''\}$ | $\{\{s_{00}, s_{01}\},\ \{s_{10}, s_{11}\}\}$ | $2$ | $\log_2 2 = 1\text{ bit}$ | Quotient bijection preserved; $0\text{ bits}$ gained |
| **Genuine Expansion $A_1$** | $\{a_1, a_2\}$ | $\{\{s_{00}\}, \{s_{01}\}, \{s_{10}\}, \{s_{11}\}\}$ | $4$ | $\log_2 4 = 2\text{ bits}$ | Kernel shrinks strictly to diagonal $\Delta_X$ |

**Calculation 3: Sheaf pairwise-equalizer gluing versus odd-cycle relational frustration on $U = \{1, 2, 3\}$ (`sheaf_sections_equiv_pairwise_equalizer` and `compatible_local_laws_can_lack_global_state`).**
Cover the three-point space $U = \{1, 2, 3\}$ by three two-point patches $U_1 = \{1,2\}$, $U_2 = \{2,3\}$, and $U_3 = \{1,3\}$ carrying the Boolean assignment presheaf $F(V) = \mathrm{Bool}^V$:

1. **Unique sheaf amalgamation of a compatible section family**: Pick local sections $s_1 = (\mathrm{true}, \mathrm{false}) \in F(U_1)$, $s_2 = (\mathrm{false}, \mathrm{true}) \in F(U_2)$, and $s_3 = (\mathrm{true}, \mathrm{true}) \in F(U_3)$. On the three pairwise overlaps:

   - On $U_1 \cap U_2 = \{2\}$: $s_1(2) = \mathrm{false} = s_2(2)$;
   - On $U_2 \cap U_3 = \{3\}$: $s_2(3) = \mathrm{true} = s_3(3)$;
   - On $U_1 \cap U_3 = \{1\}$: $s_1(1) = \mathrm{true} = s_3(1)$.

   Because $(s_1, s_2, s_3)$ belongs to the pairwise equalizer and $F$ is a sheaf, it glues to the unique global section $s = (\mathrm{true}, \mathrm{false}, \mathrm{true}) \in \mathrm{Bool}^3$.
2. **Relational frustration of marginally compatible local laws**: When we specify only local constraint sets $R_{12} = \{a = b\}$, $R_{23} = \{b = c\}$, and $R_{13} = \{a \neq c\}$, each constraint projects onto $\{\mathrm{false}, \mathrm{true}\}$ on every single-vertex overlap, yet no tuple of local sections $(s_1 \in R_{12}, s_2 \in R_{23}, s_3 \in R_{13})$ can enter the pairwise equalizer because $a = b = c$ contradicts $a \neq c$.
:::

## 4.1.6 Philosophical History Coordinates and Formal Evidence Boundaries

::: {.remark #rem-wp-ch04-s01-leibniz-black-quine-sheaf-boundaries title="From Leibniz's Monadology and Black's Spheres to Sheaf-Theoretic Metaphysics"}
The five machine-checked theorems in this section draw three sharp lessons for contemporary metaphysics:

- **Relativizing Leibniz's PII to a property repertoire**: Theorem [@thm-wp-ch04-s01-leibniz-joint-faithfulness-tfae] replaces intractable debates over whether PII is an a priori truth with an exact diagnostic test: PII holds relative to $\{q_i\}_{i \in I}$ if and only if $\mathrm{jointKernel}(q) = \Delta_X$.
- **Quantitative Ockham's Razor in operational ontology**: Theorem [@thm-wp-ch04-s01-operational-ontology-expansion-and-redundancy-invariance] distinguishes genuine experimental expansion (which strictly shrinks $\mathrm{Indist}(A)$) from nominal proliferation of duplicate action labels (which leaves the quotient $X/{\sim}$ and its logarithmic capacity $\log_2 |X/{\sim}|$ invariant).
- **Sheaf exactness versus holistic frustration in mereology**: Theorem [@thm-wp-ch04-s01-sheaf-equalizer-and-mereological-gluing-obstruction] explains why local-to-global supervenience (such as David Lewis's Humean supervenience mosaic) succeeds without obstruction when local data specify compatible sections of a sheaf (`sheaf_sections_equiv_pairwise_equalizer`), yet fails dramatically when local laws impose relational parity constraints with nontrivial holonomy (`compatible_local_laws_can_lack_global_state`).
:::
