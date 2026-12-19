## 208. Power Diode

- id: `power-diode`
- 主题: `t2`

### 你可能会说

> Isn't a diode the simplest device? What makes "power-class" ones special?

### 是什么
Power diodes are one-way-conducting devices rated for high current and voltage, serving rectification (AC to DC), freewheeling (a discharge path for inductive current) and clamping. They exist because switching circuits need channels where current flows one way only: rectifiers shape AC into DC, and inductors need somewhere for their current to go when a switch opens — otherwise the voltage spike kills the switch.

"Power-class" narrows the operating conditions: tens to hundreds of amps and hundreds to over a thousand volts (typical magnitudes), switched repeatedly at the switching frequency; its conduction follows voltage polarity alone, yet its drop and recovery set the efficiency of the whole conversion stage.

### 别名
Rectifier diode、Freewheeling diode、Power rectifier、Fast-recovery diode、Rectifier、Freewheel diode、Fast-recovery diode (FRD)

### 正文分点
#### Principle
The core trait is one-way conduction: the forward drop (silicon PN about 0.7–1V, Schottky about 0.3–0.5V) is the conduction loss. The power-class twist is reverse recovery — when switching from conducting to blocking, stored charge must clear and the diode briefly conducts backward. In hard-switched circuits this recovery current overlaps the switch's voltage, creating extra loss and ringing (an EMI source, see [[emi-emissions]]); the higher the frequency, the deadlier the recovery.

Why high-voltage parts store charge: the PN junction needs a lightly doped drift region (the i layer of a pin structure) in the middle to block voltage; a higher rating means a thicker drift region and a higher on-state resistance. Diodes get around this with conductivity modulation — forward conduction floods the drift region with carriers and collapses its resistance, and the price is that those carriers must be swept out at turn-off. Reverse recovery is the unavoidable price of the high-voltage PN diode's "drop traded for voltage" route.

Turn-off has two phases, a storage time and a fall time; their sum is trr, and the integral of the reverse current is Qrr. A part whose recovery current collapses too steeply (hard recovery) rings the parasitic inductance into spikes and ringing, so high-frequency work favours soft recovery.

#### What it does
Three posts: rectification (AC into DC — OBC input stages, charger outputs), freewheeling (a path for motor or inductor current when switches open, protecting them), and the "passive" role alongside switches (the freewheeling channel of inverter bridge legs). By material: silicon PN, silicon fast-recovery, and SiC Schottky (recovery near zero — the high-frequency first choice, see the material background in [[sic-mosfet]]).

Rectification splits by duty: line-frequency rectification cares about surge and voltage rating, and a plain silicon PN bridge does the job; rectification at the switching frequency (PFC boost, DC-DC output) must use fast-recovery or SiC Schottky — a line-frequency part's recovery loss would eat the efficiency. Freewheeling splits by load too: a large inductance such as a motor winding takes the full phase current and needs both fast recovery and commutation ruggedness; in a DC-DC the current is smaller but the frequency higher, so recovery charge is the main issue.

#### Reverse recovery: how it happens and how to trade it off
Qrr says how much charge is swept out at each commutation, trr says how long it takes; loss is roughly Qrr times reverse voltage times switching frequency, so doubling the frequency nearly doubles the tax — the "hidden tax" of high-frequency circuits. SiC Schottky has no minority-carrier storage: recovery is near zero and only the junction-capacitance charge remains (typical magnitudes of tens to hundreds of nanocoulombs; consult the datasheet).

SiC is not free: near rated current its forward drop is usually higher than a silicon PN of the same voltage class (typical magnitudes 1.2–1.5 V; consult the datasheet), so light-load efficiency is not its strength, and reverse leakage is higher. Selection follows the operating point: at high frequency, hard switching and large commutation currents the saved recovery loss covers the higher drop; at low frequency and light load a silicon fast-recovery or even PN part is the better deal. Soft recovery follows the same logic — a faster collapse cuts loss but raises spikes and EMI, so practice looks at trr, Qrr and softness together and balances with RC/RCD snubbing or gate-speed tuning (see [[emi-emissions]], [[gate-driver-ic]]).

#### Key metrics or failure modes
Four anchors: forward drop (conduction loss), reverse-recovery charge and time (the high-frequency culprit), reverse voltage rating (blocking during off), and surge capability (surviving power-up inrush). Typical failure scene: a rectifier bridge dies at power-on from surge current — failed diodes read "short" for overcurrent-overheat and "open" for overvoltage breakdown, a quick triage clue.

Read the ratings at hot state and actual waveform: VRRM is a repetitive peak, and selection normally keeps margin on the actual reverse voltage (industry practice often about 70%; follow the derating rules, see [[derating-design]]); IF(AV) is rated at a specified case temperature and waveform, so the real limit is junction temperature; IFSM covers a few half-wave surges and is not a continuous current rating.

Temperature coefficients decide paralleling and runaway: silicon Schottky leakage rises steeply with temperature (typical magnitude: doubling about every 10 °C), and the leakage turns into loss that heats the part further, so the feedback path must be assessed; silicon PN drop falls slightly with temperature (typical magnitude about −2 mV/°C per junction), so in parallel the lower-drop part carries more current — use same-batch parts or current sharing.

#### When not to use it
Where synchronous rectification (MOSFETs replacing diodes, lower drop) fits, diode rectification loses on efficiency — high-current output stages almost always go synchronous; and recovery-sensitive high-frequency hard-switching circuits take SiC Schottky directly.

Nor does a plain rectifier substitute for a fast-recovery part: at tens of kHz a line-frequency part has large recovery loss and its recovery current lifts high-frequency ringing. Nor does PN rectification fit a low-voltage, high-current output — at 12 V/48 V a silicon Schottky has a lower drop; only above the voltage ceiling of silicon Schottky (typical magnitudes above 100–200 V) do PN or SiC routes return.

Protection spots need dedicated parts instead: reverse-polarity protection, surge absorption and ESD discharge take TVS, fuses or ideal-diode controllers; a power diode's current capacity and clamping behaviour do not suit them (see [[esd-protection-chip]], [[power-fault-protection]]). Bidirectional paths are out too.

#### Device families and selection
Four technology routes, each with its place:
- Silicon PN rectifier: high voltage, strong surge, low drop, slow recovery — the default for line-frequency rectification and the fallback at high-surge spots.
- Silicon fast-recovery diode (FRD/FRED): a PN structure with lifetime control pushing trr down to tens to hundreds of nanoseconds (typical magnitudes); the traditional workhorse of switching supplies, PFC and inverter freewheeling.
- Silicon Schottky: a metal-semiconductor junction with 0.3–0.5 V drop and recovery reduced to junction capacitance, but a low reverse-voltage ceiling (typical magnitudes within 100–200 V) and high leakage; fits low-voltage, high-current output rectification.
- SiC Schottky: a wide-bandgap material reaching the 600–1700 V class (typical magnitudes; consult the device datasheet), recovery near zero and good high-temperature behaviour; a leading choice for 800 V platforms and high-frequency hard switching (material background in [[sic-mosfet]]).

Selection order: fix reverse-voltage and current duty first, then the recovery requirement, then rank efficiency against cost; size reverse voltage from the highest bus voltage plus switching overshoot, and derive current from junction temperature under the worst waveform. Packaging and heat matter too: discrete, module and paralleled arrangements differ widely in thermal resistance, and inside a module the freewheeling diode shares a case with the IGBT, coupling their junction temperatures (see [[power-module-packaging]], [[power-thermal-design]]).

#### Loss and thermal design
Total loss = conduction + reverse-recovery + reverse-leakage loss. Conduction loss is integrated over the actual waveform (average current times drop is an approximation); recovery loss is roughly Qrr times reverse voltage times frequency; leakage loss cannot be ignored at high temperature and high reverse voltage, especially for silicon Schottky.

The job ends only when junction temperature is known: Tj = case (or ambient) temperature + total loss × thermal resistance, added stage by stage. The junction limit is typically the 150 °C class (consult the datasheet), and derating margin still applies (see [[derating-design]]). Thermal resistance moves with package, mounting force and cooling conditions, so the design must cover the worst case (see [[power-thermal-design]]); at high frequency part of the recovery loss lands in the switch, so counting only the diode's own loss underestimates the unit's heat load.

#### Failure criteria and field triage
First split "when it died": death at power-up points to surge and overvoltage (bridge, bus-capacitor charging); death after a while points to insufficient cooling or overload; death only at high temperature/full load with cold starts fine points to thermal design and derating; death on repeated power cycling points to soft-start and surge design.

Then read "how it died": on a diode-range multimeter, conducting both ways is a short (overcurrent or over-temperature meltdown), no forward conduction is an open (overvoltage breakdown burnout, bond-wire or solder fatigue), and a higher drop or leakage is degradation; in-circuit readings must isolate parallel paths. Common misreads: swapping the diode for "the unit won't start" (often the driver, contactor or fuse) and blaming a short on overvoltage (often thermal runaway from poor cooling); replace without finding the root cause and the same batch fails again (see [[reliability-testing]], [[incoming-quality]]).

#### Boundary
This card covers the power diode itself: one-way conduction, reverse recovery, family selection, loss and failure criteria. Switches and drivers belong to [[igbt]], [[sic-mosfet]], [[gate-driver-ic]]; PFC, DC-DC, LLC and OBC topologies to [[pfc-circuit]], [[dc-dc-converter]], [[llc-resonant-converter]], [[onboard-charger]]; the inverter and motor control to [[traction-inverter]], [[foc-control]], [[pwm-modulation]]; packaging and thermal design to [[power-module-packaging]], [[power-thermal-design]]; EMI and protection to [[emi-emissions]], [[power-fault-protection]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Reverse recovery: forward conduction current on the left, then a brief reverse recovery spike at turn-off before settling to zero; the right side lists silicon PN, fast recovery, and SiC Schottky (recovery near zero)">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Reverse recovery: the hidden tax of high frequency</text>
  <path d="M 30 110 h 40 v -36 h 40 v 20 h 10 v 14 h 8 v 6 h 40" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <line x1="20" y1="110" x2="200" y2="110" stroke="var(--gray-4)"/>
  <text x="36" y="66" font-size="12" fill="var(--text-2)">forward conduction</text>
  <text x="118" y="146" font-size="12" fill="var(--text-2)">reverse recovery current</text>
  <path d="M 150 110 v -8" stroke="var(--orange)" stroke-width="2"/>
  <line x1="220" y1="70" x2="220" y2="150" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="240" y="56" width="130" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="305" y="74" text-anchor="middle">Si PN: high drop · slow</text>
    <rect x="240" y="92" width="130" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="304.3" y="110" text-anchor="middle">Fast recovery: the middle way</text>
    <rect x="240" y="128" width="130" height="28" rx="5" fill="var(--bg-soft)" stroke="var(--brand)"/>
    <text font-size="12" x="305" y="132" text-anchor="middle">SiC Schottky: recovery ≈ 0</text>
  </g>
  <text x="151.8" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">the higher the frequency · the heavier the tax</text>
</svg>
```
### 一句话
The power diode is the circuit's one-way valve — its hidden cost is the reverse-recovery current at turn-off, and the tax grows with frequency.

### 使用场景
**什么时候用**
- Rectification: OBC inputs, charger outputs
- Freewheeling: discharge paths for inductive currents
- Line-frequency bridges and other high-surge spots: plain silicon PN rectifiers
- High-frequency hard switching and DC-DC rectification/freewheeling: SiC Schottky or fast-recovery parts
- Inverter dead-time freewheeling: matched FRD inside modules or discrete diodes

**什么时候不用**
- High-current output rectification — synchronous rectification is more efficient
- Ultra-high-frequency hard switching with silicon fast-recovery — go straight to SiC Schottky
- Low-voltage, high-current output with PN rectification — silicon Schottky drops less
- Reverse-polarity, surge and ESD protection — use TVS, fuses or ideal diodes
- Bidirectional paths — a diode only goes one way
- Resonant soft-switching spots — recovery loss is small, fast-recovery parts usually suffice

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The diode is the passive supporting player of power conversion — uncontrolled, but indispensable

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge
### 容易混淆
- vs **Switches (IGBT/MOSFET)**：switches turn on and off under drive control; diodes conduct spontaneously by voltage polarity — "controlled" versus "uncontrolled" is the essence.
- vs **TVS diode**：the TVS clamps surges (normally off), the power diode conducts by design (normally on) — completely different jobs (see [[esd-protection-chip]]).
- vs **Schottky vs PN**：Schottky drops less and recovers faster but leaks more in reverse; PN withstands more voltage and recovers slower — frequency and voltage decide the pick.
- vs **MOSFET body diode**：the body diode freewheels naturally when the MOSFET is off, but its recovery is usually worse than a dedicated fast-recovery part — in synchronous rectification it conducts only in dead time, so do not rely on it as the main freewheeling path.

### 选择题
After raising switching frequency, a DC-DC's efficiency drops noticeably and ringing appears. The most likely cause?
- A. Reverse-recovery losses and ringing from the diode, amplified by frequency
- B. Output capacitance too small
- C. Control loop gain too high
- D. Heatsink too small
答案: A
解析: Recovery current overlapping switch voltage scales with frequency — the frequency-sensitive signature; B/C/D do not respond to the frequency change itself.
### 接下来学什么
- [[sic-mosfet]] —— the SiC Schottky pairing on the same platform
- [[pwm-modulation]] —— how switching rhythm shapes diode duty
- [[dc-dc-converter]] —— the rectifier's home base
- [[igbt]] —— the switch in the leg, with the diode as its freewheeling partner
- [[pfc-circuit]] —— home turf of the boost diode
- [[onboard-charger]] —— three different diode duties inside an OBC
- [[power-thermal-design]] —— once loss is counted, how heat leaves

### 来源
- Power semiconductor textbook (name reference)
- Power diode application notes (name reference)
