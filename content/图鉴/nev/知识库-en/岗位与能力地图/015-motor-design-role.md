## 015. Motor Design Engineer

- id: `motor-design-role`
- 分类: `c34`

### 你可能会说

> "What does a motor design role at a carmaker actually design — is it just running electromagnetic simulations all day?"

### 是什么

The motor design engineer owns the whole path from the electromagnetic concept to the structural drawings: electromagnetics, structure, thermal, materials and process — five disciplines crossing on one and the same drawing, move one and the whole body shifts — and what this role delivers is the concept, the simulation reports and the test plan, not the prototype itself.

### 详解

- How the five disciplines cross: electromagnetics sets the slot-pole combination and the magnetic circuit, structure sets rotor stiffness and air-gap retention, thermal sets the cooling path and the insulation class, materials set the choice of electrical steel and magnets, and process sets the winding form and manufacturability. Change one slot-pole combination and all five are rearranged — motor design is essentially a multi-objective compromise, not a single-point optimization, and the skill being judged is whether you can watch where the margin is being spent (for the basis on how the metrics constrain each other see [[motor-evaluation]]).
- The deliverables list: the electromagnetic concept (slot-pole combination, magnetic circuit and performance estimate), simulation reports (electromagnetics, thermal, structure and NVH, each with its own system), drawings and bill of materials, and the test plan (test items and acceptance criteria). Building the prototype and running the tests belong to downstream roles (process, test) — this role answers for "whether the concept is right", not for "whether it has been built".
- Where the exam comes from: GB/T 18488-2024 "Drive motor systems for electric vehicles" is the appraisal framework for traction motors — 30-minute continuous torque and power (an item added in the 2024 edition), peak duration (10 s for M1/N1 categories), efficiency and the share of the high-efficiency operating area — and the performance the design promises has to land in this exam in the end. The key difference from industrial motors lies in the operating basis: industrial motors are appraised on rated continuous operation, while vehicle motors use the dual basis of "peak + continuous", plus the automotive-grade constraints of a wide temperature range, vibration and electromagnetic compatibility, and the way design margin is allocated differs accordingly.
- Interfaces with adjacent roles: hand loss and heat data to the thermal management role ([[thermal-role]]), interface dimensions and the performance envelope to the system integration role ([[edrive-system-role]]), the test conditions and criteria to the test role ([[test-validation-role]]), and align on electromagnetic force waves with the NVH role — this role owns "the part itself", and once the drawing is out it takes this set of interfaces to turn a concept into an assembly.
- Boundaries: the technical principles of the motor itself (why a PMSM is efficient, why hairpin windings cut copper loss, why oil cooling raises continuous power) belong to the "E-Drive & Motor" topic ([[pmsm]], [[hairpin-motor]], [[oil-cooled-motor]]); this entry only covers what this role does, what it delivers and what it is examined against.

### 先知道

- PMSM（见 [[pmsm]]）
- Traction Motor Evaluation Metrics（见 [[motor-evaluation]]）

### 别名

motor design engineer、electromagnetic design engineer、traction motor design

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: electromagnetics, structure, thermal, materials and process flow into one drawing where the compromise is closed, and four deliverables flow out — EM concept, simulation reports, drawings and BOM, and the test plan."><defs><marker id="mk-motor-design-role-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-motor-design-role-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-motor-design-role-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-motor-design-role-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-motor-design-role-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-motor-design-role-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="30" y="24" width="340" height="40" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/><text x="200" y="48.2" font-size="12" text-anchor="middle" fill="var(--text-2)">EM · Structure · Thermal · Materials · Process</text><line x1="90" y1="66" x2="90" y2="82" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><line x1="145" y1="66" x2="145" y2="82" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><line x1="200" y1="66" x2="200" y2="82" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><line x1="255" y1="66" x2="255" y2="82" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><line x1="310" y1="66" x2="310" y2="82" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><rect x="60" y="84" width="280" height="40" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="108.55" text-anchor="middle" font-weight="600" fill="var(--on-brand)">One drawing, one compromise</text><line x1="200" y1="126" x2="200" y2="134" stroke="var(--brand)" stroke-width="1.6"/><line x1="56" y1="134" x2="344" y2="134" stroke="var(--brand)" stroke-width="1.6"/><line x1="56" y1="136" x2="56" y2="154" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><rect x="12" y="156" width="88" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="56" y="178.2" font-size="12" text-anchor="middle" fill="var(--brand)">EM concept</text><line x1="152" y1="136" x2="152" y2="154" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><rect x="108" y="156" width="88" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="152" y="178.2" font-size="12" text-anchor="middle" fill="var(--brand)">Sim reports</text><line x1="248" y1="136" x2="248" y2="154" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><rect x="204" y="156" width="88" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="248" y="178.2" font-size="12" text-anchor="middle" fill="var(--brand)">Drawings/BOM</text><line x1="344" y1="136" x2="344" y2="154" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-motor-design-role-b)"/><rect x="300" y="156" width="88" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.2"/><text x="344" y="178.2" font-size="12" text-anchor="middle" fill="var(--brand)">Test plan</text></g></svg>
```

### 一句话

The motor design engineer is the role where "five disciplines cross on one drawing": electromagnetics, structure, thermal, materials and process pull at each other, and what it delivers is the concept, the simulation reports and the test plan; the vehicle exam is the dual basis of "peak plus continuous" (GB/T 18488-2024), unlike the industrial motor intuition of "rated continuous" — to understand this role, first understand where its compromise happens.

### 演示注解


Figure note: Flow view — five disciplines settle on one drawing, four deliverables out.

Diagram: the new figure is a flow view — electromagnetics, structure, thermal, materials and process flow into "one drawing", where the compromise is closed, and four deliverables flow out (EM concept, simulation reports, drawings and BOM, test plan). It answers only "what this role hands over", and does not unfold the parameters of each discipline.

Removed from the old figure: the items under each discipline (slot-pole combination and magnetic circuit for electromagnetics; rotor stiffness and air-gap retention for structure; cooling path and insulation class for thermal; electrical steel and magnet choice for materials; winding form and manufacturability for process), the note "change one slot-pole combination and all five rearrange", and the two notes at the bottom — "exam: GB/T 18488-2024, dual peak + continuous basis, 30-minute continuous new in the 2024 edition" and "interfaces: thermal (loss data), system integration (envelope), test (criteria), NVH (force waves)" — are no longer drawn; the items are in the body point "Why the five cross", and the delivery chain and the exam basis are in "Deliverables: from concept to test plan".

Original note kept: the five-way split is a typical summary of the role's content, not a fixed division of labor inside companies: some teams merge electromagnetics and NVH into one role, others merge structure and thermal; the names of the deliverables vary with each company's process. The appraisal basis follows the current valid version of GB/T 18488-2024, and a specific product is executed according to its own technical documents.

### 主线位置

当前: 2

标题: Where this term sits in the "Career & Skills Map" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Organization first —— how OEMs, suppliers and startups divide up
2. How a motor is designed —— the motor design role and the system integration role
3. Specialist technical roles —— thermal management, NVH and control software
4. Validation and process roles —— test, project management and quality
5. Check yourself —— capability items and the basis for self-assessment
6. How to get in —— the path of a role switch and skill transfer

### 正文分点

#### Why the five disciplines cross

The slot-pole combination is the best example: once a combination is fixed, electromagnetic efficiency, cogging torque and electromagnetic force waves (NVH), winding end dimensions (structure), loss distribution and cooling demand (thermal), the amount of electrical steel and magnet used (material cost) and windability (process) are all fixed at the same time — no single parameter belongs to only one discipline. The value of this role is to close the five compromises on one drawing: who has margin to spare and who is up against a red line both have to be explained clearly. That is also why a growth path of "from electromagnetics, then adding structure, then thermal and process" is common in this role — you have to be able to speak the language of all five disciplines.

#### Deliverables: from concept to test plan

The delivery chain of this role is roughly four items: the electromagnetic concept (slot-pole combination, magnetic circuit and performance estimate — the upstream of everything that follows), simulation reports (one or more each for electromagnetics, thermal, structure and NVH, answering "does the concept hold up in each physical field"), drawings and bill of materials (the structure put on drawings, the materials chosen and the suppliers fixed), and the test plan (test items, criteria and operating conditions, handed to the test role to execute). The anchor of the criteria is the national standard: GB/T 18488-2024 sets the continuous and peak bases (30-minute continuous torque and power as an item new in the 2024 edition, peak duration 10 s for passenger car M1/N1 categories) together with the requirements on efficiency and the high-efficiency operating area; additional functional safety requirements are in GB/T 43254-2023 — every item in the plan should be traceable back to a standard or a customer technical agreement.

#### Three differences between the vehicle exam and industrial intuition

First, the operating basis: industrial motors are designed for rated continuous operation, while vehicle motors use the dual basis of "short-time peak + 30-minute continuous" — peak is decided by electromagnetics and continuous by heat dissipation, and the logic of margin allocation is completely different. Second, environmental constraints: vibration, a wide temperature range, electromagnetic compatibility and functional safety are extra automotive-grade questions, and carrying industrial experience straight over will leave items out. Third, volume and mass: the power density demanded of a vehicle e-drive (for the denominator basis see [[motor-evaluation]]) pushes the design to the limits of materials and cooling — most of the answer to "why is it hard to do this for a vehicle" lies in these three places.

### 使用场景

**什么时候用**

- When assessing how well you or a candidate matches this role, go through the five disciplines item by item: see which ones you already have and which are missing (for the self-assessment method see [[capability-self-assessment]])

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Checking role fit</span><span class="mk-tag blue">go through all five</span></div><div class="mk-row between"><span class="mk-tag gray">EM · structure · thermal · materials · process</span><span class="mk-tag gray">fill in what is missing</span></div></div>
```

- When reading a motor specification table, use it to identify which constraint won behind each number: peak figures are electromagnetics winning, continuous figures are heat dissipation winning

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading a spec table</span><span class="mk-tag blue">which constraint won</span></div><div class="mk-row between"><span class="mk-tag gray">peak: electromagnetics</span><span class="mk-tag gray">continuous: cooling</span></div></div>
```

**什么时候不用**

- Do not treat this role as a "pure electromagnetic simulation role": simulation is the means, and the deliverable is a compromise across five disciplines — a candidate who talks only about electromagnetics usually lacks the structure and process hand

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">design role = simulation role</span><span>simulation is a means, not the deliverable</span></div><div class="mk-row between"><span class="mk-tag gray">the deliverable is a compromise</span><span class="mk-tag gray">all five must be able to talk</span></div></div>
```

- Do not read vehicle parameters and test items with the industrial motor intuition of "rated continuous": the bases differ, and a direct comparison leads to the wrong conclusion

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">rated continuous for a vehicle</span><span>the dual basis does not translate</span></div><div class="mk-row between"><span class="mk-tag gray">read peak and continuous apart</span><span class="mk-tag gray">basis: see 210</span></div></div>
```

### 容易混淆

- vs **the motor design role and the system integration role**：the former owns "the part itself" (drawings and performance estimates), the latter owns "the boundary" (interface definitions and assembly-level metrics) — for the division of labor see [[edrive-system-role]].
- vs **electromagnetic design and NVH design**：electromagnetic force waves are the source of order-based noise, so the design role must align with the NVH role ([[nvh-role]]) or assess NVH in-house — treating NVH as a late-stage fix is a common source of rework.
- vs **a design role and a simulation role**：the simulation report is one of the design role's deliverables; a company may set up a dedicated simulation role to work alongside it, but the compromise decisions and the responsibility for the drawings sit with the design role.

### 选择题

A marketing sheet for a vehicle e-drive says "peak power 200 kW". On this entry's basis, what is the next question to ask in order to judge how much this figure is worth?

- A. How long the peak lasts and what it can deliver over 30 minutes — only the dual basis of "peak + continuous" makes a complete promise, and the cooling capability is hidden in the continuous basis
- B. Whether it uses a hairpin motor — hairpin windings are always more powerful
- C. The bigger the peak power figure the better; nothing else needs checking

答案: A

解析: A vehicle motor is appraised on the dual basis of "peak + continuous" (GB/T 18488-2024: peak duration 10 s for passenger cars, and 30-minute continuous operation as an item new in the 2024 edition) — peak is decided by electromagnetics and continuous by heat dissipation, so a promise that quotes only the peak is incomplete. B takes a single technology (hairpin windings) for a yardstick of capability; C ignores the basis — marketing figures and the appraisal basis often differ.

### 告诉 AI

Explain the "motor design engineer" as "five disciplines crossing on one drawing": electromagnetics (slot-pole combination and magnetic circuit), structure (stiffness and air gap), thermal (cooling path and insulation), materials (electrical steel and magnets) and process (winding form and manufacturability) pull at each other, and changing one slot-pole combination rearranges all five. Four deliverables: electromagnetic concept, simulation reports, drawings and bill of materials, test plan; the exam is GB/T 18488-2024 (30-minute continuous operation an item new in the 2024 edition, peak duration 10 s for passenger cars), and it differs from the industrial motor's "rated continuous" basis in three places (operating conditions, automotive-grade environment, power density pressure). Boundaries: technical principles belong to 120 pmsm, 130 hairpin-motor, 140 oil-cooled-motor and other entries; system integration to 815, thermal management to 820, NVH to 825 and test to 835.

### 接下来学什么

- [[edrive-system-role]] —— next in the main line: who puts this motor into an assembly, and what they own
- [[motor-evaluation]] —— a look back: the "score sheet" of the five-way compromise — the full basis on how the metrics constrain each other
- [[pmsm]] —— a look back: why the PMSM is the mainstream choice

### 来源

- National Standards Full-Text Public Service Platform search page: GB/T 18488-2024 "Drive motor systems for electric vehicles" (current version; the appraisal framework of the continuous and peak bases, efficiency and the share of the high-efficiency operating area)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=18488
- National Standards Full-Text Public Service Platform search page: GB/T 43254-2023 "Functional safety requirements and test methods for drive motor systems of electric vehicles" (issued 2023-11-27, in force 2024-06-01; the anchor for functional safety entering motor appraisal)：https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=43254
