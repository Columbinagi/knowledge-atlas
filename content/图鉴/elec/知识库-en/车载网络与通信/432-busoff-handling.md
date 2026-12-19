## 432. Bus-Off Handling

- id: `busoff-handling`
- 主题: `t4`

### 你可能会说

> One node "going mad" spewing error frames — would it drag the whole bus down?

### 是什么
Bus-Off handling (CAN's error-counting and recovery mechanism — a persistently failing node is isolated offline, with the recovery policy managed by software) is the CAN network's immune system: a faulty node spewing error frames unchecked would drag the whole network down; hardware uses error counters to quarantine the "repeat offender" offline, and software decides when and how it returns. The chain has three stages — detection and bookkeeping, three-state definition, recovery and reporting — and this card covers the last two.

### 别名
Bus-Off recovery、Error-count mechanism、Node isolation policy、CAN fault tolerance、Error state machine

### 正文分点
#### Principle
CAN error handling has three layers; this card expands the last two (detection belongs to [[can-bus]]). The detection layer covers five error types — bit, stuff, CRC, form and acknowledgment; any of them fires an error frame that aborts the frame and makes the sender retransmit. That preserves single-frame integrity, but it cannot stop a node that keeps failing: every frame errors and is retransmitted, and the bad node keeps eating bandwidth.

The bookkeeping layer gives each node a transmit error counter (TEC) and a receive error counter (REC), with the backbone rules: a transmit error adds 8, a receive error adds 1, and a successful transmit or receive subtracts 1. The counters are not a punishment record but a sliding estimate of the recent error rate — successful frames wash out occasional errors, and only sustained failure accumulates. Hence the name Bus-Off: one mistake does not cut the node off; sustained mistakes do.

The definition layer splits three states by threshold: with neither counter above 127 the node is error active — it transmits and receives normally and may send active error frames (6 dominant bits); when either counter exceeds 127 it is error passive — it still transmits and receives, but sends only passive error flags (6 recessive bits) and no longer disrupts the bus with dominant levels; when TEC exceeds 255 it enters Bus-Off — it stops transmitting and receiving and only listens. Degrade first, then disconnect: error passive takes away an ailing node's right to disturb before it goes offline.

#### Error counting and the state machine
Each transmit error adds 8 to TEC, so about 32 consecutive transmit failures reach 256 and trigger Bus-Off (8×32=256, calculated value); each receive error adds only 1, so going offline that way is far slower. A successful transmit subtracts 1, so intermittent errors must outpace successes to accumulate (specific rules and exceptions follow the controller manual).

State transitions run both ways: either counter above 127 enters error passive, and both dropping back below 127 returns the node to error active. The easily missed hysteresis detail: while an error-passive node's REC is above 127, a successful reception drops it only into the 119–127 band rather than by 1 — otherwise a bad node that happens to catch one good frame would be whitewashed and the state would flicker back and forth. TEC above 255 enters Bus-Off, both counters stop counting, and the node waits for the recovery window to clear them.

What error passive loses is the right to send active error frames, not the ability to communicate: the node still takes part in arbitration and acknowledgment and only sends a 6-bit recessive flag when it detects an error. This degradation is a buffer zone — a node whose error rate is high but which has not dropped off stops producing error-frame storms first, leaving software time to warn and degrade.

#### Recovery strategy: the hardware window and software tiers
Hardware recovery is defined by the standard: a Bus-Off node that detects 128 consecutive "11 recessive bits" idle windows has TEC/REC cleared and returns to error active. At 500 kbit/s, 11 bits are about 22 microseconds and 128 windows about 2.8 milliseconds (calculated values); the fuller the bus, the harder a long recessive window is to come by, so recovery gets delayed. Two implementation differences: many controllers have an auto-recovery switch, and with it off the controller must be restarted by software (automotive projects often turn it off and keep recovery authority in software); CAN FD follows the same rules (see [[can-fd]]).

The software layer has to answer: how long to wait, how many attempts, and when to give up. Engineering practice lands on "software-managed recovery": the first few attempts are fast, on the order of a hundred milliseconds; after repeated failure it switches to slow recovery on the order of seconds; once the attempt limit is reached it stops trying and stays in the no-communication state until power-down or diagnostic intervention (typical magnitudes; the vehicle network specification rules). AUTOSAR's CAN State Manager (CanSM) is the standardized home for this: it manages start-up and shutdown, recovery delay and restart, and counting repeated Bus-Offs (together with [[network-management]]).

The fast-versus-slow choice is risk hedging: a short delay means short functional loss, but while the fault persists the node keeps coming back and failing, dragging the bus into an up-error-down oscillation; a long delay reduces churn but extends the functional gap and may force a safety degradation. The order is not recover first and sort it out later, but define "what to do while it is away" first — degradation path, default values, warnings — before recovery (see [[fail-operational]]); extreme cases call for "degrade first, recover later". For safety-related nodes, automatic recovery that keeps repeating may be less safe than staying offline.

#### Recovery storms and staggering
Bus-Off is rarely a single-point event. Common-cause faults such as a momentary harness short, a grounding offset, strong interference or a missing termination resistor knock out several nodes at once — the typical field description is "a whole segment of the bus drops out together and comes back together". Going offline is itself protection; the risk is the moment of return: dozens of nodes coming back online together, periodic frames, stale buffered commands and network-management frames all bursting out at once, superimposing on the residual fault, may trigger a second round of errors.

The standard action against a second shock is "staggering": a random delay added to the recovery wait (commonly tens to a hundred milliseconds, spread by node address or function domain; typical magnitudes), so returns are flattened in time; recovery split into two steps — listen only or heartbeat only first, then release periodic transmission once bus health is confirmed. Deeper still is state resynchronization: the vehicle state may have changed while the node was offline, so on return it must not keep controlling from stale caches — it must re-read inputs, redo handshakes and reset its state machine to a safe initial state; skip this and the symptom is wrong behavior after recovery.

#### What it does
Automatic quarantine of faulty nodes (preserving network communication), tiered recovery policies (fast/slow/manual), and fault reporting (bringing the event into diagnostics and degradation logic). It is the foundation of bus-level fault tolerance — functional-safety designs rely on it to guarantee "one madman cannot drag down the whole network".

Quarantine removes the persistently failing node and lets the rest keep communicating — the one hard guarantee; tiered recovery turns "when does it come back" into a calibratable policy; reporting turns the event into a DTC and logs (see [[uds-diagnostics]]); the coordination side is network management for sleep and wake-up, the gateway for missing cross-segment signals, and safety mechanisms for degradation — Bus-Off handles one node, the vehicle's response is the upper layers' job.

#### Key metrics or failure modes
Beyond the four anchors — counter rise and fall rate, recovery parameters, the functional blast radius while offline, and recovery-storm protection — the criteria read in three stages: counters, events, recovery. Counter stage: TEC/REC parked above 100 for a long time or an error-frame rate that keeps climbing — sub-healthy, not offline but worsening. Event stage: a single node Bus-Offs more often than the threshold within a window (the vehicle network specification; typically single-digit order) → point at the node or the harness; several nodes Bus-Off together → point at a common-cause physical-layer event. Recovery stage: Bus-Off again right after recovery (fault not cleared), coming back far later than designed (window too tight), or abnormal behavior after recovery (state not resynchronized).

Physical-layer culprits, roughly by frequency: termination resistor missing or fitted at one end only (about 120 Ω rather than about 60 Ω), harness short or open (CAN_H/CAN_L shorted together, to ground, to power), a transceiver holding the bus permanently dominant (stuck dominant — error frames may not even complete), common-mode overrun from ground potential differences, the harness running parallel to high-voltage cables, and connector contact resistance degrading (see [[common-differential-mode]], [[grounding-design]], [[wiring-harness]], [[connector-technology]]). The common trait is intermittency, tied to temperature or vibration; counter trends characterize it better than single events. Troubleshoot the physical layer before the node: power down and measure resistance, check termination and shorts; then supply and transceiver; software last.

#### Diagnostic reporting and the data chain
In diagnostics Bus-Off usually becomes a DTC: the event, the counters and freeze-frame data (voltage, temperature, vehicle speed and other operating conditions) are stored in fault memory; clearing the code re-tests if the conditions persist, and the records survive power loss (see [[uds-diagnostics]], [[eeprom-nvram]]). Two ways to read it: UDS fault codes and snapshots, or OEM custom DIDs that read TEC/REC and counts directly — the latter is not public, check the vehicle specification. On the network side the event rolls up to the gateway and the cloud: many vehicles showing several nodes Bus-Off at the same location basically identifies the harness or a common-cause interference (see [[gateway]]).

The value of reporting is turning a transient fault into traceable data. Bus-Off is often intermittent and will not reproduce on the spot; only counters and event timestamps leave evidence — not just "it happened" but how many times, at what interval, how many recoveries and how soon it recurred; that set decides repair or harness change.

#### When not to use it
Simple buses without CAN's counter hardware (LIN is managed by the master node, see [[lin-bus]]); Bus-Off is inherent to the CAN mechanism — "whether to handle it" is not the question, "how to recover" is the design point.

Three boundaries are easy to blur. First, not every bus has Bus-Off — LIN's master-slave scheduling has no node self-isolation, and a failed slave is judged by the master's no-response verdict; Ethernet is a point-to-point link whose break is link down (see [[automotive-ethernet]], [[ethernet-phy]]). Second, do not treat Bus-Off as an active network cutoff switch — it is a passive result of an error rate over threshold; isolate a function with an application-layer state machine. Third, do not build software error counters to replace the hardware mechanism — the counters live in the protocol controller and are synchronized to bit timing; software can only monitor trends.

#### Boundaries
Boundaries: this card covers only error counting, the three-state definition, Bus-Off recovery strategy, recovery-storm protection and diagnostic reporting. Frame format, bit arbitration and the five error-detection types belong to [[can-bus]]; CAN FD frame format and data-phase bit rate to [[can-fd]]; LIN master-slave scheduling to [[lin-bus]]; Ethernet links to [[ethernet-phy]]; sleep and wake-up to [[network-management]]; the diagnostic protocol and DTC structure to [[uds-diagnostics]]; gateway aggregation to [[gateway]]; fail-operational and degradation to [[fail-operational]]; common-mode interference to [[common-differential-mode]]; grounding return to [[grounding-design]]; harness and connectors to [[wiring-harness]], [[connector-technology]]; message authentication to [[secoc]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="CAN error counting and Bus-Off flow: error frames accumulate counters, at 256 the node enters hardware isolation, software manages recovery (delay + limits + reporting), with recovery-storm protection and staggered return annotated">
  <text x="207.9" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Bus-Off: quarantine the repeat offender, keep the network alive</text>
  <path d="M 40 150 h 90 l 10 -60 h 60" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="44" y="170" font-size="12" fill="var(--text-2)">error frames → counters climb</text>
  <text x="150" y="80" font-size="12" fill="var(--text-2)">at 256</text>
  <rect x="220" y="70" width="80" height="40" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="2"/>
  <text x="260" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">Bus-Off</text>
  <text x="260" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">hardware quarantine</text>
  <rect x="316" y="70" width="70" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="343.9" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">software recovery</text>
  <text x="351" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">delay + limits</text>
  <path d="M 130 90 h 90 M 300 90 h 16" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="122.1" y="193" text-anchor="middle">report to diagnostics: Bus-Off as DTC</text>
    <rect x="206" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="207" text-anchor="middle">stagger collective recovery</text>
  </g>
</svg>
```

### 一句话
The Bus-Off mechanism quarantines "repeat offender" nodes offline through error counters — the network's immune instinct; recovery is software's responsibility, and storm protection is the design key.

### 使用场景
**什么时候用**
- CAN node recovery-policy design (delays, attempt limits, reporting)
- Analyzing "whole-segment dropout" events (collective Bus-Off)
- Functional-safety communication degradation design
- Characterizing intermittent harness, connector and termination faults (via counter trends)
- Reviewing auto-recovery switches, attempt limits and delay parameters

**什么时候不用**
- Master-slave buses such as LIN — managed by the master node
- Bus-Off is inherent hardware behavior — the design space is the recovery policy
- An Ethernet link drop — that is link down, not Bus-Off
- Using an active network cutoff to isolate a function — use an application-layer state machine or network management

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: Bus-Off is bus transport's immune mechanism

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Bus-Off versus disconnection**：Bus-Off is count-triggered active quarantine (recoverable); disconnection is physical breakage (harness cut) — "quarantined" and "lost" have different causes and diagnosis paths.
- vs **Error frames versus counters**：error frames are single events; counters are cumulative history — "occasional error frames" are normal, "fast-rising counts" are the ailment.
- vs **Recovery versus degradation**：recovery is "bring it back"; degradation is "cope while it is away" — both must be designed (see [[fail-operational]]).
- vs **Error passive versus Bus-Off**：error passive still transmits and receives (it only cannot send active error frames); Bus-Off has stopped transmitting and receiving — one is a downgrade, the other an offline state, with thresholds at 127 and 255.

### 选择题
"Several CAN nodes briefly drop and recover together while driving"; logs show near-simultaneous Bus-Off entries. The likeliest event chain?
- A. All nodes failed simultaneously in hardware
- B. A momentary harness short/strong interference spiked many nodes' counters → collective Bus-Off → collective recovery once the fault passed
- C. Battery voltage sag caused restarts
- D. Gateway software crash
答案: B
解析: "Many nodes Bus-Off at once + brief recovery" points at a shared physical-layer event (momentary short or strong interference) — the counting mechanism working as designed; the engineering lesson is staggered recovery against collective shock.

### 接下来学什么
- [[can-bus]] —— the error machinery's parent
- [[can-fd]] —— the same counting rules on a new frame format
- [[network-management]] —— coordination with recovery, sleep and wake-up
- [[fail-operational]] —— degradation when a node is absent
- [[uds-diagnostics]] —— Bus-Off's diagnostic reporting

### 来源
- ISO 11898 error-handling mechanism (name reference)
- CAN fault tolerance notes (name reference)
- AUTOSAR CAN state management specification (name reference)
