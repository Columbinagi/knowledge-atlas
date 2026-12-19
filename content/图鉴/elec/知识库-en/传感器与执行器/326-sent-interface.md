## 326. SENT Interface

- id: `sent-interface`
- 主题: `t3`

### 你可能会说

> Passing a sensor value as an analog voltage still needs interference protection? Is there nothing more "digital"?

### 是什么
SENT (Single Edge Nibble Transmission — a unidirectional digital interface encoding data in pulse widths, SAE J2716 standard family, name reference) is the standard digitized output of modern automotive sensors. It exists because analog voltage outputs suffer interference on long harnesses, limit precision, and cannot self-report diagnostics; SENT encodes "pulse width as data" — bringing interference immunity, verification and diagnostics together. The interface only turns a physical quantity into a verifiable number and reports health; transduction and conditioning live upstream and downstream — boundaries at the end of the card.

### 别名
Single edge nibble transmission、SENT protocol、Digital sensor interface、J2716 (name reference)、Nibble transmission interface、Unidirectional sensor interface

### 正文分点
#### Principle
The encoding is "one pulse per nibble (4 bits)": each data nibble is represented by the interval between two falling edges (12–27 ticks, the tick defined by the protocol clock) — time is information, amplitude carries nothing, so amplitude interference is naturally powerless. A frame = sync pulse + status nibble + data nibbles + CRC check; slow channels (sensor temperature) and fast channels (pressure main value) multiplex in parallel.

Why codes start at 12 ticks: a nibble has 16 codes, code n is represented by "12 +" n ticks, and 12 is the lower pulse-width bound (too narrow gets eaten by filtering and is hard to measure accurately); 12 through 27 gives 15 steps, one tick per step, so a timing error scales straight into a value error. The price is clock sensitivity: the receiver does not know how long the sender's tick is, so every frame first measures the ruler with the sync pulse.

#### Frame structure and timing
A frame skeleton is one sentence to memorize: sync pulse → status nibble → several data nibbles → CRC nibble, with an optional pause pulse at the end. The sync pulse is a nominal-56-tick "ruler"; the status nibble reports state and doubles as the slow-channel carrier; the data nibbles are the main value, their count set by configuration (commonly 3–6, i.e. 12–24 bits, indicative); CRC provides 4-bit verification; the pause pulse pads the frame length so the frame rate stays constant.

Keep the fast and slow channels apart: the fast channel is the data nibbles, the main value refreshed every frame; the slow channel strings a few status-nibble bits across frames, and only after several frames (commonly groups of 8 or a dozen-plus frames, indicative) forms a low-speed message with message ID, data and checksum, carrying temperature, serial number, diagnostics and configuration. Both travel in the same pulse train — the main value real-time, slow variables refreshing at tens-of-milliseconds scale.

#### What it does
The standard output for mid/low-speed sensors: pressure, temperature, position, level; and the standard for new-generation safety sensors (brake pressure, steering angle — safety parts demand built-in verification and diagnostics). Over analog outputs the gains are: interference immunity, CRC verification, status self-reporting ("sensor overheating", "signal saturated") — analog can only "give a value", SENT gives "value + health".

On vehicles it mostly watches the gauges inside safety loops: master-cylinder and wheel-brake pressures (ESC and brake-by-wire), steering angle and steering torque (EPS), pedal and throttle position, intake manifold absolute pressure, temperature and fluid level. The common thread: control loops close on them, and the worst case is not a missing value but a wrong one that looks right.

#### Decoding at the receiver
Receiving is more fiddly than sending: the sender only counts ticks pulling low, while the receiver must read time accurately from the pulses. A typical implementation is timer input capture — timestamp every falling edge, the difference between neighbors is one cell width; then divide the sync-pulse width by 56 to get the local tick, divide each interval by that tick, round down, subtract 12, and the nibble is recovered.

Dividing by the sync pulse is the key step: the sender's crystal is off and drifts with temperature, so measuring it afresh every frame recalibrates the ruler each frame and cancels static error. The price is that the sync pulse must be clean — distort it and the whole frame's scale skews, scaling every value together. Hence legality checks: intervals must fall inside the 12–27 tick window and the sync pulse inside tolerance, out-of-range frames are rejected; CRC-failed frames are dropped, and timeouts plus plausibility checks are handled at the ECU system layer (see [[safety-mechanisms]]).

#### Key metrics or failure modes
Four anchors: tick accuracy (transmit/receive clock skew becomes data error — receiver tick calibration is homework), channel multiplexing (fast/slow time allocation), CRC coverage (its span sets the missed-detection rate), diagnostic-nibble richness (the health-status vocabulary). Typical failure scene: clock skew causing periodic data jitter — "readings wobble in a small regular pattern", audit receiver tick calibration; a bad harness connection dropping a nibble — CRC catches and discards the whole frame, seen as "frame rate dropping" rather than "values wrong": the philosophy of verification is "better to drop a frame than deliver a wrong value".

The causal chain: tick error makes the nibble ruler inconsistent, shifting decoded values or jumping codes; poor channel allocation pits main-value and slow-message refresh rates against each other; limited CRC coverage lets missed bad frames enter the control loop as "occasional implausible values" rather than "persistent frame drops"; few diagnostic bits mean faults are inferred indirectly, one step slower.

A 4-bit CRC's missed-detection rate is on the order of 1/16 (random-error model, indicative): it catches most single-bit and short-burst errors but not every error pattern — safety parts cannot treat a passed CRC as proof of a correct value, and must back it with plausibility checks and redundancy (see [[asil-functional-safety]]). Another failure source is edge quality: amplitude attenuation does not change the data, but a slower edge plus noise jitters the threshold crossing, equivalent to a timing error, showing as "readings jump randomly in small steps", distinguishable from the regular jitter of clock skew.

#### Key parameters and magnitudes
When reading a datasheet, grab the checkable numbers first (typical magnitudes, indicative, subject to the device datasheet and system specification): tick base commonly on the order of 3 µs, clock tolerance allowed within roughly ±20%; sync pulse nominal 56 ticks; nibble 12–27 ticks; a frame on the order of 0.5–0.8 ms; frame rate on the order of 1–2 kHz; resolution commonly in 12-bit or 16-bit configurations; the link is single-ended, three wires (supply/ground/signal), with 5 V logic typical — enough for millisecond control loops, orders of magnitude away from images and point clouds.

Bits are not precision: 3 data nibbles are 12 bits and 4 are 16 bits, but timing error, edge jitter and drift across the full temperature range all eat into them — the total error band in the datasheet is the precision you actually get. Two parameters are easy to miss: update rate and latency (control-loop stability must be computed on total latency), and the slow-channel refresh period (it follows slow messages and cannot be used as a real-time value).

#### Selection and integration
SENT's fit can be summed up in four words: one sensor, point-to-point, safety-related, mid/low speed — one sensor owns one signal line, there is no addressing or arbitration, verification and status are required, and the frame rate is on the order of kHz. Meet those four and it is usually less work than "analog sampling + ECU-side conditioning", and cheaper than CAN/LIN.

How it splits work with neighboring interfaces: analog ratiometric voltage is cheapest but has no verification or diagnostics; PWM also encodes a value in time, yet has no standard CRC or status channel and is private encoding; PSI5 uses two-wire current modulation, common in airbag links; LIN is a bidirectional bus needing a master node and transceivers; CAN/CAN FD is a multi-node bus with a heavier stack (see [[can-fd]]); SPI suits short on-board runs. SENT sits in the slot "above analog, below buses".

Vehicle-level integration details: every SENT sensor takes one ECU input channel (a timer-capture resource); with several sensors, count the peripherals first instead of making do with software polling; treat the harness as a single-ended signal — clean reference ground, short return path, routed away from motor phase and high-current bus lines (see [[wiring-harness]], [[connector-technology]], [[grounding-design]]); choose automotive-grade connectors and terminals resistant to fretting wear.

#### Quality and defects
Field faults are easiest to triage by symptom, in four classes: falling frame rate with values unchanged — an intermittent link (connectors, harness wear, loose contact) makes occasional frames fail CRC and be dropped; small regular wobble in readings — tick calibration or clock drift; random jumps in readings — edge jitter (interference, ground shift, insufficient filtering); a dead line — open circuit, short, loss of power or internal fault, with the ECU reporting a timeout.

Triage order: link before head, digital before analog — first read the ECU's frame counter and CRC error counter (many MCUs' SENT peripherals expose them) to separate "no frames", "bad frames" and "good frames but wrong values"; no frames → check supply and harness, bad frames → check edges and interference, good frames with wrong values → suspect the sensor itself and its calibration. Communication faults must be detected and the system steered to a safe state on time (see [[asil-functional-safety]]).

#### When not to use it
High-bandwidth scenes (images, point clouds) exceed SENT — LVDS/SerDes territory (see [[lvds-serdes]]); cheap analog sensors on short low-interference runs still cost less — SENT's premium buys reliability and diagnostics, not always worth paying in benign environments.

Several more boundaries to weigh: bidirectional interaction (reading configuration, online calibration) — SENT is unidirectional, so configuration takes a second channel; multiple sensors on one wire — SENT has no addressing, point-to-point is its structure; high-precision timestamps or distributed synchronous sampling — that is TSN and automotive Ethernet work (see [[tsn]], [[automotive-ethernet]]); very long harnesses or strong ground-potential differences — the single-ended ground reference becomes a problem, requiring isolation or a differential alternative.

#### Boundary
This card covers only the SENT interface layer: encoding and frame structure, receiver decoding, parameters and selection, integration and troubleshooting. Transduction principles belong to the sensor cards (pressure in [[pressure-sensor]], position in [[magnetic-encoder]], temperature in [[temperature-sensor]]); upstream conditioning to [[signal-conditioning]]; harnesses, connectors and grounding to [[wiring-harness]], [[connector-technology]], [[grounding-design]]; EMC and functional safety to their own cards; vehicle-level sensor statistics to the NEV atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SENT encoding: after a sync pulse a pulse train whose intervals encode nibbles, CRC at frame end, annotated "time is data" and the drop-frame-over-wrong-value philosophy">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SENT: time is the data</text>
  <path d="M 30 90 h 0 l 0 -22 h 40 l 0 22 h 0 l 0 -14 h 30 l 0 14 h 0 l 0 -10 h 24 l 0 10 h 0 l 0 -18 h 36 l 0 18 h 0 l 0 -12 h 28 l 0 12 h 0 l 0 -16 h 32 l 0 16" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <line x1="30" y1="110" x2="270" y2="110" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="36" y="56" font-size="12" fill="var(--text-2)">sync</text>
  <text x="90" y="66" font-size="12" fill="var(--text-2)">data nibble 1</text>
  <text x="170" y="80" font-size="12" fill="var(--text-2)">data nibble 2</text>
  <text x="246" y="56" font-size="12" fill="var(--text-2)">CRC</text>
  <text x="90" y="130" font-size="12" fill="var(--text-2)">pulse interval (tick count) = 4 bits</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="106" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="87" y="177" text-anchor="middle">amplitude carries nothing</text>
    <rect x="152" y="160" width="106" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="205" y="163" text-anchor="middle">CRC + status self-report</text>
    <rect x="270" y="160" width="106" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="323" y="177" text-anchor="middle">drop frames, not truth</text>
  </g>
  <text x="204.6" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">weakness: low bandwidth — images and point clouds go to SerDes</text>
</svg>
```

### 一句话
SENT encodes data into pulse intervals — amplitude interference cannot touch it, CRC keeps wrong values out, and dropping a frame beats lying.

### 使用场景
**什么时候用**
- Safety sensor outputs (brake pressure, steering angle) — verification and diagnostics mandatory
- Digitizing mid/low-speed analog sensors
- Systems needing sensor health self-reporting
- Long harnesses in high-interference locations (chassis, wheel ends) — time encoding beats amplitude for robustness

**什么时候不用**
- High-bandwidth image/point-cloud transport — LVDS/SerDes
- Cheap analog runs on short benign distances
- Interfaces needing bidirectional communication, online calibration or configuration reads
- Concentrated wiring with several sensors on one line — no addressing, use a bus instead

### 主线位置
当前: 4
标题: Sensing and actuation: physics to action
说明: SENT belongs to the digital-interface stage — the sensing chain's exit

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Analog voltage output**：analog carries data in amplitude (interference-prone, unverified); SENT carries it in time (immune, verified, diagnostic) — reliability traded for cost.
- vs **PWM output**：PWM also encodes in time but without CRC or standardized status; SENT is a standardized protocol family — "private encoding" versus "industry standard".
- vs **CAN output**：CAN is a multi-node bus (see [[can-bus]]) with higher cost and latency; SENT is a point-to-point dedicated line — optimal for single-sensor direct connection.
- vs **PSI5**：PSI5 likewise targets safety sensors (airbags and the like) but uses two-wire current modulation and can host several sensors; SENT is voltage pulses, point-to-point — a "bus-style safety interface" versus a "dedicated digital line".

### 选择题
A safety sensor's SENT stream shows "frame rate dropping but values themselves normal". The soundest explanation?
- A. The measuring element is damaged
- B. Harness contact faults cause some frames to fail CRC and be discarded — the verification mechanism working as designed, dropping frames rather than delivering wrong values
- C. Controller software bug
- D. Tick clock drift
答案: B
解析: "Frame rate down + values correct" is exactly CRC discarding damaged frames — a poor connection corrupts occasional nibbles and verification drops the whole frame, keeping wrong values out of the system; the philosophy functioning, not a fault. D would jitter data, not lower frame rate.

### 接下来学什么
- [[signal-conditioning]] —— the conditioning stage before SENT
- [[can-bus]] —— the higher-layer network
- [[pressure-sensor]] —— SENT's typical user
- [[wiring-harness]] —— harness constraints for SENT single-ended runs
- [[asil-functional-safety]] —— communication-fault handling for safety parts

### 来源
- SAE J2716 SENT standard family (name reference)
- Digital sensor interface application notes (name reference)
