## 438. XCP & Calibration

- id: `xcp-calibration`
- 主题: `t4`

### 你可能会说

> Tuning torque response, torque limits — how do engineers "change parameters live" on a running system?

### 是什么
XCP (Universal Measurement and Calibration Protocol — the ASAM standard family, name reference, standardizing measurement acquisition and online parameter modification as master-slave sessions) is the calibration engineer's scalpel. It exists because control-algorithm parameters (PID gains, torque limits, MAP tables) need repeated tuning under real operation, and reflashing the firmware for every parameter change is unbearable iteration; XCP makes parameters "editable live, observable in real time". Here "calibration" means finding the best values for parameters, not the metrology sense of calibrating an instrument.

### 别名
XCP protocol、Calibration protocol、Online calibration、Universal measurement and calibration protocol、A2L database (name reference context)

### 正文分点
#### Principle
Two roles: the master (the calibration tool, issuing measurement/write requests) and the slave (the XCP server inside the ECU). Core capabilities: measurement acquisition (periodic upload of selected signals per events — observing the algorithm's internal state live) and parameter access (online read/write of calibration values — effective immediately). The A2L file (a description file declaring each calibration value's address, type and conversion, name reference) is the dictionary between master and slave. The transport rides CAN/CAN FD or Ethernet (FD multiplies efficiency, see [[can-fd]]).

The protocol splits two channels: requests and responses travel as command transfer objects (CTO), while bulk measurement and stimulation data travel as data transfer objects (DTO). Commands are sparse and request-response, data is streaming; sharing one channel would starve command responses when measurement runs heavy.

A session first connects to the slave and reads its resource description (protocol and transport parameters, available measurement resources), then configures the measurement list and calibration pages; all actions fall into four kinds: read memory, write memory, switch page, start/stop measurement. One CAN segment can carry several slaves, told apart by station address; typically only one master holds a session at a time — there is no distributed lock, so a later write silently overwrites an earlier one.

#### What it does
Online tuning of control-algorithm parameters (torque strategy, regen calibration), MAP-table acquisition and optimization (bench and vehicle calibration), verification and release of calibration data (the engineering closed loop). Lab and production measurement systems reuse XCP widely.

Sensor and extrinsic calibration ride the same road: current zero, resolver zero, radar and camera mounting angles are all "read live — compute the offset — write the correction"; sensor and actuator cards that say "calibration implemented via [[xcp-calibration]]" mean exactly this. Calibration automation builds on it too: scripts sweep parameters and judge steady state, turning "eyes on the curve" into "scripts sweeping points".

Calibration objects come in a few shapes: single constants, curves, MAP tables, switches and enums; the A2L describes them with unified types, and the tool renders editable tables and curves. The same mechanism is reused by HIL benches and end-of-line stations.

#### Measurement: DAQ, STIM and polling
There are three ways to get data:
- Polling: the master reads one address on demand, one round trip per value — simple but rate-limited, fit for spot-reading slow signals.
- DAQ (data acquisition): register the signals of interest as a measurement list bound to ECU events; when the event fires, the slave assembles frames and uploads them. This is the workhorse of calibration — measurement lands on the task raster, so what you see is what the algorithm actually uses.
- STIM (stimulation): the reverse direction — the master writes values into the slave, effective at event boundaries, for rapid prototyping and bypassing: swap out an algorithm output without reflashing.

The key concept is the event raster: measurement events hang off software tasks, forming typical grids such as 1 ms, 10 ms or crank-angle-synchronous. A signal placed on the wrong raster hides fast transients — "cannot see the jitter" usually means the wrong raster. Each frame carries a measurement timestamp so the master can align rasters onto one time axis; mixing rasters without alignment invents false causality.

Measurement is a real-time stream that costs bandwidth: a classic CAN frame carries 8 bytes, and after protocol fields only a handful remain, so "what you want to see" and "what you can see at once" are always a trade-off; moving to CAN FD (64 bytes) or Ethernet multiplies the signals that fit one raster (see [[can-fd]]).

#### Calibration: working page, reference page and write atomicity
Calibration values usually exist twice: the reference page in Flash is the baseline, the working page in RAM is what the tool is editing, and page selection decides which one the algorithm reads. Trying parameters leaves the baseline untouched; once satisfied, solidify the working page back into the reference page — the two-page mechanism is the precondition for daring to iterate on a real vehicle.

Why not write Flash directly: writes are slow, endurance is finite, and it cannot be read during an erase, so an erase per tuning step is unaffordable. The working page allows step-by-step tweaks at the price of losing everything on power-down — "forgot to solidify, lost all parameters at the next power-up" is the most common way to lose calibration data; solidifying writes to non-volatile storage, covered in [[eeprom-nvram]].

Atomicity deserves its own note: if a 32-bit parameter is written in several pieces, the control task may read it right in the middle and get a torn value — high half new, low half old — making the output jump. Engineering practice lets a group of parameters take effect as a whole via group page switching, or completes the write inside a critical section and re-initializes afterwards; the grouping recorded in the A2L therefore matters more than any single parameter.

The write boundary: both reads and writes happen on memory addresses, and a wrong address is not "the parameter does not take effect" but corruption of an arbitrary variable. Addresses must come from this firmware's link result, and the ECU side should fence the writable region with resource protection (seed-and-key unlock).

#### A2L: where the dictionary comes from and version lockstep
The A2L is not a hand-written document but an artifact of the build chain: the map file and debug symbols left after linking record each symbol's address and size, and the tool generates the A2L from them; for every calibration value it declares address, type, conversion method (linear, lookup, formula from raw to physical value) and unit, likewise for measurements. Through it the tool translates "torque limit" into "write 4 bytes at some address" — the A2L is the map in the master's hand.

Versions must match, and the reason is the linker: touch the firmware and symbol addresses are re-laid-out wholesale, so an old A2L fails entirely; writing a new firmware through old addresses may merely be ineffective or may corrupt other runtime data. Prevention is a process: generate the A2L together with the firmware, release them as one version, check the software version or checksum on connect, and refuse to write on mismatch.

A wrong conversion method lies just as well: swap gain and offset and the values read out carry numbers with the wrong physical meaning, drifting further with every tune. So "the curve looks normal" does not prove the chain is correct; cross-check against a known stable operating point or a standard source before solidifying a release.

#### Key metrics or failure modes
Four anchors: DAQ-list capacity (how many signals at what rate can be observed simultaneously), atomicity of online writes (would a mid-write power cut produce dirty parameters — critical-section protection), calibration address consistency (A2L and firmware versions must match — "dictionary mismatch" is the top source of calibration incidents), and sampling sync (measurements aligned to algorithm events). Typical failure scene: A2L and firmware version mismatch — "parameters written to wrong addresses", from harmless no-ops to corrupted runtime data; version lockstep management is the discipline floor of calibration engineering.

Failures split by which link breaks first:
- Dictionary wrong (A2L and firmware mismatched): measurements point at wrong symbols, writes land on wrong addresses — the most dangerous case, because continuing to tune turns an error into a conclusion.
- Channel congested (measurement overload): measurement frames cannot keep up, frames are dropped or bus load exceeds its limit, curves break into jumps, easily misread as algorithm jitter.
- Timing wrong (raster or timestamp inconsistency): different rasters drawn together, causality reversed.
- Write not atomic or not solidified: occasional jumps, or parameters revert to old values after a restart.

Quantities to watch: dropped-frame and overflow counters climbing steadily, periodic-frame jitter growing once measurement is on, whether values read back match what was written, whether parameters survive a reset, whether A2L and ECU software versions match. Any anomaly means fix the link first — tuning on a wrong dictionary is worse than not tuning.

One more counter-intuitive scene: measurement changes the measured system. Acquisition costs CPU and memory bandwidth; the more signals and the faster the raster, the less task margin remains, and a full measurement set slows the task and shifts results. So the measurement set for formal calibration stays lean and matches the set used for final verification.

#### How to use it: the four stages of calibration engineering
XCP is only a tool; calibration follows a process: ① software release and dictionary generation — freeze the firmware, produce the map file and A2L in the same batch, keep calibration values as addressable variables; ② bench calibration — watch responses and change parameters under steady and dynamic conditions, first establishing the MAP tables and basic gains; ③ vehicle calibration — correct under temperature, environment, drivability and energy-consumption conditions, focused on transients and boundaries; ④ solidifying and release — write the working page back to the reference page, bind calibration data to the software version, and verify by writing at the end of line.

The four stages demand different channels: benches have many signals and fast rasters, favoring CAN FD or Ethernet (see [[can-fd]]); vehicles prize portability and stable logging, where reconnect recovery matters more than peak bandwidth; release and production stages only verify, and on production cars XCP should be off. Scripting the sweeps, steady-state judgement and report generation speeds iteration up.

#### When not to use it
User-configurable parameters on production cars (seat memory etc.) do not ride XCP — that is application-layer configuration; XCP is an engineering-tool protocol, and its traces should be disabled in production communication (attack-surface minimization, see [[automotive-cybersecurity]]).

A second "do not use it" scene is measurement left permanently on: real-time control nodes have little margin to spare, and hanging a fast raster on them long-term steals compute and bandwidth and changes the measured system. Fleet-level long-term acquisition belongs to the telematics channel; to read one signal now and then, a diagnostic routine read is lighter.

Boundary: this card covers only the session mechanism, measurement and calibration channels, A2L and version discipline, and calibration usage and failure modes. Carriage layers belong to [[can-fd]] and automotive Ethernet; diagnostics and flashing to [[uds-diagnostics]]; production-surface treatment to [[automotive-cybersecurity]]; map files and symbol sources to [[cross-toolchain]]; calibration data solidification to [[eeprom-nvram]]; the flashing executor to [[bootloader]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="XCP master-slave calibration: the tool (master) over CAN/Ethernet to the ECU's XCP server (slave), real-time measurement upload and online parameter writes in parallel, the A2L description file as the shared dictionary, version consistency as the discipline floor">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">XCP: edit parameters live, watch internals in real time</text>
  <rect x="30" y="80" width="94" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="82.5" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">calibration tool (master)</text>
  <text x="77" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">A2L dictionary in hand</text>
  <rect x="276" y="80" width="94" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="323" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">ECU XCP slave</text>
  <text x="323" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">measurement + params</text>
  <path d="M 124 92 h 152" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 124 112 h -152" stroke="var(--gray-4)" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="200" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">write parameters online</text>
  <text x="200" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">periodic upload (CAN FD/Ethernet)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="114" y="177" text-anchor="middle">A2L must match firmware version</text>
    <rect x="206" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="261.4" y="163" text-anchor="middle">disable XCP in production (attack surface)</text>
  </g>
  <text x="244.2" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">version mismatch → parameters written astray: the top calibration incident</text>
</svg>
```

### 一句话
XCP lets calibration engineers "edit parameters live and watch internals in real time" — the A2L is the dictionary, version lockstep is the discipline, and production communication must keep it switched off.

### 使用场景
**什么时候用**
- Online tuning of control-algorithm parameters on real vehicles
- MAP-table acquisition and bench calibration
- Measurement systems and engineering data acquisition
- Calibration of sensor zeros and mounting extrinsics (current zero, resolver zero, radar mounting angle)
- Calibration automation: script parameter sweeps and steady-state verdicts

**什么时候不用**
- Production user configuration — application layer
- Leaving XCP open in production communication — surface discipline
- Long-term measurement on nodes with tight real-time margin — acquisition changes the measured system
- Reading a signal only occasionally — a diagnostic routine read is lighter

### 主线位置
当前: 4
标题: Communication chain: signal to cloud
说明: XCP belongs to services and diagnostics — the engineering tuning channel

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **UDS versus XCP**：UDS serves the maintenance face (faults, flashing, see [[uds-diagnostics]]), XCP serves the engineering face (measurement, tuning) — two protocols, two audiences, both closed on production surfaces.
- vs **A2L versus firmware**：the A2L is the "address dictionary" (a description file), the firmware is the "program body" — dictionary and text must share a version, mismatch equals incident.
- vs **Online calibration versus production calibration data**：XCP is the tuning tool (engineering state), final values are baked into firmware (product state) — tune, then "solidify and release".
- vs **XCP versus CCP**：CCP is XCP's predecessor (CAN-only, limited capability), XCP is its generalized successor — "CCP calibration" on an old ECU means the previous generation of the same job.

### 选择题
An engineer reports "parameters written, then control misbehaves and data corrupts"; the A2L file is three months old. The likeliest cause?
- A. Calibration-tool hardware fault
- B. A2L/firmware version mismatch — calibration addresses drifted, writes landing in wrong locations
- C. CAN bus overload
- D. Unstable supply
答案: B
解析: "Version gap + writes corrupting" is the classic A2L address-drift incident — firmware updates moved the calibration layout and the old dictionary points astray; version lockstep is the first discipline of calibration engineering.

### 接下来学什么
- [[can-fd]] —— XCP's efficient carrier
- [[uds-diagnostics]] —— the maintenance-face sibling protocol
- [[automotive-cybersecurity]] —— the discipline of closing the production surface
- [[cross-toolchain]] —— source of the A2L and map files
- [[eeprom-nvram]] —— solidifying calibration data and power-loss retention
- [[bootloader]] —— the executor of software updates and flashing

### 来源
- ASAM XCP standard family (name reference)
- Calibration engineering practice textbook (name reference)
