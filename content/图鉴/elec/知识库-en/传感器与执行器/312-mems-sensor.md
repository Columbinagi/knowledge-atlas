## 312. MEMS Sensor

- id: `mems-sensor`
- 主题: `t3`

### 你可能会说

> "MEMS" sounds exotic — isn't it just a tiny machine etched onto a chip?

### 是什么
MEMS (micro-electro-mechanical systems — movable microstructures manufactured on silicon with semiconductor processes, micron-to-millimeter scale, integrated with circuits on the same die or package) is the platform that "builds machines into chips". It exists because pressure, acceleration and rotation once demanded precision mechanics; semiconductor batch processing puts them into fingernail-sized chips, revolutionizing consistency, cost and size simultaneously.
What separates MEMS from ordinary integrated circuits is the word "movable": besides transistors, the chip contains suspended proof masses, diaphragms, comb fingers or micromirrors. Those structures must move freely in the finished product, so half the difficulty lies in manufacturing (etching the structures and releasing them) and half in packaging (keeping stress, moisture and particles from locking the structure down).

### 别名
Micro-electro-mechanical systems、Silicon micromachined sensors、Micromechanical devices、Microsensors

### 正文分点
#### Principle
The core process is "etch and release": first build the structural layer (movable proof mass, diaphragm, comb fingers), then sacrificially etch away the support underneath so the structure floats. Accelerometer: the proof mass displaces relative to the frame under acceleration, comb capacitors detect the displacement. Gyroscope: the mass is driven into oscillation, the Coriolis force generates an orthogonal vibration proportional to angular rate, again detected by capacitance. All MEMS inertial devices ride on one trick — "capacitive detection of micro-displacement".
How the structure is made: bulk silicon processing uses deep reactive ion etching to cut high-aspect-ratio structures tens to hundreds of microns thick — a large proof mass and strong shock resistance; surface micromachining deposits thin films and releases them from a sacrificial layer, giving structures only a few microns thick that integrate more easily with circuits. Automotive inertial devices mostly take the bulk-silicon or bonded route: the thicker the structure, the better it survives road shocks.
How capacitance reads displacement: a comb capacitor changes with overlap area and gap; when the proof mass moves, one gap shrinks and the other grows, and differential capacitance is approximately proportional to displacement over the tiny travel range — the differential arrangement cancels most common-mode drift and parasitic capacitance, which is why inertial devices generally use it. Displacement is only nanometres to microns, so the readout circuit must resolve extremely small capacitance changes.
Open loop versus closed loop: open-loop readout is simple, but the capacitance-displacement relation is nonlinear and linearity suffers near full range; closed loop (force balance) uses electrostatic force to hold the proof mass at null and reads the restoring force instead of displacement, giving better linearity and bandwidth at the cost of circuit complexity. Automotive high-precision inertial devices commonly run closed loop.
Why a gyroscope needs a vacuum: the gyroscope sustains a constant-amplitude drive-mode oscillation and the Coriolis force couples energy into the sense mode; air damping drains vibration energy, so vacuum packaging raises the Q factor and only then does noise come down. If the vacuum leaks, Q drops and noise rises with bias drift — the causal chain for diagnosing a leak.

#### What it does
Three product families: inertia (accelerometers and gyroscopes, see [[inertial-sensor]] — airbag triggering, chassis stability, positioning aid), pressure (see [[pressure-sensor]]), microphones (cabin voice). MEMS is the general platform of sensor chip-ization — "whatever mechanics can be etched can be MEMS-ized".
Beyond the three families, MEMS has grown optical and acoustic microstructures: micromirrors steer a scanning beam and serve HUD and some LiDAR optical paths (see [[lidar-sensor]]); gas sensors put a sensing film on a micro-hotplate for early battery thermal-runaway detection (see [[gas-sensor]]). The manufacturing base stays the same.

#### Process and packaging
Main process flow: thin-film deposition → lithography → etching (DRIE or wet) → sacrificial-layer release (with critical-point drying afterwards so surface tension does not stick the structure to the substrate) → cap bonding (silicon-glass or silicon-silicon bonding to form a cavity) → vacuum sealing and getter activation → dicing → packaging. Particles and stress from every step carry through to the finished part.
Dual-chip versus single-chip: most automotive MEMS co-package a MEMS structure die with an ASIC conditioning die — structure and circuit each use their best process; a few products integrate monolithically, smaller but harder to co-optimize. Wafer-level packaging builds caps and interconnects on the wafer and is the main route to smaller size and lower cost.
Packaging is where a half-product becomes a product: molding compound, die-attach adhesive, substrate and solder all have thermal expansion coefficients far larger than silicon, so temperature change pushes stress into the silicon structure; stress-isolation trenches and low-stress materials keep it out. Pressure sensors add media isolation (oil-filled with a stainless diaphragm), microphones need a sound port and back cavity.
Process windows and yield: under-release leaves sacrificial residue, over-release damages anchors; bonding alignment sets cavity and electrode position; vacuum level and getter activation temperature set long-term Q. Automotive lines therefore make particle control, hermetic leak testing (helium), thermal cycling and vibration screening mandatory (see [[reflow-soldering]], [[functional-eol-test]]).

#### Key metrics or failure modes
Four anchors: noise density (the ceiling of micro-displacement detection — noise sets the smallest measurable signal), range-bandwidth trade (mass stiffness sets both), temperature stability (structural stress and capacitance offset drift), and packaging stress (mold stress transmitted into the silicon structure shifts the zero — automotive MEMS packaging is a key process). Typical failure scene: post-reflow mounting stress shifts the zero — "zero off at power-up, shifting again after thermal cycles"; check the correlation between zero and temperature.
Metrics come in three layers: how small a signal can be measured — noise density (accelerometers in μg/√Hz, gyroscopes in °/s/√Hz, lower is better, and grades can differ by more than an order of magnitude); how accurate — bias, sensitivity, cross-axis sensitivity and drift over the full temperature range, where automotive requirements are often a grade tighter than consumer (typical magnitude); and how long it lasts — range, shock limit and life.
Range and bandwidth trade against each other: the natural frequency of the mass-spring system sets the bandwidth ceiling, and a stiffer structure with larger range turns the same displacement into a larger acceleration reading, which worsens resolution. Airbag judgement must capture millisecond high-g waveforms, so it picks high range and higher bandwidth; chassis control only follows low-frequency body motion, so it picks small range and low noise.
Failure modes fall into three buckets — structure, package, circuit:
- Structure: overload or drop slams the proof mass into its stops, causing fracture or stiction — output sticks or bias jumps; particles entering the moving gap also jam it.
- Package: mounting and reflow stress shift the bias (the "zero offset after reflow" scene above), a leaking cavity lowers Q, moisture changes parasitic capacitance and leakage, microphone sound ports clog, pressure diaphragms crack under hydraulic shock.
- Circuit: ESD damage to the readout (see [[esd-protection-chip]]), broken bond wires, cracked solder joints.
Troubleshooting order: first check bias versus temperature, then whether the noise floor rose overall (leak or circuit noise), then use self-test to separate a stuck structure from a broken circuit, and finally swap parts for cross-checking.

#### How to choose and use it
Selection asks four questions: what physical quantity (decides the product family); range and bandwidth (decides the structural grade); accuracy (noise, bias, temperature drift, cross-axis — decides grade and cost); environment and mounting (temperature, media, space, EMC — decides package and interface). If any answer is missing, selection is guesswork.
Mounting is part of accuracy: mount inertial devices rigidly on a body or bracket reference point, away from vibration and heat sources; keep footprints away from PCB panel edges and screw holes so board bending does not stress the package; write the axis definition into the drawing and align axes at end-of-line. Pressure sensors need media compatibility; microphones need sound-port orientation and a waterproof membrane.
Calibration and self-test: factory calibration provides bias, sensitivity, cross-axis and temperature-compensation tables; power-on self-test uses electrostatic excitation to prove the structure moves and the readout chain works, common on safety parts; end-of-line calibration aligns the IMU axes with wheel speed, satellite and steering angle. Safety parts also need fault injection and diagnostic-coverage validation (see [[asil-functional-safety]]).
Interface and EMC: analog outputs need shielding, filtering and distance from power loops; digital interfaces (such as SPI) need protocol checks and checksums; safety parts often use point-to-point current interfaces with interference immunity and open-line detection (see [[emc-overview]]).
Upstream and typical combinations: upstream is wafer, process, packaging and calibration capability; downstream is ECU algorithms and fusion. Typical combinations: a six-axis IMU plus satellite and wheel speed for positioning redundancy; pressure MEMS plus a conditioning ASIC; microphone plus noise-cancellation algorithms.

#### When not to use it
Navigation-grade gyroscopes still belong to fiber/laser designs; extreme environments (very high temperature/pressure) stretch silicon structures — MEMS is the sweet spot of "good-enough accuracy at volume cost".
A few more boundaries: for metrology-grade long-term stability choose fiber-optic gyros or quartz accelerometers; for extreme shock or blast waveforms choose piezoelectric; for exhaust and combustion temperatures silicon structures and packages run out of range; for strongly corrosive media choose ceramic thick-film or metal diaphragms; when absolute angle is needed without integration and calibration, resolvers and encoders are more direct (see [[resolver]], [[magnetic-encoder]]). MEMS stays the sweet spot of volume, good-enough accuracy and small size.

#### Boundary
This card covers the MEMS process platform only: shared principles, packaging, the metric framework and failure attribution. Specific inertial roles and bias/bandwidth trade-offs belong to [[inertial-sensor]]; pressure principles and media compatibility to [[pressure-sensor]]; amplification, filtering and digitization to [[signal-conditioning]] and [[sent-interface]]; packaging and automotive qualification to [[ic-packaging]] and [[aec-q100]]; SMT reflow and end-of-line test to [[reflow-soldering]] and [[functional-eol-test]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="MEMS accelerometer principle: a proof mass on suspension beams with comb capacitors on both sides; acceleration displaces the mass and differential capacitance outputs the signal, with the etch-release process and noise density annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">MEMS: machines built into chips</text>
  <rect x="40" y="50" width="150" height="90" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="95" y="70" width="40" height="50" rx="4" fill="var(--brand)" opacity="0.5"/>
  <text x="115" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">proof mass</text>
  <g stroke="var(--gray-4)" stroke-width="1.5">
    <path d="M 80 70 h 15 M 80 120 h 15 M 135 70 h 15 M 135 120 h 15"/>
    <path d="M 95 80 h -6 M 95 92 h -6 M 135 80 h 6 M 135 92 h 6"/>
  </g>
  <text x="115" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">beams + comb capacitors</text>
  <path d="M 205 95 h 30" stroke="var(--gray-4)"/>
  <path d="M 235 95 l -8 -5 v 10 Z" fill="var(--gray-4)"/>
  <text x="243" y="76" font-size="12" fill="var(--text-2)">acceleration →</text>
  <rect x="270" y="70" width="110" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="320.8" y="90" font-size="12" fill="var(--text-2)" text-anchor="middle">differential capacitance</text>
  <text x="310.9" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">micro-displacement → signal</text>
  <text x="200" y="182" font-size="12" fill="var(--text-2)" text-anchor="middle">process: etch structure + sacrificial release</text>
  <text x="200" y="206" font-size="12" fill="var(--text-2)" text-anchor="middle">metrics: noise density · range/bandwidth · package stress</text>
</svg>
```

### 一句话
MEMS etches movable machines into silicon — giving acceleration, pressure and sound a manufacturing paradigm of "batch, cheap, consistent".

### 使用场景
**什么时候用**
- Inertial measurement (airbags, chassis, positioning aid)
- Miniaturized pressure sensing (see [[pressure-sensor]])
- Cabin voice pickup
- Selecting a measurement platform that needs volume consistency plus small size

**什么时候不用**
- Navigation-grade precision — fiber/laser gyros
- Extreme temperature/pressure — silicon limits
- Extreme-range shock measurement — piezoelectric fits better
- Strongly corrosive pressure media — ceramic or metal diaphragms

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: MEMS is the process platform of the sensitive-element stage — one trick, many products

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Traditional precision mechanics**：mechanical sensors are accurate but bulky and costly; MEMS offers good-enough accuracy at volume cost — "sweet spot" thinking.
- vs **MEMS and its package**：the silicon structure is half the product — package stress enters the structure directly (automotive MEMS packaging is key), select package and structure together.
- vs **MEMS microphone vs electret**：MEMS mics support automated SMT with high consistency and dominate the cabin — a classic process substitution.
- vs **MEMS device vs IMU module**：a MEMS is a die-and-package-level device; an IMU is a module of several MEMS devices plus calibration and structural parts — die-level and module-level metrics are not directly comparable.

### 选择题
A MEMS accelerometer shows a zero offset after reflow that shifts with thermal cycling. The most likely root cause?
- A. Etching process defects
- B. Package and mounting stress transmitted into the silicon structure — stress changes shift the zero
- C. Wrong sampling frequency
- D. Supply voltage ripple
答案: B
解析: "Appears after reflow + shifts with cycles" is the stress-drift fingerprint — mold and solder stress expands and contracts with temperature directly into the suspended structure; automotive MEMS packaging exists precisely for this.

### 接下来学什么
- [[inertial-sensor]] —— MEMS's largest product family
- [[pressure-sensor]] —— the same platform's pressure application
- [[signal-conditioning]] —— the conditioning of capacitive detection

### 来源
- MEMS technology textbook (name reference)
- Automotive MEMS application white paper (name reference)
