## 504. Zonal Controller

- id: `zonal-controller`
- 主题: `t5`

### 你可能会说

> Domains split by function — how does the harness shrink? Move the controller to where the function lives?

### 是什么
A zonal controller (computing nodes divided by physical position — front-left, front-right, rear-left, rear-right, each accessing its zone's sensors and actuators nearby, with central compute hosting the applications) is centralization's "spatial dimension". It exists because after functional domains concentrate compute, harnesses still cross the whole car to reach sensors and actuators; zonal placement brings "wires near loads", cutting harness length and weight substantially.

It is the middle tier of the three-layer stack: central compute above, local I/O and in-zone buses below; most designs also make it the zone's smart power distributor and gateway (see [[zonal-architecture]]).

### 别名
Zonal controller、Zone control unit、Zonal control unit (ZCU)、Zonal gateway

### 正文分点
#### Principle
Three duties: near I/O access (the zone's sensors/actuators plug into the nearest zonal controller — harnesses go from "cross-vehicle" to "within-zone"), power distribution sunk (the zonal unit handles local distribution and protection, see [[power-distribution]]), and data aggregation (zone data flows to central compute over a backbone, usually Ethernet). Application and I/O decouple: applications run centrally, I/O is proxied by the zone — the essential difference from domain control.

Why harnesses can shrink comes down to a length ledger: in distributed or domain-centralized architectures most endpoints must run wires to a handful of central boxes, and a wire's length is roughly the endpoint-to-central-box distance; the more endpoints and the longer the car, the more total length grows as "endpoint count × average distance". Zonal placement lets endpoints reach the nearest local box first, leaving only a few backbones to cross the vehicle. Total length goes from "sum to the centre" to "sum to the nearest node + backbone" — weight saving is only the visible result; what is saved is copper, terminals and assembly hours.

A signal's full path: sensor → zonal hardwire or local bus → the zonal controller's sampling and drive → backbone Ethernet → central application → back the same way to the actuator. Two harness segments plus a protocol conversion sit in that path; closed-loop functions (chassis, steering) must budget round-trip latency and jitter rather than just "is the bandwidth enough" (see [[tsn]], [[signal-integrity]]). For latency-critical or safety-critical functions, a common practice is to keep a local loop or a hardwired backup inside the zone (industry-practice framing, indicative).

#### Internal make-up and interfaces
A zonal controller is still an ECU at heart; only the I/O, communication and power share is far larger: processor (commonly a safety MCU with lockstep cores, see [[automotive-mcu]]) + power conditioning (see [[pmic]]) + communication (multi-port automotive Ethernet switch plus several CAN and LIN channels, see [[automotive-ethernet]], [[can-fd]], [[lin-bus]]) + drive and sampling (high-side and low-side smart switches, H-bridges, sampling) + housing and connectors (sealing, thermal path and vehicle attachment, see [[connector-technology]]). The difference is not "whether there is a processor" but that one box must manage hundreds of I/O channels and hundreds of amps.

Software duties are fairly fixed too: I/O abstraction and signal conditioning (see [[signal-conditioning]]), local-bus gateway and routing (see [[gateway]]), diagnostic services and routing proxy (see [[uds-diagnostics]], [[doip]]), flash proxy (central downloads, zone executes, see [[bootloader]], [[ota-update]]), network management and wake-up (see [[network-management]]), secure boot (see [[automotive-cybersecurity]]). These duties need determinism and commonly run on AUTOSAR Classic (see [[autosar-cp]]).

#### How zones are drawn
Zones are drawn by physical structure, not by function: start from the body and harness branch topology (doors, tailgate, front compartment, floor), then check assembly stations, environment (water, temperature) and whether I/O counts balance. Four zones (front-left, front-right, rear-left, rear-right) are common; five to six, or front/middle/rear thirds, also occur (typical magnitude, varies widely by vehicle). Cross-zone functions need a separate pass: if a sensor and an actuator sit in different zones, availability depends on both zones and the backbone. Once fixed, zone layout is expensive to change — review it at platform concept stage together with packaging, harness and assembly engineering (engineering-practice framing, indicative).

#### Sinking power distribution
Traditional distribution sits in one fuse and relay box: each circuit runs a long wire to its load, fuses act once, relays have a life, and faults mostly surface as a blown fuse. Zonal placement moves distribution next to the loads: smart high-side switches (often called eFuses or smart power switches) replace fuses and relays; each channel can measure current, shut down and reset in software, and report open-, short- and over-current diagnostics — "a blown fuse needs replacing" becomes "reset in software and re-evaluate" (see [[power-distribution]]).

Hard constraints follow: switching losses and heat concentrate in the box; per-channel current runs from a few amps to tens of amps and a whole box can reach about a hundred amps (typical magnitude, per project distribution specification), so cooling area must be sized too. In sleep every switch draws quiescent current and zonal boxes often must be held to the milliamp range (design-target framing, indicative). And "fail-shorted" must be guarded — a blown-through switch leaves its load uncontrollable (see [[safety-mechanisms]]). Implementations go two ways: distribution built into the zonal box, or a separate distribution box retained while the zonal unit only does I/O and gateway — "zonal" does not mean "distribution must move into the box".

#### What it does
Harness simplification (published figures show substantial weight reduction — the industry direction as of 2026), near diagnostics and firmware (zone actuators proxied for flash and diagnostics), load management (intelligent allocation and fusing of zone power).

Harness simplification is more than "shorter": fewer connectors and branch points, harnesses buildable as "zone modules" installed as one piece at the assembly station (less assembly time and mis-assembly, see [[wiring-harness]]), and service by zone rather than opening the whole car. But harnesses do not disappear — backbones, power feeds and safety backup wires remain; what goes is the cross-vehicle signal wire, not all of the copper.

Diagnostic and flash proxying is often underestimated: central compute only needs to know a few zonal boxes to reach every ECU in a zone, so diagnostic routing, DTC aggregation and OTA distribution lose a layer of fragmentation (see [[uds-diagnostics]], [[ota-update]]). The price is that the proxy chain becomes a single point: if the box sleeps or the link drops, zone nodes can neither be flashed nor report diagnostics — the proxy chain must be designed as a single point to protect.

#### Key metrics or failure modes
Four anchors: I/O density (how many input/output channels per zonal unit), real-time behavior (round-trip from zone I/O to central applications — closed loops must be evaluated), zonal failure domain (one zonal unit down affects which slice of functions — a spatial failure boundary), backbone bandwidth (aggregated zone-to-central traffic). Typical failure scene: a zonal controller fault kills "multiple functions of one physical area at once" — the failure domain turns from "functional" to "spatial", a new architecture-review subject.

Read the metrics with magnitude (typical magnitude, per project documentation): I/O density counts "channels per box", and body boxes commonly carry tens to about a hundred; the backbone runs 100 Mbps to gigabit automotive Ethernet with headroom on aggregated traffic; round-trip latency from zone I/O to central applications is in the millisecond range. These figures decide whether "the box is big enough and the link holds".

Failures map by space: whole box fails → all zone functions lost; backbone link fails → central and all zones disconnected (a common-cause failure, the hardest to cover); zone power lost → the zone goes dark; smart switch fail-shorted → one load cannot be turned off; connector water ingress → intermittent zone I/O faults; flash failure → the box is bricked. Versus domain control: a domain failure is "one slice of functions slows or stops", a zone failure is "one slice of the car's space stops altogether" — safety analysis shifts from functional to spatial boundaries (see [[asil-functional-safety]], [[fmea-fta]]). Countermeasures: a redundant backbone ring, dual power feeds and cross-zone redundancy (see [[tsn]], [[redundancy-architecture]], [[fail-operational]]).

#### Failure chains and troubleshooting
A typical failure chain: connector water ingress after a wash or wading → multiple zone I/O channels misbehave at once → the reports read "several unrelated functions failed" → judged by function alone this looks like several independent faults, but they share one spatial cause. Another: micro-motion corrosion at a power terminal → contact resistance rises → the box under-voltage resets → zone functions fail intermittently. That is what makes spatial failures confusing: symptoms scatter by function, root cause concentrates by position. Troubleshoot "common first, individual after": confirm whether the zone's anomalies appear together, then check local buses and hardwire circuits, then DTCs and switch states, and only last suspect a single actuator (see [[field-failure-analysis]]).

#### When not to use it
Vehicles with scattered functions and no zone-aggregation benefit (retrofit exceeds harness savings); safety functions sensitive to "spatial failure domains" — the spatial-versus-functional isolation trade follows safety analysis (see [[asil-functional-safety]]).

A few more cases to be careful with: entry vehicles (few I/O channels, already short harnesses — the box does not amortize); zones with too low I/O density (a box managing only a few channels just adds a failure point); when suppliers and tooling are not mature, a transitional "domain control + partial zoning" is steadier (industry-landing framing, indicative). Conversely the ledger turns positive when functions are many, harnesses are long, cross-vehicle signals are many and the platform is reused — three accounts decide it: harness saved, box and validation added, redundancy for the larger failure domain spent (see [[architecture-evolution]]).

#### Boundaries
This card covers the zonal node itself only: why it exists, what it is made of, how zones and distribution sink, how to read metrics and failures, and when not to use it. Adjacent topics: architecture evolution and overall shape go to [[zonal-architecture]], [[architecture-evolution]], [[eea-overview]]; domain split to [[domain-controller]], [[domain-centralized-arch]]; harness and connectors to [[wiring-harness]], [[connector-technology]]; distribution, grounding and power to [[power-distribution]], [[grounding-design]], [[power-budget]]; gateway, protocols and networks to [[gateway]], [[someip]], [[doip]], [[automotive-ethernet]], [[ethernet-phy]], [[tsn]], [[signal-integrity]]; redundancy and fail-operational to [[redundancy-architecture]], [[fail-operational]]; functional safety to [[asil-functional-safety]], [[safety-mechanisms]], [[fmea-fta]]; software platforms to [[autosar-cp]], [[autosar-ap]], [[rte-swc]]; the vehicle-level view to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Zonal architecture: four zonal controllers at the body corners accessing local I/O, a backbone Ethernet linking them to central compute hosting applications, I/O and application decoupled, spatial failure domains annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Zonal: bringing compute to the function's side</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="40" y="60" width="80" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="80" y="81" text-anchor="middle">zone front-left</text>
    <rect x="280" y="60" width="80" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="320" y="81" text-anchor="middle">zone front-right</text>
    <rect x="40" y="150" width="80" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="80" y="171" text-anchor="middle">zone rear-left</text>
    <rect x="280" y="150" width="80" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="320" y="171" text-anchor="middle">zone rear-right</text>
  </g>
  <rect x="160" y="100" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="200" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">central compute</text>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">hosts applications</text>
  <g stroke="var(--gray-4)">
    <path d="M 120 80 q 40 20 40 42"/>
    <path d="M 280 80 q -40 20 -40 42"/>
    <path d="M 120 164 q 40 -20 40 -20"/>
    <path d="M 280 164 q -40 -20 -40 -20"/>
  </g>
  <text x="200" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">backbone Ethernet</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="200" width="170" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="214" text-anchor="middle">wires near loads → weight down</text>
    <rect x="210" y="200" width="160" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="281.2" y="200" text-anchor="middle">failure domain: functional → spatial</text>
  </g>
</svg>
```

### 一句话
Zonal controllers move compute next to the function — harnesses shorten toward the load, failure domains turn from "functional" to "spatial", and I/O decouples from application completely.

### 使用场景
**什么时候用**
- New platforms optimizing harness weight and placement
- Zone layout and harness modularization reviews
- Proxied diagnostics and flashing of zone actuators
- Redundancy and degradation design against spatial failure domains

**什么时候不用**
- Vehicles without zone-aggregation benefit
- Safety functions sensitive to spatial failure domains
- Entry models with low I/O density
- Retrofit of an existing distributed platform as-is

### 主线位置
当前: 1
标题: Vehicle software stack: hardware to service
说明: The zonal controller is centralization's spatial dimension — I/O near, applications central

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Domain controller**：domains divide by function (ADAS/cockpit, see [[domain-controller]]); zonals divide by position (front-left/rear-right) — orthogonal centralization dimensions, combinable.
- vs **Zonal unit versus fuse box**：the zonal unit includes intelligent distribution (software policy); a traditional fuse box is a fuse collection — "smart distribution" is part of zonal, not all of it.
- vs **Spatial versus functional failure domains**：zonal failures follow space (a corner's functions all down), domain failures follow function — the safety-analysis object changes.
- vs **Zonal controller versus central compute**：central compute hosts the applications and the compute power; a zone only does local I/O, distribution and forwarding — pushing applications back into the zone returns to a distributed design; a gateway is just one communication role of the zone (see [[gateway]]).

### 选择题
Under a zonal architecture, "the rear-left zonal controller fails". The affected scope is?
- A. All vehicle functions
- B. The functions carried by rear-left sensors and actuators — the failure domain turns from functional to spatial
- C. Only ADAS functions
- D. Only communication functions
答案: B
解析: A zonal controller's failure domain is spatial — every function carried by its local I/O goes down together; precisely the new architecture-review subject and the changed object of safety analysis.

### 接下来学什么
- [[domain-controller]] —— centralization's functional dimension
- [[power-distribution]] —— the sunk zone power supply
- [[redundancy-architecture]] —— redundancy against spatial failure domains

### 来源
- Zonal architecture white paper (as of 2026, name reference)
- Harness weight reduction industry analysis (name reference)
- AUTOSAR Classic Platform specification (name reference)