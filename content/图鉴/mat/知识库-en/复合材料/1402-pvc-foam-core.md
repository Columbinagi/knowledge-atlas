## 1402. PVC Foam Core

- id: `pvc-foam-core`
- 主题: `t5`
- 分类: `c21`

### 是什么
PVC foam core is a closed-cell core foamed from polyvinyl chloride — the most mature and most cost-effective `skeleton` in marine and wind sandwich structures. A sandwich panel consists of two thin faces sandwiching a thick core; the faces take tension and compression, the core props them apart and resists shear; PVC foam has uniform closed cells, its compressive strength and stiffness rank near the front among common foams, and it resists oil, seawater and mold. It is supplied graded by density, commonly from tens to hundreds of kilograms per cubic meter — denser is stronger and heavier, so density and strength must be read together; it also withstands vacuum infusion, RTM and other molding processes. Two molecular structures, crosslinked and linear, decide the trade-off of process temperature and toughness.

### 别名
PVC structural foam, crosslinked PVC foam, Divinycell type

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="PVC foam core schematic: crosslinked PVC closed-cell foam — density 40-400 kg/m³, high compressive strength 0.5-12 MPa, good chemical resistance; marine decks, hulls, wind blades, RTM molds; the crosslinked version resists 80 C for co-cure processes; differs from PET foam in temperature resistance and recycling"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">PVC foam core: the value core</text><rect x="60" y="40" width="280" height="50" rx="4" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="100" cy="65" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="150" cy="58" r="6" fill="var(--brand)" opacity="0.6"/><circle cx="200" cy="68" r="5" fill="var(--brand)" opacity="0.6"/><circle cx="250" cy="60" r="6" fill="var(--brand)" opacity="0.6"/><circle cx="300" cy="65" r="5" fill="var(--brand)" opacity="0.6"/><text x="200" y="110" text-anchor="middle" font-size="12" fill="var(--text-3)">Closed cell · 40–400 kg/m³ · 0.5–12 MPa</text><rect x="18" y="128" width="164" height="50" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="100" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Wide spectrum</text><text x="100" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Ultralight to structural</text><rect x="218" y="128" width="164" height="50" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="300" y="148" text-anchor="middle" font-size="12" fill="var(--text-2)">Chem resistant</text><text x="300" y="166" text-anchor="middle" font-size="12" fill="var(--text-3)">Oil, seawater, mold</text><rect x="14" y="188" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="203" text-anchor="middle" font-size="12" fill="var(--on-brand)">Hulls · decks · blades · RTM molds</text></svg>
```

### 一句话
Crosslinked PVC closed-cell foam: wide density spectrum (40–400), compression 0.5–12 MPa — the cost-effective skeleton of marine and wind sandwich.

### 演示注解
Figure note: the closed-cell foam structure (blue dots are bubbles); the two boxes below state the density spectrum and chemical resistance advantages.

### 正文分点
#### Design Freedom of the `Wide Density Spectrum`
The same family of PVC foam is supplied graded by density, covering about 40–400 kg/m³: the low end is ultralight, serving buoyancy filler, insulation and shape filling; the middle band is general sandwich; the high end reaches structural grade, where compressive strength climbs to the 10 MPa level and serves shear webs and high-stress zones.

The designer first calculates load and stiffness requirements, then back-figures which density grade to use, and need not switch the whole core to an expensive material for a local high stress; on one hull sandwich panel the density of the deck, the topsides and the bulkheads can all differ. This is `one product family covering one ship` — the same foaming process and the same processing means, only the density changes.

#### Chemical Resistance as a Chassis Property
Ship sandwich panels soak in seawater for years and also meet oil stains and cleaners, so the medium resistance of the core is a chassis, not a bonus. Crosslinked PVC closed-cell foam resists seawater, oil and mold, and the closed cells keep water absorption extremely low — once water seeps into open cells along a cut face, the sandwich gains weight and drops a strength grade.

Whether to choose crosslinked or linear molecular structure is a trade-off between `toughness` and `resistance`: the linear type is tougher and impact resistant but slightly weaker in chemical and temperature resistance; the crosslinked type is higher in compressive strength and temperature resistance, at the cost of being more brittle and not recyclable. Another detail is the closed-cell rate: foam with a high closed-cell rate cuts smooth and resin hardly penetrates; batches with more open cells must be edge-sealed before layup, or local resin uptake puts the weight over budget.

#### Boundary of Crosslinked and Linear
Crosslinked (X-Link) and linear are two molecular routes of the same foam class, and the process meaning is direct: the crosslinked network resists about 80°C and can enter vacuum infusion and RTM processes whose resin exotherm peak is 75–85°C; the linear type resists about 65°C and softens and collapses as soon as the exotherm peak arrives, so it can only stay in low-temperature cure systems.

Choose the type by process temperature and exotherm first, then by whether recyclability is needed (crosslinking is irreversible, edge trim and retired parts cannot go back to the oven) — three lines cross, the crosslinked version is the mainstream of hull main structures, and the linear version is more often seen in positions demanding high impact, trading toughness for a little temperature resistance. The selection table usually lists both compressive strength and temperature resistance, and both numbers must match the process and the service condition; missing one may mean rework.

#### `Cell Structure` and Resin Uptake
The foam core must be machined into blocks before layup, and the cut face opens the cells, which suck resin in like a sponge. The consequence of open-cell resin uptake is direct: local weight gain (resin density is far above foam), and the face-core interface also shows resin-starved or dry patches, so bond strength falls.

Engineering practice is, first, to choose foam with a high closed-cell rate and a dense cut face; second, to edge-seal or scrape a thin glue layer right after cutting; third, to estimate the resin uptake by area into the weight budget. Cell size uniformity also affects processing: foam with large uniform cells cuts flat, while fine mixed cells fuzz at the cut and take up more resin.

### 使用场景
**什么时候用**
- Ship hull and deck sandwich
- Wind blade shear webs, RTM molds
- Buoyancy blocks and deep-sea buoyancy — closed cell, low water absorption, density down to the 40 grade
- Light sandwich for rail transit and coach floors — flame retardancy and cost balance

**什么时候不用**
- Recyclability needed — PET foam
- High-temperature co-curing (>80°C) — PMI foam
- Thermoformed curved surfaces or oven recycling — thermoplastic PET/PP foam is more suitable

### 容易混淆
- vs **pet-foam-core**：temperature resistance and recycling — PVC resists 80°C and is not recyclable, PET is recyclable and its resistance is higher (about 100°C long term); `process maturity` against `green recycling`.
- vs **balsa-core**：man-made and natural — balsa is natural and anisotropic with good shear, PVC is uniform and isotropic; the `natural` and `controllable` trade-off.
- vs **honeycomb**：the two routes of core, `cells` and `grid` — honeycomb is regular hexagonal cells made of aluminum foil or aramid paper (higher specific strength, but the grid is directional and the faces bond only to the cell wall tops), foam is random closed cells (isotropic, easy interface bonding, slightly lower compression); high pressure differential and ultra-high specific strength go to honeycomb, complex curved surfaces and impact resistance to foam.

### 选择题
Ship sandwich panel cores choose PVC foam rather than PET foam: what is the core process consideration?
- A. PVC is cheaper
- B. In the hull vacuum infusion process the resin exotherm peaks at 75–85°C — crosslinked PVC resists 80°C and can take it, and it is high in compressive strength and resists seawater and oil; `process window and service condition fit` is the first constraint of core selection
- C. PVC is greener
- D. PET is lighter

答案: B

解析: The resin exotherm of vacuum infusion is a `hidden high-temperature test` — a core short of temperature resistance deforms and fails during the process; this is the classic case where `process fit` outweighs `theoretical performance`.

### 接下来学什么
- [[pet-foam-core]] —— recyclable contrast
- [[pmi-foam-core]] —— aerospace high-temperature contrast
- [[foam-sandwich]] —— sandwich principle

### 来源
- Industry general convention (as of 2026-10)
