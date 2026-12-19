## 344. Position Sensing and Synchronism

- id: `position-sensing-and-synchronism`
- 主题: `t3`

### 你可能会说

> A synchronous machine collapses the moment it loses step. What rotor information does the controller actually need — and why can an induction machine do without it?

### 是什么
Start with a comparison: apply three-phase voltage at a fixed frequency to a standing synchronous machine and it often just vibrates without turning; switch to a drive with position feedback, read the rotor position first, then place the current at the right phase, and it starts smoothly. The reason is plain: synchronous torque requires the stator current field and the rotor field to hold a fixed relative angle, and that angle is set by where the rotor is now; without position, the current is placed wrong. Position can come from a sensor or be estimated from the back-EMF. Position accuracy finally turns into torque error — how many electrical degrees off you are is how much torque you lose, and that conversion is the through-line of this card.

Rotor electrical angle is written θ (where the rotor field points at this instant, in degrees, °). It changes continuously with the rotor; one electrical revolution turns the mechanical angle by only "one over the pole-pair count" (see [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]).

### 别名
Rotor-position detection、Electrical-angle acquisition、Loss of step、Sensorless basis

### 正文分点

#### Why this card exists: torque is cashed in by angle
The average torque of a synchronous machine can be written T = 1.5·p·[ψf·iq + (Ld − Lq)·id·iq], where p is the pole-pair count, ψf the permanent-magnet flux linkage (Wb), id and iq the d- and q-axis current components (A), and Ld, Lq the two axis inductances (H). The expression says torque is not "more current, more torque" but "only the share of current placed on the q-axis counts". What the controller really needs is to know where the d-axis points right now, so it can put the current vector a full 90 electrical degrees onto q. Position sensing exists for exactly one reason: to make that "90 degrees" true at every instant. Once the position is off by Δθ, the effective quadrature current becomes I·cosΔθ and the torque becomes T0·cosΔθ.

#### Why a fixed frequency will not start it
A synchronous machine has no freedom to "find the field itself". At standstill with fixed-frequency voltage, the stator field jumps to a position while the rotor stays put; the relative angle may give zero or even negative torque, so it only vibrates. You must know where the rotor is first, then place the current at a phase that produces positive torque. Conversely, an induction machine's rotor chases the rotating field by itself and can run open-loop — the essential control divide between the two families.

#### Main torque comes from the quadrature current
Main torque comes from the quadrature-axis current iq (the part pushing across the field, in amperes, A); an interior machine also has a reluctance-torque term (see [[reluctance-torque|Reluctance Torque]]), and this card first treats the surface machine. When the current vector is 90 electrical degrees from the rotor field (d-axis), all current lies on q and main torque is maximum; along the d-axis all current is id and main torque is zero; further forward, iq goes negative and torque becomes braking.

#### One worked example: 10° costs 1.5 %, 30° needs 15.5 % more current
Take a surface machine with Kt = 1.5·p·ψf = 0.36 N·m/A (p = 3, ψf = 0.080 Wb, calculated value). The controller feeds 278 A peak with the current vector exactly on q, so T0 = 0.36 × 278 ≈ 100 N·m.
- Position error Δθ = 10 electrical degrees: effective quadrature current 278 × cos 10° ≈ 274 A, torque ≈ 98.5 N·m, a 1.5 % loss — almost invisible at low speed and light load, which is exactly why this band gets ignored.
- Δθ = 30°: cos 30° ≈ 0.866, torque falls to 86.6 N·m; to bring it back to 100 N·m the current must be multiplied by 1/cos 30° ≈ 1.155, i.e. 15.5 % more, and copper loss rises by about 33 % (1.155² ≈ 1.33) — the price of the error lands on temperature rise.
- Δθ = 60°: only 50 % left; Δθ = 90°: zero torque. Beyond 90° torque reverses into braking, which is the physical start of "loss of step".

#### How position resolution folds into electrical degrees
Electrical angle = mechanical angle × p. So when choosing a sensor, take its mechanical resolution first and multiply by the pole-pair count to get the angle resolution the controller actually sees:
- 17-bit absolute encoder: 131072 positions per turn, mechanical resolution 360°/131072 ≈ 0.00275°, about 0.0082 electrical degrees at p = 3 — far below 1°, so position error is negligible.
- 12-bit absolute: 360°/4096 ≈ 0.088° mechanical, about 0.26 electrical degrees at p = 3.
- Resolver: accuracy is commonly specified as ±10′ (±0.167° mechanical, typical value), about ±0.5 electrical degrees at p = 3; its advantage is vibration and heat tolerance, the automotive mainstream.
- Hall elements: sectors only (six states from three Hall sensors), still up to ±30 electrical degrees after sector-centre alignment — with the example above, ±30° means torque swings between 86.6 % and 50 %, one source of the large torque ripple in six-step drives (other sources are in [[torque-ripple]]).

#### Sensorless: back-EMF and salience
The back-EMF is itself a free encoding of rotor position: observing its zero crossings and phase estimates the angle at mid-to-high speed — its amplitude is proportional to speed, so the signal gets weaker and the estimate worse as speed falls (the signal source is in [[back-emf-basics]]). Near zero speed the back-EMF is too small, so high-frequency injection and the unequal inductance in the two directions (salience) are used to locate the rotor — the interior machine's salience scores again (where salience comes from is in [[ipm-saliency]]). A common engineering scheme is "high-frequency injection or open-loop forced start at low speed, back-EMF observer at mid-high speed", with the switch point set where the back-EMF amplitude reaches a measurable fraction of the bus voltage — typically 5 %–10 % of rated speed (experience value, depending on observer and signal-to-noise ratio).

#### Common variants (typology): the four sensor families

| Option | What it gives | Resolution/accuracy (typical) | Low-speed behaviour | Main cost |
|---|---|---|---|---|
| Incremental encoder | Pulse count; needs a home search for absolute angle | 2500 lines/turn → 0.036° mechanical (after 4× decoding) | Good, but homing at power-up | Sensitive to dust and oil; tight mounting concentricity |
| Absolute encoder | Absolute angle at power-up | 17 bit ≈ 0.00275° mechanical | Best, no homing | Expensive, vibration/shock sensitive, many protocols |
| Resolver | Continuous angle (sine/cosine) | ±10′ ≈ ±0.167° mechanical (typical) | Good | Needs decoding circuitry, medium-high cost |
| Hall | Six sectors | 60° sectors, up to ±30 electrical degrees error | Coarse only; forced start needed | Cheapest, large torque ripple |
| Sensorless (back-EMF / HF injection) | Estimated angle | Good at mid-high speed, low speed depends on salience | Unusable at zero speed (especially surface PM) | No sensor, but algorithm and parameter sensitive |

The essence of selection is "how small a position error, over which speed range, at what cost": servos that need positioning choose absolute encoders or high-accuracy resolvers; automotive drives that need environmental ruggedness choose resolvers; fans and pumps that only need to turn get by with Hall plus sensorless.

#### What loss of step looks like, and how to judge it on site
Loss of step is not "slowly falling behind" but a chain reaction: once the position error passes 90°, torque reverses and both the current loop and the speed loop lose their footing. On site: speed suddenly drops or the shaft stalls, phase current slams into the limit, bus voltage is pushed up by the back-EMF, and the drive reports overcurrent or step-loss. After a stop, if it will not restart under the same load, position feedback or the initial angle is the prime suspect.
Criteria written from the mechanism:
- Position error staying above 30 electrical degrees while current is already limited and speed still will not recover — treat as loss of step (engineering criterion; the threshold moves with control bandwidth).
- Current more than 15 % above the historical baseline at the same load, with speed failing to rise — check position-feedback zero drift first, then magnet demagnetization (demag criteria in [[short-circuit-demag-protection]]).
- Static self-check: apply d-axis current and see whether the rotor is pulled to a known position (angle self-commissioning); if the angle repeatability is poor over several tries, the encoder is mounted eccentrically or resolver decoding is faulty.
On the standards side: clause 12 "determination of pull-out torque" of GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors specifies how to measure the torque at which the machine itself falls out of step; it is a test method for the machine, not a definition of a controller fault code. Resolvers themselves are covered by GB/T 10241-2020 General specification for resolvers. Confusing "pull-out torque measured in the lab" with "step-loss fault reported on site" is the most common misuse of terms here.

#### Where the "two people carrying a load must step together" picture fails
Two people who fall out of step can stop and re-align; a synchronous machine that loses step loses torque suddenly and usually has no chance to "find the rhythm again". The picture also only says "out of step is tiring", not that a 90-electrical-degree position error gives exactly zero torque — not lower efficiency, but no torque at all.

#### How to use the clauses
- To prove "how much load this machine can carry without losing step": clause 12 pull-out torque of GB/T 22669-2008, together with clause 13 pull-in torque and clause 14 minimum torque, measures the machine's own capability.
- To select or verify a resolver: GB/T 10241-2020 General specification for resolvers covers its terms, technical requirements and test methods.
- To judge how insulation heat affects where sensors sit: GB/T 11021-2014 Electrical insulation — Thermal classification and designation gives the thermal classes (H class 180 °C); a resolver or encoder living near the bearing cavity should be checked against that temperature.
- Do not use the speed/torque rating clauses of GB/T 755-2025 Rotating electrical machines — Rating and performance to judge "whether control has lost step" — it governs ratings and performance tests, while step loss is a control-versus-load matching problem outside its clauses.

Boundary: this card answers only two things — what rotor information the controller needs and where it comes from; sensor signal processing, selection algorithms and sensorless observers belong to part 4, the six-step comparison is in [[pmsm-vs-bldc-boundary]], encoder mounting is mechanical assembly, and step-loss and demag protection settings belong to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve view: torque ratio T/T0 versus position error Δθ in electrical degrees from 0° to 90°; the curve follows cosΔθ from 100% down to 0, about 86.6% at 30°">
  <g font-size="12">
    <line x1="60" y1="28" x2="60" y2="172" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="54" y1="170" x2="352" y2="170" stroke="var(--gray-4)" stroke-width="1.6"/>
    <polyline points="60,40 106.7,44.4 153.3,57.4 200,78.1 246.7,105 293.3,136.4 340,170" fill="none" stroke="var(--brand)" stroke-width="2.6"/>
    <line x1="153.3" y1="57.4" x2="153.3" y2="170" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="5 4"/>
    <circle cx="153.3" cy="57.4" r="3" fill="var(--brand)"/>
    <text x="22" y="90" fill="var(--text-2)">T/T0</text>
    <text x="54" y="44" text-anchor="end" fill="var(--text-2)">100%</text>
    <text x="54" y="109" text-anchor="end" fill="var(--text-3)">50%</text>
    <text x="60" y="188" text-anchor="middle" fill="var(--text-3)">0°</text>
    <text x="153" y="188" text-anchor="middle" fill="var(--text-2)">30°</text>
    <text x="340" y="188" text-anchor="middle" fill="var(--text-3)">90°</text>
    <text x="166" y="90" fill="var(--purple)">86.6%</text>
    <text x="200" y="202" text-anchor="middle" fill="var(--text-2)">Torque falls as cosΔθ with position error</text>
    <text x="200" y="220" text-anchor="middle" fill="var(--text-3)">At Δθ=90° torque is zero; beyond it brakes</text>
  </g>
</svg>
```

### 一句话
Torque falls as cosΔθ: a 30° position error leaves only 86.6%.

### 使用场景
**什么时候用**
- Understanding why servos and EV drives must carry position feedback
- Weighing sensor choices (encoder, resolver, Hall) and sensorless limits
- Tracing body-side causes of start-up judder, loss of step and speed collapse

**什么时候不用**
- Open-loop induction running — the rotor chases the field automatically
- Sensor signal processing and filtering — part 4
- Encoder mounting craft — a mechanical assembly topic

### 主线位置
当前: 2
标题: Grasp the principles
说明: The essence of synchronism: the causal chain of position, torque and loss of step

1. Fix the premise —— current phase must follow the rotor
2. Meet the sensors —— encoder, resolver, Hall
3. Know sensorless —— back-EMF encodes position, salience saves low speed
4. Recognize step loss —— desynchronization collapses torque

### 容易混淆
- vs **Induction machines**：induction self-synchronizes through slip; synchronous machines must be locked externally — the essential control difference.
- vs **Hall versus encoder**：Hall gives sectors only (about 60° resolution), encoder and resolver give continuous angle — precision needs decide the choice.
- vs **"Sensorless = no position needed"**：sensorless means no sensor, not no position — back-EMF or salience still supplies it.

### 选择题
A PMSM judders badly at start-up, and the judder disappears once the drive uses an absolute encoder. The soundest explanation?
- A. The magnets got stronger
- B. At low speed sensorless estimation fails and position error puts the current out of phase; the absolute encoder removes the initial-angle blind spot
- C. Winding resistance changed
- D. Voltage too high
答案: B
解析: At zero-low speed the back-EMF is nearly zero and sensorless cannot locate; position error keeps the quadrature current off-perpendicular to the d-axis, so torque wobbles — absolute position removes the blind spot.

### 接下来学什么
- [[pmsm-vs-bldc-boundary]] —— Hall and six-step are BLDC's habitual scheme
- [[inverter-matching]] —— sensing and drive as interface conditions, in t8
- [[back-emf-basics]] —— the signal source behind sensorless estimation

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed PM Synchronous Motors" (dq-axis model and speed control): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 22669-2008 Test methods for three-phase permanent magnet synchronous motors: AQSIQ / SAC, 2008 (clause 12 pull-out torque; clause 13 pull-in torque; clause 14 minimum torque)
- GB/T 10241-2020 General specification for resolvers: SAMR / SAC, 2020 (effective 2021-07-01; terms, technical requirements and test methods)
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: AQSIQ / SAC, 2014 (H class 180 °C)