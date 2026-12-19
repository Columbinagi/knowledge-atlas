## 616. Power Budget

- id: `power-budget`
- 主题: `t6`

### 你可能会说

> Flat battery after one week parked, voltage sagging with the AC — how are these accounts kept?

### 是什么
The power budget (the vehicle's electrical ledger in three books: running power, sleep power, voltage drop) is supply design's "chief accountant". It exists because the battery's supply capability is finite (capacity and instantaneous power), and a hundred consumers' "demands" must be booked and audited; an unbalanced budget ends in drained batteries or voltage collapse. Its output is a ledger that can be allocated, accepted and traced — each module's current and power allowance, each scene's voltage promise, each path segment's drop allowance; and the budget is not a number computed once, but a living contract that moves with configuration and scene.

### 别名
Power budgeting、Electrical load management、Power ledger、Voltage-drop budget、Power budget、Electrical load calculation

### 正文分点
#### Principle
Three books: the running book (generator/DC-DC capability versus full-vehicle load — peak scenes like "AC + lights + assist all on"), the sleep book (total quiescent current versus battery capacity — deciding parked days, see [[low-power-design]]), the drop book (cumulative path drop from battery to the farthest consumer — the end device's minimum operating voltage). The management tool: load-priority strategy (prioritized shedding at low voltage, see [[power-distribution]]).

The three books share a root but not a currency: the running book works in power (W), the sleep book in energy (Ah), the drop book in a voltage window (V). The shared root is one fact of current times resistance — heat goes as I²R, loss as I×R, and the sleep book's milliamps accumulate into amp-hours. Different currencies mean the books cannot be merged: unifying on energy throws away the voltage window (enough energy, yet excessive drop at the far end and the device still fails), while unifying on power throws away time (parked days can only be computed as current multiplied by days). Kept apart, each book gets its own auditable metric.

#### Running book: source capability versus load peak
The running book is computed scene by scene, not by adding up nameplate power: first define the harshest "all at once" scene (winter night with rain or snow — headlights, wipers, defrost, seat heating and steering assist together), then convert each load into that scene's equivalent peak with a simultaneity factor. The factor must rest on duty data (industry practice, indicative); a guessed coefficient is a gamble. Size the source for the worst case: a conventional vehicle's alternator is weakest at idle, while an EV's DC-DC draws from the HV battery and is likewise capability-limited at low SOC or low temperature (see [[dc-dc-converter]]). Worse still is voltage collapse: when load exceeds source capability the bus sags, and constant-power loads draw more current at lower voltage (P=U×I), positive feedback until undervoltage reset — the load-shedding strategy (see [[power-distribution]]) is the knife that cuts the loop, and the running book's margin is the time reserved for that cut.

#### Sleep book: quiescent current and parked days
The sleep book's arithmetic is plain: whole-vehicle quiescent current × parked days ≤ usable battery capacity × (1 − margin). The hard part is the left side — not one chip's sleep current but the sum of dozens of modules, dozens of always-on branches, cell self-discharge and wake activity. Working back from capacity: a 60 Ah battery allowed to use half of it and promise 30 parked days caps average current at roughly 42 mA (calculated value); after self-discharge and aging margin the share handed to modules is lower still — this is where milliamp-level targets come from (indicative; battery type and temperature differ, so the numbers cannot be copied directly).

Two hands tighten the budget at once: cold shrinks usable capacity and raises internal resistance, while heat raises leakage in semiconductors and capacitors — hence verification at both ends, capacity at the cold end and current at the hot end. Wake activity must be folded into an average current as well: remote wake, anti-theft listening and charge-pile communication count by event, and one tens-of-seconds power-up initialization can wipe out hours of sleep; connectivity and sentry-mode features are the most common overrun and must go through a budget change (per-entry method in [[low-power-design]]).

#### Drop book: voltage budget from battery to the far end
The drop book is segmented along the path: battery internal resistance, main distribution and fuses, the outgoing wire run, connectors and terminals, the end module, and the ground return — each segment keeps an allowance, and together they must not eat the end device's voltage window. A worked example (calculated value): a 1.0 mm² copper run with a 10 m loop measures about 0.17 Ω at 20°C, so 10 A drops about 1.7 V — already more than a seventh of a 12V system, which is why high-current loads sit close to distribution or get thicker wire. Budget at hot and end-of-life values: copper resistance rises with temperature (about 0.4%/°C, calculation approximation), and contact resistance rises with oxidation and mating cycles; the criterion is that under the worst case the far end still sits above the device's undervoltage-reset threshold (common-impedance coupling on the return belongs to [[grounding-design]]).

#### How the budget is compiled and accepted
Compilation works backwards: fix the product promise and duty cases (parked days, cold-crank temperature, feature level), check source and battery capability (capacity, internal resistance, DC-DC or alternator curves, with cold and aging derating), split into three books with margin, and finally turn each entry into an acceptance item. The last step is the one most often skipped — a budget that stops at spreadsheet numbers degrades verification into "park it overnight and see". Every allowance should state its measurement conditions (temperature, voltage, settling time, network state), limits (typical and maximum) and method. The budget is a contract: modules design to their allowance and the vehicle is accepted against the same number, with changes requested; the margin items (aging, temperature, manufacturing spread, configuration variance) come from the mission profile and life model (see [[mission-profile]], [[derating-design]]), not from a thumb-sucked percentage.

#### What it does
Parked-days promises (the sleep book back-derives each module's current target), peak-scene availability (the running book plans load priorities), end-device supply quality (the drop book constrains wire gauge and paths, see [[wiring-harness]]).

It is also the input to selection decisions: how large the battery and DC-DC must be (running-book peak), how thick the wire and which route (drop book), whether a new feature can be added (remaining budget) — a clear budget table gives those decisions their evidence.

#### Key metrics or failure modes
Four anchors: whole-vehicle quiescent current (the sleep book's total — the sum of milliamp discipline), peak power balance (the instantaneous gap between generation and load), minimum end voltage (the farthest device's voltage under the worst case), load-priority strategy (the shedding order design). Typical failure scene: sleep book overrun — "flat after one week parked"; per-module current-clamp localization (see [[low-power-design]]), then back to budget allocation discipline.

All four anchors can become measurable: quiescent current splits into a steady-state value and a settling time (a module waits for network silence plus timeout before reaching its lowest power — minutes to tens of minutes, indicative); peak power balance checks whether bus voltage and source current enter current limiting at the scene peak; minimum end voltage examines the farthest node's waveform during cold crank with all loads on; the priority strategy checks whether shedding order matches the functional-safety ranks. Failures are rarely single points — they travel between books: for a drain, check the sleep book first; for collapse, the running book; for resets, the drop book. Assign the account first, then localize; do not start by replacing the battery.

#### When not to use it
Budgets are not "the tighter the better" — over-tight budgets strangle feature configuration; the balance point is set jointly by product definition (trim level) and battery capability, an input to product decisions rather than a pure technical number.

There are also settings where it is the wrong tool: a single module's sleep-current hunt — the budget gives an allowance, not a culprit, and localization belongs to [[low-power-design]]; fuses and distribution topology belong to [[power-distribution]]; HV circuit power and precharge have a different safety class (see [[hv-safety-discharge]], [[precharge-circuit]]); transient and EMC voltage spikes follow the test profile of [[automotive-transients]]. The budget keeps steady-state and quasi-steady accounts; it cannot hold every transient waveform.

#### Boundary and neighbouring content
This card covers only the whole-vehicle three books — how they are compiled, allocated and accepted — and the way they pull at each other. Physical specifications of harness and connectors belong to [[wiring-harness]], [[connector-technology]]; the ground return to [[grounding-design]]; the DC-DC capability curve to [[dc-dc-converter]]; transients and EMC to [[automotive-transients]], [[emc-overview]]; functional-safety and fail-operational supply requirements to [[asil-functional-safety]], [[fail-operational]]. Battery chemistry and vehicle-level energy management belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three books: running (generation versus peak load), sleep (quiescent current versus parked days), drop (path drop versus end minimum voltage), with load-priority shedding as the regulating tool">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Power budget: the vehicle's three ledgers</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="50" width="110" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="81" y="68" text-anchor="middle">① running book</text>
    <text font-size="12" x="81" y="84" text-anchor="middle">generation vs load</text>
    <text font-size="12" x="81" y="98" text-anchor="middle">peak balance</text>
    <rect x="146" y="50" width="110" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="201" y="68" text-anchor="middle">② sleep book</text>
    <text font-size="12" x="201" y="84" text-anchor="middle">quiescent total</text>
    <text font-size="12" x="201" y="98" text-anchor="middle">parked-days promise</text>
    <rect x="266" y="50" width="110" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="321" y="68" text-anchor="middle">③ drop book</text>
    <text font-size="12" x="321" y="84" text-anchor="middle">path drops summed</text>
    <text font-size="12" x="329" y="98" text-anchor="middle">end minimum voltage</text>
  </g>
  <rect x="80" y="126" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="142" font-size="12" fill="var(--text-2)" text-anchor="middle">regulating tool: load-priority shedding at low voltage</text>
  <text x="200" y="156" font-size="12" fill="var(--text-2)" text-anchor="middle">critical &gt; comfort &gt; entertainment</text>
  <text x="211.2" y="186" font-size="12" fill="var(--text-2)" text-anchor="middle">unbalanced budgets end in drained batteries and voltage collapse</text>
  <text x="200" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">the balance point = product definition × battery capability</text>
</svg>
```

### 一句话
The power budget keeps "running, sleep, drop" three books — parked drains and voltage collapse are both ledger failures; the balance point is product definition conspiring with battery capability.

### 使用场景
**什么时候用**
- Compiling and allocating a new platform's electrical budget
- Ledger audits for "parked drain" and "voltage sag" issues
- Designing load priorities and shedding strategies
- Budget-change reviews before adding features (connectivity, sentry mode)
- Sizing the battery and the DC-DC (or alternator)
- Supply-margin checks under extreme temperatures

**什么时候不用**
- Single-module sleep-current hunts — that is [[low-power-design]]'s method
- Treating the budget as purely technical — it couples product definition
- Fuse and distribution-topology selection — that is [[power-distribution]]
- HV circuit power and precharge — a different safety class (see [[hv-safety-discharge]], [[precharge-circuit]])
- Transient and EMC voltage spikes — that is [[automotive-transients]]

### 主线位置
当前: 3
标题: Vehicle architecture chain: function to vehicle
说明: The power budget is hardware landing's chief accountant

1. Function needs —— vehicle functions and compute demand
2. Architecture definition —— topology, zonation, segments
3. Hardware landing —— harness, power, placement
4. Communication signals —— gateway, matrix, signal integrity
5. Evolution assurance —— redundancy, fail-operational, SDV

### 容易混淆
- vs **Budget versus low-power design**：the budget is "totals and allocation" (architecture layer); low-power design is "per-module saving methods" (node layer, see [[low-power-design]]) — ledger versus entries.
- vs **Voltage drop versus power**：drop is "voltage lost on the path" (I×R); power is "energy consumed" (I²R) — same root, different books.
- vs **Shedding versus fault**：shedding is "planned power-off" (a protection strategy); fault is "unplanned loss" — utterly different user perception.
- vs **Budget versus capacity sizing**：the budget gives the "how big" criterion (running-book peak, sleep-book energy); capacity sizing turns it into concrete battery and DC-DC specs — ledger versus purchase.

### 选择题
A vehicle "drains flat after two weeks parked"; the sleep book shows total quiescent current doubled. The systematic remedy?
- A. Fit a bigger battery
- B. Locate over-budget modules (current-clamp disconnection method) and cut back per the budget discipline — quiescent current is the sum of milliamp discipline
- C. Shorten the parked-days promise
- D. Raise alternator power
答案: B
解析: The sleep book's cure is "locate the over-budget modules and cut them to spec" — back to milliamp discipline; a bigger battery (A) masks the imbalance, and the alternator (D) is irrelevant to parking.

### 接下来学什么
- [[low-power-design]] —— the sleep book's per-entry method
- [[power-distribution]] —— the shedding strategy's executor
- [[wiring-harness]] —— the drop book's physical variables
- [[grounding-design]] —— the drop book's return half
- [[dc-dc-converter]] —— where the running book's capability comes from

### 来源
- Vehicle electrical load management specification (name reference)
- Quiescent-current budgeting industry practice (name reference)
