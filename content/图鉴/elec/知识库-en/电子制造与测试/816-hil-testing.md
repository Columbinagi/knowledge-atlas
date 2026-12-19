## 816. Hardware-in-the-Loop (HIL)

- id: `hil-testing`
- 主题: `t8`

### 你可能会说

> The controller is still in development and no vehicle exists — how can we test it early?

### 是什么
Hardware-in-the-loop (a real controller plus a virtual vehicle — a real-time simulator running vehicle models, closed-loop through real electrical interfaces with the unit under test) is the workhorse deep-verification bench of development. It exists because dangerous or rare conditions (ESP intervention, battery over-temperature, sensor failure) cannot be tried on real cars, while "the unit is real, the vehicle is simulated" is both safe and repeatable.

### 别名
HIL bench、Hardware-in-the-loop simulation、Real-time simulation testing、Closed-loop bench、Hardware-in-the-loop testing

### 正文分点
#### Principle
Three closed-loop elements: a real-time vehicle model (dynamics, battery, motor, actuator models computing per physics in real time — the "simulated car") → signal interfaces (real harness-level connections: the model emits simulated sensor signals and receives controller outputs through IO boards — the controller cannot tell real from simulated) → closed-loop feedback (controller outputs feed the model, which responds per physics — a millisecond-class real-time loop between "controller" and "simulated car"). The test asset is the use-case library: fault injection (open wires, drifting signals), extreme conditions (full-load climbs), boundary timing — all scripted and regressive.

From the controller's side, HIL does something plain: it delivers the signals the controller expects to receive, on time, and picks up the drive signals it sends out. The controller samples the pedal voltage, so the bench's IO board outputs the corresponding voltage; the controller outputs a drive PWM, so the bench captures the duty cycle and converts it into a torque in the model. As long as ranges, input impedance and update rates line up, the controller cannot tell a real sensor from an IO board — that is what 'real harness-level' means: connectors and pins must also survive the controller's own diagnostic logic.

The loop also needs all three on one timeline: the model computes a step, the IO updates once, the controller samples once, and the result comes back for the next round. But the bench adds latency (compute plus IO conversion): irrelevant for slow processes such as body or thermal management, but for fast loops such as current control or motor control it eats phase margin and shows up as the artefact 'oscillates on the bench, not on the vehicle'. So first ask whether the bench's time base and latency are good enough for that control loop.

#### Model fidelity: where it comes from
The model is HIL's foundation. By how much is known, models split into three kinds: white-box (equations and parameters both known, such as the motor voltage equation or inverter switching), grey-box (structure known, parameters identified from measurements, such as a battery equivalent circuit), and black-box (only the input-output relation fitted, such as a lookup-table tyre model). Simplified models suffice to verify functional logic; only extreme conditions and performance boundaries justify high-fidelity models — and the more complex the model, the tighter the real-time compute budget.

Model parameters are identified from tests: battery internal resistance and RC time constants from pulse charge-discharge fitting, motor inductance and flux linkage from locked-rotor, no-load and temperature-rise tests, vehicle drag and rolling resistance from coast-down tests. After identification comes model validation: compare model outputs with measured vehicle data in the same operating point, and go back to structure or missing effects wherever the deviation is large. Fidelity is also multi-dimensional: steady-state accuracy, transient response, nonlinear region, coupling degree, and post-fault behaviour — the last one is special, because once a fault is injected, what the controller's diagnostics see is exactly the electrical behaviour the model acts out.

#### Real-time behaviour and step size
Real time in HIL is a hard constraint, not 'running fast': every step must finish within one step of wall-clock time, otherwise the simulation timeline and real time drift apart. On an overrun the bench does not just run a bit slower — it produces untrustworthy results, because the controller's world no longer matches the clock and the closed loop loses physical meaning. What counts is worst-case execution time, not the average.

Step size is tiered by how fast the physics moves: slow processes such as vehicle dynamics or thermal management typically use milliseconds; fast electrical quantities such as motor or inverter states are usually pushed to the tens-of-microseconds range; to reproduce PWM switching, that part often goes into an FPGA and the step drops below a microsecond (all typical magnitudes, depending on model and hardware). One bench commonly uses a multi-rate structure: slow models at a large step, fast models at a small step, exchanging interface variables on a fixed cadence. When compute is short, first reduce model complexity, then split the model (multi-core, fast/slow partitions, electrical parts to FPGA), and only then buy more hardware.

#### Signal interfaces and fault injection
To fool the controller, the bench needs a full IO set: analogue inputs and outputs (voltage, current and resistance simulation — for resistance-type sensors such as temperature sensors the bench emulates the resistance with programmable resistors), digital inputs and outputs, PWM capture and output, and bus interfaces such as CAN, CAN FD and LIN. Every link in the signal chain has error: DAC resolution and range, gain and offset calibration, and whether the output impedance matches the controller's input impedance — the typical symptom of a mismatch is a systematic offset in the reading, which may just cross a diagnostic threshold. The controller under test is also not the only node in the network: messages from the other ECUs must be played by the bench per the communication matrix. That is rest-bus simulation; miss one node and the controller reports a pile of communication-timeout trouble codes.

Fault injection is layered by injection point: signal level (open circuit, short to supply, short to ground, series resistance for bad contact, signal drift, sticking, noise), bus level (messages stopped, error frames, cycle jitter, out-of-range signal values), power level (under-voltage, over-voltage, drop-outs, reverse polarity), and actuator level (load open or short, sticking, stall). The same fault injected at the controller connector and at the sensor gives different observations — the former breaks the wiring too, the latter only the sensor body; the test specification must state the injection point, otherwise the same case yields different results from different people.

Fault injection is above all about shape: real sensor failures are mostly gradual — contact resistance creeping up, zero drifting slowly; the easiest thing for a bench is a hard break or a step change. If diagnostic thresholds are calibrated against hard breaks, the vehicle may fail to detect gradual failures, or conversely report normal fluctuation as a fault. The steadier practice is a fault-shape library: collect failure shapes seen in field failure analysis into reproducible injection sequences, and design cases by shape rather than only by open and short.

#### What it does
Safe verification of dangerous conditions (full-spectrum failure scenarios), automated regression (software revision lands, hundreds of cases run overnight), tiering with EOL (HIL is deep development testing, EOL is fast line screening, see [[functional-eol-test]]), and integration verification ahead of the vehicle (the controller completes major scenarios on the bench before any prototype exists).

In more detail it also does: diagnostic strategy validation (trouble-code set, heal, aging and clear logic), multi-controller integration (talking over the real network topology, checking interaction timing and degradation), supplier software acceptance, and calibration front-loading (rough basic calibration on the bench to save vehicle time). Together with SIL and the vehicle it forms a three-stage chain: SIL runs algorithms, cheap and high-volume; HIL adds real hardware and real-time constraints; the vehicle gives final confirmation — none replaces another.

#### Key metrics or failure modes
Four anchors: model fidelity (an unrealistic model — pass on the bench, fail in the car; the model is HIL's foundation), real-time compliance (step overrun collapses the simulation — heavy models need simplification or more compute), use-case coverage (completeness of fault scenarios — "tested" is not "tested fully"), and interface consistency (bench harness differing from the vehicle's — interface distortion distorts results). Typical failure scene: "HIL passes, the vehicle misbehaves" — commonly insufficient model fidelity (a physical effect unmodeled) or bench-vehicle interface differences. "Simulation overrun" — model complexity beyond real-time compute; degrade or split models.

Failure scenes sort by where the wrong conclusion comes from: false pass (bench passes, vehicle fails) mostly means missing model effects, unrealistic injection shapes, too-wide tolerances or cases that miss real conditions; false fail (bench fails, vehicle is fine) mostly means bench problems — incomplete rest-bus, poor supply and grounding, IO crosstalk or calibration drift; result drift should first check bench state, then software version and case baseline. Triage the bench before the unit: measure signals at the breakout box first, do not dive straight into controller code.

#### When not to use it
Final confirmation must be on the vehicle (however deep, HIL is still a model); component-level manufacturing defects — HIL assumes healthy hardware; manufacturing gates live at EOL/ICT; this card covers "development-phase closed-loop verification".

Specifically, five situations should not expect HIL: subjective evaluation (driveability, brake pedal feel, NVH); real electromagnetic fields (EMC emissions and immunity); real environmental stress (temperature-humidity, vibration, salt spray); real thermal and mechanical coupling (thermal management, fatigue); and drawing conclusions before the model is calibrated.

#### Boundary
Scope: this card covers only development-phase HIL — principle, model and real time, signal interfaces and fault injection, bench and cases. Line functional and end-of-line testing belong to [[functional-eol-test]], in-circuit test to [[ict-testing]]; physical EMC testing to [[emc-test-execution]]; burn-in and stress screening to [[burn-in-ess]]; the overall V-model framework to [[v-model]]; buses and the communication matrix to [[can-bus]], [[can-fd]] and [[dbc-signal-matrix]]; diagnostic protocols to [[uds-diagnostics]]; calibration interfaces to [[xcp-calibration]]; reliability testing to [[reliability-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="HIL closed loop: a real controller and a real-time simulated vehicle run closed through real harness IO; model fidelity and real-time compliance flagged as the two foundations">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">HIL: a real controller plus a simulated car, closed-loop</text>
  <rect x="36" y="52" width="140" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="106" y="76" font-size="12" fill="var(--text-2)" text-anchor="middle">Real controller</text>
  <text x="106" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">real hardware + real software</text>
  <rect x="224" y="52" width="140" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="294" y="76" font-size="12" fill="var(--text-2)" text-anchor="middle">Real-time vehicle model</text>
  <text x="302" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">dynamics · battery · actuators</text>
  <path d="M 176 70 h 48" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 224 100 h -48" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="200" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">real harness IO</text>
  <text x="200" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">millisecond closed loop</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="132" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="150" text-anchor="middle">Model fidelity = foundation</text>
    <text font-size="12" x="114" y="166" text-anchor="middle">unrealistic → distorted tests</text>
    <rect x="206" y="132" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="298" y="150" text-anchor="middle">Real-time: overrun collapses</text>
    <text font-size="12" x="286" y="180" text-anchor="middle">complexity must match compute</text>
  </g>
  <rect x="34" y="186" width="332" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="254.1" y="203" font-size="12" fill="var(--text-2)" text-anchor="middle">fault injection + auto regression: dangerous cases safely, hundreds overnight</text>
</svg>
```

### 一句话
HIL runs the real controller closed-loop on a "simulated car" — dangerous cases tested safely and revisions regressed overnight; model fidelity and real-time compliance are the bench's foundations, and final confirmation still needs the vehicle.

### 使用场景
**什么时候用**
- Development-phase functional and fault-scenario verification of controllers
- Automated regression across software revisions
- Early integration before the full vehicle
- Diagnostic strategy and trouble-code behaviour validation
- Supplier controller software acceptance

**什么时候不用**
- Manufacturing-quality interception — EOL/ICT territory
- Final calibration and vehicle confirmation — real-vehicle trials
- EMC emissions and immunity — a real electromagnetic environment is needed
- Temperature-humidity, vibration, salt spray — reliability-testing territory
- Subjective evaluation (driveability, NVH, brake pedal feel) — vehicle only

### 主线位置
当前: 4
标题: Electronics manufacturing chain: bare board to delivery
说明: HIL is the development-phase deep bench in "system verification"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **HIL versus EOL**：HIL "development, deep use-cases, design problems", EOL "line, fast cycles, manufacturing problems" — the same controller in two life stages.
- vs **HIL versus SIL**：HIL "real hardware in the loop", SIL "pure software simulation in the loop (models on a computer)" — real versus simulated hardware, HIL closer to the vehicle.
- vs **Model fidelity versus use-case coverage**：fidelity decides "does the model resemble the car", coverage decides "are the scenarios complete" — two independent preconditions of a pass.

### 选择题
A controller passes hundreds of HIL cases, yet a sensor-failure scenario misbehaves during vehicle calibration. The likeliest root-cause direction?
- A. Bench compute shortage
- B. Injected fault shapes differing from the real failure (the model's simulation of that failure is distorted) — verify model fidelity and add injection cases shaped like the vehicle failure
- C. Low ICT coverage
- D. Poor wave hole fill
答案: B
解析: "HIL all-pass, vehicle misbehaves" typically traces to model fidelity or injection shapes mismatching the real failure — the simulated car "acts" the failure differently; manufacturing options (C/D) have no bearing on behavior anomalies.

### 接下来学什么
- [[functional-eol-test]] —— the lighter behavior gate on the line
- [[v-model]] —— the whole verification-level framework
- [[pcba-flow]] —— the position in the full flow
- [[emc-test-execution]] —— the other half of system verification: real electromagnetic fields

### 来源
- Hardware-in-the-loop technology textbook (name reference)
- Real-time simulation bench white paper (name reference)
