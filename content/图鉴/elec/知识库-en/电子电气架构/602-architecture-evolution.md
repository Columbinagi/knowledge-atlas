## 602. Architecture Evolution

- id: `architecture-evolution`
- 主题: `t6`

### 你可能会说

> From "one function one ECU" to "central compute" — what does each stop on this route look like?

### 是什么
Architecture evolution (the generational route of the E/E architecture from distributed to domain-centralized to zonal-plus-central compute) is vehicle electronics' "history and future map". It exists because every architecture generation has its own applicable scenarios and costs; the route answers "which generation are we on, where next, how fast". It does not draw any single generation's topology (that belongs to [[domain-centralized-arch]], [[zonal-architecture]]); it only gives the coordinates of generational position and rhythm.

### 别名
E/E architecture evolution、Architecture generations、Distributed to centralized、Topology evolution、Architecture centralization

### 正文分点
#### Principle
The three-generation logic: distributed (~100 ECUs, CAN networks, one function per controller — simple and reliable but fragmented harnesses and versions) → domain-centralized (five domains plus gateway, compute converged by function — versions converge but harnesses still cross the car) → zonal plus central (position-based zonal controllers plus central compute plus Ethernet backbone — minimal harness but the hardest safety design). Three costs drive it: harness cost (centralize to save), software cost (reuse after convergence), failure-coupling cost (harder when centralized). As of 2026 the industry walks the "domain-centralized to zonal" transition band.

The three generations are actually answering one question — shorter wires, less software, smaller failure impact — but the three ledgers move out of step: more functions make the harness dearer, more controllers make versions more fragmented, and concentrating compute widens the failure impact. So each generation only settles "the most expensive ledger of the moment": distributed spends a hundred-plus ECUs for simple development, domain-centralization pays with domain controllers for version convergence, zonality spends partitioning for harness and assembly; and x-by-wire chassis releases the mechanical coupling, which also lets zonality land earlier on electric vehicles.

#### Why "three generations" rather than a straight line
"Three generations" is a simplifying convention. The industry also commonly uses a finer six-stage split (an indicative division; reports cut it differently): modular (one function, one ECU) → integration (several functions, one ECU) → centralization (domain controllers appear) → domain fusion (cross-domain central compute) → zonality (position-based partitioning) → vehicle-cloud computing (vehicle-cloud cooperation). The two conventions do not conflict: the three generations divide the route into three steps by "how compute and I/O are organized", while the six stages cut the transitions finer; align the convention before comparing reports, do not mix them.

Nor is evolution a one-way line of "centralizing to the end": it is three opposed moves stacked. Compute moves up (applications into domain controllers and central compute), I/O moves down (sensors and actuators connect nearby into zonal controllers), and the safety closed loop moves down (fail-operational logic for airbags, braking and parts of driver assistance must stay local). A zonal platform therefore still has distributed nodes — smart sensors and actuators carry their own bus interfaces and local decisions; "centralized" refers to decisions and compute, not to stuffing every node into one box. Treating centralization as "eliminating distribution" is the most common misconception.

#### Key parameters and typical magnitudes
Generational scales can be pinned to four measurable quantities: controller count, harness size, bus bandwidth and the number of software objects.

Controller count: distributed platforms commonly carry dozens to over a hundred ECUs (industry convention, wide variation with model configuration, indicative); domain-centralization converges to a few dozen; zonal plus central reaches the order of ten (indicative). The drop does not mean fewer functions — functions are merged into fewer hosts.

Harness size: a passenger car's wiring commonly runs to several kilometers of total length and tens of kilograms in mass (industry convention, indicative), with hundreds of connectors. The harness is one of the few parts whose cost and weight rise almost linearly with function count — this is where centralization earns its money and why zonality shortens the wires (see [[wiring-harness]]).

Bus bandwidth: control segments commonly run classic CAN at the 500 kbit/s class, CAN FD at a few Mbit/s, automotive Ethernet from 100 Mbit/s to the gigabit class (common industry configurations, indicative). The jump is forced by sensor data: the raw data rate of multiple cameras and radars adds up to the Gbit/s class (order-of-magnitude estimate, indicative), which CAN-class buses cannot schedule, so the backbone has to move to Ethernet and use TSN for time determinism (see [[tsn]]).

Software objects: distributed means one software image per ECU, so OTA faces over a hundred targets; centralization converges software onto a few platforms (see [[autosar-cp]], [[autosar-ap]]) and the validation matrix shrinks with it (see [[ota-update]]).

#### What it does
A "generational coordinate" for architecture decisions: which generation a new platform stands on, which distributed nodes remain, which functions centralize first. The pace is set jointly by vehicle-model cycles and safety analysis — faster is not better.

There are three concrete uses. First, positioning: given a new platform's topology drawing, say where it sits among the three generations and why it stopped there. Second, sequencing: when a dozen functions are to be centralized, which goes first? The criterion is "software-reuse benefit ÷ safety-validation cost" — cockpit and driver assistance, which iterate fast and reuse heavily, go first; braking, steering and airbags wait until safety analysis and redundancy schemes mature (see [[asil-functional-safety]]). Third, negotiation: translate "our proposal is more advanced" into "which ledger is saved, which ledger is paid".

#### Migration path and process window
An architecture change is platform-level engineering, rarely a "one-step jump to the destination"; the typical route is "intermediate stop plus dual-track period".

Step one is domain-centralization (see [[domain-centralized-arch]]): functions within a domain merge into domain controllers, gaining software-platform convergence and fewer OTA targets, at the cost of re-siting controllers and porting software; there is almost no harness benefit, but the risk is lowest and the organizational shock smallest. Step two pilots zonality on the model or zone with the highest harness pressure (see [[zonal-architecture]]): change one zone only (the front compartment, say) to validate zonal controllers, the Ethernet backbone and pushed-down power distribution, instead of rolling out across the whole vehicle. Step three is the dual-track period: old and new architectures coexist for one to two model years, the gateway does protocol conversion (see [[gateway]]) and the signal matrix keeps two definitions (see [[dbc-signal-matrix]]) — the hardest part of change management. Step four switches the whole platform, closing HIL coverage, fault injection and OTA rollback at the same time (see [[hil-testing]]).

The process window is set by three things: supplier shelf life (are there volume parts and volume quotations yet), team software capability (engineering experience with AUTOSAR and SOA — hardware can be bought, software capability cannot), and validation resources (the number of failure combinations grows, so benches and scenario libraries must be prepared a year ahead). If any is missing, stay at the intermediate stop — stopping at domain-centralization is not failure, it is waiting for the window.

#### Key metrics or failure modes
Four anchors for judging an evolution plan: migration cost (engineering effort and risk per step), realized benefits (the actual harness/software/compute savings), failure-domain change (the safety-analysis burden after centralization) and ecosystem dependence (how zonality restructures the supplier landscape). Typical failure scene: "evolving for evolution's sake" — forcing a generational jump before the benefits are real; evolution is an economic decision, not a technology race.

Four ledgers must be settled together. Migration cost includes harness and placement redesign (see [[ee-packaging]]), EMC and signal-integrity re-validation (see [[signal-integrity]]), supplier re-sourcing and line retooling, and maintaining two software sets during the dual-track period. Benefits must be counted over the platform's whole lifecycle: can the money saved on harness, assembly hours and version maintenance come back before the changeover investment is amortized? Failure domains must be itemized: which functions lose their independent failure boundary after centralization, and which redundancy and degradation they need (see [[fail-operational]], [[redundancy-architecture]]). Ecosystem dependence is the most underestimated: with I/O and power distribution concentrated in a few suppliers, the bargaining structure and stocking strategy both change.

At project level there are five typical failure modes: evolving for evolution's sake (the benefits are still slide numbers but the changeover is forced); over-centralization (thermal, packaging and single-point-failure problems explode together); hardware centralized but software not (the box changed, software is still one version per function); the harness-weight mirage (counting wires but not the backbone and connectors, so figures on different bases cannot be compared across cars); supplier lock-in (only one vendor can supply the chip and software platform). They share one root: treating an architecture change as a technology selection instead of economic and organizational engineering.

#### When not to use it
Forcing "go zonal" onto a mature, stable, profitable distributed platform — the retrofit risk exceeds the benefit; the route must match the product rhythm.

Three more situations should not move either: the model has only one or two model years left (the amortization window is too short); the team has no functional-safety and redundancy experience (zonality presupposes fail-operational design capability, see [[fail-operational]]); zonal and domain controllers are not yet on the volume shelf. Conversely, when should it move? Harness cost or weight pressing against packaging limits, OTA and version maintenance becoming a major cost item, and new-function compute having nowhere to land on distributed nodes — when two of the three appear, the benefit curve starts to bend up.

Boundary: this card covers only the generational route, its drivers and the migration pace. The forms of each generation belong to [[domain-centralized-arch]] and [[zonal-architecture]]; harness, power distribution, network and placement to [[wiring-harness]], [[power-distribution]], [[network-topology-design]] and [[ee-packaging]]; service-orientation, software-defined vehicles, failures and redundancy to [[soa]], [[sdv-architecture]], [[fail-operational]] and [[redundancy-architecture]]; functional safety to [[asil-functional-safety]]; vehicle product rhythm to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-generation evolution: distributed (~100 ECUs, CAN, function-independent) → domain-centralized (five domains plus gateway) → zonal plus central (position zones, central compute, Ethernet backbone), with three cost drivers and the 2026 transition band marked">
  <text x="200" y="15" font-size="12" fill="var(--text-2)" text-anchor="middle">Three generations: each stop has its sweet spot and price</text>
  <rect x="4" y="24" width="106" height="78" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="57" y="46" font-size="12" fill="var(--text-2)" text-anchor="middle">distributed</text>
  <text x="57" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">~100 ECUs · CAN</text>
  <text x="57" y="74" font-size="12" fill="var(--text-2)" text-anchor="middle">simple ·</text>
  <text x="57" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">fragmented</text>
  <rect x="136" y="24" width="124" height="78" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="198" y="38" font-size="12" fill="var(--text-2)" text-anchor="middle">domain-central</text>
  <text x="198" y="52" font-size="12" fill="var(--text-2)" text-anchor="middle">five domains</text>
  <text x="198" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">+ gateway</text>
  <text x="198" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">versions converge ·</text>
  <text x="198" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">harness spans</text>
  <rect x="288" y="24" width="104" height="78" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="340" y="38" font-size="12" fill="var(--text-2)" text-anchor="middle">zonal + central</text>
  <text x="340" y="52" font-size="12" fill="var(--text-2)" text-anchor="middle">four zones</text>
  <text x="340" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">+ central</text>
  <text x="340" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">least harness ·</text>
  <text x="340" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">hardest safety</text>
  <path d="M 110 63 h 26 M 260 63 h 26" stroke="var(--gray-4)"/>
  <line x1="40" y1="132" x2="360" y2="132" stroke="var(--gray-4)"/>
  <circle cx="230" cy="132" r="6" fill="var(--brand)"/>
  <text x="230" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">2026 mainstream: transition band</text>
  <rect x="4" y="160" width="124" height="50" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="66" y="175" font-size="12" fill="var(--text-2)" text-anchor="middle">drivers: harness ·</text>
  <text x="66" y="189" font-size="12" fill="var(--text-2)" text-anchor="middle">software reuse ·</text>
  <text x="66" y="203" font-size="12" fill="var(--text-2)" text-anchor="middle">failure coupling</text>
  <rect x="136" y="160" width="152" height="50" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="212" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">evolution is economic,</text>
  <text x="212" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">not a race</text>
</svg>
```

### 一句话
Three generations of evolution are driven by harness, software-reuse and failure-coupling costs — 2026 walks the domain-to-zonal transition band, and the pace must match product and economics.

### 使用场景
**什么时候用**
- Generational positioning and evolution planning for new platforms
- Long-term supplier and ecosystem layout
- Arguing "should we go zonal"
- Judging "which generation a given architecture proposal stops at, and why"
- Stepwise routes and dual-track design for a platform changeover

**什么时候不用**
- Forcing a changeover on a mature distributed platform
- Technology races detached from the product rhythm
- The morphological details of one generation — go to the domain or zonal card
- Specific device selection and software implementation — their own topics

### 主线位置
当前: 2
标题: Vehicle architecture chain: function to vehicle
说明: Evolution is architecture definition's time axis — which generation we stand on

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Evolution versus generational jump**：evolution walks the route stepwise (may pause in a generation); a jump leaps to the newest — pace and risk differ completely.
- vs **Domain-centralized versus zonal**：domains converge compute by function (see [[domain-centralized-arch]]); zonals converge I/O by position (see [[zonal-architecture]]) — two successive stops on the route.
- vs **Architecture generations versus vehicle facelifts**：architecture generations span platforms (years), facelifts span model years — desynchronization is normal.
- vs **Centralization versus integration**：integration stuffs several functions into one ECU (physical merging: fewer boxes, but software may not converge); centralization converges compute and the software platform onto domain controllers or central compute (logical restructuring) — one is "fewer controllers", the other "fewer platforms".

### 选择题
A distributed platform's vehicle lifecycle has three years left; the team debates "jumping straight to zonal at the facelift". The rational judgment basis?
- A. Zonal is the most advanced — jump
- B. Migration cost, benefit realization and failure-coupling analysis — within a three-year window the engineering risk likely exceeds benefit; a domain-central intermediate stop is common
- C. Competitors did it, so must we
- D. Never evolve, stay forever
答案: B
解析: Evolution is economic — three ledgers (migration cost, benefit timing, failure-coupling burden) set the pace; jumping two generations in three years usually risks more than it earns, and "intermediate stops" are the common answer.

### 接下来学什么
- [[domain-centralized-arch]] —— the intermediate stop in detail
- [[zonal-architecture]] —— the destination stop in detail
- [[sdv-architecture]] —— the software-defined logic behind the route

### 来源
- E/E evolution industry report (as of 2026, name reference)
- Vehicle electronics platform planning material (name reference)
