# 3.2 Group-Order Prime Factor Peeling, Fivefold Cyclic Irreducibility, and Power-Map Separation Theorems

In Section [3.1](ch03-s01-wuxing-cyclic-group-z5-and-generator-conjugacy.md), we established the bi-generator Cayley graph structure of the Five Phases over the prime cyclic group $\mathbb{Z}/5\mathbb{Z}$ and proved that its four directed cycles are transitively conjugate under the order-four automorphism group $\operatorname{Aut}(\mathbb{Z}/5\mathbb{Z}) \cong (\mathbb{Z}/5\mathbb{Z})^\times$. Moving from the pure five-element cycle to general periodic dynamical verification raises three foundational mathematical questions:

1. **Prime-Factor Order Peeling and Logarithmic Verification Cost**: Given an element $x$ in a decidable monoid $G$ and a returning exponent $m > 0$ such that $x^m = 1$, how can we peel off redundant prime factors of $m$ to certify the exact minimal period $\operatorname{orderOf}(x)$ within a logarithmic budget of at most $|P| + \lfloor\log_2 m\rfloor$ power-equality tests?
2. **Prime-Order Irreducibility at $p = 5$ and Dyadic Halving**: Why does fivefold cyclic symmetry behave as an irreducible odd-prime core under prime-factor peeling and repeated dyadic halving (`stripTwos`), remaining immune to even half-period collapse?
3. **Separation of the Four Shift Powers ($+1, +2, +3, +4$) and Joint Power-Map Conjugacy Limits**: On $\mathbb{Z}/5\mathbb{Z}$, the shifts $+1, +2, +3, +4$ (corresponding to multiplicative power maps $p \mapsto p^1, p^2, p^3, p^4$) are intertwined by group automorphisms; in general finite groups, however, does separate conjugacy of every individual integer power map $p \mapsto p^m$ imply that the square map $p \mapsto p^2$ and the cube map $p \mapsto p^3$ are jointly conjugate under a single bijection?

In this section, we answer all three questions using Lean 4 verified theorems on prime factorization, cost-instrumented prime-factor stripping, repeated dyadic halving, and the order-$4374$ counterexample to joint square-cube power-map conjugacy.

---

## 3.2.1 Cost-Instrumented Prime-Factor Stripping, Dyadic Halving, and Power-Map Conjugacy

In periodic orbit analysis, observing that a system returns to its initial state after $m$ steps ($x^m = 1$) guarantees only that the true minimal period $r = \operatorname{orderOf}(x)$ divides $m$. Rather than testing every integer below $m$, prime-factor peeling divides out each candidate prime $p \in P$ whenever the quotient power $x^{m/p}$ still equals $1$.

::: {.definition #def-xuan-ch03-s02-prime-stripping-cost-and-power-conjugacy title="Cost-Instrumented Prime-Factor Stripping, Dyadic Halving, and Power-Map Conjugacy"}
(**MODEL**) In a monoid $G$ with decidable equality (`DecidableEq G`) and in the theory of power maps on finite groups, we define four algorithmic and algebraic structures:

1. **Cost-Instrumented Single-Factor and List Stripping (`stripFactorCost` and `stripFactorsCost`)**: Given $x \in G$, a candidate factor $p \in \mathbb{N}$, and an exponent $m \in \mathbb{N}$:

   - Whenever $1 < p$, $0 < m$, and $p \mid m$, $\operatorname{stripFactorCost}(x, p, m) \in \mathbb{N} \times \mathbb{N}$ performs one power-equality test $x^{m/p} \stackrel{?}{=} 1$ (incrementing the test count by $1$): if $x^{m/p} = 1$, it recurses on $m/p$ and accumulates the test count; otherwise it halts and returns $(m, 1)$. If the guard fails, it returns $(m, 0)$ with zero power tests.
   - Given a list $P \in \operatorname{List}\,\mathbb{N}$, $\operatorname{stripFactorsCost}(x, P, m)$ folds `stripFactorCost` across $P$, returning the pair $(M, C)$ of the final reduced exponent $M$ and the total number of power-equality tests $C$.

2. **Repeated Dyadic Halving (`stripTwos`)**: Given $x \in G$ and $m \in \mathbb{N}$, $\operatorname{stripTwos}(x, m)$ repeatedly replaces $m$ by $m/2$ as long as $0 < m$, $m \equiv 0 \pmod 2$, and the half-exponent power returns to the identity ($x^{m/2} = 1$).
3. **The Four Non-Trivial Shift Powers on $\mathbb{Z}/5\mathbb{Z}$**: In the multiplicative group $\operatorname{Cyclic}(5)$, the four non-identity powers $g^1, g^2, g^3, g^4$ of the canonical generator $g = \operatorname{generator}(5)$ correspond to the additive shifts $+1$ (Generating), $+2$ (Overcoming), $+3 \equiv -2$ (Being Overcome), and $+4 \equiv -1$ (Being Generated).
4. **Separate versus Joint Square-Cube Power-Map Conjugacy (`PowerMapSeparation.claim`)**: For two finite group carriers $S(\mathrm{false})$ and $S(\mathrm{true})$, the proposition $\operatorname{claim}$ asserts that if for every integer $m \in \mathbb{Z}$ there exists a bijection $f_m : S(\mathrm{false}) \simeq S(\mathrm{true})$ satisfying $\forall p,\, f_m(p^m) = (f_m(p))^m$, then there exists a single bijection $f : S(\mathrm{false}) \simeq S(\mathrm{true})$ simultaneously satisfying $\forall p,\, f(p^2) = (f(p))^2 \wedge f(p^3) = (f(p))^3$.
:::

---

## 3.2.2 Exactness and Logarithmic Cost of Prime-Factor Peeling and Prime-Five Irreducibility

We first combine the existence of prime factorizations with the exactness and logarithmic query complexity of prime-factor order stripping.

::: {.theorem #thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost lean="D5/S3/Arith/PrimeFactorization.exists_prime_factorization D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStripping.stripFactors_correct D5/S3/FiniteGroups/Cyclic/VerifiedPrimeFactorStrippingCost.stripFactorsCost_spec" title="Existence of Prime Factorization, Exact Order Peeling, and Logarithmic Power-Test Bound"}
In the modules `PrimeFactorization`, `VerifiedPrimeFactorStripping`, and `VerifiedPrimeFactorStrippingCost`, the following three theorems hold:

1. **Existence of Finite Prime Factorization (`exists_prime_factorization`)**: For every natural number $n > 1$, there exists a finite list $l \in \operatorname{List}\,\mathbb{N}$ all of whose elements are prime and whose product equals $n$:
   $$
   \forall n > 1, \quad \exists l \in \operatorname{List}\,\mathbb{N}, \qquad (\forall p \in l,\; \operatorname{Nat.Prime}\,p) \;\wedge\; l.\operatorname{prod} = n.
   $$
2. **Exact Order Certification by Prime-Factor Peeling (`stripFactors_correct`)**: In a monoid $G$ with decidable equality, if $m > 0$ satisfies $x^m = 1$ and $P \in \operatorname{List}\,\mathbb{N}$ contains every prime divisor of $m$ ($\forall p,\, p.\operatorname{Prime} \to p \mid m \to p \in P$), then $M := \operatorname{stripFactors}(x, P, m)$ equals the exact order of $x$:
   $$
   0 < M \;\wedge\; M \mid m \;\wedge\; x^M = 1 \;\wedge\; M = \operatorname{orderOf}(x).
   $$
3. **Logarithmic Bound on Power-Equality Tests (`stripFactorsCost_spec`)**: For any $x \in G$, list $P \in \operatorname{List}\,\mathbb{N}$, and exponent $m \in \mathbb{N}$, let $\operatorname{result} := \operatorname{stripFactorsCost}(x, P, m)$. Then its first component equals $\operatorname{stripFactors}(x, P, m)$ and its second component (the total number of power-equality tests) is at most the list length plus $\lfloor\log_2 m\rfloor$:
   $$
   \operatorname{result}.1 = \operatorname{stripFactors}(x, P, m) \;\wedge\; \operatorname{result}.2 \le P.\operatorname{length} + \operatorname{Nat.log}\,2\,m.
   $$
:::

::: {.proof}
Clause (1) (`exists_prime_factorization`) witnesses $l = n.\operatorname{primeFactorsList}$ and applies `Nat.prime_of_mem_primeFactorsList` and `Nat.prod_primeFactorsList`. For clause (2) (`stripFactors_correct`), strong induction on `stripFactor` and `stripFactors` shows that $M \mid m$ and $x^M = 1$ (so $\operatorname{orderOf}(x) \mid M$), while no prime $p \in P$ divides the quotient $M / \operatorname{orderOf}(x)$; since $P$ contains all prime divisors of $m$, the quotient has no prime divisors and must equal $1$, giving $M = \operatorname{orderOf}(x)$. For clause (3) (`stripFactorsCost_spec`), the key lemma `stripFactorCost_budget` proves the telescoping potential inequality
$$
\bigl(\operatorname{stripFactorCost}(x, p, m)\bigr).2 + \operatorname{Nat.log}\,2\,\bigl(\operatorname{stripFactorCost}(x, p, m)\bigr).1 \;\le\; 1 + \operatorname{Nat.log}\,2\,m,
$$
because every successful division by $p \ge 2$ reduces $m$ to at most $m/2$ (decreasing $\operatorname{Nat.log}\,2\,m$ by at least $1$), while the single unsuccessful test that terminates the pass adds at most $1$. Telescoping this potential across the fold over $P$ (`stripFactorsCost_count_fold`) yields $\operatorname{result}.2 \le P.\operatorname{length} + \operatorname{Nat.log}\,2\,m$. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost] immediately highlights the **irreducibility of prime order $p = 5$**: for any period $m = 5$, the prime divisor list is the singleton $P = [5]$ ($|P| = 1$). For every non-trivial Five-Phase shift $g_u$ ($u \in \{1, 2, 3, 4\}$), a **single** power test $(g_u)^{5/5} = g_u^1 \neq \mathrm{id}$ halts the recursion and certifies $\operatorname{orderOf}(g_u) = 5$ in one step.

---

## 3.2.3 Repeated Dyadic Halving and the Power-Map Separation Theorem

When a composite cycle contains even factors (such as the Ten Heavenly Stems $m = 10$, the Twelve Earthly Branches $m = 12$, or the Sexagenary Cycle $m = 60$), the prime factor $p = 2$ plays a privileged role governing half-period polarity involutions. At the same time, when comparing power maps of different exponents (such as the square map $p \mapsto p^2$ and the cube map $p \mapsto p^3$), we must establish the exact boundary between individual and simultaneous conjugacy.

::: {.theorem #thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation lean="D5/S3/FiniteGroups/Cyclic/VerifiedMultipleHalving.stripTwos_correct D5/S3/FiniteGroups/PowerMaps/PowerMapSeparation.result" title="Odd-Quotient Invariance of Dyadic Halving and Separation of Joint Square-Cube Power-Map Conjugacy"}
In the modules `VerifiedMultipleHalving` and `PowerMapSeparation`, the following two theorems hold:

1. **Odd-Quotient and Half-Power Preservation under Dyadic Halving (`stripTwos_correct`)**: In a monoid $G$ with decidable equality, let $m > 0$ satisfy $x^m = 1$ and set $M := \operatorname{stripTwos}(x, m)$. Then $M$ is a positive divisor of $m$ with $x^M = 1$, $m = 2^k M$ for some $k \in \mathbb{N}$, the quotient $M / \operatorname{orderOf}(x)$ is odd, and $M$ preserves both the parity of $\operatorname{orderOf}(x)$ and the half-order power when $\operatorname{orderOf}(x)$ is even:
   $$
   \begin{aligned}
   &0 < M \;\wedge\; M \mid m \;\wedge\; x^M = 1 \;\wedge\; (\exists k \in \mathbb{N},\; m = 2^k M) \;\wedge\; \operatorname{Odd}\bigl(M / \operatorname{orderOf}(x)\bigr) \\
   &\quad\wedge\; \Bigl(\operatorname{Even}\bigl(\operatorname{orderOf}(x)\bigr) \longrightarrow \operatorname{Even}(M) \;\wedge\; x^{M/2} = x^{\operatorname{orderOf}(x)/2}\Bigr) \\
   &\quad\wedge\; \Bigl(\operatorname{Odd}\bigl(\operatorname{orderOf}(x)\bigr) \longrightarrow \operatorname{Odd}(M)\Bigr).
   \end{aligned}
   $$
2. **Separation of Individual Power-Map Conjugacy from Joint Square-Cube Conjugacy (`PowerMapSeparation.result`)**: For the two explicit finite groups $S(\mathrm{false})$ and $S(\mathrm{true})$ of cardinality $4374 = 2 \times 3^7$, even though for every integer $m \in \mathbb{Z}$ the individual $m$-th power maps $p \mapsto p^m$ are conjugate via some bijection $f_m : S(\mathrm{false}) \simeq S(\mathrm{true})$, no single bijection simultaneously conjugates both the square map $p \mapsto p^2$ and the cube map $p \mapsto p^3$:
   $$
   \neg\,\operatorname{claim} \quad \Bigl(\forall m \in \mathbb{Z},\; \exists f_m : S(\mathrm{false}) \simeq S(\mathrm{true}),\; \forall p,\, f_m(p^m) = f_m(p)^m, \;\text{yet }\neg\exists f,\; \forall p,\, f(p^2)=f(p)^2 \wedge f(p^3)=f(p)^3\Bigr).
   $$
:::

::: {.proof}
For clause (1) (`stripTwos_correct`), strong induction on $m$ shows that $m = 2^k M$ and $x^M = 1$; at termination, either $M$ is odd or $x^{M/2} \neq 1$, which implies that $2 \nmid (M / \operatorname{orderOf}(x))$ (otherwise $M/2$ would remain a multiple of $\operatorname{orderOf}(x)$, forcing $x^{M/2} = 1$), so $M / \operatorname{orderOf}(x) = 2t + 1$ is odd. When $\operatorname{orderOf}(x)$ is even, $M = \operatorname{orderOf}(x)(2t+1)$ is even and $M/2 = \operatorname{orderOf}(x)\cdot t + \operatorname{orderOf}(x)/2$, giving $x^{M/2} = (x^{\operatorname{orderOf}(x)})^t x^{\operatorname{orderOf}(x)/2} = x^{\operatorname{orderOf}(x)/2}$; when $\operatorname{orderOf}(x)$ is odd, $M$ is a product of two odd numbers and hence odd. For clause (2) (`PowerMapSeparation.result`), the two 4374-element group structures $S(\mathrm{false})$ and $S(\mathrm{true})$ on $\mathbb{Z}_3^4 \times \mathbb{Z}_{54}$ are shown to have conjugate $m$-th power maps for each individual $m \in \mathbb{Z}$ (`separate_powers`), but the joint square-cube neighborhood invariant `powerNeighborhoodClass` at the base involution has strictly different cardinalities in the two groups (`class_zero_card` versus `class_one_card`), refuting the existence of any joint square-cube intertwining bijection. The full proof is checked by the Lean kernel.
:::

Theorem [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation] delivers two fundamental insights:

- By clause (1) (`stripTwos_correct`), whenever a fivefold cycle ($\operatorname{orderOf}(x) = 5$, odd) is embedded inside an even composite calendar period $m = 2^k M_0$ with $M_0$ odd (such as $m = 10 = 2 \cdot 5$ or $m = 60 = 2^2 \cdot 15$), `stripTwos` strips away the entire dyadic factor $2^k$ and leaves an odd exponent $M$, cleanly separating the binary Yin-Yang polarity layer from the odd-prime Five-Phase core.
- By clause (2) (`PowerMapSeparation.result`), the fact that a single automorphism $A_v \in \operatorname{Aut}(\mathbb{Z}/5\mathbb{Z})$ simultaneously intertwines all power maps on $\mathbb{Z}/5\mathbb{Z}$ is a consequence of abelian cyclic structure; in non-abelian finite groups, the square map (stride-2 analog) and cube map (stride-3 analog) develop joint topological invariants that obstruct simultaneous conjugacy.

::: {.viz src="wuxing-cycle" preset="half" height="500"}
Dyadic halving. In $\mathbb{Z}/60\mathbb{Z}$ take $x = 6$, of order $10$: $30 \cdot 6 \equiv 0$, so $60 \to 30$; $15 \cdot 6 \equiv 30 \neq 0$, so `stripTwos` stops at $M_2 = 30$. Then $30 / 10 = 3$ is odd and $15 \cdot 6 \equiv 5 \cdot 6 \equiv 30$: when the order is even, the half-period power survives, as clause (1) states. For the five-phase element $x = 12$, of order $5$, halving stops at the odd number $15$.
:::

---

## 3.2.4 Worked Example: Prime-Factor Peeling Traces on $\mathbb{Z}/5\mathbb{Z}$ and $\mathbb{Z}/60\mathbb{Z}$ and Shift Power Separation

We now trace `stripTwos` and `stripFactorsCost` explicitly on elements of $\mathbb{Z}/60\mathbb{Z}$ (including its embedded $\mathbb{Z}/5\mathbb{Z}$ subgroup) and tabulate the invariants that separate the four non-trivial shift powers $+1, +2, +3, +4$ on $\mathbb{Z}/5\mathbb{Z}$.

::: {.example #ex-xuan-ch03-s02-peeling-z5-vs-z60-and-power-shifts title="Execution Trace of stripTwos and stripFactorsCost on Z/60Z and Separation Invariants of the Four Shifts on Z/5Z (NUM)"}
1. **Hand Trace of `stripTwos` and `stripFactorsCost` on $\mathbb{Z}/60\mathbb{Z}$**:
   In additive notation on $\mathbb{Z}/60\mathbb{Z}$, the multiplicative power $x^d$ is $d \cdot x \pmod{60}$ and the identity is $0 \pmod{60}$. Take the returning period $m = 60 = 2^2 \times 3 \times 5$ and prime list $P = [2, 3, 5]$ ($|P| = 3$, with theoretical power-test budget $|P| + \lfloor\log_2 60\rfloor = 3 + 5 = 8$):

| Element $x \in \mathbb{Z}/60\mathbb{Z}$ | `stripTwos` Dyadic Halving Trace | Odd-Quotient Exponent $M_2$ | After Peeling $p=3$: $M_3$ | After Peeling $p=5$: Exact Order $M_5 = \operatorname{orderOf}(x)$ | Total Power Tests $C$ (Bound $\le 8$) |
| :---: | :--- | :---: | :---: | :---: | :---: |
| **$x = 12$ (Pure $\mathbb{Z}/5\mathbb{Z}$ generator)** | $60 \xrightarrow{30\cdot 12\equiv 0} 30 \xrightarrow{15\cdot 12\equiv 0} 15$ (halts: $15$ odd) | $15$ (odd) | $15 \xrightarrow{5\cdot 12\equiv 0} 5 \xrightarrow{3\nmid 5} 5$ | $5 \xrightarrow{1\cdot 12\neq 0\text{ halt}} \mathbf{5}$ | $2 + 1 + 1 = \mathbf{4} \le 8$ ✓ |
| **$x = 6$ ($\mathbb{Z}/10\mathbb{Z}$ Stem generator)** | $60 \xrightarrow{30\cdot 6\equiv 0} 30 \xrightarrow{15\cdot 6\equiv 30\neq 0\text{ halt}} 30$ | $30$ (even; half-power $30$) | $30 \xrightarrow{10\cdot 6\equiv 0} 10 \xrightarrow{3\nmid 10} 10$ | $10 \xrightarrow{2\cdot 6\equiv 12\neq 0\text{ halt}} \mathbf{10}$ | $2 + 1 + 1 = \mathbf{4} \le 8$ ✓ |
| **$x = 5$ ($\mathbb{Z}/12\mathbb{Z}$ Branch generator)** | $60 \xrightarrow{30\cdot 5\equiv 30\neq 0\text{ halt}} 60$ | $60$ (even; half-power $30$) | $60 \xrightarrow{20\cdot 5\equiv 40\neq 0\text{ halt}} 60$ | $60 \xrightarrow{12\cdot 5\equiv 0} 12 \xrightarrow{5\nmid 12} \mathbf{12}$ | $1 + 1 + 1 = \mathbf{3} \le 8$ ✓ |
| **$x = 1$ ($\mathbb{Z}/60\mathbb{Z}$ Jiazi generator)** | $60 \xrightarrow{30\cdot 1\equiv 30\neq 0\text{ halt}} 60$ | $60$ (even; half-power $30$) | $60 \xrightarrow{20\cdot 1\equiv 20\neq 0\text{ halt}} 60$ | $60 \xrightarrow{12\cdot 1\equiv 12\neq 0\text{ halt}} \mathbf{60}$ | $1 + 1 + 1 = \mathbf{3} \le 8$ ✓ |

   Verifying [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation], clause (1): for $x = 6$ (whose true order $\operatorname{orderOf}(6) = 10$ is even), `stripTwos` outputs $M_2 = 30$ (even) with odd quotient $M_2 / 10 = 3$, and the reduced half-exponent power $(M_2/2) \cdot 6 = 15 \times 6 = 90 \equiv 30 \pmod{60}$ coincides with the true half-order power $(10/2) \cdot 6 = 30 \pmod{60}$ (the unique order-two polarity involution in $\mathbb{Z}/60\mathbb{Z}$). For the pure Five-Phase generator $x = 12$ (whose true order $\operatorname{orderOf}(12) = 5$ is odd), `stripTwos` strips all factors of $2$ and outputs the odd integer $M_2 = 15$.

2. **Algebraic Separation of the Four Non-Trivial Shift Powers ($+1, +2, +3, +4$) on $\mathbb{Z}/5\mathbb{Z}$**:
   Although $g_1(+1)$, $g_2(+2)$, $g_3(+3)$, and $g_4(+4)$ share the same abstract order $\operatorname{orderOf}(g_u) = 5$, they are completely separated by two algebraic invariants relative to the canonical generation cycle $g_1$:

   - **Discrete Logarithm (Relative Power Exponent) Separation**: By [@thm-xuan-ch03-s01-cyclic-generator-order-and-card], clause (1), every shift is a unique power $g_u = g_1^u$ ($u \in \{1, 2, 3, 4\}$). Acting once on the origin $0$ (Wood) yields $g_u(0) = u \in \{1(\text{Fire}), 2(\text{Earth}), 3(\text{Metal}), 4(\text{Water})\}$, separating all four shifts in a single step.
   - **Undirected Chord Spectrum and Directed Chirality Separation**: Pairing each shift with its inverse separates the generation pair $\{g_1, g_4 = g_1^{-1}\}$ (on the base eigenvector of $g_1$, with eigenvalue $\omega = e^{2\pi i/5}$, its symmetrized operator $g_1 + g_1^{-1}$ takes the value $2\cos(2\pi/5) = \frac{\sqrt{5}-1}{2} > 0$, outer pentagon edges) from the overcoming pair $\{g_2, g_3 = g_2^{-1}\}$ (whose symmetrized operator $g_2 + g_2^{-1}$ takes the value $2\cos(4\pi/5) = -\frac{\sqrt{5}+1}{2} < 0$, inner pentagram chords), while the sign of the imaginary Fourier component $\sin(2\pi u / 5)$ separates forward shifts ($u \in \{1, 2\}$) from backward shifts ($u \in \{3, 4\}$).
:::

::: {.viz src="wuxing-cycle" preset="peel" height="500"}
The test record of prime-factor stripping for $x = 12$, $m = 60$, $P = [2, 3, 5]$. By the definition of `stripFactorCost`, a power test is made only when $p$ divides the current $m$: $p = 2$ makes two tests ($60 \to 30 \to 15$) and stops because $2 \nmid 15$; $p = 3$ makes one ($5 \cdot 12 \equiv 0$, $15 \to 5$) and stops because $3 \nmid 5$; $p = 5$ makes one ($1 \cdot 12 \not\equiv 0$, so $m$ stays $5$). That is $2 + 1 + 1 = 4$ tests, giving the order $5$ within the bound $8$. The page makes the same count for all $60$ elements of $\mathbb{Z}/60\mathbb{Z}$, and every count is $3$ or $4$.
:::

To summarize the contrast between abelian prime cycles and general non-abelian finite groups, we tabulate the invariants of the four shift powers on $\mathbb{Z}/5\mathbb{Z}$ alongside the order-$4374$ separation phenomenon:

| Shift Power $g_u = g_1^u$ | Additive Stride $u \in (\mathbb{Z}/5\mathbb{Z})^\times$ | Real Spectrum $2\cos(2\pi u/5)$ | Chirality Sign $\operatorname{sgn}\sin(2\pi u/5)$ | Conjugating Automorphism $A_u(x) = ux \bmod 5$ | Joint Conjugacy Behavior in Non-Abelian Groups (Order $4374$) |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **$g_1$ (Generating)** | $+1 \equiv 1$ | $\varphi - 1 > 0$ (outer pentagon) | $+1$ (forward) | $A_1(x) = x$ (identity) | Base power $p \mapsto p^1$ (identity map) |
| **$g_2$ (Overcoming)** | $+2 \equiv 2$ | $-\varphi < 0$ (inner pentagram) | $+1$ (forward) | $A_2(x) = 2x$ (order $4$) | Square map $p \mapsto p^2$ separately conjugate (`separate_powers 2`) |
| **$g_3$ (Being Overcome)** | $+3 \equiv -2$ | $-\varphi < 0$ (inner pentagram) | $-1$ (reverse) | $A_3(x) = 3x$ (order $4$) | Cube map $p \mapsto p^3$ separately conjugate, **joint conjugacy with $p^2$ fails** |
| **$g_4$ (Being Generated)** | $+4 \equiv -1$ | $\varphi - 1 > 0$ (outer pentagon) | $-1$ (reverse) | $A_4(x) = 4x$ (order $2$) | Inversion $p \mapsto p^{-1}$ coupled to order-two involution fixed points |

As the table makes clear, on $\mathbb{Z}/5\mathbb{Z}$ the real eigenvalue pair $2\cos(2\pi u/5) \in \{\varphi - 1, -\varphi\}$ first separates the undirected generation pentagon from the undirected overcoming pentagram, while the chirality sign $\operatorname{sgn}\sin(2\pi u/5) \in \{+1, -1\}$ separates forward from reverse orientation within each undirected graph.

---

::: {.remark #rem-xuan-ch03-s02-prime-five-simplicity-and-shift-distinction title="Mathematical Note: Simplicity of Prime-Order Cyclic Groups and the Boundary of Power-Map Extrapolation"}
The formal results of this section establish both the positive strength and the outer boundary of Five-Phase cyclic algebra:

1. **Positive Direction (Atomicity of the Prime Cyclic Simple Group $\mathbb{Z}/5\mathbb{Z}$)**: In the classification of finite groups, the prime-order cyclic group $\mathbb{Z}/p\mathbb{Z}$ ($p = 5$) is an abelian simple group possessing no non-trivial proper subgroups. Theorems [@thm-xuan-ch03-s02-prime-factor-peeling-and-logarithmic-cost] and [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation], clause (1), guarantee that whenever a fivefold cycle is embedded in a larger composite cycle $m$, dyadic halving `stripTwos` and prime-factor peeling `stripFactors` strip away every composite factor in logarithmic time, isolating the indivisible order-five core.
2. **Negative Direction (Boundary Against Extrapolating Power-Map Conjugacy)**: On $\mathbb{Z}/5\mathbb{Z}$, generation ($g^1$), overcoming ($g^2$), reverse overcoming ($g^3$), and reverse generation ($g^4$) are intertwined by automorphisms because $\mathbb{Z}/5\mathbb{Z}$ is abelian and cyclic. Theorem [@thm-xuan-ch03-s02-dyadic-halving-and-power-map-separation], clause (2) (`PowerMapSeparation.result`), proves via an explicit order-$4374$ counterexample that in general finite groups, even when every individual $m$-th power map $p \mapsto p^m$ is conjugate between two systems, the square map $p \mapsto p^2$ and the cube map $p \mapsto p^3$ need not be jointly conjugate under any single isomorphism.

This formal boundary prevents the unwarranted extrapolation of one-dimensional cyclic power-map identities to higher-dimensional non-abelian state spaces. Having completed our algebraic analysis of the Five Phases in Chapter 3, we turn in [Chapter 4](ch04-sexagenary-periods-and-residues.md) to coupling the doubled Five-Phase cycle (the Ten Heavenly Stems $\mathbb{Z}/10\mathbb{Z}$) with the Twelve Earthly Branches $\mathbb{Z}/12\mathbb{Z}$ in the sexagenary calendar and Chinese Remainder erasure coding.
:::
