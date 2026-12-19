## 216. Field-Oriented Control (FOC)

- id: `foc-control`
- 主题: `t2`

### 你可能会说

> Why does motor torque follow the pedal so linearly? What algorithm is behind it?

### 是什么
Field-oriented control (FOC — decomposing three-phase AC currents into equivalent excitation and torque components controlled independently) is the standard algorithm of modern AC motor control. It exists because the three phase currents are coupled and rotate with the rotor — controlling "current magnitude" does not control torque; FOC's coordinate transforms turn the "rotating three phases" into "stationary two axes", making torque commandable and linear like a DC motor. Inside an e-drive controller it is the translation layer between torque demand and the power stage: it receives the vehicle torque command upstream and hands three-phase voltage commands downstream — the ceiling on torque accuracy rests on it.

### 别名
Magnetic field oriented control、Vector control、AC vector algorithm

### 正文分点
#### Principle
Three transforms form the core: (1) the Clarke transform projects three-phase currents onto a stationary two-axis frame; (2) the Park transform rotates that frame onto the rotor's magnetic field — yielding the excitation component (field strength) and torque component (force) as two DC quantities; (3) PI regulators on each component, then inverse transforms generate three-phase voltage commands for PWM execution (see [[pwm-modulation]]). The loop repeats every current-cycle period (tens to a hundred microseconds — see the real-time demands in [[dsp]]). Field weakening extends it: near the speed ceiling where back-EMF approaches bus voltage, negative excitation "weakens the field" for more speed at the cost of torque capability.

Both transforms pivot on "rotating with the rotor". The three phase currents sum to zero, so three variables carry only two degrees of freedom; the Clarke transform squeezes them onto the stationary αβ frame, and the Park transform then rotates that frame by the electrical rotor angle onto the dq axes — a rotating current vector, viewed from the rotor, becomes the two non-rotating DC quantities id and iq. The price is that every round must know the rotor angle exactly: get the angle wrong and the d/q split is wrong.

#### What it does
Smooth linear torque response (pedal feel), four-quadrant operation (seamless drive-to-regeneration), and efficient operation (optimal excitation allocation). It gives AC machines DC-motor-grade controllability — the algorithmic foundation of why EVs "feel good to drive".

The algorithm turns torque into a quantity that can be commanded precisely: the torque command is first converted into an iq command and then delivered by the closed current loop — pedal feel, smooth launch and seamless regeneration are all, at bottom, about how well iq tracks. In the algorithm, four-quadrant operation is just the sign of iq: positive drives, negative generates, and one formula works both ways. Efficiency and quietness benefit too: at a given torque the split between d and q current has an optimum (minimum copper loss, also respecting iron loss and the voltage ceiling at high speed); the premise is that angle, sampling and parameters are all trustworthy.

#### Key metrics or failure modes
Three anchors: current-loop bandwidth (dynamic response), rotor-position estimation accuracy (sensorless schemes estimate position with observers — drift becomes wrong torque), and parameter sensitivity (resistance and inductance shift with temperature; mismatch degrades or oscillates). Typical failure scene: position feedback misalignment corrupts the Park transform angle — the current loop "works hard" while torque comes out chaotic, felt as "motor growling, torque not following the pedal"; the first stop is the position feedback signal (see [[resolver]]).

Put the three anchors into measurable terms: current-loop bandwidth is usually a fraction of the control frequency (order of magnitude), and insufficient bandwidth shows up as sluggish response and overshoot; position accuracy is measured as electrical-angle error, with torque lost roughly as a cosine — an electrical-angle error of about 10° costs roughly 1.5% of torque (estimated from the cosine relation, illustrative), along with d/q crosstalk and more current for the same torque; parameter mismatch shows up as steady-state error and high-speed oscillation.

#### When not to use it
Low-speed fans and pumps run fine on open-loop V/f control; "FOC is universal" is a myth — its complexity demands position feedback and real-time compute, and simple loads save a sensor by staying open-loop.

The second class is "affordable but unnecessary": simple loads that only start, stop and run at a fixed speed (small fans, pumps, valve actuators) are cheaper with six-step commutation or a Hall-equipped brushed DC drive; for micro-drives on a tight budget, an open-loop scheme that drops the position sensor is actually more robust — the criterion is not how advanced the algorithm is, but whether torque needs precise command.

#### Key parameters and typical magnitudes
Read the parameters in four groups; values are given as magnitudes and directions only — consult the motor and controller specification for specifics. Execution cadence: the current-loop period runs from tens to a hundred microseconds, the same order as the switching frequency (see [[pwm-modulation]]). Electrical parameters: stator resistance sits in the milliohm-to-ohm range and d/q inductances in the tens-of-microhenries to tens-of-millihenries range (order of magnitude, varying widely with power class); current-loop tuning ties to the L/R electrical time constant, typically in the millisecond range. Control parameters: PI gains are tuned to the electrical time constant, and the MTPA and field-weakening current allocation is commonly a two-dimensional lookup table over torque and speed. Protection parameters: overcurrent, bus undervoltage/overvoltage and torque-monitor deviation are safety boundaries rather than performance metrics (see [[power-fault-protection]]).

#### Layers and division of labor in the control loops
FOC is not one loop but a chain of loops: innermost is the current loop (tens of microseconds), in the middle a torque or speed-limit loop (milliseconds), and outermost the vehicle torque request and drivability strategy (slower). The bandwidths must be spaced out: an outer loop usually takes a fraction to a tenth of the inner one, or the two loops excite each other. The controller turns the torque command into dq current commands and then into voltages, while the inverter and gate driver only execute (see [[traction-inverter]]、[[gate-driver-ic]]) — for "slow torque response" check the outer loop first; for "current oscillation" check the inner-loop timing and angle first.

#### Engineering implementation and tuning
Four things separate "runs in the lab" from "stable in the car": (1) sampling alignment — the phase-current sampling instant must avoid switching ringing, so it is usually synchronized to the PWM timer at a fixed phase; (2) delay compensation — one to two sample periods of delay sit between sampling, computation and the compare-register update, and high speed amplifies their effect, so prediction or phase compensation is used to cancel it; (3) anti-windup — PI integrals must stop when the voltage command hits the bus limit, otherwise torque comes back a beat late when leaving saturation; (4) dead-time and device-drop compensation — at low speed and light current their voltage error is proportionally largest (see [[pwm-modulation]]).

Tuning goes static first, dynamic second: calibrate the zero-current offsets and angle offset (get these wrong and every later parameter compensates an error), identify stator resistance and d/q inductance, tune PI and the decoupling feedforward, and finally calibrate the MTPA and field-weakening tables; acceptance looks at steady-state torque error and step response, and when a line is crossed, search the three layers "angle — sampling — parameters" rather than hiding it under heavier filtering.

#### Where the angle comes from: sensors, calibration and sensorless schemes
The Park transform needs the electrical rotor angle, and there are two sources: a physical sensor (resolver, magnetic encoder — see [[resolver]]、[[magnetic-encoder]]) or sensorless estimation (back-EMF or flux-linkage observers, with high-frequency injection and saliency tracking at low speed). Sensored schemes are accurate and stable at low speed but must deal with mounting offset and harness faults; sensorless schemes save harness and cost, at the price of poor estimation at low and zero speed and observer drift.

Whichever route, angle-offset calibration cannot be avoided: the sensor's mechanical zero and the rotor's d axis never line up by nature, and the offset eats torque as a cosine while causing d/q crosstalk; in practice the offset is calibrated on a test bench by motoring the machine or locking the rotor, written to non-volatile memory, calibrated unit by unit on the line, and monitored for plausibility at run time (see [[xcp-calibration]]).

#### Quality, defects and failure criteria
Field defects fall into three classes. Angle class: out-of-tolerance offset, a loose or open resolver/encoder, sensorless observer divergence at low speed — shown as torque deviation, unbalanced phase currents and low-speed growl, and wrong torque direction in severe cases. Sampling class: phase-current zero drift, gain mismatch, a sampling window landing on ringing — shown as periodic torque ripple and "current hum at standstill", with the spectrum usually at fixed-order harmonics. Parameter and control class: uncompensated resistance drift, unmodeled inductance saturation, excessive field weakening, failed PI anti-windup — shown as high-speed oscillation, post-saturation lag and falling efficiency.

Troubleshoot back through the three classes: angle and zero-current calibration first, then current sampling and bus voltage, and parameter identification and hardware last. The criteria become measurable lines: steady-state torque error inside its allowed band, symmetric three-phase currents, stable step overshoot and recovery time, no sustained oscillation at the high-speed field-weakening boundary, and fault-injection tests where torque monitoring brings torque down to a safe value within the allowed time (see [[asil-functional-safety]]); the actual thresholds follow the project's technical agreement.

#### Boundary and adjacent content
Boundary: this card covers only the vector-control layer — its principle, parameters, implementation and criteria. Switching timing belongs to [[pwm-modulation]], the three-phase bridge and bus to [[traction-inverter]], the switching devices to [[igbt]]、[[sic-mosfet]], gate drive to [[gate-driver-ic]], phase-current sensing to [[current-sensing]], position-feedback devices to [[resolver]]、[[magnetic-encoder]], real-time compute to [[dsp]]、[[automotive-mcu]], power-stage cooling to [[power-thermal-design]], e-drive integration to [[edrive-integration]], protection and degradation to [[power-fault-protection]], and the calibration system to [[xcp-calibration]]; vehicle-level torque distribution and regeneration strategy belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FOC loop: three-phase currents through Clarke and Park transforms into decoupled excitation and torque components, each PI-regulated, inverse transform generating PWM commands, with rotor position feedback closing the loop">
  <text x="200" y="16" font-size="12" fill="var(--text-2)" text-anchor="middle">FOC: turning rotating phases into commandable axes</text>
  <rect x="16" y="80" width="56" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="44" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">3-phase</text>
  <text x="44" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">currents</text>
  <rect x="84" y="80" width="62" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="115" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">Clarke</text>
  <text x="115" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">3→2 axes</text>
  <rect x="158" y="80" width="56" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="186" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">Park</text>
  <text x="186" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">align rotor</text>
  <rect x="226" y="52" width="72" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="262" y="71" font-size="12" fill="var(--text-2)" text-anchor="middle">excitation PI</text>
  <rect x="226" y="116" width="72" height="30" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="262" y="135" font-size="12" fill="var(--text-2)" text-anchor="middle">torque PI</text>
  <rect x="310" y="80" width="70" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="345" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">inverse + PWM</text>
  <text x="345" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">drive inverter</text>
  <line x1="72" y1="100" x2="84" y2="100" stroke="var(--gray-4)"/>
  <line x1="146" y1="100" x2="158" y2="100" stroke="var(--gray-4)"/>
  <line x1="214" y1="96" x2="226" y2="68" stroke="var(--gray-4)"/>
  <line x1="214" y1="104" x2="226" y2="130" stroke="var(--gray-4)"/>
  <line x1="298" y1="66" x2="310" y2="94" stroke="var(--gray-4)"/>
  <line x1="298" y1="132" x2="310" y2="108" stroke="var(--gray-4)"/>
  <path d="M 345 120 q 0 40 -300 40 L 44 120" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="122.8" y="176" font-size="12" fill="var(--text-2)">rotor position feedback (resolver/encoder)</text>
  <text x="201.3" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">loop period: tens of μs · misaligned angle = growl and jitter</text>
</svg>
```

### 一句话
FOC's two coordinate transforms decouple coupled three-phase currents into "field" and "torque" commands — the linear pedal feel of an EV is its gift.

### 使用场景
**什么时候用**
- Current control of drive motors and high-dynamic actuators (EPS, e-pumps)
- Scenes needing smooth torque, four-quadrant operation, regeneration
- Efficiency-zone optimization (excitation allocation)
- Cases where torque accuracy must be monitored and verified (torque monitoring, fault degradation)
- Wide speed range — from low-speed high torque to high-speed field weakening

**什么时候不用**
- Low-speed open-loop loads (fans, pumps) — V/f is simpler
- Small systems without position feedback or compute budget
- Simple loads that only start, stop and run at a fixed speed — six-step or open loop is cheaper
- Cost-sensitive micro-drives — a brushed DC or a dedicated driver IC is more economical

### 主线位置
当前: 3
标题: Power chain: battery to wheels
说明: FOC belongs to control and modulation — it writes the inverter's output commands

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **V/f open-loop control**：V/f feeds voltage and frequency in fixed ratio without looking at the rotor — simple but poor dynamics; FOC closes on position with commandable torque — a class apart in quality and complexity.
- vs **PWM modulation**：FOC outputs "what voltage to apply", PWM executes it as switch timing (see [[pwm-modulation]]) — brain and muscle.
- vs **Direct torque control (DTC)**：DTC hysteresis-controls torque and flux directly, skipping transforms but with fluctuating switching frequency; FOC is smoother and more mainstream — two algorithm routes.
- vs **Six-step commutation**：six-step switches once every 60° with trapezoidal phase currents — simple and cheap but with large torque ripple; FOC is a continuous sinusoid with smooth torque — on the same motor, one means "it turns", the other means "precise driving".

### 选择题
A motor "growls and jitters, torque lags the pedal"; the Park transform's angle is found misaligned with the true rotor position. The likeliest fault source?
- A. PWM carrier frequency setting
- B. Rotor position feedback (resolver/encoder) signal fault
- C. DC-link capacitance
- D. Coolant temperature
答案: B
解析: The Park angle must track the rotor field — faulty position feedback leaves the current loop "directionally blind", producing chaotic torque. A/C/D are not sources of angle misalignment.

### 接下来学什么
- [[pwm-modulation]] —— how commands become switch pulses
- [[resolver]] —— the hardware source of position feedback
- [[dsp]] —— where the tens-of-microseconds compute comes from
- [[current-sensing]] —— the eye of the current loop
- [[traction-inverter]] —— the executor of the voltage commands

### 来源
- Motor control algorithm textbook (name reference)
- PMSM field-oriented control application notes (name reference)
