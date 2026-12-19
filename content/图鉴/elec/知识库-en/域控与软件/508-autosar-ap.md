## 508. AUTOSAR Adaptive Platform

- id: `autosar-ap`
- 主题: `t5`

### 你可能会说

> CP is "written dead" static configuration — how do ADAS apps deploy dynamically?

### 是什么
AUTOSAR Adaptive Platform (AUTOSAR AP — the automotive software platform for high-performance compute units: a POSIX operating environment, dynamic service deployment, C++ application interfaces, AUTOSAR organization specification, name reference) is AUTOSAR's "intelligent branch". It exists to solve this — ADAS applications need dynamic loading, service-based communication and a POSIX/C++ ecosystem, which CP's static configuration and hard-real-time constraints do not match; AP introduces dynamism while keeping automotive-grade constraints (safety, qualification). One thing must be stated up front: like CP, AP is not downloadable software but a combination of "specification + functional clusters + manifest configuration + toolchain" — an AP on a domain controller is a deliverable assembled from the OS, platform functional clusters, vendor applications and three manifests.

### 别名
AUTOSAR AP、Adaptive platform、Intelligent vehicle software platform、Adaptive AUTOSAR、ara:: context

### 正文分点
#### Principle
Three essential differences from CP: (1) the OS environment — AP runs over a POSIX OS (Linux-class), applications are standard C++ processes instead of statically configured SWCs; (2) dynamic deployment — applications are described by "execution manifests" (Manifest) and started/stopped/updated at runtime; (3) service-centric communication (ara::com — service discovery and subscription, paired with SOME/IP, see [[someip]]). Safety and real-time behavior are rebuilt inside the dynamic world through "process isolation + resource quotas + execution management".

Why ADAS must be dynamic: perception models iterate monthly, suppliers and OEMs deliver in split scopes, so apps must deploy, canary-release and roll back individually instead of reflashing the whole domain each time; multiple consumers share data and services, and point-to-point static links cannot keep up.

Dynamism moves determinism from compile time to run time: when a service becomes ready, when a process starts, how much memory it uses, none of it is guaranteed by static configuration anymore. AP's answer is local reconstruction: isolation, quotas, start/stop in dependency order and health monitoring.

#### What it does
The carrier platform of ADAS applications (service-oriented deployment of perception-fusion-planning), the software base of high-performance domain controllers, and the integration framework for cross-vendor applications. CP and AP usually coexist in one car: control nodes run CP, intelligent domain controllers run AP, gateways bridge them (mainstream as of 2026).

Applications are split to different vendors along service boundaries; integration only targets interfaces and manifests; apps update independently without touching the whole image (see [[ota-update]]).

#### Architecture: functional clusters and applications
AP has four layers bottom-up: hardware and OS (an SoC with a memory management unit, a POSIX OS), platform foundation (a set of standard functional clusters), ara:: interfaces, and adaptive applications. A functional cluster is the standard service set a platform vendor delivers per specification — Execution Management, Communication Management, State Management, Platform Health Management, Persistence, Diagnostics, Logging, Time Synchronization, Cryptography, Identity and Access Management, Update and Configuration Management — each exposing C++ interfaces prefixed ara::.

A functional cluster is not an ordinary library: apps do not spawn their own processes but let Execution Management start and stop them; they do not implement heartbeats but register monitoring with Platform Health Management; they do not build their own service discovery but call Communication Management's find interface — common concerns are folded into a qualified platform implementation, and apps only write business logic.

#### Methodology: manifest-driven development and deployment
AP development revolves around interface contracts: service interfaces are defined in ARXML (data types, methods, events, fields); tools generate service proxy and skeleton code, and applications write business logic on top of the generated code.

Deployment information goes into three manifests: the machine manifest describes hardware and OS, the execution manifest describes processes, startup dependencies and resources, and the service instance manifest describes which process provides or uses which service over which network binding. At runtime Execution Management starts processes from the manifests and Communication Management establishes discovery and connections from them — the manifest is the single source of truth at run time, the same discipline applied at startup instead of compile time.

#### Communication: how ara::com works
ara::com abstracts a service into three interface kinds: methods (call-answer), events (publish-subscribe), and fields (readable and writable state with get, set and change notification). Callers invoke methods and subscribe to events through proxy objects; providers implement callbacks through skeleton objects; below the interface sits the transport — the network binding maps services to SOME/IP (see [[someip]]) or DDS (see [[dds-middleware]]), so application code can stay unchanged when the binding changes.

Service discovery is the key mechanism of a dynamic platform: a provider announces its service ID, instance ID and version on the network at start, and consumers look up a handle before subscribing to events. Discovery timeouts, version mismatches and wrong instance IDs all show up as "the service is never found" rather than a clean "connection lost"; critical data can add end-to-end protection, and event queue depth and sampling policy are configured in the manifest.

#### Execution, isolation and scheduling
Execution Management runs the process lifecycle: it starts processes in manifest dependency order, starts and stops the corresponding function groups on machine state transitions, and constrains each process's CPU, memory and handle usage by resource quota. Platform Health Management watches liveness, deadlines and logical sequence of critical processes, reports overruns to State Management, and triggers degradation, restart or a safe state. Quotas are dynamism's safety net.

Isolation strength depends on the OS: page tables isolate address spaces, privilege bits restrict device access, the scheduler enforces priorities, and an app cannot write another's memory but can only call service interfaces. Cross-process calls cost more than an RTE function call (typical magnitude: in-process calls in the nanosecond-to-microsecond range, cross-process calls in the sub-millisecond-to-millisecond range, indicative); high-frequency paths are therefore merged into one process where possible. AP's real-time promise is soft: millisecond response is achievable, but hard-real-time closed loops should not be promised.

#### Coexistence and bridging with CP
Beyond coexistence lies bridging: signals on the CP side (physical quantities in bus frames) must map to services and events on the AP side, and AP results are written back as signals to actuators — the functional loop between control nodes and the ADAS domain controller lives in this mapping layer.

The difficulty is semantic alignment: signals are periodically refreshed values, services are objects with methods and events, so refresh period, timeout criteria and invalid-value conventions must be written down. Mismatches typically show as a function failing occasionally — the AP side reads a stale value, the CP side receives an old command, yet both logs look normal; the problem is in the mapping and timeout conventions.

#### Key metrics or failure modes
Four anchors: process-isolation strength (do app crashes infect each other — isolation is dynamism's safety net), resource quotas (handling of CPU/memory overruns — one runaway app must not sink the domain), startup and recovery time (the price of dynamism — cold-start and fault-restart latency), and CP-bridge consistency (cross-platform signal and service mapping). Typical failure scene: a leaking AP app dragging the whole domain down — "domain functions slow then crash together"; quotas and monitoring are the line of defense.

As criteria: isolation failure — one app crash dragging others into trouble usually means shared resources without quotas; quota mismatch — too small terminates apps and intermittently drops functions, too large lets one leaking app eat the domain's budget.

The AP-specific failure chain is version drift: apps, platform, manifests and OS form many version combinations, and any upgrade can change interface behavior — the same code that ran yesterday cannot find its service today. The check order is fixed: first service discovery (is the service there, is the version right), then manifests (instances and bindings), then platform and OS versions, and only last the application code.

#### Cost and trade-offs
AP is not free: the fixed memory and CPU overhead of POSIX and the functional clusters is visibly higher than bare metal or CP; it needs an SoC with an MMU and large memory, so hardware cost is higher. Manifest configuration and debugging have a steep learning curve, with troubleshooting across processes, threads and system logs; the value pays off with "large compute + dynamic apps + continuous iteration", and a small, static feature set is not worth it.

#### When not to use it
Hard-real-time millisecond control loops — CP territory; severely resource-constrained small ECUs — AP's dynamism and overhead are luxuries. AP's sweet spot: "large compute + dynamic apps + service orientation".

Other boundaries: a frozen feature set or a single large application is cheaper on CP or bare metal; fast-boot functions that must work at key-on should not sit behind AP's boot chain; a team without Linux, C++ and CI capability will see ops cost eat the gains.

#### Scope statement
This card covers only AP's positioning, architecture, manifest methodology, service communication, isolation and scheduling, CP bridging and failure modes ("base software" means BSW on CP and is carried by functional clusters on AP; see [[autosar-cp]]). CP's layering and configuration belong to [[autosar-cp]]; OS kernel and scheduling to [[automotive-rtos]]; middleware details to [[someip]] and [[dds-middleware]]; virtualization isolation to [[hypervisor]]; functional safety to [[asil-functional-safety]]; update and rollback to [[ota-update]]; domain and zonal controller hardware to [[domain-controller]] and [[zonal-controller]]. The controlled objects (motors, batteries, sensors) belong to their own atlas volumes and are not repeated here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="AP versus CP contrast: AP dynamically deploying C++ apps over a POSIX OS (manifests, ara::com services) on the left, CP statically configured hard-real-time on the right, bridged to coexist, process isolation and resource quotas annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">AP: a dynamic home for intelligent apps</text>
  <rect x="40" y="60" width="150" height="110" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="115" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">AUTOSAR AP</text>
  <text x="115" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">POSIX OS environment</text>
  <text x="115" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">C++ processes · dynamic deploy</text>
  <text x="115" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">ara::com services</text>
  <text x="115" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">isolation + resource quotas</text>
  <rect x="220" y="60" width="150" height="110" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="295" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">AUTOSAR CP</text>
  <text x="295" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">RTOS · static configuration</text>
  <text x="295" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">SWCs + RTE</text>
  <text x="295" y="132" font-size="12" fill="var(--text-2)" text-anchor="middle">hard real-time control</text>
  <text x="295" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">resource-constrained nodes</text>
  <path d="M 190 115 h 30" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="205" y="86" font-size="12" fill="var(--text-2)" text-anchor="middle">bridge</text>
  <text x="200" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">coexistence: control runs CP, intelligence runs AP</text>
  <text x="201.3" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">dynamism's price: a leak can sink the domain → quota defenses</text>
</svg>
```

### 一句话
AUTOSAR AP rebuilds automotive discipline inside the POSIX world — dynamic deployment and service orientation house the intelligent apps, with isolation and quotas as dynamism's safety net.

### 使用场景
**什么时候用**
- Service-oriented deployment and dynamic updates of ADAS apps
- The software base of high-performance domain controllers
- Cross-vendor application integration frameworks
- Algorithm apps loaded at runtime and rolled out or rolled back in canary batches (data loop, shadow mode)
- A service-layer base on central compute platforms and zonal controllers (bridged to CP nodes through gateways)

**什么时候不用**
- Millisecond hard-real-time loops — CP
- Resource-constrained small ECUs — overhead uneconomical
- A simple domain with a frozen feature set or one large app — CP or bare metal is cheaper
- Fast-boot functions that must work at key-on (reverse camera and the like) — the boot chain is too long
- Control loops that rely on one chip for a very high safety level yet cannot argue isolation boundaries — keep them on CP or a dedicated safety node

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: AP is the base-software stage's intelligent branch

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **AP versus CP**：dynamic POSIX versus static RTOS branches (see [[autosar-cp]]) — one family, different posts.
- vs **ara::com versus SOME/IP**：ara::com is AP's service interface (application view); SOME/IP is the wire protocol (transport view) — interface layer versus transport layer.
- vs **Manifests versus code**：the manifest declares "how the app runs" (startup, resources, mapping); the code is "what it does" — deployment separated from implementation.
- vs **Adaptive applications versus functional clusters**：apps are vendor-written business processes; functional clusters are the platform's standard services (Execution Management, Communication Management, monitoring and so on) — business versus platform; do not write platform duties into apps.

### 选择题
An AP domain control "slows over hours then crashes"; logs show one perception app's memory climbing steadily. The soundest defense design?
- A. Periodically reboot the domain
- B. Resource quotas and monitoring — an app exceeding its memory limit is isolated, preventing whole-domain collapse
- C. Upgrade hardware memory
- D. Shut down other applications
答案: B
解析: "One app's leak sinking the domain" is AP dynamism's risk face — quotas isolate the runaway app for disposition; periodic reboots (A) mask rather than defend, C/D evade.

### 接下来学什么
- [[someip]] —— the transport behind ara::com
- [[autosar-cp]] —— compare side by side to see where AP is dynamic
- [[vehicle-os]] —— AP's place in the OS landscape
- [[hypervisor]] —— isolating AP and CP on one die

### 来源
- AUTOSAR Adaptive Platform specification (AUTOSAR organization, name reference)
- Intelligent-driving platform application report (as of 2026, name reference)
