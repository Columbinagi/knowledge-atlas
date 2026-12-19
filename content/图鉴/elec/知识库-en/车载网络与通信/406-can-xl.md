## 406. CAN XL

- id: `can-xl`
- 主题: `t4`

### 你可能会说

> Even CAN FD's 64 bytes are too small for service messages? Is there a bigger one?

### 是什么
CAN XL (the CAN family's third generation — data fields into the kilobyte range and rates to the 10 Mbit/s class, a standard driven by the CAN in Automation organization, name reference) targets the gap "between CAN and Ethernet". It exists because service-oriented messages (SOME/IP) and large diagnostic blocks sit where FD falls short and Ethernet is too heavy — a family member that "keeps the CAN ecosystem while absorbing mid-range bandwidth".

### 别名
CAN expanded, third-generation CAN, XL bus, extended-length CAN

### 正文分点
#### Principle
The starting point is three generations on one bus: classic CAN and CAN FD cover "how control signals broadcast reliably and on time", XL covers "how mid-sized payloads move without changing the bus family". It keeps bitwise arbitration: higher-priority frames still win against lower-priority ones in the arbitration phase, and determinism comes from bit-level arbitration, not from switch queues. At the same time it separates "address" from "priority": the 11-bit priority ID only sets arbitration order, while the 32-bit acceptance field (AF) handles receive filtering and addressing, so controllers filter out irrelevant traffic in hardware.
Second, frame length and data-phase rate: data fields from 1 byte to 2048 bytes in 1-byte steps, with the data phase reaching the 10 Mbit/s class. The arbitration phase keeps a lower nominal rate and only the data phase shifts to high gear — the same idea as FD, just one to two orders of magnitude larger in both gear and frame length. The cost is that long frames cannot be preempted: 2048 bytes at 10 Mbit/s is roughly 1.6 ms (calculated, excluding header and CRC), and at an old 500 kbit/s rate this grows to tens of milliseconds — the long-frame fragmentation extension cuts this time into interruptible pieces so control traffic can jump the queue.
Third, it reaches upward: the 8-bit service data unit type (SDT) says which upper-layer protocol the frame belongs to, much like EtherType on Ethernet; the 8-bit virtual CAN network ID (VCID) lets one physical bus carry up to 256 logical networks. The CAN family thereby moves from signal broadcast to a backbone that can carry services and IP.

#### Frame Format and Key Parameters
An XL data frame is distinguished from classic CAN and FD by frame type bits (FDF/XLF), then comes: 11-bit priority ID (arbitration order), 32-bit acceptance field (AF, hardware filtering and addressing), 8-bit SDT (upper-layer protocol indication), 1-bit SEC (security flag), 11-bit DLC (length code, 1–2048 bytes in 1-byte steps), 8-bit VCID (virtual network number), and 1–2048 bytes of data. Checking uses two CRC levels: a 13-bit leading CRC and a 32-bit frame CRC in cascade, with a literature Hamming distance of 6 — detecting any 5 randomly distributed bit errors.
The rate class has two phases: arbitration keeps a lower nominal rate, and the data phase reaches high gear via "transceiver mode switching" — the controller flips the transceiver from arbitration mode to data mode and back. Reaching the 10 Mbit/s class needs CAN SIC XL transceivers; ordinary high-speed or SIC transceivers let the frame run, but the data-phase rate is limited. The physical layer also offers optional PWM coding (bits by pulse width rather than level), which literature puts at 20 Mbit/s and above — a capability ceiling, not the production default.
Coexistence rules sit on two layers. Protocol layer: an XL controller must send and receive all three frame formats (classic CAN, FD, XL), so "new nodes speak XL, old frames as before" holds on the controller side. Electrical layer: existing classic/FD nodes usually do not recognise XL frames and treat them as format errors, possibly emitting error frames — mixing on one bus requires every node to support XL, otherwise split via gateways or replace the segment, subject to controller implementation and network specification. A common engineering transition is "new segments on XL, old segments on FD, gateways converting" — so new segments need not jump straight to Ethernet.

#### What It Does
First, light carriage for service-oriented communication: SOME/IP messages run to hundreds of bytes, and FD's 64 bytes must be split into several frames with tight timing and buffering; XL fits a whole message in one frame. Second, tunnelling: SDT lets classic CAN/FD frames and even Ethernet frames be encapsulated in an XL frame, so a gateway collects several old segments onto one backbone, or debugging passes original frames through. Third, bulk data: flashing, calibration measurement and OTA package distribution are bursty and otherwise small, and 2 KB frames cut the number of round trips (see [[uds-diagnostics]] for diagnostics).
Fourth, sensor and actuator aggregation: raw data trunks for radar and cameras still belong to SerDes and Ethernet (see [[lvds-serdes]]), but processed target lists, state summaries and other mid-range traffic can ride XL — it is the aggregation level, not the raw-stream level. Different VCIDs carve out logical networks, AF filters in hardware, and nodes handle only traffic relevant to them. The strategic value is still "network simplification": absorbing mid-bandwidth demand into XL, moving toward "one CAN-family bus all the way through the vehicle", means new zonal architectures need one gateway layer less and one harness less.

#### Physical Layer and Network Design
The physical layer is not just a new cable. The transceiver must switch between arbitration mode and data mode, with the switch instant indicated by a protocol bit; transceivers without mode switching cannot build the high-speed data phase. Selection comes in three tiers: ordinary high-speed transceivers, CAN SIC transceivers (signal improvement, damping ringing), and CAN SIC XL transceivers (mode switching, for the 10 Mbit/s class and above). The higher the rate, the more sensitive the topology: stub length, termination matching, node count and connector impedance discontinuities all squeeze the usable rate; limits come from the physical-layer specification and network simulation, with signal and EMC aspects in [[signal-integrity]] and [[emc-overview]].
Two gates remain before production: the specification includes a conformance test plan, and OEMs add their own network test specifications — "it talks" is not "it passes". Validation covers extreme frame sizes, mixed frame formats, load peaks, error injection, EMC and temperature boundaries.

#### Key Metrics or Failure Modes
Judge XL on four groups of metrics, not just the two ceilings of "2048 bytes, 10 Mbit/s". (1) Effective throughput: headers, CRC, bit stuffing and the arbitration phase all cost overhead, so the larger the data phase the higher the useful share; small messages pay the fixed overhead and are usually not worth it on XL. (2) Latency and blocking: long frames cannot be preempted, and worst-case response time is "longest frame occupancy + higher-priority queuing"; long-frame fragmentation exists for this and is still in progress as of 2026, with production availability subject to the specification and silicon support. (3) Error detection: a Hamming distance of 6 for the two CRC levels is the design target; real networks add signal quality, EMC and grounding effects. (4) Ecosystem metrics: how complete controllers, transceivers, protocol stacks, test tools and conformance test plans are.
Typical failures fall into four classes. First, long-frame blocking: control-frame jitter grows and cyclic tasks occasionally overrun; start by checking the long-frame share and length distribution in the worst case. Second, physical-layer trouble: once the data phase speeds up, termination resistance, stub length and connector consistency are amplified, eye diagrams and bit error rates degrade, showing up as occasional CRC errors, more error frames and nodes entering error states (see [[can-bus]] for error handling). Third, coexistence collisions: old nodes see XL frames and emit error frames, or a gateway without protocol conversion drops messages — map out which nodes speak which frame format before selecting. Fourth, missing ecosystem pieces: controller or transceiver supply and protocol-stack adaptation are not ready, forcing a fallback to FD — a supply-chain and validation-pace problem, not a technical one.
One easily missed metric is security overhead: the SEC bit ties to a data-link-layer security protocol (still in progress), and once enabled, authentication headers and tags eat part of the payload; when authentication demand is layered on from [[secoc]], budget frame length for it.

#### How to Use: Selection and Migration
Ask four questions before putting XL into a concept. (1) Payload distribution: do most messages exceed 64 bytes and does the largest frame fit within 2 KB? (2) Latency budget: can worst-case response time tolerate long-frame blocking? Control loops need millisecond-level hard real time, so long frames need fragmentation or a separate segment. (3) Nodes and ecosystem: do all target nodes have XL controllers and transceivers, and do test tools, protocol stacks and diagnostic tools support them? (4) Migration cost: how long do old segments stay, must gateways convert, and do harnesses and connectors change?
A common migration path is layered: use XL as a sub-backbone collecting traffic from a few FD segments; then let new nodes go straight to XL; keep old nodes on FD segments for a while, converted by gateways. Every step can be rolled back at the cost of gateway and protocol-stack complexity — so "where XL goes" must be decided together with the E/E architecture's zoning (see [[zonal-architecture]] and [[gateway]]). Do not validate for "it talks" only: extreme frames, mixed frame formats, load peaks, error injection and end-to-end latency after gateway conversion all need coverage; whether diagnostics and calibration run on XL or stay on DoIP/UDS (see [[doip]]) must be written down too.

#### When Not to Use It
Do not choose XL in three cases. First, ADAS trunk and mixed-criticality traffic: raw camera streams, lidar point clouds and deterministic control loops still realistically use Ethernet + TSN (see [[automotive-ethernet]], [[tsn]]), and XL's 2 KB frames and shared arbitration do not solve those. Second, stable existing body and powertrain segments with short messages: FD is enough, and switching to XL only adds validation and supply risk. Third, "new for new's sake": without clear payload and segment-simplification gains, "ecosystem maturity" is pure risk. Conversely, XL's adoption window is exactly "new segments + mid-range bandwidth needs".
One more boundary: XL is not "cheap Ethernet". It keeps arbitration determinism, a simple harness and the CAN toolchain, but shares bandwidth, has no switching and no native IP routing — scenarios needing per-node traffic isolation, native IP and service discovery at high volume still belong to Ethernet.

Boundary: this card covers CAN XL's positioning, frame format, physical layer and selection only; arbitration and error handling are in [[can-bus]], FD's 64 bytes and rate switching in [[can-fd]], Ethernet and TSN in [[automotive-ethernet]] and [[tsn]], gateways and zoning in [[gateway]], service protocols in [[someip]], message authentication in [[secoc]], and raw video in [[lvds-serdes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="CAN family three generations: classic (8 bytes), CAN FD (64 bytes), CAN XL (kilobyte class), capacity and rate rising left to right, XL positioned in the gap between FD and Ethernet">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Three generations: capacity climbing</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="60" width="96" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="82" y="84" text-anchor="middle">Classic CAN</text>
    <text font-size="12" x="82" y="100" text-anchor="middle">8 B · 1M</text>
    <rect x="146" y="52" width="96" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="194" y="80" text-anchor="middle">CAN FD</text>
    <text font-size="12" x="194" y="96" text-anchor="middle">64 B · multi-M</text>
    <rect x="258" y="44" width="96" height="72" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="306" y="76" text-anchor="middle">CAN XL</text>
    <text font-size="12" x="306" y="92" text-anchor="middle">2048 B · 10M class</text>
  </g>
  <path d="M 34 140 L 354 140" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">→ capacity and rate rising (ecosystem maturity falling)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="176" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="193" text-anchor="middle">position: between FD and Ethernet</text>
    <rect x="204" y="176" width="156" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="268" y="179" text-anchor="middle">value: fewer segments · lighter gateways</text>
  </g>
</svg>
```

### 一句话
CAN XL fills the "too big for FD, too heavy for Ethernet" gap with kilobyte fields and 10M rates — its bet is ecosystem maturity, its payoff is network simplification.

### 使用场景
**什么时候用**
- New zonal sub-backbones: traffic from several FD segments collected onto one XL bus
- Service messages and large diagnostic blocks: a whole SOME/IP message, flashing or calibration data in one frame
- Sensor and actuator aggregation: target lists, state summaries and other mid-range traffic (raw streams still use SerDes/Ethernet)
- SDT tunnelling of classic CAN/FD frames for gateway consolidation or debug pass-through
- Several logical networks on one wire (VCID)
- The middle step from FD toward Ethernet

**什么时候不用**
- ADAS trunk and other mixed-criticality scenes — Ethernet + TSN
- Stable running FD programs — not for novelty's sake
- Segments where most messages are below 64 bytes — fixed overhead does not pay off
- Hard real-time control loops — unless long-frame fragmentation is available and well validated
- Production programs without a ready node ecosystem (controllers, transceivers, stacks, tools)

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: CAN XL is the family's newcomer in bus transport

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **CAN FD**：XL's data field is thirty times FD's and one speed class higher (see [[can-fd]]) — expansion magnitude and ecosystem maturity both differ.
- vs **Automotive Ethernet**：Ethernet is switched, mature and higher-bandwidth; XL keeps CAN's arbitration ecosystem at lower cost — the "deterministic family" versus the "switched family", not a same-layer replacement.
- vs **SOME/IP over CAN XL versus over Ethernet**：the same service protocol on different carriers (see [[someip]]) — the carrier can change and the service semantics hold, but frame length, latency and discovery mechanisms must be re-adapted.
- vs **LVDS / SerDes**：a serializer sends raw video point-to-point into the controller (see [[lvds-serdes]]); XL is a shared bus carrying processed mid-range traffic — raw streams and aggregation traffic do not replace each other.

### 选择题
A new program evaluates a segment: "mid-range bandwidth + wanting to keep the CAN ecosystem and cost". The best-matching candidate?
- A. Classic CAN — insufficient bandwidth
- B. CAN XL — kilobyte fields and 10M rates cover mid-bandwidth while keeping the CAN ecosystem
- C. Automotive Ethernet — cost and weight beyond the requirement
- D. LIN — far short on bandwidth
答案: B
解析: "Mid-range bandwidth + CAN ecosystem continuity" is exactly CAN XL's positioning; A lacks capacity, C exceeds cost and weight, D falls far short. Two more questions remain at project start: is the payload really too large for FD, and do nodes and toolchains support XL?

### 接下来学什么
- [[can-fd]] —— the predecessor's capability boundary
- [[someip]] —— the service protocol XL wants to carry
- [[automotive-ethernet]] —— the rival at the gap's other end
- [[gateway]] —— the protocol conversion point during XL transition

### 来源
- CAN in Automation CAN XL program material (as of 2026, name reference)
- Vehicle bus evolution industry analysis (name reference)
- CAN in Automation official CAN XL knowledge page：https://www.can-cia.org/can-knowledge/can-xl
