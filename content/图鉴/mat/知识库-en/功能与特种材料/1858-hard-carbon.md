## 1858. Hard Carbon Anode

- id: `hard-carbon`
- 主题: `t7`

### 是什么
Hard carbon anode is a non-graphitizable disordered carbon material - "spacious apartments for sodium ions": graphite crystallites inside are stacked in a jumbled way, with interlayer spacing larger than graphite (0.37–0.40 nm vs 0.335 nm), so sodium ions can move in and out - the mainstay anode of sodium-ion batteries. It belongs to the same carbon family as graphite but takes a different road: graphite relies on a complete layered structure for orderly intercalation, hard carbon relies on micropores, defects and short-range layer fragments in a disordered structure to slot sodium in wherever there is room. "Hard" means that after carbonization it resists graphitization even when heated to high temperature - a crosslinked structure locks the layer fragments and they cannot turn into regular graphite. The common delivery form is black powder, with particle size, specific surface and first-cycle efficiency graded by grade number; precursors are mostly biomass (coconut shell, bamboo, fruit shell), resin or pitch.

### 别名
Amorphous carbon anode, sodium-ion hard carbon, Hard Carbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Hard carbon anode: disordered carbon with interlayer spacing larger than graphite, able to store sodium ions"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Hard carbon anode: sodium's spacious apartment</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Disordered carbon · 0.37+ nm spacing fits Na</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Graphite spacing too tight for Na - use hard carbon</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Mainstay anode of sodium-ion batteries</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Common industry practice (as of 2026-10)</text></svg>
```

### 一句话
Interlayer spacing larger than graphite (0.37–0.40 nm vs 0.335 nm), the mainstay anode of sodium-ion batteries.

### 演示注解
Figure note: disordered carbon · 0.37+ nm spacing is enough for sodium.

### 正文分点
#### The sodium-storage mechanism of the "disordered structure"
Hard carbon stores sodium by three mechanisms stacked together: interlayer insertion, where sodium ions enter short-range-ordered graphite interlayers; micropore filling, where sodium ions or atoms enter nanoscale holes, corresponding to the low-potential plateau; and surface and defect adsorption, corresponding to the high-potential slope region. The proportions of the three vary with precursor and pyrolysis temperature and directly set capacity and first-cycle efficiency. So the capacity of hard carbon is not a fixed number but a formulation curve: plateau capacity comes from the pore structure, slope capacity from defects and specific surface. In the industry 250–350 mAh/g is the common range for commercial hard carbon (original card values), and reports at the 400 mAh/g level also exist, but first-cycle efficiency and rate usually pay the price. Selection cannot look at capacity alone; first-cycle efficiency, compaction and cycling must be asked at the same time.

#### Choice of precursor and pyrolysis temperature
The precursor sets the micropore skeleton and the pyrolysis temperature sets how far the burn goes; together they fix performance. Biomass precursors (coconut shell, bamboo, fruit shell) are widely available and low cost, and their naturally porous structure saves the pore-making step - the mainstream of commercial hard carbon; phenolic resin is high-purity and structurally controllable, suited to high-first-efficiency grades; pitch is cheap but graphitizes easily and leans to the soft-carbon route, so making hard carbon from it needs crosslinking treatment. On pyrolysis temperature, about 1000–1400°C is the common window: lower temperature leaves more defects and micropores, giving high capacity but low first-cycle efficiency and poor rate; higher temperature orders the structure, raising first-cycle efficiency but dropping capacity. Engineering practice finds the balance point on the capacity/first-efficiency/rate triangle, then blends to combine the strengths of different grades.

#### The anode boundary between sodium and lithium batteries
The anode boundary between sodium and lithium batteries comes down to two things: ion size and cost. The sodium ion radius is 0.102 nm and the lithium ion 0.076 nm; sodium is bigger, and graphite's 0.335 nm interlayer spacing cannot squeeze it in, so graphite is essentially unusable in sodium batteries; hard carbon's interlayer spacing above 0.37 nm plus micropores just accommodates sodium, making it the default answer for the sodium anode. The other line is cost: lithium-battery graphite is a mature commodity at low price, while hard carbon is still climbing the industrialization curve, with cost still 2–3 times that of graphite (original card values), and scale-up is the main path to lower cost. Hard carbon is not unusable on the lithium side either - its low-potential plateau and fast-charge behavior suit high-power anodes or blend components, but specific capacity and first-cycle efficiency fall short of graphite, so graphite remains mainstream. The two are not substitutes; each belongs to its own system.

#### First-cycle efficiency and compaction
The easiest thing to overlook in hard carbon selection is first-cycle efficiency. First-cycle efficiency is first reversible capacity divided by first charge capacity; hard carbon commonly sits at 80%–88% (original card values), meaning part of the sodium in the first charge is irreversibly consumed on surface functional groups and defects. Low first-cycle efficiency directly eats full-cell energy density - the cathode's sodium is limited, and every point the anode loses forces extra margin in cell matching. Remedies include lowering specific surface, reducing surface functional groups, pre-sodiation and the like, at the price of process complexity and cost. Compaction density is equally critical: hard carbon's true density is low (on the 1.5 g/cm³ order), compaction cannot be pushed high and electrode sheet thickness is limited; pushing high compaction easily crushes particles and blocks pores. Selection looks at four numbers together: capacity, first-cycle efficiency, compaction and rate.

### 使用场景
**什么时候用**

- Mainstay anode of sodium-ion batteries
- High-power anode of lithium-ion batteries (doped)
- Sodium batteries for energy storage and low-speed electric vehicles
- Sodium battery solutions for large-scale storage stations - resources not constrained by lithium, hard carbon is the default anode choice
- Blend component for fast-charge lithium anodes - the low-potential plateau can share peak current

**什么时候不用**

- Specific capacity on the low side (250–350 mAh/g vs graphite 372)
- Low first-cycle coulombic efficiency (80%–88%)
- Cells chasing extreme volumetric energy density - hard carbon's true density and compaction density are both low
- Lithium anodes needing a mature commodity supply chain and lowest material cost - graphite remains first choice

### 容易混淆
- vs **graphite-anode**：Graphite anodes "0.335 nm interlayer spacing only fits lithium", hard carbon "0.37+ nm fits sodium" - the anode boundary of sodium and lithium batteries.
- vs **si-c-anode**：Silicon-carbon "stores lithium by alloying (high specific capacity)", hard carbon "stores sodium by insertion (low-potential plateau)" - different mechanisms.
- vs **soft-carbon**：Soft and hard carbon are both disordered carbon, divided by "whether they can graphitize" - soft carbon (pitch, coke precursors) converts to graphite at high temperature, with low cost and high first-cycle efficiency but lower capacity; hard carbon's crosslinked structure is locked and hard to graphitize, with high capacity but first-cycle efficiency and compaction as weak points; the two are often blended in sodium anodes.

### 选择题
Why can hard carbon store sodium while graphite cannot?
- A. Graphite burns when storing sodium, hard carbon is non-flammable
- B. Hard carbon pores physically encapsulate sodium ions into metallic sodium
- C. Graphite's 0.335 nm interlayer spacing cannot squeeze sodium ions in; hard carbon's disordered structure has larger spacing so they "fit"
- D. Hard carbon contains dopant elements that alloy with sodium

答案: C

解析: Graphite interlayer spacing 0.335 nm < sodium ion radius (0.102 nm vs lithium 0.076 nm) - sodium ions cannot squeeze between graphite layers; hard carbon's disordered structure gives 0.37+ nm spacing - sodium ions fit.

### 接下来学什么
- [[graphite-anode]] —— the graphite anode contrast
- [[si-c-anode]] —— the silicon-carbon anode extension

### 来源
- Common industry practice (as of 2026-10)
