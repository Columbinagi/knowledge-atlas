## 040. Vehicle Mass

- id: `vehicle-mass`
- 分类: `c8`

### 你可能会说

> "This car is over two tonnes" — but was that the empty weight or the loaded ceiling? And why does the same car carry three different numbers on the specification sheet, the registration document and a weight-limit sign?

### 是什么

Vehicle mass is a set of bases for describing "how heavy a car is" rather than a single number: the curb mass is the empty car's own weight (all fluids and onboard tools included, people and cargo excluded), the maximum authorized total mass is the designed loaded ceiling, and the difference between the two is the payload — one car keeps all three accounts at once, so before saying "how heavy", first ask which account is meant.

### 详解

- The three bases each have their own job: the curb mass looks after the vehicle itself — energy consumption, acceleration and braking, all metrics tied directly to unladen weight, start from it; the total mass governs loading and access — overload findings, weight-limited sites, and some licence and tax rules read it; the payload governs the actual allowance, that is, "how much more can still go in".
- A BEV's traction battery is part of the vehicle's own equipment and counts in full toward the curb mass. The few hundred kilograms separating a same-class BEV from an ICE car come mainly from here, not from "something extra carried on board".
- The authoritative basis sits in the standards: terms and codes follow GB/T 3730.2 "Road vehicles — Masses — Vocabulary and codes", the limits for the maximum authorized total mass are checked against GB 1589 "Limits of dimensions, axle load and masses for motor vehicles, trailers and combination vehicles", and the curb mass declared in the type-approval announcement and on the factory certificate is likewise measured under the equipment and filling conditions GB/T 3730.2 lays down.
- This "which mass is meant" question spills over into component metrics as well: whether motor power density takes complete-machine mass or motor body mass as its denominator changes the value by an order of magnitude (see [[motor-evaluation]]) — vehicle mass and component mass are the same kind of definitional question.

### 先知道

- Vehicle Composition（见 [[vehicle-systems]]）
- Vehicle Platform（见 [[car-platform]]）
- Traction Battery（见 [[battery-system]]）
- What axle load and tyre load capacity mean

### 别名

curb mass、maximum authorized total mass、payload、vehicle weight

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: two blocks on the left are the curb mass (the empty car, battery included) and the payload (what it can still carry); an arrow from each runs into the maximum authorized total mass on the right, the fully loaded ceiling, showing that total mass = curb mass + payload; block sizes show the hierarchy only, not the values."><defs><marker id="mk-vehicle-mass-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-vehicle-mass-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-vehicle-mass-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-vehicle-mass-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-vehicle-mass-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-vehicle-mass-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M16 44 H164 V92 H16 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="90" y="66" text-anchor="middle" fill="var(--text-2)">Curb mass</text><text x="90" y="84" font-size="12" text-anchor="middle" fill="var(--text-3)">empty car</text><path d="M16 124 H164 V172 H16 Z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="90" y="146" text-anchor="middle" fill="var(--text-2)">Payload</text><text x="90" y="164" font-size="12" text-anchor="middle" fill="var(--text-3)">what it can carry</text><path d="M236 76 H384 V144 H236 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="310" y="104" text-anchor="middle" fill="var(--brand)">Max. total mass</text><text x="310" y="122" font-size="12" text-anchor="middle" fill="var(--text-3)">authorized ceiling</text><line x1="166" y1="70" x2="232" y2="98" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-mass-b)"/><line x1="166" y1="150" x2="232" y2="122" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-vehicle-mass-b)"/></g></svg>
```

### 一句话

One car keeps three weight accounts at once: the curb mass is the empty car's own weight, the maximum authorized total mass is the loaded ceiling, and the difference between them is how much it can still carry — before saying "how heavy this car is", ask which account is meant.

### 演示注解


Figure note: Flow view — curb mass plus payload gives the maximum authorized total mass.

Schematic: the three blocks are an illustration, not to scale; the figure only shows how two accounts add up to the third, not how the load is distributed. The old figure's vehicle outline and the battery strip under the floor are dropped: the traction battery counts in full in the curb mass, and it is the main source of the few hundred kilograms between a BEV and a petrol car of the same class. The exact equipment and filling state behind the curb mass (whether a spare wheel, onboard tools and so on are included) follows the maker's specification and the vehicle's documents.

### 主线位置

当前: 4

标题: Where this term sits in the "Vehicle & Platform" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Vehicle Composition —— what big systems a car breaks into
2. Powertrain Types —— how BEV, PHEV and EREV differ
3. Platform & Chassis —— one base, many models
4. Segments & Attributes —— size classes, drag and mass
5. Development Process —— from kickoff to mass production
6. Body & Manufacturing —— body structure to giga casting
7. Vehicle Safety —— safety framework to crash testing

### 正文分点

#### Three "weights" that are not the same thing

To say how heavy a car is, first settle which account is meant. The curb mass is the mass of the vehicle in the equipment and filling state specified by the maker, without occupants or cargo — all fluids, onboard tools and the spare wheel included; a BEV's traction battery is part of the vehicle's own equipment and counts as well. The maximum authorized total mass is the ceiling the car may reach when fully loaded, the figure that the curb mass plus occupants, luggage or cargo must not exceed; the maker certifies it against axle loads and tyre load capacity, and GB 1589 separately sets the limits each vehicle type may not exceed. Subtract the two and what remains is the payload — "how much more can still go in".

One sentence each fixes the division of labor. The curb mass looks after the vehicle itself: energy consumption, acceleration and braking, every metric tied directly to unladen weight, starts from it. The total mass looks after loading and access: overload findings, weight-limited sites, and some licence and tax rules read it. The payload looks after the actual allowance. Nor does this "which mass is meant" question stop at the whole vehicle: the vehicle and vessel tax is levied on trucks by curb mass, and states explicitly that the curb mass is the figure recorded in the registration certificate or the driving licence; whether motor power density divides by complete-machine mass or by motor body mass likewise changes the value by an order of magnitude (see [[motor-evaluation]]). So for any mass figure you read, confirm which account it belongs to before comparing anything.

#### Why electric cars are heavy: mostly that battery

A tank of petrol weighs about 45 kilograms and carries an ICE car some five hundred kilometres; for a BEV to reach a similar range, the pack usually weighs 500 to 650 kilograms, and long-range versions approach 800 kilograms (China Newsweek, 2026-07-17). That mass counts in full toward the curb mass, so the weight saved by "dropping the engine and the gearbox" falls far short of what the battery adds back. Liang Dongming, deputy secretary-general of the China Society of Automotive Engineers, gives a plainer statistic: taking the arithmetic mean of new-car specifications, the average domestic new energy vehicle in 2025 weighed 2,076 kilograms, 338 kilograms more than the 1,738 kilograms of ICE vehicles; on the same basis, BEVs and PHEVs averaged close to 2,000 kilograms, while EREVs averaged 2,300 kilograms (CCTV.com interview, 2026-06-16).

Those 338 kilograms break into three sources: a larger battery chasing range, adding more than 250 kilograms per car; EREVs and PHEVs carrying both a large battery and an engine-plus-gearbox set, adding another 150 kilograms or more; and a larger body, adding 100 kilograms or more. So the gap widens with class — in C/D-segment SUVs a new energy model weighs more than 600 kilograms above an ICE car of the same class; conversely, A00 mini cars are the only class that got lighter after electrification. Taken together, the average curb mass of domestic passenger cars also rose from 1,491 kilograms in 2020 to 2,005 kilograms in 2025 (MIIT data, output-weighted basis, same source). Note that the two sets rest on different bases — one is the arithmetic mean of new-car specifications, the other is weighted by output — so the figures cannot be mixed and compared directly.

#### What the extra weight does: a chain of effects, but not "heavier is safer"

Mass is the common denominator of longitudinal dynamics. The heavier the car, the more drive energy the same driving profile demands — electricity and energy consumption rise, and range shrinks on the same charge; under braking, kinetic energy is proportional to mass, so with the same braking system a heavier car takes longer to stop and carries a higher thermal load; tyre and brake-pad wear, and the response of steering and lane changes, all move the wrong way with mass as well. The industry also keeps citing a more macro account: road damage scales with vehicle weight to the fourth power, so a 20% heavier vehicle does about 2.07 times the damage (the public calculation basis of NIO's William Li, reported by industry media — an executive estimate rather than statistical data), which is where debates such as "should vehicle weight be priced separately" come from.

But weight does not simply equal unsafe, nor simply equal uneconomical. A BEV's battery lies flat under the floor, putting the centre of gravity lower than a same-size ICE car and leaving more margin against body roll — a genuine advantage; a larger body usually comes with structural reinforcement too, and crash performance depends on the specific structural design. What holds up is this: compared with "lighter", "heavier" brings no necessary safety benefit — Han Zhiyu of Tongji University names "vehicle weight = solid and safe" outright as a one-sided belief. "Light" is not free either: on the industry basis Li Bin gives, every kilogram saved adds about 1,000 yuan to the average cost (an executive estimate, same source) — lightweighting is bought back with materials, processes and cost.

### 使用场景

**什么时候用**

- When reading a specification sheet or comparing two cars, first confirm whether "vehicle weight" means the curb mass or the total mass

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Curb mass</span><span class="mk-tag blue">empty weight</span></div><div class="mk-row between"><span>Total mass</span><span class="mk-tag gray">loaded ceiling</span></div></div>
```

- To judge whether it can enter a given setting — a weight-limited garage, a load-limited road, a vehicle needing a higher licence class — read the total mass and the vehicle type on the driving licence

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Registration · total mass</span><span class="mk-line" style="width:64%"></span></div><div class="mk-row"><span>Registration · vehicle type</span><span class="mk-line" style="width:44%"></span></div><div class="mk-row"><span>Rated payload</span><span class="mk-line" style="width:30%"></span></div></div>
```

**什么时候不用**

- Treating "heavier is safer" as a conclusion: extra weight means extra inertia, and safety depends on structure and restraint systems

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"A heavier car"</span><span class="mk-tag gray">more inertia</span></div><div class="mk-row between"><span>"So it is safer"</span><span class="mk-tag red">does not follow</span></div></div>
```

- Using the curb mass to work out how much cargo fits: that is the payload's job, and trucks also go by the rated payload endorsed on the driving licence

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Curb mass</span><span>only says how heavy the empty car is</span></div><div class="mk-row between"><span>How much it can carry</span><span class="mk-tag orange">total mass minus curb mass</span></div></div>
```

### 容易混淆

- vs **Maximum authorized total mass**：the two differ by a single word, one saying how heavy the empty car is and the other the loaded ceiling. To judge "how much it can carry", use the total mass; to judge "how heavy the car itself is", use the curb mass. When the specification sheet does not state the basis, first see whether the figure starts with a 1 or a 2 in tonnes.
- vs **Payload**：the payload is the difference between the total mass and the curb mass, not a vehicle parameter measured on its own. On passenger cars it roughly corresponds to "occupants plus load"; on trucks it is endorsed on the driving licence as the rated payload. The two cannot be swapped, nor can the curb mass be used to back-calculate one.
- vs **"Heavier is safer"**：what weight brings is inertia — braking distance, energy consumption, tyre and brake wear all move the wrong way. A BEV's low centre of gravity is an advantage, but that advantage comes from laying the battery flat, not from "weight" itself. Safety is set by structure, restraint systems and electronic stability functions; the number on the scale cannot decide it.

### 选择题

A battery-electric SUV has a curb mass of 2.1 t and a maximum authorized total mass of 2.62 t. From these two figures alone, how much more can it carry?

- A. 2.1 t — the curb mass is its own weight
- B. 0.52 t — the total mass minus the curb mass, which is its payload
- C. 2.62 t — going by the larger figure is the safest

答案: B

解析: Payload = maximum authorized total mass − curb mass. The curb mass only says how heavy the empty car is (all fluids and onboard tools included, people and cargo excluded), while the total mass is the loaded ceiling; only their difference is the allowance for occupants, luggage or cargo. On passenger cars that allowance is usually given by the maker in terms of seat count and luggage, while trucks have it endorsed on the driving licence as the rated payload; if a trailer is to be towed, there is a separate gross combination mass figure.

### 告诉 AI

When explaining a car's "weight", first state which basis is meant: the curb mass (empty car plus all fluids, people and cargo excluded), the maximum authorized total mass (the loaded ceiling), or the payload that is their difference; for figures tied to a specific model, note the source and the date, and say whether the curb mass or the total mass was given. Whenever citing "how much heavier a new energy vehicle is than an ICE car", set out the statistical basis (arithmetic mean of new-car specifications or output-weighted), the year and the source; write "not disclosed" where nothing is found rather than filling the gap with an industry average, and do not compare figures on different bases side by side.

### 接下来学什么

- [[vehicle-development]] —— next stop: how a car goes from kickoff to mass production, and at which step these mass targets get fixed
- [[motor-evaluation]] —— related: the "denominator basis" question for mass exists in motor power density too

### 来源

- GB/T 3730.2—1996 "Road vehicles — Masses — Vocabulary and codes" (identical to ISO 1176:1990), original text: the definitions and codes of curb mass and other terms, and the equipment and filling conditions under which the curb mass declared for type approval is measured (national standard)：http://www.j-blue.cn/jianlan/upload/1/editor/1594605226407.pdf
- GB 1589—2016 "Limits of dimensions, axle load and masses for motor vehicles, trailers and combination vehicles" (issued and effective 2016-07-26; the consultation draft of its fourth revision was completed in March 2026): the maximum authorized total mass must not exceed the sum of the maximum authorized axle loads, nor the limits set in the standard (full text of the national standard)：https://www.miit.gov.cn/n1146285/n1146352/n3054355/n3057585/n3057592/c5173956/part/5176262.pdf
- Interview with Liang Dongming, deputy secretary-general of the China Society of Automotive Engineers: average mass of new energy vehicles versus ICE vehicles, the three factors behind the added weight, and how the gap differs by class (CCTV.com, 2026-06-16; the comparison uses the arithmetic mean of new-car specifications, with MIIT output-weighted data also cited)：https://auto.cctv.cn/2026/06/16/ARTIaFcfz1MLAZjUU8QqAAdr260616.shtml
- The order of magnitude of the battery behind the "weight gain" of new energy vehicles, the road-damage relation, the "heavier is safer" misconception, and "about 1,000 yuan of extra cost per kilogram of weight saved" (China Newsweek, 2026-07-17; the calculated figures are executive estimates, not statistical data)：https://www.inewsweek.cn/observe/2026-07-17/31150.shtml
- Q&A on adjusting the vehicle and vessel tax incentives for energy-saving and new energy vehicles: among commercial vehicles, trucks are taxed by curb mass, and the curb mass is the figure recorded in the registration certificate or the driving licence (Ministry of Finance, State Taxation Administration, MIIT, 2026-07-03)：https://www.gov.cn/zhengce/202607/content_7074227.htm
