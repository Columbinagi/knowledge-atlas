## 050. Quality & Supplier Management

- id: `quality-supplier-role`
- 分类: `c35`

### 你可能会说

> "Is the quality role just picking out defects at the end of the line? What are those SQE people who wrangle with suppliers all day actually busy with?"

### 是什么

The quality and supplier management role is about "making every single unit conform": internally it traps failures in the three stages of incoming, process and after-sales and moves the interception as far upstream as it can, and externally it manages supplier audits, approvals and changes. APQP and PPAP are the process language of this work, and battery suppliers face a systematically higher bar than ordinary parts because the consequence of failure is thermal runaway — this entry is about that three-stage account, that language and that bar.

### 详解

- The three-stage cost of failure is the underlying account of this line of work: an incoming failure (nonconforming on arrival, trapped at the factory gate, handled by return and replacement), a process failure (line variation, trapped on the line, handled by stopping the line for corrective action) and an after-sales failure (market defects and recalls, where interception has already failed, handled by recall and compensation) — for one and the same defect the cost of handling differs by orders of magnitude depending on which stage finds it, and a recall is far dearer than a return. This cost ladder is the key to understanding every quality action: auditing a supplier, approving before volume production, stationing a resident engineer — all of them are in essence buying earlier discovery, moving a defect one stage upstream from the dearest point of discovery, and what is saved is several times the cost further down.
- The two-piece toolset of process language turns that account into an executable process. APQP, advanced product quality planning: quality requirements are scheduled from project kick-off, and its phases correspond one to one with the vehicle development milestones — when design validation is completed, when volume-production readiness is completed — so the rhythm is unified and every step is on record; PPAP, the production part approval process: before volume production a supplier submits a whole evidence chain — the bill of materials, process capability studies, first-article inspection reports — proving that it can also conform stably when built at the volume-production takt. The two are the core supporting tools of the IATF 16949 automotive quality management system, and the quality common language between a carmaker and its hundreds of suppliers — a supplier that learns one set can serve many customers.
- The daily routine of a supplier quality engineer (SQE) comes down to three things: audit, follow and block. Audit — system and capacity audits before sourcing nomination, confirming that the quality system really covers the work and that capacity is not overstated; follow — volume-production ramp-up and performance tracking, watching metrics such as the defect rate and the on-time delivery rate and pushing corrective action when they go abnormal; block — change management: when a supplier changes material, process or site, it has to submit the evidence again and obtain the carmaker's approval before switching over. The block link is the easiest to underrate and the easiest to have to make up for afterwards — in the retrospective reports of large-scale after-sales incidents in the industry, an unapproved change is a root cause that keeps recurring.
- Why the bar for battery suppliers is especially high: the bar is set by the consequence of failure — an ordinary part that fails costs lost function and a replacement, while a cell that fails can cause thermal runaway, and both the cost of a recall and the safety risk are far above an ordinary part, which pushes the unacceptable probability lower. The whole management package is therefore upgraded systematically: audits reach down into the material and process level, resident engineers are stationed on site or visit frequently, the demand for data transparency is higher — production-line data is linked directly to the customer's system, and a batch can be traced back to a specific process step. An upgrade of safety regulation presses further along the transmission chain: GB 38031-2025 writes "no fire, no explosion" into the requirements, a carmaker breaks that down into stricter requirements on the cell and the pack, and it finally lands on the supplier's line and processes.
- Boundaries: the chemistry and the safety mechanism of the battery belong to the "Traction Battery" topic ([[battery-cell]], [[thermal-runaway]]); the vehicle-level system of safety regulation belongs to [[vehicle-safety]]; this entry covers the duties of the quality and supplier management role, the cost structure of failure and the process language, and does not unfold the physics of failure or forecast the supply and demand of roles.

### 先知道

- Thermal Runaway（见 [[thermal-runaway]]）
- Vehicle Safety（见 [[vehicle-safety]]）

### 别名

quality engineer、SQE、supplier quality management

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view, three gates top to bottom: incoming — audit, PPAP approval, return or replace; process — follow-up, performance tracking, stop-line fix; after-sales — change approval, recall. The later a failure is found the more it costs; battery suppliers face a higher bar because failure means thermal runaway."><defs><marker id="mk-quality-supplier-role-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-quality-supplier-role-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-quality-supplier-role-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-quality-supplier-role-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-quality-supplier-role-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-quality-supplier-role-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="12" width="368" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="37.55" text-anchor="middle" font-weight="600" fill="var(--text-2)">① Incoming — audit, PPAP approval, return</text><line x1="200" y1="54" x2="200" y2="65" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-quality-supplier-role-b)"/><rect x="16" y="66" width="368" height="42" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="91.55" text-anchor="middle" font-weight="600" fill="var(--brand)">② Process — follow up, track, stop-line fix</text><line x1="200" y1="108" x2="200" y2="119" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-quality-supplier-role-b)"/><rect x="16" y="120" width="368" height="42" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="200" y="145.55" text-anchor="middle" font-weight="600" fill="var(--orange)">③ After-sales — change approval, recall</text><text x="200" y="184" font-size="12" text-anchor="middle" fill="var(--text-3)">found later, costs more: incoming → process → after-sales</text><text x="200" y="204" font-size="12" text-anchor="middle" fill="var(--orange)">battery suppliers: failure means thermal runaway</text></g></svg>
```

### 一句话

The underlying logic of the quality and supplier management role is a cost ladder — the same defect found at the incoming, process and after-sales stages costs orders of magnitude more to handle, with a recall far dearer than a return; APQP sets the rhythm and PPAP sets the bar, and this IATF 16949 process language lets a carmaker and its hundreds of suppliers speak the same tongue; the SQE's daily work is the three things audit, follow and block, and the bar for battery suppliers is systematically higher because the consequence of failure is thermal runaway.

### 演示注解


Figure note: Flow view — the quality role guards three gates: incoming, process, after-sales.

Diagram: the new figure is a flow view — the three gates the quality role guards, top to bottom: ① incoming (audit, PPAP approval, return or replace) → ② process (follow-up, performance tracking, stop-line fix) → ③ after-sales (block: change approval, recall). Two notes at the bottom say that the later a failure is found the more it costs, and that battery suppliers face a higher bar because failure means thermal runaway. It answers only "which gates the quality role guards" and does not unfold the inspection methods or threshold values of each gate.

Removed from the old figure: the title and subtitle at the top (three-stage costs and process language / the same defect costs orders of magnitude more depending on the stage), the detail under each of the three failure blocks (nonconforming on arrival, line variation and defects, market defects and recalls), the "cost ladder: incoming < process < after-sales" note in the middle, and the APQP box (requirements planned from kick-off, sets the rhythm), the PPAP box (evidence chain before volume, sets the bar), the SQE note on audit, follow and block, the change-management note (unapproved changes recur in after-sales retrospectives), the battery-bar note (deeper audits, more resident engineers, direct data, batch tracing to the process step) and the footer "APQP and PPAP are core IATF 16949 tools; GB 38031-2025 adds no fire, no explosion" are no longer drawn — the cost structure of the three stages is in the body point "Why a common language matters", APQP/PPAP and IATF 16949 with the countable thresholds inside the evidence chain (Cpk ≥ 1.33, 1.67+ for safety-critical characteristics, MSA GRR ≤ 10%, conditional up to 30%, GB/T 2828.1-2012 AQL 0.65%) are in "Countable thresholds inside the evidence chain", audit, follow and block with change management are in "The SQE daily three", and the battery bar is in "Why the bar for battery suppliers is especially high".

Original note kept: The three-stage division of failure and the SQE daily summary of audit, follow and block are a typical generalization of what the role involves, not a fixed division of labor inside a company: incoming inspection, process quality and after-sales quality may be set up as separate roles, and the quality role and the SQE may also be separate positions; how deeply APQP and PPAP are executed varies with company process and the safety level of the part. The description of the battery supplier bar is a summary of common industry practice — the specific supplier management documents of each carmaker and the currently effective version of the regulation prevail; this entry does not constitute career advice for any individual.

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

#### Why a common language matters

Behind one carmaker stand hundreds of Tier 1 suppliers, and if every one of them used its own quality language the management cost would be unbearable. APQP and PPAP are that common language: APQP schedules quality requirements into the development plan from project kick-off, and its phases correspond one to one with the vehicle development milestones — what validation has to be completed before design freeze, what approvals have to be completed before volume production — so the rhythm is unified and every step is on record; PPAP sets the entry bar — before volume production a supplier has to submit a whole evidence chain (the bill of materials, process capability studies, first-article inspection reports) proving that it can also conform stably when built at the volume-production takt. For a supplier, learning one set of processes means it can serve many customers, which is also why this system has become the de facto industry standard.

#### Countable thresholds inside the evidence chain

On the supplier side, APQP and PPAP boil down to a set of countable criteria, framed by IATF 16949:2016 "Quality management system requirements for automotive production and relevant service parts organizations" and its supporting manuals. A process capability study usually demands a process capability index Cpk ≥ 1.33, raised to 1.67 or above for safety or special characteristics, with the exact band set by the carmaker's supplier manual; the measurement system behind that number has to pass measurement systems analysis (MSA) first — gauge repeatability and reproducibility (GRR) of ≤ 10% is acceptable, 10%–30% is only conditionally acceptable and calls for a risk assessment and a deadline for improvement. Incoming inspection sets its sampling plan per GB/T 2828.1-2012 "Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection": whether the AQL is 0.65% or a looser band directly decides the sample size and the judgment risk at the same lot size. These numbers are the handle for the audit and follow links — the audit checks whether the supplier computes against the same criteria, and performance tracking watches whether Cpk and GRR drift as volume ramps; once the criteria drift, the approval survives only in name.

#### The SQE's daily three: audit, follow, block

The daily routine of a supplier quality engineer (SQE) comes down to three things. Audit: before sourcing nomination, an audit of the supplier's system and capacity, confirming that the quality system really covers the work and that capacity is not overstated; follow: volume-production ramp-up and performance tracking, watching metrics such as the defect rate and the on-time delivery rate and pushing corrective action when they go abnormal; block: change management — when a supplier changes material, process or site, it has to submit the evidence again and obtain the carmaker's approval before switching over. The most easily underrated of the three is block: a change clears the supplier's own internal approval and goes straight onto the line, which looks like merely swapping in an equivalent scheme, but any change can introduce new risk — in the retrospective reports of large-scale after-sales incidents in the industry, an unapproved change is a root cause that keeps recurring. That is also why change management is said to be the highest-return link in the quality system.

#### Why the bar for battery suppliers is especially high

How high the bar is depends on how heavy the consequence of failure is. When an ordinary part fails, the cost is lost function and a replacement; when a cell fails, the consequence can be thermal runaway — both the cost of a recall and the safety risk are far above an ordinary part, so the unacceptable probability is pressed lower by the consequence of failure, and the whole management package is upgraded with it: audits reach down into the material and process level, resident engineers are stationed on site or visit frequently, production-line data is linked directly to the customer's system, and a batch can be traced back to a specific process step. An upgrade of safety regulation presses further along the transmission chain: GB 38031-2025 writes "no fire, no explosion" into the requirements, a carmaker breaks that pressure down into stricter requirements on the cell and the pack, and it finally lands on the supplier's line and processes (how regulation transmits is in [[policy-to-spec]], the mechanism of thermal runaway in [[thermal-runaway]]).

### 使用场景

**什么时候用**

- When reading quality incidents and recall news, use it to place the incident on the three stages: which stage found the defect, which stage produced the root cause, and whether the change approval was missing — once those three questions are answered, the outline of the incident is there

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Reading recall and quality news</span><span class="mk-tag blue">place it on the three stages</span></div><div class="mk-row between"><span class="mk-tag gray">which stage found it</span><span class="mk-tag gray">was the change approved</span></div></div>
```

- When dealing with suppliers, use it to check three things against the table: the audit before nomination, the approval before volume production and the daily change approval — every one of them is on record

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Dealing with suppliers</span><span class="mk-tag blue">audit, approval, change</span></div><div class="mk-row between"><span class="mk-tag gray">APQP sets the rhythm</span><span class="mk-tag gray">PPAP sets the bar</span></div></div>
```

**什么时候不用**

- Do not take the quality role for final inspection picking out defects: final inspection is the dearest point of discovery, and the modern quality system is precisely about freeing people from final inspection into upstream planning — the word "advanced" in advanced product quality planning carries exactly that meaning

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">quality = final inspection</span><span>final inspection is the dearest stage</span></div><div class="mk-row between"><span class="mk-tag gray">the system buys earlier discovery</span><span class="mk-tag gray">planning first, inspection later</span></div></div>
```

- Do not treat a PPAP approval as good forever: an approval is valid only for that set of material and process, and a change voids it — when reading a quality incident, first ask whether the change was re-approved

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">approved = valid forever</span><span>a change voids the approval</span></div><div class="mk-row between"><span class="mk-tag gray">a new plant for key material: re-approve</span><span class="mk-tag gray">a spot check passing is not approval</span></div></div>
```

### 容易混淆

- vs **the quality role and the test role**：the test role proves "whether the design works" (validation at the sample level), the quality role guarantees "every single unit works" (stability at the volume-production level) — the division of labor is in [[test-validation-role]].
- vs **APQP and PPAP**：APQP is planning — it owns the rhythm of the whole process (quality requirements scheduled from kick-off); PPAP is approval — it owns the entry bar (an evidence chain submitted before volume production). One owns the process, the other a node, and they are used as a set.
- vs **IATF 16949 and ISO 9001**：ISO 9001 is a general quality management system, and IATF 16949 layers automotive requirements on top of it — PPAP, production-part traceability and change management are all automotive-specific add-ons that raise the bar.

### 选择题

To cut cost, a cell supplier switches its separator supplier from plant A to plant B and, after a spot check on performance passes, switches straight onto the volume-production line. By this entry's account, what is the key missing step?

- A. Change approval: a change of key material voids the original PPAP approval, so the evidence chain has to be resubmitted and the carmaker's approval obtained before switching — a spot check passing is not approval
- B. A spot check passing is enough to switch, as long as the material grade is the same
- C. It only needs written notice to the carmaker for the record, with no need to resubmit evidence

答案: A

解析: "Conforming" and "approved" are two different things: a spot check passing shows the sample is fine, whereas PPAP approval proves the evidence chain of "conforming stably at the volume-production takt", and a change of key material breaks the latter, so it must be re-approved. In retrospectives of large-scale after-sales incidents in the industry, an unapproved change is a common root cause — exactly why the block link of the SQE exists. B takes a spot check for a sufficient condition; C downgrades approval to notification, which is precisely the loophole most easily underrated in the process.

### 告诉 AI

Explain the "quality and supplier management role" as "the three-stage cost of failure + process language + the battery bar". Three stages: incoming failure (nonconforming on arrival), process failure (line variation) and after-sales failure (market defects and recalls) — the same defect costs orders of magnitude more to handle depending on the stage that finds it, and a recall is far dearer than a return; audit, approval and resident engineers are all buying earlier discovery. The two-piece process language: APQP advanced product quality planning (quality requirements scheduled from kick-off, phases corresponding to the vehicle development milestones) and PPAP the production part approval process (an evidence chain submitted before volume production, proving stable conformance at the takt) — the two core supporting tools of IATF 16949 and the quality common language between a carmaker and its suppliers. The SQE's daily three: audit (system and capacity before sourcing nomination), follow (ramp-up and performance) and block (change management — a change of material, process or site must all be re-approved, and an unapproved change is a common root cause of large-scale after-sales incidents). Why the battery supplier bar is higher: the consequence of failure is thermal runaway, and audit depth, resident frequency, direct data links and batch traceability are systematically above an ordinary part; GB 38031-2025 writes "no fire, no explosion" into the requirements, and the safety upgrade presses along the transmission chain onto the supplier side. Boundaries: battery mechanisms belong to 530 battery-cell and 600 thermal-runaway, vehicle-level safety regulation to 310 vehicle-safety, the test and validation role to 835 test-validation-role, and the mechanism of regulation transmission to 500 policy-to-spec.

### 接下来学什么

- [[capability-self-assessment]] —— next in the main line: pull the capability items out of the previous eight roles and check yourself against them
- [[thermal-runaway]] —— a look back: why the bar for battery suppliers is especially high — the mechanism behind the consequence of failure
- [[policy-to-spec]] —— an echo: how safety regulation presses down onto the supplier side along the transmission chain

### 来源

- IATF official publications page (IATF Global Oversight; the IATF 16949:2016 standard and certification rules)：https://www.iatfglobaloversight.org/iatf-publications
- AIAG automotive quality core tools page (AIAG; publisher of the supporting manuals such as APQP and PPAP)：https://www.aiag.org/expertise-areas/quality/iatf-16949-2016
- GB/T 2828.1-2012 "Sampling procedures for inspection by attributes — Part 1: Sampling schemes indexed by acceptance quality limit (AQL) for lot-by-lot inspection", standard record (National Standards Full-Text Public Service Platform; current): https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=C6B5F819E91CEE020AAD7BA9E872626B
