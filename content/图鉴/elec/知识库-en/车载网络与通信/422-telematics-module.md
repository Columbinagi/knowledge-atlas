## 422. Telematics Module

- id: `telematics-module`
- 主题: `t4`

### 你可能会说

> Remote unlock, online navigation, OTA — what does the car's connected "antenna baby" look like?

### 是什么
The telematics module (T-Box — an in-vehicle connectivity unit integrating 4G/5G cellular, GNSS positioning and sometimes C-V2X, connected inward to the vehicle network and outward to the carrier network via antennas) is the car's only always-on bridge to the cloud. It exists because the internal network (CAN/Ethernet) and the outside world (cellular) need a "resident, secure, manageable" translator and beachhead between them. Physically it may be a standalone box or a board soldered into the cockpit domain controller or gateway — as long as constant power, the SIM and outward connectivity still belong to it, its role is unchanged.

### 别名
T-Box、Connected-vehicle terminal、Telematics unit、Remote communication controller

### 正文分点
#### Principle
Three-layer structure: the cellular modem (4G/5G air interface to carriers), an application processor (car-cloud protocols, security modules, local business logic), and vehicle interfaces (CAN/Ethernet into the car). Security is the soul: TLS channels to the cloud, message authentication toward the vehicle (the T-Box is the gate through which "external commands enter the internal network" — see [[secoc]]), and independent power management (listening while the vehicle sleeps — see the vehicle power view in [[low-power-design]]).

Why three layers: the modem only speaks the air-interface stack and RF, while the application processor runs a full operating system, the car-cloud protocols and business logic — their compute and real-time demands differ. Integrating baseband and application processing into one SoC saves cost and board area, but binds the connectivity failure domain to local business: a runaway module can take local services down with it.

The car-cloud link is session-based rather than dialed per use: on power-up the module initializes, authenticates the SIM, registers on the network and establishes a data session, then opens a long connection to the cloud platform (often MQTT-class messaging over TLS), kept alive by heartbeats; command downlink and data uplink both reuse that connection. After a drop it reconnects with backoff — tunnels, basements and mountain passes are routine, so reconnection and caching cost more engineering than the connection itself.

#### Hardware composition and form factor
Opening a standalone T-Box usually reveals: the cellular module (baseband and RF front end), an application processor, a GNSS receiver chip, power management (12 V constant-power conversion), storage, a security chip (keeping keys and certificates), a backup battery (holding emergency call alive when main power is cut), and in-car interfaces such as CAN/CAN FD, LIN and Ethernet. Antennas usually live outside the box: cellular main and diversity antennas plus the GNSS antenna run through feeders to the roof or windshield.

The form factor is changing: in centralized E/E architectures, connectivity is increasingly packaged as a daughter board soldered into the cockpit domain controller or central gateway, saving one ECU and a harness run — at the cost of making connectivity faults harder to isolate from cockpit or gateway faults. Standalone box versus integrated board is ultimately a trade between replaceability and fault isolation on one side, cost and weight on the other.

#### Cellular standards and the air interface
On the cellular side, terminals are tiered by capability: Cat.1 is in the 10 Mbps downlink class, enough for remote control, location reporting and light data; Cat.4 is in the 150 Mbps downlink class, for large OTA packages and in-car hotspots. 5G eMBB targets high bandwidth, while RedCap (reduced-capability 5G) is the middle tier for terminals that want low latency without full bandwidth. These are order-of-magnitude figures; actual rates vary with network configuration and signal quality.

Latency deserves a plain statement: end-to-end round trips on public cellular are typically in the tens-of-milliseconds class, with high jitter that varies with coverage. That suits command plus acknowledgement, not hard real-time control — remote parking or remote driving must keep a vehicle-side safety fallback; safety cannot be staked on public-network latency. On GNSS, multi-constellation reception (GPS, BeiDou, GLONASS, Galileo) improves the visible-satellite count in urban canyons; single-point positioning is in the meter class, and network RTK or satellite-based augmentation reaches sub-meter and even centimeter class (order-of-magnitude, depending on the correction service).

#### Car-cloud protocol and data plane
The car-to-cloud path is usually connection plus messaging: TLS builds the encrypted channel, MQTT-class publish/subscribe runs on top, the cloud publishes commands per topic and the car reports data per topic; commands carry one-time credentials and timestamps against replay, and data is cached locally during outages and back-filled on reconnect. Remote diagnostics bridges the car-cloud link to in-car DoIP (see [[doip]]) — the T-Box is the operator, not the diagnostic protocol itself.

#### What it does
Remote control (unlock, climate precondition — cloud commands via T-Box into the car), the OTA cloud-entry point (see [[ota-update]]), emergency call (eCall-class safety services), location and fleet data return. It is also cybersecurity's first boundary — the concentrated point of the external attack surface.

Emergency call is the baseline service — after a crash cuts power it must still go out on the backup battery, which makes backup-battery and antenna survival after impact a hard requirement.

#### Security architecture
Security is layered, not achieved by adding encryption: the boot chain verifies firmware signatures via secure boot; keys and certificates live in the security chip rather than ordinary storage; the cloud channel uses mutual TLS with a renewal and revocation path for certificates; commands toward the car are authenticated, and after entering the vehicle network they are narrowed to specific services by gateway firewalls and SecOC message authentication (see [[secoc]], [[automotive-cybersecurity]]).

The most common operational failure is not a broken cipher but an operations incident — expired certificates, a drifting vehicle clock, a stale root certificate — which knocks out remote functions wholesale. Certificate lifecycle management, key rotation and time synchronization are therefore operational musts, and a recovery path that does not depend on the remote channel (a diagnostic port or dealer tool) has to exist.

#### Power and sleep
The T-Box sits on constant power (still supplied after the vehicle is switched off), so it is naturally a major dark-current consumer. The typical strategy is deep sleep plus periodic wake: a timer wakes it for a short listening window to catch cloud and in-vehicle wake sources, and a command or event wakes the main processor; sleep current is typically targeted in the hundreds-of-microamps to a-few-milliamps class (indicative, varying with features and wake strategy). Deeper sleep saves more power, but sparser listening windows add to remote-command latency — this is where dark current trades against responsiveness.

The other side is low-voltage protection: a 12 V battery drained by constant-power devices is a classic field failure, so power management sets an undervoltage threshold per the vehicle strategy and disconnects or degrades below it instead of loyally listening on. For the whole-vehicle dark-current budget see [[power-budget]].

#### Key metrics or failure modes
Four anchors: network registration rate (connection keeping in weak-signal areas), security-channel strength (TLS versions and certificate management — weak crypto is an open door), sleep power (a constant-power device, see [[power-budget]]), command authentication (permission control from cloud commands into the car). Typical failure scene: expired certificates or weak TLS — "remote functions fail or communications degrade"; certificate lifecycle management is an operational must.

Two more metrics often overlooked: antenna/RF VSWR (a damaged feeder or water in a connector pushes VSWR up), and module temperature (mounted under the dash or at the windshield, summer sun raises cabin temperature high; overheating causes throttling or reset — thermal design must use the real thermal environment of the mounting location, not lab room temperature).

Other classic failure scenes: SIM out of credit or not activated (the network is found but no data session can be established); a vehicle RTC losing power and drifting, failing certificate validation; water in the antenna feeder or poor grounding (signal and positioning degrade together); a broken sleep policy keeping the unit awake (battery flat after a few days parked). Troubleshooting from the link layer toward the physical layer is usually faster: check module logs and registration state first, then certificates and time, then measure VSWR and dark current.

#### When not to use it
Low-cost models without connectivity needs (unconnected cars are a legal choice); and high-isolation scenarios may shrink the "connected unit" smaller and more independent — the T-Box's existence is a function of connectivity value. It is not a part where having one is always better than not: every added connectivity capability brings certification, subscription and security-operations cost, and eats more dark current.

#### Manufacturing and testing
On the line, end-of-line testing verifies the three connectivity basics in one pass: network registration and data session, GNSS positioning and time transfer, and TLS connection to the cloud; then dark current and antenna VSWR are measured. At vehicle level come scenario tests — basement, tunnel, weak coverage, reconnection after outage, sleep/wake cycles, and whether the backup battery can sustain emergency call after a crash cuts power. The common thread is that all of it must run over a real carrier network and real antennas — passing on the bench does not mean passing in the vehicle.

#### Regulation and compliance
Compliance is three nets: market access (type approval of module and vehicle, carrier acceptance testing), security (connected-vehicle cybersecurity requirements that bring remote control and OTA under supervision), and data (notice and consent for location and user data, storage and cross-border assessment). Details follow current documents and the target market; what matters for design is clear — security and data compliance are not after-the-fact patches, so auditable, switchable controls must exist at the architecture stage.

#### Boundary
Boundary: this card covers the T-Box only as a car-cloud unit — structure, protocols, security, power and failure criteria. Cellular RF and the antenna itself belong to [[vehicle-antenna]], OTA flow, partitioning and rollback to [[ota-update]], the vehicle cybersecurity architecture to [[automotive-cybersecurity]], in-vehicle message authentication to [[secoc]], near-field links (Bluetooth and Wi-Fi) to [[bt-wifi]], the diagnostic channel to [[doip]], and the whole-vehicle dark-current budget to [[power-budget]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="T-Box bridge role: cloud and cellular on the left, vehicle CAN/Ethernet on the right, the T-Box in the middle — TLS channel to the cloud, message authentication to the car, sleep listening and certificate management annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">T-Box: the car-cloud bridge, always on</text>
  <rect x="24" y="70" width="84" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="66" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">Cloud platform</text>
  <text x="66" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">remote · OTA</text>
  <rect x="150" y="66" width="100" height="68" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">T-Box</text>
  <text x="200" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">4G/5G modem</text>
  <text x="200" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">TLS · command auth</text>
  <rect x="292" y="70" width="84" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="334" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">Vehicle network</text>
  <text x="334" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">CAN / Ethernet</text>
  <path d="M 108 100 h 42" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 250 100 h 42" stroke="var(--brand)" stroke-width="2"/>
  <text x="112" y="92" font-size="12" fill="var(--text-2)">TLS</text>
  <text x="254" y="92" font-size="12" fill="var(--text-2)">auth</text>
  <path d="M 200 66 L 200 40" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="34" font-size="12" fill="var(--text-2)" text-anchor="middle">antennas: cellular + GNSS</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="160" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="177" text-anchor="middle">posts: remote · OTA entry · eCall</text>
    <rect x="204" y="160" width="156" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="163" text-anchor="middle">identity: the external attack surface's hub</text>
  </g>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">certificate lifecycle management = an operational must</text>
</svg>
```

### 一句话
The T-Box is the car-cloud bridge that never sleeps — remote control, OTA entry and emergency call all cross it; it is also the external attack surface's hub, so its security is half the vehicle's.

### 使用场景
**什么时候用**
- Remote services and OTA entry on connected models
- Emergency call and safety services
- Fleet and location data return
- Operating vehicles that need remote diagnostics and fault alerts
- Models offering online navigation and content services to the cockpit

**什么时候不用**
- Low-cost unconnected models
- High-isolation designs minimizing the connected surface
- Near-field-only use cases (Bluetooth key, phone projection) — no wide-area module needed
- Basic runabout models where regulation does not mandate it and users pay for no connected service

### 主线位置
当前: 5
标题: Communication chain: signal to cloud
说明: The T-Box is the wireless-outreach link's core unit — the chain's exit

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Antenna system**：the antenna is the RF front end (see [[vehicle-antenna]]); the T-Box is the full unit with modem — the antenna is the T-Box's ear, not the T-Box itself.
- vs **Cabin connectivity (Bluetooth/Wi-Fi)**：that is person-to-car near-field (see [[bt-wifi]]); the T-Box is car-to-cloud wide-area — the user face versus the cloud face.
- vs **DoIP and the T-Box**：DoIP is the in-car diagnostic channel (see [[doip]]); cloud remote diagnostics joins the car-cloud link to DoIP through the T-Box — the T-Box is the "operator", not the protocol.
- vs **Telematics service platform (TSP)**：the TSP is the cloud-side service platform, the T-Box is the vehicle-side unit — one is the far end of the bridge, not the bridge itself.

### 选择题
A car's "remote climate suddenly fails entirely"; the TLS handshake between T-Box and cloud fails. The likeliest operational cause?
- A. 5G base-station outage
- B. T-Box certificate expired or revoked — failed TLS setup halts all cloud services
- C. User misoperation
- D. In-car CAN fault
答案: B
解析: "TLS failure + all cloud services down together" points at certificate lifecycle — expiry is the most common operational incident; CAN faults (D) do not touch the car-cloud link, and base-station outages (A) are regional, not per-car.

### 接下来学什么
- [[vehicle-antenna]] —— the T-Box's RF front end
- [[ota-update]] —— the software path delivered through it
- [[automotive-cybersecurity]] —— the attack surface's defense

### 来源
- Connected-vehicle terminal white paper (as of 2026, name reference)
- T-Box security design guide (name reference)
