## 210. Gate Driver

- id: `gate-driver-ic`
- 主题: `t2`

### 你可能会说

> The controller outputs a 3V signal — how does that command a several-hundred-volt switch?

### 是什么
A gate driver (the interface chip amplifying the controller's low-voltage low-current signal into the high-voltage high-current pulses a power switch's gate needs) is the translator and porter between control and power. It exists because a gate is effectively a small capacitor — charging and discharging it fast (for fast switching) demands ampere-level peak currents the controller's IO cannot supply; and high-side drivers additionally require galvanic isolation from the control side. Its operating point is set jointly by the power device and the topology: the device fixes the drive-voltage window and gate charge, the topology decides whether isolation and negative-voltage turn-off are needed — so it is no universal part, and swapping the transistor or the topology means re-checking the drive.

### 别名
Gate driver IC、Isolated driver、Drive interface

### 正文分点
#### Principle
Three jobs: (1) level shifting — converting 3.3V logic into the ±volt to twenty-volt-class drive voltage the gate needs (windows differ per device, see [[sic-mosfet]]); (2) current amplification — ampere-level peak currents charging and discharging the gate capacitance, which sets switching speed; (3) galvanic isolation — the high-side driver's reference swings with the phase output, so control ground and drive ground must be separated by isolation (magnetic/optical/capacitive, see [[isolated-supply]]).

Speed is not a virtue in itself: only when the gate voltage reaches the Miller plateau (where the load current pins the gate and the drive current goes almost entirely into charging and discharging the gate-drain capacitance) does the device voltage start to move fast. The larger the drive current, the lower the switching loss — but voltage spikes, EMI and Miller false turn-on risk rise with it; the driver sets an adjustable slope between loss and stress.

#### Drive voltage and negative turn-off
The drive voltage is a window: the lower bound is set by full enhancement — too little voltage parks the device in its linear region and heating climbs; the upper bound is set by gate-oxide withstand and long-term reliability — overvoltage accumulates damage. The window depends on the device, which is why a device swap forces a re-check of drive parameters.

Typical magnitudes (indicative, varying with device and vendor recommendations): silicon IGBT about +15 V on, −5 to −8 V off; SiC MOSFET about +15 to +18 V on, −3 to −5 V off; GaN about +5 to +6 V on, with 0 or a small negative off, and a very narrow window — consult the device datasheet.

Negative turn-off is margin held against false turn-on: while one device turns on, dv/dt injects a displacement current through the gate-drain capacitance and the loop impedance turns it into a gate-voltage rise — sitting at 0 V, a few volts of lift can cross the threshold; the price is a bipolar two-rail isolated supply (see [[isolated-supply]]).

#### Gate resistor and gate loop
The gate resistor (Rg) limits current between driver and gate and sets charge/discharge current and switching speed. Design often splits turn-on and turn-off paths: turn-on governs dv/dt and EMI, turn-off governs di/dt and voltage spikes, each with its own diode. Too small excites gate ringing and false turn-on; too large raises loss — start from the datasheet value and compromise in a double-pulse test (a bench test with two pulses that measures switching waveforms) (indicative).

Layout hides more than the resistance value: a larger drive-loop area means more parasitic inductance and more ringing at the edges; the driver's ground should sit right at the device's emitter or source (Kelvin connection, separating the gate loop from the high-current power path), with the decoupling capacitor tight against the driver.

#### Isolation and common-mode transients
The high-side leg of a half or three-phase bridge has its emitter/source swinging between 0 and the bus voltage with the phase output, so the gate voltage must be defined relative to that moving reference — the high-side driver floats on the power side, and both its supply and its signal ground cross the isolation barrier. Isolation routes split into optocoupler, magnetic and capacitive; they differ in propagation delay, delay consistency and common-mode transient immunity (CMTI, the metric for whether the signal chain stays sane when the two sides' ground potentials jump at high speed), with integrated drivers reaching the 100 kV/µs class (indicative). Insufficient CMTI means spurious toggling and shoot-through — withstand voltage alone is only the static condition (see [[isolated-supply]]).

#### What it does
Beyond basic switching, modern drivers integrate Miller clamping (preventing false turn-on from dv/dt), desaturation detection (the first gate of short-circuit protection, see [[power-fault-protection]]), soft turn-off (slowing the turn-off to tame voltage spikes during shorts) and negative-voltage turn-off. Drive parameters (gate resistance, drive voltage) directly write switching loss, EMI and oscillation — the same transistor with different drives can differ measurably in efficiency and heat.

Each of these functions answers a failure scene: Miller clamp actively shorts the gate to the negative rail after turn-off, giving displacement current a low-impedance bypass; desaturation detection catches the collector-emitter voltage rising off the saturation drop during a short, waits out the blanking time after turn-on, then declares a short; soft turn-off slows the turn-off to tame di/dt and voltage spikes; undervoltage lockout (UVLO, blocking the output and reporting a fault when the drive voltage is too low) keeps the device from sitting half-on and burning in its linear region.

#### How to read the parameters
Peak output current is the most misread parameter: it is what the driver can deliver in a very short pulse, not a continuous current; size it by dividing gate charge by the target switching time and leaving margin, with common parts in the few-amp to tens-of-amp range (indicative). Timing parameters are propagation delay (typically hundred-nanosecond class), channel-to-channel delay matching (typically tens of nanoseconds or better) and pulse-width distortion — the dead-time budget is delay-matching error plus turn-off tail plus margin, so consistency sometimes matters more than absolute delay. On isolation, read the withstand voltage (kV class, indicative) and CMTI: one says how high a voltage it survives, the other how fast a transient it survives.

#### How to select and how to use
A fixed selection order helps: topology and isolation needs first (the high side of half and three-phase bridges must be isolated), then the device family and its drive-voltage window, then peak current back-calculated from gate charge and target switching time, and only then protection features, delay matching and cost. Reversing the order is how you end up with a part whose current or delay matching does not fit.

Keep the two high-side supply routes apart: bootstrap (charging a capacitor while the low side is on, then letting that capacitor feed the high-side driver) is cheap and simple, but the capacitor cannot be refreshed at duty cycles near 100%, so the maximum duty cycle must be limited; an isolated supply supports 100% duty cycle at the price of size and cost (see [[isolated-supply]]). In use, watch three things: the gate loop (area, Kelvin connection, decoupling), dead time (too small means shoot-through, too large means distortion and loss) and protection settings (blanking must cover the turn-on spike without lasting so long the protection fails).

#### Key metrics or failure modes
Four anchors: peak drive current (switching speed), propagation delay and matching (dead-time accuracy between bridge legs), isolation withstand (surviving bus swings), and drive-voltage window accuracy (narrower windows on newer devices). Typical failure scene: mismatched upper/lower driver delays shrink the dead time — bridge leg shoot-through, "explosion at power-up"; another class is Miller-induced false turn-on, where a dv/dt spike reopens the off-device.

Layer failures by what breaks first: driver-level (output stage breakdown, isolation-barrier failure, UVLO mislock) shows up as no drive or false drive; device-level (gate-oxide breakdown, shoot-through explosion) is often triggered by drive parameters or a drive fault; system-level (insufficient dead time, protection nuisance trips) lives in parameters and strategy — replacing the power device without checking the driver usually ends in a second explosion on the next power-up. Judge by waveforms: the gate waveform shows the plateau, overshoot and ringing, and a lifted gate voltage after turn-off betrays Miller false turn-on risk; the collector-emitter/drain-source waveform shows turn-off spikes and oscillation; a desat false trip is about whether blanking covers the turn-on instant; and whether UVLO locks on a cold start quickly separates a bad device from a bad supply.

#### When not to use it
Small single-transistor circuits get by with simple transistor drivers or driver optocouplers; full-featured drivers on low-end BOMs are waste — driver complexity should match device behavior and topology needs. Conversely, making the driver a default part in low-end low-power designs is also waste: where power, frequency, isolation and short-circuit protection needs are all modest, a discrete push-pull stage or a driver optocoupler is enough.

#### Boundaries
Boundaries: this card covers the driver itself — why it exists, how drive voltage and the gate loop are set, isolation and protection features, how to read the parameters, how to judge failures. Power-device physics belongs to [[igbt]], [[sic-mosfet]], [[gan-device]]; isolation supply to [[isolated-supply]]; the protection chain to [[power-fault-protection]]; packaging and thermal to [[power-module-packaging]]; inverter topologies to [[traction-inverter]]; modulation and dead time to [[pwm-modulation]]; EMC to [[emi-emissions]]; automotive qualification to [[aec-q100]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Gate drive chain: controller logic enters an isolated driver that amplifies it into ampere-level gate pulses for the high-voltage switch, with Miller clamp, desaturation detection and soft turn-off annotated as integrated functions">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Gate driver: the fast porter between control and power</text>
  <rect x="20" y="90" width="70" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="55" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">Controller</text>
  <text x="55" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">3.3V logic</text>
  <rect x="130" y="80" width="90" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="175" y="100" font-size="12" fill="var(--text-2)" text-anchor="middle">Isolated driver</text>
  <text x="175" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">isolate · amplify</text>
  <text x="175" y="130" font-size="12" fill="var(--text-2)" text-anchor="middle">± drive voltage</text>
  <rect x="260" y="84" width="60" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="290" y="106" font-size="12" fill="var(--text-2)" text-anchor="middle">Power switch</text>
  <text x="290" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">hundreds of V</text>
  <line x1="90" y1="110" x2="130" y2="110" stroke="var(--gray-4)"/>
  <line x1="220" y1="110" x2="260" y2="110" stroke="var(--orange)" stroke-width="3"/>
  <text x="228" y="92" font-size="12" fill="var(--text-2)">gate pulses</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="24" y="150" width="106" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="85.8" y="168" text-anchor="middle">Miller clamp · no false on</text>
    <rect x="146" y="150" width="106" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="154" text-anchor="middle">desat detect · short prot.</text>
    <rect x="268" y="150" width="106" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="310.9" y="168" text-anchor="middle">soft turn-off · tame spikes</text>
  </g>
  <text x="200" y="204" font-size="12" fill="var(--text-2)" text-anchor="middle">drive parameters write switching loss · EMI · oscillation</text>
</svg>
```

### 一句话
The gate driver translates a 3.3V whisper into ampere-level gate shouts — every one of its parameters is written directly into switching loss, EMI and reliability.

### 使用场景
**什么时候用**
- High-side drives of bridge topologies (inverters, half-bridge DC-DC) — isolation mandatory
- Precision drives for narrow-window SiC/GaN devices
- High-power applications needing short-circuit protection and soft turn-off
- SiC/IGBT bridge legs needing negative-voltage turn-off — high Miller false turn-on risk
- High-side drives near 100% duty cycle — bootstrap cannot refresh, use an isolated supply

**什么时候不用**
- Single-transistor low-power circuits — simple drives suffice
- Low-end MOSFET circuits — full-featured drivers are waste
- Very low-frequency on/off control (e.g., load switches) — dynamic loss is negligible
- Relay or contactor coil drive — the load is not a gate capacitance

### 主线位置
当前: 2
标题: Power chain: battery to wheels
说明: The driver is the neural interface of power conversion — the controller's will travels through it

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Isolated supply**：the isolated supply feeds the driver (see [[isolated-supply]]); the driver uses that power to drive the switch — supplier versus consumer.
- vs **Gate resistor**：the gate resistor limits current between driver and gate (setting speed and oscillation); the driver generates the gate voltage — "how to switch" versus "how fast".
- vs **Desat protection vs software overcurrent**：desat lives in the driver, hardware, microsecond-class (see [[power-fault-protection]]); software overcurrent is controller-side, millisecond-class — two orders apart, depth not substitutes.
- vs **Active clamp**：the Miller clamp sits on the gate side, shorting an off device's gate to the negative rail to stop dv/dt false turn-on; the active clamp sits on the power loop, absorbing the energy of turn-off voltage spikes — one prevents a false turn-on, the other clips a spike.

### 选择题
A half-bridge "explodes at power-up"; scopes show mismatched upper/lower driver delays. The explanation and fix?
- A. Bad transistors — replace them
- B. Driver delay mismatch erodes the dead time causing shoot-through — correct the delay match or widen the dead time
- C. Bus capacitance too large causing surge
- D. Raise the switching frequency
答案: B
解析: Shoot-through means both devices conduct simultaneously — mismatched delays ate the dead time and the direct current destroys the devices at power-up; the fix is delay correction or a wider dead time. Replacing parts (A) treats symptoms, C/D are unrelated.

### 接下来学什么
- [[isolated-supply]] —— the driver's power and isolation infrastructure
- [[power-fault-protection]] —— the full protection chain around desaturation
- [[sic-mosfet]] —— why newer devices demand stricter drive discipline
- [[igbt]] —— drive-voltage windows and switching behavior of silicon devices

### 来源
- Gate drive design textbook (name reference)
- Power device driver application notes (name reference)
