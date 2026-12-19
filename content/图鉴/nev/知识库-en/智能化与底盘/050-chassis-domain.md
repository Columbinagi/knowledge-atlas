## 050. Chassis Domain Control

- id: `chassis-domain`
- 分类: `c31`

### 你可能会说

> "Steer-by-wire, brake-by-wire and air suspension are all fitted — so why does the carmaker still talk about an 'intelligent chassis'? Can these parts not each do their own job, without a 'domain'?"

### 是什么

Chassis domain control is the coordination layer of the chassis: steering, braking, drive and suspension are each mature actuator systems in their own right, but the dynamic behaviour that really stands out — no nose dive under hard braking, no sway when changing lanes, each of the four wheels pulling its own weight through a corner — is never something a single part can deliver; someone has to choreograph their actions on a millisecond time scale. By-wire control made every actuator speak in electrical signals, and only then did that choreography first become a programmable software job. The industry calls the coordination of the three axes — longitudinal (drive/braking), lateral (steering) and vertical (suspension) — six-degree-of-freedom control; in 2025–2026 intelligent chassis programmes such as Huawei's Tuling, NIO's SkyRide and IM Motors' Lingxi landed in volume, and chassis domain control turned from a supplier feature part into a core narrative for the whole vehicle.

### 详解

- Separate two layers first: the component layer and the coordination layer. The steering ECU, the brake controller and the suspension controller each hold their own local real-time closed loop (millisecond-level control such as solenoid-valve opening and motor torque has to stay local in the component — it cannot wait for a remote command) — domain control is not replacing the component ECUs with one big ECU. What domain control gathers up is the coordination layer: deciding "at this instant, what should the steering angle, braking force, drive force and suspension state of the four wheels each be", and then sending the target values down to each component. A common analogy: the components are the musicians, the domain controller is the conductor — changing the conductor does not mean abolishing the musicians.
- The value of coordination lies in cross-component conditions: under hard braking the rear of the suspension preloads to suppress nose dive (braking × suspension); in a high-speed lane change rear-wheel steering and outer braking force work together to reduce body sway (steering × braking); accelerating over a rough road the suspension holds body attitude while drive torque is distributed wheel by wheel (suspension × drive); and "modes" such as getting unstuck, drifting and comfortable braking are in essence preset combinations of one set of cross-component parameters. These functions used to be implemented by scattered feature parts each on its own, and are now gathered into one programmable coordination layer — so the selling point of an "intelligent chassis" is not one more component but the fact that combined actions have multiplied, become faster and become OTA-updatable.
- Why it had to wait for by-wire: in a conventional chassis, braking is hydraulic, steering runs through a mechanical column and suspension relies on mechanical springs, so coordination could only work through "mechanical characteristics calibrated in advance" — changing them on the spot was impossible. Once every actuator speaks electrical signals (throttle, braking, steering, suspension, see [[steer-by-wire]] and [[brake-by-wire]]), every command the coordination layer issues can be executed by the actuators immediately, and cross-component cooperation turns from a spec sheet into software.
- Three axes and six degrees of freedom is the industry's shared framing: the X axis is longitudinal (drive and braking govern acceleration and deceleration), the Y axis is lateral (steering governs direction) and the Z axis is vertical (suspension governs the pitch and roll attitude). The goal of coordinating the three axes comes down to three sentences: the X axis quick and steady, the Y axis going exactly where you point it, the Z axis as smooth as level ground. Leading programmes each have their own name but share the framework — Huawei's Tuling platform puts six major systems (power, braking, steering, suspension, body and thermal management) into a single digital chassis for all-domain coordination (per Xinhua's 2026 report); NIO's SkyRide chassis integrates steer-by-wire, rear-wheel steering and fully active suspension in one digital architecture (per NIO's official line on the ET9); and IM Motors' Lingxi takes three-directional six-degree-of-freedom digitally fused control as its core (per SAIC's official release).
- The upstream end of the command chain is intent: the driver's steering-wheel and pedal inputs, or the trajectory and acceleration requests issued by the ADAS system, become the chassis domain controller's "motion targets" after arbitration — this chain links up with whole-vehicle torque arbitration ([[torque-request]]) and vehicle control ([[vcu]]). Once L3 and above automated driving lands, the interface between the ADAS domain and the chassis domain upgrades from "assist" to "primary control", which is the industry logic behind treating chassis domain control as the execution foundation of L3.
- The boundary has to be held: what domain control coordinates is "how things are combined", and it cannot conjure physical capability — grip comes from the tires and the road surface, and the physical limits of the actuators (motor power, suspension travel, hydraulic pressure) are the limits of an intelligent chassis; software can only make the optimal distribution inside the physical boundary. The architectural form of the domain controller and its cross-domain relationships belong to [[domain-controller]] (630); the whole-vehicle picture of central computing and zonal architecture belongs to [[zonal-architecture]] (635); and the three actuator components of steering, braking and suspension belong to [[steer-by-wire]] (770), [[brake-by-wire]] (775) and [[air-suspension]] (780).

### 先知道

- Domain Controller（见 [[domain-controller]]）
- Torque Request & Arbitration（见 [[torque-request]]）

### 别名

chassis domain controller、intelligent chassis、chassis coordination control、motion control domain

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view (star structure): the intent input at the top (driver input, or trajectory and acceleration requests from ADAS) enters the chassis domain controller in the middle; the controller sends target values to the four actuators on either side — steering, suspension, braking and drive — and collects their status (bidirectional arrows), choreographing all four components at millisecond level."><defs><marker id="mk-chassis-domain-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-chassis-domain-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-chassis-domain-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-chassis-domain-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-chassis-domain-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-chassis-domain-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="144" y="18" width="112" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="39.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Intent input</text><line x1="200" y1="52" x2="200" y2="74" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-chassis-domain-b)"/><rect x="130" y="74" width="140" height="88" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="122.55" text-anchor="middle" fill="var(--on-brand)">Chassis domain ECU</text><rect x="6" y="62" width="88" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="50" y="87.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Steering</text><rect x="6" y="136" width="88" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="50" y="161.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Suspension</text><rect x="306" y="62" width="88" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="350" y="87.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Braking</text><rect x="306" y="136" width="88" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="350" y="161.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Drive</text><line x1="130" y1="82" x2="94" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-chassis-domain-b)"/><line x1="94" y1="94" x2="130" y2="94" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-chassis-domain-t3)"/><line x1="130" y1="146" x2="94" y2="146" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-chassis-domain-b)"/><line x1="94" y1="158" x2="130" y2="158" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-chassis-domain-t3)"/><line x1="270" y1="82" x2="306" y2="82" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-chassis-domain-b)"/><line x1="306" y1="94" x2="270" y2="94" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-chassis-domain-t3)"/><line x1="270" y1="146" x2="306" y2="146" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-chassis-domain-b)"/><line x1="306" y1="158" x2="270" y2="158" stroke="var(--text-3)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-chassis-domain-t3)"/></g></svg>
```

### 一句话

Chassis domain control is the conductor of the chassis: steering, braking, drive and suspension each hold their own local real-time closed loop while the domain controller gathers up cross-component coordination — combined actions across three axes and six degrees of freedom make "no nose dive under hard braking" and "no sway in a lane change" programmable software features; it cannot coordinate physics, and the ceiling on grip still lies with the tires and the actuators.

### 演示注解


Figure note: Flow view — the domain controller sits in the middle, sending targets to four actuators and collecting status.

The schematic draws the star skeleton of "intent → domain controller → four actuators": the intent input at the top is the driver’s input or the trajectory and acceleration requests from ADAS (which become the chassis motion targets after arbitration); the controller in the middle is unified, millisecond-level and OTA-updatable; chassis motion covers three axes and six degrees of freedom (X longitudinal, Y lateral, Z vertical); the four actuators are steering (Y axis, lateral), suspension (Z axis, vertical), braking (X axis, longitudinal deceleration) and drive (X axis, longitudinal acceleration), and between the controller and each component the arrows are bidirectional — "command downlink / status feedback" (solid lines send, grey dashed lines report back). What the old figure showed and no longer draws moves here: the domain controller owns the coordination layer while each component keeps its own local real-time closed loop (millisecond solenoid-valve opening, the current loop of motor torque); cross-component examples are braking × suspension curbing dive, steering × braking steadying a lane change, and suspension × drive adding traction; and the physical boundary is that software cannot conjure grip — actuator capability (tyre friction, motor power, suspension travel, hydraulic pressure) is the ceiling of an intelligent chassis. The old figure omitted the intermediate links between layers (such as the interaction with the powertrain domain and the body domain, and the sensor status-input network); in a real system "command downlink / status feedback" are time-synchronized in-vehicle network messages (which belong to CAN bus and automotive Ethernet). Intelligent chassis programmes differ in how many domain controllers they use and in topology (centralized or split by domain); the figure takes the generic form and does not correspond to any specific manufacturer. Card numbers of the related actuator entries: steering 770, braking 775, suspension 780.

### 主线位置

当前: 5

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

#### The component layer and the coordination layer: what domain control actually manages

The misunderstanding that chassis domain control most easily produces is "integrating all the chassis ECUs onto one board". The real division of labor is two layers: the real-time closed loops of the component layer have to stay local — millisecond-level solenoid-valve opening, the current loop of motor torque; these controls demand extremely high timing determinism, and routing them through the domain controller only adds latency and coupling. What the domain controller gathers up is the coordination layer — translating "what attitude the vehicle needs right now" into "what steering angle, braking force, drive force and suspension state each of the four wheels needs". Why did this coordination layer not exist before? Because the actuators of a conventional chassis each spoke "their own language" (hydraulic pressure, mechanical displacement), and cross-component cooperation could only rely on the static matching done during calibration; by-wire control made all four actuators speak electrical signals and deliver force on command alike, and only then did coordination become programmable real-time software. That also explains what "intelligent chassis" accurately means: not that some magical new component was added, but that the way the existing components are combined has been turned into software.

#### Three axes and six degrees of freedom: a shared framing

The industry breaks chassis motion down into three axes: X longitudinal (drive and braking, governing acceleration and deceleration), Y lateral (steering, governing direction) and Z vertical (suspension, governing body attitude), plus rotation about the three axes for six degrees of freedom in all. Almost every intelligent chassis programme talks about its functions in this framework: the X axis quick and steady — under hard braking the suspension preloads to suppress nose dive and under acceleration it prevents squat; the Y axis going exactly where you point it — rear-wheel steering and braking-force distribution work together so that a long body can make a small turning radius (the 4.69-meter turning radius in IM Motors' official line is the selling point of exactly this kind of coordination); the Z axis as smooth as level ground — a preview suspension adjusts in advance and roll is actively compensated. When reading the marketing of each brand, matching the claims to this three-axis framework is enough to translate the function lists of "Lingxi", "SkyRide" and "Tuling" into "on which degrees of freedom it does the coordination", and you will no longer be spun around by the names (all programme names are the manufacturers' own wording).

#### The command chain: where intent comes from and where the boundary lies

The upstream end of chassis domain control is "intent": the driver expresses wishes through the pedals and the steering wheel, or the ADAS system issues trajectory and acceleration requests; after arbitration (the whole-vehicle torque arbitration chain belongs to [[torque-request]]) the two form the chassis motion targets, which the domain controller then decomposes to the four actuators. In the L2 era this chain was an "assist" relationship — the system suggests, the human is the fallback; once L3 lands the relationship reverses — the system holds primary control and the human becomes the takeover fallback, which is how the interface between chassis domain control and the ADAS domain becomes the execution foundation of L3 (the responsibility framework belongs to [[adas-levels]]). The boundary is just as clear: what the coordination layer does is "distribution", not "creation" — the tire's coefficient of friction, the motor's peak power and the suspension's physical travel are hard ceilings set by the actuators and the physical world; software can find the global optimum inside the boundary, and any claim that crosses it ("software doubles your grip") can simply be struck out.

#### From feature part to platform: the wave of launches in 2025–2026

Chassis domain control used to be a feature part in suppliers' hands (integrated stability control systems carried part of the coordination role), and in 2025–2026 it became the core narrative of whole-vehicle makers, driven by three lines converging: first, by-wire control of the actuators was completed (steering, braking and suspension can all be driven by electrical signals, see 770/775/780); second, regulation opened up (steer-by-wire and EMB-related national standards took effect in 2026 and L3 type approval advanced, per industry reports); third, the E/E architecture was ready (central computing and zonal architecture provided the computing and communication foundation, belonging to [[zonal-architecture]]). Representative programmes: Huawei's Tuling platform puts power, braking, steering, suspension, body and thermal management into a single digital chassis with "six-in-one central all-domain fusion" (per Xinhua's 2026 report); NIO's SkyRide chassis integrates steer-by-wire, rear-wheel steering and fully active suspension in one digital architecture (per NIO's official line on the ET9); and IM Motors' Lingxi by-wire digital chassis takes three-directional six-degree-of-freedom fused control as its core (per SAIC's official line). The discipline for reading these programmes: function demonstrations are the manufacturers' wording, and the actual capability on a production model is governed by the model's type-approval announcement and by real-world testing.

#### Standards and quantifiable targets: safety level and real-time performance

Chassis domain control pulls steering and braking — functions where a mistake means an accident — into one coordination layer, so its design targets are defined first by the functional-safety standards, not by marketing language. ISO 26262-2018 "Road vehicles — Functional safety" requires a hazard analysis and risk assessment for the domain controller, an ASIL level for every safety goal, and quantitative thresholds for hardware failure metrics (single-point fault metric, SPFM, and latent fault metric, LFM) by ASIL — the standard sets graded requirements across ASIL A–D, and the specific figures are governed by the text of the standard; the corresponding Chinese series is GB/T 34590-2022 "Road vehicles — Functional safety". Two engineering consequences follow directly. First, the domain controller cannot be a single point: the coordination channel for steering or braking needs redundancy (dual power supply, dual communication, lockstep cores), so that when one channel fails the car can still enter a degraded mode and stop safely instead of losing steering and braking together. Second, the timing determinism of coordination commands has to be arguable: typical production domain controllers keep the "domain controller to actuator" coordination period down to the order of 10 ms (100 Hz, the real-time design basis of production passenger-car domain controllers), and set the message-timeout verdict within 2–3 periods (on the order of 20–30 ms).

The other set of anchors is the physical range of the actuators themselves: the maximum rear-wheel steering angle is mostly around ±5° (some large cars reach ±10°, production passenger-car basis), and the actuation travel of a fully active suspension is on the order of ±50 mm — the coordination algorithm can only distribute targets inside that travel, and anything beyond it saturates, which is exactly where complaints of "the software says it, the car cannot do it" come from. To read a car's intelligent-chassis marketing, ask three numbers first: the coordination period in milliseconds, the rear-wheel angle, and the suspension travel; those three decide the amplitude and speed of the actions it can choreograph, and they say more about capability than the feature names do.

#### Failure symptoms and field criteria: what a broken coordination layer looks like

Domain-control failure rarely shows up as "the whole car suddenly cannot move"; far more often the coordination capability drops away and the car falls back on each component fighting alone, and the field has to be able to recognise that state. Three typical symptoms and their criteria:

- Coordination timeout / degradation: in a high-speed lane change the body sways once before steadying, and the steering wheel and the nose of the car do not move in step (the command has gone out but the actuator response lags). Field criterion: read the message periods between the domain controller and the actuators with a diagnostic tool; more than 2–3 consecutive lost frames (on the order of 20–30 ms), or a deviation between the coordination command and the actuator feedback beyond the calibrated threshold, marks the coordination link as abnormal; the handling is to limit speed and display "chassis assist functions limited", and prevention relies on communication redundancy and a watchdog timer.
- Single-channel failure: one wheel's brake drags, the car pulls to one side in a straight line, or steering assist suddenly becomes heavy. Field criterion: on the same straight road at 60 km/h the steering wheel needs continuous correction of more than ±5° to hold the lane (the pull criterion); or after braking the rim temperature on that wheel rises noticeably above the opposite side (the drag criterion). The handling is to enter a fail-operational mode — keep the mechanical/hydraulic backup path and limit vehicle speed; prevention is dual-winding motors, dual power supplies and independent failure isolation.
- Calibration / version mismatch: after an OTA, experience regresses in ways such as "nose-dive suppression under hard braking has weakened". Field criterion: in the same deceleration condition (for example braking from 100 km/h, in the 0.3 g deceleration phase) the body pitch angle is more than 1° larger than the baseline version, which marks a calibration package that does not match the model configuration; the handling is to roll back the version and check the calibration package, and prevention is a same-condition baseline comparison before and after the OTA plus version-binding verification.

### 使用场景

**什么时候用**

- When watching the launch of an intelligent chassis, use it to translate the function list into three-axis coordination: for every selling point ask "is this a combined action on the X, Y or Z axis"

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"Intelligent chassis" does so many things</span><span class="mk-tag blue">match them to the three axes</span></div><div class="mk-row between"><span class="mk-tag gray">X acceleration · Y direction</span><span class="mk-tag gray">Z attitude</span></div></div>
```

- When judging "why is it different when these options are fitted together", use it to understand the coordination layer: each single part is a mature part, and it is the combined actions and the response speed that the domain controller adds

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>four parts each doing their own thing</span><span class="mk-tag blue">what is missing is a conductor</span></div><div class="mk-row between"><span class="mk-tag gray">cross-component conditions: nose dive · body roll</span><span class="mk-tag gray">the domain controller choreographs them</span></div></div>
```

**什么时候不用**

- Do not treat "chassis domain control" as one big ECU: the real-time closed loops of the components stay local and the domain controller takes the coordination layer — the line of integration is drawn at timing determinism

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">one box handles every millisecond</span><span class="mk-tag blue">real-time loops live in the components</span></div><div class="mk-row between"><span class="mk-tag gray">domain controller: targets and coordination</span><span class="mk-tag gray">components: local oscillation loops</span></div></div>
```

- Do not believe the narrative that "software transcends physics": grip, travel and power are all hard ceilings, and what the domain controller does is the optimal distribution inside the boundary

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">algorithms raise grip</span><span>the ceiling is the tires and the actuators</span></div><div class="mk-row between"><span class="mk-tag gray">software = optimum inside the boundary</span><span class="mk-tag gray">physics = hard ceiling</span></div></div>
```

### 容易混淆

- vs **chassis domain control and the domain controller**：the domain controller is a formal concept in the E/E architecture (gathering computing power by functional domain, see [[domain-controller]]); chassis domain control is the concrete instance of its "chassis domain" — for architecture look at the former, for chassis coordination look at this entry.
- vs **chassis domain control and ESP/stability control**：electronic stability control is a "single function" (yaw control against loss of stability) while chassis domain control is a "coordination layer" (allocating goals such as stability, comfort and attitude across the four wheels) — in modern programmes stability control is often absorbed into the domain controller, but the two sit at different conceptual levels.
- vs **intelligent chassis and by-wire chassis**：a by-wire chassis means the actuators all speak electrical signals (the component layer); an intelligent chassis means adding a coordination layer and perception links on top of by-wire — by-wire is the foundation, intelligence is the building.
- vs **coordination and tuning**：domain control handles the "dynamic combination at run time" (millisecond level) while tuning handles the "parameter personality set at the factory" (see [[chassis-tuning]]) — domain control turns part of "tuning" into OTA-updatable run-time variables, but mechanical characteristics and the baseline of feel remain a matter of tuning.

### 选择题

A car is fitted with steer-by-wire, one-box braking, air suspension and a chassis domain controller. It stays remarkably steady in a hard high-speed lane change. On this entry's framework, what is the most accurate attribution?

- A. The air suspension is good, and the car is steady because the suspension is soft
- B. The chassis domain controller is doing cross-component coordination: steering commands, four-wheel braking-force distribution and suspension damping/stiffness are choreographed together at millisecond level (a combination of Y-axis steering with Z-axis attitude and X-axis deceleration), and no single component could produce that combined effect
- C. It shows that this car's tire grip has been raised by software

答案: B

解析: A steady high-speed lane change is a classic cross-axis coordination condition — steering (Y) performs the lane change, braking force is trimmed wheel by wheel (X) to steady the body and suspension damping and height (Z) suppress roll, and coordinating the three axes is exactly the job of the chassis domain controller; however good a single part is, it only "responds on its own". A attributes the combined effect to a single part; C violates the physical boundary — software can only distribute inside the boundary, and the ceiling on grip lies with the tires and the road surface.

### 告诉 AI

Explain "chassis domain control" as "component layer + coordination layer". Component layer: steering, braking, drive and suspension each hold their own local real-time closed loop (millisecond-level control does not take the long way round); coordination layer: the chassis domain controller translates "whole-vehicle attitude targets" into the steering angle, braking force, drive force and suspension state of the four wheels, programmable and OTA-updatable at millisecond level. Three-axis six-degree-of-freedom framework: X longitudinal (drive/braking), Y lateral (steering), Z vertical (suspension); cross-component examples: braking×suspension suppresses nose dive, steering×braking coordinates a lane change, suspension×drive gets you unstuck; leading programmes (Huawei Tuling, NIO SkyRide, IM Motors Lingxi) name their functions differently but share the framework, all are manufacturer wording, and production-model testing governs. Command chain: driver or ADAS intent becomes the chassis motion targets through arbitration, and from L3 the interface between ADAS and the chassis upgrades to an execution foundation. Boundary discipline: domain control is not one big ECU (real-time loops stay local in the components); software cannot conjure grip, and actuator physical capability is the ceiling; the driver behind the 2025–2026 wave of launches is by-wire control + deregulation + central computing architecture (per industry reports). Do not write investment advice and do not rank companies. Boundaries: the form of the domain controller belongs to 630 domain-controller, central computing and zonal architecture to 635 zonal-architecture, the actuator components to 770 steer-by-wire / 775 brake-by-wire / 780 air-suspension, torque arbitration to 670 torque-request, the VCU to 370 vcu and tuning to 790 chassis-tuning.

### 接下来学什么

- [[chassis-tuning]] —— next in line: beyond the hardware and the coordination layer, how factory calibration sets the feel
- [[zonal-architecture]] —— a comparison: where the chassis domain sits in the whole-vehicle central computing architecture
- [[torque-request]] —— a look back: how the upstream link of intent arbitration runs

### 来源

- Xinhua, "A new paradigm of software-defined chassis: HarmonyOS Intelligent Mobility holds a Huawei Tuling platform technology session" (2026-06-26; official release coverage of the Tuling platform's all-domain fusion architecture and perception links)：http://www.news.cn/auto/20260626/ab0ff4f7a0ed44748ebf5dd5c3521c90/c.html
- NIO official website, ET9 product page (official line: an intelligent chassis combining steer-by-wire, rear-wheel steering and fully active suspension)：https://www.nio.cn/et9
- Wikipedia, "Drive by wire" (further reading: the overall technical background of by-wire throttle, steering and braking)：https://en.wikipedia.org/wiki/Drive_by_wire
- Wikipedia, "Electronic control unit" (further reading: the division of labor among in-vehicle ECUs and the background of domain centralization)：https://en.wikipedia.org/wiki/Electronic_control_unit
- ISO 26262-2018 "Road vehicles — Functional safety" (the functional-safety series, 2nd edition; the basis for ASIL classification and hardware failure metrics)
- GB/T 34590-2022 "Road vehicles — Functional safety" (the Chinese functional-safety series, aligned in origin with ISO 26262)
