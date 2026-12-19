## 502. Domain Controller

- id: `domain-controller`
- 主题: `t5`

### 你可能会说

> ADAS and cockpit each have a "brain" — why can one box govern a whole domain?

### 是什么
A domain controller (concentrating the functions originally spread across multiple ECUs onto one high-compute controller and carrying them together — divided by functional domain: ADAS, cockpit, powertrain, chassis, body) is the hardware landing point of software centralization. It solves the distributed era's problem: "one function, one ECU" fragmented compute, harnesses and software versions; the domain controller folds same-domain functions together for shared compute, fewer harnesses and centralized software evolution. Two criteria decide whether a controller counts as a domain controller: whether it pulls the functions of originally independent ECUs in one functional domain onto one piece of hardware, and whether those functions are carried by one software platform. Stuffing several boards into one box while the software still runs its own way is "multi-ECU integration", not a domain controller.

### 别名
Domain control unit、Domain ECU、Intelligent domain controller

### 正文分点
#### Principle
Three concentrations: compute concentrated (one large SoC/MCU hosting many applications, see [[automotive-soc]]); software concentrated (one software platform hosting many functions, see [[vehicle-os]], with versions and OTA targets converging); interfaces concentrated (domain I/O unified, see [[zonal-controller]]). The price is coupling — the failure domain grows, so safety isolation (see [[hypervisor]]) and redundancy (see [[redundancy-architecture]]) must keep pace.

Amortizing compute relies on "statistical multiplexing": same-domain functions rarely hit peak at the same time, so the staggered total compute can be smaller than the sum of each function's peak — far lower cost and volume. The price is sharing — once compute or cooling is saturated, all functions slow down together. The essence is not "moving functions in", but "turning sharing into controlled sharing". Centralization pushes power, cooling and time boundaries outward; breach any one of them and the fault turns from "one function broke" into "a whole domain degrades at once" — the watershed in failure mode versus distributed ECUs. "Software-defined vehicle" also presupposes hardware consolidation first; the vehicle-level narrative belongs to the nev atlas.

#### Key parameters and typical magnitudes
Three domain types sit at different magnitudes: the ADAS domain controller competes on AI compute, with SoC compute in the tens to hundreds of TOPS (mainstream range as of 2026, subject to project specification); the cockpit domain controller looks at CPU, graphics and multiple screens; the body domain controller is MCU-based, with clock in the hundreds of MHz and a few MB on-chip, relying on real-time I/O and reliability.

Cooling is chosen by sustained power, not peak: sustained power is typically in the tens-of-watts range, and high-compute ADAS domain controllers can reach the hundreds-of-watts range (indicative). Dozens of interfaces: video over serializer and deserializer (see [[lvds-serdes]]), intra-domain control and diagnostics over CAN FD (see [[can-fd]]), cross-domain over automotive Ethernet (see [[automotive-ethernet]]) — connector, harness and EMC risks follow.

Environment and safety add three hard constraints: operating temperature (commonly minus 40 to plus 85 °C in the cabin, higher in the front compartment, subject to specification), power supply and transients (12 V systems commonly 9 to 16 V; load dump and reverse polarity need protection, see [[automotive-transients]]), and functional safety level (ASIL set by the most critical function, see [[asil-functional-safety]]).

#### What it does
ADAS domain control (perception-fusion and planning compute), cockpit domain control (multi-screen multi-app), body domain control (comfort function access). As of 2026 the mainstream architecture is "five domains plus gateway" or a "domain plus zonal" hybrid (see [[domain-centralized-arch]]).

By domain: the ADAS domain controller aggregates camera, radar and LiDAR data for time synchronization and fusion (see [[camera-module]], [[radar-sensor]] and [[lidar-sensor]]); the cockpit domain controller hosts the cluster, center display, voice and cockpit sensing; the body domain controller manages lighting, doors/windows and wipers; powertrain and chassis domain controllers only coordinate within the domain — closed-loop control stays in the local controllers.

The domain controller is also the domain's "data and time hub": time synchronization and data distribution happen inside, making latency consistency easier to guarantee. Further out lies the central computing platform plus zonal controllers (see [[sdv-architecture]]); this domain-controller generation is only a transition that "pulls software into a manageable count".

#### Software and isolation: how it lands
The domain controller carries safety and infotainment functions via virtualization: a Type 1 hypervisor runs on the hardware and partitions CPU cores, memory, peripherals and graphics units; each partition runs an operating system (QNX commonly for the cluster, Android commonly for infotainment, RTOS for real-time control, see [[automotive-rtos]]); if one partition crashes the others can survive — the precondition for mixed criticality (see [[hypervisor]]).

Isolation must land on "freedom from interference": spatial (address space and peripherals), temporal (CPU and bandwidth quotas), fault (partition restart, watchdog reset). Shared resources are the hole: caches, bandwidth, graphics units and power rails are globally shared — one partition saturating bandwidth still makes other partitions' latency jitter. Hence resource quotas and runtime monitoring; the word "partition" alone does not deliver isolation.

Safety island and degradation: besides the main SoC there is usually an independent safety MCU or safety island handling watchdog, power sequencing and fail-degradation; when the main SoC hangs it switches the system to a minimal operable state — how "fail-operational" is landed (see [[fail-operational]], [[safety-mechanisms]]); redundancy is added on the single points found by safety analysis, in power, communication and critical sensor links (see [[redundancy-architecture]]).

Software and upgrade: base software (OS, middleware, communication stack) and application software sit in two layers; AUTOSAR Classic manages real-time control and Adaptive manages high-performance computing (see [[autosar-cp]], [[autosar-ap]]); upgrades use A/B dual partitions plus rollback, with versions managed centrally by the domain controller (see [[ota-update]]). Centralization means the attack surface concentrates: secure boot, key storage and message authentication are required (see [[automotive-cybersecurity]]).

#### Thermal, power and placement
The domain controller's heat is the price of concentration: distributed ECUs dissipate a few watts each and cool on their own; the domain controller packs tens to hundreds of watts into a sealed box, which can only conduct heat out through the housing and thermal interface material to a heat sink or cold plate. Break any link in the thermal-resistance chain and junction temperature hits its limit and the chip throttles — what the user sees is "a whole domain slows". Air cooling suits low-power cabin placements; liquid cold plates suit high-compute ADAS domain controllers (see [[power-thermal-design]]).

Internal heat is coupled: SoC, power management ICs, memory and Ethernet transceivers sit close together; SoC heat raises the temperature of power and memory, so fan and throttling policies must be set by the hottest point. On the supply side, three things: multiple rails and power-up sequencing; transients and protection (load dump, reverse polarity, etc., see [[automotive-transients]] and [[power-fault-protection]]); sleep current (wake-up energy, see [[low-power-design]]).

Placement decides harness and cooling: cabin versus trunk decides harness length and interface count; the front compartment demands higher temperature and vibration tolerance. The domain controller box is often a harness aggregation point — move it and the harness and connectors must be redone (see [[wiring-harness]], [[connector-technology]]); switching noise must also be kept from coupling into video and Ethernet links (see [[signal-integrity]], [[emc-overview]]).

#### Key metrics or failure modes
Four handles when reading a domain controller spec: total compute and allocation; failure-domain boundary (impact scope); isolation and safety class (mixed criticality); cooling and placement (tens of watts sustained). Typical failure: thermal throttling slows "multiple functions at once"; the distributed-era "one function slows" pattern becomes "a whole domain slows" in the domain era.

Compute must be read as "allocation", not "total": when one SoC serves perception, planning and cockpit at once, every application class needs a hard budget for CPU cores, AI compute and memory bandwidth, plus margin. However large the total, saturation or throttling still queues — users perceive latency and frame rate, not TOPS (see [[automotive-soc]], [[automotive-ai-accelerator]]).

The failure-domain boundary decides "what is left after it breaks": whether a domain controller failure means the whole domain is unavailable or only partial degradation depends on the safety island, redundancy and degradation strategy; safety analysis must answer the impact scope and the minimum function set (see [[fail-operational]], [[asil-functional-safety]]). Isolation must be verifiable: partition count, resource quotas, whether an infinite loop can be killed by the watchdog — "isolation failure" often shows as a non-critical partition dragging down a critical one (see [[chip-level-safety]]).

Concrete phenomena fall into several classes: thermal (high-temperature throttling), power (cold-start failure, random reset, wake-up failure), communication (link drop, packet loss, error frames), software (unavailable upgrade, boot timeout), isolation (one application slowing others). Classify first, then locate.

#### Failure chain and troubleshooting order
The troubleshooting order is the opposite of distributed ECUs: distributed starts with "that function's own ECU"; the domain controller starts with "what they share". Given "a whole domain misbehaves at once", classify by domain and resource first — if all sit in the same domain controller and depend on the same resource class, the shared resource is basically confirmed.

Recommended order: (1) check whether multiple functions in the same domain appear together; (2) read temperature and throttling logs to confirm thermal protection; (3) check power and reset records (undervoltage, watchdog, power-up sequencing); (4) check bus and link load (Ethernet bandwidth, CAN error frames, video links, see [[busoff-handling]]); (5) check software versions and partition states; (6) only last do hardware localization. The principle is "check the links that can affect multiple functions at once".

A common misjudgment treats "same-domain functions slowing" as multiple independent faults, until it turns out a blocked cooling duct or a wrong fan policy. Field troubleshooting needs a "shared resource list": rule out thermal, power, clock, bus and storage one by one.

#### When not to use it
Safety-critical functions that need an independent failure domain (base braking, for example) — centralization couples failures and violates the safety analysis; keep them independent where needed — "domains are the trend" does not mean "everything goes into the domain".

Real-time closed-loop control is also a poor fit directly inside the domain controller: motor control, ignition and ABS are highly sensitive to deterministic latency and jitter; "application processor + virtualization + network" introduces scheduling and transport jitter, so they usually stay on local MCUs (see [[ecu-overview]], [[automotive-mcu]]).

Economics set a boundary too: isolated functions with few functions and no sharing benefit only trade harness problems for software complexity inside the domain controller; cost-sensitive, short-lifecycle vehicles with no upgrade demand cannot amortize it. The domain controller suits platforms that are "function-rich, iterating and upgradable" — not the default answer for every vehicle.

#### Boundaries
This card covers the functional-domain domain controller: why it appears, how to read its spec, how software and thermal land, and how failures are troubleshot. The zonal controller (centralizing by physical position, see [[zonal-controller]]) and the central computing platform (see [[sdv-architecture]]) are adjacent stages whose trade-offs belong to their own cards; chip compute belongs to [[automotive-soc]]; buses to [[can-fd]] and [[automotive-ethernet]]; safety methodology to [[asil-functional-safety]] and [[automotive-cybersecurity]]. This card does not evaluate vendor products or commercial terms.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Domain centralization: on the left discrete function ECUs, on the right same-domain functions folded into one high-compute controller with shared compute, centralized software and unified interfaces, annotated enlarged failure domain and isolation needs">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Domain control: folding functions into one brain</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="44" width="62" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="55" y="63" text-anchor="middle">func-1 ECU</text>
    <rect x="24" y="82" width="62" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="55" y="101" text-anchor="middle">func-2 ECU</text>
    <rect x="24" y="120" width="62" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="55" y="153" text-anchor="middle">func-3 ECU</text>
  </g>
  <path d="M 86 59 h 24 M 86 97 h 24 M 86 135 h 24" stroke="var(--gray-4)"/>
  <rect x="150" y="56" width="130" height="96" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="215" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">Domain controller</text>
  <text x="215" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">shared compute · one platform</text>
  <text x="215" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">unified I/O access</text>
  <text x="215" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">failure domain grows → isolation must follow</text>
  <path d="M 110 104 h 40" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="135.3" y="193" text-anchor="middle">gains: amortized compute · fewer versions</text>
    <rect x="204" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="251.5" y="179" text-anchor="middle">costs: failure coupling · thermal correlation</text>
  </g>
  <text x="217.8" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">distributed "one function slow" → domain era "a whole domain slow"</text>
</svg>
```

### 一句话
The domain controller folds same-domain functions into one high-compute brain — trading an enlarged failure domain for amortized compute and version convergence; isolation and redundancy must follow.

### 使用场景
**什么时候用**
- Multi-function shared-compute platform design (ADAS and cockpit domains)
- Converging the objects of software version and OTA management
- Failure-domain and safety-isolation architecture reviews
- Platforms that need unified intra-domain interface definitions and fewer harnesses and connectors

**什么时候不用**
- Safety-critical functions that need an independent failure domain
- Isolated functions with no compute-sharing benefit
- Real-time closed-loop control sensitive to jitter (motor control, ignition)
- Cost-sensitive, short-lifecycle vehicles with no upgrade demand

### 主线位置
当前: 1
标题: Vehicle software stack: hardware to service
说明: The domain controller is the stack's new host — the carrier of centralization

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Traditional ECU**：traditional one function per hardware; domain many functions per hardware — compute and failure domain both enlarge (see [[ecu-overview]]).
- vs **Domain versus zonal controller**：domains divide by function (ADAS/cockpit), zonals by position (front-left/rear-right, see [[zonal-controller]]) — two orthogonal dimensions of centralization.
- vs **Thermal correlation and single-point faults**：in the domain era "many functions slow together" usually means cooling or compute — failure modes shift from single points to shared resources.
- vs **Central computing platform**：domains split by functional domain and coexist as several boxes; central computing merges multiple domains into few central computers plus zonal controllers — higher centralization, and higher isolation and failure-domain requirements (see [[sdv-architecture]]).

### 选择题
An ADAS domain control "perception frame rates drop and planning lags as ambient temperature rises", with several related functions degrading together. The soundest explanation?
- A. One perception sensor failed
- B. Domain thermal throttling — shared compute limits all applications simultaneously
- C. CAN bus congestion
- D. Cloud service outage
答案: B
解析: "A whole set of functions degrade together, temperature-correlated" is the shared-resource signature — throttling slows every application at once; the distributed-era single-function mindset must upgrade to "check the shared resource".

### 接下来学什么
- [[zonal-controller]] —— centralization's other dimension
- [[hypervisor]] —— multi-OS isolation inside the domain
- [[automotive-soc]] —— the domain's compute heart
- [[architecture-evolution]] —— where the architecture goes after the domain controller

### 来源
- Domain-centralized E/E architecture white paper (as of 2026, name reference)
- Vehicle computing platform design textbook (name reference)
