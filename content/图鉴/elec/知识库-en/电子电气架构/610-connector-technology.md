## 610. Connector Technology

- id: `connector-technology`
- 主题: `t6`

### 你可能会说

> Why is a small plug so exacting? Why does it rank near the top of failure statistics?

### 是什么
Vehicle connectors (terminals, housings, seals and locking mechanisms forming detachable electrical interfaces — the "joints" between electronics segments) are regulars in failure statistics. They exist because the vehicle needs manufacturable, serviceable, segmentable electrical connections, and every connection point is a compound risk of "contact resistance + environmental attack + mechanical stress". The whole harness is therefore cut into pre-assembled, replaceable, testable segments — at the price of qualifying every interface on its own.

### 别名
Interconnects、Plug connectors、Terminal connectors、Wire-to-wire / wire-to-board、Plugs and sockets (colloquial)

### 正文分点
#### Principle
The connector's four duties constrain each other: electrical contact (terminal contact resistance — decided by plating and normal force; drifting contact resistance masquerades as signal drift, the lesson in [[temperature-sensor]]), mechanical locking (retention and fool-proofing — a mis-plug is a disaster), environmental sealing (IP rating — the line against moisture and corrosion), and current capacity with thermal rise (terminal section and crimp quality — heating of high-current terminals). Crimping (the cold-pressure joint of wire to terminal) is the reliability core — resistance drift from poor crimps is the main source of "ghost faults".

Contact resistance is "constriction resistance + film resistance": two metal surfaces touch only at microscopic asperities, the current is squeezed through those points, and oxide films add their barrier — together they make contact resistance. The higher the normal force, the more contact points, the thinner the film, the lower the resistance; copper-alloy elasticity stress-relaxes over thermal cycles, so normal force drops and resistance creeps up.

Fretting corrosion is the chronic disease: vibration makes the contact interface slide by microns, the tin plating wears off and the fresh metal oxidizes, debris piles up in the contact zone, and resistance climbs in steps. Faults therefore show the fingerprint of "intermittent, temperature- and vibration-correlated".

#### What it does
Manufacturing segmentation (harness and module sub-assembly), service interfaces (bad parts replaceable), functional zoning (HV/LV/signal interface families), test isolation (each segment testable on its own). Harness suppliers pre-build by module and the assembly plant only plugs in; a failed part is swapped in the field without cutting wires; HV and LV are separated by color and terminal systems, so one cannot be plugged into the other's socket during service. Zonal architectures route signals into zonal controllers (see [[zonal-architecture]]), and connector families converge accordingly.

#### Key metrics or failure modes
Four anchors: contact resistance (initial value and aging drift — critical for microvolt signals), sealing grade (IP and material corrosion resistance), locking and fool-proofing (mechanical reliability), current capacity and thermal rise (high-current terminal thermal design). Typical failure scene: poor crimp or worn plating — "contact resistance drifting with temperature and vibration", presenting as "intermittent signal drift" rather than "open" — harder to trace than opens, because "most of the time it looks fine".

All four land on parameters: contact resistance on initial value and aging drift, sealing on protection grade plus fluid and salt-spray resistance, locking on terminal retention force and mating cycles, current capacity on rated current at a specified temperature rise. They pull against each other — thicker sealing raises mating force, a denser terminal array costs current-carrying section — and the part technical agreement is the final word.

#### When not to use it
Solderable internal connections (permanent board-to-board) need no connector — every detachable point is a risk point; the principle is "connectors only where disassembly/segmentation is needed". A connector is a trade of reliability for serviceability: every bit of plug-in convenience is paid for with a contact interface, a seal and a locking system.

#### Terminals, plating and the contact interface
The terminal is the conductive body — male (tab or pin) and female (spring socket); the housing only positions, locks and insulates. Material is chosen for springiness and temperature: brass is cheap, phosphor bronze and beryllium copper hold normal force well, and copper-nickel-silicon resists high-temperature stress relaxation and is common in the engine bay. Plating is the skin of the contact interface: tin is the most common but fears fretting wear and tin whiskers, silver has low contact resistance but tarnishes on sulfides, gold serves low-level and high-reliability cases. Plating thickness is on the micron-to-submicron scale (typical magnitude, drawing governs).

Multi-contact terminals (several spring beams inside one female terminal) lower total resistance and add redundancy. Low-level signals (millivolt range) carry too little current to break down oxide films, so they depend on normal force and noble-metal plating — which is why signal terminals favor gold and silver.

#### Crimping: the real source of reliability
Crimping puts a stripped wire into the terminal barrel and cold-forms it: wire and terminal metal deform plastically under high pressure, oxide films are extruded, and a gas-tight joint forms. Quality rests on four things — crimp height, crimp width, crimp-zone length, and bell-mouth and burrs; the core criterion is the cross-section: strands compacted, no voids, no cut strands, terminal wall uncracked. Electrically, a four-wire millivolt drop test; mechanically, a pull-out force against the wire gauge.

Three classic defects: under-crimping (loose contact, easy pull-out), over-crimping (cut strands, cracked terminal), and off-center crimping (onto insulation or outside the crimp zone). Their common trait is a possibly passing factory resistance — interface degradation only shows after thermal cycling and vibration, so samples must see combined tests. Aluminum wire needs dedicated terminals or copper-aluminum transition designs; direct Cu-Al contact galvanically corrodes.

#### Sealing, protection and breathing
Sealing has two layers: a single-wire seal at each cavity stops water creeping along the wire, and an interface seal between housings stops water at the mating face. The protection grade is the first gate; engine-bay and chassis parts additionally need salt-spray, oil and hydrolysis resistance; HV connectors are designed for steam-cleaning duty (industry convention, technical agreement governs).

The enemy of a seal is breathing: thermal cycles make cavity pressure swing, and a poor seal pumps moisture in like a pump; condensation forms at the cold end and corrodes terminals directly. Outdoor and HV connectors therefore often carry a breathable membrane (air passes, water does not). Assembly discipline matters just as much — seals must not be twisted, omitted or greased wrongly.

#### Locking, fool-proofing and assembly
Locking has three levels: terminal position assurance (TPA — a secondary lock preventing terminal back-out), connector position assurance (CPA — preventing vibration-induced unmating), and fool-proof keying (different circuits get different keying, colors and pin counts, so a wrong plug physically cannot seat). High-pin-count connectors use lever assists to multiply mating force and give a clear tactile feel at full seating.

Assembly quality depends on seating in one shot: an unlocked connector will fret, take in water and heat up under vibration. Production lines confirm with visual marks; design must avoid blind mating — connectors you cannot reach or see raise assembly error rates, a placement problem that belongs to [[ee-packaging]].

#### Current capacity, thermal rise and thermal design
Current capacity is set by three things: terminal section and material, number of contact points, and cooling environment. Rated current is not how much a terminal can carry, but how much it can carry at a specified temperature rise — the same terminal in a sealed housing carries less than on an exposed busbar. High-current terminal contact resistance is in the milliohm range (typical magnitude): 100 A through 1 mΩ is 10 W (calculated) — the heat anneals the terminal, normal force falls, resistance rises, and the positive feedback ends in burning.

The usual practice is derating: discount for ambient temperature, parallel pins and cooling conditions; HV high-current circuits prefer bolted or busbar joints, with connectors only at nodes that must be opened.

#### What makes HV connectors different
HV connectors add three things: high-voltage interlock (HVIL — a monitoring loop threaded through the plug; if it is not fully seated the loop opens and the vehicle controller forbids HV), creepage and clearance design (distance set by system voltage and pollution degree, against arcing and leakage), and touch-safe construction (fingers cannot reach live parts; terminals make first and break last). Orange coding is industry practice.

Mating has a procedure: isolate, verify dead, disconnect in the order given by the service manual — never hot-plug. HVIL itself can fail (oxidized terminals, wrong pin order), so it must fail safe: an open loop forbids HV. HV connectors are therefore safety parts, not ordinary information interfaces; see [[hv-safety-discharge]] for the big picture.

#### Failure criteria and field diagnosis
Typical modes: contact-resistance drift (fretting corrosion, loss of normal force), terminal back-out (missing TPA or poor crimp), seal failure and water ingress (green terminals), incomplete locking (vibration-induced unmating), overheat burning (high resistance plus high current), plating wear. Early on none of them looks like an open; the dashboard may show no code, and the user only feels that something is off.

Diagnosis order: first confirm intermittency and correlation with temperature, vibration, humidity (the contact-fault fingerprint); then check whether other circuits in the same connector misbehave together (common cause); then measure millivolt drop and contact resistance with the circuit dead, and inspect terminal color and seal condition; only then suspect the sensor or controller. Beware the trap: a fault that disappears after re-mating was merely re-compressed, not repaired. See [[field-failure-analysis]] for the system framework.

#### Scope: what this card covers
This card covers the connector itself: contact interface, crimping, sealing, locking, current capacity and HV specifics. The whole belongs to [[wiring-harness]]; routing and fixing to [[ee-packaging]]; power distribution to [[power-distribution]]; ground return to [[grounding-design]]; high-speed impedance to [[signal-integrity]]; corrosion and vibration to [[corrosion-protection]] and [[vibration-fatigue]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Connector's four duties: electrical contact (plating plus force), mechanical locking (retention, fool-proofing), environmental sealing (IP), current capacity with crimp quality; crimp-induced resistance drift flagged as the ghost-fault source">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Connectors: the electronics' joints</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="108" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="80" y="66" text-anchor="middle">① contact</text>
    <text font-size="12" x="80" y="82" text-anchor="middle">plating + normal force</text>
    <rect x="146" y="48" width="108" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="66" text-anchor="middle">② locking</text>
    <text font-size="12" x="200" y="96" text-anchor="middle">retention · fool-proof</text>
    <rect x="266" y="48" width="108" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="320" y="66" text-anchor="middle">③ sealing</text>
    <text font-size="12" x="320" y="82" text-anchor="middle">IP rating</text>
  </g>
  <rect x="100" y="112" width="200" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">④ current &amp; thermal · crimp quality</text>
  <text x="200" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">terminal section and crimp decide high-current reliability</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="158.4" y="181" text-anchor="middle">ghost fault: contact-resistance drift (not open)</text>
    <rect x="214" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="167" text-anchor="middle">principle: connectors only where detachable</text>
  </g>
  <text x="211.2" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">failure-statistics regular: environment + stress + contact drift</text>
</svg>
```

### 一句话
Connectors are joints carrying "contact, locking, sealing, current" duties — crimp-induced resistance drift makes the hardest ghost faults; use them only where disassembly is required, and solder what can be soldered.

### 使用场景
**什么时候用**
- Vehicle connector-family selection and fool-proof planning (keying, color, pin count)
- Tracing "intermittent drift/contact" faults (prime suspects)
- Safety review of high-voltage connector design (HVIL, creepage, touch safety)
- Defining crimp process and cross-section criteria
- Sealing concepts, protection grades and breathable membranes

**什么时候不用**
- Permanent in-board connections — soldering is more reliable
- "Connectors everywhere for convenience" — risk amplification
- HV high-current permanent paths — busbar joints are more stable
- Blind mating positions with no visual confirmation — high error rates

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: Connectors are hardware landing's joint components

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Terminal versus housing**：the terminal is the conductive metal (contact body); the housing is the insulating retainer (positioning and locking) — one handles electricity, the other mechanics.
- vs **Resistance drift versus open**：drift is "gradual resistance change" (signal drift); open is "total disconnect" (function loss) — drift is stealthier, precisely because it mostly looks fine.
- vs **LV versus HV connectors**：HV connectors add high-voltage interlock (HVIL — a safety loop monitoring connection state) and creepage design — a different safety class entirely.
- vs **Crimp versus solder**：crimping forms a gas-tight joint by plastic deformation and can be reworked or re-wired; soldering is a metallurgical bond and cannot be undone — harness ends are crimped, board ends are soldered.

### 选择题
A sensor signal "drifts intermittently with temperature and vibration, normal most of the time". What to suspect first?
- A. Broken sensor chip
- B. Connector terminal contact-resistance drift — the signature of poor crimp or worn plating
- C. Insufficient software filtering
- D. Supply ripple
答案: B
解析: "Temperature/vibration-correlated + intermittent + mostly fine" is the contact-fault fingerprint — resistance drift makes signals "drift" rather than "break"; harder than opens precisely because it mostly looks normal. Another trap is a fault that disappears after one re-mate — that only re-compresses the contact surface, it is not repaired.

### 接下来学什么
- [[wiring-harness]] —— the whole the connector lives in
- [[temperature-sensor]] —— the case of connectors posing as sensor faults
- [[grounding-design]] —— ground terminals' special nature
- [[power-distribution]] —— distribution and protection of HV high-current circuits
- [[corrosion-protection]] —— how terminal corrosion works
- [[field-failure-analysis]] —— systematic diagnosis of intermittent faults

### 来源
- Vehicle connector technology textbook (name reference)
- Vehicle connector failure statistics report (name reference)
