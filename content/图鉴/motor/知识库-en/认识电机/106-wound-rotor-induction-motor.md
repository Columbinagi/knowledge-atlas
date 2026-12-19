## 106. Wound-Rotor Induction Motor

- id: `wound-rotor-induction-motor`
- 主题: `t1`

### 你可能会说

> That big crane motor has three copper slip rings on the shaft end, and the old hand connects an external resistor bank at starting — how should this arrangement be read on a drawing?

### 是什么
The wound-rotor induction motor is the second rotor concept of the induction family: the rotor carries real windings brought out through slip rings and brushes, so external resistance can reshape starting torque and current — the machine is still an induction motor running on slip.

### 别名
Slip-ring motor、Wound-rotor machine、Slip-ring induction motor、Ring motor

### 正文分点
#### Same stator, one different rotor
The stator is interchangeable with a cage machine of the same frame: same laminated core, same three-phase winding in the slots, same frame and end shields. Everything happens at the rotor. Instead of die-cast cage bars, the rotor slots carry a real three-phase formed winding, usually star-connected, with the three ends brought out through slip rings on the shaft. Three rings are typical (the neutral point stays inside the rotor); four-ring versions also bring the neutral out (typical value, varies by manufacturer). This single change turns the rotor circuit from a sealed one-piece part into a circuit that can take external elements — the physical premise for every starting characteristic that follows.
#### Slip and rotor frequency: what the resistor really moves
The speed relation of an induction machine is s = (n₁ − n)/n₁, and the rotor current frequency is f₂ = s·f₁. Rated slip s_N is typically 1%–5% (larger on small machines, smaller on large ones; typical values, varies by manufacturer); at standstill s = 1, so the rotor frequency equals the line frequency.
Each rotor phase has a resistance R₂ and a leakage reactance X₂. The slip at which torque peaks follows s_m = s_N·(λ + √(λ²−1)), where λ is the breakdown-torque ratio. Inserting external resistance R_ext shifts that peak in proportion to the total rotor resistance: s_m′ = s_m·(R₂+R_ext)/R₂, while the peak torque itself does not change. That is the precise statement of "a resistor does not raise the maximum torque, it moves the maximum-torque point toward standstill".
Work an example: with s_N = 2% and λ = 2.2, s_m ≈ 0.02×(2.2+1.96) ≈ 8.3%. To push s_m′ to 1 (peak torque right at standstill), the total rotor resistance must be 1/0.083 ≈ 12 times R₂, so the external resistance is about 11 times the rotor resistance per phase. Starting torque is then close to the breakdown torque (about 2.2 times rated) while starting current falls because the rotor circuit impedance has risen. The practical reading: resistor steps are not "a bit of resistance" — they are calculated from the target s_m.
The cost hides in energy: air-gap (slip) power is P_s = s·P_ag with P_ag the electromagnetic power. At standstill s = 1, so nearly all of that power becomes copper loss in the external resistors. Resistor banks are therefore rated for short-time duty, and the number and spacing of starts are limited by their thermal capacity — the fundamental reason a wound-rotor machine suits a few heavy starts and not frequent cycling.
#### Stepping the resistance out, and switching shocks
All resistance is in at start, then shorted out in steps as speed rises — typically 3–5 steps (typical values, depends on rating and starting requirement). At each step torque jumps up and then decays with speed; cutting too fast produces current and mechanical shocks, cutting too slowly overheats the resistors and stretches the start. Time or current relays sequence the steps; after the last step the machine runs on its natural characteristic, exactly like a cage motor.
Two alternatives: a frequency-sensitive resistor (iron-core saturable resistor) drops its effective resistance automatically as rotor frequency falls — smooth, contactless, at the cost of poor power factor, lower starting torque than stepped resistance, and no speed control; a liquid resistor varies resistance by electrode spacing or electrolyte level — smooth and adjustable, common on large ball mills and cement kilns, at the cost of maintaining the liquid (evaporation, scaling, freezing).
On the test side, starting capability is pinned down by the locked-rotor test (rotor winding short-circuited) and the rotor open-circuit voltage measurement of GB/T 1032-2023 — together they describe what the machine can do at start.
#### Slip rings and brushes: the price of bringing current out
Slip rings connect the rotating rotor circuit to a stationary external circuit; brushes are pressed onto the ring surface by springs. Good contact depends on a uniform oxide film (brown patina) on the ring. Insufficient pressure, an eccentric or rough ring, and the film breaks down — giving sparking, blackened rings and fast brush wear.
Large machines often have a brush-lifting and short-circuiting device: after the start the rings are shorted and the brushes lifted, so running current bypasses the brushes and both wear and contact loss disappear. Small and medium machines usually omit it for cost, and brushes become a scheduled service point — check remaining brush length, spring pressure and carbon dust in the brush holders, and blow out the ring chamber, because carbon dust plus moisture drags down the insulation resistance of the rings to earth.
Contact voltage drop and friction are real efficiency losses, and they are part of why a wound-rotor machine is less efficient than a cage machine in the same frame.
#### Common variants (typology)
| Scheme | Starting torque | Starting current | Smoothness and maintenance | Typical use |
|---|---|---|---|---|
| Wound rotor + stepped resistors | High, up to breakdown torque | Low (rotor resistance inserted) | Stepped switching, resistor heating | Cranes, hoists, older heavy-duty equipment |
| Wound rotor + frequency-sensitive resistor | Medium | Low | Smooth, contactless, poor power factor | Fans, pumps with light starting load |
| Wound rotor + liquid resistor | High | Low | Smooth and adjustable, liquid upkeep | Large ball mills, cement kilns |
| Cage + soft starter | Low (voltage reduction also cuts torque) | Medium | Smooth but voltage-only | Light or no-load starts |
| Cage + inverter | High (constant torque at low frequency) | Low (current-limited) | Smooth, speed control, energy saving | The mainstream choice for new projects |
One-line criterion: for "heavy start, no speed control, few starts" the wound rotor still fits; for "start + speed control + energy saving" a cage motor with an inverter, or a PMSM, already covers it — and the rings and resistor bank become a maintenance liability rather than an asset.
#### Failure modes and field checks
- One rotor phase open (burnt ring, stuck brush, broken lead or resistor): the rotor runs on two phases only, starting torque collapses and a loaded start becomes difficult; in running, stator phase currents unbalance and vibration rises. Check: measure the three rotor phase resistances with the DC-resistance method of GB/T 1032-2023 — a phase-to-phase deviation above 2% calls for investigation (typical field criterion); then check for a brush stuck in its holder and for burnt marks on the rings.
- Brush sparking: blackened ring surface, fast brush wear, carbon in the holders. Check: brush life noticeably shorter at the same duty and ring temperature rising; inspect spring pressure, brush grade, ring roundness and eccentricity.
- External resistor overheating or an open element: too-frequent starting, poor ventilation, or resistance set too low. Check: discoloured resistor elements, resistance drift beyond ±5% (typical criterion), asymmetrical starting current waveform.
- Falling ring insulation: carbon dust plus moisture. Check: insulation resistance of rings to earth with a 500 V megohmmeter below 1 MΩ requires cleaning and drying (typical field criterion); a breakdown trips the breaker outright.
#### How to use the clauses
- GB/T 1032-2023, Test methods for three-phase induction motors: locked-rotor test, rotor open-circuit voltage measurement and DC resistance measurement all come from it — the basis for verifying starting performance and rotor-circuit integrity; the locked-rotor test is run with the rotor winding short-circuited as the standard requires.
- GB/T 755-2025, Rotating electrical machines — Rating and performance: duty types (continuous / short-time / intermittent) and temperature-rise limits. Crane-duty wound-rotor machines are often rated short-time or intermittent, so align the duty type before comparing power ratings; judging an intermittent duty with a continuous rating mismatches both temperature rise and life.
- GB/T 4831-2016, Methods for compiling product models of rotating machines: the product code reads the rotor type directly — YR for a wound-rotor three-phase induction motor, Y for a cage type. The first segment of the model tells the buyer which rotor is inside without opening the machine.
- GB/T 2900.25-2008, Electrotechnical terminology — Rotating electrical machines: authoritative definitions of slip, wound rotor and related terms; use its wording in technical agreements.
- GB 18613-2020, Minimum allowable values of energy efficiency and energy efficiency grades for motors: covers general-purpose three-phase induction motors up to 1 000 V, 50 Hz, 120 W–1 000 kW (single speed, continuous duty). Wound-rotor machines are mostly short-time or intermittent duty, so check the standard's duty and design clauses before applying an efficiency class directly.

Boundary: this card covers only how the wound rotor is brought out, what external resistance does at start, and the field failure criteria; slip-ring and brush structure belongs to [[rotor-assembly|Rotor Assembly]], the cage comparison to [[squirrel-cage-induction-motor]], and starting methods and inverters to t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Longitudinal section at the slip-ring end (upper half, cut along the axis): a 4 mm air gap separates the stator core from the rotor core; the rotor-winding leads run inside the shaft bore to three slip rings; three brushes press on the rings and wires lead to three external resistors. Stator hatching at 45 degrees, rotor hatching at -45 degrees, dense hatching on the rings; the air gap and the shaft bore are left blank">
  <defs>
    <pattern id="hatch-106e-st" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-106e-rt" width="6" height="6" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-106e-sh" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="9" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-106e-sr" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--text-3)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="30" y1="190" x2="300" y2="190" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="7 4"/>
    <rect x="58" y="66" width="192" height="56" fill="url(#hatch-106e-st)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="88" y="126" width="142" height="40" fill="url(#hatch-106e-rt)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="40" y="166" width="252" height="24" fill="url(#hatch-106e-sh)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="228" y="170" width="64" height="20" fill="var(--surface)"/>
    <line x1="228" y1="170" x2="292" y2="170" stroke="var(--text-3)" stroke-width="1.2"/>
    <path d="M226 148 Q236 164 244 171 H290" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M226 155 Q240 168 246 176 H290" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M226 162 Q244 172 248 181 H290" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="252" y="154" width="8" height="36" fill="var(--surface)"/>
    <rect x="252" y="154" width="8" height="36" fill="url(#hatch-106e-sr)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="268" y="154" width="8" height="36" fill="var(--surface)"/>
    <rect x="268" y="154" width="8" height="36" fill="url(#hatch-106e-sr)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="284" y="154" width="8" height="36" fill="var(--surface)"/>
    <rect x="284" y="154" width="8" height="36" fill="url(#hatch-106e-sr)" stroke="var(--text-2)" stroke-width="2"/>
    <rect x="250" y="142" width="12" height="12" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1.8"/>
    <rect x="266" y="142" width="12" height="12" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1.8"/>
    <rect x="282" y="142" width="12" height="12" fill="var(--orange)" stroke="var(--text-2)" stroke-width="1.8"/>
    <path d="M256 142 V132 H300 V72 H308" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M272 142 V128 H304 V88 H308" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
    <path d="M294 148 V104 H308" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="308" y="56" width="84" height="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.8"/>
    <path d="M308 72 H316 L321 66 L327 78 L333 66 L339 78 L345 66 L351 78 L357 66 L363 78 L369 66 L375 78 L380 72 H392" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M308 88 H316 L321 82 L327 94 L333 82 L339 94 L345 82 L351 94 L357 82 L363 94 L369 82 L375 94 L380 88 H392" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M308 104 H316 L321 98 L327 110 L333 98 L339 110 L345 98 L351 110 L357 98 L363 110 L369 98 L375 110 L380 104 H392" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <text x="392" y="48" text-anchor="end" fill="var(--text-2)">External resistors</text>
    <line x1="78" y1="48" x2="78" y2="66" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="44" fill="var(--text-2)">Stator core</text>
    <line x1="76" y1="144" x2="104" y2="126" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="150" fill="var(--text-2)">Rotor core</text>
    <line x1="304" y1="144" x2="294" y2="149" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="308" y="148" fill="var(--text-2)">Brushes</text>
    <line x1="304" y1="180" x2="292" y2="178" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="308" y="184" fill="var(--text-2)">Slip rings</text>
    <text x="200" y="216" text-anchor="middle" font-size="12" fill="var(--text-3)">Longitudinal section: slip rings feed external resistors</text>
  </g>
</svg>
```

### 一句话
Slip rings bring the rotor winding out; starting resistors cut current and lift torque.

### 使用场景
**什么时候用**
- Heavy-start duty: cranes, hoists, ball mills needing high starting torque with limited current
- Keeping an existing slip-ring machine in a legacy line, leaving the supply untouched
- Situations where torque behavior must be switched manually or automatically during starting

**什么时候不用**
- Efficiency-first continuous running — the resistor stage and ring losses are a burden
- New projects — inverter-fed cage motors or PMSMs cover these needs today
- Maintenance-free requirements — slip rings and brushes are a periodic service item

### 主线位置
当前: 1
标题: Know the machine
说明: Fourth type card: it exposes "how the rotor is connected out" as a design variable and shows why heavy starting used to be hard

1. Compare with the cage type —— same stator, different rotor scheme
2. Follow the rings —— how the winding reaches outside the machine
3. Work the start —— why maximum-slip resistance both limits current and raises torque
4. Back to the main line —— how a modern inverter replaces this whole mechanism

### 容易混淆
- vs **Squirrel-cage induction motor**：same stator and principle; the entire difference is adjustability — a maintenance-free one-piece cage versus windings, rings, brushes and a resistor cabinet.
- vs **Synchronous generator rotor**：a generator's excitation rotor also uses rings, but carries DC excitation current; here the rings bring out induced rotor currents — a completely different purpose.
- vs **Inverter soft-start**：external resistance acts on the rotor side, an inverter acts on the stator frequency; both solve the starting problem by different routes.

### 选择题
With the external resistance at its maximum step, compared with resistance fully shorted, what happens to the starting current and starting torque of a wound-rotor induction motor?
- A. Current higher, torque lower
- B. Current lower, torque higher
- C. Both lower
- D. Both higher
答案: B
解析: Inserted rotor resistance raises the rotor circuit impedance, limiting current, while moving the peak-torque region toward standstill, so starting torque rises; leaving resistance in continuously only wastes energy.

### 接下来学什么
- [[squirrel-cage-induction-motor]] —— look back at the maintenance-free sibling of this family
- [[torque-generation-basics]] —— to trace the physical root of "where torque comes from", go to electromagnetic basics
- [[permanent-magnet-synchronous-motor]] —— the main-line type; slip rings versus magnets is the contrast of two routes

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.1 Structure and Operating States of Three-Phase Induction Machines and 5.9 Starting, Deep-Bar and Double-Cage Motors: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008《电工术语 旋转电机》Electrical Terminology - Rotating Electrical Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2008
- GB/T 1032-2023《三相异步电动机试验方法》Test Methods for Three-Phase Induction Motors: State Administration for Market Regulation and Standardization Administration of China, 2023 (locked-rotor, rotor open-circuit voltage and DC resistance tests — starting behaviour and rotor-circuit integrity)
- GB/T 755-2025《旋转电机 定额与性能》Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2025 (duty types and temperature-rise limits; wound-rotor machines are often rated short-time or intermittent)
- GB/T 4831-2016《旋转电机产品型号编制方法》Methods for Compiling Product Models of Rotating Machines: General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (YR = wound-rotor three-phase induction motor, Y = cage type)
- GB 18613-2020《电动机能效限定值及能效等级》Minimum Allowable Values of Energy Efficiency and Energy Efficiency Grades for Motors: State Administration for Market Regulation and Standardization Administration of China, 2020 (check duty and design clauses; wound-rotor machines do not simply take an efficiency class)
