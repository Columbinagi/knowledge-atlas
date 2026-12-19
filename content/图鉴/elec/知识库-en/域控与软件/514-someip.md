## 514. SOME/IP

- id: `someip`
- 主题: `t5`

### 你可能会说

> Controllers used to exchange "signals" — now they exchange "services". How is a service defined?

### 是什么
SOME/IP (Scalable service-Oriented MiddlewarE over IP — an IP-based service middleware packaging functions as discoverable, subscribable, callable "services", AUTOSAR specification, name reference) is the standard protocol of service-oriented communication. It exists because signal-style communication (predefined signal matrices) cannot express "where the service is, what methods it has, which events to subscribe"; service orientation turns communication from "fixed wiring" into "dynamic discovery". In engineering terms it is the umbrella name for three things: the interface contract, the serialization format and the discovery mechanism.

### 别名
SOME/IP、Service middleware、Service-oriented communication、SD protocol (service discovery)

### 正文分点
#### Principle
The service's three elements: methods (request-response calls — "compute this trajectory for me"), events (publish-subscribe notifications — "status changed, telling you proactively"), and fields (readable-writable state). The service discovery (SD) protocol lets providers broadcast "here is what I offer" and consumers subscribe "here is what I want" — communication relationships form dynamically at runtime, not fixed at build time. The transport rides UDP/TCP (see [[automotive-ethernet]]).

The three are three semantics: a method asks "what is the result" and may also be fire-and-forget; an event says "I changed" and the provider does not care who listens; a field says "what is the state now" and may carry read, write and change notification. Interface design starts from the semantics — method or field — which decides the behaviour on failure.

The deeper change is the separation of location from interface: signal-style ties at build time to "which frame, which bit"; service orientation agrees only on the interface and error codes, and who provides at which endpoint is decided by deployment and discovery — hence portable, multi-instance, implementation-replaceable; the cost is one more runtime layer of discovery and serialization (see [[soa]]).

#### What it does
Service interactions between ADAS and cockpit domain controllers, the communication base of the AUTOSAR Adaptive Platform (AP; ara::com mapped to SOME/IP, see [[autosar-ap]]), cross-vendor software integration (the service interface as contract). It is the standard automotive realization of Service-Oriented Architecture (SOA, see [[soa]]).

In engineering terms it delivers four classes of things: cross-domain function calls (the cockpit asking ADAS for perception results), event push, cross-vendor integration (each side implements and calls to the interface, integration verifies only the contract), and multi-instance, portable deployment. The overhead per call is fixed — the finer the services are cut, the higher the communication share.

#### Message and wire format
A message is "a 16-byte fixed header + payload". The header carries the message ID (service ID plus method/event ID), length, request ID, protocol version, interface version, message type and return code; the type distinguishes request, fire-and-forget request, notification, response and error response (the error code explains why — unknown method, service unreachable, timeout, version mismatch).

The payload is serialized per the interface: big-endian by default, aligned and padded per type, strings and arrays with length prefixes. The cross-implementation traps concentrate here — a mismatch in endianness, padding, length or width gives shifted fields and garbled values, and often no error at all.

UDP suits events and short requests: low overhead, multicast-capable, may drop packets; TCP suits large payloads and reliable ordered responses, at the cost of head-of-line blocking — when a big response stalls, events on the same connection are delayed with it. The UDP payload is bounded by the MTU (typical magnitude: with an MTU of 1500, the effective payload stays within about 1,400 bytes); beyond that it is segmented (SOME/IP-TP), and the more segments, the higher the reassembly risk.

#### How service discovery (SD) works
SD is a discovery protocol over UDP; its messages consist of "entries + options": entries state intent (find a service, offer a service, stop offering, subscribe to an event group, acknowledge or reject a subscription), options carry endpoints and multicast addresses. Providers broadcast services in "initial wait → repetition → steady period"; consumers subscribe, and events are pushed only after the provider acknowledges. The duration of each phase and the entry TTL are configuration items, set per project and network scale — there is no universal fixed value.

Discovery-layer problems disguise themselves as business problems: multicast filtered by a switch, a wrong endpoint or TTL, the consumer starting before the provider, a firewall blocking UDP — the symptom is the business reporting "service not ready", with no error.

Convergence time is the moment the function becomes usable; vehicle power-up and power-down, staggered domain-controller startup and OTA reboot all live through it: consumers enable the function on the availability callback, or fall back to defaults and a degraded strategy; tuned too aggressively it builds a broadcast storm, too slowly it slows startup — tune it on measurement.

#### Versions and contracts: the cross-vendor agreement
The interface description is the single source of truth: service ID and instances, method signatures, events and event groups, field read-write notification, data types and error codes (the AUTOSAR ecosystem uses arxml). Code skeletons and proxies are generated by tools; hand-editing generated output means bypassing the contract, and the next generation overwrites it.

Versions must be split into three levels: the protocol version (message semantics — on mismatch the middleware rejects and returns "protocol version mismatch"), the interface version (the service interface's own version — mismatch returns "interface version mismatch"), and the deployment configuration version. Talk about them as one and you get "the versions are obviously the same" yet they do not match.

Backward-compatible evolution (adding methods, adding events, adding optional fields, only extending without changing semantics) keeps old consumers running; breaking changes must bump the interface version and let old and new coexist (dual version or adapter layer). Cross-vendor integration must write interface freeze and change process into the contract — "after one side upgrades, the other fails to parse" is what a missing process costs.

#### How to use it: from interface definition to series production
The chain: requirements → interface description → generate proxies and skeletons → assign service IDs, instances and endpoints → deployment configuration → integration and joint debugging (discovery first, then business). The description, the generated code and the deployment configuration are version-locked; any drift gives "the code is right, the running system is not".

Four criteria: granularity (coarse reduces round trips), event period (set by rate of change — do not use it as a real-time signal), the field-versus-method choice (state sync via field or event, commands via method, no polling), payload (large objects over TCP or segmented — do not stuff them into multicast events).

Typical magnitudes (indicative): an in-domain Ethernet method round trip is at the millisecond level, event periods commonly tens of milliseconds to hundreds of milliseconds, and the message header a fixed 16 bytes. These are magnitudes, not promises; acceptance looks at the measured latency distribution and packet loss rate.

#### Key metrics or failure modes
Four anchors: service version management (interface-change compatibility strategy — what happens when old consumers meet new services), SD convergence time (discovery and subscription setup latency — shaping startup order design), serialization overhead (the CPU and bandwidth cost of data packing), subscription lifecycle management (cleaning dead subscriptions — leaks exhaust resources). Typical failure scene: incompatible service versions — "after one side upgrades its service definition, the other fails to parse"; interface contracts (version negotiation) are the design discipline.

Failures line up by layer: version incompatibility (parse failure or an error return code — the most common), discovery blocked, subscription unacknowledged or expired (no events, "values do not refresh"), large-message segmentation loss, TCP head-of-line blocking (events jitter during a big response), serialization misalignment (shifted fields, absurd values), subscription leak (dead subscriptions hold resources), SD storm.

Troubleshooting starts with a packet capture: first check whether the service is being offered and whether endpoints and TTL are right, then whether the subscription is acknowledged, and only then the business payload — faster than reading code.

#### Security and cost
SOME/IP does no authentication, encryption or integrity protection: whoever can join the network can send requests and subscribe to events — the service endpoint is a ready-made attack surface. End-to-end protection of safety-relevant data must be layered on separately (see [[asil-functional-safety]], [[safety-mechanisms]]); authenticity relies on mechanisms such as SecOC or transport-layer encryption (see [[secoc]], [[automotive-cybersecurity]]).

The cost is real too: discovery, serialization and scheduling add a layer of overhead, the service stack occupies appreciable Flash and RAM on mid-to-low-end MCUs, and debugging is harder than with a signal matrix. The value is cashed in only when "function ownership changes, cross-vendor, multi-instance" holds.

#### When not to use it
Hard-real-time millisecond small signals (current-loop samples) — SOME/IP's discovery and serialization overhead does not fit; signal communication remains its partner, not its replacement — "services run the business, signals run the real time".

And several more: fixed-topology simple signal exchange (the matrix is more direct and easier for static timing analysis); small nodes that cannot run the service stack; deterministic latency required without a Time-Sensitive Networking (TSN) guarantee (see [[tsn]]); an ecosystem that has already chosen DDS (see [[dds-middleware]]); only point-to-point bulk data transfer (the diagnostic channel is more direct, see [[doip]]).

#### Boundary
This card covers only SOME/IP — its protocol model, discovery, serialization and engineering usage. Service-architecture trade-offs belong to [[soa]]; AP and ara::com to [[autosar-ap]]; DDS to [[dds-middleware]]; Ethernet and TSN to [[automotive-ethernet]] and [[tsn]]; the signal matrix to [[dbc-signal-matrix]]; communication security to [[secoc]] and [[automotive-cybersecurity]]; end-to-end protection to [[asil-functional-safety]]; network management and routing to [[network-management]] and [[gateway]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SOME/IP service elements: services comprising methods (request-response), events (publish-subscribe) and fields (state), the SD protocol letting providers broadcast and consumers subscribe, communication forming dynamically">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SOME/IP: functions become discoverable services</text>
  <rect x="8" y="44" width="146" height="98" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="81" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">service provider</text>
  <text x="81" y="79" font-size="12" fill="var(--text-2)" text-anchor="middle">methods · events</text>
  <text x="81" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">fields</text>
  <text x="81" y="113" font-size="12" fill="var(--text-2)" text-anchor="middle">SD broadcasts</text>
  <text x="81" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">"I offer"</text>
  <rect x="246" y="44" width="146" height="98" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="319" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">service consumer</text>
  <text x="319" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">subscribes · calls</text>
  <text x="319" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">"I want these"</text>
  <path d="M 154 70 h 92" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="58" font-size="12" fill="var(--text-2)" text-anchor="middle">SD discovery</text>
  <path d="M 154 134 h 92" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">dynamically</text>
  <text x="200" y="99" font-size="12" fill="var(--text-2)" text-anchor="middle">formed</text>
  <text x="200" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">communication</text>
  <g font-size="12" fill="var(--text-2)">
    <rect x="8" y="160" width="188" height="40" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="102" y="176" text-anchor="middle">versus signals: dynamic</text>
    <text x="102" y="191" text-anchor="middle">versus fixed wiring</text>
    <rect x="204" y="160" width="188" height="40" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="298" y="176" text-anchor="middle">post: the standard</text>
    <text x="298" y="191" text-anchor="middle">realization of SOA</text>
  </g>
  <text x="200" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">service version contracts = the cross-vendor contract</text>
</svg>
```

### 一句话
SOME/IP packages functions into "discoverable, subscribable, callable" services — communication shifts from build-time wiring to runtime handshake; discovery fixes location, serialization fixes bytes, contracts fix versions, and the service contract is the cross-vendor agreement.

### 使用场景
**什么时候用**
- Business service interactions between domain controllers
- The AP applications' communication base
- Cross-vendor integration (service interfaces as contracts)
- Functions needing runtime discovery and multi-instance deployment (service location not fixed at build time)
- Service interfaces that evolve with OTA and need version negotiation
- Cross-domain function collaboration (cockpit and ADAS, body and central compute)

**什么时候不用**
- Hard-real-time millisecond signals — overhead does not pay
- Fixed-topology simple signal exchange — the matrix is more direct
- Tiny sensor and actuator nodes that cannot run the service stack
- Networks demanding deterministic latency without a time-sensitive-network guarantee
- Projects whose ecosystem has already chosen DDS — two discovery systems side by side are a burden
- Pure point-to-point bulk data transfer — raw TCP or the diagnostic channel is more direct

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: SOME/IP is the base-software stage's service protocol

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Signal-style communication (DBC/matrix)**：signals are "fixed wiring" (frozen at build), services are "dynamic handshake" (runtime discovery, see [[dbc-signal-matrix]]) — two communication paradigms in partnership.
- vs **SOME/IP versus DDS**：SOME/IP is the AUTOSAR-family service protocol (mainstream ecosystem), DDS is data-centric distribution (richer QoS, see [[dds-middleware]]) — two service-oriented routes.
- vs **SD discovery versus DNS**：SD is in-vehicle domain service discovery (UDP broadcast plus subscription) — DNS-like semantics, automotive-tuned mechanism.
- vs **SOME/IP versus ara::com**：ara::com is the AP's application programming interface (the abstraction layer), SOME/IP is one of its optional network bindings — "how to call" and "how to transmit" are not one layer.

### 选择题
In a cross-vendor integration, "vendor A upgrades its service definition and vendor B's application fails to parse". The most fundamental governance?
- A. Demand A roll back
- B. Service-interface contracts and version negotiation — interface changes evolve per compatibility policy, both sides develop to the contract
- C. Add bus bandwidth
- D. Disable service discovery
答案: B
解析: Cross-vendor integration rests on interface contracts — service version management (backward-compatible evolution plus negotiation) keeps change orderly; rollback (A) treats symptoms, C/D are unrelated to the missing contract.

### 接下来学什么
- [[soa]] —— the architectural panorama of service orientation
- [[dds-middleware]] —— the other service route
- [[automotive-ethernet]] —— SOME/IP's transport base
- [[autosar-ap]] —— how service communication is used in the AP

### 来源
- AUTOSAR SOME/IP specification (name reference)
- Service-oriented architecture implementation guide (as of 2026, name reference)
