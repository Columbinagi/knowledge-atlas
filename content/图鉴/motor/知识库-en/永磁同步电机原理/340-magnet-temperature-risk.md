## 340. Magnet Temperature Risk

- id: `magnet-temperature-risk`
- 主题: `t3`

### 你可能会说

> A hot magnet "loses its punch", then recovers when it cools; but sometimes after a hot spell it never comes back. Where exactly is that line?

### 是什么
Start with two small experiments. Heat a piece of NdFeB to 120°C and try to pick up an iron plate: the pull is clearly weaker; remove the heat and let it cool, and the pull returns — reversible loss. Take another piece, hold a strong magnet's like pole against it at the same high temperature for a while, then remove it and cool: the pull never returns — irreversible demagnetization. Both depend on temperature, but one recovers and one leaves a permanent scar; a PMSM's performance floor and safety boundary are drawn on this line.

Remanence is written Br (the flux density the magnet can deliver in its own circuit, in teslas, T); intrinsic coercivity is written Hcj (the magnet's resistance to reverse demagnetizing field, in kiloamperes per metre, kA/m). Both fall with temperature, and Hcj falls faster.

### 别名
Magnet thermal risk、Temperature coefficients、Thermal demag、Hot demagnetization

### 正文分点

#### The reversible layer: temperature coefficients
NdFeB's Br coefficient is about −0.1 percent per kelvin and Hcj about −0.5 percent (typical values, varying with grade): from 20°C to 120°C, Br drops roughly a tenth, and flux linkage, torque constant and back-EMF constant shrink with it. Torque and efficiency sag, but cooling restores them. Design re-rates the performance floor at the maximum working temperature, not at the room-temperature datasheet value.

The three quantities form one chain: Br sets the flux linkage ψf (Wb), ψf sets the back-EMF constant Ke (V/krpm) and the torque constant Kt (N·m/A), and Kt decides how much current a given torque costs. Heat the magnet and the controller sees three changes at once: less torque per ampere, less back-EMF per rpm, and more current per unit torque. The last one pushes copper loss up, which heats the magnet further — the temperature path and the loss path interlock here.

#### A worked example: from 20 °C to 150 °C
Take Br(20°C) = 1.2 T, α(Br) = −0.12 percent per kelvin, magnet working temperature 150°C (typical values, varying with grade):

Br(150°C) = 1.2 × [1 − 0.0012 × (150−20)] = 1.2 × 0.844 ≈ 1.01 T, about 15.6 percent below the cold value.

With room-temperature Ke = 20 V/krpm and Kt = 0.10 N·m/A, the same ratio gives 16.9 V/krpm and 0.0844 N·m/A. Two consequences: at the same current, torque falls 15.6 percent; to hold the same torque, current must be multiplied by 1/0.844 ≈ 1.185, i.e. up about 18.5 percent, and copper loss rises about 40 percent with the square. The lower back-EMF also lets the same DC bus reach a higher speed (base speed rises inversely with Ke), so a hot magnet means "better top speed, worse low-speed torque" — not a controller change but a magnet change.

Now the demagnetization side: Hcj(20°C) = 1600 kA/m, α(Hcj) ≈ −0.55 percent per kelvin, so Hcj(150°C) = 1600 × [1 − 0.0055 × 130] ≈ 1600 × 0.285 ≈ 456 kA/m, only 29 percent of the room-temperature value. Demagnetization resistance falls far faster than Br — which is why "not enough torque" when hot is merely unpleasant, while "demagnetized" is dangerous.

#### The irreversible layer: the knee
Draw the demag curve: flux density on the vertical axis, reverse field on the horizontal. The curve falls roughly linearly, then turns steeply at a corner called the knee. As temperature rises, the whole curve shifts down and the knee pulls inward. A strong demagnetizing field (large current, short circuit, over-weakening) can now push the working point past the knee, locking domains in reverse — after cooling the output never returns. Irreversible demag is a joint temperature-and-current accident, never a temperature-only event.

The example makes it concrete: at 150°C Hcj is only 456 kA/m, so a demagnetizing field that looked comfortably small against the room-temperature 1600 kA/m may already be at the knee. Passing the room-temperature check and failing hot is the classic misjudgment of thermal demagnetization.

#### Grades and margins
GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets classifies sintered NdFeB by intrinsic coercivity into seven classes: N, M, H, SH, UH, EH and TH. More importantly it defines the "maximum operating temperature" parameter: for a thermally demagnetized L/D = 0.7 cylindrical magnet sample, saturated and then heated in open circuit from room temperature to a constant holding temperature for 2 h and cooled back, the highest holding temperature at which the open-circuit irreversible flux loss reaches 5 percent. Two things follow:

First, "rated 150°C" really means "irreversible loss stays within 5 percent up to 150°C", not "150°C is absolutely safe"; second, 5 percent is the standard's own criterion, so it can serve directly as the field ruler for demagnetization. The value for each grade is in the standard's parameter tables.

In engineering, choose the family by "maximum ambient plus temperature rise" and leave "knee clearance" at the working point; that clearance must be rechecked at temperature, not carried over from room temperature. The systematic method is in [[magnet-grade-families|Magnet Grade Families]] and [[magnet-selection-in-design|Magnet Selection]].

#### How the demag curve is measured, and how the field judges it
The demag curve itself is measured per GB/T 3217-2013 Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties: the second-quadrant curve is measured at several temperatures, the knee and Hcj are read off the curve, and the temperature coefficients are back-calculated from two temperature points. That is the type-test and incoming-inspection basis; the field has no such facility.

The field substitute is back-EMF: GB/T 22669-2008 Test Procedures for Three-Phase Permanent Magnet Synchronous Machines (§6, no-load test) specifies the no-load test, and at a given speed the no-load back-EMF is proportional to ψf, hence to Br. So: measure no-load back-EMF at the same speed and the same temperature basis before and after the event; a drop above 5 percent is irreversible demagnetization, while a drop matching the temperature-coefficient prediction that recovers on cooling is merely reversible loss. Temperature-rise acceptance is judged separately under GB/T 755-2025 by thermal class (specific limits per the standard text).

#### Two defense lines: temperature and current
Thermal models and temperature sensing (winding temperature, rotor temperature estimated where needed) hold the temperature boundary; current limiting holds the current boundary; only the two stacked make a complete anti-demag design. Where rotor sensing is impractical, estimate magnet temperature from winding temperature plus the magnetic-path thermal resistance.

Draw the line at the magnet's allowed temperature, not the winding's: gap, rotor core and the magnet's own thermal resistance sit in between, so winding-to-magnet usually carries a temperature difference (typical, and highly dependent on the cooling structure). Watching only the winding temperature means measuring upstream with the downstream ruler.

#### Common variants (typology)
The same phrase "magnet temperature risk" lands very differently across magnets and structures. Four types:

1. Temperature-class type: the seven classes N/M/H/SH/UH/EH/TH — further along means higher Hcj and higher temperature capability, at the cost of lower Br and energy product and more heavy rare earth. Selection is a point on the line between "no failure when hot" and "enough punch when cold".
2. Grade-within-class type: within one class there are Br levels (high-energy-product grades versus high-coercivity grades); a high-Br grade gives more energy product but less demag margin, so it suits well-cooled, weakly demagnetizing designs.
3. Magnetic-circuit type: surface-mounted (SPM) magnets face the air gap directly, see strong armature-reaction demagnetizing fields and have a poor heat path — high thermal-demag risk; interior (IPM) magnets sit inside the rotor core, where bridges and flux barriers shunt part of the demagnetizing field and the heat path is better, at the cost of more leakage and stronger field-weakening capability.
4. Cooling-structure type: direct oil cooling of the rotor, frame-only air cooling, and indirect water cooling in between; at the same winding temperature the magnet temperatures can differ by tens of kelvin, a common source of "same grade, different life".

#### Parameter mismatch and failure criteria
1. Reversible loss (normal): no-load back-EMF falls with temperature by the amount α(Br)×Δθ predicts (e.g. 130 K × 0.12 percent/K ≈ 15.6 percent) and recovers completely on cooling back to 20°C.
2. Irreversible demagnetization: after cooling to 20°C, no-load back-EMF at the same speed is more than 5 percent below the pre-event value (GB/T 13560-2017 uses 5 percent open-circuit irreversible loss to define maximum operating temperature, so it is the right order for a field criterion), together with a rise in the current needed for the same torque (about 18.5 percent in the example). Both appearing together settles the diagnosis.
3. Thermal runaway chain: temperature up → Hcj down → demag margin shrinks → more current for the same torque → more copper loss → temperature up again. It shows as a temperature that keeps climbing and a torque capability that falls monotonically and does not recover on load reduction.
4. Over-weakening and short-circuit demag: both push the working point past the knee with current; field weakening is controlled and should recover on release, whereas a short circuit is a transient high current whose checks and three defense lines belong to card 342 [[short-circuit-demag-protection]]. If back-EMF does not recover after a short circuit, that event crossed the knee and left permanent loss.

#### Handing off to neighbouring cards
Card 334 [[pmsm-loss-overview|PMSM Loss Overview]] only splits the four families; this card works only the "magnet changed by temperature" account: the two temperature coefficients, the knee, margin and criteria. Quantitative short-circuit checks belong to 342, grade families and systematic selection to t5's [[magnet-grade-families]] and [[temperature-effects-on-magnets]], magnet manufacturing and grading to t7, rotor structure and heat paths to t6, cooling design to t8.

#### Where the "overstretched rubber band" picture fails
An overstretched rubber band goes slack and may spring back partly when released; a magnet's irreversible loss is domains locked in reverse, which do not unlock on cooling. More importantly, the knee is not a fixed line — it moves with temperature, and a rubber band has no matching "the hotter it is, the easier it breaks" mechanism.

Boundary: this card covers only the two temperature risks to the magnet and why margin must be rated at the maximum temperature; grade families and selection belong to t5 [[magnet-grade-families]], short-circuit demag checks to [[short-circuit-demag-protection]], and magnet manufacturing and grading to t7.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart: two demagnetization curves at 20°C and 120°C — the hot curve shifted down with its knee pulled inward, shrinking the same working point's clearance">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="200" y1="45" x2="200" y2="180" stroke="var(--gray-4)"/>
  <line x1="45" y1="155" x2="370" y2="155" stroke="var(--gray-4)"/>
  <text x="206" y="42" fill="var(--text-2)">Flux density (T)</text>
  <text x="45" y="196" fill="var(--text-2)">Demag field (kA/m)</text>
  <path d="M200 55 L120 110 Q100 124 70 142" fill="none" stroke="var(--green)" stroke-width="2.2"/>
  <path d="M200 82 L140 122 Q122 134 92 146" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
  <line x1="116" y1="58" x2="190" y2="62" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="55" y="58" fill="var(--green)">20°C curve</text>
  <line x1="132" y1="86" x2="190" y2="89" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="55" y="84" fill="var(--orange)">120°C curve</text>
  <line x1="82" y1="132" x2="118" y2="134" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="55" y="132" fill="var(--purple)">Knee</text>
  <circle cx="152" cy="114" r="3.5" fill="var(--red)"/>
  <line x1="210" y1="112" x2="156" y2="114" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="210" y="110" fill="var(--red)">Working point</text>
  </g>
</svg>
```

### 一句话
Two curves: the hot one sits lower and its knee pulls inward.

### 使用场景
**什么时候用**
- Choosing the magnet grade family and re-rating performance at high temperature
- Assessing weakening depth and short-circuit demag safety
- Setting temperature monitoring and current-limit strategies

**什么时候不用**
- Room-temperature small machines with ample current margin — naturally low risk, though margin still applies
- Magnet manufacturing and grading — t7
- Cold performance (Br rises) — the cold state is the performance peak, not the risk

### 主线位置
当前: 2
标题: Grasp the principles
说明: The magnet's thermal account: reversible sag and the irreversible red line, where the safety boundary is set

1. Keep the coefficients —— Br and Hcj fall reversibly with heat
2. Know the knee —— the threshold of irreversible demag
3. Choose the grade —— margin for maximum temperature plus rise
4. Double the defense —— sensing and current limiting stacked

### 容易混淆
- vs **Field weakening (controlled)**：weakening is a vector operation, undone on removal; thermal demag shifts the curve itself — different mechanisms entirely.
- vs **The two coefficients**：Br's coefficient governs output strength, Hcj's governs demag resistance — the latter falls faster and is the danger at heat.
- vs **"Rated for 150°C"**：the grade's rating is a long-term ceiling, not a knee guarantee — working-point checks remain separate.

### 选择题
A magnet at 120°C is demagnetized by a large current, its working point pushed past the knee; after cooling to 20°C its output is?
- A. Fully restored
- B. Partially and permanently lost
- C. Enhanced
- D. Unchanged
答案: B
解析: Passing the knee locks domains in reverse, so the cooled curve never returns to its original place and the output permanently drops — the definition of the temperature-and-current joint accident.

### 接下来学什么
- [[short-circuit-demag-protection]] —— checking the maximum demag-current duty
- [[magnet-grade-families]] —— each temperature family's ability and cost, in t5
- [[temperature-effects-on-magnets]] —— reversible versus irreversible in detail, in t5

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials" (temperature characteristics and irreversible demagnetization): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, Standardization Administration of China, 2017 (seven classes N/M/H/SH/UH/EH/TH by intrinsic coercivity; "maximum operating temperature" defined as the highest holding temperature at which open-circuit irreversible flux loss reaches 5 percent; values per the standard's parameter tables)
- GB/T 3217-2013 Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties, AQSIQ and SAC, 2013 (demagnetization curve and intrinsic coercivity measurement)
- GB/T 22669-2008 Test Procedures for Three-Phase Permanent Magnet Synchronous Machines, AQSIQ and SAC, 2008 (§6 no-load test, the basis for using no-load back-EMF as the field demagnetization criterion)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, SAMR and SAC, 2025 (temperature rise graded by thermal class; specific limits per the standard text)
