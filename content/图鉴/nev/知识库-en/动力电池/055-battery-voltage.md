## 055. Battery & Voltage Platform

- id: `battery-voltage`
- 分类: `c20`

### 你可能会说

> "Everyone says 800V is a whole-vehicle architecture matter, so how come the voltage platform is said to be decided by the battery — who is actually in charge? And where do numbers like the 610–835V printed on a pack come from?"

### 是什么

The nominal voltage of a vehicle's high-voltage system is decided, at its source, by the battery pack — the voltage of a single cell is a chemical property fixed by its cathode and anode materials, and no engineer can "adjust" the voltage of a cell, so any voltage the vehicle wants can only be assembled by choosing how many cells to put in series: the pack's series-parallel matrix is therefore the first cause of the whole high-voltage system, and the inverter's DC bus, cable gauges, withstand voltage and charging window are all derived downward from it.

### 详解

- Cell voltage is a material property: an LFP cell is nominal about 3.2V and an NMC cell about 3.6–3.7V (cell nameplate basis), with full-charge ceilings of about 3.65V / 4.2V — once the chemistry is chosen, the voltage window is fixed (for a comparison of their temperaments, see [[lfp]] and [[ternary]]).
- Series adds voltage and parallel adds capacity: pack nominal voltage ≈ cell nominal voltage × the number of series cells, while parallel strings do not change voltage, only capacity — "how many cells in series" is the only knob the engineer can turn on the voltage question.
- The series count moves the whole car: once the pack voltage is set, the inverter's DC bus voltage, the motor's current and cable gauge at a given power, the withstand-voltage selection of the power semiconductors (see [[sic-mosfet]]) and the insulation and relay specifications of the high-voltage cables all follow — the pack's series-parallel matrix is the first cause of the vehicle's high-voltage system.
- The battery-side bill for going from 400V to 800V: the number of series cells doubles, so the workload of sampling, balancing and consistency management rises with the series count (see [[bms]]), and the insulation and safety class step up (see [[hv-safety]]); the benefit of halving the current at the same power also carries over to heat and voltage-drop management in the battery itself during fast charging.
- Chemistry and platform are coupled: LFP has a lower nominal voltage, so the same platform needs a dozen or so more series cells; a sodium-ion cell is nominal about 2.85–3.2V, close to LFP, with similar pack logic (see [[sodium-ion]]) — the chemistry changes generation, but the solution stays the same.
- Boundaries: this entry answers only "why the battery is the deciding party on voltage"; the whole-vehicle definition of 400V/800V, the rated-range basis, charging compatibility and the model round-up belong to [[voltage-platform]], power-device selection belongs to [[sic-mosfet]], and charging piles and boost schemes belong to [[charging-thermal]].

### 先知道

- Cell（见 [[battery-cell]]）
- LFP（见 [[lfp]]）
- NMC（见 [[ternary]]）
- Voltage Platform（见 [[voltage-platform]]）

### 别名

battery voltage、battery pack voltage、series-parallel configuration、series count、voltage platform and the battery、the battery side of a high-voltage platform

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Flow view (top to bottom): the top block is a single cell — LFP nominal about 3.2V and NMC about 3.6–3.7V, with the voltage fixed by chemistry; down through "× series count", the engineer's only knob, comes the pack voltage — 400V or 800V class (800V by doubling the series count); further down, the vehicle high-voltage parts follow: bus voltage, cable gauge, withstand rating and the charging window are all selected from the pack voltage; the footer notes that series adds voltage and parallel adds only capacity."><defs><marker id="mk-battery-voltage-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-battery-voltage-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-battery-voltage-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-battery-voltage-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-battery-voltage-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-battery-voltage-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="32" y="22" width="336" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="44.55" text-anchor="middle" fill="var(--text-2)">Cell (fixed): LFP 3.2V · NMC 3.6–3.7V</text><line x1="200" y1="58" x2="200" y2="84" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-battery-voltage-b)"/><text x="208" y="74" fill="var(--brand)">× series count</text><rect x="32" y="88" width="336" height="36" rx="6" fill="var(--brand-light)" stroke="var(--brand)" stroke-width="1.6"/><text x="200" y="110.55" text-anchor="middle" fill="var(--text-2)">Pack: 400V / 800V class (series ×2)</text><line x1="200" y1="124" x2="200" y2="150" stroke="var(--brand)" stroke-width="1.6" marker-end="url(#mk-battery-voltage-b)"/><text x="208" y="140" fill="var(--text-2)">follows</text><rect x="32" y="154" width="336" height="36" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/><text x="200" y="176.55" text-anchor="middle" fill="var(--text-2)">HV system: bus, cable, rating, window</text><text x="200" y="210" font-size="12" text-anchor="middle" fill="var(--text-3)">Series adds voltage, parallel capacity</text></g></svg>
```

### 一句话

Cell voltage is fixed by chemistry and cannot be changed, so any voltage the vehicle wants has to be assembled out of the series count — once the pack's series-parallel matrix is set, the bus, cable gauges, withstand voltage and charging window follow, which is why the battery is the first cause of the vehicle's high voltage.

### 演示注解


Figure note: Flow view — chemistry fixes cell voltage; series count sets the 400V/800V class.

Schematic: the old figure was three columns — single cell → pack (series then parallel) → vehicle HV system — and this one folds it into a single top-down flow: cell voltage is fixed by chemistry (LFP nominal about 3.2V, NMC about 3.6–3.7V, full-charge ceilings about 3.65V / 4.2V on a cell basis), and "× series count" is the only knob the engineer can turn on voltage — series adds voltage, parallel adds only capacity, and pack nominal voltage ≈ cell nominal voltage × series count; that yields the 400V or 800V class, with 800V doubling the series count (converted at the NMC nameplate, roughly one hundred series cells for a 400V class and roughly two hundred for an 800V class — indicative conversions, not figures for any specific model). What came off the drawing is written here: the series-then-parallel order, the fact that parallel strings add capacity without changing voltage, and the old figure's two formulas (pack ≈ 3.2V × n for LFP, or 3.7V × n for NMC); the downstream list — inverter DC bus voltage, the motor current and cable gauge at a given power, the withstand-voltage selection of the power semiconductors (see the SiC entry), the insulation and relay specifications of the HV cables, and the charging window (cell full-charge ceiling × series count = pack full-charge voltage) — lists only the main items that are dragged along, not all of them. Two figures that can be checked: the Porsche Taycan 800V system pack has a voltage range of 610–835V and is built from 396 cells in 198-series 2-parallel, and 835 ÷ 198 ≈ 4.2V while 610 ÷ 198 ≈ 3.1V, landing inside the NMC cell window (official basis: September 2019 launch, dedicated article on the official site in June 2021); at 96 series, LFP is nominal about 307V and NMC about 355V (battery-industry technical material, 2026-07). The three blocks show only the derivation, not the real cell count or module blocks; the cell voltage and full-charge ceiling are common industry figures on a cell basis, and the exact values shift with each maker's recipe.

### 主线位置

当前: 7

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

#### Cell voltage is fixed by chemistry, not designed

A cell's nominal voltage is decided by the electrochemical properties of its cathode and anode materials: an LFP cell is nominal about 3.2V and an NMC cell about 3.6–3.7V (both on a cell nameplate basis; see [[lfp|LFP]] and [[ternary|NMC]] for details); the charging ceiling is fixed just as firmly — an NMC cell charges to about 4.2V and an LFP cell to about 3.65V, and charging past the ceiling brings capacity loss and safety risk, which is the first red line the battery management system has to hold (for the management mechanism, see [[bms]]). These numbers are not a design freedom: once the chemistry is chosen, the voltage window comes with it, and no engineer can "adjust" the voltage of a cell — the only thing adjustable is the series-parallel arrangement one level up.

This "fixed by chemistry" can be verified directly on a production car: Porsche officially quotes the voltage range of the 800V system pack on the Taycan (Performance Battery Plus) as 610–835V, built from 396 pouch cells in a 198-series 2-parallel arrangement (figure from the September 2019 launch, with the range stated in a dedicated article on the official website in June 2021). Divide by 198: 835 ÷ 198 ≈ 4.2V and 610 ÷ 198 ≈ 3.1V — landing exactly inside the cell window of an NMC cell, "full-charge ceiling about 4.2V, discharge floor about 3.0V". The pack voltage range is simply the cell window multiplied by the series count, down to the decimal.

#### Series adds voltage, parallel adds capacity: the only knob is how many cells in series

The logic of building a pack rests on two pieces of circuit common sense: cells in series add their voltages, and cells in parallel add their capacities (with no change in voltage). Cells are first strung into a series string and the strings then paralleled into a pack, so the pack's nominal voltage ≈ the cell's nominal voltage × the number of series cells. Cell voltage cannot be changed and parallel strings cannot add voltage — which is why "how many cells in series" becomes the only knob the engineer can turn on the voltage question.

How far the knob is turned is constrained by the chemistry: at the same industry-standard 48V nominal step, LFP needs 16 cells in series (16 × 3.2 = 51.2V) while NMC needs only 13 (13 × 3.7 ≈ 48.1V) (TYCORUN battery technical basis, updated April 2026); battery-industry technical material gives a similar comparison at 96 series, where LFP is nominal 307.2V against 355.2V for NMC (Haobo Battery, July 2026) — the same cell count, a different chemistry, and the pack voltage changes. Conversely, to reach the same platform, converting by nominal voltage, a 400V class needs roughly 125 series LFP cells or about 108 NMC cells (an illustrative conversion, not the figure for any particular model): the extra dozen or so cells are exactly the additional workload of sampling harnesses, monitoring points and structural layout. The same chemistry at a different step behaves the same way: in the same Taycan family, the 168-series 2-parallel Performance Battery has a voltage range of about 520–720V, while the 198-series 2-parallel Performance Battery Plus rises to 610–835V — moving from about the 600V class up to the 800V class is done purely by turning the series count from 168 to 198 (Porsche official figures).

#### The series count moves the whole car: pack voltage is the first cause of the high-voltage system

Once the pack voltage is set, everything below is a derived relationship: the DC bus voltage of the e-drive inverter is set with it; the current at the same power is set with it (P = U × I, and the vehicle-side benefit of halving the current and cutting heat to a quarter was unfolded in [[voltage-platform|Voltage Platform]]); the motor's current and cable gauge at a given power, the withstand-voltage selection of the power semiconductors (for why an 800V platform usually comes with silicon carbide, see [[sic-mosfet|SiC]]), and the insulation class of the high-voltage cables and the relay specifications are all selected against this bus voltage. The charging window lives in the same matrix: the cell's full-charge ceiling × the series count = the pack's full-charge voltage — the 835V ceiling of the Taycan is exactly 198 cells × about 4.2V multiplied out.

So "the battery decides the voltage platform" is not a slogan but the order of the design process: the vehicle first settles the chemistry and the voltage step, the battery then sets its series-parallel matrix accordingly, and the remaining high-voltage components are selected against the pack voltage window — the series-parallel matrix is the first cause of the vehicle's high-voltage system.

#### From 400V to 800V, two extra bills and one benefit on the battery side

When the series count doubles (converted at the NMC nameplate, roughly one hundred series cells for the 400V class and two hundred for the 800V class), the first bill is a doubling of the management workload: in a series string the weakest cell's influence is amplified by the series count (the barrel effect), and the work of sampling, balancing and consistency management rises with it (see [[bms|BMS]]); the second is that the insulation and safety class climb with the voltage, so insulation monitoring and protection design face stricter requirements (this belongs to [[hv-safety|High-Voltage Safety]]). The benefit also carries over to the battery side: at the same charging power the current is halved, relieving the pressure of heat and voltage-drop management inside the battery during fast charging — the direct battery-side gain from higher voltage.

As for boost charging when the pile voltage does not match, and the argument over "real and fake 800V", the vehicle side has already covered these in [[voltage-platform|Voltage Platform]], so this entry does not unfold them again.

#### The coupling between chemistry and voltage platform

LFP has a lower nominal voltage, so the same platform needs a dozen or so more series cells — which does not stop it from going high-voltage: the all-domain 1000V architecture BYD launched in March 2025 uses exactly its LFP blade battery (for the basis see [[voltage-platform|Voltage Platform]]) — the only cost is a denser pack arrangement and more series cells. A sodium-ion cell is nominal about 2.85–3.2V (from a search of sodium-battery industry product catalogues as of October 2026: Zoolnasm 2.86V, Veken 2.85V, Jiana 2.9V, Pangu 3.0V, Xibei 3.2V), close to LFP and with similar pack logic (see [[sodium-ion|Sodium-Ion Battery]]). In other words, the answer to the voltage-platform question is always the same: "chemistry fixes the cell window, the series count assembles the platform voltage" — the chemistry changes generation, but the solution stays the same.

#### Standards basis and failure criteria: when the pack voltage misses its theoretical value, check the strings before the chemistry

Standard basis: there are standards at both the cell level and the pack level. GB/T 31486-2015 "Electrical performance requirements and test methods for traction batteries used in electric vehicles" sets out the electrical-performance requirements and test methods for traction batteries, and items such as the cell nominal voltage and the charge and discharge voltage limits fall within its electrical-performance scope (the exact clauses are subject to the standard text). GB 38031-2025 "Safety requirements for traction batteries used in electric vehicles" sets graded requirements for the safety items of battery packs and systems (including overcharge, over-discharge and insulation), with the exact limits and test conditions subject to the standard text. The two layers together make the complete basis: the electrical-performance standard governs "what the voltage window is", while the safety standard governs "how to guard against crossing it".

Failure symptom: on a car rated at the 800V class, the pack voltage after a full charge stops at about 810V instead of about 830V, the range shown on the instrument cluster is noticeably shorter than when the car was new, and fast charging drops power sharply after 80% and repeatedly trips off — this kind of "the voltage will not go up" problem is often mistaken for battery degradation, when in fact series consistency should be checked first.

Field criterion: connect a diagnostic tool and read the voltage of every series string, or read the BMS's cell-voltage messages (the data specification is in the GB/T 32960 series, with the exact clauses subject to the standard text). At the moment of full charge, if the highest string reaches the 4.2V ceiling first while the lowest string is still below 4.0V, with a spread above about 100mV (an engineering rule of thumb for NMC; each maker's BMS calibration threshold differs and the on-vehicle calibration governs), and at the same time the pack full-charge voltage is more than 1%–2% below the theoretical "cell ceiling × series count", series consistency can be judged as degraded: individual modules hit the ceiling early and hold the whole pack at a low voltage.

Handling and prevention: first do one complete slow full charge so that the BMS recalibrates (LFP relies especially on the full-charge point; for the mechanism see [[bms|BMS]]); if the spread still exceeds the limit after calibration, check the sampling harness and the balancing circuit, locate and replace the lagging modules, and do not merely flash the software to change the threshold. Prevention is to keep daily charging within a sensible SOC window, avoid long-term storage at high SOC and high temperature (see [[battery-degradation|Battery Degradation]]), and carry out a full-charge calibration regularly so that the "lowest string" does not fall behind.

### 使用场景

**什么时候用**

- When you read a pack specification (such as "rated voltage 610–835V"), take it apart with "cell window × series count" — one division is enough to work back to the chemistry and the series count

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Pack voltage 610–835V</span><span class="mk-tag blue">÷ 198 series</span></div><div class="mk-row between"><span>Cell window ≈ 3.1–4.2V</span><span class="mk-tag orange">NMC · 198s2p</span></div></div>
```

- When you see an 800V model being advertised, ask one question from the battery side: how do the sampling, balancing and insulation for roughly two hundred series cells keep up — this is where the cost of raising the voltage actually lands

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Advertised 800V platform</span><span class="mk-tag blue">ask from the battery side</span></div><div class="mk-row between"><span>About two hundred series cells</span><span class="mk-tag gray">balancing and insulation keeping up?</span></div></div>
```

**什么时候不用**

- Don't read "the battery decides" as the vehicle being able to do nothing but accept it — when the pile voltage does not match, architecture measures such as boost charging can adapt (this belongs to [[charging-thermal]])

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Battery fixed = whole car fixed</span><span class="mk-tag red">there are ways to adapt</span></div><div class="mk-row between"><span class="mk-tag gray">Example</span><span class="mk-tag gray">boost charging · belongs to Charging & Thermal</span></div></div>
```

- Don't compare charge level or sophistication by voltage — voltage is a step, not a charge level: the step comes from the series count, while the charge level comes from the parallel count and the cell capacity

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">higher voltage = more charge = more advanced</span><span>none of the three</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">step from series · charge from parallel</span></div></div>
```

### 容易混淆

- vs **Voltage platform (vehicle level)**：the voltage platform entry explains which class the vehicle's high-voltage system works at — a rated 230–450V counts as the 400V class and 550–930V is called the 800V class — plus charging compatibility and a model round-up; this entry explains why the physical source of that class lies in the battery. The two layers relate as "origin" and "definition" (see [[voltage-platform]]).
- vs **Pack nominal voltage and full-charge voltage**：the pack nominal voltage is the average working step, cell nameplate × the series count; the pack full-charge voltage is the cell full-charge ceiling × the series count — a fully charged NMC pack sits about 13% above nominal (4.2 ÷ 3.7). When you see an advertised number, first ask which of the two it is before deciding how to compare.
- vs **BMS balancing**：this entry covers only the structural fact that "the series count amplifies the weight of consistency"; how each cell is monitored, balanced and held below the full-charge red line is a BMS mechanism question (see [[bms]]).

### 选择题

The pack of an 800V-class model consists of 396 cells in a "198-series 2-parallel" arrangement, and the official pack voltage range is 610–835V. Which of the following statements is correct?

- A. Each cell works at close to 800V, and the pack merely parallels high-voltage cells to add capacity
- B. 835V ÷ 198 series ≈ 4.2V and 610V ÷ 198 series ≈ 3.1V, which is exactly the cell window of an NMC cell — the pack voltage range is the cell window times the series count, and the 2-parallel arrangement does not change voltage, only adds capacity
- C. During charging the cell voltage rises from about 3.1V to about 4.2V, which shows that this battery's chemistry is unstable

答案: B

解析: Series voltages add and parallel strings do not: the 198-series arrangement sets the voltage step, and the 2-parallel arrangement only doubles capacity. One division shows that each cell works within a window of about 3.1–4.2V — exactly the cell-level basis of the NMC system (nominal 3.6–3.7V, full-charge ceiling about 4.2V). The cell window is fixed by chemistry, and the pack voltage range is that window multiplied by the series count; a cell voltage rising and falling inside its window as it charges and discharges is normal cell behaviour, and the gap between full charge and nominal is a designed working range, not instability.

### 告诉 AI

When explaining "why the battery decides the vehicle's voltage platform", say it in three layers: cell voltage is a chemical property fixed by the cathode and anode materials (LFP nominal about 3.2V, NMC about 3.6–3.7V; full-charge ceilings on a cell basis about 3.65V / 4.2V); the pack nominal voltage ≈ the cell nominal voltage × the series count, and parallel strings only add capacity without changing voltage; the vehicle's 400V/800V is an industry step convention whose definition and charging compatibility belong to the vehicle-side voltage platform topic. When citing a specific pack voltage range (such as the 610–835V of Porsche's 800V Taycan system, 396 cells in 198s2p), state the official source and the year; when citing series-count comparisons (such as roughly 125 series cells for a 400V-class LFP pack against about 108 for NMC), note that they are illustrative conversions at nominal voltage; do not judge the merits of chemistries, predict which route wins, or give investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[eea-evolution]] —— the first entry of the next topic, "E/E Architecture": the evolution of the electrical and electronic architecture, start here
- [[voltage-platform]] —— comparison: how to read 400V/800V on the vehicle side

### 来源

- Porsche Newsroom, "The battery: Sophisticated thermal management, 800-volt system voltage" (2019-09-04; the Taycan's 800V system voltage, Performance Battery Plus with 33 modules × 12 cells for 396 cells in total, and a total capacity of 93.4kWh)：https://newsroom.porsche.com/en_US/products/taycan/battery-18557.html
- The dedicated article "The Battery" on the Porsche official website (2021-06-25; Performance Battery Plus with a voltage range of 610–835V, and Performance Battery at 168s2p with 336 cells and a voltage range of about 520–720V)：https://www.porsche.com/pap/aboutporsche/e-performance/magazine/taycan-battery/
- The Porsche Taycan technical specification sheet (2021-01; pack configuration 198s2p, 12 cells per module × 33 modules for 396 cells in total)：https://newsroom.porsche.com/dam/jcr:b9255ec0-890c-40e9-b79e-f3a66301dd81/TaycanTechnicalSpecSheet_210120Final.pdf
- TYCORUN, "Battery Nominal Voltage: Definition, Standards, and System Applications" (updated 2026-04-30; NMC nominal 3.6–3.7V, full charge 4.2V, discharge cut-off 2.5–3.0V; LFP nominal 3.2V, full charge 3.65V, cut-off 2.5V; at the 48V nominal step LFP needs 16 series cells against 13 for NMC)：https://www.tycorun.com/blogs/news/battery-nominal-voltage
- Haobo Battery, "What is a 96S lithium battery? Structure, voltage calculation and application analysis of a 96-series lithium battery system" (2026-07-27; at 96 series LFP nominal 307.2V and NMC 355.2V, with a cell nameplate comparison of LFP 3.2V / NMC 3.7V)：https://m.dghoppt.com/news/16309.html
- WXGPOWER, "Lithium Battery Charging Voltage – Complete Technical Guide" (LFP charge cut-off 3.65V, voltage plateau about 3.2–3.3V, discharge cut-off about 2.5V; NMC nominal about 3.6–3.7V)：https://www.wxgpower.com/news/industry-news/lithium-battery-charging-voltage.html
- Nacells sodium-battery industry catalogue (searched as of 2026-10; recorded nominal voltages of sodium cells from various makers — Zoolnasm NFPP 2.86V, Veken 2.85V, Jiana 2.9V, Pangu 3.0V, Xibei 3.2V)：https://mall.nacells.com/catalog?cat=cell
