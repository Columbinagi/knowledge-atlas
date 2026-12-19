## 630. Redundancy Architecture

- id: `redundancy-architecture`
- 主题: `t6`

### 你可能会说

> "Back up one set" and safety follows? Redundancy actually brims with pitfalls.

### 是什么
Redundancy architecture (configuring backup resources for critical functions — duplicated power, communication, compute and execution so a single failure does not lose the function) is fail-operational's hardware basis. It exists because the fail-operational goal needs a physical foundation; "backup" is far subtler than "install two copies": the backup must be independent, must be able to take over, and must surface master-backup disagreements. Redundancy does not raise performance; it buys "a while, and one resource set, still available after a failure" — at the cost of cost, weight and power.

### 别名
Redundancy design、Backup architecture、Dual-channel design、Fault-tolerant architecture、Dual-backup design

### 正文分点
#### Principle
Redundancy's three iron rules: independence (backup and main channel share no failure source — common power, common clock or common software defects make "redundancy" fake), takeover capability (the backup's function and real-time behavior suffice for minimum running), and disagreement detection (master-backup mismatches must be discoverable — otherwise a silently failed backup is naked exposure). Tiers: power redundancy (dual supply), communication redundancy (dual-channel messages), compute redundancy (dual controllers), execution redundancy (dual actuators) — tier combinations are chosen per function need.
The three iron rules are really three questions: is the backup really independent, can it take over fast enough and carry the load, and is disagreement really visible? One missing rule turns redundancy from a safety investment into a psychological comfort. Another boundary is often skipped: redundancy mainly covers random hardware failures (aging, transient bit flips, solder cracks) and is largely ineffective against systematic failures — a defect in the same software or the same specification hits both channels at once, which is pseudo-redundancy. Covering systematic failures needs diversity: different implementations, teams, toolchains and verification paths.

#### What it does
Failure coverage for high-safety functions (steering, braking); dual-machine central compute (a zonal-architecture precondition, see [[zonal-architecture]]); communication fault tolerance (dual-channel buses).

#### Redundancy tiers and forms
Each of the four tiers guards a different failure source: power redundancy guards supply loss (dual supply, dual battery or dual DC-DC — and the two paths must come from different sources); communication redundancy guards message loss (dual-channel buses, rings, dual homing); compute redundancy guards controller death (dual controllers, while on-chip lockstep is another layer, see [[chip-level-safety]]); execution redundancy guards actuator seizure (dual-winding motors, dual hydraulic circuits, dual solenoid valves). Forms are classified by how much the backup works in normal operation: cold standby is unpowered and slowest to take over; warm standby is powered with partial state sync and takes over faster; hot standby (dual-active) takes over in milliseconds at the highest power and common-cause risk. A hard precondition: a failed channel must be fail-silent, otherwise its wrong values pollute the bus and corrupt the backup.

#### Independence: handling common-cause failures
Common-cause failure is redundancy's number-one enemy; check item by item: common power, common ground, common clock, common connector, common harness routing, common software, common specification, common manufacturing process, common placement zone. Sharing any one item means that one failure pierces both channels — two controllers in the same box or on one connector can be lost together to a crash or water ingress. The way to make separation structural: physical separation (different circuits, ground points, harness routes), galvanic isolation (isolated power and communication, see [[isolated-supply]]), software diversity (different algorithms, compilers and toolchains, see [[cross-toolchain]]), timing diversity (staggered sampling and execution). Common-cause analysis can never be exhaustive; unidentified common dependencies are the biggest risk.

#### Takeover and switching
Takeover time splits along the chain: detect (how fast the main failure is found) + confirm + switch (switch or state machine takes effect) + settle (backup enters closed loop). The end-to-end target is derived backwards from the function's safety time window. Industry practice: for fail-operational steering and braking functions, main failure to backup takeover is often in the tens-of-milliseconds to hundreds-of-milliseconds range (indicative).
Bumpless switching requires the backup's input, state and output to align with the main channel at the switching instant (actuator position, control-loop integral, output limits), otherwise torque or direction jolts appear; bumpy switching needs ramp smoothing at the function layer. Detection criteria are usually combined: heartbeat, watchdog, message counter and CRC, cross-checks, sensor plausibility — a single criterion is easily tripped by transient noise, so debounce windows are needed. A successful switch does not yet prove redundancy: backup margin (carrying the full load after takeover), periodic self-test (latent faults only surface in self-test), and fault-injection verification (forcing the main channel to fail on HIL, see [[hil-testing]]) are three gates to pass; the switch itself is also a new failure point.

#### Disagreement detection and voting
Detection points can sit in three places: input-level comparison of two sensor readings, intermediate-result cross-checks, output-level comparison of commands and messages. End-to-end protection (E2E: counter plus CRC plus timeout) covers the communication link, which is not the same question as whether the algorithm computed correctly. The voting rule sets the failure semantics: 2oo3 tolerates one failure and keeps running; 2oo2 degrades or enters a safe state on the first failure. The voter itself must have no single point of failure — if the comparison logic runs on one MCU and that MCU dies, both channels are lost together. Detecting disagreement without a predefined arbitration rule equals no redundancy.

#### Key parameters and typical magnitudes
Coverage is the core metric: functional safety measures how much of the single-point and latent fault space the safety mechanisms cover via single-point fault metric (SPFM) and latent fault metric (LFM); a common ASIL D target is SPFM ≥ 99%, LFM ≥ 90% (functional-safety common practice, indicative). Failure rate is expressed in FIT (1 FIT = 10⁻⁹/h); redundancy gain multiplies the failure rates of independent channels, but the common-cause term cannot be multiplied and needs a common-cause fraction correction.
Time and resource magnitudes (industry practice, indicative): takeover time on the order of tens of milliseconds; cold standby from unpowered to runnable in tens to hundreds of milliseconds; ring or dual-homing failover on the order of tens of milliseconds; hot-standby idle power can be several times that of cold standby and must fit the vehicle quiescent-current budget (see [[power-budget]]). Independence has no single number: the β factor is taken from the project's reliability model, with no unified public industry figure (not publicly unified).

#### How to use it: design and selection
The process is fixed in six steps: set the target (ASIL and safety goal, plus the fail-operational time window, see [[asil-functional-safety]] and [[fail-operational]]); find single points (FMEA and fault trees find paths where one failure loses the function, see [[fmea-fta]]); pick tiers (power failure → power redundancy, bus failure → communication redundancy, controller failure → compute redundancy, actuator failure → execution redundancy); make independence real (common-cause analysis per tier); define detection and switching (criteria and handling policy); verify (fault injection, HIL, vehicle tests and self-test coverage).
Selection criteria are three questions: how severe is the failure? Can the vehicle stop safely after the failure (this decides Fail-Safe versus Fail-Operational)? Can this redundancy tier be traced to a safety goal (untraceable redundancy is cost, not safety)? Vehicle practice stacks tiers by goal: ASIL D steering often uses four tiers — dual power, dual-channel communication, dual controllers, dual-winding motors; central compute uses hot-standby dual machines with dual-homed backbones (see [[zonal-architecture]]).

#### Key metrics or failure modes
Four anchors: independence measurement (common-cause analysis — what backup and main share), takeover time (main failure to backup active), disagreement-detection sensitivity (how fast master-backup mismatch is found), and idle management of redundant resources (standby power, see [[power-budget]]). "Independence" must land as "different code, different verification paths".
Failure scenes list as: pseudo-redundancy (master and backup sharing a software defect), common-cause breach (two controllers in one box, one connector or one supply path), silent failure (backup never self-tested, found dead only when needed), bumpy switchover (states unsynced, torque or position jolt at the instant), voting deadlock (two channels disagree with no arbitration, forcing a safe stop). Master-backup identical faults are the detection blind spot: the same specification defect or calibration curve makes both outputs agree, and only different-principle redundancy or a third channel covers it.

#### When not to use it
Functions whose risk does not match cost (light failure consequences) — redundancy is an expensive safety investment; skip it when the ASIL analysis (see [[asil-functional-safety]]) does not demand it.
Restraint also applies in several cases: do not adopt it when verification capability is insufficient (unverifiable equals trading hardware risk for design-defect risk); do not use redundancy to hide architecture problems (function in the wrong place, a single point not eliminated — stacking redundancy just hides the single point); do not adopt it when the budget cannot bear it (redundancy is a long-term BOM, weight and quiescent-current cost); do not force it when the failure source is out of scope (total 12 V supply loss, one software specification defect — one more copy does not solve it).

#### Boundary and adjacent content
This card covers system-level redundancy: forms, independence, takeover and detection, and selection criteria. Goal semantics belong to [[fail-operational]]; the functional-safety argument to [[asil-functional-safety]]; detection and response mechanics to [[safety-mechanisms]]; on-chip redundancy (lockstep, ECC) to [[chip-level-safety]]; power distribution and grounding to [[power-distribution]] and [[grounding-design]]; communication topology and protocols to [[network-topology-design]] and [[invehicle-network-overview]]; domain-centralized and zonal architecture preconditions to [[domain-centralized-arch]] and [[zonal-architecture]]; the power cost to [[power-budget]]; failure-analysis tools to [[fmea-fta]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Redundancy's three iron rules: independence (no shared failure sources), takeover capability (backup sufficient and timely), disagreement detection (mismatches found); tiers of power/communication/compute/execution, with pseudo-redundancy (shared software defects) as the big pitfall">
  <text x="217.8" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Redundancy: independent, takeover-capable, disagreement-detectable</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">① independence</text>
    <text font-size="12" x="79.2" y="82" text-anchor="middle">no shared failure source</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">② takeover</text>
    <text font-size="12" x="199" y="96" text-anchor="middle">backup sufficient · timely</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">③ disagreement</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">mismatch found</text>
  </g>
  <rect x="60" y="110" width="280" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="126" font-size="12" fill="var(--text-2)" text-anchor="middle">tier mix: power · communication · compute · execution</text>
  <text x="200" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">chosen per function need, not all stacked</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="178.2" y="177" text-anchor="middle">the pit: pseudo-redundancy (one defect, both channels)</text>
    <rect x="214" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="248.2" y="163" text-anchor="middle">independence = different code and verification</text>
  </g>
  <text x="200" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">redundancy is costly — build it when ASIL analysis demands</text>
</svg>
```

### 一句话
Redundancy's three iron rules — independent, takeover-capable, disagreement-detectable; "the same code run twice" is the pseudo-redundancy pit. Redundancy buys "still usable after a failure" and covers random hardware failures; systematic failures need diversity, not more copies.

### 使用场景
**什么时候用**
- Redundancy-tier planning for high-safety functions (steering/braking/central compute)
- Common-cause analysis (what backup and main share)
- Central-compute redundancy for zonal architecture
- Takeover-time budget and switch strategy for fail-operational functions
- Standby power and post-switch margin accounting

**什么时候不用**
- Risk-mismatched functions — cost waste
- Substituting "install two" for independence analysis — pseudo-redundancy
- Teams without verification capability or fault injection
- Single points not eliminated, redundancy used to hide architecture problems
- Light failure consequences, safe stop available — Fail-Safe is simpler

### 主线位置
当前: 5
标题: Vehicle architecture chain: function to vehicle
说明: Redundancy is evolution assurance's hardware basis

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Redundancy versus degradation**：redundancy is "backup takes over" (function intact); degradation is "function shrinks to survive" (see [[fail-operational]]) — two paths, often combined.
- vs **Hardware redundancy versus software diversity**：hardware doubles guard hardware failures; software diversity (different code) guards common software defects — both must be independent to be real.
- vs **Disagreement detection versus diagnostics**：disagreement detection is "real-time master-backup comparison" (a safety mechanism); diagnostics are "fault records reported" (the maintenance face, see [[uds-diagnostics]]) — different speeds and purposes.
- vs **Redundancy versus fault tolerance**：fault tolerance is the umbrella for "the system tolerates faults" (redundancy, degradation, correction and recovery are all means); redundancy is only the "duplicated resources" branch — do not take fault tolerance as a mandate for two copies.

### 选择题
A dual-controller redundancy scheme has "two chips running the same code"; review questions its validity. The core of the question?
- A. Wasted chip compute
- B. Software common-cause failure — the same defect pierces both channels; pseudo-redundancy; independence demands code diversity or at least differentiated verification
- C. Excessive cost
- D. Communication latency
答案: B
解析: Redundancy's first iron rule is "independence" — the same code means the same defect pierces both copies; true redundancy needs software diversity (or differentiated verification), otherwise it is an expensive single point.

### 接下来学什么
- [[fail-operational]] —— the goal semantics redundancy serves
- [[safety-mechanisms]] —— the mechanism layer of detection and switching
- [[chip-level-safety]] —— the in-chip redundancy (lockstep) contrast
- [[asil-functional-safety]] —— the upstream argument for redundancy demands
- [[zonal-architecture]] —— the architecture precondition for central redundancy

### 来源
- Fault-tolerant computing architecture textbook (name reference)
- High-safety redundant system case collections (name reference)
