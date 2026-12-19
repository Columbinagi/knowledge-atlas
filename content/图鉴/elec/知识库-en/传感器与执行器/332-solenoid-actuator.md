## 332. Solenoid Actuator

- id: `solenoid-actuator`
- 主题: `t3`

### 你可能会说

> A "click" and it pulls in, a "hum" and it holds — what makes a solenoid valve tick?

### 是什么
Solenoid actuators (electromagnetic devices in which an energised coil builds a magnetic field and pulls an armature to switch or displace something — split by control form into on/off valves and proportional valves) are the mainstay family of fluid control and fast switching: in a car, from automatic-transmission shifts and ESP pressure regulation to door locks and canister purge, the end of the action is often one of them. They exist because many actions need "electromagnetic force to land the result directly" — quick response, simple structure, controllable cost; the price is short stroke and limited force, and once it sticks the controller usually cannot see it.

### 别名
Solenoid valve、Proportional valve、Proportional solenoid、On/off solenoid valve、Solenoid directional valve、Electromagnet、Relay (on/off form)、Solenoid

### 正文分点
#### Principle
The physics of electromagnetic force: coil current builds a magnetic field, the flux closes the magnetic circuit through the core, the air gap and the armature, and the armature (the movable core) is pulled toward the pole faces, turning electromagnetic force into a straight-line stroke of a few millimetres. Suction rises steeply as the gap narrows — a large gap means high reluctance and weak suction, a gap near zero means minimum reluctance and maximum suction; this "slow first, fast later" curve makes the armature hard to start and lets it land with an impact — the "click" is exactly it striking the pole face.

Control form splits in two: the on/off type (fully open or fully closed — relays, switching valves; the drive only needs a switching current) and the proportional type (force proportional to current, balanced against a spring to give proportional stroke — hydraulic proportional valves, transmission shift valves). The proportional type must make force-versus-current roughly linear, relying on pole-face shape and non-magnetic isolation rings to flatten the suction curve — which is why proportional solenoids cost far more than switching ones.

The magnetic circuit also cannot escape three quantities: ampere-turns (turns times current) set the magnetomotive force; the core has a saturation point, so beyond it more current builds no flux — "thicker wire" is often worth less than "larger core cross-section"; and de-energised iron keeps residual magnetism, so fast release needs a non-magnetic segment or a spring return.

The coil is an inductor: current rise is limited by the L/R time constant — the "peak + hold" waveform exists precisely for this.

#### What it does
Hydraulic systems (transmission shift valves, ESP pressure valves, suspension damping valves), pneumatic systems (brake assist), on/off switching (relays, electromagnetic locks). Proportional solenoid valves are the "hands" of chassis hydraulic control — every ABS/ESP pressure modulation goes through them; the ABS apply/release valves are mostly fast on/off valves, regulating pressure by high-frequency switching.

By fluid-path form: switching valves govern open/close, directional valves govern direction, proportional valves govern continuous pressure or flow. A car also carries many small low-power on/off valves — canister purge valves, turbo bypass valves, door-lock actuators — all sharing the coil + armature + return-spring skeleton.

#### Structure and fluid paths
Direct-acting versus pilot-operated: the direct-acting type lets the coil push the spool directly, so it works at zero pressure differential but with limited force and small flow; the pilot-operated type lets a small solenoid valve control the pressure differential across the main valve, giving large flow but requiring a minimum working differential — below that the main valve cannot be pushed.

Normally open versus normally closed: the de-energised position is part of the safety design. A normally closed valve cuts off when power drops, suited to supply circuits that must stop on loss of power; a normally open valve opens when power drops, suited to relief and bypass circuits that must "let go". For safety-related cases, answer "where does it stop when power is lost" first, then choose NO or NC.

Wet versus dry: wet types immerse the armature in oil — good heat dissipation, low noise, but contaminated oil enters the magnetic circuit; dry types keep the magnetic circuit clean but need dynamic seals. Spool and sleeve seal through micrometre-level clearance, so hard particles scratch the mating surfaces; a filter screen usually sits ahead of the inlet.

#### Drive waveform and power stage
Peak-hold: at pull-in the full voltage is applied and the current rushes to a peak (typical magnitude: several times the hold current, indicative); once the armature has seated, the drive switches to PWM or a constant-current hold. The peak must be short — just long enough to pull in; anything longer is pure heat. The hold must be stable — ripple makes the force chatter, and a proportional valve chatters with it. PWM frequency must avoid mechanical resonance and be high enough to be inaudible (typically in the kilohertz range, indicative).

Freewheeling and clamping: when the coil is de-energised the inductance keeps the current going and pushes a high reverse voltage across the terminals. A freewheel diode lets the current decay slowly — simple but slow to release; a Zener or TVS clamp limits the voltage to a safe value and releases fast, but the clamp part must be sized by energy. Valves that must release fast (such as the ABS apply/release switches) have to have this decay path worked out.

Current loop: a proportional valve's force responds only to current, and coil resistance rises with temperature (copper at roughly 0.4%/K, indicative), so the same voltage gives different current hot and cold; proportional-valve drives therefore generally use a current loop. PWM switching edges are a source of EMI (see [[emi-emissions]]).

#### Proportional-valve control and calibration
Force balance is the whole of a proportional valve: electromagnetic force pushes the spool one way, the spring and flow forces pull the other, and the spool settles where the two are equal. The shape of the current-pressure curve is therefore set by the force curve, the spring rate and the flow forces together — change any one and the calibration drifts.

Three features to recognise: dead band (too little current cannot move the spool), saturation (the spool is at its stop and pressure or flow no longer rises), hysteresis (the up and down strokes do not follow the same line). Hysteresis comes from magnetic hysteresis, friction and spring lag; it is the enemy of control accuracy and is pressed down by materials, lapping and dither together.

Dither: superimpose a small high-frequency ripple on the DC command (typically in the hundreds of hertz, indicative) so the spool keeps micro-moving and static friction turns into dynamic friction; too small is ineffective, too large brings wear and pressure pulsation. Zero and gain are calibrated on a bench, and a closed loop with pressure or flow sensors can press hysteresis down further (calibration chain, see [[xcp-calibration]]).

#### Key parameters and typical magnitudes
Reading a datasheet starts with the requirement, then the parameters. Typical magnitudes (indicative, per the device datasheet): stroke of a few millimetres; pull-in and release times from a few to tens of milliseconds; coil power from a few to tens of watts, with hold power clearly below pull-in power and hold current about 30% to 50% of peak; proportional-valve hysteresis of a few percent of full scale; engine-bay parts specified around −40 to +125 ℃ and cockpit parts around −40 to +85 ℃; life in the millions-of-operations range.

These numbers can differ by an order of magnitude; any cross-comparison must be made under the same conditions, the same medium and the same drive waveform. Taking peak capability as continuous capability is the most common selection error.

#### Key metrics or failure modes
Four anchors: response time (pull-in delay — the key to hydraulic closed loops), hold current and temperature rise (the balance of coil heating), hysteresis (the up/down stroke difference in a proportional valve — the enemy of control accuracy), sticking (sludge and wear — the number-one cause of "command given, valve not moving"). The four pull against each other: faster pull-in needs more peak current or voltage and the coil runs hotter; lower hysteresis needs finer lapping of spool and sleeve and cleaner oil, at more cost; power-lean holding means PWM, and ripple and EMI then need their own treatment.

Typical failure scene: excessive hold current overheats and burns out the coil — "the valve suddenly fails and the enamel is discoloured"; drive-waveform design (the peak-to-hold switch) is the key prevention. The rest by probability: sticking, seal ageing with internal leakage, spring fatigue slowing release, inter-turn coil short, spool/sleeve scratching, residual magnetism preventing release on power-down. Proportional valves add a class of "moves but wrong": growing hysteresis, zero drift, falling gain — identifiable only through a closed loop and trend data.

#### Failure criteria and troubleshooting
Criteria split into electrical and hydraulic sides. Electrical: coil resistance open or short, insulation resistance dropping, abnormal current waveform (peak not reached, heavy hold ripple), slower pull-in, delayed release. Hydraulic: growing internal leakage (pressure holding drops), external leakage (oil seeping at seals), sticking (command and action disagree), louder operating noise, temperature rise over the limit.

The troubleshooting order is "command before action": first confirm the command arrives, then confirm the drive output arrives (voltage, current, freewheel path), then confirm the coil itself (resistance, insulation), and only last suspect the spool and fluid path. Reversed, it is easy to misjudge "the drive transistor died" as "the spool stuck" and to wreck a good valve by opening it.

Physical evidence on the spot points straight at the root cause: discoloured enamel means overheating; sludge and wear debris mean contamination; scratched mating surfaces mean hard particles; a broken spring means fatigue; swollen seals mean oil incompatibility. A burnt coil must be investigated together with the drive waveform, and sticking together with oil cleanliness and the filter screen (failure analysis, see [[field-failure-analysis]]).

#### When not to use it
Where continuous precise position is needed (not switching or proportional), a motor solution is better; for long stroke and high force the electromagnetic structure loses out (armature stroke is limited) — a solenoid valve is a specialist in "short stroke + fast response". For continuous rotation or long stroke use a motor with transmission (see [[dc-motor-actuator]]); for micrometre displacement use piezo (see [[piezo-actuator]]); large-flow, very-high-accuracy proportional control often needs a closed loop; in hot environments think insulation and heat dissipation first; where the state must be held with power off, choose bistable or mechanical latching.

#### Boundary
This card covers only the solenoid actuator itself: electromagnetic transduction, fluid-path structure, drive waveform, proportional control and calibration, the parameter set, failure criteria. The actuator family map belongs to [[actuator-overview]]; motors to [[dc-motor-actuator]], piezo to [[piezo-actuator]], smart actuators to [[smart-actuator]]; power protection to [[power-fault-protection]], EMI to [[emi-emissions]], buses to [[lin-bus]] and [[can-bus]], diagnostics to [[uds-diagnostics]], safety goals to [[asil-functional-safety]] and [[fail-operational]]. Vehicle hydraulics and chassis tuning belong to the nev atlas; solenoid magnetic-circuit materials to the motor atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Solenoid drive waveform: peak current for engagement force, small holding current maintained (PWM), with proportional-valve hysteresis and sticking as the two failure themes below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Peak-hold waveform: power-lean and burn-proof</text>
  <path d="M 40 150 h 30 v -50 h 20 v 20 h 30 v -8 h 30 v 6 h 40 v -4 h 60" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <line x1="40" y1="150" x2="290" y2="150" stroke="var(--gray-4)"/>
  <text x="46" y="82" font-size="12" fill="var(--text-2)">peak current: engagement force</text>
  <text x="130" y="130" font-size="12" fill="var(--text-2)">holding current: small and steady</text>
  <text x="300" y="144" font-size="12" fill="var(--text-2)">PWM hold</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="176" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="145.2" y="193" text-anchor="middle">proportional hysteresis: the precision enemy</text>
    <rect x="204" y="176" width="150" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="279" y="179" text-anchor="middle">sticking: sludge/wear top failure</text>
  </g>
  <text x="214.5" y="218" font-size="12" fill="var(--text-2)" text-anchor="middle">wrong waveform design → coil overheat burnout (discolored enamel)</text>
</svg>
```

### 一句话
A solenoid valve uses "peak pull-in + small-current hold" to spend electromagnetic force economically and steadily; proportional valves carry hydraulic accuracy, with sticking and hysteresis as their lifelong coursework — choosing one starts by asking about stroke and the de-energised position.

### 使用场景
**什么时候用**
- Hydraulic proportional control (transmission, ESP, suspension)
- Fast on/off switching (relays, locking, pneumatics)
- Oil-path direction switching and gear selection
- Low-power fluid on/off (canister, turbo bypass, door locks)
- Switching actions that need a defined de-energised state

**什么时候不用**
- Continuous precise position — motor solutions
- Long stroke and high force — the electromagnetic structure loses out
- Micrometre displacement — piezo solutions
- Large-flow, very-high-accuracy proportional control — a plain solenoid valve struggles
- High temperature approaching the coil insulation limit — insulate and cool first
- Holding state after power-off — bistable or mechanical latching

### 主线位置
当前: 5
标题: Sensing and actuation: physics to action
说明: The solenoid belongs to the actuation-output stage — electromagnetic transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **On/off and proportional valves**：the on/off type has only two states, while a proportional valve's stroke varies continuously with current — control form decides drive complexity.
- vs **Relay**：a relay is the on/off form whose output is an electrical contact; a solenoid valve's output is spool displacement — "switching electricity" versus "switching oil".
- vs **Electromagnet**：an electromagnet has just one action, pull-in; a solenoid valve integrates "pull-in + fluid-path switching" — the mechanism turns force into fluid control.
- vs **Direct-acting and pilot-operated**：direct-acting works at zero pressure differential but gives small flow; pilot-operated amplifies through the pressure differential and gives large flow, yet needs a minimum working differential.

### 选择题
A proportional valve fails after years of service and the coil's enamel is discoloured. What is the most likely root cause?
- A. Normal spool wear, as expected
- B. Improper drive-waveform design — excessive hold current keeps the coil overheating until it burns out
- C. Wrong oil specification
- D. Frequent controller restarts
答案: B
解析: Discoloured enamel is direct evidence of coil overheating — a drive that never switches properly into hold (peak current sustained) makes coil dissipation several times the design value; the peak-hold waveform exists precisely to prevent this.

### 接下来学什么
- [[piezo-actuator]] —— the faster micro-displacement sibling
- [[smart-actuator]] —— valve + drive + diagnostics integrated
- [[dc-motor-actuator]] —— the motor sibling of the electromagnetic family
- [[actuator-overview]] —— the family map and selection order
- [[signal-conditioning]] —— where the command comes from and how it is conditioned

### 来源
- Solenoid technology textbook (name reference)
- Hydraulic proportional control notes (name reference)
