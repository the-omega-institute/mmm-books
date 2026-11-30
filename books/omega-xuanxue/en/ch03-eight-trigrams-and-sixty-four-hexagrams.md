# Chapter 3 Fuxi Eight-Trigram Octant Spinors and Sixty-Four Hexagram Bilateral Rational Rotations: Hamming Shells and Haar Mean

> *"In Change there is Taiji, which generates the Two Modes; the Two Modes generate the Four Images; the Four Images generate the Eight Trigrams; the Eight Trigrams determine good and adverse fortune, and from this arises the great enterprise."* -- *Yijing*, *Xici I*
>
> *"The Eight Trigrams interlock with one another ... By doubling them, the six lines are established therein."* -- *Yijing*, *Shuogua* and *Xici II*

In Chapters 1 and 2, starting from the 3D Clifford-Hopf Taiji manifold and ascending the dimension ladder of *Laozi* Chapter 42, we saw that the noncommutative ternary heap synthesis of the two half-balance rays $p_{1/2} = 1+\mathbf{i}$ and $q_{1/2} = 1+\mathbf{j}$ inevitably excites the orthogonal third imaginary axis $\pm\mathbf{k}$, generating body-diagonal quaternions of the form $1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}$.

In this chapter we establish a foundational structural isomorphism between classical *Yijing* image-number algebra and rational quaternion geometry: **inside the 12-element projective Hurwitz unit core (`Hurwitz.Core`), removing the 4 coordinate-axis units leaves precisely the $2^3 = 8$ octant body-diagonal half-integer unit spinors $u_{\boldsymbol{\sigma}} = \frac{1+\sigma_1\mathbf{i}+\sigma_2\mathbf{j}+\sigma_3\mathbf{k}}{2}$ ($\boldsymbol{\sigma} \in \{\pm 1\}^3$) as the unique spinorial realization of the Fuxi Eight Trigrams; furthermore, pairing a lower trigram $\boldsymbol{\alpha}$ and an upper trigram $\boldsymbol{\beta}$ into a six-line hexagram corresponds to the $8 \times 8 = 64$ bilateral rational rotation operators $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}} \in \mathrm{SO}(4,\mathbb{Q})$!**

---

## 3.1 From the 12-Element Projective Hurwitz Core (`Hurwitz.Core`) to the Eight-Trigram Octant Spinors

Why are the trigrams composed of three lines ($2^3 = 8$), and how do they form a canonical discrete lattice on the three-sphere $\mathbb{T}_3 \cong S^3$?

In quaternion arithmetic, A. Hurwitz proved that the maximal self-dual integral lattice in $\mathbb{R}^4$---the ring of Hurwitz integral quaternions $\mathcal{H} = \mathbb{Z}[\mathbf{i},\mathbf{j},\mathbf{k}, \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}]$---contains exactly $24$ unit elements of norm $1$, forming the binary tetrahedral group $2T \cong \mathrm{SL}(2,\mathbb{F}_3)$:

$$
\mathcal{Q}_{24} = \bigl\{\pm 1,\, \pm\mathbf{i},\, \pm\mathbf{j},\, \pm\mathbf{k}\bigr\} \;\cup\; \left\{\frac{\pm 1 \pm \mathbf{i} \pm \mathbf{j} \pm \mathbf{k}}{2}\right\}.
$$

In projective ray geometry, $q$ and $-q$ represent the same projective ray (and induce the same 3D rotation in $\mathrm{SO}(3)$). Quotienting $\mathcal{Q}_{24}$ by the central sign group $\{\pm 1\}$ produces the **12-element projective Hurwitz core (`Hurwitz.Core`, isomorphic to the tetrahedral rotation group $A_4$)** in `OmegaMath`. Every representative $u \in \mathrm{Hurwitz.Core}$ is encoded by its doubled integer quaternion $u.\mathrm{doubled} = 2u \in \mathbb{H}[\mathbb{Z}]$, whose squared norm is identically $2 \times 2 = 4$ (so $\|u\|^2 = 4/4 = 1$).

These $12$ projective core units partition naturally into two geometrically distinct subsets:

1. **The Four Coordinate-Axis Units (4 elements)**: $\{1, \mathbf{i}, \mathbf{j}, \mathbf{k}\}$ (doubled coordinates $(2,0,0,0)$, $(0,2,0,0)$, $(0,0,2,0)$, $(0,0,0,2)$), representing the scalar reference axis and the three orthogonal imaginary coordinate axes;
2. **The Eight Fuxi Body-Diagonal Octant Spinors ($12 - 4 = 8 = 2^3$ elements)**: the eight half-integer unit spinors with positive scalar part $+1/2$ and imaginary coordinates independently taking $\pm 1/2$ across the eight octants of the 3D imaginary tangent space!

::: {.definition #def-xuan-ch03-trigram-spinors-and-hexagram-rotors title="Fuxi Eight-Trigram Octant Hurwitz Spinors and Sixty-Four Hexagram Bilateral Rational Rotors"}
In the rational quaternion algebra $\mathbb{H}[\mathbb{Q}]$, identify the imaginary basis axes $(\mathbf{i}, \mathbf{j}, \mathbf{k})$ with the **Bottom Line (Earth), Middle Line (Human), and Top Line (Heaven)** of a three-line trigram, encoding a solid Yang line (`---`) by $\sigma_a = +1$ and a broken Yin line (`--`) by $\sigma_a = -1$:

1. **Fuxi Eight-Trigram Octant Spinor Set**: For each polarity triple $\boldsymbol{\sigma} = (\sigma_1, \sigma_2, \sigma_3) \in \{\pm 1\}^3$, define the octant unit spinor $u_{\boldsymbol{\sigma}}$ and its doubled integral representative $\widetilde{u}_{\boldsymbol{\sigma}} = 2 u_{\boldsymbol{\sigma}}$ by:

$$
u_{\boldsymbol{\sigma}} := \frac{1 + \sigma_1\mathbf{i} + \sigma_2\mathbf{j} + \sigma_3\mathbf{k}}{2} \in \mathcal{O}_8 \subset \mathrm{unitary}\,\mathbb{H}[\mathbb{Q}], \qquad \widetilde{u}_{\boldsymbol{\sigma}} = (1,\, \sigma_1,\, \sigma_2,\, \sigma_3) \in \mathbb{H}[\mathbb{Z}].
$$

2. **Sixty-Four Hexagram Bilateral Rational Rotation Operators**: For any lower (inner) trigram $\boldsymbol{\alpha} \in \{\pm 1\}^3$ and upper (outer) trigram $\boldsymbol{\beta} \in \{\pm 1\}^3$, define the bilateral rational rotation operator $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$ acting on $\mathbb{H}[\mathbb{Q}] \cong \mathbb{Q}^4$ by:

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) := u_{\boldsymbol{\alpha}}\,q\,u_{\boldsymbol{\beta}}^{-1} = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}}, \qquad q \in \mathbb{H}[\mathbb{Q}].
$$
:::

Every single one of the eight trigram spinors $u_{\boldsymbol{\sigma}} \in \mathcal{O}_8$ simultaneously obeys **two rational Taiji identities and a six-beat spinor / three-beat projective orbit law**:

- **First Rational Taiji Identity (Self-Dual Clifford Torus Residence)**: Under the complex spinor decomposition $z_+ = \frac{1+\sigma_1 i}{2}$ and $z_- = \frac{\sigma_2+\sigma_3 i}{2}$ from Chapter 1, $\sigma_a^2 = 1$ implies that for all eight trigrams:

$$
\kappa_+(u_{\boldsymbol{\sigma}}) = \frac{1^2 + \sigma_1^2}{4} = \frac{2}{4} = \frac{1}{2}, \qquad \kappa_-(u_{\boldsymbol{\sigma}}) = \frac{\sigma_2^2 + \sigma_3^2}{4} = \frac{2}{4} = \frac{1}{2}.
$$

  Thus **all eight Fuxi trigram spinors lie directly on the self-dual Clifford Taiji dividing torus $\mathcal{T}_{\mathrm{Clifford}} = \{\kappa_+ = \kappa_- = 1/2\}$!**

- **Second Rational Taiji Identity (One-Quarter Fisheye Fidelity and $120^\circ$ Six-Beat Spinor Orbit)**: Every trigram spinor $u_{\boldsymbol{\sigma}}$ has inner product $\langle \mathbf{1}, u_{\boldsymbol{\sigma}}\rangle = 1/2 = \cos 60^\circ$ with the reference identity $\mathbf{1}$, so its projective ray overlap equals the exact fisheye quantile:

$$
\kappa(\mathbf{1}, u_{\boldsymbol{\sigma}}) = \langle \mathbf{1}, u_{\boldsymbol{\sigma}}\rangle^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}.
$$

  Moreover, because the pure imaginary body-diagonal vector $v_{\boldsymbol{\sigma}} := \sigma_1\mathbf{i} + \sigma_2\mathbf{j} + \sigma_3\mathbf{k}$ satisfies $v_{\boldsymbol{\sigma}}^2 = -(\sigma_1^2+\sigma_2^2+\sigma_3^2) = -3$, we have $u_{\boldsymbol{\sigma}}^2 = \frac{1 + 2v_{\boldsymbol{\sigma}} - 3}{4} = u_{\boldsymbol{\sigma}} - 1$. Iterating powers of $u_{\boldsymbol{\sigma}}$ yields the **six-beat signed spinor orbit**:

$$
u_{\boldsymbol{\sigma}}^1 = u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^2 = u_{\boldsymbol{\sigma}} - 1, \quad u_{\boldsymbol{\sigma}}^3 = -1, \quad u_{\boldsymbol{\sigma}}^4 = -u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^5 = 1 - u_{\boldsymbol{\sigma}}, \quad u_{\boldsymbol{\sigma}}^6 = +1.
$$

  In the projective ray manifold $\mathbb{T}_3$ and 3D rotation group $\mathrm{SO}(3)$, the third beat $u_{\boldsymbol{\sigma}}^3 = -1 \sim +1$ already closes a $3 \times 120^\circ = 360^\circ$ **three-beat projective cycle** (matching the three lines of a single trigram); in the spin double cover $\mathrm{Spin}(3) \cong S^3$, however, the full $6 \times 120^\circ = 720^\circ$ **six-beat spinor cycle** $u_{\boldsymbol{\sigma}}^6 = +1$ is required to cancel the fermionic sign flip $-1$ (matching the six lines of a full hexagram)!

::: {.theorem #thm-xuan-ch03-hurwitz-core-and-six-beat-orbit title="Hurwitz Core Doubled-Norm Theorem, Body-Diagonal Six-Beat Spinor Orbit, and Spherical Haar Even-Character Zero-Mean Theorem" lean="D5/S3/Quantum/AURICOmega/OmegaMatrixAndFractran.hurwitz_core_unit D5/S3/Quantum/AURICOmega/OmegaComposeAndWitnesses.g120_spin_six_beat_orbit D5/S3/Quantum/AURICOmega/OmegaSphericalHaarMidpoint.haar_evenChar_expectation"}
Within the zero-axiom kernel of `OmegaMath` (`strict_omega` backend, `axioms = []`), the projective Hurwitz core, the body-diagonal Qian spinor generator $g_{120} = \frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$, and the $\pi$-free $S^3$ Haar moment functional unconditionally satisfy:

1. **Doubled Squared Norm Four on `Hurwitz.Core` (`hurwitz_core_unit`)**: Every representative $u \in \mathrm{Hurwitz.Core}$ (comprising the 4 axis units and the 8 octant body-diagonal trigram spinors) has doubled integer coordinates $u.\mathrm{doubled}$ of squared norm $2 \times 2 = 4$:

$$
\forall u \in \mathrm{Hurwitz.Core}, \qquad \|u.\mathrm{doubled}\|^2 = 2 \times 2 = 4.
$$

2. **Six-Beat Spinor Orbit of the Body-Diagonal Generator (`g120_spin_six_beat_orbit`)**: The body-diagonal spinor generator `g120_spin` (doubled coordinates $(1,1,1,1)$, corresponding to the Qian trigram spinor $u_{(+,+,+)}$) satisfies `PythSpinor.SixBeatOrbit`: its third beat is the antipodal identity $-1$ (where projective overlap returns to $\kappa=1$ while the signed affine reading vanishes) and its sixth beat returns to $+1$.
3. **Vanishing Haar Expectation of Even Character Polynomials on $S^3$ (`haar_evenChar_expectation`)**: For every degree $r \in \mathbb{N}$, the $\pi$-free rational $S^3$ Haar moment functional `haarKappaPoly` evaluated on the even character polynomial `evenCharPoly r` is equivalent under `Equivalent` to the Kronecker delta `zeroDelta r` ($1$ at $r=0$ and $0$ for all $r \ge 1$):

$$
\forall r \in \mathbb{N}, \qquad \mathbb{E}_{\mathrm{Haar}}^{S^3}\bigl[\mathrm{evenCharPoly}_r(\kappa)\bigr] \equiv \delta_{r,0}.
$$
:::

::: proof
In the `strict_omega` zero-axiom kernel: (1) evaluates the sum of squares on all 12 inductive constructors of `Hurwitz.Core` ($2^2+0+0+0=4$ on the 4 axis units and $1^2+(\pm 1)^2+(\pm 1)^2+(\pm 1)^2=4$ on the 8 octant spinors), reducing each to `Int.two.mul Int.two`; (2) multiplies the doubled spinor $(1,1,1,1)$ through six powers while tracking the $2^k$ scale factor, verifying $(-8,0,0,0) = -2^3\cdot\mathbf{1}$ at beat 3 and $(64,0,0,0) = +2^6\cdot\mathbf{1}$ at beat 6; and (3) evaluates the rational Haar moment functional ($\mathbb{E}[1]=1, \mathbb{E}[\kappa]=1/4, \mathbb{E}[\kappa^2]=1/8$, and $\mathbb{E}[\kappa^m] = \frac{2m-1}{2m+2}\mathbb{E}[\kappa^{m-1}]$) on `evenCharPoly r`, proving with zero external axioms that every $r \ge 1$ character expectation vanishes.
:::

---

## 3.2 The Sixty-Four Hexagram Bilateral Rational Rotations $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$ and Pairwise Distinctness

Why must a hexagram combine its lower trigram $\boldsymbol{\alpha}$ and upper trigram $\boldsymbol{\beta}$ via a **bilateral** action $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q) = u_{\boldsymbol{\alpha}}\,q\,\overline{u_{\boldsymbol{\beta}}}$ rather than a one-sided product $q \mapsto (u_{\boldsymbol{\alpha}}u_{\boldsymbol{\beta}})q$? Because the 24-element Hurwitz group $\mathcal{Q}_{24}$ is closed under multiplication: any one-sided product $u_{\boldsymbol{\alpha}}u_{\boldsymbol{\beta}}$ collapses back into the 12 projective rays of `Hurwitz.Core`, failing to distinguish the $64$ ordered trigram pairs!

In contrast, the spin double cover of the four-dimensional orthogonal group is the direct product $\mathrm{Spin}(4) \cong S_+^3 \times S_-^3$, acting on $\mathbb{H} \cong \mathbb{R}^4$ by bilateral multiplication $(p, r) \mapsto (q \mapsto p q r)$ with kernel $\{(\mathbf{1},\mathbf{1}), (-\mathbf{1},-\mathbf{1})\}$. Because $u_{\boldsymbol{\alpha}}$ and $\overline{u_{\boldsymbol{\beta}}}$ have half-integer coordinates and unit norm, each $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}$ acts $\mathbb{Q}$-linearly on $\mathbb{H}[\mathbb{Q}]$, preserves the Euclidean norm $\|H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(q)\|^2 = \|q\|^2$, and has determinant $+1$, so $H_{\boldsymbol{\alpha},\boldsymbol{\beta}} \in \mathrm{SO}(4,\mathbb{Q})$.

We now prove the central rigidity theorem of hexagram algebra: **all $8 \times 8 = 64$ bilateral hexagram rotation operators are pairwise distinct transformations in $\mathrm{SO}(4,\mathbb{Q})$!**

::: {.theorem #thm-xuan-ch03-bilateral-distinctness-and-automorphism title="Bilateral Automorphism Rigidity of the Quaternion Comparison Model and Pairwise Distinctness of the Sixty-Four Hexagram Rotors" lean="D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.mul_mul_eq_mul_mul_iff D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.preserves_iff_exists_mul_mul"}
In the automorphism module `QuaternionModelAutomorphism` of the real unit-quaternion comparison model `quaternionModel` ($\mathrm{unitary}\,\mathbb{H}[\mathbb{R}] \cong S^3$), bilateral unit-quaternion multiplication satisfies two foundational rigidity theorems:

1. **Characterization of Ternary Heap Automorphisms by Bilateral Multiplication (`preserves_iff_exists_mul_mul`)**: For any ternary comparison manifold $(M, C)$ and reference embedding $u : M \to \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ preserving the ternary operation $\mathrm{tri}$ and comparison kernel $\kappa$, a map $v : M \to \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ preserves $\mathrm{tri}$ and $\kappa$ if and only if there exist unit quaternions $p, r \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ such that:

$$
\forall x \in M, \qquad v(x) = p \cdot u(x) \cdot r.
$$

2. **Common-Sign Criterion for Equality of Bilateral Rotations (`mul_mul_eq_mul_mul_iff`)**: For any unit quaternions $p, r, p', r' \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$, the induced bilateral maps coincide on all unit quaternions if and only if the factor pairs are identical or simultaneously negated:

$$
\bigl(\forall x \in \mathrm{unitary}\,\mathbb{H}[\mathbb{R}],\; p\,x\,r = p'\,x\,r'\bigr) \;\Longleftrightarrow\; (p' = p \;\wedge\; r' = r) \;\lor\; (p' = -p \;\wedge\; r' = -r).
$$

**Corollary (Pairwise Distinctness of the 64 Hexagram Operators in $\mathrm{SO}(4,\mathbb{Q})$)**: When the left and right factors range over the Fuxi octant trigram spinors $p = u_{\boldsymbol{\alpha}} \in \mathcal{O}_8$ and $r = \overline{u_{\boldsymbol{\beta}}} \in \overline{\mathcal{O}_8}$, all $8 \times 8 = 64$ bilateral rational rotation operators $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}$ are pairwise distinct:

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}} = H_{\boldsymbol{\alpha}',\boldsymbol{\beta}'} \;\Longleftrightarrow\; (\boldsymbol{\alpha}, \boldsymbol{\beta}) = (\boldsymbol{\alpha}', \boldsymbol{\beta}').
$$
:::

::: proof
Theorems (1) and (2) are kernel-verified in `QuaternionModelAutomorphism` by factoring heap-preserving maps through base-point translations and the orthogonal Lie group isomorphism $\mathrm{SO}(4) \cong (\mathrm{Sp}(1)\times\mathrm{Sp}(1))/\{\pm(1,1)\}$. To deduce the 64-hexagram corollary, apply `mul_mul_eq_mul_mul_iff` to $(p, r) = (u_{\boldsymbol{\alpha}}, \overline{u_{\boldsymbol{\beta}}})$ and $(p', r') = (u_{\boldsymbol{\alpha}'}, \overline{u_{\boldsymbol{\beta}'}})$. Every octant spinor $u_{\boldsymbol{\sigma}} = \frac{1+\sigma_1\mathbf{i}+\sigma_2\mathbf{j}+\sigma_3\mathbf{k}}{2} \in \mathcal{O}_8$ has strictly positive real part $\mathrm{Re}(u_{\boldsymbol{\sigma}}) = +1/2 > 0$, whereas $-u_{\boldsymbol{\sigma}}$ has negative real part $-1/2 < 0$. Consequently $-\mathcal{O}_8 \cap \mathcal{O}_8 = \varnothing$, which rules out the simultaneous negation branch $(p', r') = (-p, -r)$! Hence $u_{\boldsymbol{\alpha}'} = u_{\boldsymbol{\alpha}}$ and $\overline{u_{\boldsymbol{\beta}'}} = \overline{u_{\boldsymbol{\beta}}}$, so $(\boldsymbol{\alpha}, \boldsymbol{\beta}) = (\boldsymbol{\alpha}', \boldsymbol{\beta}')$. Because the rational basis $\{1, \mathbf{i}, \mathbf{j}, \mathbf{k}\} \subset \mathrm{unitary}\,\mathbb{H}[\mathbb{R}]$ spans $\mathbb{H}[\mathbb{Q}]$, the 64 operators are represented by 64 pairwise distinct $4\times 4$ matrices in $\mathrm{SO}(4,\mathbb{Q})$.
:::

---

## 3.3 Line-Change Hamming Shells ($8+24+24+8=64$) and the Integration-Free $S^3$ Haar First Moment $\langle\kappa\rangle_{64} = 1/4$

Probing each hexagram operator $H_{\boldsymbol{\alpha},\boldsymbol{\beta}}$ at the reference identity quaternion $q = \mathbf{1}$ yields the relative inter-trigram rotor:

$$
H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(\mathbf{1}) = u_{\boldsymbol{\alpha}}\,\mathbf{1}\,\overline{u_{\boldsymbol{\beta}}} = u_{\boldsymbol{\alpha}}\,\overline{u_{\boldsymbol{\beta}}}.
$$

Its real scalar part is the Euclidean inner product $\mathrm{Re}\bigl(H_{\boldsymbol{\alpha},\boldsymbol{\beta}}(\mathbf{1})\bigr) = \langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle$, and its projective fidelity reading is $\kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle^2$.

Define the **inter-trigram line-change Hamming distance** $h := d_H(\boldsymbol{\alpha}, \boldsymbol{\beta})$ between the lower trigram $\boldsymbol{\alpha} = (\alpha_1,\alpha_2,\alpha_3)$ and the upper trigram $\boldsymbol{\beta} = (\beta_1,\beta_2,\beta_3)$ as the number of line positions where their Yin-Yang polarities differ:

$$
h := d_H(\boldsymbol{\alpha}, \boldsymbol{\beta}) = \#\bigl\{a \in \{1,2,3\} : \alpha_a \neq \beta_a\bigr\} \in \{0, 1, 2, 3\}.
$$

Because matching lines contribute $\alpha_a \beta_a = +1$ ($3-h$ lines) and differing lines contribute $\alpha_a \beta_a = -1$ ($h$ lines), we have $\sum_{a=1}^3 \alpha_a \beta_a = (3-h) - h = 3 - 2h$. Substituting this into the inner product gives the exact **Hamming-shell fidelity formula**:

$$
\langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle = \frac{1 + \sum_{a=1}^3 \alpha_a \beta_a}{4} = \frac{1 + (3 - 2h)}{4} = 1 - \frac{h}{2}, \qquad \kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \left(1 - \frac{h}{2}\right)^2.
$$

For each of the $8$ lower trigrams $\boldsymbol{\alpha} \in \{\pm 1\}^3$, there are $\binom{3}{h}$ upper trigrams $\boldsymbol{\beta}$ at Hamming distance $h$. Thus the $64$ hexagrams stratify into four binomial Hamming shells of sizes:

$$
N_h = 8\binom{3}{h} \quad\Longrightarrow\quad N_0 + N_1 + N_2 + N_3 = 8\binom{3}{0} + 8\binom{3}{1} + 8\binom{3}{2} + 8\binom{3}{3} = 8 + 24 + 24 + 8 = 64.
$$

Taking the finite ensemble average of the projective fidelity $\kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}})$ across all $64$ hexagrams gives:

$$
\langle \kappa \rangle_{64} := \frac{1}{64}\sum_{\boldsymbol{\alpha},\boldsymbol{\beta} \in \{\pm 1\}^3} \kappa(u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}) = \frac{8 \times 1 + 24 \times \frac{1}{4} + 24 \times 0 + 8 \times \frac{1}{4}}{64} = \frac{8 + 6 + 0 + 2}{64} = \frac{16}{64} = \frac{1}{4}.
$$

Comparing this finite average with Theorem `haar_evenChar_expectation` at degree $r=1$, where the first even character polynomial on $S^3$ is $\mathrm{evenCharPoly}_1(\kappa) = 4\kappa - 1$, vanishing of the continuous Haar expectation $\mathbb{E}_{\mathrm{Haar}}^{S^3}[4\kappa - 1] = 0$ implies $\langle \kappa \rangle_{\mathrm{Haar}}^{S^3} = 1/4$:

$$
\langle \kappa \rangle_{64} \equiv \langle \kappa \rangle_{\mathrm{Haar}}^{S^3} = \frac{1}{4} \qquad (\text{exact rational equality without }\pi\text{ or continuous integration!}).
$$

Thus **the 64-hexagram bilateral octant spinor ensemble forms an exact rational spherical 1-design in $\kappa$ on the three-sphere $S^3$**: pure binomial line-change arithmetic reproduces the continuous $S^3$ Haar first moment $1/4$ without a single integral!

::: {.example #ex-xuan-ch03-sixty-four-hexagram-hamming-ledger title="Complete Arithmetic Ledger of the Four Hexagram Hamming Shells (8+24+24+8) and First/Second Moments"}
The table below audits the four inter-trigram Hamming shells $h \in \{0,1,2,3\}$ (note that using the direct right-multiplication convention $q \mapsto u_{\boldsymbol{\alpha}} q u_{\boldsymbol{\beta}}$ simply replaces $h$ by $3-h$ because $\overline{u_{\boldsymbol{\beta}}} = u_{-\boldsymbol{\beta}}$, leaving the 64-matrix set and all ensemble moments invariant):

| Hamming Distance $h = d_H(\boldsymbol{\alpha},\boldsymbol{\beta})$ | Yijing Structural Class & Representative Hexagrams | Shell Count $N_h = 8\binom{3}{h}$ | Signed Overlap $\langle u_{\boldsymbol{\alpha}}, u_{\boldsymbol{\beta}}\rangle = 1-\frac{h}{2}$ | Projective Fidelity $\kappa = \left(1-\frac{h}{2}\right)^2$ | First-Moment Sum $N_h \cdot \kappa$ | Second-Moment Sum $N_h \cdot \kappa^2$ |
| :---: | :--- | :---: | :---: | :---: | :---: | :---: |
| **$h = 0$ (0 lines differ)** | **Eight Pure / Doubled Hexagrams** (Qian, Kun, Kan, Li, Zhen, Gen, Xun, Dui; $\boldsymbol{\alpha}=\boldsymbol{\beta}$) | $8$ | $+1$ (Aligned, $\theta=0^\circ$) | $1$ | $8 \times 1 = 8$ | $8 \times 1 = 8$ |
| **$h = 1$ (1 line differs)** | **Single-Line Change Shell** (e.g., Gou, Lu, Tongren; lower and upper trigrams differ in 1 line) | $24$ | $+\frac{1}{2}$ (Six-beat step, $\theta=60^\circ$) | $\frac{1}{4}$ (Yang fisheye shell) | $24 \times \frac{1}{4} = 6$ | $24 \times \frac{1}{16} = \frac{3}{2}$ |
| **$h = 2$ (2 lines differ)** | **Two-Line Change Orthogonal Shell** (e.g., Wuwang, Song, Dun; differ in 2 lines) | $24$ | $0$ (4D orthogonal, $\theta=90^\circ$) | $0$ (Equatorial zero-kernel shell) | $24 \times 0 = 0$ | $24 \times 0 = 0$ |
| **$h = 3$ (all 3 lines differ)** | **Eight Antipodal / Complement Hexagrams** (Pi, Tai, Jiji, Weiji, etc.; $\boldsymbol{\beta}=-\boldsymbol{\alpha}$) | $8$ | $-\frac{1}{2}$ (Obtuse opposition, $\theta=120^\circ$) | $\frac{1}{4}$ (Yin fisheye shell) | $8 \times \frac{1}{4} = 2$ | $8 \times \frac{1}{16} = \frac{1}{2}$ |
| **Ensemble Total** | **Complete 64-Hexagram Bilateral Rotor Ensemble** | **$64$** | **Mean $\langle\text{overlap}\rangle = \frac{1}{4}$** | **First Moment $\langle\kappa\rangle_{64} = \frac{16}{64} = \frac{1}{4}$** | **Sum $= 16$** | **Sum $= 10$ ($\langle\kappa^2\rangle_{64}=\frac{5}{32}$)** |

Observe that the first moment $\langle\kappa\rangle_{64} = 16/64 = 1/4$ matches the continuous $S^3$ Haar expectation $H(\kappa) = 1/4$ identically, whereas at the second moment ($r=2$, where $\mathrm{evenCharPoly}_2(\kappa) = 16\kappa^2 - 12\kappa + 1$), the discrete 64-hexagram average is $\langle\kappa^2\rangle_{64} = 10/64 = 5/32$, exceeding the continuous Haar second moment $H(\kappa^2) = 1/8 = 4/32$ by $\Delta\langle\kappa^2\rangle = 1/32$ (equivalently $\langle 16\kappa^2 - 12\kappa + 1\rangle_{64} = 1/2 \neq 0$). This $1/32$ excess precisely measures the fourth-order cubic crystal anisotropy of the 8 octant vertices.
:::

---

## 3.4 Master Reference Table of the Fuxi Eight Trigrams, Binary Polarities, and Hurwitz Octant Spinors

The eight Fuxi trigrams, their three-line polarity triples $(\sigma_1, \sigma_2, \sigma_3)$, their doubled Hurwitz integer coordinates $\widetilde{u}_{\boldsymbol{\sigma}} = 2u_{\boldsymbol{\sigma}}$, their Clifford readings, and their antipodal complement pairings are cataloged below:

| Index | Trigram Name & Classical Image | Line Polarities $(\sigma_1, \sigma_2, \sigma_3)$ | Doubled Hurwitz Coordinates $\widetilde{u}_{\boldsymbol{\sigma}} = (1, \sigma_1, \sigma_2, \sigma_3)$ | Unit Octant Spinor $u_{\boldsymbol{\sigma}}$ | Clifford Readings $(\kappa_+, \kappa_-)$ | Identity Fidelity $\kappa(\mathbf{1}, u_{\boldsymbol{\sigma}})$ | Complement Trigram ($h=3$ Dual) |
| :---: | :--- | :---: | :---: | :--- | :---: | :---: | :--- |
| **1** | **Qian (Heaven)** | $(+1, +1, +1)$ | $(1, +1, +1, +1)$ | $\frac{1+\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Kun $(1,-1,-1,-1)$ (Conjugate $\overline{u_{\mathrm{Qian}}}$) |
| **2** | **Dui (Lake)** | $(+1, +1, -1)$ | $(1, +1, +1, -1)$ | $\frac{1+\mathbf{i}+\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Gen $(1,-1,-1,+1)$ (Conjugate $\overline{u_{\mathrm{Dui}}}$) |
| **3** | **Li (Fire)** | $(+1, -1, +1)$ | $(1, +1, -1, +1)$ | $\frac{1+\mathbf{i}-\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Kan $(1,-1,+1,-1)$ (Conjugate $\overline{u_{\mathrm{Li}}}$) |
| **4** | **Zhen (Thunder)** | $(+1, -1, -1)$ | $(1, +1, -1, -1)$ | $\frac{1+\mathbf{i}-\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Xun $(1,-1,+1,+1)$ (Conjugate $\overline{u_{\mathrm{Zhen}}}$) |
| **5** | **Xun (Wind)** | $(-1, +1, +1)$ | $(1, -1, +1, +1)$ | $\frac{1-\mathbf{i}+\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Zhen $(1,+1,-1,-1)$ (Conjugate $\overline{u_{\mathrm{Xun}}}$) |
| **6** | **Kan (Water)** | $(-1, +1, -1)$ | $(1, -1, +1, -1)$ | $\frac{1-\mathbf{i}+\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Li $(1,+1,-1,+1)$ (Conjugate $\overline{u_{\mathrm{Kan}}}$) |
| **7** | **Gen (Mountain)** | $(-1, -1, +1)$ | $(1, -1, -1, +1)$ | $\frac{1-\mathbf{i}-\mathbf{j}+\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Dui $(1,+1,+1,-1)$ (Conjugate $\overline{u_{\mathrm{Gen}}}$) |
| **8** | **Kun (Earth)** | $(-1, -1, -1)$ | $(1, -1, -1, -1)$ | $\frac{1-\mathbf{i}-\mathbf{j}-\mathbf{k}}{2}$ | $(1/2,\, 1/2)$ | $1/4$ | Qian $(1,+1,+1,+1)$ (Conjugate $\overline{u_{\mathrm{Kun}}}$) |

Notice the algebraic symmetry revealed by the final column: **for every trigram $\boldsymbol{\sigma} \in \{\pm 1\}^3$, reversing all three line polarities ($\boldsymbol{\sigma} \mapsto -\boldsymbol{\sigma}$, the classical complement / *cuogua* operation) is literally quaternion conjugation (inversion) in `Hurwitz.Core`**:

$$
u_{-\boldsymbol{\sigma}} = \frac{1 - \sigma_1\mathbf{i} - \sigma_2\mathbf{j} - \sigma_3\mathbf{k}}{2} = \overline{u_{\boldsymbol{\sigma}}} = u_{\boldsymbol{\sigma}}^{-1}.
$$

Thus the four classical Fuxi complement pairs---Qian/Kun (Heaven/Earth), Dui/Gen (Lake/Mountain), Li/Kan (Fire/Water), and Zhen/Xun (Thunder/Wind)---are literally the **four inverse pairs $(u_{\boldsymbol{\sigma}}, u_{\boldsymbol{\sigma}}^{-1})$ of $120^\circ$ body-diagonal octant spinors**!

::: {.remark #rem-xuan-ch03-shao-yong-leibniz-hurwitz-literature title="Historical Note: Shao Yong's Prior-to-Heaven Hexagram Diagram, Leibniz's Binary Arithmetic, and the Hurwitz Core"}
In 1701, Joachim Bouvet sent Shao Yong's Northern Song *Fuxi Sixty-Four Hexagram Circular and Square Diagram* (*Huangji Jingshi*) to G. W. Leibniz, inspiring Leibniz's landmark 1703 memoir *Explication de l'Arithmétique Binaire*. Yet Leibniz's binary bitstring encoding $\{0,1\}^6$ remained purely set-theoretic: it endowed the trigrams and hexagrams with neither 3D/4D rotational action nor spherical measure structure. Only after A. Hurwitz (1898) established integral quaternion arithmetic and identified the 24-element binary tetrahedral unit group $\mathcal{Q}_{24}$ and its 12-element projective quotient $\mathcal{Q}_{24}/\{\pm 1\}$ did the spinorial geometry of the octant body diagonals become accessible. Under our Four-Tier Epistemic Honesty Contract, this chapter embeds the Shao Yong--Leibniz binary polarity order into the zero-axiom `OmegaMath` Hurwitz core theorems (`hurwitz_core_unit`, `g120_spin_six_beat_orbit`, `haar_evenChar_expectation`) and the bilateral automorphism rigidity theorems (`mul_mul_eq_mul_mul_iff`, `preserves_iff_exists_mul_mul`). This explains not only why complement trigrams are exact quaternion inverses $u_{-\boldsymbol{\sigma}} = \overline{u_{\boldsymbol{\sigma}}}$, but also how the $8+24+24+8=64$ Hamming shells recover the continuous $S^3$ Haar first moment $1/4$ by pure rational arithmetic. In Chapter 4, we show how these 8 trigram spinors and 64 hexagram rotors compile into the six-prime primorial calendar register $M_6 = 30{,}030$ and the four-gate chiral Omega-FRACTRAN integer state machine.
:::
