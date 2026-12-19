## 045. Policy-to-Spec Chain

- id: `policy-to-spec`
- 分类: `c16`

### 你可能会说

> "The news keeps saying 'a new policy, a new national standard' — how do those documents actually connect to the car I drive off the lot?"

### 是什么

The policy-to-spec chain is a chain that translates national policy goals into technical metrics level by level: policy sets the direction (say, energy saving and emission reduction), laws and standards write it into limit clauses, type approval lays down the test methods and pass/fail rules, vehicle design benchmarks against the limit and leaves a margin, and it finally lands on component technical specifications — motor efficiency, vehicle weight, flame retardancy. This entry is about how that chain turns, not about any one policy.

### 详解

- The chain has five levels: policy goals (what the state wants) → laws and standards (limit clauses give the numbers) → type approval (test methods and pass/fail rules) → vehicle design targets (leave a margin against the limit) → component technical specifications (efficiency, weight, flame retardancy). At every level the "language" changes: policy language becomes numbers in standard language, target values in design language and a specification table in part language. If a policy news story feels empty, it is usually because you have not yet turned to the layers below.
- The policy toolbox holds more than one kind of tool: mandatory standards (fail them and the car cannot go on sale), fiscal incentives (purchase-tax breaks, with technical thresholds attached), usage-rights incentives (road access, licence plates), credit schemes (the accounting and trading of dual credits) and market access (the approval announcement and production qualification). One policy goal usually runs several tools in parallel — the energy-consumption limit entered two ledgers at once, the mandatory standard and the purchase-tax catalogue.
- The difference in force between mandatory and voluntary: a GB must be met, and failing it means the car cannot go on sale; a GB/T is voluntary, yet rating programmes and policy documents often cite it into a de facto threshold. The energy-consumption limit is a complete sample of this — the voluntary version scouted the way for seven years, then the mandatory version took over and tightened.
- Timing is a hidden extra level in the chain: the gap between a standard's publication date and its effective date is the carmaker's product development window, and the "transition period for models on sale" decides how much longer older models can still be sold. Carmakers schedule product plans backwards from a future effective date, not from the clauses already in force today.

### 先知道

- Market & Supply Chain（见 [[market-chain]]）
- Traction Motor Evaluation Metrics（见 [[motor-evaluation]]）
- The basic meaning of the terms "national standard (GB / GB/T)", "approval announcement" and "catalogue"

### 别名

policy transmission、standards transmission、regulatory transmission、policy to technical metrics、from policy to parts

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: the five-level chain runs top to bottom — policy goals, standards, type approval, vehicle design, part specs — with arrows for step-by-step transmission; on the right a dashed callout traces one energy-consumption case, its dashed arrow pointing at the vehicle-design level where the margin is kept."><defs><marker id="mk-policy-to-spec-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-policy-to-spec-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-policy-to-spec-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-policy-to-spec-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-policy-to-spec-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-policy-to-spec-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="14" y="28" width="176" height="26" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="102" y="45.55" text-anchor="middle" fill="var(--on-brand)">Policy: set targets</text><line x1="102" y1="55" x2="102" y2="62" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-policy-to-spec-g4)"/><rect x="14" y="64" width="176" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="102" y="81.55" text-anchor="middle" fill="var(--text-2)">Standards: set limits</text><line x1="102" y1="91" x2="102" y2="98" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-policy-to-spec-g4)"/><rect x="14" y="100" width="176" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="102" y="117.55" text-anchor="middle" fill="var(--text-2)">Approval: test rules</text><line x1="102" y1="127" x2="102" y2="134" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-policy-to-spec-g4)"/><rect x="14" y="136" width="176" height="26" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="102" y="153.55" text-anchor="middle" fill="var(--text-2)">Design: keep margin</text><line x1="102" y1="163" x2="102" y2="170" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#mk-policy-to-spec-g4)"/><rect x="14" y="172" width="176" height="26" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.6"/><text x="102" y="189.55" text-anchor="middle" fill="var(--on-brand)">Parts: take specs</text><rect x="204" y="136" width="182" height="26" rx="6" fill="var(--bg)" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="4 3"/><text x="295" y="153.2" font-size="12" text-anchor="middle" fill="var(--text-2)">Case: energy-limit margin</text><line x1="204" y1="149" x2="192" y2="149" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mk-policy-to-spec-g4)"/></g></svg>
```

### 一句话

Policy gives the direction, standards give the numbers, approval gives the marking scheme, design gives the margin and parts give the answer — read the chain through and the words "energy saving and emission reduction" have turned into concrete specifications for motor efficiency and kerb weight.

### 演示注解


Figure note: Flow view — five levels turn policy into part specs; one energy case traced.

Schematic: the five-level chain uses a simplified drawing of "one representative action per level"; in reality each level holds a large number of parallel documents — safety, energy consumption and emissions each have their own bundle of standards; on the right only one case line, the energy-consumption limit, is taken, and its arrow points at the vehicle-design level to show that the design target keeps a margin over the limit; the link between approval decisions and the purchase-tax catalogue is indicative; the policy toolbox is a categorized list and does not map one-to-one onto the five levels; the figure carries no numbers — the limit value, the publication and effective dates and the tightening over the voluntary version are all in the body text, and the publication date is not the effective date: the gap is the product development window.

### 主线位置

当前: 5

标题: Where this term sits in the "Market & Supply Chain" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Supply-chain division of labour —— who builds, who supplies
2. Reading the data —— sales metrics and penetration
3. Competition and price —— price wars and the carmaker landscape
4. Going global —— from vehicle exports to overseas plants
5. Policy transmission —— how policy becomes technical metrics
6. Operating metrics —— how to read margins
7. Aftermarket —— after the sale

### 正文分点

#### A real transmission chain: how the energy-consumption limit runs the whole way

The chain starts at the policy level: energy saving and emission reduction, serving the automotive industry's carbon peak. The first level lands in standards: the voluntary national standard GB/T 36980-2018, Limits of energy consumption rate for electric vehicles, was published in 2018 — the world's first technical standard setting requirements for the energy-consumption metric of battery electric vehicles, establishing the ruler first without making it a threshold. The second level adds teeth: on 30 May 2025, GB 36980.1-2025, Limits of energy consumption for electric vehicles — Part 1: Passenger cars, was published, changing in nature from voluntary to mandatory, effective 1 January 2026 and fully replacing the voluntary version, with limits about 11% tighter than the previous edition; the example given in the SAMR's interpretation is that a model of around 2 tonnes should use no more than 15.1 kWh per 100 km (SAMR basis, published 2025-12-26).

From the third level the fiscal side runs in parallel: Announcement No. 24 of 2025 from the Ministry of Industry and Information Technology, the Ministry of Finance and the State Taxation Administration wrote this limit straight into the technical requirements for the purchase-tax break — from 1 January 2026, a battery electric passenger car listed in the tax-reduction catalogue must not exceed the energy consumption per 100 km of the corresponding limit in GB 36980.1—2025, and models that do not comply are removed from the catalogue. The same number now has two identities: the floor of "fail it and it cannot go on sale" and the threshold of "fail it and you get no purchase-tax break". The fourth and fifth levels land inside the factory: at vehicle level the consumption target is set as "the limit minus a margin" and then broken down into assembly and part metrics such as e-drive efficiency, vehicle weight reduction and low drag — for the framework under which the motor system is assessed, see [[motor-evaluation|traction motor evaluation metrics]]; the SAMR estimates that after the technical upgrade, range at unchanged battery capacity can rise by around 7% on average.

#### The policy toolbox: five kinds of tool, each with its own entrance

Mandatory standards (GB) enter through the approval gate and hold the line on "can it go on sale"; fiscal incentives enter through the catalogue gate and hold the line on "is it worth buying" — the current terms being Announcement No. 10 of 2023 from the Ministry of Finance and two other departments: purchase tax on new energy vehicles was exempt in 2024–2025 (exemption capped at RMB 30,000 per new energy passenger car) and halved in 2026–2027 (reduction capped at RMB 15,000 per car), and the policy has been extended to the end of 2027; usage-rights incentives (road access, licence plates) are set by each locality; market access (approval announcement and production qualification) governs who is allowed to build cars. Within one level of transmission, several kinds of tool can stack.

The credit category runs on its own track. Dual credits is the common name for the Measures for the Parallel Management of Average Fuel Consumption and New Energy Vehicle Credits of Passenger Car Enterprises: an enterprise whose average fuel consumption is above the compliance value generates negative fuel-consumption credits, and one whose NEV production share falls short of the required ratio generates negative NEV credits; negative credits must be offset to zero within a set period, and positive credits can be traded between enterprises — it does not hand out money, but turns building new energy vehicles itself into a tradable compliance asset. The measures came out in 2017 and were revised twice, in 2020 and 2023 (the current revision is Order No. 64 of five departments, in force from 1 August 2023); the required NEV credit ratios for 2026 and 2027 are 48% and 58% respectively (MIIT Decree No. 294 of 2025). Different entrances mean different transmission paths: standards change access, fiscal policy changes cost, and credits change who pays on whose behalf between enterprises.

#### Timing: build products against a future effective date

Publication date is not the effective date. GB 36980.1-2025 was published on 30 May 2025 and took effect on 1 January 2026, seven months apart; a car's development, though, is measured in years — a project still running when the standard came out had to stop and re-benchmark. So carmakers schedule product plans backwards from a future effective date: a car kicked off today carries, in its design inputs, the regulations of the year it goes on sale, not today's.

The new rules govern new production. The SAMR's line on the new consumption standard is that enterprises must carry out the necessary technical upgrades on products leaving the factory, and cars already sold or in dealer stock usually have transition arrangements; tightening itself is the norm rather than the exception — the consumption limit moved from voluntary to mandatory and got about 11% tighter, while the purchase-tax technical requirements in the same batch raised the plug-in hybrid electric-range threshold to a conditional equivalent all-electric range of no less than 100 km. To a carmaker, regulation is not a document but a step line that keeps moving up.

Phase-outs and switches sit on the timeline too: the purchase-tax break has run since September 2014, was extended three times (2017, 2020, 2022), and the current announcement extends it to the end of 2027 with the support stepping down year by year (exemption turning into a half rate); the Ministry of Finance preliminarily estimates total relief for 2024–2027 at around RMB 520 billion. Tools that give money are contracting while tools that give thresholds, credits and road access take over, and policy drive is gradually giving way to market drive (see [[market-penetration|market penetration]]). That is also why this entry covers only the transmission mechanism and does not judge whether a policy is good or bad — the same document means completely different things in different years.

#### Where the chain drops: locating a transmission failure

- The failure: a model is calibrated to the previous edition's limit, and after the switch its test value, only a little under the old limit, exceeds the new one; or a model on sale suddenly disappears from the tax-reduction catalogue and the sales side only then finds the consumption metric no longer matches. The chain has not broken at the policy level; it has broken at the standards–design–approval interfaces.
- The test: lay out three columns — limit, design target, measured value — and check each. ① Does the design target leave a margin above the limit — GB 36980.1-2025 took effect on 2026-01-01 and fully replaces GB/T 36980-2018, with limits about 11% tighter than the previous edition and a model of around 2 tonnes held to no more than 15.1 kWh per 100 km; a model designed right at the old limit has no margin left when the edition changes. ② Was the test run under the current edition's test method and pass/fail rules — a value measured by the old method cannot be compared directly with the new limit. ③ Does the declared value fall in the right limit band for that model — the standard sets graded requirements for model bands and their corresponding limits, with the specifics subject to the standard text; adding equipment or changing the battery changes the band, and a change of band changes the limit.
- Response and prevention: write the post-effective-date limit into the design inputs at project kick-off and leave a margin; retest under the new method before approval instead of extrapolating from old data; use one set of measured data for both the approval announcement and the catalogue filing. As prevention, keep "standard number + edition + effective date + test-method edition" as one column of the design-input checklist and refresh the whole column whenever a standard changes edition.

### 使用场景

**什么时候用**

- When you see a policy news item (a new national standard, a subsidy adjustment, a new credit rule) and want to know how it relates to technology — first place it on the chain, then see what it transmits to the next level down

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>You see "new national standard"</span><span class="mk-tag blue">ask the effective date first</span></div><div class="mk-row between"><span class="mk-tag gray">then who cites it</span><span class="mk-tag orange">approval / catalogue / credits</span></div></div>
```

- When reading a spec sheet or a technical proposal, work backwards to why a number is pinned down so tightly — many metrics are a limit clause plus a margin

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Tight spec number</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>Find the limit it came from</span><span class="mk-tag gray">standard number + effective date</span></div></div>
```

**什么时候不用**

- Don't use this entry to look up the technical content of a specific standard — limit tables and test procedures belong to the technical topics and to the standard text itself; this entry only covers the transmission mechanism

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Looking for a limit table here</span><span class="mk-tag red">wrong door</span></div><div class="mk-row between"><span class="mk-tag gray">Where to go</span><span class="mk-tag gray">the standard text / technical cards</span></div></div>
```

- Don't use this entry to forecast a policy's effects or judge whether it is good — the transmission mechanism does not answer "should it", only "how does it travel"

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Asking "is this policy good?"</span><span class="mk-tag red">this entry does not answer it</span></div><div class="mk-row between"><span class="mk-tag gray">What it answers</span><span class="mk-tag gray">how policy becomes metrics</span></div></div>
```

### 容易混淆

- vs **Mandatory National Standards (GB) and Voluntary National Standards (GB/T)**：a GB must be met and failing it means the car cannot go on sale; a GB/T is adopted voluntarily, yet rating programmes and policy documents often cite it into a de facto threshold. The energy-consumption limit is the sample of voluntary turning mandatory: GB/T 36980-2018 scouted the way for seven years, and GB 36980.1-2025 took over and tightened by about 11%.
- vs **Subsidies**：a subsidy (such as the purchase-tax break) is a fiscal tool that changes the cost of buying a car directly and comes with an explicit phase-down timetable (halved in 2026–2027, with the reduction capped at RMB 15,000 per new energy passenger car); dual credits is a credit tool that trades compliance allowances between carmakers and does not touch the consumer's wallet directly. Both sit in the same toolbox, but their entrances and their beneficiaries differ.
- vs **Standards**：policy answers "what do we want to achieve" (energy saving and emission reduction, industrial upgrading) while a standard answers "how is it quantified and how is it judged" (limits, test methods, pass/fail rules). Policy documents usually contain no technical parameters — the parameters live in the standard text; the "new policy" in a news story is often, one level down, a standard being revised.

### 选择题

A carmaker starts developing a battery electric passenger car in mid-2025 and plans to launch it in 2028. Which of the following statements about the effect of the GB 36980.1—2025 energy-consumption limit on this car is correct?

- A. The standard was only published in May 2025, later than the project start, so it falls outside the cut-off between old and new projects and the car need not comply when it launches in 2028
- B. The standard takes effect on 1 January 2026, so products leaving the factory for a 2028 launch must meet the corresponding limit, and the design target has to leave a margin above the limit
- C. The standard is voluntary (GB/T) and each enterprise can decide for itself whether to follow it

答案: B

解析: GB 36980.1—2025 is a mandatory national standard, published 2025-05-30 and effective 2026-01-01, and after that date products leaving the factory must meet the limit (SAMR basis). Product planning is scheduled backwards from a future effective date: a car launching in 2028 has to have the limit written into its vehicle consumption target at project kick-off, with a margin left, and then broken down into part metrics such as e-drive efficiency and lightweighting. "Voluntary" refers to the old GB/T 36980-2018 from 2018, which the mandatory version has fully replaced.

### 告诉 AI

Treat this entry as a five-level transmission chain: policy goals → laws and standards → type approval → vehicle design → component specifications. Whenever you cite a specific standard, give its number, its nature (mandatory GB / voluntary GB/T) and its publication and effective dates (for example GB 36980.1—2025, published 2025-05-30, effective 2026-01-01); whenever you cite a fiscal or credit policy, give the announcement number and the time window it applies to (for example Announcement No. 10 of 2023 from the Ministry of Finance and two other departments: purchase tax halved in 2026–2027, with the reduction capped at RMB 15,000 per new energy passenger car); write "not disclosed" outright when no official original source can be found, do not use a self-media retelling as a source, and do not predict or judge the effects of a policy.

### 接下来学什么

- [[business-metrics]] —— next stop: beyond policy, how to read the numbers on the business side
- [[vehicle-safety]] —— extension: one of the areas where mandatory standards are densest

### 来源

- SAMR, "The world's first mandatory standard for EV energy consumption is about to take effect" (2025-12-26; GB 36980.1—2025 effective from 2026-01-01, about 11% tighter than the previous voluntary standard, a model of around 2 tonnes should use no more than 15.1 kWh per 100 km, and range rises by about 7% on average after the technical upgrade)：https://www.samr.gov.cn:8007/xw/sj/art/2025/art_72323bbf4d894a7ab4b933a037d26fc5.html
- National Standards Information Public Service Platform, detail page for GB 36980.1-2025, Limits of energy consumption for electric vehicles — Part 1: Passenger cars (mandatory, current; published 2025-05-30, effective 2026-01-01; fully replaces GB/T 36980-2018)：https://std.samr.gov.cn/gb/search/gbDetailed?id=36A29D07E2AAD444E06397BE0A0ACC4C
- Ministry of Finance, "The purchase tax reduction policy for new energy vehicles is extended to the end of 2027" (2023-06; exempt in 2024–2025 with the exemption capped at RMB 30,000 per new energy passenger car, halved in 2026–2027 with the reduction capped at RMB 15,000 per car; in force since September 2014 and extended three times before; total relief for 2024–2027 estimated at around RMB 520 billion)：https://m.mof.gov.cn/czxw/202306/t20230625_3891974.htm
- Announcement No. 24 of 2025 from the Ministry of Industry and Information Technology, the Ministry of Finance and the State Taxation Administration, "Announcement on the technical requirements for new energy vehicle products eligible for vehicle purchase tax reduction in 2026–2027" (drafted 2025-09-22; from 2026-01-01 a battery electric passenger car's energy consumption must not exceed the corresponding GB 36980.1—2025 limit, non-compliant models are removed from the tax-reduction catalogue, and the plug-in hybrid electric-range threshold is raised)：https://www.gov.cn/zhengce/zhengceku/202510/content_7053638.htm
- MIIT, "Notice on matters concerning the management of average fuel consumption and new energy vehicle credits for passenger car enterprises in 2026–2027" (MIIT Decree No. 294 of 2025, 2025-11-07; the required NEV credit ratios for 2026 and 2027 are 48% and 58% respectively; the opening lines set out the revision history of Orders No. 44, No. 53 and No. 64)：https://www.miit.gov.cn/jgsj/zbys/qcgy/art/2025/art_1efdb5ad57014ece905d62211dcd9e1c.html
