## 800. Electronics Manufacturing Overview

- id: `pcba-flow`
- 主题: `t8`

### 你可能会说

> How does the circuit in a design drawing become a board that can go into a vehicle? — a whole production line sits in between

### 是什么
Electronics manufacturing overview (the full flow from bare PCB to finished PCBA: substrate fabrication → placement and soldering → inspection and screening → assembly testing → traceability and delivery) is the factory's view of turning "drawings" into "physical products". It exists because design defines "what it should be" and manufacturing decides "what it actually is"; however good the design, if it cannot be built or built consistently, it is worth zero. A vehicle-grade control board often carries thousands of solder joints, and one intermittent joint can disable a vehicle function — manufacturing is not copying a drawing, it is an engineering system that squeezes variation into an acceptable range.

### 别名
PCBA flow, electronics assembly, circuit board manufacturing, EMS (electronics manufacturing services, industry usage), board-level manufacturing, electronics manufacturing chain

### 正文分点
#### Principle
Five main segments: substrate (the PCB plant builds the board per stackup and artwork, see [[pcb-fabrication]]) → placement and soldering (paste printing + pick and place + reflow, see [[smt-assembly]] [[reflow-soldering]]) → inspection (multiple gates of SPI/AOI/ICT/X-ray, see [[spi-aoi]] [[xray-inspection]]) → assembly testing (functional test and HIL, see [[functional-eol-test]] [[hil-testing]]) → traceability and delivery (lot binding and data records, see [[traceability-mes]]). Every segment has its own process window — parameters drifting out of the window mean defects.

Why split it into segments? Because every action in electronic assembly is essentially irreversible: once paste is printed it must be placed, once placed it must go into the oven, and once joints are formed the only way back is rework. A process window is the range of variation this segment tolerates, and every parameter has upper and lower limits: in the middle, joints pass; near the edge, defects appear probabilistically; outside the window, the whole lot is scrap. Manufacturing management therefore is not about getting it right once but about keeping every lot in the middle of the window — that is where SPC (statistical process control) comes from.

The five segments are not a simple chain; each one carries its own inspection gate: substrate incoming inspection (see [[incoming-quality]]), SPI after paste printing, AOI after placement, X-ray after reflow for hidden joints, ICT and functional test after assembly, and finally burn-in screening and end-of-line test (see [[burn-in-ess]]). The reason is that detectability drops as the product moves down the line: a joint can still be seen after placement, but not once it is enclosed in a housing and coated (see [[conformal-coating]]). Moving inspection upstream is the first principle of line layout.

There is also a side branch: through-hole and press-fit. High-power connectors and electrolytic capacitors often go through-hole, using wave soldering or selective soldering (see [[wave-selective-soldering]]), while press-fit parts are held by mechanical interference (see [[press-fit-and-tht]]). When both lines share a board, the usual order is SMT first, THT later — the plastic bodies of through-hole parts cannot survive reflow temperatures; the process order is set by temperature capability.

#### What it does
A whole-path view that turns design intent into mass-produced hardware: yield management (each segment's output rate compounds into total yield), failure attribution (which segment produced the defect — the first layer of manufacturing failure analysis), and quality-cost control (later discovery costs more — an AOI catch is a hundred times cheaper than a field return).

For design, it supplies the inputs of DFM and DFT: whether pads and pitch can be printed, whether the layout blocks rework, whether test points allow ICT bed-of-nails probing (see [[ict-testing]]). Many "the design is fine, it just cannot be built" arguments come from not leaving margin against the manufacturing window — a 0.05 mm pad difference is nothing on a drawing but a hurdle for stencil apertures.

For supply chain, it decides make-or-buy. The value of EMS is not only capacity but process experience and the spread of heavy inspection equipment; the price is that process parameters and failure data sit with the supplier, so problems must be chased through data and audits. An in-house line iterates faster and owns its data, at the cost of capacity-utilization risk. The choice follows batch size and change frequency.

#### Inputs, outputs, and process windows of the five segments
Substrate segment: inputs are copper-clad laminate, prepreg, and drill/artwork data; the output is a bare board. The window covers lamination, drilling, plating, solder mask, and surface finish. The surface finish (ENIG, HASL, OSP, etc.) determines solderability and is the interface most likely to cause friction between the board shop and the assembly house: stored too long or exposed to uncontrolled humidity, pads oxidize and reflow shows poor wetting (see [[pcb-fabrication]]).

Placement and soldering segment: inputs are the bare board, solder paste, and components; the output is a soldered board. SPI measures paste height, area, volume, and offset; stencil thickness is typically on the order of 0.10–0.15 mm (illustrative, set by the minimum pitch), and if the aperture area ratio is too low the paste will not release. Reflow is governed by the zone profile: lead-free solder melts at about 217°C (order of magnitude), the peak is often 235–245°C with tens of seconds above liquidus (illustrative, follow the paste supplier's recommended profile), and acceptance ultimately rests on joint cross-sections and reliability (see [[smt-assembly]] [[reflow-soldering]]).

Inspection segment: SPI after printing, AOI after placement and after reflow, X-ray for BGA and through-hole interiors, ICT with a bed of nails for opens, shorts, and component values, functional test with power and stimulus to observe outputs (see [[spi-aoi]] [[xray-inspection]] [[ict-testing]] [[functional-eol-test]]). The division of labor follows what can be seen: AOI cannot see joints hidden under a package, X-ray cannot see electrical behavior, ICT cannot see dynamic function, and functional test cannot localize a joint — no single gate covers everything; only a combination gives coverage.

Assembly testing and traceability: the board goes into its housing, the harness is connected, software is flashed, and functional plus HIL verification runs (see [[hil-testing]]); then every unit gets a serial number bound to material lots, equipment, and process parameters (see [[traceability-mes]]). Traceability depth sets recall cost: lot-level tracing circles one lot, while board-and-station tracing circles the equipment and shift.

#### How yield is calculated
Single-segment yield is easy; line yield is multiplicative: total yield = the product of each segment's first-pass rate. Example (illustrative): five segments at 99% each give about 95% total; at 98% each, about 90%; at 95% each, only about 77%. Why does a line of "decent" segments end up with a poor total — the multiplication penalty is the inverse of compounding.

First-pass yield (FTY) and final yield must be read separately: FTY is the share passing with no rework, final yield is the share shipping good after rework. Rework can pull the number back, at the price of one more thermal cycle and hand soldering. So rework rate must be read together with post-rework reliability (see [[yield-rework]]).

The enemy of yield is mainly systematic drift, not random defects. Random defects are caught by inspection; drift is caught earlier by SPC: when the same defect keeps appearing at one station, check equipment and parameters first (clogged stencil apertures, worn squeegee, blocked nozzles, drifting thermocouples), then materials (paste not warmed to room temperature, components with absorbed moisture), and only then the design. The signature is the defect distribution: the same defect keeps appearing at one station — concentrated at a station, a lot, or a board position, that is the fingerprint of a systematic problem.

#### Quality and defects
Common defects by process: insufficient or excess solder and bridges in printing; offset, tombstoning, missing, wrong, or reversed parts in placement; cold joints, bridges, solder balls, voids, and head-in-pillow in reflow (the pin and paste never truly fused, looking connected under X-ray while electrically open); later stages see ESD damage and popcorn cracking from absorbed moisture — water inside a component vaporizes at reflow temperature and splits the package (see [[esd-manufacturing-control]]).

Acceptance criteria must be executable: visual criteria per the joint acceptance standard agreed in contract and drawing, electrical criteria per test specs, and reliability criteria per vehicle life and temperature profile through thermal cycling, vibration, and damp heat (see [[reliability-testing]]). Who judges, with what equipment, and which level means rework versus scrap must all be written into the work instruction rather than left to a veteran's eye; once criteria are fuzzy, the same board gets different verdicts on different shifts and yield data stops being trustworthy.

Escape is the most expensive defect: inspection missed it and it flowed downstream or to the field. The root cause is usually not "not enough inspection" but a mismatch between detection capability and defect type — AOI is good at appearance but helpless on hidden joints; ICT is good at static connectivity but helpless on intermittent cold joints. When a new defect appears, first classify it, then decide which gate to add, not simply add people and checks.

#### When not to use it
Component-internal manufacturing (wafer processes at chip fabs) — that is semiconductor manufacturing; this topic covers board-level and unit-level electronics assembly.

Deep questions about a single segment do not belong here either: why paste slumps, how to set the furnace profile — the answers are in [[reflow-soldering]] and [[smt-assembly]]; test coverage belongs to [[ict-testing]] and [[functional-eol-test]]. The overview only owns "where this segment sits on the line and how it hands off to its neighbors".

Vehicle-level reliability and EMC certification are not here either — that is topic t7 (see [[emc-test-execution]] [[reliability-testing]]); this card only covers "can it be built, and built consistently".

#### How to use it: from design to mass production
A fixed order is recommended: design review (DFM and DFT) → pilot run (calibrate process windows) → small batch (validate yield and test coverage) → ramp-up (see [[npi-ramp]]) → stable mass production (SPC and continuous improvement). Process windows must be calibrated on real boards at pilot; discovering a bad parameter in mass production means changing the line's takt and tooling.

Pilot checks whether the windows hold and whether there are fatal defects; small batch checks FTY, defect distribution, and test coverage; ramp-up checks whether capacity and yield can rise together; stable mass production checks process capability. Metric mismatch is the most common misjudgment: promising mass-production yield from pilot data, or demanding pilot speed from a mass-production line.

There are three interfaces with design: DFM (pads, pitch, and stencil apertures are realizable), DFT (test points, boundary scan, isolatable power domains), and DFA (assembly sequence and rework space). All three are fixed at the drawing stage, and the later they change the more they cost; manufacturing's job is not to clean up after design but to say "this line cannot do it" as early as possible.

#### Boundaries
This card covers the overall map only: the five-segment line, each segment's process windows and inspection gates, the logic of yield and defects, and the order from design to mass production. Specific parameters, criteria, and equipment details live in the segment cards.

Segment ownership: substrate → [[pcb-fabrication]]; placement → [[smt-assembly]]; reflow → [[reflow-soldering]]; through-hole and press-fit → [[wave-selective-soldering]] and [[press-fit-and-tht]]; inspection → [[spi-aoi]], [[xray-inspection]], [[ict-testing]], [[functional-eol-test]], and [[hil-testing]]; screening and coating → [[burn-in-ess]] and [[conformal-coating]]; quality and traceability → [[incoming-quality]], [[traceability-mes]], [[yield-rework]], and [[esd-manufacturing-control]]; new product introduction → [[npi-ramp]]. Wafer manufacturing belongs to the semiconductor domain; vehicle-level reliability and EMC certification belong to t7.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Five PCBA segments: substrate → placement and soldering → inspection → assembly testing → traceability, each with a process window; the later a defect is found the costlier">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">PCBA: five segments from drawing to product</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="20" y="52" width="68" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="54" y="74" text-anchor="middle">Substrate</text>
    <text font-size="12" x="54" y="90" text-anchor="middle">PCB fab</text>
    <rect x="98" y="52" width="68" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="132" y="74" text-anchor="middle">Placement</text>
    <text font-size="12" x="132" y="90" text-anchor="middle">SMT+reflow</text>
    <rect x="176" y="52" width="68" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="210" y="74" text-anchor="middle">Inspection</text>
    <text font-size="12" x="210" y="90" text-anchor="middle">AOI/ICT</text>
    <rect x="254" y="52" width="68" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="288" y="74" text-anchor="middle">System test</text>
    <text font-size="12" x="288" y="90" text-anchor="middle">Func/HIL</text>
    <rect x="332" y="52" width="48" height="52" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="356" y="74" text-anchor="middle">Trace</text>
    <text font-size="12" x="356" y="90" text-anchor="middle">MES</text>
  </g>
  <path d="M 88 78 h 10 M 166 78 h 10 M 244 78 h 10 M 322 78 h 10" stroke="var(--gray-4)"/>
  <rect x="40" y="122" width="320" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="207.9" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">Every segment has a process window — drifting out means defects</text>
  <text x="200" y="152" font-size="12" fill="var(--text-2)" text-anchor="middle">SPC monitoring kills drift before it becomes defects</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="176" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="151.8" y="193" text-anchor="middle">Four anchors: FTY · detection · rework · trace</text>
    <rect x="214" y="176" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="179" text-anchor="middle">later found = costlier</text>
  </g>
</svg>
```

### 一句话
Electronics manufacturing is a five-segment line — substrate → placement and soldering → inspection → assembly testing → traceability; every segment has a process window, later detection costs more, and total yield is the product of the segments.

### 使用场景
**什么时候用**
- Early feasibility assessment for a new product's manufacturing (DFM input)
- First-layer attribution of defects (which segment produced them)
- Framework analysis of yield and quality cost
- Deciding whether a problem belongs to the board shop, the assembly house, or the test segment

**什么时候不用**
- Wafer-level chip manufacturing — the semiconductor domain
- Deep dives into one segment — see the corresponding process card
- Concrete parameters such as furnace profiles and paste selection — see [[reflow-soldering]] and [[smt-assembly]]
- Vehicle-level reliability and EMC certification — topic t7

### 主线位置
当前: 1
标题: Electronics manufacturing chain: bare board to delivery
说明: See the whole line first, then go segment by segment

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **PCBA versus PCB**：PCB is the bare board (substrate), PCBA is the assembled product (assembly) — one letter apart, two delivery stages.
- vs **Manufacturing versus design**：design defines what it should be, manufacturing defines what it actually is — DFM (design for manufacturability) is the bridge.
- vs **EMS versus in-house lines**：EMS is contract manufacturing (electronics manufacturing service provider), in-house is self-operation — different governance and responsibility, same process physics.
- vs **Final yield versus first-pass yield**：final yield can be rescued by rework, first-pass yield is the share passing without rework — one measures delivery, the other the line's true capability.
- vs **Inspection versus test**：inspection (SPI/AOI/X-ray) looks at appearance, test (ICT/functional/HIL) looks at electrical behavior — one asks does it look right, the other does it work right.

### 选择题
A new controller's "pilot yield is low, with solder-bridge defects concentrated after reflow". By the manufacturing flow, what should the first step be?
- A. Switch everything to hand soldering
- B. Locate the defect segment (the reflow process window: paste volume, stencil, furnace profile) and verify drift with SPC data
- C. Buy cheaper components
- D. Add more final-inspection labor
答案: B
解析: "Defects concentrated at one process" points to that process's window — paste printing and the furnace profile are the first suspects in the reflow segment; verifying drift with SPC data treats the root, unlike adding labor (D).

### 接下来学什么
- [[smt-assembly]] —— deep dive into segment two
- [[spi-aoi]] —— the first gate of the inspection segment
- [[npi-ramp]] —— how a new product ramps on the line

### 来源
- Electronics assembly process textbook (name reference)
- PCBA manufacturing flow white paper (name reference)
