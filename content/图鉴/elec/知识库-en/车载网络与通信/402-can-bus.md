## 402. CAN Bus

- id: `can-bus`
- 主题: `t4`

### 你可能会说

> Dozens of nodes fight over one bus — why don't they "collide"?

### 是什么
CAN (Controller Area Network — a multi-master broadcast bus over a differential twisted pair, ISO 11898 family, name reference) is the standard bus of vehicular real-time control. It exists because many nodes sharing one pair of wires need rules that guarantee "important messages always go first" without a central arbiter or time slots — CAN answers with "message ID is priority" bitwise arbitration.

### 别名
Controller area network、Classic CAN、CAN 2.0、CAN 2.0A、CAN 2.0B、ISO CAN (name reference context)

### 正文分点
#### Principle
Three designs make CAN reliable: (1) differential transmission (the CAN_H–CAN_L difference is the signal — common-mode interference is filtered by the differential receiver by nature, see [[common-differential-mode]]); (2) bitwise arbitration — nodes sending simultaneously compare bit by bit, dominant bits (0) override recessive (1), lower IDs (more 0s) win, and arbitration is lossless; (3) error handling — CRC per frame and per-node error counters keeping the books (see [[busoff-handling]]). Classic CAN tops at 1 Mbit/s with 8-byte data fields.

Start with dominant versus recessive: the voltage difference between CAN_H and CAN_L is the signal — the transceiver drives a logic 0 as the dominant state that pulls the pair apart, and a logic 1 as the recessive state that brings both wires back near a common level. Any single node driving dominant makes the whole line dominant; this physical-layer wired-AND is the precondition that makes bitwise arbitration possible.

Arbitration happens only in the arbitration field: a node waiting to transmit sends its ID bit by bit after the start-of-frame and reads the bus back while sending. If it sends recessive but reads dominant, another node with higher priority is transmitting, so it stops at once and turns receiver — no error frame, no retransmission, no message lost. Smaller IDs (zeros appearing earlier) win, and "ID is priority" is not a software convention but a consequence of that physical rule; what it guarantees is order, not a delay bound.

Error handling runs in three layers: detection covers five error classes (bit, stuff, CRC, form, acknowledgement); accounting keeps transmit and receive error counters per node (transmit error +8, receive error +1, success −1); confinement uses those counts to push a node from error-active through error-passive to Bus-Off isolation — a sick node takes itself out instead of dragging the network down, and the recovery strategy belongs to [[busoff-handling]].

#### Frame structure and message format
A frame is start-of-frame, arbitration field, control field, data field, CRC field, acknowledgement field, end-of-frame and the interframe space. A standard frame carries an 11-bit ID in its arbitration field (0x000–0x7FF); an extended frame carries a 29-bit ID (CAN 2.0B terminology); the DLC in the control field states how many data bytes follow (0–8).

A few bits are routinely ignored: RTR separates data frames from remote frames (a remote frame asks another node to transmit, and modern designs hardly use it); IDE marks standard versus extended; the CRC field is a 15-bit checksum plus a 1-bit delimiter; in the acknowledgement field every node that passed CRC pulls the ACK slot dominant — the sender reads this collective confirmation as "at least one receiver is on line", and a missing ACK is judged an error. Bit stuffing keeps the link synchronised: after five consecutive identical levels an opposite stuff bit is forced in, and a stuffing violation is itself a detectable error.

An engineering consequence follows: the more "same-level" the data, the more stuff bits are inserted, so the bits actually occupied on the wire exceed the nominal count — bus-load and frame-time arithmetic must include this overhead. A standard frame with 8 data bytes occupies about 108 bits excluding stuffing, about 108 microseconds at 1 Mbit/s, and approaches 130 microseconds once worst-case stuffing of roughly 20% is included (calculated values, indicative).

#### Nodes and the physical layer
A CAN node is a trio: protocol controller (mostly integrated in the MCU today), transceiver, bus interface. The controller handles frames, arbitration, CRC and error counts — the data-link layer; the transceiver only turns logic levels into differential levels and drives the twisted pair — the physical layer. That split is the first dividing line in troubleshooting: protocol symptoms (error frames, error counters climbing) and physical symptoms (distorted waveforms, reflections, common-mode offset) must be investigated separately.

The physical layer is one twisted pair of about 120Ω characteristic impedance with a 120Ω terminator at each end to absorb reflections; in parallel they measure about 60Ω — which is why "measure the resistance with power off" is the fastest physical-layer check. Termination has a second job: it pulls the recessive state back to a stable level, and without it edge ringing and sampling-point jitter appear. The topology is a hand-in-hand bus, not a star: stubs as short as possible, untwisted length as short as possible.

A differential receiver has a common-mode operating range: while the overall offset of the two wires stays inside that window the difference is still resolvable, beyond it the level cannot be judged — typically caused by a ground-potential difference (ground offset) and common-mode interference. So CAN must reject common mode and also manage its return path (see [[common-differential-mode]], [[grounding-design]], [[shielding-design]]).

#### What it does
Real-time control signal exchange across powertrain, chassis and body: torque commands, brake pressure requests, state feedback — anything "millisecond-class, small data, high-reliability". It is the common language of vehicular networks and the traditional carrier of diagnostics (UDS over CAN, see [[uds-diagnostics]]).

It is also the carrier of calibration (XCP measurement and calibration channels, see [[xcp-calibration]]) and network management (NM sleep/wake messages, see [[network-management]]); these "non-control" services share the same wire with control messages, which is exactly why bus load and ID planning must be considered as a whole.

Also keep the layers apart: CAN defines only the data-link and physical layers; what each of the eight data bytes means (signal name, start bit, length, resolution, offset) is defined by the signal matrix/DBC (see [[dbc-signal-matrix]]). A "message" is the transport vehicle, a "signal" is business semantics — they are not the same layer, and mixing them makes the discussion unintelligible.

#### Key parameters and network design
Rate selection: 500 kbit/s for powertrain/chassis, 125 kbit/s for body, 1 Mbit/s mostly for diagnostics or short segments (common industry configuration, indicative). Bit time is split into the sync segment, the propagation segment and two phase-buffer segments; the sample point must leave margin for propagation delay and oscillator tolerance, and the higher the rate the smaller the clock tolerance allowed. Sample points commonly sit at 75%–87.5% of the bit time (common industry configuration, indicative); the exact value is calculated from transceiver specs and network length.

ID planning is priority planning: critical messages such as torque and brake must take small IDs while diagnostics and comfort functions take large ones; one function domain should occupy a contiguous block so that analysers can filter and the DBC stays maintainable. The classic symptom of poor planning is "critical messages occasionally exceed their delay budget at high load" — they are not lost, they are queued behind smaller IDs (see [[network-topology-design]]).

Bus load = actual bits transmitted per second ÷ bit rate, where the bit count includes headers, stuffing and interframe space. A common industry design convention holds steady-state load at the 30%–50% level and leaves headroom for peaks (indicative) — for example a 500 kbit/s segment carrying 1200 frames per second at about 130 bits each moves roughly 156 kbit/s, or 31% load (calculated values). The higher the load, the larger the queueing delay and jitter of low-priority messages. Message periods follow the control-loop bandwidth — 10ms, 20ms and 100ms are common period classes on body and chassis segments, and the receiver side adds timeout supervision (a common practice is to declare a loss when 2–3 periods go missing), so that "frame loss" and "delay" are handled separately.

#### Key metrics or failure modes
Four anchors: bus load (headroom management — overload degrades low-priority delays sharply), ID planning (priority is the ID — bad planning lets critical messages be crowded out), termination resistors (120Ω at both ends — missing ones cause reflections and errors), error-frame rate (physical-layer health). Typical failure scene: missing or degraded terminations raise the error rate — "occasional communication faults, error frames climbing"; a multimeter across the bus (two 120Ω in parallel ≈ 60Ω) is the fastest physical-layer check.

Split the four anchors again: error-frame rate is event density, error counters are cumulative trend — an occasional error frame can be normal resynchronisation, whereas fast-climbing counters are the lesion; bus load is headroom, and past the ceiling jitter degrades first and frame loss follows; ID planning is order, and it does not break inside a component but inside a table.

Physical-layer ailments roughly by frequency of occurrence: terminators missing or fitted at only one end (measuring 120Ω instead of about 60Ω), over-long untwisted runs and over-long stubs, connector contact resistance degrading (fretting corrosion, see [[corrosion-protection]]), improper grounding injecting common mode, and harnesses running in parallel with HV cables (see [[emi-emissions]]). Their common signature is intermittency tied to temperature or vibration — the nastiest class in the field.

#### When not to use it
Bulk streams (images, point clouds) exceed CAN — Ethernet/SerDes territory; low-cost simple nodes take LIN — CAN's cost (transceiver plus controller plus twisted pair) is waste for "slave nodes".

Two boundaries are easy to cross: the first is hard real-time scenes where a delay bound must be proven (the argument for steer-by-wire and brake-by-wire) — an event-triggered CAN offers statistical timeliness only, so a time-triggered bus (see [[flexray]]) or TSN scheduling (see [[tsn]]) is required; the second is service-oriented architectures with large messages, where SOME/IP-style service communication is better carried by Ethernet (see [[someip]]).

Conversely, do not rush to replace CAN just because it is old: the DBC, diagnostic tools, calibration toolchain and engineer experience of an existing segment are assets, and upgrading to CAN FD is often a better deal than switching to Ethernet (see [[can-fd]]). The selection criterion is the nature of the traffic, not age.

#### Boundary and adjacent content
This card covers only the classic CAN data-link layer, physical layer, network design and troubleshooting criteria. Protocol scaling belongs to [[can-fd]]、[[can-xl]]; competing buses to [[lin-bus]]、[[flexray]]; Ethernet and time scheduling to [[automotive-ethernet]]、[[tsn]]; message semantics to [[dbc-signal-matrix]]; topology and segment partitioning to [[network-topology-design]]; gateway routing to [[gateway]]; sleep and wake to [[network-management]]; error counting and recovery to [[busoff-handling]]; diagnostics and calibration to [[uds-diagnostics]]、[[xcp-calibration]]; communication security to [[secoc]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="CAN bitwise arbitration: three nodes transmit simultaneously, dominant bits (0) override recessive (1) bit by bit, the lowest-ID node wins and continues while others back off; 120Ω terminations at both ends">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Bitwise arbitration: lower ID wins, lossless</text>
  <line x1="30" y1="150" x2="370" y2="150" stroke="var(--gray-4)" stroke-width="2"/>
  <g font-size="9" fill="var(--text-2)">
    <rect x="60" y="52" width="56" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="88" y="73" text-anchor="middle">node ID=0x10</text>
    <rect x="170" y="52" width="56" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="198" y="73" text-anchor="middle">node ID=0x11</text>
    <rect x="280" y="52" width="56" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="308" y="73" text-anchor="middle">node ID=0x12</text>
  </g>
  <path d="M 88 86 L 88 150 M 198 86 L 198 150 M 308 86 L 308 150" stroke="var(--gray-4)"/>
  <path d="M 88 150 L 120 118 L 150 150 Z" fill="var(--brand)" opacity="0.5"/>
  <text x="124" y="112" font-size="12" fill="var(--text-2)">lowest ID wins</text>
  <rect x="20" y="144" width="10" height="12" rx="2" fill="var(--surface)" stroke="var(--gray-4)"/>
  <rect x="370" y="144" width="10" height="12" rx="2" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="25" y="134" font-size="12" fill="var(--text-2)">120Ω</text>
  <text x="352" y="134" font-size="12" fill="var(--text-2)">120Ω</text>
  <text x="200" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">differential filtering · CRC · error accounting</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">bus check: end-to-end resistance ≈ 60Ω (parallel 120Ω)</text>
</svg>
```

### 一句话
CAN's "ID is priority" bitwise arbitration lets dozens of nodes share one wire without collisions — differential, verified and account-keeping; the homeland of real-time control signals.

### 使用场景
**什么时候用**
- Millisecond-class real-time control across powertrain, chassis, body
- Traditional carrier of diagnostics and calibration
- Small-data high-reliability node interconnection
- Multi-node distributed control on a shared, cost-sensitive harness
- Deterministic control loops that need priority scheduling
- Legacy platforms with mature tooling (DBC, diagnostic tools)

**什么时候不用**
- Image/point-cloud bulk — Ethernet/SerDes
- Low-cost slave nodes — LIN is thriftier
- Hard real-time where a delay bound must be proven — FlexRay/TSN
- Service-oriented large messages — automotive Ethernet

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: CAN is the deterministic representative of bus transport

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **CAN FD**：FD lengthens data fields (to 64 bytes) and speeds up the data phase (see [[can-fd]]) — classic CAN is its subset and foundation.
- vs **LIN**：CAN is multi-master arbitration (equal nodes), LIN single-master polling (master-slave, see [[lin-bus]]) — the two extremes of cost and complexity.
- vs **CAN XL**：the big-data-field family member (see [[can-xl]]) — three generations coexist by role, not by replacement.
- vs **FlexRay**：CAN is event-triggered with priority arbitration (delay is a statistical quantity); FlexRay is time-triggered with dedicated slots (delay is a design quantity, see [[flexray]]) — the two implementation routes to "real-time".

### 选择题
A segment shows "occasional communication faults" with rising error frames. The fastest physical-layer check?
- A. Replace all node controllers
- B. Measure bus resistance powered down — two 120Ω terminations in parallel should read about 60Ω; deviation means physical-layer trouble
- C. Upgrade the bus software
- D. Lengthen the bus
答案: B
解析: Missing or degraded terminations are the most common physical-layer ailment — a multimeter across the bus (normal ≈60Ω) localizes it in seconds; A/C/D all skip "check the physical layer first".

### 接下来学什么
- [[can-fd]] —— the lengthened evolution
- [[busoff-handling]] —— the full error-accounting rules
- [[uds-diagnostics]] —— the diagnostic protocol riding on CAN
- [[dbc-signal-matrix]] —— what each byte in a message means
- [[network-management]] —— sleep and wake of a segment

### 来源
- ISO 11898 road vehicles controller area network standard (name reference)
- CAN design application textbook (name reference)
