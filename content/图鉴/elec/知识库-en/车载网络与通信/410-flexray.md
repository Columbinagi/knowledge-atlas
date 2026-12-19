## 410. FlexRay

- id: `flexray`
- 主题: `t4`

### 你可能会说

> CAN's arbitration has "uncertainty" — what about scenes that demand strict deadlines?

### 是什么
FlexRay (a dual-channel time-triggered vehicle bus — communication time divided into fixed static slots, messages sent in their own slots, ISO 17458 family, name reference) is the representative of "time determinism". It exists because CAN guarantees priority order but not the delay of low-priority messages; X-by-wire (steer-by-wire, brake-by-wire) demands "every millisecond, guaranteed" — the slot mechanism gives a hard promise. In engineering terms, what it sells is "worst-case latency that can be written into a design document and verified" — the rate only has to be adequate.

### 别名
FlexRay bus、Time-triggered bus、Dual-channel bus、By-wire bus

### 正文分点
#### Principle
The core is time triggering: the network synchronizes to one time base, the communication cycle divides into fixed static slots, each node owning dedicated slots — "send on cue, guaranteed delivery"; latency becomes a design value, not a statistic. Dual channels (A/B) serve redundancy (same message on both) or doubled bandwidth. A dynamic segment is optional but static slots are the working heart in practice. The price: time-base synchronization (network-wide clock-skew management) and slot planning (low bandwidth utilization — empty slots still consume time).

Seeing it against CAN makes it clearest: CAN is "whoever has something to say grabs the line by priority", so a message's actual delay depends on who else is transmitting; FlexRay is "taking turns according to a prepared timetable", and which cycle and which slot a message leaves in is a constant fixed at design time. Worst-case latency can therefore be calculated first and verified later, and the bound does not move with load — the essence of determinism is not being faster but being promiseable.

The price follows from that: once the time base drifts, the whole table is misplaced; empty slots cannot be lent out; and the table is rigid — three bills that decide it only pays back where latency must be proven.

#### Communication cycle and frame structure
Dissecting one frame shows why it is expensive but justified: the header is five bytes — indicator bits (frame type and sync/startup frame flags), an 11-bit frame ID (1–2047), payload length, and a header CRC; the payload carries up to 254 bytes; the trailer is a 24-bit CRC. Header and trailer together are eight bytes, so short frames are eaten by overhead — hence the usual practice of packing several signals from one controller into a single frame.

The cycle length is configurable, commonly in the millisecond range (5 ms is a typical magnitude). At 10 Mbit/s with a 5 ms cycle, a rough calculation gives about 50,000 bits, or roughly 6 KB, of theoretical capacity per channel per cycle (calculated value, excluding headers and slot idle time); after subtracting per-slot overhead and empty slots, usable payload must be checked slot by slot — payload sets slot length, and slot length times slot count sets cycle length.

Static slots are uniform across the network and repeat every cycle; a frame ends when it ends, and the remaining time cannot be lent to another node — that is the origin of "empty slots still consume time". The dynamic segment uses minislots arbitrated by frame ID, offering only bounded contention rather than a design guarantee; the cycle counter increments each cycle and lets receivers judge whether a cycle was lost.

#### Time-base sync and cluster startup
Time triggering presupposes that the whole network agrees on one table. Synchronization is distributed: in each static segment, sync nodes send sync frames while the other nodes measure the difference between actual arrival and local expectation, applying an offset correction and then a rate correction; typically two or more sync nodes are configured, with a median-like algorithm resisting a single bad node. Network-wide sync error can reach the sub-microsecond magnitude (typical magnitude, illustrative; the tolerance depends on cluster parameters and crystal configuration).

Cluster startup has its own sequence: coldstart nodes send startup frames first, simultaneous startups are separated by a collision-avoidance symbol, the remaining nodes join after receiving startup frames, and a sleeping cluster is woken by a wakeup pattern; the protocol state machine has configuration, ready, wakeup, startup, normal active, normal passive, and halt states — reading the state machine beats guessing during troubleshooting.

Once synchronization fails, the consequence is not a lost frame but a misaligned table: nodes prefer to stop transmitting rather than transmit in the wrong slot, which is why time-base monitoring and degradation strategies are part of the safety design.

#### What it does
X-by-wire communication chassis (steer-by-wire/brake-by-wire — the latency guarantee is part of the safety argument), high-end chassis time synchronization (deterministic multi-ECU coordination), high-safety redundant communication (dual-channel mutual backup). As of 2026, with by-wire chassis moving from concept to production, FlexRay's deterministic value is being re-discussed.

Functionally it sits on links where several controllers must exchange data on the same beat: active suspension aligns wheel speed, body height, steering angle and yaw rate; a chassis domain controller collects actuator commands and state feedback on a fixed beat; redundant steering and braking actuators back each other up on the dual channels — the point is that one beat late is a phase error, not that the data volume is large.

#### How to use: slot planning and cluster design
Designing a cluster is essentially compiling a signal list into a time table, and the order is worth fixing:

- Plan cycles first: pack signals of the same period into one frame; fewer frames save slot and header overhead, but a frame must not exceed 254 bytes of payload, and the more it carries, the larger the blast radius of a lost frame.
- Then fix slots: all static slots are equal length, set by the longest frame in that slot; slot count times slot length gives the static segment, plus the dynamic segment and the network idle segment gives the cycle length — a shorter cycle tightens control but fits fewer slots, so the bandwidth budget must be calculated first.
- Assign channels: safety-critical frames go redundant on both channels, non-critical frames are split across channels for bandwidth; route the two paths as independent harnesses, never in the same jacket, or a common-cause failure will wipe out redundancy at once.
- Fix roles: the number and position of coldstart and sync nodes are decided at design time, with at least two coldstart nodes a common safety configuration (typical practice, illustrative).
- Keep margin and freeze: leave static-segment utilization margin by design experience (illustrative, thresholds per the project's network specification); the time table is compiled into a cluster configuration (industry-common FIBEX-like description files) and must be under version control with the software — most "flash the software and lose frames" incidents come from a time table changed as a debug parameter without rollback.

Physical layer: for a bus topology terminate both ends and keep stubs short; for a star topology use an active star coupler, sometimes with a bus guardian that lets a node transmit only in its own slot, preventing a babbling node from occupying the line.

#### Key metrics or failure modes
Four anchors: network-wide time-base accuracy (sync algorithms and crystal quality — drift threatens slot boundaries), slot planning (utilization versus latency), dual-channel configuration (redundancy or bandwidth), and error handling (time-triggered error disposition differs from CAN's). Typical failure scene: time-base drift exceeding limits — "slot boundary collisions, messages misplaced"; time-base monitoring with degradation strategy is part of the safety design.

The failure chain can be cut at "which link breaks first": time-base drift over limit → a frame falls into the wrong slot → the receiver flags a slot error and drops it → the control loop misses data on a fixed beat → nodes leave the active state. It is not "the bus broke" but "data lost to the beat", so field symptoms are usually "the function twitches periodically" rather than total communication loss.

Tell the likely faults apart: a babbling node transmitting in slots that are not its own can damage neighboring slots, contained by a bus guardian or active star; a coldstart misconfiguration (too few coldstart nodes, wrong wakeup order) shows up as a cluster that will not start rather than poor communication quality; a single-channel failure presents as "redundancy covering, function temporarily normal" — the most dangerous case, because when the other channel fails too there is no second layer, so a single-side failure must be treated as an alarm rather than noise; configuration mismatch (cycle length, slot table, frame-ID version) produces network-wide errors at integration.

#### Verification and troubleshooting
Verification has three layers. Physical layer: a scope or eye diagram checks the differential waveform, edges and termination, with slot boundaries measured on the waveform first. Protocol layer: a bus analyzer captures a full cycle and checks slot occupancy, frame IDs and the cycle counter against the time table, while sync accuracy is compared across the global time each node reports and then pulled through a thermal chamber for drift. System layer: fault injection — pull a channel, short a harness section, let a node transmit in the wrong slot, skew a crystal, repeatedly power-cycle and wake up — to see whether degradation follows the design and whether the function holds the safety goal.

At least three quantities belong in the criteria: whether sync error stays within the cluster tolerance, whether slot and sync errors keep growing, and whether a single-side failure is promptly detected and alarmed; the concrete thresholds follow the project's network test specification (not public), and this card does not give numbers.

Troubleshooting order is worth fixing: split channels first (a bad A/B side points to that side's harness and connectors), then check synchronization (sync errors clustered and temperature-dependent point to crystals and sync-frame reception), then configuration (whether the time table matches the software version), and finally nodes and the physical layer — such faults look more like a "configuration disease" than a "wiring disease", so controlled records of versions and time tables locate them faster than part swapping.

#### When not to use it
Ordinary control where "statistically good enough" suffices — CAN/CAN FD is cheaper and simpler; FlexRay's complexity (time base, slots, dual channels) only pays where "latency must be provable".

Concretely: body comfort items are fine with LIN; general control is better value on CAN FD; large flows belong to automotive Ethernet, with TSN added where determinism is needed; the backbone trend for new platforms is Ethernet + TSN, not another dedicated 10 Mbit/s bus. Add the narrower ecosystem, the cost of active stars, bus guardians and dual-channel harnesses, and the method and experience that time-table design and verification demand — none of it pays back where statistical latency suffices.

#### Boundary
This card covers only FlexRay's mechanisms, cluster design and verification criteria. Classic CAN goes to [[can-bus]], its capacity extension to [[can-fd]], body low-speed to [[lin-bus]], Ethernet and time scheduling to [[automotive-ethernet]] and [[tsn]], topology to [[network-topology-design]], gateways to [[gateway]], sleep and wakeup to [[network-management]], and redundancy and fail-operational architecture to [[redundancy-architecture]] and [[fail-operational]]. This card adds no standard numbers or years; parameters and tolerances follow protocol documents and the project's network specification.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="FlexRay slot mechanism: the communication cycle divided into fixed static slots with nodes A/B/C owning dedicated slots in order, dual channels A/B for redundancy or bandwidth, network-wide time-base synchronization as the precondition">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Time-triggered: send on cue, guaranteed</text>
  <rect x="40" y="60" width="60" height="30" rx="4" fill="var(--brand)" opacity="0.5"/>
  <rect x="100" y="60" width="60" height="30" rx="4" fill="var(--brand)" opacity="0.3"/>
  <rect x="160" y="60" width="60" height="30" rx="4" fill="var(--brand)" opacity="0.5"/>
  <rect x="220" y="60" width="60" height="30" rx="4" fill="var(--brand)" opacity="0.3"/>
  <rect x="280" y="60" width="60" height="30" rx="4" fill="var(--brand)" opacity="0.5"/>
  <g font-size="9" fill="var(--text-2)">
    <text font-size="12" x="70" y="78" text-anchor="middle">node A</text>
    <text font-size="12" x="130" y="78" text-anchor="middle">node B</text>
    <text font-size="12" x="190" y="78" text-anchor="middle">node C</text>
    <text font-size="12" x="250" y="78" text-anchor="middle">node A</text>
    <text font-size="12" x="310" y="78" text-anchor="middle">node B</text>
  </g>
  <line x1="40" y1="100" x2="340" y2="100" stroke="var(--gray-4)"/>
  <text x="190" y="116" font-size="12" fill="var(--text-2)" text-anchor="middle">static slots · dedicated · in order</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="40" y="136" width="140" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="122.1" y="154" text-anchor="middle">dual channel: redundancy or bandwidth</text>
    <rect x="196" y="136" width="144" height="28" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="268" y="140" text-anchor="middle">precondition: time-base sync</text>
  </g>
  <text x="200" y="190" font-size="12" fill="var(--text-2)" text-anchor="middle">posts: X-by-wire · provable-latency scenes</text>
  <text x="201.3" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">price: time-base management + slot planning + low utilization</text>
</svg>
```

### 一句话
FlexRay turns communication latency from statistics into design guarantees via dedicated time slots — the deterministic foundation of by-wire chassis, priced at all the time-base and slot complexity.

### 使用场景
**什么时候用**
- X-by-wire communication chassis (steer/brake by wire)
- High-safety redundant communication (dual-channel backup)
- Strict multi-ECU time synchronization
- Active suspension and chassis-domain exchange of multiple quantities on the same beat
- Time-table maintenance and version control for existing FlexRay platforms
- Design reviews where the latency bound enters the safety argument

**什么时候不用**
- Ordinary control — CAN FD cheaper and simpler
- Everything where "statistical latency suffices"
- Body comfort items — LIN is cheaper
- Camera, radar point clouds, OTA and other large flows — Ethernet

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: FlexRay is bus transport's deterministic top spec

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **CAN's soft real-time versus FlexRay's hard real-time**：CAN guarantees order but latency is statistical; FlexRay's slot latency is a design quantity — "real-time" must be split to be understood.
- vs **TSN**：TSN is Ethernet-side time scheduling (see [[tsn]]); FlexRay is the dedicated-bus approach — same idea, different carrier and ecosystem.
- vs **Dual-channel redundancy versus bandwidth**：the same message on both channels (redundancy) versus splitting different messages across A/B (bandwidth) — safety picks the first, throughput the second.
- vs **Static segment versus dynamic segment**：static slots are a design guarantee (send on cue, latency has a bound) while dynamic minislots are contention (lower frame ID first, overflow waits for the next cycle) — one preserves determinism, the other flexibility; never treat dynamic-segment latency as a guarantee.

### 选择题
A steer-by-wire communication review states "end-to-end steering-command latency must be provable under a fixed bound". Which bus approach satisfies most directly?
- A. Classic CAN — priority order but statistical latency
- B. FlexRay time slots — latency guaranteed by slot design
- C. LIN — rate too low
- D. Bluetooth — uncontrolled wireless
答案: B
解析: "Latency must be provable" is the definitional strength of time triggering — dedicated slots make latency a design parameter; CAN's arbitration guarantees order without bounds, and C/D are far from the requirement.

### 接下来学什么
- [[tsn]] —— the Ethernet-side counterpart of time scheduling
- [[fail-operational]] —— the safety design of by-wire architecture
- [[can-bus]] —— the soft-real-time baseline for contrast
- [[automotive-ethernet]] —— the bandwidth-side backbone, splitting duties with FlexRay
- [[network-topology-design]] —— how clusters and segments land in a vehicle

### 来源
- ISO 17458 FlexRay standard family (name reference)
- X-by-wire communication architecture white paper (as of 2026, name reference)
