## 732. Rotor Cage Casting

- id: `rotor-cage-casting`
- 主题: `t7`

### 你可能会说

> How does the "squirrel cage" of a cage rotor get in there? And why do cast bars break?

### 是什么
A cage rotor's bars and end rings are die cast as one body: molten aluminum (or copper) fills every lamination slot and joins into end rings at the faces, cooling into a cage integral with the core; casting quality decides cage integrity, and broken bars or shrinkage are common roots of temperature rise and vibration. Casting makes bars, rings and core one part and removes bar insertion and brazing; the price is that filling defects cannot be reworked — one broken bar scraps the whole rotor.

### 别名
Rotor aluminum casting、Squirrel-cage die casting、Cage-bar casting、One-shot ring forming

### 正文分点
#### How it is cast
Rotor laminations are clamped in the die; molten aluminum (about 700℃, order of magnitude) is pressed into every slot and into the end-ring cavities, cooling into bars and rings in one shot. The die guarantees slot filling and ring shape; skewed slots and complex profiles raise the filling demands.

#### Common defects
Broken bar (a slot unfilled or the fill interrupted): the rotor current path breaks — torque drops, vibration and temperature rise. Shrinkage and gas pores: thick end-ring sections solidify last, weakening the conductive cross-section. Poor bonding to the core: bar-to-slot-wall gaps hurt heat transfer and strength. Broken-bar symptoms overlap bearing faults and eccentricity, so diagnosis uses rotor-defect detection methods to localize (see [[failure-overview|Failure Overview]]).

#### Aluminum vs copper
Aluminum is cheap, mature and light; copper conducts better with lower rotor loss but its high melting point stresses die life — used for high-efficiency machines (choose by efficiency class; no vendor named).

#### The design interface
Slot shape is set by design (starting torque vs efficiency, see [[squirrel-cage-induction-motor|Squirrel-Cage Induction Motor]]), and casting decides whether the shape can be filled — deep narrow slots, sharp corners and thin teeth are filling hazards. Ask the process before changing a slot shape: the textbook case of [[dfm-motor-design|DFM in Motor Design]].

#### Key parameters and process window (L3)
Process chain: stack the core (with skew) → load and preheat the die → melt aluminum (about 700 ℃) → die cast (aluminum at 650–670 ℃, typical, depending on alloy and machine) → hold pressure and cool → eject → trim gates and machine the end rings → inspect. Intensification pressure is commonly in the 50–80 MPa range (typical). The key quality parameters are not one dimension but three cross-section metrics: fill rate, end-ring/bar porosity, and aluminum conductivity. T/CASME 1921-2025 General Requirements for Cast Aluminum Rotors of New-Energy-Vehicle Asynchronous Motors sets graded requirements for all three; its public draft gives the order of magnitude of fill rate not less than 95%, ring/bar porosity not more than 15%, and aluminum conductivity not less than 28 MS/m (final values follow the standard text). The core-aluminum interface also needs preheat and cycle control: a too-cold core freezes the melt front and leaves short bars; a too-hot core invites soldering and ring shrinkage. Rotor bore and end-ring height tolerance bands follow the drawing; T/CASME 1921-2025 also suggests tolerance bands for the assembly.

#### Where defects come from and how they are judged (standard clause)
Four defect types have distinct physical causes:
- Broken bar: one slot is unfilled or the fill is interrupted, the melt freezing or entraining gas inside the slot. The end ring shows a notch; sectioning or CT reveals the void in the slot. Criterion: the bar's conductive section is missing, raising rotor equivalent resistance and cutting torque; plants commonly watch (1±2s)f1 sidebands in the stator-current spectrum (MCSA), with thresholds set by plant standard — no unified public criterion.
- Shrinkage: the thick end ring solidifies last with insufficient feed, leaving concentrated voids; the effective conductive section shrinks and local overheating follows. Criterion: void size and porosity on a ring section or CT, per the T/CASME 1921-2025 porosity requirement or the plant standard.
- Gas porosity: entrapment during filling, mostly at ring-to-bar roots; its walls are rounded, unlike the dendritic walls of shrinkage, so metallography or CT distinguishes them.
- Cold shut or short fill: melt fronts meet poorly, leaving a linear notch in the ring or fan blades; strength and conductive section drop together.
GB/T 15114-2023 provides the general grading framework for internal die-casting defects (Table 3, by critical/important/general zone, porosity A1–A4 and cold shuts B1–B4); the rotor cage is a dedicated part, so T/CASME 1921-2025 takes priority and the general standard backs it up.

#### Inspection and acceptance sequence
First-piece sectioning (cut the end ring, metallography, check filling and shrinkage) → appearance and ring dimensions → aluminum conductivity (eddy-current method, GB/T 12966-2022) → weighing or aluminum mass (an indirect fill-rate check) → CT or X-ray sampling (end ring and in-slot broken bars) → rotor assembly spin test (vibration, current fluctuation) → machine thermal and blocked-rotor tests (GB/T 1032-2023). Lot sampling follows the counting plans of GB/T 2828.1-2012. Note: passing appearance does not prove the absence of broken bars — they hide in the core section and need CT, sectioning or an electrical test as a backstop.

#### Failure modes and shop-floor criteria
Whole-machine symptoms: (1) broken bar — periodic torque fluctuation under load, rising vibration and noise, higher temperature rise; suspect the rotor only after bearing faults, air-gap eccentricity and supply phase loss are excluded. (2) End-ring shrinkage — rotor resistance rises, efficiency drops, the ring discolors from local overheating and may crack. (3) Cold shut or short fill — missing metal on the ring or fan blades, worse dynamic balance and vibration. (4) Poor bar-to-core bonding — worse heat transfer and higher temperature rise, with bars loosening over time. Shop-floor criteria: current-spectrum sidebands, vibration velocity RMS (whole-machine limits per GB/T 10068-2020, but the broken-bar criterion still needs a plant standard), section/CT defect size, conductivity. Repairability: broken bars and ring shrinkage cannot be reworked; the whole rotor is scrapped — the biggest quality cost of the casting route.

#### Common variants (typology)
Rotors in the same family fall into four cage routes:
- Aluminum die-cast cage vs fabricated copper cage: die casting forms in one shot at low cost for small-medium volume; copper bars pushed through slots with brazed end rings conduct better with lower loss for high-efficiency and large machines, at more processes and higher cost.
- High-pressure die casting vs low-pressure or squeeze casting: high pressure fills fast and is productive but carries higher broken-bar and gas-entrapment risk; low-pressure/squeeze fills calmly with better density for large diameters and high fill-rate demands, at a slower cycle.
- Single cage vs double cage or deep slot: a single cage is simple and efficient; double-cage or deep-slot designs use skin effect for higher starting torque, with more complex slots and harder filling (a design trade-off, see [[squirrel-cage-induction-motor|Squirrel-Cage Induction Motor]]).
- Radial straight slots vs skewed slots: straight slots simplify the die; skew suppresses harmonics and cogging torque but complicates core stacking and casting location and lengthens the fill path.
- Solid rotor vs cage rotor: a solid steel rotor works on surface eddy currents with different starting behavior for special cases; ordinary high-efficiency induction machines still use cast cages.

#### How to use the standard clauses
Two layers, general and dedicated: GB/T 15114-2023 covers die-casting material, internal-defect grading and inspection rules; T/CASME 1921-2025 covers fill rate, porosity, conductivity and assembly dimensions of cast aluminum rotors; GB/T 12966-2022 covers eddy-current conductivity testing; GB/T 1032-2023 covers whole-machine tests (DC resistance, temperature rise, blocked rotor, losses) but gives no broken-bar criterion; GB/T 2828.1-2012 covers sampling. In a technical agreement, put the "critical zone" on the end ring and the in-slot bars; do not write only "no defects" — that cannot be inspected, so give the level and the test method.

Boundary: This card covers only how the cage is cast, where broken bars and shrinkage come from, and the design-process boundary of "can this slot shape be filled"; why a cage rotor turns belongs to [[squirrel-cage-induction-motor|Squirrel-Cage Induction Motor]], rotor balancing to [[rotor-balancing|Rotor Balancing]], and where broken bars sit in whole-machine troubleshooting to [[failure-overview|Failure Overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cage casting (orthographic view): left, rotor end view looking along the shaft, with eight bars in the slots joined by an end ring; right, two defects magnified — a bar left unfilled (broken bar) and a shrinkage pore in the end-ring section." width="100%" xmlns="http://www.w3.org/2000/svg">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="110" cy="112" r="62" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(0 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(45 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(90 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(135 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(180 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(225 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(270 110 112)"/>
    <rect x="107" y="52" width="6" height="22" rx="1" fill="var(--brand)" transform="rotate(315 110 112)"/>
    <circle cx="110" cy="112" r="46" fill="none" stroke="var(--brand)" stroke-width="4"/>
    <circle cx="110" cy="112" r="18" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="30" y="60" fill="var(--text)">End ring</text>
    <line x1="40" y1="66" x2="78" y2="80" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="176" y="70" fill="var(--text)">Bars</text>
    <line x1="174" y1="72" x2="154" y2="70" stroke="var(--gray-4)" stroke-width="1"/>

    <rect x="236" y="56" width="132" height="26" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="242" y="60" width="40" height="18" fill="var(--brand)"/>
    <rect x="292" y="60" width="70" height="18" fill="var(--brand)"/>
    <rect x="282" y="60" width="10" height="18" fill="var(--orange)"/>
    <text x="236" y="44" fill="var(--text)">Broken bar</text>
    <line x1="244" y1="48" x2="244" y2="56" stroke="var(--gray-4)" stroke-width="1"/>

    <rect x="236" y="110" width="132" height="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="242" y="116" width="120" height="40" fill="var(--orange)" fill-opacity="0.25" stroke="var(--orange)" stroke-width="2.2"/>
    <circle cx="270" cy="136" r="6" fill="var(--orange)"/>
    <text x="170" y="142" font-size="12" fill="var(--text)">Porosity</text>
    <line x1="230" y1="140" x2="264" y2="136" stroke="var(--gray-4)" stroke-width="1"/>

    <text x="20" y="196" font-size="12" fill="var(--text-2)">Orange = defects: open circuit, reduced section</text>
  </g>
</svg>
```

### 一句话

One pour fills every slot and both end rings; one broken bar opens the circuit.

### 演示注解

Figure note: orthographic view — rotor end view with bars and two casting defects magnified.

### 使用场景
**什么时候用**
- Confirming die-castability when designing cage rotor slot shapes
- Adding broken bars to the checklist when an induction machine shows torque fluctuation, vibration or heat
- Weighing aluminum vs copper cages on efficiency and cost

**什么时候不用**
- Cage motor physics — see [[squirrel-cage-induction-motor|Squirrel-Cage Induction Motor]]
- Permanent-magnet rotor retention — see [[magnet-retention-methods|Magnet Retention Methods]]
- Rotor balancing — see [[rotor-balancing|Rotor Balancing]]

### 主线位置
当前: 4
标题: Learn the design
说明: Cage casting welds the "electrical loop" into the "iron slots": the casting account is due when the slot shape is drawn

1. Fix the slot shape —— starting/efficiency trade-off, castable at the same time
2. Fix the material —— aluminum or copper by efficiency class and cost
3. Control defects —— broken bars and shrinkage by inspection and resistance criteria
4. Verify the rotor —— three-phase DC resistance balance + trial-run vibration

### 容易混淆
- vs **Wound rotor**：a wound rotor uses copper windings with slip rings (see [[wound-rotor-induction-motor|Wound-Rotor Induction Motor]]); the cage is cast integral with no slip rings — different structure and maintenance.
- vs **Solid rotor**：solid steel rotors work on surface eddy currents for special cases; efficient cage machines still rely on cast cages.
- vs **Fabricated copper cage**：large machines use copper bars pushed through slots with brazed end rings, not casting; die casting is the mainstream for small-medium machines.

### 选择题
An induction motor develops periodic torque fluctuation, abnormal noise and elevated temperature rise; bearing and air-gap issues are excluded. What is most suspect next?
- A. Loose terminal-box bolts
- B. Broken rotor bars
- C. Fan spinning backwards
- D. Misprinted nameplate
答案: B
解析: Broken bars interrupt the rotor current path; the classic signs are periodic torque fluctuation, vibration and heat rise. With bearing and air-gap excluded, rotor broken-bar detection (commonly stator-current spectrum analysis) is next.

### 接下来学什么
- [[squirrel-cage-induction-motor]] —— what the cage does electromagnetically
- [[failure-overview]] —— where broken bars sit on the failure-diagnosis map

### 来源

- GB/T 15114-2009 Aluminium alloy die castings, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2009 (dimensional tolerances, porosity and surface quality).
- 《电机学》Electrical Machinery (5th ed.), Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2 (cage rotor structure and how broken bars affect operation).
- GB/T 15114-2023 Aluminum Alloy Die Castings, State Administration for Market Regulation & Standardization Administration of China, 2023 (replaces GB/T 15114-2009; internal defects graded by critical/important/general zone, porosity A1–A4 and cold shuts B1–B4 in Table 3 and normative Annex G).
- T/CASME 1921-2025 General Requirements for Cast Aluminum Rotors of New-Energy-Vehicle Asynchronous Motors, China Association of Small and Medium Commercial Enterprises, 2025 (published 2025-02-14, effective 2025-03-14; requirements for fill rate, ring/bar porosity, aluminum conductivity and assembly tolerance bands of cast aluminum rotors).
- GB/T 1032-2023 Test Methods for Three-Phase Asynchronous Motors, State Administration for Market Regulation & Standardization Administration of China, 2023 (DC resistance, temperature rise, blocked rotor, losses and efficiency; does not provide a broken-bar criterion).
- GB/T 12966-2022 Eddy-Current Test Method for Electrical Conductivity of Aluminum and Aluminum Alloys, State Administration for Market Regulation & Standardization Administration of China, 2022 (eddy-current conductivity testing of cast rotor aluminum).
- GB/T 2828.1-2012 Sampling Procedures for Inspection by Attributes — Part 1: Sampling Schemes Indexed by Acceptance Quality Limit (AQL) for Lot-by-Lot Inspection, General Administration of Quality Supervision, Inspection and Quarantine & Standardization Administration of China, 2012 (counting sampling plans for rotor lot inspection).

Broken-bar criteria (DC resistance unbalance, stator-current spectrum signatures) differ in threshold between machine types and plant standards and are not unified publicly (not disclosed).
