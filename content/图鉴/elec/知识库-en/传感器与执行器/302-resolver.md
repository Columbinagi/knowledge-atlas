## 302. Resolver

- id: `resolver`
- 主题: `t3`

### 你可能会说

> How fast and where exactly the rotor sits — how does the controller "see" it?

### 是什么
A resolver (a brushless electromagnetic angle sensor — the rotor spins with the motor shaft, and stator windings pick up amplitudes varying sinusoidally and cosinusoidally with angle) is the mainstay of drive-motor position feedback. It exists because FOC needs the exact rotor angle on every beat (see [[foc-control]]), and in the motor bay's heat, oil and vibration, optical encoders cannot survive — the resolver's electromagnetic structure is naturally rugged. Structurally it is a transformer that outputs an angle only, with the automotive mainstream brushless — no brushes, no optical surface, and no semiconductor junction.

### 别名
Brushless resolver、Angle transducer、Electromagnetic angle sensor

### 正文分点
#### Principle
An excitation circuit drives the primary winding with a fixed-frequency sinusoid (a few to tens of kHz); rotor position modulates the coupling of two secondary windings — two outputs whose amplitudes vary as sine and cosine of the angle. The RDC (resolver-to-digital converter) chip recovers the angle via atan2 of the pair — and here lies its noise immunity: scaling both channels equally leaves the angle unchanged (the angle lives in the ratio, not the amplitude).

One conversion is easy to miss: the resolver outputs an electrical angle, and mechanical angle = electrical angle ÷ pole pairs. More pole pairs map each mechanical degree onto more electrical degrees — resolution multiplied, at the price of a higher electrical frequency and more bandwidth pressure. Absoluteness is structural: within one electrical period the sin/cos pair uniquely fixes the angle, so position is known at power-up; but revolutions beyond that period cannot be counted, so multi-turn travel must be accumulated by the controller.

sin²+cos² constancy is the other half of the foundation: the sum of squares is independent of angle and follows only the excitation amplitude, so excitation ripple and thermal drift are cancelled by atan2's ratio structure. Once the two gains disagree (shorted turns, contact-resistance drift), the constant-amplitude condition breaks and the angle shows a periodic error — second-harmonic error is the typical fingerprint of such amplitude imbalance (illustrative).

#### Structure and types
Three classes by how excitation reaches the rotor: a brushed resolver feeds the rotor through slip rings and brushes — simple, but it has wearing parts, so it is essentially gone from automotive use; a brushless resolver couples excitation through a high-frequency rotary coupling and removes the sliding contact, the automotive mainstream; a variable-reluctance resolver has a winding-free rotor whose laminated saliencies modulate the air-gap permeance — the simplest and most heat/vibration tolerant. Selection looks at pole pairs (matching the motor makes one resolver electrical period equal one motor electrical period, which eases zero calibration), channel count (dual channel for redundancy), and the mechanical interface (spigot and shaft-extension tolerances eat angle accuracy).

#### What it does
Rotor position feedback for drive motors (FOC's eyes), steering-angle detection in EPS, anywhere absolute angle and high reliability are required. It outputs absolute angle (position known at power-up, no homing), and multi-pole designs (pole pairs matched to the motor) multiply effective accuracy.

Three typical landing points in the car: the traction motor (at zero speed and high torque a sensorless scheme struggles most — exactly why the resolver stays), EPS (low latency, low noise, no loss of assist on failure, often dual-channel redundancy, see [[asil-functional-safety]]), and absolute-angle actuators in hot environments.

#### Conversion chain and interface
A complete chain runs from windings to digital angle. (1) Excitation: the controller or a dedicated IC generates a fixed-frequency sinusoid — typically a few kHz to tens of kHz at volt-level amplitude (illustrative); the excitation frequency must sit well above the highest electrical frequency, or each electrical period gets too few samples. (2) Front end: sin/cos are differentially amplified and filtered, and the phase shift between excitation and signal must be compensated too, or the angle carries a speed-related bias. (3) Conversion: the mainstream tracking RDC multiplies the two signals by the sine/cosine of the current angle estimate for phase-sensitive demodulation, yielding an error roughly proportional to angle error (about sin(θ−θ̂)) that an integrator drives to zero; an MCU can also run ADC sampling with atan2 and a phase-locked loop in software — fewer chips, more compute. (4) Interface: parallel or serial digital angle, ABZ emulation, and so on.

Bandwidth and delay are the core trade-off: a wider tracking loop follows faster but lets noise in more easily; the current loop needs an angle every few tens of microseconds, and RDC group delay (typically on the order of a hundred microseconds, illustrative) becomes a fixed angle lag at high speed — so either raise excitation frequency and bandwidth, or compensate phase against speed.

#### Typical parameters and magnitudes
Read the parameters in five groups; only magnitudes and directions are given — the device specification and project technical agreement govern. Accuracy: device-level error is in the arc-minute class (1° = 60 arc-minutes), and after conversion and calibration the system-level electrical-angle error is commonly required to be a fraction of a degree (illustrative); this is an electrical-angle measure, so divide by pole pairs for mechanical angle. Excitation and ratio: excitation runs from a few kHz to tens of kHz (order of magnitude), and the transformation ratio commonly sits around 0.3–1.0 (illustrative). Pole pairs and speed: electrical frequency = speed (rpm)/60 × pole pairs — 16000 rpm with 4 pole pairs gives about 1.07 kHz (estimated from the formula, illustrative), the input for choosing excitation frequency and bandwidth. Environment: automotive parts commonly see −40 ℃ to +150 ℃ (illustrative, graded by mounting location) and must survive oil, coolant, salt spray and motor-bay vibration. Interface: a single channel is commonly six wires (one excitation pair, one sin pair, one cos pair); a dual channel doubles wires and terminals.

#### Key metrics or failure modes
Four anchors: accuracy (resolver plus conversion error, arc-minute class), excitation frequency and conversion bandwidth (speed-following ceiling), pole pairs (the accuracy multiplier), environmental endurance (heat, oil, vibration — its reason for being). Typical failure scene: a broken harness line drops one of sine/cosine intermittently — the converted angle jumps and the motor "jerks and loses sync"; controllers must sanity-check angle rate to turn such faults into controlled degradation.

Put the four anchors into measurable terms: accuracy is static error plus periodic error (the former mostly zero and calibration, the latter mostly winding asymmetry, eccentricity and harmonics); bandwidth is step response and high-speed following error. Resolution is not accuracy — mounting and calibration are the bottleneck.

Classify failures into electrical, magnetic and mechanical paths: electrical (open or intermittent contact making the angle jump, shorted turns attenuating amplitude, lost excitation, connector oxidation); magnetic (second-harmonic error from uneven air gap and eccentricity, rotor looseness, external and stator-field cross-talk); mechanical (spigot eccentricity, loose screws, harness pull). Diagnosis maps onto three layers: constant-amplitude checking catches amplitude faults, rate limiting catches jumps, and channel-to-channel comparison catches single-channel failure.

#### Mounting, calibration and harness
Mounting decides whether the paper accuracy is delivered: the air gap must be even (eccentricity directly modulates second-harmonic error), and spigot/shaft-extension tolerances and screw locking follow the drawing — a resolver is "accuracy built at assembly". The harness is another hotspot: excitation and sin/cos usually run as shielded twisted pairs with the shield grounded at one end only (grounding both ends forms a ground loop that brings PWM common-mode noise in), and excitation/signal lines stay away from the three-phase power lines; connectors must be sealed and vibration-proof, and terminal crimp quality fails more often than the wire itself.

Zero calibration is a mandatory line step: the resolver's mechanical zero never aligns with the rotor d axis by nature, so the offset is calibrated on a bench or line, written to non-volatile memory, and backed up at run time by angle plausibility monitoring (see [[xcp-calibration]]); replacing a motor, a resolver or a controller requires recalibration.

#### Quality and failure criteria
Reduce it to an executable checklist: incoming checks cover winding resistance and inductance, ratio and phase shift, insulation and dielectric strength, and sin/cos orthogonality (a phase difference off 90° introduces second-harmonic error); EOL motors through several speed points to compare angle linearity and repeatability, and injects an open-line fault to confirm the diagnostic reports and degrades as expected. Field criteria follow three lines — accuracy, continuity, safety: angle error out of band (including periodic error), amplitude and constant-amplitude checks out of limits, rate limit exceeded, redundant channels disagreeing, insulation alarm — any one triggers the degradation strategy; thresholds and response times go into the technical agreement and align with the functional-safety targets (see [[asil-functional-safety]]). Maintenance experience: intermittent jitter first check harness and connectors, post-assembly offset first check zero and spigot, and a replacement that still deviates check whether the rotor and resolver mechanical zeros match.

#### When not to use it
Mild cockpit environments take cheaper smaller magnetic encoders (see [[magnetic-encoder]]); cost-critical small motors manage with Hall position. The resolver's premium buys environmental robustness — pay it only where the environment demands.

Two more cases are "not unusable, but not worth it": where space and weight are tight, a magnetic encoder compresses the whole chain into one chip plus a magnet ring; where the environment is mild and resolution demands are extreme (precision servos), an optical encoder is the better deal. The resolver's place is the intersection of harsh environment, absolute angle and long life.

#### Boundary and adjacent content
Boundary: this card covers only the electromagnetic angle-sensor class the resolver belongs to — principle, structure, conversion chain, parameters, mounting/calibration and failure criteria. Magnetic encoders belong to [[magnetic-encoder]]; consumers of resolver data to [[foc-control]]; excitation and conditioning circuits to [[signal-conditioning]]; harness and connectors to [[wiring-harness]], [[connector-technology]]; shielding and grounding to [[shielding-design]]; real-time compute to [[dsp]], [[automotive-mcu]]; the calibration system to [[xcp-calibration]]; current sensing to [[current-sensing]]. Vehicle-level steering angle and e-drive control strategy belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Resolver principle: excitation drives the primary winding, rotor angle modulates two secondary couplings, sine and cosine outputs enter an RDC chip whose atan2 recovers the absolute angle">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Resolver: the angle rides in sine/cosine amplitudes</text>
  <circle cx="80" cy="100" r="40" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <circle cx="80" cy="100" r="16" fill="var(--brand)" opacity="0.4"/>
  <text x="80" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">rotor spins with shaft</text>
  <rect x="146" y="60" width="66" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="179" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">excitation</text>
  <rect x="146" y="106" width="66" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="179" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">sin / cos secondaries</text>
  <path d="M 122 90 q 14 -8 24 -14 M 122 110 q 14 8 24 14" fill="none" stroke="var(--gray-4)" stroke-dasharray="3 2"/>
  <path d="M 212 77 h 40 q 6 0 6 6 v 4 h 10 M 212 123 h 40 q 6 0 6 -6 v -4 h 10" fill="none" stroke="var(--gray-4)" stroke-width="1.5"/>
  <rect x="280" y="72" width="96" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="328" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">RDC chip</text>
  <text x="327.4" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">atan2 → absolute angle</text>
  <path d="M 240 140 q 20 20 40 20 M 240 60 q 20 -20 40 -20" fill="none" stroke="var(--gray-4)" stroke-width="1.5"/>
  <path d="M 60 190 q 140 -30 280 -20" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="297" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">equal scaling of both channels leaves the angle unchanged → born immune to amplitude noise</text>
</svg>
```

### 一句话
The resolver modulates rotor angle into sine/cosine amplitudes and the RDC recovers it with atan2 — equal scaling changes nothing, an inherently interference-proof structure.

### 使用场景
**什么时候用**
- Drive-motor rotor position feedback (FOC standard)
- Angle detection in hot, oily, vibrating bays (EPS)
- Absolute angle plus high reliability
- Traction-motor zero-speed and low-speed high-torque operation (where sensorless estimation struggles most)

**什么时候不用**
- Mild cockpit environments — magnetic encoders are cheaper smaller
- Cost-critical small motors — Hall position suffices
- Tight space and weight budgets with single-turn angle only — magnetic encoders can be made much smaller
- Precision servos in clean environments — optical encoders fit better

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: The resolver belongs to the sensitive-element stage — electromagnetic transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Magnetic encoder**：the magnetic encoder senses poles with Hall/magnetoresistive elements (semiconductor, see [[magnetic-encoder]]); the resolver couples electromagnetically (a structure) — tougher in harsh environments, larger and costlier.
- vs **Optical encoder**：optical offers top precision but fears oil and dust — industrial robot land; the motor bay belongs to the resolver.
- vs **Incremental vs absolute**：the resolver is natively absolute (angle known at power-up); incremental encoders need homing — FOC demands instant positioning, the resolver's core advantage.
- vs **Hall position sensor**：Hall sensors give only discrete sectors (typically one transition per 60° of electrical angle), enough for six-step commutation and startup, but not the continuous accurate angle FOC needs.

### 选择题
A drive motor occasionally "jerks and loses sync"; trace shows intermittent contact on one resolver harness line. Why does this cause loss of sync?
- A. Harness resistance rises, current falls
- B. Intermittent sine or cosine loss makes the converted angle jump, and FOC outputs wrong torque
- C. Motor windings overheat
- D. Bus voltage fluctuates
答案: B
解析: The sin/cos pair is the sole basis of the converted angle — any intermittency on either line makes atan2 jump, and FOC then commands chaotic torque; exactly why controllers sanity-check the angle rate.

### 接下来学什么
- [[magnetic-encoder]] —— the smaller cheaper cousin
- [[foc-control]] —— the consumer of resolver data
- [[signal-conditioning]] —— conditioning between excitation and conversion
- [[sensor-overview]] —— the landscape of the sensor family
- [[current-sensing]] —— another path to "see" current

### 来源
- Resolver and conversion technology textbook (name reference)
- Motor position detection application notes (name reference)
