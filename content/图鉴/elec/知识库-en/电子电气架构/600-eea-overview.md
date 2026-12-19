## 600. E/E Architecture Overview

- id: `eea-overview`
- 主题: `t6`

### 你可能会说

> Chips, power, sensors, networks, software are covered — what is the blueprint that assembles them "into a car"?

### 是什么
The E/E architecture (Electrical/Electronic Architecture — the vehicle's top-level electronics design: how power is distributed, how signals flow, how compute is placed, how functions land) is the collector of this topic's predecessors. It exists because components and software can each be right while "assembling them into a vehicle" explodes harnesses, confuses failure domains and loses cost control; the architecture is the master drawing that subjects every local decision to the vehicle's logic.

### 别名
E/E architecture、Vehicle electronics topology、Vehicle electrical architecture、EEA、Vehicle E/E architecture

### 正文分点
#### Principle
The architecture answers four vehicle-level questions: power (paths and protection from the battery to every consumer, see [[power-distribution]]), communication (how segments are divided and how signals flow, see [[network-topology-design]]), compute (which controller hosts which function, see [[domain-centralized-arch]]), and function landing (mapping and tracing requirements onto software and hardware). The crossing decisions of these four lines constitute the architecture — "picking the right chip" is t1's business; "placing the right chip" is architecture's.

Broken down, the architecture does three things — decompose, allocate, define interfaces: it decomposes the vehicle electronics into units that can be developed and validated independently (controllers, sensors, segments, zones), allocates function, compute, power and bandwidth to each unit, and writes the interfaces between units (signals, power, mechanical mounting, diagnostics) into contracts. Each of the four questions maps to a deliverable set: a function allocation table, a power distribution table, a signal matrix and packaging drawings. The four questions pull at each other: moving a function to a remote domain controller changes cross-domain messages and harness routing, and redraws the failure impact surface — architecture review is exactly the act of calculating that chain reaction in advance.

#### Why the architecture exists: three ledgers
The first ledger is the harness. In a distributed "one function, one controller" architecture, any two parts that exchange signals need a wire between them; as functions grow, wire count and routing complexity rise almost superlinearly. The harness thus becomes one of the heaviest and longest parts of the vehicle — industry figures: a passenger car's harness runs to several kilometers of wire and tens of kilograms in mass (large variation with model and counting scope, indicative), and the chances of voltage drop, ground offset and assembly error grow with it (see [[wiring-harness]], [[grounding-design]]).

The second ledger is the failure domain. Without an architecture, fault impact can only be analysed afterwards: which functions a short circuit or a bus fault reaches is unclear, and functional-safety analysis has no foothold (see [[asil-functional-safety]]). The architecture bounds the impact surface in advance by "partitioning, segmenting, separating supplies" — the boundary of a domain or zone is the failure boundary (see [[domain-centralized-arch]], [[zonal-architecture]]), and fail-operational design and redundancy get a definite object to design (see [[fail-operational]], [[redundancy-architecture]]).

The third ledger is software and evolution. One function per controller means dozens to hundreds of software images and flash targets, and OTA faces a scattering of parts (see [[ota-update]]); centralization converges software onto shared platforms (see [[sdv-architecture]], [[autosar-ap]]), at the price of failure coupling — fewer eggs in fewer baskets, so the baskets must be strong. The three ledgers pull against each other; architecture is the search for the balance point.

#### How the four lines interlock
The power line answers "where does the electricity come from, and how is it protected": starting from the low-voltage supply (still mostly a 12 V system, industry convention) and the high-voltage bus, it runs through fuses, relays or smart power-distribution modules to every consumer, with the return path set by grounding (see [[power-distribution]], [[grounding-design]]). The deeper the distribution hierarchy, the longer the harness and the more failure points; zonality pushes distribution down into zonal controllers — trading "close by" for "short".

The communication line answers "who talks to whom, and by which route": segments are divided by real-time class and failure domain, protocols are chosen by bandwidth and cost (CAN family, CAN FD, automotive Ethernet, etc., see [[invehicle-network-overview]], [[network-topology-design]]), cross-segment traffic is routed by gateways (see [[gateway]]), and message content is defined by the signal matrix (see [[dbc-signal-matrix]]). The compute line places functions and the function-landing line traces requirements (see [[v-model]]); all four lines meet in the physical world — harness, connectors and component packaging (see [[connector-technology]], [[ee-packaging]]).

#### What it does
The top-level coordination of vehicle electronics development: segment and topology planning (see [[network-topology-design]]), harness and power design (see [[wiring-harness]]), failure-domain and redundancy planning (see [[redundancy-architecture]]), and the long-term cost/evolution route (see [[architecture-evolution]]). The architecture's output is "constraints" — every topic's local optimization must live within them.

Concretely the output is a set of drawings, tables and lists: topology and zone partition drawings, a controller/sensor/actuator list with placement, a signal matrix, power distribution and grounding schemes, failure-domain and redundancy schemes, and a function-allocation and traceability matrix. They are the common baseline for subsystem design, supplier sourcing and vehicle validation — suppliers do not talk to each other directly; they align through this interface contract. The architecture also guards the "threshold for change": adding or moving a function starts with impact analysis, otherwise local demands will hollow the architecture out by "one more wire, one more controller".

#### Key parameters and typical magnitudes
Controller count is the most intuitive generational scale: distributed platforms commonly carry dozens to over a hundred ECUs (industry convention, large variation with model and counting scope, indicative), domain-centralized architectures reduce that to a few dozen nodes, and zone-plus-central architectures converge further to the order of ten (indicative). Fewer nodes mean easier harness and version-management books, but a larger impact surface when a single node fails.

For the harness, look at total wire length and total mass: a passenger-car harness commonly runs to several kilometers and tens of kilograms (industry convention, indicative); the weight saving from zonality varies enormously with model and counting boundary, with no unified public figure (not publicly standardized), so a single marketing number should not be compared across vehicles. On the communication side, look at bandwidth and latency budgets: control segments in the 500 kbit/s class, CAN FD in the few-Mbit/s class, automotive Ethernet in the 100 Mbit/s–1 Gbit/s class (common industry configurations, indicative), with end-to-end latency for control signals commonly in the millisecond class and perception paths in the tens of milliseconds (industry convention, indicative). These numbers only build a sense of magnitude; a review must use the project's own budget sheet.

#### How to use architecture reviews
The inputs are the function list, safety goals and cost targets; the output is that set of drawings and tables. The most effective method is four questions per function: where does the power come from (which supply path, what protection class), where do the signals go (which segment, what latency budget), where does the compute live (which controller, how much headroom), and what happens on failure (degrade, redundancy or diagnostic warning). If the four cannot all be answered, the function has not finished its architecture landing.

Four moves keep the review from being a drawing-viewing exercise: scenario walkthrough (run typical operating conditions and fault scenarios), interface closure (every interface has a sender, a receiver, a timeout and a default value), headroom accounting (bandwidth, compute, power and thermal each calculated at peak), and change-impact analysis (which tables move when a node moves). Common anti-patterns: "draw the topology but write no interfaces, check functions but not failures, calculate steady state but not peak". One more: function boundaries are not supplier boundaries — domain and zone partitioning is a technical decision, supplier work split is a commercial one, and any mismatch must be written down in the architecture phase.

#### Key metrics or failure modes
Four anchors when evaluating an architecture: harness weight and length, cross-domain traffic share (communication efficiency), failure-domain clarity (can fault impact be bounded), and evolution cost (the next generation's delta). Typical failure scene: local optimization breaking the global — "saving one controller by placing a function wrongly, exploding cross-domain traffic"; architecture review exists to intercept this "locally clever, globally foolish" class.

Each anchor can be broken down: harness — weight, length, cost and assembly hours (industry convention, one of the largest single physical costs of vehicle electronics); cross-domain traffic — the share routed through gateways and trunk load (see [[gateway]]); failure domain — how many functions one fault reaches (see [[fail-operational]]); evolution cost — the next generation's delta; an architecture that welds the variable parts into hardware needs a harness change every model year. Secondary metrics: controller count, compute headroom, number of OTA targets and diagnostic coverage.

The failure chain usually starts with "placement": a function placed wrongly → real-time messages round-trip across domains → gateway queues → latency exceeds budget → function degrades. Another runs through power and grounding: an oversized harness, voltage drop and ground offset → sensor signal drift. Fixes rank by cost of change: software and signal configuration are cheapest, gateway configuration next, controllers and harness the most expensive — so the expensive part must be thought through in the architecture phase.

#### When not to use it
Device internals (t1–t3) or software implementation (t5) details — the architecture only governs "where and how connected"; single technologies belong to their topics.

Nor should it replace product definition: vehicle positioning, cost targets and market configuration are product-layer questions (the vehicle level belongs to the nev atlas); the architecture only allocates electronics within that frame. And do not confuse it with the organization chart — how domains and zones are drawn is a technical question, who reports to whom is a management one, and the two cannot substitute for each other.

#### Boundary and adjacent content
This card covers only the vehicle-level judgment method of the "four crossing lines" and the review anchors. Generational routes belong to [[architecture-evolution]]; domain-centralized and zonal forms to [[domain-centralized-arch]], [[zonal-architecture]]; the communication line in depth to [[network-topology-design]], [[gateway]], [[dbc-signal-matrix]]; harness and connectors to [[wiring-harness]], [[connector-technology]]; power, grounding and power budget to [[power-distribution]], [[grounding-design]], [[power-budget]]; packaging to [[ee-packaging]]; service-orientation and software-defined vehicles to [[soa]], [[sdv-architecture]]; fail-operational and redundancy to [[fail-operational]], [[redundancy-architecture]]; functional safety to [[asil-functional-safety]]; high-speed signals to [[signal-integrity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four architecture lines: power (battery to consumers), communication (segments and flows), compute (function placement), and function landing (requirement mapping) converging into the vehicle electronics master drawing, with local optimization subject to vehicle constraints">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Architecture: four lines forming the master drawing</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="52" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="70" text-anchor="middle">① power</text>
    <text font-size="12" x="95.7" y="86" text-anchor="middle">distribution &amp; protection</text>
    <rect x="150" y="52" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="202" y="70" text-anchor="middle">② communication</text>
    <text font-size="12" x="202" y="100" text-anchor="middle">segments &amp; topology</text>
    <rect x="270" y="52" width="104" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="322" y="70" text-anchor="middle">③ compute</text>
    <text font-size="12" x="322" y="86" text-anchor="middle">function placement</text>
  </g>
  <rect x="90" y="118" width="220" height="40" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">④ function landing</text>
  <text x="200" y="150" font-size="12" fill="var(--text-2)" text-anchor="middle">requirements → SW/HW mapping and trace</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="176" width="170" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="185.5" y="193" text-anchor="middle">four anchors: harness · cross-domain · failure domain · evolution</text>
    <rect x="210" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="290" y="179" text-anchor="middle">output: vehicle-level constraints</text>
  </g>
  <text x="214.5" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">"picking the chip" is devices; "placing the chip" is architecture</text>
</svg>
```

### 一句话
The E/E architecture answers the four vehicle-level questions of power, communication, compute and function landing — the master drawing subjecting every local decision to the vehicle's logic.

### 使用场景
**什么时候用**
- Top-level planning and review of vehicle electronics programs
- Placing the previous seven topics within the vehicle's constraints
- Evolution route discussions
- Function placement and segment/zone partitioning reviews for new platforms
- Supplier interface boundary definition and change-impact assessment

**什么时候不用**
- Device or software internals — their own topics
- Single-technology comparisons — t1–t5 covered them
- Department responsibilities and reporting lines — a management question
- Vehicle product definition and market configuration — the vehicle level belongs to the nev atlas

### 主线位置
当前: 1
标题: Vehicle architecture chain: function to vehicle
说明: The architecture collects all topics — starting from function requirements

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **EEA versus network design**：network design is one sub-topic (the communication line, see [[network-topology-design]]); architecture also covers power, compute and function mapping.
- vs **EEA versus vehicle styling/platform**：that is product definition (nev territory); EEA governs only the electronics layer.
- vs **Architect versus device engineer**：the device engineer optimizes "is this chip good"; the architect decides "does this chip belong here" — different roles, different constraints.
- vs **EEA versus software architecture**：software architecture governs how programs are organized (services, components, middleware, see [[soa]]); EEA governs where electronic components and functions sit — hardware allocation and software layering each own one half.

### 选择题
A team "saves one controller by moving a function to a remote domain unit"; the function's real-time messages now round-trip across the car, breaching latency. The accurate characterization?
- A. The domain unit underperforms
- B. Local optimization broke the global — function placement ignored the communication path; architecture review should intercept such "locally clever, globally foolish" moves
- C. Poor harness quality
- D. Message priority too low
答案: B
解析: "One controller saved, cross-vehicle latency paid" is the classic local-optimization trap — placement must co-evaluate the communication path; this is precisely why the architecture decision exists.

### 接下来学什么
- [[architecture-evolution]] —— the generational route
- [[network-topology-design]] —— the communication line in depth
- [[power-distribution]] —— the power line in depth
- [[domain-centralized-arch]] —— the intermediate stop where compute converges by function
- [[zonal-architecture]] —— the target form converging by location

### 来源
- Vehicle E/E architecture textbook (name reference)
- E/E evolution industry report (as of 2026, name reference)
