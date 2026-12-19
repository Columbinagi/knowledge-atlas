## 804. Speed Range Design

- id: `speed-range-design`
- 主题: `t8`

### 你可能会说

> How is a range like "base 3000, max 9000" set? What does doubling the speed extension really cost?

### 是什么
Speed range design answers "where is the base speed and how far can it extend": base speed is set by voltage versus back-EMF, extension is bought with field weakening at the cost of torque; once the range is fixed, pole pairs and inverter voltage follow together.

### 别名
Base speed and extension ratio、Constant-power region、Speed span、High-speed region design

### 正文分点
#### Setting the base speed
Base speed is where back-EMF reaches the bus-voltage ceiling (including modulation margin) — the end of the constant-torque region; below it, full torque; above it, torque falls with speed through the constant-power region (see [[voltage-equation-and-emf-limit|Voltage Equation and the EMF Limit]] and [[power-torque-speed-relation|Power, Torque and Speed]]).

#### The price of the extension ratio
The field-weakening region continuously applies negative d-axis current to "cancel" surplus flux: copper loss rises, efficiency drops, available torque shrinks; going from ratio 2 to 3 is not linear — the deeper the weakening, the less torque the same current buys (see [[field-weakening-concept|Field Weakening Concept]]).

#### The mechanical bill at high speed
Speed raises three mechanical bills: bearing life (speed × load), rotor strength (magnet centrifugal stress grows with speed squared), and critical-speed distance (see [[bearing-life-design|Bearing Life Check]], [[mechanical-check-design|Mechanical Check]], [[critical-speed-check|Critical Speed Check]]) — high speed is not decided by electromagnetics alone.

#### Trade-off order
First fix the load's power-speed demand curve, then base speed and extension ratio, and only then close the loop on pole pairs (PMSM — a permanent magnet synchronous motor, with magnets on the rotor turning in step with the field) and the voltage window — doing it backwards (poles first, speed later) guarantees rework (see [[pole-pairs-in-pmsm|Pole Pairs in a PMSM]]).

#### The base-speed formula, with a worked example
Take a PMSM with DC bus U_dc = 400 V, pole pairs p = 4 and per-phase magnet flux linkage (peak) λ_m = 0.11 Wb; six steps set the range:
1) Phase-voltage peak ceiling: the maximum phase-voltage peak in the SVPWM linear region = U_dc/√3 ≈ 231 V; keeping a 10% modulation margin (typical practice) gives E_max ≈ 0.9 × 231 ≈ 208 V.
2) Back-EMF peak E = 2π·p·(n/60)·λ_m; setting E = E_max gives the base speed n_b = 60 × 208 / (2π × 4 × 0.11) ≈ 4514 r/min, rounded to 4500 r/min in practice.
3) Set top speed 12000 r/min; extension ratio = 12000 / 4500 = 2.67.
4) Back-EMF at 12000 r/min: E = 2π × 4 × (12000/60) × 0.11 ≈ 553 V, i.e. 553/208 ≈ 2.66 × the ceiling — field weakening must reduce flux to 208/553 ≈ 0.376 of its value to keep rising.
5) Torque at 60 kW: T_base = 9550 × 60 / 4500 = 127 N·m; T_12000 = 9550 × 60 / 12000 = 47.8 N·m.
6) Result: base 4500 r/min, ratio 2.67, constant-power region covering 60 kW; the pass criteria are demanded torque at top speed ≤47.8 N·m and weakening current within controller limits and winding temperature rise (F class 105 K) — both must pass for the range to stand.
Cross-check: with a 300 V bus, the same flux and poles put base speed at ≈ 3386 r/min by voltage ratio and the extension ratio at 12000/3386 = 3.54 — bus voltage is the numerator, so the declared base speed must be checked at the minimum bus voltage, not at full charge.

#### Voltage window and a second check on pole pairs
- Base speed scales as n_b ∝ U_dc/(p·λ_m): raise the bus and base speed rises; lower the flux and base speed rises but torque per amp falls; add poles and base speed falls while frequency at a given speed rises. Trade all three in one table, never one at a time.
- Frequency check: f = p·n/60. At 12000 r/min with p = 4, f = 800 Hz; with p = 6, f = 1200 Hz — switching frequency, iron loss, controller sampling and current-loop bandwidth all have to be checked (see [[inverter-matching|Inverter Matching]]).
- The second flux account: a 20% lower λ_m raises base speed by 25% but also cuts torque per amp by about 20%; trading peak torque for top speed is a transaction, not free margin.
- Voltage-utilisation robustness: a 10% bus dip (supply sag, heavy-current drop, cold internal resistance) lowers base speed proportionally; size the design point at the minimum bus voltage, and only then is the high-speed margin real.

#### Three mechanical checks at high speed
Double the speed and the three mechanical bills grow at different exponents:
- Critical speed: engineering practice takes "first critical ≥ 1.25 × top operating speed" (1.25 is a common criterion, not a mandatory standard value); 12000 r/min means first critical ≥15000 r/min. A first critical inside the operating range is a resonance risk (see [[critical-speed-check|Critical Speed Check]]).
- Rotor strength: centrifugal stress in magnets and the retaining sleeve scales with ω²; 4500 → 12000 is (12000/4500)² ≈ 7.1 times; magnet tensile strength and sleeve interference are calculated at top speed, not at base speed (see [[mechanical-check-design|Mechanical Check]]).
- Bearing life: L10h = (C/P)³ × 10⁶/(60n); at the same load life is inversely proportional to speed, so 12000 r/min gives 1/2.67 of the 4500 r/min life (rating-life formula of GB/T 6391-2010; 20000–40000 h is a common design target, typical values varying with application) (see [[bearing-life-design|Bearing Life Check]]).
- Balancing: high-speed rotors are balanced per the rigid-rotor methods and tolerances of GB/T 9239.11-2025, with the balance grade chosen for the top operating speed; the same unbalance produces 7.1 times the centrifugal force at 12000 r/min as at 4500.

#### Common variants (typology)
For the same "base 4500, top 12000" requirement, four routes, compared:
- Raise the bus voltage (400 V to 800 V): base speed roughly doubles, weakening becomes shallow and high-speed efficiency improves; the price is a whole new class of device voltage rating, insulation, safety clearances and cost — 400 V platform parts cannot be reused.
- Lower the flux linkage λ_m (less magnet or a changed magnetic circuit): base speed rises and high-speed weakening is shallow; the price is lower torque per amp and worse low-speed acceleration and overload.
- Add pole pairs: frequency at a given speed rises and base speed falls (n_b ∝ 1/p), which suits low-speed direct drive, not high speed; for 12000 r/min it is worse (800 Hz is already high, 1200 Hz harder).
- Add a two-speed gearbox: low gear for acceleration, high gear for top speed, so the motor does not have to extend to 12000 on its own; the price is a shift mechanism, an extra efficiency chain, cost and more reliability parts.
Conclusion: the extension ratio is not a single electromagnetic number but a combined decision of "voltage platform + flux + pole pairs + transmission"; fix the platform voltage first, compute the ratio from the speed demand, and choose pole pairs last.

#### Failure modes and field criteria
- Base speed overestimated (computed at a full bus): the real bus sags, weakening starts early, the high-speed current loop saturates and torque collapses. Criteria: measured high-speed torque below the envelope, flattened current waveform, bus utilisation saturating for long periods.
- Extension ratio too large: weakening d-axis current stays high, copper loss and temperature rise climb. Criteria: high-speed winding rise above the GB/T 755-2025 limit (F class, 105 K), high-speed efficiency well below the efficiency map, controller d-axis current near its limit.
- Critical speed inside the operating range: vibration spikes during run-up, sometimes the drive cannot pass a certain speed. Criteria: vibration assessed per GB/T 10068-2020 exceeds limits at a specific speed, a peak appears in the run-up curve; a first critical below 1.25 × top speed fails.
- Insufficient rotor strength: magnets or the sleeve shift and crack at speed. Criteria: back-EMF changes after high-speed running, vibration and noise spike, teardown shows magnet cracks or sleeve deformation (see [[mechanical-check-design|Mechanical Check]]).
- Undersized bearing or wrong lubricant: L10h too short, early spalling. Criteria: L10h computed per GB/T 6391-2010 below the 20000 h target, temperature rise and vibration rising together, raceway spalling on teardown.

#### How to use the standard clauses
- GB/T 18488-2024 Drive motor system for electric vehicles: top speed, rated and peak capability, test methods and inspection rules for vehicle drive systems.
- GB/T 755-2025 Rotating machinery — Ratings and performance: ratings and temperature-rise limits for industrial machines; the speed range must be declared together with the duty type.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft centre heights 56 mm and above — Measurement, evaluation and limits: high-speed vibration assessment (limits graded by shaft centre height and mounting).
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors in a rigid state: balancing methods and tolerances for high-speed rotors.
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life: the basis for the L10h calculation.
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers and flange numbers: frame-to-power and frame-to-dimension interfaces.
- Note: the 1.25 × critical-speed margin is an engineering criterion, not a mandatory standard value; when writing it into a design file, state the basis (company design rules or contract) rather than presenting it as a standard clause.

Boundary: this card covers only how the speed range is set and how the extension ratio and mechanical checks are specified; field-weakening physics belongs to [[field-weakening-concept]], the inverter voltage window and controller matching to [[inverter-matching]], slot-pole pairing to [[slot-pole-combination]], the detailed mechanical checks to [[mechanical-check-design]], [[critical-speed-check]] and [[bearing-life-design]], and test methods to [[test-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (one view type: curve): torque-speed envelope — a flat constant-torque line below base speed, then torque falls with speed in the field-weakened constant-power region">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="50" y1="40" x2="50" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="50" y1="180" x2="370" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="32" y="48" font-size="12" fill="var(--text-2)">T</text>
    <text x="352" y="198" font-size="12" fill="var(--text-2)">n</text>
    <line x1="50" y1="82" x2="190" y2="82" stroke="var(--brand)" stroke-width="2.2"/>
    <path d="M190 82 C 240 106, 305 136, 362 152" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
    <line x1="190" y1="82" x2="190" y2="180" stroke="var(--orange)" stroke-width="1" stroke-dasharray="5 4"/>
    <text x="190" y="198" text-anchor="middle" font-size="13" fill="var(--orange)">Base speed</text>
    <text x="112" y="68" text-anchor="middle" font-size="13" fill="var(--text-2)">Constant torque</text>
    <text x="300" y="160" text-anchor="middle" font-size="12" fill="var(--text-2)">Constant power</text>
    <text x="50" y="214" font-size="12" fill="var(--text-3)">Curve: top/base ratio; deep weakening cuts torque</text>
  </g>
</svg>
```

### 一句话
Constant torque below base speed; field weakening above it.

### 使用场景
**什么时候用**
- Writing the rated/top-speed clauses of the spec table
- Assessing the true cost of "going faster" (weakening + mechanics)
- Tracing high-speed-region symptoms of falling torque and efficiency

**什么时候不用**
- The electromagnetics of weakening — see [[field-weakening-concept|Field Weakening Concept]]
- How EMF pushes the voltage ceiling — see [[voltage-equation-and-emf-limit|Voltage Equation and the EMF Limit]]
- The worked example — see [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 4
标题: Learn the design
说明: The spec table's second spine: base speed and extension ratio allocate all electromagnetic and mechanical margin

1. Fix the power-speed demand —— the load side decides
2. Fix the base speed —— backed out of the voltage window
3. Fix the extension ratio —— efficiency and mechanical cost together
4. Close the loop on poles and voltage —— linked with [[inverter-matching|Matching with the Inverter]]

### 容易混淆
- vs **Field-weakening control (algorithm)**：this card is the design decision of "how much extension and at what cost"; the control itself is part 4's domain.
- vs **Pole-pair selection**：pole pairs are a downstream result of base speed and frequency, not a parallel option — speed range first, poles after.
- vs **Constant-power region**：a PMSM's "constant power" is an approximated operating region via weakening, sourced differently from a DC machine's commutation-based constant power.

### 选择题
Raising the extension ratio from 2 to 3, which cost increases directly and inevitably?
- A. Magnet mass
- B. Field-weakening current and the associated copper loss
- C. Frame size
- D. Slot count
答案: B
解析: Deeper weakening demands larger d-axis demagnetizing current; copper loss grows with its square and efficiency drops. Magnet mass, frame size and slot count have no necessary relation to the ratio.

### 接下来学什么
- [[slot-pole-combination]] —— with the speed range fixed, how slots pair with poles
- [[inverter-matching]] —— the other side of the voltage window: the inverter

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 7 "Adjustable-Speed Permanent Magnet Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.2: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 18488-2024 Drive Motor System for Electric Vehicles: SAMR and SAC, 2024
- GB/T 755-2025 Rotating Machinery — Ratings and Performance (published 2025-08-01, in force 2026-02-01; identical to IEC 60034-1:2022): SAMR and SAC, 2025
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Centre Heights 56 mm and Above — Measurement, Evaluation and Limits: SAMR and SAC, 2020
- GB/T 9239.11-2025 Mechanical Vibration — Rotor Balancing — Part 11: Procedures and Tolerances for Rotors in a Rigid State: SAMR and SAC, 2025
- GB/T 6391-2010 Rolling Bearings — Dynamic Load Ratings and Rating Life: AQSIQ and SAC, 2010
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers: SAMR and SAC, 2025
