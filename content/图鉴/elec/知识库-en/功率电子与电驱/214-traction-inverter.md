## 214. Traction Inverter

- id: `traction-inverter`
- 主题: `t2`

### 你可能会说

> Every press of the pedal is this box working, right?

### 是什么
The traction inverter is the power-conversion stage that turns battery DC into three-phase AC with controllable frequency, amplitude and phase. It exists because a three-phase motor's speed and torque are determined by stator current frequency and amplitude, while the battery only supplies fixed DC; a programmable energy-form converter must stand between. In engineering it is often integrated with the motor and reduction gear into an e-drive assembly, but this card covers that power stage itself only — not the vehicle-level command chain and upper-layer strategies of a complete motor controller.

### 别名
Motor controller、E-drive controller、Drive inverter、MCU (motor control unit sense)、Inverter stage、Power stage

### 正文分点

#### Principle
The core is a three-phase bridge of six switches (two per phase): PWM orchestrates their switching sequence (see [[pwm-modulation]]) to chop the DC bus into three pulse sequences 120 degrees apart, which the motor windings' inductance filters into equivalent sinusoidal currents. What frequency and amplitude to output is decided by the field-oriented control algorithm (see [[foc-control]]) — "the inverter is the actuator, FOC is the commander". The DC-link capacitor absorbs switching current pulsations and is the key component for bus stability.

Why a square wave becomes a sine: a bridge leg has only two states — high side on or low side on — so the midpoint voltage is a jumping square wave; but a winding is an inductor and current cannot jump, so by controlling the high-side duty ratio within each switching period the average voltage follows a sine, and the current becomes sinusoidal.

Speed and voltage must change together: back EMF rises with speed, so changing speed means changing output frequency; torque depends on the difference between output voltage and back EMF, so changing torque means changing voltage amplitude. Raise frequency without raising amplitude and flux is weakened; raise amplitude blindly and the iron core saturates (see [[foc-control]]). High and low switches of the same leg must never conduct together, so dead time is mandatory; during dead time the current freewheels through the anti-parallel diodes.

#### What it does
Performs the power conversion between the DC bus and the motor's three-phase windings: the six switches of the three-phase bridge chop bus DC into three PWM sequences, which the winding inductance filters into three-phase AC; bridge devices can be IGBTs or SiC MOSFETs (see [[sic-mosfet]]). In reverse operation, motor-side AC is rectified back to the DC bus through the bridge legs — an electrical fact of the power stage; vehicle-level regenerative braking strategy is not covered here.

It also does three invisible things: change voltage and frequency fast on command so torque follows the pedal; send motor-side energy back to the bus in regeneration; steer energy to a safe state on a fault. All three land on the same power stage. Boundary: the mechanisms and strategies of the complete motor controller (control board, sensors, protection and vehicle-level command chain) are not expanded here.

#### Key metrics or failure modes
Four anchors: efficiency (heat and range), power density (packaging), overcurrent response speed (the short-circuit window, see [[power-fault-protection]]), and bus voltage utilization (maximum output at a given voltage). Typical failure scene: DC-link capacitor failure (swelling, capacitance loss) inflates bus ripple — "low-speed jitter, weak high-speed pull"; measure bus ripple before suspecting devices.

The four anchors pull against each other: raising power density means shrinking volume, which shrinks heat-sinking area, so without enough cooling you can only derate; raising protection speed can trade in false trips, and a false trip leaves the car torque-limited on the road.

#### Key parameters and typical magnitudes
Bus voltage is the first coordinate: passenger cars are mostly 400V-class platforms, with high-voltage platforms reaching 800V-class (industry convention, as of 2026; exact ratings and limits are governed by the vehicle documentation). It drives device voltage-class selection — the rating must cover the bus maximum plus switching spikes with margin, which is the root of the 650V / 750V / 1200V device choice. Power is read two ways: peak power is a short-time capability (typically seconds to tens of seconds, indicative); continuous power is the thermal-equilibrium capability, limited by junction temperature and cooling conditions.

Efficiency and magnitudes: mainstream e-drive inverters peak above 95% (see [[power-electronics-overview]]), and the most efficient region is mid load rather than full load; switching frequency is typically in the few-kHz to low-tens-of-kHz range (indicative). DC-link capacitance is in the tens-to-hundreds of microfarads range (indicative); automotive designs mostly use film capacitors: good ripple capability and self-healing failure, at the cost of volume and cost — and bigger is not always better.

#### Modulation and bus voltage utilization
Modulation decides how much AC voltage can be squeezed out of a given bus voltage. With sinusoidal PWM (SPWM), the linear-range maximum phase-voltage amplitude is only half the bus voltage; space-vector modulation (SVPWM) treats the eight switching states of the three legs as basic vectors and combines them, reaching a linear-range maximum phase-voltage amplitude of 1/√3 times the bus voltage — roughly 15% more voltage utilization. It is pure geometry, independent of the devices. Push the command voltage further into overmodulation and the fundamental can rise a little more, but low-order harmonics and torque ripple grow quickly.

The real bottleneck at high speed is back EMF: the faster it spins, the closer back EMF comes to the bus voltage, and the inverter can no longer push current — it must inject negative current for flux weakening and trade torque for speed (see [[foc-control]]).

#### Losses and heat
Losses fall into four parts: conduction loss (on-state voltage drop times current, or on-state resistance times current squared), switching loss (proportional to switching frequency), diode reverse-recovery loss, and gate-drive loss (see [[gate-driver-ic]]). Junction temperature is the final constraint: the chip junction limit is typically 150°C to 175°C (device spec, indicative); exceed it and the controller derates or trips.

Heat travels chip → solder layer → ceramic substrate → heatsink → coolant, and every layer adds thermal resistance; aging in any layer pushes junction temperature up (see [[power-module-packaging]], [[power-thermal-design]]). The sensor reads case temperature, not junction temperature, and the controller extrapolates junction temperature from a thermal model — which explains "the gauge temperature is low but power is already limited". High-voltage platforms favor SiC: at the same power, double the voltage halves the current and conduction loss drops sharply (see [[sic-mosfet]]); but IGBTs still hold a clear cost advantage on 400V platforms (see [[igbt]]).

#### Protection and safety
Faults to defend against, ordered by consequence: leg shoot-through (high and low switches on together, shorting the bus), output short to ground or phase-to-phase, bus overvoltage, device overtemperature, gate-drive undervoltage. Detection takes two routes: current sensors on phase and bus currents (see [[current-sensing]]); and desaturation detection on the device side — after turning a gate on, watch whether the on-state drop is abnormally high. Device short-circuit withstand time is typically on the microsecond scale (indicative, per the device datasheet), so the game is response speed, not threshold level (see [[power-fault-protection]]).

Bus overvoltage mostly happens in regeneration: with a full battery, charge limited by low temperature, or contactors open, regenerative energy has nowhere to go and the bus is pushed up; the countermeasures are limiting regenerative power or engaging a brake chopper. Another route is active short circuit: on a fault, short the three windings and burn the energy in winding resistance (indicative; strategy follows the vehicle safety concept). The high-voltage safety bottom line is capacitor energy: after power-off, follow the procedure to discharge and verify before opening the cover (see [[hv-safety-discharge]]).

#### Quality and failure criteria
DC-link capacitor failure is the classic field failure: swelling, capacitance loss, rising ESR, weaker ripple absorption, bus ripple surging — "low-speed jitter, weak high-speed pull". Measure bus ripple before suspecting devices, because a bad capacitor drags the devices into overvoltage and overcurrent.

Power modules are subtler: bond-wire lift-off and solder-layer fatigue raise on-state drop and thermal resistance; early on it shows only as high-temperature derating and sluggish power. The criteria are on-state drop and thermal resistance, plus ultrasound scanning or X-ray of the solder layer (see [[power-module-packaging]]). Sensing and drive-chain failures often show as frequent protection trips: drifted gate resistors, insufficient negative bias, current-sensor zero drift — all make the controller misjudge overcurrent or produce torque error; zero drift is especially sneaky, normal at standstill and jittery under load (see [[current-sensing]]). Cooling-loop failure shows first in insulation: coolant leakage drops insulation resistance.

#### When not to use it
Small auxiliary motors (windows, pumps) need no three-phase high-power inversion — H-bridges or small three-phase drives suffice; "traction inverter" specifically means the wheel-motor power stage, not every motor drive.

Where electrical isolation is needed, the inverter should not double as the isolator: isolated conversion between battery and grid belongs to the on-board charger and isolated DC-DC (see [[onboard-charger]], [[dc-dc-converter]]). Using a power stage in the wrong place is not just waste — it drags switching noise into the circuits that fear it most.

#### Boundary
This card covers only the traction-inverter power stage: principle and current path, key parameters and magnitudes, modulation and voltage utilization, losses and heat, protection and safety, failure criteria. Control algorithms belong to [[foc-control]] and [[pwm-modulation]]; switching devices to [[igbt]], [[sic-mosfet]] and [[power-diode]]; gate drive to [[gate-driver-ic]]; module packaging to [[power-module-packaging]]; thermal design to [[power-thermal-design]]; protection to [[power-fault-protection]]; current sensing to [[current-sensing]]; integration to [[edrive-integration]]; HV safety to [[hv-safety-discharge]]; the overall picture to [[power-electronics-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-phase bridge: DC bus into six switches (two per phase) producing three PWM sequences that the motor windings filter into sinusoidal currents, with the DC-link capacitor and control-source annotations">
  <text x="200" y="16" font-size="12" fill="var(--text-2)" text-anchor="middle">Three-phase bridge: six switches assemble three-phase AC</text>
  <rect x="16" y="40" width="56" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="44" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">Battery</text>
  <text x="44" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">DC bus</text>
  <rect x="88" y="40" width="60" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="118" y="64" font-size="12" fill="var(--text-2)" text-anchor="middle">DC-link cap</text>
  <text x="118" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">holds the bus</text>
  <line x1="160" y1="40" x2="160" y2="130" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="160" y="36" font-size="12" fill="var(--text-2)">+DC</text>
  <line x1="160" y1="130" x2="160" y2="150" stroke="var(--gray-4)" stroke-width="2"/>
  <text x="166" y="148" font-size="12" fill="var(--text-2)">−DC</text>
  <g>
    <rect x="196" y="44" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
    <rect x="196" y="106" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
    <rect x="246" y="44" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
    <rect x="246" y="106" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
    <rect x="296" y="44" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
    <rect x="296" y="106" width="26" height="24" rx="4" fill="var(--brand)" opacity="0.5"/>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1.5">
    <line x1="209" y1="40" x2="209" y2="44"/><line x1="209" y1="68" x2="209" y2="106"/>
    <line x1="259" y1="40" x2="259" y2="44"/><line x1="259" y1="68" x2="259" y2="106"/>
    <line x1="309" y1="40" x2="309" y2="44"/><line x1="309" y1="68" x2="309" y2="106"/>
  </g>
  <path d="M 209 92 q 20 26 50 26 M 259 92 q 20 26 50 26" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="188" y="150" font-size="12" fill="var(--text-2)">three-phase output U V W</text>
  <rect x="180" y="160" width="150" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="255" y="178" font-size="12" fill="var(--text-2)" text-anchor="middle">Motor windings</text>
  <text x="255" y="192" font-size="12" fill="var(--text-2)" text-anchor="middle">inductance filters → sinusoids</text>
  <text x="60" y="212" font-size="12" fill="var(--text-2)">six switches = 3 phases × (high + low)</text>
</svg>
```

### 一句话
The traction inverter uses six switches to chop battery DC into three-phase AC of controllable frequency and amplitude — every pedal press is its command to the motor.

### 使用场景
**什么时候用**
- Power conversion for wheel-drive motors (its only job)
- Reverse conversion during regenerative braking
- The main power stage of high-voltage (800V) and efficiency-focused platforms
- E-drive assemblies that integrate the inverter with motor and reduction gear and chase power density

**什么时候不用**
- Auxiliary motors (pumps, fans, windows) — small dedicated drives
- Generalizing "traction" to all motor drives — keep the term precise
- Isolated charging or distribution conversion — belongs to the OBC and isolated DC-DC
- Loads that only need one-way low-voltage DC — DC-DC or linear regulation fits better
- Milliwatt-level signal circuits — a switching converter is a sledgehammer, and the noise is hard to tame

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The inverter is the assembly bench of the conversion link — devices, drives and control all meet here

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **On-board charger**：the OBC faces the grid and charges the battery (see [[onboard-charger]]); the traction inverter faces the battery and the motor — completely different ends.
- vs **DC-DC converter**：the DC-DC outputs low-voltage DC (see [[dc-dc-converter]]); the inverter outputs three-phase AC — different forms.
- vs **Motor controller vs MCU**：industry naming is mixed — "motor controller" sometimes means the whole drive unit, and "MCU" is often used for a microcontroller; this card uses the power-stage scope and covers the inversion stage only. The complete control board, sensors, protection and vehicle-level command chain are not expanded here; the microcontroller itself is covered in [[automotive-mcu]].
- vs **Industrial VFD**：an industrial variable-frequency drive also outputs three-phase variable-frequency power, but its loads are mostly fans and pumps and it is not qualified against automotive temperature and vibration profiles — same three-phase conversion, different mission and acceptance criteria.

### 选择题
A car shows "low-speed jitter, weak high-speed"; bus voltage ripple measures abnormally large. The likeliest failed component?
- A. Motor windings
- B. DC-link capacitor — its ripple absorption failing
- C. On-board charger
- D. 12V battery
答案: B
解析: The DC-link capacitor's job is absorbing switching pulsations; when it degrades, ripple explodes, corrupting current quality and maximum output — exactly the symptoms. A/C/D are off the bus path.

### 接下来学什么
- [[foc-control]] —— the commander: field-oriented control
- [[pwm-modulation]] —— the switching choreography
- [[power-thermal-design]] —— how this much power stays cool
- [[power-module-packaging]] —— how power modules are packaged and age to failure
- [[edrive-integration]] —— how the inverter, motor and reduction gear become an e-drive assembly

### 来源
- Motor drive systems textbook (name reference)
- Traction inverter white paper (as of 2026, name reference)
