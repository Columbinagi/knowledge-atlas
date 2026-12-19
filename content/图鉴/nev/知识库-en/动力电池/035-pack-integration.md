## 035. Pack Integration

- id: `pack-integration`
- 分类: `c18`

### 你可能会说

> The news throws around a pile of acronyms — CTP, CTB, CTC — and talks about "no modules", "no battery pack" and "battery-body integration". Isn't it just cells being put together into a pack? How does putting a pack together produce so many names?

### 是什么

Pack integration is the structural approach to combining cells into a battery pack, and its main line of evolution is to cut out the intermediate levels and seat the cells directly into a larger structure — from the three levels of "cell → module → pack", to module-free CTP, and on to CTB/CTC merged with the body; every level of compression trades for structural efficiency, and trades away ease of repair and safety isolation.

### 详解

- It picks up the thread left by [[battery-cell]] — "the module level in the middle is being compressed": this entry is about how that compression happens — why modules exist, what is gained when they are cut, and what is gained again when the cut goes further and merges with the body.
- The evolution has two levels: the first, CTP, cuts the module so that cells go straight into the pack, and the pack is still an independent vehicle part; the second, CTB/CTC, cuts the boundary between pack and body as well, merging the pack's top cover or housing with the body structure — the two levels do not cut the same thing, and calling both "integration" and leaving it there will not do.
- The driver is "structural efficiency": more cells fitted into a pack of the same volume and weight, which benefits both range and cost; when CATL first introduced CTP in 2019 its official figures were a 15%–20% improvement in volume utilisation and 40% fewer parts, and the third-generation CTP Kirin battery launched in 2022 reached 72% system volume utilisation (system-level basis).
- But every level that gets cut once carried duties: the module housing's thermal and incident isolation, the after-sales convenience of repairing module by module, and the cushioning an independent pack housing gives to crash load transfer — the fewer the levels, the more these duties have to be redesigned into the remaining structure, and the harder safety and repair become.
- One company's approach cannot be pasted onto another's: BYD's CTB merges the battery top cover with the body floor (the tray remains), Leapmotor's CTC uses the body structure as the pack's outer structure as well, and Tesla's structural pack brings the pack into the body's load path as a whole — CTB and CTC are not two names for one technology.
- Boundaries: this entry covers only "how the structure is assembled" — the cell itself belongs to [[battery-cell]], the chemistries to [[lfp]] and [[ternary]], the thermal-runaway mechanism to [[thermal-runaway]], crash safety to [[vehicle-safety]], and giga casting on the body side to [[giga-casting]].

### 先知道

- Cell（见 [[battery-cell]]）
- Traction Battery（见 [[battery-system]]）
- "CTP", "CTB" and "CTC" are short for Cell to Pack / Cell to Body / Cell to Chassis, literally "cell to pack / to body / to chassis"

### 别名

pack integration、battery pack integration、module-free pack、CTP technology、CTB technology、CTC technology、battery-body integration、structural battery pack

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: three generations of pack integration side by side from left to right — in the first, a pack shell holds modules and each module holds cells (pack / module / cell, three layers), with an arrow labelled "drop module"; in the second, CTP, the pack shell holds wider cells directly (pack / cell, two layers), with an arrow labelled "pack meets body"; in the third, CTB/CTC, the body structure doubles as the pack shell, with lid and body floor merged, and cells sit directly in the body (body / cell, one layer); a footer notes that fewer layers mean higher structural efficiency but harder isolation and repair."><defs><marker id="mk-pack-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-pack-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-pack-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-pack-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-pack-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-pack-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="16" y="56" width="106" height="92" rx="6" fill="var(--bg-soft)" stroke="var(--text-2)" stroke-width="1.6"/><rect x="22" y="64" width="46" height="78" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/><rect x="72" y="64" width="46" height="78" rx="3" fill="var(--surface)" stroke="var(--text-2)" stroke-width="1.2"/><rect x="27" y="70" width="17" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="48" y="70" width="17" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="77" y="70" width="17" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="98" y="70" width="17" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="146" y="56" width="106" height="92" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.6"/><rect x="147" y="66" width="20" height="74" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="175" y="66" width="20" height="74" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="203" y="66" width="20" height="74" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="231" y="66" width="20" height="74" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="276" y="56" width="106" height="92" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.8"/><rect x="276" y="56" width="106" height="14" rx="4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1.2"/><rect x="277" y="74" width="20" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="305" y="74" width="20" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="333" y="74" width="20" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><rect x="361" y="74" width="20" height="66" rx="4" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1"/><line x1="124" y1="64" x2="144" y2="64" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-pack-b)"/><line x1="254" y1="64" x2="274" y2="64" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-pack-b)"/><text x="134" y="44" text-anchor="middle" fill="var(--brand)">drop module</text><text x="264" y="44" text-anchor="middle" fill="var(--brand)">pack meets body</text><text x="69" y="176" text-anchor="middle" fill="var(--text-2)">pack/module/cell</text><line x1="69" y1="163" x2="69" y2="142" stroke="var(--text-2)" stroke-width="1.6"/><text x="199" y="176" text-anchor="middle" fill="var(--text-2)">pack / cell</text><line x1="199" y1="163" x2="199" y2="140" stroke="var(--text-2)" stroke-width="1.6"/><text x="329" y="176" text-anchor="middle" fill="var(--text-2)">body / cell</text><line x1="329" y1="163" x2="329" y2="148" stroke="var(--text-2)" stroke-width="1.6"/><text x="200" y="206" font-size="12" text-anchor="middle" fill="var(--text-3)">fewer layers: efficiency up, isolation &amp; repair harder</text></g></svg>
```

### 一句话

Fewer levels, higher structural efficiency — but every level that is cut once carried sampling, isolation and repair duties, and the remaining structure has to take them on again; the evolution is not free.

### 演示注解


Figure note: Flow view — three layers down to one: drop the module, then the pack shell.

The diagram makes one point: pack integration evolves by cutting out the middle layers one by one — three generations side by side, three layers (pack / module / cell) → two layers (CTP: pack / cell, the module gone) → one layer (CTB/CTC: the body doubles as the pack shell, lid and body floor merged, cells going straight into the body). Block sizes and counts do not stand for the real number of cells; they show nesting only, and the two arrows each name one thing that gets cut — an order of evolution, not a time axis.

The two directional rows under the old three panels (structural efficiency: low / higher / highest; isolation and repair: easy / harder / hardest) come off the drawing, and the conclusion moves into the footer: fewer layers mean higher structural efficiency — more cells fit into the same volume and weight; but every cut layer used to carry duties that the remaining structure must take back: integrating the voltage and temperature sensing harnesses, handling and assembly by module plus module-level service replacement, the module shell as thermal and event isolation, and the separate pack shell as crash-load buffer. Figures that can be checked: CATL launched CTP in September 2019, officially claiming 15%–20% higher volume utilisation and 40% fewer parts, and being first to push system volume utilisation past 50%; the Kirin battery (third-generation CTP) in June 2022 claimed 72% system volume utilisation; BYD Blade cells in March 2020 skipped modules and formed the pack directly. Read the basis first: 15%–20% and 40% are improvements over the conventional design while 72% is an absolute system-volume-utilisation figure — different denominators and baselines, so they cannot be ranked together.

The merged drawing in the old right-hand column does not stand for any one maker design: BYD CTB (May 2022) merges the pack lid with the body floor and keeps the tray (the whole-vehicle sandwich is lid / Blade cells / tray; the official claim is over 40000 N·m/° torsional stiffness, 40500 for the Seal); Leapmotor CTC (April 2022) lets the body structure double as the pack outer structure, calling the C01 the "first EV without a separate battery pack" (10 mm more vertical space, 14.5% more pack layout space, 10% more range, 25% higher torsional stiffness); the Tesla structural pack folds the pack into the body load path together with a single-piece front casting and in-house 4680 cells (Texas deliveries from April 2022; the Q2 update said the line can switch flexibly between structural and non-structural packs). What gets merged, and how much, differs — CTB and CTC are not two names for one technology.

Three more accounts sit outside the drawing: first, safety isolation — with cells touching cells, suppressing thermal propagation needs redesigned cold plates and insulation pads (Kirin puts cooling between cells, officially quadrupling the heat-transfer area; see [[thermal-runaway]]); second, repair and insurance — the module era allowed module-level replacement, while an integrated pack may be handled as a whole when damaged (Reuters, March 2023: a pack can be nearly half the vehicle price, and some EVs are scrapped after minor scrapes because the pack is hard to assess and repair; the Texas-built Model Y structural pack was called "zero repairability" by experts quoted); third, crash load path — once the battery is a structural member, crash loads must either bypass it or pass through it under control (see [[vehicle-safety]]). Also restored from the old figure: the long "cutting layers one by one" arrow at the bottom is replaced by the two short labelled arrows; and pack/system-level standards (GB/T 31467.3-2015: vibration, mechanical shock, crush, thermal propagation) and the whole-vehicle mandatory standard (GB 38031-2025, thermal propagation requiring no fire or explosion of the pack after a single-cell thermal runaway, effective 2026-07-01) are two different regimes whose test conditions and criteria cannot substitute for each other.

### 主线位置

当前: 4

标题: Where this term sits in the "Traction Battery" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Cells and formats —— what a cell is, and the three packaging formats
2. Mainstream chemistries —— LFP and NMC
3. New chemistries —— LMFP and sodium-ion
4. Pack integration and structure —— the move from modules to CTP/CTC
5. Management and safety —— BMS and thermal runaway
6. Life and degradation —— fade mechanisms and warranty bases
7. Voltage and interfaces —— how the battery sets the vehicle's voltage platform

### 正文分点

#### Why modules exist: first be clear about what is being cut

Traditional assembly has three levels: cell → module → pack (CATL's official 2019 press release put it as "from cell — module — pack"). The module, the middle level, carries three jobs: it integrates the voltage and temperature sensing harnesses of dozens or hundreds of cells first, so that the battery management system can connect in one go; it pre-assembles many small cells into a unit that is easy to handle and install, so that both line operations and after-sales replacement work module by module; and the module housing and cushioning structure also cushion thermal and incident isolation between the cells. The cost is written in volume and weight: a module's side plates, end plates and fasteners take up space and weight while storing no energy — the industry calls "how many cells fit into a pack of the same size" structural efficiency (the common basis is the pack's system volume utilisation, the share of usable space in the pack volume), and the module level is the biggest single loss in it. To raise structural efficiency you first have to settle that account.

#### CTP: cut the module, give the space back to the cells

CTP (Cell to Pack) skips or simplifies the module and lets cells go straight into the pack. Three milestones mark it: in September 2019 CATL launched CTP, the world's first module-free pack, with official figures of a 15%–20% improvement in volume utilisation and 40% fewer parts, and was first to push system volume utilisation past 50%; in March 2020 BYD launched the blade battery, with slender cells skipping the module to form the pack directly; in June 2022 CATL launched the third-generation CTP Kirin battery, officially described as a new high in system integration with volume utilisation breaking 72%, mass-produced and fitted to cars from 2023 (debuting on the Zeekr brand). Reading these numbers requires particular care over the basis: 15%–20% and 40% are improvements relative to the traditional approach while 72% is an absolute system volume utilisation, and their denominators and comparison baselines all differ, so they cannot be lined up in one ranking. The common logic, though, is consistent: give the space and weight the module took back to the cells, and buy higher structural efficiency.

#### CTB and CTC: the pack and the body grow together, but each company grows them differently

Go one level further and what gets cut is the boundary between the pack and the body. BYD's CTB (Cell to Body), launched in May 2022, merges the battery top cover with the body floor, turning a "pack sandwich" into a "whole-vehicle sandwich", first fitted to the Seal (officially described as the world's first mass-produced CTB model), with an official launch figure of over 40,000 N·m/° of whole-vehicle torsional stiffness (40,500 for the Seal) — note that in BYD's approach the tray still exists, and the vehicle sandwich is "top cover, blade battery, tray". Leapmotor's CTC (Cell to Chassis), launched in April 2022, integrates the battery, chassis and lower body in one design and uses the body structure as the pack's outer structure as well, first fitted to the C01 — officially called "the world's first EV without a separate battery pack", with official figures of 10mm more vertical space, 14.5% more battery layout space, 10% more combined range and 25% more torsional stiffness. Tesla's structural pack goes in a similar direction: according to its Q1 2022 update, from April 2022 the Texas plant delivered the first Model Ys with in-house 4680 cells, a single-piece front body casting and a structural pack; the Q2 2022 update added that the Texas line can flexibly switch between models with a structural pack and with a non-structural pack. The three are not the same thing: CTB merges the top cover and the floor with the tray still there; CTC lets the body double as the pack housing; Tesla brings the pack into the body's load-bearing structure as a whole and pairs it with giga casting. What is merged, and how far, differs from one to the next, and news about one cannot be pasted onto another.

#### Fewer levels, more trade-offs: three accounts beyond efficiency

Structural efficiency is not free; it is paid for with three new accounts. The first is safety isolation: the module housing used to cushion and separate the cells, and once cells sit against cells, suppressing thermal propagation depends on new parts such as cooling plates and insulation pads being redesigned — the Kirin battery putting the cooling function between the cells (officially, a fourfold increase in heat-exchange area) is exactly a response to that problem; the thermal-runaway mechanism itself is unfolded in [[thermal-runaway]]. The second is repair and loss assessment: in the module era a module could be replaced on its own, whereas an integrated pack may have to be handled as a whole once damaged — an industry report by Reuters in March 2023 observed that quite a few EVs were scrapped after a light knock because the pack was hard to assess and repair (on the report's basis a pack can be close to half a vehicle's price), and the structural pack of a Texas-built Model Y was judged "zero repairability" by the experts interviewed — the 4680 cells are bonded into the pack with structural adhesive and hard to remove individually; Ford and GM said over the same period that their packs were easier to repair. Loss assessment and insurance logic are being rewritten along with pack integration. The third is crash load transfer: once the battery is a structural part, crash loads must either bypass it or pass through it in a controlled way, the load path has to be redesigned, and validating structural safety becomes more complex — that is unfolded in [[vehicle-safety]].

#### Before reading an integration number, ask three questions

The numbers already seen in this entry have demonstrated how much the basis matters, so here is the checklist. First, ask about the denominator — "volume utilisation" is a pack system-level basis: saying that a pack's volume utilisation is 72% does not mean 72% of the space inside the cells is used, still less that it is cell energy density. Second, ask about the baseline: "15%–20% higher", "25% more" and "stiffness doubled" are each relative to something (the traditional approach? the company's own previous generation? another company's product?), and different baselines are not comparable. Third, ask about the point in time and the stage — figures from a launch may differ from performance after mass production (the Kirin was launched in June 2022 but only mass-produced in 2023). With all three, a number can enter a comparison; missing any one, note the basis first and look at the conclusion after. As of a search in October 2026 these integration metrics still have no unified public standard definition, and each company's basis is whatever its own official release says.

#### Dimensions and standards: where the pack-level safety requirements sit

Once the integration approach changes, the key dimensions to watch and the standards to test against change with it. There are two key dimensions. One is the pack's vertical height — it is constrained at once by the vehicle floor height, the ground clearance and the cabin space, and the thinner the pack, the more room there is for vehicle stance and range; CTB/CTC merge the top cover with the floor, and what that saves is exactly this order of 10 mm of vertical space (Leapmotor's official figure for the C01 is 10 mm more vertical space). The other is the gap left between cells for thermal barriers, venting and cushioning — CTP/CTC pack the cells more densely, that gap is compressed, and safety design can only make it up with materials (aerogel pads, insulation boards) and structure (directed venting, pressure-relief channels). The dimension chain also carries the tray frame, the cooling plate thickness and the fasteners; they store no energy and all sit in the denominator of structural efficiency.

On the standards side, pack- and system-level safety requirements and test methods are set by GB/T 31467.3-2015 "Lithium-ion traction battery pack and system for electric vehicles — Part 3: Safety requirements and test methods": the standard sets graded requirements for pack/system-level safety items such as vibration, mechanical shock, crush and thermal propagation, with the specific items and criteria as given in the standard's own text. Battery safety once fitted to the vehicle is tested under GB 38031-2025 "Safety requirements for traction batteries for electric vehicles", whose thermal propagation item requires that after a cell runs away the pack must not catch fire or explode (in force 2026-07-01; the mechanism is in [[thermal-runaway]]). When reading a company claim, first sort out whether it speaks of a "pack-level test" or a "vehicle-level test" — the test conditions and criteria differ and the two cannot stand in for each other.

#### Failure symptoms and field criteria: after a bottom strike or a crash, where an integrated pack fails first

Fewer structural levels mean the energy of a bottom strike or a crash no longer meets an independent pack housing first, and failure travels straight from the underbody shield to the cells. Typical symptoms: after a bottom strike or a low-speed impact, the underbody shield is dented and the sealing face of the lower housing (the tray) deformed, followed by coolant leakage, falling insulation resistance, an abnormal cell voltage spread, or one area of cells running hot during charging — none of these is "the battery suddenly failing"; the deformed housing has passed the stress on to the cells and the connections.

Field criteria (engineering basis; thresholds vary by model and maker, and the authorised service manual is authoritative): (1) on a lift, an underbody shield dent deeper than 5 mm, or visible deformation and coolant leakage at the tray sealing face, means "the pack must be opened and inspected" and the car must not be driven on; (2) measure the insulation resistance between the pack's positive and negative terminals and the housing with an insulation tester — below 100 Ω/V (the insulation basis scaled by the system's nominal voltage) means an insulation fault and the high-voltage system must not be energised; (3) after the car has rested, read the BMS data: a temperature difference between sampling points in the same pack that stays above 5 ℃, or a cell voltage spread above 50 mV, is a sign of a local internal short or a bad connection, so the pack must be shut down and sent for inspection. The order of handling is: stop use, isolate the vehicle, cut the power and contact an authorised service centre to open the pack; prevention rests on the underbody shield and load-path design, on a BMS insulation and voltage-spread self-check triggered after a crash, and on regular inspection of the underbody shield.

### 使用场景

**什么时候用**

- When you read a new-car claim about CTP/CTB/CTC, ask first "which level was cut, and what was it merged with", then place it on this entry's evolution path

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Claims "CTP"</span><span class="mk-tag blue">the module is what gets cut</span></div><div class="mk-row between"><span>Claims "CTB/CTC"</span><span class="mk-tag orange">the pack-to-body boundary is cut</span></div></div>
```

- When comparing companies' "integration" or "utilisation" numbers, check the denominator basis and the comparison baseline first, then decide whether a comparison is possible

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>What is the denominator of 72%</span><span class="mk-line" style="width:44%"></span></div><div class="mk-row"><span>"25% more" than what</span><span class="mk-line" style="width:32%"></span></div></div>
```

**什么时候不用**

- Don't treat CTB and CTC as two names for one technology — what each company merges, and how far, differs

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>CTB = CTC renamed</span><span class="mk-tag red">different things merged</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">ask which level was cut</span></div></div>
```

- Don't read "higher structural efficiency" straight as "a better battery" — every level of compression comes with costs in isolation, repair and loss assessment

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">More integrated = better battery</span><span>only one side of the account</span></div><div class="mk-row between"><span class="mk-tag gray">The other side</span><span class="mk-tag gray">isolation · repair · loss assessment</span></div></div>
```

### 容易混淆

- vs **CTP / CTB / CTC**：the three cut different levels — CTP cuts the module and the pack stays an independent part; CTC integrates the battery with the chassis and lower body in one design (Leapmotor officially calls the C01 an EV without a separate battery pack); CTB merges the battery top cover with the body floor (in BYD's approach the tray remains). They are not different names for one technology, and they cannot be lumped together as an "integrated battery".
- vs **Blade battery**：a blade battery is about cell format (a long, thin prismatic LFP cell) while CTP/CTB is about pack integration — the same distinction as the cell entry's "format is the shell, chemistry is the core" (see [[battery-cell]]); format and integration are two dimensions as well: a blade cell is assembled directly in a CTP-style approach and doubles as a structural part in CTB (see [[lfp]]).
- vs **Giga casting**：giga casting is a body manufacturing process (merging dozens of stamped parts into one large casting) while CTB/CTC is a way of integrating the battery with the body — Tesla uses both at once (a giga-cast body plus a structural pack), but they solve different problems at two different stages, and the body side is unfolded in [[giga-casting]].

### 选择题

A carmaker launches a new model claiming "battery-body integration, a big jump in integration". Which of the following statements is correct?

- A. The more integrated the battery, the easier it is to repair and the lower the after-sales loss-assessment cost
- B. CTB and CTC are just different names for one technology and can be used interchangeably
- C. An integration number needs its basis (what the denominator is, what it is compared with) and the level that was cut asked about first — the isolation and repair duties the cut level used to carry have moved to the remaining structure, so integration brings more than benefits

答案: C

解析: Every level of the evolution is a trade: cutting the module buys space and fewer parts, but thermal isolation, the convenience of repairing module by module and the cushioning of crash load transfer all have to be taken on by the remaining structure — with cells against cells, suppressing thermal propagation is harder, and a damaged integrated pack may have to be handled as a whole. Companies' claimed bases (denominator, baseline, point in time) also differ: the Kirin's 72% is an absolute system volume utilisation while CATL's 15%–20% from 2019 is an improvement margin, and the two cannot be lined up in one ranking. There is no one-way relationship between the number of levels and "how good the battery is" — A has the direction reversed, and B confuses three approaches that merge different things.

### 告诉 AI

When explaining how traction-battery pack integration evolves, follow the order of starting from the three levels "cell → module → pack", CTP cutting the module, and CTB/CTC then merging with the body, and explain where the duties each cut level used to carry (sense-harness integration, handling and assembly, thermal and incident isolation) have moved to. Whenever you quote figures such as volume utilisation, part count or torsional stiffness, you must state the denominator basis (system-level or otherwise), the comparison baseline and the date (for example CATL's 2019 CTP: 15%–20% higher volume utilisation and 40% fewer parts, official figures; the Kirin battery launched in June 2022: 72% system volume utilisation, a system-level basis, mass-produced in 2023), since different companies use different bases and their figures cannot be compared directly; explain the difference between CTB and CTC (BYD keeps the tray, Leapmotor removes the separate pack housing) instead of lumping them together; cite companies only as examples, without judging which technology route wins, predicting which approach will be the endgame or writing investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[bms]] —— next stop: the brain that keeps hundreds of cells in line, the BMS
- [[battery-cell]] —— looking back: where it all starts, the cell and its three levels

### 来源

- CATL website, "The CTP pack's world premiere goes to the BAIC BJEV EU5" (2019-09-28; the traditional "cell — module — pack" wording, CTP's 15%–20% higher volume utilisation and 40% fewer parts)：https://www.catl.com/news/4051.html
- CATL website, "A new global high in integration: CATL launches the Kirin battery" (2022-06-23; third-generation CTP with volume utilisation breaking 72%, 255Wh/kg for the ternary system and 160Wh/kg for the LFP system, the cooling plate placed between the cells for a fourfold heat-exchange area, and the 2019 CTP being "first to push battery volume utilisation past the 50% mark")：https://www.catl.com/news/6467.html
- People's Daily Online, "BYD launches the 'blade battery' to remove the safety pain point of NEVs" (2020-03-29; the blade battery launched and rolling off the mass-production line, slender cells skipping the module to form the pack directly)：http://auto.people.com.cn/n1/2020/0329/c1005-31652673.html
- CCTV.com, "BYD's first e-Platform 3.0 model with CTB, the Seal, opens for pre-order" (2022-05-23; CTB launched, the battery top cover merged with the body floor, from a pack sandwich to a whole-vehicle sandwich, "the world's first mass-produced car with CTB technology", torsional stiffness above 40,000 N·m/°)：https://auto.cctv.com/2022/05/23/ARTI8F4qbMxmsxoLHYnjQsW2220523.shtml
- China Economic Net, "Backed by four debut technologies, the BYD Seal goes on sale from RMB 209,800" (2022-08-01; the Seal launched on 2022-07-29, the vehicle's "top cover, blade battery, tray" sandwich structure, the battery system being both an energy body and a structural part, whole-vehicle torsional stiffness 40,500 N·m/°)：http://auto.ce.cn/auto/gundong/202208/01/t20220801_37922641.shtml
- Leapmotor website, "Leapmotor is first to launch pack-free CTC technology, leading the traction battery into the 3.0 era" (2022-04-25; CTC integrates the battery, chassis and lower body in one design, the body structure doubles as the pack's outer structure, the C01 officially called "the world's first EV without a separate battery pack", 10mm more vertical space, 14.5% more battery layout space, 10% more combined range and 25% more torsional stiffness)：https://www.leapmotor.com/news/news-detail.html?id=963
- Xinhua, "Priced at RMB 183,800–276,800 for a limited time, Leapmotor's flagship C01 goes on sale" (2022-09-29; the Leapmotor C01 launched on 2022-09-28 with pack-free CTC battery-chassis integration)：http://www.xinhuanet.com/auto/20220929/d8c8b24568f54dc8aa634401021f1363/c.html
- Tesla Q1 2022 operating update (exhibit to Form 8-K, 2022-04-20; from April 2022 the Austin, Texas plant began delivering the first Model Ys with in-house 4680 cells, a single-piece front body casting and a structural pack)：https://ir.tesla.com/_flysystem/s3/sec/000156459022014917/tsla-8k_20220420-gen.pdf
- Tesla Q2 2022 operating update (SEC filing EX-99.1, 2022-07; the Texas plant can flexibly build both structural-pack and non-structural-pack models)：https://www.sec.gov/Archives/edgar/data/1318605/000156459022026048/tsla-ex991_130.htm
- Reuters, "Scratched EV battery? Your insurer may have to junk the whole car" (2023-03-20; a pack can be close to half a vehicle's price, some EVs are scrapped after a light knock because the pack is hard to assess and repair, the structural pack of a Texas-built Model Y was judged "zero repairability" by the experts interviewed, the 4680 cells are bonded with structural adhesive and hard to remove individually, and Ford and GM say their packs are easier to repair; quoted from a full-text repost archived on the Delaware state government website)：https://documents.dnrec.delaware.gov/Air/regulations/under-development/accii/2023/03212023_Henner.pdf
- GB/T 31467.3-2015 "Lithium-ion traction battery pack and system for electric vehicles — Part 3: Safety requirements and test methods" (national standard; pack/system-level safety requirements and test methods for vibration, mechanical shock, crush and thermal propagation, with the specific clauses as given in the standard's own text)
