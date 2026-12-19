## 040. Wiring Harness & Connectors

- id: `wiring-harness`
- 分类: `c21`

### 你可能会说

> "Everyone says a zonal architecture saves harness — but what exactly makes a harness heavy and hard, and why can a robot not install one? Are those few thick orange cables in the car and the thousands of thin wires even the same craft?"

### 是什么

A wiring harness is the whole set of conductors, terminals, connectors, wrapping and fixing parts that ties several hundred power points in a vehicle into circuits: it executes no function of its own, yet it decides whether power and signals can reach every actuator and sensor. Its complexity is defined not by any single function but by how many power points there are and how far they sit from the power source and the controllers — so the more electronics, the longer and heavier it gets, and of everything the architecture evolution described in the earlier cards really saves in materials and process steps, the harness is the main item.

### 详解

- The composition can be stated in one line: conductors (a copper or aluminum conductor plus insulation) carry the current; terminals are crimped onto the wire ends and make the contact; connectors (housing, mounting bracket, seal) make it "plug in, and not plug into the wrong place"; corrugated tubing, tape, clips and brackets keep it from chafing and rattling; a high-voltage harness adds one more layer of shielding. Pull the harness out and every controller in the car is still there — they simply can no longer reach one another.
- It is a craft of crimping plus routing: cutting, stripping, crimping terminals and inserting them into the housing can be automated at high speed, but "laying several hundred flexible conductors out in the shape of the body on a three-dimensional fixture and then wrapping them section by section" is still mainly hand work — the wiring system architecture patent Tesla published in 2019 states the reason plainly: a traditional harness is made of many round conductors and has no rigidity of its own, so fitting it into the body needs a human hand and is a slow process (see [[eea-evolution|E/E architecture evolution]]).
- Four metrics measure it: circuit count, total length, connector count and weight. The four are not independent — raise the circuit count and the wire length, terminal count, connector cavities and wrapping material all rise with it, which is also the most direct physical bill that "one more function" puts on the vehicle.
- The high-voltage and low-voltage sides are two different questions: a high-voltage harness (Class B voltage) is under pressure on insulation, shielding and safety, while a low-voltage harness is under pressure on circuit count and weight. The former is governed by the clauses of a standard, the latter by lightweighting and architecture optimization (for the interlock and power-off strategy see [[hv-safety|high-voltage safety]]).
- Boundaries: this entry covers only the harness itself (its composition, its process, its complexity metrics) and where it sits in the architecture evolution; the power distribution box and protective devices belong to [[power-distribution|power distribution & circuit protection]], and the communication protocols to [[can-bus|CAN bus]] and [[automotive-ethernet|automotive Ethernet]].

### 先知道

- E/E architecture evolution（见 [[eea-evolution]]）
- Domain controller（见 [[domain-controller]]）
- High-voltage safety（见 [[hv-safety]]）
- Low-voltage electrical system（见 [[lv-system]]）

### 别名

vehicle wiring harness, automotive wiring harness, harness assembly, wiring system, high- and low-voltage harness, connectors and harness

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: three trunks — battery, e-drive and controller — each enter the central harness through a connector, and the harness then branches out to lamps and sensors; the lines show routing only, not the real topology."><defs><marker id="mk-b7-040-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-040-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-040-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-040-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-040-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-040-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="12" y="26" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="62" y="44.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Battery (HV)</text><rect x="12" y="96" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="62" y="114.2" font-size="12" text-anchor="middle" fill="var(--text-2)">E-drive (HV)</text><rect x="12" y="166" width="100" height="28" rx="6" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.6"/><text x="62" y="184.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Controller (LV)</text><line x1="114" y1="40" x2="168" y2="40" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-040-o)"/><line x1="114" y1="110" x2="168" y2="110" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-040-o)"/><line x1="114" y1="180" x2="168" y2="180" stroke="var(--green)" stroke-width="1.6" marker-end="url(#mk-b7-040-g)"/><circle cx="176" cy="40" r="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><circle cx="176" cy="110" r="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><circle cx="176" cy="180" r="6" fill="var(--surface)" stroke="var(--green)" stroke-width="1.6"/><rect x="176" y="16" width="56" height="196" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/><text x="204" y="118.55" text-anchor="middle" fill="var(--text-2)">Harness</text><line x1="232" y1="64" x2="308" y2="64" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-040-b)"/><line x1="232" y1="160" x2="308" y2="160" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-040-b)"/><rect x="310" y="50" width="80" height="28" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="350" y="68.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Lamps</text><rect x="310" y="146" width="80" height="28" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="350" y="164.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Sensors</text></g></svg>
```

### 一句话

A wiring harness is the physical ledger of a vehicle's electronics — the circuit count decides how long and how heavy it is, the routing process decides how hard it is to install, and the architecture evolution earns its money precisely by shrinking that ledger.

### 演示注解


Figure note: Flow view — battery, e-drive and controllers merge through connectors into the harness, then branch to loads.

Schematic: the figure shows only the routing flow — battery, e-drive and controllers merge through connectors into the harness and then branch to loads; it does not represent the topology, branch count or interface positions of a real vehicle, and connectors are marked only where the trunks merge, while their real number rises with the circuit count. One harness is built from conductors (copper or aluminium with insulation), terminals (crimped on the conductor ends), housings and seals, and outer wrap (corrugated tubing, the various tapes, clips and brackets); the shielding layer appears only on high-voltage harnesses and some critical-signal harnesses, and an ordinary low-voltage harness usually has none. The number of layers and their proportions in a section do not represent a real structure, and a real harness holds far more conductors than shown. High voltage and low voltage are two different problems: a high-voltage harness demands insulation, shielding, orange outer sheathing and connectors that cannot be opened by hand, while the low-voltage problem is mainly circuit count and weight.

### 主线位置

当前: 2

标题: Where this term sits in the "E/E Architecture" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the architecture changes —— from distributed ECUs to domain controllers, then to central computing and zonal controllers
2. How the car communicates —— CAN, automotive Ethernet, LIN/FlexRay and the wiring harness
3. How safety is assured —— functional safety and cybersecurity
4. How a command travels —— from the pedal request to torque arbitration
5. How power is split —— vehicle power distribution and circuit protection
6. How the car reports faults —— fault codes, diagnostic services and OBD

### 正文分点

#### Why it is hard: the first three steps are machine work, the last two are still a craft

The harness process chain is a six-step line: cut the wire -> strip -> crimp the terminal -> insert into the housing -> route and form on the fixture -> continuity and appearance inspection. The first three (cutting, stripping, crimping) have long been highly automated, and crimping can even run as a high-speed continuous operation; the real bottleneck is the last two — laying several hundred flexible conductors out along the winding path through the body on a three-dimensional fixture, then wrapping them section by section with tape, slipping corrugated tubing over them and clipping the fixing fasteners on. The conductors are flexible, each is a different length, and the route has to dodge structure and moving parts, so this step still depends mainly on human hands.

The wiring system architecture patent Tesla published in 2019 (US20190217794A1) states the problem very directly: a traditional harness is made of many round conductors and has no rigidity of its own, so fitting it into the body requires a human hand and is a slow process; the core of its proposal is therefore not "make the wire better" but a change to a more rigid, flatter form that a robot can grip and lay, together with moving control logic forward into subassemblies such as the doors so that only one action, mating, is left on the final assembly line. The patent itself also admits that under a traditional wiring architecture the total length of wire in one vehicle may run to several miles.

#### Complexity means four metrics rising together, not simply longer wire

Harness complexity is measured by four quantities: circuit count (how many independent circuits there are), total length, connector count and cavities, and weight. The four pull one another along — every added power point adds circuits, conductors, terminals, connector cavities, wrapping material and fixing points, and has to fight for space inside the existing fixtures and routes.

Public figures for the order of magnitude are scattered and have to be read separately. On weight, the order of magnitude on the official site of the harness maker Furukawa Electric Group is about 20–50 kg per vehicle, while the official site of Sumitomo Wiring Systems gives 20–30 kg per vehicle (both are public statements by manufacturers, retrieved in October 2026); their denominators differ (vehicle segment, whether the high-voltage harness and optional equipment are counted), so they are figures under different bases and cannot be compared directly. On length, the figure given by Tesla's CEO in July 2019 was about 3 km for Model S and about 1.5 km for Model 3, together with a target of 100 m for the next-generation platform; third-party market research houses (as of 2026) give about 1.5–2.5 km for an ICE passenger car and about 3–4 km for a battery-electric passenger car, corresponding to roughly 1,500–2,000 circuits and 2,500–3,500 circuits, with about 200–280 connector modules (compact and mid-size passenger cars) and 350–450 modules (premium cars and electric vehicles). These numbers come from different bases and different sources and can only serve as an order-of-magnitude reference; no unified official figure from the vehicle manufacturers has been disclosed.

The cost side is the same: a peer-reviewed architecture review notes that the production and integration of ECUs and harnesses is already among the most expensive items of the whole vehicle, second only to the powertrain and chassis systems; as for widely repeated statements such as "the harness accounts for 5%–7% of a vehicle's material cost", no official figure from a vehicle manufacturer has been seen, and this entry does not accept the specific value. One side figure that can be cited is the labour share of harness manufacturing itself: according to the 2021 annual report of the harness maker Huguang, direct materials accounted for 76.64% of its cost and direct labour for 13.43% — for a manufacturing step, more than a tenth concentrated in direct labour is exactly what "hard to automate" looks like in the financial statements.

#### High-voltage and low-voltage harnesses: not the same wire with a jacket added

The boundary between the two sides is drawn by voltage class. GB 18384-2020, Electric vehicles safety requirements, divides electrical systems into Class A and Class B: Class A is not more than 60 V DC and not more than 30 V AC; Class B is 60–1,500 V DC and 30–1,000 V AC. A high-voltage harness belongs to a Class B circuit, and its requirements come from the standard rather than from industry habit.

Marking is the most visible of them. Clause 5.1.2.2 of that standard requires that the outer covering of cables and harnesses in Class B voltage circuits be distinguished by the colour orange, except behind a barrier or inside an enclosure that meets the barrier or enclosure requirements (5.1.3.2) — that is, "orange means high voltage" is the standard's default requirement rather than an absolute, and a section inside an enclosure is permitted to carry no orange marking, with the wording of the clause taking precedence over what is passed on by word of mouth. On the connector side, clause 5.1.3.3 of the same standard requires that a high-voltage connector cannot be opened without a tool, with two exceptions: it meets IPXXB protection after separation (a standard test finger cannot touch live parts inside), or it needs at least two different actions to separate and has a mechanical lock with other mechanisms that can only be released with a tool. How the interlock loop is wired and how the power-off sequence is guaranteed belong to the high-voltage safety system (see [[hv-safety|high-voltage safety]]).

At the specification level, high and low voltage use two different sets of standards: the GB/T 25085 series, Road vehicles — Automotive cables (2024 edition, identically adopting ISO 19642), is graded by voltage and covers both low-voltage single-core copper or aluminum conductor cables at 30 V AC or 60 V DC and high-voltage single-core copper or aluminum conductor cables at 600 V AC or 900 V DC and 1,000 V AC or 1,500 V DC, and it specifies eight temperature classes starting from -40 C; high-voltage connection systems have a separate GB/T 37133-2025, High voltage connection system for electric vehicles (issued and implemented on 2025-02-28, replacing GB/T 37133-2018, Technical requirements of high voltage and high current harness and connectors for electric vehicles), whose scope is exactly Class B voltage systems and whose coverage extends from harnesses and connectors to high-voltage distribution units, control modules and flexible copper busbars. The role of the shielding layer therefore also sits in a standard: a high-voltage harness needs shielding to keep electromagnetic interference inside the wire, and the reading of the standard by a testing body gives a two-layer structure of aluminum foil plus braided copper mesh with a coverage of not less than 85% (a testing body's reading of the standard).

The contradiction on the low-voltage side is entirely different — circuit count and weight. It carries no mandatory burden of insulation and shielding, but it faces the wire length, terminal count and assembly volume that more than a thousand circuits bring, so lightweighting measures concentrate on thinner wire gauges, aluminum conductors replacing copper, and buses replacing point-to-point hard wires.

#### The three levers the architecture evolution offers all save exactly this item

The first lever is zonal wiring at the point of use. Once a functional domain becomes a zone defined by position, a circuit that used to run all the way from a controller at the front of the car to an actuator at the rear can terminate at the zonal controller of its own zone, and the length that crosses the body disappears with it. Bosch's official statement on zonal architecture is that it can cut embedded controllers by up to 20% and material and hardware cost by up to 10%, and a shorter harness is one of those items — third-party market research houses (as of 2026) estimate that a zonal architecture can reduce total vehicle wire length by 25%–40%, a figure that belongs to a third-party estimate basis and has not been published officially by any vehicle manufacturer.

The second lever is replacing point-to-point hard wires with a bus and Ethernet. Under a distributed architecture every kind of signal needs a circuit of its own; on a bus several nodes share one pair of wires, and the number of signal circuits is compressed (for the protocol side see [[can-bus|CAN bus]] and [[automotive-ethernet|automotive Ethernet]]). Note that a bus saves signal circuits while power circuits remain — doing away with the positive and negative wires of every power point is a question the power distribution scheme has to answer.

The third lever is gathering power distribution together. A large-cross-section copper wire is thick because it has to carry one large load by itself; once distribution is concentrated into a distribution unit, the same trunk cable can serve several loads and duplicated wiring falls away with it (for the distribution and protection devices see [[power-distribution|power distribution & circuit protection]]). The three levers act on different things: zoning changes where the wire runs, the bus changes how signals travel, and distribution changes how power is delivered.

But convergence does not mean disappearance. The length saved does not automatically become process steps saved — routing and forming is still mainly hand work; zoning at the same time pushes the requirements for communication real-time behaviour and power supply redundancy onto the network and distribution design (for the cost side see [[zonal-architecture|central computing & zonal architecture]]). The harness is therefore the most honest measuring stick of this architecture evolution: its length, its weight and its assembly hours will faithfully reflect how much the architecture has actually simplified.

#### Where failures come from: the connection point is more fragile than the conductor

A harness rarely fails because a whole wire breaks; the vast majority of failures start at a connection point: an insufficient crimp height, broken strands or insulation trapped inside the crimp barrel, a terminal not fully seated in the housing, or a secondary lock that never snapped back — each shrinks the effective contact area and raises contact resistance. In a high-current circuit it shows up as local heating; in a signal circuit as the occasional dropped frame, a jumping sensor signal or an out-of-limit voltage drop. Another frequent failure sits at branch points and pass-throughs: once a wrap is worn through by a bracket or a sharp sheet-metal edge, the insulation keeps wearing until the circuit intermittently shorts to the body ground.

On-site criteria run in three layers, cheapest first. (1) Sight and feel: a pulled terminal should have a locked feel (the secondary lock snaps back audibly and by touch), and the crimp area should show no loose strands, insulation forced into the crimp barrel or backed-out terminal. (2) Electrical measurement: under rated load current measure the end-to-end voltage drop; a common engineering criterion for a 12 V low-voltage circuit is no more than 0.5 V (check the circuit and wire gauge against the vehicle harness design specification, which governs the actual limit), while terminal-to-terminal contact resistance is in the milliohm range — on the order of 1 mΩ for high-current circuits and 5 mΩ for signal circuits, per the terminal and connector product specification. (3) Temperature rise and thermal imaging: once rated current reaches thermal stability, a terminal or connector temperature rise above 50 K (referenced to a 25 °C ambient) counts as abnormal; use an infrared camera under power to locate the hot spot, then re-test the suspect connector after vibration and damp-heat exposure.

The remedy is not to "repair the contact surface": replace the section or re-crimp to the terminal maker's process (never back a crimp up with solder), and check whether the fuse or breaker on that circuit has been tripping falsely because resistance rose. Prevention sits at both ends — crimp height, pull-out force and cross-section sampling follow the terminal maker's specification, while conductor cross-section and temperature class follow the selection basis of GB/T 25085.1-2024, Road vehicles — Automotive cables — Part 1: Terms and design guidelines; on the routing side, leave clearance at pass-throughs, moving parts and sharp edges, add abrasion-resistant sleeving, and fix branch points with clips to stop relative rubbing.

### 使用场景

**什么时候用**

- When you hear "a zonal architecture cuts vehicle cost", use it to land the account on specific parts and process steps: what is saved is the wire length that crosses the body, the terminal and connector count, and the routing hours on the final assembly line

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Claim: zonal architecture cuts cost</span><span class="mk-tag blue">land it on the harness</span></div><div class="mk-row between"><span>Wire length · terminals · connector cavities</span><span class="mk-tag orange">+ final-assembly routing hours</span></div></div>
```

- When reading "harness length / weight" in vehicle specifications or teardown reports, use it to confirm the basis first: which model year, which configuration, and whether the low-voltage side alone is counted

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Harness 3 km / 50 kg</span><span class="mk-tag blue">ask the basis first</span></div><div class="mk-row between"><span class="mk-tag gray">Model year · configuration · HV included?</span><span class="mk-tag gray">different bases are not comparable</span></div></div>
```

**什么时候不用**

- Do not infer "a better car" directly from "a shorter harness": the length is affected by vehicle size, configuration and counting basis, and figures from different sources are often not on the same denominator

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">shorter harness = more advanced car</span><span>different bases are not comparable</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">align the model and the counting scope first</span></div></div>
```

- Do not treat high-voltage harness questions as purely a harness process question: requirements such as orange marking, a connector that cannot be opened by hand and shielding come from standards, and insulation monitoring and the power-off sequence belong to the high-voltage safety system

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">HV problems = wrap the wire thicker</span><span>not a process question</span></div><div class="mk-row between"><span class="mk-tag gray">Marking and connectors</span><span class="mk-tag gray">see GB 18384 · system in high-voltage safety</span></div></div>
```

### 容易混淆

- vs **CAN bus / automotive Ethernet**：a bus is a way of communicating, a harness is the physical carrier. What a bus compresses is the number of signal circuits; power circuits still need real wire, and the two work together rather than replacing each other (see [[can-bus|CAN bus]]).
- vs **High-voltage safety**：the harness provides the physical conditions — the shielding layer, the orange outer covering, the connector interlock loop; how insulation monitoring patrols, how power is cut in a crash and how the vehicle is isolated for service are mechanisms of the high-voltage safety system (see [[hv-safety|high-voltage safety]]).
- vs **Power distribution & circuit protection**：distribution answers "how power is split and who breaks first on a short circuit", and its devices are the distribution box, relays, fuses and electronic fusing; the harness answers "what carries the power there" (see [[power-distribution|power distribution & circuit protection]]).

### 选择题

A model changes from a distributed E/E architecture to a zonal architecture and the official claim is that "harness length is greatly reduced". Which of the following statements is correct?

- A. A shorter harness shows there are fewer power points, so the car no longer needs so many sensors and actuators
- B. What is saved is the length that crosses the body and the routing workload of final assembly: actuators are reconnected to the zonal controller of their own zone, while the number of power points does not necessarily fall
- C. A shorter harness means the insulation and shielding requirements on the high-voltage side can be relaxed accordingly

答案: B

解析: A zonal architecture changes the topology of the wiring — circuits that used to run from a central controller to the rear of the car terminate locally at the zonal controller, so the length that crosses the body and the associated assembly steps fall; but the number of power points (sensors, actuators, lighting, door locks and so on) depends on the functional configuration and does not fall because of zoning. The insulation, shielding and connector requirements on the high-voltage side are set by standards such as GB 18384-2020 and GB/T 37133-2025 according to voltage class and have nothing to do with how long the harness is, so they cannot be relaxed just because the wire is shorter.

### 告诉 AI

When explaining an automotive wiring harness, first make clear that it is made of conductors, terminals, connectors (housing, mounting bracket, seal) and wrapping and fixing parts, and then make clear why it is hard to automate — the earlier steps of cutting, stripping and crimping can be automated at high speed, while laying and wrapping on a three-dimensional fixture in the later steps is still mainly hand work, and the Tesla patent of 2019 (US20190217794A1) states this directly. Explain complexity with the four metrics of circuit count, total length, connector count and weight; when citing length and weight, state the source basis and the year (the figure given by Tesla's CEO in 2019 was about 3 km for Model S and about 1.5 km for Model 3; the weight figures on the official sites of the harness makers Furukawa Electric and Sumitomo Wiring Systems sit on different bases and must be declared not directly comparable), and note that no unified official figure from the vehicle manufacturers has been disclosed, so do not fill the gap with an industry average. On the high-voltage side, cite standards by clause: the voltage class table of GB 18384-2020 and its 5.1.2.2 orange outer covering requirement (including the exemption inside a barrier and its 5.1.3.3 requirement that a high-voltage connector cannot be opened by hand), and treat high-voltage connection systems on the basis of GB/T 37133-2025; on the low-voltage side, discuss circuit count and weight. Interlocks, insulation monitoring and power-off strategies belong to high-voltage safety, distribution boxes and protective devices to power distribution, and communication protocols to CAN and automotive Ethernet, so do not mix them into the harness itself. Do not judge the merits of particular manufacturers' solutions, do not predict which route wins, and do not write investment advice.

### 接下来学什么

- [[functional-safety]] —— next stop: how safety is assured, from hazard analysis to ASIL levels
- [[zonal-architecture]] —— a look back: why zoning can shorten the harness, and what it costs
- [[hv-safety]] —— further reading: the electrical line of defence behind those orange cables

### 来源

- GB 18384-2020, Electric vehicles safety requirements, full standard text (republished by the Ezhou Municipal Bureau of Economy and Information Technology in its government-affairs disclosure; issued 2020-05-12, implemented 2021-01-01. Table 1 voltage classes: Class A not more than 60 V DC / 30 V AC, Class B 60–1,500 V DC / 30–1,000 V AC; 5.1.2.2 marking requirement for Class B voltage wiring, "the outer covering of cables and harnesses in Class B voltage circuits shall be distinguished by the colour orange, except behind a barrier or inside an enclosure meeting the requirements of 5.1.3.2"; 5.1.3.3 high-voltage connectors cannot be opened without a tool, and its exceptions)：https://jxj.ezhou.gov.cn/xwzx/tzgg/202008/P020200831595517586167.pdf
- GB/T 37133-2025, High voltage connection system for electric vehicles, standard information (National Public Service Platform for Standards Information; issued 2025-02-28 and implemented 2025-02-28, current, replacing GB/T 37133-2018, Technical requirements of high voltage and high current harness and connectors for electric vehicles, applicable to Class B voltage systems)：https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=857A7DFFFCA97FC6C04A943646BCE830
- GB/T 25085.2-2024, Road vehicles — Automotive cables — Part 2: Test methods, standard information (identically adopting ISO 19642-2:2023; the GB/T 25085 series is graded by voltage and covers single-core copper and aluminum conductor cables at 30 V AC / 60 V DC and high-voltage single-core cables at 600 V AC / 900 V DC and 1,000 V AC / 1,500 V DC)：https://www.chinesestandard.net/PDF/English_MS.aspx/GBT25085.2-2024
- GB/T 25085.1-2024, Road vehicles — Automotive cables — Part 1: Terminology and design guidelines, standard text page (eight rated temperature classes T1–T8 starting from -40 C; definitions of 60 V / 900 V / 1,500 V cables)：https://www.gb-gbt.com/PDF/Chinese.aspx/GBT25085-2010
- Tesla US patent application US20190217794A1, Wiring system architecture (published 2019; the statement that "a traditional harness consists of multiple round conductors and lacks rigidity, so fitting it into the body requires a human hand and is a slow process" is the original wording of the patent background)：https://patents.google.com/patent/US20190217794A1/en
- Electrek, "Tesla reveals revolutionary new wiring architecture…" (2019-07-22; the figure given by Tesla's CEO: about 3 km of harness in Model S, about 1.5 km in Model 3, with a target of 100 m)：https://electrek.co/2019/07/22/tesla-revolutionary-wiring-architecture-robots-model-y/
- Bosch Mobility official site, "Vehicle-centralized, zone-oriented E/E architecture with vehicle computers" (a zonal architecture can cut embedded controllers by up to 20% and material and hardware cost by up to 10%, with the harness shortened accordingly; retrieved 2026-10)：https://www.bosch-mobility.com/en/mobility-topics/ee-architecture/
- Sumitomo Wiring Systems official site, product page "Automotive wiring harnesses" ("a wiring harness that can reach 20–30 kg per vehicle"; retrieved 2026-10)：https://www.sws.co.jp/product/wireharness.html
- Furukawa Electric Group harness product page (Wiring Systems: harness weight of about 20–50 kg per vehicle; a change from copper to aluminum conductors can save 10%–40% of weight; retrieved 2026-10)：https://www.fast.co.th/wiring-systems-2
- Automotive Innovation review, "Review of Electrical and Electronic Architectures for Autonomous Vehicles: Topologies, Networking and Simulators" (2023; the production and integration of ECUs and harnesses is already among the most expensive items of the whole vehicle, second only to the powertrain and chassis systems)：https://link.springer.com/article/10.1007/s42154-023-00266-9
- Brokerage research report, Automotive wiring harness industry analysis: three trends driving a second growth phase (Zheshang Securities; according to Huguang's 2021 annual report, direct materials account for 76.64% and direct labour for 13.43% of harness cost; cable accounts for about 75%–80% of harness weight)：http://www.szmgxs.com/h-nd-38.html
- Third-party market research report, Automotive Wiring Harness Market (as of 2026; about 1.5–2.5 km / 1,500–2,000 circuits for ICE vehicles and about 3–4 km / 2,500–3,500 circuits for battery-electric vehicles; a zonal architecture can cut wire length by 25%–40%. A third-party estimate basis, not official vehicle manufacturer data)：https://market.us/report/automotive-wiring-harness-market/
- A testing body's reading of GB/T 37133 (the shielding layer of a high-voltage harness is a two-layer structure of aluminum foil plus braided copper mesh with a coverage of 85% or more, together with surface transfer impedance requirements; a testing body's reading, not an excerpt from the standard text)：https://www.uk-st.com/news/show-3732.html
