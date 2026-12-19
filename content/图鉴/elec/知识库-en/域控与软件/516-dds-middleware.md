## 516. DDS Middleware

- id: `dds-middleware`
- 主题: `t5`

### 你可能会说

> SOME/IP is "point-to-point services" — is there a "data-center-style" broadcast distribution?

### 是什么
DDS (Data Distribution Service — a data middleware built on the "global data space": publishers write data topics and subscribers receive automatically by topic and QoS policy, OMG standard, name reference) is the mainstream distribution scheme for ADAS perception data. It exists because multi-sensor data must reach multiple consumers (fusion, planning, logging, return-link), and point-to-point service calls would explode connection management; DDS makes "senders unaware of receivers, receivers matched automatically".

### 别名
Data distribution service、DDS middleware、Data-centric communication、ROS2 substrate (ecosystem context)

### 正文分点
#### Principle
The core abstraction is "topic plus QoS": publishers write to topics, subscribers declare topics and QoS (quality-of-service policies — reliability, latency budget, history depth, lifespan) and match automatically. QoS is DDS's soul: the same perception datum needs reliable transport for "planning" but tolerates drops for "live preview" — differentiated per subscriber. The transport rides UDP multicast/unicast (see [[automotive-ethernet]]).

Concretely, the abstraction lands on a set of entities: a domain participant (the process's representative inside a "domain") owns publishers and data writers, while subscribers own data readers; a topic binds "name plus data type", with types defined in IDL and serialized on the wire as CDR. Each side declares its own QoS, and a match is established only when "the subscriber's request is satisfied by the publisher's offer" — this request/offered compatibility rule is the most easily overlooked mechanism in DDS.

Why the model pays off: the connection count drops from "publishers × subscribers" to "publishers + subscribers". A new consumer just joins the domain and declares the topic; publisher code and runtime state stay untouched. The price is more implicit dependencies — if topic name, type or QoS disagrees on any one of the three, endpoints silently fail to connect; integration quality in a DDS system depends far more on configuration governance than on the network itself.

#### What it does
ADAS perception distribution (multi-sensor to multi-consumer — fusion, planning, logging consuming in parallel), robotics and ADAS open-source ecosystems (ROS2's default middleware), test and simulation data buses. Division with SOME/IP: DDS carries "data streams", SOME/IP carries "service calls" — both coexist inside the ADAS domain.

In engineering terms: one perception stream often feeds fusion, planning, logging and visualization at the same time; DDS lets the publisher send once and each consumer attach as needed — adding a logging or debugging tool on site does not require re-integrating the publisher. The ROS2 and Autoware ecosystems use DDS as the default data bus, so algorithm prototypes can migrate to a vehicle with the same data interfaces (the implementation is swappable; see [[autosar-ap]] for the platform-side contrast).

#### Entity Model and Global Data Space
DDS's "global data space" is not a server; it is a "topic view" each participant maintains locally: who published which topics, with what types and QoS, stitched together by the discovery protocol. The domain is the outermost isolation boundary — different domains are mutually invisible by default; inside one domain, partitions do logical grouping, with visibility decided by string matching. That suits "one network divided into functional groups that do not disturb one another".

Entity life cycle carries semantics too: endpoint up/down and match/no-match are reported to the application as events or callbacks, and this "observable match state" is the first place to look when troubleshooting. The type system is the other axis: IDL defines structures, and XTypes allows controlled type evolution (added fields, compatibility annotations); but "same topic name, two different structures" is a classic integration incident — aligning topic names and type versions across teams matters more than tuning network parameters.

#### QoS Policies and Request-Offered Compatibility
QoS is a family of policies, not one "grade": reliability (RELIABLE retransmits / BEST_EFFORT does not), history (KEEP_LAST keeps the most recent samples / KEEP_ALL keeps everything), durability (VOLATILE does not wait for late subscribers / TRANSIENT_LOCAL back-fills history), deadline (DEADLINE, the agreed update period), latency budget (LATENCY_BUDGET), liveliness (LIVELINESS lease timeout declares a writer dead), ownership (OWNERSHIP EXCLUSIVE picks one writer by strength — usable for redundant hot standby), resource limits (RESOURCE_LIMITS), and more.

Compatibility has one hard rule: the subscriber's "requested" policies must be satisfied by the publisher's "offered" policies, otherwise no match — subscriber asks RELIABLE while publisher offers only BEST_EFFORT, and the result is not degradation but no data at all; subscriber asks TRANSIENT_LOCAL while publisher is VOLATILE, likewise no match. That is why a QoS mismatch shows up in the field as "no data, no error" — the essential difference from an ordinary parameter mistake.

Typical combinations (illustrative, per project convention): raw sensor streams use BEST_EFFORT + KEEP_LAST(1) to keep the newest frame without piling old ones in the queue; critical perception results and control commands use RELIABLE with a small history depth; status and configuration use RELIABLE + TRANSIENT_LOCAL so late subscribers catch up; logging and replay are the place for KEEP_ALL, but count memory first. None of this has a standard answer — the project's QoS configuration files and review records are the authority.

#### Discovery and Network Scale
Default discovery has two steps: domain participants periodically multicast their presence inside the domain (SPDP), then exchange endpoint details by unicast — which topics, types and QoS were published (SEDP). DDS therefore needs no central server, but automatic discovery has a cost: the more participants, the heavier the discovery messages and match computation, and systems beyond a few dozen participants need deliberate planning (growth is roughly quadratic; the exact figure varies widely with implementation and tuning — illustrative).

Common convergence measures: give cross-subnet nodes initial peers, replace network-wide multicast with a discovery server, or split the system by domain or partition. Multicast also depends on correct switch configuration (multicast group management, VLAN planning, see [[network-topology-design]]); otherwise the symptom is "some nodes cannot see each other". Right after start-up, discovery has not converged and matches arrive late — timing-sensitive functions should wait for the match before sending critical commands.

#### Transport, Fragmentation and Time Sync
The wire protocol is RTPS (Real-Time Publish-Subscribe): data, heartbeat and acknowledgement messages run over UDP; reliable transport relies on receiver acknowledgements and sender retransmission, while best effort sends and forgets. Large samples (point clouds, images) exceeding the MTU are fragmented and reassembled at the receiver — under BEST_EFFORT one lost fragment ruins the whole frame, under RELIABLE retransmission is costly; so the large-data strategy is "control sample size + asynchronous publishing + evaluate shared-memory transport".

Between processes on the same host, mainstream implementations offer a shared-memory channel to cut copies; across hosts it is still Ethernet. Multicast saves bandwidth but depends on the network, unicast is more controllable but the publisher keeps one send per receiver. Publishing has synchronous and asynchronous modes: high-rate large samples need asynchronous mode, but it must come with queue bounds and flow control, or memory keeps climbing. As for time: DDS samples carry a source timestamp, but the time base comes from each node's clock — vehicles commonly use PTP/TSN for network-wide synchronization (see [[tsn]]); DDS distributes, it does not discipline the clock.

#### Ecosystem, Security and Placement in the Vehicle
Behind DDS is a family of OMG specifications: the distribution core, the RTPS wire protocol, the XTypes type system, DDS Security and DDS-RPC for request-response; implementations include Fast DDS, Cyclone DDS, RTI Connext and OpenDDS, and ROS2 can swap implementations through its RMW abstraction layer. On the security side, DDS Security provides authentication, access control and optional encryption as plug-ins, with the SROS2 tooling on the ROS2 side; for functional safety, DDS itself is not a certified component, and safety-related use needs the project's own argument.

Where it sits in the vehicle: DDS mainly appears on the data bus of high-compute domain controllers for ADAS and cockpit; the AUTOSAR adaptive platform's communication management also lists DDS as one optional network binding (alongside SOME/IP, subject to the platform release, see [[autosar-ap]]); the classic platform's traditional control domain still runs mainly on CAN/LIN and SOME/IP (see [[someip]]). It does not replace service orientation: SOA emphasizes service interfaces and governance, DDS is strong at data-stream distribution, and the two coexist in layers in the vehicle architecture (see [[soa]]).

#### Key metrics or failure modes
Four anchors: QoS configuration correctness (mismatches lose critical data or overload the network), discovery-protocol overhead (discovery traffic grows with participants), large-data fragmentation (point-cloud transport segmentation strategy), time synchronization (cross-node data alignment). Typical failure scene: critical data on "best-effort" QoS — "occasional data loss, downstream errors at random"; QoS audit is a must in integration testing.

Turn those anchors into checkable failure criteria: endpoints not matching (topic name, type or QoS disagree — no data and no error); wrong domain or partition (mutually invisible); discovery not converging (multicast filtered, initial peers missed — some nodes invisible); queue overflow (history depth or resource limits too small — publish blocks or samples drop); fragment loss on large samples (incomplete point clouds, downstream parse failures); unsynchronized timestamps (fusion treats data from different instants as one frame, replay misaligns). The fixed acceptance routine: a per-topic QoS audit sheet, match-state monitoring, end-to-end latency and loss statistics, packet captures decoded as RTPS, plus fault injection by pulling the link and killing processes.

#### When not to use it
Resource-constrained control nodes (CPU/memory too small for the DDS stack) — the CP ecosystem fits better; strongly deterministic hard-real-time loops — QoS is not hard real time. DDS's sweet spot: "data-flow distribution between large-compute nodes".

A few more boundaries: simple low-rate point-to-point control signals are cheaper on CAN/LIN (see [[can-bus]]); strict request-response semantics with standardized service interfaces fit SOME/IP better; cross-internet, weak-link and cloud distribution suit broker-style schemes (MQTT-like) better; true deterministic latency belongs to TSN and network planning, not to QoS policies (see [[tsn]]).

#### Boundary Statement
This card covers only DDS's data model, QoS, discovery, transport, integration and failure judgment; Ethernet transport belongs to [[automotive-ethernet]], deterministic networking to [[tsn]], service calls to [[someip]], the adaptive platform to [[autosar-ap]], the compute platform to [[automotive-soc]], the operating system to [[vehicle-os]], virtualization to [[hypervisor]], and cybersecurity to [[automotive-cybersecurity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="DDS global data space: publishers write topics, multiple subscribers receive automatically under their own QoS (reliable/best-effort), senders and receivers decoupled, QoS mismatch flagged as the integration must-check">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">DDS: senders never mind who receives</text>
  <rect x="30" y="90" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="75" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">publisher</text>
  <text x="75" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">writes topic</text>
  <circle cx="200" cy="115" r="24" fill="var(--brand)" opacity="0.3" stroke="var(--brand)"/>
  <text x="200" y="119" font-size="12" fill="var(--text-2)" text-anchor="middle">topic</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="290" y="60" width="90" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="335" y="74" text-anchor="middle">planning sub</text>
    <text font-size="12" x="335" y="88" text-anchor="middle">QoS: reliable</text>
    <rect x="290" y="110" width="90" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="335" y="124" text-anchor="middle">preview sub</text>
    <text font-size="12" x="335" y="138" text-anchor="middle">QoS: droppable</text>
  </g>
  <path d="M 120 105 q 40 -20 56 -8 M 224 108 h 66 M 224 126 h 66" fill="none" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="170" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="151.8" y="187" text-anchor="middle">QoS is the soul: differentiated per subscriber</text>
    <rect x="210" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="290" y="173" text-anchor="middle">with SOME/IP: streams + services</text>
  </g>
  <text x="201.3" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">QoS mismatch → critical data lost: the integration must-check</text>
</svg>
```

### 一句话
DDS turns many-to-many distribution into automatic matching via the "global data space + QoS" — senders never mind who receives; QoS mismatch is its most classic integration incident.

### 使用场景
**什么时候用**
- Multi-sensor to multi-consumer ADAS distribution
- Open-source ecosystem (ROS2) integration
- Test and simulation data buses
- Intra-domain bus selection for high-rate large samples (point clouds, images)
- QoS audits and "no data received" troubleshooting

**什么时候不用**
- Resource-constrained control nodes — CP ecosystem
- Hard-real-time loops — QoS is not hard real time
- Simple low-rate point-to-point control — CAN/LIN is cheaper
- Cross-internet or weak-link cloud distribution — broker-style schemes fit better

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: DDS is the base-software stage's data-distribution scheme

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **SOME/IP**：DDS carries data-stream distribution (many-to-many, rich QoS); SOME/IP carries service calls (request-response, discovery, see [[someip]]) — coexisting inside the ADAS domain.
- vs **QoS versus priority**：QoS is a "transport policy contract" (reliability/drops/latency/history); priority is a scheduling notion — QoS affects more than order.
- vs **Discovery overhead versus business traffic**：discovery itself becomes load with many participants — evaluate convergence at scale.
- vs **MQTT**：Both use the word QoS, but MQTT is broker-centric and aimed at weak links and cloud delivery grades; DDS is broker-less and aimed at in-domain real-time data streams — same word, different meaning.

### 选择题
Integration testing shows "the fusion module occasionally misses critical perception data"; logs show that subscription on "best-effort" QoS. The soundest judgment?
- A. Insufficient network bandwidth
- B. QoS mismatch — critical data must use a reliable policy; best-effort permits drops by design
- C. Publisher crash
- D. Subscriber compute shortage
答案: B
解析: "Critical data + best-effort QoS" is a mismatch — drops are within that policy's design; a reliable QoS (with latency budget) is what critical streams require; bandwidth and compute are secondary suspects.

### 接下来学什么
- [[someip]] —— the service-call contrast
- [[automotive-ethernet]] —— DDS's transport base
- [[automotive-soc]] —— the compute platform carrying DDS
- [[autosar-ap]] —— the platform listing DDS as an optional binding
- [[tsn]] —— deterministic latency comes from it, not from QoS

### 来源
- OMG DDS standard family (name reference)
- ADAS data middleware selection report (as of 2026, name reference)
