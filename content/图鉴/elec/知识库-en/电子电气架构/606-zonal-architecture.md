## 606. Zonal Architecture

- id: `zonal-architecture`
- 主题: `t6`

### 你可能会说

> Zonal is billed as the "end-state" — what does it actually solve, and what new problems does it bring?

### 是什么
Zonal architecture (zonal controllers split by physical position, accessing I/O and power nearby; central compute hosting applications; an Ethernet backbone linking them) is evolution's destination stop. It exists because in the domain era the harness still crosses the whole car (wires run wherever functions live); zonalization brings "wires near loads", cutting harness length and weight substantially and fully decoupling I/O from applications: the partitioning dimension shifts from function to position, the electrical boundary aligns with the physical body — "how long a wire must be" follows where the part sits, not which domain the function belongs to.

### 别名
Zonal architecture、Zone-based architecture、Zonal plus central architecture

### 正文分点
#### Principle
Three structural changes: near I/O access (a zone's sensors and actuators connect to the nearest zonal controller — the harness goes from cross-vehicle to within-zone, see [[zonal-controller]]); power distribution sinking (the zonal controller handles local distribution and intelligent protection — fusing shifts from "physical fuses" to "software policy plus hardware execution"); applications moving up (applications centralize in central compute while zones only proxy — software and hardware decouple). The Ethernet backbone (usually with TSN) is the artery between zones and central.

Together the three are one responsibility reshuffle: the zonal controller no longer hosts applications and does only three things — sampling local sensor signals, driving commands sent down from central, and allocating local power by policy; central compute turns from "a box with I/O" into a pure compute node, invoking services so zones send and receive on its behalf. Adding or upgrading applications happens in central software, while zones and harness stay largely unchanged, so software and hardware evolve on separate tracks.

The harness mechanism sits here too: the length of a wire depends on where the function lives — function in A, sensor in B, and the wire runs from B to A; more functions mean more cross-car wires. Zonalization first gathers local nodes by position, then shares one backbone to carry aggregated traffic to central, so the trend of wire count growing with node count is cut off.

#### How zones are drawn
Zone boundaries are drawn by physical position and manufacturing boundaries, not by function. A common split divides the body into front-left, front-right, rear-left and rear-right blocks (industry convention: mainstream designs land between 3 and 6 zonal controllers, with wide variation by model and counting basis, indicative). A split must satisfy four things at once: harness — local loads should be as close to their zonal controller as possible, with few wires crossing door hinges or the tailgate opening; manufacturing — zonal controllers should sit at sub-assembly nodes that can be pre-built and pre-tested, reducing final-line connections; failure — bulky units do not belong in crash deformation zones, and critical loads need partitionable supply and signal paths; service — diagnostic ports and replaceable parts should be within easy reach.

The trade-off is density balance: packing too many actuators into one zone drives up channel count, heat and power capacity, while splitting too finely drives up controller count and backbone interfaces; zone count is balanced across harness length, controller cost and failure domains.

#### How power distribution sinks
Conventional distribution relies on fuse boxes and relays: a thick cable runs from the battery to the fuse box, which then splits into dozens of thin circuits to consumers, each needing fuse protection. Zonalization moves distribution into the zonal controller, replacing fuses and relays with smart high-side switches (commonly called eFuses or intelligent power switches in the industry) — the switch cuts on overcurrent, with response in the microsecond-to-millisecond class (industry convention, indicative), faster than a fuse, and software can set the current limit, run per-channel diagnostics, and shed or reset loads by policy (devices belong to [[power-distribution]]).

Three capabilities follow: configurable protection — one hardware set adapts to different vehicles' loads by calibration, so fusing behavior is no longer locked to a part number; observable distribution — per-channel current and switch state can be reported, locating shorts, overcurrent and opens to a specific load; manageable quiescent current — on sleep the zones can cut circuits one by one, pushing dark current to a minimum. The price is distribution going from passive to active: conduction loss and heat, switch failure, and the fallout of a wrong software policy all have to be counted.

#### Backbone and real-time behavior
Zone-to-central communication is the skeleton: inside a zone, existing buses such as CAN, CAN FD and LIN gather local nodes, while zone-to-central runs over an automotive Ethernet backbone (commonly 100 Mbit/s–1 Gbit/s class, industry convention, indicative; see [[automotive-ethernet]]). The backbone carries vehicle-wide aggregate traffic — real-time control, diagnostics, flashing and infotainment all share it — and TSN must carve bandwidth and latency into guaranteed channels: time sync, traffic shaping, priority scheduling and redundant paths each cover part of the job (see [[tsn]], [[network-topology-design]]).

Two design points are most often underestimated: first, the aggregate traffic profile — one zone looks modest, but several zones' sensing and flashing traffic stack up at central, with peaks far above averages, so bandwidth budgets must be sized at peak; second, backbone failure handling — ring protection, dual homing or degrading to zone autonomy decides whether the car can still drive when the network breaks. Real time works the same way: control-signal latency is budgeted in the millisecond class (industry convention, indicative), a cross-zone round trip eats most of it, and which loops must stay in-zone has to be fixed at the partitioning stage.

#### What it does
Proxied diagnostics and flashing for in-zone functions; fine-grained zone power management; independent evolution of software and hardware (application updates without touching I/O). Beyond that come vehicle-level gains: a shorter, lighter harness with fewer connectors and branches; the zonal controller as the zone's data hub, feeding diagnostics and predictive maintenance with finer raw data; OTA targets collapsing from dozens or hundreds of ECUs to "central plus a few zones", with version management moving from "a pile of boxes" to "one platform plus a few proxies" (see [[ota-update]]).

Boundary: this card does not cover vehicle-level harness weight-reduction ratios or generational architecture gains; any specific number would need a source with the same subject, same timing and same statistical basis, and this card adds none.

#### Key metrics or failure modes
Four anchors for evaluating zonalization: zone failure domain (what one zone's failure affects and what redundancy answers it), backbone bandwidth and latency (aggregate traffic and TSN configuration), I/O density and real time (path length of in-zone loops), and central compute's single-point nature (central down affects vehicle-wide applications — redundancy is mandatory).

Unpacked: the zone failure domain asks "if this zone loses power or network, which functions remain" — safety-related functions usually need cross-zone supply or local degradation; backbone bandwidth and latency depend on aggregate traffic and the TSN schedule, both guaranteed by configuration; I/O density and real time depend on whether loops stay in-zone, since longer paths leave thinner latency and jitter margins; the central single point asks "if central is gone, can zones still execute their pre-set policy" — and that sets the architecture's safety class.

Typical failure scene: central compute failure causes "application-level functions to fail vehicle-wide" (zone-proxied I/O alive but nothing to run) — central redundancy is zonal's safety precondition (see [[redundancy-architecture]]). Another is a broken backbone: zones lose coordination while hardwired in-zone loops still work — this minimum autonomy must be kept explicitly in the design, or zonalization degrades into "move all logic to central", a single-point architecture.

#### Failure chain and redundancy preconditions
The failure chain starts with centralization: applications concentrate in central, making it the common front end for every vehicle function, so its compute, power, clock or software failing hits the whole vehicle. Hence three safety threads: central redundancy (dual hot standby or active/standby switchover, see [[redundancy-architecture]]), power redundancy (dual-path supply for critical loads, zones able to back each other, see [[power-distribution]]) and communication redundancy (backbone ring or dual homing, see [[fail-operational]]). The three must be designed together; one alone is worth nothing — a backed-up central on a single-point backbone cannot be reached when the backbone breaks.

The zonal controller itself is the second layer: if one zone controller dies, its local I/O loses its proxy while other zones and central keep running, bounding the impact to that zone's functions — exactly the "clear failure domain" payoff. To realize it, the partitioning stage must spread safety-related loads across zones and keep cross-zone paths for critical loads; otherwise one zone's failure propagates through shared loads into many zones' failure.

The third layer is software and versions: central and zone software run on different cadences, so interface contracts and a version-compatibility matrix must be systematic, or a single OTA can produce a "new central, old zone" combination that fails.

#### When not to use it
Projects with little harness pressure and cost-sensitive retrofits (zonal gains come mainly from the harness); teams whose safety-redundancy system is not ready — do not go zonal before the central single-point risk has an answer. Two more need caution: platforms whose functions naturally cluster by domain — forcing a zone split scatters one function's signals across zones and cross-zone traffic rises instead; and organizations and supply chains not yet restructured around "zonal controller plus central compute" — zonal changes interfaces and responsibility boundaries, so swapping hardware without changing how teams work will not cash in the gains.

#### Boundary and adjacent content
This card covers only zonal's form, partitioning logic, its two supporting lines and failure domains. The zonal controller's internals belong to [[zonal-controller]]; domain-centralized forms and generational routes to [[domain-centralized-arch]], [[architecture-evolution]]; harness, connectors and packaging to [[wiring-harness]], [[connector-technology]], [[ee-packaging]]; distribution devices and protection to [[power-distribution]]; backbone protocols and scheduling to [[automotive-ethernet]], [[tsn]], [[network-topology-design]]; redundancy and fail-operational to [[redundancy-architecture]], [[fail-operational]]; service orientation and software-defined vehicles to [[soa]], [[sdv-architecture]]; OTA and flashing to [[ota-update]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Zonal plus central architecture: four zonal controllers accessing local I/O and local power distribution, an Ethernet backbone linking central compute hosting all applications, central single-point nature and redundancy precondition annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Zonal: I/O nearby, applications up</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="36" y="58" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="76" text-anchor="middle">zone 1</text>
    <text font-size="12" x="82" y="92" text-anchor="middle">I/O + power proxy</text>
    <rect x="272" y="58" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="318" y="76" text-anchor="middle">zone 2</text>
    <text font-size="12" x="318" y="92" text-anchor="middle">I/O + power proxy</text>
    <rect x="36" y="146" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="164" text-anchor="middle">zone 3</text>
    <text font-size="12" x="82" y="180" text-anchor="middle">I/O + power proxy</text>
    <rect x="272" y="146" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="318" y="164" text-anchor="middle">zone 4</text>
    <text font-size="12" x="318" y="180" text-anchor="middle">I/O + power proxy</text>
  </g>
  <rect x="150" y="100" width="100" height="50" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">central compute</text>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">all apps · redundancy required</text>
  <g stroke="var(--gray-4)">
    <path d="M 128 82 q 30 12 22 30 M 272 82 q -30 12 -22 30 M 128 162 q 30 -12 22 -24 M 272 162 q -30 -12 -22 -24"/>
  </g>
  <text x="200" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">Ethernet backbone + TSN</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="200" width="170" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="161.7" y="214" text-anchor="middle">gains: generational harness cut · SW/HW decoupled</text>
    <rect x="210" y="200" width="160" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="200" text-anchor="middle">precondition: central redundancy + backbone</text>
  </g>
</svg>
```

### 一句话
Zonal architecture completes a generational harness cut via "I/O nearby, applications up, power sunk" — priced at central compute's single-point nature and spatial failure domains, where redundancy is a precondition, not an option.

### 使用场景
**什么时候用**
- New platforms optimizing harness weight and placement
- Long-term planning for independent software and hardware evolution
- Teams with a central-redundancy system in place
- Defining the interface boundary between zonal controllers and central compute

**什么时候不用**
- Low-harness-pressure projects
- Teams without a countermeasure for the central single-point risk
- Platforms whose functions naturally cluster by domain, with weak cross-zone gains
- Organizations and supply chains not restructured for zonalization

### 主线位置
当前: 2
标题: Vehicle architecture chain: function to vehicle
说明: Zonal is architecture definition's destination-stop form

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Zonal versus domain-centralized**：zonal converges I/O and power by position with applications moved up; domain converges compute by function with I/O left at the function side (see [[domain-centralized-arch]]) — two successive stops in evolution.
- vs **Zonal controller versus "zonal gateway"**：the zonal controller includes I/O proxying and intelligent power distribution; the gateway is only one of its communication roles.
- vs **Central single point versus "total collapse"**：with central failed the zone proxies remain; how far the vehicle "collapses" depends on redundancy and degradation design, not inevitability.
- vs **Zonal controller versus fuse box**：a fuse box only distributes power and fuses; the zonal controller also proxies local I/O and aggregates communication — distribution is only one part of it.

### 选择题
On a zonal platform, the central compute unit fails. Which statement is most accurate?
- A. The whole vehicle collapses immediately and cannot move
- B. Zone-proxied I/O stays controlled while application-level functions fail — the impact depends on central redundancy and degradation design
- C. Only infotainment fails
- D. All zonal controllers fail simultaneously
答案: B
解析: Zonalization decouples applications from I/O execution — a central failure kills application-level functions while zone proxies and safety policies remain; the real impact is set by redundancy (is there a backup central) and degradation design, exactly zonal's safety design focus.

### 接下来学什么
- [[redundancy-architecture]] —— the central-redundancy countermeasure
- [[zonal-controller]] —— the zonal unit's internals
- [[power-distribution]] —— the sunk power distribution in detail

### 来源
- Zonal architecture white paper (as of 2026, name reference)
- Harness weight-reduction public data compilation (name reference)
