## 824. Tolerance Chain Design

- id: `tolerance-chain-design`
- 主题: `t8`

### 你可能会说

> Every tolerance on the drawing looks "reasonable" individually — so why does the assembled bearing end up preloaded solid? How is the chain actually computed?

### 是什么
Tolerance-chain design computes how part tolerances stack into assembly results: the axial chain sets bearing clearance and preload, the radial chain sets air-gap uniformity and coaxiality; tolerances are not "tighter is better" but a budget allocated by functional sensitivity. It exists for one reason: every part sitting inside its own tolerance does not mean the assembly result lands inside the functional window.

### 别名
Dimension-chain calculation、Tolerance allocation、Assembly-chain analysis、Axial-chain design

### 正文分点
#### Two chains: one closing link, two outputs
Stacking tolerances is not simple addition. You first identify the **closing link** — the result dimension that forms by itself after assembly and is never dimensioned directly on the drawing. The axial chain starts at the spigot face (or the bearing-seat floor) of the end bell, runs through the bearing width, the retaining ring and the shim/wave washer, and closes on the bearing outer-ring face; the closing link is the axial clearance j or the preload. Too much j: rotor end-play, vibration and noise. Negative j: the bearing is axially preloaded solid, clearance is consumed, and temperature rise and wear climb quickly. The radial chain stacks the spigot fit, the coaxiality of bearing seat to end bell and the bearing's own radial clearance; its closing link is the minimum air gap or the unevenness, which drives unbalanced magnetic pull, rub risk and bearing side-load.
The failure mode of not building the chain is familiar: trial assemblies where "some units are just right, some are preloaded solid", then fitters rework shims or spigots on the line — consistency is lost.

#### Worked axial chain: four links stack to 0.12–0.40 mm
Take one end-bell bearing seat. The component links are H = 20.00 ± 0.05 mm (spigot face to bearing-seat floor), B = 18.00 0/−0.12 mm (deep-groove bearing width, typical of normal precision class, varies with class), t = 1.50 ± 0.02 mm (shaft retaining ring) and s = 0.30 ± 0.01 mm (adjusting shim). The closing link is j = H − B − t − s, nominal 0.20 mm.
Worst-case limits: j_max = 20.05 − 17.88 − 1.48 − 0.29 = 0.40 mm; j_min = 19.95 − 18.00 − 1.52 − 0.31 = 0.12 mm. The criterion is cold j ∈ [0.10, 0.45] mm (the functional window is set per machine type) → 0.12–0.40 falls inside, pass, with only 0.02 mm margin at the lower limit.
Now add the hot state (next section: 0.06 mm relative growth for a steel frame): j_hot,min = 0.12 − 0.06 = 0.06 mm ≥ 0.03 mm (anti-preload floor) → pass, 0.03 mm margin.
The cost trade-off: relax H to ±0.10 to save one finishing operation and TΣ = 0.20 + 0.12 + 0.04 + 0.02 = 0.38 mm, while the functional window is only 0.45 − 0.10 = 0.35 mm. TΣ already exceeds the window — no fixed shim can rescue it; you must either measure H per unit and select the shim (fitting method) or bring H back to ±0.05. This is exactly where tolerance allocation becomes a cost decision.

#### Worked radial chain: 6.0% or 11.9% air-gap unevenness
Air gap δ = 0.8 mm (typical for small PM machines; 0.5–1.0 mm depending on rating and frame size). Stack three errors: spigot-fit radial eccentricity e1, bearing radial clearance e2 = 0.010 mm, and bearing-seat-to-spigot coaxiality e3 = 0.015 mm.
With a φ100 H7/js6 spigot: H7 = +0.035/0 and js6 = ±0.011 (IT6 for φ100 = 0.022 mm), so maximum diametral clearance is 0.046 mm; conservatively with the shaft touching one side, e1 = 0.023 mm. Total e = 0.023 + 0.010 + 0.015 = 0.048 mm; minimum gap 0.752 mm; unevenness 0.048/0.8 = 6.0%, below the 10% criterion → pass with 4 percentage points of margin.
Counter-example: change the spigot to H9/h8 (H9 = +0.087/0, h8 = 0/−0.054, maximum clearance 0.141 mm, radial eccentricity 0.0705 mm) → e = 0.0955 mm → 11.9% > 10% → fail. H9/h8 is cheaper to machine, but unbalanced magnetic pull rises with unevenness and shows up as vibration, noise and rub risk — the saved machining cost returns as a vibration complaint.
Note: the calculation is a worst-case linear stack. The "≤10% air-gap unevenness" criterion is common industry practice (varies by manufacturer and machine type), not a national-standard limit. On the floor, measure four points at each end of the stator with a gap gauge or feeler; if (max − min)/average exceeds 10%, treat it as abnormal.

#### Thermal expansion must enter the chain
The coefficient of linear expansion is about 11.5×10⁻⁶/K for steel and 23×10⁻⁶/K for aluminum (typical values from the 6th edition of the Mechanical Design Handbook; they vary with grade and temperature range). With a bearing span L = 120 mm, shaft temperature rise 80 K and aluminum frame rise 35 K: steel shaft growth 11.5×10⁻⁶ × 120 × 80 = 0.1104 mm; aluminum frame growth 23×10⁻⁶ × 120 × 35 = 0.0966 mm; relative closure 0.0138 mm. If the frame is steel, it grows only 11.5×10⁻⁶ × 120 × 35 = 0.0483 mm and the relative closure becomes 0.0621 mm — 4.5 times larger. "Keep 0.06 mm for a steel frame, 0.014 mm for an aluminum one": one chain cannot serve both.
Watch the direction: when the shaft runs much hotter than the frame, the shaft grows more and eats clearance; when the frame runs hotter or is longer, the clearance can grow instead — both departures from the window must be checked. As an upper-bound check using the Class F temperature-rise limit of 105 K (resistance method) in GB/T 755-2025: with the shaft at 105 K and the frame still at 35 K, the relative closure is about 0.10 mm for a steel frame and 0.05 mm for an aluminum one. So keep at least 0.03 mm of hot margin, and 0.05 mm or more in practice. The temperature-rise test method is also GB/T 755-2025.

#### Allocation principle: split the budget by sensitivity
First fix the functional window of the closing link (axial j: 0.10–0.45 mm cold, ≥0.03 mm hot; radial air-gap unevenness ≤10%), then work backwards to see what each link can afford. The radial chain is sensitive: every 0.01 mm of error is worth about 1.25% of air-gap unevenness, so coaxiality and the spigot fit stay tight. The axial chain has shims, so it can be one grade looser — absorbing stack-up with adjusters is far cheaper than tightening everything.
The order matters too: define hole-shaft relations with standard fits first (the meaning of codes such as H7/js6 and their limit deviations come from GB/T 1800.1-2020 and GB/T 1800.2-2020), then spend the remaining budget on form/position and part dimensions, and only then on general tolerances. Never let GB/T 1804-2000 general tolerances cover a functional link, and never let GB/T 1184-1996 unspecified form/position tolerances cover air-gap-related coaxiality.
Cost lever: every grade of tightening adds turning, grinding and gauge cost, while adjusters convert tolerance pressure into assembly labour. High volume and short cycle time → tight tolerances plus automated assembly; low volume and high mix → looser tolerances plus selected shims.

#### Common variants (typology)
The same chain can be solved in four ways, and the choice is itself a design decision:
- Worst-case (extreme-value) method: TΣ = ΣTi = 0.10 + 0.12 + 0.04 + 0.02 = 0.28 mm; 100% interchangeability, no process data needed; the price is tight individual tolerances and the highest machining cost. Suits safety-related, low-volume or multi-supplier cases.
- Statistical (root-sum-square) method: TΣ = √(0.10² + 0.12² + 0.04² + 0.02²) = 0.1625 mm; individual tolerances can be relaxed by roughly 40%, but the method assumes independent links, near-normal distributions and controlled processes, and still leaves ppm-level escape risk. It needs SPC and sampling; process-capability data (the control-chart and capability basis of GB/T 4091-2001) is the prerequisite.
- Fitting method: measure H at assembly and select a shim (for example 0.10–0.50 mm in 0.02 mm steps); part tolerances can go to ±0.10, at the cost of a measuring station, shim inventory and traceability.
- Adjustment method: use wave washers, threaded adjusters or similar, adjust after assembly and lock; the cost is loosening protection and repeatability, and the adjustment travel is limited.
The four are often mixed: worst-case for the radial chain to protect the air gap, fitting for the axial chain to relax tolerances — the most common combination in motor assembly.

#### Failure modes and field criteria
- Axial preload-solid: stiff or noisy rotation by hand; steady bearing outer-ring temperature above about 95 ℃ (industry practice, not a national-standard limit); no-load current higher than a comparable unit; on teardown, axial indentations on the raceway, cage rub marks and discoloured grease.
- Excessive end-play: axial clearance felt when turning by hand with power off; dial-gauge axial movement above 0.3–0.5 mm (typical, varies by machine) → axial rotor vibration and noise in service, impact on coupling and encoder.
- Uneven air gap: four points at each stator end; if (max − min) exceeds 10% of the average → unbalanced magnetic pull; a 2× supply-frequency component or sidebands around the rotational frequency appear in the vibration spectrum (limit judgement belongs to GB/T 10068-2020); severe cases rub, leaving scratches on the stator bore, worn enamel and metal debris.
- Hot re-check: passing cold does not mean passing hot. Run the prototype to thermal equilibrium, then immediately turn it by hand and measure end-play and air gap, and feed the hot data back into the chain table.

#### How to use the standard clauses
- GB/T 5847-2004 Dimensional Chains — Calculation Methods: defines chain forms, calculation parameters and formulas — use it to define the links and the closing link, then apply worst-case or statistical formulas.
- GB/T 1800.1-2020 and GB/T 1800.2-2020: the former is the basis of tolerances, deviations and fits; the latter tabulates standard tolerance classes and limit deviations. Values such as IT6 = 0.022 mm and IT7 = 0.035 mm for φ100 come from the tables.
- GB/T 1184-1996: unspecified form and position tolerances, covering only straightness, flatness, perpendicularity, symmetry and circular run-out — it cannot cover air-gap-related coaxiality.
- GB/T 1804-2000: general tolerances for linear and angular dimensions without individual indications — suitable for non-fitting dimensions, not for functional links in the chain.
- GB/T 755-2025: rating and performance, temperature-rise limits and test methods; the hot-state upper bound (Class F, 105 K, resistance method) comes from here.
- Common misuse: labelling the bearing-seat depth with GB/T 1804 m-grade, or covering the φ100 spigot with GB/T 1184 unspecified coaxiality — the drawing passes and the assembly misses.

#### Outputs and the drawing
The chain table that goes with the drawing (part of the [[design-output-bom-drawings|Design Outputs: BOM and Drawings]] package) carries four things: each link's name, basic size and upper/lower deviations; the worst-case/statistical result of the closing link plus its criterion; the adjuster specification (shim thickness steps, wave-washer compression); and the inspection items (first-off H, B, t, s and four air-gap points; sampling plus SPC in production). Functional links get explicit size tolerances and fit codes; non-functional links use general tolerances with the standard number quoted; critical form/position gets datums and feature control frames. This table is the evidence that "assembly results are predictable" and a mandatory review item (see [[design-review-process|Design Review]]); whether the process is capable and whether tolerances should follow supplier capability belongs to [[dfm-motor-design|DFM in Motor Design]].

Boundary: this card covers only how the tolerance chain is built; fit values belong to [[bearing-fits-inner-outer]], geometric tolerancing to [[geometric-tolerance-datums]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic schematic (one view type: orthographic, axial dimension chain unfolded): the top row is the cold state with spigot depth, bearing width, ring and shim stacked and an axial clearance left at the right; the bottom row is the hot state where the links grow and eat part of the clearance">
  <g font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="13">
    <line x1="24" y1="34" x2="24" y2="196" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="356" y1="34" x2="356" y2="196" stroke="var(--gray-4)" stroke-width="1.2"/>
    <rect x="24" y="52" width="80" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="104" y="52" width="88" height="40" fill="var(--brand)"/>
    <rect x="192" y="52" width="52" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="244" y="52" width="52" height="40" fill="var(--bg-soft)" stroke="var(--purple)" stroke-width="1.6"/>
    <text x="64" y="42" text-anchor="middle" fill="var(--text)">Spigot</text>
    <line x1="64" y1="46" x2="64" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="148" y="42" text-anchor="middle" fill="var(--text)">Bearing</text>
    <line x1="148" y1="46" x2="148" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="218" y="42" text-anchor="middle" fill="var(--text)">Ring</text>
    <line x1="218" y1="46" x2="218" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="270" y="42" text-anchor="middle" fill="var(--purple)">Shim</text>
    <line x1="270" y1="46" x2="270" y2="52" stroke="var(--purple)" stroke-width="1"/>
    <line x1="296" y1="92" x2="296" y2="118" stroke="var(--green)" stroke-width="1"/>
    <line x1="356" y1="92" x2="356" y2="118" stroke="var(--green)" stroke-width="1"/>
    <line x1="300" y1="112" x2="352" y2="112" stroke="var(--green)" stroke-width="1.2"/>
    <path d="M296 112 l8 -3 v6 Z" fill="var(--green)"/>
    <path d="M356 112 l-8 -3 v6 Z" fill="var(--green)"/>
    <text x="326" y="104" text-anchor="middle" fill="var(--green)">Clearance</text>
    <rect x="24" y="146" width="88" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="112" y="146" width="96" height="40" fill="var(--brand)"/>
    <rect x="208" y="146" width="60" height="40" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="268" y="146" width="60" height="40" fill="var(--bg-soft)" stroke="var(--purple)" stroke-width="1.6"/>
    <line x1="328" y1="186" x2="328" y2="202" stroke="var(--orange)" stroke-width="1"/>
    <line x1="356" y1="186" x2="356" y2="202" stroke="var(--orange)" stroke-width="1"/>
    <line x1="332" y1="198" x2="352" y2="198" stroke="var(--orange)" stroke-width="1.2"/>
    <path d="M328 198 l8 -3 v6 Z" fill="var(--orange)"/>
    <path d="M356 198 l-8 -3 v6 Z" fill="var(--orange)"/>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">Cold vs hot: clearance shrinks (schematic)</text>
  </g>
</svg>
```

### 一句话
Tolerances stack into clearance; hot growth then eats part of it.

### 使用场景
**什么时候用**
- Before dimensioning end bells, rings and shims, build the chain table first
- Post-assembly clearance or air-gap misses: return to the chain
- Reviewing drawings for sensitivity-based tolerance allocation

**什么时候不用**
- Fit systems and grades — see [[fit-tolerance-basics|Fit and Tolerance Basics]]
- Specific fit choices — the t6 fit cards ([[bearing-fits-inner-outer|Bearing Fits]], [[spigot-fit-frame-end-bell|Spigot Fit]])
- GD&T callouts — see [[geometric-tolerance-datums|Geometric Tolerances and Datums]]

### 主线位置
当前: 4
标题: Learn the design
说明: The precision layer of design: the chain translates drawing tolerances into assembly outcomes

1. Build the axial chain —— clearance as output, shims as adjusters
2. Build the radial chain —— air gap and coaxiality as outputs
3. Verify hot —— the mismatch term on the books
4. Put the chain on the drawing —— inspection items land with it

### 容易混淆
- vs **Fit selection**：fits define "hole-shaft relations"; the chain defines "multi-part stacking" — a fit is one link, not the whole chain.
- vs **Tighter is better**：every tight tolerance carries process cost; allocation follows sensitivity — tight where sensitive, loose with adjusters where buffered.
- vs **Worst-case vs statistical**：worst-case guarantees 100% but starves individual tolerances; statistical (root-sum-square) relaxes them — choosing the method is itself a design decision.

### 选择题
An aluminum-frame machine with a steel rotor passes its axial chain check "exactly" when cold. The most likely consequence?
- A. Nothing happens
- B. After heating, the rotor grows more and compresses — even preloads solid — the axial clearance
- C. The air gap widens
- D. Insulation fails
答案: B
解析: Aluminum's expansion coefficient clearly exceeds steel's, so heating re-allocates the axial chain — "exact when cold" means zero hot margin; axial chains must be verified hot.

### 接下来学什么
- [[dfm-motor-design]] —— balancing tolerance demands against process cost
- [[tolerance-chain-axial-clearance]] —— the axial chain drawn out

### 来源
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 5847-2004 Dimensional Chains — Calculation Methods: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2004
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Standard Tolerance Classes and Limit Deviations for Holes and Shafts: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerance Values for Form and Position: State Bureau of Technical Supervision, 1996
- GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications: State Bureau of Quality and Technical Supervision, 2000
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation / Standardization Administration of China, 2025 (published 2025-08-01, effective 2026-02-01, identical to IEC 60034-1:2022, replaces GB/T 755-2019)
- GB/T 4091-2001 Control Charts for Conventional Processes: State Bureau of Quality and Technical Supervision, 2001 (identical to ISO 8258)
- 《机械设计手册》 (Mechanical Design Handbook), 6th edition, Cheng Daxian (ed.), Chemical Industry Press, 2016, ISBN 978-7-122-26050-5 — source of typical material constants such as the coefficient of linear expansion
