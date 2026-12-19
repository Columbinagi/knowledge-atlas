## 010. Cell

- id: `battery-cell`
- 分类: `c17`

### 你可能会说

> The news says "cell" one moment, then "module" and "battery pack", and throws in 4680 and Blade Battery as well — which one contains which? Which layer is really the "heart" of a battery?

### 是什么

A cell is the smallest functional unit of a battery: chemical energy is converted into electrical energy directly inside it, and both the module and the pack are tiers built up from it — which cathode material is used and what shape it is made into are both decided at this layer, so the performance ceiling of a battery is drawn by its cells.

### 详解

- This is the opening card of the Traction Battery main line: it first puts up the three tiers (cell → module → pack) and the foundation that "conversion happens only inside the cell", and the chemistry, pack integration and management that come later are all built on it.
- A battery on a car divides into three layers: the cell is the sealed smallest generating unit; a module connects several cells in series and parallel and adds sensing harnesses and structural parts, making them easy to carry and install; the pack carries the housing, cooling and high- and low-voltage interfaces, and is responsible for vehicle assembly and mechanical protection — each tier handles one job, and whichever one is missing leaves its own problem to solve.
- Inside a cell there are four main parts: cathode, anode, electrolyte and separator. When charging, lithium ions come out of the cathode, cross the electrolyte, pass through the separator and intercalate into the anode; when discharging the process runs the other way — the industry picturesquely calls this a "rocking-chair battery". The separator lets only lithium ions through and insulates against electrons, so electrons can only take the external circuit and form the current.
- The cathode material decides which "chemistry school" the cell belongs to: LFP, ternary, LMFP and sodium-ion are all classified by cathode (see [[lfp]], [[ternary]], [[lmfp]], [[sodium-ion]]); the trade-offs are not unfolded in this entry.
- The same four parts can go into three kinds of shell: cylindrical (mainly wound; good standardisation and consistency), prismatic (wound or stacked; high pack-assembly efficiency and the mainstream in China) and pouch (mainly stacked; the aluminium-laminated film is light and the shape is free, but external protection is needed) — form and chemistry are two independent dimensions.
- Boundaries: how pack integration evolves (the module squeezed out, CTP/CTC) belongs to [[pack-integration]], the choice between chemistries to [[lfp]], [[ternary]] and their neighbours, why charge and discharge fade irreversibly to [[battery-degradation]], and management and safety to [[bms]] and [[thermal-runaway]] — this entry answers only "what a cell is".

### 先知道

- Traction Battery（见 [[battery-system]]）
- Three-Electric Energy Flow（见 [[energy-flow]]）
- A "lithium-ion battery" is not the same as a lithium-metal battery: automotive traction batteries are all lithium-ion systems, with lithium travelling back and forth between the two electrodes in ionic form

### 别名

cell、battery cell、single cell、cell unit

### 图解


```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Cross-section view: a prismatic cell in cutaway — the outer can holds cathode sheets (lithium compound on aluminium foil) and anode sheets (graphite on copper foil) stacked alternately with a microporous separator between them, electrolyte shown as dots soaking the interior."><defs><marker id="mk-010-battery-cell-b" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--brand)"/></marker><marker id="mk-010-battery-cell-o" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--orange)"/></marker><marker id="mk-010-battery-cell-g" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--green)"/></marker><marker id="mk-010-battery-cell-t3" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-3)"/></marker><marker id="mk-010-battery-cell-r" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--red)"/></marker><marker id="mk-010-battery-cell-g4" markerWidth="6" markerHeight="6" refX="5.2" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--gray-4)"/></marker><pattern id="hat-010-battery-cell-cathode" width="7" height="7" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--brand)" stroke-width="1"/></pattern><pattern id="hat-010-battery-cell-anode" width="7" height="7" patternTransform="rotate(-45)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--green)" stroke-width="1"/></pattern><pattern id="hat-010-battery-cell-elec" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="1.3" fill="var(--orange)"/></pattern></defs><g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif"><rect x="24" y="38" width="232" height="152" rx="8" fill="url(#hat-010-battery-cell-elec)" stroke="var(--text-3)" stroke-width="2"/><rect x="38" y="58" width="204" height="28" fill="url(#hat-010-battery-cell-cathode)" stroke="var(--brand)" stroke-width="1.2"/><rect x="38" y="88" width="204" height="8" fill="var(--bg)" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/><rect x="38" y="98" width="204" height="28" fill="url(#hat-010-battery-cell-anode)" stroke="var(--green)" stroke-width="1.2"/><rect x="38" y="128" width="204" height="8" fill="var(--bg)" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"/><rect x="38" y="138" width="204" height="28" fill="url(#hat-010-battery-cell-cathode)" stroke="var(--brand)" stroke-width="1.2"/><line x1="268" y1="56" x2="256" y2="56" stroke="var(--text-3)" stroke-width="1"/><line x1="268" y1="112" x2="242" y2="112" stroke="var(--text-3)" stroke-width="1"/><line x1="268" y1="132" x2="242" y2="132" stroke="var(--text-3)" stroke-width="1"/><line x1="268" y1="152" x2="242" y2="152" stroke="var(--text-3)" stroke-width="1"/><line x1="268" y1="180" x2="242" y2="180" stroke="var(--text-3)" stroke-width="1"/><text x="272" y="56" fill="var(--text-2)">Can</text><text x="272" y="112" fill="var(--brand)">Cathode</text><text x="272" y="132" fill="var(--text-2)">Separator</text><text x="272" y="152" fill="var(--green)">Anode</text><text x="272" y="180" fill="var(--orange)">Electrolyte</text></g></svg>
```

### 一句话

Of the three tiers only the cell really generates electricity — the module and the pack only integrate and protect; one chemistry can go into any form, and "cylindrical/prismatic/pouch" and "LFP/ternary" are two independent dimensions that have to be asked about separately.

### 演示注解


Figure note: Cross-section view — a prismatic cell: cathode, separator and anode stacked, wetted by electrolyte.

Schematic: the figure draws only the cell body in section — cathode coated on aluminium foil, anode coated on copper foil, separator between them; the hatching only tells the two electrodes apart and does not stand for the real number of layers. A real cell is a multilayer stack of electrode sheets and separator wound or stacked together, drawn here as three simplified layers; the electrolyte is dotted to suggest soaking between the sheets rather than forming a layer of its own.

Three things the figure leaves out are restored here. First, the hierarchy: the cell is the smallest functional unit and the only place where lithium inserts and leaves; a module puts cells in series and parallel with sensing harness and structural parts, and a pack adds a housing, cooling and the high- and low-voltage interfaces. "The module is being squeezed" refers to the industry trend under the CTP route — cells go straight into the pack and the module layer is dropped, while in traditional assembly the module still exists. Second, three packaging forms: cylindrical is mainly wound, prismatic can be wound or stacked, and pouch is mainly stacked with an aluminium-laminate film; sizes vary widely within one form (the 18650 and the 4680 are both cylindrical). Third, the lithium path while charging: Li⁺ leaves the cathode, crosses the separator through the electrolyte and reaches the anode, while electrons run the other way through the external circuit; discharging reverses it — the rocking-chair mechanism.

Order of magnitude (basis of the article): separator 7–20 μm, copper foil 4.5–8 μm, aluminium foil 10–15 μm; all are tiny against the electrode area, so the figure can only exaggerate their thickness.

### 主线位置

当前: 1

标题: Where this term sits in the "Traction Battery" main line

说明: Click a node to switch; the one marked "current term" is where this term sits

1. Cell & form factor —— what a cell is, and the three package forms
2. Mainstream chemistries —— LFP and ternary
3. New chemistries —— LMFP and sodium-ion
4. Pack integration & structure —— from modules to CTP/CTC
5. Management & safety —— BMS and thermal runaway
6. Life & degradation —— fade mechanisms and warranty terms
7. Voltage & interfaces —— how the battery decides the vehicle's voltage platform

### 正文分点

#### Three tiers, each with one job

A vehicle traction battery physically divides into three layers. At the bottom is the cell: an electrochemical unit sealed in a metal can or an aluminium-laminated film, where the conversion between chemical energy and electrical energy happens and nowhere else — it is the only part of a battery that "generates". The middle tier is the module: a number of cells connected in series and parallel, fitted with voltage and temperature sensing harnesses and structural parts, packed into an intermediate unit that is easy to carry, install and monitor. The outermost tier is the pack: the vehicle-level part with a housing, a cooling circuit and high- and low-voltage interfaces, which keeps mechanical shock, water and crashes away from the cells and is also responsible for fitting into the body.

Each layer is there for its own reason: cells are manufactured and graded individually on the line for the sake of consistency — in a series string one lagging cell drags the whole pack down, the bucket effect; modular assembly makes manufacturing, transport and after-sales replacement easier; and the pack's overall protection serves safety and vehicle assembly. The middle module tier, though, is being squeezed: CATL disclosed its CTP (Cell to Pack) technology at the Frankfurt Motor Show in September 2019 and that same month put the world's first module-less battery pack into production, with an official figure of 15%–20% higher volume utilisation and 40% fewer parts; BYD launched its Blade Battery in March 2020, with long thin cells forming the pack directly. The space and cost saved by dropping the module is the shared logic of this round of structural innovation — how that step is taken is unfolded in [[pack-integration]].

#### The four parts inside a cell: a lithium-ion rocking chair

Take a cell apart and the core is four parts. The cathode is a lithium-containing compound (LFP, ternary and so on) coated on an aluminium-foil current collector; the anode is mainly graphite coated on a copper-foil current collector; the electrolyte is an organic solvent with a lithium salt dissolved in it, carrying lithium ions between the two electrodes; the separator is a microporous plastic film sandwiched between cathode and anode — Xiamen University's School of Energy Research puts it precisely: it "lets lithium ions through, but is an insulator for electrons".

The working principle is picturesquely called a "rocking chair": on charging, lithium ions leave the cathode material, cross the electrolyte and the separator and intercalate between the graphite layers of the anode, while electrons are blocked by the separator and can only travel round the external circuit to meet them; on discharging the whole process reverses — the lithium ions rock back to the cathode and the electrons do work as they flow through the car's loads. The lithium ions shuttle back and forth between the two electrodes without being consumed, which is why a battery can be charged and discharged again and again; once those trips are not 100% reversible, capacity begins to fade — the fade mechanisms are unfolded in [[battery-degradation]].

#### Three package forms: cylindrical, prismatic, pouch

The same four parts can go into three kinds of shell. A cylindrical cell rolls the long strip of "cathode—separator—anode" into a coil (the winding process) and inserts it into a metal tube; the 18650, the 21700 and the 4680 that Tesla launched in 2020 (46 mm in diameter, 80 mm tall) all belong to this family — winding is a continuous process, fast and consistent, and that is the cylindrical form's greatest asset: on the basis of Securities Times reporting, Tesla's Fremont plant had made 1 million 4680 cells by January 2022 and fitted them first to the Model Y from the first quarter of that year. A prismatic cell puts the electrode core into a rigid aluminium shell and can be wound or stacked, and it is the absolute mainstream of the Chinese market today: GGII (Gaogong Industry Research) statistics on the compulsory traffic insurance basis put China's traction battery installations in 2025 at about 717.4 GWh (1 GWh = 1 million kWh), of which prismatic was about 698.0 GWh (about 97%), cylindrical about 15.2 GWh (about 2%) and pouch about 4.2 GWh (about 0.6%) — year on year the three forms grew 36% and 40% and fell 34% respectively. A pouch cell replaces the hard shell with an aluminium-laminated film and mainly uses stacking; it has the highest theoretical gravimetric energy density and the freest shape, and the high-nickel ternary pouch cells from SK On that go into models such as the Hyundai IONIQ 5 and the Kia EV6 are of this kind (2023 reporting basis); the price is that the film offers weak mechanical protection, so the pack must be held together by external structural parts.

None of the three is simply more advanced than the others: cylindrical wins on standardisation and consistency, prismatic on large capacity and pack-assembly efficiency, pouch on lightness and freedom of shape — which one is chosen is the result of an OEM weighing space, cost and supply chain, not a ranking of technical merit.

#### Form is the shell, chemistry is the core

The easiest mistake to make when reading battery news is to mix "shape" and "chemistry" into one dimension and compare them. The 4680 and the Blade Battery describe the package form (a large cylinder, a long thin rectangular cell), while LFP and ternary describe the chemistry set by the cathode material — the two dimensions are independent: a cylinder can hold ternary or LFP, and the Blade Battery is a long, thinned prismatic LFP cell. "Blade" itself does not change the chemistry; it raises the pack's space utilisation by making cells longer and thinner — CATL's CTP and BYD's Blade arrive at the same place by different roads, and both are structural rather than chemical innovation; to judge a battery, form and chemistry have to be asked about separately.

To make this entry's boundary clear: what is covered here is the cell itself — its tiers, its four parts and its forms. The trade-offs between the cathode-material schools belong to [[lfp]], [[ternary]], [[lmfp]] and [[sodium-ion]], the evolution of pack integration to [[pack-integration]], and management and safety to [[bms]] and [[thermal-runaway]].

#### The dimension chain, and reading plating out of failure criteria

First learn to read the model number. A cylindrical cell's model number is itself a dimension chain: the first two digits are the diameter in mm and the last two the height in mm — the 18650 is 18 mm in diameter and 65.0 mm tall, the 21700 is 21 mm in diameter and 70.0 mm tall, and the 4680 follows the same habit at 46 mm in diameter and 80 mm tall (Tesla's 2020 launch basis). The model number describes the shell only, not the chemistry: one model number can hold LFP or ternary.

Inside the shell the dimensions are in micrometres: separator base film is commonly 7–20 μm, copper foil 4.5–8 μm, aluminium foil 10–15 μm, and the cathode and anode coatings are on the order of tens of micrometres per side (industry technical-data basis; the range differs widely between power-type and energy-type designs). The trade-off along this dimension chain is blunt: thinner separator and thinner foils mean lower internal resistance and higher energy density, at the price of mechanical strength and puncture margin, so the risk of an internal short goes up — which is why a thin separator must be coated and thin foils must come with better electrode alignment and burr control. That is also why cell design is not "the thinner the better" but "thin down to the edge of process capability and safety margin".

Once the dimensions are fixed, failures get criteria too. The most typical failure at cell level is lithium plating: under low-temperature high-rate charging, lithium ions cannot intercalate into the graphite layers in time and deposit as metallic lithium on the anode surface. The symptom is a sudden capacity drop under the same duty, rising internal resistance, and the end-of-charge voltage reaching its limit early. The criterion has two levels: in the laboratory a three-electrode or reference-electrode measurement of the anode potential falling below 0 V versus Li/Li+ identifies plating; on site, without a reference electrode, it is confirmed by an extra peak in dV/dQ on the charging curve under the same duty plus an abnormal drop in open-circuit voltage after a full charge and rest, together with greyish-white lithium deposits on the anode seen on teardown. Treatment is to lower the charge rate first, raise the pre-charge warm-up temperature and reduce the charge cut-off voltage, then go back and check the anode margin (the N/P ratio) and electrode compaction. Left alone, lithium dendrites pierce the separator and turn into an internal short and thermal runaway (see [[thermal-runaway]]).

How a cell's electrical performance and cycle life are tested and judged is set out in the standards: single-cell capacity, rate discharge, low-temperature discharge and charge retention follow GB/T 31486-2015 (electrical performance requirements and test methods for traction batteries), and cycle life follows the test and judgement basis of GB/T 31484-2015 (cycle-life requirements and test methods) — for clause detail follow the standard text.

### 使用场景

**什么时候用**

- When you read battery news, first work out which tier it is talking about — capacity figures usually mean cells, safety incidents usually mean packs, and reading them mixed together leads to wrong conclusions

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>"Battery capacity XX GWh"</span><span class="mk-tag blue">first ask: cell or pack</span></div><div class="mk-row between"><span>"The battery pack caught fire"</span><span class="mk-tag orange">first ask: which tier failed</span></div></div>
```

- When comparing terms such as 4680, Blade, LFP and ternary, first sort out whether they mean form or chemistry, and then judge whether they can be compared at all

```html
<div class="mk" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>4680 · Blade</span><span class="mk-tag blue">form</span></div><div class="mk-row between"><span>LFP · ternary</span><span class="mk-tag orange">chemistry</span></div></div>
```

**什么时候不用**

- Don't infer the chemistry from the package form — the form does not lock in the cathode material, and the same form can hold different schools

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span>Cylindrical = always ternary</span><span class="mk-tag red">form does not fix chemistry</span></div><div class="mk-row between"><span class="mk-tag gray">Correct reading</span><span class="mk-tag gray">first ask what the cathode is</span></div></div>
```

- Don't take cell parameters as pack parameters directly — pack assembly discounts them, and the performance of the whole pack depends on pack-assembly efficiency and structural parts

```html
<div class="mk bad" style="flex-direction:column;align-items:stretch"><div class="mk-row between"><span class="mk-tag red">cell energy density = pack density</span><span>assembly sits in between</span></div><div class="mk-row between"><span class="mk-tag gray">The pack also depends on</span><span class="mk-tag gray">assembly efficiency · structural parts</span></div></div>
```

### 容易混淆

- vs **Battery pack**：a cell is the sealed smallest generating unit, while a pack is the vehicle-level part with a housing, cooling and high- and low-voltage interfaces. When the news says "the battery pack caught fire" it means the outermost tier had a problem — that is not the same as the cell itself failing; it may also be a fault in pack assembly, cooling or the connections.
- vs **Module**：a module is the intermediate integration tier between the cell and the pack, mainly responsible for sensing, handling and structural support — it is not a tier that has to exist: under the CTP route cells go straight into the pack and the module is simplified or even dropped.
- vs **Chemistry system**：LFP and ternary describe the chemistry school set by the cathode material (see [[lfp]], [[ternary]]); cylindrical, prismatic and pouch describe the shell form. Form does not lock in chemistry — the same form can hold different cathodes, and judging a battery means asking the two dimensions separately.

### 选择题

One car advertises that it "carries a 4680 battery" and another advertises that it "carries a Blade Battery". Which of the following statements is correct?

- A. The 4680 and the Blade Battery are two chemistries, and the 4680 must have a higher energy density than the Blade Battery
- B. The cell, the module and the pack all convert chemical energy into electrical energy, so the more tiers there are the more energy there is
- C. The 4680 and the Blade Battery describe package forms (a large cylinder, a long thin rectangular cell), while LFP and ternary are the chemistry systems — form is the shell and chemistry is the core, and the two dimensions must be judged separately

答案: C

解析: The conversion of chemical energy into electrical energy happens only inside the cell; the module and the pack are integration tiers that handle structure and protection and generate no electricity. 4680 means a large cylindrical form 46 mm in diameter and 80 mm tall (launched by Tesla in 2020 and fitted to vehicles in volume from 2022), and the Blade Battery is a long, thinned prismatic LFP cell; LFP and ternary, by contrast, divide chemistries by cathode material. Form and chemistry are independent of each other, so any conclusion about energy density or advancement drawn from form alone will be wrong.

### 告诉 AI

When explaining the cell, distinguish the three tiers: the cell is the smallest functional unit in which chemical energy is converted directly into electrical energy, the module and the pack are integration tiers, and the conversion happens only inside the cell; set out the four internal parts (cathode, anode, electrolyte, separator) and the "rocking-chair" principle of charging and discharging, stressing that the separator lets only lithium ions through and that electrons can only take the external circuit; treat the package form (cylindrical/prismatic/pouch) and the chemistry (LFP/ternary and so on) as two independent dimensions and do not lump them together. When citing data such as the share of each package form, give the statistical basis and the date (for example GGII on the compulsory traffic insurance basis, China's 2025 installations: prismatic about 97%); cite company products only as examples, without judging which technology route wins and without investment advice; where no authoritative source can be found, write "not disclosed" rather than filling the gap with an industry average.

### 接下来学什么

- [[lfp]] —— next stop: the first of the mainstream chemistries, LFP
- [[pack-integration]] —— further reading: how cells are built up into a pack

### 来源

- GGII, "A brief analysis of China's traction battery installations in 2025" (republished by BJX Power News, 2026-01-29; China's 2025 installations of about 717.4 GWh, of which prismatic about 698.0 GWh, cylindrical about 15.2 GWh and pouch about 4.2 GWh, on the compulsory traffic insurance basis)：https://m.bjx.com.cn/mnews/20260129/1481819.shtml
- Xiamen University School of Energy Research, "An in-depth reading of the lithium-ion battery" (2019-04-28; the four parts of cathode, anode, electrolyte and separator, the separator that "lets lithium ions through, but is an insulator for electrons", and the principle that on charging lithium leaves the cathode and intercalates into the anode)：https://energy.xmu.edu.cn/info/1013/1452.htm
- Science & Technology Review, "Thermal runaway of lithium-ion batteries and its prevention" (republished by a Toutiao account; the name "rocking-chair battery" and the principle that on charging and discharging lithium ions cross the separator through the electrolyte while electrons take the external circuit)：http://m.toutiao.com/group/7390682614724411956/
- CATL official site, "The CTP battery pack's global debut lands on the BAIC BJEV EU5" (2019-09-28; "conventional batteries are assembled from cell to module to pack", CTP removing the module assembly step, 15%–20% higher volume utilisation and 40% fewer parts)：https://www.catl.com/news/4051.html
- People's Daily Online, "BYD launches the Blade Battery, removing the safety pain point of new energy vehicles" (2020-03-29; the Blade Battery launched and rolling off the line, with long thin cells skipping the module to form the pack directly)：http://auto.people.com.cn/n1/2020/0329/c1005-31652673.html
- Tianfeng Securities, "A discussion of the technology and route of the integrated cutting-and-stacking machine" (2022-07-10; pouch cells mostly use stacking, cylindrical cells mostly use winding, and prismatic cells mainly use winding but can also be stacked)：https://pdf.dfcfw.com/pdf/H3_AP202207111576044526_1.pdf?1657546773000.pdf
- Sichuan Changhong New Energy, "A full comparison of the three lithium battery package forms: a selection guide to cylindrical, prismatic and pouch" (2026-09-03; the trade-off comparison of cylindrical standardisation and consistency, prismatic large capacity and system integration, and pouch light weight and freedom of shape)：https://www.changhongnewenergy.com/new_detail/441.html
- Securities Times, "Silicon-based anodes near industrialisation as 4680 cells blow warm air into the market" (2022-03-17; Tesla's Fremont plant had made 1 million 4680 cells by January 2022, first used in the Model Y in the first quarter of 2022)：http://epaper.stcn.com/paper/zqsb/page/1/2022-03/17/A005/20220317A005_pdf.pdf
- China Times, "The SK New Energy plant fire may have been caused by a leaking heat-transfer oil pipe" (2023-12-12; SK On's main line is high-nickel ternary pouch cells, supplied to the Hyundai IONIQ 5, the Kia EV6, the Mercedes EQA/EQB, the Ford F-150 Lightning and others)：https://m.chinatimes.net.cn/article/132707.html
- GB/T 31486-2015《电动汽车用动力蓄电池电性能要求及试验方法》(test basis for single-cell room-temperature discharge capacity, rate discharge, low-temperature discharge and charge retention; quoted here for its test scope, with clause detail following the standard text)
- GB/T 31484-2015《电动汽车用动力蓄电池循环寿命要求及试验方法》(test and judgement basis for cycle life; quoted here for the "faded to 80% of the initial capacity" judgement idea, with clause detail following the standard text)
