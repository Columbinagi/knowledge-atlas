## 420. Diagnostics over IP (DoIP)

- id: `doip`
- 主题: `t4`

### 你可能会说

> The Ethernet backbone is in place — diagnostics still riding CAN?

### 是什么
DoIP (Diagnostics over Internet Protocol — carrying UDS diagnostics over the vehicle Ethernet/TCP-IP, ISO 13400, name reference) is the wideband upgrade of the diagnostic channel. It exists because large OTA packages and full-vehicle diagnostic collection crawl on CAN (rate and frame-length limits); once the Ethernet backbone is in place, diagnostics migrate naturally to IP: big bandwidth, routable, cloud-connectable. It is the carrier-layer upgrade of diagnostics: what a tester can do is still decided by UDS; how fast it runs and whether it can connect remotely are decided by DoIP and the in-vehicle IP network.

### 别名
DoIP、Diagnostics over IP、Ethernet diagnostics、13400 (name reference context)、IP diagnostics

### 正文分点
#### Principle
Three core mechanisms: (1) vehicle discovery (tester and vehicle find each other — broadcast probes or VIN queries: "who is on the car, at which IP"); (2) routing activation (the tester asks the gateway to route diagnostics to a target ECU — the gateway is DoIP's traffic hub); (3) UDS over TCP/UDP (service semantics unchanged, carrier now IP — bulk transfers no longer bound by CAN frame limits). The speed gain is order-of-magnitude: OTA flashing compresses from hours to minutes (typical deployments as of 2026, bandwidth-dependent).

The message structure is the foundation: DoIP wraps UDS messages in a thin header — protocol version and its bitwise complement, payload type (distinguishing discovery, routing activation, diagnostic message, alive check and entity status request), and a 4-byte payload length; a diagnostic message then carries source and target logical addresses of two bytes each. An IP address only answers "which machine"; the logical address answers "which ECU" — vehicle-wide logical addresses are assigned by the OEM and routing inside the car follows them. The thin header plus logical addresses decouple carrier from semantics: the carrier can be upgraded without touching UDS service semantics, and UDS can add services without touching the carrier.

Each of the three steps solves a concrete problem. At discovery, the vehicle may announce itself proactively (VIN, logical addresses, entity identification), and a tester may send vehicle identification requests (UDP broadcast or directed queries) to collect replies — solving how two sides that share no configuration table shake hands the first time. At routing activation, the tester sends a request over TCP to the DoIP entity (usually the gateway), carrying the source address and an activation type (default diagnostic, emissions-related regulatory, central security — name reference); the entity checks whether the source address is permitted, whether it is already in use and whether the type is allowed, and on success binds source address to connection, after which diagnostic messages are routed by source address. Rejections return a rejection code, so the field can tell "address not paired" from "insufficient privilege".

Discovery and diagnostics part ways on transport: discovery and announcements use UDP — connectionless, one request can collect many replies, naturally suited to broadcast; diagnostic sessions use TCP — reliable and ordered, with retransmission and flow control left to the protocol stack. Flashing cannot lose packets; discovery does not need a connection. The price is that TCP is stateful: an abnormal tester disconnect leaves a half-open connection holding a source address and connection quota, cleaned up by alive checks and keep-alives.

The order-of-magnitude difference can be computed: classic CAN at 500 kbit/s with 8 bytes of payload per frame yields effective throughput in the tens of KB per second (calculated, indicative); 100 Mbit/s Ethernet at about 70% payload efficiency gives roughly 8 MB per second (calculated). For a GB-scale flash package the link takes hours on the former and minutes on the latter; add ECU flash erase and verification time (typical magnitude: seconds per block) and the bottleneck moves from the link to the ECU write side — the marginal return of further bandwidth upgrades declines, and volume DoIP flashing is often paired with parallel flashing and delta packages (see [[ota-update]]).

#### Key parameters and typical magnitudes
Rate and throughput: DoIP does not specify the link rate; it runs on automotive Ethernet — 100 Mbit/s and 1 Gbit/s are the volume mainstays (typical magnitude, name reference). Effective throughput must deduct TCP/IP headers, a dozen-odd bytes of DoIP header per message and TCP window waits; the actual flashing rate is set by the slowest of tester, gateway and target ECU — 100 Mbit/s links commonly see several MB per second and 1 Gbit/s reaches tens of MB per second (indicative).

Port and addressing: the entity listens on port 13400 over both UDP and TCP (name reference) — UDP for discovery and announcements, TCP for activation and diagnostic messages. IP assignment comes as DHCP, static or link-local autoconfiguration variants (name reference): production lines mostly use static addresses or MAC-bound DHCP, aftermarket direct connections rely on autoconfiguration, and a mismatch is the usual cause of "cannot find the car".

Concurrency and timeouts: the number of simultaneously active connections is usually capped (typical magnitude: a few to a dozen or so, per gateway specification), so activation beyond the limit is rejected when several stations diagnose at once; response and activation timeouts follow UDS timers and entity configuration (typical magnitude: tens of milliseconds to seconds, per ECU diagnostic specification), and remote diagnostics stack car-cloud latency on top. The payload length field is 4 bytes; the practical ceiling is set by buffering and ECU receive capability (not public, per specification).

#### What it does
The fast channel for OTA firmware packages, bulk collection of full-vehicle diagnostics (cloud remote diagnostics), production-takt optimization (faster EOL). DoIP plus OTA is foundational infrastructure of the software-defined vehicle.

On the link it is the carrier channel between off-board diagnostic equipment and in-vehicle ECUs: a tester connects to OBD or a production tool, enters the in-vehicle Ethernet through the gateway's DoIP entity, and is routed to the target ECU by logical address; if the target hangs on CAN, the gateway converts DoIP to CAN diagnostic messages (see [[gateway]]). So DoIP is not a single protocol but the combination of diagnostic entry, gateway routing and the in-vehicle network. Four usage classes rise in bandwidth and security demand: aftermarket readout, production EOL commissioning, OTA flashing and cloud remote diagnostics.

#### Deployment and connection sequence
The field sequence runs: connect the diagnostic port → wake up (on a sleeping vehicle the diagnostic port often carries an activation line that wakes the diagnostic network — name reference; without it discovery gets no answer) → assign IP → UDP discovery (confirm the car is there, get logical addresses and VIN) → TCP to port 13400 → routing activation (pick target and activation type) → send UDS services → end the session, disconnect, release the source address. Every failure looks the same in the field, "cannot connect", so troubleshooting must locate the step.

The vehicle side configures four things: the gateway's DoIP routing table (logical address to segment or ECU), the source-address allow list (who may activate and which targets they may reach), the concurrency cap and timeouts, and diagnostic VLAN and port filtering (industry practice). Remote diagnostics goes through the T-Box channel instead; port 13400 must not be exposed outside the vehicle (see [[telematics-module]]).

The three deployment forms share one protocol and differ in admission: production lines chase takt time, pre-configuring address tables and often skipping discovery for a direct connect; aftermarket testers vary widely and rely on standard address ranges and OEM authorization, emphasizing compatibility and authentication; remote use emphasizes identity, approval, logging and least privilege.

#### Key metrics or failure modes
Four anchors: vehicle-discovery reliability (tester cannot find the car or finds the wrong one — discovery robustness), routing-activation security (who may activate diagnostic routing — unauthenticated activation is an attack surface), TCP session management (concurrent diagnostic sessions' resource control), and coexistence with CAN diagnostics (legacy tools during transition). Typical failure scene: missing routing-activation authentication — "anyone on the Ethernet can activate routing and flash ECUs", the top security review item of DoIP deployments (see [[automotive-cybersecurity]]).

Layer-by-layer attribution is faster: link and IP layers — cable faults, IP conflicts and VLAN blockage show as no discovery reply or a failed TCP connect; transport layer — activation rejected (source address unauthorized or unpaired, type not allowed), connection slots full, half-open connections piling up; session layer — activation succeeds but diagnostics time out, so check the gateway routing table and whether the target ECU is online; application layer — service unsupported or preconditions unmet, showing as "connects but cannot flash". Three common misjudgements: blaming the link for slow flashing (the bottleneck is often erase and verification), blaming the network for activation failure (mostly address tables and activation types), and blaming DoIP for intermittent remote failures (check certificates and the carrier network first).

#### Quality and failure criteria
Verification has three layers: conformance — protocol conformance of the header, discovery, activation, alive check and entity status request, on both tester and gateway sides; performance — discovery and activation time, throughput, concurrent connection count, long-session stability; security — unauthorized source addresses rejected, over-privileged targets rejected, bad certificates rejected, audit logs complete. Thresholds follow OEM diagnostic specifications and gateway technical agreements; this card gives no universal numbers.

The failure chain to watch: routing activation without authentication → any entrant can activate → any ECU can be flashed or tampered with → control logic is changed. The other end is inadequate diagnostic-domain isolation — once the diagnostic VLAN and functional VLANs are bridged, the attack surface of the diagnostic port expands to the whole vehicle. Two lines of defence go together: activation authentication plus segment isolation; in response, cut the diagnostic port and remote channel first, then check certificates, allow lists and firmware integrity.

#### When not to use it
Legacy vehicles without Ethernet backbone (cost and retrofit); markets where aftermarket tools remain CAN-centric during transition — DoIP is "the natural migration once the backbone exists", not a mandate.

One more: be cautious where determinism requirements are extreme — TCP queueing and retransmission have no upper bound, so when diagnostics share the network with functional traffic, bulk flashing may eat into the time budget of critical flows (see [[tsn]]); separate it with VLANs, priorities or a dedicated diagnostic window.

#### Boundary and adjacent content
This card covers only DoIP's discovery, routing activation, carriage and deployment, plus its parameters and failure criteria. UDS service semantics, sessions and security access belong to [[uds-diagnostics]]; Ethernet physical layer and determinism mechanisms belong to [[automotive-ethernet]], [[ethernet-phy]] and [[tsn]]; gateway routing and protocol conversion belong to [[gateway]]; the car-cloud link belongs to [[telematics-module]]; OTA distribution and vehicle-side flashing belong to [[ota-update]] and [[bootloader]]; the security framework belongs to [[automotive-cybersecurity]] and in-vehicle message authentication to [[secoc]]; calibration protocols belong to [[xcp-calibration]]. Vehicle-level OTA strategy and the E/E architecture belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="DoIP three steps: vehicle discovery (broadcast probes or VIN query) → routing activation (gateway grants access to the target ECU) → UDS over TCP bulk transfer, with routing-activation authentication flagged as the top security item">
  <text x="231" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">DoIP in three steps: find the car → activate routing → run big packets</text>
  <rect x="24" y="70" width="100" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="74" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">Tester</text>
  <text x="74" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">cloud/line/aftermarket</text>
  <rect x="160" y="70" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="205" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">Gateway</text>
  <text x="205" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">routing-activation hub</text>
  <rect x="286" y="70" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="331" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">Target ECU</text>
  <text x="331" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">UDS over TCP</text>
  <path d="M 124 88 h 36 M 250 88 h 36" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="140" width="110" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="85" y="155" text-anchor="middle">① discovery</text>
    <text font-size="12" x="85" y="170" text-anchor="middle">broadcast / VIN</text>
    <rect x="146" y="140" width="110" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="201" y="155" text-anchor="middle">② route activation</text>
    <text font-size="12" x="201" y="170" text-anchor="middle">authenticated entry</text>
    <rect x="262" y="140" width="110" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="317" y="155" text-anchor="middle">③ UDS over IP</text>
    <text font-size="12" x="317" y="170" text-anchor="middle">bulk in minutes</text>
  </g>
  <text x="217.8" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">unauthenticated route activation = attack surface: top review item</text>
  <text x="200" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">OTA flashing: hours on CAN → minutes on Ethernet</text>
</svg>
```

### 一句话
DoIP puts UDS on the Ethernet backbone — find the car, activate routing, run big packets; OTA moves from hours to minutes, and routing-activation authentication is its security lifeline. Bandwidth decides how fast it runs, while routing-activation authentication and diagnostic-domain isolation decide how safe it is.

### 使用场景
**什么时候用**
- Fast flashing of OTA firmware packages
- Bulk full-vehicle diagnostic collection and remote diagnostics
- Production-line EOL speedup
- One diagnostic protocol stack shared by aftermarket testers and the production line
- Vehicle-side entry for remote diagnostics and predictive maintenance

**什么时候不用**
- Legacy vehicles without Ethernet backbone
- Transition markets with CAN-centric tools
- Low-frequency diagnostics of a single small ECU — CAN diagnostics is cheaper
- Shared-network cases with extreme determinism that cannot be isolated — design a diagnostic window first

### 主线位置
当前: 4
标题: Communication chain: signal to cloud
说明: DoIP belongs to services and diagnostics — the diagnostic channel's wideband upgrade

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **UDS versus DoIP**：UDS is "what is said" (service semantics, see [[uds-diagnostics]]), DoIP is "how it is carried" (IP transport) — protocol layering, each minding its half.
- vs **DoIP and remote diagnostics**：DoIP is the in-car diagnostic channel's IP-ization; "remote diagnostics" is the car-to-cloud link (via T-Box) — DoIP in the car, cloud outside, joined through the T-Box.
- vs **Routing activation versus network routing**：DoIP's "routing activation" is diagnostic-session admission (application-layer concept), not layer-3 routing — same word, different meaning.
- vs **DoIP and OTA flashing**：DoIP is the diagnostic carrier channel — it governs how a flash package gets into the car; OTA is the whole machinery of distribution, version orchestration and rollback — it governs what is delivered and which version (see [[ota-update]]). One is the pipe, the other is the goods.

### 选择题
A vehicle's OTA channel runs DoIP; the security review demands "routing activation must be authenticated". Without it, the most direct attack consequence?
- A. Navigation unusable
- B. Anyone on the vehicle Ethernet can activate routing and flash or tamper any ECU
- C. Climate control fails
- D. Fuel economy drops
答案: B
解析: Routing activation is the diagnostic channel's master switch — without authentication, "flash any ECU" is exposed to any entrant; the top DoIP security item, with the other options unrelated to the diagnostic channel.

### 接下来学什么
- [[uds-diagnostics]] —— the service semantics DoIP carries
- [[telematics-module]] —— the vehicle-side exit for cloud diagnostics
- [[automotive-cybersecurity]] —— the authentication framework
- [[gateway]] —— forwarding and protocol conversion of diagnostic messages

### 来源
- ISO 13400 diagnostics over IP standard (name reference)
- DoIP deployment and security design guide (name reference)
