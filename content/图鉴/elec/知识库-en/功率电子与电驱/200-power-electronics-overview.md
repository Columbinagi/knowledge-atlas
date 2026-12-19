## 200. Power Electronics Overview

- id: `power-electronics-overview`
- 主题: `t2`

### 你可能会说

> The battery delivers DC, the motor wants three-phase AC — what happens inside those "boxes" in between?

### 是什么
Power electronics is the technology of chopping and reassembling electrical energy with semiconductor switches to change its voltage, frequency and form: DC to AC (inversion), AC to DC (rectification), DC to DC (conversion). It exists because the battery stores DC, the motor needs AC of controllable frequency and amplitude, the grid supplies AC, and vehicle electronics want various low-voltage DC — every form change is performed by high-speed semiconductor switching.

### 别名
Power conversion、Energy conversion、Switching conversion technology

### 正文分点
#### Principle
Every conversion rests on one action: switching. Semiconductor devices turn on and off at tens to hundreds of kilohertz, slicing input energy into high-frequency pulses that inductors and capacitors "filter" into the target output form. Output voltage and frequency are set by pulse width and arrangement (PWM, see [[pwm-modulation]]); output quality is set by the filter components. Faster switching means smaller filters and finer control — but switching loss and EMI rise with it, the central trade of power design.

Why can switching change voltage? Turn the input on and off at a duty ratio; after filtering, what remains is the average of that waveform — at half duty the output sits near half the input (step-down); store energy in an inductor first and release it later, and the output can exceed the input (step-up). Conversion is therefore not "making new electricity" but re-slicing the same energy and averaging it toward the target. Frequency comes from another route: vary the duty ratio along a sinusoidal pattern and filter, and the surviving fundamental is a sine whose frequency follows the modulating wave — that is how an inverter reassembles DC into three-phase AC (see [[foc-control]]).

Every topology is built from a few blocks: step-down, step-up, step-up/down, plus inversion (DC to AC) and rectification (AC to DC); when galvanic isolation is needed, a high-frequency transformer sits in the middle — energy is turned into high frequency first and coupled across, so the transformer shrinks as frequency rises (see [[dc-dc-converter]], [[llc-resonant-converter]]). The three on-vehicle conversions are combinations of these blocks; they differ only in power level, isolation requirement and control target.

#### Where the losses come from
Keep an efficiency ledger by loss category: conduction loss (on-state voltage drop or on-state resistance times current squared, see [[igbt]] and [[sic-mosfet]]), switching loss (the toll paid at every transition, proportional to frequency), drive loss (charging and discharging the gate), magnetic loss (copper and core), plus corner items such as dead time and diode reverse recovery. The first items belong to devices and magnetics; the last belongs to control and the finer points of the topology (see [[pwm-modulation]]).

This ledger steers the design: raise the frequency and inductors and capacitors shrink, power density climbs, but switching loss rises linearly with frequency; the frequency where "volume saved in passives" exactly balances "extra heat" is the switching-frequency choice for the product (typical magnitude: vehicle inverters run from a few kHz to the low tens of kHz, indicative, depending on devices and operating point). Wide-bandgap devices push that balance point upward — the root reason SiC and GaN lead the efficiency race (see [[sic-mosfet]], [[gan-device]]).

#### What it does
Three on-vehicle theaters: e-drive inversion (battery DC to three-phase AC for the motor, see [[traction-inverter]]), high-to-low voltage conversion (hundreds of volts to the 12V network, see [[dc-dc-converter]]), and charging conversion (grid AC to battery DC, see [[onboard-charger]]). Efficiency is the currency: mainstream traction inverters exceed 95 percent (industry figures as of 2026), and every percentage point of loss becomes heat.

Each theater has its own magnitude and qualification. The traction inverter is the largest power outlet: mainstream passenger-car platforms run at the 400V class, some models at 800V (industry figures), with peak power in the hundred-kilowatt range, judged on efficiency, torque response and sustained capability when hot. DC-DC brings the HV bus down to the 12V network at typically 1–3kW (see [[dc-dc-converter]]); the on-board charger rectifies grid AC to charge the battery at several kW up to the low tens of kW, performing power factor correction first (see [[onboard-charger]], [[pfc-circuit]]). High-voltage auxiliary loads such as the electric compressor and the heater each get a conversion stage of their own.

#### Key metrics or failure modes
Three anchors: efficiency (loss = thermal load, sizing the cooling design), switching frequency (the balance point between passive size and loss), and power density (watts per liter, dictating packaging space). Typical failure scene: overheating devices derate the inverter — "power fades at highway speed" often means thermal protection is limiting current, not that the battery is weak.

Failures sort by the path of energy and heat: the device level is junction-temperature overrun and thermal-cycle fatigue (solder and bond wires fail first, see [[power-module-packaging]]); the system level is bus over- and under-voltage, bridge shoot-through and sensor failure; the vehicle level is protection strategy and HV safety (see [[power-fault-protection]], [[hv-safety-discharge]]). The most misread field symptom is derating — often protection working normally rather than a fault. The criterion is whether it recovers once temperature falls and load drops: recovery means thermal protection; no recovery means keep looking at the devices and the sensing chain.

#### When not to use it
Low-power fixed-voltage tasks suit linear regulation or discrete circuits — switching conversion earns its keep as power and conversion span grow; forcing a switching topology into milliwatt circuits is overkill plus noise.

The judgement can be reduced to two quantities: power level and conversion span. From milliwatts to a few watts with a small input-output difference, linear is cleaner; one step up in power, or a need for step-up, inversion or galvanic isolation, is where switching starts to win. The reverse also holds — replacing an LDO (low-dropout linear regulator: a linear part that holds its output even with only a little headroom) with a switching supply to feed a sensor invites noise and complexity into the place that must stay quietest.

#### How to read the metrics: operating point, frequency and power density
Read efficiency as a load-weighted map, not a peak: a beautiful lab peak says little; what decides range once fitted to the car is efficiency in low-speed, low-torque city operation, so the yardstick is the efficiency map weighted over typical operating points (indicative). Switching frequency sets passive volume, switching loss and conducted and radiated emissions at once — the choice is a compromise among the three (see [[emi-emissions]]). Power density is compared as kilowatts per litre, but only with the cooling condition counted in; a number that ignores the cold plate means nothing (see [[power-thermal-design]]).

Two more metrics never printed on the brochure: reliability and cost. Automotive parts are qualified against vehicle life and the temperature profile, where power-cycle count and DC-link capacitor life are often the weak spots; on cost, devices, magnetics, DC-link capacitors, heatsink and connectors each take their share, and one more efficiency point can carry a sizeable BOM penalty.

#### How to use it: from requirement to topology
A fixed sequence pays off: fix the input and output first (voltage range, power, isolation yes or no, bidirectional yes or no), then the efficiency target and cooling conditions, only then the topology, and finally the devices and control. The reason is concrete — topology sets the loss structure and the voltage and current stress on the devices, devices cap the frequency, and gate drive and control are the supporting cast (see [[gate-driver-ic]]). Reverse the order and the concept is easily locked into the wrong power class.

Common on-vehicle combinations make a quick lookup: the e-drive uses a two-level voltage-source inverter (six-switch three-phase bridge, see [[traction-inverter]]); the OBC (on-board charger) is a two-stage "power factor correction plus isolated DC-DC" (see [[onboard-charger]], [[llc-resonant-converter]]); HV-to-12V is usually an isolated converter, isolation being a hard requirement (see [[dc-dc-converter]]); heaters and compressors are mostly single- or three-phase inverters with their own control. This tells you which card to consult next — it does not replace the design calculation of a specific topology.

#### Boundaries
This card covers only the overall picture and the shared problems of power electronics: why switching can change voltage and frequency, the three theaters, losses and metrics, the selection order and failure classes.

Concrete topologies belong to [[traction-inverter]], [[dc-dc-converter]], [[onboard-charger]], [[pfc-circuit]] and [[llc-resonant-converter]]; switching devices to [[igbt]], [[sic-mosfet]], [[gan-device]] and [[power-diode]]; gate drive to [[gate-driver-ic]]; packaging to [[power-module-packaging]]; thermal design to [[power-thermal-design]]; protection to [[power-fault-protection]]; current sensing to [[current-sensing]]; EMC to [[emi-emissions]] and [[emc-overview]]; e-drive system integration to [[edrive-integration]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three conversion directions: battery DC through the inverter drives the motor with three-phase AC, through DC-DC to the 12V network, and the on-board charger converts grid AC for the battery">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Three directions of energy conversion</text>
  <rect x="20" y="50" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="65" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">Battery</text>
  <text x="65" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">high-voltage DC</text>
  <rect x="146" y="30" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="201" y="48" font-size="12" fill="var(--text-2)" text-anchor="middle">Inverter</text>
  <text x="201" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">DC → three-phase AC</text>
  <rect x="146" y="110" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="201" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">DC-DC</text>
  <text x="201" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">HV → 12V LV</text>
  <rect x="146" y="180" width="110" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="201" y="198" font-size="12" fill="var(--text-2)" text-anchor="middle">On-board charger</text>
  <text x="201" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">AC → DC</text>
  <rect x="300" y="50" width="84" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="342" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">Drive motor</text>
  <text x="342" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">three-phase AC</text>
  <rect x="300" y="180" width="84" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="342" y="198" font-size="12" fill="var(--text-2)" text-anchor="middle">AC grid</text>
  <line x1="110" y1="70" x2="146" y2="50" stroke="var(--gray-4)"/>
  <line x1="110" y1="90" x2="146" y2="130" stroke="var(--gray-4)"/>
  <line x1="256" y1="50" x2="300" y2="72" stroke="var(--gray-4)"/>
  <line x1="256" y1="200" x2="300" y2="200" stroke="var(--gray-4)"/>
</svg>
```

### 一句话
Power electronics' whole secret is "fast switching plus filtering" — slicing battery DC and reassembling it as the motor's AC and the car's low voltage.

### 使用场景
**什么时候用**
- Building the unified picture of e-drive, charging and distribution before entering specific topologies
- Relating efficiency to cooling (every efficiency point is heat)
- Deciding between switching conversion and linear approaches
- Locating, along the whole vehicle power chain, which stage limits current and which stage heats up
- Giving the device and topology cards a shared language: loss ledger, switching frequency, power density

**什么时候不用**
- Milliwatt small-signal circuits — linear is cleaner
- Battery chemistry topics — that is the traction battery's domain (nev atlas)
- Comparing specific device parameters — go straight to the device card; this card gives no selection verdict
- Needing design detail for a specific topology — consult that topology's card; this card gives only the map

### 主线位置
当前: 1
标题: Power chain: battery to wheels
说明: Build the "switching conversion" view first; every later card fills one link of this chain

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Linear regulation**：linear elements dissipate the surplus continuously — noiseless but step-down only; switching conversion is efficient, bidirectional and inversion-capable at the cost of noise and complexity.
- vs **Distribution and fusing**：that routes and protects energy (see [[precharge-circuit]]) without changing its form; power electronics changes the form.
- vs **The traction battery itself**：the battery is storage and chemistry (nev atlas); this topic only covers how battery energy enters, leaves and transforms.
- vs **Transformer**：a transformer changes AC voltage by turns ratio only, leaving frequency and energy form untouched, and at line frequency it is bulky; power electronics turns energy into high frequency first and uses high-frequency magnetics for isolation and voltage change — the higher the frequency, the smaller the core.
- vs **Motor controller**：the motor controller is the whole unit — inverter plus control algorithm plus sensing (see [[foc-control]], [[current-sensing]]); power electronics covers only the stage that transforms the energy.

### 选择题
A car shows "power noticeably weaker at highway speed"; diagnosis finds the inverter near its protection temperature. The soundest explanation?
- A. Battery capacity degradation
- B. Device thermal protection derating the output current
- C. On-board charger fault
- D. 12V battery low
答案: B
解析: All device loss becomes heat; near the protection threshold the controller deliberately derates current — experienced as limited power. Battery degradation is gradual and unrelated to inverter temperature; C and D are off the drive path.

### 接下来学什么
- [[traction-inverter]] —— the topic's main battlefield
- [[sic-mosfet]] —— the protagonist of the efficiency race
- [[pwm-modulation]] —— who sets the switching rhythm

### 来源
- Power electronics textbook (name reference)
- Industry review of e-drive efficiency benchmarks (as of 2026, name reference)
