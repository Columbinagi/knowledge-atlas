## 308. Temperature Sensor

- id: `temperature-sensor`
- 主题: `t3`

### 你可能会说

> Motor windings, battery cells, coolant… everything needs temperature — what measures it?

### 是什么
An automotive temperature sensor (a device converting temperature into electrical signals — mainstream NTC thermistors whose resistance falls exponentially with temperature, and platinum RTDs whose resistance rises slightly and linearly) is one of the largest sensor families. It exists because heat is the number-one management object of automotive electronics (motor, battery, power devices, cabin), and temperature data is the input to every thermal-management decision. Temperature is also a slow variable: elements have heat capacity, packages have thermal resistance, and readings lag by nature — the sensing chain wants "accurate and trustworthy", not "fast".

### 别名
NTC thermistor、Platinum RTD (PT)、Temperature probe、Thermal element、Resistance temperature detector (RTD)

### 正文分点
#### Principle
The NTC (negative temperature coefficient) thermistor's resistance–temperature relationship is an exponential curve — highly sensitive (a few percent of resistance change per degree) but strongly nonlinear, needing table lookup or formula conversion; self-heating is its inherent error source (the measuring current itself warms the element). Platinum RTDs (the PT family) are linear, accurate and stable, but low in sensitivity (fractions of an ohm per degree) and costly — precision measurement and calibration references take them. The division of labor: volume and breadth go to NTC, precision and references go to platinum RTDs.

Write the exponential relation as R(T) = R25 × e^{B(1/T − 1/298.15)}; the B value (material constant) sets the curve shape and commonly sits in the 3000–5000 K range (indicative). Sensitivity is on the B/T² order — about 3%–5%/°C near room temperature (indicative) and falling to the 1% level at the hot end — so the same NTC is sensitive when cold and dull when hot, and conversion can only go by table lookup with interpolation (see [[signal-conditioning]]). With R25 and B each toleranced at the ±1% level, interchange error can reach the ±1–3 °C range (indicative) — which is the basis for swapping parts in volume without calibration.

Self-heating is an inherent NTC error: the measuring current dissipates I²R power in the element, and the equilibrium temperature rise is roughly the power divided by the dissipation coefficient (of the mW/°C order, very different in air versus liquid). Too little current starves the signal-to-noise ratio, too much lifts the reading through self-heating, so the design balances somewhere in the µA–mA range (indicative); at the hot end resistance is low and power falls, so self-heating error actually weighs more at the cold end.

Platinum RTDs are near-linear and stable enough to serve as references, at the cost of a small signal: Pt100 is about 100 Ω at 0 °C with a temperature coefficient of about 0.385%/°C (industry convention), so one degree moves only fractions of an ohm; constant-current excitation, low-noise amplification and lead-resistance compensation (three- or four-wire, see [[signal-conditioning]]) are required. Its main battlefield on the vehicle is precision measurement and calibration references.

#### Sensing chain and signal conditioning
The accuracy budget must lay the whole chain out on the table: NTC tolerance, the divider resistor's tolerance and temperature drift, reference voltage and ADC gain/offset errors, plus self-heating and lead resistance. Ratiometric sampling (ADC reference and divider supply from the same source) cancels the reference-voltage error, a common move in automotive-grade temperature channels (indicative). On the NTC curve a 12-bit ADC's "one code" maps to uneven temperature steps, so lookup-table interpolation must work in the resistance domain. Diagnostic thresholds are also tied to the divider topology — with the NTC to ground and a pull-up to the reference, an open reading drifts toward full scale and a short toward zero; change the topology and the fault direction flips.

Filtering versus response is a trade-off: an RC low-pass and a moving average suppress noise but also slow the response, and over-temperature protection is already slow — stacking more filtering may miss the early signs of thermal runaway. The common practice is a fast lane and a slow lane — a short window for protection, a long window for estimation — plus diagnostics for jumps faster than physics allows (see [[asil-functional-safety]]). Diagnostics go beyond open and short: plausibility windows, cross-channel checks and signal freezing are all mandatory items.

#### What it does
Motor winding temperature (monitoring embedded in the winding, the key input to protection thresholds), cell temperature (BMS input), power device temperature (inverter heatsink — note it reads the "measurable point", not the junction, see [[power-thermal-design]]), coolant and ambient (thermal-loop inputs). Mounting location decides data value: measuring a winding means embedding — surface placement only reports history.

Temperature data serves four purposes: protection (over-temperature derating and cut-off), control (the thermal loop's pumps, fans, valves and cabin air conditioning), estimation (cell temperature enters SOC/SOH models, winding temperature enters torque limits) and diagnostics (channel comparison and aging trends). Layout is also part of the design: the pack gets multi-point placement per module, the motor gets one sensor embedded in each of the three phase windings, the inverter's NTC is bonded to the baseplate (see [[power-thermal-design]]), and coolant inlet/outlet temperatures are differenced — a single point cannot stand for the whole pack.

#### Key parameters and typical magnitudes
Start with the temperature range: ambient and coolant channels commonly cover −40 to +125 °C; motor windings reach the 180–200 °C range depending on insulation class; the cell operating window is about −40 to +85 °C (typical magnitudes, per the battery documentation); the power module's NTC measures near the case, close to the 150–175 °C junction limit; exhaust and other hot spots take thermocouples. The first selection step is to draw the sensing point's true temperature range clearly — accuracy talk comes after.

Separate element accuracy from system accuracy: an NTC element carries a resistance tolerance of the ±1% order, and once installed the divider, ADC and self-heating add up, so system accuracy usually lands in the ±1–3 °C range (indicative); a platinum system can reach the ±0.1–0.5 °C range (indicative, depending on accuracy class and conditioning). Accuracy is uneven across the temperature range — datasheet optima are often quoted at 25 °C — so acceptance must follow the working range, not the room-temperature point.

Response time is expressed as a thermal time constant: a bare element responds in under a second, while a sheathed or liquid-immersed package typically runs from seconds to tens of seconds (indicative); embedded-in-winding sensors are slower, and end-surface mounting is faster but less representative. The time constant also varies with the medium — slow in air, fast in liquid — so bench response cannot be transferred directly to a vehicle loop. Three more parameters often missed: dielectric withstand (channels inside a high-voltage pack must meet isolation requirements), the dissipation coefficient (which caps the measuring current) and diagnostic capability (which belongs to [[asil-functional-safety]]).

#### How to select and install
Sort selection by four questions: how wide the temperature range, how high the accuracy, how fast the response, how large the volume. High-volume points in the −40 to +150 °C range take NTC (10 kΩ with a B value of 3.4k is a frequent pairing, indicative); precision references take platinum; board-level sensing takes a digital temperature IC; hot spots take thermocouples; non-contact surfaces take infrared. Selection is finding the grade whose error budget is just enough.

Mounting location often decides data quality more than the element's grade. In a motor winding the element must be embedded into the end winding or the slot, potted in place and in stable thermal contact with the copper — glued to the end-cap surface, it reads case temperature; on a cell the probe is bonded to the terminal post or the can surface and pressed down with a thermal pad; a coolant probe must sit where flow is sufficient, properly sealed, since air bubbles and dead zones freeze the reading at a false low; an ambient probe must avoid heat radiation, sunlight and self-heating.

On the electrical and process side: an NTC needs only two wires, while platinum goes three- or four-wire; route signal lines apart from HV harnesses, with shielding and filtering where needed (see [[pcb-layout-emc]] and [[shielding-design]]); use keyed connectors and control terminal crimp quality, since contact resistance is the most common false fault. After assembly, run a two-point check at room temperature and at high temperature to catch reversed fitting, poor contact and a mismatched lookup table.

#### Key metrics or failure modes
Four anchors: accuracy and interchangeability (NTC B-value and resistance tolerances set swap error), self-heating (balancing measurement current against thermal sinking), response time (package and placement set thermal lag), and connector contact resistance (a drifting contact masquerades as a temperature jump). Typical failure scene: contact-resistance drift misread as a "sudden temperature drop" — when the curve shows an impossible instantaneous jump, check the harness and connectors before unscrewing the sensor.

Classifying by mechanism makes troubleshooting easier: the element itself (NTC cracking, lead fatigue, platinum contamination drift), package and sealing (moisture ingress, potting cracks — a coolant probe taking water reads low or jumps erratically), mounting (debonding, degraded thermal contact, showing as slower response), harness and connectors (contact resistance, open wire, short to ground), circuitry (divider drift, ADC or reference faults) and interference (EMC spikes). The fingerprints differ: element drift is slow, contact faults jump, and interference lines up with switching events.

Write the criteria as three executable lines: the reading leaves the physical window, the rate of change exceeds physical possibility (thermal inertia means temperature cannot jump 20 °C in 100 ms), and channels diverge from each other or from the model over time; add termination diagnostics (open/short) and signal freezing on top, and most field failures are covered. Note that out-of-range and open may coincide: the NTC has a large resistance at the cold end, so an open also reads like extreme cold — the circuit must reserve an open-circuit window that does not overlap the lowest temperature.

The field troubleshooting order is fixed as "chain first, element last": read the diagnostic code → measure resistance across the connector and compare with the temperature table → check whether neighboring channels and the model fail together → only then pull the sensor. A heat gun or ice pack as a stimulus at the sensing point, watching whether the reading follows, distinguishes a bad sensor from a bad chain without disassembly; before replacing a part, confirm the connector, harness and lookup-table version.

#### When not to use it
"Open on overheat" protection (fusible cutouts) needs only a threshold device, not continuous measurement; digital temperature ICs (integrated ADC) beat NTC-plus-external-ADC on boards — choose per need, NTC is not the only answer.

Several scenes should not rely on it: exhaust and turbo areas take thermocouples; direct measurement on rotating parts needs slip rings or telemetry, so a thermal model is usually used instead; when junction temperature is wanted, the sensor can only read the measurable point, so the junction must be extrapolated from a loss model (see [[power-thermal-design]]); and to cover a whole pack's thermal distribution, a single point is not enough.

#### Boundary
This card covers only the element physics, sensing chain, selection and failure criteria of temperature sensors. The thermal-resistance chain and junction-temperature budgeting belong to [[power-thermal-design]]; the full conditioning chain belongs to [[signal-conditioning]]; cell temperature channel integration in the BMS belongs to [[battery-afe]]; digital output protocols belong to [[sent-interface]]; functional safety and diagnostics belong to [[asil-functional-safety]]; the sensor-family overview belongs to [[sensor-overview]]. Vehicle-level thermal management belongs to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="NTC versus platinum RTD characteristics: NTC resistance falling exponentially with temperature (sensitive, nonlinear), platinum rising linearly (linear, low sensitivity), with self-heating and contact resistance annotated as failure sources">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Two temperature routes: sensitivity versus linearity</text>
  <line x1="40" y1="140" x2="180" y2="140" stroke="var(--gray-4)"/>
  <line x1="40" y1="140" x2="40" y2="60" stroke="var(--gray-4)"/>
  <path d="M 50 70 q 30 8 50 30 q 30 26 70 36" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="60" y="60" font-size="12" fill="var(--text-2)">NTC: exponential fall</text>
  <text x="60" y="156" font-size="12" fill="var(--text-2)">sensitive · nonlinear · cheap</text>
  <line x1="220" y1="140" x2="370" y2="140" stroke="var(--gray-4)"/>
  <line x1="220" y1="140" x2="220" y2="60" stroke="var(--gray-4)"/>
  <path d="M 230 130 L 360 74" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <text x="235" y="60" font-size="12" fill="var(--text-2)">Platinum RTD: linear rise</text>
  <text x="235" y="142" font-size="12" fill="var(--text-2)">linear · precise · costly</text>
  <text x="257.4" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">failure sources: self-heating · contact resistance posing as temperature jumps</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">placement decides data value: embedded ≠ surface-mounted</text>
</svg>
```

### 一句话
Two temperature routes — NTC sensitive and cheap but nonlinear, platinum linear and precise but costly; mounting location and contact resistance often matter more than the element itself.

### 使用场景
**什么时候用**
- Thermal-management inputs for motor windings, cells, power devices and coolant
- Volume cost-sensitive measurement (NTC)
- Precision calibration and references (platinum)
- Multi-point temperature monitoring for pack thermal-runaway warning

**什么时候不用**
- Overheat-only protection — threshold devices
- Board-level chip temperature — digital ICs are simpler
- Contactless surface temperature — infrared measurement
- Exhaust and other hot spots — thermocouples

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: The temperature sensor belongs to the sensitive-element stage — thermal transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **NTC and platinum RTD**：sensitivity and cheapness versus linearity and precision — volume takes NTC, references take platinum.
- vs **Temperature switch**：a switch reports a boolean threshold crossing (protection); a sensor reports continuous values (management) — purpose decides form.
- vs **Infrared measurement**：infrared is contactless surface temperature; NTC/platinum are contact — vehicle embedded sensing is contact-based.
- vs **Digital temperature IC**：the NTC is the sensitive element, with linearization and ADC outside; a digital temperature IC integrates sensing, ADC and interface in one chip — easier on boards, while long runs at high temperature still favor discrete NTC.

### 选择题
A battery temperature channel shows an "impossible instantaneous drop" that later recovers. The first check by priority?
- A. Replace the sensor immediately
- B. Check harness and connector contact resistance on that channel — poor contact poses as a temperature jump
- C. Raise sampling frequency
- D. Lower sampling current
答案: B
解析: "Instantaneous jump + recovery" is the contact-fault fingerprint — connector resistance shifts the sampling divider directly; audit the chain before touching the sensor.

### 接下来学什么
- [[power-thermal-design]] —— one of the biggest consumers of temperature data
- [[signal-conditioning]] —— conditioning details of the NTC sampling circuit
- [[battery-afe]] —— where cell temperature channels integrate
- [[sent-interface]] —— how temperature sensors output digitally
- [[asil-functional-safety]] —— diagnostics and safety requirements for temperature channels

### 来源
- Temperature measurement textbook (name reference)
- Automotive temperature sensor application notes (name reference)
