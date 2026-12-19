## 045. Vehicle Project Management

- id: `project-management-role`
- 分类: `c35`

### 你可能会说

> "A car has thousands of parts and dozens of departments — what exactly does a project manager manage? Is it just scheduling?"

### 是什么

The vehicle project management role manages cross-departmental scheduling and gate reviews: the project manager manages milestones, deliverables and risks, not the technical scheme itself — whether a technical choice is right is owned by the specialist roles, and whether a milestone may pass is decided by a review the project manager organizes.

### 详解

- Milestones and gates are the two core tools of this role: vehicle development advances by milestone (concept, styling, engineering, prototype build, volume production, with names differing from company to company), and each milestone is one gate review — are the deliverables complete, are the metrics met, does every risk have a path to closure. The point of a gate is to stop a project that cannot go on as early as possible: the later a directional error is found, the greater the sunk cost (the stage division of the development process is in [[vehicle-development]]).
- "Managing deliverables" is the concrete form of "managing milestones": what the project manager holds is a cross-discipline deliverable matrix — the electromagnetic scheme, the simulation report, the test programme, the calibration report, the supplier approval record … each with an owning role and a due date. The third column of the matrix, the "red-line conclusion", is the one most easily missed: a project that tracks only whether a report was handed in will bury a conclusion that grazes the red line in an attachment. This matrix is not a table the project manager invented: ISO 9001:2015 "Quality management systems — Requirements" sets requirements for design and development review at each stage, while IATF 16949:2016 "Automotive quality management system" embeds the APQP advanced product quality planning and the PPAP production part approval process into the milestones — most of the gate's deliverable list comes from these two process languages, with the actual clauses following the text of the standards. Quantification also has to go into the matrix: the margin on a key metric must exceed the measurement uncertainty (engineering practice often takes ≥3%, or twice the repeatability, whichever is larger), and the deliverable completeness rate is required to be 100% — missing one item allows only a "conditional release", which keeps "almost complete" outside the door.
- Risk management has three steps: identification (which metrics are open, which assumptions are unverified), quantification (how far off, at what probability, at what cost) and response (add resources, lower a target, change the scheme — the last two must go back to the specialist roles for review). The project manager does status management of risk, not technical judgement — translating "I do not feel comfortable about this" into "which metric, how far off, who assesses it" is the key craft of this role.
- The interface tension with technical roles: technical roles want time and the project wants milestones, and healthy tension relies on data speaking — the cost of a delay and the cost of lowering a target are both put on the table and decided by the gate review. It is normal for a project manager not to know the numerical detail, but they must know how much work each deliverable means — otherwise a milestone becomes an empty promise.
- Boundaries: the development process itself (what is fixed at which stage, and why a later change costs more) belongs to [[vehicle-development]]; this entry covers how the project management function operates on that process; the language of quality processes (APQP advanced product quality planning, PPAP production part approval process) and the division of labor with the quality role are in [[quality-supplier-role]].

### 先知道

- Vehicle Development（见 [[vehicle-development]]）

### 别名

project manager、vehicle PM、project management engineer

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view, left to right: five development stages — Concept, Styling, Engineering, Prototype, SOP — with one gate review between neighbouring stages; each gate leads down by an orange dashed arrow to a criteria band that states what every gate checks: deliverables complete, targets met, risk path closable."><defs><marker id="mk-project-management-role-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-project-management-role-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-project-management-role-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-project-management-role-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-project-management-role-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-project-management-role-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="86" y1="103" x2="86" y2="120" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#mk-project-management-role-o)"/><line x1="162" y1="103" x2="162" y2="120" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#mk-project-management-role-o)"/><line x1="238" y1="103" x2="238" y2="120" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#mk-project-management-role-o)"/><line x1="314" y1="103" x2="314" y2="120" stroke="var(--orange)" stroke-width="1.3" stroke-dasharray="3 3" marker-end="url(#mk-project-management-role-o)"/><rect x="18" y="40" width="60" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="48" y="75.55" text-anchor="middle" fill="var(--text-2)">Concept</text><line x1="79" y1="71" x2="93" y2="71" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-project-management-role-b)"/><rect x="94" y="40" width="60" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="124" y="75.55" text-anchor="middle" fill="var(--text-2)">Styling</text><line x1="155" y1="71" x2="169" y2="71" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-project-management-role-b)"/><rect x="170" y="40" width="60" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="200" y="75.55" text-anchor="middle" fill="var(--text-2)">Eng.</text><line x1="231" y1="71" x2="245" y2="71" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-project-management-role-b)"/><rect x="246" y="40" width="60" height="62" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.4"/><text x="276" y="75.55" text-anchor="middle" fill="var(--text-2)">Prototype</text><line x1="307" y1="71" x2="321" y2="71" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-project-management-role-b)"/><rect x="322" y="40" width="60" height="62" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="352" y="75.55" text-anchor="middle" fill="var(--brand)">SOP</text><rect x="16" y="122" width="368" height="58" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.4"/><text x="200" y="155.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Gate check: deliverables, targets, risk path</text></g></svg>
```

### 一句话

The vehicle project manager manages three things: milestones (gate reviews stop a project that cannot go on as early as possible), deliverables (a cross-discipline matrix — owning role, due date and red-line conclusion) and risk (identification, quantification, response, with technical judgement handed back to the specialist roles) — "not managing the technical scheme" is not being an outsider, it is what lets a milestone review recognize only data and evidence.

### 演示注解


Figure note: Flow view — five stage gates, each checking deliverables, targets, risk.

Diagram: the new figure is a flow view, left to right, five development stages (Concept, Styling, Engineering, Prototype, SOP), with one gate review between neighbouring stages: an orange dashed arrow leads down from the gap between stages to a criteria band stating what every gate checks — deliverables complete, targets met, risk path closable. It draws only how the stages are chained and what a gate checks; the three columns of the deliverable matrix (owner, due date, red-line conclusion) and the three steps of risk management (identify, quantify, respond) were separate bands in the old figure and now live in the body text.

Removed from the old figure: the title at the top ("vehicle project management — owns stages, deliverables and risk"), the subtitle ("not the technical scheme: the scheme is the specialist role call, whether a stage passes is the review ruling"), the gate line ("one gate review per stage: deliverables complete, targets met, risks closable"), the deliverable-matrix band in the middle (its three columns — owner, due date, red-line conclusion — and the list of deliverables, with the note that red-line conclusions must be pulled out and reviewed on their own), the risk-steps band at the bottom (identify → quantify → respond), and the two notes ("the point of a gate: stop a project that cannot go on as early as possible — the later a directional error is found, the bigger the sunk cost" and "the stop option must be genuinely available: a gate that has never stopped a project has degraded into a rubber stamp") are no longer drawn — how a gate review runs, how to read the matrix, the no-overreach rule of risk management and the field test for a degraded gate are in the body points on those four topics.

Original note kept: node naming, gate set-up and deliverable lists differ by company process (traditional carmakers and new entrants differ quite a bit in node granularity); "concept to SOP" is a summary of the common mainline, and waterfall, iterative or hybrid project methods are not covered here. This entry describes the role function and is not personal career advice.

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

#### How a gate review is run

A typical gate review: the project manager collects the deliverables of each specialist role in advance (schemes, reports, test results) and consolidates them into a "metric achievement table + risk list"; in the review the specialist roles state item by item whether the target is met, how much margin there is and what is still open, and the project manager's role is to make those open items explicit — every open item needs an owner, a deadline and a path to closure; the conclusion is one of "release, conditional release, stop". The discipline of a gate lies in the "stop" option being genuinely available: if a gate has never stopped a project, it has degenerated into a rubber-stamping ceremony.

#### How to read the deliverable matrix

The matrix carries three columns of key information: the owning role (who delivers), the due date (when) and the red-line conclusion (does the deliverable contain a conclusion that grazes the line). The third column is the one most easily missed — a project that tracks only whether something was handed in, and not what the conclusion was, will bury the red line in an attachment until it blows up. The fastest window onto the management maturity of a project team is this matrix: has the red-line conclusion been singled out and taken to the meeting.

#### The "no overstepping" of the three risk steps

Identification and quantification are things the project manager can complete alone (the specialist roles supply the data); the response must go back to the specialist roles: adding resources is a project decision, while lowering a target and changing a scheme are technical decisions — the project manager can organize the review and push the decision forward, but cannot decide in place of a specialist role that "this target can be lowered". This line is isomorphic to the test role's "no responsibility for the scheme" ([[test-validation-role]]): both are role designs in which the process is owned at the top and the technical judgement stays separate.

#### Field criteria for a gate that has failed

The typical failure of a gate is not that "the review was not held" but that "it was held and never stopped anyone": milestone after milestone goes green and problems erupt together after volume production. The field criteria can be quantified — look back at the last five gate reviews: if the share of "stop" and "conditional release" conclusions is zero, the red-line conclusion has never been singled out for the meeting, and open items carry no owner or closure deadline, then two of these three being true is enough to declare the gate degenerated. The response is not to hold one more meeting but to restore three actions: make the red-line conclusion a must-pass item of the gate, put every open item on an owning role with a date, and write "stop" into the review conclusion as a legitimate option; prevention is to freeze the deliverable matrix and the gate criteria together at project kick-off, so that the definition is not patched up just before a milestone.

### 使用场景

**什么时候用**

- When reading news that "a project's SOP (start of production) is moved earlier or later", use milestones and gates to place it: which milestone moved, and which of the gate conditions is still open

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading SOP timing news</span><span class="mk-tag blue">map it to milestone and gate</span></div><div class="mk-row between"><span class="mk-tag gray">which milestone moved</span><span class="mk-tag gray">which condition is open</span></div></div>
```

- When assessing whether a process role suits you, use "manages milestones, not schemes" as a self-check: making open items explicit and letting data speak are a different set of muscles from technical depth

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Self-check for a process role</span><span class="mk-tag blue">process owned, technical separate</span></div><div class="mk-row between"><span class="mk-tag gray">make open items explicit</span><span class="mk-tag gray">do not decide for the specialists</span></div></div>
```

**什么时候不用**

- Do not take a project manager for a scheduling administrator: milestone gates, making red lines explicit and pushing risk decisions through are where this role's technical content lies — a project manager who only schedules is a warning sign of a project out of control

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">PM = scheduling</span><span>gates and risk are the substance</span></div><div class="mk-row between"><span class="mk-tag gray">open items must be explicit</span><span class="mk-tag gray">decisions must have a basis</span></div></div>
```

- Do not expect a project manager to judge the technical scheme for you: what they know is workload and process — take data to the matching specialist role for the question "does this scheme work"

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">ask the PM to judge the technical</span><span>process with the PM, technical in the role</span></div><div class="mk-row between"><span class="mk-tag gray">take data to the specialist</span><span class="mk-tag gray">the PM organizes the decision</span></div></div>
```

### 容易混淆

- vs **project management and the vehicle development process**：the process is the road, project management is how you drive on it — the stage division is in [[vehicle-development]], and this entry covers the way of managing.
- vs **project manager and product manager**：the project manager is answerable for milestones and deliverables (getting the thing done on time), the product manager for definition and priority (what car, for whom) — in startups the two boundaries may overlap, but the surfaces of responsibility differ.
- vs **risk management and issue management**：a risk has not happened yet and may happen (it needs a contingency), an issue has already happened (it needs a root cause and a correction) — on a gate list the two are listed separately.

### 选择题

At a gate review a specialist role reports that "one NVH metric is sitting on the limit" and proposes lowering the limit to release it. By this entry's boundary of responsibility, what is the correct next step?

- A. The project manager organizes the relevant specialist roles (NVH, vehicle performance) to review the technical cost of lowering the limit and settles it on the conclusion of that review — the technical judgement goes back to the specialist roles, the process is owned by the project manager
- B. The project manager weighs the project timeline and decides to lower the limit directly
- C. Release it and see whether users complain after the car is delivered

答案: A

解析: Lowering a target is a technical decision and must go back to the specialist roles for review (how much cost, how much experience, how much risk it trades) — the project manager's value is making this decision explicit and procedural, not deciding in place of the specialist roles; B oversteps (replacing data with an "I do not feel comfortable" hunch); C throws away the "stop and deal with it" option and the gate degenerates into rubber-stamping — exactly the degeneration this entry warns against.

### 告诉 AI

Explain the "vehicle project manager" as "managing milestones, deliverables and risks, not the technical scheme": milestones and gates — development advances by milestone and each milestone is one gate review (deliverables complete, metrics met, risks closable), and the point of a gate is to stop a project that cannot go on as early as possible; the deliverable matrix — owning role, due date and red-line conclusion, with the red-line conclusion singled out for the meeting; the three risk steps — identification, quantification and response (lowering a target or changing a scheme must go back to the specialist roles for review). The tension with technical roles is settled by data speaking. Boundaries: the stage division of the development process belongs to 280 vehicle-development, the separation of duties in the test role is in 835 test-validation-role, and the language of quality processes belongs to 845 quality-supplier-role.

### 接下来学什么

- [[quality-supplier-role]] —— next in the main line: the quality and supplier management role — the other owner of process language
- [[vehicle-development]] —— a look back: which process the milestones hang on, and what is fixed at which stage
- [[test-validation-role]] —— an echo: the same role design of "the process owned at the top, the technical kept separate"
