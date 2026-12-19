## 236. Power Fault Protection

- id: `power-fault-protection`
- 主题: `t2`

### 你可能会说

> Short-circuit currents reach thousands of amps — can protection really arrive in time?

### 是什么
Power fault protection is the layered mechanism detecting and handling power-stage electrical faults: hardware layer (desaturation detection, overcurrent comparators — microsecond response), system layer (software overcurrent and over-temperature monitoring — millisecond), and path layer (contactor breaking, fuses). It exists because power switches tolerate shorts for only microseconds to tens of microseconds (device specs as of 2026) — software cannot react in time; only hardware detection plus fast turn-off can save the device. It is not a single component but a chain from detection and decision to execution and recovery management: if any link lags, protection degrades to after-the-fact logging.

### 别名
Power protection、Overcurrent protection、Desaturation protection、Short-circuit chain

### 正文分点
#### Principle
Hardware protection's core is desaturation detection: a healthy conducting switch shows a low drop; under short circuit the current surge lifts the drop sharply — the driver monitors the on-state voltage, declares a short past the threshold and turns off immediately (see the integrated protection in [[gate-driver-ic]]). The turn-off itself is dangerous — severing a short-circuit current creates a huge voltage spike, so soft turn-off (staged voltage reduction stretching the process) and active clamping (returning spike energy to the bus) cooperate. The software layer handles the "slow but broad": sustained overcurrent, over-temperature and stall monitoring with derating.

Desaturation watches for the device leaving its working region: a healthy on-state drop is on the order of one to two volts, while a short drives the current up so hard that the device falls out of saturation and the drop jumps to the hundred-volt class, approaching the bus voltage (typical magnitude). Instantaneous power then reaches the kilowatt class and the junction temperature climbs on a microsecond scale — so detection watches the device state rather than a current reading. Where the short exists at turn-on, the circuit must first clear the blanking time, and that blind spot is the easiest parameter to get wrong.

#### Fault classes and detection means
Power-stage faults go beyond shorts: the short-circuit class relies on desaturation and phase-current overcurrent comparators (microsecond); the overload class on phase-current RMS and thermal models (millisecond to second, with torque limiting and derating as the action); the voltage class on bus sensing and driver UVLO; the thermal class on temperature sensors and thermal models; contactor welding and precharge timeout on contact diagnosis (see [[precharge-circuit]]). The principle in one line: only the short-circuit class must be beaten by hardware before the device dies; everything else may be handled slowly by software.

#### What it does
Three defense lines with distinct duties: hardware saves "the device's life" (microsecond short handling), software keeps "the system steady" (millisecond derating and strategy switching), the path layer takes "the last stand" (contactor break, fuse melt). The design discipline is layer cooperation, not substitution — each layer's speed and coverage differ by design.

Four jobs: recognize (separate shorts, overloads and sensor faults), bound the time (the total detection-to-off delay stays inside the withstand budget), steer to safety (derate, limit torque, block pulses, open the HV path), and log and recover (fault codes, retry limits, reset conditions). The most underrated is recognition — a false trip does more than stop the car; repeated false alarms teach people to ignore warnings.

#### Key parameters and typical magnitudes
Read them in three groups: time, threshold, energy. Time: blanking of a few microseconds, comparator and driver delays from hundreds of nanoseconds to a microsecond, soft turn-off of a few microseconds, software protection of one to ten milliseconds, contactor break in tens of milliseconds, fuse melt in milliseconds (all typical magnitudes or indicative). Threshold: desaturation thresholds sit in the several-volt to ten-volt class, above the maximum on-drop across temperature and well below the bus voltage; overcurrent thresholds follow rated-current multiples. Energy: short-circuit power is bus voltage times short current and energy is power times time, so a slower soft turn-off carries a few extra microseconds of energy.

An indicative budget (not measured): 10 microseconds of device withstand, 3 for blanking, 1 for comparator and driver, 3 for soft turn-off, leaving about 3 microseconds of margin — any overrun becomes "it tripped but did not save it". Actual values follow device datasheets and bench tests.

#### Setting thresholds and timing
Settings are back-derived from device constraints: look up the short-circuit withstand time and maximum turn-off current to fix the total budget; estimate the turn-off spike from the highest bus voltage and stray inductance to set soft turn-off speed and whether clamping is needed; place the desaturation threshold above the worst-case on-drop across temperature and end of life, with hysteresis; let blanking and filtering cover the turn-on transient without eating too much of the budget; configure software over-temperature and overcurrent thresholds and gradations separately — hardware only saves the device; finally verify with fault injection and short-circuit tests.

The timing chain: detect → block the driver → soft turn-off → report → system unloading → contactor break → discharge. Every step is slower than the one before, and "pulses first, HV later" is the fixed order.

#### After the trip: latching, grading and recovery
After the action come three questions: latch or not, degrade to what, recover when. Short-circuit protection usually latches and allows a reset only after the controller has read the fault code; auto-retry must be limited in count and interval — every retry injects short-circuit energy again. Grade by consequence: derate (over-temperature, mild overcurrent), limit torque (sensor faults), must stop (short, driver fault), must open HV (insulation, welded contactor). Short events demand a power cycle or cleared diagnostics, thermal events may self-recover after cooldown; the software watchdog and the hardware latch must stay independent. Fault grading is reported to the vehicle, which decides warning, speed limit or HV cutoff (vehicle-level strategy belongs to the nev atlas).

#### Working with other protection paths
Four paths each have a time-versus-cost profile: hardware fast protection (microsecond) saves the device at the price of possible false trips; software monitoring (millisecond) keeps the system stable and grades the derating but cannot save a short; fuses (millisecond, one-shot) protect the harness from fire, sized by I²t and required to ride through inrush and precharge current; contactors (tens of milliseconds, recoverable) isolate and clear faults, where breaking capability and weld diagnosis matter (see [[precharge-circuit]]). Using a fuse in place of device protection is wrong — the speeds differ a thousand-fold.

Active short circuit is another route: on inverter failure the machine's three phases are deliberately shorted so the windings absorb energy and a high-speed back-EMF cannot pump the bus into overvoltage (the strategy follows the vehicle safety concept; see [[hv-safety-discharge]]), complementing passive protection.

#### Key metrics or failure modes
Three anchors: detection response (must beat the device's short-circuit withstand), threshold setting (too sensitive false-trips, too lax misses — desat thresholds must clear the maximum normal on-drop), and post-action policy (fault latching versus auto-retry). Typical failure scene: over-long desat filtering time — detection arrives after the device has exceeded its withstand, "protected but not saved"; another is thresholds set too close, normal current surges misread as shorts — "occasional stoppages" pointing at protection parameters.

Two more insidious classes: the detection chain itself failing — an open desaturation diode or a dead comparator leaves protection looking online but blind; and protection being bypassed — software masking hardware faults, thresholds widened, codes cleared.

#### Quality and failure criteria
Acceptance asks "did it trip correctly, and was it in time": trip time (from the step to gate turn-off, shorter than the device withstand with margin, not triggered by normal peaks), turn-off quality (no second turn-on, spike below the voltage rating, no gate ringing), detection-chain integrity (fault injection must raise the matching code; power-on self-test covers comparators, references and driver supply), and consistency and drift (thresholds stay in band across temperature and end of life).

Troubleshooting order: fault codes and freeze frames → protection settings against the withstand budget → the detection chain (desat diode, sampling zero drift, driver supply) → interference (false trips only under high dv/dt usually mean coupling and layout; see [[automotive-transients]]). "Intermittent false trips" point at margin and immunity; "never trips" points at a dead detection chain.

#### When not to use it
Small circuits without short-withstand constraints can rely on fuses; but "fuse only" on high power is a catastrophic design — fuses respond in milliseconds, withstand is microseconds: a thousand-fold gap.

#### Boundaries
Boundaries: this card covers only the power-fault protection chain — layer mechanics, fault classes, detection means, parameter settings, action timing, recovery and criteria. Desaturation circuits and driver-integrated protection belong to [[gate-driver-ic]]; current sensing to [[current-sensing]]; contactors and precharge to [[precharge-circuit]]; discharge and insulation to [[hv-safety-discharge]]; device physics to [[igbt]], [[sic-mosfet]], [[gan-device]]; modules and thermal to [[power-module-packaging]], [[power-thermal-design]]; inverters to [[traction-inverter]]; DC-DC and on-board chargers to [[dc-dc-converter]], [[onboard-charger]]; functional safety to [[asil-functional-safety]], [[safety-mechanisms]]; transients to [[automotive-transients]]; vehicle-level strategy to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-layer protection: hardware desaturation detection with microsecond turn-off (soft turn-off and clamping), software millisecond derating, path-layer contactor and fuse as backstop; the timeline marks the response-speed gap">
  <text x="250.8" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Three layers: fast saves the device, slow keeps the system, path is backstop</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="24" y="42" width="116" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="82" y="62" text-anchor="middle">hardware · μs</text>
    <text font-size="12" x="82" y="78" text-anchor="middle">desat → instant off</text>
    <rect x="152" y="42" width="116" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="210" y="62" text-anchor="middle">software · ms</text>
    <text font-size="12" x="210" y="92" text-anchor="middle">overcurrent/heat → derate</text>
    <rect x="280" y="42" width="96" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="328" y="62" text-anchor="middle">path · backstop</text>
    <text font-size="12" x="328" y="78" text-anchor="middle">contactor · fuse</text>
  </g>
  <path d="M 140 68 L 152 68 M 268 68 L 280 68" stroke="var(--gray-4)"/>
  <rect x="24" y="120" width="352" height="40" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <g font-size="10" fill="var(--text-2)">
    <text font-size="12" x="40" y="138">withstand: μs class</text>
    <text font-size="12" x="150" y="124">hardware: must be faster μs</text>
    <text font-size="12" x="254.8" y="138">software: 1000× slower</text>
  </g>
  <line x1="24" y1="160" x2="376" y2="160" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="172" width="100" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="90" y="189" text-anchor="middle">soft turn-off: tame spikes</text>
    <rect x="152" y="172" width="100" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="202" y="175" text-anchor="middle">active clamp: absorb</text>
    <rect x="264" y="172" width="100" height="26" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="314" y="189" text-anchor="middle">fault latch: no retries</text>
  </g>
</svg>
```

### 一句话
Power protection is a layered clock race — the device grants microseconds, the hardware layer must outrun it; software and path layers handle the slow and steady.

### 使用场景
**什么时候用**
- Short-circuit protection chains of inverters and DC-DC
- Protection parameter tuning (desat thresholds, filter times, dead-time interplay)
- Fault latching and recovery policy design
- Checking short-circuit withstand against the protection window at device selection
- Fault injection and short-circuit test acceptance of the protection chain
- Field issues such as "occasional protective stops" or "protection did not save it"

**什么时候不用**
- Small circuits without short-withstand constraints — a fuse suffices
- Substituting software for hardware fast protection — temporally impossible
- Treating protection as a backstop for undersized devices — it is the last line, not the first
- Low-voltage, low-current load switches — built-in current limiting or a simple comparator is enough
- Auxiliary systems with only over-temperature or overvoltage monitoring — no full short-circuit chain needed

### 主线位置
当前: 5
标题: Power chain: battery to wheels
说明: Protection belongs to the safety link — the device's last line of survival

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Desaturation vs software overcurrent**：desat lives in the driver, hardware, microseconds (see [[gate-driver-ic]]); software is milliseconds — a thousand-fold gap, depth not substitutes.
- vs **Fuse vs contactor**：the fuse melts once, speed between hardware and software; the contactor breaks recoverably but slower — backstop players, not mains.
- vs **Overvoltage protection**：shorts are current faults, overvoltage is voltage faults (see [[automotive-transients]]) — different quantities and devices entirely.
- vs **Overload protection vs short-circuit protection**：overload watches heat accumulation (millisecond-to-second derating); a short watches instantaneous energy (microsecond turn-off) — one word "overcurrent" hides two time scales, different thresholds and different actuators.

### 选择题
An inverter occasionally "protectively stops" during normal current surges, recovering after reset. What to audit first?
- A. Replace the power module
- B. Whether desat thresholds sit too close to the maximum normal on-drop and filter times are reasonable — threshold-induced false trips
- C. Increase coolant flow
- D. Flash newer software
答案: B
解析: "Normal current triggers protection, reset clears it" is the false-trip signature — insufficient margin between threshold and normal drop, or over-short filtering, misreads surges as shorts; auditing thresholds and filters comes first. A/C/D do not match the intermittent false-trigger signature.

### 接下来学什么
- [[gate-driver-ic]] —— the hardware protection's home
- [[hv-safety-discharge]] —— system safety handling after protection fires
- [[power-thermal-design]] —— the thermal basis of over-temperature protection
- [[current-sensing]] —— the "eyes" protection depends on
- [[asil-functional-safety]] —— how safety goals constrain the protection chain

### 来源
- Power device short-circuit protection notes (name reference)
- Inverter protection chain design material (name reference)