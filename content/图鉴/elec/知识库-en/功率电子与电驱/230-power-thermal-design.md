## 230. Power Thermal Design

- id: `power-thermal-design`
- 主题: `t2`

### 你可能会说

> The inverter is 97% efficient — where does the other 3% go?

### 是什么
Power thermal design is the whole methodology of moving loss heat "out of the silicon and into the coolant": loss estimation → thermal-resistance modeling → junction temperature accounting → cooling solution. It exists because every limit of a power device (current, frequency, lifetime) is ultimately written in junction temperature, and every percentage point of loss becomes heat — thermal design is not supporting engineering, it decides how much power you may make.

It is also a cross-disciplinary interface: the loss comes from electrical design, the heat path from the package, the cold plate from fluid dynamics, and the coolant conditions from vehicle thermal management.

### 别名
Power device cooling、Junction temperature management、Thermal resistance design、Liquid cooling design

### 正文分点
#### Principle
The backbone is the thermal-resistance chain (the "resistance" of each stage heat crosses from junction to environment): junction-to-case (inside the package), case-to-sink (interface materials), sink-to-coolant. Junction temperature = ambient + loss × total resistance — degrading any variable raises the junction. The transient dimension matters equally: thermal capacitance "stores heat" and delays the rise during short overloads (transient thermal impedance), which is why short peak power can far exceed continuous ratings.

Heat and electricity map term by term: temperature difference to voltage, heat flow to current, thermal resistance to resistance — the steady-state ΔT = P × Rth is Ohm's law restated. Heat only flows downhill toward something colder, so the resistance chain is a series structure with no return path. Conduction resistance scales with thickness and inversely with conductivity and area; convection resistance scales inversely with the heat-transfer coefficient and area — the copper baseplate is usually not the bottleneck, while interface materials tens to hundreds of micrometres thick with conductivities in the single-digit W/(m·K) range are often the dominant term (typical order, indicative).

Loss itself varies with junction temperature: silicon saturation voltage is mostly negative-temperature-coefficient while SiC MOSFET on-resistance grows with temperature, so "loss sets the junction, the junction sets the loss" closes a loop. The stability criterion is whether the temperature slope of loss times total thermal resistance stays below 1; cross it and the loop runs away into thermal runaway.

#### Where losses come from
Losses come in four classes: conduction, switching (growing linearly with switching frequency), diode (freewheel plus reverse recovery), and driver plus dead-time. 100 kW of output at 97% efficiency leaves about 3 kW of heat that the coolant must carry away continuously; in industry practice inverter loss at peak operating points reaches the 3%–5% range (indicative).

The hottest operating point is not necessarily the peak-power point: a peak often lasts only ten-odd seconds, and thermal design works on the average at the scale of the thermal time constant — a long climb, high-speed cruise with accessory load, or low-speed high-torque pulling can all run hotter. Use the mission profile (see [[mission-profile]]) to combine power, duration and cooling conditions and find the worst case.

#### Calculating the thermal-resistance chain
Three stages in series: junction-to-case is set by the package, case-to-plate by the interface material and mounting pressure, plate-to-coolant by the cold-plate channels, flow rate and coolant properties; the total is the sum of the three, plus the coolant's own temperature rise along the loop. Datasheet resistance cannot be copied straight in — catalogue values are quoted under specific boundary conditions, and multiple chips sharing one baseplate heat each other, so the real junction runs hotter than a single-chip estimate (typical order, indicative).

Build the thermal budget backwards: the junction limit is typically 150–175°C (device datasheet, indicative), the coolant inlet is set by vehicle thermal management at typically tens of degrees C (refer to the vehicle specification), and all the temperature difference in between is the budget for "continuous loss × total resistance".

The coolant heats up too: the rise along the loop is roughly loss divided by mass flow times specific heat; 3 kW at a flow around 10 L/min with glycol-water specific heat of 3–4 kJ/(kg·K) gives a few K (indicative), which makes modules near the outlet run hotter.

#### Transient impedance and peak power
Transient thermal impedance puts time into the resistance: after a power step the junction rises quickly at first, limited by chip heat capacity, and tends toward the steady-state resistance later; datasheets give single-pulse and duty-cycle correction curves, and pulse width plus duty cycle give the equivalent resistance.

State the acceptance case explicitly: single pulse (one hard acceleration, a higher rise is allowed), repetitive pulse (start-stop, stall, average power plus swing), or continuous — the usable power differs completely between the three.

Heat capacity is borrowed time: a short overload rides on stored heat and must be paid back; if two overloads are too close together the second starts from a higher junction, so peak capability is written as two numbers — duration and minimum interval. Temperature swing also spends solder-layer and bond-wire life (see [[power-module-packaging]]).

#### What it does
Three deliverables: the loss model (conduction + switching + diode losses, itemized), the thermal-resistance and transient-impedance model, and the cooling solution (cold-plate flow channels, interface material selection, sensor placement). SiC's indirect dividend is also thermal — lower loss buys junction margin at the same coolant temperature (see [[sic-mosfet]]).

A fourth deliverable is often missed: the thermal model goes into the controller so over-temperature protection can extrapolate the junction; the package also includes a thermal budget table, resistance-chain parameters, transient capability curves and the cooling interface definition.

#### Cooling options and interface materials
Cold-plate construction follows power density: stamped-and-brazed, extruded profiles, or machined with friction-stir welding; high-power-density traction drives use double-sided cooling with the module sandwiched between two plates for a shorter heat path. Channels trade heat transfer against pressure drop and cost: pin fins and turbulators raise heat transfer but also pressure drop, and pressure drop eats pump power.

Interface materials are a major selection topic: thermal grease is cheap but pump-out and ageing are hard to control; gap pads tolerate tolerances but are thicker and higher in resistance; phase-change materials leave a thin bond line after filling; sintered silver reaches conductivities in the tens of W/(m·K) range at a cost in price and process. Selection weighs resistance, cost and lifetime together; too little mounting pressure leaves voids that become resistance, too much can crack the chip.

#### Key metrics or failure modes
Four anchors: junction limit (the hard spec constraint — chronic over-temperature consumes lifetime), total thermal resistance (the design target), transient impedance (peak capability), and sensor placement (protection only sees the nearest measurable point, never the junction itself). Typical failure scene: aged or poorly applied interface materials double the case-to-sink resistance — "junction runs hotter than design at identical load"; the thermal camera is the first tool for this class of problem.

These metrics are coupled: total resistance sets the steady-state junction, transient impedance sets peak capability, sensor placement decides whether protection arrives in time. Temperature also accelerates ageing; industry experience says that for roughly every 10 K rise in junction temperature some failure mechanisms halve in life (indicative).

#### Temperature measurement, protection and field troubleshooting
The measurement point is not the junction. The NTC (negative temperature coefficient) thermistor inside a module usually sits on the baseplate or copper layer and reads the neighbourhood of the case, separated from the junction by internal resistance; comparing it directly with the junction limit lags badly — by the time the reading reaches the threshold the junction has long exceeded it.

The answer is model extrapolation: sensor temperature plus loss times internal resistance gives an estimated junction, with parameters drifting as the module ages. On the test bench the TSEP (temperature-sensitive electrical parameter) method calibrates the junction — inject a small current after turn-off and read how saturation voltage moves with temperature; accurate, but it needs dedicated timing.

Protection thresholds need at least two levels: first-stage derating, cutting power once the estimated junction crosses a soft limit; second-stage shutdown above a hard limit. Real over-temperature must also be told apart from sensor failure, with module temperature and coolant temperature checking each other (see [[power-fault-protection]], [[temperature-sensor]]). The thermal time constant is on the order of tens of seconds (indicative), so over-temperature protection is slow protection; the millisecond-level fallback belongs to over-current and short-circuit protection.

Field troubleshooting goes boundary first, body second: confirm inlet temperature, flow and pressure drop (loop level), then inspect interface materials and mounting (interface level), and only then suspect the device (device level). Criteria are layered the same way — saturation voltage and insulation at device level, grease distribution and thermal-image layering at interface level, flow, differential pressure and cold-plate pressure-drop trend at loop level. Thresholds follow the device datasheet and vehicle or bench specifications; this card gives no universal numbers.

#### When not to use it
Small-power devices on natural convection need no elaborate models; but "more than a few watts" deserves thermal-resistance awareness — the entry bar of thermal design is far lower than power electronics' other disciplines.

Thermal design is also not a case for maximum precision: a lumped resistance table is enough at concept stage, with FEA and CFD left for detailed design. Nor does it replace derating — derating reserves margin in the operating conditions (see [[derating-design]]) while thermal design spends that margin on hardware. And do not reach for a bigger heatsink by feel when the interface is not clamped and the flow is not there: the dominant resistance has not changed.

#### Boundaries
This card covers device-level thermal design only: from loss estimation to junction accounting to cold-plate and interface-material selection. How the package builds the heat path is in [[power-module-packaging]]; inverter loss composition and mission profile are in [[traction-inverter]]; converting junction margin into product specifications is in [[derating-design]]; over-temperature protection timing is in [[power-fault-protection]]; OBC cooling is in [[onboard-charger]]; e-drive integration is in [[edrive-integration]]; the temperature sensor itself is in [[temperature-sensor]]. Cabin and pack-level thermal management belongs to the nev atlas and is not covered here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Thermal resistance chain: loss heat from the silicon junction through package case, interface materials, and baseplate into the coolant, each stage's resistance annotated; junction temperature = ambient + loss × total resistance">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Thermal chain: heat crosses four gates to the coolant</text>
  <rect x="30" y="60" width="70" height="44" rx="6" fill="var(--brand)" opacity="0.4" stroke="var(--brand)"/>
  <text x="65" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">silicon junction</text>
  <text x="65" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">loss heat</text>
  <rect x="112" y="60" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="143" y="66" font-size="12" fill="var(--text-2)" text-anchor="middle">package case</text>
  <text x="147" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">junction-case R</text>
  <rect x="186" y="60" width="66" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="219" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">interface</text>
  <text x="219" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">case-plate R</text>
  <rect x="264" y="60" width="56" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="292" y="80" font-size="12" fill="var(--text-2)" text-anchor="middle">baseplate</text>
  <text x="292" y="94" font-size="12" fill="var(--text-2)" text-anchor="middle">plate-coolant R</text>
  <path d="M 334 82 h 14" stroke="var(--gray-4)"/>
  <text x="348" y="70" font-size="12" fill="var(--text-2)">coolant</text>
  <path d="M 100 82 h 12 M 174 82 h 12 M 252 82 h 12" stroke="var(--orange)" stroke-width="3"/>
  <rect x="40" y="130" width="320" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="151" font-size="12" fill="var(--text-2)" text-anchor="middle">junction temp = ambient + loss × total resistance</text>
  <text x="204.6" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">aged interface → doubled resistance → unexpected junction rise</text>
  <text x="200" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">transient impedance: short overloads ride on stored heat</text>
</svg>
```

### 一句话
Thermal design has a one-line master formula — junction temperature = ambient + loss × total resistance; every limit of a power device is written in that temperature.

### 使用场景
**什么时候用**
- Cooling solutions for e-drives and OBCs (cold plates, channels, interface materials)
- Peak-power capability accounting (transient impedance)
- Sensor placement and thermal protection threshold design
- Vehicle thermal-management interface definition (flow, inlet temperature, coolant specification)

**什么时候不用**
- A few-watt natural-convection scenes — over-modeling
- "Bigger heatsink by feel" without a loss model
- Concept prototypes that verify electrical function only and never check temperature rise
- Treating thermal design as the explanation for every failure

### 主线位置
当前: 4
标题: Power chain: battery to wheels
说明: Thermal design belongs to integration and cooling — it sets the power ceiling

1. HV DC link —— precharge, contactors, battery sensing
2. Power conversion —— switches and inverter circuits
3. Control and modulation —— FOC and PWM
4. Integration and cooling —— module packaging and thermal design
5. Protection and safety —— fault detection and HV discharge

### 容易混淆
- vs **Module packaging**：the package provides the heat path's hardware (see [[power-module-packaging]]); thermal design decides how that path is used and accounted — hardware versus methodology.
- vs **Vehicle thermal management**：cabin heating and battery conditioning are vehicle-level systems (nev territory); this card covers only "junction to coolant" at the device level.
- vs **Sensor readings**：sensors read the nearest measurable point, not the junction — a thermal-resistance gap lies between; protection thresholds must account for it.
- vs **Derating design**：derating reserves margin in the operating conditions (see [[derating-design]]); thermal design spends that margin on hardware — operating strategy versus hardware accounting.

### 选择题
An inverter's junction runs hotter than design at identical load; flow and coolant are normal; the thermal camera shows abnormal layering at the module-to-cold-plate interface. The root cause?
- A. Bad power chip batch
- B. Interface material aged or misapplied — case-to-plate resistance degraded
- C. Wrong coolant type
- D. Derating software bug
答案: B
解析: "Layering at the interface + normal flow" points at the interface materials — the invisible bottleneck between case and plate, and the classic thermal-design mismatch site; A/C/D cannot explain the physical layering evidence.

### 接下来学什么
- [[power-module-packaging]] —— the hardware start of the thermal chain
- [[derating-design]] —— junction margin and derating
- [[power-fault-protection]] —— where over-temperature sits in the protection chain
- [[temperature-sensor]] —— how a measured point becomes a junction estimate
- [[mission-profile]] —— the basis for finding the hottest case

### 来源
- Power thermal design textbook (name reference)
- e-Drive liquid cooling white paper (name reference)