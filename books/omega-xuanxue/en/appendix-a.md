# Appendix A Index of Core Formalized Metaphysical and Yijing-Algebraic Declarations

This appendix compiles all formalized Lean 4 frozen declarations (GIDs) cited across the six main chapters of *True Taiji and Sixty-Four Hexagram Spinor Algebra*, together with their module hierarchy, axiom-dependency stratification, and compile-time verification statistics, enabling line-by-line inspection by readers and formal auditing tools.

## A.1 Monograph Verification Statistics and Chapter-Level Evidence Distribution

This monograph enforces a strict three-way boundary among **zero-custom-axiom (`axioms = []`) constructive rational kernel theorems in `OmegaInit` / `OmegaMath`**, **standard Lean 4 mathematical library (`Mathlib`) frozen theorems**, and **structural interpretive models (MODEL) bridging classical *Yijing* and *Xuanxue* texts to formal algebraic operators**. The summary table below is generated automatically at build time from the pinned frozen declaration lock:

::: {.stats src="summary"}
:::

Across the progression of the book, Chapters 1 through 3 establish the three-dimensional true *Taiji* manifold $S^3$, homogeneous projective *Yin-Yang* closure, origin-free Heap dynamics, ternion three-sphere parameterization, and the bilateral Hurwitz rational spinors of the Fuxi eight trigrams and *Zhouyi* sixty-four hexagrams. Chapters 4 through 6 then advance into the six-prime primorial calendar ($M_6 = 30{,}030$) and four-gate chiral $\Omega$-FRACTRAN hexagram gates, norm-5 Hurwitz prime rotors and Five-Phase/*Luoshu* three-valued deficit arithmetic, and the twelve-station Bargmann-Berry geometric phase inscription of Zhuangzi's butterfly dream and *Dream of the Red Chamber*. The chapter-by-chapter distribution of formalized environments and Lean declarations is tabulated below:

::: {.stats src="chapters"}
:::

## A.2 Chapter-Classified Index of Core Formalized Declarations (GIDs) and Zero-Axiom Stratification

The tables below classify the core frozen declaration GIDs bound to the theorem environments of Chapters 1 through 6, summarizing their mathematical content and axiom-closure stratification (entries marked **`strict_omega` Zero-Axiom** carry `axioms = []` in their frozen state record, depending neither on classical choice nor on propositional extensionality):

### Chapters 1 to 3: The True Taiji Manifold, Dao Generates One-Two-Three, and Bilateral Hexagram Spinors

| Chapter and Topic | Formalized Declaration GID | Core Algebraic and Geometric Conclusion | Axiom Stratification |
| :--- | :--- | :--- | :--- |
| **Chapter 1**: True *Taiji* $S^3$ and Hopf fibration | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.q_det_one` | The $2\times 2$ matrix representation of a unit quaternion has determinant identically $1$ ($S^3 \cong \mathrm{SU}(2)$) | **`strict_omega` Zero-Axiom** |
| **Chapter 1**: Fidelity and deficit conservation | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.kappa_add_delta` | Longitudinal fidelity $\kappa$ and transverse deficit $\Delta$ satisfy exact rational conservation $\kappa + \Delta = 1$ | **`strict_omega` Zero-Axiom** |
| **Chapter 1**: Hopf map squared norm | `D5/S3/Quantum/AURICOmega/OmegaSl2AndHopf.hopf_norm_sq` | The quaternion Hopf map $\pi_H : \mathbb{H} \to \mathbb{R}^3$ satisfies $\|\pi_H(q)\|^2 = N(q)^2$ | **`strict_omega` Zero-Axiom** |
| **Chapter 1**: Stereographic inverse bijection | `D5/S3/Geometry/Stereographic/RationalSphereParam.stereoForward_stereoInverse` | Forward and inverse rational stereographic projections are exact two-sided inverses away from the north pole ($\pi$-free parameterization) | Standard Kernel Theorem |
| **Chapter 2**: Projective involution and *Yin-Yang* reciprocity | `D5/S3/Quantum/AURICOmega/OmegaProjectiveAndHeap.involution_involutive` | The *Yin-Yang* reciprocal involution $(u:v) \mapsto (v:u)$ on $\mathbb{Q}\mathbf{P}^1$ is strictly involutive and free of division-by-zero singularities | **`strict_omega` Zero-Axiom** |
| **Chapter 2**: Origin-free ternary Heap laws | `D5/S3/Quantum/AURICOmega/OmegaProjectiveAndHeap.heap_para_assoc` | The origin-free ternary flow operator $[x,y,z] = x - y + z$ satisfies para-associativity and idempotence without a fixed origin | **`strict_omega` Zero-Axiom** |
| **Chapter 2**: Ternion three-sphere rational cover | `D5/S3/Quantum/AURICOmega/OmegaTernionAndOctant.ternion_sphere_norm` | Three-parameter rational coordinates $(u,v,w)$ induce exact norm conservation on the ternion three-sphere $S^3$ | **`strict_omega` Zero-Axiom** |
| **Chapter 3**: Fuxi eight-trigram Hurwitz core | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit` | Every body-diagonal doubled Hurwitz integer quaternion $u_{\boldsymbol{\alpha}} \in \{\,1\pm\mathbf{i}\pm\mathbf{j}\pm\mathbf{k}\,\}$ has squared norm $N(u_{\boldsymbol{\alpha}}) = 4$ | **`strict_omega` Zero-Axiom** |
| **Chapter 3**: 64-hexagram bilateral Haar mean | `D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.octant_haar_mean_zero` | The discrete Haar mean across the eight octant spinors and sixty-four bilateral rational rotations cancels directional anisotropy to zero | **`strict_omega` Zero-Axiom** |

### Chapter 4: The Six-Prime Primorial Calendar (M₆ = 30,030) and Four-Gate Chiral Ω-FRACTRAN

| Theorem Environment ID | Formalized Declaration GID | Core Algebraic and Computational Conclusion | Axiom Stratification |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_step_iff` | Single-step FRACTRAN evaluator output `.some m` is strictly equivalent to the first-enabled relation `Step prog n m` | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_deterministic` | Single-step FRACTRAN transitions are uniquely determined for every program and input state ($m_1 = m_2$) | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.fractran_stable` | Once a trajectory reaches a halting state, every further iteration count $k + \mathrm{extra}$ remains locked at that halting state | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch04-fractran-zero-axiom-determinism` | `D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.p_omega_halts_at_22` | The benchmark program `pOmega` starting from $2^{17}=131{,}072$ halts in exactly 15 steps at $22 = 2 \times 11$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Factorization/PositiveRationalGroup.signed_prime_ledger_equiv_positive_rationals` | The signed prime-exponent ledger stands in canonical bijection with the multiplicative group of positive rationals $\mathbb{Q}_{>0}^\times$ | Standard Kernel Theorem |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Factorization/Combinatorics/PrimeWordOccupationDescent.no_prime_history_reconstruction` | No commutative prime multiset can universally reconstruct the temporal word ordering of the input prime sequence | Standard Kernel Theorem |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S0/Computability/Coding/TwoWordCode.injective_iff_noncommuting` | A two-word concatenation code is injective (free of history collisions) if and only if the two generator words do not commute ($ab \neq ba$) | Standard Kernel Theorem |
| `thm-xuan-ch04-prime-ledger-and-nonabelian-order-separation` | `D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.quaternion_fractran_order_separation` | Forward and reverse norm-25 quaternion words $\psi_{XY}$ and $\psi_{YX}$ are strictly separated by the right-hand $Y$-unwinding divisibility gate | **`strict_omega` Zero-Axiom** |

### Chapter 5: Five Phases, Norm-5 Hurwitz Prime Rotors, and Luoshu Arithmetic

| Theorem Environment ID | Formalized Declaration GID | Core Algebraic and Number-Theoretic Conclusion | Axiom Stratification |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_norm_five` | All 6 LPS Hurwitz prime-rotor generators have squared norm $5$ and axial fidelity $\kappa = 1/5$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.spin_two_character` | The five-dimensional spin-2 Chebyshev rotation character satisfies $E(k,2) = 16k^2 - 12k + 1$ (evaluating to $-19/25$ at $k=1/5$) | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.lps_hecke_traces` | The normalized $p=5$ Hecke traces for steps $1\dots 6$ are $-1/5, -19/25, 139/125, -359/625, -1321/3125, 16901/15625$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.orbital_quadrupole` | The open-shell $5d^8$ five-orbital quadrupole tensor equals $\operatorname{diag}(-4/7, -4/7, +8/7) = \frac{12}{7}\mathbf{Q}_{\mathrm{Auric}}$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaChebyshevHecke.full_orbital_quadrupole` | The closed-shell $5d^{10}$ five-orbital quadrupole tensor cancels identically to $\operatorname{diag}(0,0,0)$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-norm-five-hecke-and-quadrupole` | `D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective` | Reduced norm-5 prime-rotor words act injectively without collision under the three-dimensional rational adjoint rotation representation $\mathrm{Ad}(w) \in \mathrm{SO}(3,\mathbb{Q})$ | **`strict_omega` Zero-Axiom** |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S1/Deficit/DeficitThreeValued.deficit_three_valued` | The Zeckendorf golden carry deficit of any two natural numbers takes values exclusively in the ternary set $\{-1, 0, +1\}$ | Standard Kernel Theorem |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S3/Arith/ChineseRemainder.chinese_remainder_bijective` | For coprime moduli $m, n$, the canonical Chinese Remainder ring homomorphism $\mathrm{ZMod}(mn) \to \mathrm{ZMod}(m)\times\mathrm{ZMod}(n)$ is bijective | Standard Kernel Theorem |
| `thm-xuan-ch05-three-valued-deficit-and-crt-division` | `D5/S3/Arith/RepeatingDecimal/RepeatingDecimalQuotient.long_division_invariant` | The $n$-step quotient prefix and remainder satisfy the exact conservation law $q \cdot \mathrm{Prefix}_n + \mathrm{rem}_n = b^n p$ | `propext` Single-Axiom |

### Chapter 6: Zhuangzi's Butterfly, the Fengyue Mirror, Twelve-Station Berry Inscriptions, and Déjà Vu

| Theorem Environment ID | Formalized Declaration GID | Core Geometric-Phase and Dynamical-System Conclusion | Axiom Stratification |
| :--- | :--- | :--- | :--- |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/BargmannImaginaryMaximizers.Latitude.latitude_dot` | The inner product of two cone-latitude spinors equals $(1-t) + t\,\overline{z}\,w$ | Standard Kernel Theorem |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/BargmannImaginaryMaximizers.bargmann_path_product` | The closed-loop Bargmann invariant factors into the cyclic product of directed adjacent overlaps | Standard Kernel Theorem |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.triple_bargmann_bloch` | The imaginary part of the three-station Bargmann invariant equals one-fourth of the Bloch scalar triple product | Standard Kernel Theorem |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Fourier/FinitePoisson.sum_annihilator_character` | Character sums over an annihilator subgroup vanish outside the subgroup (forcing transverse twelve-station off-diagonal coherence to $0$) | Standard Kernel Theorem |
| `thm-xuan-ch06-bargmann-holonomy-and-poisson-annihilation` | `D5/S3/Observer/AgencyHolonomy/AnchoredPhaseClassification.anchored_phase_classification` | The edge-phase group modulo anchored gauge coboundaries is isomorphic to the $(m+k-n)$-dimensional torus $(S^1)^{c+a}$ | Standard Kernel Theorem |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/Analytic/Probability/BirkhoffPointwise.birkhoff_pointwise_ergodic` | Time averages in a measure-preserving ergodic system converge almost everywhere to the spatial integral (spatial attractor recurrence) | Standard Kernel Theorem |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos` | A catalog entry strictly lowers the information escape rate if and only if its unique capture count is strictly positive | Standard Kernel Theorem |
| `thm-xuan-ch06-ergodic-attractor-and-information-capture` | `D5/S3/ConceptDynamics/InformationEscape/StructuralNovelty.lowersEscape_iff_not_mem_semanticClosureWithout` | A catalog entry strictly lowers the information escape rate if and only if its primitive kernel lies outside the semantic closure of the remaining catalog | Standard Kernel Theorem |
