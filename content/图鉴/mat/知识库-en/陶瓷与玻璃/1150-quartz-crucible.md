## 1150. Quartz Crucible

- id: `quartz-crucible`
- 主题: `t4`
- 分类: `c19`

### 是什么
A quartz crucible is a vessel made of high purity fused quartz (amorphous silica) — the delivery room for Czochralski single crystal silicon growth; a silicon melt above 1400°C can be trusted to almost nothing else.

Its duty is an inner wall soaked in liquid silicon for a whole run while the outer wall takes the thermal cycles of charging, heating and melting, so it must be both high purity and thermal-shock resistant. It is both a structural part and a process part: size sets the charge, purity sets the ingot quality. Purity is quoted as silica content, the semiconductor grade commonly at SiO2 ≥ 99.99%; among impurities the alkali metals and transition metals such as iron are the most sensitive, because they dissolve into the melt, enter the ingot and ruin a whole crystal. The crucible is formed in one piece with an inner transparent layer and an outer bubble layer: the inner surface touches the melt directly, the outer layer carries strength and insulation.

### 别名
Fused quartz crucible, crystal puller quartz crucible

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Quartz crucible diagram: Czochralski single crystal silicon growth, a high purity fused quartz crucible holds silicon melt above 1400 degrees with the least contamination, a seed is pulled up to grow the ingot, the amorphous structure resists thermal shock but devitrifies and clouds, one crucible per run"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Quartz crucible: the delivery room of mono-Si</text><path d="M90 64 h120 v70 a60 34 0 0 1 -120 0 z" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/><path d="M98 76 h104 v54 a52 26 0 0 1 -104 0 z" fill="var(--brand)"/><text x="150" y="112" text-anchor="middle" font-size="12" fill="var(--on-brand)">Silicon melt</text><line x1="150" y1="18" x2="150" y2="70" stroke="var(--border)" stroke-width="1.5"/><path d="M150 70 l-16 22 l16 20 l16 -20 z" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.2"/><text x="186" y="34" text-anchor="middle" font-size="12" fill="var(--text-3)">Seed pulling</text><text x="196" y="52" text-anchor="middle" font-size="12" fill="var(--text-3)">Grows the ingot</text><rect x="252" y="52" width="126" height="86" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/><text x="315" y="74" text-anchor="middle" font-size="12" fill="var(--text-2)">SiO2 ≥99.99% pure</text><text x="315" y="94" text-anchor="middle" font-size="12" fill="var(--text-2)">Least melt contamination</text><text x="315" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">Amorphous, shock-safe</text><text x="315" y="130" text-anchor="middle" font-size="12" fill="var(--orange)">Slow devitrify: one run</text><text x="200" y="168" text-anchor="middle" font-size="12" fill="var(--text-2)">Metal dopes, oxide adds oxygen — both fail</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Zero ppm tolerance — near-only choice in a 1400°C melt</text></svg>
```

### 一句话
Single crystal silicon tolerates no contamination: a metal crucible dissolves metal impurities into the melt, oxide ceramics bring in oxygen and ions, and only high purity quartz can sit in a 1400°C melt without contaminating it; the crucible wall is eroded and devitrifies in the melt — the consumable logic of one crucible per run.

### 演示注解
Figure note: the cup-shaped container on the left is the crucible, the brand-colored inner layer is the silicon melt, the inverted cone in the middle is the ingot being pulled; the right box lists why nothing else will do and where the consumable limit lies.

### 正文分点
#### Why nothing else works for the melt
A silicon melt tolerates no contamination: a metal crucible dissolves metal impurities into the silicon, oxide ceramics bring in oxygen and metal ions — high purity quartz (SiO2 ≥ 99.99%) is the choice with the least impurity and wetting problem; the small amount of quartz that does dissolve into the silicon leaves an oxygen level that is still controllable and can even be used.

The impurity requirement on single crystal silicon is that even ppm counts as high: once an ingot is over the limit it is scrapped or downgraded; the crucible is the part with the largest contact area with the melt, so material selection leaves no room for trial and error.

Quartz also has the right wetting relationship with the silicon melt: it does not wet or stick, the interface between wall and liquid stays clear after melting, and the liquid surface is stable during growth. It also stands the melt temperature above 1400°C — put these together and other materials find it hard to satisfy them all at once.

#### The amorphous structure is the thermal shock capital
Unlike crystalline ceramics it has no grain boundaries — fused quartz has very low thermal expansion and excellent thermal shock resistance; but long service above 1100°C slowly crystallizes it (devitrification), which puts a ceiling on crucible life.

A crystalline ceramic expands anisotropically on heating, grains squeeze one another and grain boundaries easily start cracks; fused quartz is an amorphous network with a very low expansion coefficient, so the thermal stress from sudden heating or cooling is small, which is the root of its tolerance for the repeated temperature swings of crystal pulling.

Devitrification is its life clock: cristobalite and other phases grow on the surface first, the expansion of crystal and glass phases does not match, the surface roughens and strength drops, and particles and impurities are released into the melt. So the usable time of a crucible is counted in one pull per crucible, not in the fatigue life of a structural part.

#### The one-shot consumable logic
Every run in a Czochralski furnace takes a new crucible — after one pull the wall has been eroded and softened by devitrification in the melt, and re-use introduces defects; that a single crystal silicon cost carries a crucible is a true picture.

During pulling the inner wall stays in contact with the melt, and as the level falls the wall alternates between wetted and exposed while being thermally deformed and partly devitrified, so dimensional accuracy and surface state both degrade. Charging, melting, seeding, shouldering, body growth, tail — one run done, the crucible has finished its job.

This is also a fixed item in the cost structure: the larger the run capacity, the lower the crucible cost per wafer, which is why large diameter crucibles and devitrification control at low defect count are main industry directions.

#### Purity and bubbles
Purity has to be read in layers: the layer at the inner surface touching the melt is the most sensitive, with alkali metals, iron, aluminium and other impurities pressed to the minimum; the outer layer is allowed slightly more, but the whole body is still high purity fused quartz.

Bubbles are another hidden index: many or large bubbles mean lower strength and faster devitrification, and during pulling a crack easily starts at a bubble; the position and thickness of the bubble layer also affect insulation and thermal shock resistance. Hydroxyl content affects devitrification and high temperature viscosity and is a common item on the grade judgement and inspection report; the specific limits follow the documents agreed by buyer and supplier.

So under the same name of quartz crucible, the semiconductor, photovoltaic and laboratory ware grades are three different tiers of purity, bubble content and geometric accuracy.

### 使用场景
**什么时候用**

- Czochralski (CZ) single crystal silicon growth, semiconductor grade polysilicon melting, optical quartz product forming
- Pulling processes with a specific oxygen requirement — the oxygen dissolved from the crucible is one of the process variables, assessed per product grade

**什么时候不用**

- Metal melting — quartz is reduced and eroded by metals, use graphite or corundum
- Strong alkali environments — SiO2 is afraid of alkali
- Continuous production that needs repeated use — the consumable logic is one crucible per run with no refurbishment

### 容易混淆
- vs **Graphite crucible**：graphite takes high temperature but introduces carbon into silicon and conducts electricity (disturbing the electromagnetic field) — silicon melt pulling can only use quartz; metal melting, on the other hand, often uses graphite.
- vs **Quartz glassware**：the laboratory beaker grade and the crystal puller grade differ in purity, wall thickness and geometric accuracy — a crucible is an industrial product of high purity, heavy wall and large size.
- vs **High purity quartz sand**：upstream and downstream of one chain — sand is the raw material, the crucible is the product formed by fusing it; the purity and gas-liquid inclusions of the sand set the ceiling on the crucible grade.

### 选择题
Pulling single crystal silicon by the Czochralski method has to use a quartz crucible; the core reason is?
- A. Quartz conducts heat fastest
- B. High purity quartz contaminates the silicon melt least, wets in a controllable way and stands temperatures above 1400°C
- C. Quartz is the cheapest
- D. Quartz is transparent

答案: B

解析: Single crystal silicon counts even ppm level impurity as high — any metal or ordinary ceramic crucible dissolves impurities into the melt; high purity quartz is the near-only option that can sit in a 1400°C melt without contaminating it.

### 接下来学什么
- [[mono-si]] —— the product it nurtures
- [[quartz-glass]] —— the same material in glass form

### 来源
- GB/T 3284 (methods for chemical analysis of quartz glass, general)
- Czochralski crucible practice and devitrification clouding are common industry practice for semiconductor materials (as of 2026-10)
