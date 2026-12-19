## 010. E/E Architecture Evolution

- id: `eea-evolution`
- 分类: `c21`

### 你可能会说

> "Everyone says we are at 'central computing plus zonal controllers' now, yet the harness in the cars on the road is still a tangle of noodles — going from dozens of ECUs to one central brain, is the point really to run a few less wires, or to pile up more computing power?"

### 是什么

E/E architecture evolution is the process by which a vehicle's electrical and electronic system, in order to take on ever more functions, moves from a distributed layout of "one function, one ECU" (ECU = electronic control unit, the small computer in the car that runs one particular function) to domain controllers that merge ECUs by functional domain, and then to a "central computing platform plus zonal controllers". Its main line is not piling up more computing power but pressing the ECUs, harness and communication links — which swell along with the number of functions — back into a manageable structure decoupled from that number: every step swaps one set of costs for another, it does not abolish them.

### 详解

- Three big stages: distributed (one function, one ECU, with vehicle node counts in the range of dozens to over a hundred) → domain centralisation (gathering the ECUs' work by functional domain onto a few domain controllers) → vehicle centralisation (a central computing platform unifying the computing power, with zonal controllers picking up IO — input/output interfaces — nearby by position). The six-stage roadmap from Bosch that the industry commonly cites (modular, integration, centralisation, domain fusion, vehicle computer, vehicle-cloud computing) can be merged by form into these three big stages.
- The staging is a classification, not a common timetable: for a long while the three forms coexist across different models and different price points — traditional carmakers upgrade level by level according to their own resources, while a new brand may start straight from a centralised layout, so "which generation is this model" has to be judged from its actual topology, not from the year.
- Every closing of the loop buys a new cost rather than a pure gain: what the distributed layout pays is scattered harness, communication and OTA (over-the-air, refreshing the software on the car across the network); domain control pays the cost of an inter-domain Ethernet backbone and of decoupling software across domains; central computing plus zonal controllers pays for communication real-time performance, power-supply redundancy and fault isolation having to be redesigned — evolution "moves the cost somewhere else".
- The term commonly rendered "e-control" means three different things in different contexts (the vehicle control layer / the motor control layer / the architecture itself) and is the easiest thing to blur when reading material; the layer-by-layer distinction is made in the body points below.
- Boundaries: the duties of the vehicle control unit VCU belong to [[vcu]], what is inside the motor control unit to [[motor-controller]], the details of communication protocols to [[can-bus]] and [[automotive-ethernet]], and the division of labour of domain control and zonal architecture to [[domain-controller]] and [[zonal-architecture]]; this entry only covers why it evolves and by what logic.

### 先知道

- E/E Architecture（见 [[eea-system]]）
- Vehicle control unit (VCU)（见 [[vcu]]）
- Motor control unit (MCU)（见 [[motor-controller]]）

### 别名

electrical and electronic architecture evolution、E/E architecture evolution、EEA evolution、architecture centralisation and zoning、distributed to centralised、the three stages of architecture evolution

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the E/E architecture evolves through three stages stacked top to bottom — distributed ECUs, domain controllers, central compute with zone controllers; each stage notes the cost it still pays (boxes and wiring, cross-domain software and the backbone, timing and power redundancy); the stages show form only, not a strict timeline."><defs><marker id="mk-eea-evolution-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-eea-evolution-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-eea-evolution-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-eea-evolution-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-eea-evolution-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-eea-evolution-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="20" width="152" height="48" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="90" y="48.55" text-anchor="middle" fill="var(--text-2)">① Distributed ECUs</text><rect x="14" y="92" width="152" height="48" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="90" y="120.55" text-anchor="middle" fill="var(--text)">② Domain controllers</text><rect x="14" y="164" width="152" height="48" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="90" y="192.55" text-anchor="middle" fill="var(--on-brand)">③ Central + zones</text><line x1="90" y1="68" x2="90" y2="88" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-evolution-b)"/><line x1="90" y1="140" x2="90" y2="160" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-evolution-b)"/><text x="180" y="48.2" font-size="12" fill="var(--orange)">Cost: more boxes, longer wires</text><text x="180" y="120.2" font-size="12" fill="var(--orange)">Cost: cross-domain software</text><text x="180" y="192.2" font-size="12" fill="var(--orange)">Cost: timing and power redundancy</text></g></svg>
```

### 一句话

The main line of the evolution is not more computing power but pressing complexity from "swelling along with the number of functions" back to "decoupled from that number" — under a distributed layout every new function adds a box and a harness run, domain control takes it into software, and central computing plus zonal controllers take it into computing power and nearby IO.

### 演示注解


Figure note: Flow view — three stages, each trading one old cost for a new one.

Schematic: the three stages are stacked top to bottom and only illustrate three architectural forms; they do not mean that one strictly replaced the next on a timeline, nor that one model can only belong to one of them; the "cost" line beside each stage is a qualitative summary, with the specific figures in the body and the sources; the node counts and harness lengths given by different sources rest on different measurement bases and should not be compared directly.

Labels dropped from the old figure are recorded here. (1) The "added" and "saved" columns of the old three panels are gone — the new figure keeps one "cost" line per stage and leaves the gains to the body points; the original basis still holds: both were qualitative, with figures in the body and the sources. (2) The old "nodes: tens to over a hundred" is gone — sources count nodes on different bases, and printing it would read as a measured value; the basis is in the paragraph above. (3) The old bottom conclusion — "the main line is not more compute but pressing complexity back to linear, so new functions move from adding boxes to adding software" — is gone: it is the conclusion of the whole card, carried by the one-line summary and the body points, and the figure keeps only the three stages.

How to read it: top to bottom is the direction of evolution, with arrows pointing to the next stage; the line on the right is the cost that stage still pays — the old cost is traded away, the new one merely moves.

### 主线位置

当前: 1

标题: Where this term sits in the "E/E Architecture" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the architecture changes —— from distributed ECUs to domain controllers, then to central computing and zonal controllers
2. How the car communicates —— CAN, automotive Ethernet, LIN/FlexRay and the harness
3. How safety is assured —— functional safety and cybersecurity
4. How a command travels —— from pedal request to torque arbitration
5. How power is split —— vehicle power distribution and circuit protection
6. How the car reports faults —— fault codes, diagnostic services and OBD

### 正文分点

#### Distributed: every new function adds one box and one harness run

The binding in a distributed architecture is blunt: one function maps to one controller, each ECU carrying its own power supply, input/output parts and communication circuits, so "the introduction of every new control and monitoring function increases ECU hardware and wiring" — in industry textbooks that sentence is the starting point of why a distributed architecture cannot last. Node counts climb with it: a conventional combustion car usually has ECUs in the range of dozens, after electrification and intelligence commonly over a hundred, and a high-end model can reach 150–200 (industry technical material and carmaker launch-event bases retrieved as of October 2026). As the count rises, two bills arrive at once: one linear — one more function, one more box; the other combinatorial — for the boxes to cooperate, cross-node communication and harness have to keep growing, which is the half this entry calls the "second expansion". The harness therefore becomes one of the heaviest and costliest items in the car after the engine and the body, with high-end models commonly around 5 km of total harness length and tens of kilograms of weight (different sources give figures from "over 5 km / 50 kg" to "over 6 km / 70 kg", without saying whether high-voltage harness and branches are included, so it is good only as an order of magnitude).

The cost is not only weight. A cross-ECU function has to be stitched together from bus messages — information about one and the same job is scattered across several suppliers' boxes, and how far functions can be integrated is limited by the bus signals agreed in advance (for the communication layer see [[can-bus]]); OTA can only flash one box at a time, and anything the hardware cannot do cannot be changed. So the real problem of a distributed architecture is not "too many boxes" but that function, hardware and software are bound fast inside the same box: to change one function you have to touch hardware, touch suppliers, and touch calibration and validation.

#### Domain controllers: demoting the ECU from computer to actuator

The first closing of the loop is "grouping by function": controllers for kindred functions such as powertrain, chassis, body, cockpit and intelligent driving are merged onto a few more powerful domain controllers, and the ECUs inside the domain degrade into actuators. The roadmap the industry often cites splits this stretch into two small steps — first centralise by functional domain, then merge several domains into a cross-domain control unit; communication inside a domain can still use conventional buses such as CAN and LIN, while domain-to-domain links need an Ethernet backbone for bandwidth. What really changes here is which function belongs where: complex algorithms move up to the domain controller and the actuator cares only about hardware and drive (algorithms such as anti-pinch, backup drive and voltage compensation can all move into the domain controller).

The marginal cost of a new function therefore turns from "adding a box" into "adding a piece of software" — the premise on which the software-defined vehicle rests. The cost moves with it: one domain controller has to carry the real-time requirements and safety levels of several functions at once, so decoupling and isolating software becomes the new hard problem; and under a functional-domain split the actuators have not moved, so the wiring still has to be run (for the division of labour and the software questions of domain control see [[domain-controller]]). Technical literature gives the most vivid example: if a brake light at the rear of the body were controlled by a body domain module at the front, the harness would have to cross about 80% of the body.

#### Central computing + zonal controllers: decoupling the complexity of connection from the number of functions

Since routing by function leaves wires crossing the whole body, the second closing of the loop changes coordinates: from "by function" to "by position". The vehicle is cut into physical zones such as front bay, body, rear bay and roof, each zone holding one zonal controller that connects the zone's sensors and actuators nearby and does secondary power distribution locally; complex algorithms move up to the central computing platform, and the centre and the zones are linked by a high-speed backbone (mostly automotive Ethernet). With that design, cable length no longer grows with the number of functions but with the number of zones — exactly the literal meaning of "pressing it back to linear".

For the Neue Klasse E/E architecture BMW Group announced in March 2025, the account given is "600 metres less cable and 30% less weight under a zonal harness architecture", the four zones covering the front bay, the body, the rear bay and the roof; Smart eFuse replaces up to 150 conventional fuses, and four high-performance computing units (which the company calls Superbrains) take on infotainment, automated driving, driving dynamics and basic functions with more than 20 times the computing power of current models (BMW Group official launch basis, March 2025). The domestic example in the same direction is Leapmotor's "Four-Leaf Clover" central integrated architecture, launched with LEAP 3.5 on 10 March 2025, whose official basis puts the harness at 996 metres and the controller count at 22 (a carmaker launch basis, retold by technical media). The two sets of figures do not necessarily share a measurement scope: each can be compared only with its own maker's previous generation, never across makers.

The cost has moved rather than gone: a zonal controller has to take on IO, power distribution, diagnostics and gateway duties at once, so communication real-time performance, power-supply redundancy and fault isolation all have to be redesigned; and once computing power and software are centralised, the boundaries of functional safety and cybersecurity move up with them (these two lines are in [[functional-safety]] and [[automotive-cybersecurity]]; this entry does not unfold them).

#### A distinction that has to be made: e-control means three different things in different contexts

The first layer is e-control in the whole-vehicle context, meaning the layer of controllers and the electrical system: narrowly it means the vehicle control unit (VCU), the level that "gives the commands and arbitrates torque", and the third item of the "three electrics", also called e-control, mostly falls in that sense too (for its duties see [[vcu]]). The second layer is e-control in the e-drive context, meaning the motor control unit, the inverter layer that converts the battery's DC into three-phase AC, commonly written MCU (Motor Control Unit) in English — in the same document MCU can also mean microcontroller, so read abbreviations in context (for what is inside the device see [[motor-controller]]). The third layer is the "electrical architecture" itself: not a single part but the collective name for a whole design, which has to cover at least two things — power supply and grounding distribution, that is, where the power comes from, how it is split to each load and how it is protected; and the communication network, that is, who talks to whom and over what wiring.

The point of separating the three is that this entry's "E/E architecture evolution" is about the third layer, and every shift of gear there also rewrites where the first two land — the division of labour between the VCU and the domain controller, and the motor control unit's place in the e-drive assembly, both change with the architecture stage.

#### Failure symptoms and field criteria: who ends up carrying the cost of the swap

Each step of the architecture moves the "shape" of failure too: it is dot-shaped in the distributed era (one box fails, one function fails), domain-shaped under domain controllers (one domain controller fails, one functional domain fails), and patch-shaped under central computing plus zones (one zonal controller fails, one physical zone fails). The criteria have to follow that shape, or a technician will repair a next-stage car with last-stage experience.

- A zonal controller as a single point of failure: the symptom is several unrelated functions in the same physical zone failing together, for example the rear windows, tail lamps and charge-port flap all dead at once. The criterion is that the fault codes cluster on that zonal controller and its downstream nodes while cross-zone functions still work; reading the data stream shows whether that node's supply has dropped below its operating floor (a 12 V system usually shows trouble near 9 V first). The action is to check that zone's power, ground and connectors before suspecting the controller itself; prevention is ASIL decomposition per ISO 26262:2018 "Road vehicles — Functional safety" at the architecture-definition stage, making safety-related actuators cross-zone redundant or locally backed up.
- The amplifying effect of OTA: the symptom is several previously unrelated domains showing intermittent anomalies after one software update. The criterion is to align the time the anomalies appear with the update record — same time window, same version, and the anomalies disappear after rolling back to the old version. The action is to roll back first and localise the change second; prevention is pre-update verification and failure rollback per GB 44496-2024 "General technical requirements for vehicle software updates", plus isolated validation before widening a rollout from one domain to the whole car.
- Local risk hidden by a shorter harness: the symptom is total harness length falling while the repair rate in one particular zone rises. The criterion is not to look at total length alone but to count total length, branch count and connector count separately, then recheck that zone's terminal current headroom and temperature rise (excess terminal temperature rise usually shows up before burning). The action is to go back to the current-carrying and voltage-drop calculation for that circuit; prevention is to size the harness by circuit count rather than total length, and to check conductor and insulation classes against GB/T 25085.1-2024 "Road vehicles — Automotive cables — Part 1: Terms and design guidelines".

### 使用场景

**什么时候用**

- When reading a car's architecture advertising ("central computing", "zonal control", "domain control"), use the three stages to place where it actually stops, and what is added and what is saved

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Advertised: central computing + zonal control</span><span class="mk-tag blue">place it at stage three</span></div><div class="mk-row between"><span>Saved: harness length and weight</span><span class="mk-tag orange">Cost: real-time response and supply redundancy</span></div></div>
```

- When judging whether "adding a function means touching hardware", use it to understand why after centralisation the marginal cost of a new function turns from hardware into software

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Distributed: adding a function</span><span class="mk-tag orange">add a box</span></div><div class="mk-row between"><span>Centralised: adding a function</span><span class="mk-tag blue">add some software</span></div></div>
```

**什么时候不用**

- Do not use the architecture evolution to explain how a specific function is implemented: how torque is arbitrated belongs to [[vcu]] and how the inverter modulates to [[motor-controller]] — different layers

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">explaining torque arbitration by architecture</span><span>wrong layer</span></div><div class="mk-row between"><span class="mk-tag gray">Arbitration</span><span class="mk-tag gray">see the vehicle control unit</span></div></div>
```

- Do not treat "architecture centralisation" as one timetable for every model: the three forms will coexist across models and price points for a long time

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">evolution = every model switches at once</span><span>no</span></div><div class="mk-row between"><span class="mk-tag gray">In practice</span><span class="mk-tag gray">several forms coexist for years</span></div></div>
```

### 容易混淆

- vs **Domain controller**：domain control is this entry's second stage, about who computes, how functions merge by domain and how software decouples across domains; this entry is about the driving force and the cost of each of the three stages (see [[domain-controller]]).
- vs **Central computing & zonal architecture**：that is the unfolding of the third stage, focused on how power and communication are rearranged once the vehicle is split by position; here it is only one stage of the evolution (see [[zonal-architecture]]).
- vs **Vehicle control unit (VCU)**：the VCU is one concrete part and answers "who gives the command" (see [[vcu]]); this entry is about why the whole electrical and electronic system these parts sit in has to change, and by what logic.
- vs **Motor control unit (MCU)**：e-control in the e-drive context usually means the motor control unit (the inverter) layer, the power-conversion part inside the e-drive assembly (see [[motor-controller]]); it is not the same thing as the "electrical architecture", the collective name for a design and distribution scheme.

### 选择题

A model is advertised as "using a central computing + zonal control architecture, with 600 metres less harness than the previous generation". Which of the following readings comes closest to the evolution logic this entry describes?

- A. This is piling computing power as high as possible: the more computing power, the more advanced the architecture, and the harness naturally gets shorter
- B. This changes the complexity of connection from "rising with the number of functions" to "following the number of zones" — what is saved is harness length and weight, and the cost moves to communication real-time performance, power-supply redundancy and the software platform
- C. A shorter harness shows the ECUs have been abolished and the car no longer needs actuators, everything being driven directly by the central computer

答案: B

解析: The driving force of the evolution is control complexity, not piling up computing power — A mistakes the means for the end. The key move of a zonal architecture is replacing "routing by function" with "connecting nearby by position", so cable length stops growing with the number of functions: that is where the shorter harness comes from. But the ECUs have not disappeared; they have degraded from computers into actuators and IO nodes, with computing, power distribution and gateway duties moving up to the central and zonal controllers, so C's inference does not hold. What the saved harness and weight buy is a set of new design requirements in communication real-time performance, power-supply redundancy and software-platform reliability.

### 告诉 AI

When explaining "E/E architecture evolution", go by three big stages: distributed (one function, one ECU), domain centralisation (merged by functional domain, ECUs degraded into actuators) and vehicle centralisation (central computing + zonal controllers, split by position and connected nearby); the main line is pressing the ECUs, harness and communication links that swell with the number of functions back into a manageable structure, not simply piling up computing power, and every step has to state both what is added and what is saved. Distinguish the three uses of "e-control": e-control in the whole-vehicle context (controllers and the electrical system, narrowly the VCU), e-control in the e-drive context (motor control unit / inverter), and the "electrical architecture" as the collective name for a design and distribution scheme (power supply and grounding distribution + communication network). When quoting specific figures, give the source and the date (for example the zonal harness BMW Group announced in March 2025 as "600 metres less and 30% lighter", and Leapmotor's March 2025 announcement of "996 metres of harness and 22 controllers"), and say that these are mostly carmaker launch bases whose measurement scopes need not agree; if two sources' harness figures rest on different bases, say plainly that they cannot be compared directly; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average. Do not judge which technical route is better, predict makers' rankings, or write investment advice.

### 接下来学什么

- [[domain-controller]] —— next: domain control, "who computes" and how software decouples across domains
- [[vcu]] —— for contrast: which layer "e-control" means in the whole-vehicle context

### 来源

- BMW Group official news, "Vier 'Superbrains' für die Neue Klasse von BMW" (2025-03; the zonal harness architecture split into four zones — front bay, body, rear bay, roof; 600 metres less cable, 30% less weight; Smart eFuse replacing up to 150 conventional fuses; four Superbrains taking on infotainment, automated driving, driving dynamics and basic functions with more than 20 times the computing power of current models)：https://www.bmwgroup.com/de/news/allgemein/2025/superbrains.html
- BMW Group annual conference news, "Future. Technology. Growth." (2025-03; the first production model of the Neue Klasse is the BMW iX3, built in Debrecen and starting production at the end of 2025; the electronic architecture is 'four Superbrains plus a zonal harness')：https://bmwgroup.com/en/news/general/2025/annualconference2025.html
- Tesla's 2016 earnings call record (Musk's basis: about 3 km of harness on the Model S and about 1.5 km on the Model 3; reported by IBTimes)：https://www.ibtimes.com/ethiopia-first-christian-nation-2534493
- "Tesla opens up its harness technical solution" (republished by the Tencent Cloud developer community, 2024-12-08; Tesla published its harness interface design — over 200 connector types unified into 6 standard interfaces covering more than 90% of power and signal transmission needs; Model S / Model X harness about 3.5 km → Model 3 about 1.5 km, which disagrees with the CEO's 3 km figure, the measurement scope being unstated)：https://cloud.tencent.com/developer/news/2009960
- "Explaining the evolution trends of automotive E/E architectures" (Zhang Zheng, Smart Car Design; 2022-11-10; Bosch's six-stage roadmap — modular, integration, centralisation, domain fusion, vehicle computer, vehicle-cloud computing — merged into the three big stages of distributed / domain-centralised / vehicle-centralised; the motivation for introducing zonal controllers: if a brake light at the rear of the body were controlled by a body domain module at the front, the harness would have to cross about 80% of the body)：https://www.auto-testing.net/news/show-116689.html
- "Software-Defined Vehicles — the evolution of the E/E architecture (EEA)" (an excerpt from chapter 2 of Software-Defined Vehicles, Posts & Telecom Press, republished by EE Times China; dozens of ECUs in a conventional car and over a hundred in an electric one; every new function introduced adds ECU hardware and wiring; the Audi Q7 and Porsche Cayenne of 2007 had over 6 km of bus length and over 70 kg of bus weight; refers to the Bosch paper Trends of Future E/E Architectures)：https://www.eet-china.com/mp/a418073.html
- "The E/E architecture revolution: the underlying logic being rebuilt in the harness industry" (EE Times China; a distributed architecture's harness often runs over 5 km, a domain-centralised one shrinks to about 3 km, and "central computing + zonal control" can bring it down to the hundred-metre level; the Tesla evolution figures this article gives disagree with the CEO's basis, so its Tesla data is not used here)：https://www.eet-china.com/mp/a508440.html
- "Technical analysis: Leapmotor's central computing platform" (EE Times China, Automotive Electronics Design column, 2025-03-12; the "Four-Leaf Clover" central integrated E/E architecture launched with LEAP 3.5 on 2025-03-10, with the official basis of the harness cut to 996 metres and the controller count down to 22)：https://www.eet-china.com/mp/a388301.html
- "An in-depth analysis of the vehicle control domain today and where it is going" (EE Times China, Automotive Electronics Design column; in the narrow sense "e-control" means the vehicle control unit (VCU), and in the broad sense the "e-control system" means the whole-vehicle control system made up of battery / motor / VCU; the inverter is the motor control unit; MCU stands for Motor Control Unit)：https://www.eet-china.com/mp/a187430.html
