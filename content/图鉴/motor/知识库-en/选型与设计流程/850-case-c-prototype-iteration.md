## 850. Case C: Prototype and Iteration

- id: `case-c-prototype-iteration`
- 主题: `t8`

### 你可能会说

> The prototype is built and the tests show deviations — what does "change the design" actually mean on the ground?

### 是什么
Case C closes the design chain: prototype → tests expose deviations → root-cause → revise → re-verify, completing the "design—verify—iterate" circle; every iteration must state "what changed, why, and was it verified". The same imaginary machine continues; all numbers are teaching values.

### 别名
Prototype iteration、Design-loop case、Verification iteration、Teaching case C

### 正文分点

#### Deviation list: which account each deviation belongs to
Prototype tests (imagined values, not measured data) report three items: back-EMF about 3% below design (see [[back-emf-test|Back-EMF Test]]), rated-point temperature rise high (see [[temperature-rise-test|Temperature Rise Test]]), cogging torque over limit (see [[cogging-torque-test|Cogging Torque Test]]). They land on the magnetic account, the thermal account and the torque-quality account respectively — but "low / high / over" is useless until each is converted into a quantity with units and a criterion: back-EMF 380 V design versus 369 V measured (−2.9%) against a ±2% window; temperature rise 112 K against the F-class resistance-method limit of 105 K (GB/T 755-2025, Rotating electrical machines — Rating and performance); cogging 2.5 N·m against 2% of the 47.7 N·m rated torque (0.95 N·m).
Classify before root-causing: deviations fall into "design miscalculation, incoming-material drift, process instability", and each class has a different fix — a design error changes parameters and needs recomputation, material drift tightens sorting or changes supplier, process instability changes fixtures and work instructions. This case has exactly one of each: the magnetic side is incoming material (magnet sorting and magnetizing), the thermal side is an assumption (stacking factor and cooling; see [[stacking-factor-annealing|Stacking Factor and Annealing]]), the structural side is process (skew amount and slot tolerance; see [[rotor-skew-and-segmentation|Rotor Skew and Segmentation]]).

#### Root-cause step one: measure the magnets before touching the winding
The per-phase back-EMF is E_ph = 4.44 f N Φ k_w, where Φ comes from the magnet remanence Br and the magnetic circuit and k_w is the winding factor. A 3% shortfall can come from four places: low Br, incomplete magnetizing, wrong turn count, or air-gap/stacking deviation. The order matters: measure the magnets' actual Br and magnetizing state first ([[magnet-inspection-after-magnetizing|Magnet Inspection After Magnetizing]]), then the winding DC resistance and turn count (to rule out a miscount), then air gap and stacking. Why magnets first: sorting and magnetizing are batch-reproducible systematic deviations that can be fixed without a design change; adding turns first turns a magnet problem into a "design compensation", and when the next magnet batch arrives the machine over-voltages.
Worked example: 380 V line voltage design at 1500 r/min, 369 V measured (−2.9%). Since E scales with N, the required turns are N' = 40 × 380/369 ≈ 41.2, so take 41 turns (+2.5%); predicted 369 × 1.025 × 0.995 (skew loss) ≈ 376.3 V, which is −1.0% against 380 V and inside the ±2% window. Cost: at the same slot fill, 2.5% more turns means about 1.2% thinner wire and roughly 5% higher phase resistance (copper loss +5% at unchanged current); enlarging slot area by 3% would mean changing the lamination. If Br is only 1% low, a +1% turns trim suffices, but magnet sorting must be tightened at the same time, otherwise a normal batch will push the back-EMF to the upper edge of the window.

#### Temperature-rise deviation: recompute copper loss from measured current
Inputs (teaching values): measured rated phase current 15.6 A (design 14 A), hot phase resistance 0.30 Ω, total loss back-calculated from measurement about 700 W, whole-machine thermal resistance 0.16 K/W (cooling- and manufacturer-dependent).
Computation: P_cu = 3I²R = 3 × 15.6² × 0.30 ≈ 219 W; ΔT = P_loss × R_th = 700 × 0.16 = 112 K.
Criterion: F-class resistance-method limit 105 K (GB/T 755-2025) → 112 K > 105 K, fail. In absolute terms, 40 + 112 = 152 °C is still below the 155 °C F-class rating (GB/T 11021-2014, Electrical insulation — Thermal classification and designation), so the insulation account is not "burning" yet, but the magnet account is worse: SH grade is limited to about 150 °C (typical, manufacturer-dependent), and another 15 K on the rotor side gives about 167 °C, already over.
Revision: (1) one wire-gauge step up, current density down 5% (slot fill from 0.76 to 0.79, within process capability), copper loss 219 → 208 W; (2) vacuum impregnation improves contact resistance, R_th from 0.16 to 0.135 K/W (about 15%, typical and process-dependent); (3) the +2.5% turns trim lowers the current for the same torque by about 2%, cutting another 4% of copper loss, for about 200 W in total. Total loss about 681 W → ΔT = 681 × 0.135 ≈ 92 K, a 13 K margin (about 12.4%), inside the 10%–20% band, pass.
But the magnet account keeps only about 3 K (40 + 92 + 15 ≈ 147 °C against 150 °C for SH): either cut rotor loss (thinner laminations, magnet segmentation) or move up to UH grade (about 180 °C, typical). Passing the winding check is not passing the whole-machine thermal check ([[thermal-check-design|Thermal Check]]).

#### Cogging torque: the gain and the price of one skew step
The cogging period count is LCM(Q, 2p) = LCM(36, 4) = 36 per revolution. Skewing by one stator slot pitch cancels the fundamental cogging component in the axial integral: mechanical skew θ = 360/Q = 10°, i.e. p × θ = 2 × 10 = 20° electrical. Skew also attenuates the fundamental back-EMF by sin(θ_e/2)/(θ_e/2), which at θ_e = 20° is about 0.995, a −0.5% loss.
Worked example: measured cogging peak-to-peak 2.5 N·m against 47.7 N·m rated, i.e. 5.2%, target ≤2% (0.95 N·m), fail. Increasing skew from 0.5 slot pitch (5° mechanical) to 1 slot pitch (10° mechanical) cancels most of the fundamental and leaves mainly the second harmonic — about 40% remains by teaching assumption → 1.0 N·m, still just above 0.95; tightening the slot-opening tolerance (±0.02 mm) and staggering the magnet segments brings it to about 0.9 N·m, pass.
Three costs: back-EMF drops 0.5% and must be recomputed together with the turns trim (not added afterwards); skew creates axial magnetic pull and end leakage, raising iron loss slightly; press and magnetizing fixtures get more complex and the cycle time grows. This is the coupling where fixing one deviation introduces another — the three changes belong in one table and one recomputation, not three separate approvals.

#### Changes, prototype round two and the freeze criteria
The three changes each follow the change process ([[change-management-design|Change Management]]): supplier side tightens sorting and re-checks magnetizing; the electromagnetic side moves turns 40 → 41; the structural side moves skew 0.5 → 1 slot pitch. Each change states what changes, why, which dimensions and documents are affected, and how it is verified, with drawings, BOM and work instructions updated together — a change record that disagrees with the hardware is the most common source of a second failure in round two.
Round-two verification and criteria: back-EMF 376 V against 380 V (−1.0%, inside ±2%, pass); temperature rise 92 K ≤ 105 K with a 12.4% margin ≥ 10% (pass); cogging 0.9 N·m ≤ 2% rated (pass); vibration evaluated per GB/T 10068-2020, Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration; rotor balance per GB/T 9239.11-2025, Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour, with balance grade and values as given in the standard text.
Three freeze criteria, all required: (1) the deviation is explained — root cause found, not just "it got better"; (2) margins are met — key items ≥10%; (3) change records, drawings and BOM agree. Only then freeze and archive; otherwise go back to root-causing, and never blind-change several items at once ([[failure-analysis-loop|Failure Analysis Loop]], [[design-review-process|Design Review]]).

#### Common variants (typology)
Four classes by depth of change; picking the wrong class is the main cause of runaway iteration:
- Parameter trim: same topology, change turns, wire gauge or skew angle; weeks, low evidence burden; suits deviations within one prototype round.
- Local topology revision: change pole-slot combination, magnet retention or segmentation; 1–3 months, new lamination die or tooling; suits deviations that parameters cannot explain.
- Process correction: sorting, magnetizing, impregnation, stacking and slot tolerances; changes supplier and line, lead time set by the supply chain; suits material drift and process instability.
- Platform change: new frame size, cooling method or voltage platform; longest and most expensive; only when the requirement itself is wrong, not the design.
Choose by first answering "is the deviation a design error, material drift or process instability"; the typical symptoms of the wrong class are "parameters are at their limit and it still fails" (needs a local topology revision) or "a huge effort fixed only incoming material" (should have tightened sorting).

Boundary: this card covers only the deviation → root-cause → revision → retest circle; the concept stage is [[case-a-requirement-to-winding|Case A]], paper checking is [[case-b-em-thermal-mechanical|Case B]], individual test procedures belong to the t9 test cards, the failure-analysis method and its loop to [[failure-analysis-loop|Failure Analysis Loop]], and the change process to [[change-management-design|Change Management]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="The design-verify-iterate loop (flow view): design builds a prototype, tests expose deviations, deviations are root-caused, the cause revises the design, and re-verification returns to design; the center says every change must be traceable">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="200" cy="106" r="70" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="7 5"/>
    <path d="M0 0 L-9 -4.5 L-9 4.5 Z" fill="var(--gray-4)" transform="translate(241.1,49.4) rotate(36)"/>
    <path d="M0 0 L-9 -4.5 L-9 4.5 Z" fill="var(--gray-4)" transform="translate(266.6,127.6) rotate(108)"/>
    <path d="M0 0 L-9 -4.5 L-9 4.5 Z" fill="var(--gray-4)" transform="translate(200,176) rotate(180)"/>
    <path d="M0 0 L-9 -4.5 L-9 4.5 Z" fill="var(--gray-4)" transform="translate(133.4,127.6) rotate(252)"/>
    <path d="M0 0 L-9 -4.5 L-9 4.5 Z" fill="var(--gray-4)" transform="translate(158.9,49.4) rotate(324)"/>
    <rect x="168" y="23" width="64" height="26" rx="6" fill="var(--brand)" fill-opacity=".14" stroke="var(--brand)" stroke-width="2.2"/>
    <rect x="234.6" y="71.4" width="64" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="209.1" y="149.6" width="64" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="126.9" y="149.6" width="64" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="101.4" y="71.4" width="64" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="200" y="41" text-anchor="middle" fill="var(--text)">Design</text>
    <text x="266.6" y="89" text-anchor="middle" fill="var(--text)">Prototype</text>
    <text x="241.1" y="167" text-anchor="middle" fill="var(--text)">Tests</text>
    <text x="158.9" y="167" text-anchor="middle" fill="var(--text)">Cause</text>
    <text x="133.4" y="89" text-anchor="middle" fill="var(--text)">Revise</text>
    <text x="200" y="110" text-anchor="middle" font-size="12" fill="var(--brand)">Trace every change</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">What changed · why · verified?</text>
  </g>
</svg>
```

### 一句话
Tests expose deviations; lock one cause; retest, then freeze.

### 演示注解

Figure note: flow view — the design-verify-iterate loop.

### 使用场景
**什么时候用**
- Organizing root-cause and iteration after prototype test data arrives
- Demonstrating the "deviation → cause → change → verification" discipline
- Auditing a project against the three typical deviation types

**什么时候不用**
- Real product data — every number here is a teaching value
- Single-test procedures — the t9 test cards
- Concept and check stages — back to [[case-a-requirement-to-winding|Case A]] and [[case-b-em-thermal-mechanical|Case B]]

### 主线位置
当前: 5
标题: Verify on the ground
说明: Case trilogy finale: the full design-verify-iterate loop, and the atlas's five-stage terminus (the atlas structure is in [[how-to-use-this-atlas|Electric Machines Atlas Overview]])

1. Tests expose —— EMF / rise / cogging, three classic deviations
2. Lock one cause —— one at a time, no shotgun
3. Revise via change —— supplier / EM / structure, three sides
4. Retest and close —— freeze and archive

### 容易混淆
- vs **Case B**：B is the paper-check loop, C the physical-verification loop — both loops, different evidence grades.
- vs **Fault repair**：repair handles individual failed units; iteration handles systematic design-vs-hardware deviations — different objects (see [[failure-analysis-loop|Failure Analysis Loop]]).
- vs **"Fix until perfect"**：iteration ends when "deviations explained + margins met", not at infinite polish — freezing and archiving are deliverables too.

### 选择题
Prototype EMF measures about 3% below design (teaching value). The first step of root-causing?
- A. Directly add winding turns as compensation
- B. Measure the magnets' actual performance and magnetizing state first, confirming whether the field side meets target
- C. Swap to a bigger frame
- D. Adjust skew
答案: B
解析: EMF ties directly to the magnets' contribution: verify the field side (real material values + magnetizing state) before deciding between a supplier-side sorting fix and a design-side compensation. A masks the true cause before it is locked; C and D have no mapping to this deviation.

### 接下来学什么
- [[failure-analysis-loop]] —— the iteration discipline made into a full process
- [[test-overview]] —— the test list that supports iteration

### 来源
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- Modern Permanent Magnet Motor Theory and Design (1st ed. 1997; 2016 reprint), Ch. 6 "Basic theory of PM synchronous motors and line-start PM synchronous motors", 6.2 Structure of PM synchronous motors: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles (published and effective 2024-05-28; replaces GB/T 18488.1-2015 and GB/T 18488.2-2015): State Administration for Market Regulation / Standardization Administration of China, 2024
- GB/T 755-2025 Rotating electrical machines — Rating and performance (published 2025-08-01, effective 2026-02-01): State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2014
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 9239.11-2025 Mechanical vibration — Rotor balancing — Part 11: Procedures and tolerances for rotors with rigid behaviour (published 2025-08-01, effective 2026-02-01): State Administration for Market Regulation / Standardization Administration of China, 2025
