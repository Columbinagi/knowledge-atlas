## 832. Incoming Quality Control (IQC)

- id: `incoming-quality`
- 主题: `t8`

### 你可能会说

> Components come from proper channels — what is there left to check at the gate?

### 是什么
Incoming quality control (IQC: sampling inspection, certification checks and lot management for PCBs, components and structures at the factory gate, blocking supplier defects before they reach the line) is the supply chain's first quality gate. It exists because "bought" is not "qualified lot": the same part number from different lots may come from different lines in different process states; once a defect reaches the line, rework cost and traceability cost multiply. It judges the lot, not the piece: sampling yields a conclusion about this lot in the statistical sense, and the disposition record must state the lot number, the sampling plan and the action taken.

### 别名
IQC、Incoming inspection、Receiving quality control、Goods-inward check

### 正文分点
#### Principle
Three layers of gate control: document verification (lot certificates, factory trace papers, date codes — the paper evidence of "who made this lot, in what state") → sampling inspection (appearance — packaging, date codes, pin condition; electrical spot re-tests — re-measuring key parameters on samples; special items — moisture-sensitivity floor time, bake state) → lot management (lot registration on entry, first-in-first-out — the starting point of MES binding, see [[traceability-mes]]). Control is risk-tiered: critical parts (strict sampling plus electrical re-tests), general parts (sampling), mature stable materials (skip or reduced frequency — exemption is data-backed delegation, not neglect). Moisture-sensitive parts (MSL classes) are the automotive special: once opened they must be used within the floor time or re-baked.

The three gates are ordered by cost: document checks cost almost nothing, sampling costs a few hours, lot registration is a single entry at goods-in; every gap left in the earlier layer becomes risk carried by the later one. Risk tiering reallocates inspection effort from "spread evenly" to "weighted by failure cost": a critical part failing can scrap a whole board, so even expensive checks pay off; re-inspecting mature materials in full is waste. Tiering must be reversible: upgrade when data worsens, downgrade to exemption only when data improves.

#### What documents are checked
Document verification answers three questions: is this lot genuine factory product (channel and authorization chain), does the physical state match the declaration (date codes, MSL class, packaging), and are there unannounced changes (part-number suffix, package, origin). Common documents: packing list, lot certificate of conformity, channel authorization, MSL label, environmental declaration and change notices. The whole game is "does it line up": certificate lot number against the physical label, date code inside the certificate's production window, part-number suffix against the drawing. Complete paperwork is not matching paperwork — recycled old certificates, re-marked date codes and mixed generations are the most common paper-level distortion at incoming.

#### Sampling plans and verdict rules
Counting sampling rests on "lot size, sample size, acceptance number": look up the sample size from lot size and inspection level, then the acceptance and rejection numbers from the acceptable quality level (AQL) — accept if defects in the sample do not exceed the acceptance number, reject at the rejection number. AQL is not a "target defect rate allowed", it is a parameter of the sampling scheme; sampling carries both risks, rejecting a good lot and accepting a bad one, and larger samples shrink the risk at higher cost; verdicts follow the lot: consecutive accepts switch to reduced inspection, consecutive rejects to tightened inspection or a hold. Critical characteristics often run zero acceptance: one defect in the sample rejects the lot. Sampling assumes a homogeneous lot — mixing part numbers invalidates the verdict for every one of them.

#### Electrical re-tests and counterfeit detection
Electrical spot checks cover only "critical and measurable" parameters: capacitance for capacitors, leakage and threshold for semiconductors, contact resistance and pin coplanarity for connectors. The precondition is a capable measurement system — gauge and fixture repeatability and reproducibility must be well below the tolerance being judged (a tenth of it is the typical ask, per project rules), instruments calibrated on schedule and checked with standards; otherwise you cannot tell incoming drift from gauge drift. Destructive tests run on very few pieces and the verdict is recorded per lot. Counterfeits and refurbished parts are a separate line: blurred or reprinted markings, date codes inconsistent with the maker's logo, abnormal plating, prices far off the market, an untraceable channel — any one hit escalates to investigation and cannot pass as a cosmetic defect.

#### Moisture-sensitive parts and baking
Moisture-sensitive parts (MSL classes) run two clocks: storage before opening and floor life after opening. The higher the class the more sensitive; MSL3 floor life is commonly counted as 168 hours (7 days), and higher classes shrink to tens of hours (typical magnitude, follow the label). Before opening check the vacuum bag, the humidity indicator card (common 10% and 60% read points) and the desiccant; the clock starts at opening, so label and work order carry the open time; anything left past floor life must be baked under the maker's conditions and re-timed, and baking has temperature, duration and count limits — repeated baking damages solderability. The mechanism is absorb, vaporize, burst: moisture inside the molding compound flashes to steam at the lead-free reflow peak (typically 235–250°C, indicative), the steam pressure lifts the compound off the die interface — that is popcorning, delamination and cracking — and it is not a furnace-profile problem, no profile tweak recovers it.

#### Lot management and the line-side store
Lot management turns inspection verdicts into a state the line can use: register lot number, quantity, date code, verdict and expiry on arrival; issue first-in-first-out; segregate near-expiry and expired stock. Automotive programs require the lot number to travel all the way to the finished product's serial number, so a problem can be traced back to "which lots went into which boards" (see [[traceability-mes]]). The line-side store is the other place that quietly fails: uncontrolled temperature and humidity, opened parts left bare, returned parts mixed with new — any one turns a compliant incoming lot into a non-compliant one by the time it is used. Change control lives here too: a supplier changing line, package house or material must notify and re-qualify; when generations coexist, separate part numbers on the label so one board never mixes two versions.

#### Extra requirements for automotive incoming
Automotive incoming adds three layers over consumer goods. First, a zero-defect stance: volume delivery does not treat "AQL allows a few defects" as normal; PPM-level targets tighten the verdicts and critical parts run zero acceptance outright. Second, change control: a component family's reliability qualification certifies that the family's design and process can go on the vehicle, not that this particular lot is good; design, process and origin changes all need notification and re-qualification, and document verification must catch "changes that were never announced". Third, traceability and consistency: lot data must support recall scoping, and key parameter distributions within a lot must be stable — drift inside a lot is itself a sign of a process out of control. That is why automotive IQC is cautious about exemptions.

#### What it does
Line-outside interception of supplier defects (the cheapest interception point), incoming lock of lot state (MSL, date codes, generations — avoiding "old and new mixed"), and a long-run supplier picture (accumulated sampling data — the language of supplier performance).

The value of all three sits in "moving it forward": a catch at the gate is only a return and a resupply, while on the line it is a stop, a teardown and scrap; locking lot state at entry is what lets the line schedule by date code and generation.

#### Key metrics or failure modes
Four anchors: sampling plan (sample size and verdict rules — the AQL logic of sample quantities), electrical re-test coverage (the list of key parameters re-measured at entry), MSL management (floor time and bake records — overtime means downgrade or scrap), and supplier feedback (incoming problems fed back and closed — IQC not only guards but feeds supplier improvement). Typical failure scene: "a capacitor lot with drifted values reaches the line" — the electrical re-test did not cover that parameter, or the supplier changed process without notice. "Popcorning after soldering" — opened parts used past floor time without rebake (absorbed moisture vaporizes in reflow); bake records are the first evidence.

Split the metrics apart: lot acceptance rate, incoming defect rate (PPM by piece), escape rate (incoming defects caught downstream or in the field, over incoming volume), inspection timeliness, and exemption audit hit rate. One more is often missed — verdict consistency: two people judging the same lot, or the same lot judged twice, must agree.

#### When not to use it
Supplier system audits (auditing "their system" rather than "this lot" — a separate supplier-quality layer); in-process quality (defects after incoming belong to manufacturing). This card covers "the entry gate".

Reliability qualification and part selection are design-side criteria, not incoming criteria; IQC cannot replace a supplier system audit either.

#### Boundary
Boundary: this card covers only the incoming gate — document verification, sampling and verdicts, electrical re-tests and counterfeits, MSL and baking, lot management, and the extra automotive requirements. Where lot data lands in systems: [[traceability-mes]]. Placement and soldering after incoming: [[pcba-flow]]. Line fallout and rework: [[yield-rework]]. Automotive qualification background: [[automotive-semiconductor]]. Channel risk: [[chip-supply-chain]]. On-site ESD control: [[esd-manufacturing-control]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Three IQC layers: document verification (certificates, date codes), sampling (appearance, electrical re-tests, MSL floor time), lot management (FIFO, MES binding); MSL rebake and data-backed exemption flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">IQC: the supply chain's first gate</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="26" y="44" width="110" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="81" y="64" text-anchor="middle">1 documents</text>
    <text font-size="12" x="82.5" y="78" text-anchor="middle">certificates · date codes</text>
    <text font-size="12" x="81" y="92" text-anchor="middle">paper evidence chain</text>
    <rect x="146" y="44" width="110" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="201" y="64" text-anchor="middle">2 sampling</text>
    <text font-size="12" x="201" y="50" text-anchor="middle">appearance · electrical re-tests</text>
    <text font-size="12" x="201" y="92" text-anchor="middle">MSL floor time</text>
    <rect x="266" y="44" width="110" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="321" y="64" text-anchor="middle">3 lot management</text>
    <text font-size="12" x="321" y="78" text-anchor="middle">register · FIFO</text>
    <text font-size="12" x="321" y="92" text-anchor="middle">MES binding start</text>
  </g>
  <path d="M 136 70 h 10 M 256 70 h 10" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="108" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="114" y="126" text-anchor="middle">MSL parts: opened floor time</text>
    <text font-size="12" x="135.3" y="142" text-anchor="middle">re-bake on overtime; records are evidence</text>
    <rect x="206" y="108" width="160" height="44" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="286" y="112" text-anchor="middle">Exemption = data-backed delegation</text>
    <text font-size="12" x="286" y="156" text-anchor="middle">tiered control by risk</text>
  </g>
  <rect x="34" y="162" width="332" height="28" rx="6" fill="var(--surface)" stroke="var(--orange)" stroke-dasharray="4 3"/>
  <text x="221.1" y="180" font-size="12" fill="var(--text-2)" text-anchor="middle">Popcorning = wet parts reflowed without rebake — IQC's classic miss</text>
  <text x="204.6" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">IQC does not just guard: incoming data feeds the supplier loop</text>
</svg>
```

### 一句话
IQC blocks supplier defects outside the line via "documents → sampling → lot management" — the MSL floor time and bake records are the easiest miss, and exemption must rest on data.

### 使用场景
**什么时候用**
- Designing incoming inspection plans and risk tiering
- Retrospectives when "a lot reached the line and failed there"
- Building the data basis of supplier performance
- Sorting counterfeit and refurbished parts from abnormal channels

**什么时候不用**
- Supplier systems and processes — supplier quality management
- In-process defects — manufacturing territory
- Reliability qualification and part selection — automotive qualification and derating design

### 主线位置
当前: 1
标题: Electronics manufacturing chain: bare board to delivery
说明: IQC is the quality gate of "incoming and substrates"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **IQC versus IPQC**：IQC "gates at entry" (before the line), IPQC "patrols the process" (discipline on the line) — two quality roles at two positions.
- vs **Incoming inspection versus exemption**：exemption is "downgraded control after data proves stability", not "no control" — delegation needs incoming data and certificates beneath it.
- vs **MSL class versus shelf life**：MSL governs "floor time after opening" (hours), shelf life governs "storage before opening" (months to years) — two clocks.
- vs **Incoming re-test versus reliability qualification**：the re-test samples "this lot right now", qualification proves "this component family can go on the vehicle" — qualification comes first, the re-test later; neither replaces the other.

### 选择题
A board shows "popcorning cracking of plastic-encapsulated parts after reflow"; analysis finds internal moisture vaporization. The likeliest IQC miss?
- A. Electrical re-tests missing parameters
- B. MSL parts used past floor time without rebake — wet parts reflowed vaporize internally; floor-time and bake records are the first evidence
- C. Missing lot certificates
- D. FIFO not honored
答案: B
解析: Popcorning's mechanism is exactly "opened moisture-sensitive parts reflowed while wet" — the fix is floor-time management (records, rebake, downgrade on overtime); the other options share no causal link with this mechanism.

### 接下来学什么
- [[chip-supply-chain]] —— the supply structure upstream of incoming
- [[traceability-mes]] —— where lot management lands in data
- [[automotive-semiconductor]] —— the quality-grading background of automotive parts
- [[yield-rework]] —— the yield cost when incoming defects reach the line
- [[pcba-flow]] —— the full chain after incoming

### 来源
- Incoming quality control (IQC) practice guide (name reference)
- Moisture-sensitive device management standard application (name reference)
