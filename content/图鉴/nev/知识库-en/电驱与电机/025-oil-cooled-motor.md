## 025. Oil-cooled Motor

- id: `oil-cooled-motor`
- 分类: `c2`

### 你可能会说

> Everyone says oil-cooled motors are good — where exactly do they beat water cooling?

### 是什么

An oil-cooled motor sprays non-conductive insulating coolant oil directly onto the end windings (the section of coil that sticks out of the iron core — the hottest spot of the motor) and the rotor — moving the cooling point from the housing to the heat source itself, so the same electromagnetic design can sustain continuous power for longer.

### 详解

- Water cooling works by "taking heat through the housing": heat must first cross the insulation, then the core, before reaching the water jacket. The end winding, however, sits in the innermost layer of the assembly and is exactly where heat concentrates and where it is hardest to reach — that is the physical ceiling of water cooling.
- Oil does not conduct electricity, so it can touch live windings and a fast-spinning rotor directly. Sprayed onto the ends, the thermal path shortens from "crossing several layers" to "surface contact", and the temperature difference opens up immediately; the common industry figure is roughly a 30% improvement in heat transfer, though test conditions vary by source, so treat it as an order of magnitude.
- Be clear about what it changes: peak power is set by the electromagnetic design and by how much current the inverter can supply, and oil cooling barely moves the peak. What it changes is how long that peak can be held, and how high continuous power can be pushed at the same volume.

### 先知道

- PMSM（见 [[pmsm]]）
- Motor losses and temperature rise (copper loss / iron loss)

### 别名

oil-cooled e-drive、oil-spray cooled motor

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the pump feeds coolant oil through a gallery on the outside of the housing to nozzles at both ends of the stator; the oil sprays the end windings and rotor, picks up heat, returns through a heat exchanger to the tank, and is pumped round again in a closed loop."><defs><marker id="mk-025-oil-cooled-motor-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-025-oil-cooled-motor-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-025-oil-cooled-motor-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-025-oil-cooled-motor-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-025-oil-cooled-motor-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-025-oil-cooled-motor-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="20" y="42" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="66.55" text-anchor="middle" fill="var(--text-2)">Pump</text><rect x="140" y="42" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="188" y="66.55" text-anchor="middle" fill="var(--text-2)">Nozzle</text><rect x="260" y="42" width="120" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="320" y="66.55" text-anchor="middle" fill="var(--orange)">End winding / rotor</text><rect x="260" y="148" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="308" y="172.55" text-anchor="middle" fill="var(--text-2)">Heat exchanger</text><rect x="20" y="148" width="96" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="172.55" text-anchor="middle" fill="var(--text-2)">Tank</text><line x1="116" y1="62" x2="140" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="236" y1="62" x2="260" y2="62" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="320" y1="82" x2="320" y2="148" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-025-oil-cooled-motor-b)"/><line x1="260" y1="168" x2="116" y2="168" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#mk-025-oil-cooled-motor-t3)"/><line x1="68" y1="148" x2="68" y2="82" stroke="var(--text-3)" stroke-width="1.4" stroke-dasharray="5 4" marker-end="url(#mk-025-oil-cooled-motor-t3)"/></g></svg>
<style>.card-demo .t4-extra{display:none}</style>
<svg class="t4-extra" viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Section view: four motor longitudinal sections in the same drawing style — stator oil injection (nozzles aim straight at the end windings), rotor oil slinging (oil enters from the shaft centre and is flung by centrifugal force to the rotor rim), oil bath (the whole stator sits in oil with an oil-surface line), combined (several of these stacked); blue arrows and dots are the oil path and droplets, orange is the end windings, hatching direction distinguishes stator from rotor with a thick line as the boundary."><defs><pattern id="t4-oil-cooled-motor-ha" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,5 L5,0" stroke="var(--text-3)" stroke-width="1"/></pattern><pattern id="t4-oil-cooled-motor-hb" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,0 L5,5" stroke="var(--text-2)" stroke-width="1"/></pattern><marker id="t4-oil-cooled-motor-b" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="6" refX="5.5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><g id="t4-oil-cooled-motor-case"><rect x="12" y="32" width="176" height="70" rx="4" fill="var(--gray-4)" stroke="var(--border)" stroke-width="0.8"/><rect x="14" y="34" width="172" height="66" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="0.8"/></g><g id="t4-oil-cooled-motor-parts"><rect x="44" y="44" width="112" height="14" fill="var(--surface)"/><rect x="44" y="44" width="112" height="14" fill="url(#t4-oil-cooled-motor-ha)" stroke="var(--text-3)" stroke-width="0.8"/><rect x="44" y="78" width="112" height="14" fill="var(--surface)"/><rect x="44" y="78" width="112" height="14" fill="url(#t4-oil-cooled-motor-ha)" stroke="var(--text-3)" stroke-width="0.8"/><rect x="44" y="58" width="112" height="20" fill="var(--surface)"/><rect x="44" y="58" width="112" height="20" fill="url(#t4-oil-cooled-motor-hb)" stroke="var(--text)" stroke-width="1.6"/><rect x="6" y="65" width="188" height="6" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><path d="M44,45 C36,45 32,48 32,51 C32,54 36,57 44,57 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M156,45 C164,45 168,48 168,51 C168,54 164,57 156,57 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M44,79 C36,79 32,82 32,85 C32,88 36,91 44,91 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/><path d="M156,79 C164,79 168,82 168,85 C168,88 164,91 156,91 Z" fill="var(--orange-light)" stroke="var(--orange)" stroke-width="1.2"/></g><g id="t4-oil-cooled-motor-spray"><path d="M22,34 L30,34 L28,40 L24,40 Z" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><path d="M170,34 L178,34 L176,40 L172,40 Z" fill="var(--gray-4)" stroke="var(--text-3)" stroke-width="0.8"/><line x1="26" y1="40" x2="36" y2="47" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="174" y1="40" x2="164" y2="47" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><circle cx="31" cy="44" r="1.3" fill="var(--brand)"/><circle cx="38" cy="43.5" r="1.3" fill="var(--brand)"/><circle cx="33" cy="62" r="1.3" fill="var(--brand)"/><circle cx="169" cy="44" r="1.3" fill="var(--brand)"/><circle cx="162" cy="43.5" r="1.3" fill="var(--brand)"/><circle cx="167" cy="62" r="1.3" fill="var(--brand)"/></g><g id="t4-oil-cooled-motor-fling"><line x1="7" y1="68" x2="74" y2="68" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="84" y1="68" x2="84" y2="59.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="84" y1="68" x2="84" y2="76.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="124" y1="68" x2="124" y2="59.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><line x1="124" y1="68" x2="124" y2="76.5" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#t4-oil-cooled-motor-b)"/><circle cx="43" cy="61" r="1.3" fill="var(--brand)"/><circle cx="43" cy="75" r="1.3" fill="var(--brand)"/><circle cx="157" cy="61" r="1.3" fill="var(--brand)"/><circle cx="157" cy="75" r="1.3" fill="var(--brand)"/></g></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="6" x2="200" y2="219" stroke="var(--border)" stroke-width="0.8"/><line x1="6" y1="112" x2="394" y2="112" stroke="var(--border)" stroke-width="0.8"/><text x="100" y="17" text-anchor="middle" fill="var(--text)">Stator oil injection</text><text x="300" y="17" text-anchor="middle" fill="var(--text)">Rotor oil slinging</text><text x="100" y="129" text-anchor="middle" fill="var(--text)">Oil bath</text><text x="300" y="129" text-anchor="middle" fill="var(--text)">Combined</text><use href="#t4-oil-cooled-motor-case"/><use href="#t4-oil-cooled-motor-parts"/><use href="#t4-oil-cooled-motor-spray"/><use href="#t4-oil-cooled-motor-case" x="200"/><use href="#t4-oil-cooled-motor-parts" x="200"/><use href="#t4-oil-cooled-motor-fling" x="200"/><use href="#t4-oil-cooled-motor-case" y="112"/><rect x="14.5" y="151" width="171" height="60.5" rx="2" fill="var(--brand-light)"/><line x1="15" y1="151" x2="185" y2="151" stroke="var(--brand)" stroke-width="1.2"/><path d="M16,151 L21,151 L18.5,147.5 Z" fill="var(--brand)"/><use href="#t4-oil-cooled-motor-parts" y="112"/><use href="#t4-oil-cooled-motor-case" x="200" y="112"/><use href="#t4-oil-cooled-motor-parts" x="200" y="112"/><use href="#t4-oil-cooled-motor-spray" x="200" y="112"/><use href="#t4-oil-cooled-motor-fling" x="200" y="112"/></g></svg>
```

### 一句话

The bottleneck of water cooling is that it "cannot reach" — the end winding, where the heat is worst, is buried in the innermost layer of the assembly; oil cooling delivers the medium right to the ends, and only then is continuous power worth discussing.

### 演示注解


Figure note: Flow view — the pump sprays oil onto the end windings, and the heat leaves through the heat exchanger.

Schematic: oil routing and nozzle positions are simplified. Real designs include stator oil injection, rotor oil slinging, oil bath and combined arrangements; the one shown is merely the most common.

Labels dropped from the old figure are recorded here: blue marks the oil path and orange the end windings (the hottest spot); oil is fed from a gallery on the outside of the housing to nozzles at both ends of the stator, and the dashed segment at the bottom is the return path. This figure completes the loop — pump, spray, heat pick-up, exchanger, tank, and back to the pump; the exchanger and tank are shown schematically, because in a real vehicle the oil circuit is also tied into vehicle thermal management, and pump power plus oil-temperature control eat part of the gain.

How to read it: the figure answers one question only — how the oil carries heat away. Heat is picked up locally at the end windings and rotor, then handed to an external cooling circuit in the exchanger, which is why the same electromagnetic design can hold a higher continuous power; peak power is not changed by the oil.

Figure note: Section view — a four-cell longitudinal comparison of the motor for the four oil-cooling routes; blue marks the oil path and droplets.

Schematic: the four cells share one drawing style; axial length, stator and rotor thickness, nozzle and oil-surface positions are not to scale; hatching direction distinguishes stator from rotor ("/" vs "\"), with a thick line as the boundary; for each route's points and trade-offs see the body section "How the oil reaches the hot spot".

### 主线位置

当前: 3

标题: Where this term sits in the "E-Drive & Motors" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. E-Drive Assembly —— a whole assembly, not just a motor
2. Motor Hardware —— why PMSM dominates
3. Windings & Cooling —— hairpin and oil cooling: pushing power density up
4. Other Tech Routes —— induction motors and axial flux
5. Controller & Power Devices —— how DC becomes three-phase AC
6. Transmission —— reducing speed, raising torque, down to the wheels
7. Evaluation —— efficiency maps and metrics

### 正文分点

#### Peak is electromagnetic, continuous is thermal

The "peak power" in marketing copy usually comes without a duration. Motor ratings are in fact supposed to state a time: GB/T 755-2025 (Rotating Electrical Machines — Rating and Performance) classifies ratings by duty types S1–S10 (continuous, short-time, intermittent periodic and so on), and the same machine carries different power figures under different duties; a single peak number in a car brochure simply omits the duty. The peak depends on electromagnetic loading and on the current the inverter can deliver, and over a short burst anything can reach it; what really shapes the experience is how long it can be held — during a continuous climb, a high-speed cruise or repeated hard acceleration, once the winding temperature touches the permitted insulation limit the controller starts limiting power immediately.

So two figures measure cooling capability: how long the peak can be held, and continuous power as a percentage of peak. Air- and water-cooled designs usually have a noticeably lower continuous-to-peak ratio, while oil-cooled designs push that ratio much higher — which is why high-performance e-drives have broadly moved to oil cooling.

Both figures need to be aligned with the standard basis: temperature rise and safety assessment at drive-motor-system level fall under GB/T 18488-2024 (Electric Drive Motor Systems for Electric Vehicles), which has graded requirements for temperature rise and other items — the exact limits are as stated in the standard itself. When quoting continuous power, always give the ambient temperature, the coolant temperature and the test duration; with one of the three missing the number is not comparable.

This also explains its pairing with hairpin windings: hairpin fills the slot with copper, raising copper loss density and concentrating the heat, which makes water cooling struggle more; oil cooling takes over, and only then can both benefits be realised at once.

#### How the oil reaches the hot spot

There are four mainstream routes (four-cell longitudinal comparison, "section view" at the top): stator oil injection — nozzles aim straight at the end windings, the simplest structure with the quickest effect; rotor oil slinging — oil enters the rotor from the shaft centre and is flung outward by centrifugal force, carrying away the rotor's own heat; oil bath — the whole stator sits in oil, the most even heat transfer but with high churning loss and high oil volume; combined — several of these stacked, a common choice for sustained high-power designs.

What they share is bypassing the "through the housing" layer. The real engineering effort is not whether to spray but where to spray, how much, how the oil returns and how its temperature is controlled — the oil circuit hangs off both the e-drive and the vehicle thermal management system, and pump power draw and oil-temperature strategy eat directly into the benefit.

The costs should be stated plainly: the pump itself consumes power; the oil circuit adds sealing and contamination risk; coupling the cooling oil with reducer oil and the battery cooling loop complicates thermal management; and oil oxidation and cleanliness at sustained high temperature are a new maintenance topic.

Failure and field criteria: a blocked oil passage, a misaligned nozzle or a degraded pump all show up the same way — one spot heats first. Under the same operating condition, if one phase or one side of the end winding stays persistently hotter than the rest (a common field alarm basis is a difference of 10 K or more), or the pump outlet pressure falls below its design value and the return oil temperature rises abnormally, the order of work is to check the strainer and the nozzle alignment first, then the pump flow — not to retune the controller power-limit curve. Left alone, the result is early local insulation ageing and carbonised enamel at the ends, finally showing up as a turn-to-turn short or a ground breakdown.

#### How cooling evolved all the way to oil spray

Industrial motors mark their cooling method on the nameplate with an IC code: IC411 is self-ventilated (a fan on the shaft blowing over the housing), IC416 is forced ventilation, and only above that come water and oil cooling. The logic is "buy cooling to suit the duty" — running at rated conditions year-round, air cooling suffices, so there is no need to add water.

Automotive motors have no such luxury: speed and load swing across the whole range, they must endure repeated overloads within very short windows, and both ambient temperature and installation space are constrained. Cooling is thus pushed from "blowing over the housing" to "running water channels" and then to "spraying onto the winding", each step shortening the path from heat source to coolant.

Pushed to its limit, this line ends in immersion cooling: the whole stator sits in insulating coolant, removing the contact thermal resistance between the channels and the cooling fins. As of 2026 it has only just entered volume application in some high-end models, with cost and the maintenance system still the barriers.

### 使用场景

**什么时候用**

- When looking at cooling capability, ask how long the peak power can be held and what share of it continuous power represents

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag orange">Peak 250 kW</span><span class="mk-tag green">holdable for ~10 min</span></div><div class="mk-row"><span class="mk-line" style="width:82%"></span></div><div class="mk-row between"><span>Continuous share of peak</span><span class="mk-tag green">clearly above water cooling</span></div></div>
```

- For 200 kW-plus or high-speed designs, put cooling method on the must-check list

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Power class</span><span class="mk-tag blue">200 kW+</span></div><div class="mk-row between"><span>Cooling</span><span class="mk-tag green">oil cooling</span></div></div>
```

**什么时候不用**

- Comparing only peak power without asking about duration

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-alert">⚠ both claim 400 kW</div><div class="mk-row between"><span>A: holds 3 min</span><span class="mk-tag red">B: holds 10 min</span></div></div>
```

- Assuming oil cooling rules out overheating: with poor oil routing the hot spot still exceeds limits

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span class="mk-tag gray">Has oil cooling</span><span class="mk-tag red">nozzles badly placed</span></div><div class="mk-alert">⚠ the end winding is still the hot spot</div></div>
```

### 容易混淆

- vs **Liquid Cooling**：a broader basket that includes both water and oil cooling. In casual use "liquid cooling" usually means water cooling; when oil cooling is meant, it is normally stated explicitly.
- vs **Immersion Cooling**：the whole stator sitting in insulating coolant — an extreme form of oil cooling, not the same thing as "spraying a particular location".
- vs **Vehicle Thermal Management**：heat scheduling at vehicle level (coordinating battery, e-drive, cabin and heat pump), one level above motor cooling. The motor's oil circuit is one of its subsystems.

### 选择题

What is the most essential improvement of an oil-cooled motor over a water-cooled one?

- A. It moves the cooling point from the housing to the heat sources such as the end windings, shortening the thermal path
- B. It raises the motor's peak power ceiling
- C. It removes the motor's dependence on a cooling system

答案: A

解析: Peak power is set by the electromagnetic design and the inverter current, and has little to do with the cooling method. What oil cooling changes is the length of the path from heat source to coolant — a shorter path means more power can be sustained within the same permitted temperature rise.

### 告诉 AI

Look up a given e-drive's cooling solution: water or oil; if oil, which route (stator injection / rotor slinging / oil bath / combined); and both peak power and how long that peak can be sustained, with source and publication date. If the manufacturer gives only peak power without a duration, state clearly that this item is missing rather than filling it in with an industry average.

### 接下来学什么

- [[induction-motor]] —— next: switch to another technical route, the induction motor
- [[hairpin-motor]] —— back one stop: why hairpin windings want oil cooling

### 来源

- Global development of motor oil-cooling technology and penetration analysis (2026; third-party figures, penetration expected to pass 38% in 2026)：https://m.inwwin.com.cn/105/view-1210027-1.html
