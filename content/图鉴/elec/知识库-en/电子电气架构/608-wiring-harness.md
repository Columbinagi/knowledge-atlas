## 608. Wiring Harness

- id: `wiring-harness`
- 主题: `t6`

### 你可能会说

> A harness is "just a bunch of wires"? How did it become such a big deal in vehicle electronics?

### 是什么
The wiring harness (all vehicle conductors grouped by path, wrapped and connectorized — the "blood vessels and nerves" of the electronics) is one of the largest single items of vehicle-electronics cost and weight. The problem it solves: all energy and signals must travel over conductors from source to consumer; conductor paths, cross-sections and connection methods directly dictate supply quality, signal integrity and vehicle weight.

Once thousands of conductors are assembled into a harness, it simultaneously plays four roles — conducting, segmenting, fixing and failure isolation — and becomes a vehicle-level part that needs its own design and verification.

### 别名
Vehicle harness, cable assembly, harness assembly, Harness, cable network, harness system

### 正文分点
#### Principle
Three design dimensions: cross-section selection (current capacity and voltage drop — square-millimetre classes for power lines, fine wires for signals; drop budget in [[power-budget]]), path planning (keeping clear of heat sources and moving parts, EMC zoning — high-current and small-signal bundles separated, see [[emi-emissions]]), connector selection (fool-proofing, sealing, contact resistance — connectors are the failure-rate regulars, see [[connector-technology]]). The harness is a "path + section + connection" trinity, not simple point-to-point wiring.

The three dimensions constrain one another: detouring a path lengthens conductors and inflates drop; if drop falls short you can only thicken sections, which raises weight and cost in turn — the design is a budget across "current capacity — drop — temperature rise — weight — manufacturability", not tracing lines on a drawing.

Section versus drop is a physics ledger: double the section and resistance halves, while copper usage rises proportionally — choosing a section is "buying drop with copper" (see [[power-budget]]); path and connection are "buying reliability with layout", and any cost saved in one place returns elsewhere.

#### Composition: conductors, terminals, sheathing and fixing
Every conductor is a conductor plus insulation: the conductor is mostly stranded copper, occasionally aluminium for lightweighting; fine strands are flexible and bend-resistant for moving sections, coarser or solid wire is stiffer and suits fixed runs. The insulation sets the temperature and abrasion class, so specified wire types typically differ by vehicle zone (per the wire specification).

Beyond the conductor there are three supporting roles: terminals make the electrical transition into the connector, and crimp quality is the reliability root of the "wire-to-terminal" interface; sheathing provides mechanical protection and water resistance; clips, straps and brackets hold the route. The latter two do not conduct, yet they decide whether a harness chafes, rattles or works loose over its life; suppliers pre-assemble these parts into a harness so the assembly line only mounts, fixes and mates them.

#### What it does
The physical path of energy (supply and ground return for every consumer), the physical path of signals (sensor to controller, controller to actuator), and a skeleton constraint on vehicle packaging (harness routes in turn constrain controller placement).

These three map to three capabilities: supply capability (the furthest consumer still meets its minimum operating voltage at rated current), signal capability (the sensor's small signal reaches the controller with adequate signal-to-noise ratio), and assembly capability (connecting hundreds of parts into a manufacturable vehicle at takt). The harness is also the vehicle's "physical traceability layer" — following the circuit diagram tells you which segment participates, which is why harness drawings underpin diagnostics. Its boundary is clear too: the harness only "connects", it does not "protect" — short-circuit protection lives in fuses and power distribution (see [[power-distribution]]), and return quality lives in grounding (see [[grounding-design]]).

#### Section selection: current capacity, drop and temperature rise
A section must satisfy three criteria at once: long-term temperature rise stays within the insulation's allowed value; the drop to the furthest load stays within budget; mechanical strength survives crimping and vibration. Signal lines therefore have a minimum-section convention, typically 0.35–0.5 mm² (per the wire specification and design rules).

Current capacity must be derated, never taken straight from a single-wire rating: the more conductors in a bundle the worse the cooling, the higher the ambient temperature the lower the allowed current, and pulsed versus continuous current are computed separately. The usual order is to fix protection first (see [[power-distribution]]) and then keep the conductor's long-term capacity above the protection value — a short circuit should blow the fuse, not the wire.

Drop is a loop budget, not a single-wire parameter: distribution, conductor, connectors and ground return each eat some voltage; the budget is allocated per loop and then converted back into section and allowed length. For a sense of scale: a 2.5 mm² copper conductor, 5 m one-way, 20 A gives about 34 mΩ and roughly 0.68 V one-way drop (calculated value, excluding ground return and connector drop) — for long high-current loops, thickening alone is not the answer; shortening the path or raising system voltage is often more effective (HV belongs to [[hv-safety-discharge]]).

Temperature rise is Joule heating minus heat dissipation: double the current and heat quadruples; insulation ageing accumulates with temperature and time, so a loop running near its ceiling has a shorter life than one with margin.

#### Path planning: heat, motion and EMC zones
Heat: harnesses near the engine bay, exhaust and motors must pick temperature class by distance, add heat shielding or reroute to cooler zones; insulation cooked long-term hardens and cracks, and the failures often surface years later in a cluster (see [[mission-profile]]).

Motion: doors, liftgates, seats and steering need flex-rated wire, bend radii must not be too tight, and service loops should absorb movement instead of taut routing; the typical failure of repeated flexing is strand breakage — still conducting at first, contact degrading only at certain positions, harder to find than a clean open (see [[vibration-fatigue]]).

EMC and mechanics: power and small-signal lines are bundled and routed separately, crossing at right angles rather than running parallel for long stretches where needed; differential signals are twisted or shielded per protocol (see [[can-bus]], [[shielding-design]], [[emi-emissions]]). Routes avoid sharp edges and relative-motion interfaces, with grommets at pass-throughs; fixing points too sparse let the harness swing, too dense raise labour, and poor service access raises mis-mate rates (see [[ee-packaging]]).

#### Key metrics or failure modes
Four anchors: voltage drop and loss (long-distance high-current drop — the physical ceiling of supply quality), temperature rise (heating from undersized sections or hot routes), vibration abrasion (chafing at body fixing points — a short-circuit hazard), connector reliability (corrosion and contact-resistance drift). Typical failure scene: a harness through a sharp edge without sleeving — "vibration abrades the insulation, intermittent ground short" whose symptoms come and go with vibration; diagnose by walking the path visually plus per-segment insulation testing.

All four anchors can be turned into criteria: drop asks whether the furthest load holds its terminal voltage within budget at rated current; temperature rise compares terminal and conductor rise at full load; abrasion looks at sheath integrity and rub marks at fixing points; connectors look at contact-resistance drift and sealing state (see [[connector-technology]]).

Harness failures are usually a gradual chain: sheath thins → insulation damaged → moisture ingress → intermittent ground short; or crimp degrades → contact resistance rises → terminal temperature climbs. The hard part is not the repair but the locating — any point along the path may be the cause, and symptoms vary with vibration, temperature and humidity.

The usual diagnosis order: first confirm intermittency and correlation (vibration, rain, warm engine), then unmate connectors and test continuity and insulation loop by loop, and finally walk the path with visual checks and per-segment insulation measurement; do not start by swapping sensors or controllers. Repair must chase the root cause — restore the sleeving and re-fix the route, otherwise the same spot will chafe again; missed or half-mated plugs from assembly are caught by keying, locking and end-of-line continuity tests (see [[functional-eol-test]]).

#### Key parameters and typical magnitudes
Conductor length and weight: a passenger car's harness commonly runs several kilometres of conductor and weighs tens of kilograms (industry convention, varies widely with model and counting method, indicative); it is one of the largest single physical costs of vehicle electronics, with copper price and assembly labour both going straight into cost.

Loops and connectors: a car has thousands of circuits and hundreds of connectors (indicative); every connector is an interface that must be validated, and "reducing connector count" is itself reliability engineering.

Voltage and section: the low-voltage system is still predominantly 12 V (industry convention, see [[power-budget]]); signal sections typically start at 0.35–0.5 mm², supply and power lines from 0.75 mm² up to tens of mm² (typical magnitudes); HV loops follow a separate rule set designed around several hundred volts (see [[hv-safety-discharge]]). Validation follows the mission profile across temperature, damp heat, salt spray, vibration and mating durability (see [[reliability-testing]]), with levels per the vehicle technical specification.

#### When not to use it
"Reducing" the harness is more fundamental than "designing it well" — zonal architecture (see [[zonal-architecture]]), wireless substitution (keys, sensing) and integration (see [[edrive-integration]]) all cut the harness at the source; only for what must exist does fine design come into play.

First lever: bus multiplexing — turning "one wire per function" into "many nodes sharing a bus", signals travelling on two wires instead of dozens, the main reason functions exploded over the past two decades without harnesses growing proportionally (see [[invehicle-network-overview]], [[can-bus]], [[lin-bus]]).

Second lever: zoning — I/O terminates at nearby zonal controllers, so body-length runs become short in-zone runs and the backbone keeps only a few high-speed networks (see [[zonal-architecture]], [[zonal-controller]]); most of the weight saving usually comes from here. Third lever: wireless and integration — keys, TPMS and some sensing go wireless (see [[uwb]], [[bt-wifi]]), and controller-actuator integration removes cross-part harnesses (see [[edrive-integration]]). But harness reduction has limits: safety-critical loops cannot trade away redundancy, and wireless cannot replace wired links under strong interference or hard real-time needs (see [[fail-operational]], [[redundancy-architecture]]).

#### Scope: what this card covers
This card covers the harness as a physical assembly: the three design dimensions, failure modes and the manufacturing chain. Connector internals, terminal plating and crimp criteria belong to [[connector-technology]]; the section and drop budget method belongs to [[power-budget]].

Distribution and grounding belong to [[power-distribution]] and [[grounding-design]]; the side where harness routing is constrained by controller placement belongs to [[ee-packaging]]; cutting harnesses at the architecture level belongs to [[zonal-architecture]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Harness three dimensions: cross-section (current capacity and drop), path planning (heat avoidance and zoning), connector selection (fool-proofing and sealing); the harness routed along the body skeleton, with vibration abrasion and connector corrosion as the two failures">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Harness: path + section + connection trinity</text>
  <path d="M 50 60 q 80 -30 150 -10 q 80 20 140 60" fill="none" stroke="var(--brand)" stroke-width="3" opacity="0.5"/>
  <path d="M 50 80 q 80 -20 150 0 q 80 20 140 50" fill="none" stroke="var(--gray-4)" stroke-width="3" opacity="0.5"/>
  <text x="60" y="52" font-size="12" fill="var(--text-2)">power bundle (thick)</text>
  <text x="230" y="60" font-size="12" fill="var(--text-2)">signal bundle (fine)</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="36" y="130" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="91" y="148" text-anchor="middle">① section</text>
    <text font-size="12" x="91" y="162" text-anchor="middle">capacity · drop</text>
    <rect x="150" y="130" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="205" y="148" text-anchor="middle">② path</text>
    <text font-size="12" x="205" y="162" text-anchor="middle">heat avoid · zoning</text>
    <rect x="264" y="130" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="148" text-anchor="middle">③ connectors</text>
    <text font-size="12" x="323" y="162" text-anchor="middle">fool-proof · seal</text>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="184" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="161.7" y="201" text-anchor="middle">failure: vibration abrasion → intermittent shorts</text>
    <rect x="214" y="184" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="271.3" y="187" text-anchor="middle">more fundamental: cut harness at source</text>
  </g>
</svg>
```

### 一句话
The harness is the "path + section + connection" trinity — the cost and weight heavyweight of vehicle electronics; more fundamental than designing it well is cutting it at the source.

### 使用场景
**什么时候用**
- Harness architecture and weight-reduction planning for new platforms
- Tracing intermittent short/open faults along paths
- Evaluating zonal benefits (the harness is the main gain)
- Harness drawing reviews: sections, routes, connectors and fixing points

**什么时候不用**
- Single-conductor EM calculations — EMC topic (see [[common-differential-mode]])
- Connector internals — see [[connector-technology]]
- Distribution protection and fuse selection — see [[power-distribution]]

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: The harness is hardware landing's largest single item

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Harness versus cable**：a cable is a single conductor (component); a harness is the vehicle-path assembly (system) — component versus system.
- vs **Harness design versus topology design**：topology decides "who connects to whom" (logic); the harness decides "how it physically connects" (entity) — topology first, harness second.
- vs **Abrasion versus corrosion**：abrasion is mechanical damage (path problem); corrosion is environmental (sealing/material) — different sources, different remedies.
- vs **Derating versus upsizing**：upsizing is only a means; first derate for bundle size, temperature and duty cycle to judge "enough", then decide whether to upsize — the criterion comes before the tool.

### 选择题
A car shows "rain-correlated intermittent short-circuit alarms, fine in dry weather"; trace points to a harness segment. The likeliest failure mechanism?
- A. Undersized conductor
- B. Harness through a sharp edge without sleeving — vibration abrades insulation, water bridges to ground
- C. Wrong connector type
- D. Overvoltage
答案: B
解析: "Rain-correlated + intermittent" points at insulation breach bridged by water — abrasion from unprotected sharp edges; an undersized section (A) presents as heating, not rain correlation.

### 接下来学什么
- [[connector-technology]] —— the connectors at both harness ends
- [[power-budget]] —— the drop basis for section choice
- [[zonal-architecture]] —— the architecture that cuts harnesses at source
- [[grounding-design]] —— the ground-return share of voltage drop

### 来源
- Vehicle harness design textbook (name reference)
- Harness weight-reduction industry data (as of 2026, name reference)
