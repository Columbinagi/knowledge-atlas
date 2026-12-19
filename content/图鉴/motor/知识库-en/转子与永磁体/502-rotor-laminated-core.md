## 502. Rotor Laminated Core

- id: `rotor-laminated-core`
- 主题: `t5`

### 你可能会说

> The rotor core is also laminated sheet by sheet? And all those holes — magnet slots, flux barriers, keyways — what does each one do?

### 是什么
The rotor core is a stack of punched sheets with holes: magnet slots carry magnets, flux barriers and bridges manage the magnetic circuit, keyways connect to the shaft — it is at once the magnetic skeleton and the structure fighting centrifugal force, and every hole is a negotiation between flux and stress. A solid steel part could be machined with the same holes, but the alternating flux would drive large circulating currents in it and heat the rotor beyond what the magnets and bearings tolerate.

### 别名
Rotor lamination、Rotor punching、Rotor core、Rotor stack

### 正文分点
#### Why laminated too
The rotor spins, but the flux through it still alternates (the stator field sweeps rotor teeth; harmonics and slotting induce eddy currents — circulating currents driven by the alternating field that heat the iron and eat efficiency) — a solid rotor would still heat and waste efficiency. Thin sheets cut the eddy paths, same as the stator; the mechanism is in [[stator-laminated-core|Stator Laminated Core]], materials in topic 7.

#### The holes on a punching
Magnet slots: shaped as straight bars, V-forms or shallow surface pockets, slightly oversized for assembly. Flux barriers and bridges: air slots that block flux with narrow iron bridges left for structure — the soul of interior designs (see [[flux-barriers-and-bridges|Flux Barriers and Bridges]]). Keyways and balance holes: shaft connection and dynamic-balancing corrections, placed away from magnet slots and stress raisers.

#### The strength account
At speed the sheets bear centrifugal load, and the weakest spot is the flux bridge — a narrow iron strip that must pass flux while holding tension (see [[rotor-saturation|Rotor Magnetic Saturation]] and the check in [[mechanical-check-design|Mechanical Check]]). The higher the speed and diameter, the closer the bridge stress comes to its limit — many high-speed designs die on the bridge.

#### Connecting to the shaft
The core is pressed onto the shaft: knurling or shrink fits for small motors, keys or splines for large ones. Press fit controls concentricity and force — a tilted fit means uneven air gap, an over-force fit deforms the core; every geometric accuracy of the rotor starts here. Assembly process details live in topic 7.

#### Punching dimensional chain and tolerances
Punching thickness comes in two common steps, 0.35 mm and 0.50 mm (0.35 mm dominates automotive traction motors, 0.50 mm industrial motors; typical values, varying with grade and maker). The stacking factor — net iron length over stack length — is typically 0.95–0.97: the magnetic design uses net iron length while the drawing states stack length, and the two must not be mixed. The shaft bore and keyway form a dimensional chain from shaft to core: the bore is usually an interference fit such as H7/r6, with the actual interference obtained by stacking the limit deviations of the chosen tolerance zones per GB/T 1800.1-2020 and stated on the drawing; for a φ40 shaft with a 12×8 parallel key, the shaft keyway depth is t1=5 mm and the hub keyway depth t2=3.3 mm, with keyway width tolerances N9 on the shaft and JS9 in the hub for a normal connection (GB/T 1095-2003 Square and rectangular keyways), and the key itself h9 wide, h11 high per GB/T 1096-2003 Parallel keys. Magnet slots typically leave 0.05–0.15 mm per side (typical, depending on the bonding process) for adhesive and thermal growth. Geometrically, rotor OD runout to the shaft journal is commonly held at 0.03–0.05 mm (a typical process value, per drawing); tolerances not stated on the drawing default to the H/K/L grades of GB/T 1184-1996 Geometrical tolerances — Tolerances of form and of position — Unspecified tolerance values, with the grade named on the drawing.

#### Assembly sequence: the core line
The order is: sort the punchings (alternate burr direction so burrs do not accumulate one way) → stack (interlocks, rivets, laser welding or through bolts) → press onto the shaft (shrink fit, press fit or key) → finish-turn OD and faces → stress relief → release to magnet operations. Three checkpoints must hold: face squareness after stacking, OD runout, and stack length. The order cannot be reversed: machining after magnets are in would suck chips and the cutting heat could damage the magnets, so the core must be finished before it enters the magnet line (the whole-machine order is in [[rotor-overview|Rotor Overview]]). Press force and shrink-fit temperature are hard numbers on the process card — too low and the joint loosens, too high and the core bows.

#### Failure modes and field criteria
Core creep: with insufficient interference or a sheared key, the core rotates relative to the shaft. The symptoms are noise under load and abnormal torque transmission; on teardown you see a sheared key face, circumferential scoring on the journal and relative-displacement marks between core face and shaft — the criterion is all three together plus a measured fit smaller than drawing. Loose stacking: a low stacking factor or failed interlocks let sheets micro-move. Symptoms are noise and vibration rising with speed, wear marks and rust between sheets on teardown, and a hollow sound when tapping the core; the criterion is stack length deviating from the theoretical "sheet count × thickness ÷ stacking factor", with whole-machine vibration judged per GB/T 10068-2020. Punching cracks: excessive die burr or blanking stress concentration, starting at slot edges and bridges; the criterion is incoming burr height (commonly not over 0.05 mm, a typical value) plus a visual check for slot-edge cracks after stacking.

#### How to use the standard clauses
Keys and keyways come from GB/T 1095-2003 and GB/T 1096-2003: the drawing states the key size and fit code, and t1, t2 and the tolerance zones are read from the tables, never calculated by hand. Interference and transition fits come from the tolerance-zone system of GB/T 1800.1-2020 — a core-to-shaft joint cannot just be labelled "tight fit". Unspecified squareness and runout come from GB/T 1184-1996. The final acceptance of loose stacking shows up in whole-machine vibration, judged per GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher — Measurement, evaluation and limits (limits graded by frame size and mounting; take the numbers from the standard text).

#### Common variants (typology)
Stacking method: interlocks (punched tabs that clip together — cheap, common in small and medium sizes), riveting, laser welding (common for high-speed automotive rotors — strong, but the heat-affected zone must avoid the bridges), through bolts (large machines), bonding (special cases). Punching shape: full-round punchings (small and medium; simple process, poor material yield) versus segment punchings (large diameters; high material yield, at the cost of assembly location accuracy). Shaft connection: key, spline, shrink fit, knurled press (small motors). Ventilation: no vent holes (automotive, oil or water cooled) versus axial vent holes (large industrial machines). There is also the solid-rotor branch: strong and free of stacking, but with high eddy loss, used only in a few high-speed or special designs. However the variant, three things stay: sheet insulation breaks eddy paths, holes set the magnetic circuit, stacking sets strength and dimensions.

Boundary: this card covers only why the rotor core is laminated, its dimensional chain and what the holes do; the magnetic detail of barriers and bridges belongs to [[flux-barriers-and-bridges|Flux Barriers and Bridges]], magnet materials start at [[magnet-material-families|Magnet Material Families]], magnet fixing to [[magnet-retention-methods|Magnet Retention Methods]], and saturation and strength checks to [[rotor-saturation|Rotor Magnetic Saturation]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Rotor core in cross-section plus a detail zoom: the left shows a stack of punched sheets with magnet slots, shaft bore and keyway, balance holes; the right zooms one magnet slot with a thin flux bridge to the rotor surface">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <circle cx="60" cy="100" r="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="65" cy="102" r="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="70" cy="104" r="52" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <circle cx="70" cy="104" r="11" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="62" y="56" width="16" height="14" fill="var(--purple)"/>
    <rect x="62" y="138" width="16" height="14" fill="var(--purple)"/>
    <rect x="24" y="96" width="14" height="16" fill="var(--purple)"/>
    <rect x="102" y="96" width="14" height="16" fill="var(--purple)"/>
    <circle cx="94" cy="132" r="3.5" fill="var(--gray-4)"/>
    <rect x="76" y="100" width="7" height="9" fill="var(--brand)"/>
    <text x="70" y="30" font-size="13" text-anchor="middle" fill="var(--text-2)">Stacked core</text>
    <line x1="70" y1="34" x2="70" y2="52" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="26" y="196" font-size="12" fill="var(--text-2)">Bore & keyway</text>
    <line x1="62" y1="184" x2="84" y2="107" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="118" y="196" font-size="12" fill="var(--text-2)">Balance hole</text>
    <line x1="122" y1="184" x2="96" y2="133" stroke="var(--gray-4)" stroke-width="1"/>
    <circle cx="112" cy="104" r="13" fill="none" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="3 3"/>
    <line x1="125" y1="104" x2="248" y2="104" stroke="var(--gray-4)" stroke-width="1" stroke-dasharray="4 3"/>
    <rect x="200" y="62" width="140" height="96" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="248" y="86" width="64" height="48" fill="var(--purple)"/>
    <rect x="312" y="86" width="28" height="48" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
    <text x="206" y="76" font-size="12" fill="var(--text-2)">Magnet slot</text>
    <line x1="242" y1="78" x2="264" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="344" y="76" font-size="12" fill="var(--text-2)">Bridge</text>
    <line x1="344" y1="78" x2="332" y2="86" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Stacked punched sheets: magnet slots, thin bridges and the bore each do one job.

### 使用场景
**什么时候用**
- Reading a rotor punching drawing and identifying each hole's role
- Weighing flux-bridge stress risk in a high-speed proposal
- Comparing stator and rotor stacks to build the whole-core picture

**什么时候不用**
- Magnet selection and physics — start from the material-families card
- Stamping dies and stacking processes — the materials topic
- Magnet fixing structure — the retention-methods card

### 主线位置
当前: 3
标题: 拆解部件
说明: The rotor's skeleton: magnetic circuit, structure member and shaft link in one

1. Remember lamination —— rotor flux still alternates; sheets cut eddies
2. Name the hole classes —— magnet slots, barriers and bridges, keyways and balance holes
3. Do the strength math —— the flux bridge is the high-speed lifeline
4. Know the shaft link —— press-fit accuracy decides air-gap evenness

### 容易混淆
- vs **Stator core**：both laminated; the stator is an outer ring whose teeth carry flux inward, the rotor an inner disc whose holes carry magnets and stress — totally different loading.
- vs **Flux bridge**：the bridge is one narrow strip on the punching; the core is the whole stack — the bridge is its hardest-worked spot.
- vs **Magnet**：the slot is the "house", the magnet the "tenant"; slot precision affects assembly and the circuit but carries no magnetism itself.

### 选择题
A motor with a large rotor diameter targets high speed. Which punching feature needs the first-priority strength check?
- A. Keyway width
- B. Mechanical stress in the flux bridges
- C. Number of balance holes
- D. Bore roughness
答案: B
解析: Centrifugal load grows with radius and the square of speed, and the flux bridge is the narrowest, most tension-loaded strip — the classic bottleneck; A, C and D are secondary.

### 接下来学什么
- [[flux-barriers-and-bridges]] —— the magnetic logic of barriers and bridges
- [[magnet-retention-methods]] —— how magnets enter and stay in those slots

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" §6.1 (basic structure and operating states): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 6 "Basic Theory of PM Synchronous Motors and Line-Start PM Synchronous Motors" §6.2 (structure): Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
