## 518. Interior PM Rotor Structure

- id: `interior-pm-rotor-structure`
- 主题: `t5`

### 你可能会说

> Burying the magnets inside the core certainly keeps them from flying off — but the slots are cut into the iron, so what does each side pay, magnetically and structurally?

### 是什么
An interior rotor buries magnets in punched slots wrapped by the core, which carries the centrifugal load — strong mechanically, salient with reluctance torque, the automotive drive mainstream; the price is leakage, bridge stress and punch complexity. It exists for a plain reason: radial magnet retention moves from an added constraint (glue, sleeve) to the geometry of the punching itself, so high-speed strength and salience stand on the same sheet.

### 别名
IPM structure (interior permanent magnet: magnets buried in the core)、Buried-magnet rotor、Built-in magnet rotor、Interior permanent-magnet rotor

### 正文分点
#### What it looks like
The punching carries magnet slots cut by blanking or laser: straight-bar slots hold one parallel magnet per pole and are the simplest; V slots angle two magnets per pole so flux meets at the pole centre; multi-layer slots stack two or three rows of magnets per pole. After the magnet goes in, the slot's outer end is often not cut through: a ring or a narrow strip of iron remains — the flux bridge — and the core uses it to tie the cut sheet back into one body. Centrifugal load therefore takes a short path: magnet → slot wall → flux bridge → rotor rim, and the magnet itself is only compressed, never pulled. That is the root of its high-speed reliability (the principle side in [[interior-pm-rotor-salience|Interior PM Rotor and Salience]]).

#### The electromagnetic gift and bill
Gift: the q-axis path (along iron) is magnetically easy, the d-axis path (through magnets) is hard — Lq > Ld, and salience delivers reluctance torque (see [[reluctance-torque|Reluctance Torque]]). Automotive IPM rotors commonly show a salience ratio Lq/Ld of 1.2–2.0 (typical design values, varying with pole count, barrier layers and saturation level; see [[rotor-saturation|Rotor Magnetic Saturation]]); the higher the ratio, the larger the reluctance share at the same current. D-axis current also presses the field, giving good field weakening and speed range — the reason it still produces torque at high speed. Bill: part of the flux never crosses the gap but closes between the magnet's own N and S faces through the iron beside the slot — leakage that discounts the useful flux. Its size depends on barrier and bridge design (see [[flux-barriers-and-bridges|Flux Barriers and Bridges]]), and on magnet grade and working temperature.

#### How big is the centrifugal force
Put numbers on it: a 30 mm × 10 mm × 3 mm sintered NdFeB block has a volume of 0.9 cm³ and a density of about 7.5 g/cm³, so a mass near 6.75 g (density is a typical value, varying with grade and maker; GB/T 13560-2017 governs magnetic properties, not density). At a rotor radius of 100 mm and 15000 r/min, the centripetal acceleration is a = ω²r ≈ 2.47×10⁶ m/s², about 25000 g (calculated). The force that must be restrained is F = ma ≈ 1.7 kN (calculated) — roughly a 170 kgf pull hanging on a few narrow iron bridges.
So the bridge is not "a bit of narrow iron" but a loaded part: its section area = bridge width × stack length, shared by the bridges on both sides and checked in tension. The real danger is not static strength but the stress concentration at the bridge root (2–3× is common) and high-cycle fatigue. Every 10% more speed raises the centrifugal force by about 21% (square law), so bridge width and fillets must be re-checked together (strength checks belong to [[mechanical-check-design|Mechanical Check]]).

#### Key dimensions and tolerances (L3)
- Lamination thickness: automotive rotor punchings commonly come in 0.35 mm and 0.50 mm, both in the nominal thickness series of GB/T 2521.1-2016 "Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet)"; thin sheets cut core loss and raise stack factor, but are more sensitive to blanking burr and stack stiffness.
- Slot-to-magnet clearance: commonly 0.05–0.15 mm per side (typical assembly values, varying with slot form and retention method); too much and the magnet rattles in the slot and wears its coating, too little and it will not go in or cracks under pressing. Retention methods (glue, potting, mechanical wedges) belong to [[magnet-retention-methods]].
- Core-to-shaft: the rotor bore and shaft journal use ISO fit codes per GB/T 1800.1-2020, commonly φ30 H7/k6 (hole +0.021/0, shaft +0.015/+0.002; limit deviations per the standard tables); too little interference and the core creeps on the shaft, too much and the bore collapses.
- Slot position and symmetry: symmetry of the magnet slot about the axis may rely on the unspecified tolerances of GB/T 1184-1996 (that standard does cover symmetry), but slot-centre position is not in its list and must be toleranced explicitly — leaving slot position to "unspecified tolerances" hands magnetic asymmetry straight to assembly vibration.
- Stacking: the stack factor is commonly 0.95–0.97 (typical process value) and the stack length comes from the electromagnetic design; a loose stack lets the core move under centrifugal and magnetic pull, leaving inter-lamination witness marks on the rim.
- Magnets and temperature: grades are chosen per GB/T 13560-2017, which classes sintered NdFeB by intrinsic coercivity into N, M, H, SH, UH, EH and TH, then grades each class by maximum energy product. A common SH-class grade (N42SH order) shows (BH)max of about 320–343 kJ/m³, Br minimum about 1.30 T and a maximum working temperature near 150 ℃ (figures are typical maker data; the standard text and current datasheet prevail). Rotor temperature eats directly into the magnet's operating point, and hot-state temperature rise is governed by the limit system of GB/T 755-2025 "Rotating electrical machines — Rating and performance" (limits per the standard text).

#### Assembly sequence and dimension chains
The sequence is simple, but every step changes the previous step's dimensions: blank the laminations → deburr → stack (cleats, rivets or welding) → insert magnets → press or shrink-fit the core onto the shaft → finish the rim and shaft extension → balance → magnetize (magnetize-before or after assembly, see [[magnetization-methods|Magnetization Methods]]).
Three dimension chains matter: (1) bore-to-shaft interference sets torque transfer and bore stress; (2) slot width versus magnet clearance sets whether the magnet rattles and whether the circuit stays symmetric; (3) rotor rim versus stator bore sets the air gap and the one-sided magnetic pull. Lose any one and the symptom shows up as vibration, noise or temperature rise — never as "that one dimension is wrong".
Shrink-fit temperature also needs control: the core is heated to the 150–200 ℃ range (typical process value, varying with interference and surface treatment) and slipped onto the shaft; if magnets are already fitted, check their allowable temperature first, or this single step burns part of the magnet's working margin.

#### Common variants (typology)
- Single-layer straight bars: one parallel magnet per pole, simplest, short leakage path, low salience; used where cost matters or speed is moderate.
- Single-layer V: two magnets per pole angled face to face, flux meets at the pole centre, higher salience and gap density; the most common automotive drive form (see [[v-shape-magnet-layout|V-Shape Magnet Layout]]).
- Double or multi-layer V: two or more rows of magnets per pole, more circuit freedom, better gap waveform and stronger field weakening; the price is a more complex punching, more bridges, and tighter stacking and assembly accuracy.
- U-shape (arc magnets): the slot is U-shaped or arced and the magnet is an arc block, giving a smoother flux path and a thinner pole shoe; the price is expensive magnet machining and difficult blanking.
- Spoke type (tangential concentration): magnets stand radially between iron spokes and are magnetized tangentially, so two magnets combine into one pole and gap density can exceed the magnet's Br; the price is a sleeve or bridges on the rim to carry centrifugal load, and a heavier structure.
Whatever the variant, one criterion rules: however the core cages the magnet, that is the path the centrifugal force takes.

#### Failure and field criteria
- Magnet rattle and coating wear: teardown shows the coating worn through to the silver-grey base and matching bright marks on the slot wall; running shows low-speed rattle and slight back-EMF fluctuation. The criterion is coating worn to base metal — it must be dealt with (thermal classes of coatings and insulation systems follow the class system of GB/T 11021-2014).
- Fatigue cracks in the flux bridge: usually start at the bridge-root fillet and are found by magnetic particle or dye penetrant inspection; vibration assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits" exceeds limits first, and a broken bridge means rotor-to-stator rubbing. Criterion: any detectable crack at the bridge root condemns the rotor — no weld repair.
- Irreversible demagnetization: back EMF drops noticeably from the as-built value (say more than 5%; the actual criterion is set by the technical specification) and current rises at the same torque; the magnet surface looks normal, but Br and Hcj re-measured per GB/T 3217-2013 "Permanent magnet (hard magnetic) materials — Methods of measurement of magnetic properties" fall below the grade minimum. The cause is usually high temperature plus weakening current, so temperature margin must be designed in at grade selection (see [[temperature-effects-on-magnets|Temperature Effects on Magnets]]).
- Loose core or creeping bore: insufficient core-to-shaft interference shows as noise at start/stop and axial play, with sliding marks on the journal at teardown — re-press or replace the shaft; glue is no remedy.
- Loose stack: inter-lamination witness marks and a growing stack length on the rim, with vibration and noise rising together; the criterion is visible inter-lamination offset plus out-of-tolerance stack length.

#### How to use the standard clauses
GB/T 2521.1-2016 governs lamination material and nominal thickness; GB/T 13560-2017 governs magnet grades and magnetic properties ((BH)max, Br, Hcj, maximum service temperature); GB/T 3217-2013 governs how those properties are measured; GB/T 1800.1-2020 governs fit codes for core-to-shaft and slot-to-magnet; GB/T 1184-1996 governs unspecified geometrical tolerances (it covers symmetry but not position); GB/T 755-2025 governs temperature rise and rating; GB/T 10068-2020 governs vibration assessment. Match these seven to their own questions when reviewing a drawing — judging bridge width against a temperature-rise standard, or expecting unspecified tolerances to cover slot position, is using the wrong clause.

Boundary: this card covers only the interior topology's structural form, centrifugal load and dimension chains, variants and failure criteria; V-layout details belong to [[v-shape-magnet-layout]], barrier and bridge magnetics to [[flux-barriers-and-bridges]], the salience principle to [[interior-pm-rotor-salience]], magnet retention to [[magnet-retention-methods]], lamination stacking and shaft joints to [[rotor-laminated-core]], and balancing to [[rotor-balancing]]; how these parts fit together on the rotor is mapped in [[rotor-overview|Rotor Overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Interior PM rotor cross-section (cut perpendicular to the shaft axis): four-pole rotor, hatched iron, one V-pair of orange magnets per pole, a narrow iron bridge left between each slot end and the rotor rim, dashed circle for the air gap, shaft bore at the centre">
  <defs>
    <pattern id="h518" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <circle cx="200" cy="112" r="88" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <circle cx="200" cy="112" r="80" fill="url(#h518)" stroke="var(--text-2)" stroke-width="2.2"/>
    <circle cx="200" cy="112" r="16" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <g>
      <g transform="rotate(0 200 112)">
        <g transform="rotate(-18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
        <g transform="rotate(18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
      </g>
      <g transform="rotate(90 200 112)">
        <g transform="rotate(-18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
        <g transform="rotate(18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
      </g>
      <g transform="rotate(180 200 112)">
        <g transform="rotate(-18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
        <g transform="rotate(18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
      </g>
      <g transform="rotate(270 200 112)">
        <g transform="rotate(-18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
        <g transform="rotate(18 200 66)"><rect x="194" y="36" width="12" height="30" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="195.5" y="39" width="9" height="24" rx="2" fill="var(--orange)"/></g>
      </g>
    </g>
    <text x="30" y="182">Rotor core</text>
    <line x1="108" y1="178" x2="150" y2="160" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="104" y="58">Magnet</text>
    <line x1="150" y1="60" x2="193" y2="53" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="282" y="42">Iron bridge</text>
    <line x1="280" y1="44" x2="211" y2="35" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="316" y="74">Air gap</text>
    <line x1="312" y1="76" x2="281" y2="75" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="20" y="104">Shaft bore</text>
    <line x1="95" y1="108" x2="184" y2="112" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="218" text-anchor="middle" font-size="12" fill="var(--text-3)">Schematic cross-section: hatched iron, orange magnets</text>
  </g>
</svg>
```

### 一句话
Magnets buried in core slots; narrow iron bridges take the pull.

### 使用场景
**什么时候用**
- Automotive drive or high-speed machine selection: confirming the IPM route
- Grounding salience torque and field-weakening discussions in structure
- Weighing flux-bridge strength and leakage compensation

**什么时候不用**
- Simple servo jobs — surface may be leaner
- V-layout design details — the V-layout card
- Magnet selection itself — the magnet physics chain

### 主线位置
当前: 3
标题: 拆解部件
说明: The automotive mainstream: strength, salience and weakening in one package

1. Know the structure —— magnets buried, core caging, bridges linking
2. Keep the gift —— Lq>Ld salience, reluctance torque, good weakening
3. Keep the bill —— leakage, bridge stress, punching complexity
4. Grasp the mainstream logic —— strength and density win together

### 容易混淆
- vs **Surface-mounted**：buried carries load and salient; glued is simple and non-salient — strength and EM traits are opposites.
- vs **Flux bridge**：the bridge is the narrow mouth link; "interior" is the whole topology — the bridge is its weakest link.
- vs **SynRM**：SynRM is pure reluctance with no magnets; IPM is magnet-led with reluctance support — same salience origin, different field source.

### 选择题
Compared with surface mounting, why is the interior rotor fundamentally more reliable at high speed?
- A. The magnets are thicker
- B. The outer core carries centrifugal load; the magnet takes no radial pull
- C. The magnet grade is higher
- D. The rotor is lighter
答案: B
解析: Burial lets the iron cage take the centrifugal load so magnets escape direct tension; A, C and D are unrelated to the topology's load-bearing essence.

### 接下来学什么
- [[v-shape-magnet-layout]] —— the family's most popular V arrangement
- [[flux-barriers-and-bridges]] —— how barriers and bridges leash leakage

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, State Administration for Market Regulation and Standardization Administration of China, 2017 (seven coercivity classes N/M/H/SH/UH/EH/TH, grades by maximum energy product, magnetic properties and maximum service temperature)
- GB/T 3217-2013 Permanent Magnet (Hard Magnetic) Materials — Methods of Measurement of Magnetic Properties, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013 (measurement of Br, Hcb, Hcj, (BH)max)
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Delivered in the Fully-processed State — Part 1: Grain Non-oriented Steel Strip (Sheet), General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (nominal thickness series 0.35 mm, 0.50 mm, 0.65 mm)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerances of Form and Position, State Bureau of Technical Supervision, 1996
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 11021-2014 Electrical Insulation — Thermal Evaluation and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014
