## 430. Network Management

- id: `network-management`
- 主题: `t4`

### 你可能会说

> After ignition-off, how does the whole vehicle network "sleep together and wake together"?

### 是什么
Network management (NM — the mechanism that coordinates bus nodes' sleep and wake through standard messages: everyone reports "I am here / I want to sleep", all sleep together once unanimous, and wake in order when a wake source triggers) is the bus-layer coordination of whole-vehicle low power. It solves one problem — any node that sleeps early or wakes late leaves communication half-paralyzed (others cannot wake it, it cannot wake others); sleep and wake must be network-wide consistent actions, and NM messages are that coordinator.

### 别名
Network management NM、Bus sleep-wake、NM coordination mechanism、AUTOSAR NM (context)、Whole-vehicle network management、NM messages (context)

### 正文分点
#### Principle

The typical CAN mechanism: periodic NM messages broadcast "still alive" plus "want to sleep" intent bits — when the network (or a designated coordinating master judges) all agree, the last NM frame carries the sleep command and all nodes enter sleep at the agreed instant (bus silent); wake sources (key, charge port, CAN wake message) trigger ordered wake with NM broadcasting resuming. The point of coordination: the sleep-current budget (see [[low-power-design]]) demands "no one keeps watch alone", and wake ordering demands "communications restored before work begins".

There is no central ballot box; each node runs the same state machine on its own: network mode (awake, broadcasting NM periodically) → prepare sleep (no longer requesting the network) → bus sleep (fully quiet). Two conditions permit sleep: it no longer requests the network, and it has not received any other node's NM message for a while. Once the last requester stops, the network falls quiet within the same timeout window; as long as any node keeps broadcasting, those receiving it fall back to network mode. This "silence means consent" is distributed consensus — nobody has to issue a verdict.

Wake-up takes two routes: active wake from a local physical event (key, door handle, charge port), passive wake from bus activity — the transceiver wakes first, then enables the MCU and network controller. A woken node sends several NM frames at an interval far shorter than the steady-state cycle before returning to normal, and service communication is released only once network mode is stable — the concrete landing of "restore communication before doing work".

NM messages carry no service data: only the source node identifier, control bits and optional partial-networking information — they are the bus's heartbeat and raised hand; the actual on/off decision belongs to each node's own application state machine.

#### State machine and timing

Expanding the three steps into a configurable sequence, NM really has only four tuning knobs: message cycle, message timeout, repeat-message duration, and wait-before-sleep duration. The cycle sets heartbeat density, typically on the order of a few hundred milliseconds (indicative); the timeout is several times the cycle (commonly around twice, indicative) and is the window for judging "does anyone still want to stay"; after preparing to sleep the node waits out a quiet confirmation period before cutting power (commonly hundreds of milliseconds to seconds, indicative).

The timeout trade-off runs through the whole chain: a short window sleeps fast and saves quiescent current, but one scheduling hiccup can be misread as "everyone wants to sleep"; a long window judges reliably at the cost of a few extra awake seconds after ignition-off. Vehicle-level choices usually anchor on one hard target — "how soon after ignition-off must the bus be silent" — and derive segment parameters backwards. Parameter consistency matters more than the numbers themselves: all nodes on one segment must use the same timeout configuration, otherwise one side decides to sleep while the other still waits — the breeding ground of "half asleep".

Wake timing has three stages: the transceiver sees bus activity or a local wake pin goes high and asserts enable to the supply; the supply comes up, the MCU boots, the communication stack initializes; finally NM frames go out and service messages resume. Total time commonly falls in the tens to hundreds of milliseconds (indicative); the bulk is MCU boot and software initialization, not the bus itself.

#### Message format and bus cost

On CAN, an NM message is a standard data frame, usually 8 bytes (indicative; varies by OEM), with its ID taken from the management range reserved in the segment; all nodes on a segment share one broadcast ID and are distinguished by the source identifier. It does not participate in the service signal matrix (see [[dbc-signal-matrix]]) and is consumed only by network-management software.

Do the arithmetic: on a 500 kbit/s segment an 8-byte standard frame plus header and stuffing is on the order of a hundred bits, roughly two hundred-odd microseconds on the wire (calculated, indicative); at a 500 ms cycle each node sends 2 frames per second, so a dozen to several dozen nodes still add up to only a few percent load (calculated, indicative). NM's cost was never bandwidth, but the current drawn while "the network should sleep but is still awake". NM frames tolerate being interleaved with service frames as long as they arrive within the timeout; when load approaches the limit, their jitter is amplified past the window.

#### Partial networking and selective wake

The next saving is not waking everything: partial networking (PN) groups nodes on the same bus, NM messages carry group information, and only the addressed group's transceivers actually wake while the rest keep sleeping. The price: transceivers must support selective wake, messages must carry PN information, and the topology needs an extra grouping convention (see [[network-topology-design]]); the benefit: charging, OTA and remote-vehicle-control scenarios — "only one domain needed" — need not raise the whole vehicle network.

The threshold is hardware: ordinary transceivers wake on any bus activity and cannot tell whether the frame is for them; PN-capable transceivers decode group information inside NM messages while asleep and keep sleeping on a mismatch. So "the protocol supports PN" and "this segment benefits from PN" are two different things — the former is a software capability, the latter needs transceiver, topology and cost to line up.

#### What it does

Network-wide sleep after ignition-off (the guarantee behind parked power draw), wake-source arbitration (key, charging, remote commands and their priorities), segmented wake (waking only the domain that must work). Together with PMIC/power-tree cooperation (hardware supply switching, see [[pmic]]) it forms the "two-layer" sleep system — NM governs "who sleeps and wakes", the power tree governs "how power is cut".

Systemically, NM is a joint effort between the gateway and the nodes: cross-segment sleep order is usually sequenced by a coordinator in the gateway — let edge segments quiet down first, then let the backbone sleep (see [[gateway]]). Several vehicle functions hang on it: keeping the network awake for a diagnostic session, delayed sleep after charging and OTA, and transport or inventory modes that push dark current down.

#### Key metrics or failure modes

Four anchors: sleep consistency (every node truly asleep — "stubborn nodes" are the top cause of over-budget sleep current, see the diagnosis method in [[low-power-design]]), wake latency (wake source to bus-ready — directly user-perceived), false-wake rate (ghost wakes burn power for nothing), NM message load (the cost of periodic broadcasting).

Take the four anchors one level deeper. Sleep consistency is the ledger: whole-vehicle quiescent current commonly sits at tens of milliamps (indicative, varying by model and configuration), each module gets a milliamp-level allowance, and one stubborn node can eat several times the margin. Wake latency is the experience: measure it in stages — hardware wake, system boot, messages ready — and optimize whichever stage overruns. False-wake rate is the frequency: score it as wake-ups per day while parked; the root cause is usually wake-source filtering and debouncing plus bus noise. Message load is the margin: tiny by itself, but it is squeezed first when load approaches the limit.

Field failures fall into four categories by criterion: (1) parked current over budget while messages still appear after the decision window — a node never finished its sleep sequence; (2) bus silent but a module still draws dark current — the problem is in the node's power-off execution (see [[pmic]], [[power-distribution]]), not NM; (3) short bursts of messages appear periodically while parked — a false wake source retriggers; (4) after wake, service messages time out or functions are missing — wake order, readiness gating, or a node was not woken. The four demand different responses, so "measure bus silence first, then current" is the field's first dividing line.

Typical failure scene: a node's NM state machine stuck — "vehicle sleep current over budget"; current-clamp with per-module disconnection localizes it (see [[low-power-design]]).

#### When not to use it

Single-node independent sleep (no bus coordination needed) needs no NM — NM's value grows with "node count × sleep-consistency demands"; a two-or-three-node simple system can negotiate point-to-point.

Three boundaries are common. First, a subnetwork with its own master-slave scheduling: a LIN segment takes a sleep command from the master and wakes on a bus wake pulse (see [[lin-bus]]), so no second NM layer is needed inside it. Second, systems that must keep running (safety monitoring, always-on recorders): the network as a whole must not sleep, and NM only coordinates the rest. Third, hard-real-time cases where no sleep ambiguity is allowed: a permanently awake enable hardwire is preferable to handing "may I sleep" to a distributed timeout verdict.

#### Boundaries and adjacent content

This card covers only NM's coordination mechanism, state timing, selective wake and failure criteria. The bus protocols themselves belong to [[can-bus]], [[lin-bus]], [[flexray]], [[automotive-ethernet]]; segment partitioning and topology to [[network-topology-design]]; gateway routing and cross-segment coordination to [[gateway]]; node-level sleep and quiescent-current diagnostics to [[low-power-design]]; sleep power to [[pmic]] and [[power-distribution]]; the whole-vehicle sleep ledger to [[power-budget]]; error counts and Bus-Off to [[busoff-handling]]. Whole-vehicle power modes and sleep strategy (how transport and inventory modes are defined) belong to the nev atlas; this card gives only the bus-layer criteria.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="NM sleep flow: nodes periodically broadcast NM messages reporting status, unanimous consent triggers a final frame carrying the sleep command and network-wide sleep, wake sources trigger ordered wake, stubborn nodes flagged as the over-budget culprit">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">NM: sleep together, wake together</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="44" width="70" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="65" y="63" text-anchor="middle">node A</text>
    <rect x="165" y="44" width="70" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="200" y="63" text-anchor="middle">node B</text>
    <rect x="300" y="44" width="70" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="335" y="63" text-anchor="middle">node C</text>
  </g>
  <path d="M 100 59 L 165 59 M 235 59 L 300 59" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="200" y="96" font-size="12" fill="var(--text-2)" text-anchor="middle">NM messages report: "still here / want to sleep"</text>
  <rect x="100" y="112" width="200" height="30" rx="6" fill="var(--brand)" opacity="0.25" stroke="var(--brand)"/>
  <text x="200" y="131" font-size="12" fill="var(--text-2)" text-anchor="middle">unanimous → final frame carries sleep → sleep together</text>
  <rect x="100" y="152" width="200" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="200" y="169" font-size="12" fill="var(--text-2)" text-anchor="middle">wake sources (key/charge/remote) → ordered wake</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="188" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="125.4" y="204" text-anchor="middle">stubborn nodes = sleep-current culprit</text>
    <rect x="206" y="188" width="160" height="24" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="264.7" y="190" text-anchor="middle">with the power tree: soft and hard layers</text>
  </g>
</svg>
```

### 一句话
NM's intent-broadcasting messages make the network "sleep together, wake in order" — the sleep-current budget and wake latency both hang on this coordinator.

### 使用场景
**什么时候用**
- Network-wide sleep coordination after ignition-off
- Multi-source wake arbitration and ordered wake
- Domain-level segmented wake design
- Group planning for partial networking and selective wake
- Keep-awake and delayed sleep for diagnostics, charging and OTA

**什么时候不用**
- Independent nodes without bus coordination
- Two-or-three-node minimal systems — point-to-point suffices
- Single-master subnetworks such as LIN — use the master's sleep command
- Always-running systems such as safety monitoring — the whole network may not sleep

### 主线位置
当前: 2
标题: Communication chain: signal to cloud
说明: NM is bus transport's sleep coordinator

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Low-power design**：NM coordinates at the bus layer "who sleeps and wakes" (this card's mechanism); low-power design executes at the node layer "how to save while asleep" (see [[low-power-design]]) — broadcast versus execution, two layers.
- vs **Power management and PMIC**：NM is a software protocol (notifying and negotiating); the PMIC is hardware execution (actually cutting power, see [[pmic]]) — "being told to sleep" versus "actually sleeping".
- vs **Wake source versus wake action**：the source is the physical event (key, charge port); the action is the NM-coordinated sequence — "why awake" versus "how to wake".
- vs **LIN sleep and wake**：LIN has the master issue a sleep command and wakes on a bus wake pulse (see [[lin-bus]]); NM is a multi-master negotiation among nodes — "one master orders" versus "many masters agree", not the same rulebook.

### 选择题
A vehicle drains its battery after one week parked; the current clamp pins a controller with over-budget sleep current; its NM state machine is stuck "waiting". The soundest characterization?
- A. Battery quality problem
- B. NM coordination failure — the node never completed its sleep sequence and keeps watch alone, breaking network-wide sleep
- C. Charging system fault
- D. Too many consumers
答案: B
解析: "One node's NM stuck → network-wide sleep broken" is the typical consistency failure — NM exists precisely to prevent this "lone watchman"; it is a coordination problem, not battery capacity (A).

### 接下来学什么
- [[low-power-design]] —— the node-layer execution of sleep
- [[pmic]] —— the hardware layer of sleep power
- [[power-budget]] —— the whole-vehicle power ledger
- [[network-topology-design]] —— segment partitioning and the bounds of segmented wake
- [[gateway]] —— where cross-segment sleep coordination lands

### 来源
- AUTOSAR network management specification (name reference)
- Vehicle sleep-wake design guide (name reference)
