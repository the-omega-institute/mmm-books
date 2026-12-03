# 6.1 Confucian Reciprocity (Shu), Mohist Impartial Care, and Symmetric Group Orbit Decomposition

In the [Chapter 6 Introduction](ch06-causal-jet-triad-and-horizon.md), we observed that when philosophical inquiry steps from the internal time-consciousness of a single observer into an intersubjective social world populated by many interacting agents, the central structural problem of ethics is **how to extract universal moral norms from local perspectives indexed by proper-name labels ("I", "you", "this role", "that role")**.

Across classical Chinese philosophy and Western moral philosophy, three towering traditions address this problem: Confucius's principle of **empathetic reciprocity** (*shu*, *Analects* 15.24) and **analogical role comparison** (*neng jin qu pi*, *Analects* 6.30), Mozi's doctrine of **impartial care and mutual benefit** (*jian xiang ai, jiao xiang li*, *Mozi* Chapters 14–16), and Immanuel Kant's **Universal Law Formula of the Categorical Imperative** (*Groundwork of the Metaphysics of Morals*, 1785). In this section, we establish eight certified theorems within formal concept dynamics that unify these traditions through symmetric-group actions, role-orbit quotient factorization, and quantitative symmetric allocation laws.

---

## 6.1.1 Confucian Reciprocity (Shu) and Mohist Impartial Care (Jian'ai): The Role-Natural Universal Core and the Non-Universality of Named Privilege

When Zigong asked Confucius, "Is there a single word that can serve as a guide for practice throughout one's entire life?", the Master replied: "Is it not **reciprocity** (*shu*)? What you do not wish for yourself, do not impose upon others" (*Analects* 15.24). In *Analects* 6.30, Confucius stated the positive counterpart of this method: "The humane person, wishing to establish themselves, establishes others; wishing to advance themselves, advances others. To be able to draw analogies from what is near at hand (*neng jin qu pi*)—this may be called the method of humaneness." Drawing an analogy from what is near at hand consists precisely in **exchanging the positions of actor (self) and recipient (other)** in a dyadic interaction and testing whether the normative evaluation survives that role reversal.

In a general multi-agent normative structure, which fundamental ethical properties remain naturally invariant under every relabeling (type equivalence) of agents? And conversely, if a normative schema ties unilateral privilege to a fixed named role, can it ever qualify as a universal moral law?

Formal concept dynamics answers both questions through two foundational theorems:

1. **Role-Naturality of the Fourfold Structural Universal Core (`structural_universal_core_is_role_natural`)**: On any agent type $A$, a normative profile specifies standing, dyadic permissions, harm constraints, and communication norms. Its **structural universal core** is the fourfold conjunction of **equal standing**, **reciprocity** (symmetry of the permission relation under exchange of actor and recipient), **non-harm**, and **truthful treatment**. Theorem `structural_universal_core_is_role_natural` proves that transporting a normative profile along any equivalence (`Equiv`) of agent types preserves and reflects this fourfold universal core! Equal standing, reciprocity, non-harm, and truthfulness are completely independent of proper-name indexicals; they are role-natural invariants of the relational structure itself.
2. **Failure of Permutation Invariance for Fixed Named Privilege (`named_privilege_is_not_universal`)**: Consider on the binary role type $\mathrm{Bool} = \{\mathtt{false}, \mathtt{true}\}$ the schema `NamedPrivilege false`, which grants the fixed named role $\mathtt{false}$ unilateral permission to act toward every recipient while denying symmetric standing to its counterpart. Theorem `named_privilege_is_not_universal` proves that relabeling both roles via the nontrivial permutation destroys schema truth (`¬IsUniversalSchema (NamedPrivilege false)`). This provides the exact algebraic archetype of both the Kantian prohibition against making oneself an exception to a universal law and the Confucian-Mohist rejection of egoistic partiality.

::: {.definition #def-oph-ch06-s01-normative-profile-orbit-and-symmetric-allocation title="Structural Universal Core, Role-Swap Orbit Quotient, Equivariant Responsibility Allocation, and Symmetric Gain Allocation"}
Let $I$ be a role type (taking $I = \operatorname{Fin} n$ in the finite case), and let $\operatorname{Perm}(I)$ denote the symmetric group of all permutations of $I$.

1. **Structural Universal Core and Named Privilege Schema**: On an agent type $A$, **reciprocity** is the symmetry of the dyadic permission relation $\operatorname{permitted} : A \to A \to \mathrm{Prop}$ under actor-recipient exchange ($\forall a, b \in A,\; \operatorname{permitted}(a, b) \leftrightarrow \operatorname{permitted}(b, a)$); the **structural universal core** is the conjunction of equal standing, reciprocity, non-harm, and truthful treatment. A schema is **universal** (`IsUniversalSchema`) if its truth is invariant under all role permutations; `NamedPrivilege false` denotes the schema assigning unilateral action permission exclusively to the fixed Boolean role $\mathtt{false}$.

2. **Diagonal Role-Permutation Action and Role-Orbit Quotient**: Under the action that holds external state $s$ and action $a$ fixed while simultaneously relabeling actor and recipient via $\sigma \cdot (s, a, i, j) := (s, a, \sigma(i), \sigma(j))$, denote the pairwise role transposition exchanging $i$ and $j$ by $\tau_{ij} = \operatorname{swap}(i, j) \in \operatorname{Perm}(I)$, and denote the canonical projection onto the role-orbit quotient under $x \sim_{\mathrm{orb}} y \iff \exists \sigma \in \operatorname{Perm}(I),\; \sigma \cdot x = y$ by $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$.

3. **Equivariant Responsibility Allocation and Cooperative Surplus Allocation**: On an event space $\mathcal{E}$ acted upon by $\operatorname{Perm}(\operatorname{Fin} n)$, a map $w : \mathcal{E} \to \operatorname{Fin} n \to \mathbb{R}$ is a **normalized equivariant responsibility allocation** if $w(e, i) \ge 0$, $\sum_{i=1}^n w(e, i) = 1$, and $w(\sigma \cdot e, \sigma(i)) = w(e, i)$ for all $e \in \mathcal{E}$, $i \in \operatorname{Fin} n$, and $\sigma \in \operatorname{Perm}(\operatorname{Fin} n)$. For two-party total-one allocations $x_1 + x_2 = 1$ with real disagreement baselines $d_1 + d_2 \le 1$, each party's net gain over baseline is $g_k := x_k - d_k$ ($k = 1, 2$).
:::

---

## 6.1.2 Pairwise Role Swaps and Full Permutation Orbit Factorization: How Symmetric-Group Generation Bridges Analogical Reciprocity and Impartial Care

In classical Chinese intellectual history, Confucians and Mohists are often contrasted: Confucius begins from local dyadic role exchange ("drawing analogies from what is near at hand", exchanging self $i$ and counterpart $j$), whereas Mozi (*Mozi*, *Jian'ai*) demands global impartiality across the entire community ("regarding another's state as one's own state, another's family as one's own family, another's person as one's own person").

Over any finite role set $I$, however, **what is the exact mathematical relationship between invariance under pairwise role swaps ($\tau_{ij}$) and invariance under arbitrary full-community permutations ($\sigma \in \operatorname{Perm}(I)$)?**

Theorems `role_swap_full_invariance_orbit_factorization` and `full_role_invariance_iff_orbit_factorization` prove a fundamental equivalence: for any admission predicate $P : X \to \mathrm{Prop}$ on a finite role configuration space where the group action holds state and action fixed and relabels both roles together:

$$
\begin{aligned}
\bigl(\forall i, j \in I,\; P \circ \tau_{ij} = P\bigr) &\iff \bigl(\forall \sigma \in \operatorname{Perm}(I),\; P \circ \sigma = P\bigr) \\
&\iff \bigl(\exists \bar{P} : X / \operatorname{Perm}(I) \to \mathrm{Prop},\; P = \bar{P} \circ \pi_{\mathrm{orb}}\bigr).
\end{aligned}
$$

Because pairwise transpositions $\{\tau_{ij}\}$ generate the entire symmetric group $\operatorname{Perm}(I)$ on a finite role type, enforcing dyadic reciprocity between every pair of roles automatically enforces invariance under all multi-agent permutations, and therefore factors the admission predicate uniquely through the **role-orbit quotient $X / \operatorname{Perm}(I)$**!

::: {.theorem #thm-oph-ch06-s01-universal-core-and-orbit-factorization title="Role-Naturality of the Universal Core, Non-Universality of Named Privilege, and Role-Swap Orbit Quotient Factorization" lean="D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.structural_universal_core_is_role_natural D5/S3/ConceptDynamics/NormativeStructure/UniversalValueRoleInvariance.named_privilege_is_not_universal D5/S3/ConceptDynamics/NormativeOrbits/RoleSwapOrbitFactorization.role_swap_full_invariance_orbit_factorization D5/S3/ConceptDynamics/NormativeOrbits/FullRoleInvarianceOrbitFactorization.full_role_invariance_iff_orbit_factorization"}
In the formal theory of normative role invariance and orbit quotient factorization, the following three theorems hold:

1. **Role-Naturality of the Structural Universal Core** (`structural_universal_core_is_role_natural`): Transporting a normative profile along any equivalence (`Equiv`) of agent types preserves and reflects the conjunction of equal standing, actor-recipient reciprocity, non-harm, and truthful treatment.
2. **Named Privilege Fails Permutation Universality** (`named_privilege_is_not_universal`): The schema `NamedPrivilege false`, which grants one fixed Boolean role unilateral action permission toward every recipient, fails invariance under simultaneous relabeling of both roles (`¬IsUniversalSchema (NamedPrivilege false)`).
3. **Equivalence of Pairwise Role-Swap Invariance, Full Permutation Invariance, and Orbit Quotient Factorization** (`role_swap_full_invariance_orbit_factorization` and `full_role_invariance_iff_orbit_factorization`): For any role type, an admission predicate is invariant under every simultaneous permutation of actor and recipient if and only if it factors through the canonical role-orbit projection $\pi_{\mathrm{orb}}$; on a finite role type, invariance under every pairwise role swap $\tau_{ij}$ is equivalent to invariance under all role permutations $\operatorname{Perm}(I)$, which is equivalent to factorization through the role-orbit quotient.
:::

::: {.proof}
Clause (1) transports each of the four component predicates along an arbitrary bijection `e : A ≃ B` and its inverse `e.symm`: because bijective reindexing commutes with universal quantification and preserves symmetry of dyadic permission ($\operatorname{permitted}(a,b) \leftrightarrow \operatorname{permitted}(b,a)$), the fourfold conjunction is both preserved and reflected.

Clause (2) tests `NamedPrivilege false` against the Boolean transposition `Equiv.Perm.swap false true`: because the schema permits `false` to act toward `true` while forbidding `true` from acting toward `false`, swapping the two role names reverses the truth value of the permission instance, refuting universality.

Clause (3) combines the universal quotient property (`Quotient.lift`) with symmetric-group generation by transpositions: on any role type, invariance under $\operatorname{Perm}(I)$ means constancy on each orbit equivalence class $x \sim_{\mathrm{orb}} y$, which holds if and only if the predicate factors through $\pi_{\mathrm{orb}}$ (`full_role_invariance_iff_orbit_factorization`). When the role type is finite, every permutation $\sigma \in \operatorname{Perm}(I)$ decomposes into a finite product of pairwise swaps $\tau_{ij}$, so pairwise swap invariance implies full permutation invariance by induction along the product (`role_swap_full_invariance_orbit_factorization`). The full proof is checked by the Lean kernel.
:::

A named privilege breaks at a single swap. The figure below shows this on three roles, the same $\operatorname{Fin} 3$ case as item 1 of 6.1.4.

::: {.viz src="role-orbits" preset="privilege" height="500"}
The page labels the roles $0, 1, 2$ of $\operatorname{Fin} 3$ as $1, 2, 3$, so the privilege rule $R(i, j) \iff i = 1$ is `NamedPrivilege 0` and $\tau_{12}$ is $\tau_{01}$. The first swap sends $(1, 2)$ to $(2, 1)$: $R(1, 2) = \mathtt{T}$ while $R(2, 1) = \mathtt{F}$, and together with rows 1 and 2, $6$ cells break, so the rule is not universal.
:::

---

## 6.1.3 Quantitative Symmetry Laws of Mohist Mutual Benefit: Uniform Responsibility, Involutive Complement Averages, and Symmetric Tie Impossibility

Beyond qualitative permission predicates, the Mohist doctrine of "impartial care and mutual benefit" (*jian xiang ai, jiao xiang li*) and modern theories of distributive justice require quantitative symmetry in **responsibility attribution, cooperative surplus division, and collective choice**. Four verified theorems establish the exact quantitative laws governing these operations (while respecting our evidence boundary: a general numerical role-orbit average for an arbitrary $n$-agent Mohist welfare functional remains outside the verified scope, so we state precisely the four certified quantitative results):

1. **Equivariant Responsibility Allocation on a Symmetric Event Is Uniform (`symmetric_responsibility_is_uniform`)**: For any collective event $e \in \mathcal{E}$ fixed by every permutation of $\operatorname{Fin} n$ ($\forall \sigma,\; \sigma \cdot e = e$), any nonnegative, normalized responsibility allocation $w$ that is equivariant in the event and role is permutation-invariant at $e$ and **assigns each role the exact uniform weight $w(e, i) = \frac{1}{n}$**.
2. **Scalar Involution Complement Average Equals One Half (`symmetricAverage_eq_half`)**: Under the complement involution $\theta \mapsto 1 - \theta$ on $\mathbb{R}$, the equal average of any real share $\theta$ and its complement $1 - \theta$ is identically $\frac{\theta + (1 - \theta)}{2} = \frac{1}{2}$.
3. **Unique Equal-Gain Allocation of Cooperative Surplus (`symmetric_gain_allocation`)**: For two cooperating parties with real disagreement baselines $d_1 + d_2 \le 1$, there exists a **unique** total-one allocation $(x_1, x_2)$ ($x_1 + x_2 = 1$) giving both parties equal net gains $x_1 - d_1 = x_2 - d_2$ over their baselines. Each party gains exactly half of the nonnegative cooperative surplus:

   $$
   g_1 = g_2 = \frac{1 - d_1 - d_2}{2} \ge 0, \qquad x_1 = d_1 + \frac{1 - d_1 - d_2}{2} = \frac{1 + d_1 - d_2}{2}, \quad x_2 = d_2 + \frac{1 - d_1 - d_2}{2} = \frac{1 - d_1 + d_2}{2}.
   $$

   When the two baselines coincide ($d_1 = d_2$), this unique allocation reduces directly to the involution average $x_1 = x_2 = \frac{1}{2}$.
4. **Impossibility of Anonymous and Neutral Deterministic Two-Voter Tie-Breaking (`symmetric_tie_impossibility`)**: There is **no** deterministic two-input Boolean aggregation rule $f : \mathrm{Bool} \times \mathrm{Bool} \to \mathrm{Bool}$ that is simultaneously unchanged by swapping the two voters ($f(b_1, b_2) = f(b_2, b_1)$, anonymity) and flips its output whenever both Boolean inputs are negated ($f(\neg b_1, \neg b_2) = \neg f(b_1, b_2)$, issue neutrality). On a split profile $(\mathtt{true}, \mathtt{false})$, swapping the two roles produces the exact same profile as negating both inputs, creating an insoluble Boolean fixed-point contradiction!

::: {.theorem #thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility title="Uniform Symmetric Responsibility Allocation, Involutive Complement Average, Equal Surplus Gain Allocation, and Symmetric Tie Impossibility" lean="D5/S3/ConceptDynamics/Attribution/SymmetricResponsibilityAllocation.symmetric_responsibility_is_uniform D5/S3/ConceptDynamics/PartialIdentification/ComplementSymmetryProjection.symmetricAverage_eq_half D5/S3/ConceptDynamics/Aggregation/SymmetricGainAllocation.symmetric_gain_allocation D5/S3/ConceptDynamics/Aggregation/SymmetricTieImpossibility.symmetric_tie_impossibility"}
In the quantitative models of symmetric responsibility attribution, involutive averaging, cooperative gain allocation, and Boolean aggregation, the following three theorems hold:

1. **Uniform Responsibility Allocation on Symmetric Events** (`symmetric_responsibility_is_uniform`): For an event $e$ fixed by every permutation of $\operatorname{Fin} n$, any nonnegative, normalized responsibility allocation that is equivariant in the event and role is permutation-invariant at $e$ and gives each role weight $\frac{1}{n}$.
2. **Involutive Complement Average and Unique Symmetric Gain Allocation** (`symmetricAverage_eq_half` and `symmetric_gain_allocation`): (i) For every real $\theta \in \mathbb{R}$, the equal average of $\theta$ and its complement $1 - \theta$ is $\frac{1}{2}$; (ii) for real baselines $d_1 + d_2 \le 1$, there is a unique total-one allocation giving both parties equal gains over baseline, where each party gains half the nonnegative surplus $\frac{1 - d_1 - d_2}{2} \ge 0$.
3. **Symmetric Two-Voter Tie Impossibility** (`symmetric_tie_impossibility`): There exists no deterministic two-input Boolean rule $f : \mathrm{Bool} \times \mathrm{Bool} \to \mathrm{Bool}$ that is unchanged by swapping the two voters and flips its output when both Boolean inputs are negated.
:::

::: {.proof}
Clause (1) applies equivariance $w(\sigma \cdot e, \sigma(i)) = w(e, i)$ to the transposition $\sigma = \operatorname{swap}(i, j)$ at a permutation-fixed event $\sigma \cdot e = e$: for any two roles $i, j \in \operatorname{Fin} n$, $w(e, j) = w(\sigma \cdot e, \sigma(i)) = w(e, i)$, so all $n$ weights equal a common constant $c$; substituting into $\sum_{i=1}^n w(e, i) = n \cdot c = 1$ yields $w(e, i) = \frac{1}{n}$.

Clause (2) follows from real linear algebra: $\frac{\theta + (1 - \theta)}{2} = \frac{1}{2}$, and solving the linear system $x_1 + x_2 = 1$ and $x_1 - d_1 = x_2 - d_2$ uniquely yields $x_1 = d_1 + \frac{1 - d_1 - d_2}{2}$ and $x_2 = d_2 + \frac{1 - d_1 - d_2}{2}$, whose common net gain $\frac{1 - d_1 - d_2}{2}$ is nonnegative whenever $d_1 + d_2 \le 1$.

Clause (3) evaluates a putative rule $f$ at the split profile $(\mathtt{true}, \mathtt{false})$: voter-swap symmetry gives $f(\mathtt{true}, \mathtt{false}) = f(\mathtt{false}, \mathtt{true})$, while simultaneous negation neutrality gives $f(\mathtt{false}, \mathtt{true}) = f(\neg\mathtt{true}, \neg\mathtt{false}) = \neg f(\mathtt{true}, \mathtt{false})$, forcing $f(\mathtt{true}, \mathtt{false}) = \neg f(\mathtt{true}, \mathtt{false})$, which is impossible on $\mathrm{Bool}$. The full proof is checked by the Lean kernel.
:::

The equivariance demand of clause (1) can be checked one permutation at a time.

::: {.viz src="role-orbits" preset="uniform" height="500"}
An event $e^*$ in which the three roles take part alike is fixed by every permutation, so equivariance demands $w(e^*, \sigma(i)) = w(e^*, i)$. The filled bars are $w(i)$ and the dashed outlines are the shares after the permutation, $w(\sigma(i))$. The biased allocation $(\tfrac12, \tfrac13, \tfrac16)$ fails for $2$ roles at the first swap, while the uniform $\tfrac13$ survives every permutation of $S_3$. The biased allocation is the page\'s own foil.
:::

---

## 6.1.4 Worked Audit of Three-Agent Responsibility Allocation, Surplus Splitting, and Symmetric Tie-Breaking Impossibility

We now verify every clause of [@thm-oph-ch06-s01-universal-core-and-orbit-factorization] and [@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility] through explicit finite hand calculations.

::: {.example #ex-oph-ch06-s01-three-role-responsibility-and-surplus-audit title="Worked Audit of Three-Role 1/3 Responsibility Allocation, Asymmetric-Baseline Surplus Splitting, and Boolean Tie Impossibility"}
We audit qualitative orbit factorization, quantitative responsibility and surplus allocation, and discrete two-voter aggregation in turn:

1. **Three-Role Orbit Factorization and Named Privilege Rejection on $\operatorname{Fin} 3 = \{0, 1, 2\}$ (Verifying [@thm-oph-ch06-s01-universal-core-and-orbit-factorization], clauses (2)–(3), and [@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility], clause (1))**:

   - On the dyadic interaction space $\operatorname{Fin} 3 \times \operatorname{Fin} 3$ ($9$ ordered pairs $(i, j)$), the privileged schema `NamedPrivilege 0` ($P(i, j) \iff i = 0$) assigns $P(0, 1) = \mathtt{true}$ and $P(1, 0) = \mathtt{false}$, failing the single pairwise role swap $\tau_{01} = \operatorname{swap}(0, 1)$.
   - By contrast, any admission predicate invariant under the two generating pairwise swaps $\tau_{01}$ and $\tau_{12}$ is invariant under all $3! = 6$ permutations of $S_3$ and factors uniquely through the two role orbits $\mathcal{O}_{\mathrm{self}} = \{(0,0),(1,1),(2,2)\}$ and $\mathcal{O}_{\mathrm{other}} = \{(i,j) \mid i \ne j\}$.
   - For a symmetric collective project $e^*$ fixed by all $\sigma \in S_3$, equivariance forces $w(e^*, 0) = w(e^*, 1) = w(e^*, 2)$, and normalization $\sum_{i=0}^2 w(e^*, i) = 1$ uniquely locks in the uniform responsibility share $w(e^*, i) = \frac{1}{3}$.

2. **Mohist Mutual-Benefit (*Jiao Xiang Li*) Cooperative Surplus Split (Verifying [@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility], clause (2))**:

   - Suppose two partners cooperate to produce a total harvest of $1$. Their standalone disagreement baselines are $d_1 = 0.2$ and $d_2 = 0.4$ (satisfying $d_1 + d_2 = 0.6 \le 1$, so cooperation generates a net surplus $S = 1 - 0.6 = 0.4 \ge 0$).
   - By `symmetric_gain_allocation`, the unique total-one allocation giving both partners equal net gains ($g_1 = g_2 = S/2 = 0.2$) is

     $$
     x_1 = d_1 + \frac{1 - d_1 - d_2}{2} = 0.2 + 0.2 = 0.4, \qquad x_2 = d_2 + \frac{1 - d_1 - d_2}{2} = 0.4 + 0.2 = 0.6.
     $$

   - Taking the unweighted involution average of $\theta = 0.4$ and its complement $1 - \theta = 0.6$ yields $\frac{0.4 + 0.6}{2} = \frac{1}{2} = 0.5$ (`symmetricAverage_eq_half`), which coincides with the equal-gain allocation whenever $d_1 = d_2$.

3. **Truth-Table Exhaustion of All $2^4 = 16$ Two-Voter Boolean Rules (Verifying [@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility], clause (3))**:

   - Any deterministic rule $f : \{\mathtt{T}, \mathtt{F}\}^2 \to \{\mathtt{T}, \mathtt{F}\}$ is specified by its values on the four input profiles $(\mathtt{T},\mathtt{T}), (\mathtt{T},\mathtt{F}), (\mathtt{F},\mathtt{T}), (\mathtt{F},\mathtt{F})$:

   | Ballot Profile $(b_1, b_2)$ | Role Swap $\tau_{12}(b_1, b_2) = (b_2, b_1)$ | Dual Negation $\neg(b_1, b_2) = (\neg b_1, \neg b_2)$ | Anonymity (Role-Swap) Constraint | Neutrality (Negation-Flip) Constraint | Joint Compatibility Verdict |
   | :---: | :---: | :---: | :--- | :--- | :--- |
   | $(\mathtt{T}, \mathtt{T})$ (unanimous yes) | $(\mathtt{T}, \mathtt{T})$ | $(\mathtt{F}, \mathtt{F})$ | No cross-profile constraint | $f(\mathtt{F}, \mathtt{F}) = \neg f(\mathtt{T}, \mathtt{T})$ | Compatible ($f(\mathtt{T},\mathtt{T})$ fixes $f(\mathtt{F},\mathtt{F})$) |
   | $(\mathtt{F}, \mathtt{F})$ (unanimous no) | $(\mathtt{F}, \mathtt{F})$ | $(\mathtt{T}, \mathtt{T})$ | No cross-profile constraint | $f(\mathtt{T}, \mathtt{T}) = \neg f(\mathtt{F}, \mathtt{F})$ | Compatible |
   | $(\mathtt{T}, \mathtt{F})$ (split tie 1) | $(\mathtt{F}, \mathtt{T})$ | $(\mathtt{F}, \mathtt{T})$ | $f(\mathtt{T}, \mathtt{F}) = f(\mathtt{F}, \mathtt{T})$ | $f(\mathtt{F}, \mathtt{T}) = \neg f(\mathtt{T}, \mathtt{F})$ | **Contradiction!** $f(\mathtt{T}, \mathtt{F}) = \neg f(\mathtt{T}, \mathtt{F})$ has no Boolean solution |
   | $(\mathtt{F}, \mathtt{T})$ (split tie 2) | $(\mathtt{T}, \mathtt{F})$ | $(\mathtt{T}, \mathtt{F})$ | $f(\mathtt{F}, \mathtt{T}) = f(\mathtt{T}, \mathtt{F})$ | $f(\mathtt{T}, \mathtt{F}) = \neg f(\mathtt{F}, \mathtt{T})$ | **Contradiction!** $0$ of the $16$ Boolean functions survive |
:::

The surplus split of item 2 is drawn to scale below.

::: {.viz src="role-orbits" preset="surplus" height="500"}
Baselines $d_1 = 0.2$ and $d_2 = 0.4$ leave a cooperative surplus of $1 - 0.2 - 0.4 = 0.4$. Split evenly, it gives each side a gain of $0.2$ and $x = (0.4, 0.6)$; the small triangle below marks the average $0.5$ of $x_1$ and $1 - x_1$.
:::

The exhaustive elimination of item 3 can be watched step by step as well: swapping the two votes removes $8$ rules first, and negating both votes removes the other $8$.

::: {.viz src="role-orbits" preset="tie" height="500"}
All $16$ rules for two voters with two options. Step 1 applies the role swap (anonymity) and removes the $8$ rules with $f(\mathtt{T}, \mathtt{F}) \ne f(\mathtt{F}, \mathtt{T})$; step 2 applies the negation of both inputs (neutrality) and removes the remaining $8$. On the left are the outputs of the selected rule on the four profiles: on the split votes $(\mathtt{T}, \mathtt{F})$ and $(\mathtt{F}, \mathtt{T})$ the swap asks for the same value and the negation for opposite values.
:::

::: {.remark #rem-oph-ch06-s01-confucius-mozi-kant-rawls-commentary title="Historical Coordinates and Evidence Boundaries: Confucius, Mozi, Rawls's Veil of Ignorance, and Nash Bargaining"}
The eight theorems of this section unify classical Eastern and Western accounts of moral symmetry while clarifying their exact mathematical boundaries:

1. **Role-Orbit Quotient Factorization as the Shared Core of Confucian *Shu*, Mohist *Jian'ai*, and Rawls's Veil of Ignorance**: In *A Theory of Justice* (1971), John Rawls models impartiality through a "veil of ignorance" that strips away knowledge of which particular role label an agent occupies. In [@thm-oph-ch06-s01-universal-core-and-orbit-factorization], this de-indexicalization is the canonical orbit quotient projection $\pi_{\mathrm{orb}} : X \to X / \operatorname{Perm}(I)$. Crucially, `role_swap_full_invariance_orbit_factorization` shows that one does not need to postulate global permutation invariance from the top down: enforcing Confucius's pairwise role-reversal test (*neng jin qu pi*, $\tau_{ij}$) across dyads automatically generates full $\operatorname{Perm}(I)$ invariance on any finite role carrier.

2. **Mohist Mutual Benefit (*Jiao Xiang Li*), Symmetric Bargaining, and Honest Scope Boundaries**: Quantitatively, `symmetric_responsibility_is_uniform` and `symmetric_gain_allocation` in [@thm-oph-ch06-s01-symmetric-responsibility-gain-and-tie-impossibility] certify the uniform weight $1/n$ for permutation-symmetric events and the unique equal-surplus split $x_k = d_k + (1 - d_1 - d_2)/2$ for two-party cooperative gains (matching the symmetric linear Nash bargaining solution). Respecting our epistemic honesty contract, we note that while orbit factorization of admission predicates, $n$-role symmetric responsibility allocation, and two-party equal gain allocation are fully certified here, a general numerical role-orbit averaging functional for arbitrary $n$-person welfare utilities is not claimed among these frozen theorems. Finally, `symmetric_tie_impossibility` reveals that when two symmetric agents clash head-on in a binary choice, static role symmetry alone cannot break the tie deterministically—motivating the cross-tradition scale reversals and coordination equilibria examined next in [Section 6.2](ch06-s02-cross-tradition-translation-and-meta-philosophical-invariants.md).
:::

Having established the formal equivalence of pairwise role swaps and full orbit factorization together with the quantitative laws of symmetric allocation, we turn in [Section 6.2](ch06-s02-cross-tradition-translation-and-meta-philosophical-invariants.md) to our final metaphilosophical question: when distinct philosophical traditions employ different conceptual languages and evaluative scales, what exact invariants govern cross-tradition translation, normative divergence, and comparative objectivity?
