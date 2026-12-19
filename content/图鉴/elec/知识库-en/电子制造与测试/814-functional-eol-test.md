## 814. Functional & EOL Test

- id: `functional-eol-test`
- 主题: `t8`

### 你可能会说

> Parts are right and the solder joints look good — who verifies that the unit "actually works"?

### 是什么
Functional test and end-of-line test (EOL — applying near-real-workload excitation to an assembled controller to verify whole-unit function, communication and output behavior: the last electrical gate before shipment) is the final electrical checkpoint before delivery. It exists because component-level and net-level correctness do not add up to correct unit behavior: a wrong software flash, a poorly seated connector, a system-level timing problem — only making the whole board run "as if in the car" will surface them. It is also where software, calibration and configuration are first checked at the level of the complete unit.

### 别名
EOL test、Unit functional test、End-of-line test、Final test、Factory functional check

### 正文分点
#### Principle
Three escalating layers: interface simulation (the bench supplies simulated power, sensor signals and bus peers so the controller "believes" it is installed in the vehicle) → excitation injection (the sequence feeds inputs: voltage steps, CAN frames, analog sweeps) → behavior judgment (outputs compared with expectations: actuator drive waveforms, bus responses, diagnostic replies). A typical sequence covers: supply-range scans (under-/over-voltage behavior), full CAN frame verification, diagnostic protocol responses (UDS, see [[uds-diagnostics]]), actuator output waveforms, and software/calibration version checks. The pass criterion is a "behavior table", not a "parameter table".

Why the upstream gates cannot replace it: AOI and X-ray only prove "the joint is right", ICT only proves "the part is right and the net is connected" — both leave software out of the verdict; but unit behavior is software, hardware and assembly superimposed. A wrong flash, a misplaced connector, an integration issue that appears only at a particular timing — all of these become visible only when the unit is powered and runs through a sequence. That is the essential division of labor between functional test and every gate before it.

Most line EOL is open-loop verdict-making: the bench applies a fixed sequence, measures each output once and compares it with the expectation, without any real-time closed loop to the unit under test — cycle time and fixtures do not allow long closed loops. Closed loop appears only in a few necessary cases (a motor controller with a motor emulator to watch current-loop response, a thermal controller with an actuator model), at the cost of more expensive equipment and longer cycle time.

#### What It Does
Unit-level interception at shipment (the last gate for software, hardware and assembly issues), version and configuration verification (wrong software or calibration flashes — a high-frequency line error), and tiering against vehicle HIL (line EOL is the simplified version covering core functions; HIL is the deep version, see [[hil-testing]]).

#### Building the Mock-Vehicle Bench
The bench is "a few simulations plus a fixture": power simulation, load simulation, signal simulation and bus simulation, plus the fixture and harness that connect the unit under test, surrounded by measurement instruments. The first principle is "interfaces like the real vehicle" — connector types, harness routing, grounding, bus levels and termination resistors must all match the vehicle, otherwise passing on the bench does not mean passing in the car.

Power simulation uses a programmable supply or battery emulator for under-/over-voltage, power-up/down sequencing and quiescent sleep current; the battery emulator's internal resistance is set so that bus voltage droop under high current approaches the real vehicle. Load simulation depends on output type: relays and solenoid valves use real loads or equivalent resistors; motor outputs use a motor emulator or electronic load. Signal simulation uses a relay matrix or sensor simulation card to provide fixed resistance, voltage or frequency; on the bus side an interface card plus residual-bus simulation impersonates the peer ECUs, sending frames and running network management ([[network-management]]) so the unit "believes" the vehicle network is online. The fixture is the hidden cost centre of line EOL and the first source of false calls — probe-bed and mating-connector cleanliness, stroke and contact-pressure checks must be part of daily maintenance.

#### Test Sequence and Verdicts
Typical order: power-up initialization (supply ramp, reset, wake-up) → communication setup and network management (nodes online, frame periods, bus load) → version and configuration readout (software version, calibration ID, configuration word, serial number) → diagnostic session and security access → per-item excitation and output measurement → boundary and fault conditions (under-/over-voltage, open/short simulation) → power-down and sleep current → write the test record. The order matters: confirm communication before testing functions, otherwise one communication fault turns the next dozens of items red — wasting time and misleading the attribution.

Verdict thresholds must match measurement capability: repeat the same item several times; large scatter means the measurement system itself is unstable (fixture contact, cabling, interference), and tightening the limits then only multiplies false failures. The way to do it is to quantify measurement-system variation first (repeatability-and-reproducibility thinking) and then set limits and guard bands — too tight yields false failures, too loose yields escapes, both are cost; timeouts are verdicts too, and a reply that does not arrive within the window counts as a failure.

#### Key Metrics or Failure Modes
Four anchors: use-case coverage (are the critical functions and boundary conditions covered — insufficient coverage means shipping blind), cycle time (the line's pace constrains EOL — it must finish within line speed), verdict stability (occasional failures from environmental interference — retest policy), and version error-proofing (test program coupled to the product software version — testing the wrong version is testing nothing). A typical failure scene: "all boards of one configuration pass, yet the vehicle misbehaves" — the EOL bench never simulated that configuration's boundary condition (a coverage gap); add the use case. "EOL reports a software version mismatch" — the flash station flashed the wrong version and the error-proofing caught it.

Read the metrics to their definitions: coverage is counted against requirement items and the diagnostic service list, not against the number of test points — more points with no boundary conditions is still a gap; first-pass yield and retest pass rate must be read together — a low first-pass yield with a high retest pass rate usually means an unstable verdict or fixture contact, not bad boards; escape rate (the share exposed at the vehicle plant or in the field after release) is the ultimate quality metric. Cycle time is a hard constraint and a common quality compromise: line balancing gives EOL only so much time, and when test items grow someone wants to cut; the right way to cut is to drop low-value duplicate checks first — boundary conditions and version error-proofing must stay.

Version error-proofing must be a mechanism: read and compare software version, calibration ID and configuration word; MES binds the serial number to the version that should be installed and blocks any mismatch ([[traceability-mes]]); the test program's own version must also correspond to the software version under test, avoiding "testing new software with an old sequence".

#### Failure Criteria and Troubleshooting
Sort failures into four kinds: true failure (incoming material, assembly, soldering, software defect), false failure (fixture contact, instrument drift, over-tight limits, environmental interference), false pass (coverage gap, over-loose limits, failed measurement channel, program bypassed) and version mismatch. The most common on the line is false failure — it sends good boards to rework, piles up the rework area and masks real problems.

Troubleshooting follows a fixed three-step order: first rerun a known-good sample on the same bench — only when the sample passes and the unit under test fails should you suspect the board; if the sample fails too, fix the bench first. Then look at the distribution — failures clustered in one batch point to incoming material or process, random failures at one station point to fixture and program. Finally check the measurement chain — probes, adapter boards, cabling, instruments, swapping one segment at a time.

Failure criteria (release rules): if first-pass yield drops below its floor, the retest rate rises abnormally, or the same item fails repeatedly at one station, stop the line for review; any escape (passed on the line, exposed at the vehicle plant or in the field) requires going back to add use cases and re-checking the same batch in stock. Write the retest policy explicitly: how many retests are allowed, every retest must be recorded, and a retest pass must not overwrite the first-run result — first runs and retests are counted separately, otherwise you cannot see the true state of process and bench.

#### When Not to Use It
Component parameters and continuity — ICT territory; deep development-phase verification — HIL and vehicle trials; this card covers "the unit-behavior gate on the line".

#### Boundary: What This Card Covers
This card covers only "the unit-behavior gate on the line": how the sequence is ordered, how the bench is built, how verdicts are set, how failures are attributed. Component-level electrical parameters and continuity belong to [[ict-testing]]; appearance and solder joints to [[spi-aoi]] and [[xray-inspection]]; latent defects under time and stress to [[burn-in-ess]]; EMC type testing to [[emc-test-execution]]; deep development-phase verification to [[hil-testing]]; diagnostic protocol details to [[uds-diagnostics]]; test records and traceability to [[traceability-mes]]; rework of failed units and yield to [[yield-rework]]; new-product introduction and ramp-up to [[npi-ramp]].

One step earlier, incoming material and substrates ([[incoming-quality]], [[pcb-fabrication]]), placement and soldering ([[smt-assembly]]) and inspection/screening govern "is the material right, is it assembled right"; EOL is the first place where software and unit behavior are verified together. For the off-line safety items of high-voltage parts (insulation, withstand voltage, discharge, interlock), [[hv-safety-discharge]] is authoritative; this card only marks their place in the sequence.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three EOL layers: interface simulation (a mock-vehicle bench), excitation injection (voltage, CAN, analog sweeps), behavior judgment (outputs and diagnostic replies); coverage and version error-proofing flagged">
  <text x="200" y="16" font-size="12" fill="var(--text-2)" text-anchor="middle">EOL: run the controller "as if in the car"</text>
  <rect x="4" y="30" width="131" height="53" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="69.5" y="45" font-size="12" fill="var(--text-2)" text-anchor="middle">Interface sim</text>
  <text x="69.5" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">mock vehicle: supply</text>
  <text x="69.5" y="75" font-size="12" fill="var(--text-2)" text-anchor="middle">· sensors · bus</text>
  <rect x="144" y="30" width="118" height="53" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="203" y="45" font-size="12" fill="var(--text-2)" text-anchor="middle">Excitation</text>
  <text x="203" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">voltage steps</text>
  <text x="203" y="75" font-size="12" fill="var(--text-2)" text-anchor="middle">· frames · sweeps</text>
  <rect x="271" y="30" width="125" height="53" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="333.5" y="45" font-size="12" fill="var(--text-2)" text-anchor="middle">Verdict</text>
  <text x="333.5" y="60" font-size="12" fill="var(--text-2)" text-anchor="middle">waveforms ·</text>
  <text x="333.5" y="75" font-size="12" fill="var(--text-2)" text-anchor="middle">diagnostic replies</text>
  <path d="M 135 56 h 9 M 262 56 h 9" stroke="var(--gray-4)"/>
  <rect x="4" y="91" width="194" height="53" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="101" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">Covers: under/over-voltage</text>
  <text x="101" y="121" font-size="12" fill="var(--text-2)" text-anchor="middle">behavior</text>
  <text x="101" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">full CAN frames · UDS replies</text>
  <rect x="202" y="91" width="190" height="53" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="297" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">Version lock:</text>
  <text x="297" y="121" font-size="12" fill="var(--text-2)" text-anchor="middle">software/calibration</text>
  <text x="297" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">wrong flash = pointless test</text>
  <rect x="4" y="152" width="392" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="172" font-size="12" fill="var(--text-2)" text-anchor="middle">Pass criteria are behavior tables, not parameter tables</text>
  <text x="200" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">coverage-gap case: a boundary the bench</text>
  <text x="200" y="215" font-size="12" fill="var(--text-2)" text-anchor="middle">never simulated surfaces in the car</text>
</svg>
```

### 一句话
EOL verifies unit behavior with "a mock-vehicle bench plus an excitation sequence" — component-level correctness is not unit-level correctness; version error-proofing and use-case coverage are the gate's two lifelines.

### 使用场景
**什么时候用**
- EOL use-case development and coverage review for a new controller
- Governing coverage gaps behind "all pass on the line, misbehave in the car"
- Line-side error-proofing of software versions and calibration configurations
- Changeover and test-program version management when several products share a line
- Fixing benches and verdicts when EOL false calls and retest rates are high
- Sequencing the off-line safety items (insulation, discharge, interlock) of high-voltage controllers

**什么时候不用**
- Component parameters and continuity — ICT
- Deep development-phase scenario verification — HIL and vehicle trials
- Burn-in screening — burn-in and stress screening
- EMC type testing — EMC test execution
- Board appearance and hidden solder joints — AOI and X-ray

### 主线位置
当前: 4
标题: Electronics manufacturing chain: bare board to delivery
说明: EOL is the line's main gate in "system verification"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **EOL versus HIL**：EOL "simplified line bench, second-level cycle, core functions", HIL "deep simulation, hours, full scenario regression" — the production gate versus the development verifier.
- vs **Functional versus ICT**：functional "unit behavior", ICT "component parameters" — complementary layers, one catching assembly and software, the other parts.
- vs **Behavior table versus parameter table**：functional judges "is the response right" (behavior), ICT measures "is the value in range" (parameters) — different verdict logic.
- vs **False failure versus true failure**：false failures come from the bench (fixture contact, over-tight limits, interference), true failures from the product — treating a false failure as a bad board sends good boards into rework.

### 选择题
A controller "passes EOL completely yet misbehaves in one vehicle condition". The soundest improvement?
- A. Tighten ICT thresholds
- B. Audit EOL use-case coverage — add the boundary condition exposed in the vehicle to the EOL sequence (does the bench interface simulation cover that input?)
- C. Lengthen burn-in
- D. Replace everything with manual review
答案: B
解析: "EOL all-pass but vehicle misbehavior" is the textbook coverage gap — the failing condition was never excited on the bench; the fix is adding use cases, not pressing on component level (A) or time (C).

### 接下来学什么
- [[hil-testing]] —— the deep development verifier
- [[ict-testing]] —— the component-parameter gate one layer below
- [[uds-diagnostics]] —— the diagnostic replies inside EOL sequences
- [[burn-in-ess]] —— burn-in and stress screening upstream on the line
- [[traceability-mes]] —— test records and serial-number traceability
- [[npi-ramp]] —— building EOL during new-product introduction

### 来源
- Automotive EOL testing practice guide (name reference)
- EOL test system design textbook (name reference)
