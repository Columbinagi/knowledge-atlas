## 005. Electric Drive System

- id: `edrive-system`
- 分类: `c1`

### 你可能会说

> The "e-drive" on a car — isn't it just a motor bolted on?

### 是什么

The e-drive system is the whole power path between the battery and the wheels: high-voltage DC goes through three stages — inverter, motor, reducer — to become wheel rotation. The motor is only one of the three.

### 详解

- In plain words: the battery outputs DC — electricity flowing one way — while a motor only spins when pushed back and forth by AC, like a swing pushed in rhythm; the inverter does that DC-to-AC conversion. The motor spins very fast but with limited force, so the reducer works like the low gear on a bicycle, trading speed for strength. Every stage takes its cut: 98% × 94% × 97% ≈ 89% of the energy actually reaches the wheels.
- A passenger-car e-drive has three core parts: an inverter that turns DC into three-phase AC, a drive motor that turns electrical energy into torque, and a reducer that trades speed for torque. Highly integrated units also pack the DC-DC converter, on-board charger, high-voltage distribution box and thermal management into the same housing — that is the [[multi-in-one-drive|multi-in-one e-drive]].
- In industry talk, the "three electrics" mean battery, e-drive and power electronics — one level above the e-drive; the "motor" is just one component inside it. Confusing these three levels blurs every later parameter comparison — for example, using a motor's peak efficiency to stand for the vehicle's energy consumption.

### 先知道

- Fundamentals of three-phase AC motors
- Difference between DC and AC

### 别名

e-drive assembly、drive unit、EDU

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the high-voltage DC of the traction battery is turned into three-phase AC by the inverter, the drive motor turns electrical energy into torque, and the reducer trades speed for torque before the half-shafts reach the wheels; the bottom line gives the typical efficiency product of the three stages."><defs><marker id="mk-edrive-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-edrive-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-edrive-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-edrive-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-edrive-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-edrive-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="40" width="84" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="66.55" text-anchor="middle" fill="var(--on-brand)">Battery</text><line x1="112" y1="62" x2="144" y2="62" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="148" y="40" width="92" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="194" y="66.55" text-anchor="middle" fill="var(--brand)">Inverter</text><line x1="244" y1="62" x2="276" y2="62" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="280" y="40" width="92" height="44" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="326" y="66.55" text-anchor="middle" fill="var(--brand)">Drive motor</text><line x1="326" y1="88" x2="326" y2="120" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="280" y="126" width="92" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="326" y="152.55" text-anchor="middle" fill="var(--brand)">Reducer</text><line x1="276" y1="148" x2="244" y2="148" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-edrive-system-b)"/><rect x="160" y="126" width="80" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="152.55" text-anchor="middle" fill="var(--text-2)">Wheels</text><text x="24" y="202" fill="var(--text-2)">98% × 94% × 97% ≈ 89%</text></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Comparison view: industrial motors versus vehicle drive motors on three dimensions — assessment basis (rated-point efficiency class versus full speed–torque distribution), working envelope (near rated speed versus 0 to over 16,000 rpm), hard constraints (cost and reliability first versus weight, volume, NVH and maximum speed)."><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><text x="180" y="28" text-anchor="middle" fill="var(--text-2)">Industrial motors</text><text x="320" y="28" text-anchor="middle" fill="var(--brand)">Vehicle motors</text><line x1="88" y1="40" x2="392" y2="40" stroke="var(--border)" stroke-width="1.2"/><line x1="8" y1="104" x2="392" y2="104" stroke="var(--border-light)" stroke-width="1"/><line x1="8" y1="164" x2="392" y2="164" stroke="var(--border-light)" stroke-width="1"/><line x1="246" y1="46" x2="246" y2="218" stroke="var(--border-light)" stroke-width="1" stroke-dasharray="3 3"/><text x="10" y="78" fill="var(--text-2)">Assessment</text><text x="10" y="138" fill="var(--text-2)">Working envelope</text><text x="10" y="198" fill="var(--text-2)">Constraints</text><circle cx="180" cy="74" r="9" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.6"/><circle cx="180" cy="74" r="2.5" fill="var(--text-2)"/><rect x="258" y="54" width="134" height="40" rx="5" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="274" y="62" width="64" height="24" rx="3" fill="var(--brand)"/><rect x="150" y="122" width="64" height="12" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="258" y="122" width="134" height="12" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="325" y="152" font-size="12" text-anchor="middle" fill="var(--text-2)">0–16,000+ rpm</text><rect x="150" y="188" width="16" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="172" y="188" width="16" height="16" rx="3" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.4"/><rect x="258" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="280" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="302" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><rect x="324" y="188" width="16" height="16" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/></g></svg>
```

### 一句话

Efficiency multiplies: 98% × 94% × 97% ≈ 89% (all three are typical magnitudes). How much energy a car actually uses is decided by this whole chain, not by the motor alone.

### 演示注解


Figure note: Flow view — DC becomes wheel rotation through inverter, motor and reducer.

The η values in the figure are typical magnitudes, used only to illustrate the series multiplication; they do not represent measured data of any specific product.

The per-stage efficiencies shown are typical orders of magnitude (inverter about 98%, motor about 94%, reducer about 97%) and only illustrate how the product works; they are not measured data for any product. Between the stages run the DC bus, the three-phase current and the half-shafts; the reducer is a single-speed speed-reduction stage, and what reaches the wheels is traction force.

Figure note: Comparison view — three-dimension differences between industrial motors and vehicle e-drive motors.

Schematic: left column industrial motors, right column vehicle drive motors; row 1 dot vs block = assessment basis (rated-point efficiency class vs full speed–torque distribution), row 2 short vs long bar = working envelope, row 3 two vs four blocks = hard constraints; bar lengths and block counts only show the direction of the difference, not measured proportions. Precise bases and figures are in the main text "Assessment and constraints for automotive e-drives".

### 主线位置

当前: 1

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 组成结构

```html
<style>.anat-stage svg [data-ap]{transition:filter .18s ease}.anat-stage svg [data-ap].is-anat-active{filter:drop-shadow(0 0 5px var(--anat-mark))}.anat-stage svg [data-ap].is-anat-active rect,.anat-stage svg [data-ap].is-anat-active circle,.anat-stage svg [data-ap].is-anat-active line,.anat-stage svg [data-ap].is-anat-active path{stroke:var(--anat-mark);stroke-width:3.4}.anat-stage svg [data-ap].is-anat-active text{fill:var(--anat-mark)}</style><svg viewBox="0 0 640 400" role="img" style="width:100%;max-width:620px;height:auto" aria-label="Longitudinal section (axial) through a 3-in-1 e-drive assembly: inverter, traction motor and reducer share one housing"><g data-ap="5"><rect x="40" y="136" width="560" height="214" rx="14" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="3"/><rect x="40" y="156" width="14" height="164" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="322" y="148" width="12" height="72" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="322" y="262" width="12" height="76" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><circle cx="256" cy="366" r="11" fill="var(--brand)"/><text x="256" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">5</text><text x="268" y="371" font-size="12" fill="var(--text-2)">Housing &amp; cover</text></g><g data-ap="4"><line x1="56" y1="142" x2="584" y2="142" stroke="var(--brand)" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/><line x1="56" y1="344" x2="584" y2="344" stroke="var(--brand)" stroke-width="3" stroke-dasharray="8 6" stroke-linecap="round"/><circle cx="468" cy="124" r="11" fill="var(--brand)"/><text x="468" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">4</text><text x="484" y="129" font-size="12" fill="var(--text-2)">Cooling circuit</text></g><g data-ap="1"><rect x="70" y="26" width="250" height="86" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="2"/><rect x="160" y="44" width="140" height="22" rx="4" fill="var(--bg-soft)" stroke="var(--border-light)" stroke-width="1.5"/><rect x="150" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="200" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><rect x="250" y="80" width="40" height="24" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.5"/><circle cx="92" cy="46" r="11" fill="var(--brand)"/><text x="92" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">1</text><text x="108" y="51" font-size="12" fill="var(--text-2)">Inverter</text></g><line x1="320" y1="63" x2="333" y2="63" stroke="var(--border)" stroke-width="3"/><rect x="333" y="52" width="34" height="22" rx="4" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><text x="375" y="66" font-size="12" fill="var(--text-3)">HV DC input</text><line x1="140" y1="112" x2="140" y2="158" stroke="var(--orange)" stroke-width="3"/><line x1="170" y1="112" x2="170" y2="158" stroke="var(--orange)" stroke-width="3"/><line x1="200" y1="112" x2="200" y2="158" stroke="var(--orange)" stroke-width="3"/><g data-ap="2"><rect x="64" y="156" width="256" height="38" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><rect x="64" y="284" width="256" height="36" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.5"/><g stroke="var(--orange)" stroke-width="4" stroke-linecap="round"><line x1="84" y1="163" x2="84" y2="187"/><line x1="84" y1="289" x2="84" y2="315"/><line x1="116" y1="163" x2="116" y2="187"/><line x1="116" y1="289" x2="116" y2="315"/><line x1="148" y1="163" x2="148" y2="187"/><line x1="148" y1="289" x2="148" y2="315"/><line x1="180" y1="163" x2="180" y2="187"/><line x1="180" y1="289" x2="180" y2="315"/><line x1="212" y1="163" x2="212" y2="187"/><line x1="212" y1="289" x2="212" y2="315"/><line x1="244" y1="163" x2="244" y2="187"/><line x1="244" y1="289" x2="244" y2="315"/><line x1="276" y1="163" x2="276" y2="187"/><line x1="276" y1="289" x2="276" y2="315"/><line x1="308" y1="163" x2="308" y2="187"/><line x1="308" y1="289" x2="308" y2="315"/></g><rect x="88" y="206" width="200" height="66" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><g stroke="var(--border)" stroke-width="1"><line x1="104" y1="210" x2="104" y2="268"/><line x1="134" y1="210" x2="134" y2="268"/><line x1="164" y1="210" x2="164" y2="268"/><line x1="194" y1="210" x2="194" y2="268"/><line x1="224" y1="210" x2="224" y2="268"/><line x1="254" y1="210" x2="254" y2="268"/><line x1="284" y1="210" x2="284" y2="268"/></g><rect x="48" y="232" width="342" height="14" rx="4" fill="var(--gray-4)"/><circle cx="100" cy="366" r="11" fill="var(--brand)"/><text x="100" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">2</text><text x="116" y="371" font-size="12" fill="var(--text-2)">Traction motor</text></g><g data-ap="3"><circle cx="390" cy="239" r="22" fill="none" stroke="var(--text-3)" stroke-width="7" stroke-dasharray="5 5"/><circle cx="390" cy="299" r="38" fill="none" stroke="var(--text-3)" stroke-width="7" stroke-dasharray="6 6"/><circle cx="390" cy="239" r="3.5" fill="var(--text-3)"/><circle cx="390" cy="299" r="4.5" fill="var(--text-3)"/><circle cx="446" cy="214" r="11" fill="var(--brand)"/><text x="446" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">3</text><text x="462" y="219" font-size="12" fill="var(--text-2)">Reducer</text></g><g data-ap="6"><rect x="428" y="292" width="168" height="14" rx="4" fill="var(--gray-4)"/><rect x="596" y="282" width="14" height="34" rx="3" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="2"/><circle cx="400" cy="366" r="11" fill="var(--brand)"/><text x="400" y="370" text-anchor="middle" font-size="12" font-weight="700" fill="var(--on-brand)">6</text><text x="420" y="371" font-size="12" fill="var(--text-2)">Output shaft · half-shaft</text></g></svg>
```

1. Inverter： converts DC into three-phase AC; the speed of torque response is set by its switching frequency and bus voltage
2. Traction Motor： converts electrical energy into torque; stator, rotor and windings all sit in this cavity
3. Reducer： a single-speed gear pair that reduces speed and raises torque, turning the motor's high rpm into the high torque the wheels need
4. Cooling： water or oil channels along the housing wall; whether motor and inverter share or split the loop directly decides continuous power
5. Housing & End Covers： where "three-in-one" comes together — shared housing, shared bearing seats, shared cooling circuit
6. Output Shaft： the mechanical interface between the assembly and the vehicle, and the exit for torque and vibration

### 正文分点

#### Why vehicles are assessed as an "assembly", not a motor sold on its own

What really decides energy consumption on a car is the efficiency of the whole "battery → wheels" path. Inverter, motor and reducer are in series: if any segment loses two percentage points, the vehicle's energy consumption goes up with it. That is why OEMs buy a component package that can answer for vehicle-level energy consumption, not three parts that can pass the blame to each other.

The second reason is NVH. The motor's electromagnetic noise, the reducer's gear whine and the housing's structural resonance couple with one another: optimizing one segment alone is often re-amplified by another in the assembly. Transmission paths and modes can only be discussed properly when the three are assembled together.

The third is calibration. Torque response, hill-hold and the smoothness of regenerative braking are all the joint result of "controller strategy + motor characteristics + gear ratio". Delivered separately, they cannot even be defined — let alone accepted.

#### Assessment and constraints for automotive e-drives

Different assessment basis (comparison figure, row 1): industrial motors are rated by efficiency classes such as IEC 60034-30 (IE3 / IE4) or GB 18613, assessed mainly near rated operating points and run for years once the model is fixed; vehicle drive motors are rated by GB/T 18488 for an efficiency distribution across the whole speed–torque range and the high-efficiency region's share of the total working area. As of 2026, the domestic evaluation focus has shifted from "peak efficiency" to "drive-cycle efficiency".

Different working envelope (comparison figure, row 2): industrial motors run near rated speed year-round; vehicle motors must work across the whole range from 0 to over 16,000 rpm (some products approach 25,000 rpm), switching repeatedly between low-speed high torque and high-speed field weakening.

Different constraints (comparison figure, row 3): industrial motors put cost and reliability first; vehicle motors additionally carry hard constraints on weight, volume, NVH and maximum speed — every kilogram removed turns directly into range.

#### External constraints: two hard lines in 2026

GB 36980.1—2025 "Energy consumption limits for electric vehicles — Part 1: Passenger cars" took mandatory effect on January 1, 2026, capping energy consumption per 100 km by vehicle weight class (two-tonne BEV passenger cars ≤ 15.1 kWh/100 km), with a transition period for on-sale models until January 1, 2028. E-drive efficiency has moved from a selling point to an entry requirement.

The current GB/T 18488 sets a floor for drive-motor system efficiency (maximum efficiency at rated voltage no lower than 85%) and requires the high-efficiency working region to meet the product technical documentation — separating "good-looking peak" from "usable across the range".

#### Common misjudgements and field criteria

The phenomenon most often mistaken for "the motor is broken" is a sudden loss of power: the cluster shows a power-limited message, the pedal feels flat, yet no fault code is set. In most cases this is the assembly's thermal protection reducing output, not a hardware failure. Criterion: after a continuous climb or a long high-speed run, the inverter coolant outlet temperature exceeds the derating threshold in the product technical file (typically of the order of 65–75 °C for passenger cars; the calibration file is authoritative), and the controller pulls output back to continuous power. Under GB/T 18488-2024 "Electric propulsion motor systems for electric vehicles", 30-minute continuous torque and power are themselves assessed items — a "continuous" rating that cannot last 30 minutes points to a cooling shortfall, not a misprinted specification. Action: check the cooling loop first (pump flow, blocked radiator, air lock in the pipes), then verify the derating calibration. Prevention: run assembly-level thermal simulation and bench temperature-rise tests together; testing the motor alone is not enough.

The second sits on the mechanical side: a whine or hum from the reducer that tracks vehicle speed and worsens with mileage. Criterion: the same fundamental frequency appears in both low-speed light-throttle and regenerative-braking conditions, and its frequency stays in a fixed ratio to vehicle speed; metal flakes in an oil sample or pitting on the gear flanks at teardown confirms a lubrication or assembly problem rather than electromagnetic noise. Action: change the oil and check the breather and seals; continuing to run risks spalling and a seized assembly. Prevention: a first-service oil change plus oil-temperature monitoring.

The third is electrical: insulation degradation. Criterion: winding-to-housing insulation resistance measured with a 500 V megohmmeter falls below the limit in the product technical file (commonly of the order of 20 MΩ; the file is authoritative) — on the vehicle this usually shows up as an insulation fault when the high-voltage system is energised, leaving the car immobile. Action: isolate the high voltage, then check windings, connectors and harness for moisture or abrasion. Prevention rests on sealing class and end-of-line withstand-voltage testing. Under GB/T 11021-2014 "Electrical insulation — Thermal evaluation and designation", the thermal class of the insulation (class H being 180 °C) sets the long-term winding temperature allowed, and the derating and thermal-protection margins are derived from it.

### 使用场景

**什么时候用**

- When looking at vehicle energy consumption and range, ask at the e-drive assembly level

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><b style="font-size:12px">Vehicle consumption</b><span class="mk-tag green">12.8 kWh/100km</span></div><div class="mk-row between"><span class="mk-tag blue">E-drive assembly</span><span class="mk-tag gray">end-to-end ≈89%</span></div></div>
```

- When benchmarking, include inverter efficiency and reducer ratio in the calculation

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag blue">Inverter</span><span class="mk-tag blue">Motor</span><span class="mk-tag blue">Reducer</span></div><div class="mk-row between"><span>98% × 94% × 97%</span><span class="mk-tag green">≈89%</span></div></div>
```

**什么时候不用**

- Taking "motor peak efficiency 97%" directly as the e-drive system efficiency

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ marketing claim: motor peak efficiency 97%</div><div class="mk-row between"><span>Assembly end-to-end</span><span class="mk-tag red">≈89% (illustrative)</span></div></div>
```

- Comparing an industrial motor's efficiency class with a vehicle e-drive

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag red">IE4 class</span><span class="mk-tag gray">rated-point basis</span></div><div class="mk-row"><span class="mk-tag gray">Automotive cycle efficiency</span><span class="mk-tag red">not comparable</span></div></div>
```

### 容易混淆

- vs **Drive Motor**：the segment inside the e-drive that turns electrical energy into torque. Its high efficiency does not mean the whole e-drive is efficient.
- vs **Three-Electric Systems**：the collective name for battery, e-drive and power electronics — one level above the e-drive. It manages vehicle-level energy distribution, not the internals of the e-drive.
- vs **Motor Controller**：the inverter inside the e-drive that converts DC into three-phase AC. In industry talk, "power electronics" sometimes means this part and sometimes the vehicle controller — it depends on context.

### 选择题

A car claims "motor peak efficiency 97%". Can you infer that its e-drive system efficiency is close to 97%?

- A. Yes — the motor is the main loss source in the e-drive
- B. No — assembly efficiency is the product of inverter, motor and reducer efficiencies
- C. No — motor efficiency cannot be measured accurately

答案: B

解析: The three are in series, so efficiencies multiply: 98% × 94% × 97% ≈ 89%. Peak efficiency is only the ceiling at a single operating point; what really decides energy consumption on the road is drive-cycle weighted efficiency.

### 告诉 AI

Compare the e-drive assemblies of car A and car B: list the efficiency, integration level and cooling solution of the inverter, motor and reducer separately, and note the source and publication date for each item. If a value cannot be found, write "not disclosed" instead of filling it with an industry average.

### 接下来学什么

- [[multi-in-one-drive]] —— how integration is layered on step by step
- [[pmsm]] —— why the motor inside the housing is almost always this type

### 来源

- GB/T 18488-2024 "Electric propulsion motor systems for electric vehicles" — official full text (30-minute continuous torque/power, peak duration, efficiency and high-efficiency working region; National Standards full-text public system)：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=357BEAB88E0A32A0375FE08E07DA5648
- GB 36980.1—2025 "Energy consumption limits for electric vehicles — Part 1: Passenger cars" (mandatory from Jan 1, 2026; limits by vehicle weight class)：https://www.fuelsandlubes.com/china-to-introduce-mandatory-ev-energy-consumption-limits-in-2026/
- Interpretation of the drive-motor efficiency test scope: GB/T 18488 current version (2026-04)：https://news.qq.com/rain/a/20260413A052DK00
- Efficiency evaluation shifting from "peak efficiency" to "drive-cycle efficiency" (2026-04)：https://news.qq.com/rain/a/20260407A03K8L00
- China passenger-car e-drive installation and integration statistics (H1 2026)：https://www.sgpjbg.com/news/7225876.html
