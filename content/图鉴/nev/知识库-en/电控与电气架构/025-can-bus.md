## 025. CAN Bus

- id: `can-bus`
- 分类: `c22`

### 你可能会说

> "Dozens of controllers in a car — how do they talk to one another? They all hang on the same twisted pair: if several speak at once, do they not collide? And I hear CAN is already forty years old — do today's cars still use it?"

### 是什么

CAN (Controller Area Network) is a shared bus plus a set of rules that lets every node speak as an equal without turning the conversation into a mess: messages are broadcast and any node may transmit; when several nodes speak at once the message IDs settle the order, the smaller number goes first, the loser yields on its own and retries when the bus is idle, and the winning frame does not lose a single bit — it is the baseline network for in-vehicle control messages.

### 详解

- Broadcast-based and the post it holds: there is no host on the bus that grants permission to speak, and any node may speak the moment the bus is idle; every message sent is received by all nodes, and each decides by ID whether it needs it — "who sends, who receives" is decided by the message ID rather than by the wiring. Dozens of controllers share one pair of wires on this basis; the vehicle-wide baseline for control messages is laid right here.

- The system meaning of ID priority: the message ID is not just a label of identity but a priority — the smaller the number, the more urgent; messages tied to safety and powertrain response get small IDs and comfort messages get large ones, and priority is written into the message itself instead of being queued in software, so every node hung on the bus obeys the same order automatically.

- Rate and the split of subnets: rate and bus length are interlocked (the higher the rate, the shorter the usable bus), so one bus cannot serve the whole car — powertrain and chassis take the 500 kbit/s tier, body parts take lower tiers, and gateways forward between subnetworks, which is where "one car has several CAN buses" comes from; the CAN FD and CAN XL frame formats grow along payload and data-segment rate, and the three generations coexist with divided roles.

- Boundaries: this card does not cover the electrical process of bitwise arbitration, physical-layer measurement, or the timing of Bus-Off recovery — those engineering mechanisms are left to a deeper dive; the bandwidth route of automotive Ethernet belongs to [[automotive-ethernet]], the LIN and FlexRay tiers to [[lin-flexray]], harness and connectors to [[wiring-harness]], and the latency demands of the torque command chain to [[torque-request]].

### 先知道

- E/E Architecture（见 [[eea-system]]）
- Domain Controller（见 [[domain-controller]]）
- Vehicle Control Unit (VCU)（见 [[vcu]]）

### 别名

CAN、Controller Area Network、CAN bus communication、automotive CAN、CAN network

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: CAN bus topology — one differential twisted-pair trunk (CAN_H and CAN_L) with a 120 Ω terminator at each end, and three controller nodes tapping the trunk through short stubs; there is no master, and any node may start transmitting when the bus is idle."><defs><marker id="mk-can-bus-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-can-bus-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-can-bus-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-can-bus-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-can-bus-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-can-bus-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="63" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="105" y="72.55" text-anchor="middle" fill="var(--text-2)">VCU</text><rect x="158" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="72.55" text-anchor="middle" fill="var(--text-2)">Motor ECU</text><rect x="253" y="52" width="84" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="295" y="72.55" text-anchor="middle" fill="var(--text-2)">BMS</text><line x1="52" y1="114" x2="348" y2="114" stroke="var(--brand)" stroke-width="2"/><line x1="52" y1="134" x2="348" y2="134" stroke="var(--brand)" stroke-width="2"/><rect x="38" y="108" width="14" height="32" rx="1.5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><rect x="348" y="108" width="14" height="32" rx="1.5" fill="var(--surface)" stroke="var(--border)" stroke-width="1.4"/><line x1="105" y1="84" x2="105" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="105" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="105" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><line x1="200" y1="84" x2="200" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="200" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="200" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><line x1="295" y1="84" x2="295" y2="134" stroke="var(--brand)" stroke-width="1.6"/><circle cx="295" cy="114" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="295" cy="134" r="2.6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="45" y="162" text-anchor="middle" fill="var(--text-2)">120Ω</text><text x="355" y="162" text-anchor="middle" fill="var(--text-2)">120Ω</text><text x="200" y="182" text-anchor="middle" fill="var(--text-3)">CAN_H / CAN_L twisted pair</text></g></svg>
```

### 一句话

CAN has survived forty years not because it is fast but because it settles "who speaks first" in the physical layer — any node may speak, speaking loses no frame, an error is voided on the spot, a bad node takes itself off the bus, and it is cheap; it guards the baseline of control messages and is still growing upwards in the form of CAN FD and CAN XL.

### 演示注解


Figure note: Flow view — one trunk with three nodes and a 120 Ω terminator at each end.

Schematic: this view shows one thing only — the topology. One differential twisted-pair trunk carries the bus, a 120 Ω terminator at each end suppresses reflections, and three example controllers tap the trunk through short stubs; there is no master, and any node may start transmitting when the bus is idle. The nodes are representative only: how many nodes a real car carries and how they are split into subnetworks is decided by the vehicle network design, and the VCU, MCU and BMS in this example are usually not on the same subnetwork in a real car; cable lengths and harness routing follow each maker network specification.

Removed from the old figure: the bitwise-arbitration panel is no longer drawn — when several nodes speak at once the message IDs are compared, the smaller ID wins, the loser backs off at once and retries when the bus is idle, and the winning frame loses not a single bit. The old figure drew only a schematic bit sequence and did not stand for the ID values of any specific message; the rule itself is expanded in the body.

Original note kept: the correspondence between rate and bus length is CiA DS-102 recommendation, and the values used on a real car follow each maker network specification.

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

#### Who may speak first: priority is written into the message, not queued in software

To understand what CAN settles, look first at the difference between two approaches. Shared Ethernet uses "listen before talking, and if there is a collision everyone stops and waits a random while before trying again" — the collision itself is a loss, so the more collisions there are and the busier the bus, the lower the actual throughput. CAN has the winner decided the moment the nodes open their mouths: when several nodes transmit at once, the one with the smaller message ID sends its frame through to the end without losing a bit, while the one that cannot win falls silent at once, switches to receiving, and retries automatically when the bus is idle — no random back-off and no network-wide retransmission.

The meaning of this mechanism for the vehicle matters more than the mechanism itself: since the outcome is decided by the message ID, the ID is no longer just "which message is this" but "how urgent is this message". Vehicle network design therefore treats the numeric space of IDs as a priority table — messages tied to safety and to powertrain response get small IDs and comfort messages get large ones; priority need not be queued in any software, because it is already written into the message itself, and every node hung on the bus obeys the same order automatically. That is the real value of "no master and no slave": there is no host that grants permission to speak, and adding a node requires no change to anyone else's software as long as its message IDs are placed in the table.

The costs come with it. Arbitration gives "the higher priority goes first", not "a given message is certain to be sent out within some worst-case time" — when the bus is busy a low-priority message can be postponed again and again, and for how long depends on who is contending at that moment; scenarios with a hard latency ceiling need exactly the latter, so keep this boundary in mind when reading a network design (which scenarios therefore stay off CAN is covered later in the "Where it falls short" section). When reading a communication matrix (DBC), read the ID column as a priority column: how the numbers are distributed is direct evidence of where the vehicle puts "urgent".

#### Speed tiers: where 1 Mbit/s comes from, and where the three generations each grow

Classical CAN's rate ceiling was written down early and hard: ISO 11898, published in November 1993, standardised both the CAN protocol and a physical layer running at up to 1 Mbit/s (CiA official technical history). The matching engineering basis is CiA's DS-102 table of recommended bit timing and bus length — about 25 m at 1 Mbit/s, about 100 m at 500 kbit/s, about 250 m at 250 kbit/s and about 500 m at 125 kbit/s: the higher the rate, the shorter one bit time, and the delay of a signal running the whole bus and back has to fit inside one bit time, so rate and bus length are interlocked — a hard constraint of the mechanism, not the outcome of a trade-off. Vehicles therefore settle into a habit of splitting the network: subnetworks with high real-time demands such as powertrain and chassis take the 500 kbit/s tier, body parts take the 125–250 kbit/s tier, and gateways forward between subnetworks (industry technical material basis, 2026; the subnet split and the tiers differ by maker and are not mandated by the standard). "One car has several CAN buses" comes from here — not because the wiring is inconvenient, but because once rate and bus length are interlocked, one bus simply cannot serve the whole car.

The first real tier-up came in 2012: Bosch released CAN FD (CAN with Flexible Data-Rate), whose idea is to leave arbitration alone and change only the data — the arbitration segment still runs at the classical rate, the data segment switches to a higher rate, and the payload grows from 8 bytes to at most 64; in December 2015 the second edition of ISO 11898-1 brought the CAN FD frame format into the standard. The data-segment ceiling is not a unified number laid down by ISO — the standard text writes only that FD frames allow bit rates above 1 Mbit/s, and the actual ceiling is set by the physical layer and the transceiver — so quote a specific tier only with its source and configuration. The third generation is CAN XL: started by CiA at the end of 2018 (proposed by Volkswagen) and brought into the standard with the third edition of ISO 11898-1 in May 2024; CiA's official basis is a payload of 1 to 2048 bytes and a data-segment rate configurable up to 20 Mbit/s, with the priority ID used for arbitration separated from the content-addressing field — the former continues to decide who speaks first, the latter is responsible for "what this message is" — and CAN XL is also given the ability to encapsulate Ethernet frames and carry IP packets.

As of October 2026 the three generations coexist in vehicles: CAN 2.0 holds the installed control networks, CAN FD serves control and flashing with larger data volumes on new platforms, and CAN XL faces backbone and sub-backbone networks, with production volume still relatively small. For someone reading a vehicle network design, telling the generations apart matters not as a parameter table but as "which segment of this map runs which generation, and why" — the installed base, the increment and the backbone are three lines that map exactly onto the three generations' posts.

#### Why it has held its place for forty years

The timeline itself makes the point: Bosch started development in 1983 and published the protocol at the SAE congress in Detroit in February 1986, Intel delivered the first CAN controller chip, the 82526, in 1987 with Philips following with the 82C200, and it entered ISO 11898 in 1993, after which it has gone nearly forty years with hardly any replacement (CiA official technical history). Interestingly, the goal of the Bosch engineers was not to save harness — by CiA's account, reducing the harness was only a by-product and the driving force was "adding new functions to the vehicle", which explains why CAN's messages are identified by "content" rather than by "the node addresses of sender and receiver": the same frame can be taken up by any number of nodes, each taking what it needs, and functions can be stacked without rewiring.

That it can hold its place for so long is the result of several things being true at once. Cost is low: CAN controllers and transceivers are built into almost every automotive MCU, and adding a node costs only one cheap chip and a run of twisted pair, with no switch and no protocol stack. The physical layer is rugged: differential transmission cancels common-mode noise, and the termination and bit-timing rules are simple enough to be verified over the long term in a vehicle's electromagnetic environment. The fault-tolerance loop is complete: checks, acknowledgement and error handling form a closed loop in which "an error is voided on the spot and a bad node isolates itself", so a single-point fault cannot drag the whole network down for long — a value proven again and again in safety-related systems (how the error account is kept and how the isolation is timed are engineering-side mechanisms that this card does not expand). The ecosystem is the thickest: the DBC message database (developed by Vector Informatik in the 1990s and now the de facto standard for describing a vehicle's CAN network) lets the ECUs of dozens of suppliers align on one communication matrix, and tool chains such as CANoe and CANalyzer, oscilloscopes and bus analysers, and vehicle makers' diagnostic equipment and regulations (the legally required OBD-II diagnostic port includes a CAN_H/CAN_L pair) are all built on it. The cost of switching networks therefore lies not only in hardware but in the whole tool and process chain — which is why it is harder to replace than its technical parameters suggest, and also the deep explanation of why every step of the generational evolution so far has happened inside the CAN family: upgrading within the family keeps the ecosystem, switching protocols does not.

#### Where it falls short: three items, handed to the next three cards

The first is bandwidth. The raw data volume of cameras and lidar is several orders of magnitude above control messages, while classical CAN carries 8 bytes per frame and CAN FD 64 bytes per frame; even at the top tier they cannot carry such data flows — this is not a gap that tuning can close but a gap of orders of magnitude in the physical layer, and it is taken up by [[automotive-ethernet]]. The second is determinism. Arbitration gives "the higher priority goes first", not "a given message is certain to be sent out within some worst-case time"; when the bus is busy a low-priority message is postponed again and again, and for how long depends on who is contending at that moment. Scenarios with a hard latency ceiling such as a by-wire chassis need exactly the latter, which is also why time-triggered networks such as FlexRay were introduced (they belong to [[lin-flexray]]). The third is topology. A shared bus requires all nodes to be strung along one line and to share the bus load, whereas the new architecture that zones by position wants every zone wired and converged locally — the shape of a bus and the shape of a zonal architecture simply do not match, and that thread is taken up by the architecture evolution itself (see [[eea-evolution]]).

What is worth noting is that these three did not push CAN out. The mainstream practice today is layering: high-bandwidth data goes over Ethernet, hard real-time over time-triggered networks or dedicated links, and the great mass of remaining control and diagnostic messages stays on CAN and CAN FD — CAN has gone from "the only network in the car" to "one layer in the division of labour", rather than being replaced. Where the complexity the bus saves ends up is a story for the harness and connector layer (see [[wiring-harness]]).

#### Failure in the field: judging a node that "disappears from the bus"

The most common failure in a real vehicle is not the whole bus going down but one node falling completely silent: the instrument cluster reports a communication fault for a controller, the diagnostic tester cannot read it, and every signal of that message stops updating at the gateway; yet the controller's local functions may still work (its supply is fine and its indicator lamp is on), so "no response" does not mean "the controller is broken" — the node may simply have been isolated off the bus by its own error-management mechanism.

The criteria are ordered from soft to hard, because ruling out layer by layer is faster than pulling the harness apart:

- Read the DTCs first: what the gateway or vehicle controller has stored should be a communication-loss U code (such as the U0100 family, "lost communication with a controller"), not a sensor or actuator fault code of that node itself — the former points at the bus or the node being offline, the latter at measurement and control problems inside the node, and the two point at different layers.
- Then look at bus statistics: on a CAN analyser the node sends no frame at all, the other nodes' error-frame counters rise, and its own error account has been filled to the penalty line — that is a bus-off (isolated off the bus). If there are only occasional error frames and no isolation, interference or termination is the more likely cause. How the account is kept and when the node is let back on are engineering-side mechanisms; for judgement it is enough to know "the account fills, the node comes off".
- Then it lands on the physical channel: termination, shorts and harness crimping all live on this layer — the concrete measuring means (resistance with the power off, levels and waveforms with the power on) are engineering troubleshooting; for judgement it is enough to know that a problem on this layer is not solved by swapping the node, only by swapping a harness segment or fixing the termination.
- Check supply and wake-up last: if KL30 permanent power, KL15 wake-up or the chassis ground is missing, the node also stays off the bus — the symptom looks like isolation, but the DTCs and bus statistics do not match, which is how the two are told apart.

Handling: power-cycle first (an isolated node only recovers after re-initialisation), read and clear the DTCs, then reproduce once; then rule out the four layers in the order above — the DTC layer confirms whether it is communication loss only, the bus layer whether it is isolation, the physical layer the termination, shorts and crimping, and the supply layer permanent power, wake-up and ground. If the same node goes offline repeatedly, check its software transmit period, supply ripple and transceiver before replacing the whole harness.

Prevention: place one terminating resistor at each end of the bus and keep stub lengths short; leave enough priority headroom and transmit-period margin for safety-critical messages in the communication matrix and keep the bus load in a sensible range; crimp connectors and shield grounding to the harness specification. All three are cheaper than replacing a controller after the event.

### 使用场景

**什么时候用**

- When reading a vehicle network topology diagram or a communication matrix (DBC), use it to understand "why one bus can carry so many ECUs" and "why message IDs have to be allocated in advance"

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>a pile of IDs in the communication matrix</span><span class="mk-tag blue">the ID doubles as priority</span></div><div class="mk-row between"><span class="mk-tag gray">how to read it</span><span class="mk-tag gray">smaller number, more urgent</span></div></div>
```

- When investigating "an ECU suddenly vanished from the bus", use it to think of bus-off: the node may not be dead but isolated off the bus by its own error management, with its local functions still alive

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>one ECU gone completely silent</span><span class="mk-tag orange">suspect bus-off first</span></div><div class="mk-row between"><span class="mk-tag gray">error account filled</span><span class="mk-tag gray">the node pulls its own output</span></div></div>
```

- When you see "this car has several CAN buses, and each runs at such and such a speed", use it to understand the logic of splitting the network: rate and bus length are interlocked, and one bus cannot serve the whole car

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>powertrain 500 kbit/s</span><span class="mk-tag blue">high real-time demand</span></div><div class="mk-row between"><span>body 125–250 kbit/s</span><span class="mk-tag gray">gateways forward between them</span></div></div>
```

**什么时候不用**

- Don't use CAN to explain how camera or lidar data comes back: the orders of magnitude speak for themselves, and that is Ethernet's territory

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>camera raw data over CAN</span><span class="mk-tag red">orders of magnitude short</span></div><div class="mk-row between"><span class="mk-tag gray">what it belongs to</span><span class="mk-tag gray">automotive Ethernet</span></div></div>
```

- Don't read "CAN has priority arbitration" as good real-time performance: what it guarantees is the order, not the worst-case latency

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">high priority = latency certainly guaranteed</span><span>different things</span></div><div class="mk-row between"><span class="mk-tag gray">arbitration gives</span><span class="mk-tag gray">an order guarantee, not a latency one</span></div></div>
```

- Don't look at new platforms with the old impression that "CAN is 8 bytes only and 1 Mbit/s only": the frame format has been through two generations since

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">CAN is 8 bytes / 1 Mbit/s</span><span>stuck at CAN 2.0</span></div><div class="mk-row between"><span class="mk-tag gray">there is also</span><span class="mk-tag gray">CAN FD · CAN XL</span></div></div>
```

### 容易混淆

- vs **Automotive Ethernet**：CAN is the baseline for control messages — broadcast, arbitration by ID, rates counted in kbit/s; automotive Ethernet is the data backbone — point-to-point switching, bandwidth counted in hundreds of megabits and gigabits. The two divide the work between them; Ethernet is not "a faster CAN" (see [[automotive-ethernet]]).
- vs **LIN and FlexRay**：LIN is single-wire, master-slave and tens of kbit/s, and looks after low-cost body parts; FlexRay faces high real-time requirements and redundancy and is used in scenarios such as a by-wire chassis; CAN sits in the tier between the two and covers the widest ground (see [[lin-flexray]]).
- vs **CAN 2.0, CAN FD and CAN XL**：the three are three frame-format generations of one family, sharing the same arbitration and error-management rules, with the arbitration segment always running at the classical rate; for someone reading a vehicle network, what matters more is their posts on the car — CAN 2.0 holds the installed control networks, CAN FD serves control and flashing with larger data volumes on new platforms, and CAN XL faces the backbone and sub-backbone. On seeing "CAN", first ask which generation and which subnet.
- vs **CAN and UDS diagnostics**：CAN provides transport capability only up to the data link layer, while the format and service flow of diagnostic messages are laid down by UDS (Unified Diagnostic Services, ISO 14229); the two stand to each other as "road" and "cargo" (see [[diagnostics-uds]]).

### 选择题

On one CAN bus, nodes A and B start transmitting almost at the same moment, and A's message has a smaller ID than B's. Which statement is correct?

- A. Both nodes transmit their messages to the end, and the receivers stitch the two pieces of data together in the order they arrive
- B. A, with the smaller ID, goes first: B, finding it cannot win, yields at once and retries automatically when the bus is idle, while A's frame is sent out complete and loses not one bit
- C. The two messages superimpose on the bus and are both corrupted, so A and B each have to wait a random time and retransmit

答案: B

解析: CAN's arbitration is "non-destructive": when several nodes speak at once the message IDs are compared, and the smaller the number, the higher the priority; the loser gives up the bus while still transmitting, switches to receiving and retries automatically once the bus is idle, and the winning frame goes out complete from beginning to end — no retransmission and no random waiting. Option A is wrong because CAN frames are never split and stitched; option C describes exactly the mechanism CAN was designed to avoid.

### 告诉 AI

When explaining the CAN bus, treat it as one layer of the vehicle network's division of labour rather than a table of parameters: first make clear that there is no master and that it is broadcast — any node may speak when the bus is idle and all nodes receive, which is how dozens of controllers share one pair of wires; then explain the double identity of the ID — it identifies the message and, by its numeric value, acts as its priority, with safety and powertrain messages getting small IDs and priority written into the message itself instead of queued in software, while making clear that this is a priority guarantee, not a worst-case latency guarantee; then walk the generations with the source and date for each: classical CAN's 1 Mbit/s ceiling comes from ISO 11898 of November 1993, the rate-to-length correspondence from CiA DS-102 recommendations; CAN FD was released by Bosch in 2012 and brought into the second edition of ISO 11898-1 in December 2015, with arbitration unchanged, a faster data segment and a payload of up to 64 bytes — its data-segment ceiling is not a unified ISO number, so state that "the ISO text only writes above 1 Mbit/s and the actual ceiling is set by the physical layer and the transceiver"; CAN XL was brought into the standard with the third edition of ISO 11898-1 in May 2024, with a payload of 1–2048 bytes and a data-segment rate configurable up to 20 Mbit/s. Give the three generations' posts on the vehicle (installed control networks, control and flashing on new platforms, backbone and sub-backbone). State the boundary: the electrical process of bitwise arbitration, physical-layer measurement and the timing of Bus-Off recovery are not expanded in this card — they are engineering-side mechanisms for readers to dig into separately. Do not predict which network will win and do not write investment advice; for any figure with no authoritative source, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[automotive-ethernet]] —— next stop: who takes over the first thing CAN falls short of, bandwidth
- [[lin-flexray]] —— the other two tiers of rate and real-time performance: what LIN and FlexRay each look after
- [[wiring-harness]] —— where the complexity the bus saves finally lands, on the harness

### 来源

- CiA, "History of CAN technology" official technical history (Uwe Kiencke started development at Bosch in 1983, the protocol was published as "Automotive Serial Controller Area Network" at the SAE congress in Detroit in February 1986, based on non-destructive arbitration with no central arbiter, Intel delivered the first CAN controller, the 82526, in mid-1987 with Philips following with the 82C200, and ISO 11898 was published in November 1993, standardising a physical layer of up to 1 Mbit/s; reducing the harness was only a by-product; messages are identified by content rather than by node address)：https://can-cia.org/can-knowledge/history-of-can-technology
- ISO 11898-1:2015 standard page (published 2015-12, second edition; Classical CAN frames allow up to 1 Mbit/s and a payload of at most 8 bytes, while Flexible Data Rate frames allow bit rates above 1 Mbit/s and payloads above 8 bytes — the standard gives no unified ceiling for the data segment; withdrawn 2024-05)：https://www.iso.org/standard/63648.html
- ISO 11898-1:2024 standard page (published 2024-05, third edition; the data link layer supports the CAN XL frame format, with a data field of up to 2048 bytes)：https://www.iso.org/standard/86384.html
- CiA, "CAN XL" official page (CiA official basis: a payload of up to 2048 bytes and a data-segment rate configurable up to a maximum of 20 Mbit/s; transceiver tiers CAN HS up to 1 Mbit/s, CAN FD transceivers up to 2 Mbit/s, CAN SIC up to 8 Mbit/s and CAN SIC XL up to 20 Mbit/s; the CAN XL product list last updated 2026-03-26)：https://www.can-cia.org/canxl
- CiA DS-102, "CAN physical layer" text (1 Mbit/s corresponds to 25 m, 500 kbit/s to 100 m, 250 kbit/s to 250 m and 125 kbit/s to 500 m; at 1 Mbit/s the bit time is 1 μs, with 8 time quanta per bit and a sample point of 75%; nodes should support 20 kbit/s and be as compatible as possible with the other recommended tiers)：https://www.inp.nsk.su/~kozak/canbus/canphy.pdf
- GEMAC Fieldbus, "Recommended bittiming and bus length" clause compilation (relaying the CiA DS-102 V2.0 table of bit rate against bus length, bit time, time quanta and sample point, cross-validating the item above; retrieved as of 2026-10)：https://help.gemac-fieldbus.com/portal/en/kb/articles/recommended-bitiming-and-bus-length
- Influx Technology, "CAN bus errors: how the bus finds and contains them" (the error-counting rules come from ISO 11898-1: a transmit error adds 8 to TEC, a receive error adds 1 to REC and a successful transmit or receive subtracts 1; reaching 128 on either counter enters error-passive and reaching 256 on TEC enters bus-off; after bus-off, 128 occurrences of 11 consecutive recessive bits must be observed before rejoining)：https://www.influxtechnology.com/post/can-errors-basics
- Wikipedia, "CAN bus" entry (the 1991 Mercedes-Benz W140 was the first production car to use CAN multiplex wiring; Intel launched the first CAN controller chip in 1987; the definition of the bus-off state and the error-counter thresholds 127/255)：https://en.wikipedia.org/wiki/CAN_bus
- "Understanding the automotive CAN bus in one article — from principle to fault diagnosis" (CSDN technical blog, 2026; the vehicle network-splitting basis: powertrain 500 kbit/s–1 Mbit/s, chassis 500 kbit/s, body 125–250 kbit/s; a 120Ω terminating resistor at each end, giving a differential bus resistance of about 60Ω in parallel)：https://blog.csdn.net/weixin_73209751/article/details/161924786
- Embien, "DBC File Format: Automotive CAN DBC File and Messages Guide" (DBC was developed by Vector Informatik in the 1990s and is now the de facto standard for describing a vehicle's CAN network, an interface contract between multiple ECU suppliers)：https://www.embien.com/automotive-insights/exploring-the-dbc-file-format-in-depth
- Elektroda, "CAN Bus in Cars – How Controller Area Network Works in ECUs" (high-speed CAN at 500 kbit/s–1 Mbit/s for powertrain and chassis, medium speed at 125–250 kbit/s for body electronics and low-speed fault-tolerant at about 40–125 kbit/s; pins 6/14 of the OBD-II diagnostic port are CAN_H/CAN_L)：https://www.elektroda.com/qa,can-bus-cars-how-it-works.html
