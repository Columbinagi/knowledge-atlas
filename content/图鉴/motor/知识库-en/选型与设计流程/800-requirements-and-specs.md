## 800. Requirements and Specifications

- id: `requirements-and-specs`
- 主题: `t8`

### 你可能会说

> "Get me a motor" is not a starting point — which specifications must the requirement be translated into before any drawing?

### 是什么
This card shows how a vague requirement becomes a designable specification list: rated power and torque, speed range, supply and control mode, mounting interface, environment and protection, life and noise — with the list complete, design has a starting point. This card also gives the algorithm that turns scenario numbers into torque, power and temperature-rise clauses, so the spec table is checkable input rather than a wish list.

### 别名
Specification definition、Requirement translation、Spec sheet、Technical requirements

### 正文分点
#### Translating requirements
The user gives scenarios: what load, how fast, where mounted, what environment; design needs numbers. The bridge is a "duty list" — load type and inertia, speed-torque demand curve, supply voltage and control mode, ambient temperature and protection, mounting space and interface. Without the duty list, every later check spins idle.

#### The fixed items
Rated power and torque, rated/top speed, stall and peak multiples, supply voltage (DC bus or AC), efficiency target, temperature-rise limit, noise and vibration limits, life and service interval, protection and cooling, size and weight interface. Every item needs a value and a criteria footing — no "as high as possible".

#### Who decides what
"Functional" items (speed, torque, life) are decided by the user; "implementation" items (efficiency level, cooling type, pole count) are proposed by design after trade-offs. Mixing the two poisons every review; writing this split into the spec sheet is the dispute firewall for [[design-review-process|Design Review]].

#### What if items are missing
Write "assumed values" explicitly and log them for review. Starting with explicit assumptions is more common than stopping — but assumptions must be on paper; hidden assumptions are the top source of late rework.

#### From scenarios to numbers: a worked calculation
Take a pump motor and turn "7.5 kW, 1450 r/min, continuous 16 h/day" into a spec table:
- Input: pump shaft power P_shaft = 7.5 kW at 1450 r/min; ambient 40 ℃; IP55; noise target ≤75 dB(A) sound pressure at 1 m; supply 380 V/50 Hz.
- Margin: transmission and load uncertainty factor k = 1.15 (15% above the continuous load, inside the usual 10–20% band); motor efficiency η = 0.91, typical for a 4-pole 11 kW induction machine (typical value, varies with manufacturer and efficiency class).
- Required power: P_req = P_shaft × k / η = 7.5 × 1.15 / 0.91 = 9.48 kW.
- Round up to the standard rating 11 kW (power-to-frame correspondence per GB/T 4772.1-2025); actual margin = 11 / 9.48 − 1 = 16.0%, inside 10–20%.
- Rated torque: T = 9550 × P / n = 9550 × 11 / 1450 = 72.4 N·m.
- Fill the rest: duty S1 (continuous, GB/T 755-2025); insulation class F with a 105 K resistance-method temperature-rise limit (F class hot spot 155 ℃, thermal classification per GB/T 11021-2014); IP55 per the IP classification of GB/T 4942-2021 (first digit 5 dust-protected, second 5 water jets); vibration assessed per GB/T 10068-2020; noise measured per GB/T 10069.1-2006 and compared with the 75 dB(A) target (Part 1 specifies the measurement method only; limits are agreed in the purchase contract).
- Conclusion: one sentence of requirement becomes seven items with values and bases — power and torque are calculated; duty, temperature rise, protection, noise and vibration are located by standards and contract. This table is the input to cards 802 and 804.
- Easy to miss: a pump is a quadratic-torque load, so torque is small at low speed; with a constant-torque load such as a conveyor, starting and locked-rotor torque must be listed separately — rated torque is not the starting capability.

#### Items are coupled: not a list but a system of equations
- Power-speed-torque: P = T·n/9550; pick two of the three. Set top speed high and low-speed available torque is squeezed by field weakening and the current limit; set rated torque high and current and temperature rise rise with it.
- Efficiency-temperature rise-cost: each percentage point of efficiency usually costs more copper, iron or magnet, so volume and cost go up; the temperature-rise limit in turn sets insulation class and cooling (air or water), which limits power density.
- Size-mounting-protection: once frame size (GB/T 4772.1-2025), mounting arrangement (IM code, GB/T 997-2022) and IP class (GB/T 4942-2021) are frozen, outline and interfaces are locked; changing one later means tooling and drawings.
- So split the table in two columns: non-negotiable items (voltage, mounting interface, protection, ambient, life) frozen first; negotiable items (efficiency, temperature-rise margin, noise, cost) keep 10–20% design room. Argue the non-negotiable ones first; don't fight over the last digit of efficiency.

#### Common variants (typology)
The same scenario → duty list → spec table method takes three forms by source of requirement:
- Platform spec table: one table shared by a motor family, banded by power and speed, interfaces and mounting dimensions fixed, only electrical parameters change per unit; the cost is an inherited sacrifice of margin in every band — efficiency and volume are not optimal.
- Project-custom spec table: written per machine or per vehicle duty, so items can follow a measured load spectrum; the cost is a longer development cycle, higher validation cost and low reuse.
- Contract-driven spec table: the customer's technical agreement supplies the acceptance clauses, so specs are legal text; the cost is that every footing (method, environment, duty) must be written once, or acceptance becomes an argument.
There is also a domain boundary: industrial machines are framed by the ratings and duty of GB/T 755-2025; traction motors for road vehicles fall under GB/T 18488-2024 "Drive motor system for electric vehicles", whose items include rated and peak torque, top speed, an efficiency map and controller requirements. Note that GB/T 755-2025 explicitly excludes machines covered by the IEC 60349 series (railway and road-vehicle motors); applying an industrial rating table to vehicle peak capability uses the wrong standard.

#### Failure modes and field criteria
- Undersized power: sustained full load or overload pushes the winding temperature rise past the GB/T 755-2025 limit (F class, 105 K by resistance), accelerating insulation ageing. Criteria: thermal protection trips repeatedly, resistance-method temperature rise over limit after shutdown, darkened winding overhangs, falling insulation resistance.
- Missing top speed: back-EMF at the high-speed end saturates the bus; the current loop saturates and torque collapses. Criteria: measured torque below the demand curve at high speed, bus voltage utilisation saturating for long periods, flattened current waveform.
- Under-specified protection: dust and moisture ingress; insulation resistance drops and bearings corrode. Criteria: cold insulation resistance below the ordered value (typical acceptance ≥1 MΩ for LV machines with a 500 V megger; typical value varies with the contract).
- Unclear noise basis: sound pressure vs sound power, distance and background correction differ, so each side measures its own result. Criteria: re-measure per GB/T 10069.1-2006; if footings differ the numbers are not comparable — align the footing before judging.
- Unfrozen mounting interface: frame size, shaft extension and flange do not match; the prototype will not fit or aligns poorly. Criteria: coupling misalignment out of tolerance, vibration assessment exceeding GB/T 10068-2020.

#### How to use the standard clauses
- GB/T 755-2025 Rotating electrical machines — Rating and performance: the master standard for ratings, duty (S1/S2/S3 ...) and temperature-rise limits; published 2025-08-01, in force 2026-02-01, identical to IEC 60034-1:2022, replacing GB/T 755-2019.
- GB/T 4772.1-2025 Rotating electrical machines — Dimensions and output series — Part 1: Frame numbers and flange numbers: the interface between power rating and frame/flange; match it when choosing power and mounting dimensions.
- GB/T 4942-2021 Rotating electrical machines — Classification of degrees of protection provided by enclosures (IP code): defines and classifies IP; it does not say how to seal a structure — do not use the classification table as a design code.
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft centre heights 56 mm and above — Measurement, evaluation and limits: vibration acceptance.
- GB/T 10069.1-2006 Measurement and limits of noise emitted by rotating electrical machines — Part 1: Measurement method: the measurement method; this part carries no limit table — do not use the method as the limit.
- GB/T 18488-2024 Drive motor system for electric vehicles: technical requirements, test methods and inspection rules for vehicle drive motor systems.
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: general safety (earthing, insulation, enclosure).
- Typical misuse: judging vehicle peak torque with GB/T 755 temperature-rise limits, substituting an IP class for seal design, or taking a noise measurement method as a limit — all three show up in reviews.

Boundary: this card covers only where the spec table comes from, how it is quantified and how failure is judged; the rated operating point and overload clauses belong to [[rated-point-and-overload]], the speed range to [[speed-range-design]], verification to [[test-overview]]; nameplate and the rating system to [[nameplate-and-ratings]]; physical structure to the mechanical-structure topic, winding process to the stator-and-winding topic, material grades to the materials topic — this card stays inside its line.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow diagram (one view type: flow): scenario language goes through a duty list into a spec table of values and bases, with the fixed items and decision split below">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="18" y="46" width="98" height="64" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="67" y="72" text-anchor="middle" font-size="13" fill="var(--text)">Scenarios</text>
    <rect x="156" y="46" width="98" height="64" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="205" y="72" text-anchor="middle" font-size="13" fill="var(--text)">Duty list</text>
    <rect x="292" y="46" width="94" height="64" rx="8" fill="var(--brand)"/>
    <text x="339" y="72" text-anchor="middle" font-size="13" fill="var(--on-brand)">Spec table</text>
    <text x="339" y="94" text-anchor="middle" font-size="12" fill="var(--on-brand)">values + basis</text>
    <line x1="118" y1="78" x2="150" y2="78" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M152 74 l8 4 -8 4 Z" fill="var(--gray-5)"/>
    <line x1="256" y1="78" x2="286" y2="78" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M288 74 l8 4 -8 4 Z" fill="var(--gray-5)"/>
    <text x="18" y="150" font-size="12" fill="var(--text-2)">Fixed: power · speed · voltage · efficiency · life</text>
    <text x="18" y="174" font-size="12" fill="var(--text-3)">Functional: user sets · implementation: design (flow)</text>
  </g>
</svg>
```

### 一句话
Three steps: scenarios become a duty list, then a table of numbers.

### 使用场景
**什么时候用**
- Taking a new motor requirement — step one is translation
- Reviewing whether a spec list is complete and footed
- Settling specification disputes with the functional/implementation split

**什么时候不用**
- A complete spec table already exists — go to [[rated-point-and-overload|Rated Point and Overload]]
- Discussing how one item is implemented — that belongs to the check cards
- Wanting a full worked example — see [[case-a-requirement-to-winding|Case A]]

### 主线位置
当前: 4
标题: Learn the design
说明: First link of the design chain: the spec table feeds every later step

1. Collect scenarios —— load, speed, environment, interface, life
2. Assemble the duty list —— speed-torque curve and duty weights
3. Fix the spec table —— value + basis + decider
4. Make assumptions explicit —— log gaps into review

### 容易混淆
- vs **Technical agreement**：the spec table is internal design input; the agreement is the acceptance document with a supplier/customer — different scope and standing (see [[design-output-bom-drawings|Design Outputs]]).
- vs **Nameplate ratings**：the nameplate is a small outward subset of the result; the spec list also carries noise, life and interface items (see [[nameplate-and-ratings|Nameplate and Ratings]]).
- vs **Test specification**：specs say "what to achieve", test specs say "how to verify" — one-to-one but never interchangeable (see [[test-overview|Test Overview]]).

### 选择题
Which item is an "implementation" specification to be proposed by design?
- A. Top speed 3000 r/min
- B. Water-cooled housing
- C. Constant-torque load type
- D. IP54 protection
答案: B
解析: Speed, load type and protection are functional/environmental needs decided by the user; cooling type is an implementation proposed after thermal checking — A, C, D are functional.

### 接下来学什么
- [[rated-point-and-overload]] —— with specs fixed, set the rated operating point
- [[case-a-requirement-to-winding]] —— Case A walks requirement-to-winding in full

### 来源
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation and Standardization Administration of China, 2019
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance (published 2025-08-01, in force 2026-02-01; identical to IEC 60034-1:2022; replaces GB/T 755-2019): State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers and Flange Numbers: SAMR and SAC, 2025
- GB/T 4942-2021 Rotating Electrical Machines — Classification of Degrees of Protection Provided by Enclosures (IP Code): SAMR and SAC, 2021
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Centre Heights 56 mm and Above — Measurement, Evaluation and Limits: SAMR and SAC, 2020
- GB/T 10069.1-2006 Measurement and Limits of Noise Emitted by Rotating Electrical Machines — Part 1: Measurement Method: AQSIQ and SAC, 2006
- GB/T 18488-2024 Drive Motor System for Electric Vehicles: SAMR and SAC, 2024
- GB/T 11021-2014 Electrical Insulation — Thermal Classification and Designation: AQSIQ and SAC, 2014
- GB/T 14711-2025 General Safety Requirements for Small and Medium Rotating Electrical Machines: SAMR and SAC, 2025
- GB/T 997-2022 Rotating Electrical Machines — Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code): SAMR and SAC, 2022
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
