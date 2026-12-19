## 328. Actuators Overview

- id: `actuator-overview`
- 主题: `t3`

### 你可能会说

> However precise the controller's math, the thing that finally "acts" is always an actuator — what families exist?

### 是什么
Actuators (the family of devices converting electrical energy into mechanical action — motors, solenoid valves, piezo elements) are the control system's "muscle layer": they solve the fact that every controller decision must finally land as a physical action — closing a valve, driving a load, clamping, injecting. They are also the end of the energy chain — electrical power in, mechanical power out, paid for in heat, wear and the physical irreversibility of "an action cannot be taken back".

### 别名
Actuating mechanisms、Drives、Motors and valves、Effectors、Actuation elements

### 正文分点
#### Principle
Mirroring the sensing chain, the actuation chain also has four stages: command → drive circuit (power amplification) → transducer (electromagnetic / piezo / motor turning electricity into force or displacement) → mechanism output (valve travel, shaft rotation, jaw motion). Its error topics differ from sensing — there is no "reading" problem, but three constants: response lag, positioning accuracy, repeatability.

The drive stage solves three things: energy, direction and protection. Motors use an H-bridge — four switches combine into forward, reverse, brake and coast, with PWM duty setting average voltage and hence speed; electromagnetic loads use high-side or low-side switches, and the inductance kicks out reverse high voltage at switch-off, so freewheeling or clamping is mandatory; piezo loads need a boost amplifier raising low-voltage DC to the hundreds-of-volts range. Heat, loss and EMC in the power stage are the main reason actuators are "easy to explain, hard to build" (see [[emi-emissions]]).

The transducer's output characteristic in turn decides the control method: electromagnetic force rises steeply as the air gap closes, so pull-in is slow then fast with an impact at seating; DC-motor torque is roughly proportional to current and speed roughly to voltage, so torque is controlled by the current loop and speed by voltage or PWM; piezo displacement is roughly linear with voltage but hysteretic. Transduction is only step one — the mechanism turns "high speed, low torque" or "high force, short stroke" into the motion the load needs, via reduction gears, screws and the like, paying in backlash and friction; backlash is the accuracy ceiling of proportional control.

#### What it does
Families by transduction: electromagnetic (solenoids and relays — on/off and proportional valves, see [[solenoid-actuator]]), motor (brushed/brushless DC — rotation and linear push, see [[dc-motor-actuator]]), piezoelectric (fast micro-displacement, see [[piezo-actuator]]). The intelligence trend integrates drive and diagnostics into the actuator (smart actuators, see [[smart-actuator]]), leaving the controller to send commands only.

A second split — by control form — is closer to selection than transduction: on/off (relays, shut-off valves), proportional (proportional solenoids, electronic throttle — output varies continuously with command, linearity held by spring balance or closed loop), continuous motion (pumps, fans, windows — output is speed and angle), micro-displacement (piezo injection, lens focus). One principle can serve several forms: an electromagnet can be a shut-off or a proportional valve; a motor only becomes a servo with position feedback. So ask "how precise must the action be" first, then "which principle".

#### Key metrics or failure modes
Four anchors when reading actuator specs: response time (command-to-action latency), positioning accuracy and repeatability (consistency across repeated commands), force/torque margin, diagnostics (can it self-report "stuck" / "not in position"). Typical failure scene: solenoid spool sticking (sludge or wear) — "command given, action missing", and without diagnostics the controller only learns afterwards; smart actuators are turning that into "knowable on the spot".

Failure by family beats guessing by symptom: the electromagnetic family fears sticking and coil overheating, the motor family brush wear, bearing failure and stall burn, the piezo family ageing and mechanical shock, smart actuators firmware bugs and false diagnostics. One cross-family mode is "it moves, but wrongly" — slower response, position offset, worse repeatability — accumulated from wear and thermal drift, invisible in a single action and identifiable only from trend data. Actuator failure is also more dangerous than sensor failure: a wrong sensor gives a wrong judgement, a wrong actuator gives a wrong action, and an action cannot be taken back — so safety-relevant actuators must answer "where does it stop when power is lost, what happens when it jams" (see [[fail-operational]], [[asil-functional-safety]]).

#### Key parameters and typical magnitudes
Reading a datasheet starts by copying the requirement into a parameter set: stroke, output force, speed, accuracy and repeatability, backlash and hysteresis, duty cycle, voltage/current class, life, temperature and protection class, diagnostics. Typical magnitudes (indicative, per device datasheet): solenoid stroke of a few millimetres, pull-in time of a few to tens of milliseconds; piezo stack displacement of tens of micrometres, response of microseconds to milliseconds; cabin DC motors geared down to tens to hundreds of rpm; proportional-valve hysteresis of a few percent of full scale. Families differ by one to two orders of magnitude — hence pick the family before the part.

Environment and duty cycle are the easiest to overlook. Engine-bay parts are usually selected for the −40 to +125 ℃ range, cabin parts for the −40 to +85 ℃ range (indicative); temperature affects not only materials but grease viscosity, coil resistance and magnetic properties — cold stall current is higher and solenoids pull in harder. Separate continuous, short-time and intermittent duty: a window lift is short-time, an electric water pump continuous; running a short-time part's thermal design in a continuous duty cycle makes life fall off a cliff. Check voltage at the worst case too: cold-crank sag, harness drop and poor grounding can leave a "12 V rated" actuator short of 12 V (see [[power-budget]]).

#### Drive and interface
The division of labour between drive and actuator is shifting. Classic architectures keep the drive stage in the ECU or a separate driver module, the actuator being just "coil plus mechanism" — the drive sits where heat and EMC are manageable, but every actuator drags a power harness back to the controller, adding weight and failure points. Smart actuators move the drive into the body and the controller sends digital commands only (see [[smart-actuator]]): harness simplified, diagnostics done locally, at the cost of the actuator carrying its own heat, EMC and firmware. Interfaces layer too: simple parts take on/off, PWM or analogue voltage commands; parts needing multiple positions and diagnostics go over LIN (cabin, see [[lin-bus]]) or CAN (chassis, see [[can-bus]]), with fault codes on the unified diagnostic protocol (see [[uds-diagnostics]]). Which layer fits depends on real-time needs, harness cost and diagnostic requirements.

#### From requirement to selection
Fix the selection order: write down the motion requirement (stroke, force, speed, accuracy, duty cycle, life), then choose the control form (on/off, proportional, position closed loop), then the transduction family, and finally drive, interface and diagnostics. Reverse it and the usual ending is a cheap solenoid bought first, proportional control discovered later, and the whole hydraulic and drive package redone.

Common combinations by use make a quick table: fluid on/off with solenoids (see [[solenoid-actuator]]); hydraulic proportional control with proportional solenoids; rotation or linear push with DC motors plus transmission (see [[dc-motor-actuator]]); millisecond micro-displacement with piezo (see [[piezo-actuator]]); multi-position cabin actuation with LIN smart actuators (see [[smart-actuator]]); safety-critical actions (brake, steering, throttle) with solutions that carry diagnostics and can define a fail-safe state (see [[asil-functional-safety]], [[fail-operational]]). The table only answers "which family to look at"; parameters go back to the device card.

#### Quality and defects
Actuator degradation is almost always positive feedback: wear raises friction, friction raises current, current raises temperature, temperature accelerates wear. Mechanical side — spool and sleeve, gears, bearings, brushes, seals each degrade at their own rate; electrical side — coil insulation ages at high temperature, connector contact resistance climbs under vibration; smart parts add firmware bugs, lost calibration and false diagnostics. Identify degradation by trend: stall and hold current, response time, position error — recording run by run beats any single measurement (see [[field-failure-analysis]]).

Troubleshooting discipline is the opposite of the sensing chain: sensing is "chain first, head last", actuation is "command first, motion last" — confirm the command arrived (communication, driver input), then that the drive output arrived (voltage, current), then that the transducer moved, and only then open the mechanism. Reversed, a dead driver transistor is easily misdiagnosed as a stuck spool. Life and reliability verification belong to [[reliability-testing]], [[vibration-fatigue]] and [[emc-overview]]; failure analysis to [[fmea-fta]]. This card keeps one rule: field behaviour depends on load, environment and the whole chain — single-part bench data does not extrapolate.

#### When not to use it
Simple on/off needs no proportional control; the "good enough" test is matching response and accuracy to the control requirement — over-spec precision only pays where the loop demands it. Nor over-save: using peak ratings as continuous capability, ignoring duty cycle and cooling, or patching backlash in software — the saved cost returns as lost life or accuracy.

#### Boundary
This card draws the family map only: the four actuation stages, splits by transduction and control form, the parameter system, drive and interface, selection order, failure classification and troubleshooting discipline. Devices go to their own cards: electromagnetic family [[solenoid-actuator]], motor family [[dc-motor-actuator]], piezo [[piezo-actuator]], integrated drive [[smart-actuator]]; the other end is [[sensor-overview]] and [[signal-conditioning]]; safety and redundancy [[asil-functional-safety]], [[fail-operational]], [[redundancy-architecture]]; EMC and reliability [[emc-overview]], [[reliability-testing]]. Vehicle-level packaging and model configuration belong to the nev atlas, motor electromagnetic design to the motor atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four-stage actuation chain: command through drive circuit power amplification, transducer elements (electromagnetic/piezoelectric/motor) and mechanism output into action, with response lag and positioning accuracy as the main topics">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Actuation chain: a four-stage road mirroring sensing</text>
  <rect x="18" y="80" width="72" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="54" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">command</text>
  <text x="54" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">logic signal</text>
  <rect x="106" y="80" width="76" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="144" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">drive circuit</text>
  <text x="156" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">power amplification</text>
  <rect x="198" y="80" width="76" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="236" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">transducer</text>
  <text x="236" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">EM/piezo/motor</text>
  <rect x="290" y="80" width="76" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="328" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">mechanism</text>
  <text x="328" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">valve/shaft/jaw</text>
  <line x1="90" y1="103" x2="106" y2="103" stroke="var(--gray-4)"/>
  <line x1="182" y1="103" x2="198" y2="103" stroke="var(--gray-4)"/>
  <line x1="274" y1="103" x2="290" y2="103" stroke="var(--gray-4)"/>
  <text x="214.5" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">three topics: response lag · positioning accuracy · repeatability</text>
  <text x="247.5" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">smart actuators: drive and diagnostics inside → faults knowable on the spot</text>
  <text x="204.6" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">four anchors: response · accuracy · force margin · diagnostics</text>
</svg>
```

### 一句话
The actuation chain mirrors the sensing chain — command through drive, transduction and mechanism into action; response, accuracy and diagnostics are its three lifelines.

### 使用场景
**什么时候用**
- Define the action requirement for a new function and pick the actuator family by stroke and force
- Walk an actuator datasheet parameter by parameter (response, accuracy, force, duty, life, diagnostics)
- Trace "command given, action missing" faults along the actuation chain
- Match drive to actuator (H-bridge, peak-and-hold, freewheeling and clamping)
- Assess the integration value of smart actuators (diagnostics, harness, firmware)
- Assess how actuator failure affects vehicle-level functions (fail-safe, fail-operational)

**什么时候不用**
- Deep-diving one actuator principle — enter its device card
- Discussing the sensing chain and signal conditioning — see [[sensor-overview]] and [[signal-conditioning]]
- Vehicle dynamics and chassis tuning — the nev atlas's domain
- Model-specific configuration and counts — the nev atlas's domain
- Motor electromagnetic design — the motor atlas's domain

### 主线位置
当前: 5
标题: Sensing and actuation: physics to action
说明: Actuators are the chain's terminus — control decisions landing as physical action

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Sensors**：sensors turn physics into electricity, actuators turn electricity into physics — perception and action, the two ends of one chain.
- vs **Driver**：the drive circuit is one stage of the actuation chain (amplifying commands); the actuator is the complete device with mechanism — "drive" is only part of an actuator.
- vs **Transducer element**：the transducer is only the core element (electromagnet, piezo stack, motor body); the actuator also includes drive, mechanism and feedback — what you buy is usually the complete unit.
- vs **Relay**：the relay is just one on/off form of the electromagnetic family (see [[solenoid-actuator]]); the family also includes proportional valves, motors and piezo.

### 选择题
A solenoid valve shows "controller command normal but spool occasionally unmoving"; under a non-smart design, when would this fault be discovered at the latest?
- A. The instant the command is issued
- B. At the next vehicle-level function test or user use of that function — a non-smart actuator cannot self-report sticking
- C. On the production line
- D. When the spool breaks
答案: B
解析: Non-smart actuators have no diagnostic path — "command given, action missing" can only be inferred from downstream function anomalies, so discovery timing depends on when the function is used; exactly the value smart actuators (self-reporting sticking) bring.

### 接下来学什么
- [[solenoid-actuator]] —— the electromagnetic family's mainstay
- [[dc-motor-actuator]] —— the motor family's mainstay
- [[piezo-actuator]] —— fast, precise micro-displacement
- [[smart-actuator]] —— the integration direction

### 来源
- Actuator technology textbook (name reference)
- Vehicle actuation application handbook (name reference)
