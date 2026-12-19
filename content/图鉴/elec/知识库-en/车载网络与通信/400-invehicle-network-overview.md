## 400. In-Vehicle Networks Overview

- id: `invehicle-network-overview`
- 主题: `t4`

### 你可能会说

> Dozens of controllers talk to each other in a car — is it all one "network"?

### 是什么
In-vehicle networks are the bus and protocol systems by which controllers exchange signals and data — CAN for real-time control, LIN for low-cost nodes, Ethernet for high-bandwidth services. They exist because point-to-point wiring for every signal would explode the harness; a bus is essentially "shared-wire multiplexing": many signals over one pair of wires, taking turns by protocol rules.

### 别名
Vehicle data buses、Automotive communication network、E/E network、In-vehicle communication network、Vehicle communication network

### 正文分点
#### Principle
Bus selection turns on three axes: bandwidth (data per second), determinism (how surely and quickly a message arrives), and cost (interface plus wiring per node). Three bus families occupy the corners: CAN has the strongest determinism, moderate bandwidth, moderate cost — the land of control signals; LIN is single-master polling, ultra-low bandwidth, ultra-low cost — the home of "slave nodes" like windows and pumps; Ethernet has the largest bandwidth with a switched architecture (not a shared bus) — camera streams and service communication. Coexistence is not legacy baggage but rational design by signal nature.

The hard part of sharing a pair of wires is not the sharing itself but the rule for who speaks first. There are two routes to a speaking right. One is scheduling: the LIN master polls nodes one by one from a schedule table, and FlexRay slices time into fixed slots handed to each node — determinism comes from a table computed in advance, at the price of rigidity. The other is arbitration: CAN has no master; any node may transmit, and when two collide they compare message IDs bit by bit, the lower ID wins and keeps transmitting while the loser backs off to the next round — this is non-destructive bitwise arbitration. Arbitration is flexible, but under high load low-priority messages may never win the floor, so the design must analyse worst-case response time rather than average delay.

Put the three networks into one layered model and the commonalities become clear: the physical layer handles levels, differential signalling and termination matching; the data-link layer handles frame structure, checksums, acknowledgement and error handling; only above that do network, transport and application semantics appear. The three networks differ completely in those bottom two layers and converge as they go up — which is why crossing segments requires a gateway to do the translation, and why an engineer switching buses must relearn exactly those two layers. Ethernet takes one further step: switched point-to-point, each port owning its bandwidth, with determinism from priority tagging and time gating (see [[tsn]]) rather than arbitration.

One more bill is easy to forget: the harness. In a fully point-to-point mesh the number of wires grows with the square of node count, while a shared bus compresses it to linear — the first motive for buses at all (see [[wiring-harness]]); but a shared bus must share bandwidth, and when bandwidth runs short the design returns to point-to-point switched Ethernet. Vehicle topology is a balance between sharing to save wire and owning the bandwidth, settling into a layered shape: an Ethernet backbone with CAN/LIN at the edge (see [[architecture-evolution]]).

#### What it does
A typical topology (mainstream as of 2026): powertrain and chassis on CAN/CAN FD (real-time closed loops), body comfort on LIN, ADAS and cockpit on automotive Ethernet (bulk traffic), with a gateway stitching the three networks (see [[gateway]]). Diagnostics, calibration and OTA all ride these buses (see [[uds-diagnostics]]).

Unpack who carries what: the powertrain network carries torque requests, motor speed and battery state, with cycles often in the 10 ms magnitude (indicative) — messages must arrive when due; the chassis network carries braking, steering and suspension, safety-related and often kept on its own segment so no other traffic crowds it; the body network carries windows, wipers, lighting and seats, where tens of milliseconds of latency go unnoticed, using LIN to push node cost to the floor; the ADAS and cockpit network carries cameras, radar point clouds, screens and OTA, high volume, riding on Ethernet throughput (see [[automotive-ethernet]]). The gateway forwards across segments and converts protocols per its routing table, doubling as access control (see [[gateway]]); network-management messages put the whole vehicle to sleep and wake it on demand (see [[network-management]]).

#### Key metrics or failure modes
Four anchors when judging a bus design: bus load (occupancy ratio — CAN delays worsen sharply past thresholds), jitter (arrival-time variation — the hidden enemy of control loops), error rate (bit errors and error frames — physical-layer health), and segmentation sanity (traffic stays local — the less cross-segment traffic the better). Typical failure scene: high bus load causing "occasional late messages" — a function "sometimes late by one beat"; audit load before suspecting nodes.

The four metrics must be read together, never as single points. Bus load is read as steady state plus peak; industry experience keeps steady load around 30% and leaves headroom for peaks (design-experience basis, indicative; the actual threshold follows the OEM's design specification). Jitter must be compared with the control loop's sample period — the same millisecond is a disaster for a 10 ms loop and invisible to a one-second status value. Error rate is read from the trend of error frames and error counters; sporadic and sustained are two different diseases. The higher the cross-segment share of total traffic, the more the gateway becomes the bottleneck.

Splitting failures by layer is clearer. Physical layer: missing termination, harness shorts, connector contact faults, common-mode interference — the consequence is bit errors and error frames, and once error counters reach the threshold the node goes offline on its own (see [[busoff-handling]]). Link and protocol layers: message-ID conflicts, data-length mismatch, cycle-configuration errors. Network layer: wrong routing tables, signal packing offsets, gateway forwarding congestion. System layer: excessive load eating the phase margin of control loops, showing up as sluggish functions rather than errors. Security layer: forged or replayed frames stopped by checks, with functions falling back to degraded mode (see [[secoc]]).

Field triage follows a fixed order: physical first (connectors, termination, power and ground), then protocol (error frames and counters), then load and topology, and only last the application software — for occasional lateness, check load and priority before blaming node software.

#### When not to use it
Signals inside a controller (chip to peripherals) do not use vehicle buses — those are board-level interfaces (SPI/I2C/UART); the bus boundary is "between nodes", not on the board.

Three more cases should not be forced onto a vehicle bus. First, point-to-point, high-bandwidth, fixed-position links: a camera module's raw image stream to the domain controller usually runs over a dedicated serial link rather than shared Ethernet (see [[lvds-serdes]]). Second, very tight sensing and actuation loops, where a local interface or a hard wire is more robust (dedicated interfaces such as SENT, see [[sent-interface]]). Third, safety-critical signals, where industry practice keeps a hardwired backup beside the bus instead of staking everything on one shared medium (industry-practice basis, indicative). Condensed into one test: many nodes, many signals, shared state and diagnostics — use a bus; a single signal, point to point, hard latency requirement — use a wire or a dedicated link.

#### How the three buses divide the work
Quick reference, lowest bandwidth first: LIN is single-wire master-slave at the 20 kbit/s magnitude, serving small body parts (see [[lin-bus]]); CAN is differential twisted pair with bitwise arbitration, classic rates up to 1 Mbit/s and CAN FD data phases in the few-Mbit/s magnitude, serving powertrain, chassis and body control (see [[can-fd]]); FlexRay is dual-channel, time-triggered plus redundant, in the 10 Mbit/s magnitude, for a few safety-critical cases (see [[flexray]]); automotive Ethernet is switched, starting at 100 Mbit/s and 1 Gbit/s, serving ADAS, cockpit, diagnostics and OTA (see [[automotive-ethernet]]); CAN XL aims to fill the rate gap between CAN and Ethernet (see [[can-xl]]). All figures are magnitudes; the project's selection documents govern.

Selection comes down to three questions: how often the signal is needed, how much jitter is allowed, and how much each node is willing to pay — plus one topology constraint: how the harness must run. This is why one Ethernet for everything does not hold: one uncompressed 1080p30 stream is in the 1.5 Gbit/s magnitude (computed), three orders of magnitude above CAN; conversely, a window switch that nobody notices tens of milliseconds late is wasted on an Ethernet PHY. The shelving is not technical backwardness — it is buying value for money.

#### In practice: from signal list to segment plan
A fixed sequence is recommended: list the signal matrix first (who sends, who receives, cycle, latency, safety level and failure consequence, see [[dbc-signal-matrix]]), then cluster into segments by physical location plus signal nature, then compute each segment's load and worst-case response time, then set the gateway's routing and latency budget, and finally add diagnostics and OTA channels (see [[uds-diagnostics]], [[doip]]). Reverse the order — pick buses before knowing the signals — and one network is easily saturated while another sits idle.

Segment partitioning has four rules of thumb: proximity (controllers in one zone share a segment to cut wiring), similarity (real-time control traffic kept apart from non-real-time information traffic), isolation (ADAS, powertrain and infotainment separated for both safety and security boundaries), and reachability (every segment reachable from the diagnostic port, or field triage is impossible). With zonal architectures the practice becomes an Ethernet backbone plus zonal controllers aggregating edge CAN/LIN (see [[zonal-controller]], [[architecture-evolution]]); whatever the architecture, three accounts must always be settled — load budget, priorities and end-to-end latency — which is where this card's conclusions enter a concrete project (see [[network-topology-design]]).

#### Boundaries
This card covers only the commonality of the three bus families, the logic of shelving, and vehicle-level metrics: why three families, how the right to speak is allocated, how load and latency are read, how failures stack by layer, and the order of selection and partitioning. Each specific protocol belongs to its own card: CAN frame format and bit-level arbitration to [[can-bus]], its variants to [[can-fd]] and [[can-xl]]; LIN to [[lin-bus]], FlexRay to [[flexray]]; Ethernet protocol and switching to [[automotive-ethernet]], physical-layer electricals to [[ethernet-phy]], determinism mechanisms to [[tsn]]; diagnostics to [[uds-diagnostics]] and [[doip]], calibration to [[xcp-calibration]]; gateway routing to [[gateway]]; segment placement to [[network-topology-design]]; sleep and wake to [[network-management]]; bus fault recovery to [[busoff-handling]]; communication security to [[secoc]]; the harness itself to [[wiring-harness]]; wireless outreach to [[telematics-module]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-bus division: powertrain and chassis on CAN for real-time control, body comfort on LIN for low cost, ADAS and cockpit on Ethernet for bandwidth, stitched by a gateway into the vehicle topology">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Three buses: shelved by signal nature</text>
  <rect x="24" y="44" width="106" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="77" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">CAN / CAN FD</text>
  <text x="77" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">powertrain · real-time</text>
  <rect x="146" y="44" width="106" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="199" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">LIN</text>
  <text x="199" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">body comfort · low cost</text>
  <rect x="268" y="44" width="110" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="323" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">Automotive Ethernet</text>
  <text x="320.8" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">ADAS/cockpit · bandwidth</text>
  <rect x="146" y="120" width="106" height="40" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="199" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">Gateway</text>
  <path d="M 77 94 L 180 120 M 199 94 L 199 120 M 323 94 L 218 120" fill="none" stroke="var(--gray-4)"/>
  <line x1="40" y1="180" x2="360" y2="180" stroke="var(--gray-4)"/>
  <g font-size="9" fill="var(--text-2)">
    <circle cx="70" cy="180" r="7" fill="var(--brand)" opacity="0.5"/>
    <text font-size="12" x="70" y="200" text-anchor="middle">powertrain node</text>
    <circle cx="180" cy="180" r="7" fill="var(--gray-4)"/>
    <text font-size="12" x="180" y="200" text-anchor="middle">body node</text>
    <circle cx="290" cy="180" r="7" fill="var(--gray-4)"/>
    <text font-size="12" x="290" y="200" text-anchor="middle">ADAS node</text>
  </g>
  <text x="200" y="218" font-size="12" fill="var(--text-2)" text-anchor="middle">three axes: bandwidth · determinism · cost</text>
</svg>
```

### 一句话
The essence of in-vehicle networking is shared-wire multiplexing — CAN for real time, LIN for thrift, Ethernet for bandwidth, and a gateway to stitch them into one car.

### 使用场景
**什么时候用**
- Choosing which bus a new controller joins (by signal nature)
- Tracing "occasionally late" functions (check bus load first)
- Understanding topology design trade-offs
- Reviewing a signal matrix — whether cycle, priority and segment assignment are sound
- Reading the diagnostics and OTA link architecture — how a tester gets onto the in-vehicle network

**什么时候不用**
- Board-level communication inside a controller (SPI/I2C) — not a bus topic
- RF details of wireless links — later in this topic
- Frame formats, bit arbitration and error-counter details — see the CAN cards
- Ethernet physical-layer electricals and PHY selection — see the PHY card

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: See the whole network's division first, then go bus by bus

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Board-level buses (SPI/I2C/UART)**：short-distance chip-to-peripheral links versus vehicle-scale controller networks — distance, protocol and fault tolerance all differ.
- vs **Wireless networks (4G/5G/Wi-Fi)**：that is the car talking to the outside (see [[telematics-module]]); this card is controllers talking to each other.
- vs **Gateway**：the gateway is a role inside the network (stitching segments, see [[gateway]]), not the network itself.
- vs **Network topology design**：this card covers why the three networks are shelved this way and their shared shaping (selection logic); topology design covers which controllers join which segment, where the gateway sits and how load is budgeted — the method that lands this card's conclusions (see [[network-topology-design]]).

### 选择题
A function is "occasionally late by one beat"; bus tooling shows the segment at 85% load. The soundest judgment and fix?
- A. Replace all transceivers
- B. High load causes delay jitter — optimize message scheduling or split traffic to other segments, not new hardware
- C. Raise the bus supply voltage
- D. Lengthen the harness
答案: B
解析: High load degrading CAN delay jitter is a known regularity — the cure lives in message and segment design; transceiver swaps (A) treat symptoms, C/D are unrelated to load.

### 接下来学什么
- [[can-bus]] —— the determinism king in depth
- [[automotive-ethernet]] —— the bandwidth king in depth
- [[gateway]] —— the role stitching three networks
- [[lin-bus]] —— the thriftiest family in depth
- [[network-topology-design]] —— how this card's conclusions land: segment and gateway placement

### 来源
- In-vehicle network textbook (name reference)
- Vehicle topology design white paper (as of 2026, name reference)
