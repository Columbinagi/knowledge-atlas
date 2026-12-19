## 025. Smart Cockpit

- id: `smart-cockpit`
- 分类: `c30`

### 你可能会说

> "The most direct impression of an electric car is more screens and voice that works — but why are the cockpit chip and the ADAS chip two separate sets? However big the screen and however much computing power there is, what does that have to do with driving safety?"

### 是什么

The smart cockpit is the part of the car the user can feel most directly: the instrument screen, the center screen, the voice assistant, the HUD (head-up display), driver monitoring (DMS) and the in-car apps all hang under it, driven by one cockpit SoC (system on chip) — the mainstream line being Qualcomm Snapdragon 8155 through 8295, in large-scale production on cars since 2023, with the new-generation cockpit-driving integrated chip 8775 in volume deployment since 2025. It is a compute set separate from the ADAS SoC, because the two differ completely in safety level, in the consequences of failure and in iteration rhythm: a navigation freeze and restart is an experience problem, while a misjudged driver-assistance system is a safety problem.

### 详解

- The cockpit's functional surface can be cut into three layers: the display layer (instrument screen, center screen, passenger screen, HUD — spreading speed, navigation and entertainment through the car), the interaction layer (the voice assistant is the most efficient one today: say what you see, continuous dialogue, multi-zone pick-up by seat, with offline command words so it still works without a network) and the perception layer (DMS uses an infrared camera to watch the driver's gaze and fatigue, which is both the compliance evidence for "are you actually driving" and the basis for reminders). All three layers run on the cockpit SoC.
- The arms race in cockpit SoCs is plain to see: Qualcomm Snapdragon 8295 (released 2021, the world's first 5nm automotive SoC, 30 TOPS of AI compute on the maker's basis) has been in large-scale production on cars since 2023 and has reached down to models at the 150,000 yuan level; its position is the "general-purpose cockpit chip" — multi-screen rendering, audio and video, and multimodal large-model interaction all on one chip. What selection looks at is GPU rendering, NPU (neural processing unit) throughput and ecosystem fit, not "the more computing power the better" — screen layout and software optimisation decide the experience just as much.
- The reason cockpit computing and ADAS computing are two separate sets is at bottom that "what happens when it breaks" is different: the cockpit belongs to the experience domain, with a safety level usually between QM and ASIL B (the functional-safety scale: QM is the loosest and needs only ordinary quality management, while ASIL A to D get stricter level by level; the instrument cluster displays safety-related information such as speed, so it ranks higher); driver assistance directly controls vehicle motion and has to be designed and validated to a higher level (ASIL B to D). Different consequences mean different validation cost, development process and OTA rhythm — the cockpit turns over on the consumer-electronics rhythm every two or three years, while safety validation for driver assistance takes far longer. Cramming the two sets of requirements into one chip means letting experience iteration and safety validation drag each other down.
- Exactly for that reason the "dual-chip architecture" (an 8295 for the cockpit plus an Orin/Journey and the like for ADAS) is very common among models at the 150,000–250,000 yuan level. And "cockpit-driving integration" is moving from advertising towards production: one SoC running the cockpit and driver assistance at once (such as Qualcomm's SA8775P, released 2023 and in volume deployment with Tier 1 (first-tier supplier) solutions from 2025, reported at about 72 TOPS of usable compute; Horizon Robotics and others have also brought out cockpit-driving fusion chips). Its motive is cost reduction and data sharing, and the industry grades the fusion — from "hardware still isolated, only function interlinking" to "single-chip virtualisation with shared computing power" — and as of 2026 the mainstream is still two separate sets, with integrated solutions in the early ramp-up stage.
- Voice is the piece of the electric-car experience that gets "used" the most: it replaces the least safe action in driving, "looking down at the screen", with speaking. Engineering has to satisfy three things at once — respond fast (offline command words executed locally), hear accurately (a multi-zone microphone array telling the driver's seat from the passenger's) and talk deeply (an online large model handling open questions, with automatic degradation when the network drops). Judging whether voice is any good means looking at how these layers join up, not at "whether it can chat".
- HUD and DMS are the two experience parts that are easily overlooked: the HUD projects speed and navigation in front of the driver's line of sight, so the eyes drop less; an AR-HUD goes further and "sticks" the arrows onto the road surface. DMS is the safety floor of the L2 era — hands-off detection on the steering wheel, gaze tracking and fatigue reminders are the technical precondition for using driver assistance in compliance (for the levels and the monitoring obligation see [[adas-levels]]).
- Boundaries: the vehicle OS and the app ecosystem belong to [[cockpit-os]] (765), while this entry covers hardware and the functional surface; the architectural form of the domain controller belongs to [[domain-controller]] (630); the "thermal comfort" half of the cockpit — heating, cooling and the heat pump — belongs to [[heat-pump]] (725); and the ADAS algorithm line belongs to [[adas-algorithm]] (755).

### 先知道

- ADAS Levels（见 [[adas-levels]]）
- E/E Architecture（见 [[eea-system]]）

### 别名

cockpit、smart cockpit domain、third living space、in-cabin intelligence

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: two input sets on the left (voice and touch, phone and sensors) feed the cockpit domain controller SoC in the middle, which drives three outputs on the right (cluster and HUD, audio, seats and HVAC) — the cockpit turns inputs into in-cabin experience."><defs><marker id="mk-smart-cockpit-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-smart-cockpit-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-smart-cockpit-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-smart-cockpit-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-smart-cockpit-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-smart-cockpit-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="50" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="62" y="77.55" text-anchor="middle" fill="var(--text-2)">Voice/Touch</text><rect x="16" y="116" width="92" height="46" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="62" y="143.55" text-anchor="middle" fill="var(--text-2)">Phone/Sensor</text><rect x="136" y="66" width="128" height="88" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="114.55" text-anchor="middle" fill="var(--on-brand)">Cockpit SoC</text><rect x="288" y="32" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="57.55" text-anchor="middle" fill="var(--brand)">Cluster/HUD</text><rect x="288" y="89" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="114.55" text-anchor="middle" fill="var(--brand)">Audio</text><rect x="288" y="146" width="96" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="336" y="171.55" text-anchor="middle" fill="var(--brand)">Seats/HVAC</text><line x1="108" y1="73" x2="136" y2="73" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="108" y1="139" x2="136" y2="139" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="91" x2="288" y2="53" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="110" x2="288" y2="110" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/><line x1="264" y1="129" x2="288" y2="167" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-smart-cockpit-b)"/></g></svg>
```

### 一句话

The smart cockpit is where the user first "sees" intelligence — screens, voice, HUD and DMS all hang on the cockpit SoC; it is a separate set from the ADAS SoC because the consequences of failure differ: a broken cockpit is an experience problem, a broken ADAS is a safety problem. Cockpit-driving integration is merging the two compute sets onto one chip, but as of 2026 the mainstream is still separate.

### 演示注解


Figure note: Flow view — the cockpit domain controller turns inputs into screens, sound and comfort outputs.

The schematic is a left-to-right flow in three stages: the left column holds the cockpit’s two input sets — voice and touch (the user acts) and phone and sensors (outside data and in-cabin sensing); the middle block is the cockpit domain controller SoC that drives the display, interaction and perception layers; the right column holds three output classes — cluster and HUD, audio, seats and HVAC (drawn as the cockpit’s control entry points; the heating and cooling hardware itself belongs to the heat-pump entry). Details the figure no longer unpacks: the screens split by position into cluster, centre and passenger screens; the HUD projects key information ahead of the driver’s line of sight; the DMS camera looks inward at the driver’s gaze and fatigue; voice uses a multi-zone microphone array to pick up each seat. The safety-level range (QM to ASIL B) is a summary of common industry configurations, and a specific model’s grade split follows its own functional-safety documents. The production rhythm of cockpit-driving integration changes fast (the first solutions deployed from 2025), and the basis is as of October 2026; the root reason for separating cockpit and ADAS compute is that the consequences of failure differ — a navigation restart is an experience problem, a misjudgement in assisted driving is a safety problem — which is why dual chips (cockpit 8295 plus ADAS Orin/Journey) are common in the 150,000–250,000 yuan class. TOPS figures cannot be compared directly across architectures or across precisions (different formats such as INT8 and FP16).

### 主线位置

当前: 3

标题: Where this term sits in the "ADAS & Chassis" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Who is responsible —— ADAS levels and the responsibility line
2. What it sees with, how it thinks —— perception sensors and planning algorithms
3. How it interacts —— the smart cockpit and the vehicle OS ecosystem
4. How it executes —— steer-by-wire and brake-by-wire
5. Suspension and the chassis domain —— how soft or firm and high or low are set, and who coordinates
6. Feel and noise —— chassis tuning and whole-vehicle NVH
7. Closing the parking loop —— where perception plus by-wire lands most easily

### 正文分点

#### What the cockpit is: display, interaction and perception, three layers

The intelligence of the cockpit unfolds around three layers. The display layer spreads information out: the instrument screen handles speed and warnings (safety-related information, so its requirements are the highest), the center screen carries navigation and settings, the passenger screen and rear screens extend entertainment, and the HUD projects key information in front of the driver's line of sight. The interaction layer solves "how to operate": voice is the safest channel while driving — no looking down, no reaching out, with say-what-you-see and continuous dialogue compressing several steps into one sentence; the multi-zone microphone array lets the driver and the passenger each speak their own; offline command words make sure it can still be woken in a tunnel or a basement car park. The perception layer watches "the state of the person": the DMS camera tracks gaze and fatigue, answering for distraction reminders and forming one link in the evidence chain for compliant use of L2 driver assistance. All three layers run on the cockpit SoC, so choosing a cockpit chip means looking at the balance of rendering, audio and AI compute, not a single parameter.

#### Two compute sets: different consequences, different rhythm

The cockpit and driver assistance have two separate SoCs not because integration is technically impossible, but because the two sets of requirements conflict by nature. Different safety levels: most cockpit functions belong to the experience domain (QM to ASIL B), while driver assistance directly controls vehicle motion (ASIL B to D), and the depth of validation is of a completely different order. Different consequences of failure: navigation restarts, and the driver types the address in again; a misjudged driver-assistance system has no chance to "restart". Different iteration rhythm: the cockpit follows consumer electronics, with a chip generation every two or three years and apps changing all the time; functional-safety validation and regulatory adaptation for driver assistance take far longer. Cramming the two into one chip would at best make experience innovation wait for safety validation and at worst let safety arguments be hit again and again by experience iteration — which is why the dual-chip solution of "an 8295 for the cockpit, an Orin for ADAS" has been popular for so long.

#### Cockpit-driving integration: the trend is to merge, and to merge in grades

Cockpit-driving integration runs the cockpit and driver assistance on the same SoC: the motive is saving the cost of one chip and the duplicated investment of one development, and it also lets "what is seen" and "what is said" share the same data (the coordination of a navigation curve with a voice announcement, for instance). Representative solutions include Qualcomm's SA8775P (Ride Flex, released 2023 and in volume deployment with Tier 1s from 2025, reported at about 72 TOPS of usable compute), and domestic chip makers such as Horizon Robotics have also brought out cockpit-driving fusion products. But fusion is not done in one step: the industry grades it — shallow means the hardware is still isolated and only functions interlink; medium means single-chip virtualisation with computing power allocated on demand; and deeper forms lead towards central computing (the architecture story at that layer belongs to [[domain-controller]] and [[zonal-architecture]]). As of 2026 the mainstream solutions on the market are still two separate sets, with integrated ones in the early ramp-up stage — when you see "cockpit-driving integration" advertised, it is worth asking one more question: which grade of fusion is it.

#### Voice and HUD: building safety into the experience

Two things in cockpit intelligence act on safety directly. Voice swaps "looking down at the screen" for "saying it out loud": for one operation while driving, looking at the screen takes more than a second, whereas speaking can be done with both hands on the wheel — which is why voice is regarded as "the first interaction while driving". The engineering difficulty is layered fallback: local command words guarantee millisecond response and offline availability, the online large model handles open questions, and network and compute switch dynamically between the two layers. The HUD (and AR-HUD) removes the action of "looking at the instruments" from the downward glance: key information is projected straight ahead in the line of sight, and the AR version sticks the turning arrows onto the real road surface. What the two have in common is that they are not "piling on hardware" but taking cognitive load off the driver — judging a cockpit, "how many screens you looked at" matters less than "how many screens you did not have to look at".

#### Engineering basis: the ASIL basis, latency budget and failure criteria

Two standards are directly relevant. ISO 26262-2018, Road Vehicles — Functional Safety (its Chinese counterpart is GB/T 34590-2022, Road Vehicles — Functional Safety), supplies the scale of levels: it combines the severity, exposure probability and controllability of a hazardous event into ASIL A–D, with QM meaning no functional-safety goal applies and ordinary quality management being enough; the phrasing above — "cockpit QM–ASIL B, ADAS ASIL B–D" — comes from this scale, and the level assigned to a specific function follows the OEM's functional-safety file and the standard text. GB/T 40429-2021, Taxonomy of Driving Automation for Vehicles, defines driving automation levels 0–5, in which at L2 the system continuously performs part of the dynamic driving task while the driver must monitor continuously — which is why DMS cannot be dropped: the taxonomy makes "watching the person" an obligation of the system, not merely an experience feature. Each standard minds one end: one sets "how strict the consequences of failure must be", the other sets "where the human monitoring obligation comes from".

The "dimension" of the cockpit experience is also time. Engineering usually splits the "fast" of voice into two budgets: an offline command word from wake to execution ≤300 ms, and the first token from the online large model on the order of 1 s (about 1000 ms); beyond that order the driver repeats the wake word and the eyes stay off the road longer, which is less safe. The display side is the same: the center screen is designed for animation at 60 Hz (16.7 ms a frame), and a touch response above 200 ms is perceived as "laggy". These are design bases, not measured values from any one car, and they move with chip and software optimisation.

Failure criteria sit in two places. Voice false wake: in a quiet basement car park with no command, the assistant pops up and starts talking — in the same parking environment and on the same firmware version, reproducible ≥3 times within one hour (counted from the wake timestamps in the head-unit log); first export the multi-zone recordings and the acoustic-echo-cancellation (AEC) state around each wake, establish whether it is the microphone-array channel calibration or the AEC parameters, and only then suspect the model. Cockpit thermal throttling: after summer sun, with navigation, multiple screens and voice running at once, the center screen drops from 60 Hz to below 30 Hz and the touch response exceeds 200 ms, which is judged as insufficient thermal headroom; the fix is to check the SoC junction temperature and the air path and to adjust load scheduling and the throttling curve, not to pile on more compute. What the two share is that the specific module (array / thermal / scheduling) is located first, before any talk of swapping hardware.

### 使用场景

**什么时候用**

- When reading a model's spec sheet, use it to translate "how many screens and how many TOPS" into "experience and safety": screens for layout and interaction, computing power for its basis, safety for DMS and the levels

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>8295 + dual Orin</span><span class="mk-tag blue">one set minds the cabin · one the driving</span></div><div class="mk-row between"><span class="mk-tag gray">TOPS: ask the basis</span><span class="mk-tag gray">experience: look at optimisation</span></div></div>
```

- When you hear "cockpit-driving integration" advertised, use it to ask which grade of fusion: hardware isolated with function interlinking only, or single-chip virtualisation with shared computing power

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>advertised: cockpit-driving integration</span><span class="mk-tag blue">ask which grade</span></div><div class="mk-row between"><span class="mk-tag gray">shallow: function interlinking</span><span class="mk-tag gray">deep: single-chip virtualisation</span></div></div>
```

**什么时候不用**

- Do not take cockpit computing power for driver-assistance capability: the two SoCs mind their own business, and however new the cockpit chip is it does not change the level of driver assistance

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">a strong cockpit chip = strong ADAS</span><span>two compute sets, each minding its own</span></div><div class="mk-row between"><span class="mk-tag gray">the cockpit is about experience</span><span class="mk-tag gray">ADAS is about ODD and validation</span></div></div>
```

- Do not compare TOPS figures across architectures: the precision basis (INT8 versus FP16 and other formats), utilisation and software optimisation all affect the real result

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">more TOPS must mean smoother</span><span>the basis and the optimisation both matter</span></div><div class="mk-row between"><span class="mk-tag gray">rendering depends on software</span><span class="mk-tag gray">not on the paper figure alone</span></div></div>
```

### 容易混淆

- vs **Cockpit domain and ADAS domain**：two SoCs, two safety levels, two iteration rhythms — the cockpit minds "the interface between people and the car", while ADAS minds "the interface between the car and the road". When advertising mixes them on one page, first make clear which set is being talked about.
- vs **DMS and perception cameras**：DMS looks inwards at the driver (distracted or tired or not), perception cameras look outwards at the road — one belongs to the cockpit and the other to driver assistance, and both their position and their use differ.
- vs **Cockpit-driving integration and central computing**：cockpit-driving integration is two domains sharing one SoC; central computing is the vehicle's computing power converging further onto one computer (the architectural evolution belongs to [[zonal-architecture]]). The first is one step along the road to the second, not the same thing.
- vs **Cockpit comfort and cockpit intelligence**：seats, air conditioning and quietness are the "comfort" half of the cockpit — the thermal half (heating, cooling and the heat pump) belongs to [[heat-pump]], and this entry covers only the "intelligence" half.

### 选择题

A car is advertised as "carrying the latest flagship cockpit chip, with AI compute doubled". From this entry's framework, which of the following statements holds up?

- A. Cockpit compute has doubled, so its driver-assistance capability has doubled too
- B. The cockpit chip drives experience functions such as screens, voice and DMS; it and the ADAS SoC are two compute sets with two safety levels — driver-assistance capability depends on the ADAS chip, the algorithm and the ODD, and has no direct relation to the cockpit chip's model
- C. The cockpit and ADAS will sooner or later use the same chip, so keeping two separate sets is a backward design

答案: B

解析: B is right: the cockpit and driver assistance are two compute sets, separated because the consequences of failure and the iteration rhythms differ (a navigation restart and a misjudged driver-assistance system are not problems of the same order), and upgrading the cockpit chip improves the screens, voice and interaction experience. A lumps the two compute sets together. C is wrong in treating a trend as a verdict — cockpit-driving integration is indeed the direction (the first solutions in production from 2025), but "keeping them separate" today is a reasonable design under the constraints of safety levels and development rhythm, not a backward one.

### 告诉 AI

Explain "smart cockpit" as "three functional layers plus two compute sets", not as a list of screens. The three functional layers: display (instrument / center / passenger screens, HUD, AR-HUD), interaction (voice: offline command words, multiple voice zones, an online large model as fallback) and perception (DMS driver monitoring, the precondition for compliant L2 use). The two compute sets: the cockpit SoC (mainstream such as Qualcomm's 8295, released 2021, the first 5nm automotive SoC, 30 TOPS of AI compute on the maker's basis, in large-scale production since 2023 and reaching down to the 150,000 yuan level; safety level QM–ASIL B, on a consumer-electronics iteration rhythm) and the ADAS SoC (ASIL B–D, with a long validation cycle), separated because the consequences of failure differ. Cockpit-driving integration: one SoC running two domains, Qualcomm SA8775P released 2023 and in volume deployment from 2025 (reported at about 72 TOPS), with Horizon Robotics and others also offering cockpit-driving fusion chips; the grades of fusion run from function interlinking to single-chip virtualisation, and as of 2026 the mainstream is still two separate sets. When citing chip models and compute figures, state the maker's basis and the precision (INT8 and FP16 cannot be compared directly), write no investment advice and rank no companies. Boundaries: the vehicle OS and ecosystem belong to 765 cockpit-os, domain controller form to 630 domain-controller, zonal architecture and central computing to 635 zonal-architecture, cockpit thermal comfort to 725 heat-pump, and DMS and the monitoring obligation chime with 745 adas-levels.

### 接下来学什么

- [[cockpit-os]] —— the natural next step: above the hardware, how the vehicle OS and the app ecosystem are built
- [[adas-levels]] —— looking back: how the DMS monitoring obligation relates to the level framework
- [[domain-controller]] —— for contrast: where the cockpit domain and the ADAS domain sit in the vehicle architecture

### 来源

- Wikipedia, "In-vehicle infotainment" (further reading: an overview of the make-up and evolution of in-vehicle infotainment systems)：https://en.wikipedia.org/wiki/In-vehicle_infotainment
- Wikipedia, "Driver monitoring system" (further reading: how DMS monitoring works and its regulatory background)：https://en.wikipedia.org/wiki/Driver_monitoring_system
- Wikipedia, "Head-up display" (further reading: how HUD projection works and its automotive applications)：https://en.wikipedia.org/wiki/Head-up_display
- ISO 26262-2018, Road Vehicles — Functional Safety, and its Chinese counterpart GB/T 34590-2022 (standard text; clauses as set out in the standard)
- GB/T 40429-2021, Taxonomy of Driving Automation for Vehicles (standard text; clauses as set out in the standard)
