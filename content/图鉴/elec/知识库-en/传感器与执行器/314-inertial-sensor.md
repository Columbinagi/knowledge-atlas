## 314. Inertial Sensor

- id: `inertial-sensor`
- 主题: `t3`

### 你可能会说

> With no external reference, how does the car know "how sharply it is turning"?

### 是什么
Inertial sensors (the family measuring specific force and angular rate — accelerometers for linear acceleration, gyroscopes for rotation) are the vehicle's internal reference frame. They exist because chassis stability, airbag triggering and automated-driving positioning all need motion perception independent of the outside world: wheel speed slips, satellites drop, but inertial measurement is always on board. They output rates of change rather than absolute position — acceleration and angular rate must be integrated and fused before they become velocity, position and attitude, which is why inertial sensing is "accurate short-term, drifting long-term".

### 别名
Accelerometer、Gyroscope、IMU (inertial measurement unit)、Six-axis/nine-axis sensor、Motion sensor

### 正文分点
#### Principle
The accelerometer measures "specific force" (support force plus gravity), not pure acceleration — at rest it reads gravity's direction (why it doubles as a tilt sensor), in motion the reading needs solving. The MEMS gyroscope (Coriolis scheme, see [[mems-sensor]]) measures angular rate. An IMU packages three accelerometer axes plus three gyro axes (six-axis); adding a three-axis magnetometer makes nine. Dead reckoning (integrating acceleration twice into position) works in theory, but MEMS noise makes the integral diverge fast — so vehicular inertial navigation only supplies "short-term high-rate supplementation"; long-term positioning still leans on satellites and wheel speed.

Specific force is strictly the resultant of "support force minus gravity": the proof mass is held by springs, and at rest the force it feels equals gravity, pointing up — hence a reading of 1 g. When tilted, the sensitive-axis component follows g·sinθ, near-linear at small angles, which is exactly why an accelerometer doubles as a tilt sensor. Treating the at-rest reading as "zero acceleration" misreads the gravity projection as motion.

A MEMS gyro has a drive-and-sense structure: drive combs keep the proof mass vibrating at a fixed frequency; when the body rotates, the Coriolis force couples that vibration into the orthogonal sense direction and a capacitance change converts into angular rate. It outputs angular rate, not angle; bias is a constant offset on the rate, and once integrated it becomes an angle error growing linearly with time and, after a second integration, a position error growing with the square of time — the root reason for "short-term inertial, long-term external". The magnetometer in a nine-axis IMU provides absolute heading and holds down heading drift, but it is easily disturbed by the body's steel and by currents, so it only offers low-frequency corrections.

#### What it does
Chassis stability (yaw rate and longitudinal acceleration — ESC's core inputs), airbag trigger criteria (crash deceleration), short-term positioning supplement when satellites drop (dead reckoning), dynamic suspension and seat adjustment.

ESC is the biggest user: it reads yaw rate to judge whether the car is actually turning as the driver intends, uses longitudinal and lateral acceleration to estimate lateral grip, and combines steering angle and wheel-speed differences to spot oversteer, understeer and sudden friction changes, then acts on single-wheel braking and drive torque. With wheel speed alone, slip and lock blur "the car is turning" and "the wheel is turning" together.

Airbags read crash deceleration: frontal bags look at the amplitude and duration of longitudinal deceleration; side bags often use door-cavity pressure sensors or lateral acceleration (see [[pressure-sensor]]). This use is hardest on range and bandwidth — the crash pulse completes in tens of milliseconds, and the sensor must catch the shape before saturation clips it, not just report a peak.

Automated driving uses the IMU as a short-term dead-reckoning source when satellites drop: after a tunnel, urban canyon or underground garage loses the fix, inertia maintains position and attitude until the satellite returns and fusion corrects it; pitch and roll also feed camera/radar calibration and slope judgment. Suspension and comfort systems use body acceleration to schedule damping.

#### Key metrics or failure modes
Four anchors: bias stability (static reading drift — the root of integral error; navigation and consumer grades differ by orders of magnitude), bandwidth (airbag triggering wants milliseconds), range (crash measurement needs hundreds of g), noise density. Typical failure scene: bias drift lets "a parked car appear to be turning" — chassis systems intervene wrongly; power-up bias calibration and cross-sensor consistency checks are the standard backstops. The four pull against each other — a larger range costs resolution, higher bandwidth raises noise; selection ranks them by the real duty cycle rather than maximizing all.

Bias and bias stability are not the same thing: bias is the fixed offset at power-up and can be calibrated out; bias stability describes how that offset wanders over time at constant temperature, usually in °/h and mg. There are also temperature drift, scale-factor error, cross-axis coupling and vibration rectification error; bias stability is the deadliest for integrated positioning.

Failures sort into three mechanisms: electrical (supply droop, ground shift, connector contact, communication checksum), mechanical (bracket loosening, potting cracks, mounting-angle change, water ingress), device (bias out of spec, sensitivity loss, growing cross-axis coupling). Criteria can be specific: at rest the acceleration magnitude deviating from 1 g → bias or mounting-angle issue; while driving straight, wheel-speed difference zero but yaw rate non-zero → gyro bias; yaw rate persistently disagreeing with "speed × steering angle ÷ wheelbase" → calibration or mounting direction. Power-up self-test, continuous self-test and cross-sensor consistency checks are the three backstops.

#### Key parameters and typical magnitudes
Start with grades: consumer bias stability on the order of tens to hundreds of °/h, industrial on the order of a few to tens of °/h, automotive graded by vehicle life and temperature range, navigation grade (fiber-optic and ring-laser gyros) reaching below 0.01 °/h (all indicative magnitudes; the industry's conventions are not uniform). Prices spread by the same orders of magnitude — the premium for "high precision" is worth it only when the integration time really is that long.

Typical automotive IMU magnitudes (indicative, subject to the datasheet): yaw-rate range around ±100 °/s, bias stability a few to tens of °/h, noise density in °/s/√Hz; accelerometer range a few g for chassis control and hundreds of g for crash measurement, noise density in μg/√Hz; output update rate 100–1000 Hz and bandwidth tens to hundreds of Hz; operating temperature designed to −40 to +125 °C; digital resolution on the order of 16 bits.

Reading a datasheet means separating four things: bias (calibratable), bias stability (decides integral drift), noise density (sets the resolution floor) and scale-factor error (proportional error at large signals); then temperature range, drift coefficients, cross-axis coupling and start-up time. The interface belongs in the parameter table too: SPI inside the board, CAN or CAN FD on the vehicle bus (see [[can-fd]]), SENT for point-to-point safety links (see [[sent-interface]]).

#### Mounting and calibration
Mounting position and direction decide half of field performance. Stay close to the centre of gravity: yaw rate is the same anywhere on a rigid body, but off the centre the accelerometer picks up centripetal acceleration and rotation coupling; also keep away from motors, inverters and high-current harnesses as heat and field sources. Mount along the vehicle frame's datum face and arrow — a reversed or tilted unit flips symbols and axes while self-test still passes.

Fixing and damping are designed together: the bracket must be stiff enough, with its first mode away from road excitation and the main body/suspension vibration bands; soft damping blocks high frequency but introduces low-frequency rocking, which hurts attitude measurement. Connectors must resist loosening, water and corrosion; keep harness fixings away from high-current loops (see [[emc-overview]]).

Calibration has three layers: end-of-line static bias calibration; production-line rate-table or six-position calibration of scale factor, axis non-orthogonality and mounting angle; and vehicle-level frame alignment with temperature-compensation verification. In service there is an online estimate: in steady straight running with near-zero wheel-speed difference, the long-term mean yaw rate is treated as slow bias — the second correction beyond power-up bias calibration.

After installation verify consistency: in steady-state cornering the yaw rate should match "speed × front-wheel angle ÷ wheelbase"; running straight, wheel-speed difference and yaw rate should both be near zero; at rest the acceleration magnitude should be near 1 g. If the three disagree, check mounting and calibration before suspecting the device.

#### When not to use it
Navigation-grade needs are beyond MEMS; a single-axis accelerometer suffices for static tilt — pick the grade by need, don't pay for "full set". Beyond that: for long-term absolute positioning, inertial can only be one input in the fusion; vibration and shock beyond spec without damping or calibration will fail first in the mechanics; near strong interference with no way to isolate the harness, fix EMC before talking accuracy; and where functional safety is required, a single IMU is not redundancy — design backup and degradation along [[redundancy-architecture]] and [[fail-operational]].

#### Boundary
This card covers the inertial sensor itself: the measurement principles of specific force and angular rate, the parameter system, mounting and calibration, failure criteria. MEMS process and structure belong to [[mems-sensor]]; amplification, filtering and linearization to [[signal-conditioning]]; protocol links to [[sent-interface]] and [[can-fd]]; the functional-safety frame to [[asil-functional-safety]]; redundancy and fail-operational design to [[redundancy-architecture]] and [[fail-operational]]; vibration life and reliability validation to [[vibration-fatigue]] and [[reliability-testing]]; EMC and shielding/routing to [[emc-overview]], [[shielding-design]] and [[pcb-layout-emc]]. Vehicle-level placement and model differences belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="IMU six-axis composition: three accelerometer axes reading specific force (gravity direction at rest), three gyro axes reading angular rate, data feeding inertial solving as a short-term supplement, bias stability annotated as the integral-error culprit">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">IMU: the vehicle's internal reference</text>
  <rect x="30" y="60" width="110" height="70" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="85" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">3-axis accelerometer</text>
  <text x="85" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">reads specific force</text>
  <text x="85" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">gravity at rest</text>
  <rect x="160" y="60" width="110" height="70" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="215" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">3-axis gyroscope</text>
  <text x="215" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">reads angular rate</text>
  <text x="215" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">Coriolis principle</text>
  <path d="M 140 95 h 20" stroke="var(--gray-4)"/>
  <rect x="300" y="60" width="80" height="70" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="340" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">IMU six-axis</text>
  <text x="340" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">+ magnetometer = 9</text>
  <path d="M 270 95 h 30" stroke="var(--gray-4)"/>
  <rect x="70" y="160" width="260" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="264" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">dead reckoning: short-term supplement only; long-term = satellites + wheel speed</text>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">bias stability = integral-error culprit · grade by need</text>
</svg>
```

### 一句话
Inertial sensors are the vehicle's always-on motion reference — accelerometers read specific force, gyros read angular rate, and bias stability decides how long their short-term navigation holds.

### 使用场景
**什么时候用**
- Chassis stability control and airbag trigger criteria
- Short-term dead reckoning when satellites drop
- Attitude input for suspension and comfort systems
- Body attitude and slope judgment (pitch, roll)
- Crash-event detection and dashcam event locking

**什么时候不用**
- Long-term absolute positioning — integrals diverge, supplement only
- Single tilt need — one accelerometer axis suffices
- Navigation-grade accuracy — MEMS grade falls short
- Vibration/shock beyond spec and no way to damp
- Strong interference with no way to isolate the harness

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: Inertial sensors belong to the sensitive-element stage — MEMS's largest family

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Acceleration vs specific force**：the accelerometer reads support force plus gravity — at rest it reads gravity; using it as a pure accelerometer miscomputes, tilt sensing exploits exactly this.
- vs **Gyroscope vs angle sensor**：a MEMS "gyroscope" outputs angular rate (a rate gyro), integrating for angle — the name-output mapping is often misread.
- vs **IMU grades**：consumer/industrial/navigation bias stability differs by orders of magnitude, so do prices — grade by application, not by "high-precision" label.
- vs **IMU vs inertial navigation system**：an IMU outputs raw angular rate and specific force; an INS is "IMU plus solving plus satellite and wheel-speed fusion" — buying the device is not buying usable positioning; calibration and solving are half the system.

### 选择题
A parked vehicle occasionally triggers chassis intervention; trace shows IMU gyro bias drift. The explanation and remedy?
- A. Replace the IMU chip outright
- B. Bias drift makes a stationary car appear to rotate — power-up bias calibration plus cross-sensor consistency checks
- C. Wheel-speed sensor fault
- D. Steering gear fault
答案: B
解析: At rest the gyro output should be zero; bias drift fabricates a rotation signal. Bias calibration and consistency checks (wheel speed should agree with yaw rate) are the standard treatment; replacement (A) only when drift exceeds spec.

### 接下来学什么
- [[mems-sensor]] —— the process mother of accelerometers and gyros
- [[sent-interface]] —— the transport protocol for safety inertial data
- [[asil-functional-safety]] —— the safety frame of airbag criteria
- [[sensor-overview]] —— the sensor family at a glance
- [[reliability-testing]] —— validation of vibration, temperature and life
- [[redundancy-architecture]] —— backup thinking beyond a single IMU

### 来源
- Inertial navigation and sensors textbook (name reference)
- Automotive IMU product white paper (name reference)
