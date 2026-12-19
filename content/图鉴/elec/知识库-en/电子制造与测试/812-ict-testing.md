## 812. In-Circuit Test (ICT)

- id: `ict-testing`
- 主题: `t8`

### 你可能会说

> Looking good is not enough — how do we know the circuit "connects and measures right"?

### 是什么
ICT (in-circuit test: a bed-of-nails fixture presses hundreds of spring probes onto the board's test points at once, then measures opens/shorts, resistance, capacitance, diode drops and other electrical parameters net by net) is the main interception gate for electrical defects. It exists because appearance inspection cannot see the "electrical world": shorts, wrong values, or wrongly placed parts can all look perfectly fine — only powered measurement finds them. That also draws its boundary: it checks that parts are "placed right, connected right, valued right", not that the whole unit "runs right".

### 别名
In-circuit test、Bed-of-nails test、Circuit-level test、Electrical test、Online electrical test

### 正文分点
#### Principle
The bed-of-nails principle: a custom fixture is packed with spring probes that contact the board's test points when pressed down — the tester excites and measures net by net against design values (resistance limits, open/short verdicts, diode direction). Test programs are generated automatically from the design netlist. Measurement strategy: isolating parallel paths by guarding (driving a protect potential so the bypass resistance is effectively blocked — the tested network stands "alone"), which is what lets ICT measure parts "while mounted" rather than as loose components. Flying-probe ICT is the variant: a few moving probes test point by point, fixture-free, suited to small volumes.

"At once" is the half of this principle most easily overlooked: hundreds of nets are not tested in turn; after a single press the switch matrix routes them to different measurement channels, and the whole board is scanned in one contact state. What that buys is cycle time (a board takes seconds to tens of seconds, to be taken as an order of magnitude depending on the machine and board complexity) and consistency: poor contact shows up as a "batch-wide shift in the same direction", which is easier to attribute than random scatter.

Test programs are auto-generated from the netlist and BOM into open/short tables and analog test items, then "learned" on a golden board to calibrate the upper and lower limits. Guarding keeps parallel paths out — adjacent nets are driven to almost the same potential as the tested end, so the excitation current can only flow through the device under test. For milliohm-level low resistance, use the four-wire Kelvin connection to subtract probe and trace resistance.

#### What it does
Batch electrical interception (opens/shorts, wrong values, reversed parts, missing parts — the whole board in seconds), direct fault reporting (failed nets and parts named on the spot — strong repair guidance), and statistics feeding SPC (wrong-value distributions expose incoming-material or process drift).

The three carry different weight: interception is full inspection; direct reporting pins a failure to a net and reference designator, cutting repair localization from hours to minutes; SPC turns a pass/fail verdict into continuous data and reports drift before boards go bad.

#### Test method split
Opens and shorts come first: an open is measured between two points that "should be connected" where resistance exceeds the limit; a short is measured between two nets that "should be isolated" where resistance falls below the threshold. Thresholds are tiered by net type (typical order of magnitude: tens of ohms for opens, a few ohms for shorts — per the program file), but more important is that the excitation must be low-voltage and current-limited: the board carries semiconductor junctions, and a higher voltage turns them on, changing what is being measured.

Then parameters: resistance is measured under guarding, capacitance by an AC method, diodes by forward drop and direction; for an IC, measure the protection-diode drop from each pin to supply/ground — a normal drop means the pin is soldered and the part is oriented correctly. Limits come from design tolerances (do not let bad boards through) and golden-board statistical limits (do not kill good boards); tuning the two against each other is the daily tension between coverage and false-call rate.

#### Test points and design-for-test
Test points are ICT's interface, and if they are not reserved at design time, they cannot be created later. Every reachable point is a pad, an un-covered via, a dedicated test point or a connector pin; the rules are roughly at least one per net (coverage commonly targets the 90%–95% order of magnitude, per project requirements), laid out on the fixture grid (classic 2.54 mm order of magnitude, fine pitch down to 1.27 mm), with pads large enough for the probe to land (typical 0.8–1.0 mm order of magnitude), solder-mask openings, and tooling holes plus fiducials at the board edge.

Test points on high-speed nets carry a cost: a pad or via taps a short stub into the trace, causing impedance discontinuity and reflection that worsen with frequency — so high-speed differential pairs deliberately keep few test points and rely on boundary scan or functional test for coverage ([[signal-integrity]]). High-current nets need larger pads or multiple parallel probes, and coated areas must be avoided ([[conformal-coating]]). Coverage is decided at DFM review: unmeasurable nets, the reasons and the remedies all go into the record — discovering them in volume production means redesigning the board plus the fixture and the program.

#### Fixture and probes
The fixture is ICT's invisible lead actor: the probe plate is drilled at the test-point coordinates and loaded with pins, located by tooling pins against fiducials, pressed by vacuum or mechanically, and the signals from hundreds of pins feed the tester's switch matrix. Every pin must travel independently — too little pressure raises contact resistance and makes readings drift, too much pressure dents pads and cracks components.

Probes are selected by the point under test: spear-point pins bite into pads and vias, flat-head pins suit supply/ground and large pads, crown (multi-point) heads break through oxide and flux residue; pressure is typically in the tens to just over one hundred grams order of magnitude (per the probe datasheet). Probes are consumables: wear, spring fatigue and solder dross on the tip raise contact resistance with every press — so there are cleaning intervals, replacement criteria and a golden-board check each shift. The fixture also carries engineering cost: a board revision may mean a new or modified probe plate, with lead time counted in weeks (per supplier quotation); volume production amortizes a dedicated fixture, while small lots and prototypes go to flying probe.

#### Process window and usage
Its position is after soldering and before coating and final assembly: the board is "bare", test points are accessible, and defects can still be reworked ([[smt-assembly]] [[reflow-soldering]] [[wave-selective-soldering]]). Inline machines sit in the production line with cycle times matched to the neighboring stations; offline machines serve small lots and retests of failed boards. Temperature and humidity affect high-resistance and capacitance readings, and loading/unloading must follow ESD discipline ([[esd-manufacturing-control]]).

Program release takes three steps: first-article confirmation (golden board runs through), small-batch trial (watch the false-call distribution), then volume release; limits and coverage are reviewed and signed off, the program version is controlled, and the golden board is run first on every line change or shift change. Retest needs discipline: a failed board may be retested a limited number of times (typically once or twice, per the process document), but never "until it passes" — intermittent contact problems and micro-cracked joints "disappear" on retest and escape to become field failures; data is bound to board serial number, batch and station ([[traceability-mes]]).

#### Key metrics or failure modes
Four anchors: test coverage (share of nets and parts measurable — set by test-point design, which must be reserved at the DFM stage), fixture life and contact reliability (probe wear — poor contact causes false calls), test-point occupation (board area and routing cost — test points on high-speed lines are harmful), and false-signal risk (the boundary of powered measurement — ICT generally stays unpowered or voltage-limited). Typical failure scenes: "ICT reports opens in batches" — probe oxidation or fixture wear (contact-resistance anomaly); check the fixture before blaming the board. "New board has insufficient ICT coverage" — no test points were reserved in design, and adding them later is costly.

Metrics must be layered, or they mask each other: coverage and fault coverage keep it from "missing", contact reliability keeps it from "falsely accusing", cycle time and first-pass yield keep it "accountable", and measured-value distributions plus retest rate keep it "traceable". Looking only at first-pass yield turns a fixture problem into "this board is hard to build"; looking only at coverage turns "measured but inaccurate" into "measured".

Failure criteria run along two chains. False-call chain: batch open false calls go to the fixture first (oxidation and contamination, spring fatigue, insufficient pressure, vacuum leaks, misalignment), then the board surface (oxidized test points, flux residue, solder mask over the point, board warpage), then the program (limits too tight, net definitions wrong), and only last to the component. Escape chain: inadequate guarding shunted by parallel paths, a test point that is not actually connected, limits too loose, nets the program never covers. Tooling damage is counted separately: out-of-spec probe marks, cracked components, over-current through a single pin, ESD during handling.

#### Troubleshooting and data
The troubleshooting order is fixed: golden-board retest (separate "fixture bad" from "board bad") → clean or replace probes → inspect the board surface → check the program and limits → only then go back to design. The rule of thumb is "fixture first, board second": the fixture is the one common variable every board passes through. False calls versus real defects are separated by three kinds of evidence: distribution (a same-direction shift points to the program or design, random jumps point to contact), repeatability (swap pin positions, swap fixtures), and cross-checking (multimeter, X-ray, AOI, functional test).

The criterion is not "passed retest, so release it" but "root cause found, then release it". Data has to be sliced and trended: run SPC on resistance/capacitance readings to watch mean shift and spread; slice first-pass yield and false-call rate by shift, batch, fixture and program version so the cause can be pinned to people, machine, material or method.

#### When not to use it
Functional and system-level behavior (ICT measures "component-level parameters"; whole-unit function belongs to the functional-test card [[functional-eol-test]]); hidden joints (BGA — X-ray territory [[xray-inspection]]); this card covers only the "component-level electrical parameter" layer.

Dense boards with no test points (fine-pitch BGA leaves nowhere to land a pin) go to boundary scan or flying probe; test points on high-speed and RF boards break impedance, so fewer are better; fixtures cannot be amortized at extremely low volumes; after coating, test points are unreachable.

#### Boundary and adjacent content
This card covers only bed-of-nails and flying-probe ICT — principles, test points and fixture, program and limits, false calls and troubleshooting. Appearance and paste belong to [[spi-aoi]], joint interiors to [[xray-inspection]], whole-unit behavior to [[functional-eol-test]], environmental stress to [[burn-in-ess]], failed-board rework and yield to [[yield-rework]], data traceability to [[traceability-mes]], board-level process to [[pcb-fabrication]] [[smt-assembly]], line ESD protection to [[esd-manufacturing-control]], and high-speed signal integrity to [[signal-integrity]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="ICT bed-of-nails: fixture probes press onto test points measuring opens, shorts and parameters net by net; coverage set at design time and fixture contact reliability flagged">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">ICT: press the nails, measure net by net</text>
  <rect x="60" y="44" width="280" height="70" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="200" y="62" font-size="12" fill="var(--text-2)" text-anchor="middle">board under test (points on pads / vias / dedicated spots)</text>
  <g stroke="var(--brand)" stroke-width="2">
    <line x1="110" y1="114" x2="110" y2="140"/>
    <line x1="150" y1="114" x2="150" y2="140"/>
    <line x1="190" y1="114" x2="190" y2="140"/>
    <line x1="230" y1="114" x2="230" y2="140"/>
    <line x1="270" y1="114" x2="270" y2="140"/>
  </g>
  <g fill="var(--brand)">
    <circle cx="110" cy="140" r="4"/>
    <circle cx="150" cy="140" r="4"/>
    <circle cx="190" cy="140" r="4"/>
    <circle cx="230" cy="140" r="4"/>
    <circle cx="270" cy="140" r="4"/>
  </g>
  <rect x="60" y="140" width="280" height="22" rx="5" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="155" font-size="12" fill="var(--text-2)" text-anchor="middle">bed-of-nails fixture (spring probe array)</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="172" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
    <text font-size="12" x="128.7" y="191" text-anchor="middle">measures: opens · R/C values · polarity</text>
    <rect x="206" y="172" width="160" height="30" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="277.9" y="177" text-anchor="middle">coverage = test points at design time</text>
  </g>
  <text x="214.5" y="214" font-size="12" fill="var(--text-2)" text-anchor="middle">batch false alarms: check fixture probes before blaming the board</text>
</svg>
```

### 一句话
ICT's nails measure "connects or not, values right or not" net by net — the main electrical-interception gate; coverage is decided at design time, false alarms go to the fixture first, and retest cannot replace root-cause analysis.

### 使用场景
**什么时候用**
- Full inspection of volume boards: every board sees one electrical-parameter pass
- New-board ICT program development and coverage review (DFM input)
- Interception and attribution of electrical problems such as "false alarms", "wrong part", "wrong value", "missing part"
- Monitoring electrical signals of incoming-material and process drift (parameter distributions into SPC)
- Fixture and probe maintenance criteria; day-to-day false-call monitoring
- Retest and release of failed boards after rework (with a retest-count discipline)

**什么时候不用**
- Whole-unit function, communication and software behavior — functional test ([[functional-eol-test]])
- Hidden joints such as BGA — X-ray ([[xray-inspection]])
- Dense or high-speed boards with no test points — boundary scan, flying probe or a design change
- Very low-volume prototypes — flying probe is more economical
- After coating or after structural parts are installed — test points are unreachable

### 主线位置
当前: 3
标题: Electronics manufacturing chain: bare board to delivery
说明: ICT is the electrical main gate of "inspection and screening"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **ICT versus AOI**：ICT measures "electrical parameters" (continuity, values), AOI looks at "appearance" — electrical versus visual dimensions.
- vs **ICT versus functional test**：ICT localizes to "parts/nets" (strong repair guidance), functional test verifies "unit behavior" — different layers, complementary not interchangeable.
- vs **Bed-of-nails versus flying probe**：bed-of-nails "custom fixture, seconds per board" (volume), flying probe "fixture-free, slow point-by-point" (prototypes and small lots).
- vs **ICT versus boundary scan**：Boundary scan uses chips' built-in scan chains to test die-to-die interconnect and needs no physical test points; ICT probes points and parts directly — the former fills coverage on dense boards, the latter measures parameters.

### 选择题
A board's ICT coverage is only sixty percent; many nets cannot be measured. Where does the root cause most likely sit?
- A. The reflow temperature profile
- B. The PCB layout stage — test points were not reserved at DFM review; retrofitting costs far more than constraining at design time
- C. Paste thawing
- D. MES traceability configuration
答案: B
解析: ICT coverage is decided by "test-point reachability" — a layout-stage decision (pads, vias, dedicated points) that manufacturing cannot repair; ICT testability must enter DFM review.

### 接下来学什么
- [[functional-eol-test]] —— the next layer up, behavior verification
- [[xray-inspection]] —— hidden joints the nails cannot reach
- [[pcba-flow]] —— ICT's position in the whole flow
- [[yield-rework]] —— after a failure verdict: rework and yield discipline

### 来源
- ICT technology textbook (name reference)
- Design-for-test (DFT) guide (name reference)
