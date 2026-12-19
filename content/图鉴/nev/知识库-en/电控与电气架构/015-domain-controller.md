## 015. Domain Controller

- id: `domain-controller`
- 分类: `c21`

### 你可能会说

> "Everyone says a domain controller gathers the work of dozens of ECUs into one box — but who is in charge of whom? And why do some cars say five domains while others say only three?"

### 是什么

A domain controller is the part that gathers the computing and control duties previously scattered across dozens of ECUs in one functional domain into a single, more powerful controller that decides for all of them — it cuts the vehicle up by function, answering "who computes" first and then raising the new question of how software decouples across domains.

### 详解

- Its method is "annexing by functional domain": taking kindred functions such as powertrain, chassis, body, cockpit and driver assistance and changing them from "one function, one ECU" to "one domain, one controller". Sensors and data processing are thereby decoupled — an ECU is no longer bound one-to-one to a particular function, and the same sensor data can be shared by several functions.
- There is no single answer to how domains are cut: the most common in the industry is the classic five (powertrain, chassis, body/comfort, cockpit/infotainment, driver assistance/ADAS); some carmakers merge powertrain, chassis and body into one vehicle control domain to make three. The basis of the split, the naming and the degree of merging differ by maker, and the same maker changes them from generation to generation — citing any "domain list" means giving its basis, its year and whether it has actually gone into production.
- Annexing is not emptying: what a domain controller handles is centralised decision-making, while smart actuators and retained ECUs stay inside the domain (functions with low computing demand but high real-time and safety requirements usually stay in a local closed loop). Communication inside a domain mostly stays on in-vehicle networks such as CAN, and only domain-to-domain links step up to an Ethernet backbone — the network itself is not this entry's subject (see [[can-bus]], [[automotive-ethernet]]).
- The gains and the costs are two sides of one thing: the gains are centralised computing power and storage (faster software iteration and whole-vehicle OTA), a single decision layer for cross-function coordination (someone finally arbitrates drive, brake and steering together), and less harness and weight; the costs are a higher risk of single-point failure (held down by functional-safety redundancy and degradation strategies, see [[functional-safety]]), software scale and cross-domain decoupling moving up a level (the companion subjects are SOA — breaking functions into callable services — and middleware), and suppliers shifting from selling a single ECU to selling a domain controller and the software on it.
- Boundaries: the implementation of specific functions belongs to their own topics — motor control to [[motor-controller]], vehicle control to [[vcu]]; the communication network to [[can-bus]] / [[automotive-ethernet]]; safety levels and redundancy requirements to [[functional-safety]]. This entry covers only what a domain controller is and why domain control is wanted; the next approach, which swaps the dividing line from function to position, is in [[zonal-architecture]].

### 先知道

- E/E Architecture（见 [[eea-system]]）
- Electronic control unit (ECU)
- Vehicle control unit (VCU)（见 [[vcu]]）
- Functional safety（见 [[functional-safety]]）

### 别名

domain controller、DCU、domain control unit、functional domain controller、domain master

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: a central gateway on the left has five functional domains hanging in parallel on the right — powertrain, chassis, body, cockpit and driver assistance; one domain, one controller, one class of function, while smart actuators and retained ECUs stay inside each domain (small blocks in the boxes); five domains is only one common industry basis and makers divide and merge them differently."><defs><marker id="mk-domain-controller-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-domain-controller-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-domain-controller-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-domain-controller-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-domain-controller-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-domain-controller-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="10" y="69" width="112" height="104" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="66" y="125.2" font-size="12" text-anchor="middle" fill="var(--text)">Central gateway</text><rect x="152" y="22" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="41.55" fill="var(--text)">Powertrain</text><rect x="340" y="30" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="30" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="91" x2="150" y2="37" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="64" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="83.55" fill="var(--text)">Chassis</text><rect x="340" y="72" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="72" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="106" x2="150" y2="79" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="106" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="125.55" fill="var(--text)">Body</text><rect x="340" y="114" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="114" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="121" x2="150" y2="121" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="148" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="167.55" fill="var(--text)">Cockpit</text><rect x="340" y="156" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="156" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="136" x2="150" y2="163" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/><rect x="152" y="190" width="234" height="30" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><text x="168" y="209.55" fill="var(--text)">Driver assist</text><rect x="340" y="198" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><rect x="358" y="198" width="14" height="14" rx="3" fill="var(--bg-soft)" stroke="var(--gray-4)" stroke-width="1"/><line x1="122" y1="151" x2="150" y2="205" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-domain-controller-b)"/></g></svg>
```

### 一句话

A domain controller pulls "who computes" from dozens of ECUs into a few controllers, giving cross-function coordination a single decision layer for the first time — what it saves is harness and scattered computing power, and what it buys in return is a harder new question: how software decouples across domains.

### 演示注解


Figure note: Flow view — one domain controller per class of function, five domains off one gateway.

Schematic: the central gateway on the left and the five domain boxes on the right show only the relation "one domain, one class of function" and stand for neither a real domain count nor a real domain split; five domains is only one common industry basis, and makers differ in how they divide, name and merge their domains (see the body points and the sources); the small blocks at the right of each domain box stand for the smart actuators and retained ECUs that stay in the domain — a domain controller does not equal emptying the domain of ECUs; colour only distinguishes centralised decision-making from what stays local and does not rank them.

Labels dropped from the old figure are recorded here. (1) The nine-ECU grid in the old left column (motor, brake, steering, doors, A/C, lights, cockpit, radar, gateway) and its notes — each computes on its own, the block count is schematic, cross-function coordination has to go round the bus — are gone: the "before" half is carried by the evolution figure in 010, and this figure answers only "one domain, one class of function"; the original basis still holds: the block count was schematic and cross-function coordination used to go round the bus. (2) The small line under each old domain block (e-drive and torque, brake and steering, doors and lights, screen and voice, perception and decision) is gone — six labels cannot hold a per-domain function list, and the function family of each domain is in the body points. (3) The old bottom conclusion bar — domain control solves who computes first and then how software decouples across domains — and its sub-note (harness and computing power are saved while single-point failure and software decoupling move up) are gone: they are the conclusion of the whole card, carried by the one-line summary and the body points. (4) The old note that the domain split differs by maker is kept in the paragraph above.

How to read it: the five arrows fan out from one gateway, one to each domain — a domain computes one class of function only; the small blocks inside the boxes show the domain does not empty out its local ECUs.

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

#### "Who computes": why the ECUs' work has to be gathered up first

The arithmetic of a distributed architecture is simple: functions grow, so ECUs grow. Bosch's official technology page states the present situation as "today's E/E architectures consist of more than a hundred controllers", and its IAA 2025 press material puts it more concretely — intelligence is currently "sometimes distributed across more than 100 separate controllers" (retrieved as of October 2026). Once controllers multiply, the cost lands in three places. First, the harness: industry articles give the historical basis of roughly 80 ECUs and 1,900 communication buses with a total length of 4 km on the 2000 Mercedes-Benz S-Class, while the Audi Q7 and Porsche Cayenne launched in 2007 went past 6 km of bus length and over 70 kg of bus weight (a statistical basis retold by EE Times China, 2022-01-28). Second, tight hardware-software coupling — each ECU is bound hard to one particular function, so adding a function often drags hardware and software changes through several links, and control-layer software cannot be pushed down by OTA at all. Third, bandwidth: a single driver-assistance radar or camera sensor already produces more than 100 Mbyte/s.

A domain controller attacks the first of those: it gathers the computing for kindred functions onto one more powerful processor and decouples sensors from data processing. The old structure of "each function computing inside its own box" becomes "compute once inside a domain, then send the result back to the actuators".

#### "How domains are cut": no single answer, so ask for the basis before believing it

The most common list in the industry comes from retellings of Bosch's roadmap: powertrain (Powertrain), chassis (Chassis), body/comfort (Body/Comfort), cockpit/infotainment (Cockpit/Infotainment) and automated driving (ADAS) — the five domains people usually name (EE Times China, 2022-01-28). But once it goes onto a real car, the list changes.

One verifiable production example is the E3 architecture of Volkswagen's MEB platform: it cuts the vehicle into three domains — vehicle control ICAS1, intelligent driving ICAS2 and smart cockpit ICAS3. The state of delivery has to be stated at the same time: a third-party research institute's basis of September 2022 notes that ICAS1 and ICAS3 had been developed and fitted to models such as the ID.3 and ID.4, while ICAS2 was not yet finished, with driver-assistance functions still carried by distributed ECUs plus ICAS1 — "three domains" on an architecture list does not mean all three have gone into production.

The second example is Huawei's CC (computing + communication) architecture: again three domains — intelligent driving MDC, smart cockpit CDC and vehicle control VDC — each with its own operating system (AOS / HOS / VOS); the architecture was shown publicly on the basis given at the Beijing auto show in September 2020, positioned at the time as a whole-vehicle architecture for later production.

The third example does not divide by function at all: the Tesla Model 3 (launched 2017) redraws its domains as a central computing module (CCM) plus front, left and right body control modules, so a domain controller looks after "the parts nearest to it" rather than "every part of the same kind across the vehicle" (a third-party research institute's compiled basis). Even the premise of dividing by function is therefore not the only practice.

So with any domain list, ask three things first: whose basis it is, which year's version it is, and whether it is a plan or something already in production.

#### The gains and the costs of merging are two sides of one thing

There are three gains. First, centralised computing power and storage: Bosch puts "centralised processing and OTA updates become possible" directly among the benefits of a centralised architecture; software functions move from dozens of boxes onto a few computers, and only then do iteration and whole-vehicle OTA become an engineering-feasible path. Second, cross-function coordination gains a single decision layer: when drive, brake and steering belong to three different domains, coordination has to cross domains; gathered into one vehicle control domain, cross-function logic such as torque distribution and thermal management has somewhere to be decided as a whole. Third, harness and weight fall: Bosch compared its own theoretical harness model and concluded that if every peripheral ECU, sensor and actuator were wired straight to a central computer the harness would only grow and the topology would be unreasonable, and that only with a centralised node is the topology simplified; on Tesla's account the Model S harness was about 3 km and the Model 3 was cut to about 1.5 km (a third-party research institute's September 2021 report basis, not official acceptance data).

There are three costs too, and they come from the same source as the gains. First, single-point failure: the more a single controller covers, the wider the impact when it fails, and that has to be held down by functional-safety redundancy and degradation strategies — a bill centralisation runs up in design (see [[functional-safety]]). Second, software scale and the difficulty of cross-domain decoupling move up a level: the functions are centralised, but breaking previously independent software into composable services (SOA, middleware) is another discipline, and poor coordination produces the situation where the hardware is centralised and the software is harder to change than before. Third, the supplier's role changes: Tier 1s move from selling a single ECU to selling a domain controller and the platform software on it — Bosch listing its vehicle computer alongside companion platform software (such as a vehicle runtime environment and middleware) as product lines is a picture of exactly that turn; a domain controller also gathers different suppliers' software modules onto one piece of hardware, moving the responsibility for integration up a layer. How the host hardware is chosen once several suppliers' software shares one board, and how partition isolation and thermal design are done, are engineering questions inside the controller that this entry does not expand — here only the system cost of "integration and failure responsibility moving up" is recorded.

One more thing to remember: domain centralisation does not mean zero ECUs. A compiled industry basis shows that a production Volkswagen ID.4 still has about 52 ECUs, roughly twice as many as a Tesla Model Y of the same period (an EE Times China signed article citing Ping An Securities Research Institute's compilation, retrieved as of October 2026). What a domain controller annexes is decision-making; it does not take every actuation and local closed loop into its own belly.

#### Failure criteria: why one dead domain controller takes a whole area with it

A domain controller swaps "one function, one box" for "one box, one domain", so the blast radius of a fault turns from a dot into an area. On site the key is to separate "the domain controller itself is broken" from "the domain controller is being dragged down by power or communication" — the two call for completely different orders of work.

- Domain-controller power or communication anomaly: the symptom is several functions in the same domain failing or reporting errors together (for example the cockpit screen, voice and A/C panel all going dark) while functions outside the domain are fine. The criterion is that the fault codes cluster on that domain controller and its downstream nodes, that UDS reads communication-timeout or undervoltage codes (the communication service timeouts defined by ISO 14229-1: P2Server defaults to 50 ms and P2*Server to 5000 ms, with actual values per the project diagnostic specification; how the timeout is counted and how sessions are managed belong to the diagnostic protocol layer — this entry takes only these thresholds as criteria), and that a power-cycle brings a brief recovery followed by the fault returning, which rules out a one-off software glitch. The order of work is system-level: first separate "the whole domain went down together" from "one node inside the domain is reporting", and for the former check that controller's permanent and ignition supplies, ground points and connectors before replacing it; how supplies and connectors are measured is engineering troubleshooting that this entry does not expand. Prevention is ASIL decomposition and redundancy per ISO 26262:2018 "Road vehicles — Functional safety", with the Chinese counterpart being the GB/T 34590-2022 "Road vehicles — Functional safety" series.
- The quantified thresholds should be known by heart: the higher the safety goal a domain controller carries, the harder the hardware metrics. ISO 26262:2018 requires, for ASIL D random hardware failures, a single-point fault metric SPFM ≥ 99% and a latent-fault metric LFM ≥ 90% (ASIL C: 97% and 80%; ASIL B: 90% and 60%); the field criterion is that safety-related faults must not be swallowed by "the same chain", the action is to add redundant channels or a degradation strategy, and prevention is to allocate safety mechanisms against these figures at the architecture stage.
- Cross-domain lag after upgrading one domain's software alone: the symptom is that only one domain's software was updated, yet cross-domain coordination becomes sluggish or the message order changes (for example the torque request and brake feedback no longer line up in time). The criterion is that the bus log shows that cross-domain message's period or order differing from before the update, and that rolling back to the old version restores it. The action is to roll back first and then check the cross-domain interface version; prevention is to bring cross-domain interface versions and timeout parameters into change management and to run cross-domain integration before an update, not to validate the single domain alone.

### 使用场景

**什么时候用**

- When you read advertising such as "this car uses five domains / three domain controllers", first translate it into "whose basis, which year, delivered or not" before judging

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Advertised: three domain controllers</span><span class="mk-tag blue">ask for the basis</span></div><div class="mk-row between"><span class="mk-tag gray">whose split · which year</span><span class="mk-tag orange">planned or in production?</span></div></div>
```

- To judge whether a car is really domain-centralised or is "distributed ECUs plus a gateway", look at whether the domain's functions are gathered into one controller or are still handled piecemeal by a pile of small boxes

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>The domain has a name</span><span class="mk-tag blue">look where the function sits</span></div><div class="mk-row between"><span class="mk-tag gray">decisions in one controller</span><span class="mk-tag gray">or scattered across ECUs</span></div></div>
```

**什么时候不用**

- Do not use the domain controller to explain a battery catching fire or smoking: that is chemical safety such as thermal runaway, and the line of defence is inside the pack, not at the electrical architecture layer

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">using domain control to explain thermal runaway</span><span>two systems</span></div><div class="mk-row between"><span class="mk-tag gray">Battery safety</span><span class="mk-tag gray">see the Traction Battery topic</span></div></div>
```

- Do not use "fewer domains" directly as a measure of advancement: with different bases of division, neither domain counts nor ECU counts can be compared side by side

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">three domains beat five</span><span>domain count is not a ranking</span></div><div class="mk-row between"><span class="mk-tag gray">Compare like with like</span><span class="mk-tag gray">same basis · same generation · same delivery state</span></div></div>
```

### 容易混淆

- vs **Zonal controller (split by position)**：a domain controller cuts by function — parts in the same domain may be spread all over the body; a zonal controller cuts by physical position and wires nearby, so one zone can carry body, chassis and powertrain work at once. The former answers "who computes", the latter answers "how the wiring gets short"; in a central-computing-plus-zonal architecture the two usually coexist rather than replace each other (see [[zonal-architecture]]).
- vs **Central computing platform**：domain control is "one per domain", central computing is "one for the whole vehicle", and the notion of a functional domain fades into a general-purpose computing platform. Domain centralisation is the stop on the way to central computing, not the terminus — conflating the two turns "ECUs still left inside the domain" into a design defect (see [[eea-evolution]]).
- vs **A single ECU (including smart actuators)**：the domain is not emptied. Functions with modest computing demand but high real-time and safety requirements usually stay in a local closed loop, done by an ECU or a smart actuator; what a domain controller does is centralised decision-making and cross-function coordination, not recomputing everything inside the domain.
- vs **Gateway**：a gateway only converts protocols and routes (moving data between different buses and network segments) and does not change where decisions belong; a domain controller both converts protocols inside its domain and gathers the domain's sensor information, computes a result and sends it down to the actuators — "does it compute" is the line between them.

### 选择题

A model's promotional material says "this car uses three domain controllers to achieve centralised control across the whole vehicle". Which of the following ways of judging it is the most reasonable?

- A. Three domains are more centralised than five, so integration is higher and the design more advanced
- B. First establish which three domains they are, who defined them, which year's version it is and whether they are planned or already in production, then check whether those domains' functions really are gathered into one controller
- C. As long as you cannot find dozens of separate ECU boxes in the car, a centralised architecture has been achieved

答案: B

解析: The number of domains is not a criterion of advancement. The E3 architecture of Volkswagen's MEB platform nominally has three domains — vehicle control (ICAS1), intelligent driving (ICAS2) and smart cockpit (ICAS3) — yet a third-party research institute's September 2022 basis shows ICAS2 was not yet finished, with driver-assistance functions still carried by distributed ECUs plus ICAS1: three domains on a list does not mean three domains delivered. A makes the mistake of ranking by domain count; C equates domain centralisation with a fully centralised architecture, which are different stages of the evolution — and domain centralisation does not empty the domain of ECUs and smart actuators.

### 告诉 AI

Explain "domain controller" in four layers: ① it gathers the computing and control duties previously scattered across dozens of ECUs in one functional domain into a single controller, solving "who computes" first and then raising "how software decouples across domains"; ② there is no single basis for how domains are cut — the classic five (powertrain, chassis, body, cockpit, driver assistance) and three (vehicle control, intelligent driving, smart cockpit) are both common, makers differ in naming and degree of merging, and when citing a specific carmaker's architecture give the platform or model, the year and the source, and say whether it is planned or already in production; ③ the gains are centralised computing power and storage (software iteration and whole-vehicle OTA), a single decision layer for cross-function coordination, and less harness and weight; the costs are a higher risk of single-point failure, software scale and cross-domain decoupling moving up a level, and Tier 1s shifting from selling ECUs to selling domain controllers and software; ④ strictly distinguish the domain controller (split by function) from the zonal controller (split by position), and make clear that domain centralisation does not empty the domain of ECUs. State the boundary: how the domain controller's host hardware is chosen, how partition isolation is done once several suppliers' software shares one board, and how thermal and power design are handled, are engineering questions inside the controller that this entry does not expand — only the system cost of "integration and failure responsibility moving up" is recorded. When quoting figures such as ECU counts or harness lengths, give the source and the date; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average; do not rank carmakers' architectures, predict which route wins, or write investment advice.

### 接下来学什么

- [[zonal-architecture]] —— the next approach: the dividing line moves from "by function" to "by position"
- [[eea-evolution]] —— step back to the whole evolution line: from distributed to domain centralisation, then to central computing

### 来源

- Bosch Mobility, "Vehicle-centralized, zone-oriented E/E architecture with vehicle computers" (Bosch official technology page; retrieved as of 2026-10; "today's E/E architectures consist of more than a hundred controllers", moving from domain-specific architectures to vehicle-centralised and zone-oriented ones, and centralised nodes making the harness shorter with lower cost and weight)：https://www.bosch-mobility.com/en/mobility-topics/ee-architecture/
- Bosch Media Service, IAA 2025 press material (2025; "intelligence will be concentrated in a few high-performance computers instead of being distributed across what are sometimes more than 100 separate controllers today"; centralised processing and OTA updates become possible; zone-level controllers handle communication aggregation and conversion)：https://www.bosch-presse.de/pressportal/de/media/asset/pi_11995_en_iaa2025_bosch_kompakt_v4.pdf
- Bosch Media Service, "Bosch Tech Day 2024" press release (2024; moving from domain-specific E/E architectures to vehicle-centred, zone-oriented ones; a cockpit and ADAS integration platform fusing infotainment and driver assistance onto one SoC)：https://www.bosch-presse.de/pressportal/de/en/bosch-tech-day-2024-266304.html
- EE Times China, "The evolution of automotive E/E architectures" (2022-01-28; the classic five-domain split on Bosch's roadmap basis, the domain controller (DCU) as the core of a functional domain, about 80 ECUs and 1,900 buses totalling 4 km on the 2000 Mercedes-Benz S-Class, over 6 km of bus length and over 70 kg of bus weight on the Audi Q7 and Porsche Cayenne launched in 2007, Volkswagen MEB's three domains, Huawei's CC architecture, Tesla's Model Y claimed to bring the harness under 100 m, and Bosch's theoretical harness-model comparison)：https://www.eet-china.com/mp/a107865.html
- GlobeNewswire, "Intelligent Vehicle E/E Architecture Research Report, 2022" (2022-09-13; Volkswagen's E3 architecture consists of three domain controllers — vehicle control ICAS1, intelligent driving ICAS2 and smart cockpit ICAS3 — with ICAS1 and ICAS3 already fitted to models such as the ID.3 and ID.4 while ICAS2 was not yet developed, driver-assistance functions being carried by distributed ECUs plus ICAS1)：https://www.globenewswire.com/news-release/2022/09/13/2515252/0/en/Intelligent-Vehicle-E-E-Architecture-Research-Report-2022.html
- Yahoo Finance / Reportlinker, "Intelligent Vehicle E/E Architecture and Computing Platform Industry Research Report, 2021" (2021-09-01; the third-party statistical basis of about 3 km of harness on the Tesla Model S and about 1.5 km on the Model 3; Huawei's CC architecture with its three domain controllers MDC / VDC / CDC and AOS / HOS / VOS)：https://finance.yahoo.com/news/intelligent-vehicle-e-e-architecture-100100102.html
- EE Times China, "Comparing the E/E architectures of major carmakers" (retrieved as of 2026-10; citing Ping An Securities Research Institute's compilation — the Tesla Model 3 built from a central computing module (CCM) plus front, left and right body control modules, the Volkswagen ID.4 with 52 ECUs, about twice as many as a Tesla Model Y, and Volkswagen's E3 rollout plan)：https://www.eet-china.com/mp/a176000.html
- Sina Finance republishing Jian Yue Car Review (2020-09-29; Huawei's public basis at the Beijing auto show in September 2020 — the CC architecture's three domains MDC / CDC / VDC and three operating systems AOS / HOS / VOS, with sensors and actuators connecting to distributed gateways nearby to form a ring network)：https://finance.sina.cn/chanjing/gsxw/2020-09-29/detail-iivhuipp7193736.d.html
