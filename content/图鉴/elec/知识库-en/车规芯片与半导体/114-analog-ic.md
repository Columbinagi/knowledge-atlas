## 114. Automotive Analog IC

- id: `analog-ic`
- 主题: `t1`

### 你可能会说

> Everyone talks about digital chips — what are all those quiet analog chips in the car actually doing?

### 是什么
Automotive analog ICs (circuits handling continuous voltage and current signals) translate between the real world and the digital world: amplifying weak sensor signals, converting voltages into digital values, driving reliable levels over long wiring. They exist because the physical world is continuous and the MCU only reads discrete numbers — the work of "amplifying cleanly and keeping interference out" is exactly what digital logic cannot do.

On the board it is almost invisible: a single part is so cheap it never gets its own line in the cost breakdown, its package is smaller than a grain of rice, yet it repeats once per signal path. It does not chase advanced process nodes — it chases accuracy, voltage withstand and long-term stability: digital chips save power and area through advanced nodes, analog chips keep linearity and reliability through mature processes and special devices.

### 别名
Analog devices、Analog front-end、Signal-chain ICs、Linear ICs、Analog and mixed-signal devices

### 正文分点
#### Principle
Analog design logic inverts digital thinking: digital circuits reduce voltage to 0 or 1, analog circuits must stay faithful across a continuous range — an amplifier must raise microvolt signals a thousand-fold without adding distortion, an ADC (analog-to-digital converter — slicing continuous voltage into digital steps) must hold accuracy across the full temperature range, and interface chips must preserve level margins over meters of wiring. Every specification is at war with continuous error sources: noise, offset, drift.

Most analog precision is bought with feedback: an op amp's open-loop gain is large (order of 100 dB), so once closed around a loop the gain is set by the external resistor ratio, device-to-device spread is suppressed by the high gain, and the remaining error concentrates in three places: offset, noise and finite bandwidth.

The other main thread is differential and common-mode. Sensors hang on long harnesses, and the common-mode interference the two wires pick up together is often far larger than the wanted signal; differential inputs and high common-mode rejection subtract that interference as a shared lift, which is why instrumentation amplifiers and current-sense amplifiers treat common-mode rejection as the first metric. It falls as frequency rises — how much rejection is left at high frequency is the real long-line capability.

Continuous quantities have no retransmission: a digital link can check and resend, but once an analog error enters the ADC, signal and error can no longer be told apart. So offset drifts with temperature (order of μV/K), gain drifts with temperature (order of ppm/K), and aging adds its share over life; chopping and auto-zeroing keep re-zeroing the amplifier to hold slow drift down, at the cost of switching ripple and chopper noise — back to the error budget again.

#### What it does
Three on-vehicle theaters: sensor signal chains (amplifiers, filters and ADC front ends turning millivolt sensor outputs into MCU-readable quantities), power and monitoring (voltage sensing, current sensing, window comparators), and bus physical layers (lifting logic levels onto differential lines). A control board typically carries as many analog parts as digital ones — they are just small and quiet.

By device family: op amps, instrumentation amplifiers, filters and analog switches handle amplification and selection; ADCs slice analog quantities into digital steps while DACs turn digital commands back into analog outputs; voltage references give the ADC the ruler's marks, and window comparators watch whether a supply rail crosses its limits; CAN, LIN and SENT transceivers lift logic levels onto the harness (protocols belong to the matching bus cards). These parts repeat per channel — stack dozens of channels and the real work is balancing every channel's error budget and protection.

#### Key parameters and typical magnitudes

Only typical magnitudes and directions are given here; the chosen part's datasheet governs, and different processes and automotive grades differ widely.

Open an analog datasheet and pull out six static and precision numbers first: ① input offset voltage — mV for a general-purpose op amp, μV for precision or zero-drift parts; it sets the zero-point error of a small-signal channel; ② offset drift — order of μV/K, with zero-drift architectures reaching tens of nV/K (indicative); ③ input noise — a few nV/√Hz to tens of nV/√Hz for low-noise op amps, given as two curves, low-frequency and broadband; ④ gain-bandwidth product — a few kHz to tens of MHz; leaving 5–10× margin above the highest signal frequency is common practice; ⑤ common-mode and power-supply rejection — 80–120 dB is common, falling with frequency, so read both the DC and high-frequency curves; ⑥ supply — 3.3 V and 5 V are common, with quiescent current from μA to mA.

Below those sit three numbers that decide system accuracy: ① ADC resolution — 10–16 bits is the common automotive range, but bits are not effective accuracy; subtract noise and distortion to get effective bits; ② reference — initial accuracy of tens to hundreds of ppm (parts in ten-thousands to parts in thousands) and drift of order ppm/K; it is the ruler for the whole sampling chain; ③ guaranteed-value basis — datasheet typicals are usually at 25 °C, while the full temperature range and end of life have separate guaranteed values; build the error budget from guarantees.

#### How to select and use

Selection works backwards from the error budget: ① define the signal — source impedance, amplitude, bandwidth, common-mode range; ② compute noise and resolution — translate the smallest resolvable change into ADC LSBs and confirm front-end noise does not drown it; ③ choose the topology — single-ended or differential, isolated or not, instrumentation amplifier or not; ④ add protection and diagnostics — clamping, current limiting, open- and short-circuit detection (see [[chip-level-safety]]); ⑤ fix the calibration plan — zero and gain calibration at end of line plus temperature compensation, flattening device spread once in production.

Hard rules in use: partition the layout between analog and digital so return currents do not cross the analog ground; keep the anti-aliasing filter right at the ADC input — too high a corner folds high-frequency noise into the band as phantom signals; decouple locally and give the reference its own supply; at long-line entries add RC and clamps against ESD and surge (see [[esd-immunity]]). Debug by measuring stage by stage — reference, front-end output, ADC code — to locate where the error enters.

One connection gives precision for free: ratiometric measurement — a potentiometer or bridge sensor's output is already proportional to its supply, so feeding the ADC reference and the sensor supply from the same source cancels slow supply drift in the ratio.

#### Key metrics or failure modes
Four anchors: offset and temperature drift (a wandering zero masquerades as sensor drift — in field diagnosis, "the sensor drifted" is usually front-end offset), noise (decides whether the ADC's least significant bit is trustworthy), bandwidth (how fast a signal can be followed), and common-mode rejection (how well long wiring resists interference). Typical failure scene: insufficient common-mode rejection lets motor-start current transients saturate the front end — the sampled value "sticks"; the fix path is front-end supply and layout, not sensor replacement.

Under automotive conditions three more points: read offset and drift as full-temperature and end-of-life guaranteed values; separate small-signal bandwidth from large-signal slew rate — with too little slew rate the output lags a step; outside the common-mode input range an amplifier turns non-linear or even inverts, distorting the output outright. Qualification and mechanism details belong to [[aec-q100]] and [[chip-failure-mechanisms]]; this card only says that analog failures show up as accuracy drift first and functional failure later.

#### When not to use it
When the MCU's built-in ADC can sample directly, skip the extra amplifier — every analog stage adds an error source. When a digital interface covers the distance and rate, do not force an analog long line. Analog ICs are instruments of precision and robustness, not defaults.

#### Failure criteria and field diagnosis

Five failure classes differ in criteria and troubleshooting path: ① output pinned to a rail (saturation) — common-mode interference, input overrange or abnormal front-end supply; check common-mode voltage and supply first, do not swap the sensor first; ② zero drift — the whole reading shifts and is non-zero at rest; if a restart restores it, suspect drift or calibration loss, and if it stays off check the reference and solder joints; ③ gain error — the slope is wrong after two-point calibration; check feedback resistors, range configuration and the reference; ④ more noise — check supply ripple, ground noise and shielding, and tell device noise growth from stronger external interference; ⑤ no output or a fixed value — open circuit, short, ESD damage or a cold joint; localise by substitution (another channel, another board) first, then do failure analysis (see [[field-failure-analysis]]).

The principle is to separate a signal problem from a device problem first: external interference and supply faults dominate the field, so measure common-mode, ground return and ripple before replacing parts.

#### Boundaries

This card covers the analog IC device family only: families, key parameters, selection and failure criteria. How sensors convert physical quantities belongs to [[sensor-overview]]; the methodology of amplification, filtering, linearisation and isolation belongs to [[signal-conditioning]]; supply distribution to [[pmic]]; power-switch driving to [[gate-driver-ic]]; current sensing to [[current-sensing]]; battery sampling to [[battery-afe]]; bus protocols and transceivers to [[can-bus]], [[lin-bus]] and [[sent-interface]]; EMC mechanisms to [[emc-overview]] and [[emi-filtering]]; automotive qualification to [[aec-q100]]. Use this card as the map of the analog device family, then follow the problem to its dedicated card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Analog signal chain: sensor millivolt output passes through amplifier, filter and ADC stages into the MCU, with offset drift and noise annotated as the enemies">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Analog front end: cleaning up the real signal</text>
  <rect x="18" y="86" width="62" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="49" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">Sensor</text>
  <text x="49" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">mV output</text>
  <path d="M 96 92 l 34 14 l -34 14 Z" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="106" y="76" font-size="12" fill="var(--text-2)" text-anchor="middle">Amplifier</text>
  <rect x="156" y="86" width="62" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="187" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">Filter</text>
  <text x="187" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">cut interference</text>
  <rect x="240" y="86" width="56" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="268" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">ADC</text>
  <text x="268" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">to digital steps</text>
  <rect x="320" y="86" width="62" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="351" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">MCU</text>
  <text x="351" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">digital world</text>
  <line x1="80" y1="112" x2="96" y2="106" stroke="var(--gray-4)"/>
  <line x1="130" y1="106" x2="156" y2="112" stroke="var(--gray-4)"/>
  <line x1="218" y1="112" x2="240" y2="112" stroke="var(--gray-4)"/>
  <line x1="296" y1="112" x2="320" y2="112" stroke="var(--gray-4)"/>
  <text x="184.8" y="170" font-size="12" fill="var(--text-2)" text-anchor="middle">Enemies: offset drift · noise · common-mode interference</text>
  <path d="M 49 138 q 0 26 57 28" fill="none" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">every added analog stage = one more error source</text>
</svg>
```

### 一句话
Analog ICs are the translators between physical and digital worlds — their entire value is amplifying weak signals cleanly and keeping interference outside the door.

### 使用场景
**什么时候用**
- Front-end amplification and filtering of weak sensor signals
- High-precision sampling (current, pressure) needing dedicated ADCs and references
- Long-distance transmission needing level shifting and differential drive
- Sensor ground and controller ground sit at different potentials, requiring differential measurement or isolation
- Safety-related channels needing independent monitoring and diagnostics (window comparators, two-channel comparison)

**什么时候不用**
- When the MCU's built-in ADC suffices — one less stage, one less error source
- Distances and rates a digital interface covers
- Switch-level detection with loose accuracy requirements and tight cost
- When the sensor already outputs a digital value (e.g. [[sent-interface]]), an analog front end is duplicated effort
- When only on/off detection is needed — a pull-up or pull-down plus an MCU digital input is enough
- Switching the main power path — that is the gate driver's and power device's job (see [[gate-driver-ic]])

### 主线位置
当前: 4
标题: Chips from requirement to vehicle
说明: The analog battlefield lives almost entirely in board integration — around MCUs and sensors

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Digital chips**：digital asks only 0/1 of voltage, analog must respect every value in between; the two complement on one board, but design disciplines are opposites.
- vs **Sensors**：the sensor converts a physical quantity into an electrical signal; the analog chip tidies that signal into a usable one — a broken sensor and a drifting front end are different faults with different diagnosis paths.
- vs **PMIC**：the PMIC manages one specific analog job — supply (see [[pmic]]); this card covers the signal chain. Both are analog, different departments.
- vs **Signal-conditioning front end**：signal conditioning is the methodology and circuit-level practice of amplification, filtering, linearisation and isolation (see [[signal-conditioning]]); this card covers the device family that implements those functions.

### 选择题
A pressure-sampling channel "sticks" during motor start and recovers when the motor settles. The most likely cause?
- A. The pressure sensor is physically broken
- B. The analog front end's common-mode rejection is insufficient — interference saturates the amplifier
- C. The MCU's built-in ADC is damaged
- D. The communication bus drops packets
答案: B
解析: "Stuck exactly during the interference burst, then recovering" is amplifier saturation — output pinned to the rail; a broken sensor would not recover with the interference, ADC damage is permanent, and bus drops are unrelated to the sampling channel.

### 接下来学什么
- [[pmic]] —— the analog family's other big member: supply management
- [[signal-conditioning]] —— the sensor topic's conditioning front end, a mirror of this card
- [[automotive-mcu]] —— who consumes the sampled result
- [[gate-driver-ic]] —— the last link turning analog control into a power-switch action
- [[aec-q100]] —— how these analog parts pass automotive qualification

### 来源
- Analog integrated-circuit design textbook (name reference)
- Automotive analog application notes (name reference)
