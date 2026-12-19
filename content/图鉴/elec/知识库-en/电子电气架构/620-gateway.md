## 620. Gateway & Routing

- id: `gateway`
- 主题: `t6`

### 你可能会说

> How does a CAN message "cross the river" to Ethernet? What does the gateway do in between?

### 是什么
A gateway (the compute node connecting different segments/protocols, performing message routing and conversion — the vehicle network's grand hub) is the topology map's bridge and customs. It exists because different segments (CAN/Ethernet) speak different protocols and cannot talk directly; cross-segment communication needs "translation and admission" — the gateway forwards per routing tables, filters by allowlists, and converts protocols as needed.

Put another way, it neither produces nor consumes signals; it only decides which message may cross, in what shape, and when. Hence it is at once the communication hub, the vehicle's diagnostic entry and the security gate — and the fixed adder in cross-segment latency.

### 别名
Gateway、Central gateway、Routing gateway、Protocol converter、Vehicle gateway

### 正文分点
#### Principle
The gateway's four jobs: routing (forwarding messages from one segment to another per the routing table — purposeful), protocol conversion (CAN frames ↔ Ethernet messages/services — format translation, see [[someip]]), filtering (allowlists — not every message may cross; a double gate of security and load), and diagnostic routing (testers' requests distributed to the segments through the gateway, see [[doip]]). Performance metrics: forwarding latency and throughput — the gateway is the adder of cross-segment latency.

All four share one pipeline: receive (take the message on the source segment) → judge (consult the routing table and allowlist) → convert (re-frame in the target network's format) → send (transmit on the target segment's schedule). If any stage fails, the message stops there; "comes in, goes out, content right" are exactly the three slices of that pipeline. Each routing-table row states three things: where it comes from, what it is (message ID or PDU identifier), and where it goes (target segment and transmission mode); only a hit is forwarded, a miss is dropped — dropping is sometimes by design, sometimes a missing rule.

So the gateway is a boundary component: it exists only at seams where protocol, rate or fault domain differ, and that is also why it is the easiest place to misconfigure.

#### Forwarding granularity and protocol conversion
"Routing" in a gateway has two granularities. PDU routing moves whole frames: only the carrier and rate change, content untouched — fast, but the framing structures on both sides must be compatible. Signal routing tears down to signal level and re-frames per the target network — it bridges framing schemes that differ completely, at the cost of reassembly latency and rounding error. Which one to pick depends on whether the matrices are isomorphic.

Cross-protocol conversion always re-frames, so there are at least three error classes: latency (queueing and processing, a fixed item in the end-to-end budget), precision (scaling and bit width re-expressed on the target side, the last bit may round), and period (source-side jitter re-sampled by the target schedule). All of it happens inside the gateway; outside one only sees "occasionally late" or last-bit jumps. Example: CAN to CAN FD splits and joins by target segment length (see [[can-fd]]); CAN to automotive Ethernet packs into SOME/IP services and DoIP messages, with a completely different latency budget (see [[someip]], [[doip]]).

#### What it does
Cross-segment signal and message exchange, the vehicle's diagnostic hub, network security's first gate (allowlist filtering, see [[automotive-cybersecurity]]), and bus-load isolation (cross-segment traffic digested rather than passed through).

Load isolation deserves its own note: each segment's load is set by its own nodes only; cross-segment traffic is converged and shaped at the gateway and never pours one segment's peak into another — that is the topology's "compartmentalisation" delivered in communication terms (see [[network-topology-design]]). It is also the landing point for non-communication tasks: network-management coordination, OTA distribution throttling, diagnostic session admission (see [[network-management]], [[ota-update]]). Its configuration and firmware versions must be managed together with the vehicle software.

#### Position in the topology
Three shapes. A standalone central gateway: one box carries all cross-segment traffic, clear responsibility, but traffic crowds into one place — a natural bottleneck and single point. A domain controller doubling up: saves a box and a harness run, at the price that when that domain controller fails the communication hub fails with it (see [[domain-controller]]). A zonal controller doubling up: the zone box also serves as its zone's gateway, spreading traffic (see [[zonal-controller]], [[zonal-architecture]]).

The trade-off is centralise or distribute: centralising is easier to manage and allows a unified allowlist and diagnostic entry, but concentrates latency and single-point risk; distributing resists single points and shortens paths, but scatters configuration. The new zonal-plus-central architecture is splitting the gateway into "central service routing" plus "zonal local forwarding" (see [[sdv-architecture]]). Be restrained about count: every extra level adds a hop, a configuration and a failure point; settle the segments first, then the number and placement of gateways (see [[network-topology-design]]).

#### Diagnostic and flashing paths
A tester's first stop inside the vehicle is often the gateway. The DoIP entity usually lives on it: vehicle discovery, routing activation, then UDS requests forwarded to the target ECU by logical address (see [[doip]], [[uds-diagnostics]]). The gateway therefore holds a diagnostic routing table (logical address to ECU mapping) and a source-address permission table (who may access whom); the details follow the vehicle diagnostic specification.

Flashing is the same story: large images enter over DoIP and the gateway distributes them to targets, translating to UDS frame streams on CAN where the target sits on CAN (see [[ota-update]], [[bootloader]]). The bottleneck is usually forwarding throughput and concurrent connections — multi-bay diagnostics and parallel flashing all queue at the gateway, so concurrency limits and per-connection throughput belong in the specification. The security boundary is here too: the diagnostic port must not connect straight to the outside world, remote diagnostics runs only over controlled channels, and the gateway side often carries a diagnostic VLAN and source-address filtering (see [[telematics-module]], [[automotive-cybersecurity]]).

#### Filtering, security and wake-up
The allowlist is the gateway's most effective and most basic security item: admit only those few messages that should cross, drop the rest. It governs security (a breached segment cannot arbitrarily inject into another) and load (irrelevant traffic does not occupy the target segment's bandwidth), but depends entirely on correct configuration: one missing entry loses a function, one wrong entry is a legitimate back door — so it is reviewed and version-controlled together with the signal matrix (see [[dbc-signal-matrix]]).

An allowlist is only a coarse sieve. Message authenticity is verified precisely by SecOC at the receiver (see [[secoc]]), while intrusion detection watches for behavioural anomalies at the gateway or centrally (see [[automotive-cybersecurity]]); the review question is whether these layers are independent on the critical path. The gateway also carries two jobs on the power side: network-management coordinator (cross-segment sleep ordering, see [[network-management]]) and wake-up routing (waking only the nodes that should wake) — the latter directly sets quiescent current.

#### Key parameters and typical magnitudes
Forwarding latency has two accounts. Single-hop latency covers queueing, table lookup, conversion and arbitration wait; typical magnitudes are hundreds of microseconds, rising to milliseconds at peak or with complex conversion (illustrative, varying with implementation and priority policy). End to end is the sum from source transmit through the gateway to target receive: control-domain cross-segment signals are often given millisecond budgets, perception links can reach tens of milliseconds (industry convention, illustrative, per the project's budget sheet).

Throughput has two places to look: each segment's send/receive capability (CAN channel count and rate, Ethernet port rate) and internal backplane bandwidth — the latter caps "all segments fully loaded at once" and is sized at peak with margin (design-experience convention, illustrative). Routing tables commonly run from hundreds to thousands of entries (illustrative); channel counts commonly run four to eight CAN/CAN FD plus one to several Ethernet ports (typical magnitude, illustrative), which decides how many segments can attach and whether a second gateway is cascaded. If a cross-segment link carries signals that must align sampling instants, time synchronisation and scheduling are also needed — that layer belongs to [[tsn]] and [[signal-integrity]].

#### Key metrics or failure modes
Four anchors: forwarding latency (the critical cross-link's budget), throughput and backplane bandwidth (no drops at peak), routing-table/matrix consistency (the source of configuration errors), and allowlist completeness (missing entries = lost functions; wrong entries = security holes). Typical failure scene: routing table inconsistent with the signal matrix — "messages dropped at the gateway", presenting as "the peer receives nothing while the source segment is fine" — the check walks "comes in, goes out, content right".

The four failure classes look different: latency reports "slow response" rather than an error; throughput drops frames at peak and drives error counters up; consistency leaves one signal stuck at its default on the peer while the source segment's analyser sees it fine; allowlist faults are intermittent. Two failure chains: a function placed on the wrong segment → real-time signals round-trip across segments → queueing at the gateway → latency over budget → function degraded; a signal-matrix revision → routing table not updated → messages silently dropped → "lost signal" rather than "fault reported". The common thread is that the gateway is not broken — suspect the configuration first, the hardware second.

Single-point failure deserves its own line: a central gateway failing cuts the whole vehicle's communication; safety-related architectures either duplicate the gateway or route critical links around it (see [[fail-operational]], [[redundancy-architecture]]). The criterion is consequence, not probability — if the consequence is a disabled vehicle, it must be designed away at the architecture stage.

#### When not to use it
Within a single segment no gateway is needed — gateways exist only at "boundaries"; communication solvable in-segment should not cross (the topology principle, see [[network-topology-design]]).

Three misuses: treating the gateway as a compute node (routing is carriage; putting business logic in it creates a new coupling point); using the gateway to patch a topology mistake (splitting what belongs in one segment adds latency and configuration cost permanently); using the gateway for per-message deep processing (every added layer adds latency and failure surface). Conversely, do not rush to split just because "the gateway is a bottleneck": a centralised gateway's value is unified configuration, unified diagnostics and unified security policy — as long as cross-segment traffic is controllable and the latency budget holds, it is more maintainable than a set of independent forwarding points.

#### Boundaries and adjacent topics
This card covers only the gateway's role and positioning, its routing and conversion mechanisms, parameters and failure criteria. Segment partitioning and topology belong to [[network-topology-design]]; message semantics and the signal matrix to [[dbc-signal-matrix]]; protocol details to [[can-bus]], [[can-fd]], [[automotive-ethernet]], [[someip]]; diagnostic protocols to [[uds-diagnostics]], [[doip]]; message authentication to [[secoc]]; the security framework to [[automotive-cybersecurity]]; sleep and wake-up to [[network-management]]; fail-operational and redundancy to [[fail-operational]], [[redundancy-architecture]]; architecture shapes to [[domain-centralized-arch]], [[zonal-architecture]], [[sdv-architecture]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gateway's four jobs: routing (table-driven forwarding), protocol conversion (CAN↔Ethernet), filtering (allowlist gate), diagnostic routing (distribution to segments); forwarding latency annotated as the cross-segment adder">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Gateway: bridge plus customs</text>
  <rect x="30" y="80" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="70" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">CAN segment</text>
  <rect x="160" y="72" width="90" height="60" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="205" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">Gateway</text>
  <text x="205" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">route · convert · filter</text>
  <rect x="300" y="80" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="340" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">Ethernet segment</text>
  <path d="M 110 102 h 50 M 250 102 h 50" stroke="var(--gray-4)"/>
  <path d="M 155 98 l 8 4 l -8 4 Z" fill="var(--gray-4)"/>
  <path d="M 245 98 l 8 4 l -8 4 Z" fill="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="152" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="114" y="169" text-anchor="middle">allowlist: security and load gates</text>
    <rect x="206" y="152" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="277.9" y="155" text-anchor="middle">forward latency = cross-segment adder</text>
  </g>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">three steps: came in? goes out? content right?</text>
  <text x="200" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">routing-table/matrix mismatch = the top drop source</text>
</svg>
```

### 一句话
The gateway does "routing, conversion, filtering, diagnostic distribution" — the adder of cross-segment latency and security's first gate; cross-segment faults walk "in, out, correct".

### 使用场景
**什么时候用**
- Cross-segment communication design and configuration reviews
- Tracing "peer receives nothing, source fine" faults at the gateway
- Designing network security's first gate (allowlists)
- After segment partitioning is settled: how many gateways, where, and who doubles up
- Admission, concurrency and throughput accounting for diagnostic and flashing channels
- Single-point-failure review: must critical links pass through the gateway

**什么时候不用**
- In-segment communication
- Traffic solvable in-segment — do not manufacture crossings
- Putting business logic in the gateway — it is not a compute node
- Using the gateway to patch a topology error — fix the topology, do not add forwarding

### 主线位置
当前: 4
标题: Vehicle architecture chain: function to vehicle
说明: The gateway is the communication-signals stage's hub

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Gateway versus router**：in-vehicle "routing" is mostly application-layer message forwarding (signal/message level); layer-3 IP routing appears only between Ethernet domains — same word, different layers.
- vs **Gateway versus domain controller**：the gateway may be a domain controller wearing two hats (one chip, two roles) or standalone — per traffic and security needs (see [[domain-controller]]).
- vs **Allowlist filtering versus SecOC**：the allowlist is "identity coarse-sieve" (who may cross); SecOC is "content fine-check" (message authenticity, see [[secoc]]) — two complementary layers.
- vs **Switch versus gateway**：a switch moves frames at layer 2 by address table within one protocol and does not re-pack (see [[automotive-ethernet]]); a gateway must re-frame across protocol boundaries — "carrying" and "translating" are two different jobs.

### 选择题
A cross-segment message is "sent normally on the source segment, never received on the target". The soundest check order?
- A. Replace the gateway hardware directly
- B. Walk three steps: did it reach the gateway → does the routing table permit forwarding → is the converted content correct
- C. Reflash the whole network
- D. Lower the message period
答案: B
解析: Cross-segment faults follow the gateway's three steps — "came in (source to gateway), goes out (routing table permits), content right (conversion correct)"; routing-table/matrix mismatch is the most common drop cause, and hardware (A) is usually innocent.

### 接下来学什么
- [[dbc-signal-matrix]] —— the routing table's configuration source
- [[secoc]] —— the message defense beyond the gateway
- [[doip]] —— the gateway's diagnostic-routing duty
- [[network-management]] —— the coordinator of cross-segment sleep and wake-up
- [[fail-operational]] —— coping with the gateway's single-point failure

### 来源
- Vehicle gateway design specification (name reference)
- Gateway routing-table management guide (name reference)
