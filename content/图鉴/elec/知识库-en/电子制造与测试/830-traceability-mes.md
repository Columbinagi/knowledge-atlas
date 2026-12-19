## 830. Traceability & MES

- id: `traceability-mes`
- 主题: `t8`

### 你可能会说

> When a field problem goes batch-wide, how do we quickly learn "which lots are affected, how many to recall"?

### 是什么
Traceability and the manufacturing execution system (MES: digitally recording every board's material lots, process parameters, test results and timestamps at each station, forming a "one board's life" data chain that supports backward attribution and forward recall scoping) is the data foundation of the quality loop. It exists because without a data chain, batch scoping runs on "roughly right" (over-recalling and under-recalling both cost money); with it, you can "scope precisely and touch only what must be touched". Traceability is not about recording a few more entries; it is about clasping people, machine, material, method and time onto each board into one queryable chain — its value lies not in data volume but in one key pulling up every related record.

### 别名
MES system、Production traceability、Lot traceability、Manufacturing data management、Production history (shop-floor usage)

### 正文分点
#### Principle
The data chain's three layers: binding (each board carries a unique serial number — bound in real time at each station to the work order, material lots and equipment parameters; scanning is the binding gesture) → recording (station data lands automatically: test results, process parameters, operator, timestamp — the less manual entry the more credible) → traceability (two directions: backward "which lots fed this board, which stations it crossed" — attribution; forward "which boards carry this lot" — recall scoping). Key disciplines: lot-information completeness (one unrecorded material change breaks a link), data immutability (the quality-evidence chain), and continuity to the vehicle VIN (board serial numbers finally hang on the vehicle VIN — the last hop of service traceability).

Of the three layers, only binding is an active act; the other two are its consequences: reels carry barcodes, equipment has IDs, systems have clocks — all that is missing is putting it onto this board. So "real time" is the second threshold: binding must happen at the station as the action occurs, and the farther a back-entry sits from the action, the more misalignment it breeds. Bidirectional tracing rests on two indexes over the same records: backward "serial → record → lot", forward "lot → record → serial".

#### Data model: four subjects
The traceability database really has only four subjects: the work order (how many boards, which version), the board (a unique serial), the material lot (the reel or box lot number), and the station record (which board, at what moment, on which machine, by whom, doing what, with what result). Traceability is the ability to record the many-to-many relations among them: one board to many records, one record to one lot, one lot to many boards.

One easily missed detail: a station record is more than a test result — soldering parameters, program versions, operator and machine ID are equally evidence of what this board went through; trace a failure back, and what you often find is a drifting oven profile that day.

#### Tracing depth: lot-level, board-level, parameter-level
Depth comes in three grades: lot level records only "which lots this batch of boards used", enough to roughly ask which lots reached which batches, cheap and adequate for non-safety parts; board level gives each board a unique serial bound to station records, answering which lots fed this board and which stations it crossed — the mainline for automotive safety parts; parameter level adds process parameters and machine IDs to every record, attributing a failure to a machine and a shift.

Deeper is not better, it is pricier: identification (marking, labeling, reading) and capture (station interfaces, data upkeep) both cost money. So grade by failure consequence: safety parts get board level or even parameter level, ordinary structural parts and consumables lot level; a blanket deepest-level rollout cannot hold takt time and ends up leaning on manual back-entry, which dirties the data instead. The criterion is a tabletop drill: a capacitor lot goes bad — can current data list the affected boards and their vehicles in time? Whatever fails in that drill marks the capture points to add.

#### Identification and capture: how codes are marked, how data enters the system
Identification is the entrance. Automotive boards mainly use 2D codes (Data Matrix and the like): small at equal information, self-correcting, still readable through local board contamination. Marking options are laser, silkscreen and labels: laser is durable and survives washing and conformal coating, but its effect on board material and routing must be assessed at design stage; labels are flexible yet fear heat and solvents. The first step is not choosing equipment but fixing the coding rule — what the serial holds, how the lot number is built, how it maps to the work order; get the rule wrong and everything downstream is wasted.

Read quality is tracked by first-read rate — the share read on the first scan; a low rate jams the station, operators fall back to typing, and misbinding follows. Capture splits in two: automatic uploads (testers and pick-and-place machines pushing parameters and results through equipment interfaces, timed right) and manual scans (material changeover, rework logging — flexible but tiring). The principle: don't make people do what machines can send; where people must act, enforce with interlocks — no scan, no release.

#### What it does
Precise recall scoping (minimizing the affected range — savings are direct), material-dimension attribution (correlating failures with lots — pinning down "that capacitor lot" problems), the data basis of process improvement (yield, FTY, station-level defect distributions — SPC's data source, see [[yield-rework]]), and audit compliance (the industry demands traceability — the evidence chain).

It is also the entry point of service traceability: once the board serial hangs on the vehicle VIN, a field failure can be traced to its incoming lots, shift and test data, and a vehicle recall can land on specific board serials — the interface between OEM and supplier quality work. It pays off in new product introduction too (see [[npi-ramp]]): a pilot-production data chain separates "the process change made it better" from "it happened to get better".

#### Key metrics or failure modes
Four anchors: binding accuracy (serial-to-lot binding correctness — misbinding is worse than no binding), record completeness (station data coverage — broken-link stations are traceability blind spots), response time (from problem to scoped range — "hours" versus "days"), and data credibility (manual-entry share — automatic capture dominates). Typical failure scene: "a bad component lot needs a recall but the range cannot be computed" — missing changeover records or wrong bindings force a wider recall. "Test results misaligned with serials" — manual re-entry after failed scans misattributes results to boards (worse than missing data — false evidence).

Field symptoms: low binding accuracy shows up as "this board's material query returns two lots"; poor record completeness shows as "a whole station's records are empty", most often across shift changes, equipment offline spells and system cutovers; slow trace response is usually not slow queries but unindexed models and key data still sitting in equipment memory; credibility is the softest — a skipped scan patched by one entry, an unreadable code guessed — invisible day to day, exposed the moment an incident hits.

Two field-specific breaks: split/merged panels — the panel-to-board mapping unrecorded, so sibling boards cannot be found; rework reflow — rework records not tied back to the original serial, and the chain ends at rework (see [[yield-rework]]).

#### How to use: rollout order and recall drill
Don't start traceability by buying a system; start with the coding rule and master data: (1) fix the coding rule (board serial, lot number, work order, material number — one board one serial, globally unique); (2) clean master data (materials, BOM, stations, equipment, suppliers — if dirty, every captured lot number is an alias); (3) set capture points (critical-component placement, soldering, test, rework); (4) define poka-yoke and interlocks (wrong-material blocking, no scan no release, forced changeover confirmation); (5) open equipment interfaces; (6) hang onto the vehicle VIN; (7) run the recall drill.

The recall drill is the hard acceptance test: take a real lot, give quality and planning a time box to compute the affected board list, corresponding vehicles and customers, stock and in-transit quantities, then work backward to what data is still missing. Whatever stalls is the gap — a system that only does functional tests, never drills, looks complete at go-live and is slow in a real incident; traceability failures are rarely single technical faults, they are mostly "everyone assumed someone else logged it".

#### Data credibility and audit
Traceability data is used as evidence, so the bar is higher than ordinary production data: completeness (no required record missing), immutability (written once and frozen; changes leave a trail and a reason), attributable (each record points to specific people, machine, time). Common practice is threefold: separation of duties (the entrant cannot alter history), an operation log (every change leaves a trace), and system-wide time sync rather than each station PC's local clock.

Audits ask three things: did this board really pass this station, does this result really belong to this board, has the record been altered? A chain that cannot answer is as good as absent in customer audits and recall evidence; certification clauses and retention periods belong to the quality system and customer requirements — this card sets no fixed number of years.

#### When not to use it
Design and R&D data management (PLM — product lifecycle management's domain); ERP's finance and planning side (MES runs the execution layer, ERP runs orders and finance — a two-layer split). This card covers "the data chain of the manufacturing process".

Neighbouring boundaries need drawing too: statistics and improvement belong to [[yield-rework]], incoming lot acceptance to [[incoming-quality]], test methods to [[ict-testing]] and [[functional-eol-test]] — traceability only makes sure results are attached to the right person and board; vehicle-level service traceability and recall process belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Traceability chain: binding (serial to lot), recording (station data lands), tracing (backward attribution / forward recall scoping); binding accuracy and broken-link stations flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Traceability: one board's life as a data chain</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="44" width="110" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="81" y="64" text-anchor="middle">1 binding</text>
    <text font-size="12" x="81" y="80" text-anchor="middle">serial ↔ material lot</text>
    <rect x="146" y="44" width="110" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="201" y="64" text-anchor="middle">2 recording</text>
    <text font-size="12" x="201" y="94" text-anchor="middle">parameters · results · timestamps</text>
    <rect x="266" y="44" width="110" height="50" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="321" y="64" text-anchor="middle">3 tracing</text>
    <text font-size="12" x="321" y="80" text-anchor="middle">backward / forward</text>
  </g>
  <path d="M 136 69 h 10 M 256 69 h 10" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="108" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="126" text-anchor="middle">Backward: failed board → which lot</text>
    <text font-size="12" x="114" y="142" text-anchor="middle">Forward: this lot → which boards</text>
    <rect x="206" y="108" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="112" text-anchor="middle">Broken-link station = blind spot</text>
    <text font-size="12" x="286" y="156" text-anchor="middle">misbinding worse than gaps</text>
  </g>
  <rect x="34" y="162" width="332" height="28" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="306.9" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">Recall scoping: the fuller the chain, the sharper the range — touch only what must be touched</text>
  <text x="267.3" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">endpoint: board serials hang on the vehicle VIN — service traceability's last hop</text>
</svg>
```

### 一句话
MES turns every board's life into a data chain via "bind → record → trace" — backward attribution, forward recall scoping; broken links are blind spots and misbinding is worse than gaps.

### 使用场景
**什么时候用**
- Recall scoping and range decisions for batch quality problems
- Correlating failures with material lots for attribution
- Planning the infrastructure for yield and process data
- Self-checks before customer audits or recall drills
- Trace-keeping design for material changeover and rework flows

**什么时候不用**
- Design documents and drawings — PLM territory
- Orders, finance, supply planning — ERP territory
- Process-capability statistics and rework process — see the yield and rework cards
- Incoming inspection acceptance — see the incoming quality card

### 主线位置
当前: 5
标题: Electronics manufacturing chain: bare board to delivery
说明: Traceability is the data foundation of "delivery and ramp-up"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **MES versus ERP**：MES "shop-floor execution" (stations, equipment, test data), ERP "enterprise planning" (orders, inventory, finance) — a two-layer split, joined end to end.
- vs **Backward versus forward traceability**：backward "from a failed board to its cause" (attribution), forward "from a problem lot to its range" (recall) — one looks back, one fans out.
- vs **Traceability versus SPC**：traceability keeps "the chain of the data" (who, which lot, when), SPC reads "the statistics" (drift and trend) — the chain precedes the statistics.
- vs **Traceability versus serial number**：a serial number is just "this board's ID card"; traceability is "which records that ID card carries" — an ID with no chain means no traceability, and a chain with no ID cannot reach the individual board.

### 选择题
A capacitor lot is confirmed faulty and affected controllers must be recalled. MES shows "some boards' capacitor-lot records are missing". The soundest handling principle?
- A. Boards without records are not recalled
- B. Handle the gap conservatively — un-excludable units stay inside the recall scope, while the broken data links are repaired and guarded against recurrence; false records (misbindings) rank above gaps for cleanup
- C. Bundle it with the next batch problem
- D. Recall only boards with complete records
答案: B
解析: Traceability completeness decides recall precision — missing data means "risk cannot be excluded", so scoping must widen conservatively (the value proof of the chain: the fuller it is, the sharper the range and the lower the cost); not recalling (A/D) leaves market risk standing.

### 接下来学什么
- [[yield-rework]] —— yield analysis on top of the data chain
- [[quality-loop]] —— the chain feeding the reliability loop
- [[pcba-flow]] —— the whole flow the chain covers
- [[incoming-quality]] —— the upstream of lot acceptance: incoming quality

### 来源
- Manufacturing execution system (MES) application guide (name reference)
- Automotive traceability system requirements (name reference)
