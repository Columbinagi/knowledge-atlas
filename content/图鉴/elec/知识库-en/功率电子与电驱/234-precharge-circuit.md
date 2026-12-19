## 234. Precharge Circuit & Contactor

- id: `precharge-circuit`
- 主题: `t2`

### 你可能会说

> Why "pre-charge" before powering the HV system? Can't we just close the switch?

### 是什么
The precharge circuit and contactors are the execution mechanism for the HV system's power-up sequence: contactors (high-current electromagnetic switches that make and break the main power path) plus a precharge resistor and a precharge contactor (which first bring the DC-link capacitors up to near battery voltage before the main contactor closes). It solves one problem — the inverter's bus capacitors are "empty vessels" at the instant of power-up, so closing the main contactor directly would let them swallow the full voltage instantly, and the inrush can weld contacts and destroy devices. Mechanistically, precharge uses a calculable resistor to spread the unavoidable act of charging the capacitor from a millisecond-scale violent dump into a controlled process of tens to hundreds of milliseconds, so the main contactor closes at near-zero voltage difference.

### 别名
HV power-up circuit、Precharge resistor、Main contactor、Relay set、Precharge relay、Precharge loop、HV power-up sequence circuit、Main positive and negative contactors、HV distribution box contactor set

### 正文分点
#### Principle
Three-step power-up: (1) close the precharge contactor — current flows through the precharge resistor and charges the bus capacitors at a limited rate, with the RC time constant setting the speed (milliseconds to hundreds of milliseconds); (2) once bus voltage approaches battery voltage (usually 90%+), close the main contactor — the voltage difference is now small and the surge negligible; (3) open the precharge branch and run normally. Power-down has its own discipline: unload before breaking, because a contactor breaking a large current draws an arc, and contact material and arc-control design are the core craft of a contactor.

Where the surge comes from: the bus capacitor is a capacitive load whose voltage starts at zero, so at the first instant nearly the whole battery voltage sits across the loop resistance. Without a precharge resistor, the only current limiting is battery internal resistance plus busbar and capacitor ESR (milliohms to tens of milliohms, indicative), and at several hundred volts the peak current can reach thousands of amps; the energy the capacitor must absorb is ½CU² — at 400V and a few hundred microfarads, tens of joules (indicative) — enough, delivered in tens of milliseconds, to weld contacts and punch through devices.

Why RC: the precharge resistor and bus capacitor form a first-order RC loop; charging current decays exponentially with a peak of about U/R, reaching 90% in about 2.3τ and 95% in about 3τ (τ = RC). A larger resistor lowers the surge but charges slower; a smaller one charges faster but allows more surge — the two goals pull opposite ways, so the design job is to squeeze the surge inside what devices and contacts can take, and the precharge time inside a power-up delay the user will tolerate.

Why the main contactor must wait: closing surge equals the voltage difference across the two sides divided by loop resistance; once the bus is near battery voltage the difference is tiny and closing draws almost no current. Closing before precharge finishes means the main contactor absorbs an unlimited surge on behalf of the resistor.

#### What it does
Safety duties far beyond "a switch": contact state must be monitored (welded-contact detection — a diagnostic circuit that proves the ability to break), and the precharge resistor must be rated for both power and energy (every precharge eats a slice of energy). The whole sequence is orchestrated by the BMS or the vehicle controller.

It feeds the entire bus: the inverter's bus capacitance, the input capacitance of the on-board charger and the DC-DC converter, the PTC heater and the electric compressor all hang on the same HV bus (see [[traction-inverter]], [[dc-dc-converter]], [[onboard-charger]]); the larger the total capacitance, the slower the charge and the bigger the energy — so any change of capacitor or layout forces a re-check of the resistor and timing criteria. It also provides mechanical isolation (a semiconductor switch that is off still leaks and can fail short) and state readback.

#### Key metrics or failure modes
Four anchors: inrush limiting (the resistor's core mission), precharge time (the user-perceived power-up delay), contactor contact life (mechanical and electrical), and contact-state diagnosability (weld detection — safety-critical). Typical failure scenes: insufficient resistor energy or frequent power cycles burn it open — "power-up failure, precharge timeout"; the other class is a welded main contactor contact, which turns the next power-up into a direct loaded short — the weld diagnostic circuit exists for exactly this.

The four pull against each other: a bigger resistor lowers surge but slows precharge, a smaller one speeds it up but leaves less energy margin; contact life shrinks as surge grows; diagnosability costs extra sampling channels and diagnostic timing.

#### Key parameters and typical magnitudes
Bus voltage is the first coordinate: passenger cars are mainly on 400V-class platforms, with high-voltage platforms reaching the 800V class (industry convention; exact ratings and limits follow the vehicle documentation). Energy scales as ½CU², so doubling voltage roughly quadruples energy — an 800V platform cannot copy a 400V design as is.

Precharge resistor: resistance from tens of ohms to a few hundred ohms (indicative), initial inrush held to a few amps up to tens of amps (indicative), single-shot energy in the tens of joules (indicative); check pulse energy and the average power across repeated cycles as two separate accounts — sizing only by rated power is the most common trap. Three questions for resistor selection: is the energy enough, is the resistance window right, and is an open-circuit failure the safe way to fail.

Precharge time in the tens to hundreds of milliseconds (indicative), with the criterion being bus voltage reaching some fraction of battery voltage (commonly in the 90% range, indicative); leave margin for capacitor tolerance and low-temperature internal resistance. Main contactor rated current in the hundreds of amps (indicative), coil usually 12V or 24V (indicative), mechanical life in the hundreds of thousands to a million operations (indicative), with loaded-break electrical life far lower; closed-contact resistance in the milliohm range (indicative), rising with electrical erosion and an early aging signal.

#### Design and selection points
Contactor selection comes down to four things: DC breaking capability (breaking at maximum load current), coil drive (pick-up and hold currents differ; PWM can cut holding power but must not cause undervoltage release), auxiliary contacts and state readback (the hardware basis for weld diagnostics), and the HV interlock interface.

Timing parameters must be fixed and verified by fault injection: the precharge timeout threshold, the bus-voltage criterion for closing the main contactor, the delay before opening the precharge branch after main closure, and the unload-before-break order at power-down (indicative; follow the vehicle safety concept and controller design). These parameters are jointly set by total bus capacitance, resistor value and battery internal resistance; changing any one forces a re-check of the others.

#### Welded-contact diagnostics
A welded main contactor is the most dangerous case: the driver believes the HV system is down while the bus is still live; on the next power-up the precharge branch is bypassed and the surge hits already-charged capacitors directly, and the HV cannot be disconnected at all — the last line of defence, mechanical isolation, is gone.

The diagnostic idea is to compare measurement against expectation: read bus voltage before power-up — if the command is open yet the bus stays near battery voltage, a contactor is welded or the sampling chain is faulty, and HV must not be applied; after closing the precharge branch the voltage should climb slowly along the RC curve — climbing too fast means the resistor is bypassed (the main contactor is already shorted), too slow or flat means the precharge loop is open. Auxiliary contacts only prove mechanical position; a test pulse can expose the hidden failure of "mechanically closed but electrically open" (indicative; timing follows the controller design).

#### Quality and failure criteria
Precharge resistor open circuit: the symptom is "power-up failure, precharge timeout", with bus voltage flat or rising very slowly; root cause is usually insufficient energy margin plus frequent power cycles, or poor heat dissipation; the criterion is measuring resistance and inspecting appearance (discolouration, cracking). Resistance drift shows up as occasional power-up failures (higher) or larger surge (lower), and a continuity test will not catch it.

Welded contact: cannot break, or the next power-up trips protection immediately; closed voltage difference should be near zero (indicative) and open voltage difference should equal bus voltage. Electrical erosion shows up as higher temperature rise under load and a larger bus droop — watch the trend. Coil and driver failure shows as no pick-up or chatter, with bus voltage still rising, which distinguishes it from the resistor-open "voltage flat" case; arc erosion can also degrade insulation, and insulation monitoring belongs to [[hv-safety-discharge]].

#### When not to use it
Small systems without a large bus capacitor need no precharge; 48V systems run low voltage where surge is tolerable, and semiconductor switches can replace contactors. Precharge exists because of capacitance plus high voltage — lacking either, it is unnecessary.

Even with capacitance, do the math first: if unlimited inrush already sits inside device and contact ratings, adding precharge only adds cost and failure points; frequent switching does not suit mechanical contacts and should go to semiconductors; low-voltage circuits that only switch signals are better served by relays.

#### Boundaries
This card covers only the precharge sequence and the contactor layer: power-up timing, resistor and contactor selection, contact diagnostics and failure judgement. Relays and fuses inside the battery, BMS sampling and strategy belong to [[battery-afe]] and the nev atlas; discharge after power-down and insulation monitoring belong to [[hv-safety-discharge]]; the bus capacitor and the inverter itself belong to [[traction-inverter]]; the bus's other big loads belong to [[dc-dc-converter]] and [[onboard-charger]]; HV loop fault protection belongs to [[power-fault-protection]]; functional-safety level allocation belongs to [[asil-functional-safety]]; e-drive integration and packaging belong to [[edrive-integration]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="HV power-up sequence: battery through precharge contactor and resistor charges the bus capacitors, main contactor closes once voltage is near, precharge branch opens; the timeline below shows limited current during precharge and near-zero difference at main closure">
  <text x="207.9" y="10" font-size="12" fill="var(--text-2)" text-anchor="middle">Precharge: feed the capacitors small, then throw the big switch</text>
  <rect x="20" y="46" width="70" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="55" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">Battery</text>
  <text x="55" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">hundreds of V</text>
  <rect x="104" y="30" width="30" height="20" rx="4" fill="var(--surface)" stroke="var(--border)"/>
  <text x="119" y="24" font-size="12" fill="var(--text-2)" text-anchor="middle">precontact</text>
  <rect x="104" y="76" width="30" height="20" rx="4" fill="var(--brand)" opacity="0.5"/>
  <text x="119" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">main contactor</text>
  <rect x="146" y="30" width="34" height="20" rx="3" fill="var(--surface)" stroke="var(--border)"/>
  <text x="163" y="38" font-size="12" fill="var(--text-2)" text-anchor="middle">precharge R</text>
  <rect x="196" y="46" width="44" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="218" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">bus caps</text>
  <text x="218" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">empty at start</text>
  <rect x="262" y="46" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="292" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">inverter</text>
  <text x="292" y="82" font-size="12" fill="var(--text-2)" text-anchor="middle">the load</text>
  <line x1="90" y1="40" x2="104" y2="40" stroke="var(--gray-4)"/>
  <line x1="134" y1="40" x2="146" y2="40" stroke="var(--gray-4)"/>
  <line x1="180" y1="40" x2="196" y2="52" stroke="var(--gray-4)"/>
  <line x1="90" y1="86" x2="104" y2="86" stroke="var(--gray-4)"/>
  <line x1="134" y1="86" x2="196" y2="80" stroke="var(--gray-4)"/>
  <line x1="240" y1="68" x2="262" y2="68" stroke="var(--gray-4)"/>
  <line x1="30" y1="176" x2="370" y2="176" stroke="var(--gray-4)"/>
  <path d="M 40 176 h 40 l 0 -8 h 20 l 0 -22 h 60 l 0 -34 h 80" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="44" y="196" font-size="12" fill="var(--text-2)">precharge: current limited</text>
  <text x="215.2" y="196" font-size="12" fill="var(--text-2)">main closure: difference ≈ 0</text>
</svg>
```

### 一句话
The precharge sequence's essence is "let the capacitors eat before serving the main course" — without it, power-up inrush is an execution order for the contacts and devices.

### 使用场景
**什么时候用**
- Any HV system with large bus capacitors at power-up
- Safety-critical HV loops that need contact-state diagnostics
- HV power-down and fault-break paths
- Field diagnosis of precharge timeout and occasional power-up failures (three places: resistor energy, contact state, sampling chain)
- Selection and state-readback design of contactor sets and precharge branches in the HV distribution box

**什么时候不用**
- Small systems without large capacitors
- 48V low-surge scenarios (semiconductor switches suffice)
- Frequent switching duty — mechanical contact life is not enough
- Low-voltage signal-only circuits — relays are smaller and cheaper

### 主线位置
当前: 1
标题: Power chain: battery to wheels
说明: Precharge is step one of the HV DC link — one wrong sequence step paralyzes the whole system

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **HV contactor vs relay**：HV contactors carry hundreds of volts and amps with arc management and weld diagnostics; low-voltage relays are only signal switches.
- vs **Fuse**：a fuse is unrecoverable overcurrent protection (melts once); contactors are recoverable switching actuators — protection versus switching, different jobs.
- vs **Precharge and fast-charge precharge**：same principle (limited charging of capacitors), but for fast charging it runs at the post side or the HV distribution side — different venue, same object.
- vs **Precharge resistor vs discharge resistor**：the precharge resistor sits in series in the charging path to limit inrush; the discharge resistor sits across the bus capacitor to bleed residual energy after power-down (see [[hv-safety-discharge]]) — one handles the way in, the other the way out.

### 选择题
A car reports "power-up failure, precharge timeout"; the precharge resistor is found open. The most likely root cause?
- A. Frequent power-up cycles exhausting the resistor's energy rating until it overheats and opens
- B. Battery voltage too low
- C. Motor winding short
- D. Coolant low
答案: A
解析: Every precharge consumes a slice of the resistor's energy budget — repeated cycles (like failed-start retries) exhaust it until the resistor overheats and opens. B slows precharge without burning the resistor; C/D are off the precharge branch.

### 接下来学什么
- [[hv-safety-discharge]] —— the other side of power-down: discharge and insulation monitoring
- [[traction-inverter]] —— where the "empty vessel" that precharge feeds lives
- [[dc-dc-converter]] —— the bus's other big power consumer
- [[power-fault-protection]] —— how HV loop protection works with the contactor
- [[battery-afe]] —— where battery-side voltage sampling and sequence commands come from
- [[edrive-integration]] —— how contactor and precharge are placed in the e-drive assembly

### 来源
- HV electrical system design textbook (name reference)
- HV contactor and precharge application notes (name reference)
