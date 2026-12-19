## 624. EE Packaging

- id: `ee-packaging`
- 主题: `t6`

### 你可能会说

> Where controllers, harnesses and sensors sit on the car — isn't that a styling question? Why is it also architecture?

### 是什么
EE packaging (the geometric placement of controllers, harness routes, sensors and antennas in the vehicle space — a joint optimization over cooling, vibration, water, service access and electromagnetic environment) is the hardware-landing stage's spatial dimension. It exists because every part has environmental demands (temperature, vibration, water, EM) while body space is scarce; placement is the joint optimization of "part demands × body constraints". In other words, placement is the first spatial sketch pulled at once by product definition, styling, thermal management, the harness and after-sales.

### 别名
Electronics placement、EE packaging、Component placement、Spatial planning

### 正文分点
#### Principle
Four constraint classes: environmental (temperature zoning — cabin/exterior/power bay grades differ, see [[power-thermal-design]]), mechanical (vibration and crash — mounting points and structure), service (repair access — swap labor hours), and electromagnetic (distance between interferers and sensitive parts — high-current loops away from weak signals, see [[emi-emissions]]). Placement decisions get "cheaper the earlier" — intervening at styling stage costs far less than moving parts before SOP.

The four constraint classes are not a checklist but a set of forces pulling against each other: cooling wants ducts and proximity to cold zones, yet openings weaken water sealing and acoustic isolation; service wants to sit near an opening, yet openings are also entry points for noise and crash paths; EM wants separation, and separation must be taken from space; mechanics wants mounting points, and mounting points become vibration inlets. Placement is not finding a free slot — it is finding the acceptable intersection among four sets of demands.

Cheaper the earlier is a structural cost curve: moving a position drags along brackets and stamping dies, harness length and fixation, cooling-circuit routing, assembly sequence and fixtures, plus repeated vibration, thermal and EMC validation. Industry lore describes concept, pre-SOP and post-SOP costs by a "1-10-100" magnitude (illustrative, not exact) — so placement must enter at the styling stage as a constraint party, not hunt for space after parts are fixed.

#### Environmental constraints
Temperature must be defined by micro-environment, not by the vehicle average: the instrument panel inside the cabin is affected by sunlight and the defrost duct; the front bay near the inverter, DC-DC and motor is clearly hotter; near the exhaust, radiant heat stacks on top and is usually handled by a heat shield or by avoidance. Common part temperature grades fall in -40~85°C and -40~125°C tiers (illustrative; refer to the specification and vehicle environmental spec).

Sealing is set by the media environment: cabin parts need dust and splash protection only; exterior and underbody parts face rain, mud, high-pressure washing and de-icing salt, and the grade and test method follow the vehicle environmental spec and part technical agreement. Each step up in grade raises cost and insertion force — placement aims to put parts in the "just enough" zone instead of piling on the highest grade everywhere. Condensation is often overlooked: thermal cycling pumps moisture into the housing cavity and it condenses at the cold end, corroding terminals directly.

#### Mechanical constraints
Vibration arrives from two paths, road and powertrain: underbody and unsprung parts take the worst, body parts are dominated by low frequencies, and near the motor and inverter high frequencies stack on top. The first mode of the part and its bracket must avoid the main excitation bands (per the vehicle NVH spec); mounting points need stiffness, count and anti-loosening; connectors and relays dislike vibration (see [[connector-technology]]) — do not mount them at the end of long, high-amplitude cantilever brackets; harness fixation points and service loops are also set here (see [[wiring-harness]]).

Crash is another boundary: parts inside the crumple zone must survive squeezing and high acceleration, and fasteners must not come loose into the occupant cell; after a crash, high-voltage parts must reach de-energized and insulated states (see [[hv-safety-discharge]]). Airbag controllers and crash sensors are positioned by the safety discipline; placement is responsible for reachability, inspectability and not being blocked. Crash simulation is out of scope here — see [[reliability-testing]], [[vibration-fatigue]].

#### Service constraints
Service items must be reachable "as soon as the cover comes off": fuses and relays, the 12V battery, the diagnostic connector, the washer-fluid filler — these outrank space utilization. The disassembly hierarchy sets labor hours directly; the steps in a repair manual are essentially the placement scheme read backwards.

After-sales cost belongs in the design ledger: a part buried deep may save a few yuan of placement cost but pays multiples in labor hours and handling damage over the life cycle; the replacement target for common service items is usually minute-scale (illustrative; refer to after-sales labor targets).

#### EM constraints
Interferers are loops with hard switching: inverter and motor phase cables, DC-DC, the on-board charger, contactors and relays, wiper and fan motors; sensitives are objects with tiny signals: resolvers and Hall sensors, thermocouples and microphones, camera and radar data lines, antenna feeders. Near-field radiation falls off quickly with distance, so the cheapest placement lever is separation and zoning: separate bays, separate sides, and cross at right angles where crossing is unavoidable instead of running parallel over long distances.

Shielding, filtering, twisted pairs and grounding are the main treatments (see [[emi-emissions]], [[grounding-design]]); placement only preserves the conditions for them. Antenna clearance is a special case of the EM constraint and belongs to [[vehicle-antenna]].

#### Placement process and decision points
The input is a checklist: part demands (size, weight, heat load, environmental and protection requirements, connector orientation), the vehicle envelope (styling surface, seating and luggage space, crash energy-absorbing zones), thermal-circuit interfaces, main harness routing, assembly process and after-sales requirements. Start with bay zoning, list candidate positions, then score them item by item in a matrix — environment, mechanics, cooling, service, EM, cost and weight; the aim is not the best score in any one column but no weak column.

Freeze with proportion: concept stage sets bays and grades, constraints are handed over before styling freeze, interference checks and mounting structure are completed before engineering freeze, and only local optimization remains before SOP. Issues surfacing at final assembly usually mean fixture rework and line-rate loss.

#### Key parameters and typical magnitudes
Power draw sets the cooling form: cabin and ADAS domain controllers run in the tens of watts to hundreds of watts (typical magnitude, illustrative); high-power parts need reserved space for ducts, cold plates or liquid-cooling quick connects (see [[power-thermal-design]]).

Space and mounting: assembly tolerances and tool clearance must be reserved against moving parts, stampings and harnesses, with gaps commonly in the millimeter-to-centimeter range (illustrative); mounting points commonly use 2–4 fasteners plus locating features (illustrative); temperature and protection grades follow the zone (per the vehicle environmental spec and part technical agreement). This card gives only a sense of magnitude; project documents govern.

#### What it does
Environmental-grade assignment for controllers (protection and temperature grades follow mounting position — cost follows), the skeleton constraint of harness paths, sensor fields of view and antenna clearance (functional preconditions), and serviceability design (labor and spare-part cost).

It also produces something often underestimated: converging the demands of cooling, harness, EMC, after-sales and manufacturing into one placement drawing that becomes the shared physical baseline for every discipline.

#### Key metrics or failure modes
Four anchors: environment match (part grade versus actual position conditions), thermal feasibility (tens-of-watts domain controllers' air/liquid cooling space), service access (disassembly reachability), and EM distance (minimum spacing of interferers from sensitives). Typical failure scene: a domain controller placed in a "cooling dead corner" — "performance limited in summer"; the missing joint review of placement and cooling is the root cause, and placement issues surfacing at final assembly carry the costliest rework.

Failures are mostly not "broken" but "working correctly in the wrong environment": high temperature eats derating margin, ducts get blocked, thermal protection trips early; vibration causes connector fretting, terminal back-out and solder-joint cracking; water ingress and condensation bring corrosion and insulation degradation; EM coupling shows up as sensor false alarms, dropped communication frames and radio noise. In the field these become complaints and warranty claims.

Criteria come at three levels: measured position conditions versus the part grade; system-level validation (thermal balance, vibration durability, water sealing, EMC); assembly and service verification (line rate, reachability, labor hours). Thresholds follow the vehicle test spec and part technical agreement.

#### Cross-discipline interfaces and joint reviews
Placement is a natural junction: with cooling it fixes ducts and cooling-circuit interfaces ([[power-thermal-design]]); with the harness it fixes trunks, fixation points and connector orientation ([[wiring-harness]], [[connector-technology]]); with power distribution it fixes fuse-box location ([[power-distribution]]); with EMC it fixes zoning and distance maps ([[emi-emissions]]); with antennas it fixes clearance ([[vehicle-antenna]]); with zonal architecture it fixes the new logic of placing by position ([[zonal-architecture]]).

Reviews must carry concrete questions: is the thermal window of the domain controller large enough? can a hand reach the connector orientation? does removing this part require removing the seat first? Conclusions must become checklist items.

#### When not to use it
Part-internal thermal design (board-level cooling) — a device topic; placement governs "where", part design governs "how it survives".

Placement is not a universal explanation either: the main fix for EM emissions above limit is filtering, shielding and component selection — moving a position only improves coupling; a part with poor intrinsic reliability will not be saved by a cooler location. Freezing part positions before styling is fixed hands the risk downstream.

#### Boundary: what this card covers
This card covers only the methodology and criteria of placement. Harness cross-section and fixation belong to [[wiring-harness]], connectors and connector orientation to [[connector-technology]], cooling schemes to [[power-thermal-design]], EM treatment to [[emi-emissions]], power distribution and grounding to [[power-distribution]] and [[grounding-design]], antenna clearance to [[vehicle-antenna]], and the impact of zonal architecture to [[zonal-architecture]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four placement constraint classes: environmental (temperature zoning sets grades), mechanical (vibration, crash, mounting), service (repair access), and electromagnetic distance (interferers from sensitives); earlier intervention cheaper, with the cooling-dead-corner case flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Placement: part demands × body constraints</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">① environment</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">zones set grades</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">② mechanical</text>
    <text font-size="12" x="199" y="96" text-anchor="middle">vibration · crash · mount</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">③ service</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">repair access hours</text>
  </g>
  <rect x="80" y="112" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">④ EM distance: high-current loops away from weak signals</text>
  <text x="217.8" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">sensor fields of view · antenna clearance = function preconditions</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="172" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="192.1" y="189" text-anchor="middle">classic: domain unit in a cooling dead corner → summer throttle</text>
    <rect x="214" y="172" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="175" text-anchor="middle">earlier is cheaper</text>
  </g>
</svg>
```

### 一句话
EE packaging is the joint optimization of "part demands × body constraints" — environment grades, cooling, service and EM distance solved early cost least.

### 使用场景
**什么时候用**
- New platforms' placement planning and joint reviews
- Cost allocation of controller environmental grades
- Tracing "summer performance limits" to placement
- Incremental part placement and bay re-layout during platform facelifts
- Joint placement reviews across cooling, harness, EMC and after-sales

**什么时候不用**
- Board-level cooling and device design — device topics
- Styling aesthetics itself — an input, not a decision
- Structural strength and bracket fatigue life — structure and CAE topics
- Crash regulations and airbag calibration — safety topics

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: Placement is hardware landing's spatial dimension

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Placement versus styling**：styling decides "what the body looks like"; placement decides "where the electronics go" — styling is a constraint input, not the placement decider.
- vs **Placement versus environmental grades**：placement first chooses position; the grade follows the position — "grades too costly" often means "position chosen wrong".
- vs **Placement versus thermal design**：placement reserves "space and paths" for cooling; thermal design solves "how to cool" — space versus scheme.
- vs **Placement versus serviceability design**：placement sets reachability and the disassembly hierarchy; serviceability design sets after-sales processes and labor targets — spatial precondition versus process optimization.

### 选择题
A domain controller "placed inside the luggage-compartment side panel" measures ambient temperature beyond its design grade in summer, limiting performance. The soundest remedy?
- A. Force a bigger fan
- B. Re-evaluate the position or raise the part's environmental grade — placement and thermal grade must be jointly solved
- C. Limit summer usage
- D. Lower chip power
答案: B
解析: "Position conditions exceed part grade" is a placement-environment mismatch — the remedies are relocation or grade upgrade (both costed); a fan (A) palliates, C/D dodge the product issue.

### 接下来学什么
- [[power-thermal-design]] —— the cooling scheme side
- [[wiring-harness]] —— the path partner of placement
- [[vehicle-antenna]] —— antenna clearance as a special case

### 来源
- Vehicle electronics placement specification (name reference)
- Placement-thermal joint review practice (name reference)
