## 404. CAN FD

- id: `can-fd`
- 主题: `t4`

### 你可能会说

> Classic CAN carries only 8 bytes per frame — how do OTA and calibration data get through?

### 是什么
CAN FD (CAN with Flexible Data-rate — a protocol upgrade that lengthens classic CAN's data field to 64 bytes and lets the data phase run at a higher bit rate, ISO 11898 revisions, name reference) is the CAN family's first expansion. It solves this: classic CAN's 8 bytes and 1 Mbit/s cannot carry the message volumes of the calibration, diagnostic and software-update era, while moving to Ethernet sacrifices determinism and cost. Crucially it does not start from scratch: arbitration and error handling stay untouched, only the in-frame data field gets the addition, and existing CAN experience (ID planning, load management) transfers directly.

### 别名
Flexible data-rate CAN、FD bus、CAN with flexible data-rate

### 正文分点
#### Principle
Two extensions carry everything: (1) a longer data field — 8 to 64 bytes, one frame carrying a calibration value group and a diagnostic block; (2) dual rate — the arbitration phase keeps the compatible rate, the data phase switches to a higher rate (2–8 Mbit/s depending on the physical layer). Arbitration and error handling are untouched — FD is "expansion", not "reconstruction"; classic CAN's engineering experience (ID planning, load management) transfers intact.

Why can't the arbitration phase speed up with it? Arbitration is a winner-takes-all bit-by-bit ID comparison: a node listens while it sends and backs off the moment it sends recessive but reads dominant. The shorter the bit time, the larger the share of it taken by harness propagation delay and transceiver delay; a remote node's readback may no longer land inside the sample window of its bit, and arbitration becomes unreliable. Only the data phase — one transmitter, no arbitration — may switch to high speed; but the switch point must be hard-coded by in-frame convention.

The in-frame switch is laid down by dedicated bits in the control field: the FDF bit marks classic versus FD frame, the BRS bit decides whether the data phase speeds up. The sender switches to the data-phase rate at the BRS bit's sample point and back to the arbitration rate at the sample point of the CRC sequence's last bit — the CRC delimiter and acknowledgement phase still run slow, because the ACK needs every node reading back in the same rhythm. This is also the dividing line between "dual rate" and adaptive bitrate: the switch is fixed by position inside the frame, not negotiated by link quality.

#### Frame structure and key fields
Key fields:

- FDF bit: distinguishes classic from FD frames — the deciding bit between the two frame types on one bus.
- BRS bit: the data-phase speed-up switch, decided per frame whether to use the high rate.
- ESI bit: broadcasts with the frame whether the sender is currently error-passive, so receivers can judge peer health without waiting for an error frame.
- DLC field: 4-bit code; 0–8 map byte for byte, 9–15 map to 12, 16, 20, 24, 32, 48 and 64 bytes — data length is stepped, not arbitrary.
- CRC field: lengthened in steps with data length; a stuff-bit count and its parity bit precede the CRC sequence, so that stuff-bit misalignment cannot make a receiver compute a wrong CRC that still matches.

Also, FD frames do not support the remote frame (RTR); classic CAN's "ask the other side to send" mechanism is gone, and data requests travel in the application layer or a diagnostic protocol. Error frames, TEC/REC counters and the error-active/passive/bus-off state machine carry over unchanged, which is why troubleshooting practice transfers (see [[busoff-handling]]).

#### What it does
Calibration and diagnostic messages (XCP riding FD multiplies efficiency, see [[xcp-calibration]]), OTA data blocks, large data-group exchange between sensors and controllers. Replacing 8 bytes with 64 per frame cuts the frame count to about one eighth for the same payload, and arbitration overhead, interrupt count and stack segmentation overhead fall together; at the same arbitration rate the payload throughput is typically 5–10 times classic CAN (order-of-magnitude estimate, indicative). As of 2026, CAN FD is the default choice for new vehicle segments (classic CAN continues in legacy and low-speed nodes).

It has an easily overlooked use too: making room for security verification. SecOC appends an authenticator to the payload, and 8 bytes leave little room for real data; FD's large frame can carry authenticator and payload in one frame without splitting (see [[secoc]]).

#### Key metrics or failure modes
Four anchors: data-phase rate (bounded by transceivers and harness quality — not freely chosen), arbitration compatibility (whether legacy nodes can share the segment — FD nodes are backward-compatible, the reverse is not), load (a bigger pipe still fills), and the upgraded CRC (FD uses a stronger polynomial). Typical failure scene: data-phase rate set too high, harness quality mismatched — "elevated CRC errors in the data phase"; rate-versus-physical-layer matching is the first check.

Split the failure chain by "which phase breaks first": with mismatched configuration or missing termination both phases fail together; with insufficient transceiver, harness or clock capability the data phase fails first — the high-speed sample window is narrow, and reflections and overshoot tilt the decision more easily. Error counts and error-frame statistics only say which phase broke; bit timing and waveforms say why.

On the criteria side watch three quantities: data-phase CRC error count climbing steadily, error-frame rate rising with load or temperature, nodes repeatedly entering error-passive or even bus-off. Any one degrading means the segment cannot be released as normal; thresholds and release criteria follow the project's diagnostic specification (not public).

#### Bandwidth and real-time arithmetic
FD frame time must be computed in two parts: arbitration and control phase at the slow rate, data phase and CRC at the fast rate; load can no longer use the classic formula estimated on 8-byte frames — it must be summed per frame bit time. At the same load percentage, an FD segment moves far more bits; identical load numbers do not mean equal real-time behaviour.

The blocking cost of long frames deserves more care: CAN arbitrates only at the frame head, and a frame that wins occupies the bus to its end. A classic frame is a little over a hundred bits at most; an FD long frame occupies the bus noticeably longer, and a low-priority long frame pushes back the transmit instant of a high-priority periodic frame. Response-time analysis must put the longest FD frame into the blocking term; the engineering trade-off is: merge signals into big frames to cut overhead, or split and raise priority to protect latency.

#### Physical-layer limits: where the rate ceiling comes from
Once the bit time shortens, propagation delay, loop delay and clock tolerance take over. A transceiver converts a bit level and reads it back, with a loop delay of tens to hundreds of nanoseconds; at a 5 Mbit/s data phase the bit time is only on the order of 200 ns, and loop delay is already the same order as the bit time. CAN FD deducts it from the sample decision with transmit delay compensation (TDC, a secondary sample point); TDC is configured from measured transceiver and network behaviour, never copied as parameters.

Clock and signal integrity are the other two gates: the shorter the bit time, the smaller the allowed clock deviation, and a low-cost resonator is often not enough at high data-phase rates — volume designs commonly use a crystal and keep drift margin (common practice, indicative); the higher the rate, the steeper the edges and the stronger the emissions, and over-long stubs, missing termination or poor connectors show up first as data-phase CRC errors — the high-speed sample window is narrow and reflections and overshoot tilt the decision more easily. That is where "arbitration clean, data phase failing" comes from.

#### How to use it: selection and configuration
Selection asks three questions first: does the payload exceed 8 bytes (diagnostics, calibration, OTA, SecOC); is the existing network dominated by classic nodes (then upgrade coordination is costly); has the bandwidth demand already reached Ethernet scale (then FD is only a transition). Only if all three point to FD is it worth upgrading the whole segment. The configuration chain in order:

- Node capability: do controller, transceiver and protocol stack all support FD — swapping the controller but not the transceiver is the most common half-done upgrade.
- Rate combination: keep the arbitration rate to reuse harness and gateways; pick the data phase from harness length and transceiver capability, with 2 Mbit/s a safe starting point.
- Physical layer: termination, stubs, shielding and grounding checked to high-speed-segment rules — classic CAN's layout cannot simply be copied.
- Controller configuration: sample point, TDC and clock source per datasheet and measurement, consistent across the segment.
- Protocol layer: diagnostic segmentation, calibration transport and OTA chunking reset to the FD frame length, otherwise the bandwidth goes unused.
- Verification: bit-error rate, error-frame statistics, temperature and voltage margin, and conformance tests covering both BRS states; criteria follow the network test specification (not public).

#### Mixed networks and troubleshooting
The coexistence boundary must be remembered: FD controllers can send and receive classic frames (backward-compatible), but a classic controller receiving an FD frame misjudges the format and sends error frames, breaking the FD communication along with it (no two-way interworking). So a segment is either all-FD, or ignores FD frames via a controller supporting FD passive mode, or isolates them by conversion at the gateway; gateway conversion adds store-and-forward delay that end-to-end latency accounting must include.

Troubleshooting order: "error type first, configuration second, waveform third, part swap last": both phases failing usually means rate or bit-timing mismatch, missing termination; only the data phase failing under high load or high temperature points at insufficient high-speed physical-layer capability (transceiver, stubs, connectors, clock drift); a single node dropping out repeatedly while others are fine — check that node's transceiver and connector, or an error-frame storm. Error frames and counters only say which phase broke; configuration comparison and waveforms find the root cause.

#### When not to use it
Segments dominated by classic CAN legacy nodes (upgrade coordination cost); bulk streams (camera video) go straight to Ethernet — FD is "expansion within the CAN ecosystem", not a universal expansion. Main-segment, cross-domain bulk backhaul belongs to automotive Ethernet and TSN; at the low end, nodes with only a few bytes of payload where cost rules are better served by LIN or classic CAN.

Boundary: this card covers only CAN FD's frame-format expansion, dual-rate switching, physical-layer limits and configuration troubleshooting. Classic CAN's arbitration and error machinery belongs to [[can-bus]], the larger CAN XL to [[can-xl]], automotive Ethernet and TSN to [[automotive-ethernet]]、[[tsn]], XCP calibration to [[xcp-calibration]], diagnostic protocols to [[uds-diagnostics]], OTA flows to [[ota-update]], network management and wake-up to [[network-management]], message authentication to [[secoc]], and vehicle network layering to [[invehicle-network-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="CAN FD dual-rate frame: the arbitration phase at compatible rate preserving arbitration reliability, the data phase switching to higher rate with fields up to 64 bytes, classic versus FD capacity compared below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">FD's two moves: longer fields + faster data phase</text>
  <rect x="40" y="50" width="90" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="85" y="69" font-size="12" fill="var(--text-2)" text-anchor="middle">arbitration (compat rate)</text>
  <rect x="130" y="50" width="180" height="30" rx="5" fill="var(--brand)" opacity="0.3" stroke="var(--brand)" stroke-width="2"/>
  <text x="220" y="55" font-size="12" fill="var(--text-2)" text-anchor="middle">data phase (high rate · up to 64 B)</text>
  <rect x="310" y="50" width="50" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="335" y="69" font-size="12" fill="var(--text-2)" text-anchor="middle">CRC</text>
  <path d="M 130 42 v -8 M 310 42 v -8" stroke="var(--gray-4)" stroke-dasharray="3 2"/>
  <text x="220" y="32" font-size="12" fill="var(--text-2)" text-anchor="middle">← rate switch point →</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="110" width="150" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="129" text-anchor="middle">classic: 8 B · 1 Mbit/s</text>
    <rect x="210" y="110" width="150" height="30" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="285" y="129" text-anchor="middle">CAN FD: 64 B · multi Mbit/s</text>
  </g>
  <text x="211.2" y="176" font-size="12" fill="var(--text-2)" text-anchor="middle">arbitration and error machinery unchanged — experience transfers</text>
  <text x="200" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">rate ceiling bounded by transceivers and harness</text>
</svg>
```

### 一句话
CAN FD expands CAN with "longer data fields + a faster data phase" while leaving arbitration and error machinery untouched — old experience transfers, and calibration and OTA gain a new runway; it is still a speed-up inside the CAN ecosystem, and main-segment traffic keeps to Ethernet.

### 使用场景
**什么时候用**
- Carrier for calibration and diagnostic messages (XCP over FD)
- OTA data-block transport
- Default choice for new segments (as of 2026)
- Main communication segment between domain controllers and end ECUs — FD carries CAN subnets in domain-centralised architectures
- Messages needing security verification (SecOC) that 8 bytes cannot fit
- Faster ECU diagnostic flashing: larger segmentation blocks shorten flash time

**什么时候不用**
- Legacy segments dominated by classic nodes
- Camera streams and bulk — straight to Ethernet
- Cross-domain backbones and bulk backhaul — automotive Ethernet and TSN territory
- Low-cost end nodes with only a few bytes of payload — LIN or classic CAN is thriftier

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: CAN FD is the expanded CAN of bus transport

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys


### 容易混淆
- vs **Classic CAN**：FD fully preserves classic arbitration and error machinery while raising data-phase capability — "expansion", not "another kettle" (see [[can-bus]]).
- vs **CAN XL**：FD's 64 bytes are "enough", XL's kilobyte fields are "more" (see [[can-xl]]) — capacity and positioning differ.
- vs **Dual rate and adaptive rate**：FD's switch is "within a frame" (arbitration versus data phases), not frame-to-frame adaptation — do not confuse with adaptive bitrate.
- vs **Backward compatibility and two-way interworking**：FD controllers send and receive classic frames (backward-compatible); a classic controller misjudges FD frames and breaks the bus (no interworking) — coexistence means all-FD, FD passive mode, or gateway isolation.

### 选择题
A CAN FD segment shows "elevated CRC errors in the data phase, arbitration phase clean". What to verify first?
- A. Whether the arbitration rate is mis-set
- B. Whether the data-phase rate exceeds the physical layer's capability (transceivers and harness)
- C. Whether to rewire the whole segment
- D. Whether to migrate to Ethernet
答案: B
解析: "Only the data phase misbehaves" points at the high-speed phase's physical layer — transceiver specs and harness quality bound the data-phase rate; verify matching before rewiring or migrating.

### 接下来学什么
- [[can-xl]] —— the bigger family member
- [[xcp-calibration]] —— a typical FD bandwidth consumer
- [[can-bus]] —— the mechanism base
- [[uds-diagnostics]] —— the diagnostic protocol riding on FD
- [[ota-update]] —— the other big FD bandwidth consumer

### 来源
- ISO 11898 series revisions (name reference)
- CAN FD design application textbook (name reference)
