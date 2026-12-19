## 618. Network Topology Design

- id: `network-topology-design`
- 主题: `t6`

### 你可能会说

> Which controllers join which segment, how segments interconnect — how is this "traffic map" drawn?

### 是什么
Network topology design (controller-to-segment assignment, segment type selection, and inter-segment interconnection — the vehicle's communication planning) is the "communication line" drawn onto the architecture. It exists because hundreds of controllers' communication needs must be organized into "latency-compliant, load-balanced, fault-isolated" segment structures; the topology is communication's administrative map. A line on the map is more than a connection: behind it sit a bandwidth budget, a latency ceiling and a fault boundary; and the later the topology freezes, the more rework gateways, matrices and harnesses take.

### 别名
Network topology planning、Segment division、Bus topology、Communication architecture、Segment planning

### 正文分点
#### Principle
Three division principles: cluster by real-time (nodes "requiring each other fast" share a segment — cross-segment always means gateway delay), isolate by fault domain (one segment's fault does not paralyze all — the segment boundary is the fault boundary, see [[busoff-handling]]), balance bandwidth (single-segment load keeps headroom, see [[invehicle-network-overview]]). Inter-segment interconnection: gateway routing (see [[gateway]]) or the Ethernet backbone (see [[tsn]]). The three principles are three faces of one constraint: communication must be fast, faults must stay small, headroom must be enough — and they pull against each other. Finer segments shrink the fault domain and per-segment load but add cross-segment traffic and gateway load; coarser segments intensify in-segment contention and widen one fault's blast radius. Topology is therefore an iteration: propose candidate partitions, compute load and latency budgets, then re-check against failure scenarios.

The second hidden constraint is physical placement and controller form: control nodes in one zone run shorter wires and cost less harness, but how zones are drawn depends on controller form and function ownership, so the two are reviewed together (see [[zonal-architecture]]).

#### The basic shapes of a topology
Shared bus (linear, daisy-chained): the typical shape of CAN and LIN — one medium strings all nodes of a segment together, cheapest in cost and harness; the price is shared bandwidth, any node's physical-layer fault may drag the whole segment down, and stubs should be as short as possible (see [[can-bus]]).
Star: the typical shape of switched Ethernet — each node owns its port in full duplex, fault domains are clean and latency is easy to compute; the price is switch and PHY cost plus harness running back to the centre (see [[automotive-ethernet]]).
Ring: the backbone closes head to tail, so a single broken link can be bypassed — a common choice for fail-operational scenarios; the price is duplicated links and redundancy management, see [[redundancy-architecture]].
Hierarchical tree: a vehicle backbone plus sub-segments, with gateways or switches aggregating each tier; the most common production shape, and passenger cars are evolving toward "backbone ring plus zonal star".

#### How to configure segment types
Control segment (powertrain and chassis): mostly CAN FD, with the arbitration phase at classic rates and the data phase at multi-megabit-per-second levels; safety-related functions often get their own segment so entertainment traffic cannot crowd them (see [[can-fd]]).
Body and comfort: CAN or LIN; LIN runs at roughly the 20 kbit/s level, single-master multi-slave with a schedule table, extremely low cost (see [[lin-bus]]).
ADAS and cockpit: automotive Ethernet at the 100 Mbit/s to 1 Gbit/s level, the mainstream moving to 1G/2.5G; switched and port-dedicated (see [[automotive-ethernet]]).
Backbone: Ethernet plus TSN, using time synchronisation and gate scheduling to put a delay bound on critical streams (see [[tsn]]).
Supplements: CAN XL fills the medium-bandwidth gap between CAN and Ethernet (10 Mbit/s level, see [[can-xl]]); FlexRay's time-triggered slots serve a few safety-critical cases (see [[flexray]]). All rates are order-of-magnitude statements; the project's selection documents govern, and mixed operation must check node compatibility (FD nodes are backward compatible with classic CAN, not the other way).

#### Partitioning method: from signal list to segments
Keep the order fixed: first build the signal list (who sends, who receives, period, deadline and jitter, safety level, consequence of failure) — the matrix is the single source of truth (see [[dbc-signal-matrix]]); then cluster into candidate segments by real-time need and physical placement; then compute each segment's bus load and worst-case response time; then set gateway routing and the cross-segment latency budget (see [[gateway]]); then add diagnostic and flashing reachability (every segment must be reachable from the diagnostic connector, see [[uds-diagnostics]] and [[doip]]); finally walk failure scenarios to re-check the fault domains.

Three common anti-patterns: picking the bus first and looking for signals afterwards (one segment saturated, another idle); cutting segments along supplier or department boundaries (commercial boundaries are not technical ones); reviewing function placement and topology in two separate meetings.

#### Computing load and latency
Bus load is actual bits transmitted per second divided by the bit rate, and the bit count must include headers, stuffing and interframe space, not just data (definition and arithmetic in [[can-bus]]). Magnitudes: a classic CAN standard frame with 8 data bytes occupies about 108 bits excluding stuffing, so at 500 kbit/s one frame takes the two-hundred-microsecond level (calculated values, indicative); a common industry design convention holds steady-state load at the 30%–50% level and leaves headroom for peaks (indicative; the exact ceiling follows the OEM's design specification). CAN FD carries more bandwidth but long frames occupy the wire longer, so its load arithmetic cannot copy classic CAN (see [[can-fd]]).

A latency budget must be broken down: queueing, arbitration, transmission, gateway forwarding and its own queueing, and receive processing; every crossing adds one gateway queue, so a critical control loop either stays inside its segment or gets a cap on cross-segment hops. Jitter and headroom are the same account — message periods must line up with the control loop's sampling period.

#### Where the gateway goes, how to control cross-segment traffic
Three common placements: a standalone central gateway, which centralises routing and eases allowlists and diagnostic distribution; a domain controller doubling as the gateway, saving a box but enlarging that controller's load and failure surface (see [[domain-centralized-arch]]); zonal controllers aggregating, with zones reaching the centre over the backbone and cross-zone traffic passing the centre or the ring (see [[zonal-controller]]).

Principles: whatever can share a segment should not cross; control messages that must cross have a capped hop count; the share of cross-segment traffic in total traffic is an architecture metric and lower is better (see [[eea-overview]]). The gateway is the adder of cross-network latency and the divider of fault domains: when it fails the network splits into islands, so both its ingress and egress need degradation plans (see [[fail-operational]]). Routing tables and the signal matrix must share one source; drift is the main reason a peer receives nothing (see [[gateway]]).

#### How to draw fault domains
The segment boundary is the fault boundary: a bus-off affects only its own segment, and the gateway keeps the fault inside that boundary (see [[busoff-handling]]).

But a failure domain is not decided by the network alone: nodes sharing one power feed and one grounding point are taken down together by a supply or return-path fault, so they are reviewed together (see [[power-distribution]] and [[grounding-design]]). Safety-related functions get redundancy by fail-operational level: dual communication paths across segments and hard-wired backup for critical actuators; one path alone is not redundancy (see [[redundancy-architecture]]).

Ask of every segment "if this segment dies, which functions survive?" and write the answer into the failure analysis — more useful than a pretty map.

#### Typical magnitudes
Segment count and tiers: mainstream passenger cars commonly run a dozen-odd segments in two to three tiers (industry convention, indicative; wide variation between models).

Rates: 125 kbit/s for body, 500 kbit/s up to multi-megabit per second for powertrain and chassis (CAN FD), and the 100 Mbit/s to 1 Gbit/s level for Ethernet (indicative).

Nodes: a segment commonly holds anywhere from a few to a few dozen nodes; beyond a few dozen, the partition should be revisited (indicative). Cross-segment latency: a single hop sits at the hundred-microsecond to millisecond level (typical magnitude, indicative); end-to-end control loops commonly run at the millisecond level.

#### What it does
The vehicle communication's "administrative divisions": critical control segments (powertrain/chassis), comfort segments, infotainment and ADAS segments (Ethernet), and the interconnection hub (gateway/central compute). Topology sets the structural ceiling of communication latency — "in-segment latency controllable, cross-segment latency gains checkpoints"; it is also the upstream input to the gateway routing table, the communication matrix, diagnostic routing and harness routing (see [[gateway]]).

#### Key metrics or failure modes
Four anchors: per-segment load (headroom), cross-segment traffic share (gateway-routed proportion — lower is better), latency-budget compliance (critical links' end-to-end delay), and fault-domain clarity (one segment's blast radius). Typical failure scene: function placement ignoring topology — "the function and its communication partners sit in different segments, real-time messages round-trip across", presenting as latency breaches (the case in [[eea-overview]]).

Three more field patterns to recognise: a segment pinned at its load ceiling shows up as growing jitter and occasional late low-priority messages; a single gateway failure shows up as a whole cluster of functions going offline at once; a diagnostic dead end shows up as flashing or reading fault codes having to detour around a segment.

Diagnosis order: check load and cross-segment traffic first (quantity), then gateway routing and allowlists (the path), and only then suspect node software (the endpoints); topology problems usually show common symptoms across a whole segment or a whole link.

#### When not to use it
Topology is not "the more complex the better" — every segment is a maintenance and fault surface; segment count matches functional scale.

Nor is topology a universal tool: message scheduling inside a segment belongs to the communication-stack configuration layer; physical-layer parameters, connectors and harness routing belong to neighbouring cards; wireless outreach (vehicle cloud, Bluetooth keys) is outside the backbone discussion of the vehicle topology. Topology answers, at the structural layer only, who shares a segment and how many times traffic crosses — not what a frame carries or how a wire is routed.

#### Boundary and neighbouring content
This card covers only the structural decisions of node-to-segment and segment-to-segment. Neighbouring content stays with its own cards: bus protocols and frame formats to [[can-bus]], [[can-fd]], [[lin-bus]] and [[flexray]]; Ethernet and physical layer to [[automotive-ethernet]] and [[ethernet-phy]]; time scheduling to [[tsn]]; signal content to [[dbc-signal-matrix]]; routing implementation to [[gateway]]; harness and packaging to [[wiring-harness]] and [[ee-packaging]]; power and grounding to [[power-distribution]] and [[grounding-design]]; failure and redundancy to [[fail-operational]] and [[redundancy-architecture]]; architecture forms and evolution to [[architecture-evolution]], [[zonal-architecture]] and [[eea-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Topology's three principles: cluster by real-time (fast within segment), isolate by fault domain (segment boundary = fault boundary), balance bandwidth (load headroom), with a central gateway/backbone connecting segments">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Topology: communication's administrative map</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="56" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="83" y="74" text-anchor="middle">control segment</text>
    <text font-size="12" x="83" y="90" text-anchor="middle">powertrain/chassis CAN</text>
    <rect x="147" y="56" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="74" text-anchor="middle">comfort segment</text>
    <text font-size="12" x="200" y="90" text-anchor="middle">body CAN/LIN</text>
    <rect x="264" y="56" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="317" y="74" text-anchor="middle">ADAS/cockpit</text>
    <text font-size="12" x="317" y="90" text-anchor="middle">Ethernet bulk</text>
  </g>
  <rect x="150" y="130" width="100" height="36" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">gateway/backbone</text>
  <path d="M 83 108 L 180 130 M 200 108 L 200 130 M 317 108 L 220 130" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="128.7" y="197" text-anchor="middle">principles: cluster · isolate · balance</text>
    <rect x="206" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="183" text-anchor="middle">fault domain = segment boundary</text>
  </g>
  <text x="227.7" y="218" font-size="12" fill="var(--text-2)" text-anchor="middle">anti-pattern: placement ignoring topology → cross-segment round-trips</text>
</svg>
```

### 一句话
Topology draws communication's administrative map by "real-time clustering, fault isolation, bandwidth balance" — the segment boundary is the fault boundary, and cross-segment traffic should be minimal.

### 使用场景
**什么时候用**
- New platforms' segment division and bus-type mapping
- Architecture-level tracing of "latency breach" and "high cross-segment traffic"
- Joint review of function placement and topology
- Planning the number, placement and cross-segment routing of gateways
- Assessing the knock-on effects of "one more node, one more segment" in a platform facelift

**什么时候不用**
- Message scheduling within a segment — the communication-stack configuration layer
- Wireless network topology — outreach is another domain
- Frame formats and bit timing — go to the matching bus card
- Harness routing and component placement — go to the harness and packaging cards

### 主线位置
当前: 2
标题: Vehicle architecture chain: function to vehicle
说明: Topology is architecture definition's communication map

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Topology versus signal matrix**：topology sets "who shares a segment" (structure); the matrix sets "what is in each message" (content, see [[dbc-signal-matrix]]) — administrative map versus household registry.
- vs **Topology versus gateway choice**：the gateway is topology's hub component (see [[gateway]]); topology decides "how many gateways, where" — the map versus its nodes.
- vs **Fault isolation versus load balance**：isolation is "faults not spreading" (safety view); balance is "loads not overrunning" (performance view) — the two principles occasionally conflict and need weighing.
- vs **Topology versus harness routing**：topology sets logically "who shares a segment"; harness routing sets physically "how this wire runs" (see [[wiring-harness]] and [[ee-packaging]]) — a logical map versus a physical one.

### 选择题
A new platform plans "a real-time control function and its actuator in different segments". The soundest handling?
- A. Speed up the gateway forwarding
- B. Re-place the function or adjust segments — real-time control's nodes should share a segment per "real-time clustering"
- C. Add a backup gateway
- D. Lower the message period
答案: B
解析: A real-time control chain crossing segments always pays gateway delay — "real-time clustering" exists precisely for this; fixing topology is the cure, speeding the gateway (A) is palliative.

### 接下来学什么
- [[gateway]] —— the inter-segment hub
- [[dbc-signal-matrix]] —— the signal layer above topology
- [[busoff-handling]] —— the fault-isolation mechanism

### 来源
- Vehicle network topology specification (name reference)
- Segment division industry practice (as of 2026, name reference)
