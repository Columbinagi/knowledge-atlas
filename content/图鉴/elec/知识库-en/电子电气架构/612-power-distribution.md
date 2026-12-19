## 612. Power Distribution

- id: `power-distribution`
- 主题: `t6`

### 你可能会说

> How does battery power "distribute" to over a hundred consumers, each protected?

### 是什么
Power distribution (the network delivering battery energy via distribution boxes, wires and protective devices — PDU, fuses, relays and smart distribution combined) is the supply line's execution layer. It exists because over a hundred consumers cannot each wire straight to the battery (harness and protection would explode); the distribution network gives "every branch a path, a protection, a switch", isolating faults to the smallest scope. In the vehicle E/E architecture it is the router plus fuse of electrical energy — the supply line drawn on an architecture diagram lands here as concrete fuses, wire gauges and switches.

### 别名
Power distribution system、PDU、Fuse box、Smart distribution、Distribution network

### 正文分点
#### Principle
Three tiers: main distribution (battery to zones/high-power consumers via fused trunk lines), zonal distribution (smart distribution inside zonal controllers — per-branch relays/MOS switches with software policy, see [[zonal-architecture]]), end consumption (local protection at the consumer). Protection philosophy: fuses (unrecoverable, thermal-action) handle shorts; relays/switches (controllable) handle on/off; smart distribution upgrades "protection" from passive fusing to "active management" (overload derating, fault isolation, load shedding).

Why three tiers rather than one big box: a centralized box would have to drag a hundred wires to the nose and the tail; longer runs raise resistance and copper mass together, so the wire burden grows with the vehicle. Pushing switching down into the zones shortens the wires and cuts both voltage drop and harness volume, at the price of an extra communication and control layer — zonal controllers must receive commands and report status, and distribution turns from hardware into hardware plus software, see [[architecture-evolution]].

Why protection is split this way: a fuse is a one-shot thermal device that uses I²t (the integral of current squared over time, a measure of how much heat it can absorb) to judge when it will blow — it needs no supply and cannot crash, but it never resets. Relays and switches can switch repeatedly and be driven by software, yet they need control power and logic, and they fail too (welded contacts, shorted MOS). The fuse backs up shorts, the controllable switch handles on/off and staged management — two layers in depth, not substitutes.

Current must return to the battery's negative terminal: at low voltage the body acts as the return conductor (grounding), and grounding points and contact resistance enter the drop budget, see [[grounding-design]]; HV distribution is a different safety class, see [[precharge-circuit]].

#### Why it is hard: three ledgers
Distribution design is hard because three ledgers pull against each other: the heat ledger (current capacity and temperature rise, where surviving a surge and tripping in time constrain each other), the drop ledger (long harness runs eat the usable voltage; the 12V end-of-line window is narrow — industry practice budgets it per the vehicle electrical specification, indicative; exceed it and lamps dim, cranking weakens, controllers reset), and the selection ledger (upper and lower device curves must satisfy "selectivity"; if the upstream trips fast while the downstream trips slow, the fault clears one level too high and one small fault blackens a whole group of loads). The three cannot each be optimal: thicker wire helps drop and heat at the cost of copper mass and cost; a bigger fuse helps heat at the cost of selectivity and short-circuit protection — distribution design is therefore a multi-objective compromise over the load list and duty profile, not a lookup-table exercise.

#### What is inside the PDU
Inside the main distribution box (PDU, Power Distribution Unit) there are three kinds of parts: busbars split the battery positive into branches, fuses are selected per branch current (bolted or square types for high current, blade types for low current), and relays switch high-power branches (fans, pumps, heaters). Zonal distribution's switches live on the zonal controller board — high-side drivers (HSD) or eFuse (a semiconductor resettable protection device) with current sensing, so each branch is independently switchable, current-limited and diagnosable. Serviceability is a design input too: fuses must be reachable and their ratings identifiable, otherwise a wrong replacement swaps away the protection capability.

#### Fuse selection: matching the curve
Selection takes three steps, not one multiplier. First derive the current profile: steady current, surge peak and duration, and the inductive kick at turn-off. Second pick the rating by derating: continuous current is generally kept to a fraction of the rating (industry practice about 70–80%, indicative, consult the device datasheet), and in-box high temperature derates it further. Third check both curves together: the surge's I²t must stay below the fuse's melting I²t, otherwise a normal start blows it; the short-circuit current must land in the region where the curve clears in time, otherwise a short does not trip and protection is lost. A fuse is a thermal-inertia device: surge ("high current, short time") and short ("extremely high current") differ in timing, so selecting on the rating alone loses at one end or the other. Type follows the load: fast-acting protects electronics; slow-blow or time-delay suits motors, lamps and capacitive loads. Anti-pattern: multiplying the rating by 1.5, or fitting a bigger fuse to cure false trips.

#### Voltage drop, wire gauge and heat
Wire gauge has two criteria: ampacity (temperature rise at continuous current) and voltage drop (total loop resistance times current); loop resistance adds the outbound and the return leg, and for high-current loads (fans, heaters) drop is the dominant issue. The drop budget is kept segment by segment: battery to main distribution, main distribution to zonal distribution, connector and terminal contact resistance, grounding return — each segment holds an allowance so the end consumer sees qualified voltage; contact resistance rises with ageing and must not be budgeted at new-part values. Heat is computed for the installation environment: engine bay and near-battery-pack areas run hot and derate ampacity, and several wires carrying current in one bundle derate it again.

#### Smart distribution and zoning
Smart distribution replaces "fuse plus relay" with "semiconductor switch plus current sensing plus software policy": each branch is programmable current limiting, resettable, diagnosable (open, short, over-temperature), and can do load shedding and sleep management; switches follow the zonal controllers (see [[zonal-architecture]], [[zonal-controller]]), commands travel over the bus, and per-branch control wires disappear. The price must be counted: semiconductor switches have conduction loss and heat (packaging see [[ee-packaging]]) and tolerate less surge and short-circuit stress than fuses; distribution logic is decided by software, and an error can black out a group of loads or the whole vehicle, so it needs its own functional-safety analysis ([[asil-functional-safety]]) and redundancy ([[fail-operational]], [[redundancy-architecture]]) — critical loads should not hang behind a single software switch. The production compromise is hybrid: keep fuses for high-current and safety branches, use smart switches for small loads.

#### What it does
Tiered supply for consumers (constant/ignition/switched power), minimal fault isolation (one short blows one fuse), load management (prioritized shedding at low voltage), sleep-supply management (see [[power-budget]]).

The engineering meaning of tiered supply: constant, ignition and switched power differ not only in switch state but in "must this survive a failure"; the energy allocation itself belongs to [[power-budget]]. Fault-isolation granularity depends on topology: one branch per output in the central box; zonal placement localizes more finely, but a failed zonal controller takes a group of loads with it, so its supply needs a backup path (see [[redundancy-architecture]]).

#### Key metrics or failure modes
Four anchors: fuse selection (rating and characteristic curve — must survive surges yet trip in time), drop budget (cumulative path drop, see [[power-budget]]), smart-distribution software reliability (distribution logic errors equal "whole-vehicle power-off risk" — it needs its own safety design), relay lifetime. Typical failure scene: mismatched fuse characteristics — "normal surges blow the fuse (false trips)" or "shorts do not blow it (lost protection)"; matching the characteristic curve to the load's is the selection core.

Expanded into failure modes: fuse false trips (characteristic mismatch), welded relay contacts (a load that should be off stays powered, and the vehicle may never go to sleep), overheated wires and terminals (undersized gauge or poor crimps), corroded ground points (contact resistance creeps up and is easily mistaken for an ageing battery), smart-distribution device and software failures (shorted MOS, policy conflicts). Metric side (order-of-magnitude, indicative): selectivity, drop margin, diagnostic coverage, quiescent current (tens of milliamps at most, per the vehicle specification), relay lifetime.

#### When not to use it
Very simple circuits (a few consumers) can be protected directly — distribution complexity grows with load scale; "smart distribution" software cost amortizes only at scale.

A single unit or a small prototype batch: an off-the-shelf fuse box plus a relay board is cheaper, since smart distribution's software and safety analysis are fixed costs that too few loads cannot amortize. Where failure recovery is not required and the load is a small auxiliary circuit: one fuse is enough. HV high-current loops (traction, fast charging, HV heaters) belong to HV distribution design, and low-voltage devices and rules do not transfer, see [[precharge-circuit]]. Safety-critical loads relying on software alone: not advised — keep a failure path independent of the software.

#### Boundaries and neighbours
This card covers only the low-voltage distribution "network and protection": the three-tier topology, fuse and semiconductor selection and failure, and the coupling of drop with wire gauge; HV power-up and precharge belong to [[precharge-circuit]], HV fault protection to [[power-fault-protection]], and the battery itself with in-pack HV loops to the nev atlas. The overall drop ledger lives in [[power-budget]], harness and connectors in [[wiring-harness]] and [[connector-technology]], grounding return in [[grounding-design]]; distribution software policy and zonal controllers in [[zonal-architecture]] and [[zonal-controller]], safety levels in [[asil-functional-safety]], fail-operational and redundancy in [[fail-operational]] and [[redundancy-architecture]], and PDU packaging and heat in [[ee-packaging]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three-tier distribution: battery through main distribution (fused trunks) to zonal smart distribution (switches plus policy) to end consumers with local protection; fuse-curve matching and smart-distribution safety design annotated">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Distribution: every branch has path, protection, switch</text>
  <rect x="20" y="90" width="60" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="50" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">battery</text>
  <text x="50" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">source</text>
  <rect x="104" y="90" width="76" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="142" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">main dist.</text>
  <text x="142" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">fused trunks</text>
  <rect x="204" y="90" width="76" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="242" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">zonal dist.</text>
  <text x="242" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">smart switches</text>
  <rect x="304" y="90" width="72" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="340" y="108" font-size="12" fill="var(--text-2)" text-anchor="middle">end consumers</text>
  <text x="340" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">local protection</text>
  <line x1="80" y1="112" x2="104" y2="112" stroke="var(--gray-4)"/>
  <line x1="180" y1="112" x2="204" y2="112" stroke="var(--gray-4)"/>
  <line x1="280" y1="112" x2="304" y2="112" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="164" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="119" y="181" text-anchor="middle">fuse: survive surge + trip in time</text>
    <rect x="214" y="164" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="274.6" y="167" text-anchor="middle">smart dist.: isolate to smallest scope</text>
  </g>
  <text x="244.2" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">distribution logic errors = vehicle power-off risk → its own safety design</text>
</svg>
```

### 一句话
Power distribution's "main—zonal—end" three tiers give every branch a path, protection and switch — fuse selection is curve-matching art, and smart distribution needs its own safety design.

### 使用场景
**什么时候用**
- Vehicle distribution-network architecture design
- Fuse/relay selection and protection matching reviews
- Functional-safety analysis of smart (zonal) distribution
- Combined drop and wire-gauge accounting
- Distribution branch table and load-list reviews

**什么时候不用**
- Minimal small-load circuits — direct protection suffices
- HV-side distribution — a different safety class entirely
- Pure signal and communication links — see [[signal-integrity]] and [[network-topology-design]]
- Cell management and balancing — the battery topic

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: Distribution is hardware landing's supply execution layer

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Distribution versus BMS**：the BMS manages the battery itself (nev territory); distribution manages "how battery power spreads" — inside versus outside the battery.
- vs **Fuse versus relay**：fuses are "unrecoverable passive protection"; relays are "controllable active switches" — protection versus control.
- vs **Smart versus plain distribution**：smart distribution escalates "overload" from fusing to "software-decided shedding/degradation" — capability upgrade with software-safety responsibility upgrade.
- vs **Power distribution versus harness design**：distribution decides "which branch, what fuse, how much drop", the harness decides "which route, what wire and connector" — the handover between strategy and physical implementation.

### 选择题
One branch "blows its fuse on normal start surge"; a larger fuse then "fails to trip on short". The soundest judgment?
- A. Bad fuse quality — keep swapping
- B. Fuse characteristic mismatched to the load — re-select by surge curve and short-circuit current (characteristic matching)
- C. The load should be removed
- D. Abnormal battery voltage
答案: B
解析: "Cannot survive surge + no trip on short" failing both ways points at characteristic-curve mismatch — the fuse's I²t curve must match the load's surge/short behavior; blindly upsizing walks further in the wrong direction.

### 接下来学什么
- [[power-budget]] —— the drop ledger of the distribution network
- [[zonal-architecture]] —— the architectural background of smart distribution
- [[precharge-circuit]] —— the HV side's power-up protection

### 来源
- Vehicle distribution system textbook (name reference)
- Smart distribution architecture white paper (name reference)
