## 834. Design Review

- id: `design-review-process`
- 主题: `t8`

### 你可能会说

> Isn't a review just "everyone listens to a presentation"? Then why do problems still slip through?

### 是什么
The design review is a stage gate: inputs (specs and assumptions), check-chain evidence (magnetic/thermal/mechanical/life), DFM sign-off, and the risk list — passing the gate is the only ticket to the next stage; it judges evidence and footings, not confidence and rhetoric. Why it deserves its own card: once a review becomes a briefing, every margin computed upstream loses its release criterion.

### 别名
Concept review、Stage gate、Gate review、DR (Design Review)

### 正文分点
#### Gate placement
Set gates along a V model: the left side expands the design layer by layer (requirements → specifications → concept → detailed design → outputs) and the right side closes verification layer by layer (unit verification → component test → system test → vehicle), with each gate the joint between the two. Four gates:
- Specification review: input is the requirements table, output the specification table (duty, duty cycle, margins and verification method), criterion that every requirement has a measurable specification (see [[requirements-and-specs|Requirements and Specifications]]).
- Concept review: input is the option comparison (slot-pole, magnet, cooling, structural route — see [[slot-pole-combination|Slot-Pole Combination]]), output the selection rationale and risk list, criterion that the concept covers the specifications and each risk has a mitigation and an owner.
- Detailed-check review: input is the evidence and assumption list from the magnetic, thermal, mechanical and life chains, output the check conclusions and margin summary, criterion that every specification has margin and every assumption has a basis.
- Output review: input is the complete drawing, BOM and agreement package plus DFM sign-off (see [[design-output-bom-drawings|Design Outputs]]), output the release verdict and key-characteristic list, criterion that the three asks — make, buy, inspect — all pass.
Every gate must state its "input — output — criterion"; a gate that only records "passed / not passed" without criteria has degenerated into a briefing.

#### What goes in (evidence grading)
Review inputs are graded: grade A is measurement or a type test run to a standard; grade B is simulation or calculation with complete input footings (material state, boundary conditions, model version, mesh and convergence); grade C is analogy and experience. The rule is hard: only A/B are admissible; C may enter only as an "assumption" parked in a verification plan (owner + deadline), never as a release basis.
Input checklist: check reports (with footings and revisions, across the magnetic/thermal/mechanical/life chains), signed DFM checklists, supplier capability confirmations, the risk and assumption list, change records, and the test plan. Footings are unified first: when two reports disagree on the same figure, check whether duty, cooling conditions and material state share one footing instead of comparing which report is thicker — "should be fine" is not a review input.

#### Criteria and verdicts (with a quantified example)
A verdict has exactly three values: pass, pass-with-conditions, fail — "in principle pass" does not exist. Quantify with the margin ratio: margin ratio = (limit − computed value) ÷ limit; common engineering thresholds are ≥10% pass, 0–10% conditional, <0 fail (typical engineering practice, adjusted with project risk).
Worked example (an 11 kW / 3000 r/min auxiliary-drive motor; rated torque T = 9550 × 11 ÷ 3000 ≈ 35.0 N·m):
1) Thermal: computed winding rise 92 K against the F-class limit 105 K → margin ratio = (105 − 92) ÷ 105 = 12.4% ≥ 10% → pass.
2) Bearings: computed L10h 19500 h against a 20000 h target → margin ratio = (20000 − 19500) ÷ 20000 = 2.5% → conditional.
3) Critical speed: first critical 19500 r/min against a 16000 r/min maximum operating speed → safety factor = 19500 ÷ 16000 = 1.22 < 1.25 → conditional.
4) Air-gap non-uniformity: 0.06 mm ÷ 0.70 mm = 8.6% ≤ 10% → pass.
Verdict: pass-with-conditions — thermal and air gap clear the threshold, bearings and critical speed fall in the 0–10% band, and the weakest item sets the verdict; no weighted average. Two conditions: (a) fit the next bearing size up and recompute L10h ≥ 22000 h (the 20000 h target plus 10%); (b) add an intermediate support or stiffen the shaft system so the first critical reaches ≥ 20000 r/min (1.25 × 16000). Both need an owner, a deadline and a re-review evidence number; the next stage stays closed until the conditions close.
If neither is changed, the verdict should be "fail" — exactly the case a review exists to stop: the machine "feels fine" while one item lacks margin, and the problem only surfaces at prototype stage.

#### Review records and release
Minutes carry at least five elements: the verdict (three values), the item-by-item margins and criteria, open items, owners, deadlines, and evidence numbers (report number + revision). Signatories are design, analysis, process, quality and the project manager, and no signature date may fall after purchase orders or tooling release — otherwise it is a retroactive signature.
Closing a conditional pass requires new evidence, not a note saying "handled"; only then does the next stage open. Any change after the review follows [[change-management-design|Change Management]]; changes touching safety, performance targets or key characteristics re-open the gate rather than adding a line to the old minutes.

#### Failure modes and field criteria
- Single-point simulation instead of full duty: only the rated point was computed. Criteria: the prototype exceeds limits at an unchecked operating point (e.g. winding rise above 105 K at a high-speed field-weakening point, or current beyond the limit at peak torque).
- Experience as evidence: criteria: minutes contain "we always did it this way" with no A/B evidence; similar failures recur in later projects.
- Briefing instead of review: criteria: minutes hold only conclusions, with no open items, owners or deadlines; the same problem recurs within three months.
- Retroactive gate signatures: criteria: signature dates after purchase or tooling release, or changes implemented without review.
- Inconsistent input footings: criteria: two reports differ by >5% on the same figure (typical value), and the cause is usually a different material state or cooling condition.
- Non-measurable criteria: a conclusion says "performance meets requirements" without the matching figure and limit. Criteria: every conclusion traces to a standard clause or a calculation-note entry; if it cannot, it goes back.
- A reverse criterion: the same failure class recurring across several projects means the corresponding gate has failed — fix the process (checklists and criteria), not the person.

#### Common variants (typology)
Review forms cannot substitute for one another:
- Stage-gate review: purpose is release / no release; input is the stage deliverables; verdict is three-valued; cadence is once per stage — the backbone of formal product development.
- Peer review: purpose is technical fault-finding; input is design documents and calculations; output is a comment list, not a release; cadence is on demand — good for early concepts and hard problems.
- Design review board (DRB): purpose is cross-discipline decision; input is the disputed point and alternatives; output is a decision; cadence is on major disagreement — good for platform/architecture trade-offs.
- Quality audit: purpose is checking process compliance; input is process records; verdict is conform / non-conform; cadence is periodic — it cannot replace technical review.
Three more dimensions: internal review versus joint review with customer/supplier (joint reviews must pre-align footings and evidence format, or each side talks past the other); document review versus physical review (the former is early and cheap, the latter late and costly but catches manufacturing deviations — a complete process has both); lightweight checklist versus formal minutes (grade by risk: safety parts and new platforms formal, minor changes by checklist).

#### How to use the standard clauses
- GB/T 19001-2016 Quality Management Systems — Requirements, 8.3.4 "Design and development controls": the organisation shall plan and control the design process, perform review, verification and validation activities, and define responsibilities and authorities — the basis for review as an institutional action; 8.3.5 "Design and development outputs" requires outputs to meet inputs and include acceptance criteria, and is the source of the output-review checklist.
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: technical requirements and test methods for automotive drive motor systems, the method source for grade-A verification evidence; the review checks that tests were run to it.
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: temperature-rise limits (resistance method: B class 80 K, F class 105 K, H class 125 K), the criterion for thermal evidence.
- GB/T 10068-2020 vibration measurement and limits, GB/T 10069.1-2006 noise measurement method: criteria and methods for mechanical and NVH evidence.
- Standard revisions must propagate into the review checklist: for example, temperature-rise limits change with the GB/T 755 revision, and judging a new design against an old limit produces a wrong verdict; the checklist must cite "standard number + year", not just the standard name.

Boundary: this card covers only how review gates are placed, what evidence goes in, how a verdict is reached and recorded; how each magnetic/thermal/mechanical check is computed belongs to its check card, package completeness to [[design-output-bom-drawings|Design Outputs]], changes to [[change-management-design|Change Management]], DFM to [[dfm-motor-design|DFM in Motor Design]], and prototype iteration to [[case-c-prototype-iteration|Case C]].


### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flowchart (one view per figure: flow): four review gates in sequence along the design chain — specs, concept, checks, outputs; each gate opens only to footed evidence, and the verdict is pass, conditional pass or fail">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="24" y1="118" x2="362" y2="118" stroke="var(--gray-4)" stroke-width="2"/>
    <path d="M358 112 L370 118 L358 124 Z" fill="var(--brand)"/>
    <rect x="58" y="98" width="12" height="40" rx="2" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="146" y="98" width="12" height="40" rx="2" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="234" y="98" width="12" height="40" rx="2" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="1.6"/>
    <rect x="322" y="98" width="12" height="40" rx="2" fill="var(--brand)" fill-opacity=".18" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="64" y="74" text-anchor="middle" fill="var(--text)">Specs</text>
    <line x1="64" y1="80" x2="64" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="152" y="74" text-anchor="middle" fill="var(--text)">Concept</text>
    <line x1="152" y1="80" x2="152" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="240" y="74" text-anchor="middle" fill="var(--text)">Checks</text>
    <line x1="240" y1="80" x2="240" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="328" y="74" text-anchor="middle" fill="var(--text)">Outputs</text>
    <line x1="328" y1="80" x2="328" y2="98" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="64" y1="166" x2="64" y2="142" stroke="var(--green)" stroke-width="1"/>
    <path d="M59 145 L64 138 L69 145 Z" fill="var(--green)"/>
    <line x1="152" y1="166" x2="152" y2="142" stroke="var(--green)" stroke-width="1"/>
    <path d="M147 145 L152 138 L157 145 Z" fill="var(--green)"/>
    <line x1="240" y1="166" x2="240" y2="142" stroke="var(--green)" stroke-width="1"/>
    <path d="M235 145 L240 138 L245 145 Z" fill="var(--green)"/>
    <line x1="328" y1="166" x2="328" y2="142" stroke="var(--green)" stroke-width="1"/>
    <path d="M323 145 L328 138 L333 145 Z" fill="var(--green)"/>
    <rect x="30" y="166" width="340" height="34" rx="4" fill="var(--green)" fill-opacity=".1" stroke="var(--green)" stroke-width="1.6"/>
    <text x="200" y="188" text-anchor="middle" font-size="12" fill="var(--text-2)">Flowchart: gates admit footed evidence only</text>
    <text x="200" y="214" text-anchor="middle" font-size="12" fill="var(--text-3)">Verdict: pass / conditional / fail</text>
  </g>
</svg>
```

### 一句话
Four gates in a row; each opens only to footed evidence.

### 使用场景
**什么时候用**
- Stage nodes deciding "can we proceed"
- Project retrospectives tracing which gate was skipped
- New teams establishing a design process and gate list

**什么时候不用**
- How specific checks run — the check cards
- How changes are managed — see [[change-management-design|Change Management]]
- How outputs are completed — see [[design-output-bom-drawings|Design Outputs]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's process gates: each stage trades evidence for passage

1. Set the gates —— four stages, four gates
2. Fix the inputs —— reports, sign-offs, risk list
3. Fix the criteria —— evidence mapped to specs
4. Probe the footings —— where review earns its value

### 容易混淆
- vs **Technical discussion meeting**：discussions may wander and produce no verdict; reviews are gates with bounded conclusions — running reviews as discussions is a classic failure.
- vs **Quality audit**：audits check "was the process followed"; reviews check "does the design stand" — different objects.
- vs **Check reports**：reports are the review's evidence inputs; a beautiful report does not equal a pass — footings and assumptions still get probed.

### 选择题
In review, the designer says "the thermal margin should be fine, we always did it this way". The correct handling?
- A. Pass on experience
- B. Request footed check evidence (duty, material state, criteria) before deciding
- C. Reject the design outright
- D. Let a process engineer sign in place of the check
答案: B
解析: Reviews judge evidence and footings: "we always did it this way" is experience, not evidence; missing footing means requesting it. A leaves the risk with the project, C overreacts, D signs the wrong object.

### 接下来学什么
- [[change-management-design]] —— what flow changes take after review
- [[case-c-prototype-iteration]] —— prototype-stage iteration and verification loops

### 来源
- GB/T 19001-2016 Quality Management Systems — Requirements, 8.3.4 "Design and development control": General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 19001-2016 Quality Management Systems — Requirements, 8.3.5 "Design and development outputs": General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation / Standardization Administration of China, 2025 (temperature-rise limits)
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 10069.1-2006 Measurement of Airborne Noise Emitted by Rotating Electrical Machines and the Limits — Part 1: Method of Measurement: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2006
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: State Administration for Market Regulation / Standardization Administration of China, 2024 (published and effective 2024-05-28)
