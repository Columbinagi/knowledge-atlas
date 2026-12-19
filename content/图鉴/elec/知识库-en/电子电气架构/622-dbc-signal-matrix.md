## 622. Signal Matrix & DBC

- id: `dbc-signal-matrix`
- 主题: `t6`

### 你可能会说

> What signals ride in each bus message, who sends and who receives — how is this "registry system" managed?

### 是什么
The signal matrix (the vehicle communication's "master registry": each message's ID, period, signal layout, senders and receivers; DBC being one of its standard file formats, Vector toolchain, name reference) is the registration system of network communication. It exists because hundreds of messages and thousands of signals without unified registration would degrade "who sends, who receives, how parsed" to verbal lore; the matrix is the sole source of truth for network communication. A bus protocol defines only how frames travel; what the bytes inside a frame mean is defined by the matrix — it translates the bit stream into engineering semantics.

### 别名
Communication matrix、DBC file、CAN database、Signal database、Message catalog

### 正文分点
#### Principle
The matrix's core fields: message level (ID, period, length, sending node) and signal level (signal name, bit offset, length, scaling, send/receive nodes). Two-way uses: design side (generating BSW communication configuration from the matrix — CP's arxml exported from it, see [[autosar-cp]]) and analysis side (parsing bus logs — the decoding dictionary of tests and troubleshooting). The management core is "single source of truth": all tools and configurations generate from the same matrix; hand-editing configuration without updating the matrix is catastrophe.

Start with the two layers. A message is the transport unit: one CAN message is a broadcast frame with an ID, a period and a data length; a signal is the business unit — vehicle speed, gear position and door-lock state do not each occupy a frame but are packed into consecutive bits of some message. The matrix registers exactly that packing relationship, and packing is a human convention — once the registry is wrong, the receiver does not get an "imprecise" value but a "completely wrong" one.

Decoding is set by three elements — start bit, bit length and byte order — then combined with signedness, factor and offset to yield the physical value: physical value = raw value × factor + offset. Get any one of them backwards and the symptom is the same: communication normal, checks normal, messages on time, yet the numbers absurd.

Why the single source of truth is the core: the matrix is referenced by the communication stack, diagnostics, testing, calibration and suppliers at once; if any one place is hand-edited while the matrix stays unchanged, the shared dictionary forks and the end state is verbal lore again. So matrix management maintains not a document but a one-way generation chain from the matrix to every downstream configuration, plus the discipline "change the matrix first".

#### What a DBC file looks like
DBC is the de-facto text format of CAN-family communication matrices, historically tied to Vector's CAN database toolchain (name reference). It is plain text with two core line types: BO_ lines define messages (ID, name, length, sending node) and SG_ lines define signals (name, start bit and length, byte order and sign, factor and offset, min/max, unit, receiving nodes); the rest are comments, attributes and value tables — for exact syntax follow the tool documentation in use.

A single SG_ line yields everything decoding needs; little-endian versus big-endian, unsigned versus signed and the enumerated value table all live in the same file — which is what earns it the title "one file, one dictionary". DBC registers signal-style communication only: LIN uses LDF, FlexRay uses FIBEX, AUTOSAR uses arxml, diagnostics uses ODX and calibration uses A2L — each registers a different layer, and the boundary is drawn by "what is being registered".

#### Key fields of a signal definition
For a signal to decode without ambiguity the matrix must state at least six things: position (start bit, bit length, byte order), sign, scaling (factor, offset, unit), range (physical min/max), enumeration (value table) and failure behavior (invalid value, default value, timeout policy). The first four decide whether the arithmetic is right; the last two decide whether and how an anomaly is reported.

Three field groups are routinely ignored yet directly affect troubleshooting. Multiplexing: several signal groups share one bit range and switch meaning by a multiplexer value — saving bandwidth at the cost of reading the multiplexer first; get the order wrong and the whole frame misdecodes. Timeout supervision: the receiver is configured to declare a timeout when "a few periods go missing"; a period and threshold that disagree produce false "occasional loss" alarms. End-to-end protection: safety-related signals carry a counter and a checksum verified by the receiver — a layer independent of the bus checksum; authentication is covered by [[secoc]].

#### Key parameters and typical magnitudes
Matrix size grows with the architecture: one CAN segment often carries hundreds of messages and thousands of signals, and a vehicle's segments together can reach tens of thousands (typical magnitudes, indicative). Periods follow the control-loop bandwidth — 10ms, 20ms and 100ms are common classes on body and chassis segments (common industry configuration, indicative); classic CAN carries 8 data bytes and CAN FD up to 64 (see [[can-fd]]). Frame type, ID and send type (cyclic, event-driven, mixed) are usually registered together with the period.

Scaling factor and precision must be read as a pair: the factor says how much physical quantity one raw count represents, the offset lets the physical value start from a non-zero origin, and together they set resolution and representable range. The range must cover operating extremes with margin, or an overflow gets clamped into a "looks normal" wrong value; a longer bit field costs bandwidth and decode work, and precision beyond the sensor's own precision is meaningless.

#### Version and change management
The matrix version is the model's communication contract: one matrix per segment, a baseline released at each project milestone, and changes going through change requests and impact analysis — which signal, which nodes and test cases are affected, who approves. Variant management is the hard part: platform configurations share most signals while individual signals differ in existence and bit definition, so the matrix either splits files by variant or marks conditions inside one file — either way one baseline must uniquely locate a given variant's definition. A released baseline must be verifiable: version number, date and checksum archived together with the generated configuration, otherwise the field cannot tell whether the DBC in hand and the configuration in the car are the same version.

#### Generation chain and consistency
The standard design-side chain is "matrix → communication configuration → code and tests": on AUTOSAR Classic Platform, for example, the matrix is imported into a system-description tool, a system description and ECU extract are exported, and the BSW communication configuration is generated (see [[autosar-cp]]); the test side generates parsers and test cases from the same matrix version. Every transformation must trace back to the same source version — that is the operational definition of "configuration-matrix consistency".

Consistency is guarded by machines, not memory: diff the matrix against the generated configuration structurally and require an empty diff or an approved change request; decode real-vehicle and bench logs with the same matrix release and alarm when the parse-anomaly rate exceeds a threshold. One consistency link is easily missed — the matrix and the routing table: whether a signal can cross to a target segment depends on the routing table letting its message through (see [[gateway]]); change the matrix without the routing table and you get "source side fine, target side receives nothing".

#### What it does
Unified registration and retrieval of all signals, automated generation of BSW configurations (configuration-matrix consistency), the decoding dictionary for test logs, and the common language of cross-team communication ("who sends signal X" is a lookup away).

It is also the carrier of interface management: the communication-interface agreement between OEM and supplier ends up on specific matrix rows — who sends, who receives, what period, what precision, how a timeout is judged; interface disputes are settled in front of the matrix. For testing and aftersales, the matrix is the dictionary that "turns bytes into human language" — replay logs, road-test records and service data all restore physical quantities from it, and a misaligned parse invalidates an entire record.

#### Key metrics or failure modes
Four anchors: matrix-configuration consistency (the generation chain's single source), version management (the matrix evolves with the model — version is contract), signal-reuse discipline (restraint in multi-purpose signals), naming standards (searchability). Typical failure scene: "matrix drift" — field edits to configuration without write-back, demoting the matrix from truth source to fiction and throwing network communication into verbal-lore era — the top root of communication chaos.

Concrete failure modes, roughly by frequency: bit definition conflict or overlap (two signals over the same bits pollute each other's results); byte order taken backwards (absurd values while communication stays normal — the classic silent error); factor or offset mismatch (proportional error or a uniform shift); period and timeout threshold mismatched (false loss alarms); ID conflict or naming inconsistency (two nodes send one ID, or one signal has two names across ECUs — retrieval and maintenance spiral).

Failure criteria reduce to three checkable items: a non-empty structural diff without a change request; a matrix release decoding bus logs above the anomaly threshold; signal send/receive relationships disagreeing with the routing table. Any one means the single source of truth is broken — fix the registry before chasing the field; reversing that order turns troubleshooting into endless guessing.

#### When not to use it
Ethernet service communication (SOME/IP) has its own service description files (arxml/interface descriptions) — the matrix mainly governs "signal-style" communication (CAN family); two communications, two registries, never mixed.

Other carriers have their own formats too: diagnostics data uses ODX and calibration variables use A2L (see [[xcp-calibration]]); crossing into those domains calls for aligning the shared semantics rather than stretching DBC into a universal file. Nor is the matrix a requirements or design document: it registers the final state of an interface, not why it was defined that way — design rationale stays in the requirements and design documents.

#### Boundary and adjacent content
This card covers only the matrix's registered content, DBC file form, field semantics, version and generation-chain consistency, and failure criteria. The bus protocols belong to [[can-bus]], [[can-fd]]; topology to [[network-topology-design]]; the routing table to [[gateway]]; the AUTOSAR configuration chain to [[autosar-cp]]; service interface descriptions to [[someip]]; calibration descriptions to [[xcp-calibration]]; communication authentication to [[secoc]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Single source of truth: the signal matrix as the sole registry, generating BSW communication configurations below and supporting test decoding and cross-team communication above; matrix drift (field edits without write-back) flagged as the top root of communication chaos">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">The matrix: the sole source of truth</text>
  <rect x="130" y="52" width="140" height="46" rx="8" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="200" y="72" font-size="12" fill="var(--text-2)" text-anchor="middle">Signal matrix / DBC</text>
  <text x="200" y="88" font-size="12" fill="var(--text-2)" text-anchor="middle">messages · signals · nodes</text>
  <rect x="30" y="126" width="150" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="105" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">down: generate BSW config</text>
  <text x="105" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">config stays matrix-consistent</text>
  <rect x="220" y="126" width="150" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="295" y="144" font-size="12" fill="var(--text-2)" text-anchor="middle">up: test decoding dictionary</text>
  <text x="295" y="158" font-size="12" fill="var(--text-2)" text-anchor="middle">cross-team common language</text>
  <path d="M 160 98 L 105 126 M 240 98 L 295 126" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="118.8" y="197" text-anchor="middle">matrix drift = the top root of chaos</text>
    <rect x="206" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="183" text-anchor="middle">edit config → always write back</text>
  </g>
  <text x="214.5" y="216" font-size="12" fill="var(--text-2)" text-anchor="middle">matrix for signals · separate interface descriptions for services</text>
</svg>
```

### 一句话
The signal matrix is network communication's "sole source of truth" — configurations generate from it, tests decode with it; "field edits without write-back" is the top root of communication chaos.

### 使用场景
**什么时候用**
- Building and version-managing new platforms' communication registry
- Building the BSW configuration generation chain (matrix→arxml)
- Bus-log parsing and cross-team communication
- Supplier interface review and the arbitration basis for interface disputes
- Change impact analysis and the source of test cases

**什么时候不用**
- SOME/IP service-interface registration — a separate description
- Treating the matrix as a "universal registry" — services and signals separately managed
- Recording design rationale in the matrix — that is the requirements document's job
- Pushing diagnostics data or calibration variables into DBC — ODX and A2L register them
- Decoding a new configuration with an old matrix — check the version first

### 主线位置
当前: 4
标题: Vehicle architecture chain: function to vehicle
说明: The matrix is the communication-signals stage's registry system

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **DBC versus matrix**：the matrix is the "registry content" (concept); DBC is the "registry format" (file) — content versus format, with arxml and other formats besides.
- vs **Matrix versus routing table**：the matrix registers "messages and signals"; the routing table registers "how messages cross segments" (see [[gateway]]) — they must agree but differ in duty.
- vs **Signal-style versus service-style registry**：the signal matrix governs CAN-family signals; service interface descriptions govern SOME/IP — two registries split by communication paradigm.
- vs **DBC versus A2L**：DBC describes messages and signals sent and received on the bus; A2L describes ECU-internal measurable and calibratable variables (see [[xcp-calibration]]) — external communication versus internal observation, two dictionaries that do not interchange.

### 选择题
A new node "modified a message definition by verbal agreement and directly edited board configuration"; a week later multiple teams parse wrongly. The accurate characterization?
- A. Each team's parser bugs
- B. Matrix drift — bypassing the single source of truth threw the network into verbal-lore era; parse chaos was inevitable
- C. CAN overload
- D. Version too old
答案: B
解析: "Bypassing the matrix to edit configuration" destroys the sole source of truth — parsing loses its shared dictionary; the governance is the process discipline "edit config → always write back", not fixing each team's tools.

### 接下来学什么
- [[gateway]] —— matrix and routing-table consistency
- [[autosar-cp]] —— the matrix's downstream BSW generation
- [[xcp-calibration]] —— the calibration-side cousin of description files
- [[can-fd]] —— how the matrix changes when messages grow
- [[someip]] —— the other interface registry after service orientation

### 来源
- Vehicle communication matrix management specification (name reference)
- DBC format and toolchain documentation (name reference)
