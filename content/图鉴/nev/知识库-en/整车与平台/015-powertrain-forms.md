## 015. Powertrain Types

- id: `powertrain-forms`
- 分类: `c7`

### 你可能会说

> How do BEV, plug-in hybrid and extended-range actually differ? Why are some engine-equipped cars "new energy vehicles" and others only "energy-saving cars"?

### 是什么

A powertrain type is which on-board energy sources a car uses and along what path the energy reaches the wheels. Under the current classification there are four: pure electric (BEV), plug-in hybrid (PHEV), extended-range (EREV) and non-plug-in hybrid (HEV) — the difference is not "whether it has an engine", but whether the battery can be charged from the grid and whether the engine can drive the wheels directly.

### 详解

- Two questions sort the four types in one pass: can the battery be charged externally (this separates the HEV from the other three), and can the engine's mechanical power reach the wheels directly (this separates the plug-in hybrid from the extended-range).
- The academic classification and the policy classification are two different ledgers. Under GB/T 19596—2017 "Terminology of electric vehicles", the extended-range EV is listed under hybrid electric vehicles, which is why the industry often says "an EREV is a series plug-in hybrid"; under the National Bureau of Statistics' counting rules, EREV and PHEV together fall under "plug-in hybrid electric vehicles (including extended-range)" and both count as new energy vehicles — the HEV counts as neither.
- There is no ranking of "which type is more advanced" among the four — only a trade-off about where the engine sits: driving the wheels directly, generating electricity only, or both. Where it sits decides how many energy conversions the energy must pass through, and that is the root of why the four types behave differently at high speed and when the battery runs low.

### 先知道

- Three-Electric Overview（见 [[three-electric]]）
- Electric Drive System（见 [[edrive-system]]）
- Vehicle Composition（见 [[vehicle-systems]]）
- Battery and fuel are two different on-board energy sources

### 别名

BEV、PHEV、EREV、HEV、plug-in hybrid、extended-range EV、non-plug-in hybrid

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the lower chain runs from the battery through the drive motor to the wheels; the engine above has two routes — a solid line driving the wheels directly for a PHEV, and a dashed line feeding a generator that charges the battery, which then drives the motor, for an EREV."><defs><marker id="mk-powertrain-forms-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-powertrain-forms-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-powertrain-forms-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-powertrain-forms-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-powertrain-forms-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-powertrain-forms-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="132" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="73" y="154.55" text-anchor="middle" fill="var(--text-2)">Battery</text><line x1="116" y1="150" x2="156" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-b)"/><rect x="158" y="132" width="86" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="201" y="154.55" text-anchor="middle" fill="var(--text-2)">E-motor</text><line x1="244" y1="150" x2="314" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-b)"/><circle cx="338" cy="150" r="22" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="338" y="155" font-size="12" text-anchor="middle" fill="var(--text-2)">Wheels</text><rect x="30" y="40" width="86" height="36" rx="6" fill="var(--bg-hover)" stroke="var(--border)" stroke-width="1.6"/><text x="73" y="62.55" text-anchor="middle" fill="var(--text-2)">Engine</text><line x1="116" y1="58" x2="156" y2="58" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-o)"/><rect x="158" y="40" width="86" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--text-3)" stroke-width="1.6"/><text x="201" y="62.55" text-anchor="middle" fill="var(--text-2)">Generator</text><text x="137" y="34" font-size="12" text-anchor="middle" fill="var(--orange)">Generate</text><line x1="73" y1="40" x2="73" y2="24" stroke="var(--orange)" stroke-width="1.6"/><line x1="73" y1="24" x2="320" y2="24" stroke="var(--orange)" stroke-width="1.6"/><line x1="320" y1="24" x2="320" y2="128" stroke="var(--orange)" stroke-width="1.6"/><line x1="320" y1="128" x2="330" y2="136" stroke="var(--orange)" stroke-width="1.6" marker-end="url(#mk-powertrain-forms-o)"/><text x="196" y="16" font-size="12" text-anchor="middle" fill="var(--orange)">Direct</text><line x1="201" y1="76" x2="201" y2="88" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="73" y1="88" x2="201" y2="88" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="73" y1="88" x2="73" y2="130" stroke="var(--brand)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-powertrain-forms-b)"/></g></svg>
```

### 一句话

The four powertrain types compress into two questions: can the battery be plugged in and charged, and can the engine push the wheels directly — different answers, different type.

### 演示注解


Figure note: Flow view — the engine either drives the wheels directly (PHEV) or only generates (EREV).

The diagram shows only the three grid-chargeable types (BEV, PHEV, EREV); the HEV cannot plug in and carries a small battery whose electricity comes only from engine generation and braking recovery, so it is not drawn. "Direct drive" here means the engine's mechanical power reaches the wheels without a generation step; arrows indicate energy flow direction only, not power magnitude.

A BEV has no engine and uses only the lower battery–motor–wheels chain; a PHEV can use both engine routes; an EREV uses only the generating route. Arrows show energy flow only, not power levels.

### 主线位置

当前: 2

标题: Where this term sits in the "Vehicle & Platform" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Vehicle Composition —— what big systems a car breaks into
2. Powertrain Types —— how BEV, PHEV and EREV differ
3. Platform & Chassis —— one base, many models
4. Segments & Attributes —— size classes, drag and mass
5. Development Process —— from kickoff to mass production
6. Body & Manufacturing —— body structure to giga casting
7. Vehicle Safety —— safety framework to crash testing

### 正文分点

#### Two boundaries: can it plug in, and can the engine drive the wheels

Put the four types side by side and judging them takes two questions. First, can the on-board battery be charged from the grid: yes for BEV, PHEV and EREV; no for the HEV, whose electricity comes only from engine generation and braking recovery. Second, can the engine's mechanical power reach the wheels directly: a BEV has no engine; a PHEV's engine can either drive the wheels directly or only generate; an EREV's engine only spins a generator — the wheels are always driven by the motor, which is why it is called "series". Different answers to the two questions give the different types.

Two even shorter probes follow: who pushes the wheels — on a BEV and an EREV it is always the motor, on a PHEV it can be something else; where the electricity comes from — a BEV takes it only from the grid, a PHEV and an EREV from grid plus fuel, an HEV only from fuel and braking recovery.

#### Classification: how the standard sorts them, how policy counts them

Keep the academic classification and the policy classification apart. Under GB/T 19596—2017 "Terminology of electric vehicles", electric vehicles split into pure electric, hybrid and fuel-cell; hybrids are further divided by structure into series, parallel and power-split, and by external charging ability into chargeable and non-chargeable, with the extended-range EV listed separately. Under the National Bureau of Statistics' counting rules, new energy vehicles include only battery electric vehicles, plug-in hybrid electric vehicles (including extended-range) and fuel-cell vehicles. The HEV is absent from the counting rules, and in the "Parallel Management Measures for average fuel consumption and NEV credits of passenger car enterprises" it is classified as a "conventional energy passenger car". So what a car is called in the standard and whether it counts in the statistics depend on which rulebook you are reading — the two must not be mixed.

#### Why they diverge: every extra conversion loses a little more

The four types differ ultimately in how many conversions the energy passes through, and that is the technical root of the industry's route divergence. The BEV path is the shortest: the battery's electricity drives the motor directly. In an EREV the fuel goes through "chemical → mechanical → electrical → mechanical" conversions, and the engine's electricity must be rectified and then inverted to three-phase AC before it reaches the motor; a PHEV keeps an extra mechanical path where the engine drives the wheels directly, so at highway cruise it can skip a loop. Per China Automotive News (2026-07-17, data from the CPCA), in the first half of 2026 BEVs took 63.1% of domestic NEV passenger-car wholesale, plug-in hybrids wholesaled 1.997 million and extended-range 504 thousand — with EREV the only type falling in both wholesale and retail. These numbers describe market structure, shaped by policy, cost and more — they cannot rank the four types by "advancement"; but the length of the energy path is the underlying clue to why they diverge in efficiency and operating conditions — every extra conversion loses a little more.

### 使用场景

**什么时候用**

- To identify a car's powertrain type, ask two questions first: can it plug in, and can the engine drive directly

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Can it charge externally</span><span class="mk-tag blue">splits HEV from the rest</span></div><div class="mk-row between"><span>Can the engine drive wheels</span><span class="mk-tag orange">splits PHEV from EREV</span></div></div>
```

- When reading sales or penetration figures, confirm the counting rules first: HEV included or not, where EREV goes

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>BEV + PHEV + EREV + FCEV</span><span class="mk-tag blue">counted as NEV</span></div><div class="mk-row between"><span>HEV</span><span class="mk-tag gray">not counted as NEV</span></div></div>
```

**什么时候不用**

- Don't judge "new energy or not" by whether it has an engine: an HEV has one and doesn't count, an EREV only generates and does count

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>HEV: engine, no plug</span><span class="mk-tag red">not an NEV</span></div><div class="mk-row between"><span>EREV: engine generates, has plug</span><span class="mk-tag orange">an NEV</span></div></div>
```

- Don't rank the four types by "which saves more fuel" in one sentence: the answer flips with driving conditions and rules

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Highway · low battery</span><span class="mk-tag gray">direct-drive PHEV wins</span></div><div class="mk-row between"><span>City · full battery</span><span class="mk-tag gray">BEV & EREV win</span></div></div>
```

### 容易混淆

- vs **EREV vs PHEV**：both can charge externally; the only difference is whether the engine connects to the wheels — an EREV's engine never drives the wheels in any condition, it only generates; a PHEV's engine can drive directly or generate. Academically both are hybrids, and the industry often says "an EREV is a series plug-in hybrid". Because the PHEV keeps a mechanical path, its high-speed efficiency is usually better, at the cost of a more complex structure and higher cost.
- vs **HEV vs PHEV**：both carry an engine and a motor; the hardest difference is whether the battery charges from the grid. A PHEV has a charge port and longer electric range, and counts as a new energy vehicle; an HEV has no charge port, its electricity comes only from the engine and braking recovery, and it does not count as an NEV in statistics or policy. This is only about plates and policy treatment — details vary by region and period, not covered here.
- vs **Series / parallel / power-split**：this is a different split by hybrid structure, crossing the one by "can it charge externally" — a PHEV can be parallel or power-split, while an EREV is always series. So "an EREV belongs to series hybrids" describes structure, not the type name.

### 选择题

A car can refuel and can also plug in to charge, but its engine only spins a generator in every condition and never drives the wheels. By this entry's rules, which type is it?

- A. HEV, non-plug-in hybrid
- B. EREV, extended-range
- C. PHEV, plug-in hybrid (parallel)

答案: B

解析: It can plug in, which rules out the HEV; the engine never drives the wheels and the wheels are always motor-driven, which means a series structure — an EREV. A PHEV's engine can drive the wheels directly; that is the hardest difference from an EREV. Note the counting rule: in the statistics, an EREV still falls under "plug-in hybrid electric vehicles (including extended-range)" and counts as an NEV together with the PHEV.

### 告诉 AI

When explaining BEV, PHEV, EREV and non-plug-in hybrid, separate them with the two criteria: whether the battery can charge externally, and whether the engine can drive the wheels directly. For any share, sales or fuel-consumption comparison, state the counting rules (wholesale or retail, EREV and exports included or not), driving conditions and time; write "not disclosed" when no authoritative figure exists instead of an industry average, and never carry one rulebook's conclusion over to another.

### 接下来学什么

- [[car-platform]] —— next stop: the vehicle platform, how one base spawns several models
- [[vehicle-segments]] —— same topic, size classes: what separates A-, B- and C-segment cars

### 来源

- Interpretation of vehicle classification in GB/T 19596—2017 "Terminology of electric vehicles" (China Automotive Standardization Research Institute, standard text)：https://www.catarc.ac.cn/mobile/detail/d8cd0d20226b461da4d29fbf3ea19f90
- NEV statistical scope explanation (National Bureau of Statistics "consultation & disclosure" reply, 2024-03-12: BEV, PHEV including extended-range, and FCEV)：https://www.stats.gov.cn/hd/lyzx/zxgk/202405/t20240524_1954063.html
- "Decision on amending the Parallel Management Measures for average fuel consumption and NEV credits of passenger car enterprises" (MIIT and four other ministries, 2020-06-15; non-plug-in hybrids are conventional energy passenger cars)：http://www.caam.org.cn/chn/9/cate_93/con_5230801.html
- H1 2026 BEV / PHEV / EREV wholesale volumes and shares (China Automotive News, 2026-07-17; data from the CPCA)：http://auto.cnr.cn/2015xc/20260717/t20260717_527714369.shtml
- EREV monthly share and year-on-year change (CNR reprint of National Business Daily, 2026-06-12; data from the CPCA)：http://auto.cnr.cn/2015xc/20260612/t20260612_527657306.shtml
