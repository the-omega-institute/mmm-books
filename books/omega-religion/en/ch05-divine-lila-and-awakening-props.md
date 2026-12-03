# Chapter 5 Covenant, Vows, and Testimonial Faith: Contract Refinement, Future Obligation Incompleteness, and Epistemic Trust Composition

In Chapter 4, we proved that relative to any transcendent target distinction, every static affirmative vocabulary confronts definition escape and blind-kernel limits. Yet religious traditions are never merely static catalogs of metaphysical predicates; they are living architectures of **normative commitment and testimonial transmission** across historical generations. In the Hebrew and Christian traditions, this architecture takes the form of the **covenant (*berīt* / *diathēkē*)** between God and the community, alongside the formal theology of **vows and promises (*votum*)** developed by Thomas Aquinas in the *Summa Theologiae* (II-II, q. 88). In Mahāyāna Buddhism, it takes the form of the Bodhisattva's **vows (*praṇidhāna*)** and monastic precepts; in Vedāntic theology, it converses with the *Brahma Sūtra* (2.1.33) inquiry into non-deficient, spontaneous cosmic order (*līlā*).

Whenever sacred covenants, monastic vows, and canonical scriptures are instantiated in historical institutions, every religious tradition confronts two structural dilemmas:

1. **The Tension Between External Letter and Future Obligations (Letter versus Spirit)**: Why can no externally verifiable ritual interface, literal legal code, or rote lookup copying of past precedents (`tableCopy`) ever exhaust the true ethical and soteriological obligations that emerge in future contexts? This is the central question shared by Jeremiah 31:31-34 ("I will put my law within them, and I will write it on their hearts"), the Pauline contrast between the letter and the spirit, and the Buddhist **Parable of the Raft** in the *Alagaddūpama Sutta* (*Majjhima Nikāya* 22) and the *Diamond Sūtra* (*Vajracchedikā*).
2. **The Transmission of Testimonial Faith and Epistemic Trust**: Along a multi-stage chain from prophetic or awakened realization to scriptural redaction, commentary, and communal reception, under what exact conditions do typed epistemic trust and historical reputation compose without losing the soteriological target?

This chapter brings the formal concept dynamics of **assumption-guarantee contract refinement**, **future obligation incompleteness**, **retrospective lookup non-anticipation failure**, and **typed trust composition and reputation sufficiency** to bear on comparative theology, establishing machine-verified models for covenant, the Parable of the Raft, and testimonial faith.

---

## 5.1 Assumption-Guarantee Contract Refinement and Ritual Verification Interfaces

In Thomas Aquinas's treatise on vows (*Summa Theologiae* II-II, q. 88, a. 1-2) and Mahāyāna accounts of Bodhisattva discipline, a religious vow or covenant is structured as an **assumption-guarantee contract**: given an admissible domain of situational contexts $A \subseteq I$ (the assumptions), an agent's conduct map $\mathrm{implementation} : I \to O$ commits to producing outcomes within a normative target set $G \subseteq O$ (the guarantees). When a deeper covenant or higher vow expands the domain of circumstances under which responsibility holds ($A \subseteq A'$, such as widening moral concern from kin to all sentient beings) while tightening the required standard of conduct ($G' \subseteq G$, such as moving from external non-offense to inner non-harm), the stronger contract refines and fulfills every obligation of the weaker contract.

In communal practice, however, an agent's full internal state $x \in X$ is observed only through an external **ritual or literal verification interface** $q : X \to B$. If two distinct states $x \neq y$ bearing different true obligations ($\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$) collide on the external interface ($q(x) = q(y)$), any institutional contract defined solely over $B$ becomes structurally incomplete. Moreover, when a practitioner treats canonical scripture as a static answer table to be copied verbatim ($\mathrm{tableCopy}$), zero retrospective loss on past records is bought at the price of forfeiting non-anticipation at every query. We formalize these structures below (see [@def-relig-ch05-covenant-interface-and-typed-trust]).

::: {#def-relig-ch05-covenant-interface-and-typed-trust .definition title="Covenantal Assumption-Guarantee Contracts, Verification Collisions, Table-Copy Commitments, and Typed Trust Chains"}
In our formal model (**MODEL**) of covenantal commitments, scriptural adjudication, and testimonial transmission, we define four core structures:

1. **Assumption-Guarantee Contracts and Refinement**: Let $I$ be a type of situational inputs, $O$ a type of action outputs, and $\mathrm{implementation} : I \to O$ a conduct map. A contract $(A, G)$ consists of an assumption set $A \subseteq I$ and a guarantee set $G \subseteq O$, satisfied when $\forall i \in A,\, \mathrm{implementation}(i) \in G$. A contract $(A', G')$ **strongly refines** $(A, G)$ if $A \subseteq A'$ (broader assumptions) and $G' \subseteq G$ (stricter guarantees).
2. **External Verification Interfaces and Collision Obligations**: Let $X$ be a state space of inner dispositions and contexts, and let $\mathrm{interface} : \mathrm{Concept}(X, B)$ be an external ritual or verification readout. For any distinguished state $x \in X$, the Boolean **collision-separating obligation** $\mathrm{collisionObligation}(x) : X \to \mathrm{Bool}$ evaluates to $\mathrm{true}$ at $x$ and $\mathrm{false}$ elsewhere.
3. **Retrospective Table-Copy and Non-Anticipating Commitments**: Over a finite query domain $Z$ and answer space $\mathrm{Answer}$, let $\mathrm{comparison} : \mathrm{CopyComparison}(Z, \mathrm{Answer})$ specify an observed answer map $\mathrm{observedAnswer} : Z \to \mathrm{Answer}$ and a pointwise loss with $\mathrm{selfLoss}(a) = 0$. The literal lookup copier is $\mathrm{tableCopy}(\mathrm{comparison}) = \mathrm{observedAnswer}$, with total retrospective loss $\mathrm{retrospectiveLoss} = \sum_{z \in Z} \mathrm{pointwiseLoss}(\mathrm{candidate}(z), \mathrm{observedAnswer}(z))$. A commitment record $\mathrm{commitment} : \mathrm{CopyCommitment}(Z)$ **incorporates table copying** ($\mathrm{IncorporatesTableCopy}$) if $\mathrm{Set.univ} \subseteq \mathrm{evidenceDependencies}$, and is **non-anticipating at $z$** ($\mathrm{NonAnticipating}(\mathrm{commitment}, z)$) if $z$ was frozen beforehand and $z \notin \mathrm{evidenceDependencies}$.
4. **Typed Report Alignment and Historical Reputation**: For a report readout $\mathrm{report} : \mathrm{Concept}(\mathrm{State}, \mathrm{Report})$ and a soteriological or doctrinal target $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$, **interfaces align** ($\mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target})$) if $\mathrm{target}$ is constant on every fiber of $\mathrm{report}$ ($\forall x, y,\, \mathrm{report}(x) = \mathrm{report}(y) \implies \mathrm{target}(x) = \mathrm{target}(y)$). Given a history map $\mathrm{history} : X \to \mathrm{History}$ and scoring rule $\mathrm{score} : \mathrm{History} \to \mathrm{Score}$, the composite $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$ is the **historical reputation readout**.
:::

---

## 5.2 Contract Refinement, Letter Incompleteness, and the Non-Anticipation Theorem of the Raft

[@def-relig-ch05-covenant-interface-and-typed-trust] allows us to unify three foundational doctrines of comparative religious ethics under a single machine-verified theorem package:

First, why does an internalized covenant or Bodhisattva vow fulfill rather than abolish earlier particular precepts? Because when the assumption domain expands ($A \subseteq A'$) and the guarantee target tightens ($G' \subseteq G$), `strong_contract_refines_weak` ensures that any implementation satisfying $(A', G')$ automatically satisfies $(A, G)$.

Second, why do Jeremiah 31:31-34 and scholastic covenant theology insist that external ritual conformity (the "letter") is structurally incomplete for future obligations? By `nonfaithful_interface_future_incomplete` and `verification_collision_contract_incomplete`, whenever an external ritual or legal interface $\mathrm{interface} : X \to B$ is non-injective (non-faithful), there exist distinct states $x \neq y$ that produce identical external verifications ($\mathrm{interface}(x) = \mathrm{interface}(y)$) while carrying opposite obligations under $\mathrm{collisionObligation}(x)$; no contract $\mathrm{contract} : B \to \mathrm{Obligation}$ factoring solely through the external interface can implement the true obligation map. Conversely, completeness for every Boolean obligation forces the interface to be **injective**—that is, written directly upon the full internal state.

The boundary can be checked state by state on the four states $x = (a, b)$, where $a$ is outward conformity to the rite, $b$ is inner sincerity, and the ritual interface reads only $a$.

::: {.viz src="covenant-testimony" preset="letter" height="500"}
**The letter carries four obligations.** There are $16$ Boolean obligations on $X = \mathrm{Bool} \times \mathrm{Bool}$. The rail checks one by one whether each can be written $c \circ q$ with $q(a, b) = a$: only the $4$ that are constant on both fibers $\{(0,0), (0,1)\}$ and $\{(1,0), (1,1)\}$ can. Because $(1,0)$ and $(1,1)$ read alike, no contract realizes the collision obligation $\mathrm{collisionObligation}(1,1)$ (written $\delta_{11}$ on the page), which is true only at $(1,1)$. In the full lab, switch the interface to $(a, b)$ and all $16$ factor.
:::

Third, why does the Buddha warn in the *Alagaddūpama Sutta* and the *Diamond Sūtra* that the teaching is a raft for crossing over, not a load to be carried on one's back after reaching the shore? Theorem `lookup_copy_zero_loss_and_nonanticipating_failure` proves that while literal table copying ($\mathrm{tableCopy}$) achieves zero retrospective loss on frozen historical records ($\mathrm{retrospectiveLoss} = 0$), incorporating the answer table contaminates the dependency closure so that **every** state $z \in Z$ fails non-anticipation ($\neg\mathrm{NonAnticipating}$), and zero retrospective loss does not imply positive prospective gain across all future evaluation functionals.

We may summarize the structural interplay among contract refinement, verification-collision incompleteness, and table-copy non-anticipation failure as follows:
$$
\begin{aligned}
\text{Contract Refinement:} &\quad (A \subseteq A') \;\land\; (G' \subseteq G) \;\land\; (\forall i \in A',\, f(i) \in G') \implies \forall i \in A,\, f(i) \in G, \\
\text{Letter Incompleteness:} &\quad q(x) = q(y) \;\land\; \mathrm{obligation}(x) \neq \mathrm{obligation}(y) \implies \neg\exists c,\; \mathrm{obligation} = c \circ q, \\
\text{Parable of the Raft:} &\quad \mathrm{IncorporatesTableCopy}(C) \implies \mathrm{retrospectiveLoss}(\mathrm{tableCopy}) = 0 \;\land\; \forall z,\, \neg\mathrm{NonAnticipating}(C, z).
\end{aligned}
$$
We now state the four-part machine-verified theorem uniting these results (see [@thm-relig-ch05-contract-refinement-and-letter-incompleteness]).

::: {#thm-relig-ch05-contract-refinement-and-letter-incompleteness .theorem lean="D5/S3/ConceptDynamics/Contracts/ContractRefinement.strong_contract_refines_weak D5/S3/ConceptDynamics/Contracts/FutureObligationIncompleteness.nonfaithful_interface_future_incomplete D5/S3/ConceptDynamics/Contracts/VerificationCollisionContractIncompleteness.verification_collision_contract_incomplete D5/S3/ConceptDynamics/DefinitionEscapeAdjudication/RetrospectiveLookupFailure.lookup_copy_zero_loss_and_nonanticipating_failure" title="Contract Refinement, Non-Faithful Interface Future Incompleteness, Verification-Collision Obstruction, and Table-Copy Non-Anticipation Failure"}
Within the contract and adjudication framework of [@def-relig-ch05-covenant-interface-and-typed-trust], the following four theorems hold:

1. **Refinement of Weak Contracts by Strong Contracts** (`strong_contract_refines_weak`): Let $A \subseteq A' \subseteq I$ and $G' \subseteq G \subseteq O$. If $\mathrm{implementation} : I \to O$ satisfies the strong contract ($\forall i \in A',\, \mathrm{implementation}(i) \in G'$), then it satisfies the weak contract:
   $$
   \forall i \in A,\quad \mathrm{implementation}(i) \in G.
   $$
2. **Future Obligation Incompleteness of Non-Faithful Interfaces and Injectivity Equivalence** (`nonfaithful_interface_future_incomplete`): For any concept interface $\mathrm{interface} : \mathrm{Concept}(X, B)$:
   - If $\mathrm{interface}$ is not injective ($\neg\mathrm{Function.Injective}(\mathrm{interface})$), there exist $x \neq y \in X$ such that $\mathrm{interface}(x) = \mathrm{interface}(y)$, $\mathrm{collisionObligation}(x)(x) \neq \mathrm{collisionObligation}(x)(y)$, and no factor map $\mathrm{factor} : B \to \mathrm{Bool}$ satisfies $\mathrm{collisionObligation}(x) = \mathrm{factor} \circ \mathrm{interface}$;
   - Conversely, if every Boolean obligation $\mathrm{obligation} : \mathrm{Concept}(X, \mathrm{Bool})$ factors through $\mathrm{interface}$, then $\mathrm{interface}$ is injective ($\mathrm{Function.Injective}(\mathrm{interface})$).
3. **Contract Incompleteness under Verification Collisions** (`verification_collision_contract_incomplete`): For any verification map $\mathrm{verification} : \mathrm{State} \to \mathrm{Verification}$ and obligation map $\mathrm{obligation} : \mathrm{State} \to \mathrm{Obligation}$, if there exist states $x, y \in \mathrm{State}$ with $\mathrm{verification}(x) = \mathrm{verification}(y)$ and $\mathrm{obligation}(x) \neq \mathrm{obligation}(y)$, then no contract depending only on verification can implement the obligation:
   $$
   \neg\exists \mathrm{contract} : \mathrm{Verification} \to \mathrm{Obligation},\quad \mathrm{obligation} = \mathrm{contract} \circ \mathrm{verification}.
   $$
4. **Zero Retrospective Loss and Universal Non-Anticipation Failure of Literal Table Copying** (`lookup_copy_zero_loss_and_nonanticipating_failure`): Over a finite decidable domain $Z$, for any comparator $\mathrm{comparison} : \mathrm{CopyComparison}(Z, \mathrm{Answer})$ and any commitment satisfying $\mathrm{IncorporatesTableCopy}(\mathrm{commitment})$, all three statements hold:
   $$
   \begin{aligned}
   &\mathrm{retrospectiveLoss}\bigl(\mathrm{comparison},\, \mathrm{tableCopy}(\mathrm{comparison})\bigr) = 0, \\
   &\forall z \in Z,\quad \neg\mathrm{NonAnticipating}(\mathrm{commitment}, z), \\
   &\neg\Bigl(\mathrm{retrospectiveLoss}(\mathrm{comparison}, \mathrm{tableCopy}(\mathrm{comparison})) = 0 \implies \forall G,\; \mathrm{PositiveProspectiveGain}(G, \mathrm{tableCopy}(\mathrm{comparison}))\Bigr).
   \end{aligned}
   $$
:::

::: proof
In Part 1, for any $i \in A$, the inclusion $A \subseteq A'$ gives $i \in A'$, the strong contract hypothesis yields $\mathrm{implementation}(i) \in G'$, and $G' \subseteq G$ concludes $\mathrm{implementation}(i) \in G$. In Part 2, when $\mathrm{interface}$ is non-injective, `Function.not_injective_iff` produces a pair $x \neq y$ with $\mathrm{interface}(x) = \mathrm{interface}(y)$; because $\mathrm{collisionObligation}(x)$ evaluates to $\mathrm{true}$ on $x$ and $\mathrm{false}$ on $y$, `informed_disclosure_defect` rules out any factorization through $\mathrm{interface}$; conversely, if every Boolean obligation factors through $\mathrm{interface}$, any putative collision $x \neq y$ is refuted by factoring $\mathrm{collisionObligation}(x)$. Part 3 applies the general-codomain obstruction of `informed_disclosure_defect` directly to the colliding pair $(x,y)$. In Part 4, summing `comparison.selfLoss` over $z \in Z$ yields $\mathrm{retrospectiveLoss} = 0$; membership $z \in \mathrm{Set.univ} \subseteq \mathrm{evidenceDependencies}$ refutes `NonAnticipating` at every $z \in Z$; and instantiating the universal quantifier with the constant zero functional $G \equiv 0$ refutes the implication to `PositiveProspectiveGain`. The full proof is checked by the Lean kernel.
:::

---

## 5.3 Typed Testimonial Trust Composition and Historical Reputation Sufficiency

In the transmission of religious testimony—whether apostolic witness, canonical scriptural redaction, or contemplative lineage transmission—a community accesses an underlying state $\mathrm{State}$ through a chain of intermediate reports $\mathrm{State} \xrightarrow{\mathrm{reportB}} B\text{-}\mathrm{Report} \xrightarrow{\dots} C\text{-}\mathrm{Report}$ in order to recover a doctrinal or soteriological target $\mathrm{target} : \mathrm{State} \to \mathrm{Target}$.

Under what conditions does testimonial trust compose reliably along such a chain, and when does a coarsened institutional report preserve general denominational scope while losing the specific soteriological target? Theorem `typed_trust_composes_iff_interfaces_align` establishes that refinement composes transitively along aligned interfaces, that target recovery is equivalent to fiber constancy ($\mathrm{InterfacesAlign}$), and that on $\mathrm{Bool} \times \mathrm{Bool}$ an intermediate projection can preserve general scope while losing the target coordinate. Complementarily, `reputation_sufficiency_criterion` proves that a historical reputation score $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$ determines future trustworthiness if and only if the canonical target readout refines reputation, whereas any score collision between states of unequal trustworthiness breaks kernel equality (see [@thm-relig-ch05-testimonial-trust-composition-and-sufficiency]).

::: {#thm-relig-ch05-testimonial-trust-composition-and-sufficiency .theorem lean="D5/S3/ConceptDynamics/Trust/TypedTrustComposition.typed_trust_composes_iff_interfaces_align D5/S3/ConceptDynamics/Trust/ReputationSufficiencyCriterion.reputation_sufficiency_criterion" title="Typed Testimonial Trust Composition, Interface Alignment Equivalence, and Reputation Sufficiency Criterion"}
Within the epistemic trust framework of [@def-relig-ch05-covenant-interface-and-typed-trust], the following two theorems hold:

1. **Transitive Trust Composition, Interface Alignment Equivalence, and Scope-Target Mismatch Witness** (`typed_trust_composes_iff_interfaces_align`):
   - **Composition along aligned chains**: For any $\mathrm{reportC} : \mathrm{Concept}(\mathrm{State}, C\text{-}\mathrm{Report})$, $\mathrm{reportB} : \mathrm{Concept}(\mathrm{State}, B\text{-}\mathrm{Report})$, and $\mathrm{target} : \mathrm{Concept}(\mathrm{State}, \mathrm{Target})$,
     $$
     \mathrm{Refines}(\mathrm{reportB}, \mathrm{reportC}) \;\land\; \mathrm{Refines}(\mathrm{target}, \mathrm{reportB}) \implies \mathrm{Refines}(\mathrm{target}, \mathrm{reportC});
     $$
   - **Equivalence with fiber alignment**: Whenever $\mathrm{Target}$ is non-empty,
     $$
     \mathrm{Refines}(\mathrm{target}, \mathrm{report}) \iff \mathrm{InterfacesAlign}(\mathrm{report}, \mathrm{target});
     $$
   - **Scope-preserving yet target-losing witness**: On $\mathrm{Bool} \times \mathrm{Bool}$, taking $\mathrm{reportB} = \mathrm{id}$, $\mathrm{reportC} = \mathrm{Prod.fst}$, $\mathrm{scope} = \mathrm{Prod.fst}$, and $\mathrm{target} = \mathrm{Prod.snd}$ satisfies $\mathrm{Refines}(\mathrm{target}, \mathrm{reportB})$ and $\mathrm{Refines}(\mathrm{scope}, \mathrm{reportC})$, yet $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$.
2. **Historical Reputation Sufficiency and Score-Collision Obstruction** (`reputation_sufficiency_criterion`): For $\mathrm{history} : \mathrm{Concept}(X, \mathrm{History})$, $\mathrm{score} : \mathrm{History} \to \mathrm{Score}$, and $\mathrm{trustworthiness} : X \to \mathrm{Trustworthiness}$ with $\mathrm{reputation} = \mathrm{score} \circ \mathrm{history}$:
   - Exact predictability into the realized target image $\mathrm{TargetImage}(\mathrm{trustworthiness})$ is equivalent to canonical target refinement:
     $$
     \Bigl(\exists \mathrm{predictor},\; \forall x \in X,\; \bigl(\mathrm{predictor}(\mathrm{reputation}(x))\bigr).1 = \mathrm{trustworthiness}(x)\Bigr) \iff \mathrm{Refines}\bigl(\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}),\, \mathrm{reputation}\bigr);
     $$
   - If there exist $x, y \in X$ such that $\mathrm{reputation}(x) = \mathrm{reputation}(y)$ and $\mathrm{trustworthiness}(x) \neq \mathrm{trustworthiness}(y)$, then $\neg\mathrm{Refines}(\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}), \mathrm{reputation})$ and $\mathrm{Setoid.ker}(\mathrm{reputation}) \neq \mathrm{Setoid.ker}(\mathrm{trustworthiness})$.
:::

::: proof
In Part 1, the first clause invokes `refinement_transitive` directly; the second clause applies `Function.factorsThrough_iff` on a non-empty target type to identify factorization $\mathrm{target} = f \circ \mathrm{report}$ with fiber constancy $\mathrm{InterfacesAlign}$; the third clause exhibits the pair $(\mathrm{false}, \mathrm{false})$ and $(\mathrm{false}, \mathrm{true})$ in $\mathrm{Bool} \times \mathrm{Bool}$, on which $\mathrm{Prod.fst}$ agrees ($\mathrm{false} = \mathrm{false}$) while $\mathrm{Prod.snd}$ differs ($\mathrm{false} \neq \mathrm{true}$), blocking factorization of $\mathrm{target}$ through $\mathrm{reportC}$. In Part 2, subtype extensionality `Subtype.ext` on $\mathrm{TargetImage}(\mathrm{trustworthiness})$ establishes the equivalence between pointwise recovery and the factorization $\mathrm{canonicalTargetReadout}(\mathrm{trustworthiness}) = \mathrm{predictor} \circ \mathrm{reputation}$; when a colliding pair $(x,y)$ exists, `judgment_relative_analogy_criterion` refutes refinement, and $(x,y) \in \mathrm{Setoid.ker}(\mathrm{reputation}) \setminus \mathrm{Setoid.ker}(\mathrm{trustworthiness})$ proves that the two kernels are unequal. The full proof is checked by the Lean kernel.
:::

---

## 5.4 Worked Calculation on Bool × Bool and Theological Literature

We now trace a concrete hand calculation on $\mathrm{Bool} \times \mathrm{Bool}$ that simultaneously illustrates external ritual collision in covenantal ethics and target loss along a three-stage testimonial transmission chain (see [@ex-relig-ch05-letter-vs-spirit-and-testimony-chain]).

::: {#ex-relig-ch05-letter-vs-spirit-and-testimony-chain .example title="Worked Calculation of Ritual Letter Collision and a Three-Stage Testimony Chain on Bool × Bool"}
Let the state space of covenantal agents be $X = \mathrm{Bool} \times \mathrm{Bool} = \{(0,0), (0,1), (1,0), (1,1)\}$, where each state is written $x = (a, b)$: the first coordinate $a \in \{0, 1\}$ records **external ritual compliance and denominational scope** ($\mathrm{scope}(a,b) = a$), while the second coordinate $b \in \{0, 1\}$ records **inner covenantal fidelity and soteriological realization** ($\mathrm{target}(a,b) = b$).

Consider a three-stage transmission chain $A \to B \to C$: the primary witness $A$ inhabits the full state $(a,b)$; the complete canonical record $B$ retains both coordinates via $\mathrm{reportB}(a,b) = (a,b)$; and the external summary or ritual reputation interface $C$ records only external compliance via $\mathrm{reportC}(a,b) = q(a,b) = a$. The table below audits all four states across these readouts:

| State $x = (a, b)$ | Full Witness $\mathrm{reportB}(x)$ | Ritual / Reputation Interface $q(x) = \mathrm{reportC}(x)$ | General Scope $\mathrm{scope}(x) = a$ | Inner Obligation / Target $\mathrm{target}(x) = b$ | Collision Obligation $\mathrm{collisionObligation}(1,1)(x)$ | Covenantal and Testimonial Diagnosis (MODEL) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| $(0, 0)$ | $(0, 0)$ | $0$ | $0$ | $0$ | $0$ ($\mathrm{false}$) | Neither external ritual nor inner fidelity |
| $(0, 1)$ | $(0, 1)$ | $0$ | $0$ | $1$ | $0$ ($\mathrm{false}$) | Unconventional form with inner fidelity (collides with $(0,0)$) |
| $(1, 0)$ | $(1, 0)$ | **$1$** | $1$ | **$0$** | **$0$ ($\mathrm{false}$)** | **Formalist hypocrisy: ritual $a=1$ without inner fidelity $b=0$** |
| $(1, 1)$ | $(1, 1)$ | **$1$** | $1$ | **$1$** | **$1$ ($\mathrm{true}$)** | **Integrated covenantal fulfillment: ritual $a=1$ and fidelity $b=1$** |

We verify the two formal conclusions directly from the table:

1. **Incompleteness of the External Ritual Interface**: Compare $x_1 = (1, 1)$ and $x_2 = (1, 0)$. Both states produce the exact same external ritual and reputation score: $q(1,1) = 1 = q(1,0)$. Yet their inner obligations differ: $\mathrm{target}(1,1) = 1 \neq 0 = \mathrm{target}(1,0)$, and $\mathrm{collisionObligation}(1,1)(1,1) = 1 \neq 0 = \mathrm{collisionObligation}(1,1)(1,0)$. By `verification_collision_contract_incomplete` and `reputation_sufficiency_criterion`, because any external rule $\mathrm{contract} : \mathrm{Bool} \to \mathrm{Bool}$ can assign only a single value $\mathrm{contract}(1)$ to input $1$, no contract over $q$ can separate $(1,1)$ from $(1,0)$, and the reputation kernel $\mathrm{ker}(q) = \{((a,b),(a',b')) \mid a=a'\}$ diverges strictly from the trustworthiness kernel $\mathrm{ker}(\mathrm{target}) = \{((a,b),(a',b')) \mid b=b'\}$.
2. **Scope Retention versus Soteriological Target Loss**: Along the transmission chain $X \xrightarrow{\mathrm{reportB}} \mathrm{Bool}\times\mathrm{Bool} \xrightarrow{\mathrm{Prod.fst}} \mathrm{Bool}$, general scope $\mathrm{scope}(a,b) = a$ factors exactly through $\mathrm{reportC}$ ($\mathrm{scope} = \mathrm{id} \circ \mathrm{reportC}$), preserving external institutional identity. However, the soteriological target $\mathrm{target}(a,b) = b$ is non-constant on the fiber $q^{-1}(1) = \{(1,0), (1,1)\}$, violating `InterfacesAlign` and yielding $\neg\mathrm{Refines}(\mathrm{target}, \mathrm{reportC})$. Copying the external table (`tableCopy`) preserves institutional form with zero retrospective error on $a$ while losing the living realization $b$.
:::

The witness chain of item 2 can be laid on the same four states.

::: {.viz src="covenant-testimony" preset="relay" height="500"}
**The chain keeps the scope and loses the target.** $\mathrm{reportB}(a, b) = (a, b)$ records everything, while $\mathrm{reportC}(a, b) = a$ records only outward conformity. The scope $\mathrm{scope} = a$ factors through $\mathrm{reportC}$; the target $\mathrm{target} = b$ factors through $\mathrm{reportB}$ but is not constant on the fiber $\{(1,0), (1,1)\}$, so it does not factor through $\mathrm{reportC}$. The witness-chain line in the side panel gives all three verdicts.
:::

::: {#rem-relig-ch05-aquinas-covenant-and-raft-parable .remark title="Textual Provenance and Model Boundaries: Biblical Covenant, Thomistic Vows, and the Parable of the Raft"}
Our formalization of covenant, vows, scriptural lookup, and testimonial trust maintains a clear boundary between primary religious texts and concept-dynamics theorems:

1. **Biblical Covenant and Thomistic Vow Theology**: In the Hebrew Bible, covenant (*berīt*) culminates in the prophetic promise of Jeremiah 31:31-34 that the law will be inscribed directly on the heart rather than confined to external stone tablets. Thomas Aquinas in *Summa Theologiae* II-II, q. 88, a. 1-12 defines a vow (*votum*) as a binding promise made to God concerning a better good (*de meliori bono*), analyzing how general vows relate to specific situational obligations.
2. **Bodhisattva Vows and the Buddhist Parable of the Raft**: Mahāyāna Bodhisattva vows (*praṇidhāna*, as in the *Bhadracarī-praṇidhāna* and Śāntideva's *Bodhicaryāvatāra*) exemplify contract refinement through the universal expansion of the assumption domain $A'$. Meanwhile, the *Alagaddūpama Sutta* (*Majjhima Nikāya* 22) and the *Diamond Sūtra* (*Vajracchedikā*: "even the Dharma must be relinquished, how much more non-Dharma") warn against turning canonical teaching into a static table copy (`tableCopy`) that forfeits non-anticipating responsiveness.
3. **Formal Kernel Scope versus Model Interpretation**: Within the Lean 4 kernel, `strong_contract_refines_weak`, `nonfaithful_interface_future_incomplete`, `verification_collision_contract_incomplete`, `lookup_copy_zero_loss_and_nonanticipating_failure`, `typed_trust_composes_iff_interfaces_align`, and `reputation_sufficiency_criterion` are universal mathematical theorems concerning set inclusions, injective factorizations, finite-sum dependency closures, and quotient kernels. Their application to covenantal refinement, ritual letter incompleteness, the Parable of the Raft, and testimonial lineages constitutes an explicit comparative-theological model (**MODEL**).
:::

The four finite examples of this chapter and its two subchapters share one lab, so they can be compared side by side.

::: {.viz src="covenant-testimony" height="500"}
**The covenant and testimony lab.** Its four scenes are four finite examples: Vows and Endpoint are the three-stage vow ledger and the two histories with one endpoint of Subchapter 5.1, Interface is the ritual interface and the witness chain on $\mathrm{Bool} \times \mathrm{Bool}$ of Section 5.4, and Sources is the three-witness graph and the admission of a forged copy of Subchapter 5.2. Each card sets the lab to the step the text discusses. The page computes every number in the side panel over the finite models; the green boxes list only Lean theorems cited in this chapter, and the theological readings are marked as models.
:::

In the two sections that follow, we develop this chapter's architecture into two specialized investigations: in [5.1 The Biblical Covenantal Tradition, Thomistic Vow Theology, and Monotone Contract Refinement](ch05-s01-biblical-covenant-refinement-and-vow-binding.md), we engage biblical covenant (*berīt*), Thomas Aquinas's treatise on vows (*Summa Theologiae* II-II, q. 88, *votum*), and Mahāyāna Bodhisattva vows (*praṇidhāna*) to prove monotone vow-ledger self-constraint and safe rights invariance ([@thm-rel-ch05-s01-monotone-refinement-and-vow-ledger]), the universal property of the commitment normative state join and outcome-irreducibility of history-sensitive evaluation ([@thm-rel-ch05-s01-normative-join-and-history-irreducibility]), and the future obligation incompleteness of non-faithful ritual interfaces alongside the limits of historical consent logs ([@thm-rel-ch05-s01-interface-incompleteness-and-consent-limit]); in [5.2 Apostolic Testimony Chains, Bounded Epistemic Risk of Faith (Fides), and Multi-Source Trust Composition](ch05-s02-apostolic-testimony-chains-and-fiduciary-trust.md), we engage Augustine's *De utilitate credendi*, John Henry Newman's *Grammar of Assent*, and the scriptural transmission disciplines of Christian *paradosis*, Islamic *isnād*, and Buddhist *saṃgīti* to prove the provenance-gated admission countermodel and append-only log monotonicity ([@thm-rel-ch05-s02-typed-trust-and-provenance-admission]), acyclic source formula correctness, cutset-hitting resilience duality, and threshold collapse under common provenance ([@thm-rel-ch05-s02-acyclic-provenance-and-threshold-collapse]), as well as reputation sufficiency and audit-log enforceability of fiduciary duty violations ([@thm-rel-ch05-s02-reputation-and-audit-enforceability]).

Because covenants and vows bind communities across historical time, they inevitably confront the reality of innocent suffering, broken trust, and historical loss. When a religious tradition promises redemption or eschatological renewal, what is the exact formal distinction between substituting an equivalent utility score (**functional compensation**) and recovering the singular lost person or relationship itself (**identity restoration**)? This question brings us to our sixth and final chapter: Theodicy, Compensation, and Eschatological Restoration.
