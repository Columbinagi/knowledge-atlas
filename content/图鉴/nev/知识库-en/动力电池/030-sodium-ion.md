## 030. Sodium-ion Battery

- id: `sodium-ion`
- 分类: `c17`

### 你可能会说

> Everyone calls the sodium battery the cheap stand-in for lithium — cheaper and cold-resistant. So why, after all these years of noise, did the first small cars only get one at the end of 2023, and why are they all little cars with two or three hundred kilometres of range?

### 是什么

A sodium-ion battery is a rechargeable battery that charges and discharges by shuttling sodium ions back and forth between the positive and negative electrodes — it shares the same "rocking-chair" working framework with the lithium-ion battery, with only the working ion changed from lithium to sodium: what it gains is resources, cold weather and safety, what it gives up is energy density, and the two divide the work by scenario rather than replacing each other.

### 详解

- It is "one framework, a different ion" from the lithium-ion battery: on charge the sodium ions leave the cathode, pass through the electrolyte and enter the anode, and on discharge they travel back, structurally the same "rocking chair" principle as lithium — so the production line and the process are highly compatible, and CATL says a sodium line can be switched over from a lithium line quickly (official wording, 2021-07), which is why its expansion can be fast.
- But change the ion and the materials have to start from scratch: a sodium ion is larger than a lithium ion, the interlayer structure of graphite cannot hold it, and the graphite anode system of a lithium battery cannot be carried over (Everbright Securities, 2022-08) — the anode switches to hard carbon while the cathode takes one of three routes: layered oxides, Prussian blue analogues and polyanions. Rebuilding the material system means the supply chain has to be cultivated from nothing, and that is the root cause of sodium battery costs not having come down to target yet.
- Its industrialisation was forced out of it by the lithium price: in November 2022 battery-grade lithium carbonate briefly broke RMB 600,000 per tonne while sodium carbonate stayed at a few thousand yuan per tonne, and that huge spread pushed sodium batteries from the laboratory onto the production line; after the lithium price fell sharply in 2023 the relative economics narrowed and the industry cooled — what sets its pace is commercial logic, not technical logic.
- On performance it "gives up one and wins two": it gives up energy density (on the 2024 industry basis, mass-produced cells were commonly 90–160Wh/kg, and CATL's Naxtra reached 175Wh/kg in 2025, still below the roughly 210Wh/kg quoted for LFP over the same period); it wins on cold weather (over 90% discharge retention at -20°C, CATL official wording, 2021-07), on rate capability and on safety (thermal stability far beyond the national mandatory standard, same wording).
- Boundaries: sodium and lithium are not a replacement relationship but a division of labour by scenario — small cars, energy storage, start-stop and two-wheelers go first, and sodium does not compete head-on with long range.

### 先知道

- Cell（见 [[battery-cell]]）
- LFP（见 [[lfp]]）
- "Rocking-chair battery" — the general principle by which ions shuttling in and out between the two electrodes charge and discharge a cell, shared by lithium and sodium

### 别名

sodium battery、sodium-ion battery、sodium-ion secondary battery、SIB (short for Sodium-Ion Battery)

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Curve view: temperature on the horizontal axis (0, −20, −40 °C) and capacity retention on the vertical axis; a solid brand line for sodium-ion barely steps down from 0 °C to −40 °C and stays at about 90% at both −20 °C and −40 °C, labelled "Na-ion ≥90%"; a dashed grey line labelled "LFP (indicative)" falls away with temperature and shows the trend only, with no data points."><defs><marker id="mk-sodium-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-sodium-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-sodium-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-sodium-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-sodium-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-sodium-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="58" y1="176" x2="58" y2="40" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-sodium-t3)"/><line x1="58" y1="176" x2="386" y2="176" stroke="var(--text-3)" stroke-width="1.6" marker-end="url(#mk-sodium-t3)"/><text x="6" y="30" font-size="12" fill="var(--text-3)">Capacity retention</text><text x="384" y="208" font-size="12" text-anchor="end" fill="var(--text-3)">Temperature (°C)</text><line x1="52" y1="44" x2="58" y2="44" stroke="var(--gray-4)" stroke-width="1.2"/><text x="48" y="48" font-size="12" text-anchor="end" fill="var(--text-3)">100%</text><line x1="52" y1="84" x2="58" y2="84" stroke="var(--gray-4)" stroke-width="1.2"/><text x="48" y="88" font-size="12" text-anchor="end" fill="var(--text-3)">80%</text><line x1="52" y1="124" x2="58" y2="124" stroke="var(--gray-4)" stroke-width="1.2"/><text x="48" y="128" font-size="12" text-anchor="end" fill="var(--text-3)">60%</text><line x1="90" y1="176" x2="90" y2="182" stroke="var(--gray-4)" stroke-width="1.2"/><text x="90" y="193" font-size="12" text-anchor="middle" fill="var(--text-3)">0 °C</text><line x1="196" y1="176" x2="196" y2="182" stroke="var(--gray-4)" stroke-width="1.2"/><text x="196" y="193" font-size="12" text-anchor="middle" fill="var(--text-3)">−20 °C</text><line x1="302" y1="176" x2="302" y2="182" stroke="var(--gray-4)" stroke-width="1.2"/><text x="302" y="193" font-size="12" text-anchor="middle" fill="var(--text-3)">−40 °C</text><polyline points="90,44 196,64 302,64" fill="none" stroke="var(--brand)" stroke-width="2.4"/><circle cx="196" cy="64" r="3.4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><circle cx="302" cy="64" r="3.4" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><polyline points="90,52 196,96 302,140" fill="none" stroke="var(--gray-4)" stroke-width="1.8" stroke-dasharray="6 4"/><text x="250" y="44" text-anchor="middle" fill="var(--brand)">Na-ion ≥90%</text><line x1="250" y1="50" x2="250" y2="62" stroke="var(--brand)" stroke-width="1"/><text x="250" y="110" text-anchor="middle" fill="var(--text-2)">LFP (indicative)</text><line x1="250" y1="116" x2="250" y2="118" stroke="var(--gray-4)" stroke-width="1"/></g></svg>
```

### 一句话

It shares one "rocking chair" framework with lithium, with the working ion changed from lithium to sodium: it gains resources, cold weather and safety and gives up energy density — it divides the work with lithium by scenario and does not compete head-on on long range.

### 演示注解


Figure note: Curve view — sodium-ion keeps about 90% from −20 °C to −40 °C, while LFP slides.

The curve makes one point: sodium-ion retention barely steps down from 0 °C to −40 °C, still roughly nine tenths at both −20 °C and −40 °C, while the LFP comparison curve falls away visibly (the dashed line shows the trend only). Cold weather is sodium's hardest calling card; the energy density it gives up is a different dimension, not this one.

Basis matters: the "≥90%" at −20 °C is CATL's first-generation sodium-ion (official, July 2021) on a discharge-retention basis; at −40 °C there are two contemporaneous bases — Naxtra in April 2025 claiming 90% energy retention, and the Changan production car in February 2026 claiming over 90% capacity retention (Science and Technology Daily, 2026-02-05). Those are not the same metric (discharge / energy / capacity retention), so the curve only joins them as a schematic shape: read the annotation, not the slope. For the LFP dashed line the source text gives no retention figures, so its position shows the direction of the slide only, with no point marked. All these numbers are cell-level or specific-duty figures and do not equal a whole-vehicle winter range — on the same basis, a −30 °C vehicle discharge power nearly three times that of an LFP model with the same energy (same source); that is power, not retention.

The paired diagrams in the old figure (lithium: cathode — Li⁺ dots — graphite anode; sodium: three cathode routes — Na⁺ — hard-carbon anode) and their subtitle ("Charge: ions leave the cathode into the anode; reverse on discharge") no longer fit, so they are put back in words here: sodium shares the rocking-chair principle and the line can switch quickly from lithium (CATL, July 2021 official); but a sodium ion is too large for the graphite interlayers, so the anode moves to hard carbon and the cathode takes one of three routes — layered oxides, Prussian blue analogues, polyanions; both electrodes can use cheaper aluminium foil (Everbright Securities, 2022-08). The old note lines "colours only distinguish, not physical objects" and "the arrow shows the charging direction only" went with that drawing.

The four-dimension snapshot and the footer conclusion of the old figure also come here: resources — lithium is about 0.0065% of the crust and over 70% of it sits in the South American lithium triangle, while sodium is evenly distributed (Shanghai Securities News, 2025-04-22; China Energy News, 2022-12); energy density — 90–160 Wh/kg cells on the 2024 industry basis, 175 Wh/kg for Naxtra in 2025, against about 210 Wh/kg quoted for LFP and about 350 Wh/kg for NMC (Beijing News, 2024-01-07; Sina Finance citing Bernstein, 2026-06-03); cost — the advantage needs scale, and sodium still costs more than mature lithium cells (about 57 USD/kWh in 2025, same basis); conclusion — sodium does not compete head-on on long range: small cars, storage, start-stop and two-wheelers go first (about 9 GWh shipped in 2025, storage over half, same basis). Those four dimensions were a qualitative snapshot; this figure keeps only the cold-weather one and turns it into a quantified comparison.

### 主线位置

当前: 3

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

#### The same rocking chair, one ion swapped

The working principle of a sodium-ion battery is almost identical to that of a lithium-ion battery: on charge the sodium ions leave the cathode material, cross the electrolyte and enter the anode, and on discharge they travel back — the ions shuttle between the two ends like a rocking chair, which is why the industry calls it a "rocking-chair" battery. When CATL launched its first-generation sodium battery it explained that both work mainly by ions moving in and out between the two electrodes to transfer charge (official wording, 2021-07).

Sharing the principle brings one direct engineering dividend: production-line compatibility. CATL says sodium batteries "can be perfectly compatible with lithium-ion production equipment and processes, and the line can be switched over quickly" (2021-07). The plant is not rebuilt from the ground up but simply re-fed with different materials — which is why sodium can expand fast.

But the ion is not swapped for free: a sodium ion is larger than a lithium ion, the interlayer structure of graphite cannot hold it, and the graphite anode system of a lithium battery cannot be carried over (Everbright Securities, 2022-08). The material system is therefore rebuilt as a whole — the subject of the next section, and the root cause of sodium battery costs not having come down to target yet.

#### Materials from scratch: three cathode routes, a hard-carbon anode

The cathode has three parallel routes (China Energy News, 2022-12): layered oxides have the highest energy density and voltage platform and industrialise fastest, holding a position similar to NMC in lithium batteries (see [[ternary|NMC]]); Prussian blue analogues are low in cost and structurally stable, but the water of crystallisation is hard to control during preparation; polyanion compounds have good thermal stability and a long cycle life but lower energy density, and are mostly used in energy storage. The anode generally uses hard carbon — a porous carbon material with a disordered structure and a high gram capacity, but still on the expensive side, a hurdle that has to be cleared for scale (Everbright Securities, 2022-08).

The material switch also brings a ready-made cost saving: a lithium battery must use copper foil as the anode current collector (aluminium alloys with lithium at low potential), whereas a sodium battery can use cheaper aluminium foil on both electrodes (Everbright Securities, 2022-08).

Compared with LMFP (see [[lmfp|LMFP]]), which sits on the same "new chemistries" step of the main line, the difference is the depth of the change: LMFP is an incremental improvement that adds manganese inside the lithium framework, while sodium replaces the working ion outright and grows its materials from zero — a heavier route, with more room to imagine resource independence.

#### The resource ledger and the price cycle: industrialisation forced out by the lithium price

Sodium's resource endowment is completely different from lithium's: lithium makes up only about 0.0065% of the crust's reserves and more than 70% of it sits in a few regions such as South America's "lithium triangle" (Shanghai Securities News, 2025-04-22), while sodium is abundant in the crust and evenly distributed (China Energy News, 2022-12).

The price gap was once startling: in November 2022 battery-grade lithium carbonate briefly broke RMB 600,000 per tonne (The Paper, 2024-10-12), while sodium carbonate was only about RMB 3,000 per tonne at the time (China Energy News, 2022-12) and had long hovered around RMB 5,000 per tonne (The Paper, 2024-10-12). It was this surge in the lithium price that pushed sodium from papers onto the production line — CATL's first-generation sodium battery in 2021 and the first small cars fitted with one at the end of 2023 both sit right on this run.

But that is one coin with two faces: lithium carbonate fell by more than 80% over 2023 and the average price was back at RMB 100,000 per tonne in early 2024 (The Beijing News, 2024-01-07), so sodium's relative economics narrowed and the industry cooled from the bustle of its "first year of industrialisation" (The Paper, 2024-10-12). On the industry's calculation basis: at RMB 100,000 per tonne of lithium carbonate sodium's marginal cost was about 12% ahead, and at RMB 50,000 per tonne only about 5% ahead (The Beijing News, 2024-01-07) — the lower the lithium price, the harder sodium is to sell; that is the mechanism. Where the lithium price itself goes, this entry does not predict.

#### The performance profile: cold weather is the calling card, energy density the weak spot

Cold weather is sodium's hardest calling card: over 90% discharge retention at -20°C (CATL's first generation, official wording, 2021-07; on HiNa Battery's vehicle-cell basis, over 92% capacity retention at -20°C, Xinhua Anhui, 2024-01); Naxtra, launched in 2025, further claims 90% energy retention at -40°C (CATL, 2025-04); at vehicle level, discharge power at -30°C is nearly three times that of a regular LFP model with the same battery capacity (Science and Technology Daily, 2026-02-05). Watch the basis: figures of the 90% order are mostly cell-level or specific-condition figures and cannot be equated directly with a vehicle's winter range.

Rate capability and safety are ahead too: sodium ions migrate more smoothly between the electrodes, so charging-rate performance is good (HiNa Battery says its vehicle cells have "outstanding low-temperature and rate performance", 2023-12); thermal stability far exceeds the national mandatory standard, with no fire and no explosion under extreme abuse tests such as multi-side crush, drill penetration and sawing (CATL, official wording, 2021-07 / 2025-04).

The weak spot is just as clear — energy density: on the industry basis in early 2024 sodium batteries were commonly at 90–160Wh/kg (The Beijing News, 2024-01-07); CATL's first generation was 160Wh/kg (2021-07) and the second-generation Naxtra raised it to 175Wh/kg (2025-04), while on the basis quoted by the media over the same period LFP is about 210Wh/kg and NMC about 350Wh/kg (Sina Finance citing a Bernstein report, 2026-06-03). Translated into experience: for a battery of the same weight, sodium holds less energy — which is exactly why it goes into small cars first and stays away from long range.

#### Fitment and scenarios: small cars, storage and start-stop go first

The first stop for volume fitment was the A00 small car: on 27 December 2023 JAC Yiwei's sodium-ion "Huaxianzi" rolled off the line and on 5 January 2024 it went into volume delivery, carrying HiNa Battery's 32140 cylindrical cells (cell-level energy density ≥140Wh/kg, a copper-based layered oxide plus hard carbon route) with a CLTC range of 230km, the world's first volume-produced sodium-ion car (HiNa Battery, 2023-12-27; Xinhua Anhui, 2024-01-08); a few days later the Yizhi EV3 sodium-ion version, a joint effort by Farasis Energy and JMC, was announced off the line too (The Beijing News, 2024-01-07).

The leading battery makers accelerated after 2025: CATL launched the Naxtra brand on 21 April 2025, with the 24V heavy-truck start-stop battery going into volume production that June and the passenger-car traction battery shipping in volume that December (CATL, 2025-04; Shanghai Securities News, 2025-04-22); in February 2026 Changan Automobile announced the world's first volume-produced sodium-ion passenger car, planned for launch in mid-2026 (Science and Technology Daily, 2026-02-05). BYD, meanwhile, landed a sodium-battery project with 30GWh of annual capacity in Xuzhou in January 2024 (The Beijing News, 2024-01-07).

The shipment mix shows where the scenarios sit: sodium shipments in 2025 were about 9GWh, more than half of it energy storage, followed by micro-mobility such as two-wheelers and automotive start-stop (Sina Finance citing a Bernstein report, 2026-06-03); on the same industry calculation, sodium cell cost fell from about USD 75/kWh to USD 57/kWh over the period but is still above LFP (same basis) — small cars, storage, start-stop and two-wheelers go first; it is not sodium that competes head-on in the long-range market.

#### Standards and failures: what the BMS is accountable for, and how consistency is judged

Sodium chemistry is new, so in engineering terms the first thing to nail down is the vehicle-level electrical and management framework. On the management side, GB/T 38661-2020 *Technical specifications for battery management systems of electric vehicles* sets requirements for the state estimation, fault diagnosis and protection functions of the BMS, with the exact clauses subject to the standard text — when sodium goes into a vehicle, the standard splits accountability between "the traits of the cell" and "whether the BMS can keep the cell in hand", and the first gate for the chemistry difference lands on the BMS.

The failure story of sodium differs from that of lithium: its operating voltage window is wide (on the order of 1.5–4.0 V per cell, varying with the cathode system) and its plateau is more sloped, so the error of estimating SOC from terminal voltage is amplified, and what goes wrong first is often not the cell itself but "the BMS getting the sum wrong". The symptoms are an SOC jump on the dashboard (for example from 15% straight to 0), a sudden shrinking of the range estimate, and the vehicle derating power early. Three things can be judged in the field: after two hours at rest, the dashboard SOC departs by more than 5 percentage points from the SOC obtained from the open-circuit-voltage table; the cell voltage spread within one pack exceeds 100 mV; or at the end of charging the highest cell reaches the cut-off voltage while the pack still has obvious capacity left unfilled. The response is to calibrate SOC at rest, run one full-charge balancing, and check the voltage-sensing harness and sampling accuracy; prevention rests on regular full-charge calibration by the BMS, on-line identification of capacity and internal resistance, and tighter screening of cell consistency and self-discharge before the pack leaves the factory. Line these three criteria up against the requirements of GB/T 38661-2020 for sensing and diagnosis, and the problem can be stopped at the stage where "the cell is not yet broken".

### 使用场景

**什么时候用**

- When you read a story saying "sodium batteries will replace lithium" or "sodium is finished", put it back into its scenario first, then judge whether the conclusion holds up

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Cold · short trips · storage</span><span class="mk-tag blue">where sodium lands first</span></div><div class="mk-row between"><span>Long range · high performance</span><span class="mk-tag gray">still lithium's home ground</span></div></div>
```

- When comparing the economics of sodium and lithium, ask first about the lithium carbonate price at the time and the scale of sodium production, then look at the cost conclusion

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Lithium carbonate price at the time</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>Sodium production scale</span><span class="mk-line" style="width:32%"></span></div></div>
```

**什么时候不用**

- Don't pit sodium's energy density against LFP or NMC for long range — that is the dimension it deliberately gives up

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Sodium fighting for long range</span><span class="mk-tag red">not its battlefield</span></div><div class="mk-row between"><span class="mk-tag gray">Its battlefield</span><span class="mk-tag gray">cold · cost · resources</span></div></div>
```

- Don't read "abundant resources" straight as "certainly cheap" — the cost advantage only pays off once amortised over scale, and sodium today still costs more than mature lithium

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Abundant = certainly cheap</span><span class="mk-tag red">one step short of scale</span></div><div class="mk-row between"><span class="mk-tag gray">Reality</span><span class="mk-tag gray">still dearer than mature lithium</span></div></div>
```

### 容易混淆

- vs **LFP**：LFP is the lowest-cost and most mature mainstream system in lithium batteries today, and sodium still costs more than it and has lower energy density; sodium's relative advantages lie only in cold weather, resource independence and the theoretical room to cut cost. At this stage the two are a "supplement and supplemented" relationship, and neither replaces the other.
- vs **LMFP**：both sit on the "new chemistries" step of the traction battery main line, but LMFP is an incremental improvement that adds manganese inside the lithium framework, whereas sodium changes the working ion and rebuilds the material system — completely different in depth of change, supply-chain maturity and cost-reduction path.
- vs **Sodium-sulfur battery**：a sodium-sulfur battery works above 300°C and its cathode active material is sulfur, so both its principle and its form differ from a room-temperature sodium-ion battery; when the news says "a sodium battery goes into a car", it almost always means a sodium-ion battery.

### 选择题

After the lithium carbonate price fell sharply in 2023 the rollout of sodium-ion batteries slowed for a while. Which of the following best explains this?

- A. The cold-weather advantage of sodium-ion batteries disappeared as the lithium price fell
- B. Sodium's core selling point is economics, and its relative cost advantage narrowed as the lithium price fell — the pace of industrialisation follows the price cycle, and that is commercial logic, not technical logic
- C. Lithium carbonate is a key raw material for sodium-ion batteries, so a lower lithium price directly cut the cost of sodium batteries

答案: B

解析: Sodium's cold-weather and resource advantages are technical properties and do not change with the lithium price; what changed is the economics — after lithium carbonate fell from a peak of about RMB 600,000 per tonne in November 2022 back to tens of thousands of yuan per tonne, sodium's cost lead over lithium narrowed markedly (on the industry calculation basis, about 12% ahead on marginal cost at RMB 100,000 per tonne and only about 5% at RMB 50,000), and that is where the delayed projects and the cooling came from. Sodium's sodium source is sodium carbonate rather than lithium carbonate, so option C gets the raw-material relationship wrong.

### 告诉 AI

When explaining sodium-ion batteries, say that they share the "rocking chair" working principle with lithium-ion batteries and that the difference lies in the material system — the cathode takes one of three routes (layered oxides, Prussian blue analogues and polyanions), the anode uses hard carbon, and aluminium foil can serve as the current collector on both electrodes; when quoting performance figures, state the basis and the date (for example the 90% retention at -40°C is CATL's cell-level basis from its 2025 launch; mass-produced cells were about 90–160Wh/kg on the 2024 industry basis and reached 175Wh/kg with CATL's Naxtra in 2025, while the roughly 210Wh/kg used for comparison with LFP is the basis quoted by the media over the same period); when explaining the pace of industrialisation, spell out the mechanism linking the lithium price cycle to sodium's economics, without predicting where the lithium price will go and without writing investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[pack-integration]] —— next stop: how cells are put together into a pack, and how that has evolved
- [[lfp]] —— for comparison: today's cost benchmark, LFP

### 来源

- CATL website, "CATL launches its first-generation sodium-ion battery" (2021-07-29; first-generation cell at 160Wh/kg, over 90% discharge retention at -20°C, over 80% charge in 15 minutes at room temperature, thermal stability far beyond the national mandatory standard, a Prussian white cathode with a hard-carbon anode, and a line compatible with lithium that can be switched over quickly)：https://www.catl.com/news/994.html
- CATL website, "Naxtra battery + dual-core architecture! CATL opens the multi-core era" (2025-04-21; Naxtra launched, 175Wh/kg, 90% usable energy at -40°C, 5C peak, over 10,000 cycles, the 24V heavy-truck start-stop battery to be mass-produced in 2025-06)：https://www.catl.com/news/8400.html
- Science and Technology Daily, "The world's first passenger car with CATL's Naxtra battery goes to production" (2026-02-05; Changan announces the world's first volume-produced sodium-ion passenger car, vehicle discharge power at -30°C nearly three times that of a regular LFP model of the same capacity, over 90% capacity retention at -40°C, stable discharge at -50°C)：http://www.stdaily.com/web/gdxw/2026-02/05/content_470801.html
- HiNa Battery website, "As promised, the sodium-ion volume-production car rolls off the line today!" (2023-12-27; JAC Yiwei's sodium-ion Huaxianzi rolls off the line, HiNa cylindrical cells supplied, outstanding low-temperature and rate performance)：https://www.hinabattery.com/index.php?id=212
- Xinhua Anhui channel republishing Hefei Evening News, "The world's first sodium-battery car, 'made in Hefei'" (2024-01-08; volume delivery on 2024-01-05, cell energy density ≥140Wh/kg, over 92% capacity retention at -20°C, CLTC range 230km)：http://www.ah.xinhuanet.com/20240108/dc86178fb6cf42479a4c1b448cfd5637/c.html
- The Paper, "From 'hot spot' to 'trough': is the sodium battery being 'forgotten' by the market?" (2024-10-12; battery-grade lithium carbonate briefly broke RMB 600,000 per tonne in November 2022, sodium carbonate long around RMB 5,000 per tonne, sodium cooling after the lithium price fell)：https://www.thepaper.cn/newsDetail_forward_29010387
- China Energy News, "With standards leading and electrode-material capacity as the forerunner, sodium-ion industrialisation speeds up" (2022-12-05; a comparison of the three cathode routes, sodium evenly distributed, and the gap at the time between sodium carbonate at about RMB 3,000 per tonne and lithium carbonate above RMB 500,000 per tonne)：http://paper.people.com.cn/zgnyb/images/2022-12/05/11/zgnyb2022120511.pdf
- The Beijing News, "Sodium-ion batteries are officially on the road — has the sodium era really arrived?" (2024-01-07; the industry basis of 90–160Wh/kg for sodium energy density, the Farasis-JMC Yizhi EV3 rolling off the line, BYD's 30GWh Xuzhou project landing, and the calculation basis of sodium being about 12% and about 5% ahead on marginal cost at RMB 100,000 and RMB 50,000 per tonne of lithium carbonate)：https://m.bjnews.com.cn/detail/1704620381169784.html
- Shanghai Securities News, "CATL launches the Naxtra battery as an all-scenario battery map emerges" (2025-04-22; lithium makes up only about 0.0065% of the crust's reserves with more than 70% concentrated in South America's "lithium triangle", the Naxtra traction battery to ship in volume in 2025-12)：https://paper.cnstock.com/html/2025-04/22/content_2053080.htm
- Sina Finance republishing a Bernstein report, "Upheaval in the global energy-storage market: sodium-ion batteries set to disrupt the LFP market" (2026-06-03; Naxtra at 175Wh/kg against 160Wh/kg for the first generation, the quoted basis of about 210Wh/kg for LFP and about 350Wh/kg for NMC, 9GWh of sodium shipments in 2025 with storage over 50%, and sodium cell cost falling from about USD 75/kWh to USD 57/kWh in 2025)：https://finance.sina.com.cn/wm/2026-06-03/doc-iniaarra1124694.shtml
- Everbright Securities research report, "Estimating the impact of sodium-battery development on the supply chain and listed companies" (2022-08-15; the sodium ion has a larger radius than lithium, the lithium graphite system cannot be carried over, hard carbon offers a high gram capacity at a high cost, and aluminium foil can be used as the current collector on both electrodes)：https://pdf.dfcfw.com/pdf/H3_AP202208151577215807_1.pdf
- GB/T 38661-2020 *Technical specifications for battery management systems of electric vehicles*: sets requirements for state estimation, fault diagnosis and protection functions of the BMS (the exact clauses are subject to the standard text)
