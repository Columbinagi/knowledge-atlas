## 020. Ternary Lithium

- id: `ternary`
- 分类: `c17`

### 你可能会说

> Looking at a car's spec sheet: with the same 70–80 kWh, some cars use LFP and some use ternary — what exactly am I paying the extra for by going ternary? And what do "NCM 811", "high nickel" and "cobalt-free" actually mean?

### 是什么

Ternary lithium is a lithium-ion battery whose cathode is built from three transition-metal elements — nickel, cobalt and manganese (NCM), or nickel, cobalt and aluminium (NCA). Its layered crystal structure lets it hold more lithium, which makes it the energy-density pole of the traction battery world: longer range bought with a narrower safety margin, a shorter cycle life and a more expensive materials bill.

### 详解

- "Ternary" describes the composition of the cathode material, not the construction of the cell: NCM (nickel-cobalt-manganese) and NCA (nickel-cobalt-aluminium) are the two branches of the family, and the three digits in a grade name (523, 811) are the molar ratio of nickel, cobalt and manganese — nickel governs how much lithium can be stored, cobalt governs conductivity and structural order, and manganese (or aluminium) governs structural stability.
- At the core is a causal chain: the cathode is layered, lithium ions move in and out through two-dimensional channels, and the nickel content sets how much lithium can be intercalated — so the more nickel, the higher the energy density; but the more nickel, the less stable the layered structure becomes once delithiated and the lower the temperature at which oxygen is released (as put by a paper from the team of Academician Ouyang Minggao at Tsinghua University), so thermal runaway is easier to trigger. Energy density and thermal stability are the two faces of one structural property.
- Grade evolution has moved towards "high nickel, low cobalt": 111 → 523 → 622 → 811, with specific capacity rising from about 145–155 to 180–190 mAh/g (2021 research-report basis); the other motive for cutting cobalt sits on the resource side — cobalt is scarce, expensive and unstable in supply, and roughly three quarters of the world's mined cobalt output comes from one country, the DRC (76% on the USGS 2024 basis).
- Energy density is what it lives on: on the 2026 production basis, mainstream ternary cells (cell level) run at about 200–250 Wh/kg by mass and leading products reach 280 Wh/kg, clearly above LFP's roughly 140–180 Wh/kg; the nominal cell voltage is about 3.6–3.7 V, also above LFP's roughly 3.2 V.
- The price is just as clear: cycle life and thermal stability are weaker than LFP's (industry basis of about 1,500–3,000 cycles for ternary against about 3,000–6,000 for LFP, but test conditions differ between suppliers and the two cannot be compared head to head); the early domestic ramp of high-nickel 8-series grades (2019–2020) came with safety controversy, and the industry then patched the gaps with single-crystal cathodes, coating modification and thermal-electrical separation, while the mandatory national standard on thermal propagation was raised from "warn within 5 minutes" to "no fire, no explosion". In 2025 ternary took about one fifth of domestic installations — long-range, high-end and weight-sensitive models choose it, dividing the work with LFP according to what each model needs.
- Boundaries: this entry covers only the "structure – performance – price" of the chemistry itself; the cell and its packaging formats are in [[battery-cell]], how cells are assembled into packs and how that amplifies or offsets these traits is in [[pack-integration]], and the mechanism of thermal runaway is in [[thermal-runaway]].

### 先知道

- Cell（见 [[battery-cell]]）
- LFP（见 [[lfp]]）
- "Ternary" refers to the three metal elements in the cathode and has nothing to do with the three-way catalytic converter on a petrol car

### 别名

NCM battery、NCA battery、ternary battery、ternary lithium-ion battery、lithium nickel cobalt manganese oxide battery

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Orthographic view: a side projection of the layered cathode structure — oxygen, transition-metal and lithium layers stacked alternately, with lithium ions moving through the two-dimensional channels of the lithium layer."><defs><marker id="mk-020-ternary-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-020-ternary-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-020-ternary-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-020-ternary-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-020-ternary-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-020-ternary-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><line x1="36" y1="104" x2="294" y2="104" stroke="var(--green)" stroke-width="1.4" stroke-dasharray="6 5"/><rect x="30" y="30" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="38" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="38" r="4.5" fill="var(--gray-6)"/><rect x="30" y="52" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="60" r="7" fill="var(--brand)"/><circle cx="64" cy="60" r="7" fill="var(--brand)"/><circle cx="82" cy="60" r="7" fill="var(--brand)"/><circle cx="100" cy="60" r="7" fill="var(--brand)"/><circle cx="118" cy="60" r="7" fill="var(--brand)"/><circle cx="136" cy="60" r="7" fill="var(--brand)"/><circle cx="154" cy="60" r="7" fill="var(--brand)"/><circle cx="172" cy="60" r="7" fill="var(--brand)"/><circle cx="190" cy="60" r="7" fill="var(--brand)"/><circle cx="208" cy="60" r="7" fill="var(--brand)"/><circle cx="226" cy="60" r="7" fill="var(--brand)"/><circle cx="244" cy="60" r="7" fill="var(--brand)"/><circle cx="262" cy="60" r="7" fill="var(--brand)"/><circle cx="280" cy="60" r="7" fill="var(--brand)"/><rect x="30" y="74" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="82" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="82" r="4.5" fill="var(--gray-6)"/><rect x="30" y="96" width="266" height="16" rx="4" fill="var(--green)" fill-opacity="0.12"/><circle cx="46" cy="104" r="5" fill="var(--green)"/><circle cx="64" cy="104" r="5" fill="var(--green)"/><circle cx="82" cy="104" r="5" fill="var(--green)"/><circle cx="100" cy="104" r="5" fill="var(--green)"/><circle cx="118" cy="104" r="5" fill="var(--green)"/><circle cx="136" cy="104" r="5" fill="var(--green)"/><circle cx="154" cy="104" r="5" fill="var(--green)"/><circle cx="172" cy="104" r="5" fill="var(--green)"/><circle cx="190" cy="104" r="5" fill="var(--green)"/><circle cx="208" cy="104" r="5" fill="var(--green)"/><circle cx="226" cy="104" r="5" fill="var(--green)"/><circle cx="244" cy="104" r="5" fill="var(--green)"/><circle cx="262" cy="104" r="5" fill="var(--green)"/><circle cx="280" cy="104" r="5" fill="var(--green)"/><rect x="30" y="118" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="126" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="126" r="4.5" fill="var(--gray-6)"/><rect x="30" y="140" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="148" r="7" fill="var(--brand)"/><circle cx="64" cy="148" r="7" fill="var(--brand)"/><circle cx="82" cy="148" r="7" fill="var(--brand)"/><circle cx="100" cy="148" r="7" fill="var(--brand)"/><circle cx="118" cy="148" r="7" fill="var(--brand)"/><circle cx="136" cy="148" r="7" fill="var(--brand)"/><circle cx="154" cy="148" r="7" fill="var(--brand)"/><circle cx="172" cy="148" r="7" fill="var(--brand)"/><circle cx="190" cy="148" r="7" fill="var(--brand)"/><circle cx="208" cy="148" r="7" fill="var(--brand)"/><circle cx="226" cy="148" r="7" fill="var(--brand)"/><circle cx="244" cy="148" r="7" fill="var(--brand)"/><circle cx="262" cy="148" r="7" fill="var(--brand)"/><circle cx="280" cy="148" r="7" fill="var(--brand)"/><rect x="30" y="162" width="266" height="16" rx="4" fill="var(--bg-soft)"/><circle cx="46" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="64" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="82" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="100" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="118" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="136" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="154" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="172" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="190" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="208" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="226" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="244" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="262" cy="170" r="4.5" fill="var(--gray-6)"/><circle cx="280" cy="170" r="4.5" fill="var(--gray-6)"/><line x1="306" y1="170" x2="296" y2="170" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="170" fill="var(--text-2)">Oxygen layer</text><line x1="306" y1="148" x2="296" y2="148" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="148" fill="var(--text-2)">Metal layer</text><line x1="306" y1="104" x2="296" y2="104" stroke="var(--text-3)" stroke-width="1"/><text x="310" y="104" fill="var(--green)">Li layer</text><text x="30" y="205" font-size="12" fill="var(--text-3)">Li ions travel the 2-D channel of the Li layer</text></g></svg>
```

### 一句话

Every step up in nickel buys a stretch of range and shaves a sliver off thermal stability — the whole story of ternary lithium is finding its place on that diagonal.

### 演示注解


Figure note: Orthographic view — layered structure: Li layers sit between oxygen and transition-metal layers.

Schematic: the figure draws only the layer order of the structure (oxygen—transition metal—oxygen—lithium), with atoms as dots and layer spacing not to scale; a real crystal repeats in three dimensions, and a section along a different direction looks different. The side projection is chosen so that one can see the lithium layer sandwiched between oxygen and transition-metal layers and the two-dimensional channel the lithium ions travel along.

The nickel staircase of the earlier figure is restored here: the digits of a grade (111 → 523 → 622 → 811) are the molar ratio of nickel, cobalt and manganese, with nickel rising from one third to about 80%; the more nickel, the more lithium the structure can hold and the higher the energy density, but the less stable the delithiated layered structure and the lower the temperature at which it releases oxygen — energy density and thermal stability are two sides of one structural property. Specific capacity rises from about 145–155 to 180–190 mAh/g (2021 research-report wording); the step heights indicate direction only, not exact ratios.

Single-crystal cathodes, coating modification and thermal-electric separation can partly offset the high-nickel weakness, which the figure does not unfold; cobalt scarcity and cost cutting together drive the "high-nickel, low-cobalt" trend — about three quarters of global cobalt output comes from the DR Congo (USGS 2024: 76%), the other half of the formulation story.

### 主线位置

当前: 2

标题: Where this term sits in the "Traction Battery" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Cell and format —— what a cell is, and the three packaging formats
2. Mainstream chemistries —— LFP and ternary
3. New chemistries —— LMFP and sodium-ion
4. Pack integration —— the evolution from modules to CTP/CTC
5. Management and safety —— BMS and thermal runaway
6. Life and degradation —— degradation mechanisms and warranty basis
7. Voltage and interfaces —— how the battery decides the vehicle's voltage platform

### 正文分点

#### Structure decides temperament: nickel gives the energy and takes the safety catch out

How much charge a lithium-ion battery can store, and at what voltage, is decided mainly by the cathode material. The ternary cathode is layered: oxygen atoms form close-packed layers, nickel, cobalt and manganese sit in the transition-metal layers, and lithium ions shuttle in and out through two-dimensional channels between the layers — leaving the cathode on charge and coming back on discharge — and how much lithium can make that round trip sets the capacity.

Each of the three metals has its own job: the nickel redox couple contributes most of the capacity, so more nickel means more lithium can be intercalated; cobalt raises conductivity and suppresses lithium-nickel mixing, keeping the structure in order; manganese (aluminium in NCA) takes no part in the redox reaction and is there to hold the structure up. This "the recipe is the temperament" quality lets one family of materials be tuned to requirements — but it also plants the other link in the causal chain: the cost of a higher nickel content lands on the oxygen. The more nickel, the less stable the layered structure after a full charge (the deeply delithiated state) and the lower the temperature at which lattice oxygen is released. Work by the team of Academician Ouyang Minggao at Tsinghua University sets out this chain very clearly: the higher the nickel content of NMC (that is, NCM, nickel-cobalt-manganese), the lower the oxygen-release temperature, and the oxygen released reacts violently and exothermically with the electrolyte, becoming a key driver of thermal runaway. In LFP's olivine structure the phosphorus–oxygen bond is extremely strong and almost no oxygen is released during thermal runaway — that is the chemical root of the thermal-stability gap between the two systems.

#### High nickel, low cobalt: pushed by both the technology staircase and the resource ledger

NCM grades walked from 111 to 811 on two forces, one visible and one hidden. The visible one is performance: with the nickel share up from one third to eight tenths, specific capacity rises from about 145–155 mAh/g to 180–190 mAh/g (Huaan Securities research report, 2021), so the same weight of cathode stores more charge; by industry convention a nickel share below 50% counts as mid-nickel and 8-series and above as high nickel. The hidden one is resources: cobalt is scarce in the Earth's crust, its price swings hard, and it is mainly a by-product of copper mining, so supply does not answer to battery demand — about three quarters of the world's mined cobalt comes from one country, the DRC (USGS basis; 76% in 2024); in February 2025 that country imposed a cobalt export ban and in October moved to an export quota system (an annual export ceiling of 96,600 tonnes for 2026–2027, on the basis of the economic and commercial office of China's embassy in the DRC), and over the same year the domestic cobalt price rose from about RMB 169,000 per tonne at the start of the year to above RMB 270,000 per tonne in mid-September (Securities Daily citing SunSirs data). Pressing cobalt down cuts cost and de-risks the supply chain at the same time.

The staircase is still climbing: in April 2026 CATL launched a single-crystal nickel-cobalt-manganese cathode with a claimed record specific capacity of 240 mAh/g, and the accompanying "cross-layer coordination to lock oxygen" idea points at the same question — how to lock the oxygen in at an even higher nickel content. The tug of war between high nickel and stability is the main battlefield of every materials innovation on the ternary route.

#### Energy density and voltage: how to read the two numbers

The first number is energy density. On the 2026 production basis, mainstream ternary cells (cell level) reach about 200–250 Wh/kg by mass, with leading products at 280 Wh/kg (CATL's third-generation Kirin battery, launched April 2026), against about 140–180 Wh/kg for LFP cells. Two things about the basis matter when reading this number. First, it is cell level, not system level — once cells are assembled into a pack the energy density is lower and the gap between the two chemistries narrows. Second, the ceiling is still far away — according to CATL chief scientist Wu Kai at the launch event, the theoretical energy-density limit of ternary material is about twice that of LFP, which is also why people keep investing in this route.

The second number is voltage. A ternary cell's nominal voltage is about 3.6–3.7 V (versus lithium, that is, measured against a lithium-metal electrode; the industry basis takes the midpoint of the discharge plateau), above LFP's roughly 3.2 V — for the same vehicle voltage platform, ternary needs fewer cells in series. Note also that "nominal" is an average over the discharge process: a ternary cell's full-charge voltage is about 4.2 V, which is a hard ceiling, and overcharging is one of the typical paths that triggers oxygen release and thermal runaway, so over-voltage protection in the battery management system carries more weight on ternary (see [[bms]]).

#### How it divides the field with LFP, and where it stands on 800 V

The market has already voted with its feet: in February 2019 ternary still took about 82.6% of domestic traction-battery installations; as LFP turned the tables on pack technology and cost, LFP has held more than half since July 2021, and in the first 11 months of 2025 ternary took about 18.8% against LFP's about 81.2% (China Automotive Battery Innovation Alliance data, as reported by China Securities Journal). But share is not a verdict: long-range, high-performance and weight-sensitive high-end models are still ternary's home ground — when CATL launched the third-generation Kirin (ternary) it gave the comparison that for the same 125 kWh and 1,000 km of range the ternary pack weighs 625 kg, 255 kg lighter than an equivalent LFP solution; low temperature is another traditional strength, with capacity retention at -20℃ of about 70%–80% on the industry-media basis. As for the claim that "LFP on a BEV above RMB 250,000 is a downgrade in spec", that is a corporate view given by CATL's CTO at the April 2026 launch event — a footnote to the argument over the two positions, not a conclusion.

Its relationship with 800 V also comes up often. What 800 V changes is the number of cells in series (about two hundred in series make an 800 V class, see [[battery-voltage]]); the voltage of an individual cell and the chemistry do not change because of it; what a high-voltage platform really demands is the cell's charge rate and consistency. With its energy density and high-current performance, ternary is more common on high-end long-range 800 V models, but the two are not tied together — LFP is being fitted to 800 V as well. The real test that fast charging puts to a cell lies in material conductivity and heat-generation control (on the research-report basis the ranking of factors affecting fast-charge performance is conductive additive > anode > electrolyte > cathode > separator), which is beyond what the "chemistry" layer is meant to answer.

#### Standards and failures: the safety threshold, the life basis and how to judge in the field

Both the safety and the life of the ternary system are bounded by standards. The thermal-propagation upgrade mentioned above lands in GB 38031-2025 *Safety requirements for traction batteries of electric vehicles* (a mandatory national standard): it raises the requirement from the old "warn within 5 minutes" to "no fire, no explosion", which means high-nickel ternary can no longer rely on "warn early and leave escape time" — system design has to keep thermal runaway inside the pack. On the life side, GB/T 31484-2015 *Cycle life requirements and test methods for traction batteries of electric vehicles* unifies the test conditions for cycle life (charge/discharge rate, temperature, cut-off voltage and capacity criterion); the standard sets graded requirements for cycle life and the exact clauses are subject to the standard text — which is exactly why one maker's "how many cycles" cannot be compared head to head with another's.

In the vehicle, failure shows up first in two guises. One is the oxygen-release chain triggered by overcharging or by resting at full charge in the heat: after deep delithiation the lattice oxygen comes out, reacts exothermically with the electrolyte, the cell swells and smokes, and the voltage then collapses. Three things can be judged in the field: a cell voltage past the over-voltage protection threshold (industry practice puts it at about 4.25 V, i.e. about 50 mV of margin above the 4.2 V full charge); a temperature rise rate on the order of 1 ℃/s; or a cell voltage drop of more than 0.5 V within one minute. Any one of them means treating it as a thermal-runaway precursor — cut the high voltage, evacuate, and handle it as a lithium-battery fire, without waiting for smoke. The other is capacity collapse at end of life: capacity retention below 80% (the common basis for the end of life of an automotive traction battery) together with DC internal resistance (DCIR) up more than 50% from its initial value, showing up as a widening spread inside the pack and shrinking range. The response is for the BMS to limit power and raise an SOH alarm; prevention has three layers: thermal-electrical separation and aerogel insulation (safety side), single-crystal cathodes and coating modification (materials side), and scheduled full-charge OVP calibration plus open-circuit-voltage consistency checks at rest (operations side).

### 使用场景

**什么时候用**

- When comparing two cars' battery specs, decode the grade name through its nickel-cobalt-manganese ratio — see 811 and you know it is tuned for long range, with the safety margin held up by system design

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>NCM811</span><span class="mk-tag blue">80% Ni · 10% Co</span></div><div class="mk-row between"><span class="mk-tag gray">Bias</span><span class="mk-tag orange">Long range · Light weight</span></div></div>
```

- When reading battery and resource news, connect "cobalt price", "DRC" and "export quota" to the ternary cathode cost account

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row"><span>Cobalt price rises</span><span class="mk-line" style="width:40%"></span></div><div class="mk-row"><span>Ternary cathode cost under pressure</span><span class="mk-line" style="width:56%"></span></div></div>
```

**什么时候不用**

- Don't treat ternary as the "more advanced" battery — it is an orientation, not a rank: about 80% of 2025 domestic installations were LFP, and the mass market is doing different sums

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Ternary = premium</span><span>Bias ≠ rank</span></div><div class="mk-row between"><span class="mk-tag gray">2025 domestic installations</span><span class="mk-tag gray">about 80% LFP</span></div></div>
```

- Don't compare two batteries on a single cycle-life or energy-density figure — test conditions (C-rate, temperature, cut-off capacity) differ, so the numbers are not directly comparable

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">Ternary 2,000 cycles vs LFP 4,000</span><span>compared head to head</span></div><div class="mk-row between"><span class="mk-tag gray">Ask first</span><span class="mk-tag gray">were the test conditions the same</span></div></div>
```

### 容易混淆

- vs **LFP**：the two chemistry routes that coexist in the same car rather than one replacing the other — ternary has higher energy density (about 200–280 Wh/kg at cell level, 2026 basis) and better low-temperature behaviour, but weaker thermal stability and costly cobalt; LFP is the mirror image. In 2025 LFP took about 80% of domestic installations and ternary about 20%, and the model's positioning decides the choice.
- vs **NCA**：NCA (nickel-cobalt-aluminium) is the other ternary route, swapping the manganese in NCM for aluminium, and it belongs to the same family — "ternary lithium" is the collective name for NCM and NCA, not a synonym for NCM alone.
- vs **811**：NCM811 is not a separate route beyond ternary, only the grade where nickel takes eight tenths; "high-nickel ternary" and "ultra-high-nickel" in the news both point to positions further right on this same staircase.

### 选择题

A battery maker upgrades its cathode from NCM523 to NCM811. Which of the following statements is correct?

- A. Energy density rises and thermal stability improves along with it — a pure-gain upgrade
- B. More nickel means more lithium can be intercalated and energy density is higher, but the oxygen-release temperature is lower and the safety margin is narrower, so materials modification and system design have to make up the safety
- C. The "8" in 811 means cobalt takes eight tenths, and the main purpose of the upgrade is to save on expensive manganese

答案: B

解析: The three digits are the molar ratio of nickel, cobalt and manganese: 811 means eight tenths nickel, one tenth cobalt and one tenth manganese, and what gets squeezed is precisely the most expensive element, cobalt. Nickel governs how much lithium can be intercalated — the more nickel, the higher the specific capacity — but the delithiated layered structure is less stable and the oxygen-release temperature lower, so the risk window for thermal runaway widens; upgrading to 811 therefore has to come together with material measures such as single-crystallisation and coating modification and with system design such as thermal insulation and thermal-electrical separation, not just a new recipe.

### 告诉 AI

When explaining ternary lithium batteries, start by saying that "ternary" means the cathode is built from nickel, cobalt and manganese (NCM) or nickel, cobalt and aluminium (NCA), and that the three digits in a grade name are the molar ratio; spell out the causal chain "more nickel → higher energy density → lower oxygen-release temperature" instead of just listing parameters. Whenever you cite figures such as energy density, installation share or the share of cobalt output, give the basis (cell level or system level, and the scope of the installation statistics) together with the date and the source; when comparing ternary with LFP, note that cycle-life test conditions differ between suppliers and cannot be compared head to head; describe the safety controversy around high-nickel 811 objectively without naming and disparaging companies, and do not predict which technology route will win; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[lmfp]] —— next stop: the LFP family's upgrade attempt, LMFP
- [[thermal-runaway]] —— further reading: why thermal stability matters, thermal runaway

### 来源

- CATL Super Tech Day: third-generation Kirin battery with a cell energy density of 280 Wh/kg, 1,000 km of range and a 625 kg pack, 255 kg lighter than an equivalent LFP solution (CATL website, 2026-04-21)：https://www.catl.com/news/9829.html
- Transcript of Academician Wu Kai's speech: the theoretical energy-density limit of ternary material is twice that of LFP, higher energy density means a less stable crystal structure, single-crystal nickel-cobalt-manganese at 240 mAh/g, and the mandatory thermal-propagation standard moving from "warn within 5 minutes" to "no fire, no explosion" (CATL website, 2026-04-22)：https://www.catl.com/news/9842.html
- Mainstream ternary cells at 200–250 Wh/kg and high-end ones past 280 Wh/kg, LFP cells at 140–180 Wh/kg; LFP capacity retention at -20℃ down about 30%; Gao Huan's view that "using LFP above RMB 250,000 is a downgrade in spec" (ZOL, 2026-04-22)：https://auto.zol.com.cn/1169/11696510.html
- The higher the nickel content of NMC, the lower the oxygen-release temperature, and the reaction of the released oxygen with the electrolyte is a key driver of thermal runaway (paper by the team of Academician Ouyang Minggao, Tsinghua University, in Energy Storage Materials; reposted on the website of Zhao Jinbao's group at Xiamen University)：https://jbzhao.xmu.edu.cn/info/1005/2454.htm
- On the USGS basis, world mined cobalt output of 290,000 tonnes in 2024, of which the DRC's 220,000 tonnes accounted for 76%; the domestic cobalt price at RMB 169,000 per tonne at the start of 2025 and RMB 272,500 per tonne in mid-September (Securities Daily, reposted by STCN, 2025-09-18)：https://www.stcn.com/article/detail/3344759.html
- An export ban on cobalt from February 2025 and a move to an export quota system in October, with an annual export ceiling of 96,600 tonnes for 2026–2027 (Economic and Commercial Office of the Chinese Embassy in the DRC, 2025-10-14)：https://cd.mofcom.gov.cn/jmxw/art/2025/art_7f05db061a004895ad7e7aca68f45d85.html
- In the first 11 months of 2025, ternary battery installations of 125.9 GWh, or 18.8%, against LFP's 81.2% (China Securities Journal, reposted by STCN, 2025-12-17; China Automotive Battery Innovation Alliance data)：https://www.stcn.com/article/detail/3543561.html
- In February 2019 ternary took 82.59% of installations and LFP 14.29%, and since July 2021 LFP has held steadily above 50% (Securities Daily, 2025-09-12; Wind Information and China Automotive Battery Innovation Alliance data)：http://m.zqrb.cn/finance/hangyedongtai/2025-09-12/A1757680899003.html
- Specific capacity of NCM111/523/622/811 at about 145–155 / 160–165 / 165–170 / 180–190 mAh/g; the domestic market share of 8-series high nickel rising from 12.7% in 2019 to 23.1% in 2020 (Huaan Securities in-depth industry report, 2021-01-18)：https://pdf.dfcfw.com/pdf/H3_AP202101191452063703_1.pdf
- The electrochemical origin of NCM/NCA's nominal voltage of 3.6–3.7 V (about 4.2 V at full charge) and LFP's 3.2 V (BOSA Energy Technology article, 2026-07-22)：https://www.bosaenergy.cn/ru/how-is-the-voltage-of-a-single-lithium-ion-battery-cell-determined-and-why-is-it-3-2v-and-3-6v-3-7v/
- What 800 V fast charging demands of cell C-rate and materials; the ranking of materials affecting fast-charge performance: conductive additive > anode > electrolyte > cathode > separator (Kaiyuan Securities research report, 2024-01-17)：https://pdf.dfcfw.com/pdf/H3_AP202401171617589836_1.pdf
- Industry basis for cycle life of about 1,500–3,000 cycles for ternary and about 3,000–6,000 for LFP; ternary capacity retention at -20℃ of about 70%–80% (Sina Auto "Car Circle Intelligence Station", 2026-09-16; industry-media basis, test conditions differ between suppliers and the figures cannot be compared head to head)：https://k.sina.com.cn/article_7879923804_1d5ae185c06801m8oe.html
- GB 38031-2025 *Safety requirements for traction batteries of electric vehicles*: the thermal-propagation requirement raised from "warn within 5 minutes" to "no fire, no explosion" (mandatory national standard, issued 2025; the exact test conditions and judgement are subject to the standard text)
- GB/T 31484-2015 *Cycle life requirements and test methods for traction batteries of electric vehicles*: unifies the test conditions and capacity criterion for cycle life and sets graded requirements (the exact clauses are subject to the standard text)
