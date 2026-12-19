## 534. Vehicle OS Landscape

- id: `vehicle-os`
- 主题: `t5`

### 你可能会说

> How many "operating systems" does a car actually run? How do they divide the work?

### 是什么
The vehicle OS landscape (three families by task nature: real-time control RTOS/AUTOSAR CP, infotainment general-purpose OSes (Linux-class, Android-class cockpit systems), and the middle ground of hybrid schemes — plus the hypervisor packing them onto one die, see [[hypervisor]]) answers: differently-natured tasks need differently-natured operating systems, and "one OS to rule all" is neither realistic nor necessary.

This landscape is not a product catalogue but a matching rule from "task nature" to "operating-system type": first read a node's definition of failure and its worst-case deadline, then which software ecosystem it depends on, and only then what the kernel is called.

### 别名
Vehicle OS panorama、OS selection landscape、Cockpit OS and real-time OS、Multi-OS coexistence、Vehicle-control OS versus cockpit OS、OS layering and selection map

### 正文分点
#### Principle
The three families split by task nature: control tasks demand "determinism" (RTOS/CP, see [[automotive-rtos]] [[autosar-cp]]) — missing deadlines is functional error; experience tasks demand "ecosystem and compute" (general-purpose OS — app ecosystems, graphics stacks, multimedia); ADAS sits between (large compute + complex algorithms + partial real-time — Linux with real-time patches or AP, see [[autosar-ap]]). Mixed deployment lets the three share a die or live on separate dies, boundaries drawn by safety analysis (see [[asil-functional-safety]]).

Put plainly, "task nature" is three constraints fighting: a control loop requires a computable worst-case completion time; a richer software stack eats more compute and memory; and applications and algorithms depend on a mature ecosystem. Determinism wants the system "thin", ecosystem wants it "thick", and no single kernel can do both to the extreme — that is the root cause why "one OS to rule all" does not hold. The fourth actor in the landscape is an isolation layer rather than a "fourth OS class": the hypervisor carries no business tasks, it only packs differently-natured systems onto one die (see [[hypervisor]]).

#### Task landscape and time scales
Time scales make the three families easiest to tell apart: the tightest control loops run in tens to hundreds of microseconds (power-stage current loops; typical magnitude, indicative), regular control loops at 1–10 ms, and body and diagnostic tasks at 20–100 ms (the same basis as [[automotive-rtos]]); the cockpit counts in frames — 60 fps means 16.7 ms per frame, but drops are tolerated and the criterion is perceptual smoothness rather than a worst-case deadline; ADAS perception and planning often close in tens of milliseconds, judged by "enough average compute plus key subtasks on time". Behind the scales sit three definitions of failure: a missed deadline is a functional error for control, a stutter is a degradable experience defect for the cockpit, and ADAS sits between the two (see [[asil-functional-safety]]) — write down the node's definition of failure before choosing an OS; it decides more than any parameter table.

#### Three family shapes
The three shapes can be read side by side. Control mostly takes a packaged platform such as AUTOSAR CP (its OS evolved from OSEK/VDX, see [[automotive-rtos]] [[autosar-cp]]): configuration-driven, fixed at build time, with no dynamic decisions at run time. The cockpit builds on a Linux kernel or an Android-class system with a full ecosystem; its automotive-ization threshold lies in boot time, power management and long-term maintenance (see [[sdv-architecture]]). ADAS runs a POSIX-class kernel with service middleware (SOME/IP, DDS and the like, see [[someip]] [[dds-middleware]]) and chases compute and iteration speed (see [[autosar-ap]]). The three are not exclusive labels but a three-layer combination of "kernel + middleware + application framework" — the same kernel with real-time patches lands in the middle ground; with the Android framework it is a cockpit.

#### The middle ground: real-time Linux and AP
Linux with real-time patches (the PREEMPT_RT approach) makes most non-preemptible regions of the kernel preemptible, pushing worst-case latency from milliseconds down to tens to hundreds of microseconds (typical magnitude, indicative), with the ecosystem largely intact; the price is that the worst case still comes from measurement rather than formal proof, and the qualification evidence chain is harder than with a dedicated RTOS. AUTOSAR AP sits above this layer: a POSIX base, service middleware and a C++ application model — it is not a real-time OS itself but a platform contract for high-compute domain controllers (see [[autosar-ap]]). Whether to use the middle ground comes down to three questions: the share of hard-deadline tasks, the algorithm iteration rate, and the qualification evidence requirement — if any of them points to either extreme, do not force the middle.

#### What it does
A selection framework by task nature: millisecond control loops → RTOS; cockpit multi-app ecosystems → general OS; ADAS large compute → AP/Linux-class; cross-class coexistence → hypervisor isolation. This landscape is the "selection map" of domain-controller software architecture.

It also serves as a responsibility map and an evolution criterion: label every node in the architecture diagram with "kernel type + platform + isolation scheme", and who owns which determinism and who carries the upgrade risk becomes obvious; software-defined vehicles want the application layer iterated over OTA (see [[ota-update]] [[sdv-architecture]]), while the OS layer of control nodes barely moves — the landscape tells you which layers may move fast and which must stay stable.

#### Selection: five questions and three don'ts
Selection boils down to five questions: the definition of failure (is a missed deadline a functional error or an experience defect); the worst-case deadline and jitter bound and the operating conditions they are counted under; software-stack dependencies (what kernel capabilities the algorithm framework and graphics stack require); safety class and the evidence chain (which OS hosts the ASIL tasks, see [[asil-functional-safety]]); and lifetime (how many years the vehicle is maintained, and whether OS supply, patches and toolchains can follow to the end). Deployment form is a separate account: one-die multi-system relies on hypervisor isolation, while multi-die separation relies on network links — the former saves hardware, the latter keeps boundaries clear (see [[hypervisor]] [[domain-controller]] [[zonal-controller]]). If the five questions are not answered, selection is reduced to comparing prices. Three don'ts: do not aim for a "unified OS" — the contradiction of task natures does not vanish because organizations merge; do not substitute average performance for the worst-case metric — a smooth demo is not stable production; do not share an unisolated kernel across safety classes — an out-of-bounds access by an ordinary-class application can drag down safety tasks.

#### Key parameters and typical magnitudes
Time side: control nodes look at interrupt latency, task switching, worst-case response time and the jitter bound (microseconds to milliseconds, typical magnitude, see [[automotive-rtos]]); the cockpit looks at frame rate and boot time (time from cold start to a usable first frame is commonly in the seconds range, subject to the vehicle specification); ADAS looks at end-to-end latency and perception frame rate. Resource side: RTOS kernels commonly hold tens to hundreds of KB of memory, while Linux/Android-class systems hold hundreds of MB to several GB; control-node firmware is measured in MB and cockpit and ADAS images in GB (all typical magnitudes, varying with configuration and trimming). None of these has a universal standard value — the same metric can differ by an order of magnitude across chips and loads, so this card gives magnitudes and directions only; the actual figure follows the node design document and measurement.

#### Version and lifecycle
Vehicle life cycles are commonly counted in a decade, so half of an OS choice is a maintenance judgement: RTOS and CP platforms have stable ecosystems and long toolchain supply but few new features; Linux/Android-class systems iterate fast, and the gap between upstream community cadence and long automotive maintenance must be filled by yourself — long-term support versions, patch backporting and supply-chain locking are invisible workloads. Split the upgrade strategy by layer: the OS and driver layers carry the highest risk and usually move with a major vehicle release or a workshop visit; the middleware and application layers can take frequent OTA. Write "which layers may move fast, which must stay stable" into the strategy, and software-defined vehicles will not turn every upgrade into an all-vehicle job.

#### Key metrics or failure modes
Four anchors: determinism demand (tasks' worst-case deadlines), ecosystem demand (apps' and algorithms' software-stack dependencies), safety class (ASIL tasks must land on certifiable OSes), and maintainability (OTA support at the OS layer). Typical failure scene: putting control tasks on a general-purpose OS — "scheduling uncertainty makes control jitter"; putting experience apps on an RTOS — "missing ecosystems, inefficient development". Choosing the wrong lane costs double.

Failures from choosing the wrong lane usually show up after production rather than on the bench: control tasks on a general-purpose OS seem to run on the bench, then jitter occasionally in the vehicle under heat, full load and concurrent background tasks; entertainment applications on an RTOS can be built, but every added app needs its adaptation layer rewritten and the schedule collapses first; squeezing safety and non-safety onto one unisolated kernel to save a chip means any out-of-bounds access, endless loop or failed upgrade on one side can drag down the other. Symptom mapping: jitter in control quantities → check scheduling and interrupt latency; cockpit stutter → check scheduling and GPU preemption; cross-domain interference → check whether the kernel or isolation is shared; post-upgrade anomaly → check the version combination (see [[ota-update]] [[automotive-cybersecurity]]).

#### When not to use it
The "unified OS" vision is bounded by the determinism/ecosystem contradiction — until resolved, multi-OS plus isolation is engineering reality; never sacrifice task nature for "architectural unity".

Single-nature nodes need not carry the landscape: an ECU that only lifts a window can take a suitable RTOS or a bare-metal loop, and wrapping a simple node in a "multi-OS architecture" is over-design. Nor is the landscape a technical camp to take sides in — it allocates tools by task, and two families coexisting in one domain controller is normal. Without the ability to maintain configuration management and qualification evidence, do not force mixed deployment; separate chips are more honest (see [[hypervisor]]).

#### Boundary declaration
This card covers only the "task nature → OS type" landscape and the selection method. RTOS kernel scheduling, protection and worst-case response time belong to [[automotive-rtos]]; the CP platform panorama to [[autosar-cp]]; the AP platform and middleware to [[autosar-ap]]; virtualization and partition configuration to [[hypervisor]]; safety classification and evidence to [[asil-functional-safety]]; upgrade execution and rollback to [[ota-update]]; domain-controller and zonal forms to [[domain-controller]] [[zonal-controller]]; the silicon itself to [[automotive-soc]] [[automotive-mcu]]; coding rules and toolchains to [[misra-coding]] [[cross-toolchain]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-family OS landscape: control RTOS/CP (determinism), ADAS AP/Linux (large compute with partial real-time), cockpit general OS (ecosystem), the hypervisor supporting mixed deployment, boundaries drawn by safety analysis">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">OS landscape: task nature picks the system</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="52" width="112" height="72" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="74" text-anchor="middle">control</text>
    <text font-size="12" x="82" y="90" text-anchor="middle">RTOS / AUTOSAR CP</text>
    <text font-size="12" x="82" y="106" text-anchor="middle">ms loops · determinism</text>
    <rect x="146" y="52" width="112" height="72" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="202" y="74" text-anchor="middle">ADAS</text>
    <text font-size="12" x="202" y="90" text-anchor="middle">AP / Linux-class</text>
    <text font-size="12" x="202" y="120" text-anchor="middle">compute + partial RT</text>
    <rect x="266" y="52" width="112" height="72" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="322" y="74" text-anchor="middle">cockpit</text>
    <text font-size="12" x="322" y="90" text-anchor="middle">general-purpose OS</text>
    <text font-size="12" x="307.6" y="106" text-anchor="middle">ecosystem · graphics · media</text>
  </g>
  <rect x="60" y="140" width="280" height="26" rx="6" fill="var(--brand)" opacity="0.2" stroke="var(--brand)"/>
  <text x="200" y="157" font-size="12" fill="var(--text-2)" text-anchor="middle">hypervisor: three families on one die or separate dies</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="182" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="165" y="199" text-anchor="middle">four anchors: determinism·ecosystem·safety·updates</text>
    <rect x="206" y="182" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="248.2" y="185" text-anchor="middle">anti-pattern: control on a general OS → jitter</text>
  </g>
</svg>
```

### 一句话
Vehicle OSes divide into three by "task nature" — control wants determinism, cockpit wants ecosystem, ADAS sits between; the hypervisor lets them coexist, and choosing the wrong lane costs double.

### 使用场景
**什么时候用**
- OS selection decisions in domain-controller software architecture
- Mixed-deployment shelving design (which tasks into which OS)
- Evaluating vendor OS proposals
- Reviewing a vehicle software architecture diagram against "task—OS—chip" fit
- Analyzing cross-domain issues such as "intermittent jitter, post-upgrade anomalies"
- Planning OTA layering: which layers may move fast, which must stay stable

**什么时候不用**
- Simple nodes with single-nature tasks — pick the matching OS directly
- Chasing "unified OS" while ignoring the task contradiction
- Taking the landscape as a technical camp and picking by faction
- Forcing mixed deployment when the team lacks multi-OS configuration management and qualification evidence

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: The OS landscape is the base-software stage's panorama map

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **OS versus hypervisor**：the OS hosts tasks; the hypervisor hosts OSes (the isolation layer, see [[hypervisor]]) — two stacked layers.
- vs **General OS versus automotive-ization**：consumer Linux/Android cannot board directly — automotive retrofit (real-time patches, power management, qualification) is the threshold.
- vs **ASIL and OS selection**：ASIL D tasks must land on "certifiable OSes" — ecosystem-rich general OSes usually lack the qualification class.
- vs **Platform and OS**：AUTOSAR CP/AP are packaged platforms (the OS is only one layer) — pick the kernel type by task nature first, then check whether the platform's kernel satisfies it.

### 选择题
A domain controller must host both "ASIL D steering functions" and "infotainment applications". The soundest software architecture?
- A. Everything on one general-purpose OS
- B. Hypervisor isolation: the safety side on a certifiable RTOS, entertainment on a general OS
- C. Everything on an RTOS
- D. Move steering functions to the cloud
答案: B
解析: ASIL D tasks need a certifiable deterministic environment while entertainment needs ecosystem — natures opposed, so hypervisor isolation is the standard answer; one general OS (A) fails safety, all RTOS (C) loses ecosystem. The ordering of platform-layer and isolation-layer choices follows from the same logic: split safety functions from entertainment functions by task nature first, then choose the isolation method.

### 接下来学什么
- [[hypervisor]] —— the coexistence isolation technology
- [[automotive-rtos]] —— the control family in depth
- [[autosar-ap]] —— the ADAS-family platform scheme
- [[autosar-cp]] —— the control-side platform package
- [[asil-functional-safety]] —— how safety class constrains the OS options

### 来源
- Vehicle operating system industry analysis (as of 2026, name reference)
- Domain software architecture white paper (name reference)
