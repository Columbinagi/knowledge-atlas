## 524. Automotive Cybersecurity

- id: `automotive-cybersecurity`
- 主题: `t5`

### 你可能会说

> After connectivity, the car became a "networked robot" — how do we keep hackers out?

### 是什么
Automotive cybersecurity (the whole-vehicle security development and operations system defined by ISO/SAE 21434, the road-vehicle cybersecurity engineering standard, name reference) answers: how do connected vehicles defend systematically against deliberate attack? It exists because attackers actively hunt the weakest link (diagnostic port, wireless interface, supply chain); scattered defenses cannot stop directed attacks — security must be a "lifecycle-spanning system": threat analysis, defense in depth, continuous monitoring, response updates. Its deliverable is not a product but a process, a set of design constraints and an evidence chain spanning concept to decommissioning; whether it is "enough" is judged not by the absence of vulnerabilities (there will always be some) but by whether risks are identified, treated, monitored and recoverable.

### 别名
Vehicle cybersecurity、Connected-car security、In-vehicle information security、Cybersecurity engineering、CSMS (cybersecurity management system)

### 正文分点

#### Principle
Four pillars: threat analysis and risk assessment (TARA — like functional safety's HARA, systematically asking "who, from where, attacking what, causing what"); defense in depth (multiple independent lines: network isolation, message authentication, access control, secure boot — one layer falling does not lose all, see [[secoc]] [[gateway]]); the security lifecycle (development-time threat modeling + production-time vulnerability monitoring + response-time OTA fixes — attacks evolve, defenses must too); minimal attack surface (unused interfaces closed, diagnostic ports authenticated, XCP off in production, see [[xcp-calibration]]).

Why it must be a system rather than a pile of security features: the car has gone from a closed controller network to a distributed system the outside can enter — cellular links, Bluetooth and Wi-Fi, passive entry, charging communication, OTA cloud, after-sales diagnostics, USB input; every entry point is where an attack path starts, and chips and third-party components extend those points into the supply chain. Motives range from car theft and odometer tampering to privacy theft and extortion; the gravest is remote control of the vehicle. Defense can only start from "who attacks, and how", not from "what security product do we buy".

The basic risk formula is impact x attack feasibility: impact covers life safety, finances, availability and privacy; feasibility covers required time, expertise, opportunity window and equipment threshold. Only when both ends are high is an item a priority — budget goes to the paths that are both easy to attack and severe in consequence.

#### What it does
Defense design per interface and data flow (external interfaces first — T-Box, diagnostics, wireless keys), secure boot and firmware signing (blocking unauthorized software, see [[bootloader]]), intrusion detection (anomalous messages and behavior monitoring), and the vulnerability response flow (discover → assess → fix → OTA push, see [[ota-update]]).

#### Threat analysis, step by step
The output of TARA is not a risk list but the design input for "security goals — security requirements — security concept": list assets → ask which of confidentiality, integrity and availability matters if broken for each asset, forming threat scenarios → describe the damage and rate impact (aligned with the functional-safety scale, see [[asil-functional-safety]]) → do attack path analysis (from entry point to asset, one attack action per step) → rate feasibility → derive the risk value and treatment (avoid, mitigate, transfer, accept).

Three common mistakes: missing after-sales channels such as the diagnostic port, debug port, USB and repair tool chains; treating TARA as a one-off document that is never updated after a facelift or a supplier change; and treating "add a security module" as treatment without verifying it actually works on the real attack path. The output must trace to requirements and verification cases, otherwise it is paper security.

#### Defense in depth: independent layers
Defense in depth places layers along attack paths, not along product categories: boundary layer (external interfaces closed and authenticated by default — T-Box inbound filtering, authenticated diagnostic port, debug port disabled in production); network layer (inter-domain isolation and allowlisted routing, see [[gateway]]); message layer (MAC authentication and freshness checks on critical messages, see [[secoc]]); identity layer (seed-key security access for diagnostics, production and after-sales privilege tiers); boot layer (secure boot and firmware signing, see [[bootloader]]); runtime layer (intrusion detection); recovery layer (OTA repair and key revocation, see [[ota-update]]).

The value of layers lies in independence: each targets a different attack path and does not share a failure source. The counterexamples are the best part — a gateway allowlist only holds while its configuration is right; misconfigure it or walk a legitimate diagnostic session and it is bypassed, so message authentication must be the second layer; when IDS and the gateway run on the same chip, one firmware bug can knock out both watcher and watched. The review question is not "how many layers are there" but "how many are independent along the critical attack path".

#### Keys and certificates: operating a root of trust
Cryptography is the only part of security with deterministic guarantees, but the guarantee depends on keys — key management is often harder than algorithm choice. The vehicle root of trust usually lives in a hardware security module (HSM) or secure element: secure boot public keys, device certificates and private keys are provisioned on the production line and only used for signing and verification at runtime. The vehicle certificate is a multi-level tree — root, OEM intermediate, vehicle and controller certificates — serving vehicle-cloud mutual authentication, OTA signature verification and key distribution.

The key lifecycle covers generation, provisioning, use, rotation, revocation and destruction; the hard parts cluster in three places: fleet scale (issuing and renewing for a million vehicles), offline vehicles (they never receive a revocation order, so validity periods plus a blocklist pull at next connection must cover it), and after-sales repair (a replaced controller must be re-provisioned and bound to the vehicle identity, so production and service must share one trusted injection process). Typical accident shapes: one key shared by the whole fleet, private keys in ordinary flash, production debug keys never cleared, expired certificates leaving a large batch of vehicles unable to take OTA.

#### Security lifecycle and response
The security lifecycle stretches defense from "done when development ends" to "security must last as long as the car runs". Development: TARA, the security concept and requirements, the security case (arguing residual risk is acceptable), component security (open-source bill of materials and vulnerability tracking, coding rules and static analysis, see [[misra-coding]], build and release gates, see [[automotive-cicd]]). Production: key provisioning, after-sales diagnostic privileges, vulnerability intelligence tracking, and alarm handling in the vehicle security operations center (VSOC, the fleet-side security monitoring and response center). Response: vulnerability assessment → fix → verify → OTA push. Decommissioning: key revocation and data erasure.

The system also has an organizational side: processes must be auditable; suppliers deliver security evidence under interface agreements (who owns a component, who fixes its vulnerabilities, how long the response window is); vulnerabilities need a disclosure channel and an escalation path. In some markets, market-access regulation requires the company to prove its cybersecurity management system is actually operating, not just submit a feature list — which is also why CSMS became an alias. Fleets keep running, vulnerabilities keep changing, suppliers keep changing: security has no "finished" state.

#### Key metrics or failure modes
Four anchors: completeness of the attack-surface inventory (any interface missed — TARA quality), depth and independence of layers (whether layers share failure sources), response latency (vulnerability discovery to fix pushed), and key/certificate management (generation, distribution, rotation fleet-wide). Typical failure scene: "single-layer dependence" — gateway filtering alone without message authentication, and a bypassed gateway loses everything (the complementary argument in [[secoc]]).

Metrics must be read in pairs: TARA coverage versus residual risk count; independent layers versus shared failure sources on critical paths; certificate validity margin versus rotation completion; vulnerability discovery-to-mitigation cycle (graded by severity; industry practice is often days to weeks, indicative); IDS detection coverage versus false-positive rate; fleet fix coverage — not push success rate, because the long tail of "cloud says pushed, vehicle never took it" is the real risk.

Orders of magnitude (industry-typical / indicative, varies widely with architecture and not directly comparable): symmetric encryption commonly uses 128-bit and larger keys; asymmetric signatures commonly use 256-bit elliptic-curve orders; SecOC truncated MACs are commonly a few bytes, and only critical messages are authenticated — authenticating everything would significantly raise bus load; automotive Ethernet backbones are mostly 100 Mbit/s to 1 Gbit/s (see [[automotive-ethernet]]); a full TARA covers tens to over a hundred threat scenarios. Concrete parameters follow the vehicle's technical documentation.

Failure criteria: only one layer on a critical attack path (single-layer dependence); one key for the whole fleet, readable private keys, uncleared production debug keys, expired certificates; TARA missing external interfaces or after-sales channels; IDS that only logs without response, and logs without integrity protection; no software bill of materials, so the affected fleet cannot be located when a vulnerability lands; fixes that never reach the installed base. Any one of these means the chain from identify to treat to verify to operate is broken.

#### When not to use it
"Absolute security" does not exist — security is a probability-versus-cost trade; piling without threat analysis (unauthenticated encryption, debug ports left open) is formalism — defenses must grow from TARA's conclusions.

Two more boundaries: treating cybersecurity as functional safety — functional safety uses failure analysis to show "it will not hurt people because it broke", while cybersecurity faces "someone deliberately makes it break"; the methods, evidence and organization differ (coordination: see [[asil-functional-safety]]). And making security "close everything" — interfaces sealed, after-sales unable to diagnose, updates unable to be pushed — availability and maintainability collapse and the fleet becomes less safe. The goal should be "risk controlled and recoverable", not "zero entry points".

Boundary: this card covers the system, methods and criteria only; message authentication implementation belongs to [[secoc]], gateway isolation and routing to [[gateway]], secure boot and flashing to [[bootloader]], fix delivery to [[ota-update]], production closure of debug ports to [[xcp-calibration]], diagnostic privileges to [[uds-diagnostics]], remote links to [[telematics-module]], wireless keys to [[bt-wifi]], and coordination with functional safety to [[asil-functional-safety]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four pillars of vehicle cybersecurity: threat analysis TARA → defense in depth (independent layers) → security lifecycle (develop-operate-respond) → minimal attack surface, single-layer dependence flagged as the typical failure form">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Cybersecurity: a lifecycle-spanning system fight</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="46" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="79" y="64" text-anchor="middle">① threat analysis TARA</text>
    <text font-size="12" x="85.8" y="80" text-anchor="middle">who · from where · at what</text>
    <rect x="146" y="46" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="199" y="50" text-anchor="middle">② defense in depth</text>
    <text font-size="12" x="199" y="94" text-anchor="middle">multiple · independent</text>
    <rect x="266" y="46" width="106" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="319" y="64" text-anchor="middle">③ security lifecycle</text>
    <text font-size="12" x="317.5" y="80" text-anchor="middle">model · monitor · respond</text>
  </g>
  <path d="M 132 68 h 14 M 252 68 h 14" stroke="var(--gray-4)"/>
  <rect x="60" y="106" width="280" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="290.4" y="122" font-size="12" fill="var(--text-2)" text-anchor="middle">④ minimal attack surface: authenticate diagnostics · close debug · XCP off in production</text>
  <text x="200" y="136" font-size="12" fill="var(--text-2)" text-anchor="middle">external interfaces first: T-Box · wireless · diagnostics</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="168.3" y="187" text-anchor="middle">typical failure: single-layer → one break loses all</text>
    <rect x="206" y="170" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="284.5" y="173" text-anchor="middle">response latency: find → fix → push</text>
  </g>
  <text x="211.2" y="212" font-size="12" fill="var(--text-2)" text-anchor="middle">defenses must grow from threat analysis — formalist piling fails</text>
</svg>
```

### 一句话
Vehicle cybersecurity is a "lifecycle-spanning system fight" — starting from threat analysis, landing as defense in depth, operating as continuous monitoring and response; single-layer dependence and formalist piling are both failure forms.

### 使用场景
**什么时候用**
- TARA for new vehicles and new interfaces
- Defense-in-depth architecture reviews
- Production-phase vulnerability monitoring and response operations
- Fleet-level vulnerability response and security operations (VSOC) duty
- Supplier security interface agreements and security evidence review

**什么时候不用**
- Security features piled without threat analysis
- Over-promising toward "absolute security"
- Treating security as "one penetration test before launch"

### 主线位置
当前: 5
标题: Vehicle software stack: hardware to service
说明: Cybersecurity is the safety-and-security stage's attack-side line

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **Functional safety versus cybersecurity**：functional safety guards "failures" (random and systematic); cybersecurity guards "attacks" (deliberate, see [[asil-functional-safety]]) — different systems, coordinated governance.
- vs **Encryption versus security**：encryption is one means (confidentiality); cybersecurity also covers authentication, integrity, availability — encryption is not security.
- vs **Penetration testing versus TARA**：pentesting is "verification" (finding implemented weaknesses); TARA is "design input" (deciding what to defend) — different order and roles.

### 选择题
A vehicle's security review finds "the gateway has allowlist filtering, but inter-domain critical messages carry no MAC authentication". By defense-in-depth, the accurate risk characterization?
- A. Sufficiently safe — gateway filtering suffices
- B. Single-layer dependence — a bypassed or misconfigured gateway loses everything; message authentication is needed as a second independent line
- C. Just speed up the gateway
- D. Just disable inter-domain traffic
答案: B
解析: Defense in depth requires "mutually independent" layers — gateway filtering is a coarse network sieve, SecOC authentication a fine message check; missing the latter is single-layer dependence, the textbook case.

### 接下来学什么
- [[secoc]] —— the message layer's defense implementation
- [[ota-update]] —— the response pipeline for fixes
- [[bootloader]] —— the base of secure boot
- [[uds-diagnostics]] —— diagnostic privileges and security access
- [[domain-controller]] —— domain-controller root of trust and secure boot chain

### 来源
- ISO/SAE 21434 road vehicles cybersecurity engineering standard (name reference)
- Connected-vehicle threat-analysis case collections (name reference)
