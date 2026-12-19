## 045. Thermal Runaway

- id: `thermal-runaway`
- 分类: `c19`

### 你可能会说

> The news says an electric car "caught fire on its own", and the accident notice writes "battery thermal runaway" — why does a battery burn by itself? And once it does, why is the whole pack sometimes written off while at other times only a few cells are lost?

### 是什么

Thermal runaway is a chain of runaway exothermic chemical reactions inside a battery cell — a rise in temperature triggers an exothermic reaction, the heat it releases pushes the temperature higher again, and once the rate of heat generation exceeds the ability to remove it the reaction enters an irreversible acceleration that may end in venting, fire or even deflagration; it answers two questions: why a cell burns by itself, and how to hold that inside a single cell once it happens.

### 详解

- Its essence is a positive-feedback chain: "temperature rises → an exothermic reaction is triggered → more heat is released → the temperature rises further". The chain is built from reaction steps one above another, each with a temperature range taken from the literature; once the key step is crossed (the cathode decomposing and releasing oxygen), the cell is itself both fuel and ignition source, and extinguishing from outside rarely works — which is why battery fires so often reignite.
- There are three classes of trigger, all arriving at the same place: internal short circuit (lithium plating growing dendrites that pierce the separator, or manufacturing residue), electrical abuse (overcharge and over-discharge) and thermal abuse (spread from a neighbouring cell, or an external fire). Whichever route it comes in by, the outcome is that somewhere inside the cell the temperature crosses the first reaction threshold — and the BMS's day-to-day duty is exactly to hold voltage and temperature inside the safe window so that the first step is never triggered (see [[bms]]).
- "Thermal runaway" and "thermal propagation" are two terms in the standard: the former is the exothermic chain reaction of a battery cell causing an uncontrollable rise in temperature (what happens inside a cell), the latter is one cell's thermal runaway setting off the other cells in the pack one after another (the spread within the pack). Engineering containment targets mainly the latter — thermal barriers, venting and electrical isolation, matching the three propagation paths.
- The chain has a clear temperature staircase: SEI breakdown (about 80–120℃) → the anode reacting with the electrolyte (from about 120℃) → large-scale separator meltdown (PE about 135℃, PP about 165℃) causing a large-area internal short → the cathode decomposing and releasing oxygen (from about 140℃ for ternary, about 350℃ for LFP) → the electrolyte burning and internal pressure spiking. Each range is a literature basis and varies with cathode material and state of charge; see the body and the sources.
- Boundaries: this entry covers the chemical chain inside the cell and the containment of propagation inside the pack; whole-vehicle crash safety belongs to [[vehicle-safety]] and protection against high-voltage electric shock to [[hv-safety]] — that is the electrical line of defence against "electricity reaching a person", a separate system from this entry's chemical line of defence; cooling and thermal management system design belongs to [[charging-thermal]].

### 先知道

- LFP（见 [[lfp]]）
- Ternary Lithium（见 [[ternary]]）
- Battery Management System (BMS)（见 [[bms]]）

### 别名

thermal event (GB 38031-2025 terminology)、thermal propagation、chain exothermic reaction、battery thermal runaway

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view: a five-step one-way chain — trigger (internal short, etc.) → self-heating → separator melt → cathode oxygen release → venting and fire; the arrows run one way and speed up step by step without implying timing; the oxygen-release step is orange as the irreversible pivot, and the last step is red."><defs><marker id="mk-thermal-runaway-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-thermal-runaway-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-thermal-runaway-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-thermal-runaway-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-thermal-runaway-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-thermal-runaway-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="8" y="46" width="116" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="66" y="72.55" text-anchor="middle" fill="var(--text-2)">Short circuit</text><rect x="142" y="46" width="116" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="72.55" text-anchor="middle" fill="var(--text-2)">Self-heating</text><rect x="276" y="46" width="116" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="334" y="72.55" text-anchor="middle" fill="var(--text-2)">Separator melt</text><line x1="124" y1="68" x2="142" y2="68" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-thermal-runaway-b)"/><line x1="258" y1="68" x2="276" y2="68" stroke="var(--brand)" stroke-width="1.8" marker-end="url(#mk-thermal-runaway-b)"/><rect x="276" y="134" width="116" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.6"/><text x="334" y="160.55" text-anchor="middle" fill="var(--orange)">O₂ release</text><rect x="142" y="134" width="116" height="44" rx="6" fill="var(--red)" stroke="var(--red)" stroke-width="1.6"/><text x="200" y="160.55" text-anchor="middle" fill="var(--on-brand)">Vent / fire</text><line x1="334" y1="90" x2="334" y2="134" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-thermal-runaway-o)"/><line x1="276" y1="156" x2="258" y2="156" stroke="var(--orange)" stroke-width="1.8" marker-end="url(#mk-thermal-runaway-o)"/></g></svg>
```

### 一句话

Thermal runaway is a positive-feedback chain in which temperature buys heat release: three classes of trigger all arrive at the same place, crossing the first step, after which each step accelerates and nothing is reversible; what engineering has to do is not to put the fire out but to hold the incident inside a single cell with thermal barriers, venting and electrical isolation — and the national standard has already moved on from "give them 5 minutes to escape" to "it must not burn within 2 hours".

### 演示注解


Figure note: Flow view — trigger, self-heating, separator melt, oxygen release, then fire.

Schematic: the five steps show only the typical reaction order and magnitude reported in the literature — SEI breakdown around 80–120 °C, large-area separator meltdown (PE about 135 °C, PP about 165 °C), cathode decomposition releasing oxygen (NCM above roughly 140 °C, LFP above roughly 350 °C with a steep heat rise), and finally electrolyte burning with a pressure surge that vents and ignites; the temperatures vary with cathode material, state of charge and test method, so they are not one precise threshold, and the chain is often described with the three characteristic temperatures T1 (onset of self-heating), T2 (trigger) and T3 (maximum temperature). Cathode oxygen release is the pivot and is irreversible: the cell itself is both fuel and ignition source, which is why battery fires tend to reignite and are hard to put out from outside. Triggers are wider than an internal short — lithium dendrites piercing the separator, manufacturing impurities or burrs, overcharge and over-discharge, spreading from a neighbouring cell or an external fire — but all of them cross the first critical point; this figure shows the chain inside one cell, while that cell setting off the rest of the pack in turn is called thermal propagation. The old figure also carried two blocks of information: the three propagation paths in a pack with a gate on each — thermal insulation (aerogel mats) against conduction, directed venting plus a fire barrier against radiation and hot gas convection, fusing and electrical isolation against energy feed through the connections (several may act at once) — and the standards shift: GB 38031-2020 (in force 2021-01-01) required no fire and no explosion within 5 minutes of thermal runaway plus a thermal-event warning, buying occupants time to escape, while GB 38031-2025 (in force 2026-07-01) requires no fire, no explosion, no harmful smoke into the cabin, with the warning no later than 5 minutes after the trigger; type-approved models must comply from 2027-07-01. The arrows show one-way step-by-step acceleration only, not elapsed time.

### 主线位置

当前: 5

标题: Where this term sits in the "Traction Battery" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Cell and form factor —— what a cell is, and the three package forms
2. Mainstream chemistries —— LFP and ternary
3. New chemistries —— LMFP and sodium-ion
4. Pack integration —— from modules to CTP/CTC
5. Management and safety —— BMS and thermal runaway
6. Life and degradation —— fade mechanisms and warranty bases
7. Voltage and interfaces —— how the battery decides the vehicle's voltage platform

### 正文分点

#### Three classes of trigger: all arriving at the same first threshold

GB 38031-2020 defines thermal runaway as "the phenomenon in which the exothermic chain reaction of a battery cell causes an uncontrollable rise in battery temperature" — the key words are "chain reaction" and "uncontrollable". The ways it gets started are usually grouped into three classes. The first is an internal short circuit: improper charging, or charging in the cold, makes metallic lithium plate out on the anode surface and grow into dendrites that gradually pierce the separator; metal impurities and burrs left over from manufacturing plant the same hidden fault — anode and cathode touch directly across the separator, and the short point releases heat violently. The second is electrical abuse: overcharge makes the anode take up too much lithium, plates lithium and destabilises the cathode structure, while over-discharge damages the electrode and electrolyte interfaces; both build up the conditions for the reactions that follow. The third is thermal abuse: heat propagated from a neighbouring cell, or an external fire in an accident, heats the cell straight above the reaction threshold.

What the three routes share is that they all arrive at the same place: somewhere inside the cell the temperature crosses the threshold of the first exothermic reaction and connects to that positive-feedback chain in which temperature buys heat release. On the everyday line of defence, the BMS watches the voltage and temperature sensors and keeps the cells working inside the safe window (see [[bms]]); separator and electrolyte formulations and manufacturing cleanliness are the matching line of defence at the cell design stage. But no line of defence is an absolute guarantee — which is exactly the problem pack-level containment is there to solve.

#### The temperature staircase: an exothermic reaction chain that accelerates step by step

Thermal runaway is not an instantaneous "bang" but a series of reactions unfolding with temperature, and the academic literature usually describes it with the three characteristic temperatures T1, T2 and T3 proposed by Ouyang Minggao's group — T1 is where self-generated heat begins, T2 the trigger point of thermal runaway and T3 the maximum temperature. Between two of them lies one step of exothermic reaction:

The first step, SEI breakdown (about 80–120℃). The SEI (solid electrolyte interphase) is a passivation film on the anode surface that normally keeps the anode and the electrolyte from reacting directly; it has poor thermal stability and is the first link to fall — the common range in the literature is that decomposition starts at about 80–120℃ (some reviews write from 70℃; the bases differ), the decomposition itself releases heat, and it leaves the anode surface exposed.

The second step, the anode reacting with the electrolyte (from about 120℃). With its SEI protection gone, the lithiated anode meets the electrolyte directly and exothermic side reactions set in, producing hydrogen, carbon monoxide and flammable gases such as methane and ethane — internal pressure begins to build from this step.

The third step, large-scale separator meltdown (PE about 135℃, PP about 165℃). The separator is itself a safety design: when polyethylene (PE) melts it closes its micropores and cuts the ion path, calling the reaction to a halt of its own accord; but if the temperature keeps rising, the separator melts and shrinks over a large area, the anode and cathode touch directly over that whole area and it turns into a large-area internal short — heat generation jumps and the temperature curve turns from a gentle slope into a steep climb.

The fourth step, the cathode decomposing and releasing oxygen — the pivotal step of the whole chain. Layered-oxide cathodes such as ternary (NCM) begin to release lattice oxygen above about 140℃ (high-nickel systems earlier, and earlier the higher the state of charge), and the released oxygen oxidises the electrolyte violently with strong heat release; in LFP the phosphate group holds oxygen tightly, so it takes about 350℃ to decompose and the amount of oxygen released is small — this is the chemical root of its better thermal stability than ternary (for the trade-off between the two systems see [[lfp]] and [[ternary]]; they are only cited here, not unfolded). The onset temperature of oxygen release differs between papers with nickel content and state of charge, which is a normal difference of basis.

The fifth step, the electrolyte burns and internal pressure spikes. Gas is generated faster than the pressure-relief valve can vent it, and the cell erupts — hot electrolyte droplets, gases and particles are ejected and burn on meeting oxygen; after this step the cell temperature can reach several hundred degrees, making it a new ignition source inside the pack.

#### Containment: three gates that stop the neighbours

The heat released by a single cell in thermal runaway (up to several hundred kilojoules per kilogram on literature figures) is enough to push neighbouring cells past their thresholds too, and that is thermal propagation — a fire at the city gate burning the fish in the moat. Containment design sets one gate against each of the three propagation paths:

Against thermal conduction (case to case, terminal to terminal) there are thermal barrier materials — aerogel pads and other low-conductivity materials between cells, holding back the heat passed to a neighbour beyond the time it needs to reach its threshold temperature; against thermal radiation and convection of hot gases (the ejecta) there are directed vent paths and fire dampers — planning a route out for the hot ejecta that stays away from neighbouring cells and away from the cabin, rather than letting it wander inside the pack; and against electrical connections feeding energy in there is electrical isolation — if the failed cell is still paralleled into the circuit, the neighbours' current keeps pouring in to feed it, and fuses and isolation design are what disconnect it from the circuit.

These protections take up volume and cost and stand in direct trade-off with energy density: the evolution of pack integration from modules to CTP/CTC packs cells more densely (see [[battery-system]]), leaving less room for thermal barriers and venting, so safety design leans more on material and structural innovation. Beyond the pack level there is one more gate at vehicle level — escape-time design: even if protection fails, occupants must be given a window in which to be warned and to get out. That window is now written into the national standard, and it is the thread the next section follows.

#### How the standard evolved: from "get out in time" to "it must not burn"

GB 38031-2020 "Safety requirements for traction batteries for electric vehicles" (issued 2020-05-12, in force 2021-01-01) wrote occupant protection in thermal propagation into a mandatory standard for the first time, on the basis of "leaving escape time": after a battery cell goes into thermal runaway, the battery system must not catch fire or explode within 5 minutes and must provide a thermal-event warning signal, reserving safe escape time for the occupants (the MIIT's published basis; the standard's own wording is "provide a thermal event warning signal 5 min before thermal propagation causes a hazard in the passenger compartment").

GB 38031-2025 (issued 2025-03-28, in force 2026-07-01) replaced the basis entirely: the technical requirement for the thermal propagation test changed from "warning 5 minutes before fire or explosion" to "no fire, no explosion (warning still required), and no harm to occupants from smoke"; the warning signal must still be sent no later than 5 minutes after a cell is triggered into thermal runaway. According to an interpretation by experts from the China Automotive Engineering Research Institute who took part in drafting the standard, the new standard requires that after a cell is triggered into thermal runaway the battery pack or system must not catch fire or explode over an observation period of at least 2 hours, that no monitored point may exceed 60℃, and that no visible smoke may appear in the passenger compartment within 5 minutes either side of the thermal-runaway warning signal. Under the implementation arrangements, models newly applying for type approval must comply from 2026-07-01 and models already type-approved from 2027-07-01 (as of October 2026 the standard has taken effect on schedule).

The point of this revision is not the word "stricter" but that the line of defence has moved: the 2020 version assumed a cell might run away and the pack might catch fire, and tested whether occupants were given time to evacuate; the 2025 version requires the incident to be held inside the battery pack and not allowed to escalate into a fire — "no fire, no explosion" has gone from a marketing line to a regulatory floor. The way for a learner to read it: whenever you see any "battery safety" claim, ask first which version and which test item it corresponds to.

### 使用场景

**什么时候用**

- When you see news of an electric car fire or worry about battery safety, use it to read "catching fire on its own" as three layers: why the cell ran away, whether it spread inside the pack, and whether the occupants had time to get out — each layer has its own line of defence and its own test

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Why the cell ran away</span><span class="mk-tag blue">temperature staircase</span></div><div class="mk-row between"><span>Did it spread in the pack</span><span class="mk-tag orange">barrier · venting · isolation</span></div><div class="mk-row between"><span>Did occupants have time</span><span class="mk-tag gray">GB 38031 basis</span></div></div>
```

- When you hear a "no fire, no explosion" claim, use it to line up with the standard's basis: since July 2026 this is a mandatory requirement of the new national standard, and the question worth asking is "which version's test, triggered under what conditions"

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Maker's marketing</span><span class="mk-line" style="width:38%"></span></div><div class="mk-row between"><span>Standard basis</span><span class="mk-tag blue">GB 38031-2025</span></div></div>
```

**什么时候不用**

- Do not use thermal runaway to explain electrical problems after a crash such as power cut-off or leakage — that is the high-voltage safety system's business; after a crash the two run their own legs of the relay and do not explain each other

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Explaining leakage by thermal runaway</span><span>two separate systems</span></div><div class="mk-row between"><span class="mk-tag gray">Shock protection</span><span class="mk-tag gray">the High-Voltage Safety topic</span></div></div>
```

- Do not use a cell-level temperature threshold as a whole-vehicle safety criterion — the trigger temperature varies with material, state of charge and ageing, and the standard tests pack-level protective capability, not one temperature figure for one cell

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"135℃ means it melts"</span><span class="mk-tag red">≠ a vehicle safety line</span></div><div class="mk-row between"><span class="mk-tag gray">What is tested</span><span class="mk-tag gray">pack-level propagation protection</span></div></div>
```

### 容易混淆

- vs **Thermal propagation**：thermal runaway happens inside a battery cell (GB 38031's definition: the exothermic chain reaction of a cell causing an uncontrollable rise in temperature), while thermal propagation is one cell's thermal runaway setting off the rest of the pack one after another — the former is the ignition source, the latter the spread. The standard's "no fire, no explosion" tests the ability to contain propagation, that is the craft of "stopping the neighbours", not a requirement that a cell never runs away.
- vs **High-voltage safety**：high-voltage safety guards against "electricity reaching a person" — insulation monitoring, high-voltage interlock, cutting the power after a crash (see [[hv-safety]]); thermal runaway guards against "the battery burning by itself" — the chemical chain and the spread inside the pack. After a crash the two take over in turn: electrical safety is tested under GB/T 31498 and battery thermal safety under GB 38031, two independent systems on one car.
- vs **Thermal management**：the thermal management system (see [[charging-thermal]]) keeps cells working in a suitable temperature window day to day and prevents heat from building up — the everyday line of defence that stops the first step from happening; thermal-runaway protection is the extreme line of defence that contains it if it does happen. The two are far apart in temperature: a BMS high-temperature warning is usually at fifty or sixty degrees Celsius, whereas thermal runaway's reaction chain only starts with SEI decomposition at about 80–120℃.

### 选择题

A model's battery pack has passed the thermal propagation test to GB 38031-2025: after one cell is triggered into thermal runaway, it does not catch fire or explode over a 2-hour observation period. Which of the following statements is correct?

- A. It shows the cells in this battery will never go into thermal runaway — the chemical reaction chain inside the cell has been eliminated completely
- B. It shows a cell can still go into thermal runaway, but the pack's thermal barriers, venting and electrical isolation hold the incident inside a single cell, with no spread and no fire or explosion
- C. It shows the car will not catch fire within 2 hours of a crash — the thermal propagation test also covers whole-vehicle crash safety

答案: B

解析: Thermal runaway is an inherent failure mode of lithium-ion chemistry, and the standard cannot and does not require that a cell never runs away; GB 38031-2025 tests pack-level protection — no spread, no fire and no explosion after a cell runs away — and that rests precisely on designs such as thermal barrier materials, directed venting and electrical isolation. C confuses two systems: whole-vehicle crash safety is tested separately (electrical safety after a crash belongs to GB/T 31498), and the thermal propagation test does not cover crash conditions.

### 告诉 AI

When explaining thermal runaway in a traction battery, unfold it in four layers — three classes of trigger → the temperature staircase inside a cell → propagation and containment inside the pack → how the standard evolved. Any temperature figure quoted must be marked as a literature basis with its source (SEI breakdown about 80–120℃, PE separator melting about 135℃, PP about 165℃, ternary cathodes releasing oxygen from about 140℃ with high-nickel systems earlier, LFP decomposing and releasing oxygen at about 350℃ — each range varies with the material's nickel content and the state of charge), and a figure from one paper must not be written as a universal constant; on how the standard evolved, make the difference of basis clear between GB 38031-2020 (no fire or explosion within 5 minutes of thermal runaway, escape time reserved) and GB 38031-2025 (no fire, no explosion, warning still required, smoke must not harm occupants, in force 2026-07-01); keep the two pairs "thermal runaway versus thermal propagation" and "thermal runaway versus high-voltage safety" distinct; do not dramatise the details of specific incidents or name and judge companies' incident cases; where no authoritative source can be found write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[battery-degradation]] —— next stop: the less dramatic other side — everyday life and degradation
- [[lfp]] —— for contrast: why LFP triggers this chain later

### 来源

- Full text of GB 38031-2020 "Safety requirements for traction batteries for electric vehicles" (relayed by Lüliang Municipal Government information disclosure; issued 2020-05-12, in force 2021-01-01; the 3.x definitions of "thermal runaway / thermal propagation", and 5.2.7 occupant protection in thermal propagation, "provide a thermal event warning signal 5 min before thermal propagation causes a hazard in the passenger compartment")：http://www.lvliang.gov.cn/llxxgk/zfxxgk/xxgkml/gbmwj/jxw/fdzdgknr_55676/zcwjjjd_55680/202205/P020240508408754421926.pdf
- Full text of GB 38031-2025 "Safety requirements for traction batteries for electric vehicles" (relayed by the Qinhuangdao Municipal Administration for Market Regulation; issued 2025-03-28, in force 2026-07-01; 5.2.7 thermal propagation, "no fire, no explosion; the warning signal no later than 5 min after a cell is triggered into thermal runaway")：http://scj.qhd.gov.cn/BAFa08c0dc/New/qhdscjFile/2025-06-24/2d7df285-e7fe-448e-96f2-d9729dc4e618.pdf
- "The new national standard for EV batteries takes effect on 1 July 2026" (gov.cn relaying Xinhua, 2025-04-15; the thermal propagation requirement adjusted to "no fire, no explosion (warning still required), smoke causing no harm to occupants")：https://www.gov.cn/lianbo/bumen/202504/content_7018797.htm
- "The new national standard for EV batteries published, effective next July: an interview with experts interpreting the new standard" (Hangzhou Net relaying City Express, 2025-04-17; Zhao Zhiwei, a CATARC expert who took part in drafting the 2025 version: no fire and no explosion over an observation period of at least 2 hours, monitored points at ≤60℃, and no visible smoke in the passenger compartment within 5 minutes either side of the warning; plus the 2020 version's 5-minute basis)：https://hznews.hangzhou.com.cn/shehui/content/2025-04/17/content_8975400.htm
- "A review of construction and sustainable recycling strategies of lithium-ion batteries across electric vehicle platforms" (RSC Advances, 2025; the thermal-runaway temperature staircase: SEI and electrolyte components begin to decompose at 80–120℃, and above 140℃ cathode materials release heat and oxygen)：https://pubs.rsc.org/en/content/articlelanding/2025/ra/d5ra04471e
- "Research progress on functional separators for lithium-ion batteries" (Journal of Xiamen University (Natural Science), March 2021, Zhang Peng et al.; PE melting at about 135℃ and PP at about 165℃; cites Ouyang Minggao's group and the T1/T2/T3 three-temperature framework for thermal runaway)：https://jbzhao.xmu.edu.cn/187.pdf
- "Thermal Runaway Characteristics and Gas Composition Analysis of Lithium-Ion Batteries with Different LFP and NCM Cathode Materials under Inert Atmosphere" (Ouyang Minggao and Wang Hewu's group at Tsinghua University, MDPI Electronics, 2023; LFP's thermal-runaway trigger temperature of about 180℃, higher than the roughly 130–140℃ of ternary batteries)：https://www.mdpi.com/2079-9292/12/7/1603
- "Research Progress on the Influence of Cathode Materials on Thermal Runaway Behavior of Lithium-Ion Batteries" (MDPI Batteries, October 2025; delithiated LFP must be heated to about 350℃ before it decomposes and releases oxygen)：https://mdpi-res.com/d_attachment/batteries/batteries-11-00373/article_deploy/batteries-11-00373.pdf?version=1760262121
