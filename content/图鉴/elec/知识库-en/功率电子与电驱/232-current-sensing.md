## 232. Current Sensing

- id: `current-sensing`
- 主题: `t2`

### 你可能会说

> The current loop must "see" the current to command torque — how is that eye built?

### 是什么
Current sensing converts tens-to-hundreds-of-amps power currents into controller-readable signals, via two mainstream routes: shunt resistors (the drop across a known resistance gives the current directly) and magnetic sensors (Hall/fluxgate perceiving the current's magnetic field). It exists because FOC's current loop needs precise instantaneous three-phase values every cycle — sensing accuracy and bandwidth write directly into control quality — while the sensing stage must also survive the power stage's harsh electrical environment. Start selection with three questions — which path, how accurate and how fast, can the part sit in the power path — the answers basically lock the route.

### 别名
Current sampling、Current transducer、Phase-current measurement

### 正文分点
#### Principle
Shunt route: a milliohm resistor in the power path, its drop amplified by an isolated amplifier to the controller — cheap, linear, high bandwidth; but the resistor self-heats (loss scales with current squared), so dissipation and drift must be budgeted at high current. Magnetic route: Hall elements or fluxgates perceive the field around the conductor, galvanically isolated by nature (nothing inserted into the power path) — lossless at high current, but accuracy, drift and bandwidth trail the shunt. The route choice is fundamentally "loss tolerance versus isolation need".

The shunt chain runs resistor → tap → isolation → conversion: the drop is only tens of millivolts (typical magnitude), so a Kelvin four-wire connection removes the lead resistance before filtering and isolation feed the ADC. The hard part is common mode — at every switching instant the sample point's potential to ground jumps by thousands of volts per microsecond (typical magnitude); if the isolator's common-mode transient immunity falls short, the output gets "kicked" into spikes. The shunt itself is imperfect too: residual inductance, thermal EMF and copper's temperature coefficient (about 0.4%/K, typical magnitude) all add error, so a low-TCR alloy is chosen.

#### Sampling chain and topologies
Phase-current sampling splits into three topologies by shunt placement: the three-shunt topology puts one shunt in each lower bridge arm — inside the zero-vector window all low-side switches conduct and all three phases can be read, making it the most common choice in automotive drives; the two-shunt variant senses only two phases and reconstructs the third from "the three phase currents sum to zero"; the single-shunt variant places one shunt in the DC bus only — lowest cost, but the three phases must be "pieced together" with PWM phase shifting and vector combinations, and at extreme modulation index the usable window narrows and reconstruction error grows.

Sampling must be synchronized with PWM: ringing near the switching edge, dead time and freewheeling all pollute the reading, so the sample point usually sits mid zero-vector, triggering the ADC after the transient decays; window width, conversion time and dead time squeeze each other, and without sync the switching ripple aliases into the current loop as fixed-frequency "phantom ripple".

#### What it does
Three posts: phase-current sensing (FOC's core input, see [[foc-control]]), bus-current sensing (power and efficiency accounting, overcurrent protection), and battery-current sensing (SOC estimation input — the hardware companion of the nev battery topic). High-precision fluxgate designs also meter DC fast-charge posts.

The three posts make different demands: phase current must be "fast and linear" — it closes the loop every cycle, so bandwidth and phase delay set the stability margin; bus current must be "accurate and steady" — average and peak values; battery current must be "wide-range and low-drift" — SOC integration is extremely sensitive to small long-run errors. One sensor rarely satisfies all, so a traction controller usually carries at least a phase pair and a bus sensor. Sensing and protection divide the work: sensing hands over trustworthy numbers, protection decides the limit and acts (see [[power-fault-protection]]); with weak accuracy, protection can only raise thresholds and a real fault arrives one step late.

#### Key metrics or failure modes
Five anchors: accuracy (full-temperature error — drift is the top enemy), bandwidth (the loop needs hundreds-of-microseconds response — 100 µs-scale timing), isolation (inserted into the power path or not), offset drift (zero drift becomes torque error directly), and dynamic range. Typical failure scene: phase-sampling offset drift — the FOC input carries a "false offset", the controller compensates wrongly, heard as "idle current hum and low-speed torque ripple"; zero-current calibration is the first check.

Split into error terms: offset error dominates at small currents and decides how accurate low-speed torque is; gain error shows only at high current and decides peak torque and power accounting; non-linearity skews the ratio in mid-range; drift pushes all three with temperature. Budget over the full temperature range and full scale, not at a single room-temperature point. Crosstalk must be managed too: with three phase busbars side by side, a neighbour phase's large current can leak into this phase's reading through the magnetic path or a ground loop.

#### When not to use it
Where closed-loop current control is unnecessary (open-loop fans, simple switched loads), high-precision sensing is cost waste; small low-voltage circuits use the MCU's built-in sampling directly. For short-circuit protection only, desaturation detection or a fuse is more direct than a high-accuracy chain; for temporary qualitative waveform checks, a Rogowski coil suffices — no automotive-grade sensor needed.

#### Key parameters and typical magnitudes
Shunt resistance tracks current rating: milliohm level for tens-of-amps actuators, tens to hundreds of micro-ohms for hundreds-of-amps drives (all typical magnitudes). Dissipation still has to pass: at 0.1 mΩ and 300 A the drop is 30 mV and the dissipation 9 W (calculated value) — those watts must enter the thermal budget (see [[power-thermal-design]]), and high-current designs often parallel shunts or use busbar shunts to conduct heat away.
On the magnetic route, open-loop Hall accuracy sits at a few percent of full scale, closed-loop Hall at the one-percent level, and fluxgates have the smallest zero drift but only kHz-level bandwidth (all typical magnitudes); Rogowski coils measure AC only. Isolation withstand voltage is graded by platform voltage and safety level — the datasheet and safety requirements govern.

#### Isolation and safety
Why isolation is mandatory: the power-stage ground is high voltage, the controller and low-voltage-system ground is low voltage, and at every switching instant the potential difference between them adds common-mode jumps; without isolation, HV noise enters the MCU directly — readings distort at best, interfaces break down at worst. The barrier can sit on the amplifier side (isolated amplifier or isolated modulator) or on the ADC side — the latter transmits digital signals and rejects interference better.
Current sensing also carries a safety role: torque monitoring needs an independent, trustworthy current feedback (see [[asil-functional-safety]], [[safety-mechanisms]]), so dual sensing paths or a cross-check between phase and bus currents are common.

#### Implementation and calibration
Production calibration has three steps: zero-current calibration (record each phase's zero with current definitely absent and store it in non-volatile memory), gain calibration (scale with a known current source or bench load), and temperature compensation (built into the device or a controller look-up table). Zero-current calibration comes first because offset error is amplified most at low speed and small torque; online zero-drift monitoring compares readings during standstill, precharge and other current-definitely-zero conditions.
Layout is the other half: shunt taps must be Kelvin, paired and equal-length, away from heat sources and strong fields; the three phases share one trigger and one reference. On the software side it is a "filtering versus bandwidth" trade: a first-order low-pass suppresses noise but lags phase, so usually only light averaging is applied to samples and heavy filtering is left to the protection path.

#### Quality, defects and acceptance criteria
Field defects fall into four classes: offset type (thermal EMF, solder stress, device aging) showing low-speed torque ripple, idle current hum and three-phase asymmetry; gain type (shunt resistance drift, amplifier gain, ADC reference) showing torque deviation at high current and power-accounting error; dynamic type (sampling window hitting ringing, excess filter phase, unsynchronized sampling) showing current-loop oscillation and periodic ripple at particular speeds; hardware type (open or shorted tap wires, isolation failure, connector contact resistance growth) showing reading jumps or outright saturation.
Acceptance turns these into testable lines: each phase reads within tolerance at zero current; the three phase currents sum toward zero (Kirchhoff check, which catches a single-phase failure); reconstructed phase current matches bus current in steady state; monitoring enters derating or a safe state as expected under fault injection (see [[power-fault-protection]]). Thresholds follow the project's technical agreement.

#### Boundaries and adjacent content
Boundary: this card covers only route trade-offs, the sampling chain, parameters and criteria for power-side current sensing. Hall device principles belong to [[hall-current-sensor]], signal conditioning to [[signal-conditioning]], isolated supply to [[isolated-supply]], PWM timing and dead time to [[pwm-modulation]], the current loop to [[foc-control]], the inverter and bus to [[traction-inverter]], gate drive to [[gate-driver-ic]], power-stage cooling to [[power-thermal-design]], module packaging to [[power-module-packaging]], protection and derating to [[power-fault-protection]], battery sensing to [[battery-afe]], functional safety to [[asil-functional-safety]], calibration frameworks to [[xcp-calibration]], and vehicle-level torque distribution to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two sensing routes: the shunt — a milliohm resistor in the power path, drop amplified across isolation to the controller, annotated with heating and drift; the Hall route — conductor through a magnetic ring sensed by a Hall element, naturally isolated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Two "eyes" on the current</text>
  <rect x="30" y="46" width="90" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="75" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">shunt resistor</text>
  <text x="75" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">milliohm · in the path</text>
  <rect x="140" y="46" width="80" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="180" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">isolated amp</text>
  <text x="192" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">drop → signal</text>
  <rect x="240" y="46" width="60" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="270" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">controller</text>
  <line x1="120" y1="69" x2="140" y2="69" stroke="var(--gray-4)"/>
  <line x1="220" y1="69" x2="240" y2="69" stroke="var(--gray-4)"/>
  <text x="0" y="112" font-size="12" fill="var(--text-2)">pros: linear · high bandwidth · cheap　　cost: I²R heat · drift</text>
  <rect x="30" y="140" width="90" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="75" y="162" font-size="12" fill="var(--text-2)" text-anchor="middle">Hall / fluxgate</text>
  <text x="89.1" y="178" font-size="12" fill="var(--text-2)" text-anchor="middle">magnetic ring · not in path</text>
  <rect x="140" y="140" width="80" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="180" y="162" font-size="12" fill="var(--text-2)" text-anchor="middle">conditioning</text>
  <rect x="240" y="140" width="60" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="270" y="162" font-size="12" fill="var(--text-2)" text-anchor="middle">controller</text>
  <line x1="120" y1="166" x2="140" y2="166" stroke="var(--gray-4)"/>
  <line x1="220" y1="166" x2="240" y2="166" stroke="var(--gray-4)"/>
  <text x="0" y="210" font-size="12" fill="var(--text-2)">pros: isolation · lossless at high I　　cost: bandwidth · offset drift</text>
</svg>
```

### 一句话
The two sensing routes each pay their own tax — the shunt pays in heat, the Hall pays in drift; FOC's control quality consumes exactly that difference.

### 使用场景
**什么时候用**
- High-bandwidth, high-accuracy sampling for the FOC phase-current loop
- Bus current and power accounting
- Isolated high-current measurement (magnetic route)
- Redundant current measurement tied to torque monitoring and functional safety
- Low-side shunt sampling for cost-sensitive volume drives (three-shunt / single-shunt)

**什么时候不用**
- Open-loop loads with no current loop — precision is waste
- Small low-voltage circuits — MCU built-in sampling suffices
- Short-circuit protection only — desaturation detection or a fuse is more direct
- Qualitative waveform checks only — a Rogowski coil needs no automotive-grade sensor

### 主线位置
当前: 3
标题: Power chain: battery to wheels
说明: Current sensing belongs to control and modulation — the closed loop's eyes

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Hall current sensor (device card)**：the sensor topic covers device principle and specs (see [[hall-current-sensor]]); this card covers route selection in power applications — the application view.
- vs **Voltage sensing**：current sensing must insert or magnetically couple; voltage sensing only parallels — access and safety differ completely.
- vs **BMS current sensing**：battery-side sensing serves SOC estimation (nev battery topic); power-side serves torque control — same quantity, different purposes and accuracy demands.
- vs **Desaturation detection**：desaturation watches whether a switch's on-state drop rises abnormally — a fast short-circuit protection; this card measures continuous current amplitude and waveform — the two cannot replace each other.

### 选择题
A motor hums at idle with low-speed torque ripple; FOC debugging finds a fixed offset in phase-current sampling. The explanation and handling?
- A. Interturn winding short
- B. Sampling offset drifted into the control loop producing compensating errors — run zero-current calibration and audit sensor drift specs
- C. Bus voltage too high
- D. PWM frequency too high
答案: B
解析: "Offset at idle → ripple at low speed" is the signature of sampling offset inside the current loop — the controller compensates the offset as real current; calibration and drift audits come first. A is hardware damage, C/D do not create fixed offsets.

### 接下来学什么
- [[foc-control]] —— the consumer of the data: the current loop
- [[hall-current-sensor]] —— the magnetic route's device principle
- [[power-fault-protection]] —— the data also guards protection

### 来源
- Current sensing application notes (name reference)
- Motor controller sampling design material (name reference)