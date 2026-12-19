## 632. Motor Vibration

- id: `motor-vibration`
- 主题: `t6`

### 你可能会说

> The motor just shuddered — is it an electromagnetic or a mechanical issue? How is vibration measured and judged?

### 是什么
Motor vibration comes from three families: electromagnetic (magnetic pull and cogging), mechanical (unbalance and bearings), aerodynamic (the fan) — the field separates them by the "power-off moment" and characteristic frequencies, and rates them by limit grades keyed to shaft centre height, not by feel.

### 别名
Motor vibration、Vibration severity、Vibration rating、NVH's V

### 正文分点
#### Three sources, three frequency signatures
Electromagnetic: radial force waves across the air gap and cogging torque, whose components are twice the supply frequency (100 Hz on a 50 Hz grid) and its multiples, plus slot-passing frequencies (slots × rotation frequency); it vanishes the instant power is removed — the watershed against mechanical vibration. Mechanical: residual rotor unbalance gives 1× rotation vibration; coupling misalignment, shaft bow and loose fits give mostly 2× with 3×, 4× harmonics; rolling-bearing defects are high-frequency impacts at non-integer multiples of rotation (inner-race fault frequency and sidebands). Aerodynamic: blade-pass frequency = blades × rotation and its harmonics, tracking speed and independent of load. Each family has a place on the spectrum, so "read the frequency" beats "feel the casing".

#### How to measure: conditions decide more than the instrument
Measure under the conditions of GB/T 10068-2020: uncoupled from load and prime mover, voltage and frequency at rated values; a keyed shaft extension must be fitted with a half key (the half key changes the unbalance, so measuring without it is measuring a different rotor); inverter-driven machines at the type-test speed; DC machines from a low-ripple supply. Measuring points are radial on the bearing housings (horizontal and vertical), band 10–1000 Hz, reading velocity r.m.s. (mm/s); the type test records displacement (μm) and acceleration (m/s²) as well, the routine test only velocity, leaving a comparable baseline for acceptance. Pick the bearing housing, not the thin cowl or frame wall — local wall vibration is amplified and you measure the cowl, not the rotor.

#### How to rate: grades by centre height, class A is the floor
GB/T 10068-2020 splits vibration into classes A and B, with limits in three shaft-centre-height bands and separate displacement, velocity and acceleration limits for free-suspension (resilient) and rigid mounting. The velocity limits: class A free-suspension 1.6 mm/s for 56≤H≤132, 2.2 mm/s for 160≤H≤280, 2.8 mm/s for H≥315; class A rigid 1.3, 1.8 and 2.3 mm/s; class B free-suspension 0.7, 1.1 and 1.8 mm/s, class B rigid 0.9 and 1.5 mm/s (displacement and acceleration limits are in Table 1 of the standard and are not reproduced here). Absent special requirements, class A applies; class B only when the buyer asks for tighter vibration at order. Vertical machines and horizontal machines without feet follow the limits of a B3 machine of the same centre height. Manufacturer and user readings within 10% of each other count as basically equal — useful in the field: a reading a little above the factory value should first be checked for instrument and mounting differences before being called a failure.
Besides the machine limits, broadband evaluation at non-rotating parts (bearing housings) follows the zone scheme of ISO 20816-1:2016 (zones A/B/C/D), complementing the motor-specific limits of GB/T 10068: one judges "can this machine keep running", the other "did this motor leave the factory acceptable".

#### The design-side vibration budget
Vibration is budgeted at design time, not cured at the test bench: rotor balance grade (GB/T 9239.1-2006, commonly G2.5, meaning the centre-of-gravity velocity at top operating speed stays within 2.5 mm/s; via e＝G/ω, about 8 μm eccentricity at 3000 r/min); critical speeds kept clear of operating speed ([[critical-speed-check|Critical Speed Check]]); electromagnetic force waves suppressed by skew, slot-pole pairing and even air gap; structure, finally, carries vibration away instead of amplifying it through frame stiffness and foot faces. Fan-side excitation belongs to [[fan-cowl-and-fan|Fan Cowl and Fan]]. Balancing, foot levelling and alignment are the three entry points in manufacturing and installation — check them first when limits are exceeded (installation in [[lifting-and-feet|Lifting and Feet]], alignment in [[alignment-and-coupling|Alignment and Coupling]]).

#### Failure signatures and field criteria
① Dominant 1×, decaying slowly as the rotor coasts after power-off: unbalance; criterion is 1× clearly above 2× and growing with the square of speed; cure is rebalancing. ② 2× prominent (often with 3×, 4×) and axial vibration high: misalignment or shaft bow; criterion is 2× approaching or exceeding 1× with roughly 180° phase difference across the coupling. ③ Vibration gone the instant power is cut: electromagnetic source — check air-gap eccentricity, winding faults, supply harmonics. ④ A lone 100 Hz peak (50 Hz supply) growing with voltage: twice-supply-frequency magnetic vibration, typical of air-gap eccentricity or a loose stator core. ⑤ High-frequency non-integer impacts with rising bearing temperature and noise: bearing defect; criterion is an acceleration r.m.s. or envelope-spectrum fault-frequency family. ⑥ Readings creeping up over running hours: loose anchor bolts or poorly seated shims (see [[lifting-and-feet|Lifting and Feet]]).
Numeric criteria: velocity r.m.s. above the class A limit for the centre height and mounting is a failure; acceptance re-measurement differing from the factory value by more than 10% should be repeated to exclude instrument effects; two readings at the same point minutes apart differing by more than 20% mean unstable conditions and cannot be used for a verdict (field practice). A shutdown threshold is not in the standard — the standard only grades; users may agree one in the technical specification, e.g. class B as the alarm line and class A as the trip line.

Boundary: this card covers only the source split, measuring conditions, rating and field criteria; the balancing process belongs to [[rotor-balancing]], critical-speed checks to [[critical-speed-check]], limit tables and clauses to [[vibration-limit-standards]], and the noise side to [[motor-noise-nvh]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Vibration spectrum sketch (curve view): frequency on the horizontal axis, velocity on the vertical, three peaks marking 1x unbalance, twice supply frequency magnetics and fan blade-pass frequency">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="56" y1="176" x2="350" y2="176" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="56" y1="176" x2="56" y2="48" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M354 176 l-9 -4 v8 Z" fill="var(--gray-4)"/>
    <path d="M56 44 l-4 9 h8 Z" fill="var(--gray-4)"/>
    <text x="352" y="196" text-anchor="end" font-size="12" fill="var(--text-3)">freq Hz</text>
    <text x="56" y="40" text-anchor="middle" font-size="12" fill="var(--text-3)">mm/s</text>
    <path d="M56 174 L88 174 L100 72 L112 174 L188 174 L200 102 L212 174 L278 174 L290 132 L302 174 L346 174" fill="none" stroke="var(--brand)" stroke-width="2"/>
    <text x="126" y="34" text-anchor="middle" font-size="13" fill="var(--text)">1× unbalance</text>
    <line x1="112" y1="40" x2="101" y2="69" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="258" y="62" text-anchor="middle" font-size="13" fill="var(--text)">2× magnetic</text>
    <line x1="242" y1="68" x2="203" y2="99" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="326" y="112" text-anchor="middle" font-size="13" fill="var(--text)">Blade aero</text>
    <line x1="310" y1="118" x2="292" y2="130" stroke="var(--text-3)" stroke-width="1.2"/>
  </g>
</svg>
```

### 一句话
Three spectrum peaks: 1× unbalance, 2× magnetic, blade frequency aero

### 使用场景
**什么时候用**
- First-pass localization of field vibration complaints
- Checking vibration grades in acceptance tests
- Re-measuring after balancing, alignment or foot corrections

**什么时候不用**
- The balancing process itself — the balancing card
- Critical-speed analysis — that card
- Limit details — the vibration-limits card

### 主线位置
当前: 3
标题: 拆解部件
说明: The mechanical dynamic's checkup: three sources, measuring conditions, graded rating

1. Name the sources —— electromagnetic, mechanical, aerodynamic
2. Learn triage —— power-off test + characteristic frequencies
3. Measure right —— bearing-house velocity, no load, half key
4. Know the interface —— balance, critical, alignment as the vibration budget

### 容易混淆
- vs **Noise (NVH)**：vibration is structural response, noise is acoustic radiation — same origins, different outlets and measures.
- vs **Unbalance vs balancing**：unbalance is a state, balancing a process — diagnosis versus treatment.
- vs **Critical speed**：critical speed is a shaft-system resonance point (a speed); unbalance is an excitation — resonance versus excitation.

### 选择题
A running motor vibrates noticeably; the vibration vanishes the instant power is cut. The most likely source?
- A. Electromagnetic force waves (magnetic pull or cogging)
- B. Rotor unbalance
- C. Fan aerodynamics
- D. Loose foundation
答案: A
解析: Vibration that dies instantly with power removed comes from the electromagnetic path; unbalance and aero decay with coasting, and a loose foundation does not care about power.

### 接下来学什么
- [[rotor-balancing]] —— removing the top mechanical source
- [[vibration-limit-standards]] —— where the rating limits live

### 来源
- GB/T 10068-2020 Mechanical Vibration of Machines with Shaft Centre Heights of 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2020 (measuring conditions, points, band, class A/B limits)
- GB 10068-2008 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: Standardization Administration of China, 2008 (superseded by GB/T 10068-2020; kept for clause history)
- ISO 20816-1:2016 Mechanical vibration — Measurement and evaluation of machine vibration — Part 1: General guidelines: ISO, 2016 (zone evaluation on non-rotating parts)
- GB/T 9239.1-2006 Mechanical Vibration — Balance Quality Requirements for Rotors in a Constant (Rigid) State — Part 1: Specification and Verification of Balance Tolerances: Standardization Administration of China, 2006 (balance grades and residual unbalance)
