## 632. Software-Defined Vehicle

- id: `sdv-architecture`
- 主题: `t6`

### 你可能会说

> "Software-defined vehicle" is everywhere — is it a marketing phrase or an architectural fact?

### 是什么
The software-defined vehicle (SDV — the architectural form where vehicle functions are decided mainly by software and evolve continuously: central compute plus service-oriented software plus OTA delivery plus data closed loops) is architecture evolution's target vision. It exists because traditional vehicles are "fixed at production"; SDV lets functions and experience keep delivering through the lifecycle — premised on all the preceding architecture topics (concentrated compute, service orientation, OTA, data paths) being solved.

It is not "software in the car" (that has long been true); it is that the capability boundary can be re-drawn by software after delivery — a result-shaped concept, not a technology, and not a topology (topologies belong to [[architecture-evolution]] and [[zonal-architecture]]).

### 别名
Software-defined vehicle、SDV、Central-compute vision、Continuously evolving vehicle

### 正文分点
#### Principle
SDV's four technical premises: concentrated compute (central compute hosting cross-domain software — hardware first, see [[zonal-architecture]]), service-oriented software (SOA making functions composable and movable, see [[soa]]), the delivery pipeline (OTA reaching the software continuously, see [[ota-update]]), and data closed loops (vehicle data returning to drive iteration). Missing any one, SDV is a marketing phrase — "being connected" is not "being evolvable".

The four premises are not a checklist but a serial loop: concentrated compute is the stage, service orientation is how functions are organized, OTA is the transport channel, and the data loop is the direction. Without compute, software has nowhere to run; without service orientation, every change means a full reflash; without the pipeline, a finished change never reaches cars in the field; without the loop, nobody knows what to change — the four rings close the develop-deliver-feedback-redevelop cycle.

Through architecture history, SDV is the confluence of three lines: hardware (distributed to domain-centralized to zonal plus central, see [[architecture-evolution]]), software (hard-coded per controller to service orientation, see [[soa]]), and delivery (model-year changes to continuous delivery, see [[ota-update]]). Miss any line, and "software-defined" degrades into a local improvement.

#### What it does
Feature launches within the lifecycle (subscribed functions, performance unlocks), experience optimization driven by data (algorithm iteration from returned data), rapid defect fixes (OTA). The business model changes: the vehicle from "one-time delivery" to "continuous service carrier".

One function also reuses across models: development investment is spread thinner — the scale payoff once service orientation lands.

#### From "fixed at production" to "evolving after delivery"
A traditional vehicle's capability boundary is frozen during development: functions are hard-coded in controllers, versions ship with model years, and after-sales changes mean repair campaigns or facelifts. SDV decouples functions from the model-year unit: hardware reserves capability (compute, sensing, interfaces and power-distribution headroom), and software arrives in batches over the lifecycle.

The delivery unit changes accordingly: hardware once, software continuously; value realization moves from a one-off vehicle sale to one hardware platform carrying different function bundles (options, subscriptions, on-demand activation — architecturally presupposing the same hardware with different software, see [[ota-update]]); organizationally, version management, canary release and rollback operations become standing functions, and software becomes an object of long-term operation instead of something delivered once.

#### Key parameters and typical magnitudes
SDV is not rated by one parameter but by four groups of magnitudes (all figures indicative; the basis varies widely by model and statistic): software scale — code volume sits at the hundred-million-line order by industry convention, while controllers collapse from dozens-to-a-hundred-plus in distributed architectures to a few domain controllers plus a dozen-odd nodes: code up, nodes down, the two faces of software concentrating and hardware converging.

Communication latency — service calls range from microseconds in-process to hundreds of microseconds or milliseconds across nodes (indicative, see [[autosar-ap]]); the order a control loop needs decides which functions can move up. Update packages — whole-vehicle packages run from hundreds of megabytes to several gigabytes, with windows often tens of minutes (indicative), so orchestration should pick parking and charging slots (see [[ota-update]]). Version matrix — dozens of nodes each with several candidate versions grow combinatorially (indicative), the most under-estimated hidden cost.

#### Software layering and decoupling
SDV software is a four-layer replaceable structure: application layer (functions and services, changing fastest), middleware layer (service discovery and communication, see [[someip]] [[dds-middleware]]), OS and virtualization layer (see [[vehicle-os]] [[hypervisor]]), and hardware layer (SoCs, zonal controllers, sensors and actuators).

Layering serves one purpose: let the layer that must change change alone. Application iteration should not touch drivers, and a chip swap should not rewrite applications — both presuppose stable inter-layer interfaces; CP handling determinism and AP handling dynamic deployment, bridged explicitly, follow the same principle (see [[autosar-ap]]). The test is plain: swap a chip and ask how many lines of application code change; the closer to configuration-only, the truer the abstraction.

#### Version governance: the base of the delivery chain
A whole-vehicle software version is not one number but a combination of node firmware, platform images, applications and configuration (including calibration); release, rollback and validation are all defined on that combination. It answers three questions: what may be installed together (compatibility matrix), which version to return to on failure (rollback baseline), and which car runs which version (fleet ledger).

Four actions: orchestration (flash in dependency order, see [[ota-update]]) → canary (small batch to fleet-wide, gated by telemetry) → rollback (A/B partitions, see [[bootloader]]) → convergence (long-tail re-push, see [[quality-loop]]). Two disciplines are often under-estimated: signing and anti-downgrade (see [[automotive-cybersecurity]]), and re-validation on every change (see [[asil-functional-safety]]).

#### Key metrics or failure modes
Four anchors: OTA maturity (coverage and rollback reliability — is the pipeline real), software decoupling (does changing hardware demand rewrites — the SOA discipline's exam), data-loop compliance and efficiency (privacy and value conversion of returned data), and version governance (whole-vehicle software-matrix complexity exploding with scale). Typical failure scene: the "SDV shell" — claiming software-defined while OTA covers only infotainment and core functions are fixed at production; judging SDV's truth is "can core functions evolve".

Beyond the anchors, check coverage first: which domains OTA can change, which functions are bounded by safety processes (see [[asil-functional-safety]]), and whether rollback can catch a bad release — premise-by-premise checks beat a claim that SDV has been achieved.

#### Failures on the delivery chain
The delivery chain itself fails; recognize it by fingerprints: flash bricking (an interruption, power loss or corrupt package leaves a node unbootable; defenses are A/B partitions, rollback and rescue modes, see [[bootloader]]); version break (a new application needs a new interface while old nodes lag, showing as silent functional loss with clean logs); common-cause failure (a single central-compute or backbone fault amplifies into a swath of degraded functions; defenses in [[fail-operational]] [[redundancy-architecture]]).

Two more: remote attack surface (OTA and vehicle-cloud links are supply-chain and intrusion entry points; defenses are signing, least privilege and monitoring, see [[automotive-cybersecurity]]); data-loop overreach (collection beyond consent, illegal export of important data — compliance is a precondition, and what is collected, transmitted and stored must be auditable). Quantifiable anchors: OTA success and rollback rates, regression pass rate, fleet version-consistency rate, mean time to recovery.

#### Landing path and order
The four premises have a natural order: concentrate first (domain controllers, or zonal plus central, see [[domain-centralized-arch]] [[zonal-architecture]]) → then service-orient (unified middleware and interface contracts, see [[soa]]) → then open up OTA and version governance → and only then the data loop and software operations.

Dependency dictates the order: without concentrated compute, service orientation is just a new phrase; without service orientation, OTA can only reflash everything and doubles the risk; without reliable rollback, loop results cannot ship. What supports the stages is engineering: CI/CD (see [[automotive-cicd]]), V-model traceability (see [[v-model]]), HIL and vehicle validation (see [[hil-testing]]) — software speed is not less validation, but validation automated and shifted left.

#### When not to use it
Treating SDV as a slogan while skipping the architecture basis (vision first, homework later) — SDV is "all architecture topics solved" as a result, not a starting point; the path is checking the premises one by one.

Three more cases call for restraint: products with few functions, short lifecycles and extreme cost sensitivity cannot amortize software investment; without software-operations capability, OTA turns a selling point into a liability (every upgrade is a quality risk); safety-critical changes that cannot be argued (see [[asil-functional-safety]]) should not get an "evolvable" channel just because the vision says so.

Boundary: this card covers SDV's definition, four premises, the delivery chain and failure logic only. Generation routes and topologies belong to [[architecture-evolution]], [[domain-centralized-arch]], [[zonal-architecture]]; service mechanisms to [[soa]]; OTA orchestration and flashing to [[ota-update]]; software platforms and OS to [[autosar-ap]], [[vehicle-os]]; fail-operational and redundancy to [[fail-operational]], [[redundancy-architecture]]; cybersecurity to [[automotive-cybersecurity]]; functional-safety argument to [[asil-functional-safety]]; vehicle product and market topics to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SDV's four premises: concentrated compute (central), service-oriented software (SOA), the delivery pipeline (OTA), and data closed loops (returned-data iteration); missing any one makes it a marketing phrase, judged by whether core functions can evolve">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SDV: four premises, none optional</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="50" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="68" text-anchor="middle">① concentrated compute</text>
    <text font-size="12" x="79" y="84" text-anchor="middle">central compute first</text>
    <rect x="146" y="50" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="54" text-anchor="middle">② service software</text>
    <text font-size="12" x="199" y="98" text-anchor="middle">SOA composable/movable</text>
    <rect x="266" y="50" width="106" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="68" text-anchor="middle">③ delivery pipeline</text>
    <text font-size="12" x="319" y="84" text-anchor="middle">OTA truly covering</text>
  </g>
  <rect x="100" y="118" width="200" height="32" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="134" font-size="12" fill="var(--text-2)" text-anchor="middle">④ data closed loop: vehicle returns → iteration</text>
  <text x="200" y="148" font-size="12" fill="var(--text-2)" text-anchor="middle">privacy compliance and value conversion</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="170" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="122.1" y="187" text-anchor="middle">truth test: can core functions evolve</text>
    <rect x="214" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="173" text-anchor="middle">connected ≠ evolvable</text>
  </g>
  <text x="200" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">SDV is the result of solved topics, not a starting slogan</text>
</svg>
```

### 一句话
SDV stands on four premises — concentrated compute, service-oriented software, OTA pipeline, data closed loops; with all four it is architectural fact, and the truth test is whether core functions can evolve.

### 使用场景
**什么时候用**
- Route discussions of vehicle software strategy (premise-by-premise checks)
- Assessing OTA coverage and SOA maturity
- Technical judgment of "SDV claims"
- Software reviews of central-compute and zonal architectures (compute, interfaces and update channel complete)
- Designing version governance and canary release
- Splitting interfaces and responsibilities in cross-supplier software integration

**什么时候不用**
- Shouting the vision while skipping architecture homework
- Treating connectivity as the whole of SDV
- Treating "can OTA" as "already decoupled" — being able to push is not being able to evolve
- Entry products with few functions and cost sensitivity (the investment cannot be amortized)

### 主线位置
当前: 5
标题: Vehicle architecture chain: function to vehicle
说明: SDV is evolution assurance's target vision

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **SDV versus connected car**：connectivity is "communication capability" (the pipe); SDV is "evolution capability" (architecture plus pipe plus loop) — connectivity is one premise.
- vs **SDV versus SOA**：SOA is the technical means (software organization); SDV is the architectural form and business vision (see [[soa]]) — means versus goal.
- vs **Feature subscription versus hardware trim**：subscription presupposes "hardware installed, software unlockable" — pre-installed hardware is SDV's commercial face.
- vs **SDV versus OTA**：OTA is the delivery pipeline (how software gets to the car); SDV is the whole capability of "what to deliver and why" (architecture plus organization plus data) — the pipeline is only one of the four premises (see [[ota-update]]).

### 选择题
A car claims "software-defined", but its OTA covers only the infotainment domain while powertrain and chassis functions are fixed at production. The accurate assessment?
- A. SDV achieved
- B. An SDV shell — core functions cannot evolve; "delivery pipeline" and "service software" premises unfilled, a marketing phrase rather than architectural fact
- C. One software upgrade away
- D. Connectivity alone makes SDV
答案: B
解析: SDV's touchstone is "can core functions evolve" — infotainment-only OTA never touches the fixed powertrain and chassis; premise checks are the only technical judgment, and connectivity (D) is half a pipe at best. A working pipe with hardware and software still bound means more than one premise is missing.

### 接下来学什么
- [[soa]] —— the software-organization premise
- [[ota-update]] —— the delivery-pipeline premise
- [[zonal-architecture]] —— the compute-concentration premise
- [[architecture-evolution]] —— SDV's generation coordinate
- [[fail-operational]] —— the failure floor after centralization

### 来源
- Software-defined vehicle industry white paper (as of 2026, name reference)
- Central-compute architecture practice cases (name reference)
