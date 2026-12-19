## 025. Division of Labor and Key Metrics

- id: `three-electric-division`
- 分类: `c11`

### 你可能会说

> "Range has shrunk, charging has slowed down, acceleration feels sluggish — should the battery take the blame, the motor, or the power electronics?"

### 是什么

Division of labor and key metrics is a locator table of "which metric belongs to which system": range rests mainly on battery capacity plus whole-vehicle efficiency, peak power is the weakest link among battery, e-drive and power electronics, charging speed is the shortest of the three-stage chain, and energy consumption is a whole-vehicle measure — it does not teach principles, it only answers who to look for first when a symptom appears.

### 详解

- It is a "metric → responsible system" locator table, not a principles course: range looks at the battery working with the whole vehicle, peak power at the weakest of three parties, charging speed at the shortest of three stages, and energy consumption at the whole vehicle as one board. When a symptom appears, use the table to locate the system responsible first, then go deep in the matching topic.
- The physical origin of "the weakest link sets the ceiling" is P = V × I: the [[motor-controller|Motor Control Unit]], the motor and the battery sit in series on one current path, and any segment's current ceiling is the ceiling of the whole system — when the battery cannot deliver a large current, no matter how big the motor's rating is, it is useless.
- Charging is a three-stage chain: the charger's output capability (an external condition) → the car's high-voltage platform and current ceiling (see [[voltage-platform]]) → the battery's charge acceptance (the charging curve, which varies with SOC and temperature; SOC being the percentage of charge left in the battery); the actual power takes the lowest rung of the whole chain, which is why "slow charging" has to be investigated stage by stage.
- Energy consumption must be separated by basis: CLTC consumption is a whole-vehicle metric, in which drag, mass, tyre resistance, air conditioning and the e-drive's high-efficiency region in the [[efficiency-map|Efficiency Map]] are only individual factors — praising or blaming the e-drive on the strength of a whole-vehicle consumption figure means getting the denominator wrong.
- The division of labor also casts a shadow in the after-sales world: warranty policies list the three electrics as a separate warranty period, promised apart from the whole-vehicle warranty — only by understanding "which metric belongs to which system" can you read the division of labor in the warranty terms.

### 先知道

- Three-Electric Overview（见 [[three-electric]]）
- Vehicle Mass（见 [[vehicle-mass]]）

### 别名

three-electric division、metric ownership、three-electric metric allocation、symptom locator table

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: four rows mapping a metric to the system responsible — range to battery capacity plus whole-vehicle efficiency, power to the weakest of battery, e-drive and power electronics, charging to the shortest of the three-stage chain, and consumption to the whole vehicle."><defs><marker id="mk-three-electric-division-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-three-electric-division-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-three-electric-division-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-three-electric-division-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-three-electric-division-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-three-electric-division-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="41" width="88" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="60.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Range</text><line x1="108" y1="56" x2="136" y2="56" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-division-b)"/><text x="146" y="60" font-size="12" fill="var(--text-2)">Battery + efficiency</text><rect x="16" y="77" width="88" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="96.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Power</text><line x1="108" y1="92" x2="136" y2="92" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-division-b)"/><text x="146" y="96" font-size="12" fill="var(--text-2)">Weakest of three</text><rect x="16" y="113" width="88" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="132.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Charging</text><line x1="108" y1="128" x2="136" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-division-b)"/><text x="146" y="132" font-size="12" fill="var(--text-2)">Shortest stage</text><rect x="16" y="149" width="88" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="60" y="168.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Consumption</text><line x1="108" y1="164" x2="136" y2="164" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-three-electric-division-b)"/><text x="146" y="168" font-size="12" fill="var(--text-2)">Whole vehicle</text></g></svg>
```

### 一句话

The metric is the symptom and the system is the department: range looks at battery plus whole vehicle, power at the weakest of three parties, charging at the shortest of three stages, consumption at the whole vehicle as one board — locate by the table first, then go deep in the matching topic.

### 演示注解


Figure note: Flow view — each metric points to the system that owns it.

Schematic: the four rows only draw the "metric → responsible system" mapping, and block width means neither weight nor share of cost; primary and secondary follow the usual industry wording, and an individual model's tuning preference can skew the weights; the charging row is the order in which energy passes and does not represent a signal-control relation; the internals of each system are not unfolded in this diagram.

### 主线位置

当前: 2

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from and at what level
2. Control & Roles —— who manages what, and who gives the orders
3. Hybrids & EREVs —— after the engine joins in
4. Dual Motors & AWD —— configurations with more than one motor
5. Temperature Window —— the thermal constraints on the three electrics
6. LV & HV Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlock and insulation

### 正文分点

#### Range: capacity is the base, but "short range" is not necessarily the battery's fault

Real-world range can be written roughly as a product: usable battery capacity × whole-vehicle efficiency × driving condition. The battery decides "how much electricity there is", the vehicle decides "how much electricity each kilometre costs" — the [[drag-coefficient|Drag Coefficient]], kerb mass, tyre resistance and air conditioning all sit in the second term. Drag grows with the square of speed and the power needed to overcome it with the cube, so high speed is the condition where whole-vehicle efficiency is worst and the gap between cars opens widest.

An industry media relay of a Dongchedi high-speed range test from late 2025: of 21 popular pure electric models at a steady 120 km/h with the air conditioning on, not one got its consumption below 20 kWh/100 km, and even the best range-achievement rate was only about 55% (relayed wording, published 2026-06) — the bulk of high-speed energy use lies in the whole vehicle, not in the battery. So for "the charge drops fast", sort it into three kinds before locating: fast drain in cold weather is battery behaviour plus cabin heating consumption, fast drain at high speed is more drag plus the battery delivering a smaller current under load, and fast drain in the city points more at mass, electrical loads and driving habits; for the first two, check the operating condition first rather than rushing to blame the battery.

#### Power: peak power is set by three parties, and the weakest link sets the ceiling

P = V × I, and this formula is why peak power has no single owner: the motor's nameplate power is "what it can take in", the battery's discharge rate decides "what it can be fed", and the controller decides "what it is willing to hand over" — block any of the three stages and the peak never arrives. You can check the arithmetic yourself: peak power divided by battery capacity is the discharge rate required. A technical post in the Xchuxing community takes the Leapmotor C11 as an example: front and rear motors peak at 400 kW together with a 90 kWh battery, so full-power output needs about 4.4C, while its cells are rated to a maximum discharge of 5C, which is just enough (community calculation, 2024-08, not official data).

Peak is also not sustainable: technical material from a battery maker converts one long-range model's peak discharge capability to about 5C (a pack of about 75 kWh corresponding to about 375 kW), and notes that the BMS limits peak power after 10–20 seconds of sustained high current (battery-maker technical material, 2025-11, not official data) — which explains why repeated hard acceleration gets slower each time. From this comes the discipline for reading specifications: peak is a short-term value and continuous is a steady-state value, the two are different bases and cannot be compared directly; before comparing power, ask which one is meant.

#### Charging: charger, car and battery — the three stages take the shortest

The wording given by an industry technical encyclopedia is: actual charging power is decided by several limits acting at the same time and is approximately equal to the smallest of them (evkx.net, updated 2026-07) — the charger's output capability, the car's high-voltage platform and current ceiling, and the battery's charge acceptance, taking the shortest of the three stages. The charger's rating is only the external ceiling; the vehicle side is the link most often overlooked: the current ceiling is opened and closed dynamically by the BMS according to battery temperature and SOC, and the current tapers off of its own accord as charge rises, so "the last twenty percent is especially slow" is the charging curve's design, not a broken charger.

On that basis, the order for investigating "slow charging" runs stage by stage: first the charger's rated and measured power (an external constraint), then the car's requested power (usually visible on the head unit or the charging screen, a vehicle constraint), and finally the charging curve to see which segment the current SOC falls in (a battery constraint). The three stages correspond to the external condition, the vehicle platform and the battery state — lumping "slow" onto any one of them may send the investigation the wrong way.

#### Responsibility boundaries: the division table reads both metrics and warranty papers

The division of labor is not only a technical view; on the after-sales side it is also a ledger of real money: policy documents require passenger-car makers to provide a warranty of no less than 8 years or 120,000 km (whichever comes first) for energy storage devices such as the traction battery, the drive motor and the motor controller (wording relayed from a local document on the subsidy policy of four ministries including the Ministry of Finance, 2015-12-25) — the three-electric warranty has been listed separately since the policy began, and is promised apart from the whole-vehicle warranty. When reading warranty terms, separate the systems first: the battery looks at the capacity-degradation line, the e-drive at the fault definition, and the whole vehicle is another line, each with different start and end conditions. On terminology, the table follows the by-system basis of GB/T 19596-2017, Terminology of electric vehicles: the traction battery, the drive motor and the motor controller each have corresponding terms in the standard, which is also the linguistic basis for listing the three-electric warranty by system (the specific term entries are as set out in the standard text).

Last comes this card's boundary statement: only the "division map" is drawn here, and how each system achieves things internally belongs to its own topic — the battery's capacity, C-rate and degradation to "Traction Battery", the e-drive's efficiency and output to "E-Drive & Motors", and the supporting infrastructure of charging and thermal management to "Charging & Thermal". The use of this tool card is to locate, not to dig deep.

#### Failure symptoms and field criteria: operating condition or fault first

The value of the division table is not "knowing who owns what" but "knowing which question to ask first when a symptom appears". For the three most common symptoms below, each gets a phenomenon, a criterion and a remedy — the criteria are readings you can see on the spot, not bench teardowns.

**Symptom one: fast drain at highway speed.** The phenomenon is that the same car manages seven or eight tenths of its rated range in the city, yet range falls visibly on the highway. The criterion starts with the operating condition: in a public 120 km/h constant-speed test with air conditioning on, none of 21 popular pure electric models used less than 20 kWh/100 km, and even the best achievement rate was only about 55% (Youjia relaying a Dongchedi test from late 2025, published 2026-06-19) — that order of magnitude is normal for highway operation, not a battery that suddenly failed. Remedy: check speed, air conditioning, temperature and tyre pressure first, and only discuss a battery test once all four are normal; applying for warranty straight away usually gets "no abnormality found".

**Symptom two: slow charging.** The criterion is to read three numbers side by side: the charger's rated power, the requested power shown on the head unit (or charging app), and the actual power. If actual power sits close to requested power while requested power is far below the charger rating, the bottleneck is on the car side (high-voltage platform, current ceiling, battery temperature or SOC window); if requested power is close to the charger rating but actual power is low, the bottleneck is the charger or an external condition (cable, distribution, temperature protection); if power drops by itself once SOC passes 80%, that is the charging-curve design of most models — "the last 20% is extra slow" is not a fault (evkx.net, updated 2026-07). Remedy: check one point each in the order charger → car → battery, and do not lump "slow" onto the battery.

**Symptom three: weaker and weaker under repeated hard acceleration.** The phenomenon is that the first full-throttle pull pushes you back, the second and third are clearly weaker, and the power bar on the dash falls back. The criterion: the BMS limits peak power after 10–20 seconds of sustained high current (Polinovel technical material, 2025-11-08) — this is the protection strategy trimming power on a "continuous basis", not a burnt motor. Remedy: separate the "peak power" and "continuous power" bases on the specification sheet; only if the very first pull already lacks the expected power do you move on to SOC, battery temperature and fault codes.

One branch must be kept apart from all three: battery safety events. GB 38031-2025, Electric vehicles traction battery safety requirements, sets requirements for safety performance such as overcharge and thermal diffusion (published 2025-03-28, effective 2026-07-01; the specific test conditions and criteria are as set out in the standard text); the field criterion is not "how fast the range drains" but signals such as a thermal-runaway alarm, smoke, a burning smell or an insulation alarm — on any of these, stop the car, evacuate and contact after-sales immediately, and do not keep driving under the heading of "normal behaviour for the condition".

### 使用场景

**什么时候用**

- When a symptom appears, locate first: fast drain, slow charging or sluggish acceleration — find the responsible system in the table, then go into the matching topic

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Fast drain</span><span class="mk-tag blue">battery + whole-vehicle efficiency</span></div><div class="mk-row between"><span>Slow charging</span><span class="mk-tag orange">charger / car / battery chain</span></div><div class="mk-row between"><span>Sluggish acceleration</span><span class="mk-tag gray">weakest of three parties</span></div></div>
```

- When reading a specification sheet or warranty terms, use it first to tell the bases apart: peak or continuous, three electrics or whole vehicle

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Peak power</span><span class="mk-tag blue">short-term basis</span></div><div class="mk-row between"><span>Three-electric warranty</span><span class="mk-tag orange">listed by system</span></div><div class="mk-row between"><span>CLTC consumption</span><span class="mk-tag gray">whole-vehicle basis</span></div></div>
```

**什么时候不用**

- Don't use it as a fault code: the division table gives direction, not a diagnosis, and a real fault needs the fault codes and test data

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Sluggish acceleration</span><span class="mk-tag red">straight to "battery is dead"</span></div><div class="mk-row between"><span class="mk-tag gray">Correct use</span><span class="mk-tag gray">locate first, then diagnose</span></div></div>
```

- Don't take it as a principles course for each system: how the battery discharges and how the motor produces torque belong to the entries in their own topics

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Looking for the efficiency map here</span><span class="mk-tag red">wrong door</span></div><div class="mk-row between"><span class="mk-tag gray">Where to go</span><span class="mk-tag gray">E-Drive & Motors topic</span></div></div>
```

### 容易混淆

- vs **Three-Electric Overview**：the overview explains what the three systems each are and how they are connected into a power chain — the forward telling of "system → function"; this card reverses it, starting from metrics to trace back which system to look for, and is a lookup tool.
- vs **Efficiency Map**：the efficiency map is a tool for the e-drive alone, reading in which speed and torque region the motor is efficient; the efficiency this card talks about is the whole-vehicle consumption measure, in which e-drive efficiency is only one factor — the two uses of "efficiency" do not share a denominator.
- vs **Vehicle Composition**：vehicle composition cuts the whole car into body, chassis, three electrics and cockpit electronics, answering "which blocks a car has"; this card stays inside the three-electrics block, answering "how the four kinds of metric are accounted for across the three systems".

### 选择题

The same pure electric car has a clearly shorter range in winter, but is basically normal in summer. According to the division table in this card, what should the first step of judgement be?

- A. Suspect the battery pack has failed first, and apply straight away for a warranty inspection
- B. Confirm the operating condition and temperature first: low temperature shrinks usable battery capacity, and cabin heating draws extra power — normal behaviour for the condition, and a different matter from a fault
- C. Range is decided only by battery capacity and has nothing to do with whole-vehicle efficiency, so simply compare the battery capacity figures

答案: B

解析: Range is the product of usable capacity, whole-vehicle efficiency and the driving condition: low temperature lowers battery activity and shrinks usable capacity (the battery side), and cabin heating draws extra power (the vehicle side), the two together being normal behaviour for the condition — the same model being normal in summer shows precisely that the system itself is fine. A skips locating and goes straight to diagnosis, and C mistakes range for a single-system battery metric; both go against the use of "locate by the table first".

### 告诉 AI

Please explain pure electric vehicles with the "metric → primary responsible system" division table: range = usable battery capacity × whole-vehicle efficiency × driving condition; peak power takes the weakest of three — battery discharge rate, motor output capability and controller current capability — and note that peak and continuous are different bases that cannot be compared directly; and charging speed unfolds as the shortest of the three stages, charger, car and battery. Whenever citing figures such as discharge rate, range-achievement rate or warranty years, give the source and a time anchor, and label community calculations and maker material as such; where no authoritative source can be found write "not disclosed" rather than filling the gap with industry averages.

### 接下来学什么

- [[vcu]] —— next stop: beyond the division of labor, who commands these three systems in real time
- [[efficiency-map]] —— look back: how to read this efficiency chart from the e-drive's point of view

### 来源

- Leapmotor C11 peak power against battery discharge rate (400 kW / 90 kWh ≈ 4.4C, cells rated to a maximum 5C), and the battery's maximum output current forming the motor's power ceiling (Xchuxing community technical post, 2024-08-04; community calculation, not official data)：https://m.xchuxing.com/ins/715622
- Tesla Model 3 Long Range peak discharge about 5C (about 75 kWh corresponding to about 375 kW), and the BMS limiting peak power after 10–20 seconds of sustained high current (Polinovel battery technical material "What is C-rate?", 2025-11-08; battery-maker technical material wording)：https://www.polinovelpowbat.com/info/what-is-c-rate-103198546.html
- Actual DC charging power decided by the lowest active limit in the whole chain, and the vehicle side limited by battery voltage, current ceiling, temperature and SOC (evkx.net technical encyclopedia "Battery Charging and Charging Performance", updated 2026-07-24)：https://evkx.net/technology/battery/charging/
- High-speed range test of 21 popular pure electric models at 120 km/h: none below 20 kWh/100 km, the best achievement rate about 55%, and drag growing with the square of speed (Youjia article relaying a Dongchedi public test from late 2025, published 2026-06-19; relayed wording)：https://youjia-pc.bdstatic.com/article/9504376628638900778.html
- Passenger-car makers to provide a warranty of no less than 8 years or 120,000 km for energy storage devices such as the traction battery, the drive motor and the motor controller (General Office of the Changchun Municipal People's Government, "2015–2016 implementation plan for promoting new energy vehicles", 2015-12-25; the warranty requirement originates from document Cai Jian [2015] No. 134 of four ministries including the Ministry of Finance)：http://zwgk.changchun.gov.cn/szf_3410/bgtxxgkml/202008/t20200804_2385579.html
- GB/T 19596-2017《电动汽车术语》 (Terminology of electric vehicles): basis for the by-system wording and terms in this card (the specific term entries are as set out in the standard text).
- GB 38031-2025《电动汽车用动力蓄电池安全要求》 (Electric vehicles traction battery safety requirements; published 2025-03-28, effective 2026-07-01): basis for the boundary between battery safety events and operating-condition behaviour (the specific test conditions and criteria are as set out in the standard text).
