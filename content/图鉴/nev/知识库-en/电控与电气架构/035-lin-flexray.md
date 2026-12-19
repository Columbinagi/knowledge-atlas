## 035. LIN & FlexRay

- id: `lin-flexray`
- 分类: `c22`

### 你可能会说

> In the same car, why do small motors like windows and seats get a communication wire of their own instead of just joining CAN? And FlexRay, which by-wire chassis used to advertise — why is it rarely mentioned now: is it useless, or has something else taken its place?

### 是什么

LIN (Local Interconnect Network) and FlexRay are the two roles at opposite extremes of the in-vehicle network grades: LIN strings slow-changing body parts such as windows, seats and wipers into a subnetwork over a single wire with master-slave polling, in exchange for communication that adds almost no cost; FlexRay uses dual channels and time-triggered scheduling to take on the hard real-time tasks CAN could not handle at the time (by-wire chassis, active suspension), in exchange for predictable latency and redundancy — neither is a "better CAN"; each answers the cheapest corner and the most deterministic corner of the same three questions: bandwidth, determinism and cost.

### 详解

- LIN's mechanism is master-slave polling rather than "transmit whenever you like": one master node sends headers in turn according to a pre-arranged schedule, the identifier in the header decides which node answers that frame, and only the named slave returns data; there is no arbitration and no collision (collision detection is superfluous because all communication is initiated by the master). Slave nodes align their baud rate to the sync field sent by the master, so they can do without a crystal oscillator (the quartz component that gives a controller its clock tick) — a key part of why a LIN node is cheaper than a CAN node.
- LIN's specification limits: a single wire plus ground, at most 16 nodes (1 master plus up to 15 slaves), a bus length of up to 40 m, a rate of up to the 20 kbit/s order (common grades 19.2 / 10.4 / 9.6 kbit/s) and a payload of at most 8 bytes per frame. These figures follow the physical-layer wording of the ISO 17987 family and the consistent statements in industry technical material; the public abstract of ISO 17987-1:2025 itself gives only the series structure and the use-case framework and does not repeat the node limit, and this entry has not compared the standard text clause by clause (for the search basis see the sources).
- LIN's price is exactly what it traded away for cost: the rate is low enough to carry only status values; the single-wire structure is more sensitive to electromagnetic interference and references power and ground; and once a function involves a safety-critical action, LIN's determinism and diagnostic capability are both insufficient — which is why it stays at the body-part layer only.
- FlexRay's mechanism is time-triggered: communication is organised into repeating communication cycles, and each cycle is divided into a static segment and a dynamic segment. The static segment is TDMA with fixed-length time slots (time-division multiple access, where who owns which slot is arranged in advance), each node transmitting in its own slot, so latency and jitter have a hard guarantee; the dynamic segment uses minislots competing by priority to carry event-driven messages. There are at most 2047 frame identifiers, a payload of at most 254 bytes and a cycle counter of 0–63.
- FlexRay's dual channels are why it was chosen for by-wire chassis at the time: the two channels can be configured as redundancy (the same data travels both ways, so a single-channel fault does not stop delivery), or each can transmit its own data to combine bandwidth; on top of that an optional "bus guardian" checks whether each node keeps time, preventing one bad node from disrupting the whole timetable. For control loops that need to know with certainty when the next frame arrives (steering, braking, active suspension), that determinism is itself a product feature (see the timing requirements of the command chain in [[torque-request]], and the safety-goal requirements in [[functional-safety]]).
- Boundaries: this entry covers only LIN's and FlexRay's own mechanisms and where they sit in the bandwidth + determinism + cost grading. CAN's arbitration and priority mechanisms belong to [[can-bus]], automotive Ethernet and TSN to [[automotive-ethernet]], the harness, connectors and topology to [[wiring-harness]], and why the architecture moved from distributed to domain and zonal controllers to [[eea-evolution]].

### 先知道

- Controller Area Network (CAN)（见 [[can-bus]]）
- E/E Architecture Evolution（见 [[eea-evolution]]）
- Torque Request（见 [[torque-request]]）

### 别名

local interconnect network、LIN bus、FlexRay bus、low-speed body bus、in-vehicle network grades

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view, side by side: on the left LIN runs on one single wire, where a master starts each poll and several slaves answer; on the right FlexRay has two channels, the node attaches to both, and each channel transmits in fixed static-segment slots."><defs><marker id="mk-lin-flexray-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-lin-flexray-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-lin-flexray-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-lin-flexray-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-lin-flexray-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-lin-flexray-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="200" y1="14" x2="200" y2="210" stroke="var(--border)" stroke-width="1" stroke-dasharray="4 4"/><text x="16" y="28" font-weight="700" fill="var(--text-2)">LIN · master / slaves</text><text x="212" y="28" font-weight="700" fill="var(--text-2)">FlexRay · dual channel</text><line x1="112" y1="56" x2="112" y2="190" stroke="var(--brand)" stroke-width="2"/><rect x="20" y="96" width="74" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="57" y="115.55" text-anchor="middle" fill="var(--on-brand)">Master</text><line x1="94" y1="111" x2="112" y2="111" stroke="var(--brand)" stroke-width="2"/><rect x="136" y="56" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="68" x2="136" y2="68" stroke="var(--brand)" stroke-width="1.6"/><rect x="136" y="110" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="122" x2="136" y2="122" stroke="var(--brand)" stroke-width="1.6"/><rect x="136" y="164" width="48" height="24" rx="3" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="112" y1="176" x2="136" y2="176" stroke="var(--brand)" stroke-width="1.6"/><text x="160" y="44" text-anchor="middle" fill="var(--text-2)">Slaves</text><line x1="160" y1="48" x2="160" y2="56" stroke="var(--text-3)" stroke-width="1.4"/><rect x="208" y="102" width="56" height="74" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1.6"/><text x="236" y="143.55" text-anchor="middle" fill="var(--text-2)">Node</text><line x1="264" y1="120" x2="384" y2="120" stroke="var(--brand)" stroke-width="2"/><line x1="264" y1="158" x2="384" y2="158" stroke="var(--brand)" stroke-width="2"/><line x1="286" y1="116" x2="286" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="286" y1="154" x2="286" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="308" y1="116" x2="308" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="308" y1="154" x2="308" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="330" y1="116" x2="330" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="330" y1="154" x2="330" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="352" y1="116" x2="352" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="352" y1="154" x2="352" y2="162" stroke="var(--text-3)" stroke-width="1"/><line x1="374" y1="116" x2="374" y2="124" stroke="var(--text-3)" stroke-width="1"/><line x1="374" y1="154" x2="374" y2="162" stroke="var(--text-3)" stroke-width="1"/><text x="319" y="88" text-anchor="middle" fill="var(--text-2)">Static slots</text><line x1="319" y1="94" x2="319" y2="120" stroke="var(--text-3)" stroke-width="1.4"/></g></svg>
```

### 一句话

An in-vehicle network is not one bus ruling everything but four grades split by "how much bandwidth, how much determinism, how cheap" — LIN catches the body parts that do not need speed at the lowest cost, FlexRay buys determinism and fault tolerance with time and redundancy; ask those three questions before asking which one to use.

### 演示注解


Figure note: Flow view — LIN polls one master, FlexRay sends on dual channels in slots.

Schematic: the left column shows LIN polling — one single wire, the master sends the header and only the addressed slave answers, so one master serves many slaves with no collision and no arbitration; the right column shows FlexRay dual channels and the static segment — the node attaches to both channels (usable as redundancy or as combined bandwidth), and each channel transmits in fixed slots scheduled in advance, which gives latency an upper bound. The two columns illustrate the mechanism only; node counts and slot counts do not represent a real configuration.

Removed from the old figure: the old figure arranged the four network grades as a staircase with rate to the right and determinism and cost upward — LIN (20 kbit/s order, windows, seats, wipers), CAN and CAN FD (classic 1 Mbit/s), FlexRay (10 Mbit/s per channel, X-by-wire and active suspension), automotive Ethernet (100 M / 1 G / 10 G). Why the grades are split and how each rate is worded are expanded in the "three questions" section of the body; the staircase expressed only the relation between grades, not a real scale.

Original note kept: the rate of each grade follows the consistent wording of standards and industry technical material, and the rate grade a specific model actually uses is governed by that model network specification.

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

#### Choosing a network in three questions: bandwidth, determinism, cost — each holds one corner

In-vehicle networks split into several grades not because engineers like having many protocols but because the three constraints pull against each other and cannot all be satisfied at once: bandwidth demands more expensive transceivers, more careful cabling and shielding; determinism demands giving up the free-for-all of "whoever speaks first takes the wire" in favour of a timetable arranged in advance; cheapness demands tolerating slowness and tolerating weaker interference immunity. Every network picks one position among the three and stands there.

So the logic of the grading becomes easy to remember: LIN stands at the cheapest corner, paying with slowness and a fit only for non-safety-critical work; CAN stands at the general-purpose grade for control messages, trading arbitration for flexibility but with no guaranteed latency in extreme cases (see [[can-bus]]); FlexRay stands at the determinism corner, buying an upper bound on latency and fault tolerance with time triggering and dual channels, paying with cost, complexity and bandwidth that reaches only the 10 Mbit/s order; automotive Ethernet stands at the bandwidth corner, carrying the backbone at 100 Mbit/s to 10 Gbit/s over twisted pair and leaving real-time problems to be patched by TSN mechanisms (see [[automotive-ethernet]]). The four grades are not a relay race of the advanced replacing the backward but four different answers.

That also explains why a LIN subnetwork usually joins the trunk through a gateway: a door status inside one LIN subnetwork, to cross into another subnetwork or be shown on the instrument cluster, has to be forwarded by the master node acting as a gateway (which is often also a CAN node) — the economics of grading are realised precisely by this arrangement of "cheap locally, translated at the boundary".

#### LIN: squeezing the cost of the whole link to the floor

LIN's design goal fits in one sentence: wherever CAN is overkill, use LIN instead. It saves in four places — the medium is a single wire; slave nodes need no crystal oscillator because they align their clock to the sync field sent by the master; the protocol is simple enough to implement with an ordinary UART-class peripheral (UART = universal asynchronous receiver/transmitter, the common serial port on a chip) plus one transceiver; and master-slave polling is inherently collision-free, so no arbitration logic or the software complexity around it is needed.

The limits bought by those savings are structural too: a rate of up to the 20 kbit/s order means it can carry only status values (slow variables such as switches, position and temperature) and can carry neither images nor a control loop that needs frequent refresh; the single-wire structure is more sensitive to electromagnetic interference and references power and ground, so damaged wiring causes problems more easily; there is no redundancy and diagnostic capability is limited. Its typical uses are therefore confined to body parts that are "slow-changing, of ordinary reliability requirement and numerous" — windows, seat adjustment, wipers, lights, mirrors and HVAC flaps — whose node count adds up to a great deal, and that is exactly where cost sensitivity lies.

The key to understanding LIN is this: its slowness is not a failure to keep up but the inevitable result of driving the whole link cost to the floor. Comparing its rate with CAN's is like comparing a city runabout with a truck on payload — the two designs start from different constraints.

#### FlexRay: building determinism into the timetable

FlexRay addresses the class of problem CAN handles poorly: not "fast enough on average" but "must arrive on time in the worst case too". Its approach is to cut bus time into repeating communication cycles; within a cycle the static segment comes first — a fixed TDMA slot table in which each node owns its slot, transmitting when its slot arrives and waiting for the next cycle once it has passed, so every frame's latency has an upper bound and jitter is bounded too; after the static segment comes the dynamic segment, where minislots compete by priority and event-driven messages are placed, ending as soon as they run out and deferring those that do not fit to the next cycle. This hybrid structure — static for determinism, dynamic for flexibility — is the most fundamental difference from an event-driven bus.

The value of determinism shows most plainly in control loops: controllers for steering, braking and active suspension must exchange data on a fixed rhythm, and if a frame's arrival time is unpredictable the control law has to leave a larger safety margin and the vehicle responds more sluggishly; conversely, if every frame's arrival instant can be promised, the controller can be tuned tighter. That is why by-wire chassis (X-by-wire) chose it at the time — once an uncertain delay appears in the command chain, the safety-goal argument has to be redone (see [[functional-safety]], [[torque-request]]). On top of that, dual channels (usable for redundancy or to aggregate bandwidth), the optional bus guardian, global time synchronisation and CRC checking together make up its fault-tolerance measures. FlexRay is standardised in the ISO 17458 family, whose Part 1 was published in February 2013 and confirmed as current on review in 2019.

One thing it does not have should be added: FlexRay itself provides no native encryption or authentication, and under today's security requirements a security layer has to be built on top of the protocol — a gap left by the era in which it was designed, not an implementation defect.

#### Positions change; the grading logic does not

FlexRay's position today is a question that requires separating fact from statement. The verifiable part: the ISO 17458 family it corresponds to is still current and not withdrawn; public market research on a 2025 basis shows that it still holds a certain share of in-vehicle communication interfaces, but new platforms generally choose Ethernet when they need a high-speed backbone, and FlexRay stays mostly in existing scenarios with a special requirement for determinism (a third-party market research estimate, see the sources). Some third-party analyses even give forecast figures of a year-on-year decline in node share, but such forecasts come from market research firms, not from official conclusions of standards bodies or vehicle makers.

The part on which no judgement can be made: this round of searching found no official statement from ISO, AUTOSAR or any vehicle maker declaring FlexRay "obsolete" or "discontinued", so this entry does not write conclusions such as "has been replaced" and states only that public statements show its role concentrating in particular functional areas while new platforms mostly choose Ethernet for the high-speed backbone. Which grade will be merged or disappear in future is route prediction and outside this entry's scope.

What is truly stable is the grading logic itself: as long as the car still has body parts that are "slow-changing, numerous and must be cheap", a grade like LIN will always be needed; as long as there is still a control loop that "must arrive on time in the worst case", something will always have to carry the determinism duty — whether that duty falls to FlexRay or to Ethernet with TSN is an architectural choice, not a change of principle (on the architecture side see [[eea-evolution]], [[zonal-architecture]], [[domain-controller]]).

#### Failure symptoms and field criteria: a whole LIN subnet failing and FlexRay slot collisions

A LIN failure is easy to diagnose precisely because its physical layer is a single wire: one slave node or one harness segment shorted to ground pulls the level of the whole subnet down, so the windows, seats and wipers on that same subnet fail together — quite unlike a single node dropping off a CAN bus, this is a whole segment rather than a single point. Symptom: the master reports LIN communication timeout or checksum-class DTCs and the affected functions all go dead; put an oscilloscope on the bus against ground and, if the bus sits permanently at the dominant level (dominant pulled close to ground, recessive close to the supply voltage; on a 12 V system the receiver typically uses 40% / 60% of the supply voltage as the dominant / recessive decision thresholds, i.e. around 4.8 V / 7.2 V, with the exact thresholds in the transceiver clauses of ISO 17987-4, the LIN Part 4 electrical physical layer (EPL) 12 V specification), a node is holding the wire down or the harness is shorted to ground; if the bus sits permanently high (close to 12 V) and not even a header gets out, it is more likely a broken wire or a failed master transceiver; if the sync field and header are normal but nothing answers after a given PID, the named slave is the one that has dropped off. Handling: locate it by unplugging at the connectors segment by segment (drop slaves first and see whether the level recovers) and check whether the 30 kΩ slave pull-up and the 1 kΩ master pull-up are missing or badly crimped; then cross-check the timing — at the 19.2 kbit/s grade one bit lasts about 52 μs, so a measured bit width that deviates points first at the master's clock or its baud-rate configuration. Prevention: route the LIN wire as an independent risk with respect to shorts to power and ground, and include "the whole subnet communicates" in end-of-line (EOL) functional sampling.

A FlexRay failure, by contrast, comes from the timetable rather than the wire: two nodes configured into the same slot in the static segment, or one node's clock synchronisation drifting, corrupts that slot's data wholesale while the bus itself is perfectly healthy — so it does not show up as a broken wire but as data missing on a fixed beat. Symptom: the control loop misses frames on its fixed rhythm, the receiving node reports slot-boundary / sync-frame related errors and its error counters climb, and in the severe case a node enters halt or passive (receive-only) mode. Criteria: (1) split by channel first — if channel A is fine and B is not, the problem lies in the harness and connectors of the faulty channel (redundancy is covering for it right now, so do not wait until both channels fail); (2) then check synchronisation — global time synchronisation should reach the sub-microsecond order and anything beyond the tolerance is a synchronisation failure (for the exact tolerance see the clock-synchronisation clauses of ISO 17458-2:2013, the FlexRay Part 2 data link layer specification), so start from the oscillator and sync-frame reception; (3) check the configuration last — a slot allocation table, cycle length or macro tick changed during integration is the most common cause of "frames suddenly missing after a software flash". Handling: keep two rollback-able versions of the timetable configuration (one before and one after integration) and capture one full communication cycle with a bus analyser during end-of-line testing to verify slot occupancy; prevention: put the timetable under version control together with the software instead of treating it as a debugging parameter to change at will.

### 使用场景

**什么时候用**

- When you get a model's network topology table or wiring diagram and want to know why a function hangs on a particular layer — take it apart with the three questions: how much bandwidth does it need, how much latency may it tolerate, how much cost is it worth

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Windows / seats / wipers</span><span class="mk-tag blue">slow-changing · non-safety-critical</span></div><div class="mk-row between"><span class="mk-tag gray">The three answers</span><span class="mk-tag gray">land on the cheapest grade</span></div></div>
```

- When discussing whether a function can move from CAN to LIN to save cost, first confirm that it is not safety-critical and that its latency requirement is loose

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Thinking of moving a function to LIN</span><span class="mk-tag blue">ask about determinism first</span></div><div class="mk-row between"><span class="mk-tag gray">Safety-critical</span><span class="mk-tag orange">leave it · a network change means redoing validation</span></div></div>
```

**什么时候不用**

- Do not use this entry to explain why the architecture moved from distributed to central computing: the network is one layer inside the architecture, and architecture evolution itself belongs to that line

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">explaining architecture evolution with network protocols</span><span>different layers</span></div><div class="mk-row between"><span class="mk-tag gray">Architecture evolution</span><span class="mk-tag gray">read it on its own line</span></div></div>
```

- Do not judge how advanced something is by its rate: LIN's slowness is bought by its design goal, not a failure to keep up; and do not assume FlexRay can replace the whole vehicle network just because its rate is high

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">high rate = more advanced = takes everything</span><span>none of the three holds</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">each grade stands by bandwidth · determinism · cost</span></div></div>
```

### 容易混淆

- vs **CAN**：CAN is a multi-master, event-driven bus where bitwise arbitration decides who transmits first and the higher priority goes earlier, but worst-case latency has no hard upper bound; LIN is a single-master subnetwork polled by a schedule, inherently collision-free and without arbitration, at the price of a low rate. The two most often appear together: a LIN subnetwork hangs below the CAN trunk and its master node acts as the gateway (see [[can-bus]]).
- vs **Automotive Ethernet**：Ethernet solves bandwidth and is used for the backbone and high-data-volume links; to take on deterministic tasks it must be supplemented by the TSN mechanism rather than relying on a schedule of its own. The difference from FlexRay is not speed but where determinism comes from (see [[automotive-ethernet]]).
- vs **Low-speed fault-tolerant CAN**：a body network does not automatically mean LIN — the low-speed fault-tolerant CAN defined by ISO 11898-3 also carries body functions in the 40–125 kbit/s range and can tolerate a single-wire fault in the harness. So the real reason for "body parts use LIN" is cost and node count, not that "body parts can only use LIN".
- vs **The claim that "FlexRay is obsolete"**：what is verifiable is that the ISO 17458 standard it corresponds to is current, that public market research shows its share concentrated in particular functional areas, and that new platforms mostly choose Ethernet for the high-speed backbone; what is not verifiable is the conclusion "obsolete" — this round of searching found no official statement to that effect from a standards body or a vehicle maker, and this entry does not adopt that judgement.

### 选择题

A car has these components needing communication: window motors, seat position adjustment, wipers, and the actuators of a by-wire chassis. Under the "bandwidth + determinism + cost" grading, which of the following statements is correct?

- A. Putting all four on CAN is simplest — CAN is faster than LIN, and the higher the rate the safer, so there is no need to split into two networks
- B. Slow-changing, non-safety-critical parts such as windows, seats and wipers normally go on LIN (single wire, master-slave polling, the 20 kbit/s order) and are caught at the lowest cost; only by-wire actuators with a hard timing-determinism requirement need a time-triggered network such as FlexRay — the grading rests on bandwidth, determinism and cost, not on which is more advanced
- C. By-wire actuators should go on LIN, because with few nodes and a short line the latency of master-slave polling is more controllable than FlexRay's

答案: B

解析: Choosing a network comes down to three things. Body parts are "slow-changing, numerous, cost-sensitive and non-safety-critical", so LIN's single wire and master-slave polling are the best value, at the price of a low rate, weak immunity and no redundancy — prices that do not matter for this use. A by-wire chassis needs the determinism of "arriving on time in the worst case", which LIN cannot give and CAN's event triggering cannot promise either, so history chose FlexRay's time-triggered structure (static-segment TDMA plus dynamic-segment minislots) with dual-channel redundancy. A errs by treating "high rate" as the only criterion; C errs by mistaking "few nodes, short line" for a source of determinism — determinism comes from the timetable and global time synchronisation, not from small scale.

### 告诉 AI

When explaining LIN and FlexRay, first set out the three constraints behind in-vehicle network grading — bandwidth, determinism and cost — and make clear that the four grades (LIN / CAN / FlexRay / automotive Ethernet) each hold one corner rather than the advanced replacing the backward. For LIN, explain why the combination of "single wire + master-slave polling + no arbitration + no crystal oscillator on slaves" drives cost to the floor, and what its limits are (a rate of up to the 20 kbit/s order, weak immunity on a single wire, a fit only for non-safety-critical work). For FlexRay, explain why "communication cycle = static-segment TDMA + dynamic-segment minislots" can give an upper bound on latency, and what dual-channel redundancy and the bus guardian each do. For any figure, give the source and the date: LIN specifications cite the ISO 17987 family (the physical-layer wording and the consistent statements in industry material; the public abstract of ISO 17987-1:2025 does not repeat the node limit), and FlexRay specifications cite the ISO 17458 family (Part 1 published 2013-02 and confirmed as current on review in 2019). On FlexRay's current position, state only "the changes in share and role shown by public market research (with year and institution, marked as a third-party estimate)" and "no official announcement of its obsolescence from a standards body or vehicle maker was found"; do not write conclusions such as "already obsolete" or "has been replaced", and do not predict which route wins; do not write investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[wiring-harness]] —— further reading: these networks all end up in the harness, connectors and topology
- [[can-bus]] —— comparison: how arbitration and priority work in the control-message grade
- [[automotive-ethernet]] —— comparison: how bandwidth and TSN supply real-time behaviour in the backbone grade

### 来源

- ISO 17987-1:2025, "Road vehicles — Local Interconnect Network (LIN) — Part 1: General information and use case definition" (ISO website; published 2025-05, Edition 2, replacing ISO 17987-1:2016; gives the series structure and the use-case framework and standardises terminology, with this revision changing the master/slave terms to commander/responder)：https://www.iso.org/standard/85125.html
- ISO 17458-1:2013, "Road vehicles — FlexRay communications system — Part 1: General information and use case definition" (ISO standards library; published 2013-01-21, effective 2013-02, confirmed as current on review 2019-05-03, current status not withdrawn)：https://www.intertekinform.com/en-us/standards/iso-17458-1-2013-601055_saig_iso_iso_1376149/
- ISO 17458-2:2013, "Road vehicles — FlexRay communications system — Part 2: Data link layer specification" (ISO standards library; gives the protocol's basic characteristics — synchronous and asynchronous frame transmission, frame latency and jitter guarantees under synchronous transmission, priority under asynchronous transmission, single/multi-master clock synchronisation, error detection and scalable fault tolerance)：https://infostore.saiglobal.com/en-gb/standards/iso-17458-2-2013-r2018--601056_saig_iso_iso_1376152/
- dSPACE, "Bus and network protocols" (FlexRay uses deterministic TDMA, with fixed-length slots in the static segment and minislots in the dynamic segment, up to 10 Mbit/s per channel, dual channels usable for redundancy or aggregated bandwidth, and an optional bus guardian; also states that ISO 17458 Parts 2/3 are the data link layer and Parts 4/5 the physical layer)：https://dspace.com/zh/zho/home/applicationfields/ind-appl/automotive-industry/communication-system.cfm
- Tektronix application note, "Debugging CAN, LIN and FlexRay Automotive Buses with an Oscilloscope" (FlexRay's dual channels used in two ways — redundancy, or 10 Mb/s per channel for 20 Mb/s in total; frame ID range 1–2047, payload up to 254 bytes, cycle counter 0–63; static frames in predetermined-length slots and dynamic frames of variable length)：https://www.tek.com/de/documents/application-note/debugging-can-lin-and-flexray-automotive-buses-oscilloscope
- iCAN Hack knowledge base, "Local Interconnect Network (LIN)" (LIN with one master and at most 16 slaves, bus length up to 40 m, up to 19.2 kbit/s (20 kbit/s from LIN 2.0), frame structure and sync-field mechanism, standardised as ISO 17987 in 2016 and updated in 2025, terminology changed to commander/responder)：https://icanhack.nl/knowledge-base/networks/lin-bus
- The Hardware Book, "LIN Bus" (single wire with ground reference, maximum 20 kbps, bus length up to 40 m, at most 16 nodes, that is 1 master + 15 slaves, 30 kΩ pull-up on slaves and 1 kΩ on the master, standards LIN 2.2A / ISO 17987-4:2016 / SAE J2602)：https://www.hardwarebook.info/LIN_Bus
- Dataintelo, "Automotive Communication Chips Market" (2025 basis: FlexRay takes about 16.2% of the automotive communication chip market, new platform designs mostly choose Ethernet as the high-speed backbone, and FlexRay tends to be stable in niche applications rather than expanding; a third-party market research estimate, not an official conclusion)：https://dataintelo.com/report/automotive-communication-chips-market
- PW Consulting, "Vehicle Network Interfaces Market" (2025 basis: LIN/FlexRay interfaces take about 20.2% of that interface market, remaining mainly in specific functional areas where cost and real-time behaviour match, without large-scale replacement of CAN/CAN FD; a third-party market research estimate, not an official conclusion)：https://pmarketresearch.com/it/gnss-timing-module-market/vehicle-network-interfaces-market
