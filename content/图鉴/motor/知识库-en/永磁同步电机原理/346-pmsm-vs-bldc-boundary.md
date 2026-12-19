## 346. The PMSM/BLDC Boundary

- id: `pmsm-vs-bldc-boundary`
- 主题: `t3`

### 你可能会说

> Two machines look almost identical when opened up, yet one datasheet calls it PMSM and another calls it BLDC. Where exactly is that line drawn?

### 是什么
Start with an oscilloscope comparison: take two permanent-magnet machines with nearly identical frames and cores, turn the shaft by hand (or back-to-back), and look at the line-to-line back-EMF — one is a smooth sine, the other a trapezoid with 120° flat tops. That is the first clue. Then look at the drive: the sine machine usually runs with sine current and continuous angle feedback, the trapezoid machine with square-wave six-step commutation and Hall sectors. The difference in name is not in the iron but in the "waveform plus drive" electrical convention; in practice there is a continuous spectrum between them. This card covers that naming-and-configuration boundary, not the electromagnetics itself — which is why it closes t3 and gathers the mechanisms the earlier cards built.

Back-EMF (the voltage the winding induces itself when the rotor turns, in volts, V) is the first criterion for this boundary.

### 别名
PMSM/BLDC split、Sine versus trapezoid debate、Synchronous family map、Naming conventions

### 正文分点

#### The first look on the scope
Connect the two machines to a scope and turn the shaft at a steady hand speed: the one with a smooth, near-sine waveform is normally used as a PMSM; the one with 120° flat tops and sloping sides is normally used as a BLDC. This step answers only "what the back-EMF looks like", not "how the drive is configured". How the winding manufactures that waveform is already covered in [[back-emf-waveform-sine-vs-trapezoid]]; this card does not repeat it.

#### One worked example: one body, two sets of electrical constants
Take one permanent-magnet body with ψf = 0.080 Wb and p = 3 (worked example figures) and run it under the two conventions:
- Sine drive (PMSM, defined per peak ampere): Kt = 1.5·p·ψf = 0.36 N·m/A; line back-EMF rms Ke = 128.3·p·ψf ≈ 30.8 V/krpm.
- 120° square-wave drive (BLDC, defined per DC-bus ampere): Kt = 2·p·ψf = 0.48 N·m/A; line back-EMF peak Ke = 209.4·p·ψf ≈ 50.3 V/krpm.
The conversion between the two also differs: sine convention Ke ≈ 85.5 × Kt, square convention Ke ≈ 104.7 × Kt (V/krpm against N·m/A). So "the same machine, 30 % different Kt in two suppliers' datasheets" is not an arithmetic error but a convention difference — align the definitions before comparing, or the selection lands a whole step off.
The cost side: at 120° conduction each phase carries current for only 240° per cycle, so three-phase copper loss is 2·I²·R (I = DC-bus current), against 1.5·I²·R for the sine drive (I = peak). At equal copper loss and equal flux linkage, the square-wave drive's ideal mean torque is about 15.5 % higher (calculated value, harmonics and iron loss ignored); that 15.5 % is BLDC's economic reason to exist — it trades torque ripple for more output in the same volume.

#### The three boundary lines, with magnitudes
First, the back-EMF waveform: sine versus trapezoid. Second, the drive current: sine current (vector control, continuous angle) versus square-wave current (six-step, commutating every 60 electrical degrees). Third, position feedback: continuous high resolution (encoder or resolver) versus sector level (Hall, one sector per 60°).
A feel for the scale: at 3000 r/min with p = 3 the electrical frequency is 150 Hz, so six-step's dominant torque-ripple frequency is six times that, about 900 Hz; the ripple amplitude is typically 5 %–15 % of mean torque (depending on load and on how wide the back-EMF flat top is), while vector control with continuous angle feedback brings it down to 1 %–3 % (typical values). The three lines broadly separate the two product camps' habitual configurations, but each can be offset on its own.

#### Why it is a spectrum
Magnet and winding designs fall between the two: distributed windings with more slots per pole and phase give a more sinusoidal back-EMF; concentrated windings with few slots (say a 12-slot 10-pole fractional-slot combination) switch flux more abruptly per pole and lean trapezoidal. The drive can also be mismatched: "trapezoid machine, sine-driven" pushes commutation ripple down and performs better, "sine machine, square-driven" drops the encoder and the vector maths for lower cost — one body can change its electrical identity. Market naming follows industry habit too: vehicles say traction motor, the tool industry says BLDC, and academic papers prefer PMSM.

#### The practical selection difference, quantified
Mean torque and power density are close (see the 15.5 % convention above); the differences sit in four things:
- Torque ripple: six-step 5 %–15 % against vector 1 %–3 % (typical), the watershed for low-speed crawl and noise.
- Speed range: vector control with continuous angle feedback reaches a speed ratio on the order of 1:1000 (servo typical value); six-step with Hall is typically on the order of 1:100 (fan and pump typical value) — a whole order of magnitude, not a few percent.
- Cost: encoder plus vector maths costs more in BOM and development than Hall plus six-step, most visibly in small-power volume products.
- Low-speed smoothness and positioning: vector control angles the current continuously and can close a position loop; six-step steps in 60° and its positioning accuracy is limited by the sector.
So precision and wide speed range pick the PMSM configuration, cost-sensitive and steady-load applications pick the BLDC configuration — a precision-for-cost trade, not advanced replacing obsolete.

#### Which standards the names land on
There is no single standard clause that draws the PMSM/BLDC line; the standards cover the two naming families separately, and that is exactly the institutional root of the confusion:
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors stands on the "three-phase permanent magnet synchronous motor" family; clause 6.3 open-circuit back-EMF and clause 12 pull-out torque are written on sine-machine terms.
- GB/T 21418-2008 General specification for permanent magnet brushless motor systems stands on the "permanent magnet brushless motor system" family and covers terms, operating conditions, basic requirements, test methods and acceptance criteria for the motor together with its drive — treating "motor plus drive" as one system, which is exactly the BLDC engineering habit.
- GB/T 43726-2024 General specification for brushless DC torque motors applies "brushless DC" to the torque-motor niche (issued 2024-03-15, effective 2024-07-01), showing that "brushless DC" is a long-standing category name in the standards system, not a temporary label.
When reading a datasheet or writing a specification, check which family of standards it cites to know whether its Kt and Ke use the sine or the square convention.

#### Where the "same suit, different tie" picture fails
Changing a tie alters appearance only, not what the suit does; changing the electrical configuration alters torque ripple, efficiency, cost and attainable speed range — a real performance trade. And while a suit and tie pair freely, waveform and drive do not: a mismatch brings extra harmonics and loss.

#### Common variants (typology)

| Configuration | Back-EMF | Drive/commutation | Position feedback | Usually called | Typical use |
|---|---|---|---|---|---|
| Sine back-EMF + sine current (FOC) | Sine | Continuous sine, vector control | Encoder/resolver (continuous angle) | PMSM | Servos, EV traction |
| Trapezoid back-EMF + square current (120° conduction) | Trapezoid | Six-step, 60° steps | Hall (sectors) | BLDC | Fans, pumps, power tools |
| Sine back-EMF + square current | Sine | Six-step | Hall | Also called BLDC | Cost-sensitive, low low-speed demands |
| Trapezoid back-EMF + sine current | Trapezoid | Sine FOC | Encoder | Still called PMSM (or "sine-driven BLDC") | Ripple retrofit on an old platform |

All four combinations turn; the name follows the "waveform plus drive" convention, not the iron. That is why one bill of materials can be sold under two names: what changes is the drive and the feedback, not the machine.

#### How to use the clauses
- For "how to test this permanent-magnet synchronous machine and what its pull-out torque is": cite GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors.
- For "how to accept the motor together with its drive as a system": cite GB/T 21418-2008 General specification for permanent magnet brushless motor systems.
- For the "brushless DC torque motor" niche: cite GB/T 43726-2024 General specification for brushless DC torque motors.
- For torque-ripple limits and measurement: GB/T 22669-2008 and GB/T 1029-2021 Test methods for three-phase synchronous machines give test methods, while ripple limits normally live in the product specification or contract terms outside GB/T 755-2025 Rotating electrical machines — Rating and performance; the exact limits are per the product specification.

Boundary: this card covers only the naming boundary and the continuum between PMSM and BLDC; the electromagnetic principles themselves belong to [[pmsm-body-overview]] and the cards after it, how the back-EMF waveform forms and its harmonics belong to [[back-emf-waveform-sine-vs-trapezoid]], the sources and suppression of torque ripple belong to [[torque-ripple]], while structure and process belong to t4 and t5.
### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view: one permanent-magnet body splits along two electrical conventions into two configuration routes — left is sine back-EMF, sine-current field-oriented control and continuous position feedback, named PMSM; right is trapezoid back-EMF, six-step square-wave commutation and Hall-sector feedback, named BLDC">
  <g font-size="12">
    <rect x="130" y="18" width="140" height="26" rx="5" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="200" y="35" text-anchor="middle" font-size="13" fill="var(--text-2)">Same PM body</text>
    <path d="M200 44 V54 M110 54 H290" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M110 54 V64 M290 54 V64" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M110 67 L106 60 L114 60 Z" fill="var(--gray-4)"/>
    <path d="M290 67 L286 60 L294 60 Z" fill="var(--gray-4)"/>
    <rect x="30" y="70" width="160" height="24" rx="4" fill="none" stroke="var(--brand)"/>
    <text x="110" y="86" text-anchor="middle" fill="var(--brand)">Sine back-EMF</text>
    <rect x="30" y="104" width="160" height="24" rx="4" fill="none" stroke="var(--brand)"/>
    <text x="110" y="120" text-anchor="middle" fill="var(--brand)">Sine current, FOC</text>
    <rect x="30" y="138" width="160" height="24" rx="4" fill="none" stroke="var(--brand)"/>
    <text x="110" y="154" text-anchor="middle" fill="var(--brand)">Continuous feedback</text>
    <rect x="210" y="70" width="160" height="24" rx="4" fill="none" stroke="var(--purple)"/>
    <text x="290" y="86" text-anchor="middle" fill="var(--purple)">Trapezoid back-EMF</text>
    <rect x="210" y="104" width="160" height="24" rx="4" fill="none" stroke="var(--purple)"/>
    <text x="290" y="120" text-anchor="middle" fill="var(--purple)">Six-step square wave</text>
    <rect x="210" y="138" width="160" height="24" rx="4" fill="none" stroke="var(--purple)"/>
    <text x="290" y="154" text-anchor="middle" fill="var(--purple)">Hall sectors</text>
    <path d="M110 94 V101 M110 128 V135 M290 94 V101 M290 128 V135" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M110 104 L106 97 L114 97 Z M110 138 L106 131 L114 131 Z" fill="var(--gray-4)"/>
    <path d="M290 104 L286 97 L294 97 Z M290 138 L286 131 L294 131 Z" fill="var(--gray-4)"/>
    <path d="M110 162 V176 M290 162 V176" fill="none" stroke="var(--gray-4)" stroke-width="1.4"/>
    <path d="M110 179 L106 172 L114 172 Z M290 179 L286 172 L294 172 Z" fill="var(--gray-4)"/>
    <text x="110" y="196" text-anchor="middle" font-size="13" fill="var(--brand)">PMSM (sine-driven)</text>
    <text x="290" y="196" text-anchor="middle" font-size="13" fill="var(--purple)">BLDC (square-driven)</text>
    <text x="200" y="214" text-anchor="middle" fill="var(--text-3)">Names follow the electrical convention, not the iron</text>
  </g>
</svg>
```

### 一句话
Same body: the sine convention is called PMSM, the square one BLDC, with a continuum between.

### 使用场景
**什么时候用**
- Aligning "what to call it and what to drive it with" with clients or colleagues
- Choosing between precision and cost (vector plus encoder, or six-step plus Hall)
- Unifying vocabulary when reading both literatures (academic PMSM, tool-industry BLDC)

**什么时候不用**
- The synchronous-versus-asynchronous divide — that is between a [[brushless-dc-motor|Brushless DC Motor]] and a [[squirrel-cage-induction-motor|Squirrel-Cage Induction Motor]]
- Concrete control implementation — part 4
- Structure and craft — t4 and t5

### 主线位置
当前: 2
标题: Grasp the principles
说明: t3's closing card: naming confusion gathered into one boundary map, the electromagnetic personality complete

1. Draw the three lines —— waveform, drive, feedback
2. See the spectrum —— continuous, not a wall
3. Weigh the choice —— precision route versus cost route
4. Close t3 —— the body's personality complete; on to structure and craft

### 容易混淆
- vs **The synchronous/asynchronous divide**：PMSM/BLDC is a naming quarrel inside the synchronous family; synchronous versus asynchronous is the principle divide — two levels of question.
- vs **"BLDC is always trapezoidal"**：sine-driven "BLDCs" exist — names drift with industry habit, read the configuration not the label.
- vs **"DC" in the name**：BLDC's DC refers to the electrical habit (DC bus plus commutation logic), not the current shape — sine current can still run under that naming.

### 选择题
The same PM body switches from six-step plus Hall to vector control plus encoder. The most direct gain?
- A. Much higher mean torque
- B. Sharply lower torque ripple and low-speed judder, wider speed range
- C. Iron loss disappears
- D. Magnets never demagnetize
答案: B
解析: Mean torque belongs to the body and is similar under both drives; vector control removes commutation ripple and angles current continuously, improving low-speed smoothness and speed extension — the classic precision-for-cost trade.

### 接下来学什么
- [[rotor-overview]] —— t5 starts from rotor structure, fitting the personality into iron
- [[stator-laminated-core]] —— how t4 turns the design into hardware
- [[motor-family-overview]] —— the family tree, confirming this machine's place

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors" §1 "Operating principle of the rectangular-wave PM synchronous motor": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 21418-2008 General specification for permanent magnet brushless motor systems: AQSIQ / SAC, 2008 (terms, operating conditions, basic requirements, test methods and acceptance for the motor plus drive system)
- GB/T 43726-2024 General specification for brushless DC torque motors: SAMR / SAC, 2024 (issued 2024-03-15, effective 2024-07-01)
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: AQSIQ / SAC, 2008 (the three-phase PMSM side of the same tests)
- GB/T 755-2025 Rotating electrical machines — Rating and performance: SAMR / SAC, 2025