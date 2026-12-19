## 408. LIN Bus

- id: `lin-bus`
- 主题: `t4`

### 你可能会说

> Window and wiper "underling" nodes — do they deserve CAN too?

### 是什么
LIN (Local Interconnect Network — a single-master multi-slave, low-speed, low-cost serial bus, ISO 17987 family, name reference) is CAN's economy-class supplement. It solves the problem that masses of simple actuators and sensors (windows, seats, wipers, pumps) only need "to send and receive a few bytes on the master's schedule", so carrying their interface and harness cost on CAN is waste; LIN pushes cost to the minimum with "one master's schedule table". It is not a replacement for CAN but a layer below it: LIN gathers the twigs at the end of the trunk (one group of actuators for doors, seats and the tailgate), and the master feeds them into the vehicle through the CAN backbone.

### 别名
Local interconnect network、Low-cost bus、Master-slave bus、LIN 2.x、Single-wire bus、Vehicle low-speed bus

### 正文分点
#### Principle
Two structural decisions make LIN cheap: (1) single master, multiple slaves — every message is initiated by the master according to its schedule (slaves need no arbitration, so their interfaces shrink to UART-class hardware); (2) clock synchronization — slaves extract the clock base from the sync byte in the message header, dispensing with crystal oscillators (RC oscillation suffices), the single biggest contribution to node cost. The rate tops around 20 kbit/s class, and periodic polling by the schedule gives every signal a bounded maximum delay.

The causal chain is short: with no multi-master contention, slaves need no arbiter, error frames or hardened bit timing — one MCU plus one single-wire transceiver is enough; the clock comes from the sync field, saving the crystal and leaving only RC oscillation. The price is that scheduling, error decisions and retransmission all sit on the master — complexity is concentrated to make every slave cheap. For the same reason, upgrading functions in a LIN segment usually starts with the master's software and schedule headroom, not with slave hardware.

#### Message structure and frame types
A message has two parts: the header sent by the master — break field (at least 13 dominant bits, marking the frame start and also used for wake-up), sync field (fixed 0x55, from which slaves measure the bit time), identifier field (6-bit frame ID plus 2-bit parity); the response filled by the addressed node — 1 to 8 data bytes plus a 1-byte checksum. The checksum is either classic or enhanced: the former covers data only, the latter also includes the frame ID, and mixing them is a common source of "single node communication failure" during integration.

Frame types are unconditional, event-triggered (answer only on change to save bandwidth, falling back to individual polling on collision), sporadic, diagnostic and reserved — the frame type decides how the schedule is written and how complex the slave software becomes. One more constraint: a slave cannot transmit on its own, it only answers once named by a header — safety decisions such as anti-pinch and over-current must close locally in the smart actuator, never relying on reporting latency.

#### Schedule table and time determinism
The schedule table is LIN's "design as protocol": the master sends headers slot by slot, and the table states slot order and repetition period, from which every node's timing behaviour derives. The table ships with the LDF (LIN Description File), the same class of artifact as CAN's DBC and communication matrix; it must also reserve slots for diagnostic and event-triggered frames — if it does not, adding one function can eat the whole cycle's headroom.

Frame time is estimable: the header is about 34 bits and each data byte is 10 bits plus a 1-byte checksum; at 19.2 kbit/s an 8-byte full-load frame is about 124 bits, on the order of 6.5 ms (calculated), and a 2-byte small frame about 64 bits, on the order of 3.3 ms (calculated). Worst-case latency per signal = repetition period plus frame time and jitter, typically on the order of 10-100 ms (typical magnitude) — the designer assigns it and it is calculable, hence "slow but deterministic", the premise for body functions accepting LIN. Once the schedule is full, any new signal has to take time from somewhere else; that is the most common rework point when a LIN segment iterates.

#### Physical layer and electrical characteristics
One wire plus body ground return, in the 12 V battery domain. Dominant is pulled low by the transceiver while recessive is pulled back near battery voltage by a pull-up; per transceiver specification, dominant sits roughly below 20% of battery voltage and recessive above 80%; the master pull-up is stronger (1 kΩ class, with a series diode) and the slave pull-up weaker (30 kΩ class) — device manuals and the network specification govern.

The cost of a single wire is ground offset: different ground points differ in potential, load transients can reach several volts and add to the level decision; LIN tolerates this with low rate, slope control and common-mode range, unlike CAN which cancels it with a differential pair. So ground quality, ground-point placement and harness routing often decide field behaviour more than protocol parameters. A typical layout stays within tens of meters and about a dozen slaves (typical magnitude); LIN segments use no separate termination, so troubleshooting looks at waveform quality rather than measuring resistance.

#### Error handling, sleep and wake-up
Error handling is centralized: slaves only report bit errors, checksum errors and response timeouts, and the master decides on retransmission, degradation or a DTC — there is no CAN-style autonomous error counter and bus-off state machine. The upside is minimal slaves; the downside is that once the master software wedges, the whole segment can neither communicate nor heal itself — troubleshoot the master and the bus waveform first. After wake-up a slave must wait for the sync field to recalibrate, so the first frame is not necessarily reliable.

Sleep and wake-up are also master-led: a sleep command frame is scheduled, and wake-up uses a dominant pulse on the bus (typically hundreds of microseconds to a few milliseconds); cross-bus sleep coordination belongs to network management (see [[network-management]]). A common field issue is dark current: a node that fails to sleep or a bus woken repeatedly drains the battery after a few days of parking — measure the idle level and the wake pulse first, then disconnect slaves one by one.

#### Diagnostics, configuration and deliverables
LIN 2.x added node configuration and diagnostics: diagnostic frames use two fixed IDs for the master request and the slave response, slaves can have their identity read (supplier, function, serial number) and configuration written, so replacing an actuator of the same type needs no recalibration; the service layer is UDS-compatible (see [[uds-diagnostics]]). The deliverable is the LDF, the same class as DBC (see [[dbc-signal-matrix]]); the most common integration problems come from it — packing order or endianness mismatched, or two nodes on different LDF versions, showing up as "values get through but are wrong". For the production line this means an actuator can be identified as soon as it is plugged in, with no per-unit address written.

#### What it does
Body-comfort slave networking: window motors, seat adjusters, wipers, locks, pumps — slaves hang on LIN while the master (gateway or body controller) bridges the LIN domain into the vehicle via CAN. Smart actuators (see [[smart-actuator]]) and LIN are natural partners — slaves carry their own diagnostics and loops, and the master only collects status.

Selection follows "one master, one segment, one actuator group": how many slaves a segment carries depends on whether the schedule fits, harness capacitance and the fault-domain isolation requirement — a segment that fails without dragging others down compensates for the centralized risk.

#### Key metrics or failure modes
Four anchors: schedule design (period and order set each signal's maximum delay — bad design makes critical signals "queue too long"), clock-sync accuracy (RC oscillator skew window), master single-point nature (a dead master paralyzes the whole segment — fault-domain design must own this), error handling (slaves report to the master — no CAN-style self-accounting). Typical failure scene: the master's schedule software wedging — "the whole segment's actuators go silent at once", the fault domain pointing squarely at the master.

Measurable items: schedule headroom, worst-case latency of critical signals, slave clock deviation over the full temperature range, level decision margin, wake pulse waveform — a scope plus a LIN analyzer on the bench covers them. Common failures: master scheduling wedged (whole segment silent while CAN stays normal), insufficient sync accuracy (sporadic bit errors, more at temperature extremes), schedule overload (critical-signal latency over design, showing up as a slower function rather than an error), ground offset (intermittent loss in wet areas, after a car wash or on rough roads), ringing (more frame-tail errors after lengthening the harness or adding a branch).

#### Position in the E/E architecture
In a zonal architecture LIN's place is clearer: the zonal controller acts as the local master, collecting door, seat and tailgate actuators — "one end, one group" — over short LIN segments, then going up to the backbone over CAN FD or Ethernet (see [[zonal-controller]], [[domain-controller]], [[can-fd]]). With smart actuators (see [[smart-actuator]]) sinking the loop, LIN latency only affects status refresh rather than holding up the control loop. Short harness, fewer connectors, lower cost — this is the second chance zoning gives LIN.

Boundary: this card covers LIN protocol mechanics and segment design only; CAN belongs to [[can-bus]], network management to [[network-management]], harness to [[wiring-harness]], signal matrix and LDF/DBC to [[dbc-signal-matrix]], EMC to [[emc-overview]].

#### When not to use it
Real-time closed-loop control (motor current loops) — LIN's rate and schedule granularity cannot carry it; delay-sensitive multi-node contention — single-master scheduling is not designed for it. LIN's comfort zone is "slow, simple, cost-sensitive, tolerant of scheduling delay".

Also unsuitable: safety-related immediate decisions cannot wait for a schedule slot, and bulk transfers such as OTA, images or calibration data do not fit — hand those to CAN FD or automotive Ethernet segments.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="LIN single-master polling: the master polls each slave (window/seat/wiper/pump) per schedule, slave interfaces simplified to UART-class silicon, the master bridging into the vehicle via CAN">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">LIN: the master schedules, slaves answer on cue</text>
  <rect x="150" y="40" width="100" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">Master</text>
  <line x1="60" y1="120" x2="340" y2="120" stroke="var(--gray-4)" stroke-width="2"/>
  <g font-size="9" fill="var(--text-2)">
    <circle cx="80" cy="120" r="10" fill="var(--brand)" opacity="0.4"/>
    <text font-size="12" x="80" y="146" text-anchor="middle">window</text>
    <circle cx="160" cy="120" r="10" fill="var(--brand)" opacity="0.4"/>
    <text font-size="12" x="160" y="146" text-anchor="middle">seat</text>
    <circle cx="240" cy="120" r="10" fill="var(--brand)" opacity="0.4"/>
    <text font-size="12" x="240" y="146" text-anchor="middle">wiper</text>
    <circle cx="320" cy="120" r="10" fill="var(--brand)" opacity="0.4"/>
    <text font-size="12" x="320" y="146" text-anchor="middle">pump</text>
  </g>
  <path d="M 200 80 L 200 120 M 80 120 L 80 110 M 160 120 L 160 110 M 240 120 L 240 110 M 320 120 L 320 110" stroke="var(--gray-4)"/>
  <text x="200" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">schedule polling</text>
  <path d="M 200 80 L 340 80 L 340 40" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="320.8" y="34" font-size="12" fill="var(--text-2)" text-anchor="middle">into the vehicle via CAN</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="176" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="115" y="193" text-anchor="middle">no crystal: clock from the header</text>
    <rect x="204" y="176" width="156" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="271.3" y="179" text-anchor="middle">single point: master down, segment down</text>
  </g>
</svg>
```

### 一句话
LIN minimizes cost with "single-master scheduling plus clock from the header" — the economy cabin of body-comfort slave nodes, at the price of rate and a master single point.

### 使用场景
**什么时候用**
- Body-comfort slave nodes (windows, seats, pumps, locks)
- Smart actuator access bus
- Cost-sensitive, delay-tolerant sensor-actuator networking
- Zonal/body domain controllers collecting door, seat and tailgate actuators nearby
- Body slaves needing low-cost identity read and configuration

**什么时候不用**
- Real-time closed-loop signals — insufficient rate
- Delay-sensitive multi-node contention — wrong scheduling model
- Safety-related immediate decisions — cannot rely on a schedule slot to report
- Bulk transfers (OTA, images, calibration data) — far too little throughput
- Many nodes or a harness long enough to need differential signalling and termination — go to CAN or Ethernet segments

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: LIN is bus transport's economy cabin

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **CAN**：CAN multi-master with equal nodes at higher cost; LIN single-master with clear subordination at minimal cost (see [[can-bus]]) — divided by node "rank" and budget.
- vs **Master and gateway**：the LIN master is usually the gateway/body controller wearing two hats — "master" is a role, not a separate device.
- vs **Schedule versus jitter**：LIN delays are set by the schedule (designed, calculable) — "slow but deterministic", unlike CAN's high-load "delay jitter" in nature.
- vs **LIN versus a UART link**：LIN's physical layer is a 12 V single-wire transceiver and its protocol layer has headers, a schedule and diagnostics, so it is not two MCUs wired TTL-to-TTL — a plain serial link has no bus wake-up, collision handling or node identity.

### 选择题
A LIN segment's "all actuators go silent at once" while gateway CAN messages remain normal. The likeliest fault domain?
- A. One slave failed
- B. The LIN master's scheduling or transceiver failed — single-master means master failure paralyzes the segment
- C. Whole-vehicle power failure
- D. All slave firmwares crashed simultaneously
答案: B
解析: "Whole segment silent + CAN normal" points inside the LIN segment — the master is the single point whose failure takes everything with it; A/D affect single nodes, C would take CAN down too.

### 接下来学什么
- [[smart-actuator]] —— the typical LIN slave form
- [[can-bus]] —— the trunk LIN hangs from
- [[network-management]] —— cross-bus sleep/wake coordination
- [[zonal-controller]] —— where the LIN master lands in a zonal architecture
- [[dbc-signal-matrix]] —— field conventions of LDF/signal matrix

### 来源
- ISO 17987 local interconnect network standard (name reference)
- LIN application design textbook (name reference)