## 035. Steer-by-Wire

- id: `steer-by-wire`
- 分类: `c31`

### 你可能会说

> "Isn't there a column connecting the steering wheel and the wheels? I hear it can be done away with now — so where does the feel of steering come from? And what happens if the steering fails?"

### 是什么

Steer-by-Wire (SBW) replaces the mechanical connection between the steering wheel and the steered wheels with electrical signals: the movement of the steering wheel is read by a sensor as a command, handed to a controller, and the motor on the steering gear then drives the wheels; the "road feel" in your hands is simulated by a force-feedback motor rather than transmitted back from the wheels. It is the last piece of "making the chassis electric" after the electronic throttle and brake-by-wire, and one of the preconditions for higher-level automated driving — the actuator must be drivable directly by software, and with redundancy. The production milestones have already opened: the Tesla Cybertruck (deliveries from November 2023) was the first to reach large-scale production, the NIO ET9 (deliveries from late March 2025) is officially "China's first production model with steer-by-wire", and GB 17675-2025 "Basic requirements for vehicle steering systems" takes effect on 1 July 2026.

### 详解

- The evolution of steering is a line of "more and more assist, less and less mechanism": pure mechanical steering pulled the linkage by human force alone; hydraulic power steering (HPS) used an engine-driven pump to do the work, easier on the arms but bulky and with an abrupt change of feel when the assist drops out; electric power steering (EPS) swapped hydraulics for a motor and varies the weight with speed, but a complete mechanical steering column still runs between the wheel and the road wheels — if the motor fails you can still steer by muscle. Steer-by-wire takes the last step: the mechanical column goes, and the steering wheel and the road wheels are fully decoupled.
- After decoupling, the steering-wheel end has only two jobs left: read the command and give feel. A steering-angle sensor reads the movement of the wheel as an electrical signal; the force-feedback motor "acts out" resistance according to speed and road surface — light at low speed, heavy at high speed, a little feedback when you cross a bump, and it can even filter the road out altogether (no more kickback through the rim). At the wheel end a steering motor drives the rack and pinion directly. In between, the steering ECU (electronic control unit) translates "the angle wanted" into "how much force the motor should give".
- Redundancy is the lifeline of steer-by-wire: with the mechanical link gone, electricity is the only path, and no single-point failure may take away the ability to steer. The industry's common answer is a backed-up chain end to end — dual-winding motors, dual power supplies, dual communication, dual controllers — where one path failing leaves the other to take over, with performance allowed to degrade but function not allowed to disappear. The thinking is the same as aviation's fly-by-wire: handing control to electrical signals presupposes that every failure mode has been argued through one by one.
- Why it is a precondition for automated driving: an L3-or-above system has to drive itself inside its ODD, which means the actuator must be drivable directly, precisely and reliably by the system — steering especially, since it is the actuator for "where to go". A mechanical column can of course be assisted by an EPS motor, but the mechanical coupling of "steering-wheel angle = road-wheel angle" lets the system do no more than hold the human up while they drive; once decoupled, the system can take the steering command over completely, and the steering wheel itself becomes "a peripheral needed only when a human is in the loop". Removing the column also helps cabin packaging and crash safety (the column is one of the hard points in a frontal impact).
- What the feel gains and loses: simulating road feel lets the steering ratio change as you please — a U-turn at low speed on a small lock, a lane change at high speed on a small angle (variable steering ratio) — and it can be combined with rear-wheel steering and active suspension in the "smart chassis" playbook (the ET9's official line is exactly the three together: steer-by-wire, rear-wheel steering and fully active suspension). The cost is the argument over "fake feel": the real friction information that used to come back from the wheels is replaced by a model, and poor calibration leaves it feeling electronic — from then on, how good the feel is depends on calibration skill, the half of the story told in [[chassis-tuning]].
- Regulation is the real switch for steer-by-wire adoption: steering is a safety part and was long bound by the default premise that "a mechanical connection is mandatory". Internationally, UN R79 (type approval of steering equipment) opened a certification path for variable-ratio and mechanically disconnected steering systems, requiring makers to show that the vehicle still runs safely in a fault state; on the Chinese side, GB 17675-2025 "Basic requirements for vehicle steering systems" was issued in December 2025, takes effect on 1 July 2026 and replaces the 2021 edition, and according to public reports and industry readings the new standard gives steer-by-wire a proper standing and moves the entry path towards regularisation (models such as the ET9 had previously been admitted through case-by-case argument; the wording of the clauses follows the standard's own text).
- Boundaries: the actuator of brake-by-wire belongs to [[brake-by-wire]] (775); how the chassis domain coordinates steering, braking, suspension and drive belongs to [[chassis-domain]] (785); the skateboard chassis as a whole-vehicle platform form belongs to [[skateboard-chassis]] (245), while this entry covers the actuator itself; the subjective evaluation of steering feel belongs to [[chassis-tuning]] (790); and the redundancy methodology of functional safety belongs to [[functional-safety]] (660).

### 先知道

- Vehicle Safety（见 [[vehicle-safety]]）
- Chassis Domain Control（见 [[chassis-domain]]）

### 别名

steer-by-wire system、steering by wire、SBW、electric steering

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view (top to bottom): the steering wheel passes its movement to the angle and torque sensor, then to the steering ECU, then to the steering motor, which drives the rack and the wheels; the feel motor at the wheel end simulates resistance as feedback — this signal chain replaces the mechanical steering column."><defs><marker id="mk-steer-by-wire-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-steer-by-wire-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-steer-by-wire-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-steer-by-wire-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-steer-by-wire-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-steer-by-wire-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="40" y="14" width="200" height="26" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="140" y="31.55" text-anchor="middle" fill="var(--on-brand)">Steering wheel</text><rect x="40" y="52" width="200" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="140" y="69.55" text-anchor="middle" fill="var(--text-2)">Angle / torque sensor</text><rect x="40" y="90" width="200" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="140" y="107.55" text-anchor="middle" fill="var(--brand)">Steering ECU</text><rect x="40" y="128" width="200" height="26" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="140" y="145.55" text-anchor="middle" fill="var(--brand)">Steering motor</text><rect x="40" y="166" width="200" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="140" y="183.55" text-anchor="middle" fill="var(--text-2)">Rack → wheels</text><line x1="140" y1="40" x2="140" y2="52" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-steer-by-wire-b)"/><line x1="140" y1="78" x2="140" y2="90" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-steer-by-wire-b)"/><line x1="140" y1="116" x2="140" y2="128" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-steer-by-wire-b)"/><line x1="140" y1="154" x2="140" y2="166" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-steer-by-wire-b)"/><rect x="268" y="14" width="100" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="318" y="31.55" text-anchor="middle" fill="var(--orange)">Feel motor</text><line x1="268" y1="27" x2="240" y2="27" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-steer-by-wire-o)"/></g></svg>
```

### 一句话

Steer-by-wire swaps the mechanical column between the steering wheel and the wheels for electrical signals: feel is "acted out" by a force-feedback motor, the wheels are driven by a steering motor, and redundancy makes sure steering survives an electrical failure — it is the last piece of "making the chassis electric" and a precondition for higher-level automated driving, arriving in 2025–2026 with production cars and the new GB 17675-2025 standard at the same time.

### 演示注解


Figure note: Flow view — the mechanical link is gone; angle signals drive the motor that moves the rack.

The schematic is the SBW signal chain from top to bottom: the steering wheel passes its movement to the angle and torque sensor, then to the steering ECU, then to the steering motor, which drives the rack and the wheels; the feel motor at the wheel end simulates resistance as feedback. The EPS comparison and production milestones the figure no longer draws are added here: EPS is motor assistance with the mechanical column still in place, so a failure can still be steered by muscle; SBW removes the column and gains a variable steering ratio, isolation from road kickback, freedom in the engine-bay layout and one less hard point in a frontal crash. Real designs also carry multiple backups at the winding, power-supply and communication levels, which the figure does not unfold; the feel motor is drawn at the wheel end, whereas in real products it is often integrated with the angle sensor and the self-centring mechanism into a steering-wheel assembly. Production milestones: Tesla Cybertruck (deliveries from Nov 2023) and NIO ET9 (deliveries from late Mar 2025, the maker’s wording for China’s first production steer-by-wire model). The specific redundancy architecture and feel calibration of each model are not published in detail; the makers’ technical material governs.

### 主线位置

当前: 4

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

#### The evolution path: more assist, less mechanism

A century of steering evolution compresses into one sentence: the force comes from a machine instead of a person, and the mechanism between the machine and the wheels keeps getting shorter. In the pure mechanical era the force from the steering wheel reached the wheels through the column and the linkage; in the hydraulic era an engine-driven pump did the work instead of the driver, so the wheel felt lighter, but the system was bulky and the assist characteristic did not change with speed; electric power steering (EPS) replaced the hydraulic pump with a motor, with the amount of assist adjustable by speed — light when parking, steady at speed — and it became the shared baseline of combustion cars and EVs. Note, though: in EPS there is still a complete mechanical steering column between the wheel and the wheels, and the motor only "helps turn", so the human always keeps a last mechanical path. Steer-by-wire does away with that column too — the steering-wheel end keeps only a sensor and a force-feedback motor, the wheel end only an actuator motor, and everything in between is electrical signals and software. The disappearance of the mechanical path is the biggest change of nature in the whole evolution: from "a motor assisting a person" to "a motor executing a command".

#### After decoupling: command, feel and redundancy each find their place

With the mechanical link gone, steering splits into three independent parts. The command chain: the steering-angle sensor reads the movement of the wheel, the steering ECU works out the target angle of the wheels together with speed, yaw and other states, and the steering motor executes it — so software can now do any "translation" in between: amplifying the angle at low speed (a U-turn on a small lock) and shrinking it at high speed (steadier at speed), which is the variable steering ratio. The feel chain: the force-feedback motor simulates resistance according to the situation, light at low speed and heavy at high speed, giving feedback in a corner, and it can also actively filter out road excitation — while the kickback through the rim disappears, so does the real information about tyre grip, and how good the feel is comes down to calibration (see [[chassis-tuning]]). The redundancy chain: electricity is the only path, so the whole chain is backed up — dual windings, dual power supplies, dual communication, dual controllers, so that any single-point failure still leaves steering ability, with performance free to degrade and function not free to disappear. Of the three chains, redundancy is the ground floor of regulation and safety, while command and feel are the ceiling of the experience.

#### Why it is a precondition for automated driving

Driver assistance that drives itself cannot get around one rule: the actuator has to obey the software. Braking and drive went electric long ago (for brake-by-wire see [[brake-by-wire]], for torque arbitration see [[torque-request]]), and steering is the last piece: in the EPS era the system could only apply a limited steering force through the assist motor, with the mechanical coupling between wheel and wheels always present — the system was "holding the human up while they drove"; after steer-by-wire the steering command is defined entirely by electrical signals, so the system can control where the wheels point precisely, quickly and independently, and the steering wheel drops to being "a peripheral needed only when a human takes part". That is exactly what L3-and-above systems ask of the actuator layer. The engineering side gains too: with the column gone the engine bay can be packaged more freely, the driving position is no longer constrained by a column, and a frontal impact has one less hard point to be specially protected.

#### Regulation and production: the switch is turning

Steering is a safety part, and regulation long assumed by default that "a mechanical connection is mandatory". For steer-by-wire to take to the road it first has to pass type approval: in Europe UN R79 leaves a certification path for steering systems with a variable ratio and no mechanical connection, the core requirement being proof that the vehicle still runs safely in a fault state; the Chinese counterpart is GB 17675 "Basic requirements for vehicle steering systems" — the 2025 edition, issued in December 2025, takes effect on 1 July 2026 and replaces the 2021 edition, and according to public reports and industry readings the new standard gives steer-by-wire a proper standing and moves the entry path towards regularisation (the wording of the clauses follows the standard's own text). Production and regulation make each other: the Tesla Cybertruck, with deliveries from November 2023, brought steer-by-wire into large-scale production; the NIO ET9, with deliveries from late March 2025, is officially "China's first production model with steer-by-wire" (and obtained the relevant European ECE certification in the first half of 2025 — ECE being the United Nations Economic Commission for Europe, per NIO's delivery announcements). Models before that mostly got in through case-by-case argument. The reasonable expectation is that once regulation lands, steer-by-wire will work its way down from flagship equipment — and its combination with rear-wheel steering and active suspension is exactly the hardware base of the "smart chassis" story (the coordination layer belongs to [[chassis-domain]]).

#### Key redundancy parameters and failure criteria

The safety of steer-by-wire is not "it never breaks" but "it can still steer when something breaks", which is why almost all of its key parameters live on the redundancy chain. The lock-to-lock travel of the steering wheel is the most tangible dimension: mechanical steering usually needs around 900° (fixed by rack travel and steering ratio), while a by-wire design has no such mechanical constraint and many production systems compress the total travel to 300°–540°, roughly halving the turns needed for a U-turn — the price is a larger equivalent steering ratio and the feel calibration has to be redone (see [[chassis-tuning]]). The other measurable parameters sit on three chains (the figures below are common engineering practice in the industry; the exact values vary with the platform and the safety goals, and the project's safety case governs):

- **Fault tolerant time interval (FTTI)**: following the thinking of ISO 26262-2018 "Road vehicles — Functional safety", the time allowed between the occurrence of a fault and the moment a safe state must be entered has to be defined first; steering systems are commonly set in the 100 ms order of magnitude — beyond that window the driver feels "the wheel does nothing" and cannot correct in time. The standard sets graded requirements for fault handling and safe states in safety-related systems; the specific clauses are subject to the standard text.
- **Actuation end**: after one winding of the dual-winding motor fails, the remaining winding must still deliver ≥ 50% of peak rack force so that the car can pull over; the verification is to inject an open winding on the rig and in the vehicle and then run the specified steering tests.
- **Communication end**: the message cycle on the dual-channel bus (CAN FD or automotive Ethernet) is designed at 10 ms; three consecutive lost frames (about 30 ms) mark that channel as failed and the backup takes over, and the steering wheel must not show perceptible free play during the switch.
- **Sensing end**: the two channels of the steering-angle sensor are cross-checked, and an angle difference > 2° lasting 100 ms raises a sensor fault — this is the most common root cause of "the wheel jitters slightly at low speed and does not return to centre when released".

In the field, sort the symptoms into three tiers: (1) you turn the wheel but the wheels do not move, or move clearly late (no rack displacement more than 100 ms after the command) — the command chain is broken, the highest-grade fault, so enter the safe state immediately (slow down, prompt the driver to take over, pull over); (2) the wheel suddenly feels heavy and returns more slowly but the car still steers — one power supply or winding has failed and the system has degraded by design, which is not a loss of control: limit the speed and read the fault codes at a workshop; (3) slight jitter at low speed and poor self-centring — the two sensor channels disagree or the zero point has drifted, judged by the angle difference and the zero offset, and fixed by re-calibrating the zero point. The only divide between the three is whether the car can still steer: what can still steer is degradation, what cannot is failure.

### 使用场景

**什么时候用**

- When you see "the steering column is gone" or "variable steering ratio" advertised, use it to separate two things first: decoupling (the structure changed) and feel (the calibration changed) — how good the feel is belongs to tuning, while decoupling's payoff is packaging and a precondition for automated driving

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"steer-by-wire feels synthetic"</span><span class="mk-tag blue">that is a calibration question</span></div><div class="mk-row between"><span class="mk-tag gray">decoupling = structure</span><span class="mk-tag gray">feel = calibration</span></div></div>
```

- When discussing L3 and redundancy, use it to explain why by-wire comes first: the actuator must be directly drivable by software and carry redundancy, and steering is the last piece of the puzzle

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>a precondition for L3</span><span class="mk-tag blue">the actuator layer goes electric first</span></div><div class="mk-row between"><span class="mk-tag gray">throttle · brakes · steering</span><span class="mk-tag gray">steering is the last piece</span></div></div>
```

**什么时候不用**

- Do not call EPS steer-by-wire: EPS is only motor assistance with the mechanical column still there, and after a failure you can still steer by muscle — the two have completely different failure logic

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">motor assist = by-wire</span><span>if the column is there it is EPS</span></div><div class="mk-row between"><span class="mk-tag gray">EPS: assists</span><span class="mk-tag gray">SBW: executes</span></div></div>
```

- Do not read "by-wire" as wireless: every by-wire system uses wired electrical signals; what is removed is the mechanical and hydraulic path, not the wires

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">by-wire = wireless remote control</span><span>not one wire is missing</span></div><div class="mk-row between"><span class="mk-tag gray">the mechanical and hydraulic paths go</span><span class="mk-tag gray">signals still run in the harness</span></div></div>
```

### 容易混淆

- vs **Electric power steering (EPS) and steer-by-wire (SBW)**：EPS is "a motor helping a person turn", with the mechanical link fully kept and muscle steering after a failure; SBW is "execution by electrical signal", with the column removed and redundancy keeping it safe. The test is a single question: is there still a mechanical path between the steering wheel and the wheels.
- vs **Road feel and road noise**：road feel is the steering resistance and feedback simulated at the steering wheel (this entry and tuning); road noise is sound transmitted into the cabin (see [[vehicle-nvh]]). One is in your hands, the other in your ears.
- vs **Steer-by-wire and rear-wheel steering**：rear-wheel steering can be a conventional mechanical or electro-hydraulic mechanism, or it can hang off the by-wire system; steer-by-wire describes how the command is transmitted, rear-wheel steering describes which axle joins in the steering — the two often appear together but are not the same thing (the ET9 combination follows its official line).
- vs **By-wire and the smart chassis**：steer-by-wire, brake-by-wire and active suspension are all actuator-layer parts; the coordinating layer that brings them together is the chassis domain controller (see [[chassis-domain]]). Buying by-wire hardware does not amount to having a smart chassis — the coordination layer still has to be there.

### 选择题

A car is fitted with steer-by-wire. While driving, one of the steering system's controllers suddenly fails. On the design logic of steer-by-wire, what is most likely to happen?

- A. The mechanical connection between the steering wheel and the wheels restores itself and the car is steered by muscle
- B. The backup path (the other of the dual windings, power supplies and controllers) takes over, steering ability is retained and may come with degraded performance; because the mechanical column is gone, redundancy is a mandatory design item rather than an option
- C. Steering fails completely and the only option is to brake to a stop

答案: B

解析: Steer-by-wire removes the mechanical link, so electrical signals are the only path, and redundancy (backup windings, power supplies, communication and controllers) is a design premise of such systems rather than an option — B is right: a single path failing is taken over by the backup, function is kept and performance may degrade. A does not hold: the mechanical column is gone, so there is no "mechanical connection" to restore. C is too pessimistic — the whole point of redundancy design is to avoid that outcome, unless the redundant system fails as a whole (an extreme scenario, and certification requires makers to argue through the failure modes).

### 告诉 AI

Please explain "steer-by-wire" as "the last step of the mechanical path": the evolution runs from pure mechanical steering → hydraulic power steering (HPS) → electric power steering (EPS, with the column still there and the motor only assisting) → steer-by-wire (SBW, the column removed and execution by electrical signal). After decoupling three things each find their place: the command chain (steering-angle sensor → ECU → steering motor, which turns a variable steering ratio into a software question), the feel chain (the force-feedback motor simulates resistance, and feel belongs to calibration) and the redundancy chain (dual windings, dual power supplies, dual communication, dual controllers, so that any single-point failure still leaves steering ability; the same idea as aviation fly-by-wire). It is a precondition for L3+: the actuator must be directly drivable by software and carry redundancy, and steering is the last piece after throttle and brakes. Regulation is the switch: Europe's UN R79 leaves a certification path for steering without a mechanical connection (requiring proof of fail-safe operation), while China's GB 17675-2025 was issued on 2025-12-02 and takes effect on 2026-07-01, replacing the 2021 edition (per the standards platform; public reports say the new standard gives steer-by-wire a proper standing, where models such as the ET9 had previously been admitted through case-by-case argument). Production milestones: the Tesla Cybertruck, deliveries from November 2023; the NIO ET9, deliveries from late March 2025 and officially "China's first production model with steer-by-wire", with the relevant European ECE certification obtained in the first half of 2025 (per NIO's announcements). Write no investment advice and forecast no adoption timetable. Boundaries: brake-by-wire belongs to 775 brake-by-wire, chassis domain coordination to 785 chassis-domain, the skateboard chassis platform form to 245 skateboard-chassis, feel calibration to 790 chassis-tuning, and the redundancy methodology to 660 functional-safety.

### 接下来学什么

- [[brake-by-wire]] —— the natural next step: the other half of the actuator layer alongside steering — brake-by-wire
- [[chassis-domain]] —— deeper: how the steering command is coordinated across the chassis domain
- [[adas-levels]] —— looking back: why the levels and the ODD treat actuator redundancy as a precondition

### 来源

- National Standards Full-Text Public Service Platform search page: GB 17675-2025 "Basic requirements for vehicle steering systems" (mandatory national standard; issued 2025-12-02, in force 2026-07-01, replacing GB 17675-2021 and GB 17675-1999)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=17675
- NIO official site, ET9 product page (official line: China's first production model with steer-by-wire technology; a smart chassis combining steer-by-wire, rear-wheel steering and fully active suspension)：https://www.nio.cn/et9
- Wikipedia, "Electric power steering" (further reading: the evolution background of electric power steering and steer-by-wire)：https://en.wikipedia.org/wiki/Electric_power_steering
- Wikipedia, "Tesla Cybertruck" (further reading: an overview of the Cybertruck's steer-by-wire and the November 2023 delivery milestone)：https://en.wikipedia.org/wiki/Tesla_Cybertruck
