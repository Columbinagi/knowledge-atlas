## 830. Matching with the Reducer

- id: `reducer-matching`
- 主题: `t8`

### 你可能会说

> Why build a long, slender motor plus a gearbox instead of one big-torque slow motor?

### 是什么
The reducer redistributes speed and torque: a high-speed, low-torque motor plus a reducer equals low-speed, high-torque output; matching means fixing the ratio and gear arrangement so the motor lives in its efficient region while the output meets the load spectrum. Get the ratio wrong and the rated point, peak capability, efficiency map and bearing duty all drift off optimum together, so matching follows one order: requirement → ratio → reflected checks.

### 别名
Reduction-ratio matching、Gearbox matching、Transmission-ratio design、Electro-mechanical matching

### 正文分点
#### Why reduce at all
At equal output power, higher speed means lower torque (P = T·n/9550), so the motor can be smaller and lighter — the root reason for the "high-speed, low-torque" route; yet the load end (wheels, drums, lead screws) wants slow, heavy torque, so a reducer must redistribute speed and torque in between. This is the principle behind the passenger-car mainstream of "high-speed motor + single-stage reduction" (common practice in passenger-car drive systems as of 2025). The reducer is not free: a single gear stage typically runs 97%–98% efficient (typical values, varying with supplier, lubrication and duty), and it adds weight, a noise source and an overhanging input shaft.

#### Setting the ratio (a worked example)
Ratio i = n_motor ÷ n_load. Engineering practice computes it from three anchors and takes the intersection:
- Top-speed anchor: i_top = n_motor,max ÷ n_wheel,max, with n_wheel = v ÷ 3.6 ÷ C × 60 (v in km/h, C the wheel rolling circumference in m).
- Base-speed anchor: i_base = n_motor,base ÷ n_wheel, keeping common high-speed cruising at or below base speed (constant-torque region).
- Peak-torque anchor: i_T = T_wheel,peak ÷ (T_motor,peak × η).
Worked example (1.8 t passenger-car drive):
1) Wheel rolling circumference C = 2.0 m, top speed 160 km/h → n_wheel,max = 160 ÷ 3.6 ÷ 2.0 × 60 ≈ 1333 r/min.
2) Motor max speed 16000 r/min, base speed 4800 r/min. The top-speed anchor gives i_top = 16000 ÷ 1333 ≈ 12.0; allowing 3%–5% speed margin (bus voltage sag, tyre wear), take i = 11.5. At top speed the motor then turns 1333 × 11.5 ≈ 15330 r/min, 95.8% of max — a 4.2% margin.
3) The speed at base speed: v_base = n_base ÷ i × C × 60 ÷ 1000 = 4800 ÷ 11.5 × 2.0 × 0.06 ≈ 50.1 km/h. So 0–50 km/h is the constant-torque region; above 50 km/h the drive enters the constant-power (field-weakening) region.
4) Peak-torque check: peak torque 300 N·m, i = 11.5, drivetrain efficiency 0.97 → wheel peak torque = 300 × 11.5 × 0.97 ≈ 3347 N·m; wheel radius 0.31 m → wheel tractive force ≈ 10800 N.
5) 30% grade (sinθ = 0.287), 1800 kg laden, rolling coefficient 0.015: required force F = mg(sinθ + f·cosθ) = 1800 × 9.81 × (0.287 + 0.015 × 0.958) ≈ 5320 N; margin = 10800 ÷ 5320 ≈ 2.03×. At 20 km/h on the grade the motor turns 20 ÷ 3.6 ÷ 2.0 × 60 × 11.5 ≈ 1917 r/min, still below base speed, so full peak torque is available → pass (a grade-torque margin of ≥1.2 is a typical engineering rule).
6) Compare i = 9: at top speed the motor turns only 12000 r/min (75% of max), leaving more high-speed reserve; but wheel peak torque ≈ 2619 N·m and tractive force ≈ 8450 N, so the 30% grade margin falls to 1.59 — still a pass, but weaker climbing and acceleration. Verdict: trade i between 9 and 11.5; a larger ratio favours climbing and acceleration, a smaller one favours high-speed efficiency and speed reserve. This example takes 11.5, using the 3%–5% speed margin to cover voltage and tyre differences.

#### Reflecting the load back to the motor
Two conversions reflect the wheel load spectrum to the motor side: torque T_m = T_L ÷ (i·η), speed n_m = n_L × i, with power equal on both sides (losses neglected). Inertia reflects with i²: J_eq = J_L ÷ i² + J_m. Example: wheel-side equivalent inertia J_L = 2.0 kg·m², i = 11.5 → reflected 0.0151 kg·m²; with rotor inertia J_m = 0.02 kg·m² the inertia ratio = 0.0151 ÷ 0.02 ≈ 0.76; changing i to 9 gives 0.0247 ÷ 0.02 ≈ 1.23. The larger the inertia ratio, the harder the speed loop to tune and the slower the torque response (control experience: a reflected inertia of the same order as the rotor is easier to tune; it varies with control bandwidth and duty).
More important is how the spectrum shifts: at a given road speed the motor speed = wheel speed × i, so changing the ratio translates the whole speed-torque spectrum on the motor side. A wrong ratio leaves the motor chronically inefficient or deep in field weakening, and no controller calibration can rescue that (operating point and efficiency map belong to [[rated-point-and-overload|Rated Point and Overload]] and [[speed-range-design|Speed Range Design]]).

#### Three interfaces and the overhang load
- Geometric interface: a spline or shaft extension carries the torque; fit clearance and alignment set the additional load. Shaft-extension and fit callouts belong to [[geometric-tolerance-datums|Geometric Tolerances and Datums]], the stack to [[tolerance-chain-design|Tolerance Chain Design]].
- Overhang load: the tangential force on the reducer input pinion is F_t = 2T ÷ d (T the pinion torque in N·m, d the pitch diameter in m). Example: d = 0.06 m, T = 300 N·m → F_t ≈ 10000 N; a helical gear also carries axial force F_a = F_t·tanβ, which is ≈ 3640 N at helix angle β = 20°. All of it lands on the motor bearings and enters the bearing-life account (see [[bearing-life-design|Bearing Life Check]]).
- Housing and sealing: coaxiality between reducer and motor housing, face contact and the oil seal; a failed seal lets reducer oil into the motor cavity and drops insulation resistance.
- Vibration and noise: gear mesh frequency f = z·n ÷ 60; example z = 21, n = 12000 r/min → f = 4200 Hz, a high-frequency whine right in the sensitive hearing band. Noise is measured to GB/T 10069.1-2006; vehicle NVH targets belong to [[nvh-targets-design|NVH Target Design]].

#### Linkage with the speed-extension ratio
Separate two ratios first: the motor's own speed span = max speed ÷ base speed = 16000 ÷ 4800 ≈ 3.33, and this ratio is independent of i; i only translates the whole span onto road speed. So "is low speed strong enough" is set by i and peak torque, while "is high-speed cruising fine" is set by the constant-power band above base speed (see [[speed-range-design|Speed Range Design]]).
Example: with i = 11.5 the constant-power band runs from 50 km/h to 160 km/h; with i = 9 it runs from 64 km/h to 160 km/h (the motor still has 25% speed reserve at top speed). If the common duty is 90–120 km/h cruising, a smaller i keeps the cruise point nearer base speed, with less field-weakening current and higher efficiency; if the duty is frequent full-load climbing, a larger i suits better.
Trade-off: a larger i amplifies wheel torque and climbing; the price is higher motor speed at the same road speed, deeper field weakening, worse high-speed efficiency and higher gear pitch-line speed. A smaller i does the opposite. The ratio and the extension ratio cannot both be pushed to their extreme — which is why "single-stage large ratio + high-speed motor" is mainstream yet still pays an efficiency penalty at high speed.

#### Common variants (typology)
Five ways to meet one "motor → load" transmission requirement, each with its price:
- Single-stage parallel-shaft gear: i about 6–12, simple, efficient (97%–98% per stage, typical values), low cost; the price is axial length and centre distance, with input and output not coaxial.
- Single-stage planetary gear: i about 3–10, coaxial, radially compact, torque split; the price is more parts, high manufacturing and assembly precision, higher cost.
- Two-stage or multi-stage gears: i can reach 20–30 and beyond for heavy low-speed duty; the price is efficiency lost stage by stage plus mass and volume.
- Multi-speed gearbox: turns the ratio into a set of gears covering launch and top speed (common in commercial vehicles); the price is shifting torque interruption, control complexity and cost.
- Direct drive (i = 1): a low-speed high-torque motor drives the load with no reducer; the price is motor volume and mass scaling with torque demand, sensible only in particular applications (some direct-drive wind turbines, hub motors).
- The parallel-vs-planetary argument is usually about axial versus radial space, not efficiency itself; sketch the space constraint before comparing options.

#### Failure modes and field criteria
- Ratio too large: at common road speeds the motor turns too fast and sits deep in field weakening, so copper and iron loss rise, efficiency falls and winding temperature climbs. Criteria: a clearly higher share of motor speed above base speed at the same road speed, higher cruise current, shorter range; check temperature against the GB/T 755-2025 limits (F class, resistance method, 105 K) — nearing the limit means the ratio must be reviewed.
- Ratio too small: wheel torque is insufficient for launch, climbing and laden acceleration, and motor current pins at the peak limit. Criteria: launch current hitting the peak limit on a grade, road speed failing to build, controller derating on over-temperature; after reflecting the grade demand to the motor side, a peak-torque margin below 1.2 is a fail.
- Overhang load above expectation: radial/axial forces from the reducer input add bearing load and cause early spalling. Criteria: abnormal bearing temperature, vibration velocity above the GB/T 10068-2020 limits, spalling on the loaded side of the raceway at teardown.
- Misalignment or excessive spline clearance: additional alternating forces and noise. Criteria: 1× and 2× rotational-frequency components with mesh-frequency sidebands in the vibration spectrum, and a sound power level above the agreement when measured to GB/T 10069.1-2006.
- Seal failure: criteria: insulation resistance below the agreement value, oil traces or emulsified grease at teardown.
- Resonance: criteria: a noise or vibration peak at a particular road speed, order tracking showing the peak frequency coinciding with a structural natural frequency.

#### How to use the standard clauses
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: specifies technical requirements, test methods and inspection rules for drive motor systems; the final criterion for ratio selection is that the reflected wheel demand falls inside the rated and peak capability and temperature limits it defines — not the rated values in a reducer catalogue.
- ISO 21771:2007 Gears — Cylindrical involute gears and gear pairs — Concepts and geometry: the international vocabulary for gear geometry and parameters (ratio, module, modification, addendum/dedendum), used to check that a reducer catalogue's ratio and gear data use the same definitions; it is a geometry standard and does not specify load capacity or life.
- GB/T 10069.1-2006 Measurement of airborne noise emitted by rotating electrical machines and the limits — Part 1: Method of measurement: specifies how noise (sound power level) is measured; whether gear whine exceeds its limit is measured to it, while limits and verdicts follow the product agreement and the limits part of the standard — consult the standard text for the numbers.
- GB/T 755-2025 Rotating electrical machines — Rating and performance: its temperature-rise limits (resistance method: B class 80 K, F class 105 K, H class 125 K) are the basis for judging whether sustained high-speed operation from an oversized ratio is acceptable.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights 56 mm and above — Measurement, evaluation and limits: measurement and limits used for field judgement of overhang and misalignment; if an automotive motor's shaft height falls outside its scope, follow the product agreement and vehicle standards, but the measurement method can be borrowed.

Boundary: this card covers only how a motor and reducer are paired (ratio, load reflection, interfaces, failure criteria); field-weakening mechanics belong to [[field-weakening-concept]], shaft extension and couplings to [[alignment-and-coupling]], bearing-life computation to [[bearing-life-design]], and vehicle requirements to [[requirements-and-specs]].


### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Curve chart (one view per figure: curve): speed on the horizontal axis, torque on the vertical; on one constant-power line torque is inverse to speed, so the motor point at high speed and low torque lands after the reducer at low speed and high torque">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="46" y1="34" x2="46" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="46" y1="180" x2="372" y2="180" stroke="var(--gray-4)" stroke-width="1.2"/>
    <path d="M96 74 C 140 96, 220 130, 348 158" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="6 4"/>
    <circle cx="112" cy="83" r="5" fill="var(--orange)"/>
    <circle cx="316" cy="150" r="5" fill="var(--brand)"/>
    <text x="52" y="44" font-size="12" fill="var(--text-2)">Torque T</text>
    <text x="52" y="18" font-size="13" fill="var(--orange)">Output: low speed, high torque</text>
    <line x1="150" y1="24" x2="113" y2="78" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="150" y="56" font-size="13" fill="var(--brand)">Motor: high speed, low torque</text>
    <line x1="350" y1="62" x2="316" y2="144" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="188" y="166" font-size="13" fill="var(--text)">Reducer i = 11.5</text>
    <text x="330" y="174" font-size="12" fill="var(--text-2)">Speed n</text>
    <text x="52" y="218" font-size="12" fill="var(--text-3)">One power line: speed down, torque up</text>
  </g>
</svg>
```

### 一句话
The reducer trades speed for torque along one power line.

### 使用场景
**什么时候用**
- Fixing the machine's transmission scheme (single/multi-stage, ratio)
- Adding overhang reaction into the bearing duty review
- Re-allocating between ratio and extension when the speed span falls short

**什么时候不用**
- Weakening mechanics — see [[field-weakening-concept|Field Weakening Concept]]
- Shaft and coupling details — see [[alignment-and-coupling|Alignment and Coupling]]
- Reducer internals — that is transmission design; this atlas covers the interface only

### 主线位置
当前: 4
标题: Learn the design
说明: The second system interface: motor and transmission share the speed-span and load budgets

1. Fix the ratio —— efficient region aligned to the load spectrum
2. Check peaks back —— reflected duties vs overload
3. Count the overhang load —— into the bearing account
4. Share the speed span —— ratio and extension linked

### 容易混淆
- vs **Reducer selection**：this card covers how the motor side accommodates the ratio; gear internals (gear trains, planets) are transmission design.
- vs **Multi-speed gearbox**：multiple gears turn the ratio into "a set of ratios" — same matching logic plus shifting duties (common in commercial vehicles; passenger drives mostly single-stage).
- vs **Coupling**：a coupling is a compensation element for direct connection; a reducer changes the speed-torque ratio — different functions (see [[alignment-and-coupling|Alignment and Coupling]]).

### 选择题
Output top speed unchanged; the motor is changed to one with a higher rated speed. The reduction ratio should?
- A. Decrease
- B. Increase
- C. Stay the same
- D. Cannot be determined
答案: B
解析: Ratio ≈ output top speed ÷ motor efficient-region ceiling — a higher motor ceiling requires a larger reduction ratio to hold the same output speed; hence "high-speed motor + single-stage large-ratio reducer".

### 接下来学什么
- [[design-output-bom-drawings]] —— with interfaces fixed, how outputs land on paper
- [[bearing-life-design]] —— where the overhang load is accounted

### 来源
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- ISO 21771:2007 Gears — Cylindrical Involute Gears and Gear Pairs — Concepts and Geometry: International Organization for Standardization, 2007
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2024 (published and effective 2024-05-28; rated and peak capability plus test methods)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation / Standardization Administration of China, 2025 (temperature-rise limits)
- GB/T 10069.1-2006 Measurement of Airborne Noise Emitted by Rotating Electrical Machines and the Limits — Part 1: Method of Measurement: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2006 (published 2006-04-30, effective 2006-12-01)
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: State Administration for Market Regulation / Standardization Administration of China, 2020
