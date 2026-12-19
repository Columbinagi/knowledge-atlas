## 418. UDS Diagnostics

- id: `uds-diagnostics`
- 主题: `t4`

### 你可能会说

> The technician "reads fault codes" with a scan tool — how does that data actually come out?

### 是什么
UDS (Unified Diagnostic Services — the diagnostic protocol of ISO 14229, name reference, standardizing a request-response service set) is the unified language of in-vehicle and off-vehicle diagnostics. It exists because every maker's fault-code formats and readout methods diverging into chaos would be a maintenance disaster; UDS standardizes "read faults, read versions, flash firmware, control the ECU" into one service grammar. Put another way, it is the controller's "system call for the maintenance face": scan tools, production equipment and cloud diagnostics all reach the ECU's internal data through the same service numbers.

### 别名
Unified diagnostic services、UDS protocol、Diagnostics protocol、14229 (name reference context)、Diagnostic services

### 正文分点
#### Principle
The grammar is request-response: the tester (client) issues requests with service IDs (0x19 read DTC, 0x27 security access, 0x34 download request), the ECU (server) answers with the same ID. Three core mechanisms: (1) the session model (default/extended/programming sessions — the more sensitive the operation the higher the session, see [[bootloader]]); (2) security access (Seed-Key authentication — blocking unauthorized flashing); (3) transport adaptation (UDS rides CAN/CAN FD or Ethernet — service semantics unchanged, see [[doip]] for the IP version). DTCs (diagnostic trouble codes, stored per [[eeprom-nvram]]) are its core cargo.

The grammar sits on two layers: the service layer and the transport layer. In the service layer each action has a one-byte service ID (SID, Service Identifier) — 0x10 switch session, 0x19 read DTCs, 0x22 read data, 0x27 security access, 0x34 request download. Responses come in two shapes: a positive response echoes the SID plus 0x40 (a successful 0x22 read answers 0x62); a negative response always returns 0x7F plus the original SID plus a negative response code (NRC, one byte saying "why not"). The transport layer only packs service messages into frames: small buses must segment, large ones can carry whole messages, and service semantics stay identical character for character (see [[can-fd]], [[doip]]).

#### Sessions and security access
Sessions come in three tiers: the default session admits read-only actions only; the extended session admits writes, routines and actuator tests; the programming session is for flashing, where normally the application software is not running and only the bootloader is alive (see [[bootloader]]). Sessions are switched with 0x10, but entering is not enough — the client must keep the session alive with a periodic 0x3E (TesterPresent), and after a gap (typical magnitude of 5 seconds, industry practice) the ECU falls back to the default session on its own. This design exists to stop the case where the tester is unplugged or the software crashes and the ECU stays writable.

Security access is the second gate: with 0x27 the ECU first hands out a random seed, the tester computes a key by the agreed algorithm and sends it back, and a match unlocks the corresponding security level — odd sub-functions request the seed, even sub-functions send the key. A fresh seed each time is what defeats replay; a fixed Key or a plain XOR is as good as no lock; failed-attempt counting and delay penalties are the standard anti-brute-force kit. The combination of session, security level and service forms a permission matrix: which service is callable in which session and at which security level must be written down service by service in the diagnostic specification.

#### What it does
Reading and clearing fault codes, reading versions and status, actuator tests and calibration adjustments (aftermarket and production), firmware flashing (the on-vehicle end of OTA, see [[ota-update]]). Scan tools, end-of-line equipment and cloud remote diagnostics all speak UDS.

Grouping by action makes it easier to remember. Read: 0x22 reads versions, serial numbers and sensor values by data identifier (DID, Data Identifier, the two-byte "data address"); 0x19 reads fault codes and snapshots. Write: 0x2E writes configuration and calibration values by DID, 0x2F drives actuator outputs by DID, which aftermarket work uses to test pumps and fans. Routines: 0x31 starts, stops and reports — self-tests, learning, erase and checksum all take this road. Transfer: 0x34 request download, 0x36 transfer data, 0x37 transfer exit — the data channel of flashing. State: 0x11 ECU reset, 0x14 clear DTCs, 0x28 communication control, 0x85 DTC setting, 0x3E keep-alive.

#### DTCs: status bits, snapshots and aging
A DTC in UDS is a 3-byte code plus a 1-byte status. The status byte's four most-watched bits are testFailed (fails right now), pendingDTC (seen in this operation cycle, awaiting confirmation), confirmedDTC (confirmed, entered fault memory) and warningIndicatorRequested (asks the warning lamp on); the other bits record whether the fault has failed since the last clear and whether this cycle's test has finished. Together they let aftermarket work separate a fault that is happening now, one that is sporadic, and one that is history.

A snapshot is the run-condition sample at the moment of the fault — vehicle speed, battery voltage, temperature, mileage and the like, with the concrete signals defined by the diagnostic specification; extended data records occurrence counts, aging counters and thresholds. Reading takes 0x19 sub-functions: 0x02 reads a batch by status mask, 0x04 reads snapshots, 0x06 reads extended data, 0x0A reads all DTCs the ECU supports. Clearing takes 0x14, but clearing is only clearing records — the fault condition remains, the code will be detected again, and "cleared and no fault" is not "repaired". Aging explains why some codes disappear by themselves: after a number of operation cycles without a re-detection (threshold defined by the diagnostic specification), the confirmed bit is cleared and the code moves into history. DTCs live in non-volatile memory (see [[eeprom-nvram]]), survive power loss, and are the first-hand evidence aftermarket work has to go on.

#### Transport adaptation
Service semantics have nothing to do with the bus, but the transport layer bills you twice. A CAN frame carries only 8 bytes, so long requests and responses split into first frames and consecutive frames with flow-control frames setting the pace — one long read can become dozens of frames of round trips; CAN FD carries up to 64 data bytes (see [[can-fd]]), markedly cutting the frame count for bulk read and write; on Ethernet, DoIP carries the same services (see [[doip]]) and long messages no longer hit a frame-length limit. Changing the bus normally needs no change in the service layer, but timeouts and flow-control waits must be measured again. Crossing segments also passes the gateway: a request is routed to the target ECU's segment and comes back the same way, with the gateway's buffering and protocol conversion adding latency, so the P2 measured on the line often exceeds the number in the ECU specification (see [[gateway]]).

#### Key metrics or failure modes
Four anchors: service completeness (which services are implemented decides what testers can do), security-access strength (the Seed-Key algorithm's resistance — weak ones are cybersecurity holes), response-time commitments (per-service timeouts and P2 times — production takt), DTC information richness (snapshots and counters). Typical failure scene: a fixed or trivially XORed Key — "the diagnostic port becomes a flashing backdoor", a recurring audit finding (see [[automotive-cybersecurity]]).

Timing parameters are the easiest thing to miss. P2 is the server's upper bound from receiving a request to giving a response, on a default magnitude of about 50 ms; for jobs that cannot finish — erase, checksum, bulk read — the server first answers NRC 0x78 (request received, processing in progress), switches the wait budget to P2* (default magnitude about 5 s), and must at last deliver a positive or negative result. On a production EOL (End of Line, end-of-line test) station dozens of services must run in tens of seconds (industry practice, the actual station design governs), and timeouts and retries hurt takt more than "slow" does.

Failure criteria are read along four lines. Permission line: weak security access (fixed Key, plain XOR, no attempt limit, no delay penalty) — the diagnostic port becomes a flashing backdoor; write services callable in the default session or before unlock — the door is not shut. Implementation line: services half-implemented, NRCs misused (a blanket refusal where a specific cause exists), so the tester cannot tell "not supported" from "conditions not met". Timing line: P2 and P2* out of spec, no final response after 0x78 — what the user sees is "drops off halfway through a read". Data line: missing snapshots, wrong status bits, a code that returns immediately after clearing, so aftermarket work cannot localise and repair degenerates into parts swapping. All four can be checked one by one in diagnostic-specification review and on an automated bench.

#### When not to use it
Normal inter-node functional communication — that is bus protocol territory; UDS serves only the maintenance face (diagnose, maintain, flash), never as a functional bus.

Three boundaries should be kept apart: high-rate functional signals ride the bus's periodic messages, not UDS polling — the diagnostic channel's scheduling is not hard real time; engineering measurement and online calibration belong to XCP (see [[xcp-calibration]]), with UDS only doing maintenance-grade "read one value, write one value"; message authenticity and freshness belong to SecOC (see [[secoc]]), while UDS security access governs who may use the tester — one governs people, the other governs messages; do not let them stand in for each other.

#### In practice: development, EOL, aftermarket and remote
Each of the four uses has its own emphasis. In development, services are verified one by one on a bench: service implementation list, permission matrix, NRC coverage and timing parameters, with automated scripts running regressions; at production EOL, 0x2E writes configuration and serial numbers, 0x31 runs end-of-line routines and versions are compared, and since takt is sensitive work should be parallelised as far as possible; in the aftermarket, DTCs are read with snapshots to localise, versions are read to judge software state, and 0x2F tests actuators; remote diagnostics push the same services from the cloud over T-Box (Telematics Box) or a DoIP channel (see [[telematics-module]], [[ota-update]]).

Functional addressing deserves its own note: one request is broadcast to a functional address and several ECUs answer at once; it suits only side-effect-free actions (keep-alive, switch to default session), while writes and flashing must use physical addressing (point to point). Get the addressing wrong and, at best, several ECUs answer together and swamp the bus; at worst, a whole vehicle is written at once — the most common accident source in production scripts.

#### Boundaries
This card covers only UDS service semantics — service grammar, sessions and security access, DTC data structures, timing parameters, transport adaptation and the four uses. CAN frame format and arbitration belong to [[can-bus]], the CAN FD long data field to [[can-fd]], IP carriage and routing activation to [[doip]], the flashing execution end to [[bootloader]], online measurement and calibration to [[xcp-calibration]], message authentication to [[secoc]], attack surface and defence in depth to [[automotive-cybersecurity]], DTC storage to [[eeprom-nvram]], gateway routing to [[gateway]], and OTA orchestration to [[ota-update]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="UDS request-response model: the tester sends requests with service IDs (read DTC/security access/download), the ECU answers with the same ID; the three mechanisms — session model, security access, transport adaptation — listed below">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">UDS: one language, request-response</text>
  <rect x="30" y="80" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="75" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">Tester</text>
  <text x="75" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">client</text>
  <rect x="280" y="80" width="90" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="325" y="102" font-size="12" fill="var(--text-2)" text-anchor="middle">ECU</text>
  <text x="325" y="118" font-size="12" fill="var(--text-2)" text-anchor="middle">server</text>
  <path d="M 120 92 h 160" stroke="var(--brand)" stroke-width="2"/>
  <path d="M 120 118 h -160" stroke="var(--gray-4)" stroke-width="2"/>
  <path d="M 275 88 l 8 4 l -8 4 Z" fill="var(--brand)"/>
  <path d="M 125 114 l -8 4 l 8 4 Z" fill="var(--gray-4)"/>
  <text x="200" y="84" font-size="12" fill="var(--text-2)" text-anchor="middle">request (service ID + params)</text>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">response (positive/negative + data)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="30" y="156" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="83" y="171" text-anchor="middle">sessions</text>
    <text font-size="12" x="83" y="186" text-anchor="middle">permission tiers</text>
    <rect x="146" y="156" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="171" text-anchor="middle">security access</text>
    <text font-size="12" x="199" y="186" text-anchor="middle">Seed-Key</text>
    <rect x="262" y="156" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="315" y="171" text-anchor="middle">transport</text>
    <text font-size="12" x="315" y="186" text-anchor="middle">CAN / Ethernet</text>
  </g>
  <text x="200" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">weak Seed-Key = flashing backdoor: a recurring audit finding</text>
</svg>
```

### 一句话
UDS standardizes "read faults, read versions, flash firmware, control ECU" into one request-response grammar — it serves only the maintenance face, and its security-access strength decides whether it is a door or a backdoor; sessions and timing parameters decide how well it works.

### 使用场景
**什么时候用**
- Scan tools and end-of-line equipment communication
- The on-vehicle end of firmware flashing
- Standardized fault-code and version reading
- Designing a new ECU's diagnostic specification (service list, sessions and security levels, DTC definitions)
- Reviewing the diagnostic port's security access and permission matrix
- Aligning interfaces for remote diagnostics and the OTA flashing chain

**什么时候不用**
- Normal functional communication between nodes — bus territory
- High-rate real-time streams — diagnostics is not a functional bus
- Engineering measurement and online calibration — that is XCP territory
- Message authenticity and freshness protection — that is SecOC's job

### 主线位置
当前: 4
标题: Communication chain: signal to cloud
说明: UDS belongs to services and diagnostics — the maintenance face's language

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **OBD**：OBD is the regulation-mandated emissions subset (user-facing); UDS is the full diagnostic protocol (production and aftermarket) — OBD's parts are often implemented via UDS.
- vs **UDS and its transport**：UDS defines service semantics; CAN/Ethernet are only its couriers (see [[doip]]) — "what rides on what" layers below "what is said".
- vs **DTC versus the fault itself**：a DTC is the coded record of a fault (snapshots and counters), not the fault — testers always read "records".
- vs **Security access versus SecOC**：UDS Seed-Key governs who may use the tester; SecOC governs whether bus messages are genuine and fresh — one governs people, the other messages; neither replaces the other (see [[secoc]]).

### 选择题
A security audit finds a controller's UDS security access using a fixed constant Key. The accurate risk characterization?
- A. No risk — the diagnostic port is aftermarket-only
- B. High risk — the port is physically/ remotely reachable and weak authentication turns it into an unauthorized flashing and calibration backdoor
- C. Only affects warranty data
- D. Unrelated to functional safety, may skip
答案: B
解析: The diagnostic port is an explicit attack surface (OBD physically reachable plus remote channels); Seed-Key is the only line of defense — a fixed constant is no defense at all, a flashing-backdoor-grade finding requiring remediation; the fix is random challenge-response plus failed-attempt counting and delay penalties.

### 接下来学什么
- [[doip]] —— UDS's Ethernet-borne transport
- [[bootloader]] —— the execution end of flashing sessions
- [[automotive-cybersecurity]] —— the security-access framework
- [[xcp-calibration]] —— the other protocol for engineering measurement and calibration
- [[secoc]] —— message-level communication security

### 来源
- ISO 14229 unified diagnostic services standard (name reference)
- Diagnostic implementation guide (name reference)