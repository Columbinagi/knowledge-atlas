## 238. Power Flow in a Motor

- id: `power-flow-in-motor`
- 主题: `t2`

### 你可能会说

> 10 kW goes in, only 9 kW comes out of the shaft — who takes the missing kilowatt?

### 是什么
That kilowatt did not vanish; it became heat — some in the stator copper, some in the iron, some in the bearings and the air. Follow the electrical power from the terminals to the shaft: at every stage a small share is diverted into heat while the rest moves on. That route is the power flow, and only what survives at the shaft is the motor's useful work.

### 别名
Power-flow diagram、Energy path、Efficiency waterfall、Loss allocation

### 正文分点

#### Touch the frame: the route from terminals to shaft
On a motor running continuously, the frame, end shields and bearing housings feel different to the touch. The warm spots mark the junctions where power is diverted into heat. Arrange those junctions in the order the current passes through them and you get a route from electricity to mechanics; efficiency is the fraction that survives the trip.

Electrical power enters the stator winding from the terminals and first pays stator copper and iron loss; the remainder is carried across the air gap by the field into the rotor; the rotor side then pays its own loss (rotor copper in an induction machine, nearly zero in a PMSM); finally mechanical and stray losses are deducted, and what is left leaves through the shaft. The four loss stages each own a stretch; they are not shared evenly.

#### Two symbols: P1 and P2
Input electrical power P1: the power entering at the terminals, in watts (W), the incoming line on the left of the figure.
Shaft output power P2: the mechanical power taken from the shaft, in watts (W), the outgoing shaft on the right.
This card adds only these two symbols; output divided by input is efficiency (dimensionless), with no separate symbol here.

#### The four loss branches
Copper loss: current through winding resistance, growing with the square of current — small at light load, large at heavy load.
Iron loss: hysteresis and eddy heating in the core, following frequency and flux density, more visible at higher speed.
Mechanical loss: bearing friction and windage, rising with speed.
Stray loss: leakage, harmonics and other odds and ends that resist item-by-item splitting, estimated by convention.
A PMSM has no rotor copper loss — the structural reason its efficiency usually beats an induction machine.

#### Why the rated point is not the best point
Rated-point efficiency is just one operating point. At light load copper loss shrinks, but iron and mechanical loss stay nearly fixed, so their share rises and efficiency falls; around 70 to 90 percent load the two balance best, with the exact spot set by the ratio of fixed to variable loss (see the worked example below). Selection should therefore look at where the common duty sits, not only at the nameplate rating.

#### Efficiency in two forms: divide or subtract
η = P2 / P1, and equivalently η = 1 − ΣP / P1, where ΣP is the sum of all losses. P1 is the three-phase electrical power at the terminals; under sinusoidal steady state P1 = √3 U_L I_L cosφ (U_L line voltage, I_L line current, cosφ power factor — that part belongs to [[power-factor-basics|Power Factor]]). P2 is the shaft output, P2 = T × 2πn/60, or in engineering units P2 = T n / 9550 (P2 in kW, T in N·m, n in r/min). With the opening example: P1 = 10 kW and ΣP = 1 kW give P2 = 9 kW and η = 90% (calculated example). Note that the nameplate carries P2 (rated shaft output); sizing cables, contactors and power bills takes P1 = P2 / η — a 10 kW shaft output at 90% efficiency draws about 11.1 kW from the grid.

#### The third number in the middle: air-gap power P_δ
Power crosses the air gap from stator to rotor, and the share that crosses is called the air-gap power (electromagnetic power) P_δ. It equals input minus stator-side losses: P_δ = P1 − p_Cu1 − p_Fe. In an induction machine the rotor copper loss is proportional to slip: p_Cu2 = s × P_δ. With P1 = 10 kW, stator copper 350 W and iron 200 W, P_δ ≈ 9.45 kW; at 2% slip the rotor copper loss is about 189 W (calculated example). A PMSM has no slip and no rotor copper loss, so P_δ turns almost entirely into mechanical power — the structural reason its power flow has one station fewer. The air-gap power is where "electrical" becomes "mechanical", the true dividing point of the map.

#### A 10 kW loss account
Lay the losses out as above (everything below is a worked example, not the measurement of any particular motor): stator copper p_Cu1 = 3 I² R; with I = 18 A and R = 0.36 Ω per phase, 3 × 18² × 0.36 ≈ 350 W (resistance referred to 75 °C; cold measurements must be converted as the standard requires). Iron loss p_Fe combines hysteresis and eddy currents; typical silicon steel runs 2–5 W/kg at 1.0 T and 50 Hz (typical values, varying with grade and thickness), and a 10 kW 4-pole core of about 40–60 kg corresponds to the 200 W order. Rotor copper p_Cu2 = s P_δ ≈ 190 W at 2% slip. Mechanical loss (bearing friction and windage) is about 1.5% of input at the 10 kW size, roughly 150 W (typical value). Stray loss is included by the method the standard specifies; engineering estimates often take the 1% of input order, about 100 W. The five items sum to about 990 W, so P2 ≈ 9.01 kW and η ≈ 90.1%.
These numbers are only a worked example: real losses come from test reports — GB/T 1032-2023 separates iron and mechanical loss from the no-load test, computes copper loss from load-test current and winding resistance, and determines stray loss by its prescribed method. Applying one generic ratio to every motor can cost more than a full efficiency grade.

#### Where the best point is: variable loss equals fixed loss
Split losses into fixed ones that do not follow load (iron and mechanical, nearly constant while speed is constant) and variable ones that follow current squared (stator copper, rotor copper, stray). Efficiency can be written η = P2 / (P2 + P_fixed + k² P_var), where k is the load factor; maximising it gives the condition variable loss = fixed loss, that is k = √(P_fixed / P_var).
With the worked example: fixed loss 350 W (iron 200 + mechanical 150), rated variable loss 350 + 190 + 100 = 640 W, so k = √(350/640) ≈ 0.74; the best point sits near 74% load at about 90.5%, against 90.1% at rated and about 89.8% at half load (calculated values). A narrow, flat curve is normal for small and medium motors: the peak beats the rated point by less than one percentage point, but efficiency already slides at half load — so "rated efficiency" is one point only, and where the common duty sits decides the electricity bill.

#### How to use the standards
GB/T 1032-2023 "Test methods for three-phase asynchronous motors" specifies no-load, load and heat tests and the determination of loss and efficiency: iron and mechanical loss are separated from no-load test data, copper loss is computed from load current and winding resistance, and stray loss is included by the prescribed method. Judging efficiency in the field must follow this method; input power divided by nameplate output is not an efficiency measurement. Test conditions and formulas are as given in the standard text.
GB/T 1029-2021 "Test methods for three-phase synchronous machines" covers efficiency determination for synchronous machines (excited or permanent-magnet), applicable to rated outputs of 1 kW (kVA) and above; synchronous machines usually beat induction machines of the same rating, so reports must state the drive arrangement and, where applicable, the excitation-loss convention.
GB/T 755-2025 "Rotating electrical machines — Rating and performance" (identical to IEC 60034-1:2022) sets the conditions for guaranteed rated output, efficiency tolerances and temperature-rise limits (temperature rise is graded by insulation class; resistance-method limits for class B/F/H are of the order of 80/105/125 K, the exact values and measurement methods being as given in the standard text); an over-loss machine usually ends up as a temperature-rise violation.
GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors" gives minimum values and grades for general-purpose motors below 1000 V, 50 Hz, 120 W–1000 kW and 2/4/6/8 poles; a motor below its minimum may not be made or sold — that is a compliance criterion, not a design target. When quoting an efficiency figure, state the convention (input or output, test method, whether stray loss is included); different methods can differ by 1–2 percentage points (typical value).

#### Failure modes and field criteria
- Shorted core laminations (damaged inter-lamination insulation, burrs, excessive pressing): no-load loss P0 runs more than 10% above the historical value for the same type while no-load current I0 stays essentially unchanged; under load the core overheats locally and winding temperature rise exceeds the GB/T 755-2025 limits. Criterion: measure P0 and I0 at the same voltage and frequency and compare with the factory or historical baseline — P0 up with I0 flat points to iron loss, while P0 and I0 both up calls for a check of inter-turn shorts. After shutdown, map the core surface temperature or repeat the iron-loss test in t9.
- Abnormal mechanical loss (bearing wear, failed lubrication, blocked ducts, deformed fan): no-load P0 is high but I0 is normal, bearing housings run hot, noise and vibration rise. Criterion: measure no-load loss with the load uncoupled and compare with the baseline, recording bearing temperature and noise; when P0 rises with normal current, inspect the mechanical side first, not the winding.
- Unbalanced supply voltage or a lost phase: at the same load the input P1 rises while output P2 stays the same, so efficiency falls; one phase current runs high, rotor copper and negative-sequence loss increase, and temperature rise climbs. Criterion: measure the unbalance of three-phase currents and voltages, compare the negative-sequence component with the 1% condition for rated continuous operation in GB/T 755-2025, and trend P1 and η.
- Efficiency below the minimum: judge against the power and pole-count grade in GB 18613-2020 and test per GB/T 1032-2023; measure P1 (two-wattmeter method or power analyser) and P2 (torque and speed meter), compute η, and fail the machine if it is below the minimum. Watch test voltage and frequency deviation, winding-temperature conversion and the stray-loss convention — a 1–2 percentage-point method difference is enough to misjudge.
- "Efficiency dropped" in the field but the loss account does not add up: first separate an input-side problem (low voltage raising current and lowering power factor) from an output-side problem (a larger load, a binding drive train). Criterion: measure P1, U, I and cosφ together with P2, n and T, and reconcile the power flow station by station; missing one item can turn a load change into a false diagnosis of motor degradation.

#### Common variants (typology)
- Three-phase induction machine: stator copper → iron → rotor copper → mechanical → stray, five stations; rotor copper follows slip, the structural reason it trails synchronous machines in efficiency.
- Permanent-magnet synchronous (PMSM): stator copper → iron → (no rotor copper; magnet eddy loss is small) → mechanical → stray, one station fewer; efficiency is typically 1–3 percentage points higher at equal power (typical value, varying with power and speed).
- Excited synchronous machine: stator copper → iron → rotor excitation copper (brought in through an exciter or slip rings) → mechanical → stray; excitation loss is its own station, and efficiency generally sits between an induction machine and a PMSM.
- DC machine: excitation loss → armature copper → brush contact loss → iron → mechanical, more stations and a lower efficiency tier.
- Switched reluctance (SRM): no rotor winding and no rotor copper, but torque ripple, iron loss and noise run high, and converter loss is counted separately; system efficiency must include the drive.
The common rule: fewer stations, smaller fixed loss, and a rated variable loss close to the fixed loss all widen the high-efficiency zone.

#### Where the "toll at every gate" picture breaks
Imagining a fixed toll at each gate is convenient, but the rates are not constant: copper loss follows current squared, iron loss follows frequency, mechanical loss follows speed. The tolls are not paid in one place either — copper in the slots, iron in the core, friction in the bearings; stray loss is even hard to measure exactly. And heat is not "thrown away"; it is energy degraded into a less useful form.

Boundary: this card covers only the stations from electrical input to shaft output and the total loss; hysteresis and eddy-current mechanisms belong to [[hysteresis-loss]] and [[eddy-current-loss]]; the reactive share of input power and the power factor belong to [[power-factor-basics|Power Factor]]; the mechanical side of air-gap power and slip belongs to t3; measured efficiency and test procedures belong to t9.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view: electrical input P1 enters at the top and passes through stator, rotor and shaft system; a leader line at each station shows the loss drawn off, and output P2 leaves at the bottom; induction example P1 = 10 kW, total loss about 1 kW, P2 about 9.0 kW">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
  <rect x="24" y="18" width="110" height="24" rx="3" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.8"/>
  <text x="79" y="35" text-anchor="middle" fill="var(--brand)">Input P1</text>
  <line x1="134" y1="30" x2="148" y2="30" stroke="var(--text-3)" stroke-width="1"/>
  <text x="150" y="34" fill="var(--brand)">P1 = 10 kW</text>
  <path d="M79 42 L79 51 M75 46 L79 51 L83 46" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="24" y="52" width="110" height="24" rx="3" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="79" y="69" text-anchor="middle" fill="var(--text)">Stator</text>
  <line x1="134" y1="64" x2="148" y2="64" stroke="var(--text-3)" stroke-width="1"/>
  <text x="150" y="68" fill="var(--purple)">− copper 350 W, iron 200 W</text>
  <path d="M79 76 L79 85 M75 80 L79 85 L83 80" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="24" y="86" width="110" height="24" rx="3" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="79" y="103" text-anchor="middle" fill="var(--text)">Rotor</text>
  <line x1="134" y1="98" x2="148" y2="98" stroke="var(--text-3)" stroke-width="1"/>
  <text x="150" y="102" fill="var(--purple)">− rotor copper 190 W (induction)</text>
  <path d="M79 110 L79 119 M75 114 L79 119 L83 114" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="24" y="120" width="110" height="24" rx="3" fill="var(--surface)" stroke="var(--gray-4)" stroke-width="1.6"/>
  <text x="79" y="137" text-anchor="middle" fill="var(--text)">Shaft system</text>
  <line x1="134" y1="132" x2="148" y2="132" stroke="var(--text-3)" stroke-width="1"/>
  <text x="150" y="136" fill="var(--purple)">− mech. 150 W, stray 100 W</text>
  <path d="M79 144 L79 153 M75 148 L79 153 L83 148" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="24" y="154" width="110" height="24" rx="3" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.8"/>
  <text x="79" y="171" text-anchor="middle" fill="var(--orange)">Output P2</text>
  <line x1="134" y1="166" x2="148" y2="166" stroke="var(--text-3)" stroke-width="1"/>
  <text x="150" y="170" fill="var(--orange)">P2 ≈ 9.0 kW, η ≈ 90%</text>
  <text x="200" y="198" text-anchor="middle" fill="var(--text-2)">Flow view: losses drawn off at each station</text>
  <text x="200" y="216" text-anchor="middle" fill="var(--text-3)">Induction example: 10 − 1 ≈ 9.0 kW</text>
  </g>
</svg>
```

### 一句话
Power enters left, leaves right; losses rise as heat on the purple dashed arrow.

### 使用场景
**什么时候用**
- Splitting efficiency problems: draw the flow first, locate the loss station
- Comparing induction and PMSM efficiency (the missing rotor-copper branch)
- Thermal design input: the loss total is the cooling task

**什么时候不用**
- Looking up concrete efficiency numbers — nameplate and t9 testing
- One loss in depth — copper and iron have their own cards
- Drive and system-level efficiency — the electric-drive system's business

### 主线位置
当前: 2
标题: Grasp the principles
说明: Twentieth card: stringing the loss cards into one energy route, giving efficiency its coordinates

1. Draw the route —— four stages from terminals to shaft
2. Name the branches —— copper, iron, mechanical, stray
3. Find the sweet zone —— 60 to 80 percent load
4. Feed thermal design —— the loss total is the cooling task
5. Know the limits —— losses move with duty, not a fixed toll

### 容易混淆
- vs **Efficiency MAP**：the flow is "how the road runs", the MAP is "efficiency at each duty point" — one vertical, one horizontal, complementary.
- vs **Input versus output power**：nameplate power is shaft (mechanical) output, not electrical input — size the cable by input.
- vs **Instantaneous versus average power**：three-phase instantaneous power is steady, efficiency is a cycle average — never read efficiency off instantaneous values.

### 选择题
At equal power, why does a PMSM usually beat an induction machine in efficiency, in power-flow terms?
- A. It has no bearings
- B. Its magnet rotor needs no rotor copper-loss station
- C. Its voltage is higher
- D. Its volume is larger
答案: B
解析: See "The four loss branches": an induction machine harvests by slip, so rotor copper loss is a fixed station; a PMSM's magnet rotor self-excites with no such station, raising efficiency at equal power.

### 接下来学什么
- [[power-factor-basics]] —— the reactive share of the input power
- [[pmsm-loss-overview]] —— t3 loads the four families into the PMSM's account
- [[loss-efficiency-design]] —— how loss budgets steer design, in t8

### 来源
- 《电机学》Electric Machinery, 5th ed., Ch. 5 "Induction Machines" (power flow and losses): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- 《电机学》Electric Machinery, 5th ed., Ch. 6 "Synchronous Machines" (power and efficiency): Tang Yunqiu, China Machine Press, 2014, ISBN 978-7-111-44709-2
- GB/T 1032-2023 "Test methods for three-phase asynchronous motors": State Administration for Market Regulation; Standardization Administration of China, 2023 (no-load, load and heat tests; determination of loss and efficiency)
- GB/T 1029-2021 "Test methods for three-phase synchronous machines": State Administration for Market Regulation; Standardization Administration of China, 2021 (efficiency determination for synchronous machines of 1 kW(kVA) and above)
- GB/T 755-2025 "Rotating electrical machines — Rating and performance": State Administration for Market Regulation; Standardization Administration of China, 2025 (identical to IEC 60034-1:2022; rated output, efficiency tolerance and temperature-rise limits)
- GB 18613-2020 "Minimum allowable values of energy efficiency and energy efficiency grades for motors": State Administration for Market Regulation; Standardization Administration of China, 2020 (minimum efficiency values and grades for general-purpose motors)
