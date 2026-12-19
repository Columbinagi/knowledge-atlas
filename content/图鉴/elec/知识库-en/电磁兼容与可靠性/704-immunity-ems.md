## 704. EMS Immunity

- id: `immunity-ems`
- 主题: `t7`

### 你可能会说

> The wiper motor kicks in and the gauge needle jitters — how is "withstanding disturbance" verified?

### 是什么
EMS immunity (the ability of equipment to maintain normal function under specified electromagnetic disturbance) is EMC's "inward face", the mirror image of "outward" emissions (EMI). It exists because disturbance is everywhere in the vehicle (harmonics of its own switching devices, transients from motors and relays, RF fields from outside broadcast and communication); every module must "keep functioning, or degrade safely, under disturbance"; immunity is verified by standardized tests whose criteria tie to function classes, and it is an admission gate for a module to go on the vehicle.

### 别名
Immunity、EMS、Immunity testing、Disturbance withstand、Electromagnetic susceptibility

### 正文分点
#### Principle
Immunity testing's three elements: the applied disturbance (type and level — radiated fields, conducted disturbance, transients, ESD each with their methods), the application port (power, signal, antenna ports tested separately), and the functional criterion (how much degradation is allowed during test — "normal / slight degradation / safe degradation / failure" graded criteria). The design target is the "sensitive path": sampling inputs, reset lines, reference voltages — disturbance coupled in causes false action (see port protection in [[esd-immunity]] and front-end hardening in [[signal-conditioning]]).

Immunity and emissions are two directions of the same physics: emissions measure "how much disturbance leaks out", immunity measures "how much function remains when disturbance comes in". Disturbance travels along "source — path — port — sensitive circuit": the source generates energy, the path (spatial radiation, harness antenna effect, ground potential differences) delivers it into the module, the port (power, signal, antenna, enclosure) receives it, and the sensitive circuit is pushed away from its operating point. Hardening is therefore layered: block at the port first, then keep the energy that does leak in from changing the decision.

Sensitive paths share a profile: "small signals, high impedance, decisions on level" — sampling inputs feed millivolt-level signals into an ADC, reset lines judge validity by threshold, reference voltages set the zero of the measurement chain, and clock and communication lines rely on edges for timing. Disturbance first raises the reference point of the whole chain as a common-mode voltage, then rectifies into a DC offset at port nonlinearities — showing up as "zero drift, jittering samples, false resets, dropped frames", synchronous with the disturbance event and recovering once it ends (mode discrimination in [[common-differential-mode]]).

#### What it does
Vehicle immunity certification (regulatory demand), immunity-margin design (headroom above test levels), and hardening of sensitive paths (filtering, routing, software-plausibility criteria). It is also a product-definition tool: which functions may degrade, by how much, and within what recovery time — write the criteria first, then let tests verify them.

#### Disturbance types and application ports
Radiated immunity uses an antenna to produce a specified field strength in an anechoic chamber, placing the module or the whole vehicle in the field: standard harness for component level, the vehicle's own harness for vehicle level. It exercises the path "spatial field → harness common-mode current → port", and the harness is the real protagonist (see [[emc-test-execution]]).

Conducted injection does not illuminate space; it injects disturbance current or voltage directly at the port: power ports via a coupling network, signal ports with an injection clamp around the harness. Common mode is the main exam — vehicle grounding is not an ideal zero potential; when both lines are raised together, a single-ended circuit takes the rise as signal, while a differential circuit resists through common-mode rejection ratio, leaving residue at the output when the ratio is insufficient (see [[common-differential-mode]]).

#### Test levels: component versus vehicle
Component-level testing comes first: module plus standard harness, specified load and grounding, run item by item on the bench — variables controlled, failures locatable, fixes iterated fast; vehicle-level testing is acceptance, with the real harness, real grounding, real antennas and operating conditions acting together. The two are "means" and "verdict": passing the bench does not mean passing the vehicle.

Bench-versus-vehicle differences come mainly in three places: harness length and routing (the harness is a receiving antenna — when its length approaches a fraction of the disturbance wavelength it resonates and coupling efficiency jumps), grounding impedance and return path (multiple ground points, strap length and corrosion change the common-mode loop, see [[grounding-design]]), and mounting orientation with nearby metal. Levels are further binned by mounting position and exposure: engine bay, cabin and luggage compartment face different magnitudes, and locations near high-current harnesses and motors get higher grades.

#### Layers of design hardening
Block at the port first: clamp and filter the power port, add common-mode rejection and current limiting at signal ports (see [[emi-filtering]]). Common mode and differential mode need different countermeasures — decide the mode before choosing parts; parasitic resonance and ground loops can turn the filter network into a new coupling channel.

Routing and shielding separate next: route sensitive and noisy lines apart, keep them orthogonal, twist pairs to cancel magnetic coupling, terminate shields 360° (a pigtail termination is as good as none at high frequency, see [[shielding-design]]); inside the board, control the ground plane and return paths (see [[pcb-layout-emc]]).

Devices and circuits aim for "numbness": choose input stages with wide common-mode range and hysteresis, add RC and a watchdog to reset lines, filter the reference separately and keep it away from digital return currents, put common-mode chokes and TVS at communication ports; in high-dv/dt power areas use isolation devices to separate the sensitive-side ground from the power-side ground (see [[isolated-supply]]).

Software is the backstop: repeated sampling, plausibility criteria (range, rate of change, redundancy comparison), CRC and timeout handling on communication (CRC = cyclic redundancy check, used to find bits altered in transit), and entry into safe degradation with a fault code. Software can only recognize and degrade — it cannot repair physical information already destroyed; after front-end saturation or a reset the data itself is gone, so it is the last line, not the main defense.

#### Key metrics or failure modes
Four anchors: test levels (immunity grade matching the mounting location), criterion grading (what counts as "still normal"), margin (passing with zero margin = production risk), and port coverage (power/signal/antenna all covered). Typical failure scene: "gauge needle jitters during radiated-immunity test" — disturbance couples via the harness into the sampling loop; treat with filtering and routing, not gauge replacement.

Margin comes from characterization testing: raise the level step by step, change dwell time, find the point where function starts to degrade — the gap from the specified level to that point is the margin. Margin is needed for batch spread, temperature and ageing drift, and routing changes from assembly and repair; the numbers are set by the project's reliability targets and written into the test specification.

Failure modes fall into four classes: hard damage (clamped devices burned out, ports broken down — mostly in transient and ESD items), soft failure (resets, dropped frames, flickering display, jittering samples — the most common, self-recovering after the event), performance degradation (accuracy outside the tolerance band while function remains), and false action (actuator movement disagreeing with the command — the heaviest consequence). Each class gets its own criteria; they cannot share one sentence.

Test and field do not stay in sync: tests run at room temperature, with standard harness, on new parts, while the field adds temperature cycling, vibration, ageing and re-routing after repair. So "passing the test" is only a ticket; production consistency (harness routing, ground-bolt torque, shield-termination process, service constraints) is what keeps it from collapsing over the life cycle (see [[quality-loop]]).

#### Rework and field troubleshooting
The first step in rework is locating the coupling path, not adding parts: clamp a current probe on the harness to see whether common-mode current appears with the disturbance, scan the module and harness with a near-field probe for hot spots, and test hypotheses by disconnecting in sections, re-routing temporarily, wrapping with copper foil or adding ferrite beads — whichever makes the symptom vanish pins the path. Skipping diagnosis and adding capacitors and TVS usually yields "fixed at this frequency, worse at the next".

Common measures rank by cost-effectiveness: re-route (separation, twisting, shortening) → port filtering and clamping → shielding and bonding → software criteria and degradation. Each has side effects: filtering brings leakage current and voltage drop, shielding brings cost and termination-process demands, software degradation lowers functional availability. Rework must be re-verified under the original test conditions; passing on an already-modified bench does not count.

The entry point for field troubleshooting is "event correlation": does the fault sync with some action (wiper, headlamp, relay, charger start/stop)? If so, suspect that action's disturbance first, then trace the path as "source — path — victim". Immunity problems after repair often come from a missing ground point, harness not restored to its original route, or a shield termination left open — appearing in warranty data as "failed again soon after repair" (see [[field-failure-analysis]]).

#### When not to use it
Emission problems (disturbing others) are not immunity — that is the EMI face (see [[emi-emissions]]); immunity treatment targets "withstanding when disturbed". ESD and transients are immunity test items, but their mechanisms, devices and test methods are independent — see their dedicated cards; signal integrity inside the board (impedance, crosstalk, reflection) belongs to [[signal-integrity]], and immunity testing cannot replace it.

#### Boundary and adjacent content
This card covers only the vehicle- and module-level immunity test framework, criteria grading, hardening layers and failure criteria. Emissions: [[emi-emissions]]; common/differential mode discrimination: [[common-differential-mode]]; filtering: [[emi-filtering]]; shielding: [[shielding-design]]; PCB layout: [[pcb-layout-emc]]; transients: [[automotive-transients]]; system-level ESD: [[esd-immunity]]; test process and reports: [[emc-test-execution]]; reliability system: [[reliability-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Immunity's three elements: applied disturbance (radiated/conducted/transient/ESD), application ports (power/signal/antenna separately), functional criteria (normal/degraded/failure graded), with margin as production buffer">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Immunity: withstanding when disturbed</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">① disturbance</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">radiated/conducted</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">② ports</text>
    <text font-size="12" x="199" y="96" text-anchor="middle">power/signal/antenna</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">③ criteria</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">normal/degraded/fail</text>
  </g>
  <rect x="80" y="112" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">harden: sampling inputs · reset lines · reference voltages</text>
  <text x="201.3" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">coupled-in disturbance false-triggers — sensitive paths first</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="155.1" y="181" text-anchor="middle">margin: pass with zero margin = production risk</text>
    <rect x="206" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="167" text-anchor="middle">criteria tied to function classes</text>
  </g>
  <text x="240.9" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">criteria grades: normal / slight degradation / safe degradation / failure</text>
</svg>
```

### 一句话
Immunity verifies "withstanding when disturbed" via "applied disturbance × ports × graded criteria" — disturbance travels along "source — path — port — sensitive circuit", sensitive paths (sampling, reset, references) harden first; passing the test does not equal reliability, and passing with zero margin is a production risk.

### 使用场景
**什么时候用**
- Vehicle/module immunity certification and margin reviews
- Hardening of sensitive paths (sampling, reset, reference voltages)
- Treating "motor starts and everything goes wrong" immunity issues
- Deviation analysis when the bench passes but the vehicle or field still fails
- Aligning immunity criteria with the function definition (which functions may degrade)
- Locating coupling paths (current probe, near-field scan, sectional comparison)

**什么时候不用**
- Emission problems — the EMI face (see [[emi-emissions]])
- Deep mechanism work on ESD and transients — dedicated cards
- Function anomalies with non-EM causes (software defects, device failure)
- Signal integrity inside the board — that is [[signal-integrity]]

### 主线位置
当前: 4
标题: EMC and reliability chain: disturbance to quality loop
说明: Immunity is the test-verification stage's inward face

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **EMS versus EMI**：immunity "withstands others"; emissions "don't disturb others" — two faces, two toolkits.
- vs **Immunity level versus mounting position**：engine bay and cabin immunity grades differ — "grade matches position", the same logic as device selection.
- vs **Test criteria versus user experience**：graded criteria allow "slight degradation" — passing the test is not user invisibility; criteria must align with product definition.
- vs **Immunity versus shielding**：shielding "blocks the field in space", immunity is "the acceptance that function survives disturbance" — means and verdict are not the same layer (see [[shielding-design]]).

### 选择题
A controller "fails radiated-immunity with sampling fluctuations" while conducted and transient tests pass. The soundest treatment direction?
- A. Replace the main chip
- B. Harden the sensitive path — front-end filtering and harness-routing treatment (radiated disturbance couples via the harness)
- C. Raise the test level
- D. Shorten the test
答案: B
解析: "Only the radiated item fails" points at the spatial coupling path — disturbance entering the sampling loop via the harness; treatment is filtering and routing (cutting the coupling), and chip swaps (A) or tougher tests (C) miss the point.

### 接下来学什么
- [[esd-immunity]] —— ESD as a special disturbance's immunity
- [[emi-filtering]] —— port filtering as the hardening means
- [[emc-test-execution]] —— the test's execution details
- [[signal-integrity]] —— the boundary between on-board signal integrity and immunity

### 来源
- Immunity testing textbook (name reference)
- Vehicle immunity standards and criteria (name reference)
