## 522. Flux Barriers and Bridges

- id: `flux-barriers-and-bridges`
- 主题: `t5`

### 你可能会说

> Those air slits on the rotor punching and the narrow iron strips left at their ends — why deliberately cut the core once and then leave a piece?

### 是什么
A flux barrier is an air slit punched into the sheet (blocking flux); a flux bridge is the narrow iron strip left at its mouth (carrying structure) — cut and keep together: magnetically the circuit looks gapped, structurally the sheet stays whole.

### 别名
Magnetic barrier slot、Magnetic bridge、Barriers and bridges、Air slots and connecting bridges

### 正文分点
#### The division of labour
The barrier (air slit) does not conduct flux — it is the circuit's "wall": flux that would shortcut is forced around the long way, and salience grows (the Lq/Ld gap widens). The bridge (narrow strip) is the "doorframe": it ties the cut [[rotor-laminated-core|rotor laminated core]] into one piece to fight centrifugal force. The wall manages flux, the frame manages force — neither can be dropped.
Their positions are locked together: the bridge must stay at the mouth of the slot, i.e. on the only path by which centrifugal force travels from the cut-off iron island back into the rotor body. The barrier sits just outside the magnet end (blocking the flux that would leak from the magnet ends toward the neighbouring pole), so the bridge is the thin layer between that barrier and the rotor rim — the same layer that forms the pole shoe. "How wide the barrier" and "how thick the bridge" are therefore not independent dimensions but one radial chain sliced from the magnet end outward: barrier width + bridge thickness + remaining pole-shoe thickness = constant.

#### The trick: saturate the bridge first
The bridge is narrow, so flux crowding pushes its density up and it saturates fast — a saturated ferromagnet's permeability collapses (relative permeability falls from thousands to single digits, roughly μr≈1–10), approximating a "magnetic insulator" (mechanism in [[magnetization-curve|Magnetization Curve and Saturation]] and [[rotor-saturation|Rotor Magnetic Saturation]]). The design deliberately saturates the bridge at load, so this structurally necessary strip turns nearly invisible on the magnetic map — structurally present, magnetically absent. That is the cleverest move in IPM design.
Saturation is not free: a saturated bridge runs at high flux density, so its iron loss and local temperature rise are above the rest; and "saturation" works only because flux is squeezed through, so the wider the bridge the more flux is needed to drive it there and the more leakage follows — the invisibility has a ceiling.
Put a magnitude on it: a bridge 1.0 mm wide with a 60 mm stack gives a 60 mm² section; at a silicon-steel saturation of 1.8 T (typical, 1.6–2.0 T by grade) one bridge carries about 1.8×60×10⁻⁶ ≈ 0.11 mWb (estimate). So each bridge leaks roughly 0.1 mWb; with 2–3 mWb of gap flux per pole, the two bridges eat 7%–10%. Widen the bridge from 1.0 to 1.5 mm and leakage scales with section to about 0.16 mWb per bridge — which is why every 0.1 mm change in bridge width forces the magnetics to be recomputed.

#### Trading bridge width
Wider bridge: better strength, less breakage risk, but saturation needs more flux and leakage grows — magnetic performance concedes. Narrower bridge: less leakage, better salience, but stress concentrates and high speed gets risky. The trade shifts with speed and temperature targets — no universal number; strength checks ([[mechanical-check-design|Mechanical Check]]) and circuit simulation rule together.
Do the strength arithmetic: for a 160 mm rotor with barriers at r≈65 mm, the "island" of pole shoe plus magnets weighs about 0.23 kg (pole arc 47 mm, pole-shoe thickness 10 mm, stack 60 mm, iron at 7.65 g/cm³), and at 15000 r/min ω≈1571 rad/s with the island centroid at r≈73 mm, the centripetal acceleration is a = ω²r ≈ 1.8×10⁵ m/s² and the required force F = ma ≈ 41 kN (estimate). Two 1 mm×60 mm bridges share it, about 20 kN each, giving a nominal tensile stress near 340 MPa — already at the door of silicon-steel yield (about 350 MPa), and with the 2–3× stress concentration it breaks. That is the arithmetic behind "the bridge is vulnerability number one on high-speed punchings", and why bridge width commonly lands at 1–2 mm (typical values) rather than thinner for the sake of the magnetics.
Process sets two floors: the minimum blanking slit is generally not below 1–1.5× material thickness (process experience: about 0.35–0.5 mm for 0.35 mm sheet, 0.5–0.75 mm for 0.50 mm sheet), because a narrower slit will not blank cleanly and the burr grows; and the bridge root needs a fillet (R0.5–1 mm is common) — a square corner is a crack starter.

#### Barrier shape and layer count (L3)
Three common shapes: a straight slit (runs straight out from the magnet end — simplest, blocks the lateral end leakage); an L-shaped or stepped barrier (turns once to lengthen the leakage path, blocking it more thoroughly at the cost of an extra corner in the die); and an arced barrier (curves along the magnet end, smoothest circuit and most even pole shoe, most expensive die). The choice is not about looks but about "which shortcut does the leakage take" — bend the barrier to where that path is shortest.
Barrier width commonly 1.5–3 mm (typical design values): too narrow and flux simply goes around its ends, too wide and the pole shoe thins out, the bridge span grows and the punching loses stiffness. An R0.5–1 mm radius at the mouth trades stress against blanking; the remaining thickness from barrier end to rotor rim (bridge plus pole shoe) commonly runs 1.5–3 mm (typical values), and it sets both bridge width and pole-shoe stiffness.
On layer count: a single barrier blocks one leakage path and is the simplest structurally; two layers (an inner and an outer ring of barriers) cut the leakage path in two for better salience and waveform, but double the bridges — each needing its own strength check — and remove more of the iron section; three or more layers appear in high-speed, wide-speed-range designs where the returns diminish and saturation risk climbs (a design judgement; confirm with FEA and prototypes).

#### Key dimensions and tolerances (L3)
- Lamination material and thickness: per GB/T 2521.1-2016 "Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet)", the 0.35 mm and 0.50 mm nominal thicknesses are the most used; thinner sheet makes the blanking burr a larger fraction of the same bridge width, so bridge roots crack more easily.
- Bridge width tolerance: punching bridge width is usually held to ±0.05 mm (typical blanking process value); a 0.1 mm deviation changes leakage by roughly ±10% in proportion to section (estimate) — which is why bridge width must be toleranced explicitly and never left to unspecified tolerances.
- Geometrical tolerances: symmetry of the barrier about the axis may rely on the unspecified tolerances of GB/T 1184-1996 "Geometrical tolerances — Unspecified tolerances of form and position" (that standard does cover symmetry), but **barrier centre position is not in its list** and must be toleranced explicitly; an off-centre barrier makes leakage asymmetric on the two sides, which turns directly into one-sided magnetic pull.
- Fits: the rotor bore-to-shaft fit code follows GB/T 1800.1-2020 "Geometrical product specifications (GPS) — ISO code system for tolerances on linear sizes — Part 1: Basis of tolerances, deviations and fits" (φ30 H7/k6 is common); too little interference lets the core creep on the shaft, too much pulls the bridge roots apart.
- Stacking: stack factor commonly 0.95–0.97 (typical process value); a loose stack lets the bridges shift relative to each other under centrifugal and magnetic pull, leaving bright wear marks at the bridge roots.
- Magnets and heat: magnet grade and working temperature per GB/T 13560-2017 "Sintered neodymium iron boron permanent magnets"; the thermal class of magnet coatings and slot insulation follows GB/T 11021-2014 "Electrical insulation — Thermal evaluation and designation" — local overheating near a bridge destroys the coating first and the magnet next.
- Temperature rise and vibration: machine temperature-rise limits per GB/T 755-2025 "Rotating electrical machines — Rating and performance" (limits per the standard text); vibration assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits".

#### Assembly and process sequence
Sequence: blank the laminations (barriers and bridges formed in one blanking step) → deburr (bridge-root burr must go: it is both a crack starter and an inter-lamination short) → stack (rivets, cleats or welding) → insert magnets → end plates or sleeve → press or shrink-fit the shaft → turn the rim → balance → magnetize (see [[magnetization-methods|Magnetization Methods]]).
Three moments in that sequence are dangerous for the bridge: (1) blanking tears micro-cracks at the bridge root; (2) stacking leaves adjacent sheets' bridge roots stepped out of line; (3) shaft pressing and shrink fitting apply radial expansion that pulls the roots apart. So bridge-root fillet and burr are commonly first-article inspection items, the stack gets a visual and penetrant check, and shrink-fit temperature and interference are back-calculated from the fit tolerance (150–200 ℃ is common; typical process values, varying with interference and surface treatment).
On the dimension chain, bridge width, barrier width and pole-shoe thickness share one radial dimension: move the barrier inward 0.1 mm and the bridge grows 0.1 mm while the pole shoe shrinks 0.1 mm — change one and both the leakage and the centrifugal-strength accounts must be re-checked.

#### Common variants (typology)
- End bridge (single-sided): the bridge remains only between the barrier and the rotor rim, with the barrier open toward the magnet slot — the most common form, simple, and bridge width is the only strength knob.
- Double bridge (inner and outer): bridges on both ends cut the iron into a "floating island" — stronger and stiffer, with more leakage.
- No bridge plus sleeve or binding: the punching has no bridge at all and a non-magnetic sleeve or carbon-fibre binding carries the centrifugal load — lowest leakage and best magnetics, at the cost of an extra part and an interference or curing process (see [[magnet-retention-methods|Magnet Retention Methods]]).
- Multi-layer barriers: two or more rings of barriers segment the leakage path for better salience and waveform, with doubled bridge count.
- Stepped or arced barriers: lengthen the leakage path or follow the magnet end to block it more thoroughly, at higher die cost.
- Barrier formed as one with the magnet slot: the barrier is the end extension of the magnet slot, blanked in the same cut — one less slit and one less bridge root, a common current practice.

#### Failure and field criteria
- Fatigue cracking at the bridge root: usually starts at the root fillet and is visible by magnetic-particle or dye-penetrant inspection; in service vibration assessed per GB/T 10068-2020 exceeds limits first, and a growing crack ends with a broken bridge and rotor-to-stator rubbing. Criterion: any detectable crack at the bridge root condemns the rotor — no weld repair.
- Bridge too wide, leakage too high: back EMF and torque fall below design (back EMF a few percent low, say 3%–5%; the actual criterion is set by the technical specification), while current and temperature rise at the same torque; the criterion is type-test back EMF and efficiency missing design values, with temperature rise beyond the GB/T 755-2025 limit.
- Bridge too narrow, yielding: after high-speed running the rotor's rim runout grows and the balance drifts; at teardown the bridge roots show plastic deformation or blue heat marks. Criterion: rim runout beyond drawing, or balance beyond the G-grade requirement (balance quality per the G-grade concept in [[rotor-balancing|Rotor Balancing]]; specific tolerances per customer specification).
- Barrier off-centre, asymmetric circuit: unequal leakage on the two sides shows as one-sided pull, low-frequency vibration and noise; noise measured per GB/T 10069.1-2006 "Measurement and limits of noise of rotating machines — Part 1: Measurement of noise of rotating machines" (limits per the standard text), with peaks at once and twice running speed.
- Blanking burr and inter-lamination shorting: bridge-root burr short-circuits adjacent sheets into a local eddy-current loop, showing as local core overheating and burnt coating; the criterion is high stack core loss or burnt spots near the bridge root at teardown, with the thermal class judged per GB/T 11021-2014.
- Magnet-end demagnetization: when the barrier fails to block end leakage, the magnet's end corners sit at the worst operating point, back EMF falls and Hcj re-measured per GB/T 3217-2013 "Permanent magnet (hard magnetic) materials — Methods of measurement of magnetic properties" drops below the grade minimum.

#### How to use the standard clauses
GB/T 2521.1-2016 governs lamination material and thickness; GB/T 1184-1996 governs unspecified geometrical tolerances (symmetry included, position not); GB/T 1800.1-2020 governs rotor bore-to-shaft fits; GB/T 13560-2017 governs magnet grades and working temperature; GB/T 11021-2014 governs the thermal class of coatings and insulation; GB/T 755-2025 governs temperature rise; GB/T 10068-2020 and GB/T 10069.1-2006 govern vibration and noise measurement and evaluation; GB/T 3217-2013 governs re-measuring magnetic properties after suspected demagnetization. Note: **no national standard states "what value" a barrier width or bridge width should take** — the standards cover materials, the tolerance system and acceptance methods, while the actual numbers come from strength checks, electromagnetic simulation and the plant's process capability. Anyone quoting a standard to claim "the bridge should be 1.5 mm" is using the standard in the wrong place.

Boundary: this card covers only the barrier-bridge division of labour, the saturation trick, bridge-width trade-offs and barrier shape and layer count; saturation itself belongs to [[rotor-saturation]], magnet layout forms to [[v-shape-magnet-layout]], the interior topology overall to [[interior-pm-rotor-structure]], magnet retention to [[magnet-retention-methods]], and the failure overview to [[rotor-failure-modes|Rotor Failure Modes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cross-section (local, cut perpendicular to the shaft axis, one pole of the rotor enlarged): the upper solid arc is the rotor rim and the dashed arc above it is the stator bore; iron hatched, the magnet slot and the two barriers left blank, the magnet orange; the narrow iron strip between each barrier mouth and the rotor rim is the flux bridge; blue arrows show flux crossing the pole shoe into the air gap">
  <defs>
    <pattern id="h522" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <path d="M60 26 Q200 2 340 26" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 4"/>
    <path d="M60 40 Q200 16 340 40 L340 152 L60 152 Z" fill="url(#h522)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="120" y="42" width="13" height="94" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="267" y="42" width="13" height="94" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="150" y="98" width="100" height="26" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.6"/>
    <rect x="155" y="102" width="90" height="18" rx="2" fill="var(--orange)"/>
    <path d="M175 96 V20 M225 96 V20" fill="none" stroke="var(--brand)" stroke-width="1.8"/>
    <path d="M175 17 L171.8 24 L178.2 24 Z M225 17 L221.8 24 L228.2 24 Z" fill="var(--brand)"/>
    <text x="8" y="70">Barrier</text>
    <line x1="58" y1="72" x2="122" y2="74" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="308" y="30">Bridge</text>
    <line x1="306" y1="34" x2="274" y2="36" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="8" y="128">Core</text>
    <line x1="36" y1="130" x2="74" y2="140" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="182" text-anchor="middle" fill="var(--text)">Magnet</text>
    <line x1="200" y1="170" x2="200" y2="118" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Local section: hatched iron, blank barriers, blue flux</text>
  </g>
</svg>
```

### 一句话
Air slits cut the core; only a narrow bridge ties the mouth.

### 使用场景
**什么时候用**
- Reading an IPM punching and understanding slot-bridge duties
- Weighing bridge width against magnetics and strength
- Discussing "why the bridge is meant to saturate"

**什么时候不用**
- Surface-mounted rotors (no slot bridges) — back to the surface structure card
- Full treatment of magnetic saturation — the rotor saturation card
- Magnet layout forms — the V-layout card

### 主线位置
当前: 3
标题: 拆解部件
说明: The soul of the IPM structure: magnetics and force negotiated in one cut

1. Remember the duties —— barrier walls flux, bridge frames force
2. Grasp the trick —— narrow bridge saturates, nearly invisible magnetically
3. Make the trade —— bridge width buys strength or magnetics
4. See the coupling —— barrier shape, magnet layout, bridge width and speed

### 容易混淆
- vs **Magnet slot**：the magnet slot holds magnets, the barrier holds air — one feeds flux, the other blocks it.
- vs **Saturation (a phenomenon)**：saturation is a circuit state; the bridge is the structure that puts it to work — phenomenon versus part.
- vs **Induction rotor slots**：induction slots hold cage bars conducting current; IPM barriers hold air blocking flux — same word, opposite duty.

### 选择题
What is the main purpose of designing the flux bridge to saturate in service?
- A. To lighten the rotor
- B. To make a structurally necessary strip magnetically nearly useless, combining structure with low leakage
- C. To raise the magnet's coercivity
- D. To cut punching cost
答案: B
解析: The bridge must exist for structure; saturation crashes its permeability so it nearly stops conducting flux — strength and low leakage at once, the core trick of IPM design.

### 接下来学什么
- [[rotor-saturation]] —— saturation across the rotor
- [[interior-pm-rotor-structure]] —— the structure the slots and bridges sit in

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2521.1-2016 Cold-rolled Electrical Steel Delivered in the Fully-processed State — Part 1: Grain Non-oriented Steel Strip (Sheet), General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2016 (nominal thickness series 0.35 mm, 0.50 mm, 0.65 mm)
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerances of Form and Position, State Bureau of Technical Supervision, 1996 (unspecified tolerance table covers symmetry etc., not position)
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 1: Basis of Tolerances, Deviations and Fits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 13560-2017 Sintered Neodymium Iron Boron Permanent Magnets, State Administration for Market Regulation and Standardization Administration of China, 2017 (seven intrinsic-coercivity classes, grade magnetic properties and maximum service temperature)
- GB/T 11021-2014 Electrical Insulation — Thermal Evaluation and Designation, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2014
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation and Standardization Administration of China, 2020
- GB/T 10069.1-2006 Measurement and Limits of Noise of Rotating Machines — Part 1: Measurement of Noise of Rotating Machines, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2006
- GB/T 3217-2013 Permanent Magnet (Hard Magnetic) Materials — Methods of Measurement of Magnetic Properties, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2013
