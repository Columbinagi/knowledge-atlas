## 232. Phase and Phase Difference

- id: `phase-and-phasing`
- 主题: `t2`

### 你可能会说

> Two sine curves on a scope: one always peaks before the other; the book says "current lags voltage by φ" — what exactly does φ measure?

### 是什么
A sinusoid repeats cycle after cycle, and phase is the mark of "where in this cycle it stands": split one period into 360°, with 0° at the rising zero crossing, 90° at the positive peak, 180° back through zero, and 270° at the negative peak. Subtract the phases of two same-frequency sinusoids and you get the phase difference, written φ. It translates "how much time apart" into "how many degrees apart". Two big jobs in a motor rest on it: three-phase currents 120° apart in time build the rotating field, and a current φ away from its voltage sets the power factor.

### 别名
Phase angle、Phasing、Phase position、Phase offset

### 正文分点

#### Phase as a position mark in the cycle
A sinusoid returns to the same state every period, so marking position in degrees is convenient: one period is 360°, a half period 180°, a quarter 90°. "B lags A by 120°" means B's zero crossing comes one third of a cycle after A's. Phase is not a direction in space but a position on the time axis; it lets two same-frequency quantities line up precisely.

#### Phase difference φ: how far apart
Subtract the phases of two same-frequency sinusoids and you get the phase difference φ (radians or degrees; degrees here). In plain words, φ is "how many degrees one is later (or earlier) than the other", drawn as the horizontal gap between the two zero crossings. Only same-frequency quantities have a fixed phase difference; at different frequencies the gap keeps changing, and a "fixed phase difference" means nothing. This card adds only φ.

#### Temporal stagger and spatial stagger
Phase difference has two uses. In time: three-phase currents 120° apart are the fuel of the rotating field. In space: the three winding axes are also 120° apart around the stator, the skeleton of the rotating field. Space angle and time angle must match numerically for the field to be round and uniform. Both use degrees, but one measures space and the other time; check the axis before reading a diagram.

#### Lead and lag
A sinusoid that peaks earlier leads; one that peaks later lags. An inductive load draws current lagging voltage: inductance resists current change, so current is always a step behind. A capacitive load does the opposite and leads. A motor normally runs inductive, so its power factor is below 1; field weakening pulls the effective phase forward — a later topic (see [[field-weakening-concept|Field Weakening]]). The larger the lag φ, the smaller the active share and the larger the reactive share.

#### Where this analogy breaks
People call phase "the hand of a clock". One failure: a clock hand takes 12 hours per turn, while phase takes one period, whose length is set by frequency and is not fixed. Another failure: a clock has one hand, but phase difference needs two same-frequency quantities; subtract two waveforms of different frequencies and the difference changes every cycle.

#### How phase difference is calculated: time gap ↔ angle
The definition is φ = 360° × Δt / T = 2πf·Δt (φ in degrees, Δt the time gap between corresponding points of two same-frequency quantities, T the period, f the frequency). One condition applies: same frequency, steady state. At 50 Hz the period is T = 20 ms, so 1° = 20 ms ÷ 360 ≈ 55.6 μs and 120° = 6.67 ms — the 120° between phases is 6.67 ms of real time; conversely, a 1 ms gap on the scope converts to 18°. At 60 Hz T = 16.67 ms and 1° ≈ 46.3 μs, so the same angle spans less time. Angle, time and frequency are locked together by T — the quantitative meaning of "phase is the time grammar". GB 3102.5-1993 "Quantities and units — Electricity and magnetism" lists phase difference φ as a standard quantity with unit rad (item 5-43) and fixes lowercase u/i for instantaneous values, uppercase U/I for RMS and subscript m for peak; use that notation in formulas and readings.

#### Electrical versus mechanical angle: converting spatial stagger
What is staggered around the stator is mechanical; what rotates in the air gap is electrical; they differ by the pole-pair number p: electrical angle = p × mechanical angle. A 2-pole machine has p = 1, so 120° mechanical is 120° electrical; a 4-pole machine (p = 2) needs only 60° mechanical for 120° electrical; an 8-pole (p = 4) needs 30°. So "the three winding axes are 120° electrical apart" shows up on a 4-pole machine as adjacent phase axes only 60° mechanical apart; count pole pairs before reading a developed stator diagram, or 60° looks like a wiring error. The same ruler yields n = 60f/p in [[rotating-magnetic-field|Rotating Magnetic Field]]: spatial angles and speed are both folded by the pole-pair number.

#### Where φ comes from: the argument of the impedance
In steady state φ is the argument of the impedance: tanφ = X/R (X reactance, R resistance, both Ω). Example: R = 0.5 Ω and X = 0.8 Ω give tanφ = 1.6, φ ≈ 58°, cosφ ≈ 0.53; R = 1 Ω and X = 0.62 Ω give φ ≈ 31.8°, cosφ ≈ 0.85 (calculated). An induction motor's rated cosφ typically lies between 0.8 and 0.9 (typical values, varying with maker and frame), i.e. φ about 37°–26°; at no load the magnetizing reactive share dominates and cosφ can fall below 0.2 — "low power factor at light load" is not a fault, just a larger φ. GB/T 755-2025 gives the guaranteed power-factor tolerance: -1/6 × (1 − cosφ), with an absolute value of at least 0.02 — at cosφ = 0.85 the tolerance is about −0.025, so only a measured value below 0.825 is out of tolerance (calculated from that clause).

#### How to use the standard clauses
Keep three layers apart. ① Quantities and symbols: GB 3102.5-1993 governs the unit of φ (rad) and the U/I case convention; reports and curves follow it. ② Rating and tolerance: GB/T 755-2025 governs the guaranteed power factor and its tolerance, and treats a supply negative-sequence component not exceeding 1 percent of the positive-sequence component as the condition for continuous rated operation — judging whether a phase deviation is a fault uses its tolerance, not rules of thumb. ③ Test methods: GB/T 1032-2023 "Test methods for three-phase asynchronous motors" specifies how voltage, current, power and frequency are measured and how power factor is computed from them; field checks follow its connections and algorithms. Terms themselves come from GB/T 2900.25-2008 "Electrotechnical terminology — Rotating electrical machines". Exact clause numbers and tables follow the standard text; this card only relays the basis.

#### Failure and field criteria
- Reversed phase sequence: current amplitude and frequency are all normal, only the direction reverses — fans blow backwards, pumps deliver no water, conveyors run backwards. Criterion: a phase-sequence meter, or a jog test watching rotation; never judge by current, which can be perfectly normal. A VFD's output sequence is set by parameters — check the parameters before rewiring.
- Power factor out of tolerance (φ too large): reactive power rises, current at the same power rises, winding temperature rises, power-factor billing fails. Criterion: measure three-phase U, I and P and compute cosφ against the guaranteed value; beyond the -1/6(1 − cosφ) tolerance of GB/T 755-2025 it is out of tolerance, while checking that φ varies normally with load (a large φ at light load is normal).
- Phase error in the measuring circuit (reversed CT polarity, voltage and current taken from different phases): the wattmeter reads low or even negative and the cosφ meter sits in an odd region while the motor itself runs fine. Criterion: cross-check with two meters under the same condition, or swap the CT secondary and see whether the reading changes sign; check the wiring before blaming the motor.
- Phase jitter (VFD supply, field weakening): the current-to-back-EMF phase departs from the optimum, giving torque ripple, more noise and lower efficiency. Criterion: check whether the phase-current waveform lines up with the rotor-position signal and whether the noise follows the carrier frequency; this is a control-layer issue and belongs to t3.

#### Common variants (typology)
| Representation/concept | Unit or dimension | Meaning | Typical use | Easy confusion |
|---|---|---|---|---|
| Degrees | ° (360° per cycle) | Position within a cycle | Diagrams, nameplates, protection settings | Same unit as a geometric angle, different coordinate |
| Radians | rad (2π per cycle) | Formula derivation, phasor algebra | Theory, control algorithms | Calculator degree/radian mode |
| Time gap | s, ms | Interval between corresponding points | Scope measurement, delay settings | Converted to angle through frequency |
| Fraction of a cycle | % or a fraction | Δt/T | Digital control, PWM timing | Multiply by 360° to get degrees |
| Lead/lag | sign convention | Which one peaks first | Impedance angle, power factor | Sign conventions differ by source |
| In phase/anti-phase | 0° / 180° | Fully synchronous / fully opposite | Transformer polarity, paralleling | Anti-phase is not reverse sequence |

One more easily mixed group: phase difference vs phase sequence vs phase noise. Phase difference is the angle between two same-frequency quantities (this card); phase sequence is the order of the three phases and sets rotation direction; phase noise is phase jitter over time, a signal-quality issue. All three use degrees, but one compares two quantities, one orders three, one watches jitter — pick the right ruler when diagnosing.
Boundary: this card covers phase and phase difference themselves (definition, conversion, impedance argument, measurement criteria); how φ becomes power factor belongs to [[power-factor-basics|Power Factor Basics]]; the three-phase whole and the 120° stagger belong to [[three-phase-ac|Three-Phase AC]]; field synthesis and speed belong to [[rotating-magnetic-field|Rotating Magnetic Field]]; RMS and peak belong to [[rms-and-peak-values|RMS and Peak Values]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (voltage versus time): two equal-amplitude sine waves with the orange current lagging the green voltage by angle phi, a double-headed arrow on the time axis marking the zero-crossing shift of 25 px, vertical axis voltage, horizontal axis time">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <line x1="30" y1="110" x2="385" y2="110" stroke="var(--gray-4)" stroke-width="1.6"/>
  <line x1="30" y1="24" x2="30" y2="196" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M30.0 110.0 L35.0 101.7 L40.0 93.7 L45.0 86.5 L50.0 80.3 L55.0 75.4 L60.0 72.0 L65.0 70.2 L70.0 70.2 L75.0 72.0 L80.0 75.4 L85.0 80.3 L90.0 86.5 L95.0 93.7 L100.0 101.7 L105.0 110.0 L110.0 118.3 L115.0 126.3 L120.0 133.5 L125.0 139.7 L130.0 144.6 L135.0 148.0 L140.0 149.8 L145.0 149.8 L150.0 148.0 L155.0 144.6 L160.0 139.7 L165.0 133.5 L170.0 126.3 L175.0 118.3 L180.0 110.0 L185.0 101.7 L190.0 93.7 L195.0 86.5 L200.0 80.3 L205.0 75.4 L210.0 72.0 L215.0 70.2 L220.0 70.2 L225.0 72.0 L230.0 75.4 L235.0 80.3 L240.0 86.5 L245.0 93.7 L250.0 101.7 L255.0 110.0 L260.0 118.3 L265.0 126.3 L270.0 133.5 L275.0 139.7 L280.0 144.6 L285.0 148.0 L290.0 149.8 L295.0 149.8 L300.0 148.0 L305.0 144.6 L310.0 139.7 L315.0 133.5 L320.0 126.3 L325.0 118.3 L330.0 110.0 L335.0 101.7 L340.0 93.7 L345.0 86.5 L350.0 80.3 L355.0 75.4 L360.0 72.0 L365.0 70.2 L370.0 70.2 L375.0 72.0 L380.0 75.4" fill="none" stroke="var(--green)" stroke-width="2.2"/>
  <path d="M55.0 110.0 L60.0 101.7 L65.0 93.7 L70.0 86.5 L75.0 80.3 L80.0 75.4 L85.0 72.0 L90.0 70.2 L95.0 70.2 L100.0 72.0 L105.0 75.4 L110.0 80.3 L115.0 86.5 L120.0 93.7 L125.0 101.7 L130.0 110.0 L135.0 118.3 L140.0 126.3 L145.0 133.5 L150.0 139.7 L155.0 144.6 L160.0 148.0 L165.0 149.8 L170.0 149.8 L175.0 148.0 L180.0 144.6 L185.0 139.7 L190.0 133.5 L195.0 126.3 L200.0 118.3 L205.0 110.0 L210.0 101.7 L215.0 93.7 L220.0 86.5 L225.0 80.3 L230.0 75.4 L235.0 72.0 L240.0 70.2 L245.0 70.2 L250.0 72.0 L255.0 75.4 L260.0 80.3 L265.0 86.5 L270.0 93.7 L275.0 101.7 L280.0 110.0 L285.0 118.3 L290.0 126.3 L295.0 133.5 L300.0 139.7 L305.0 144.6 L310.0 148.0 L315.0 149.8 L320.0 149.8 L325.0 148.0 L330.0 144.6 L335.0 139.7 L340.0 133.5 L345.0 126.3 L350.0 118.3 L355.0 110.0 L360.0 101.7 L365.0 93.7 L370.0 86.5 L375.0 80.3 L380.0 75.4" fill="none" stroke="var(--orange)" stroke-width="2.2"/>
  <text x="44" y="64" fill="var(--green)">u</text>
  <line x1="52" y1="68" x2="62" y2="72" stroke="var(--gray-4)" stroke-width="1"/>
  <text x="108" y="64" fill="var(--orange)">i lags φ</text>
  <line x1="112" y1="68" x2="102" y2="72" stroke="var(--gray-4)" stroke-width="1"/>
  <path d="M30 128 h25 l-6 -4 v8 Z" fill="var(--gray-4)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="30" y="148" fill="var(--text-2)">φ</text>
  <text x="60" y="124" fill="var(--text-2)">Zero-crossing shift</text>
  <text x="388" y="128" fill="var(--text-2)">t</text>
  <text x="200" y="188" text-anchor="middle" fill="var(--text-2)">Lag φ: inductive current trails voltage</text>
  <text x="200" y="206" text-anchor="middle" fill="var(--text-2)">Curve chart: two equal sine waves, current lags by φ</text>
  </g>
</svg>
```

### 一句话
Two same-frequency waves shifted by φ: zero crossings offset, current lags voltage.

### 使用场景
**什么时候用**
- Reading waveforms: who leads whom and by how much
- Understanding the power-factor angle, field-building phasing and winding axes
- Concept groundwork before field weakening and power-factor control

**什么时候不用**
- Pure DC circuits — no period, no phase
- Mechanical layout angles (such as skew) — geometric, merely borrowing "degrees"
- Fine harmonic superposition analysis — the t4 harmonics card fits better

### 主线位置
当前: 2
标题: Grasp the principles
说明: Seventeenth card: phase is the time grammar of AC machines, expressing both the rotating field and power factor

1. Meet the scale —— 360° per cycle, phase is position
2. Split the uses —— temporal stagger sets power, spatial stagger spins
3. Sort lead and lag —— inductive lags, capacitive leads
4. Guard the mix —— phase angle is not a geometric angle

### 容易混淆
- vs **Geometric angles**：a winding's real spatial angle is geometric; the phase angle is a time mark within a period — same "degrees", different coordinates.
- vs **Frequency**：frequency sets the cycle length, phase sets the position within it; only same-frequency quantities have a fixed phase difference.
- vs **Phase sequence**：sequence is the order of "who first" among three phases (positive or negative) and sets field direction; phase difference is the angle between two quantities.

### 选择题
With an inductive load, how does current relate to voltage in phase?
- A. Leading
- B. Lagging
- C. In phase
- D. No fixed relation
答案: B
解析: Inductance resists current change, so current trails voltage by a positive angle φ (0 to 90°); the larger the lag, the lower the power factor — exactly what correction aims to shrink.

### 接下来学什么
- [[power-factor-basics]] —— how the angle φ becomes the power factor
- [[three-phase-ac]] —— the 120° stagger seen as a whole system
- [[rms-and-peak-values]] —— beyond phase, how amplitude is read

### 来源
- 《电磁学》Electromagnetics, 4th ed., Ch. 7 "Alternating Current": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- 《电机学》Electric Machinery, 5th ed., Ch. 4 "AC Windings: Their EMF and MMF": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB 3102.5-1993 Quantities and Units — Electricity and Magnetism, State Bureau of Technical Supervision, 1993 (unit and symbol conventions for phase difference φ, item 5-43)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (guaranteed power factor, tolerance -1/6(1-cosφ), 1% negative-sequence supply condition)
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation and Standardization Administration of China, 2023 (measurement of voltage, current, power and frequency; power-factor calculation)
- GB/T 2900.25-2008 Electrotechnical Terminology — Rotating Electrical Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008 (terms for phase and phase sequence)
