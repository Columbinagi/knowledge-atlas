## 500. ECU Overview

- id: `ecu-overview`
- 主题: `t5`

### 你可能会说

> Controllers, domain units, gateways… what is actually inside these "boxes"?

### 是什么
An ECU (Electronic Control Unit — the minimal vehicle computing unit integrating power conditioning, processor, peripheral drivers and communication interfaces) is the software stack's physical host. It exists because every control function needs "a reliable, certifiable, maintainable piece of computing hardware" to live on — the ECU is that hardware's standard form.

### 别名
Electronic control unit、Controller、Control module、Vehicle computing unit

### 正文分点
#### Principle

A typical ECU's five segments: power conditioning (the PMIC power tree, see [[pmic]]) → processor (MCU/SoC hosting the software, see [[automotive-mcu]]) → communication interfaces (CAN/Ethernet transceivers, see [[can-bus]]) → drive and sampling (power drivers and conditioning front ends, see [[signal-conditioning]]) → housing and connectors (mechanical protection and vehicle access). The software stack rises bottom-up: driver layer → OS/middleware → application layer (the cards that follow in this topic).

These five segments map to five physical boundaries: the power segment turns the vehicle's coarse supply into clean voltage the chips can eat; the processing segment finishes the control law within a millisecond-scale period; the communication segment puts local state onto the vehicle network; the drive segment amplifies weak logic commands into power that can move relays, motors and valves; the housing-and-connector segment fights temperature, vibration, moisture and insertion wear. The split is not a design preference but a survival requirement — wherever one segment is under-designed, failure emerges from that link.

Software and hardware relate as tenant and house: the application layer only sees interfaces, the middleware moves signals, the driver layer sits against chip registers. Hardware resources (Flash, RAM, CPU headroom) decide how much software the house can hold — a domain controller fits several applications while a small ECU runs exactly one; the software did not get simpler, the house got bigger (see [[domain-controller]]). Functional safety conversely demands that the hardware lay the foundation first: lockstep cores, memory checking and supervision circuits are what make safety mechanisms available to software at all (see [[chip-level-safety]]).

#### What each of the five segments does

Power conditioning is the ECU's first life-or-death line. Vehicle power first passes reverse-polarity protection, load-dump clamping and filtering, then the PMIC splits the voltage rails for processor, memory and peripherals; power-up sequencing, reset thresholds and the watchdog govern "can it wake reliably, can it be pulled back on error". A passenger-car 12 V system commonly operates over roughly 9–16 V, and cold-crank droop, generation overvoltage and load dump all need headroom (typical magnitudes, subject to the project's power spec). Sleep current is a hard target too: a parked vehicle must not drain flat over weeks, so a single controller is often pushed down to the milliamp — even microamp — range (design-target figures, indicative).

Processors split two ways: the MCU runs real-time control at tens to hundreds of megahertz with hundreds of KB to a few MB of on-chip Flash, living on interrupt response and determinism (see [[automotive-mcu]]); the SoC runs heavy compute with multiple cores and accelerators for cockpit and ADAS (see [[automotive-soc]]). They cannot be measured with one ruler — the MCU is strong at being on time, the SoC at computing a lot; cramming ADAS algorithms into an MCU, or making an SoC close a hard-real-time loop, are both misplacements.

Communication interfaces are the door between the ECU and the vehicle network: CAN/CAN FD transceivers carry real-time control frames, LIN carries low-cost slave nodes, Ethernet carries bulk traffic (see [[can-bus]], [[lin-bus]], [[automotive-ethernet]]). The drive and sampling segment decides whether the ECU can act and sense: high-side/low-side drivers and H-bridges turn logic levels into load current, while sampling front ends amplify, filter and clamp small signals before the ADC (see [[signal-conditioning]]). Housing and connectors are the most easily overlooked: protection rating, sealing and heat path are set by mounting position — cabin, chassis and engine bay have completely different requirements (see [[connector-technology]]).

#### What it does

In the distributed era, one function per ECU (engine control, steering assist, window control); in centralized architectures, multiple functions converge into domain controllers (see [[domain-controller]]) — the ECU's "form" changes while its "five segments" hold. Vehicle ECU counts range from dozens in economy cars to hundreds in intelligent ones (industry figures as of 2026).

Be precise about the count: the "hundreds" here counts microcontroller nodes (including controllers built into assemblies), not the number of standalone boxes; after domain centralization and zoning, standalone controllers shrink while semiconductor content and software scale per vehicle rise (see [[architecture-evolution]]). The merger is paid for in wiring, cost and maintainability; the counter-constraint is a larger failure footprint, which forces safety and cybersecurity to be redistributed (see [[fail-operational]]).

#### Standalone ECU or absorb into a domain controller

Fix the order of judgment: first ask whether the function needs independent compute, then whether it needs an independent failure domain, then look at the safety class and the diagnostics/update boundary (safety-critical functions are reluctant to share a chip with entertainment, see [[asil-functional-safety]]), and only then compare cost, weight and wiring. Reversing the order — merging on price first — tends to be torn down again at the safety-argument stage.

Two engineering constraints are usually overlooked: one is I/O distance — the farther a sensor or actuator sits from the controller, the more wiring and signal-integrity trouble, and zoning settles that bill by physical position (see [[zonal-controller]], [[signal-integrity]]); the other is software ownership — hardware and base software come from tier-one suppliers while application software is built by OEMs or software vendors, which decides interface and flashing responsibility (see [[autosar-cp]], [[bootloader]]).

#### Key metrics or failure modes

Four anchors when reading ECU specs: compute and real-time capability (enough power? determinism met?), functional-safety class (ASIL capability — hardware mechanisms set the ceiling, see [[chip-level-safety]]), environmental grade (mounting temperature and vibration), and serviceability (flash and self-diagnosis support). Typical failure scene: corroded connectors causing "intermittent function loss" — the board is fine but the access is not; "check access first, board second".

Read the four anchors properly: compute is judged by full-load headroom rather than peak figures — load is periods plus events stacked together, and insufficient headroom drops a cycle in specific operating states; real time is judged by interrupt latency and worst-case execution time (see [[automotive-rtos]]). Safety class is the combination of hardware mechanisms (lockstep cores, memory checking, independent watchdog), and software can only work within the hardware ceiling (see [[safety-mechanisms]]). Environmental grade follows mounting position — devices and structure are chosen against the worst case of that position (see [[mission-profile]]). Diagnostic capability is whether the vehicle level can say where it broke — DTCs, freeze frames and a flash channel are all needed (see [[uds-diagnostics]]).

The magnitudes that matter on a datasheet (typical magnitudes, subject to project documents): operating temperature is graded by position — cabin commonly −40 to +85 °C, engine bay commonly −40 to +125 °C; the 12 V supply is commonly designed over roughly 9–16 V with cold-crank and overvoltage headroom; sleep current commonly sits in the milliamp to microamp range; MCU-side Flash runs from hundreds of KB to a few MB, while SoC-side storage reaches tens of GB. These numbers are not for memorizing but for building magnitude sense — in a review you can see at a glance "this chip cannot hold that software" or "this temperature grade does not belong in the engine bay".

Failures sort themselves by segment: power — voltage droop, overvoltage and capacitor aging (rising ripple); processing — watchdog resets, memory bit flips; communication — damaged transceivers, bus shorts or missing termination (see [[busoff-handling]]); drive — power-device breakdown and load shorts, showing up as protection trips or outputs stuck on; access — connector fretting corrosion, backed-out terminals, leaky seals (see [[corrosion-protection]]). Industry experience puts a sizeable share of field failures at the access and power ends rather than at the processor itself (experience-based, indicative).

#### Failure chain and inspection order

A typical failure chain: connector fretting corrosion → rising contact resistance → signal amplitude droop or supply drop → controller misjudgment or reset → intermittent function loss → "fixed itself" at the repair desk. Such intermittent faults are the hardest to chase; they depend on vibration, temperature and humidity. The right move is not part-swapping but correlation testing first — shake the harness, cycle hot and cold, spray water, and watch whether the reproduction rate follows.

The inspection order runs outside-in, common cause before individual cause: first supply and ground (a voltage droop makes every function misbehave together, see [[grounding-design]]), then connectors and harness (see [[connector-technology]], [[wiring-harness]]), then the sensor and actuator loops, then the controller's own I/O and DTCs, and only last software and calibration. Every step should leave evidence (waveforms, DTC freeze frames, before/after swaps); otherwise "it works for now" still explains no root cause (see [[field-failure-analysis]]).

#### When not to use it

Functions needing no computing (pure mechanics, simple switches) need no ECU; "one controller per function" was distributed-era habit — the centralized-era test is "does the function need independent compute and an independent failure domain".

A few more cases should not default to an ECU: functions that pure mechanics can do reliably (mechanical door locks, simple thermostatic valves) gain only failure points and cost from electronics; point-to-point links with very tight latency are more robust on local hardwired or dedicated interfaces than on a bus; safety-critical signals often need a hardwired backup beside the bus, rather than staking everything on one controller (industry practice, indicative). Conversely, when a function needs state memory, diagnostics, remote update or multi-signal fusion, the ECU is again the most economical landing point — the core judgment is always the same three bills: compute, failure domain and maintainability.

#### Boundary

This card covers only the common core of the ECU as the minimal vehicle computing unit: the five segments, power, network access, failure chain and inspection order, and the standalone-versus-merged trade-off. Ownership elsewhere: chips and compute — [[automotive-mcu]], [[automotive-soc]], [[pmic]]; bus protocols — [[can-bus]], [[can-fd]], [[lin-bus]], [[automotive-ethernet]]; domain centralization and zoning — [[domain-controller]], [[zonal-controller]], [[domain-centralized-arch]], [[zonal-architecture]]; the software stack — [[autosar-cp]], [[autosar-ap]], [[automotive-rtos]], [[rte-swc]]; flashing and update — [[bootloader]], [[ota-update]]; safety — [[asil-functional-safety]], [[safety-mechanisms]], [[automotive-cybersecurity]]; connectors and harness — [[connector-technology]], [[wiring-harness]]; manufacturing test — [[pcba-flow]], [[functional-eol-test]]. Architecture evolution and vehicle-level differences belong to the nev atlas; this card does not expand them.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="ECU five segments: power conditioning, processor, communication interfaces, drive and sampling left to right, with the software stack of application, OS/middleware and drivers below, and housing plus connectors at the vehicle boundary">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">ECU: the software's physical host</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="20" y="46" width="70" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="55" y="68" text-anchor="middle">power cond.</text>
    <text font-size="12" x="55" y="84" text-anchor="middle">PMIC</text>
    <rect x="98" y="40" width="86" height="58" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="141" y="66" text-anchor="middle">processor</text>
    <text font-size="12" x="141" y="82" text-anchor="middle">MCU / SoC</text>
    <rect x="192" y="46" width="70" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="227" y="68" text-anchor="middle">comm I/F</text>
    <text font-size="12" x="227" y="84" text-anchor="middle">CAN/ETH</text>
    <rect x="270" y="46" width="60" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="300" y="68" text-anchor="middle">drive/sample</text>
    <text font-size="12" x="300" y="84" text-anchor="middle">PA / AFE</text>
  </g>
  <rect x="20" y="118" width="360" height="24" rx="5" fill="var(--surface)" stroke="var(--gray-4)"/>
  <text x="217.8" y="134" font-size="12" fill="var(--text-2)" text-anchor="middle">housing + connectors · vehicle access (access first, board second)</text>
  <rect x="40" y="158" width="120" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="100" y="175" font-size="12" fill="var(--text-2)" text-anchor="middle">software: application</text>
  <rect x="140" y="158" width="120" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="200" y="161" font-size="12" fill="var(--text-2)" text-anchor="middle">OS / middleware</text>
  <rect x="240" y="158" width="120" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="300" y="175" font-size="12" fill="var(--text-2)" text-anchor="middle">drivers</text>
  <text x="254.1" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">four anchors: compute/real-time · safety class · environment · serviceability</text>
</svg>
```

### 一句话
The ECU is the five-segment standard form of "power + compute + comms + drive + housing" — every software layer lives on it; diagnose access before the board.

### 使用场景
**什么时候用**
- The unified hardware frame for controllers (foundation for the subsequent software cards)
- New-function placement assessment (standalone ECU or domain absorption)
- Fault tracing at the access layer for "intermittent function loss"
- Building magnitude sense before reading a controller datasheet (compute, temperature, supply, sleep current)
- Assessing how domain centralization and zoning reshape the existing controller list

**什么时候不用**
- Specific chip selection — the t1 topic
- Domain and architecture trade-offs — see the later cards
- Bus frame formats and arbitration details — go to the communication topic
- Connector terminal design and crimp processes — go to the connector card

### 主线位置
当前: 1
标题: Vehicle software stack: hardware to service
说明: The stack starts with its host — meet the carrier first

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **ECU versus chip**：the ECU is the whole board (power, drivers, connectors); the chip is its processor — "the controller failed" is usually board-level.
- vs **ECU versus domain controller**：a domain controller is "multiple functions on one strong ECU" (see [[domain-controller]]) — centralization does not change the five segments.
- vs **ECU versus gateway**：a gateway is an ECU whose main job is communication (see [[gateway]]) — a role split, not a category.
- vs **ECU versus actuator**：the ECU issues commands and drive power, while the actuator (motor, solenoid, relay) does the motion — when "the actuator will not move", measure the controller output first instead of blaming the controller.

### 选择题
A function "fails intermittently"; wiggling the harness visibly raises the failure rate. The soundest check direction?
- A. Replace the ECU immediately
- B. Connectors and harness — wiggle-correlated failures point at the access layer; check connectors first
- C. Reflash the software
- D. Replace the whole vehicle harness
答案: B
解析: "Wiggle-correlated + intermittent" is the contact-fault fingerprint — corrosion or poor crimp at connectors; access layer first is the discipline, and the ECU (A) is likely innocent.

### 接下来学什么
- [[domain-controller]] —— the ECU's centralized form
- [[zonal-controller]] —— the new form that consolidates by physical position
- [[automotive-mcu]] —— the ECU's heart chip
- [[autosar-cp]] —— the software stack that lives inside
- [[asil-functional-safety]] —— the controller's safety class

### 来源
- Vehicle controller hardware textbook (name reference)
- E/E architecture white paper (as of 2026, name reference)
