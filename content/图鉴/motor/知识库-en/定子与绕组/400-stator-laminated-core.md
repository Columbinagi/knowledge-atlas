## 400. Stator Laminated Core

- id: `stator-laminated-core`
- 主题: `t4`

### 你可能会说

> When I cut open a scrapped motor, the stator side shows a stack of fine rings — my mentor said "that is lamination, you can never use a solid block of iron". Why not?

### 是什么
A stator core is a slotted ring built by punching 0.2–0.5 mm electrical steel sheets and stacking them into a fixed bundle: it offers a low-reluctance path for flux while the thin sheets choke eddy-current loss down to an acceptable level.

### 别名
Stator core、Laminated core、Silicon-steel stack、Stator punchings

### 正文分点
#### Why laminated, not solid
An alternating flux drives eddy currents in wide loops inside a solid block of iron, and eddy loss scales roughly with the square of sheet thickness. A solid core heats to the point where the insulation cannot survive within minutes at power frequency; slicing it into sheets cuts each loop short and raises loop resistance, so loss falls with the square of thickness — going from 0.5 mm to 0.35 mm sheets cuts the classical eddy loss to about 49%, before frequency, flux-density and resistivity corrections. Those "fine rings" on a cut-open stator are individual punchings, not grain. The mechanism lives in [[eddy-current-loss|Eddy Current Loss]].

#### Silicon steel and the insulation coating
Silicon steel is iron alloyed with silicon to raise resistivity and cut iron loss (non-oriented grades typically carry about 1%–3.5% silicon, grade dependent); both faces carry a micron-scale insulation coating so the sheets do not conduct. Nominal thickness is graded by GB/T 2521.1-2016 Cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet) at 0.35 mm, 0.50 mm and 0.65 mm; traction motors often use the thinner 0.2–0.35 mm range, and 0.2 mm is not among the three nominal thicknesses of that standard, so procurement follows the mill grade (typical values, mill dependent). Inter-sheet insulation resistance and coating adhesion are tested per GB/T 2522-2026 Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet. Grades, thicknesses and coatings are covered in [[electrical-steel-overview|Electrical Steel Overview]].

#### Punchings, stacking factor and fastening
Every punching is a slotted ring blank; tens to hundreds are stacked to the design length and fixed into one body. Stacking factor = net iron length / gross length; non-oriented grades typically reach 0.95–0.97 (interlocking, riveting, welding and coating thickness all pull it down; typical values, mill dependent), measured per GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet. Effective iron length = gross length × stacking factor, and it eats magnetic area directly: a loose stack gives lower flux density at the same current, concentrates loss, and tends to loosen.
Fastening methods each carry a price: interlocking is fast but shorts the sheets at the interlock dimples and slightly raises local loss; riveting is strong but shorts at every rivet; welding (laser or TIG) is fastest but leaves a shorting band across many sheets; bonding preserves the coating and gives the best inter-sheet insulation at the cost of curing and cost. Punching burr is the first source of inter-sheet shorts, and drawings usually cap burr height (typically on the 0.05 mm order, mill dependent); incoming punchings are sampled before stacking.

#### Common variants (typology)
- Full-ring punchings vs segment punchings: small and medium frames blank a full ring in one die; large frames use 2–6 segments to save material, with joints staggered while stacking, at the cost of extra reluctance and strength checks at the joints.
- Straight stacking vs step skew: stacking every sheet in the same orientation gives straight slots; rotating the stack by one step now and then gives skewed slots that suppress tooth harmonics, at the cost of more complex tooling and shifted slot edges at the ends.
- Core-to-frame joint: press or shrink fit (interference transmits torque, hard to dismantle) vs welding or bonding (shorter heat path, hard to repair); the choice follows frame material and torque density.
- Radial ventilation ducts: long cores interleave duct spacers every so often for better cooling, at the cost of iron length and extra windage loss.

#### Dimension chain and fits
The core OD and the frame bore form an interference press fit; the fit code is written on the drawing per GB/T 1800.1-2020 Geometrical product specifications (GPS) — Linear size tolerances ISO code system — Part 1: Basis of tolerances, deviations and fits (families such as H7/r6 or H7/s6; the exact grade is set by the maker from press force and wall thickness). Too little interference lets the core creep; too much crushes inter-sheet insulation and distorts a thin frame bore.
The core bore (tooth-tip circle) and the rotor OD set the air gap. Gap uniformity is the stack-up of core bore roundness, frame spigot coaxiality and end-bell bearing-bore coaxiality; it is checked around the circumference with a feeler gauge or gap meter against the drawing (gap deviation is typically held on the ±10% order, maker dependent).
Untoleranced linear dimensions follow GB/T 1804-2000 General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications, and the drawing must state the f/m/c/v class; without it nothing can be judged. Untoleranced geometric tolerances fall back to GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position, but that standard only covers five families (straightness, flatness, perpendicularity, symmetry, circular runout); an assembly result such as air-gap uniformity cannot be delegated to it.

#### Relation to slots and teeth
Slots exist to house the winding; slot shape and tooth width are the next card's subject. This card only covers the core itself: what it looks like, why it is laminated, and what a stacked core is; deep dives into stamping dies and stacking methods belong to the materials and processes topic.

#### Failure modes and field criteria
- Inter-sheet short: burrs punching through the coating, weld bridging or corrosion connects sheets. Symptoms: no-load loss and no-load current rise, local hot spots in the core. Criterion: no-load loss clearly above the factory test at the same voltage (threshold set by the maker, typically watched on the 10% order, maker dependent); in teardown, adjacent sheets should read insulating on a multimeter, and near-conduction means an inter-sheet short. No-load tests follow GB/T 1032-2023 Test methods for three-phase induction motors (GB/T 1029-2021 Test methods for three-phase synchronous machines for the synchronous case).
- Loose core or loose stack: noise and vibration rise, and rubbing develops in severe cases. Criterion: vibration exceeding the limits of GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity; in teardown, rust at the end faces, loose sheets and a stacking factor below drawing.
- Core creep: insufficient press interference gives load-dependent noise and torque slip, with fretting marks on the fit surface — the fix is re-pressing or replacing the core; more bolt torque does not help.
- Tooth crushing or distortion: a non-uniform gap produces unbalanced magnetic pull, showing up as vibration and early bearing failure. Criterion: measured gap deviation beyond drawing plus bruise marks in the bore.
- Overheating ageing: persistently high iron loss pushes temperature rise toward the limit and ages the insulation faster; thermal class per GB/T 11021-2014 Electrical insulation — Thermal classification and designation. Criterion: how much margin remains against the temperature-rise limits of GB/T 755-2025 Rotating electrical machines — Rating and performance.

#### How to apply the clauses
Each standard covers one link: GB/T 2521.1-2016 governs nominal thickness and grades; GB/T 19289-2019 governs how the stacking factor is measured (a method, not a limit); GB/T 2522-2026 governs coating insulation resistance and adhesion tests; GB/T 755-2025 governs temperature-rise limits (iron loss is finally settled as temperature rise); GB/T 11021-2014 governs thermal class. Using GB/T 2521.1 to judge a stacking factor, or GB/T 1184 to cover air-gap uniformity, is using the wrong clause.

Boundary: this card covers the core body and why it is laminated; slot shape and tooth width belong to [[stator-slots-and-teeth]], while steel grades and stamping/stacking processes belong to t7.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Longitudinal section of the stator core (cut along the axis through one tooth): the two solid bands top and bottom are yoke and teeth, the vertical lines inside them are sheet insulation and the stacking direction, the gap between them is the bore; the stack length is dimensioned at the bottom">
  <defs>
    <pattern id="lam-400-en" width="6.4" height="6.4" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="6.4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <line x1="72" y1="112.5" x2="328" y2="112.5" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="6 3 2 3"/>
  <rect x="95" y="38" width="210" height="34" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="95" y="38" width="210" height="34" fill="url(#lam-400-en)"/>
  <rect x="95" y="145" width="210" height="34" fill="var(--gray-5)" stroke="var(--text-2)" stroke-width="2.2"/>
  <rect x="95" y="145" width="210" height="34" fill="url(#lam-400-en)"/>
  <g font-size="13" fill="var(--text-2)">
    <text x="8" y="62">Yoke+tooth</text>
    <line x1="82" y1="58" x2="99" y2="56" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="6" y="106">Sheet insulation</text>
    <line x1="130" y1="102" x2="201" y2="68" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="200" y="95" text-anchor="middle" fill="var(--text-3)">Bore (air gap)</text>
    <text x="200" y="192" text-anchor="middle" fill="var(--text-3)">Stack length</text>
    <line x1="95" y1="200" x2="305" y2="200" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="95" y1="196" x2="95" y2="204" stroke="var(--gray-4)" stroke-width="1.2"/>
    <line x1="305" y1="196" x2="305" y2="204" stroke="var(--gray-4)" stroke-width="1.2"/>
    <text x="8" y="219" font-size="12" fill="var(--text-3)">Longitudinal section: sheet insulation (schematic)</text>
  </g>
</svg>
```

### 一句话
Stacked sheet steel: teeth carry flux, slots hold winding, yoke closes the path

### 使用场景
**什么时候用**
- Checking a magnetic design: judging tooth and yoke flux density plus stacking factor
- Looking at a core drawing or part and not telling tooth, slot and yoke apart
- Debugging high iron loss or overheating by inspecting stack quality and inter-sheet insulation

**什么时候不用**
- You need slot fill or winding arrangement — those live in the slot and winding cards
- You are picking a steel grade or thickness — the electrical steel chain in materials covers it
- You want eddy loss itself quantified — go to the eddy-current card in electromagnetics

### 主线位置
当前: 3
标题: 拆解部件
说明: First card on the stator side: know the iron body before disassembling deeper

1. See the part —— cut a scrapped motor open: the rings are punchings
2. Grasp the lamination idea —— thin sheets cut eddy paths; solid iron would cook
3. Name the three regions —— bore teeth, slots, and the outer yoke
4. Carry the geometry forward —— slot depth and tooth width go to the next card

### 容易混淆
- vs **Rotor core**：also laminated; the stator is an outer ring with inner teeth that never spins, while the rotor is an inner disc fighting centrifugal force — very different punchouts and strength constraints.
- vs **Frame**：the frame is the outer cast or welded shell that supports and cools without carrying flux; the core pressed inside it is the magnetic circuit itself.
- vs **Yoke**：the yoke is only one region of the core (the ring behind the teeth); the core is the whole laminated body with teeth, slots and yoke.

### 选择题
A motor runs hot; teardown shows visible inter-sheet bridging on the core side (burr punching through the coating, sheets welded together). What is the direct consequence?
- A. Torque drops but temperature stays fine
- B. Eddy paths bridge across sheets, iron loss rises and local heating follows
- C. Slot fill drops and the winding no longer fits
- D. The back-EMF waveform degrades
答案: B
解析: Inter-sheet shorts let eddy currents flow across sheets in larger loops, so iron loss and local heating rise directly; torque waveform and slot fill are unaffected.

### 接下来学什么
- [[stator-slots-and-teeth]] —— how slots and teeth are shaped decides how the winding is placed
- [[eddy-current-loss]] —— the physics of eddy currents, the very reason for lamination

### 来源

- 《电机学》Electric Machinery, 5th ed., Ch. 1 "Magnetic Circuits", Sec. 1.2 "Ferromagnetic materials and their properties": Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- IEC 60404-1:2016 Magnetic materials — Part 1: Classification: International Electrotechnical Commission, 2016
- GB/T 2521.1-2016 Cold-rolled electrical steel — Part 1: Grain non-oriented steel strip (sheet): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration, 2016 (nominal thickness 0.35/0.50/0.65 mm)
- GB/T 19289-2019 Methods of measurement of resistivity, density and stacking factor of electrical steel strip and sheet: State Administration for Market Regulation / Standardization Administration, 2019
- GB/T 2522-2026 Methods of measurement of the coating insulation resistance and coating adhesion of electrical steel strip and sheet: State Administration for Market Regulation / Standardization Administration, 2026 (published 2026-04-30, effective 2026-11-01)
- GB/T 1800.1-2020 Geometrical product specifications (GPS) — Linear size tolerances ISO code system — Part 1: Basis of tolerances, deviations and fits: State Administration for Market Regulation / Standardization Administration, 2020
- GB/T 1804-2000 General tolerances — Tolerances for linear and angular dimensions without individual tolerance indications: State Bureau of Quality and Technical Supervision, 2000
- GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position (not individually indicated): State Bureau of Technical Supervision, 1996
- GB/T 1032-2023 Test methods for three-phase induction motors: State Administration for Market Regulation / Standardization Administration, 2023
- GB/T 1029-2021 Test methods for three-phase synchronous machines: State Administration for Market Regulation / Standardization Administration, 2021
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits of vibration severity: State Administration for Market Regulation / Standardization Administration, 2020
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration, 2025
- GB/T 11021-2014 Electrical insulation — Thermal classification and designation: State Administration for Market Regulation / Standardization Administration, 2014
