## 820. Burn-in & ESS

- id: `burn-in-ess`
- 主题: `t8`

### 你可能会说

> "Baking and freezing" products before shipment — does it really pick out early failures?

### 是什么
Burn-in and environmental stress screening (ESS: applying accelerated stresses — thermal cycling, thermal shock, powered burn-in — to shipped products so that "born-weak units" fail in-plant and are screened out) is the batch-quality filter. It exists because every batch carries "born weaklings" (weak joints, device edge cases, process flaws) that would fail months later in users' hands; better to stress them out in-plant than to let users act as screeners.

Terminology comes in two layers: burn-in usually means the powered, heated run alone, while ESS is the umbrella over thermal cycling, thermal shock, vibration and powered burn-in. Shop-floor words such as "soak test" or "bake test" usually mean the former — align on which layer is meant before writing process documents.

### 别名
ESS、Environmental stress screening、Burn-in screening、Soak test

### 正文分点
#### Principle
The physics basis: the bathtub curve — early failures cluster in the "infancy" segment (born-weak units fail fast), the middle is a stable low failure rate, and wear-out comes at the end; ESS compresses the infancy segment into the factory. The tool spectrum: thermal cycling (mechanical stress on joints and connections — expansion and contraction crack weak joints), thermal shock (harsher two-zone rapid switching), powered burn-in (hours to tens of hours running — electrical edge-case defects fail), vibration screening (mechanical weaknesses). Stress strength is a design decision: too weak screens nothing out, too strong "screens out good parts" (over-stress consumes life — it introduces new damage).

#### Stress families and what each catches
- Thermal cycling: hot and cold cycles; CTE mismatch creates alternating strain, catching solder-joint fatigue and plated-through-hole barrel cracks; damage accumulates with cycle count.
- Thermal shock: two-zone switching in seconds to minutes, a higher strain rate; catches brittle parts such as ceramic capacitors and instant interface delamination, harsher than cycling.
- Powered burn-in: a powered run at high temperature; catches weak oxide spots, PN-junction leakage and parameter drift; can catch failures that appear only under bias, and allows continuous monitoring.
- Vibration screening: mechanical excitation across the product; catches bond-wire fatigue, heavy-component mounting faults and connector loosening; weighted higher when moving parts are present.
- Combined stress: cycling plus bias, or alternating thermal and vibration — closer to real vehicle conditions, but harder to attribute, so state the combination logic.

#### Key parameters and typical magnitudes
Values vary with product and mechanism, so the process document and technical agreement govern; the following are order-of-magnitude impressions (illustrative):
- Temperature range: automotive electronics commonly specify storage and operating coverage around −40 to +125 °C; a screening profile often uses only one segment of it.
- Ramp rate and dwell: a few °C/min up to the mid-teens °C/min, dwelling until the whole board is through-heated (on the order of a dozen minutes); dwell too short and the chamber reverses before the joints reach temperature.
- Cycle count: screening commonly runs a single-digit to low-teens number of cycles; reliability qualification needs hundreds to a thousand (see [[reliability-testing]]), one to two orders of magnitude apart.
- Powered burn-in: an ambient of tens to over a hundred °C for hours to tens of hours, biased at rated voltage and monitored continuously.
- Vibration: random vibration of a few g rms or a sine sweep, minutes to hours.
- Failure rate: mature lines commonly sit in the hundreds to thousands of ppm, higher during a new-product ramp.
- Cost: one screening round plus retest takes hours to a day per lot; equipment, fixtures and energy all amortize into unit cost.

#### How the screening plan is set
The plan is derived backwards from mechanisms: list the plausible early-failure mechanisms (field history, FMEA, similar products), pick the stress types and strengths that excite them, then validate the profile with samples.

Validation has two legs: detection (seeded-defect samples or a known-weak lot — can the profile screen them out?) and no-damage (known-good units run the same profile, comparing parameters and appearance before and after); both must pass before the profile stands.

Strength is graded by risk: new products, new lines, new suppliers, and material or process changes get full screening with a stronger profile; stable high-volume batches drop to sampling; when the failure rate drifts, tighten temporarily and reassess. ESS is the last detector, not a cure: gate incoming problems first (see [[incoming-quality]]), fix soldering defects at [[smt-assembly]] and [[reflow-soldering]]; screening used as cover costs come back as rework and scrap (see [[yield-rework]]).

#### How screening is executed
Equipment and fixtures must pass first: the chamber needs uniformity and ramp data at full load (empty-chamber specs are not full-load specs); burn-in boards and sockets create false failures through contact resistance and wear; every position needs current limiting and fusing.

Powered monitoring is the key to intermittent failures: continuous bias plus monitoring of voltage, current and communication heartbeat catches failures that appear only under hot bias and recover on cooling; "bake then test" misses that whole class. Record the failure time and slot.

Guard against condensation during transitions: poor humidity control or warm-up sequencing condenses on boards and creates shorts and corrosion. Poor uniformity means different slots see different stress and in-lot results are not comparable, so fixturing must be standardized. Process discipline: establish a baseline with ICT and functional test before screening (see [[ict-testing]], [[functional-eol-test]]) and retest after; keep every failed unit for analysis; log slot and profile version and tie it to traceability (see [[traceability-mes]]).

#### How to read the screening failure rate
Define it first: screening failure rate = failures screened out ÷ units screened, stratified by lot, product and failure mode; use ppm or percent — 0.3% is 3,000 ppm — and state whether retest failures and false failures are included.

It is not the same as the other two indicators: yield is first-pass across the whole flow (see [[yield-rework]]), the screening failure rate is one segment's reading, and the early field failure rate is the escape reading after screening (see [[field-failure-analysis]]). When the first is low and the field is high, the profile missed a mechanism.

The spike investigation order is fixed: first confirm the screening system itself (equipment drift, profile deviation, fixture contact), then the lot (incoming, process, equipment, people, environment), and only then design and changes. Jumping to a stricter profile just amplifies the reading. Watch the data in a rolling way and feed the attribution classes into the quality loop (see [[quality-loop]]); ESS compresses the early-failure segment only and does nothing for wear-out.

#### What it does
In-plant interception of early failures (field failure rates drop materially), a monitor of batch consistency (screening-failure-rate fluctuation exposes incoming or process drift), and a clean separation from reliability testing (ESS "screens products"; reliability tests "verify design" — opposite purposes).

On a program timeline: moving early failures from the market into the plant cuts warranty and recall risk directly. Upstream: the drift of the rate often leads market feedback, so feeding it back to incoming and process closes the loop (see [[quality-loop]]). On delivery: a customer commitment on early failure rate needs screening data behind it.

#### Key metrics or failure modes
Four anchors: screening failure rate (a direct reading of a batch's born-defect rate — monitor its drift), stress profile (ramp rate, cycle count, powered duration — tailored to the product's failure mechanisms), over-stress damage (the life fraction consumed by screening itself — the profile's price), and failed-unit attribution (screened-out units must be analyzed — process flaw or device issue, feeding the improvement loop, see [[yield-rework]]). Typical failure scene: "ESS failure rate suddenly rises" — usually not a screening-plan problem but upstream batch quality worsening (ESS is only a "detector"). "ESS passes yet early field failures stay high" — the profile never covered that failure mechanism (say, a vibration weakness).

Know the modes: solder-joint cracking (cross-sections after cycling show cracks along the interface), device parameter drift and leakage, bond-wire breakage (open after vibration or thermal fatigue), connector contact loss (micro-motion wear), board contamination causing leakage and corrosion. The common point: catching them in-plant is far cheaper than finding them in the market.

Separate the two error classes: false failures (fixture contact, measurement misjudgement) waste rework; escapes (weak profile, poor monitoring) put defective units on the market. A passing retest does not prove a unit was unharmed — drift-type damage shows up only in before/after baseline comparison.

#### Over-stress: the price of screening itself
Every stress consumes life: the wider the temperature swing and the more cycles, the larger the life fraction good units give up. With thin margin, screening turns good parts into "sub-healthy" ones — appearance and parameters unchanged, but life shortened.

Over-stress signals: the post-screening failure rate rises instead of falling, parameters drift, interfaces and platings change, early field failures increase; running a known-good control group through the same profile is the most direct way to find it.

Narrow-window products need a different route: a gentler profile plus tighter process control. The economics: screening cost against field-failure cost; safety-related and high-value parts lean to full screening, mature low-value parts to sampling or exemption — but stepping down needs data behind it.

#### When not to use it
Design-life proof (that is reliability qualification, see [[reliability-overview]] — ESS proves nothing about life); screening-every-unit needs an economic case (fully screen high-failure batches; mature batches sample or skip). This card covers "picking out the weak before shipment".

Wear-out-dominated mechanisms are not screening's job: stress accelerates the exposure of early defects, it cannot lengthen wear life; those problems belong to [[reliability-testing]] and design changes.

When the incoming or process root cause is unsolved, ESS is not the cure: fix the cause first (see [[incoming-quality]], [[smt-assembly]]), then backstop. Parts that cannot be powered or monitored can only take environmental stress and their detection power is limited. One-off, very small builds fail economically — use process control plus outsourced screening instead.

#### Boundary: what this card covers
This card covers screening execution in volume production only: why screen, which stresses, how the profile is set, how the process runs, how the data reads.

Reliability test design and life extrapolation belong to [[reliability-testing]]; failure statistics and the bathtub curve to [[reliability-overview]]; failed-unit attribution to [[yield-rework]]; incoming quality to [[incoming-quality]]; end-of-line functional test to [[functional-eol-test]]; vibration fatigue to [[vibration-fatigue]]; field failure analysis to [[field-failure-analysis]]; manufacturing traceability to [[traceability-mes]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Bathtub curve and ESS: the early-failure segment compressed in-plant; thermal cycling, powered burn-in and vibration screening; screening failure rate and over-stress flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">ESS: compress early failure into the factory</text>
  <line x1="36" y1="176" x2="368" y2="176" stroke="var(--border)"/>
  <polyline points="36,60 80,130 150,158 250,158 330,140 366,110" fill="none" stroke="var(--brand)" stroke-width="2"/>
  <g font-size="9" fill="var(--text-2)">
    <text font-size="12" x="60" y="52" text-anchor="middle">early failures</text>
    <text font-size="12" x="60" y="66" text-anchor="middle">born-weak units</text>
    <text font-size="12" x="200" y="140" text-anchor="middle">stable low rate</text>
    <text font-size="12" x="345" y="102" text-anchor="middle">wear-out</text>
  </g>
  <rect x="50" y="72" width="56" height="30" rx="5" fill="var(--surface)" stroke="var(--orange)" stroke-dasharray="4 3"/>
  <text x="78" y="91" font-size="12" fill="var(--text-2)" text-anchor="middle">ESS</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="120" width="106" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="87" y="142" text-anchor="middle">thermal cycle</text>
    <rect x="146" y="120" width="106" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="154" text-anchor="middle">powered burn-in</text>
    <rect x="258" y="120" width="106" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="311" y="142" text-anchor="middle">vibration</text>
  </g>
  <rect x="34" y="168" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="114" y="187" font-size="12" fill="var(--text-2)" text-anchor="middle">screening rate = batch reading</text>
  <rect x="206" y="168" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="286" y="173" font-size="12" fill="var(--text-2)" text-anchor="middle">over-stress screens out good parts</text>
  <text x="200" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">rate spikes → check upstream batches, not the plan</text>
</svg>
```

### 一句话
ESS stresses out "born-weak units" in-plant with thermal cycling, burn-in and vibration — per the bathtub's early-failure segment; a rate spike means upstream batches first, and over-stress screens out good parts.

### 使用场景
**什么时候用**
- Designing the batch screening plan for a new product or new line
- Intercepting and attributing "high early field failure" batch problems
- Designing consistency-monitoring metrics across batches
- Temporary tightening after a material or line change
- Full screening of safety-related and high-value parts
- Validating the profile (seeded-defect samples against a known-good control)

**什么时候不用**
- Proving design life — reliability qualification testing
- Screening every unit of a mature stable batch (economics fail)
- Wear-out-dominated mechanisms (screening does not help)
- Incoming or process root cause unsolved (fix the cause first)
- One-off, very small builds (economics fail)

### 主线位置
当前: 3
标题: Electronics manufacturing chain: bare board to delivery
说明: ESS is the stress filter of "inspection and screening"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **ESS versus reliability testing**：ESS "screens the product" (weeding out the weak), reliability tests "verify the design" (proving life) — opposite objects and purposes.
- vs **Burn-in versus thermal cycling**：burn-in "runs powered, catches electrical edges", thermal cycling "mechanical stress, catches joint weakness" — two stresses for two mechanisms.
- vs **Screening failure rate versus yield**：screening rate "what ESS caught", yield "first-pass across the whole flow" — one segment's reading versus a line metric.
- vs **ESS versus HALT**：ESS screens production units against a fixed profile; HALT steps stress up to find the design limit — not used unit by unit.

### 选择题
A batch's ESS screening failure rate jumps from 0.3% to 2.5%. The soundest sequence?
- A. Double the ESS profile severity immediately
- B. Treat 2.5% as "the detector's reading of batch degradation" — attribute the failed units (process flaw or incoming device), then trace upstream lots and process records
- C. Scrap the whole batch
- D. Cancel ESS to recover yield
答案: B
解析: ESS is a detector, not the disease — a rate spike usually reflects upstream (incoming/process) drift; stiffening the profile (A) only amplifies the signal without solving anything; attributing failed units locates the real drift point.

### 接下来学什么
- [[yield-rework]] —— attribution and rework of screened-out units
- [[reliability-overview]] —— the statistical frame behind ESS
- [[reliability-testing]] —— the foundations of thermal-stress testing
- [[functional-eol-test]] —— the functional-test neighbour before and after ESS
- [[field-failure-analysis]] —— working back from field failures to screening escapes

### 来源
- Environmental stress screening (ESS) application guide (name reference)
- Reliability screening technology textbook (name reference)
