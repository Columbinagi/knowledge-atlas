## 618. Horizontal vs Vertical Mounting

- id: `horizontal-vs-vertical-mounting`
- 主题: `t6`

### 你可能会说

> What difference does it make to mount the same motor sideways versus upright? Why do vertical motors so often need special variants?

### 是什么
Orientation changes three things: bearing loads (vertical turns weight into thrust), seal direction (an upward extension leaves the lip facing up, collecting water), and layout habits (airflow, wiring, drainage) — vertical is not "the same motor turned"; it is the start of a redesign. It exists because gravity does not follow the mounting: lay the same motor down and rotor weight is radial, shared by two bearings; stand it up and that same weight becomes axial thrust, pressed onto one bearing and one mounting face — the design assumption changed, so the parts must change.

### 别名
Horizontal/vertical mounting、Mounting orientation、Level/plumb installation、Posture design

### 正文分点
#### How the load direction changes
Horizontal: the axis is level, rotor weight is perpendicular to it and therefore radial; with a symmetric span the two bearings share it about equally, and any coupling or pulley on the extension adds an overhung load. Vertical: the axis is upright, weight is collinear with it and becomes pure axial thrust. Under GB/T 997-2008, vertical code V1 means D end down — flange down, extension down, the motor sitting on the pump casing or foundation, weight pressing the rotor onto the lower bearing and flange face; V3 means D end up — flange up, extension up, the motor hanging from the flange, weight pulling the rotor down onto the upper bearing near the flange. So read the extension direction first, not just where the flange is.

#### Sizing the axial load
A vertical bearing is sized on the whole machine's axial load. A rough estimate: F = (rotor mass + driven mass) × g + process axial force. Example: a 150 kg rotor plus a 25 kg impeller gives (175) × 9.81 ≈ 1.72 kN of dead weight; if the pump data sheet quotes 1.5 kN of hydraulic axial thrust (typical value, varying with pump type and duty), about 3.2 kN lands on one bearing. Compare horizontal: that same 1.72 kN is radial and splits into about 0.86 kN per bearing — going vertical puts "one bearing carries everything" into the design. The second item is overhung moment: a 25 kg impeller 100 mm out on the extension adds 25 × 9.81 × 0.1 ≈ 24.5 N·m, carried as radial bearing reaction and folded into the equivalent dynamic load P = X·Fr + Y·Fa before life is calculated.

#### Bearing arrangement and which end takes it
A deep-groove ball bearing is cheap and takes some thrust, but catalogue guidance limits its axial load to about 0.5 × C0 (typical value, varying with maker and clearance). Beyond that order of magnitude, move to paired angular-contact ball bearings (contact angles commonly 15°, 25° and 40°; 40° carries the most thrust) mounted back-to-back or face-to-face, or to a combination of deep-groove for radial plus thrust ball for axial. Dedicated vertical variants often enlarge one bearing, switch to a matched pair, and preload that pair so the rotor cannot float axially. The trade-off is plain: a deep-groove with a stiffer housing is cheapest but leaves little thrust margin; a matched angular-contact pair is stiff and durable but expensive and demands careful mounting and preload; a thrust ball bearing carries only axial load, so a radial bearing must be added and the housing grows longer.

#### Seal direction and the water path
With V1 the extension points down: pump-side water and oil sit below and creep up the shaft, so the lip seal faces the medium and a slinger ring above the lip throws off what climbs the shaft; the lowest point of the end shield gets a drain hole. With V3 the extension points up: the seal lip faces the sky, the top surface collects water and dust, so a rain cover or labyrinth is needed and no water may stand at the lip. Horizontal extensions run level, fluid does not run straight into the seal, and a normal lip seal suffices. Outdoor vertical units often step up to IP55 (dust-tight 5, water jets 5) or better — how to read the digits is in [[ip-ingress-protection|IP Ingress Protection]]; the cost of stepping up is more seal friction and slightly higher temperature rise, a trade-off rather than a free upgrade.

#### Layout: airflow, drainage, wiring, lifting
A self-fan-cooled motor (IC411) has its fan on the non-drive end. With V1 the D end is down, so the fan end points up and its intake faces the sky, readily swallowing dust and rain — a rain cover is required. With V3 the fan end points down, close to the foundation or pump body, leaving too little inlet space: either raise the machine or switch to forced ventilation (IC416). Drainage: the low point of the end shield, and therefore the drain hole, moves with posture, and in a vertical machine condensate pools in the lower end shield. Wiring: vertical cables usually enter from above and need watertight glands; a terminal box facing down collects water. Lifting: a vertical machine has a high centre of gravity, so lifting points must be checked for the actual posture. In dedicated vertical variants these are decisions already made in design, and field improvisation usually cannot undo them.

#### Selection trade-off: dedicated vertical or converted horizontal
A horizontal general-purpose model is cheapest and quickest to supply; vertical duty should pick the maker's V1/V3 variant, whose bearings, seals and fan were designed for the posture. Converting a horizontal unit saves purchase cost but gambles on its axial margin and sealing assumptions: use it only for light, short-duty, indoor work, and add your own water shield and rain cover while proving the axial load stays within the bearing limit. The other trade-off is the mounting face: vertical machines can use a flange (V1/V3) or feet on a wall bracket (V5/V6 types). A flange saves space but is sensitive to moment at its root; feet need a bracket. Code naming is in [[mounting-arrangement-codes|Mounting Arrangement Codes]].

#### Failure modes and site criteria
One, a horizontal unit converted to vertical (bearings never sized for thrust): the upper bearing runs short of grease and grinds, first noisy then hot. Criteria: bearing temperature above 95 °C (a common alarm threshold, varying with maker and grease), vibration velocity above 2.8 mm/s (the B/C zone boundary of GB/T 6075.3-2011 for 15–300 kW machines on rigid supports), and grease found black and coked on strip-down. Two, seal facing up and collecting water (V1 and V3 swapped): the lip holds water, and after a while the extension weeps. Criteria: oil traces or drips at the extension after 24 h of running or a water spray test, with fluid outside the lip and emulsified grease on strip-down. Three, insufficient fan inlet (V3 fan end against the foundation): winding temperature rise overshoots. Criteria: resistance-method rise above the F-class 105 K limit of GB/T 755-2019 or above the nameplate rise, with inlet air close to ambient — proving low airflow rather than a hot environment. Four, overhung load beyond limit: a heavy impeller on the extension bends the shaft and off-loads the bearing. Criteria: extension radial runout above 0.05 mm, increased bearing clearance or cage wear.

Boundary: this card covers only the three chains posture change sets off — load, sealing and layout; arrangement codes belong to [[mounting-arrangement-codes]], thrust-bearing selection to [[bearing-and-shaft-system]], vertical sealing measures to [[motor-sealing]], flange structure to [[mounting-flange]], and fan/air path to [[fan-cowl-and-fan]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Orthographic side-view comparison: a horizontal motor whose rotor weight is radial, shared by two bearings; a vertical V1 motor with the extension down, weight turned into axial thrust on the lower bearing, the flange as mounting face">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="105" y="44" text-anchor="middle" fill="var(--text-2)">Horizontal</text>
    <line x1="105" y1="72" x2="105" y2="94" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M105 99 l-5 -7 h10 z" fill="var(--orange)"/>
    <text x="79" y="64" fill="var(--text)">Weight G</text>
    <rect x="60" y="100" width="90" height="40" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="150" y="114" width="24" height="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="64" y="140" width="20" height="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="126" y="140" width="20" height="12" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <line x1="45" y1="152" x2="175" y2="152" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="72" y1="136" x2="72" y2="126" stroke="var(--orange)" stroke-width="1.6"/>
    <path d="M72 121 l-4 6 h8 z" fill="var(--orange)"/>
    <line x1="138" y1="136" x2="138" y2="126" stroke="var(--orange)" stroke-width="1.6"/>
    <path d="M138 121 l-4 6 h8 z" fill="var(--orange)"/>
    <text x="30" y="174" fill="var(--text)">Radial, split in two</text>
    <line x1="120" y1="170" x2="139" y2="131" stroke="var(--text-3)" stroke-width="1.2"/>

    <text x="263" y="44" text-anchor="middle" fill="var(--text-2)">Vertical V1</text>
    <rect x="240" y="80" width="46" height="70" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="232" y="150" width="62" height="10" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="256" y="160" width="14" height="26" fill="var(--surface)" stroke="var(--text-2)" stroke-width="2.2"/>
    <rect x="248" y="134" width="30" height="10" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.8"/>
    <line x1="224" y1="186" x2="308" y2="186" stroke="var(--gray-4)" stroke-width="1.4"/>
    <line x1="263" y1="66" x2="263" y2="128" stroke="var(--orange)" stroke-width="1.8"/>
    <path d="M263 133 l-5 -7 h10 z" fill="var(--orange)"/>
    <text x="294" y="108" fill="var(--text)">Weight → axial</text>
    <line x1="294" y1="112" x2="275" y2="137" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="294" y="156" fill="var(--text)">Flange face</text>
    <line x1="292" y1="152" x2="288" y2="155" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="298" y="180" fill="var(--text)">Shaft down</text>
    <line x1="296" y1="176" x2="270" y2="172" stroke="var(--text-3)" stroke-width="1.2"/>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-2)">Side view (schematic): radial share vs axial thrust</text>
  </g>
</svg>
```

### 一句话
Lying level, weight splits; standing upright, it becomes thrust.

### 使用场景
**什么时候用**
- Selecting for pumps, tower tops, vertical machining centers
- Judging feasibility and risk of converting a horizontal unit
- Hunting seal and bearing anomalies on vertical machines

**什么时候不用**
- The IM codes themselves — the codes card
- Thrust bearing details — the bearing-and-shaft card
- Flange structure — the flange card

### 主线位置
当前: 3
标题: 拆解部件
说明: How posture redesigns: load, seal and layout chained

1. Keep the load flip —— horizontal radial, vertical thrust
2. Keep the seal flip —— upward extension leaves the lip facing the sky
3. Know the layout details —— airflow, drainage, wiring follow posture
4. Select rightly —— dedicated vertical variants, not conversions

### 容易混淆
- vs **Arrangement codes**：codes name the posture (V1/V3); this card covers its engineering consequences — label versus content.
- vs **Thrust bearings**：thrust bearings are one answer; this card explains why vertical demands them — question versus answer.
- vs **IP class**：vertical often raises IP, but IP is an interface metric; this card traces the concrete paths orientation changes.

### 选择题
A general-purpose horizontal motor is user-converted to vertical with the extension facing down; months later the bearings howl. The likely cause?
- A. Bearings never sized for axial thrust, seals never designed for the wet direction
- B. Low supply voltage
- C. Loose belt
- D. Magnet demagnetization
答案: A
解析: Horizontal models assume radial loads and level seals; vertical puts thrust and dripping water beyond the original assumptions — conversion is more than turning the machine.

### 接下来学什么
- [[bearing-and-shaft-system]] —— bearing schemes for thrust duty
- [[motor-sealing]] —— vertical sealing countermeasures

### 来源
- GB/T 997-2008 Rotating Electrical Machines — Classification of Types of Construction, Mounting Arrangements and Terminal Box Position (IM Code), Standardization Administration of China, 2008
- GB/T 6075.3-2011 Mechanical Vibration — Evaluation of Machine Vibration by Measurements on Non-rotating Parts — Part 3: Industrial Machines with Nominal Power above 15 kW and Nominal Speeds between 120 r/min and 15000 r/min when Measured in situ, Standardization Administration of China, 2011
- GB/T 755-2019 Rotating Electrical Machines — Rating and Performance, Standardization Administration of China, 2019
- Electrical Machinery, 5th ed.: Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2 (radial versus axial bearing duty)
