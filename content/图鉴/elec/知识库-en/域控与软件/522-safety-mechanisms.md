## 522. Safety Mechanisms

- id: `safety-mechanisms`
- 主题: `t5`

### 你可能会说

> The safety goal exists — by what means do we actually "hold off failures"?

### 是什么
Safety mechanisms (the concrete means of detecting faults, controlling failures, and maintaining or entering a safe state: monitoring, redundancy, watchdogs, degradation paths) are the execution layer of functional-safety goals. They exist because a goal saying "steering commands must not execute wrongly" needs an answer: a set of mechanisms continuously checking "whether everything now happening is normal", switching to a safe state on anomaly.

A safety goal only promises an outcome; mechanisms account for the process: they translate "nothing goes wrong" into "every known failure mode has someone watching it", and then into a testable, auditable evidence chain.

### 别名
Safety mechanisms、Fault detection and handling、Monitoring and redundancy system、Degradation design、Failure detection and response、Safe-state management

### 正文分点
#### Principle
The mechanism's three layers: detection (finding anomaly — range checks, sequence monitoring, plausibility checks, hardware comparison), control (acting on anomaly — cutting outputs, switching redundant channels, triggering degradation), maintenance (defining and holding the safe state — what "safe" means must be defined in advance). Software mechanisms (range and sequence checks — broad but slow, hosted in [[rte-swc]]) and hardware mechanisms (lockstep comparison, ECC — fast and independent, see [[chip-level-safety]]) complement into a net.

The causal chain can be put in one sentence: faults are random events — nobody can promise "no fault ever happens", only that "a fault is seen in time and has a plan". Detection, control and maintenance each correspond to a time window; if any window is breached, the mechanism has failed.

Detection is essentially comparing the monitored object against an independent reference: range checks against physical bounds, sequence monitoring against the program-flow script, plausibility checks against cross-corroboration of multiple signals, hardware comparison against a second implementation. Without an independent reference there is no judgement of "abnormal" — so the reference must not share a fault source with the monitored object.

#### Common mechanisms and their division of labor
By object of action, mechanisms fall into four classes. Monitoring finds: voltage and clock monitoring, watchdogs, program-flow monitoring, plausibility checks on inputs, communication timeout checks. Redundancy keeps a backup available: dual sensors, dual-channel actuators, dual power supplies, lockstep cores, majority voting. Self-test digs out hidden faults in advance: power-on self-test, periodic self-test, latent-fault testing. Degradation decides where to go after a failure: shutdown paths, enable lines, safety relays, minimum-risk strategies.

On the software side, three items land most often: data range and rate checks (a signal beyond its physical range or changing faster than physically possible is rejected), end-to-end protection (data ID plus rolling counter plus checksum, guarding against lost, repeated, out-of-order or altered frames), and program-flow monitoring (execution order and deadlines of critical tasks checked by an independent supervisor). Watchdogs split into internal and external: an internal one shares the main core's supply and clock, saving cost but raising common-cause risk; an external one has its own clock and chip and can still reset the core when it runs away. Redundancy's worst enemy is "fake redundancy": two channels from the same sensor, same power domain or same software library look dual but are a single point; common-cause failure is countered by physical isolation and implementation diversity.

#### What it does
Turns "failure" from catastrophe into a manageable event: fault occurs → mechanism detects → predefined safe state entered (degraded running, limited function, safe stop) → report and record. L3 automated driving's "minimum risk maneuver" (MRM — bringing the car to a safe stop) is the system-level safety mechanism's summit (industry evolution as of 2026).

#### Degradation paths and safe states
A safe state is not "cut everything off". In the vehicle context it is graded by scenario: function degradation (power or speed limited) → partial loss but controllable (steering assist gone, wheel heavier but still steerable) → minimum risk maneuver (MRM, pulling over to a safe stop; industry evolution as of 2026) → full shutdown (power off, HV de-energized). Which grade applies depends on where the vehicle is at that moment — cutting power at highway speed is more dangerous than driving on degraded, which is exactly why fail-operational design exists (see [[fail-operational]]).

Defining a safe state means answering three questions: is the vehicle still controllable in this state? Are the consequences for driver and passengers acceptable? Is the transition into the safe state itself safe — hard deceleration, sudden loss of assist, late warnings all create new risks. The reaction chain is detect → debounce confirmation → fault management → reaction execution → recovery strategy → logging; too short a debounce is fooled by noise, too long eats the time budget.

#### Key metrics or failure modes
Four anchors: diagnostic coverage (what fraction of target faults is detected — matching the ASIL demand), fault reaction time (detect-to-act latency — must complete before harm), completeness of the safe-state definition (is the "safe state" actually safe), and the mechanisms' common-cause failure (monitor and monitored sharing fault sources). Typical failure scene: loopholes in the safe-state definition — "the degraded mode itself is unsafe"; defining and verifying safe states is design review's deep water.

The four anchors only help if they land on numbers: coverage answers "what fraction of target faults is detected", reaction time answers "how long from occurrence to action", safe-state completeness answers "does the plan cover every operating scenario", common cause answers "can monitor and monitored fail together". When reviewing a mechanism concept, first demand that every safety goal map to a concrete mechanism, then that every mechanism supply coverage and reaction-time evidence — "monitoring added" without numbers is not evidence.

One more pair must be traded off explicitly: the more sensitive the detection, the more false alarms, and a false degradation or phantom braking is itself a safety event. Thresholds, debounce and confirmation logic must be calibrated against noise distributions and real scenarios; safety and availability cannot be waved through by "the more conservative the better".

#### Time budget: how to split the FTTI
The fault tolerant time interval (FTTI) is the maximum window from fault occurrence to possible harm; the mechanism must complete detection, confirmation, reaction and safe-state entry within it. Split it: detection delay (sampling or comparison period, watchdog window length), confirmation delay (debounce counts), reaction delay (actuator response, relay action, hydraulic or pneumatic build-up), safe-state settling time. The four must sum to less than the FTTI, with margin left over — a common practice is to design the target to use only about half the window.

This explains why hardware mechanisms are irreplaceable: the shortest reaction time of software monitoring is set by the task period, typically milliseconds to tens of milliseconds; hardware comparison is clock cycles to microseconds; actuator and vehicle-level actions are tens to hundreds of milliseconds (all typical magnitudes; exact values per the project's safety analysis).

#### Verification and self-test
Installed does not mean effective. Four verification families: fault injection (injecting bit flips, open lines, delays or wrong data in hardware, software or the bus, and checking that the mechanism detects and enters the safe state as specified), back-to-back testing (step-by-step comparison of a reference model against the implementation), boundary and abnormal-scenario testing, and coverage verification of power-on and periodic self-tests.

Mechanisms also suffer latent faults: silent in normal operation, discovered only on the day the main function fails that the mechanism is broken too. Hence periodic self-test — ECC scrubbing, watchdog self-test, periodic tests of the safety path (error pin, shutdown path, enable line). Production verifies the safety path at end-of-line; in the field it relies on diagnostic monitoring; after an OTA the mechanism configuration must be confirmed unaltered — configuration data needs checksum protection as well.

#### How to select and tailor
Mechanism selection runs backwards from the safety goal, in this order, never the reverse: safety goal → safe state → FTTI → failure-mode list (FMEA and fault tree, see [[fmea-fta]]) → assign a mechanism to each failure mode → compute diagnostic coverage and residual risk → verify. Starting from mechanisms and looking for goals yields a showy set that misses coverage.

Three selection principles: independence first (no shared supply, clock, software or sensor with the monitored object), layering (hardware catches fast, software catches broad, system catches the fallback), and failure-testability (every mechanism can prove it is alive). Consider marginal value too: covering the same failure mode with three mechanisms raises coverage little while cost grows linearly — what is usually missing is an uncovered failure mode, not another mechanism; tailoring draws on ASIL, FMEA severity and availability targets (see [[asil-functional-safety]]).

#### When not to use it
Stacking mechanisms is not "more is better" — each carries cost and false-alarm rate; combinations are tailored per ASIL requirements and fault analysis (FMEA, see [[fmea-fta]]), coverage targets being enough.

#### Boundary
This card covers only the general principles of safety mechanisms, the mechanism inventory and division of labor, degradation and safe states, the time budget, and verification and tailoring. Safety-level determination and hazard analysis belong to [[asil-functional-safety]]; on-chip mechanisms (lockstep, ECC, safety island) to [[chip-level-safety]]; system-level redundancy architecture to [[redundancy-architecture]]; fail-operational architecture to [[fail-operational]]; failure analysis methods to [[fmea-fta]]; software components and RTE hosting to [[rte-swc]]; and cybersecurity mechanisms to [[automotive-cybersecurity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-layer safety mechanism: detection (range/sequence/hardware comparison) → control (cut/switch/degrade) → maintain the predefined safe state; software mechanisms broad but slow, hardware fast and independent, safe-state definition flagged as deep water">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Safety mechanisms: detect → control → hold the safe state</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="44" width="110" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="81" y="62" text-anchor="middle">detect</text>
    <text font-size="12" x="85.8" y="78" text-anchor="middle">range · sequence · compare</text>
    <rect x="146" y="44" width="110" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="201" y="62" text-anchor="middle">control</text>
    <text font-size="12" x="201" y="92" text-anchor="middle">cut · switch · degrade</text>
    <rect x="266" y="44" width="110" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="321" y="62" text-anchor="middle">maintain</text>
    <text font-size="12" x="321" y="78" text-anchor="middle">predefined safe state</text>
  </g>
  <path d="M 136 67 h 10 M 256 67 h 10" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="106" width="160" height="36" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="110" y="122" text-anchor="middle">software-layer mechanisms</text>
    <text font-size="12" x="110" y="136" text-anchor="middle">broad coverage · slower</text>
    <rect x="210" y="106" width="160" height="36" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="290" y="122" text-anchor="middle">hardware-layer mechanisms</text>
    <text font-size="12" x="290" y="136" text-anchor="middle">fast · independent channel</text>
  </g>
  <text x="260.7" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">four anchors: coverage · reaction time · safe-state completeness · common cause</text>
  <text x="257.4" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">deep water: "is the degraded mode itself safe?" — safe states must be verified</text>
</svg>
```

### 一句话
Safety mechanisms turn failure from catastrophe into a manageable event via "detect → control → hold the safe state" — software broad but slow, hardware fast and independent, and the safe state itself must be verified.

### 使用场景
**什么时候用**
- Mapping safety goals to mechanisms
- Defining degradation paths and minimum-risk maneuvers
- Reviewing mechanism coverage and reaction time
- Designing the verification plan for safety mechanisms: fault injection, periodic self-test, safety-path testing

**什么时候不用**
- Unordered mechanism stacking — tailor per ASIL and FMEA
- Treating "mechanisms added" as "safe" — coverage and verification count
- Chip-internal mechanism implementation — see the chip-level safety mechanisms card
- How to build the system redundancy topology — see the redundancy architecture card

### 主线位置
当前: 5
标题: Vehicle software stack: hardware to service
说明: Safety mechanisms are the safety-and-security stage's execution layer

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Safety goals versus mechanisms**：goals state "what to prevent"; mechanisms answer "how" — goals first, mechanisms follow (see [[asil-functional-safety]]).
- vs **Safety mechanisms versus redundancy**：redundancy is one mechanism (backup channels); mechanisms also include monitoring, checks, degradation — redundancy is a means, not the whole.
- vs **Degradation versus failure**：degradation is "prepared failure" (entering a safe state); failure is "unprepared loss" — the mechanisms' whole purpose is creating the former.
- vs **Monitoring versus self-test**：monitoring keeps watching signals in operation (it watches others); self-test actively applies stimuli to prove the mechanism itself is alive (it watches itself) — you need both, and missing one leaves a blind spot.

### 选择题
A degraded mode leaves "steering assist gone, wheel heavier but controllable"; review questions "whether this degraded state itself is safe". The correct response path?
- A. Accept directly — "it can be driven"
- B. Verify the safe state itself: confirm the heavier wheel is controllable for the target driver population, and verify the completeness of degradation triggering
- C. Just add more monitoring mechanisms
- D. Remove the degradation feature
答案: B
解析: A safe state's definition must be verified — "controllable" is a testable proposition (torque level, driver workload, trigger coverage); "it can be driven" is not an argument, and safe-state verification is functional-safety audit's deep water.

### 接下来学什么
- [[asil-functional-safety]] —— the framework above the mechanisms
- [[fail-operational]] —— the architecture-level degradation design
- [[fmea-fta]] —— the analysis method for mechanism combinations
- [[chip-level-safety]] —— hardware mechanisms on the chip side

### 来源
- ISO 26262 relevant parts (mechanism and verification requirements, name reference)
- Safety mechanism design guide (name reference)
