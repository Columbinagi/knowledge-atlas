## 506. AUTOSAR Classic Platform

- id: `autosar-cp`
- 主题: `t5`

### 你可能会说

> Every vendor writes its own controller software — relearn for each one? Is there a "standard brick set"?

### 是什么
AUTOSAR Classic Platform (AUTOSAR CP — the classic branch of the Automotive Open System Architecture, standardizing controller software into "application layer / RTE / basic software layer" tiers, AUTOSAR organization specification, name reference) is the standard brick system of real-time control software. It exists because controller software was long "vendor-locked" (changing vendors meant rewriting); the industry needed an architecture of "standardized interfaces, replaceable modules" to decouple applications from the underlying platform. One clarification first: CP is not a downloadable piece of software but a combination of "specification + configuration method + toolchain"; the CP on a given ECU is a deliverable assembled from a BSW implementation, that ECU's configuration and the application components. It divides the work with the sibling Adaptive Platform along "hard real-time control" versus "dynamic intelligence" (see [[autosar-ap]]).

### 别名
AUTOSAR CP、Classic platform、Classic AUTOSAR、Automotive software standard architecture、Layered software architecture

### 正文分点
#### Principle
The three-tier structure's core idea is "standardized boundaries": the basic software layer (BSW — OS, communication stacks, diagnostic stack, memory stacks as standard modules, see [[automotive-rtos]]) is implemented per specification and purchasable from different vendors; the runtime environment (RTE, see [[rte-swc]]) connects application components (SWCs) to the layers below — applications only "declare ports", and RTE generates glue at build time; the application layer is pure algorithms and logic. Configuration-driven development: BSW and RTE are configured and generated from description files (arxml) by tools — "writing configuration" replaces "writing the underlying".

Why standard boundaries decouple: a boundary is fundamentally a contract. The interfaces between software components and the basic software — port types, API names, data types — are defined by the specification, and every vendor's implementation must honour the same contract; "changing vendors" therefore degrades to "swapping in another module that implements the same contract", with application code and integration untouched. The boundary is drawn at what the specification defines, not at how any one vendor writes its code — that is the precondition for a multi-party ecosystem to coexist.

Why CP chooses static configuration over dynamic deployment: the feature set of a control ECU is frozen before the vehicle ships, and nothing new is loaded at run time; fixing the connections into code at build time removes dynamic linking, symbol resolution and runtime memory-management overhead, and makes timing statically analysable. Real-time behaviour is not "running fast" but "having been worked out in advance" — the architectural divide between CP and AP.

#### What it does
The standard software platform of real-time control ECUs (most powertrain, chassis and body nodes); software reuse (application components port across programs — interface standardization makes them genuinely movable); vendor decoupling (swap the BSW vendor without touching applications). As of 2026, CP is the overwhelming mainstream of the real-time control domain.

Three things it actually delivers in engineering: application components reused across vehicle programmes, where mapping and configuration are redone rather than the algorithms; one BSW supporting several different MCUs, where a chip change is mainly an MCAL and configuration change; and "application integration" versus "base delivery" split between teams that hand over and accept against interfaces.

#### BSW internals: four abstraction layers
BSW is layered four deep: the services layer is chip-independent (standard modules such as Com, Dcm, Dem, NvM, OS and EcuM); the ECU abstraction layer abstracts board-level peripherals and devices inside the ECU (IO hardware abstraction, a uniform interface for external drivers); the MCU abstraction layer abstracts the chip's internal peripherals (Mcu, Port, Adc and so on); at the bottom sit complex drivers (CDD) for devices the specification does not cover — they touch registers directly and are the sanctioned exception to the standard.

The point of the split is to concentrate chip-dependent code on the smallest possible surface. Change the MCU and only the MCAL (the silicon vendor's driver package) and configuration move, with code above the services layer untouched; change a board-level device and only the ECU abstraction layer moves. Everything outside those layers is therefore portable across hardware.

#### Methodology: from description to executable
CP development is not "writing code" but "writing descriptions → generating → integrating": a system description at vehicle level (components, topology, port-to-signal mapping), from which the extract for one ECU is pulled; the configuration values of each BSW module are then filled in and configuration code generated by tools; finally the MCAL, the BSW, the generated RTE and the application's build outputs are linked into an image.

Engineering discipline centres on "the description file is the single source of truth": generated artefacts are never hand-edited, and a requirement change goes back into the description and regenerates. Description file, generation tool and specification version must be locked together — if any one drifts, the generated behaviour silently diverges from the design intent. Typical magnitudes: the arxml of a mid-complexity ECU can reach several MB to tens of MB with configuration items counted in the thousands; the RTE often generates more code than the hand-written application.

#### How the communication stack works
The application sees signals and data elements on ports; the communication stack sees PDUs (protocol data units, a stretch of bytes inside a frame). Com packs and unpacks signals, handles cyclic transmission, timeout supervision and update bits; PduR is the routing table, dispatching PDUs to CanIf, CanTp or LinIf; CanIf manages the controller and transmit mailboxes; CanTp performs segmented transfer (diagnostic long messages travel through it); below that sit the register-level drivers.

A transmit path runs: application writes a port → RTE → Com → PduR → CanIf → CAN driver; reception climbs back layer by layer. Com supports cyclic, event and mixed transmission triggers; the receiver must configure timeout supervision — if nothing arrives within the agreed time it substitutes a default and reports a timeout, the most common field mechanism behind "a signal suddenly failed".

Safety-related signals add end-to-end protection: counters and a CRC inside the data, checked by the receiver, so that a "value correct but stale or mismatched" fault is not consumed as good data. Network management (see [[network-management]]) sleeps and wakes the whole bus together, while CanSM handles recovery after bus-off (see [[busoff-handling]]).

#### OS and scheduling
AUTOSAR OS extends the OSEK/VDX OS: priority-based preemptive scheduling, task state machines, counters and alarms, schedule tables and interrupt management; the extensions are mainly protection — memory protection (MPU partitioning of code and data), timing protection (supervising execution time and arrival intervals) and service protection (privilege separation). SchM is the BSW scheduler, organising the main functions of the modules into tasks.

Real-time promises are paid for in configuration: task periods, priorities, stacks and interrupt service times are fixed in configuration with margin left over; CPU load needs a budget with peak headroom reserved for the worst case (exact thresholds are project-defined, indicative). Protection mechanisms are also the functional-safety handle: functions of different safety levels go into separate OS-Application partitions that cannot cross each other (see [[asil-functional-safety]]).

#### Diagnostics, memory and mode management
Diagnostics: Dcm handles diagnostic services (session switching, security access, reading and writing data identifiers, routine control), while Dem manages fault events and fault-code storage (confirmation, ageing, snapshots). The "fault code" a tester reads sits behind Dem's event state machine; Dcm is only the channel — so "a fault exists but no code can be read" starts with Dem's event configuration.

Memory: NvM is the block-storage management layer (CRC checking, redundant blocks, job queues, power-loss protection), and below it Fee emulates EEPROM wear management on flash (wear levelling). An NvM write is an asynchronous job; reading before it completes returns the old value — the usual root cause of "the parameter was changed but never took effect".

Mode management: EcuM runs the start-up, sleep and wake-up state machine, BswM arbitrates modes (mapping vehicle states onto module configurations), and ComM manages requests for and release of communication channels. A sleep failure is mostly a module that has not released its communication request — asking "who still wants the network" beats inspecting the bus. WdgM performs program-flow supervision (alive, deadline, logical order) and resets the ECU when the feed conditions fail — both a safety mechanism and the entry point when hunting a "mysterious reset".

#### Key metrics or failure modes
Four anchors: BSW configuration quality (configuration errors are the top source of "underlying incidents" — a misconfigured communication stack silently drops messages), resource occupancy (memory and CPU overhead of the configuration), RTE generation consistency (version lockstep of descriptions and generated code), and standard conformance (deviation from the specification version — affecting interoperability). Typical failure scene: communication-stack descriptions inconsistent with the signal matrix — "a message will not send or be received"; diagnosis starts by comparing arxml against the matrix (see [[dbc-signal-matrix]]).

The common shape of a configuration error is a coupling chain: signal-to-PDU mapping in Com, routing in PduR, PDU-to-mailbox in CanIf, data identifier to data source in Dcm, event to fault code in Dem — when any link is off, the symptom is "one function locally dead". Diagnosis must compare layer by layer along the chain instead of guessing from the symptom.

Resources and versions fail in the same way: flash, RAM and CPU are consumed by the BSW, generated code, communication buffers and cyclic tasks — the budget must be computed early in configuration, because discovering the shortfall late usually means cutting features. When the specification, tool and BSW vendor versions disagree, subtle differences in interface behaviour are enough to create interoperability problems.

#### Cost and trade-offs
CP is not a free lunch: licence costs for the toolchain and BSW, the engineering cost of configuration and integration, a learning curve measured in thousands of configuration items, and code and RAM footprints noticeably larger than bare metal. Its value is realised when there are many functions, cross-programme reuse and vendor decoupling — a minimal mass-market part is cheaper on bare metal.

#### When not to use it
Dynamic, POSIX-ecosystem needs (intelligent applications) take AP (see [[autosar-ap]]); non-automotive embedded (Android-class cockpit) does not apply — CP's sweet spot is "hard real-time + constrained resources + standard control functions".

Two more boundaries: where applications must be loaded dynamically at run time — CP updates by whole-image flashing (see [[ota-update]]) and does no hot deployment; and simple nodes with tiny chip resources — the BSW does not fit, so bare metal is the better choice.

#### Scope statement
This card covers only CP's layering idea, methodology, communication and scheduling skeleton, configuration quality and cost. RTE details are in [[rte-swc]], the OS kernel and scheduling in [[automotive-rtos]], the signal matrix and message definitions in [[dbc-signal-matrix]], the intelligent-side platform in [[autosar-ap]], service middleware in [[someip]], the flashing flow in [[ota-update]], the communication-security module in [[secoc]] and functional-safety mechanisms in [[asil-functional-safety]]; the physics of the controlled objects (motors, batteries) belongs to the dedicated atlases and is not repeated here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="AUTOSAR CP tiers: the application layer (SWCs) over the RTE over the basic software layer (OS/communication/diagnostics/memory stacks), BSW configured and generated by tools from description files, configuration-driven development annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">CP: standard boundaries decouple application from platform</text>
  <rect x="80" y="40" width="240" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="56" font-size="12" fill="var(--text-2)" text-anchor="middle">application layer: software components (pure algorithms)</text>
  <text x="200" y="70" font-size="12" fill="var(--text-2)" text-anchor="middle">declare ports, never touch the base</text>
  <rect x="80" y="84" width="240" height="22" rx="5" fill="var(--brand)" opacity="0.25" stroke="var(--brand)"/>
  <text x="200" y="99" font-size="12" fill="var(--text-2)" text-anchor="middle">RTE: runtime environment (generated glue)</text>
  <rect x="80" y="114" width="240" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g font-size="9" fill="var(--text-2)">
    <text font-size="12" x="110" y="132" text-anchor="middle">OS</text>
    <text font-size="12" x="160" y="118" text-anchor="middle">comms stack</text>
    <text font-size="12" x="212" y="132" text-anchor="middle">diag stack</text>
    <text font-size="12" x="262" y="118" text-anchor="middle">memory stack</text>
    <text font-size="12" x="200" y="150" text-anchor="middle">BSW (spec-implemented · purchasable)</text>
  </g>
  <path d="M 336 95 l 20 -10 M 336 100 l 20 10" stroke="var(--gray-4)" stroke-dasharray="3 2"/>
  <text x="342" y="120" font-size="12" fill="var(--text-2)" text-anchor="middle">config tools</text>
  <text x="342" y="134" font-size="12" fill="var(--text-2)" text-anchor="middle">arxml → generate</text>
  <text x="237.6" y="188" font-size="12" fill="var(--text-2)" text-anchor="middle">configure instead of coding the base · applications port across programs</text>
  <text x="201.3" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">incident source one: BSW configuration versus matrix mismatch</text>
</svg>
```

### 一句话
AUTOSAR CP splits controller software into replaceable bricks along "standardized boundaries" — applications declare ports, the base is configured and generated; configuration replaces low-level coding.

### 使用场景
**什么时候用**
- Platform selection for real-time control ECUs (powertrain, chassis, body nodes)
- Cross-programme reuse planning of application components
- Vendor decoupling in commercial and architectural talks
- Production controllers needing standard diagnostics, calibration and whole-image flashing

**什么时候不用**
- Dynamic intelligent applications — AUTOSAR AP
- CP-external cockpit OS ecosystems
- Tiny simple nodes (the BSW does not fit; bare metal is leaner)
- Programmes needing run-time dynamic application loading (CP flashes whole images)

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: CP is the standard brick system of the base-software stage

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **CP versus AP**：CP is hard real-time, statically configured, resource-constrained (control); AP is dynamic deployment on POSIX (intelligent, see [[autosar-ap]]) — one family, two branches.
- vs **RTE versus middleware**：RTE is build-time generated glue (connecting SWCs to the base, see [[rte-swc]]); middleware is runtime services (like SOME/IP) — generated versus running.
- vs **Configuration errors versus code errors**：in CP projects "underlying incidents" are mostly configuration (arxml), not hand-written code — compare configuration with the matrix first.
- vs **Platform versus MCAL**：CP is the specification and configuration method of the software architecture; MCAL is the driver package a silicon vendor delivers to that specification — contract versus implementation.

### 选择题
A CP project shows "a CAN message suddenly stops sending"; code unchanged recently but the arxml was updated. The likeliest cause and the first check?
- A. Processor hardware fault
- B. BSW communication-stack configuration (arxml) inconsistent with the signal matrix — the update introduced the error; compare configuration against the matrix first
- C. Unstable supply voltage
- D. Temperature drift
答案: B
解析: "Code untouched + exception after a configuration update" points straight at the configuration layer — CP communication behavior is defined by arxml, and configuration-versus-matrix mismatch is the most common incident source; compare before suspecting anything else.

### 接下来学什么
- [[rte-swc]] —— how the RTE glue works
- [[automotive-rtos]] —— the OS base and scheduling under CP
- [[autosar-ap]] —— the intelligent sibling platform
- [[dbc-signal-matrix]] —— the matrix the configuration mirrors

### 来源
- AUTOSAR Classic Platform specification (AUTOSAR organization, name reference)
- AUTOSAR engineering practice textbook (name reference)
