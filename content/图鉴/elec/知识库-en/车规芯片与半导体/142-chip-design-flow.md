## 142. Chip Design Flow

- id: `chip-design-flow`
- 主题: `t1`

### 你可能会说

> From "we want to build a chip" to holding the silicon — what actually lies in between?

### 是什么
The chip design flow turns a functional requirement into manufacturable silicon: specification → architecture and RTL design (register-transfer level — describing circuit behavior in a hardware description language) → functional simulation and verification → synthesis (translating RTL into a gate-level netlist) → physical design (placement and routing) → tape-out (handing the layout to the fab) → assembly and test → automotive qualification. It solves one problem: a chip is a "cast-once" product — the later an error is found, the costlier the fix — and the flow itself is the discipline that forces errors to surface early. The second angle: it is a relay of representations, each hand-off asking whether the new one is still equivalent to the last.

### 别名
IC design flow、Chip development process、RTL-to-tape-out pipeline、Chip R&D cycle

### 正文分点
#### Principle
The core economics of the flow: error cost rises exponentially by stage. Fixing one line of RTL takes minutes; finding the problem after tape-out means new masks and a new engineering lot — millions in one-off cost (industry figures as of 2026). Finding it after the car ships can mean a recall. That is why so much effort goes into verification — functional simulation, assertion checks, formal verification, FPGA prototypes — often more than sixty percent of total design work.

Why does verification reach that share? Because correctness cannot be exhausted: a circuit with a few hundred inputs and dozens of state bits has an astronomical number of state combinations, and any simulation covers only a tiny fraction. The counter is to split testing into two layers: formal verification proves certain properties hold by mathematics; dynamic verification samples constrained-random stimuli and uses coverage to answer whether enough was sampled. The premise is a verification plan derived item by item from the specification — otherwise high coverage simply means a lot of unimportant combinations were tested.

This relay is the skeleton of the flow: specification to RTL is bridged by functional verification and assertions; RTL to gate-level netlist by logical equivalence checking; netlist to layout by layout-versus-schematic (LVS); "does it run at the clock rate" by static timing analysis (STA) and design-rule checking (DRC); after silicon returns, post-silicon validation answers whether the part matches the model. Every stage is "upstream changed the representation, downstream proves the meaning did not change" — the root reason the flow is long and every step needs signoff.

#### What it does
For chip teams, the flow pushes design correctness ahead of the schedule through process discipline. For OEMs and Tier1s, understanding the flow is understanding why supporting a new feature with a chip takes so long: automotive parts also stack AEC-Q assessment and safety certification onto the end of the flow (see [[asil-functional-safety]]), and kickoff to production vehicles typically takes two to three years (industry figures as of 2026) — the fundamental reason parts cannot be re-sourced on short notice in [[chip-supply-chain]].

For purchasing and program management, the flow provides negotiating coordinates: when a supplier says volume next year, ask which stage it has reached — RTL not frozen, engineering lot not back, or qualification running — three answers, three risk profiles. For quality and failure analysis, the flow provides the traceability chain: signoff, verification and change records decide whether a failure can be traced back to design or manufacturing. Re-packaging or moving to another fab site needs re-evaluation because past conclusions were bound to the assumptions of that time (see [[chip-supply-chain]]).

#### Stage-by-stage walkthrough
Lay the flow out flat: every stage has deliverables and exit criteria; automotive programs also insert reliability, safety and quality activities at the corresponding stages:

- Specification: translate vehicle needs into a chip specification — function, interfaces, power, package, temperature grade, reliability and functional-safety targets; automotive programs write qualification and safety targets down at this point (see [[aec-q100]], [[asil-functional-safety]]).
- Architecture and micro-architecture: partition blocks, set the bus and memory hierarchy, clock and power domains, and which IP to buy or build; the bulk of performance, power and area is decided here.
- RTL design: describe register-transfer behavior in a hardware description language, staying within the synthesizable subset, and run lint first to filter low-level errors.
- Functional verification: derive the verification plan from the specification; directed tests, constrained random, assertions and formal proofs converge layer by layer, with coverage as the exit; complex SoCs also run long sequences and real software on emulation or FPGA prototypes.
- Synthesis: map RTL onto the standard-cell library to obtain a gate-level netlist, plus first timing, area and power reports — the first time "written correctly" faces "buildable".
- Design for test: insert scan chains, built-in self-test and boundary scan, and generate production test vectors; automotive cares about defect escape, so coverage decides outgoing quality (see [[burn-in-ess]]).
- Physical design: floorplanning, placement, clock-tree synthesis, routing, then signoff — multi-corner timing, design-rule checking, LVS, power and electromigration checks.
- Tape-out: hand the layout to the fab for masks and an engineering lot; when the lot returns, bring-up and post-silicon validation measure function, performance and yield, and reconcile the results with the model.
- Assembly and test: wafer test, packaging, final test; automotive parts also get tri-temperature test and burn-in screening (see [[ic-packaging]]).

#### Verification layers and signoff

Verification is a layered net: block level sits closest to the design and runs fastest; full-chip level runs the whole datapath and software scenarios; formal verification proves properties hold; emulation and FPGA prototypes let real software run at close-to-real timing. The layers are aligned by one shared verification plan, or a gap appears where every layer tested something and nobody tested the combination. Signoff is the gate: timing must meet setup and hold across multiple corners of process, voltage and temperature, design-rule checking and LVS must be clean, and power and electromigration need margin; if signoff fails you change the design or the constraints — you do not tape out and hope.

#### Key metrics or failure modes
Three anchors: first-silicon success rate (over half of first versions need a respin industry-wide — the common industry figure as of 2026, harder on advanced nodes), verification coverage (code and functional coverage meeting targets), and iteration cadence. Typical failure scenes: compressing verification to save time produces "first silicon, then respin" — the part lands later than ever; another frequent one is timing margin exposed only in the car — frequency drift at high temperature, prevented by multi-corner timing signoff during verification.

Failures are graded by how many mask layers a respin touches: a metal-only respin is cheapest and usually fixes wiring and timing; a full respin touching transistor layers is the most expensive and often means a functional or architectural problem. The goal of flow management is not zero bugs but steering errors into the cheap fix: one more net at the front end saves a full-layer respin at the back end.

Automotive programs add two more rulers: defect escape and outgoing quality (the industry uses a ppm-level yardstick, decided by design-for-test coverage and the test program), and safety-mechanism diagnostic coverage — functional-safety review checks whether fault injection shows the safety mechanism would be detected (see [[chip-level-safety]]).

#### The automotive premium: why the tail of the flow is longer
Consumer chips tape out, get assembled, light up and ship; automotive chips stack three more steps: reliability qualification (AEC-Q, see [[aec-q100]]), functional-safety assessment (safety mechanisms, safety manual, failure-mode analysis, see [[asil-functional-safety]]), and production approval plus quality-system audit (see [[npi-ramp]], [[quality-loop]]). These are not stamps: they require evidence reserved during design — safety mechanisms built into architecture and RTL, reliability targets translated into derating and process constraints, and change control able to answer what differs between this lot and the qualified lot.

The time scale changes too: a vehicle lifecycle and warranty demand supply and documentation for well over a decade, so the tail of the flow carries long-term supply, end-of-life substitution and change-notification constraints (see [[chip-supply-chain]]). That is also why automotive flows are slow: they are not only building a product but building an audit-proof evidence chain.

#### When not to use it
Not every custom need warrants the full in-house flow: assembling licensed IP, FPGA-first validation, and platform chips plus software customization all shorten the road; full-flow development should start only when both function and volume hold up (see [[custom-asic]]).

The second boundary is that the flow is not the goal: for small volumes with settled function, an off-the-shelf part or an FPGA is faster — forcing the in-house flow spreads one-off engineering cost over too thin a volume (see [[automotive-fpga]]). The third is not treating the flow as a quality guarantee: it guarantees the checks were made by discipline, not that every part is defect-free; volume consistency still depends on process control and incoming inspection (see [[quality-loop]]).

#### Boundaries
This card covers the flow panorama from requirement to vehicle: what each stage does, how equivalence is relayed, what the automotive tail adds, and how failures are handled by respin layer. Process nodes' physics and cost belong to [[chip-process-nodes]]; packaging and thermal resistance to [[ic-packaging]] and [[advanced-packaging]]; failure mechanisms to [[chip-failure-mechanisms]]; qualification details to [[aec-q100]]; functional safety to [[chip-level-safety]] and [[asil-functional-safety]]; supply and substitution to [[chip-supply-chain]]; whether in-house development is worth it to [[custom-asic]]; routes that skip tape-out to [[automotive-fpga]]; low-power techniques to [[low-power-design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Design flow funnel: specification, RTL design, verification (annotated sixty percent of workload), synthesis and physical design, then tape-out with assembly and test — fix cost rising with each stage, costliest after tape-out">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">The later the error, the costlier</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="22" y="42" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="60" y="54" text-anchor="middle">specification</text>
    <text font-size="12" x="60" y="68" text-anchor="middle">freeze function</text>
    <rect x="110" y="42" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="148" y="56" text-anchor="middle">RTL design</text>
    <text font-size="12" x="148" y="82" text-anchor="middle">describe circuits</text>
    <rect x="198" y="42" width="76" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="226" y="52" text-anchor="middle">verification</text>
    <text font-size="12" x="236" y="68" text-anchor="middle">~60% of work</text>
    <rect x="286" y="42" width="92" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="332" y="42" text-anchor="middle">synthesis · physical</text>
    <text font-size="12" x="332" y="68" text-anchor="middle">place and route</text>
  </g>
  <rect x="120" y="94" width="170" height="34" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="205" y="110" font-size="12" fill="var(--text-2)" text-anchor="middle">tape-out → assembly and test</text>
  <text x="205" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">fixes after this = new masks, costliest</text>
  <rect x="120" y="142" width="170" height="30" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="205" y="161" font-size="12" fill="var(--text-2)" text-anchor="middle">automotive + safety qualification → production</text>
  <path d="M 205 76 L 205 94 M 205 128 L 205 142" stroke="var(--gray-4)"/>
  <line x1="40" y1="100" x2="40" y2="170" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <path d="M 36 164 L 40 172 L 44 164" fill="none" stroke="var(--gray-4)"/>
  <text x="46" y="140" font-size="12" fill="var(--text-2)">fix cost rising</text>
  <text x="227.7" y="200" font-size="12" fill="var(--text-2)" text-anchor="middle">kickoff to production vehicles: about two to three years (as of 2026)</text>
</svg>
```

### 一句话
Chip design is the discipline of forcing errors out early — verification takes sixty percent of the work because every later fix costs an order of magnitude more.

### 使用场景
**什么时候用**
- Estimating how long until a new feature is supported — the flow period is the answer
- Sizing schedule and cost for an in-house chip program
- Understanding why chip faults resist a software patch
- Judging why changing a chip, package or fab requires redoing design and qualification (see [[chip-supply-chain]])

**什么时候不用**
- Fast-iterating functions — take the software or FPGA route first
- Needs servable by licensed IP assembly — no need for the full flow
- Simply picking a part from a catalog — use the selection and qualification cards
- Process nodes' own physics and cost — see [[chip-process-nodes]]

### 主线位置
当前: 2
标题: Chips from requirement to vehicle
说明: The design flow is the panorama of the design-and-manufacturing link

1. Needs and selection —— function defines the chip
2. Design and manufacturing —— tape-out, packaging, materials
3. Automotive qualification —— AEC-Q testing and failure mechanisms
4. Board integration —— power, memory, interfaces, protection
5. Supply and iteration —— supply chain and design-in

### 容易混淆
- vs **Software development flow**：software iterates and hot-fixes; silicon cannot be changed after tape-out, so verification strategy and release discipline differ completely — the key to understanding why chips are slow.
- vs **RTL vs gate netlist**：RTL is the human-written behavioral description; the netlist is the tool-generated gate connection — editing RTL and editing the netlist are different worlds.
- vs **Engineering lot vs production lot**：engineering lots validate (few, costly), production lots supply — having a sample is still far from ready for the car, and qualification stands between.
- vs **Front-end vs back-end design**：front end goes from specification to gate-level netlist (RTL, verification, synthesis); back end goes from netlist to layout (placement and routing, signoff) — both called design, but one governs logical correctness and the other physical realizability, and the tools differ.

### 选择题
A logic error found after tape-out needs a fix. Why is this far costlier than fixing the same error at RTL stage?
- A. Post-tape-out chips are of worse quality
- B. The fix requires new masks and a new engineering lot — high one-off cost plus months of delay
- C. Simulation tools disappear after tape-out
- D. The fix requires changing the assembly vendor
答案: B
解析: Tape-out pours the design into manufacturing; a fix means new masks — a multi-million-dollar one-off investment (industry figures as of 2026) — plus months of schedule. Quality (A), tools (C) and assembly vendors (D) are beside the point — this is the flow's economics: the later the error, the higher the price.

### 接下来学什么
- [[custom-asic]] —— which needs justify starting this flow
- [[aec-q100]] —— the qualification exam after tape-out
- [[automotive-fpga]] —— the other route that skips the tape-out cycle
- [[chip-process-nodes]] —— which process generation the tape-out lands on, and how cost and risk move with it
- [[ic-packaging]] —— packaging and testing after tape-out

### 来源
- IC design flow textbook (name reference)
- Automotive chip development cycle survey (as of 2026, name reference)