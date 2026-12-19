## 040. Test & Validation Engineer

- id: `test-validation-role`
- 分类: `c35`

### 你可能会说

> "For a scheme the design side says is fine, why should I believe it? What are those cars at the proving ground and those parts on the bench actually proving?"

### 是什么

The test and validation role is "proving it works", not "making it work": bench testing, vehicle testing, reliability and failure analysis — the design role gives the scheme and the test role gives the evidence; the completeness of the evidence chain is this role's boundary of responsibility.

### 详解

- The three tiers of test object are in essence an exchange between confidence and cost: the bench (e-drive assembly benches and battery benches — controllable, repeatable and accelerable, measuring single-point performance and durability), the whole vehicle (the proving ground: durability road spectrum, high and low temperature, braking and handling stability, measuring system matching), and road testing with the collection of user operating conditions (measuring the real distribution). Going up the tiers, the environment becomes more real, single-point control weaker and the cost higher — designing the programme is exactly spreading "what has to be proved" across "at which tier to prove it".
- The general method of reliability testing is acceleration: harsher temperature, humidity, vibration spectrum and cycle counts compress ten years of use into a few months of testing — on the premise that the acceleration model holds and does not introduce failure modes that would not occur in use. The criteria and results of reliability testing ultimately serve two downstream consumers: warranty commitments and safety regulation.
- Failure analysis is the other half of the loop: when a failure appears in testing or on the market side (a broken shaft, demagnetization, falling insulation, an abnormal battery), the test and validation role leads the root-cause analysis — insufficient design margin, a drifting material batch or a process deviation — and the conclusion feeds back into the design rules and the DFMEA (design failure mode and effects analysis: going item by item through how the design could fail and how severe the consequence would be). The quality of the failure loop decides whether the same class of failure will happen again.
- The professional boundary of "proving it works": the test role does not carry the responsibility for whether the scheme is right, it carries the completeness of the evidence chain — whether the test items cover the standard and the customer agreement (for example the type-test framework of GB/T 18488-2024 "Drive motor system for electric vehicles": the full set of assessment tests a standard requires of a type-approved product), whether the criteria have a basis, whether the data is traceable, whether failures are closed with an attribution. This boundary is what makes the test role "the last one to tell the truth" in a project.
- Boundaries: the technical content and the definition of operating conditions of each kind of test belong to the technical topics (crash and ratings to [[crash-testing]], the assessment basis for motors to [[motor-evaluation]], charging and thermal-safety tests to the Charging & Thermal topic); this entry covers the responsibility structure and the methodology of the role, and does not repeat test technology itself.

### 先知道

- Traction Motor Evaluation Metrics（见 [[motor-evaluation]]）
- Vehicle Safety（见 [[vehicle-safety]]）

### 别名

test engineer、validation engineer、testing engineer、DV/PV testing

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view, four links top to bottom: plan (test items tied to the standard or the customer agreement) → run (sample state, test conditions, raw data) → read (pass or fail, and a margin that outweighs the uncertainty) → failure loop (root cause fed back into the design rules and the DFMEA), with the last link returning along a dashed line on the right to the start of the chain (into the next round of planning); the bottom holds only the boundary line: own the evidence chain, not the scheme."><defs><marker id="mk-test-validation-role-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-test-validation-role-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-test-validation-role-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-test-validation-role-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-test-validation-role-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-test-validation-role-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="360" y1="176" x2="378" y2="176" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="378" y1="176" x2="378" y2="48" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="378" y1="48" x2="361" y2="48" stroke="var(--brand)" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#mk-test-validation-role-b)"/><text x="188" y="18" text-anchor="middle" font-weight="600" fill="var(--text-2)">Proving it works, not making it work</text><rect x="16" y="30" width="344" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="188" y="51.2" font-size="12" text-anchor="middle" fill="var(--text-2)">① Plan: items tied to standard or customer spec</text><line x1="188" y1="65" x2="188" y2="72" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-test-validation-role-b)"/><rect x="16" y="73" width="344" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="188" y="94.2" font-size="12" text-anchor="middle" fill="var(--text-2)">② Run: sample state, conditions, raw data</text><line x1="188" y1="108" x2="188" y2="115" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-test-validation-role-b)"/><rect x="16" y="116" width="344" height="34" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="188" y="137.2" font-size="12" text-anchor="middle" fill="var(--text-2)">③ Read: pass/fail, margin vs uncertainty</text><line x1="188" y1="151" x2="188" y2="158" stroke="var(--brand)" stroke-width="1.5" marker-end="url(#mk-test-validation-role-b)"/><rect x="16" y="159" width="344" height="34" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="188" y="180.2" font-size="12" text-anchor="middle" fill="var(--brand)">④ Loop: root cause → design rules, DFMEA</text><text x="188" y="213" font-size="12" text-anchor="middle" fill="var(--text-3)">Boundary: own the evidence chain, not the scheme</text></g></svg>
```

### 一句话

The test and validation role carries the evidence chain, not the rightness of the scheme: whether the test items covered it, whether the criteria have a basis, whether the data is traceable, whether failures are closed with an attribution — "making it work" is the design role's business and "proving it works" is the test role's; bench, proving ground and road testing are an exchange between confidence and cost, and failure analysis feeds every lesson back into the design.

### 演示注解


Figure note: Flow view — four links of evidence: plan, run, read, loop.

Diagram: the new figure is a flow view, four links top to bottom — plan (test items tied to the standard or the customer agreement) → run (sample state, test conditions, raw data) → read (pass or fail, and a margin that outweighs the uncertainty) → the failure loop (root cause fed back into the design rules and the DFMEA), with the last link returning along a dashed line on the right to the start of the chain (the conclusion feeds the design rules and the next round of planning); the bottom holds only the boundary line. It answers only "how much evidence is enough", and does not unfold how the three test tiers divide their work.

Removed from the old figure: the three-tier test band in the middle (bench — controllable, repeatable and accelerable, measuring single points; proving ground — durability road spectrum, high and low temperature, measuring system matching; road testing — the real user distribution) and its note "three tiers of testing: confidence traded against cost"; the stand-off boxes at the top ("design role · makes it work" / "test role · proves it works") with their two lines "answerable for whether the scheme is right / answerable for a complete evidence chain"; the note in the failure band "attribute to an actionable level — operator error without changing the process is no attribution"; and the official-basis box at the bottom ("the intelligent connected vehicle test driver is on the list of new occupations, July 2024") are no longer drawn — how the tiers divide the work and why a criterion carries its measurement uncertainty are in the body points on the tiers and on the evidence chain, the three-way routing of a root cause (design rules / incoming inspection / process control) and the feedback into the DFMEA are in "Failure analysis: turning the tuition fee into a rule", and the new-occupation information is in the "Prompt for AI" section and the sources at the end.

Original note kept: the three-tier division of testing is the common industry structure, and the tier names (DV, PV and so on) and the project set-up differ from company to company; the "compression ratio" of accelerated testing varies with the object and the failure mechanism, so no concrete figure is given here. New-occupation information follows the official releases of the Ministry of Human Resources and Social Security (the July 2024 batch); this entry describes the methodology of the role and is not personal career advice.

### 主线位置

当前: 4

标题: Where this term sits in the "Career & Skills Map" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Organization first —— how OEMs, suppliers and startups divide up
2. How a motor is designed —— the motor design role and the system integration role
3. Specialist technical roles —— thermal management, NVH and control software
4. Validation and process roles —— test, project management and quality
5. Check yourself —— capability items and the basis for self-assessment
6. How to get in —— the path of a role switch and skill transfer

### 正文分点

#### The evidence chain that "proves it works"

From a drawing to volume production, the test role has to build an evidence chain for one assembly: the programme (test items and criteria — each of which can be pointed back to a national standard or a customer technical agreement) → execution (sample state, test conditions, raw data) → reading (pass or fail, how much margin) → the failure loop (where there is a failure there must be a root cause and an improvement). The value of the evidence chain lies in traceability: when a problem appears on the market three years later, looking back along this chain locates which link was not covered at the time. This is also why document discipline weighs heavier on the test role than on most roles — the evidence chain is made of documents.

A criterion also has to carry its measurement uncertainty. Take an e-drive assembly efficiency test: the torque and speed channels are usually calibrated to ±0.5% of full scale and the coolant temperature held within ±2 °C; by engineering convention, a measured margin smaller than twice the repeatability (or smaller than the measurement uncertainty) carries insufficient statistical confidence for a "pass" — more tests or a more accurate bench are needed, not a nudge of the number towards the limit. Conversely, a report that states only "pass" and gives neither the measurement conditions nor the uncertainty should be treated at review as a missing link in the evidence chain.

#### How the three tiers divide the work

The bench answers "does the single point hold": assembly performance, efficiency and durability are measured under controllable conditions, accelerable and repeatable, and it is the fastest tier at finding problems. The proving ground answers "does it hold as a whole": durability road spectrum (strengthened bad roads, the high-speed oval), high and low temperature, braking and handling stability — parts that are all good at single points can still go wrong when the system is matched. Road testing answers "does it hold in the user's hands": the distribution of real operating conditions (charging habits, climate, road conditions) and how it differs from the bench assumptions. The question in designing the programme is in essence one of resource allocation: what must go on the bench, what must go into the car and what can be replaced by simulation — decided by the test role together with the design role and project management ([[project-management-role]]).

#### Failure analysis: turning the tuition fee into a rule

The output of failure analysis is not "fix this one unit" but "the same class will not happen again": once the root cause is located in design margin, material batch or process deviation, the corresponding remediation goes into the design rules, incoming inspection or process control respectively — this routing action turns a single-point failure into a system improvement. The discipline of failure analysis is to "attribute it to an actionable level": attributing it to "operator error" without changing the process amounts to no attribution at all. The quality role's three-stage failure account (incoming, process, after-sales, [[quality-supplier-role]]) joins up with the test role's failure loop here.

### 使用场景

**什么时候用**

- When judging "is validation enough", ask the four questions of the evidence chain: is the programme covered, do the criteria have a basis, is the data traceable, is the failure loop closed

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Assessing validation adequacy</span><span class="mk-tag blue">four questions of the chain</span></div><div class="mk-row between"><span class="mk-tag gray">coverage, criteria, trace, loop</span><span class="mk-tag gray">fill whichever link is missing</span></div></div>
```

- When reading carmakers' claims about "validation mileage and validation intensity", use the three tiers to place them: bench acceleration, proving-ground road spectrum and road testing each have their own probative force

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading validation claims</span><span class="mk-tag blue">place them on three tiers</span></div><div class="mk-row between"><span class="mk-tag gray">bench: single point</span><span class="mk-tag gray">road: real distribution</span></div></div>
```

**什么时候不用**

- Do not take "the test passed" for "proved correct": a test can only prove that no problem was found under the conditions that were tested — risk beyond the coverage has to be backed by design margin and safety mechanisms

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">tested = proved correct</span><span>answerable only for tested conditions</span></div><div class="mk-row between"><span class="mk-tag gray">beyond coverage: margin</span><span class="mk-tag gray">safety mechanisms back it up</span></div></div>
```

- Do not let the test role also do the remediation design of "making it work": separated duties are the premise of credible evidence — fixing it yourself and validating it yourself breaks the evidence chain

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">fix it and validate it yourself</span><span>separated duties are the premise</span></div><div class="mk-row between"><span class="mk-tag gray">remediation: design</span><span class="mk-tag gray">re-validation: test</span></div></div>
```

### 容易混淆

- vs **the test role and the design role**：one gives evidence, the other gives the scheme — separated duties are not departmental politics but the structural premise of credible evidence.
- vs **verification and validation**：verification answers "was it built as designed", validation answers "does what was built meet the need in use" — two questions, two sets of methods.
- vs **testing and failure analysis**：testing works through the programme to find "is there a problem", failure analysis finds "why" for a problem that has already happened — the former is routine, the latter is the loop.

### 选择题

An e-drive assembly passes its bench durability test, and three months after installation in a vehicle the reducer starts to whine. Under this entry's framework of responsibility, which handling best fits "closing the failure loop"?

- A. Failure analysis locates the root cause (design margin, material batch or process deviation), the conclusion is routed to design rules, incoming inspection or process control, and the programme is traced back for coverage gaps
- B. Replace the whining reducer and keep watching
- C. The bench passed, so this must be a user problem

答案: A

解析: Closing the loop requires "attributing to an actionable level plus tracing back the evidence chain" — only when the same class of failure does not happen again is the loop closed; tracing back the programme can also uncover a coverage gap between "bench conditions and the real distribution of use". B is a repair, not a loop; C concludes before any root-cause analysis, which is exactly a failure of the "tell the truth" link that the test role exists to hold.

### 告诉 AI

Explain the "test & validation engineer" as "proving it works, not making it work": three tiers of test object — the bench (controllable, repeatable and accelerable, measuring single points), the proving ground (durability road spectrum and high and low temperature, measuring system matching) and road testing (the real user distribution) — with the tiers an exchange between confidence and cost; reliability compresses time through accelerated testing (on the premise that the acceleration model holds); failure analysis attributes a failure to an actionable level and feeds it back into the design rules and the DFMEA. The test role carries the completeness of the evidence chain (coverage, criteria, traceability, loop), not the rightness of the scheme. The intelligent connected vehicle test driver has entered the national list of new occupations (released in July 2024 by the Ministry of Human Resources and Social Security and two other authorities). Boundaries: crash testing belongs to 320 crash-testing, the assessment basis of motors to 210 motor-evaluation, and the DV/PV responsibility of the system integration role to 815 edrive-system-role.

### 接下来学什么

- [[project-management-role]] —— next in the main line: the vehicle project manager — how milestones and gates string the deliverables of every role together
- [[motor-evaluation]] —— a look back: where the test criteria come from — the assessment framework for motors
- [[crash-testing]] —— an echo: the most complete sample of validation methodology in the safety domain

### 来源

- Economic Information Daily (republished by Xinhua), "Intelligent connected vehicle test driver: guarding the 'first gate' of automated driving safety" (2024-10-08; the occupation is one of the 19 new occupations released in July 2024 by the Ministry of Human Resources and Social Security and two other authorities)：https://www.news.cn/20241008/a8cfc04e5a6c4fb996c4542497051b57/c.html
- National Standards Full-Text Public Service Platform search page: GB/T 18488-2024 "Drive motor system for electric vehicles" (current version; the standard anchor for the assessment items and criteria of an assembly)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=18488
