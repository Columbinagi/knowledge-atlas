## 434. SecOC

- id: `secoc`
- 主题: `t4`

### 你可能会说

> Any node on the bus can read every message — how do we keep "fake commands" out?

### 是什么
SecOC (Secure Onboard Communication — appending a message authentication code and freshness value to critical messages' tails, AUTOSAR specification, name reference) is the anti-forgery system for bus messages. It exists because CAN/Ethernet are broadcast media — any node on the bus (or attacker) can read and forge messages; "this came from the real control node, and it is fresh" must be proven cryptographically. It is a module in the AUTOSAR communication stack, between COM and the PDU Router: critical PDUs get a signature and freshness attached before transmission, and are verified before being passed upward after reception.

### 别名
Message authentication、SecOC mechanism、MAC-authenticated bus、Freshness management、Secure onboard communication

### 正文分点
#### Principle
Authentication rests on two elements: the MAC (message authentication code — the "signature" the sender computes over the message with a symmetric key; the receiver recomputes with the same key, and a wrong key yields a wrong MAC) and the freshness value (anti-replay — a replayed old message carries a stale freshness, so its MAC no longer matches). The first proves the content is unchanged and the sender holds the key; the second proves it is fresh. The flow is: compute the MAC, truncate it by convention, append it together with the freshness value to the message tail; the receiver recomputes, compares the truncated segment, and checks whether the freshness value falls inside its acceptance window — only both passing gets the message through.

Symmetric keys rather than digital signatures is a vehicle constraint, not a cryptographic preference: MAC computation is cheap and low-latency and needs no certificate chain; the price is a shared key between sender and receiver, so key custody and distribution become a system problem. Authentication and encryption are therefore two separate things — content stays readable, so confidentiality needs encryption on top. Freshness covers exactly what the MAC alone cannot: replay. Record a legitimate message and resend it verbatim and the MAC is entirely correct; only the window blocks it. A tighter window leaves less room to replay; a wider one tolerates reordering but shrinks the safety margin.

#### The makeup and cost of an authenticated message
An authenticated message = payload + truncated freshness (about 1 byte) + truncated MAC (3–4 bytes), so the authentication overhead is typically 4–5 bytes (typical magnitude, indicative; exact figures follow the vehicle crypto scheme and the AUTOSAR configuration). On Ethernet's large payloads it is negligible; classic CAN has only an 8-byte data field, so it must be squeezed out of the payload — shorten the payload, or split a PDU into several separately authenticated parts: the former sacrifices signal resolution, the latter adds complexity and bandwidth.

A quick calculation shows why only critical messages get authenticated: at 4 added bytes per frame, a 500 kbit/s segment carrying 1000 frames/s ships about 32 kbit/s more raw data per second, and with bit stuffing and longer frames this eats roughly 6%–8% of bus time (computed value, indicative). Once CAN FD extends the data field to 64 bytes that share drops to single-digit percent, and authentication only then breathes (see [[can-fd]]). With a MAC truncated to n bits, a single random forgery passes verification with probability around 2 to the power of minus n (computed value, indicative) — about one in 17 million at 24 bits, one in 4.2 billion at 32 bits; a sustained flood accumulates its odds over time, so truncation length must be set jointly with bus rate, window width and attacker model.

#### Freshness management and synchronization
Production designs usually compose it from "reset counter + message counter": the message counter increments per frame and covers replay within one power cycle; the reset counter increments on every power-up and closes the hole where "after a reboot the message counter returns to zero and old messages replay again". The latter must live in non-volatile memory, which raises write-endurance — one write per power-up is fine, one write per frame wears the cell out quickly; the compromise is to store the reset counter only at controlled moments.

Two sourcing routes: the counter route increments on both sides and the receiver completes its own full value from the truncated one — simple and free of external time, but a lost frame beyond the window, or a reset on one side, desyncs them. The time route uses vehicle-synchronized time (from the time master or gPTP) — naturally reset-proof and tolerant of lost frames, at the price of a reliable network-wide time sync (see [[tsn]]); if time sync fails, SecOC falsely rejects at scale. The receive-side check also maintains an acceptance window: reordering and a few duplicates are tolerated inside it, everything outside is rejected — SecOC's replay protection is "protection outside the window", which is exactly why the window cannot be wide. A failed verification may retry a configured number of times with incremented freshness; past the threshold a diagnostic event is raised and the function degrades per design; recovery after desync usually comes from a controlled resynchronization, or from the diagnostic flow.

#### Keys and cryptographic resources
Security ultimately lands on keys: the symmetric key (typically a 128-bit AES key in production — typical magnitude, indicative) is injected in production or service, stored in protected hardware such as an HSM (hardware security module) or SHE (secure hardware extension), and reached by upper layers through the crypto stack (CSM, CryIf, crypto drivers); the key itself never crosses the security boundary. Keys may be derived per ECU or shared by function domain; the wider the sharing, the larger the blast radius of a single leak — the first trade-off of any key architecture.

Keys are versioned and rotated; part swaps, flashing and repairs all require re-injection and verification; keys travel from the backend through production equipment, diagnostic channels and OTA to the vehicle, and the whole chain needs confidentiality and audit. In practice key management is an order of magnitude harder than the algorithm — the algorithm is an off-the-shelf component, while the key system is an organizational and process problem. Compute and latency are the other half of the cost: verification traverses the crypto stack and possibly the HSM, so the control loop's budget must reserve room for the whole "sign—transmit—verify" chain.

#### What it can do
Authentication of critical control commands (steering, braking, powertrain — the forgery-equals-incident class) and supplementary protection for diagnostic and flashing messages (within the overall defense of [[automotive-cybersecurity]]). Its philosophy: not encryption but proof of "authentic and fresh" — sufficient at minimum bandwidth cost. Ranked by consequence, three classes are typically protected: driving-control commands; authorization messages such as keyless entry and digital keys; and the diagnostic and flashing channel (UDS authority model at [[uds-diagnostics]], with message authentication a supplement, not a replacement). Low-risk status broadcasts are usually left unauthenticated.

Its place is an inner layer of defense in depth: gateway filtering and segment isolation sit in [[gateway]], intrusion detection watches behavior, secure boot and OTA signatures protect software provenance, and SecOC governs whether "a message that reached the vehicle and the segment is still real". Even an attacker who gets past the perimeter cannot craft a passing command without the key; but it provides no confidentiality, no availability (a flood of junk still denies service), and no protection against a compromised legitimate node (signing with its own key is cryptographically valid). Those three are covered by encryption, rate limiting plus intrusion detection, and behavioral baselines respectively.

#### Key metrics or failure modes
Four anchors: MAC length versus bandwidth (strength against overhead — truncated MACs are the norm), freshness synchronization (counter mismatch means false rejection), key management (distribution, rotation, storage security), and false-rejection rate with retry and degradation policy. The typical failure scene is freshness desync — "critical messages rejected", presenting as "intermittent functional failure with no hardware fault"; start the investigation at freshness synchronization.

Desync root causes usually fall into four buckets: power-up and power-down sequencing anomalies (the reset counter not stored or read back as agreed), key or key-version mismatch after a part swap or flash, loss of vehicle time sync, and lost frames or a lost link beyond the acceptance window; the common signature is "intermittent, event-correlated, hardware self-tests pass", so inspect the failure counter's growth conditions before swapping parts. Another class is insufficient strength: a too-short MAC, a network-wide shared key, keys leaking from a debug port, PDU configurations that should be authenticated but are missing — these never show as faults, only as "looks authenticated", so an audit must check coverage, key grouping and truncation length, not just whether SecOC is enabled. A third class is performance and availability failure: verification saturating the CPU, authentication pushing the load budget over, retry storms — retry and degradation must be designed explicitly, and quiet degradation is the worst sin, turning a sync fault into an untraceable field mystery.

#### When not to use it
Authenticating every message indiscriminately consumes noticeable bandwidth — the discipline is to authenticate only critical messages; low-risk status broadcasts going unprotected is an acceptable trade, and risk grading sets the scope. Several other cases are clearly unsuitable: a legacy classic CAN platform with only an 8-byte data field and no crypto hardware would need new hardware and a new communications matrix, and the cost may exceed the benefit; a control loop with an extremely tight latency budget may lose stability margin to verification overhead; and data needing confidentiality gets nothing from SecOC, which does not encrypt.

Also often overlooked: do not treat it as a defense against compromised internal nodes, and do not use it in place of authorization and access control. A compromised ECU holding a legitimate key signs cryptographically valid messages; message authentication proves origin and freshness but not whether that origin is allowed to do this — key legitimacy, diagnostic authority and feature authorization each have their own system. It shrinks the "external forgery" path, not the "internal betrayal" path.

#### Boundary and adjacent content
This card covers only SecOC's authentication mechanism, message overhead, freshness synchronization, keys and cryptographic resources, failure criteria and selection boundaries. The overall security architecture belongs to [[automotive-cybersecurity]]; network-layer allowlisting and segment isolation to [[gateway]]; the bus itself to [[can-bus]] and [[can-fd]]; error counters and node isolation to [[busoff-handling]]; diagnostic services and authority to [[uds-diagnostics]]; service-oriented communication and transport security to [[someip]] and [[doip]]; time synchronization to [[tsn]]; the effect of sleep and wake on freshness to [[network-management]]; end-to-end protection to [[safety-mechanisms]]. Cross-atlas: vehicle-level security admission and model strategy belong to the nev atlas and are not expanded here.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="SecOC elements: the message tail carries a MAC (key-computed authentication code) and a freshness value (anti-replay counter), the receiver verifies both; bandwidth cost and freshness-sync hardship annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">SecOC: proving authenticity and freshness</text>
  <rect x="40" y="76" width="130" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="105" y="97" font-size="12" fill="var(--text-2)" text-anchor="middle">message payload</text>
  <rect x="170" y="76" width="70" height="34" rx="5" fill="var(--brand)" opacity="0.4" stroke="var(--brand)"/>
  <text x="205" y="97" font-size="12" fill="var(--text-2)" text-anchor="middle">MAC</text>
  <rect x="240" y="76" width="110" height="34" rx="5" fill="var(--brand)" opacity="0.25" stroke="var(--brand)"/>
  <text x="295" y="97" font-size="12" fill="var(--text-2)" text-anchor="middle">freshness value</text>
  <text x="105" y="128" font-size="12" fill="var(--text-2)">key-computed · receiver verifies</text>
  <text x="202" y="114" font-size="12" fill="var(--text-2)">anti-replay · counters in sync</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="156" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="128.7" y="173" text-anchor="middle">bandwidth cost: MAC occupies tail bytes</text>
    <rect x="206" y="156" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="244.9" y="159" text-anchor="middle">discipline: authenticate critical messages only</text>
  </g>
  <text x="290.4" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">freshness desync → legitimate messages rejected: intermittent failure, no hardware fault</text>
</svg>
```

### 一句话
SecOC locks critical messages with "MAC proves authenticity + freshness proves timing" — not encrypting content, only proving identity and freshness: a minimum-bandwidth security philosophy.

### 使用场景
**什么时候用**
- Authentication of steering/braking/powertrain command messages
- Supplementary protection for diagnostics and flashing
- Risk-graded protection planning
- Security concept design for new architectures (CAN FD, automotive Ethernet)
- Field investigation of authentication failures after part swaps or flashing

**什么时候不用**
- Blanket authentication of everything — bandwidth blows up
- Low-risk status broadcasts — a defensible trade
- Data that needs confidentiality — authentication does not encrypt
- A legacy classic CAN platform with no crypto hardware — not worth the cost
- Defending against a compromised internal node — use intrusion detection instead

### 主线位置
当前: 4
标题: Communication chain: signal to cloud
说明: SecOC belongs to services and diagnostics — the message layer's anti-forgery

1. Node signals —— raw signals inside and between controllers
2. Bus transport —— CAN/LIN/Ethernet carriage
3. Gateway routing —— cross-segment forwarding and conversion
4. Services and diagnostics —— SOME-IP, UDS and calibration
5. Wireless outreach —— T-Box, Bluetooth and keys

### 容易混淆
- vs **Encryption versus authentication**：encryption hides content (others cannot read), SecOC proves identity (content readable but unfakeable) — different goals, different costs.
- vs **SecOC versus gateway filtering**：gateway filtering is "allowlist admission" (a coarse network-layer sieve, see [[gateway]]); SecOC is "cryptographic verification" (a fine message-layer check) — complementary layers.
- vs **Freshness desync versus hardware fault**：desync's false rejection "fails intermittently with no hardware fault" — start at freshness sync, do not rush to swap parts.
- vs **End-to-end protection (E2E)**：E2E uses CRCs and counters to catch incidental faults without a key and cannot stop deliberate forgery (see [[safety-mechanisms]]); SecOC uses keys against deliberate attacks — one keeps corruption out, the other keeps forgery out.

### 选择题
A steering controller "intermittently rejects command messages"; logs show MAC verification failures; hardware self-tests pass. What to investigate first?
- A. Replace the steering controller
- B. The freshness-counter synchronization — desynced counters make legitimate messages' MAC verification fail
- C. Raise the bus rate
- D. Disable SecOC
答案: B
解析: "Verification failures + healthy hardware" points at freshness sync — desynced counters make legitimate messages "look stale"; investigate the sync mechanism (clock source, recovery policy), and disabling SecOC (D) is tearing down the defense.

### 接下来学什么
- [[automotive-cybersecurity]] —— message authentication's place in the whole defense
- [[gateway]] —— the complementary network-layer filter
- [[can-bus]] —— the bus carrying authenticated messages
- [[can-fd]] —— the newer bus where authentication overhead is proportionally smaller
- [[network-management]] —— where sleep/wake meets freshness synchronization

### 来源
- AUTOSAR SecOC specification (name reference)
- On-board message authentication implementation guide (name reference)
