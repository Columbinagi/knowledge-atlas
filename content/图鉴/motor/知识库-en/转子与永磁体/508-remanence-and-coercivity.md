## 508. Remanence and Coercivity

- id: `remanence-and-coercivity`
- 主题: `t5`

### 你可能会说

> Evaluating a magnet always involves Br and Hc — what does each quantity mean, and why are they called the magnet's "two legs"?

### 是什么
Remanence Br is the flux density a magnet keeps by itself after the external field is removed (how strong its field is), while coercivity Hc is the reverse field needed to erase it (how well it resists demagnetization) — the two are independently tunable and together define the magnet's behavior.

### 别名
Residual induction and coercive force、Br/Hcj、Two magnetization parameters、The magnet's two legs

### 正文分点
#### Br: how strong the field is
Magnetize to saturation, remove the external field, and the flux density left inside is the remanence Br, in tesla (T). Picture it as "how firmly it attracts" — Br decides how much flux the same core can carry and the base torque the motor makes. Its value comes from the material: main-phase volume fraction, grain orientation, sintered density and oxygen content all matter, and a few percent spread between batches of one grade is normal (typical values, varying with the maker's process). Magnitudes: ferrite about 0.4 T, NdFeB 1.1–1.4 T, SmCo around 1.0 T — that gap is the numerical basis for "several times the volume at the same torque" (volume account in [[energy-product-bhmax|Energy Product]]).
Br falls reversibly with temperature, typically about −0.1 %/℃ for NdFeB (follow the vendor data): it drops on heating and returns on cooling, so this is not a failure (see [[temperature-effects-on-magnets|Temperature Effects on Magnets]]). In measurement, Br is where the demag curve meets the vertical axis, taken per GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties" on a closed-circuit permeameter or equivalent.

#### Hc: how well it resists erasure
To "wipe out" the magnet's magnetism you apply a reverse field; the field that just erases it is the coercivity, in kA/m. A magnet has two coercivities — do not mix them:
- Hcb (normal coercivity): the reverse field at which flux density B falls to zero on the demag curve.
- Hcj (intrinsic coercivity): the reverse field at which intrinsic magnetization J falls to zero.
In SI, J = B − μ0H (μ0 is the vacuum permeability), so the intrinsic curve lies outside the B curve and Hcj is always numerically larger than Hcb; heat-class tiers and the "minimum Hcj" column of a datasheet both use the latter. Picture Hc as "how hard a punch it survives" — running motors pull the rotor field backward with armature current, and higher Hcj withstands it.
Magnitudes: GB/T 13560-2017 "Sintered Neodymium-Iron-Boron Permanent Magnet Materials" requires intrinsic coercivity across its sintered NdFeB series from roughly 875 to 2786 kA/m (the standard's coverage; exact tiers per the text); Hcb for NdFeB commonly sits around 800–900 kA/m (typical values, varying by grade). Ferrite coercivity is only a fraction of NdFeB's — the material reason why "cheap ferrite goes soft all over once demagnetized".

#### The legs are independent
A "strong" magnet is not automatically "stable": high Br with low Hcj gives a strong field that fears pulling; low Br with high Hcj gives a weak field that endures abuse. The two can be tuned separately in the material: raising Hcj needs heavy rare earths (Dy, Tb) or grain-boundary diffusion, at the cost of slightly lower Br and higher price; raising Br needs more main-phase volume and better orientation, at the cost of squeezed Hcj and heat headroom. "Both at maximum in one magnet" is impossible at material level, so selection is really budget allocation between the two legs.
The letter suffix of a grade family (SH/UH) essentially raises Hcj — within one number tier, a higher heat class means higher Hcj and slightly lower Br (reading in [[magnet-grade-families|Magnet Grade Families]]). Both legs must clear their own bar.

#### Reading a datasheet: four numbers, two columns
A magnet datasheet usually lists four numbers: Br, Hcb, Hcj and (BH)max, each with a "typical" and a "minimum" column. Acceptance uses the minimum (against the grade floor in GB/T 13560-2017); design margin uses the typical, discounted for batch spread — mixing the two columns is a common drawing-review error.
Example: a 42SH-tier datasheet typically shows Br around 1.3 T and a minimum Hcj around 1592 kA/m (illustrative common tier; exact values per the vendor datasheet and standard text). The two numbers own different segments: Br sets cold torque, Hcj sets how much reverse field the hot magnet survives. Selecting on Br alone checks only one leg.

#### This is the "ID card"
The next cards put the two quantities on one picture: the demag curve (second quadrant) has reverse H on the axis and Br at its starting height, and both the working point and the knee sit on it (see [[demag-curve-working-point|Demagnetization Curve and Working Point]]) — read the curve and Br/Hc turn from two numbers into one picture. Further on, (BH)max is the volume metric combining the two (see [[energy-product-bhmax|Energy Product]]).

#### Failure and field criteria
Insufficient Br and insufficient Hcj are two different diseases with different symptoms and tests:
- Insufficient Hcj (demagnetization): after hot running, heavy braking current or a short circuit, part of the magnet is pushed past the knee. Symptoms: unbalanced three-phase no-load back-EMF, torque ripple and more vibration, with no recovery on cooling. Criteria: the cold back-EMF is still unbalanced; a gauss-meter sweep shows individual poles clearly below their neighbours; or Hcj re-measured per GB/T 3217-2013 falls below the grade floor in GB/T 13560-2017 — any one of the three confirms demagnetization.
- Insufficient Br (not demagnetization): whole-machine back-EMF is low but three phases balance, torque per amp is low and efficiency drops. Possible causes: a low grade, incomplete magnetization, or a negative thickness deviation. Criterion: balanced phases plus a proportional overall shortfall points to Br or dimensions, not local demag — the first cut between "demagnetized" and "weak as delivered".
- Reversible temperature loss: drops when hot, recovers on cooling, treated as reversible and not a failure (see [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).

#### How to use the standard clauses
GB/T 3217-2013 rules measurement: the test methods for Br, Hcb, Hcj and (BH)max all live there, and both incoming verification and failure diagnosis rely on its data. GB/T 13560-2017 rules grades and tier floors: a measured number only means something once mapped back to a grade tier. Together they answer "is this magnet the grade it claims, and how much is left after demag" — Br alone is not enough; Hcj must be measured and mapped.

Boundary: this card covers only what Br and Hc mean, why they can be chosen separately, and how to use the two numbers for field judgement; how the curve is drawn and where the working point sits belong to [[demag-curve-working-point]], the volume metric combining both to [[energy-product-bhmax]], and the quantitative effect of temperature to [[temperature-effects-on-magnets]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Second-quadrant demagnetization curve (curve view): vertical axis is flux density B, horizontal axis is reverse field H; the curve starts at Br (remanence) on the vertical axis and ends at Hc (coercivity) on the horizontal axis, the two ends setting field strength and demag resistance">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="70" y1="180" x2="366" y2="180" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="70" y1="180" x2="70" y2="42" stroke="var(--border)" stroke-width="1.6"/>
    <path d="M70 32 L66 41 L74 41 Z" fill="var(--text-3)"/>
    <path d="M374 180 L365 176 L365 184 Z" fill="var(--text-3)"/>
    <text x="44" y="38" font-size="12" text-anchor="middle" fill="var(--text-2)">B ↑</text>
    <text x="330" y="170" font-size="12" text-anchor="middle" fill="var(--text-2)">Reverse H →</text>
    <path d="M70 55 C130 58 185 95 250 180" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <circle cx="70" cy="55" r="4" fill="var(--orange)"/>
    <circle cx="250" cy="180" r="4" fill="var(--orange)"/>
    <text x="110" y="42" font-size="13" text-anchor="middle" fill="var(--text-2)">Br (remanence)</text>
    <line x1="96" y1="46" x2="73.5" y2="53.5" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="250" y="210" font-size="13" text-anchor="middle" fill="var(--text-2)">Hc (coercivity)</text>
    <line x1="250" y1="192" x2="250" y2="184" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="232" y="96" font-size="12" text-anchor="middle" fill="var(--text-3)">Demag curve</text>
    <line x1="230" y1="101" x2="194" y2="116" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
The curve starts at Br and lands at Hc — two ends, two jobs.

### 使用场景
**什么时候用**
- Reading the Br/Hcj columns of a magnet datasheet to compare candidates
- Starting demag-risk analysis from Hcj versus working temperature
- Explaining magnet parameters to non-EM colleagues

**什么时候不用**
- The actual flux in a motor — the demag-curve and working-point card
- Grade tier selection — the grade-families card
- How the rotor circuit runs — the structure cards

### 主线位置
当前: 3
标题: 拆解部件
说明: The two basic quantities: the line between strength and toughness

1. Keep Br —— flux density kept after field removal, sets field strength
2. Keep Hc —— reverse field to erase it, split into Hcb and Hcj
3. Keep independence —— strong and stable are chosen separately
4. Into the curve —— the second quadrant joins the two into one picture

### 容易混淆
- vs **Field strength H (t2)**：H in electromagnetics is a general field quantity; Hc here is a material constant (the erase threshold) — same letter, different meaning.
- vs **Energy product**：the energy product is a "product-type" figure combining Br and Hc; Br/Hc are its raw materials — legs first, product second.
- vs **Hcb vs Hcj**：Hcb is where B hits zero on the curve, Hcj where intrinsic magnetization does — Hcj is numerically larger and heat classes are rated on it.

### 选择题
Magnet A has high Br but modest Hcj; magnet B has slightly lower Br but very high Hcj. A motor that frequently does high-current braking (strong reverse fields) fits which magnet?
- A. A, for more torque
- B. B, for demag margin
- C. Either, no difference
- D. Both at once
答案: B
解析: Braking currents pull the magnet backward; insufficient Hcj pushes toward the knee and demagnetizes — B trades a slice of field for demag endurance, the right trade for this duty.

### 接下来学什么
- [[demag-curve-working-point]] —— join Br/Hc into a curve and find the working point
- [[energy-product-bhmax]] —— the volume metric combining the two legs

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1