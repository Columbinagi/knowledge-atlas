## 1722. Aluminum Foam

- id: `aluminum-foam`
- 主题: `t7`

### 是什么
Aluminum foam is an aluminum-alloy porous material filled with pores, density 0.2–1 g/cm³ — the open-cell type breathes (filtration, heat exchange, sound absorption) and the closed-cell type absorbs energy (crash cushioning); one piece of metal does energy absorption, sound absorption and thermal insulation all at once. It joins the temperature resistance and non-combustibility of metal to the lightness, energy absorption and sound absorption of foam, a combination polymer foams cannot offer. By whether the pores connect it divides into two classes: open-cell, whose channels connect with each other so fluid and sound waves can enter and leave, taking the sound absorption, filtration and heat exchange route; closed-cell, whose gas cells are independently sealed, so compression is absorbed by crushing the cell walls, taking the cushioning and thermal insulation route. Industry ships it as plate, block and near-net-shape parts, and foaming agents can also fill a cavity on site.

### 别名
Foamed aluminum, porous aluminum, open-cell and closed-cell aluminum foam

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Aluminum foam schematic: open-cell pores connect so sound waves enter the channels and dissipate by friction, enabling sound absorption, filtration and heat exchange; closed-cell gas cells are sealed and under load the walls crush layer by layer into a long stress plateau — force never over the limit and the whole stroke used — with energy per unit volume far above solid aluminum; strength is low, so it is only a functional part"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Al foam: open breathes, closed absorbs</text><rect x="14" y="34" width="180" height="78" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="104" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Open: pores connect</text><circle cx="50" cy="78" r="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="90" cy="66" r="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="130" cy="78" r="8" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="110" cy="100" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><line x1="58" y1="74" x2="82" y2="68" stroke="var(--border)" stroke-width="1"/><line x1="98" y1="68" x2="122" y2="74" stroke="var(--border)" stroke-width="1"/><line x1="57" y1="82" x2="103" y2="95" stroke="var(--border)" stroke-width="1"/><line x1="123" y1="82" x2="117" y2="93" stroke="var(--border)" stroke-width="1"/><text x="104" y="126" text-anchor="middle" font-size="12" fill="var(--text-3)">Sound damps · filters heat</text><rect x="206" y="34" width="180" height="78" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1"/><text x="296" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Closed: sealed cells</text><circle cx="240" cy="72" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="280" cy="64" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="320" cy="76" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="350" cy="68" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="255" cy="98" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><circle cx="310" cy="98" r="7" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1"/><text x="296" y="126" text-anchor="middle" font-size="12" fill="var(--text-3)">Walls crush, absorbing energy</text><path d="M24 184 L44 158 Q50 150 58 150 L140 150 Q154 150 168 168 L184 182" stroke="var(--brand)" fill="none" stroke-width="2"/><text x="100" y="144" text-anchor="middle" font-size="12" fill="var(--brand)">Plateau: capped force, stroke</text><text x="200" y="164" text-anchor="middle" font-size="12" fill="var(--text-2)">Plateau to ~50% strain — far above solid Al per volume</text><text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Strength a few dozen times lower — functional part</text><rect x="14" y="196" width="372" height="20" rx="6" fill="var(--brand)"/><text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--on-brand)">Crash · sound · insulation — ask open or closed first</text></svg>
```

### 一句话
Pore morphology decides temperament: open-cell with every pore connected breathes — sound waves enter the channels and dissipate by friction, and it can also filter and exchange heat; closed-cell with sealed gas cells absorbs energy — the cell walls crush layer by layer and pull out a long stress plateau, force never over the limit while the whole stroke is used, and energy per unit volume far exceeds solid aluminum.

### 演示注解
Figure note: in the left box the round pores are linked (connected) and in the right box each pore is sealed — the split in temperament is visible at a glance; the long flat segment of the brand-colored curve is the capital of energy absorption, and the bottom row reminds that it is only a functional part.

### 正文分点
#### Pore morphology decides temperament
Open-cell aluminum foam: pores connect and fluid can pass — sound absorption (sound waves enter the channels and dissipate by friction), filtration, heat-exchange skeleton (enormous specific surface area), battery electrode substrate.
Closed-cell aluminum foam: gas cells sealed — crash energy absorption (the compression plateau is long: after yield the stress crushes almost unchanged to 50% strain, and energy per unit volume far exceeds solid aluminum) and thermal insulation (gas cells cut the conduction path).
The first selection question is always open-cell or closed-cell — these are two performance logics.
One more easily overlooked: pores are often elongated along the foaming direction, so mechanics and flow are both directional, and drawings must state the load direction instead of assuming isotropy.

#### The physical picture of the compression plateau
Under compression the cell walls buckle and crush layer by layer, and the stress holds at the plateau value until the pores compact — an energy absorber wants exactly this curve of force never over the limit and the whole stroke used, and it is the ideal material for automotive crash energy boxes and blast cushion layers.
The compression curve has three stages: first linear elasticity as the cell walls bend slightly; then the plateau, where the walls buckle and crush layer by layer with the stress almost unchanged while strain keeps rising; finally compaction, where the stress climbs steeply. The energy of an absorber equals the area under the curve, so the longer the plateau the more it absorbs. Plateau stress can also be tuned with density and pore structure: denser means a higher plateau that takes a bigger impact but a shorter stroke.

#### Preparation and weaknesses
Melt foaming (a TiH2 foaming agent releasing hydrogen) and infiltration casting (soluble particles make open cells) — pore uniformity and batch consistency are the process difficulty.
Strength is only a few dozen times lower than the matrix alloy: it is a functional part, not a structural one, and the porous skeleton makes the mechanics design approach entirely different from solid aluminum.
The difficulty of melt foaming lies in bubble uniformity, controlled by stirring and solidification speed; the key of infiltration casting is the preform pore size and the aluminum infiltration pressure. The shared weakness is consistency: porosity, pore size and wall thickness have a gradient through the thickness and also vary between batches, so critical parts need performance sampling by agreement.

#### Which numbers matter in selection
The first group is the pores: open or closed, pore size, porosity and whether the pores connect — pore size affects the sound absorption band and flow resistance, and porosity affects density and plateau stress. The second group is mechanics: compression plateau stress, densification strain and strain-rate sensitivity, which decide whether it can serve as an energy absorber. The third group is service conditions: temperature class, corrosion resistance and surface treatment, processing method, and how it connects to structural parts. Data sheets usually give ranges rather than guaranteed values, so design takes the conservative side and critical parts are measured per batch.

### 使用场景
**什么时候用**

- Automotive crash energy absorption and cushioning, sound-absorbing screens for tunnels and server rooms, sandwich panel cores, heat-exchange and filtration skeletons
- Sandwich parts for rail vehicles and building curtain walls that must be both light and non-combustible and weather-resistant

**什么时候不用**

- Load-bearing structures — strength is two orders of magnitude lower
- Open-cell in sealing situations — it leaks air and liquid
- Long-term high-temperature load-bearing parts — once the aluminum matrix softens, the cell walls crush and buckle quickly

### 容易混淆
- vs **Honeycomb core**：honeycomb pores are regular, anisotropic and predictable in load capacity; aluminum foam is random, isotropic, absorbs much more energy but scatters in data — choose honeycomb for calculable load bearing and foam for ultimate energy absorption.
- vs **Ceramic foam**：both are porous filter materials, and ceramic foam withstands higher temperature (molten aluminum filtration); aluminum foam wins on thermal conductivity and machinability.
- vs **Polymer foam (EPS/PU)**：both are light and can absorb energy and sound; polymer foam is cheap and easy to form but has low temperature resistance, burns and ages; aluminum foam resists temperature, does not burn, can be welded and recycled, at the cost of higher density and cost — choose polymer for low cost, metal foam for durability and temperature.

### 选择题
The core advantage of closed-cell aluminum foam as a crash energy absorption block is the long plateau of its compression curve, which means?
- A. It gets harder the more it is compressed
- B. It does not deform at all
- C. After yield the stress keeps absorbing energy almost unchanged, so the force never exceeds the limit
- D. Its density is higher

答案: C

解析: Energy absorption design wants a capped force with an unlimited stroke: the plateau clamps the impact force inside a threshold and consumes the energy over the stroke — crushing cell walls layer by layer gives exactly this curve, which solid aluminum cannot.

### 接下来学什么
- [[foam-sandwich]] —— the structural form when foam serves as core
- [[liquid-metal]] —— the other face of aluminum in liquid metal (corrosion)

### 来源
- Density 0.2–1 g/cm³ and a compression plateau to about 50% strain are the common position in the metal foam field (as of 2026-10)
- Melt foaming (TiH2) and infiltration casting are standard preparation process names
