## 538. Rotor Design Tradeoffs

- id: `rotor-design-tradeoffs`
- 主题: `t5`

### 你可能会说

> Thicker magnets, wider bridges, more poles — every decision tugs at something else? Is there an "order of trade" for rotor design?

### 是什么
Rotor design is a four-corner balance: performance (flux linkage ψf and saliency), strength (speed limit), temperature (heat class and cooling), cost (magnet mass and process) — each corner pulls the other three, and the trade converges in the order "strength fixes topology, temperature fixes grade, performance tunes dimensions".

### 别名
Rotor balancing of goals、Design compromise、Performance-strength-cost square、Rotor scheme convergence

### 正文分点
#### The corners pull each other
Thicker magnets: ψf and torque rise, but saturation and leakage shift, cost rises, inertia grows. Wider flux bridge: strength up, leakage up, saliency down (saliency is the extra torque from unequal d/q-axis reluctance) (see [[flux-barriers-and-bridges|Flux Barriers and Bridges]]). More poles: electrical frequency rises at the same speed with iron loss climbing, but per-pole magnet mass falls. Touch any corner and ask "who gets dragged" before writing.

#### The convergence order
First the strength boundary: target speed and rotor diameter fix the centrifugal stress level, bounding topology (surface/interior) and the bridge-width floor (see [[interior-pm-rotor-structure|Interior PM Rotor Structure]] and [[mechanical-check-design|Mechanical Check]]). Second the temperature boundary: working temperature picks the magnet grade family and thermal management (see [[magnet-grade-families|Magnet Grade Families]]). Only then performance tuning: magnet thickness, barrier layers, skew segmentation optimized inside the bounds.

#### Who each decision drags
Magnet thickness ↔ gap density ↔ tooth/yoke density ↔ temperature rise; bridge width ↔ leakage ↔ reluctance torque ↔ strength; pole count ↔ frequency ↔ iron loss and controller frequency ceiling. This "drag web" is why rotor design rarely lands in one pass — typically electromagnetic, strength and thermal iterate for convergence (the flow around [[design-output-bom-drawings|Design Outputs]]).

#### Common variants (typology)
Same rotor design, but the starting point converges to four typical stances, each with its own price:
- Cost-first: surface PM, single-layer magnets, low-grade NdFeB or ferrite, shortest lamination and assembly chain; the price is low power density and temperature margin — suited to low speed with generous thermal conditions.
- Power-density-first: interior multi-layer (V or flat), thin bridges, high grade (SH/UH); short flux path and strong saliency; the price is leakage and bridge-root stress, with margin needed on both overspeed and demag (structure in [[interior-pm-rotor-structure|Interior PM Rotor Structure]], bridge trade in [[flux-barriers-and-bridges|Flux Barriers and Bridges]]).
- High-speed-first: slender rotor, small diameter, sleeve or binding, high balance grade; centrifugal stress is the first constraint, and magnet thickness yields to diameter and bridge width (fixing in [[magnet-retention-methods|Magnet Retention Methods]], balancing in [[rotor-balancing|Rotor Balancing]]).
- Wide-speed, low-ripple: multi-layer flux barriers, skew segmentation, non-uniform bridges; good saliency and waveform; the price is complex stamping, more leakage and process cost (skew in [[rotor-skew-and-segmentation|Skew and Segmentation]]).
The four are not exclusive labels; a machine often lands on a combination of two. This card owns the stance; structural detail belongs to the neighbour cards above.

#### Numerical bounds and magnitudes
- Air gap: automotive PM machines commonly run 0.5–0.8 mm single-side (typical values, varying by maker and rating). A smaller gap raises flux density and torque, but tolerance, assembly eccentricity and strike risk rise with it — the first trade between performance and process.
- Magnet thickness: a single layer is commonly a few millimetres (typical values, varying by maker). More thickness buys ψf, but leakage, saturation, inertia and cost rise together; past the saturation point of the magnetic circuit, thickness no longer buys torque linearly.
- Bridge width: commonly 1–2 mm (typical values, varying by maker and strength check). Every extra bit raises strength and stiffness and also leakage, while lowering reluctance torque — the "leakage versus strength" pair of accounts in [[flux-barriers-and-bridges|Flux Barriers and Bridges]] are two of the four corners here.
- Centrifugal stress: 10% more speed means about 21% more stress (square law). This is the mathematics behind "strength boundary first": move the speed target and the topology and bridge floor move with it; no amount of performance tuning buys it back.
- Temperature and grade: the suffixes H, SH, UH and EH step up temperature capability and coercivity; the maximum operating temperature is taken from GB/T 13560-2017 "Sintered neodymium-iron-boron permanent magnet materials" and the maker's data; the working temperature must stay below the chosen class with margin (temperature behaviour in [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).
- Balance: high-speed designs often call for G2.5 or better (G-level definitions in the ISO 21940 series; exact tolerances per the standard text and customer specification). At 3000 r/min and G2.5, G = e·ω gives about 8 μm of permissible eccentricity (illustrative calculation; actual allocation depends on correction planes and rotor mass).

#### One convergence example
Target: an interior-PM rotor with a 12000 r/min maximum speed and a 120 mm outer diameter. (1) Strength: reserve the 1.2× overspeed boundary, check centrifugal stress at 1.44×, and fix the bridge-width floor and whether a sleeve is needed. (2) Temperature: pick the SH class with margin for the working temperature; the cooling concept must meet the temperature-rise limits of GB/T 755-2025 "Rotating electrical machines — Rating and performance" (exact values in the standard text). (3) Performance: inside the bridge floor and the temperature boundary, tune magnet thickness, layer count and skew, back-calculating from the back-EMF target. (4) Verification: run the overspeed test per GB/T 755-2025 (1.2 times the highest rated speed or 1.15 times the no-load speed, whichever is higher, for 2 min), then re-measure run-out and balance. Reverse the order and the result is: thicker magnets first, then the bridge turns out too narrow — the electromagnetic scheme is thrown away.

#### Failure symptoms and criteria
- Skipping the strength boundary and thinning the bridge: cracks at the bridge root after the overspeed test or in service, rotor imbalance, eventually a stator strike. Criterion: after the GB/T 755-2025 overspeed test the bridge root shows no crack visually or by magnetic-particle inspection, and run-out and balance do not jump; any value over the drawing condemns the part (failure chain in [[rotor-failure-modes|Rotor Failure Modes]]).
- Skipping the temperature boundary and choosing a low grade: heat plus demag current causes irreversible demagnetization. Criterion: back-EMF clearly below the birth baseline, and HcJ re-measured per GB/T 3217-2013 "Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties" falls below the grade floor of GB/T 13560-2017.
- Chasing performance by thickening the magnets: leakage and saturation rise, inertia and cost rise, and current at the same torque does not fall while temperature rise climbs. Criterion: current and temperature rise both worsen at the same duty point, proving the extra thickness did not become useful flux linkage (saturation in [[rotor-saturation|Rotor Saturation]]).
- Chasing cost by thinning magnets or narrowing bridges: torque and demag margin both fall, showing up as weak overload capability and easier demagnetization after a stall or a short circuit. The criteria chain matches [[rotor-failure-modes|Rotor Failure Modes]]: electrical quantities first, mechanical quantities next, material teardown last.

#### How to use the standard clauses
- GB/T 13560-2017 owns grades, magnetic properties and maximum operating temperature — the selection basis for the temperature boundary;
- GB/T 3217-2013 owns the measurement of Br, HcB, HcJ and (BH)max — design inputs and incoming acceptance must use the same method, otherwise the numbers are not comparable;
- GB/T 755-2025 owns rating, temperature rise and the overspeed test — the acceptance condition for the strength and temperature boundaries;
- the ISO 21940 series owns balance quality grades; the G-level requirement for high-speed designs follows it (exact tolerances per the standard text and customer specification).
Two misuses: taking a grade-table Br from GB/T 13560-2017 as the machine's air-gap flux density (leakage, temperature and saturation still apply); taking a GB/T 755-2025 temperature-rise limit as the magnet's temperature ceiling (temperature rise is whole-machine and winding; magnet temperature depends on rotor heat transfer and cooling). Standards give method and acceptance, not "how thick the magnet should be" — thickness, bridge width and air gap come from electromagnetic and strength checks; anyone citing a standard to say "the magnet should be 5 mm" is using it in the wrong place.

#### A closing word
This topic ran from topology to failure, and every landing spot sits on these four corners: when reading any rotor drawing, first ask "where does it stand on the corners, what did it sacrifice" — the fastest ruler for reading others' designs. The next topic (t6) turns to mechanical structure and fits.

Boundary: this card covers only the four-corner tradeoffs and their convergence order; formal strength checking belongs to [[mechanical-check-design]], magnet grade selection to [[magnet-selection-in-design]], surface/interior topology detail to [[surface-pm-rotor-structure|Surface PM Rotor Structure]] and [[interior-pm-rotor-structure|Interior PM Rotor Structure]], bridge width and leakage to [[flux-barriers-and-bridges|Flux Barriers and Bridges]], skew segmentation to [[rotor-skew-and-segmentation|Skew and Segmentation]], the failure chain to [[rotor-failure-modes|Rotor Failure Modes]], and whole-machine (motor + reducer + inverter) matching to topic t8.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow diagram (not to scale): the convergence order of rotor design — the strength-boundary band is widest, the temperature boundary narrows it, and performance tuning is the narrowest band; top to bottom is the order, boundaries first and tuning inside them">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <!-- bound 1: strength (speed and diameter set centrifugal stress -> topology and bridge floor) -->
    <rect x="30" y="30" width="340" height="48" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="44" y="52" font-size="13" fill="var(--text)">Strength bound</text>
    <text x="44" y="70" font-size="12" fill="var(--text-3)">speed / diameter → topology / bridge</text>
    <circle cx="340" cy="54" r="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <line x1="340" y1="36" x2="340" y2="31" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="340" y1="72" x2="340" y2="77" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="322" y1="54" x2="316" y2="54" stroke="var(--orange)" stroke-width="1.8"/>
    <line x1="358" y1="54" x2="364" y2="54" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M200 85 L196 80 L204 80 Z" fill="var(--text-2)"/>
    <!-- bound 2: temperature (working temperature sets grade and cooling) -->
    <rect x="50" y="86" width="300" height="48" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="64" y="108" font-size="13" fill="var(--text)">Temperature bound</text>
    <text x="64" y="126" font-size="12" fill="var(--text-3)">working temp → grade / cooling</text>
    <rect x="300" y="100" width="28" height="14" fill="var(--orange)"/>
    <path d="M302 96 q4 -4 8 0 q4 4 8 0 q4 -4 8 0" fill="none" stroke="var(--orange)" stroke-width="1.4"/>
    <path d="M306 91 q4 -4 8 0 q4 4 8 0" fill="none" stroke="var(--orange)" stroke-width="1.4"/>
    <path d="M200 141 L196 136 L204 136 Z" fill="var(--text-2)"/>
    <!-- bound 3: performance (magnet thickness, layers, skew tuned inside the bounds) -->
    <rect x="70" y="142" width="260" height="48" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="2.2"/>
    <text x="84" y="164" font-size="13" fill="var(--text)">Performance tuning</text>
    <text x="84" y="182" font-size="12" fill="var(--text-3)">magnet thickness / layers / skew</text>
    <rect x="300" y="158" width="26" height="16" fill="var(--orange)"/>
    <line x1="294" y1="158" x2="294" y2="174" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="290" y1="158" x2="298" y2="158" stroke="var(--text-2)" stroke-width="1.2"/>
    <line x1="290" y1="174" x2="298" y2="174" stroke="var(--text-2)" stroke-width="1.2"/>
  </g>
</svg>
```

### 一句话
Lock strength first, then temperature; tune performance only inside both.

### 使用场景
**什么时候用**
- Starting a rotor scheme: set the corners before touching geometry
- Reviewing someone's rotor drawing: locate its trade stance fast
- When iteration stalls: check whether a strength or temperature boundary was skipped

**什么时候不用**
- One corner's details — its own topic card
- Stator-side trades — the stator topic
- System-level (motor + reducer + inverter) matching — topic 8

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor topic's closing: nineteen cards folded into one four-corner map

1. Set the corners —— performance, strength, temperature, cost
2. Keep the drags —— what magnet thickness, bridge width, pole count each pull
3. Hold the order —— strength fixes topology, temperature fixes grade, performance tunes
4. Use the ruler —— ask the corner stance of any rotor drawing

### 容易混淆
- vs **Whole-machine selection**：whole-machine selection also matches inverter, reducer and duty (t8); this card owns only the rotor's own corners.
- vs **Slot-pole selection**：the pairing is a joint stator-rotor question (t8); this card trades rotor-internal parameters — different level.
- vs **Cost accounting**：cost awareness spans the whole design flow (t8); here cost is one of the four corners — local versus global.

### 选择题
A scheme iterates many rounds without converging: thicker magnets overheat, wider bridges drop torque. The likely process error?
- A. Skipping the strength and temperature boundaries and forcing the performance dimension
- B. The magnet grade is too high
- C. Wrong pole count
- D. Simulation error
答案: A
解析: Convergence demands locking the temperature boundary (grade/cooling) and strength boundary before tuning performance dimensions; performance tuning without boundaries makes the corners fight each other — exactly why boundaries come first.

### 接下来学什么
- [[mechanical-check-design]] —— the formal strength-boundary check
- [[magnet-selection-in-design]] —— the temperature-boundary selection step

### 来源
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, ed., Ch. "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors", 6.2 Structure of PM synchronous motors: Tang Renyuan et al., China Machine Press, 1997 (reprinted 2016), ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. "Synchronous Machines", 6.1 Basic structure and operating states of synchronous machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered Neodymium-Iron-Boron Permanent Magnet Materials, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2017 (grades, magnetic properties, temperature characteristics and maximum operating temperature)
- GB/T 3217-2013 Permanent Magnet (Magnetically Hard) Materials — Methods of Measurement of Magnetic Properties, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013 (measurement of Br, HcB, HcJ and (BH)max)
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (graded temperature-rise limits; overspeed test at 1.2 times the highest rated speed or 1.15 times the no-load speed, whichever is higher, for 2 min)
