## 050. Battery Degradation

- id: `battery-degradation`
- 分类: `c19`

### 你可能会说

> "Everyone says this battery is good for 3,000 cycles with an 8-year warranty — but how many years is 3,000 cycles? And is the state-of-health figure the car shows me accurate? If I keep driving it for a few more years and then sell it, what is the battery still worth?"

### 是什么

Battery life and degradation is the process by which a battery's usable capacity and power fade with use — and it runs on two clocks at once: cycle life counts full charge-discharge cycles, while calendar life counts time itself (a battery left standing still degrades too). Which clock runs out first depends on how you charge it, how you store it, and at what temperature you use it.

### 详解

- Two clocks: "the car wears out before the battery does" mostly means the cycle clock is running slowly — a private car charges about 100–150 times a year (media figure, April 2026), so a stock of several thousand cycles takes many years to spend; "the car just sits there and still loses capacity, and after a few years it has degraded" is the calendar clock turning — calendar fade is strongly tied to storage state of charge (SOC) and temperature, and sitting for long periods either fully charged or deeply discharged speeds it up.
- Degradation is irreversible, but its rate is controllable: there are four main paths — the SEI film on the anode surface thickening and continuously consuming cyclable lithium (a fixed tax every cell pays), lithium plating during low-temperature or high-rate charging (it both eats capacity and is the precursor of lithium dendrites), active-material loss from cathode phase transitions and particle cracking, and side reactions such as electrolyte decomposition and current-collector corrosion (for where the mechanisms come from, see the body and the sources).
- Three knobs that set the rate: temperature (high temperature speeds up side reactions, low temperature raises the risk of lithium plating — see [[temp-window]]), the SOC window (this is the mechanism behind the common advice to "charge to 80%–90% day to day and avoid leaving it fully charged"), and the share of fast charging (high rates bring an extra cost in polarisation and heat).
- The basis is where this subject trips people up most easily: "3,000 cycles" counts full discharge-then-full-charge cycles and stops the clock when capacity falls to 80%, so partial top-ups have to be converted into equivalent cycles; and the battery health (SOH) shown on the car's screen is the BMS's estimate, not a measured true value (see [[bms]]) — before comparing any degradation figures, first ask about the cut-off condition, the temperature conditions and where the reading came from.
- Market basis: the three-guarantees rules require the three-guarantees certificate to state the traction battery's capacity-degradation limit (the value itself is declared by the maker), the policy floor for passenger cars is 8 years or 120,000 km (a 2015 document from four ministries), and the new national standard that took effect in July 2026 switched to the SOCE metric, drawing the floor by years and mileage — degradation passes straight through to warranty coverage and used-car residual value.
- Boundaries: the full mechanism of thermal runaway belongs to [[thermal-runaway]], the cycle-life comparison between the two chemistries belongs to [[lfp]] and [[ternary]], and how the BMS estimates SOH belongs to [[bms]] — this entry covers only the service-life question and the bases on the user's side, and does not answer for them.

### 先知道

- Traction Battery System（见 [[battery-system]]）
- BMS（见 [[bms]]）
- Capacity retention is calculated as "currently usable capacity ÷ initial capacity from the factory"; 80% is the most commonly used end-of-life line

### 别名

battery degradation、capacity fade、battery ageing、battery health、SOH、cycle life and calendar life

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: capacity retention on the vertical axis against accumulated full cycles on the horizontal (an indicative scale, with no specific cycle counts); the solid line is gentle use (shallow cycles, good temperature control) and the dashed line is frequent fast charging at high temperature; both start at 100%, fall faster early and flatten later, and the dashed line crosses the 80% line sooner; a horizontal dashed line marks 80%, the industry end-of-life line; the curves only indicate how the rate and shape differ and do not represent measured data for any model."><defs><marker id="mk-battery-degradation-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-battery-degradation-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-battery-degradation-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-battery-degradation-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-battery-degradation-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-battery-degradation-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="58" y1="176" x2="58" y2="40" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-battery-degradation-t3)"/><line x1="58" y1="176" x2="384" y2="176" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-battery-degradation-t3)"/><text x="58" y="30" font-size="12" fill="var(--text-3)">Capacity retention</text><text x="382" y="204" font-size="12" text-anchor="end" fill="var(--text-3)">Full cycles</text><text x="52" y="52" font-size="12" text-anchor="end" fill="var(--text-3)">100%</text><text x="52" y="108" font-size="12" text-anchor="end" fill="var(--text-3)">80%</text><line x1="58" y1="104" x2="382" y2="104" stroke="var(--gray-4)" stroke-width="1.2" stroke-dasharray="5 4"/><polyline points="58,48 86,60 122,72 166,84 214,94 264,100 330,104" fill="none" stroke="var(--brand)" stroke-width="2.2"/><polyline points="58,48 80,70 110,88 146,104 190,120 250,136 320,148 382,154" fill="none" stroke="var(--text-3)" stroke-width="1.8" stroke-dasharray="6 4"/><circle cx="330" cy="104" r="3.2" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="300" y="88" text-anchor="middle" fill="var(--brand)">Gentle use</text><line x1="300" y1="93" x2="300" y2="101" stroke="var(--brand)" stroke-width="1"/><text x="300" y="124" text-anchor="middle" fill="var(--text-2)">Fast charge · high heat</text><line x1="300" y1="129" x2="300" y2="143" stroke="var(--text-3)" stroke-width="1"/></g></svg>
```

### 一句话

Degradation is irreversible, but its rate is controllable — two clocks (cycle and calendar) plus three knobs (temperature, SOC window, fast-charging share) decide which curve you walk; before comparing any "degradation figure", ask about the basis and where the reading came from.

### 演示注解


Figure note: Curve view — two usage patterns, 80% is the end-of-life line.

Schematic: the old figure printed "two clocks, three knobs" and the standard floors directly on the drawing; this figure answers one question only — what the degradation curve looks like. The horizontal axis is accumulated full cycles (an indicative scale, with no specific cycle counts and no particular model behind it) and the vertical axis is capacity retention; the solid line is gentle use (shallow cycles, good temperature control) and the dashed line is frequent fast charging at high temperature; both start at 100%, drop faster early and flatten later, and the dashed line crosses 80% sooner. What came off the chart is written here: the old title "battery degradation curve · two clocks, three knobs", the subtitle "vertical axis: capacity retention · horizontal: years / full cycles", the horizontal ticks (0 / 4 years · hundreds of full cycles / 8 years · 1,000 full cycles) and the 90% and 70% ticks; the two clocks — the cycle clock counting full charge-discharge cycles and the calendar clock counting time itself, affected by storage SOC and temperature — are no longer drawn: they are the two hidden axes behind the curve, and which one runs out first depends on how the car is used. 80% is the industry's most commonly used end-of-life line; GB/T 31484-2015 requires discharge capacity to stay at no less than 90% of the initial capacity after 500 cycles or 80% after 1,000 cycles; the new national standard in force in July 2026 switched to the SOCE metric, with floors of no less than 82% at 5 years or 100,000 km, 75% at 8 years or 160,000 km and 70% at 10 years or 200,000 km — close to capacity retention but not identical, so convert before comparing across metrics. The curves only indicate the direction and the typical shape of "how usage affects the degradation rate" (faster early, gentler in the middle, accelerating later); the gap between the two lines is not a quantitative ratio and neither line is measured data for any model; capacity retention is not the same as a proportion of range, which is also shaped by calibration strategy and driving conditions.

### 主线位置

当前: 6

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

#### Two clocks: cycle life counts cycles, calendar life counts time

The cycle clock records "full charge-discharge cycles". When the industry says "cycle life 3,000 cycles", one cycle means a complete run from fully charged to empty and back to full, and the clock stops when "capacity has faded to 80% of its initial value" — for the lab figures of 3,000–4,000 cycles for LFP and 1,500–2,500 for NMC, and for a comparison of the two chemistries, see [[lfp]]; this entry does not unfold it. A private car charges about 100–150 times a year (a media estimate based on 15,000–20,000 km a year, 2026-04), so at that pace the cycle clock turns very slowly — "the car wears out before the battery does" is not an exaggeration with today's mainstream chemistries.

The calendar clock records "time itself": even with the battery sitting idle, side reactions keep happening and capacity keeps drifting down. Its rate is strongly tied to storage state of charge (SOC) and temperature — left fully charged for a long time, or left deeply discharged for a long time, and this clock runs faster. Note the difference between two kinds of "losing charge": the little that drains over a few weeks parked is mostly self-discharge, which charging brings back and which is recoverable; only the part that clearly does not come back after a few years of standing is the real bill of calendar fade.

The two clocks run side by side, and which one runs out first depends on how the car is used: a ride-hailing car covers on the order of 100,000 km a year, so the cycle clock rings first, which is why commercial models generally get a separate three-electric warranty basis with a higher mileage threshold (for example the 5-year or 500,000 km tier, media figure, 2026-05); for a car that does not cover even a few thousand kilometres a year, the calendar clock is the main enemy instead — which is also why "what charge level should I leave it at when parking long term" has become a genuine ownership question.

#### The four main paths of degradation: irreversible, but with a controllable rate

The first is SEI film thickening. On the first charge, the electrolyte is reduced at the anode surface and grows a film called the SEI (solid electrolyte interphase) — it protects the anode, but the lithium used to build it is locked inside for good; from then on, every cycle and every stretch of high temperature keeps thickening the film and consuming cyclable lithium. This is the "fixed tax" no cell can escape (mechanism source: a 2023 review in the Journal of Beijing University of Aeronautics and Astronautics).

The second is lithium plating. During low-temperature or high-rate charging, lithium ions cannot intercalate into the anode fast enough and plate out as metallic lithium on its surface: part of it loses activity for good, so capacity is permanently lost; the plated lithium can also grow into lithium dendrites, piercing the separator and planting the risk of an internal short circuit — this is where the main cost of fast charging and low-temperature charging lands, and why only a sheet of paper separates it from the safety line of [[thermal-runaway]].

The third sits on the cathode side: repeated intercalation and de-intercalation makes the layered structure undergo phase transitions and cracks the particles along grain boundaries, so active material and active lithium are lost together; the NMC system is more sensitive to the fully charged state, and storing it at 100% for long periods speeds up lattice collapse (industry basis reported in the media, 2026-08). The fourth is a supporting actor, but more than one: electrolyte decomposition, current-collector corrosion and other side reactions each contribute a share. Put together, the conclusion is two sentences: in commercial systems there is no lossless repair for these losses, so degradation is irreversible; but the rate of every path is governed by temperature, SOC and C-rate — "irreversible, but with a controllable rate" is the judgement this entry most wants to leave behind.

#### Three knobs: temperature, SOC window, fast-charging share

The temperature knob sets the overall rate of side reactions: high temperatures speed up SEI thickening and electrolyte decomposition, while low temperatures slow down lithium intercalation and raise the risk of plating — fast charging right after the car has baked in the summer sun, or charging at high power in winter without preheating, stack the two costs on top of each other. The temperature window itself is unfolded in [[temp-window]]; this entry records only the direction of its effect on life: avoid high temperatures, preheat first.

The SOC window knob sets "which band the battery normally sits in": the most widely repeated advice — "charge to 80%–90% day to day, top up fully before a long trip, and use the car soon after a full charge rather than letting it sit overnight" — rests on the mechanism that a high SOC raises the anode potential and speeds up side reactions (NMC is especially sensitive; media basis, 2026-08); for long-term parking, 50%–60% is advised. LFP is the exception — it actually needs one full slow charge every one to two weeks, not for the sake of life but because its voltage plateau is so flat that the BMS needs a full-charge point to calibrate its state-of-charge estimate (for how calibration works, see [[bms]]).

The fast-charging share knob sets the "average C-rate": high-rate charging increases cell polarisation and raises temperature, so the risk of lithium plating and the cost of heat both climb, which is why slow charging is preferred unless there is an emergency. When all three knobs are turned to the gentle side, real degradation is far slower than the anxiety narrative: the China Automotive Engineering Research Institute's 2026 tracking of 22,700 private battery-electric cars showed degradation of about 2.3% a year on average, with average health still above 80% after 8 years (media basis, 2026-04).

#### The basis trap: ask three things before comparing any degradation figure

First, the cut-off condition. One "cycle" of the "3,000 cycles" is a full discharge-then-full-charge cycle, and the partial 30%→80% top-ups of daily use have to be converted into equivalent cycles by depth of discharge — "3,000 ÷ charges per year = thirty years of use" is a basis error. The national standard GB/T 31484-2015 gives this cut-off basis: in the standard cycle test, discharge capacity must stay at no less than 90% of the initial capacity after 500 cycles, or no less than 80% after 1,000 cycles — cycle count, retention threshold and test temperature are a set of three, and without any one of them the numbers are not comparable.

Second, where the reading comes from. The "battery health" shown on the car's screen is the BMS's estimate of the current state relative to a new battery (SOH), not a measured true value: carmakers' calculation bases differ widely, at the end of 2025 CCTV reported a testing dispute in which "range had halved while the display still read over 80%", and makers do not necessarily accept third-party test results (media investigation, 2026-03); the new national standard in force in July 2026 drew a hard line on display accuracy for the first time — the deviation between the displayed SOCE and the laboratory measured value must not exceed 5% (media basis, 2026-08). When looking at a used car, the gap between the displayed charge and the real capacity is exactly where the information asymmetry sits, and demanding a clear testing method before signing the contract is more solid than trusting any single number.

Third, converting between metrics. The new national standard "Durability requirements and test methods for vehicle-mounted traction batteries, Part 1: Light-duty vehicles" (a recommended national standard, issued December 2025 and in force July 2026) adopts SOCE (state of charge of energy) as a unified yardstick: currently usable energy ÷ the usable energy certified for a new vehicle. For passenger cars, the floors are a SOCE of no less than 82% at 5 years or 100,000 km, no less than 75% at 8 years or 160,000 km, and no less than 70% at 10 years or 200,000 km — it is close to the traditional "capacity retention" basis but not identical, so convert before comparing across metrics, and do not use the 75% SOCE floor to claim that "a battery is dead once it fades to 75%".

#### Warranty and residual value: how degradation turns into a money question

There are two layers in regulation. The first is the three-guarantees policy: Article 9 of the "Provisions on the responsibility for repair, replacement and return of household automotive products" (promulgated by SAMR Order No. 43 on 22 July 2021, in force from 1 January 2022) requires the three-guarantees certificate to state "the capacity degradation limit of the traction battery of household battery-electric and plug-in hybrid electric vehicles within the repair warranty period and the three-guarantees validity period" — the specific value is declared by the maker, and the regulation does not set it uniformly; Article 18 requires the three-guarantees validity period to be no less than 2 years or 50,000 km and the repair warranty period no less than 3 years or 60,000 km; if a major traction-battery component has a quality problem within 60 days or 3,000 km of purchase it can be replaced free of charge, and if the battery catches fire the car can be replaced or returned (original text on the Chinese government website). The second layer is the policy floor: Document Cai Jian [2015] No. 134 requires passenger-car makers to provide a warranty of no less than 8 years or 120,000 km for energy-storage devices such as the traction battery — this is the policy source of the key "8 years" milestone, while "8 years, 160,000 km" is a higher basis some brands such as Tesla offer on their own; do not mix the two.

Brand terms are generally stricter than the policy floor (public reporting as of 2026; examples are not a ranking): Tesla's standard-range models carry an 8-year or 160,000 km warranty, and within the warranty period a capacity below 70% can be claimed for replacement, not limited to the first owner; BYD and Zeekr offer lifetime warranties to the first non-commercial owner, with the same 70% degradation threshold triggering free replacement (some BYD flagship models are relaxed to 65%), but generally with conditions attached such as an annual mileage cap and servicing at authorised stores throughout, and the cover falls back to the basic tier after a transfer of ownership or once a limit is exceeded — the "lifetime" in "lifetime warranty" is a conditional promise, and the fine print matters more than the slogan.

Degradation finally writes itself into used-car valuation: replacing a whole pack on a 60 kWh-class private car is quoted at roughly RMB 60,000–100,000 (media basis, 2026-04; about RMB 1,200–1,800 per kWh for NMC cells and about RMB 1,000–1,500 per kWh for LFP), while the three-year value retention rate of a battery-electric car is about 45%–50% (China Auto Digital Research figure, 2026), and NEV used cars over 8 years old accounted for less than 3% of transactions in January–February 2026 — "how much battery is left" is already the biggest variable in "how much this car is still worth". The reason the industry values the new national standard's SOCE floor is precisely that it gives used-car valuation a public anchor table that a test can be checked against.

### 使用场景

**什么时候用**

- When reading the battery promises in warranty terms or a used-car contract, gather the set of three before comparing: the degradation limit, the years/mileage, and the cut-off condition and testing method

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Degradation limit</span><span class="mk-tag blue">e.g. free replacement at 70%</span></div><div class="mk-row between"><span>Years / mileage</span><span class="mk-tag blue">e.g. 8 years or 160,000 km</span></div><div class="mk-row between"><span>Cut-off condition and testing method</span><span class="mk-tag gray">who tests · on what basis</span></div></div>
```

- When arranging your daily usage habits, turn the three knobs to the gentle side — shallow charges and discharges, avoid high temperatures, and go easy on fast charging unless you must

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Daily charge ceiling</span><span class="mk-tag blue">80%–90% (NMC is sensitive)</span></div><div class="mk-row between"><span>Long-term parking</span><span class="mk-tag blue">store at 50%–60%</span></div><div class="mk-row between"><span>Non-urgent fast charging</span><span class="mk-tag gray">prefer slow charging</span></div></div>
```

**什么时候不用**

- Don't divide "cycle count" straight by charges per year to get years of use — the cut-off conditions differ, so the numbers are not comparable

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>3,000 cycles ÷ 100 a year = 30 years</span><span class="mk-tag red">wrong basis</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">convert to full cycles + stop at 80%</span></div></div>
```

- Don't take the health figure on the car's screen as a measured true value — it is the BMS's estimated reading, and the new national standard only demands a deviation of no more than 5%

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Displayed health 90%</span><span class="mk-tag red">≠ measured true value</span></div><div class="mk-row between"><span class="mk-tag gray">It is</span><span class="mk-tag gray">the BMS's estimated reading</span></div></div>
```

### 容易混淆

- vs **Cycle life**：cycle life is the "criterion" — the number of full cycles a cell can complete before capacity fades to 80% of its initial value, a factory property of the chemistry; degradation is the "process" itself — how the actual degradation curve runs also depends on temperature, the SOC window and the fast-charging share. The same 3,000-cycle battery can walk two completely different curves under gentle use and under harsh use.
- vs **SOH (battery health)**：SOH is the BMS's estimated reading of "the current state relative to a new battery", while degradation is the physical process that drags the reading down. The reading itself carries error (the new national standard tolerates a 5% deviation on the displayed SOCE), so treating the reading as a true value when pursuing a claim or valuing a car can cost you.
- vs **Self-discharge**：losing charge over a short stay (weeks to a month, recoverable by charging) is mainly self-discharge and the vehicle's quiescent drain, not capacity degradation; degradation is a long-term, irreversible loss of capacity. Dropping 2% over two weeks is no cause for alarm; losing a big chunk over three years is when the degradation bill needs reading.

### 选择题

Two cars: A is labelled "cycle life 3,000 cycles", B is labelled "capacity retention no less than 70% within 8 years or 160,000 km, free replacement". To compare which is more durable, which of the following statements is correct?

- A. 3,000 cycles is certainly more durable — more cycles means a longer life
- B. The two numbers rest on different bases — one stops when a full cycle reaches 80%, the other guarantees 70% by years and mileage — so they cannot be compared directly; which is more durable depends on which clock the usage makes run out first
- C. A warranty threshold of 70% shows that B's battery is worse, since a good battery would never fade to 70%

答案: B

解析: The basis of "3,000 cycles" is a laboratory figure for full discharge-then-full-charge cycles, stopping when capacity has faded to 80%, and the partial top-ups of daily use have to be converted; "70% at 8 years / 160,000 km" is the guaranteed floor of a warranty promise, not a performance ceiling — the two do not describe the same thing. Which is more durable depends on the relative speed of the two clocks: high-frequency use such as ride-hailing makes the cycle clock ring first, while low-frequency use makes the calendar clock matter more. A lower warranty threshold does not mean a worse battery either — it is the trigger line for free replacement, and many brands set the same 70% threshold for their lifetime warranties.

### 告诉 AI

When discussing battery degradation, distinguish the two clocks: cycle life counts full charge-discharge cycles, while calendar life counts time itself (strongly tied to storage SOC and temperature). Whenever you cite numbers such as cycle counts, capacity retention or SOCE, you must state the cut-off conditions — full cycles or converted partial cycles, the retention threshold, the test temperature, the date and the source; when explaining the degradation mechanisms, go through the four main paths (SEI film thickening consuming cyclable lithium, lithium plating during low-temperature or high-rate charging, cathode phase transitions and particle cracking, electrolyte decomposition and current-collector corrosion) and stress that it is "irreversible, but with a controllable rate". When citing warranties and standards, keep the layers apart: the three-guarantees rules require the certificate to state the degradation limit (in force January 2022), Document Cai Jian [2015] No. 134 sets the passenger-car floor of 8 years or 120,000 km, and the new national standard in force in July 2026 sets the SOCE floor (no less than 75% at 8 years or 160,000 km) — the three rest on different bases and must not be mixed; brand warranties may be given only as examples with their conditions attached, without ranking or judging them, and without investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[battery-voltage]] —— next stop: the finale — how the battery sets the vehicle's voltage platform
- [[bms]] —— comparison: who is estimating SOH, and how

### 来源

- Original text of the "Provisions on the responsibility for repair, replacement and return of household automotive products": the three-guarantees certificate must state the traction battery's capacity degradation limit (Article 9), the three-guarantees validity period of no less than 2 years or 50,000 km and the repair warranty period of no less than 3 years or 60,000 km (Article 18), and free replacement for traction-battery quality problems within 60 days or 3,000 km (Chinese government website, published 2021-07-26; SAMR Order No. 43, in force 2022-01-01)：https://www.gov.cn/zhengce/2021-07/26/content_5723523.htm
- "Notice on the fiscal support policy for the promotion and application of new energy vehicles in 2016–2020" (Cai Jian [2015] No. 134, Ministry of Finance website, 2015-04-22; the policy floor of a warranty of no less than 8 years or 120,000 km for energy-storage devices such as passenger-car traction batteries)：http://www.mof.gov.cn/zcsjtsgb/gfxwj/201504/t20150422_3583332.htm
- Original text of the GB/T 31484-2015 standard "Cycle life requirements and test methods for traction batteries used in electric vehicles" (PDF reposted on the Hong Kong SAE website; discharge capacity no less than 90% of the initial capacity after 500 cycles or no less than 80% after 1,000 cycles)：https://www.sae-hk.org/wp-content/uploads/2020/12/010-GBT-31484-2015-%E7%94%B5%E5%8A%A8%E6%B1%BD%E8%BD%A6%E7%94%A8%E5%8A%A8%E5%8A%9B%E8%93%84%E7%94%B5%E6%B1%A0%E5%BE%AA%E7%8E%AF%E5%AF%BF%E5%91%BD%E8%A6%81%E6%B1%82%E5%8F%8A%E8%AF%95%E9%AA%8C%E6%96%B9%E6%B3%95.pdf
- The new national standard's SOCE floors (≥82% at 5 years or 100,000 km, ≥75% at 8 years or 160,000 km, ≥70% at 10 years or 200,000 km), the rule that the displayed deviation must be ≤5%, and scientific charging advice (Qianjiang Evening News · Tides News, 2026-08-12, reposted on the China Electric Vehicle Association website)：http://www.ceva.org.cn/cn/viewnews/20260812/202681295720.htm
- The dispute over battery health testing (against the background of a CCTV report at the end of 2025), and the industry's 80% and the new national standard's 70% reference lines for retirement (China Economic Net reposting Economic Observer, 2026-03-16)：http://m.ce.cn/qc/gd/202603/t20260316_2830656.shtml
- The China Automotive Engineering Research Institute's 2026 tracking of 22,700 private battery-electric cars: degradation of about 2.3% a year and average health above 80% after 8 years; the estimate of 100–150 charges a year for a private car, pack replacement cost and used-car circulation basis (Cheshi Ruijian, 2026-04-14)：https://m.qctt.cn/news/1879236
- A review of lithium-ion battery capacity fade mechanisms: SEI film growth, lithium plating, cathode active-material loss, current-collector corrosion and other main paths (Yan Xiaoyu et al., Journal of Beijing University of Aeronautics and Astronautics, 2023, Vol. 49 No. 6)：https://bhxb.buaa.edu.cn/bhzk/cn/article/doi/10.13700/j.bh.1001-5965.2021.0458?viewType=HTML
- The laboratory figures of 3,000–4,000 cycles for LFP and 1,500–2,500 for NMC (Science Popularization China · Quanzhou Association for Science and Technology, 2026-08-17; same source as the [[lfp]] card)：https://cloud.kepuchina.cn/h5/detail?id=7488619326385291264
- An example of a separate three-electric warranty basis for commercial and non-commercial vehicles: 8 years or 150,000 km for non-commercial and 5 years or 500,000 km for commercial (Yiche, 2026-05-13)：https://hao.yiche.com/wenzhang/109931778/
