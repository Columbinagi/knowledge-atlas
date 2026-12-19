## 055. Torque Request & Arbitration

- id: `torque-request`
- 分类: `c23`

### 你可能会说

> I press the pedal half way down and the shove the car gives me comes and goes — smaller when the battery is low, smaller when it is cold, smaller when the road is wet. The pedal has not moved, has it? So who is pressing it down in the middle?

### 是什么

Torque request and arbitration is the stretch of conversion and adjudication between what the driver wants and how much force the motor should deliver: the pedal expresses only how much is wanted, and the target torque finally sent to the motor control unit is the one that comes out after several requests are first gathered and then pressed down layer by layer by every hard ceiling on what the drivetrain can actually deliver — along this chain "wanted" and "can be given and is allowed to be given" are two different things, and the point of the arbitration layer is to work out the latter.

### 详解

- The chain has five stages: signal input (accelerator pedal position sensors, commonly two or more redundant channels plus a plausibility check), demand conversion (pedal position turned into driver demand torque according to the drive mode and the pedal characteristic), gathering and arbitration (driver, driver assistance and speed limiting, stability control, energy recovery, creep and hill-hold requests exist at the same time; take the minimum or decide by priority), capability constraints (battery dischargeable power, the continuous and peak capability of motor and controller, the DC-bus voltage and current ceilings), and output of the target torque to the motor control unit for execution.
- Taking the minimum is the basic algorithm of this chain: every request is only a "want", and what can go out is the smallest of all the ceilings — this is the barrel effect, not a weighted average. Put the other way round, knowing who is limiting at this moment and by how much is the first clue for judging why the car feels gutless.
- The other face of arbitration is priority: intervention requests from stability control and braking override the driver's drive request, while driver-assistance and cruise requests give way as soon as the driver presses the pedal. The E-Gas monitoring concept has a clause of its own on accelerator/brake plausibility — when both are pressed at the same time and the set conditions are met, torque must be reduced to a specified value.
- After taking the minimum there is still shaping to do: the target torque passes through a rate limit and a filter, and the rise of the limit value has to carry hysteresis — otherwise the moment battery power recovers the limit jumps up and the car lurches.
- Boundaries: this entry covers only the chain from request to target torque and its arbitration rules; the responsibility boundary and coordinates of the VCU belong to [[vcu]]; the coordinated split of recovery torque and hydraulic braking belongs to [[regen-braking]]; what happens inside the motor control unit (DC to AC, current closed loop) belongs to [[motor-controller]]; the independent monitoring architecture of the safety layer belongs to [[functional-safety]].

### 先知道

- Vehicle Control Unit (VCU)（见 [[vcu]]）
- Motor Control Unit (MCU)（见 [[motor-controller]]）
- Battery Management System (BMS)（见 [[bms]]）
- Functional Safety (ISO 26262)（见 [[functional-safety]]）

### 别名

torque arbitration、torque request chain、torque management、driver demand torque、target torque、torque limiting logic

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: pedal, ADAS/cruise and regen-braking requests converge on arbitration, and the arbitrated target torque is issued to the e-drive."><defs><marker id="mk-b7-055-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-055-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-055-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-055-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-055-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-055-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="38" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="60" y="57.55" text-anchor="middle" fill="var(--text-2)">Pedal request</text><rect x="8" y="94" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="60" y="113.55" text-anchor="middle" fill="var(--text-2)">ADAS / cruise</text><rect x="8" y="150" width="104" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="60" y="169.55" text-anchor="middle" fill="var(--text-2)">Regen braking</text><line x1="114" y1="53" x2="146" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-055-o)"/><line x1="114" y1="109" x2="146" y2="109" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-055-o)"/><line x1="114" y1="165" x2="146" y2="138" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-055-o)"/><rect x="148" y="72" width="112" height="76" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="2"/><text x="204" y="114.55" text-anchor="middle" fill="var(--on-brand)">Arbitration</text><line x1="260" y1="110" x2="284" y2="110" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-055-b)"/><rect x="286" y="90" width="106" height="40" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="339" y="114.55" text-anchor="middle" fill="var(--brand)">Target torque</text><line x1="339" y1="132" x2="339" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-055-b)"/><rect x="286" y="152" width="106" height="38" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><text x="339" y="175.55" text-anchor="middle" fill="var(--text-2)">E-drive</text></g></svg>
```

### 一句话

The pedal expresses only how much is wanted; the torque actually sent out is the one left after several demands are gathered and then pressed down by the hard ceilings of battery and motor — the arbitration layer exists precisely to turn "wanted" into "can be given and is allowed to be given".

### 演示注解


Figure note: Flow view — three requests converge on arbitration, then one target torque is issued.

Schematic: the figure shows the flow "several requests → arbitration → target torque → e-drive" and answers only who requests and who adjudicates; it does not unfold the internal algorithms of conversion and limiting, and represents neither a software module split nor a computation period. The three requests list typical sources only: stability-control intervention, creep and hill-hold are requesters too and are not drawn one by one; how each maker prioritises them and how the limits are calibrated is not public, so no numbers are marked. The old figure split the chain into five stages (signal input — dual or multi-channel pedal position with a plausibility check; demand conversion — drive mode × pedal characteristic; gathering and arbitration — take the minimum or decide by priority; capability constraints — the minimum of battery dischargeable power, motor and controller continuous/peak capability, and the DC-bus voltage and current ceilings; target torque), whereas the figure keeps only "request → arbitration → command": both the demand side and the capability side are inputs to the adjudication, not new requesters, so they are no longer drawn as separate rows. After taking the minimum the target torque still passes a rate limit and a filter, and the rise of the limit has to carry hysteresis, or the car lurches when battery power recovers — that layer decides driving quality and is not unfolded; the safety layer monitors independently outside the chain (see functional safety), not inside it.

### 主线位置

当前: 4

标题: Where this term sits in the "E/E Architecture" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the architecture changes —— from distributed ECUs to domain controllers, then to central computing and zonal controllers
2. How the car communicates —— CAN, automotive Ethernet, LIN/FlexRay and the wiring harness
3. How safety is assured —— functional safety and cybersecurity
4. How a command travels —— from the pedal request to torque arbitration
5. How power is split —— vehicle power distribution and circuit protection
6. How the car reports faults —— fault codes, diagnostic services and OBD

### 正文分点

#### The most upstream stage does not trust a single signal: why the pedal has two channels

The first stage of this chain produces no torque at all, yet it decides whether every later stage means anything — pedal position. The pedal-value sensor design characteristics given by the EGAS working group are: two sensors, physically separate signal paths, a monitored sensor supply, two electrically isolated sensor grounds, and clear plausibility across the whole travel; and in normal operation Level 1 works out the driver's pedal-travel demand precisely by taking the minimum of the two sensor channels. Why the minimum rather than the maximum? Because when two signals check each other, taking the minimum naturally leans towards giving a little less force, and a misjudgement in that direction is the safe one — giving less force at worst makes the car unpleasant to drive, while giving more force is what becomes dangerous.

What this check looks like on a real car can be seen in a public manufacturer service document: the pedal assembly carries two potentiometers, one whose output voltage falls as the pedal goes deeper and one whose voltage rises, with the sum of the two held at about 5V; the control unit monitors that sum continuously and, as soon as it deviates too far, decides that at least one potentiometer or its wiring has failed and enters limp home, limiting the maximum speed to 2200 r/min (Saab Trionic T7 system document). In other words, when the control unit cannot confirm the true intent, the action is to limit, not to guess — which is exactly why the whole chain needs an explicit arbitration logic further down: even the most upstream input has to be questioned.

#### Demands come from several sources and capability has hard ceilings: so an explicit layer of adjudication is unavoidable

The second reason is more direct: neither the input side nor the output side of this chain is a single number. A public manufacturer service document lists the functions that may request engine torque — pedal, cruise control, TCS/ESP, air-conditioning and alternator compensation, idle control, vibration damping, internal friction losses — while the functions that may limit torque are a second list — transmission control, engine protection, braking and so on. All requests and limits are finally coordinated into one common drive torque request. Among them the requests of TCS (traction control system) and ESP (electronic stability program) carry a direction: when a wheel spins they may request torque reduction (a negative request), and when the car oversteers they may request torque increase (a positive request) to save the attitude; several requests existing at the same time, possibly pointing in opposite directions, is the fundamental reason why this needs adjudication rather than addition.

The limit side is likewise more than one channel. The battery management system reports the maximum permitted discharge power to the vehicle control unit according to state of charge, temperature and state of health, and the vehicle control unit converts it into a torque ceiling (for the mechanism see [[bms]], [[temp-window]]); the capability of the motor and controller floats between continuous and peak with temperature and speed (see [[motor-evaluation]], [[efficiency-map]]); and the DC-bus voltage and current each have their own ceiling. The common way of writing this in industry technical articles is to take a single minimum — torque ceiling = min (motor peak, battery power limit, thermal limit) — and then use it to clamp the demand from above (an illustrative basis from an industry technical article, not a public unified standard). The same material splits the vehicle control unit's processing into three parts: demand torque analysis, torque limitation, torque filtering. The minimum rather than a weighted average is taken because these ceilings are physical hard constraints: going past the battery's dischargeable power is over-discharge, going past the motor's thermal limit is continuous temperature rise — an average settles none of those constraints.

The order of adjudication also has conventional practice behind it. An industry technical material gives the torque mode priority as: no-drive state → driving safety (ABS, ESP, braking force distribution, emergency braking and so on) → driver assistance (adaptive cruise, constant-speed cruise, hill descent control, hill start assist and so on) → the larger torque first; another kind of industry article describes the arbitration of drive torque as taking the smaller of the driver demand and the permitted ceiling under the various limiting requests, and stresses that intervention requests from stability control must be answered with priority. As for the crudest conflict of all, the accelerator pedal and the brake pedal being pressed at the same time, the EGAS monitoring concept writes it straight into a clause: when the set conditions are met, torque must be reduced to a specified value — the plain-language name for that clause is brake priority.

#### After taking the minimum comes shaping: the limit only falls, never rises

Adjudication is not the end of it: the target torque that comes out still has to pass a filter and a rate limit (what industry material calls torque filtering). The reason is not safety but stability and driving quality: on a real car the torque number changes violently, and issuing it directly makes the driveline shudder and the car pitch back and forth; the recovery of the limit value especially needs care, and the principle an industry technical article states explicitly is that the limit value only falls and never rises, with any rise carrying hysteresis and a rate limit — otherwise, the moment battery power recovers the limit jumps up and the acceleration suddenly fails to connect. This layer decides comfort, but it is protecting the mechanics at the same time, and the two do not conflict.

#### Taking the minimum is not enough: the safety layer has to review independently, outside the chain

The first three sections are all about the functional side — working out the demand, finding the ceilings, smoothing the result. But the functional side cannot by itself guarantee that it has computed correctly: if it computes wrongly, it will not know. So the practice of functional safety is to separate the monitoring out. The EGAS working group's three-level monitoring concept is the most frequently cited paradigm in the industry: Level 1 is the functional level, which parses the pedal, computes torque and issues commands; Level 2 is the function monitoring level, which independently computes a permitted torque along a separate path and compares it with the torque the functional level actually produces; Level 3 is the controller monitoring level, which uses an external monitoring module and a watchdog to keep the environment in which Level 1 and Level 2 run sound. The core idea of this architecture is the separation of function implementation from monitoring — the monitoring level does not repeat the functional level's algorithm but independently recomputes the functional level's result.

Once the comparison is out of tolerance, the action is to enter a safe state within a specified time (cutting or limiting torque output, for example). That specified time has a formal basis in the standards: GB/T 34590-2022, Road Vehicles — Functional Safety (which adopts the ISO 26262-2018 series) defines the fault tolerant time interval, FTTI, as the minimum time span from the occurrence of a fault inside an item to a possible hazardous event, and the fault response time interval, FRTI, as the time span from detecting a fault to entering a safe state or emergency operation — the detection period, the decision time and the time to execute the action all have to fit inside that window. Every stage of this chain therefore has to leave itself room to be reviewed. The layered monitoring architecture of the safety layer itself belongs to [[functional-safety]] and is not unfolded here.

### 使用场景

**什么时候用**

- When you meet the same pedal position giving a different response from the car, use it to explain that this is not a broken pedal but limits that move — state of charge, temperature, grip conditions and drive mode differ, so the ceilings differ

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Same pedal position · different shove</span><span class="mk-tag blue">limits differ</span></div><div class="mk-row between"><span>Low battery / cold / slippery / Eco mode</span><span class="mk-tag orange">ceilings pressed down</span></div></div>
```

- When reading an interface definition of a vehicle control unit or a motor control unit and seeing torque request, torque limit and target torque side by side, use it to tell apart who proposes, who adjudicates, who limits and who executes

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Torque request</span><span class="mk-tag gray">several sources asking</span></div><div class="mk-row between"><span>Torque limit</span><span class="mk-tag gray">battery / motor / bus ceilings</span></div><div class="mk-row between"><span>Target torque</span><span class="mk-tag blue">issued only after arbitration</span></div></div>
```

**什么时候不用**

- Do not use it to explain why the motor can put out such a big torque: that is a question of the motor's external characteristic and the controller's capability, and arbitration cannot decide it

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">arbitration to explain motor capability</span><span>two different things</span></div><div class="mk-row between"><span class="mk-tag gray">External characteristic</span><span class="mk-tag gray">see motor evaluation metrics</span></div></div>
```

- Do not treat taking the minimum as the whole of vehicle torque management: how torque is split between two motors, and how recovery torque works with hydraulic braking, are allocation questions that come after the adjudication

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">min = all of torque management</span><span>there is also allocation</span></div><div class="mk-row between"><span class="mk-tag gray">How the axles split it</span><span class="mk-tag gray">see energy recovery and distribution</span></div></div>
```

### 容易混淆

- vs **VCU (vehicle control unit)**：the VCU is the controller that carries this chain, and its responsibility boundary and coordinates belong to [[vcu]]; this entry is about the chain itself — who proposes, who adjudicates, who limits, who executes — and does not repeat the VCU's list of duties.
- vs **Motor control unit**：what the motor control unit receives is already the arbitrated target torque, and what it handles is how to turn that torque into three-phase currents (see [[motor-controller]]); this entry sits upstream of it, and the interface between the two is exactly this torque value.
- vs **Functional safety**：functional safety is about how the monitoring architecture is layered, at what level development is done and how soon after a fault the system must enter a safe state (see [[functional-safety]]); this entry is about the functional-side chain from request to target torque and its arbitration rules, and the safety layer's independent review is touched on in a single sentence outside the chain.
- vs **Energy recovery**：recovery is also one request on this chain, only with a negative direction; but how recovery torque and hydraulic braking force are allocated and blended belongs to [[regen-braking]], and this entry treats it only as one input to the arbitration.

### 选择题

A car has a low battery and the air temperature is very low; the driver presses the accelerator pedal to the floor and the drive force the car gives is clearly smaller than usual. Which of the following statements is correct?

- A. The pedal position sensor has failed — the pedal is all the way down, yet it reports only a fraction of the opening
- B. The driver demand was pressed inside the limits at the arbitration stage: low temperature and low battery together pulled down the battery's dischargeable power, and the motor's capability is constrained by temperature too, so what goes out after taking the minimum is the can be given and is allowed to be given value
- C. This is the torque request, which shows that the vehicle control unit passed the driver's request to the motor control unit unchanged

答案: B

解析: The most common reason a pedal pressed to the floor still produces less than full force is not a fault in the input stage but the limiting stage at work: the battery's dischargeable power changes with state of charge and temperature, the capability of the motor and controller floats with temperature and speed, and the driver demand has to be taken to the minimum together with those ceilings. C is wrong in treating request and target torque as one thing — a request can be large, but what is issued is always the arbitrated value. A is a possible direction of failure, but if the pedal signal really failed there would usually be a fault warning or a limp state rather than a repeatable weakening that varies with temperature and state of charge.

### 告诉 AI

When explaining the chain from pedal to motor torque in a new energy vehicle, speak in five stages: (1) signal input — accelerator pedal position sensors commonly use two or more redundant channels plus a plausibility check against single-point failure (in the EGAS monitoring concept the pedal-travel demand in normal operation is determined by taking the minimum of the two sensor channels; the common practice on a real car is two voltages moving in opposite directions with a constant sum, and a deviation means a fault); (2) demand conversion — pedal position turned into driver demand torque according to the drive mode and the pedal characteristic; (3) gathering and arbitration — driver, driver assistance and speed limiting, stability control, energy recovery, creep and hill-hold requests exist at the same time, and the minimum is taken or priority decides; (4) capability constraints — battery dischargeable power (related to state of charge and temperature), the continuous and peak capability of motor and controller (related to temperature and speed), and the DC-bus voltage and current ceilings; (5) output of the target torque to the motor control unit for execution. When explaining why arbitration is necessary, make three points: demands come from several sources, the execution capability has hard ceilings, and the safety layer needs to review independently of the functional layer (the three-level monitoring architecture and FTTI/FRTI). When citing industry practice, note that it is an illustrative basis from industry technical articles rather than a public unified standard; every maker's arbitration priorities and torque limit calibrations are not disclosed, so do not invent numbers; write no investment advice and do not predict which route wins.

### 接下来学什么

- [[power-distribution]] —— next stop: the torque is set, so which path does the electricity leave by
- [[vcu]] —— a look back: the vehicle control unit that carries this chain, and where its responsibility boundary lies
- [[functional-safety]] —— for contrast: how the safety layer reviews independently, outside the chain

### 来源

- EGAS Working Group, "Standardized E-GAS Monitoring Concept for Gasoline and Diesel Engine Control Units" Version 6.0 (2015-07-13; the three-level monitoring concept — Level 1 the functional level, Level 2 the function monitoring level comparing the permitted torque with the actual torque, Level 3 controller monitoring; the pedal-value sensor design characteristics — two sensors with physically separate signal paths, a monitored sensor supply, two electrically isolated sensor grounds and a whole-travel plausibility check; in Level 1 normal operation the pedal-travel demand is determined by taking the minimum of the two sensor channels; the accelerator/brake plausibility check) —— document mirrored at：https://https.gooees.com/data/www.fusa-aspice.com.cn/static/upload/file/20240321/1710985095214001.pdf
- The same EGAS Working Group standardization document, Version 4.0 (held in the US NHTSA public docket NHTSA-2014-0108; the pedal-travel sensor design characteristics, the take the minimum sensor channel rule and the accelerator/brake plausibility clause quoted in this entry come from this version, and the mechanism agrees with Version 6.0)：https://downloads.regulations.gov/NHTSA-2014-0108-0021/attachment_1.pdf
- SAAB WIS Online, "Detailed description, engine management function" (manufacturer service technical document; lists the functions that may request engine torque — pedal, cruise control, TCS/ESP, air-conditioning and alternator compensation, idle, vibration damping and internal friction — and the functions that may limit torque — transmission control, engine protection, braking and so on, all finally coordinated into one common drive torque request; TCS and ESP may request torque reduction and also torque increase)：https://saabwisonline.com/9-3-9440/2011/2-engine/4-cylinder-diesel/edc-16-engine-management-system/technical-description/detailed-description-engine-management-function
- SAAB WIS Online, "Pedal position sensor" (manufacturer service technical document; two potentiometers on a 5V supply, one whose output voltage falls as the pedal goes deeper and one whose voltage rises, with the sum of the two held at about 5V, and a deviation of the sum beyond the limit judged a fault that enters limp home and limits the maximum speed to 2200 r/min)：https://saabwisonline.com/9-5-9600/2005/2-engine/trionic-t7-4-cyl/technical-description/pedal-position-sensor
- Science Popularization China, "Electronic Stability Program" (science communication platform of the China Association for Science and Technology; TCS requests reduced engine torque and lightly applies the brakes when the drive wheels spin, and ESP adds yaw-rate and steering-angle monitoring on top of it and actively reduces engine power when necessary)：https://www.kepuchina.cn/article/articleinfo?business_type=100&ar_id=218574
- Automotive electronics technical material, "Vehicle Control Unit (VCU)", torque management chapter (torque management split into demand torque analysis TQD, torque limitation TQR and torque filtering TQF; torque mode management priority running through the no-drive state, driving safety (ABS/ESP/braking force distribution/emergency braking), driver assistance (adaptive cruise/constant-speed cruise/hill descent control/hill start assist/automatic parking) and the larger torque first; the mapping between vehicle fault levels 0–4 and power limitation; DTC design complying with ISO 15031 and ISO 14229)：https://www.canfd.net/vcu.html
- Industry technical article, "Why is everyone working on the VCU in the EV era?" (illustrative basis: the vehicle control unit's torque request takes the minimum of the motor's maximum torque at the current speed times pedal opening, the torque converted from the BMS maximum permitted discharge power, and the motor control unit's maximum torque at the current speed; the wording is illustrative of a technical article and not a public unified standard)：https://www.eeworld.com.cn/emp/EEWorld/a392252.jspx
- Industry technical article, "An in-depth analysis of the VCU vehicle control unit" (common industry arbitration logic: drive torque takes the smaller of the driver demand and the permitted ceiling under the various limiting requests; torque intervention requests from stability control must be answered with priority; arbitration has to complete within a fixed period, commonly 10 milliseconds or less in the industry)：https://blog.csdn.net/weixin_31774841/article/details/164364258
- Industry technical article, "VCU model development in practice: the four functions from power-up to torque management" (the torque ceiling takes the minimum of motor peak, battery power limit and thermal limit and then clamps the demand from above; the torque limit value only falls and never rises, and any rise needs hysteresis and a rate limit; cruise requests drop out when the driver presses the pedal)：https://blog.csdn.net/weixin_29185199/article/details/164540266
- China Association of Automobile Manufacturers (CAAM), "Technical requirements and assessment methods for the functional safety ASIL levels of automotive control chips" (quoting GB/T 34590 terminology: the fault tolerant time interval FTTI is the minimum time span from the occurrence of a fault inside an item to a possible hazardous event with the safety mechanism not activated; the four ASIL levels are used to define the GB/T 34590 requirements and safety measures to be met)：http://file.caam.org.cn/2026/05/1778726975622049951.pdf
