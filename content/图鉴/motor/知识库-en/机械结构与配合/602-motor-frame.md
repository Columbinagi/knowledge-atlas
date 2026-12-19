## 602. Motor Frame

- id: `motor-frame`
- 主题: `t6`

### 你可能会说

> Isn't the frame just the outer shell? If it cracks or deforms, what does it cost the motor?

### 是什么
The motor frame is the load-bearing skeleton: its bore hugs the stator core to carry torque reaction, its fins reject heat, its feet or flange take the mounting — three jobs in one, and deformation or cracks directly threaten gap evenness and cooling. It exists to carry the air-gap forces all the way into the foundation, while doubling as the heat sink and the mounting datum.

### 别名
Housing、Shell、Frame body、Casing

### 正文分点
#### Three jobs
Hug the core: the stator core is pressed into the frame bore, and the interference carries the torque reaction to the frame and then through the feet into the base; the interference is specified on the drawing by fit code per GB/T 1800.2-2020, and the bore must be re-measured after pressing. Reject heat: in an enclosed machine almost all the heat leaves via core → frame → fins → ambient air (cooling system in [[ic-cooling-codes|IC Cooling Codes]]), so the frame's outer surface and fins are the motor's heat sink. Take mounting: feet or a flange pass the reaction torque to the foundation and carry the machine's weight, and the foot plane doubles as the datum for leveling and alignment.

#### How the load travels from the air gap to the foundation
The frame is not a shell; it is a section of the force path. Tangential electromagnetic force in the air gap makes torque, which the core's pressed joint hands to the frame wall, the wall splits it into the two feet and the anchor bolts into the foundation. Unbalanced air gap produces a one-sided magnetic pull — a radial alternating force that bends the frame wall as a beam and finally shows up as alternating tensile stress in the foot bolts. Belt drives or overhung loads add a bending moment on top. This explains a field rule: frame cracks almost always start at the foot root, the lifting-eye root or the terminal-box boss root — all abrupt section changes where stress concentrates (lifting and foundation in [[lifting-and-feet|Lifting and Feet]]). The first design trade-off is therefore not "thicker is better" but placing ribs and generous fillets at the corners of the force path.

#### The dimension chain: wall, bore, spigot, foot plane
Four chains constrain each other on one frame:
- Press fit between bore and core outer diameter: too little interference and the core creeps (it slips against the frame under load and torque is not delivered); too much and the thin bore yields plastically and the gap becomes uneven. The interference is taken from fit codes per GB/T 1800.2-2020, and bore run-out is re-checked after pressing.
- Bore spigot: it locates the end bell and sets whole-machine coaxiality. For a φ100 spigot, an H7 hole (+0.035/0) mates with js6/g6/k6 — the tier choice and the thermal-expansion difference are in [[spigot-fit-frame-end-bell|Spigot Fit]]; the frame's own duty is spigot roundness and face squareness, not simply tightening the tolerance.
- Foot plane: flatness and the co-planarity of the two feet are specified as geometric tolerances with datums (see [[geometric-tolerance-datums|Geometric Tolerances and Datums]]); where not specified, GB/T 1184-1996 unspecified geometrical tolerances apply — but that standard covers only straightness, flatness, perpendicularity, symmetry and circular run-out, so foot-hole position and hole spacing must be toleranced explicitly.
- Wall thickness: small and medium frames are often only single-digit millimeters thick, i.e. thin-walled parts (typical values, varying by maker). The price of thin walls is that the bore distorts after machining and after pressing, so the process must rough and finish in separate steps and finish after stress relief — otherwise a bored bore is no longer round once the core is in.

#### Material and process trade-offs
Three mainstream routes, each with a price:
- Cast iron (HT200, GB/T 9439-2010 "Grey iron castings", minimum tensile strength of the separately cast test bar 200 MPa): stiff, well damped (quiet, low vibration), cheap; the price is weight, casting-limited wall thickness, risk of blowholes and shrinkage porosity, and every seating and mating face must be machined.
- Aluminum die casting (GB/T 15114-2023 "Aluminum alloy die castings"): light, good heat conduction, suited to volume; the price is low elastic modulus and poor stiffness at equal wall thickness, porosity that cannot be welded, bosses or inserts needed at threaded joints, and easy galling in interference fits.
- Welded steel plate: large frames, small batches, short lead time; the price is weld fatigue and welding distortion, poor damping, and mandatory post-weld stress relief.
Material choice moves stiffness, cooling and cost but never the three jobs; process detail belongs to [[frame-casting-processes|Frame Casting and Die Casting]].

#### Machining and assembly sequence
The frame follows datum consistency: the bore and the end face are machined first and become the datum for everything else. Typical sequence: stress-relief aging of the casting → rough boring → finish boring of bore and face → milling the foot plane → drilling foot holes → finishing the spigot.
Machine assembly: clean spigot and bore → press or shrink-fit the stator core → re-measure bore and spigot run-out → fit one end bell → insert the rotor → fit the other end bell → tighten diagonally in stages → turn the shaft by hand → align.
That re-measurement is exactly why the pressing step matters: a thin-walled frame grows or shrinks after the core goes in and the spigot run-out moves with it. Skip the check and the error is carried into the end bell and bearing housing, coming back later as vibration and early bearing failure.

#### Failure and field criteria
- Blocked fins: temperature rise climbs year after year with normal electromagnetic data. Judge it against the headroom left by GB/T 755-2019 "Rotating electrical machines — Rating and performance": resistance-method limits are 80 K for class B, 105 K for class F and 125 K for class H; after cleaning the fins the rise should drop visibly, otherwise check the air path and the load.
- Frame cracks: they start at the foot root, the lifting-eye seat and the terminal-box boss root; the criterion is that a crack through the wall at a load-bearing location condemns the part — no weld repair, which would add fresh stress concentration and distortion to a thin wall.
- Poor foot seating: check with a feeler gauge between foot and foundation; if a 0.05 mm blade enters, re-level (typical assembly requirement). Forcing the bolts down twists the frame, unbalances the gap, and vibration then exceeds the limits assessed per GB/T 10068-2020 "Mechanical vibration of certain machines with shaft heights 56 mm and higher — measurement, evaluation and limits".
- Core creep: insufficient press interference shows as noise under load and slipping torque transfer, with sliding marks on the joint face at teardown — such a frame is re-pressed or replaced, never "fixed" by higher bolt torque.

#### How to use the standard clauses
Five standards each own one segment — match them when reviewing drawings: GB/T 755-2019 rules rating and temperature rise (whether the frame cools enough is judged by its limits); GB/T 9439-2010 rules grey-iron grades and mechanical properties (HT200 versus HT250); GB/T 15114-2023 rules die-casting defects and acceptance; GB/T 4772.1-2025 rules mounting dimensions and shaft ends (the frame-number interface); GB/T 1184-1996 rules unspecified geometrical tolerances. Judging casting porosity against a temperature-rise standard, or expecting unspecified tolerances to cover foot-hole position, is using the wrong clause.

Boundary: this card covers only the frame as a part — its duties, force path, dimension chains, material trade-offs and failure criteria; spigot fits belong to [[spigot-fit-frame-end-bell]], casting processes to [[frame-casting-processes]], and lifting and feet to [[lifting-and-feet]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Frame cross-section: cut perpendicular to the shaft axis; frame wall and stator core are separated by two different hatch directions, both solid; the inner cavity holds the rotor; seven cooling fins on the outside, two feet on the mounting plane">
  <defs>
    <pattern id="hatch-602-h" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="7" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
    <pattern id="hatch-602-s" width="4" height="4" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse">
      <line x1="0" y1="0" x2="0" y2="4" stroke="var(--gray-4)" stroke-width="1"/>
    </pattern>
  </defs>
  <g font-size="13" fill="var(--text-2)">
    <circle cx="190" cy="104" r="72" fill="url(#hatch-602-h)" stroke="var(--gray-4)" stroke-width="2.2"/>
    <circle cx="190" cy="104" r="56" fill="var(--surface)"/>
    <circle cx="190" cy="104" r="56" fill="url(#hatch-602-s)"/>
    <circle cx="190" cy="104" r="24" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <circle cx="190" cy="104" r="56" fill="none" stroke="var(--text-2)" stroke-width="2.4"/>
    <g stroke="var(--gray-4)" stroke-width="5" stroke-linecap="round">
      <line x1="262" y1="104" x2="274" y2="104"/>
      <line x1="241" y1="53" x2="249" y2="45"/>
      <line x1="190" y1="32" x2="190" y2="20"/>
      <line x1="139" y1="53" x2="131" y2="45"/>
      <line x1="118" y1="104" x2="106" y2="104"/>
      <line x1="139" y1="155" x2="131" y2="163"/>
      <line x1="241" y1="155" x2="249" y2="163"/>
    </g>
    <rect x="150" y="176" width="26" height="14" fill="url(#hatch-602-h)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="204" y="176" width="26" height="14" fill="url(#hatch-602-h)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <line x1="110" y1="190" x2="270" y2="190" stroke="var(--gray-4)" stroke-width="1.4"/>
    <text x="128" y="15">Fins</text>
    <line x1="170" y1="19" x2="188" y2="29" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="24" y="52">Frame wall</text>
    <line x1="66" y1="56" x2="136" y2="63" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="290" y="54">Stator core</text>
    <line x1="286" y1="58" x2="232" y2="76" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="190" y="109" text-anchor="middle" font-size="12" fill="var(--text-3)">Bore</text>
    <text x="38" y="206">Feet</text>
    <line x1="74" y1="202" x2="158" y2="184" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="110" y="221" font-size="12" fill="var(--text-3)">Two hatches = two solid parts</text>
  </g>
</svg>
```

### 一句话
One frame, three jobs: hold the core, shed heat, take the mounting.

### 使用场景
**什么时候用**
- Comparing cast-iron versus die-cast frames for stiffness and cooling
- Checking fin condition when temperature rise creeps up
- Inspecting foot loading and deformation in vibration hunts
- Root-causing casting cracks and core creep

**什么时候不用**
- Casting process details — the materials topic
- Spigot fit tolerances — the spigot-fit card
- End-bell details — that card

### 主线位置
当前: 3
标题: 学会设计
说明: First of the structural trio: the skeleton that carries, cools and mounts

1. Keep the three jobs —— hug the core, shed heat, take mounting
2. Name the materials —— iron stiff, aluminum light, steel for large
3. Name drawing features —— spigots, fins, feet, boss
4. Know the failures —— blocked fins, cracks, foot deformation

### 容易混淆
- vs **Stator core**：the core is the magnetic part pressed inside; the frame is the structural part outside — one conducts flux, one carries force.
- vs **End bell**：end bells close the ends and hold bearings; the frame hugs the stator — different jobs mating at spigots.
- vs **Frame size**：the frame number is a naming system (card 600); the frame is the physical part — name versus thing.

### 选择题
A totally-enclosed self-cooled motor's temperature rise grows year by year with normal electromagnetic data. The most frame-related cause?
- A. Fins clogged with dust, effective cooling area down
- B. A frame crack
- C. Foot deformation
- D. Spigot wear
答案: A
解析: In an enclosed machine all heat exits through the fins, and dust raises surface resistance directly; cracks and foot deformation would first show as vibration or noise, and spigot wear affects assembly rather than year-by-year rise.

### 接下来学什么
- [[end-bell]] —— the frame's partner at both ends
- [[ic-cooling-codes]] —— reading the cooling system systematically

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 Basic Structure of Synchronous Machines: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance, State Administration for Market Regulation and Standardization Administration of China, 2019 (temperature-rise limits: 80 K class B, 105 K class F, 125 K class H by resistance method)
- GB/T 9439-2010 Grey Iron Castings, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2010 (HT200: minimum tensile strength 200 MPa on separately cast test bars)
- GB/T 15114-2023 Aluminum Alloy Die Castings, State Administration for Market Regulation and Standardization Administration of China, 2023
- GB/T 4772.1-2025 Rotating Electrical Machines — Dimensions and Output Series — Part 1: Frame Numbers 56 to 400 and Flange Numbers 55 to 1080, State Administration for Market Regulation and Standardization Administration of China, 2025
- GB/T 1184-1996 Geometrical Tolerances — Unspecified Tolerances of Form and Position, State Bureau of Technical Supervision, 1996
- GB/T 1800.2-2020 Geometrical Product Specifications (GPS) — ISO Code System for Tolerances on Linear Sizes — Part 2: Tables of Standard Tolerance Classes and Limit Deviations for Holes and Shafts, Standardization Administration of China, 2020
- GB/T 10068-2020 Mechanical Vibration of Certain Machines with Shaft Heights 56 mm and Higher — Measurement, Evaluation and Limits, State Administration for Market Regulation and Standardization Administration of China, 2020
