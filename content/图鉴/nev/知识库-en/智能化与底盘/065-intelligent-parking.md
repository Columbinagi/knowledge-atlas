## 065. Intelligent Parking

- id: `intelligent-parking`
- 分类: `c29`

### 你可能会说

> "Highway automated driving has been talked up for years and still is not fully open, so why has 'find a space and park itself' landed first? And from assistance to valet, how is the liability split in between?"

### 是什么

Intelligent parking is the scenario where perception and a by-wire chassis close the loop most easily: the speed is low (usually no more than 20 km/h), the space is enclosed (the boundary of a parking space is clear) and the cost of failure is small (a scrape is far lighter than a high-speed crash) — so the various capabilities of automated driving reach a usable product here first. The ladder of functions runs from low to high: APA automatic parking assist (the person stays in the car and is responsible) → remote parking (controlled from outside the car) → memory parking (the car learns a route and parks itself along a fixed route) → AVP automated valet parking (the person gets out and the car finds a space itself). The state of the industry (as of 2026): APA is already a mainstream fitment (in 2024 the standard factory-fitment rate in Chinese passenger cars was about 21%, per Gaogong Intelligent Automobile Research Institute), end-to-end large-model parking became widespread from 2026, and "the manufacturer backs the parking liability" began to be announced by carmakers, while the driving-side L3/L4 safety requirements have been legislated in the mandatory national standard GB 44721-2026 (which explicitly does not cover automatic parking; a dedicated parking standard is still in the making).

### 详解

- Why parking closes the loop first: the difficulty of automated driving rises steeply with speed and openness — on the highway there are the long braking distances and complex interactions of 120 km/h, and in the city there are unprotected turns and the negotiation with pedestrians; the parking scenario is on the "simple" side in all three respects: low speed (little kinetic energy, plenty of margin to react), enclosed space (parking lines and slot boundaries are ready-made structured information) and small cost of failure (a scrape can be repaired). With the same perception and by-wire capability, a usable level is reached in parking first — this is where L4-grade technology first landed in the real world.
- The essence of the functional ladder is that responsibility moves step by step. APA (automatic parking assist): the driver is in the car and the system only turns the wheel (in early implementations), the driver can take over at any time and carries full responsibility; remote parking: the person controls the car from outside with a phone, which solves the pain of a very narrow space where you can get in but not out, and the responsibility is still with the person; memory parking (HPA/HZP): the car learns the route and the space in a car park it uses often and afterwards drives and parks automatically along the memorized route — the person may briefly leave the seat but has to monitor, and this is mostly limited to one venue; AVP (automated valet parking): the person gets out and the car finds a space and parks itself (or is summoned back when needed), which is the form closest to L4 in the parking ladder and the level where the responsibility question is sharpest. Each step up the ladder moves the answer to "who is responsible" one notch toward the system.
- Sensors and actuation come as a full set here: an ultrasonic sensor ring (the best value for close-range slot detection), surround-view fisheye cameras (four images stitched into a top-down view, reading parking lines and obstacles) and optionally lidar (redundancy for night and irregular obstacles); on the actuation side it uses exactly steer-by-wire and brake-by-wire ([[steer-by-wire]], [[brake-by-wire]]) — turning to full lock and controlling speed precisely at low speed is the working range where by-wire actuators are most comfortable. That is the literal meaning of "parking is the closed loop of perception plus by-wire".
- The algorithm side is changing engines: early parking was a rule pipeline (search for a slot → plan a path → track and execute), and from 2026 end-to-end large-model parking became widespread — learning parking trajectories directly from sensor input, with clearly better generalization to irregular spaces, dead-end slots and very narrow slots, with every company's approach (Huawei, BYD and others) promoted on manufacturer figures. As with driving algorithms ([[adas-algorithm]]): end-to-end changes how it computes, it does not by itself change who is responsible.
- The liability boundary is the real watershed of this entry: at the APA and remote stages the driver is the responsible party (owner's manual and regulation agree); at the AVP stage, where the person is not in the car, the split of liability long rested on the product description and insurance terms. The turn came in 2025–2026: BYD was the first to announce that it would back the safety and the loss in intelligent parking scenarios (July 2025, manufacturer figures), and several carmakers followed — a manufacturer backstop is in essence the manufacturer voluntarily taking on the product liability of the parking scenario, and it is seen as a key step from "usable" to "dare to use"; on the regulatory side, the driving-side L3/L4 automated-driving safety requirements have been legislated in the mandatory national standard GB 44721-2026, "Safety requirements for automated driving systems of intelligent connected vehicles" (issued 2026-07-30, in force 2027-07-01) — but that standard explicitly **excludes automatic parking systems**, and a dedicated national standard for parking is still being drafted. The concrete boundary of liability is set by the product description, the manufacturer's commitment and local regulations.
- Boundaries: the classification and the responsibility framework belong to [[adas-levels]] (745), and this entry develops scenario responsibility within that framework; the physical capability and trade-offs of perception hardware belong to [[sensor-suite]] (750); the evolution of algorithm routes belongs to [[adas-algorithm]] (755); by-wire actuation of steering and braking belongs to [[steer-by-wire]] (770) and [[brake-by-wire]] (775) — this entry is the application loop of the three, and does not repeat their content.

### 先知道

- ADAS Levels（见 [[adas-levels]]）
- Perception Sensors（见 [[sensor-suite]]）

### 别名

automatic parking、APA、memory parking、valet parking、AVP、intelligent parking assist

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: three small top-down scenes left to right — finding a slot (the car scans bays along the aisle), planning the path (a dashed path turns into the bay), and parking (the car sits in the bay)."><defs><marker id="mk-intelligent-parking-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-intelligent-parking-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-intelligent-parking-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-intelligent-parking-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-intelligent-parking-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-intelligent-parking-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="132" y1="16" x2="132" y2="206" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4"/><line x1="260" y1="16" x2="260" y2="206" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 4"/><text x="68" y="26" text-anchor="middle" font-weight="600" fill="var(--text-2)">Find a slot</text><text x="196" y="26" text-anchor="middle" font-weight="600" fill="var(--text-2)">Plan the path</text><text x="328" y="26" text-anchor="middle" font-weight="600" fill="var(--text-2)">Back in</text><path d="M14,36 L14,56 M14,36 L20,36 A5,5 0 0 1 20,46 L14,46" fill="none" stroke="var(--brand)" stroke-width="2"/><path d="M140,36 L140,56 M140,36 L146,36 A5,5 0 0 1 146,46 L140,46" fill="none" stroke="var(--brand)" stroke-width="2"/><path d="M268,36 L268,56 M268,36 L274,36 A5,5 0 0 1 274,46 L268,46" fill="none" stroke="var(--brand)" stroke-width="2"/><line x1="10" y1="112" x2="126" y2="112" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="10" y1="128" x2="126" y2="128" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="138" y1="112" x2="254" y2="112" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="138" y1="128" x2="254" y2="128" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="266" y1="112" x2="390" y2="112" stroke="var(--gray-4)" stroke-width="1.2"/><line x1="266" y1="128" x2="390" y2="128" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M18,56 L50,56 L50,96 L18,96 Z" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M54,56 L86,56 L86,96 L54,96 Z" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M90,56 L122,56 L122,96 L90,96 Z" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M30,112 L52,112 Q56,112 56,116 L56,124 Q56,128 52,128 L30,128 Q26,128 26,124 L26,116 Q26,112 30,112 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><line x1="48" y1="113" x2="48" y2="127" stroke="var(--brand)" stroke-width="1"/><path d="M44,112 L54,96 M44,112 L86,96" fill="none" stroke="var(--green)" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M168,56 L212,56 L212,96 L168,96 Z" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M184,60 L196,60 Q200,60 200,64 L200,88 Q200,92 196,92 L184,92 Q180,92 180,88 L180,64 Q180,60 184,60 Z" fill="none" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M146,112 L166,112 Q170,112 170,116 L170,124 Q170,128 166,128 L146,128 Q142,128 142,124 L142,116 Q142,112 146,112 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><path d="M170,112 C198,112 198,104 190,100" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 4"/><line x1="190" y1="100" x2="190" y2="92" stroke="var(--brand)" stroke-width="2" marker-end="url(#mk-intelligent-parking-b)"/><path d="M306,56 L362,56 L362,96 L306,96 Z" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1.2"/><path d="M324,58 L342,58 Q346,58 346,62 L346,90 Q346,94 342,94 L324,94 Q320,94 320,90 L320,62 Q320,58 324,58 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><line x1="321" y1="66" x2="345" y2="66" stroke="var(--brand)" stroke-width="1"/><path d="M330,112 C330,106 334,102 333,96" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="5 4"/><line x1="333" y1="96" x2="333" y2="92" stroke="var(--brand)" stroke-width="2" marker-end="url(#mk-intelligent-parking-b)"/></g></svg>
```

### 一句话

Parking is the scenario where automated driving closes the loop most easily — low speed, enclosed, small cost of failure; every step of the ladder, APA, remote, memory parking and AVP, is in essence the answer to "who is responsible" moving one notch toward the system; in 2025–2026 carmakers began announcing that they back parking liability and the safety requirements entered a mandatory national standard, making parking the test field where responsibility lands first.

### 演示注解


Figure note: Flow view — find a slot, plan the path, then back in.

Diagram: the new figure is a flow view; three small top-down scenes answer, in order, how the car parks itself. (1) Find a slot: the car drives along the aisle, the dashed fan is its ultrasonic and surround-view search, and the green outline marks the chosen empty bay. (2) Plan the path: the dashed line is one planned path from the aisle into the bay and the dashed car outline is the end pose. (3) Park: the car sits in the bay and the dashed line is the final reversing track. The figure shows the order of actions only — no speeds, sensor counts or success rates are drawn.

Removed from the old figure: the title and subtitle, the three-step ladder boxes (APA, memory parking, valet parking AVP) with their "where is the person, who is responsible" sub-labels, the "responsibility moves to the system" arrow and note above, the sensor strip below (ultrasonic ring, surround-view fisheye cameras, optional lidar), and the two footnotes at the bottom (the three easy-side points; APA factory fitment around 21% in 2024 and end-to-end parking widening from 2026). The ladder and its liability boundaries are in "The functional ladder"; sensing and actuation are in "Sensing and actuation"; the easy side is in "Why parking closes the loop first"; the fitment figures and backstop policies are in "End-to-end parking and the liability backstop".

Original note kept (the old ladder figure's note, verbatim): The three-step ladder in the figure is the common way of dividing the function forms; manufacturers name them differently (HPA, AVP and so on are manufacturer-registered terms), and the functional boundary within one step varies a good deal; "responsibility moving to the system" is a description of the trend, and who is responsible at each step is set by the product description, the manufacturer's commitment and local regulations (the rules are still evolving). Fitment rates and backstop policies are industry statistics and manufacturer figures that change over time — verify them again before citing.

### 主线位置

当前: 7

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility divide
2. What it sees with and how it thinks —— perception hardware and decision algorithms
3. How it interacts —— smart cockpit and the vehicle-OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how firmness and height are adjusted, and who coordinates them
6. Feel and noise —— chassis tuning and vehicle NVH
7. The parking loop —— the scenario where perception plus by-wire closes most easily

### 正文分点

#### Why parking closes the loop first: three points on the "simple" side

The order in which automated driving functions land is in essence a ranking of difficulty. The parking scenario is on the simple side in all three respects: low speed — usually no more than 20 km/h, little kinetic energy and a large margin to react, so the time pressure on perception and planning is far below that of driving; enclosed space — a car park has parking lines, pillars and slot boundaries, structured information whose certainty is far higher than that of an open road; small cost of failure — the loss from a scrape is not in the same league as a high-speed crash, so the cost of trial and error is controllable. Add the three together and the same perception and by-wire capability reaches a usable-every-day level in parking first — which is also why the earliest real commercial deployment of L4-grade technology appeared in parking (and similar defined scenarios) rather than on the highway or in the city. When reading news about the intelligent-driving industry, this framework helps judge which scenario a new function lands in: the lower the speed, the more enclosed and the easier to backstop, the earlier it lands.

#### The functional ladder: every step rewrites "who is responsible"

The parking functions can be arranged into a ladder by two questions: where is the person, and who is responsible. APA automatic parking assist: the person is in the car, monitoring throughout and able to take over at any moment — the driver is the responsible party and the system merely takes the hands off the wheel. Remote parking: the person stands outside the car and controls it with a phone, solving the "you can get in but not out" of a very narrow space; responsibility is still with the person, but the position of operation has changed. Memory parking: the car learns the route and the space in a car park it uses often (mostly indoor venues) and afterwards drives and parks along the memorized route — the person may briefly leave the seat but has to stay able to monitor and take over, and the liability boundary begins to blur. AVP automated valet parking: the person gets out and the car cruises to find a space, parks, and can be summoned back when needed — this is the step of the parking ladder closest to L4, and the person not being in the car makes the traditional framework of driver responsibility fail, so the attribution of liability has to be taken up by new mechanisms (product description, manufacturer commitment, regulation). The key to reading the ladder: the name of the function does not matter; where the person is and who backs it up does.

#### End-to-end parking and the liability backstop: the double turn of 2025–2026

Algorithms and liability changed track at the same time in 2025–2026. On the algorithm side, parking moved from a rule pipeline (search a slot, plan a path, track and execute) to end-to-end large models — learning parking trajectories directly from sensor input, with markedly better generalization to irregular spaces, very narrow slots and dead-end slots (every company's approach is promoted on manufacturer figures, and it shares its origin and its tempo with end-to-end on the driving side, see [[adas-algorithm]]). On the liability side the signal is heavier: in July 2025 BYD was the first to announce that it would back the safety and the loss in intelligent parking scenarios (manufacturer figures), and several carmakers followed — the manufacturer voluntarily taking on the product liability of the parking scenario amounts to laying a commercial commitment first into the regulatory gap between the driver being responsible and the system being responsible. Regulation followed: the driving-side L3/L4 safety requirements have been legislated in the mandatory national standard GB 44721-2026 (issued 2026-07-30, in force 2027-07-01), but that standard explicitly does not apply to automatic parking systems and a dedicated parking standard is still in the making — for parking, the normative carriers of liability remain the product description, the manufacturer's commitment and local regulations. With those three signals together, parking has become the test field where the whole automated-driving industry lands responsibility first — the liability question on the highway and in the city will most likely follow the model proven here.

#### Sensing and actuation: the scenario where the full set is assembled

Parking is a family portrait of the whole car's sensors and actuators: on the perception side, the ultrasonic ring handles close-range slot detection (cheap and reliable), four surround-view fisheye cameras stitch into a top-down view from above the car (reading parking lines and low obstacles), and optional lidar adds redundancy for night and irregular obstacles (the capability comparison belongs to [[sensor-suite]]); on the actuation side, turning to full lock and controlling speed precisely at low speed are done by steer-by-wire and brake-by-wire ([[steer-by-wire]], [[brake-by-wire]]) — parking is exactly the working condition by-wire actuators are most comfortable in: low speed, small load, a demand for high precision. Understand this pairing and the product logic of parking integration becomes clear: an integrated driving-and-parking domain controller lets driving and parking share perception and compute (the form of the domain controller belongs to [[domain-controller]]), and cockpit-parking integration projects the parking process onto the cockpit screen (the interaction belongs to [[smart-cockpit]]) — parking is the application outlet where the threads of intelligence meet.

#### Failure symptoms and field criteria

Parking failures are rarely "the system crashed"; they are mostly "the perception boundary is broken by the scene" — failing to park is visible, while riding a curb or scraping a thin pole is often a silent failure that has to be judged on site by reproducing it against a threshold.

- Low or hanging obstacles missed. Symptom: while parking, the car rides a 100–150 mm curb or scrapes a hydrant or an overhead pipe, with no warning or braking at any point — ultrasonic sensors return weak echoes from thin poles, glass curtain walls and reflective puddles, and surround-view vision also tends to miss them against backlight or at night. Criterion (a common field-test convention, indicative): place standard obstacles (a cube about 300 mm high, a pole 50 mm in diameter) on the slot boundary and approach at no more than 5 km/h; if the system only warns within 0.3 m or does not warn at all, that class of obstacle is judged outside the ODD; repeat ten times with the same obstacle and a single miss is enough to stop advertising the scene as "usable". Remedy: state the limits in the manual and have the driver confirm there is no low or hanging object in the slot before parking; on the system side, fuse surround-view with ultrasonic or add lidar to fill the blind spot. Prevention: regression on the test ground plus verification of every OTA release.
- Parking-line recognition degrading. Symptom: against backlight, a reflective wet floor, snow cover or a non-standard painted slot, the system searches for a long time without finding a space, or merges two adjacent spaces into one. Criterion: ten consecutive parking attempts in the same slot with at least nine successes is the usual field bar for "usable" (a common acceptance convention, indicative); frequent manual takeovers mean the site is beyond the perception capability rather than the car being disobedient. Remedy: fall back to manual parking or move to a standard painted slot; prevention: cover several lighting and floor-material cases in the regression suite before an OTA.

### 使用场景

**什么时候用**

- When you see parking features advertised, use it to place them on the ladder: ask where the person is and who backs it up, instead of being spun around by function names (APA, HPA, AVP)

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"valet parking" advertised</span><span class="mk-tag blue">who is where, who backs it</span></div><div class="mk-row between"><span class="mk-tag gray">ladder: APA → memory → AVP</span><span class="mk-tag gray">responsibility shifts step by step</span></div></div>
```

- When judging why an intelligent-driving function lands in parking first, use it to explain the ranking of scenario difficulty: low speed, enclosed and backstoppable scenarios go first

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>the order functions land in</span><span class="mk-tag blue">ranked by scenario difficulty</span></div><div class="mk-row between"><span class="mk-tag gray">parking: simple on all three</span><span class="mk-tag gray">highway and city: the reverse</span></div></div>
```

**什么时候不用**

- Do not take a strong parking feature for a strong system overall: parking and driving are two scenarios, and topping the parking ladder does not mean the highway and the city are usable — judge overall capability by ODD coverage and driving behaviour

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">good parking = good ADAS</span><span>two scenarios, two difficulties</span></div><div class="mk-row between"><span class="mk-tag gray">driving: ODD and takeovers</span><span class="mk-tag gray">parking: the ladder step</span></div></div>
```

- Do not assume AVP is already broadly exempt from liability: the liability backstop is a function of the manufacturer's commitment and regional regulation and was still evolving as of 2026 — check the product description and local rules before use

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">with AVP the carmaker always pays</span><span>the scope of each backstop differs</span></div><div class="mk-row between"><span class="mk-tag gray">commitments: read the terms</span><span class="mk-tag gray">rules: check the jurisdiction</span></div></div>
```

### 容易混淆

- vs **APA and AVP**：two steps apart on the ladder — in APA the person is in the car and responsible; in AVP the person has got out and the car completes the task on its own, so the liability boundary is completely different. One letter apart in the name, one whole layer apart in responsibility.
- vs **memory parking and remote parking**：memory parking is the car remembering a route and driving it itself, remote parking is the person controlling it by hand from outside the car — one is automation, the other remote control, and both the degree of automation and the structure of responsibility differ.
- vs **parking capability and driving capability**：two scenarios, two sets of difficulty — topping the parking ladder (AVP) does not mean urban navigation assist is usable; the level of a car's intelligent driving is read from the ODD and the takeover behaviour on the driving side, and parking is simply the part that is easiest to get right.
- vs **manufacturer backstop and statutory attribution**：a manufacturer backstop is a commercial commitment (scope and term per the terms and conditions), while statutory attribution is a legal framework (per the rules of the jurisdiction) — the former lays a layer first, the latter is the final backstop, and neither replaces the other.

### 选择题

A car is advertised as "all-scenario intelligent parking that fits even very narrow spaces". Under this entry's framework, which question best helps you judge the actual level of the function?

- A. Whether it uses lidar — the more advanced the lidar, the stronger the parking
- B. The step on the ladder and the structure of responsibility: is the person inside or outside the car? Is it assistance (APA), a memorized route or valet (AVP)? Who backs the loss if there is a scrape — these three questions place the real level of the function better than a sensor list
- C. The success rate of slot recognition — the higher the success rate, the closer to L4

答案: B

解析: Judging the real level of a parking function uses the two questions of where the person is and who backs it up: they map directly onto the position on the ladder and the structure of responsibility — the difference between APA, memory parking and AVP lies not in the number of sensors but in the degree of automation and the attribution of liability. A takes a single sensor for the yardstick of capability (perception is a system capability, and fusion and algorithms matter just as much); the success rate in C lacks a unified test basis, and the mark of being close to L4 is the liability mechanism (backstop and regulation), not the success rate alone.

### 告诉 AI

Explain "intelligent parking" as "the scenario that closes the loop most easily plus a ladder on which responsibility moves step by step". Start with the three points on the simple side: low speed (usually ≤20 km/h), enclosed space (parking lines and slots are structured information) and small cost of failure — this is where L4 technology first landed for real. The functional ladder: APA (person in the car, person responsible) → remote parking (controlled from outside, solving narrow spaces) → memory parking (learns a fixed route, person briefly away but monitoring) → AVP automated valet parking (person gets out, car finds a space itself, the closest to L4); to judge the level, ask only where the person is and who backs it up. State of the industry: in 2024 the standard factory-fitment rate of APA in Chinese passenger cars was about 21% (Gaogong Intelligent Automobile Research Institute), with higher penetration on NEV models above 240,000 yuan; end-to-end large-model parking became widespread from 2026 (Huawei, BYD and others, manufacturer figures); in July 2025 BYD was the first to announce a safety and loss backstop for parking scenarios, with several companies following (manufacturer figures); the driving-side L3/L4 safety requirements have been legislated in GB 44721-2026 (in force 2027-07-01; that standard explicitly excludes automatic parking, and a dedicated parking standard is still being drafted). The liability boundary follows the product description, the manufacturer's commitment and local regulations; it is still evolving and no timetable should be predicted. Boundaries: the classification and responsibility framework belong to 745 adas-levels, perception hardware to 750 sensor-suite, algorithm routes to 755 adas-algorithm, by-wire actuation to 770 steer-by-wire and 775 brake-by-wire, and the form of the domain controller to 630 domain-controller.

### 接下来学什么

- [[role-map]] —— the next topic, "Career & Skills Map": start from looking at the organization before the job (and the last topic of the whole atlas)
- [[adas-levels]] —— a look back: the responsibility framework — every step of the parking ladder is that framework replayed at low speed
- [[sensor-suite]] —— a look back: the capability limits of the ultrasonic and surround-view pair, the parking combination

### 来源

- National Standards Full-Text Public Service Platform search page: GB 44721-2026 "Safety requirements for automated driving systems of intelligent connected vehicles" (mandatory national standard; issued 2026-07-30, in force 2027-07-01) and GB/T 44721-2024 "General technical requirements for automated driving systems of intelligent connected vehicles" (current voluntary national standard)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=44721
- Tencent News, institutional interpretation of the L3/L4 automated-driving mandatory national standard (2026-08-11; GB 44721-2026 applies to M- and N-category vehicles fitted with L3/L4 systems and explicitly does not cover automatic parking systems, for which a dedicated national standard is being drafted separately)：https://news.qq.com/rain/a/20260811A0A12W00
- Sina News, "What does the intelligent parking challenge actually test? The new national standard draws the boundary" (2026-10; the applicability boundary between GB 44721-2026 and automatic parking is drawn clearly, with parking functions covered separately by tiered requirements such as L2 combined parking assist)：https://k.sina.com.cn/article_7879996679_1d5af350706803a7re.html
- Wikipedia entry "Advanced driver assistance systems" (further reading: where parking assistance sits in the ADAS function set and the background to the classification)：https://en.wikipedia.org/wiki/Advanced_driver_assistance_systems
