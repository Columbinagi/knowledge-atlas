## 040. Dual-Motor & AWD

- id: `dual-motor-awd`
- 分类: `c12`

### 你可能会说

> "Isn't a dual-motor car just quicker to accelerate? With one more motor, doesn't it have to use more energy?"

### 是什么

Dual-motor and AWD means the electric all-wheel-drive form in which one e-drive assembly sits on each axle, there is no propshaft in between, and front/rear torque is apportioned by the controller as one authority; its value lies not in "two motors working together" but in "deciding on demand who works" — in daily cruising usually only one delivers, and the other joins immediately under hard acceleration or on a low-friction surface (wet and prone to slipping).

### 详解

- In essence it is the configuration ledger of "one motor more": one e-drive per axle, and the summed peak power (e.g. Model 3 Long Range AWD, 137kW + 194kW = 331kW, per the China official-site manual) shows up only for the few seconds of hard acceleration; daily cruising needs one motor only, and the second one stands by most of the time.
- The industry often uses the pairing of "one PMSM + one induction motor": the PMSM is efficient and takes the all-weather main drive; the induction motor has no magnets and drags little once disconnected, so it takes the auxiliary axle that answers whenever called. Which axle gets which follows the main-drive layout — Tesla's rear-drive-based Model 3/Y AWD use front induction + rear PMSM; NIO's ET5 is likewise front induction and rear PMSM, while the previous-generation ET7 was front PMSM + rear induction.
- The essential difference between "electric AWD" and mechanical AWD lies in torque distribution: with no propshaft and no transfer case, front and rear axle torque is apportioned directly on demand by the controller — per Nissan's official wording, the adjustment is completed within 0.1 second and front/rear power can be varied continuously between 100:0 and 0:100.
- The price also comes in three items: the cost of one more motor, controller and reducer; tens of kilograms of curb mass; and the energy drawn by "that motor which barely works yet still hangs on the axle" — per Tesla's official-site WLTP figures (the energy rating of the Worldwide Harmonised Light Vehicles Test Procedure), an AWD version of the same model uses about 5%–14% more combined energy than the two-wheel-drive version (Model 3 against Model Y Long Range, see the body sections below).

### 先知道

- PMSM（见 [[pmsm]]）
- Induction motor（见 [[induction-motor]]）

### 别名

dual-motor AWD、electric AWD、e-AWD、twin-motor AWD、dual-motor all-wheel drive

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the battery feeds two e-drive units, one on the front axle and one on the rear; the front unit drives the front wheels and the rear main drive turns the rear wheels; torque is split continuously between them as needed, so everyday cruising can run on one unit alone."><defs><marker id="mk-dual-motor-awd-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-dual-motor-awd-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-dual-motor-awd-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-dual-motor-awd-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-dual-motor-awd-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-dual-motor-awd-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="94" width="84" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="118.55" text-anchor="middle" fill="var(--text-2)">Battery</text><rect x="150" y="42" width="96" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="198" y="64.55" text-anchor="middle" fill="var(--text-2)">Front (aux)</text><rect x="150" y="150" width="96" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="198" y="172.55" text-anchor="middle" fill="var(--text-2)">Rear (main)</text><line x1="108" y1="102" x2="148" y2="72" stroke="var(--gray-4)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-g4)"/><line x1="108" y1="126" x2="148" y2="162" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-b)"/><line x1="246" y1="60" x2="296" y2="60" stroke="var(--gray-4)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-g4)"/><circle cx="322" cy="60" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="65" font-size="12" text-anchor="middle" fill="var(--text-2)">Front</text><line x1="246" y1="168" x2="296" y2="168" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-dual-motor-awd-b)"/><circle cx="322" cy="168" r="24" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="322" y="173" font-size="12" text-anchor="middle" fill="var(--text-2)">Rear</text><text x="200" y="118" font-size="12" text-anchor="middle" fill="var(--text-3)">Split on demand</text></g></svg>
```

### 一句话

Performance is the momentary value of "two added together", while energy use is the everyday value of "one running all the time" — the core of dual-motor AWD is not doubled horsepower, but letting the motor that should work work, and letting the one that should not disengage cleanly.

### 演示注解


Figure note: Flow view — one e-drive per axle, torque split on demand.

Schematic: the two e-drive units only show the split between front and rear axles, and the real integration of motor, reducer and controller differs by model; cruising usually runs the rear alone while the front is de-energised and decoupled to cut drag, and the front joins as soon as hard acceleration or a low-grip surface demands it; the electronic control varies torque continuously, not just in single-axle or dual-axle steps; "low drag" means the residual loss of a de-energised auxiliary axle, whose value depends on motor design.

### 主线位置

当前: 4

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

#### Doubled performance is only on the surface; the everyday value is choosing on demand which unit to use

Driving a passenger car at a steady cruise means overcoming only air drag and rolling resistance, and one motor's continuous power is more than enough. So what dual motors really have to answer is not "how much force do two make together" but "can it normally run on one". The summed peak-power figure (Model 3 Long Range AWD, 137kW + 194kW = 331kW, per the China official-site manual) appears only for the few seconds of hard acceleration; publicity pages print them together, which easily makes people forget that the other motor delivers nothing most of the time. On the basis question, be careful: under GB/T 18488-2024 Electric Drive Motor Systems for Electric Vehicles, rated power and peak power are two separately defined and separately tested quantities; the summed 331kW is peak power and cannot be taken as continuous everyday output.

The energy account can be checked against one and the same official table. Tesla's official vehicle-energy support page (WLTP combined cycle, retrieved 2026): Model 3 Long Range RWD 13.6 kWh/100km with a curb mass of 1822kg, Long Range AWD 14.3 kWh/100km with 1899kg — one extra front-axle motor means 0.7 kWh/100km more combined energy (about 5%) and 77kg more mass; on the same basis the Model Y compares as 14.0 against 15.9 kWh/100km (about 14%) and 96kg. Note the basis: these are official whole-vehicle combined-cycle figures, and the difference mixes the second motor's drag, the added vehicle mass and equipment differences — it cannot be split into "how much the motor itself consumes"; carrying the percentage straight across models or cycles is even less valid.

#### Why the auxiliary axle usually uses an induction motor: the saving comes from disengaging cleanly

The logic of the "one PMSM + one induction motor" pairing: a PMSM is efficient and suits the main-drive axle that works in all weather; an induction motor's rotor carries no magnets and suits the auxiliary axle that is "on call anytime, off duty normally". Tesla China's official Model 3 owner's manual states: on the AWD version the rear motor is an AC permanent-magnet synchronous motor and the front motor an AC induction (asynchronous) motor, front 137kW, rear 194kW — on a rear-drive-based car, the PMSM goes to the rear axle and the induction motor to the front. NIO's official site (2025-12-12) in turn shows dual-motor AWD as standard across the range: the ET5 and other models get a 150kW front induction motor + a 210kW rear PMSM, while the previous-generation ET7 had a 180kW front PMSM + a 300kW rear induction motor — the principle of "induction for the auxiliary" is unchanged; which axle it sits on follows the main-drive layout.

Why insist on an induction motor for the auxiliary axle? The key lies in "when it is not delivering". Once an induction motor is de-energised, its rotor field disappears with it, leaving almost only iron loss and mechanical loss as drag — far less than a synchronous motor that carries magnets; the saving comes from being able to disengage cleanly, not from higher efficiency of its own — an induction motor's efficiency ceiling is in fact one notch lower than a PMSM's (mechanism in [[induction-motor]]). Add the three items of a magnet-free rotor, no fear of high temperature and lower cost, and the auxiliary-axle portrait is complete: normally the smallest burden, and instantly ready when needed.

The disengagement itself has a failure mode too: if the auxiliary axle's de-energising or clutch release does not fully happen, the car still drives normally, but high-speed cruising consumption creeps up. The symptom is that on the same road at the same speed the AWD version's extra consumption clearly exceeds the official WLTP gap (Model 3 Long Range 13.6 vs 14.3 kWh/100km, about 5%, which already includes the 77kg mass penalty). The field criterion is a coast-down test: on a flat road, coast in neutral from 100km/h to 60km/h; if the distance is more than 10% shorter than the calibrated value or the two-wheel-drive version, and on a lift with a zero-torque command the front-axle motor's three-phase current is not zero (an induction axle should be near 0A), the two together indicate the auxiliary axle never really disengaged. Start with the torque-distribution calibration and fault codes, then check the disengagement actuator and the inverter enable; prevent it by periodically re-checking coast-down drag and zero-torque current (the 10% figure is a field screening threshold, not a standard limit).

#### The trade-off of two PMSMs, and torque distribution in electric AWD

There are also designs that choose PMSMs on both axles (e.g. the BYD Han EV AWD, whose European official specification sheet labels the motor type throughout as permanent-magnet synchronous). Both can deliver efficiently, and the price sits at the other end: a PMSM's field is always present, so when the second one is idle its drag loss will not come down — either fit a disconnect mechanism (a clutch) to decouple it physically, or simply carry that loss. The trade-off is clear: two PMSMs buy the highest efficiency ceiling at all times, the mixed solution buys everyday savings from "the auxiliary axle clocking off cleanly", and each gives ground on structural complexity.

Torque distribution is electric AWD's other unique advantage. With no propshaft and no transfer case, front and rear axle torque is distributed directly by the controller: Nissan's official technical release (2025-11-26) gives the basis — the e-4ORCE system can vary front/rear power continuously between 100:0 and 0:100, completing the torque adjustment within 0.1 second on a slippery road or a steep slope. Mechanical AWD has to transmit power through a propshaft, a transfer case and a multi-plate clutch, so both response speed and freedom of distribution are constrained by mechanical links; in low-friction and off-road scenarios, the speed of "an electrical signal straight to the motor" translates directly into precision of traction control. As for how much goes to each end and when it intervenes, the arbiter is the vehicle control unit (see [[vcu]]).

### 使用场景

**什么时候用**

- When reading a dual-motor model's spec sheet, split it open first and see "what motor each axle has" — the pairing decides its everyday energy character

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Front-axle motor</span><span class="mk-tag blue">induction · auxiliary</span></div><div class="mk-row between"><span>Rear-axle motor</span><span class="mk-tag green">PMSM · main drive</span></div></div>
```

- Before comparing an AWD version's energy use with a two-wheel-drive one, ask the basis: which cycle, how much mass difference, which year it was measured

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Same model, 2WD vs AWD</span><span class="mk-tag blue">state WLTP / CLTC</span></div><div class="mk-row between"><span class="mk-tag gray">Then the mass gap</span><span class="mk-tag orange">then the energy gap</span></div></div>
```

**什么时候不用**

- Don't take "dual motor" as a synonym for "quick acceleration": peak power is the momentary value of the two added together, not the everyday state

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">dual motor = 331kW</span><span>momentary peak, hard acceleration</span></div><div class="mk-row between"><span class="mk-tag gray">daily cruising</span><span class="mk-tag gray">one motor is enough</span></div></div>
```

- Don't conclude straight from "AWD uses X percent more energy than 2WD": a comparison that states neither the cycle nor the added mass cannot be used as it stands

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">"AWD uses 14% more"</span><span>said without a cycle</span></div><div class="mk-row between"><span class="mk-tag gray">ask the basis first</span><span class="mk-tag gray">WLTP or CLTC</span></div></div>
```

### 容易混淆

- vs **Mechanical AWD**：mechanical AWD sends power to the other axle through a propshaft and then distributes it via a transfer case, differential and multi-plate clutch — heavy in structure, with response constrained by mechanical links; electric AWD has one motor on each axle and distributes torque directly through the controller, with no mechanical link in between. Both deliver four-wheel drive, but the power-transfer path is a completely different story.
- vs **Hybrid / EREV AWD**：on a PHEV or EREV, "AWD" usually means the engine and a motor each look after one axle (or one motor generates electricity full-time), so the two axles draw on different sources of power; in a BEV dual-motor AWD the two motors eat from the same battery and are arbitrated by the same controller. Both are called AWD, but the energy flows inside are different.
- vs **Four-motor**：four motors push drive down to each wheel (or each half-shaft), enabling independent left/right torque control and even turning on the spot; dual motors can only split two ways, front axle / rear axle. The extra motors do not buy total power — they buy freedom of distribution.

### 选择题

Why do many dual-motor AWD models choose an AC induction motor for the auxiliary axle rather than a second PMSM?

- A. An induction motor is more efficient than a PMSM, so it saves energy in daily cruising
- B. Once an induction motor is de-energised its rotor field disappears with it, so the auxiliary axle can disengage cleanly and drags far less than a motor carrying magnets
- C. An induction motor needs no inverter or controller, saving the cost of one set of power electronics

答案: B

解析: An induction motor's efficiency ceiling is in fact one notch lower than a PMSM's — slip brings rotor copper loss, so A points the wrong way; an induction motor equally needs an inverter and a controller to drive it, so C does not hold. The auxiliary axle delivers nothing most of the time, and the selection hinges on "little drag when not delivering": once disconnected the rotor field vanishes and the residual loss is mainly iron loss and mechanical loss. The saving lies in disengaging cleanly, not in being more efficient while it works.

### 告诉 AI

When explaining a particular dual-motor AWD model, list the front-axle and rear-axle motor types separately (PMSM or induction), their respective peak power and whether there is a disconnect mechanism — do not wave it away with "dual motor"; when comparing that model's AWD and two-wheel-drive versions' energy use, state the test cycle (WLTP or CLTC), the curb-mass difference and the year of the data source, and do not attribute the energy difference directly to the motor itself; when citing a controller's torque-distribution response speed, say whether it is the maker's official wording or a media relay. Where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[temp-window]] —— next stop: at full dual-motor output, heat becomes the first constraint
- [[vcu]] —— look back: who arbitrates the torque split between the front and rear axles

### 来源

- Tesla China official Model 3 owner's manual, "Subsystems" page (on the AWD version the rear motor is an AC permanent-magnet synchronous motor and the front motor an AC induction motor; 3D3 front motor 137kW, 3D7 rear motor 194kW; retrieved 2026)：https://www.tesla.cn/ownersmanual/model3/zh_cn/GUID-E414862C-CFA1-4A0B-9548-BE21C32CAA58.html
- Tesla official "vehicle energy consumption" support page (WLTP combined cycle: Model 3 Long Range RWD 13.6 kWh/100km, 1822kg, Long Range AWD 14.3 kWh/100km, 1899kg; Model Y on the same basis 14.0 against 15.9; retrieved 2026)：https://www.tesla.com/en_qa/support/power-consumption
- NIO official site, "NIO twelve full-stack technologies · E-Drive and High-Voltage System" (2025-12-12; dual-motor AWD standard across the range; ET5/ES6 and others with a 150kW front induction motor and a 210kW rear PMSM, ET7/ES7 with a 180kW front PMSM and a 300kW rear induction motor)：https://www.nio.cn/smart-technology/20251212002
- Nissan official newsroom e-4ORCE technical release (2025-11-26; the front and rear motors can split power between 100:0 and 0:100, delivering the right torque within 0.1 second on a slippery road)：https://asean.nissannews.com/en/releases/e-4orce-master-every-road-with-precision-and-power-from-nissan
- BYD Han EV European official specification sheet (2024-02 edition; drive type AWD, motor type labelled as permanent-magnet synchronous motor, combined peak power 380kW)：https://www.byd.com/material/byd-site/eu/pdfs/han/HAN-0224-BPS-EN-V5-web.pdf
- GB/T 18488-2024 Electric Drive Motor Systems for Electric Vehicles (definitions, test methods and performance requirements for rated and peak power of drive-motor systems)
