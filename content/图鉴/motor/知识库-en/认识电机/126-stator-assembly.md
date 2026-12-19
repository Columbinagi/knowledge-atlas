## 126. Stator Assembly

- id: `stator-assembly`
- 主题: `t1`

### 你可能会说

> On the drawing, part number "stator assembly" carries core, winding and varnish as sub-items — what does each do, and how do they become one assembly?

### 是什么
The stator assembly is the stationary half of the motor: the laminated core provides the magnetic path and slots for the winding, the winding carries three-phase currents that build the rotating field, and the varnish bonds, insulates and conducts heat — together they form the machine's electromagnetic heart. It has to be built as one assembly rather than three loose parts because the magnetic circuit, the electric circuit, and fixing/heat conduction must all hold within one dimension chain; assembled separately they share no common datum face.

### 别名
Stator unit、Core-and-winding assembly、Stator subassembly、Wound stator

### 正文分点
#### The core: a magnetic path from stacked sheets
The stator core stacks tens to hundreds of silicon-steel punchings: the bore carries slots, the OD makes an interference or transition fit into the frame. Sheets instead of solid iron exist to choke eddy-current loss — eddy loss rises roughly with the square of sheet thickness, so thin sheets waste less iron loss than thick ones. The common gauges are 0.35 mm and 0.50 mm, chosen to GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel - Part 1: Non-oriented electrical steel strip and sheet; the 0.35 mm gauge loses less iron but costs more punchings, more stacking hours and faster die wear. Stacking is not just piling sheets up: they are pressed tight and then held by staples or through-bolts, because a loose stack has a low stacking factor (commonly 0.92–0.96, typical values) and the air between sheets acts like a gap in series with the magnetic circuit, raising both magnetising current and noise.

#### The winding: the three-phase current path in the slots
Magnet wire is placed into the slots per the winding design, and the end turns are shaped and tied beyond the core ends; three phase leads run out to the terminal box. Turns, wire gauge and winding arrangement decide voltage, current and thermal behavior — the deep dive is the t4 winding series. Only two things belong to this card: first, slot fill — how much copper goes into a given slot area sets DC resistance and temperature rise directly, with 40%–45% typical for random-wound, 55%–65% for form-wound and above 70% for hairpin (bar-wound) designs (all typical values varying with design and process); second, phase balance — a three-phase DC resistance imbalance above 2% (typical criterion) means a turns, wire or joint problem, and there is no need to wait for it to show up in service.

#### The varnish: the invisible third part
After winding, the whole unit is vacuum-impregnated and baked (VPI, vacuum pressure impregnation): cured varnish fixes the end turns against vibration wear, fills slot voids to improve heat conduction, and forms an insulation film against moisture and dirt. Why filling voids matters so much: cured varnish conducts heat at only the 0.15–0.25 W/(m·K) order while copper is about 400 W/(m·K) (typical values) — three orders of magnitude apart — so every void in a slot is a thermal resistance; on the same machine, good versus poor impregnation commonly differs by 5–10 K in temperature rise (typical value, varying with varnish pick-up and slot insulation). Poor impregnation is a common root of early winding failures.

#### The insulation system and thermal classes
The life limit of a stator assembly is set by its insulation system, and insulation systems are named by thermal class: GB/T 11021-2014 Electrical insulation - Thermal classification and designation gives class temperatures of 105, 120, 130, 155 and 180 °C for classes A, E, B, F and H. A class temperature is not a permitted long-term operating temperature; it is the reference at which that class is expected to reach its life basis. In practice the assessment uses temperature rise: GB/T 755-2025 Rotating electrical machines - Rating and performance sets resistance-method rise limits for indirectly cooled windings at 80 K for class B, 105 K for class F and 125 K for class H. Chain the three: 40 °C coolant plus a class F rise of 105 K plus the hot-spot difference already puts the hot spot above 150 °C, which is why changing insulation class changes what load and ambient the same frame can carry. The classic rule of thumb is that insulation life roughly halves for every 10 K rise in hot-spot temperature (a textbook and ageing-test conclusion; the actual life curve comes from the maker's data).

#### Stacking and the dimension chain
A stator assembly must satisfy three directions at once: radial (OD into the frame, bore for the air gap), axial (core length and end-face position) and circumferential (anti-rotation). The OD-to-frame fit follows GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits, taking H7/js6 transition or a 0.01–0.04 mm interference press (typical values); the interference must not be overdone — press stress crushes the inter-sheet insulation coating, the sheets short locally, eddy loss climbs and the core overheats. That is the commonest counter-example to "the tighter the better". Axially the core end faces locate against the frame spigot and the end-bell spigot, with core length commonly toleranced at ±0.5 mm (typical value); circumferentially a dowel or key stops rotation — interference friction alone is not a datum. One hidden radial dimension remains: the 0.5–1.0 mm air gap between stator bore and rotor OD (typical value), guaranteed jointly by frame spigot, end-bell spigot and core-bore coaxiality; any one of them out of tolerance is charged to the air gap.

#### The wind-and-impregnate process chain
The order cannot be shuffled, because each step leaves a state the next step can inspect: ① stack and secure the punchings, check stacking factor and core length; ② insert slot insulation (slot liner, phase separator, slot wedge); ③ wind the coils into the slots and shape them; ④ shape and tie the end turns, at the specified spacing and tension; ⑤ intermediate tests — turn-to-turn surge and earth withstand voltage, with AC stator turn insulation tested per a machine test standard such as GB/T 1032-2023 Test methods for three-phase induction motors, not per GB/T 22717-2008 Specification for inter-turn insulation test of pole coils and field windings of electrical machines — that one governs field coils of DC and synchronous machines; ⑥ vacuum pressure impregnation and bake; ⑦ lead jointing, marking and insulation-resistance re-test. Doing the intermediate tests before impregnation is deliberate: a turn fault found after curing means destroying the whole varnish layer to repair, an order of magnitude more expensive.

#### Common variants (typology): four stator winding styles
All called stator assemblies, yet the winding style changes slot fill, end-turn length and process cost dramatically. Random winding drops round wire into the slots turn by turn: 40%–45% slot fill, the simplest process and the cheapest tooling, suited to small and medium low-voltage machines; the price is low fill, long end turns, higher copper loss and temperature rise. Form winding builds the coil to shape first (usually two layers) and inserts it whole: 55%–65% slot fill, neat end turns, good heat transfer and surge strength, suited to medium-large and high-voltage machines; the price is expensive winding and forming equipment plus high insertion labour. Concentrated winding puts one coil on each tooth: 50%–60% slot fill, the shortest end turns and low copper loss, suited to fractional-slot concentrated-winding BLDC and PMSM machines; the price is higher harmonic content, more torque ripple and more iron loss. Hairpin (bar-wound) winding inserts U-shaped rectangular conductors and welds them: slot fill above 70%, the lowest DC resistance and the best efficiency and temperature rise; the price is bending, laser or TIG welding and insulation handling on dedicated machines — the largest investment of the four. A structural variant sits alongside: small and medium machines use full-round punchings while large machines build the circle from segmental punchings to save material, at the cost of staggered joints and harder stacking location. The selection rule: small power, large volume, cost first — random; medium-large high voltage — form; torque density and short end turns — concentrated; efficiency and temperature rise as hard targets with enough volume — hairpin.

#### Where it sits in the machine
The stator assembly's OD locates in the frame bore, its end faces captured by the end-bell spigots; it is the only assembly carrying both magnetic and electric circuits, and during teardown it usually stays in the frame — pressing it out damages the core OD fit surface, and pressing it back leaves the fit loose. Only a winding repair justifies pressing the whole unit out, and the original fit position and anti-rotation orientation must be recorded first. Structure and process deep dives live in t4 and t7.

#### Failures and field criteria
Stator failures mostly start at insulation and at fixing, and the criteria must be usable in the field.
- Turn-to-turn short: after the turn insulation breaks down the local current spikes, the shorted turns heat, and the fault grows into an earth or phase-to-phase failure. Criteria: three-phase DC resistance imbalance above 2%, no-load current high and unbalanced, and one area heating visibly faster than the other phases within minutes; on teardown, burnt enamel and stuck neighbouring wires in one slot.
- Falling earth insulation: moisture, poor impregnation or damaged slot liner. Criteria: insulation resistance measured with a 500 V megohmmeter below the factory gate (commonly 5 MΩ or more cold, typical value, depending on maker and voltage class — standards specify the measurement method and conversion, not one universal number), with a low absorption ratio; if drying restores it, the cause is moisture, if not, insulation damage.
- Loose end-turn bracing: vibration wears through insulation and leads to turn shorts. Criteria: rising vibration and noise, cracked varnish and bright copper spots rubbed through at the end turns on inspection; end-turn amplitude can be judged by tapping or by watching in service.
- Loose core stack: insufficient clamping, or excessive interference crushing the coating, raises iron loss. Criteria: high no-load current and iron loss, a prominent twice-supply-frequency component in the vibration spectrum (100 Hz on a 50 Hz supply), and local discoloration of the core teeth.
- Slot wedge or slot liner creeping out: a loose wedge lets the conductors vibrate and wear, and in bad cases the wedge creeps out and scrapes the rotor. Criteria: periodic rubbing noise when barring the shaft over, scrape marks visible at the air gap, and a wedge sunk below the bore on teardown.

#### Using the standard clauses
The roles are distinct: GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines governs terms; GB/T 11021-2014 governs thermal classes and class temperatures; GB/T 755-2025 governs temperature-rise limits and test rules; GB/T 2521.1-2016 governs electrical-steel grades and gauges; GB/T 1800.1-2020 governs the core-to-frame fit designations; GB/T 1032-2023 governs test methods (including the surge and withstand procedures); GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines governs earthing, creepage and insulation safety. Two common misuses: applying the field-coil turn-insulation standard to an AC stator, and writing a class temperature into acceptance clauses as a permitted operating temperature. Insulation-resistance thresholds differ by country and maker; the standards give the method and the judgement principle, so acceptance should cite the maker's specification rather than force one number.

Boundary: this card covers only the stator assembly's three sub-parts, insulation system, stacking dimension chain, winding typology and field criteria; core lamination and winding design belong to t4, impregnation process parameters to t7, the frame and end bells to [[frame-and-end-bells]], magnetic-circuit and torque theory to t2 and t3, whole-machine assembly order to [[motor-exploded-view]], and the rotating half to [[rotor-assembly]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Longitudinal section (cut along the axis): frame walls, stator core, slot copper and end turns are distinguished by three hatch patterns, the bore is left blank, and three phase leads run out from the end turns; 45-degree hatching for the frame, reverse 45-degree fine hatching for the core, vertical lines for copper">
  <defs>
    <pattern id="hatch126-45" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="0.8"/>
    </pattern>
    <pattern id="hatch126-n45" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="0.7"/>
    </pattern>
    <pattern id="hatch126-cu" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(90)">
      <line x1="0" y1="0" x2="0" y2="5" stroke="var(--brand)" stroke-width="0.9"/>
    </pattern>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="56" y1="112" x2="344" y2="112" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="12 3 3 3"/>
    <rect x="64" y="48" width="272" height="12" fill="url(#hatch126-45)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="64" y="164" width="272" height="12" fill="url(#hatch126-45)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="110" y="60" width="180" height="18" fill="url(#hatch126-n45)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="110" y="146" width="180" height="18" fill="url(#hatch126-n45)" stroke="var(--gray-5)" stroke-width="2"/>
    <rect x="110" y="78" width="180" height="8" fill="url(#hatch126-cu)" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="110" y="138" width="180" height="8" fill="url(#hatch126-cu)" stroke="var(--brand)" stroke-width="1.6"/>
    <path d="M110 78 C84 78 76 94 80 112 C76 130 84 146 110 146 L110 137 C92 137 88 126 90 112 C88 98 92 87 110 87 Z" fill="url(#hatch126-cu)" stroke="var(--brand)" stroke-width="2"/>
    <path d="M290 78 C316 78 324 94 320 112 C324 130 316 146 290 146 L290 137 C308 137 312 126 310 112 C312 98 308 87 290 87 Z" fill="url(#hatch126-cu)" stroke="var(--brand)" stroke-width="2"/>
    <line x1="320" y1="103" x2="380" y2="103" stroke="var(--brand)" stroke-width="1.8"/>
    <line x1="320" y1="111" x2="380" y2="111" stroke="var(--brand)" stroke-width="1.8"/>
    <line x1="320" y1="119" x2="380" y2="119" stroke="var(--brand)" stroke-width="1.8"/>
    <text x="60" y="40" fill="var(--text-2)">Frame</text>
    <line x1="76" y1="44" x2="80" y2="48" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="126" y="40" fill="var(--text-2)">Stator core</text>
    <line x1="150" y1="44" x2="160" y2="60" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="240" y="40" fill="var(--text-2)">Slot winding</text>
    <line x1="264" y1="44" x2="266" y2="78" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="100" fill="var(--text-2)">End turns</text>
    <line x1="72" y1="96" x2="79" y2="100" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="392" y="142" text-anchor="end" fill="var(--text-2)">Phase leads</text>
    <line x1="352" y1="136" x2="356" y2="119" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Section: three hatch types = frame, core, copper</text>
  </g>
</svg>
```

### 一句话
Stacked sheets, slot coils, and end turns meeting at both ends.

### 使用场景
**什么时候用**
- Reading machine drawings and needing to know what hangs under the "stator assembly" part number
- Positioning winding leads and core fits during teardown or repair
- Building a part-level picture before discussing winding heating or insulation failure

**什么时候不用**
- Slot shapes, coil pitch and winding factors — go straight into the t4 winding series
- Stamping and impregnation process parameters — see t7
- Just the magnetic path — the t2 and t3 circuit cards are more direct

### 主线位置
当前: 1
标题: Know the machine
说明: Second machine card: the roles of the stationary half's three sub-parts, setting up later winding and core deep dives

1. Meet the core —— laminations choke eddy currents, slots await the winding
2. Meet the winding —— the three-phase current path, end turns and leads
3. Meet the varnish —— fixing, heat conduction and insulation in one
4. Watch the fits —— OD into the frame, end faces under the bells

### 容易混淆
- vs **Stator core**：the core is one sub-part; the "stator assembly" also includes the winding and varnish layer — a parent-child relation on drawings.
- vs **Frame**：the frame is structural, handling support, cooling and protection; the stator assembly is electromagnetic, joined to the frame through the bore and interference fit.
- vs **Rotor assembly**：both are electromagnetic assemblies, one stationary one spinning, separated by an air gap; swapping their positions would end the machine.

### 选择题
A motor runs with heavy vibration; inspection finds loose end-turn bracing and cracked varnish. What is the most likely failure path?
- A. The core burns out directly
- B. End-turn vibration wears insulation, turn-to-turn shorts appear, local overheating spreads the failure
- C. Appearance only
- D. The bearings fail first
答案: B
解析: Varnish and bracing exist to fix the end turns; once loose, vibration wears the insulation, turn-to-turn shorts spike local current and heat, and the failure spreads — the classic winding failure path.

### 接下来学什么
- [[rotor-assembly]] —— the rotating half's three sub-parts
- [[stator-laminated-core]] —— t4 starts the deep dive from the laminated core
- [[varnish-impregnation]] —— why the impregnation process is this particular, in t4

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines", 5.1 Structure and Operating States of Three-Phase Induction Machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 2900.25-2008 Electrotechnical terminology - Rotating electrical machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008
- GB/T 11021-2014 Electrical insulation - Thermal classification and designation: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2014 (class temperatures 105/120/130/155/180 °C for A/E/B/F/H)
- GB/T 755-2025 Rotating electrical machines - Rating and performance: State Administration for Market Regulation, Standardization Administration of China, 2025 (resistance-method rise limits for indirectly cooled windings: 80 K class B, 105 K class F, 125 K class H)
- GB/T 2521.1-2016 Fully-processed cold-rolled electrical steel - Part 1: Non-oriented electrical steel strip and sheet: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2016 (0.35 mm and 0.50 mm gauges)
- GB/T 1800.1-2020 Geometrical product specifications (GPS) - ISO code system for tolerances on linear sizes - Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation, Standardization Administration of China, 2020 (core OD H7/js6 and interference fits)
- GB/T 1032-2023 Test methods for three-phase induction motors: State Administration for Market Regulation, Standardization Administration of China, 2023 (surge, withstand and temperature-rise test procedures)
- GB/T 14711-2025 General safety requirements for small and medium rotating electrical machines: State Administration for Market Regulation, Standardization Administration of China, 2025 (earthing and insulation safety)
- GB/T 22717-2008 Specification for inter-turn insulation test of pole coils and field windings of electrical machines: General Administration of Quality Supervision, Inspection and Quarantine, Standardization Administration of China, 2008 (field coils of DC and synchronous machines only, not AC stators)
