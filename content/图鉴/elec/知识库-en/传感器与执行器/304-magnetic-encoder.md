## 304. Magnetic Encoder

- id: `magnetic-encoder`
- 主题: `t3`

### 你可能会说

> No optical grating, no coil — a small magnet can measure the angle?

### 是什么
A magnetic encoder (sensing the field of a magnet rotating with the shaft using Hall or magnetoresistive elements, outputting quadrature signals or absolute angle codes) is the mainstream position sensor of small and mid motors. It exists because optical encoders fear contamination and resolvers are big and costly — the "magnet plus semiconductor" structure is small, cheap and environment-tolerant, covering everything from EPS motors to cockpit actuators. It measures field direction rather than a contact point: a gap separates the magnet from the sensing element, there is no rubbing part, and life depends mainly on the magnet and the chip; the single-turn absolute angle is available at power-up, with no homing run as an incremental encoder needs.

### 别名
Magnetic angle sensor、Hall angle sensor、Magneto-resistive encoder、AMR/GMR/TMR encoder

### 正文分点
#### Principle
Two routes: magnetoresistive (AMR/GMR/TMR — resistance changes with field direction; high accuracy, well-controlled drift, the mainstream) and Hall (Hall voltage tracks field strength — cheaper, one class lower in accuracy). The difference is what they sense: magnetoresistive elements respond to field direction, Hall elements to the field component perpendicular to the chip plane — so a Hall angle sensor needs two orthogonally placed Hall plates, or a flux-concentrator structure that bends the in-plane field into a vertical component, to produce two quadrature signals.

As the magnet rotates, the elements output two quadrature signals; the conversion math matches the resolver's (atan2). The two signals usually come from a bridge structure, and the bridge's differential output cancels the common mode — temperature and field strength move both channels together — because angle is decided by the ratio of the two. When the field weakens or strengthens as a whole, the atan2 result barely moves; that is the first reason magnetic encoders keep drift under control. The residual error comes from bridge offset, gain mismatch between channels, orthogonality error and nonlinearity, handled by factory trim and end-of-line calibration.

Two placements: on-axis (high accuracy — magnet at the shaft end, sensor on the axis, symmetric field rotation; eccentricity and tilt are the main error sources) and off-axis (magnet at the shaft-end flank — flexible mechanically and lets the sensor move away from heat and interference, but the field varies nonlinearly with angle, so mounting eccentricity and gap variation turn directly into angle error and usually call for per-unit calibration). Multi-pole magnetic rings divide one revolution into pole pairs; counting poles passing the element yields speed and direction.

#### What it does
Position feedback for EPS assist motors, e-pumps, cockpit actuators (seat, door modules, vents); the division of labor with resolvers is "harsh environment takes the resolver, mild takes the magnetic encoder". The angle feeds motor control directly — rotor angle decides commutation and field orientation, and a wrong angle injects current in the wrong direction (see [[foc-control]]), so the sensor's accuracy and latency end up in motor noise, efficiency and temperature rise. Multi-pole magnetic rings double as speed sensors (counting poles passing), giving position and speed from one device.

#### Key metrics or failure modes
Four anchors: angle accuracy (magnetoresistive reaches arc-minute class), temperature drift (field strength changes with heat — differential structures and compensation algorithms fight it), stray-field immunity (the motor's own field and external fields are interferers — TMR relatively best), mechanical mounting tolerance (off-axis placement is eccentricity-sensitive). These four pull against each other: higher accuracy usually costs more, TMR with strong immunity tends to need a more complex bridge and calibration, and tighter mounting tolerances raise tooling and cycle-time cost — selection means ranking the four by the real duty cycle, not maximizing all of them.

Typical failure scene: stray fields from high-current busbars running nearby make angle readings jump — "EPS occasionally jitters"; check for large-current loops near the sensor, shield and reroute. The fingerprint is "correlated with current events": demagnetization degrades gradually, drift follows temperature slowly, and only an external field jumps with the switching of current. Another common phenomenon is "accurate on the bench but a few degrees off once installed" — mechanical eccentricity and gap tolerance missing from calibration, a systematic error rather than a broken device.

Classifying failure by mechanism is easier to check: magnetic-circuit faults (demagnetization, loose magnet, iron debris), interference faults (external stray fields, nearby magnets), electrical faults (connectors, harness, chip). Symptom to criterion: jumps correlated with current events → interference; slow drift → temperature drift or demagnetization; a periodic error once per revolution → eccentricity and tilt; overall signal amplitude down → demagnetization or larger gap; the sum of squared amplitudes of the two channels deviating from a constant → bridge or chip anomaly. Read the signal shape before taking the structure apart; that keeps a good share of returns from becoming part swaps.

#### Key parameters and typical magnitudes
Read the datasheet by separating three things: resolution, accuracy and repeatability. Resolution is how many counts the output can distinguish, commonly on the order of 12 bits (about one four-thousandth of a revolution, indicative); accuracy is the maximum angle error of the whole device over the full temperature range, magnetoresistive parts can be specified in the arc-minute class (indicative, subject to the datasheet); repeatability is the spread of repeated readings at the same angle, and it degrades first when mounting and magnetic-circuit consistency are poor.

Check the rest against the installation: the air gap (magnet to sensing face) is typically on the order of 1–3 mm (indicative, subject to the datasheet); a larger gap weakens the field, drops amplitude and degrades signal-to-noise ratio. Operating temperature is commonly designed to the automotive −40 to +125 °C class, with magnet and chip limits checked separately — a magnet above its operating temperature suffers irreversible demagnetization. Angle update rate and conversion latency must match the control loop: the same delay turns into a larger angle error at higher speed, so at high speed compute speed × delay before looking at the accuracy specification.

The output interface belongs in the parameter table too: analog differential sine/cosine is the most direct and the most interference-sensitive; PWM and SENT encode angle into time or a digital frame and add interference robustness and self-diagnostics (see [[sent-interface]]); digital interfaces such as SPI make angle and internal diagnostic words easy to read. Safety-related applications also look at diagnostic coverage — whether amplitude plausibility, out-of-range and jumps can be recognized by the device or the controller (see [[asil-functional-safety]]).

#### Mounting and calibration
Mounting decides most of the field accuracy. On-axis placement protects three things: magnet-to-shaft concentricity, parallelism between the magnet face and the sensing face, and gap consistency; eccentricity introduces a once-per-revolution angle error, tilt and gap variation introduce higher-order or amplitude-type errors. Off-axis placement also fixes the relative angular position of magnet and sensor, and the mechanical tolerance chain (bearing play, housing tolerance, assembly location) adds into angle error. That is why production usually runs end-of-line calibration: measure angle deviation at several points, then fit zero offset, gain, orthogonality error and a harmonic compensation table.

The electrical side needs the same care: route sine/cosine as differential pairs, keep runs short, stay away from motor phase leads and high-current busbars, add shielding and filtering where needed (see [[pcb-layout-emc]], [[shielding-design]]); keep the sensor ground clean and do not let power-return voltage drop into the reference. Assembly order matters too: with pre-magnetized magnets, protect against impact and keep high-temperature processes below the magnet's operating temperature; with post-assembly magnetization, confirm the magnetization direction matches the locating mark on the shaft — a reversed magnet shifts the angle by a fixed amount, which looks much like a calibration failure.

#### When not to use it
Motor-bay heat and grime take the resolver (see [[resolver]]); ultra-precision servo takes optical encoders. The magnetic encoder's comfort zone: "small/mid motors + mild-to-moderate environments + cost-sensitive". Several boundaries are worth thinking through early: where multi-turn absolute angle is needed and backup power is not allowed, a single-turn magnetic encoder cannot count turns; at very high speed, the angle error converted from conversion latency exceeds the accuracy specification first; and where the magnet can only be glued on in a high-vibration structure, a loose magnet is itself a new failure point. Such cases either change the principle or build in redundancy and backup.

#### Boundary
This card covers the magnetic encoder only: magneto-electric transduction routes, the parameter system, mounting and calibration, failure criteria and the selection boundary. The resolver belongs to [[resolver]]; Hall-principle current measurement to [[hall-current-sensor]]; the conditioning front end to [[signal-conditioning]]; digital output to [[sent-interface]]; downstream actuators to [[smart-actuator]]. Interference and shielding details belong to [[emc-overview]] and [[shielding-design]], functional safety and redundancy to [[asil-functional-safety]], life validation to [[reliability-testing]]. Vehicle-level placement and model-mix statistics belong to the nev atlas and are out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Magnetic encoder principle: a magnet rotating with the shaft, magnetoresistive or Hall elements outputting quadrature signals, atan2 conversion to angle; the right side grades magnetoresistive versus Hall on accuracy and cost">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Magnetic encoder: magnet plus semiconductor</text>
  <circle cx="80" cy="100" r="36" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M 80 64 A 36 36 0 0 1 80 136" fill="var(--brand)" opacity="0.4"/>
  <text x="80" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">magnet spins with shaft</text>
  <rect x="146" y="82" width="70" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="181" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">MR / Hall element</text>
  <path d="M 118 92 q 14 -2 28 -2 M 118 110 q 14 2 28 2" fill="none" stroke="var(--gray-4)" stroke-dasharray="3 2"/>
  <path d="M 216 100 h 34" stroke="var(--gray-4)"/>
  <rect x="250" y="80" width="60" height="40" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="292" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">atan2 conversion</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="24" y="150" width="166" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="107" y="168" text-anchor="middle">MR AMR/GMR/TMR: accurate</text>
    <rect x="204" y="150" width="166" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="291" y="168" text-anchor="middle">Hall: cheaper · one class lower</text>
  </g>
  <text x="297" y="202" font-size="12" fill="var(--text-2)" text-anchor="middle">weaknesses: temp drift and stray fields — differential structures and shielding fight back</text>
</svg>
```

### 一句话
The magnetic encoder turns angle into quadrature signals with "magnet plus magnetoresistive/Hall elements" — small, cheap, tolerant; the default position answer for small and mid motors. It is contactless and single-turn absolute, and what it fears is stray fields and drift, not dirt.

### 使用场景
**什么时候用**
- EPS, e-pumps, cockpit actuator position feedback
- Small/mid motors in mild-to-moderate environments, cost-sensitive
- Absolute angle in compact packages, position known at power-up
- Rotor position for motor commutation and field orientation (see [[foc-control]])
- Multi-pole rings that also give speed and direction

**什么时候不用**
- Motor-bay heat and grime — the resolver is tougher
- Ultra-precision servo — optical wins
- Installations without stray-field treatment
- Multi-turn absolute angle without backup power
- Very high speed where bandwidth and latency leave no margin
- High vibration where the magnet fixing is not proven

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: The magnetic encoder belongs to the sensitive-element stage — magneto-electric transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Resolver**：the resolver's electromagnetic structure endures harsh environments at size and cost (see [[resolver]]); the magnetic encoder is compact and cheap but fears strong stray fields — divide by environment and budget.
- vs **Optical encoder**：optical is most precise and most contamination-averse; magnetic is mid-precision and most contamination-tolerant — accuracy and environment tolerance trade inversely.
- vs **Hall switch**：a Hall switch outputs boolean on/off threshold crossings (speed counting); the magnetic encoder outputs continuous angle — measurement versus switching.
- vs **Incremental encoder**：an incremental encoder gives relative change only and needs homing; a single-turn magnetic encoder is absolute and knows the angle at power-up — absolute versus incremental is an output convention, orthogonal to the transduction principle, and both magnetic and optical families offer both.

### 选择题
An EPS assist motor occasionally jitters; the magnetic encoder's reading jumps, timed with high-current battery charge/discharge. The most likely root cause?
- A. Magnet demagnetization
- B. Stray magnetic fields from the high-current loop disturbing the sensing element — shielding and routing needed
- C. Conversion chip compute shortage
- D. Motor bearing wear
答案: B
解析: "Jumps timed with bus current" is the stray-field fingerprint — high-current loops superimpose fields on the sensing magnet; shielding and routing (distance, differential structures) are the fix. Demagnetization (A) is gradual and permanent, not event-correlated.

### 接下来学什么
- [[resolver]] —— the harsh-environment partner
- [[hall-current-sensor]] —— the same Hall principle measuring current
- [[smart-actuator]] —— the downstream consumer of encoder data
- [[sensor-overview]] —— the sensor family at a glance
- [[foc-control]] —— the motor control that finally uses the angle

### 来源
- Magnetic encoder white paper (name reference)
- Position sensor application notes (name reference)
