## 010. ADAS Levels

- id: `adas-levels`
- 分类: `c29`

### 你可能会说

> "Every brand calls its car 'L2.9' or 'almost L3' — who actually gets to decide? And once L3 really lets you take your hands off, if something goes wrong, is it on me or on the system?"

### 是什么

ADAS levels are the framework that sorts driving automation into six grades, L0 to L5 — what they sort is not "what features the car has" but "who is responsible for the dynamic driving task". The internationally used basis is SAE J3016 (the classification standard published by SAE International), and China's counterpart is GB/T 40429-2021 "Taxonomy of driving automation for vehicles" (issued 2021-08-20, in force 2022-03-01); the two divide the six grades in broadly the same way. Between L2 and L3 runs the divide of the whole table: at L2 and below the system only assists and responsibility always rests with the driver; cross into L3 and the system takes on the driving task inside its operational design domain (ODD), while the driver steps back to being the fallback who is "ready to take over at any time".

### 详解

- Each grade is really answering two questions: who monitors the road while driving, and who carries the fallback when something goes wrong. L0 emergency assistance: warning only, or a momentary intervention (single-trigger emergency braking belongs here), with a human driving throughout; L1 partial driving assistance: handling one dimension only, lateral or longitudinal (adaptive cruise or lane centering, one of the two); L2 combined driving assistance: handling both at once (cruise plus centering), but the human still monitors the road and decides whether and for how long to use it — so continuous monitoring is the precondition for lawful use of L2, and many cars fit hands-on-wheel detection and driver monitoring (DMS) for exactly that reason; L3 conditional automation: within the ODD the system drives and the system is responsible, and the human takes over only when the system issues a takeover request; L4 high automation: within the ODD not even a takeover request is issued, and the car is safe even if the human does not respond; L5 full automation: not limited by an ODD.
- The divide is drawn between L2 and L3 because that is where the responsible party changes hands. After a crash in L2, the party responsible under traffic law is the driver, and the assistance system is only there to "assist"; in L3 the system drives within the ODD, and product liability starts moving toward the carmaker and the system — which is exactly why an L3 car's launch has to go through a new type-approval and regulatory framework rather than a reworded version of an L2 manual. Once responsibility changes, testing, insurance and crash fault attribution all have to change with it.
- The ODD (operational design domain) is the key that makes the grades land: an L3 system is "responsible" only within the conditions it declared at design time — which road types, what weather and lighting, what speed band, what geographic scope. Outside the ODD it is simply an L2 system. So before asking whether a car "is L3", ask "on which stretches of road, in what weather, up to what speed"; talk about grades without the ODD and the answer means nothing.
- "L2.9" and "almost L3" are not grades: the table has no fractional level. In the industry such phrases mean a system "whose feature experience comes close to L3 while the monitoring duty and the responsibility remain L2" — the experience may allow brief hands-off spells, but the driver is still the fallback when something goes wrong. Facing a marketing phrase, come back to those two questions: who is monitoring, and who is the fallback.
- China's pace of rollout (as of October 2026, per MIIT and official media reports): in November 2023 MIIT and three other ministries issued a notice organizing pilots for the type approval and road operation of L3 and L4 models; in June 2024 the first batch of 9 pilot consortia was announced; from 2025 the official line entered the stage of "conditionally approving production type approval for L3 models"; in February 2026 the first mandatory national standard aimed at L3 and L4 automated driving systems, "Safety requirements for automated driving systems of intelligent connected vehicles", was released for public comment. In other words, L3 in China sits at the stage of "pilot type approval" rather than "fully opened up", and the great majority of production cars on the market are still L2 and combined assistance.
- The same grade does not mean the same experience: the classification fixes a responsibility framework, not a capability floor — two systems can both be L2 and still differ widely in how smoothly lane centering holds, how much road it covers and how often it asks for a takeover. Whether a system is pleasant to use comes down to engineering measures such as how wide the ODD coverage is and how the takeover feels, not to the grade number itself.
- Boundaries: the classification answers only "who is responsible", not "how it is done" — perception hardware belongs to [[sensor-suite]] (750) and algorithm routes to [[adas-algorithm]] (755); where single functions such as AEB (automatic emergency braking) sit in the vehicle safety system belongs to [[vehicle-safety]] (310); the function and responsibility of low-speed scenarios such as parking belong to [[intelligent-parking]] (800); and the hardware form of the ADAS domain controller belongs to [[domain-controller]] (630).

### 先知道

- ADAS & Chassis（见 [[adas-chassis]]）
- Vehicle Safety（见 [[vehicle-safety]]）

### 别名

driving automation levels、automated driving levels、L0 to L5、SAE levels、driver assistance levels

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: six grades rising from L0 to L5; L0–L2 in grey are the driver’s, L3 upward in brand colour are the system’s within its ODD, with a dashed divider between L2 and L3."><defs><marker id="mk-adas-levels-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-adas-levels-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-adas-levels-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-adas-levels-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-adas-levels-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-adas-levels-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><path d="M24,206 L24,176 L82,176 L82,206 Z" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1.4"/><text x="53" y="165" text-anchor="middle" font-weight="600" fill="var(--text-2)">L0</text><path d="M82,206 L82,150 L140,150 L140,206 Z" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1.4"/><text x="111" y="139" text-anchor="middle" font-weight="600" fill="var(--text-2)">L1</text><path d="M140,206 L140,124 L198,124 L198,206 Z" fill="var(--gray-6)" stroke="var(--gray-4)" stroke-width="1.4"/><text x="169" y="113" text-anchor="middle" font-weight="600" fill="var(--text-2)">L2</text><path d="M198,206 L198,98 L256,98 L256,206 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="227" y="87" text-anchor="middle" font-weight="600" fill="var(--brand)">L3</text><path d="M256,206 L256,72 L314,72 L314,206 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="285" y="61" text-anchor="middle" font-weight="600" fill="var(--brand)">L4</text><path d="M314,206 L314,46 L372,46 L372,206 Z" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="343" y="35" text-anchor="middle" font-weight="600" fill="var(--brand)">L5</text><line x1="198" y1="26" x2="198" y2="212" stroke="var(--brand)" stroke-width="1.4" stroke-dasharray="5 5"/><line x1="16" y1="218" x2="384" y2="218" stroke="var(--gray-4)" stroke-width="1.2" marker-end="url(#mk-adas-levels-g4)"/></g></svg>
```

### 一句话

ADAS levels sort "who is responsible" rather than "what features exist": at L2 and below responsibility sits with the driver and the system only assists; cross into L3 and the system carries the driving task within the ODD while the driver becomes the takeover fallback — phrases like "L2.9" are not in the table, and looking at the responsible party is enough to keep from being spun around.

### 演示注解


Figure note: Flow view — six grades climb in order; past L2 the system carries the task.

Diagram: the new figure is a flow view of the ladder. The six grades rise from L0 to L5 and only the grade codes are labelled; L0–L2 are drawn in grey and L3 upward in the brand colour, with the vertical dashed divider between L2 and L3 — crossing that line moves responsibility for the dynamic driving task from the driver to the system.

Removed from the old figure: the function names under each step (emergency assistance, partial, combined, conditional, high, full automation), the two "monitors the road" and "carries the fallback" swimlanes, and the two footnotes "outside the ODD it falls back to assistance" and "the advertised L2.9 is not in the table" did not fit the canvas; the function names and the swimlanes are in the body points, and the L2.9 wording is in the confusable section.

Original note kept: within one grade the capability ceiling, the width of the ODD and the takeover experience differ widely, and the figure does not distinguish them; L4’s "no takeover needed" holds only inside its ODD, and outside that range it cannot operate either.

### 主线位置

当前: 1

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

#### What the grades sort: two questions run through all six

The underlying concept of driving automation levels is the "dynamic driving task": everything that has to be done to drive the car — perceiving the road, deciding, controlling direction and speed — plus the failure mitigation that follows when something goes wrong. Who executes that task, who monitors it and who carries the fallback is the real difference between the six grades. At L0 and L1 the system touches a single dimension, and L2 merges the lateral and the longitudinal but still requires the human to monitor throughout and correct at any moment; from L3 the system carries the complete driving task within the ODD, and the human turns from "operator" into "takeover fallback". So when one and the same car moves from L2 up to L3, what changes is not just software capability but the contract between human and system — which is why the classification standard spends a great deal of space defining notions such as the "takeover request" and the "minimal risk condition": they are interfaces written for the transfer of responsibility.

#### The L2/L3 divide: responsibility starts to move

L2's crash liability framework is the same as for manual driving: the driver is the responsible party, the system is only an aid, and what matters after a problem is whether the driver followed the rules of use (which is why L2 owner's manuals spell out hands-off detection and attention requirements). Hands-off detection is not a courtesy note: a torque sensor on the steering column judges whether hands are on the wheel from the torque the driver applies, with the warning threshold typically on the order of 0.3–1 N·m (a typical value, varying with each maker's calibration), and cars fitted with DMS (driver monitoring) add gaze and head-orientation checks on top — the system's role here is to check that the driver is on duty, not to drive the car well for him. L3 hands the driving task to the system within the ODD, and product liability starts shifting to the carmaker's side — the system drives within the conditions it declared, and when something goes wrong the first question is whether the system ran as designed. Changing the responsible party pulls a whole regulatory chain along with it: type approval needs stricter validation (which is exactly what the four-ministry pilot running in China since November 2023 is doing), crash fault attribution needs a new evidence chain (data recording, ODD determination), and insurance and recall logic have to change as well. This is the real reason L3 is slow to arrive: beyond the technology, it is the rebuilding of an entire infrastructure of liability and regulation.

#### The ODD: the key that makes the grades land

The ODD answers "under what conditions this system declared at design time that it can be responsible". Its dimensions include road type (highway, urban expressway, city streets), weather and lighting, speed band and geographic scope. Three corollaries: first, an L3 car counts as L3 only inside its ODD — outside that range it is L2, with function and responsibility downgraded together; second, L3 systems from different brands may cover completely different ODDs — one does only congested highway stretches while another may do city roads, so comparing them on "who is L3" means nothing; third, how wide the ODD is directly reflects engineering capability, and going from "congested highway" to "the whole city in all weather" makes perception, algorithms and validation costs climb steeply at every step.

#### China's pace of rollout and the mismatch of "L2.9"

China takes the pilot-approval route for L3 rather than opening it up outright: in November 2023 MIIT and three other ministries issued a notice selecting L3 and L4 models that meet production-ready conditions for pilots on type approval and road operation; in June 2024 the first batch of 9 pilot consortia was announced; from 2025 it entered the stage of "conditionally approving production type approval for L3 models"; and in February 2026 the mandatory national standard "Safety requirements for automated driving systems of intelligent connected vehicles" went out for public comment (all per official releases and official media reports, as of October 2026). Measured against that pace, the "L2.9", "almost L3" and "L2+" of marketing are not in the classification table — what they have in common is that the experience can be brought close to L3 while the monitoring duty and the responsible party are unchanged. As a reader, translating a marketing phrase back into the two questions "who monitors, who is the fallback" is enough to keep from being spun around.

#### Field symptoms and criteria: where the takeover chain breaks

Once the framework lands in a car, what actually goes wrong is the chain "monitor — request — take over", not the grade number itself. Three typical failures:
- Silent dropout at L2. Symptom: on a bend, in a work zone or where markings fade on a rainy night, lane centring quietly drops out while the cluster only flashes an icon, and the driver assumes assistance is still on. Criterion: the self-centring torque on the wheel disappears, the centring icon turns from lit to grey, and the car begins to drift off the lane centre — any one of the three means the system has dropped out; the action is to take over at once and slow down. Prevention: make "hands on the wheel, eyes on the road, icon lit" a pre-use check, and make dropout alerts a two-channel visual plus audible signal.
- No response to an L3 takeover request. Symptom: the HMI issues the takeover request visually, audibly and haptically (seat-belt pretension, seat vibration) and the driver does not take control. Criterion: the wheel still sees no input after the request and the DMS shows the gaze has not returned to the road; how much margin the request carries is stated by the model in its ODD declaration, and the specific time limit follows that model's owner's manual and the text of the standard. Action: the system enters the minimal risk condition (MRC) — slow down, pull over, hazard lights on; prevention: before using L3, confirm that both the driver state and the ODD conditions hold.
- Crossing the ODD boundary. Symptom: the car leaves its operational design domain (the road segment is not on the declared whitelist, or weather or speed falls outside the band) while the system still shows as active. Criterion: the road type or geofence judged from the map does not match, or the speed is outside the declared band — at that point grade and responsibility are downgraded together and "the human is responsible" again. Action: the system issues a degradation or takeover request ahead of time, and goes to the MRC if the driver does not take over; prevention: write the ODD boundary into the owner's manual and keep it visible on the HMI.

All three share one root cause: the classification gives a responsibility framework, not a capability guarantee — within one grade the width of the ODD and the takeover experience can differ widely. So whether a system can be trusted is judged by whether this chain breaks at boundary scenarios, not by the grade number in the marketing copy.

### 使用场景

**什么时候用**

- When reading a spec sheet or a launch event, use it to translate "feature names" into "who is responsible": first ask who monitors the road, then ask who carries the fallback when something goes wrong

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>The ad says "L2.9"</span><span class="mk-tag blue">go back to the responsible party</span></div><div class="mk-row between"><span class="mk-tag gray">who monitors</span><span class="mk-tag gray">who is the fallback</span></div></div>
```

- When discussing L3 models and regulatory news, use it to draw the boundary first: inside which ODD does this system count as L3, and what is it outside that range

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"This car is L3"</span><span class="mk-tag blue">ask about the ODD first</span></div><div class="mk-row between"><span class="mk-tag gray">which roads</span><span class="mk-tag gray">what weather · what speed</span></div></div>
```

**什么时候不用**

- Do not use the grade as a capability ranking: within one grade the width of the ODD and the takeover experience differ widely, and the grade number is not a scale for engineering gaps

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">L3 must be better than L2</span><span>it also depends on the ODD and calibration</span></div><div class="mk-row between"><span class="mk-tag gray">grade = a responsibility framework</span><span class="mk-tag gray">experience = engineering capability</span></div></div>
```

- Do not take "briefly hands-off" for L3: some L2 systems allow short hands-off spells but the monitoring duty is unchanged — judge by responsibility, not by a feature demo

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">hands-off = L3</span><span>responsibility still rests with the driver</span></div><div class="mk-row between"><span class="mk-tag gray">hands-off is experience</span><span class="mk-tag gray">the fallback is what the grade is about</span></div></div>
```

### 容易混淆

- vs **driver assistance and automated driving**：at L2 and below it is all "driver assistance", with responsibility on the driver; "automated driving" begins only at L3 and only within the ODD. Marketing copy often mixes the two, and coming back to the responsible party tells them apart.
- vs **L2.9 and L3**：the table has no fractional grade. "L2.9 / almost L3" describes an experience that has come close while responsibility has not moved — it is a description of L2, not a new grade.
- vs **ODD and capability**：that a car can drive a stretch of road does not mean it is "responsible" on that stretch; the driving responsibility of L3 and L4 holds only within their operational design domain, and outside it both fall back to an assistance mode.
- vs **ADAS levels and vehicle safety**：the classification governs "who drives and who is responsible"; where single active-safety functions such as AEB and lane keeping sit in the safety system, and how regulation tests them, belongs to [[vehicle-safety]] — do not read the two off one table.

### 选择题

A model is advertised as "L2.9 driver assistance, briefly hands-off on the highway". Read through the classification framework, which of the following statements holds?

- A. It is already very close to L3, so a crash on the highway should be the system's responsibility
- B. There is no L2.9 in the table — it is still L2: the monitoring duty and the fallback responsibility both rest with the driver, and "briefly hands-off" is a description of experience that does not amount to a transfer of responsibility
- C. As long as enough sensors are fitted, an L2 system automatically upgrades to L3

答案: B

解析: The classification sorts the responsible party of the dynamic driving task, not the number of features or how good the experience is. B is right: however the marketing copy is worded, as long as the monitoring duty and the fallback responsibility remain on the driver's side it is L2, and "briefly hands-off" is only a description at the level of experience. A is wrong in taking experience for grounds of a transfer of responsibility — L3's transfer of responsibility presupposes the system driving within an ODD and needs the corresponding type-approval framework behind it. C is wrong in taking hardware for the classification criterion: the classification looks at who is responsible, and however many sensors are fitted, if responsibility has not moved it is still driver assistance.

### 告诉 AI

Explain "ADAS levels" as a framework of responsibility, not a list of features. The first layer is the two questions of the classification: who monitors the road while driving, and who carries the fallback when something goes wrong; L0 emergency assistance, L1 a single dimension, L2 combined assistance but with the human monitoring throughout, L3 the system driving within the ODD and the human only as takeover fallback, L4 no takeover needed within the ODD, L5 not limited by an ODD. The second layer is the L2/L3 divide: the responsible party shifts from the driver to the system, which pulls along the whole regulatory chain of type approval, fault attribution and insurance; China's path is the four-ministry pilot on type approval and road operation from November 2023, the first batch of 9 consortia in June 2024, conditional approval of L3 production type approval from 2025, and the first mandatory national standard for L3/L4 out for public comment in February 2026 (all per official releases as of October 2026). The third layer is the ODD: the responsibility of L3 and L4 holds only within the operational design domain, and any comparison of grades has to carry the range, weather and speed conditions with it. Whenever citing an advertised figure (such as "L2.9"), point out that it is not in the classification table and is a marketing expression; do not write investment advice and do not forecast the regulatory timetable. Boundaries: perception hardware belongs to 750 sensor-suite, algorithm routes to 755 adas-algorithm, parking scenarios to 800 intelligent-parking, single active-safety functions to 310 vehicle-safety, and ADAS domain-controller hardware to 630 domain-controller.

### 接下来学什么

- [[sensor-suite]] —— next in line: once the grades are sorted out, look at what the system "sees the road" with
- [[adas-algorithm]] —— deeper: from rule pipelines to end-to-end, how algorithms push "assistance" toward "automation"
- [[vehicle-safety]] —— a look back: where single active-safety functions such as AEB sit in the safety system

### 来源

- National Standards Full-Text Public Service Platform search page: GB/T 40429-2021 "Taxonomy of driving automation for vehicles" (current; issued 2021-08-20, in force 2022-03-01; the L0–L5 six-grade division and terms such as the operational design domain are broadly consistent with SAE J3016)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=40429
- Wikipedia entry "Self-driving car" (further reading: the SAE J3016 six-grade classification and an overview of L3 regulation and pilot progress in various countries)：https://zh.wikipedia.org/wiki/%E8%87%AA%E5%8A%A8%E9%A9%BE%E9%A9%B6%E6%B1%BD%E8%BD%A6
