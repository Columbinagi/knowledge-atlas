## 055. Capability Items & Self-Assessment

- id: `capability-self-assessment`
- 分类: `c36`

### 你可能会说

> "Every company names and writes its job descriptions differently — so what exactly should I use as the ruler to measure where I fall short of these roles?"

### 是什么

Capability items and the basis for self-assessment are the methodological close of this topic: they break endlessly varied role requirements into a few comparable classes of capability items (electromagnetic and structural, thermal, NVH, control software, test and process), and then self-assess class by class with the three questions "have you done it, can you explain why, can you show evidence". The point of self-assessment is not to produce an overall score but to find which class you fall short in — whether the gap is in theory, in experience or in evidence decides what to go and fill next.

### 详解

- Capability items are the common language distilled out of job descriptions (JDs): the capability items of the first eight role entries of this topic converge strongly — electromagnetic and structural ([[motor-design-role]]), interfaces and validation ([[edrive-system-role]]), simulation and calibration ([[thermal-role]]), modes and orders ([[nvh-role]]), modeling and testing ([[controls-software-role]]), bench and failure analysis ([[test-validation-role]]), milestones and risk ([[project-management-role]]), audit and approval ([[quality-supplier-role]]) — job titles vary endlessly while the capability items are just these few classes, which is the basis for saying that lists differ from company to company but capability items compare across companies. A JD cannot be used directly as the ruler: its granularity and wording are not comparable, and it often writes "what the role currently lacks" as "what the role is" — use capability items as the main ruler, the JD as a check, and list special requirements separately.
- The three questions of self-assessment: have you done it — has this class of capability been through a full cycle (a project, an internship or a work deliverable); can you explain why — can you say clearly why it is done this way (the theory level, which is exactly what the first eight topics of this atlas cover); can you show evidence — is there anything you can produce (a report, a drawing, code, test data). The three questions correspond to the three grades done, understood and evidenced; they carry behavioral anchors and can be checked, which makes them more reliable than self-estimates such as "proficient, familiar, aware".
- Why not score: capability is a vector, not a scalar — the same role has a different emphasis at different companies (a motor role at a supplier leans structural and process, at a startup it leans simulation iteration speed), and an overall score flattens the structure; "which class you fall short in" is the answer that can guide the next move.
- The four-step path of use: first locate the target role by "organization × function" on the industry role map ([[role-map]]) → then go through the three questions class by class against the role entry's list of capability items → for a gap in understanding, go back to the first eight topics for theory, and for gaps in doing and evidence, go back to projects and work for practice → finally write the result up as your own capability list and update it as the target role changes.
- Boundaries: this entry is the methodological close of the topic and adds no new technical content; a gap in theory is filled class by class from the first eight topics of this atlas; role detail goes back to entries 805–845.

### 先知道

- Industry Role Map（见 [[role-map]]）

### 别名

capability list、skill self-assessment、capability comparison table

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: five capability classes at the top (EM and structure, thermal, NVH, control software, test and process) drop into the three self-assessment questions — done (experience), explain why (theory), show evidence — and close on "fill the class you lack", with no score."><defs><marker id="mk-capability-self-assessment-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-capability-self-assessment-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-capability-self-assessment-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-capability-self-assessment-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-capability-self-assessment-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-capability-self-assessment-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="20" width="368" height="54" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="42" text-anchor="middle" font-weight="600" fill="var(--on-brand)">Five capability items (from role entries)</text><text x="200" y="60" font-size="12" text-anchor="middle" fill="var(--on-brand)">EM &amp; structure · thermal · NVH · control SW · test</text><line x1="200" y1="74" x2="200" y2="90" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="16" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="72" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">Have done it</text><line x1="72" y1="142" x2="72" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="144" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="200" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">Explain why</text><line x1="200" y1="142" x2="200" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="272" y="92" width="112" height="50" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.4"/><text x="328" y="121.55" text-anchor="middle" font-weight="600" fill="var(--brand)">Show evidence</text><line x1="328" y1="142" x2="328" y2="158" stroke="var(--brand)" stroke-width="1.4" marker-end="url(#mk-capability-self-assessment-b)"/><rect x="16" y="160" width="368" height="50" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="189.55" text-anchor="middle" font-weight="600" fill="var(--on-brand)">Find the class you lack and fill it (no score)</text></g></svg>
```

### 一句话

Capability items are the few classes of common language into which endlessly varied job descriptions are distilled — electromagnetic and structural, thermal, NVH, control software, test and process; self-assessment does not score with self-estimates such as "proficient, familiar, aware" but goes through the three questions "have you done it, can you explain why, can you show evidence" class by class — the point is not to arrive at an overall score but to find which class you fall short in, and then you know what to go and fill next.

### 演示注解


Figure note: Flow view — five capability classes through three questions, then locate the gap.

Diagram: the new figure is a flow view — "five capability items (distilled from role entries)" at the top lists EM and structure, thermal, NVH, control software, test and process; it drops into the three questions (done / explain why / show evidence) and closes on "find the class you lack and fill it (no score)". It answers only "how to locate yourself in a self-assessment" and writes no score, grade or role-title list.

Removed from the old figure: the title and subtitle at the top (three questions per class / no score, just the gap), the parentheticals under each capability class (thermal = simulation and calibration, NVH = modes and orders, control software = modeling and testing), the "item by item" mark, the behavioural anchors under each question (gone through it fully: project, internship or deliverable; explain why: the theory sits in the first eight topics; showable: reports, drawings, code, test data), and the two notes at the bottom — "four-step path: locate the role → three questions per class → fill the gap → update the list" and "the JD checks, it is not the ruler: capability items compare across companies, lists differ" — are no longer drawn; the behavioural anchors, the three kinds of gap (theory / experience / evidence) and the four-step path are in the body points "Why the three questions beat proficient" and "Fill the class you lack", the JD question is in "Why a JD cannot be the ruler directly", the grade scale (the N/P/L/F tiers of ASPICE PAM 4.0) is in "Putting the three questions on an industry scale", and competence on file for safety-related roles is in "Safety-related roles".

Original note kept: The division into five classes of capability items is a generalization of the eight role entries of this topic, not an industry-wide assessment tool: capability models, job-grade systems and appraisal rules differ from company to company, and both names and granularity vary a good deal. The three questions "have you done it, can you explain why, can you show evidence" are a self-assessment framework meant to make comparison easier; they do not constitute career advice for any individual and are not for external scoring; the path for filling a gap in theory follows the current content of each topic of this atlas.

### 主线位置

当前: 5

标题: Where this term sits in the "Career & Skills Map" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Organization first —— how OEMs, suppliers and startups divide up
2. How a motor is designed —— the motor design role and the system integration role
3. Specialist technical roles —— thermal management, NVH and control software
4. Validation and process roles —— test, project management and quality
5. Check yourself —— capability items and the basis for self-assessment
6. How to get in —— the path of a role switch and skill transfer

### 正文分点

#### Why a JD cannot be the ruler directly

A job description (JD) has two inherent problems. First, its granularity and wording are not comparable: for the same "motor design engineer", one JD lists five items and another fifteen, one treats "skilled use of a certain simulation tool" as a capability item while another counts "communication and collaboration" as one too — matching item against item only distorts the picture. Second, a JD often writes "what the role currently lacks" as "what the role is": what a role stresses when it is hiring is often the short board the team is missing at that moment, which is not the same as the long-term full picture of the role. So the right way round is the reverse: use capability items as the main ruler (comparable across companies, uniform granularity) and the JD as a check (to see the target role's particular emphasis and its current gaps), and list special requirements separately instead of folding them into the capability item list.

#### Why the three questions beat "proficient"

"Proficient, familiar, aware" are self-estimates — they have no behavioral anchor, so they can be neither checked nor kept free of self-perception bias. The three questions put each grade onto a checkable fact: have you done it asks whether the class has been through a full cycle (a project, an internship or a work deliverable), and its anchor is experience; can you explain why asks whether you can say clearly why, and its anchor is explanatory power; can you show evidence asks whether there is anything you can produce (a report, a drawing, code, test data), and its anchor is a deliverable. The three also build on one another: evidence presupposes having done it — someone who has not done it cannot produce real evidence; and depth forces understanding out — experience that cannot explain "why it was designed this way" is usually shallow. Only a class that passes all three questions is a capability that stands up to questioning.

#### Fill the class you lack

Once the three questions have been gone through, the gaps sort themselves into three kinds. A gap in understanding is a theory problem — go back to the first eight topics of this atlas and fill it by class: electromagnetic and structural to E-Drive & Motors, thermal to Charging & Thermal, NVH to the topic of the same name, software to ADAS & Chassis — theory is the part that can be self-taught, and also the most controllable to fill. A gap in doing is an experience problem — accumulated through projects, internships and rotations, with no shortcut. A gap in evidence is a tidying-up problem — writing up what you have done as reports, retrospectives and presentable material; most people's distortion is at this grade: either taking evidence for doing, or the other way round, letting work done rot in their hands with nothing to show. Only when the three kinds are told apart can the direction of filling be right.

#### Putting the three questions on an industry scale

The three questions give a coarse scale of "whether"; to judge "to what degree", you can borrow an existing graded framework. ASPICE PAM 4.0 (Automotive SPICE Process Assessment Model 4.0) divides process capability into levels 0–5, and rates each process attribute on evidence coverage in four bands: N (not achieved) 0–15%, P (partially achieved) >15–50%, L (largely achieved) >50–85%, F (fully achieved) >85–100%. It measures the process capability of an organization, not of a person, but the way the scale is used transfers directly: put the "have you done it, can you explain why, can you show evidence" answers for each class of capability item onto those four bands — completed only with someone guiding you and nothing to show, below P; through a full cycle independently with complete reports but unable to explain the trade-offs, L; able to reproduce it independently, explain why, and produce evidence that survives cross-questioning, F. What comes out is then not "I feel I am familiar" but a conclusion someone else can check against the same ruler.

#### Safety-related roles: competence has to be on file

For roles related to functional safety, competence is not settled by "I think I am fine" — the standard requires the organization to manage competence and keep the evidence. ISO 26262-2018 "Road vehicles — Functional safety" (the corresponding Chinese standard series is GB/T 34590-2022) requires that people carrying out safety activities have the necessary competence and that training, experience and project participation be recorded; the four levels ASIL A to ASIL D raise the bar on personnel independence, review and confirmation measures as they go up. In self-assessment terms this means one thing: at the "evidence" grade of a safety-related capability item, what counts is a record a third party can look up — a training certificate, a statement of the project role, a signed review page — not a verbal description. That is also why the same three questions have to be taken more seriously for a safety role: the consequence of failure is personal injury, and a capability gap cannot be covered by "get on the job first and fill it later".

#### Field criteria for a distorted self-assessment

The most typical form of a distorted self-assessment is "all three questions answered yes, nothing to show": a CV says a certain class of testing has been done, yet the person cannot answer when asked about the test programme, the criterion threshold or how one particular anomaly was handled. Two checks work in the field: first, have someone who knows that class of work blind-rate you on the same four-band scale — a gap of ≥2 bands (N/P/L/F) from your own rating is a significant distortion, while a gap within 1 band is a difference of wording and need not be chased; second, question the same class from two different angles in two rounds (one about the process, one about a specific anomaly) — failing to give detail in both rounds drops it a band. Handle it as a "gap in evidence": write up the projects you have done as presentable reports and retrospectives; where no evidence can be produced, count it honestly a band lower and go accumulate experience per "fill the class you lack" — a self-assessment should err low rather than high, because a band you overstate will be questioned back at you in an interview or a review.

### 使用场景

**什么时候用**

- When planning your study or job-hunting direction, use it to turn "I want to get into NEVs" into an executable list: locate the target role first, then go through the three questions class by class and fill the class you lack

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Planning study and job hunting</span><span class="mk-tag blue">three questions find the gap</span></div><div class="mk-row between"><span class="mk-tag gray">locate the target role first</span><span class="mk-tag gray">fill the class you lack</span></div></div>
```

- When reading a job description, use it to translate JD language into the language of capability items: capability items are the main ruler, the JD is the check, and special requirements are listed separately

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading a job description</span><span class="mk-tag blue">translate it into capability items</span></div><div class="mk-row between"><span class="mk-tag gray">capability items are the ruler</span><span class="mk-tag gray">the JD is the check</span></div></div>
```

**什么时候不用**

- Do not use the outcome of the three questions as an external score: self-assessment is for finding your own structure, and in an external setting it should be tidied into statements of fact (what you have done, what the deliverable was) rather than grade labels

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">the three questions as a score</span><span>self-assessment finds structure, not grades</span></div><div class="mk-row between"><span class="mk-tag gray">state facts externally</span><span class="mk-tag gray">no grade labels</span></div></div>
```

- Do not use one fixed capability table to assess every role: the weight of the same class of capability is reordered with the role, and assessing a different role means matching it against the table again

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">one table for every role</span><span>weights reorder with the role</span></div><div class="mk-row between"><span class="mk-tag gray">fix the role first, then the table</span><span class="mk-tag gray">emphases all differ</span></div></div>
```

### 容易混淆

- vs **capability items and a role**：capability items are transferable skills (the language of electromagnetics, thermal, testing), a role is a position in an organization (its name, duties and reporting line) — roles change, capability items follow the person.
- vs **understanding and doing**：understanding is explanatory power (saying clearly why), doing is experience (having been through a full cycle) — the two cannot substitute for each other, and an interview checks them separately: one asks about principles, the other about detail.
- vs **self-assessment and an exam**：self-assessment aims to find structure (which class you fall short in), an exam aims to measure level (pass or fail) — self-assessment needs no pass mark and produces no external score.

### 选择题

By this entry's three-question framework, which of the following self-statements is the most credible?

- A. "I ran the DV testing of an e-drive assembly through a full cycle on two projects, and the reports are here — the pit we fell into was that the bench operating conditions did not match the user distribution, so we changed the programme afterwards"
- B. "I am very proficient in vehicle testing; I have done every kind of test"
- C. "I understand testing; I have not done it yet, but I have read all the books"

答案: A

解析: A passes all three questions with self-consistent detail — "ran it through a full cycle" answers doing, "the reports are here" answers evidence, and "can tell the pit we fell into" answers understanding, all with checkable behavioral anchors. B is a self-estimate with no behavioral anchor: it can be neither checked nor probed. C answers only the second question (understanding), while the first (doing) and the third (evidence) are empty — theory cannot replace experience and deliverables.

### 告诉 AI

Explain "capability items and the basis for self-assessment" as "distill capability items, go through the three questions class by class, fill the class you lack". Capability items are the common language distilled out of job descriptions: electromagnetic and structural, interfaces and validation, simulation and calibration, modes and orders, modeling and testing, bench and failure analysis, milestones and risk, audit and approval — job titles vary endlessly while the capability items are just these few classes; lists differ from company to company while capability items compare across companies. The three questions of self-assessment: have you done it (a project, an internship or a work deliverable), can you explain why (the theory sits in the first eight topics), can you show evidence (a report, a drawing, code, test data) — they carry behavioral anchors and are more reliable than "proficient, familiar, aware". No scoring: capability is a vector, not a scalar, and finding "which class you fall short in" is what guides the next move. A JD cannot be the ruler directly: its granularity and wording are not comparable and it often writes a current gap as the whole role — use capability items as the main ruler and the JD as a check. Boundaries: role detail belongs to 805 role-map and entries 810–845, theory to the first eight topics, and the path of a role switch to 855 career-transition.

### 接下来学什么

- [[career-transition]] —— the last entry of the topic: how skill transfer is weighed — the path of a role switch and the common routes
- [[role-map]] —— a look back: which roles the capability items are distilled out of
- [[start-here]] —— to fill a gap in theory, go back to the first eight topics: the whole knowledge map is here


### 来源

- Automotive SPICE PAM 4.0 official document (published by VDA QMC; the process assessment model for automotive software process improvement and capability determination): https://vda-qmc.de/wp-content/uploads/2023/12/Automotive-SPICE-PAM-v40.pdf
- ISO 26262-2018 "Road vehicles — Functional safety" (the corresponding Chinese standard series is GB/T 34590-2022, searchable in the National Standards Full-Text Public Service Platform): https://openstd.samr.gov.cn/bzgk/gb/std_list?p.p1=0&p.p90=circulation_date&p.p91=desc&p.p2=34590
