## 512. Hypervisor

- id: `hypervisor`
- 主题: `t5`

### 你可能会说

> One chip must run the safety system and the infotainment together — how do they stay out of each other's way?

### 是什么
A hypervisor (the virtualization layer inserted between hardware and multiple operating systems: it splits CPU, memory and peripherals into "virtual machines", each OS believing it owns the hardware) is the isolation cornerstone of mixed deployment. It exists because a high-compute chip hosting several differently-natured systems (safety cluster + infotainment) needs hardware-grade isolation to guarantee that "the entertainment system crashing does not touch the safety system".

### 别名
Virtual machine manager、Virtual machine monitor、Hypervisor、System isolation layer、Mixed-criticality foundation

### 正文分点
#### Principle
Isolation has two layers: resource isolation (each VM gets fixed CPU time slices, memory regions and peripheral access — crossing the boundary is intercepted) and fault isolation (a crashing VM is caught and restarted by the hypervisor, sparing its neighbors). Allocation strategies: fixed partitioning (time and memory statically sliced — the strongest determinism, common in safety scenes) versus dynamic scheduling (elastic sharing — efficient but weak on determinism). Safety VMs typically add independent watchdogs and memory protection (see [[safety-mechanisms]]).

Automotive uses the bare-metal type: the hypervisor boots before any OS, runs directly at the hardware's highest privilege level, and does only three things — allocate hardware, intercept boundary crossings, and forward interrupts and messages between VMs. After boot it loads each VM image per static configuration; from then on, for every VM, this layer "is the hardware". Why not the hosted type (run a general-purpose OS first, then VMs on top of it): if the host OS dies everyone dies with it, and the host's own scheduling, drivers and updates are uncontrolled — safety-relevant mixed deployment must not rest its foundation on another general-purpose system.

The hypervisor sits at the highest privilege level and is the system's root of trust: a bug inside it exposes every VM at once. So "isolation strength" is not a performance feature but a proposition to be proven by a safety argument — in mixed-criticality designs the virtualization layer itself needs development and verification evidence.

#### The four kinds of resources virtualization splits
On the CPU side are the vCPU-to-physical-core mappings: core pinning (one vCPU owns one physical core) gives the best determinism; shared scheduling (several vCPUs time-share one core) saves compute but jitters more. When a guest executes a privileged instruction it is "trapped" out to the hypervisor, and that round trip is virtualization's fixed overhead.

On the memory side are two-level address translations: guest virtual address → guest physical address → machine physical address. Hardware virtualization hands the second level to the MMU; platforms without it fall back to shadow page tables, which are slow and error-prone. The "own physical memory" a VM sees is only the range the hypervisor assigned to it; boundary crossings are stopped at the second-level translation. With device passthrough, DMA boundary crossings need a second gate at the IOMMU (input-output memory management unit) — misconfiguring that gate opens a back door for DMA.

Interrupts and timers must be routable per VM: the interrupt controller dispatches a physical interrupt to the target VM, and virtual interrupts are injected into the guest; timers are presented with a virtual offset so a guest changing its clock does not disturb anyone else. Poor interrupt isolation means one VM's interrupt storm can squeeze out another VM's time slice — a common source of "performance problems" masquerading as "isolation problems".

Peripheral virtualization has three routes: passthrough (the device belongs wholly to one VM, best performance, isolation rests entirely on the IOMMU), emulation (the hypervisor traps register accesses and emulates them in software, best compatibility but slow) and paravirtualization (front-end/back-end drivers over shared memory plus notifications, near-passthrough performance, requires guest cooperation). Accelerators such as GPU and NPU that cannot be split as whole blocks are usually shared by time slices; preemption and context switches bring jitter — the deeper the sharing, the harder determinism becomes.

#### How real-time behavior and determinism are preserved
Safety-critical scenes commonly use time partitioning: the major time frame is cut into fixed windows, each VM runs only in its turn and resources are reclaimed outside its window; together with core pinning, static memory allocation and fixed interrupt routing, worst-case execution time and jitter become computable. Dynamic scheduling (sharing compute by priority or weight) is left for entertainment VMs and cannot be used to make promises for safety VMs.

Interference channels are not just the CPU: shared caches, memory bandwidth, the on-chip interconnect, GPU and DMA all bleed across — a VM hammering memory bandwidth degrades its neighbor's determinism. Engineering countermeasures are cache partitioning or coloring, bandwidth regulation, and accelerator time-slice quotas (implementation-dependent). So "isolation" must be stated in two halves: spatial isolation stops memory stepping, temporal isolation stops time stealing; do only the first half and the system will jitter randomly under mixed load.

Switching overhead is virtualization's inherent cost: a trap and a VM switch are in the microsecond range (order-of-magnitude indication, subject to measurement). For millisecond control loops this is not large, but high-frequency interrupts accumulate and eat into the real-time margin — critical drivers are often placed in a privileged domain to run directly, or devices are passed through to bypass the virtualization layer.

#### What it does
Mixed deployment on cockpit SoCs (an ASIL instrument cluster plus a QM infotainment sharing one die, see [[automotive-soc]]), multi-OS coexistence on ADAS domain controllers (a safety-monitor OS plus an intelligent-application OS), and chip consolidation (functions that once needed two chips merged onto one — cost and packaging gains).

The benefits come as three ledgers: the hardware ledger (one fewer SoC, one less power and cooling set), the software ledger (each VM upgrades independently; an infotainment OTA does not disturb the cluster, see [[ota-update]]), and the fault ledger (an infotainment crash restarts only that VM, no whole-unit reset). When the three ledgers do not add up to a positive return, virtualization is nothing but cost.

#### How to use it: partition configuration and engineering flow
Partition configuration is a contract written once and frozen: vCPU counts and core pinning, each VM's memory size and physical address, device ownership, interrupt routing, boot order and inter-VM communication channels all live in the configuration. It is tool-generated and version-controlled; any change forces re-verification — most virtualization incidents in the field are not wrong code but configuration that does not match the images.

Boot order follows safety priority: the safety VM starts first (the reversing camera and cluster must be available within an acceptable time; the exact limit follows the vehicle specification), the entertainment VM later; the hypervisor itself must pass secure-boot verification, otherwise with the foundation swapped out whatever is built on it is fake (see [[automotive-cybersecurity]]).

VMs communicate over shared memory plus notifications or paravirtualized channels. Data crossing VMs must be treated as untrusted input: length checks and sequence/checksum protection are required — "we are on the same chip" is no exemption; the isolation boundary is exactly here.

Verification needs at least three kinds of evidence: static configuration review; timing measurement (each VM's worst-case response, jitter, boot time); fault injection and soak stress (kill one VM and check that the neighbor notices nothing, and check the recovery time). These are also part of the functional-safety deliverables (development flow see [[v-model]]).

#### Key metrics or failure modes
Four anchors: isolation strength (the possibility of VM escape — the hypervisor's own bugs are a global risk), switching overhead (the virtualization layer's performance cost — real-time tasks lose time), fault-recovery time (crash to restart of one VM), peripheral-sharing policy (GPU/accelerator sharing and preemption). Typical failure symptom: a misconfigured hypervisor slices a critical VM's time budget too thin — "cluster refresh rate collapses"; the virtualization allocation table is the first stop.

Two more anchors: boot time (reset to a usable critical screen) and certifiability (whether its own evidence suffices for the integrity level of the functions it hosts). Common failures are recognized by fingerprint: configuration errors — insufficient time-slice, memory or interrupt allocation, showing as critical-VM jitter, dropped frames or failure to start; passthrough with a missing IOMMU — one VM's DMA writes into a neighbor's memory, showing as random data corruption, the hardest to find; VM escape — a virtualization-layer vulnerability exploited, a global security event ranked above any single-VM crash; imbalanced GPU sharing — the cluster frame rate suffers while entertainment is heavily loaded; confused watchdog ownership — one VM hangs yet the whole unit resets.

#### Failure chain and troubleshooting order
A typical chain: infotainment VM memory leak → occupancy climbs → if memory is not statically partitioned and the VM touches a shared pool → the safety VM's allocation slows → the cluster drops frames. The fingerprint of virtualization problems is "one VM runs fine alone; it jitters as soon as a neighbor runs" — first get the resource ledger straight.

Troubleshooting order: ① reset source and watchdog logs — who reset whom; ② each VM's actual CPU, memory and interrupt usage compared with the configuration; ③ IOMMU and interrupt mapping of passthrough devices; ④ temperature and throttling (SoC thermal throttling is often misdiagnosed as a virtualization problem); ⑤ reproduce with a swapped software combination (compare before and after upgrading one VM). For the evidence-chain mindset see [[field-failure-analysis]].

#### When not to use it
Nodes where a single system suffices (no mixed-criticality need) — virtualization is pure overhead; scenes where hard-real-time promises conflict with switching overhead — two chips may be more honest.

Two further cases call for restraint: projects unwilling to put the virtualization layer into the safety argument as a root of trust — each extra isolation layer adds evidence and certification cost; projects whose consolidation gain is not big enough — when two chips are cheap and carefree, virtualization is "architecture for architecture's sake". The judgment returns to three questions: is one die really mandatory, is hardware-grade isolation really mandatory, and can the team maintain this configuration and evidence chain over the long run.

#### Boundary
This card covers only the hypervisor's isolation principles, resource splitting, real-time guarantees, configuration and troubleshooting. The OS landscape belongs to [[vehicle-os]], real-time OS details to [[automotive-rtos]], safety integrity levels to [[asil-functional-safety]], chip-side mechanisms to [[chip-level-safety]], the SoC being split to [[automotive-soc]], and domain-controller forms to [[domain-controller]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Hypervisor isolation: one SoC split by the hypervisor into a safety VM (cluster) and an infotainment VM, each with fixed partitions invisible to the other, a crash caught and restarted without touching the neighbor">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Hypervisor: many systems, one die, no crossings</text>
  <rect x="60" y="40" width="130" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="125" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">safety VM (cluster)</text>
  <text x="125" y="78" font-size="12" fill="var(--text-2)" text-anchor="middle">fixed partitions · own watchdog</text>
  <rect x="210" y="40" width="130" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="275" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">infotainment VM</text>
  <text x="275" y="92" font-size="12" fill="var(--text-2)" text-anchor="middle">dynamic · elastic sharing</text>
  <rect x="60" y="100" width="280" height="26" rx="5" fill="var(--brand)" opacity="0.3" stroke="var(--brand)"/>
  <text x="207.9" y="117" font-size="12" fill="var(--text-2)" text-anchor="middle">hypervisor: resource split · fault catch · boundary enforcement</text>
  <rect x="60" y="134" width="280" height="22" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="149" font-size="12" fill="var(--text-2)" text-anchor="middle">SoC physical hardware</text>
  <text x="254.1" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">fault isolation: infotainment crashes → that VM restarts → cluster unaffected</text>
  <text x="200" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">costs: switching overhead + hypervisor bugs as global risk</text>
</svg>
```

### 一句话
The hypervisor uses resource splits and fault catches to keep "many systems on one die" in their own lanes — an entertainment crash does not implicate the cluster; its own bugs are the global risk, which makes isolation strength the safety floor.

### 使用场景
**什么时候用**
- Mixed-criticality one-die systems (cluster + infotainment)
- Multi-OS coexistence on ADAS domain controllers
- Chip consolidation for cost optimization
- Entertainment systems that need independent upgrades without disturbing safety functions

**什么时候不用**
- Single-system nodes — pure overhead
- Hard-real-time promises conflicting with switching overhead — two chips are more honest
- Teams without the long-term ability to maintain partition configurations and certification evidence
- Extremely high safety-integrity requirements while refusing to include the virtualization layer in the safety argument

### 主线位置
当前: 2
标题: Vehicle software stack: hardware to service
说明: The hypervisor is the base-software stage's isolation cornerstone

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Process isolation (within one OS)**：process isolation separates applications inside one OS; the hypervisor separates whole OSes — "app isolation" and "system isolation" at two granularities.
- vs **Fixed partitioning versus dynamic scheduling**：fixed partitioning gives the strongest determinism (safety VMs); dynamic scheduling gives efficiency (entertainment VMs) — two strategies coexist on one die.
- vs **VM escape versus an ordinary crash**：escape is "crossing into a neighbor's resources" (a security event); a crash is "dying alone" (an availability event) — the threat levels differ.
- vs **Container isolation**：containers share one host kernel and draw boundaries with namespaces and quotas, so they deploy lightly; the hypervisor gives each system its own kernel, so faults are not shared — when sharing a kernel suffices, containers are more economical; only when crossing safety levels does the hypervisor come in.

### 选择题
After adopting a hypervisor on the cockpit SoC, "the infotainment system crashes repeatedly while the cluster stays normal". What does this validate and expose?
- A. Total failure; the design does not work
- B. Fault isolation works (crashes do not implicate the cluster) while exposing the entertainment VM's software quality — isolation makes faults observable and attributable
- C. The hypervisor has a bug
- D. The chip lacks compute
答案: B
解析: "Repeated crashes without collateral" is exactly the isolation layer's design goal — faults confined to one VM; the crash frequency meanwhile exposes that VM's software quality, and isolation makes attribution clean.

### 接下来学什么
- [[vehicle-os]] —— which OS runs in each VM
- [[automotive-rtos]] —— where a real-time OS's determinism comes from
- [[autosar-ap]] —— the middleware platform on the ADAS side
- [[asil-functional-safety]] —— the safety frame of mixed criticality
- [[automotive-soc]] —— the physical base being split

### 来源
- Virtualization technology textbook (name reference)
- Mixed-criticality architecture white paper (as of 2026, name reference)
