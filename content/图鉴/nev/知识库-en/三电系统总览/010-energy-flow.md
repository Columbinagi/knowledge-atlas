## 010. Energy Flow

- id: `energy-flow`
- 分类: `c10`

### 你可能会说

> "Does the electricity go from the battery straight to the motor? And do charging and regeneration run on a separate set of lines?"

### 是什么

Energy flow is the complete path electrical energy takes through a vehicle: with the traction battery as the hub, electricity moves in and out along four routes — drive, regeneration, charging and low-voltage supply — each with its own direction and form (AC or DC, high voltage or low voltage). It is a roadmap, not a cutaway of any one system.

### 详解

- This entry takes the whole-vehicle view and lays the flow of electrical energy out as four routes around the traction battery as the hub: drive (battery to wheels), regeneration (wheels back to the battery), charging (charger into the battery) and low-voltage supply (high voltage stepped down to 12V). It does not open up the internals of any one system — that is the business of the battery, e-drive and power-electronics topics.
- The drive chain and the regeneration chain share the same hardware: the inverter and the drive motor both work in two directions, and regeneration is simply this chain running backwards — there is no separate "generator" fitted to the car for it.
- The charging chain has two branches, and the dividing line is where the rectification happens: AC slow charging rectifies in the car's on-board charger (OBC), while DC fast charging rectifies inside the charger, bypasses the OBC and goes straight into the battery.
- The low-voltage branch is a "second supply network" outside the high-voltage system: a DC-DC converter steps high-voltage DC down to 12V, and after the vehicle is powered down the low-voltage system still has to keep the immobilizer, wake-up and communications alive — so the high-voltage battery always has an invisible "drip line" into the low-voltage system.
- The loss distribution follows a clear rule: the conversion stages (inverter, motor, reducer, OBC, DC-DC) are where the losses concentrate, while the delivery stages (high-voltage harness, distribution, connectors) lose very little — when chasing an energy-consumption problem, check the former first.

### 先知道

- Three-Electric Overview（见 [[three-electric]]）
- Electric Drive System（见 [[edrive-system]]）

### 别名

energy flow、three-electric energy flow、vehicle energy flow、electrical energy flow path

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the drive chain from the battery through the HV distribution unit, inverter, drive motor and reducer to the wheels; a dashed arrow points back from the wheels to the battery for energy recuperation."><defs><marker id="mk-energy-flow-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-energy-flow-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-energy-flow-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-energy-flow-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-energy-flow-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-energy-flow-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="60" width="96" height="44" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="68" y="86.55" text-anchor="middle" fill="var(--on-brand)">Battery</text><rect x="148" y="60" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="196" y="86.55" text-anchor="middle" fill="var(--text-2)">PDU</text><rect x="276" y="60" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="324" y="86.55" text-anchor="middle" fill="var(--text-2)">Inverter</text><rect x="276" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="324" y="176.55" text-anchor="middle" fill="var(--text-2)">E-motor</text><rect x="148" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="196" y="176.55" text-anchor="middle" fill="var(--text-2)">Reducer</text><rect x="20" y="150" width="96" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="176.55" text-anchor="middle" fill="var(--text-2)">Wheels</text><line x1="116" y1="82" x2="146" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="244" y1="82" x2="274" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="324" y1="104" x2="324" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="274" y1="172" x2="246" y2="172" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="146" y1="172" x2="118" y2="172" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-energy-flow-b)"/><line x1="68" y1="148" x2="68" y2="106" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#mk-energy-flow-t3)"/><text x="82" y="132" font-size="12" fill="var(--text-3)">Regen</text></g></svg>
```

### 一句话

The battery is the single energy hub: drive sends power out, regeneration sends it back, charging brings it in from the charger, and the low-voltage side takes its share through the DC-DC — once you have placed a term on one of these four routes and know its direction and its conversion point, every three-electric term has somewhere to hang.

### 演示注解


Figure note: Flow view — the drive chain from battery to wheels; the dashed arrow is regeneration.

Schematic: the boxes mark functions only and do not correspond to the real number or placement of parts; no efficiency figures are shown in the figure, and the efficiency bases quoted in the body and in the [[edrive-system|e-drive system]] card are illustrative magnitudes; drive and regeneration are drawn as the two directions of one and the same chain, while real regeneration power is also limited by how much the battery can accept at that moment.

The charging chain and the low-voltage branch were removed from the figure to keep the main chain readable: AC charging rectifies in the on-board charger (OBC), DC fast charging rectifies in the charger and bypasses the OBC, and the low-voltage branch drops HV to 12 V through the DC-DC converter; the full routes are described in the charging-chain and low-voltage sections of the body.

### 主线位置

当前: 1

标题: Where this term sits in the "Three-Electric Overview" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Energy & Voltage —— where the electricity comes from, and at what class
2. Division of Labor & Control —— who owns what, and who commands
3. Hybrids & EREVs —— after the engine joins in
4. Dual Motors & AWD —— multi-motor configurations
5. Temperature Window —— the thermal limits of the three electrics
6. High- & Low-Voltage Electrical —— why the 12V battery is still there
7. High-Voltage Safety —— interlocks and insulation

### 正文分点

#### A whole-vehicle map: four routes, one hub

Lay the whole map out first. The forward drive chain runs: battery (DC) → high-voltage distribution → inverter (DC to three-phase AC) → drive motor (electrical to mechanical) → reducer (reduce speed, raise torque) → wheels. "High-voltage distribution" here is the distribution box of the vehicle's high-voltage system (commonly called a PDU in the industry), which uses relays and fuses to hand power to high-voltage consumers such as the e-drive, the air-conditioning compressor and the OBC — it consumes almost no energy, its losses being mainly contact resistance and harness heating, an order of magnitude below the conversion stages further down the chain (the exact share is not disclosed).

The three e-drive stages (inverter, motor, reducer) are about 89% efficient end to end — note that this is an illustrative magnitude on the "e-drive assembly" basis, the product of three typical values (see [[edrive-system]]), not a whole-vehicle measurement from the battery terminals to the wheels. What this entry gives is the roadmap; how each stage's efficiency is calculated and measured belongs to the E-Drive & Motors topic.

#### Regeneration and drive: same hardware, opposite directions

The regeneration chain runs: wheels → drive motor (acting as a generator in reverse) → inverter (three-phase AC back to DC) → battery. It rests on two physical facts: power semiconductors work in both directions by nature, and a motor is inherently reversible — so regeneration needs no extra generator on the car, only the same hardware running backwards (for the mechanism of bidirectional converters and regenerative braking, see the peer-reviewed review in MDPI Actuators, July 2025).

On magnitude, industry media commonly put recoverable braking energy at 15%–30% (PCauto, 2025-10-13; an industry-media basis, quoted only as an order of magnitude): frequent stop-and-go in the city contributes most and highway cruising contributes little, and when the battery is full it cannot take charge for the moment, so regeneration automatically shrinks. This is a rough "share of total kinetic energy" basis, not a measured value for any particular car. The strategy and the experience details of regeneration are covered in [[regen-braking]]; this entry only touches on them.

#### The charging chain: fast charging is fast because of where the rectification happens

A battery only accepts DC while the grid supplies AC, so there is necessarily one rectification somewhere on the charging path — the only question is whether it happens in the car or in the charger. AC slow charging: rectification is done by the OBC (on-board charger) inside the car — input filtering, rectification, power-factor correction and DC/DC together give production units a typical efficiency of about 95% (LG Magna's website lists 95% nominal efficiency for its 7.2 kW and 11 kW production units; InfiMotion's multi-in-one product page gives OBC charging efficiency averaging 94.5%–96%; both are production-unit specification bases as retrieved up to 2026). The OBC is constrained by in-car volume, weight and heat dissipation, so its power generally sits between a few kW and 22 kW — and that figure is the power ceiling of AC slow charging.

DC fast charging: rectification moves into the big cabinet of the charging station — space and cooling there are not bound by automotive requirements, so the rectified high-voltage DC bypasses the OBC and goes straight into the battery. That is the first reason fast charging is fast: the few-kW bottleneck inside the car is skipped entirely. The second reason (how much power the battery can accept at that moment, and how the voltage class affects the current) is covered by [[voltage-platform]] and the Charging & Thermal topic. As an aside, on highly integrated cars the OBC and DC-DC are often gathered with the high-voltage distribution box into a multi-in-one assembly (see [[multi-in-one-drive]]); the routes merge, but the functions are still the four drawn in this entry.

#### The low-voltage branch and where the losses sit

The low-voltage branch: the high-voltage battery is stepped down by the DC-DC and fed to the 12V low-voltage system — lights, screens, controllers and that small battery. Production units typically run at 94%–95% efficiency (InfiMotion's 3 kW-class DC/DC averages 94.3%, and comparable production specifications are generally no lower than 94%; retrieved up to 2026). It is online all year round: after the vehicle is powered down, the low-voltage system still has to keep the immobilizer, wake-up and communications alive, so the high-voltage battery always has an invisible "drip line" into it. Why the 12V system is still here today is covered in [[lv-system]].

Put the four routes side by side and the loss distribution follows a clear rule: losses occur almost entirely in the "form conversion" stages — the inverter (switching and conduction), the motor (copper loss, iron loss, mechanical loss), the reducer (gear meshing and oil churning), the OBC and DC-DC (high-frequency conversion) — while the purely "delivery" stages — high-voltage harness, distribution, connectors — lose very little. That gives a practical order for troubleshooting: when consumption looks abnormal or charging is slow, check the conversion stages first, then the delivery stages.

#### Failure symptoms and field criteria: which segment broke

Half the value of the energy-flow map is explanation, the other half is troubleshooting: with four routes and three conversion stages, any sudden rise in consumption or drop in charging speed can first be located to a segment on the map and then checked against that segment's criteria. On terminology, the names used here — regenerative braking/energy recovery, drive motor system — follow GB/T 19596-2017 Terminology of electric vehicles (issued 2017-10-14, effective 2018-05-01); the test and working-condition basis for motor-system efficiency is set by GB/T 18488-2024 Electric drive motor systems for electric vehicles, so an efficiency figure must be read together with its condition (the detailed test methods are governed by the standard text); the high-voltage safety floor of the "transport" segment (class B voltage, insulation) is set by GB 18384-2020 Electric vehicle safety requirements.

- Symptom 1: the car does not slow down when the accelerator is released, and consumption rises. Criterion: first check the two expected-protection windows — state of charge above 95% (the battery is nearly full and cannot take charge) or cell temperature below 0°C (allowable charging power is limited in the cold). Recovery power being cut to zero there is normal. If there is still no recovery at around 60% SOC and above 20°C cell temperature, that is a failure; check in the order brake-pedal switch signal → motor-controller fault codes → BMS allowable charging power. Fix and prevention: warm the battery before relying on recovery in winter, and do not charge to 100% before a long descent — leave recovery headroom, or the friction brakes must absorb the whole braking energy alone and risk fade.
- Symptom 2: AC slow charging works but is very slow. Criterion: a 7 kW charger delivering only about 3.5 kW — separate the two cases, charger capacity and cable contact resistance (retest the same car on another charger and cable) versus OBC thermal derating (common in hot weather on cars with poor underbody cooling). If the OBC's input-to-output efficiency is more than 5 percentage points below the rated 95% (that is, under 90%), the loss is abnormal and points to switching devices or the filter inductor. Fix: swap charger and cable first to rule out external causes, then read OBC temperature and fault codes; prevention is not to block the OBC cooling path behind boot trim.
- Symptom 3: the car will not power up after standing for a few days. Criterion: the 12 V auxiliary battery rests below 12.0 V and the vehicle's quiescent current exceeds the order of 50 mA (an industry diagnostic threshold, not a standard limit) — the low-voltage branch has a parasitic load, and a stronger DC-DC cannot make up for standstill losses. Fix: pull fuses one at a time for a staged quiescent-current test to locate the permanent-load circuit (aftermarket dashcams and door-lock modules are the usual suspects); prevention is to confirm the sleep strategy and accessory power take-off points before delivery, not to treat permanent power as ACC.

### 使用场景

**什么时候用**

- When you meet a new figure or a new term, use this map to place it first: which of the four routes does it sit on? That decides which card to dig into

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Abnormal energy consumption</span><span class="mk-tag blue">drive chain</span></div><div class="mk-row between"><span>Charging takes longer</span><span class="mk-tag orange">charging chain</span></div><div class="mk-row between"><span>Regeneration strength in question</span><span class="mk-tag gray">regeneration chain</span></div></div>
```

- When comparing two cars on consumption and charging, look route by route: consumption belongs to the drive chain, charging speed to the charging chain — each on its own

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Compare consumption</span><span class="mk-tag blue">drive-chain efficiency</span></div><div class="mk-row between"><span>Compare charging speed</span><span class="mk-tag orange">charging-chain inlet</span></div><div class="mk-row between"><span>Conclusion</span><span class="mk-tag gray">separate routes, don't mix them</span></div></div>
```

**什么时候不用**

- Don't take this entry's illustrative efficiencies as measured data for precise calculations: each stage's efficiency varies with operating point and temperature, and figures like 89% and 95% represent orders of magnitude only

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Treating ≈89% as a measured value</span><span class="mk-tag red">it is an illustrative magnitude</span></div><div class="mk-row between"><span class="mk-tag gray">Correct use</span><span class="mk-tag gray">compare magnitudes and trends only</span></div></div>
```

- Don't dig into the internals of any single system here: how the inverter switches, how the battery is managed, how the 12V system is wired — those belong to the e-drive, battery and low-voltage electrical topics

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Digging into the inverter on this map</span><span class="mk-tag red">out of scope</span></div><div class="mk-row between"><span class="mk-tag gray">Where instead</span><span class="mk-tag gray">the e-drive and power-electronics topics</span></div></div>
```

### 容易混淆

- vs **Three-Electric System**：the three electrics are about the division of labor between the three systems (who owns what) — a static structure; this entry is about how electricity flows between those systems — a dynamic path. Telling "who owns what" apart from "where the electricity goes" is the first two steps of this main line.
- vs **Electric Drive System**：the e-drive is only the assembly on the drive chain between the high-voltage DC bus and the half-shafts; this entry's drive chain also takes in the high-voltage distribution upstream of it and the whole run downstream to the wheels. The e-drive's roughly 89% end to end is an assembly basis and cannot stand for whole-vehicle, whole-path efficiency.
- vs **Regenerative Braking**：some people assume regeneration is an extra generating set fitted to the car — it is not. Regeneration is only a reverse path on the energy-flow map, sharing the same hardware as drive; its strategy and the experience it gives are covered in [[regen-braking]].

### 选择题

Which of these statements about energy flow in a car is correct?

- A. DC fast charging also passes through the on-board charger (OBC) for rectification first, only at a larger current
- B. Both AC slow charging and DC fast charging go through the OBC; the only difference is the power level
- C. DC fast charging rectifies inside the charger and goes straight into the battery, bypassing the OBC; only AC slow charging goes through the OBC

答案: C

解析: A battery only accepts DC while the grid supplies AC, so the difference lies in where the rectification happens: AC slow charging rectifies in the car's OBC, which is constrained by in-car volume and cooling, so its power ceiling is the OBC's power; DC fast charging moves rectification into the large cabinet of the charger and goes straight into the battery as high-voltage DC, bypassing the OBC — and that is the first reason fast charging is fast.

### 告诉 AI

When explaining the energy flow of a battery electric vehicle, do it by the four routes — drive, regeneration, charging and low-voltage supply — and state the form of the current on each (AC or DC, high or low voltage) and where the conversion happens; when quoting efficiency figures, state the basis (device level, assembly level or whole vehicle) and whether the figure is an illustrative magnitude; when explaining the difference between fast and slow charging, start with where the rectification happens and then give the power level; give a source and a time anchor for every specific figure, and write "not disclosed" when no authoritative source can be found rather than filling the gap with an industry average.

### 接下来学什么

- [[voltage-platform]] —— next stop: at what "pressure" the electricity flows, and what the voltage platform decides
- [[edrive-system]] —— look back: the core assembly of the drive chain, and how its end-to-end efficiency is calculated

### 来源

- LG Magna e-Powertrain official on-board charger product page (7.2 kW and 11 kW production OBCs rated at 95% efficiency, supporting an integrated low-voltage DC-DC; retrieved 2026)：https://lgmagna.com/cn/products/power-electronics/on-board-charger/
- InfiMotion official on-board charging system product page (multi-in-one OBC+DC/DC production units: OBC charging efficiency averaging 94.5%–96%, 3 kW-class DC/DC efficiency averaging 94.3%; retrieved 2026)：https://www.infimotion.com/products_battery_charger.html
- MIDA Power technical article "Technical Analysis of AC vs DC Charging" (a comparison of the two paths: AC rectified by the in-car OBC, DC rectified inside the charger and fed straight into the battery, bypassing the OBC)：https://www.midapower.com/news/technical-analysis-of-ac-vs-dc-charging-electrochemical-dynamics-and-v2x-integration/
- MDPI Actuators peer-reviewed review "Recent Advances in Bidirectional Converters and Regenerative Braking Systems in Electric Vehicles" (published July 2025; bidirectional converters are what let drive and regeneration share the same hardware)：https://www.mdpi.com/2076-0825/14/7/347
- PCauto "What is an EV's regenerative braking function?" (2025-10-13; the "15%–30% of kinetic energy recoverable" figure is an industry-media basis, for order-of-magnitude reference only)：http://m.pcauto.com.cn/note/853214379547562582.html
