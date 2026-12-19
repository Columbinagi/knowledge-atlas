## 324. Gas Sensor

- id: `gas-sensor`
- 主题: `t3`

### 你可能会说

> At the moment a battery goes into thermal runaway and "smokes", who knows first?

### 是什么
Gas sensors (devices that produce an electrical response to a specific gas concentration — the mainstream automotive types are electrochemical, catalytic-combustion, metal-oxide-semiconductor and infrared-absorption) handle two tasks: battery thermal-runaway early warning and cabin air management. The problem they solve: thermal runaway's early signature is electrolyte-vapor gases (CO2, H2 and others) appearing before smoke and fire — gas is the "advance signal", and the earlier it is detected the more escape time occupants get. The output may be a continuous value, or merely a trend or an alarm switch — settle that before selecting.

### 别名
Gas detector、VOC sensor、CO2 sensor、Thermal-runaway detection sensor、Gas-sensing element、Combustible-gas sensor

### 正文分点
#### Principle
Four principles divide the work: electrochemical (gas reacts at the electrodes and produces a current — highly selective, fit for quantitative CO/H2), metal-oxide semiconductor (gas adsorption changes resistance — cheap and broad-spectrum, weakly selective), infrared absorption (specific wavelengths are absorbed by the target gas — accurate and maintenance-free, the CO2 mainstream), catalytic combustion (combustible gas burns and generates heat — for explosive-gas duty). The thermal-runaway scenario cares about "early marker gases" appearing and their rate, not absolute concentration — detection speed matters more than accuracy.

Why does a failing cell "gas out" first? As the temperature rises, the cell interior first decomposes its SEI film (solid electrolyte interphase), the anode reacts with the electrolyte, the cathode decomposes and releases oxygen, and the electrolyte vaporizes and breaks down — producing a batch of small-molecule gases: hydrogen, carbon monoxide, carbon dioxide, methane, ethylene and other hydrocarbons, plus carbonate-solvent vapor. The gas spreads inside the pack, internal pressure rises, the pressure relief valve opens and vents, and smoke and fire come after; gas molecules are small and diffuse fast, whereas smoke needs airflow to carry particles — that is the physical root of the advance signal.

Each of the four routes has its dividend and its price: electrochemical types are selective and run at room temperature on little power, but dry out; semiconductor types are cheap, sensitive and respond in seconds, but drift broadly and are poisoned by sulfur and silicon; infrared types are accurate and long-lived yet costly, using the reference-channel ratio to cancel source aging; catalytic-combustion types are fast and linear, but need oxygen and are easily poisoned.

Thermal-runaway warning watches "appearance and rate", not precise concentration: a concentration threshold is easily confused by background, temperature and airflow, while a rapid rise within seconds is much harder to fake — so algorithms generally combine an absolute threshold with a rising slope (engineering practice, calibrated to the cell chemistry and pack structure).

#### Key parameters and typical magnitudes
Response time T90 is the first parameter: the time from contact with the target gas until the reading reaches 90% of its steady value. Semiconductor and catalytic-combustion types sit in the seconds-to-teens-of-seconds range; electrochemical and infrared types, limited by diffusion, typically take tens of seconds (typical magnitudes, indicative, subject to the datasheet). The window left to occupants also includes sampling, filtering and fusion judgment, and varies widely with cell chemistry and pack architecture — refer to vehicle tests and battery documentation.

Range and accuracy are graded by use: cabin CO2 is typically 0 to 5000 ppm with accuracy of roughly ±(30 ppm + 3% of reading) (indicative); thermal-runaway warning watches hydrogen, carbon monoxide and VOCs in the ppm to thousands-of-ppm range, where telling background from an abnormal rise is enough; catalytic-combustion types read a percentage of the lower explosive limit (LEL) — hydrogen's LEL is about 4 vol%, and alarm points are commonly 10%–25% LEL (industry practice, thresholds set by the vehicle safety strategy).

Long-term stability and life belong in the table too: semiconductor zero and sensitivity drift with aging, humidity cycles and poisoning, with calibration intervals commonly six months to a year (indicative); electrochemical types are limited by electrolyte dry-out, with lives of two to five years (indicative); infrared types have no consumable. Environmental items (temperature/humidity, condensation, sealing, EMC, quiescent current) and interface diagnostics should not be left out.

#### What it does
Pack-level thermal-runaway early warning (gas signals fused with voltage/temperature — the nev atlas covers the battery mechanism, this card only the sensing part), cabin CO2 and air quality (fresh-air control), hydrogen-leak detection for fuel-cell vehicles (nev/hydrogen context).

By system: inside the pack it watches cell gassing — the inner top cover, the area around the pressure relief valve and the vent path are common mounting points, and its signal enters fusion judgment together with voltage, temperature, pressure and smoke (mechanism in [[thermal-runaway]]); in the cabin it watches CO2 and air quality — return-air grille or headliner for the breathing zone, switching recirculation and fresh air; on fuel-cell vehicles it watches the hydrogen tank valve, regulator, stack and occupant cabin, since hydrogen is light and accumulates at the top.

Two more safety-interlock duties: cabin carbon-monoxide protection on conventional and hybrid vehicles, and interlocking ventilation and ignition inhibit after a leak of A2L (mildly flammable) refrigerant. The same sensor in a different position with different algorithms plays a completely different role — first ask whether it is there to alarm or to close a loop.

#### How to use it: selection and integration
Selection follows a fixed order: target gas and background interference → quantitative or trend/alarm → response-time budget → life, calibration interval and total cost of ownership → environment and sealing → power and interface. The classic rework comes from reversing that order: picking the cheapest semiconductor first, then discovering that the vehicle spec wants a traceable CO2 concentration value.

Mounting position often decides data quality more than element accuracy: an in-pack probe should sit close to cells that may gas and to the vent path, away from pooled liquid and direct condensation, with an air guide to lead the flow and a breathable membrane to equalize pressure; a cabin probe should represent the breathing zone, away from direct outlet airflow and from perfume or cleaners; a hydrogen probe goes above the leak point, since the gas is light and rises. Diffusion types rely on natural convection, and a probe in a dead zone always reads a late baseline.

Calibration and process: age semiconductor types (hours of powered burn-in, indicative) before calibrating; use two-point calibration with zero gas and span gas, re-checked both at the production line and at end-of-line on the vehicle; online slow self-calibration against a clean-air baseline is possible but needs plausibility checks. Electrically, electrochemical microamp currents need transimpedance amplification, semiconductor heaters need constant-voltage or PWM drive, and infrared sources need modulation with synchronous detection (see [[signal-conditioning]]). Integration: gas signals go to the BMS or an independent controller for fusion grading, and a single-channel failure needs a degradation strategy (see [[redundancy-architecture]]); self-diagnostics and fault reporting are the ticket into safety-related functions (see [[asil-functional-safety]]).

#### Key metrics or failure modes
Four anchors: response time (the lifeline of thermal-runaway warning — second class), selectivity (don't mistake water vapor for the target — cross-sensitivity is the common trap), long-term drift (semiconductor types age and need periodic calibration), environmental endurance (heat and humidity inside the pack). Typical field failure: cross-sensitivity false alarm — wash water vapor triggers a "suspected thermal runaway"; the remedy is multi-gas fusion judgment (no single gas signal directly triggers a safety action — cross-validate with voltage and temperature).

A failure chain by mechanism is easier to troubleshoot: the sensing element itself (semiconductor aging and poisoning, electrochemical dry-out, catalytic-bead poisoning, infrared source decay) shows slow sensitivity loss and zero drift; gas path and optics (blocked membrane, dust on the guide, fogging or dew on the window) show slower response or a frozen reading; electrical connections (open heater, contact resistance, harness wear) show jumps or open/short; integration (dead zone, wrong orientation, a nearby cleaner or refrigerant source) shows scenario-specific false alarms.

Write the criteria in three classes: a reading outside the physical window, or a rate of change faster than physically possible (from background to full scale within seconds — suspect interference or contamination first); zero drift and sensitivity loss beyond the calibration tolerance (per the technical agreement); self-diagnostics reporting open circuit, short, heater failure or a reference-channel anomaly. Add field statistics: false-alarm rate and missed-alarm rate — a single car-wash false alarm is enough for a user to switch the whole function off.

False alarms are managed with multi-signal fusion, rate and baseline criteria, cross-verification with two principles, temperature/humidity compensation and periodic self-tests; missed alarms with fault diagnostics, calibration intervals and redundancy. Field troubleshooting follows "link first, element second": read diagnostic codes → check gas path contamination and condensation → check connectors and harness → verify response with calibration gas → replace the part last.

#### When not to use it
Passive designs that only need to "know once it burns" can skip gas sensing — but the regulatory push on escape time (safety evolution as of 2026) is making gas warning standard; for cost-sensitive low trims, substituting smoke sensors is the compromise.

Three more cases where it should not be the part: particulate (PM2.5) measurement belongs to optical particulate sensors — a gas sensor cannot see particles; emission-loop oxygen and NOx measurement uses dedicated emission sensors with a different calibration system; positions with high temperature, high humidity, oil mist or strong condensation that cannot be protected should fix the gas path and sealing first. Using a semiconductor's "air-quality grade" as a traceable concentration value is another common misuse.

#### Scope boundary
This card covers the gas-sensing element only: the four transduction routes, key parameters, selection and mounting, and failure criteria. Thermal-runaway mechanism and classification belong to the nev atlas's [[thermal-runaway]]; vehicle thermal safety and escape requirements to [[thermal-safety]]; complementary signals such as pressure to [[pressure-sensor]]; the conditioning chain to [[signal-conditioning]] and the digital interface to [[sent-interface]]; the BMS's voltage/temperature data sources to [[battery-afe]]; the sensor overview to [[sensor-overview]]; functional safety, diagnostics and redundancy to [[asil-functional-safety]] and [[redundancy-architecture]]; MEMS process fundamentals to [[mems-sensor]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Thermal-runaway early warning: electrolyte vapors appear before smoke and fire, the gas sensor's signal fused with voltage and temperature triggers alarms and opens the escape window, four detection principles listed below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Gas: the advance signal of thermal runaway</text>
  <path d="M 28 58 H 150 L 200 96" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <circle cx="28" cy="58" r="6" fill="var(--brand)" opacity="0.6"/>
  <text x="42" y="52" font-size="12" fill="var(--text-2)">gas appears (early)</text>
  <path d="M 28 118 H 150 L 200 112" fill="none" stroke="var(--gray-4)" stroke-width="2"/>
  <circle cx="28" cy="118" r="6" fill="var(--orange)" opacity="0.6"/>
  <text x="42" y="112" font-size="12" fill="var(--text-2)">smoke and fire (late)</text>
  <rect x="200" y="76" width="88" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="244" y="98" font-size="12" fill="var(--text-2)" text-anchor="middle">gas sensor</text>
  <text x="244" y="113" font-size="12" fill="var(--text-2)" text-anchor="middle">second-class</text>
  <text x="244" y="128" font-size="12" fill="var(--text-2)" text-anchor="middle">response</text>
  <path d="M 288 104 h 12" stroke="var(--gray-4)"/>
  <rect x="302" y="76" width="94" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="349" y="95" font-size="12" fill="var(--text-2)" text-anchor="middle">fusion</text>
  <text x="349" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">judgment</text>
  <text x="349" y="125" font-size="12" fill="var(--text-2)" text-anchor="middle">+voltage+temp</text>
  <g font-size="12" fill="var(--text-2)">
    <rect x="8" y="150" width="90" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="53" y="163" text-anchor="middle">electrochem:</text>
    <text x="53" y="178" text-anchor="middle">quantify</text>
    <rect x="104" y="150" width="86" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="147" y="171" text-anchor="middle">IR: CO2</text>
    <rect x="196" y="150" width="98" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="245" y="163" text-anchor="middle">semiconductor:</text>
    <text x="245" y="178" text-anchor="middle">broad</text>
    <rect x="300" y="150" width="92" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text x="346" y="163" text-anchor="middle">catalytic:</text>
    <text x="346" y="178" text-anchor="middle">flammable</text>
  </g>
  <text x="200" y="199" font-size="12" fill="var(--text-2)" text-anchor="middle">cross-sensitivity is the false-alarm source</text>
  <text x="200" y="215" font-size="12" fill="var(--text-2)" text-anchor="middle">→ multi-signal fusion</text>
</svg>
```

### 一句话
Gas sensors are thermal runaway's advance sentries — the gas signal precedes smoke and fire, and second-class response plus multi-signal fusion stretches the escape window to the maximum.

### 使用场景
**什么时候用**
- Pack-level thermal-runaway early warning (regulation-driven standardization)
- Cabin CO2 and air quality management (automatic recirculation)
- Hydrogen-leak detection for fuel-cell vehicles (tank valve, stack, occupant cabin)
- Multi-signal fusion design together with pressure, smoke, voltage and temperature

**什么时候不用**
- Passive "know when it burns" low trims (compliance trade)
- A single gas signal directly triggering a safety action — fusion is mandatory
- Treating a semiconductor air-quality part as a quantitative instrument (trend/grade only)
- Particulate measurement — use a particulate sensor

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: Gas sensors belong to the sensitive-element stage — chemical/optical transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Smoke sensor**：smoke is the late signal, gas the early one — the escape-window gap sets their ranking.
- vs **Thermal-runaway mechanism**：the mechanism (nev battery topic) explains why runaway happens; this card only covers "how to know first".
- vs **Selective electrochemical vs broad semiconductor**：quantitative single-target versus respond-to-everything-but-can't-say — selectivity trades against cost.
- vs **Pressure sensor**：pressure reads in-pack pressure and venting, gas reads marker-gas presence and concentration — complementary, not substitutes.

### 选择题
A model "reports suspected thermal runaway after car washes" while battery voltage and temperature read normal. The soundest remedy?
- A. Remove the gas sensor
- B. Multi-signal fusion judgment — a single gas signal must cross-validate with voltage/temperature before triggering any safety action
- C. Speed up gas-sensor sampling
- D. Fit a costlier gas sensor
答案: B
解析: Wash water vapor triggering alarms is cross-sensitivity — a single gas signal is untrustworthy; fusion (gas + voltage + temperature all satisfied) is the correct trigger condition. Removing the sensor (A) abandons early warning; C/D do not fix the misjudgment logic.

### 接下来学什么
- [[battery-afe]] —— the voltage/temperature data source for fusion
- [[signal-conditioning]] —— the front-end handling of gas signals
- [[sent-interface]] —— the digital exit of sensor data
- [[hv-safety-discharge]] —— the high-voltage cut-off and discharge path linked to gas alarms
- [[pressure-sensor]] —— the pressure signal complementary to gas

### 来源
- Battery thermal-runaway early-warning white paper (as of 2026, name reference)
- Automotive gas sensor application report (name reference)
