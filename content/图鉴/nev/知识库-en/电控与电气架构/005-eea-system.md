## 005. E/E Architecture

- id: `eea-system`
- 主题: `t6`

### 你可能会说

> How do the controls relate to the e-drive? And what is a domain controller?

### 是什么

Walk the "torque command" chain end to end: from the pedal request, through the vehicle controller and domain controllers, into the inverter inside the e-drive, and finally to the motor — that whole system is what this topic calls the controls and the E/E architecture.

### 详解

- This is a topic intro, not a technical entry: it only says what this section covers and where it stands.
- Current status (2026-10-02): all 12 entries in one batch are online; this topic is complete.

### 先知道

- None

### 别名

e-control、E/E architecture、electrical-electronic architecture

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view (top to bottom): the pedal request first reaches the vehicle controller and domain controllers, is dispatched to the inverter inside the e-drive, and the inverter turns DC into three-phase AC to drive the motor — this whole chain is the command chain of the E/E architecture."><defs><marker id="mk-eea-system-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-eea-system-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-eea-system-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-eea-system-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-eea-system-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-eea-system-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="105" y="30" width="190" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="49.55" text-anchor="middle" fill="var(--text-2)">Pedal request</text><line x1="200" y1="61" x2="200" y2="73" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="74" width="190" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="93.55" text-anchor="middle" fill="var(--on-brand)">VCU / domain ECU</text><line x1="200" y1="105" x2="200" y2="117" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="118" width="190" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="137.55" text-anchor="middle" fill="var(--brand)">Inverter</text><line x1="200" y1="149" x2="200" y2="161" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-eea-system-b)"/><rect x="105" y="162" width="190" height="30" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="181.55" text-anchor="middle" fill="var(--brand)">Drive motor</text></g></svg>
```

### 一句话

The E/E architecture is not a single box: it is the command chain from pedal request to motor torque.


### 演示注解


Figure note: Flow view — the pedal request travels down the control chain to motor torque.

The schematic draws only the backbone of the command chain: the pedal request reaches the vehicle controller, is dispatched through domain controllers to the inverter in the e-drive, and the inverter finally turns DC into three-phase AC to drive the motor. Power distribution, communication and diagnostics are the three supporting lines expanded in the main text; specific latency and cycle requirements follow the standards and basis given there.

### 正文分点

#### What this topic covers

12 entries online in one batch (wrapped up 2026-10-02): E/E architecture evolution → domain controllers → central computing & zonal architecture → CAN bus → automotive Ethernet → LIN & FlexRay → wiring harness & connectors → functional safety (ISO 26262) → automotive cybersecurity → torque request & arbitration → power distribution & circuit protection → diagnostics & OBD — first why the architecture had to change and by what logic (distributed → domain → central computing plus zonal); then how the car actually communicates (protocol classes plus the harness); next the two gates of functional safety and cybersecurity; then one torque request traced "from pedal to motor" and how power is split across every load; ending on how the car reports its own faults.

#### Key figures and standards this topic rests on

Every entry in this topic turns on three sets of figures; they are set out here first, and each entry expands the specifics.

- Voltage classes: passenger cars use a 12 V low-voltage system, while the high-voltage side comes in 400 V and 800 V platforms. The voltage class directly sets the insulation, creepage distance and protection requirements of high-voltage connectors and harness — high-voltage connectors follow GB/T 37133-2025 "High-voltage connectors for electric vehicles", and high-voltage distribution boxes follow QC/T 1174-2022 "High-voltage distribution boxes for electric vehicles".
- Communication classes: a classic CAN frame carries at most 8 bytes of data and CAN FD up to 64 bytes; the physical layer of high-speed CAN follows ISO 11898-2:2024 "CAN high-speed physical layer", and the diagnostic application layer ISO 14229-1 "Unified diagnostic services (UDS)". Once bandwidth demand exceeds these classes, the car moves to automotive Ethernet.
- Safety classes: functional safety is graded item by item with the ASIL levels (A, B, C, D; D is the strictest) of ISO 26262:2018 "Road vehicles — Functional safety"; whole-vehicle cybersecurity is constrained by GB 44495-2024 "Technical requirements for vehicle cybersecurity", and software updates by GB 44496-2024 "General technical requirements for vehicle software updates". Both standards state their applicable models and implementation milestones, so the standard text and the authority's notices govern.
- Latency classes: safety-related closed loops (torque, brake, steering) are usually designed around millisecond control periods, with communication periods often on the order of 10 ms, while cockpit and infotainment may be relaxed to the hundred-millisecond level. The closer a function sits to the actuator, the harder its real-time and determinism requirements, which is why CAN and local closed loops survive inside a domain.

#### Three reading threads

The twelve entries are not a flat list of facts; you can follow three threads. The first is "why it changes": see why the architecture must move from distributed to domain control and zonal control, and which set of costs each step swaps (see [[eea-evolution]]). The second is "how it connects": CAN, automotive Ethernet, LIN and FlexRay, harness and connectors answer who talks to whom in the car and over what wiring. The third is "how it is backed up": the two gates of functional safety and cybersecurity, plus torque request and arbitration, vehicle power distribution, diagnostics and OBD, answer who is responsible when something goes wrong, how it is found and how the system degrades. With these three threads in hand, a single entry no longer reads as "e-control means one box".

#### Common misjudgements and field criteria

The most common misjudgement in this topic is jumping from "one function does not work" straight to "that controller is broken". Faults in the control system usually surface first in the power supply and the communication link and only then show up as a failed function; checking in the reverse order swaps the wrong part. Three examples that can be checked on site:

- Multiple faults caused by low-voltage undervoltage: the symptom is several unrelated faults reported at once on a cold start or at a load peak, with functions failing intermittently and recovering after a restart. The criterion is that the fault codes cluster under U (communication class) or that many nodes drop offline at once, and that the 12 V battery dips below 9 V during the start; the action is to check battery health, ground points and fuses first, not to replace the domain controller or sensors. Prevention is to run power-transient and undervoltage-drop tests to standard, leaving headroom in the reset threshold of key controllers.
- Layered diagnosis of a bus failure: the symptom is a whole group of nodes on one bus losing contact together. The criterion is to measure the differential voltage between CAN_H and CAN_L and the termination resistance — two 120 Ω terminators in parallel should read about 60 Ω — and then tell a single break from a lost terminator; the action is to work from physical layer to protocol layer instead of flashing software first; prevention is to control branch length and terminator placement per ISO 11898-2:2024.
- HVIL (high-voltage interlock loop) open: the symptom is the high-voltage system refusing to power up with a high-voltage fault on the cluster, while the traction battery itself is fine. The criterion is a BMS or VCU fault code pointing at an open interlock loop, and continuity measurement of the loop locating a high-voltage connector not fully seated or a backed-out terminal; the action is to isolate the high-voltage system and inspect that connector's lock and terminals, not to take the pack apart first; prevention is connector selection and assembly process to the locking and fool-proofing requirements of GB/T 37133-2025.

### 接下来学什么

- [[eea-evolution]] —— the first entry of this topic: E/E architecture evolution, start here
- [[edrive-system]] —— an echo: the end assembly of the torque-command chain
- [[start-here]] —— the atlas overview: three tiers, nine topics, and current coverage
