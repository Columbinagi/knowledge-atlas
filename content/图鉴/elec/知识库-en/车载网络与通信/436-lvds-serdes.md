## 436. LVDS & SerDes

- id: `lvds-serdes`
- 主题: `t4`

### 你可能会说

> The camera sits meters away from the controller — how does a several-hundred-Mbps image stream run stable over minimal wire?

### 是什么
LVDS and SerDes (serializer/deserializer — serializing parallel data at high speed onto one differential pair for point-to-point transport; LVDS, low-voltage differential signaling, is the signal basis) are the dedicated high-speed lanes of sensors and displays. They exist because image streams are huge (hundreds of Mbps to several Gbps) and latency-critical, beyond what any shared bus can carry; SerDes offers a "private line" — one transmitter, one receiver, exclusive bandwidth, fixed latency.

### 别名
LVDS link, serializer/deserializer, GMSL-class links (industry umbrella term), point-to-point high-speed link, automotive video link, serial link

### 正文分点
#### Principle
One chip at each end: the serializer (TX) serializes and encodes the stream onto the differential pair; the deserializer (RX) restores the parallel stream. Point-to-point means three things: exclusive (no arbitration), dedicated bandwidth, and fixed latency (deterministic pipeline delay — closed-loop control depends on it). Differential transmission with clock recovery keeps signal integrity over long harnesses (routing quality is the design discipline, see [[signal-integrity]]).
The signal basis is LVDS: the driver uses a constant-current source to steer about 3.5 mA between the two wires, and a 100 Ω termination at the receiver turns that current into about 350 mV differential, with a common-mode level around 1.2 V (all typical magnitudes; consult the device datasheet). The low swing buys fast edges, low power and low emissions; the price is a small noise margin — any impedance discontinuity or wrong termination lets reflections and crosstalk eat the margin first.
The serialization pipeline: the parallel video is first framed (frame header, line/field sync, control words), then line-coded (8b/10b-class coding that guarantees transition density for clock recovery and keeps DC balance), then transmit-equalized onto the channel; the receiver recovers the clock (CDR — deriving the clock from transitions, no separate clock wire), equalizes, decodes, unpacks, and restores the parallel stream. Pipeline latency is set by the chip's processing stages, not by traffic.
Why a "private line": a shared bus must arbitrate and queue, so latency varies with load; image frames and closed-loop control live on the word "certain". The price is one lane per stream, point-to-point only, poor extensibility.

#### Coding, clock recovery and equalization
The receiver must recover the clock from the data itself, so the data must contain enough transitions (long runs of the same level let the clock drift); most links are AC-coupled, and a long DC bias lets the baseline wander. 8b/10b-class coding maps 8 payload bits to a 10-bit codeword, balancing transition density and DC balance; many automotive link families use scrambling plus sync words instead — same goal, less overhead (industry practice).
The deserializer's PLL recovers the bit clock from transitions and aligns word boundaries on the sync word; sustained loss of lock beyond a threshold raises the loss-of-lock flag, and the image goes black or drops whole frames until it re-locks — loss of lock shows as black flash-outs, occasional bit errors show as snow and wrong pixels; tell the two apart first.
The channel attenuates high frequencies far more than low ones, rounding edges and closing the eye; the transmitter pre-emphasizes, the receiver applies continuous-time linear equalization (CTLE) and decision-feedback equalization (DFE), and some links run adaptive training at power-up to converge equalizer coefficients onto this particular harness. Link margin is the room between "transmit swing + equalizer gain" and "channel loss + jitter" — a link with too little margin passes on a room-temperature bench and falls apart when hot or when the harness is swapped.
Spread-spectrum clocking (SSC) modulates the clock by a small periodic amount to spread emissions, a common way to pass EMC.

#### Key parameters and typical magnitudes
Start with raw bandwidth: a 1080p RAW12 stream at 30 fps is about 746 Mbps (calculated: 1920×1080×12×30); an 8-megapixel stream in the same format is about 3.0 Gbps (calculated: 3840×2160×12×30). Add frame headers, coding overhead and blanking, and the link should be sized about 10–20% above payload (indicative) — roughly 1 Gbps-class for one HD camera and around 3 Gbps for one 8 MP camera.
Rate grades: automotive link families split into several grades, with volume mainstream around 1–6 Gbps and higher grades in the ten-Gbps class (typical magnitudes, per the chosen family's spec); the higher the grade, the tighter the demands on harness, connectors and PCB.
Harness length: cameras to the domain controller typically run several meters to a dozen-plus meters (typical magnitude); propagation delay itself is small (about five nanoseconds per meter on copper, calculated) — what eats the budget is high-frequency loss and jitter, so "longer runs, lower rate" is normal. Two physical forms dominate: classic LVDS over 100 Ω differential pairs, automotive image links often over 50 Ω coax; the impedance systems differ and must not be mixed in calculations.
Other magnitudes: target BER is usually in the 10⁻¹⁰–10⁻¹² class (typical magnitude, per link-family spec and OEM requirements); camera-end devices often span −40 to +105 °C (per datasheet); a back channel carries I2C, interrupts and GPIO; power-over-coax (PoC) shares one coax between data and power.

#### What it does
Camera links (one SerDes line per camera to the domain controller, aggregated by deserializers — lines keep latency, switches keep flexibility), display links (cockpit multi-screen), lidar data links. 4K video and multi-camera aggregation are its home ground.
At the camera end: the image sensor outputs a short-reach signal such as MIPI CSI-2, the serializer converts it to an automotive link, and the deserializer at the controller restores CSI-2 for the SoC — what runs on the link is a "packaged image stream", not a raw parallel port (see [[camera-module]]).
Aggregation comes in two topologies: a star runs one line per camera into the deserializer, with clear failure domains and independent latency; a daisy chain strings cameras together on a shared return link, saving wire and ports, but one break takes out every node downstream (see [[network-topology-design]]). On the display side, the SoC's display stream is serialized across the harness to the panel — the farther the panel from the SoC, the more SerDes is worth.

#### Link design and engineering practice
Routing: differential pairs and coax both need impedance continuity — any discontinuity (via, connector, harness branch) closes the eye first; intra-pair skew must be held (picosecond class, typical magnitude), with no layer changes, no split-plane crossings, few vias; terminate the shield 360° at the connector and never leave a long pigtail that turns the shield into an antenna.
Connectors and power-up: automotive connectors need impedance matching, keying, sealing, and insert/vibration endurance; crimp quality sets contact-resistance stability, and poor crimps often pass on the bench and reappear on the shaker (see [[connector-technology]], [[wiring-harness]]). PoC separates DC and high frequency with bias inductors and DC-blocking networks; the wrong parts couple supply noise into the link.
EMC: emissions and immunity are two sides of one coin — pre-emphasis and spread spectrum help emissions, shielding and common-mode rejection help immunity; vehicle level requires channel qualification (insertion loss, return loss, crosstalk) and post-installation EMC testing (see [[emc-overview]], [[shielding-design]]).

#### Key metrics or failure modes
Four anchors: link rate versus harness length (attenuation trades against speed — lower rate for longer runs), routing quality (impedance continuity and matched length), link margin and BER, aggregation topology (daisy chain versus star). Typical failure scene: poor crimps or routing discontinuities — "intermittent image tearing/snow"; BER statistics and eye-diagram tests are the diagnostics, and the in-vehicle environment makes connectors the prime suspect.
Break the failure chain apart: poor contact (crimp, terminal fretting, insertion damage) → impedance ripple and common-mode-to-differential conversion → rising BER → wrong pixels, bands, tearing; further degradation gives loss of lock, black screens and repeated re-links. SerDes has no retransmission: one wrong bit here is one wrong pixel — size the link for "zero errors" with margin.
Another class is "only fails when hot": contact resistance drifts with temperature, SerDes eye margin shrinks when hot, PoC cores saturate — a room-temperature bench never sees it, so run temperature cycling and environmental tests. Then there is the "only a different camera fixes it" batch variation, which calls for swap-based bisection. Diagnostic order: read link status and error counters first, then bisect the physical layer, then look at eye and jitter breakdown on a scope.

#### Quality and failure criteria
Validation has four parts: channel qualification (insertion loss, return loss, crosstalk, impedance), BER and eye (BER, link margin, jitter tolerance), environment and reliability (temperature cycling, vibration, damp heat, mating life), EMC. The criterion is "link margin larger than the drift budget of process and environment"; the actual thresholds follow the OEM's technical specification and the link family's spec.
Troubleshoot "physics before logic": connectors and harness → PCB and vias → PoC and supply → link configuration and training → module → SoC interface. The most common misjudgement is "swap the domain controller first" — most problems sit at impedance discontinuities in connectors, harness and PCB; the second most common is reading bit errors as an ISP or software problem.

#### When not to use it
Multi-node flexible networking (anyone talks to anyone) — switched Ethernet's territory; SerDes is a "dedicated line" whose cost is flexibility and extensibility.
Three more: video that needs routing, service discovery or one-to-many distribution is better compressed and sent over Ethernet (see [[automotive-ethernet]]); reliable transport with retransmission and acknowledgment is not on offer; cost-sensitive, low-rate, short board-level runs are fine with MIPI-class interfaces (see [[camera-module]]). And each lane costs one controller port: multi-camera designs must count deserializer and SoC CSI-2 ports.

#### Boundary and adjacent content
Boundary: this card covers only the LVDS signal basis and the SerDes link's principles, parameters, design practice and failure criteria. Ethernet's division of labour belongs to [[automotive-ethernet]], Ethernet PHY to [[ethernet-phy]], routing and impedance discipline to [[signal-integrity]], the connector itself to [[connector-technology]], harness routing to [[wiring-harness]], EMC and shielding to [[emc-overview]] and [[shielding-design]], the camera module itself to [[camera-module]], lidar to [[lidar-sensor]], topology and redundancy to [[network-topology-design]] and [[redundancy-architecture]]. Vehicle-level sensor placement and model configuration belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SerDes point-to-point link: the camera's parallel data serialized onto one differential pair and restored at the domain controller, one TX one RX with exclusive bandwidth and fixed latency, connectors and routing flagged as the field-failure sources">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SerDes: the private lane of sensors and displays</text>
  <rect x="30" y="80" width="80" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="70" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">camera</text>
  <rect x="120" y="80" width="56" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="148" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">serializer</text>
  <text x="148" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">TX</text>
  <line x1="176" y1="105" x2="244" y2="105" stroke="var(--orange)" stroke-width="3"/>
  <text x="210" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">differential line</text>
  <rect x="244" y="80" width="56" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="272" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">deserializer</text>
  <text x="272" y="114" font-size="12" fill="var(--text-2)" text-anchor="middle">RX</text>
  <rect x="310" y="80" width="70" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="343.9" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">domain controller</text>
  <path d="M 110 105 h 10 M 300 105 h 10" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="135.3" y="177" text-anchor="middle">point-to-point: exclusive · fixed latency</text>
    <rect x="206" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="274.6" y="163" text-anchor="middle">field failures: connectors and routing</text>
  </g>
  <text x="200" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">diagnostics: BER statistics + eye diagram</text>
</svg>
```

### 一句话
SerDes is the "dedicated private line" of sensors and displays — one TX, one RX, exclusive bandwidth, fixed latency; it gave flexibility to Ethernet in exchange for certainty.

### 使用场景
**什么时候用**
- Dedicated camera-to-controller image links
- Cockpit multi-screen display drive
- Lidar-class bulk sensor access
- Multi-camera aggregation with power-over-coax (PoC)
- Long-reach display bridging between panel and SoC

**什么时候不用**
- Flexible multi-node networking — switched Ethernet
- Small low-speed nodes — CAN/LIN
- Routing or service-oriented video distribution — compress and run over Ethernet
- Reliable transport needing retransmission — SerDes has none

### 主线位置
当前: 1
标题: Communication chain: signal to cloud
说明: LVDS/SerDes is node signals' high-speed exit — the private lane of raw image streams

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Automotive Ethernet**：SerDes is a fixed point-to-point line (exclusive, fixed latency); Ethernet is a switched network (flexible, shared) — "private line" versus "public network" (see [[automotive-ethernet]]).
- vs **LVDS versus SerDes protocol**：LVDS is a level standard (low-voltage differential signals); SerDes is a link protocol (encoding, clock recovery, control) — "signal form" versus "communication system".
- vs **Tearing versus software bugs**：for snow/tearing, check the link first (BER, connectors), then ISP and software — "physics before logic".
- vs **MIPI CSI-2 versus SerDes**：MIPI is a short board-level interface (SoC to module or panel); SerDes is the long-reach extension across the harness — "board segment" versus "vehicle segment" (see [[camera-module]]).

### 选择题
A surround camera shows "intermittent image snow"; unplugging and re-seating the harness clears it for a while before it returns. The likeliest root cause?
- A. Broken camera sensor
- B. Connector crimp fault or contact-impedance fluctuation — SerDes BER rising and corrupting the image
- C. Domain-controller software version
- D. Display fault
答案: B
解析: "Re-seating helps + it returns" is the contact-fault fingerprint — crimp faults fluctuate differential impedance and raise BER; BER statistics and eye diagrams localize it, and software (C) cannot explain the "connector correlation".

### 接下来学什么
- [[camera-module]] —— the data producer at the link's head
- [[signal-integrity]] —— the routing-quality discipline
- [[automotive-ethernet]] —— the flexible-networking contrast
- [[connector-technology]] —— the prime suspect for field failures

### 来源
- In-vehicle high-speed link design textbook (name reference)
- SerDes application notes (name reference)
