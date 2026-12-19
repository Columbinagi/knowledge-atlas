## 716. System-Level ESD Immunity

- id: `esd-immunity`
- 主题: `t7`

### 你可能会说

> A user touches the door handle in winter with a "snap" — why doesn't the car's electronics die?

### 是什么
System-level ESD immunity (ESD Immunity — verifying that vehicle/module ports keep functioning through electrostatic discharge events: discharge-path management, port protection, functional criteria) is static disturbance's "acceptance gate". It exists because every user contact point (door handles, charge port, buttons, seats) can discharge; in-chip protection (see [[esd-protection-chip]]) is only the first layer — system level verifies "discharge energy is safely guided and function survives". Its object is the chain discharge point—path—port—criteria: with the same part and the same devices, a different path design can shift the survival result by one grade.

### 别名
Vehicle ESD immunity、ESD testing、discharge immunity、system-level ESD、electrostatic discharge immunity、ESD tolerance

### 正文分点
#### Principle
A discharge's physical chain is short: two materials touch and separate, charge accumulates on the surfaces; human capacitance is only hundreds of picofarads, yet the voltage against ground can reach kilovolts (typical magnitude). A charged body approaches grounded metal, the gap breaks down, and charge transfers in nanoseconds — peak current can reach tens of amps while the total energy is only millijoules (typical magnitudes). Little energy, huge power: damage lands on "just a little" yet is enough to punch through thin gate oxide or flip a logic level.

The threat has two faces: current shock runs along "contact point—body structure—grounding—return", testing whatever circuit it passes; the transient field raises broadband common-mode voltage and radiated fields on the vehicle harness and structure, like an extremely short, spectrally wide disturbance (see [[common-differential-mode]]). So system-level ESD tests hard damage and functional upset at once.

The test-design correspondence: discharge models (human-body and charged-device classes, name reference — mimicking real discharge current waveforms), discharge points (all user-touchable conductive parts), coupling (direct contact/air discharge, indirect via coupling plates), criteria (functional grading during and after discharge). Design points: discharge paths (guiding static along predefined low-resistance routes to ground — not through sensitive circuits), port protection (TVS and clamps), and shielding plus distance (sensitive lines away from discharge points).

#### Discharge networks and discharge forms
Two networks approximate reality in the test: the human-body model mimics "a charged person touching the equipment" — capacitance in the hundreds of picofarads, loop resistance in kilo-ohms, a gentler waveform and lower peak (typical magnitudes), good repeatability; the charged-device model mimics "the equipment itself is charged" — smaller capacitance, lower loop resistance, steeper rise and higher peak, so a chip may pass the former and fail the latter (see [[esd-protection-chip]]).

Vehicle level additionally covers: the body charged up (friction charging), after which a person getting out touches the charge gun or fuel nozzle and discharges; and charged devices discharging to the grounded body during assembly and service. Forms split into contact and air discharge: the former holds the gun tip directly on metal, repeatable, serving as the baseline; the latter completes through approach breakdown, closer to real plastic parts and gaps, but affected by approach speed, humidity and tip shape. Indirect discharge through a coupling plate mimics "striking metal beside the car", testing shielding and bonding (see [[shielding-design]]).

#### What it does
Immunity verification of user contact points (handles/ports/buttons all tested), verifying the chip-to-system protection handoff, and early exposure of discharge-safety hazards.

In the development flow it is a stage gate, and a hard metric in the component technical agreement — "passes the specified ESD test class" is written into the agreement, with classes and criteria per project specification and OEM requirements (this card is not the authority).

#### How the discharge-point list is built
Discharge points are inventoried from "user-touchable surfaces": inner/outer handles, charge-port and charge-gun contact faces, start button, metal steering-wheel trim, seat frames and rails, screen bezels, USB ports, mirror housings, etc.; service scenarios (diagnostic connector, engine-bay ground points) count too. The rule is "normal use plus foreseeable misuse" — a child slapping, car washing, gloves and all must be considered.

The list must also cover indirect points and both polarities: metal beside the car, fuel nozzle, another vehicle; person and body charged separately. The list follows the model: swap a metal handle for plastic and both discharge points and coupling paths can change, so the test items must be re-evaluated.

#### Discharge paths and structural bonding
The first principle is "give the static a road to walk": from any touchable metal to body ground, predefine a low-impedance path so current bypasses electronics. The path is built structurally — braided straps bridging panels, paint removed at hinges, latches and bolts so metal meets metal, handle brackets and the charge-port metal shell bonded nearby (see [[grounding-design]]).

At high frequency a path looks like inductance: nanosecond current has a wide spectrum, and a thin long wire is already high impedance at tens of megahertz — bonds must be short, wide and multiple, shield terminations 360 degrees; a long "pigtail" is no connection at high frequency (see [[shielding-design]]). Sensitive lines (display flex, camera coax) must also stay away from discharge points.

#### Port protection window and coordination
The port is the last barrier before energy enters the circuit: place a TVS or other clamp at the connector entry, holding the residual voltage below the chip's absolute maximum. Selection checks three things — stand-off voltage above the signal's normal swing, clamping voltage below the device's withstand, and energy capability covering the discharge class; high-speed signals also weigh parasitic capacitance, since over-protection eats bandwidth (see [[lvds-serdes]]).

Coordination is "who acts first, who absorbs how much": in-chip protection responds first and absorbs least; board-level TVS absorbs more; the system layer uses the enclosure, bonding and harness routing to divert most energy before it reaches the board. The three layers must be checked together — with a thin, long TVS ground return, lead inductance raises the clamp voltage and hands back the window just won.

#### Key metrics or failure modes
Four anchors: discharge-point coverage (all user-touchable points tested), discharge levels (contact/air voltage classes), criteria grades (allowed degradation during discharge, mandatory recovery after), and failure modes (hard damage versus soft failure — soft failure is the harder trace, see [[esd-protection-chip]]). Typical failure scene: "screen shows snow after discharge but recovers on reboot" — ESD energy coupled into the display link as a soft failure; the diagnosis traces the actual discharge-current path (current probe plus point reproduction).

Criteria grading is the "scale": Grade A functions normally during and after discharge; Grade B allows brief degradation during the event and self-recovers after; Grade C needs operator intervention (reboot) to recover; Grade D is hard damage or no recovery. Safety-related functions (lighting, steering, braking) normally require Grade A with zero tolerance for false actuation (see [[safety-mechanisms]]).

Failure modes fork along the path: hard damage (burnout, pin erosion, trace fusing, latch-up or gate-oxide breakdown) is permanent and easier to localize; soft failures (reset, snow, touch loss, CAN frame drops, sampling offset, wrong actuation) self-recover after the event and are hard to reproduce in the field — catch them by "synchronous with the discharge action". "Survived" is not "not broken": door locks chattering or wipers sweeping by themselves also fail — it hurts experience and may touch safety.

#### Test execution and reproduction discipline
Credibility rests on setup and discipline: the discharge gun is calibrated per specification, the return-ground length and routing are fixed, the sample sits in its real vehicle-mounted state, and points, counts, polarities and intervals are logged item by item; humidity and temperature must be controlled — dry air accumulates charge more easily, so results differ by season (conditions per the test specification; this card gives no values).

Module and vehicle levels divide the work: module level is controllable and localizable, fit for design iterations; vehicle level uses real harness, real bonding and real contact points, and is the acceptance. Bench pass is not vehicle pass: retest when the model changes.

#### Field diagnosis and remediation
The entry point is "event correlation": does the fault always follow touching a spot, closing a door, plugging the charge gun; if so, suspect ESD, then reproduce section by section along "discharge point—path—port—sensitive circuit". Tools: a current probe for the actual discharge-current path, a near-field probe to sweep coupling hot spots.

Remediation order is usually path first (bonding, equipotential, harness routing), then ports (TVS, filtering), software last as the fallback. Software can restore function but not repair a device; treat software as the main line and hard failures will still bite in volume. After remediation, retest under the original conditions.

#### When not to use it
Millisecond transients (energy events, see [[automotive-transients]]) — ESD is nanosecond charge transfer, different devices and tests; ESD is "event-like" disturbance, not to be confused with sustained emissions.

Three other boundaries are easy to trip: device qualification (human/charged-device model classes) belongs to chip level (see [[esd-protection-chip]]), and vehicle tests cannot replace device qualification; production ESD control belongs to manufacturing (see [[esd-manufacturing-control]]) — that is "stopping static from happening"; functional degradation under sustained RF fields is ordinary immunity (see [[immunity-ems]]), not ESD.

#### Boundaries and adjacent content
This card covers only the physics of vehicle/module-level ESD immunity, discharge networks, the discharge-point list, discharge paths, port protection, criteria and test discipline. In-chip protection belongs to [[esd-protection-chip]]; manufacturing ESD control to [[esd-manufacturing-control]]; millisecond transients to [[automotive-transients]]; the immunity framework to [[immunity-ems]]; grounding and return to [[grounding-design]]; shielding and bonding to [[shielding-design]]; PCB layout to [[pcb-layout-emc]]; the test flow to [[emc-test-execution]]; field failures to [[field-failure-analysis]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="System ESD elements: discharge points (all user-touchable), discharge models (human/charged-device), coupling (direct/indirect), graded criteria (degradation allowed during, recovery mandatory after), with predefined low-resistance discharge paths to ground">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">System ESD: give the static "a road to walk"</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="79" y="66" text-anchor="middle">① discharge points</text>
    <text font-size="12" x="79" y="82" text-anchor="middle">all user-touchable</text>
    <rect x="146" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="66" text-anchor="middle">② models</text>
    <text font-size="12" x="199" y="96" text-anchor="middle">human / device charge</text>
    <rect x="266" y="48" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="66" text-anchor="middle">③ criteria</text>
    <text font-size="12" x="319" y="82" text-anchor="middle">recover after discharge</text>
  </g>
  <rect x="80" y="112" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">design: predefined low-resistance paths to ground</text>
  <text x="250.8" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">not through sensitive circuits · port TVS · lines away from discharge points</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="155.1" y="181" text-anchor="middle">soft failure (snow, reboots) is harder to trace</text>
    <rect x="214" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="167" text-anchor="middle">diagnosis: trace the discharge current path</text>
  </g>
  <text x="244.2" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">chip protection is layer one · system-level verification is the acceptance</text>
</svg>
```

### 一句话
System ESD gives the static "a road to walk" — all discharge points covered, paths predefined to ground, criteria graded; soft failures are harder than hard damage, and current-path reproduction is the key.

### 使用场景
**什么时候用**
- Immunity verification of user contact points (handles/ports/buttons)
- Reviewing the chip-to-system protection handoff
- Tracing "snow after discharge / reboot" soft failures
- Discharge-point list and discharge-path review at styling and packaging stage
- Review of test setup, criteria and remediation

**什么时候不用**
- Millisecond transients — another mechanism (see [[automotive-transients]])
- Chip-level HBM/CDM device qualification — that is device certification (see [[esd-protection-chip]])
- Production ESD control — the "do not let static happen" system (see [[esd-manufacturing-control]])
- Functional degradation under sustained RF fields — ordinary immunity (see [[immunity-ems]])

### 主线位置
当前: 4
标题: EMC and reliability chain: disturbance to quality loop
说明: System ESD is the test-verification stage's static gate

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **System-level versus chip-level ESD**：system verifies "the whole survives"; chip-level qualifies "the device" (HBM/CDM, see [[esd-protection-chip]]) — acceptance versus certification.
- vs **ESD versus transients**：ESD is nanosecond charge; transients are millisecond energy — devices (clamps versus TVS) and tests both differ.
- vs **Direct versus indirect discharge**：direct strikes the device; indirect couples via plates — the latter tests "shielding and bonding".
- vs **Discharge-point coverage versus discharge level**：coverage decides whether it gets tested, level decides how hard — one missed point is one blind spot.

### 选择题
A car's "center screen shows snow after touching the door handle in winter, recovers on reboot". The soundest starting check?
- A. Replace the center screen
- B. Reproduce the discharge event and trace the discharge-current path — confirming whether energy coupled into the display link as a soft failure
- C. Fit a bigger battery
- D. Upgrade the head-unit software
答案: B
解析: "Discharge-correlated + reboot recovery" is the soft-failure signature — energy coupled but no hard damage; current-path reproduction locates the coupling point, with treatment on paths and port protection.

### 接下来学什么
- [[esd-protection-chip]] —— the first layer inside the chip
- [[automotive-transients]] —— the millisecond-transient contrast
- [[emc-test-execution]] —— the immunity test's execution
- [[esd-manufacturing-control]] —— "do not let static happen" on the line
- [[grounding-design]] —— how discharge paths land on bonding and return

### 来源
- ESD immunity test standards (name reference)
- Vehicle ESD design and verification guide (name reference)
