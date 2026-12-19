## 330. DC Motor Actuator

- id: `dc-motor-actuator`
- 主题: `t3`

### 你可能会说

> Windows, seats, wipers, pumps — aren't all these "moving" parts driven by small motors?

### 是什么
DC motor actuators (brushed or brushless DC motors with drive and transmission, converting electrical energy into rotation or linear motion) are the mainstay family of body and chassis actuation. They exist because masses of "move something" needs — window lift, seat adjust, pump drive — want cheap, controllable, mass-producible power units, and the DC motor family covers them. In the energy chain, bus voltage becomes winding current through the drive stage, generating torque, which the reducer turns into force, stroke or angle at the end part; the control layer only answers how fast, which way, and when to stop.

### 别名
DC motor, brushed motor, brushless motor (BLDC), micro drive motor, micro motor, miniature motor, body motor, motor

### 正文分点
#### Principle
The brushed/brushless divide is commutation: brushed motors commutate mechanically via brushes and the commutator — simple and cheap, but brush wear is the lifetime ceiling and sparking is an interference source; brushless (BLDC) commutates electronically (the controller switching three-phase windings by rotor position) — long life, high efficiency, but needs position feedback (Hall) and drive electronics. The drive baseline is the H-bridge (four switches for bidirectional current — the basis of forward/reverse); PWM adds speed control.

Commutation is the physical core of a DC motor: once the rotor turns, the position of the windings relative to the poles keeps changing, so the current must flip with it for torque to stay pointed the same way. Brushed motors hand commutation to the sliding contact of brushes on the commutator — the instant a brush crosses the gap between segments the current is forced to jump and the stored energy can only leave as a spark, so "a brushed motor sparks by nature" is a built-in outcome of commutation, not an assembly defect: the spark both erodes the commutator and acts as a broadband interference source. Brushless hands commutation to power switches, improving lifetime and interference at once.

Where position comes from decides the cost and the reach of a brushless solution. Low-cost body parts use three switch-type Hall sensors, six states mapping to six-step commutation, position known even at zero speed; smooth and quiet calls for a magnetic encoder with sinusoidal drive (field-oriented control, see [[foc-control]]). Sensorless systems infer position from back-EMF, but at zero speed back-EMF is far too small — window and seat parts that need high torque from standstill rarely use it.

The H-bridge floor: the high and low switches of the same leg must never conduct together (shoot-through is a supply short), so the timing needs dead time; and the winding inductance needs a freewheel path when the motor is switched off. To "stop on release", short the two terminals for dynamic braking; whether the drive stage is a relay, discrete MOSFETs or an integrated H-bridge decides whether soft start and current measurement are possible — exactly the physical precondition for anti-pinch and for noise reduction.

#### Construction and drive chain
The motor itself splits into two structures by brushed/brushless. Brushed: the stator carries permanent magnets (ferrite is cheap with good temperature stability; NdFeB gives a stronger field in a smaller volume but dislikes heat and costs more), the rotor is the armature winding plus commutator, brushes press on the commutator, and the end bell holds bearings and the brush holder. Brushless: the stator carries three-phase windings, the rotor the permanent magnets, and position sensors plus drive electronics are often built into one assembly with the motor — so what a "brushless motor" delivers is usually not a bare motor but an actuation unit with electronics.

Reduction and output decide what motion the end part receives. Windows and seats rely mainly on worm gears: one stage gives a large ratio, and the worm self-locks — glass and seat cannot slide down on their own after power-off, the key to "holding position" without continuous current; the price is low efficiency and a worm wheel that becomes a wear part. Liftgate struts use lead screws, wipers turn rotation into reciprocation via linkage. Sensing and interfaces move from limit switches, Hall sensors and current sampling toward buses: LIN-controlled body actuators are already mainstream (see [[lin-bus]]), and integrating drive, diagnostics and position learning is the smart actuator (see [[smart-actuator]]).

#### What it does
Body: windows, seats, wipers, door locks, mirror folding; chassis and thermal: e-pumps, fans, brake actuators. The trend is "brushed to brushless": lifetime and efficiency gains are persuading cost-sensitive body parts to upgrade (industry trend as of 2026).

In count terms these small motors are considerable on one vehicle (typical magnitude: dozens, varying with trim): one or two per door, one per adjustable seat direction, the liftgate, active grille, wipers, e-pump and cooling fan. Their common profile — limited actions, judgeable stroke, huge volumes — is exactly the most economic range for actuation-class DC motors. The push behind brushed-to-brushless is more than lifetime: a step up in efficiency (typical magnitude: brushed 60%–80%, brushless 75%–90%), losses that add up to real energy, plus no sparks and easier EMC; the resistance is cost — an extra drive channel and Hall calibration.

#### Key metrics and failure modes
Four anchors: stall protection (window anti-pinch, pump jam — stall-current detection with time limits is a safety function), lifetime (brushed counts on brushes, brushless on bearings), efficiency (brushless clearly ahead), EMC (brush sparking interferes, see [[emi-emissions]]). Typical failure scene: worn carbon brushes — "window weak and intermittent" after years, lifetime tied to usage frequency; anti-pinch failure (drifting current thresholds) is the safety-side mirror of the same story.

Reading a spec starts by separating five groups: working voltage and range (12 V system parts usually rate a 9–16 V window, typical magnitude), rated and stall current (stall current can be several times the running current — window parts commonly in the high-teens to mid-twenties amps, indicative, per part spec), rated and stall torque, motor speed and post-reduction output speed (the motor spins thousands of rpm, the output tens to one or two hundred rpm, typical magnitude), and duty cycle with permitted on-time (mostly short-time duty). The second layer is efficiency, noise, ingress protection and lifetime (given against both action count and accumulated on-time).

Two failure chains. Brushed: brush wear → rising contact resistance and shrinking conduction angle → torque drop, start judder → "intermittent"; carbon dust contaminates the commutator segment gaps and bearings, causing segment shorts and noise; spark-pitted commutator grooves make sparks worse and EMI degrades. Brushless and drive side: Hall failure or a lost phase → judder at start, reversal, position loss; drive MOSFETs punch through from stall or poor cooling → stuck on or open; plastic worm wheel wear → slip, noise, failure to reach the end stop. Environmentally, high temperature demagnetizes the permanent magnets. On the diagnostic side, current and time judge stall (see [[current-sensing]]).

#### Selection and matching
Select from the load backwards, not forward from the motor datasheet. First work out the maximum force or torque and the speed the end part needs: a window must beat glass weight, seal clamping force and guide friction, with margin for icing and dirt; a seat must beat occupant weight and rail friction; a pump converts flow and head into shaft power. Refer the load to the motor shaft, divide by ratio and transmission efficiency to get the operating point, then compare with the motor's rated and stall points. The torque-speed curve falls off roughly linearly, which creates a tension: too little margin and the mechanism sticks when it should move; too much margin and structure loads grow while anti-pinch judgement gets harder; the engineering answer is to set the maximum working resistance and the stall protection point separately, protecting with a current limit.

On the electrical side check bus voltage range (is torque enough when cold-start voltage sags), PWM frequency (avoid the audio-sensitive band and EMC risk bands, see [[pwm-modulation]]), and soft-start slope (limits inrush, and is also a noise measure); on the life side check action count, duty cycle and ambient temperature. Brushed or brushless comes down to three questions: action frequency, lifetime and maintenance-free demand, and cost plus development resources. Open-loop positioning wants a stepper, closed-loop a servo, and pure on/off with holding an electromagnet (see [[solenoid-actuator]]).

#### When not to use it
Precise position loops take encoders or stepper schemes; simple on/off actions (door lock) suit solenoids better — the motor is the answer to "continuous motion", not to every action.

Where holding force must last long and the motor may not heat up: a motor holds either by stalling (heat, life loss) or via a self-locking reducer (backlash, play); for rigid holding, an electromagnet, hydraulics or a mechanical lock suits better. Where high-frequency micro-displacement or precise force control is needed, piezo actuators (see [[piezo-actuator]]) and servos fit better — a DC motor has backlash, inertia and friction, and cannot reach micron level or high bandwidth. A one-shot on/off action should not use a motor either.

#### Scope of this card
This card covers actuation-class DC motors only (a few watts to a few hundred watts); traction motors and e-drive assemblies belong to t2; for the overview see [[actuator-overview]], for solenoids and piezo see [[solenoid-actuator]] and [[piezo-actuator]], for integrated forms [[smart-actuator]], for interference treatment [[emi-emissions]], and for modulation and sampling [[pwm-modulation]] and [[current-sensing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Brushed versus brushless DC motor: brushed commutating mechanically (annotated wear lifetime and sparking interference), brushless commutating electronically (position feedback and drive circuit), with an H-bridge drive note below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Two brothers: mechanical versus electronic commutation</text>
  <circle cx="90" cy="90" r="36" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="2"/>
  <path d="M 90 54 A 36 36 0 0 1 90 126" fill="var(--brand)" opacity="0.3"/>
  <text x="90" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">brushed</text>
  <text x="90" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">brush commutation</text>
  <text x="90" y="154" font-size="12" fill="var(--text-2)" text-anchor="middle">wear · spark noise</text>
  <circle cx="240" cy="90" r="36" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 240 54 A 36 36 0 0 1 240 126" fill="var(--brand)" opacity="0.45"/>
  <text x="240" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">BLDC</text>
  <text x="240" y="140" font-size="12" fill="var(--text-2)" text-anchor="middle">electronic commutation</text>
  <text x="240" y="154" font-size="12" fill="var(--text-2)" text-anchor="middle">long life · needs feedback</text>
  <rect x="300" y="70" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="342" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">H-bridge</text>
  <text x="330.7" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">forward/reverse basis</text>
  <line x1="276" y1="90" x2="300" y2="90" stroke="var(--gray-4)"/>
  <text x="200" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">trend: body parts migrating brushed → brushless</text>
  <text x="207.9" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">safety: stall protection (anti-pinch) · stall-current detection</text>
</svg>
```

### 一句话
DC motor actuators turn what needs turning via mechanical or electronic commutation — brushed is cheap but wears, brushless lives long but needs drive; stall protection is their shared safety floor; what selection really has to compute is torque margin, action count and how position is judged.

### 使用场景
**什么时候用**
- Body moving parts (windows, seats, wipers, locks)
- Pump and fan drives
- Actuation scenarios trading cost against lifetime (brushless trend)
- Limited-stroke reciprocating actions needing soft start and soft stop (anti-pinch, noise)
- Cases that may hold position via reducer self-locking without continuous current (windows, seats)
- Low-cost, high-volume, replicable power output (dozens of small motors per vehicle)

**什么时候不用**
- On/off actions (lock engagement) — solenoids cheaper
- Precise position loops — encoders or steppers
- Long rigid holding without permitted motor heating — use electromagnetic or mechanical locking
- Micron-level displacement and high-bandwidth force control — piezo or servo fit better
- Actions needed only once per on/off — relays and contactors suffice
- Extreme heat or oil-immersed environments without matching protected parts — change the scheme rather than force it

### 主线位置
当前: 5
标题: Sensing and actuation: physics to action
说明: DC motors belong to the actuation-output stage — the mainstay of rotation and linear power

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Brushed vs brushless**：mechanical commutation (cheap, wears, sparks) versus electronic (long-lived, efficient, needs drive) — lifetime traded against cost.
- vs **Traction motor (powertrain)**：that is the hundreds-of-kW drive motor (t2 topic); this card is the few-watt to few-hundred-watt actuation class — scale and control precision both differ.
- vs **Stepper motor**：steppers step and locate open-loop; DC motors spin continuously and locate only closed-loop — positioning style decides.
- vs **Servo motor**：a servo is a motor system with encoder and closed loop, one tier higher in precision and dynamics, and one tier higher in cost; actuation-class DC motors of this kind are mostly open-loop, or closed-loop only on limits and counts — choose by the precision/cost tier.

### 选择题
A power window "lifts weakly, intermittently" after three years. The most likely root cause?
- A. Brushed motor's carbon brushes near lifetime end
- B. Window glass guide damaged
- C. Anti-pinch falsely triggering
- D. Controller software version issue
答案: A
解析: "Three years + weak + intermittent" matches brush-wear progression — worn contact makes torque fluctuate; a damaged guide (B) is a fixed mechanical anomaly and false triggering (C) shows as "stops immediately", not weakness.

### 接下来学什么
- [[solenoid-actuator]] —— the electromagnetic family's other mainstay
- [[smart-actuator]] —— motor + drive + diagnostics integrated
- [[emi-emissions]] —— governing brush-spark interference
- [[pwm-modulation]] —— modulation basis for speed control, soft start and stall protection
- [[current-sensing]] —— the current source for anti-pinch and stall judgement

### 来源
- Micro motor application textbook (name reference)
- Body motor system design material (name reference)
