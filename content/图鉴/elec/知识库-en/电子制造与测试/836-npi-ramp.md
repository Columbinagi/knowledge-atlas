## 836. New Product Introduction (NPI)

- id: `npi-ramp`
- 主题: `t8`

### 你可能会说

> The prototype worked beautifully — why does it "misfit" the moment it hits the mass-production line?

### 是什么

New product introduction (NPI — the structured process that pushes a design from prototype state to stable volume: pilot validation, process solidification, issue closure, ramp-up) is the "bridge engineering" between design and mass production. It solves a specific mismatch: a prototype is "handicraft" (engineers hand-tune, small batches), while volume is "industry" (line cycle time, bulk materials, many operators); without structured NPI verification, prototype problems erupt as production accidents.

### 别名

NPI、Pilot ramp-up、Production introduction、Ramp-up verification、New product introduction flow

### 正文分点

#### Principle
The stepped rhythm of NPI: EVT (engineering validation test — is the design right: function and performance meet spec) → DVT (design validation test — is the design robust: all conditions and boundaries verified) → PVT (production validation test — can the line do it: small batches with production tooling, flow and materials) → MP (mass production ramp — cycle and yield reach targets, then scale up). Every step has closure criteria: an open-issue list that is not empty blocks the next stage. The pilot's core mission: surface "manufacturing problems the prototype masked" (DFM manufacturability, test coverage, material supply, tooling fixtures), and solidify design documents into process documents (SOPs, parameter windows, error-proofing).

Why four levels: volume production must hold five things stable at once — people (engineers become line crews), machines (jigs become production tooling), materials (prototype lots become production lots), methods (tribal experience becomes documented flow) and environment (the lab becomes the line). Any one of these changing can void a result that held on a prototype. Staging the introduction means enlarging only some variables at a time, so a failure can be traced to design, material or line.

Cost rises with every stage: the same defect costs only a drawing change at EVT, a rebuilt prototype at DVT, a material and tooling change at PVT, and shipped inventory plus after-sales at MP — the discipline of NPI is not "verify more", but "verify while the cost is still small". The four levels can be prepared in parallel; they cannot be released in parallel.

#### What It Does
Early exposure of production risks (prototype problems solved in the cheap pilot stage), two-way convergence of design and line (design bends to line capability, the line prepares to receive the design — the landing point of DFM review, see [[pcba-flow]]), and controlled ramp pacing (the yield-and-cycle attainment curve — no "scaling with problems aboard"). Three outputs must land as documents and data: a risk list with countermeasures, a process document package (work instructions, parameter windows, control plan, error-proofing) and the evidence for the volume decision (yield, cycle time, material and tooling readiness).

#### What Each of the Four Stages Verifies
The four levels ask different questions, on different samples and conditions; mixing them yields false conclusions. EVT asks whether the design is right: samples usually run from a handful to the low teens (typical magnitude, indicative), conditions lean lab-like with flying wires and hand-modified parts allowed, and the output is a design issue list. DVT asks whether the design is robust: samples grow to tens (indicative), tooling and tests approach production, and boundary conditions such as temperature, voltage, vibration and EMC pre-test are run end to end; the output is design freeze plus a validation report. PVT asks whether the line can do it: small batches with formal tooling, formal flow and production materials (or a close generation), typically around a hundred units (indicative); the focus is cycle time, first-pass yield, test stations and operator training; the output is process freeze and the production-readiness review. MP asks whether scaling stays stable: batches grow once cycle time and yield hit target; the output is stable delivery. Definitions and criteria differ between companies — the project file governs. This card gives the common skeleton, not a single template.

#### Closure Criteria and Gates
Issue lists must be graded, not handled in one bucket: blocker level (safety, functional failure, cannot be built) must reach zero; major level (yield or user experience) needs a countermeasure, verification and an owner, and may be conditionally released; minor level is recorded and tracked. Grading conventions differ by company — write them into the project file.

Closing is not "someone fixed it": a real closure holds three things at once — the root cause is clear, the countermeasure has been verified (a reproduction test or sampling confirms it works), and sibling issues have been checked (same material, same station, same design block). Marking an issue closed because the one unit on the bench now works guarantees recurrence at MP.

A gate review looks at the evidence package, not the stage name: issue list and closure evidence, validation reports, yield and cycle data, process documents, material and tooling status, and the test-coverage matrix. Conditional release is allowed, but the condition, deadline and re-checker must be recorded; blocker items are never released conditionally. Whether NPI is really running shows in closure evidence and release records, not in stage names.

#### Key Metrics or Failure Modes
Four anchors: the pilot yield curve (the PVT-to-MP yield trajectory — a plateau means issues never closed), issue-list closure rate (how fast open issues converge — anything dragged to volume is "boarding while sick"), process-window solidification (parameters moved from "engineer's feel" to "documented windows"), and material and tooling readiness (material generation and tooling in place). Typical failure scene: "PVT yield mediocre yet MP forced for the launch date" — the open-issue list was not empty, and volume defect rates multiply rework costs tenfold. "Production parts differ in generation from prototypes" — component lot changes unverified, so prototype conclusions void.

Read metrics in pairs: first-pass yield against rework rate — first-pass alone is masked by "passed after rework"; cycle attainment against line-stop count — overtime heroics are not attainment; coverage counted by critical functions and boundary conditions, not by number of test points.

The most common is "fake yield": cherry-picked units, hand re-soldering, loosened limits, skipped hard-to-test items — the numbers look good and collapse once production lots and production shifts take over. The check is direct: where did the samples come from, are the limits the same as at volume, and was anything cherry-picked or hand-touched.

#### Process Solidification and Documentation
Moving from "engineer's feel" to "documented windows" is one of the core deliverables: work instructions (SOP) state each step; parameter windows state the upper/lower limits and how they are monitored; the control plan states what each station controls and how abnormalities are handled; error-proofing (poka-yoke) blocks human slips with fixture fool-proofing, barcode checks and software interlocks. The criterion is reproducibility: another shift, another operator, the same result. Three high-frequency traps: documents written but not executed (paper versus practice), parameter windows so wide they are no window at all, and error-proofing that guards people but not programs.

#### Pilot Samples, Materials and Tooling
Pilot conclusions hold only for conditions identical to volume, so three questions must be asked: are the materials production materials (same plant, same generation, same lot control), are the tooling and line production-grade, and are the people a shift trained the production way. Prototype materials are often small engineering samples, different from production lots in lot distribution and supply stability; pilot tooling is often rapid jigs, not equal to production fixtures in life, maintenance and consistency; mismatched fixtures and test stations turn "a line problem" into "a board problem". Any condition that differs from volume must be flagged and re-verified (see [[incoming-quality]], [[functional-eol-test]]).

#### Failure Criteria and Troubleshooting
Five typical failures: forced ramp (cutting to MP while PVT yield is flat), generation drift (production material, tooling or software differs from what was validated without re-verification), paper closure (closed without evidence), coverage gaps (conditions never run surface at the vehicle end), and capacity or supply breakpoints (cycle time or supply cannot support the scale-up).

Troubleshooting order: stratify defects by lot, station, shift, material lot and equipment to see where they concentrate; then walk the change log (material, tooling, program, software version); finally check limits and test coverage — are the limits the same as at volume, is there an untested boundary. A forced-ramp retrospective answers three questions: at which stage should this have been found, why was it missed, and why did the gate release.

Release rules (the project file governs): if MP yield stays below target, or a safety or functional failure appears, stop the line, review, go back for verification and re-check the same inventory; any yield obtained by cherry-picking, rework or loosened limits is treated as fake data.

#### When Not to Use It
Pure design iteration (design verification before EVT is R&D work, see [[v-model]]; NPI starts in the second half of DVT); this card covers "the bridge from design to volume", while day-to-day yield management belongs to [[yield-rework]]. Pure capacity expansion (process already frozen), one-off and small-batch custom builds (there is no volume to ramp), and a mature product moving to another line (historical data exists; go through change control and first-article confirmation) do not need a full NPI rerun.

#### Boundary: What This Card Covers
This card covers only the flow structure from "design freeze to stable volume": how stages are divided, how gates are set, how metrics are read, how failures are attributed. The end-to-end background is [[pcba-flow]]; the logic of design and verification is [[v-model]]; daily yield and rework are [[yield-rework]]; issue-closure lessons feed the quality loop, [[quality-loop]]; pilot data and serial-number traceability are [[traceability-mes]]; incoming material and lot control are [[incoming-quality]]; the end-of-line test station is [[functional-eol-test]]; deep development-phase verification is [[hil-testing]]; reliability test scheduling is [[reliability-testing]]; software release and pipelines are [[automotive-cicd]]. Vehicle-level production milestones and capacity planning belong to the nev atlas.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="NPI ladder: EVT design right, DVT design robust, PVT line capable, MP ramp — each stage's open-issue list must empty before advancing">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">NPI: the four-step ladder from design to volume</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="28" y="128" width="82" height="56" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="69" y="150" text-anchor="middle">EVT</text>
    <text font-size="12" x="69" y="166" text-anchor="middle">design right?</text>
    <rect x="116" y="108" width="82" height="76" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="157" y="134" text-anchor="middle">DVT</text>
    <text font-size="12" x="157" y="150" text-anchor="middle">design robust?</text>
    <rect x="204" y="88" width="82" height="96" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="245" y="114" text-anchor="middle">PVT</text>
    <text font-size="12" x="245" y="130" text-anchor="middle">line capable?</text>
    <text font-size="12" x="245" y="164" text-anchor="middle">production tooling</text>
    <rect x="292" y="68" width="82" height="116" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="333" y="98" text-anchor="middle">MP</text>
    <text font-size="12" x="333" y="114" text-anchor="middle">ramp up</text>
    <text font-size="12" x="333" y="130" text-anchor="middle">yield · cycle</text>
    <text font-size="12" x="333" y="146" text-anchor="middle">scale stepwise</text>
  </g>
  <path d="M 110 156 h 6 M 198 146 h 6 M 286 126 h 6" stroke="var(--gray-4)"/>
  <rect x="34" y="34" width="332" height="26" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="231" y="51" font-size="12" fill="var(--text-2)" text-anchor="middle">Discipline: an open-issue list that is not empty blocks the next stage</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="196" width="160" height="26" rx="6" fill="var(--surface)" stroke="var(--orange)"/>
    <text font-size="12" x="148.5" y="213" text-anchor="middle">forcing MP = scaling while sick, tenfold cost</text>
    <rect x="206" y="196" width="160" height="26" rx="6" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="258.1" y="199" text-anchor="middle">lot generation changes need re-verification</text>
  </g>
</svg>
```

### 一句话
NPI pushes the prototype to volume along "EVT → DVT → PVT → MP" — an open-issue list that is not empty blocks the next step; forcing MP from a mediocre PVT multiplies defect costs tenfold.

### 使用场景

**什么时候用**
- Planning introduction milestones and closure criteria for a new controller or platform
- Retrospectives of "great prototype, poor production"
- Closing DFM and test-coverage reviews in the pilot stage
- PVT-to-MP volume decisions (yield, cycle time and readiness)
- Grading an issue list and defining the "conditional release" convention
- Deciding what to re-verify when materials, tooling or software change

**什么时候不用**
- Verification of the design itself — the R&D functions of EVT/DVT
- Day-to-day yield management once volume is steady
- Pure capacity expansion or line duplication (same process)
- One-off and small-batch custom projects
- Routine line moves and first-article checks on mature products

### 主线位置
当前: 5
标题: Electronics manufacturing chain: bare board to delivery
说明: NPI is the closing flow of "delivery and ramp-up"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆

- vs **NPI versus the V-model**：the V-model frames "how to verify the design" (design left, verification right), NPI runs "the transition from design to volume" — NPI is the segment after the V closes and before volume.
- vs **PVT versus MP**：PVT "small batches under production conditions" (validation), MP "formal ramp" (scaling) — validating versus shipping.
- vs **Pilot yield versus volume yield**：pilot yield "a climbing curve" (low is allowed, but watch the trend and closure), volume yield "a stable target" — different stages, different criteria.
- vs **Yield ramp versus capacity ramp**：yield ramp means "more good units from the same input", capacity ramp means "more input, more output" — a quality curve and a quantity curve; the volume decision reads them separately.

### 选择题
A project "cut straight from PVT (yield 88%) to MP for the launch date", and volume defects then far exceeded expectations. The most NPI-faithful retrospective conclusion?
- A. PVT yield improves naturally later; no intervention needed
- B. The "issues closed before advancing" discipline was violated — a stalled yield means open problems remained; the root causes (DFM/tooling/parameter windows) should have closed at PVT before ramping
- C. The launch date takes priority; quality concedes
- D. Change the MP criterion from yield to output volume
答案: B
解析: NPI's core discipline is "close before advancing" — a PVT yield that will not climb signals unclosed problems, and forcing MP is scaling while sick; yield does not "improve naturally" (A), it just transfers the cost to volume.

### 接下来学什么

- [[yield-rework]] —— managing steady-state yield after ramp
- [[quality-loop]] —— NPI closure experience entering the quality loop
- [[pcba-flow]] —— the whole flow the introduction covers
- [[functional-eol-test]] —— the end-of-line gate to build during the pilot
- [[traceability-mes]] —— the traceability base for pilot data

### 来源
- New product introduction (NPI) flow guide (name reference)
- EVT/DVT/PVT stage management practice (name reference)
