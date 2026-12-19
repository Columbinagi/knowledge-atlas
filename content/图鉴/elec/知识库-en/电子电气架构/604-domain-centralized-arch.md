## 604. Domain-Centralized Architecture

- id: `domain-centralized-arch`
- 主题: `t6`

### 你可能会说

> The classic "five domains plus gateway" shape — what does each domain look like inside?

### 是什么
Domain-centralized architecture (controllers divided by functional domain — powertrain, chassis, body, cockpit and ADAS, each carried by one domain controller, interconnected via gateways) is evolution's intermediate stop. It exists because after distributed fragmentation, same-domain functions need "shared compute, unified software, concentrated access"; domain centralization is the first step of "compute converging by function". What it changes is how compute and software are organized, not how I/O is physically distributed — sensors and actuators still hang under their functional domain's controller, so it is compute convergence rather than layout convergence. That is also the watershed between it and zonal architecture.

### 别名
Domain-centralized architecture、Five-domain architecture、Functional-domain architecture、Domain-controller architecture

### 正文分点
#### Why "domains" appeared
The distributed era stacked "one function, one controller": wipers, windows, seats and lighting each had a small ECU, fifty to over a hundred nodes per vehicle (industry practice, wide model-to-model variation, indicative). That was simple and reliable, but three accounts got uglier. The first is the compute account: every ECU sized its chip for its own function's peak, and those peaks rarely coincide — statistical multiplexing is wasted, and the cost of chips, boards and housings cannot be amortized. The second is the software account: a hundred controllers means a hundred software stacks and a hundred flash targets; version management and OTA face a pile of sand (see [[ota-update]]). The third is the harness and interface account: signals between functions run point-to-point across the vehicle or across segments, so wires, connectors and gateway ports grow with the function count (see [[wiring-harness]], [[connector-technology]]).
Domain centralization solves the second and first accounts first: applications of similar nature move into one high-compute controller, so compute is shared per domain, software is unified per domain, and external interfaces are consolidated per domain. It does not directly save harness — wherever the domain controller sits, functional signals still travel from sensors and actuators back to it — which is its most important difference from zonal architecture (see [[zonal-architecture]]).

#### How the five domains are drawn
"The five domains" is an industry-practice summary, not a mandatory standard: powertrain (drive, battery and charging management), chassis (braking, steering, suspension), body (lighting, windows, wipers, seats and other comfort and access functions), cockpit (instrument cluster, center display, head-up display, voice and in-cabin sensing) and ADAS (perception fusion, planning and parking). The division rests on three similarities: similar function nature, similar real-time and safety level, similar supplier ecosystem — not on component location or department.
Actual domain counts and boundaries differ by company: some merge powertrain and chassis into one "vehicle-control domain" and keep only three; some split connectivity from cockpit into six; some separate thermal management. So "five domains" is only a common map — a review must use the project's own domain list.
The most important task when dividing is to find the seams: drive-torque requests come from ADAS planning but execute in powertrain and chassis; the in-cabin camera serves cockpit perception and can double as ADAS redundancy; charging spans powertrain, body (port flap and indicator) and cockpit (status display). The fewer and the more stable the seams, the easier the division holds over time.

#### Two levels inside a domain: the domain controller decides, local nodes execute
Domain centralization does not mean "one box does everything". Under the domain controller there is usually still a layer of local small ECUs or smart actuators: window modules, seat modules, lighting drivers, pumps and valves, door locks (see [[ecu-overview]], [[smart-actuator]]). Four reasons: pins and harness — a domain controller cannot pull a hundred I/O channels into its own connector, that only moves the harness problem into the box; real-time behavior — local closed loops stay local, with short paths and low jitter; cost — a few-yuan MCU is far cheaper than a high-speed port on the controller; power — the power stage of motors and heating loads must sit near the load.
So a two-level structure forms inside the domain: the controller owns strategy, coordination and diagnostics; the local nodes own sampling, driving and protection. This looks similar to zonal architecture's "zonal controller proxies I/O", but the organizing dimension differs — local nodes in a domain still belong to functions, and wires crossing functions and positions still exist (see [[zonal-controller]]).

#### Inter-domain communication: the gateway is a delay adder
Domains exchange only necessary data, through the gateway and backbone segments (see [[gateway]], [[network-topology-design]]). A typical topology runs several CAN or CAN FD segments for powertrain, chassis and body, while cockpit, ADAS and their links to the gateway run automotive Ethernet (see [[can-fd]], [[automotive-ethernet]]).
One cross-domain interaction passes the source controller's stack, gateway routing and protocol conversion, then the target controller's stack — every hop adds queueing and conversion, and end-to-end latency is the sum of the segments. Cross-domain control signals usually get millisecond-level budgets; perception links can reach tens of milliseconds (industry practice, indicative, subject to the project's budget table).
Hence a design discipline: never split a function that can close its loop in one domain; when crossing is unavoidable, shape the interface as "batch, low-frequency, predictable" rather than high-frequency point polling. Cross-domain traffic share is therefore a metric of division quality (see [[dbc-signal-matrix]]).

#### Key parameters and typical magnitudes
Node count: distributed platforms run from dozens to over a hundred ECUs; a five-domain scheme typically converges to around five domain controllers plus dozens of local nodes (industry practice, wide model-to-model variation, indicative); OTA targets converge from one set per ECU to one set per domain.
Compute and power: ADAS domain controllers carry AI compute in the tens to hundreds of TOPS range (mainstream range as of 2026, subject to project specs, see [[automotive-soc]]); cockpit controllers are judged on CPU, graphics and multiple displays; body and chassis controllers remain MCU-led, at hundreds of MHz and a few MB on-chip (see [[automotive-mcu]]). Domain controllers draw typically tens of watts continuously; a high-compute ADAS controller can reach the hundreds of watts (indicative, see [[power-thermal-design]]).
Bandwidth and latency: control segments run at the 500 kbit/s range, CAN FD at several Mbit/s, automotive Ethernet from 100 Mbit/s to 1 Gbit/s; cross-domain control signals are often at millisecond level end to end (common industry configuration, indicative).
These numbers build magnitude intuition only; whether a division is sound ultimately depends on the project's own compute, bandwidth and latency budgets.

#### Governing cross-domain functions
The inherent tension of domain centralization is the "cross-domain function": ownership swings and interfaces churn — typically "does this function belong to ADAS or cockpit" being adjudicated repeatedly. Governance does not freeze the division; it does three things.
First, decide ownership by three questions: where the data is produced (sensor location), where the decision is made (algorithm and compute), where execution lands (actuator location) — the decision owner usually takes ownership, because it owns the interface semantics. Automated parking is the example: perception and planning in the ADAS domain, steering and braking execution in chassis, torque requests in powertrain, the three bound by a low-latency cross-domain coordination link (see [[fail-operational]]).
Second, interface abstraction: shape cross-domain interfaces as services or signal contracts, decoupling "who computes when" from "what the data looks like", and version them (see [[soa]], [[someip]]).
Third, an ownership adjudication process: new functions get an ownership decision at kickoff, cross-domain functions register a coordination owner, and changes go through impact analysis. This turns "repeated adjustment" from firefighting into a recorded evolution (see [[architecture-evolution]]).

#### Failure domains and the safety price
The domain boundary is the failure-domain boundary — the most valuable property of domain centralization, and its most expensive price. Valuable because the blast radius of a domain failure is fixed at architecture time: safety analysis, diagnostics and degradation countermeasures proceed per domain (see [[asil-functional-safety]], [[fmea-fta]]). Expensive because when a controller fails, all applications in its domain go down together, scaling the impact from "one function" to "a patch of functions".
Layer the consequences: ADAS failure removes assisted driving while chassis and powertrain stay controllable, returning the car to manual driving; cockpit failure takes down displays and infotainment, and critical cluster warnings must fall back to a redundant channel or a standalone indicator; body failure hits lighting, doors, windows and wipers, requiring a minimum-availability strategy; chassis is the most dangerous — critical braking and steering functions are usually not entrusted to a single domain controller but carried by local controllers and redundant links.
So domain centralization needs three companions: a safety island and watchdog inside the controller, independent failure domains for critical functions, and explicitly defined degradation strategies (see [[safety-mechanisms]], [[redundancy-architecture]]).

#### When not to use it
Three cases need caution. First, vehicles with dense cross-domain functions and strong real-time coupling — forcing a split manufactures cross-domain round trips, doubling latency and failure points. Second, platforms whose top goal is harness weight reduction — domain centralization does not change I/O physical distribution, so harness gains are limited; zonation fits better (see [[zonal-architecture]]). Third, safety-critical functions that need independent failure domains — foundation braking and some steering functions should not be folded into a shared controller.
Real-time closed-loop control (motor control, ignition, anti-lock braking) is extremely sensitive to determinism and jitter; routing it through "application processor plus virtualization plus network" introduces scheduling and transport jitter, so it usually stays on local MCUs (see [[automotive-mcu]]). For cost-sensitive, short-lifecycle vehicles with no update ambition, the fixed investment in a domain-controller platform does not amortize.
Boundary: this card covers only the function-domain-centralized form, its division and governance, failure domains and magnitudes; the generational route belongs to [[architecture-evolution]], the controller internals to [[domain-controller]], the zonal form to [[zonal-architecture]], the gateway to [[gateway]], and compute and chips to [[automotive-soc]]. Vehicle-product trade-offs belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Five-domain architecture: powertrain, chassis, body, cockpit and ADAS domain controllers around a gateway, in-domain function ECUs hanging beneath, cross-domain data via the gateway, in-domain I/O still function-scattered">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Domain-centralized: compute converges by function, step one</text>
  <rect x="160" y="96" width="80" height="36" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">Gateway</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="40" y="50" width="86" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="83" y="71" text-anchor="middle">powertrain</text>
    <rect x="274" y="50" width="86" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="317" y="71" text-anchor="middle">chassis</text>
    <rect x="40" y="150" width="86" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="83" y="171" text-anchor="middle">body</text>
    <rect x="274" y="150" width="86" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="317" y="171" text-anchor="middle">cockpit</text>
    <rect x="160" y="160" width="80" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="200" y="181" text-anchor="middle">ADAS</text>
  </g>
  <g stroke="var(--gray-4)">
    <path d="M 126 84 L 165 100 M 274 84 L 235 100 M 126 162 L 165 122 M 274 162 L 235 122 M 200 160 L 200 132"/>
  </g>
  <text x="200" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">cross-domain data via gateway</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="200" width="170" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="181.5" y="214" text-anchor="middle">in-domain I/O still function-scattered (the difference)</text>
    <rect x="210" y="200" width="160" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="287.8" y="200" text-anchor="middle">domain boundary = failure boundary</text>
  </g>
</svg>
```

### 一句话
Domain-centralized architecture uses "five domains plus gateway" to complete the first step of compute-by-function convergence — the domain boundary is the failure-domain boundary, but I/O has not converged by position, and cross-domain traffic still passes the gateway.

### 使用场景
**什么时候用**
- Platform selection transitioning from distributed to centralized
- Supplier-structure transition design
- Per-domain failure-domain and safety analysis
- Domain-level software platform and OTA-target convergence planning
- Ownership adjudication and interface-contract governance for cross-domain functions

**什么时候不用**
- Scenarios with densely coupled cross-domain functions
- Vehicles with urgent harness-weight needs — zonation fits better
- Folding safety-critical functions that need independent failure domains into one controller
- Real-time closed loops sensitive to jitter (motor control, ignition)
- Cost-sensitive, short-lifecycle vehicles with no update ambition

### 主线位置
当前: 2
标题: Vehicle architecture chain: function to vehicle
说明: Domain-centralized is architecture definition's intermediate-stop form

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Domain-centralized versus zonal architecture**：domain controllers converge compute by function (I/O still attaches by function), zonal controllers converge I/O by position (see [[zonal-architecture]]) — two successive stops.
- vs **Domain-centralized versus "domain controller"**：the domain controller is a component (see [[domain-controller]]); domain-centralized architecture is the "organize the vehicle in five domains" scheme — part versus drawing.
- vs **Domain boundary versus function boundary**：centralization makes the failure domain equal the domain boundary (clear), but "cross-domain functions" blur it — leave an evolution plan when dividing.
- vs **Five-domain division versus a fixed standard**：the five domains are an industry-practice summary, not a mandatory standard — domain count and boundaries vary by company and platform; review against the project's domain list.

### 选择题
A domain-centralized platform sees "cockpit/ADAS boundaries flip repeatedly with interface churn". The soundest governance?
- A. Freeze the division forever
- B. Build an evolution plan for "cross-domain functions" (interface abstraction, ownership adjudication process), accepting bounded evolution of the division
- C. Merge everything into one domain controller
- D. Remove the gateway
答案: B
解析: Cross-domain functions' ownership swings are domain-centralization's inherent tension — governance means "interface abstraction plus adjudication process", not freezing (A) or extremes (C/D).

### 接下来学什么
- [[zonal-architecture]] —— the next stop's form
- [[domain-controller]] —— the domain controller's internals
- [[gateway]] —— the inter-domain hub
- [[architecture-evolution]] —— the generational coordinate of the route

### 来源
- Domain-centralized architecture white paper (as of 2026, name reference)
- Five-domain division industry practice (name reference)