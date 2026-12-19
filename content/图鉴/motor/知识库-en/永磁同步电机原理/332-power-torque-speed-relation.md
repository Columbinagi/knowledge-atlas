## 332. Power, Torque and Speed

- id: `power-torque-speed-relation`
- 主题: `t3`

### 你可能会说

> The torque-speed curve runs flat then bends down — what decides the border between the constant-torque and constant-power regions?

### 是什么

Put a permanent-magnet motor on a dynamometer and load it from low speed upward: at low speed the torque holds at its maximum while power rises linearly with speed; at some speed the torque begins to fall while power stays roughly flat. The first part is the constant-torque region, the second the constant-power region, and the dividing point is base speed. The reason is simple: at low speed torque is capped by current (heating and magnet demagnetization), at high speed by voltage. Write the relation among power, torque and speed, and this curve grows out of it by itself.

The formula comes later; first remember: two regions, two ceilings, and one P = T·ω tying all three together.

### 别名

Torque-speed envelope、Constant-torque and constant-power regions、P=T·ω、Output characteristic

### 正文分点

#### One formula ties the three together
Mechanical power P, in watts (W), equals torque T, in newton-metres (N·m), times mechanical angular speed ω, in radians per second (rad/s):

P = T·ω

Speed is usually quoted in r/min, so ω = 2π·n/60 and P = T·2π·n/60; the handy engineering form is T(N·m) = 9550·P(kW)/n(r/min). Know two of the three and the third follows.

Worked example: a motor rated 21.6 kW at 6800 r/min has rated torque T = 9550×21.6/6800 ≈ 30.3 N·m; conversely, if it still delivers 30.3 N·m at 3000 r/min, the power is only 30.3×2π×3000/60 ≈ 9.5 kW — at low speed the power cannot rise, not because torque is lacking but because speed is.

At equal power, higher speed means lower torque; conversely, low speed and high torque demand more current and a larger magnetic path. That is why reducers exist: to trade the motor's high speed and low torque for low wheel-side speed and high torque (see [[reducer-matching]]). This card adds P and T; ω has already been given its unit in [[voltage-equation-and-emf-limit]].

#### Constant-torque region: current has the say
Below base speed the back-EMF is still low and voltage has margin; current is what limits torque. Continuous operation is set by heat (winding temperature rise), short-time operation by the peak the magnets and insulation can take. Near the rated point torque and current are approximately T ≈ Kt·iq with Kt = 1.5·p·ψf; for ψf=0.0507 Wb and p=4, Kt≈0.304 N·m/A, so iq=100 A gives about 30.4 N·m.

The current ceiling is not one number but two lines: the continuous line set by heat balance (S1 duty) and the peak line set by thermal capacity and the magnet's demagnetization boundary (short time). Continuous 100 A with a peak of 200–300 A is a common ratio (typical value, varying with the cooling method). Copper loss follows 3I²R: with R=0.02 Ω per phase, 100 A gives 3×100²×0.02=0.6 kW, 2.8% of 21.6 kW; at a 300 A peak it is 5.4 kW, so if cooling cannot keep up the peak only lasts tens of seconds. Starting, climbing and acceleration all live here, and so does maximum-torque-per-ampere (MTPA) control (see [[current-angle-and-mtpa]]).

#### Constant-power region: voltage has the say
Past base speed the back-EMF spends the whole voltage budget, and only negative direct-axis current can press the linkage down. A lower linkage means less torque per ampere, so torque falls roughly hyperbolically with speed, T·ω stays roughly constant, and the power curve flattens.

How the voltage budget is spent: on a 400 V bus in the SVPWM linear region the phase-voltage peak limit is about U_dc/√3 = 231 V, i.e. 163 V RMS. At no load E_phase = 4.44·f·ψf; with ψf=0.0507 Wb and p=4, E_phase ≈ 0.0150×n (V, n in r/min), and setting E_phase = 163 V gives a no-load base speed of about 10,900 r/min. Under load the ωe·Lq·iq term adds: at iq=100 A and Lq=0.45 mH it is about 0.0189×n (V); combining the two in quadrature, √(0.0150²+0.0189²)×n = 163 V, lowers base speed to about 6800 r/min. That is why a datasheet base speed always names its duty point — the heavier the load current, the lower the base speed (voltage-equation detail in [[voltage-equation-and-emf-limit]]).

The extension ratio follows from the direct-axis inductance and current capacity (see [[field-weakening-concept]]). "Constant power" is engineering shorthand; efficiency and weakening depth make it approximate.

#### Worked example: envelope points of a 21.6 kW machine
Using the two regions above, the 21.6 kW, 6800 r/min machine becomes a table (rated point 30.3 N·m, Kt=0.304 N·m/A):

| Speed n (r/min) | Region | Torque T (N·m) | Power P (kW) | Note |
|---|---|---|---|---|
| 3000 | constant torque | 30.3 | 9.5 | 100 A, voltage still has margin |
| 6800 | base speed | 30.3 | 21.6 | voltage budget just used up |
| 8000 | constant power | 25.8 | 21.6 | weakening begins |
| 10000 | constant power | 20.6 | 21.6 | deeper weakening |
| 12000 | constant power | 17.2 | 21.6 | near the voltage limit |

In the constant-power rows torque is computed as T = P/ω = 21.6 kW/(2πn/60), an ideal hyperbola; in practice weakening diverts part of the current and copper and iron losses rise, so power lands a little below 21.6 kW. Whether 12000 r/min is reachable depends on whether the weakening current stays inside the current capacity — that is the account of [[field-weakening-concept]]; this card only supplies the skeleton "power flattens, torque falls as 1/n."

#### How to read the envelope
Speed on the horizontal axis, torque on the vertical, with two lines: the continuous line (S1 basis, sustainable) and the peak line (short-time). In selection, first check the duty point lies inside the continuous line, then whether the short-time peak is enough: the peak line usually covers only tens-of-seconds duties such as launch, climbing or overtaking, and the exact duration comes from the datasheet and [[rated-point-and-overload]]. Outside the envelope is not "cannot run" but "cannot last." The full rated-and-overload system is in [[rated-point-and-overload]]; layering efficiency on top gives the efficiency map (efficiency across duty points).

An analogy: the envelope is a "stamina chart" — carry heavy loads at low speed, only run fast at high speed. Where it fails: human stamina recovers with rest, while the motor's continuous line rides heat balance and its peak line rides thermal capacity for seconds — completely different time scales.

#### Common variants (typology)
On the same P–T–n chart, different applications draw different envelope shapes under different dominant limits (typical values are engineering practice):

| Application / machine | Envelope shape | Dominant ceiling | Extension ratio | Typical point |
|---|---|---|---|---|
| Traction (IPM) | constant torque at low speed + constant power at high speed | current low, voltage high | 2–3 | short-time peak 2–3× rated torque; duration per GB/T 18488-2024 and the datasheet |
| Servo (SPM) | wide constant torque, high peak | current and heat | 2–4 | peak up to 3× rated for a few hundred ms |
| Fan / pump | quadratic-torque load | no constant-power region needed | — | load T ∝ n² |
| Direct drive / wheel hub | low-speed high torque throughout | current and cooling | 1–1.5 | rated point sits at the low-speed end |

Why the comparison matters: on seeing a datasheet, first ask which class it belongs to and where its "rated point" sits on the envelope — fan/pump datasheets often have no constant-power region, and comparing them with a traction motor's envelope compares the wrong objects.

#### Failure modes and field criteria
However right the envelope calculation is, the field can still disagree; four common cases:

1. Loss of field-weakening control. Symptom: above some speed torque suddenly collapses, current pins at its limit, and an overcurrent or DC-bus overvoltage trips. Criterion: measured torque at that speed is more than 10% below the envelope while id is already at its negative limit — the voltage budget is short or the weakening parameters are wrong (control implementation belongs to part 4).
2. DC-bus voltage sag. Symptom: at the same duty point and speed torque will not come out and base speed drops. Criterion: base speed is roughly proportional to bus voltage, so a 10% voltage drop moves base speed down by about 10%; measure the bus first, then suspect the motor.
3. Demagnetization. Symptom: lower torque at the same current in the constant-torque region and a falling back-EMF. Criterion: a no-load back-EMF or Ke more than 5% below baseline flags demagnetization (see [[magnet-temperature-risk]]).
4. Overheating. Symptom: a temperature-rise trip even with the duty point inside the continuous line. Criterion: check winding temperature rise against the limits for the insulation class in GB/T 755-2025 (limits belong to t8), and verify that the datasheet's continuous line assumes the stated cooling condition (air or liquid) — insufficient coolant temperature or flow means the envelope must be derated.

#### Standards and test cross-check
- GB/T 18488-2024 *Electric drive motor systems for electric vehicles*: specifies the rated and peak indices of drive-motor systems and their tests; any claim about "how long peak torque lasts" must follow its duty, and the exact duration and limits are as given in the standard text — do not take marketing numbers from a datasheet as the standard.
- GB/T 755-2025 *Rotating electrical machines — Rating and performance*: the definitions of duty (continuous/short-time) and of the rated point live here, and the envelope's "continuous line" must map onto its duty definitions.
- GB/T 22669-2008 *Test methods for three-phase permanent magnet synchronous motors*: the locked-rotor test measures locked-rotor torque and current and is one of the reference items for checking the constant-torque ceiling; the standard applies to line-start PM synchronous motors and may be referenced for inverter-fed machines, with the exact scope as stated in the standard text.
- Counter-example: GB/T 1032-2023 *Test methods for three-phase induction motors* governs induction machines and cannot serve as the test basis for a PMSM envelope; check the scope before choosing a standard.

Boundary: this card covers only the P/T/n conversion and why the envelope is shaped this way; concrete envelope numbers come from datasheets and t9's [[torque-speed-curve-test]], the voltage equation and base-speed derivation are in [[voltage-equation-and-emf-limit]], weakening detail in [[field-weakening-concept]], efficiency detail belongs to the efficiency-map card, and control-layer power allocation to part 4.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Torque-speed envelope: a constant-torque plateau below base speed, then a hyperbolic torque decline with power flattening above; solid line continuous, dashed line short-time peak">
  <g font-size="12" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="48" y1="178" x2="384" y2="178" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="48" y1="178" x2="48" y2="34" stroke="var(--gray-4)" stroke-width="1"/>
  <line x1="160" y1="66" x2="160" y2="178" stroke="var(--red)" stroke-width="1.2" stroke-dasharray="5 4"/>
  <path d="M48 66 H160 C 220 66, 310 112, 378 150" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <path d="M48 54 H160 C 224 54, 316 104, 378 140" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 3"/>
  <text x="388" y="182" fill="var(--text-3)">n</text>
  <text x="38" y="38" fill="var(--text-3)">T</text>
  <text x="60" y="84" fill="var(--text-2)">constant torque (current)</text>
  <line x1="100" y1="88" x2="112" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="230" y="50" fill="var(--text-2)">constant power (voltage)</text>
  <line x1="280" y1="54" x2="326" y2="111" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="160" y="196" text-anchor="middle" fill="var(--red)">base speed</text>
  <line x1="160" y1="190" x2="160" y2="180" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="396" y="168" text-anchor="end" fill="var(--brand)">continuous (S1)</text>
  <line x1="340" y1="172" x2="340" y2="130" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="60" y="34" fill="var(--orange)">peak (short-time)</text>
  <line x1="100" y1="38" x2="108" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Blue flat then falling; red = base speed; orange dashed = peak.

### 使用场景
**什么时候用**
- Placing load duty points inside the torque-speed envelope for selection
- Explaining the physical thresholds of the two regions
- Explaining "why power flattens while torque slides"

**什么时候不用**
- Concrete envelope numbers — datasheets and [[torque-speed-curve-test]]
- Efficiency detail — the efficiency map
- Control-layer power allocation — part 4

### 主线位置
当前: 2
标题: Grasp the principles
说明: Composing the voltage and current ceilings into the output envelope, the master map of selection

1. Keep the relation —— P = T·ω
2. Split the regions —— current-limited below, voltage-limited above
3. Read the two layers —— continuous and peak checked separately
4. Place the duty —— sustainable inside, short-time outside

### 容易混淆
- vs **Rated power**：the rating is one labeled point on the envelope; the envelope is the whole-domain capability — never take a point for the whole.
- vs **The "constant-power" curve**：weakening only flattens power approximately; efficiency and weakening depth bend it — "constant power" is engineering shorthand, not a strict constant.
- vs **Peak versus continuous**：the peak line rides thermal capacity for seconds, the continuous line rides heat balance; mixing them brings either overheating or over-design.

### 选择题
The root reason torque falls with speed above base speed is?
- A. Magnet demagnetization
- B. Voltage approaching its ceiling: weakening lowers the linkage, so torque per ampere shrinks
- C. Bearing friction rising with speed
- D. Winding temperature rising
答案: B
解析: See "Constant-power region: voltage has the say": once the voltage budget is spent, weakening must engage, the effective linkage falls and the coefficient of torque against linkage times quadrature current shrinks, so torque slides hyperbolically; demag and temperature are separate risks, not the main cause of this curve.

### 接下来学什么
- [[rated-point-and-overload]] —— the full rating and overload system (t8)
- [[pmsm-loss-overview]] —— layering efficiency onto the envelope
- [[reducer-matching]] —— how a reducer shifts the envelope (t8)

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 basic structure and operating principle: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 18488-2024 *Electric drive motor systems for electric vehicles*: rated and peak indices and their tests
- GB/T 755-2025 *Rotating electrical machines — Rating and performance*: definitions of duty and the rated point
- GB/T 22669-2008 *Test methods for three-phase permanent magnet synchronous motors*: basis for locked-rotor and related tests
