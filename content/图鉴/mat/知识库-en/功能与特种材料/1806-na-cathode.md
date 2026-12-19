## 1806. Sodium-ion Battery Cathode

- id: `na-cathode`
- 主题: `t7`

### 是什么
The sodium-ion battery cathode is a cathode material that reversibly intercalates and deintercalates sodium ions——layered oxides, polyanions and Prussian blue analogs, three big families, the core of the resource-rich route. Its logic is isomorphic to the lithium-ion cathode: transition-metal redox supplies capacity and sodium ions move in and out of the structure; but the sodium ion radius is larger than lithium, so the structures that can host it and allow reversible deintercalation form a family of their own. The three families differ plainly: layered oxides have high capacity and a process shared with NCM; polyanions are structurally stable with long cycling but lower energy; Prussian blue analogs are cheap and easy to synthesize, and crystal water and first-cycle efficiency are the hurdles to pass. Upstream there is also hard-carbon anode matching, aluminum foil current collectors and electrolyte adaptation, which together decide pack-level behavior.

### 别名
Na cathode, layered sodium oxide, Prussian blue analog

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Sodium-ion battery cathode: Na⁺ is larger than Li⁺ and needs looser intercalation channels; layered oxide carries energy, polyanion carries life, Prussian blue carries cost; sodium is a thousandfold more abundant than lithium, and aluminum foil instead of copper cuts cost further"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Na cathode: fatter ions, cheaper resources</text><rect x="14" y="34" width="170" height="104" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="99" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Intercalation: size gap</text><text x="46" y="80" text-anchor="middle" font-size="12" fill="var(--text-3)">Li⁺</text><rect x="84" y="64" width="78" height="6" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="84" y="84" width="78" height="6" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="123" cy="77" r="4" fill="var(--text-3)"/><text x="46" y="115" text-anchor="middle" font-size="12" fill="var(--brand)">Na⁺</text><rect x="84" y="96" width="78" height="6" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><rect x="84" y="122" width="78" height="6" rx="2" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="123" cy="112" r="7.5" fill="var(--brand)"/><rect x="196" y="34" width="190" height="30" rx="6" fill="var(--brand)" stroke="var(--brand)" stroke-width="1"/><text x="282.4" y="53" text-anchor="middle" font-size="13" font-weight="700" fill="var(--on-brand)">Layered oxide: energy</text><rect x="196" y="71" width="190" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="288.9" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Polyanion: long life</text><rect x="196" y="108" width="190" height="30" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="275.9" y="127" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Prussian blue: low cost</text><rect x="14" y="148" width="372" height="34" rx="6" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="200" y="162" text-anchor="middle" font-size="12" fill="var(--text-2)">Sodium far more abundant; Al foil saves more</text><text x="200" y="177" text-anchor="middle" font-size="12" fill="var(--text-3)">Energy 20%–30% lower: enough energy, cheap price</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Complements Li-ion: new recipe, same line</text></svg>
```

### 一句话
The three families of the sodium cathode each have a character——layered oxide for energy, polyanion for life, Prussian blue for cost; sodium is a thousandfold more abundant than lithium and aluminum foil replaces copper foil, fighting storage and small traction with enough energy at a cheap price.

### 演示注解
Figure note: the left box compares the size of the two ions——the large circle in brand color is the fatter Na⁺ and needs a looser channel; the three rows on the right are the family division of labor, and the long bar below does the resource math.

### 正文分点
#### The three families and their characters
Layered oxides (O3/P2 phases) have high capacity and a process shared with NCM——the energy carrier; polyanions (sodium iron phosphate pyrophosphate / sodium vanadium fluorophosphate) are structurally stable for long cycling——the life carrier; Prussian blue analogs are cheap and easy to synthesize but their crystal-water problem remains——the cost vanguard; no single route takes all three. The difference lies in structure and channels: sodium ions in layered oxides run in two-dimensional channels between layers, with high capacity but easy water uptake; in polyanions they migrate along one-dimensional/three-dimensional channels of a three-dimensional framework, stable but with low electronic conductivity, requiring carbon coating; Prussian blue is an open three-dimensional framework, cheap raw materials, aqueous synthesis, and the drawback is that crystal water and vacancy defects hurt first-cycle efficiency.

#### The resource math of cheaper sodium
Sodium's crustal abundance is a thousandfold that of lithium and evenly distributed——aluminum foil replacing copper foil (sodium does not alloy with aluminum) saves another sum; theoretical energy density is 20%–30% lower than lithium-ion, but enough energy at a cheap price hits exactly the storage and A00-class vehicle demand. The resource math has two layers: at the mine end, sodium comes from salt and soda ash with small price swings; at the manufacturing end, the cathode uses no nickel or cobalt (or only a little) and the current collector is aluminum instead of copper, so the bill of materials is cheaper overall. But sodium-ion is not cheap in everything: hard-carbon anodes cost more, and lower energy density means more cells in the same pack. Being cheap is relative; only the pack counts.

#### A shared supply chain is the accelerator
The layered-oxide process is highly compatible with NCM lines——a battery plant changes the recipe, not the line; sodium-ion and lithium-ion are complementary, not a replacement: when lithium prices are low sodium-ion penetrates slowly, when lithium prices are high or storage booms the sodium-ion window opens. Compatibility lands on the process steps: mixing, coating, rolling, slitting and formation can all be reused; what changes is the recipe and the process window (the sodium cathode is more moisture-sensitive and the drying curve must be retuned). This shared supply chain makes industrialization speed depend not on new lines but on material maturity and order volume; the rhythm is therefore strongly tied to the lithium price cycle——the lithium price is the sodium-ion barometer.

#### Four metrics for choosing a type
Choosing a sodium cathode starts with four things: gram capacity, first-cycle efficiency, capacity retention and rate/low-temperature performance. In gram capacity, layered oxides are highest, Prussian blue analogs in the middle, polyanions lower; first-cycle efficiency directly decides how much a full cell can deliver and must be counted together with the hard-carbon anode; cycling looks at cycles × retention; rate and low temperature look at small traction and cold-region markets. Each family has a weak spot: layered oxides fear water uptake and gas generation, polyanions have low electronic conductivity, Prussian blue crystal water is hard to remove. Do not compare only one parameter table——line maturity, batch consistency and incoming-material price also enter the decision. Storage looks at cycling, small traction looks at low temperature; fix the scenario before the chemistry.

### 使用场景
**什么时候用**

- Grid storage and commercial & industrial storage——cycle life and cost first
- A00 mini cars, two-wheeler starter batteries——cost-sensitive, weight-tolerant
- Storage and low-speed vehicles in extremely cold regions——some systems keep low-temperature capacity better than LFP

**什么时候不用**

- Long-range premium passenger cars——the energy density gap remains
- Scenarios with extreme low-temperature requirements (some sodium systems are actually better in the cold; evaluate by system)
- High-end passenger cars and consumer electronics chasing high energy density——the energy gap is hard to close in the short term

### 容易混淆
- vs **lfp**：the contest of two generations of safe cathode——LFP has a mature process and tens of thousands of cycles (slightly higher energy density), sodium-ion has a lower cost ceiling, better low temperature and unconstrained resources; the storage market is their frontal battlefield.
- vs **ncm-ternary**：a mirror image of opposite resource routes——NCM takes high nickel and scarcity to stack energy, sodium-ion takes abundance and cheapness to hold cost; one pushes up range, the other pushes down price.
- vs **lead-acid battery**：the direct rival on the low-cost track——lead-acid is cheap and mature with good high-current output, but short cycling and lead carries environmental pressure; sodium-ion cycles and energy are better, and its cost target ties lead-acid. Two-wheelers and start-stop are where sodium-ion looks most like lead-acid.

### 选择题
A sodium-ion battery anode current collector can use aluminum foil (lithium-ion must use copper). What is the materials-science reason?
- A. Lithium alloys with aluminum (forming Li-Al alloy) and destroys the electrode, while sodium does not alloy with aluminum——so both electrodes of a sodium battery can use cheap aluminum foil, a double gain in cost and internal resistance
- B. Aluminum is simply cheaper
- C. Copper fails in sodium batteries
- D. Aluminum conducts better

答案: A

解析: The life-or-death line in choosing a current collector is whether it will alloy with the alkali metal——lithium eats aluminum, so copper foil became the standard for lithium-ion anodes (twice the price of aluminum); sodium coexists peacefully with aluminum, and this one chemical property rewrote the cost structure, an invisible contributor to sodium-ion cost reduction.

### 接下来学什么
- [[lfp]] —— the direct rival in storage cathodes
- [[ncm-ternary]] —— the mirror boundary of resource routes

### 来源
- The three families of the sodium-ion battery cathode are common industry knowledge (as of 2026-10)
