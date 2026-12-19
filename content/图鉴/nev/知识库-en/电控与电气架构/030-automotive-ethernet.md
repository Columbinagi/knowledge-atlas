## 030. Automotive Ethernet

- id: `automotive-ethernet`
- 分类: `c22`

### 你可能会说

> Everyone says automotive Ethernet is a "faster CAN" — but on a CAN bus anyone can just hook another node on, so why does Ethernet instead need a pile of switches in one car, with every link run separately?

### 是什么

Automotive Ethernet is consumer Ethernet reshaped into an automotive-grade in-vehicle data backbone: four pairs of eight wires compressed onto a single twisted pair, the shared bus replaced by switched point-to-point links, and Time-Sensitive Networking optionally added for bounded latency — it solves how the huge data volumes from cameras and LiDAR move around inside the car, and its division of labour with CAN is not "fast versus slow" but two different communication models.

### 详解

- The topology became switched point-to-point: CAN is one shared bus with broadcast messages; on Ethernet each link serves exactly two ports, full-duplex and exclusive, and to connect more nodes you add switch ports — "a pile of switches per car" is not waste but the network structure itself being replaced; consumer Ethernet's four pairs of eight wires are compressed onto a single twisted pair in the automotive form, which is where the harness savings come from.
- Three posts: raw-data links for ADAS sensors (high-resolution cameras, LiDAR point clouds), the vehicle backbone (aggregated data between domain and domain, or between a zone and central computing), and diagnostics and flashing (DoIP and large OTA packages) — the earliest motive for putting Ethernet into the car was precisely to speed flashing up, and ADAS was the later force that pushed it onto the backbone.
- Determinism and the architecture bill: Ethernet by default transmits first-come, first-served, and only gains bounded latency when Time-Sensitive Networking (TSN) adds one network-wide clock and one schedule — a capability, not a default; switches, service-oriented middleware and the homework of testing and security bring the whole curriculum of network engineering into the car at the same time — the capability rises and so does the bill.
- Boundaries: this card does not cover PHY specifications and parameters, cable length and channel figures, the sub-standards of Time-Sensitive Networking, or register-level troubleshooting. CAN belongs to [[can-bus]], LIN and FlexRay to [[lin-flexray]], diagnostic services and OBD to [[diagnostics-uds]] (DoIP is mentioned only as one of Ethernet's uses), and the physical selection of harness and connectors to [[wiring-harness]].

### 先知道

- E/E Architecture（见 [[eea-system]]）
- CAN Bus（见 [[can-bus]]）
- Zonal Controller（见 [[zonal-architecture]]）

### 别名

automotive Ethernet、car Ethernet、vehicle Ethernet、automotive single-pair Ethernet (SPE)、in-vehicle Ethernet

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: switched automotive Ethernet topology — one central switch, with the front camera, LiDAR, domain ECU and vehicle backbone each attached through its own dedicated point-to-point full-duplex link; there is no contention for a shared medium."><defs><marker id="mk-automotive-ethernet-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-automotive-ethernet-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-automotive-ethernet-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-automotive-ethernet-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-automotive-ethernet-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-automotive-ethernet-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="40" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="60.55" text-anchor="middle" fill="var(--text-2)">Front camera</text><rect x="280" y="40" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="332" y="60.55" text-anchor="middle" fill="var(--text-2)">LiDAR</text><rect x="16" y="152" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="68" y="172.55" text-anchor="middle" fill="var(--text-2)">Domain ECU</text><rect x="280" y="152" width="104" height="32" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="332" y="172.55" text-anchor="middle" fill="var(--text-2)">Backbone</text><line x1="120" y1="64" x2="158" y2="98" stroke="var(--gray-4)" stroke-width="2"/><line x1="280" y1="64" x2="242" y2="98" stroke="var(--gray-4)" stroke-width="2"/><line x1="120" y1="168" x2="158" y2="134" stroke="var(--gray-4)" stroke-width="2"/><line x1="280" y1="168" x2="242" y2="134" stroke="var(--gray-4)" stroke-width="2"/><rect x="150" y="98" width="100" height="36" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="120.55" text-anchor="middle" fill="var(--on-brand)">Switch</text></g></svg>
```

### 一句话

CAN carries signals and Ethernet carries data — Ethernet came into the car not to run CAN faster but to move the huge data volumes from cameras and LiDAR; it and CAN are a division of labour between two communication models, not a speeded-up version of the same wire.

### 演示注解


Figure note: Flow view — every node has its own link into one central switch.

Schematic: this view shows one thing only — the topology. Ethernet links are point-to-point and exclusive: every node has its own full-duplex link to the switch, so adding a node means adding a switch port, not hanging another device on the same wire. The node count and link lengths do not represent a real layout; for the rate grades and their release dates see the body and the sources.

Removed from the old figure: the old figure compared CAN and Ethernet side by side — CAN is one shared bus, broadcasts every message and settles who transmits first by bitwise arbitration on the identifier (event-triggered, latency not bounded, the loser waits); Ethernet is best-effort by default and only becomes bounded once TSN is introduced; the conclusion was that CAN carries signals and Ethernet carries data, a division of labour rather than a replacement. That comparison now lives in the body and in the "easy to confuse" section.

Original note kept: the Ethernet side is equally best-effort before TSN is introduced, with no upper bound on latency; within TSN the clock and the schedule each do one job — synchronisation is the premise, scheduling is the means.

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

#### From shared bus to switched point-to-point: why Ethernet cannot "hang on a CAN wire"

CAN is a shared medium where one wire broadcasts to everyone: once a message goes out every node receives it, and the priority of the message ID decides who transmits first — a mechanism for "who speaks first", event-triggered in nature, so as soon as the load rises latency is no longer guaranteed. The only way to push more data through is to raise the rate, and with rate interlocked with bus length and the medium shared, that road does not go far.

Ethernet swaps in a different logic: the link is point-to-point and full-duplex, one link serves exactly two ports, and there is no such thing as "contending for the wire" in between, hence no arbitration mechanism either. To connect more nodes you add switch ports — which is where "a pile of switches per car" comes from once Ethernet moved on board; it does not speed CAN up, it replaces the network structure itself: every port's bandwidth is its own, so adding nodes costs nobody throughput, and the switch naturally becomes the point where each zone's data converge — the domain and zonal architectures grow on exactly this footing. Even the physical form was newly made: household gigabit Ethernet uses four pairs of eight wires, and the automotive version compresses it onto a single twisted pair (in 2013 the surround-view camera of the BMW X5 ran 100 Mbit/s over a single unshielded twisted pair, the earliest volume case, and this form was later standardised by IEEE).

#### Why ADAS has to use it: bandwidth is a matter of arithmetic

Work out what "raw data" means and it is clear why CAN cannot carry it. On an uncompressed basis of 8 megapixels, 12 bits per pixel and 30 frames per second, a single video stream runs at roughly 2.9 Gbit/s (an illustrative figure converted from those pixel, bit-depth and frame-rate assumptions, not a measured value for any product) — nearly thirty times what a 100 Mbit/s link can take. The reason the industry could send camera pictures over a 100 Mbit/s automotive Ethernet link in the early years is that the camera module compressed first: the BMW X5's camera module encoded images as H.264 and, because the Main profile has longer latency, used only I-frames of the Baseline profile (2013 basis).

So automotive Ethernet's three posts are three faces of one thing: (1) raw-data links for ADAS sensors (high-resolution cameras, LiDAR point clouds), the direct reason its bandwidth grades kept climbing; (2) the vehicle backbone — aggregated data between domain and domain, or between a zone and central computing; (3) diagnostics and flashing, DoIP (a diagnostic transport protocol running over IP) and large OTA packages. The third is in fact the first reason it went on board: Ethernet entered the vehicle initially to raise controller flashing speed — faster flashing converts directly into gains in line takt and after-sales time, the item most easily under-counted when doing the vehicle-level arithmetic.

#### Time-Sensitive Networking: turning "best effort" into "departing on a timetable"

Ordinary Ethernet makes no latency promise: frames wait in queues and go first-come, first-served, so safety-related messages can be stuck behind a long train of entertainment data. TSN (Time-Sensitive Networking — a family of standards that patches determinism onto Ethernet) fits it with two things — one network-wide common clock and one schedule: the clock aligns switches and end stations to the same time base, and the schedule assigns each class of traffic the time windows in which it may transmit; add mechanisms such as "a higher-priority frame may interrupt a lower-priority frame already being sent" and "critical traffic travels redundant paths that back each other up", and latency goes from "a matter of luck" to having an upper bound.

This is the deep split from CAN: CAN uses priority to allocate "who speaks first", TSN uses time to allocate "when to speak" — both aim at determinism, but the mechanisms are entirely different. TSN, however, is a capability rather than a default: switches and end stations must support the relevant features, and the schedule has to be computed offline and verified entry by entry — which is exactly where its deployment threshold lies; the sub-standard lineage and the configuration detail belong to the engineering side and are not expanded in this card. It is worth noting that the impression that "Ethernet just means fast" is itself shaky — at the sensor and actuator level the Ethernet family also has a 10 Mbit/s low-speed grade replacing classic CAN segments in a multi-drop manner, so the family extends towards the low-speed end as well — choosing a network was never about "newer and faster is better" but about the post and the data volume.

#### The cost: a switched network does not come for free

The first bill is at the physical layer: PHY transceivers, switch chips, shielded cables and connectors all cost more than CAN transceivers, and the gigabit grade is markedly stricter about channel quality (insertion loss, return loss, mode conversion). The second is in software: on top of IP you need a service-oriented middleware (SOME/IP, DDS and the like) to state clearly who provides which service, and link setup, timing debugging and conformance testing are all more complex than with CAN; the configuration and verification threshold of TSN is a separate piece of work on its own.

The third is in testing and security: IP means addressable and remotely reachable, so once the diagnostics and flashing link opens outward the attack surface grows with it — routing activation, authentication and gateway isolation become compulsory questions (see [[automotive-cybersecurity]]). In other words, Ethernet turns the in-vehicle network from "a ring of wires" into a small IP network: capability goes up, and the whole curriculum of network engineering moves into the car along with it.

#### Failure symptoms and field criteria: link degradation, CRC errors and "it works after swapping the cable"

Symptom: an Ethernet link rarely breaks outright; most failures are degradation after the physical-layer margin has been eaten away — periodic tearing, dropped frames or brief black screen in the surround-view or front camera; steadily rising CRC/alignment error counters on the receive side in the controller log; the PHY reports link down and reconnects by itself within a few hundred milliseconds (link flap). What these share is being intermittent, self-recovering and gone after swapping a harness segment or a connector: the root cause is usually the channel, not the protocol stack — which is also its most reliable dividing line from "wrong configuration".

Criteria (three steps): (1) align the counters — read the management counters of the PHY and of the switch port (CRC error count, link-state transition count, a link-quality indication and the like; for the exact registers and thresholds see the PHY manual and the text of the relevant standard) just before and just after the fault; if the error counts line up with the timestamps of the picture anomalies, the fault is pinned to that link segment; (2) check the margin — the link is designed to an extremely low target bit error rate (on the order of 10⁻¹⁰; for the exact threshold see the standard text), so any observable CRC error means the margin has been used up, with the usual causes being a badly crimped connector, incomplete shield grounding, or a cable and connector that do not match (the gigabit grade is pickier about cable and connector quality, and mixing in unshielded cable fails first here); (3) only then suspect configuration — a wrong TSN schedule or inconsistent VLAN/priority mapping also drops frames, but those drops come at a fixed cadence and are distinguishable from the random distribution of physical-layer errors.

Handling and prevention: once a link segment is identified, replace the whole segment (harness together with the connectors at both ends, not just one end); include that link's error rate and link quality in end-of-line (EOL) sampling; and at the design stage choose the cable by rate grade (shielded twisted pair for the gigabit grade) and limit the length by link type, treating margin as a design input rather than something to tune after the fact.

### 使用场景

**什么时候用**

- When judging which post a link belongs to, work out the data volume and the real-time requirement first, then decide whether it is a sensor data link, a backbone link, or no Ethernet at all

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Front camera, 8 MP · raw image</span><span class="mk-tag blue">sensor data link</span></div><div class="mk-row between"><span>Door module · a few status values</span><span class="mk-tag gray">no need for Ethernet</span></div></div>
```

- When discussing domain controllers or zonal architecture, use "why the backbone is Ethernet" to explain the aggregation of data between domains

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Zone → central computing</span><span class="mk-tag blue">Ethernet backbone</span></div><div class="mk-row between"><span>Sensor → zone</span><span class="mk-tag orange">routed by data volume</span></div></div>
```

**什么时候不用**

- Do not call small signals such as steering, windows or lights "Ethernet material" too: the data volume is small and the cost is sensitive, so CAN and LIN remain the better-value choice (see [[lin-flexray]])

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Ethernet everywhere in the car</span><span>not worth the cost</span></div><div class="mk-row between"><span class="mk-tag gray">Small signals</span><span class="mk-tag gray">CAN / LIN is better value</span></div></div>
```

- Do not use "higher bandwidth" as a reason Ethernet can replace CAN: control messages need latency determinism, and CAN and TSN solve the same problem along two different roads — for the mechanism comparison see [[can-bus]]

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">high bandwidth = can replace CAN</span><span>two different things</span></div><div class="mk-row between"><span class="mk-tag gray">Control messages</span><span class="mk-tag gray">need determinism</span></div></div>
```

### 容易混淆

- vs **CAN Bus**：CAN is a shared bus where messages are broadcast and the transmit order is decided by arbitration on the identifier, event-triggered with latency that varies with load; Ethernet is switched point-to-point with exclusive links and best-effort by default, gaining determinism through TSN's time windows. The difference lies in two scheduling mechanisms, "who speaks first" versus "when to speak"; the rate grade is only a consequence, not the difference itself (see [[can-bus]]).
- vs **Rate grades (100 Mbit/s and 1 Gbit/s)**：the same Ethernet protocol stack with different physical-layer rate grades. The 100 Mbit/s grade can use unshielded twisted pair, while the 1 Gbit/s grade is more sensitive to the channel and usually needs shielded cable. Which grade to pick depends on the data volume and the link's post, not on "newer is better".
- vs **DoIP**：DoIP is a transport protocol that runs diagnostic services over IP and is only one of Ethernet's uses; diagnostic services proper (UDS) and OBD belong to [[diagnostics-uds]].
- vs **Classic automotive Ethernet (100BASE-TX)**：100BASE-TX runs on four pairs of eight wires with links reaching tens of metres and is the usual form on a diagnostic connector; the in-vehicle single-pair form is designed around automotive link lengths. The two share the same protocol stack but differ in physical layer and harness requirements — on seeing "Ethernet", first tell which one is meant.

### 选择题

A model uses one 100 Mbit/s automotive Ethernet link to connect a surround-view camera to a controller. The uncompressed raw image from a front 8-megapixel camera now has to go onto that same link. Which of the following judgements is correct?

- A. Yes: Ethernet is a "scalable bus", so you just hang one more node on the same wire
- B. No: Ethernet is an exclusive point-to-point link, so adding a node means adding a switch port; and the uncompressed raw data is in the Gbit/s range, which 100 Mbit/s cannot hold — either move to the gigabit grade or compress at the source
- C. No, because Ethernet does not support switches: one device can only talk to one device

答案: B

解析: An Ethernet link is point-to-point, full-duplex and exclusive, and expansion goes through switch ports — you cannot hang a node directly on the wire the way you can with CAN, which is where A goes wrong, while C goes wrong in reading "point-to-point" as "no switches allowed". On bandwidth, on an uncompressed basis of 8 megapixels, 12 bits per pixel and 30 frames per second a single stream runs at about 2.9 Gbit/s, far beyond 100 Mbit/s (an illustrative figure converted from those pixel, bit-depth and frame-rate assumptions, not a measured product value); that also explains why automotive Ethernet cameras in the early years generally compressed inside the module before transmitting.

### 告诉 AI

When explaining automotive Ethernet, first make clear that it and CAN are two communication models: CAN is a shared bus with broadcast messages and the transmit order decided by the priority of the message ID, event-triggered; Ethernet is switched point-to-point with exclusive links and best-effort by default, gaining determinism from the common clock and schedule of Time-Sensitive Networking (TSN) — do not write it up as a "faster CAN". Set out its three posts (sensor data links, the vehicle backbone, diagnostics and flashing) and its architecture bill (switches, service-oriented middleware, the homework of testing and security); on diagnostics, saying only that DoIP is a diagnostic transport protocol running over IP is enough, since diagnostic services and OBD are another topic. For any bandwidth conversion (such as an uncompressed video bit rate), state the assumed pixel count, bit depth and frame rate and declare it an illustrative figure rather than a measured product value; give the rate grades only as orders of magnitude (100 Mbit/s, 1 Gbit/s) without expanding PHY standards, cable length or channel figures, and treat TSN only as the concept of "clock plus schedule" and its deployment threshold without expanding the sub-standard lineage. Where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average; do not predict which bus route wins and do not write investment advice.

### 接下来学什么

- [[lin-flexray]] —— next stop: what low-speed LIN and deterministic FlexRay each look after
- [[can-bus]] —— a look back: the arbitration and scheduling mechanisms of a shared bus
- [[zonal-architecture]] —— further reading: where the Ethernet backbone sits in a zonal architecture

### 来源

- PEAK-System, "100BASE-T1 and 1000BASE-T1: What Engineers Need to Know About Automotive Ethernet" (technical material; 100BASE-T1 corresponds to IEEE 802.3bw-2015 and 1000BASE-T1 to IEEE 802.3bp-2016, both full-duplex point-to-point over a single twisted pair, with an automotive Type A link of about 15 m and, for 1000BASE-T1, a further Type B link of about 40 m, and any branch requires a switch; the gigabit grade is more sensitive to insertion loss, return loss and mode conversion and usually needs shielded twisted pair; 100BASE-T1 has become the default link for cameras, infotainment and DoIP diagnostics, while 10BASE-T1S replaces classic CAN segments in a multi-drop manner)：https://www.peak-system.com/know-how/blog/100base-t1-and-1000base-t1-what-engineers-need-to-know/
- ODVA 2017 conference material, "PoE, PoE++, PoDL – Enhancements to IEEE 802.3" (2017; IEEE 802.3bp 1000BASE-T1 published in June 2016 with Type A automotive 15 m / Type B industrial 40 m; IEEE 802.3bw 100BASE-T1 published in October 2015 with links of up to about 15 m; IEEE 802.3cg 10BASE-T1S aimed at 10 Mbit/s)：https://www.odva.org/wp-content/uploads/2021/09/2017-ODVA-Conference_Woodman_Lounsbury_-Enhancements_to_IEEE_802.3_FINAL.pdf
- Ethernet Alliance, "Ethernet ecosystem driven by applications, not speed alone" (2017-01-04; IEEE 802.3bw-2015 100BASE-T1 and IEEE 802.3bp-2016 1000BASE-T1 are both automotive/industrial Ethernet over a single twisted pair)：https://ethernetalliance.org/blog/2017/01/04/ethernet-ecosystem-driven-by-applications-not-speed-alone/
- People's Daily Online Finance republishing Nikkei Technology Online, "BMW's automotive Ethernet strategy: aiming for 1 Gbit/s transmission speed" (2013-08-14; the new X5 launched in September 2013 used BroadR-Reach between the surround-view camera and the ECU, achieving 100 Mbit/s over one unshielded twisted pair; the camera module encoded in H.264 and used only I-frames of the Baseline profile because the Main profile has longer latency; the original motive for adopting Ethernet was to save the cost of LVDS shielded cabling)：https://finance.people.com.cn/BIG5/n/2013/0814/c348883-22558666.html
- Wevolver, "Automotive Ethernet Provides an Optimum Data Network" (originally in the Mouser / Microchip electronics magazine; 100BASE-T1 first appeared in a volume vehicle in 2013 and was standardised in 2015, 1000BASE-T1 was defined in 2016, and 10 Mbit/s IEEE 802.3cg and 2.5/5/10 Gbit/s IEEE 802.3ch were released in 2019 and 2020 respectively)：https://www.wevolver.com/article/automotive-ethernet-provides-an-optimum-data-network
- CS Topics entry, "IEEE 802.1Qbv (Scheduled Traffic)" (IEEE 802.1Qbv was published in 2015 as an amendment to IEEE 802.1Q, defining the time-aware shaper TAS and the gate control list GCL; synchronisation is provided by IEEE 802.1AS gPTP at sub-microsecond level; the IEEE 802.1 TSN task group was reorganised from the AVB task group in 2012)：https://cstopics.com/encyclopedia/networking/emerging-network-paradigms/time-sensitive-networking/ieee-802-1qbv-scheduled-traffic
- "A new generation of automotive Ethernet architecture technology based on TSN and automotive application practice" (a reposted technical article; 802.1Qbv governs each queue's open/close time windows with a gate control list GCL, with a guard band of at most about 1500 bytes corresponding to about 12.5 μs, 802.1Qbu splits frames into preemptable frames and express frames to achieve preemption, and 802.1CB relies on switch hardware for frame replication and elimination; 802.1AS-2020 adds clock and transport-path redundancy)：https://zone.ci/secarticles/wx/578418.html
- Huahai Technology, "DoIP (automotive Ethernet diagnostic protocol stack)" (DoIP follows ISO 13400 and specifies the transport layer, network layer, data link layer and physical layer; the UDP discovery port and the TCP data port are both 13400, and the message length field is 4 bytes; DoIP carries only diagnostic messages, while diagnostic services proper are still specified by UDS)：http://www.ecucoder.com/plus/view.php?aid=577
