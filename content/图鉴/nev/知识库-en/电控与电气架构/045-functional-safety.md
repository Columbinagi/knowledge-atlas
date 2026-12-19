## 045. Functional Safety (ISO 26262)

- id: `functional-safety`
- 分类: `c24`

### 你可能会说

> "Supplier documents are full of ASIL B and ASIL D, plus FTTI and safe state — how does a hazard list decide whether dual-core lockstep is needed? And what are those three E-Gas monitoring levels actually guarding against?"

### 是什么

Functional safety is a ruler that converts "how severe the consequence of a failure is" into "how much development work is required" — ISO 26262 first draws the boundary of the item, performs a hazard analysis and risk assessment (HARA), and rates every hazardous event on the three dimensions of severity S, exposure E and controllability C to arrive at an ASIL (A–D) or QM (development under normal quality management is enough, with no extra functional safety requirements); that level then decides the safety goal, the functional safety concept, the technical safety requirements, the hardware and software safety mechanisms, and how strict verification and validation must be. What it governs is not "is the function good to use" but "it must not hurt anyone even when it fails".

### 详解

- What it governs is "malfunctioning behaviour", not "insufficient performance": ISO 26262-1:2018 defines functional safety as "absence of unreasonable risk due to hazards caused by malfunctioning behavior of E/E systems"; it also states explicitly that it does not address hazards related to electric shock, fire, smoke, heat, radiation, toxicity, flammability, reactivity, corrosion, release of energy and similar hazards — unless those hazards are directly caused by the malfunctioning behaviour of E/E systems. That exclusion alone draws the division of labour between this entry and [[hv-safety]] and [[battery-system]].
- One ruler measures down to system, hardware and software: an ASIL is not a pass or fail line but a scale of strictness — the higher the level, the stricter the required methods, the more complete the diagnostic coverage and the more independent verification. The same function can be implemented in completely different ways in different projects, but every one of them has to answer "why the strictness of this level is sufficient".
- Two kinds of failure are treated separately: random hardware failures come from physics (particle strikes, aging, electromagnetic interference) and cannot be eliminated, only driven down to an acceptable probability by mechanisms; systematic failures come from design and process defects (missed requirements, software logic errors, process deviation) and are reproducible and removable, and can only be blocked by the development process and verification. Functional safety covers both, which is where it parts company with a reliability metric that only counts the probability of random failure.
- The deliverable is a traceable argument: hazard -> safety goal -> functional safety requirement -> technical safety requirement -> safety mechanism -> verification evidence, all converging into a safety case, with every step traceable one level up. The safety lifecycle also extends into production, operation, service and decommissioning — it does not end when verification is done.
- Boundaries: this entry covers only the ruler of functional safety and its mechanisms; the risk of being attacked belongs to [[automotive-cybersecurity]], how the torque monitoring chain runs through the vehicle to [[torque-request]], and high-voltage safety (electric shock and protection) to [[hv-safety]].

### 先知道

- E/E architecture（见 [[eea-evolution]]）
- Domain controller（见 [[domain-controller]]）
- Vehicle control unit (VCU)（见 [[vcu]]）
- Torque request（见 [[torque-request]]）

### 别名

functional safety, ISO 26262, automotive functional safety, functional safety development, ASIL

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: four steps top to bottom — HARA rates severity S, exposure E and controllability C, the result is an ASIL A–D or QM, which sets a safety goal with an FTTI and finally the safety mechanisms and verification; two notes on the right give the boundary rules (S0 or E0 is always QM, and only S3 + E4 + C3 reaches ASIL D)."><defs><marker id="mk-b7-045-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-045-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-045-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-045-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-045-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-045-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="18" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="38.55" text-anchor="middle" fill="var(--text-2)">HARA: S / E / C rating</text><rect x="14" y="74" width="210" height="32" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="2"/><text x="119" y="94.55" text-anchor="middle" fill="var(--text-2)">ASIL rating: A–D or QM</text><rect x="14" y="130" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="150.55" text-anchor="middle" fill="var(--text-2)">Safety goal (with FTTI)</text><rect x="14" y="186" width="210" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="119" y="206.55" text-anchor="middle" fill="var(--text-2)">Safety mechanisms → V&amp;V</text><line x1="119" y1="50" x2="119" y2="72" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><line x1="119" y1="106" x2="119" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><line x1="119" y1="162" x2="119" y2="184" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-045-b)"/><rect x="244" y="58" width="142" height="26" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="315" y="75.2" font-size="12" text-anchor="middle" fill="var(--text-2)">S0 or E0 → QM</text><rect x="244" y="96" width="142" height="26" rx="6" fill="var(--surface)" stroke="var(--text-3)" stroke-width="1.2"/><text x="315" y="113.2" font-size="12" text-anchor="middle" fill="var(--text-2)">S3+E4+C3 → ASIL D</text><line x1="226" y1="71" x2="242" y2="71" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/><line x1="226" y1="109" x2="242" y2="109" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 3"/></g></svg>
```

### 一句话

Functional safety is not a grade label stuck on a product but a ruler — it first measures "how severe the consequence of a failure is" into an ASIL, and then uses that level to decide how much diagnostics, redundancy and verification the development has to pay for; the higher the level the stricter the requirements, and the goal is always "it must not hurt anyone even when it fails".

### 演示注解


Figure note: Flow view — HARA rates S, E and C into an ASIL, which then sets the safety goal.

Schematic: the chain shows only the sequence from the concept phase to verification and validation and does not represent every work product and iteration path of a real project; the ASIL table is ISO 26262-3:2018 clause 6 and Table 4, and this entry shows only where the three inputs come from plus two boundary rules (S0 or E0 is always QM; only S3 + E4 + C3 reaches ASIL D), without expanding it cell by cell. The three inputs are rated as S0–S3 (no injuries to life-threatening or fatal), E0–E4 (incredibly unlikely to high) and C0–C3 (generally controllable to difficult or uncontrollable). The mechanisms listed are common means (dual-core lockstep, an independent watchdog, redundant sensors and power supply), not a scheme prescribed by the standard, and which ones are used is decided by each project's technical safety requirements; the safe states include power derating, limp-home and cutting traction, and the drive side adds three-level torque monitoring (E-Gas). The higher the ASIL, the stricter the development and verification requirements, and QM does not mean unsafe; the two boundary notes stand side by side and do not imply any order between them.

### 主线位置

当前: 3

标题: Where this term sits in the "E/E Architecture" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the architecture changes —— from distributed ECUs to domain controllers, then to central computing and zonal controllers
2. How the car communicates —— CAN, automotive Ethernet, LIN/FlexRay and the wiring harness
3. How safety is assured —— functional safety and cybersecurity
4. How a command travels —— from the pedal request to torque arbitration
5. How power is split —— vehicle power distribution and circuit protection
6. How the car reports faults —— fault codes, diagnostic services and OBD

### 正文分点

#### How the three dimensions S, E and C convert into an ASIL

The input to HARA is "the failure mode of a function multiplied by the operating scenario". The method is to first imagine how each function can go wrong — too high, too low, stuck, delayed, absent — then place that failure into a concrete operating scenario to form a hazardous event, and then rate that event independently on three dimensions: severity S (S0 no injuries / S1 light to moderate injuries / S2 severe and life-threatening, survival probable / S3 life-threatening to fatal, survival uncertain), exposure E (E0 incredibly unlikely / E1 very low / E2 low / E3 medium / E4 high) and controllability C (C0 generally controllable / C1 simply controllable / C2 normally controllable / C3 difficult to control or uncontrollable). Once the three are rated, the standard's table gives that event its single conclusion: QM, ASIL A, B, C or D — the descriptions of the levels and the way the table is read follow ISO 26262-3:2018 clause 6 and its Table 4.

There are three hard rules for reading the table: S0 or E0 is always QM; only the cell S3 + E4 + C3 falls into ASIL D; and for a level to climb, "severe consequence, common scenario and hard to control" must all hold at once, with any relief in one of them dropping the level. Nor does QM mean "unsafe" — it means this hazardous event can be developed under normal quality management, without the extra functional safety requirements; a low score from the ruler is the basis for saving unnecessary cost, not an excuse for exemption.

The level finally lands on the safety goal: every hazardous event of ASIL A or above must have a safety goal, worded in functional language to describe the behaviour to be achieved or avoided and without naming a technical solution; similar safety goals may be merged, and the merged goal takes the highest ASIL among them. A safety goal also carries a time attribute — the safe state has to be reached within the fault tolerant time interval (FTTI), or the hazard occurs before the system has finished degrading. This is also why the diagnostic mechanisms downstream all compete at the level of "a few tens of milliseconds".

#### Two kinds of failure, two kinds of remedy: why mechanisms cannot rely on redundancy alone

The probability of random hardware failure cannot be taken to zero, and what engineering can do is drive it down to an acceptable level: add ECC correction to memory, make the processor core dual-core lockstep (a main core and a shadow core execute the same instruction stream in step, with hardware comparing their outputs cycle by cycle, so a one-bit difference raises an error and triggers a safety response), add independent monitoring of clock and supply, and use an independent watchdog to watch the program flow. "Independent" is the key word here — a safety watchdog normally uses an independent clock source and requires the dog to be fed on a predefined sequence or within a time window, so that a program that has run away cannot fool the monitor by happening to execute the feed code; if monitor and monitored share the same clock and the same power supply, one common-cause failure takes both away and the mechanism is decoration.

Systematic failures take the other road: they come from defects in the requirements, design, implementation and verification process, are reproducible and removable, and depend on the development process itself — traceable requirements, reviewed designs, coding rules and test coverage for software, failure mode analysis for hardware. So the answer of functional safety is never "fit a few more sensors" but mechanisms and process walking on two legs.

Mechanisms at system level land in two further places: redundant sensors and a redundant power supply (so that no single point of failure remains, while diversity and physical separation reduce common-cause failures), and the safe state (power derating, limp-home, cutting traction). Choosing the safe state is itself a design decision — whether to let the car still crawl to the roadside or to cut traction at once depends on which consequence is more acceptable under that safety goal, and leaving the driver a chance to stay in control is exactly what the C dimension of HARA assesses.

#### The classic answer on the drive side: multi-level torque monitoring

The most typical consequence of a powertrain failure is "unintended torque" — the car accelerating by itself or losing power by itself — and because the consequence is severe, the scenario common and the driver unable to take control within a short time, it almost inevitably lands at a high ASIL. The widely adopted industry practice is layered monitoring, standardised in a document drawn up jointly by several European vehicle manufacturers and suppliers (the E-Gas monitoring concept), whose public version divides monitoring into three levels: Level 1, the function level, computes the requested torque and executes it, covering the function implementation, component monitoring and input/output diagnostics; Level 2, the function monitoring level, does not repeat the algorithms of the function level but independently checks its results — for example comparing the requested torque with a calculated permissible torque, or monitoring vehicle acceleration — using plausibility checks and diverse redundancy to judge whether the function level has departed, and triggering a system reaction as soon as an anomaly is found; Level 3, the controller monitoring level, stands outside the function controller and uses a question-and-answer procedure to check whether the program is being executed correctly and whether memory and hardware are sound, the layer that still works when the function controller itself is the problem.

The meaning of these three levels is not just "one more layer of insurance" but a safety decomposition: the function implementation software is developed to normal quality requirements while monitoring and safety measures are developed to the high ASIL of that hazardous event, which controls development cost without sacrificing safety — and that is why layered monitoring is applied again and again in body, transmission and three-electric systems. On a new energy vehicle the object being monitored is the torque command chain: how a pedal request becomes a torque, who arbitrates, and whether execution goes out of bounds — that chain itself is set out in [[torque-request]].

#### The Chinese counterpart: the GB/T 34590 series and its companion standards

The main line of functional safety standards in China is the GB/T 34590 series, Road vehicles — Functional safety, whose current edition is the 2022 version, issued 2022-12-30 and implemented 2023-07-01, replacing the 2017 edition, with each part corresponding one to one with a part of ISO 26262 and adopted by modification (MOD) — for example Part 3, Concept phase, is a modified adoption of ISO 26262-3:2018 and specifies exactly the three blocks of item definition, hazard analysis and risk assessment, and functional safety concept. So when reading a domestic project document, "GB/T 34590.3" and "ISO 26262-3" refer to the same set of concept phase requirements.

Companion standards land the requirements on specific products and on auditing: GB/T 43254-2023, Functional safety requirements and test methods for drive motor systems for electric vehicles (issued 2023-11-27, implemented 2024-06-01, citing GB/T 34590.1 to 34590.12-2022), gives requirements and test methods for e-drive systems; the GB/T 43253 series, Road vehicles — Functional safety audit and assessment method, is in four parts covering general requirements, concept phase and system level, software level and hardware level, and is used for audit and assessment; and on the safety of the intended functionality side there is GB/T 43267-2023, Road vehicles — Safety of the intended functionality (issued and implemented 2023-11-27, a modified adoption of ISO 21448:2022).

### 使用场景

**什么时候用**

- When you see statements such as "this system meets ASIL D", use it to press for detail: which hazardous event was rated, what was assessed for S, E and C, and what the corresponding safety goal is

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Claim: "meets ASIL D"</span><span class="mk-tag blue">ask three things</span></div><div class="mk-row between"><span>Which hazardous event · what S/E/C ratings</span><span class="mk-tag orange">what the safety goal is</span></div></div>
```

- When reading functional safety requirements documents for an e-drive or three-electric system, use it to understand why a particular monitoring function or safe state was written in — the safety goal and the FTTI are where those requirements come from

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Requirement: "reach the safe state within 20 ms"</span><span class="mk-tag blue">trace one level up</span></div><div class="mk-row between"><span>Hazardous event</span><span class="mk-tag gray">safety goal · FTTI</span></div></div>
```

**什么时候不用**

- Do not use functional safety to explain an incident where "the function worked but was not good enough": that falls within safety of the intended functionality, SOTIF, which is about functional insufficiency in the absence of a failure and reasonably foreseeable misuse

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Misidentification of a target causing a wrong action</span><span class="mk-tag red">≠ functional safety</span></div><div class="mk-row between"><span class="mk-tag gray">The system is not broken, it just cannot do it</span><span class="mk-tag gray">belongs to SOTIF</span></div></div>
```

- Do not treat an ASIL as a rating of a product, a carmaker or a whole vehicle: it rates the strictness of a single hazardous event, QM does not mean "unsafe", and ASIL D does not mean "this car is safer"

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">ASIL D = a more premium / safer vehicle</span><span>the object being rated is wrong</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">one level per hazardous event</span></div></div>
```

- Do not use functional safety to explain electric shock protection and thermal runaway: the standard itself excludes such hazards from its scope unless they are directly caused by the malfunctioning behaviour of E/E systems

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Explaining shock / fire with functional safety</span><span>outside this entry</span></div><div class="mk-row between"><span class="mk-tag gray">High-voltage safety</span><span class="mk-tag gray">battery chemistry safety</span></div></div>
```

### 容易混淆

- vs **Safety of the intended functionality (SOTIF)**：functional safety governs "the system is broken" — hazards caused by the malfunctioning behaviour of E/E systems; SOTIF governs "the system is not broken, but the function is insufficient or use goes beyond the design" — an insufficiently defined intended functionality specification, performance limitations of the implementation, and reasonably foreseeable misuse. ISO 21448:2022 states explicitly that it does not apply to faults already covered by the ISO 26262 series, so the two are complementary rather than substitutes (the Chinese counterpart is GB/T 43267-2023).
- vs **Cybersecurity**：functional safety deals with non-malicious failures; cybersecurity deals with deliberate external attacks, unauthorized access and tampering. The former relies on diagnostics and redundancy, the latter on threat analysis together with protection, monitoring and response (see [[automotive-cybersecurity]]).
- vs **Reliability**：reliability is about "the probability of not failing" and faces the statistics of random failure; functional safety is about "will a failure hurt anyone" and covers systematic failures in addition to random hardware failures. A very reliable system can still hurt someone on failure because of one badly designed safe state; conversely, a low failure rate cannot replace a functional safety argument.
- vs **High-voltage safety**：high-voltage safety prevents a drive voltage of several hundred volts from "going where it should not", and assesses electrical protection such as insulation, interlock and crash power-off (see [[hv-safety]]); functional safety prevents the malfunctioning behaviour of E/E systems. The two meet at the exclusion clause in the standard's scope: electric shock hazards are not governed by functional safety itself unless they are caused by the malfunctioning behaviour of E/E systems.

### 选择题

One hazardous event of an e-drive system is rated S3, E4, C3 and HARA gives ASIL D. Which of the following statements is correct?

- A. It shows the whole vehicle has the highest safety level and is safer than a model rated at ASIL B
- B. This hazardous event has a fatal consequence, a common triggering scenario and no driver controllability, so it demands the strictest development and verification; what actually drives the hardware and software requirements is the safety goal derived from it, not the four characters "ASIL D" themselves
- C. ASIL D means the standard requires dual-core lockstep plus an independent watchdog, and the scheme is prescribed by the standard

答案: B

解析: The ASIL is looked up for each hazardous event from the three dimensions S, E and C in ISO 26262-3 (Table 4), and S3 + E4 + C3 falls exactly into the highest cell of that table, the only cell that reaches ASIL D. It is not a whole-vehicle rating (A gets the object of the rating wrong), nor does it prescribe a technical solution — what the standard gives is the goal and the strictness to be reached, while whether lockstep, ECC, redundancy or some other mechanism is used is decided by the derived technical safety requirements (C confuses "what to do" with "how to do it reliably"). The safety goal is the source of every requirement downstream, and it is the first thing to look for when reading a document.

### 告诉 AI

When explaining "functional safety ISO 26262", follow the logic of this ruler: first draw the boundary of the item, then perform a hazard analysis and risk assessment (HARA), rate each hazardous event on the three dimensions of severity S, exposure E and controllability C to arrive at an ASIL (A–D) or QM, and then go in order through the safety goal, the functional safety concept, the technical safety requirements, hardware and software safety mechanisms, and verification and validation with the safety case. When describing the S/E/C gradings and the rules for reading the ASIL table, cite ISO 26262-3:2018 clause 6 and Table 4 rather than drawing the mapping from memory; the key conclusions are "S0 or E0 is always QM", "only S3 + E4 + C3 reaches ASIL D" and "the higher the ASIL, the stricter the development and verification requirements". For mechanisms use dual-core lockstep, an independent watchdog, redundant sensors and a redundant power supply, and the safe state (power derating / limp-home / cutting traction); describe multi-level torque monitoring on the drive side as the three levels of the E-Gas monitoring concept (function level, function monitoring level, controller monitoring level), and make clear that the layering exists for safety decomposition and cost control, not because the standard prescribes a scheme. For the Chinese counterpart, note that the GB/T 34590 series is the 2022 version (issued 2022-12-30, implemented 2023-07-01) as a modified adoption of ISO 26262:2018, and that e-drive products have GB/T 43254-2023 in addition. Draw three boundaries clearly: safety of the intended functionality (ISO 21448 / GB/T 43267-2023) covers functional insufficiency in the absence of failure and reasonably foreseeable misuse; cybersecurity (ISO/SAE 21434) covers being attacked; and reliability covers the probability of random failure, which is a different goal from functional safety. Do not judge which company does safety better and do not write investment advice; where no authoritative figure can be found, write "not disclosed".

### 接下来学什么

- [[automotive-cybersecurity]] —— the other safety line of defence for E/E systems, governing the "being attacked" side
- [[torque-request]] —— further reading: how a command travels through the vehicle behind the torque monitoring chain
- [[hv-safety]] —— a comparison: electric shock and protection are another system, explicitly excluded by the scope of this entry's standard

### 来源

- ISO 26262-3:2018 official page (ISO; published 2018-12, Edition 2; the three contents of the concept phase — item definition, hazard analysis and risk assessment, and functional safety concept; the ASIL table is Table 4 of that document)：https://www.iso.org/standard/68385.html
- ISO 26262-1:2018 official page (ISO; published 2018-12; the functional safety definition "absence of unreasonable risk due to hazards caused by malfunctioning behavior of E/E systems", together with the list of hazards it does not address, such as electric shock, fire, smoke, heat, radiation and release of energy)：https://www.iso.org/standard/68383.html
- GB/T 34590.3-2022, Road vehicles — Functional safety — Part 3: Concept phase, standard details (National Public Service Platform for Standards Information; issued 2022-12-30, implemented 2023-07-01, wholly replacing the 2017 edition; adoption status: modified adoption of ISO 26262-3:2018)：https://std.samr.gov.cn/gb/search/gbDetailed?mode=p&id=vmwEQX0DebY%3D
- GB/T 43254-2023, Functional safety requirements and test methods for drive motor systems for electric vehicles (National Standards Full-Text Public System; issued 2023-11-27, implemented 2024-06-01; drafting bodies include CATARC, Changan, Zeekr, BYD and Huawei Digital Power)：https://openstd.samr.gov.cn/bzgk/gb/newGbInfo?hcno=D67A584F3A0BCB707710D0A599BAA0AF
- Standardized E-Gas Monitoring Concept for Gasoline and Diesel Engine Control Units (the E-Gas working group's standardisation document, public version Version 6; chapter 6 "The monitoring concept at three levels" — Level 1 the function level, Level 2 the function monitoring level, Level 3 the controller monitoring level)：https://downloads.regulations.gov/NHTSA-2014-0108-0021/attachment_1.pdf
- ISO 21448:2022 official page (ISO; published 2022-06; the SOTIF definition and exclusions — it explicitly does not apply to faults covered by the ISO 26262 series, to cybersecurity threats, or to hazards directly caused by the system technology)：https://www.iso.org/standard/77490.html
- GB/T 43267-2023, Road vehicles — Safety of the intended functionality, standard details (China Standards Online Service; issued 2023-11-27, implemented 2023-11-27; adopted from ISO 21448:2022 by modification, MOD; cites all parts of GB/T 34590)：https://www.spc.org.cn/online/32c38d08cd61efff0817ae3da57a1db4.html
- ISO 26262 Compliant High-Voltage Battery System Functional Safety (IRE Journals paper; the body and Table 1 reproduce the S/E/C look-up results of the ISO 26262-3 ASIL table, and Table 2 gives sample HARA entries for a battery system)：https://www.irejournals.com/formatedpaper/1708063.pdf
- Seven major safety mechanisms of automotive MCUs, a hard look (a technical article on the EET China / Bandao community; descriptions of hardware mechanisms such as cycle-by-cycle comparison and delayed lockstep in dual-core lockstep, ECC, BIST, clock and voltage monitoring, and the independent clock source and sequence feeding of a safety watchdog)：https://mbb.eet-china.com/tech/t2/185512.html
- Developing an in-vehicle computing platform based on functional safety: the system level (the EET China "Automotive Electronics and Software" column; the definition of the three-level E-Gas safety architecture, safe states and emergency operation modes, and an example of ASIL allocation in a redundant system design)：https://www.eet-china.com/mp/a191952.html
