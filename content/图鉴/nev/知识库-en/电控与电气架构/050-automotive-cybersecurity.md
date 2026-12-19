## 050. Automotive Cybersecurity

- id: `automotive-cybersecurity`
- 分类: `c24`

### 你可能会说

> If the head unit gets hacked, the worst that happens is the navigation jumping around and the playlist being deleted — what has that got to do with the brakes and the steering? Why would a carmaker keep a whole team watching this "being hacked" business?

### 是什么

Automotive cybersecurity is the whole set of mechanisms that keeps every entry point created by connectivity from reaching somewhere it should not: what it guards against is not a part breaking but someone changing commands, code or identity from outside or inside the car. Functional safety answers "if something breaks, will it cause an accident"; cybersecurity answers "if something is taken over by an attacker, will it cause an accident".

### 详解

- It governs being attacked, not failing: functional safety assumes the system will break by itself and presses the consequences down with redundancy, monitoring and a safe state; cybersecurity assumes someone is deliberately making the system act wrongly and holds "commands that do not belong to this car" outside with identity, authentication and integrity. The two differ in what they analyse, in their level systems and in how they are verified (for the contrast see [[functional-safety]]).
- The attack surface is counted by channels, not by vulnerability count: vehicle cloud and remote control, OTA delivery, charging communication (the data exchange between charger and car), diagnostic interfaces and aftersales tools, short-range and physical interfaces such as Bluetooth/WiFi/USB, plus the in-vehicle network itself. Every extra outward-facing channel is one more door to guard.
- What is special about the in-vehicle network: a classic CAN frame carries no sender identity and no integrity check, so whoever can connect to the bus and build a frame of legal format holds the say over the corresponding actuator — which is why "the inside of the car needs defending too" only became a subject once cars went online (for the bus and the architecture see [[can-bus]], [[automotive-ethernet]], [[eea-evolution]]).
- Protection rests on a chain, not on a single point: the key foundation (automotive-grade security elements such as HSM/SHE) → secure boot and secure flashing → in-vehicle message authentication (the AUTOSAR SecOC approach) → intrusion detection and prevention (IDPS) → signature and rollback for updates → access control and security logging. Each link is the precondition of the next, and one missing link discounts the whole chain.
- Regulation governs the capability first and the product second: UN R155 asks for a cyber security management system (CSMS) and UN R156 for a software update management system (SUMS), and only after the management systems are certified does the type approval of a model come into the picture — because cybersecurity has no end state of "tested once, permanently compliant" (for the timetable see the body and the sources).
- Boundaries: functional safety belongs to [[functional-safety]]; diagnostic services and OBD belong to [[diagnostics-uds]] (this entry meets them only in the sentence "the diagnostic port is an attack surface"); the architecture and the network topology belong to [[eea-evolution]], [[can-bus]] and [[automotive-ethernet]]; this entry covers only the attack surface, the defence mechanisms and the regulatory requirements.

### 先知道

- E/E Architecture Evolution（见 [[eea-evolution]]）
- Controller Area Network (CAN)（见 [[can-bus]]）
- Functional Safety (ISO 26262)（见 [[functional-safety]]）

### 别名

automotive information security、vehicle cybersecurity、vehicle information security、intelligent connected vehicle information security、connected vehicle security

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Layered view: the top layer holds four attack-surface entries (cloud and OTA, the diagnostic port, wireless, charging communication), below it sits the gateway and domain isolation layer, and the bottom layer holds ECU mechanisms such as secure boot, SecOC message authentication and IDPS; the arrows point down through the layers of defence in depth."><defs><marker id="mk-b7-050-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-b7-050-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-b7-050-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-b7-050-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-b7-050-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-b7-050-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="6" y="12" width="388" height="52" rx="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><rect x="16" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="60" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Cloud / OTA</text><rect x="108" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="152" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">OBD</text><rect x="200" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="244" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Wireless</text><rect x="292" y="23" width="88" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-width="1.6"/><text x="336" y="40.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Charging</text><line x1="60" y1="49" x2="60" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="152" y1="49" x2="152" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="244" y1="49" x2="244" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><line x1="336" y1="49" x2="336" y2="84" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-b7-050-o)"/><rect x="36" y="86" width="328" height="36" rx="6" fill="var(--surface)" stroke="var(--brand)" stroke-width="1.8"/><text x="200" y="108.55" text-anchor="middle" fill="var(--text-2)">Gateway · domain isolation</text><line x1="200" y1="122" x2="200" y2="154" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-b7-050-b)"/><rect x="36" y="156" width="328" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--green)" stroke-width="1.8"/><text x="200" y="178.55" text-anchor="middle" fill="var(--text-2)">ECU: secure boot · SecOC · IDPS</text></g></svg>
```

### 一句话

Connectivity turns the car into a software system running on public networks, and more entry points means more potential ways in to the actuators — so protection has to run from every outward channel all the way to every frame inside the car, and this work of guarding against being hacked and the work of functional safety, guarding against breaking, each cover their own stretch and cannot stand in for one another.

### 演示注解


Figure note: Layered view — the attack surface passes through gateway isolation before reaching ECU security.

Schematic: the figure lays out three layers of defence in depth — attack surface, then gateway / domain isolation, then ECU security mechanisms — and draws only the channel types and the relations between layers, not the full number of interfaces or the topology of a real vehicle, nor the complete set of mechanisms at each layer. The four entry points stand for vehicle cloud and remote control (including OTA delivery), the diagnostic interface and aftermarket tools, short-range and physical interfaces such as Bluetooth, WiFi and USB, and charging communication. "One forged frame ≈ one hijacked actuator" describes the principle-level consequence of an in-vehicle network that lacks authentication (CAN frames carry no sender identity or integrity check, and SecOC adds an authenticator plus freshness), not the claim that any single frame can directly drive any single actuator — what is actually reachable depends on the gateway, the domain split and the actuator's own condition checks. Each layer marks only its most typical mechanism, and the seventh section gives the full chain (HSM/SHE key base → secure boot and secure flashing → SecOC → IDPS → update signing and rollback → access control and security logging → data minimisation); each link is the precondition of the next.

### 主线位置

当前: 3

标题: Where this term sits in the "E/E Architecture" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. How the architecture changes —— from distributed ECUs to domain controllers, then to central computing and zonal controllers
2. How the car communicates —— CAN, automotive Ethernet, LIN/FlexRay and the wiring harness
3. How safety is assured —— functional safety and cybersecurity
4. How a command travels —— from the pedal request to torque arbitration
5. How power is split —— vehicle power distribution and circuit protection
6. How the car reports faults —— fault codes, diagnostic services and OBD

### 正文分点

#### Why the attack surface grows along with connectivity

A car that is not connected can only be attacked by someone who first gets physically close, and only through a limited set of interfaces; a connected car has to open several data channels outward by design — not as an add-on feature but as the precondition of experiences such as remote diagnostics, OTA bug fixes, controlling the car from a phone and plug-and-charge. Annex 5 of UN R155 organises its threat list exactly along this line: instead of listing the vulnerabilities of one model one by one, it works through broad categories — backend servers, communication channels, software update procedures, external connections and interfaces, human actions, data and code, hardening of hardware and software, physical manipulation — and gives the threats and the corresponding mitigations (numbered M) for each (UN R155, Annex 5; text reproduced in the Official Journal of the EU, in force 2021-01-22). In other words, what the regulation watches is not "which part will break" but "which channel can be used as a way in".

Worth noting is the two-sidedness of the same door: OTA is the carmaker's fastest means of fixing a vulnerability, but it is at the same time a path that legitimately writes software into the vehicle. So the update channel itself has to be designed as an attack surface — which is exactly why UN R156 and UN R155 always appear as a pair.

#### Why one entry point can reach an actuator

A command coming from outside the car usually has to run through three stages to take effect: the entry point (vehicle cloud, charger, diagnostic tool, short-range interface) → the gateway and domain controller (routing and permission checking) → the in-vehicle network and the actuator (which acts as soon as it receives the frame). If the trust assumption of any one of the three fails, the breach of the earlier stage is conducted into the next one.

The design premise of a traditional in-vehicle bus is that the inside of the car is closed and trusted, and a frame carries no sender identity and no integrity check; so once someone can inject a frame of legal format onto the bus, the receiver has no mechanism for telling whether it came from an original-equipment node. AUTOSAR's SecOC adds exactly this layer without changing the bus physical layer: the sender attaches authentication information (such as a message authentication code) and an optional freshness value to the original frame, and the receiver recomputes and compares them with a local key while checking freshness to recognise replays (AUTOSAR, Specification of Secure Onboard Communication Protocol, R25-11). A symmetric-key scheme costs little computing power, which suits in-vehicle buses with short, fast frames; the price is that once a key leaks, the line of defence depends on whether the key management system can keep the damage contained.

The consequence can be read this way: without authentication, "forging one frame" and "taking over one actuator" are separated only by one condition check in the receiver. So protection cannot guard only the entry point — the entry point guards identity and the in-vehicle network guards integrity, and the two relay each other.

#### Protection is a chain: from boot to communication to update

Read in the order in which they happen, each link of the chain solves one concrete problem:

- Secure boot and secure flashing: when a controller powers up it first verifies the integrity and origin of the firmware and does not enter normal operation if that fails; flashing (in the plant and in the workshop alike) likewise requires a signature. What it guards against is installing a piece of code into the car that should not run.
- The key foundation: signature verification and message authentication both need keys, and keys have to live in automotive-grade security elements such as an HSM (hardware security module) or SHE (Secure Hardware Extension) so that they never leave the security boundary and encryption and decryption happen inside the hardware (ITU-T X.1381, 2023-03). Keys are the ground every layer above stands on: once key management collapses, the layers above are mere form.
- In-vehicle message authentication: use mechanisms of the SecOC kind to add authentication and freshness checking to the critical frame set, guarding against tampering and replay.
- Intrusion detection and prevention (IDPS): anomalous frames, anomalous rates or anomalous sources on the bus can be spotted and reported, so that an attack that has already got in does not stay silent. The mitigations of UN R155 explicitly require a detection mechanism for malicious in-vehicle communication.
- Signature and rollback for updates: an update package has to be signature-verified, and a failed update has to be able to restore the previous version — UN R156 makes "the vehicle is able to restore the system to a previous version if an update fails" a requirement on the vehicle, and also requires the user to be told the purpose, the impact, the expected duration and the conditions for execution before an update (UN R156 official text, in force 2021-01-22).
- Access control and security logging: the diagnostic port, engineering mode and debug interfaces are opened on a least-privilege basis, and critical operations are logged so that afterwards the question "who touched what, and when" can be answered.
- Minimised collection of data privacy: the data exchanged between car and cloud is inside the attack surface too, and the less is collected and the shorter it is kept, the smaller the damage if it leaks (data security is also one of the technical requirements of GB 44495-2024).

Every link of this chain trades resources for security strength, and the trade-off is worth seeing in numbers. Take the critical powertrain and chassis frames on a 500 kbit/s high-speed CAN (a common configuration in production passenger cars, with frame cycles of about 10 ms): a classic CAN frame carries only 8 bytes of payload, while a full 128-bit message authentication code alone takes 16 bytes — more than one frame can hold. So in-vehicle frames generally use a truncated authenticator, for example 24 bits (3 bytes): the authentication field keeps only about 19% of its full length, saving about 81% of the authentication overhead, at the price that the probability ceiling of a random forgery being accepted rises from 2⁻¹²⁸ to 2⁻²⁴. How many bits to truncate and which frames must be authenticated are choices the OEM makes in its TARA according to asset value and bus headroom; the standards state requirements and test methods rather than making that choice for the engineer (the communication-security requirements of GB 44495-2024 do not make it either, and ISO/SAE 21434 goes further by specifying the engineering process without prescribing a technical solution).

When this chain fails, what shows up first on a real vehicle is usually not "the car suddenly going out of control" but a few observable counters and alarms rising: secure-boot or flashing verification failures, a rising SecOC authentication-failure count, and IDPS reports of frame IDs that are not defined in the communication matrix or of frames whose cycle deviates clearly. The response is to isolate that channel or controller first, reject any update package that fails signature verification and roll back to the previous version; prevention rests on rotating keys and certificates, re-testing updates continuously and tracking threat intelligence — and the field criterion is whether those counters and alarms return to zero and stay stable.

Reading through this chain, one finds that it runs exactly opposite to the thinking of functional safety: functional safety has to press the consequences of random failure down to an acceptable level, while cybersecurity has to assume that an opponent keeps adapting to your defences — so it has no end state of "tested once, permanently compliant", only continuous monitoring and continuous updating.

#### Regulation governs the capability first: CSMS and SUMS

On the international side the framework is two UN regulations: UN R155, "Uniform provisions concerning the approval of vehicles with regard to cyber security and cyber security management system", requires manufacturers to establish and operate a cyber security management system (CSMS), and UN R156, "Uniform provisions concerning the approval of vehicles with regard to software update and software update management system", requires a software update management system (SUMS); both entered into force on 22 January 2021 (text reproduced in the Official Journal of the EU). In the EU, the accompanying General Safety Regulation sets their application dates: from 6 July 2022 for the type approval of new vehicle types and from 7 July 2024 for vehicles in production (UK Vehicle Certification Agency, VCA, official statement). What the two have in common is being audit-style rather than crash-test-style: what the approval body examines is the organisation's processes and its continuing capability (risk identification, security design, incident monitoring and response, update security), not a pass-or-fail verdict on one product.

China's counterpart requirements land in mandatory national standards: GB 44495-2024, "Technical requirements for vehicle cybersecurity", specifies requirements for the automotive cybersecurity management system plus technical requirements and test methods for external connection security, communication security, software update security and data security; GB 44496-2024, "General technical requirements for vehicle software update", specifies management-system requirements for software updates and functional requirements such as user notification, version-number reading, safety protection, preconditions, power assurance and failure handling. The two standards were approved and released by the State Administration for Market Regulation and the Standardization Administration of China on 23 August 2024 and take effect on 1 January 2026 (MIIT news reproduced by gov.cn). On the engineering side the process standard is ISO/SAE 21434: what it specifies is the engineering process of cybersecurity risk management (concept, development, production, operation, maintenance, decommissioning) and a shared language, not concrete technical solutions — that is, 21434 governs how the process is run while R155 and GB 44495 govern how much has to be achieved to count as compliant (ISO/SAE 21434:2021, published 2021-08-31).

### 使用场景

**什么时候用**

- When you meet a connected feature such as controlling the car from a phone app, an NFC key, plug-and-charge or whole-vehicle OTA, use it to ask one question after another: who guards this door, and how well

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>One more connected feature</span><span class="mk-tag blue">find the door first</span></div><div class="mk-row between"><span>Once it reaches the car</span><span class="mk-tag orange">is the frame authenticated</span></div></div>
```

- When deciding which half of the work a safety design belongs to, use it to draw the line: protection against failure belongs to functional safety, protection against attack belongs to cybersecurity

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Duplicate sensors against failure</span><span class="mk-tag blue">functional safety</span></div><div class="mk-row between"><span>Add authentication and freshness to key frames</span><span class="mk-tag blue">cybersecurity</span></div></div>
```

**什么时候不用**

- Do not use cybersecurity to explain a part breaking by itself: sensor failure, insulation breakdown and thermal runaway are not "being attacked", and each has its own system and standards

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">cybersecurity to explain failure</span><span>wrong framework</span></div><div class="mk-row between"><span class="mk-tag gray">failure</span><span class="mk-tag gray">see functional and battery safety</span></div></div>
```

- Do not read "it passed R155 certification" as "this car cannot be hacked": what certification examines is whether the organisation can keep finding and responding, not a permanent safety label stamped on one product

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Passed R155</span><span class="mk-tag red">≠ cannot be hacked</span></div><div class="mk-row between"><span class="mk-tag gray">what it covers</span><span class="mk-tag gray">continuous monitoring and response</span></div></div>
```

### 容易混淆

- vs **Functional Safety**：functional safety guards against failure — how the system avoids an accident when it breaks by itself, using redundancy, monitoring and a safe state to press the consequences down, with ASIL as its level system; cybersecurity guards against attack — someone deliberately making the system act wrongly, holding external commands outside with identity, authentication and integrity, by way of threat analysis and risk assessment (TARA) plus continuous monitoring and response. The key dividing line: a successful attacker can bypass every redundancy designed for failure, so the two cannot stand in for each other (cross-linked [[functional-safety]]).
- vs **Diagnostic Services and OBD**：diagnostic services are about how the vehicle is read and written (services, sessions, fault codes), and this entry meets them only in the sentence "the diagnostic port is an outward channel that can be attacked" — what permission and what conditions the diagnostic port should be opened under belongs to cybersecurity's access control, while diagnostic services themselves belong to [[diagnostics-uds]].
- vs **In-Vehicle Networks and E/E Architecture**：CAN, automotive Ethernet, domain controllers and zonal architectures are about how the car is wired and how it communicates — the layer of topology and protocols (see [[can-bus]], [[automotive-ethernet]], [[eea-evolution]]); this entry is about who can exploit these channels, from where and how, and with what mechanisms they are held.

### 选择题

A car supports whole-vehicle OTA. An update package is intercepted in transit, tampered with and sent to the vehicle again, and the vehicle installs the modified firmware. Which of the following statements is correct?

- A. This is a functional-safety problem: the installation did not crash, which shows the safety mechanisms are basically working
- B. This is a cybersecurity problem: the update channel has to provide signature verification and replay protection, and the vehicle has to be able to return to the previous version if an update fails — UN R156 writes the safety protection and failure recovery of software updates into both the management-system requirements and the vehicle requirements
- C. Restarting the head unit once is enough: the tampered firmware will automatically become invalid and be restored

答案: B

解析: Functional safety handles the system breaking by itself, whereas here a third party deliberately rewrote the content to be installed, which is being attacked and belongs to cybersecurity. UN R156 requires manufacturers to establish a software update management system (SUMS) and places requirements on the vehicle such as informing the user before an update, safety protection and failure handling, including the ability to restore the previous version when an update fails; GB 44496-2024 lists user notification, version-number reading, safety protection, preconditions, power assurance and failure handling as technical requirements (released 2024-08-23, effective 2026-01-01). So an update package must be signature-verified, must resist replay and must be able to roll back — "it installed, so accept it" and "a restart restores it" are not mechanisms.

### 告诉 AI

When explaining automotive cybersecurity, speak in three layers. The first is the attack surface, counted by channel rather than by individual vulnerability: vehicle cloud and remote control, OTA delivery, charging communication, diagnostic interfaces and aftersales tools, short-range and physical interfaces such as Bluetooth/WiFi/USB, and the in-vehicle network itself. The second is the defence mechanisms, told as the chain "key foundation (HSM/SHE) → secure boot and secure flashing → in-vehicle message authentication (AUTOSAR SecOC: message authentication code plus freshness value, against tampering and replay) → intrusion detection and prevention (IDPS) → update signature verification and rollback → access control and security logging → minimised data collection", saying what problem each link solves and why the previous link is the precondition of the next. The third is regulation: UN R155 (CSMS) and UN R156 (SUMS) entered into force on 2021-01-22, and in the EU they apply from 2022-07-06 for new vehicle types and from 2024-07-07 for vehicles in production (UK VCA official basis), with GB 44495-2024 and GB 44496-2024 as China's counterparts (released 2024-08-23, effective 2026-01-01) and ISO/SAE 21434 (published 2021-08-31) as the engineering-side process standard. Be sure to draw the line against functional safety clearly: one handles breaking and the other handles being hacked, and their analysis methods, level systems and verification methods all differ, so neither can replace the other. Do not list specific vulnerability cases of any model, do not judge carmakers' security levels, and write no investment advice; for numbers with no authoritative source, such as specific strength or response latency, write "not disclosed" directly.

### 接下来学什么

- [[torque-request]] —— next stop: with safety held, how driving intent becomes an executed action
- [[functional-safety]] —— for contrast: the half of the same main line that guards against failure

### 来源

- UN R155, "Uniform provisions concerning the approval of vehicles with regard to cyber security and cyber security management system" (ELI copy in the Official Journal of the EU; in force 2021-01-22; applies to category M, N and O vehicles equipped with at least one ECU; Annex 5 is the list of threats and corresponding mitigations, the mitigations numbered M)：https://data.europa.eu/eli/reg/2021/387/oj
- UN R156, "Uniform provisions concerning the approval of vehicles with regard to software update and software update management system" (ELI copy in the Official Journal of the EU; in force 2021-01-22; includes SUMS, RXSWIN and OTA definitions and software update requirements)：https://data.europa.eu/eli/reg/2021/388
- UNECE official document page, "UN Regulation No. 155 - Cyber security and cyber security management system" (download entry for the regulation text)：https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security
- UNECE official document page, "UN Regulation No. 156 - Software update and software update management system" (download entry for the regulation text)：https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update
- UK Vehicle Certification Agency (VCA), "Cyber Security and Software Updating" (EU application timetable: from 2022-07-06 for the type approval of new vehicle types and from 2024-07-07 for vehicles in production; both R155 and R156 are audit-style assessments)：https://www.vehicle-certification-agency.gov.uk/connected-and-automated-vehicles/cyber-security-and-software-updating/
- "Three mandatory national standards for intelligent connected vehicles officially released" (MIIT news reproduced by gov.cn, approved and released 2024-08-23, effective 2026-01-01; GB 44495-2024 covers cybersecurity management system requirements plus technical requirements for external connection security, communication security, software update security and data security, while GB 44496-2024 covers user notification, version-number reading, safety protection, preconditions, power assurance and failure handling)：https://www.gov.cn/lianbo/bumen/202409/content_6972669.htm
- ISO, standard page for "ISO/SAE 21434:2021 Road vehicles — Cybersecurity engineering" (first edition published 2021-08; covers the whole lifecycle of concept, development, production, operation, maintenance and decommissioning; specifies no concrete technical solution)：https://www.iso.org/standard/70918.html
- "The first ISO international standard in the field of automotive information security is officially released" (website of the Jilin Provincial Administration for Market Regulation, 2021-09-07; ISO/SAE 21434 was officially published on 2021-08-31, and the standard is described as process-oriented and as specifying no concrete technology or solution)：http://bzy.scjg.jl.gov.cn/wto/xwzx/gjzx/202109/t20210907_606578.html
- AUTOSAR, "Specification of Secure Onboard Communication Protocol" (R25-11; SecOC attaches authentication information (a message authentication code) and an optional freshness value to the I-PDU and verifies the authenticity and freshness of PDU communication, guarding against unauthorized tampering and replay; MAC truncation is supported to suit short frames)：https://www.autosar.org/fileadmin/standards/R25-11/FO/AUTOSAR_FO_PRS_SecOCProtocol.pdf
- ITU-T X.1381, "Security guidelines for Ethernet-based in-vehicle networks" (2023-03; SecOC uses symmetric-key message authentication codes with freshness values against replay and can be accelerated by an HSM; on the automotive Ethernet side there is additionally TLS 1.2 or above and IPsec; key storage and the role of the hardware security module)：https://www.itu.int/rec/dologin_pub.asp?lang=s&id=T-REC-X.1381-202303-I!!PDF-E&type=items
- CHARIN, "Implementation Guide to Plug & Charge" v1.2 (the ISO 15118 security mechanisms on the charging communication side: a TLS encrypted channel, certificate-based authentication and signatures, with a recommendation to use at least TLS 1.3)：https://www.charin.global/media/pages/technology/plug-charge/cd956082cc-1659354078/charin_implementation_guide_to_plug_and_charge_v1_2.pdf
