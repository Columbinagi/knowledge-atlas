## 128. Rotor Assembly

- id: `rotor-assembly`
- 主题: `t1`

### 你可能会说

> In the reports, the cage motor's and the PMSM's "rotor assembly" part numbers differ a lot — under the same machine housing, how many things actually change in the rotor?

### 是什么
The rotor assembly is the rotating half of the motor: the rotor core carries the magnetic structure (cage bars or magnets), the shaft carries torque out, and balancing rings plus the fan finish dynamic balance and cooling — it sets the machine's speed ceiling and torque output. It must be assembled as one unit because the magnetic circuit, torque transmission and balance share the same shaft and the same datum faces; any part fitted off-centre eventually shows up as uneven air gap, vibration or bearing overheating.

### 别名
Rotor unit、Rotating assembly、Rotor subassembly、Wound or caged rotor

### 正文分点
#### The core: the spinning magnetic carrier
Like the stator core, the rotor core is a stack of silicon-steel sheets, commonly 0.35 mm and 0.50 mm thick (GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel - Part 1: Non-oriented electrical steel strip and sheet), with a stacking factor commonly 0.92–0.96 (typical values). It differs from the stator not in material but in what lives in the slots: cage machines die-cast aluminium or insert copper bars, PM machines hold magnets or punch magnet slots directly. Core-to-shaft joining uses interference or a key: interference commonly 0.02–0.05 mm (typical value, varying with shaft diameter and machine size), keyways sized to GB/T 1095-2003 Parallel keys - Cross-section dimensions of keyways and GB/T 1096-2003 Parallel keys - Ordinary type. Why not rely on the key alone: a key sits in its keyway with clearance, so reversing and shock loads cause fretting wear; the interference fit carries the friction torque and the key is only a backup and locator. But the interference must not be pushed either — too much raises tooth stress, warps the stack and distorts the air gap, so "the tighter the better" fails here too.

#### The shaft: the torque highway
Shafts are commonly 45 steel or 40Cr, quench-and-tempered; bearing-seat and extension surface roughness, roundness and hardness decide bearing life and sealing, with the deep dive in the t6 shaft series, so this card records only three things. ① Every shoulder transition needs a fillet, commonly R0.5–R1 mm (typical value) — a sharp corner is a fatigue-crack starter. ② Bearing seats follow GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits, commonly H7/k6 transition or H7/js6, depending on bearing type and load direction: too loose and the inner ring creeps and wears the journal, too tight and it eats the bearing's internal clearance and raises temperature rise. ③ The extension keyway and centre hole are the datums for later assembly and alignment — never use them as prying points. Critical speed sets the speed ceiling, and the operating speed should avoid the critical-speed band by roughly ±20% (a design convention, not a standard clause).

#### Magnet retention and high-speed strength
What separates a PMSM rotor from a cage rotor most is that the magnets must be held in place. Surface-mounted (SPM) designs glue magnets to the OD and rely on a sleeve or banding; interior (IPM) designs bury magnets in core slots, restrained by the slot shape and magnetic bridges. Why speed is hard: centrifugal force rises with the square of speed. Worked example — one magnet of 10 g mass, centre-of-mass radius 50 mm, at 16000 r/min: angular speed ω=2πn/60≈1676 rad/s, centrifugal force F=m·r·ω²≈0.01×0.05×2.81×10⁶≈1400 N (about 140 kgf), a thousand times the magnet's own weight. Only the sleeve, banding or bridges can carry that: sleeves commonly 0.5–1.5 mm (typical values, carbon fibre or stainless steel), bridges commonly 1–2 mm (typical values). Magnet grade temperature classes run N/H/SH/UH/EH, corresponding to maximum operating temperatures commonly 80/120/150/180/200 °C (typical values, varying with maker and suffix) — dropping one grade saves cost, but once a hot spot exceeds the class temperature the demagnetisation is irreversible and the back-EMF never comes back.

#### Cage bars and end rings: the cage rotor's current path
A cage rotor has no coils; slot bars and two end rings form closed loops. Small and medium machines mostly use die-cast aluminium (one shot, low cost), while large machines and high-slip duties use copper bars welded to end rings (higher conductivity, lower loss, but welding quality and end-ring clamping are the process difficulties). Bar and end-ring cross-section sets starting torque and slip: a larger section means lower resistance and better running efficiency but lower starting torque — which is why the same frame comes in "high-efficiency" and "high-starting-torque" rotor versions. The electromagnetic design of the rotor current path belongs to t4/t5; this card only recognises the structural part.

#### Dynamic balance: the invisible step
Unbalance becomes centrifugal force at speed, rising with the square of speed, so a rotor that passes at 1500 r/min may fail completely in a 12000 r/min machine. Balance grade follows GB/T 9239.11-2025 Mechanical vibration - Rotor balancing - Part 11: Procedures and tolerances for rotors by flexibility (balance methods and tolerances for rigid rotors), with motor rotors commonly in G2.5–G6.3 (typical selection range). The permissible residual unbalance is estimated as U=9549·G·M/n (U in g·mm, G the balance grade in mm/s, M rotor mass in kg, n the maximum operating speed in r/min): a 10 kg rotor at 3000 r/min at G6.3 gives U≈9549×6.3×10/3000≈200 g·mm. That order of magnitude means a few grams of correction weight decides pass or fail — and explains why the balance mark must go on the assembly and be re-indexed after any teardown. Two-plane balancing is the norm for this kind of length-to-diameter ratio; metal removal (drilling, milling) and adding weights each cost something: removal adds no parts but weakens the section, adding weights can be re-adjusted but takes space and needs locking.

#### Bearing seats and axial location
A rotor has two supports, and thermal growth must go somewhere, so one end is fixed and one floats: the fixed end uses a circlip or an end-bell shoulder to stop the outer ring axially, while the floating end lets the outer ring slide in its housing to absorb shaft growth. Why not fix both: at tens of kelvin of temperature rise the shaft grows by a few hundredths of a millimetre (card 124 gives the worked example), and fixing both turns that growth into bearing preload, which raises temperature rise further until the bearing burns out. Bearing-seat tolerances, shoulder height and transition fillets follow bearing catalogues and GB/T 1800.1-2020; a common deep-groove ball bearing 6205 (25 mm bore, 52 mm OD) takes H7/k6 or H7/js6, and the shaft shoulder diameter is generally at least 0.9 times the bearing inner-ring OD (bearing-catalogue recommendation), otherwise it cannot hold the inner ring and axial force will not pass through.

#### Common variants (typology): five rotor types
All called "rotor assembly", yet five structures mean five different selection logics. The cage rotor is core + cast-aluminium or copper cage + end rings + shaft: simplest structure, lowest cost, essentially maintenance-free, at the price of limited starting torque and running slip loss — suited to fans, pumps and general industry. The wound rotor carries a three-phase winding in the slots, brought out through slip rings to external resistors: high starting torque and low starting current, at the price of slip-ring and brush maintenance — used for heavy starting and speed control. The surface-mount PM rotor glues magnets to the OD: high air-gap flux density, high torque density, low inductance, at the price of sleeve-based retention and demagnetisation/high-speed strength becoming the main agenda — mostly medium-low-speed servo and some traction machines. The interior PM rotor buries magnets in the core: saliency gives reluctance torque and easy field weakening for wide speed range, at the price of bridge leakage and complex rotor strength design — used for high-speed and wide-speed-range duties. Solid and reluctance rotors are the other two roads: a solid steel rotor is the sturdiest and suits very high speed at the price of high loss, while a SynRM rotor has no magnets, good cost and temperature capability, at the price of lower power factor. The selection order is three questions: first the speed ceiling (which decides magnet retention and sleeve), then starting and speed-control requirements (which decide cage, wound or PM), finally cost and maintenance (which decide cast aluminium versus copper bars, sleeve versus banding).

#### Failures and field criteria
Rotor faults nearly always map onto current, vibration, back-EMF or teardown traces.
- Demagnetisation: back-EMF (or the kV constant) more than 5% below the factory design value (typical criterion), no-load current up, current up at the same torque, locked-rotor torque down; on teardown the magnets may look perfect, which is exactly the signature of over-temperature demagnetisation.
- Broken bars and cracked end rings: three-phase current imbalance, torque ripple and rising vibration, worst during heavy starting; criteria are current sidebands and specific vibration components, with cracked end rings or bars separated from the ring on teardown.
- Magnets thrown and sleeve cracks: a sudden vibration jump at speed, rub-through, foreign matter in the air gap; teardown shows circumferential sleeve cracks or shifted magnets — a catastrophic failure, stop at once.
- Journal wear: a bearing-seat diameter worn by more than 0.02 mm (typical criterion) needs repair or a new shaft, showing as inner-ring creep, rising temperature and noise.
- Rub-through (rotor touching stator): four-point air-gap deviation beyond ±10% (typical criterion), periodic rubbing noise when running, scrape marks on one side of the gap on teardown.
- Sheared key or crushed keyway: after frequent reversing or overload shocks the key shears or the keyway wall crushes, showing as lost torque transmission, relative rotation of shaft and core (alignment marks shifted) and abnormal impact noise.

#### Using the standard clauses
Terms follow GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines; balance grades and tolerances follow GB/T 9239.11-2025; fits follow GB/T 1800.1-2020, with unstated geometrical tolerances per GB/T 1184-1996; keys follow GB/T 1095-2003 and GB/T 1096-2003; whole-machine vibration assessment follows GB/T 10068-2020; temperature rise and rating follow GB/T 755-2025 Rotating electrical machines - Rating and performance. Two common misuses: first, treating the balance grade as "smaller is always better" — G1 demands a better balancing machine and more hours, which is waste on an ordinary industrial motor; second, copying a shaft's general tolerance band onto the bearing seat — bearing fits must consider load direction (rotating inner ring versus stationary outer ring) and internal clearance together, so they are chosen from the bearing catalogue plus GB/T 1800.1-2020 rather than copied from a single H7/k6.

Boundary: this card covers only the rotor assembly's composition, magnet retention, balance grade and field criteria; magnet grades, demagnetisation curves and magnetic-circuit design belong to t5, shaft strength, critical speed and bearing selection to t6 and [[bearings-and-shaft-system]], balancing process parameters (machine, correction locations) to t7, the rotor deep dive to [[rotor-overview]], the stationary half to [[stator-assembly]], and whole-machine assembly order and part numbering to [[motor-exploded-view]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor assembly in longitudinal section (cut along the axis): shaft, rotor core and slot magnets are distinguished by three hatch patterns, the bearing seats at both shaft ends are shown as dashed outlines, the air-gap dimension is marked above the core, and the bore is left blank">
  <defs>
    <pattern id="hatch128-shaft" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="0.7"/>
    </pattern>
    <pattern id="hatch128-core" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="0.7"/>
    </pattern>
    <pattern id="hatch128-mag" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--purple)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="32" y1="112" x2="372" y2="112" stroke="var(--gray-5)" stroke-width="1" stroke-dasharray="12 3 3 3"/>
    <line x1="100" y1="44" x2="340" y2="44" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="8 4"/>
    <rect x="44" y="98" width="328" height="28" fill="url(#hatch128-shaft)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="110" y="58" width="180" height="40" fill="url(#hatch128-core)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="110" y="126" width="180" height="40" fill="url(#hatch128-core)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="126" y="70" width="148" height="14" fill="url(#hatch128-mag)" stroke="var(--purple)" stroke-width="1.6"/>
    <rect x="126" y="140" width="148" height="14" fill="url(#hatch128-mag)" stroke="var(--purple)" stroke-width="1.6"/>
    <rect x="58" y="92" width="28" height="40" fill="none" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 3"/>
    <rect x="330" y="92" width="28" height="40" fill="none" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 3"/>
    <line x1="266" y1="46" x2="274" y2="46" stroke="var(--text-2)" stroke-width="1"/>
    <line x1="266" y1="56" x2="274" y2="56" stroke="var(--text-2)" stroke-width="1"/>
    <line x1="270" y1="46" x2="270" y2="56" stroke="var(--text-2)" stroke-width="1"/>
    <text x="30" y="86" fill="var(--text-2)">Shaft</text>
    <line x1="56" y1="90" x2="56" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="130" y="34" fill="var(--text-2)">Rotor core</text>
    <line x1="152" y1="38" x2="160" y2="58" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="60" y="196" fill="var(--purple)">Magnets in slots</text>
    <line x1="176" y1="190" x2="204" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="196" fill="var(--text-2)">Bearing seat</text>
    <line x1="296" y1="190" x2="344" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="270" y="42" font-size="12" fill="var(--text-2)">Air gap 0.5–1.0 mm</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Section: three hatch types for shaft, core, magnets</text>
  </g>
</svg>
```

### 一句话
The shaft runs through the laminated core; magnets sit in its slots.

### 使用场景
**什么时候用**
- Comparing cage and PMSM part numbers and wanting to see exactly what changes in the rotor
- Checking core, shaft and balance relations during rotor repair or bearing change
- Building a part picture before discussing high-speed design, vibration or noise

**什么时候不用**
- Magnet grades and demagnetization curves — go into the t5 magnet series
- Shaft strength calculations and tolerances — the t6 shaft series
- The stationary side — return to the [[stator-assembly|Stator Assembly]]

### 主线位置
当前: 1
标题: Know the machine
说明: Third machine card: the rotating half's three-piece set, showing how "magnetic structure rides the shaft"

1. Meet the core —— cage bars or magnets live in its slots
2. Meet the shaft —— the torque highway resting on bearings
3. Remember balance —— dynamic balance decides vibration and life
4. Split by type —— cage is simplest; PMSM adds the magnet agenda

### 容易混淆
- vs **Rotor core**：the core is one sub-part; the "rotor assembly" also carries the shaft, balancing and magnet retention.
- vs **Armature**：in DC-machine vocabulary the "armature" is the current-carrying part (a brushed machine's rotor); induction and PMSM rotors are not necessarily called armatures — avoid mixing terms.
- vs **Coupling**：the coupling sits beyond the shaft extension connecting the load; it is not part of the rotor assembly number.

### 选择题
A PMSM develops strong vibration as it approaches its rated speed ceiling, and teardown shows no dynamic-balance marks on the rotor. What is the soundest judgment?
- A. Unrelated to balance; too many magnets
- B. Residual unbalance grows with the square of speed, standing out at high speed — rebalance is needed
- C. A stator winding problem
- D. The air gap is too large
答案: B
解析: Unbalance force grows with the square of speed — invisible at low speed, dominant at high speed; rebalancing to the chosen grade is the standard remedy.

### 接下来学什么
- [[stator-assembly]] —— back to the stationary half's three-piece set
- [[rotor-overview]] —— t5 opens the rotor deep dive with duties and architectures
- [[bearings-and-shaft-system]] —— how bearings carry this shaft, in the next card

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.1 Structure and Operating States of Three-Phase Induction Machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Theory and Design of Modern Permanent Magnet Machines, 1st ed. (2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- GB/T 9239.11-2025 Mechanical vibration - Rotor balancing - Part 11: Procedures and tolerances for rotors by flexibility: State Administration for Market Regulation, Standardization Administration of China, 2025 (balance grades and residual-unbalance formula)
- GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation, Standardization Administration of China, 2020 (bearing-seat and core fits)
- GB/T 1184-1996 Geometrical tolerances - Unstated tolerance values: State Bureau of Technical Supervision, 1996
- GB/T 1095-2003 Parallel keys - Cross-section dimensions of keyways: General Administration of Quality Supervision, Inspection and Quarantine, 2003
- GB/T 1096-2003 Parallel keys - Ordinary type: General Administration of Quality Supervision, Inspection and Quarantine, 2003
- GB/T 10068-2020 Mechanical vibration of rotating electrical machines with shaft heights of 56 mm and above - Measurement, evaluation and limits: State Administration for Market Regulation, Standardization Administration of China, 2020
- GB/T 755-2025 Rotating electrical machines - Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025
- GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel - Part 1: Non-oriented electrical steel strip and sheet: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016
