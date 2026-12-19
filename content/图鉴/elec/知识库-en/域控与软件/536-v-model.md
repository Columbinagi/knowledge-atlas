## 536. Software V-Model

- id: `v-model`
- 主题: `t5`

### 你可能会说

> Why does automotive software always talk "V-model" and "traceability"? Can't we iterate agilely like the internet?

### 是什么
The software V-model (the left wing decomposing requirements top-down, the right wing verifying bottom-up, every requirement layer bidirectionally linked to its verification layer — the development frame adopted by automotive and functional-safety standards, name reference) is the process skeleton of automotive software development. It exists because safety-related software demands "every requirement be verified" (traceable to concrete tests) — development is not a one-way pipeline but a two-way reconciliation of "decompose and verify".

More precisely, the shape of the V is itself a claim: the left wing unfolds abstraction into work products layer by layer, while the right wing gathers the concrete into evidence layer by layer. The two cells on the same horizontal line are a pair — every work product the left side produces has a verification layer on the right responsible for confirming it.

### 别名
V-model、Bidirectional-trace development、Requirement-verification reconciliation、ASPICE context (process reference)

### 正文分点
#### Principle
The left wing: system requirements → software requirements → architecture design → detailed design → coding (refinement layer by layer); the right wing: unit verification → integration testing → software testing → system testing (regression to top-level requirements). The core discipline is bidirectional traceability: every requirement traceable to the test verifying it, every test traceable to the requirement — the "requirement-test" reconciliation matrix is the V's soul. Safety software demands stricter traceability (see [[asil-functional-safety]]) — the evidence chain is the trace chain.

Why insist on so many layers instead of "write the requirements, then test"? Defects are born at different abstraction levels and are caught efficiently only near the level that produced them. Ambiguity at the requirement level (say "respond quickly") becomes each implementer guessing at the code level, which no amount of unit testing can catch; interface mismatches at the architecture level only surface at integration. The experience-based rule that a defect costs more the later it is found is a rule-of-thumb magnitude (schematic, not a strict statistic) — pairing left and right spreads that cost onto the cheapest layer that can catch it. Automotive adds one more constraint: the evidence goes to OEMs, certification bodies and accident investigations, and an audit only asks "on what basis is this requirement said to be verified".

#### Left wing: how requirements refine layer by layer
The system layer turns vehicle- or system-level demands (function, performance, interfaces, diagnostics) into allocatable system requirements and decides which of them fall to this controller; the software layer translates them into items the software can carry — state machines, interface timing, resource budgets, fault reactions; the architecture layer partitions software components and interfaces (in AUTOSAR this lands on software components and ports, see [[autosar-cp]], [[rte-swc]]); further down are detailed design and coding (coding: see [[misra-coding]]).

Acceptance criteria must also grow more concrete layer by layer: a system requirement may say "enter a safe state on fault", so the software requirement must say "set the output to its default value on which cycle after the fault is detected". The test is whether the lower item can be judged right or wrong by an independent test — copying the upper sentence down turns the left wing into a document pipeline. Requirement sources (customer, regulation, platform, failure analysis) must be stated as well, otherwise you cannot judge whether "changing it loses something".

#### Right wing: how verification regresses layer by layer
Unit verification tests functions against the detailed design and looks at white-box coverage (statement, branch, higher for higher safety levels — see [[asil-functional-safety]]); integration testing checks component interfaces, timing and resources against the architecture; software qualification testing is a black-box acceptance against software requirements; system testing puts the software back on target hardware, buses and peripherals, partly on HIL benches (see [[hil-testing]]). The criteria come from the left wing: unit cases from the detailed design, integration cases from the architecture, qualification cases from the software requirements — exploratory cases supplement but never replace requirement-derived ones, or the matrix looks full while what is verified is the tester's imagination.

One division of labour remains: verification answers "built right?", against requirements; validation answers "the right thing built?", against intended use and the vehicle scenario. The right wing is mainly verification; validation mostly happens at the top level. Verification alone may perfectly implement a wrong requirement; validation alone cannot locate which layer broke.

#### How the trace matrix lands in practice
The matrix is a three-column reconciliation: requirement item ↔ the design element that carries it ↔ the test case that verifies it. Look forward to check "does this requirement have a test" and catch untested requirements; look backward to check "what does this test verify" and catch orphan tests — the requirement is gone, the test lives on, which wastes effort and shows the change never closed.

Itemisation is the precondition: unique IDs, one verifiable statement per line, acceptance criteria. Typical magnitude (schematic): a mid-complexity controller has hundreds to a thousand software requirements and thousands of links; spreadsheets collapse quickly. The matrix earns its keep at change time: follow the links to list the affected architecture, code, cases and documents, size the regression, then update the items and rebuild the baseline; old links are marked "suspect" until re-reviewed, because a baseline snapshots "requirements plus design, code, cases and tool versions".

#### Requirement quality: the foundation of traceability
The matrix can prove "there is a link" but not "the link means something" — with a bad requirement the whole evidence chain is idle elegance. The criteria: unambiguous, verifiable, atomic (one thing per line), sourced, with acceptance criteria. Typical counter-examples: "the system shall respond quickly" is untestable; "support CAN and Ethernet" should be two items; "minimise power consumption" has no criterion. Requirement review is the cheapest defect filter (schematic): first ask whether the sentence can be judged by a test and whether it conflicts with its neighbours.

#### What it does
Completeness assurance (no unverified requirements), change impact analysis (edit one requirement and the matrix instantly names affected tests and designs), and quality-evidence production (the traceable records audits demand). V and agility are not enemies: iterate inside the V's frame, but traceability discipline never loosens.

More concretely, it delivers five things: layer-wise effort estimation for test work; one common set of work products that review, test and audit align on; a measurable quality indicator — "at which layer defects are caught"; a common acceptance yardstick for supplier deliverables; and the safety argument's evidence chain (see [[asil-functional-safety]]) embedded into daily development rather than written up at the end.

#### ASPICE assessment context
ASPICE (Automotive Software Process Improvement and Capability dEtermination, name reference) turns the V from a "development method" into something assessable: process groups are checked for being "defined, performed, recorded and improved", and the software engineering group unfolds along the V's two wings.

Assessment looks at process capability, not product quality: capability levels rise from "performed" through to "optimising" (name correspondence, see the assessment model itself), and assessors sample work products and interview people; common deductions cluster on broken trace chains, reviews without records, and test cases that do not match requirements. State the boundary: high process capability says the team can repeatably produce process artefacts, not that the product is reliable or that the safety argument holds.

#### Key metrics or failure modes
Four anchors: requirement-test coverage (coverage gaps are verification gaps), trace-chain integrity (broken links void evidence), requirement quality (vague requirements make tracing meaningless), and change management (reconciliation updated after requirement changes). Typical failure scene: "verification drift" — tests pass but verify no longer what the requirement meant (requirement changed, tests didn't); maintaining the matrix is the only drift guard.

Quantitative handles (thresholds per the project quality plan; the following is schematic): bidirectional traceability rate (safety-related requirements typically demand 100%), requirement verifiability rate, change closure rate, the distribution of defects by discovery phase, and the count of headless requirements and orphan tests. Failure criteria can be recognised by their fingerprints: headless requirement — an upper requirement with nothing carrying it below; ghost trace — the link exists but the content does not match (copy-pasted requirement IDs); right-wing compression — testing squeezed to the end, defects escaping to the vehicle stage; late requirement freeze — the baseline keeps drifting and tracing never catches up; weak assertions — the case covers the requirement but only checks "it did not crash".

#### When not to use it
Non-safety exploratory prototypes (fast trial and error first) — the V's discipline is safety software's necessity, not all software's; but every feature on the production path must eventually enter traceability.

A few restraints: treating the V as waterfall (nothing may move until the left wing is frozen) will wreck the schedule — in practice each layer starts its verification as soon as it is done, running several small Vs incrementally; treating the V as a document workshop (documents complete, verification hollow) is the most common self-deception; for non-production, non-safety tools and scripts the full process costs more than it returns.

#### Boundary statement
This card covers only the V's process structure, left-right pairing, trace matrix, requirement quality and assessment context. Safety classification and evidence requirements belong to [[asil-functional-safety]]; pipeline automation to [[automotive-cicd]]; coding rules to [[misra-coding]]; the software architecture's platform carriers to [[autosar-cp]] and [[autosar-ap]]; the bench part of integration and system testing to [[hil-testing]]; failure analysis methods to [[fmea-fta]]; and the vehicle-level development flow to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="V-model: the left wing refining from system requirements to coding, the right wing regressing from unit verification to system testing, a bidirectional traceability matrix connecting both sides, broken trace chains voiding evidence">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">V-model: decompose and verify, reconciled both ways</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="40" y="40" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="100" y="56" text-anchor="middle">system requirements</text>
    <rect x="70" y="76" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="130" y="92" text-anchor="middle">software requirements</text>
    <rect x="100" y="112" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="160" y="128" text-anchor="middle">architecture · design · code</text>
  </g>
  <g font-size="9" fill="var(--text-2)">
    <rect x="180" y="40" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="240" y="56" text-anchor="middle">system testing</text>
    <rect x="220" y="76" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="280" y="92" text-anchor="middle">software testing</text>
    <rect x="180" y="112" width="120" height="24" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="240" y="114" text-anchor="middle">unit · integration verification</text>
  </g>
  <path d="M 100 64 L 160 112 M 160 112 L 240 124 M 130 88 L 240 88" stroke="var(--gray-4)" stroke-dasharray="4 3"/>
  <text x="283.8" y="164" font-size="12" fill="var(--text-2)" text-anchor="middle">bidirectional trace: every requirement verified · every verification has a requirement</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="155.1" y="197" text-anchor="middle">anti-drift: requirement change → matrix updated</text>
    <rect x="206" y="180" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="248.2" y="183" text-anchor="middle">evidence chain = trace chain (safety software)</text>
  </g>
</svg>
```

### 一句话
The V-model's two-way reconciliation guarantees "no unverified requirement" — the trace chain is both the quality discipline and the safety evidence chain.

### 使用场景
**什么时候用**
- Development-process design for safety-related software
- Building and maintaining the requirement-test trace matrix
- Change impact analysis and audit preparation
- Requirement hand-over and acceptance between OEMs and suppliers
- Evidence preparation for production-programme stage reviews

**什么时候不用**
- Exploratory prototypes — trial and error first
- Treating the V as ceremony — without real tracing it is meaningless
- Treating the V as a heavy waterfall where the whole left wing freezes before the right wing opens — the schedule will run away
- Non-production, non-safety tools — process cost outweighs the return

### 主线位置
当前: 4
标题: Vehicle software stack: hardware to service
说明: The V-model is the integration-deployment stage's process skeleton

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **V-model versus waterfall**：waterfall is one-way (test after build); the V reconciles both ways (each layer's requirement hangs a verification) — traceability is the essential difference.
- vs **V-model versus agile**：not enemies — iterate inside the V's frame, but traceability never loosens; the enemy is "agile without traces".
- vs **Verification versus validation**：verification asks "built right?" (against requirements); validation asks "the right thing built?" (against user intent) — the V's two sides each lean one way.
- vs **V-model versus ASPICE**：the V is the development-process structure (what order to build in, how layers pair); ASPICE is a process-capability assessment model (how stably and repeatably you do it) — one is a method, the other a health check.
- vs **V-model versus stage-gate review**：stage gates manage progress (may we enter the next stage); the V's right wing manages technical verification (is the requirement proven) — passing a gate does not mean it was verified.

### 选择题
Safety software shows "all tests passing", but the audit finds three requirements changed two months ago with their tests unupdated. The accurate characterization?
- A. Good quality — every test passed
- B. Verification drift — the tests no longer verify the requirements' intent; the unmaintained matrix broke the evidence chain
- C. Just add one regression run
- D. The requirement change itself was a violation
答案: B
解析: "Requirements changed, tests not" is verification drift — passing tests no longer represent current requirements; the matrix's value is forcing reconciliation at change time, and a broken chain voids the evidence.

### 接下来学什么
- [[asil-functional-safety]] —— the standard demanding the traceability
- [[automotive-cicd]] —— how modern pipelines carry the V
- [[fmea-fta]] —— failure analysis feeding the requirements layer
- [[misra-coding]] —— how the coding layer carries the detailed design
- [[hil-testing]] —— the hardware side of integration and system testing

### 来源
- ISO 26262 software development parts (name reference)
- ASPICE process assessment model (name reference)
