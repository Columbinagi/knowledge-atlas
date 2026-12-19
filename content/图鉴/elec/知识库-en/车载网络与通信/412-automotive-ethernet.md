## 412. Automotive Ethernet

- id: `automotive-ethernet`
- 主题: `t4`

### 你可能会说

> Consumer Ethernet is "best effort" — how can it carry safety-critical ADAS data in a car?

### 是什么
Automotive Ethernet (Ethernet adapted for vehicles — single-pair physical layer, with time scheduling and security added on top; the automotive branch of IEEE 802.3, name reference) is the mainstream of high-bandwidth communication. It exists because camera streams, service communication and OTA packages far exceed the CAN family; Ethernet's switched architecture (per-port dedicated bandwidth) and mature ecosystem are the only realistic choice — but they must first be retrofitted with automotive-grade determinism, security and a new physical layer.

### 别名
Vehicle Ethernet、Single-pair Ethernet (SPE)、Switched in-vehicle network

### 正文分点
#### Principle
Three differences from consumer Ethernet: (1) single-pair physical layer (100BASE-T1/1000BASE-T1, name reference — one twisted pair carrying both directions, halving harness cost); (2) switched topology — each node connects to a switch port with dedicated full-duplex bandwidth (fundamentally unlike CAN's shared bus); (3) the determinism retrofit — TSN (time-sensitive networking) adds time scheduling (see [[tsn]]). Rates span 100M to 10G in multiple tiers (mainstream 1G/2.5G as of 2026).

Why one pair can transmit and receive at once: the pair is differential, with transmit and receive superimposed on the same wires; a hybrid circuit and echo cancellation subtract the locally transmitted signal from the receive path, leaving the peer's signal; multilevel coding (three-level pulse amplitude modulation, PAM3) then packs more information per symbol, so one pair can carry 100M and 1G.

Differential transmission lets interference enter both wires as common mode and cancel out in the receiver's subtraction — the physical basis for a single pair surviving a harsh electromagnetic environment; the price is extreme sensitivity to harness symmetry: unequal lengths, twist pitches or terminations turn common mode into differential-mode noise.

Why switching is fast: each switch port has its own transmit/receive path and buffers, frames are stored and forwarded (store-and-forward) or forwarded on the fly (cut-through), and multiple port pairs can talk at the same time; the arbitration waits and collision retries of a shared bus do not exist here. The price is one more PHY per node and one more switch layer per vehicle, and queueing plus forwarding turns latency from a fixed value into a load-dependent distribution.

Why determinism must be retrofitted: Ethernet is natively statistical multiplexing — queues are first-come first-served and drop under congestion, with no jitter bound; ADAS perception streams and synchronization messages need a worst-case bound. TSN's three tools: network-wide time synchronization puts every node on one time base; time-aware shaping (gate control) opens and closes queues on time windows so critical flows own their slots; frame preemption lets a high-priority short frame interrupt a long-frame transfer, avoiding head-of-line blocking. Add frame replication and elimination over redundant paths, and the network can stay fail-operational when a link breaks (see [[fail-operational]]).

#### Key parameters and typical magnitudes
Rate tiers: 100M to 10G in multiple tiers (name reference), with 1G and 2.5G mainstream in production; the higher the rate, the stricter the demands on cable, connector and EMC.

Link length: a single-pair link typically runs in the ten-metre order (subject to the standard and harness design) — vehicle nodes are close together anyway; at high symbol rates channel loss and crosstalk rise quickly with length, and signal travels about five nanoseconds per metre of copper (calculated value): what eats the link budget is loss and jitter, not propagation delay.

Bandwidth budget: an 8-megapixel RAW12 30 fps camera stream is about 3 Gbps raw (calculated: 8294400×12 bit×30); with compression or a lower frame rate it can drop to the hundred-megabit to 1G order (indicative), but several streams aggregated onto the backbone still fill a port. Port planning cannot use the nominal line rate: subtract frame headers, preamble, inter-frame gap and forwarding overhead, and keep roughly 70% payload margin (empirical convention, indicative).

Latency and synchronization: switch forwarding latency is in the microsecond order per hop (typical order); end-to-end means summing source encapsulation, per-hop queueing, propagation and destination processing; the gate guard band must exceed the network's time-sync error — automotive sync accuracy is in the sub-microsecond order (typical order), so the guard band is sized from that order.

Frame length and small messages: a standard Ethernet frame carries at most 1500 bytes of payload, and audio-video plus diagnostics often use larger jumbo frames; conversely, sending 8 bytes of control data puts about 80 bytes on the wire (preamble, header, minimum-frame padding and inter-frame gap included, indicative), a payload share of only about one tenth — the arithmetic reason Ethernet is a poor fit for millisecond-class small control messages. On temperature and EMC, switches and PHYs are designed to automotive temperature ranges (typically −40 to +85 °C and above, subject to the datasheet).

#### What it does
ADAS perception streams (multi-camera aggregation — the division with [[lvds-serdes]]), cockpit multi-screen and audio-video, the backbone of service-oriented communication (SOME/IP's native home, see [[someip]]), OTA package transport, diagnostics' new carrier (DoIP, see [[doip]]).

In the vehicle architecture it is the backbone: central compute and zone controllers are linked by Ethernet (see [[zonal-controller]], [[domain-controller]]), and zone controllers reach down to sensors and actuators over CAN/LIN (see [[can-bus]], [[lin-bus]]); the gateway converts protocols between backbone and branches (see [[gateway]]). That is bandwidth on demand in practice.

#### Topology and networking in practice
Three basic shapes: star (every node to one switch — clear fault domains and calculable latency, but the switch is a single point), daisy chain (switches in series — saves wire and ports, but cascade hops add latency and single-point risk), and ring (first and last joined, so any single broken link can route around — the common choice for fail-operational scenarios). The passenger-car trend is backbone ring plus zone star: central compute and zone controllers form a ring backbone, and each zone runs a star to its local nodes (see [[network-topology-design]], [[redundancy-architecture]]).

Partitioning and priority: VLANs cut power, ADAS, cockpit and diagnostics into separate broadcast domains; priority tags (three bits, eight levels) map traffic to queues; one-to-many streams such as cameras ride multicast so no per-stream copy is needed. Bandwidth budgets are sized on each port's worst-case concurrency, not average traffic.

Time sync and scheduling configuration: one grandmaster network-wide, with slave clocks following hop by hop (switches can act as transparent clocks compensating forwarding latency); gate control lists and time windows are designed around traffic cycles, and guard bands absorb sync error and cable-length differences. Configuration can be centralized (a controller distributes the gate lists) or distributed; production leans centralized for vehicle-wide management (industry convention).

Harness and physical-layer points: route single pairs away from high-voltage and power lines, terminate the shield 360° at the connector, and specify keyed, sealed, insertion-durable connectors; harness maker and OEM run channel qualification (insertion loss, return loss), because whether the link reaches full rate is decided by the whole channel, not the PHY chip alone (see [[wiring-harness]], [[connector-technology]], [[signal-integrity]]).

#### Key metrics or failure modes
Four anchors: switch port planning (bandwidth budget and VLAN partition), delay jitter (pre-TSN "best effort" jitter — critical flows must enter scheduling), storm protection (loop prevention and broadcast suppression), and physical-layer automotive validation (single-pair EMC and temperature grade). Typical failure scene: critical flows without TSN scheduling hammered by bulk traffic — "ADAS frames jitter and occasionally drop"; switch queue-scheduling configuration is the first check.

Attributing by layer is faster: physical layer — backed-out pins, water ingress, shield failure, over-bent harness, showing as bit errors and link flapping; link layer — loops or misconfiguration causing broadcast storms and unknown-unicast flooding, showing as fleet-wide throughput collapse and latency spikes; time sync — grandmaster switchover or loss of lock, gate windows misaligned, critical flows shut out; application layer — service-discovery failure, diagnostic timeout, wake-up failure.

#### Quality and failure criteria
Validation has four parts: switch and PHY protocol conformance; network performance (throughput, latency, jitter, loss, ring convergence); EMC (emissions and immunity); environment (thermal cycling, vibration, damp heat). Criteria convention: critical flows are validated as zero-loss by design, end-to-end latency and jitter stay within the design budget, ring fault convergence is in the millisecond order (typical order), time-sync error stays below the gate guard band; exact thresholds follow the OEM's technical specifications and the component technical agreement — this card gives no universal numbers.

Troubleshooting follows the layers: physical layer first (link state, bit errors, connector appearance), then link layer (port counters, storms, VLANs), then time sync, and finally the application layer (service discovery, diagnostics, wake-up). The commonest misdiagnosis is "swap the switch first" — most link problems live at the connector and harness, not inside the switch.

#### When not to use it
Millisecond-class small control messages — the CAN family is cheaper and more deterministic; simple point-to-point without switching — SerDes lines (see [[lvds-serdes]]). Ethernet's stage is "multi-node, high-bandwidth".

Three more: cost-sensitive low-speed nodes (windows, seats, lamps) are better served by LIN (see [[lin-bus]]); strongly real-time, event-driven chassis control still has a place for FlexRay and CAN (see [[flexray]]); a single video stream without multi-node needs is cheaper and lower-latency over SerDes.

#### Boundary and adjacent content
This card covers the system and its use: the three differences, parameter magnitudes, topology and networking, failure attribution and validation criteria. Physical-layer coding, connector and cable metrics belong to [[ethernet-phy]]; TSN's time sync and gate mechanics to [[tsn]]; service protocols to [[someip]]; diagnostic carriage to [[doip]]; communication security to [[secoc]] (vehicle-wide cybersecurity see [[automotive-cybersecurity]]); video links to [[lvds-serdes]]; sleep and wake-up to [[network-management]]; the CAN family to [[can-bus]], [[can-fd]]. Vehicle-level network schemes and platform trade-offs belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Switched automotive Ethernet topology: a central switch connecting ADAS nodes, cockpit, gateway and T-Box over single-pair lines, each port with dedicated full-duplex bandwidth, annotated single-pair PHY and TSN determinism">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Switched: dedicated bandwidth per port</text>
  <rect x="150" y="90" width="100" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">Switch</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="40" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="68" y="62" text-anchor="middle">ADAS node</text>
    <rect x="162" y="30" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="52" text-anchor="middle">cockpit node</text>
    <rect x="294" y="40" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="332" y="62" text-anchor="middle">gateway</text>
    <rect x="30" y="150" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="68" y="172" text-anchor="middle">T-Box</text>
    <rect x="162" y="160" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="182" text-anchor="middle">camera aggregation</text>
  </g>
  <g stroke="var(--gray-4)">
    <line x1="68" y1="74" x2="175" y2="90"/>
    <line x1="200" y1="64" x2="200" y2="90"/>
    <line x1="332" y1="74" x2="225" y2="90"/>
    <line x1="68" y1="150" x2="175" y2="134"/>
    <line x1="200" y1="160" x2="200" y2="134"/>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="204" width="150" height="18" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="217" text-anchor="middle">PHY: single-pair 1G/10G tiers</text>
    <rect x="210" y="204" width="150" height="18" rx="4" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="293" y="217" text-anchor="middle">determinism: TSN retrofit</text>
  </g>
</svg>
```

### 一句话
Automotive Ethernet takes over the vehicle's high bandwidth with "switching + single-pair + TSN retrofit" — the backbone of services and perception data, never the replacement of real-time control.

### 使用场景
**什么时候用**
- ADAS perception streams and cockpit audio-video
- Service-oriented backbone (SOME/IP)
- OTA packages and DoIP diagnostics
- Backbone ring between central compute and zone controllers
- Multi-camera raw or compressed data aggregation
- Vehicle-wide bandwidth upgrades and topology replanning

**什么时候不用**
- Millisecond small control messages — CAN family
- Point-to-point dedicated links — SerDes
- Cost-sensitive low-speed nodes — LIN
- A single video stream with no multi-node need — SerDes is cheaper in latency and cost

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: Automotive Ethernet is bus transport's bandwidth king

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Consumer Ethernet**：the automotive retrofit lives in the physical layer (single pair, vehicle grade), determinism (TSN) and security (see [[secoc]]) — same protocol, different class.
- vs **Switches and routers**：vehicles are mainly layer-2 switching; routing (layer-3) appears between domains — in-vehicle "routing" usually means the gateway's protocol conversion.
- vs **SerDes**：SerDes is a fixed point-to-point line (one TX one RX), Ethernet is a multi-node switched network — "private line" versus "public network" (see [[lvds-serdes]]).
- vs **CAN family**：CAN is a shared bus, arbitration-based, short frames, microsecond response; Ethernet is switched, address-based, longer frames — "control" versus "bandwidth" (see [[can-bus]]).

### 选择题
An ADAS domain shows "perception frames occasionally jittering"; the switch review finds critical flows unscheduled, mixed with bulk traffic. The soundest fix?
- A. Upgrade every switch to 10G
- B. Bring critical flows into TSN scheduling (queue and window configuration), isolated from bulk
- C. Shut down all non-critical traffic
- D. Raise camera frame rates
答案: B
解析: "Critical flows hammered by bulk" is solved by scheduling isolation — TSN's queues and windows give critical flows guaranteed bandwidth; A wastes resources, C is extreme, D worsens congestion.

### 接下来学什么
- [[tsn]] —— the concrete determinism machinery
- [[ethernet-phy]] —— the single-pair physical layer in depth
- [[someip]] —— the service protocol over Ethernet
- [[network-topology-design]] —— how to plan topology and redundant links

### 来源
- IEEE 802.3 automotive branch (name reference)
- Automotive Ethernet architecture textbook (name reference)
