## 140. Chip Supply Chain

- id: `chip-supply-chain`
- 主题: `t1`

### 你可能会说

> The 2021 chip shortage stopped whole car factories — could that happen again?

### 是什么
The chip supply chain is the long pipeline of "demand forecasting → capacity allocation → wafer fabrication → assembly and test → distribution", and automotive chips sit in it with a structural disadvantage: low capacity priority, long qualification cycles, near-impossible substitution. It exists because the car industry's "every chip must answer for its batch" collides with the semiconductor industry's "production follows orders" — the 2021 shortage (a documented industry event, driven by demand swings, capacity competition and panic double-ordering) was that mismatch in full eruption. That is why "can we buy it" and "can we switch to it" are two different questions.

### 别名
Chip supply pipeline、Semiconductor supply chain、Component supply management

### 正文分点
#### Principle
Automotive chips lose the capacity contest by nature: wafer fabs prioritize parts with higher unit prices and larger volumes; automotive parts are cheap per unit yet "production stops if they run out". With one-to-two-year qualification cycles, switching vendors mid-crisis is infeasible — when supply stalls, you cannot change and dare not change; you wait. The relief levers are mechanisms, not luck: long-term agreements with reserved capacity, multi-source qualification (two qualified suppliers per critical part), dual-package dual-fab risk spreading, and part-lifecycle monitoring.

Scheduling looks at three things: volume locked by long-term agreements, unit price and margin, and certainty of demand. A wafer fab is a heavy-asset business — a fab takes years from groundbreaking to volume production, and once capacity is booked it cannot be squeezed out short term. Automotive chips are weak on all three counts: hundreds to over a thousand chips per vehicle, extremely fragmented part numbers (industry framing, indicative), mostly mature nodes, and low unit prices — so ending up at the back of the queue is structural.

More counter-intuitive is the node mismatch: in a shortage, leading-edge nodes may not be tight at all — mature nodes are what run out, because automotive, industrial and power-management parts crowd onto 200 mm and mature 300 mm lines, and such lines have low returns on expansion with long equipment lead times. Demand also amplifies the swing: car makers run lean with thin chip inventories, so when expectations tighten they double-order to grab capacity and orders inflate at every tier (the bullwhip effect); fabs see inflated demand while expansion takes years — by the time capacity lands, demand may already have turned.

#### The five links and where they break
Every stage of the chain has its own capacity and its own clock: wafer fabrication is front-end, assembly and test is back-end, and the two are not the same pool; automotive chips must also leave a batch trail and stay locked to their qualification, so a change at any stage means re-verification. The chain has five links, each with its own cycle and failure mode: demand forecasting and orders (rolled monthly, coarser the further upstream you go) → capacity allocation (wafer starts allocated by contract and priority) → wafer fabrication (front-end, months) → assembly and test (back-end, weeks) → distribution to the line. Total lead time is not the sum of the stages: add queue time, which is longest and least controllable in a shortage.

The bottleneck moves. In a shortage the first thing to choke is often not the fab but assembly and test, substrates and lead frames; changing an assembly-and-test house means redoing package qualification. Conversely, a fab accident (fire, earthquake, power outage) can cut off one part worldwide overnight, and idle back-end capacity cannot help. So risk is read from "the slowest link" and "how many sites that link has"; automotive adds one more rule — channels must be traceable, so distributors cannot be swapped ad hoc (see [[traceability-mes]]).

#### Qualification lock-in and the cost of re-sourcing
Re-sourcing is not changing a part number, it is replacing a whole evidence pack: qualification (see [[aec-q100]]) takes one to two years, on top of board-level validation, vehicle-level validation and production trials. Even with pin compatibility, internal circuits and processes differ, so EMC, timing, power and failure modes must be retested, and drivers and safety mechanisms change with them. The cost of re-sourcing is measured in years — that is the root of "cannot switch, dare not switch".

Supply capability must therefore be built into design: at selection, ask about alternatives, lifetime, and which fab and which assembly-and-test house the part comes from (the design-in window belongs to [[chip-design-flow]]); once supply stops, all that is left is inventory and waiting. The volume phase has its own hard mechanism — the product change notification (PCN): any change in process, site, package or material must be announced in advance and re-assessed. Changing without notice is the automotive red line, and incoming inspection must be able to trace the batch (see [[incoming-quality]]).

#### What it does
Three practice lines: selection-stage supply risk assessment (lifetime, capacity concentration, alternative availability), qualification-stage multi-source layout (at least two qualified options for critical parts), and volume-stage inventory strategy (safety stock for criticals, rolling demand signals synchronized with the line). Car makers and Tier1s run change-notification mechanisms — any process or fab change must be announced early and re-verified.

One line is often missed: chain visibility — map the upstream of critical parts (which fab, which assembly-and-test site, which distributor) and set up a process for receiving change and end-of-life notices. Upstream you cannot see is upstream you do not manage.

#### Inventory and last-time-buy
Safety stock is sized for the worst case, not the normal case: weeks of coverage = on-hand inventory ÷ weekly consumption. In a shortage, lead times stretch from weeks to dozens of weeks, so stocking to normal lead time is no stocking at all. Tier inventory by part: stop-the-line parts with no alternative get long-term agreements and strategic stock; parts with alternatives that still need qualification get dual sources and medium stock; commodity parts buy from the market. Hoarding has its own costs: tied-up capital, storage and moisture-sensitivity requirements, and write-downs once demand falls.

More certain than a shortage is obsolescence: vehicle after-sales must be supported for over a decade (industry framing) while a chip's life is often shorter, so end-of-life (EOL) notices are guaranteed to arrive. Four steps: confirm the notice → size remaining demand (remaining vehicle volume × chips per vehicle + service parts + safety margin) → place a last-time-buy (LTB) to lock the quantity → qualify successors in parallel (pinout, electrical, software, qualification), and respin the board if necessary. Overbuying an LTB becomes excess; underbuying becomes a line stop.

#### Key metrics or failure modes
Three anchors: lead time (order to delivery — stretched to dozens of weeks during shortages, industry figures as of 2026), single-source share (how many critical parts have only one supplier), and response speed to end-of-life (EOL) notices. Typical failure scene: an MCU announces end-of-life, the successor is not pin-compatible, and the controller needs a PCB respin with requalification — "an ignored EOL notice" is the most common and most preventable supply incident.

Four more thermometers: on-time delivery (OTD), weeks of inventory coverage, supplier concentration (how much rides on a single fab, a single assembly-and-test site, a single country of origin), and excess-and-obsolete inventory ratio. Lead times stretching, allocations below orders, change and EOL notices thickening, distributor quotes drifting well above list — all say the chain is tightening.

#### The 2021 shortage, replayed
The 2021 chip shortage can be strung into one causal chain (qualitative retrospective): demand collapsed early in the pandemic, car makers cancelled orders, and fabs reallocated capacity to consumer electronics for home working; demand rebounded faster than expected, and when car makers re-ordered the capacity would not switch back; stretching lead times triggered panic double-ordering, and the gap was amplified by the signal; the result was spot-price spikes, de-contented vehicles and partly built cars waiting for chips.

Five lessons: upstream visibility, strategic stock on critical parts, long-term agreements with reserved capacity, multi-source at the design stage, and direct demand-signal collaboration. The counter-lesson matters as much: after the shortage the whole industry expanded, and when demand fell mature nodes swung into oversupply — the goal of supply management is not "never short" but keeping swings controllable.

#### When not to use it
Applying full dual-source and stock depth to every part wastes resources — tiered management (heavy investment on criticals, market supply for ordinary parts) is the sustainable pattern; risk effort should follow each part's criticality and substitutability.

Three misuses: treating hoarding as supply capability — it ties up capital, carries storage and obsolescence risk, and hides a single-source problem on the design side; treating the spot market as a long-term channel — automotive traceability and qualification do not allow it; starting multi-sourcing only after supply stops — qualification takes one to two years, too late. Supply is not a purchasing-department matter either: the risk is planted at selection.

#### Boundary
This card covers only the mechanics that get chips from forecast to a vehicle in service — chain stages, capacity allocation, qualification lock-in, multi-sourcing and inventory, EOL and the shortage retrospective. Qualification scope belongs to [[aec-q100]], design flow to [[chip-design-flow]], incoming quality to [[incoming-quality]], in-house silicon as a supply hedge to [[custom-asic]], batch traceability to [[traceability-mes]], failure physics to [[chip-failure-mechanisms]], and specific device families to [[automotive-mcu]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Supply chain pipeline: demand forecasting, capacity allocation, wafer fabrication, assembly and test, distribution; below, the three automotive disadvantages — low price means late scheduling, long qualification forbids source changes, substitution difficulty means waiting — and the mitigation boxes">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">A long chain and a mismatch</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="22" y="42" width="64" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="54" y="58" text-anchor="middle">forecast</text>
    <text font-size="12" x="54" y="72" text-anchor="middle">and orders</text>
    <rect x="98" y="42" width="64" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="130" y="58" text-anchor="middle">capacity</text>
    <text font-size="12" x="130" y="72" text-anchor="middle">allocation</text>
    <rect x="174" y="42" width="64" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="206" y="58" text-anchor="middle">wafer fab</text>
    <text font-size="12" x="206" y="72" text-anchor="middle">months</text>
    <rect x="250" y="42" width="64" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="282" y="58" text-anchor="middle">assembly</text>
    <text font-size="12" x="282" y="72" text-anchor="middle">and test</text>
    <rect x="326" y="42" width="52" height="36" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="352" y="58" text-anchor="middle">distrib.</text>
    <text font-size="12" x="352" y="72" text-anchor="middle">to line</text>
  </g>
  <path d="M 86 60 L 98 60 M 162 60 L 174 60 M 238 60 L 250 60 M 314 60 L 326 60" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="22" y="100" width="116" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
    <text font-size="12" x="80" y="118" text-anchor="middle">weak 1: low price</text>
    <text font-size="12" x="80" y="134" text-anchor="middle">scheduled late</text>
    <rect x="150" y="100" width="116" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
    <text font-size="12" x="208" y="104" text-anchor="middle">weak 2: long qualification</text>
    <text font-size="12" x="208" y="134" text-anchor="middle">no mid-crisis re-sourcing</text>
    <rect x="278" y="100" width="100" height="44" rx="5" fill="var(--bg-soft)" stroke="var(--border)" stroke-dasharray="4 3"/>
    <text font-size="12" x="324.1" y="118" text-anchor="middle">weak 3: hard to replace</text>
    <text font-size="12" x="328" y="134" text-anchor="middle">only wait</text>
  </g>
  <g font-size="10" fill="var(--text-2)">
    <rect x="46" y="164" width="92" height="40" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="92" y="182" text-anchor="middle">LTAs + multi-source</text>
    <text font-size="12" x="92" y="196" text-anchor="middle">dual package, dual fab</text>
    <rect x="154" y="164" width="92" height="40" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="204" y="182" text-anchor="middle">lifecycle watch</text>
    <text font-size="12" x="200" y="210" text-anchor="middle">fast EOL response</text>
    <rect x="262" y="164" width="92" height="40" rx="5" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="308" y="182" text-anchor="middle">tiered stock</text>
    <text font-size="12" x="308" y="196" text-anchor="middle">safety stock on criticals</text>
  </g>
</svg>
```

### 一句话
In the capacity contest, automotive chips are cheap, unchangeable and waitable — the 2021 shortage exposed exactly that structural mismatch.

### 使用场景
**什么时候用**
- Supply risk assessment at selection (lifetime, single-source share, lead time)
- Multi-source and inventory strategy for critical parts
- Handling EOL notices and successor-part verification
- Supply-risk tiering and alternative planning before a new model's BOM is frozen
- Allocation negotiation and capacity reservation during a shortage or long lead times
- Setting up product change notification (PCN) and batch-traceability processes

**什么时候不用**
- Uniform dual-source depth for every part — tiering is sustainable
- Spot-market purchases as a long-term plan — traceability and qualification forbid it
- Treating hoarding as supply capability — capital, storage and obsolescence risk bite back
- Starting successor qualification only after supply stops — one to two years is too late
- Leaving supply risk to purchasing alone — the risk is planted at selection

### 主线位置
当前: 5
标题: Chips from requirement to vehicle
说明: Supply is the last link — after the chip is in the car, its availability must be managed for a decade

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **The shortage event itself**：the 2021 shortage was one eruption of the mismatch; supply management is the standing mechanism — LTAs, multi-source and tiered stock will not abolish shortages, but they localize the damage.
- vs **Incoming quality**：the supply chain manages "does it arrive", incoming quality manages "is what arrived good" (see [[incoming-quality]]) — different controls entirely.
- vs **Spot market**：essentially unusable for automotive chips — batch traceability and qualification rules leave "authorized channels plus contracted capacity" as the only sustainable path.
- vs **Capacity reservation**：long-term agreements and reserved capacity buy scheduling priority, not inventory — they lower the odds of a shortage but cannot replace safety stock or multi-sourcing; a fab accident can still stop the line.

### 选择题
A critical MCU receives an end-of-life (EOL) notice; the successor is not fully pin-compatible. The soundest priority?
- A. Immediately hoard large quantities of the dying part
- B. Run last-time-buy stock sizing and successor-part verification in parallel
- C. Switch to the spot market for the same part
- D. Ignore the notice and keep scheduling
答案: B
解析: The standard EOL response is dual-track: lock existing stock via last-time-buy while verifying the successor in parallel. A buys time without solving the future and carries capital risk, C fails automotive traceability and qualification, D turns the notice into a stoppage.

### 接下来学什么
- [[chip-design-flow]] —— why design-in cycles run so long
- [[incoming-quality]] —— the quality gate once goods arrive
- [[custom-asic]] —— in-house silicon as a supply hedge
- [[aec-q100]] —— why the qualification cycle locks in re-sourcing speed
- [[traceability-mes]] —— how batch traceability constrains channels and inventory

### 来源
- Semiconductor supply chain industry report (as of 2026, name reference)
- Retrospective analyses of the 2021 automotive chip shortage (name reference)
