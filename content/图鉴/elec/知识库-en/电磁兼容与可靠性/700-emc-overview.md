## 700. EMC Overview

- id: `emc-overview`
- 主题: `t7`

### 你可能会说

> The wiper judders when the motor starts, the radar false-alarms — do these "mysteries" have a proper name?

### 是什么
Electromagnetic compatibility (EMC, Electromagnetic Compatibility — the ability of equipment to work correctly in its electromagnetic environment without producing unacceptable electromagnetic disturbance in it: emissions, EMI, and immunity, EMS, as its two faces) is automotive electronics' "coexistence discipline". The problem it solves: dozens of switching devices inside a car work at the same time, and the disturbance they produce in each other must be constrained; EMC turns "mystery faults" into "measurable, preventable, certifiable" engineering objects. It is a design discipline (making products intrinsically quiet and hard to disturb), a verification discipline (proving it with repeatable tests), and a change-management chain from requirements to mass production.

### 别名
Electromagnetic compatibility, EMC, electromagnetic interference management, emissions and immunity, electromagnetic compatibility (property), EMI and EMS management

### 正文分点
#### Principle
The full EMC chain: disturbance source (switching devices — a power stage switching tens of thousands of times per second is a natural transmitter) → coupling path (conducted along harnesses, radiated through space, see [[common-differential-mode]]) → victim (the disturbed receiver). Treatment acts at both ends and in between: suppress the source (slow switching, snubbers), block the path (filtering, shielding), harden the victim (immunity design). At vehicle level, certification tests come on top (emissions and immunity each have standard test methods, name reference).

Source, path and victim are all required: remove one link and the disturbance cannot reach the victim. There are three places to act, usually combined: suppressing the source is the most thorough but is paid for in efficiency, heat and cost (slower switching, higher losses); breaking the path is the most common (filtering, shielding, twisted pairs, grounding); hardening the victim is the most direct (software filtering, isolation, watchdog, protection devices). No single move is expected to fix everything — work is split by frequency band: conducted and grounding for low frequencies, shielding and layout for high frequencies.

The car is an especially harsh electromagnetic environment. The metal body is both a shield and a resonant cavity; harnesses are long and loop areas large, so they are natural antennas; high-voltage buses carrying tens to hundreds of amps (with large current change rates) and millivolt-level sensor signals often share one harness and one connector; externally, charging interfaces, wireless communication and diagnostic ports bring in disturbance. Add wide temperature, vibration and ageing, and EMC problems show up as "intermittent, and gone on another car" — which is exactly why they are hard to trace.

In the frequency domain, a square wave consists of the fundamental and harmonics, and the steeper the edge the stronger the high-frequency content — "switching a bit slower" lowers emissions at the cost of efficiency and heat. In the time domain, load dump, ESD and contactor action produce transients with high amplitude and wide spectrum — another class of disturbance (see [[automotive-transients]] [[esd-immunity]]). The usual conducted/radiated split: industry practice treats roughly 150 kHz to 30 MHz as mainly conducted (propagating along harnesses, measured in voltage or current) and roughly 30 MHz up to GHz as mainly radiated (propagating through space, measured as field strength); this is not an absolute boundary but a division of test and treatment methods — per program specification.

#### What it does
Explains a whole class of "mystery faults" (wiper judder, radar false alarms, audio noise — mostly EMC); guides filtering, shielding and layout design (see [[emi-filtering]] [[shielding-design]]); supports vehicle EMC certification (see [[emc-test-execution]]).

It breaks down by object into three levels: device and module level (filtering, PCB layout, shielding and grounding), component level (interface protection between ECUs, sensors and actuators), and vehicle level (harness routing, chassis grounding, antenna separation, external interfaces). All three share the source-path-victim frame, but the available means narrow and the cost grows level by level. EMC's value is "earlier is cheaper": limit allocation at requirements, filtering and protection selection at schematic, return paths and partitioning at layout cost almost nothing; fixing it on a prototype with shielding materials is a step up; changing it in mass production becomes a batch and recall problem.

#### Key metrics or failure modes
Four anchors: emission levels (conducted and radiated limit compliance), immunity (function normal under specified disturbance per port), margin (distance to limits — buffer for production spread), and mode identification (common versus differential — the premise of targeted treatment, see [[common-differential-mode]]). Typical failure scene: "sensor readings jump when the motor starts" — disturbance couples via the common-mode path into sampling; treat with filtering or routing, not sensor replacement.

The units of emission metrics are worth memorising: conducted emissions are usually given as voltage (dBµV) or current (dBµA), radiated emissions as field strength (dBµV/m); one curve is further split by detector — peak, quasi-peak and average: peak catches the worst instant, quasi-peak weights the actual nuisance, average looks at continuous disturbance; the limits themselves follow the "harm mechanism". Immunity metrics have two parts: what disturbance is applied (radiated field, conducted injection, transient pulses, ESD) and how far function may degrade; functional status is usually classed — normal, temporary degradation that self-recovers, recovery requiring human intervention, non-recoverable or damage — and the more critical the component, the stricter the class allowed (per program specification). So "it did not crash in the immunity test" does not mean pass; the degradation must not fall in a forbidden class.

Margin is a mass-production metric: material batches, harness routing, assembly tolerances, ground screw torque and shielding-gasket compression all shift results, so one prototype passing does not mean the production line passes. Common engineering practice is a few dB of margin (6 dB order is common, per program specification), verified with several prototypes and configurations. The failure chain usually runs: disturbance enters through an interface (sensor, power or communication line) → a front-end non-linear device rectifies or detects it → DC bias drift or digital bit errors → functional anomaly. Field symptoms are jumping readings, radar false alarms, audio noise, growing communication error frames, bus-off (see [[busoff-handling]]), screen flicker, occasional resets; the diagnostic signature is "time-correlated with a disturbance event, repeatable, and changing when shielding or filtering changes" — all three together justify opening an EMC case.

#### Design flow and the treatment landscape
EMC's typical place in the flow: limit allocation (vehicle to component, component to interface) → schematic (filter and protection selection) → PCB layout (return paths, ground planes, decoupling and partitioning, see [[pcb-layout-emc]]) → structure and harness (shielding, bonding, twisted pairs, routing, see [[shielding-design]]) → pre-test (near-field probes, current probes, pre-scan) → formal certification (see [[emc-test-execution]]) → mass-production change management. Each stage leaves less that can be changed and costs more, so reviews must be pushed upstream.

Treatment is remembered at three ends:
- Source end: lower switching speed and current change rate (gate resistors, snubbers, soft switching), spread spectrum to smear narrowband energy, ferrite beads to absorb high frequencies, smaller switch-node area; the price is usually efficiency, heat and cost.
- Path end: filtering ([[emi-filtering]]) with X capacitors, Y capacitors and common-mode chokes; shielding ([[shielding-design]]) with a continuous shield and low-impedance bonding; harnesses with twisted pairs run close to their return conductor to suppress common mode; grounding ([[grounding-design]]) designed as a low-impedance path per frequency band.
- Victim end: software filtering and anomaly recovery, communication checksums and retransmission, isolation ([[isolated-supply]]), watchdog and reset management, port protection devices (system level, see [[esd-immunity]]).

Key parameters first, for a feel of magnitudes: switching frequency from tens of kHz to hundreds of kHz (higher with wide-bandgap devices), switching edges in the nanosecond range; common-mode chokes in the mH range, X capacitors in the µF range, Y capacitors in the nF range and limited by leakage current; shielding effectiveness and insertion loss both in dB, quoted per frequency band. These are indicative typical magnitudes — device datasheets and the program specification govern. The best value in a review checklist is usually not a component but structure and placement: whether interfaces are filtered and protected, whether the ground plane is split, whether connector shields are bonded 360 degrees, whether power and signal lines are separated, whether sensitive signals stay away from switch nodes, whether software can recover from anomalies. Fixing these at design time is drawing a few lines; fixing them after mass production means changing moulds and harnesses.

#### Test and mass-production consistency
Tests come at component level and vehicle level. Component-level tests apply disturbance to a part and measure its emissions in a shielded room or anechoic chamber per the specification; vehicle-level tests put the car in a semi-anechoic chamber or on an open-area test site and measure the whole vehicle with specified antenna positions, harness routing and grounding. Why vehicle level is still needed after component level passes: harness length, ground impedance and nearby metal structures all change coupling — a component that is "clean" on the bench is not necessarily clean once installed.

Reproducibility is the core difficulty of EMC testing: the same prototype can move from pass to fail just by re-routing a harness, so the report must record setup, harness, grounding, prototype state and software version; the criteria are "emissions within limits" and "function stays within the specified class under immunity disturbance". A gap of site and measurement uncertainty remains between pre-test and formal test, and can only be absorbed by margin. Mass-production consistency is guarded by change management: capacitor dielectric, magnetic core material, shielding gasket, conformal coating, ground screw torque, connector supplier, software version — any change can move EMC results, so change review and the necessary retests are required; the line must also keep ESD and process discipline (see [[esd-manufacturing-control]]). When an EMC-type failure appears in the field, the right move is to return to the reproduction conditions and check the change record, not to swap parts first.

#### When not to use it
Chip-internal signal integrity (SI governs the self, EMC the environment, see [[signal-integrity]]); faults already attributed to pure software. EMC is the discipline of "electromagnetic phenomena", not of every intermittent fault.

#### Boundary of this card
This card covers the EMC overview only: source, path and victim, the two faces of emissions and immunity, metric conventions, the treatment landscape and its place in the flow. Emissions in depth: [[emi-emissions]]; immunity: [[immunity-ems]]; common/differential mode: [[common-differential-mode]]; filtering: [[emi-filtering]]; shielding: [[shielding-design]]; PCB: [[pcb-layout-emc]]; transients: [[automotive-transients]]; ESD: [[esd-immunity]]; test execution: [[emc-test-execution]]; reliability methods: [[reliability-overview]]. Signal quality inside a board belongs to [[signal-integrity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="EMC chain: disturbance source (switching devices) → coupling path (conducted/radiated) → victim, with treatment at three points — source suppression, path blocking, victim hardening — and the two faces of emissions and immunity">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">EMC: source, path, victim</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="70" width="92" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="70" y="90" text-anchor="middle">source</text>
    <text font-size="12" x="70" y="106" text-anchor="middle">switching devices</text>
    <rect x="154" y="70" width="92" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="90" text-anchor="middle">coupling path</text>
    <text font-size="12" x="200" y="106" text-anchor="middle">conducted + radiated</text>
    <rect x="284" y="70" width="92" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="330" y="90" text-anchor="middle">victim</text>
    <text font-size="12" x="330" y="106" text-anchor="middle">receiver</text>
  </g>
  <path d="M 116 95 h 38 M 246 95 h 38" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="140" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="83" y="155" text-anchor="middle">suppress source</text>
    <text font-size="12" x="77" y="170" text-anchor="middle">slow switching · snub</text>
    <rect x="147" y="140" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="155" text-anchor="middle">block path</text>
    <text font-size="12" x="200" y="170" text-anchor="middle">filter · shield</text>
    <rect x="264" y="140" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="317" y="155" text-anchor="middle">harden victim</text>
    <text font-size="12" x="317" y="170" text-anchor="middle">immunity design</text>
  </g>
  <text x="200" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">two faces: emissions EMI (outward) · immunity EMS (inward)</text>
  <text x="211.2" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">"mystery faults" are mostly EMC: identify mode first, then treat</text>
</svg>
```

### 一句话
EMC turns the "disturbance source → coupling path → victim" chain into measurable, preventable engineering objects — most "mystery faults" are EMC; identify common versus differential mode first, then treat the cause.

### 使用场景
**什么时候用**
- Qualifying "interference when the motor starts" and "wiper-induced" faults
- Framing filtering, shielding and layout design
- Preparing vehicle EMC certification
- Reviewing interface protection and harness routing
- Assessing whether a device, process or software change affects EMC

**什么时候不用**
- On-board signal-integrity issues — SI territory
- Intermittent faults already excluded from EM causes
- Pure software logic defects with no electromagnetic coupling
- Mechanical wear or thermal failure — see the reliability and structure cards

### 主线位置
当前: 1
标题: EMC and reliability chain: disturbance to quality loop
说明: The overview builds the source-path-victim frame before diving per segment

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **EMC versus SI**：SI governs "your own signal's quality"; EMC governs "coexistence with the environment" (see [[signal-integrity]]) — two faces of one coin, different objects.
- vs **EMI versus EMS**：EMI is "disturbing others" (emissions); EMS is "withstanding others" (immunity) — two faces of one discipline.
- vs **EMC versus signal drift**："readings jump" is not automatically a broken sensor — walk the EMC chain for the coupling path before touching the device.
- vs **Disturbance versus interference**：disturbance is the cause, interference the consequence — their positions on the chain differ, and so does the way immunity is described.

### 选择题
A car shows "pressure-sampling readings jump at motor start, recovering when it settles". By EMC thinking, what comes first?
- A. Replace the pressure sensor
- B. Identify the coupling path (common/differential mode) — locate source-path-victim, then decide filtering or routing treatment
- C. Reflash the sensor software
- D. Raise the sampling rate
答案: B
解析: "Start-correlated + recoverable" is classic EMC coupling — locate the path along the source-path-victim chain (mode identification precedes treatment); replacing the sensor (A) treats the symptom.

### 接下来学什么
- [[common-differential-mode]] —— how to identify the coupling path
- [[emi-emissions]] —— the emissions face in depth
- [[emi-filtering]] —— the treatment's main player
- [[immunity-ems]] —— the immunity face: disturbance types and functional status
- [[emc-test-execution]] —— from pre-test to certification

### 来源
- EMC principles textbook (name reference)
- Vehicle EMC design and certification guide (name reference)
