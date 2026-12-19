## 035. Three-Electric in PHEV & EREV

- id: `hybrid-three-electric`
- 分类: `c12`

### 你可能会说

> People say an EREV is just "a power bank on wheels" — once the engine joins in, are the battery, the motor and the electronics still the same three as in a pure-electric car?

### 是什么

The three electrics in a PHEV or an EREV is about how the roles of the three big items — battery, e-drive and electronics — are redrawn once the engine enters the power chain: while driving on electricity the three electrics work as usual, and when the battery runs low the engine joins in — in an EREV it only drives the generator, while in a PHEV it can also drive the wheels directly. This entry covers "how the roles of the three electrics change", not "how the forms are told apart".

### 详解

- Once the engine joins in, the division of labor among the three electrics is redrawn around "who pushes the wheels": while driving electric everything is as before — the battery discharges, the motor drives, the electronics schedule; when the engine steps in, in an EREV it only drives the generator and the energy travels the electric path of generation → battery or motor, while in a PHEV it can also drive the wheels directly through a clutch. The same intervention takes a different path, and the job of each of the three electrics differs with it.
- The dividing line between an EREV (series) and a PHEV (parallel) is just one thing: whether there is a mechanical connection between the engine and the wheels. If there is none and the engine only generates, it is series (EREV); if there is one and the engine can drive directly, it is parallel (PHEV). A series-parallel (power-split) layout puts both paths into one system and switches between them by operating condition. These configurations have formal definitions in the standards: under GB/T 19596-2017 Electric Vehicle Terminology, series, parallel and series-parallel hybrid electric vehicles are terms classified by energy path, while "EREV" and "PHEV" are industry colloquialisms.
- The industry numbers motor mounting positions P0–P4: P0 at the belt end, P1 at the crankshaft end, P2 at the transmission input, P3 at the output, and P4 on the other axle, not connected to the engine. Position decides capability — whether the motor can decouple from the engine and drive electric-only, and whether it can drive the wheels on its own, both follow from where it is mounted.
- Compared with a pure-electric car, a hybrid's three electrics are generally one size smaller: a smaller battery, usually a less powerful drive motor, and an EREV needs an extra generator; the electronics, by contrast, are busier, because they also have to manage when the engine starts, stops and delivers power. With half a powertrain hanging off the three electrics, this atlas calls it "three and a half electrics".
- In 2025–2026 the boundary between EREVs and PHEVs is thinning: the new generation of EREVs enlarges the battery (63–80 kWh in launch claims, with electric range generally past 400 km), moving toward the pure-electric experience, while suppliers build direct-drive capability into range-extender packs that used to be series-only, so that one set of hardware can ship in three configurations — HEV, PHEV and REEV (extended-range) (Horse Powertrain X-Range C15 Direct Drive, launched April 2026) — "an EREV is series-only" is turning from a hardware fact into a software choice.

### 先知道

- Powertrain Types（见 [[powertrain-forms]]）
- Energy flow（见 [[energy-flow]]）

### 别名

hybrid three-electrics、PHEV three-electrics、EREV three-electrics、series hybrid、parallel hybrid、series-parallel hybrid、power-split、P0–P4 motor positions

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the lower battery–e-drive–wheels chain is the shared electric path; above it the engine drives a generator that charges the battery, a route both EREVs and PHEVs share; the orange line is the engine-to-wheels direct shaft that exists only in a PHEV, while an EREV leaves that direct position empty."><defs><marker id="mk-hybrid-three-electric-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-hybrid-three-electric-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-hybrid-three-electric-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-hybrid-three-electric-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-hybrid-three-electric-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-hybrid-three-electric-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="140" width="76" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="162.55" text-anchor="middle" fill="var(--text-2)">Battery</text><line x1="106" y1="158" x2="148" y2="158" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-b)"/><rect x="150" y="140" width="82" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="191" y="162.55" text-anchor="middle" fill="var(--text-2)">E-drive</text><line x1="232" y1="158" x2="296" y2="158" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-b)"/><circle cx="322" cy="158" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="163" font-size="12" text-anchor="middle" fill="var(--text-2)">Wheels</text><rect x="30" y="52" width="76" height="36" rx="6" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="74.55" text-anchor="middle" fill="var(--text-2)">Engine</text><line x1="106" y1="70" x2="148" y2="70" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-t3)"/><rect x="150" y="52" width="82" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="191" y="74.55" text-anchor="middle" fill="var(--text-2)">Generator</text><text x="186" y="44" font-size="12" text-anchor="middle" fill="var(--orange)">Generate</text><line x1="191" y1="88" x2="191" y2="100" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="68" y1="100" x2="191" y2="100" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="68" y1="100" x2="68" y2="138" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-hybrid-three-electric-b)"/><line x1="68" y1="52" x2="68" y2="30" stroke="var(--orange)" stroke-width="1.6"/><line x1="68" y1="30" x2="318" y2="30" stroke="var(--orange)" stroke-width="1.6"/><line x1="318" y1="30" x2="318" y2="128" stroke="var(--orange)" stroke-width="1.6"/><line x1="318" y1="128" x2="322" y2="132" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-hybrid-three-electric-o)"/><text x="193" y="22" font-size="12" text-anchor="middle" fill="var(--orange)">Direct (PHEV)</text></g></svg>
```

### 一句话

An EREV's engine never touches the wheels — electricity is its only output; a PHEV leaves the engine a shaft straight through to the wheels. The difference in the roles of the three electrics all comes down to whether that shaft exists.

### 演示注解


Figure note: Flow view — an EREV engine only generates; a PHEV adds a direct shaft.

Schematic: the orange line is the engine-to-wheels direct mechanical shaft and exists only in a PHEV; dashed lines are electrical paths, and an EREV engine always connects to the generator only, leaving the direct position empty. Component boxes stand for roles, not for real placement or count; the PHEV is drawn as a single-motor parallel form, while mainstream series-parallel PHEVs also carry a generator and a dedicated hybrid transmission, not unfolded here; arrows show energy flow only, not power levels.

### 主线位置

当前: 3

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from and at what level
2. Division of Labor & Control —— who owns what, who commands
3. Hybrids & EREVs —— once the engine joins in
4. Dual Motors & AWD —— configurations with more than one motor
5. Temperature Window —— the thermal limits on the three electrics
6. High- & Low-Voltage Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlock and insulation

### 正文分点

#### EREV: the engine only generates — "power bank" is half right

The formal name of an EREV is series: there is no mechanical connection at all between the engine and the wheels, the engine only drives the generator, the energy path is engine → generator → battery or drive motor → wheels, and the wheels are always driven by a motor. On the energy path it really is like carrying a power bank that generates: the engine takes no part in driving, it is only responsible for turning fuel into electricity. The industry even has carmakers summarizing an EREV as "a pure-electric car plus a range extender" (XPeng launch statement, 2025-11).

But "power bank" is only half right. A power bank is a storage device that charges first and releases later, whereas a range extender is a controlled generating system: the electronics keep the engine locked in its efficient zone as far as possible, and the generating power follows vehicle speed, state of charge and temperature dynamically, rather than being released the moment it is connected. The new generation of range extenders already uses engines designed specifically for generating duty, with thermal efficiency around 45% and individual launch claims above 46% (carmaker launch statements, 2025–2026). Calling an EREV nothing but a power bank misses this control logic — which is exactly why two cars both called EREVs can differ by a wide margin in charge-sustaining fuel consumption (charge-sustaining means the battery is low and the car runs mainly on the engine, and that is the fuel consumption in question).

#### PHEV: where the motor is mounted decides what it can do

A PHEV (parallel) leaves the engine a mechanical path straight to the wheels. The industry numbers motor mounting positions along this chain P0–P4, and the larger the number after the P, the further it is from the engine: P0 on the belt at the front of the engine (BSG, a belt-driven starter-generator), P1 at the crankshaft end, rigidly connected to the engine (ISG, an integrated starter-generator), P2 at the transmission input (after the clutch), P3 at the transmission output, and P4 on the other axle, not connected to the engine (the definitions used in a paper in the Journal of Chongqing University of Technology, 2022).

Position decides capability. P0 and P1 turn with the engine and can only start-stop, generate and assist; they can hardly drive the wheels on their own. P2 and P3 have a clutch between them and the engine, so they can decouple from the engine and drive electric-only. P4 has the other axle to itself, and combined with a front-axle motor it gives electric AWD. So when you see "P1+P3" or "single P2 motor" in a spec sheet, first translate it into "where the motor is mounted and whether there is a clutch in between", and you can work out whether it can run electric-only. One caution: these are position numbers, not performance grades — P3 is not "superior" to P2. As for how the four forms — BEV, PHEV, EREV and HEV — are told apart, that belongs to the [[powertrain-forms|Powertrain Types]] entry; this entry only covers how the three electrics change once the engine comes in.

#### Series-parallel: let the motor work at low speed and the engine at high speed

The series-parallel (power-split) layout is the mainstream PHEV configuration in China today: a clutch or a dedicated hybrid transmission puts both the series and the parallel paths into one system. When the battery is well charged or the car is running slowly it uses the series path, with the engine generating only in its efficient zone and the motor driving; at a high-speed cruise the clutch closes and the engine drives the wheels directly (China Automotive News, 2026-07-17: most Chinese PHEVs use a series-parallel layout, with either a single-ratio direct drive or a multi-speed DHT). Who arbitrates when the engine and the motor deliver power is a matter of vehicle control — see the [[vcu|Vehicle Control Unit]] entry.

The reason for splitting it this way lies in the efficiency curves: a motor has good torque response and high efficiency at low speed, while an engine's efficient zone is at medium and high speed. If the series path were still used at high speed, the fuel energy would have to go through one extra conversion of mechanical → electric → mechanical; on pooled industry measurements, under high-speed charge-sustaining conditions a range-extender system's overall efficiency is 12–18% lower than that of a direct-drive PHEV (a pooled industry measurement basis, not a measurement under one standardized cycle; China Automotive News, 2026-07-17). Low speed to the motor, high speed to the engine, each doing what it is good at — that is why series-parallel exists.

#### Three and a half electrics: everything one size smaller, the electronics busier

Compared with a pure-electric car at the same price, a hybrid's three electrics are generally a size smaller all round. Battery: mainstream PHEVs in 2026 carry small-to-medium batteries of 15–40 kWh (China Automotive News, 2026-07-17); policy thresholds also press on the lower bound — from 2026-01-01 the purchase-tax incentive requires a PHEV or an EREV to have at least 100 km of WLTC (Worldwide harmonized Light vehicles Test Cycle, the internationally used laboratory cycle) electric range, raised from the previous 43 km threshold (per Announcement No. 24 of 2025 from the Ministry of Finance and others, 2026). EREVs go the other way, toward big batteries: launch claims for the new generation of range-extender systems have reached 63–80 kWh with CLTC electric range generally past 400 km (2025–2026, see Sources). The drive motor is usually one size smaller than in a pure-electric car at the same price — in an EREV it is the only driving force, while in a PHEV it yields the leading role to the engine at medium and high speed; an EREV also needs an extra generator. The electronics, by contrast, are busier: besides the battery and the motor they also manage when the engine starts and stops, when it steps in and how its power follows. With half a powertrain hanging off the three electrics, this atlas calls it "three and a half electrics".

These three and a half electrics are still changing shape: EREVs are enlarging their batteries to move toward the pure-electric experience, and suppliers are building a direct-drive gear into range-extender packs that used to be series-only (Horse Powertrain X-Range C15 Direct Drive, launched at the Beijing auto show in April 2026; one set of hardware can ship as HEV, PHEV or REEV) — the hardware boundary between "EREV" and "PHEV" is thinning, and the weight of the difference is shifting from "is there a direct drive" to "how much of the time is spent on direct drive".

### 使用场景

**什么时候用**

- To judge whether a hybrid can be used as a pure-electric car, look first at the engine's role and the size of the battery: the new generation of EREVs already exceeds 400 km of electric range, while mainstream PHEVs sit in the 100–200 km band

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>EREV (new generation)</span><span class="mk-tag blue">400 km+ CLTC electric range</span></div><div class="mk-row between"><span>PHEV (mainstream)</span><span class="mk-tag orange">WLTC threshold 100 km</span></div><div class="mk-row between"><span>Daily commuting</span><span class="mk-tag gray">either can run mostly electric</span></div></div>
```

- When you see "P1+P3" or "single P2 motor" on a spec sheet, use it to decode motor position and capability

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>P1+P3</span><span class="mk-tag blue">one generates · one drives</span></div><div class="mk-row between"><span>P4</span><span class="mk-tag orange">the other axle · electric AWD</span></div></div>
```

**什么时候不用**

- Do not reason from "an EREV is a power bank" that "the range extender runs whenever it likes and efficiency is left to chance": it locks onto its efficient zone and follows power demand, and it is a controlled system

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Power bank</span><span class="mk-tag red">stores, then releases on tap</span></div><div class="mk-row between"><span>Range extender</span><span class="mk-tag gray">generates on demand · locked to its efficient zone</span></div></div>
```

- Do not read P0–P4 as a performance grade or a ranking of better and worse: it only describes where the motor is mounted

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Is P3 better than P2?</span><span class="mk-tag red">position ≠ capability tier</span></div><div class="mk-row between"><span class="mk-tag gray">ask instead</span><span class="mk-tag gray">is there a clutch · can it run electric-only</span></div></div>
```

### 容易混淆

- vs **Powertrain Types**：powertrain types answers "how BEV, PHEV, EREV and HEV are told apart", sorting cars by two criteria (can it be plugged in, can the engine drive directly); this entry answers "how the roles of the three electrics change once the engine joins in", a description of each part's job after that sorting. One classifies, the other assigns roles.
- vs **48V mild hybrid**：the motor in a 48V mild hybrid is usually a small unit in a P0/P1 position that can only start-stop, assist and recuperate, cannot drive electric-only, and comes with a small battery and no external charging port — it cannot muster the three big items of battery, e-drive and electronics. It is not a "three-electric" system, and it does not count in the NEV statistical scope.
- vs **the three electrics of a pure-electric car**：both are called three electrics, but in a hybrid every one of them tastes different: a smaller battery, usually a less powerful drive motor, an extra generator in an EREV, and electronics that have to work together with the engine. A pure-electric car's three electrics are the only source of power; a hybrid's three electrics are the main force but not the whole story.

### 选择题

A series-parallel PHEV: at low speed around town the engine only drives the generator to produce electricity and the motor drives the wheels; at a high-speed cruise the engine connects directly to the wheels. Which statement comes closest to the reason for designing it this way?

- A. At high speed the motor is more efficient than the engine, so the motor is taken out of the drive
- B. At high speed the series path would need one extra energy conversion, and a direct drive saves that stage of loss
- C. At high speed the battery must be charged at high power, and the direct drive is there to generate more electricity

答案: B

解析: The motor's advantage is at low speed (torque response and efficiency), while the engine's efficient zone is at medium and high speed; if the series path were still used at high speed, the fuel energy would go through one extra conversion of mechanical → electric → mechanical, and on pooled industry measurements a range-extender system's overall efficiency under high-speed charge-sustaining conditions is 12–18% lower than that of a direct-drive PHEV (China Automotive News, 2026-07-17). Series-parallel is exactly this: series at low speed, direct drive at high speed, each doing what it is good at.

### 告诉 AI

When explaining the three electrics of a PHEV or an EREV, distinguish them by the role of the engine: an EREV's engine only generates and has no mechanical connection to the wheels, while a PHEV's engine can drive the wheels directly; when explaining P0–P4, state that it refers to where the motor is mounted relative to the engine and the transmission, not to a performance grade. Whenever you cite electric range, battery capacity, charge-sustaining fuel consumption or an efficiency gap, note the test cycle (CLTC or WLTC, and whether it is high-speed charge-sustaining), the date and the kind of source (launch claim, pooled industry measurement or policy document); where no authoritative source can be found, write "not disclosed" and do not substitute an industry average.

### 接下来学什么

- [[dual-motor-awd]] —— next stop: another variant with one more motor — how dual-motor AWD is put together
- [[vcu]] —— look back: who arbitrates how power is split between the engine and the motor

### 来源

- "Comparative study on the fuel-saving rates of P1–P4 hybrid-electric vehicles" (Journal of Chongqing University of Technology (Natural Science), 2022, Vol. 36 No. 8; definitions of P0 at the belt end as BSG, P1 at the crankshaft end as ISG, and the P2–P4 positions)：http://clgzk.qks.cqut.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=6092
- "Reshaping the landscape: PHEVs stay resilient while EREVs enter a structural contraction" (China Automotive News, reposted by CNR, 2026-07-17; 15–40 kWh batteries in PHEVs, the series-parallel layout as the mainstream, a 12–18% high-speed charge-sustaining efficiency gap on a pooled industry measurement basis, and the 100 km threshold in purchase-tax Announcement No. 24 of 2025)：http://auto.cnr.cn/2015xc/20260717/t20260717_527714369.shtml
- "Hybrid encyclopedia: a new cycle forced open — understanding today's range-extender technology in ten thousand words" (Cheyun, reposted by 36Kr, 2026-07-06; more than ten carmakers launched new-generation range-extender systems between June 2025 and May 2026, batteries growing to 63–80 kWh with electric range past 400 km, range-extender thermal efficiency of 45%–46%+, and the purchase-tax threshold raised from 43 km to 100 km)：https://m.36kr.com/p/3884021996908549
- "XPeng X9 super range-extender opens pre-sales, from 350,000 yuan" (CNR, 2025-11-10; a 63.3 kWh battery dedicated to the range extender, CLTC electric range over 450 km, and the wording "a pure-electric car plus a range extender")：http://auto.cnr.cn/cz/20251110/t20251110_527425355.shtml
- "Horse Powertrain Debuts X-Range C15 Direct Drive Hybrid System" (The EV Report, 2026-04-21; a direct-drive mode added to a range-extender pack, and one set of P1+P3 dual-motor hardware compatible with HEV/PHEV/REEV)：https://theevreport.com/horse-powertrain-debuts-x-range-c15-direct-drive-hybrid-system
- GB/T 19596-2017 Electric Vehicle Terminology (definitions and classification basis for series, parallel and series-parallel hybrid electric vehicles)
