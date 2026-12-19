## 310. Pressure Sensor

- id: `pressure-sensor`
- 主题: `t3`

### 你可能会说

> Brake hydraulics, AC lines, fuel vapor — how do these "pressures" become numbers?

### 是什么
Pressure sensors (converting fluid or gas pressure into electrical signals — piezoresistive being the mainstream: pressure deforms a silicon diaphragm whose embedded resistors shift, and capacitive variants read diaphragm spacing as capacitance) are key sensing parts of chassis, thermal and emissions systems. They exist because braking, heat pumps and emissions control all run closed loops on pressure — without pressure data those systems operate blind.

### 别名
Piezoresistive pressure sensor、MEMS pressure sensor、Pressure transmitter、Oil/air pressure sensor

### 正文分点
#### Principle

Piezoresistive dominates: the silicon diaphragm deforms under pressure, embedded piezoresistors arranged in a Wheatstone bridge unbalance and output a differential voltage proportional to pressure — MEMS processes make diaphragm and resistors monolithic, yielding good consistency and low cost. Capacitive types read spacing changes, low power, suited to micro-pressure. Range selection is decision one: brake hydraulics run hundreds of bar, AC refrigerant tens of bar, intake pressure is absolute-scale — one principle, many ranges and packages.

The piezoresistive effect is stress changing resistance: silicon under load distorts its lattice, carrier mobility and concentration shift along with it, and resistivity changes. The bridge's virtue is not how accurate any single resistor is but that it reads only the difference — when the diaphragm bends, center and edge regions carry opposite stress signs, so piezoresistors placed in the tensile and compressive zones are wired to opposite bridge arms; the output is the difference between the two resistance groups, doubling sensitivity and cancelling common-mode temperature change. The bridge still drifts with temperature: piezoresistive coefficients and package stress both move with temperature, so an on-die temperature-sensing element is needed for second-order compensation, and calibration must sweep the full temperature range.

Capacitive types change the spacing between diaphragm and fixed plate, capacitance varying inversely with gap — high micro-pressure sensitivity, low power, but poorer linearity and interference immunity, which is why they appear mostly in micro-pressure duties such as intake and evaporative emissions. Piezoresistive types offer good linearity, strong overload capability and a mature process, the mainstay of hundreds-of-bar hydraulics and refrigerant. Reading pressure also starts with the zero: absolute pressure zeroes at vacuum, gauge pressure at local atmosphere, differential pressure is the difference between two ports — the package itself fixes the reference. Intake pressure must be absolute (air density is a state variable), hydraulics gauge; mixing references is not an accuracy issue but a systematic error. The signal chain runs: diaphragm strain → bridge differential voltage (typically tens of millivolts at full scale, indicative) → amplification → ADC → digital compensation → output.

#### What it does

Hydraulic closed loops of electronic braking (the core feedback of brake-by-wire), heat pump and AC line pressure (refrigerant state monitoring), fuel evaporative emissions system pressure, intake/boost pressure (combustion-engine vehicles). In the brake-by-wire era the safety class of pressure sensors climbs sharply — they directly decide how truthful the braking-force feedback is.

By system, it watches a chain of invisible forces: braking needs master-cylinder, wheel-cylinder and ESC accumulator pressure; thermal management needs AC high and low sides, heat-pump refrigerant and battery-cooling loop pressure; conventional powertrain needs intake-manifold absolute pressure, boost pressure, fuel-rail pressure and particulate-filter differential pressure; emissions need tank vapor pressure (leak detection by pressure decay); the transmission, air suspension and the hydrogen system's storage tank each carry one too.

Why pressure cannot be skipped: closed loops presuppose knowing the state variable, and pressure is a fluid's force density — braking-torque estimation starts from master-cylinder pressure times piston area times friction coefficient; a heat pump's superheat and compressor protection judge refrigerant state from high and low side pressure. Without a pressure signal those controls can only run open-loop by experience, and drift once temperature or altitude changes. Once brake-by-wire decouples pedal from actuator, braking force is no longer mechanically set by pedal travel, and the pressure sensor becomes the only ground truth of braking-force feedback — promoted from performance part to safety part (see [[asil-functional-safety]], [[redundancy-architecture]]).

#### Key metrics or failure modes

Four anchors: accuracy with temperature drift (diaphragm elasticity and bridge offset both wander with temperature — full-temperature calibration is standard), range and overload (hydraulic shock beyond range permanently deforms the diaphragm), dynamic response (braking loops want milliseconds), media compatibility (refrigerant and brake fluid corrode packages). Typical failure scene: hydraulic shock micro-cracks the diaphragm — "pressure readings drift and will not return to zero"; safety-part failures follow functional-safety handling (see [[asil-functional-safety]]) — no running with defects.

Behind the four anchors sit four independent causal chains. Accuracy and drift: diaphragm elasticity and bridge zero both move with temperature, straightened by full-temperature calibration plus on-chip compensation; what residual remains is the true error band — so read the spec over the full temperature range, not at a 25 °C single point. Range and overload: the diaphragm is an elastic element; over-pressure past the elastic limit means plastic deformation or micro-cracking, and the zero never returns — hydraulic shock in brake lines is routine, so overload headroom is mandatory. Dynamic response: thicker diaphragm, larger cavity, heavier filtering — pressure build-up lags further behind. Media compatibility: brake fluid turns acidic as it absorbs moisture, refrigerant and refrigeration oil swell seals — the wrong package material leaks first and drifts after.

Failure is a chain, not a point: overload → diaphragm plastic deformation or micro-cracking → zero drift that will not return; media corrosion → diaphragm and seal degradation → rising hysteresis and leak rate; thermal cycling → package stress → cracked sintered interfaces or solder joints; vibration → bond-wire fatigue → output jumps; EMC → interference coupled into the high-impedance bridge → reading jitter. Criteria land on what can be measured: zero offset beyond calibration tolerance, full-scale slope shift, response timeout, self-test reporting open circuit / short / out of range, deviation from the redundant channel beyond its limit. A safety part that trips a criterion may only be retired, replaced or bench-recalibrated — never kept alive on software compensation.

#### When not to use it

"Over-limit alarm only" applications take pressure switches (boolean); level detection without precision needs level switches — a pressure sensor is the tool of closed-loop control, not a default.

#### Key parameters and typical magnitudes

Read the parameter table in tiers by application point. Common points (typical magnitudes, indicative; the part datasheet governs): brake master- and wheel-cylinder hydraulics, gauge, ranges of 0–150 to 0–250 bar; AC and heat-pump refrigerant, high side 0–30 to 0–40 bar, low side into vacuum; intake absolute pressure 10–400 kPa, boost up to 2–3 bar absolute; evaporative-emissions differential pressure of a few kPa either way; transmission and air suspension in the tens of bar; hydrogen storage vessels in the hundreds-of-bar class, a different high-pressure package family.

Accuracy splits into at least four components: nonlinearity, hysteresis (the reading difference at one point between pressurizing and venting), repeatability and temperature drift (zero and full scale moving with temperature); the four together make the total error band — a datasheet quoting only "±1% accuracy" without the temperature range or whether hysteresis is included cannot be compared directly. Vehicle use also weighs long-term stability: is the zero still true after several years? That rests on package-stress management and burn-in screening, not a one-time factory calibration.

#### Selection and integration

Selection follows a fixed order to minimize rework: first fix media and reference (media set the package and seal material); then range and overload, with headroom over the system's peak pressure and shock; then accuracy and temperature window — safety parts also fix diagnostics and redundancy; then output interface and supply (ratiometric voltage, SENT, PSI5 or CAN, see [[sent-interface]]); cost last. Reverse the order and the whole design often restarts: pick a cheap gauge sensor first, then discover the system needs absolute pressure.

Installation detail directly decides whether the reading is right: place the pressure tap away from the pump outlet's turbulent section, from high points where bubbles collect and from dead corners that gather sludge; keep the pressure line short and sloped — brake systems especially must vent, since trapped air slows pressure build-up and lags the reading; torque threads and O-rings per drawing, too tight crushes the seal, too loose leaks; sealant must not squeeze into the media cavity — debris blocking the pressure port is the classic frozen reading; fluid pooling in the diaphragm cavity adds zero offset.

#### Quality and defects

Pressure sensors seldom die outright; more often they become inaccurate, leak or jump. Zero drift comes from package-stress relaxation and diaphragm fatigue; leaks from O-ring aging, weld micro-cracks and detached sintered interfaces, showing as pressure decay in a hold test; jumps from connector contact resistance, harness wear and EMC coupling; a frozen reading from the pressure port blocked by sludge, ice or sealant debris. Troubleshoot chain before head: jumps and occasional zeroing first look at connectors, harness and ground; slow drift first looks at temperature compensation; a reading stuck at either end of range first looks at open circuit, short and blocked pressure line; if the symptom survives a part swap, the problem is in the chain, not in the sensor body (see [[emc-overview]], [[automotive-transients]]).

#### Boundary

This card covers one device only: pressure sensors — their two principles, three references, ranges and parameters, selection and installation, failure and troubleshooting. Pressure switches and level switches appear only as contrasts; MEMS process in general belongs to [[mems-sensor]], signal amplification and filtering to [[signal-conditioning]], functional safety and redundancy to [[asil-functional-safety]] and [[redundancy-architecture]], reliability testing to [[reliability-testing]]. Vehicle-level sensor counts and configuration statistics belong to the nev atlas and are out of scope here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Piezoresistive principle: pressure deforms the silicon diaphragm, the Wheatstone bridge of piezoresistors unbalances and outputs a differential voltage, with range tiers and drift calibration annotated">
  <text x="204.6" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Piezoresistive: pressure → diaphragm strain → bridge unbalance</text>
  <path d="M 40 70 h 40 a 30 30 0 0 0 60 0 h 40" fill="none" stroke="var(--brand)" stroke-width="3"/>
  <text x="90" y="104" font-size="12" fill="var(--text-2)" text-anchor="middle">silicon diaphragm · strain</text>
  <rect x="196" y="46" width="94" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--brand)" opacity="0.5">
    <rect x="204" y="54" width="18" height="8" rx="2"/>
    <rect x="264" y="54" width="18" height="8" rx="2"/>
    <rect x="204" y="82" width="18" height="8" rx="2"/>
    <rect x="264" y="82" width="18" height="8" rx="2"/>
  </g>
  <text x="243" y="112" font-size="12" fill="var(--text-2)" text-anchor="middle">Wheatstone bridge</text>
  <path d="M 180 66 q 8 0 16 4 M 180 78 q 8 0 16 -4" fill="none" stroke="var(--gray-4)" stroke-dasharray="3 2"/>
  <rect x="312" y="60" width="70" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="347" y="79" font-size="12" fill="var(--text-2)" text-anchor="middle">differential out</text>
  <line x1="290" y1="72" x2="312" y2="72" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="140" width="110" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="85" y="158" text-anchor="middle">brake: hundreds of bar</text>
    <rect x="150" y="140" width="110" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="205" y="144" text-anchor="middle">AC refrigerant: tens of bar</text>
    <rect x="270" y="140" width="110" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="325" y="158" text-anchor="middle">intake: absolute</text>
  </g>
  <text x="201.3" y="196" font-size="12" fill="var(--text-2)" text-anchor="middle">failure roots: overload micro-cracks · full-temperature drift</text>
</svg>
```

### 一句话
The piezoresistive sensor lets pressure bend a silicon diaphragm read out by a Wheatstone bridge — range defines the job, and brake-by-wire promoted it into the safety-critical class.

### 使用场景
**什么时候用**
- Electronic/brake-by-wire hydraulic closed loops
- Heat pump refrigerant, fuel vapor, intake pressure control
- Any closed loop needing continuous pressure values
- Reviewing a pressure-sensor datasheet (range, reference, accuracy, diagnostics item by item)

**什么时候不用**
- Over-limit alarms only — pressure switches
- Level detection without a loop — level switches
- MEMS process in general — that is the MEMS card
- Vehicle-level sensor configuration statistics — the nev atlas

### 主线位置
当前: 2
标题: Sensing and actuation: physics to action
说明: The pressure sensor belongs to the sensitive-element stage — force transduction

1. Measured quantity —— distance, angle, temperature, pressure
2. Sensitive element —— transduction principle and structure
3. Signal conditioning —— amplify, filter, linearize
4. Digital interface —— SENT and protocol outputs
5. Actuation output —— mechanisms complete the action

### 容易混淆
- vs **Pressure switch**：the switch reports a boolean (over-limit alarm), the sensor a continuous value (closed-loop control) — the loop requirement decides.
- vs **MEMS vs ceramic pressure sensors**：silicon MEMS wins on accuracy and range breadth (mainstream); ceramic thick-film resists corrosive media (refrigerant and other harsh media) — media compatibility decides the package route.
- vs **Absolute vs gauge pressure**：absolute zeroes at vacuum (intake pressure), gauge at atmosphere (hydraulics) — mixing them yields systematic reading errors.
- vs **Sensor vs transmitter**：a transmitter packs sensing element, conditioning and standard signal output into one housing (industrial practice mostly 4–20 mA and standard voltage); automotive usage more often says sensor, with the output going straight into the ECU or bus.

### 选择题
On a brake-by-wire system the pressure sensor "drifts and will not return to zero" after a hydraulic shock. The soundest handling?
- A. Compensate the offset in software and keep running
- B. Replace the sensor per safety-part procedure — the diaphragm may be micro-cracked; no running with defects
- C. Raise the sampling frequency and observe
- D. Replace the brake fluid
答案: B
解析: A brake-by-wire pressure sensor is a safety-critical part; a drift that will not return to zero after a shock implies plastic deformation or micro-cracking — software compensation cannot heal physical damage, and "no running with defects" is functional safety's basic discipline.

### 接下来学什么
- [[mems-sensor]] —— the piezoresistive process in general
- [[signal-conditioning]] —— conditioning of bridge outputs
- [[asil-functional-safety]] —— the management frame for safety parts
- [[sent-interface]] —— protocol detail for digital output
- [[sensor-overview]] —— the family map and selection order for sensors

### 来源
- MEMS pressure sensor textbook (name reference)
- Brake-by-wire system white paper (name reference)
