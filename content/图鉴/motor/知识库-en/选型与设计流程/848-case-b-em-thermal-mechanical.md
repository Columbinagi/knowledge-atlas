## 848. Case B: EM to Thermal and Mechanical Checks

- id: `case-b-em-thermal-mechanical`
- 主题: `t8`

### 你可能会说

> The winding initials are set — how does the check chain run, and where do we go after a "fail"?

### 是什么
Case B takes Case A's winding initials through the check chain: three flux densities → losses and temperature rise → mechanics and bearings, giving each gate its criterion and its "where to revise" exit — checking is not ceremony; every gate has a way back. The same imaginary machine continues; all numbers are teaching values.

### 别名
Check-flow demo、Design walkthrough (checks)、EM/thermal/mechanical gates、Teaching case B

### 正文分点

#### Why the four gates cannot be re-ordered
Each gate consumes the previous gate's output: the magnetic gate fixes the three flux densities, which sets the loss budget for iron and copper; the loss budget lets the thermal gate compute a temperature rise; the thermal gate fixes material temperatures and the cooling boundary, so the mechanical gate knows how much interference survives hot; the mechanical gate then constrains journal diameter and span, and only then does bearing life get its turn. Reverse the order and the failure is structural: thermal before magnetics builds the loss budget on densities that were never checked, so a "pass" is a false pass; bearings before mechanics locks the journal diameter to a bearing number, and a failed critical speed forces a restart. The winding starting point handed over by Case A (4 poles, 36 slots, initial turns and wire gauge) is where this chain begins; all four gates add to it.

#### Magnetic gate: tooth-density worked example and the geometry-first revision
The tooth-density estimate is B_t = B_g × τ_s ÷ (k_Fe × b_t), where B_g is the air-gap flux density, τ_s = πD/Q the slot pitch (D = stator bore, Q = slot count), k_Fe the stacking factor, and b_t the tooth width. Teaching example: B_g = 0.85 T, D = 120 mm, Q = 36 gives τ_s = π×120÷36 ≈ 10.5 mm; with b_t = 5.5 mm and k_Fe = 0.95, B_t = 0.85×10.5 ÷ (0.95×5.5) ≈ 1.70 T. Non-oriented silicon steel enters its saturation knee above roughly 1.6–1.7 T (typical, varying with grade and thickness; grades belong to t7), so the teaching criterion is a design value ≤ 1.65 T → 1.70 T fails. Revision: widen the tooth to 6.0 mm, B_t falls to about 1.56 T and passes; the cost is slot area, so slot fill and wire gauge must be re-arranged ([[turns-and-wire-sizing|Turns and Wire Sizing]], [[slot-fill-factor|Slot Fill Factor]]).
Why geometry before material: a higher magnet grade raises B_g and pushes the tooth further into saturation, the wrong direction; widening the tooth changes only the lamination, not the magnet or the supplier. That ranking is the magnetic gate's revision exit, and it is also what this case's quiz question tests.

#### Thermal gate: a complete loss—thermal-resistance—rise worked example
Inputs (teaching values): rated total loss P_loss = 720 W (copper about 300 W, iron plus mechanical about 420 W), and whole-machine thermal resistance R_th = 0.15 K/W (a typical order for a self-ventilated small/medium machine; it varies with cooling method and manufacturer).
Computation: ΔT = P_loss × R_th = 720 × 0.15 = 108 K.
Criterion: F-class insulation, resistance-method temperature-rise limit 105 K (GB/T 755-2025, Rotating electrical machines — Rating and performance; reference coolant temperature 40 °C; exact clauses, corrections and special-machine provisions are governed by the standard text) → 108 K > 105 K, fail. Check it once more in absolute terms: 40 + 108 = 148 °C, still below the 155 °C F-class rating (GB/T 11021-2014, Electrical insulation — Thermal classification and designation), so the insulation is not yet "burning" — but there is no margin left, and a hot summer day or a high grid voltage will cross the line.
Revision, in the order "cut losses → improve conduction → add cooling". First, reduce current density by 5%: copper loss falls by about 10% with I² (300 → 270 W), total loss 690 W → ΔT ≈ 104 K, barely passing with under 1 K (below 1%) of margin, short of the usual 10%–20% margin band. Second, vacuum impregnation or potting improves contact resistance, taking R_th to 0.135 K/W (about 10% lower, typical and process-dependent) → ΔT = 690 × 0.135 ≈ 93 K, a 12 K margin (about 11%), inside the band. Water cooling alone can recover 20–40 K (typical), but it moves structure and sealing — the out-of-order move of "hiding the electromagnetics behind cooling".
Do not forget the second ruler: magnet temperature = 40 °C ambient + winding rise + rotor-to-stator difference. H-grade NdFeB is limited to about 120 °C and SH grade to about 150 °C (typical, manufacturer- and grade-dependent); with another 15 K on the rotor side, a 93 K rise means about 148 °C at the magnet, leaving 2 K on SH — passing the winding check does not mean passing the magnet check ([[thermal-check-design|Thermal Check]]).

#### Mechanical gate: speed squared sets the difficulty, two items still to check
Estimate centrifugal stress as σ ≈ ρv² with v = ωr = 2πnr/60. For rotor radius r = 0.05 m and steel density ρ ≈ 7850 kg/m³: at 1500 r/min, v ≈ 7.85 m/s and σ ≈ 0.48 MPa; run the same rotor at 15000 r/min and v is ten times higher while σ is a hundred times higher, about 48 MPa. That arithmetic is why mechanical difficulty rises with speed squared ([[mechanical-check-design|Mechanical Check]]): the mechanical gate is almost automatic for slow machines and becomes the dominant gate for high-speed ones.
At 1500 r/min the centrifugal item is far below the allowable and passes; two items remain. First, does the interference fit survive hot? The thermal-expansion difference can eat the cold interference and let the sleeve and magnet separate (the interference account in [[mechanical-check-design|Mechanical Check]]). Second, the critical-speed distance: the common industry criterion is n_cr ≥ 1.25 × n_max, i.e. ≥ 1875 r/min here; a short, stiff rotor's first critical speed is usually several thousand r/min, so it passes — but if the design moves above 6000 r/min, critical speed becomes the dominant gate ahead of strength ([[critical-speed-check|Critical Speed Check]]).
Mechanical problems after assembly mostly show up as vibration: acceptance follows GB/T 10068-2020, Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration, and over-tight bearing fits or poor end-bell coaxiality surface there.

#### Bearing gate: an L10h worked example that changes the shaft journal
Under GB/T 6391-2010, Rolling bearings — Dynamic load ratings and rating life, the basic rating life of a ball bearing is L10h = (C/P)³ × 10⁶/(60n), with C the basic dynamic load rating (N, from the manufacturer's catalogue), P the equivalent dynamic load (N) and n the speed (r/min). Teaching example: start with 6206, C = 20.3 kN (typical, manufacturer-dependent), equivalent radial load P = 1.8 kN, n = 1500 r/min → C/P ≈ 11.3 and L10h ≈ 11.3³ × 10⁶ ÷ (60 × 1500) ≈ 1.6 × 10⁴ h.
Criterion: target life 20000 h × safety factor 1.2 = 24000 h (the factor covers statistical uncertainty in the duty spectrum) → 1.6 × 10⁴ h < 2.4 × 10⁴ h, fail. Revision: move to 6207, C = 25.5 kN (typical, manufacturer-dependent) → C/P ≈ 14.2 and L10h ≈ 3.2 × 10⁴ h > 24000 h, pass. Cost: the journal grows from 30 mm to 35 mm, so bearing housing, end bell, shoulder and locking parts all follow, and critical speed plus deflection must be recomputed — the classic case of the life gate changing an earlier decision ([[bearing-life-design|Bearing Life Check]]).
Duty-table completeness decides whether the account is credible: computing L10 from the rated point alone is only the first book; with reducer overhang, belt tension or frequent overload, P must be folded from "load × speed × time share" into an equivalent load, otherwise life is overestimated ([[bearing-life-design|Bearing Life Check]]).

#### Revision exits and the suspicion of a first-time pass
The four gates' revision exits form a priority list: the magnetic gate moves geometry (tooth width, slot shape); the thermal gate moves losses first, conduction second, cooling last; the mechanical gate moves material, structure or the speed ceiling; the bearing gate moves the bearing number and drags the journal with it. The discipline is to change one main variable per round and recompute — change two at once and a pass tells you nothing about which one did the work, the same root-cause discipline as Case C.
A first-time pass is not automatically good news: if every gate passes comfortably with margins above 30%, the assumptions are probably loose (flux density, thermal resistance or duty spectrum taken too optimistically) or the design is over-built (wasted cost and mass). This case deliberately sends the first two gates back once, to show that checking is a loop, not a single pass.

#### Common variants (typology)
Check chains are organised in three ways, chosen by stage and risk:
- Serial gate: a failed gate returns to the upstream step. Small computation and clear ownership; suits fast convergence on a single concept. Cost: downstream conflicts stay invisible, and a bad first-gate assumption may surface only at the third gate.
- Parallel multiphysics: magnetics, thermal and structure iterate together in coupled simulation. Exposes cross-physics conflicts early; suits high power density and platform products. Cost: modelling, compute and parameter-calibration effort.
- Sensitivity-driven: scan parameters first, spend effort on the most sensitive gate. Suits variant design and improving an existing product. Cost: an extra scan round, and heavy dependence on model accuracy.
The three are not substitutes: use the serial gate at drawing stage, parallel simulation before prototype, and sensitivity ranking for variants; only side by side do they reveal which conclusion is merely an artefact of the assumption set.

Boundary: this card covers only the order, criteria, worked examples and revision exits of the magnetic → thermal → mechanical → bearing gates; the algorithms of each gate belong to [[magnetic-circuit-check|Magnetic Circuit Check]], the thermal-resistance chain and its two rulers to [[thermal-check-design|Thermal Check]], the three mechanical accounts to [[mechanical-check-design|Mechanical Check]], critical speed to [[critical-speed-check|Critical Speed Check]], and L10 plus the duty spectrum to [[bearing-life-design|Bearing Life Check]]; the concept stage belongs to [[case-a-requirement-to-winding|Case A]], post-prototype deviation and iteration to [[case-c-prototype-iteration|Case C]], detailed structure to t6 and test methods to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four check gates in order along the design chain (flow view): the magnetic and thermal gates are orange because each sends the design back for revision (widen teeth, cut current density), while the mechanical and bearing gates carry green ticks as direct passes; arrows run left to right, showing checking is gate by gate with revision exits on the first two">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="8" y="70" width="84" height="76" rx="8" fill="var(--orange)" fill-opacity=".1" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="108" y="70" width="84" height="76" rx="8" fill="var(--orange)" fill-opacity=".1" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="208" y="70" width="84" height="76" rx="8" fill="var(--green)" fill-opacity=".1" stroke="var(--green)" stroke-width="2.2"/>
    <rect x="308" y="70" width="84" height="76" rx="8" fill="var(--green)" fill-opacity=".1" stroke="var(--green)" stroke-width="2.2"/>
    <path d="M18 96 A10 10 0 1 1 34 96" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M34 90 L39 96 L31 97 Z" fill="var(--orange)"/>
    <path d="M118 96 A10 10 0 1 1 134 96" fill="none" stroke="var(--orange)" stroke-width="2"/>
    <path d="M134 90 L139 96 L131 97 Z" fill="var(--orange)"/>
    <path d="M228 98 L236 106 L252 86" fill="none" stroke="var(--green)" stroke-width="2.4"/>
    <path d="M328 98 L336 106 L352 86" fill="none" stroke="var(--green)" stroke-width="2.4"/>
    <text x="50" y="134" text-anchor="middle" fill="var(--text)">Magnets</text>
    <text x="150" y="134" text-anchor="middle" fill="var(--text)">Thermal</text>
    <text x="250" y="134" text-anchor="middle" fill="var(--text)">Mech</text>
    <text x="350" y="134" text-anchor="middle" fill="var(--text)">Bearing</text>
    <path d="M104 108 L96 104 L96 112 Z" fill="var(--gray-4)"/>
    <path d="M204 108 L196 104 L196 112 Z" fill="var(--gray-4)"/>
    <path d="M304 108 L296 104 L296 112 Z" fill="var(--gray-4)"/>
    <text x="200" y="192" text-anchor="middle" font-size="12" fill="var(--text-3)">First two gates revise: widen teeth,</text>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">cut current density</text>
  </g>
</svg>
```

### 一句话
Four gates in order; the first two force a revision.

### 演示注解

Figure note: flow view — the four check gates: magnetic, thermal, mechanical, bearing.

### 使用场景
**什么时候用**
- Walking the check order once concept initials exist
- Demonstrating the "criterion → disposition → recheck" loop to newcomers
- Auditing which gate your own scheme is most likely to fail

**什么时候不用**
- Real product data — every number here is a teaching value
- Single-gate mechanics — the respective check cards
- The post-prototype story — see [[case-c-prototype-iteration|Case C]]

### 主线位置
当前: 4
标题: Learn the design
说明: Case trilogy two: the four check gates' criteria and dispositions demonstrated

1. Magnetic gate —— three densities, geometry-first revisions
2. Thermal gate —— knob order, loss first
3. Mechanical gate —— tightens with speed squared
4. Bearing gate —— duty-table completeness sets credibility

### 容易混淆
- vs **Case A**：A produces initials, B verifies them — "concept first, checks second"; the order cannot invert.
- vs **Simulation and tests**：the case demos lumped-path checking; simulation and prototype tests are its confirmation means (see [[efficiency-map-test|Efficiency Map Test]]).
- vs **"One-pass checking"**：real design checking is a loop — this case also shows one revision; a single pass usually means the footing was too loose.

### 选择题
In Case B, why is "widen the teeth" preferred over "a higher magnet grade" when the tooth nears saturation?
- A. Tooth changes are cheap
- B. A higher magnet grade would worsen tooth saturation — the wrong direction; geometry directly lowers tooth density
- C. Magnets take longer to source
- D. Tooth width does not affect density
答案: B
解析: Tooth saturation comes from concentrated flux and narrow teeth — widening diverts flux and lowers density; a stronger magnet raises flux and aggravates saturation (directionally wrong). A is an observation not a reason, and D is false.

### 接下来学什么
- [[case-c-prototype-iteration]] —— the prototype stage: tests exposing deviation and the iteration loop
- [[thermal-check-design]] —— the full knob order of the thermal gate

### 来源
- Modern Permanent Magnet Motor Theory and Design (1st ed. 1997; 2016 reprint), Ch. 3 "Fundamentals of magnetic circuit calculation for PM motors", 3.1 and 3.2: Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles (published and effective 2024-05-28; replaces GB/T 18488.1-2015 and GB/T 18488.2-2015): State Administration for Market Regulation / Standardization Administration of China, 2024
- GB/T 755-2025 Rotating electrical machines — Rating and performance (published 2025-08-01, effective 2026-02-01): State Administration for Market Regulation / Standardization Administration of China, 2025
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2014
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2010
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration: State Administration for Market Regulation / Standardization Administration of China, 2020
